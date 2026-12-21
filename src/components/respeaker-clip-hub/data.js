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
  return anchors[name] ? `${guides.start}#${anchors[name]}` : guides[name];
}

export const source = 'https://github.com/Seeed-Studio/reSpeaker_Clip';
export const issueForm = 'https://github.com/Seeed-Studio/wiki-documents/issues/new?template=respeaker_clip_project.yml';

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

export const tools = [
  {
    id: 'codex',
    name: 'Codex',
    setup: 'https://learn.chatgpt.com/docs/codex/cli',
    command: 'codex',
    terminalLines: [
      { type: 'cmd', text: 'git clone https://github.com/Seeed-Studio/reSpeaker_Clip.git && cd reSpeaker_Clip' },
      { type: 'meta', text: "Cloning into 'reSpeaker_Clip'...", delay: 200 },
      { type: 'meta', text: 'Receiving objects: 100%, done.', delay: 160 },
      { type: 'cmd', text: 'codex' },
      { type: 'agent', text: 'Reading skills/clip-sdk/SKILL.md and sdk/pyproject.toml', delay: 260 },
      { type: 'ok', text: 'Located no-hardware test suite: sdk/tests (offline FakeTransport mocks)', delay: 240 },
      { type: 'ok', text: 'Plan: cd sdk && pytest -q && python -m pip wheel --no-deps --wheel-dir /tmp/clip-sdk-wheel .', delay: 260 },
      { type: 'meta', text: 'Cited: skills/clip-sdk/SKILL.md, sdk/pyproject.toml (read-only)', delay: 200 },
      { type: 'meta', text: "Prerequisite: python -m pip install -e '.[dev]' in sdk/ · Illustrative output · No Clip hardware required", delay: 200 },
    ],
  },
  {
    id: 'claude',
    name: 'Claude Code',
    setup: 'https://code.claude.com/docs/en/quickstart',
    command: 'claude',
    terminalLines: [
      { type: 'cmd', text: 'git clone https://github.com/Seeed-Studio/reSpeaker_Clip.git && cd reSpeaker_Clip' },
      { type: 'meta', text: "Cloning into 'reSpeaker_Clip'...", delay: 200 },
      { type: 'meta', text: 'Receiving objects: 100%, done.', delay: 160 },
      { type: 'cmd', text: 'claude' },
      { type: 'agent', text: 'Inspecting skills/clip-sdk/SKILL.md & sdk/pyproject.toml', delay: 260 },
      { type: 'ok', text: 'Test directory identified: sdk/tests (unit + mock BLE/Wi-Fi)', delay: 240 },
      { type: 'ok', text: 'Check 1: cd sdk && pytest -q', delay: 240 },
      { type: 'ok', text: 'Check 2: python -m pip wheel --no-deps --wheel-dir /tmp/clip-sdk-wheel . (from sdk/)', delay: 260 },
      { type: 'meta', text: "Prerequisite: python -m pip install -e '.[dev]' in sdk/ · Illustrative output · No files modified · No Clip hardware required", delay: 200 },
    ],
  },
  {
    id: 'dsh',
    name: 'DeepSeek Harness',
    setup: 'https://deepseek-harness.github.io/deepseek-harness/',
    command: 'npx @deepseek-ai/dsh web',
    terminalLines: [
      { type: 'cmd', text: 'git clone https://github.com/Seeed-Studio/reSpeaker_Clip.git && cd reSpeaker_Clip' },
      { type: 'meta', text: "Cloning into 'reSpeaker_Clip'...", delay: 200 },
      { type: 'meta', text: 'Receiving objects: 100%, done.', delay: 160 },
      { type: 'cmd', text: 'npx @deepseek-ai/dsh web' },
      { type: 'meta', text: 'dsh web: http://127.0.0.1:3080/?token=...', delay: 260 },
      { type: 'meta', text: 'dsh web: opening the default browser; pass --no-open to disable', delay: 200 },
      { type: 'meta', text: 'In the browser: Choose workspace → reSpeaker_Clip, then paste the SDK verification prompt', delay: 260 },
      { type: 'ok', text: 'Cites skills/clip-sdk/SKILL.md & sdk/pyproject.toml · finds sdk/tests', delay: 240 },
      { type: 'ok', text: 'Plan: cd sdk && pytest -q && python -m pip wheel --no-deps --wheel-dir /tmp/clip-sdk-wheel .', delay: 260 },
      { type: 'meta', text: "Prerequisite: python -m pip install -e '.[dev]' in sdk/ · Voice input: optional dsh-clip-for-agent plugin · Illustrative output · No Clip hardware required", delay: 200 },
    ],
  },
  {
    id: 'pi',
    name: 'Pi',
    setup: 'https://docs.pi.dev/latest/quickstart',
    command: 'pi',
    terminalLines: [
      { type: 'cmd', text: 'git clone https://github.com/Seeed-Studio/reSpeaker_Clip.git && cd reSpeaker_Clip' },
      { type: 'meta', text: "Cloning into 'reSpeaker_Clip'...", delay: 200 },
      { type: 'meta', text: 'Receiving objects: 100%, done.', delay: 160 },
      { type: 'cmd', text: 'pi' },
      { type: 'agent', text: 'Loaded skills/clip-sdk/SKILL.md and sdk/pyproject.toml', delay: 260 },
      { type: 'ok', text: 'Detected test target: sdk/tests', delay: 240 },
      { type: 'ok', text: 'Suggested verification: cd sdk && pytest -q && python -m pip wheel --no-deps --wheel-dir /tmp/clip-sdk-wheel .', delay: 260 },
      { type: 'meta', text: 'Cited repository paths · Read-only verification complete', delay: 200 },
      { type: 'meta', text: "Prerequisite: python -m pip install -e '.[dev]' in sdk/ · Illustrative output · No Clip hardware required", delay: 200 },
    ],
  },
];

// Review the Clip use case, public links, reproduction steps, and cover permission
// in the submission issue before adding an entry. Give each entry a stable ID,
// both locales, and a tutorial, source, or demo link. Link the published gallery
// in the submission issue after the entry goes live.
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
