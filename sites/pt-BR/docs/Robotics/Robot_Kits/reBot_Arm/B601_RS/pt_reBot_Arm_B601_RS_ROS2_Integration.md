---
description: Configure o reBot Arm B601-RS, um braço robótico de 6 graus de liberdade com suporte oficial ao ROS 2. Configure o SocketCAN, visualize o braço no RViz e planeje movimentos com o MoveIt 2.
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp
title: Integração do reBot Arm B601-RS com ROS 2
keywords:
  - reBot Arm
  - B601-RS
  - ROS 2
  - Humble
  - Jazzy
  - SocketCAN
  - RViz
  - MoveIt 2
  - Braço robótico
  - Robótica
slug: /rebot_arm_b601_rs_ros2_integration
last_update:
  date: 2026-06-10
  author: YinHaizhou
translation:
  skip: [zh-CN]
createdAt: '2026-06-10'
updatedAt: '2026-11-19'
url: https://wiki.seeedstudio.com/pt-br/rebot_arm_b601_rs_ros2_integration/
---
import '/src/css/rebot-wiki-style.css';
import '/src/css/soarm101-pinocchio-style.css';
import TabItem from '@theme/TabItem';
import Ros2GuideTabs from '@site/src/components/robotics/Ros2GuideTabs';


<div className="rebot-page">

<p className="eyebrow">reBot Arm / Controle e planejamento de movimento</p>

# Integração do reBot Arm B601-RS com ROS 2

<figure className="image-frame">
  <img width={5507} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp" alt="reBot Arm B601-RS" />
</figure>

<div className="text--center margin-vert--md">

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
</div>

<p className="text--center">
    <a href="https://github.com/Seeed-Projects/reBotArmController_ROS2/blob/main/src/rebotarmcontroller/package.xml">
        <img src="https://img.shields.io/badge/rebotarmcontroller-Apache%202.0-blue.svg" alt="rebotarmcontroller package license: Apache-2.0" />
    </a>
    <img src="https://img.shields.io/badge/ROS2-Humble | Jazzy-blue.svg" alt="ROS2 Humble | Jazzy" />
    <img src="https://img.shields.io/badge/Python-3.10%2B-blue.svg" alt="Python Version" />
    <img src="https://img.shields.io/badge/Version-v0.3.0-brightgreen.svg" alt="Version v0.3.0" />
    <img src="https://img.shields.io/badge/Platform-Ubuntu%2022.04+-orange.svg" alt="Platform" />
</p>

<p className="text--center">
  <strong>Controle com ROS 2 · SocketCAN · Visualização no RViz · Suporte ao MoveIt 2 · Compensação de gravidade</strong>
</p>

O reBot Arm B601-RS é um braço robótico de código aberto com 6 graus de liberdade, capacidade de carga nominal de 2,5 kg, repetibilidade de ±0,1 mm e alcance de 754 mm. Com os pacotes oficiais ROS 2 da Seeed Studio, os desenvolvedores têm acesso a interfaces ROS 2 prontas para uso, cinemática baseada em Pinocchio, compensação de gravidade e integração com o MoveIt 2, reduzindo o tempo de configuração e facilitando a transição da simulação para tarefas reais, como preensão e planejamento de trajetórias.

Este guia mostra como conectar o braço via SocketCAN, visualizá-lo no RViz e usar o MoveIt 2 para planejar movimentos na simulação e no braço físico.

:::note
Este tutorial usa `Ubuntu 24.04 + ROS2 Jazzy` como ambiente de referência principal. O mesmo fluxo de trabalho pode ser seguido com ROS2 Humble / Ubuntu 22.04.
:::

<nav className="rebot-step-flow soarm-learning-path" aria-label="From hardware setup to motion planning">
<div className="soarm-pino-step-header">Da configuração do hardware ao planejamento de movimento</div>

<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4><a href="#especificações">Confira as especificações do braço</a></h4>
    <p className="rebot-step-label">Preparação</p>
    <p>Confira a capacidade de carga, o alcance e a lista de peças do B601-RS.</p>
  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4><a href="#ligações">Conecte o braço</a></h4>
    <p className="rebot-step-label">Hardware</p>
    <p>Siga o diagrama de ligações para alimentação e comunicação CAN.</p>
  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4><a href="#etapas-de-instalação">Compile o espaço de trabalho ROS 2</a></h4>
    <p className="rebot-step-label">Ambiente</p>
    <p>Instale as dependências, clone os pacotes ROS 2 e compile o espaço de trabalho.</p>
  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">4</span>
  <div className="rebot-step-content">
    <h4><a href="#início-rápido">Inicie os nós ROS 2</a></h4>
    <p className="rebot-step-label">Inicialização</p>
    <p>Escolha o sistema completo, a visualização no RViz ou apenas o nó de controle.</p>
  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">5</span>
  <div className="rebot-step-content">
    <h4><a href="#exemplos-de-controle-básico">Controle o braço e a garra</a></h4>
    <p className="rebot-step-label">Controle</p>
    <p>Leia o estado do braço, envie uma posição-alvo para uma junta e abra ou feche a garra.</p>
  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">6</span>
  <div className="rebot-step-content">
    <h4><a href="#moveit-2">Planeje movimentos com o MoveIt 2</a></h4>
    <p className="rebot-step-label">Planejamento de movimento</p>
    <p>Planeje uma trajetória no RViz e teste-a na simulação antes de executá-la no braço.</p>
  </div>
</section>

</nav>

<figure className="image-frame">
  <img width={848} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/ros2/MoveIt2_RS.gif" alt="reBot Arm B601-RS MoveIt 2 demo" />
  <figcaption>MoveIt 2 · Planejamento de movimento no RViz e execução no braço físico</figcaption>
</figure>

## Recursos do projeto

