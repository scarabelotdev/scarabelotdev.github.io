const REPOS = [
  {
    name: "fala-dictate",
    stack: "Python · Win32 · Gemini Flash",
    tags: ["windows", "mcp"],
    metric: "~20 MB RAM · 0% idle CPU",
    desc: {
      en: "Global push-to-toggle Windows voice dictation (F8 -> Gemini Flash -> Ctrl+V) in a single Python file with zero Electron.",
      pt: "Ditado global por voz no Windows (F8 -> Gemini Flash -> Ctrl+V) em 1 arquivo Python sem Electron (~20 MB RAM).",
      ja: "Electron 不使用・単一 Python ファイルの Windows グローバル音声入力（RAM 約 20 MB・アイドル CPU 0%）。",
      zh: "单文件 Python Windows 全局语音听写（F8 -> Gemini Flash -> Ctrl+V），仅占约 20 MB 内存。"
    }
  },
  {
    name: "everything-mft-mcp",
    stack: "Python · MCP · NTFS MFT",
    tags: ["mcp", "windows"],
    metric: "~15 ms full-drive search",
    desc: {
      en: "15ms system-wide Windows NTFS file search MCP server over Voidtools Everything IPC — stop burning tokens on recursive scans.",
      pt: "Busca NTFS em ~15 ms via MCP para Claude, Cursor e Antigravity — pare de queimar tokens com varreduras lentas.",
      ja: "Voidtools Everything の NTFS MFT を使い Windows 全体を約 15 ms で検索する MCP サーバー。",
      zh: "基于 NTFS MFT 索引的 15 毫秒全盘文件搜索 MCP 服务器，大幅节省 Agent Token。"
    }
  },
  {
    name: "wgpu-voxel-arpg-core",
    stack: "Rust · wgpu 24 · cpal",
    tags: ["systems", "creative"],
    metric: "60 FPS on Intel HD 630",
    desc: {
      en: "Modular 4-crate Cube World-inspired voxel ARPG engine in pure Rust + wgpu with greedy meshing, vertex AO and LZ4 co-op.",
      pt: "Engine ARPG voxel modular em Rust puro + wgpu 24 (4 crates) com greedy meshing, vertex AO e rede co-op LZ4.",
      ja: "純 Rust + wgpu 24 製モジュラー・ボクセル ARPG エンジン。Intel HD 630 で 60 FPS を維持。",
      zh: "纯 Rust + wgpu 24 模块化体素 ARPG 引擎，4 Crate 解耦架构，Intel HD 630 稳跑 60 FPS。"
    }
  },
  {
    name: "slashfocus",
    stack: "Python · Win32 · PWA · MV3",
    tags: ["windows", "mcp"],
    metric: "Zero-Credit 3/3 Gate",
    desc: {
      en: "Zero-credit dopamine gatekeeper for ADHD devs: Win32 process locker, 24/7 YouTube Shorts MV3 blocker, AI CLI hook & streak PWA.",
      pt: "Gatekeeper Zero-Crédito para devs TDAH: trava Win32 de processos, bloqueador 24/7 de Shorts, hook para CLI de IA e painel PWA.",
      ja: "毎日 3 つの実行証明まで娯楽をロックする ADHD 開発者向け Win32 集中ゲートキーパー。",
      zh: "面向 ADHD 开发者的零信用专注守门员：Win32 进程锁 + 24/7 Shorts 屏蔽 + AI CLI 钩子。"
    }
  },
  {
    name: "win-sensory-daemons",
    stack: "C# · .NET 10 · Win32 · WASAPI",
    tags: ["systems", "windows"],
    metric: "4 daemons · 12–18 MB each",
    desc: {
      en: "Local-first Windows telemetry suite (Seer, Typer, Clipper, Ears) writing 6h JSON/Markdown + Opus audio — zero cloud.",
      pt: "Suíte nativa C#/.NET de telemetria local (Seer, Typer, Clipper, Ears) em blocos de 6h — alternativa leve ao Windows Recall.",
      ja: "C#/.NET 10 製ローカル常駐テレメトリ 4 種（12〜18 MB）。Windows Recall の軽量オープンソース代替。",
      zh: "纯 C#/.NET 10 本地活动遥测套件（Seer/Typer/Clipper/Ears），单进程 <20 MB、零云端。"
    }
  },
  {
    name: "context-diet-mcp",
    stack: "Python · MCP · SQLite",
    tags: ["mcp"],
    metric: "15x–1,500x smaller context",
    desc: {
      en: "Compresses raw desktop telemetry, Chromium history, system vitals, and local knowledge graphs before feeding them to LLM agents.",
      pt: "Comprime telemetria do PC, histórico do navegador, saúde de RAM e grafos em 15x–1.500x antes de enviar pro LLM via MCP.",
      ja: "デスクトップログ・履歴・知識グラフを 15〜1,500 倍圧縮して LLM へ届ける MCP サーバー。",
      zh: "将桌面遥测、浏览器历史与知识图谱压缩 15–1,500 倍再喂给 LLM Agent 的 MCP 服务器。"
    }
  },
  {
    name: "ablit",
    stack: "Python · OpenAI API · CLI",
    tags: ["mcp", "windows"],
    metric: "8 local tools · /undo",
    desc: {
      en: "Ultra-light terminal AI coding agent for any OpenAI-compatible endpoint (OpenAI, OpenRouter, Ollama, LM Studio) with colored diffs & /undo.",
      pt: "Agente de código ultraleve no terminal para qualquer API OpenAI-compatível com diffs coloridos, /undo e failover de chaves.",
      ja: "任意の OpenAI 互換 API に対応する超軽量 CLI コーディングエージェント（カラー diff・即時 /undo）。",
      zh: "兼容任意 OpenAI 端点的极简终端编程 Agent，内置彩色 Diff、/undo 回滚与多 Key 故障转移。"
    }
  },
  {
    name: "foundry-omega",
    stack: "Python · Raw CDP · Worktrees",
    tags: ["mcp", "creative"],
    metric: "0-token visual gatekeeper",
    desc: {
      en: "Autonomous multi-target software factory with zero-token static + headless Chromium CDP screenshot gatekeepers built for 8 GB RAM.",
      pt: "Fábrica autônoma de software com gatekeeper determinístico + screenshots CDP a zero tokens, pensada para 8 GB de RAM.",
      ja: "0 トークン静的＋生 CDP 実画面ゲートキーパーを備えた 8 GB RAM 対応の自律ソフトウェア工場。",
      zh: "面向 8 GB 内存机器的自主软件工厂，内置零 Token 静态 + 原生 CDP 视觉门禁。"
    }
  },
  {
    name: "dot-cortex",
    stack: "Python · Win32 RAM Guard",
    tags: ["mcp", "windows"],
    metric: "ok / nope alignment inbox",
    desc: {
      en: "Local-first proactive AI cortex for Windows with ~1ms Win32 RAM guard, daily pulse caps, and a terminal + web review inbox.",
      pt: "Córtex de IA proativo local para Windows com guarda Win32 de RAM, teto diário e caixa de entrada revisável (ok / nope).",
      ja: "Win32 メモリ監視と ok/nope 承認受信箱を備えた Windows 向けローカル自律 AI コーテックス。",
      zh: "带 Win32 内存守卫与 ok/nope 审核收件箱的本地主动式 Windows AI 皮层。"
    }
  },
  {
    name: "pixel-weapon-forge",
    stack: "Python · Pillow · 38 Tests",
    tags: ["creative"],
    metric: "64x64 · Binary Alpha QA",
    desc: {
      en: "Procedural 64x64 RPG weapon sprite generator enforcing strict game-ready pixel invariants via 38 automated unit tests.",
      pt: "Gerador procedural de armas 64x64 em pixel art com alpha binário, contorno 1px e 38 testes unitários automatizados.",
      ja: "2 値アルファ・1px 輪郭・38 ユニットテストで品質保証する 64x64 ドット絵武器ジェネレーター。",
      zh: "程序化 64x64 像素武器生成器，通过 38 项自动化测试严控二值 Alpha 与 1px 描边。"
    }
  },
  {
    name: "agent-forensics-kit",
    stack: "PowerShell · Python · Hooks",
    tags: ["mcp", "windows"],
    metric: "Zero-hallucination recall",
    desc: {
      en: "Operational toolkit for multi-agent CLI workflows: forensic transcript recall, peer-agent conflict radar, and instant MCP RAM toggle.",
      pt: "Kit forense para múltiplos agentes CLI: recall real de transcrições, detector de conflito paralelo e toggle instantâneo de RAM dos MCPs.",
      ja: "ログ厳密復元・並列エージェント競合検知・MCP メモリ解放を提供する運用キット。",
      zh: "多 Agent CLI 运维工具箱：真实日志取证恢复、并发冲突检测与一键 MCP 内存释放。"
    }
  },
  {
    name: "local-mft-brain-graph",
    stack: "Python · NTFS MFT · Graph",
    tags: ["mcp", "systems"],
    metric: "BFS / Shortest Path CLI",
    desc: {
      en: "Turn any local workspace or PC into an offline knowledge graph with zero API cost and millisecond BFS/DFS subgraph queries.",
      pt: "Transforme workspaces locais em grafos de conhecimento offline a custo zero de API com buscas BFS e menor caminho.",
      ja: "ローカルコードと文書を API コストゼロでオフライン知識グラフ化するツール。",
      zh: "零 API 成本将本地代码与文档构建为离线知识图谱，支持毫秒级 BFS 与最短路径查询。"
    }
  }
];

