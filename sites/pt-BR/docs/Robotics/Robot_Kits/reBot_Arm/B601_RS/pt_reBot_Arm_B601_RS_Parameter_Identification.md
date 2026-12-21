---
description: Identificação completa de parâmetros estáticos e dinâmicos em duas etapas, compensação de gravidade no robô real, controle antecipativo de trajetórias geodésicas e MoveL a 100 Hz e exportação de URDF fisicamente realizável para o reBot Arm B601-RS usando MuJoCo, Pinocchio e MotorBridge.
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp
title: Identificação de parâmetros e controle dinâmico do reBot-RS
keywords:
  - reBot Arm
  - B601-RS
  - Identificação de parâmetros
  - Identificação de parâmetros estáticos
  - Identificação de parâmetros dinâmicos
  - Compensação de gravidade
  - Planejamento geodésico
  - Exportação de URDF
  - MuJoCo
  - Pinocchio
slug: /rebot_arm_b601_rs_parameter_identification
sku: 100019336
last_update:
  date: 2026-12-20
translation:
  skip: [zh-CN]
createdAt: '2026-12-12'
url: https://wiki.seeedstudio.com/pt-br/rebot_arm_b601_rs_parameter_identification/
updatedAt: '2026-12-20'
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import '/src/css/rebot-wiki-style.css';

<div align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp" alt="reBot Arm B601-RS" />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-B601-RS-Disassembly-Kit-Version-with-Power-Supply-Bundle.html" target="_blank" rel="noopener noreferrer">
    <span>Adquira agora</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

Este tutorial apresenta o fluxo de trabalho completo de engenharia para o **reBot Arm B601-RS** usando o repositório `Parameter-Identification` — desde a **identificação de parâmetros estáticos de gravidade** e a **identificação de parâmetros dinâmicos fisicamente consistentes em duas etapas, sem CAD** até a **compensação de gravidade no robô real**, o **controle antecipativo de trajetórias geodésicas / lineares MoveL a 100 Hz** e a **exportação de URDF fisicamente realizável**.

<GitHubStarButton
  owner="hopcan"
  repo="Parameter-Identification"
  ariaLabel="Star Parameter-Identification on GitHub"
/>

Todos os comandos deste guia passam explicitamente `--model rs` e são executados a partir do **diretório raiz do repositório** (o diretório pai de `Static-Parameter-Identification/` e `Dynamic-Parameter-Identification/`).

## Ambiente de operação e segurança do espaço de trabalho

:::danger Mantenha um hemisfério de 55 cm de raio completamente livre — nunca coloque seu computador dentro dele
Durante a identificação de parâmetros e a coleta de trajetórias de excitação, o braço robótico **se movimenta continuamente por uma ampla área de trabalho**. Antes de ligar o equipamento, certifique-se de que o ambiente físico atenda a estes requisitos:
- **Espaço de trabalho livre (deve corresponder ao alcance de coleta)**: Por padrão, mantenha uma **área hemisférica completamente desobstruída de 55 cm (0,55 m) de raio**, centrada na base do robô (correspondente ao padrão `--max-reach 0.55`), com a base firmemente aparafusada ou presa à bancada. Se você alterar os limites de amostragem ou trajetória por meio de opções da CLI (como `--max-reach`, `--max-z` ou `--qmin` / `--qmax`), **ajuste a área física de segurança para que corresponda ou exceda o alcance de coleta efetivamente configurado**.
- **Mantenha computadores fora da zona**: **Nunca coloque seu notebook, monitor, fonte de alimentação ou outro equipamento frágil dentro do hemisfério de 55 cm (ou do alcance de coleta personalizado).** Durante o movimento contínuo, o braço pode ser desativado e cair inesperadamente devido à **proteção térmica do motor, falhas de comunicação ou outras anomalias**, podendo esmagar e danificar computadores próximos ou causar ferimentos.
- **Posição segura do operador**: Coloque o computador host fora da zona de segurança, organize os cabos sem deixá-los tensionados e mantenha um operador pronto para desligar a alimentação imediatamente, se necessário.
:::

:::warning Substitua o URDF se algum componente estrutural for modificado
Os modelos URDF e MuJoCo incluídos no repositório correspondem ao **braço robótico oficial, sem modificações**. Se você **substituiu ou adicionou algum componente estrutural (como instalar uma câmera ou substituir a garra)**, deverá substituir o URDF (e o modelo `.xml` correspondente do MuJoCo) em ambos os subprojetos para que correspondam ao robô real antes de executar a identificação (ou passar `--urdf` onde houver suporte):
- `Static-Parameter-Identification/reBot-B601-RS_fixend/urdf/ReBot_Arm_RS_sim.urdf`
- `Dynamic-Parameter-Identification/reBot-B601-RS_fixend/urdf/ReBot_Arm_RS_sim.urdf`

Usar um URDF incompatível introduzirá erros de cinemática, verificação de colisão e regressor, resultando em uma identificação imprecisa dos parâmetros.
:::

