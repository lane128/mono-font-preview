# Mono Font Preview

> Interactive web previewer for monospace programming fonts with **live 2:1 CJK/Latin alignment verification** — zero build step, runs directly on GitHub Pages or locally as static files.

**Live Site:** https://lane128.github.io/mono-font-preview/

**Languages:** English | [简体中文](./README.zh-CN.md)

---

## Why This Exists

Standard CJK glyphs (e.g. Source Han Sans, Hiragino Sans GB, Sarasa Gothic) have an advance width of **`1.000em`**. Most popular Western coding fonts (JetBrains Mono, Fira Code, IBM Plex Mono, SF Mono, Geist Mono, etc.) sit around **`0.55–0.64em`**, so `2 × Latin ≠ 1 × CJK` — causing box-drawing tables (`┌─┬│`) and mixed CJK/ASCII terminal layouts to misalign.

To match **Sarasa Term SC**'s pixel-perfect 2:1 grid with a standalone English monospace font, **both** conditions must hold:
1. ASCII advance width = **`0.500em`** (`500/1000`, `1024/2048`, `600/1200`, etc.)
2. Box-drawing glyphs (`U+2500..U+257F`, e.g. `─ │ ┌`) = **`0.500em`**

> **macOS Fallback Tip:** In Chromium/CoreText, `PingFang SC` renders slightly wider than `1.000em` (~`1.005em`), introducing `1–2px` drift on long lines. Pairing any `0.500em` English font with **`Hiragino Sans GB`** (built into macOS) or **`Sarasa Term SC`** achieves **`≤ 0.05px`** zero-drift alignment across all rows.

---

## Included Catalog (46 Fonts)

| Collection | Count | Fonts |
| :--- | :---: | :--- |
| **Independent `0.500em` Fonts** | 12 | Agave, Ubuntu Mono (NF), M PLUS 1 Code, M+ Code Latin 50 (NF), Inconsolata, InconsolataGo, Ligconsolata, ZedMono (Standard), Monofur, Lekton (NF), Terminus (Terminess NF), Fairfax |
| **Iosevka Full Monospace Family (`0.500em`)** | 23 | Default, Slab, Curly (`ss20`), Curly Slab, Charon Mono, and all 18 Stylistic Sets (`SS01`–`SS18`: Andale, Anonymous Pro, Consolas, Menlo, Fira, Liberation, Monaco, PragmataPro, Source Code Pro, Envy Code R, X Window, Ubuntu, Lucida, JetBrains, IBM Plex, PT Mono, Recursive, Input Mono) |
| **Classic Coding Reference (`0.55–0.62em`)** | 10 | JetBrains Mono, Fira Code, IBM Plex Mono, Geist Mono, Google Sans Code, Monaspace Neon, Source Code Pro, Victor Mono, Cascadia Mono, Roboto Mono |
| **Baseline** | 1 | Sarasa Term SC |

All 35 `0.500em` English fonts have been verified in Chromium via live DOM `Range.getBoundingClientRect()` checks across 8-row mixed CJK/ASCII box-drawing tables (`≤ 0.05px` max column drift).

Google Sans Code and GitHub Monaspace Neon were added from liked X typeface threads (December 2026).

---

## Features

- **Live Alignment Meter:** Measures actual rendered vertical border (`┌ │ ├ └ ┬ ┼ ┴ ┐ ┤ ┘`) pixel drift in the browser (`✓ 误差 0.05px` vs `⚠ 漂移`).
- **Cross-Machine Local Detection:** Automatically detects which fonts are already installed on the current device; uninstalled fonts render live via public CDNs (lazy-loaded per tab).
- **5 Preview Presets:** CJK/Latin box-drawing table, Iosevka SS glyph diff (`a g i j l f r t y Q G 0O 1lI 347 $%&@*~`), terminal code output, ambiguous glyphs, and custom editable text.
- **Interactive Controls:** Category tabs, live keyword search, OpenType ligature toggle (`calt`), CJK fallback selector (`Hiragino Sans GB` / `Sarasa Term SC` / online `Noto Sans SC` / `PingFang SC` / `Microsoft YaHei`), font size & line-height sliders, 3 themes (Catppuccin Mocha / GitHub Dark / Light), and 1/2-column layout.
- **Shortlist & Export:** Checkbox on every card (`localStorage` persisted), "Selected Only" comparison view, sticky bottom dock, and one-click export of selected fonts with `brew install --cask` commands.

---

## Local Usage

No build tools or dependencies required:

```bash
git clone https://github.com/lane128/mono-font-preview.git
cd mono-font-preview
open index.html   # or serve with any static server
```

---

## Adding a New Font

1. If the font needs web loading, add its `@font-face` rule in [`styles.css`](./styles.css) (or a Google Fonts `<link>` in [`index.html`](./index.html)).
2. Append an entry to `window.FONT_CATALOG` in [`fonts-data.js`](./fonts-data.js):

```js
{
  name: "My Mono Font",
  cat: "indep",           // "indep" | "iosevka" | "classic" | "baseline"
  section: "indep",       // "indep" | "iosevka-struct" | "iosevka-ss" | "classic" | "baseline"
  latin: "'My Mono Font', 'My Mono Web'",
  localCheck: ["My Mono Font"],
  metrics: "0.500em",
  desc: "Short description of glyph character and alignment.",
  brew: "brew install --cask font-my-mono",
  tags: "keywords for search"
}
```

3. Commit and push to `main` — GitHub Pages updates automatically.

---

## Project Structure

```text
.
├── index.html       # Page layout & controls
├── styles.css       # Themes, layout, and @font-face declarations
├── fonts-data.js    # Structured catalog of 46 fonts
├── app.js           # Filtering, local detection, DOM drift meter, selection export
├── README.md        # English documentation
└── README.zh-CN.md  # Chinese documentation
```

## Font CDN Sources

Webfonts are streamed directly from public open-source CDNs:
- [Iosevka Webfonts](https://github.com/iosevka-webfonts)
- [Monaspace](https://github.com/githubnext/monaspace) (via jsDelivr)
- [Nerd Fonts](https://github.com/ryanoasis/nerd-fonts) (via jsDelivr)
- [Google Fonts](https://fonts.google.com/)
- [Agave](https://github.com/blobject/agave) & [Fairfax](https://github.com/kreativekorp/open-relay) (via jsDelivr)
