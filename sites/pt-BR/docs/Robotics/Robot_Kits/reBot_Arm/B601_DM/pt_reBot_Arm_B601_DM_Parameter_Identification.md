---
description: Identificação completa de parâmetros estáticos e dinâmicos em duas etapas, compensação de gravidade no robô real, controle antecipativo de trajetórias geodésicas e MoveL a 100 Hz e exportação de URDF fisicamente realizável para o reBot Arm B601-DM usando MuJoCo, Pinocchio e MotorBridge.
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png
title: Identificação de parâmetros e controle dinâmico do reBot-DM
keywords:
  - reBot Arm
  - B601-DM
  - Identificação de parâmetros
  - Identificação de parâmetros estáticos
  - Identificação de parâmetros dinâmicos
  - Compensação de gravidade
  - Planejamento geodésico
  - Exportação de URDF
  - MuJoCo
  - Pinocchio
slug: /rebot_arm_b601_dm_parameter_identification
sku: 100065783, 100095532, 100063143, 100045679, 100040187
last_update:
  date: 2026-12-20
translation:
  skip: [zh-CN]
createdAt: '2026-12-12'
url: https://wiki.seeedstudio.com/pt-br/rebot_arm_b601_dm_parameter_identification/
updatedAt: '2026-12-20'
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import '/src/css/rebot-wiki-style.css';

<div align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png" alt="reBot Arm B601-DM" />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-B601-DM-Bundle.html" target="_blank" rel="noopener noreferrer">
    <span>Adquira agora</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

Este tutorial apresenta o fluxo de trabalho completo de engenharia para o **reBot Arm B601-DM** usando o repositório `Parameter-Identification` — desde a **identificação de parâmetros estáticos de gravidade** e a **identificação de parâmetros dinâmicos fisicamente consistentes em duas etapas, sem CAD** até a **compensação de gravidade no robô real**, o **controle antecipativo de trajetórias geodésicas / lineares MoveL a 100 Hz** e a **exportação de URDF fisicamente realizável**.

<GitHubStarButton
  owner="hopcan"
  repo="Parameter-Identification"
  ariaLabel="Star Parameter-Identification on GitHub"
/>

Todos os comandos neste guia passam explicitamente `--model dm` e são executados a partir do **diretório raiz do repositório** (o diretório pai de `Static-Parameter-Identification/` e `Dynamic-Parameter-Identification/`).

## Ambiente de operação e segurança da área de trabalho

:::danger Mantenha um hemisfério de 55 cm de raio completamente livre — nunca coloque seu computador dentro dele
Durante a identificação de parâmetros e a coleta de trajetórias de excitação, o braço robótico **se movimenta continuamente por uma ampla área de trabalho**. Antes de ligar o equipamento, certifique-se de que o ambiente físico atenda a estes requisitos:
- **Área de trabalho livre (deve corresponder ao alcance de coleta)**: Por padrão, mantenha uma **área hemisférica completamente desobstruída de 55 cm (0,55 m) de raio**, centrada na base do robô (correspondente ao padrão `--max-reach 0.55`), com a base firmemente aparafusada ou presa à bancada. Se você alterar os limites de amostragem ou trajetória por meio de opções da CLI (como `--max-reach`, `--max-z` ou `--qmin` / `--qmax`), **ajuste a área física de segurança para corresponder ou exceder o alcance de coleta efetivamente configurado**.
- **Mantenha computadores fora da zona**: **Nunca coloque seu notebook, monitor, fonte de alimentação ou outro equipamento frágil dentro do hemisfério de 55 cm (ou do alcance de coleta personalizado).** Durante o movimento contínuo, o braço pode ser desativado inesperadamente e cair devido à **proteção térmica dos motores, falhas de comunicação ou outras anomalias**, podendo esmagar e danificar computadores próximos ou causar ferimentos.
- **Posição segura do operador**: Coloque o computador host fora da zona de segurança, organize os cabos sem deixá-los tensionados e mantenha um operador pronto para cortar a energia imediatamente, se necessário.
:::

:::warning Substitua o URDF se algum componente estrutural for modificado
Os modelos URDF e MuJoCo incluídos no repositório correspondem ao **braço robótico oficial, sem modificações**. Se você **substituiu ou adicionou algum componente estrutural (como instalar uma câmera ou substituir a garra)**, deverá substituir o URDF (e o modelo `.xml` correspondente do MuJoCo) em ambos os subprojetos para que correspondam ao robô real antes de executar a identificação (ou passar `--urdf` onde houver suporte):
- `Static-Parameter-Identification/reBot-B601_DM_fixend/urdf/reBot-DevArm_fixend.urdf`
- `Dynamic-Parameter-Identification/reBot-B601_DM_fixend/urdf/reBot-DevArm_fixend.urdf`

Usar um URDF incompatível introduzirá erros de cinemática, verificação de colisões e regressor, resultando em uma identificação imprecisa dos parâmetros.
:::

