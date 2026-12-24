export const hubRoutes = {
  home: '/respeaker_clip_hub/',
  tutorials: '/respeaker_clip_hub/tutorials/',
  agents: '/respeaker_clip_hub/agents/',
  projects: '/respeaker_clip_hub/projects/',
};

export const guides = {
  start: '/respeaker_clip/',
  sdk: '/respeaker_clip_basic_sdk_guide/',
  rtc: '/respeaker_clip_rtc_streaming/',
  integration: '/respeaker_clip_service_integration/',
  voiceSdk: '/respeaker_clip_sensecraft_voice_sdk/',
  firmware: '/respeaker_clip_firmware_quick_start/',
  firmwareDev: '/respeaker_clip_firmware_development_guide/',
  at: '/respeaker_clip_customization_at_command/',
  dsh: '/respeaker_clip_for_agent/',
  faq: '/respeaker_clip_faq/',
};

export function guideHref(name, anchors) {
  // Locale-specific Getting Started anchors are optional. When a language does
  // not yet have verified heading IDs, fall back to the Getting Started page.
  if (anchors?.[name]) return `${guides.start}#${anchors[name]}`;
  return guides[name] || guides.start;
}

export const source = 'https://github.com/Seeed-Studio/reSpeaker_Clip';
export const projectSubmitUrl = 'https://github.com/Seeed-Studio/wiki-documents/pulls';

export const heroAngles = [
  { id: 'dual', image: 'clip_hero_render.webp', width: 989, height: 1280 },
  { id: 'front', image: 'clip_front_render.webp', width: 913, height: 960 },
  { id: 'clip', image: 'clip_magnetic_render.webp', width: 717, height: 960 },
  { id: 'patch', image: 'clip_patch_render.webp', width: 798, height: 960 },
  { id: 'lanyard', image: 'clip_lanyard_render.webp', width: 407, height: 960 },
  { id: 'dock', image: 'clip_dock_render.webp', width: 960, height: 724 },
];

// Core guides surfaced as unified clickable cards on the Hub Home page.
export const homeGuides = [
  { key: 'start', group: 'start' },
  { key: 'sdk', group: 'sdk' },
  { key: 'rtc', group: 'sdk' },
  { key: 'integration', group: 'sdk' },
  { key: 'firmware', group: 'firmware' },
  { key: 'at', group: 'firmware' },
];

const cloneCommand = 'git clone https://github.com/Seeed-Studio/reSpeaker_Clip.git && cd reSpeaker_Clip';
const cloneMeta = "Cloning into 'reSpeaker_Clip'...";
const cloneDone = 'Receiving objects: 100%, done.';
const sdkPlan = 'cd sdk && pytest -q && python -m pip wheel --no-deps --wheel-dir /tmp/clip-sdk-wheel .';

