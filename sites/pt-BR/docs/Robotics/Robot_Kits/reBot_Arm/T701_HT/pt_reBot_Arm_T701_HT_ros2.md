---
title: SDK ROS 2 do reBot Arm T701 HT
sidebar_label: SDK ROS 2
toc_max_heading_level: 2
description: Instale o SDK ROS 2 do T701-HT no Ubuntu 22.04 com ROS 2 Humble, use o RViz2 e exemplos de simulação cinemática ou de hardware e controle os braços por meio de tópicos, serviços e uma ação de trajetória.
keywords:
  - reBot
  - T701 HT
  - ROS 2
  - Humble
  - RViz2
  - QP IK
slug: /rebot_t701_ht_ros2
image: https://raw.githubusercontent.com/Welt-liu/T701_ROS2_SDK/main/assets/docs/rviz_overview.png
translation:
  skip: [zh-CN]
last_update:
  date: 12/03/2026
  author: liujunjie
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# SDK ROS 2 do reBot Arm T701 HT

<div className="rebot-page">

<div align="center">
  <img
    width={800}
    height={586}
    style={{ height: 'auto', aspectRatio: '800 / 586', objectFit: 'contain', backgroundColor: '#000' }}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp"
    alt="reBot Arm T701 HT bimanual robot"
  />
</div>

<GitHubStarButton
  owner="Welt-liu"
  repo="T701_ROS2_SDK"
  fallbackCount={0}
  ariaLabel="Star T701-HT ROS 2 SDK on GitHub"
/>

O SDK ROS 2 do T701-HT oferece controle de juntas, trajetórias multiponto, cinemática inversa QP, controle da garra, retorno à posição inicial e freio por amortecimento. Comece com o RViz2 e os exemplos sem conectar um robô; depois, passe para o hardware e envie comandos dos seus próprios nós ROS 2.

