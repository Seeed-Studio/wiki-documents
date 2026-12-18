---
description: Identificação completa de parâmetros estáticos e dinâmicos em duas etapas, compensação de gravidade no robô real e controle antecipativo de trajetórias geodésicas e MoveL a 100 Hz para o reBot Arm B601-DM usando MuJoCo, Pinocchio e MotorBridge.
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
  - MuJoCo
  - Pinocchio
slug: /rebot_arm_b601_dm_parameter_identification
sku: 100065783, 100095532, 100063143, 100045679, 100040187
last_update:
  date: 2026-12-12
translation:
  skip: [zh-CN]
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

Este tutorial apresenta o fluxo de trabalho completo de engenharia para o **reBot Arm B601-DM** usando o repositório unificado `reBot-Parameter-Identification` — desde a **identificação de parâmetros estáticos de gravidade** e a **identificação de parâmetros dinâmicos fisicamente consistentes** até a **compensação de gravidade no robô real** e o **controle antecipativo de trajetórias geodésicas e lineares MoveL a 100 Hz**.

<GitHubStarButton
  owner="pioneer-yolo-12"
  repo="reBot-Parameter-Identification"
  ariaLabel="Star reBot-Parameter-Identification on GitHub"
/>

Todos os comandos deste guia passam explicitamente `--model dm` e são executados no diretório raiz do repositório.

## Arquitetura de identificação em duas etapas

O fluxo de trabalho completo está estruturado em duas etapas progressivas:

- **Etapa 1 (identificação estática de gravidade)**: Amostragem de poses estáticas no MuJoCo → filtragem de segurança e planejamento de caminho → inspeção da reprodução em simulação → coleta bidirecional de dados no robô real → identificação dos parâmetros de base estáticos de gravidade → verificação rápida opcional da compensação de gravidade puramente estática.
- **Etapa 2 (identificação dinâmica e controle)**: Geração de trajetória de excitação suave com múltiplos segmentos → coleta de dados de trajetória em fluxo contínuo no robô real → identificação dinâmica SDP fisicamente consistente em duas etapas (carregando automaticamente os parâmetros de gravidade da Etapa 1) → compensação de gravidade no robô real / teste de arraste com força zero → controle antecipativo interativo de trajetórias geodésicas e lineares MoveL a 100 Hz.

:::note Por que usar uma arquitetura em duas etapas, "primeiro estática, depois dinâmica"?
1. **Cobertura completa do espaço de trabalho sem desvio por extrapolação**: As trajetórias de excitação dinâmica são limitadas por restrições de segurança e torque e raramente abrangem posturas extremas, como dobramento acentuado, alcance elevado ou poses verticais do efetuador final. Identificar a gravidade conjuntamente apenas a partir de trajetórias dinâmicas frequentemente introduz um desvio de `0.2~0.3 Nm` ao extrapolar para poses não abrangidas. A amostragem estática bidirecional cobre o espaço de trabalho de forma mais completa e produz um modelo de gravidade preciso em todo o espaço.
2. **Dinâmica desacoplada e viabilidade física garantida**: As medições estáticas praticamente não contêm termos de velocidade ou aceleração, e a média de pares bidirecionais reduz o atrito estático dependente da direção. Fixar o modelo estático de gravidade identificado permite que a Etapa 2 se concentre apenas na inércia, nos efeitos de Coriolis e centrífugos e no atrito não negativo. Ao impor restrições de cone semidefinido positivo às matrizes de pseudoinércia 4×4 de todos os 6 elos, sem depender de estimativas prévias de inércia do CAD, garante-se matematicamente que a matriz de massa identificada `M_id(q)` seja 100% definida positiva em todas as configurações.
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
| Arquivos de configuração | `config/rebotDM.yaml` (coleta), `config/rebotDM_gravity.yaml` (compensação de gravidade), `config/rebotDM_traj.yaml` (controle de trajetória) |