<div style={{margin: '1.25rem auto 1.5rem', maxWidth: '820px', textAlign: 'center'}}>
  <svg
    viewBox="0 0 820 340"
    role="img"
    aria-label="reBot Arm parameter identification workspace safety diagram showing a 55 cm radius clear hemisphere and safe computer placement outside the zone"
    style={{width: '100%', height: 'auto', borderRadius: '10px', border: '1px solid var(--ifm-color-emphasis-300)', background: 'var(--ifm-background-surface-color, #ffffff)'}}
  >
    <defs>
      <radialGradient id="dmDangerDomeEn" cx="50%" cy="100%" r="100%">
        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#ef4444" stopOpacity="0.06" />
      </radialGradient>
      <radialGradient id="dmDangerCircleEn" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.20" />
        <stop offset="100%" stopColor="#ef4444" stopOpacity="0.06" />
      </radialGradient>
      <marker id="dmArrowRedEn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626" />
      </marker>
    </defs>

    {/* Left: Side View */}
    <text x="230" y="28" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">Vista lateral (hemisfério de segurança de 55 cm)</text>

    {/* Danger Hemisphere */}
    <path d="M 55 255 A 145 145 0 0 1 345 255 Z" fill="url(#dmDangerDomeEn)" stroke="#dc2626" strokeWidth="2" strokeDasharray="6 4" />

    {/* Workbench Line */}
    <line x1="25" y1="255" x2="495" y2="255" stroke="var(--ifm-color-emphasis-500, #64748b)" strokeWidth="2.5" />
    <text x="58" y="274" fontSize="11" fill="var(--ifm-color-emphasis-600, #64748b)">Bancada fixa</text>

    {/* Robot Arm Sketch */}
    <rect x="178" y="239" width="44" height="16" rx="3" fill="#334155" />
    <circle cx="200" cy="233" r="8" fill="#0f766e" />
    <line x1="200" y1="233" x2="165" y2="170" stroke="#0f766e" strokeWidth="7" strokeLinecap="round" />
    <circle cx="165" cy="170" r="6" fill="#0d9488" />
    <line x1="165" y1="170" x2="232" y2="142" stroke="#0d9488" strokeWidth="6" strokeLinecap="round" />
    <circle cx="232" cy="142" r="5" fill="#14b8a6" />
    <line x1="232" y1="142" x2="252" y2="155" stroke="#14b8a6" strokeWidth="4" strokeLinecap="round" />

    {/* Motion & Drop Hazard */}
    <path d="M 135 162 Q 200 108 265 162" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="4 3" />
    <text x="200" y="95" textAnchor="middle" fontSize="11" fontWeight="600" fill="#dc2626">Zona de risco de movimento e queda repentina</text>
    <text x="200" y="111" textAnchor="middle" fontSize="10.5" fill="#dc2626">Sem notebooks, monitores ou obstáculos</text>

    {/* Radius Callout */}
    <line x1="200" y1="255" x2="303" y2="153" stroke="#dc2626" strokeWidth="1.8" markerEnd="url(#dmArrowRedEn)" />
    <rect x="242" y="191" width="76" height="20" rx="4" fill="var(--ifm-background-surface-color, #ffffff)" opacity="0.9" />
    <text x="280" y="205" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#dc2626">R = 55 cm</text>

    {/* Safe Zone & Laptop */}
    <rect x="368" y="182" width="118" height="72" rx="6" fill="#10b981" fillOpacity="0.10" stroke="#16a34a" strokeWidth="1.5" strokeDasharray="5 3" />
    <rect x="394" y="205" width="54" height="34" rx="3" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
    <rect x="399" y="210" width="44" height="24" rx="1.5" fill="#38bdf8" fillOpacity="0.75" />
    <rect x="386" y="241" width="70" height="6" rx="2" fill="#475569" />
    <text x="427" y="174" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#15803d">Zona segura (&gt; 55 cm)</text>
    <text x="427" y="274" textAnchor="middle" fontSize="11" fill="#15803d">Coloque o PC fora da zona</text>

    {/* Cable */}
    <path d="M 222 250 Q 305 268 386 245" fill="none" stroke="#64748b" strokeWidth="1.6" strokeDasharray="3 3" />

    {/* Divider */}
    <line x1="515" y1="25" x2="515" y2="315" stroke="var(--ifm-color-emphasis-300, #cbd5e1)" strokeWidth="1.2" strokeDasharray="4 4" />

    {/* Right: Top View */}
    <text x="668" y="28" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">Vista superior (área livre na bancada)</text>
    <circle cx="650" cy="170" r="95" fill="url(#dmDangerCircleEn)" stroke="#dc2626" strokeWidth="2" strokeDasharray="6 4" />
    <circle cx="650" cy="170" r="15" fill="#334155" />
    <text x="650" y="173.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff">Base</text>
    <line x1="650" y1="170" x2="742" y2="170" stroke="#dc2626" strokeWidth="1.8" markerEnd="url(#dmArrowRedEn)" />
    <text x="698" y="162" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">55 cm</text>
    <text x="650" y="116" textAnchor="middle" fontSize="11" fontWeight="600" fill="#dc2626">Mantenha livre</text>

    {/* Top View Safe PC */}
    <rect x="756" y="146" width="48" height="48" rx="5" fill="#10b981" fillOpacity="0.14" stroke="#16a34a" strokeWidth="1.5" />
    <text x="780" y="168" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#15803d">PC</text>
    <text x="780" y="183" textAnchor="middle" fontSize="9.5" fill="#15803d">Zona segura</text>

    {/* Footer Caption */}
    <text x="410" y="324" textAnchor="middle" fontSize="11.5" fill="var(--ifm-color-emphasis-700, #475569)">
      Mantenha o hemisfério de 55 cm de raio completamente livre de notebooks, monitores e obstáculos durante a identificação.
    </text>
  </svg>
</div>

## Arquitetura de identificação em duas etapas

O repositório reúne ambos os subprojetos em uma única raiz (`Static-Parameter-Identification/` e `Dynamic-Parameter-Identification/`), organizados em duas etapas progressivas:

- **Etapa 1 (identificação estática de gravidade)**: Amostragem de poses estáticas no MuJoCo → filtragem de segurança e planejamento de caminho → inspeção da reprodução em simulação → coleta bidirecional de dados no robô real → identificação dos parâmetros de base da gravidade estática (**os resultados do robô real são sincronizados automaticamente com o subprojeto de dinâmica**) → verificação rápida opcional da compensação de gravidade puramente estática.
- **Etapa 2 (identificação dinâmica, controle e exportação de URDF)**: Geração de trajetória de excitação suave com múltiplos segmentos → coleta de trajetória por transmissão contínua no robô real → identificação dinâmica por SDP em duas etapas, sem CAD e fisicamente consistente (com carregamento automático dos parâmetros de gravidade da etapa 1) → compensação de gravidade no robô real / teste de arraste com força zero → controle antecipativo interativo de trajetórias geodésicas e lineares MoveL a 100 Hz → exportação de URDF fisicamente realizável com verificação em malha fechada no Pinocchio.

