---
name: Mono Font Preview
description: Indigo Loom swatchboard for live 2:1 CJK-Latin monospace alignment inspection, pairing a warm ecru-linen control rail in Day with a deep Aizome indigo rail in Night.
colors:
  aizome-indigo: "#1c2d5a"
  aizome-deep: "#132044"
  aizome-hover: "#273e7a"
  aizome-soft: "#e4eaf6"
  night-ecru-accent: "#e6dfc8"
  night-ecru-hover: "#f3eee0"
  dyer-emerald: "#0e6b4b"
  dyer-emerald-soft: "#e1f3eb"
  rail-mint: "#5de0ad"
  persimmon-ochre: "#b34a0a"
  persimmon-ochre-soft: "#fceee3"
  night-emerald: "#34d399"
  night-amber: "#f59e0b"
  ecru-ground: "#f4efe4"
  ivory-paper: "#fbf9f3"
  ecru-alt: "#f0eadc"
  ecru-muted: "#f5f0e5"
  linen-selected: "#eaeff9"
  ecru-tint: "#e8e1d1"
  indigo-ink: "#141d34"
  slate-ink: "#3e4b68"
  mist-ink: "#566380"
  loom-line: "#d3cab7"
  loom-line-soft: "#e2dac9"
  warp-line-strong: "#9aa7c2"
  rail-ivory: "#f7f3e9"
  rail-periwinkle: "#c2d1ee"
  rail-active-ink: "#152348"
  night-ground: "#0c1324"
  night-rail: "#101933"
  night-paper: "#131d33"
  night-ink: "#f0ebe0"
  night-line: "#253659"
typography:
  headline:
    fontFamily: "IBM Plex Sans, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Noto Sans SC, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  section:
    fontFamily: "IBM Plex Sans, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Noto Sans SC, sans-serif"
    fontSize: "17px"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  title:
    fontFamily: "IBM Plex Sans, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Noto Sans SC, sans-serif"
    fontSize: "15px"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "-0.015em"
  body:
    fontFamily: "IBM Plex Sans, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Noto Sans SC, sans-serif"
    fontSize: "12.5px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  label:
    fontFamily: "IBM Plex Sans, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Noto Sans SC, sans-serif"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.04em"
  telemetry:
    fontFamily: "IBM Plex Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "11.5px"
    fontWeight: 600
    lineHeight: 1.45
    fontFeature: "tnum"
  specimen:
    fontFamily: "Candidate Monospace, Hiragino Sans GB, Noto Sans SC, monospace"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  xs: "4px"
  sm: "5px"
  md: "7px"
  canvas: "8px"
  card: "10px"
  stage: "11px"
  pill: "999px"
spacing:
  2xs: "4px"
  xs: "6px"
  sm: "8px"
  md: "12px"
  base: "14px"
  lg: "18px"
  xl: "26px"
  2xl: "28px"
  rail: "276px"