<div style={{margin: '1.25rem auto 1.5rem', maxWidth: '820px', textAlign: 'center'}}>
  <svg
    viewBox="0 0 820 340"
    role="img"
    aria-label="reBot Arm parameter identification workspace safety diagram showing a 55 cm radius clear hemisphere and safe computer placement outside the zone"
    style={{width: '100%', height: 'auto', borderRadius: '10px', border: '1px solid var(--ifm-color-emphasis-300)', background: 'var(--ifm-background-surface-color, #ffffff)'}}
  >
    <defs>
      <radialGradient id="rsDangerDomeEn" cx="50%" cy="100%" r="100%">
        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#ef4444" stopOpacity="0.06" />
      </radialGradient>
      <radialGradient id="rsDangerCircleEn" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.20" />
        <stop offset="100%" stopColor="#ef4444" stopOpacity="0.06" />
      </radialGradient>
      <marker id="rsArrowRedEn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626" />
      </marker>
    </defs>

    {/* Vista lateral à esquerda */}
    <text x="230" y="28" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">Vista lateral (hemisfério de segurança de 55 cm)</text>

    {/* Hemisfério de perigo */}
    <path d="M 55 255 A 145 145 0 0 1 345 255 Z" fill="url(#rsDangerDomeEn)" stroke="#dc2626" strokeWidth="2" strokeDasharray="6 4" />

    {/* Linha da bancada */}
    <line x1="25" y1="255" x2="495" y2="255" stroke="var(--ifm-color-emphasis-500, #64748b)" strokeWidth="2.5" />
    <text x="58" y="274" fontSize="11" fill="var(--ifm-color-emphasis-600, #64748b)">Bancada fixa</text>

    {/* Esboço do braço robótico */}
    <rect x="178" y="239" width="44" height="16" rx="3" fill="#334155" />
    <circle cx="200" cy="233" r="8" fill="#0f766e" />
    <line x1="200" y1="233" x2="165" y2="170" stroke="#0f766e" strokeWidth="7" strokeLinecap="round" />
    <circle cx="165" cy="170" r="6" fill="#0d9488" />
    <line x1="165" y1="170" x2="232" y2="142" stroke="#0d9488" strokeWidth="6" strokeLinecap="round" />
    <circle cx="232" cy="142" r="5" fill="#14b8a6" />
    <line x1="232" y1="142" x2="252" y2="155" stroke="#14b8a6" strokeWidth="4" strokeLinecap="round" />

    {/* Risco de movimento e queda */}
    <path d="M 135 162 Q 200 108 265 162" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="4 3" />
    <text x="200" y="95" textAnchor="middle" fontSize="11" fontWeight="600" fill="#dc2626">Zona de risco de movimento e queda repentina</text>
    <text x="200" y="111" textAnchor="middle" fontSize="10.5" fill="#dc2626">Sem notebooks, monitores ou obstáculos</text>

    {/* Indicação do raio */}
    <line x1="200" y1="255" x2="303" y2="153" stroke="#dc2626" strokeWidth="1.8" markerEnd="url(#rsArrowRedEn)" />
    <rect x="242" y="191" width="76" height="20" rx="4" fill="var(--ifm-background-surface-color, #ffffff)" opacity="0.9" />
    <text x="280" y="205" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#dc2626">R = 55 cm</text>

    {/* Zona segura e notebook */}
    <rect x="368" y="182" width="118" height="72" rx="6" fill="#10b981" fillOpacity="0.10" stroke="#16a34a" strokeWidth="1.5" strokeDasharray="5 3" />
    <rect x="394" y="205" width="54" height="34" rx="3" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
    <rect x="399" y="210" width="44" height="24" rx="1.5" fill="#38bdf8" fillOpacity="0.75" />
    <rect x="386" y="241" width="70" height="6" rx="2" fill="#475569" />
    <text x="427" y="174" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#15803d">Zona segura (&gt; 55 cm)</text>
    <text x="427" y="274" textAnchor="middle" fontSize="11" fill="#15803d">Coloque o PC fora da zona</text>

    {/* Cabo */}
    <path d="M 222 250 Q 305 268 386 245" fill="none" stroke="#64748b" strokeWidth="1.6" strokeDasharray="3 3" />

    {/* Divisória */}
    <line x1="515" y1="25" x2="515" y2="315" stroke="var(--ifm-color-emphasis-300, #cbd5e1)" strokeWidth="1.2" strokeDasharray="4 4" />

    {/* Vista superior à direita */}
    <text x="668" y="28" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">Vista superior (área livre na bancada)</text>
    <circle cx="650" cy="170" r="95" fill="url(#rsDangerCircleEn)" stroke="#dc2626" strokeWidth="2" strokeDasharray="6 4" />
    <circle cx="650" cy="170" r="15" fill="#334155" />
    <text x="650" y="173.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff">Base</text>
    <line x1="650" y1="170" x2="742" y2="170" stroke="#dc2626" strokeWidth="1.8" markerEnd="url(#rsArrowRedEn)" />
    <text x="698" y="162" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">55 cm</text>
    <text x="650" y="116" textAnchor="middle" fontSize="11" fontWeight="600" fill="#dc2626">Mantenha livre</text>

    {/* PC em segurança na vista superior */}
    <rect x="756" y="146" width="48" height="48" rx="5" fill="#10b981" fillOpacity="0.14" stroke="#16a34a" strokeWidth="1.5" />
    <text x="780" y="168" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#15803d">PC</text>
    <text x="780" y="183" textAnchor="middle" fontSize="9.5" fill="#15803d">Zona segura</text>

    {/* Legenda do rodapé */}
    <text x="410" y="324" textAnchor="middle" fontSize="11.5" fill="var(--ifm-color-emphasis-700, #475569)">
      Mantenha o hemisfério de 55 cm de raio completamente livre de notebooks, monitores e obstáculos durante a identificação.
    </text>
  </svg>