:::note Sincronização automática de resultados e vantagens da arquitetura em duas etapas
1. **Sincronização automática por gravação dupla, sem cópia manual**: Executar a identificação estática no robô real (`identify_static.py` sem `--sim`) dentro de `Static-Parameter-Identification` grava `dm_static_<method>.npz` e `.png` tanto em `Static-Parameter-Identification/results/id_dm/real/` quanto em `Dynamic-Parameter-Identification/result/static_id/id_dm/real/`. A Etapa 2 com `--mode real` lê diretamente desse diretório.
2. **Cobertura completa do espaço de trabalho sem desvio por extrapolação**: As trajetórias de excitação dinâmica são limitadas por restrições de segurança e torque e raramente abrangem posturas extremas, como dobramento acentuado, alcance elevado ou poses verticais do efetuador final. A amostragem estática bidirecional cobre o espaço de trabalho de forma mais completa e produz um modelo de gravidade preciso em todo o espaço.
3. **Dinâmica desacoplada e definição positiva estrita**: A média de pares bidirecionais na Etapa 1 reduz o viés de atrito estático. Fixar o modelo de gravidade estática permite que a Etapa 2 identifique a inércia, os efeitos de Coriolis e centrífugos e o atrito não negativo sob restrições de cone semidefinido positivo em todas as seis matrizes de pseudoinércia 4×4 (sem informações prévias de inércia do CAD), garantindo matematicamente uma matriz de massa `M_id(q)` 100% definida positiva em todas as configurações.
:::

## Preparação do ambiente e do hardware

### Pré-requisitos

Primeiro, conclua o [Guia de início rápido do reBot Arm B601-DM](/pt-br/rebot_b601_dm_getting_started) para verificar a fiação, a alimentação, a comunicação dos motores e a calibração do zero das juntas.

| Item | Requisito |
| --- | --- |
| Braço robótico | reBot Arm B601-DM (modelos de motor `4340P` / `4310`) |
| Sistema operacional | Ubuntu 22.04 (ROS 2 Humble) ou Ubuntu 24.04 (ROS 2 Jazzy) |
| Faixa de operação das juntas | `joint2` e `joint3` têm faixa negativa `[-3.8, 0]` rad; não confunda com os limites positivos do modelo RS |
| Python | 3.10 ou mais recente (Conda / Miniforge recomendado) |
| Comunicação | Suporta `serial` (normalmente `/dev/ttyACM0` no Linux, taxa de transmissão `921600`) e `pcan` (canal padrão `can0`) |
| Arquivos de configuração | Etapa 1: `Static-Parameter-Identification/config/rebotDM*.yaml`; Etapa 2: `Dynamic-Parameter-Identification/config/rebotDM*.yaml` (coleta, compensação de gravidade e controle de trajetória) |

Ao usar o modo serial DM no Ubuntu, o dispositivo normalmente é `/dev/ttyACM*` (como `/dev/ttyACM0`). Informe `--channel /dev/ttyACM0` explicitamente e certifique-se de que as permissões de leitura e gravação serial estejam concedidas (por exemplo, adicione seu usuário ao grupo `dialout` ou execute `sudo chmod 666 /dev/ttyACM*`). Para PCAN, certifique-se de que `can0` e o driver correspondente estejam configurados.

:::warning Verificação de segurança antes da operação
Fixe firmemente a base do robô, desobstrua o espaço de trabalho e mantenha um operador experiente supervisionando o robô o tempo todo. Verifique se as posições zero, as direções e a ordem das juntas (`joint1` a `joint6`), bem como os modelos dos motores DM (`4340P` / `4310`), correspondem à configuração YAML. As verificações de colisão na simulação não substituem a inspeção física e não consideram cabos ou obstáculos não modelados.
:::

### Clonar o repositório e instalar as dependências

Clone o repositório e acesse seu diretório raiz:

```bash
git clone https://github.com/hopcan/Parameter-Identification.git
cd Parameter-Identification
```

Escolha um dos métodos de instalação no Linux:

<Tabs>
<TabItem value="conda" label="Linux / Conda (recomendado)" default>

```bash
conda create -n rebot_id python=3.10 -y
conda activate rebot_id
conda install -c conda-forge pinocchio -y
pip install scipy mujoco pyyaml matplotlib motorbridge
```

</TabItem>
<TabItem value="pip" label="Linux (pip)">

```bash
pip install numpy scipy mujoco pyyaml pin matplotlib motorbridge
```

</TabItem>
</Tabs>

Você pode omitir `motorbridge` se executar apenas simulação e identificação offline; `matplotlib` é opcional (a geração de gráficos é ignorada automaticamente se não estiver instalado). Dependências principais do Python e versões de referência:

| Pacote | Nome de importação | Versão de referência | Finalidade / Etapa | Requisito |
| --- | --- | --- | --- | --- |
| `numpy` | `numpy` | `2.2.6` | Computação numérica e resolução de matrizes (todas as etapas) | Obrigatório |
| `scipy` | `scipy` | — | Filtragem de sinais, otimização de trajetórias e resolução da dinâmica (Etapa 2) | Obrigatório |
| `mujoco` | `mujoco` | `3.13.0` | Amostragem em simulação MuJoCo, verificações de segurança, reprodução e pré-visualização offline | Obrigatório |
| `PyYAML` | `yaml` | `6.0.3` | Carregamento das configurações de motores e limites de `config/*.yaml` | Obrigatório |
| `pinocchio` | `pinocchio` | `4.1.0` | Matrizes regressoras URDF, modelagem da gravidade, planejamento geodésico e verificação URDF | Obrigatório |
| `motorbridge` | `motorbridge` | `0.5.5` | Comunicação e controle dos motores DM | Apenas hardware (opcional para simulação) |
| `matplotlib` | `matplotlib` | `3.10.9` | Geração de gráficos de ajuste de torque e curvas de resíduos | Opcional (ignorado automaticamente se ausente) |

