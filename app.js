const REPOS = [
  {
    name: "wgpu-voxel-arpg-core",
    stack: "Rust · wgpu 24 · cpal",
    tags: ["systems", "graphics"],
    metric: "4 crates · 34k LOC",
    desc: {
      en: "Modular voxel engine in Rust + wgpu 24 with greedy meshing, per-vertex AO, lz4_flex co-op packets, and procedural cpal audio.",
      pt: "Engine voxel modular em Rust + wgpu 24 com greedy meshing, vertex AO, pacotes co-op em lz4_flex e áudio procedural via cpal.",
      ja: "Greedy Meshing・頂点 AO・lz4_flex 通信・cpal 合成音声を備えた純 Rust + wgpu 24 ボクセルエンジン。",
      zh: "纯 Rust + wgpu 24 四 Crate 体素引擎，含贪婪网格合并、顶点 AO、lz4_flex 联机协议与 cpal 合成音频。"
    }
  },
  {
    name: "win-sensory-daemons",
    stack: "C# · .NET 10 · WASAPI",
    tags: ["systems", "windows"],
    metric: "4 daemons · 12–18 MB each",
    desc: {
      en: "Four Windows tray daemons (Seer, Typer, Clipper, Ears) writing 6-hour local JSON/Markdown logs and Opus audio chunks.",
      pt: "Quatro daemons de bandeja no Windows (Seer, Typer, Clipper, Ears) gravando logs JSON/Markdown de 6h e áudio Opus local.",
      ja: "6 時間単位のローカル JSON/MD と Opus 音声を記録する 4 つの C#/.NET 10 Windows トレイデーモン。",
      zh: "4 个 C#/.NET 10 Windows 托盘守护进程（Seer/Typer/Clipper/Ears），本地写入 6 小时 JSON/MD 与 Opus 音频。"
    }
  },
  {
    name: "win-desktop-switcher",
    stack: "C# · Win32 · COM",
    tags: ["systems", "windows"],
    metric: "1 file · ~18 KB exe",
    desc: {
      en: "Single-file Windows 10 virtual desktop switcher using IVirtualDesktopManagerInternal COM, a floating pill bar, and 27 global hotkeys.",
      pt: "Alternador de áreas de trabalho virtuais do Windows 10 em 1 arquivo C# com barra flutuante e 27 atalhos globais Win32.",
      ja: "IVirtualDesktopManagerInternal COM を直接叩く単一 C# ファイルの Windows 10 仮想デスクトップ切替ツール。",
      zh: "单文件 C# Windows 10 虚拟桌面切换器，直接调用 COM 接口，带悬浮条与 27 组全局热键。"
    }
  },
  {
    name: "satisfying-physics-studio",
    stack: "WebGL2 · WebAudio",
    tags: ["graphics"],
    metric: "Live Demo · 9:16 Recorder",
    desc: {
      en: "Browser WebGL2 particle and gravity-well simulator with procedural WebAudio collisions and built-in 9:16 WebM capture.",
      pt: "Simulador WebGL2 de partículas e poços gravitacionais no navegador com WebAudio procedural e gravação 9:16.",
      ja: "9:16 録画機能とプロシージャル WebAudio を備えたブラウザ WebGL2 粒子物理シミュレーター。",
      zh: "浏览器端 WebGL2 粒子与引力模拟，结合 WebAudio 碰撞合成及内置 9:16 录制。"
    }
  },
  {
    name: "slashfocus",
    stack: "Python · Win32 · MV3",
    tags: ["windows"],
    metric: "User-mode guard · :7742",
    desc: {
      en: "User-mode Windows process blocker, YouTube Shorts MV3 extension, AI CLI hook, and local HTTP daily checklist.",
      pt: "Bloqueador user-mode de processos no Windows, extensão MV3 contra YouTube Shorts, hook para CLI e checklist HTTP local.",
      ja: "ユーザーモードのプロセス制御、YouTube ショート遮断 MV3 拡張、ローカルチェックリスト（:7742）。",
      zh: "用户态 Windows 进程拦截器、YouTube Shorts MV3 扩展、AI CLI 钩子与本地 HTTP 打卡面板。"
    }
  },
  {
    name: "pixel-weapon-forge",
    stack: "Python · Pillow · unittest",
    tags: ["graphics"],
    metric: "64x64 · 38 QA tests",
    desc: {
      en: "Procedural 64x64 RPG weapon sprite generator with 38 automated tests verifying binary alpha, 1px outlines, and alignment.",
      pt: "Gerador procedural de sprites de armas 64x64 com 38 testes automatizados checando alpha binário, contorno 1px e eixo.",
      ja: "2 値アルファ・1px 輪郭を 38 個のテストで検証する 64x64 RPG 武器スプライト生成器。",
      zh: "程序化 64x64 RPG 武器精灵生成器，通过 38 项自动化测试校验二值 Alpha 与 1px 轮廓。"
    }
  },
  {
    name: "ablit",
    stack: "Python · OpenAI API · CLI",
    tags: ["mcp", "windows"],
    metric: "8 local tools · /undo",
    desc: {
      en: "Terminal coding agent for OpenAI-compatible endpoints (OpenAI, OpenRouter, Ollama, LM Studio) with pre-edit backups and /undo.",
      pt: "Agente de terminal para endpoints OpenAI-compatíveis (OpenAI, OpenRouter, Ollama, LM Studio) com backups locais e /undo.",
      ja: "OpenAI 互換 API 向けターミナルコーディングエージェント（編集前自動バックアップ・/undo 対応）。",
      zh: "兼容 OpenAI 协议（OpenAI/OpenRouter/Ollama/LM Studio）的终端编程代理，支持自动备份与 /undo。"
    }
  },
  {
    name: "context-diet-mcp",
    stack: "Python · MCP · SQLite",
    tags: ["mcp"],
    metric: "6 modules · pytest",
    desc: {
      en: "Modular stdio MCP server summarizing local daemon logs, Chromium SQLite history, RAM/crash stats, and local graph.json files.",
      pt: "Servidor MCP modular que resume logs dos daemons locais, histórico SQLite do Chromium, RAM/crashes e graph.json.",
      ja: "ローカルログ・Chromium 履歴・メモリ状況・graph.json を要約して返すモジュラー MCP サーバー。",
      zh: "模块化 stdio MCP 服务器，将本地日志、Chromium 历史、内存状态与图谱汇总为紧凑 JSON。"
    }
  },
  {
    name: "fala-dictate",
    stack: "Python · Win32 · FFmpeg",
    tags: ["windows"],
    metric: "1 file · ~20 MB RAM",
    desc: {
      en: "Single-file Windows voice dictation using Win32 RegisterHotKey (F8), 24 kbps FFmpeg Opus capture, Gemini Flash, and SendInput.",
      pt: "Ditado por voz no Windows em 1 arquivo Python com Win32 RegisterHotKey (F8), Opus 24 kbps via FFmpeg, Gemini Flash e SendInput.",
      ja: "Win32 RegisterHotKey（F8）と FFmpeg Opus・Gemini Flash を使った単一ファイル Windows 音声入力。",
      zh: "单文件 Windows 全局语音听写，基于 Win32 RegisterHotKey（F8）、FFmpeg Opus 与 Gemini Flash。"
    }
  },
  {
    name: "everything-mft-mcp",
    stack: "Python · MCP · pywin32",
    tags: ["mcp", "windows"],
    metric: "~15 ms NTFS MFT IPC",
    desc: {
      en: "MCP server wrapping Voidtools Everything es.exe with WinSta0\\Default desktop attachment and UTF-8 JSON export.",
      pt: "Servidor MCP para o es.exe do Voidtools Everything com anexo WinSta0\\Default e exportação JSON em UTF-8.",
      ja: "WinSta0\\Default アタッチと UTF-8 JSON 出力に対応した Voidtools Everything MCP サーバー。",
      zh: "封装 Voidtools Everything es.exe 的 MCP 服务器，处理 WinSta0\\Default IPC 与 UTF-8 JSON 输出。"
    }
  },
  {
    name: "fractal-piano",
    stack: "HTML5 · Canvas · WebAudio",
    tags: ["graphics"],
    metric: "Live Demo · 27 KB",
    desc: {
      en: "Single-file Mandelbrot set explorer that renders complex orbits on Canvas and plays them via polyphonic WebAudio oscillators.",
      pt: "Explorador de Mandelbrot em 1 arquivo que desenha órbitas complexas no Canvas e toca notas polifônicas via WebAudio.",
      ja: "マンデルブロ集合の複素軌道を Canvas に描き、WebAudio で演奏する単一 HTML（27 KB）楽器。",
      zh: "单文件（27 KB）曼德勃罗分形探索器，实时绘制复数轨道并用 WebAudio 振荡器演奏。"
    }
  }
];