</div>

## Arquitetura de identificação em duas etapas

O repositório reúne os dois subprojetos em uma única raiz (`Static-Parameter-Identification/` e `Dynamic-Parameter-Identification/`), organizados em duas etapas progressivas:

- **Etapa 1 (identificação estática de gravidade)**: Amostragem de poses estáticas no MuJoCo → filtragem de segurança e planejamento de trajetória → inspeção da reprodução em simulação → coleta bidirecional de dados no robô real → identificação dos parâmetros de base estáticos de gravidade (**os resultados do robô real são sincronizados automaticamente com o subprojeto de dinâmica**) → verificação rápida opcional da compensação de gravidade puramente estática.
- **Etapa 2 (identificação dinâmica, controle e exportação de URDF)**: Geração de trajetórias suaves de excitação com múltiplos segmentos → coleta de trajetórias por transmissão contínua no robô real → identificação dinâmica SDP fisicamente consistente em duas etapas, sem CAD (com carregamento automático dos parâmetros de gravidade da Etapa 1) → compensação de gravidade no robô real / teste de arraste com força zero → controle antecipativo interativo de trajetórias geodésicas e lineares MoveL a 100 Hz → exportação de URDF fisicamente realizável com verificação em malha fechada no Pinocchio.

:::note Vantagens da sincronização automática de resultados e da arquitetura em duas etapas
1. **Sincronização automática por gravação dupla, sem cópia manual**: Executar a identificação estática no robô real (`identify_static.py` sem `--sim`) dentro de `Static-Parameter-Identification` grava `rs_static_<method>.npz` e `.png` tanto em `Static-Parameter-Identification/results/id_rs/real/` quanto em `Dynamic-Parameter-Identification/result/static_id/id_rs/real/`. A Etapa 2 com `--mode real` lê diretamente desse diretório.
2. **Cobertura completa do espaço de trabalho sem desvios de extrapolação**: As trajetórias de excitação dinâmica são limitadas por restrições de segurança e torque e raramente abrangem posturas extremas, como dobramento acentuado, alcance elevado ou posições verticais do efetuador final. A amostragem estática bidirecional cobre o espaço de trabalho de forma mais completa e produz um modelo de gravidade preciso em todo o espaço.
3. **Dinâmica desacoplada e definição positiva estrita**: O cálculo da média de pares bidirecionais na Etapa 1 reduz o viés do atrito estático. Fixar o modelo de gravidade estática permite que a Etapa 2 identifique a inércia, os efeitos de Coriolis e centrífugos e o atrito não negativo sob restrições de cone semidefinido positivo em todas as seis matrizes de pseudoinércia 4×4 (sem informações prévias de inércia do CAD), garantindo matematicamente uma matriz de massa `M_id(q)` 100% definida positiva em todas as configurações.
:::

## Preparação do ambiente e do hardware

### Pré-requisitos

Primeiro, conclua o [Guia de início rápido do reBot Arm B601-RS](/pt-br/rebot_b601_rs_getting_started) para verificar a fiação, a alimentação, a comunicação CAN e a calibração do zero das juntas.

| Item | Requisito |
| --- | --- |
| Braço robótico | reBot Arm B601-RS (modelos de motor `rs-06` / `rs-00`) |
| Sistema operacional | Ubuntu 22.04 (ROS 2 Humble) ou Ubuntu 24.04 (ROS 2 Jazzy) |
| Faixa de operação das juntas | `joint2` e `joint3` são positivas, `[0, 3.14]` rad; não confunda com os limites negativos do modelo DM |
| Python | 3.10 ou mais recente (Conda / Miniforge recomendado) |
| Comunicação | Suporta apenas `pcan`, canal padrão `can0` (certifique-se de que os drivers PEAK PCAN e a interface CAN estejam configurados) |
| Arquivos de configuração | Etapa 1: `Static-Parameter-Identification/config/rebotRS*.yaml`; Etapa 2: `Dynamic-Parameter-Identification/config/rebotRS*.yaml` (coleta, compensação de gravidade e controle de trajetória) |

:::warning Verificação de segurança antes da operação
Fixe firmemente a base do robô, desobstrua o espaço de trabalho e mantenha um operador experiente supervisionando o robô durante toda a operação. Verifique se as posições zero, as direções e a ordem das juntas (`joint1` a `joint6`), bem como os modelos dos motores, correspondem à configuração YAML. As verificações de colisão na simulação não substituem a inspeção física e não consideram cabos ou obstáculos não modelados.
:::

### Clone o repositório e instale as dependências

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
| `pinocchio` | `pinocchio` | `4.1.0` | Matrizes regressoras URDF, modelagem da gravidade, planejamento geodésico e verificação de URDF | Obrigatório |
| `motorbridge` | `motorbridge` | `0.5.5` | Comunicação e controle dos motores RS | Apenas para hardware (opcional para simulação) |
| `matplotlib` | `matplotlib` | `3.10.9` | Geração de gráficos de ajuste de torque e curvas de resíduos | Opcional (ignorado automaticamente se ausente) |

Verifique o ambiente após a instalação:

```bash
python -c "import numpy, scipy, mujoco, yaml, pinocchio, matplotlib, motorbridge; print('All dependencies OK')"
```

## Etapa 1: Identificação de parâmetros estáticos