Verifique o ambiente após a instalação:

```bash
python -c "import numpy, scipy, mujoco, yaml, pinocchio, matplotlib, motorbridge; print('All dependencies OK')"
```

## Etapa 1: Identificação de parâmetros estáticos

Execute os scripts em `Static-Parameter-Identification/src/` a partir da raiz do repositório para coletar poses estacionárias e torques das juntas, identificar parâmetros de base da gravidade e deslocamentos e sincronizar automaticamente os resultados com a Etapa 2.

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Gerar poses estáticas no MuJoCo</h4>
    <p className="rebot-step-label">Etapa 1 · Passo 1</p>

    Gere poses estáticas seguras por amostragem por hipercubo latino e registre as posições `q`, velocidades `dq` e torques `tau` das juntas após a estabilização (carrega automaticamente os limites de `Static-Parameter-Identification/config/rebotDM.yaml` para `--model dm`):

    ```bash
    python Static-Parameter-Identification/src/robot_arm_joint_generator.py --model dm --poses 100 --headless
    ```

    | Opção | Padrão e significado |
    | --- | --- |
    | `--poses` | Quantidade desejada de poses seguras (`100` neste exemplo para estimar os parâmetros de base da gravidade com posto completo) |
    | `--qmin`, `--qmax` | Limites inferior e superior de amostragem das 6 juntas (separados por vírgulas, em rad; por padrão, `[-1.4, 1.4]` para `joint1` e os limites do modelo/motor para as demais) |
    | `--hw-config` | YAML de limites dos motores (carrega automaticamente `config/rebotDM.yaml`; desative com `--no-hw-config`) |
    | `--joint-margin` | Margem de redução dos limites das juntas (padrão `0.06 rad`) |
    | `--min-z`, `--max-z` | Limites de altura do efetuador final (padrão `0.12 m` / `0.65 m`, `<= 0` para ilimitado) |
    | `--max-reach` | Raio máximo de alcance horizontal (padrão `0.55 m`, `<= 0` para ilimitado) |
    | `--collision-dist` | Distância mínima permitida entre elos não adjacentes (padrão `0.01 m`) |
    | `--headless` | Executa em segundo plano sem abrir uma janela do MuJoCo |

    Saídas: `Static-Parameter-Identification/results/sim_dm/dm_static_records.{csv,npz}`.

    :::tip Ajuste das poses de amostragem para colisões ou limites do espaço de trabalho
    - **Efetuador final ou elos muito próximos da mesa**: Aumente `--min-z` (padrão `0.12 m`, por exemplo, `0.15+`) e restrinja `--qmin` / `--qmax` em `joint2` e `joint3`.
    - **Alcance muito amplo ou próximo de obstáculos ao redor**: Reduza `--max-reach` (padrão `0.55 m`), diminua `--max-z` (padrão `0.65 m`) ou restrinja a faixa de rotação de `joint1`.
    - **Autocolisão ou proximidade dos limites das juntas**: Aumente `--collision-dist` (padrão `0.01 m`) e `--joint-margin` (padrão `0.06 rad`).
    - **Mantenha os passos da Etapa 1 consistentes**: Sempre que alterar `--min-z`, `--max-z` ou `--max-reach`, informe as mesmas restrições a `export_hardware_joints.py` no Passo 2 e verifique novamente na reprodução do Passo 3.
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>Exportar o plano seguro para o hardware</h4>
    <p className="rebot-step-label">Etapa 1 · Passo 2</p>

    Verifique novamente os limites das juntas, o envelope cartesiano e a autocolisão e planeje uma sequência de execução segura:

    ```bash
    python Static-Parameter-Identification/src/export_hardware_joints.py --model dm
    ```

    Principais opções ajustáveis: `--joint-margin` (padrão `0.05 rad`), `--collision-dist` (limite de rejeição por autocolisão, padrão `0.02 m`, por exemplo, aumente para `0.025`), `--min-z` / `--max-z` / `--max-reach`, `--vmax` / `--amax` (padrão `0.5 rad/s` / `1.0 rad/s²`), `--hold` (padrão `2.0 s`), `--sample-dt` (padrão `0.01 s`) e `--max-waypoints` (por padrão, todos).

    Os arquivos são exportados para `Static-Parameter-Identification/results/hardware_dm/`, incluindo `dm_hw_static_plan.csv`, `dm_hw_static_waypoints.csv`, `dm_hw_static_trajectory.csv` e `dm_hw_static_report.txt`. Analise o relatório de segurança antes da reprodução.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>Inspecionar o plano na reprodução do MuJoCo</h4>
    <p className="rebot-step-label">Etapa 1 · Passo 3</p>

    Reproduza a sequência de aproximação bidirecional a uma velocidade de 8× no MuJoCo para inspecionar as transições e os movimentos de deslocamento prévio:

    ```bash
    python Static-Parameter-Identification/src/play_hw_static_plan.py --model dm --speed 8
    ```

    Principais opções ajustáveis: `--speed` (padrão `4.0`), `--hold` (padrão `1.0 s`), `--vmax` / `--amax` (padrão `0.5 rad/s` / `1.0 rad/s²`), `--delta` (ângulo de deslocamento prévio bidirecional, padrão `0.10 rad`), `--collision-tol` (padrão `0.005 m`) e `--check-only` (verificação de colisão offline sem visualização).

    :::caution Verifique a amplitude das transições antes da execução no hardware
    `--speed 8` ajusta apenas a velocidade de reprodução da simulação, não a velocidade do robô real. O DM usa movimento ponto a ponto `POS_VEL` durante a coleta, e poses adjacentes podem abranger ângulos grandes — sempre confirme a reprodução da simulação e a distância física livre antes de executar no hardware.
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">4</span>
  <div className="rebot-step-content">
    <h4>Coleta bidirecional de dados do robô real</h4>
    <p className="rebot-step-label">Etapa 1 · Passo 4</p>

    O script seleciona uniformemente até 100 poses, aproxima-se de cada pose por ambas as direções e registra os dados após a estabilização. Escolha o comando correspondente à sua conexão serial ou PCAN:

    <Tabs>
    <TabItem value="serial" label="Serial USB (padrão)" default>

    ```bash
    python Static-Parameter-Identification/src/rebot_arm_collect_data.py --model dm --transport serial --channel /dev/ttyACM0 --baudrate 921600
    ```

    </TabItem>
    <TabItem value="pcan" label="PCAN">

    ```bash
    python Static-Parameter-Identification/src/rebot_arm_collect_data.py --model dm --transport pcan --channel can0
    ```

    </TabItem>
    </Tabs>

    Opções comuns: `--channel`, `--baudrate` (padrão `921600`), `--max-poses` (padrão `100`, `0` para todas as poses), `--plan` e `--out`.

    Os dados coletados são salvos em `Static-Parameter-Identification/results/hardware_dm/dm_joint_angles.csv`.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">5</span>
  <div className="rebot-step-content">
    <h4>Identificação estática da gravidade e sincronização automática</h4>
    <p className="rebot-step-label">Etapa 1 · Passo 5</p>

    Calcule a média dos pares bidirecionais e ajuste os parâmetros de base da gravidade usando o solucionador padrão `robust_wls`. As execuções no robô real (sem `--sim`) **sincronizam automaticamente** os resultados com `Dynamic-Parameter-Identification/result/static_id/id_dm/real/`:

    ```bash
    # Real-robot identification (auto-syncs to the dynamics sub-project)
    python Static-Parameter-Identification/src/identify_static.py --model dm

    # Optional: compare solvers or validate with simulation data (--sim does not trigger sync)
    python Static-Parameter-Identification/src/identify_static.py --model dm --method ols
    python Static-Parameter-Identification/src/identify_static.py --model dm --method huber
    python Static-Parameter-Identification/src/identify_static.py --model dm --sim
    ```

    Principais opções ajustáveis: `--method` (`robust_wls` padrão / `ols` / `huber`), `--k-coulomb` (padrão `300.0`), `--joint-weights` (padrão `"1,1,1,1,1,1"`, por exemplo, `"1,1,1,3,1,1"` para dar ênfase a J4), `--no-offset` / `--no-scale` e `--data-path` / `--results-dir` / `--urdf`.

    Os resultados do robô real são salvos em `Static-Parameter-Identification/results/id_dm/real/dm_static_robust_wls.{npz,png}` e espelhados automaticamente em `Dynamic-Parameter-Identification/result/static_id/id_dm/real/`.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">6</span>
  <div className="rebot-step-content">
    <h4>Verificação rápida da compensação de gravidade puramente estática (opcional)</h4>
    <p className="rebot-step-label">Etapa 1 · Passo 6</p>

    Para testar o modelo estático de gravidade antes de prosseguir para a Etapa 2:

    <Tabs>
    <TabItem value="serial" label="Serial USB (padrão)" default>

    ```bash
    python Static-Parameter-Identification/src/rebot_arm_id_gravity_compensation.py --model dm --transport serial --channel /dev/ttyACM0 --baudrate 921600
    ```

    </TabItem>
    <TabItem value="pcan" label="PCAN">

    ```bash
    python Static-Parameter-Identification/src/rebot_arm_id_gravity_compensation.py --model dm --transport pcan --channel can0
    ```

    </TabItem>
    </Tabs>

    Por padrão, carrega `Static-Parameter-Identification/results/id_dm/real/dm_static_robust_wls.npz`. Opções comuns:

    | Opção | Finalidade |
    | --- | --- |
    | `--method {robust_wls,ols,huber}` | Selecionar o arquivo `.npz` gerado pelo solucionador correspondente do Passo 5 |
    | `--sim` | Carregar os resultados de identificação da simulação (`Static-Parameter-Identification/results/id_dm/sim/`) |
    | `--npz` | Especificar explicitamente o caminho do arquivo `.npz` de identificação |
    | `--config` | Especificar um arquivo YAML de configuração personalizado para o modo de gravidade |
    | `--urdf` | Especificar um caminho personalizado para o URDF do robô |
    | `--no-bias` | Desativar a aplicação do viés de torque estático identificado (ativada por padrão) |

  </div>
