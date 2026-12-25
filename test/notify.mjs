/**
 * Notification engine checks for the Client half.
 *
 * Loads `client.js` through a minimal `__ModuleLoader__` stub with a fake
 * `sessions` list and a fake pending-interaction registry, then drives the
 * events the plugin subscribes to and asserts what reaches the browser's
 * Notification API:
 *
 * 1. quiet by default: no opt-in, no permission prompt, no alert;
 * 2. a run that goes running -> idle alerts once, with the Session title;
 * 3. a question card appearing in the pending-interaction registry alerts with
 *    the first question, and a repeated publish does not alert again;
 * 4. a read-only review card (a settled question reopened) stays quiet;
 * 5. a focused window stays quiet while "background only" is on;
 * 6. per-event switches silence their own event without silencing the other;
 * 7. a subagent Session stays quiet under its parent's alert.
 *
 * Run with `node test/notify.mjs` (or `npm test`). No dependencies.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';

const here = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(join(here, '..', 'client.js'), 'utf8');

/**
 * Evaluate the Client half in a stubbed browser and apply it.
 * @param options - stored preferences, document visibility, and focus state.
 * @returns the fake Session list, the fake pending-interaction registry, and the alerts created.
 */
function load(options = {}) {
  const { prefs = null, visibility = 'hidden', focused = false, initialState = null } = options;
  const created = [];
  const storage = new Map();
  if (prefs !== null) storage.set('dsh.notifications', JSON.stringify(prefs));

  class NotificationStub {
    static permission = 'granted';
    static async requestPermission() {
      return 'granted';
    }
    constructor(title, settings) {
      this.title = title;
      this.settings = settings ?? {};
      created.push(this);
    }
    close() {}
  }

  let registered;
  const sandbox = {
    window: {
      Notification: NotificationStub,
      localStorage: {
        getItem(key) {
          return storage.has(key) ? storage.get(key) : null;
        },
        setItem(key, value) {
          storage.set(key, String(value));
        },
      },
      addEventListener() {},
      removeEventListener() {},
      requestAnimationFrame() {
        return 0;
      },
      cancelAnimationFrame() {},
      setTimeout,
      clearTimeout,
      focus() {},
      __ModuleLoader__: {
        load(module) {
          registered = module;
        },
      },
    },
    MutationObserver: class {
      observe() {}
      disconnect() {}
    },
    setTimeout,
    clearTimeout,
    document: {
      body: {},
      visibilityState: visibility,
      hasFocus: () => focused,
      querySelectorAll() {
        return [];
      },
      querySelector() {
        return null;
      },
      getElementById() {
        return null;
      },
      createElement(tagName) {
        return {
          tagName,
          dataset: {},
          textContent: '',
          remove() {},
        };
      },
      head: { append() {} },
      documentElement: {},
    },
    console,
  };
  vm.runInNewContext(source, sandbox, { filename: 'client.js' });
  if (!registered) throw new Error('client.js did not call window.__ModuleLoader__.load');

  const state = initialState ?? { ids: [], byId: {}, phase: 'ready', projectionsBySession: {} };
  const listSubscribers = new Set();
  const list = {
    getSnapshot: () => state,
    subscribe(listener) {
      listSubscribers.add(listener);
      return () => listSubscribers.delete(listener);
    },
  };

  const pending = new Map();
  const pendingSubscribers = new Set();
  const uiSession = {
    pendingInteractions: {
      getSnapshot: () => pending,
      subscribe(listener) {
        pendingSubscribers.add(listener);
        return () => pendingSubscribers.delete(listener);
      },
    },
  };

  const ctx = {
    effect: callback => callback(),
    configForms: {
      get: () => ({ getSnapshot: () => ({ value: {} }), subscribe: () => () => {}, set: () => {} }),
    },
    slots: { inject: (_name, callback) => callback(), register: () => () => {} },
    locale: { bind: () => key => key, register: () => () => {} },
    theme: {
      overrideTokens: () => () => {},
      setFontSize: () => {},
      getTheme: () => ({ fontSizes: { text: 14 } }),
    },
    get: () => undefined,
    sessions: {
      list,
      scopeOf: () => 's1',
    },
    uiSession,
  };

  const plugin = registered.factory();
  plugin.apply(ctx);
  return { state, listSubscribers, pending, pendingSubscribers, created };
}

/** Republish the fake Session list to every subscriber, as the Host stream does. */
function publish(loaded) {
  for (const listener of loaded.listSubscribers) listener();
}

let problems = 0;
function check(name, condition, detail) {
  if (condition) {
    console.log(`ok — ${name}`);
    return;
  }
  problems += 1;
  console.error(`FAIL — ${name}${detail === undefined ? '' : `: ${detail}`}`);
}

/** Drive one run from running to idle. */
function finishRun(loaded, title = 'Fix the pool leak') {
  loaded.state.ids = ['s1'];
  loaded.state.byId = { s1: { id: 's1', running: true, displayTitle: title } };
  publish(loaded);
  loaded.state.byId = { s1: { id: 's1', running: false, displayTitle: title } };
  publish(loaded);
}