Execute os scripts em `Static-Parameter-Identification/src/` a partir da raiz do repositório para coletar posições e torques das juntas em repouso, identificar parâmetros de base da gravidade e deslocamentos e sincronizar automaticamente os resultados com a Etapa 2.

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Gere poses estáticas no MuJoCo</h4>
    <p className="rebot-step-label">Etapa 1 · Passo 1</p>

    Gere poses estáticas seguras por amostragem por hipercubo latino e registre as posições `q`, velocidades `dq` e torques `tau` das juntas após a estabilização (carrega automaticamente os limites de `Static-Parameter-Identification/config/rebotRS.yaml` para `--model rs`):

    ```bash
    python Static-Parameter-Identification/src/robot_arm_joint_generator.py --model rs --poses 100 --headless
    ```

    | Opção | Padrão e significado |
    | --- | --- |
    | `--poses` | Quantidade desejada de poses seguras (`100` neste exemplo para estimar os parâmetros de base da gravidade com posto completo) |
    | `--qmin`, `--qmax` | Limites inferior e superior de amostragem para as 6 juntas (separados por vírgulas, em rad; por padrão, `[-1.4, 1.4]` para `joint1` e os limites do modelo/motor para as demais) |
    | `--hw-config` | YAML de limites dos motores (carrega automaticamente `config/rebotRS.yaml`; desative com `--no-hw-config`) |
    | `--joint-margin` | Margem de redução dos limites das juntas (padrão `0.06 rad`) |
    | `--min-z`, `--max-z` | Limites de altura do efetuador final (padrão `0.12 m` / `0.65 m`, `<= 0` para ilimitado) |
    | `--max-reach` | Raio máximo de alcance horizontal (padrão `0.55 m`, `<= 0` para ilimitado) |
    | `--collision-dist` | Distância mínima permitida entre elos não adjacentes (padrão `0.01 m`) |
    | `--headless` | Executa em segundo plano sem abrir uma janela do MuJoCo |

    Saídas: `Static-Parameter-Identification/results/sim_rs/rs_static_records.{csv,npz}`.

    :::tip Ajuste das poses de amostragem para colisões ou limites do espaço de trabalho
    - **Efetuador final ou elos muito próximos da mesa**: Aumente `--min-z` (padrão `0.12 m`, por exemplo, `0.15+`) e restrinja `--qmin` / `--qmax` em `joint2` e `joint3`.
    - **Alcance muito amplo ou próximo de obstáculos ao redor**: Reduza `--max-reach` (padrão `0.55 m`), diminua `--max-z` (padrão `0.65 m`) ou restrinja a faixa de rotação horizontal de `joint1`.
    - **Autocolisão ou proximidade dos limites das juntas**: Aumente `--collision-dist` (padrão `0.01 m`) e `--joint-margin` (padrão `0.06 rad`).
    - **Mantenha a consistência dos passos da Etapa 1**: Sempre que alterar `--min-z`, `--max-z` ou `--max-reach`, passe as mesmas restrições para `export_hardware_joints.py` no Passo 2 e verifique novamente na reprodução do Passo 3.
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>Exporte o plano seguro para o hardware</h4>
    <p className="rebot-step-label">Etapa 1 · Passo 2</p>

    Verifique novamente os limites das juntas, o envelope cartesiano e a autocolisão e planeje uma sequência de execução segura:

    ```bash
    python Static-Parameter-Identification/src/export_hardware_joints.py --model rs
    ```

    Principais opções ajustáveis: `--joint-margin` (padrão `0.05 rad`), `--collision-dist` (limite de rejeição por autocolisão, padrão `0.02 m`, por exemplo, aumente para `0.025`), `--min-z` / `--max-z` / `--max-reach`, `--vmax` / `--amax` (padrão `0.5 rad/s` / `1.0 rad/s²`), `--hold` (padrão `2.0 s`), `--sample-dt` (padrão `0.01 s`) e `--max-waypoints` (por padrão, todos).

    Os arquivos são exportados para `Static-Parameter-Identification/results/hardware_rs/`, incluindo `rs_hw_static_plan.csv`, `rs_hw_static_waypoints.csv`, `rs_hw_static_trajectory.csv` e `rs_hw_static_report.txt`. Analise o relatório de segurança antes da reprodução.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>Inspecione o plano na reprodução do MuJoCo</h4>
    <p className="rebot-step-label">Etapa 1 · Passo 3</p>

    Reproduza a sequência de aproximação bidirecional a 8× de velocidade no MuJoCo para inspecionar as transições e os movimentos de deslocamento prévio:

    ```bash
    python Static-Parameter-Identification/src/play_hw_static_plan.py --model rs --speed 8
    ```

    Principais opções ajustáveis: `--speed` (padrão `4.0`), `--hold` (padrão `1.0 s`), `--vmax` / `--amax` (padrão `0.5 rad/s` / `1.0 rad/s²`), `--delta` (ângulo de deslocamento prévio bidirecional, padrão `0.10 rad`), `--collision-tol` (padrão `0.005 m`) e `--check-only` (verificação de colisão offline sem visualização).

    :::caution Verifique a amplitude das transições antes da execução no hardware
    `--speed 8` ajusta apenas a velocidade de reprodução da simulação, não a velocidade do robô real. Poses adjacentes no plano podem abranger ângulos grandes — sempre confirme a reprodução da simulação e o espaço físico livre antes de executar no hardware.
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">4</span>
  <div className="rebot-step-content">
    <h4>Coleta bidirecional de dados no robô real</h4>
    <p className="rebot-step-label">Etapa 1 · Passo 4</p>

    Conecte o braço RS e execute a coleta bidirecional. O script seleciona uniformemente até 100 poses, aproxima-se de cada pose pelas duas direções e registra os dados após a estabilização. O RS suporta apenas PCAN (padrão `can0`) e usa automaticamente interpolação polinomial de quinto grau entre as poses para evitar impactos no modo MIT:

    ```bash
    python Static-Parameter-Identification/src/rebot_arm_collect_data.py --model rs --channel can0
    ```

    Opções comuns: `--channel` (padrão `can0`), `--max-poses` (padrão `100`, `0` para todas as poses), `--vmax` (velocidade máxima de interpolação do RS, padrão `0.4 rad/s`), `--plan` e `--out`.

    Os dados coletados são salvos em `Static-Parameter-Identification/results/hardware_rs/rs_joint_angles.csv`.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">5</span>
  <div className="rebot-step-content">
    <h4>Identificação Estática da Gravidade e Sincronização Automática</h4>
    <p className="rebot-step-label">Etapa 1 · Passo 5</p>

    Calcule a média dos pares bidirecionais e ajuste os parâmetros de base da gravidade usando o solucionador padrão `robust_wls`. As execuções no robô real (sem `--sim`) **sincronizam automaticamente** os resultados com `Dynamic-Parameter-Identification/result/static_id/id_rs/real/`:

    ```bash
    # Real-robot identification (auto-syncs to the dynamics sub-project)
    python Static-Parameter-Identification/src/identify_static.py --model rs

    # Optional: compare solvers or validate with simulation data (--sim does not trigger sync)
    python Static-Parameter-Identification/src/identify_static.py --model rs --method ols
    python Static-Parameter-Identification/src/identify_static.py --model rs --method huber
    python Static-Parameter-Identification/src/identify_static.py --model rs --sim
    ```

    Principais opções ajustáveis: `--method` (`robust_wls` padrão / `ols` / `huber`), `--k-coulomb` (padrão `300.0`), `--joint-weights` (padrão `"1,1,1,1,1,1"`, por exemplo, `"1,1,1,3,1,1"` para dar mais peso à J4), `--no-offset` / `--no-scale` e `--data-path` / `--results-dir` / `--urdf`.

    Os resultados do robô real são salvos em `Static-Parameter-Identification/results/id_rs/real/rs_static_robust_wls.{npz,png}` e espelhados automaticamente em `Dynamic-Parameter-Identification/result/static_id/id_rs/real/`.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">6</span>
  <div className="rebot-step-content">
    <h4>Verificação Rápida da Compensação de Gravidade Puramente Estática (Opcional)</h4>
    <p className="rebot-step-label">Etapa 1 · Passo 6</p>

    Para testar o modelo de gravidade estática antes de prosseguir para a Etapa 2:

    ```bash
    python Static-Parameter-Identification/src/rebot_arm_id_gravity_compensation.py --model rs --channel can0
    ```

    Carrega `Static-Parameter-Identification/results/id_rs/real/rs_static_robust_wls.npz` por padrão. Opções opcionais comuns:

    | Opção | Finalidade |
    | --- | --- |
    | `--method {robust_wls,ols,huber}` | Seleciona o arquivo `.npz` gerado pelo solucionador correspondente do Passo 5 |
    | `--sim` | Carrega os resultados de identificação da simulação (`Static-Parameter-Identification/results/id_rs/sim/`) |
    | `--npz` | Especifica explicitamente o caminho do arquivo `.npz` de identificação |
    | `--config` | Especifica um arquivo de configuração YAML personalizado para o modo de gravidade |
    | `--urdf` | Especifica um caminho personalizado para o URDF do robô |
    | `--no-bias` | Desativa a aplicação do viés de torque estático identificado (ativada por padrão) |

  </div>