</section>
</div>

## Etapa 2: Identificação de parâmetros dinâmicos

Execute os scripts em `Dynamic-Parameter-Identification/src/` a partir da raiz do repositório para gerar trajetórias de excitação multissegmento, coletar dados dinâmicos e carregar automaticamente o modelo de gravidade sincronizado da Etapa 1 para otimização convexa fisicamente consistente sem CAD (SDP / FISTA).

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Gerar trajetórias de excitação suaves multissegmento</h4>
    <p className="rebot-step-label">Etapa 2 · Passo 1</p>

    Gere trajetórias periódicas de excitação de Fourier com continuidade $C^2$ (padrão: 6 segmentos de treinamento + 2 segmentos de validação a 50 Hz, com início e retorno suaves à posição inicial por interpolação quíntica), juntamente com dados de referência da simulação MuJoCo em escala 1:1:

    ```bash
    # Headless fast generation
    python Dynamic-Parameter-Identification/src/dynamic_joint_generator.py --model dm --headless

    # With live MuJoCo visualization preview
    python Dynamic-Parameter-Identification/src/dynamic_joint_generator.py --model dm
    ```

    Resultados:
    - Trajetórias para o hardware: `Dynamic-Parameter-Identification/result/generate_traj/dm_{train,val}_traj.{csv,npz}`
    - Dados de referência da simulação: `Dynamic-Parameter-Identification/result/sim_dm/dm_{train,val}_sim_records.{csv,npz}`

    :::tip Ajuste das trajetórias de excitação para colisões, amplitude ou velocidade
    - **Elos muito próximos da mesa ou risco de autocolisão**: Aumente `--min-z` (padrão `0.12 m`) e `--table-z` (padrão `0.04 m`), restrinja `--qmin` / `--qmax` ou `--collision-dist` (padrão `0.005 m`), ou experimente outra semente aleatória `--seed`.
    - **Amplitude de movimento ou tensão dos cabos excessiva**: Reduza `--amp-scale` (padrão `1.0`, por exemplo, `0.7 ~ 0.8`), diminua `--max-z` (padrão `0.5 m`) ou aumente `--joint-margin` (padrão `0.06 rad`).
    - **Movimento muito rápido ou transições muito bruscas**: Reduza `--max-vel` (padrão `2.5 rad/s`) e `--max-acc` (padrão `8.0 rad/s²`) e aumente `--period` (padrão `8.0 s`), `--transition-duration` (padrão `2.5 s`) ou `--home-transition` (padrão `4.0 s`).
    - **Visualização antes da execução no hardware**: Após ajustar os parâmetros, omita `--headless` para inspecionar a trajetória completa no MuJoCo antes da coleta no hardware.
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>Coleta de trajetórias dinâmicas do robô real</h4>
    <p className="rebot-step-label">Etapa 2 · Passo 2</p>

    O DM transmite trajetórias no modo `POS_VEL`. Execute primeiro com `--dry-run` para verificar a continuidade e com `--speed 0.5` para um teste lento antes de coletar os conjuntos de treinamento e validação a `1.0x`:

    <Tabs>
    <TabItem value="serial" label="Serial USB (padrão)" default>

    ```bash
    # 1. Offline trajectory continuity check
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split train --dry-run

    # 2. Safe dry run at 0.5x speed (optional)
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split train --transport serial --channel /dev/ttyACM0 --speed 0.5

    # 3. Full-speed (1.0x) training and validation collection over serial
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split train --transport serial --channel /dev/ttyACM0 --speed 1.0
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split val --transport serial --channel /dev/ttyACM0 --speed 1.0
    ```

    </TabItem>
    <TabItem value="pcan" label="PCAN">

    ```bash
    # 1. Offline trajectory continuity check
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split train --dry-run

    # 2. Safe dry run at 0.5x speed (optional)
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split train --transport pcan --channel can0 --speed 0.5

    # 3. Full-speed (1.0x) training and validation collection over PCAN
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split train --transport pcan --channel can0 --speed 1.0
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split val --transport pcan --channel can0 --speed 1.0
    ```

    </TabItem>
    </Tabs>

    Principais opções ajustáveis: `--split` (`train` padrão / `val`), `--speed` (padrão `1.0`; use `0.5` para testes), `--no-return-home` e `--dry-run`.

    Resultados: `Dynamic-Parameter-Identification/result/hardware_dm/dm_{train,val}_real_records.csv`.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>Identificação dinâmica fisicamente consistente em duas etapas</h4>
    <p className="rebot-step-label">Etapa 2 · Passo 3</p>

    Em `--mode real`, o script **carrega automaticamente** o arquivo sincronizado `Dynamic-Parameter-Identification/result/static_id/id_dm/real/dm_static_robust_wls.npz` (substitua-o com `--static-params` se necessário), fixa a gravidade estática e identifica a inércia, os termos de Coriolis e o atrito não negativo:

    ```bash
    # 1. Simulation benchmark verification (validates regressor accuracy, RMSE ~ 1e-5 Nm)
    python -u Dynamic-Parameter-Identification/src/identify_dynamics.py --model dm --mode sim --no-plot

    # 2. Real-robot two-stage SDP identification
    python -u Dynamic-Parameter-Identification/src/identify_dynamics.py --model dm --mode real --vel-mode diff --trim-edges 80 --filter-cutoff 2.5
    ```

    Principais opções ajustáveis: `--method` (`wls` padrão / `ols`), `--vel-mode` (`diff` padrão para dados reais / `raw` padrão para simulação / `fourier`), `--filter-cutoff` / `--filter-order` (ordem padrão `4`), `--trim-edges`, `--coulomb-v0` (padrão `0.05 rad/s`), `--ensure-spd` / `--no-ensure-spd` (ativado por padrão no modo `real`), `--include-friction` / `--no-friction` / `--allow-neg-friction`, `--include-bias`, `--check-only`, `--no-plot` e `--output-dir`.

    Arquivos de saída em `Dynamic-Parameter-Identification/result/ident_dm_<mode>/`:
    - `dm_<mode>_identified_params.npz`: Conjunto completo de parâmetros de duas etapas (gravidade estática incorporada + inércia/atrito dinâmicos)
    - `dm_<mode>_identified_params.csv`: Tabela detalhada de parâmetros
    - `dm_<mode>_report.json`: Adequação da excitação dos dados, verificação da definição positiva da matriz de massa `M(q)` e relatório de precisão de treinamento/validação
    - `dm_<mode>_val_torque_fit.png`: Gráficos de torque medido versus previsto para as 6 juntas no conjunto de validação

  </div>
