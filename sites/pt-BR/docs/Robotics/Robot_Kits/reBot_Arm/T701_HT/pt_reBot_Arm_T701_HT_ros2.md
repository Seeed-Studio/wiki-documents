---
title: SDK ROS 2 do reBot Arm T701 HT
sidebar_label: SDK ROS 2
toc_max_heading_level: 2
description: Instale o SDK ROS 2 do T701 HT no Ubuntu 22.04 com ROS 2 Humble, mova o braço esquerdo simulado no RViz2, conecte o robô, leia o feedback e controle as juntas e a garra.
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
  date: 12/22/2026
  author: liujunjie
createdAt: '2026-11-27'
url: https://wiki.seeedstudio.com/pt-br/rebot_t701_ht_ros2/
updatedAt: '2026-12-22'
---

import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# SDK ROS 2 do reBot Arm T701 HT

O [SDK ROS 2 do T701](https://github.com/Welt-liu/T701_ROS2_SDK) permite visualizar o robô no RViz2 e controlar um ou ambos os braços pelo ROS 2. Comece movendo a primeira junta (J1) do braço esquerdo simulado. Em seguida, conecte o robô, leia o feedback dos motores e controle a garra.

<GitHubStarButton
  owner="Welt-liu"
  repo="T701_ROS2_SDK"
  fallbackCount={0}
  ariaLabel="Star T701-HT ROS 2 SDK on GitHub"
/>

| Modo | Hardware | Movimento na inicialização | Domínio ROS padrão |
| --- | --- | --- | --- |
| `sim` | Apenas computador | Habilitado | `20` |
| `real` | Robô, placa de comunicação e fonte de alimentação | Desabilitado até ser habilitado | `21` |

## Instalar o SDK

Use **Ubuntu 22.04, ROS 2 Humble e Python 3.10 do sistema**. Configure os repositórios de pacotes conforme o [guia de instalação do ROS 2 Humble](https://docs.ros.org/en/humble/Installation/Ubuntu-Install-Debs.html). Abra um terminal Bash com o Conda desativado e instale as dependências.

```bash
sudo apt update
sudo apt install git python3-venv python3-pip python3-pytest \
  python3-colcon-common-extensions python3-numpy python3-scipy python3-yaml \
  python3-jinja2 python3-joblib \
  ros-humble-desktop ros-humble-control-msgs ros-humble-diagnostic-msgs \
  ros-humble-pinocchio ros-humble-hpp-fcl
```

Clone o repositório e compile os dois pacotes ROS 2. A opção `--system-site-packages` dá ao ambiente virtual acesso ao ROS 2, Pinocchio e FCL.

```bash
git clone https://github.com/Welt-liu/T701_ROS2_SDK.git
cd T701_ROS2_SDK
python3.10 -m venv --system-site-packages .venv
.venv/bin/python -m pip install \
  'numpy>=1.23,<2' 'scipy>=1.9,<2' 'PyYAML>=6,<7' 'osqp>=1,<2' pytest
./build.sh
```

Quando aparecer `Build complete`, abra dois terminais no diretório que contém `start.sh`. **Execute o driver no terminal A e envie comandos pelo terminal B.** O script carrega o espaço de trabalho ROS 2 para você.

## Mover o braço esquerdo no RViz2

Você pode executar a simulação sem o robô ou a biblioteca de motores. Inicie o braço esquerdo com os dedos móveis V2 no **terminal A** e deixe-o em execução.

```bash
./start.sh sim arms:=left gripper_model:=true
```

Procure `SIMULATION` no terminal. No RViz2, defina **Fixed Frame** como `base_link`. Em um computador sem interface gráfica, acrescente `rviz:=false` ao comando de inicialização e acompanhe as posições das juntas no terminal.

![Modelo T701 HT e referenciais de coordenadas no RViz2](https://raw.githubusercontent.com/Welt-liu/T701_ROS2_SDK/main/assets/docs/rviz_overview.png)

No **terminal B**, leia os ângulos das sete juntas do braço esquerdo. Em seguida, mova J1 em `0.05 rad` (cerca de 3°) e retorne à posição inicial.

```bash
./start.sh sim demo --mode state --duration 3
./start.sh sim demo --mode joint --duration 5 --amplitude 0.05
```

Procure um valor próximo de `left_joint1=0.0500` em `Measured peaks`. A unidade é radianos. A demonstração informa `Home reached` quando o retorno à posição inicial termina. O driver desabilita o movimento após o retorno.

Para continuar na simulação, deixe o terminal A em execução e avance para [Mais exemplos de movimento](#mais-exemplos-de-movimento). A simulação atualiza as posições das juntas sem modelar contato, forças de preensão ou queda sob a gravidade.

## Conectar o robô

Pressione `Ctrl+C` no terminal A para sair da simulação. Siga o [guia de primeiros passos](https://wiki.seeedstudio.com/pt-br/rebot_t701_ht_getting_started/) para montar e conectar o robô e verificar suas posições zero. Use o firmware 6.0.0 ou posterior da placa de comunicação. Feche todos os outros programas que estejam usando a placa.

:::warning[Antes de ligar]

Fixe a base, remova a carga útil e esvazie as garras. Permaneça fora do alcance do robô, com a parada de emergência física acessível. Verifique o espaço livre em relação à mesa, aos cabos e ao outro braço durante todo o movimento, o retorno à posição inicial e qualquer queda em caso de perda do torque de sustentação.

**Mesmo a demonstração da garra retorna todas as juntas e garras dos braços selecionados à posição inicial quando termina normalmente.** Se o robô começar fora de sua [posição zero](https://raw.githubusercontent.com/Welt-liu/T701_ROS2_SDK/main/assets/docs/model_zero_pose.png), o retorno à posição inicial poderá movê-lo muito mais do que a própria demonstração. Limite a sessão à leitura do feedback se não houver certeza de que há espaço livre suficiente.

:::

### Instalar a biblioteca de motores

Execute `uname -m` para verificar a arquitetura do computador. Em `x86_64`, instale o pacote HighTorque 6.1.1 corrigido incluído no SDK.

```bash
.venv/bin/python -m pip install --no-index --no-deps hardware_wheels/hightorque_robot-6.1.1+ros2.1-cp310-cp310-linux_x86_64.whl
.venv/bin/python -I -c 'from importlib.metadata import version; import hightorque_robot as h; print(h.__version__, version("hightorque-robot"))'
```

O resultado esperado é `6.1.1 6.1.1+ros2.1`. O segundo número identifica a compilação com a correção do encerramento da comunicação serial.

Em `aarch64`, siga as [instruções para ARM64](https://github.com/Welt-liu/T701_ROS2_SDK/blob/main/hardware_wheels/README.md) para recompilar a biblioteca e verificar a comunicação e o encerramento. O pacote wheel ARM64 incluído não contém essa correção e não foi verificado no hardware.

### Identificar a placa de comunicação

Confira as conexões CAN com o [diagrama de fiação](https://raw.githubusercontent.com/Welt-liu/T701_ROS2_SDK/main/assets/docs/board_wiring.png) e conecte a placa ao computador via USB.

| Braço | Conector da placa | Interface USB | Opção de inicialização |
| --- | --- | --- | --- |
| Esquerdo | CAN1 | `00` | `arms:=left` |
| Direito | CAN2 | `02` | `arms:=right` |

```bash
for port in /dev/ttyACM* /dev/ttyUSB*; do
  [ -c "$port" ] || continue
  udevadm info -q property -n "$port" | grep -E '^(DEVNAME|ID_VENDOR_ID|ID_MODEL_ID|ID_SERIAL_SHORT|ID_USB_INTERFACE_NUM)='
done
id -nG
```

Encontre o dispositivo com `ID_VENDOR_ID=caf1` e `ID_MODEL_ID=ffff`. Identifique os braços usando `ID_USB_INTERFACE_NUM`. Os nomes dos dispositivos podem mudar quando você reconectar a placa.

Copie o `ID_SERIAL_SHORT` da placa para o campo `board_serial` em `src/t701_ht_description/config/serial_binding.yaml`. Mantenha as aspas, salve o arquivo e recompile.

```bash
./build.sh
```

Se `id -nG` não listar `dialout`, execute `sudo usermod -aG dialout "$USER"`, encerre a sessão e entre novamente.

## Controlar o braço esquerdo

### Ler o feedback dos motores

Inicie o driver do braço esquerdo no **terminal A**. Procure `HARDWARE` e `left`. Confira o número de série da placa, a interface e o caminho do dispositivo em `V6 ports` com os dados da etapa anterior.

```bash
./start.sh real arms:=left
```

Verifique as leituras das juntas e o status do driver no **terminal B**.

```bash
./start.sh real demo --mode state --duration 3
./start.sh real topic echo /diagnostics --once
```

Verifique se as leituras das sete juntas são atualizadas e correspondem ao braço físico. O motor de ID 8 controla a garra separadamente. Os ângulos na inicialização podem ser diferentes de zero. O retorno à posição inicial não altera a calibração.

Em `/diagnostics`, verifique se `backend=real`, `enabled=False`, `collision_blocked=False` e se `last_error` está vazio. Você poderá ver `WARN` enquanto o movimento estiver desabilitado. Se precisar apenas do feedback, pressione `Ctrl+C` no terminal A para sair neste ponto.

### Parar o movimento

**Se alguém estiver em risco, use imediatamente a parada de emergência física.** Pressionar `Ctrl+C` pode acionar o retorno à posição inicial. Durante a operação normal, use o comando a seguir em outro terminal para parar sem retornar à posição inicial.

```bash
./start.sh real demo --mode stop
```

O comando `stop` requer comunicação. Ele desabilita o movimento e solicita amortecimento. O estado `brake_requested` confirma apenas que o driver enviou a solicitação. As juntas ainda podem se mover sob a ação da gravidade.

### Mover a primeira junta

:::warning[Quando interromper os testes]

Interrompa os testes se o movimento não atingir o esperado, se o retorno à posição inicial exceder o tempo limite, se uma junta continuar se movendo após o desligamento ou se aparecer `Excursion unconfirmed`, `ik_hold` ou `fault`. Salve o primeiro erro. Evite aumentar a amplitude ou repetir o comando.

:::

Quando o feedback for válido e os trajetos de movimento e de retorno à posição inicial estiverem livres, habilite o braço esquerdo no terminal B.

```bash
./start.sh real demo --mode enable
```

Verifique se o braço mantém sua posição atual de forma estável antes de executar um pequeno movimento de junta.

```bash
./start.sh real demo --mode joint --duration 5 --amplitude 0.05
```

O driver solicita um movimento de ida e volta de J1 com duração de cinco segundos e, em seguida, retorna todo o braço esquerdo e a garra à posição inicial. Verifique `Measured peaks` e aguarde `Home reached`. Leia `/diagnostics` novamente e verifique `home_phase=complete`, `enabled=False` e `mode=brake_requested`. Observe o braço de fora de seu alcance para confirmar que ele permanece parado.

## Mais exemplos de movimento

Mantenha o terminal A em execução. No terminal B, selecione o modo correspondente ao driver. Habilite o movimento e escolha um exemplo. Habilite o movimento novamente após cada retorno à posição zero.

<Tabs defaultValue="sim">
<TabItem value="sim" label="Simulação">

```bash
./start.sh sim demo --mode enable
```

**Trajetória multiponto**

J1 se move `0.05 rad` para cada lado de sua posição inicial e retorna.

```bash
./start.sh sim demo --mode trajectory --duration 8 --amplitude 0.05
```

**Cinemática inversa (IK)**

Calcule uma solução para um alvo próximo da ferramenta e observe o punho esquerdo se mover no RViz2.

```bash
./start.sh sim demo --mode ik --side left
```

**Garra**

Defina o alvo do motor como `0.4 rad` e observe os dedos se moverem no RViz2.

```bash
./start.sh sim demo --mode gripper --side left --gripper 0.4
```

**Retornar o braço à posição inicial**

```bash
./start.sh sim demo --mode home
```

</TabItem>
<TabItem value="real" label="Hardware">

Continue somente após a verificação de um único braço ser concluída com sucesso. Verifique os diagnósticos e o trajeto de retorno à posição inicial antes de cada comando de habilitação. Aguarde até que o braço esteja estável e escolha um dos exemplos abaixo.

```bash
./start.sh real demo --mode enable
```

**Trajetória multiponto**

Verifique o espaço livre em ambas as direções e confira os dois picos medidos de J1.

```bash
./start.sh real demo --mode trajectory --duration 8 --amplitude 0.05
```

**Cinemática inversa (IK)**

O driver calcula uma solução para um alvo próximo da ferramenta e verifica o feedback medido para confirmar a chegada.

```bash
./start.sh real demo --mode ik --side left
```

**Garra sem carga**

O valor `0.4` é o ângulo do motor em radianos. O RViz2 estima a abertura dos dedos. Todo o braço e a garra retornam a zero após a demonstração.

```bash
./start.sh real demo --mode gripper --side left --gripper 0.4
```

**Retornar o braço à posição inicial**

Verifique todo o trajeto de retorno dos braços e das garras selecionados antes de retorná-los à posição inicial.

```bash
./start.sh real demo --mode home
```

</TabItem>
</Tabs>

### Encerrar o driver ou trocar de braço

Após o término da demonstração e quando o robô estiver estável, pressione `Ctrl+C` no terminal A para sair. Reinicie o driver com `arms:=right` ou `arms:=dual` em vez de `arms:=left`. Os [testes de hardware com dois braços](https://github.com/Welt-liu/T701_ROS2_SDK/blob/main/VALIDATION.md) mostraram curso insuficiente de J1 e um tempo limite excedido no retorno à pose inicial. Verifique o feedback, o movimento e o retorno à posição inicial de cada braço separadamente antes de usar ambos.

- Com `arms:=dual`, você obtém 14 leituras de juntas. As demonstrações de juntas e trajetórias movem os dois braços juntos, invertendo o sinal de J1 do braço direito.
- `--side right` seleciona o braço direito para comandos de cinemática inversa ou da garra. **No modo de dois braços, ambos os braços e ambas as garras ainda retornam a zero.**
- O modo de braço único não permite verificar o outro braço. As verificações de colisão no modo de dois braços abrangem ambos os braços, mas excluem os dedos móveis, os cabos e os obstáculos externos.

## Enviar uma posição-alvo de juntas pelo ROS 2

Use **somente a simulação do braço esquerdo** neste exemplo. Encerre qualquer outro driver e execute `./start.sh sim arms:=left gripper_model:=true` no terminal A. Publique uma posição-alvo completa para as sete juntas a partir do terminal B.

```bash
./start.sh sim demo --mode enable
./start.sh sim topic pub --once /t701_ht/joint_command sensor_msgs/msg/JointState \
  '{name: [left_joint1, left_joint2, left_joint3, left_joint4, left_joint5, left_joint6, left_joint7], position: [0.05, 0, 0, 0, 0, 0, 0]}'
```

Um comando direto mantém a posição final. Aguarde cerca de dois segundos, verifique se o primeiro valor em `position` está próximo de `0.05` e solicite o retorno à posição inicial.

```bash
./start.sh sim topic echo /t701_ht/motor_states --once
./start.sh sim demo --mode home
```

O feedback dos motores em `/t701_ht/motor_states` e os comandos das juntas usam coordenadas dos motores (`left_joint1` a `left_joint7`). O RViz2 lê as coordenadas do modelo V2 (`l_joint1` a `l_joint7`) de `/joint_states`. Algumas direções das juntas são diferentes, portanto, evite enviar posições do modelo diretamente como comandos dos motores.

Consulte a [referência do SDK](https://github.com/Welt-liu/T701_ROS2_SDK/blob/main/README_EN.md) para obter informações sobre posições-alvo para dois braços, `FollowJointTrajectory`, poses da ferramenta e controle da garra.

## Solução de problemas

### Sem feedback no terminal B

Verifique se o driver ainda está em execução no terminal A. Use o mesmo diretório do SDK e o mesmo prefixo `sim` ou `real` em ambos os terminais. Se você definiu `T701_HT_SIM_DOMAIN_ID` ou `T701_HT_REAL_DOMAIN_ID`, verifique se ambos os terminais usam as mesmas configurações.

### Placa de comunicação não encontrada

Verifique as permissões de `dialout`, o número de série da placa e os números das interfaces USB. Recompile após editar `serial_binding.yaml` e reinicie o driver após reconectar o USB.

### Movimento desativado após a primeira demonstração

O retorno à posição inicial desativa o movimento. Verifique o feedback e o espaço livre antes de executar `demo --mode enable` no modo correspondente. Primeiro, resolva qualquer erro em `last_error`.

### Os dedos não se movem no RViz2

A simulação de braço único usa dedos fixos por padrão. Pare o driver e reinicie-o com `gripper_model:=true`. A simulação de dois braços e o hardware usam dedos móveis por padrão.
