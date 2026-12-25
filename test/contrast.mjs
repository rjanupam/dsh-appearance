/**
 * Palette regression checks for the Gruvbox Client half.
 *
 * Loads `client.js` through a minimal `__ModuleLoader__` stub, captures the token
 * pairs it hands to `ctx.theme.overrideTokens`, then asserts:
 *
 * 1. every overridden name exists in the DSH 0.2.2 `--dsw-*` token sheet (plus
 *    `--dsw-focus-ring-color`, which `focus.css` reads with a fallback and never
 *    declares itself);
 * 2. every value is a `{ light, dark }` pair of CSS colors;
 * 3. the important text / surface pairs keep a readable WCAG contrast ratio in
 *    both schemes.
 *
 * Run with `npm test` (or `node test/contrast.mjs`). No dependencies.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';

const here = dirname(fileURLToPath(import.meta.url));

/** Token names declared by the installed `dsh-client-ui-theme` token sheet. */
const TOKEN_SHEET = new Set([
  '--dsw-alias-bg-base',
  '--dsw-alias-bg-document-preview',
  '--dsw-alias-bg-document-selection',
  '--dsw-alias-bg-layer-1',
  '--dsw-alias-bg-layer-2',
  '--dsw-alias-bg-layer-3',
  '--dsw-alias-bg-mask-1',
  '--dsw-alias-bg-mask-2',
  '--dsw-alias-bg-mask-3',
  '--dsw-alias-bg-mask-drop',
  '--dsw-alias-bg-mask-photo',
  '--dsw-alias-bg-module-platform',
  '--dsw-alias-bg-multi-select',
  '--dsw-alias-bg-overlay',
  '--dsw-alias-bg-skeleton',
  '--dsw-alias-border-inverted',
  '--dsw-alias-border-inverted2',
  '--dsw-alias-border-l1',
  '--dsw-alias-border-l2',
  '--dsw-alias-border-l2-darkmode-thin',
  '--dsw-alias-border-l3',
  '--dsw-alias-border-l4',
  '--dsw-alias-brand-primary',
  '--dsw-alias-brand-primary-invert',
  '--dsw-alias-brand-primary-new-colorprimary-new-color',
  '--dsw-alias-brand-text',
  '--dsw-alias-button-contrast-fill',
  '--dsw-alias-button-elevated-fill',
  '--dsw-alias-button-floating-fill',
  '--dsw-alias-button-floating-hover',
  '--dsw-alias-button-ghost-active-border',
  '--dsw-alias-button-ghost-active-fill',
  '--dsw-alias-button-ghost-active-hover',
  '--dsw-alias-button-info-fill',
  '--dsw-alias-button-info-hover',
  '--dsw-alias-button-primary-dimmed',
  '--dsw-alias-button-primary-fill',
  '--dsw-alias-button-primary-hover',
  '--dsw-alias-button-tool-bar-fill',
  '--dsw-alias-button-tool-bar-fill-invisible',
  '--dsw-alias-button-tool-bar-hover',
  '--dsw-alias-code-diff-added',
  '--dsw-alias-code-diff-deleted',
  '--dsw-alias-file-diff-added-bg',
  '--dsw-alias-file-diff-added-gutter',
  '--dsw-alias-file-diff-added-marker',
  '--dsw-alias-file-diff-deleted-bg',
  '--dsw-alias-file-diff-deleted-gutter',
  '--dsw-alias-file-diff-deleted-marker',
  '--dsw-alias-illustration-background',
  '--dsw-alias-illustration-backing',
  '--dsw-alias-illustration-detail',
  '--dsw-alias-illustration-inset',
  '--dsw-alias-illustration-shadow',
  '--dsw-alias-illustration-surface',
  '--dsw-alias-interactive-bg-active',
  '--dsw-alias-interactive-bg-hover',
  '--dsw-alias-interactive-bg-hover-accent',
  '--dsw-alias-interactive-bg-hover-danger',
  '--dsw-alias-interactive-bg-hover-solid',
  '--dsw-alias-label-caption',
  '--dsw-alias-label-deep-diving',
  '--dsw-alias-label-deep-diving-shimmer',
  '--dsw-alias-label-dimmed',
  '--dsw-alias-label-document-preview',
  '--dsw-alias-label-primary',
  '--dsw-alias-label-primary-bluish',
  '--dsw-alias-label-primary-dimmed',
  '--dsw-alias-label-primary-foreground',
  '--dsw-alias-label-primary-inverted',
  '--dsw-alias-label-secondary',
  '--dsw-alias-label-shimmer',
  '--dsw-alias-label-tertiary',
  '--dsw-alias-link',
  '--dsw-alias-markdown-citation',
  '--dsw-alias-markdown-code-block',
  '--dsw-alias-markdown-code-block-banner',
  '--dsw-alias-markdown-code-segment-selected',
  '--dsw-alias-markdown-code-segment-unselected',
  '--dsw-alias-markdown-inline-code',
  '--dsw-alias-markdown-placeholder',
  '--dsw-alias-markdown-tag',
  '--dsw-alias-menu-group-header-fill',
  '--dsw-alias-menu-icon',
  '--dsw-alias-scrollbar-bg-l1',
  '--dsw-alias-scrollbar-bg-l2',
  '--dsw-alias-scrollbar-hover-l1',
  '--dsw-alias-scrollbar-hover-l2',
  '--dsw-alias-state-business-primary',
  '--dsw-alias-state-business-tertiary',
  '--dsw-alias-state-done-primary',
  '--dsw-alias-state-error-primary',
  '--dsw-alias-state-error-secondary',
  '--dsw-alias-state-idle-primary',
  '--dsw-alias-state-success-primary',
  '--dsw-alias-state-success-secondary',
  '--dsw-alias-state-success-tertiary',
  '--dsw-alias-state-warn-label',
  '--dsw-alias-state-warn-primary',
  '--dsw-alias-state-warn-secondary',
  '--dsw-alias-state-warn-tertiary',
  '--dsw-alias-switch-thumb',
  '--dsw-alias-toast-bg',
  '--dsw-alias-toast-label',
  '--dsw-alias-tooltip-bg',
  '--dsw-alias-tooltip-key-bg',
  '--dsw-alias-turn-trigger-bg',
  '--dsw-alias-turn-trigger-bg-hover',
  '--dsw-menu-surface-fill',
  '--dsw-specific-bubble',
  '--dsw-specific-bubble-highlight',
  '--dsw-specific-input-major',
  '--dsw-specific-login-input',
  '--dsw-specific-menu',
  '--dsw-specific-selector',
  '--dsw-specific-sidebar-fill',
  '--dsw-specific-sidebar-nav-item-active',
  '--dsw-specific-sidebar-nav-item-active-accent',
  '--dsw-specific-tip',
  // Read by ui-theme's focus.css through `var(..., fallback)`; never declared there.
  '--dsw-focus-ring-color',
]);