</section>
</div>

## Verificação no robô real, controle e exportação de URDF

### 1. Compensação de gravidade em duas etapas / teste de arraste com força zero

Este teste carrega `Dynamic-Parameter-Identification/result/ident_dm_real/dm_real_identified_params.npz` por padrão, usando os parâmetros de gravidade estática incorporados e a compensação dinâmica opcional de atrito de Coulomb (`--fc-scale`), com aumento gradual do torque na inicialização, ajuste de escala da gravidade e amortecimento por software.

:::warning Configuração de gravidade e saída segura
Verifique se todas as juntas em `Dynamic-Parameter-Identification/config/rebotDM_gravity.yaml` estão configuradas no modo `MIT` com `kp: 0.0` e `kd: 0.0`. O programa reduz os torques gradualmente ao sair — **sempre apoie o braço firmemente antes de pressionar `Ctrl+C`**.
:::

<Tabs>
<TabItem value="serial" label="Serial USB (padrão)" default>

```bash
# 1. Offline compensation torque check
python Dynamic-Parameter-Identification/src/gravity_compensation_test.py --model dm --dry-run

# 2. Real-robot pure gravity hover test
python Dynamic-Parameter-Identification/src/gravity_compensation_test.py --model dm --transport serial --channel /dev/ttyACM0

# 3. Add 30% Coulomb friction compensation (DM has higher friction; start around 0.3)
python Dynamic-Parameter-Identification/src/gravity_compensation_test.py --model dm --transport serial --channel /dev/ttyACM0 --fc-scale 0.3
```