</section>
</div>

## Etapa 2: Identificação de Parâmetros Dinâmicos

Execute os scripts em `Dynamic-Parameter-Identification/src/` a partir da raiz do repositório para gerar trajetórias de excitação com múltiplos segmentos, coletar dados dinâmicos e carregar automaticamente o modelo de gravidade sincronizado da Etapa 1 para otimização convexa fisicamente consistente sem CAD (SDP / FISTA).

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Gerar Trajetórias Suaves de Excitação com Múltiplos Segmentos</h4>
    <p className="rebot-step-label">Etapa 2 · Passo 1</p>

    Gere trajetórias periódicas de excitação de Fourier com continuidade $C^2$ (padrão: 6 segmentos de treinamento + 2 segmentos de validação a 50 Hz, com partida e retorno suaves de quinta ordem a partir da posição inicial), juntamente com dados de referência da simulação MuJoCo em escala 1:1:

    ```bash
    # Headless fast generation
    python Dynamic-Parameter-Identification/src/dynamic_joint_generator.py --model rs --headless

    # With live MuJoCo visualization preview
    python Dynamic-Parameter-Identification/src/dynamic_joint_generator.py --model rs
    ```

    Resultados:
    - Trajetórias para o hardware: `Dynamic-Parameter-Identification/result/generate_traj/rs_{train,val}_traj.{csv,npz}`
    - Dados de referência da simulação: `Dynamic-Parameter-Identification/result/sim_rs/rs_{train,val}_sim_records.{csv,npz}`

    :::tip Ajuste das Trajetórias de Excitação para Colisões, Amplitude ou Velocidade
    - **Elos muito próximos da mesa ou risco de autocolisão**: Aumente `--min-z` (padrão `0.12 m`) e `--table-z` (padrão `0.04 m`), torne `--qmin` / `--qmax` ou `--collision-dist` (padrão `0.005 m`) mais restritivos, ou tente outra semente aleatória `--seed`.
    - **Amplitude de movimento ou tensão dos cabos excessiva**: Reduza `--amp-scale` (padrão `1.0`, por exemplo, `0.7 ~ 0.8`), diminua `--max-z` (padrão `0.5 m`) ou aumente `--joint-margin` (padrão `0.06 rad`).
    - **Movimento rápido demais ou transições muito bruscas**: Reduza `--max-vel` (padrão `2.5 rad/s`) e `--max-acc` (padrão `8.0 rad/s²`) e aumente `--period` (padrão `8.0 s`), `--transition-duration` (padrão `2.5 s`) ou `--home-transition` (padrão `4.0 s`).
    - **Visualização antes da execução no hardware**: Após ajustar os parâmetros, omita `--headless` para inspecionar a trajetória completa no MuJoCo antes da coleta no hardware.
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>Coleta de Trajetórias Dinâmicas no Robô Real</h4>
    <p className="rebot-step-label">Etapa 2 · Passo 2</p>

    O RS transmite trajetórias via PCAN (`can0`) no modo `MIT`, com suavização automática de quinta ordem em grandes saltos. Nas primeiras execuções, siga a progressão: `--dry-run` → `--speed 0.5` → `--speed 1.0`:

    ```bash
    # 1. Offline trajectory continuity check
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model rs --split train --dry-run

    # 2. Safe dry run at 0.5x speed
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model rs --split train --channel can0 --speed 0.5

    # 3. Full-speed (1.0x) training and validation collection
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model rs --split train --channel can0 --speed 1.0
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model rs --split val --channel can0 --speed 1.0
    ```

    Principais opções ajustáveis: `--split` (`train` padrão / `val`), `--speed` (padrão `1.0`; use `0.5` para execuções de teste), `--send-vel-ff` (envia a velocidade desejada como comando antecipativo no modo MIT do RS, desativado por padrão), `--no-return-home` e `--dry-run`.

    Resultados: `Dynamic-Parameter-Identification/result/hardware_rs/rs_{train,val}_real_records.csv`.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>Identificação Dinâmica Fisicamente Consistente em Duas Etapas</h4>
    <p className="rebot-step-label">Etapa 2 · Passo 3</p>

    Em `--mode real`, o script **carrega automaticamente** o arquivo sincronizado `Dynamic-Parameter-Identification/result/static_id/id_rs/real/rs_static_robust_wls.npz` (substitua-o com `--static-params` se necessário), fixa a gravidade estática e identifica a inércia, os termos de Coriolis e o atrito não negativo:

    ```bash
    # 1. Simulation benchmark verification (validates regressor accuracy, RMSE ~ 1e-5 Nm)
    python -u Dynamic-Parameter-Identification/src/identify_dynamics.py --model rs --mode sim --no-plot

    # 2. Real-robot two-stage SDP identification
    python -u Dynamic-Parameter-Identification/src/identify_dynamics.py --model rs --mode real --vel-mode diff --trim-edges 100 --filter-cutoff 2.5
    ```

    Principais opções ajustáveis: `--method` (`wls` padrão / `ols`), `--vel-mode` (`diff` padrão para robô real / `raw` padrão para simulação / `fourier`), `--filter-cutoff` / `--filter-order` (ordem padrão `4`), `--trim-edges`, `--coulomb-v0` (padrão `0.05 rad/s`), `--ensure-spd` / `--no-ensure-spd` (ativado por padrão no modo `real`), `--include-friction` / `--no-friction` / `--allow-neg-friction`, `--include-bias`, `--check-only`, `--no-plot` e `--output-dir`.

    Resultados em `Dynamic-Parameter-Identification/result/ident_rs_<mode>/`:
    - `rs_<mode>_identified_params.npz`: Conjunto completo de parâmetros das duas etapas (gravidade estática incorporada + inércia/atrito dinâmicos)
    - `rs_<mode>_identified_params.csv`: Tabela detalhada de parâmetros
    - `rs_<mode>_report.json`: Adequação da excitação dos dados, verificação da definição positiva da matriz de massa `M(q)` e relatório de precisão de treinamento/validação
    - `rs_<mode>_val_torque_fit.png`: Gráficos de torque medido versus previsto para as 6 juntas no conjunto de validação

  </div>