const I18N = {
  en: {
    nav_work: "Projects", nav_demos: "Browser Demos", nav_notes: "Notes", nav_contact: "Contact",
    hero_eyebrow: "RUST · C#/.NET · PYTHON · WIN32 · WGPU",
    hero_title: 'Systems, native tools,<br /><span class="serif">and local-first software.</span>',
    hero_lead: "I write Rust + wgpu graphics code, small C#/.NET Win32 utilities, and local Python MCP servers. Everything listed below is open source under MIT and tested on an 8 GB RAM / Intel HD 630 machine.",
    cta_github: "GitHub Profile ↗", cta_demos: "Browser Demos",
    m1: "Rust + wgpu 24 voxel engine (4 crates)", m2: "Working set per C#/.NET Win32 daemon",
    m3: "NTFS MFT lookup via Everything IPC", m4: "Single-file Win32 virtual desktop switcher",
    demos_eyebrow: "RUN IN BROWSER", demos_title: "Interactive Demos",
    demos_note: "Static HTML5 / WebGL2 / WebAudio builds hosted on GitHub Pages and Itch.io.",
    demo1_desc: "WebGL2 particle and gravity-well simulator with procedural WebAudio collisions and a 9:16 video exporter.",
    demo2_desc: "Single-file Mandelbrot explorer that plots complex orbits on Canvas and quantizes them into WebAudio notes.",
    demo3_desc: "Isometric action RPG compiled to WebGL via IL2CPP and playable directly in the browser on Itch.io.",
    open_demo: "Open Demo ↗", source_code: "Source", play_itch: "Play on Itch.io ↗",
    work_eyebrow: "11 PUBLIC REPOSITORIES · MIT", work_title: "Open-Source Projects",
    pillars_eyebrow: "HOW I WORK", pillars_title: "Engineering Notes",
    p1_t: "Small Memory Budgets", p1_d: "Desktop helpers use Win32 APIs, C#/.NET, or plain Python stdlib instead of embedding a browser runtime for a tray icon or hotkey.",
    p2_t: "Local Files First", p2_d: "Logs, backups, and state live in plain JSON or Markdown on local disk so they can be inspected, backed up, or deleted without an account.",
    p3_t: "Reproducible Builds & CI", p3_d: "Every public repository runs automated checks on GitHub Actions, and Windows binaries are compiled directly in CI Releases.",
    p4_t: "Plain Dependencies", p4_d: "Single-file tools stay single-file; web demos avoid bundlers when HTML5 Canvas, WebGL2, and WebAudio are enough.",
    contact_eyebrow: "CONTACT", contact_title: "Get in touch.",
    contact_sub: "Available for remote Systems / Software Engineering roles, custom local tooling / MCP integrations, and static web development.",
    footer_note: "Static HTML/CSS/JS · No analytics"
  },
  pt: {
    nav_work: "Projetos", nav_demos: "Demos", nav_notes: "Notas", nav_contact: "Contato",
    hero_eyebrow: "RUST · C#/.NET · PYTHON · WIN32 · WGPU",
    hero_title: 'Sistemas, ferramentas nativas<br /><span class="serif">e software local-first.</span>',
    hero_lead: "Escrevo código gráfico em Rust + wgpu, utilitários C#/.NET para Win32 e servidores MCP locais em Python. Tudo abaixo é open source (MIT) e testado em uma máquina com 8 GB de RAM e Intel HD 630.",
    cta_github: "Perfil GitHub ↗", cta_demos: "Demos no Navegador",
    m1: "Engine voxel Rust + wgpu 24 (4 crates)", m2: "Working set por daemon C#/.NET Win32",
    m3: "Busca NTFS MFT via IPC do Everything", m4: "Alternador de desktops Win32 em 1 arquivo",
    demos_eyebrow: "RODA NO NAVEGADOR", demos_title: "Demos Interativas",
    demos_note: "Builds estáticos HTML5 / WebGL2 / WebAudio hospedados no GitHub Pages e Itch.io.",
    demo1_desc: "Simulador WebGL2 de partículas e gravidade com colisões em WebAudio e gravador 9:16.",
    demo2_desc: "Explorador de Mandelbrot em 1 arquivo que desenha órbitas no Canvas e toca notas via WebAudio.",
    demo3_desc: "ARPG isométrico compilado para WebGL via IL2CPP e jogável direto no navegador no Itch.io.",
    open_demo: "Abrir Demo ↗", source_code: "Código", play_itch: "Jogar no Itch.io ↗",
    work_eyebrow: "11 REPOSITÓRIOS PÚBLICOS · MIT", work_title: "Projetos Open-Source",
    pillars_eyebrow: "COMO TRABALHO", pillars_title: "Notas de Engenharia",
    p1_t: "Uso Baixo de Memória", p1_d: "Utilitários desktop usam Win32, C#/.NET ou Python stdlib em vez de embutir um navegador inteiro pra segurar uma hotkey ou ícone na bandeja.",
    p2_t: "Arquivos Locais Primeiro", p2_d: "Logs, backups e estado ficam em JSON ou Markdown comum no disco local — fáceis de ler, copiar ou apagar sem conta externa.",
    p3_t: "Builds Reproduzíveis & CI", p3_d: "Todos os repositórios públicos rodam checagens no GitHub Actions, e binários Windows são compilados diretamente nos Releases de CI.",
    p4_t: "Dependências Simples", p4_d: "Ferramentas de 1 arquivo continuam com 1 arquivo; demos web evitam bundlers quando Canvas, WebGL2 e WebAudio já resolvem.",
    contact_eyebrow: "CONTATO", contact_title: "Fale comigo.",
    contact_sub: "Disponível para vagas remotas em Engenharia de Sistemas / Software, ferramentas locais / MCP sob medida e sites estáticos.",
    footer_note: "HTML/CSS/JS estático · Sem rastreadores"
  },
  ja: {
    nav_work: "プロジェクト", nav_demos: "デモ", nav_notes: "設計メモ", nav_contact: "連絡先",
    hero_eyebrow: "RUST · C#/.NET · PYTHON · WIN32 · WGPU",
    hero_title: 'システム、ネイティブツール、<br /><span class="serif">ローカル優先のソフトウェア。</span>',
    hero_lead: "Rust + wgpu によるグラフィックス、軽量な C#/.NET Win32 ユーティリティ、ローカル Python MCP サーバーを書いています。すべて MIT ライセンスで、RAM 8 GB・Intel HD 630 環境で検証しています。",
    cta_github: "GitHub ↗", cta_demos: "ブラウザデモ",
    m1: "Rust + wgpu 24 ボクセルエンジン（4 クレート）", m2: "C#/.NET Win32 デーモン 1 本あたりの RAM",
    m3: "Everything IPC 経由の NTFS MFT 検索", m4: "単一ファイル Win32 仮想デスクトップ切替",
    demos_eyebrow: "ブラウザで実行", demos_title: "インタラクティブデモ",
    demos_note: "GitHub Pages と Itch.io 上でそのまま動作する静的ビルドです。",
    demo1_desc: "WebAudio 衝突合成と 9:16 録画を備えた WebGL2 粒子物理シミュレーター。",
    demo2_desc: "複素軌道を Canvas に描き WebAudio で演奏する単一ファイル（27 KB）マンデルブロ楽器。",
    demo3_desc: "IL2CPP で WebGL ビルドしたクォータービュー ARPG（Itch.io でプレイ可能）。",
    open_demo: "デモを開く ↗", source_code: "ソース", play_itch: "Itch.io で遊ぶ ↗",
    work_eyebrow: "11 公開リポジトリ · MIT", work_title: "オープンソース一覧",
    pillars_eyebrow: "開発方針", pillars_title: "エンジニアリングメモ",
    p1_t: "小さなメモリフットプリント", p1_d: "常駐トレイやホットキーのためにブラウザランタイムを抱えず、Win32・C#/.NET・Python 標準ライブラリで実装します。",
    p2_t: "ローカルファイル優先", p2_d: "ログや状態は平文の JSON / Markdown としてローカルディスクに保存し、アカウント不要で管理できます。",
    p3_t: "CI と再現可能なビルド", p3_d: "すべての公開リポジトリで GitHub Actions を実行し、Windows バイナリは CI Releases から直接ビルドしています。",
    p4_t: "簡潔な依存関係", p4_d: "単一ファイルで収まるツールはそのまま保ち、Canvas / WebGL2 / WebAudio で足りるデモにバンドラーを入れません。",
    contact_eyebrow: "連絡先", contact_title: "お問い合わせ。",
    contact_sub: "システム／ソフトウェア開発のリモート案件、ローカルツールや MCP 連携、静的 Web 制作のご相談に対応しています。",
    footer_note: "静的 HTML/CSS/JS · トラッキングなし"
  },
  zh: {
    nav_work: "项目", nav_demos: "演示", nav_notes: "工程笔记", nav_contact: "联系",
    hero_eyebrow: "RUST · C#/.NET · PYTHON · WIN32 · WGPU",
    hero_title: '系统、原生工具<br /><span class="serif">与本地优先软件。</span>',
    hero_lead: "主要编写 Rust + wgpu 图形引擎、轻量 C#/.NET Win32 工具与本地 Python MCP 服务器。以下所有项目均采用 MIT 开源协议，并在 8 GB 内存 / Intel HD 630 机器上实测。",
    cta_github: "GitHub 主页 ↗", cta_demos: "浏览器演示",
    m1: "Rust + wgpu 24 体素引擎（4 Crate）", m2: "单个 C#/.NET Win32 守护进程内存",
    m3: "Everything IPC 全盘 NTFS MFT 查询", m4: "单文件 Win32 虚拟桌面切换器体积",
    demos_eyebrow: "浏览器运行", demos_title: "交互式演示",
    demos_note: "托管于 GitHub Pages 与 Itch.io 的纯静态 HTML5 / WebGL2 / WebAudio 演示。",
    demo1_desc: "基于 WebGL2 与 WebAudio 的粒子引力模拟，内置 9:16 竖屏录制。",
    demo2_desc: "单文件（27 KB）曼德勃罗分形浏览器，在画布上绘出轨道并由 WebAudio 演奏。",
    demo3_desc: "通过 IL2CPP 编译为 WebGL 的俯视角动作 RPG，可在 Itch.io 直接试玩。",
    open_demo: "打开演示 ↗", source_code: "源码", play_itch: "在 Itch.io 游玩 ↗",
    work_eyebrow: "11 个公开仓库 · MIT", work_title: "开源项目",
    pillars_eyebrow: "工作方式", pillars_title: "工程笔记",
    p1_t: "小内存占用", p1_d: "桌面常驻工具优先使用 Win32、C#/.NET 或 Python 标准库，不为托盘图标和快捷键嵌套整个浏览器运行时。",
    p2_t: "本地文件优先", p2_d: "日志、备份与状态直接以明文 JSON/Markdown 存储在本地硬盘，无需账号即可查看、备份或删除。",
    p3_t: "可复现构建与 CI", p3_d: "所有公开仓库均配置 GitHub Actions 自动检查，Windows 可执行文件直接在 CI Releases 中编译产出。",
    p4_t: "克制依赖", p4_d: "能用单文件解决的工具就保持单文件；原生 Canvas / WebGL2 / WebAudio 足够时绝不引入复杂打包链路。",
    contact_eyebrow: "联系", contact_title: "欢迎联系。",
    contact_sub: "开放系统/软件工程远程职位、定制本地工具与 MCP 集成，以及静态网站开发合作。",
    footer_note: "纯静态 HTML/CSS/JS · 无统计脚本"
  }
};

