/** Shared stubbed browser for the Client-half tests: loads `client.js` and applies it. */
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const file = process.env.APPEARANCE_CLIENT ?? new URL('../client.js', import.meta.url);

/** Enough of React's hooks to render a component tree and call its handlers. */
export function createReact() {
  const cells = new Map();
  let current;
  const slot = (init) => {
    const { list } = current;
    const index = current.index++;
    if (index === list.length) list.push(init());
    return list[index];
  };
  const React = {
    Fragment: 'fragment',
    createElement: (type, props, ...children) => ({ type, props: { ...props, children: children.flat(Infinity) } }),
    useState(initial) {
      const cell = slot(() => ({ value: typeof initial === 'function' ? initial() : initial }));
      cell.set ??= (next) => { cell.value = typeof next === 'function' ? next(cell.value) : next; };
      return [cell.value, cell.set];
    },
    useRef: (initial) => slot(() => ({ current: initial })),
    useCallback: (callback) => slot(() => ({ callback })).callback,
    useEffect(effect) { slot(() => { effect(); return {}; }); },
    useLayoutEffect() {},
    useSyncExternalStore: (_subscribe, get) => get(),
  };
  /** Render a tree and return its host elements, keyed state living across calls. */
  React.render = (element, path = 'root', found = []) => {
    if (element === null || typeof element !== 'object') return found;
    if (typeof element.type === 'function') {
      const key = `${path}/${element.type.name}`;
      if (!cells.has(key)) cells.set(key, []);
      current = { list: cells.get(key), index: 0 };
      return React.render(element.type(element.props), key, found);
    }
    found.push(element);
    element.props.children.forEach((child, index) => React.render(child, `${path}.${child?.props?.key ?? index}`, found));
    return found;
  };
  return React;
}

/**
 * Apply the Client half.
 * @param options - sidebar rows, saved settings, settings write and theme overrides.
 * @returns window listeners by type, the registered slots and local storage.
 */
export function load({ rows = [], value = () => ({}), set = async () => true, subscribe = () => () => {}, setFontSize = () => {}, react } = {}) {
  const listeners = { keydown: [], keyup: [], blur: [] };
  const observers = [];
  const storage = new Map();
  const slots = {};
  let registered;
  const element = () => ({ dataset: {}, style: { setProperty() {}, removeProperty() {} }, append() {}, remove() {}, setAttribute() {} });
  const window = {
    localStorage: { getItem: key => storage.get(key) ?? null, setItem: (key, text) => storage.set(key, text) },
    addEventListener: (type, listener) => listeners[type]?.push(listener),
    removeEventListener() {},
    requestAnimationFrame: () => 0,
    cancelAnimationFrame() {},
    setTimeout: (callback, ms) => { const timer = setTimeout(callback, ms); timer.unref(); return timer; },
    clearTimeout,
    __ModuleLoader__: { load: module => { registered = module; } },
  };
  vm.runInNewContext(readFileSync(file, 'utf8'), {
    window, console, clearTimeout, setTimeout: window.setTimeout, navigator: {},
    MutationObserver: class { constructor(callback) { observers.push(callback); } observe() {} disconnect() {} },
    document: {
      body: element(), head: element(), documentElement: element(), visibilityState: 'visible', hasFocus: () => true,
      querySelectorAll: selector => (selector.startsWith('[data-row-key') ? rows : []),
      querySelector: () => null, getElementById: () => null, createElement: element,
    },
  });
  registered.factory(react === undefined ? undefined : () => react).apply({
    effect: callback => callback(),
    configForms: { get: () => ({ getSnapshot: () => ({ value: value() }), subscribe, set }) },
    slots: { inject: (_name, callback) => callback(), register: (slot, component) => { slots[slot.name] = component; return () => {}; } },
    locale: { bind: () => key => key, register: () => () => {} },
    theme: { overrideTokens: () => () => {}, setFontSize, getTheme: () => ({ fontSizes: { text: 16 } }) },
    get: () => undefined,
  });
  return { listeners, slots, storage, mutate: () => observers.forEach(callback => callback()) };
}
