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
  id: '@local/dsh-appearance',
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

    const SOURCE = '@local/dsh-appearance';
    const CHROME_ID = 'dsh-appearance-chrome';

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

        const NS = 'sidebarWorkspaceLabels';
    const PACKAGE_ID = '@local/dsh-appearance';
    /** Preference: the compact sidebar layout (on unless the user turned it off). */
    const COMPACT_STORAGE_KEY = 'dsh.sidebar-compact';
    /** Preference: workspace names under chat titles (off unless the user turned it on). */
    const STORAGE_KEY = 'dsh.sidebar-workspace-labels';
    /** Marks a session row this plugin has enlarged; addressed only by our own CSS. */
    const ROW_ATTR = 'data-dsh-ws-row';
    /**
     * Marks a row that carries only the provider badge, with no workspace name above it.
     * The badge still needs a second line, but the row keeps the host's own height and
     * the line is centred on it, so grouped views do not grow a near-empty row.
     */
    const BADGE_ONLY_ATTR = 'data-dsh-ws-badge-only';
    /** Marks the appended second line inside a decorated row. */
    const LABEL_ATTR = 'data-dsh-ws-label';
    /**
     * A session row in the sidebar tree. The host marks every session row with
     * `data-row-key="session:<id>"`; search-result rows do not carry that attribute, so
     * this selector addresses exactly the visible sidebar list (flat or grouped).
     */
    const SESSION_ROW_SELECTOR = '[data-row-key^="session:"]';
    /** Recently used chat ids, most recent first (drives the default Ctrl+Tab order). */
    const RECENT_STORAGE_KEY = 'dsh.sidebar-mru';
    /** Preference: Ctrl+Tab follows most-recent use (on) or sidebar order (off). */
    const ORDER_STORAGE_KEY = 'dsh.sidebar-chat-order';
    /** At most how many recently used chats are remembered. */
    const RECENT_LIMIT = 60;

    /**
     * Read the recent-chat list from localStorage.
     * @returns session ids, most recent first.
     */
    function readRecentIds() {
      try {
        const parsed = JSON.parse(window.localStorage.getItem(RECENT_STORAGE_KEY) ?? '[]');
        return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string' && id !== '') : [];
      } catch {
        return [];
      }
    }

    /** @type {string[]} recent chat ids, most recent first. */
    let recentIds = readRecentIds();

    /**
     * Move a chat to the front of the recent list and persist it.
     * @param sessionId - the chat that just became active.
     */
    function rememberSession(sessionId) {
      if (typeof sessionId !== 'string' || sessionId === '') return;
      if (recentIds[0] === sessionId) return;
      recentIds = [sessionId, ...recentIds.filter((id) => id !== sessionId)].slice(0, RECENT_LIMIT);
      try {
        window.localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(recentIds));
      } catch {
        /* in-memory order still works for this page */
      }
    }

    /**
     * One Ctrl+Tab run through the recent chats: the order it started with and the chat it
     * is on, or null. The recent list changes only when the run ends (the modifier is
     * released); reordering on each press would bounce between the two latest chats.
     * @type {{ ids: string[], at: string } | null}
     */
    let recentCycle = null;

    /** End the run, if any, and record the chat it stopped on. */
    function endRecentCycle() {
      if (recentCycle === null) return;
      const { at } = recentCycle;
      recentCycle = null;
      rememberSession(at);
    }

    /** Move the run by `delta` over the rows that still exist and return the row it lands on. */
    function stepRecentCycle(ordered, delta) {
      const byId = new Map(ordered.map((row) => [rowSessionId(row), row]));
      if (recentCycle === null) {
        const selected = ordered.find((row) => row.getAttribute('aria-selected') === 'true');
        recentCycle = { ids: [...byId.keys()], at: selected === undefined ? '' : rowSessionId(selected) };
      }
      const ids = recentCycle.ids.filter((id) => byId.has(id));
      if (ids.length === 0) return undefined;
      const index = ids.indexOf(recentCycle.at);
      const next = index < 0 ? (delta > 0 ? 0 : ids.length - 1) : (index + delta + ids.length) % ids.length;
      recentCycle.at = ids[next];
      return byId.get(ids[next]);
    }

    /** Release of the modifier a chat-switching shortcut was held with. */
    function onSessionShortcutRelease(event) {
      if (event.key === 'Control' || event.key === 'Meta') endRecentCycle();
    }

    /**
     * Read the order preference: true = most-recent use, false = sidebar order.
     * @returns the preference (default true).
     */
    function readRecentOrder() {
      try {
        const stored = window.localStorage.getItem(ORDER_STORAGE_KEY);
        return stored === null ? true : stored === '1';
      } catch {
        return true;
      }
    }

    /** Session ids in visible sidebar order. */
    function sidebarSessionRows() {
      const nodes = document.querySelectorAll(SESSION_ROW_SELECTOR);
      const rows = [];
      for (const node of nodes) {
        if (node !== null && typeof node.getAttribute === 'function' && node.getAttribute('data-row-key') !== null) {
          rows.push(node);
        }
      }
      return rows;
    }
    /**
     * Read the session id encoded in a row's `data-row-key`.
     * @param row - sidebar row element.
     * @returns the session id, or ''.
     */
    function rowSessionId(row) {
      const key = typeof row?.getAttribute === 'function' ? String(row.getAttribute('data-row-key') ?? '') : '';
      return key.startsWith('session:') ? key.slice('session:'.length) : '';
    }
    /**
     * Order the visible rows by recent use, appending chats the recent list has not seen
     * yet in sidebar order (so every visible chat is reachable).
     * @param rows - visible sidebar rows.
     * @returns rows in recent-use order.
     */
    function recentRows(rows) {
      const byId = new Map();
      for (const row of rows) {
        const id = rowSessionId(row);
        if (id !== '') byId.set(id, row);
      }
      const ordered = [];
      for (const id of recentIds) {
        const row = byId.get(id);
        if (row !== undefined) {
          ordered.push(row);
          byId.delete(id);
        }
      }
      for (const row of rows) {
        const id = rowSessionId(row);
        if (byId.has(id)) {
          ordered.push(row);
          byId.delete(id);
        }
      }
      return ordered;
    }
    /**
     * Activate one row the same way a pointer click does (the host row owns the handler).
     * @param row - sidebar row element.
     */
    function activateRow(row) {
      try {
        if (typeof row.scrollIntoView === 'function') row.scrollIntoView({ block: 'nearest' });
        row.click();
      } catch {
        /* a detached row means the list re-rendered; nothing to do */
      }
    }
    /**
     * DSH's own mobile-device classification: iOS and Android phones/tablets,
     * including an iPad in desktop mode (MacIntel with touch points). Client
     * plugins do not import bundled Client packages, so the check is local.
     */
    let mobileDevice;
    function isMobileDevice() {
      if (mobileDevice !== undefined) return mobileDevice;
      if (typeof navigator === 'undefined') return false;
      const { userAgent = '', platform = '', maxTouchPoints = 0 } = navigator;
      mobileDevice = /Android|iPhone|iPad|iPod/i.test(userAgent)
        || (platform === 'MacIntel' && maxTouchPoints > 1);
      return mobileDevice;
    }
    /**
     * On a phone, plain Enter in the composer is a newline key, not Send.
     * Keep the original Enter from reaching the submit handler, then insert a
     * line break through the editor's beforeinput path. On platforms where
     * Lexical leaves line breaks to the browser's native key default, a
     * synthetic keydown can still use the composer's Shift+Enter branch; which
     * one applies is detected from whether beforeinput consumed the event.
     * An open slash/reference menu keeps its Enter to settle the highlighted
     * entry instead. Desktop input is untouched.
     * @param event - captured keydown event.
     */
    function onMobileComposerEnter(event) {
      if (event.defaultPrevented || event.key !== 'Enter') return;
      if (event.shiftKey || event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.isComposing === true || event.keyCode === 229) return;
      if (!isMobileDevice()) return;
      const target = event.target;
      if (target === null || target === undefined || typeof target.closest !== 'function') return;
      if (target.closest('[data-composer-input]') === null) return;
      const card = target.closest('[data-composer-card]');
      if (card !== null && typeof card.querySelector === 'function'
        && card.querySelector('[data-trigger-menu]') !== null) return;
      event.preventDefault();
      event.stopPropagation();
      let inserted = false;
      if (typeof InputEvent === 'function') {
        try {
          const input = new InputEvent('beforeinput', {
            inputType: 'insertLineBreak',
            bubbles: true,
            cancelable: true,
            composed: true,
          });
          target.dispatchEvent(input);
          inserted = input.defaultPrevented;
        } catch {
          /* fall through to the keyboard path */
        }
      }
      if (inserted) return;
      target.dispatchEvent(new KeyboardEvent('keydown', {
        key: 'Enter',
        code: event.code || 'Enter',
        location: event.location || 0,
        bubbles: true,
        cancelable: true,
        composed: true,
        shiftKey: true,
        repeat: event.repeat === true,
      }));
    }
    /**
     * Browser-style chat switching over the sidebar.
     *
     * Primary bindings (work in the desktop shell; a real browser reserves them for its own
     * tabs): Ctrl+Tab / Ctrl+Shift+Tab, Ctrl+1…9, Ctrl+0 for the tenth.
     * Browser-safe fallbacks: Ctrl+Alt+→ / Ctrl+Alt+←, Ctrl+Alt+1…0.
     *
     * Order follows the preference: most-recent use by default (Alt+Tab-like), or the
     * sidebar's own visual order when the preference is switched off.
     *
     * @param event - keydown event.
     */
    function onSessionShortcut(event) {
      const modifier = event.ctrlKey === true || event.metaKey === true;
      /* A release can be missed (focus in a frame): a key without the modifier, or a fresh
         press of it, also ends the previous run. */
      if (!modifier || ((event.key === 'Control' || event.key === 'Meta') && event.repeat !== true)) endRecentCycle();
      if (!modifier || event.defaultPrevented || event.isComposing === true) return;
      const switches = /^[0-9]$/.test(event.key)
        || (event.altKey === true ? event.key === 'ArrowRight' || event.key === 'ArrowLeft' : event.key === 'Tab');
      if (!switches) return;
      const rows = sidebarSessionRows();
      if (rows.length === 0) return;
      // Keep the recent list honest even when this shortcut was not the thing that changed
      // chats (pointer clicks, command palette, session creation).
      for (const row of recentCycle === null ? rows : []) {
        if (row.getAttribute('aria-selected') === 'true') {
          rememberSession(rowSessionId(row));
          break;
        }
      }
      const recent = readRecentOrder();
      const ordered = recent ? recentRows(rows) : rows;
      if (ordered.length === 0) return;
      const selected = ordered.findIndex((row) => row.getAttribute('aria-selected') === 'true');

      const cycle = (delta) => {
        if (recent) return stepRecentCycle(ordered, delta);
        const index = selected < 0 ? (delta > 0 ? 0 : ordered.length - 1) : (selected + delta + ordered.length) % ordered.length;
        return ordered[index];
      };
      // Numbered jumps stay on the sidebar's own order: a stable position is the point of
      // Ctrl+<n>, while Ctrl+Tab is the one that follows recent use.
      const digitRow = (key) => {
        if (!/^[0-9]$/.test(key)) return undefined;
        const row = rows[(key === '0' ? 10 : Number(key)) - 1];
        if (row !== undefined) endRecentCycle();
        return row;
      };
      const consume = (row) => {
        if (row === undefined) return;
        event.preventDefault();
        event.stopPropagation();
        if (recentCycle === null) rememberSession(rowSessionId(row));
        activateRow(row);
      };

      if (event.altKey === true) {
        // Browser-safe fallback set.
        if (event.key === 'ArrowRight') consume(cycle(1));
        else if (event.key === 'ArrowLeft') consume(cycle(-1));
        else consume(digitRow(event.key));
        return;
      }
      if (event.key === 'Tab') {
        consume(cycle(event.shiftKey === true ? -1 : 1));
        return;
      }
      if (event.shiftKey !== true) consume(digitRow(event.key));
    }

    /** English dictionary; the zh key set must stay identical. */
    const en = {
      'settings.compact.title': 'Compact sidebar',
      'settings.compact.description': 'Show Plugins, Automation tasks and More as one row of icons that shares the session header, move New Session into that row as a single icon beside Add workspace, and put a one-press Settings button beside the account chip.',
      'settings.compact.switch': 'Use the compact sidebar',
      'settings.title': 'Workspace name on each chat',
      'settings.description': 'In the In one list sidebar view, show each chat’s workspace name under its title. Other grouping modes are unchanged. The harness provider mark shows on every harness-backed chat either way.',
      'settings.switch': 'Show workspace names under chat titles',
      'settings.order.title': 'Most-recent chat order',
      'settings.order.description': 'Ctrl+Tab switches chats in the order you last used them instead of the sidebar order. Numbered shortcuts always follow the sidebar order.',
      'settings.order.switch': 'Cycle chats in most-recent order',
      'label.defaultWorkspace': 'Default workspace',
      'label.openSettings': 'Settings',
    };

    /** Chinese dictionary, checked complete against the en key set. */
    const zh = {
      'settings.compact.title': '紧凑侧边栏',
      'settings.compact.description': '将“插件”“自动化任务”和“更多”显示为一行图标并与会话列表标题栏合并，把“新建会话”作为单个图标放在“添加工作区”的右侧，并在账户按钮旁加上一键打开的“设置”按钮。',
      'settings.compact.switch': '使用紧凑侧边栏',
      'settings.title': '每个对话显示工作区名称',
      'settings.description': '在侧边栏的“单列表”视图中，在每个对话标题下方显示其工作区名称；其他分组方式保持不变。无论此设置如何，harness 提供商标记都会显示在每个由 harness 支持的对话上。',
      'settings.switch': '在对话标题下方显示工作区名称',
      'settings.order.title': '最近使用顺序',
      'settings.order.description': 'Ctrl+Tab 按最近使用顺序切换会话，而不是侧边栏顺序；Ctrl+数字始终按侧边栏顺序。',
      'settings.order.switch': '按最近使用顺序切换会话',
      'label.defaultWorkspace': '默认工作区',
      'label.openSettings': '设置',
    };

    //#region preference store (one value shared by the settings row and every row occurrence)
    /** Read the persisted compact-layout preference; an unavailable storage keeps the default (on). */
    function readCompact() {
      try {
        return window.localStorage.getItem(COMPACT_STORAGE_KEY) !== '0';
      } catch {
        return true;
      }
    }

    /** Read the persisted preference; an unavailable storage keeps the default (off). */
    function readEnabled() {
      try {
        return window.localStorage.getItem(STORAGE_KEY) === '1';
      } catch {
        return false;
      }
    }

    /** Publish one value to every subscriber of one store. */
    function createStore(initial) {
      let value = initial;
      const listeners = new Set();
      return {
        subscribe(listener) {
          listeners.add(listener);
          return () => {
            listeners.delete(listener);
          };
        },
        get: () => value,
        /** Persist and publish one change; storage may be unavailable. */
        set(next, key) {
          if (next === value) return;
          value = next;
          try {
            window.localStorage.setItem(key, next ? '1' : '0');
          } catch {
            /* the in-memory value still drives this page */
          }
          for (const listener of listeners) listener();
        },
      };
    }

    const compactStore = createStore(readCompact());
    const nameStore = createStore(readEnabled());
    /** Preference: Ctrl+Tab follows most-recent use (default) or the sidebar order. */
    const recentOrderStore = createStore(readRecentOrder());

    /** Subscribe one component to the compact-layout preference. */
    function useCompact() {
      return React.useSyncExternalStore(compactStore.subscribe, compactStore.get, compactStore.get);
    }

    /** Subscribe one component to the workspace-name preference. */
    function useEnabled() {
      return React.useSyncExternalStore(nameStore.subscribe, nameStore.get, nameStore.get);
    }

    /** Subscribe one component to the chat-switch order preference. */
    function useRecentOrder() {
      return React.useSyncExternalStore(
        recentOrderStore.subscribe,
        recentOrderStore.get,
        recentOrderStore.get,
      );
    }
    //#endregion

    //#region notifications (browser alerts for finished runs and open questions)
    /** Preference document for browser notifications; every field is a boolean. */
    const NOTIFY_STORAGE_KEY = 'dsh.notifications';
    const NOTIFY_DEFAULTS = Object.freeze({
      enabled: false,
      finished: true,
      questions: true,
      sound: true,
      backgroundOnly: true,
    });
    /** A second alert for the same Session inside this window is noise, not news. */
    const NOTIFY_COOLDOWN_MS = 2500;

    /** Read the persisted notification preferences; defaults fill missing or broken fields. */
    function readNotifyPrefs() {
      const next = { ...NOTIFY_DEFAULTS };
      try {
        const parsed = JSON.parse(window.localStorage.getItem(NOTIFY_STORAGE_KEY) ?? '{}');
        if (parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed)) {
          for (const key of Object.keys(NOTIFY_DEFAULTS)) {
            if (typeof parsed[key] === 'boolean') next[key] = parsed[key];
          }
        }
      } catch {
        /* storage unavailable or holding another shape: the defaults stand */
      }
      return next;
    }

    /** Object-valued preference store shared by the settings card and the alert engine. */
    function createNotifyStore() {
      let value = readNotifyPrefs();
      const listeners = new Set();
      return {
        subscribe(listener) {
          listeners.add(listener);
          return () => {
            listeners.delete(listener);
          };
        },
        get: () => value,
        /** Merge one patch, persist it, and publish one change. */
        set(patch) {
          value = { ...value, ...patch };
          try {
            window.localStorage.setItem(NOTIFY_STORAGE_KEY, JSON.stringify(value));
          } catch {
            /* the in-memory value still drives this page */
          }
          for (const listener of listeners) listener();
        },
      };
    }

    const notifyStore = createNotifyStore();

    /** Subscribe one component to the notification preferences. */
    function useNotifyPrefs() {
      return React.useSyncExternalStore(notifyStore.subscribe, notifyStore.get, notifyStore.get);
    }

    /** Whether this browser exposes the Notification API. */
    function notificationSupport() {
      try {
        return typeof window.Notification === 'function';
      } catch {
        return false;
      }
    }

    /** Current permission: 'granted', 'denied', 'default', or 'unsupported'. */
    function notificationPermission() {
      try {
        return notificationSupport() ? String(window.Notification.permission || 'default') : 'unsupported';
      } catch {
        return 'unsupported';
      }
    }

    /**
     * Keep the page from alerting while the user is already looking at it.
     * @returns true while the document is visible and focused.
     */
    function windowIsInFront() {
      try {
        if (document.visibilityState !== 'visible') return false;
        return typeof document.hasFocus === 'function' ? document.hasFocus() : false;
      } catch {
        return false;
      }
    }

    /** Lazily created audio context for the chime; some browsers leave it suspended until a gesture. */
    let notifyAudio = null;
    /** Play the short two-note alert chime; any failure stays silent. */
    function playChime() {
      try {
        const Ctor = window.AudioContext || window.webkitAudioContext;
        if (typeof Ctor !== 'function') return;
        if (notifyAudio === null) notifyAudio = new Ctor();
        if (notifyAudio.state === 'suspended') void notifyAudio.resume();
        const start = notifyAudio.currentTime;
        for (const [frequency, offset, length] of [[880, 0, 0.12], [1174.66, 0.13, 0.16]]) {
          const oscillator = notifyAudio.createOscillator();
          const gain = notifyAudio.createGain();
          oscillator.type = 'sine';
          oscillator.frequency.value = frequency;
          gain.gain.setValueAtTime(0.0001, start + offset);
          gain.gain.exponentialRampToValueAtTime(0.05, start + offset + 0.012);
          gain.gain.exponentialRampToValueAtTime(0.0001, start + offset + length);
          oscillator.connect(gain);
          gain.connect(notifyAudio.destination);
          oscillator.start(start + offset);
          oscillator.stop(start + offset + length + 0.02);
        }
      } catch {
        /* no audio allowed: the alert still shows */
      }
    }

    /** Collapse whitespace and cut a one-line alert body. */
    function clip(text, max) {
      const value = String(text ?? '').replace(/\s+/g, ' ').trim();
      return value.length > max ? `${value.slice(0, max - 1)}…` : value;
    }

    /**
     * Show one browser notification when preferences, permission, and window state allow it.
     * @param options - title and body, a replace tag, the Session to open on click, and
     *   `force` for the settings card's test button (bypasses preferences and focus).
     * @returns the Notification, or null when suppressed or unsupported.
     */
    function showNotification(options) {
      if (options.force !== true) {
        const prefs = notifyStore.get();
        if (!prefs.enabled || notificationPermission() !== 'granted') return null;
        if (prefs.backgroundOnly && windowIsInFront()) return null;
      }
      try {
        const notice = new window.Notification(options.title, {
          body: options.body,
          tag: options.tag,
          silent: true,
        });
        notice.onclick = () => {
          try {
            window.focus();
            if (options.sessionId && typeof options.openSession === 'function') options.openSession(options.sessionId);
          } catch {
            /* the target may have closed */
          }
          try {
            notice.close();
          } catch {
            /* already closed */
          }
        };
        if (notifyStore.get().sound) playChime();
        return notice;
      } catch (error) {
        console.warn('[dsh-appearance] notification failed', error);
        return null;
      }
    }

    /** Display label for one Session row, falling back to its id. */
    function sessionLabel(state, id) {
      try {
        const row = state?.byId?.[id];
        return row?.displayTitle || row?.title || String(id ?? '');
      } catch {
        return String(id ?? '');
      }
    }
    //#endregion

    //#region sidebar panel pins (keep unpinned launchers unpinned across reloads)
    /**
     * The sidebar keeps the panel launchers a user unpinned in memory only, so a
     * page reload pins every launcher back. This mirrors that list into browser
     * storage and re-applies it to a freshly created pin store.
     */
    const PINS_STORAGE_KEY = 'dsh.sidebar-panel-pins';

    /** Read the persisted unpinned panel ids; a broken value means everything is pinned. */
    function readUnpinnedPanels() {
      try {
        const parsed = JSON.parse(window.localStorage.getItem(PINS_STORAGE_KEY) ?? '[]');
        if (!Array.isArray(parsed)) return [];
        return [...new Set(parsed.filter(id => typeof id === 'string' && id !== ''))];
      } catch {
        return [];
      }
    }

    /** Persist one unpinned list; storage may be unavailable. */
    function writeUnpinnedPanels(ids) {
      try {
        window.localStorage.setItem(PINS_STORAGE_KEY, JSON.stringify(ids));
      } catch {
        /* the in-memory list still drives this page */
      }
    }
    //#endregion

    //#region label resolution
    /**
     * Read the final path segment of a workspace cwd.
     * @param path - POSIX or Windows directory path.
     * @returns the final segment, or '' when the path has none.
     */
    function basename(path) {
      if (typeof path !== 'string' || path === '') return '';
      const trimmed = path.replace(/[/\\]+$/, '');
      const cut = Math.max(trimmed.lastIndexOf('/'), trimmed.lastIndexOf('\\'));
      return cut === -1 ? trimmed : trimmed.slice(cut + 1);
    }

    /**
     * Resolve the display text for one session row.
     * @param workspaceTitle - the owning Workspace's stored title, or ''.
     * @param cwd - the session working directory, used for Ungrouped sessions.
     * @param t - the row's locale seat.
     * @returns the second-line text, or '' when the row has nothing to show.
     */
    function rowLabel(workspaceTitle, cwd, t) {
      if (workspaceTitle === 'default-workspace') return t('label.defaultWorkspace');
      if (workspaceTitle !== '') return workspaceTitle;
      return basename(cwd);
    }
    //#endregion

    //#region row decoration
    /**
     * Find the session row element that hosts one slot occurrence.
     * @param anchor - this package's own element inside the row's action cell.
     * @returns the row element, or null when the occurrence is detached.
     */
    function findRow(anchor) {
      const byKey = anchor.closest('[data-row-key]');
      if (byKey !== null) return byKey;
      const cell = anchor.parentElement;
      return cell === null ? null : cell.parentElement;
    }

    /**
     * Report whether the row is rendered by the hierarchy-free "In one list" body.
     *
     * Detection uses the one landmark the two bodies never share instead of counting
     * wrapper elements: the grouped and tree modes render every session row inside a
     * workspace group section, and that section is the only element that carries the
     * `--dsh-workspace-indent` custom property inline. Flat rows are inside the
     * list's `role="tree"` container but under no group section. Counting parents is
     * avoided on purpose — the hover-card primitive wraps each row in its own span,
     * so the row's parent is not the list container.
     * @param row - the session row element.
     * @returns true only for the flat list.
     */
    function isFlatListRow(row) {
      if (row.closest('[role="tree"]') === null) return false;
      return row.closest('[style*="--dsh-workspace-indent"]') === null;
    }


    /** Brand marks for the harness badge: simple-icons paths plus the Antigravity logo. */
    const PROVIDER_PATHS = {
      opencode: 'M22 24H2V0h20zM17 4.8H7v14.4h10z',
      claude: 'm4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z',
      codex: 'M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z',
    };
    const ANTIGRAVITY_ICON = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAABX1BMVEVHcEw3ivU5iuQ3ivg2ifg8ifc1iPpji87uZTqvZ4o4if00h/40iPs2ivY+ifgziPrmmSzQtzFAjek4jOzzU0DEvjvtX0PqVExqvHw3n77jVFa3wUPzhSimbKPwUERwvnepwE6AwWtKrZ+lbqXYVWJYlLrBenmlxU0wh/s0h/84iP89if4vjO0vifYwj+YvivJFi/0ykd00ldQwiPU4mshNhOw8nb5OjPvwVkBBo7Nhh+tagd5WivU6h/l6fMxHiPdmfs89hvFvg95htYS9YnraWVhHqabnU0ygbJpyvHKWcKqIwGDNXGrcZ0yhvlCIdr1VsJFRq5p1e7ZIhtxOoaVqmJRUlLCwdHFEksbHaGJOicvcqC3piC/FdliaeIZghbvbd0Kpm1m6rETudjOEiYpwiKKHdK+crVqMmXPMiUaziV16pXlxsXZipouIepudiHLLmkCGsma6vT8AFeJHcEwef4LUAAAAdXRSTlMAGPwhjavBC/7+1fZMc2Dk+/8xPJZdPR7Vx3LKZb/jgjgdZmLGlymb///////////////////////////////////////////////////////////////////////////////////////////////////+/wBR2IE4AAAGoUlEQVR4nO2Y6VfaWhTFCwSCjIq11Wdbh9cBAqI4oHWogiJFBBwAhyoKYgEtivz/H965Q0JQ1AA3dL21sv0K7t/Z55x7E9680aRJkyZNmjRp0qTp/yz+3QfQu/d/x/3rh/7+s7Ozq6srs/ntu57bvx/q/yUCAIH57dfe+o+P/gJ/KQHz0tKnf3rpPzQw8KuZABDe8j32JwBXl9QfCHroP4ARarWzChBc9phgvE78a7Vaf+Xs8vLyKkEBlnoyBxOj9Xp9oFAoIIJKpQIElwlzghD0Yh2/gX8d/As1CSCRSJgjGOCT+v7j9bpEkEcAlXOMYE4sReFP9Sbwo0lQoVAq5Av5fO2mclM5Pz+HCBKRpWgUIlC7CUPJZD2ZLCULpVIe6ebmXCRIRJHU3gQcQLIEypeQPQj8z08ggUgEIohG1b2aIIB48iH5gAnyZYJwhAhOEpFERP0IRsE/Hn8Alcqlcjl/f39/c4QIThAByiD6Sc0IhuJIyP/h9va2jAQIRyAg2D0hBGpG8E30v30g/vdYiAAi2I1gAhUjmMD+sT+gW6RyplwsFu9zuaMmBPU2cSwej8Vif2LIv3qbyYB/pljMFXOA0Le1tXWyiwiin1UDGI7HgAAFUAUhAvAH5XI4BEyAENTqwTiu/88mtq8i+8x15vq6eFe8A4K+PiDYwgRqncdjMaTNzc3qXrWarqYzWSBAuru7+4kI+ijBZ3WejSaGRfv96n46nUlnM9msCAAIP3+KBLvqjOE48d/bq+6DfzqdJbq4Prg+wAQ5iUCdHowhe/Dfl/lfZC+QDg4AYQdngBHU2YPhGPXfRv7BYPAYdHoqEvz+jRAIwZYaezAh+W+nv38PZoNZ5J89RQgHhGBnRxwENXowJtX/HfyDwfljkgDSxsUGJvgttuGjCgDDYv2S/ezxaQDZr1xsgCgBbQP7HkwMS/4AMD8/Pzt7HAgcBg6xNghCSmrDv8wBJpH/Nql/fh6qnw1gfz3yXzldAYAfPw5SKSBAITDvAT8m94fykX8goAfhCFYQASCkUilM8JH1YcgPP/XX6/16TLAAAIcNAhwC69d1115T+1H1fr/fp/fpQ6CFBYhghbSBhsB6CCYb9ZPy/X4w9/nAXR86DB0SBIkgtcN6CEak+kV/v8837QtNT0+HQiSEBRRCGBHgENgOAS/vP/b3gcA+NCf5iwRkEFJsezDZVD+2h9qn50Bra2sNBkQQDuMQvjAF+NLs78f+c1MYgCLgDJYbBEwXcWKkhf8U+Lvn3O41otC6iBAOYwYXQwDXc/5YBGA9tI4QlkEYIOxgCDD5xB+lT+3dbg9FAK1iBExgZAgw8mj+5qB8tyiPxyMIyB8RLKw3QmAI8KR+mT8CAAJBymAVEwDCIDP/wUf7NzUlmltBIoB3bd1LCFYxwDLHDODLY39cv9XE2W0gB2d0IgLB613DBBQhbGK1iPxIi/qtdlfj/xscFgzg9c6A/+IqJWC1iIOP+j+F7B9/yGahBDOUABCefKhD2Z/4O1vMl85IAABhkRIY2fSAH3k8/yZdy89xNIKZ9UWCsGxgAmBo8of2PztcEsEMJWBzGDrE+5fmb3m2Lt4oJwAENofhCK3fR/J3vjDbvEkEoAQte9WmDFL9pAEvxmqwCk0ELHpgb5p/9yupOoSmDBj0gDc1HUDOVwabjoFXjKD7PXA1LcDLDUAyeJsy6L4HnPQAgDfw9S/YBTmBpWuAgPwCtiq4YXUW0gS6jd32wCYuIO6AogvWZpVn0O2dbBQHEE+gsrU2CrIMXpvaV+TSyzbQrfB2MwgygsXurkRO3gAFE0i/JSewdHMl6vSyBrhtSr9msMgJFH+thTi5fxunmkMQGghdbKLOKfO3tnOxmBoA3i4i4OgAuNuYQKJBq+CREDp+OHXpG0fg808hrcXhR3WK0Ol5bJQ3oM23DN5CADCBszP/Qfk7UNvb7BJkGXR0HOpMpP5OGoDEeSgBMLSbH/kHpP/Y/6XHsOfEmzwSQidzaCP5kw3oaJF0VikCQWi7CTon8ccAHd5oDhwBobC2WYPOMi0tYDtHYAsCT0cEJpl/6/cgReI8HomhnXuZN8r6b+nm2Z5rAAgW5ZNsxOtH6+/qgYJvZODxKC7Fzqp+JKOMQOEw2WD2pfnr/gXbbm0QKDpPeeOcGL+bY/GC72gQKDqPDE5avdvJ6KdGl0kEULQJOif9Ca678WsSZ21nDO1k+hwsf2wexLPoVHgY6Rx2G7vqqXiXjeWv15o0adKkSZMmTZo0sdN/rC6X3zAjqM0AAAAASUVORK5CYII=';

    /** Brand colors for marks that keep their identity color instead of the label color. */
    const PROVIDER_COLORS = {
      claude: '#D97757',
    };

    /** Base harness labels; account routes share the base mark and add a colored dot. */
    const PROVIDER_DISPLAY_NAMES = {
      claude: 'Claude Code',
      codex: 'Codex',
      opencode: 'OpenCode',
      antigravity: 'Antigravity',
    };
    const ACCOUNT_DOT_COLORS = [
      '#E5484D',
      '#30A46C',
      '#3E63DD',
      '#F76B15',
      '#8E4EC6',
      '#D6409F',
      '#0091FF',
      '#F5D90A',
    ];

    /** Resolve an account route such as `codex-work` to the base harness provider. */
    function providerBase(provider) {
      const id = String(provider ?? '');
      for (const base of Object.keys(PROVIDER_DISPLAY_NAMES)) {
        if (id === base || id.startsWith(`${base}-`)) return base;
      }
      return id;
    }

    /** Stable dot color for one account route. */
    function accountDotColor(provider) {
      let hash = 0;
      for (const character of String(provider ?? '')) {
        hash = (hash * 31 + character.codePointAt(0)) >>> 0;
      }
      return ACCOUNT_DOT_COLORS[hash % ACCOUNT_DOT_COLORS.length];
    }

    /** Human name for a provider id, including the account suffix. */
    function providerDisplayName(provider) {
      const id = String(provider ?? '');
      const base = providerBase(id);
      const baseName = PROVIDER_DISPLAY_NAMES[base];
      if (id === base) return baseName ?? id;
      if (baseName === undefined) return id;
      return `${baseName} (${id.slice(base.length + 1)})`;
    }

    /**
     * Build the badge markup for one provider.
     * @param provider - harness provider id.
     * @returns HTML for a 10px icon.
     */
    function providerBadgeMarkup(provider) {
      const base = providerBase(provider);
      let icon;
      if (base === 'antigravity') {
        icon = `<img src="${ANTIGRAVITY_ICON}" width="10" height="10" alt="" style="display:block" />`;
      } else {
        const path = PROVIDER_PATHS[base];
        if (path === undefined) {
          icon = '<svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7l5 5-5 5"/><path d="M12 17h8"/></svg>';
        } else {
          const fill = PROVIDER_COLORS[base] ?? 'currentColor';
          icon = `<svg viewBox="0 0 24 24" width="10" height="10" fill="${fill}" aria-hidden="true"><path d="${path}"/></svg>`;
        }
      }
      if (provider === base) return icon;
      const dot = `<span aria-hidden="true" style="display:inline-block;width:5px;height:5px;border-radius:50%;background:${accountDotColor(provider)};flex:none"></span>`;
      return `<span style="display:inline-flex;align-items:center;gap:1px">${icon}${dot}</span>`;
    }

    /**
     * Attach or update the second line of one row: workspace name on the left, the
     * harness provider badge on the right when the session runs on one.
     *
     * The name and the provider badge are independent. The name obeys the workspace-name
     * preference and the flat-list view, while the badge shows for every harness-backed
     * chat whatever the grouping, so a row may carry one, the other, or both. A row with
     * neither is left untouched by the caller.
     *
     * When a chat has been served by several harnesses, the earlier ones are shown as
     * faded marks to the left of the active one (T3's provider stack).
     *
     * @param row - the session row element.
     * @param text - the workspace label to show, or '' for none.
     * @param provider - harness provider id, or '' for ordinary chats.
     * @param lineage - every harness that served the chat, oldest first.
     * @param forkedFrom - parent session id when this chat is a fork, else ''.
     */
    function decorateRow(row, text, provider, lineage = [], forkedFrom = '') {
      row.setAttribute(ROW_ATTR, '');
      /*
       * A row with a name is the shipped two-line shape: 46px with the name sitting on
       * its own line. A badge-only row keeps the host's 32px height and centres the
       * badge on the title's line instead, so grouped views — where this is the common
       * case — gain no empty second line.
       */
      if (text === '') row.setAttribute(BADGE_ONLY_ATTR, '');
      else row.removeAttribute(BADGE_ONLY_ATTR);
      let label = null;
      for (const child of row.children) {
        if (child.hasAttribute(LABEL_ATTR)) {
          label = child;
          break;
        }
      }
      if (label === null) {
        const created = document.createElement('span');
        created.setAttribute(LABEL_ATTR, '');
        created.setAttribute('aria-hidden', 'true');
        row.append(created);
        label = created;
      }
      const chain = Array.isArray(lineage) ? lineage.filter((id) => typeof id === 'string' && id !== '') : [];
      const signature = `${text}\u0000${provider}\u0000${chain.join(',')}\u0000${forkedFrom}`;
      if (label.dataset.signature === signature) return;
      label.dataset.signature = signature;
      label.textContent = '';
      /* The line keeps its two-cell shape while only one side has content, so the badge
         stays right-aligned whether or not a name precedes it. */
      const name = document.createElement('span');
      name.className = 'dshSwlName';
      if (text !== '') {
        name.textContent = forkedFrom === '' ? text : `↳ ${text}`;
        if (forkedFrom !== '') {
          name.title = `Forked chat (from ${forkedFrom.slice(0, 18)}…); context is handed off on its first harness turn`;
          name.setAttribute('data-forked', '');
        }
      }
      label.append(name);
      if (provider !== '') {
        const stack = document.createElement('span');
        stack.className = 'dshSwlProviders';
        for (const prior of chain) {
          if (prior === provider) continue;
          const mark = document.createElement('span');
          mark.className = 'dshSwlBadge is-prior';
          mark.setAttribute('data-provider', prior);
          mark.title = `Earlier in this chat: ${providerDisplayName(prior)}`;
          mark.innerHTML = providerBadgeMarkup(prior);
          stack.append(mark);
        }
        const badge = document.createElement('span');
        badge.className = 'dshSwlBadge';
        badge.setAttribute('data-provider', provider);
        badge.title =
          chain.length > 1
            ? `Active harness: ${providerDisplayName(provider)} (this chat spanned ${String(chain.length)} harnesses)`
            : providerDisplayName(provider);
        badge.innerHTML = providerBadgeMarkup(provider);
        stack.append(badge);
        label.append(stack);
      }
    }

    /**
     * Remove this package's geometry marker and second line from one row.
     * @param row - the session row element.
     */
    function clearRow(row) {
      row.removeAttribute(ROW_ATTR);
      row.removeAttribute(BADGE_ONLY_ATTR);
      for (const child of Array.from(row.children)) {
        if (child.hasAttribute(LABEL_ATTR)) child.remove();
      }
    }
    //#endregion

    //#region compact sidebar layout
    /** Marks the shell's global-panel `nav` while it renders as one icon row. */
    const STRIP_ATTR = 'data-dsh-panel-strip';
    /** Marks the panel strip while it shares the session header's single row. */
    const MERGED_ATTR = 'data-dsh-panel-strip-merged';
    /** Marks the panel strip while the header's expanded search pill owns the row. */
    const SEARCH_ATTR = 'data-dsh-panel-strip-search';
    /** Marks the shipped section title while the panel strip shares its row. */
    const TITLE_ATTR = 'data-dsh-panel-strip-label';
    /**
     * Marks the hover unpin control the shipped row renders inside every non-fixed
     * launcher. At the strip's 28px width it covers the launcher itself, so it becomes
     * a small corner badge that only takes clicks while the launcher is hovered.
     */
    const UNPIN_ATTR = 'data-dsh-panel-unpin';
    /**
     * Most children of the strip (panel launchers plus the More button) that still fit
     * beside the header's controls: three children, their gaps and the divider measure
     * about 103px, the header's Search, View options, Add workspace and New Session icons
     * about 124px of the 248px content column at the 264px sidebar minimum. A fourth
     * strip child would overlap.
     */
    const MERGED_ENTRY_LIMIT = 3;
    /** Marks the shipped New Session row while its compact icon replaces it. */
    const HIDDEN_NEW_SESSION_ATTR = 'data-dsh-new-session-hidden';
    /** Marks this package's compact New Session button. */
    const NEW_SESSION_ATTR = 'data-dsh-new-session-compact';
    /** Marks the sidebar footer while its shipped two rows are folded into one. */
    const FOOT_STRIP_ATTR = 'data-dsh-foot-strip';
    /** Marks this package's Settings button beside the account chip. */
    const SETTINGS_BUTTON_ATTR = 'data-dsh-settings-compact';
    /** The shipped account-menu trigger: the footer's menu button (`aria-haspopup="menu"`). */
    const ACCOUNT_TRIGGER_SELECTOR = '[aria-haspopup="menu"]';
    /** The settings shell's own slot wrapper for its launcher (stable host attribute). */
    const SETTINGS_LAUNCHER_SELECTOR = '[data-slot="settings.launcher"]';
    /** The settings shell's open dialog (stable host attribute on the panel). */
    const SETTINGS_DIALOG_SELECTOR = '[data-shortcut-modal="settings"]';
    /** Localized text for the Settings button; bound in `apply` and read by the DOM adapter. */
    let t = (key) => key;
    /**
     * The sidebar column this package currently decorates. Appended controls sit deep
     * inside the session browser, where the nearest ancestor carrying a host landmark is
     * the browser itself rather than the column, so the click paths use this reference
     * instead of re-deriving one from their own position.
     */
    let managedColumn = null;

    /**
     * Walk up from this package's footer anchor to the sidebar column.
     * The column is the first ancestor that contains the global-panel `nav`, which
     * keeps the lookup independent of the shell's hashed class names.
     * @param anchor - this package's hidden footer element.
     * @returns the sidebar column element, or null when it is not mounted yet.
     */
    function findSidebarColumn(anchor) {
      let element = anchor.parentElement;
      for (let depth = 0; depth < 8 && element !== null; depth += 1) {
        if (
          element.querySelector('nav') !== null ||
          element.querySelector('[data-sidebar-scrollport], [data-sidebar-workspace-header]') !== null
        ) return element;
        element = element.parentElement;
      }
      return null;
    }

    /**
     * Report whether the column renders its expanded content instead of the 56px rail.
     * Only the expanded content carries the session-list search field; the rail renders
     * that control as a bare button.
     * @param column - the sidebar column element.
     * @returns true while the column is expanded.
     */
    function isWideColumn(column) {
      return column.querySelector('input[type="text"]') !== null;
    }

    /**
     * The shipped New Session button: nested in its own row before the scroll region on
     * DSH 0.2.2-rc.3+, and a direct child of the column on older releases.
     * @param column - the sidebar column element.
     * @returns the button, or null when the shell renders it elsewhere.
     */
    function findNewSessionButton(column) {
      // Since DSH 0.2.2-rc.3 the button is nested in a New Session row after the
      // brand row. Locate the shell's scroll region and inspect the preceding rows;
      // the New Session action is the last accessible button before that region.
      const scrollport = column.querySelector('[data-sidebar-scrollport]');
      if (scrollport !== null) {
        let region = scrollport;
        while (region.parentElement !== null && region.parentElement !== column) {
          region = region.parentElement;
        }
        const preceding = Array.from(column.children).slice(0, Array.from(column.children).indexOf(region));
        for (let index = preceding.length - 1; index >= 1; index -= 1) {
          const buttons = preceding[index].querySelectorAll('button[aria-label]');
          if (buttons.length > 0) return buttons[buttons.length - 1];
        }
      }
      // Older DSH versions rendered the action as a direct column child.
      for (const child of column.children) if (child.tagName === 'BUTTON') return child;
      return null;
    }

    /**
     * Report whether an element's parent exists and contains another element.
     * @param element - the element to inspect.
     * @param target - the element the parent must contain.
     * @returns true when the parent contains the target.
     */
    function hasParentContaining(element, target) {
      const parent = element.parentElement;
      return parent !== null && parent.contains(target);
    }

    /**
     * The session browser's section header, using DSH's stable landmark on rc.3+ and a
     * structural search/tree fallback for older releases.
     * @param column - the sidebar column element.
     * @returns the header element, or null while the browser is not expanded.
     */
    function findSectionHeader(column) {
      const currentHeader = column.querySelector('[data-sidebar-workspace-header]');
      if (currentHeader !== null) return currentHeader;
      const input = column.querySelector('input[type="text"]');
      if (input === null) return null;
      const tree = column.querySelector('[role="tree"]');
      if (tree !== null) {
        let element = input;
        while (element !== null && !hasParentContaining(element, tree)) element = element.parentElement;
        if (element !== null && element !== column) return element;
      }
      /* No tree rendered (empty list): search > search slot > section header. */
      const fallback = input.parentElement?.parentElement?.parentElement ?? null;
      return fallback === column ? null : fallback;
    }

    /**
     * The shipped footer container: the direct child of the sidebar column that holds the
     * footer-action row and the settings/account row. Found by walking up from this
     * package's own footer anchor, so the shell's private class names are never named.
     * @param anchor - this package's hidden footer element.
     * @param column - the sidebar column element.
     * @returns the footer container, or null while the column is being swapped.
     */
    function findFooterArea(anchor, column) {
      let element = anchor;
      while (element !== null && element.parentElement !== column) {
        element = element.parentElement;
      }
      return element === null || element === anchor ? null : element;
    }

    /** The Settings glyph: the page sprite's own icon, or an inline gear when it is absent. */
    function settingsGlyph() {
      if (document.getElementById('dsw-icon-settings-outline-medium') !== null) {
        return '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true">'
          + '<use href="#dsw-icon-settings-outline-medium"></use></svg>';
      }
      return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" '
        + 'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
        + '<path d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281'
        + 'c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456'
        + 'a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827'
        + 'c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827'
        + 'c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456'
        + 'c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869'
        + 'l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281'
        + 'c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124'
        + 'l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431'
        + 'l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992'
        + 'l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491'
        + 'l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869'
        + 'l.214-1.28Z" />'
        + '<path d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>';
    }

    /**
     * Open the Settings dialog from this package's own footer button.
     *
     * The settings shell exposes no programmatic entry point: its launcher seat belongs
     * to the account menu (the shell's own Settings gear is only that seat's fallback),
     * and the account menu's first row opens Settings. This helper presses that row for
     * the user. Both presses run in one task, so the menu never paints; a menu that
     * mounts a frame later is retried briefly and closed again when it never yields.
     * @param footer - the marked footer container that owns the account trigger.
     * @returns whether a Settings dialog was requested (or is already open).
     */
    function openSettingsDialog(footer) {
      if (document.querySelector(SETTINGS_DIALOG_SELECTOR) !== null) return true;
      const trigger = footer.querySelector(ACCOUNT_TRIGGER_SELECTOR)
        ?? document.querySelector(`[${FOOT_STRIP_ATTR}] ${ACCOUNT_TRIGGER_SELECTOR}`);
      if (trigger === null) return false;
      const previous = new Set(document.querySelectorAll('[role="menu"]'));
      trigger.click();
      const pressSettingsRow = () => {
        for (const menu of document.querySelectorAll('[role="menu"]')) {
          if (previous.has(menu)) continue;
          const rows = Array.from(menu.querySelectorAll('button[role="menuitem"]'));
          if (rows.length === 0) continue;
          const settingsRow = rows.find((row) => /settings|设置|偏好|preference/i.test(row.textContent ?? '')) ?? rows[0];
          settingsRow.click();
          return true;
        }
        return false;
      };
      if (pressSettingsRow()) return true;
      let frames = 0;
      const retry = () => {
        if (pressSettingsRow()) return;
        frames += 1;
        if (frames < 12) {
          window.requestAnimationFrame(retry);
          return;
        }
        /* Leave the shipped UI as it was found. */
        trigger.click();
      };
      window.requestAnimationFrame(retry);
      return true;
    }

    /**
     * Place this package's Settings button immediately after the account chip — profile
     * first, then Settings — so one press opens Settings instead of the account menu's
     * Settings row. Only the launcher's own slot wrapper is named; the button and its
     * styles belong here.
     * @param footer - the marked footer container.
     * @returns the button, or null while the shipped launcher is not mounted.
     */
    function syncSettingsButton(footer) {
      const launcher = footer.querySelector(SETTINGS_LAUNCHER_SELECTOR);
      /* With no account launcher the shell renders its own Settings trigger here; it is
         already a one-press Settings button, so this package adds nothing beside it. */
      if (launcher !== null && launcher.querySelector('[aria-haspopup="dialog"]') !== null) {
        footer.querySelector(`[${SETTINGS_BUTTON_ATTR}]`)?.remove();
        return null;
      }
      if (launcher === null || launcher.parentElement === null) return null;
      const row = launcher.parentElement;
      let button = footer.querySelector(`[${SETTINGS_BUTTON_ATTR}]`);
      if (button === null) {
        button = document.createElement('button');
        button.type = 'button';
        button.setAttribute(SETTINGS_BUTTON_ATTR, '');
        button.setAttribute('aria-haspopup', 'dialog');
        button.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          openSettingsDialog(footer);
        });
      }
      if (button.parentElement !== row || button.previousElementSibling !== launcher) {
        launcher.after(button);
      }
      const translated = t('label.openSettings');
      const label = translated === 'label.openSettings' ? 'Settings' : translated;
      if (button.getAttribute('aria-label') !== label) button.setAttribute('aria-label', label);
      if (button.getAttribute('title') !== label) button.setAttribute('title', label);
      if (button.querySelector('svg') === null) button.innerHTML = settingsGlyph();
      return button;
    }

    /**
     * Fold the footer's two shipped rows (footer actions + account chip) into one compact
     * row. Only markers, the account chip's tooltip and this package's Settings button are
     * written; the geometry comes from this package's stylesheet, so the rows reflow on
     * their own when plugins add or remove footer actions.
     * @param anchor - this package's hidden footer element.
     * @param column - the sidebar column element.
     */
    function syncFooterRow(anchor, column) {
      const footer = findFooterArea(anchor, column);
      if (footer === null) return;
      if (!footer.hasAttribute(FOOT_STRIP_ATTR)) footer.setAttribute(FOOT_STRIP_ATTR, '');
      /* The compact account chip hides its label; keep the shipped label as the tooltip. */
      const account = footer.querySelector(ACCOUNT_TRIGGER_SELECTOR);
      if (account !== null) {
        const labelText = (account.querySelector('span + span')?.textContent ?? account.textContent ?? '').trim();
        if (labelText !== '' && account.getAttribute('title') !== labelText) {
          account.setAttribute('title', labelText);
        }
      }
      syncSettingsButton(footer);
    }

    /** Bounded retry state for one column whose browser was mid-render during a sync. */
    const repair = { column: null, attempts: 0, timer: 0 };

    /**
     * Retry one sync shortly when the shell is mid-render. A re-render can leave the
     * browser without its session rows for a frame; without this the layout would settle
     * half-applied (panel strip compact, New Session row still shown) and stay that way
     * until an unrelated DOM change. Bounded, so a shell that never renders the target
     * stops instead of polling.
     * @param column - the sidebar column element.
     * @param anchor - this package's hidden footer element.
     */
    function scheduleRepair(column, anchor) {
      if (repair.column !== column) {
        repair.column = column;
        repair.attempts = 0;
        repair.timer = 0;
      }
      if (repair.attempts >= 4 || repair.timer !== 0) return;
      repair.attempts += 1;
      repair.timer = window.setTimeout(() => {
        repair.timer = 0;
        syncCompactLayout(column, anchor);
      }, 150);
    }

    /**
     * Fold the panel strip into the session header's single row. The strip stays where
     * React rendered it — React owns the element, and the More menu anchors on its own
     * button — and the stylesheet places it in the header's grid cell; the header keeps
     * its controls right-aligned and its title steps aside. More entries than the row has
     * room for keep the strip on its own row.
     * @param column - the sidebar column element.
     * @param nav - the global-panel navigation, or null while it is not rendered.
     * @param header - the session browser's section header, or null while unmounted.
     */
    function syncPanelRow(column, nav, header) {
      const scrollport = column.querySelector('[data-sidebar-scrollport]');
      /* rc.3+ is the layout this merge is measured against: the strip and the browser's
         section header are both grid items of the same scrollport. Older releases keep
         the strip on its own row and their title untouched. */
      const modern = header !== null
        && header.hasAttribute('data-sidebar-workspace-header')
        && nav !== null
        && scrollport !== null
        && scrollport.contains(nav)
        /* The drag clamp keeps the sidebar at 264px or wider; a phone-width drawer can
           be narrower, where the strip and the header's controls would collide. */
        && column.clientWidth >= 260;
      const merged = modern && nav.children.length <= MERGED_ENTRY_LIMIT;
      /* The section title is the header's own first span; nothing else is hidden. */
      const title = header !== null
        && header.firstElementChild !== null
        && header.firstElementChild.tagName === 'SPAN'
        ? header.firstElementChild
        : null;
      if (merged) {
        if (!nav.hasAttribute(MERGED_ATTR)) nav.setAttribute(MERGED_ATTR, '');
        if (title !== null && !title.hasAttribute(TITLE_ATTR)) title.setAttribute(TITLE_ATTR, '');
      } else {
        if (nav !== null) {
          nav.removeAttribute(MERGED_ATTR);
          nav.removeAttribute(SEARCH_ATTR);
        }
        /* Also clears a title a previous instance hid before the header was swapped. */
        for (const element of document.querySelectorAll(`[${TITLE_ATTR}]`)) {
          element.removeAttribute(TITLE_ATTR);
        }
      }
      if (!merged || nav === null) return;
      /* The header's search button carries the expanded state, so the strip steps out as
         soon as the pill takes the row instead of waiting for its width transition. */
      const searchToggle = header.querySelector('input[type="text"]')?.parentElement
        ?.querySelector('button[aria-expanded="true"]') ?? null;
      const searching = searchToggle !== null;
      if (searching !== nav.hasAttribute(SEARCH_ATTR)) {
        if (searching) nav.setAttribute(SEARCH_ATTR, '');
        else nav.removeAttribute(SEARCH_ATTR);
      }
    }

    /**
     * Re-apply the compact layout markers, fold the panel strip into the session
     * header's row, and, when needed, place the compact New Session icon at the far right
     * of that header. Writes are idempotent so the mutation observer settles instead of
     * looping.
     * @param column - the sidebar column element.
     * @param anchor - this package's hidden footer element (the footer row's landmark).
     */
    function syncCompactLayout(column, anchor) {
      /* The preference is re-read here so a sync scheduled before the switch was turned
         off can never paint the compact layout back over the shipped one. */
      if (!readCompact() || !isWideColumn(column)) {
        clearCompactLayout();
        return;
      }
      syncFooterRow(anchor, column);
      const nav = column.querySelector('nav');
      if (nav !== null) {
        if (!nav.hasAttribute(STRIP_ATTR)) nav.setAttribute(STRIP_ATTR, '');
        for (const button of nav.querySelectorAll('button[aria-label]')) {
          if (!button.hasAttribute('title')) button.setAttribute('title', button.getAttribute('aria-label'));
        }
        /* A launcher's first button is the launcher itself; anything after it is the
           shipped hover unpin control, which the stylesheet re-seats as a corner badge. */
        for (const entry of nav.children) {
          const buttons = entry.querySelectorAll('button');
          for (let index = 1; index < buttons.length; index += 1) {
            if (!buttons[index].hasAttribute(UNPIN_ATTR)) buttons[index].setAttribute(UNPIN_ATTR, '');
          }
        }
      }
      const header = findSectionHeader(column);
      syncPanelRow(column, nav, header);
      const host = findNewSessionButton(column);
      if (host === null) {
        scheduleRepair(column, anchor);
        return;
      }
      repair.attempts = 0;
      let hostRow = host;
      while (hostRow.parentElement !== null && hostRow.parentElement !== column) {
        hostRow = hostRow.parentElement;
      }
      if (header === null) {
        hostRow.removeAttribute(HIDDEN_NEW_SESSION_ATTR);
        scheduleRepair(column, anchor);
        return;
      }
      let compact = document.querySelector(`[${NEW_SESSION_ATTR}]`);
      if (compact === null) {
        compact = document.createElement('button');
        compact.type = 'button';
        compact.setAttribute(NEW_SESSION_ATTR, '');
        compact.addEventListener('click', () => {
          const liveColumn = managedColumn ?? findSidebarColumn(compact);
          const target = liveColumn === null ? null : findNewSessionButton(liveColumn);
          if (target !== null) target.click();
        });
      }
      // DSH 0.2.2-rc.3 added View options to the header's trailing cluster and capped
      // that cluster at its two shipped icons (`max-width: 60px`, overflow hidden), so a
      // third control added inside it is clipped rather than shrunk. The icon therefore
      // goes on the header itself as its last control: after Search, View options and
      // Add workspace, where the header's flex row still has room for it.
      if (compact.parentElement !== header || compact.nextElementSibling !== null) {
        header.append(compact);
      }
      const label = host.getAttribute('aria-label') ?? '';
      if (compact.getAttribute('aria-label') !== label) compact.setAttribute('aria-label', label);
      if (compact.getAttribute('title') !== label) compact.setAttribute('title', label);
      const shortcut = host.getAttribute('aria-keyshortcuts');
      if (shortcut === null) compact.removeAttribute('aria-keyshortcuts');
      else if (compact.getAttribute('aria-keyshortcuts') !== shortcut) {
        compact.setAttribute('aria-keyshortcuts', shortcut);
      }
      if (compact.querySelector('svg') === null) {
        const icon = host.querySelector('svg');
        if (icon === null) {
          hostRow.removeAttribute(HIDDEN_NEW_SESSION_ATTR);
          compact.remove();
          return;
        }
        const copy = icon.cloneNode(true);
        copy.setAttribute('aria-hidden', 'true');
        compact.append(copy);
      }
      // Hide the shipped row only after the replacement is connected and has an icon.
      // If any rc landmark is missing above, the original remains usable.
      if (compact.isConnected && compact.querySelector('svg') !== null) {
        hostRow.setAttribute(HIDDEN_NEW_SESSION_ATTR, '');
      }
    }

    /**
     * Remove every marker this package added and unmount both appended buttons,
     * restoring the shipped layout. Guarded so it is safe to call on every mutation.
     * Document-scoped on purpose: it must also undo markers a previous instance placed
     * before the side bar was mounted, when no column element can be found to scope it.
     */
    function clearCompactLayout() {
      for (const element of document.querySelectorAll(`[${STRIP_ATTR}]`)) {
        element.removeAttribute(STRIP_ATTR);
      }
      for (const element of document.querySelectorAll(`[${MERGED_ATTR}]`)) {
        element.removeAttribute(MERGED_ATTR);
      }
      for (const element of document.querySelectorAll(`[${SEARCH_ATTR}]`)) {
        element.removeAttribute(SEARCH_ATTR);
      }
      for (const element of document.querySelectorAll(`[${TITLE_ATTR}]`)) {
        element.removeAttribute(TITLE_ATTR);
      }
      for (const element of document.querySelectorAll(`[${UNPIN_ATTR}]`)) {
        element.removeAttribute(UNPIN_ATTR);
      }
      for (const element of document.querySelectorAll(`[${FOOT_STRIP_ATTR}]`)) {
        element.removeAttribute(FOOT_STRIP_ATTR);
      }
      for (const element of document.querySelectorAll(`[${SETTINGS_BUTTON_ATTR}]`)) {
        element.remove();
      }
      for (const element of document.querySelectorAll(`${ACCOUNT_TRIGGER_SELECTOR}[title]`)) {
        const text = (element.querySelector('span + span')?.textContent ?? element.textContent ?? '').trim();
        if (text !== '' && element.getAttribute('title') === text) element.removeAttribute('title');
      }
      for (const element of document.querySelectorAll('nav button[title]')) {
        if (element.getAttribute('title') === element.getAttribute('aria-label')) {
          element.removeAttribute('title');
        }
      }
      for (const element of document.querySelectorAll(`[${HIDDEN_NEW_SESSION_ATTR}]`)) {
        element.removeAttribute(HIDDEN_NEW_SESSION_ATTR);
      }
      for (const element of document.querySelectorAll(`[${NEW_SESSION_ATTR}]`)) {
        element.remove();
      }
    }

    /**
     * Keep the compact layout applied for as long as the sidebar column is mounted.
     * @param column - the sidebar column element.
     * @param anchor - this package's hidden footer element.
     * @returns the disposer that stops observing and restores the shipped layout.
     */
    function startCompactLayout(column, anchor) {
      managedColumn = column;
      let scheduled = false;
      let stopped = false;
      let frame = 0;
      const run = () => {
        frame = 0;
        scheduled = false;
        if (stopped) return;
        syncCompactLayout(column, anchor);
      };
      const schedule = () => {
        if (scheduled || stopped) return;
        scheduled = true;
        frame = window.requestAnimationFrame(run);
      };
      const observer = new MutationObserver(schedule);
      observer.observe(column, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeFilter: ['class', 'aria-current', 'aria-expanded', 'aria-label'],
      });
      syncCompactLayout(column, anchor);
      return () => {
        stopped = true;
        if (frame !== 0) window.cancelAnimationFrame(frame);
        if (repair.timer !== 0) {
          window.clearTimeout(repair.timer);
          repair.timer = 0;
        }
        observer.disconnect();
        clearCompactLayout();
        if (managedColumn === column) managedColumn = null;
      };
    }
    //#endregion

    //#region components
    /**
     * The Settings > General switch for the compact-sidebar layout.
     * @param props - locale seat (the General section passes nothing else).
     * @returns the preference row.
     */
    function CompactSidebarSettingsRow({ t }) {
      const on = useCompact();
      return h(
        'div',
        { className: 'dshSwlRow' },
        h(
          'div',
          null,
          h('div', { className: 'dshSwlTitle' }, t('settings.compact.title')),
          h('div', { className: 'dshSwlDescription' }, t('settings.compact.description')),
        ),
        h(
          'button',
          {
            type: 'button',
            role: 'switch',
            className: 'dshSwlSwitch',
            'aria-checked': on ? 'true' : 'false',
            'aria-label': t('settings.compact.switch'),
            title: t('settings.compact.switch'),
            onClick: () => {
              compactStore.set(!on, COMPACT_STORAGE_KEY);
            },
          },
          h('span', { className: 'dshSwlThumb', 'aria-hidden': 'true' }),
        ),
      );
    }

    /**
     * The Settings > General switch for the chat-switch order (most recent vs sidebar).
     * @param props - locale seat.
     * @returns the preference row.
     */
    function RecentOrderSettingsRow({ t }) {
      const on = useRecentOrder();
      return h(
        'div',
        { className: 'dshSwlRow' },
        h(
          'div',
          null,
          h('div', { className: 'dshSwlTitle' }, t('settings.order.title')),
          h('div', { className: 'dshSwlDescription' }, t('settings.order.description')),
        ),
        h(
          'button',
          {
            type: 'button',
            role: 'switch',
            className: 'dshSwlSwitch',
            'aria-checked': on ? 'true' : 'false',
            'aria-label': t('settings.order.switch'),
            title: t('settings.order.switch'),
            onClick: () => {
              recentOrderStore.set(!on, ORDER_STORAGE_KEY);
            },
          },
          h('span', { className: 'dshSwlThumb', 'aria-hidden': 'true' }),
        ),
      );
    }

    /**
     * Inert footer occurrence that owns the compact layout for the lifetime of the
     * sidebar column: it renders no visible content and only supplies an anchor inside
     * the column, then keeps the layout in sync with the column's shape.
     * @returns the hidden anchor element.
     */
    function SidebarCompactLayout() {
      const on = useCompact();
      const anchorRef = React.useRef(null);
      const cleanupRef = React.useRef(null);

      React.useLayoutEffect(() => {
        const anchor = anchorRef.current;
        if (anchor === null) return undefined;
        if (!on) {
          /* Nothing to observe: the shipped layout is the whole job, and a document-wide
             sweep also removes markers a previous instance left behind. */
          clearCompactLayout();
          return undefined;
        }
        let attempts = 0;
        let retry = 0;
        /* The column's own landmarks (the panel nav, the scrollport, the browser header)
           are rendered by other plugins and can land a frame after this footer anchor;
           retry briefly instead of silently staying on the shipped layout. */
        const attach = () => {
          retry = 0;
          const column = findSidebarColumn(anchor);
          if (column === null) {
            attempts += 1;
            if (attempts <= 20) retry = window.setTimeout(attach, 150);
            return;
          }
          cleanupRef.current = startCompactLayout(column, anchor);
        };
        attach();
        return () => {
          if (retry !== 0) window.clearTimeout(retry);
          cleanupRef.current?.();
          cleanupRef.current = null;
        };
      }, [on]);

      return h('span', { ref: anchorRef, 'aria-hidden': 'true', style: { display: 'none' } });
    }

    /**
     * The Settings > General switch that owns the workspace-name preference.
     * @param props - locale seat (the General section passes nothing else).
     * @returns the preference row.
     */
    function WorkspaceLabelSettingsRow({ t }) {
      const on = useEnabled();
      return h(
        'div',
        { className: 'dshSwlRow' },
        h(
          'div',
          null,
          h('div', { className: 'dshSwlTitle' }, t('settings.title')),
          h('div', { className: 'dshSwlDescription' }, t('settings.description')),
        ),
        h(
          'button',
          {
            type: 'button',
            role: 'switch',
            className: 'dshSwlSwitch',
            'aria-checked': on ? 'true' : 'false',
            'aria-label': t('settings.switch'),
            title: t('settings.switch'),
            onClick: () => {
              nameStore.set(!on, STORAGE_KEY);
            },
          },
          h('span', { className: 'dshSwlThumb', 'aria-hidden': 'true' }),
        ),
      );
    }

    /**
     * Row-action occurrence entry. Kept hook-free so the availability check is a
     * branch between two components instead of a branch between two hook lists: the
     * inner body always calls the same hooks in the same order.
     * @param props - row identity, standard data hooks and the locale seat.
     * @returns the row's second-line owner, or null when its inputs are unavailable.
     */
    function SessionRowWorkspaceLabel(props) {
      if (
        typeof props.useWorkspaces !== 'function' ||
        typeof props.useSessions !== 'function' ||
        typeof props.t !== 'function'
      ) {
        return null;
      }
      return h(SessionRowWorkspaceLabelBody, props);
    }

    /**
     * One occurrence inside a session row's hover action cell: renders only an inert
     * anchor and owns the row's second line for as long as that row is mounted.
     * @param props - row identity, standard data hooks and the locale seat.
     * @returns the inert anchor element.
     */
    function SessionRowWorkspaceLabelBody(props) {
      const { sessionId, t, useWorkspaces, useSessions, getHarnessInfo } = props;
      const on = useEnabled();
      const subscribeHarness = React.useCallback(
        (listener) => {
          const info = typeof getHarnessInfo === 'function' ? getHarnessInfo() : undefined;
          return info === undefined ? () => {} : info.subscribe(listener);
        },
        [getHarnessInfo],
      );
      const readHarness = React.useCallback(() => {
        const info = typeof getHarnessInfo === 'function' ? getHarnessInfo() : undefined;
        return info === undefined ? undefined : info.getSnapshot();
      }, [getHarnessInfo]);
      const harnessSnapshot = React.useSyncExternalStore(subscribeHarness, readHarness, readHarness);
      const harnessRow = harnessSnapshot?.bySession?.[sessionId];
      const provider = harnessRow?.provider ?? '';
      const lineage = Array.isArray(harnessRow?.providers) ? harnessRow.providers : [];
      const lineageKey = lineage.join(',');
      const forkedFrom = typeof harnessRow?.forkedFrom === 'string' ? harnessRow.forkedFrom : '';
      const workspaceTitle = useWorkspaces((state) => {
        const items =
          state === undefined || state === null || !Array.isArray(state.items) ? [] : state.items;
        for (const item of items) {
          if (item !== null && Array.isArray(item.sessionIds) && item.sessionIds.includes(sessionId)) {
            return typeof item.title === 'string' ? item.title : '';
          }
        }
        return '';
      });
      const cwd = useSessions((state) => {
        const summary =
          state === undefined || state === null ? undefined : state.byId?.[sessionId];
        return summary !== undefined && typeof summary.cwd === 'string' ? summary.cwd : '';
      });
      const text = rowLabel(workspaceTitle, cwd, t);
      const anchorRef = React.useRef(null);
      const rowRef = React.useRef(null);

      React.useLayoutEffect(() => {
        const anchor = anchorRef.current;
        if (anchor === null) return;
        const row = findRow(anchor);
        if (row === null) return;
        const previous = rowRef.current;
        if (previous !== null && previous !== row) clearRow(previous);
        rowRef.current = row;
        /* The provider badge is independent of the workspace-name line: it shows on
           every harness-backed row whatever the grouping or the name preference. The
           name itself stays gated on the flat-list view, where it is the row's own
           second line rather than a duplicate of the group heading. */
        const showName = on && text !== '' && isFlatListRow(row);
        const showProvider = provider !== '';
        if (!showName && !showProvider) {
          clearRow(row);
          return;
        }
        decorateRow(row, showName ? text : '', provider, lineageKey === '' ? [] : lineageKey.split(','), forkedFrom);
      }, [on, text, provider, lineageKey, forkedFrom, sessionId]);

      React.useEffect(
        () => () => {
          const row = rowRef.current;
          if (row !== null) clearRow(row);
          rowRef.current = null;
        },
        [],
      );

      return h('span', {
        ref: anchorRef,
        'aria-hidden': 'true',
        style: { display: 'none' },
      });
    }
    //#endregion

    //#region styles
    /* Own class names, host theme tokens only. The tab-selector rule outranks the
       shipped `.sessionRow { height: 32px }` / `padding` declarations without a
       `!important` and without naming any host class. */
    const CSS = `
.dshSwlSwitch{box-sizing:border-box;position:relative;flex:0 0 auto;width:36px;height:20px;margin:0;padding:2px;border:0;border-radius:999px;corner-shape:round;background:var(--dsw-alias-border-l3);cursor:pointer;transition:background .12s ease}
.dshSwlSwitch[aria-checked="true"]{background:var(--dsw-alias-brand-primary)}.dshSwlSwitch:disabled{cursor:default;opacity:.5}
.dshSwlSwitch:focus-visible{outline:var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}
.dshSwlThumb{display:block;width:16px;height:16px;border-radius:50%;corner-shape:round;background:var(--dsw-alias-label-primary-foreground);transition:transform .12s ease}
.dshSwlSwitch[aria-checked="false"] .dshSwlThumb{background:var(--dsw-alias-switch-thumb)}.dshSwlSwitch[aria-checked="true"] .dshSwlThumb{transform:translate(16px)}
[data-dsh-ws-row][data-dsh-ws-row]{position:relative;box-sizing:border-box;height:46px;padding-bottom:14px}
[data-dsh-ws-row] > [data-dsh-ws-label]{position:absolute;left:calc(28px + var(--dsh-workspace-indent,0px));right:12px;bottom:4px;overflow:hidden;display:flex;align-items:center;gap:6px;font-size:11px;line-height:14px;color:var(--dsw-alias-label-secondary);white-space:nowrap;pointer-events:none}
/* Badge-only rows keep the host's row height: the line spans the title's line and is
   centred on it, so a harness chat reads at the same density as every other chat. */
[data-dsh-ws-row][data-dsh-ws-badge-only][data-dsh-ws-badge-only]{height:32px;padding-bottom:0}
[data-dsh-ws-row][data-dsh-ws-badge-only] > [data-dsh-ws-label]{top:0;bottom:0;align-items:center}
[data-dsh-ws-row] > [data-dsh-ws-label] > .dshSwlName{overflow:hidden;text-overflow:ellipsis;flex:1;min-width:0}
[data-dsh-ws-row] > [data-dsh-ws-label] > .dshSwlBadge{flex:none;display:inline-flex;align-items:center;color:var(--dsw-alias-label-primary);opacity:.8}
[data-dsh-ws-row] > [data-dsh-ws-label] > .dshSwlProviders{flex:none;display:inline-flex;align-items:center;gap:2px;color:var(--dsw-alias-label-primary)}
.dshSwlProviders > .dshSwlBadge{display:inline-flex;align-items:center;opacity:.9}
.dshSwlProviders > .dshSwlBadge.is-prior{opacity:.3}
/* Compact sidebar: the global-panel column becomes one row of icon buttons. Only the
   marked nav and its structural seats are addressed, so no host class is named. */
[data-dsh-panel-strip][data-dsh-panel-strip]{flex-direction:row;align-items:center;gap:6px;margin:2px 0 6px 2px;padding:0}
[data-dsh-panel-strip] > *{flex:none;display:flex}
[data-dsh-panel-strip] button[aria-label]{box-sizing:border-box;width:28px;height:28px;min-height:28px;gap:0;margin:0;padding:0;justify-content:center;border-radius:var(--dsw-radius-sm)}
[data-dsh-panel-strip] button[aria-label] > span:not(:first-child){display:none}
[data-dsh-panel-strip] button[aria-label][aria-current="page"]{background:var(--dsw-alias-interactive-bg-hover)}
[data-dsh-panel-strip] button[aria-label][aria-expanded="true"]{background:var(--dsw-alias-interactive-bg-hover)}
/* The shipped row reveals an unpin control over the launcher's trailing edge; in the
   28px icon strip it would sit on top of the launcher and swallow the click. It becomes
   a corner badge that only takes clicks while the launcher is hovered or focused. */
[data-dsh-panel-strip] [data-dsh-panel-unpin][data-dsh-panel-unpin]{position:absolute;top:1px;right:1px;box-sizing:border-box;width:14px;height:14px;min-height:0;margin:0;padding:0;border-radius:50%;background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-secondary);opacity:0;pointer-events:none;z-index:2}
[data-dsh-panel-unpin] > svg{width:9px;height:9px}
[data-dsh-panel-strip] > *:hover [data-dsh-panel-unpin],[data-dsh-panel-strip] > *:focus-within [data-dsh-panel-unpin]{opacity:1;pointer-events:auto}
/* One-row toolbar: the strip shares the session header's row and becomes its left
   cluster while the header keeps Search, View options, Add workspace and New Session
   right-aligned. The strip is not moved: it is the header's grid neighbour in the
   sidebar viewport, so it is placed in that same cell and painted above the header.
   The section title steps aside — three entries and the divider leave ~12px of the
   header's 239px content box at the 264px sidebar minimum. */
[data-dsh-panel-strip][data-dsh-panel-strip-merged]{grid-row:4;grid-column:2;justify-self:start;align-self:start;position:relative;z-index:1;gap:2px;margin:4px 0 0 var(--dsh-sidebar-row-padding);padding:0}
[data-dsh-panel-strip-merged][data-dsh-panel-strip-merged] > *{border-inline:0}
[data-dsh-panel-strip-merged]::after{content:'';flex:none;width:1px;height:16px;margin:0 4px 0 8px;background:var(--dsw-alias-border-l3)}
[data-dsh-panel-strip-label]{display:none}
/* While the header's search pill owns the row, the strip yields it entirely;
   visibility also keeps its buttons out of the tab order. */
[data-dsh-panel-strip][data-dsh-panel-strip-merged]{transition:opacity .12s ease}
[data-dsh-panel-strip][data-dsh-panel-strip-search]{visibility:hidden;opacity:0;pointer-events:none}
/* Footer: the shipped stack of two rows — the footer-action row (third-party chips such
   as the Remote entry) above the settings/account row — becomes one compact line packed
   to the left: the actions keep their natural width and Settings/account follow them
   instead of being pushed to the right edge. The account chip shrinks to its avatar (its
   label survives as the title tooltip) so both chips sit side by side. Only our markers
   and stable plugin attributes are named. */
[data-dsh-foot-strip][data-dsh-foot-strip]{flex-direction:row;align-items:center;justify-content:flex-start;gap:6px;min-width:0;padding:2px 0 4px}
[data-dsh-foot-strip][data-dsh-foot-strip] > *{flex:0 1 auto;width:auto;min-width:0}
[data-dsh-foot-strip][data-dsh-foot-strip] > *:first-child{flex:0 1 auto;display:flex;align-items:center;gap:6px;min-width:0}
[data-dsh-foot-strip][data-dsh-foot-strip] > *:last-child{flex:0 0 auto;display:flex;align-items:center;justify-content:flex-start;gap:2px;width:auto}
[data-dsh-foot-strip][data-dsh-foot-strip] [data-inset]{margin-inline:0}
[data-dsh-foot-strip][data-dsh-foot-strip] > *:last-child [aria-haspopup="menu"]{width:28px;height:28px;min-height:28px;padding:0;justify-content:center;gap:0;border:0;background:0 0;flex:none}
[data-dsh-foot-strip][data-dsh-foot-strip] > *:last-child [aria-haspopup="menu"] > span + span{display:none}
/* The Remote entry keeps its icon and label but drops the update-version suffix and
   adopts the compact row's height. Class names belong to ds-harness-remote. */
[data-dsh-foot-strip][data-dsh-foot-strip] .dshRemoteSidebarEntry.isWide{height:28px;min-height:28px;max-width:none}
[data-dsh-foot-strip][data-dsh-foot-strip] .dshRemoteSidebarEntry.isWide .dshRemoteModeButton{box-sizing:border-box;height:28px;min-height:28px;padding:0 8px;gap:5px;font-size:12px;line-height:18px;border-radius:var(--dsw-radius-sm)}
[data-dsh-foot-strip][data-dsh-foot-strip] .dshRemoteSidebarEntry.isWide .dshRemoteComputerIcon{width:14px;height:14px;flex-basis:14px}
[data-dsh-foot-strip][data-dsh-foot-strip] .dshRemoteUpdateSuffix{display:none}
[data-dsh-foot-strip][data-dsh-foot-strip] .dshRemoteSidebarEntry.isWide.isActive .dshRemoteModeButton{padding:0 6px}
[data-dsh-foot-strip][data-dsh-foot-strip] .dshRemoteExitLink{flex:0 0 auto;min-width:24px;height:28px;font-size:11px;margin-inline-start:4px}
/* New Session: the shipped row is hidden while its compact icon sits after Add workspace. */
[data-dsh-new-session-hidden][data-dsh-new-session-hidden]{display:none}
[data-dsh-new-session-compact]{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;flex:none;width:28px;height:28px;margin:0;padding:0;border:0;border-radius:var(--dsw-radius-sm);background:0 0;color:var(--dsw-alias-label-secondary);cursor:pointer}
[data-dsh-new-session-compact]:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
[data-dsh-new-session-compact]:focus-visible{outline:var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:-2px}
[data-dsh-new-session-compact] > svg{flex:none}
/* Settings: one press beside the account chip opens the dialog the shell otherwise
   exposes only through that chip's menu. */
[data-dsh-settings-compact]{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;flex:none;width:28px;height:28px;margin:0;padding:0;border:0;border-radius:var(--dsw-radius-sm);background:0 0;color:var(--dsw-alias-label-secondary);cursor:pointer}
[data-dsh-settings-compact]:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
[data-dsh-settings-compact]:focus-visible{outline:var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:-2px}
[data-dsh-settings-compact] > svg{flex:none;display:block}
`;
    //#endregion

    
    //#region sidebar tweaks (folded in from @local/dsh-sidebar-workspace-labels)
    /** Mount the sidebar half: shortcuts, recent-chat tracking, styles and slot work. */
    function applySidebar(ctx) {
      if (typeof ctx.locale?.bind === 'function') t = ctx.locale.bind(NS);

      ctx.effect(() => {
        const handle = (event) => onSessionShortcut(event);
        window.addEventListener('keydown', handle, true);
        window.addEventListener('keyup', onSessionShortcutRelease, true);
        window.addEventListener('blur', endRecentCycle);
        return () => {
          window.removeEventListener('keydown', handle, true);
          window.removeEventListener('keyup', onSessionShortcutRelease, true);
          window.removeEventListener('blur', endRecentCycle);
          endRecentCycle();
        };
      }, 'appearance: session shortcuts');

      ctx.effect(() => {
        const handle = (event) => onMobileComposerEnter(event);
        window.addEventListener('keydown', handle, true);
        return () => { window.removeEventListener('keydown', handle, true); };
      }, 'appearance: phone composer Enter newline');

      ctx.effect(() => {
        const record = () => {
          if (recentCycle !== null) return;
          for (const row of sidebarSessionRows()) {
            if (row.getAttribute('aria-selected') === 'true') {
              rememberSession(rowSessionId(row));
              return;
            }
          }
        };
        record();
        const timer = setTimeout(record, 400);
        const observer = new MutationObserver(record);
        observer.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['aria-selected'] });
        return () => { clearTimeout(timer); observer.disconnect(); };
      }, 'appearance: recent chat tracking');

      ctx.effect(() => {
        const tag = document.createElement('style');
        tag.dataset.plugin = PACKAGE_ID;
        tag.dataset.pluginCss = PACKAGE_ID + '/appearance.css';
        tag.textContent = CSS;
        document.head.append(tag);
        return () => { tag.remove(); };
      }, 'appearance: sidebar styles');

      ctx.effect(() => ctx.locale.register(NS, { en, zh }), 'appearance: sidebar dictionaries');

      ctx.slots.inject('sidebar.workspaces.session.row.action', () =>
        ctx.slots.register({
          name: 'sidebar.workspaces.session.row.action',
          id: 'dsh.appearance.row',
          order: 900,
          locale: NS,
          inject: () => ({ getHarnessInfo: () => ctx.get('harnessInfo') }),
        }, SessionRowWorkspaceLabel));

      ctx.slots.inject('sidebar.footer.action', () =>
        ctx.slots.register({
          name: 'sidebar.footer.action',
          id: 'dsh.appearance.compact-sidebar',
          order: 900,
        }, SidebarCompactLayout));
    }

    /** Locale seat for the sidebar rows rendered inside the Appearance page. */
    const sidebarText = (key) => t(key);

    /** Sidebar card content: the three preferences that used to live in General. */
    function SidebarSettings() {
      return h('div', null,
        h(RecentOrderSettingsRow, { t: sidebarText }),
        h(CompactSidebarSettingsRow, { t: sidebarText }),
        h(WorkspaceLabelSettingsRow, { t: sidebarText }));
    }
    //#endregion

    /** DSH's shipped body text size (`DEFAULT_FONT_SIZE` in dsh-client-ui-theme). */
    const DEFAULT_BODY_SIZE = 14;
    /** Pause after the last change before an edited setting is saved. */
    const DRAFT_DELAY_MS = 250;

    /**
     * Local value of a control that changes faster than the settings round trip. The form
     * publishes a value only after the Host saved it, so a control bound straight to it
     * drops keystrokes and writes the profile once per step.
     * @param value - saved value, shown while nothing is being edited.
     * @param commit - saves one value; may return the write's promise.
     * @returns the value to show, the change handler and an immediate save.
     */
    function useDraft(value, commit) {
      const [draft, setDraft] = React.useState(null);
      const pending = React.useRef(null);
      const latest = React.useRef(0);
      const commitRef = React.useRef(commit);
      commitRef.current = commit;
      const flush = React.useCallback(() => {
        const edit = pending.current;
        if (edit === null) return;
        pending.current = null;
        window.clearTimeout(edit.timer);
        /* Follow the saved value again, unless a newer edit took over meanwhile. */
        const settle = () => { if (latest.current === edit.id) setDraft(null); };
        Promise.resolve(commitRef.current(edit.value)).then(settle, settle);
      }, []);
      const change = React.useCallback((next) => {
        if (pending.current !== null) window.clearTimeout(pending.current.timer);
        latest.current += 1;
        pending.current = { id: latest.current, value: next, timer: window.setTimeout(flush, DRAFT_DELAY_MS) };
        setDraft({ value: next });
      }, [flush]);
      /* Closing the page saves the last edit instead of dropping it. */
      React.useEffect(() => flush, [flush]);
      return [draft === null ? value : draft.value, change, flush];
    }

    /** Text field for a CSS font stack. */
    function StackInput({ value, placeholder, onCommit }) {
      const [shown, change, flush] = useDraft(value || '', onCommit);
      return h('input', { className: 'dshAppControl', value: shown, placeholder, onChange: e => change(e.target.value), onBlur: flush });
    }

    /** Color well for one token; the picker has no alpha, so the token's own alpha is kept. */
    function TokenColorInput({ value, base, title, label, onCommit }) {
      const [shown, change, flush] = useDraft(value || base, onCommit);
      return h('input', { className: 'dshAppTokenInput', title, 'aria-label': label, type: 'color', value: shown.slice(0, 7), onChange: e => change(withAlphaOf(e.target.value, base)), onBlur: flush });
    }

    /** `#rrggbb` with the alpha digits of `base`, when it has any. */
    function withAlphaOf(color, base) {
      return /^#[0-9a-f]{8}$/i.test(base) ? color + base.slice(7) : color;
    }

    /** Body text size: the slider, its value and the way back to DSH's default. */
    function BodySizeControl({ value, onCommit, onReset }) {
      const [shown, change, flush] = useDraft(value, onCommit);
      return h('div', { className: 'dshAppSize' },
        h('input', { className: 'dshAppRange', type: 'range', min: 10, max: 22, value: shown, 'aria-label': 'Body text size', onChange: e => change(Math.min(22, Math.max(10, Number(e.target.value)))), onBlur: flush }),
        h('span', null, `${shown}px`),
        h('button', { type: 'button', className: 'dshAppGhost', onClick: () => { flush(); onReset(); } }, 'Reset'));
    }

