/** Settings-page controls against a form that, like DSH's, publishes a value only once it is saved. */
import assert from 'node:assert/strict';
import test from 'node:test';
import { createReact, load } from './stub.mjs';

const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

function open(saved = {}) {
  let value = saved;
  const writes = [];
  const sizes = [];
  const listeners = [];
  const react = createReact();
  const page = load({
    react,
    value: () => value,
    subscribe: (listener) => { listeners.push(listener); return () => {}; },
    set: async (key, next) => {
      writes.push([key, structuredClone(next)]);
      await wait(20);
      value = { ...value, [key]: next };
      for (const listener of listeners) listener();
      return true;
    },
    setFontSize: (_role, px) => sizes.push(px),
  });
  const render = () => react.render(react.createElement(page.slots['settings.section']));
  const find = (test) => { const element = render().find(test); assert.ok(element, 'control not rendered'); return element; };
  return { find, writes, sizes, value: () => value };
}
const change = (element, value) => element.props.onChange({ target: { value } });

test('typing a font stack keeps every character and saves once', async () => {
  const page = open();
  const input = () => page.find(e => e.type === 'input' && e.props.placeholder?.includes('IBM Plex Sans'));
  for (const letter of 'Inter') change(input(), input().props.value + letter);
  assert.equal(input().props.value, 'Inter');
  await wait(400);
  assert.deepEqual(page.writes, [['uiFont', 'Inter']]);
  assert.equal(input().props.value, 'Inter');
});

test('leaving a field saves it at once', async () => {
  const page = open();
  const input = () => page.find(e => e.type === 'input' && e.props.placeholder?.includes('Cascadia'));
  change(input(), 'Lilex');
  input().props.onBlur?.();
  assert.deepEqual(page.writes, [['codeFont', 'Lilex']]);
});

test('dragging the size slider follows the pointer and saves the last value', async () => {
  const page = open({ fontSize: 16 });
  const slider = () => page.find(e => e.props.type === 'range');
  for (const px of ['17', '18', '19']) { change(slider(), px); assert.equal(slider().props.value, Number(px)); }
  await wait(400);
  assert.deepEqual(page.writes, [['fontSize', 19]]);
});

test('Reset gives the body size back to DSH at its default', async () => {
  const page = open({ fontSize: 16 });
  page.find(e => e.type === 'button' && e.props.children.includes('Reset')).props.onClick();
  await wait(100);
  assert.equal(page.value().fontSize, 0);
  assert.equal(page.sizes.at(-1), 14);
});

test('changing a translucent token keeps its alpha and the other overrides', async () => {
  const other = '--dsw-alias-link';
  const page = open({ overridesDark: { [other]: '#010203' } });
  page.find(e => e.type === 'details' && e.props.className === 'dshAppTokenGroup').props.onToggle({ currentTarget: { open: true } });
  const color = () => page.find(e => e.props['aria-label'] === '--dsw-alias-bg-skeleton dark color');
  change(color(), '#112233');
  await wait(400);
  assert.deepEqual({ ...page.value().overridesDark }, { [other]: '#010203', '--dsw-alias-bg-skeleton': '#11223314' });
  assert.equal(color().props.value, '#112233');
});