</section>
</div>

## Verificação e Controle do Robô Real e Exportação de URDF

### 1. Compensação de Gravidade em Duas Etapas / Teste de Arraste com Força Zero

Este teste carrega `Dynamic-Parameter-Identification/result/ident_rs_real/rs_real_identified_params.npz` por padrão, usando os parâmetros de gravidade estática incorporados com aumento gradual do torque na partida, ajuste de escala da gravidade, amortecimento por software e compensação opcional do atrito de Coulomb.

:::warning Configuração de Gravidade e Saída Segura
Verifique se todas as juntas em `Dynamic-Parameter-Identification/config/rebotRS_gravity.yaml` estão configuradas no modo `MIT` (validado na inicialização; o RS vem com uma configuração `MIT` de baixo ganho que pode ser ajustada por meio de `kp` / `kd`, `--scale` ou `--soft-kd` para obter a sensação de arraste desejada). O programa reduz os torques gradualmente ao sair — **sempre apoie o braço firmemente antes de pressionar `Ctrl+C`**.
:::

```bash
# 1. Offline compensation torque check
python Dynamic-Parameter-Identification/src/gravity_compensation_test.py --model rs --dry-run

# 2. Real-robot gravity compensation & zero-force drag test
python Dynamic-Parameter-Identification/src/gravity_compensation_test.py --model rs --channel can0
```

