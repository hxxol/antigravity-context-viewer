'use strict';

/**
 * Idempotent patcher for enlarging the Antigravity top toolbar row and plugin metrics
 * without altering popup panel font sizes or host drag/WCO test contracts.
 */

const fs = require('node:fs');
const path = require('node:path');
const { buildRenderer } = require('./build-renderer');

const ROOT_DIR = path.resolve(__dirname, '..');
const STYLES_PATH = path.join(ROOT_DIR, 'src', 'renderer', 'styles.css');
const MAIN_PATH = path.join(ROOT_DIR, 'src', 'renderer', 'main.js');

const STYLES_PATCHES = [
  {
    name: ':host height and gap',
    find: [
      '      display: inline-flex;',
      '      align-items: center;',
      '      gap: 2px;',
      '      height: 28px;',
      '      flex-shrink: 0;'
    ].join('\n'),
    replace: [
      '      display: inline-flex;',
      '      align-items: center;',
      '      gap: 4px;',
      '      height: 36px;',
      '      flex-shrink: 0;'
    ].join('\n')
  },
  {
    name: '.ag-unit size and font',
    find: [
      '    /* Basic Unit: 原生工具栏级别精密小单元（热区 28px 不变，内部 ::before 收敛选中高亮底块） */',
      '    .ag-unit {',
      '      display: inline-flex;',
      '      align-items: center;',
      '      justify-content: center;',
      '      height: 28px;',
      '      padding: 0 7px;',
      '      border-radius: 8px;',
      '      border: 1px solid transparent;',
      '      background: transparent;',
      '      color: var(--ag-toolbar-fg);',
      '      white-space: nowrap;',
      '      font-variant-numeric: tabular-nums;',
      '      font-size: 12px;',
      '      font-weight: 500;',
      '      letter-spacing: -0.01em;',
      '      gap: 4px;'
    ].join('\n'),
    replace: [
      '    /* Basic Unit: 原生工具栏级别精密小单元（热区 36px，内部 ::before 收敛选中高亮底块） */',
      '    .ag-unit {',
      '      display: inline-flex;',
      '      align-items: center;',
      '      justify-content: center;',
      '      height: 36px;',
      '      padding: 0 9px;',
      '      border-radius: 8px;',
      '      border: 1px solid transparent;',
      '      background: transparent;',
      '      color: var(--ag-toolbar-fg);',
      '      white-space: nowrap;',
      '      font-variant-numeric: tabular-nums;',
      '      font-size: 14px;',
      '      font-weight: 500;',
      '      letter-spacing: -0.01em;',
      '      gap: 5px;'
    ].join('\n')
  },
  {
    name: '#badge.ag-unit-ring and .ring-svg',
    find: [
      '    /* 单元 1: 上下文小圆环按钮（按内容自适应，圆环+百分比共存；圆形窄态进一步内收底块） */',
      '    #badge.ag-unit-ring {',
      '      width: auto !important;',
      '      min-width: 28px;',
      '      height: 28px;',
      '      padding: 0 6px 0 4px;',
      '      gap: 3px;',
      '      display: inline-flex;',
      '      align-items: center;',
      '      justify-content: center;',
      '      transition: width 180ms ease, min-width 180ms ease, height 180ms ease, padding 180ms ease, gap 180ms ease, border-radius 180ms ease, color 180ms ease, opacity 180ms ease;',
      '    }',
      '',
      '    :host([data-layout="ring-only"]) #badge.ag-unit-ring {',
      '      width: 28px !important;',
      '      min-width: 28px !important;',
      '      padding: 0 !important;',
      '      gap: 0 !important;',
      '    }',
      '',
      '    :host([data-layout="ring-only"]) #badge.ag-unit-ring::before,',
      '    :host([data-dock="aux"]) #badge.ag-unit-ring::before,',
      '    #badge-overflow::before,',
      '    #badge-dock-wake::before {',
      '      inset: 3px;',
      '      border-radius: 999px;',
      '    }',
      '',
      '    .ring-svg {',
      '      width: 18px;',
      '      height: 18px;',
      '      display: block;',
      '      flex-shrink: 0;',
      '      overflow: visible;',
      '    }'
    ].join('\n'),
    replace: [
      '    /* 单元 1: 上下文小圆环按钮（按内容自适应，圆环+百分比共存；圆形窄态进一步内收底块） */',
      '    #badge.ag-unit-ring {',
      '      width: auto !important;',
      '      min-width: 36px;',
      '      height: 36px;',
      '      padding: 0 8px 0 6px;',
      '      gap: 4.5px;',
      '      display: inline-flex;',
      '      align-items: center;',
      '      justify-content: center;',
      '      transition: width 180ms ease, min-width 180ms ease, height 180ms ease, padding 180ms ease, gap 180ms ease, border-radius 180ms ease, color 180ms ease, opacity 180ms ease;',
      '    }',
      '',
      '    :host([data-layout="ring-only"]) #badge.ag-unit-ring {',
      '      width: 36px !important;',
      '      min-width: 36px !important;',
      '      padding: 0 !important;',
      '      gap: 0 !important;',
      '    }',
      '',
      '    :host([data-layout="ring-only"]) #badge.ag-unit-ring::before,',
      '    :host([data-dock="aux"]) #badge.ag-unit-ring::before,',
      '    #badge-overflow::before,',
      '    #badge-dock-wake::before {',
      '      inset: 3px;',
      '      border-radius: 999px;',
      '    }',
      '',
      '    .ring-svg {',
      '      width: 21px;',
      '      height: 21px;',
      '      display: block;',
      '      flex-shrink: 0;',
      '      overflow: visible;',
      '    }'
    ].join('\n')
  },
  {
    name: '#badge-quota.ag-unit-quota and .quota-ring-svg',
    find: [
      '    /* 单元 1B: 模型额度圆环入口 */',
      '    #badge-quota.ag-unit-quota {',
      '      width: auto;',
      '      min-width: 28px;',
      '      height: 28px;',
      '      padding: 0 5px 0 4px;',
      '      gap: 3px;',
      '      display: inline-flex;',
      '      align-items: center;',
      '      justify-content: center;',
      '      color: var(--ag-toolbar-fg);',
      '    }',
      '',
      '    .quota-ring-svg {',
      '      width: 18px;',
      '      height: 18px;',
      '      display: block;',
      '      flex-shrink: 0;',
      '      overflow: visible;',
      '    }'
    ].join('\n'),
    replace: [
      '    /* 单元 1B: 模型额度圆环入口 */',
      '    #badge-quota.ag-unit-quota {',
      '      width: auto;',
      '      min-width: 36px;',
      '      height: 36px;',
      '      padding: 0 8px 0 6px;',
      '      gap: 5px;',
      '      display: inline-flex;',
      '      align-items: center;',
      '      justify-content: center;',
      '      color: var(--ag-toolbar-fg);',
      '    }',
      '',
      '    .quota-ring-svg {',
      '      width: 21px;',
      '      height: 21px;',
      '      display: block;',
      '      flex-shrink: 0;',
      '      overflow: visible;',
      '    }'
    ].join('\n')
  },
  {
    name: '.quota-badge-val font-size',
    find: [
      '    .quota-badge-val {',
      '      font-size: 11.5px;',
      '      font-weight: 600;'
    ].join('\n'),
    replace: [
      '    .quota-badge-val {',
      '      font-size: 14px;',
      '      font-weight: 600;'
    ].join('\n')
  },
  {
    name: '.quota-badge-tag font-size',
    find: [
      '    .quota-badge-tag {',
      '      font-size: 8.5px;',
      '      font-weight: 700;'
    ].join('\n'),
    replace: [
      '    .quota-badge-tag {',
      '      font-size: 10px;',
      '      font-weight: 700;'
    ].join('\n')
  },
  {
    name: '.quota-badge-dual and .quota-dual-line',
    find: [
      '    .quota-badge-dual {',
      '      display: inline-flex;',
      '      flex-direction: column;',
      '      justify-content: center;',
      '      align-items: flex-start;',
      '      gap: 1px;',
      '      line-height: 1;',
      '      font-variant-numeric: tabular-nums;',
      '    }',
      '',
      '    .quota-badge-dual[hidden] {',
      '      display: none !important;',
      '    }',
      '',
      '    .quota-dual-line {',
      '      font-size: 9px;',
      '      font-weight: 600;',
      '      line-height: 1.05;',
      '      white-space: nowrap;',
      '      color: var(--ag-text-primary);',
      '    }'
    ].join('\n'),
    replace: [
      '    .quota-badge-dual {',
      '      display: inline-flex;',
      '      flex-direction: column;',
      '      justify-content: center;',
      '      align-items: flex-start;',
      '      gap: 2px;',
      '      line-height: 1;',
      '      font-variant-numeric: tabular-nums;',
      '    }',
      '',
      '    .quota-badge-dual[hidden] {',
      '      display: none !important;',
      '    }',
      '',
      '    .quota-dual-line {',
      '      font-size: 11px;',
      '      font-weight: 600;',
      '      line-height: 1.12;',
      '      white-space: nowrap;',
      '      color: var(--ag-text-primary);',
      '    }'
    ].join('\n')
  },
  {
    name: '#badge-speed and hourglass svg',
    find: [
      '    /* 单元 2: 输出速度 */',
      '    #badge-speed {',
      '      color: var(--ag-custom-speed, var(--ag-speed-default));',
      '      min-width: 54px;',
      '      justify-content: flex-start;',
      '    }',
      '',
      '    #badge-speed[data-speed-phase="waiting"] {',
      '      min-width: 28px;',
      '      justify-content: center;',
      '      padding: 0 5px;',
      '    }',
      '',
      '    #badge-speed[data-speed-phase="waiting"] #badge-speed-icon,',
      '    #badge-speed[data-speed-phase="waiting"] #speed-amount {',
      '      display: none !important;',
      '    }',
      '',
      '    .speed-wait-svg {',
      '      width: 14px;',
      '      height: 14px;',
      '      display: inline-flex;',
      '      align-items: center;',
      '      justify-content: center;',
      '      flex-shrink: 0;',
      '    }',
      '',
      '    .speed-wait-svg[hidden] {',
      '      display: none !important;',
      '    }',
      '',
      '    .ag-hourglass-svg {',
      '      display: block;',
      '      width: 14px;',
      '      height: 14px;'
    ].join('\n'),
    replace: [
      '    /* 单元 2: 输出速度 */',
      '    #badge-speed {',
      '      color: var(--ag-custom-speed, var(--ag-speed-default));',
      '      min-width: 64px;',
      '      justify-content: flex-start;',
      '    }',
      '',
      '    #badge-speed[data-speed-phase="waiting"] {',
      '      min-width: 36px;',
      '      justify-content: center;',
      '      padding: 0 5px;',
      '    }',
      '',
      '    #badge-speed[data-speed-phase="waiting"] #badge-speed-icon,',
      '    #badge-speed[data-speed-phase="waiting"] #speed-amount {',
      '      display: none !important;',
      '    }',
      '',
      '    .speed-wait-svg {',
      '      width: 16px;',
      '      height: 16px;',
      '      display: inline-flex;',
      '      align-items: center;',
      '      justify-content: center;',
      '      flex-shrink: 0;',
      '    }',
      '',
      '    .speed-wait-svg[hidden] {',
      '      display: none !important;',
      '    }',
      '',
      '    .ag-hourglass-svg {',
      '      display: block;',
      '      width: 16px;',
      '      height: 16px;'
    ].join('\n')
  },
  {
    name: 'speed, tokens, and context percentage metrics',
    find: [
      '    .speed-icon {',
      '      width: 13px;',
      '      height: 13px;',
      '      display: inline-flex;',
      '      align-items: center;',
      '      justify-content: center;',
      '      flex-shrink: 0;',
      '      opacity: 0.88;',
      '      font-size: 11.5px;',
      '      line-height: 1;',
      '    }',
      '',
      '    #speed-amount {',
      '      font-variant-numeric: tabular-nums;',
      '      display: inline-block;',
      '      min-width: 32px;',
      '      text-align: left;',
      '      color: inherit;',
      '    }',
      '',
      '    /* 单元 3: 累计 Token 用量 */',
      '    #badge-tokens {',
      '      color: var(--ag-custom-token-total, var(--ag-token-total-default));',
      '      min-width: 68px;',
      '      justify-content: flex-start;',
      '    }',
      '',
      '    #badge-tokens:hover,',
      '    #badge-tokens:focus-visible,',
      '    #badge-tokens[aria-expanded="true"] {',
      '      color: var(--ag-custom-token-total, var(--ag-toolbar-fg-hover));',
      '    }',
      '',
      '    .token-fire-dot {',
      '      width: 13px;',
      '      height: 13px;',
      '      display: inline-flex;',
      '      align-items: center;',
      '      justify-content: center;',
      '      color: var(--ag-custom-token-accent, var(--ag-token-accent-default));',
      '      flex-shrink: 0;',
      '      opacity: 0.95;',
      '    }',
      '',
      '    .badge-pct-val {',
      '      font-size: 11.5px;',
      '      font-weight: 600;',
      '      font-variant-numeric: tabular-nums;',
      '      color: var(--ag-custom-context-text, var(--ag-context-text-default));',
      '      padding-left: 2px;',
      '      max-width: 80px;',
      '      overflow: hidden;',
      '      white-space: nowrap;',
      '      transition: max-width 180ms ease, opacity 140ms ease, padding 180ms ease, margin 180ms ease;',
      '    }',
      '',
      '    .badge-scope-tag {',
      '      font-size: 9px;'
    ].join('\n'),
    replace: [
      '    .speed-icon {',
      '      width: 15px;',
      '      height: 15px;',
      '      display: inline-flex;',
      '      align-items: center;',
      '      justify-content: center;',
      '      flex-shrink: 0;',
      '      opacity: 0.88;',
      '      font-size: 13.5px;',
      '      line-height: 1;',
      '    }',
      '',
      '    #speed-amount {',
      '      font-variant-numeric: tabular-nums;',
      '      display: inline-block;',
      '      min-width: 32px;',
      '      text-align: left;',
      '      color: inherit;',
      '    }',
      '',
      '    /* 单元 3: 累计 Token 用量 */',
      '    #badge-tokens {',
      '      color: var(--ag-custom-token-total, var(--ag-token-total-default));',
      '      min-width: 78px;',
      '      justify-content: flex-start;',
      '    }',
      '',
      '    #badge-tokens:hover,',
      '    #badge-tokens:focus-visible,',
      '    #badge-tokens[aria-expanded="true"] {',
      '      color: var(--ag-custom-token-total, var(--ag-toolbar-fg-hover));',
      '    }',
      '',
      '    .token-fire-dot {',
      '      width: 15px;',
      '      height: 15px;',
      '      display: inline-flex;',
      '      align-items: center;',
      '      justify-content: center;',
      '      color: var(--ag-custom-token-accent, var(--ag-token-accent-default));',
      '      flex-shrink: 0;',
      '      opacity: 0.95;',
      '    }',
      '',
      '    .token-fire-dot svg {',
      '      width: 15px;',
      '      height: 15px;',
      '    }',
      '',
      '    .badge-pct-val {',
      '      font-size: 14px;',
      '      font-weight: 600;',
      '      font-variant-numeric: tabular-nums;',
      '      color: var(--ag-custom-context-text, var(--ag-context-text-default));',
      '      padding-left: 2px;',
      '      max-width: 80px;',
      '      overflow: hidden;',
      '      white-space: nowrap;',
      '      transition: max-width 180ms ease, opacity 140ms ease, padding 180ms ease, margin 180ms ease;',
      '    }',
      '',
      '    .badge-scope-tag {',
      '      font-size: 10.5px;'
    ].join('\n')
  },
  {
    name: '#badge-cli size',
    find: [
      '    /* 单元 4: 一键启动 CLI 按钮 */',
      '    #badge-cli {',
      '      color: var(--ag-toolbar-fg);',
      '      min-width: 44px;',
      '      padding: 0 6px;',
      '      gap: 3px;'
    ].join('\n'),
    replace: [
      '    /* 单元 4: 一键启动 CLI 按钮 */',
      '    #badge-cli {',
      '      color: var(--ag-toolbar-fg);',
      '      min-width: 52px;',
      '      padding: 0 8px;',
      '      gap: 4px;'
    ].join('\n')
  },
  {
    name: '.cli-icon font-size',
    find: [
      '    .cli-icon {',
      '      font-family: ui-monospace, SFMono-Regular, Consolas, monospace;',
      '      font-size: 10.5px;'
    ].join('\n'),
    replace: [
      '    .cli-icon {',
      '      font-family: ui-monospace, SFMono-Regular, Consolas, monospace;',
      '      font-size: 12.5px;'
    ].join('\n')
  },
  {
    name: '#cli-launch-toast offset',
    find: [
      '    /* 瞬态操作提示浮层（不阻挡高频点击，1500ms 内平滑自动退场） */',
      '    #cli-launch-toast {',
      '      position: fixed;',
      '      top: 44px;'
    ].join('\n'),
    replace: [
      '    /* 瞬态操作提示浮层（不阻挡高频点击，1500ms 内平滑自动退场） */',
      '    #cli-launch-toast {',
      '      position: fixed;',
      '      top: 50px;'
    ].join('\n')
  },
  {
    name: '#badge-overflow and compact layout',
    find: [
      '    /* 单元 5: 窄屏溢出菜单入口 */',
      '    #badge-overflow {',
      '      width: 28px;',
      '      height: 28px;',
      '      padding: 0;',
      '      display: none;',
      '    }',
      '',
      '    .overflow-icon {',
      '      width: 16px;',
      '      height: 16px;',
      '      display: block;',
      '    }',
      '',
      '    /* 渐进式宽度收缩四阶段: wide -> compact -> minimal -> ring-only */',
      '    :host([data-layout="compact"]) {',
      '      gap: 1px;',
      '    }',
      '',
      '    :host([data-layout="compact"]) #badge-speed,',
      '    :host([data-layout="compact"]) #badge-tokens,',
      '    :host([data-layout="compact"]) #badge-cli {',
      '      padding: 0 5px;',
      '      font-size: 11.5px;',
      '      gap: 3px;',
      '    }'
    ].join('\n'),
    replace: [
      '    /* 单元 5: 窄屏溢出菜单入口 */',
      '    #badge-overflow {',
      '      width: 36px;',
      '      height: 36px;',
      '      padding: 0;',
      '      display: none;',
      '    }',
      '',
      '    .overflow-icon {',
      '      width: 18px;',
      '      height: 18px;',
      '      display: block;',
      '    }',
      '',
      '    /* 渐进式宽度收缩四阶段: wide -> compact -> minimal -> ring-only */',
      '    :host([data-layout="compact"]) {',
      '      gap: 1px;',
      '    }',
      '',
      '    :host([data-layout="compact"]) #badge-speed,',
      '    :host([data-layout="compact"]) #badge-tokens,',
      '    :host([data-layout="compact"]) #badge-cli {',
      '      padding: 0 6px;',
      '      font-size: 13px;',
      '      gap: 3.5px;',
      '    }'
    ].join('\n')
  }
];