const I18N = {
  en: {
    nav_work: "Work", nav_demos: "Live Demos", nav_pillars: "Architecture", nav_contact: "Contact",
    hero_eyebrow: "SYSTEMS & AI ENGINEER · FLORIANÓPOLIS, BR · 8 GB RAM DISCIPLINE",
    hero_title: 'Software that runs fast<br /><span class="serif">without the Electron tax.</span>',
    hero_lead: "I build low-level engines in Rust & wgpu, native C#/.NET Win32 daemons under 20 MB RAM, local-first MCP servers that cut LLM context by 15x–1,500x, and zero-framework interactive web tools.",
    cta_github: "GitHub Profile ↗", cta_demos: "Try Live Demos",
    m1: "Target RAM per Resident Daemon", m2: "System-Wide NTFS MFT Search via MCP",
    m3: "Rust + wgpu Voxel Core on Intel HD 630", m4: "TryHackMe · Security & Low-Level Focus",
    demos_eyebrow: "ONE-CLICK BROWSER EXPERIMENTS", demos_title: "Live Demos",
    demos_note: "Zero install, zero npm bundle — running straight on GitHub Pages.",
    demo1_desc: "Procedural GPU gravity wells & harmonic collision synth with a built-in vertical 9:16 video recorder.",
    demo2_desc: "Click anywhere on an interactive Mandelbrot fractal to hear its mathematical orbit played back as polyphonic WebAudio music.",
    demo3_desc: "Isometric ARPG shipped to WebGL via a custom crash-proof 8 GB RAM IL2CPP build pipeline.",
    open_demo: "Open Live Demo ↗", source_code: "Source", play_itch: "Play on Itch.io ↗", build_pipeline: "Pipeline Repo",
    work_eyebrow: "OPEN-SOURCE CATALOG · MIT LICENSED", work_title: "Selected Systems & Tools",
    pillars_eyebrow: "ENGINEERING PRINCIPLES", pillars_title: "Four Core Pillars",
    p1_t: "Constrained-Hardware Discipline", p1_d: "Every daemon, renderer, and pipeline is benchmarked on 8 GB RAM and integrated GPUs. If it needs 600 MB of Electron just to sit idle, it gets rewritten natively.",
    p2_t: "Local-First & Zero Telemetry", p2_d: "Your voice notes, window logs, clipboard history, and schedules belong on your own disk in plain JSON/Markdown — never behind a paywalled cloud database.",
    p3_t: "Deterministic Verification First", p3_d: "Before spending LLM tokens on review, deterministic CI gates, raw CDP visual probes, and unit tests catch every broken assumption in milliseconds.",
    p4_t: "Craft Without Bloat", p4_d: "From 18 KB single-file Win32 utilities to 27 KB HTML5 WebAudio instruments and editorial zero-framework web kits — simplicity is treated as a feature.",
    contact_eyebrow: "AVAILABLE FOR SYSTEMS ENGINEERING · AI TOOLING · AUTHORIAL WEB",
    contact_title: "Let's build something fast and honest.",
    contact_sub: "Open to senior remote roles in Systems / AI Engineering, custom MCP & local-first automation pipelines, and authorial zero-framework websites.",
    footer_note: "Zero frameworks · Zero trackers · Built to load in < 100 ms"
  },
  pt: {
    nav_work: "Projetos", nav_demos: "Demos ao Vivo", nav_pillars: "Arquitetura", nav_contact: "Contato",
    hero_eyebrow: "ENGENHEIRO DE SISTEMAS & IA · FLORIANÓPOLIS, BR · DISCIPLINA DE 8 GB RAM",
    hero_title: 'Software que roda rápido<br /><span class="serif">sem o imposto do Electron.</span>',
    hero_lead: "Construo engines de baixo nível em Rust & wgpu, daemons nativos C#/.NET abaixo de 20 MB de RAM, servidores MCP local-first que reduzem contexto de LLMs em 15x–1.500x e ferramentas web sem frameworks.",
    cta_github: "Perfil GitHub ↗", cta_demos: "Testar Demos ao Vivo",
    m1: "Meta de RAM por Daemon Residente", m2: "Busca NTFS MFT Global via MCP",
    m3: "Engine Voxel Rust + wgpu na Intel HD 630", m4: "TryHackMe · Foco em Segurança & Baixo Nível",
    demos_eyebrow: "EXPERIMENTOS 1-CLIQUE NO NAVEGADOR", demos_title: "Demos ao Vivo",
    demos_note: "Zero instalação, zero bundle npm — rodando direto no GitHub Pages.",
    demo1_desc: "Poços gravitacionais em GPU e sintetizador harmônico de colisões com gravador vertical 9:16 integrado.",
    demo2_desc: "Clique em qualquer ponto do fractal de Mandelbrot para ouvir sua órbita matemática virar música WebAudio.",
    demo3_desc: "ARPG isométrico publicado em WebGL via pipeline próprio à prova de OOM para máquinas de 8 GB RAM.",
    open_demo: "Abrir Demo ↗", source_code: "Código", play_itch: "Jogar no Itch.io ↗", build_pipeline: "Repo do Pipeline",
    work_eyebrow: "CATÁLOGO OPEN-SOURCE · LICENÇA MIT", work_title: "Sistemas & Ferramentas Selecionadas",
    pillars_eyebrow: "PRINCÍPIOS DE ENGENHARIA", pillars_title: "Quatro Pilares",
    p1_t: "Disciplina em Hardware Restrito", p1_d: "Cada daemon, renderizador e pipeline é testado em 8 GB de RAM e GPU integrada. Se precisa de 600 MB de Electron só pra ficar parado, é reescrito nativo.",
    p2_t: "Local-First & Zero Telemetria", p2_d: "Seus áudios, logs de foco, clipboard e rotinas pertencem ao seu disco em JSON/Markdown legível — nunca trancados em nuvem paga.",
    p3_t: "Verificação Determinística Primeiro", p3_d: "Antes de gastar tokens de LLM revisando código, gates determinísticos de CI, sondas CDP e testes unitários pegam erros em milissegundos.",
    p4_t: "Artesanato Sem Peso", p4_d: "De utilitários Win32 de 18 KB a instrumentos WebAudio de 27 KB e kits editoriais sem frameworks — simplicidade é feature.",
    contact_eyebrow: "DISPONÍVEL PARA ENGENHARIA DE SISTEMAS · FERRAMENTAS IA · WEB AUTORAL",
    contact_title: "Vamos construir algo rápido e honesto.",
    contact_sub: "Aberto a posições remotas em Engenharia de Sistemas / IA, servidores MCP e automações local-first sob medida, e sites editoriais autorais.",
    footer_note: "Zero frameworks · Zero rastreadores · Carrega em < 100 ms"
  },
  ja: {
    nav_work: "作品", nav_demos: "ライブデモ", nav_pillars: "設計思想", nav_contact: "連絡先",
    hero_eyebrow: "システム＆AI エンジニア · 8 GB RAM 規律",
    hero_title: 'Electron の重荷なしで<br /><span class="serif">高速に動くソフトウェア。</span>',
    hero_lead: "純 Rust + wgpu エンジン、20 MB 未満の C#/.NET Win32 デーモン、LLM コンテキストを 15〜1,500 倍圧縮するローカル優先 MCP サーバーを開発しています。",
    cta_github: "GitHub プロフィール ↗", cta_demos: "ライブデモを試す",
    m1: "常駐デーモンの目標 RAM", m2: "NTFS MFT 全 PC 検索（MCP）",
    m3: "Intel HD 630 での Rust+wgpu 動作", m4: "TryHackMe · セキュリティ＆低レイヤ",
    demos_eyebrow: "ワンクリック・ブラウザ実験", demos_title: "ライブデモ",
    demos_note: "インストール不要・npm 不要で GitHub Pages 上で即動作します。",
    demo1_desc: "WebGL2 粒子物理と WebAudio 和音合成・9:16 縦動画レコーダー内蔵スタジオ。",
    demo2_desc: "マンデルブロ集合をクリックして複素軌道を音楽として奏でる 27 KB 単一 HTML 楽器。",
    demo3_desc: "8 GB RAM 向け独自 IL2CPP パイプラインで WebGL 公開したクォータービュー ARPG。",
    open_demo: "デモを開く ↗", source_code: "ソース", play_itch: "Itch.io で遊ぶ ↗", build_pipeline: "ビルド基盤",
    work_eyebrow: "オープンソース · MIT ライセンス", work_title: "主要システム＆ツール",
    pillars_eyebrow: "設計原則", pillars_title: "4 つの柱",
    p1_t: "限られたハードウェアでの規律", p1_d: "すべての常駐アプリとエンジンを 8 GB RAM・内蔵 GPU 環境で実測最適化しています。",
    p2_t: "ローカル優先・ゼロテレメトリ", p2_d: "音声や作業ログはクラウドに送らず、ローカルの平文 JSON/Markdown として完全に所有します。",
    p3_t: "決定論的検証を最優先", p3_d: "LLM にレビューさせる前に、CI テストと生 CDP 画面検証でバグをミリ秒単位で遮断します。",
    p4_t: "無駄のないクラフトマンシップ", p4_d: "18 KB の Win32 ツールから 27 KB の WebAudio 楽器まで、簡潔さを機能として設計します。",
    contact_eyebrow: "システム開発 · AI 基盤 · Web 制作",
    contact_title: "速くて誠実なものを作りましょう。",
    contact_sub: "システム／AI エンジニアリングのリモート案件、ローカル優先 MCP 開発、ゼロフレームワーク Web 制作のご相談を受け付けています。",
    footer_note: "フレームワーク不使用 · トラッカーゼロ · 100 ms 未満で読込"
  },
  zh: {
    nav_work: "项目", nav_demos: "在线演示", nav_pillars: "工程理念", nav_contact: "联系",
    hero_eyebrow: "系统与 AI 工程师 · 8 GB 内存极限纪律",
    hero_title: '告别 Electron 税，<br /><span class="serif">打造极速克制的软件。</span>',
    hero_lead: "专注于纯 Rust + wgpu 引擎、低于 20 MB 内存的 C#/.NET Win32 守护进程、可将 LLM 上下文压缩 15–1,500 倍的本地优先 MCP 服务器，以及零框架交互式 Web 工具。",
    cta_github: "GitHub 主页 ↗", cta_demos: "体验在线演示",
    m1: "单常驻守护进程内存目标", m2: "MCP 全盘 NTFS MFT 搜索耗时",
    m3: "Intel HD 630 核显 Rust 体素帧率", m4: "TryHackMe · 安全与底层工程",
    demos_eyebrow: "浏览器一键体验", demos_title: "在线演示",
    demos_note: "零安装、零 npm 打包，直接运行于 GitHub Pages。",
    demo1_desc: "基于 WebGL2 与 WebAudio 的程序化物理工作室，内置 9:16 竖屏同步录制。",
    demo2_desc: "仅 27 KB 单文件 HTML 乐器：点击曼德勃罗分形任意位置即可聆听复数轨道音乐。",
    demo3_desc: "通过自研 8 GB 内存防崩溃 IL2CPP 管线发布至 WebGL 的俯视角 ARPG。",
    open_demo: "打开在线演示 ↗", source_code: "源码", play_itch: "在 Itch.io 游玩 ↗", build_pipeline: "构建管线",
    work_eyebrow: "开源作品集 · MIT 协议", work_title: "精选系统与工具",
    pillars_eyebrow: "工程原则", pillars_title: "四大支柱",
    p1_t: "受限硬件纪律", p1_d: "每个守护进程与渲染器均在 8 GB 内存与核显上实测。绝不用 600 MB 的 Electron 去跑常驻小工具。",
    p2_t: "本地优先与零遥测", p2_d: "语音记录、窗口日志与个人数据以明文 JSON/Markdown 留在本地硬盘，绝不锁进云端。",
    p3_t: "确定性验证优先", p3_d: "在消耗大模型 Token 之前，用确定性 CI、原生 CDP 视觉探针与单元测试在毫秒内拦截故障。",
    p4_t: "克制而精良的工艺", p4_d: "从 18 KB 单文件 Win32 工具到 27 KB 网页乐器，把简洁当作核心特性。",
    contact_eyebrow: "开放合作 · 系统工程 · AI 工具链 · 定制网站",
    contact_title: "一起打造快速而诚实的软件。",
    contact_sub: "欢迎交流系统/AI 工程远程职位、定制 MCP 与本地优先自动化管线，以及零框架编辑风格网站。",
    footer_note: "零框架 · 零追踪 · < 100 ms 极速加载"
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
