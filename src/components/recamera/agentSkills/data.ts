export type SkillId = 'recamera-pro' | 'recamera-2002';

export interface SkillAgent {
  id: string;
  label: string;
  /** Directory the skill is installed into for this agent. */
  target: string;
  steps: string[];
}

export interface SkillConfig {
  id: SkillId;
  name: string;
  repoPage: string;
  repoClone: string;
  detailPath: string;
  tag: string;
  agents: SkillAgent[];
}

const PRO_REPO = 'https://github.com/Seeed-Studio/recamera-pro-ext-api';
const LEGACY_REPO = 'https://github.com/Seeed-Projects/recamera-2002-cpp-dev';

const PRO_REPO_DIR = 'recamera-pro-ext-api';
const PRO_SKILL_DIR = 'recamera-pysdk';
const LEGACY_DIR = 'recamera-2002-cpp-dev';

function proSteps(skillsDir: string): string[] {
  return [
    `git clone --depth 1 ${PRO_REPO}.git`,
    `mkdir -p ${skillsDir}`,
    `cp -r ${PRO_REPO_DIR}/skill/${PRO_SKILL_DIR} ${skillsDir}/${PRO_SKILL_DIR}`,
  ];
}

function legacySteps(skillsDir: string): string[] {
  return [
    `git clone --depth 1 ${LEGACY_REPO}.git`,
    `mkdir -p ${skillsDir}/${LEGACY_DIR}`,
    `cp -r ${LEGACY_DIR}/. ${skillsDir}/${LEGACY_DIR}/`,
  ];
}

export const SKILLS: Record<SkillId, SkillConfig> = {
  'recamera-pro': {
    id: 'recamera-pro',
    name: 'reCamera Pro',
    repoPage: `${PRO_REPO}/tree/main/skill/${PRO_SKILL_DIR}`,
    repoClone: `${PRO_REPO}.git`,
    detailPath: '/recamera_pro_python_sdk_skill/',
    tag: 'RV1126B · aarch64',
    agents: [
      {
        id: 'claude',
        label: 'Claude Code',
        target: '~/.claude/skills/recamera-pysdk',
        steps: proSteps('~/.claude/skills'),
      },
      {
        id: 'codex',
        label: 'Codex',
        target: '~/.agents/skills/recamera-pysdk',
        steps: proSteps('~/.agents/skills'),
      },
      {
        id: 'cursor',
        label: 'Cursor',
        target: '~/.cursor/skills/recamera-pysdk',
        steps: proSteps('~/.cursor/skills'),
      },
      {
        id: 'copilot',
        label: 'GitHub Copilot',
        target: '~/.copilot/skills/recamera-pysdk',
        steps: proSteps('~/.copilot/skills'),
      },
      {
        id: 'gemini',
        label: 'Gemini CLI',
        target: '~/.gemini/skills/recamera-pysdk',
        steps: proSteps('~/.gemini/skills'),
      },
    ],
  },
  'recamera-2002': {
    id: 'recamera-2002',
    name: 'reCamera 2002',
    repoPage: LEGACY_REPO,
    repoClone: `${LEGACY_REPO}.git`,
    detailPath: '/recamera_2002_development_cpp_skill/',
    tag: 'SG200X · RISC-V',
    agents: [
      {
        id: 'claude',
        label: 'Claude Code',
        target: '~/.claude/skills/recamera-2002-cpp-dev',
        steps: legacySteps('~/.claude/skills'),
      },
      {
        id: 'codex',
        label: 'Codex',
        target: '~/.codex/skills/recamera-2002-cpp-dev',
        steps: legacySteps('~/.codex/skills'),
      },
      {
        id: 'gemini',
        label: 'Gemini CLI',
        target: '~/.gemini/skills/recamera-2002-cpp-dev',
        steps: legacySteps('~/.gemini/skills'),
      },
    ],
  },
};

export const LANDING_SKILLS: SkillId[] = ['recamera-2002', 'recamera-pro'];
