# DSH Appearance

Appearance panel for DeepSeek Harness 0.3.0-rc.2: Gruvbox palettes, installed system
fonts, per-token color overrides, and the sidebar tweaks. Changes apply live and
persist per profile.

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
  size (10–22 px) through DSH's own size setting. Reset stops overriding it and puts
  DSH's setting back to its 14 px default. The picker asks the browser for
  its own font list (Chromium's Local Font Access API) and only falls back to the
  DSH host's list when the browser will not share one, so a WSL host with a
  Windows browser lists fonts the browser can actually render.
- **Color tokens** — every token the palette defines, grouped and searchable,
  editable per light/dark scheme, with per-token and global reset. Overrides sit
  on top of the selected preset.
- **Text selection** colored to match the palette.
- **Phone composer Enter** — on phones and tablets, plain Enter in the composer
  inserts a newline instead of sending. Use the send button or Ctrl/Cmd+Enter to
  send; an open slash/reference menu still uses Enter to pick its highlighted
  entry. Desktop keeps Enter-to-send.
- **Live apply** — preset, fonts and token overrides repaint the running window; no
  restart. The plugin owns exactly one token layer and disposes it on unload, so a
  swap or disable cannot leave the old palette behind.
- **Sidebar** — the three sidebar preferences (most-recent chat order, compact
  sidebar, workspace name on each chat), plus the browser-style chat-switching
  shortcuts. In most-recent order, keep Ctrl held and press Tab repeatedly to walk
  back through the chats; the order updates when you release Ctrl. Compact mode folds the panel rows into one icon strip that shares the
  session header's single row, hides the full-width New Session row in favor of a
  header icon, folds the footer into one line and puts a one-press Settings button
  beside the account chip.
- **Notifications** — browser alerts when a chat's run goes idle and when the
  agent asks you a question, with an optional chime and a click-through to that
  chat. Off until you turn it on; see [Notifications](#notifications).
- **Panel pins** — sidebar launchers you unpin stay unpinned across page
  reloads. The shipped sidebar keeps that list in memory only, so the plugin
  mirrors it into `localStorage` (`dsh.sidebar-panel-pins`) and re-applies it to
  the sidebar's own pin store on every load.
- **Harness provider mark** — every chat served by a harness carries that
  provider's mark on the row's second line, at the bottom right, whatever the
  grouping or the workspace-name preference above. It comes from the
  `harnessInfo` service `@local/dsh-agent-harnesses` provides, and the row's
  leading cell stays free for DSH's own status dot.

Values live in six fields (`preset`, `uiFont`, `codeFont`, `fontSize`,
`overridesLight`, `overridesDark`) and persist through DSH's settings service into
the profile's `cordis.patch.yml`. The notification switches and the panel-pin
list are separate: they live in this browser's `localStorage` under
`dsh.notifications` and `dsh.sidebar-panel-pins`.

## Notifications

Open **Settings → Appearance → Notifications** and turn on **Desktop
notifications**; the browser asks for permission at that point, and **Send test**
checks the whole path immediately.

- **Finished runs** — one alert per chat when its agent goes idle. The alert is
  keyed to the chat, so a later run replaces the old notification instead of
  stacking, and a subagent's own session stays quiet.
- **Questions** — an alert when the agent asks for input, carrying the first
  question. It watches the same question card the chat UI publishes, so the
  normal answer card, countdown and deadline are untouched.
- **Click** — focuses this window and opens that chat.
- **Background only** (default on) — no alerts while this window is visible and
  focused. Turn it off to alert even with the chat in front.
- **Sound** — a short two-note chime played by the page. Browsers may keep audio
  suspended until you interact with the page; the alert still appears.

Notifications are per browser: they need the DSH page open in a tab with the site
permission granted, and they do not reach other devices or a closed tab.
Everything runs in the Client half, so toggling them needs no Host restart, and a
build without the `sessions` or `uiSession` Client service simply keeps the rest
of the plugin as it is.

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
