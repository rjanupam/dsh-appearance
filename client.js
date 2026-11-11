/**
 * Gruvbox Dark Hard — Client half.
 *
 * The palette is an alias-layer token override registered with the
 * `dsh-client-ui-theme` client service (`ctx.theme.overrideTokens`). The tokens
 * are applied as CSS custom properties on `document.body` by ui-layout's theme
 * presenter, so this plugin needs no DOM work of its own.
 *
 * Why overrides instead of a registered theme id: in DSH 0.2.2 third-party theme
 * ids are an in-process extension — the Appearance row only offers light / dark /
 * system, and a preference that is not one of those is not persisted. An override
 * layer is stable across settings changes and restarts, and supplies one value per
 * color scheme so light / dark / system all resolve to gruvbox colors.
 *
 * Every token name below exists in the current `--dsw-*` token sheet; the palette
 * is derived from gruvbox dark hard (matched to the Kitty theme) and a matching
 * gruvbox light hard variant.
 */

window.__ModuleLoader__.load({
  id: '@local/dsh-theme-gruvbox',
  factory() {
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

    /**
     * Text selection is the one piece of chrome DSH does not expose as a token:
     * no stylesheet in the client declares `::selection`, so it keeps the
     * browser default (system blue). Color it from the palette and follow the
     * `data-ds-dark-theme` attribute ui-layout sets on the body.
     */
    const PLUGIN_CSS = `
body {
  --dsh-font-family-text: "IBM Plex Sans" !important;
}
::selection {
  background-color: ${light.bg2};
  color: ${light.fg0};
}
body[data-ds-dark-theme] ::selection {
  background-color: ${dark.bg3};
  color: ${dark.fg1};
}
`;

    return {
      inject: ['theme'],
      apply(ctx) {
        ctx.effect(
          () => ctx.theme.overrideTokens('@local/dsh-theme-gruvbox', tokens),
          'dsh-theme-gruvbox: gruvbox palette',
        );

        ctx.effect(() => {
          const tag = document.createElement('style');
          tag.dataset.plugin = '@local/dsh-theme-gruvbox';
          tag.dataset.pluginCss = '@local/dsh-theme-gruvbox/theme.css';
          tag.textContent = PLUGIN_CSS;
          document.head.append(tag);
          return () => {
            tag.remove();
          };
        }, 'dsh-theme-gruvbox: text font and selection colors');
      },
    };
  },
});