components:
  button-primary:
    backgroundColor: "{colors.aizome-indigo}"
    textColor: "{colors.ivory-paper}"
    rounded: "{rounded.md}"
    padding: "7px 13px"
  button-primary-hover:
    backgroundColor: "{colors.aizome-hover}"
  button-secondary:
    backgroundColor: "{colors.ecru-alt}"
    textColor: "{colors.indigo-ink}"
    rounded: "{rounded.md}"
    padding: "7px 13px"
  button-rail-primary:
    backgroundColor: "{colors.ecru-ground}"
    textColor: "{colors.rail-active-ink}"
    rounded: "{rounded.sm}"
    padding: "7px 10px"
  slide-toggle:
    backgroundColor: "{colors.aizome-deep}"
    textColor: "{colors.rail-periwinkle}"
    rounded: "{rounded.pill}"
    padding: "3px"
  slide-toggle-active:
    backgroundColor: "{colors.ecru-ground}"
    textColor: "{colors.rail-active-ink}"
    rounded: "{rounded.pill}"
    padding: "5px 6px"
  rail-nav-item:
    backgroundColor: "transparent"
    textColor: "{colors.rail-ivory}"
    rounded: "{rounded.md}"
    padding: "8px 10px"
  rail-nav-item-active:
    backgroundColor: "{colors.ecru-ground}"
    textColor: "{colors.rail-active-ink}"
    rounded: "{rounded.md}"
    padding: "8px 10px"
  search-input:
    backgroundColor: "{colors.aizome-deep}"
    textColor: "{colors.rail-ivory}"
    rounded: "{rounded.md}"
    padding: "8px 28px 8px 31px"
  specimen-card:
    backgroundColor: "{colors.ivory-paper}"
    textColor: "{colors.indigo-ink}"
    rounded: "{rounded.card}"
    padding: "15px 18px"
  specimen-card-selected:
    backgroundColor: "{colors.linen-selected}"
    textColor: "{colors.indigo-ink}"
    rounded: "{rounded.card}"
    padding: "15px 18px"
  drift-pill-locked:
    backgroundColor: "{colors.dyer-emerald-soft}"
    textColor: "{colors.dyer-emerald}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
  drift-pill-drifting:
    backgroundColor: "{colors.persimmon-ochre-soft}"
    textColor: "{colors.persimmon-ochre}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
---

# Design System: Mono Font Preview

## Overview

**Creative North Star: "The Indigo Loom Swatchboard"**

Mono Font Preview arranges 46 monospace typefaces like unbleached linen swatch sheets laid across an East Asian indigo dyer's inspection bench. A persistent `276px` control rail — warm unbleached ecru-linen in Day, deep Aizome indigo in Night — anchors navigation, filters, Day/Night lighting, bilingual toggles, and the live Homebrew shortlist on the left, while the right workspace opens into a calm, warm unbleached ecru-linen field where every candidate typeface is inspected live against `Sarasa Term SC`.

Every visual choice favors direct mechanical proof over assertion. Rather than marketing banners or nested card chrome, the workspace opens straight into an operate-mode laboratory: live DOM `Range` geometry drops a vertical warp plumb-thread (`#1c2d5a` Aizome Indigo in Day, `#e6dfc8` Warm Ecru in Night) straight down each box-drawing table's rightmost border (`│`), exposing whether a `0.500em` cut locks flush (`Δ 0.00px`) or a `0.55–0.62em` classic typeface drifts into a persimmon-ochre error band. UI chrome stays crisp and neutral in `IBM Plex Sans` and `IBM Plex Mono` so the 46 rendered specimens carry the surface's typographic voice.

**Key Characteristics:**
- Committed Day/Night rail inversion: a warm ecru-linen control rail on unbleached ecru-linen sheets (`#f4efe4` / `#fbf9f3`) in Day mode, flipping to a deep indigo-vat control rail and surfaces unified by a warm ecru accent (`#e6dfc8`) in Night mode.
- Flat unnested specimen sheets: each swatch renders directly on its ivory cloth card separated only by a `1px dashed` loom hairline—never a card inside a card.
- Live mechanical verification: DOM-measured warp plumb-threads with deduplicated stage telemetry and labeled `2:1 lock` / `Edge drift` proportional fidelity bars turn alignment math into an immediate visual check.
- Strictly bilingual (`zh-CN` / `en`) and two-light (`Day` / `Night`) parity across every control, metric badge, and exported Homebrew command.

## Colors

The palette pairs warm unbleached ecru-linen navigation chrome in Day with steeped Aizome indigo navigation chrome in Night. Dyer's Emerald doubles as the Day rail's control accent; Persimmon Ochre stays strictly for verified alignment telemetry, and Night mode unifies around warm ecru active accents.

