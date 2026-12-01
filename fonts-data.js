window.FONT_CATALOG = [
  // =========================================================================
  // 1. 独立设计的 0.500em 英文字体（12 款 · 严格 2:1 对齐）
  // =========================================================================
  {
    name: "Agave",
    cat: "indep",
    section: "indep",
    latin: "'Agave Nerd Font Mono', 'Agave', 'Agave Web'",
    localCheck: ["Agave Nerd Font Mono", "Agave"],
    metrics: "0.500em",
    desc: "极简高挑微圆润的开源编程字体 · 线条干净通透，小字号终端观感极舒适",
    brew: "brew install --cask font-agave-nerd-font",
    tags: "极简 圆润 高挑 0.5"
  },
  {
    name: "Ubuntu Mono (NF)",
    cat: "indep",
    section: "indep",
    latin: "'UbuntuMono Nerd Font Mono', 'Ubuntu Mono', 'UbuntuMono NF Web'",
    localCheck: ["UbuntuMono Nerd Font Mono", "Ubuntu Mono"],
    metrics: "0.500em",
    desc: "经典人文修长等宽 · 务必用经典版或 Nerd Font 版（新版 Ubuntu Sans Mono 宽 0.56em 会错位）",
    brew: "brew install --cask font-ubuntu-mono-nerd-font",
    tags: "经典 人文 ubuntu 0.5"
  },
  {
    name: "M PLUS 1 Code",
    cat: "indep",
    section: "indep",
    latin: "'M PLUS 1 Code'",
    localCheck: ["M PLUS 1 Code"],
    metrics: "0.500em",
    desc: "日本 M+ 几何修长等宽 · 现代克制，自带 1.0em 汉字度量且与简体回退极搭",
    brew: "brew install --cask font-m-plus-1-code",
    tags: "日本 几何 mplus 0.5"
  },
  {
    name: "M+ Code Latin 50 (NF)",
    cat: "indep",
    section: "indep",
    latin: "'M+CodeLat50 Nerd Font Mono', 'MPlusCode50 NF Web'",
    localCheck: ["M+CodeLat50 Nerd Font Mono"],
    metrics: "0.500em",
    desc: "M PLUS Code 纯拉丁 50% 半宽版（Nerd Font 全量制表符）· 现代干练无衬线",
    brew: "brew install --cask font-m-plus-code-latin",
    tags: "日本 纯英文 半宽 mplus 0.5"
  },
  {
    name: "Inconsolata",
    cat: "indep",
    section: "indep",
    latin: "'Inconsolata Nerd Font Mono', 'Inconsolata', 'Inconsolata NF Web'",
    localCheck: ["Inconsolata Nerd Font Mono", "Inconsolata"],
    metrics: "0.500em",
    desc: "经典人文修长等宽 · 比 Iosevka 柔和舒展，适合长时阅读",
    brew: "brew install --cask font-inconsolata-nerd-font",
    tags: "经典 人文 inconsolata 0.5"
  },
  {
    name: "InconsolataGo",
    cat: "indep",
    section: "indep",
    latin: "'InconsolataGo Nerd Font Mono', 'InconsolataGo Web'",
    localCheck: ["InconsolataGo Nerd Font Mono"],
    metrics: "0.500em",
    desc: "Inconsolata 直引号优化版 · 修正原版弯单引号，代码视觉更利落",
    brew: "brew install --cask font-inconsolata-go-nerd-font",
    tags: "直引号 inconsolata go 0.5"
  },
  {
    name: "Ligconsolata",
    cat: "indep",
    section: "indep",
    latin: "'Ligconsolata', 'Inconsolata NF Web'",
    localCheck: ["Ligconsolata"],
    localOnlyNote: "未装时回退至 Inconsolata",
    metrics: "0.500em",
    desc: "Inconsolata 编程连字增强版 · 兼具经典人文气质与代码连字",
    tags: "连字 inconsolata 0.5"
  },
  {
    name: "ZedMono (标准版)",
    cat: "indep",
    section: "indep",
    latin: "'ZedMono Nerd Font', 'ZedMono Nerd Font Mono', 'Iosevka Base Web'",
    localCheck: ["ZedMono Nerd Font", "ZedMono Nerd Font Mono"],
    localOnlyNote: "需本机安装 font-zed-mono-nerd-font",
    metrics: "0.500em",
    desc: "Zed 编辑器官方标准宽度版（注意不是 0.6em 的 Extended 版）· 标准版天然 0.500em 完美对齐",
    brew: "brew install --cask font-zed-mono-nerd-font",
    tags: "zed 编辑器 标准版 0.5"
  },
  {
    name: "Monofur",
    cat: "indep",
    section: "indep",
    latin: "'Monofur Nerd Font Mono', 'Monofur', 'Monofur Web'",
    localCheck: ["Monofur Nerd Font Mono", "Monofur"],
    metrics: "0.500em",
    desc: "独特圆弧几何风（Eurofurence 血统）· 极具辨识度且严格半宽对齐",
    brew: "brew install --cask font-monofur-nerd-font",
    tags: "圆弧 几何 独特 0.5"
  },
  {
    name: "Lekton (NF)",
    cat: "indep",
    section: "indep",
    latin: "'Lekton Nerd Font Mono', 'Lekton NF Web'",
    localCheck: ["Lekton Nerd Font Mono"],
    metrics: "0.500em",
    desc: "源自 Olivetti 打字机的现代工业风 · 装 Nerd Font 版以补齐 0.5em 制表符",
    brew: "brew install --cask font-lekton-nerd-font",
    tags: "打字机 工业 复古 0.5"
  },
  {
    name: "Terminus (Terminess NF)",
    cat: "indep",
    section: "indep",
    latin: "'Terminess Nerd Font Mono', 'Terminess NF Web'",
    localCheck: ["Terminess Nerd Font Mono"],
    metrics: "0.500em",
    desc: "经典硬核点阵风终端字体 · 锐利像素感，高密度终端表格对齐神器",
    brew: "brew install --cask font-terminess-ttf-nerd-font",
    tags: "点阵 像素 硬核 终端 0.5"
  },
  {
    name: "Fairfax",
    cat: "indep",
    section: "indep",
    latin: "'Fairfax', 'Fairfax Web'",
    localCheck: ["Fairfax"],
    metrics: "0.500em",
    desc: "超全 Unicode 覆盖的复古 6×12 半宽终端字体 · 复古像素比例，自带海量符号",
    brew: "brew install --cask font-fairfax",
    tags: "像素 复古 unicode 符号 0.5"
  },

  // =========================================================================
  // 2. Iosevka 全变体（23 款：5 基础结构 + 18 Stylistic Sets）
  // =========================================================================
  {
    name: "Iosevka (原生默认)",
    cat: "iosevka",
    section: "iosevka-struct",
    code: "default",
    latin: "'Iosevka Term', 'Iosevka', 'Iosevka Base Web'",
    localCheck: ["Iosevka Term", "Iosevka"],
    metrics: "0.500em",
    desc: "原生无衬线机械骨架 · Sarasa Term SC 的纯英文母体",
    brew: "brew install --cask font-iosevka",
    tags: "iosevka 默认 母体 0.5"
  },
  {
    name: "Iosevka Slab",
    cat: "iosevka",
    section: "iosevka-struct",
    code: "slab",
    latin: "'Iosevka Term Slab', 'Iosevka Slab', 'Iosevka Slab Web'",
    localCheck: ["Iosevka Term Slab", "Iosevka Slab"],
    metrics: "0.500em",
    desc: "粗衬线骨架 · 字母底部带清晰平直衬线，1/l/I 辨识度极强",
    brew: "brew install --cask font-iosevka-slab",
    tags: "iosevka 衬线 slab 0.5"
  },
  {
    name: "Iosevka Curly",
    cat: "iosevka",
    section: "iosevka-struct",
    code: "ss20",
    latin: "'Iosevka Term Curly', 'Iosevka Curly', 'Iosevka Curly Web'",
    localCheck: ["Iosevka Term Curly", "Iosevka Curly"],
    metrics: "0.500em",
    desc: "柔和弯钩骨架（等同于 ss20）· k/l/f/r/t 带温润弧线，削弱冷硬感",
    brew: "brew install --cask font-iosevka-curly",
    tags: "iosevka 弯钩 柔和 curly ss20 0.5"
  },
  {
    name: "Iosevka Curly Slab",
    cat: "iosevka",
    section: "iosevka-struct",
    code: "curly-slab",
    latin: "'Iosevka Term Curly Slab', 'Iosevka Curly Slab', 'Iosevka Curly Slab Web'",
    localCheck: ["Iosevka Term Curly Slab", "Iosevka Curly Slab"],
    metrics: "0.500em",
    desc: "弯钩 + 衬线双特征融合 · 兼具人文书卷气与 0.5em 紧凑度",
    brew: "brew install --cask font-iosevka-curly-slab",
    tags: "iosevka 弯钩 衬线 curly slab 0.5"
  },
  {
    name: "Iosevka Charon Mono",
    cat: "iosevka",
    section: "iosevka-struct",
    code: "charon",
    latin: "'Iosevka Charon Mono'",
    localCheck: ["Iosevka Charon Mono"],
    metrics: "0.500em",
    desc: "Google Fonts 官方收录精调版 · 线条均衡克制，适合 Web 与终端统一",
    brew: "brew install --cask font-iosevka-charon-mono",
    tags: "iosevka google charon 0.5"
  },
  { name: "Iosevka SS01 · Andale Mono", cat: "iosevka", section: "iosevka-ss", code: "ss01", latin: "'Iosevka Term SS01', 'Iosevka SS01', 'Iosevka SS01 Web'", localCheck: ["Iosevka Term SS01", "Iosevka SS01"], metrics: "0.500em", desc: "Andale Mono 风格 · 经典的点心 0、直尾 1 与简洁几何笔画", brew: "brew install --cask font-iosevka-ss01", tags: "iosevka ss01 andale 0.5" },
  { name: "Iosevka SS02 · Anonymous Pro", cat: "iosevka", section: "iosevka-ss", code: "ss02", latin: "'Iosevka Term SS02', 'Iosevka SS02', 'Iosevka SS02 Web'", localCheck: ["Iosevka Term SS02", "Iosevka SS02"], metrics: "0.500em", desc: "Anonymous Pro 风格 · 复古人文终端气质，斜杠 0 与双层 g", brew: "brew install --cask font-iosevka-ss02", tags: "iosevka ss02 anonymous 0.5" },
  { name: "Iosevka SS03 · Consolas", cat: "iosevka", section: "iosevka-ss", code: "ss03", latin: "'Iosevka Term SS03', 'Iosevka SS03', 'Iosevka SS03 Web'", localCheck: ["Iosevka Term SS03", "Iosevka SS03"], metrics: "0.500em", desc: "Consolas 风格 · 复刻微软经典开发字体特征，半宽对齐", brew: "brew install --cask font-iosevka-ss03", tags: "iosevka ss03 consolas 微软 0.5" },
  { name: "Iosevka SS04 · Menlo", cat: "iosevka", section: "iosevka-ss", code: "ss04", latin: "'Iosevka Term SS04', 'Iosevka SS04', 'Iosevka SS04 Web'", localCheck: ["Iosevka Term SS04", "Iosevka SS04"], metrics: "0.500em", desc: "Menlo 风格 · 复刻 macOS 经典 Menlo，圆润大方、点心 0", brew: "brew install --cask font-iosevka-ss04", tags: "iosevka ss04 menlo macos 0.5" },
  { name: "Iosevka SS05 · Fira Mono", cat: "iosevka", section: "iosevka-ss", code: "ss05", latin: "'Iosevka Term SS05', 'Iosevka SS05', 'Iosevka SS05 Web'", localCheck: ["Iosevka Term SS05", "Iosevka SS05"], metrics: "0.500em", desc: "Fira Mono 风格 · 现代人文折线，带 Fira 标志性 r/g/i 细节", brew: "brew install --cask font-iosevka-ss05", tags: "iosevka ss05 fira 0.5" },
  { name: "Iosevka SS06 · Liberation Mono", cat: "iosevka", section: "iosevka-ss", code: "ss06", latin: "'Iosevka Term SS06', 'Iosevka SS06', 'Iosevka SS06 Web'", localCheck: ["Iosevka Term SS06", "Iosevka SS06"], metrics: "0.500em", desc: "Liberation Mono 风格 · Linux 经典清晰无衬线等宽字形", brew: "brew install --cask font-iosevka-ss06", tags: "iosevka ss06 liberation linux 0.5" },
  { name: "Iosevka SS07 · Monaco", cat: "iosevka", section: "iosevka-ss", code: "ss07", latin: "'Iosevka Term SS07', 'Iosevka SS07', 'Iosevka SS07 Web'", localCheck: ["Iosevka Term SS07", "Iosevka SS07"], metrics: "0.500em", desc: "Monaco 风格 · 苹果复古灵动风格，单层 a/g 与长尾斜杠 0", brew: "brew install --cask font-iosevka-ss07", tags: "iosevka ss07 monaco 苹果 0.5" },
  { name: "Iosevka SS08 · PragmataPro", cat: "iosevka", section: "iosevka-ss", code: "ss08", latin: "'Iosevka Term SS08', 'Iosevka SS08', 'Iosevka SS08 Web'", localCheck: ["Iosevka Term SS08", "Iosevka SS08"], metrics: "0.500em", desc: "PragmataPro 风格 · 付费标杆开源平替，极紧致锐利", brew: "brew install --cask font-iosevka-ss08", tags: "iosevka ss08 pragmatapro 0.5" },
  { name: "Iosevka SS09 · Source Code Pro", cat: "iosevka", section: "iosevka-ss", code: "ss09", latin: "'Iosevka Term SS09', 'Iosevka SS09', 'Iosevka SS09 Web'", localCheck: ["Iosevka Term SS09", "Iosevka SS09"], metrics: "0.500em", desc: "Source Code Pro 风格 · Adobe 优雅克制骨架，点心 0 与衬线 i/l", brew: "brew install --cask font-iosevka-ss09", tags: "iosevka ss09 source code pro adobe 0.5" },
  { name: "Iosevka SS10 · Envy Code R", cat: "iosevka", section: "iosevka-ss", code: "ss10", latin: "'Iosevka Term SS10', 'Iosevka SS10', 'Iosevka SS10 Web'", localCheck: ["Iosevka Term SS10", "Iosevka SS10"], metrics: "0.500em", desc: "Envy Code R 风格 · 小字号高清晰复古编程风，开放字怀", brew: "brew install --cask font-iosevka-ss10", tags: "iosevka ss10 envy code 0.5" },
  { name: "Iosevka SS11 · X Window", cat: "iosevka", section: "iosevka-ss", code: "ss11", latin: "'Iosevka Term SS11', 'Iosevka SS11', 'Iosevka SS11 Web'", localCheck: ["Iosevka Term SS11", "Iosevka SS11"], metrics: "0.500em", desc: "X11 / X Window 经典终端风格 · 硬朗直截的传统 Unix 终端味道", brew: "brew install --cask font-iosevka-ss11", tags: "iosevka ss11 x11 unix 0.5" },
  { name: "Iosevka SS12 · Ubuntu Mono", cat: "iosevka", section: "iosevka-ss", code: "ss12", latin: "'Iosevka Term SS12', 'Iosevka SS12', 'Iosevka SS12 Web'", localCheck: ["Iosevka Term SS12", "Iosevka SS12"], metrics: "0.500em", desc: "Ubuntu Mono 风格 · 独特人文切角与单层 g，带温暖灵动感", brew: "brew install --cask font-iosevka-ss12", tags: "iosevka ss12 ubuntu 0.5" },
  { name: "Iosevka SS13 · Lucida", cat: "iosevka", section: "iosevka-ss", code: "ss13", latin: "'Iosevka Term SS13', 'Iosevka SS13', 'Iosevka SS13 Web'", localCheck: ["Iosevka Term SS13", "Iosevka SS13"], metrics: "0.500em", desc: "Lucida Console 风格 · 开阔清晰，无点/空心 0 与经典人文比例", brew: "brew install --cask font-iosevka-ss13", tags: "iosevka ss13 lucida 0.5" },
  { name: "Iosevka SS14 · JetBrains Mono", cat: "iosevka", section: "iosevka-ss", code: "ss14", latin: "'Iosevka Term SS14', 'Iosevka SS14', 'Iosevka SS14 Web'", localCheck: ["Iosevka Term SS14", "Iosevka SS14"], metrics: "0.500em", desc: "JetBrains Mono 风格 · 现代工整几何感，半宽解决原版 0.6em 错位", brew: "brew install --cask font-iosevka-ss14", tags: "iosevka ss14 jetbrains 0.5" },
  { name: "Iosevka SS15 · IBM Plex Mono", cat: "iosevka", section: "iosevka-ss", code: "ss15", latin: "'Iosevka Term SS15', 'Iosevka SS15', 'Iosevka SS15 Web'", localCheck: ["Iosevka Term SS15", "Iosevka SS15"], metrics: "0.500em", desc: "IBM Plex Mono 风格 · 标志性机械切角与优雅斜体韵味", brew: "brew install --cask font-iosevka-ss15", tags: "iosevka ss15 ibm plex 0.5" },
  { name: "Iosevka SS16 · PT Mono", cat: "iosevka", section: "iosevka-ss", code: "ss16", latin: "'Iosevka Term SS16', 'Iosevka SS16', 'Iosevka SS16 Web'", localCheck: ["Iosevka Term SS16", "Iosevka SS16"], metrics: "0.500em", desc: "PT Mono 风格 · 俄派人文等宽，宽底脚衬线与舒展曲线", brew: "brew install --cask font-iosevka-ss16", tags: "iosevka ss16 pt mono 0.5" },
  { name: "Iosevka SS17 · Recursive Mono", cat: "iosevka", section: "iosevka-ss", code: "ss17", latin: "'Iosevka Term SS17', 'Iosevka SS17', 'Iosevka SS17 Web'", localCheck: ["Iosevka Term SS17", "Iosevka SS17"], metrics: "0.500em", desc: "Recursive Mono 风格 · 带一点手写活泼感的现代几何等宽", brew: "brew install --cask font-iosevka-ss17", tags: "iosevka ss17 recursive 0.5" },
  { name: "Iosevka SS18 · Input Mono", cat: "iosevka", section: "iosevka-ss", code: "ss18", latin: "'Iosevka Term SS18', 'Iosevka SS18', 'Iosevka SS18 Web'", localCheck: ["Iosevka Term SS18", "Iosevka SS18"], metrics: "0.500em", desc: "Input Mono 风格 · 极清爽利落的单层 a/g 与紧凑标点", brew: "brew install --cask font-iosevka-ss18", tags: "iosevka ss18 input mono 0.5" },

  // =========================================================================
  // 3. 经典主流编程字体对照（8 款 · 0.58–0.62em 非半宽对照）
  // =========================================================================
  {
    name: "JetBrains Mono",
    cat: "classic",
    section: "classic",
    latin: "'JetBrains Mono'",
    localCheck: ["JetBrains Mono"],
    metrics: "0.600em",
    desc: "最热门现代编程字体 · 高 x-height 与丰富连字，但 0.6em 配中文会错位（半宽平替见 Iosevka SS14）",
    brew: "brew install --cask font-jetbrains-mono-nerd-font",
    tags: "jetbrains 热门 连字 0.6"
  },
  {
    name: "Fira Code",
    cat: "classic",
    section: "classic",
    latin: "'Fira Code'",
    localCheck: ["Fira Code"],
    metrics: "0.600em",
    desc: "编程连字鼻祖 · 人文折线清晰耐看，0.6em 配中文会错位（半宽平替见 Iosevka SS05）",
    brew: "brew install --cask font-fira-code-nerd-font",
    tags: "fira 连字 热门 0.6"
  },
  {
    name: "IBM Plex Mono",
    cat: "classic",
    section: "classic",
    latin: "'IBM Plex Mono'",
    localCheck: ["IBM Plex Mono"],
    metrics: "0.600em",
    desc: "IBM 工业美学等宽 · 优雅斜体与机械切角，0.6em 配中文会错位（半宽平替见 Iosevka SS15）",
    brew: "brew install --cask font-ibm-plex-mono",
    tags: "ibm plex 工业 0.6"
  },
  {
    name: "Geist Mono",
    cat: "classic",
    section: "classic",
    latin: "'Geist Mono'",
    localCheck: ["Geist Mono"],
    metrics: "0.600em",
    desc: "Vercel 推出的瑞士极简几何等宽 · 现代科技感极强，宽 0.6em",
    brew: "brew install --cask font-geist-mono-nerd-font",
    tags: "vercel geist 极简 0.6"
  },
  {
    name: "Source Code Pro",
    cat: "classic",
    section: "classic",
    latin: "'Source Code Pro'",
    localCheck: ["Source Code Pro"],
    metrics: "0.600em",
    desc: "Adobe 经典等宽 · 均衡克制、长时阅读极稳，宽 0.6em（半宽平替见 Iosevka SS09）",
    brew: "brew install --cask font-source-code-pro",
    tags: "adobe source code pro 0.6"
  },
  {
    name: "Victor Mono",
    cat: "classic",
    section: "classic",
    latin: "'Victor Mono'",
    localCheck: ["Victor Mono"],
    metrics: "0.55–0.60em",
    desc: "修长锐利 + 手写花体斜体 · 气质极具个性，但配 1.0em 中文会偏移",
    brew: "brew install --cask font-victor-mono-nerd-font",
    tags: "victor 手写 斜体 修长"
  },
  {
    name: "Cascadia Mono",
    cat: "classic",
    section: "classic",
    latin: "'Cascadia Mono'",
    localCheck: ["Cascadia Mono"],
    metrics: "0.586em",
    desc: "微软 Windows Terminal 默认字体 · 圆润现代，宽 0.586em",
    brew: "brew install --cask font-cascadia-mono-nf",
    tags: "微软 cascadia terminal 0.586"
  },
  {
    name: "Roboto Mono",
    cat: "classic",
    section: "classic",
    latin: "'Roboto Mono'",
    localCheck: ["Roboto Mono"],
    metrics: "0.600em",
    desc: "Google Material 体系经典等宽 · 清晰中性，宽 0.6em",
    brew: "brew install --cask font-roboto-mono-nerd-font",
    tags: "google roboto 0.6"
  },

  // =========================================================================
  // 4. 对照基准
  // =========================================================================
  {
    name: "Sarasa Term SC",
    cat: "baseline",
    section: "baseline",
    code: "baseline",
    latin: "'Sarasa Term SC', 'Sarasa Mono SC'",
    fixedFamily: "'Sarasa Term SC', 'Sarasa Mono SC', 'Iosevka Base Web', 'Noto Sans SC', monospace",
    localCheck: ["Sarasa Term SC", "Sarasa Mono SC"],
    localOnlyNote: "需本机安装 font-sarasa-gothic",
    metrics: "0.500em · 融合中文",
    desc: "对照基准 · Iosevka + 思源黑体原生 2:1 融合（任何电脑上装好后均为 0.05px 零漂移）",
    brew: "brew install --cask font-sarasa-gothic",
    baseline: true,
    tags: "sarasa 更纱黑体 基准 0.5"
  }
];

window.SECTION_META = {
  indep: { title: "独立设计的 0.500em 英文字体", sub: "全部实测 ASCII = 0.500em 且 制表符 = 0.500em，配冬青黑体 / Sarasa 误差 ≤ 0.05px" },
  "iosevka-struct": { title: "Iosevka 基础结构变体（5 款）", sub: "Default / Slab / Curly (=ss20) / Curly Slab / Charon Mono" },
  "iosevka-ss": { title: "Iosevka 官方 Stylistic Sets（SS01 – SS18）", sub: "全部严格 0.500em，按官方编号排齐" },
  classic: { title: "经典主流编程字体对照（非 0.5em）", sub: "宽 0.55–0.60em，直观对比与 0.500em 字体在中英框线对齐上的差异" },
  baseline: { title: "对照基准", sub: "Sarasa Term SC（中英原生 2:1 标尺）" }
};
