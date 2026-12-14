---
description: Identificação completa de parâmetros estáticos e dinâmicos em duas etapas, compensação de gravidade no robô real e controle antecipativo de trajetórias geodésicas e lineares MoveL a 100 Hz para o reBot Arm B601-RS usando MuJoCo, Pinocchio e MotorBridge.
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
  - MuJoCo
  - Pinocchio
slug: /rebot_arm_b601_rs_parameter_identification
sku: 100019336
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

Este tutorial apresenta o fluxo completo de engenharia para o **reBot Arm B601-RS** usando o repositório unificado `reBot-Parameter-Identification` — desde a **identificação estática dos parâmetros de gravidade** e a **identificação de parâmetros dinâmicos fisicamente consistentes** até a **compensação de gravidade no robô real** e o **controle antecipativo de trajetórias geodésicas e lineares MoveL a 100 Hz**.

<GitHubStarButton
  owner="pioneer-yolo-12"
  repo="reBot-Parameter-Identification"
  ariaLabel="Star reBot-Parameter-Identification on GitHub"
/>

Todos os comandos deste guia passam explicitamente `--model rs` e são executados no diretório raiz do repositório.

## Arquitetura de identificação em duas etapas

O fluxo completo está estruturado em duas etapas progressivas:

- **Etapa 1 (identificação estática da gravidade)**: amostragem de poses estáticas no MuJoCo → filtragem de segurança e planejamento de caminho → inspeção da reprodução em simulação → coleta bidirecional de dados no robô real → identificação dos parâmetros de base estáticos da gravidade → verificação rápida opcional da compensação de gravidade puramente estática.
- **Etapa 2 (identificação dinâmica e controle)**: geração de trajetórias suaves de excitação com múltiplos segmentos → coleta de trajetórias por transmissão contínua no robô real → identificação dinâmica SDP fisicamente consistente em duas etapas (carregando automaticamente os parâmetros de gravidade da Etapa 1) → compensação de gravidade no robô real / teste de arraste com força zero → controle antecipativo interativo de trajetórias geodésicas e lineares MoveL a 100 Hz.

:::note Por que usar uma arquitetura em duas etapas, "primeiro estática, depois dinâmica"?
1. **Cobertura completa do espaço de trabalho sem desvio por extrapolação**: as trajetórias de excitação dinâmica são restringidas por limites de segurança e torque e raramente abrangem posturas extremas, como dobramento acentuado, alcance elevado ou poses verticais do efetuador final. Identificar a gravidade conjuntamente apenas a partir de trajetórias dinâmicas frequentemente introduz um desvio de `0.2~0.3 Nm` ao extrapolar para poses não abrangidas. A amostragem estática bidirecional cobre o espaço de trabalho de forma mais completa e produz um modelo de gravidade preciso em todo o espaço.
2. **Dinâmica desacoplada e viabilidade física garantida**: as medições estáticas praticamente não contêm termos de velocidade ou aceleração, e a média de pares bidirecionais reduz o atrito estático dependente da direção. Fixar o modelo de gravidade estático identificado permite que a Etapa 2 se concentre apenas na inércia, nos efeitos de Coriolis e centrífugos e no atrito não negativo. Ao impor restrições de cone semidefinido positivo às matrizes de pseudoinércia 4×4 de todos os 6 elos, sem depender de estimativas prévias de inércia do CAD, garante-se matematicamente que a matriz de massa identificada `M_id(q)` seja 100% definida positiva em todas as configurações.
:::

## Preparação do ambiente e do hardware

### Pré-requisitos

Primeiro, conclua o [Guia de início rápido do reBot Arm B601-RS](/pt-br/rebot_b601_rs_getting_started) para verificar a fiação, a fonte de alimentação, a comunicação CAN e a calibração do zero das juntas.

