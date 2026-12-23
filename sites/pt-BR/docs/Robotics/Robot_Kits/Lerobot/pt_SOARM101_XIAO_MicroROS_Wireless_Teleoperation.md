---
description: Crie uma conexão sem fio de baixa latência para teleoperação ROS 2 de um seguidor SO-ARM101 usando o adaptador de servos de barramento XIAO ESP32-C3 e micro-ROS via UDP por Wi-Fi.
title: Teleoperação sem fio do SO-101 com XIAO
keywords:
  - Seeed SO-101
  - LeRobot SO-101
  - SO-ARM101
  - XIAO ESP32-C3
  - micro-ROS
  - ROS 2
  - LeRobot
  - Teleoperação
  - Robótica
image: https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp
slug: /soarm101_xiao_microros_wireless_teleoperation
last_update:
  date: 09/20/2026
  author: linao681
createdAt: '2026-07-24'
updatedAt: '2026-11-24'
url: https://wiki.seeedstudio.com/pt-br/soarm101_xiao_microros_wireless_teleoperation/
---

import '/src/css/rebot-wiki-style.css';
import '/src/css/soarm101-pinocchio-style.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Teleoperação com e sem fio do SO-ARM101 com XIAO ESP32-C3 e micro-ROS

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp" width={800} height={600} style={{height: 'auto'}} alt="SO-ARM100 and SO-ARM101 robotic arm kits" />
</div>

<div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem 1rem', margin: '1.1rem 0 1.35rem'}}>

<div className="rebot-buy-button-group" style={{margin: 0}}>
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/SO-101-Assembled-Kit-Pro-p-6691.html" target="_blank" rel="noopener noreferrer">
    <span>Adquira o kit SO-ARM101</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

<div className="rebot-buy-button-group" style={{margin: 0}}>
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/Bus-Servo-Driver-Board-for-XIAO-p-6413.html" target="_blank" rel="noopener noreferrer">
    <span>Adquira o adaptador de servos XIAO</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

</div>