/** Load the Client half and return the token pairs it registers for `value`. */
function loadTokens(value = { preset: 'gruvbox', fontSize: 15, overridesDark: { '--dsw-alias-bg-base': '#010203' } }) {
  const source = readFileSync(join(here, '..', 'client.js'), 'utf8');
  let registered;
  const appended = [];
  const sandbox = {
    window: {
      queryLocalFonts: undefined,
      addEventListener() {},
      removeEventListener() {},
      localStorage: { getItem() { return null; }, setItem() {} },
      requestAnimationFrame() { return 0; },
      cancelAnimationFrame() {},
      __ModuleLoader__: {
        load(module) {
          registered = module;
        },
      },
    },
    MutationObserver: class { observe() {} disconnect() {} },
    setTimeout,
    clearTimeout,
    document: {
      body: {},
      querySelectorAll() { return []; },
      querySelector() { return null; },
      getElementById() { return null; },
      createElement(tagName) {
        return {
          tagName,
          dataset: {},
          textContent: '',
          remove() {
            this.removed = true;
          },
        };
      },
      head: {
        append(node) {
          appended.push(node);
        },
      },
    },
    console,
  };
  vm.runInNewContext(source, sandbox, { filename: 'client.js' });

  if (!registered) throw new Error('client.js did not call window.__ModuleLoader__.load');
  if (registered.id !== '@local/dsh-appearance') {
    throw new Error(`unexpected module id: ${registered.id}`);
  }

  const plugin = registered.factory();
  if (!Array.isArray(plugin.inject) || !plugin.inject.includes('theme')) {
    throw new Error('the Client plugin must inject the theme service');
  }

  let tokens;
  const sizes = [];
  plugin.apply({
    effect: (callback) => callback(),
    configForms: { get: () => ({ getSnapshot: () => ({ value }), subscribe: () => () => {} }) },
    slots: { inject: (_name, callback) => callback(), register: () => () => {} },
    locale: { bind: () => (key) => key, register: () => () => {} },
    theme: {
      overrideTokens(sourceName, overridden) {
        tokens = overridden;
        return () => {};
      },
      setFontSize(role, px) {
        sizes.push([role, px]);
      },
      getTheme() {
        return { fontSizes: { text: 14 } };
      },
    },
  });

  if (!tokens) throw new Error('apply() did not call ctx.theme.overrideTokens');

  // Body size goes through the role API: setFontSize(role, px), role "text".
  // Only when the plugin has an explicit value; otherwise DSH's own size stands.
  const [size] = sizes;
  if (value.fontSize && !size) throw new Error('apply() did not set the body text size');
  if (size && size[0] !== 'text') throw new Error(`setFontSize role must be "text", got ${JSON.stringify(size[0])}`);
  if (size && !(size[1] >= 10 && size[1] <= 22)) throw new Error(`body size out of range: ${size[1]}`);

  const styles = appended.filter((node) => node.tagName === 'style' && node.textContent.includes('::selection'));
  if (value.preset === 'gruvbox') {
    if (styles.length === 0) throw new Error('apply() did not inject the ::selection stylesheet');
    if (!styles[0].textContent.includes('body[data-ds-dark-theme] ::selection')) {
      throw new Error('the ::selection stylesheet has no dark-scheme rule');
    }
  } else if (styles.length !== 0) {
    throw new Error('the default preset must not color the text selection');
  }

  if (value.preset === 'default') {
    if (Object.keys(tokens).length !== 0) throw new Error('the default preset must not emit Gruvbox token overrides');
  } else {
    if (tokens['--dsw-alias-bg-base']?.dark !== '#010203') {
      throw new Error('a per-token dark override was not applied');
    }
    if (tokens['--dsw-alias-bg-base']?.light !== '#f9f5d7') {
      throw new Error('the light base color was not taken from the palette');
    }
  }

  return tokens;
}