const MAIN_PATCHES = [
  {
    name: '#ag-topbar-host-fix 46px min-height',
    find: [
      "          titlebarWcoPad > 0 ? [",
      "            useScopedWcoSelector",
      "              ? '[class*=\"@container/titlebar\"][data-ag-wco-rightmost=\"true\"] {'",
      "              : '[class*=\"@container/titlebar\"] {',",
      "            `  padding-right: ${titlebarWcoPad}px !important;`,",
      "            '}'",
      "          ].join('\\n') : '',",
      "          enableTitlebarDrag ? ["
    ].join('\n'),
    replace: [
      "          titlebarWcoPad > 0 ? [",
      "            useScopedWcoSelector",
      "              ? '[class*=\"@container/titlebar\"][data-ag-wco-rightmost=\"true\"] {'",
      "              : '[class*=\"@container/titlebar\"] {',",
      "            `  padding-right: ${titlebarWcoPad}px !important;`,",
      "            '}'",
      "          ].join('\\n') : '',",
      "          !isStandaloneWeb ? [",
      "            '[class*=\"@container/titlebar\"]:not([hidden]) {',",
      "            '  min-height: 46px !important;',",
      "            '  height: auto !important;',",
      "            '  padding-top: 4px !important;',",
      "            '  padding-bottom: 4px !important;',",
      "            '}',",
      "            'div[role=\"navigation\"][aria-label] > div.shrink-0:first-child,',",
      "            '[data-aux-pane-focus-scope=\"true\"] > div[data-active-tab-id],',",
      "            'div.absolute.right-0:has([data-testid=\"toggle-aux-sidebar\"]) {',",
      "            '  min-height: 46px !important;',",
      "            '}'",
      "          ].join('\\n') : '',",
      "          enableTitlebarDrag ? ["
    ].join('\n')
  }
];