- **Interfaces ROS 2 para o braço e a garra**

  O espaço de trabalho ROS 2 da Seeed Studio encapsula o SDK Python do reBot Arm e disponibiliza estados das juntas, status do braço, execução de trajetórias e controle da garra por meio de tópicos, serviços e ações do ROS 2. Consulte [APIs comuns](#APIs-comuns) para conhecer as interfaces disponíveis.
- **Cinemática e compensação de gravidade**

  Após a compilação do espaço de trabalho, a integração com ROS 2 fornece cinemática direta e inversa, planejamento de trajetórias e compensação de gravidade por meio do SDK do reBot Arm.
- **Integração com MoveIt 2**

  Comece com a [simulação do MoveIt 2](#usar-MoveIt-em-simulação) para experimentar o planejamento de movimento no RViz. Quando o braço físico estiver conectado, use a [configuração de hardware](#usar-MoveIt-com-hardware-reBotArm) para executar trajetórias por meio do nó de controle de hardware ROS 2.

## Especificações

O reBot Arm B601-RS possui seis graus de liberdade no braço (6 DoF) e uma garra controlada separadamente. O [espaço de trabalho ROS 2 oficial](https://github.com/Seeed-Projects/reBotArmController_ROS2) fornece o modelo do robô B601-RS (URDF/Xacro), um nó de controle de hardware e configurações do MoveIt 2. Para controlar o braço físico, compile o espaço de trabalho em um computador Ubuntu compatível e conecte-o via SocketCAN.

[Veja o kit montado do reBot Arm B601-RS](https://www.seeedstudio.com/reBot-Arm-B601-RS-Assembled-Kit-with-Gripper-p-6865.html)

| Parâmetro | Especificação |
|---|---|
| Modelo do braço robótico | reBot Arm B601-RS |
| Graus de liberdade | 6 DoF + garra independente |
| Suporte ao ROS 2 | Pacotes ROS 2 oficiais para controle de hardware, URDF/Xacro, RViz e MoveIt 2 |
| Capacidade de carga nominal | 2,5 kg |
| Repetibilidade | ±0,1 mm |
| Alcance máximo | 754 mm |
| Comunicação | CAN |
| Canal CAN padrão | `can0` |
| Modo de controle padrão do braço | `mit` |
| Sistema recomendado | Ubuntu 24.04 + ROS2 Jazzy + Python 3.12 |
| Sistema de referência | Ubuntu 22.04 + ROS2 Humble + Python 3.10 |

## Lista de materiais (BOM)

| Equipamento | Quantidade | Aquisição |
|---|---|---|
| reBot Arm B601-RS com garra | 1 | Incluído no kit montado B601-RS. |
| Adaptador CAN | 1 | Verifique a lista de peças do kit selecionado para confirmar a inclusão do adaptador. |
| Cabo de comunicação | 1 | Verifique os requisitos de cabo do seu adaptador CAN. |
| Fonte de alimentação de 48 V, 12,5 A | 1 | Vendida separadamente do kit montado. Verifique se está incluída no pacote selecionado. |
| Grampo tipo C | 1 | Vendido separadamente do kit montado. Verifique se está incluído no pacote selecionado. |
| Computador com Ubuntu | 1 | Fornecido pelo usuário. |

Esta tabela lista os equipamentos usados no tutorial. Os itens incluídos com o braço variam conforme o kit. Consulte a [página do produto](https://www.seeedstudio.com/reBot-Arm-B601-RS-Assembled-Kit-with-Gripper-p-6865.html) para verificar o conteúdo da embalagem e os acessórios necessários.

## Ligações

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

Conecte o adaptador CAN ao barramento CAN do braço robótico.

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

Conecte o motor da garra ao mesmo barramento CAN.

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
<div className="rebot-step-content">

Ligue o braço robótico e conecte o adaptador CAN ao computador.

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
<div className="rebot-step-content">

Confirme se o computador reconhece a interface CAN:

```bash
ip -br link
```

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">5</span>
<div className="rebot-step-content">

Ative a interface CAN:

```bash
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can0 up
ip -details link show can0
```

</div>
</section>

</div>

## Requisitos do ambiente

| Item | Requisito recomendado |
|---|---|
| Sistema operacional | Ubuntu 24.04; o Ubuntu 22.04 pode ser usado como referência |
| ROS2 | Jazzy; o Humble pode ser usado como referência |
| Python | Python do sistema. O Jazzy geralmente usa a versão 3.12, enquanto o Humble geralmente usa a 3.10 |

## Etapas de instalação

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">0</span>
<div className="rebot-step-content">

### Etapa 0. Conclua a preparação básica do braço robótico

Antes de iniciar a integração com ROS2, conclua o [guia de início rápido do reBot Arm B601-RS](https://wiki.seeedstudio.com/pt-br/rebot_b601_rs_getting_started/), incluindo a montagem, a configuração dos IDs dos motores, a inicialização da posição zero e outras etapas básicas de preparação.

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

### Etapa 1. Instale a versão do ROS2 para seu sistema Ubuntu

Consulte o guia de instalação do ROS2 na Wiki da Seeed Studio ou a documentação oficial do ROS2:

- [Instalação do ROS2 Jazzy no Ubuntu](https://docs.ros.org/en/jazzy/Installation/Ubuntu-Install-Debs.html)
- [Instalação do ROS2 Humble no Ubuntu](https://docs.ros.org/en/humble/Installation/Ubuntu-Install-Debs.html)
- [Instalação do ROS2 Humble na Wiki da Seeed Studio](https://wiki.seeedstudio.com/pt-br/install_ros2_humble/)

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

### Etapa 2. Instale as ferramentas de compilação e as dependências do ROS

Instale o colcon, o pip, o Git e os pacotes ROS necessários para este espaço de trabalho. Os comandos a seguir usam o valor de `ROS_DISTRO` no terminal atual:

```bash
sudo apt update
sudo apt install -y python3-colcon-common-extensions python3-pip git
sudo apt install -y \
  ros-${ROS_DISTRO}-control-msgs \
  ros-${ROS_DISTRO}-trajectory-msgs \
  ros-${ROS_DISTRO}-tf-transformations \
  ros-${ROS_DISTRO}-robot-state-publisher \
  ros-${ROS_DISTRO}-rviz2 \
  ros-${ROS_DISTRO}-pinocchio
```

Verifique após a instalação:

```bash
source /opt/ros/${ROS_DISTRO}/setup.bash
python3 -c "import pinocchio; print('pinocchio', pinocchio.__version__)"
```

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
<div className="rebot-step-content">

### Etapa 3. Clone o repositório de código

Este tutorial usa `~/rebotarm_ros2` como diretório do espaço de trabalho e o repositório oficial Seeed-Projects:

```bash
cd ~
git clone https://github.com/Seeed-Projects/reBotArmController_ROS2.git rebotarm_ros2
cd ~/rebotarm_ros2
```

Se você clonou em outro diretório, substitua cada ocorrência de `~/rebotarm_ros2` abaixo pelo caminho absoluto desse diretório. Caminhos relativos como `third_party`, `src` e `install` são relativos à raiz do espaço de trabalho.

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
<div className="rebot-step-content">

### Etapa 4. Instale o motorbridge

Instale o `motorbridge` a partir da fonte oficial no PyPI:

```bash
python3 -m pip install --user --break-system-packages --index-url https://pypi.org/simple motorbridge
```

Se você usa Ubuntu 22.04 / ROS2 Humble, geralmente pode remover `--break-system-packages`:

```bash
python3 -m pip install --user --index-url https://pypi.org/simple motorbridge
```

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">5</span>
<div className="rebot-step-content">

### Etapa 5. Obtenha o SDK de baixo nível

```bash
cd ~/rebotarm_ros2
mkdir -p third_party
git clone https://github.com/Seeed-Projects/reBotArm_control_py.git third_party/reBotArm_control_py
```

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">6</span>
<div className="rebot-step-content">

### Etapa 6. Compile o espaço de trabalho

:::note Versão do código
O sinal periódico de status, a detecção de saída da compensação de gravidade e o traçado retangular descritos aqui correspondem ao [PR nº 7 do controlador ROS2](https://github.com/Seeed-Projects/reBotArmController_ROS2/pull/7). Antes de usar esses comportamentos, verifique se sua cópia do repositório inclui essas alterações e, em seguida, recompile e reinicie o nó de controle.
:::

```bash
cd ~/rebotarm_ros2
source /opt/ros/${ROS_DISTRO}/setup.bash
colcon build --symlink-install
source install/setup.bash
```

Verifique as entradas dos executáveis:

```bash
ros2 pkg executables rebotarmcontroller
```

As entradas esperadas incluem pelo menos:

```text
rebotarmcontroller reBotArmController
rebotarmcontroller GravityCompensation
rebotarmcontroller GripperControl
rebotarmcontroller MoveTo
rebotarmcontroller MoveToPose
```

</div>
</section>

</div>

## Início rápido

:::caution
Antes de usar o braço robótico, observe o seguinte: **O controlador do braço robótico possui um alto grau de liberdade. Antes de habilitar o controlador ou ligar o braço, certifique-se de que não haja pessoas nem obstáculos no espaço de trabalho. Revise cuidadosamente cada comando de movimento para evitar acidentes. Operações perigosas são estritamente proibidas; você é responsável por quaisquer consequências.**
:::

Em cada novo terminal, acesse o espaço de trabalho e carregue os ambientes do ROS2 e do espaço de trabalho. Os comandos abaixo usam `/opt/ros/jazzy/setup.bash`; para o ROS2 Humble, use `/opt/ros/humble/setup.bash`.

Escolha uma das opções de inicialização abaixo. Inicie apenas um driver para o mesmo braço.

<Ros2GuideTabs defaultValue="full" anchors={{ full: ['start-the-full-system'], rviz: ['start-rviz-visualization'], driver: ['start-only-the-control-node'] }}>

<TabItem value="full" label="Sistema completo">

### Inicie o sistema completo

Primeiro, confirme que a interface CAN está ativa:

```bash
ip -details link show can0
```

A inicialização completa inicia:

- Nó de controle `reBotArmController`
- `robot_state_publisher`
- RViz opcional

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 launch rebotarm_bringup bringup.launch.py model:=rs channel:=can0
```

Se você usar apenas o B601-RS por um longo período, poderá alterar manualmente `default_model` em `src/rebotarm_bringup/config/rebotarm_hardware.yaml` para `rs`. Depois disso, você pode omitir `model:=rs` e manter apenas o parâmetro do canal CAN utilizado:

```bash
ros2 launch rebotarm_bringup bringup.launch.py channel:=can0
```

</TabItem>

<TabItem value="rviz" label="Com RViz">

### Inicie a visualização no RViz

```bash
ros2 launch rebotarm_bringup bringup.launch.py model:=rs channel:=can0 use_rviz:=true
```

Se o modelo parecer muito pequeno no RViz, ajuste a visualização no painel `Views` à esquerda:

- Defina `Target Frame` como `base_link`
- Altere o tipo de visualização para `Move Camera`
- Ajuste `Distance`, por exemplo, para `1.0` ou `1.5`
- Confirme que `Fixed Frame` está definido como `base_link`

</TabItem>

<TabItem value="driver" label="Apenas nó de controle">

### Inicie apenas o nó de controle

Se URDF e RViz não forem necessários:

```bash
ros2 launch rebotarm_bringup driver.launch.py model:=rs channel:=can0
```

Use ros launch para iniciar o nó, pois o arquivo de inicialização fornece a configuração de hardware de `rebotarm_bringup/config`.

</TabItem>

</Ros2GuideTabs>

## Espaço de nomes do ROS2

O espaço de nomes padrão é:

```text
/rebotarm
```

Portanto, todos os tópicos, serviços e ações recebem o prefixo `/rebotarm`, por exemplo:

```text
/rebotarm/joint_states
/rebotarm/enable
/rebotarm/move_to_pose
```

Se você precisar de vários braços robóticos, poderá alterar o espaço de nomes na inicialização:

```bash
ros2 launch rebotarm_bringup bringup.launch.py model:=rs channel:=can0 arm_namespace:=right_arm
```

Nesse caso, `/rebotarm/joint_states` passa a ser `/right_arm/joint_states`.

## APIs comuns

### Tópicos de status

| API | Tipo | Descrição |
|---|---|---|
| `/rebotarm/joint_states` | `sensor_msgs/msg/JointState` | Posições, velocidades e esforços das juntas de 6 eixos, incluindo as juntas visuais da garra para o RViz |
| `/rebotarm/arm_status` | `rebotarm_msgs/msg/ArmStatus` | Modo de controle, estado de habilitação, máquina de estados e códigos de erro |
| `/rebotarm/joints/<joint>/state` | `rebotarm_msgs/msg/JointMotorState` | Estado do motor de uma única junta |
| `/rebotarm/gripper/state` | `rebotarm_msgs/msg/JointMotorState` | Estado do motor da garra |

Exemplos:

```bash
ros2 topic echo /rebotarm/joint_states --once
ros2 topic echo /rebotarm/arm_status --once
```

`--once` encerra após receber uma mensagem. O nó de controle publica `arm_status` a cada segundo e na inicialização ou em mudanças de estado, portanto, não são necessárias opções adicionais de QoS. Após recompilar o código-fonte alterado, reinicie o nó de controle. Se nenhuma saída for recebida, pressione `Ctrl+C` para interromper a verificação e confirme que o nó de controle no terminal A está em execução.

### Serviços

| API | Tipo | Descrição |
|---|---|---|
| `/rebotarm/enable` | `std_srvs/srv/Trigger` | Habilitar o braço robótico |
| `/rebotarm/disable` | `std_srvs/srv/Trigger` | Desabilitar o braço robótico |
| `/rebotarm/safe_home` | `std_srvs/srv/Trigger` | Retornar à posição inicial segura |
| `/rebotarm/set_zero` | `rebotarm_msgs/srv/SetZero` | Definir a posição zero para todas as juntas ou para uma única junta |
| `/rebotarm/move_to_pose_ik` | `rebotarm_msgs/srv/MoveToPoseIK` | Verificação prévia de IK e solução para as juntas de destino |
| `/rebotarm/gripper/set` | `rebotarm_msgs/srv/SetGripper` | Definir a posição do motor da garra em rad |
| `/rebotarm/gripper/open` | `rebotarm_msgs/srv/GripperCommand` | Abrir a garra de acordo com o valor configurado |
| `/rebotarm/gripper/close` | `rebotarm_msgs/srv/GripperCommand` | Fechar a garra de acordo com o valor configurado |
| `/rebotarm/gravity_compensation/start` | `std_srvs/srv/Trigger` | Iniciar a compensação de gravidade |
| `/rebotarm/gravity_compensation/stop` | `std_srvs/srv/Trigger` | Parar a compensação de gravidade |

### Ações

| API | Tipo | Descrição |
|---|---|---|
| `/rebotarm/move_to_pose` | `rebotarm_msgs/action/MoveToPose` | Movimento da pose do efetuador final |
| `/rebotarm/follow_joint_trajectory` | `control_msgs/action/FollowJointTrajectory` | Ponto de entrada compatível com a trajetória padrão das juntas |
| `/rebotarm/gripper/command` | `control_msgs/action/GripperCommand` | Ação padrão da garra |

## Exemplos de controle básico

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

### 1. Inicie o nó de controle e verifique seu estado

**Terminal A: inicie o nó de controle e mantenha-o em execução.** Ele processa continuamente solicitações de tópicos, serviços e ações. Se `bringup.launch.py` ou `driver.launch.py` já estiver em execução desde o início rápido, mantenha esse terminal aberto; não inicie um segundo driver para o mesmo braço.

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 launch rebotarm_bringup driver.launch.py model:=rs channel:=can0
```

Após aparecer `reBotArmController started`, mantenha o terminal A em execução e use outro terminal para os comandos seguintes.

**Terminal B: carregue o ambiente e verifique se as mensagens de estado chegam.**

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 topic echo /rebotarm/joint_states --once
ros2 topic echo /rebotarm/arm_status --once
```

Cada comando `--once` termina após uma mensagem. Continue com as etapas 2–5 no terminal B. Para monitorar continuamente, carregue o mesmo ambiente em um terminal adicional e execute `ros2 topic echo /rebotarm/joint_states`. Não é necessário um monitor contínuo de tópicos para enviar comandos; o driver no terminal A deve permanecer em execução.

O nó de controle habilita automaticamente o braço e inicia seu loop de controle após a conexão. Normalmente, `enabled` e `control_loop_active` em `arm_status` são ambos `true`, portanto não é necessária uma chamada manual a `/rebotarm/enable`. Se você desabilitou o braço anteriormente, primeiro confirme que nenhuma tarefa de trajetória, retorno à posição inicial ou compensação de gravidade está ativa e, em seguida, habilite-o novamente:

```bash
# Only needed to resume control after the arm was disabled
ros2 service call /rebotarm/enable std_srvs/srv/Trigger "{}"
```

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

### 2. Mover para uma pose do efetuador final

```bash
ros2 action send_goal /rebotarm/move_to_pose rebotarm_msgs/action/MoveToPose \
  "{target_pose: {position: {x: 0.30, y: 0.0, z: 0.30}, orientation: {x: 0.0, y: 0.0, z: 0.0, w: 1.0}}, duration: 2.0}"
```

A ação `move_to_pose` é executada pelo controlador de pose final do SDK. O modo de controle do braço B601-RS é definido como `mit` por padrão em `rebotarm_hardware.yaml`.

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
<div className="rebot-step-content">

### 3. Enviar um alvo para as juntas

```bash
ros2 action send_goal /rebotarm/follow_joint_trajectory \
  control_msgs/action/FollowJointTrajectory \
  "{trajectory: {joint_names: ['joint1','joint2','joint3','joint4','joint5','joint6'],
    points: [{positions: [0.1,0,0,0,0,0], time_from_start: {sec: 5}}]}}"
```

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
<div className="rebot-step-content">

### 4. Controlar a garra

```bash
ros2 service call /rebotarm/gripper/open rebotarm_msgs/srv/GripperCommand "{}"
ros2 service call /rebotarm/gripper/close rebotarm_msgs/srv/GripperCommand "{}"
```

Você também pode enviar uma posição explícita para o motor da garra:

```bash
ros2 service call /rebotarm/gripper/set rebotarm_msgs/srv/SetGripper "{position: 5.0}"
```

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">5</span>
<div className="rebot-step-content">

### 5. Retorno seguro à posição inicial e desabilitação

```bash
ros2 service call /rebotarm/safe_home std_srvs/srv/Trigger
ros2 service call /rebotarm/disable std_srvs/srv/Trigger
```

</div>
</section>

</div>

## Exemplos de demonstração

Mantenha o nó de controle em execução no terminal A e use o terminal B para os exemplos abaixo. Não repita o comando de inicialização quando um driver já estiver em execução. Em cada novo terminal, carregue primeiro o ambiente:

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
```

`MoveTo` e `MoveToPose` podem ser executados diretamente após a inicialização do nó de controle. `GravityCompensation` e `GripperControl` chamam `/rebotarm/enable` internamente; não habilite o braço manualmente antes de iniciá-los. Execute um exemplo por vez, aguardando a conclusão de cada um antes de iniciar outro.

### Exemplo de movimento das juntas

Controle as 6 juntas de uma só vez. A unidade é rad:

```bash
ros2 run rebotarmcontroller MoveTo -- \
  0.20 -0.20 -0.20 -0.20 0.10 -0.10 \
  --duration 8.0
```

Controle apenas uma junta:

```bash
ros2 run rebotarmcontroller MoveTo -- --joint joint3 --position -0.20 --duration 5.0
```

### Exemplo de pose do efetuador final

```bash
ros2 run rebotarmcontroller MoveToPose -- --x 0.30 --y 0.0 --z 0.30 --qw 1.0 --duration 2.0
```

### Exemplo de compensação de gravidade

```bash
ros2 run rebotarmcontroller GravityCompensation
```

O script primeiro chama `/rebotarm/enable` e depois inicia a compensação de gravidade. Ao pressionar `Ctrl+C`, ele chama `/rebotarm/safe_home` e, em seguida, `/rebotarm/disable`. `safe_home` encerra a compensação de gravidade antes de mover o braço para a posição inicial segura.

Se o nó de controle no terminal A for encerrado, o programa de compensação de gravidade no terminal B também será encerrado automaticamente. Ele também é encerrado se o sinal periódico de status estiver ausente por cerca de 3 segundos, sem enviar solicitações duplicadas de retorno à posição inicial ou desabilitação. Quando o RS já está em seu modo MIT padrão, a entrada na compensação de gravidade preserva o estado habilitado. O DM mantém seu procedimento existente de troca de modo ao mudar do modo de posição/velocidade para MIT.

Como alternativa, chame os serviços manualmente; não execute essa sequência junto com o script. Um nó de controle iniciado normalmente não precisa de outra solicitação de habilitação. Se ele tiver sido desabilitado, siga os exemplos de controle básico para habilitá-lo novamente primeiro.

```bash
ros2 service call /rebotarm/gravity_compensation/start std_srvs/srv/Trigger
ros2 service call /rebotarm/gravity_compensation/stop std_srvs/srv/Trigger
ros2 service call /rebotarm/safe_home std_srvs/srv/Trigger
ros2 service call /rebotarm/disable std_srvs/srv/Trigger
```

### Exemplo interativo da garra

```bash
ros2 run rebotarmcontroller GripperControl
```

Ao sair, o script fecha a garra e chama `/rebotarm/disable`. Habilite o braço novamente antes de enviar outros comandos manuais à garra. Executar esse script novamente habilita o braço internamente.

Após a inicialização, digite:

```text
o / open    Open the gripper
c / close   Close the gripper
q / quit    Quit
```

## Configuração

Os arquivos de configuração padrão estão localizados em:

```text
src/rebotarm_bringup/config/
```

| Arquivo | Descrição |
|---|---|
| `rebotarm_hardware.yaml` | Seleção de hardware da camada superior do ROS2 e substituições de parâmetros do SDK para B601-RS |
| `driver_params.yaml` | Exemplos de parâmetros do ROS |

O `default_model` no início de `rebotarm_hardware.yaml` pode ter `dm` como padrão. Se quiser que B601-RS seja o modelo padrão, altere-o para:

```yaml
default_model: rs
```

Após essa alteração, B601-RS será usado automaticamente quando `model:=...` não for informado explicitamente.

Parâmetros comuns de inicialização:

| Parâmetro | Padrão | Descrição |
|---|---|---|
| `hardware_config` | `rebotarm_hardware.yaml` integrado do bringup | Caminho da configuração de hardware da camada superior do ROS2 |
| `model` | `rs` | Este tutorial informa explicitamente `rs` para selecionar a configuração B601-RS |
| `channel` | `can0` | Canal SocketCAN |
| `joint_state_rate` | `100.0` | Taxa de publicação de `/rebotarm/joint_states` |
| `cmd_arbitration` | `reject` | Arbitragem de comandos de baixo nível das juntas do braço durante a execução de trajetórias, `reject` ou `preempt` |
| `arm_namespace` | `rebotarm` | Prefixo do namespace ROS |
| `frame_id` | `base_link` | Referencial da base do braço robótico |
| `ee_frame_id` | `gripper_end` | Referencial do efetuador final |
| `use_rviz` | `false` | Define se o RViz do bringup será iniciado |
| `disable_after_safe_home` | `true` | Controla se os motores são desabilitados após a conclusão do retorno seguro à posição inicial |

Configurações principais padrão para B601-RS em `rebotarm_hardware.yaml`:

| Item | Padrão |
|---|---|
| Canal de comunicação | `can0` |
| Modo de controle do braço | `mit` |
| Posição de abertura da garra | `5.0` |
| Posição de fechamento da garra | `0.0` |
| Ganho de saída da compensação de gravidade para as juntas 2/3 | `1.5` |

## Tópicos de comandos de baixo nível

O espaço de trabalho ROS2 também fornece tópicos de depuração de motores de baixo nível:

| API | Tipo | Descrição |
|---|---|---|
| `/rebotarm/joints/<joint>/cmd/mit` | `rebotarm_msgs/msg/JointMitCmd` | Comando bruto MIT para uma única junta |
| `/rebotarm/joints/<joint>/cmd/pos_vel` | `rebotarm_msgs/msg/JointPosVelCmd` | Comando bruto de posição e velocidade para uma única junta |
| `/rebotarm/gripper/cmd/mit` | `rebotarm_msgs/msg/JointMitCmd` | Comando bruto MIT da garra |
| `/rebotarm/gripper/cmd/pos_vel` | `rebotarm_msgs/msg/JointPosVelCmd` | Comando bruto de posição e velocidade da garra |

:::caution
Os tópicos de comandos de baixo nível destinam-se à depuração e a experimentos. Eles não realizam verificações de cinemática inversa, planejamento de trajetória ou validade do URDF. Para movimentos no nível da aplicação, prefira serviços e ações como `/move_to_pose`, `/follow_joint_trajectory` e `/gripper/set`.
:::

## MoveIt 2

MoveIt 2 é um framework de planejamento de movimento para braços robóticos. Aqui, ele é responsável principalmente pela cinemática inversa, verificação de colisões, planejamento e execução de trajetórias. O pacote de demonstração mantém os fluxos da aplicação separados do driver de baixo nível. Para mais detalhes, consulte a [documentação oficial do MoveIt 2](https://moveit.picknik.ai/main/index.html).

O conteúdo relacionado ao MoveIt está dividido em dois pacotes:

| Pacote | Finalidade |
|---|---|
| `rebotarm_moveit_config` | Modelo do robô, SRDF, cinemática, limites das juntas e configuração do controlador e do RViz |
| `rebotarm_moveit_demos` | Demonstrações de aplicações baseadas no MoveIt 2 |

O ambiente MoveIt usa hardware simulado por meio de `ros2_control` e `move_group` para planejamento e execução. Ele é adequado para validar o modelo, a cinemática inversa, o planejamento de trajetórias e o fluxo de demonstração no RViz.

Este repositório também oferece suporte a hardware real. Antes de conectar o hardware real, verifique se a configuração de posição zero do braço, as direções e os limites das juntas, os limites de velocidade e a faixa de abertura e fechamento da garra estão corretos, ou mantenha a configuração padrão do repositório.

### Configuração do ambiente MoveIt

Primeiro, verifique se o ambiente ROS2 está disponível. O comando a seguir instala as dependências para a `ROS_DISTRO` atualmente carregada:

```bash
sudo apt update
sudo apt install -y \
  ros-${ROS_DISTRO}-moveit \
  ros-${ROS_DISTRO}-moveit-configs-utils \
  ros-${ROS_DISTRO}-moveit-kinematics \
  ros-${ROS_DISTRO}-moveit-planners-ompl \
  ros-${ROS_DISTRO}-moveit-simple-controller-manager \
  ros-${ROS_DISTRO}-ros2-control \
  ros-${ROS_DISTRO}-ros2-controllers \
  ros-${ROS_DISTRO}-xacro
```

A configuração e as demonstrações do MoveIt estão incluídas neste espaço de trabalho. Após instalar as dependências, compile novamente o espaço de trabalho:

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
colcon build --symlink-install
source install/setup.bash
```

Verifique os pacotes do MoveIt e os pontos de entrada das demonstrações:

```bash
ros2 pkg list | grep rebotarm_moveit
ros2 pkg executables rebotarm_moveit_demos
```

As entradas esperadas incluem pelo menos:

```text
rebotarm_moveit_demos draw_square
rebotarm_moveit_demos pick_place
```

### Usar o MoveIt

O planejamento do MoveIt pode ser usado pela interface gráfica do RViz ou por meio da chamada de nós, tanto em simulação quanto em cenários reais.

<Ros2GuideTabs defaultValue="simulation" anchors={{ simulation: ['use-moveit-in-simulation'], hardware: ['use-moveit-with-rebotarm-hardware'] }}>

<TabItem value="simulation" label="Simulação">

#### Usar o MoveIt em simulação

O MoveIt usa a interface de hardware virtual do ros2_control para simulação no RViz:

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 launch rebotarm_moveit_config demo.launch.py model:=rs
```

Por padrão, isso inicia:

- `move_group`
- `robot_state_publisher`
- `ros2_control_node`
- `joint_state_broadcaster`
- `rebotarm_controller`
- `gripper_controller`
- RViz com o plugin MotionPlanning do MoveIt

O RViz abre automaticamente e carrega o modelo B601-RS. Você pode controlar o movimento pelo painel da interface gráfica à esquerda.

Para executar o ambiente MoveIt sem o RViz:

```bash
ros2 launch rebotarm_moveit_config demo.launch.py model:=rs use_rviz:=false
```

</TabItem>

<TabItem value="hardware" label="Braço físico">

#### Usar o MoveIt com o hardware reBotArm

Para cenários reais, inicie primeiro o nó de controle de hardware e depois o ambiente MoveIt para hardware real:

```bash
ros2 launch rebotarm_bringup driver.launch.py model:=rs channel:=can0
```

Em outro terminal:

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 launch rebotarm_moveit_config hardware.launch.py model:=rs
```

:::caution
Antes de executar qualquer demonstração em hardware real, certifique-se de que o espaço de trabalho do braço robótico esteja livre de pessoas e obstáculos, verifique primeiro a trajetória planejada no RViz e esteja pronto para parar o controlador a qualquer momento.
:::

</TabItem>

</Ros2GuideTabs>

#### Definir um objetivo e executar no RViz

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

Em `MotionPlanning` → `Planning`, defina `Start State` como `<current>` para planejar a partir do retorno atual das juntas. Se já estiver exibindo `<current>`, selecione `home`, volte para `<current>` e aguarde a atualização do estado.

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

Defina `Goal State` como `home` e abra `Joints` para ajustar o objetivo. Se `home` já estiver selecionado, escolha outra opção e selecione `home` novamente. **Confirme que o cabeçalho da tabela diz `Group joints of goal state` antes de editar.** Se disser `Group joints of start state`, você está editando o estado inicial; volte para `Planning` e selecione `Goal State` novamente.

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
<div className="rebot-step-content">

Para uma verificação inicial da simulação, defina apenas a junta de destino `joint1` como aproximadamente `10°` e deixe as outras juntas em zero. Os valores das juntas rotacionais no editor `Joints` usam graus; os estados e as trajetórias das juntas no ROS usam radianos.

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
<div className="rebot-step-content">

Clique em `Plan`, inspecione a prévia e clique em `Execute`. Se o estado do braço mudar após o planejamento, planeje novamente a partir do estado atual.

</div>
</section>

</div>

No plugin do RViz para ROS2 Humble, `Joints` edita o estado inicial ou de destino atualizado mais recentemente. Após definir `Start State` ou concluir a execução, confirme `Group joints of goal state` antes de editar novamente.

A esfera ciano e os anéis vermelho, verde e azul são controles de interação do efetuador final para planejamento manual. No painel `Displays` no canto inferior esquerdo, expanda `MotionPlanning` → `Planning Request`:

- **Arrastar o efetuador final manualmente:** desative `Query Start State` e ative `Query Goal State` para editar o objetivo.
- **Executar scripts de retângulo ou de pegar e posicionar:** desative `Query Start State` e `Query Goal State` para ocultar a esfera e os anéis. Ative `Query Goal State` novamente para retomar o arraste manual.
- **Manter o robô e o traçado visíveis:** mantenha `PlanningScene` e `RectangleTrace` ativados. Defina o tópico de `RectangleTrace` como `/draw_square/markers`. Se uma janela antiga do RViz não tiver a exibição do traçado, escolha `Add` → `By display type` → `MarkerArray` e defina seu `Topic` como `/draw_square/markers`, ou reinicie o MoveIt para carregar a configuração atualizada do RViz.

Se a execução informar `Invalid Trajectory: start point deviates from current robot state more than 0.05`, seguido de `failed or timeout reached`, o início da trajetória não corresponde ao retorno atual das juntas. Nesse erro, `expected` é o início da trajetória e `current` é o retorno, e não o objetivo final. Redefina o estado inicial, confirme que está editando o objetivo e planeje novamente. Aumentar os tempos limite de execução ou flexibilizar a tolerância do estado inicial não corrige essa divergência.

Use `demo.launch.py` para simulação ou o driver de hardware junto com `hardware.launch.py` para o braço real. Não execute os dois ambientes MoveIt ao mesmo tempo. Para inspecionar os publicadores de estado das juntas, execute:

```bash
ros2 topic info /joint_states --verbose
ros2 topic info /rebotarm/joint_states --verbose
```

### Executar a demonstração de desenho de quadrado

Este exemplo usa **simulação fictícia**: uma interface de hardware `ros2_control` simulada exibe o robô e seu movimento no RViz sem simular contato físico. A demonstração se conecta ao ambiente MoveIt em execução. `model:=rs` seleciona o modelo do robô; não seleciona simulação nem hardware real.

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

**1. Terminal A: inicie a simulação e mantenha-a em execução.** Se essa simulação já estiver em execução, não a inicie novamente:

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 launch rebotarm_moveit_config demo.launch.py model:=rs
```

Para ROS2 Humble, substitua `jazzy` por `humble` nestes comandos e nos seguintes. A demonstração só controla o braço real quando você inicia o driver de hardware e `hardware.launch.py` conforme descrito acima. Não execute os dois ambientes ao mesmo tempo.

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

**2. Terminal B: execute a demonstração do retângulo.** Após alterar o código da demonstração, execute `colcon build --symlink-install --packages-select rebotarm_moveit_demos rebotarm_moveit_config` no espaço de trabalho e carregue o ambiente novamente. Não é necessário clicar em `Plan` ou `Execute` no RViz:

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 launch rebotarm_moveit_demos draw_square.launch.py model:=rs
```

</div>
</section>

</div>

`draw_square` primeiro fecha a garra. Após confirmar o sucesso, ele redefine a posição do braço, passa pelos quatro cantos de um retângulo coplanar e retorna ao primeiro canto. Se a interface da garra estiver indisponível ou o fechamento falhar, a demonstração será interrompida.

No RViz, **a linha ciano fina é o retângulo de referência; a linha amarela é o movimento real de `gripper_tcp` amostrado a partir do TF**. O registro começa após o primeiro canto ser alcançado, excluindo os movimentos de redefinição e aproximação. Executar a demonstração novamente apaga o traçado anterior. A demonstração usa planejamento no espaço das juntas entre os cantos, portanto não há garantia de que o movimento real siga as quatro arestas retas de referência.

Os parâmetros padrão estão em:

```text
src/rebotarm_moveit_demos/config/draw_square_rs.yaml
```

Parâmetros comuns:

| Parâmetro | Descrição |
|---|---|
| `start_point` | Posição de redefinição das juntas antes do início da demonstração |
| `closed_gripper_position` | Posição simulada da junta de um lado da garra quando fechada, padrão `0.0` |
| `hardware_closed_gripper_position` | Posição do motor da garra física quando fechada, padrão `0.0`; verifique os limites do hardware antes de usar |
| `rectangle_center` | Centro do retângulo em `base_link` |
| `rectangle_width` / `rectangle_height` | Dimensões do retângulo em metros |
| `tcp_rpy` | Orientação do TCP, com a garra voltada para baixo por padrão |
| `tcp_yaw_offsets` | Valores alternativos de guinada para IK usados para evitar grandes rotações da junta 6 |

`draw_square` é útil para verificar se a IK, o planejamento de trajetória e a execução do MoveIt estão funcionando corretamente. Se o planejamento falhar, verifique primeiro se o estado inicial das juntas, o centro do retângulo, a orientação do TCP e os limites das juntas são adequados.

### Executar a demonstração de pegar e posicionar

Mantenha a simulação fictícia em execução no terminal A. Após a conclusão da demonstração do retângulo, execute o seguinte no terminal B. Mantenha `Query Goal State` e `Query Start State` desativados no RViz; não clique em `Plan` ou `Execute`.

Se você iniciou o driver de hardware e `hardware.launch.py` em vez disso, o mesmo comando controla o braço real. A demonstração de pegar e posicionar não inicia nem alterna entre os ambientes de simulação e de hardware:

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 launch rebotarm_moveit_demos pick_place.launch.py model:=rs
```

Os parâmetros padrão estão em:

```text
src/rebotarm_moveit_demos/config/pick_place_rs.yaml
```

Parâmetros comuns:

| Parâmetro | Descrição |
|---|---|
| `ready_point` | Posição de prontidão das juntas usada antes e depois de pegar e posicionar |
| `pick_position` | Posição do centro da base do objeto em `base_link` |
| `pick_tcp_rpy` / `place_tcp_rpy` | Orientação do TCP para pegar e posicionar |
| `object_dimensions` | Dimensões do objeto na cena de planejamento em metros |
| `max_gripper_width` | Abertura total máxima da garra, padrão `0.09m` |
| `open_gripper_position` / `grasp_gripper_position` / `closed_gripper_position` | Posições simuladas da junta de um lado da garra |
| `hardware_open_gripper_position` / `hardware_closed_gripper_position` | Posições de abertura e fechamento do motor da garra física |

Na simulação com hardware simulado, `pick_place` adiciona um objeto virtual à cena de planejamento. A anexação e a desanexação na cena fazem o objeto acompanhar a garra; isso não simula contato físico nem força de preensão.

`pick_place` abre a garra, move-se até a pose de coleta, fecha a garra, move-se até a pose de posicionamento e solta o objeto. As posições simuladas da articulação da garra e as posições do motor da garra no hardware real são parâmetros diferentes. Antes de executar no hardware real, confirme o sentido e os limites de abertura e fechamento da garra.

### Arquivos de configuração do MoveIt

| Arquivo | Descrição |
|---|---|
| `rebotarm_moveit_config/config/rebotarm_rs.urdf.xacro` | Modelo do robô B601-RS usado pelo MoveIt, incluindo a garra e `gripper_tcp` |
| `rebotarm_moveit_config/config/rebotarm_rs.ros2_control.xacro` | Descrição do hardware simulado do ros2_control para simulação |
| `rebotarm_moveit_config/config/rebotarm_rs.srdf` | Grupos do MoveIt, efetuador final, estados padrão e configuração semântica |
| `rebotarm_moveit_config/config/kinematics.yaml` | Configuração do solucionador de cinemática inversa |
| `rebotarm_moveit_config/config/joint_limits.yaml` | Limites das articulações usados pelo planejamento do MoveIt |
| `rebotarm_moveit_config/config/ompl_planning.yaml` | Parâmetros do planejador OMPL |
| `rebotarm_moveit_config/config/moveit_controllers.yaml` | Configuração do controlador de execução de trajetórias do MoveIt para simulação |
| `rebotarm_moveit_config/config/moveit_hardware_controllers.yaml` | Configuração do controlador de execução de trajetórias do MoveIt para hardware real |
| `rebotarm_moveit_config/config/ros2_controllers.yaml` | Configuração do controlador ros2_control para simulação |
| `rebotarm_moveit_config/config/initial_positions.yaml` | Posições iniciais das articulações para o hardware simulado |
| `rebotarm_moveit_demos/config/draw_square_rs.yaml` | Parâmetros da demonstração de desenho de um quadrado |
| `rebotarm_moveit_demos/config/pick_place_rs.yaml` | Parâmetros da demonstração de coleta e posicionamento |

## Perguntas frequentes

### O que preciso para usar o ROS 2 com o reBot Arm B601-RS?

Use um computador compatível com Ubuntu, o espaço de trabalho ROS 2 da Seeed Studio e uma conexão SocketCAN para o braço físico. Este guia usa o ROS 2 Jazzy no Ubuntu 24.04 como configuração principal e o ROS 2 Humble no Ubuntu 22.04 como referência.

### Posso experimentar o MoveIt 2 antes de conectar o reBot Arm B601-RS?

Sim. O espaço de trabalho oficial inclui um modelo do robô B601-RS e uma configuração de simulação do MoveIt 2 para planejamento no RViz. Use a [configuração de hardware](#usar-MoveIt-com-hardware-rebotarm) separada quando estiver pronto para executar trajetórias no braço físico.

[Veja a configuração de simulação do MoveIt 2](#usar-MoveIt-em-simulação)

### 1. `socketcan write failed: Network is down` aparece na inicialização

Isso significa que a interface CAN ainda não foi ativada. Primeiro, verifique a interface:

```bash
ip -details link show can0
```

Reinicie a CAN:

```bash
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can0 up
```

### 2. `can0` não pode ser encontrado

Primeiro, confirme se o adaptador CAN está conectado e verifique o nome da interface:

```bash
ip -br link
```

Se você usa PCAN-USB:

```bash
sudo modprobe peak_usb
ip -br link
```

Se o nome da interface não for `can0`, substitua `channel` ao iniciar:

```bash
ros2 launch rebotarm_bringup bringup.launch.py model:=rs channel:=can1
```

### 3. O modelo do robô não é exibido no RViz

Verifique o seguinte:

- Se o ambiente do espaço de trabalho foi carregado: `source install/setup.bash`
- Se `Fixed Frame` está definido como `base_link`
- Se `robot_state_publisher` foi iniciado corretamente
- Se o caminho da malha URDF é `package://rebotarm_bringup/description/...`

Se o modelo for exibido, mas a visualização não for adequada, altere o tipo de visualização para `Move Camera` no painel `Views` do RViz, defina `Target Frame` como `base_link` e ajuste `Distance`.

### 4. O planejamento do MoveIt falha

Se a demonstração exibir `MoveIt planning failed`, verifique o seguinte:

- Confirme se `demo.launch.py` ou `hardware.launch.py` foi iniciado e se `move_group` está funcionando corretamente.
- Confirme se o estado atual das articulações está atualizado e se `/joint_states` ou `/rebotarm/joint_states` está sendo publicado normalmente.
- Confirme se o ponto de destino está dentro do espaço de trabalho alcançável e se a orientação de destino não faz o punho ou a garra colidir com o corpo do braço.
- Confirme se os limites das articulações e de velocidade em `joint_limits.yaml` correspondem ao braço robótico atual.
- Primeiro, planeje manualmente no plugin MotionPlanning do RViz. Execute a demonstração somente após confirmar que o caminho está livre de colisões.

### 5. Aparece um aviso de porta SHM do FastDDS

Se o terminal mostrar algo como:

```text
[RTPS_TRANSPORT_SHM Error] Failed init_port fastrtps_port7002: open_and_lock_file failed
```

Isso geralmente é causado por arquivos de bloqueio de memória compartilhada do FastDDS deixados após o encerramento anormal de um processo ROS2 anterior. Se os serviços e as ações ainda responderem normalmente, esse aviso geralmente não afeta o controle.

Para fazer a limpeza, primeiro interrompa os processos ROS2 relacionados e execute:

```bash
pkill -f ros2
pkill -f reBotArmController
rm -f /dev/shm/fastrtps_port*
```

Se quiser ignorar temporariamente o transporte por memória compartilhada, defina o seguinte antes de iniciar o ROS2:

```bash
export FASTDDS_BUILTIN_TRANSPORTS=UDPv4
```

### 6. E se eu usar o Humble?

Usuários do Humble podem seguir o mesmo fluxo de trabalho, substituir `jazzy` por `humble` nos comandos e instalar as dependências correspondentes de acordo com a documentação oficial do Humble. Após trocar de distribuição do ROS2, execute `colcon build` novamente.

### 7. `pinocchio` não pode ser encontrado

Se um nó ou comando de verificação informar:

```text
ModuleNotFoundError: No module named 'pinocchio'
```

Primeiro, verifique se o pacote Pinocchio para sua distribuição do ROS2 está instalado:

```bash
sudo apt install -y ros-${ROS_DISTRO}-pinocchio
```

Em seguida, verifique se o ambiente ROS2 foi carregado no terminal atual:

```bash
source /opt/ros/${ROS_DISTRO}/setup.bash
python3 -c "import pinocchio; print(pinocchio.__version__)"
```

Se ainda não for possível encontrá-lo, verifique se o caminho de busca atual do Python contém o caminho dos pacotes Python do ROS2:

```bash
python3 -c "import sys; print('\n'.join(sys.path))"
```

Após carregar o ambiente do Jazzy, você deverá ver um caminho semelhante a `/opt/ros/jazzy/lib/python3.12/site-packages`. Se você usa o Humble, substitua `jazzy` por `humble` nos comandos.

## Contato

- Suporte técnico: [Abra uma issue](https://github.com/Seeed-Projects/reBotArmController_ROS2/issues)
- Repositório do projeto: [Espaço de trabalho oficial ROS 2 do reBot Arm](https://github.com/Seeed-Projects/reBotArmController_ROS2)
- Fórum: [Fórum da Seeed Studio](https://forum.seeedstudio.com/)

## Referências

- [Guia de início rápido do reBot Arm B601-RS](https://wiki.seeedstudio.com/pt-br/rebot_b601_rs_getting_started/)
- [Documentação do ROS2 Humble](https://docs.ros.org/en/humble/)
- [Documentação do ROS2 Jazzy](https://docs.ros.org/en/jazzy/)
- [reBotArm_control_py](https://github.com/Seeed-Projects/reBotArm_control_py)
- [Documentação do MoveIt 2](https://moveit.picknik.ai/main/index.html)

</div>