### Primary
- **Aizome Indigo** (`#1c2d5a`): Day rail active pills and segmented-switch thumbs, the Day Homebrew preview block, primary workspace actions, active preset tabs, checked checkboxes, selected card border, and locked Day warp plumb-thread.
- **Aizome Deep** (`#132044`): Deep indigo well for recessed controls; Night rail wells step further to `#0a1024`.
- **Aizome Hover** (`#273e7a`): Hover state for primary indigo workspace buttons.
- **Aizome Soft** (`#e4eaf6`): Soft indigo wash for active plumb-thread toggles, stepper hovers, and baseline badges.
- **Night Ecru Accent** (`#e6dfc8`) and **Night Ecru Hover** (`#f3eee0`): Unified luminous warm-ecru accent in Night mode across rail active pills, active preset tabs, primary buttons, checkboxes, focus halos, and locked Night warp plumb-threads (`rgba(230, 223, 200, 0.13)` soft wash).

### Secondary
- **Dyer's Emerald** (`#0e6b4b`): Strict verification pass (`drift ≤ 0.25px`), locally installed badges, pinned on-stage links, `100%` locked fidelity bars in Day mode, and the Day rail's control accent.
- **Dyer's Emerald Soft** (`#e1f3eb`): Tinted fill behind locked status pills and installed badges (paired with `#92d2b9` borders).
- **Rail Mint** (`#5de0ad` Night) and **Dyer's Emerald** (`#0e6b4b` Day): High-legibility signal accent on the rail—range slider tracks, active chip-switch knobs, shortlist count badges, and rail focus outlines; mint on the Night indigo rail, emerald on the Day linen rail.
- **Persimmon Ochre** (`#b34a0a`): Measured right-border drift (`> 0.25px`), drifting warp plumb-threads, dashed drift band edges, and `0.55–0.62em` reference-width tags in Day mode.
- **Persimmon Ochre Soft** (`#fceee3`): Tinted fill behind drifting alignment pills and classic-width badges (paired with `#e8b792` borders).
- **Night Emerald** (`#34d399`) and **Night Amber** (`#f59e0b`): Luminous Night counterparts for locked 2:1 passes and border drift warnings (with Cinnabar Error `#b8252a` Day / `#f87171` Night reserved for diff deletions).

### Neutral
- **Ecru Ground** (`#f4efe4`): Warm unbleached ecru-linen workspace ground and Day control rail background, echoed as the Night rail's active pill surface (`--rail-active-bg`) so controls and cloth belong to one textile.
- **Ivory Paper** (`#fbf9f3`): Crisp bleached linen specimen sheet for the Comparison Stage, default swatch cards, active column toggle pill, and export container.
- **Ecru Alt** (`#f0eadc`) and **Ecru Muted** (`#f5f0e5`): Recessed warm linen tones for the `Sarasa Term SC` reference pane, baseline card, secondary buttons, and subtly quieted `0.55–0.62em` reference cards.
- **Linen Selected** (`#eaeff9`): Cool indigo-tinted wash signaling a shortlisted specimen card (paired with a full Aizome Indigo border).
- **Ecru Tint** (`#e8e1d1`): Warm tinted header bar on the Comparison Stage, column-layout switch well, neutral metadata fact pills, and the Day rail's recessed wells (search, CJK select, and pinned shortlist footer).
- **Indigo Ink** (`#141d34`), **Slate Ink** (`#3e4b68`), and **Mist Ink** (`#566380`): Three-tier ink hierarchy for headings/specimens, bilingual descriptions, and tertiary metadata (`em` ratios, section counts, fidelity labels).
- **Loom Line** (`#d3cab7`), **Loom Line Soft** (`#e2dac9`), and **Warp Line Strong** (`#9aa7c2`): Warm ecru hairlines separating cards, dashed specimen boundaries, and reference borders, stepping to cool slate-indigo on hover and baseline edges.
- **Rail Ivory** (`#f7f3e9`) and **Rail Active Ink** (`#152348`): Rail Ivory is the light-on-indigo type on Day's active pills and Homebrew block; Rail Active Ink remains a deep indigo ink for ecru active controls (Night's active pills use Night Ground `#101933`). **Rail Periwinkle** (`#c2d1ee`) remains a soft periwinkle accent for indigo surfaces; Day rail body text uses Indigo Ink / Mist Ink.
- **Night Ground** (`#0c1324`), **Night Rail** (`#101933`), **Night Paper** (`#131d33`), **Night Ink** (`#f0ebe0`), and **Night Line** (`#253659`): Deep indigo-vat dark theme surfaces with warm parchment ink (selected cards step to `#1b2847`; secondary/tertiary inks `#b0bfd9` / `#8a9dc1`).