| Item | Requisito |
| --- | --- |
| Braço robótico | reBot Arm B601-RS (modelos de motor `rs-06` / `rs-00`) |
| Sistema operacional | Ubuntu 22.04 (ROS 2 Humble) ou Ubuntu 24.04 (ROS 2 Jazzy) |
| Faixa de operação das juntas | `joint2` e `joint3` são positivas `[0, 3.14]` rad; não confunda com os limites negativos do modelo DM |
| Python | 3.10 ou mais recente (Conda / Miniforge recomendado) |
| Comunicação | Suporta apenas `pcan`, canal padrão `can0` (certifique-se de que os drivers PEAK PCAN estejam instalados) |
| Arquivos de configuração | `config/rebotRS.yaml` (coleta), `config/rebotRS_gravity.yaml` (compensação de gravidade), `config/rebotRS_traj.yaml` (controle de trajetória) |

:::warning Verificação de segurança antes da operação
Fixe firmemente a base do robô, desobstrua o espaço de trabalho e mantenha um operador experiente supervisionando o robô o tempo todo. Verifique se as posições zero, as direções e a ordem das juntas (`joint1` a `joint6`), bem como os modelos dos motores, correspondem à configuração YAML. As verificações de colisão em simulação não substituem a inspeção física e não consideram cabos ou obstáculos não modelados.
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
| `PyYAML` | `yaml` | `6.0.3` | Carregamento de configurações de motores e limites de `config/*.yaml` | Obrigatório |
| `pinocchio` | `pinocchio` | `4.1.0` | Matrizes regressoras URDF, modelagem da gravidade e planejamento geodésico | Obrigatório |
| `motorbridge` | `motorbridge` | `0.5.5` | Comunicação e controle dos motores RS | Apenas para hardware (opcional para simulação) |
| `matplotlib` | `matplotlib` | `3.10.9` | Geração de gráficos de ajuste de torque e curvas de resíduos | Opcional (ignorado automaticamente se ausente) |

Verifique o ambiente após a instalação:

```bash
python -c "import numpy, scipy, mujoco, yaml, pinocchio, matplotlib, motorbridge; print('All dependencies OK')"
```

## Etapa 1: identificação de parâmetros estáticos

