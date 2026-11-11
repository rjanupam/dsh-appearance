# DSH Gruvbox theme

A DeepSeek Harness plugin that paints the Web/Desktop client with **Gruvbox**, using
the alias-token layer of the installed `@deepseek-ai/dsh-client-ui-theme` extension
point. The dark palette is Gruvbox Dark **Hard**, matched to the Kitty palette in
`~/.config/kitty/current-theme.conf`; the light palette is Gruvbox Light **Hard**, so
the Light / Dark / System appearance choices keep working.

## Install

Either use **Settings → Plugins** in the client and install the folder as a local
bundle, or install it into a profile from the CLI:

```powershell
dsh plugin --profile desktop add 'link:C:\Users\USER\devel\dsh-theme-gruvbox'
```

An agent can do the same through the `plugin_manager` tool:

```
plugin_manager install_bundle target="link:C:/Users/USER/devel/dsh-theme-gruvbox"
```

The package declares a bundle patch (`cordis.patch.yml`) plus a client half
(`dsh.client` in `package.json`), so it installs as one bundle in the profile's
`dsh.profile.bundles` list. Reload the client page after installing; disabling the
bundle in **Settings → Plugins** restores the stock palette.

## How it works

The Host half (`index.js`) is an empty plugin: it exists only so the client-module
registry publishes this package's client bundle. The Client half (`client.js`) is a
plain module-loader bundle whose plugin injects `theme` and calls:

```js
ctx.theme.overrideTokens('@local/dsh-theme-gruvbox', { '--dsw-alias-bg-base': { light, dark }, ... })
```

`ui-layout`'s theme presenter writes `snapshot.active.tokens` as CSS custom properties
on `document.body`, so every overridden `--dsw-*` token repaints including components
that read the token sheet directly.

Two notes on the API (DSH 0.2.2-rc.1):

- `ctx.theme` is a **Client** service. A Host-side plugin that injects `theme` never
  applies, so the palette must live in the client bundle.
- Third-party theme ids are an in-process extension: the Appearance row offers only
  Light / Dark / System and a non-built-in preference is not persisted. Registering a
  theme id therefore paints nothing until something calls `setTheme`, and the
  preference is reverted whenever the settings document is adopted. An override layer
  is the stable route and is the one used here.

## Palette

`client.js` defines the two Gruvbox palettes and maps the DSH alias tokens onto them:
surfaces, layers, sidebar, menus, bubbles, composer, code blocks, borders, labels,
links, buttons, states, diffs, toasts, tooltips, document selections and scrollbars.
The mappings are one `{ light, dark }` pair per token, which is the shape
`overrideTokens` validates.

Text selection is the one piece of chrome DSH does not expose as a token — no
stylesheet in the client declares `::selection`, so it keeps the browser default
blue. The Client half therefore also injects a two-rule stylesheet
(`background: bg2 / bg3`, `color: fg0 / fg1`, following `body[data-ds-dark-theme]`)
so selected text uses the palette in both schemes.

## Test

```powershell
node test/contrast.mjs
```

The check loads `client.js` through a `__ModuleLoader__` stub, verifies that every
overridden name exists in the installed token sheet (plus `--dsw-focus-ring-color`,
which `focus.css` reads with a fallback), and asserts WCAG contrast for the important
text/surface pairs in both schemes.

The Client half also sets the DSH text-font variable to **IBM Plex Sans** while the plugin is active. This affects the interface and conversation text; code and sidebar terminal fonts remain controlled by their separate DSH font settings. The font is installed locally on this machine, so other machines without IBM Plex Sans will use DSH's built-in fallback stack.

## License

Copyright (C) 2026 Anupam Jain

This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version. See [LICENSE](./LICENSE).
