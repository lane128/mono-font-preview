# Mono Font Preview

在线交互式等宽编程字体与 **中英 2:1 严格对齐** 对比预览站（零构建纯静态站点，直接托管于 GitHub Pages，任何电脑打开即用）。

**在线访问：** https://lane128.github.io/mono-font-preview/

## 包含内容（共 44 款）
- **2:1 严格对齐 · 独立英文字体（12 款）**：Agave、Ubuntu Mono (NF)、M PLUS 1 Code、M+ Code Latin 50 (NF)、Inconsolata、InconsolataGo、Ligconsolata、ZedMono (标准版)、Monofur、Lekton (NF)、Terminus (Terminess NF)、Fairfax
- **Iosevka 全变体（23 款）**：Default、Slab、Curly (=ss20)、Curly Slab、Charon Mono，以及官方全部 `SS01`–`SS18`
- **经典编程字体对照（8 款）**：JetBrains Mono、Fira Code、IBM Plex Mono、Geist Mono、Source Code Pro、Victor Mono、Cascadia Mono、Roboto Mono
- **对照基准**：Sarasa Term SC

## 功能亮点
- 实时 DOM `Range` 测量中英框线表格的竖线像素误差（`✓ 误差 0.05px` vs `⚠ 漂移`）
- 跨电脑实时检测本机已装字体，未装的字体自动走公网 CDN 在线渲染
- 支持按分类切换、关键词搜索、连字开关、中文回退切换（含冬青黑体 / Sarasa / 在线思源黑体 / 苹方 / 微软雅黑）
- 每张卡片可勾选收藏（`localStorage` 持久化），支持「仅看已选」集中对比与一键导出清单（含 `brew` 命令）

## 新增字体
1. 若需在线加载，在 `styles.css` 中添加 `@font-face`（或 Google Fonts 链接）
2. 在 `fonts-data.js` 的 `FONT_CATALOG` 数组中追加一条对象并 `git push` 即可自动更新站点。
