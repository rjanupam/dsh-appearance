/** Chat-switching shortcut checks: Ctrl+Tab order, numbered jumps and unrelated keys. */
import assert from 'node:assert/strict';
import test from 'node:test';
import { load } from './stub.mjs';

/** Sidebar with chats a–d where `recent` is the stored order and its first chat is open. */
function sidebar(recent = ['a', 'b', 'c', 'd']) {
  let open = recent[0];
  let scans = 0;
  const rows = ['d', 'c', 'b', 'a'].map(id => ({
    getAttribute(name) {
      scans += 1;
      return name === 'data-row-key' ? `session:${id}` : name === 'aria-selected' ? String(open === id) : null;
    },
    click() { open = id; page.mutate(); },
  }));
  const page = load({ rows });
  // The stored list is read at load; build it by visiting the chats oldest first.
  for (const id of [...recent].reverse()) rows.find(row => row.getAttribute('data-row-key') === `session:${id}`).click();
  const send = (type, key, init) => {
    const event = { key, ctrlKey: false, altKey: false, shiftKey: false, repeat: false, defaultPrevented: false, preventDefault() { this.defaultPrevented = true; }, stopPropagation() {}, ...init };
    for (const listener of page.listeners[type]) listener(event);
    return event;
  };
  return {
    down: (key, init) => send('keydown', key, { ctrlKey: true, ...init }),
    up: key => send('keyup', key),
    blur: () => page.listeners.blur.forEach(listener => listener()),
    open: () => open,
    recent: () => JSON.parse(page.storage.get('dsh.sidebar-mru')),
    storage: page.storage,
    scans: () => scans,
  };
}

test('holding Ctrl and pressing Tab reaches every chat and wraps', () => {
  const page = sidebar();
  page.down('Control');
  const seen = [];
  for (let press = 0; press < 5; press += 1) { page.down('Tab'); seen.push(page.open()); }
  assert.deepEqual(seen, ['b', 'c', 'd', 'a', 'b']);
});

test('Shift goes back, and Ctrl+Alt+arrows walk the same run', () => {
  const page = sidebar();
  page.down('Control');
  page.down('Tab'); page.down('Tab'); page.down('Tab', { shiftKey: true });
  assert.equal(page.open(), 'b');
  page.down('ArrowRight', { altKey: true });
  assert.equal(page.open(), 'c');
});

test('releasing Ctrl moves only the chosen chat to the front, so a tap toggles two chats', () => {
  const page = sidebar();
  page.down('Control'); page.down('Tab'); page.down('Tab');
  assert.deepEqual(page.recent(), ['a', 'b', 'c', 'd']);
  page.up('Control');
  assert.deepEqual(page.recent(), ['c', 'a', 'b', 'd']);
  page.down('Control'); page.down('Tab'); page.up('Control');
  assert.equal(page.open(), 'a');
  page.down('Control'); page.down('Tab'); page.up('Control');
  assert.equal(page.open(), 'c');
});

test('leaving the window, or a missed release, ends the run', () => {
  const page = sidebar();
  page.down('Control'); page.down('Tab'); page.blur();
  assert.deepEqual(page.recent(), ['b', 'a', 'c', 'd']);
  page.down('Tab'); page.down('x', { ctrlKey: false });
  assert.deepEqual(page.recent(), ['a', 'b', 'c', 'd']);
});

test('sidebar order is unchanged, and numbers jump by position', () => {
  const page = sidebar();
  page.down('2');
  assert.equal(page.open(), 'c');
  page.storage.set('dsh.sidebar-chat-order', '0');
  page.down('Tab');
  assert.equal(page.open(), 'b');
});

test('other Ctrl shortcuts are left alone without reading the sidebar', () => {
  const page = sidebar();
  const before = page.scans();
  assert.equal(page.down('c').defaultPrevented, false);
  assert.equal(page.scans(), before);
});