Antes de usar a comunicação serial no Linux, verifique o nome real do dispositivo serial (normalmente `/dev/ttyACM0`; execute `sudo chmod 666 /dev/ttyACM*` se for necessária permissão) e informe-o explicitamente por meio de `--channel`. Para PCAN, certifique-se de que `can0` e o driver correspondente estejam configurados.

:::warning Verificação de segurança antes da operação
Fixe firmemente a base do robô, desobstrua o espaço de trabalho e mantenha um operador experiente supervisionando o robô o tempo todo. Verifique se as posições zero das juntas, as direções das juntas, a ordem das juntas (de `joint1` a `joint6`) e os modelos dos motores DM (`4340P` / `4310`) correspondem à configuração YAML. As verificações de colisão em simulação não substituem a inspeção física e não consideram cabos ou obstáculos não modelados.
:::

### Clone o repositório e instale as dependências

Clone o repositório unificado e acesse seu diretório raiz:

```bash
git clone https://github.com/pioneer-yolo-12/reBot-Parameter-Identification.git
cd reBot-Parameter-Identification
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

| Pacote | Nome de importação | Versão de referência | Finalidade / etapa | Requisito |
| --- | --- | --- | --- | --- |
| `numpy` | `numpy` | `2.2.6` | Computação numérica e resolução de matrizes (todas as etapas) | Obrigatório |
| `scipy` | `scipy` | — | Filtragem de sinais, otimização de trajetórias e resolução da dinâmica (Etapa 2) | Obrigatório |
| `mujoco` | `mujoco` | `3.13.0` | Amostragem em simulação MuJoCo, verificações de segurança, reprodução e pré-visualização offline | Obrigatório |
| `PyYAML` | `yaml` | `6.0.3` | Carregamento das configurações de motores e limites de `config/*.yaml` | Obrigatório |
| `pinocchio` | `pinocchio` | `4.1.0` | Matrizes regressoras URDF, modelagem de gravidade e planejamento geodésico | Obrigatório |
| `motorbridge` | `motorbridge` | `0.5.5` | Comunicação e controle dos motores DM | Apenas para hardware (opcional para simulação) |
| `matplotlib` | `matplotlib` | `3.10.9` | Geração de gráficos de ajuste de torque e curvas de resíduos | Opcional (ignorado automaticamente se ausente) |

Verifique o ambiente após a instalação:

```bash
python -c "import numpy, scipy, mujoco, yaml, pinocchio, matplotlib, motorbridge; print('All dependencies OK')"
```

## Etapa 1: Identificação de parâmetros estáticos

Esta etapa coleta ângulos e torques das juntas em poses estacionárias para identificar os parâmetros de base de gravidade e os deslocamentos de torque do braço DM, que a Etapa 2 carrega automaticamente.

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Gere poses estáticas no MuJoCo</h4>
    <p className="rebot-step-label">Etapa 1 · Passo 1</p>

    Gere poses estáticas por amostragem por hipercubo latino e registre as posições `q`, velocidades `dq` e torques `tau` das juntas após a estabilização:

    ```bash
    python src/robot_arm_joint_generator.py --model dm --poses 120 --qmin "-1.4,-3.08,-3.08,-1.81,-1.51,-2" --qmax "1.4,-0.06,-0.06,1.51,1.51,2" --hw-config config/rebotDM.yaml --headless
    ```

    | Opção | Significado |
    | --- | --- |
    | `--poses 120` | Quantidade desejada de poses após a filtragem de segurança (por padrão, a coleta no hardware seleciona uniformemente até 100 poses para estimar os 10 parâmetros de base de gravidade com posto completo) |
    | `--qmin`, `--qmax` | Limites de amostragem de `joint1` a `joint6` em radianos |
    | `--hw-config` | Calcula a interseção dos limites de amostragem com `posmin` / `posmax` em `config/rebotDM.yaml` |
    | `--headless` | Executa a amostragem em segundo plano sem abrir uma janela de visualização |

    As verificações de segurança integradas são ativadas por padrão: redução da faixa das juntas por margem de segurança (`--joint-margin`, padrão `0.06 rad`), limites de altura do efetuador final (`--min-z` padrão `0.085 m`, `--max-z` padrão `0.65 m`), distância mínima de todos os elos em relação à mesa (`0.04 m`), alcance horizontal máximo (`--max-reach`, padrão `0.55 m`), zona de exclusão cilíndrica da base, verificação de autocolisão entre elos não adjacentes (`--collision-dist`, padrão `0.005 m`) e verificação de segurança do deslocamento prévio bidirecional (`q ± 0.10 rad`).

    Saídas: `results/static/sim_dm/dm_static_records.{csv,npz}`.

    :::tip Ajuste das poses de amostragem para colisões ou limites do espaço de trabalho
    - **Efetuador final ou elos muito próximos da mesa**: Aumente `--min-z` (padrão `0.085 m`, por exemplo, `0.12 ~ 0.15`) e restrinja `--qmin` / `--qmax` em `joint2` e `joint3`.
    - **Alcance muito amplo ou próximo de obstáculos ao redor**: Reduza `--max-reach` (padrão `0.55 m`), diminua `--max-z` (padrão `0.65 m`) ou restrinja a faixa de rotação horizontal de `joint1`.
    - **Autocolisão ou proximidade dos limites das juntas**: Torne `--collision-dist` mais restritivo (padrão `0.005 m`) e aumente `--joint-margin` (padrão `0.06 rad`).
    - **Mantenha a consistência entre os passos da Etapa 1**: Sempre que alterar `--min-z`, `--max-z` ou `--max-reach`, passe as mesmas restrições para `export_hardware_joints.py` no Passo 2 e verifique novamente na reprodução do Passo 3.
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>Exporte o plano seguro para o hardware</h4>
    <p className="rebot-step-label">Etapa 1 · Passo 2</p>

    Verifique novamente os limites das juntas, o envelope cartesiano e as autocolisões, e planeje uma sequência de execução segura:

    ```bash
    python src/export_hardware_joints.py --model dm
    ```

    Os arquivos são exportados para `results/static/hardware_dm/`, incluindo `dm_hw_static_plan.csv` (alvos ordenados das 6 juntas), `dm_hw_static_waypoints.csv`, `dm_hw_static_trajectory.csv` e `dm_hw_static_report.txt`. Revise o relatório de segurança antes da reprodução.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>Inspecione o plano na reprodução do MuJoCo</h4>
    <p className="rebot-step-label">Etapa 1 · Passo 3</p>

    Reproduza a sequência de aproximação bidirecional a uma velocidade de 8× no MuJoCo para inspecionar as transições e os movimentos de pré-deslocamento:

    ```bash
    python src/play_hw_static_plan.py --model dm --speed 8
    ```

    :::caution Verifique a amplitude das transições antes da execução no hardware
    `--speed 8` ajusta apenas a velocidade de reprodução da simulação, não a velocidade do robô real. O DM usa movimento ponto a ponto `POS_VEL` durante a coleta, e poses adjacentes podem abranger ângulos grandes — sempre confirme a reprodução da simulação e o espaço físico livre antes de executar no hardware.
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">4</span>
  <div className="rebot-step-content">
    <h4>Coleta bidirecional de dados no robô real</h4>
    <p className="rebot-step-label">Etapa 1 · Passo 4</p>

    O script seleciona uniformemente até 100 poses, aproxima-se de cada pose pelas duas direções e registra 50 quadros após a estabilização em cada lado (o driver grava automaticamente os parâmetros `POS_VEL` do DM na RAM e verifica a leitura antes de habilitar os motores). Escolha o comando correspondente à sua conexão:

    <Tabs>
    <TabItem value="serial" label="Serial USB (padrão)" default>

    ```bash
    python src/rebot_arm_collect_data.py --model dm --transport serial --channel /dev/ttyACM0 --baudrate 921600
    ```

    </TabItem>
    <TabItem value="pcan" label="PCAN">

    ```bash
    python src/rebot_arm_collect_data.py --model dm --transport pcan --channel can0
    ```

    </TabItem>
    </Tabs>

    Opções comuns: `--channel`, `--baudrate` (padrão `921600`), `--max-poses` (padrão `100`, `0` para todas as poses), `--plan` e `--out`.

    Os dados coletados são salvos em `results/static/hardware_dm/dm_joint_angles.csv`.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">5</span>
  <div className="rebot-step-content">
    <h4>Identificação dos parâmetros de gravidade estática</h4>
    <p className="rebot-step-label">Etapa 1 · Passo 5</p>

    Calcule a média dos pares bidirecionais e ajuste os parâmetros de base da gravidade usando o solucionador padrão `robust_wls` (mínimos quadrados ponderados robustos com escala MAD por junta):

    ```bash
    # Real-robot identification (outputs to results/static/id_dm/real/)
    python src/identify_static.py --model dm

    # Optional: compare solvers or validate with simulation data
    python src/identify_static.py --model dm --method ols
    python src/identify_static.py --model dm --method huber
    python src/identify_static.py --model dm --sim
    ```

    Gera `results/static/id_dm/real/dm_static_robust_wls.npz` e gráficos de ajuste e resíduos de torque (`*.png`). Verifique o posto efetivo, o RMSE geral e o RMSE por junta na saída do terminal.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">6</span>
  <div className="rebot-step-content">
    <h4>Verificação rápida da compensação de gravidade puramente estática (opcional)</h4>
    <p className="rebot-step-label">Etapa 1 · Passo 6</p>

    Para testar o modelo de gravidade estática antes de prosseguir para a Etapa 2:

    <Tabs>
    <TabItem value="serial" label="Serial USB (padrão)" default>

    ```bash
    python src/rebot_arm_id_gravity_compensation.py --model dm --transport serial --channel /dev/ttyACM0 --baudrate 921600
    ```

    </TabItem>
    <TabItem value="pcan" label="PCAN">

    ```bash
    python src/rebot_arm_id_gravity_compensation.py --model dm --transport pcan --channel can0
    ```

    </TabItem>
    </Tabs>

    Carrega `results/static/id_dm/real/dm_static_robust_wls.npz` por padrão. Opções comuns:

    | Opção | Finalidade |
    | --- | --- |
    | `--method {robust_wls,ols,huber}` | Selecionar o arquivo `.npz` gerado pelo solucionador correspondente do Passo 5 |
    | `--sim` | Carregar os resultados de identificação da simulação (`results/static/id_dm/sim/`) |
    | `--npz` | Especificar explicitamente o caminho do arquivo `.npz` de identificação |
    | `--config` | Especificar um arquivo de configuração YAML personalizado para o modo de gravidade |
    | `--urdf` | Especificar um caminho personalizado para o URDF do robô |
    | `--no-bias` | Desativar a aplicação do viés de torque estático identificado |

  </div>
</section>
</div>

## Etapa 2: Identificação de parâmetros dinâmicos

Após a conclusão da Etapa 1, esta etapa gera trajetórias de excitação suaves com vários segmentos, coleta dados dinâmicos do hardware e carrega automaticamente o modelo de gravidade da Etapa 1 para identificar a inércia, os termos de Coriolis/centrífugos e o atrito não negativo por meio de otimização convexa fisicamente consistente, sem CAD (SDP / FISTA).

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Gere trajetórias de excitação suaves com vários segmentos</h4>
    <p className="rebot-step-label">Etapa 2 · Passo 1</p>

    Gere trajetórias periódicas de excitação de Fourier com continuidade $C^2$ (padrão: 6 segmentos de treinamento + 2 segmentos de validação a 50 Hz, com partida e retorno suaves à posição inicial por interpolação quíntica), juntamente com dados de referência da simulação MuJoCo em escala 1:1:

    ```bash
    # With live MuJoCo visualization preview
    python src/dynamic_joint_generator.py --model dm

    # Headless fast generation
    python src/dynamic_joint_generator.py --model dm --headless
    ```

    Saídas:
    - Trajetórias para o hardware: `results/dynamic/generate_traj/dm_{train,val}_traj.{csv,npz}`
    - Dados de referência da simulação: `results/dynamic/sim_dm/dm_{train,val}_sim_records.{csv,npz}`

    :::tip Ajuste das trajetórias de excitação para colisões, amplitude ou velocidade
    - **Elos muito próximos da mesa ou risco de autocolisão**: Aumente `--min-z` (padrão `0.12 m`) e `--table-z` (padrão `0.04 m`), restrinja `--qmin` / `--qmax` ou `--collision-dist` (padrão `0.005 m`), ou tente uma `--seed` aleatória diferente.
    - **Amplitude de movimento ou tensão dos cabos excessiva**: Reduza `--amp-scale` (padrão `1.0`, por exemplo, `0.7 ~ 0.8`), diminua `--max-z` (padrão `0.5 m`) ou aumente `--joint-margin` (padrão `0.06 rad`).
    - **Movimento rápido demais ou transições abruptas demais**: Reduza `--max-vel` (padrão `2.5 rad/s`) e `--max-acc` (padrão `8.0 rad/s²`) e aumente `--period` (padrão `8.0 s`), `--transition-duration` (padrão `2.5 s`) ou `--home-transition` (padrão `4.0 s`).
    - **Visualização prévia antes da execução no hardware**: Após ajustar os parâmetros, omita `--headless` para inspecionar a trajetória completa no MuJoCo antes da coleta no hardware.
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>Coleta de trajetórias dinâmicas no robô real</h4>
    <p className="rebot-step-label">Etapa 2 · Passo 2</p>

    O DM transmite trajetórias no modo `POS_VEL`. Execute primeiro `--dry-run` para verificar a continuidade (e, opcionalmente, `--speed 0.5` para um teste lento) antes de coletar os conjuntos de treinamento e validação a `1.0x`:

    <Tabs>
    <TabItem value="serial" label="Serial USB (padrão)" default>

    ```bash
    # 1. Offline trajectory continuity check
    python src/collect_hardware_dynamic.py --model dm --split train --dry-run

    # 2. Full-speed (1.0x) training and validation collection over serial
    python src/collect_hardware_dynamic.py --model dm --split train --transport serial --channel /dev/ttyACM0 --speed 1.0
    python src/collect_hardware_dynamic.py --model dm --split val --transport serial --channel /dev/ttyACM0 --speed 1.0
    ```

    </TabItem>
    <TabItem value="pcan" label="PCAN">

    ```bash
    # 1. Offline trajectory continuity check
    python src/collect_hardware_dynamic.py --model dm --split train --dry-run

    # 2. Full-speed (1.0x) training and validation collection over PCAN
    python src/collect_hardware_dynamic.py --model dm --split train --transport pcan --channel can0 --speed 1.0
    python src/collect_hardware_dynamic.py --model dm --split val --transport pcan --channel can0 --speed 1.0
    ```

    </TabItem>
    </Tabs>

    Saídas: `results/dynamic/hardware_dm/dm_{train,val}_real_records.csv`.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>Identificação dinâmica fisicamente consistente em duas etapas</h4>
    <p className="rebot-step-label">Etapa 2 · Passo 3</p>

    Em `--mode real`, o script **carrega automaticamente** `results/static/id_dm/real/dm_static_robust_wls.npz` da Etapa 1 (não é necessário copiar arquivos manualmente; substitua com `--static-params` se necessário), fixa a gravidade estática e identifica a inércia, os termos de Coriolis e o atrito não negativo:

    ```bash
    # 1. Simulation benchmark verification (validates regressor accuracy, RMSE ~ 1e-5 Nm)
    python -u src/identify_dynamics.py --model dm --mode sim --no-plot

    # 2. Real-robot two-stage identification
    python -u src/identify_dynamics.py --model dm --mode real --vel-mode diff --trim-edges 80 --filter-cutoff 2.5
    ```

    Saídas em `results/dynamic/ident_dm_<mode>/`:
    - `dm_<mode>_identified_params.npz`: Conjunto completo de parâmetros das duas etapas (gravidade estática incorporada + inércia/atrito dinâmicos)
    - `dm_<mode>_identified_params.csv`: Tabela detalhada de parâmetros
    - `dm_<mode>_report.json`: Adequação da excitação dos dados, verificação da definição positiva da matriz de massa `M(q)` e relatório de precisão de treinamento/validação
    - `dm_<mode>_val_torque_fit.png`: Gráficos de torque medido versus previsto para as 6 juntas no conjunto de validação

  </div>
</section>
</div>

## Verificação no robô real e aplicações

### 1. Compensação de gravidade em duas etapas / teste de arraste com força zero

Este teste carrega `results/dynamic/ident_dm_real/dm_real_identified_params.npz` por padrão, usando os parâmetros de gravidade estática incorporados e a compensação dinâmica opcional de atrito de Coulomb (`--fc-scale`), com aumento gradual do torque na inicialização e limitação rígida do torque.

:::warning Configuração de gravidade e saída segura
Verifique se todas as juntas em `config/rebotDM_gravity.yaml` estão configuradas no modo `MIT` com `kp: 0.0` e `kd: 0.0`. O programa reduz os torques gradualmente ao sair — **sempre sustente o braço firmemente antes de pressionar `Ctrl+C`**.
:::

<Tabs>
<TabItem value="serial" label="Serial USB (padrão)" default>

```bash
# 1. Offline compensation torque check
python src/gravity_compensation_test.py --model dm --dry-run

# 2. Real-robot pure gravity hover test
python src/gravity_compensation_test.py --model dm --transport serial --channel /dev/ttyACM0

# 3. Add 30% Coulomb friction compensation (DM has higher friction; start around 0.3)
python src/gravity_compensation_test.py --model dm --transport serial --channel /dev/ttyACM0 --fc-scale 0.3
```

</TabItem>
<TabItem value="pcan" label="PCAN">

```bash
# 1. Offline compensation torque check
python src/gravity_compensation_test.py --model dm --dry-run

# 2. Real-robot pure gravity hover test
python src/gravity_compensation_test.py --model dm --transport pcan --channel can0

# 3. Add 30% Coulomb friction compensation
python src/gravity_compensation_test.py --model dm --transport pcan --channel can0 --fc-scale 0.3
```

</TabItem>
</Tabs>

### 2. Controle interativo com antecipação para movimento geodésico e MoveL a 100 Hz

Usando a matriz de massa definida positiva identificada `M_id(q)`, o controlador oferece suporte ao planejamento geodésico riemanniano (minimizando a energia cinética do percurso e evitando singularidades) e ao movimento linear cartesiano (MoveL, perfil de velocidade trapezoidal $C^2$ + cinemática inversa amortecida com inicialização a partir da solução anterior e linearidade `< 0.1 mm`).

:::warning Verifique os ganhos de trajetória em malha fechada
Antes de executar, confirme se todas as juntas em `config/rebotDM_traj.yaml` têm ganhos `kp` / `kd` de `MIT` adequados e diferentes de zero. Não carregue acidentalmente `rebotDM_gravity.yaml` (`kp=0.0, kd=0.0`), pois isso resultaria em operação puramente em malha aberta.
:::

Comandos de inicialização:

<Tabs>
<TabItem value="serial" label="Serial USB (padrão)" default>

```bash
# DM real-robot 100 Hz interactive control
python src/interactive_geodesic_control.py --model dm --transport serial --channel /dev/ttyACM0

# Offline interactive simulation (opens MuJoCo 3D preview by default; pass --no-viewer to disable)
python src/interactive_geodesic_control.py --model dm --dry-run
```

</TabItem>
<TabItem value="pcan" label="PCAN">

```bash
# DM real-robot 100 Hz interactive control
python src/interactive_geodesic_control.py --model dm --transport pcan --channel can0

# Offline interactive simulation
python src/interactive_geodesic_control.py --model dm --dry-run
```

</TabItem>
</Tabs>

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
| `ff on` / `ff off` | Ativa ou desativa a antecipação dinâmica em tempo real (para comparação A/B do rastreamento) | — |
| `q` | Sair | — |

#### Sequência de testes do robô real DM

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

#### Planejador geodésico autônomo e offline

```bash
python src/geodesic_planner.py --model dm --target "0.5,-1.0,-1.0,0.3,-0.3,0.5" --duration 3.0
```

## Referência dos arquivos de saída

| Caminho | Etapa | Descrição |
| --- | --- | --- |
| `results/static/sim_dm/dm_static_records.{csv,npz}` | Etapa 1 | Registros de amostragem estática do MuJoCo |
| `results/static/hardware_dm/dm_hw_static_plan.csv` | Etapa 1 | Plano ordenado de poses estáticas do hardware |
| `results/static/hardware_dm/dm_hw_static_report.txt` | Etapa 1 | Relatório de verificação de segurança das poses estáticas |
| `results/static/hardware_dm/dm_joint_angles.csv` | Etapa 1 | Dados estáticos bidirecionais do robô real |
| `results/static/id_dm/real/dm_static_robust_wls.{npz,png}` | Etapa 1 | Resultados da identificação da gravidade estática (carregados automaticamente pela etapa 2) |
| `results/dynamic/generate_traj/dm_{train,val}_traj.{csv,npz}` | Etapa 2 | Trajetórias de excitação geradas para treinamento e validação |
| `results/dynamic/sim_dm/dm_{train,val}_sim_records.{csv,npz}` | Etapa 2 | Referências de simulação dinâmica do MuJoCo |
| `results/dynamic/hardware_dm/dm_{train,val}_real_records.csv` | Etapa 2 | Registros dinâmicos de treinamento e validação do robô real |
| `results/dynamic/ident_dm_real/dm_real_identified_params.{npz,csv}` | Etapa 2 | Conjunto e tabela de parâmetros identificados em duas etapas |
| `results/dynamic/ident_dm_real/dm_real_report.json` | Etapa 2 | Relatório de precisão da identificação e verificação SPD |
| `results/dynamic/ident_dm_real/dm_real_val_torque_fit.png` | Etapa 2 | Gráfico de torque medido versus previsto no conjunto de validação |

## Solução de problemas

### 1. Falha de comunicação do DM
Confirme `--model dm` e ajuste `--transport` de acordo com a conexão do hardware. Para conexão serial, verifique o caminho do dispositivo (por exemplo, `/dev/ttyACM0`), as permissões da porta e a taxa de transmissão `921600`; para PCAN, verifique a configuração do driver, o nome do canal e a fiação CAN.

### 2. Sinal incorreto da junta ou limite acionado
As juntas `joint2` e `joint3` do DM operam em `[-3.8, 0]`, enquanto as do RS operam em `[0, 3.14]`. Nunca reutilize no DM alvos de teste positivos do RS.

### 3. Arquivo de configuração incompatível ou oscilação
- `config/rebotDM_gravity.yaml` destina-se exclusivamente à compensação de gravidade (`kp=0.0, kd=0.0`).
- `config/rebotDM_traj.yaml` destina-se ao rastreamento de trajetória com `kp` / `kd` diferentes de zero. As juntas do punho `J4~J6` têm inércia muito baixa — mantenha `kd` baixo para evitar a amplificação do ruído de velocidade do encoder.

### 4. Trepidação por aderência e deslizamento em velocidades muito baixas
Redutores planetários podem apresentar movimento intermitente por aderência e deslizamento em velocidades extremamente baixas (por exemplo, `40 cm` em `10 s`). Mantenha as durações de movimento MIT em torno de `2.5 ~ 5.0 s`.

### 5. Comando rejeitado pelo intertravamento de segurança
`interactive_geodesic_control.py` rejeita automaticamente comandos se `|qd|max > 3.5 rad/s`, se o erro de linearidade de `MoveL` for `> 15 mm` ou se o valor singular mínimo for `< 0.01`. Reduza a distância do passo, aumente a duração ou ajuste a pose de destino e tente novamente.