function applyPatchList(filePath, patches, label) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const eol = raw.includes('\r\n') ? '\r\n' : '\n';
  let content = raw.replace(/\r\n/g, '\n');
  let changed = 0;

  for (const patch of patches) {
    if (content.includes(patch.replace)) {
      continue;
    }
    if (!content.includes(patch.find)) {
      throw new Error(`[apply-custom-topbar] Anchor not found in ${label}: ${patch.name}`);
    }
    content = content.replace(patch.find, patch.replace);
    changed++;
  }

  if (changed > 0) {
    const out = eol === '\r\n' ? content.replace(/\n/g, '\r\n') : content;
    fs.writeFileSync(filePath, out, 'utf8');
  }
  return changed;
}

function main() {
  const stylesChanged = applyPatchList(STYLES_PATH, STYLES_PATCHES, 'src/renderer/styles.css');
  const mainChanged = applyPatchList(MAIN_PATH, MAIN_PATCHES, 'src/renderer/main.js');
  console.log(`[apply-custom-topbar] styles.css: ${stylesChanged} applied, main.js: ${mainChanged} applied`);
  buildRenderer({ rootDir: ROOT_DIR });
}

if (require.main === module) {
  main();
}

module.exports = { main, applyPatchList, STYLES_PATCHES, MAIN_PATCHES };
