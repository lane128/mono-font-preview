(() => {
  const CATALOG = window.FONT_CATALOG;
  const SITE_THEMES = window.SITE_THEMES || {};
  const IDE_THEMES = window.IDE_THEMES || {};
  const TERM_THEME_KEYS = Object.keys(IDE_THEMES);
  const IDE_LANGUAGES = window.IDE_LANGUAGES || [];
  const BASELINE = CATALOG.find((x) => x.baseline);
  const SEL_KEY = "mono_gallery_selected_v1";

  const I18N = {
    zh: {
      skipToPrompt: "跳至主工作区",
      promptPlaceholder: "输入 /font · /compare · /config · /theme · /brew …",
      localBadge: "本机已装",
      webBadge: "WebFont",
      fallbackBadge: "本机未装",
      baselineBadge: "基准字体",
      loading: "测量中…",
      aligned: (px) => `Δ ${px}px 锁齐`,
      drift: (px) => `Δ +${px}px 偏移`,
      pickAdd: "收藏",
      pickOn: "已收藏",
      navSaved: "已收藏",
      savedTitle: "已收藏字体",
      savedEmpty: "暂未收藏字体。点击右侧「收藏」按钮、在 /font 中按 Space 或输入 /pick 添加。",
      copyBrew: "复制 brew",
      copied: "已复制",
      splitOpen: "分屏对比",
      splitClose: "退出分屏",
      scratchHint: "自定义实时缓冲（编辑下方文本，终端实时渲染并测算 2:1 对齐）：",
      presetCjkBack: "回到 2:1 标本",
      pickerTitleA: "选择字体 (01 屏)",
      pickerTitleB: "选择对比字体 (02 屏)",
      pickerHint: "↑↓ 实时预览 · Enter 确认 · Space 收藏 · Esc 关闭",
      tabAll: "全部",
      tabIndep: "独立 0.5",
      tabIosevka: "Iosevka",
      tabClassic: "经典对照",
      tabLocal: "本机已装",
      tabPicked: "★ 已选",
      cmpBtn: "对比",
      cfgTitle: "终端配置 (/config)",
      cfgHint: "↑↓ 选择 · ←→ / Enter 调整 · Esc 关闭",
      cfgSiteMode: "网页模式 Mode",
      cfgTheme: "终端/IDE 配色",
      cfgGrid: "终端网格 Grid",
      cfgCjk: "中文回退 CJK",
      cfgSize: "字号 Size",
      cfgLh: "行高 Leading",
      cfgLig: "代码连字 calt",
      cfgPlumb: "2:1 铅垂线",
      cfgSplit: "Tmux 分屏对照",
      cfgLang: "界面语言 Lang",
      presetTitle: "切换展示标本 (/preset)",
      presetHint: "↑↓ 实时预览 · Enter 确认 · Esc 关闭",
      presetCjkDesc: "中英 2:1 框线表格 + 代码连字综合实测",
      presetDiffDesc: "Iosevka SS01-SS18 差异字形、斜体与精简框线",
      presetCodeDesc: "终端测试输出、Python 函数与 Git Diff 语法高亮",
      presetGlyphsDesc: "0O 1lI 5S 2Z 8B g9q 易混字符与粗斜体辨识",
      presetCustomDesc: "自定义文本实时编辑缓冲区",
      shortlistTitle: "已选清单与 Homebrew 导出 (/shortlist)",
      shortlistEmpty: "清单为空。点击右侧「☆ 收藏」、在 /font 中按 Space，或输入 /pick 收集当前字体。",
      copyBrewBtn: "复制一行 brew",
      copyListBtn: "复制完整清单",
      clearBtn: "清空清单",
      closeBtn: "关闭 (Esc)",
      copiedBrew: "已复制 brew 命令",
      copiedList: "已复制完整清单",
      clearedNotice: "已清空已选清单",
      undo: "撤销",
      exportHeader: (n, cjk) => `已选中 ${n} 款字体（中文回退：${cjk}）：`,
      exportLocal: "本机已装",
      exportInstall: "需安装",
      ideExplorerHead: "语言文件 (10)",
      backToTerminal: "← 切回 Terminal",
      ideLigOn: "连字 ON",
      ideLigOff: "连字 OFF",
      siteModeDay: "日间",
      siteModeNight: "夜间",
      pageTitle: "Font Preview · 终端与 IDE 等宽字体 2:1 实测台",
      guideTermTheme: "配色方案",
      guideCjkFallback: "中文回退",
      guideRenderMode: "终端渲染",
      renderGridOpt: "终端网格 (Cell-Grid)",
      renderRawOpt: "真实字宽 (2:1 实测)",
      cellGridBadge: "终端网格 2:1",
      optDarkGroup: "深色配色 (Dark)",
      optLightGroup: "浅色配色 (Light)",
      guideCmdTitle: "终端使用方式",
      gCmdFont: "打开 46 款字体选择器（↑↓ 实时预览）",
      gCmdCompare: "开启 Tmux 双栏分屏（如 /compare jetbrains）",
      gCmdConfig: "调节字号、行高、中文回退与连字",
      gCmdPreset: "切换 2:1 表格 / SS 字形 / 代码 / 自定义",
      gCmdTheme: "切换终端与 IDE 配色（如 /theme dracula）",
      gCmdBrew: "生成并复制 Homebrew 安装命令",
      gCmdHelp: "在终端内打印完整命令表",
      guideInfoTitle: "对齐说明与快捷键",
      guideEnv: (cjkName, size, lh, localCnt, total) => `回退: ${cjkName} · ${size}px / ${lh} · 本机已装 ${localCnt}/${total}`,
      wsTip: "macOS 下 PingFang SC 略宽 (~1.005em)，推荐使用系统内置 Hiragino Sans GB 或 Sarasa Term SC 达到 ≤0.05px 零漂移。",
      wsKeys: "/ 唤起命令 · Tab 补全 · ↑↓ 历史 · ⌘K 选字 · ⌘B 分屏 · ⌘1/⌘2 切页",
      slashDocs: {
        "/font": "打开 46 款字体交互选择器（↑↓ 实时换字，Space 收藏）",
        "/compare": "开启 Tmux 双栏分屏（如 /compare jetbrains 或 /compare off）",
        "/config": "打开终端内交互配置面板（日夜模式、终端配色、字号、行高、连字）",
        "/preset": "切换标本内容（cjk · diff · code · glyphs · custom）",
        "/ide": "切换到多语言 IDE 代码预览（如 /ide rust 或 /ide python）",
        "/theme": "切换终端/IDE 配色（如 /theme dracula · nord · tokyo-night）或网页日/夜（/theme day | night）",
        "/grid": "切换原生终端网格渲染 / 真实字宽实测（on | off）",
        "/lang": "切换简体中文 / English",
        "/pick": "收藏或取消收藏当前字体（或 /pick <字体名>）",
        "/shortlist": "在终端内查看已选清单并导出 Homebrew 命令",
        "/brew": "直接生成并复制合并后的 brew install --cask 命令",
        "/list": "在终端输出字体速查表（支持 indep | iosevka | classic | local）",
        "/measure": "运行实时 DOM 2:1 对齐像素偏移报告",
        "/swap": "互换 Tmux 分屏左右字体",
        "/clear": "清空命令输出日志",
        "/help": "打印完整命令与快捷键表"
      }
    },
    en: {
      skipToPrompt: "Skip to workspace",
      promptPlaceholder: "Type /font · /compare · /config · /theme · /brew …",
      localBadge: "Installed",
      webBadge: "Webfont",
      fallbackBadge: "Not installed",
      baselineBadge: "Baseline",
      loading: "Measuring…",
      aligned: (px) => `Δ ${px}px lock`,
      drift: (px) => `Δ +${px}px drift`,
      pickAdd: "Save",
      pickOn: "Saved",
      navSaved: "Saved",
      savedTitle: "Saved Fonts",
      savedEmpty: "No saved fonts yet. Click Save in the right panel, press Space in /font, or run /pick.",
      copyBrew: "Copy brew",
      copied: "Copied",
      splitOpen: "Split",
      splitClose: "Exit split",
      scratchHint: "Live scratch buffer (edit below to test 2:1 alignment in real time):",
      presetCjkBack: "Back to 2:1 grid",
      pickerTitleA: "Select font (Pane 01)",
      pickerTitleB: "Select compare font (Pane 02)",
      pickerHint: "↑↓ live preview · Enter select · Space star · Esc close",
      tabAll: "All",
      tabIndep: "Indep 0.5",
      tabIosevka: "Iosevka",
      tabClassic: "Classic",
      tabLocal: "Installed",
      tabPicked: "★ Picked",
      cmpBtn: "Split",
      cfgTitle: "Terminal Configuration (/config)",
      cfgHint: "↑↓ select · ←→ / Enter adjust · Esc close",
      cfgSiteMode: "Page Mode",
      cfgTheme: "Terminal / IDE Theme",
      cfgGrid: "Cell-Grid mode",
      cfgCjk: "CJK fallback",
      cfgSize: "Font size",
      cfgLh: "Line height",
      cfgLig: "Ligatures (calt)",
      cfgPlumb: "2:1 plumb line",
      cfgSplit: "Tmux split",
      cfgLang: "Language",
      presetTitle: "Switch Specimen (/preset)",
      presetHint: "↑↓ live preview · Enter select · Esc close",
      presetCjkDesc: "2:1 CJK/Latin box-drawing table + code ligature check",
      presetDiffDesc: "Iosevka SS01-SS18 distinct glyphs, italic & compact grid",
      presetCodeDesc: "Shell test output, Python function & git diff highlighting",
      presetGlyphsDesc: "Ambiguous characters (0O 1lI 5S 2Z 8B g9q), bold & italic",
      presetCustomDesc: "Editable live custom text scratchpad",
      shortlistTitle: "Shortlist & Homebrew Export (/shortlist)",
      shortlistEmpty: "Your shortlist is empty. Click ☆ Pick, press Space inside /font, or run /pick.",
      copyBrewBtn: "Copy brew command",
      copyListBtn: "Copy full list",
      clearBtn: "Clear",
      closeBtn: "Close (Esc)",
      copiedBrew: "Copied brew command",
      copiedList: "Copied full list",
      clearedNotice: "Shortlist cleared",
      undo: "Undo",
      exportHeader: (n, cjk) => `Selected ${n} monospace font(s) (CJK fallback: ${cjk}):`,
      exportLocal: "installed",
      exportInstall: "install",
      ideExplorerHead: "Languages (10)",
      backToTerminal: "← Back to Terminal",
      ideLigOn: "Lig ON",
      ideLigOff: "Lig OFF",
      siteModeDay: "Day",
      siteModeNight: "Night",
      pageTitle: "Font Preview · Terminal & IDE Monospace 2:1 Workbench",
      guideTermTheme: "Color scheme",
      guideCjkFallback: "CJK fallback",
      guideRenderMode: "Render mode",
      renderGridOpt: "Terminal Grid (Cell-Grid)",
      renderRawOpt: "True Advance (2:1 Test)",
      cellGridBadge: "Cell-Grid 2:1",
      optDarkGroup: "Dark Themes",
      optLightGroup: "Light Themes",
      guideCmdTitle: "Terminal commands",
      gCmdFont: "Interactive 46-font picker (↑↓ live preview)",
      gCmdCompare: "Tmux split comparison (e.g. /compare jetbrains)",
      gCmdConfig: "Adjust size, leading, CJK fallback & ligatures",
      gCmdPreset: "Switch 2:1 grid / SS diff / code / custom",
      gCmdTheme: "Switch Terminal & IDE colors (e.g. /theme dracula)",
      gCmdBrew: "Generate & copy Homebrew cask command",
      gCmdHelp: "Print full command reference in terminal",
      guideInfoTitle: "Alignment & shortcuts",
      guideEnv: (cjkName, size, lh, localCnt, total) => `CJK: ${cjkName} · ${size}px / ${lh} · Local ${localCnt}/${total}`,
      wsTip: "macOS note: PingFang SC runs slightly wide (~1.005em); pair with Hiragino Sans GB or Sarasa Term SC for ≤0.05px lock.",
      wsKeys: "/ Commands · Tab Complete · ↑↓ History · ⌘K Fonts · ⌘B Split · ⌘1/⌘2 Pages",
      slashDocs: {
        "/font": "Open interactive 46-font picker (↑↓ live preview, Space star)",
        "/compare": "Toggle Tmux split comparison (e.g. /compare jetbrains or /compare off)",
        "/config": "Open interactive settings (day/night, terminal theme, CJK, size, ligatures)",
        "/preset": "Switch specimen content (cjk · diff · code · glyphs · custom)",
        "/ide": "Switch to multi-language IDE code preview (e.g. /ide rust)",
        "/theme": "Switch Terminal/IDE palette (/theme dracula · nord · tokyo-night) or site mode (/theme day | night)",
        "/grid": "Toggle native terminal Cell-Grid vs true glyph width (on | off)",
        "/lang": "Switch Chinese / English UI",
        "/pick": "Star or unstar current font (or /pick <name>)",
        "/shortlist": "View shortlisted fonts and export Homebrew command",
        "/brew": "Generate and copy combined brew install --cask command",
        "/list": "Print font table in terminal (indep | iosevka | classic | local)",
        "/measure": "Run live DOM 2:1 pixel alignment drift report",
        "/swap": "Swap left and right fonts in Tmux split",
        "/clear": "Clear command log output",
        "/help": "Show all commands and shortcuts"
      }
    }
  };

  const CJK_OPTIONS = [
    { key: "hiragino", labelZh: "Hiragino Sans GB (0.05px)", labelEn: "Hiragino Sans GB (0.05px)", value: "'Hiragino Sans GB', 'Noto Sans SC'" },
    { key: "sarasa", labelZh: "Sarasa Term SC (0.05px)", labelEn: "Sarasa Term SC (0.05px)", value: "'Sarasa Term SC', 'Noto Sans SC'" },
    { key: "noto", labelZh: "Noto Sans SC (在线)", labelEn: "Noto Sans SC (Web)", value: "'Noto Sans SC'" },
    { key: "pingfang", labelZh: "PingFang SC (~1.005em)", labelEn: "PingFang SC (~1.005em)", value: "'PingFang SC', 'Noto Sans SC'" },
    { key: "yahei", labelZh: "Microsoft YaHei (Win)", labelEn: "Microsoft YaHei (Win)", value: "'Microsoft YaHei', 'Noto Sans SC'" }
  ];

  const SLASH_LIST = [
    "/font", "/compare", "/config", "/preset", "/ide", "/theme", "/grid", "/lang",
    "/pick", "/shortlist", "/brew", "/list", "/measure", "/swap", "/clear", "/help"
  ];

  const CLASSIC_GF_URL = "https://fonts.googleapis.com/css2?family=Google+Sans+Code:wght@300..800&family=Cascadia+Mono:ital,wght@0,400;0,700;1,400&family=Fira+Code:wght@400;600;700&family=Geist+Mono:wght@400;600;700&family=IBM+Plex+Mono:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:ital,wght@0,400;0,700;1,400&family=Roboto+Mono:ital,wght@0,400;0,700;1,400&family=Source+Code+Pro:ital,wght@0,400;0,700;1,400&family=Victor+Mono:ital,wght@0,400;0,700;1,400&display=swap";
  const NOTO_SC_GF_URL = "https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700&display=swap";
  const loadedBundles = new Set();
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const prefersReducedMotion = () => motionQuery.matches;

  function ensureBundle(key) {
    if (loadedBundles.has(key)) return;
    loadedBundles.add(key);
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = key === "classic" ? CLASSIC_GF_URL : NOTO_SC_GF_URL;
    document.head.appendChild(link);
  }

  // Real-time local font detection
  const localCache = new Map();
  const c1 = document.createElement("canvas"); c1.width = 300; c1.height = 44;
  const x1 = c1.getContext("2d", { willReadFrequently: true });
  const c2 = document.createElement("canvas"); c2.width = 300; c2.height = 44;
  const x2 = c2.getContext("2d", { willReadFrequently: true });

  function isLocalInstalled(fontName) {
    if (localCache.has(fontName)) return localCache.get(fontName);
    const webLoaded = new Set(
      [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family.replace(/^['"]|['"]$/g, ""))
    );
    if (webLoaded.has(fontName)) { localCache.set(fontName, false); return false; }
    const sample = "agMRW01lI@&{}=->";
    for (const base of ["monospace", "sans-serif"]) {
      x1.clearRect(0, 0, 300, 44); x1.fillStyle = "#fff"; x1.font = `26px "${fontName}", ${base}`; x1.fillText(sample, 4, 32);
      x2.clearRect(0, 0, 300, 44); x2.fillStyle = "#fff"; x2.font = `26px ${base}`; x2.fillText(sample, 4, 32);
      const d1 = x1.getImageData(0, 0, 300, 44).data;
      const d2 = x2.getImageData(0, 0, 300, 44).data;
      let diff = 0;
      for (let i = 0; i < d1.length; i += 4) if (Math.abs(d1[i] - d2[i]) > 24) diff++;
      if (diff <= 25) { localCache.set(fontName, false); return false; }
    }
    localCache.set(fontName, true);
    return true;
  }

  function checkInstalled(item) {
    return !!(item.localCheck && item.localCheck.some(isLocalInstalled));
  }

  function isFontLoading(item) {
    const src = item.fixedFamily || item.latin;
    const fams = src.split(",").map((s) => s.trim().replace(/^['"]|['"]$/g, ""));
    for (const f of document.fonts) {
      if (f.status === "loading" && fams.includes(f.family.replace(/^['"]|['"]$/g, ""))) return true;
    }
    return false;
  }

  // Application State
  const selected = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(SEL_KEY) || "[]");
    if (Array.isArray(saved)) saved.forEach((n) => selected.add(n));
  } catch {}

  let lang = localStorage.getItem("mono_gallery_lang") || (navigator.language?.startsWith("zh") ? "zh" : "en");
  let siteMode = localStorage.getItem("mono_site_mode") || "night";
  if (!SITE_THEMES[siteMode]) siteMode = "night";

  let appMode = window.location.hash === "#ide" ? "ide" : "terminal";
  let ideLangId = localStorage.getItem("mono_ide_lang") || "typescript";
  if (!IDE_LANGUAGES.some((l) => l.id === ideLangId)) ideLangId = IDE_LANGUAGES[0]?.id || "typescript";
  let ideSyntaxKey = localStorage.getItem("mono_ide_syntax") || SITE_THEMES[siteMode].defaultTerminalTheme || "tokyo-night";
  if (!IDE_THEMES[ideSyntaxKey]) ideSyntaxKey = SITE_THEMES[siteMode].defaultTerminalTheme || "tokyo-night";

  let preset = "cjk";
  let splitOn = false;
  const savedCjkKey = localStorage.getItem("mono_cjk_key");
  let cjkIdx = Math.max(0, CJK_OPTIONS.findIndex((o) => o.key === savedCjkKey));
  let fontSize = 14;
  let lineHeight = 1.56;
  let ligOn = true;
  let plumbOn = true;
  let cellGridOn = localStorage.getItem("mono_term_grid") !== "off";

  let fontA = CATALOG.find((f) => f.cat === "indep" && checkInstalled(f)) || CATALOG.find((f) => f.cat === "indep") || CATALOG[0];
  let fontB = BASELINE || CATALOG[CATALOG.length - 1];

  // TUI Dock State
  let tuiMode = null;
  let slashCursor = 0;
  let pickerTarget = "A";
  let pickerTab = "all";
  let pickerFilter = "";
  let pickerCursor = 0;
  let configCursor = 0;
  let presetCursor = 0;

  const cmdHistory = [];
  let historyIdx = -1;

  const termViewport = document.getElementById("termViewport");
  const termLog = document.getElementById("termLog");
  const tuiDock = document.getElementById("tuiDock");
  const termInput = document.getElementById("termInput");
  const termGhost = document.getElementById("termGhost");
  const termTabBadge = document.getElementById("termTabBadge");

  function t() { return I18N[lang]; }
  function currentSiteTheme() { return SITE_THEMES[siteMode] || SITE_THEMES.night; }
  function currentTerminalTheme() { return IDE_THEMES[ideSyntaxKey] || IDE_THEMES["tokyo-night"]; }
  function currentCjk() { return CJK_OPTIONS[cjkIdx]; }
  function familyOf(item) { return item.fixedFamily || `${item.latin}, ${currentCjk().value}, monospace`; }
  function escapeHtml(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function slugOf(item) { return item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

  function findFontByQuery(q) {
    const raw = (q || "").trim().toLowerCase();
    if (!raw) return null;
    const norm = raw.replace(/[\s_-]+/g, "");
    return (
      CATALOG.find((f) => f.name.toLowerCase() === raw || (f.code && f.code.toLowerCase() === raw) || slugOf(f) === raw) ||
      CATALOG.find((f) => f.name.toLowerCase().replace(/[\s_-]+/g, "") === norm) ||
      CATALOG.find((f) => f.name.toLowerCase().startsWith(raw) || slugOf(f).startsWith(raw)) ||
      CATALOG.find((f) => f.name.toLowerCase().includes(raw) || (f.code && f.code.toLowerCase().includes(raw)) || (f.tags && f.tags.toLowerCase().includes(raw)))
    );
  }

  function isWideCp(cp) {
    return (cp >= 0x2e80 && cp <= 0x9fff)
      || (cp >= 0xff00 && cp <= 0xffef)
      || (cp >= 0x3000 && cp <= 0x303f)
      || (cp >= 0xac00 && cp <= 0xd7af)
      || (cp >= 0x20000 && cp <= 0x2fa1f);
  }

  function isBoxDrawCp(cp) {
    return cp >= 0x2500 && cp <= 0x257f;
  }

  // Native terminal Cell-Grid snapping: CJK -> 2ch, box-drawing -> 1ch, ASCII runs untouched (preserves ligatures!)
  function applyCellGridHtml(html) {
    return String(html).replace(/(<[^>]+>|&[a-zA-Z0-9#]+;|[^<&]+)/g, (tok) => {
      if (tok[0] === "<" || tok[0] === "&") return tok;
      let out = "";
      for (const ch of tok) {
        const cp = ch.codePointAt(0);
        if (isWideCp(cp)) out += `<span class="cg-wide">${ch}</span>`;
        else if (isBoxDrawCp(cp)) out += `<span class="cg-box">${ch}</span>`;
        else out += ch;
      }
      return out;
    });
  }

  function displayWidth(str) {
    let w = 0;
    for (const ch of String(str)) {
      w += isWideCp(ch.codePointAt(0)) ? 2 : 1;
    }
    return w;
  }

  function padCols(str, width) {
    return String(str) + " ".repeat(Math.max(0, width - displayWidth(str)));
  }

  function makeBoxTable(headers, rows, minWidths = []) {
    const widths = headers.map((h, i) => {
      const rowMax = rows.reduce((m, r) => Math.max(m, displayWidth(r[i] ?? "")), 0);
      return Math.max(minWidths[i] || 0, displayWidth(h), rowMax);
    });
    const top = "┌" + widths.map((w) => "─".repeat(w + 2)).join("┬") + "┐";
    const mid = "├" + widths.map((w) => "─".repeat(w + 2)).join("┼") + "┤";
    const bot = "└" + widths.map((w) => "─".repeat(w + 2)).join("┴") + "┘";
    const fmtRow = (cols) => "│ " + cols.map((c, i) => padCols(c ?? "", widths[i])).join(" │ ") + " │";
    return [top, fmtRow(headers), mid, ...rows.map(fmtRow), bot].join("\n");
  }

  // =========================================================================
  // Outer Site Theme (Day = Google, Night = JetBrains)
  // + Shared Terminal & IDE Color Scheme Engine
  // =========================================================================

  const SUN_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`;
  const MOON_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;

  function updateSiteModeButton() {
    const th = currentSiteTheme();
    const iconEl = document.getElementById("siteModeIcon");
    const labelEl = document.getElementById("siteModeLabel");
    const btn = document.getElementById("siteModeBtn");
    if (iconEl) iconEl.innerHTML = siteMode === "day" ? SUN_SVG : MOON_SVG;
    if (labelEl) labelEl.textContent = siteMode === "day" ? t().siteModeDay : t().siteModeNight;
    if (btn) btn.setAttribute("aria-pressed", String(siteMode === "night"));
  }

  function applySiteModeTokens() {
    const th = currentSiteTheme();
    const root = document.documentElement;
    root.dataset.scheme = th.scheme;
    root.dataset.siteMode = siteMode;
    document.body.dataset.scheme = th.scheme;

    const map = {
      "--backdrop": th.backdrop,
      "--backdrop-dot": th.backdropDot,
      "--nav-bg": th.navBg,
      "--nav-border": th.navBorder,
      "--page-ink": th.pageInk,
      "--page-secondary": th.pageSecondary,
      "--page-muted": th.pageMuted,
      "--page-rule": th.pageRule,
      "--page-accent": th.pageAccent,
      "--page-accent-ink": th.pageAccentInk,
      "--win-shadow": th.pageShadow
    };
    Object.entries(map).forEach(([k, v]) => root.style.setProperty(k, v));

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", th.navBg);
    updateSiteModeButton();
  }

  function applyTerminalIdeThemeTokens() {
    const pal = currentTerminalTheme();
    const root = document.documentElement;
    const isLight = pal.mode === "light";
    const appWin = document.getElementById("appWindow");
    if (appWin) appWin.dataset.winMode = pal.mode;

    const map = {
      "--win-bg": pal.bg,
      "--win-bar": pal.bar,
      "--tui-bg": pal.sidebar,
      "--win-border": pal.border,
      "--rule": pal.rule,
      "--rule-soft": pal.ruleSoft,
      "--ink": pal.fg,
      "--ink-secondary": pal.fg,
      "--ink-muted": pal.fgMuted || pal.comment,
      "--tui-hover": pal.lineActive,
      "--accent": pal.func,
      "--accent-hover": pal.operator || pal.func,
      "--accent-ink": isLight ? "#FFFFFF" : pal.bg,
      "--ok": pal.string,
      "--warn": pal.decorator || pal.number,
      "--warn-wash": isLight ? "rgba(210, 120, 20, 0.14)" : "rgba(251, 146, 60, 0.20)",
      "--err": pal.tag || pal.keyword,
      "--tk-kw": pal.keyword,
      "--tk-accent": pal.func,
      "--tk-warn": pal.decorator || pal.type,
      "--plumb-tag-fg": isLight ? "#FFFFFF" : pal.bg
    };
    Object.entries(map).forEach(([k, v]) => root.style.setProperty(k, v));

    const guideSel = document.getElementById("guideThemeSelect");
    const ideSel = document.getElementById("ideSyntaxSelect");
    if (guideSel) guideSel.value = ideSyntaxKey;
    if (ideSel) ideSel.value = ideSyntaxKey;

    applyIdeSyntaxTokens();
    if (appMode === "ide") renderIde();
  }

  function runWithTransition(fn) {
    if (document.startViewTransition && !prefersReducedMotion()) {
      const vt = document.startViewTransition(fn);
      vt.ready.catch(() => {});
      vt.finished.catch(() => {});
      vt.updateCallbackDone.catch(() => {});
    } else {
      fn();
    }
  }

  function setSiteMode(nextMode, matchTerminalPolarity = true) {
    if (!SITE_THEMES[nextMode]) return false;
    siteMode = nextMode;
    localStorage.setItem("mono_site_mode", siteMode);
    if (matchTerminalPolarity) {
      const targetPolarity = SITE_THEMES[siteMode].scheme;
      const curPal = currentTerminalTheme();
      if (curPal.mode !== targetPolarity) {
        ideSyntaxKey = SITE_THEMES[siteMode].defaultTerminalTheme;
        localStorage.setItem("mono_ide_syntax", ideSyntaxKey);
      }
    }
    runWithTransition(() => {
      applySiteModeTokens();
      applyTerminalIdeThemeTokens();
    });
    return true;
  }

  function setTerminalIdeTheme(nextKey) {
    if (!IDE_THEMES[nextKey]) return false;
    ideSyntaxKey = nextKey;
    localStorage.setItem("mono_ide_syntax", ideSyntaxKey);
    runWithTransition(() => applyTerminalIdeThemeTokens());
    return true;
  }

  function populateCjkSelect() {
    const sel = document.getElementById("guideCjkSelect");
    if (!sel) return;
    sel.innerHTML = "";
    CJK_OPTIONS.forEach((optObj, idx) => {
      const opt = document.createElement("option");
      opt.value = String(idx);
      opt.textContent = lang === "zh" ? optObj.labelZh : optObj.labelEn;
      sel.appendChild(opt);
    });
    sel.value = String(cjkIdx);
  }

  function populateRenderModeSelect() {
    const sel = document.getElementById("guideRenderSelect");
    if (!sel) return;
    const d = t();
    sel.innerHTML = "";
    const optGrid = document.createElement("option");
    optGrid.value = "grid";
    optGrid.textContent = d.renderGridOpt;
    const optRaw = document.createElement("option");
    optRaw.value = "raw";
    optRaw.textContent = d.renderRawOpt;
    sel.appendChild(optGrid);
    sel.appendChild(optRaw);
    sel.value = cellGridOn ? "grid" : "raw";
  }

  function populateTerminalThemeSelects() {
    const d = t();
    ["guideThemeSelect", "ideSyntaxSelect"].forEach((id) => {
      const sel = document.getElementById(id);
      if (!sel) return;
      sel.innerHTML = "";
      const darkGroup = document.createElement("optgroup");
      darkGroup.label = d.optDarkGroup;
      const lightGroup = document.createElement("optgroup");
      lightGroup.label = d.optLightGroup;
      Object.entries(IDE_THEMES).forEach(([k, v]) => {
        const opt = document.createElement("option");
        opt.value = k;
        opt.textContent = v.name;
        if (v.mode === "dark") darkGroup.appendChild(opt);
        else lightGroup.appendChild(opt);
      });
      sel.appendChild(darkGroup);
      sel.appendChild(lightGroup);
      sel.value = ideSyntaxKey;
    });
  }

  // =========================================================================
  // Terminal Specimens & DOM Range 2:1 Measurement
  // =========================================================================

  function getSpecimenHtml(compactForSplit = false) {
    if (preset === "custom") return escapeHtml(document.getElementById("customInput").value || "");
    if (preset === "cjk") {
      const table = `<span class="tk-muted">┌────────────────┬──────────┬──────────┐</span>
<span class="tk-muted">│</span> <span class="tk-bold">服务名称</span>       <span class="tk-muted">│</span> <span class="tk-bold">状态</span>     <span class="tk-muted">│</span> <span class="tk-bold">延迟</span>     <span class="tk-muted">│</span>
<span class="tk-muted">├────────────────┼──────────┼──────────┤</span>
<span class="tk-muted">│</span> api-gateway    <span class="tk-muted">│</span> <span class="tk-ok">运行中</span>   <span class="tk-muted">│</span>   18.4ms <span class="tk-muted">│</span>
<span class="tk-muted">│</span> proxy-lax-pro  <span class="tk-muted">│</span> <span class="tk-ok">在线</span>     <span class="tk-muted">│</span>  142.0ms <span class="tk-muted">│</span>
<span class="tk-muted">│</span> worker-sync    <span class="tk-muted">│</span> <span class="tk-warn">重试中</span>   <span class="tk-muted">│</span>  310.5ms <span class="tk-muted">│</span>
<span class="tk-muted">│</span> 中英a1混排测试 <span class="tk-muted">│</span> <span class="tk-accent">OK正常</span>   <span class="tk-muted">│</span>    9.2ms <span class="tk-muted">│</span>
<span class="tk-muted">└────────────────┴──────────┴──────────┘</span>`;
      if (compactForSplit) return table;
      const note = lang === "en" ? "# 2:1 grid + ligatures" : "# 2:1 对齐与连字实测";
      return `${table}

<span class="tk-pass">PASS</span> grid.test.ts <span class="tk-muted">(0O 1lI g9q  ->  !=  >=  <=  ===  =>)</span>
<span class="tk-kw tk-bold">def</span> <span class="tk-accent">align</span>(cols: <span class="tk-warn">list</span>[<span class="tk-warn">float</span>]) -> <span class="tk-warn">float</span>: <span class="tk-ok">${note}</span>
    <span class="tk-kw">return</span> <span class="tk-accent">max</span>(cols) - <span class="tk-accent">min</span>(cols)`;
    }
    if (preset === "diff") {
      const l1 = lang === "en" ? "Glyphs:  " : "差异字形:";
      const l2 = lang === "en" ? "Italic:  " : "斜体特征:";
      const l3 = lang === "en" ? "Ligature:" : "编程连字:";
      return `<span class="tk-muted">${l1}</span> <span class="tk-bold">a g i j l f r t y Q G M W</span>  <span class="tk-accent">0O 1lI 347</span>  <span class="tk-warn">$ % &amp; @ * ~</span>
<span class="tk-muted">${l2}</span> <span class="tk-italic">agijlfrty QG 01347 The quick brown fox jumps.</span>
<span class="tk-muted">${l3}</span> <span class="tk-kw">!= !== == === <= >= -> => <-> :: .. ...</span>
<span class="tk-muted">┌────────────────┬──────────┬──────────┐</span>
<span class="tk-muted">│</span> api-gateway    <span class="tk-muted">│</span> <span class="tk-ok">运行中</span>   <span class="tk-muted">│</span>   18.4ms <span class="tk-muted">│</span>
<span class="tk-muted">│</span> 中英a1混排测试 <span class="tk-muted">│</span> <span class="tk-accent">OK正常</span>   <span class="tk-muted">│</span>    9.2ms <span class="tk-muted">│</span>
<span class="tk-muted">└────────────────┴──────────┴──────────┘</span>`;
    }
    if (preset === "code") {
      const comment = lang === "en" ? "# live terminal check" : "# 终端中英混排校验";
      return `<span class="tk-accent">~/font-preview</span> <span class="tk-kw">main *</span> <span class="tk-muted">$</span> npm test
<span class="tk-pass">PASS</span> src/grid.test.ts <span class="tk-muted">(3ms)</span>
<span class="tk-ok">ok</span> 2:1 CJK alignment verified  <span class="tk-accent">->  !=  >=  <=  ===  =></span>

<span class="tk-kw tk-bold">def</span> <span class="tk-accent">measure_grid</span>(cols: <span class="tk-warn">list</span>[<span class="tk-warn">float</span>]) -> <span class="tk-warn">float</span>:
    <span class="tk-ok tk-italic">"""Compare 0.500em Latin against 1.000em CJK (0O 1lI g9q)."""</span>
    <span class="tk-kw">return</span> <span class="tk-accent">max</span>(cols) - <span class="tk-accent">min</span>(cols)

<span class="tk-err">-const fontSize = 13</span>
<span class="tk-ok">+const fontSize = 14  ${comment}</span>`;
    }
    return `<span class="tk-muted">${lang === "en" ? "Ambiguous:" : "易混字符:"}</span> <span class="tk-bold">0O o0  1lI |!  5S  2Z  8B  g9q  rn m</span>
<span class="tk-muted">${lang === "en" ? "Brackets: " : "括号符号:"}</span> () [] {} <> «» "" '' \`\` ~ ^ @ # $ % &amp; *
<span class="tk-muted">${lang === "en" ? "Operators:" : "运算箭头:"}</span> == === != !== <= >= => -> <- <-> :: ...
<span class="tk-muted">${lang === "en" ? "Numerals: " : "数字对齐:"}</span> 0123456789  192.168.10.254:8443  0xDEADBEEF
<span class="tk-muted">${lang === "en" ? "Italic:   " : "斜体对比:"}</span> <span class="tk-italic">The quick brown fox jumps over 0123456789 lazy dogs.</span>
<span class="tk-muted">${lang === "en" ? "Bold:     " : "粗体对比:"}</span> <span class="tk-bold">The quick brown fox jumps over 0123456789 lazy dogs.</span>`;
  }

  const borderChars = new Set(["┌", "┬", "┐", "│", "├", "┼", "┤", "└", "┴", "┘"]);
  function measureDomGeometry(el, relCanvas) {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const rows = [];
    let cur = [], lastTop = null, node;
    while ((node = walker.nextNode())) {
      const txt = node.nodeValue;
      for (let i = 0; i < txt.length; i++) {
        if (!borderChars.has(txt[i])) continue;
        const r = document.createRange();
        r.setStart(node, i); r.setEnd(node, i + 1);
        const rect = r.getBoundingClientRect();
        if (lastTop !== null && Math.abs(rect.top - lastTop) > 5) {
          if (cur.length) rows.push(cur);
          cur = [];
        }
        lastTop = rect.top;
        cur.push({ left: rect.left, center: rect.left + rect.width / 2, top: rect.top, bottom: rect.bottom });
      }
    }
    if (cur.length) rows.push(cur);
    const tr = rows.filter((r) => r.length === 4);
    if (tr.length < 3) return null;

    const drift = Math.max(...[0, 1, 2, 3].map((ci) => {
      const xs = tr.map((r) => r[ci].left);
      return Math.max(...xs) - Math.min(...xs);
    }));

    const rightCenters = tr.map((r) => r[3].center);
    const minRight = Math.min(...rightCenters);
    const maxRight = Math.max(...rightCenters);

    let threadX = null, driftSpan = 0, topY = 22, bottomY = 4;
    if (relCanvas) {
      const box = relCanvas.getBoundingClientRect();
      threadX = minRight - box.left + relCanvas.scrollLeft;
      driftSpan = Math.max(0, maxRight - minRight);
      const firstRowTop = tr[0][3].top - box.top;
      const lastRowBot = tr[tr.length - 1][3].bottom - box.top;
      topY = Math.max(20, firstRowTop - 2);
      bottomY = Math.max(4, box.height - lastRowBot - 4);
    }
    return { drift, threadX, driftSpan, topY, bottomY };
  }

  async function copyText(text) {
    if (!text) return false;
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    }
  }

  const liveStatusEl = document.getElementById("liveStatus");
  function announce(msg) {
    if (!liveStatusEl) return;
    liveStatusEl.textContent = "";
    setTimeout(() => { liveStatusEl.textContent = msg; }, 40);
  }

  function buildBrewOneLiner(fallbackToA = false) {
    let casks = CATALOG.filter((f) => selected.has(f.name) && f.cask).map((f) => f.cask);
    if (!casks.length && fallbackToA && fontA.cask) casks = [fontA.cask];
    if (!casks.length) return "";
    return `brew install --cask ${[...new Set(casks)].join(" ")}`;
  }

  function buildExportText() {
    const d = t();
    const picked = CATALOG.filter((f) => selected.has(f.name));
    if (!picked.length) return "";
    const cjkName = currentCjk().value.split(",")[0].replace(/'/g, "").trim();
    return [
      d.exportHeader(picked.length, cjkName),
      ...picked.map((f, i) => {
        const st = checkInstalled(f) ? d.exportLocal : d.exportInstall;
        const code = f.code && f.code !== "baseline" ? ` [${f.code}]` : "";
        const cmd = f.brew ? ` | ${f.brew}` : "";
        return `${i + 1}. ${f.name}${code} (${f.metrics}, ${st})${cmd}`;
      })
    ].join("\n");
  }

  // =========================================================================
  // Rendering: Terminal Screen, Side Usage Guide & IDE Code Preview
  // =========================================================================

  function updateSideGuide() {
    const d = t();
    const installed = checkInstalled(fontA);
    const statusText = fontA.baseline
      ? d.baselineBadge
      : (installed ? d.localBadge : (fontA.localOnly ? d.fallbackBadge : d.webBadge));

    document.getElementById("guideFontName").textContent = fontA.name;
    document.getElementById("guideFontMeta").textContent = [fontA.metrics, fontA.code && fontA.code !== "baseline" ? fontA.code : "", statusText].filter(Boolean).join(" · ");
    document.getElementById("guideFontDesc").textContent = lang === "zh" ? fontA.descZh : fontA.descEn;

    const pickBtn = document.getElementById("guidePickBtn");
    const isSel = selected.has(fontA.name);
    pickBtn.textContent = isSel ? d.pickOn : d.pickAdd;
    pickBtn.classList.toggle("active", isSel);

    const brewBtn = document.getElementById("guideBrewBtn");
    brewBtn.hidden = !fontA.brew;
    brewBtn.dataset.cmd = fontA.brew || "";
    brewBtn.textContent = d.copyBrew;

    const splitBtn = document.getElementById("guideSplitBtn");
    splitBtn.textContent = splitOn ? d.splitClose : d.splitOpen;
    splitBtn.classList.toggle("active", splitOn);

    const localCnt = CATALOG.filter((f) => checkInstalled(f)).length;
    const cjkShort = currentCjk().value.split(",")[0].replace(/'/g, "").trim();
    document.getElementById("guideEnvLine").textContent = d.guideEnv(cjkShort, fontSize, lineHeight.toFixed(2), localCnt, CATALOG.length);

    const cjkSel = document.getElementById("guideCjkSelect");
    if (cjkSel) cjkSel.value = String(cjkIdx);
    const renderSel = document.getElementById("guideRenderSelect");
    if (renderSel) renderSel.value = cellGridOn ? "grid" : "raw";

    document.getElementById("tbShortlistCount").textContent = String(selected.size);
    document.getElementById("tbShortlistBtn").classList.toggle("has-items", selected.size > 0);
  }

  // Saved Fonts Floating Popover (works directly on BOTH Terminal & IDE)
  const savedPopover = document.getElementById("savedPopover");
  let savedPopoverOpen = false;

  function renderSavedPopover() {
    if (!savedPopover) return;
    const d = t();
    const picked = CATALOG.filter((f) => selected.has(f.name));
    const brewCmd = buildBrewOneLiner(false);

    savedPopover.innerHTML = `
      <div class="saved-pop-head">
        <span class="saved-pop-title">${escapeHtml(d.savedTitle)} (${picked.length})</span>
        <button class="saved-pop-close" type="button" id="savedPopClose" aria-label="Close">×</button>
      </div>
      <div class="saved-pop-body">
        ${picked.length ? `
          <div class="saved-pop-list">
            ${picked.map((f) => `
              <div class="saved-pop-item">
                <button class="saved-pop-jump" type="button" data-jump-font="${escapeHtml(f.name)}">
                  <span>${escapeHtml(f.name)}</span>
                  <span class="saved-pop-meta">${escapeHtml(f.metrics)}</span>
                </button>
                <button class="saved-pop-rm" type="button" data-pop-rm="${escapeHtml(f.name)}" aria-label="Remove">×</button>
              </div>
            `).join("")}
          </div>
          ${brewCmd ? `<pre class="saved-pop-brew">${escapeHtml(brewCmd)}</pre>` : ""}
          <div class="saved-pop-acts">
            <button class="saved-pop-primary" id="savedPopCopyBrew" type="button" ${brewCmd ? "" : "disabled"}>${escapeHtml(d.copyBrewBtn)}</button>
            <button class="guide-act" id="savedPopCopyList" type="button">${escapeHtml(d.copyListBtn)}</button>
            <button class="guide-act" id="savedPopClear" type="button">${escapeHtml(d.clearBtn)}</button>
          </div>
        ` : `<p class="saved-pop-empty">${escapeHtml(d.savedEmpty)}</p>`}
      </div>
    `;

    savedPopover.querySelector("#savedPopClose")?.addEventListener("click", closeSavedPopover);
    savedPopover.querySelectorAll("[data-jump-font]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const hit = CATALOG.find((f) => f.name === btn.dataset.jumpFont);
        if (hit) setFontA(hit);
        closeSavedPopover();
      });
    });
    savedPopover.querySelectorAll("[data-pop-rm]").forEach((btn) => {
      btn.addEventListener("click", () => togglePick(btn.dataset.popRm, false));
    });
    const brewBtn = savedPopover.querySelector("#savedPopCopyBrew");
    if (brewBtn) {
      brewBtn.addEventListener("click", async () => {
        if (await copyText(brewCmd)) {
          brewBtn.textContent = d.copiedBrew;
          announce(d.copiedBrew);
          setTimeout(() => { if (savedPopoverOpen) renderSavedPopover(); }, 1300);
        }
      });
    }
    const listBtn = savedPopover.querySelector("#savedPopCopyList");
    if (listBtn) {
      listBtn.addEventListener("click", async () => {
        if (await copyText(buildExportText())) {
          listBtn.textContent = d.copiedList;
          announce(d.copiedList);
          setTimeout(() => { if (savedPopoverOpen) renderSavedPopover(); }, 1300);
        }
      });
    }
    savedPopover.querySelector("#savedPopClear")?.addEventListener("click", handleClearShortlist);
  }

  function openSavedPopover() {
    savedPopoverOpen = true;
    renderSavedPopover();
    savedPopover.hidden = false;
    document.getElementById("tbShortlistBtn").setAttribute("aria-expanded", "true");
  }

  function closeSavedPopover() {
    if (!savedPopoverOpen) return;
    savedPopoverOpen = false;
    savedPopover.hidden = true;
    document.getElementById("tbShortlistBtn").setAttribute("aria-expanded", "false");
  }

  function toggleSavedPopover() {
    if (savedPopoverOpen) closeSavedPopover();
    else openSavedPopover();
  }

  function updateWindowTitlebar() {
    const sess = document.getElementById("tbSession");
    const meta = document.getElementById("tbWindowMeta");
    if (appMode === "ide") {
      const langObj = IDE_LANGUAGES.find((l) => l.id === ideLangId) || IDE_LANGUAGES[0];
      const file = langObj ? langObj.file : "grid.ts";
      sess.textContent = `ide/${file}`;
      meta.textContent = splitOn ? `${fontA.name} ⇄ ${fontB.name}` : `${fontA.name} · ${fontSize}px`;
    } else {
      sess.textContent = splitOn ? `~/2:1-lab · tmux (${fontA.name} | ${fontB.name})` : `~/2:1-lab · zsh`;
      meta.textContent = `${fontA.name} · ${fontSize}px`;
    }
  }

  function renderTerminalMain(fadeA = false, fadeB = false) {
    if (fontA.cat === "classic") ensureBundle("classic");
    if (splitOn && fontB.cat === "classic") ensureBundle("classic");

    // Chosen monospace font applies ONLY via --active-font-family inside Terminal & IDE!
    document.documentElement.style.setProperty("--active-font-family", familyOf(fontA));
    termViewport.classList.toggle("is-cell-grid", cellGridOn);
    updateWindowTitlebar();
    updateSideGuide();

    document.getElementById("singleView").hidden = splitOn;
    document.getElementById("tmuxView").hidden = !splitOn;
    document.getElementById("customArea").hidden = preset !== "custom";

    document.getElementById("specimenCmdBanner").innerHTML = `<span class="prompt-glyph">❯</span>fp inspect <span class="tk-accent">${escapeHtml(slugOf(fontA))}</span> --cjk <span class="tk-ok">${escapeHtml(currentCjk().key)}</span> --preset ${escapeHtml(preset)}${cellGridOn ? " --grid" : " --raw"}`;

    const singleSample = document.getElementById("singleSample");
    if (fadeA && !prefersReducedMotion()) {
      singleSample.classList.add("swap-fade");
      void singleSample.offsetWidth;
    }
    singleSample.style.fontFamily = familyOf(fontA);
    const singleRaw = getSpecimenHtml(false);
    singleSample.innerHTML = cellGridOn ? applyCellGridHtml(singleRaw) : singleRaw;
    if (fadeA && !prefersReducedMotion()) {
      requestAnimationFrame(() => requestAnimationFrame(() => singleSample.classList.remove("swap-fade")));
    }

    if (splitOn) {
      document.getElementById("splitNameA").textContent = fontA.name;
      document.getElementById("splitMetaA").textContent = fontA.metrics;
      document.getElementById("splitNameB").textContent = fontB.name;
      document.getElementById("splitMetaB").textContent = fontB.metrics;

      const sA = document.getElementById("splitSampleA");
      const sB = document.getElementById("splitSampleB");
      const splitRaw = getSpecimenHtml(true);
      const splitHtml = cellGridOn ? applyCellGridHtml(splitRaw) : splitRaw;
      sA.style.fontFamily = familyOf(fontA);
      sB.style.fontFamily = familyOf(fontB);
      sA.innerHTML = splitHtml;
      sB.innerHTML = splitHtml;
      if (fadeB && !prefersReducedMotion()) {
        sB.classList.add("swap-fade");
        void sB.offsetWidth;
        requestAnimationFrame(() => requestAnimationFrame(() => sB.classList.remove("swap-fade")));
      }
    }

    scheduleMeasure();
  }

  function updatePlumbOverlay(overlayEl, geom) {
    if (!overlayEl) return;
    if (!geom || geom.threadX === null || !(preset === "cjk" || preset === "diff")) {
      overlayEl.classList.remove("visible", "is-ok", "is-warn");
      return;
    }
    const ok = geom.drift <= 0.25;
    overlayEl.classList.add("visible");
    overlayEl.classList.toggle("is-ok", ok);
    overlayEl.classList.toggle("is-warn", !ok);

    const tag = overlayEl.querySelector(".plumb-tag");
    const span = ok ? 0 : Math.max(2, geom.driftSpan);
    overlayEl.style.setProperty("--plumb-x", `${geom.threadX.toFixed(1)}px`);
    overlayEl.style.setProperty("--plumb-span", String(span));
    overlayEl.style.setProperty("--plumb-edge-x", `${(geom.threadX + span).toFixed(1)}px`);
    overlayEl.style.setProperty("--plumb-tag-x", `${(geom.threadX + span / 2).toFixed(1)}px`);
    ["plumb-thread", "plumb-band", "plumb-edge"].forEach((cls) => {
      const part = overlayEl.querySelector(`.${cls}`);
      if (part) {
        part.style.top = `${geom.topY.toFixed(1)}px`;
        part.style.bottom = `${geom.bottomY.toFixed(1)}px`;
      }
    });
    tag.textContent = ok ? `Δ ${geom.drift.toFixed(2)}px` : `Δ +${geom.drift.toFixed(1)}px`;
  }

  function updateStatEl(statEl, item, sampleEl, canvasEl, plumbEl, isGuide = false) {
    const d = t();
    const hasGrid = preset === "cjk" || preset === "diff";
    if (!hasGrid) {
      if (statEl) statEl.innerHTML = "";
      if (plumbEl) updatePlumbOverlay(plumbEl, null);
      return null;
    }
    if (isFontLoading(item)) {
      if (statEl) {
        statEl.className = isGuide ? "guide-drift" : "drift-readout";
        statEl.textContent = d.loading;
      }
      return null;
    }
    if (cellGridOn) {
      if (plumbEl) updatePlumbOverlay(plumbEl, null);
      if (statEl) {
        statEl.className = (isGuide ? "guide-drift" : "drift-readout") + " ok";
        statEl.innerHTML = `<span class="status-dot" aria-hidden="true"></span>${escapeHtml(d.cellGridBadge)}`;
      }
      return measureDomGeometry(sampleEl, canvasEl);
    }
    const geom = measureDomGeometry(sampleEl, canvasEl);
    if (!geom) return null;
    const ok = geom.drift <= 0.25;
    if (statEl) {
      statEl.className = (isGuide ? "guide-drift" : "drift-readout") + (ok ? " ok" : " warn");
      statEl.innerHTML = `<span class="status-dot" aria-hidden="true"></span>${ok ? d.aligned(geom.drift.toFixed(2)) : d.drift(geom.drift.toFixed(1))}`;
    }
    if (plumbEl) updatePlumbOverlay(plumbEl, geom);
    return geom;
  }

  let measureTimer = null;
  function scheduleMeasure() {
    clearTimeout(measureTimer);
    measureTimer = setTimeout(() => {
      if (appMode !== "terminal") return;
      const guideStat = document.getElementById("guideStat");
      if (!splitOn) {
        updateStatEl(
          guideStat,
          fontA,
          document.getElementById("singleSample"),
          document.getElementById("singleCanvas"),
          document.getElementById("singlePlumb"),
          true
        );
      } else {
        const gA = updateStatEl(
          document.getElementById("splitStatA"),
          fontA,
          document.getElementById("splitSampleA"),
          document.getElementById("splitCanvasA"),
          document.getElementById("splitPlumbA"),
          false
        );
        updateStatEl(
          document.getElementById("splitStatB"),
          fontB,
          document.getElementById("splitSampleB"),
          document.getElementById("splitCanvasB"),
          document.getElementById("splitPlumbB"),
          false
        );
        if (gA && guideStat) {
          if (cellGridOn) {
            guideStat.className = "guide-drift ok";
            guideStat.innerHTML = `<span class="status-dot" aria-hidden="true"></span>${escapeHtml(t().cellGridBadge)}`;
          } else {
            const ok = gA.drift <= 0.25;
            guideStat.className = "guide-drift" + (ok ? " ok" : " warn");
            guideStat.innerHTML = `<span class="status-dot" aria-hidden="true"></span>${ok ? t().aligned(gA.drift.toFixed(2)) : t().drift(gA.drift.toFixed(1))}`;
          }
        }
      }
    }, 65);
  }

  function appendLog(html, cls = "") {
    const div = document.createElement("div");
    div.className = "log-entry" + (cls ? ` ${cls}` : "");
    div.innerHTML = html;
    termLog.appendChild(div);
    while (termLog.children.length > 40) termLog.removeChild(termLog.firstChild);
    termViewport.scrollTop = termViewport.scrollHeight;
  }

  function appendLogText(text, cls = "") {
    const esc = escapeHtml(text);
    const hasBox = cellGridOn && /[┌│├└─]/.test(text);
    appendLog(hasBox ? applyCellGridHtml(esc) : esc, cls);
  }

  // =========================================================================
  // Core Mutators
  // =========================================================================

  function setFontA(item, fade = true) {
    fontA = item;
    renderTerminalMain(fade, false);
    if (appMode === "ide") renderIde();
  }

  function setFontB(item, openSplit = true) {
    fontB = item;
    if (openSplit) splitOn = true;
    renderTerminalMain(false, true);
    if (appMode === "ide") renderIde();
  }

  function togglePick(name, force) {
    const next = typeof force === "boolean" ? force : !selected.has(name);
    if (next) selected.add(name);
    else selected.delete(name);
    try { localStorage.setItem(SEL_KEY, JSON.stringify([...selected])); } catch {}
    renderTerminalMain(false, false);
    if (appMode === "ide") renderIde();
    if (tuiMode === "font" || tuiMode === "shortlist") renderTui();
    if (savedPopoverOpen) renderSavedPopover();
  }

  function setPreset(next) {
    if (!["cjk", "diff", "code", "glyphs", "custom"].includes(next)) return false;
    preset = next;
    renderTerminalMain(false, false);
    return true;
  }

  function setSize(val) {
    const num = Math.min(20, Math.max(11, Number(val)));
    if (Number.isNaN(num)) return false;
    fontSize = Number(num.toFixed(1));
    document.documentElement.style.setProperty("--font-size", `${fontSize}px`);
    updateWindowTitlebar();
    updateSideGuide();
    if (appMode === "ide") renderIde();
    scheduleMeasure();
    return true;
  }

  function setLineHeight(val) {
    const num = Math.min(1.85, Math.max(1.2, Number(val)));
    if (Number.isNaN(num)) return false;
    lineHeight = Number(num.toFixed(2));
    document.documentElement.style.setProperty("--line-height", String(lineHeight));
    updateSideGuide();
    if (appMode === "ide") renderIde();
    return true;
  }

  function setCjkByIndex(idx) {
    cjkIdx = (idx + CJK_OPTIONS.length) % CJK_OPTIONS.length;
    localStorage.setItem("mono_cjk_key", currentCjk().key);
    if (currentCjk().key === "noto") ensureBundle("noto");
    renderTerminalMain(false, false);
    if (appMode === "ide") renderIde();
  }

  function setLigatures(on) {
    ligOn = Boolean(on);
    document.body.classList.toggle("no-ligatures", !ligOn);
    if (appMode === "ide") renderIde();
  }

  function setPlumb(on) {
    plumbOn = Boolean(on);
    document.body.classList.toggle("hide-plumb", !plumbOn);
  }

  function setCellGrid(on) {
    cellGridOn = Boolean(on);
    localStorage.setItem("mono_term_grid", cellGridOn ? "on" : "off");
    renderTerminalMain(false, false);
  }

  function setLang(next) {
    if (next === lang) return;
    lang = next;
    localStorage.setItem("mono_gallery_lang", lang);
    applyI18n();
    renderTerminalMain(false, false);
    if (appMode === "ide") renderIde();
    if (tuiMode) renderTui();
  }

  // =========================================================================
  // IDE Multi-Language Renderer & Mode Switcher
  // =========================================================================

  function populateIdeSelects() {
    const selA = document.getElementById("ideFontASelect");
    const selB = document.getElementById("ideFontBSelect");
    [selA, selB].forEach((sel) => {
      sel.innerHTML = "";
      CATALOG.forEach((f) => {
        const opt = document.createElement("option");
        opt.value = f.name;
        opt.textContent = f.code && f.code !== "baseline" ? `${f.name} (${f.code})` : f.name;
        sel.appendChild(opt);
      });
    });

    populateTerminalThemeSelects();
  }

  function applyIdeSyntaxTokens() {
    const pal = IDE_THEMES[ideSyntaxKey] || IDE_THEMES["tokyo-night"];
    if (!pal) return;
    const page = document.getElementById("idePage");
    page.style.setProperty("--sy-bg", pal.bg);
    page.style.setProperty("--sy-sidebar", pal.sidebar);
    page.style.setProperty("--sy-bar", pal.bar);
    page.style.setProperty("--sy-gutter", pal.gutter);
    page.style.setProperty("--sy-fg", pal.fg);
    page.style.setProperty("--sy-cm", pal.comment);
    page.style.setProperty("--sy-kw", pal.keyword);
    page.style.setProperty("--sy-ty", pal.type);
    page.style.setProperty("--sy-fn", pal.func);
    page.style.setProperty("--sy-st", pal.string);
    page.style.setProperty("--sy-nu", pal.number);
    page.style.setProperty("--sy-op", pal.operator);
    page.style.setProperty("--sy-pr", pal.prop);
    page.style.setProperty("--sy-dc", pal.decorator);
    page.style.setProperty("--sy-tg", pal.tag);
  }

  function buildGutter(htmlStr) {
    const count = htmlStr.split("\n").length;
    return Array.from({ length: count }, (_, i) => String(i + 1).padStart(2, "0")).join("\n");
  }

  function renderIde() {
    if (fontA.cat === "classic") ensureBundle("classic");
    if (splitOn && fontB.cat === "classic") ensureBundle("classic");
    const d = t();
    const langObj = IDE_LANGUAGES.find((l) => l.id === ideLangId) || IDE_LANGUAGES[0];
    const pal = IDE_THEMES[ideSyntaxKey] || IDE_THEMES["tokyo-night"];
    if (!langObj || !pal) return;

    applyIdeSyntaxTokens();
    updateWindowTitlebar();
    updateSideGuide();

    document.getElementById("ideFontASelect").value = fontA.name;
    document.getElementById("ideFontBSelect").value = fontB.name;
    document.getElementById("ideFontBWrap").hidden = !splitOn;
    document.getElementById("ideSyntaxSelect").value = ideSyntaxKey;
    document.getElementById("ideSizeVal").textContent = `${fontSize}px`;

    const splitBtn = document.getElementById("ideSplitBtn");
    splitBtn.textContent = splitOn ? d.splitClose : d.splitOpen;
    splitBtn.classList.toggle("active", splitOn);

    const ligBtn = document.getElementById("ideLigBtn");
    ligBtn.textContent = ligOn ? d.ideLigOn : d.ideLigOff;
    ligBtn.classList.toggle("active", ligOn);

    const listEl = document.getElementById("ideFileList");
    const tabsEl = document.getElementById("ideTabs");
    listEl.innerHTML = IDE_LANGUAGES.map((l) => `
      <button class="ide-file-item ${l.id === langObj.id ? "active" : ""}" type="button" role="tab" aria-selected="${l.id === langObj.id}" data-lang-id="${l.id}">
        <span class="ide-file-left">
          <span class="lang-dot" style="background:${l.color}" aria-hidden="true"></span>
          <span>${escapeHtml(l.file)}</span>
        </span>
        <span class="ide-lang-code">${escapeHtml(l.badge)}</span>
      </button>
    `).join("");

    tabsEl.innerHTML = IDE_LANGUAGES.map((l) => `
      <button class="ide-tab ${l.id === langObj.id ? "active" : ""}" type="button" role="tab" aria-selected="${l.id === langObj.id}" data-lang-id="${l.id}">
        <span class="lang-dot" style="background:${l.color}" aria-hidden="true"></span>
        <span>${escapeHtml(l.file)}</span>
      </button>
    `).join("");

    const gridEl = document.getElementById("ideCodeGrid");
    gridEl.classList.toggle("is-split", splitOn);
    document.getElementById("idePaneBarA").hidden = !splitOn;
    document.getElementById("idePaneB").hidden = !splitOn;

    const gutterTxt = buildGutter(langObj.code);
    document.getElementById("ideGutterA").textContent = gutterTxt;
    const codeA = document.getElementById("ideCodeA");
    codeA.style.fontFamily = familyOf(fontA);
    codeA.innerHTML = langObj.code;

    if (splitOn) {
      document.getElementById("idePaneNameA").textContent = fontA.name;
      document.getElementById("idePaneMetaA").textContent = fontA.metrics;
      document.getElementById("idePaneNameB").textContent = fontB.name;
      document.getElementById("idePaneMetaB").textContent = fontB.metrics;
      document.getElementById("ideGutterB").textContent = gutterTxt;
      const codeB = document.getElementById("ideCodeB");
      codeB.style.fontFamily = familyOf(fontB);
      codeB.innerHTML = langObj.code;
    }

    const cjkShort = currentCjk().value.split(",")[0].replace(/'/g, "").trim();
    document.getElementById("ideStatusLang").textContent = langObj.lang;
    document.getElementById("ideStatusTheme").textContent = pal.name;
    document.getElementById("ideStatusIndent").textContent = langObj.indent;
    document.getElementById("ideStatusFont").textContent = `${fontA.name} (${fontA.metrics})`;
    document.getElementById("ideStatusCjk").textContent = cjkShort;
  }

  function setAppMode(next, langQuery = "") {
    if (next !== "terminal" && next !== "ide") return;
    appMode = next;
    document.getElementById("terminalPage").hidden = appMode !== "terminal";
    document.getElementById("idePage").hidden = appMode !== "ide";
    document.getElementById("guideTerminalCmds").hidden = appMode !== "terminal";
    document.getElementById("guideRenderRow").hidden = appMode !== "terminal";
    document.getElementById("guideStat").hidden = appMode !== "terminal";

    document.querySelectorAll("#modeSeg .mode-tab").forEach((b) => {
      const on = b.dataset.mode === appMode;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", String(on));
    });

    if (langQuery && appMode === "ide") {
      const q = langQuery.trim().toLowerCase();
      const hit = IDE_LANGUAGES.find((l) =>
        l.id === q || l.lang.toLowerCase() === q || l.badge.toLowerCase() === q || l.file.toLowerCase().includes(q)
      );
      if (hit) {
        ideLangId = hit.id;
        localStorage.setItem("mono_ide_lang", ideLangId);
      }
    }

    try {
      const targetHash = appMode === "ide" ? "#ide" : "#terminal";
      if (window.location.hash !== targetHash) history.replaceState(null, "", targetHash);
    } catch {}

    if (appMode === "ide") {
      closeTui();
      renderIde();
    } else {
      renderTerminalMain(false, false);
    }
  }

  // =========================================================================
  // In-Terminal Interactive TUI Panels
  // =========================================================================

  function closeTui() {
    tuiMode = null;
    tuiDock.hidden = true;
    tuiDock.innerHTML = "";
  }

  function openFontPicker(target = "A", initialQuery = "") {
    tuiMode = "font";
    pickerTarget = target;
    pickerFilter = initialQuery;
    const list = getPickerItems();
    const curFont = target === "A" ? fontA : fontB;
    const idx = list.findIndex((f) => f.name === curFont.name);
    pickerCursor = idx >= 0 ? idx : 0;
    renderTui();
    termViewport.scrollTop = 0;
  }

  function openConfigTui() {
    tuiMode = "config";
    configCursor = 0;
    renderTui();
    termViewport.scrollTop = 0;
  }

  function openPresetTui() {
    tuiMode = "preset";
    presetCursor = ["cjk", "diff", "code", "glyphs", "custom"].indexOf(preset);
    if (presetCursor < 0) presetCursor = 0;
    renderTui();
    termViewport.scrollTop = 0;
  }

  function openShortlistTui() {
    tuiMode = "shortlist";
    renderTui();
  }

  function getSlashMatches() {
    const raw = termInput.value.trim().toLowerCase();
    if (!raw.startsWith("/")) return [];
    const first = raw.split(/\s+/)[0];
    return SLASH_LIST.filter((c) => c.startsWith(first));
  }

  function getPickerItems() {
    const q = pickerFilter.trim().toLowerCase();
    return CATALOG.filter((f) => {
      if (pickerTab === "indep" && f.cat !== "indep") return false;
      if (pickerTab === "iosevka" && f.cat !== "iosevka") return false;
      if (pickerTab === "classic" && f.cat !== "classic") return false;
      if (pickerTab === "local" && !checkInstalled(f)) return false;
      if (pickerTab === "picked" && !selected.has(f.name)) return false;
      if (q) {
        const hay = `${f.name} ${f.code || ""} ${f.descZh} ${f.descEn} ${f.tags || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function asciiGauge(val, min, max, steps = 9) {
    const ratio = Math.max(0, Math.min(1, (val - min) / (max - min)));
    const pos = Math.round(ratio * steps);
    return "[ " + "─".repeat(pos) + "●" + "─".repeat(steps - pos) + " ]";
  }

  function renderTui() {
    if (!tuiMode) { closeTui(); return; }
    const d = t();
    tuiDock.hidden = false;

    if (tuiMode === "slash") {
      const hits = getSlashMatches();
      if (!hits.length) { closeTui(); return; }
      slashCursor = Math.max(0, Math.min(hits.length - 1, slashCursor));
      tuiDock.innerHTML = `<div class="tui-body">${hits.map((cmd, i) => `
        <button class="slash-row ${i === slashCursor ? "active" : ""}" type="button" data-slash-cmd="${cmd}">
          <span class="slash-cmd">${cmd}</span>
          <span class="slash-desc">${escapeHtml(d.slashDocs[cmd] || "")}</span>
        </button>
      `).join("")}</div>`;

      tuiDock.querySelectorAll(".slash-row").forEach((btn) => {
        btn.addEventListener("click", () => {
          const cmd = btn.dataset.slashCmd;
          termInput.value = "";
          updateGhost();
          closeTui();
          executeCommand(cmd);
          termInput.focus();
        });
      });
      return;
    }

    if (tuiMode === "font") {
      const items = getPickerItems();
      pickerCursor = items.length ? Math.max(0, Math.min(items.length - 1, pickerCursor)) : 0;
      const tabs = [
        ["all", `${d.tabAll} (${CATALOG.length})`],
        ["indep", `${d.tabIndep} (12)`],
        ["iosevka", `${d.tabIosevka} (23)`],
        ["classic", `${d.tabClassic} (10)`],
        ["local", `${d.tabLocal} (${CATALOG.filter(checkInstalled).length})`],
        ["picked", `${d.tabPicked} (${selected.size})`]
      ];

      tuiDock.innerHTML = `
        <div class="tui-head">
          <span class="tui-title">${escapeHtml(pickerTarget === "A" ? d.pickerTitleA : d.pickerTitleB)}</span>
          <div class="tui-tabs">
            ${tabs.map(([k, lbl]) => `<button class="tui-tab ${pickerTab === k ? "active" : ""}" type="button" data-ptab="${k}">${escapeHtml(lbl)}</button>`).join("")}
          </div>
          <button class="meta-act" type="button" id="tuiCloseBtn">${escapeHtml(d.closeBtn)}</button>
        </div>
        <div class="tui-body">
          ${items.length ? items.map((f, i) => {
            const isSel = selected.has(f.name);
            const installed = checkInstalled(f);
            const st = f.baseline ? d.baselineBadge : (installed ? d.localBadge : (f.localOnly ? d.fallbackBadge : d.webBadge));
            return `
              <div class="picker-row ${i === pickerCursor ? "active" : ""}" data-pidx="${i}">
                <span class="picker-cursor">${i === pickerCursor ? "❯" : ""}</span>
                <button class="picker-star ${isSel ? "on" : ""}" type="button" data-star="${escapeHtml(f.name)}" aria-label="Toggle shortlist">${isSel ? "★" : "☆"}</button>
                <span class="picker-name">${escapeHtml(f.name)}</span>
                <span class="picker-metric ${f.cat === "classic" ? "ref" : ""}">${escapeHtml(f.metrics)}</span>
                <span class="picker-status ${installed ? "local" : ""}">${escapeHtml(st)}</span>
                <button class="picker-cmp-btn" type="button" data-cmp="${escapeHtml(f.name)}">${escapeHtml(d.cmpBtn)}</button>
              </div>
            `;
          }).join("") : `<div class="shortlist-panel"><span class="log-muted">${lang === "zh" ? "没有匹配的字体" : "No matching fonts"}</span></div>`}
        </div>
        <div class="tui-foot">
          <span>${escapeHtml(d.pickerHint)}</span>
          <span>${pickerFilter ? `${lang === "zh" ? "过滤" : "Filter"}: ${escapeHtml(pickerFilter)}` : `${items.length} / ${CATALOG.length}`}</span>
        </div>
      `;

      document.getElementById("tuiCloseBtn").addEventListener("click", closeTui);
      tuiDock.querySelectorAll("[data-ptab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          pickerTab = btn.dataset.ptab;
          pickerCursor = 0;
          if (pickerTab === "classic" || pickerTab === "all") ensureBundle("classic");
          renderTui();
        });
      });
      tuiDock.querySelectorAll("[data-star]").forEach((btn) => {
        btn.addEventListener("click", (e) => { e.stopPropagation(); togglePick(btn.dataset.star); });
      });
      tuiDock.querySelectorAll("[data-cmp]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const hit = CATALOG.find((f) => f.name === btn.dataset.cmp);
          if (hit) { setFontB(hit, true); closeTui(); }
        });
      });
      tuiDock.querySelectorAll(".picker-row").forEach((row) => {
        row.addEventListener("click", () => {
          const item = items[Number(row.dataset.pidx)];
          if (!item) return;
          if (pickerTarget === "A") setFontA(item, true);
          else setFontB(item, true);
          closeTui();
          termInput.value = "";
          updateGhost();
        });
      });
      const activeRow = tuiDock.querySelector(".picker-row.active");
      if (activeRow) activeRow.scrollIntoView({ block: "nearest" });
      return;
    }

    if (tuiMode === "config") {
      const cjkObj = currentCjk();
      const rows = [
        { id: "mode", label: d.cfgSiteMode, valHtml: `<span class="accent">${escapeHtml(siteMode === "day" ? d.siteModeDay : d.siteModeNight)}</span> <span class="muted">▸</span>`, cmd: "/theme day|night" },
        { id: "theme", label: d.cfgTheme, valHtml: `<span class="accent">${escapeHtml(currentTerminalTheme().name)}</span> <span class="muted">▸</span>`, cmd: "/theme dracula" },
        { id: "grid", label: d.cfgGrid, valHtml: `<span class="${cellGridOn ? "ok" : "muted"}">[ ${cellGridOn ? "ON" : "OFF"} ]</span>`, cmd: "/grid" },
        { id: "cjk", label: d.cfgCjk, valHtml: `<span>${escapeHtml(lang === "zh" ? cjkObj.labelZh : cjkObj.labelEn)}</span> <span class="muted">▸</span>`, cmd: "/cjk" },
        { id: "size", label: d.cfgSize, valHtml: `<button class="cfg-step" type="button" data-step="size:-0.5">−</button><span>${fontSize}px</span><span class="muted">${asciiGauge(fontSize, 11, 20)}</span><button class="cfg-step" type="button" data-step="size:0.5">+</button>`, cmd: "/size 15" },
        { id: "lh", label: d.cfgLh, valHtml: `<button class="cfg-step" type="button" data-step="lh:-0.05">−</button><span>${lineHeight.toFixed(2)}</span><span class="muted">${asciiGauge(lineHeight, 1.2, 1.85)}</span><button class="cfg-step" type="button" data-step="lh:0.05">+</button>`, cmd: "/lh 1.6" },
        { id: "lig", label: d.cfgLig, valHtml: `<span class="${ligOn ? "ok" : "muted"}">[ ${ligOn ? "ON" : "OFF"} ]</span>`, cmd: "/lig" },
        { id: "plumb", label: d.cfgPlumb, valHtml: `<span class="${plumbOn ? "ok" : "muted"}">[ ${plumbOn ? "ON" : "OFF"} ]</span>`, cmd: "/plumb" },
        { id: "split", label: d.cfgSplit, valHtml: `<span class="${splitOn ? "ok" : "muted"}">[ ${splitOn ? `ON · vs ${escapeHtml(fontB.name)}` : "OFF"} ]</span>`, cmd: "/compare" },
        { id: "lang", label: d.cfgLang, valHtml: `<span class="accent">${lang === "zh" ? "中文" : "English"}</span> <span class="muted">/ ${lang === "zh" ? "English" : "中文"}</span>`, cmd: "/lang" }
      ];

      configCursor = Math.max(0, Math.min(rows.length - 1, configCursor));
      tuiDock.innerHTML = `
        <div class="tui-head">
          <span class="tui-title">${escapeHtml(d.cfgTitle)}</span>
          <button class="meta-act" type="button" id="tuiCloseBtn">${escapeHtml(d.closeBtn)}</button>
        </div>
        <div class="tui-body">
          ${rows.map((r, i) => `
            <div class="cfg-row ${i === configCursor ? "active" : ""}" data-cfg-idx="${i}" data-cfg-id="${r.id}">
              <span class="picker-cursor">${i === configCursor ? "❯" : ""}</span>
              <span>${escapeHtml(r.label)}</span>
              <span class="cfg-val">${r.valHtml}</span>
              <span class="cfg-cmd">${r.cmd}</span>
            </div>
          `).join("")}
        </div>
        <div class="tui-foot"><span>${escapeHtml(d.cfgHint)}</span><span>★ ${selected.size}</span></div>
      `;

      document.getElementById("tuiCloseBtn").addEventListener("click", closeTui);
      tuiDock.querySelectorAll("[data-step]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const [k, delta] = btn.dataset.step.split(":");
          if (k === "size") setSize(fontSize + Number(delta));
          else if (k === "lh") setLineHeight(lineHeight + Number(delta));
          renderTui();
        });
      });
      tuiDock.querySelectorAll(".cfg-row").forEach((row) => {
        row.addEventListener("click", () => {
          configCursor = Number(row.dataset.cfgIdx);
          adjustConfigRow(row.dataset.cfgId, 1);
        });
      });
      return;
    }

    if (tuiMode === "preset") {
      const list = [
        ["cjk", d.presetCjkDesc],
        ["diff", d.presetDiffDesc],
        ["code", d.presetCodeDesc],
        ["glyphs", d.presetGlyphsDesc],
        ["custom", d.presetCustomDesc]
      ];
      presetCursor = Math.max(0, Math.min(list.length - 1, presetCursor));
      tuiDock.innerHTML = `
        <div class="tui-head">
          <span class="tui-title">${escapeHtml(d.presetTitle)}</span>
          <button class="meta-act" type="button" id="tuiCloseBtn">${escapeHtml(d.closeBtn)}</button>
        </div>
        <div class="tui-body">
          ${list.map(([k, desc], i) => `
            <button class="slash-row ${i === presetCursor ? "active" : ""}" type="button" data-pre="${k}">
              <span class="slash-cmd">${i === presetCursor ? "❯ " : "  "}${k}</span>
              <span class="slash-desc">${escapeHtml(desc)}</span>
            </button>
          `).join("")}
        </div>
        <div class="tui-foot"><span>${escapeHtml(d.presetHint)}</span><span>${preset}</span></div>
      `;
      document.getElementById("tuiCloseBtn").addEventListener("click", closeTui);
      tuiDock.querySelectorAll("[data-pre]").forEach((btn) => {
        btn.addEventListener("click", () => { setPreset(btn.dataset.pre); closeTui(); });
      });
      return;
    }

    if (tuiMode === "shortlist") {
      const picked = CATALOG.filter((f) => selected.has(f.name));
      const brewCmd = buildBrewOneLiner(false);
      tuiDock.innerHTML = `
        <div class="tui-head">
          <span class="tui-title">${escapeHtml(d.shortlistTitle)}</span>
          <button class="meta-act" type="button" id="tuiCloseBtn">${escapeHtml(d.closeBtn)}</button>
        </div>
        <div class="tui-body">
          <div class="shortlist-panel">
            ${picked.length ? `
              <div class="shortlist-items">
                ${picked.map((f) => `
                  <div class="shortlist-row">
                    <span>★ <strong>${escapeHtml(f.name)}</strong> <span class="log-muted">(${escapeHtml(f.metrics)} · ${checkInstalled(f) ? d.exportLocal : d.exportInstall})</span></span>
                    <button class="meta-act" type="button" data-rm="${escapeHtml(f.name)}">×</button>
                  </div>
                `).join("")}
              </div>
              ${brewCmd ? `<pre class="shortlist-brew-box">${escapeHtml(brewCmd)}</pre>` : ""}
              <div class="shortlist-acts">
                <button class="tui-primary-btn" id="tuiCopyBrewBtn" type="button" ${brewCmd ? "" : "disabled"}>${escapeHtml(d.copyBrewBtn)}</button>
                <button class="meta-act" id="tuiCopyListBtn" type="button">${escapeHtml(d.copyListBtn)}</button>
                <button class="meta-act" id="tuiClearBtn" type="button">${escapeHtml(d.clearBtn)}</button>
              </div>
            ` : `<span class="log-muted">${escapeHtml(d.shortlistEmpty)}</span>`}
          </div>
        </div>
      `;

      document.getElementById("tuiCloseBtn").addEventListener("click", closeTui);
      tuiDock.querySelectorAll("[data-rm]").forEach((btn) => {
        btn.addEventListener("click", () => togglePick(btn.dataset.rm, false));
      });
      const copyBrewBtn = document.getElementById("tuiCopyBrewBtn");
      if (copyBrewBtn) {
        copyBrewBtn.addEventListener("click", async () => {
          if (await copyText(brewCmd)) {
            copyBrewBtn.classList.add("is-copied");
            copyBrewBtn.textContent = d.copiedBrew;
            announce(d.copiedBrew);
            setTimeout(() => { if (tuiMode === "shortlist") renderTui(); }, 1400);
          }
        });
      }
      const copyListBtn = document.getElementById("tuiCopyListBtn");
      if (copyListBtn) {
        copyListBtn.addEventListener("click", async () => {
          if (await copyText(buildExportText())) {
            copyListBtn.classList.add("is-copied");
            copyListBtn.textContent = d.copiedList;
            announce(d.copiedList);
            setTimeout(() => { if (tuiMode === "shortlist") renderTui(); }, 1400);
          }
        });
      }
      const clearBtn = document.getElementById("tuiClearBtn");
      if (clearBtn) clearBtn.addEventListener("click", handleClearShortlist);
    }
  }

  function adjustConfigRow(id, dir) {
    if (id === "mode") {
      setSiteMode(siteMode === "day" ? "night" : "day", true);
    } else if (id === "theme") {
      const idx = TERM_THEME_KEYS.indexOf(ideSyntaxKey);
      setTerminalIdeTheme(TERM_THEME_KEYS[(idx + dir + TERM_THEME_KEYS.length) % TERM_THEME_KEYS.length]);
    } else if (id === "grid") setCellGrid(!cellGridOn);
    else if (id === "cjk") setCjkByIndex(cjkIdx + dir);
    else if (id === "size") setSize(fontSize + dir * 0.5);
    else if (id === "lh") setLineHeight(lineHeight + dir * 0.05);
    else if (id === "lig") setLigatures(!ligOn);
    else if (id === "plumb") setPlumb(!plumbOn);
    else if (id === "split") { splitOn = !splitOn; renderTerminalMain(false, false); }
    else if (id === "lang") setLang(lang === "zh" ? "en" : "zh");
    renderTui();
  }

  // =========================================================================
  // Slash Command Engine
  // =========================================================================

  function getGhostCompletion(val) {
    if (!val) return "";
    const hasSlash = val.startsWith("/");
    const parts = val.split(/\s+/);
    if (parts.length === 1) {
      const target = hasSlash ? parts[0].toLowerCase() : "/" + parts[0].toLowerCase();
      const hit = SLASH_LIST.find((c) => c.startsWith(target) && c !== target);
      if (!hit) return "";
      return hasSlash ? hit : hit.slice(1);
    }

    const cmd = (hasSlash ? parts[0] : "/" + parts[0]).toLowerCase();
    const arg = parts.slice(1).join(" ").toLowerCase();
    if (!arg) return "";

    let pool = [];
    if (["/font", "/compare", "/pick", "/unpick"].includes(cmd)) {
      pool = CATALOG.map((f) => slugOf(f));
      if (cmd === "/compare") pool.unshift("off", "reset", "sarasa");
      if (cmd === "/font") pool.unshift("next", "prev");
    } else if (cmd === "/theme") pool = [...TERM_THEME_KEYS, "day", "night", "next"];
    else if (cmd === "/ide") pool = IDE_LANGUAGES.map((l) => l.id);
    else if (cmd === "/lang") pool = ["zh", "en", "toggle"];
    else if (cmd === "/preset") pool = ["cjk", "diff", "code", "glyphs", "custom"];
    else if (cmd === "/cjk") pool = CJK_OPTIONS.map((o) => o.key);
    else if (cmd === "/lig" || cmd === "/plumb" || cmd === "/grid") pool = ["on", "off", "toggle"];
    else if (cmd === "/list") pool = ["indep", "iosevka", "classic", "local", "selected", "all"];

    const hit = pool.find((p) => p.startsWith(arg) && p !== arg);
    return hit ? `${parts[0]} ${hit}` : "";
  }

  function updateGhost() {
    const val = termInput.value;
    const comp = getGhostCompletion(val);
    if (comp && comp.toLowerCase().startsWith(val.toLowerCase())) {
      termGhost.textContent = val + comp.slice(val.length);
      termTabBadge.classList.add("visible");
    } else {
      termGhost.textContent = "";
      termTabBadge.classList.remove("visible");
    }
  }

  async function executeCommand(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return;
    cmdHistory.unshift(trimmed);
    if (cmdHistory.length > 50) cmdHistory.pop();
    historyIdx = -1;

    const tokens = trimmed.split(/\s+/);
    const cmd = tokens[0].replace(/^\//, "").toLowerCase();
    const args = tokens.slice(1);
    const argStr = args.join(" ");
    const zh = lang === "zh";

    if (cmd === "clear" || cmd === "cls") { termLog.innerHTML = ""; closeTui(); return; }
    if (cmd === "font" && !argStr) { openFontPicker("A", ""); return; }
    if (cmd === "config" && !argStr) { openConfigTui(); return; }
    if (cmd === "preset" && !argStr) { openPresetTui(); return; }
    if (cmd === "shortlist" || cmd === "export") { openShortlistTui(); return; }
    if (cmd === "ide") { closeTui(); setAppMode("ide", argStr); return; }

    closeTui();
    appendLog(`<span class="prompt-glyph">❯</span> ${escapeHtml(trimmed)}`, "log-cmd");

    if (cmd === "help" || cmd === "?") {
      const rows = SLASH_LIST.map((c) => [c, t().slashDocs[c]]);
      appendLogText(makeBoxTable(zh ? ["命令", "说明"] : ["Command", "Description"], rows, [12, 42]));
      return;
    }

    if (cmd === "config" && args.length >= 2) {
      await executeCommand(`/${args[0]} ${args.slice(1).join(" ")}`);
      return;
    }

    if (cmd === "font") {
      if (argStr === "next" || argStr === "prev") {
        const idx = CATALOG.findIndex((f) => f.name === fontA.name);
        setFontA(CATALOG[(idx + (argStr === "next" ? 1 : -1) + CATALOG.length) % CATALOG.length]);
        appendLogText(`✓ Font -> ${fontA.name} (${fontA.metrics})`, "log-ok");
        return;
      }
      const hit = findFontByQuery(argStr);
      if (!hit) {
        appendLogText(zh ? `✗ 未找到 "${argStr}"，正在打开 /font 选择器…` : `✗ "${argStr}" not found, opening /font picker…`, "log-warn");
        openFontPicker("A", argStr);
        return;
      }
      setFontA(hit);
      appendLogText(`✓ Terminal font -> ${hit.name} (${hit.metrics})`, "log-ok");
      return;
    }

    if (cmd === "compare") {
      if (!argStr) {
        splitOn = !splitOn;
        renderTerminalMain(false, true);
        appendLogText(splitOn ? `✓ Tmux split ON: ${fontA.name} ⇄ ${fontB.name}` : "✓ Tmux split OFF", "log-ok");
        return;
      }
      if (argStr === "off" || argStr === "close") {
        splitOn = false;
        renderTerminalMain(false, false);
        appendLogText("✓ Tmux split OFF", "log-muted");
        return;
      }
      if (argStr === "reset") {
        if (BASELINE) setFontB(BASELINE, true);
        appendLogText(`✓ Compare Pane 02 -> ${fontB.name}`, "log-ok");
        return;
      }
      const hit = findFontByQuery(argStr);
      if (hit) {
        setFontB(hit, true);
        appendLogText(`✓ Tmux split: ${fontA.name} ⇄ ${hit.name} (${hit.metrics})`, "log-ok");
        return;
      }
      if (args.length >= 2) {
        const hitA = findFontByQuery(args[0]);
        const hitB = findFontByQuery(args.slice(1).join(" "));
        if (hitA && hitB) {
          fontA = hitA;
          fontB = hitB;
          splitOn = true;
          renderTerminalMain(true, true);
          appendLogText(`✓ Tmux split: ${hitA.name} ⇄ ${hitB.name}`, "log-ok");
          return;
        }
      }
      appendLogText(`✗ "${argStr}" not found`, "log-err");
      return;
    }

    if (cmd === "swap") {
      [fontA, fontB] = [fontB, fontA];
      splitOn = true;
      renderTerminalMain(true, true);
      appendLogText(`✓ Swapped -> 01 ${fontA.name} | 02 ${fontB.name}`, "log-ok");
      return;
    }

    if (cmd === "theme") {
      const a = (argStr || "next").toLowerCase().replace(/\s+/g, "-");
      if (a === "day" || a === "light" || a === "google") {
        setSiteMode("day", true);
        appendLogText(`✓ Site Mode -> ${t().siteModeDay} (${currentTerminalTheme().name})`, "log-ok");
        return;
      }
      if (a === "night" || a === "dark" || a === "jetbrains") {
        setSiteMode("night", true);
        appendLogText(`✓ Site Mode -> ${t().siteModeNight} (${currentTerminalTheme().name})`, "log-ok");
        return;
      }
      let nextKey = null;
      if (IDE_THEMES[a]) nextKey = a;
      else if (a === "next" || a === "toggle") {
        const idx = TERM_THEME_KEYS.indexOf(ideSyntaxKey);
        nextKey = TERM_THEME_KEYS[(idx + 1) % TERM_THEME_KEYS.length];
      } else {
        const raw = argStr.toLowerCase();
        nextKey = TERM_THEME_KEYS.find((k) => k.startsWith(a) || IDE_THEMES[k].name.toLowerCase().startsWith(raw))
          || TERM_THEME_KEYS.find((k) => k.includes(a) || IDE_THEMES[k].name.toLowerCase().includes(raw));
      }
      if (!nextKey) {
        appendLogText(`Usage: /theme ${TERM_THEME_KEYS.join(" | ")} | day | night`, "log-warn");
        return;
      }
      setTerminalIdeTheme(nextKey);
      appendLogText(`✓ Terminal & IDE theme -> ${IDE_THEMES[nextKey].name}`, "log-ok");
      return;
    }

    if (cmd === "lang") {
      const a = (args[0] || "toggle").toLowerCase();
      const next = a === "zh" ? "zh" : a === "en" ? "en" : (lang === "zh" ? "en" : "zh");
      setLang(next);
      appendLogText(next === "zh" ? "✓ 语言已切换为简体中文" : "✓ Language switched to English", "log-ok");
      return;
    }

    if (cmd === "preset") {
      const a = (args[0] || "").toLowerCase();
      if (!setPreset(a)) { openPresetTui(); return; }
      appendLogText(`✓ Specimen preset -> ${a}`, "log-ok");
      return;
    }

    if (cmd === "size") {
      if (!setSize(args[0])) { appendLogText("Usage: /size <11-20>", "log-warn"); return; }
      appendLogText(`✓ Font size -> ${fontSize}px`, "log-ok");
      return;
    }

    if (cmd === "lh" || cmd === "leading") {
      if (!setLineHeight(args[0])) { appendLogText("Usage: /lh <1.2-1.85>", "log-warn"); return; }
      appendLogText(`✓ Line height -> ${lineHeight.toFixed(2)}`, "log-ok");
      return;
    }

    if (cmd === "cjk") {
      const a = (args[0] || "").toLowerCase();
      const idx = CJK_OPTIONS.findIndex((o) => o.key === a);
      if (idx < 0) { appendLogText("Usage: /cjk hiragino | sarasa | noto | pingfang | yahei", "log-warn"); return; }
      setCjkByIndex(idx);
      appendLogText(`✓ CJK fallback -> ${currentCjk().labelEn}`, "log-ok");
      return;
    }

    if (cmd === "lig") {
      const a = (args[0] || "toggle").toLowerCase();
      setLigatures(a === "on" ? true : a === "off" ? false : !ligOn);
      appendLogText(`✓ Ligatures -> ${ligOn ? "ON" : "OFF"}`, "log-ok");
      return;
    }

    if (cmd === "plumb") {
      const a = (args[0] || "toggle").toLowerCase();
      setPlumb(a === "on" ? true : a === "off" ? false : !plumbOn);
      appendLogText(`✓ 2:1 Plumb line -> ${plumbOn ? "ON" : "OFF"}`, "log-ok");
      return;
    }

    if (cmd === "grid") {
      const a = (args[0] || "toggle").toLowerCase();
      setCellGrid(a === "on" ? true : a === "off" ? false : !cellGridOn);
      appendLogText(`✓ Native Terminal Cell-Grid -> ${cellGridOn ? "ON" : "OFF (True Advance)"}`, "log-ok");
      return;
    }

    if (cmd === "pick") {
      const target = argStr ? findFontByQuery(argStr) : fontA;
      if (!target) { appendLogText(`✗ "${argStr}" not found`, "log-err"); return; }
      togglePick(target.name, argStr ? true : !selected.has(target.name));
      const nowOn = selected.has(target.name);
      appendLogText(nowOn ? `★ ${target.name} (${selected.size})` : `☆ Removed ${target.name} (${selected.size})`, nowOn ? "log-ok" : "log-muted");
      return;
    }

    if (cmd === "unpick") {
      const target = argStr ? findFontByQuery(argStr) : fontA;
      if (!target) { appendLogText(`✗ "${argStr}" not found`, "log-err"); return; }
      togglePick(target.name, false);
      appendLogText(`☆ Removed ${target.name} (${selected.size})`, "log-muted");
      return;
    }

    if (cmd === "brew") {
      const cmdStr = buildBrewOneLiner(true);
      if (!cmdStr) { appendLogText(zh ? "当前字体暂无 Homebrew cask 命令。" : "No Homebrew cask for current font.", "log-warn"); return; }
      const ok = await copyText(cmdStr);
      appendLogText(cmdStr, "log-ok");
      if (ok) appendLogText(zh ? "✓ 已复制到剪贴板" : "✓ Copied to clipboard", "log-muted");
      return;
    }

    if (cmd === "list" || cmd === "ls") {
      const scope = (args[0] || "indep").toLowerCase();
      let list = CATALOG;
      if (["indep", "iosevka", "classic"].includes(scope)) list = CATALOG.filter((f) => f.cat === scope);
      else if (scope === "local") list = CATALOG.filter((f) => checkInstalled(f));
      else if (scope === "selected") list = CATALOG.filter((f) => selected.has(f.name));
      if (!list.length) { appendLogText(zh ? "该分组暂无字体。" : "No fonts in this group.", "log-muted"); return; }
      const rows = list.slice(0, 14).map((f) => [
        (selected.has(f.name) ? "★ " : "  ") + f.name,
        f.metrics,
        checkInstalled(f) ? (zh ? "本机已装" : "installed") : (f.localOnly ? (zh ? "本机未装" : "local-only") : "WebFont")
      ]);
      appendLogText(makeBoxTable(zh ? ["字体名称", "字宽", "状态"] : ["Font", "Metrics", "Status"], rows, [26, 11, 10]));
      return;
    }

    if (cmd === "measure") {
      if (preset !== "cjk" && preset !== "diff") setPreset("cjk");
      setTimeout(() => {
        const sampleA = splitOn ? document.getElementById("splitSampleA") : document.getElementById("singleSample");
        const canvasA = splitOn ? document.getElementById("splitCanvasA") : document.getElementById("singleCanvas");
        const gA = measureDomGeometry(sampleA, canvasA);
        const fmt = (g) => !g ? "n/a" : (g.drift <= 0.25 ? `Δ ${g.drift.toFixed(2)}px (PASS 2:1)` : `Δ +${g.drift.toFixed(1)}px (DRIFT)`);
        const rows = [["01", fontA.name, fmt(gA)]];
        if (splitOn) {
          const gB = measureDomGeometry(document.getElementById("splitSampleB"), document.getElementById("splitCanvasB"));
          rows.push(["02", fontB.name, fmt(gB)]);
        }
        appendLogText(makeBoxTable(zh ? ["屏", "字体", "DOM 实测"] : ["Pane", "Font", "Measured"], rows, [4, 24, 22]), (gA && gA.drift <= 0.25) ? "log-ok" : "log-warn");
      }, 90);
      return;
    }

    appendLogText(zh ? `✗ 未知命令 "${tokens[0]}"，输入 /help 查看全部命令` : `✗ Unknown command "${tokens[0]}". Run /help.`, "log-err");
  }

  // =========================================================================
  // Wiring & Keyboard Navigation
  // =========================================================================

  function applyI18n() {
    const d = t();
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = d.pageTitle;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      if (typeof d[k] === "string") el.textContent = d[k];
    });
    const langSel = document.getElementById("langSelect");
    if (langSel) langSel.value = lang;
    termInput.placeholder = d.promptPlaceholder;
    document.getElementById("snackbarUndo").textContent = d.undo;
    updateSiteModeButton();
    populateTerminalThemeSelects();
    populateCjkSelect();
    populateRenderModeSelect();
    updateSideGuide();
    if (savedPopoverOpen) renderSavedPopover();
  }

  termInput.addEventListener("input", () => {
    const val = termInput.value;
    updateGhost();
    if (tuiMode === "font") {
      pickerFilter = val.replace(/^\/?(font|compare)\s*/i, "");
      pickerCursor = 0;
      renderTui();
      return;
    }
    if (val.startsWith("/") && !val.includes(" ")) {
      tuiMode = "slash";
      slashCursor = 0;
      renderTui();
    } else if (tuiMode === "slash") {
      closeTui();
    }
  });

  document.getElementById("termForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (tuiMode === "slash") {
      const hits = getSlashMatches();
      if (hits[slashCursor]) {
        const chosen = hits[slashCursor];
        termInput.value = "";
        updateGhost();
        closeTui();
        executeCommand(chosen);
        return;
      }
    }
    if (tuiMode === "font") {
      const items = getPickerItems();
      if (items[pickerCursor]) {
        if (pickerTarget === "A") setFontA(items[pickerCursor], true);
        else setFontB(items[pickerCursor], true);
      }
      termInput.value = "";
      updateGhost();
      closeTui();
      return;
    }
    if (tuiMode === "preset") {
      const keys = ["cjk", "diff", "code", "glyphs", "custom"];
      setPreset(keys[presetCursor] || "cjk");
      closeTui();
      return;
    }
    if (tuiMode === "config") {
      const ids = ["mode", "theme", "grid", "cjk", "size", "lh", "lig", "plumb", "split", "lang"];
      adjustConfigRow(ids[configCursor], 1);
      return;
    }
    const val = termInput.value;
    termInput.value = "";
    updateGhost();
    executeCommand(val);
  });

  termInput.addEventListener("keydown", (e) => {
    if (tuiMode === "slash") {
      const hits = getSlashMatches();
      if (e.key === "ArrowDown") { e.preventDefault(); slashCursor = (slashCursor + 1) % hits.length; renderTui(); return; }
      if (e.key === "ArrowUp") { e.preventDefault(); slashCursor = (slashCursor - 1 + hits.length) % hits.length; renderTui(); return; }
      if (e.key === "Tab" && hits[slashCursor]) { e.preventDefault(); termInput.value = hits[slashCursor] + " "; closeTui(); updateGhost(); return; }
    }
    if (tuiMode === "font") {
      const items = getPickerItems();
      if (e.key === "ArrowDown" && items.length) {
        e.preventDefault(); pickerCursor = (pickerCursor + 1) % items.length;
        if (pickerTarget === "A") setFontA(items[pickerCursor], false); else setFontB(items[pickerCursor], true);
        renderTui(); return;
      }
      if (e.key === "ArrowUp" && items.length) {
        e.preventDefault(); pickerCursor = (pickerCursor - 1 + items.length) % items.length;
        if (pickerTarget === "A") setFontA(items[pickerCursor], false); else setFontB(items[pickerCursor], true);
        renderTui(); return;
      }
      if (e.key === "Tab") {
        e.preventDefault();
        const tabs = ["all", "indep", "iosevka", "classic", "local", "picked"];
        pickerTab = tabs[(tabs.indexOf(pickerTab) + 1) % tabs.length];
        pickerCursor = 0;
        if (pickerTab === "classic" || pickerTab === "all") ensureBundle("classic");
        renderTui(); return;
      }
      if (e.key === " " && !termInput.value && items[pickerCursor]) { e.preventDefault(); togglePick(items[pickerCursor].name); return; }
    }
    if (tuiMode === "config") {
      const ids = ["mode", "theme", "grid", "cjk", "size", "lh", "lig", "plumb", "split", "lang"];
      if (e.key === "ArrowDown") { e.preventDefault(); configCursor = (configCursor + 1) % ids.length; renderTui(); return; }
      if (e.key === "ArrowUp") { e.preventDefault(); configCursor = (configCursor - 1 + ids.length) % ids.length; renderTui(); return; }
      if (e.key === "ArrowRight") { e.preventDefault(); adjustConfigRow(ids[configCursor], 1); return; }
      if (e.key === "ArrowLeft") { e.preventDefault(); adjustConfigRow(ids[configCursor], -1); return; }
    }
    if (tuiMode === "preset") {
      const keys = ["cjk", "diff", "code", "glyphs", "custom"];
      if (e.key === "ArrowDown") { e.preventDefault(); presetCursor = (presetCursor + 1) % keys.length; setPreset(keys[presetCursor]); renderTui(); return; }
      if (e.key === "ArrowUp") { e.preventDefault(); presetCursor = (presetCursor - 1 + keys.length) % keys.length; setPreset(keys[presetCursor]); renderTui(); return; }
    }

    if (e.key === "Tab" || (e.key === "ArrowRight" && termInput.selectionStart === termInput.value.length && termGhost.textContent)) {
      const comp = getGhostCompletion(termInput.value);
      if (comp) { e.preventDefault(); termInput.value = comp + (comp.includes(" ") ? "" : " "); updateGhost(); }
    } else if (e.key === "ArrowUp" && !tuiMode) {
      if (!cmdHistory.length) return;
      e.preventDefault(); historyIdx = Math.min(cmdHistory.length - 1, historyIdx + 1);
      termInput.value = cmdHistory[historyIdx]; updateGhost();
    } else if (e.key === "ArrowDown" && !tuiMode) {
      if (!cmdHistory.length) return;
      e.preventDefault(); historyIdx = Math.max(-1, historyIdx - 1);
      termInput.value = historyIdx === -1 ? "" : cmdHistory[historyIdx]; updateGhost();
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "l") {
      e.preventDefault(); termLog.innerHTML = "";
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (savedPopoverOpen) { closeSavedPopover(); return; }
      if (tuiMode) { closeTui(); termInput.value = ""; updateGhost(); }
      else if (document.activeElement === termInput) termInput.blur();
    } else if ((e.metaKey || e.ctrlKey) && e.key === "1") {
      e.preventDefault(); setAppMode("terminal");
    } else if ((e.metaKey || e.ctrlKey) && e.key === "2") {
      e.preventDefault(); setAppMode("ide");
    } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (appMode === "ide") setAppMode("terminal");
      termInput.focus(); openFontPicker("A", "");
    } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "b") {
      e.preventDefault();
      splitOn = !splitOn;
      if (appMode === "ide") renderIde(); else renderTerminalMain(false, true);
    } else if (e.key === "/" && appMode === "terminal" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "")) {
      e.preventDefault(); termInput.focus(); termInput.value = "/"; tuiMode = "slash"; slashCursor = 0; updateGhost(); renderTui();
    }
  });

  // Top nav & Side Guide controls
  document.getElementById("modeSeg").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-mode]");
    if (btn) setAppMode(btn.dataset.mode);
  });
  window.addEventListener("hashchange", () => setAppMode(window.location.hash === "#ide" ? "ide" : "terminal"));

  document.getElementById("siteModeBtn").addEventListener("click", () => setSiteMode(siteMode === "day" ? "night" : "day", true));
  document.getElementById("langSelect").addEventListener("change", (e) => setLang(e.target.value));
  document.getElementById("guideThemeSelect").addEventListener("change", (e) => setTerminalIdeTheme(e.target.value));
  document.getElementById("guideCjkSelect").addEventListener("change", (e) => setCjkByIndex(Number(e.target.value)));
  document.getElementById("guideRenderSelect").addEventListener("change", (e) => setCellGrid(e.target.value === "grid"));
  document.getElementById("tbShortlistBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    toggleSavedPopover();
  });
  document.addEventListener("click", (e) => {
    if (savedPopoverOpen && !document.getElementById("savedWrap").contains(e.target)) {
      closeSavedPopover();
    }
  });

  // Side Guide actions
  document.getElementById("guidePrevBtn").addEventListener("click", () => {
    const idx = CATALOG.findIndex((f) => f.name === fontA.name);
    setFontA(CATALOG[(idx - 1 + CATALOG.length) % CATALOG.length]);
  });
  document.getElementById("guideNextBtn").addEventListener("click", () => {
    const idx = CATALOG.findIndex((f) => f.name === fontA.name);
    setFontA(CATALOG[(idx + 1) % CATALOG.length]);
  });
  document.getElementById("guidePickBtn").addEventListener("click", () => togglePick(fontA.name));
  document.getElementById("guideBrewBtn").addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    if (await copyText(btn.dataset.cmd)) {
      btn.classList.add("is-copied");
      btn.textContent = t().copied;
      setTimeout(() => { btn.classList.remove("is-copied"); btn.textContent = t().copyBrew; }, 1300);
    }
  });
  document.getElementById("guideSplitBtn").addEventListener("click", () => {
    splitOn = !splitOn;
    if (appMode === "ide") renderIde();
    else renderTerminalMain(false, true);
  });
  document.getElementById("guideCmdList").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-run]");
    if (!btn) return;
    executeCommand(btn.dataset.run);
    termInput.focus();
  });

  // IDE controls
  document.getElementById("idePrevFontBtn").addEventListener("click", () => {
    const idx = CATALOG.findIndex((f) => f.name === fontA.name);
    setFontA(CATALOG[(idx - 1 + CATALOG.length) % CATALOG.length]);
  });
  document.getElementById("ideNextFontBtn").addEventListener("click", () => {
    const idx = CATALOG.findIndex((f) => f.name === fontA.name);
    setFontA(CATALOG[(idx + 1) % CATALOG.length]);
  });
  document.getElementById("ideFontASelect").addEventListener("change", (e) => {
    const f = CATALOG.find((x) => x.name === e.target.value);
    if (f) setFontA(f);
  });
  document.getElementById("ideFontBSelect").addEventListener("change", (e) => {
    const f = CATALOG.find((x) => x.name === e.target.value);
    if (f) setFontB(f, true);
  });
  document.getElementById("ideSplitBtn").addEventListener("click", () => { splitOn = !splitOn; renderIde(); });
  document.getElementById("ideSyntaxSelect").addEventListener("change", (e) => {
    setTerminalIdeTheme(e.target.value);
  });
  document.getElementById("ideSizeDown").addEventListener("click", () => setSize(fontSize - 0.5));
  document.getElementById("ideSizeUp").addEventListener("click", () => setSize(fontSize + 0.5));
  document.getElementById("ideLigBtn").addEventListener("click", () => setLigatures(!ligOn));
  document.getElementById("ideToTermBtn").addEventListener("click", () => setAppMode("terminal"));

  const onSelectIdeLang = (e) => {
    const btn = e.target.closest("[data-lang-id]");
    if (!btn) return;
    ideLangId = btn.dataset.langId;
    localStorage.setItem("mono_ide_lang", ideLangId);
    renderIde();
  };
  document.getElementById("ideFileList").addEventListener("click", onSelectIdeLang);
  document.getElementById("ideTabs").addEventListener("click", onSelectIdeLang);

  const scrollA = document.getElementById("ideScrollA");
  const scrollB = document.getElementById("ideScrollB");
  let syncingScroll = false;
  scrollA.addEventListener("scroll", () => { if (!splitOn || syncingScroll) return; syncingScroll = true; scrollB.scrollTop = scrollA.scrollTop; syncingScroll = false; });
  scrollB.addEventListener("scroll", () => { if (!splitOn || syncingScroll) return; syncingScroll = true; scrollA.scrollTop = scrollB.scrollTop; syncingScroll = false; });

  document.getElementById("customInput").addEventListener("input", () => { if (preset === "custom") renderTerminalMain(false, false); });
  document.getElementById("customDoneBtn").addEventListener("click", () => setPreset("cjk"));

  // Snackbar undo
  const snackbarEl = document.getElementById("snackbar");
  const snackbarMsg = document.getElementById("snackbarMsg");
  const snackbarUndo = document.getElementById("snackbarUndo");
  let snackbarTimer = null;
  let clearedSelection = [];

  const hideSnackbar = () => { snackbarEl.classList.remove("show"); if (snackbarTimer) { clearTimeout(snackbarTimer); snackbarTimer = null; } };
  const showSnackbar = (msg) => {
    snackbarMsg.textContent = msg;
    snackbarUndo.textContent = t().undo;
    snackbarEl.classList.add("show");
    if (snackbarTimer) clearTimeout(snackbarTimer);
    snackbarTimer = setTimeout(hideSnackbar, 6000);
  };
  snackbarUndo.addEventListener("click", () => {
    clearedSelection.forEach((n) => selected.add(n));
    try { localStorage.setItem(SEL_KEY, JSON.stringify([...selected])); } catch {}
    hideSnackbar(); renderTerminalMain(false, false); if (appMode === "ide") renderIde(); if (tuiMode === "shortlist") renderTui(); if (savedPopoverOpen) renderSavedPopover();
  });
  const handleClearShortlist = () => {
    if (!selected.size) return;
    clearedSelection = [...selected]; selected.clear();
    try { localStorage.setItem(SEL_KEY, JSON.stringify([])); } catch {}
    renderTerminalMain(false, false); if (appMode === "ide") renderIde(); if (tuiMode === "shortlist") renderTui(); if (savedPopoverOpen) renderSavedPopover();
    showSnackbar(t().clearedNotice);
  };

  window.addEventListener("resize", scheduleMeasure);
  if (document.fonts && document.fonts.addEventListener) {
    document.fonts.addEventListener("loadingdone", scheduleMeasure);
  }
  if (!isLocalInstalled("Hiragino Sans GB") && !isLocalInstalled("Sarasa Term SC")) {
    ensureBundle("noto");
  }

  populateIdeSelects();
  applySiteModeTokens();
  applyTerminalIdeThemeTokens();
  applyI18n();
  setAppMode(appMode);
  setTimeout(scheduleMeasure, 1100);
})();