let currentLang = "en";
let currentFilter = "all";

function renderRepos() {
  const grid = document.getElementById("repo-grid");
  const filtered = currentFilter === "all"
    ? REPOS
    : REPOS.filter((r) => r.tags.includes(currentFilter));

  grid.innerHTML = filtered.map((r) => `
    <a class="repo-card" href="https://github.com/scarabelotdev/${r.name}" target="_blank" rel="noopener">
      <div class="repo-top">
        <span class="repo-name">${r.name}</span>
        <span class="repo-stack">${r.stack}</span>
      </div>
      <p class="repo-desc">${r.desc[currentLang] || r.desc.en}</p>
      <div class="repo-foot">
        <span>${r.metric}</span>
        <span>GitHub ↗</span>
      </div>
    </a>
  `).join("");
}

function applyLang(lang) {
  currentLang = lang;
  const dict = I18N[lang] || I18N.en;
  document.documentElement.lang = lang === "pt" ? "pt-BR" : (lang === "zh" ? "zh-CN" : lang);
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.innerHTML = dict[key];
  });
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.lang === lang);
  });
  renderRepos();
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLang(btn.dataset.lang));
});

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
    renderRepos();
  });
});

document.getElementById("theme-toggle").addEventListener("click", () => {
  const cur = document.documentElement.getAttribute("data-theme") || "dark";
  document.documentElement.setAttribute("data-theme", cur === "dark" ? "light" : "dark");
});

applyLang("en");