| Opção | Padrão e finalidade |
| --- | --- |
| `--scale` | Fator de escala da compensação de gravidade (padrão `1.0`; tente `0.92 ~ 0.98` se o braço se deslocar para cima) |
| `--fc-scale` | Proporção de compensação do atrito de Coulomb (padrão `0.0`, desativada) |
| `--fc-v0` | Limiar de velocidade para suavização do atrito de Coulomb (padrão `0.10 rad/s`) |
| `--soft-kd` | Coeficiente de amortecimento por software (padrão `0.0 Nm·s/rad`) |
| `--ramp-time` | Duração do aumento gradual do torque na partida suave (padrão `1.0 s`) |
| `--no-bias` | Força a desativação do viés de torque (segue o `.npz` por padrão) |
| `--dry-run` | Verificação de torque offline sem hardware |

### 2. Controle interativo geodésico e feedforward MoveL a 100 Hz

Usando a matriz de massa definida positiva identificada `M_id(q)`, o controlador oferece suporte ao planejamento geodésico riemanniano (minimizando a energia cinética do percurso e evitando singularidades) e ao movimento linear cartesiano (MoveL, perfil de velocidade trapezoidal $C^2$ + cinemática inversa amortecida com inicialização a partir da solução anterior e linearidade `< 0.1 mm`).

:::warning Verifique os ganhos de trajetória em malha fechada
Antes de executar, confirme que todas as juntas em `Dynamic-Parameter-Identification/config/rebotRS_traj.yaml` tenham ganhos `MIT` `kp` / `kd` adequados e diferentes de zero. Não carregue acidentalmente `*_gravity.yaml`, pois isso resultaria em um comportamento quase em malha aberta.
:::

Comandos de inicialização:

```bash
# RS real-robot 100 Hz interactive control (gravity + inertia/Coriolis feedforward enabled by default)
python Dynamic-Parameter-Identification/src/interactive_geodesic_control.py --model rs --channel can0

# Offline interactive simulation (opens MuJoCo 3D preview by default; pass --no-viewer to disable)
python Dynamic-Parameter-Identification/src/interactive_geodesic_control.py --model rs --dry-run
```

Opções comuns de inicialização: `--duration` (padrão `3.0 s`), `--dt` (padrão `0.01 s`, ou seja, `100 Hz`), `--knots` (nós internos da geodésica, padrão `10`), `--no-ff` (inicia com o feedforward dinâmico desativado, apenas PD) e `--dry-run` / `--no-viewer`.

#### Comandos interativos do terminal

| Comando | Descrição | Unidades |
| --- | --- | --- |
| `q1,q2,q3,q4,q5,q6 [duration]` | Movimento geodésico no espaço das juntas (evita singularidades) | rad, s |
| `xyz x,y,z [duration]` | Movimento geodésico da posição do efetuador final (orientação livre) | m, s |
| `pose x,y,z,r,p,y [duration]` | Movimento geodésico da pose 6D do efetuador final | m + rad, s |
| `movel x,y,z [duration]` | Translação estritamente linear (preserva a orientação atual) | m, s |
| `movel x,y,z,r,p,y [duration]` | Translação estritamente linear + interpolação de orientação SLERP | m + rad, s |
| `home` ou `0` | Retorno suave à posição inicial | — |
| `pos` | Exibe os ângulos atuais das juntas, a pose do efetuador final e o valor singular mínimo | — |
| `ff on` / `ff off` | Ativa ou desativa o feedforward dinâmico em tempo real (para comparação A/B do rastreamento) | — |
| `q` | Sair | — |

#### Sequência de testes no robô real RS

Observe que `joint2` / `joint3` no RS usam limites positivos `[0, 3.14]`:

```text
# 1. Gentle lift test
0.0,0.5,0.5,0.0,0.0,0.0 3.0

# 2. End-effector vertically downward ready pose (RS satisfies q4 = q2 - q3 - 1.57)
0.0,1.2,1.2,-1.57,0.0,0.0 3.0

# 3. Linear side-to-side translation keeping end-effector vertical (0, 1.57, 0)
movel 0.22,-0.22,0.16,0,1.57,0 3.0
movel 0.22,0.22,0.16,0,1.57,0 3.5

# 4. Smooth return to home
home
```

#### Planejador geodésico independente e offline

```bash
python Dynamic-Parameter-Identification/src/geodesic_planner.py --model rs --target "0.5,1.0,1.0,0.3,0.3,0.5" --duration 3.0
```

### 3. Exportar URDF fisicamente realizável

Após a identificação, exporte os parâmetros identificados de gravidade, inércia e atrito para um URDF fisicamente realizável, para uso posterior em simulação, planejamento ou controle:

