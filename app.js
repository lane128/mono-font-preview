(() => {
  const CATALOG = window.FONT_CATALOG;
  const SECTION_META = window.SECTION_META;
  const STORAGE_KEY = "mono_font_preview_selected_v1";

  const selectedSet = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (Array.isArray(saved)) saved.forEach((n) => selectedSet.add(n));
  } catch {}

  let activeCat = "indep";
  let currentPreset = "cjk";
  let currentCjk = "'Hiragino Sans GB', 'Noto Sans SC'";
  let searchQuery = "";
  let onlySelected = false;
  let ligaturesOn = true;
  let singleCol = false;

  // Lazy-load optional Google Fonts bundles so initial load stays fast
  const loadedBundles = new Set();
  function ensureGoogleFontBundle(key, href) {
    if (loadedBundles.has(key)) return;
    loadedBundles.add(key);
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    document.head.appendChild(link);
  }
  const CLASSIC_GF_URL = "https://fonts.googleapis.com/css2?family=Cascadia+Mono:ital,wght@0,400;0,700;1,400&family=Fira+Code:wght@400;600;700&family=Geist+Mono:wght@400;600;700&family=IBM+Plex+Mono:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:ital,wght@0,400;0,700;1,400&family=Roboto+Mono:ital,wght@0,400;0,700;1,400&family=Source+Code+Pro:ital,wght@0,400;0,700;1,400&family=Victor+Mono:ital,wght@0,400;0,700;1,400&display=swap";
  const NOTO_SC_GF_URL = "https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;700&display=swap";

  const PRESETS = {
    cjk: () => `<span class="c-muted">┌────────────────┬──────────┬──────────┐</span>
<span class="c-muted">│</span> <span class="bold">服务名称</span>       <span class="c-muted">│</span> <span class="bold">状态</span>     <span class="c-muted">│</span> <span class="bold">延迟</span>     <span class="c-muted">│</span>
<span class="c-muted">├────────────────┼──────────┼──────────┤</span>
<span class="c-muted">│</span> api-gateway    <span class="c-muted">│</span> <span class="c-green">运行中</span>   <span class="c-muted">│</span>   18.4ms <span class="c-muted">│</span>
<span class="c-muted">│</span> proxy-lax-pro  <span class="c-muted">│</span> <span class="c-green">在线</span>     <span class="c-muted">│</span>  142.0ms <span class="c-muted">│</span>
<span class="c-muted">│</span> worker-sync    <span class="c-muted">│</span> <span class="c-yellow">重试中</span>   <span class="c-muted">│</span>  310.5ms <span class="c-muted">│</span>
<span class="c-muted">│</span> 中英a1混排测试 <span class="c-muted">│</span> <span class="c-teal">OK正常</span>   <span class="c-muted">│</span>    9.2ms <span class="c-muted">│</span>
<span class="c-muted">└────────────────┴──────────┴──────────┘</span>`,

    diff: () => `<span class="c-muted">差异字形:</span> <span class="bold">a g i j l f r t y Q G M W</span>  <span class="c-teal">0O 1lI 347</span>  <span class="c-yellow">$ % &amp; @ * ~</span>
<span class="c-muted">斜体特征:</span> <span class="italic">agijlfrty QG 01347 The quick brown fox jumps.</span>
<span class="c-muted">编程连字:</span> <span class="c-blue">!= !== == === <= >= -> => <-> :: .. ...</span>
<span class="c-muted">┌────────────────┬──────────┬──────────┐</span>
<span class="c-muted">│</span> api-gateway    <span class="c-muted">│</span> <span class="c-green">运行中</span>   <span class="c-muted">│</span>   18.4ms <span class="c-muted">│</span>
<span class="c-muted">│</span> 中英a1混排测试 <span class="c-muted">│</span> <span class="c-teal">OK正常</span>   <span class="c-muted">│</span>    9.2ms <span class="c-muted">│</span>
<span class="c-muted">└────────────────┴──────────┴──────────┘</span>`,

    orca: () => `<span class="c-blue">~/orca</span> <span class="c-mauve">main *</span> <span class="c-muted">$</span> npm test
<span class="pass">PASS</span> src/preview.test.ts
<span class="c-green">✓</span> renders sample output <span class="c-muted">(3ms)</span>
<span class="c-red">✗</span> ligatures: <span class="c-teal">->  !=  >=  <=  ===  =></span>

<span class="c-mauve bold">def</span> <span class="c-blue">total</span>(xs: <span class="c-yellow">list</span>[<span class="c-yellow">int</span>]) -> <span class="c-yellow">int</span>:
    <span class="c-green italic">"""Sum the values cleanly (0O 1lI g9q)."""</span>
    <span class="c-mauve">return</span> <span class="c-blue">sum</span>(x <span class="c-mauve">for</span> x <span class="c-mauve">in</span> xs)

<span class="c-blue">~/orca</span> <span class="c-mauve">main *</span> <span class="c-muted">$</span> git diff
<span class="c-teal">@@ -1,2 +1,3 @@</span>
<span class="c-red">-const size = 13</span>
<span class="c-green">+const size = 14  # 终端字号对比</span>`,

    glyphs: () => `<span class="c-muted">易混字符:</span> <span class="bold">0O o0  1lI |!  5S  2Z  8B  g9q  rn m</span>
<span class="c-muted">括号符号:</span> () [] {} <> «» "" '' \`\` ~ ^ @ # $ % &amp; *
<span class="c-muted">运算箭头:</span> == === != !== <= >= => -> <- <-> :: ...
<span class="c-muted">数字对齐:</span> 0123456789  192.168.10.254:8443  0xDEADBEEF
<span class="c-muted">斜体对比:</span> <span class="italic">The quick brown fox jumps over 0123456789 lazy dogs.</span>
<span class="c-muted">粗体对比:</span> <span class="bold">The quick brown fox jumps over 0123456789 lazy dogs.</span>`
  };

  // Detect whether a font name is installed locally on the viewer's computer
  // (checks against generic monospace & sans-serif pixel bitmaps, avoiding false positives)
  const localDetectCache = new Map();
  const detC1 = document.createElement("canvas"); detC1.width = 320; detC1.height = 48;
  const detCtx1 = detC1.getContext("2d", { willReadFrequently: true });
  const detC2 = document.createElement("canvas"); detC2.width = 320; detC2.height = 48;
  const detCtx2 = detC2.getContext("2d", { willReadFrequently: true });

  function isLocalFontInstalled(fontName) {
    if (localDetectCache.has(fontName)) return localDetectCache.get(fontName);
    // Skip if loaded as a @font-face webfont with same exact name (e.g. Google Fonts)
    const webLoadedNames = new Set(
      [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family.replace(/^['"]|['"]$/g, ""))
    );
    if (webLoadedNames.has(fontName)) {
      localDetectCache.set(fontName, false);
      return false;
    }
    const sample = "agMRW01lI@&{}=->";
    for (const base of ["monospace", "sans-serif"]) {
      detCtx1.clearRect(0, 0, 320, 48);
      detCtx1.fillStyle = "#fff";
      detCtx1.font = `28px "${fontName}", ${base}`;
      detCtx1.fillText(sample, 4, 34);

      detCtx2.clearRect(0, 0, 320, 48);
      detCtx2.fillStyle = "#fff";
      detCtx2.font = `28px ${base}`;
      detCtx2.fillText(sample, 4, 34);

      const d1 = detCtx1.getImageData(0, 0, 320, 48).data;
      const d2 = detCtx2.getImageData(0, 0, 320, 48).data;
      let diff = 0;
      for (let i = 0; i < d1.length; i += 4) {
        if (Math.abs(d1[i] - d2[i]) > 24) diff++;
      }
      if (diff <= 25) {
        localDetectCache.set(fontName, false);
        return false;
      }
    }
    localDetectCache.set(fontName, true);
    return true;
  }

  function checkItemInstalled(item) {
    if (!item.localCheck) return false;
    return item.localCheck.some((n) => isLocalFontInstalled(n));
  }

  function escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function renderSampleHtml() {
    if (currentPreset === "custom") return escapeHtml(document.getElementById("customInput").value);
    return PRESETS[currentPreset]();
  }

  function getCardFamily(item) {
    return item.fixedFamily || `${item.latin}, ${currentCjk}, monospace`;
  }

  function saveSelection() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...selectedSet])); } catch {}
  }

  function buildExportText() {
    const picked = CATALOG.filter((f) => selectedSet.has(f.name));
    if (!picked.length) return "";
    const cjkLabel = currentCjk.split(",")[0].replace(/'/g, "").trim();
    return [
      `已选中 ${picked.length} 款字体（中文回退偏好：${cjkLabel}）：`,
      ...picked.map((f, i) => {
        const inst = checkItemInstalled(f) ? "本机已装" : "需安装";
        const code = f.code ? ` [${f.code}]` : "";
        const cmd = f.brew ? ` | ${f.brew}` : "";
        return `${i + 1}. ${f.name}${code}（${f.metrics} · ${inst}）${cmd}`;
      })
    ].join("\n");
  }

  function getFilteredItems() {
    const q = searchQuery.trim().toLowerCase();
    return CATALOG.filter((item) => {
      if (onlySelected && !selectedSet.has(item.name)) return false;
      if (!onlySelected && activeCat !== "all") {
        // Always include Sarasa Term SC baseline at bottom for comparison unless searching
        if (item.cat !== activeCat && !(item.baseline && !q)) return false;
      }
      if (q) {
        const hay = `${item.name} ${item.code || ""} ${item.desc} ${item.tags || ""} ${item.metrics}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function makeCard(item) {
    const card = document.createElement("div");
    const isSel = selectedSet.has(item.name);
    const isLocal = checkItemInstalled(item);
    card.className = "card" + (item.baseline ? " baseline" : "") + (isSel ? " selected" : "");
    card.dataset.fontName = item.name;

    let statusPillHtml = "";
    if (item.baseline) {
      statusPillHtml = `<span class="pill ${isLocal ? "installed" : "fallback"}">${isLocal ? "基准 · 本机已装 ✓" : "基准 · 本机未装"}</span>`;
    } else if (isLocal) {
      statusPillHtml = `<span class="pill installed">本机已装 ✓</span>`;
    } else if (item.localOnlyNote) {
      statusPillHtml = `<span class="pill fallback" title="${item.localOnlyNote}">未装 · 回退渲染</span>`;
    } else {
      statusPillHtml = `<span class="pill web">在线加载</span>`;
    }

    card.innerHTML = `
      <div class="card-head">
        <div class="card-left">
          <label class="pick-label" title="勾选此字体">
            <input type="checkbox" class="pick-cb" aria-label="选中 ${item.name}" ${isSel ? "checked" : ""} />
          </label>
          <div>
            <div class="card-title-row">
              <span class="card-title">${item.name}</span>
              ${item.code && item.code !== "baseline" ? `<span class="pill code">${item.code}</span>` : ""}
              ${statusPillHtml}
              <span class="pill metric">${item.metrics}</span>
              <span class="pill ratio-pill">测算中…</span>
            </div>
            <div class="card-desc">${item.desc}</div>
          </div>
        </div>
        ${item.brew ? `<button class="copy-btn" data-cmd="${item.brew}">复制 brew</button>` : ""}
      </div>
      <div class="term" style="font-family: ${getCardFamily(item)};">${renderSampleHtml()}</div>
    `;
    card._item = item;

    const toggle = (forceVal) => {
      const next = typeof forceVal === "boolean" ? forceVal : !selectedSet.has(item.name);
      if (next) selectedSet.add(item.name);
      else selectedSet.delete(item.name);
      syncSelectionUI();
      if (onlySelected) renderSections();
    };

    card.querySelector(".pick-cb").addEventListener("change", (e) => toggle(e.target.checked));
    card.querySelector(".card-title").addEventListener("click", () => toggle());

    const copyBtn = card.querySelector(".copy-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const old = copyBtn.textContent;
        try {
          await navigator.clipboard.writeText(copyBtn.dataset.cmd);
          copyBtn.textContent = "已复制 ✓";
        } catch {
          copyBtn.textContent = copyBtn.dataset.cmd;
        }
        setTimeout(() => (copyBtn.textContent = old), 1400);
      });
    }
    return card;
  }

  function renderSections() {
    const mount = document.getElementById("sectionsMount");
    mount.innerHTML = "";
    const items = getFilteredItems();

    if (!items.length) {
      mount.innerHTML = `<div class="empty-state">${onlySelected ? "还没有勾选任何字体，取消「仅看已选」后点击卡片左上角勾选框即可收集。" : "没有匹配当前搜索词的字体。"}</div>`;
      return;
    }

    const order = ["indep", "iosevka-struct", "iosevka-ss", "classic", "baseline"];
    for (const secKey of order) {
      const group = items.filter((it) => it.section === secKey);
      if (!group.length) continue;
      const meta = SECTION_META[secKey];
      const head = document.createElement("div");
      head.className = "section-head";
      head.innerHTML = `<h2>${meta.title}（${group.length}）</h2><span>${meta.sub}</span>`;
      mount.appendChild(head);

      const grid = document.createElement("div");
      grid.className = "grid" + (singleCol ? " single" : "");
      group.forEach((it) => grid.appendChild(makeCard(it)));
      mount.appendChild(grid);
    }

    requestAnimationFrame(measureVisibleCards);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => requestAnimationFrame(measureVisibleCards));
    }
  }

  const borderChars = new Set(["┌", "┬", "┐", "│", "├", "┼", "┤", "└", "┴", "┘"]);
  function measureDomDrift(term) {
    const walker = document.createTreeWalker(term, NodeFilter.SHOW_TEXT);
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
        cur.push(rect.left);
      }
    }
    if (cur.length) rows.push(cur);
    const tableRows = rows.filter((r) => r.length === 4);
    if (tableRows.length < 3) return null;
    return Math.max(...[0, 1, 2, 3].map((ci) => {
      const xs = tableRows.map((r) => r[ci]);
      return Math.max(...xs) - Math.min(...xs);
    }));
  }

  function isCardFontLoading(item) {
    const families = item.latin.split(",").map((s) => s.trim().replace(/^['"]|['"]$/g, ""));
    for (const f of document.fonts) {
      const fam = f.family.replace(/^['"]|['"]$/g, "");
      if (f.status === "loading" && families.includes(fam)) return true;
    }
    return false;
  }

  function measureVisibleCards() {
    const hasTable = currentPreset === "cjk" || currentPreset === "diff";
    document.querySelectorAll(".card").forEach((card) => {
      const pill = card.querySelector(".ratio-pill");
      if (!hasTable) {
        pill.style.display = "none";
        return;
      }
      pill.style.display = "";
      if (isCardFontLoading(card._item)) {
        pill.classList.remove("loaded", "fallback");
        pill.textContent = "字体加载中…";
        return;
      }
      const drift = measureDomDrift(card.querySelector(".term"));
      if (drift === null) return;
      pill.classList.remove("loaded", "fallback");
      const ok = drift <= 0.25;
      pill.classList.add(ok ? "loaded" : "fallback");
      pill.textContent = ok ? `✓ 误差 ${drift.toFixed(2)}px` : `⚠ 漂移 ${drift.toFixed(1)}px`;
    });
  }

  function syncSelectionUI() {
    saveSelection();
    const count = selectedSet.size;
    document.getElementById("topSelectedCount").textContent = String(count);
    document.getElementById("dockCount").textContent = `已选 ${count} 款`;
    document.getElementById("selectionDock").classList.toggle("empty", count === 0);

    const chipsEl = document.getElementById("dockChips");
    if (count === 0) {
      chipsEl.innerHTML = `<span class="dock-hint">点击卡片左上角勾选框收集心仪字体</span>`;
    } else {
      chipsEl.innerHTML = "";
      CATALOG.filter((f) => selectedSet.has(f.name)).forEach((f) => {
        const chip = document.createElement("span");
        chip.className = "chip";
        chip.innerHTML = `<span>${f.name}</span><button type="button" aria-label="移除 ${f.name}">×</button>`;
        chip.querySelector("button").addEventListener("click", () => {
          selectedSet.delete(f.name);
          syncSelectionUI();
          if (onlySelected) renderSections();
        });
        chipsEl.appendChild(chip);
      });
    }

    document.querySelectorAll(".card").forEach((card) => {
      const isSel = selectedSet.has(card.dataset.fontName);
      card.classList.toggle("selected", isSel);
      const cb = card.querySelector(".pick-cb");
      if (cb) cb.checked = isSel;
    });

    const text = buildExportText();
    document.getElementById("exportOutput").value = text;
    document.getElementById("copyExportBtn").disabled = count === 0;
    document.getElementById("copyDockBtn").disabled = count === 0;
    document.getElementById("clearBtnDock").style.display = count > 0 ? "" : "none";
  }

  async function copyExportToClipboard(btn) {
    const text = buildExportText();
    if (!text) return;
    const old = btn.textContent;
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = "已复制清单 ✓";
    } catch {
      const ta = document.getElementById("exportOutput");
      ta.focus(); ta.select(); document.execCommand("copy");
      btn.textContent = "已复制清单 ✓";
    }
    setTimeout(() => (btn.textContent = old), 1600);
  }

  // Update tab counts
  const counts = {
    indep: CATALOG.filter((f) => f.cat === "indep").length,
    iosevka: CATALOG.filter((f) => f.cat === "iosevka").length,
    classic: CATALOG.filter((f) => f.cat === "classic").length,
    all: CATALOG.length
  };
  Object.entries(counts).forEach(([k, v]) => {
    const el = document.querySelector(`[data-count="${k}"]`);
    if (el) el.textContent = String(v);
  });

  // Event listeners
  document.getElementById("catTabs").addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    document.querySelectorAll("#catTabs button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCat = btn.dataset.cat;
    if (activeCat === "classic" || activeCat === "all") {
      ensureGoogleFontBundle("classic", CLASSIC_GF_URL);
    }
    // Default to SS diff preset when opening Iosevka tab if user hasn't customized
    if (activeCat === "iosevka" && currentPreset === "cjk") {
      currentPreset = "diff";
      document.querySelectorAll("#presetSeg button").forEach((b) => b.classList.toggle("active", b.dataset.preset === "diff"));
    }
    renderSections();
  });

  document.getElementById("searchInput").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderSections();
  });

  document.getElementById("presetSeg").addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    document.querySelectorAll("#presetSeg button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentPreset = btn.dataset.preset;
    document.getElementById("customEditor").classList.toggle("open", currentPreset === "custom");
    const html = renderSampleHtml();
    document.querySelectorAll(".term").forEach((el) => (el.innerHTML = html));
    requestAnimationFrame(measureVisibleCards);
  });

  document.getElementById("customInput").addEventListener("input", () => {
    if (currentPreset === "custom") {
      const html = renderSampleHtml();
      document.querySelectorAll(".term").forEach((el) => (el.innerHTML = html));
    }
  });

  document.getElementById("ligBtn").addEventListener("click", (e) => {
    ligaturesOn = !ligaturesOn;
    document.body.classList.toggle("no-ligatures", !ligaturesOn);
    e.currentTarget.classList.toggle("active", ligaturesOn);
    e.currentTarget.textContent = ligaturesOn ? "连字: 开" : "连字: 关";
  });

  document.getElementById("onlySelectedBtn").addEventListener("click", (e) => {
    onlySelected = !onlySelected;
    e.currentTarget.classList.toggle("active", onlySelected);
    renderSections();
  });

  const root = document.documentElement;
  document.getElementById("sizeRange").addEventListener("input", (e) => {
    root.style.setProperty("--font-size", e.target.value + "px");
    document.getElementById("sizeVal").textContent = e.target.value + "px";
    requestAnimationFrame(measureVisibleCards);
  });

  document.getElementById("lhRange").addEventListener("input", (e) => {
    const v = Number(e.target.value).toFixed(2);
    root.style.setProperty("--line-height", v);
    document.getElementById("lhVal").textContent = v;
  });

  document.getElementById("cjkSelect").addEventListener("change", (e) => {
    currentCjk = e.target.value;
    if (currentCjk === "'Noto Sans SC'") {
      ensureGoogleFontBundle("noto-sc", NOTO_SC_GF_URL);
    }
    document.querySelectorAll(".card").forEach((card) => {
      card.querySelector(".term").style.fontFamily = getCardFamily(card._item);
    });
    syncSelectionUI();
    requestAnimationFrame(measureVisibleCards);
  });

  document.getElementById("themeSeg").addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    document.querySelectorAll("#themeSeg button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    document.body.dataset.theme = btn.dataset.theme;
  });

  document.getElementById("colSeg").addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    document.querySelectorAll("#colSeg button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    singleCol = btn.dataset.cols === "1";
    document.querySelectorAll(".grid").forEach((g) => g.classList.toggle("single", singleCol));
    requestAnimationFrame(measureVisibleCards);
  });

  document.getElementById("copyExportBtn").addEventListener("click", (e) => copyExportToClipboard(e.currentTarget));
  document.getElementById("copyDockBtn").addEventListener("click", (e) => copyExportToClipboard(e.currentTarget));
  document.getElementById("jumpExportBtn").addEventListener("click", () => {
    document.getElementById("exportPanel").scrollIntoView({ behavior: "smooth", block: "center" });
  });

  const clearAll = () => {
    selectedSet.clear();
    onlySelected = false;
    document.getElementById("onlySelectedBtn").classList.remove("active");
    syncSelectionUI();
    renderSections();
  };
  document.getElementById("clearBtnDock").addEventListener("click", clearAll);
  document.getElementById("clearBtnPanel").addEventListener("click", clearAll);

  if (document.fonts && document.fonts.addEventListener) {
    document.fonts.addEventListener("loadingdone", () => requestAnimationFrame(measureVisibleCards));
  }

  // Initial mount
  renderSections();
  syncSelectionUI();
  setTimeout(measureVisibleCards, 1200);
})();