export const tools = [
  {
    id: 'codex',
    name: 'Codex',
    setup: 'https://learn.chatgpt.com/docs/codex/cli',
    command: 'codex',
    terminalLines: {
      en: [
        { type: 'cmd', text: cloneCommand },
        { type: 'meta', text: cloneMeta, delay: 200 },
        { type: 'meta', text: cloneDone, delay: 160 },
        { type: 'cmd', text: 'codex' },
        { type: 'agent', text: 'Reading skills/clip-sdk/SKILL.md and sdk/pyproject.toml', delay: 260 },
        { type: 'ok', text: 'Located no-hardware test suite: sdk/tests (offline FakeTransport mocks)', delay: 240 },
        { type: 'ok', text: `Plan: ${sdkPlan}`, delay: 260 },
        { type: 'meta', text: 'Cited: skills/clip-sdk/SKILL.md, sdk/pyproject.toml (read-only)', delay: 200 },
        { type: 'meta', text: "Prerequisite: python -m pip install -e '.[dev]' in sdk/ · Illustrative output · No Clip hardware required", delay: 200 },
      ],
      cn: [
        { type: 'cmd', text: cloneCommand },
        { type: 'meta', text: cloneMeta, delay: 200 },
        { type: 'meta', text: cloneDone, delay: 160 },
        { type: 'cmd', text: 'codex' },
        { type: 'agent', text: '正在读取 skills/clip-sdk/SKILL.md 和 sdk/pyproject.toml', delay: 260 },
        { type: 'ok', text: '已找到无硬件测试套件：sdk/tests（离线 FakeTransport mocks）', delay: 240 },
        { type: 'ok', text: `测试计划：${sdkPlan}`, delay: 260 },
        { type: 'meta', text: '已引用：skills/clip-sdk/SKILL.md、sdk/pyproject.toml（只读）', delay: 200 },
        { type: 'meta', text: "前置条件：在 sdk/ 中执行 python -m pip install -e '.[dev]' · 示例输出 · 无需连接 Clip 硬件", delay: 200 },
      ],
      ja: [
        { type: 'cmd', text: cloneCommand },
        { type: 'meta', text: cloneMeta, delay: 200 },
        { type: 'meta', text: cloneDone, delay: 160 },
        { type: 'cmd', text: 'codex' },
        { type: 'agent', text: 'skills/clip-sdk/SKILL.md と sdk/pyproject.toml を読み取っています', delay: 260 },
        { type: 'ok', text: 'ハードウェア不要のテストスイートを特定しました: sdk/tests（オフラインの FakeTransport mocks）', delay: 240 },
        { type: 'ok', text: `計画: ${sdkPlan}`, delay: 260 },
        { type: 'meta', text: '引用: skills/clip-sdk/SKILL.md, sdk/pyproject.toml（読み取り専用）', delay: 200 },
        { type: 'meta', text: "前提条件: sdk/ で python -m pip install -e '.[dev]' · 説明用の出力 · Clip ハードウェアは不要", delay: 200 },
      ],
      es: [
        { type: 'cmd', text: cloneCommand },
        { type: 'meta', text: cloneMeta, delay: 200 },
        { type: 'meta', text: cloneDone, delay: 160 },
        { type: 'cmd', text: 'codex' },
        { type: 'agent', text: 'Leyendo skills/clip-sdk/SKILL.md y sdk/pyproject.toml', delay: 260 },
        { type: 'ok', text: 'Suite de pruebas sin hardware localizada: sdk/tests (mocks FakeTransport sin conexión)', delay: 240 },
        { type: 'ok', text: `Plan: ${sdkPlan}`, delay: 260 },
        { type: 'meta', text: 'Citado: skills/clip-sdk/SKILL.md, sdk/pyproject.toml (solo lectura)', delay: 200 },
        { type: 'meta', text: "Requisito previo: python -m pip install -e '.[dev]' en sdk/ · Salida ilustrativa · No se requiere hardware Clip", delay: 200 },
      ],
      'pt-br': [
        { type: 'cmd', text: cloneCommand },
        { type: 'meta', text: cloneMeta, delay: 200 },
        { type: 'meta', text: cloneDone, delay: 160 },
        { type: 'cmd', text: 'codex' },
        { type: 'agent', text: 'Lendo skills/clip-sdk/SKILL.md e sdk/pyproject.toml', delay: 260 },
        { type: 'ok', text: 'Suíte de testes sem hardware localizada: sdk/tests (mocks FakeTransport offline)', delay: 240 },
        { type: 'ok', text: `Plano: ${sdkPlan}`, delay: 260 },
        { type: 'meta', text: 'Citado: skills/clip-sdk/SKILL.md, sdk/pyproject.toml (somente leitura)', delay: 200 },
        { type: 'meta', text: "Pré-requisito: python -m pip install -e '.[dev]' em sdk/ · Saída ilustrativa · Hardware Clip não é necessário", delay: 200 },
      ],
    },
  },
  {
    id: 'claude',
    name: 'Claude Code',
    setup: 'https://code.claude.com/docs/en/quickstart',
    command: 'claude',
    terminalLines: {
      en: [
        { type: 'cmd', text: cloneCommand },
        { type: 'meta', text: cloneMeta, delay: 200 },
        { type: 'meta', text: cloneDone, delay: 160 },
        { type: 'cmd', text: 'claude' },
        { type: 'agent', text: 'Inspecting skills/clip-sdk/SKILL.md & sdk/pyproject.toml', delay: 260 },
        { type: 'ok', text: 'Test directory identified: sdk/tests (unit + mock BLE/Wi-Fi)', delay: 240 },
        { type: 'ok', text: 'Check 1: cd sdk && pytest -q', delay: 240 },
        { type: 'ok', text: 'Check 2: python -m pip wheel --no-deps --wheel-dir /tmp/clip-sdk-wheel . (from sdk/)', delay: 260 },
        { type: 'meta', text: "Prerequisite: python -m pip install -e '.[dev]' in sdk/ · Illustrative output · No files modified · No Clip hardware required", delay: 200 },
      ],
      cn: [
        { type: 'cmd', text: cloneCommand },
        { type: 'meta', text: cloneMeta, delay: 200 },
        { type: 'meta', text: cloneDone, delay: 160 },
        { type: 'cmd', text: 'claude' },
        { type: 'agent', text: '正在检查 skills/clip-sdk/SKILL.md 与 sdk/pyproject.toml', delay: 260 },
        { type: 'ok', text: '已找到测试目录：sdk/tests（单元测试 + 模拟 BLE/Wi-Fi）', delay: 240 },
        { type: 'ok', text: '检查 1：cd sdk && pytest -q', delay: 240 },
        { type: 'ok', text: '检查 2：python -m pip wheel --no-deps --wheel-dir /tmp/clip-sdk-wheel .（在 sdk/ 中执行）', delay: 260 },
        { type: 'meta', text: "前置条件：在 sdk/ 中执行 python -m pip install -e '.[dev]' · 示例输出 · 未修改任何文件 · 无需连接 Clip 硬件", delay: 200 },
      ],
      ja: [
        { type: 'cmd', text: cloneCommand },
        { type: 'meta', text: cloneMeta, delay: 200 },
        { type: 'meta', text: cloneDone, delay: 160 },
        { type: 'cmd', text: 'claude' },
        { type: 'agent', text: 'skills/clip-sdk/SKILL.md と sdk/pyproject.toml を確認しています', delay: 260 },
        { type: 'ok', text: 'テストディレクトリを特定しました: sdk/tests（ユニットテスト + BLE/Wi-Fi の mock）', delay: 240 },
        { type: 'ok', text: '確認 1: cd sdk && pytest -q', delay: 240 },
        { type: 'ok', text: '確認 2: python -m pip wheel --no-deps --wheel-dir /tmp/clip-sdk-wheel .（sdk/ から実行）', delay: 260 },
        { type: 'meta', text: "前提条件: sdk/ で python -m pip install -e '.[dev]' · 説明用の出力 · ファイルは変更していません · Clip ハードウェアは不要", delay: 200 },
      ],
      es: [
        { type: 'cmd', text: cloneCommand },
        { type: 'meta', text: cloneMeta, delay: 200 },
        { type: 'meta', text: cloneDone, delay: 160 },
        { type: 'cmd', text: 'claude' },
        { type: 'agent', text: 'Inspeccionando skills/clip-sdk/SKILL.md y sdk/pyproject.toml', delay: 260 },
        { type: 'ok', text: 'Directorio de pruebas identificado: sdk/tests (unitarias + mock de BLE/Wi-Fi)', delay: 240 },
        { type: 'ok', text: 'Comprobación 1: cd sdk && pytest -q', delay: 240 },
        { type: 'ok', text: 'Comprobación 2: python -m pip wheel --no-deps --wheel-dir /tmp/clip-sdk-wheel . (desde sdk/)', delay: 260 },
        { type: 'meta', text: "Requisito previo: python -m pip install -e '.[dev]' en sdk/ · Salida ilustrativa · No se modificaron archivos · No se requiere hardware Clip", delay: 200 },
      ],
      'pt-br': [
        { type: 'cmd', text: cloneCommand },
        { type: 'meta', text: cloneMeta, delay: 200 },
        { type: 'meta', text: cloneDone, delay: 160 },
        { type: 'cmd', text: 'claude' },
        { type: 'agent', text: 'Inspecionando skills/clip-sdk/SKILL.md e sdk/pyproject.toml', delay: 260 },
        { type: 'ok', text: 'Diretório de testes identificado: sdk/tests (unidade + mock de BLE/Wi-Fi)', delay: 240 },
        { type: 'ok', text: 'Verificação 1: cd sdk && pytest -q', delay: 240 },
        { type: 'ok', text: 'Verificação 2: python -m pip wheel --no-deps --wheel-dir /tmp/clip-sdk-wheel . (a partir de sdk/)', delay: 260 },
        { type: 'meta', text: "Pré-requisito: python -m pip install -e '.[dev]' em sdk/ · Saída ilustrativa · Nenhum arquivo foi modificado · Hardware Clip não é necessário", delay: 200 },
      ],
    },
  },
  {
    id: 'dsh',
    name: 'DeepSeek Harness',
    setup: 'https://deepseek-harness.github.io/deepseek-harness/',
    command: 'npx @deepseek-ai/dsh web',
    terminalLines: {
      en: [
        { type: 'cmd', text: cloneCommand },
        { type: 'meta', text: cloneMeta, delay: 200 },
        { type: 'meta', text: cloneDone, delay: 160 },
        { type: 'cmd', text: 'npx @deepseek-ai/dsh web' },
        { type: 'meta', text: 'dsh web: http://127.0.0.1:3080/?token=...', delay: 260 },
        { type: 'meta', text: 'dsh web: opening the default browser; pass --no-open to disable', delay: 200 },
        { type: 'meta', text: 'In the browser: Choose workspace → reSpeaker_Clip, then paste the SDK verification prompt', delay: 260 },
        { type: 'ok', text: 'Cites skills/clip-sdk/SKILL.md & sdk/pyproject.toml · finds sdk/tests', delay: 240 },
        { type: 'ok', text: `Plan: ${sdkPlan}`, delay: 260 },
        { type: 'meta', text: "Prerequisite: python -m pip install -e '.[dev]' in sdk/ · Voice input: optional dsh-clip-for-agent plugin · Illustrative output · No Clip hardware required", delay: 200 },
      ],
      cn: [
        { type: 'cmd', text: cloneCommand },
        { type: 'meta', text: cloneMeta, delay: 200 },
        { type: 'meta', text: cloneDone, delay: 160 },
        { type: 'cmd', text: 'npx @deepseek-ai/dsh web' },
        { type: 'meta', text: 'dsh web: http://127.0.0.1:3080/?token=...', delay: 260 },
        { type: 'meta', text: 'dsh web: opening the default browser; pass --no-open to disable', delay: 200 },
        { type: 'meta', text: '在浏览器中：选择工作区 → reSpeaker_Clip，然后粘贴 SDK 验证提示词', delay: 260 },
        { type: 'ok', text: '已引用 skills/clip-sdk/SKILL.md 与 sdk/pyproject.toml · 已找到 sdk/tests', delay: 240 },
        { type: 'ok', text: `测试计划：${sdkPlan}`, delay: 260 },
        { type: 'meta', text: "前置条件：在 sdk/ 中执行 python -m pip install -e '.[dev]' · 语音输入：可选插件 dsh-clip-for-agent · 示例输出 · 无需连接 Clip 硬件", delay: 200 },
      ],
      ja: [
        { type: 'cmd', text: cloneCommand },
        { type: 'meta', text: cloneMeta, delay: 200 },
        { type: 'meta', text: cloneDone, delay: 160 },
        { type: 'cmd', text: 'npx @deepseek-ai/dsh web' },
        { type: 'meta', text: 'dsh web: http://127.0.0.1:3080/?token=...', delay: 260 },
        { type: 'meta', text: 'dsh web: opening the default browser; pass --no-open to disable', delay: 200 },
        { type: 'meta', text: 'ブラウザーでワークスペース → reSpeaker_Clip を選び、SDK 検証プロンプトを貼り付けます', delay: 260 },
        { type: 'ok', text: 'skills/clip-sdk/SKILL.md と sdk/pyproject.toml を引用 · sdk/tests を検出', delay: 240 },
        { type: 'ok', text: `計画: ${sdkPlan}`, delay: 260 },
        { type: 'meta', text: "前提条件: sdk/ で python -m pip install -e '.[dev]' · 音声入力: 任意の dsh-clip-for-agent プラグイン · 説明用の出力 · Clip ハードウェアは不要", delay: 200 },
      ],
      es: [
        { type: 'cmd', text: cloneCommand },
        { type: 'meta', text: cloneMeta, delay: 200 },
        { type: 'meta', text: cloneDone, delay: 160 },
        { type: 'cmd', text: 'npx @deepseek-ai/dsh web' },
        { type: 'meta', text: 'dsh web: http://127.0.0.1:3080/?token=...', delay: 260 },
        { type: 'meta', text: 'dsh web: opening the default browser; pass --no-open to disable', delay: 200 },
        { type: 'meta', text: 'En el navegador: elige el espacio de trabajo → reSpeaker_Clip y pega el prompt de verificación del SDK', delay: 260 },
        { type: 'ok', text: 'Cita skills/clip-sdk/SKILL.md y sdk/pyproject.toml · encuentra sdk/tests', delay: 240 },
        { type: 'ok', text: `Plan: ${sdkPlan}`, delay: 260 },
        { type: 'meta', text: "Requisito previo: python -m pip install -e '.[dev]' en sdk/ · Entrada de voz: plugin opcional dsh-clip-for-agent · Salida ilustrativa · No se requiere hardware Clip", delay: 200 },
      ],
      'pt-br': [
        { type: 'cmd', text: cloneCommand },
        { type: 'meta', text: cloneMeta, delay: 200 },
        { type: 'meta', text: cloneDone, delay: 160 },
        { type: 'cmd', text: 'npx @deepseek-ai/dsh web' },
        { type: 'meta', text: 'dsh web: http://127.0.0.1:3080/?token=...', delay: 260 },
        { type: 'meta', text: 'dsh web: opening the default browser; pass --no-open to disable', delay: 200 },
        { type: 'meta', text: 'No navegador: escolha o workspace → reSpeaker_Clip e cole o prompt de verificação do SDK', delay: 260 },
        { type: 'ok', text: 'Cita skills/clip-sdk/SKILL.md e sdk/pyproject.toml · encontra sdk/tests', delay: 240 },
        { type: 'ok', text: `Plano: ${sdkPlan}`, delay: 260 },
        { type: 'meta', text: "Pré-requisito: python -m pip install -e '.[dev]' em sdk/ · Entrada de voz: plugin opcional dsh-clip-for-agent · Saída ilustrativa · Hardware Clip não é necessário", delay: 200 },
      ],
    },
  },
  {
    id: 'pi',
    name: 'Pi',
    setup: 'https://docs.pi.dev/latest/quickstart',
    command: 'pi',
    terminalLines: {
      en: [
        { type: 'cmd', text: cloneCommand },
        { type: 'meta', text: cloneMeta, delay: 200 },
        { type: 'meta', text: cloneDone, delay: 160 },
        { type: 'cmd', text: 'pi' },
        { type: 'agent', text: 'Loaded skills/clip-sdk/SKILL.md and sdk/pyproject.toml', delay: 260 },
        { type: 'ok', text: 'Detected test target: sdk/tests', delay: 240 },
        { type: 'ok', text: `Suggested verification: ${sdkPlan}`, delay: 260 },
        { type: 'meta', text: 'Cited repository paths · Read-only verification complete', delay: 200 },
        { type: 'meta', text: "Prerequisite: python -m pip install -e '.[dev]' in sdk/ · Illustrative output · No Clip hardware required", delay: 200 },
      ],
      cn: [
        { type: 'cmd', text: cloneCommand },
        { type: 'meta', text: cloneMeta, delay: 200 },
        { type: 'meta', text: cloneDone, delay: 160 },
        { type: 'cmd', text: 'pi' },
        { type: 'agent', text: '已加载 skills/clip-sdk/SKILL.md 和 sdk/pyproject.toml', delay: 260 },
        { type: 'ok', text: '已找到测试目标：sdk/tests', delay: 240 },
        { type: 'ok', text: `建议验证步骤：${sdkPlan}`, delay: 260 },
        { type: 'meta', text: '已引用仓库路径 · 只读验证完成', delay: 200 },
        { type: 'meta', text: "前置条件：在 sdk/ 中执行 python -m pip install -e '.[dev]' · 示例输出 · 无需连接 Clip 硬件", delay: 200 },
      ],
      ja: [
        { type: 'cmd', text: cloneCommand },
        { type: 'meta', text: cloneMeta, delay: 200 },
        { type: 'meta', text: cloneDone, delay: 160 },
        { type: 'cmd', text: 'pi' },
        { type: 'agent', text: 'skills/clip-sdk/SKILL.md と sdk/pyproject.toml を読み込みました', delay: 260 },
        { type: 'ok', text: 'テスト対象を検出しました: sdk/tests', delay: 240 },
        { type: 'ok', text: `推奨される検証: ${sdkPlan}`, delay: 260 },
        { type: 'meta', text: 'リポジトリパスを引用 · 読み取り専用の検証が完了しました', delay: 200 },
        { type: 'meta', text: "前提条件: sdk/ で python -m pip install -e '.[dev]' · 説明用の出力 · Clip ハードウェアは不要", delay: 200 },
      ],
      es: [
        { type: 'cmd', text: cloneCommand },
        { type: 'meta', text: cloneMeta, delay: 200 },
        { type: 'meta', text: cloneDone, delay: 160 },
        { type: 'cmd', text: 'pi' },
        { type: 'agent', text: 'Se cargaron skills/clip-sdk/SKILL.md y sdk/pyproject.toml', delay: 260 },
        { type: 'ok', text: 'Destino de prueba detectado: sdk/tests', delay: 240 },
        { type: 'ok', text: `Verificación sugerida: ${sdkPlan}`, delay: 260 },
        { type: 'meta', text: 'Rutas del repositorio citadas · Verificación de solo lectura completada', delay: 200 },
        { type: 'meta', text: "Requisito previo: python -m pip install -e '.[dev]' en sdk/ · Salida ilustrativa · No se requiere hardware Clip", delay: 200 },
      ],
      'pt-br': [
        { type: 'cmd', text: cloneCommand },
        { type: 'meta', text: cloneMeta, delay: 200 },
        { type: 'meta', text: cloneDone, delay: 160 },
        { type: 'cmd', text: 'pi' },
        { type: 'agent', text: 'skills/clip-sdk/SKILL.md e sdk/pyproject.toml carregados', delay: 260 },
        { type: 'ok', text: 'Alvo de teste detectado: sdk/tests', delay: 240 },
        { type: 'ok', text: `Verificação sugerida: ${sdkPlan}`, delay: 260 },
        { type: 'meta', text: 'Caminhos do repositório citados · Verificação somente leitura concluída', delay: 200 },
        { type: 'meta', text: "Pré-requisito: python -m pip install -e '.[dev]' em sdk/ · Saída ilustrativa · Hardware Clip não é necessário", delay: 200 },
      ],
    },
  },
];