Esta etapa coleta ângulos e torques das juntas em poses estacionárias para identificar os parâmetros de base da gravidade e os deslocamentos de torque do braço RS, que a Etapa 2 carrega automaticamente.

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Gere poses estáticas no MuJoCo</h4>
    <p className="rebot-step-label">Etapa 1 · Passo 1</p>

    Gere poses estáticas por amostragem por hipercubo latino e registre as posições `q`, velocidades `dq` e torques `tau` das juntas após a estabilização:

    ```bash
    python src/robot_arm_joint_generator.py --model rs --poses 120 --qmin "-1.4,0,0,-1.5,-1.5,-1.5" --qmax "1.4,3,3,1.5,1.5,1.5" --hw-config config/rebotRS.yaml --headless
    ```

    | Opção | Significado |
    | --- | --- |
    | `--poses 120` | Quantidade desejada de poses após a filtragem de segurança (por padrão, a coleta no hardware seleciona uniformemente até 100 poses para estimar os 10 parâmetros de base da gravidade com posto completo) |
    | `--qmin`, `--qmax` | Limites de amostragem de `joint1` a `joint6` em radianos |
    | `--hw-config` | Intersecta os limites de amostragem com `posmin` / `posmax` em `config/rebotRS.yaml` |
    | `--headless` | Executa a amostragem em segundo plano sem abrir uma janela de visualização |

    As verificações de segurança integradas são ativadas por padrão: redução dos limites das juntas por uma margem (`--joint-margin`, padrão `0.06 rad`), limites de altura do efetuador final (`--min-z` padrão `0.085 m`, `--max-z` padrão `0.65 m`), distância mínima de todos os elos em relação à mesa (`0.04 m`), alcance horizontal máximo (`--max-reach`, padrão `0.55 m`), zona de exclusão cilíndrica da base, verificação de autocolisão entre elos não adjacentes (`--collision-dist`, padrão `0.005 m`) e verificação de segurança do deslocamento prévio bidirecional (`q ± 0.10 rad`).

    Saídas: `results/static/sim_rs/rs_static_records.{csv,npz}`.

    :::tip Ajuste das poses de amostragem para colisões ou limites do espaço de trabalho
    - **Efetuador final ou elos muito próximos da mesa**: aumente `--min-z` (padrão `0.085 m`, por exemplo, `0.12 ~ 0.15`) e restrinja `--qmin` / `--qmax` em `joint2` e `joint3`.
    - **Alcance excessivo ou proximidade de obstáculos ao redor**: reduza `--max-reach` (padrão `0.55 m`), diminua `--max-z` (padrão `0.65 m`) ou restrinja a faixa de rotação horizontal de `joint1`.
    - **Autocolisão ou proximidade dos limites das juntas**: torne `--collision-dist` mais restritivo (padrão `0.005 m`) e aumente `--joint-margin` (padrão `0.06 rad`).
    - **Mantenha a consistência entre os passos da Etapa 1**: sempre que alterar `--min-z`, `--max-z` ou `--max-reach`, passe as mesmas restrições para `export_hardware_joints.py` no Passo 2 e verifique novamente na reprodução do Passo 3.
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
    python src/export_hardware_joints.py --model rs
    ```

    Os arquivos são exportados para `results/static/hardware_rs/`, incluindo `rs_hw_static_plan.csv` (alvos ordenados das 6 juntas), `rs_hw_static_waypoints.csv`, `rs_hw_static_trajectory.csv` e `rs_hw_static_report.txt`. Revise o relatório de segurança antes da reprodução.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>Inspecione o plano na reprodução do MuJoCo</h4>
    <p className="rebot-step-label">Etapa 1 · Passo 3</p>

    Reproduza a sequência de aproximação bidirecional a uma velocidade de 8× no MuJoCo para inspecionar as transições e os movimentos de deslocamento prévio:

    ```bash
    python src/play_hw_static_plan.py --model rs --speed 8
    ```

    :::caution Verifique as amplitudes das transições antes da execução no hardware
    `--speed 8` ajusta apenas a velocidade de reprodução da simulação, não a velocidade do robô real. Poses adjacentes no plano podem abranger grandes ângulos — sempre confirme a reprodução da simulação e o espaço físico livre antes de executar no hardware.
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">4</span>
  <div className="rebot-step-content">
    <h4>Coleta bidirecional de dados no robô real</h4>
    <p className="rebot-step-label">Etapa 1 · Passo 4</p>

    Conecte o braço RS e execute a coleta bidirecional. O script seleciona uniformemente até 100 poses, aproxima-se de cada pose pelas duas direções e registra 50 quadros após a estabilização em cada lado. O RS usa automaticamente interpolação polinomial de quinto grau entre as poses para evitar impactos no modo MIT:

    ```bash
    python src/rebot_arm_collect_data.py --model rs --transport pcan --channel can0
    ```

    Opções comuns: `--channel` (padrão `can0`), `--vmax` (velocidade máxima de interpolação do RS, padrão `0.4 rad/s`), `--max-poses` (padrão `100`, `0` para todas as poses), `--plan` e `--out`.

    Os dados coletados são salvos em `results/static/hardware_rs/rs_joint_angles.csv`.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">5</span>
  <div className="rebot-step-content">
    <h4>Identificação dos parâmetros de gravidade estática</h4>
    <p className="rebot-step-label">Etapa 1 · Passo 5</p>

    Calcule a média dos pares bidirecionais e ajuste os parâmetros de base da gravidade usando o solucionador padrão `robust_wls` (mínimos quadrados ponderados robustos com escala MAD por junta):

    ```bash
    # Real-robot identification (outputs to results/static/id_rs/real/)
    python src/identify_static.py --model rs

    # Optional: compare solvers or validate with simulation data
    python src/identify_static.py --model rs --method ols
    python src/identify_static.py --model rs --method huber
    python src/identify_static.py --model rs --sim
    ```

    Gera `results/static/id_rs/real/rs_static_robust_wls.npz` e gráficos de ajuste e resíduos de torque (`*.png`). Verifique o posto efetivo, o RMSE geral e o RMSE por junta na saída do terminal.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">6</span>
  <div className="rebot-step-content">
    <h4>Verificação rápida da compensação de gravidade puramente estática (opcional)</h4>
    <p className="rebot-step-label">Etapa 1 · Passo 6</p>

    Para testar o modelo de gravidade estática antes de prosseguir para a Etapa 2:

    ```bash
    python src/rebot_arm_id_gravity_compensation.py --model rs --transport pcan --channel can0
    ```

    Carrega `results/static/id_rs/real/rs_static_robust_wls.npz` por padrão. Opções comuns:

    | Opção | Finalidade |
    | --- | --- |
    | `--method {robust_wls,ols,huber}` | Seleciona o `.npz` gerado pelo solucionador correspondente do Passo 5 |
    | `--sim` | Carrega os resultados de identificação da simulação (`results/static/id_rs/sim/`) |
    | `--npz` | Especifica explicitamente o caminho do arquivo `.npz` de identificação |
    | `--config` | Especifica um arquivo YAML personalizado de configuração do modo de gravidade |
    | `--urdf` | Especifica um caminho personalizado para o URDF do robô |
    | `--no-bias` | Desativa a aplicação do viés de torque estático identificado |

  </div>
</section>
</div>

## Etapa 2: Identificação de parâmetros dinâmicos

Após a conclusão da Etapa 1, esta etapa gera trajetórias suaves de excitação com múltiplos segmentos, coleta dados dinâmicos do hardware e carrega automaticamente o modelo de gravidade da Etapa 1 para identificar a inércia, os termos de Coriolis/centrífugos e o atrito não negativo por meio de otimização convexa fisicamente consistente, sem CAD (SDP / FISTA).

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Gere trajetórias suaves de excitação com múltiplos segmentos</h4>
    <p className="rebot-step-label">Etapa 2 · Passo 1</p>

    Gere trajetórias periódicas de excitação de Fourier com continuidade $C^2$ (padrão: 6 segmentos de treinamento + 2 segmentos de validação a 50 Hz, com partida e retorno suaves de quinto grau a partir da posição inicial), juntamente com dados de referência da simulação MuJoCo em escala 1:1:

    ```bash
    # With live MuJoCo visualization preview
    python src/dynamic_joint_generator.py --model rs

    # Headless fast generation
    python src/dynamic_joint_generator.py --model rs --headless
    ```

    Saídas:
    - Trajetórias para o hardware: `results/dynamic/generate_traj/rs_{train,val}_traj.{csv,npz}`
    - Dados de referência da simulação: `results/dynamic/sim_rs/rs_{train,val}_sim_records.{csv,npz}`

    :::tip Ajuste das trajetórias de excitação para colisões, amplitude ou velocidade
    - **Elos muito próximos da mesa ou risco de autocolisão**: Aumente `--min-z` (padrão `0.12 m`) e `--table-z` (padrão `0.04 m`), restrinja `--qmin` / `--qmax` ou `--collision-dist` (padrão `0.005 m`), ou experimente outra semente aleatória `--seed`.
    - **Amplitude excessiva de movimento ou tensão nos cabos**: Reduza `--amp-scale` (padrão `1.0`, por exemplo, `0.7 ~ 0.8`), diminua `--max-z` (padrão `0.5 m`) ou aumente `--joint-margin` (padrão `0.06 rad`).
    - **Movimento rápido demais ou transições abruptas demais**: Reduza `--max-vel` (padrão `2.5 rad/s`) e `--max-acc` (padrão `8.0 rad/s²`) e aumente `--period` (padrão `8.0 s`), `--transition-duration` (padrão `2.5 s`) ou `--home-transition` (padrão `4.0 s`).
    - **Visualize antes de executar no hardware**: Após ajustar os parâmetros, omita `--headless` para inspecionar a trajetória completa no MuJoCo antes da coleta no hardware.
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>Coleta de trajetórias dinâmicas no robô real</h4>
    <p className="rebot-step-label">Etapa 2 · Passo 2</p>

    O RS transmite trajetórias via PCAN (`can0`) no modo `MIT`, com suavização automática de quinto grau em grandes saltos. Nas primeiras execuções, siga a progressão: `--dry-run` → `--speed 0.5` → `--speed 1.0`:

    ```bash
    # 1. Offline trajectory continuity check
    python src/collect_hardware_dynamic.py --model rs --split train --dry-run

    # 2. Safe dry run at 0.5x speed
    python src/collect_hardware_dynamic.py --model rs --split train --channel can0 --speed 0.5

    # 3. Full-speed (1.0x) training and validation collection
    python src/collect_hardware_dynamic.py --model rs --split train --channel can0 --speed 1.0
    python src/collect_hardware_dynamic.py --model rs --split val --channel can0 --speed 1.0
    ```

    Saídas: `results/dynamic/hardware_rs/rs_{train,val}_real_records.csv`.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>Identificação dinâmica fisicamente consistente em duas etapas</h4>
    <p className="rebot-step-label">Etapa 2 · Passo 3</p>

    Em `--mode real`, o script **carrega automaticamente** `results/static/id_rs/real/rs_static_robust_wls.npz` da Etapa 1 (não é necessário copiar arquivos manualmente; substitua com `--static-params` se necessário), fixa a gravidade estática e identifica a inércia, os termos de Coriolis e o atrito não negativo:

    ```bash
    # 1. Simulation benchmark verification (validates regressor accuracy, RMSE ~ 1e-5 Nm)
    python -u src/identify_dynamics.py --model rs --mode sim --no-plot

    # 2. Real-robot two-stage identification
    python -u src/identify_dynamics.py --model rs --mode real --vel-mode diff --trim-edges 100 --filter-cutoff 2.5
    ```

    Saídas em `results/dynamic/ident_rs_<mode>/`:
    - `rs_<mode>_identified_params.npz`: Conjunto completo de parâmetros das duas etapas (gravidade estática incorporada + inércia dinâmica/atrito)
    - `rs_<mode>_identified_params.csv`: Tabela detalhada de parâmetros
    - `rs_<mode>_report.json`: Adequação da excitação dos dados, verificação da definição positiva da matriz de massa `M(q)` e relatório de precisão de treinamento/validação
    - `rs_<mode>_val_torque_fit.png`: Gráficos de torque medido versus previsto para as 6 juntas no conjunto de validação

  </div>
</section>
</div>

## Verificação e aplicações no robô real

### 1. Compensação de gravidade em duas etapas / teste de arraste com força zero

Este teste carrega `results/dynamic/ident_rs_real/rs_real_identified_params.npz` por padrão, usando os parâmetros de gravidade estática incorporados com aumento gradual e suave do torque na inicialização, limitação rígida do torque e compensação opcional de atrito de Coulomb (`--fc-scale`).

:::warning Configuração de gravidade e saída segura
Verifique se todas as juntas em `config/rebotRS_gravity.yaml` estão configuradas no modo `MIT` com os ajustes recomendados de baixo ganho do RS (`kp: 1.0`, `kd: 0.5`; o script impõe `kp <= 5.0` e `kd <= 2.0`). O programa reduz os torques suavemente ao sair — **sempre sustente o braço firmemente antes de pressionar `Ctrl+C`**.
:::

```bash
# 1. Offline compensation torque check
python src/gravity_compensation_test.py --model rs --dry-run