```bash
# Reads Dynamic-Parameter-Identification/result/ident_rs_real/rs_real_identified_params.npz by default
python Dynamic-Parameter-Identification/src/export_identified_urdf.py --model rs
```

O script preserva a árvore cinemática original, os caminhos das malhas, a geometria visual e de colisão e os limites das juntas; calcula as inércias fisicamente realizáveis dos elos no cone de pseudoinércia definida positiva (ancorando as direções não observáveis do espaço nulo ao URDF original); grava o atrito viscoso `fv` e o atrito de Coulomb `fc` em `<dynamics damping="..." friction="..."/>`; e recarrega automaticamente o URDF exportado no Pinocchio para verificar a gravidade, o torque dinâmico e se a matriz de massa é definida positiva.

| Opção | Descrição |
| --- | --- |
| `--params` | Caminho personalizado do arquivo `.npz` de entrada com os parâmetros identificados |
| `--out` | Caminho personalizado do arquivo `.urdf` de saída |
| `--no-friction-tag` | Mantém as tags `<dynamics>` originais das juntas sem gravar o atrito identificado |

Caminho de saída padrão: `Dynamic-Parameter-Identification/reBot-B601-RS_fixend/urdf/ReBot_Arm_RS_identified.urdf`.

## Referência dos arquivos de saída

| Caminho | Etapa | Descrição |
| --- | --- | --- |
| `Static-Parameter-Identification/results/sim_rs/rs_static_records.{csv,npz}` | Etapa 1 | Registros de amostragem estática do MuJoCo |
| `Static-Parameter-Identification/results/hardware_rs/rs_hw_static_plan.csv` | Etapa 1 | Plano ordenado de poses estáticas para o hardware |
| `Static-Parameter-Identification/results/hardware_rs/rs_hw_static_report.txt` | Etapa 1 | Relatório de verificação de segurança das poses estáticas |
| `Static-Parameter-Identification/results/hardware_rs/rs_joint_angles.csv` | Etapa 1 | Dados estáticos bidirecionais do robô real |
| `Static-Parameter-Identification/results/id_rs/real/rs_static_robust_wls.{npz,png}` | Etapa 1 | Resultados estáticos de gravidade (sincronizados automaticamente com `Dynamic-Parameter-Identification/result/static_id/id_rs/real/`) |
| `Dynamic-Parameter-Identification/result/generate_traj/rs_{train,val}_traj.{csv,npz}` | Etapa 2 | Trajetórias de excitação geradas para treinamento e validação |
| `Dynamic-Parameter-Identification/result/sim_rs/rs_{train,val}_sim_records.{csv,npz}` | Etapa 2 | Resultados de referência da simulação dinâmica no MuJoCo |
| `Dynamic-Parameter-Identification/result/hardware_rs/rs_{train,val}_real_records.csv` | Etapa 2 | Registros dinâmicos de treinamento e validação do robô real |
| `Dynamic-Parameter-Identification/result/ident_rs_real/rs_real_identified_params.{npz,csv}` | Etapa 2 | Conjunto e tabela de parâmetros identificados em duas etapas |
| `Dynamic-Parameter-Identification/result/ident_rs_real/rs_real_report.json` | Etapa 2 | Relatório de precisão da identificação e verificação SPD |
| `Dynamic-Parameter-Identification/result/ident_rs_real/rs_real_val_torque_fit.png` | Etapa 2 | Gráfico de torque medido versus previsto no conjunto de validação |
| `Dynamic-Parameter-Identification/reBot-B601-RS_fixend/urdf/ReBot_Arm_RS_identified.urdf` | Etapa 2 | URDF fisicamente realizável exportado |

## Solução de problemas

### 1. Falha de comunicação do RS
Confirme `--model rs` e `--channel can0` (o RS oferece suporte apenas a `pcan`) e verifique os drivers PEAK PCAN, o status da interface CAN, a alimentação e a fiação. O RS não oferece suporte ao transporte serial DM.

### 2. Sinal incorreto da junta ou limite acionado
As juntas `joint2` e `joint3` do RS operam em `[0, 3.14]`, enquanto as do DM operam em `[-3.8, 0]`. Nunca reutilize alvos de teste negativos do DM no RS.

### 3. Arquivo de configuração incompatível ou oscilação
- `Dynamic-Parameter-Identification/config/rebotRS_gravity.yaml` destina-se exclusivamente à compensação de gravidade (modo `MIT` de baixo ganho).
- `Dynamic-Parameter-Identification/config/rebotRS_traj.yaml` destina-se ao rastreamento de trajetória com `kp` / `kd` diferentes de zero. As juntas do punho `J4~J6` têm inércia muito baixa — mantenha `kd` em torno de `0.3 ~ 1.0` para evitar a amplificação do ruído de velocidade do encoder.

### 4. Trepidação por aderência e deslizamento em velocidades muito baixas
Redutores planetários podem apresentar movimento intermitente por aderência e deslizamento em velocidades extremamente baixas (por exemplo, `40 cm` em `10 s`). Mantenha a duração dos movimentos MIT em torno de `2.5 ~ 5.0 s`.

### 5. Comando rejeitado pelo intertravamento de segurança
`interactive_geodesic_control.py` rejeita automaticamente comandos se `|qd|max > 3.5 rad/s`, se o erro de linearidade de `MoveL` for `> 15 mm` ou se o valor singular mínimo for `< 0.01`. Reduza a distância do passo, aumente a duração ou ajuste a pose de destino e tente novamente.
