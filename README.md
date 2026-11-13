# DSH Gruvbox

Appearance panel for DeepSeek Harness 0.2.2: Gruvbox palettes, installed system
fonts, and per-token color overrides. Changes apply live and persist per profile.

## Install

Linked checkout into the desktop profile:

```sh
dsh plugin --profile desktop add <path-to-this-repo>
```

Restart DSH once after installing, then open **Settings → Appearance**. A restart
is also needed after changing `index.js`; Client-half changes reload over HMR.

## What it does

- **Presets** — `Default` (stock DSH colors) or `Gruvbox` (dark hard and light
  hard). Light / dark / system stays in Settings → General; each preset carries
  both schemes.
- **Fonts** — searchable list of the families installed on this machine, separate
  UI and code stacks, manual CSS stacks when you want to type one, and body text
  size (10–22 px) through DSH's own size setting.
- **Color tokens** — every token the palette defines, grouped and searchable,
  editable per light/dark scheme, with per-token and global reset. Overrides sit
  on top of the selected preset.
- **Text selection** colored to match the palette.

Values live in six fields (`preset`, `uiFont`, `codeFont`, `fontSize`,
`overridesLight`, `overridesDark`) and persist through DSH's settings service into
the profile's `cordis.patch.yml`.

## Notes

- The terminal keeps its own font and cell size; xterm measures that grid itself.
- No font files are bundled — only family names, so fonts must be installed locally.
- Uninstalling removes the color overrides and injected styles. A font chosen in
  DSH's own settings stays.

## Development

```sh
npm test        # palette checks + client-half smoke test
npm run verify  # those, plus token names against the installed DSH bundle
```

`test/verify.mjs` reads the installed `app.asar`; set `DSH_ASAR` (and
`DSH_ASAR_TOOL`) to point at a different build, or it skips the token check.

## License

MIT. The settings page and font picker are modelled on
[@hmkk/dsh-appearance](https://github.com/LX-HMKK/DSH-appearance) (MIT).