:::note Contribuição da comunidade
Este tutorial é uma contribuição da comunidade feita por [@linao681](https://github.com/linao681). Agradecemos por compartilhar este projeto com a comunidade Seeed Studio!
:::

## Introdução

Este tutorial documenta duas maneiras compatíveis de controlar um seguidor SO-ARM101 a partir de um líder SO-ARM101:

| Modo | Conexão do líder | Conexão do seguidor |
| --- | --- | --- |
| Líder com fio | Conectado ao computador por uma placa controladora USB padrão para servos de barramento. | XIAO via Wi-Fi. |
| Líder sem fio | XIAO via Wi-Fi. | XIAO via Wi-Fi. |

Em ambos os modos, o seguidor se comunica com o ROS 2 por meio do micro-ROS via UDP por Wi-Fi. O XIAO do líder sem fio lê as posições dos seis atuadores do líder e publica o estado somente para leitura; ele nunca envia comandos de posição ao braço líder.

A implementação oferece:

- retorno de todas as seis articulações do seguidor em `/joint_states`;
- comandos para todas as seis articulações do seguidor em `/joint_command`;
- mapeamento das articulações do líder para o seguidor no LeRobot;
- uma negociação inicial que evita um salto inesperado de posição;
- verificações de calibração, limites das articulações, incrementos de comando e integridade do barramento;
- verificações de sequência, temporizadores de supervisão do retorno, manutenção segura do último comando e recuperação de sessão;
- descoberta do agente em tempo de execução a partir do endereço Wi-Fi atual do computador, para que uma alteração no endereço do ponto de acesso não exija uma nova gravação;
- uma alternativa com líder com fio para diagnóstico e operação quando o líder sem fio estiver indisponível;
- verificações preliminares automáticas e inicialização da teleoperação com um único comando.

O código-fonte completo está disponível no [repositório soarm101-drone-teleop](https://github.com/linao681/soarm101-drone-teleop).

:::note

Este projeto foi desenvolvido como um protótipo testado em solo para uma futura demonstração do SO-ARM101 montado em um drone. Este guia aborda apenas a comunicação e a conexão de teleoperação do braço robótico. Ele não fornece um sistema de controle ou segurança certificado para voo.

:::

### Etapas de configuração recomendadas

<div className="rebot-page rebot-step-flow soarm-learning-path">

<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4><a href="#etapa-1-clone-o-projeto">Clone o projeto</a></h4>
<p>Obtenha o código e os projetos de firmware.</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4><a href="#etapa-2-calibre-ambos-os-braços">Calibre ambos os braços</a></h4>
<p>Calibre os braços físicos que você usará.</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4><a href="#etapa-3-configure-Wi-Fi-e-descoberta-do-agente">Configure o Wi-Fi e a descoberta do agente</a></h4>
<p>Conecte o computador e os XIAOs à mesma rede local.</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">
<h4><a href="#etapa-4-compile-e-grave-os-XIAOs">Compile e grave o firmware</a></h4>
<p>Teste e depois grave o firmware XIAO apropriado.</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">5</span>
<div className="rebot-step-content">
<h4><a href="#etapa-5-inicie-o-agente-micro-ROS-e-as-verificações-preliminares">Inicie o agente e execute as verificações preliminares</a></h4>
<p>Verifique o retorno do ROS 2 para o modo escolhido.</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">6</span>
<div className="rebot-step-content">
<h4><a href="#etapa-6-execute-a-teleoperação-com-fio-ou-duplamente-sem-fio">Inicie a teleoperação</a></h4>
<p>Inicie o modo de líder selecionado e verifique a operação.</p>
</div>
</section>

</div>

## Arquitetura do sistema

```text
SO-ARM101 leader
  ├─ wireless: leader XIAO ── Wi-Fi / micro-ROS ──┐
  └─ wired: USB bus-servo driver ────────────────┤
                                                  ▼
Ubuntu 22.04 PC
  ├─ LeRobot reads the leader
  ├─ ROS 2 Humble bridge publishes /joint_command
  └─ micro-ROS Agent, UDP port 8888
              │
              │  2.4 GHz Wi-Fi LAN
              ▼
follower XIAO ESP32-C3 Bus Servo Adapter
  ├─ micro-ROS publishes /joint_states
  └─ 1 Mbps UART Sync Read/Write
              │
              ▼
SO-ARM101 follower, 6 × STS3215
```

O PC e o XIAO devem estar conectados à mesma rede local. Um ponto de acesso de celular ou um ponto de acesso dedicado de 2,4 GHz pode ser usado para uma demonstração.

## Hardware

| Item | Quantidade ou requisito | Finalidade |
| --- | --- | --- |
| Líder e seguidor SO-ARM101 | Um de cada | Braços de entrada e controlado. |
| Placa controladora USB padrão para servos de barramento | Uma | Calibração e conexão do líder com fio. |
| Adaptador de servos de barramento XIAO ESP32-C3 | Um, mais um para o modo de líder sem fio | Necessário para o seguidor; adicione um para o líder sem fio. |
| Fontes de alimentação dos braços | Duas, adequadas aos braços | Alimentar o líder e o seguidor independentemente. |
| Computador | Um, Ubuntu 22.04 | Executar o ROS 2 e o agente micro-ROS. |
| Rede Wi-Fi | Uma, 2,4 GHz | Conectar o computador e os XIAOs à mesma rede local. |
| Cabos USB | Conforme necessário | Calibração, gravação e monitoramento serial. |

Este firmware de referência foi testado com o seguidor SO-ARM101 padrão de 5 V usando seis servos STS3215 com número de modelo `777`.

:::danger

- Desconecte a alimentação dos servos antes de trocar qualquer cabo de servo.
- Use a tensão especificada para a sua versão exata do SO-ARM101. Não conecte uma fonte de 12 V a um braço de 5 V.
- A conexão USB não fornece energia suficiente para os servos.
- Faça o primeiro teste em uma bancada estável, com um meio de desligamento de emergência da alimentação claramente acessível.
- Se fizer testes perto de um drone, remova as hélices.

:::

## Requisitos de software

A configuração do computador testada é:

| Item | Configuração testada |
| --- | --- |
| Sistema operacional | Ubuntu 22.04 |
| ROS 2 | Humble |
| Framework de robótica | LeRobot com suporte a Feetech |
| Comunicação micro-ROS | Agente micro-ROS |
| Python | 3.12 |
| Ferramentas de firmware | PlatformIO |

Instale o agente micro-ROS e o PlatformIO caso ainda não estejam disponíveis:

```bash
sudo snap install micro-ros-agent
python3 -m pip install --user platformio
```

Siga o [guia do LeRobot para SO-ARM100/101](https://wiki.seeedstudio.com/pt-br/lerobot_so100m_new/) para instalar o LeRobot e configurar os IDs dos servos antes de continuar.

<div className="rebot-step-flow">

<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">

## Clone o projeto {#step-1-clone-the-project}

<p className="rebot-step-label">Etapa 1</p>

```bash
git clone https://github.com/linao681/soarm101-drone-teleop.git
cd soarm101-drone-teleop
```

Os caminhos importantes do projeto são:

| Caminho | Finalidade |
| --- | --- |
| `firmware/xiao_soarm/` | Firmware do seguidor sem fio |
| `firmware/xiao_soarm_leader/` | Firmware do líder sem fio |
| `tools/wireless_teleoperate.py` | Ponte de teleoperação ROS 2 e LeRobot |
| `tools/soarm_agent_discovery.py` | Descoberta do agente para ambos os XIAOs |
| `start_soarm_demo.sh` | Verificações preliminares de rede, agente, hardware e tópicos |
| `cali/` | Arquivos de calibração do líder e do seguidor |

O repositório inclui projetos de firmware PlatformIO separados para o seguidor sem fio e o líder sem fio. Os projetos incluem as bibliotecas micro-ROS necessárias para o ESP32-C3, portanto, um usuário comum não precisa fazer a compilação cruzada do micro-ROS.

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">

## Calibre ambos os braços {#step-2-calibrate-both-arms}

<p className="rebot-step-label">Etapa 2</p>

Primeiro, calibre o seguidor com uma controladora USB padrão para servos de barramento. Substitua `/dev/ttyACM0` pela porta correta:

```bash
lerobot-calibrate \
  --robot.type=so101_follower \
  --robot.port=/dev/ttyACM0 \
  --robot.id=follower_recal \
  --robot.calibration_dir="$PWD/cali"
```

Em seguida, conecte e calibre o líder:

```bash
lerobot-calibrate \
  --teleop.type=so101_leader \
  --teleop.port=/dev/ttyACM0 \
  --teleop.id=leader_recal \
  --teleop.calibration_dir="$PWD/cali"
```

Isso cria:

```text
cali/follower_recal.json
cali/leader_recal.json
```

:::warning

Os valores de calibração são específicos de um braço físico. Não controle outro braço seguidor com os valores de calibração incluídos como exemplo no repositório.

:::

### Copie a calibração do seguidor para o firmware

O XIAO do seguidor valida a EEPROM dos servos antes de habilitar o torque. Abra:

```text
firmware/xiao_soarm/src/servo_bus.cpp
```

Substitua estes três arrays pelos valores do seu arquivo `cali/follower_recal.json`:

```cpp
constexpr int16_t kHomingOffsets[kJointCount] = {
    /* homing_offset for joints 1 to 6 */
};
constexpr int16_t kRangeMin[kJointCount] = {
    /* range_min for joints 1 to 6 */
};
constexpr int16_t kRangeMax[kJointCount] = {
    /* range_max for joints 1 to 6 */
};
```

A ordem esperada é:

```text
shoulder_pan, shoulder_lift, elbow_flex,
wrist_flex, wrist_roll, gripper
```

O comando a seguir imprime os três arrays na ordem correta:

```bash
python3 - <<'PY'
import json

joints = [
    "shoulder_pan", "shoulder_lift", "elbow_flex",
    "wrist_flex", "wrist_roll", "gripper",
]
with open("cali/follower_recal.json", encoding="utf-8") as calibration_file:
    calibration = json.load(calibration_file)

for key in ("homing_offset", "range_min", "range_max"):
    print(key, [calibration[joint][key] for joint in joints])
PY
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">

## Configure o Wi-Fi e a descoberta do agente {#step-3-configure-wi-fi-and-agent-discovery}

<p className="rebot-step-label">Etapa 3</p>

Conecte o computador Ubuntu e os XIAOs usados no seu modo à mesma rede Wi-Fi de 2,4 GHz. O modo de líder com fio usa apenas o XIAO do seguidor; o modo de líder sem fio usa ambos os XIAOs. O firmware do XIAO armazena apenas o SSID e a senha. O inicializador e o serviço de descoberta anunciam o endereço atual do agente no computador durante a execução. Não fixe o IP do computador em um arquivo público de firmware.

```bash
ip -4 address
```

Entre no diretório do firmware do seguidor e crie o arquivo de configuração privado:

```bash
cd firmware/xiao_soarm
cp src/wifi_config.example.h src/wifi_config.h
```

Para o modo de líder sem fio, repita a mesma etapa em `firmware/xiao_soarm_leader`.

Edite `src/wifi_config.h`:

```cpp
#pragma once

const char* WIFI_SSID = "YOUR_2G4_WIFI_SSID";
const char* WIFI_PASS = "YOUR_WIFI_PASSWORD";
```

Para o firmware do líder, use os espaços reservados correspondentes `#define WIFI_SSID` e `#define WIFI_PASS` em `firmware/xiao_soarm_leader/src/wifi_config.example.h`.

O arquivo `wifi_config.h` é ignorado pelo Git e nunca deve ser incluído em um commit em um repositório público. O inicializador atual usa a descoberta do agente para anunciar o endereço Wi-Fi atual do computador, portanto, uma alteração no IP do ponto de acesso normalmente não exige a regravação de nenhum dos XIAOs.

:::tip

O ESP32-C3 usa Wi-Fi de 2,4 GHz. Se o ponto de acesso de um celular oferecer suporte às duas bandas, selecione o modo de compatibilidade ou de 2,4 GHz.

:::

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">

## Compile e grave o firmware {#step-4-build-and-flash-the-xiaos}

<p className="rebot-step-label">Etapa 4</p>

Conecte um XIAO por vez ao computador via USB. Execute os testes nativos e compile para o ESP32-C3 antes de enviar o firmware:

```bash
(cd firmware/xiao_soarm && \
  pio test -e native && \
  pio run -e seeed_xiao_esp32c3)
(cd firmware/xiao_soarm_leader && \
  pio test -e native && \
  pio run -e seeed_xiao_esp32c3)
```

Após a conclusão bem-sucedida dos testes e das compilações, envie o firmware selecionado:

```bash
cd firmware/xiao_soarm
pio run -e seeed_xiao_esp32c3 --target upload
pio device monitor -b 115200
```

Para o modo de líder sem fio, execute os comandos de envio e monitoramento em `firmware/xiao_soarm_leader`.

Alimente o braço seguidor com sua fonte externa. Uma inicialização bem-sucedida apresenta mensagens semelhantes a:

```text
Servo Ping mask: 0x3f (expected 0x3f)
Servo calibration match: YES
IP: 192.168.x.x  RSSI: -xx
Waiting for micro-ROS Agent...
```

`0x3f` significa que todos os seis IDs de servo responderam. Se a calibração não corresponder, o firmware ainda informa o estado, mas rejeita comandos de movimento.

Após a gravação, o cabo USB é necessário apenas para o monitoramento serial. Mantenha conectada a alimentação externa dos servos do braço correspondente. O firmware do líder desabilita o torque e publica apenas a posição e o estado; o firmware do seguidor é o componente que executa os comandos de posição.

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">5</span>
<div className="rebot-step-content">

## Inicie o agente e execute a verificação prévia {#step-5-start-the-micro-ros-agent-and-preflight}

<p className="rebot-step-label">Etapa 5</p>

Na raiz do projeto, defina o nome da rede Wi-Fi e o executável Python usado pelo LeRobot. Em seguida, execute a verificação prévia para o seu modo de líder.

```bash
export SOARM_WIFI_SSID="YOUR_2G4_WIFI_SSID"
export SOARM_PYTHON="$(command -v python)"
```

```bash
source /opt/ros/humble/setup.bash
./start_soarm_demo.sh --leader wireless --check
```

O exemplo verifica o modo de líder sem fio. Para um líder com fio, substitua `--leader wireless` por `--leader wired`. A verificação prévia para o modo com fio ignora a verificação USB do líder, que é executada na inicialização.

O inicializador inicia o agente e o serviço de descoberta e, em seguida, verifica os tópicos ROS 2 necessários. Quando os XIAOs descobrirem o agente, seus monitores seriais deverão informar:

```text
micro-ROS ready
```

As interfaces ROS 2 são:

| Tópico | Tipo de mensagem | Direção | Taxa nominal |
|---|---|---|---|
| `/joint_states` | `sensor_msgs/msg/JointState` | seguidor para PC | 20 Hz |
| `/joint_command` | `sensor_msgs/msg/JointState` | PC para seguidor | até 30 Hz |

Enquanto o agente estiver em execução, use outro terminal para verificar o retorno. Se a verificação prévia tiver iniciado o agente, ela o encerrará ao sair. Nesse caso, execute essa verificação após iniciar a teleoperação.

```bash
source /opt/ros/humble/setup.bash
ros2 topic echo /joint_states --once
ros2 topic hz /joint_states
```

Não envie valores arbitrários para as articulações antes de concluir a negociação inicial da pose atual.

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">6</span>
<div className="rebot-step-content">

## Inicie a teleoperação {#step-6-run-wired-or-dual-wireless-teleoperation}

<p className="rebot-step-label">Etapa 6</p>

Após a verificação prévia ser concluída com sucesso, selecione o comando de inicialização para a conexão do líder. Ambas as opções usam um seguidor sem fio.

<Tabs defaultValue="wired">

<TabItem value="wired" label="Líder com fio">

Conecte o líder por meio de sua placa controladora USB padrão para servos de barramento e encontre o caminho serial estável.

```bash
ls -l /dev/serial/by-id/
```

Substitua `YOUR_USB_ADAPTER` pelo nome real do dispositivo e inicie o modo de líder com fio.

```bash
export SOARM_LEADER_PORT="/dev/serial/by-id/YOUR_USB_ADAPTER"
./start_soarm_demo.sh --leader wired
```

</TabItem>
<TabItem value="wireless" label="Líder sem fio">

Alimente o líder com sua fonte externa, confirme que seu XIAO se conectou à rede Wi-Fi configurada e inicie o modo duplo sem fio.

```bash
./start_soarm_demo.sh --leader wireless
```

</TabItem>
</Tabs>

A ponte lê a pose inicial do seguidor e publica repetidamente a mesma pose antes de habilitar o torque. Em seguida, usa o mapeamento relativo, de modo que o seguidor começa onde está e acompanha as alterações feitas no líder selecionado. Se a sessão sem fio for recuperada, a ponte faz uma transição gradual até a pose atual do líder antes de retomar os comandos normais. Pressione `Ctrl+C` para parar; o seguidor mantém a última posição comandada.

:::warning

Parar a ponte ou perder os comandos não desabilita o torque. O seguidor mantém a última posição comandada. Desconecte a alimentação dos servos para uma parada de emergência.

:::

</div>
</section>

</div>

## Mecanismos de segurança

A implementação de referência inclui várias verificações destinadas a tornar uma demonstração mais previsível:

| Verificação | Condição ou comportamento |
| --- | --- |
| Identidade dos servos | Todos os seis IDs e números de modelo devem corresponder. |
| Calibração da EEPROM | Os deslocamentos de referência e os limites devem corresponder à calibração do seguidor compilada no firmware. |
| Negociação da pose atual | O primeiro comando deve estar a no máximo `0.05 rad` da pose medida. |
| Limites de software das articulações | Cada comando deve permanecer dentro da faixa calibrada. |
| Limite de passo por comando | Após a ativação, um alvo não pode variar mais de `0.25 rad` em um único comando. |
| Monitor de retorno | A ponte no PC para de publicar se o retorno do seguidor tiver mais de `0.5 s`. |
| Recuperação do Wi-Fi | O XIAO reinicia se o Wi-Fi não puder ser recuperado em 10 segundos. |

Essas verificações de software complementam, mas não substituem, uma parada de emergência física.

## Solução de problemas

<div className="rebot-page soarm-guide">

<details className="rebot-demo-details" id="the-xiao-stays-at-waiting-for-micro-ros-agent">
<summary>O XIAO permanece em <code>Aguardando o agente micro-ROS</code></summary>

- Confirme que o computador e o XIAO estão na mesma rede local.
- Confirme que o inicializador informa o endereço IPv4 atual do Wi-Fi e inicia a descoberta do agente.
- Confirme que o agente está usando a porta UDP `8888`.
- Verifique se o ponto de acesso habilita o isolamento de clientes.
- Se um firewall estiver ativo, permita a porta UDP `8888`.

</details>

<details className="rebot-demo-details" id="servo_mask-is-not-0x3f">
<summary><code>servo_mask</code> não é <code>0x3f</code></summary>

Um ou mais servos não responderam:

- desconecte a alimentação e inspecione os cabos de três fios do barramento;
- verifique se cada servo tem um ID exclusivo de 1 a 6;
- verifique a tensão e a corrente nominal da fonte de alimentação;
- mantenha o barramento dos servos na taxa de transmissão configurada de 1 Mbps.

</details>

<details className="rebot-demo-details" id="the-firmware-reports-calib0">
<summary>O firmware informa <code>calib:0</code></summary>

A EEPROM dos servos não corresponde aos valores compilados em `servo_bus.cpp`. Reconecte o seguidor por meio da placa controladora USB, recalibre-o, atualize os três arrays do firmware e grave o firmware novamente no XIAO.

</details>

<details className="rebot-demo-details" id="wi-fi-disconnects-during-motion">
<summary>O Wi-Fi desconecta durante o movimento</summary>

- aproxime o ponto de acesso;
- posicione a antena externa longe dos fios de alimentação dos servos e de peças metálicas;
- use uma rede dedicada de 2,4 GHz para a demonstração;
- observe o valor de RSSI na saída de diagnóstico serial;
- compare o resultado com os servos desligados para identificar possíveis interferências na alimentação ou interferências eletromagnéticas.

</details>

<details className="rebot-demo-details" id="the-wireless-leader-is-not-ready">
<summary>O líder sem fio não está pronto</summary>

- confirme que o XIAO líder publica tanto `/leader/raw_state` quanto `/leader/status`;
- confirme que todos os seis servos do líder respondem e que o torque está desativado;
- confirme que `cali/leader_recal.json` corresponde ao líder físico;
- use `./start_soarm_demo.sh --leader wired` como alternativa temporária.

</details>

<details className="rebot-demo-details" id="a-joint-direction-or-range-is-incorrect">
<summary>A direção ou a amplitude de uma articulação está incorreta</summary>

Recalibre ambos os braços e confirme a ordem das articulações nos dois arquivos JSON. Verifique também se os arrays do seguidor em `servo_bus.cpp` foram obtidos do mesmo seguidor físico atualmente conectado ao XIAO.

</details>

</div>

## Escopo da validação

O projeto foi testado na configuração de referência, com os seguintes resultados:

- todos os seis servos do seguidor foram detectados (`servo_mask=0x3f`);
- `/joint_states` foi publicado a aproximadamente 20 Hz;
- a ponte do líder publicou comandos a 30 Hz;
- todas as seis articulações acompanharam os movimentos simultaneamente por meio de um ponto de acesso de celular;
- o XIAO continuou funcionando sem o cabo de dados USB após a gravação do firmware e a conexão da alimentação externa do braço.

O inicializador atual oferece suporte tanto à conexão dupla sem fio quanto à alternativa com fio. Um teste de resistência sem fio de referência foi concluído em 20/09/2026 e durou 783 segundos (cerca de 13 minutos). O teste registrou zero tempos limite de comando, zero rejeições de comando e zero recuperações do líder; a frequência média de retorno foi de 19,87 Hz, a latência de confirmação de comandos foi de 66,0 ms no P50 e o RSSI mínimo observado foi de -65 dBm. Esses números descrevem um teste de referência, não uma garantia para todos os ambientes Wi-Fi.

## Referências

- [Código-fonte do projeto](https://github.com/linao681/soarm101-drone-teleop)
- [Primeiros passos com SO-ARM100 e SO-ARM101 no LeRobot](https://wiki.seeedstudio.com/pt-br/lerobot_so100m_new/)
- [Primeiros passos com o XIAO Bus Servo Adapter](https://wiki.seeedstudio.com/pt-br/xiao_bus_servo_adapter/)
- [micro-ROS](https://micro.ros.org/)
- [ROS 2 Humble](https://docs.ros.org/en/humble/)
- [LeRobot](https://github.com/huggingface/lerobot)

Esta contribuição documenta uma integração desenvolvida de forma independente. LeRobot, ROS 2, micro-ROS, PlatformIO e a biblioteca de servos continuam sujeitos às suas respectivas licenças.