### Named Rules
**The Vat-and-Cloth Split Rule.** Split the interface by light: in Day mode, the control rail and its chrome sit on warm unbleached ecru-linen (`#f4efe4`) with Aizome Indigo (`#1c2d5a`) active pills; in Night mode, the rail and controls immerse in deep indigo-vat surfaces (`#101933`) with warm ecru active accents (`#e6dfc8`). Keep specimen inspection sheets on warm ecru-linen (`#f4efe4` / `#fbf9f3` Day, `#0c1324` / `#131d33` Night) so controls never bleed into glyph comparison.

**The Unified Night Ecru Rule.** Use warm ecru (`#e6dfc8`) as the single active and plumb-thread accent across Night mode—matching the rail's active pills—rather than introducing an unrelated bright-blue UI accent.

**The Honest Drift Signal Rule.** Reserve Dyer's Emerald (`#0e6b4b` / `#34d399`) for verified `≤ 0.25px` 2:1 lock or local installation—plus the Day rail's control accent (sliders, active knobs, badges, focus outlines)—and Persimmon Ochre (`#b34a0a` / `#f59e0b`) strictly for measured right-border drift or non-`0.500em` reference cuts—never decorative highlights.

**The Two-Light Contract Rule.** Support strictly Day (`light`) and Night (`dark`) lighting; never add extra theme presets.

## Typography

**Display Font:** None (operate-mode laboratory omits marketing hero display type; the Comparison Stage heading leads cleanly at `20px`).
**Body Font:** IBM Plex Sans (with `-apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", sans-serif`)
**Label/Mono Font:** IBM Plex Mono (with `ui-monospace, SFMono-Regular, Menlo, monospace`)
**Specimen Font:** Live rendered candidate font family + user-selected CJK fallback (`Hiragino Sans GB`, `Sarasa Term SC`, `Noto Sans SC`, `PingFang SC`, or `Microsoft YaHei`)

**Character:** Calm, crisp neo-grotesk chrome with a widened three-step heading hierarchy (`20px → 17px → 15px`) paired against fixed-width `IBM Plex Mono` telemetry so interface controls stay disciplined while the 46 live specimens carry all visual character.

### Hierarchy
- **Headline** (`700`, `20px`, `1.25`, `-0.025em` tracking): Comparison Stage `h1` title anchoring the upper workbench.
- **Section** (`700`, `17px`, `1.3`, `-0.02em` tracking): Category section `h2` headings and Export panel heading (rail brand wordmark sits at `15.5px` bold).
- **Title** (`700`, `15px`, `1.35`, `-0.015em` tracking): Comparison pane font names and specimen swatch card names.
- **Body** (`400`–`500`, `12.5px`–`13px`, `1.5`): Stage subtitle (`13px`), rail category items (`13px`), bilingual font descriptions (`12.5px`, capped at `65ch`), and section/export subtitles (`68ch` max).
- **Label** (`600`, `11px`–`12.5px`, `1.4`, `0.04em` tracking on rail group labels): Rail section headers, preset tabs, buttons, and status badges.
- **Telemetry** (`600`, `10.5px`–`11.5px`, `1.45`, `IBM Plex Mono`, `tabular-nums`): Plumb-thread flags (`10.5px`), fidelity bar labels (`10.5px`), code tags (`10.5px`), Homebrew rail previews (`10.5px`), fact pills (`11px`), and drift pills / counts / pane metrics (`11.5px`).
- **Specimen Canvas** (`400`, `14px` default, `1.55` default, `white-space: pre`): Live monospace grid and code previews, user-adjustable from `11px`–`20px` size and `1.20`–`1.85` leading with live ligature toggling.

