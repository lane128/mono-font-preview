---
name: Font Preview · Terminal & IDE Monospace Workbench
description: Dual-page pure Terminal container and multi-language IDE code preview with Google Day / JetBrains Night outer webpage modes, 12 shared Terminal & IDE color schemes, strict webpage UI font isolation, Apple 3-dot window chrome, live DOM 2:1 optical plumb measurement, and slash-command interaction.
site_modes:
  day: { brand: "Google", backdrop: "#F4F6FA", nav: "#FFFFFF", accent: "#4285F4", ink: "#1F2329", ok: "#1E8E3E", warn: "#EA4335" }
  night: { brand: "JetBrains", backdrop: "#131316", nav: "#19191C", accent: "#FF2D90", ink: "#F5F5F7", ok: "#00D886", blue: "#167DFF" }
terminal_ide_schemes:
  dark: ["Tokyo Night", "Dracula", "Catppuccin Mocha", "One Dark Pro", "Nord", "Gruvbox Dark", "Solarized Dark", "GitHub Dark"]
  light: ["GitHub Light", "One Light", "Solarized Light", "Catppuccin Latte"]
typography:
  uiMono: "IBM Plex Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
  uiSans: "IBM Plex Sans, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Noto Sans SC, sans-serif"
  scale:
    heading: "18px"
    body: "15px"
    small: "13px"
---

# Font Preview · Terminal & IDE Design System

## Core Principles
- **Outer Webpage Day/Night (`themes-data.js`)**: Day mode uses the **Google** palette (`#F4F6FA` backdrop, `#FFFFFF` nav, `#4285F4` accent); Night mode uses the **JetBrains** palette (`#131316` backdrop, `#19191C` nav, `#FF2D90` accent).
- **Shared Popular Terminal & IDE Color Schemes (`ide-data.js`)**: Both Terminal and IDE share 12 curated developer color schemes (8 Dark + 4 Light: Tokyo Night, Dracula, Catppuccin Mocha, One Dark Pro, Nord, Gruvbox Dark, Solarized Dark, GitHub Dark, GitHub Light, One Light, Solarized Light, Catppuccin Latte), selectable via the side guide dropdown, IDE toolbar dropdown, `/theme <name>`, or `/config`.
- **Strict Webpage UI Font Isolation**: Changing the active monospace font ONLY updates `--active-font-family` inside the Terminal viewport and IDE code buffers. All surrounding webpage chrome remains locked to `IBM Plex Sans` / `IBM Plex Mono`.
- **Pure Terminal Interior + Side Usage Guide**: Terminal displays strictly terminal output, specimens, Tmux split panes, command logs, TUI docks, and the `❯` prompt. All font telemetry, Terminal color scheme picker, quick actions, and command docs live beside it in `.side-guide`.