</TabItem>
<TabItem value="pcan" label="PCAN">

```bash
# 1. Offline compensation torque check
python Dynamic-Parameter-Identification/src/gravity_compensation_test.py --model dm --dry-run

# 2. Real-robot pure gravity hover test
python Dynamic-Parameter-Identification/src/gravity_compensation_test.py --model dm --transport pcan --channel can0

# 3. Add 30% Coulomb friction compensation
python Dynamic-Parameter-Identification/src/gravity_compensation_test.py --model dm --transport pcan --channel can0 --fc-scale 0.3
```

</TabItem>
</Tabs>

| Opção | Padrão e finalidade |
| --- | --- |
| `--scale` | Fator de escala da compensação de gravidade (padrão `1.0`; experimente `0.92 ~ 0.98` se o braço se deslocar para cima) |
| `--fc-scale` | Proporção de compensação do atrito de Coulomb (padrão `0.0`, desativada; experimente `0.3 ~ 0.5` no DM) |
| `--fc-v0` | Limiar de velocidade para suavização do atrito de Coulomb (padrão `0.10 rad/s`) |
| `--soft-kd` | Coeficiente de amortecimento por software (padrão `0.0 Nm·s/rad`) |
| `--ramp-time` | Duração do aumento gradual do torque na inicialização (padrão `1.0 s`) |
| `--no-bias` | Força a desativação do viés de torque (por padrão, segue o `.npz`) |
| `--dry-run` | Verificação de torque offline sem hardware |

### 2. Controle interativo geodésico e antecipativo MoveL a 100 Hz

Usando a matriz de massa definida positiva identificada `M_id(q)`, o controlador oferece suporte ao planejamento geodésico riemanniano (minimizando a energia cinética do percurso e evitando singularidades) e ao movimento linear cartesiano (MoveL, perfil de velocidade trapezoidal $C^2$ + cinemática inversa amortecida com inicialização a partir da solução anterior e linearidade `< 0.1 mm`).

:::warning Verifique os ganhos de trajetória em malha fechada
Antes de executar, confirme se todas as juntas em `Dynamic-Parameter-Identification/config/rebotDM_traj.yaml` têm ganhos `MIT` `kp` / `kd` adequados e diferentes de zero. Não carregue acidentalmente `rebotDM_gravity.yaml` (`kp=0.0, kd=0.0`), pois isso resultaria em operação puramente em malha aberta.
:::

Comandos de inicialização:

<Tabs>
<TabItem value="serial" label="Serial USB (padrão)" default>

```bash
# DM real-robot 100 Hz interactive control
python Dynamic-Parameter-Identification/src/interactive_geodesic_control.py --model dm --transport serial --channel /dev/ttyACM0

# Offline interactive simulation (opens MuJoCo 3D preview by default; pass --no-viewer to disable)
python Dynamic-Parameter-Identification/src/interactive_geodesic_control.py --model dm --dry-run
```

</TabItem>
<TabItem value="pcan" label="PCAN">

```bash
# DM real-robot 100 Hz interactive control
python Dynamic-Parameter-Identification/src/interactive_geodesic_control.py --model dm --transport pcan --channel can0

# Offline interactive simulation
python Dynamic-Parameter-Identification/src/interactive_geodesic_control.py --model dm --dry-run
```

</TabItem>
</Tabs>

Opções comuns de inicialização: `--duration` (padrão `3.0 s`), `--dt` (padrão `0.01 s`, ou seja, `100 Hz`), `--knots` (nós internos da geodésica, padrão `10`), `--no-ff` (inicia com o controle antecipativo dinâmico desativado, apenas PD) e `--dry-run` / `--no-viewer`.

#### Comandos interativos do terminal

| Comando | Descrição | Unidades |
| --- | --- | --- |
| `q1,q2,q3,q4,q5,q6 [duration]` | Movimento geodésico no espaço das juntas (evita singularidades) | rad, s |
| `xyz x,y,z [duration]` | Movimento geodésico da posição do efetuador final (orientação livre) | m, s |
| `pose x,y,z,r,p,y [duration]` | Movimento geodésico da pose 6D do efetuador final | m + rad, s |
| `movel x,y,z [duration]` | Translação estritamente linear (preserva a orientação atual) | m, s |
| `movel x,y,z,r,p,y [duration]` | Translação estritamente linear + interpolação de orientação SLERP | m + rad, s |
| `home` ou `0` | Retorno suave à posição inicial | — |
| `pos` | Exibe os ângulos atuais das juntas, a pose do efetuador final e o menor valor singular | — |
| `ff on` / `ff off` | Ativa ou desativa o controle antecipativo dinâmico durante a execução (para comparação A/B do rastreamento) | — |
| `q` | Sair | — |

#### Sequência de teste do robô real DM

Observe que `joint2` / `joint3` no DM usam limites negativos `[-3.8, 0]`:

```text
# 1. Gentle lift test
0.0,-0.5,-0.5,0.0,0.0,0.0 3.0

# 2. Mid-range deflection test
0.3,-1.0,-1.0,0.3,-0.2,0.2 3.0

# 3. Linear translation (check current coordinates with pos first, then adjust nearby)
pos
movel 0.25,0.10,0.30 3.0

# 4. Smooth return to home
home
```

#### Planejador geodésico offline independente