/** Publish one question card the way the question composer does. */
function askQuestion(loaded, text = 'Which database should I use?', options = {}) {
  loaded.pending.set('s1', {
    kind: 'question',
    key: options.key ?? 'question:k1',
    sessionId: 's1',
    callId: options.callId ?? 'call-1',
    questions: [{ id: 'q1', question: text }],
    review: options.review,
  });
  for (const listener of loaded.pendingSubscribers) listener();
}

// 1. Quiet by default: no opt-in, no permission prompt, no alert.
{
  const loaded = load();
  finishRun(loaded);
  askQuestion(loaded);
  check('off by default: no alerts', loaded.created.length === 0, `${loaded.created.length} created`);
}

// 2. Enabled: one alert when a run goes idle, keyed to the Session title.
{
  const loaded = load({ prefs: { enabled: true } });
  finishRun(loaded);
  check('finished: one alert', loaded.created.length === 1, `${loaded.created.length} created`);
  check('finished: title', loaded.created[0]?.title === 'DSH · run finished', loaded.created[0]?.title);
  check('finished: body is the Session title', loaded.created[0]?.settings?.body === 'Fix the pool leak', loaded.created[0]?.settings?.body);
  publish(loaded);
  check('finished: a repeated idle snapshot does not alert again', loaded.created.length === 1, `${loaded.created.length} created`);
}

// 2b. A run already in progress when the page attaches still alerts when it ends.
{
  const loaded = load({
    prefs: { enabled: true },
    initialState: {
      ids: ['s1'],
      byId: { s1: { id: 's1', running: true, displayTitle: 'Seeded run' } },
      phase: 'ready',
      projectionsBySession: {},
    },
  });
  loaded.state.byId = { s1: { id: 's1', running: false, displayTitle: 'Seeded run' } };
  publish(loaded);
  check('run in progress at attach: alerts when it goes idle', loaded.created.length === 1, `${loaded.created.length} created`);
}

// 3. Enabled: a question card alerts with the question text, once per request key.
{
  const loaded = load({ prefs: { enabled: true } });
  askQuestion(loaded);
  check('question: one alert', loaded.created.length === 1, `${loaded.created.length} created`);
  check('question: title', loaded.created[0]?.title === 'DSH · needs your input', loaded.created[0]?.title);
  check(
    'question: body carries the question',
    String(loaded.created[0]?.settings?.body ?? '').includes('Which database should I use?'),
    loaded.created[0]?.settings?.body,
  );
  askQuestion(loaded);
  check('question: repeated publish does not alert again', loaded.created.length === 1, `${loaded.created.length} created`);
  askQuestion(loaded, 'And the migration window?', { key: 'question:k2', callId: 'call-2' });
  check('question: a new request alerts again', loaded.created.length === 2, `${loaded.created.length} created`);
}

// 4. A read-only review card replays a settled question; it is not a new ask.
{
  const loaded = load({ prefs: { enabled: true } });
  askQuestion(loaded, 'Already answered', { key: 'review:k9', callId: 'call-9', review: [] });
  check('review card: no alert', loaded.created.length === 0, `${loaded.created.length} created`);
}

// 5. A focused, visible window stays quiet while "background only" is on.
{
  const loaded = load({ prefs: { enabled: true }, visibility: 'visible', focused: true });
  finishRun(loaded);
  askQuestion(loaded);
  check('focused window: no alerts', loaded.created.length === 0, `${loaded.created.length} created`);
}

// 6. The same window alerts when "background only" is off.
{
  const loaded = load({ prefs: { enabled: true, backgroundOnly: false }, visibility: 'visible', focused: true });
  finishRun(loaded);
  check('background-only off: alerts while focused', loaded.created.length === 1, `${loaded.created.length} created`);
}

// 7. Per-event switches stay independent.
{
  const loaded = load({ prefs: { enabled: true, finished: false } });
  finishRun(loaded);
  check('finished switch off: no run alert', loaded.created.length === 0, `${loaded.created.length} created`);
  askQuestion(loaded);
  check('finished switch off: question still alerts', loaded.created.length === 1, `${loaded.created.length} created`);
}

// 8. A subagent Session (a row with a parent) stays quiet under its parent's alert.
{
  const loaded = load({ prefs: { enabled: true } });
  loaded.state.ids = ['s1'];
  loaded.state.byId = { s1: { id: 's1', running: true, parentId: 'parent', displayTitle: 'Subagent' } };
  publish(loaded);
  loaded.state.byId = { s1: { id: 's1', running: false, parentId: 'parent', displayTitle: 'Subagent' } };
  publish(loaded);
  check('subagent run: no alert', loaded.created.length === 0, `${loaded.created.length} created`);
}

if (problems > 0) {
  console.error(`\n${problems} notification check(s) failed.`);
  process.exitCode = 1;
} else {
  console.log('\nAll notification checks passed.');
}