return {
      name: 'dsh-appearance',
      inject: ['theme', 'configForms', 'slots', 'locale'],
      apply(ctx) {
        const form = ctx.configForms.get('local-appearance');
        const read = () => form.getSnapshot().value || {};

        /** DSH's own body size, shown when the plugin has no explicit value. */
        const nativeFontSize = () => {
          try { return ctx.theme.getTheme()?.fontSizes?.text; } catch { return undefined; }
        };

        /**
         * Set one body style with the highest priority, or clear it when the value is
         * empty. The effective font variables (`--dsw-font-family`, `--ds-font-family-code`)
         * and `font-family` itself are used instead of the theme's user-list indirection
         * (`--dsh-font-family-text`): those are written inline by the theme presenter too,
         * and this way the fonts cannot be lost to a cascade or boot-order race.
         * @param name - CSS property or custom property.
         * @param value - CSS value, or an empty value to remove the property.
         */
        const setBodyStyle = (name, value) => {
          const body = document.body;
          if (body === null || body === undefined || body.style === undefined) return;
          if (value) body.style.setProperty(name, value, 'important');
          else body.style.removeProperty(name);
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
          /* Inline !important beats the token sheet and the theme's own inline writes;
             clearing a value restores whatever those layers had. */
          setBodyStyle('font-family', value.uiFont || '');
          setBodyStyle('--dsw-font-family', value.uiFont || '');
          setBodyStyle('--ds-font-family-code', value.codeFont || '');
        };

        /** Disposer of the token layer this build owns; the theme service keys layers by source. */
        let disposeOverrides = null;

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
          if (disposeOverrides !== null) {
            try { disposeOverrides(); } catch { /* the layer was already replaced */ }
            disposeOverrides = null;
          }
          if (preset === 'gruvbox') {
            try {
              disposeOverrides = ctx.theme.overrideTokens(SOURCE, merged);
            } catch (error) {
              console.warn('[dsh-appearance] token override failed', error);
            }
          }
          if (value.fontSize) {
            const px = Math.round(Number(value.fontSize));
            if (Number.isFinite(px)) {
              try {
                ctx.theme.setFontSize('text', Math.min(22, Math.max(10, px)));
              } catch (error) {
                console.warn('[dsh-appearance] body size rejected', error);
              }
            }
          }
          applyChrome(value, preset);
        };

        ctx.effect(() => {
          /* A layer registered under the pre-rename package id survives a plugin swap
             (the theme service keys layers by source string), so clear it explicitly;
             otherwise the old palette keeps painting until the page reloads. */
          try { ctx.theme.overrideTokens('@local/dsh-theme-gruvbox', {}); } catch { /* not loaded */ }
          rebuild();
          const unsubscribe = form.subscribe(rebuild);
          /* The settings mirror can settle a tick after the plugin applies; one late pass
             makes sure the persisted fonts land even when that first snapshot was empty. */
          const late = typeof window.setTimeout === 'function' ? window.setTimeout(rebuild, 1200) : 0;
          return () => {
            if (late !== 0) window.clearTimeout(late);
            unsubscribe();
            if (disposeOverrides !== null) {
              try { disposeOverrides(); } catch { /* already replaced */ }
              disposeOverrides = null;
            }
          };
        }, 'dsh-appearance settings');







        ctx.effect(() => () => {
          document.getElementById(CHROME_ID)?.remove();
          for (const name of ['font-family', '--dsw-font-family', '--ds-font-family-code']) {
            document.body?.style?.removeProperty(name);
          }
        }, 'dsh-theme-gruvbox chrome');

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
          const [menu, setMenu] = React.useState(null);
          const [query, setQuery] = React.useState('');
          const [apiFonts, setApiFonts] = React.useState(null);
          const [fontSource, setFontSource] = React.useState('idle');
          const triggerRef = React.useRef(null);
          const viewportRef = React.useRef(null);
          const current = (value || '').match(/^\s*["']?([^,"']+)/)?.[1] || '';
          /* The browser renders the text, so its own font list wins. The Host list (WSL,
         a container, a remote box) only fills in when the browser cannot share one. */
          const families = [...new Set(apiFonts ?? (window.__DSH_APPEARANCE_FONTS__ || []))].sort((a,b) => a.localeCompare(b));
          const load = async () => {
            if (apiFonts !== null || fontSource !== 'idle') return;
            if (typeof window.queryLocalFonts !== 'function') { setFontSource('unavailable'); return; }
            try {
              const entries = await window.queryLocalFonts();
              setApiFonts([...new Set(entries.map(x => x.family).filter(Boolean))]);
              setFontSource('ready');
            } catch {
              setFontSource('denied');
            }
          };
          /* The settings panel and its section cards clip their own content, so the list
             is fixed-positioned inside the nearest scrolling ancestor instead of inline:
             it can then open past the card without being cut off. */
          const place = () => {
            const trigger = triggerRef.current;
            if (trigger === null) return;
            const rect = trigger.getBoundingClientRect();
            let viewport = trigger.parentElement;
            while (viewport !== null && viewport !== document.body) {
              const style = window.getComputedStyle(viewport);
              if (/(auto|scroll)/.test(style.overflowY) || /(auto|scroll)/.test(style.overflowX)) break;
              viewport = viewport.parentElement;
            }
            viewportRef.current = viewport ?? document.documentElement;
            const bounds = viewportRef.current.getBoundingClientRect();
            const width = Math.max(260, Math.min(Math.max(rect.width, 260), Math.max(200, bounds.width - 16)));
            const left = Math.min(Math.max(rect.left, bounds.left + 8), Math.max(bounds.left + 8, bounds.right - width - 8));
            const spaceBelow = bounds.bottom - rect.bottom - 8;
            const spaceAbove = rect.top - bounds.top - 8;
            const below = spaceBelow >= 220 || spaceBelow >= spaceAbove;
            const room = Math.max(160, Math.min(320, below ? spaceBelow : spaceAbove));
            setMenu({ left, top: below ? rect.bottom + 6 : Math.max(bounds.top + 8, rect.top - room - 6), width, maxHeight: room });
          };
          const open = () => {
            if (shown) { setShown(false); return; }
            place();
            setShown(true);
            void load();
          };
          React.useEffect(() => {
            if (!shown) return undefined;
            const close = () => setShown(false);
            /* Scrolling the panel moves the trigger away from the fixed list; scrolling
               the list itself stays inside the list and does not close it. */
            const scrolling = viewportRef.current ?? window;
            scrolling.addEventListener('scroll', close);
            window.addEventListener('resize', close);
            return () => {
              scrolling.removeEventListener('scroll', close);
              window.removeEventListener('resize', close);
            };
          }, [shown]);
          const filtered = families.filter(f => f.toLowerCase().includes(query.toLowerCase()));
          const currentLower = current.toLowerCase();
          const missing = fontSource === 'ready' && current !== ''
            && !families.some(f => f.toLowerCase() === currentLower);
          const note = fontSource === 'denied' || fontSource === 'unavailable'
            ? 'This browser did not share its installed fonts; the list comes from the machine running DSH and may differ.'
            : missing
              ? `“${current}” is not installed in this browser — the text falls back to the generic stack.`
              : '';
          return h('div', null,
            h('button', { ref: triggerRef, type: 'button', className: 'dshAppControl', style: { textAlign: 'left', cursor: 'pointer' }, onClick: open }, current || 'Choose an installed font…', h('span', { style: { float: 'right', opacity: .65 } }, shown ? '▴' : '▾')),
            shown && menu !== null && h('div', { style: { position: 'fixed', zIndex: 1000, top: menu.top, left: menu.left, width: menu.width, maxHeight: menu.maxHeight, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', padding: 8, border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 10, background: 'var(--dsw-alias-bg-layer-1)', boxShadow: '0 12px 32px #0005', overflow: 'hidden' } },
              h('input', { autoFocus: true, value: query, placeholder: 'Search installed fonts…', onChange: e => setQuery(e.target.value), style: styles.control }),
              note !== '' && h('div', { style: { ...styles.hint, marginTop: 6, color: 'var(--dsw-alias-state-warn-primary)' } }, note),
              h('div', { style: { maxHeight: Math.max(100, menu.maxHeight - (note === '' ? 56 : 96)), overflowY: 'auto', marginTop: 6 } },
                h('button', { style: { ...styles.button, display: 'block', width: '100%', textAlign: 'left', marginBottom: 4 }, onClick: () => { onChange(''); setShown(false); } }, 'Use DSH default'),
                ...filtered.map(f => h('button', { key: f, type: 'button', onClick: () => { onChange(`"${f}", ${fallback}`); setShown(false); setQuery(''); }, style: { display: 'block', width: '100%', textAlign: 'left', padding: '8px 10px', border: 0, borderRadius: 6, background: 'transparent', color: 'inherit', cursor: 'pointer' } }, h('span', { style: { fontSize: 13 } }, f), h('span', { style: { display: 'block', fontFamily: `"${f}", ${fallback}`, opacity: .75, fontSize: 12 } }, 'The quick brown fox · Aa 0123'))),
                filtered.length === 0 && h('div', { style: styles.hint }, families.length ? 'No matching installed fonts.' : 'No font list available; use the manual stack below.'))),
            shown && h('button', { 'aria-label': 'Close font picker', onClick: () => setShown(false), style: { position: 'fixed', inset: 0, zIndex: 999, border: 0, background: 'transparent' } }));
        }
        const SettingsRow = ({ title, description, control }) => h('div', { className: 'dshAppRow' },
          h('div', { className: 'dshAppRowText' },
            h('div', { className: 'dshAppRowTitle' }, title),
            description !== undefined && description !== null && h('div', { className: 'dshAppRowDesc' }, description)),
          control !== undefined && control !== null && h('div', { className: 'dshAppRowControl' }, control));

        const SettingsSection = ({ title, description, children }) => h('section', { className: 'dshAppSection' },
          h('header', { className: 'dshAppSectionHead' },
            h('h2', { className: 'dshAppSectionTitle' }, title),
            description !== undefined && description !== null && h('p', { className: 'dshAppSectionDesc' }, description)),
          h('div', { className: 'dshAppRows' }, children));

        /** One switch control in the host's switch look (the CSS the sidebar rows already use). */
        const NotifySwitch = ({ checked, label, onChange, disabled }) => h('button', {
          type: 'button',
          role: 'switch',
          className: 'dshSwlSwitch',
          'aria-checked': checked ? 'true' : 'false',
          'aria-label': label,
          title: label,
          disabled: disabled === true,
          onClick: () => onChange(!checked),
        }, h('span', { className: 'dshSwlThumb', 'aria-hidden': 'true' }));

        /**
         * The Notifications card. Preferences live in localStorage, not the plugin's
         * Config: the alert engine runs in this browser, and keeping them here means
         * no Host schema change or restart is needed to turn an alert on.
         * @returns the card's rows.
         */
        function NotificationsSettings() {
          const prefs = useNotifyPrefs();
          const [permission, setPermission] = React.useState(notificationPermission());

          /** Ask the browser for permission from the click gesture, then report the result. */
          const ask = async () => {
            if (notificationSupport() && notificationPermission() === 'default') {
              try {
                await window.Notification.requestPermission();
              } catch {
                /* the request was dismissed */
              }
            }
            setPermission(notificationPermission());
          };

          const note = permission === 'unsupported'
            ? 'This browser cannot show notifications.'
            : permission === 'denied'
              ? 'Blocked for this site. Allow notifications in the browser’s site settings, then try again.'
              : permission === 'granted'
                ? 'Alerts appear even when the DSH window is in the background.'
                : 'The browser asks for permission when you turn this on.';

          const enable = async (next) => {
            if (next) await ask();
            notifyStore.set({ enabled: next });
          };

          const test = () => {
            void (async () => {
              await ask();
              if (notificationPermission() !== 'granted') return;
              showNotification({
                force: true,
                title: 'DSH · test',
                body: 'Notifications are working.',
                tag: 'dsh-notify-test',
              });
            })();
          };

          return h(React.Fragment, null,
            h(SettingsRow, {
              title: 'Desktop notifications',
              description: note,
              control: h(NotifySwitch, {
                checked: prefs.enabled && permission !== 'unsupported',
                label: 'Desktop notifications',
                disabled: permission === 'unsupported',
                onChange: enable,
              }),
            }),
            h(SettingsRow, {
              title: 'When a run finishes',
              description: 'One alert per Session when the agent goes idle.',
              control: h(NotifySwitch, {
                checked: prefs.finished,
                label: 'Notify when a run finishes',
                onChange: next => notifyStore.set({ finished: next }),
              }),
            }),
            h(SettingsRow, {
              title: 'When the agent asks a question',
              description: 'The alert carries the first question; click it to open that Session.',
              control: h(NotifySwitch, {
                checked: prefs.questions,
                label: 'Notify when the agent asks a question',
                onChange: next => notifyStore.set({ questions: next }),
              }),
            }),
            h(SettingsRow, {
              title: 'Sound',
              description: 'A short two-note chime with each alert.',
              control: h(NotifySwitch, {
                checked: prefs.sound,
                label: 'Play a sound',
                onChange: next => notifyStore.set({ sound: next }),
              }),
            }),
            h(SettingsRow, {
              title: 'Background only',
              description: 'Stay quiet while this window is open and focused.',
              control: h(NotifySwitch, {
                checked: prefs.backgroundOnly,
                label: 'Only notify while this window is in the background',
                onChange: next => notifyStore.set({ backgroundOnly: next }),
              }),
            }),
            h(SettingsRow, {
              title: 'Test',
              description: 'Send one alert now, even while this window is focused.',
              control: h('button', { type: 'button', className: 'dshAppGhost', onClick: test }, 'Send test'),
            }));
        }

        const page = function Appearance() {
          const [snapshot, setSnapshot] = React.useState(read());
          const [search, setSearch] = React.useState('');
          const [open, setOpen] = React.useState('');
          React.useEffect(() => form.subscribe(() => setSnapshot(read())), []);
          const [, refresh] = React.useState(0);
          /** Save one field; resolves to whether the Host accepted it. */
          const set = async (key, v) => {
            try {
              return await form.set(key, v) !== false;
            } catch (error) {
              console.warn('[dsh-appearance] write rejected', key, error);
              return false;
            }
          };
          /** Save one token's color over the overrides as they are now, not as last rendered. */
          const setOverride = (field, token, color) => set(field, { ...(read()[field] || {}), [token]: color });
          /** Stop overriding the body size, then put DSH's own setting back to its default. */
          const resetBodySize = async () => {
            if (!await set('fontSize', 0)) return;
            try {
              ctx.theme.setFontSize('text', DEFAULT_BODY_SIZE);
            } catch (error) {
              console.warn('[dsh-appearance] body size rejected', error);
            }
            refresh(count => count + 1);
          };
          const preset = snapshot.preset === 'default' ? 'default' : 'gruvbox';
          const bodySize = Number(snapshot.fontSize) || nativeFontSize() || DEFAULT_BODY_SIZE;
          const groups = { surfaces: 'Surface', labels: 'Labels', borders: 'Borders', interactive: 'Interactive and buttons', states: 'States and diffs', markdown: 'Markdown and code', misc: 'Elevation and scrollbars' };
          const groupFor = name => name.includes('label') || name.includes('link') || name.includes('brand') ? 'labels' : name.includes('border') ? 'borders' : name.includes('button') || name.includes('interactive') || name.includes('switch') || name.includes('focus') ? 'interactive' : name.includes('state') || name.includes('diff') ? 'states' : name.includes('markdown') ? 'markdown' : name.includes('toast') || name.includes('tooltip') || name.includes('scrollbar') ? 'misc' : 'surfaces';
          const keys = Object.keys(tokens).filter(k => k.includes(search.toLowerCase()));
          const renderTokenGroup = (group, title) => {
            const rows = keys.filter(k => groupFor(k) === group);
            return h('details', { key: group, className: 'dshAppTokenGroup', open: open === group, onToggle: e => setOpen(e.currentTarget.open ? group : '') },
              h('summary', { className: 'dshAppTokenHead' },
                h('span', null, title),
                h('span', { className: 'dshAppTokenCount' }, String(rows.length))),
              open === group && h('div', { className: 'dshAppTokenRows' }, rows.map(k => h('div', { key: k, className: 'dshAppTokenRow' },
                h('code', { className: 'dshAppTokenName' }, k),
                h(TokenColorInput, { title: 'Light scheme', label: `${k} light color`, value: snapshot.overridesLight?.[k], base: tokens[k].light, onCommit: v => setOverride('overridesLight', k, v) }),
                h(TokenColorInput, { title: 'Dark scheme', label: `${k} dark color`, value: snapshot.overridesDark?.[k], base: tokens[k].dark, onCommit: v => setOverride('overridesDark', k, v) }),
                h('button', { className: 'dshAppTokenReset', title: 'Reset this token', 'aria-label': `Reset ${k}`, onClick: () => { const a = { ...(snapshot.overridesLight || {}) }; const b = { ...(snapshot.overridesDark || {}) }; delete a[k]; delete b[k]; set('overridesLight', a); set('overridesDark', b); } }, '↺')))));
          };
          const presetOption = (id, name, desc, colors) => h('button', { key: id, type: 'button', className: `dshAppPreset${preset === id ? ' is-active' : ''}`, onClick: () => set('preset', id) },
            h('span', { className: 'dshAppSwatches' }, ...colors.map(c => h('i', { key: c, style: { background: c } }))),
            h('strong', { className: 'dshAppPresetName' }, name),
            h('span', { className: 'dshAppPresetDesc' }, desc));
          return h('div', { className: 'dshAppPage' },
            h('header', { className: 'dshAppHeader' },
              h('h1', { className: 'dshAppTitle' }, 'Appearance'),
              h('p', { className: 'dshAppIntro' }, 'Choose your colors and fonts. Light and dark colors follow the setting in General.')),
            h(SettingsSection, { title: 'Color theme', description: 'Gruvbox overrides DSH’s tokens; Default keeps the shipped colors.' },
              h('div', { className: 'dshAppPresets' },
                presetOption('default', 'Default', 'DSH’s built-in colors', ['#151517', '#28282b', '#777']),
                presetOption('gruvbox', 'Gruvbox', 'Dark hard and light hard', ['#1d2021', '#665c54', '#fabd2f']))),
            h(SettingsSection, { title: 'Fonts', description: 'Families installed on this computer.' },
              h(SettingsRow, { title: 'Interface font', description: 'Menus, sidebar and conversation chrome.', control: h(FontPicker, { value: snapshot.uiFont, onChange: v => set('uiFont', v) }) }),
              h(SettingsRow, { title: 'Code font', description: 'Code blocks and monospace surfaces.', control: h(FontPicker, { value: snapshot.codeFont, onChange: v => set('codeFont', v), mono: true }) }),
              h('details', { className: 'dshAppSubFold' },
                h('summary', { className: 'dshAppSubFoldHead' }, 'Advanced font stacks'),
                h('div', { className: 'dshAppSubFoldBody' },
                  h('label', { className: 'dshAppField' }, h('span', null, 'UI stack'), h(StackInput, { value: snapshot.uiFont, placeholder: '"IBM Plex Sans", sans-serif', onCommit: v => set('uiFont', v) })),
                  h('label', { className: 'dshAppField' }, h('span', null, 'Code stack'), h(StackInput, { value: snapshot.codeFont, placeholder: '"Cascadia Code", monospace', onCommit: v => set('codeFont', v) })))),
              h(SettingsRow, { title: 'Body text size', description: '10–22 px. Terminal sizing is unaffected.', control: h(BodySizeControl, { value: bodySize, onCommit: v => set('fontSize', v), onReset: resetBodySize }) })),
            h('details', { className: 'dshAppSection dshAppFold' },
              h('summary', { className: 'dshAppSectionHead' },
                h('div', { className: 'dshAppSectionText' },
                  h('h2', { className: 'dshAppSectionTitle' }, 'Color tokens'),
                  h('p', { className: 'dshAppSectionDesc' }, preset === 'gruvbox' ? 'Overrides apply independently to light and dark schemes.' : 'Pick the Gruvbox preset to edit individual colors.')),
                h('span', { className: 'dshAppFoldHint' }, 'Expand')),
              preset === 'gruvbox' && h('div', { className: 'dshAppFoldBody' },
                h('input', { className: 'dshAppControl', value: search, placeholder: 'Search tokens…', onChange: e => setSearch(e.target.value) }),
                Object.entries(groups).map(([group, title]) => renderTokenGroup(group, title)),
                h('button', { className: 'dshAppGhost', onClick: () => { set('overridesLight', {}); set('overridesDark', {}); } }, 'Reset all token overrides'))),
            h(SettingsSection, { title: 'Sidebar', description: 'Compact layout and chat switching for the left sidebar.' },
              h(SidebarSettings)),
            h(SettingsSection, { title: 'Notifications', description: 'Alerts in this browser when a run finishes or the agent needs your answer.' },
              h(NotificationsSettings)));
        };


        /** Page stylesheet: t3-style settings rows for the Appearance page. */
        const APPEARANCE_CSS = "/* Appearance page: t3-style settings rows — heading, section cards, one row per\n   setting (title/description left, control right), hairline separators, folded\n   sections with a chevron. Host theme tokens only, no host class names. */\n.dshAppPage{display:grid;gap:18px;max-width:860px;font-size:13px;line-height:20px;color:var(--dsw-alias-label-primary)}\n.dshAppHeader{display:grid;gap:4px}\n.dshAppTitle{margin:0;font-size:22px;line-height:30px;font-weight:650;letter-spacing:-.01em}\n.dshAppIntro{margin:0;font-size:13px;color:var(--dsw-alias-label-secondary)}\n.dshAppSection{border:1px solid var(--dsw-alias-border-l2);border-radius:12px;background:var(--dsw-alias-bg-layer-1);overflow:hidden}\n.dshAppSectionHead{display:grid;gap:2px;padding:15px 18px;border-bottom:1px solid var(--dsw-alias-border-l1);background:transparent}\n.dshAppSectionText{display:grid;gap:2px;min-width:0}\n.dshAppSectionTitle{margin:0;font-size:13px;line-height:18px;font-weight:650}\n.dshAppSectionDesc{margin:0;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}\n.dshAppRows{display:grid}\n.dshAppRow{display:flex;align-items:center;gap:20px;padding:13px 18px;border-top:1px solid var(--dsw-alias-border-l1)}\n.dshAppRows > .dshAppRow:first-child,.dshAppSubFold + .dshAppRow{border-top:1px solid var(--dsw-alias-border-l1)}\n.dshAppRows > :first-child{border-top:0}\n@media (hover:hover){.dshAppRow:hover{background:var(--dsw-alias-interactive-bg-hover)}}\n.dshAppRowText{flex:1;min-width:0;display:grid;gap:1px}\n.dshAppRowTitle{font-size:13px;line-height:19px}\n.dshAppRowDesc{font-size:12px;line-height:17px;color:var(--dsw-alias-label-secondary)}\n.dshAppRowControl{flex:none;display:flex;align-items:center;gap:8px;max-width:52%}\n.dshAppControl{box-sizing:border-box;height:32px;min-width:180px;padding:0 10px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-base);color:inherit;font:inherit;font-size:13px}\n.dshAppControl:focus-visible{outline:var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:-1px}\n.dshAppGhost{box-sizing:border-box;height:32px;padding:0 10px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-layer-1);color:inherit;font:inherit;font-size:12px;cursor:pointer}\n@media (hover:hover){.dshAppGhost:hover{background:var(--dsw-alias-interactive-bg-hover)}}\n.dshAppPresets{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding:16px 18px}\n.dshAppPreset{display:grid;gap:7px;padding:10px;text-align:left;border:1px solid var(--dsw-alias-border-l2);border-radius:10px;background:transparent;color:inherit;font:inherit;cursor:pointer}\n.dshAppPreset.is-active{border-color:var(--dsw-alias-state-business-primary);box-shadow:inset 0 0 0 1px var(--dsw-alias-state-business-primary)}\n@media (hover:hover){.dshAppPreset:hover{background:var(--dsw-alias-interactive-bg-hover)}}\n.dshAppSwatches{display:flex;height:20px;border-radius:6px;overflow:hidden}\n.dshAppSwatches > i{flex:1}\n.dshAppPresetName{font-size:13px;font-weight:600}\n.dshAppPresetDesc{font-size:12px;color:var(--dsw-alias-label-secondary)}\n.dshAppSize{display:flex;align-items:center;gap:10px}\n.dshAppRange{width:170px;accent-color:var(--dsw-alias-state-business-primary)}\n.dshAppField{display:grid;gap:4px;font-size:12px;color:var(--dsw-alias-label-secondary)}\n.dshAppField > .dshAppControl{min-width:0;width:100%;background:var(--dsw-alias-bg-layer-1)}\n.dshAppSubFold{border-top:1px solid var(--dsw-alias-border-l1)}\n.dshAppSubFoldHead{padding:11px 18px;font-size:12px;color:var(--dsw-alias-label-secondary);cursor:pointer;list-style:none;display:flex;align-items:center;gap:6px}\n.dshAppSubFoldHead::before{content:'›';font-size:15px;line-height:1;transition:transform .12s ease}\n.dshAppSubFold[open] > .dshAppSubFoldHead::before{transform:rotate(90deg)}\n.dshAppSubFoldBody{display:grid;gap:10px;padding:0 18px 16px}\n.dshAppFold > .dshAppSectionHead{cursor:pointer;list-style:none;display:flex;align-items:center;gap:12px}\n.dshAppFold > .dshAppSectionHead::-webkit-details-marker{display:none}\n.dshAppFoldHint{flex:none;font-size:12px;color:var(--dsw-alias-label-secondary);display:flex;align-items:center;gap:6px}\n.dshAppFoldHint::before{content:'›';font-size:15px;line-height:1;transition:transform .12s ease}\n.dshAppFold[open] > .dshAppSectionHead{padding-bottom:11px}\n.dshAppFold[open] .dshAppFoldHint::before{transform:rotate(90deg)}\n.dshAppFoldBody{display:grid;gap:10px;padding:0 18px 18px}\n.dshAppFoldBody > .dshAppGhost{justify-self:start}\n.dshAppTokenGroup{border:1px solid var(--dsw-alias-border-l2);border-radius:9px;overflow:hidden;background:var(--dsw-alias-bg-base)}\n.dshAppTokenHead{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 11px;font-size:12px;cursor:pointer;list-style:none}\n.dshAppTokenHead::-webkit-details-marker{display:none}\n.dshAppTokenHead::before{content:'›';font-size:15px;line-height:1;color:var(--dsw-alias-label-secondary);transition:transform .12s ease}\n.dshAppTokenHead > span:first-of-type{flex:1}\n.dshAppTokenGroup[open] > .dshAppTokenHead::before{transform:rotate(90deg)}\n.dshAppTokenCount{font-size:11px;color:var(--dsw-alias-label-tertiary)}\n.dshAppTokenRows{display:grid}\n.dshAppTokenRow{display:grid;grid-template-columns:minmax(140px,1fr) 52px 52px 26px;align-items:center;gap:8px;padding:5px 11px;border-top:1px solid var(--dsw-alias-border-l1)}\n.dshAppTokenName{font-size:11px;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}\n.dshAppTokenInput{width:44px;height:24px;padding:1px;border:1px solid var(--dsw-alias-border-l2);border-radius:6px;background:transparent}\n.dshAppTokenReset{width:24px;height:24px;padding:0;border:1px solid var(--dsw-alias-border-l2);border-radius:6px;background:transparent;color:inherit;font-size:12px;cursor:pointer}\n/* The three sidebar switches reuse the row geometry above. */\n.dshSwlRow{display:flex;align-items:center;gap:20px;padding:13px 18px;border-top:1px solid var(--dsw-alias-border-l1)}\n.dshSwlRow:first-child{border-top:0}\n@media (hover:hover){.dshSwlRow:hover{background:var(--dsw-alias-interactive-bg-hover)}}\n.dshSwlRow > div:first-child{flex:1;min-width:0;display:grid;gap:1px}\n.dshSwlTitle{font-size:13px;line-height:19px}\n.dshSwlDescription{margin:0;font-size:12px;line-height:17px;color:var(--dsw-alias-label-secondary)}\n";
        ctx.effect(() => {
          const tag = document.createElement('style');
          tag.dataset.plugin = SOURCE;
          tag.dataset.pluginCss = SOURCE + '/appearance-page.css';
          tag.textContent = APPEARANCE_CSS;
          document.head.append(tag);
          return () => { tag.remove(); };
        }, 'dsh-appearance: page styles');
        applySidebar(ctx);
        ctx.effect(() => ctx.slots.inject('settings.section', () => {
          const register = () => ctx.slots.register({ name: 'settings.section', id: 'dsh-appearance-section', order: 12, label: 'Appearance' }, page);
          return typeof ctx.configForms.whileServed === 'function'
            ? ctx.configForms.whileServed(['local-appearance'], register)
            : register();
        }), 'dsh-appearance settings page');

        /**
         * Browser alerts for the two moments a user who is not watching the page
         * cares about: a Session's run going idle and an agent asking a question.
         * Both services are injected optionally so a build without them keeps the
         * rest of the plugin (theme, fonts, sidebar) working.
         * @returns a disposer for every subscription made.
         */
        const startNotifications = () => {
          const stops = [];
          const lastAlert = new Map();
          const cooled = key => {
            const at = lastAlert.get(key);
            return typeof at === 'number' && Date.now() - at < NOTIFY_COOLDOWN_MS;
          };
          const openSession = id => {
            try {
              ctx.get?.('uiWorkspace')?.openSession?.(id);
            } catch {
              /* the Session may have been archived in the meantime */
            }
          };
          /** Run `setup` once the named services exist; fall back to the plain context. */
          const watch = (services, setup) => {
            const run = scope => {
              try {
                setup(scope);
              } catch (error) {
                console.warn(`[dsh-appearance] ${services.join(', ')} notifications unavailable`, error);
              }
            };
            if (typeof ctx.inject === 'function') ctx.inject(services, run);
            else run(ctx);
          };

          /* Finished runs: the Host publishes every Session's running state on the
             list stream, also for Sessions this page is not currently showing. */
          watch(['sessions'], scope => {
            const list = scope.sessions?.list;
            if (!list || typeof list.subscribe !== 'function') return;
            const running = new Map();
            const scan = () => {
              const state = list.getSnapshot();
              if (state === null || state === undefined || state.byId === null || typeof state.byId !== 'object') return;
              for (const [id, row] of Object.entries(state.byId)) {
                if (row === null || typeof row !== 'object') continue;
                const wasRunning = running.get(id) === true;
                running.set(id, row.running === true);
                if (!wasRunning || row.running === true) continue;
                /* A subagent runs underneath its parent's row; alerting on both is noise. */
                if (row.parentId !== undefined && row.parentId !== null) continue;
                const prefs = notifyStore.get();
                if (!prefs.enabled || !prefs.finished || cooled(`run:${id}`)) continue;
                lastAlert.set(`run:${id}`, Date.now());
                showNotification({
                  title: 'DSH · run finished',
                  body: clip(sessionLabel(state, id), 160),
                  tag: `dsh-run-${id}`,
                  sessionId: id,
                  openSession,
                });
              }
              for (const id of [...running.keys()]) if (!(id in state.byId)) running.delete(id);
            };
            stops.push(list.subscribe(scan));
            /* Seed the map with the current state; only a later true -> false
               transition is an alert, so a run already in progress still counts. */
            scan();
          });

          /* Questions: the question composer publishes every live card to the
             Session pending-interaction registry, so a card appearing there is
             the request arriving. Reading that registry — instead of listening
             to the `user-questions/request` waterfall — cannot sit in front of
             the shipped answerer, and covers blocking and timed asks alike. */
          watch(['sessions', 'uiSession'], scope => {
            const registry = scope.uiSession?.pendingInteractions;
            if (!registry || typeof registry.subscribe !== 'function') return;
            /* Identity survives a card being withdrawn and revealed again (a
               higher-precedence interaction can replace it in the map), so the
               same request cannot alert twice. */
            const notified = new Set();
            const remember = identity => {
              notified.add(identity);
              if (notified.size > 100) notified.delete(notified.values().next().value);
            };
            const scan = () => {
              const snapshot = registry.getSnapshot();
              if (snapshot === null || snapshot === undefined || typeof snapshot.forEach !== 'function') return;
              for (const [sessionId, interaction] of snapshot) {
                if (interaction === null || typeof interaction !== 'object') continue;
                const identity = `${sessionId}:${interaction.key}`;
                if (notified.has(identity)) continue;
                /* A read-only review card replays a settled question; it is not a new ask. */
                if (interaction.review !== undefined) continue;
                const prefs = notifyStore.get();
                if (!prefs.enabled || !prefs.questions || cooled(`ask:${sessionId}:${interaction.key}`)) continue;
                lastAlert.set(`ask:${sessionId}:${interaction.key}`, Date.now());
                remember(identity);
                const questions = Array.isArray(interaction.questions) ? interaction.questions : [];
                const first = questions[0] ?? {};
                const label = clip(sessionLabel(scope.sessions?.list?.getSnapshot?.(), sessionId), 80);
                const text = clip(first.question || first.header || first.detail, 140);
                const count = questions.length > 1 ? `${questions.length} questions` : '';
                showNotification({
                  title: 'DSH · needs your input',
                  body: [label, count, text].filter(Boolean).join(' — '),
                  tag: `dsh-ask-${sessionId ?? 'session'}`,
                  sessionId,
                  openSession,
                });
              }
            };
            stops.push(registry.subscribe(scan));
            scan();
          });

          return () => {
            for (const stop of stops.splice(0)) {
              try {
                stop();
              } catch {
                /* already disposed */
              }
            }
          };
        };
        ctx.effect(() => startNotifications(), 'appearance: notifications');

        /**
         * Persist the sidebar's unpinned panel launchers. The shipped sidebar
         * (`createPanelPins`) keeps that list in memory, so a reload pins every
         * launcher back; the `sidebar` registration's injected props expose the
         * very store the sidebar itself reads, which is what makes the mirror
         * exact instead of a second, parallel preference.
         * @returns a disposer for the slot subscription.
         */
        const startPanelPins = () => {
          const stops = [];
          const bound = new WeakSet();
          const restored = new WeakSet();
          const bind = () => {
            let entry;
            try {
              entry = ctx.slots?.entriesOfSlot?.('sidebar')?.find(candidate => typeof candidate.inject === 'function');
            } catch {
              return;
            }
            if (entry === undefined) return;
            let props;
            try {
              props = entry.inject();
            } catch {
              return;
            }
            const pins = props?.hooks?.entryPins;
            const setPinned = props?.setPinned;
            if (!pins || typeof pins.subscribe !== 'function' || typeof pins.getSnapshot !== 'function' || typeof setPinned !== 'function') return;
            if (!bound.has(pins)) {
              bound.add(pins);
              try {
                stops.push(pins.subscribe(() => writeUnpinnedPanels(pins.getSnapshot())));
              } catch {
                /* the store refused a listener */
              }
            }
            if (!restored.has(pins)) {
              restored.add(pins);
              for (const id of readUnpinnedPanels()) {
                try {
                  setPinned(id, false);
                } catch {
                  /* a panel id the store rejected */
                }
              }
            }
          };
          try {
            bind();
          } catch {
            /* the sidebar is not registered yet */
          }
          try {
            stops.push(ctx.slots.subscribe('sidebar', bind));
          } catch {
            /* without the subscription the initial pass still applies */
          }
          return () => {
            for (const stop of stops.splice(0)) {
              try {
                stop();
              } catch {
                /* already disposed */
              }
            }
          };
        };
        ctx.effect(() => startPanelPins(), 'appearance: sidebar panel pins');
      },
    };
  },
});