```bash
python Dynamic-Parameter-Identification/src/geodesic_planner.py --model dm --target "0.5,-1.0,-1.0,0.3,-0.3,0.5" --duration 3.0
```

### 3. Exportar URDF fisicamente realizável

Após a identificação, exporte os parâmetros identificados de gravidade, inércia e atrito para um URDF fisicamente realizável, para uso posterior em simulação, planejamento ou controle:

```bash
# Reads Dynamic-Parameter-Identification/result/ident_dm_real/dm_real_identified_params.npz by default
python Dynamic-Parameter-Identification/src/export_identified_urdf.py --model dm
```

O script preserva a árvore cinemática original, os caminhos das malhas, a geometria visual e de colisão e os limites das juntas; calcula inércias fisicamente realizáveis dos elos no cone de pseudoinércia definida positiva (ancorando as direções não observáveis do espaço nulo ao URDF original); grava o atrito viscoso `fv` e o atrito de Coulomb `fc` em `<dynamics damping="..." friction="..."/>`; e recarrega automaticamente o URDF exportado no Pinocchio para verificar a gravidade, o torque dinâmico e a definição positiva da matriz de massa.

| Opção | Descrição |
| --- | --- |
| `--params` | Caminho personalizado do arquivo `.npz` de entrada com os parâmetros identificados |
| `--out` | Caminho personalizado do arquivo `.urdf` de saída |
| `--no-friction-tag` | Mantém as tags `<dynamics>` originais das juntas sem gravar o atrito identificado |

Caminho de saída padrão: `Dynamic-Parameter-Identification/reBot-B601_DM_fixend/urdf/reBot-DevArm_identified.urdf`.

## Referência dos arquivos de saída

| Caminho | Etapa | Descrição |
| --- | --- | --- |
| `Static-Parameter-Identification/results/sim_dm/dm_static_records.{csv,npz}` | Etapa 1 | Registros de amostragem estática do MuJoCo |
| `Static-Parameter-Identification/results/hardware_dm/dm_hw_static_plan.csv` | Etapa 1 | Plano ordenado de poses estáticas para o hardware |
| `Static-Parameter-Identification/results/hardware_dm/dm_hw_static_report.txt` | Etapa 1 | Relatório de verificação de segurança das poses estáticas |
| `Static-Parameter-Identification/results/hardware_dm/dm_joint_angles.csv` | Etapa 1 | Dados estáticos bidirecionais do robô real |
| `Static-Parameter-Identification/results/id_dm/real/dm_static_robust_wls.{npz,png}` | Etapa 1 | Resultados de gravidade estática (sincronizados automaticamente com `Dynamic-Parameter-Identification/result/static_id/id_dm/real/`) |
| `Dynamic-Parameter-Identification/result/generate_traj/dm_{train,val}_traj.{csv,npz}` | Etapa 2 | Trajetórias de excitação geradas para treinamento/validação |
| `Dynamic-Parameter-Identification/result/sim_dm/dm_{train,val}_sim_records.{csv,npz}` | Etapa 2 | Referências de simulação dinâmica do MuJoCo |
| `Dynamic-Parameter-Identification/result/hardware_dm/dm_{train,val}_real_records.csv` | Etapa 2 | Registros dinâmicos de treinamento/validação do robô real |
| `Dynamic-Parameter-Identification/result/ident_dm_real/dm_real_identified_params.{npz,csv}` | Etapa 2 | Conjunto e tabela de parâmetros identificados em duas etapas |
| `Dynamic-Parameter-Identification/result/ident_dm_real/dm_real_report.json` | Etapa 2 | Relatório de precisão da identificação e verificação de definição positiva simétrica (SPD) |
| `Dynamic-Parameter-Identification/result/ident_dm_real/dm_real_val_torque_fit.png` | Etapa 2 | Gráfico de torque medido versus previsto no conjunto de validação |
| `Dynamic-Parameter-Identification/reBot-B601_DM_fixend/urdf/reBot-DevArm_identified.urdf` | Etapa 2 | URDF fisicamente realizável exportado |

## Solução de problemas

### 1. Falha de comunicação com o DM
Confirme `--model dm` e ajuste `--transport` de acordo com a conexão do hardware. Para conexão serial, verifique o caminho do dispositivo (por exemplo, `/dev/ttyACM0`), as permissões da porta (grupo `dialout` ou `sudo chmod 666 /dev/ttyACM*`) e a taxa de transmissão `921600`; para PCAN, verifique a configuração do driver, o nome do canal e a fiação CAN.

### 2. Sinal incorreto da junta ou limite acionado
As juntas `joint2` e `joint3` do DM operam em `[-3.8, 0]`, enquanto as do RS operam em `[0, 3.14]`. Nunca reutilize alvos de teste positivos do RS no DM.

### 3. Arquivo de configuração incompatível ou oscilação
- `Dynamic-Parameter-Identification/config/rebotDM_gravity.yaml` destina-se exclusivamente à compensação da gravidade (`kp=0.0, kd=0.0`).
- `Dynamic-Parameter-Identification/config/rebotDM_traj.yaml` destina-se ao acompanhamento de trajetória com `kp` / `kd` diferentes de zero. As juntas do punho `J4~J6` têm inércia muito baixa — mantenha `kd` baixo para evitar a amplificação do ruído de velocidade do encoder.

### 4. Trepidação por aderência e deslizamento em velocidades muito baixas
Redutores planetários podem apresentar movimento intermitente por aderência e deslizamento em velocidades extremamente baixas (por exemplo, `40 cm` em `10 s`). Mantenha a duração dos movimentos MIT em torno de `2.5 ~ 5.0 s`.

### 5. Comando rejeitado pelo intertravamento de segurança
`interactive_geodesic_control.py` rejeita automaticamente comandos se `|qd|max > 3.5 rad/s`, se o erro de linearidade de `MoveL` for `> 15 mm` ou se o valor singular mínimo for `< 0.01`. Reduza a distância do passo, aumente a duração ou ajuste a pose de destino e tente novamente.
