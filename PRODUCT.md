# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Developers, terminal power users, and bilingual CJK/Latin programmers (macOS, Windows, and Linux) who work daily with mixed Chinese/English terminal tables, code, diffs, and CLI output, and need to choose monospace English fonts that stay strictly aligned alongside CJK characters.

## Product Purpose

Help bilingual developers visually compare 46 curated monospace fonts—especially strictly half-width (`0.500em`) English typefaces and the full Iosevka family (`SS01`–`SS18`)—measure real rendered 2:1 CJK/Latin vertical alignment in their own browser, shortlist candidates, and export ready-to-run Homebrew install commands.

## Positioning

Unlike general font galleries that show static ASCII-only code snippets, this tool proves exact 2:1 CJK/Latin grid alignment live in the visitor's actual browser using DOM `Range` vertical-border measurement (`≤ 0.05px` drift vs. `0.55–0.62em` reference fonts) alongside real-time local font detection and side-by-side comparison against `Sarasa Term SC`.

## Operating Context

Used across multiple machines (work and personal computers, macOS and Windows/Linux) directly via GitHub Pages (`https://lane128.github.io/mono-font-preview/`) or opened locally as static files. Visitors switch between Chinese and English UI, Day and Night lighting, adjust CJK fallback fonts (`Hiragino Sans GB`, `Sarasa Term SC`, `Noto Sans SC`, `PingFang SC`, `Microsoft YaHei`), toggle ligatures and 2:1 guides, filter/search by style, check favorites into a persistent shortlist, and copy either a formatted selection list or a single combined `brew install --cask` command.

## Capabilities and Constraints

- Zero-build static HTML/CSS/JS deployed directly to GitHub Pages (no bundler, no backend).
- Complete 46-font catalog: 12 independent `0.500em` fonts, 23 Iosevka cuts (Default, Slab, Curly/ss20, Curly Slab, Charon Mono, and `SS01`–`SS18`), 10 classic coding reference fonts (`0.55–0.62em`), and 1 `Sarasa Term SC` baseline.
- Theme switcher limited strictly to Day (light) and Night (dark).
- Bilingual UI strictly Chinese (`zh-CN`) and English (`en`), including bilingual font descriptions and exported lists.
- Live browser DOM `Range.getBoundingClientRect()` alignment error readout, real-time cross-machine local font detection, lazy-loaded Google Fonts bundles (`classic` & `Noto Sans SC`), and `localStorage`-persisted selections.
- Do not commit or push git changes without explicit user approval.

## Evidence on Hand

- `fonts-data.js`: verified metadata, metrics, Homebrew cask names, and bilingual descriptions for all 46 fonts.
- `styles.css`: verified public CDN `@font-face` rules (jsDelivr Nerd Fonts full-box-drawing TTFs, Iosevka Webfonts WOFF2, Agave, Fairfax, and Google Fonts).
- `README.md` and `README.zh-CN.md`: bilingual project documentation.
- No marketing claims, testimonials, or external user counts exist; none may be invented.

## Product Principles

- Proof over assertion: show real rendered fonts and measured pixel drift rather than static screenshots or unverified claims.
- Cross-machine portability: detect installed local fonts dynamically and stream uninstalled fonts via public CDNs without requiring local setup.
- Fast comparison loop: make switching collections, comparing any candidate against `Sarasa Term SC`, shortlisting, and copying install commands effortless.
- Bilingual parity: treat Chinese and English as first-class equals across UI copy, descriptions, and exported output.

## Accessibility & Inclusion

Keyboard-accessible controls with visible focus rings, legible contrast in both Day and Night modes, and respect for `prefers-reduced-motion`.
