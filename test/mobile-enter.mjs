/**
 * Phone composer Enter checks for the Client half.
 *
 * Loads `client.js` in a stubbed browser and dispatches the keydown a phone
 * sends for the on-screen Enter key. The appearance plugin must rewrite only
 * that plain Enter inside the composer into an editor line break, leaving
 * desktop input, modified Enter shortcuts, IME composition, and an open trigger
 * menu alone.
 *
 * Run with `node test/mobile-enter.mjs` (or `npm test`). No dependencies.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';

const here = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(join(here, '..', 'client.js'), 'utf8');

/**
 * Evaluate the Client half in a stubbed browser and apply it.
 * @param options - the navigator fields that choose a phone or desktop.
 * @returns the captured keydown listeners and a keydown dispatcher.
 */
function load(options = {}) {
  const {
    userAgent = 'Mozilla/5.0 (X11; Linux x86_64)',
    platform = 'Linux x86_64',
    maxTouchPoints = 0,
  } = options;

  class KeyboardEventStub {
    constructor(type, init = {}) {
      this.type = type;
      this.key = init.key ?? '';
      this.code = init.code ?? '';
      this.shiftKey = init.shiftKey ?? false;
      this.ctrlKey = init.ctrlKey ?? false;
      this.metaKey = init.metaKey ?? false;
      this.altKey = init.altKey ?? false;
      this.repeat = init.repeat ?? false;
      this.isComposing = false;
      this.keyCode = 0;
      this.defaultPrevented = false;
      this.propagationStopped = false;
    }
    preventDefault() {
      this.defaultPrevented = true;
    }
    stopPropagation() {
      this.propagationStopped = true;
    }
    getModifierState(name) {
      return (name === 'Shift' && this.shiftKey)
        || (name === 'Control' && this.ctrlKey)
        || (name === 'Meta' && this.metaKey)
        || (name === 'Alt' && this.altKey);
    }
  }

  class InputEventStub {
    constructor(type, init = {}) {
      this.type = type;
      this.inputType = init.inputType ?? '';
      this.defaultPrevented = false;
      this.propagationStopped = false;
    }
    preventDefault() {
      this.defaultPrevented = true;
    }
    stopPropagation() {
      this.propagationStopped = true;
    }
  }

  const listeners = [];
  let registered;
  const sandbox = {
    window: {
      localStorage: {
        getItem() {
          return null;
        },
        setItem() {},
      },
      addEventListener(type, listener, capture) {
        if (type === 'keydown' && capture === true) listeners.push(listener);
      },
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
    navigator: { userAgent, platform, maxTouchPoints },
    KeyboardEvent: KeyboardEventStub,
    InputEvent: InputEventStub,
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

  const state = { ids: [], byId: {}, phase: 'ready', projectionsBySession: {} };
  const list = {
    getSnapshot: () => state,
    subscribe: () => () => {},
  };
  const pending = new Map();
  const uiSession = {
    pendingInteractions: {
      getSnapshot: () => pending,
      subscribe: () => () => {},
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
    sessions: { list },
    uiSession,
  };
  registered.factory().apply(ctx);

  /**
   * Send one keydown through the window capture listeners.
   * @param key - KeyboardEvent key.
   * @param init - extra KeyboardEvent fields.
   * @param target - the event target.
   * @returns the original event and the events the plugin re-dispatched.
   */
  const press = (key, init, target) => {
    const event = new KeyboardEventStub('keydown', { key, ...init });
    event.isComposing = init.isComposing === true;
    event.keyCode = init.keyCode ?? (key === 'Enter' ? 13 : 0);
    event.target = target;
    for (const listener of listeners) {
      if (event.propagationStopped) break;
      listener(event);
    }
    return event;
  };

  return { press, KeyboardEventStub };
}

/**
 * Build a fake composer target.
 * @param options - whether a trigger menu is open and whether the editor
 *   handles beforeinput (as the shipped Lexical composer does).
 * @returns the target and the events it received.
 */
function composerTarget(options = {}) {
  const handlesBeforeInput = options.handlesBeforeInput !== false;
  const dispatched = [];
  const card = {
    querySelector: selector => (options.menu === true && selector === '[data-trigger-menu]' ? {} : null),
  };
  return {
    dispatched,
    closest(selector) {
      if (selector === '[data-composer-input]') return {};
      if (selector === '[data-composer-card]') return card;
      return null;
    },
    dispatchEvent(event) {
      dispatched.push(event);
      if (event.type === 'beforeinput' && event.inputType === 'insertLineBreak' && handlesBeforeInput) {
        event.preventDefault();
      }
      return true;
    },
  };
}

const outside = {
  closest() {
    return null;
  },
  dispatchEvent() {
    return true;
  },
};

let problems = 0;
function check(name, condition, detail) {
  if (condition) {
    console.log(`ok — ${name}`);
    return;
  }
  problems += 1;
  console.error(`FAIL — ${name}${detail === undefined ? '' : `: ${detail}`}`);
}

// 1. iPhone: plain Enter becomes a line break and cannot reach submit.
{
  const loaded = load({ userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)' });
  const target = composerTarget();
  const event = loaded.press('Enter', {}, target);
  check('phone: original Enter is cancelled', event.defaultPrevented && event.propagationStopped);
  check(
    'phone: one beforeinput line break is dispatched',
    target.dispatched.length === 1
      && target.dispatched[0]?.type === 'beforeinput'
      && target.dispatched[0]?.inputType === 'insertLineBreak',
    JSON.stringify(target.dispatched.map(item => [item.type, item.key, item.inputType])),
  );
  check(
    'phone: no synthetic keydown follows a handled line break',
    target.dispatched.every(item => item.type === 'beforeinput'),
  );
}

// 2. Android and an iPad in desktop mode follow DSH's own mobile classification.
{
  const android = load({ userAgent: 'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 Mobile Safari/537.36' });
  const target = composerTarget();
  android.press('Enter', {}, target);
  check('android: plain Enter becomes beforeinput newline', target.dispatched.length === 1
    && target.dispatched[0]?.inputType === 'insertLineBreak');

  const ipad = load({ userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', platform: 'MacIntel', maxTouchPoints: 5 });
  const ipadTarget = composerTarget();
  ipad.press('Enter', {}, ipadTarget);
  check('desktop-mode iPad: plain Enter becomes beforeinput newline', ipadTarget.dispatched.length === 1
    && ipadTarget.dispatched[0]?.inputType === 'insertLineBreak');
}

// 2b. If this build does not consume beforeinput, fall back to Shift+Enter.
{
  const loaded = load({ userAgent: 'iPhone' });
  const target = composerTarget({ handlesBeforeInput: false });
  loaded.press('Enter', {}, target);
  check(
    'phone fallback: beforeinput then synthetic Shift+Enter',
    target.dispatched.length === 2
      && target.dispatched[0]?.type === 'beforeinput'
      && target.dispatched[1]?.type === 'keydown'
      && target.dispatched[1]?.key === 'Enter'
      && target.dispatched[1]?.shiftKey === true,
    JSON.stringify(target.dispatched.map(item => [item.type, item.key, item.inputType, item.shiftKey])),
  );
}

// 3. Desktop keeps Enter-to-send.
{
  const loaded = load();
  const target = composerTarget();
  const event = loaded.press('Enter', {}, target);
  check('desktop: original Enter is untouched', !event.defaultPrevented && !event.propagationStopped);
  check('desktop: no synthetic Enter', target.dispatched.length === 0);
}

// 4. Modified Enter shortcuts and composition keep their host behavior.
{
  const loaded = load({ userAgent: 'iPhone' });
  for (const [name, init] of [
    ['Ctrl+Enter', { ctrlKey: true }],
    ['Meta+Enter', { metaKey: true }],
    ['Shift+Enter', { shiftKey: true }],
    ['Alt+Enter', { altKey: true }],
  ]) {
    const target = composerTarget();
    const event = loaded.press('Enter', init, target);
    check(`phone: ${name} is untouched`, !event.defaultPrevented && target.dispatched.length === 0);
  }
  const composingTarget = composerTarget();
  const composing = loaded.press('Enter', { isComposing: true }, composingTarget);
  check('phone: IME composition is untouched', !composing.defaultPrevented && composingTarget.dispatched.length === 0);
  const legacyImeTarget = composerTarget();
  const legacyIme = loaded.press('Enter', { keyCode: 229 }, legacyImeTarget);
  check('phone: legacy IME Enter is untouched', !legacyIme.defaultPrevented && legacyImeTarget.dispatched.length === 0);
}

// 5. An open trigger menu keeps Enter for picking its highlighted entry.
{
  const loaded = load({ userAgent: 'iPhone' });
  const target = composerTarget({ menu: true });
  const event = loaded.press('Enter', {}, target);
  check('phone with menu: Enter is untouched', !event.defaultPrevented && target.dispatched.length === 0);
}

// 6. Enter outside the composer is not touched.
{
  const loaded = load({ userAgent: 'iPhone' });
  const event = loaded.press('Enter', {}, outside);
  check('phone outside composer: Enter is untouched', !event.defaultPrevented);
}

if (problems > 0) {
  console.error(`${problems} check(s) failed`);
  process.exit(1);
}
console.log('all mobile Enter checks passed');
