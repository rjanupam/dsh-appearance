/**
 * Sidebar panel-pin persistence checks for the Client half.
 *
 * The shipped sidebar keeps the launchers a user unpinned in memory only
 * (`createPanelPins`), so a reload pins everything back. The plugin mirrors that
 * list into `localStorage` and re-applies it to a fresh pin store. These checks
 * load `client.js` with a fake `sidebar` slot registration and assert:
 *
 * 1. a stored list is re-applied to a fresh pin store;
 * 2. every later unpin or re-pin is written back;
 * 3. an empty store stays empty (nothing is unpinned by accident);
 * 4. a re-created pin store (a sidebar reload) gets the stored list again.
 *
 * Run with `node test/pins.mjs` (or `npm test`). No dependencies.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';

const here = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(join(here, '..', 'client.js'), 'utf8');
const KEY = 'dsh.sidebar-panel-pins';

/**
 * Evaluate the Client half in a stubbed browser and apply it against a fake
 * `sidebar` slot whose injected props expose a pin store.
 * @param options - the unpinned list preloaded into browser storage.
 * @returns the live store, its setters, and the storage map.
 */
function load(options = {}) {
  const { stored = null } = options;
  const storage = new Map();
  if (stored !== null) storage.set(KEY, JSON.stringify(stored));

  let registered;
  const sandbox = {
    window: {
      localStorage: {
        getItem: key => (storage.has(key) ? storage.get(key) : null),
        setItem: (key, value) => storage.set(key, String(value)),
      },
      addEventListener() {},
      removeEventListener() {},
      requestAnimationFrame() {
        return 0;
      },
      cancelAnimationFrame() {},
      setTimeout,
      clearTimeout,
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
      visibilityState: 'hidden',
      hasFocus: () => false,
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
        return { tagName, dataset: {}, textContent: '', remove() {} };
      },
      head: { append() {} },
      documentElement: {},
    },
    console,
  };
  vm.runInNewContext(source, sandbox, { filename: 'client.js' });
  if (!registered) throw new Error('client.js did not call window.__ModuleLoader__.load');

  /** One pin store with the sidebar's observable shape. */
  const createPins = () => {
    let unpinned = [];
    const listeners = new Set();
    const observable = {
      getSnapshot: () => unpinned,
      subscribe(listener) {
        listeners.add(listener);
        return () => listeners.delete(listener);
      },
    };
    const setPinned = (id, pinned) => {
      // The sidebar's own guard: a call is a no-op unless it asks for the
      // current opposite of "pinned" (unpinned ids live in the list).
      if (pinned !== unpinned.includes(id)) return;
      unpinned = pinned ? unpinned.filter(entry => entry !== id) : [...unpinned, id];
      for (const listener of listeners) listener();
    };
    return { observable, setPinned, current: () => unpinned };
  };

  let pins = createPins();
  const slotSubscribers = new Set();
  const entry = { inject: () => ({ hooks: { entryPins: pins.observable }, setPinned: pins.setPinned }) };

  const ctx = {
    effect: callback => callback(),
    configForms: {
      get: () => ({ getSnapshot: () => ({ value: {} }), subscribe: () => () => {}, set: () => {} }),
    },
    locale: { bind: () => key => key, register: () => () => {} },
    theme: {
      overrideTokens: () => () => {},
      setFontSize: () => {},
      getTheme: () => ({ fontSizes: { text: 14 } }),
    },
    get: () => undefined,
    slots: {
      inject: (_name, callback) => callback(),
      register: () => () => {},
      entriesOfSlot: key => (key === 'sidebar' ? [entry] : []),
      subscribe: (_key, listener) => {
        slotSubscribers.add(listener);
        return () => slotSubscribers.delete(listener);
      },
    },
  };

  const plugin = registered.factory();
  plugin.apply(ctx);

  return {
    storage,
    current: () => pins.current(),
    setPinned: (id, pinned) => pins.setPinned(id, pinned),
    /** Simulate a sidebar reload: a fresh in-memory store, then the slot change. */
    recreate: () => {
      pins = createPins();
      entry.inject = () => ({ hooks: { entryPins: pins.observable }, setPinned: pins.setPinned });
      for (const listener of slotSubscribers) listener();
    },
  };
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

/** Read the persisted list, or null when nothing was written. */
function persisted(loaded) {
  const raw = loaded.storage.get(KEY);
  return raw === undefined ? null : JSON.parse(raw);
}

// 1. A stored list is re-applied to the fresh store the sidebar created.
{
  const loaded = load({ stored: ['automation-tasks', 'search'] });
  check(
    'restore: stored unpinned panels are applied',
    JSON.stringify(loaded.current()) === JSON.stringify(['automation-tasks', 'search']),
    JSON.stringify(loaded.current()),
  );
}

// 2. Later unpin and re-pin actions are written back.
{
  const loaded = load({ stored: ['automation-tasks'] });
  loaded.setPinned('search', false);
  check(
    'persist: an unpin is written back',
    JSON.stringify(persisted(loaded)) === JSON.stringify(['automation-tasks', 'search']),
    JSON.stringify(persisted(loaded)),
  );
  loaded.setPinned('automation-tasks', true);
  check(
    'persist: a re-pin is written back',
    JSON.stringify(persisted(loaded)) === JSON.stringify(['search']),
    JSON.stringify(persisted(loaded)),
  );
}

// 3. With nothing stored, nothing is unpinned and nothing is written.
{
  const loaded = load();
  check('empty: no panel is unpinned', loaded.current().length === 0, JSON.stringify(loaded.current()));
  check('empty: storage is left untouched', persisted(loaded) === null, String(persisted(loaded)));
}

// 4. A re-created pin store (sidebar reload) gets the stored list again.
{
  const loaded = load({ stored: ['search'] });
  loaded.recreate();
  check(
    'reload: a fresh pin store restores the stored list',
    JSON.stringify(loaded.current()) === JSON.stringify(['search']),
    JSON.stringify(loaded.current()),
  );
}

// 5. Once the user re-pins, the stored list is empty and a reload restores nothing.
{
  const loaded = load({ stored: ['search'] });
  loaded.setPinned('search', true);
  check('re-pin: the panel is pinned again', loaded.current().length === 0, JSON.stringify(loaded.current()));
  loaded.recreate();
  check('re-pin: a fresh pin store stays fully pinned', loaded.current().length === 0, JSON.stringify(loaded.current()));
}

if (problems > 0) {
  console.error(`\n${problems} sidebar pin check(s) failed.`);
  process.exitCode = 1;
} else {
  console.log('\nAll sidebar pin checks passed.');
}