O [repositório do SDK](https://github.com/Welt-liu/T701_ROS2_SDK) inclui código-fonte, o modelo, pacotes wheel de dependências e arquivos README em chinês e inglês. Execute todos os comandos desta página no **diretório raiz `T701_ROS2_SDK`**, que contém `start.sh`.

:::note[Instale separadamente do SDK Python]

Este capítulo usa o Python 3.10 do sistema e o `.venv` do SDK; não é necessário ativar o ambiente Conda `t701-ht` do Guia de início rápido. Execute apenas um SDK por vez com uma placa de comunicação. As páginas existentes sobre [Pinocchio](https://wiki.seeedstudio.com/pt-br/rebot_t701_ht_pinocchio/) e [Teleoperação por VR](https://wiki.seeedstudio.com/pt-br/rebot_t701_ht_vr/) descrevem exemplos do SDK Python. Este pacote ROS 2 não inclui um receptor de entrada VR, MoveIt, um plugin `ros2_control` ou simulação física no Gazebo.

:::

<section className="section-card">

## Instalação e compilação

### Instale as dependências do sistema

| Item do ambiente | Requisito |
| --- | --- |
| Sistema operacional | Ubuntu 22.04 |
| Versão do ROS | ROS 2 Humble |
| Python | Python 3.10 do sistema com o `.venv` do SDK |
| Arquitetura do processador | Linux x86_64 ou ARM64 |
| Bibliotecas de modelo e numéricas | Pinocchio e FCL do apt, além de NumPy 1.x; necessários para simulação e hardware |

Configure o repositório ROS usando as [instruções oficiais de instalação do ROS 2 Humble](https://docs.ros.org/en/humble/Installation/Ubuntu-Install-Debs.html) e instale as dependências:

```bash
sudo apt update
sudo apt install python3-venv python3-pip python3-pytest \
  python3-colcon-common-extensions python3-numpy python3-scipy python3-yaml \
  python3-jinja2 python3-joblib \
  ros-humble-desktop ros-humble-control-msgs ros-humble-diagnostic-msgs \
  ros-humble-pinocchio ros-humble-hpp-fcl
```

Pinocchio e FCL fornecem cinemática, cálculo da gravidade e verificações de colisão de malhas. Ambos são necessários para simulação e hardware. Use as bibliotecas de modelo do apt e o NumPy 1.x descritos aqui, em vez de reutilizar o ambiente Conda do SDK Python.

### Obtenha o SDK

```bash
git clone https://github.com/Welt-liu/T701_ROS2_SDK.git
cd T701_ROS2_SDK
```

### Crie o ambiente e compile

```bash
python3.10 -m venv --system-site-packages .venv
.venv/bin/python -m pip install \
  'numpy>=1.23,<2' 'scipy>=1.9,<2' 'PyYAML>=6,<7' 'osqp>=1,<2' pytest
./build.sh
```

`build.sh` e `start.sh` carregam o ROS 2 Humble e este espaço de trabalho. Após a configuração inicial, use `start.sh` para a operação diária. Recrie `.venv` e compile novamente após mover o diretório ou copiá-lo para outro computador. A simulação não precisa do SDK do motor; consulte a aba **Conectar hardware** abaixo para instalá-lo.

</section>

<section className="section-card">

## Escolha um modo de execução

| Comparação | Simulação `sim` | Hardware `real` |
| --- | --- | --- |
| Conexão do robô | Não é necessário robô nem placa de comunicação | Ligue o robô e conecte a placa de comunicação |
| SDK do motor | Não é necessário | Instale o pacote wheel para a arquitetura do seu computador |
| Movimento habilitado na inicialização | Habilitado automaticamente | Desabilitado por padrão; verifique o retorno antes de habilitar |
| Domínio de comunicação padrão | `20` | `21` |

Abra dois terminais: **mantenha o driver em execução no terminal A e execute os exemplos no terminal B**. Ambos os terminais devem estar no diretório raiz do SDK e usar o mesmo prefixo `sim` ou `real`. Escolha os exemplos necessários e execute um de cada vez.

<Tabs defaultValue="sim" groupId="t701-ros2-mode">
<TabItem value="sim" label="Simulação e RViz2">

Não é necessário conectar um robô. A simulação atualiza os estados das juntas a partir dos comandos para exibir o modelo e praticar o uso da interface ROS. Ela não simula dinâmica, contato ou queda sob a ação da gravidade.

### Terminal A: inicie a simulação

```bash
./start.sh sim arms:=dual
```

Mantenha este terminal em execução. Defina o Fixed Frame do RViz2 como `base_link`; o modelo deve ser atualizado durante os exemplos. Para usar um braço, feche o driver atual e substitua `arms:=dual` por `arms:=left` ou `arms:=right`.

A simulação de dois braços usa `T701-HT-gripper.urdf` por padrão para exibir o movimento dos dedos. A simulação de um braço usa o modelo original por padrão; adicione `gripper_model:=true` para habilitar dedos móveis, por exemplo, `./start.sh sim arms:=left gripper_model:=true`. Use `gripper_model:=false` para selecionar o modelo original.

### Terminal B: leia o estado

```bash
./start.sh sim demo --mode state --duration 5
```

Leia uma vez a posição, a velocidade e o torque das juntas e a pose da ferramenta esquerda:

```bash
./start.sh sim topic echo /t701_ht/motor_states --once
./start.sh sim topic echo /t701_ht/left_tool_pose --once
```

### Terminal B: execute exemplos de movimento

| Exemplo | Comportamento esperado | Parâmetros e seleção de braço |
| --- | --- | --- |
| Movimento de junta | J1 de cada braço selecionado se move para frente e para trás a partir da posição atual | Amplitude de `0.10 rad` durante `5 s` |
| Trajetória multiponto | Executa quatro pequenos segmentos de trajetória a partir da posição atual | Tempo de movimento de `8 s` |
| Cinemática inversa QP | Gera um alvo próximo para a ferramenta a partir da pose atual, calcula a solução e verifica a chegada medida | O exemplo usa o braço esquerdo; use `--side right` com o braço direito ou ambos os braços selecionados pelo driver |
| Controle da garra | Define um alvo para o motor da garra; o modelo com dedos móveis exibe a abertura e o fechamento no RViz2 | Alvo esquerdo de `0.4 rad`, observado por `5 s` por padrão; use `--side right` para a garra direita |

Cada bloco de comandos abaixo executa um exemplo.

**Movimento de junta**

```bash
./start.sh sim demo --mode enable
./start.sh sim demo --mode joint --duration 5 --amplitude 0.10
```

**Trajetória multiponto**

```bash
./start.sh sim demo --mode enable
./start.sh sim demo --mode trajectory --duration 8 --amplitude 0.10
```

**Cinemática inversa QP**

```bash
./start.sh sim demo --mode enable
./start.sh sim demo --mode ik --side left
```

**Controle da garra**

:::info[Visualização dos dedos e escopo da simulação]

A simulação de dois braços exibe o movimento dos dedos no RViz2 por padrão. As posições das juntas dos dedos também estão disponíveis em `/joint_states`. A visualização mapeia linearmente ângulos do motor da garra de `0–2.2 rad` para um deslocamento de `0–50 mm` por dedo; use `--gripper 2.2` para demonstrar a abertura completa. Os quatro dedos móveis servem apenas para visualização e são excluídos das verificações de colisão. A simulação não modela contato nem preensão, portanto não pode verificar o desempenho real de preensão.

:::

```bash
./start.sh sim demo --mode enable
./start.sh sim demo --mode gripper --side left --gripper 0.4
```

O exemplo da garra observa o estado por 5 segundos por padrão antes de solicitar o retorno à posição inicial; use `--duration` para alterar o tempo de observação. Esses exemplos de movimento retornam as sete juntas e a garra de cada braço selecionado pelo driver à posição zero e, em seguida, aplicam o freio por amortecimento. Habilite o controle antes de cada novo exemplo. Os valores de `--duration` para juntas e trajetórias não incluem o tempo final de retorno à posição inicial.

### Terminal B: retorne à posição inicial e pare

Para solicitar um retorno à posição zero separadamente:

```bash
./start.sh sim demo --mode enable
./start.sh sim demo --mode home
```

Para interromper imediatamente o movimento simulado e desabilitar o controle:

```bash
./start.sh sim demo --mode stop
```

</TabItem>
<TabItem value="real" label="Conectar hardware">

Siga o [Guia de início rápido](https://wiki.seeedstudio.com/pt-br/rebot_t701_ht_getting_started/) para montar e ligar o robô e verificar suas posições zero. Este capítulo usa o diretório e a configuração separados do SDK ROS 2.

:::warning[Primeira execução no hardware]

Fixe o robô, remova qualquer carga e desobstrua sua área de movimento e o caminho de retorno à posição zero. Comece com um braço e supervisione a execução. Verifique o retorno após iniciar o driver e antes de habilitar o movimento.

:::

### Instale o SDK do motor

Escolha um comando para a arquitetura do seu computador. Instale-o apenas uma vez.

Linux x86_64, Python 3.10:

```bash
.venv/bin/python -m pip install hardware_wheels/hightorque_robot-1.2.0-cp310-cp310-linux_x86_64.whl
```

Linux ARM64, Python 3.10:

```bash
.venv/bin/python -m pip install hardware_wheels/hightorque_robot-1.0.0-cp310-cp310-linux_aarch64.whl
```

### Verifique a fiação e as portas seriais

| Conexão | Porta |
| --- | --- |
| Braço esquerdo | CAN1 na placa de comunicação |
| Braço direito | CAN2 na placa de comunicação |
| Computador | Conexão USB à placa de comunicação |

Verifique a identidade USB da placa e defina `board_serial` em `src/t701_ht_description/config/serial_binding.yaml` com seu número de série real. O driver identifica as portas pela identidade da placa, portanto alterações na enumeração ACM não exigem mudanças manuais na configuração.

```bash
ls -l /dev/serial/by-id/
ls -l /dev/ttyACM*
id -nG
```

Se seu usuário não estiver no grupo `dialout`, execute o comando a seguir, encerre a sessão da área de trabalho e entre novamente:

```bash
sudo usermod -aG dialout "$USER"
```

### Terminal A: inicie o driver de hardware

Use o braço esquerdo na primeira execução:

```bash
./start.sh real arms:=left
```

Use `arms:=right` para o braço direito ou `arms:=dual` para ambos. Feche o driver atual antes de alterar a seleção de braços. Na inicialização, o retorno é lido com o movimento desabilitado por padrão; mantenha o terminal A em execução.

O hardware usa `T701-HT-gripper.urdf` por padrão. O RViz2 estima o deslocamento dos dedos a partir do retorno do motor da garra usando um mapeamento de visualização não calibrado; isso não é uma medição da largura de abertura física. Adicione `gripper_model:=false` ao comando de inicialização para selecionar o modelo original.

### Terminal B: verificar o feedback

```bash
./start.sh real demo --mode state --duration 5
./start.sh real topic echo /t701_ht/motor_states --once
./start.sh real topic echo /diagnostics --once
```

Verifique o feedback das juntas e os diagnósticos do braço selecionado antes de executar um exemplo de movimento. Use o exemplo da garra abaixo para observar a resposta física da garra.

### Terminal B: executar exemplos de movimento

| Exemplo | Comportamento esperado | Parâmetros e seleção de braço |
| --- | --- | --- |
| Movimento de junta | J1 de cada braço selecionado se move para frente e para trás a partir da posição atual | Amplitude de `0.10 rad` durante `5 s` |
| Trajetória multiponto | Executa quatro pequenos segmentos de trajetória a partir da posição atual | Tempo de movimento de `8 s` |
| Cinemática inversa QP | Gera um alvo próximo para a ferramenta a partir da pose atual, resolve-o e verifica a chegada medida | O exemplo usa o braço esquerdo; use `--side right` com o braço direito ou ambos os braços selecionados pelo driver |
| Controle da garra | Define um alvo para o motor da garra e observa sua resposta | Alvo esquerdo de `0.4 rad`, observado por `5 s` por padrão; use `--side right` para a garra direita |

Cada bloco de comandos abaixo executa um exemplo.

**Movimento de junta**

```bash
./start.sh real demo --mode enable
./start.sh real demo --mode joint --duration 5 --amplitude 0.10
```

**Trajetória multiponto**

```bash
./start.sh real demo --mode enable
./start.sh real demo --mode trajectory --duration 8 --amplitude 0.10
```

**Cinemática inversa QP**

```bash
./start.sh real demo --mode enable
./start.sh real demo --mode ik --side left
```

**Controle da garra**

```bash
./start.sh real demo --mode enable
./start.sh real demo --mode gripper --side left --gripper 0.4
```

Ao terminar, esses exemplos de movimento retornam as juntas e garras de todos os braços selecionados pelo driver à posição zero e, em seguida, aplicam a frenagem por amortecimento. Ative o controle novamente antes de cada novo exemplo. Os tempos de movimento de junta e trajetória não incluem o retorno à posição inicial.

### Terminal B: retornar à posição inicial e parar

Para solicitar um retorno à posição zero separadamente:

```bash
./start.sh real demo --mode enable
./start.sh real demo --mode home
```

Para solicitar imediatamente a frenagem por amortecimento dos motores e desativar o controle sem seguir o caminho de retorno à posição inicial:

```bash
./start.sh real demo --mode stop
```

</TabItem>
</Tabs>

| Parâmetro | Finalidade | Intervalo ou comportamento |
| --- | --- | --- |
| `arms` | Seleciona os braços na inicialização do driver para movimento de junta, trajetórias multiponto e retorno à posição inicial | `left`, `right` ou `dual` |
| `--side` | Seleciona o lado para cinemática inversa ou controle da garra | `left` ou `right`; o driver deve ter iniciado esse lado |
| `--amplitude` | Amplitude dos exemplos de junta e trajetória | `(0, 0.20]` rad |
| `--gripper` | Alvo do ângulo do motor da garra | `[-0.2, 2.2]` rad |
| `--duration` | Tempo de movimento de junta e trajetória ou tempo de observação do estado e da garra | Os tempos de junta e trajetória não incluem o retorno final à posição inicial. A cinemática inversa termina com base nas verificações de chegada, e não nessa duração |

No modo de dois braços, o movimento de junta é executado em ambos os braços simultaneamente, com o sinal de J1 do braço direito invertido. Durante o exemplo de cinemática inversa, o outro braço mantém sua posição atual.

</section>

<section className="section-card">

## RViz2 e operação sem interface gráfica

<div className="image-frame">

![Modelo e referenciais de coordenadas do T701-HT ROS 2 SDK no RViz2](https://raw.githubusercontent.com/Welt-liu/T701_ROS2_SDK/main/assets/docs/rviz_overview.png)

</div>

| Configuração do RViz2 | Valor ou ação | Finalidade |
| --- | --- | --- |
| Fixed Frame | `base_link` | Usa a base do robô como referencial de exibição |
| TF | Ativar | Exibe os referenciais de coordenadas |
| RobotModel → Collision Enabled | Ativar | Exibe as malhas de colisão |

O modo de hardware usa o feedback medido das juntas; a simulação usa estados simulados das juntas.

Em um computador sem ambiente gráfico, inicie o driver no terminal A sem o RViz2:

```bash
./start.sh sim arms:=dual rviz:=false
```

Para hardware, use `./start.sh real arms:=left rviz:=false`. Com o driver já em execução, abra o RViz2 separadamente em outro terminal:

```bash
./start.sh sim run rviz2 rviz2 -d src/t701_ht_ros2/config/t701_ht.rviz
```

Use o prefixo `real` para hardware. Se o GLX/OpenGL falhar, feche o driver original e reinicie com `T701_HT_SOFTWARE_RENDERING=1 ./start.sh sim` ou com o comando `real` correspondente.

Quando o driver e o RViz2 forem executados em computadores separados, use o mesmo modo do SDK e domínio de comunicação em ambos. Defina `export ROS_LOCALHOST_ONLY=0` antes da inicialização e permita a comunicação DDS na rede local. Inicie apenas um driver.

</section>

<section className="section-card">

## Conecte seu programa ROS 2

### Interfaces comuns

| Interface | Tipo de mensagem | Finalidade |
| --- | --- | --- |
| `/joint_states` | `sensor_msgs/msg/JointState` | Estado em coordenadas URDF para TF e RViz2 |
| `/t701_ht/motor_states` | `sensor_msgs/msg/JointState` | Posição, velocidade e torque das juntas em coordenadas dos motores |
| `/t701_ht/joint_command` | `sensor_msgs/msg/JointState` | Alvos completos das juntas para os braços selecionados |
| `/t701_ht/follow_joint_trajectory` | `control_msgs/action/FollowJointTrajectory` | Trajetórias multiponto, feedback, resultados e cancelamento |
| `/t701_ht/left_tool_pose`, `/t701_ht/right_tool_pose` | `geometry_msgs/msg/PoseStamped` | Poses medidas das ferramentas |
| `/t701_ht/left_target_pose`, `/t701_ht/right_target_pose` | `geometry_msgs/msg/PoseStamped` | Alvos QP das ferramentas |
| `/t701_ht/left_gripper`, `/t701_ht/right_gripper` | `std_msgs/msg/Float64` | Alvos de ângulo dos motores das garras |
| `/t701_ht/home`, `/t701_ht/stop` | `std_srvs/srv/Trigger` | Solicita o retorno à posição inicial ou a frenagem imediata por amortecimento |
| `/t701_ht/set_enabled` | `std_srvs/srv/SetBool` | Ativa ou desativa o movimento |
| `/diagnostics` | `diagnostic_msgs/msg/DiagnosticArray` | Modo, estado de ativação, objetivo ativo e erros |

O modo de um braço cria apenas as interfaces de ferramenta e garra do lado selecionado. A posição, a velocidade e o torque dos motores usam rad, rad/s e N·m; as posições das ferramentas usam metros.

:::note[Coordenadas dos motores e do modelo]

Os comandos de junta usam `left_joint1` até `left_joint7` e `right_joint1` até `right_joint7`. `/joint_states` usa nomes URDF, como `A_l_joint1_link`, com os sinais dos eixos já convertidos; não o envie sem alterações como comando de motor. Cada comando de junta deve incluir todas as juntas selecionadas pelo driver: 14 juntas no modo de dois braços.

:::

### Enviar um alvo de junta

Este exemplo requer um **driver de simulação do braço esquerdo**. Feche o driver atual e execute no terminal A:

```bash
./start.sh sim arms:=left
```

Envie um alvo de sete eixos a partir do terminal B. O tempo padrão de transição suave é de 2 segundos:

```bash
./start.sh sim demo --mode enable
./start.sh sim topic pub --once /t701_ht/joint_command sensor_msgs/msg/JointState \
  '{name: [left_joint1, left_joint2, left_joint3, left_joint4, left_joint5, left_joint6, left_joint7], position: [0.10, 0, 0, 0, 0, 0, 0]}'
```

Os alvos enviados diretamente por tópicos e as ações de trajetória mantêm suas posições finais após a conclusão. Execute `./start.sh sim demo --mode home` quando quiser retornar à posição zero. Consulte os [comandos ROS padrão no README do SDK](https://github.com/Welt-liu/T701_ROS2_SDK/blob/main/README_EN.md) para ver exemplos completos de dois braços, ações de trajetória e mensagens de pose QP.

Os alvos de pose são expressos em `base_link`, com quatérnios normalizados na ordem x, y, z, w. Apenas uma tarefa de movimento é executada por vez; essa interface não recebe diretamente alvos contínuos de teleoperação em alta frequência.

</section>

<section className="section-card">

## Parâmetros de inicialização e desligamento

| Parâmetro | Padrão | Descrição |
| --- | --- | --- |
| `arms` | `dual` | `left`, `right` ou `dual` |
| `gripper_model` | `auto` | Usa dedos móveis por padrão no hardware e na simulação de dois braços; `true` os ativa explicitamente e `false` seleciona o modelo original |
| `gravity_model` | `auto` | A compensação antecipada da gravidade no hardware segue o modelo de controle por padrão; selecione explicitamente `standard` ou `gripper` para substituir essa configuração |
| `rviz` | `true` | Inicia o RViz2 |
| `state_rate` | `50.0` | Taxa de controle e publicação de estado, de 5 a 100 Hz |
| `enable_on_start` | `false` | Ativa o movimento na inicialização do hardware; a simulação o ativa automaticamente |

Reinicie o driver após alterar os parâmetros. Executar `./start.sh` sem argumentos inicia a simulação, e os exemplos verificam o modo do driver.

| Modo | Domínio de comunicação padrão | Variável de ambiente para personalização |
| --- | --- | --- |
| Simulação | `20` | `T701_HT_SIM_DOMAIN_ID` |
| Hardware | `21` | `T701_HT_REAL_DOMAIN_ID` |

Para vários robôs, defina valores correspondentes para as variáveis de ambiente nos terminais relevantes. Os valores de simulação e hardware devem ser diferentes e estar no intervalo de 0 a 232.

| Acionador | Comportamento do driver | Observações |
| --- | --- | --- |
| Conclusão de um exemplo de junta, trajetória, cinemática inversa ou garra | Retorna à posição inicial, aplica a frenagem por amortecimento e desativa o movimento | Reative antes do próximo movimento |
| Primeiro Ctrl+C no terminal B | Solicita o encerramento do movimento atual e o retorno à posição inicial | Mantenha o terminal A em execução até que as ações de desligamento terminem |
| Ctrl+C no terminal A | Retorna à posição inicial e freia antes de sair, quando as condições permitem | O controle deve estar ativado, o feedback deve ser válido e o caminho de retorno à posição inicial deve ter sido verificado |
| Segunda interrupção | Solicita imediatamente a frenagem por amortecimento | Para de aguardar o retorno à posição inicial |
| Parada ou desativação explícita | Solicita imediatamente a frenagem por amortecimento | Não segue o caminho de retorno à posição inicial |
| Cancelamento de trajetória | Encerra a trajetória original e solicita o retorno à posição inicial | Confirme a conclusão do retorno à posição inicial pelo estado real |

Uma resposta `success: true` do serviço de retorno à posição inicial significa que a solicitação foi aceita. Confirme a conclusão por meio de `home_phase=complete` para a tarefa correspondente em `/diagnostics` ou use `demo --mode home` para aguardar o resultado. `mode=braked` por si só não confirma que o retorno à posição inicial foi bem-sucedido, pois uma parada explícita também entra nesse estado.

Antes de enviar o comando de frenagem por amortecimento, o driver confirma que cada articulação do braço tem um erro de posição de no máximo `0.040 rad` e uma velocidade absoluta de no máximo `0.080 rad/s`, e que as garras chegaram à posição desejada. O envio bem-sucedido do comando de frenagem conclui o retorno à posição inicial e desabilita o movimento; uma falha no envio informa que o retorno à posição inicial falhou. Os alvos, ângulos medidos, erros e velocidades de cada articulação estão disponíveis em `/diagnostics`. As articulações ainda podem se mover sob a ação da gravidade no modo de amortecimento.

As verificações geométricas padrão abrangem a autocolisão dos braços selecionados, colisões com o corpo e colisões entre braços no modo de dois braços. Com o modelo de garra, as verificações abrangem o corpo, os braços e as carcaças dos punhos, excluindo os quatro dedos móveis. O modo de braço único não verifica o outro braço. Cabos e obstáculos externos também não são abrangidos pelas verificações, e as verificações discretas de malha não representam uma distância de parada medida. Feedback inválido, uma trajetória de retorno à posição inicial rejeitada ou falha ao atingir zero gera um erro e uma tentativa de frenagem, em vez de informar que o retorno à posição inicial foi bem-sucedido.

</section>

<section className="section-card">

## Solução de problemas

| Sintoma | Ação |
| --- | --- |
| `ros2` ou `rclpy` não está disponível | Verifique a instalação do ROS 2 Humble e compile novamente usando o ambiente Python 3.10 do sistema deste capítulo |
| Erro de importação do NumPy ou de uma extensão Python | Use NumPy 1.x, mantenha o Conda separado das bibliotecas nativas do ROS e recrie `.venv` na raiz do SDK |
| `control is disabled` | Execute `demo --mode enable` no terminal B usando o mesmo modo. Habilite novamente após cada exemplo que retorna à posição inicial e freia |
| Driver ausente ou o exemplo informa uma incompatibilidade de modo | Mantenha o terminal A em execução e use o mesmo prefixo `sim` / `real` e domínio de comunicação em ambos os terminais |
| Erro no SDK do motor, na porta serial ou na identidade USB | Instale o pacote wheel para sua arquitetura e verifique a fiação, `board_serial` e as permissões de `dialout` |
| O RViz2 não apresenta modelo ou informa um erro de TF | Verifique `/joint_states` e `/robot_description` e use `base_link` como Fixed Frame |
| Trajetória rejeitada ou QP não converge | Verifique os nomes das articulações, a contagem completa de articulações, os tempos, os limites, o referencial da pose e os diagnósticos. Comece com os exemplos simples desta página |

</section>

</div>