// Review the Clip use case, public links, reproduction steps, and cover permission
// in the project pull request before adding an entry. Give each entry a stable ID,
// all five locales, and a tutorial, source, or demo link. Link the published gallery
// in the project pull request after the entry goes live.
export const projects = [
  {
    id: 'live-transcription',
    author: 'Kasun Thushara',
    category: 'transcription',
    guide: '/respeaker_clip_python_build_app/',
    code: 'https://github.com/KasunThushara/clip-sdk-python-usage',
    cover: 'project_transcription.webp',
    featured: true,
    en: {
      title: 'Real-time transcription',
      description: 'Stream audio over BLE and build a Python app for live transcription, speaker diarization, and summaries.',
    },
    cn: {
      title: '实时转写应用',
      description: '通过 BLE 接收音频，用 Python 实现实时转写、说话人区分和摘要。',
    },
    ja: {
      title: 'リアルタイム文字起こし',
      description: 'BLE で音声をストリーミングし、ライブ文字起こし、話者分離、要約を行う Python アプリを構築します。',
    },
    es: {
      title: 'Transcripción en tiempo real',
      description: 'Transmite audio por BLE y crea una app de Python para transcripción en vivo, diarización de hablantes y resúmenes.',
    },
    'pt-br': {
      title: 'Transcrição em tempo real',
      description: 'Transmita áudio por BLE e crie um app Python para transcrição ao vivo, diarização de falantes e resumos.',
    },
  },
  {
    id: 'audio-memory',
    author: 'Kasun Thushara',
    category: 'memory',
    guide: '/respeaker_clip_python_build_app_with_memory/',
    code: 'https://github.com/KasunThushara/reSpeaker_Clip_Memory',
    cover: 'project_memory.webp',
    featured: true,
    en: {
      title: 'Recordings with a memory layer',
      description: 'Add local memory to a recording app to match recurring topics across past conversations.',
    },
    cn: {
      title: '带记忆层的录音应用',
      description: '为录音应用加入本地记忆，在过往对话中匹配反复出现的话题。',
    },
    ja: {
      title: 'メモリ層付きの録音アプリ',
      description: '録音アプリにローカルメモリを追加し、過去の会話で繰り返し現れる話題を照合します。',
    },
    es: {
      title: 'Grabaciones con una capa de memoria',
      description: 'Añade memoria local a una app de grabación para relacionar temas recurrentes en conversaciones anteriores.',
    },
    'pt-br': {
      title: 'Gravações com uma camada de memória',
      description: 'Adicione memória local a um app de gravação para relacionar tópicos recorrentes em conversas anteriores.',
    },
  },
  {
    id: 'voice-robotics',
    author: 'Kasun Thushara',
    category: 'robotics',
    guide: '/control_rebot_arm_using_voice_with_respeaker_clip/',
    code: 'https://github.com/KasunThushara/reSpeaker-Clip-rebot-ARM',
    cover: 'project_robotics.webp',
    featured: true,
    en: {
      title: 'Voice control for reBot Arm',
      description: 'Turn live speech from Clip into intent for a simulated or physical reBot Arm B601-DM.',
    },
    cn: {
      title: '语音控制 reBot Arm',
      description: '解析 Clip 采集的实时语音，控制仿真或实体 reBot Arm B601-DM。',
    },
    ja: {
      title: 'reBot Arm の音声制御',
      description: 'Clip のライブ音声を意図として解釈し、シミュレーションまたは実機の reBot Arm B601-DM を制御します。',
    },
    es: {
      title: 'Control por voz de reBot Arm',
      description: 'Convierte el habla en vivo de Clip en intenciones para un reBot Arm B601-DM simulado o físico.',
    },
    'pt-br': {
      title: 'Controle por voz do reBot Arm',
      description: 'Transforme a fala ao vivo do Clip em intenção para um reBot Arm B601-DM simulado ou físico.',
    },
  },
];

export const tutorialGroups = [
  {
    id: 'start',
    icon: 'mic',
    keys: ['start', 'pair', 'record', 'update'],
  },
  {
    id: 'sdk',
    icon: 'code',
    keys: ['sdk', 'rtc', 'integration', 'voiceSdk'],
  },
  {
    id: 'firmware',
    icon: 'chip',
    keys: ['firmware', 'firmwareDev', 'at'],
  },
];