/** Parse `#rgb`, `#rrggbb`, `#rrggbbaa` and `rgb()/rgba()` into [r, g, b, a]. */
function parseColor(value) {
  const text = value.trim();
  const hex = /^#([0-9a-f]{3,8})$/i.exec(text);
  if (hex) {
    let digits = hex[1];
    if (digits.length === 3 || digits.length === 4) {
      digits = [...digits].map((digit) => digit + digit).join('');
    }
    if (digits.length !== 6 && digits.length !== 8) return null;
    const channel = (index) => Number.parseInt(digits.slice(index, index + 2), 16);
    return [channel(0), channel(2), channel(4), digits.length === 8 ? channel(6) / 255 : 1];
  }
  const functional = /^rgba?\(([^)]+)\)$/i.exec(text);
  if (functional) {
    const parts = functional[1].split(/[,/]/).map((part) => part.trim()).filter(Boolean);
    if (parts.length < 3) return null;
    const channel = (part) => (part.endsWith('%') ? Number.parseFloat(part) * 2.55 : Number.parseFloat(part));
    return [channel(parts[0]), channel(parts[1]), channel(parts[2]), parts.length > 3 ? Number.parseFloat(parts[3]) : 1];
  }
  return null;
}

/** Flatten a possibly translucent color over an opaque backdrop. */
function flatten(color, backdrop) {
  const alpha = color[3];
  return [
    color[0] * alpha + backdrop[0] * (1 - alpha),
    color[1] * alpha + backdrop[1] * (1 - alpha),
    color[2] * alpha + backdrop[2] * (1 - alpha),
    1,
  ];
}