### Named Rules
**The Tabular Lock Rule.** Enable `font-variant-numeric: tabular-nums` at `body` and set every count, `em` ratio, fidelity label, and `Δ px` readout in `IBM Plex Mono` so live measurements never jitter horizontally when toggling fonts or CJK fallbacks.

**The Zero-Kicker Rule.** Lead sections with a plain `17px` bold heading, inline monospace count, and muted description—never uppercase eyebrow kickers above headlines.

## Layout

Desktop (`> 1020px`) runs a calm two-zone grid (`276px minmax(0, 1fr)`): a sticky full-viewport (`100vh`) control rail on the left—warm ecru-linen in Day, deep Aizome indigo in Night—and a fluid warm-ecru workspace (`18px 28px 56px` padding, `18px` vertical stack gap) on the right. Inside the rail, scrollable controls (`20px 16px 14px` padding, `14px` gap) sit above a pinned shortlist-and-Homebrew footer (`13px 16px 15px`) so shortlisted fonts remain copyable at any scroll depth.

The right workspace opens above the fold with a compact utility bar (five specimen preset buttons left; tabular aligned/installed counts and a `1 col / 2 cols` segmented switch right, separated by `14px` bottom padding and a `1px` rule), immediately followed by the two-pane Comparison Stage (`minmax(0, 1fr) minmax(0, 1fr)`). Below the stage, the specimen swatchboard defaults to a **2-column desktop grid** (`repeat(2, minmax(0, 1fr))`, `12px` gap) where each card stacks metadata above its specimen sample separated by a `1px dashed` top hairline; switching to `1 col` opens wide single-column rows (`minmax(250px, 310px) minmax(0, 1fr)`, `18px` gap) with a `1px dashed` vertical hairline between metadata and sample. Section headers maintain clear optical grouping with `26px` top margin versus `12px` bottom margin (`8px` top on the first group).

Two breakpoints govern responsive collapse:
- **`≤ 1180px` (Card Stack):** Single-column wide rows collapse their `250–310px` side-by-side split into a vertical stack (`12px` gap) and switch their dashed canvas divider from `border-left` to `border-top`.
- **`≤ 1020px` (Mobile Rail):** The shell collapses to `1fr`, revealing a sticky `58px` control top bar (`mobile-bar`, ecru in Day, deep indigo in Night) with drawer trigger, brand wordmark, and quick language/theme pills. The rail converts into a fixed slide-in drawer (`min(320px, 90vw)`, sliding from `translateX(-104%)` to `0`) over a `55%` deep-indigo scrim; the Comparison Stage stacks vertically (`border-top` replaces `border-left`); workspace padding tightens to `14px 16px 40px`; and the `1 col / 2 cols` switch hides, forcing `1fr`.

## Elevation & Depth

Depth comes from warm tonal stepping (`#f4efe4` ecru ground → `#fbf9f3` ivory sheet → `#f0eadc` reference pane) and `1px` hairline borders rather than heavy shadows. Specimen cards sit flat at rest and lift subtly only on pointer hover; the Comparison Stage carries a single quiet ambient shadow at rest to anchor the primary inspection workbench.

### Shadow Vocabulary
- **Stage Resting / Card Hover Ambient** (`box-shadow: 0 2px 10px rgba(20, 29, 52, 0.05)` in Day; `0 6px 20px rgba(3, 7, 18, 0.35)` in Night): Grounds the Comparison Stage at rest and signals pointer hover on specimen cards.
- **Segmented Active Pill** (`box-shadow: 0 1px 2px rgba(21, 30, 52, 0.08)`): Micro-elevation under the active column-layout toggle button.
- **Focus Halo** (`box-shadow: 0 0 0 3px rgba(28, 45, 90, 0.22)` in Day; `0 0 0 3px rgba(230, 223, 200, 0.28)` in Night): Reinforces keyboard focus on custom/export textareas and flashes the export box on jump from the rail.
- **Mobile Drawer Edge** (`box-shadow: 12px 0 36px rgba(0, 0, 0, 0.35)`): Separates the fixed slide-out control rail over the dimmed workspace at `≤ 1020px`.

