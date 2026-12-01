# Mono Font Preview

> 在线交互式等宽编程字体与 **中英 2:1 严格对齐** 实时对比站 —— 零构建纯静态文件，直接托管于 GitHub Pages，任何电脑浏览器打开即用。

**在线访问：** https://lane128.github.io/mono-font-preview/

**语言：** [English](./README.md) | 简体中文

---

## 为什么做这个工具

标准中文字体（思源黑体、冬青黑体、更纱黑体等）字宽为 **`1.000em`**，而绝大多数热门西文编程字体（JetBrains Mono、Fira Code、IBM Plex Mono、SF Mono、Geist Mono 等）字宽在 **`0.55–0.64em`**，导致 `2 × 英文 ≠ 1 × 中文`，终端表格框线（`┌─┬│`）和中英混排必然错位。

想用**纯英文字体**搭配中文回退达到与 **Sarasa Term SC** 同等的像素级 2:1 对齐，必须同时满足两个条件：
1. ASCII 字符宽度严格为 **`0.500em`**（如 `500/1000`、`1024/2048`、`600/1200`）
2. 制表符区块（`U+2500..U+257F`，如 `─ │ ┌`）同样为 **`0.500em`**

> **macOS 中文回退提示：** Chromium / CoreText 下苹方（`PingFang SC`）汉字实测略宽约 `1.005em`，长行会微偏 `1–2px`。改用 macOS 内置 **`Hiragino Sans GB`（冬青黑体）** 或 **`Sarasa Term SC`** 作为中文回退，搭配以下任意 `0.500em` 英文字体均可做到 **`≤ 0.05px`** 零漂移对齐。

---

## 收录字体一览（共 46 款）

| 分类 | 数量 | 收录字体 |
| :--- | :---: | :--- |
| **2:1 独立英文字体（`0.500em`）** | 12 | Agave、Ubuntu Mono (NF)、M PLUS 1 Code、M+ Code Latin 50 (NF)、Inconsolata、InconsolataGo、Ligconsolata、ZedMono (标准版)、Monofur、Lekton (NF)、Terminus (Terminess NF)、Fairfax |
| **Iosevka 全等宽变体（`0.500em`）** | 23 | Default、Slab、Curly (`ss20`)、Curly Slab、Charon Mono，以及全部 18 套官方 Stylistic Sets（`SS01`–`SS18`：Andale / Anonymous Pro / Consolas / Menlo / Fira / Liberation / Monaco / PragmataPro / Source Code Pro / Envy Code R / X Window / Ubuntu / Lucida / JetBrains / IBM Plex / PT Mono / Recursive / Input Mono） |
| **经典编程字体对照（`0.55–0.62em`）** | 10 | JetBrains Mono、Fira Code、IBM Plex Mono、Geist Mono、Google Sans Code、Monaspace Neon、Source Code Pro、Victor Mono、Cascadia Mono、Roboto Mono |
| **对照基准** | 1 | Sarasa Term SC |

全部 35 款 `0.500em` 英文字体均已在真实 Chromium 浏览器中通过 8 行中英混排框线表格的 DOM `Range.getBoundingClientRect()` 逐行竖线检测（最大列漂移 **`≤ 0.05px`**）。

Google Sans Code 与 GitHub Monaspace Neon 来自 2026 年 12 月点赞的 X 字体帖子。

---

## 核心功能

- **实时像素误差测算：** 直接读取浏览器内表格每行竖线（`┌ │ ├ └ ┬ ┼ ┴ ┐ ┤ ┘`）的实际坐标差，实时标注 `✓ 误差 0.05px` 或 `⚠ 漂移`。
- **跨电脑自动检测：** 实时探测当前设备已安装的本机字体；未安装的字体按 Tab 懒加载公网 CDN 在线渲染。
- **5 种对比预设：** 中英混排框线表格、Iosevka SS 差异字形（`a g i j l f r t y Q G 0O 1lI 347 $%&@*~`）、终端代码输出、易混字符、自定义文本。
- **高频交互控制：** 分类 Tab、关键词实时搜索、OpenType 连字开关（`calt`）、中文回退切换（冬青黑体 / Sarasa / 在线思源黑体 / 苹方 / 微软雅黑）、字号与行高滑块、3 套配色主题（Catppuccin Mocha / GitHub Dark / 浅色）、双栏/单栏切换。
- **勾选收藏与一键导出：** 每张卡片左上角可勾选（`localStorage` 本地记忆），支持「仅看已选」集中对比、底部悬浮栏与一键复制清单（附 `brew install --cask` 命令）。

---

## 本地运行

零依赖、免构建，克隆后直接用浏览器打开即可：

```bash
git clone https://github.com/lane128/mono-font-preview.git
cd mono-font-preview
open index.html
```

---

## 添加新字体

1. 如需在线渲染，在 [`styles.css`](./styles.css) 中补充 `@font-face`（或在 [`index.html`](./index.html) 中引入 Google Fonts）。
2. 在 [`fonts-data.js`](./fonts-data.js) 的 `window.FONT_CATALOG` 数组追加一条配置：

```js
{
  name: "My Mono Font",
  cat: "indep",           // "indep" | "iosevka" | "classic" | "baseline"
  section: "indep",       // "indep" | "iosevka-struct" | "iosevka-ss" | "classic" | "baseline"
  latin: "'My Mono Font', 'My Mono Web'",
  localCheck: ["My Mono Font"],
  metrics: "0.500em",
  desc: "字体风格与对齐特性简介",
  brew: "brew install --cask font-my-mono",
  tags: "搜索关键词"
}
```

3. 提交并推送到 `main` 分支，GitHub Pages 会自动重新部署。

---

## 目录结构

```text
.
├── index.html       # 页面结构与工具栏
├── styles.css       # 配色主题、布局样式与 @font-face 声明
├── fonts-data.js    # 46 款字体元数据目录
├── app.js           # 筛选搜索、本机字体探测、DOM 对齐测算与勾选导出
├── README.md        # 英文说明（默认）
└── README.zh-CN.md  # 中文说明
```

## 字库 CDN 来源

在线字库全部直接加载自开源公共 CDN：
- [Iosevka Webfonts](https://github.com/iosevka-webfonts)
- [Monaspace](https://github.com/githubnext/monaspace)（经由 jsDelivr）
- [Nerd Fonts](https://github.com/ryanoasis/nerd-fonts)（经由 jsDelivr）
- [Google Fonts](https://fonts.google.com/)
- [Agave](https://github.com/blobject/agave) 与 [Fairfax](https://github.com/kreativekorp/open-relay)（经由 jsDelivr）
