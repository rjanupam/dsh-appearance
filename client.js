/**
 * DSH Gruvbox — Client half.
 *
 * Two pieces of the appearance are this plugin's:
 *
 *  1. The Gruvbox palette, as an alias-layer token override on the
 *     `dsh-client-ui-theme` client service (`ctx.theme.overrideTokens`), plus
 *     per-token user overrides layered on top of it.
 *  2. Fonts and text selection, which DSH exposes without tokens: the font
 *     stacks ride the `--dsh-font-family-{text,code}` hooks and `::selection`
 *     is plain CSS.
 *
 * Why token overrides instead of a registered theme id: in DSH 0.2.2 third-party
 * theme ids are an in-process extension — the Appearance row only offers
 * light / dark / system, and any other preference is not persisted. An override
 * layer is stable across settings changes and restarts, and carries one value per
 * color scheme, so light / dark / system all resolve to Gruvbox colors.
 *
 * The palette is derived from gruvbox dark hard (matched to the Kitty theme) with
 * a matching light hard scheme. Every token name below exists in the 0.2.2
 * `--dsw-*` token sheet; `npm run verify` checks that against the installed
 * bundle.
 */

window.__ModuleLoader__.load({
  id: '@local/dsh-theme-gruvbox',
  factory(require) {
    const React = require ? require('react') : { createElement() { return null; }, useState() {}, useEffect() {} };
    const h = React.createElement;
    /** Gruvbox dark hard — the palette the Kitty theme uses. */
    const dark = {
      bg0h: '#1d2021',
      bg0: '#282828',
      bg1: '#3c3836',
      bg2: '#504945',
      bg3: '#665c54',
      bg4: '#7c6f64',
      gray: '#928374',
      fg4: '#a89984',
      fg3: '#bdae93',
      fg2: '#d5c4a1',
      fg1: '#ebdbb2',
      fg0: '#fbf1c7',
      red: '#cc241d',
      redBright: '#fb4934',
      green: '#98971a',
      greenBright: '#b8bb26',
      yellow: '#d79921',
      yellowBright: '#fabd2f',
      blue: '#458588',
      blueBright: '#83a598',
      purple: '#b16286',
      purpleBright: '#d3869b',
      aqua: '#689d6a',
      aquaBright: '#8ec07c',
      orange: '#d65d0e',
    };

    /** Gruvbox light hard — the light-scheme counterpart, same color roles. */
    const light = {
      bg0h: '#f9f5d7',
      bg0: '#fbf1c7',
      bg1: '#ebdbb2',
      bg2: '#d5c4a1',
      bg3: '#bdae93',
      bg4: '#a89984',
      gray: '#928374',
      fg4: '#7c6f64',
      fg3: '#665c54',
      fg2: '#504945',
      fg1: '#3c3836',
      fg0: '#282828',
      red: '#9d0006',
      redBright: '#cc241d',
      green: '#79740e',
      greenBright: '#98971a',
      yellow: '#b57614',
      yellowBright: '#d79921',
      blue: '#076678',
      blueBright: '#458588',
      purple: '#8f3f71',
      purpleBright: '#b16286',
      aqua: '#427b58',
      aquaBright: '#689d6a',
      orange: '#af3a03',
    };

    /** One value per color scheme — the shape `overrideTokens` requires. */
    const pair = (lightValue, darkValue) => ({
      light: lightValue,
      dark: darkValue,
    });

    const tokens = {
      // ---- surfaces -------------------------------------------------------
      '--dsw-alias-bg-base': pair(light.bg0h, dark.bg0h),
      '--dsw-alias-bg-layer-1': pair(light.bg0, dark.bg0),
      '--dsw-alias-bg-layer-2': pair('#f2e5bc', dark.bg1),
      '--dsw-alias-bg-layer-3': pair(light.bg1, dark.bg2),
      '--dsw-alias-bg-overlay': pair(light.bg0, dark.bg1),
      '--dsw-alias-bg-multi-select': pair(light.bg1, dark.bg1),
      '--dsw-alias-bg-module-platform': pair(light.bg1, dark.bg0),
      '--dsw-alias-bg-skeleton': pair('#0000000f', '#ebdbb214'),
      '--dsw-alias-bg-document-preview': pair(light.bg0, dark.bg0),
      '--dsw-alias-label-document-preview': pair(light.fg4, dark.fg4),
      '--dsw-specific-sidebar-fill': pair(light.bg1, dark.bg0),
      '--dsw-specific-sidebar-nav-item-active': pair(light.bg2, dark.bg1),
      '--dsw-specific-sidebar-nav-item-active-accent': pair(light.bg1, dark.bg1),
      '--dsw-menu-surface-fill': pair('#fbf1c7b3', '#282828a3'),
      '--dsw-alias-menu-group-header-fill': pair('#fbf1c7f0', '#3c3836f0'),
      '--dsw-specific-bubble': pair(light.bg1, dark.bg1),
      '--dsw-specific-bubble-highlight': pair(light.bg2, dark.bg2),
      '--dsw-specific-input-major': pair(light.bg0, dark.bg0),
      '--dsw-specific-login-input': pair(light.bg0h, dark.bg0),
      '--dsw-specific-selector': pair(light.bg1, dark.bg1),
      '--dsw-specific-tip': pair(light.bg1, dark.bg1),
      '--dsw-alias-markdown-code-block': pair(light.bg1, dark.bg0),
      '--dsw-alias-markdown-code-block-banner': pair(light.bg1, dark.bg0),
      '--dsw-alias-markdown-inline-code': pair(light.bg1, dark.bg1),
      '--dsw-alias-markdown-tag': pair(light.bg1, dark.bg1),
      '--dsw-alias-markdown-citation': pair(light.bg1, dark.bg1),
      '--dsw-alias-markdown-placeholder': pair(light.bg1, dark.bg1),
      '--dsw-alias-markdown-code-segment-selected': pair(light.bg2, dark.bg2),
      '--dsw-alias-markdown-code-segment-unselected': pair(light.bg0, dark.bg0),

      // ---- labels ---------------------------------------------------------
      '--dsw-alias-label-primary': pair(light.fg1, dark.fg1),
      '--dsw-alias-label-secondary': pair(light.fg2, dark.fg4),
      '--dsw-alias-label-tertiary': pair(light.fg3, dark.gray),
      '--dsw-alias-label-dimmed': pair(light.bg4, dark.bg4),
      '--dsw-alias-label-caption': pair(light.bg4, dark.bg3),
      '--dsw-alias-label-primary-dimmed': pair(light.fg0, dark.fg2),
      '--dsw-alias-label-primary-inverted': pair(light.bg0, dark.bg0),
      '--dsw-alias-label-primary-foreground': pair(light.bg0, dark.bg0h),
      '--dsw-alias-label-primary-bluish': pair(light.fg1, dark.fg1),
      '--dsw-alias-label-deep-diving': pair(light.blue, dark.blueBright),
      '--dsw-alias-link': pair(light.blue, dark.blueBright),
      '--dsw-alias-brand-primary': pair(light.fg0, dark.fg1),
      '--dsw-alias-brand-primary-invert': pair(light.fg0, dark.fg1),
      '--dsw-alias-brand-text': pair(light.fg0, dark.fg1),
      '--dsw-alias-menu-icon': pair(light.fg1, dark.fg1),

      // ---- borders --------------------------------------------------------
      '--dsw-alias-border-l1': pair(light.bg1, dark.bg1),
      '--dsw-alias-border-l2': pair(light.bg2, dark.bg2),
      '--dsw-alias-border-l2-darkmode-thin': pair(light.bg2, dark.bg1),
      '--dsw-alias-border-l3': pair(light.bg3, dark.bg3),
      '--dsw-alias-border-l4': pair(light.bg4, dark.bg4),

      // ---- interactive / buttons -----------------------------------------
      '--dsw-alias-interactive-bg-hover': pair(light.bg2, dark.bg1),
      '--dsw-alias-interactive-bg-active': pair(light.bg2, dark.bg2),
      '--dsw-alias-interactive-bg-hover-accent': pair(light.bg3, dark.bg2),
      '--dsw-alias-interactive-bg-hover-solid': pair(light.bg2, dark.bg1),
      '--dsw-alias-interactive-bg-hover-danger': pair('#cc241d26', '#fb493433'),
      '--dsw-alias-button-elevated-fill': pair(light.bg0, dark.bg1),
      '--dsw-alias-button-floating-fill': pair(light.bg0, dark.bg0),
      '--dsw-alias-button-floating-hover': pair(light.bg1, dark.bg1),
      '--dsw-alias-button-ghost-active-border': pair(light.bg4, dark.bg3),
      '--dsw-alias-button-ghost-active-fill': pair(light.bg1, dark.bg1),
      '--dsw-alias-button-ghost-active-hover': pair(light.bg2, dark.bg2),
      '--dsw-alias-button-primary-dimmed': pair(light.bg1, dark.bg1),
      '--dsw-alias-button-primary-hover': pair(light.fg1, dark.fg0),      '--dsw-alias-button-contrast-fill': pair(light.fg0, dark.fg1),
      '--dsw-alias-button-info-fill': pair(light.blue, dark.blueBright),
      '--dsw-alias-button-info-hover': pair(light.blueBright, dark.blue),
      '--dsw-alias-button-tool-bar-fill': pair('#665c5499', '#3c383680'),
      '--dsw-alias-button-tool-bar-hover': pair('#665c5499', '#50494599'),
      '--dsw-alias-switch-thumb': pair(light.bg0, dark.bg4),
      '--dsw-focus-ring-color': pair(light.blue, dark.blueBright),

      // ---- states ---------------------------------------------------------
      '--dsw-alias-state-business-primary': pair(light.blue, dark.blueBright),
      '--dsw-alias-state-business-tertiary': pair(light.bg1, dark.bg1),
      '--dsw-alias-state-success-primary': pair(light.green, dark.green),
      '--dsw-alias-state-success-secondary': pair(light.greenBright, dark.greenBright),
      '--dsw-alias-state-success-tertiary': pair(light.bg1, dark.bg1),
      '--dsw-alias-state-warn-primary': pair(light.yellow, dark.yellow),
      '--dsw-alias-state-warn-secondary': pair(light.yellowBright, dark.yellowBright),
      '--dsw-alias-state-warn-tertiary': pair(light.bg1, dark.bg1),
      '--dsw-alias-state-warn-label': pair(light.yellow, dark.yellowBright),
      '--dsw-alias-state-error-primary': pair(light.red, dark.redBright),
      '--dsw-alias-state-error-secondary': pair(light.redBright, dark.red),
      '--dsw-alias-state-done-primary': pair(light.purple, dark.purpleBright),
      '--dsw-alias-state-idle-primary': pair(light.bg3, dark.gray),
      '--dsw-alias-code-diff-added': pair('#79740e14', '#98971a24'),
      '--dsw-alias-code-diff-deleted': pair('#9d000614', '#fb493424'),
      '--dsw-alias-file-diff-added-bg': pair('#e4ecd2', '#2b3a24'),
      '--dsw-alias-file-diff-added-gutter': pair('#eef4e2', '#1f2a1a'),
      '--dsw-alias-file-diff-added-marker': pair(light.green, dark.greenBright),
      '--dsw-alias-file-diff-deleted-bg': pair('#f5e0da', '#3a2420'),
      '--dsw-alias-file-diff-deleted-gutter': pair('#faebe7', '#2a1915'),
      '--dsw-alias-file-diff-deleted-marker': pair(light.red, dark.redBright),

      // ---- elevation / scrollbars ----------------------------------------
      '--dsw-alias-toast-bg': pair(light.fg1, dark.bg2),
      '--dsw-alias-toast-label': pair(light.bg0, dark.fg1),
      '--dsw-alias-tooltip-bg': pair(light.fg1, dark.bg2),
      '--dsw-alias-scrollbar-bg-l1': pair(light.bg1, dark.bg2),
      '--dsw-alias-scrollbar-bg-l2': pair(light.bg2, dark.bg3),
      '--dsw-alias-scrollbar-hover-l1': pair(light.bg2, dark.bg3),
      '--dsw-alias-scrollbar-hover-l2': pair(light.bg3, dark.bg4),
      // Selections over original document colors (document preview).
      '--dsw-alias-bg-document-selection': pair('#07667866', '#83a59866'),
    };

    const SOURCE = '@local/dsh-theme-gruvbox';
    const CHROME_ID = 'dsh-gruvbox-chrome';

    /**
     * Text selection is the one piece of chrome DSH does not expose as a token:
     * no stylesheet in the client declares `::selection`, so it keeps the
     * browser default. Ink and band come from the palette; the dark rule follows
     * the `data-ds-dark-theme` attribute ui-layout sets on the body.
     */
    const SELECTION = {
      light: { background: light.bg2, color: light.fg0 },
      dark: { background: dark.bg3, color: dark.fg1 },
    };

    return {
      name: 'dsh-theme-gruvbox',
      inject: ['theme', 'configForms', 'slots'],
      apply(ctx) {
        const form = ctx.configForms.get('dsh-theme-gruvbox');
        const read = () => form.getSnapshot().value || {};

        /** DSH's own body size, shown when the plugin has no explicit value. */
        const nativeFontSize = () => {
          try { return ctx.theme.getTheme()?.fontSizes?.text; } catch { return undefined; }
        };

        /** Fonts and selection: one stylesheet, rewritten on every settings change. */
        const applyChrome = (value, preset) => {
          let node = document.getElementById(CHROME_ID);
          if (!node) {
            node = document.createElement('style');
            node.id = CHROME_ID;
            document.head.append(node);
          }
          const rules = [];
          if (value.uiFont) rules.push(`body{--dsh-font-family-text:${value.uiFont}!important}`);
          if (value.codeFont) rules.push(`body{--dsh-font-family-code:${value.codeFont}!important}`);
          if (preset === 'gruvbox') {
            rules.push(`::selection{background-color:${SELECTION.light.background};color:${SELECTION.light.color}}`);
            rules.push(`body[data-ds-dark-theme] ::selection{background-color:${SELECTION.dark.background};color:${SELECTION.dark.color}}`);
          }
          node.textContent = rules.join('\n');
        };

        const rebuild = () => {
          const value = read();
          const preset = value.preset === 'default' ? 'default' : 'gruvbox';
          const overridesLight = value.overridesLight || {};
          const overridesDark = value.overridesDark || {};
          const merged = {};
          if (preset === 'gruvbox') {
            for (const [name, base] of Object.entries(tokens)) {
              merged[name] = {
                light: overridesLight[name] || base.light,
                dark: overridesDark[name] || base.dark,
              };
            }
          }
          try {
            ctx.theme.overrideTokens(SOURCE, merged);
          } catch (error) {
            console.warn('[dsh-theme-gruvbox] token override failed', error);
          }
          if (value.fontSize) {
            const px = Math.round(Number(value.fontSize));
            if (Number.isFinite(px)) {
              try {
                ctx.theme.setFontSize('text', Math.min(22, Math.max(10, px)));
              } catch (error) {
                console.warn('[dsh-theme-gruvbox] body size rejected', error);
              }
            }
          }
          applyChrome(value, preset);
        };

        ctx.effect(() => {
          rebuild();
          return form.subscribe(rebuild);
        }, 'dsh-theme-gruvbox settings');

        ctx.effect(() => () => document.getElementById(CHROME_ID)?.remove(), 'dsh-theme-gruvbox chrome');

        const styles = {
          root: { maxWidth: 860, margin: '0 auto', padding: '28px 32px 48px', color: 'var(--dsw-alias-label-primary)', fontFamily: 'var(--dsh-font-family-text, inherit)', display: 'grid', gap: 18 },
          intro: { margin: '0 0 4px', color: 'var(--dsw-alias-label-secondary)', fontSize: 13, lineHeight: 1.5 },
          card: { border: '1px solid var(--dsw-alias-border-l2)', background: 'var(--dsw-alias-bg-layer-1)', borderRadius: 14, padding: 20, display: 'grid', gap: 16 },
          title: { margin: 0, fontSize: 16, fontWeight: 650 },
          row: { display: 'grid', gridTemplateColumns: 'minmax(150px, 1fr) minmax(220px, 2fr)', alignItems: 'center', gap: 16 },
          label: { fontSize: 13, fontWeight: 550 },
          hint: { color: 'var(--dsw-alias-label-tertiary)', fontSize: 12, marginTop: 4 },
          control: { boxSizing: 'border-box', minWidth: 0, width: '100%', border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 8, padding: '9px 11px', color: 'var(--dsw-alias-label-primary)', background: 'var(--dsw-alias-bg-base)', font: 'inherit' },
          preset: { display: 'flex', gap: 10 },
          presetButton: { flex: 1, minWidth: 0, textAlign: 'left', border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 10, padding: 12, background: 'var(--dsw-alias-bg-base)', color: 'inherit', cursor: 'pointer' },
          swatches: { display: 'flex', overflow: 'hidden', height: 24, borderRadius: 6, marginBottom: 9 },
          tokenGroup: { border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 10, overflow: 'hidden' },
          tokenHead: { padding: '12px 14px', cursor: 'pointer', background: 'var(--dsw-alias-bg-layer-1)', fontWeight: 600 },
          tokenRow: { display: 'grid', gridTemplateColumns: 'minmax(160px,1fr) 74px 74px 36px', alignItems: 'center', gap: 10, borderTop: '1px solid var(--dsw-alias-border-l1)', padding: '8px 12px' },
          tokenInput: { width: 48, height: 30, padding: 2, border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 6, background: 'transparent' },
          button: { border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 8, padding: '8px 11px', background: 'var(--dsw-alias-bg-layer-1)', color: 'inherit', cursor: 'pointer' },
        };
        function FontPicker({ value, onChange, mono }) {
          const fallback = mono ? 'monospace' : 'sans-serif';
          const [shown, setShown] = React.useState(false);
          const [query, setQuery] = React.useState('');
          const [apiFonts, setApiFonts] = React.useState(null);
          const current = (value || '').match(/^\s*["']?([^,"']+)/)?.[1] || '';
          const families = [...new Set([...(window.__DSH_GRUVBOX_FONTS__ || []), ...(apiFonts || [])])].sort((a,b) => a.localeCompare(b));
          const search = async () => {
            setShown(true);
            if (apiFonts || typeof window.queryLocalFonts !== 'function') return;
            try { const entries = await window.queryLocalFonts(); setApiFonts([...new Set(entries.map(x => x.family).filter(Boolean))]); } catch { setApiFonts([]); }
          };
          const filtered = families.filter(f => f.toLowerCase().includes(query.toLowerCase()));
          return h('div', { style: { position: 'relative' } },
            h('button', { type: 'button', style: { ...styles.control, textAlign: 'left', cursor: 'pointer' }, onClick: search }, current || 'Choose an installed font…', h('span', { style: { float: 'right', opacity: .65 } }, shown ? '▴' : '▾')),
            shown && h('div', { style: { position: 'absolute', zIndex: 20, top: 'calc(100% + 5px)', left: 0, right: 0, minWidth: 260, padding: 8, border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 10, background: 'var(--dsw-alias-bg-layer-1)', boxShadow: '0 12px 32px #0005' } },
              h('input', { autoFocus: true, value: query, placeholder: 'Search installed fonts…', onChange: e => setQuery(e.target.value), style: styles.control }),
              h('div', { style: { maxHeight: 240, overflowY: 'auto', marginTop: 6 } },
                h('button', { style: { ...styles.button, display: 'block', width: '100%', textAlign: 'left', marginBottom: 4 }, onClick: () => { onChange(''); setShown(false); } }, 'Use DSH default'),
                ...filtered.map(f => h('button', { key: f, type: 'button', onClick: () => { onChange(`"${f}", ${fallback}`); setShown(false); setQuery(''); }, style: { display: 'block', width: '100%', textAlign: 'left', padding: '8px 10px', border: 0, borderRadius: 6, background: 'transparent', color: 'inherit', cursor: 'pointer' } }, h('span', { style: { fontSize: 13 } }, f), h('span', { style: { display: 'block', fontFamily: `"${f}", ${fallback}`, opacity: .75, fontSize: 12 } }, 'The quick brown fox · Aa 0123'))),
                filtered.length === 0 && h('div', { style: styles.hint }, families.length ? 'No matching installed fonts.' : 'No font list available; use the manual stack below.'))),
            shown && h('button', { 'aria-label': 'Close font picker', onClick: () => setShown(false), style: { position: 'fixed', inset: 0, zIndex: 19, border: 0, background: 'transparent' } }));
        }
        const page = function Appearance() {
          const [snapshot, setSnapshot] = React.useState(read());
          const [search, setSearch] = React.useState('');
          const [open, setOpen] = React.useState('surfaces');
          React.useEffect(() => form.subscribe(() => setSnapshot(read())), []);
          const set = (key, v) => {
            try {
              const write = form.set(key, v);
              if (write && typeof write.catch === 'function') {
                write.catch(error => console.warn('[dsh-theme-gruvbox] write rejected', key, error));
              }
            } catch (error) {
              console.warn('[dsh-theme-gruvbox] write rejected', key, error);
            }
          };
          const preset = snapshot.preset === 'default' ? 'default' : 'gruvbox';
          const bodySize = Number(snapshot.fontSize) || nativeFontSize() || 14;
          const groups = { surfaces: 'Surface', labels: 'Labels', borders: 'Borders', interactive: 'Interactive and buttons', states: 'States and diffs', markdown: 'Markdown and code', misc: 'Elevation and scrollbars' };
          const groupFor = name => name.includes('label') || name.includes('link') || name.includes('brand') ? 'labels' : name.includes('border') ? 'borders' : name.includes('button') || name.includes('interactive') || name.includes('switch') || name.includes('focus') ? 'interactive' : name.includes('state') || name.includes('diff') ? 'states' : name.includes('markdown') ? 'markdown' : name.includes('toast') || name.includes('tooltip') || name.includes('scrollbar') ? 'misc' : 'surfaces';
          const keys = Object.keys(tokens).filter(k => k.includes(search.toLowerCase()));
          const renderTokenGroup = (group, title) => h('details', { key: group, style: styles.tokenGroup, open: open === group, onToggle: e => setOpen(e.currentTarget.open ? group : '') }, h('summary', { style: styles.tokenHead }, title), open === group && keys.filter(k => groupFor(k) === group).map(k => h('div', { key: k, style: styles.tokenRow }, h('code', { style: { fontSize: 11, overflowWrap: 'anywhere' } }, k), h('input', { title: 'Light scheme', 'aria-label': `${k} light color`, type: 'color', style: styles.tokenInput, value: snapshot.overridesLight?.[k] || tokens[k].light.slice(0, 7), onChange: e => set('overridesLight', { ...(snapshot.overridesLight || {}), [k]: e.target.value }) }), h('input', { title: 'Dark scheme', 'aria-label': `${k} dark color`, type: 'color', style: styles.tokenInput, value: snapshot.overridesDark?.[k] || tokens[k].dark.slice(0, 7), onChange: e => set('overridesDark', { ...(snapshot.overridesDark || {}), [k]: e.target.value }) }), h('button', { title: 'Reset this token', 'aria-label': `Reset ${k}`, style: styles.button, onClick: () => { const a = { ...(snapshot.overridesLight || {}) }; const b = { ...(snapshot.overridesDark || {}) }; delete a[k]; delete b[k]; set('overridesLight', a); set('overridesDark', b); } }, '↺'))));
          return h('div', { style: styles.root },
            h('header', null, h('h1', { style: { ...styles.title, fontSize: 22, marginBottom: 6 } }, 'Appearance'), h('p', { style: styles.intro }, 'Choose your colors and fonts. Light and dark colors follow the setting in General.')),
            h('section', { style: styles.card }, h('h2', { style: styles.title }, 'Color theme'), h('div', { style: styles.preset }, ...[['default','Default','DSH’s built-in colors'],['gruvbox','Gruvbox','Dark hard and light hard']].map(([id,name,desc]) => h('button', { key: id, type: 'button', onClick: () => set('preset', id), style: { ...styles.presetButton, outline: preset === id ? '2px solid var(--dsw-alias-state-business-primary)' : 'none' } }, h('span', { style: styles.swatches }, ...(id === 'default' ? ['#151517','#28282b','#777'] : ['#1d2021','#665c54','#fabd2f']).map(c => h('i', { key: c, style: { flex: 1, background: c } }))), h('strong', null, name), h('div', { style: styles.hint }, desc))))),
            h('section', { style: styles.card }, h('h2', { style: styles.title }, 'Fonts'), h('div', { style: styles.row }, h('div', null, h('div', { style: styles.label }, 'Interface font'), h('div', { style: styles.hint }, 'Pick a font installed on this computer.')), h(FontPicker, { value: snapshot.uiFont, onChange: v => set('uiFont', v) })), h('div', { style: styles.row }, h('div', null, h('div', { style: styles.label }, 'Code font'), h('div', { style: styles.hint }, 'Used in code and monospace surfaces.')), h(FontPicker, { value: snapshot.codeFont, onChange: v => set('codeFont', v), mono: true })), h('details', null, h('summary', { style: { ...styles.label, cursor: 'pointer' } }, 'Advanced font stacks'), h('div', { style: { display: 'grid', gap: 10, marginTop: 10 } }, h('label', null, 'UI stack', h('input', { style: styles.control, value: snapshot.uiFont || '', placeholder: '"IBM Plex Sans", sans-serif', onChange: e => set('uiFont', e.target.value) })), h('label', null, 'Code stack', h('input', { style: styles.control, value: snapshot.codeFont || '', placeholder: '"Cascadia Code", monospace', onChange: e => set('codeFont', e.target.value) })))), h('div', { style: styles.row }, h('div', null, h('div', { style: styles.label }, `Body text · ${bodySize}px`), h('div', { style: styles.hint }, '10–22 px. Terminal sizing is unaffected.'), h('button', { style: { ...styles.button, marginTop: 8 }, onClick: () => set('fontSize', 0) }, 'Use DSH size')), h('input', { type: 'range', min: 10, max: 22, value: bodySize, onChange: e => set('fontSize', Math.min(22, Math.max(10, Number(e.target.value)))) }))),
            h('section', { style: styles.card }, h('div', { style: { display: 'flex', gap: 12, alignItems: 'center' } }, h('div', { style: { flex: 1 } }, h('h2', { style: styles.title }, 'Color tokens'), h('div', { style: styles.hint }, preset === 'gruvbox' ? 'Overrides apply independently to light and dark schemes.' : 'Pick the Gruvbox preset to edit individual colors.')), preset === 'gruvbox' && h('input', { value: search, placeholder: 'Search tokens…', onChange: e => setSearch(e.target.value), style: { ...styles.control, width: 210 } })), preset === 'gruvbox' && Object.entries(groups).map(([group,title]) => renderTokenGroup(group,title)), preset === 'gruvbox' && h('button', { style: { ...styles.button, justifySelf: 'start' }, onClick: () => { set('overridesLight', {}); set('overridesDark', {}); } }, 'Reset all token overrides')));
        };
        ctx.effect(() => ctx.slots.inject('settings.section', () => {
          const register = () => ctx.slots.register({ name: 'settings.section', id: 'dsh-theme-gruvbox-appearance', order: 12, label: 'Appearance' }, page);
          return typeof ctx.configForms.whileServed === 'function'
            ? ctx.configForms.whileServed(['dsh-theme-gruvbox'], register)
            : register();
        }), 'dsh-theme-gruvbox settings page');
      },
    };
  },
});
