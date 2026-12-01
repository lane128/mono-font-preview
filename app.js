(() => {
  const CATALOG = window.FONT_CATALOG;
  const BASELINE = CATALOG.find((x) => x.baseline);
  const STAGE_POOL = CATALOG.filter((x) => !x.baseline);
  const SEL_KEY = "mono_gallery_selected_v1";

  const I18N = {
    zh: {
      skipToMain: "跳至主内容",
      searchAriaLabel: "搜索等宽字体名称或风格",
      railCatLabel: "字体分类",
      railTypeLabel: "排版与筛选项",
      catIndep: "独立 0.500em 严选",
      catIosevka: "Iosevka 全变体",
      catClassic: "经典 0.55–0.62em 对照",
      catAll: "全部精选字体",
      stageTitle: "经纬对照舞台",
      stageSub: "左侧可切换任意字体，与 Sarasa Term SC 基准同屏实测右框线",
      plumbOn: "经纬铅垂线",
      plumbOff: "铅垂线已关",
      stageSelect: "加入清单",
      stageSelected: "已在清单",
      searchPlaceholder: "搜索字体、SS14、Pragmata…",
      presetCjk: "中英混排",
      presetDiff: "SS 差异字形",
      presetCode: "终端代码",
      presetGlyphs: "易混字符",
      presetCustom: "自定义",
      cjkLabel: "中文字体回退",
      sizeLabel: "字号 Size",
      lhLabel: "行高 Leading",
      ligLabel: "代码连字",
      stateOn: "开",
      stateOff: "关",
      onlySelected: "仅看已选",
      cols1: "单栏",
      cols2: "双栏",
      themeLight: "日间",
      themeDark: "夜间",
      telAligned: "实测锁齐",
      telLocal: "本机已装",
      shortlistTitle: "已选清单",
      railHint: "勾选卡片收集字体，自动汇总 brew 安装命令",
      railCopyBrew: "复制 brew 命令",
      railCopiedBrew: "已复制命令",
      viewList: "查看完整清单",
      localBadge: "本机已装",
      webBadge: "WebFont",
      fallbackBadge: "本机未装",
      baselineBadge: "对照基准",
      loading: "测量中…",
      aligned: (px) => `Δ ${px}px`,
      drift: (px) => `Δ +${px}px`,
      fidelityOk: "2:1 锁齐",
      fidelityWarn: "右缘偏移",
      previewOnStage: "上台对比",
      onStage: "正在对照",
      copyBrew: "复制 brew",
      copied: "已复制",
      clearAll: "清空",
      copyList: "复制完整清单",
      copiedList: "已复制清单",
      copyBrewAll: "复制一行 brew",
      copiedBrewAll: "已复制命令",
      exportTitle: "已选字体清单与安装命令",
      exportSub: "可直接复制发给 AI 或保存备忘，也可一键复制合并后的 Homebrew 安装命令",
      exportAria: "已选字体清单与安装命令",
      clearedNotice: "已清空已选清单，可撤销",
      undo: "撤销",
      removeFont: (name) => `从清单移除 ${name}`,
      exportPlaceholder: "勾选上方任意字体后，这里会自动生成包含名称、字宽、本机状态与 brew 命令的清单。",
      emptyFiltered: "当前搜索条件下没有匹配的字体，可尝试清空搜索词或切换「全部精选字体」。",
      emptySelected: "清单还是空的。关闭「仅看已选」后点击任意字卡左上角勾选框即可收集。",
      secIndep: "独立设计的 0.500em 英文字体",
      secIndepSub: "ASCII 与制表符均为 0.500em，配冬青黑体或 Sarasa 可达 ≤0.05px 零漂移",
      secIosevkaStruct: "Iosevka 基础结构变体",
      secIosevkaStructSub: "Default、Slab、Curly (ss20)、Curly Slab 与 Google Fonts Charon Mono",
      secIosevkaSs: "Iosevka 官方风格集 (SS01–SS18)",
      secIosevkaSsSub: "全部严格 0.500em，复刻主流经典编程字形",
      secClassic: "经典编程字体对照（非 0.500em）",
      secClassicSub: "0.55–0.62em 宽字距，直观对照中英混排时的右框线偏移",
      secBaseline: "对照基准",
      secBaselineSub: "Sarasa Term SC（原生 2:1 融合标尺）",
      cjkOptHiragino: "冬青黑体 GB（0.05px）",
      cjkOptSarasa: "Sarasa Term SC（0.05px）",
      cjkOptNoto: "Noto Sans SC（在线）",
      cjkOptPingFang: "PingFang SC（~1.005em）",
      cjkOptYaHei: "微软雅黑（Windows）",
      exportHeader: (n, cjk) => `已选中 ${n} 款字体（中文回退：${cjk}）：`,
      exportLocal: "本机已装",
      exportInstall: "需安装"
    },
    en: {
      skipToMain: "Skip to main content",
      searchAriaLabel: "Search monospace fonts or styles",
      railCatLabel: "Categories",
      railTypeLabel: "Typography & filters",
      catIndep: "Independent 0.500em",
      catIosevka: "Iosevka Family",
      catClassic: "Classic 0.55–0.62em",
      catAll: "All Curated Fonts",
      stageTitle: "Warp-Weft Comparison Stage",
      stageSub: "Compare any candidate side by side against Sarasa Term SC with live border measurement",
      plumbOn: "Plumb thread",
      plumbOff: "Thread off",
      stageSelect: "Shortlist",
      stageSelected: "Shortlisted",
      searchPlaceholder: "Search font or style (SS14, Pragmata…)",
      presetCjk: "CJK Grid",
      presetDiff: "SS Diff",
      presetCode: "Terminal",
      presetGlyphs: "Glyphs",
      presetCustom: "Custom",
      cjkLabel: "CJK fallback",
      sizeLabel: "Size",
      lhLabel: "Leading",
      ligLabel: "Ligatures",
      stateOn: "On",
      stateOff: "Off",
      onlySelected: "Shortlist only",
      cols1: "1 col",
      cols2: "2 cols",
      themeLight: "Day",
      themeDark: "Night",
      telAligned: "Locked 2:1",
      telLocal: "Installed",
      shortlistTitle: "Shortlist",
      railHint: "Check cards to build an exportable Homebrew cask command",
      railCopyBrew: "Copy brew command",
      railCopiedBrew: "Copied",
      viewList: "Export",
      localBadge: "Installed",
      webBadge: "Webfont",
      fallbackBadge: "Not installed",
      baselineBadge: "Baseline",
      loading: "Measuring…",
      aligned: (px) => `Δ ${px}px`,
      drift: (px) => `Δ +${px}px`,
      fidelityOk: "2:1 lock",
      fidelityWarn: "Edge drift",
      previewOnStage: "Compare",
      onStage: "On stage",
      copyBrew: "Copy brew",
      copied: "Copied",
      clearAll: "Clear",
      copyList: "Copy list",
      copiedList: "Copied list",
      copyBrewAll: "Copy brew one-liner",
      copiedBrewAll: "Copied command",
      exportTitle: "Selected fonts & Homebrew install",
      exportSub: "Copy the formatted summary or a combined Homebrew cask installation command",
      exportAria: "Selected fonts and install commands",
      clearedNotice: "Shortlist cleared — undo available",
      undo: "Undo",
      removeFont: (name) => `Remove ${name} from shortlist`,
      exportPlaceholder: "Check any font above to generate a formatted list with metrics and Homebrew commands.",
      emptyFiltered: "No fonts match your search. Clear the query or switch to All Curated Fonts.",
      emptySelected: "Your shortlist is empty. Turn off Shortlist only to browse and check fonts.",
      secIndep: "Independent 0.500em monospaces",
      secIndepSub: "Both ASCII and box-drawing glyphs measure 0.500em for zero-drift 2:1 grids",
      secIosevkaStruct: "Iosevka structural cuts",
      secIosevkaStructSub: "Default, Slab, Curly (ss20), Curly Slab, and Google Fonts Charon Mono",
      secIosevkaSs: "Iosevka stylistic sets (SS01–SS18)",
      secIosevkaSsSub: "Strict 0.500em geometry echoing classic programming typefaces",
      secClassic: "Classic coding reference (non-0.500em)",
      secClassicSub: "0.55–0.62em widths included for direct CJK border-drift inspection",
      secBaseline: "Reference baseline",
      secBaselineSub: "Sarasa Term SC (native 2:1 composite benchmark)",
      cjkOptHiragino: "Hiragino Sans GB (0.05px)",
      cjkOptSarasa: "Sarasa Term SC (0.05px)",
      cjkOptNoto: "Noto Sans SC (Web)",
      cjkOptPingFang: "PingFang SC (~1.005em)",
      cjkOptYaHei: "Microsoft YaHei (Win)",
      exportHeader: (n, cjk) => `Selected ${n} monospace font(s) (CJK fallback: ${cjk}):`,
      exportLocal: "installed",
      exportInstall: "install"
    }
  };

  const SUN_SVG = `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="8" cy="8" r="2.8"/><path d="M8 1.6v1.5M8 12.9v1.5M1.6 8h1.5M12.9 8h1.5M3.5 3.5l1.1 1.1M11.4 11.4l1.1 1.1M12.5 3.5l-1.1 1.1M4.6 11.4l-1.1 1.1"/></svg>`;
  const MOON_SVG = `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M13 9.7A5.2 5.2 0 0 1 6.3 3a5.3 5.3 0 1 0 6.7 6.7Z"/></svg>`;
  const CHECK_SVG = `<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 8.4 6.4 11.6 12.8 4.8"/></svg>`;
  const PLUS_SVG = `<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M8 3.2v9.6M3.2 8h9.6"/></svg>`;
  const COMPARE_SVG = `<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5v11M3 5.5h3v5H3zM10 5.5h3v5h-3z"/></svg>`;
  const COPY_SVG = `<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="7.5" height="8" rx="1.4"/><path d="M10.5 5.5V3.8A1.3 1.3 0 0 0 9.2 2.5H4.3A1.3 1.3 0 0 0 3 3.8v6.9A1.3 1.3 0 0 0 4.3 12h1.2"/></svg>`;
  const CLOSE_SVG = `<svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M4.5 4.5l7 7M11.5 4.5l-7 7"/></svg>`;

  const CLASSIC_GF_URL = "https://fonts.googleapis.com/css2?family=Google+Sans+Code:wght@300..800&family=Cascadia+Mono:ital,wght@0,400;0,700;1,400&family=Fira+Code:wght@400;600;700&family=Geist+Mono:wght@400;600;700&family=IBM+Plex+Mono:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:ital,wght@0,400;0,700;1,400&family=Roboto+Mono:ital,wght@0,400;0,700;1,400&family=Source+Code+Pro:ital,wght@0,400;0,700;1,400&family=Victor+Mono:ital,wght@0,400;0,700;1,400&display=swap";
  const NOTO_SC_GF_URL = "https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700&display=swap";
  const loadedBundles = new Set();
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const prefersReducedMotion = () => motionQuery.matches;
  const scrollBehavior = () => (prefersReducedMotion() ? "auto" : "smooth");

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
    const fams = item.latin.split(",").map((s) => s.trim().replace(/^['"]|['"]$/g, ""));
    for (const f of document.fonts) {
      if (f.status === "loading" && fams.includes(f.family.replace(/^['"]|['"]$/g, ""))) return true;
    }
    return false;
  }

  // State
  const selected = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(SEL_KEY) || "[]");
    if (Array.isArray(saved)) saved.forEach((n) => selected.add(n));
  } catch {}

  let lang = localStorage.getItem("mono_gallery_lang") || (navigator.language?.startsWith("zh") ? "zh" : "en");
  let theme = localStorage.getItem("mono_gallery_theme") || (window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  let activeCat = "indep";
  let preset = "cjk";
  let cjk = "'Hiragino Sans GB', 'Noto Sans SC'";
  let query = "";
  let onlySel = false;
  let ligOn = true;
  let plumbOn = true;
  let twoCol = true;
  let renderedChips = new Set();
  let lastSelectedCount = 0;
  let stagedFont = STAGE_POOL.find((f) => f.cat === "indep" && checkInstalled(f)) || STAGE_POOL[0];

  document.body.dataset.theme = theme;
  document.documentElement.dataset.theme = theme;
  updateThemeMeta();

  function updateThemeMeta() {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#101933" : "#f4efe4");
  }

  function t() { return I18N[lang]; }
  function familyOf(item) { return item.fixedFamily || `${item.latin}, ${cjk}, monospace`; }
  function escapeHtml(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  function getPresetHtml() {
    if (preset === "custom") return escapeHtml(document.getElementById("customInput").value || "");
    if (preset === "cjk") {
      return `<span class="tk-muted">┌────────────────┬──────────┬──────────┐</span>
<span class="tk-muted">│</span> <span class="tk-bold">服务名称</span>       <span class="tk-muted">│</span> <span class="tk-bold">状态</span>     <span class="tk-muted">│</span> <span class="tk-bold">延迟</span>     <span class="tk-muted">│</span>
<span class="tk-muted">├────────────────┼──────────┼──────────┤</span>
<span class="tk-muted">│</span> api-gateway    <span class="tk-muted">│</span> <span class="tk-ok">运行中</span>   <span class="tk-muted">│</span>   18.4ms <span class="tk-muted">│</span>
<span class="tk-muted">│</span> proxy-lax-pro  <span class="tk-muted">│</span> <span class="tk-ok">在线</span>     <span class="tk-muted">│</span>  142.0ms <span class="tk-muted">│</span>
<span class="tk-muted">│</span> worker-sync    <span class="tk-muted">│</span> <span class="tk-warn">重试中</span>   <span class="tk-muted">│</span>  310.5ms <span class="tk-muted">│</span>
<span class="tk-muted">│</span> 中英a1混排测试 <span class="tk-muted">│</span> <span class="tk-accent">OK正常</span>   <span class="tk-muted">│</span>    9.2ms <span class="tk-muted">│</span>
<span class="tk-muted">└────────────────┴──────────┴──────────┘</span>`;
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
      const comment = lang === "en" ? "# terminal size check" : "# 终端字号对比";
      return `<span class="tk-accent">~/studio</span> <span class="tk-kw">main *</span> <span class="tk-muted">$</span> npm test
<span class="tk-pass">PASS</span> src/grid.test.ts <span class="tk-muted">(3ms)</span>
<span class="tk-ok">ok</span> 2:1 CJK alignment verified  <span class="tk-accent">->  !=  >=  <=  ===  =></span>

<span class="tk-kw tk-bold">def</span> <span class="tk-accent">align</span>(xs: <span class="tk-warn">list</span>[<span class="tk-warn">int</span>]) -> <span class="tk-warn">int</span>:
    <span class="tk-ok tk-italic">"""Measure cell width cleanly (0O 1lI g9q)."""</span>
    <span class="tk-kw">return</span> <span class="tk-accent">sum</span>(x <span class="tk-kw">for</span> x <span class="tk-kw">in</span> xs)

<span class="tk-err">-const size = 13</span>
<span class="tk-ok">+const size = 14  ${comment}</span>`;
    }
    return `<span class="tk-muted">${lang === "en" ? "Ambiguous:" : "易混字符:"}</span> <span class="tk-bold">0O o0  1lI |!  5S  2Z  8B  g9q  rn m</span>
<span class="tk-muted">${lang === "en" ? "Brackets: " : "括号符号:"}</span> () [] {} <> «» "" '' \`\` ~ ^ @ # $ % &amp; *
<span class="tk-muted">${lang === "en" ? "Operators:" : "运算箭头:"}</span> == === != !== <= >= => -> <- <-> :: ...
<span class="tk-muted">${lang === "en" ? "Numerals: " : "数字对齐:"}</span> 0123456789  192.168.10.254:8443  0xDEADBEEF
<span class="tk-muted">${lang === "en" ? "Italic:   " : "斜体对比:"}</span> <span class="tk-italic">The quick brown fox jumps over 0123456789 lazy dogs.</span>
<span class="tk-muted">${lang === "en" ? "Bold:     " : "粗体对比:"}</span> <span class="tk-bold">The quick brown fox jumps over 0123456789 lazy dogs.</span>`;
  }

  // Live DOM border measurement + right-edge warp plumb-thread coordinates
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
        cur.push({ left: rect.left, center: rect.left + rect.width / 2 });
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

    let threadX = null, driftSpan = 0;
    if (relCanvas) {
      const box = relCanvas.getBoundingClientRect();
      threadX = minRight - box.left + relCanvas.scrollLeft;
      driftSpan = Math.max(0, maxRight - minRight);
    }
    return { drift, threadX, driftSpan };
  }

  async function copyText(text, fallbackTa) {
    if (!text) return false;
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      if (fallbackTa) { fallbackTa.focus(); fallbackTa.select(); document.execCommand("copy"); return true; }
      return false;
    }
  }

  const liveStatusEl = document.getElementById("liveStatus");
  function announce(msg) {
    if (!liveStatusEl) return;
    liveStatusEl.textContent = "";
    setTimeout(() => { liveStatusEl.textContent = msg; }, 40);
  }

  function buildExportText() {
    const d = t();
    const picked = CATALOG.filter((f) => selected.has(f.name));
    if (!picked.length) return "";
    const cjkLabel = cjk.split(",")[0].replace(/'/g, "").trim();
    return [
      d.exportHeader(picked.length, cjkLabel),
      ...picked.map((f, i) => {
        const st = checkInstalled(f) ? d.exportLocal : d.exportInstall;
        const code = f.code && f.code !== "baseline" ? ` [${f.code}]` : "";
        const cmd = f.brew ? ` | ${f.brew}` : "";
        return `${i + 1}. ${f.name}${code} (${f.metrics}, ${st})${cmd}`;
      })
    ].join("\n");
  }

  function buildBrewOneLiner() {
    const casks = CATALOG.filter((f) => selected.has(f.name) && f.cask).map((f) => f.cask);
    if (!casks.length) return "";
    return `brew install --cask ${[...new Set(casks)].join(" ")}`;
  }

  function populateStageSelect() {
    const sel = document.getElementById("stageSelect");
    sel.innerHTML = "";
    STAGE_POOL.forEach((f) => {
      const opt = document.createElement("option");
      opt.value = f.name;
      opt.textContent = f.name;
      if (f.name === stagedFont.name) opt.selected = true;
      sel.appendChild(opt);
    });
  }

  function renderStage(animateSwap = false) {
    const d = t();
    if (stagedFont.cat === "classic") ensureBundle("classic");
    const html = getPresetHtml();
    document.getElementById("stageLeftName").textContent = stagedFont.name;
    document.getElementById("stageLeftMetric").textContent = stagedFont.metrics;
    const installed = checkInstalled(stagedFont);
    const originEl = document.getElementById("stageLeftOrigin");
    originEl.textContent = installed ? d.localBadge : (stagedFont.localOnly ? d.fallbackBadge : d.webBadge);
    originEl.className = "pane-origin" + (installed ? " local" : "");
    document.getElementById("stageSelect").value = stagedFont.name;

    const leftEl = document.getElementById("stageLeftSample");
    const rightEl = document.getElementById("stageRightSample");
    const swap = animateSwap && !prefersReducedMotion();
    if (swap) {
      leftEl.classList.add("stage-swap");
      void leftEl.offsetWidth;
    } else {
      leftEl.classList.remove("stage-swap");
    }
    leftEl.style.fontFamily = familyOf(stagedFont);
    rightEl.style.fontFamily = familyOf(BASELINE);
    leftEl.innerHTML = html;
    rightEl.innerHTML = html;
    if (swap) {
      const swapId = (leftEl._swapId = (leftEl._swapId || 0) + 1);
      const finish = () => {
        if (leftEl._swapId === swapId) leftEl.classList.remove("stage-swap");
      };
      requestAnimationFrame(() => requestAnimationFrame(finish));
      setTimeout(finish, 240);
    }
    syncStageSelectBtn();
  }

  function syncStageSelectBtn() {
    const d = t();
    const btn = document.getElementById("stageSelectToggle");
    const on = selected.has(stagedFont.name);
    btn.classList.toggle("active", on);
    btn.setAttribute("aria-pressed", String(on));
    btn.innerHTML = `${on ? CHECK_SVG : PLUS_SVG}<span>${on ? d.stageSelected : d.stageSelect}</span>`;
  }

  function applyI18n() {
    const d = t();
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      if (typeof d[k] === "string") el.textContent = d[k];
    });

    const themeSeg = document.getElementById("themeSeg");
    themeSeg.dataset.pos = theme === "light" ? "0" : "1";
    themeSeg.querySelectorAll("button").forEach((b) => {
      const on = b.dataset.themeVal === theme;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", String(on));
    });

    const langSeg = document.getElementById("langSeg");
    langSeg.dataset.pos = lang === "zh" ? "0" : "1";
    langSeg.querySelectorAll("button").forEach((b) => {
      const on = b.dataset.lang === lang;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", String(on));
    });

    document.getElementById("mobileLangBtn").textContent = lang === "zh" ? "EN" : "中文";
    document.getElementById("mobileThemeBtn").innerHTML = theme === "light" ? `${MOON_SVG}<span>${d.themeDark}</span>` : `${SUN_SVG}<span>${d.themeLight}</span>`;

    const searchEl = document.getElementById("searchInput");
    searchEl.placeholder = d.searchPlaceholder;
    searchEl.setAttribute("aria-label", d.searchAriaLabel);
    document.getElementById("plumbLabel").textContent = plumbOn ? d.plumbOn : d.plumbOff;
    document.getElementById("ligState").textContent = ligOn ? d.stateOn : d.stateOff;
    document.getElementById("onlySelLabel").textContent = `${d.onlySelected} (${selected.size})`;
    document.getElementById("onlySelState").textContent = onlySel ? d.stateOn : d.stateOff;

    document.getElementById("railCopyBrewBtn").textContent = d.railCopyBrew;
    document.getElementById("railViewBtn").textContent = d.viewList;
    document.getElementById("clearPanelBtn").textContent = d.clearAll;
    document.getElementById("copyPanelBtn").textContent = d.copyList;
    document.getElementById("copyBrewAllBtn").textContent = d.copyBrewAll;
    document.getElementById("exportOut").placeholder = d.exportPlaceholder;
    document.getElementById("exportOut").setAttribute("aria-label", d.exportAria);
    document.getElementById("snackbarUndo").textContent = d.undo;
    syncStageSelectBtn();
  }

  function updateCounts() {
    document.querySelector('[data-count="indep"]').textContent = CATALOG.filter((x) => x.cat === "indep").length;
    document.querySelector('[data-count="iosevka"]').textContent = CATALOG.filter((x) => x.cat === "iosevka").length;
    document.querySelector('[data-count="classic"]').textContent = CATALOG.filter((x) => x.cat === "classic").length;
    document.querySelector('[data-count="all"]').textContent = CATALOG.length;
    const localTotal = CATALOG.filter((x) => checkInstalled(x)).length;
    document.getElementById("telLocalVal").textContent = `${localTotal} / ${CATALOG.length}`;
  }

  function filtered() {
    const q = query.trim().toLowerCase();
    return CATALOG.filter((item) => {
      if (onlySel && !selected.has(item.name)) return false;
      if (!onlySel && activeCat !== "all" && item.cat !== activeCat && !(item.baseline && !q)) return false;
      if (q) {
        const hay = `${item.name} ${item.code || ""} ${item.descZh} ${item.descEn} ${item.tags || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function syncSelectionUI() {
    try { localStorage.setItem(SEL_KEY, JSON.stringify([...selected])); } catch {}
    const d = t();
    const n = selected.size;
    const brewCmd = buildBrewOneLiner();

    document.getElementById("onlySelLabel").textContent = `${d.onlySelected} (${n})`;
    const countEl = document.getElementById("shortlistCount");
    countEl.textContent = String(n);
    if (n > lastSelectedCount) {
      countEl.classList.remove("bump");
      void countEl.offsetWidth;
      countEl.classList.add("bump");
      setTimeout(() => countEl.classList.remove("bump"), 190);
    }
    lastSelectedCount = n;
    document.getElementById("railShortlist").classList.toggle("is-empty", n === 0);
    document.getElementById("railCopyBrewBtn").disabled = !brewCmd;
    document.getElementById("copyPanelBtn").disabled = n === 0;
    document.getElementById("copyBrewAllBtn").disabled = !brewCmd;
    document.getElementById("exportOut").value = buildExportText();
    document.getElementById("railBrew").textContent = brewCmd;

    const chipsEl = document.getElementById("railChips");
    if (n === 0) {
      renderedChips = new Set();
      chipsEl.innerHTML = `<span class="rail-hint">${d.railHint}</span>`;
    } else {
      chipsEl.innerHTML = "";
      const picked = CATALOG.filter((f) => selected.has(f.name));
      const nextRendered = new Set(picked.map((f) => f.name));
      picked.slice(0, 4).forEach((f) => {
        const isNew = !renderedChips.has(f.name);
        const chip = document.createElement("span");
        chip.className = "rail-chip" + (isNew ? " enter" : "");
        chip.innerHTML = `<span>${f.name}</span><button type="button" aria-label="${d.removeFont(f.name)}">${CLOSE_SVG}</button>`;
        chip.querySelector("button").addEventListener("click", () => {
          selected.delete(f.name);
          syncSelectionUI();
          if (onlySel) renderList();
        });
        chipsEl.appendChild(chip);
        if (isNew) {
          requestAnimationFrame(() => requestAnimationFrame(() => chip.classList.remove("enter")));
          setTimeout(() => chip.classList.remove("enter"), 120);
        }
      });
      renderedChips = nextRendered;
      if (picked.length > 4) {
        const more = document.createElement("span");
        more.className = "rail-chip";
        more.textContent = `+${picked.length - 4}`;
        chipsEl.appendChild(more);
      }
    }

    document.querySelectorAll(".row-item").forEach((r) => {
      const on = selected.has(r.dataset.name);
      r.classList.toggle("selected", on);
      const cb = r.querySelector(".pick-cb");
      if (cb) cb.checked = on;
    });
    syncStageSelectBtn();
  }

  function updatePlumbOverlay(overlayEl, geom) {
    if (!overlayEl) return;
    const paneEl = overlayEl.closest(".stage-pane");
    if (!geom || geom.threadX === null || !(preset === "cjk" || preset === "diff")) {
      overlayEl.classList.remove("visible", "is-ok", "is-warn");
      if (paneEl) paneEl.classList.remove("has-plumb");
      return;
    }
    const ok = geom.drift <= 0.25;
    overlayEl.classList.add("visible");
    overlayEl.classList.toggle("is-ok", ok);
    overlayEl.classList.toggle("is-warn", !ok);
    if (paneEl) paneEl.classList.add("has-plumb");

    const tag = overlayEl.querySelector(".plumb-tag");
    const span = ok ? 0 : Math.max(2, geom.driftSpan);
    overlayEl.style.setProperty("--plumb-x", `${geom.threadX.toFixed(1)}px`);
    overlayEl.style.setProperty("--plumb-span", String(span));
    overlayEl.style.setProperty("--plumb-edge-x", `${(geom.threadX + span).toFixed(1)}px`);
    overlayEl.style.setProperty("--plumb-tag-x", `${(geom.threadX + span / 2).toFixed(1)}px`);
    tag.textContent = ok ? `Δ ${geom.drift.toFixed(2)}px` : `Δ +${geom.drift.toFixed(1)}px`;
  }

  function updateStatEl(el, item, sampleEl, canvasEl, plumbEl, fidelityRow) {
    const d = t();
    const hasGrid = preset === "cjk" || preset === "diff";
    const fidelityEl = fidelityRow?.querySelector(".fidelity-fill");
    const fidelityLbl = fidelityRow?.querySelector(".fidelity-label");
    if (!hasGrid) {
      el.innerHTML = "";
      if (plumbEl) updatePlumbOverlay(plumbEl, null);
      if (fidelityRow) fidelityRow.classList.add("hidden");
      return null;
    }
    if (isFontLoading(item)) {
      el.className = el.className.replace(/\b(ok|warn)\b/g, "").trim();
      el.textContent = d.loading;
      return null;
    }
    const geom = measureDomGeometry(sampleEl, canvasEl);
    if (!geom) return null;
    const ok = geom.drift <= 0.25;
    el.className = el.className.replace(/\b(ok|warn)\b/g, "").trim() + (ok ? " ok" : " warn");
    el.innerHTML = `<span class="status-dot"></span>${ok ? d.aligned(geom.drift.toFixed(2)) : d.drift(geom.drift.toFixed(1))}`;
    if (plumbEl) updatePlumbOverlay(plumbEl, geom);
    if (fidelityRow && fidelityEl && fidelityLbl) {
      if (ok) {
        fidelityRow.classList.add("hidden");
      } else {
        fidelityRow.classList.remove("hidden");
        const pct = Math.max(24, Math.round(100 - Math.min(geom.drift, 28) * 2.5));
        fidelityEl.style.transform = `scaleX(${(pct / 100).toFixed(3)})`;
        fidelityLbl.textContent = d.fidelityWarn;
      }
    }
    return ok;
  }

  let measureTimer = null;
  function scheduleMeasure() {
    clearTimeout(measureTimer);
    measureTimer = setTimeout(() => {
      updateStatEl(
        document.getElementById("stageLeftStat"),
        stagedFont,
        document.getElementById("stageLeftSample"),
        document.getElementById("stageLeftCanvas"),
        document.getElementById("stageLeftPlumb")
      );
      updateStatEl(
        document.getElementById("stageRightStat"),
        BASELINE,
        document.getElementById("stageRightSample"),
        document.getElementById("stageRightCanvas"),
        document.getElementById("stageRightPlumb")
      );
      let okCount = 0;
      let measuredCount = 0;
      document.querySelectorAll(".row-item").forEach((r) => {
        const res = updateStatEl(
          r.querySelector(".drift-fact"),
          r._item,
          r.querySelector(".row-sample"),
          null,
          null,
          r.querySelector(".fidelity-row")
        );
        if (res !== null) {
          measuredCount++;
          if (res) okCount++;
        }
      });
      const telEl = document.getElementById("telAlignedVal");
      if (measuredCount > 0) {
        telEl.textContent = `${okCount} / ${measuredCount}`;
        telEl.classList.toggle("ok", okCount > 0);
      } else {
        telEl.textContent = "--";
      }
    }, 65);
  }

  function renderList(animateStage = false) {
    renderStage(animateStage);
    const mount = document.getElementById("mount");
    mount.innerHTML = "";
    const d = t();
    const items = filtered();
    if (!items.length) {
      mount.innerHTML = `<div class="empty">${onlySel ? d.emptySelected : d.emptyFiltered}</div>`;
      scheduleMeasure();
      return;
    }

    const secMap = {
      indep: [d.secIndep, d.secIndepSub],
      "iosevka-struct": [d.secIosevkaStruct, d.secIosevkaStructSub],
      "iosevka-ss": [d.secIosevkaSs, d.secIosevkaSsSub],
      classic: [d.secClassic, d.secClassicSub],
      baseline: [d.secBaseline, d.secBaselineSub]
    };

    const html = getPresetHtml();
    let uid = 0;
    for (const sec of ["indep", "iosevka-struct", "iosevka-ss", "classic", "baseline"]) {
      const group = items.filter((x) => x.section === sec);
      if (!group.length) continue;

      const head = document.createElement("div");
      head.className = "sec-title";
      head.innerHTML = `<h2>${secMap[sec][0]} <span class="sec-cnt">${group.length}</span></h2><span class="sec-sub">${secMap[sec][1]}</span>`;
      mount.appendChild(head);

      const list = document.createElement("div");
      list.className = "gallery-list" + (twoCol ? " two-col" : "");

      for (const item of group) {
        const row = document.createElement("article");
        const pickId = `pick-${uid++}`;
        const isSel = selected.has(item.name);
        const installed = checkInstalled(item);
        const isPinned = stagedFont.name === item.name;
        const isRef = item.cat === "classic";
        row.className =
          "row-item" +
          (item.baseline ? " baseline" : "") +
          (isSel ? " selected" : "") +
          (isRef ? " is-reference" : "");
        row.dataset.name = item.name;
        row._item = item;

        const statusText = item.baseline
          ? d.baselineBadge
          : (installed ? d.localBadge : (item.localOnly ? d.fallbackBadge : d.webBadge));

        row.innerHTML = `
          <div class="row-meta">
            <div class="row-head">
              <input type="checkbox" class="pick-cb" id="${pickId}" ${isSel ? "checked" : ""} aria-label="${item.name}" />
              <div class="row-title-wrap">
                <label class="row-name" for="${pickId}">${item.name}</label>
                ${item.code && item.code !== "baseline" ? `<span class="code-tag">${item.code}</span>` : ""}
              </div>
            </div>
            <p class="row-desc">${lang === "zh" ? item.descZh : item.descEn}</p>
            <div class="row-facts">
              <span class="fact-pill ${installed ? "local" : ""}">${statusText}</span>
              <span class="fact-pill ${isRef ? "ref-cat" : ""}">${item.metrics}</span>
              <span class="drift-fact">${d.loading}</span>
            </div>
            <div class="fidelity-row hidden">
              <span class="fidelity-label"></span>
              <div class="fidelity-track"><div class="fidelity-fill"></div></div>
            </div>
            <div class="row-links">
              ${!item.baseline ? `<button class="text-act pin-btn ${isPinned ? "pinned" : ""}" type="button">${COMPARE_SVG}<span>${isPinned ? d.onStage : d.previewOnStage}</span></button>` : ""}
              ${item.brew ? `<button class="text-act copy-btn" type="button" data-cmd="${item.brew}">${COPY_SVG}<span>${d.copyBrew}</span></button>` : ""}
            </div>
          </div>
          <div class="row-canvas">
            <div class="row-sample" style="font-family:${familyOf(item)};">${html}</div>
          </div>
        `;

        const toggle = (force) => {
          const next = typeof force === "boolean" ? force : !selected.has(item.name);
          if (next) selected.add(item.name); else selected.delete(item.name);
          syncSelectionUI();
          if (onlySel) renderList();
        };
        row.querySelector(".pick-cb").addEventListener("change", (e) => toggle(e.target.checked));

        const pinBtn = row.querySelector(".pin-btn");
        if (pinBtn) {
          pinBtn.addEventListener("click", () => {
            stagedFont = item;
            renderList(true);
            window.scrollTo({ top: 0, behavior: scrollBehavior() });
          });
        }

        const copyBtn = row.querySelector(".copy-btn");
        if (copyBtn) {
          copyBtn.addEventListener("click", async () => {
            const ok = await copyText(copyBtn.dataset.cmd);
            if (!ok) return;
            copyBtn.classList.add("is-copied");
            copyBtn.innerHTML = `${CHECK_SVG}<span>${t().copied}</span>`;
            announce(`${item.name} ${t().copied}`);
            clearTimeout(copyBtn._copyTimer);
            copyBtn._copyTimer = setTimeout(() => {
              copyBtn.classList.remove("is-copied");
              copyBtn.innerHTML = `${COPY_SVG}<span>${t().copyBrew}</span>`;
            }, 1400);
          });
        }

        list.appendChild(row);
      }
      mount.appendChild(list);
    }

    scheduleMeasure();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(scheduleMeasure);
    }
  }

  // Mobile drawer controls (scroll lock + inert while closed + focus handling)
  const railEl = document.getElementById("appRail");
  const backdropEl = document.getElementById("railBackdrop");
  const menuBtn = document.getElementById("mobileMenuBtn");
  const mobileQuery = window.matchMedia("(max-width: 1020px)");

  const focusableIn = (root) => [...root.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )].filter((el) => el.getClientRects().length > 0);

  const syncDrawerA11y = (open) => {
    railEl.inert = mobileQuery.matches ? !open : false;
    document.body.classList.toggle("drawer-open", mobileQuery.matches && open);
  };

  const setDrawer = (open) => {
    const wasOpen = railEl.classList.contains("open");
    if (open === wasOpen) { syncDrawerA11y(open); return; }
    railEl.classList.toggle("open", open);
    backdropEl.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    if (open) {
      syncDrawerA11y(true);
      setTimeout(() => {
        const closeBtn = document.getElementById("railCloseBtn");
        const target = closeBtn && closeBtn.getClientRects().length ? closeBtn : focusableIn(railEl)[0];
        if (target) target.focus();
      }, 30);
    } else {
      syncDrawerA11y(false);
      menuBtn.focus();
    }
  };
  menuBtn.addEventListener("click", () => setDrawer(!railEl.classList.contains("open")));
  document.getElementById("railCloseBtn").addEventListener("click", () => setDrawer(false));
  backdropEl.addEventListener("click", () => setDrawer(false));

  railEl.addEventListener("keydown", (e) => {
    if (e.key !== "Tab" || !mobileQuery.matches || !railEl.classList.contains("open")) return;
    const items = focusableIn(railEl);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  mobileQuery.addEventListener("change", () => {
    if (!mobileQuery.matches) {
      railEl.classList.remove("open");
      backdropEl.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    }
    syncDrawerA11y(railEl.classList.contains("open"));
  });
  syncDrawerA11y(false);

  // Theme & language switches (strictly Day/Night and ZH/EN)
  const applyTheme = () => {
    document.body.dataset.theme = theme;
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("mono_gallery_theme", theme);
    updateThemeMeta();
    applyI18n();
  };
  const setTheme = (next) => {
    if (next === theme) return;
    theme = next;
    if (document.startViewTransition && !prefersReducedMotion()) {
      document.startViewTransition(applyTheme);
    } else {
      applyTheme();
    }
  };
  document.getElementById("themeSeg").addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (btn) setTheme(btn.dataset.themeVal);
  });
  document.getElementById("mobileThemeBtn").addEventListener("click", () => {
    setTheme(theme === "light" ? "dark" : "light");
  });

  const setLang = (next) => {
    if (next === lang) return;
    lang = next;
    localStorage.setItem("mono_gallery_lang", lang);
    applyI18n();
    renderList();
    syncSelectionUI();
  };
  document.getElementById("langSeg").addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (btn) setLang(btn.dataset.lang);
  });
  document.getElementById("mobileLangBtn").addEventListener("click", () => {
    setLang(lang === "zh" ? "en" : "zh");
  });

  // Category tabs
  document.getElementById("catTabs").addEventListener("click", (e) => {
    const btn = e.target.closest("button.cat-btn");
    if (!btn) return;
    document.querySelectorAll("#catTabs button.cat-btn").forEach((b) => {
      const on = b === btn;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    activeCat = btn.dataset.cat;
    if (activeCat === "classic" || activeCat === "all") ensureBundle("classic");
    if (activeCat === "iosevka" && preset === "cjk") {
      preset = "diff";
      document.querySelectorAll("#presetSeg button").forEach((b) => {
        const on = b.dataset.preset === "diff";
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", String(on));
      });
    }
    setDrawer(false);
    renderList();
  });

  // Stage picker, stepper & warp plumb-line toggle
  const stepStage = (delta) => {
    const idx = STAGE_POOL.findIndex((f) => f.name === stagedFont.name);
    const nextIdx = (idx + delta + STAGE_POOL.length) % STAGE_POOL.length;
    stagedFont = STAGE_POOL[nextIdx];
    renderStage(true);
    document.querySelectorAll(".row-item").forEach((r) => {
      const pin = r.querySelector(".pin-btn");
      if (!pin) return;
      const isPinned = r.dataset.name === stagedFont.name;
      pin.classList.toggle("pinned", isPinned);
      pin.innerHTML = `${COMPARE_SVG}<span>${isPinned ? t().onStage : t().previewOnStage}</span>`;
    });
    scheduleMeasure();
  };
  document.getElementById("stagePrevBtn").addEventListener("click", () => stepStage(-1));
  document.getElementById("stageNextBtn").addEventListener("click", () => stepStage(1));
  document.getElementById("stageSelect").addEventListener("change", (e) => {
    const found = STAGE_POOL.find((f) => f.name === e.target.value);
    if (!found) return;
    stagedFont = found;
    renderStage(true);
    document.querySelectorAll(".row-item").forEach((r) => {
      const pin = r.querySelector(".pin-btn");
      if (!pin) return;
      const isPinned = r.dataset.name === stagedFont.name;
      pin.classList.toggle("pinned", isPinned);
      pin.innerHTML = `${COMPARE_SVG}<span>${isPinned ? t().onStage : t().previewOnStage}</span>`;
    });
    scheduleMeasure();
  });
  document.getElementById("stageSelectToggle").addEventListener("click", () => {
    if (selected.has(stagedFont.name)) selected.delete(stagedFont.name);
    else selected.add(stagedFont.name);
    syncSelectionUI();
    if (onlySel) renderList();
  });
  document.getElementById("plumbBtn").addEventListener("click", (e) => {
    plumbOn = !plumbOn;
    document.body.classList.toggle("hide-plumb", !plumbOn);
    e.currentTarget.classList.toggle("active", plumbOn);
    e.currentTarget.setAttribute("aria-pressed", String(plumbOn));
    applyI18n();
  });

  // Search & keyboard shortcuts
  const searchInput = document.getElementById("searchInput");
  let searchTimer = null;
  searchInput.addEventListener("input", (e) => {
    query = e.target.value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(renderList, 120);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setDrawer(false);
      if (document.activeElement === searchInput) searchInput.blur();
    } else if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "")) {
      e.preventDefault();
      searchInput.focus();
    }
  });

  // Presets & custom input
  document.getElementById("presetSeg").addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    document.querySelectorAll("#presetSeg button").forEach((b) => {
      const on = b === btn;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    preset = btn.dataset.preset;
    document.getElementById("customArea").classList.toggle("open", preset === "custom");
    renderStage();
    const html = getPresetHtml();
    document.querySelectorAll(".row-sample").forEach((el) => (el.innerHTML = html));
    scheduleMeasure();
  });

  document.getElementById("customInput").addEventListener("input", () => {
    if (preset === "custom") {
      renderStage();
      const html = getPresetHtml();
      document.querySelectorAll(".row-sample").forEach((el) => (el.innerHTML = html));
    }
  });

  // Typography & filter controls
  document.getElementById("cjkSelect").addEventListener("change", (e) => {
    cjk = e.target.value;
    if (cjk === "'Noto Sans SC'") ensureBundle("noto");
    renderStage();
    document.querySelectorAll(".row-item").forEach((r) => {
      r.querySelector(".row-sample").style.fontFamily = familyOf(r._item);
    });
    syncSelectionUI();
    scheduleMeasure();
  });

  document.getElementById("sizeRange").addEventListener("input", (e) => {
    document.documentElement.style.setProperty("--font-size", e.target.value + "px");
    document.getElementById("sizeVal").textContent = e.target.value + "px";
    scheduleMeasure();
  });

  document.getElementById("lhRange").addEventListener("input", (e) => {
    const v = Number(e.target.value).toFixed(2);
    document.documentElement.style.setProperty("--line-height", v);
    document.getElementById("lhVal").textContent = v;
  });

  document.getElementById("ligBtn").addEventListener("click", (e) => {
    ligOn = !ligOn;
    document.body.classList.toggle("no-ligatures", !ligOn);
    e.currentTarget.classList.toggle("on", ligOn);
    e.currentTarget.setAttribute("aria-checked", String(ligOn));
    applyI18n();
  });

  document.getElementById("onlySelBtn").addEventListener("click", (e) => {
    onlySel = !onlySel;
    e.currentTarget.classList.toggle("on", onlySel);
    e.currentTarget.setAttribute("aria-checked", String(onlySel));
    applyI18n();
    renderList();
  });

  document.getElementById("colSeg").addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    document.querySelectorAll("#colSeg button").forEach((b) => {
      const on = b === btn;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    twoCol = btn.dataset.cols === "2";
    document.querySelectorAll(".gallery-list").forEach((l) => l.classList.toggle("two-col", twoCol));
    scheduleMeasure();
  });

  // Export & shortlist buttons
  const doCopyList = async (btn) => {
    const ok = await copyText(document.getElementById("exportOut").value, document.getElementById("exportOut"));
    if (!ok) return;
    btn.classList.add("is-copied");
    btn.textContent = t().copiedList;
    announce(t().copiedList);
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(() => {
      btn.classList.remove("is-copied");
      btn.textContent = t().copyList;
    }, 1500);
  };
  document.getElementById("copyPanelBtn").addEventListener("click", (e) => doCopyList(e.currentTarget));

  const doCopyBrew = async (btn, defaultKey, copiedKey) => {
    const cmd = buildBrewOneLiner();
    if (!cmd) return;
    const ok = await copyText(cmd);
    if (!ok) return;
    btn.classList.add("is-copied");
    btn.textContent = t()[copiedKey];
    announce(t()[copiedKey]);
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(() => {
      btn.classList.remove("is-copied");
      btn.textContent = t()[defaultKey];
    }, 1500);
  };
  document.getElementById("copyBrewAllBtn").addEventListener("click", (e) => doCopyBrew(e.currentTarget, "copyBrewAll", "copiedBrewAll"));
  document.getElementById("railCopyBrewBtn").addEventListener("click", (e) => doCopyBrew(e.currentTarget, "railCopyBrew", "railCopiedBrew"));

  document.getElementById("railViewBtn").addEventListener("click", () => {
    setDrawer(false);
    const sec = document.getElementById("exportSec");
    sec.scrollIntoView({ behavior: scrollBehavior(), block: "center" });
    const ta = document.getElementById("exportOut");
    ta.classList.add("flash");
    setTimeout(() => ta.classList.remove("flash"), 900);
  });

  const snackbarEl = document.getElementById("snackbar");
  const snackbarMsg = document.getElementById("snackbarMsg");
  const snackbarUndo = document.getElementById("snackbarUndo");
  let snackbarTimer = null;
  let clearedSelection = [];
  const hideSnackbar = () => {
    snackbarEl.classList.remove("show");
    if (snackbarTimer) { clearTimeout(snackbarTimer); snackbarTimer = null; }
  };
  const showSnackbar = (msg) => {
    snackbarMsg.textContent = msg;
    snackbarUndo.textContent = t().undo;
    snackbarEl.classList.add("show");
    if (snackbarTimer) clearTimeout(snackbarTimer);
    snackbarTimer = setTimeout(hideSnackbar, 6000);
  };
  snackbarUndo.addEventListener("click", () => {
    clearedSelection.forEach((name) => selected.add(name));
    hideSnackbar();
    syncSelectionUI();
    if (onlySel) renderList();
  });

  document.getElementById("clearPanelBtn").addEventListener("click", () => {
    if (!selected.size) return;
    clearedSelection = [...selected];
    selected.clear();
    onlySel = false;
    const onlyBtn = document.getElementById("onlySelBtn");
    onlyBtn.classList.remove("on");
    onlyBtn.setAttribute("aria-checked", "false");
    applyI18n();
    syncSelectionUI();
    renderList();
    showSnackbar(t().clearedNotice);
  });

  window.addEventListener("resize", scheduleMeasure);
  if (document.fonts && document.fonts.addEventListener) {
    document.fonts.addEventListener("loadingdone", scheduleMeasure);
  }
  if (!isLocalInstalled("Hiragino Sans GB") && !isLocalInstalled("Sarasa Term SC")) {
    ensureBundle("noto");
  }

  populateStageSelect();
  updateCounts();
  applyI18n();
  renderList();
  syncSelectionUI();
  setTimeout(scheduleMeasure, 1100);
})();
