import { detectReCameraLocale, type ReCameraLocale } from '../i18n';

export interface AgentSkillsCopy {
  eyebrow: string;
  installTitle: string;
  installDesc: string;
  runOn: string;
  copyAll: string;
  copied: string;
  selectAgent: string;
  targetLabel: string;
  sourceRepo: string;
  restart: string;
  stepLabels: {
    pro: string[];
    legacy: string[];
  };
  landingTitle: string;
  landingDesc: string;
  proCardTitle: string;
  proCardDesc: string;
  legacyCardTitle: string;
  legacyCardDesc: string;
  viewGuide: string;
  worksWith: string;
}

const COPY: Record<ReCameraLocale, AgentSkillsCopy> = {
  en: {
    eyebrow: 'AGENT SKILLS',
    installTitle: 'Install once. Use from every project.',
    installDesc:
      'Run this on your development host. The official skill puts reCamera hardware knowledge, build workflows, and templates where your coding agent can read them.',
    runOn: 'RUN ON YOUR DEV HOST',
    copyAll: 'COPY ALL STEPS',
    copied: 'COPIED',
    selectAgent: 'Choose your coding agent',
    targetLabel: 'Skill directory',
    sourceRepo: 'Source repository ↗',
    restart: 'Restart the agent after installation.',
    stepLabels: {
      pro: ['Clone the skill', 'Create the skills directory', 'Copy the skill into place'],
      legacy: ['Clone the skill', 'Create the skills directory', 'Copy the skill into place'],
    },
    landingTitle: 'Build reCamera apps with your coding agent',
    landingDesc:
      'Official reCamera skills package device knowledge, build workflows, and templates for your agent. Install once, then reuse it in every project.',
    proCardTitle: 'reCamera Pro Python SDK Skill',
    proCardDesc:
      'Python SDK skill for RV1126B: recamera_ext / Kit apps, ONNX → RKNN conversion, offline validation, packaging, and App Center deployment.',
    legacyCardTitle: 'reCamera 2002 C++ Dev Skill',
    legacyCardDesc:
      'C++ Dev Skill for SG200X: project template generation, cross-compilation, deployment, and a reproducible evidence chain.',
    viewGuide: 'View install guide',
    worksWith: 'Works with',
  },
  'zh-CN': {
    eyebrow: 'AGENT SKILLS',
    installTitle: '安装一次，所有项目通用',
    installDesc:
      '在开发主机上运行。官方 skill 会把 reCamera 的硬件知识、构建流程和模板放到你的编码代理可以读取的位置。',
    runOn: '在开发主机上运行',
    copyAll: '复制全部步骤',
    copied: '已复制',
    selectAgent: '选择你的 AI 编码代理',
    targetLabel: 'Skill 目录',
    sourceRepo: '源码仓库 ↗',
    restart: '安装完成后请重启代理。',
    stepLabels: {
      pro: ['克隆 Skill', '创建 skills 目录', '复制到代理目录'],
      legacy: ['克隆 Skill', '创建 skills 目录', '复制到代理目录'],
    },
    landingTitle: '用 AI 编码代理开发 reCamera 应用',
    landingDesc:
      '官方 reCamera skills 打包了设备知识、构建流程和模板。只需安装一次，即可在每个项目中复用。',
    proCardTitle: 'reCamera Pro Python SDK Skill',
    proCardDesc:
      '面向 RV1126B 的 Python SDK Skill：recamera_ext / Kit 应用开发、ONNX → RKNN 转换、离线校验、打包与 App Center 部署。',
    legacyCardTitle: 'reCamera 2002 C++ Dev Skill',
    legacyCardDesc: '面向 SG200X 的 C++ Dev Skill：工程模板生成、交叉编译、部署与可复现证据链。',
    viewGuide: '查看安装指南',
    worksWith: '支持',
  },
  ja: {
    eyebrow: 'AGENT SKILLS',
    installTitle: '一度インストールすれば、すべてのプロジェクトで使えます。',
    installDesc:
      '開発ホスト上で実行します。公式スキルが reCamera のハードウェア知識、ビルド手順、テンプレートを、コーディングエージェントが読み取れる場所に配置します。',
    runOn: '開発ホストで実行',
    copyAll: 'すべての手順をコピー',
    copied: 'コピーしました',
    selectAgent: 'AI コーディングエージェントを選択',
    targetLabel: 'スキルディレクトリ',
    sourceRepo: 'ソースリポジトリ ↗',
    restart: 'インストール後にエージェントを再起動してください。',
    stepLabels: {
      pro: ['スキルをクローン', 'skills ディレクトリを作成', 'エージェントのディレクトリにコピー'],
      legacy: ['スキルをクローン', 'skills ディレクトリを作成', 'エージェントのディレクトリにコピー'],
    },
    landingTitle: 'AI コーディングエージェントで reCamera アプリを開発',
    landingDesc:
      '公式 reCamera スキルには、デバイス知識、ビルド手順、テンプレートが含まれています。一度インストールすれば、どのプロジェクトでも再利用できます。',
    proCardTitle: 'reCamera Pro Python SDK スキル',
    proCardDesc:
      'RV1126B 向け Python SDK スキル：recamera_ext / Kit アプリ開発、ONNX → RKNN 変換、オフライン検証、パッケージング、App Center へのデプロイ。',
    legacyCardTitle: 'reCamera 2002 C++ Dev スキル',
    legacyCardDesc: 'SG200X 向け C++ Dev スキル：プロジェクトテンプレート生成、クロスコンパイル、デプロイ、再現可能な証跡チェーン。',
    viewGuide: 'インストールガイドを見る',
    worksWith: '対応',
  },
  es: {
    eyebrow: 'AGENT SKILLS',
    installTitle: 'Instala una vez. Úsalo en todos tus proyectos.',
    installDesc:
      'Ejecútalo en tu host de desarrollo. La skill oficial coloca el conocimiento de hardware, los flujos de compilación y las plantillas de reCamera donde tu agente de código puede leerlos.',
    runOn: 'EJECUTAR EN TU HOST DE DESARROLLO',
    copyAll: 'COPIAR TODOS LOS PASOS',
    copied: 'COPIADO',
    selectAgent: 'Elige tu agente de codificación',
    targetLabel: 'Directorio de la skill',
    sourceRepo: 'Repositorio de origen ↗',
    restart: 'Reinicia el agente después de la instalación.',
    stepLabels: {
      pro: ['Clonar la skill', 'Crear el directorio de skills', 'Copiar al directorio del agente'],
      legacy: ['Clonar la skill', 'Crear el directorio de skills', 'Copiar al directorio del agente'],
    },
    landingTitle: 'Crea apps para reCamera con tu agente de código',
    landingDesc:
      'Las skills oficiales de reCamera incluyen el conocimiento del dispositivo, los flujos de compilación y las plantillas. Instálalas una vez y reutilízalas en todos tus proyectos.',
    proCardTitle: 'Skill de Python SDK para reCamera Pro',
    proCardDesc:
      'Skill del Python SDK para RV1126B: apps con recamera_ext / Kit, conversión ONNX → RKNN, validación sin conexión, empaquetado y despliegue en App Center.',
    legacyCardTitle: 'Skill de C++ Dev para reCamera 2002',
    legacyCardDesc:
      'Skill de C++ Dev para SG200X: generación de plantillas de proyecto, compilación cruzada, despliegue y cadena de evidencias reproducible.',
    viewGuide: 'Ver guía de instalación',
    worksWith: 'Compatible con',
  },
  'pt-BR': {
    eyebrow: 'AGENT SKILLS',
    installTitle: 'Instale uma vez. Use em todos os projetos.',
    installDesc:
      'Execute no seu host de desenvolvimento. A skill oficial coloca o conhecimento de hardware, os fluxos de build e os templates do reCamera onde o seu agente de código consegue lê-los.',
    runOn: 'EXECUTAR NO HOST DE DESENVOLVIMENTO',
    copyAll: 'COPIAR TODOS OS PASSOS',
    copied: 'COPIADO',
    selectAgent: 'Escolha seu agente de código',
    targetLabel: 'Diretório da skill',
    sourceRepo: 'Repositório de origem ↗',
    restart: 'Reinicie o agente após a instalação.',
    stepLabels: {
      pro: ['Clonar a skill', 'Criar o diretório de skills', 'Copiar para o diretório do agente'],
      legacy: ['Clonar a skill', 'Criar o diretório de skills', 'Copiar para o diretório do agente'],
    },
    landingTitle: 'Crie apps para reCamera com seu agente de código',
    landingDesc:
      'As skills oficiais do reCamera incluem conhecimento do dispositivo, fluxos de build e templates. Instale uma vez e reutilize em todos os projetos.',
    proCardTitle: 'Skill do Python SDK do reCamera Pro',
    proCardDesc:
      'Skill do Python SDK para o RV1126B: apps com recamera_ext / Kit, conversão ONNX → RKNN, validação offline, empacotamento e implantação no App Center.',
    legacyCardTitle: 'Skill de C++ Dev do reCamera 2002',
    legacyCardDesc:
      'Skill de C++ Dev para o SG200X: geração de modelos de projeto, compilação cruzada, implantação e cadeia de evidências reproduzíveis.',
    viewGuide: 'Ver guia de instalação',
    worksWith: 'Compatível com',
  },
};

export function getAgentSkillsCopy(locale?: string, pathname?: string): AgentSkillsCopy {
  return COPY[detectReCameraLocale(locale, pathname)];
}