### Named Rules
**The Flat-Cloth Rule.** Keep specimen cards flat at rest with full-perimeter `1px` borders and unnested specimen canvases separated by a `1px dashed` loom hairline—never resting drop shadows on catalog cards, never one-sided vertical accent bars, and never nested sub-cards inside a swatch.

## Shapes

The corner scale stays engineered and quiet: `4px` for keycaps, custom checkboxes, code tags, and plumb flags; `5px`–`6px` for compact chips, fact pills, and rail footer buttons; `7px` for primary controls, inputs, selects, preset buttons, and segmented pickers; `8px`–`9px` for monospace textareas; `10px` for specimen swatch cards and empty states; and `11px` for major framing containers (Comparison Stage and Export panel). Full capsules (`999px`) are reserved exclusively for sliding binary switches, chip-switch tracks, status/drift capsules, shortlist badges, mobile action pills, and `5px` fidelity bars.

Outer surfaces carry complete 4-side `1px` solid borders (`1.5px` on checkboxes and the vertical plumb thread), while inner specimen separation uses a single `1px dashed` hairline. All interface icons are inline stroke SVGs (`11px`–`18px`, `1.6px`–`2px` round caps, `currentColor`)—never emoji or external icon fonts.

## Components

Controls feel crisp, immediate, and mechanical—quiet at rest, unmistakably decisive when active or selected.