# 2. Real-robot gravity compensation & zero-force drag test
python src/gravity_compensation_test.py --model rs --channel can0
```

### 2. Controle interativo geodésico e antecipativo MoveL a 100 Hz

Usando a matriz de massa definida positiva identificada `M_id(q)`, o controlador oferece planejamento geodésico riemanniano (minimizando a energia cinética do percurso e evitando singularidades) e movimento linear cartesiano (MoveL, perfil trapezoidal de velocidade $C^2$ + cinemática inversa amortecida com inicialização a partir da solução anterior e linearidade `< 0.1 mm`).

:::warning Verifique os ganhos de trajetória em malha fechada
Antes de executar, confirme que todas as juntas em `config/rebotRS_traj.yaml` têm ganhos `MIT` `kp` / `kd` adequados e diferentes de zero. Não carregue acidentalmente `*_gravity.yaml`, que se comportaria quase como em malha aberta.
:::

Comandos de inicialização:

```bash
# RS real-robot 100 Hz interactive control (default --fric-scale 0.0: gravity + inertia/Coriolis feedforward)
python src/interactive_geodesic_control.py --model rs --channel can0

# Offline interactive simulation (opens MuJoCo 3D preview by default; pass --no-viewer to disable)
python src/interactive_geodesic_control.py --model rs --dry-run
```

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
| `ff on` / `ff off` | Ativa ou desativa a pré-alimentação dinâmica em tempo real (para comparação A/B do rastreamento) | — |
| `q` | Sair | — |

#### Sequência de testes do robô real RS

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

#### Planejador geodésico autônomo offline

```bash
python src/geodesic_planner.py --model rs --target "0.5,1.0,1.0,0.3,0.3,0.5" --duration 3.0
```

## Referência dos arquivos de saída

| Caminho | Etapa | Descrição |
| --- | --- | --- |
| `results/static/sim_rs/rs_static_records.{csv,npz}` | Etapa 1 | Registros de amostragem estática do MuJoCo |
| `results/static/hardware_rs/rs_hw_static_plan.csv` | Etapa 1 | Plano ordenado de poses estáticas para o hardware |
| `results/static/hardware_rs/rs_hw_static_report.txt` | Etapa 1 | Relatório de verificação de segurança das poses estáticas |
| `results/static/hardware_rs/rs_joint_angles.csv` | Etapa 1 | Dados estáticos bidirecionais do robô real |
| `results/static/id_rs/real/rs_static_robust_wls.{npz,png}` | Etapa 1 | Resultados da identificação estática da gravidade (carregados automaticamente pela Etapa 2) |
| `results/dynamic/generate_traj/rs_{train,val}_traj.{csv,npz}` | Etapa 2 | Trajetórias de excitação geradas para treinamento/validação |
| `results/dynamic/sim_rs/rs_{train,val}_sim_records.{csv,npz}` | Etapa 2 | Resultados de referência da simulação dinâmica do MuJoCo |
| `results/dynamic/hardware_rs/rs_{train,val}_real_records.csv` | Etapa 2 | Registros dinâmicos de treinamento/validação do robô real |
| `results/dynamic/ident_rs_real/rs_real_identified_params.{npz,csv}` | Etapa 2 | Conjunto e tabela de parâmetros identificados em duas etapas |
| `results/dynamic/ident_rs_real/rs_real_report.json` | Etapa 2 | Relatório de precisão da identificação e verificação SPD |
| `results/dynamic/ident_rs_real/rs_real_val_torque_fit.png` | Etapa 2 | Gráfico do torque medido versus previsto no conjunto de validação |

## Solução de problemas

### 1. Falha de comunicação do RS
Confirme `--model rs` e `--transport pcan` e verifique os drivers PEAK PCAN, o nome do canal (`can0`), a fonte de alimentação e a fiação CAN. O RS não oferece suporte ao transporte serial DM.

### 2. Sinal incorreto da junta ou limite acionado
As juntas `joint2` e `joint3` do RS operam em `[0, 3.14]`, enquanto as do DM operam em `[-3.8, 0]`. Nunca reutilize alvos de teste negativos do DM no RS.

### 3. Arquivo de configuração incompatível ou oscilação
- `config/rebotRS_gravity.yaml` destina-se exclusivamente à compensação da gravidade (`kp=1.0, kd=0.5`).
- `config/rebotRS_traj.yaml` destina-se ao rastreamento de trajetória com `kp` / `kd` diferentes de zero. As juntas do punho `J4~J6` têm inércia muito baixa — mantenha `kd` em torno de `0.3 ~ 1.0` para evitar a amplificação do ruído de velocidade do encoder.

### 4. Trepidação por aderência e deslizamento em velocidades muito baixas
Redutores planetários podem apresentar movimento intermitente por aderência e deslizamento em velocidades extremamente baixas (por exemplo, `40 cm` em `10 s`). Mantenha a duração dos movimentos MIT em torno de `2.5 ~ 5.0 s`.

### 5. Comando rejeitado pelo intertravamento de segurança
`interactive_geodesic_control.py` rejeita automaticamente comandos se `|qd|max > 3.5 rad/s`, o erro de linearidade de `MoveL` for `> 15 mm` ou o valor singular mínimo for `< 0.01`. Reduza a distância do passo, aumente a duração ou ajuste a pose de destino e tente novamente.