/** WCAG relative luminance of an opaque color. */
function luminance(color) {
  const channel = (value) => {
    const srgb = value / 255;
    return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(color[0]) + 0.7152 * channel(color[1]) + 0.0722 * channel(color[2]);
}

/** WCAG contrast ratio between two colors (translucent colors flatten over `backdrop`). */
function contrast(foreground, background) {
  const back = flatten(background, [255, 255, 255]);
  const front = flatten(foreground, back);
  const [bright, dark] = [luminance(front), luminance(back)].sort((left, right) => right - left);
  return (bright + 0.05) / (dark + 0.05);
}

const tokens = loadTokens();
// The stock preset must clear the override layer instead of leaking Gruvbox colors.
loadTokens({ preset: 'default' });
const problems = [];
const namePattern = /^--[a-z0-9-]+$/;

for (const [name, value] of Object.entries(tokens)) {
  if (!namePattern.test(name)) problems.push(`${name}: not a CSS custom property name`);
  else if (!TOKEN_SHEET.has(name)) problems.push(`${name}: not declared by the installed token sheet`);
  if (typeof value !== 'object' || value === null) {
    problems.push(`${name}: value must be a { light, dark } pair`);
    continue;
  }
  for (const scheme of ['light', 'dark']) {
    if (typeof value[scheme] !== 'string') problems.push(`${name}: missing ${scheme} value`);
    else if (!parseColor(value[scheme])) problems.push(`${name}: unparseable ${scheme} color ${value[scheme]}`);
  }
}

const color = (name, scheme) => tokens[name]?.[scheme];
/** Resolve a token name or a raw CSS color for one scheme. */
const value = (nameOrColor, scheme) =>
  nameOrColor.startsWith('--') ? parseColor(color(nameOrColor, scheme)) : parseColor(nameOrColor);
const ratio = (foregroundName, backgroundName, scheme) =>
  contrast(value(foregroundName, scheme), value(backgroundName, scheme));

/** [foreground, background, minimum ratio] pairs kept in both schemes. */
const CONTRAST_CHECKS = [
  ['--dsw-alias-label-primary', '--dsw-alias-bg-base', 7],
  ['--dsw-alias-label-primary', '--dsw-alias-bg-layer-2', 4.5],
  ['--dsw-alias-label-primary', '--dsw-alias-markdown-code-block', 4.5],
  ['--dsw-alias-label-primary', '--dsw-specific-sidebar-fill', 7],
  ['--dsw-alias-label-secondary', '--dsw-alias-bg-base', 4.5],
  ['--dsw-alias-label-tertiary', '--dsw-alias-bg-base', 3.5],
  ['--dsw-alias-label-dimmed', '--dsw-alias-bg-base', 2],
  ['--dsw-alias-link', '--dsw-alias-bg-base', 4.5],
  ['--dsw-alias-toast-label', '--dsw-alias-toast-bg', 4.5],
  ['--dsw-alias-label-primary-foreground', '--dsw-alias-brand-primary', 4.5],
  // Primary buttons switch to button-primary-hover under the pointer and keep the
  // foreground label, so the hover fill needs the same contrast budget.
  ['--dsw-alias-label-primary-foreground', '--dsw-alias-button-primary-hover', 4.5],
  // The send button paints a white glyph on the info fill in both states.
  ['#ffffff', '--dsw-alias-button-info-fill', 3],
  ['#ffffff', '--dsw-alias-button-info-hover', 3],
  ['--dsw-alias-state-business-primary', '--dsw-alias-bg-base', 3],
  ['--dsw-alias-state-success-primary', '--dsw-alias-bg-base', 3],
  ['--dsw-alias-state-warn-primary', '--dsw-alias-bg-base', 3],
  ['--dsw-alias-state-error-primary', '--dsw-alias-bg-base', 3],
  ['--dsw-alias-state-done-primary', '--dsw-alias-bg-base', 3],
  ['--dsw-alias-border-l1', '--dsw-alias-bg-base', 1.1],
  // `::selection` rules injected by the Client half: dark ink on the light
  // selection band, light ink on the dark one.
  ['#282828', '#d5c4a1', 4.5],
  ['#ebdbb2', '#665c54', 4.5],
];

for (const [foreground, background, minimum] of CONTRAST_CHECKS) {
  for (const scheme of ['light', 'dark']) {
    if (!color(foreground, scheme) || !color(background, scheme)) continue;
    const actual = ratio(foreground, background, scheme);
    const status = actual >= minimum ? 'ok  ' : 'FAIL';
    console.log(`${status} ${scheme.padEnd(5)} ${foreground} on ${background}: ${actual.toFixed(2)} (min ${minimum})`);
    if (actual < minimum) {
      problems.push(
        `${foreground} on ${background} (${scheme}): contrast ${actual.toFixed(2)} is below ${minimum}`,
      );
    }
  }
}

// Surfaces the UI stacks must stay distinguishable from the canvas.
for (const name of ['--dsw-alias-bg-layer-1', '--dsw-alias-bg-layer-2', '--dsw-alias-bg-layer-3']) {
  for (const scheme of ['light', 'dark']) {
    const actual = ratio(name, '--dsw-alias-bg-base', scheme);
    console.log(`${actual >= 1.02 ? 'ok  ' : 'FAIL'} ${scheme.padEnd(5)} ${name} vs canvas: ${actual.toFixed(3)}`);
    if (actual < 1.02) problems.push(`${name} (${scheme}) is indistinguishable from the canvas`);
  }
}

console.log(`\n${Object.keys(tokens).length} tokens checked.`);
if (problems.length > 0) {
  console.error(`\n${problems.length} problem(s):`);
  for (const problem of problems) console.error(`- ${problem}`);
  process.exitCode = 1;
} else {
  console.log('All palette checks passed.');
}