### Buttons
- **Shape:** Engineered rounded rectangle (`7px` radius on workspace buttons; `6px` on compact rail footer buttons and stage pick toggles).
- **Primary:** Solid Aizome Indigo (`#1c2d5a`, `7px 13px` padding, `12.5px` weight `600`) shifting to Aizome Hover (`#273e7a`) on hover; switches to Night Ecru Accent (`#e6dfc8`) with `#0c1324` ink in Night mode. Disabled state drops to `0.42` opacity.
- **Secondary:** Ecru Alt (`#f0eadc`) fill with `1px` Loom Line border and Indigo Ink text, stepping to Ecru Tint (`#e8e1d1`) and Warp Line Strong border on hover.
- **Rail Footer Buttons:** Day Aizome Indigo (`#1c2d5a`) primary button with Rail Ivory text; Night Ecru Accent (`#e6dfc8`) primary with deep indigo ink (`7px 10px`, `12px` bold), paired with a transparent ghost button bordered by `--rail-border-strong` (`rgba(28, 45, 90, 0.28)` Day / `rgba(232, 226, 210, 0.28)` Night).
- **Text & Stepper Actions:** Borderless inline icon-plus-label actions (`12px` weight `600`, Slate Ink → Accent hover, Dyer's Emerald when pinned on stage) and `30×30px` flush previous/next steppers flanking the stage font select.
- **Hover / Focus:** `140ms–160ms ease` transitions; `2px solid` `:focus-visible` outlines (`2px` offset) using `--accent` in the workspace and the rail accent (Dyer's Emerald in Day, Rail Mint in Night) inside the rail.

### Chips & Toggles
- **Sliding-Chip Binary Switch (Day/Night, ZH/EN):** Full capsule (`999px`) in Ecru Tint (`#e8e1d1`) in Day and deep indigo (`#0a1024`) in Night (`3px` inset), housing a two-column transparent button grid over an absolute sliding thumb (Aizome Indigo in Day, Ecru in Night; `220ms cubic-bezier(0.16, 1, 0.3, 1)`). Active buttons shift only text color (`--rail-active-ink`), letting the sliding thumb glide unobstructed underneath.
- **Chip Switch (Ligatures, Shortlist Only):** Inline `34×19px` capsule track (`999px`) with a `13px` circular knob that glides `15px` right (`220ms cubic-bezier(0.16, 1, 0.3, 1)`) into the rail accent (Dyer's Emerald `#0e6b4b` Day, Rail Mint `#5de0ad` Night) on a translucent accent wash when active.
- **Telemetry & Fact Pills:** Monospace `11px`–`11.5px` pills (`999px` on stage drift pills; `5px` radius on card fact pills) paired with a `6px` status dot. Neutral pills sit on Ecru Tint; locked/installed pills switch to Dyer's Emerald Soft + border; drifting/classic pills switch to Persimmon Ochre Soft + border.
- **Shortlist Chips:** Compact `5px`-radius translucent chips (`rgba(28, 45, 90, 0.08)` Day / `rgba(255, 255, 255, 0.1)` Night) inside the rail footer with inline `11px` SVG dismiss buttons (up to 4 chips plus `+N` overflow).

### Cards / Containers
- **Specimen Card:** `10px`-radius Ivory Paper (`#fbf9f3`) container with `1px` Loom Line border and `15px 18px` padding. Its specimen canvas renders directly on the card surface (no nested background box or inner border radius), separated cleanly from metadata by a `1px dashed` Loom Line (`border-top` in default 2-column mode and `≤ 1180px`; `border-left` in 1-column desktop mode).
- **States:** Flat at rest; hover strengthens border to Warp Line Strong (`#9aa7c2`) with ambient card shadow; selected cards shift to Linen Selected (`#eaeff9` Day / `#1b2847` Night) with a full `--accent` border; `0.55–0.62em` reference cards sit on Ecru Muted (`#f5f0e5`) with Loom Line Soft border; the `Sarasa Term SC` baseline card sits on Ecru Alt with Warp Line Strong border.
- **Comparison Stage & Export Panel:** `11px`-radius Ivory Paper framed containers with `1px` Loom Line border; the stage leads with an Ecru Tint (`#e8e1d1`) control bar (`12px 18px`) above two `16px 20px 18px` panes (`Sarasa Term SC` recessed in Ecru Alt on the right).

### Inputs / Fields
- **Rail Search Input:** Warm Ecru Tint well (`#e8e1d1`) in Day / deep indigo (`#0a1024`) in Night, `7px` radius, `8px 28px 8px 31px` padding with leading `14px` search SVG and trailing `4px`-radius `/` keyboard shortcut keycap; focus switches border to the rail accent and lifts the fill to Ivory Paper (`#fbf9f3`) in Day / deepest indigo (`#070c1a`) in Night.
- **Selects & Sliders:** Native `<select>` styled with `appearance: none` and custom `12px–13px` SVG chevron (Ecru Tint well inside the Day rail / deep indigo well inside the Night rail; flush transparent inside the `7px`-radius stage picker); `4px` range sliders using native `accent-color: var(--rail-mint)` (Dyer's Emerald Day / Rail Mint Night) paired with monospace `<output>` values.
- **Custom Checkbox & Textareas:** `17×17px` `4px`-radius checkbox filling `--accent` when checked; `8px–9px`-radius `IBM Plex Mono` textareas (`12.5px–13px`) with focus halo (`shadow-focus`) on focus and export jump.

### Navigation
- **Left Control Rail:** Four category tab buttons (`8px 10px` padding, `7px` radius, `13px` weight `500`) displaying right-aligned `IBM Plex Mono` counts (`min-width: 24px`). Hover adds a subtle indigo veil (`rgba(28, 45, 90, 0.08)`) in Day / `10%` white veil in Night; the active category flips decisively to Aizome Indigo (`#1c2d5a`) with Rail Ivory text in Day, and Night Ecru Accent (`#e6dfc8`) with deep indigo ink in Night.
- **Workspace Preset Bar:** Horizontal wrap of `7px`-radius Ivory Paper tabs (`6px 12px`, `12.5px` weight `600`); active preset fills `--accent`.
- **Mobile Navigation (`≤ 1020px`):** `58px` sticky control bar (ecru in Day, deep indigo in Night) with `44px` drawer button and `44px`-tall capsule pills for instant language and Day/Night toggling, opening the full rail as a `280ms` slide-in drawer.

### Warp-Weft Plumb Thread & Labeled Fidelity Meter
The system's signature verification instrument overlays each Comparison Stage canvas with a DOM `Range`-measured vertical plumb line pinned to the exact pixel center of the table's rightmost box-drawing border (`│`):
- **Locked (`drift ≤ 0.25px`):** Renders a crisp `1.5px` vertical thread (`82%` opacity) and centered `4px`-radius `10.5px` monospace flag (`Δ 0.00px`) in committed loom ink—Aizome Indigo (`#1c2d5a`) with `#fbf9f3` text in Day mode, or Warm Ecru (`#e6dfc8`) with `#101933` text in Night mode.
- **Drifting (`drift > 0.25px`):** Switches thread and flag to Persimmon Ochre (`#b34a0a` Day / `#f59e0b` Night) and exposes a translucent drift band (`rgba(179, 74, 10, 0.16)` Day / `rgba(245, 158, 11, 0.22)` Night) bounded on the right by a `1.5px` dashed persimmon line spanning `minRight → maxRight`.
- **Deduplicated Stage Readout & Card Fidelity Meter:** While the plumb thread is active on a stage pane (`has-plumb`), the header's duplicate `.drift-pill` hides automatically so each pane presents one crisp `Δ` measurement. Each specimen card echoes the live result with a labeled `5px`-tall (`150px` max) capsule fidelity bar preceded by an explicit `10.5px` monospace status label (`2:1 锁齐` / `2:1 lock` at `100%` emerald or `右缘偏移` / `Edge drift` at proportionally shortened persimmon), hiding cleanly on non-grid presets. All transitions glide on `200ms–240ms cubic-bezier(0.16, 1, 0.3, 1)` and collapse to `0.01ms` under `prefers-reduced-motion: reduce`.

## Do's and Don'ts

### Do:
- **Do** enforce The Vat-and-Cloth Split Rule: keep global controls on the light-keyed rail surface (Ecru Ground `#f4efe4` Day / Night Rail `#101933` Night) and specimen sheets on warm unbleached ecru-linen (`#f4efe4` / `#fbf9f3` Day, `#0c1324` / `#131d33` Night).
- **Do** unify Night active accents and locked plumb-threads around Warm Ecru (`#e6dfc8`) rather than introducing a separate bright-blue UI accent.
- **Do** render specimen canvases directly on the card sheet separated by a `1px dashed` loom hairline—never as a nested sub-card.
- **Do** keep sliding binary toggle buttons transparent so the sliding `.slide-thumb` glides cleanly beneath active text.
- **Do** set every count, `em` ratio, fidelity label (`2:1 lock` / `2:1 锁齐`), and `Δ px` readout in `IBM Plex Mono` with `tabular-nums`, and collapse all transitions to `0.01ms` under `prefers-reduced-motion: reduce`.

### Don't:
- **Don't** add uppercase eyebrow kickers above section headings or insert a marketing hero banner ahead of the Comparison Stage.
- **Don't** apply one-sided colored accent bars, nested canvas cards, or resting drop shadows to specimen cards in the swatchboard grid.
- **Don't** paint an opaque background on active sliding-toggle buttons or duplicate the stage `Δ` drift pill while the plumb-thread flag is visible.
- **Don't** add theme modes beyond Day and Night, or replace real browser-rendered specimens and DOM `Range` measurements with static images.
- **Don't** substitute emoji or external icon-font packages for inline stroke SVGs (`1.6–2px`, `currentColor`).
