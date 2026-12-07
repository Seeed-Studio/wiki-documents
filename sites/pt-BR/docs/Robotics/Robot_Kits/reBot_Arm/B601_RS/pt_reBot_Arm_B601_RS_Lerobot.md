---
description: Esta wiki fornece um guia completo para implementar a coleta de dados e o treinamento do reBot Arm B601-RS no framework LeRobot.
title: B601-RS com LeRobot
keywords:
  - Lerobot
  - Huggingface
  - Braço robótico
  - rebot arm
  - Robô
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp
slug: /rebot_arm_b601_rs_lerobot
sku: 100065783, 100095532, 100063143, 100045679, 100040187
last_update:
  date: 2026-04-15
  author: LiuJunjie
translation:
  skip: [zh-CN]
createdAt: '2026-06-17'
updatedAt: '2026-11-20'
url: https://wiki.seeedstudio.com/pt-br/rebot_arm_b601_rs_lerobot/
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# reBot Arm B601-RS no LeRobot

<div className="sensecraft-banner">
  <div className="sensecraft-banner__copy">
    <span className="sensecraft-banner__badge">⚡ Sem código · Sem configuração de ambiente</span>
    <p className="sensecraft-banner__title">Dispense a configuração — execute o reBot Arm e o LeRobot em um único aplicativo</p>
    <p className="sensecraft-banner__lead">SenseCraft Robotics é a plataforma sem código da Seeed para o SO-ARM101, reBot Arm 102 + B601-RS e B601-DM. Conecte os braços, calibre, colete demonstrações, treine e execute inferências em uma interface guiada — sem ambiente Python, sem terminal.</p>
    <ul className="sensecraft-banner__points">
      <li>✅ Fluxo de trabalho guiado em 6 etapas</li>
      <li>✅ Treinamento na nuvem — sem GPU local</li>
      <li>✅ Aplicativo para Windows / macOS</li>
      <li>✅ SO-ARM101 · B601-RS · B601-DM</li>
    </ul>
  </div>
  <div className="sensecraft-banner__actions">
    <a className="sensecraft-banner__cta" href="https://sensecraft.seeed.cc/en/download?utm_source=rebot_wiki&utm_medium=wiki&utm_campaign=sensecraft_banner" target="_blank" rel="noopener noreferrer">Acessar o SenseCraft Robotics ↗</a>
    <a className="sensecraft-banner__link" href="/pt-br/sensecraft_robotics/">Guia do software</a>
  </div>
</div>

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp" />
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

<p align="center">
    <a href="./LICENSE">
        <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT" />
    </a>
    <img src="https://img.shields.io/badge/Python-3.12+-blue.svg" alt="Python Version" />
    <img src="https://img.shields.io/badge/Platform-Linux%20%7C%20Ubuntu-orange.svg" alt="Platform" />
    <img src="https://img.shields.io/badge/Framework-Pinocchio-yellow.svg" alt="Pinocchio" />
</p>

<p align="center">
  <strong>Braço robótico de 6 graus de liberdade · Suporte a múltiplos motores · Solucionador de cinemática · Planejamento de trajetória · Totalmente de código aberto</strong>
</p>

[reBot Arm B601-RS](https://wiki.seeedstudio.com/pt-br/rebot_b601_rs_getting_started/) é um projeto de braço robótico de código aberto lançado pela Seeed, dedicado a facilitar o aprendizado de inteligência incorporada. Disponibilizamos todos os projetos estruturais e códigos sem restrições, tornando a tecnologia robótica acessível a todos.

O [LeRobot](https://github.com/huggingface/lerobot/tree/main) se dedica a fornecer modelos, conjuntos de dados e ferramentas em PyTorch para robótica no mundo real. Seu objetivo é reduzir as barreiras de entrada na robótica, permitindo que todos contribuam e se beneficiem do compartilhamento de conjuntos de dados e modelos pré-treinados. O LeRobot integra metodologias de ponta validadas para aplicações no mundo real, com foco em aprendizado por imitação e aprendizado por reforço. Ele oferece um conjunto de modelos pré-treinados, conjuntos de dados com demonstrações coletadas por pessoas e ambientes de simulação, permitindo que os usuários comecem sem precisar montar um robô.

<GitHubStarButton owner="Seeed-Projects" repo="lerobot" />

Esta wiki fornece tutoriais de depuração para o reBot-DevArm e implementa a coleta de dados e o treinamento no framework LeRobot.

:::caution
Os tutoriais da Seeed Studio são atualizados rigorosamente de acordo com a documentação oficial. Se você encontrar problemas de software ou de ambiente que não consiga resolver, consulte primeiro as perguntas frequentes no final do artigo ou entre em contato com o atendimento ao cliente para participar do grupo de discussão SeeedStudio LeRobot. Você também pode fazer perguntas aqui: [LeRobot no GitHub](https://github.com/huggingface/lerobot) ou [Canal do Discord](https://discord.gg/8TnwDdjFGU).
:::

<!-- <div class="video-container">
<iframe width="900" height="600" src="//player.bilibili.com/player.html?bvid=BV1mFo7BiEwX&autoplay=0&muted=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div> -->

## Ambiente inicial do sistema

<Tabs groupId="lerobot-platform">
<TabItem value="ubuntu-x86" label="Ubuntu x86">

- Ubuntu 22.04/Ubuntu 24.04
- GPU NVIDIA com CUDA 12+ (opcional, para treinamento e inferência acelerados por GPU)
- Python 3.12
- Torch 2.6 (versões para CPU podem executar fluxos de trabalho básicos; versões para CUDA são necessárias para aceleração por GPU)

</TabItem>
<TabItem value="jetson-orin" label="Jetson Orin">

- Jetson JetPack 6.0 e 6.1; a versão 6.2 não é compatível
- Python 3.12
- Torch 2.3+

</TabItem>
</Tabs>

## Instalar o LeRobot

<!-- <div class="video-container">
<iframe width="900" height="600" src="//player.bilibili.com/player.html?bvid=BV12Fo7BvE7G&autoplay=0&muted=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div> -->

O LeRobot pode ser instalado e executado em máquinas apenas com CPU para fluxos de trabalho básicos. Se precisar de treinamento ou inferência acelerados por GPU, confirme se o computador possui uma GPU NVIDIA e instale versões do PyTorch e do Torchvision compatíveis com sua versão do CUDA.

<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">1</span>
<div className="rebot-step-content">
      #### 1. Instalar o Miniforge

```bash
cd ~
wget "https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-$(uname)-$(uname -m).sh"
bash Miniforge3-$(uname)-$(uname -m).sh

~/miniforge3/bin/conda init bash
source ~/.bashrc
```

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">2</span>
<div className="rebot-step-content">
      #### 2. Clonar o repositório do LeRobot

```bash
mkdir ~/rebot_lerobot
cd ~/rebot_lerobot
git clone https://github.com/Seeed-Projects/lerobot.git
```

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">3</span>
<div className="rebot-step-content">
      #### 3. Criar um ambiente Conda e instalar o LeRobot

:::tip
Para obter detalhes sobre os pacotes de funções, consulte:

- [lerobot-teleoperator-rebot-arm-102](https://github.com/Seeed-Projects/lerobot-teleoperator-rebot-arm-102)
- [lerobot-robot-seeed-b601](https://github.com/Seeed-Projects/lerobot-robot-seeed-b601)

:::

O repositório do LeRobot inclui um arquivo `pyproject.toml`. Crie um ambiente Conda e instale todas as dependências.

```bash
cd ~/rebot_lerobot

# Create the conda environment (Python 3.12)
conda create -y -n lerobot python=3.12

# Activate the environment
conda activate lerobot

# Install the main LeRobot project in editable mode
pip install -e ./lerobot

# Add the dependency packages
pip install lerobot-teleoperator-rebot-arm-102
pip install lerobot-robot-seeed-b601
pip install motorbridge
```

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">4</span>
<div className="rebot-step-content">
      #### 4. Instalar dependências de vídeo

O ffmpeg é uma dependência para decodificação de vídeo. Instale-o com o Conda:

```bash
conda install ffmpeg -c conda-forge
```

:::tip
**Notas sobre a versão**:

- Por padrão, o ffmpeg 7.X será instalado, com suporte ao codificador `libsvtav1`.
- Se encontrar problemas de compatibilidade de versão, instale o ffmpeg 7.1.1:

  ```bash
  conda install ffmpeg=7.1.1 -c conda-forge
  ```

- Verifique se o codificador `libsvtav1` é compatível usando `ffmpeg -encoders | grep svtav1`.

:::

<Tabs groupId="lerobot-platform" className="rebot-linked-platform-content">
<TabItem value="ubuntu-x86" label="Ubuntu x86">

O Ubuntu x86 não exige nenhuma outra configuração de dependências de vídeo. Continue na etapa 5.

</TabItem>
<TabItem value="jetson-orin" label="Jetson Orin">

:::note Dispositivos Jetson JetPack 6.0+

Em um dispositivo Jetson JetPack 6.0+, certifique-se de ter instalado o PyTorch e o Torchvision com suporte a GPU seguindo a etapa 5 [deste tutorial](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners/tree/main/3-Basic-Tools-and-Getting-Started/3.5-Pytorch) antes de executar os comandos a seguir.

```bash
conda install -y -c conda-forge "opencv>=4.10.0.84"  # Install OpenCV and other dependencies via conda, for Jetson JetPack 6.0+ only
conda remove opencv   # Uninstall OpenCV
pip3 install opencv-python==4.10.0.84  # Install the specified OpenCV version with pip3
conda uninstall numpy
pip3 install numpy==1.26.0  # This version must be compatible with torchvision
```

:::

</TabItem>
</Tabs>

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">5</span>
<div className="rebot-step-content">
      #### 5. Verificar o PyTorch e o Torchvision

A instalação do ambiente LeRobot com pip pode substituir o PyTorch e o Torchvision originais por versões para CPU, portanto verifique o resultado no Python.

```bash
python3
```

```python
import torch
print(torch.cuda.is_available())
exit()
```

Se a saída for `False`, o ambiente atual está usando a versão de CPU do PyTorch. Isso é esperado em computadores sem uma GPU NVIDIA, e você pode continuar com fluxos de trabalho básicos usando a CPU, embora o treinamento seja muito mais lento. Se o computador tiver uma GPU NVIDIA e você precisar de aceleração por GPU, instale as versões do PyTorch e do Torchvision compatíveis com sua versão do CUDA seguindo o [guia oficial do PyTorch](https://pytorch.org/index.html). Nesse caso, a verificação final deverá retornar `True`.

:::tip
Se você estiver usando um dispositivo Jetson, instale o PyTorch e o Torchvision com suporte a GPU seguindo [este tutorial](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners/blob/main/3-Basic-Tools-and-Getting-Started/3.3-Pytorch-and-Tensorflow/README.md#installing-pytorch-on-recomputer-nvidia-jetson).

As GPUs NVIDIA RTX série 50 exigem a versão de pré-lançamento do PyTorch com CUDA 12.8 ou posterior:

```bash
pip install --pre torch torchvision torchaudio --index-url https://download.pytorch.org/whl/nightly/cu128
```

:::

</div>
</section>
</div>

## Conecte os braços

:::warning
**Aviso de segurança:**
Desconecte a alimentação antes de conectar ou desconectar cabos JST, XT30 ou outros. Ligue a alimentação somente após confirmar que todos os cabos estão conectados corretamente.
O B601 RS e o B601 DM são parecidos. Certifique-se de distingui-los.
:::


### Monte e conecte o reBot Arm 102 (braço líder)

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-dm/02-1-connect-leader-dm-en.webp" />
</div>

<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">1</span>
<div className="rebot-step-content">
      <h4>Monte o reBot Arm 102</h4>
      <p className="rebot-step-label">Etapa 1</p>

Use grampos de marcenaria para fixar o reBot Arm 102 a uma mesa plana. Empurre a base suavemente para confirmar que ela não se move.

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">2</span>
<div className="rebot-step-content">
      <h4>Conecte os cabos</h4>
      <p className="rebot-step-label">Etapa 2</p>

As conexões consistem em dois caminhos:

* **Caminho do sinal (braço -> cabo USB-C -> computador)**
  1. Separe um cabo USB-C para conectar o braço ao computador (**não o conecte ao computador ainda; conecte-o quando chegar à vinculação da porta serial e procure dispositivos**).

* **Caminho da alimentação (braço -> fonte de alimentação de 12 V 2 A -> régua de tomadas)**
  1. Conecte o **adaptador de alimentação de 12 V 2 A** ao conector de alimentação do braço.
  2. Conecte o adaptador à régua de tomadas para ligar o braço.



---

</div>
</section>

</div>

### Monte e conecte o B601 RS (braço seguidor)
<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-rs/02-2-follower-wiring-overview-rs-en.png" />
</div>

<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">4</span>
<div className="rebot-step-content">
      <h4>Monte o B601 RS</h4>
      <p className="rebot-step-label">Etapa 4</p>

Use grampos tipo G para fixar o B601 RS a uma mesa plana. Gire o braço suavemente para a esquerda e para a direita para confirmar que a base não se move.

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">5</span>
<div className="rebot-step-content">
      <h4>Conecte os cabos</h4>
      <p className="rebot-step-label">Etapa 5</p>

Certifique-se de que a alimentação esteja desconectada antes de começar. As conexões consistem em dois caminhos:

* **Caminho do sinal (braço -> placa de separação de sinais -> USB-CAN -> computador)**
  1. Use um cabo XT30 2+2 para conectar a base do braço ao módulo de separação de sinais.
  2. Corte o cabo de 2 pinos. Conecte uma extremidade ao módulo de separação de sinais; conecte o fio vermelho da outra extremidade ao H do USB-CAN e o fio preto ao L.
  3. Conecte uma extremidade do USB-CAN ao computador por meio do cabo de extensão USB (**não o conecte ao computador ainda; conecte-o quando a vinculação da porta serial estiver pronta e procure dispositivos**).

* **Caminho da alimentação (braço -> placa de separação de sinais -> fonte de alimentação de 48 V 12,5 A -> tomada)**
  1. Use um cabo XT30 2+2 para conectar a base do braço ao módulo de separação de sinais.
  2. Use o cabo de alimentação XT30 para conectar o módulo de separação de sinais à fonte de alimentação de 48 V 12,5 A.
  3. Conecte a fonte de alimentação à tomada. Após confirmar que o braço está fixado, que os cabos estão corretos e que a área ao redor está desobstruída, ligue a alimentação.

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-rs/02-2-connect-follower-rs-en.webp" />
</div>


---

</div>
</section>

</div>

## Calibre o braço robótico

<!-- <div class="video-container">
<iframe width="900" height="600" src="//player.bilibili.com/player.html?bvid=BV1KFo7BiE1h&autoplay=0&muted=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div> -->

Em seguida, conecte a fonte de alimentação e o cabo de dados ao robô reBot B601-RS para calibrá-lo e garantir que os braços líder e seguidor tenham os mesmos valores de posição quando estiverem na mesma posição física. Essa calibração é essencial porque permite que uma rede neural treinada em um robô reBot B601-RS funcione em outro. Se precisar recalibrar o braço robótico, exclua completamente os arquivos em `~/.cache/huggingface/lerobot/calibration/robots` ou `~/.cache/huggingface/lerobot/calibration/teleoperators` e recalibre o braço robótico. Caso contrário, uma mensagem de erro será exibida. As informações de calibração do braço robótico serão armazenadas nos arquivos JSON desse diretório.

<Tabs>
<TabItem value="follower-arm" label="Braço seguidor">

:::tip
Se não conseguir se conectar ao braço seguidor, acesse a wiki de primeiros passos e tente usar a interface fornecida pelo motorbridge para verificar se o braço robótico está funcionando corretamente.
:::

O B601-RS só precisa ser calibrado uma vez após a montagem. Veja a seguir o comando de calibração. Consulte a figura para identificar a posição zero (garra totalmente fechada).

```bash

# follower
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can0 up

lerobot-calibrate \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan
```

  <div align="center">
      <img width={800}
      src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rs_0pos.jpg" />
  </div>

Se você usa Jetson (Jetpack 6.x), siga as instruções abaixo para encontrar o número da porta CAN correspondente ao seu Jetson.

```bash
for i in /sys/class/net/can*; do
    [ "$(basename "$(readlink -f "$i/device/driver" 2>/dev/null)")" = "pcan" ] && basename "$i"
done
```

saída:

```
cam2  # also maybe can0,can1,can x
```

O número da porta em todos os comandos subsequentes do braço seguidor deve corresponder à saída exibida aqui.

Se o Jetson não tiver o driver PCAN, a comunicação falhará continuamente. Consulte o guia de instalação do driver PCAN para Jetson na seção [Início rápido](https://wiki.seeedstudio.com/pt-br/rebot_b601_rs_getting_started/#3pcan-usb).

</TabItem>
<TabItem value="leader-arm" label="Braço líder">

As etapas de calibração são cruciais e afetam diretamente o funcionamento normal do braço robótico. Siga o processo rigorosamente.

:::tip
**Observações sobre a calibração do reBot 102 líder**:

- Quando a calibração começar, a posição atual de cada servo no reBot Arm 102 será **redefinida para zero**
- Os `joint_ranges` (limites das articulações) são obtidos do arquivo de configuração `config_rebot_arm_102_leader.py`, não dos dados de calibração
- Se uma articulação parecer sempre presa perto de um limite, verifique primeiro a configuração de `joint_ranges`
- As direções das articulações são definidas no arquivo de configuração. Se as direções não corresponderem, modifique a configuração em vez de recalibrar
- O reBot 102 líder usa um módulo USB para UART, normalmente mapeado para `/dev/ttyUSB*`
- Use `ls /dev/ttyUSB*` para verificar o número real da porta

Se esta for a primeira conexão, você poderá receber um erro informando que `/dev/ttyACM0` não foi encontrado. Isso ocorre porque o brltty está ocupando a porta serial. Execute as seguintes etapas:

```bash
sudo dmesg | grep ttyUSB #Check the last line shows "disconnected"
sudo apt remove brltty #Remove brltty
```

:::

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/102_zeroposition.jpg" />
</div>

Seguindo as instruções, mova o braço líder para a posição zero mostrada acima,

```bash
sudo chmod 666 /dev/ttyUSB0

lerobot-calibrate \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader
```

Mantenha-o imóvel e pressione Enter até que a calibração seja concluída.
Após a calibração, digite o seguinte comando para testar o braço líder.

```bash
python ./lerobot-teleoperator-rebot-arm-102/examples/read_raw_angles.py \
      --port /dev/ttyUSB0

#If you observe terminal output similar to the following printing continuously, and when at the zero position shown above, all joint output values are 0, then leader calibration is complete.
#shoulder_pan=    0.00  shoulder_lift=    0.00  elbow_flex=    0.00  wrist_flex=    0.00  wrist_yaw=    0.00  wrist_roll=    0.00  gripper=    0.00
```

</TabItem>
</Tabs>

## Teleoperação

:::danger
**Todos os cenários de movimento do braço robótico exigem a mesma atenção!**

Durante a teleoperação, se o sistema de braços robóticos mestre-escravo sofrer uma interrupção de energia, mau contato na alimentação ou desconexão da linha de sinal, primeiro interrompa o programa e retorne o braço robótico à sua posição inicial zero. Somente então reconecte a fonte de alimentação e reinicie o programa. Isso evita que a desordem dos dados cause movimentos descontrolados do braço robótico e possíveis riscos à segurança.

:::

Primeiro, conceda permissões às portas seriais:

```bash
# leader
sudo chmod 666 /dev/ttyUSB*
# follower
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can0 up
```

Execute a teleoperação:

```bash
lerobot-teleoperate \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader
```
<!-- <div class="video-container">
    <iframe
        width="900"
        height="600"
        src="https://player.bilibili.com/player.html?bvid=BV1A6JM62EeK&page=1&high_quality=1&danmaku=0&autoplay=0&muted=1"
        scrolling="no"
        border="0"
        frameborder="no"
        framespacing="0"
        allowfullscreen="true">
    </iframe>
</div> -->

## Adicionar câmeras

<Tabs>
<TabItem value="realsense" label="RealSense D435i / D405">

As câmeras de profundidade RealSense podem fornecer percepção RGB-D para o LeRobot e são adequadas para tarefas como reconhecimento de objetos, reconstrução de nuvens de pontos e manipulação robótica sobre mesas. Os modelos recomendados aqui são **RealSense D405** e **RealSense D435i**.

**RealSense D405**

<div align="center">
    <img width={420}
    src="https://files.seeedstudio.com/wiki/robotics/Sensor/Camera/RealsenseD405/D405.jpg" />
</div>
<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/RealSense-D405-3D-Camera-p-6758.html" target="_blank" rel="noopener noreferrer" aria-label="Buy RealSense D405">
    <span>Adquira agora</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

A RealSense D405 é uma câmera estéreo de profundidade de curto alcance, projetada para tarefas de alta precisão a curta distância, como manipulação robótica sobre mesas, com alcance operacional típico de **7 cm a 50 cm**.

**RealSense D435i**

<div align="center">
    <img width={420}
    src="https://files.seeedstudio.com/wiki/robotics/Sensor/Camera/RealsenseD435i/D435i_1.jpg" />
</div>
<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/Intel-RealSense-Depth-Camera-D435i-p-4423.html" target="_blank" rel="noopener noreferrer" aria-label="Buy RealSense D435i">
    <span>Adquira agora</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

A RealSense D435i combina detecção de profundidade, captura de imagens RGB e uma IMU, sendo adequada para aplicações de médio e curto alcance, como reconstrução 3D, SLAM e percepção do ambiente por robôs.

<div className="rebot-step-flow">
<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Alterne para a ramificação da câmera</h4>
    <p className="rebot-step-label">Etapa 1</p>

O suporte atual a câmeras está disponível na ramificação `DepthCameraSupport`:

```bash
git checkout DepthCameraSupport
git pull origin DepthCameraSupport
```

Confirme a ramificação atual:

```bash
git branch --show-current
```

Saída esperada:

```bash
DepthCameraSupport
```

  </div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>Instale o RealSense</h4>
    <p className="rebot-step-label">Etapa 2</p>

Se você usa apenas o RealSense:

```bash
pip install -e ".[realsense]"
```

  </div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>Conceda permissões aos dispositivos USB</h4>
    <p className="rebot-step-label">Etapa 3</p>

```bash
sudo chmod a+rw /dev/bus/usb/*/*
```

  </div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">4</span>
  <div className="rebot-step-content">
    <h4>Detecte as câmeras</h4>
    <p className="rebot-step-label">Etapa 4</p>

```bash
lerobot-find-cameras realsense
```

Esta etapa exibirá:

- Modelo da câmera
- Número de série
- Informações USB
- Configuração padrão do fluxo

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">5</span>
  <div className="rebot-step-content">
    <h4>Execute o exemplo do RealSense</h4>
    <p className="rebot-step-label">Etapa 5</p>

Teste com duas câmeras RealSense:

```bash
lerobot-teleoperate \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan \
    --robot.cameras='{
    d435i_color: {
      type: realsense_d435i_color,
      serial_number_or_name: "419522072950",
      width: 640,
      height: 480,
      fps: 30,
      color_mode: rgb,
      color_stream_format: rgb8,
      rotation: 0,
      warmup_s: 1
    },
    d435i_depth: {
      type: realsense_d435i_depth,
      serial_number_or_name: "419522072950",
      width: 640,
      height: 480,
      fps: 30,
      max_depth_m: 2.0,
      depth_alpha: 0.2,
      rotation: 0,
      warmup_s: 5
    },
    d405_color: {
      type: realsense_d405_color,
      serial_number_or_name: "409122273421",
      width: 640,
      height: 480,
      fps: 30,
      color_mode: rgb,
      color_stream_format: rgb8,
      rotation: 0,
      warmup_s: 1
    },
    d405_depth: {
      type: realsense_d405_depth,
      serial_number_or_name: "409122273421",
      width: 640,
      height: 480,
      fps: 30,
      depth_alpha: 0.03,
      rotation: 0,
      warmup_s: 5
    }
  }' \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader \
    --display_data=true
```

  </div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">6</span>
  <div className="rebot-step-content">
    <h4>Revise as configurações dos parâmetros</h4>
    <p className="rebot-step-label">Etapa 6</p>

- `depth_alpha` controla o fator de escala da imagem de profundidade e pode ser ajustado com base no resultado exibido e na faixa de distância desejada.
- Se você conectar três ou mais câmeras de profundidade, recomenda-se reduzir `fps` para `15` para melhorar a estabilidade geral.
- Recomenda-se manter a resolução em `640x480` para obter um melhor equilíbrio entre estabilidade e desempenho em tempo real.

</div>
</section>
</div>

</div>

</TabItem>

<TabItem value="orbbec-gemini2" label="Orbbec Gemini 2 / 305 / 336">

<div align="center">
    <img width={800}
    src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/0/-/0-101090144--orbbec-gemini-2-3d-camera.jpg" />
</div>
<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/Orbbec-Gemini-2-3D-Camera-p-6464.html" target="_blank" rel="noopener noreferrer">
    <span>Adquira agora</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

fornecendo fluxos sincronizados de RGB e profundidade com alinhamento preciso entre profundidade e cor. Combinada com detecção estéreo de profundidade e uma IMU integrada de 6 eixos, ela é adequada para tarefas robóticas como detecção de objetos, percepção 3D, mapeamento e navegação. Seu design compacto e o suporte completo ao SDK da Orbbec a tornam adequada tanto para pesquisa quanto para implantação em ambientes reais.

<div align="center">
    <img width={400}
    src="https://files.seeedstudio.com/wiki/robotics/Sensor/Camera/Orbbec_Gemini_336/orbbec336.webp" />
</div>

A Gemini 336 é um novo membro da série Gemini 330. Ela herda o excelente desempenho de profundidade da Gemini 335 e melhora ainda mais a qualidade das imagens de profundidade em áreas internas com superfícies refletivas, regiões escuras em cenas de alta faixa dinâmica e ambientes externos iluminados. Para aplicações robóticas, ela pode fornecer dados de profundidade mais estáveis e de alta qualidade para tarefas como percepção, localização e manipulação.

Você também pode experimentar o fluxo de trabalho da Orbbec abaixo com a Gemini 305. O SDK Python da Orbbec oferece suporte a esse modelo, mas este tutorial não fornece validação de hardware da Gemini 305 com o LeRobot. Detecte a câmera e confirme seus perfis de fluxo de cor e profundidade antes da teleoperação ou da coleta de dados.

<div className="rebot-step-flow">
<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Alterne para a ramificação da câmera</h4>
    <p className="rebot-step-label">Etapa 1</p>

O suporte atual a câmeras está disponível na ramificação `DepthCameraSupport`:

```bash
cd ~/rebot_lerobot/lerobot
git checkout DepthCameraSupport
git pull origin DepthCameraSupport
```

Confirme a ramificação atual:

```bash
git branch --show-current
```

Saída esperada:

```bash
DepthCameraSupport
```

  </div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>Instale o Orbbec</h4>
    <p className="rebot-step-label">Etapa 2</p>

```bash
pip install -e ".[orbbec]"
```

  </div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>Conceda permissões aos dispositivos USB</h4>
    <p className="rebot-step-label">Etapa 3</p>

```bash
sudo chmod a+rw /dev/bus/usb/*/*
```

  </div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">4</span>
  <div className="rebot-step-content">
    <h4>Detectar câmeras</h4>
    <p className="rebot-step-label">Etapa 4</p>

```bash
lerobot-find-cameras orbbec
```

Esta etapa exibirá:

- Modelo da câmera
- Número de série
- Informações USB
- Configuração padrão do fluxo

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">5</span>
  <div className="rebot-step-content">
    <h4>Executar o exemplo da Orbbec</h4>
    <p className="rebot-step-label">Etapa 5</p>

Teste com uma única câmera Orbbec: substitua as duas ocorrências de `YOUR_CAMERA_SERIAL` pelo número de série detectado da mesma câmera. As resoluções e a taxa de quadros abaixo são exemplos, não uma configuração validada para a Gemini 305. Altere-as para perfis compatíveis com sua câmera e use a mesma taxa de quadros para ambos os fluxos.

Os exemplos posteriores de coleta de dados e inferência usam câmeras OpenCV por padrão. Para a Gemini 305, substitua os valores de `--robot.cameras` pela configuração Orbbec verificada e mantenha as chaves das câmeras consistentes entre a coleta e a inferência.

```bash
lerobot-teleoperate \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan \
    --robot.cameras='{
    orbbec_color: {
      type: orbbec_color,
      serial_number_or_name: "YOUR_CAMERA_SERIAL",
      width: 640,
      height: 480,
      fps: 30,
      color_mode: rgb,
      rotation: 0,
      warmup_s: 1
    },
    orbbec_depth: {
      type: orbbec_depth,
      serial_number_or_name: "YOUR_CAMERA_SERIAL",
      width: 640,
      height: 400,
      fps: 30,
      depth_alpha: 0.2,
      rotation: 0,
      warmup_s: 5
    }
  }' \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader \
    --display_data=true
```

  </div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">6</span>
  <div className="rebot-step-content">
    <h4>Revisar as configurações dos parâmetros</h4>
    <p className="rebot-step-label">Etapa 6</p>

- `depth_alpha` controla o fator de escala da imagem de profundidade. Um bom ponto de partida é `0.2`; depois, você pode ajustá-lo com base no resultado exibido.
- Se você conectar três ou mais câmeras de profundidade, recomenda-se reduzir `fps` para `15` para obter maior estabilidade.
- Cor e profundidade podem usar resoluções diferentes, mas cada resolução, taxa de quadros e formato deve ser compatível com a câmera. O driver solicita `RGB` para cor e `Y16` para profundidade. O comando de detecção informa os perfis padrão, não a lista completa; consulte o [SDK Python da Orbbec](https://github.com/orbbec/pyorbbecsdk) para consultar os perfis compatíveis.

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">7</span>
  <div className="rebot-step-content">
    <h4>Solucionar problemas comuns</h4>
    <p className="rebot-step-label">Etapa 7</p>

Se você encontrar o seguinte erro:

```bash
No Orbbec camera found for 'XXXX'
```

isso geralmente significa que o número de série na configuração não corresponde ao dispositivo conectado no momento. Execute:

```bash
lerobot-find-cameras orbbec
```

Em seguida, confirme o `serial` real e atualize `serial_number_or_name` no seu comando.

**💡 Autoria e contribuição**

- Autores: Zhang Jiaquan, Wang Wenzhao - Universidade Normal do Sul da China

</div>
</section>
</div>

</div>

</TabItem>

<TabItem value="generic-camera" label="Câmera genérica">

Para instanciar uma câmera, você precisa de um identificador de câmera. Esse identificador pode mudar se você reiniciar o computador ou reconectar a câmera, um comportamento que depende principalmente do sistema operacional.

Para encontrar os índices das câmeras conectadas ao seu sistema, execute o seguinte script:

```bash
lerobot-find-cameras opencv # or realsense for Intel Realsense cameras
```

O terminal exibirá informações relevantes sobre as câmeras.

```markdown
--- Detected Cameras ---
Camera #0:
  Name: OpenCV Camera @ 0
  Type: OpenCV
  Id: 0
  Backend api: AVFOUNDATION
  Default stream profile:
    Format: 16.0
    Width: 1920
    Height: 1080
    Fps: 15.0
--------------------
(more cameras ...)
```

Você pode encontrar as imagens capturadas por cada câmera no diretório `~/lerobot/outputs/captured_images`.

:::warning
Ao usar câmeras Intel RealSense no **macOS**, você pode receber este erro: **"Erro ao encontrar câmeras RealSense: falha ao definir o estado de energia"**. Isso pode ser resolvido executando o mesmo comando com permissões de `sudo`. Observe que o uso de câmeras RealSense no **macOS** é instável.
:::

Depois disso, você poderá exibir as imagens das câmeras no computador enquanto realiza a teleoperação, executando o código a seguir. Isso é útil para preparar sua configuração antes de gravar seu primeiro conjunto de dados.

```bash
lerobot-teleoperate \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan \
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader \
    --display_data=true
```

:::tip
As imagens no formato `fourcc: "MJPG"` são compactadas. Você pode experimentar resoluções mais altas e também tentar o formato `YUYV`. No entanto, este último reduzirá a resolução da imagem e os FPS, causando atrasos na operação do braço robótico. Atualmente, o formato `MJPG` permite usar 3 câmeras com resolução de `1920*1080`, mantendo `30FPS`. No entanto, ainda não é recomendável conectar 2 câmeras a um computador pelo mesmo hub USB.
:::

Se você tiver mais câmeras, poderá alterar o parâmetro `--robot.cameras` para adicioná-las. Observe o formato de `index_or_path`, que é determinado pelo último dígito do ID da câmera exibido por `python -m lerobot.find_cameras opencv`.

Por exemplo, se você quiser adicionar uma câmera:

<!-- TODO: reBot multi-camera configuration command -->
```bash
lerobot-teleoperate \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan \
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader \
    --display_data=true
```

</TabItem>

<TabItem value="camera-mount" label="Suporte para câmera">

**Instalação do suporte para câmera**

Fixe a posição da câmera para uma coleta de dados sem interferências. O suporte permite ajuste livre em vários ângulos, incluindo vistas de cima + pulso e de cima + lateral. Funciona com câmeras USB comuns e câmeras de profundidade, como D435i, D405 e Gemini 2. É compatível com os braços robóticos SO-ARM101 e reBot. Pode ser usado com a caixa de experimentos para coleta de dados, e você pode reutilizar conjuntos de dados e modelos baixados imediatamente.

<div class="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/2r3tvA7oJ_c" title="YouTube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/Robot-Arm-Camera-Mount-for-LeRobot-SO-10&reBot-B601-p-7003.html" target="_blank" rel="noopener noreferrer">
    <span>Compre agora</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

</TabItem>
</Tabs>

## Coleta de conjuntos de dados

<!-- <div class="video-container">
<iframe width="900" height="600" src="//player.bilibili.com/player.html?bvid=BV1W3okBNEAJ&autoplay=0&muted=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div> -->

<Tabs>
<TabItem value="local-dataset" label="Salvar localmente">

<!-- TODO: reBot local data collection command -->
```bash
lerobot-record \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan \
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader \
    --display_data=true \
    --dataset.repo_id=seeed_rebot_b601_rs/test \
    --dataset.num_episodes=5 \
    --dataset.single_task="Grab the black cube" \
    --dataset.push_to_hub=false \
    --dataset.episode_time_s=30 \
    --dataset.reset_time_s=30
```

Entre eles, `repo_id` pode ser personalizado, e `push_to_hub=false`. Por fim, o conjunto de dados será salvo no diretório `~/.cache/huggingface/lerobot` da pasta pessoal, onde a pasta `seeed_rebot_b601_rs/test` mencionada anteriormente será criada.

</TabItem>

<TabItem value="hugging-face-hub" label="Enviar para o Hugging Face Hub">

- Se você quiser usar os recursos do Hugging Face Hub para enviar seu conjunto de dados e ainda não tiver feito isso, certifique-se de ter feito login usando um token com acesso de gravação, que pode ser gerado nas [configurações do Hugging Face](https://huggingface.co/settings/tokens):

```bash
huggingface-cli login --token ${HUGGINGFACE_TOKEN} --add-to-git-credential
```

Armazene o nome do seu repositório Hugging Face em uma variável para executar estes comandos:

```bash
HF_USER=$(huggingface-cli whoami | head -n 1)
echo $HF_USER
```

Grave 5 episódios e envie seu conjunto de dados para o Hub:

<!-- TODO: reBot data collection and upload to Hugging Face command -->
```bash
lerobot-record \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan \
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader \
    --display_data=true \
    --dataset.repo_id=${HF_USER}/record-test \
    --dataset.num_episodes=5 \
    --dataset.single_task="Grab the black cube" \
    --dataset.push_to_hub=true \
    --dataset.episode_time_s=30 \
    --dataset.reset_time_s=30
```

Você verá muitas linhas como esta:

```bash
INFO 2024-08-10 15:02:58 ol_robot.py:219 dt:33.34 (30.0hz) dtRlead: 5.06 (197.5hz) dtWfoll: 0.25 (3963.7hz) dtRfoll: 6.22 (160.7hz) dtRlaptop: 32.57 (30.7hz) dtRphone: 33.84 (29.5hz)
```

</TabItem>
</Tabs>

**Função de gravação**

A função **record** fornece um conjunto de ferramentas para capturar e gerenciar dados durante a operação do robô.

**1. Armazenamento de dados**

- Os dados usam o formato `LeRobotDataset` e são armazenados em disco durante a gravação.
- Por padrão, o conjunto de dados é enviado para sua página no Hugging Face após a gravação.
- Para desativar o envio, use: `--dataset.push_to_hub=False`.

**2. Pontos de verificação e retomada**

- Pontos de verificação são criados automaticamente durante a gravação.
- Para retomar após uma interrupção, execute novamente o mesmo comando com: `--resume=true`

⚠️ **Observação importante**: Ao retomar, defina `--dataset.num_episodes` como o número de episódios adicionais a gravar (não o número total desejado de episódios no conjunto de dados).

- Para iniciar a gravação do zero, **exclua manualmente** o diretório do conjunto de dados.

**3. Parâmetros de gravação**

Configure o fluxo de gravação de dados usando argumentos de linha de comando:

| Parâmetro | Descrição | Padrão |
| ------ | ------ | -------- |
| --dataset.episode_time_s | Duração de cada episódio de dados (segundos) | 60 |
| --dataset.reset_time_s | Tempo de reinicialização do ambiente após cada episódio (segundos) | 60 |
| --dataset.num_episodes | Total de episódios a gravar | 50 |

**4. Controles de teclado durante a gravação**

Controle o fluxo de gravação de dados usando atalhos de teclado:

| Tecla | Ação |
| ---- | ------ |
| → (seta para a direita) | Interrompe antecipadamente o episódio ou a reinicialização atual; passa para o próximo. |
| ← (seta para a esquerda) | Cancela o episódio atual; grava-o novamente. |
| ESC | Interrompe a sessão imediatamente, codifica os vídeos e envia o conjunto de dados. |

:::tip
Se as teclas pressionadas não responderem, talvez seja necessário instalar uma versão anterior do pynput, como a versão 1.6.8.

```bash
pip install pynput==1.6.8
```

:::

**Dicas para coletar dados**

- **Sugestão de tarefa**: Pegue objetos em diferentes locais e coloque-os em um recipiente.
- **Escala**: Grave ≥50 episódios (10 episódios por local).
- **Consistência**:
  - Mantenha as câmeras fixas.
  - Mantenha o comportamento de preensão idêntico.
  - Certifique-se de que os objetos manipulados estejam visíveis nas imagens das câmeras.
- **Progressão**:
  - Comece com uma preensão confiável antes de adicionar variações (novos locais, técnicas de preensão, ajustes de câmera).
  - Evite aumentar a complexidade rapidamente para prevenir falhas.

💡 **Regra geral**: Você deve ser capaz de realizar a tarefa sozinho olhando apenas para as imagens das câmeras na tela.

Se quiser se aprofundar nesse tópico importante, confira a [publicação no blog](https://huggingface.co/blog/lerobot-datasets#what-makes-a-good-dataset) que escrevemos sobre o que torna um conjunto de dados bom.

**Solução de problemas**

Problema específico do Linux:
Se as teclas de seta para a direita, seta para a esquerda ou ESC não responderem durante a gravação:

- Verifique se a variável de ambiente `$DISPLAY` está definida (consulte as [limitações do pynput](https://pynput.readthedocs.io/en/latest/limitations.html)).

## Visualizar o conjunto de dados

```bash
echo ${HF_USER}/rebot_test
```

Se você enviou os dados, também pode visualizá-los localmente com o seguinte comando:

```bash
lerobot-dataset-viz \
  --repo-id ${HF_USER}/rebot_test \
  --episode-index 0 \
  --display-compressed-images=false
```

Se você usou `--dataset.push_to_hub=false` e não enviou os dados, também pode visualizá-los localmente com:

```bash
lerobot-dataset-viz \
  --repo-id seeed_rebot_b601_rs/test \
  --episode-index 0 \
  --display-compressed-images=false
```

Aqui, `seeed_rebot_b601_rs/test` é o nome personalizado de `repo_id` definido durante a coleta de dados.

## Reproduzir um episódio

:::tip
Instável; pode ser ignorado ou testado.
:::

Agora, tente reproduzir o primeiro conjunto de dados no seu robô:

<!-- TODO: reBot dataset replay command -->
```bash
lerobot-replay \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.can_adapter=socketcan \
    --robot.id=follower1 \
    --dataset.repo_id=seeed_rebot_b601_rs/test \
    --dataset.episode=0
```

Neste ponto, o robô deve executar as mesmas ações que você realizou por teleoperação durante a gravação.

## Treinamento e avaliação

<Tabs>
<TabItem value="act" label="ACT">

Consulte o tutorial oficial [ACT](https://huggingface.co/docs/lerobot/act)

**Treinamento**

Para treinar uma política que controle seu robô, use o script `python -m lerobot.scripts.train`. Alguns parâmetros são obrigatórios. Veja um exemplo de comando:

```bash
lerobot-train \
  --dataset.repo_id=${HF_USER}/rebot_test \
  --policy.type=act \
  --output_dir=outputs/train/act_rebot_test \
  --job_name=act_rebot_test \
  --policy.device=cuda \
  --wandb.enable=false \
  --steps=300000
```

**Se quiser treinar com um conjunto de dados local, certifique-se de que o `repo_id` corresponda ao nome usado durante a coleta de dados e adicione `--policy.push_to_hub=false`.**

```bash
lerobot-train \
  --dataset.repo_id=seeed_rebot_b601_rs/test \
  --policy.type=act \
  --output_dir=outputs/train/act_rebot_test \
  --job_name=act_rebot_test \
  --policy.device=cuda \
  --wandb.enable=false \
  --policy.push_to_hub=false \
  --steps=300000
```

:::tip

Se você estiver usando uma GPU da série RTX 50, precisará adicionar `--dataset.video_backend=pyav` para contornar APIs ausentes na versão de prévia do torchvision. O comando de treinamento fica assim:

```bash
lerobot-train \
  --dataset.repo_id=seeed_rebot_b601_rs/test \
  --dataset.video_backend=pyav \
  --policy.type=act \
  --output_dir=outputs/train/act_rebot_test \
  --policy.device=cuda \
  --wandb.enable=false \
  --policy.push_to_hub=false \
  --steps=300000
```

:::

Explicação do comando

- **Especificação do conjunto de dados**: Fornecemos o conjunto de dados por meio do parâmetro `--dataset.repo_id=${HF_USER}/rebot_test`.
- **Etapas de treinamento**: Alteramos o número de etapas de treinamento usando `--steps=300000`. O algoritmo usa 800000 etapas por padrão; ajuste esse valor de acordo com a dificuldade da sua tarefa. Em caso de dúvida, você pode definir um valor maior, pois pontos de verificação são gerados durante o treinamento e a avaliação pode ser retomada a partir de qualquer um deles.
- **Tipo de política**: Especificamos a política com `policy.type=act`. Da mesma forma, você pode alternar entre políticas como [`act`, `diffusion`, `pi0`, `pi0fast`, `sac`, `smolvla`]. Isso carregará a configuração de `configuration_act.py`. É importante destacar que essa política se adaptará automaticamente aos estados e às ações dos motores do robô e ao número de câmeras, pois essas informações já estão armazenadas no conjunto de dados.
- **Seleção do dispositivo**: Usamos `policy.device=cuda` porque estamos treinando em uma GPU Nvidia, mas você pode usar `policy.device=mps` para treinar em Apple Silicon.
- **Ferramenta de visualização**: Usamos `wandb.enable=true` para visualizar gráficos de treinamento com o [Weights and Biases](https://docs.wandb.ai/quickstart). Isso é opcional, mas, se você usar a ferramenta, certifique-se de ter feito login executando `wandb login`.

**Avaliação**

Você pode usar a função `record` de [`lerobot/record.py`](https://github.com/huggingface/lerobot/blob/main/lerobot/record.py), mas com um ponto de verificação da política como entrada. Por exemplo, execute este comando para gravar 10 episódios de avaliação:

```bash
lerobot-record \
  --robot.type=seeed_b601_rs_follower \
  --robot.port=can0 \
  --robot.can_adapter=socketcan \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \
  --robot.id=follower1 \
  --display_data=false \
  --dataset.repo_id=seeed/eval_test123 \
  --dataset.single_task="Put lego brick into the transparent box" \
  --policy.path=outputs/train/act_rebot_test/checkpoints/last/pretrained_model
```

1. O parâmetro `--policy.path` indica o caminho para o arquivo de pesos dos resultados do treinamento da sua política (por exemplo, `outputs/train/act_rebot_test/checkpoints/last/pretrained_model`). Se você enviar o arquivo de pesos resultante do treinamento do modelo para o Hub, também poderá usar o repositório do modelo (por exemplo, `${HF_USER}/act_rebot_test`).
2. O nome do conjunto de dados `dataset.repo_id` começa com `eval_`. Essa operação gravará vídeos e dados separadamente durante a avaliação, que serão salvos na pasta cujo nome começa com `eval_`, como `seeed/eval_test123`.
3. Se você encontrar `File exists: 'home/xxxx/.cache/huggingface/lerobot/xxxxx/seeed/eval_xxxx'` durante a fase de avaliação, exclua primeiro a pasta cujo nome começa com `eval_` e execute o programa novamente.
4. Ao encontrar `mean is infinity. You should either initialize with stats as an argument or use a pretrained model`, observe que palavras-chave como `front` e `side` no parâmetro `--robot.cameras` devem ser exatamente iguais às usadas na coleta do conjunto de dados.

</TabItem>

<TabItem value="smolvla" label="SmolVLA">

Consulte o tutorial oficial [SmolVLA](https://huggingface.co/docs/lerobot/smolvla).

SmolVLA é um **modelo fundamental leve para robótica** fornecido pela Hugging Face. Ele foi projetado para permitir que você use seu próprio conjunto de dados LeRobot gravado e **faça um ajuste fino rapidamente** para obter resultados em robôs reais.

Em resumo, suas entradas e saídas são:

- Entrada: imagens de várias câmeras + estado atual do robô (sensores, articulações etc.) + uma instrução de tarefa em linguagem natural
- Saída: um bloco contínuo de ações para comandar o braço robótico na execução da tarefa

```bash
pip install -e ".[smolvla]"
```

**Coleta de conjuntos de dados (recomendado)**

SmolVLA é um "modelo fundamental". Para obter um bom desempenho na sua bancada, com suas câmeras, garra e objetos, normalmente é necessário ajustá-lo com seus próprios dados.

- Comece com cerca de 50 episódios (uma quantidade muito pequena pode prejudicar o aprendizado e a generalização).
- Se sua tarefa tiver "variáveis" (por exemplo, diferentes posições do cubo na mesa), garanta que cada variação tenha demonstrações suficientes:
  - Exemplo: 5 posições × 10 episódios cada = 50 episódios
- Pela experiência: gravar apenas 25 episódios geralmente é insuficiente. Tanto a qualidade quanto a quantidade dos dados são importantes.

**Treinamento**

Use `smolvla_base` (o modelo pré-treinado de 450 milhões de parâmetros) como ponto de partida e faça o ajuste fino com seu conjunto de dados. O exemplo oficial treina por 20 mil etapas; em uma única A100, isso leva cerca de 4 horas (apenas como referência; o tempo real varia conforme o hardware).

Se você não tiver uma GPU disponível, considere treinar usando um notebook do Colab (consulte o tutorial oficial).

```bash
lerobot-train \
  --policy.path=lerobot/smolvla_base \
  --dataset.repo_id=${HF_USER}/mydataset \
  --batch_size=64 \
  --steps=20000 \
  --output_dir=outputs/train/my_smolvla \
  --job_name=my_smolvla_training \
  --policy.device=cuda \
  --wandb.enable=true
```

Dicas:

- Se a memória se esgotar, reduza primeiro `--batch_size`. Quando funcionar, aumente-o gradualmente.
- Para consultar os parâmetros disponíveis: `lerobot-train --help`

**Avaliação**

A fase de avaliação carrega seu modelo ajustado, permite que o robô execute a tarefa e registra o processo de avaliação como um novo conjunto de dados (para revisar vídeos e analisar resultados).

```bash
lerobot-record \
  --robot.type=seeed_b601_rs_follower \
  --robot.port=can0 \
  --robot.can_adapter=socketcan \
  --robot.id=follower1 \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \
  --dataset.single_task="Grasp a lego block and put it in the bin." \
  --dataset.repo_id=${HF_USER}/eval_DATASET_NAME_test \
  --dataset.episode_time_s=50 \
  --dataset.num_episodes=10 \
  --policy.path=${HF_USER}/FINETUNE_MODEL_NAME
```

Como preencher os parâmetros:

- `--robot.port`: Altere para a porta serial reconhecida em sua máquina (geralmente `can0` ou `/dev/ttyACM0`).
- `--robot.id`: O ID do seu robô (deve corresponder ao usado durante a calibração e a gravação).
- `--robot.cameras`: Altere para o `index_or_path` da sua câmera real e garanta que as chaves das câmeras (por exemplo, `front`, `side`) correspondam exatamente às usadas na gravação do conjunto de dados.
- `--dataset.single_task`: Deve corresponder à descrição da tarefa usada na gravação do conjunto de dados.
- `--dataset.repo_id`: O nome do conjunto de dados de saída da avaliação; se você estiver conectado à Hugging Face, ele será criado e enviado na sua conta.
- `--policy.path`:
  - Se o modelo estiver localmente: informe o caminho dos pesos no diretório de saída do treinamento (por exemplo, `outputs/train/my_smolvla/checkpoints/last/pretrained_model`)
  - Se o modelo estiver no Hub: informe `${HF_USER}/FINETUNE_MODEL_NAME`

Opcional: se quiser "teleoperar manualmente para ajustar" entre os episódios de avaliação, você pode adicionar a teleoperação (preencha de acordo com seu dispositivo e sua configuração):

```bash
--teleop.type=rebot_arm_102_leader \
--teleop.port=/dev/ttyUSB0 \
--teleop.id=rebot_arm_102_leader
```

</TabItem>

<TabItem value="pi0" label="Pi0">

Consulte o tutorial oficial [Pi0](https://huggingface.co/docs/lerobot/pi0).

π₀ (Pi0) é um modelo de **visão, linguagem e ação** proposto pela Physical Intelligence para um controle mais "geral" de robôs. Você pode entendê-lo assim: ele consegue tanto ver imagens de câmeras quanto compreender uma instrução em linguagem natural e, em seguida, gerar ações para controlar o braço robótico.

Usá-lo no LeRobot é simples: basta definir o tipo de política como `--policy.type=pi0` durante o treinamento (não é necessário repetir os conceitos gerais de treinamento e avaliação abordados na seção ACT).

```bash
pip install -e ".[pi]"
```

:::tip
Se você estiver usando uma versão mais antiga do LeRobot (por exemplo, 0.4.0), talvez seja necessário instalar a dependência `pi` a partir do código-fonte no GitHub (a documentação oficial corrigirá isso em uma atualização posterior):

```bash
pip install "lerobot[pi]@git+https://github.com/huggingface/lerobot.git"
```

:::

**Treinamento**

```bash
lerobot-train \
  --policy.type=pi0 \
  --dataset.repo_id=${HF_USER}/my_dataset \
  --job_name=pi0_training \
  --output_dir=outputs/pi0_training \
  --policy.pretrained_path=lerobot/pi0_base \
  --policy.repo_id=${HF_USER}/my_pi0_policy \
  --policy.compile_model=true \
  --policy.gradient_checkpointing=true \
  --policy.dtype=bfloat16 \
  --policy.freeze_vision_encoder=false \
  --policy.train_expert_only=false \
  --steps=3000 \
  --policy.device=cuda \
  --batch_size=32 \
  --wandb.enable=false
```

Parâmetros comuns (apenas os específicos do Pi0 ou os ajustados com mais frequência):

- `--policy.pretrained_path=lerobot/pi0_base`: Modelo base. A versão oficial também fornece `lerobot/pi0_libero` (versão voltada ao conjunto de dados Libero); você pode experimentar a troca conforme sua tarefa.
- `--policy.compile_model=true`: Ativa a otimização por compilação; o treinamento pode ser mais rápido (a primeira compilação é mais lenta).
- `--policy.gradient_checkpointing=true`: Economiza bastante VRAM, sendo adequado quando ela é limitada.
- `--policy.dtype=bfloat16`: Precisão mista, mais favorável à velocidade e ao uso de VRAM (recomendado quando o hardware oferece suporte).
- `--policy.train_expert_only=true` (técnica para economizar VRAM): Congela a parte do modelo grande (VLM) e treina apenas o "especialista em ações" e as camadas de projeção; economiza mais VRAM, mas a capacidade de treinamento é mais limitada, sendo adequado para começar ou fazer experimentos rápidos com poucos dados.

**Avaliação**

```bash
lerobot-record \
  --robot.type=seeed_b601_rs_follower \
  --robot.port=can0 \
  --robot.can_adapter=socketcan \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \
  --robot.id=follower1 \
  --display_data=false \
  --dataset.repo_id=${HF_USER}/eval_my_pi0_test \
  --dataset.single_task="Put lego brick into the transparent box" \
  --dataset.episode_time_s=50 \
  --dataset.num_episodes=10 \
  --policy.path=outputs/pi0_training/checkpoints/last/pretrained_model
```

</TabItem>

<TabItem value="pi05" label="Pi0.5">

Consulte o tutorial oficial [Pi0.5](https://huggingface.co/docs/lerobot/pi05).

π₀.₅ (Pi0.5) também é um modelo de **visão, linguagem e ação** proposto pela Physical Intelligence, que pode ser entendido como uma "versão aprimorada" do π₀, com foco em uma maior capacidade de **generalização em ambientes abertos**: não apenas apresentar bom desempenho em cenários fixos vistos durante o treinamento, mas também concluir tarefas com mais confiabilidade em novos ambientes, com novos objetos e em novas disposições.

A "generalização" abordada pode ser dividida, de forma geral, em três níveis (exemplos para facilitar a compreensão):

- **Camada física**: Pegar uma colher ou um prato desconhecido sabendo como segurá-lo (pelo cabo ou pela borda) e operar em ambientes desorganizados.
- **Camada semântica**: Entender "onde colocar as coisas / qual ferramenta usar", por exemplo, sapatos devem ir na sapateira e roupas no cesto de roupa suja.
- **Camada ambiental**: Adaptar-se a cenários "desorganizados" mais realistas, como casas, escritórios, hospitais etc.

Para usá-lo no LeRobot: basta definir o tipo de política como `--policy.type=pi05`.

```bash
pip install -e ".[pi]"
```

:::tip
Se você estiver usando uma versão mais antiga do LeRobot (por exemplo, 0.4.0), talvez seja necessário instalar a dependência `pi` a partir do código-fonte no GitHub (a documentação oficial corrigirá isso em uma atualização posterior):

```bash
pip install "lerobot[pi]@git+https://github.com/huggingface/lerobot.git"
```

:::

**Treinamento**

```bash
lerobot-train \
  --dataset.repo_id=${HF_USER}/my_dataset \
  --policy.type=pi05 \
  --output_dir=outputs/pi05_training \
  --job_name=pi05_training \
  --policy.repo_id=${HF_USER}/my_pi05_policy \
  --policy.pretrained_path=lerobot/pi05_base \
  --policy.compile_model=true \
  --policy.gradient_checkpointing=true \
  --policy.dtype=bfloat16 \
  --policy.freeze_vision_encoder=false \
  --policy.train_expert_only=false \
  --steps=3000 \
  --policy.device=cuda \
  --batch_size=32 \
  --wandb.enable=false
```

Parâmetros comuns (relacionados ao Pi0.5):

- `--policy.pretrained_path=lerobot/pi05_base`: Modelo base. A versão oficial também fornece `lerobot/pi05_libero`.
- `--policy.train_expert_only=true` (técnica para economizar VRAM): Congela a parte do modelo grande (VLM) e treina apenas o "especialista em ações" e as camadas de projeção.
- `--policy.normalization_mapping=...`: Se as estatísticas de normalização do seu conjunto de dados não corresponderem ou estiverem ausentes, você pode usar esse mapeamento para impor um método de normalização.

Se seu conjunto de dados não tiver estatísticas de quantis (exigidas por algumas versões ou formatos), a versão oficial também oferece uma abordagem com script de conversão: complete ou converta as estatísticas do conjunto de dados antes do treinamento (consulte a documentação oficial para obter detalhes).

**Avaliação**

```bash
lerobot-record \
  --robot.type=seeed_b601_rs_follower \
  --robot.port=can0 \
  --robot.can_adapter=socketcan \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \
  --robot.id=follower1 \
  --display_data=false \
  --dataset.repo_id=${HF_USER}/eval_my_pi05_test \
  --dataset.single_task="Put lego brick into the transparent box" \
  --dataset.episode_time_s=50 \
  --dataset.num_episodes=10 \
  --policy.path=outputs/pi05_training/checkpoints/last/pretrained_model
```

</TabItem>

<TabItem value="groot-n15" label="GR00T N1.5">

Consulte o tutorial oficial [GR00T N1.5](https://huggingface.co/docs/lerobot/groot).

GR00T N1.5 é um modelo fundacional aberto fornecido pela NVIDIA para raciocínio robótico e aprendizado de habilidades mais gerais. É um modelo **compatível com diferentes configurações robóticas**: ele pode receber entradas multimodais, como **linguagem** e **imagens**, e executar tarefas de manipulação em diferentes ambientes.

Para usá-lo no LeRobot, é essencial definir o tipo de política como `--policy.type=groot`. Observação: o GR00T N1.5 atualmente tem requisitos de ambiente mais exigentes (depende do FlashAttention e requer uma GPU CUDA). Recomenda-se fazer o ACT / Pi0 funcionar primeiro antes de experimentar o GR00T.

**Instalação (importante)**

De acordo com a documentação oficial, o GR00T N1.5 requer **flash-attn** para funcionar e só pode ser usado em **dispositivos compatíveis com CUDA**.

Etapas recomendadas (execute na ordem):

1. Primeiro, configure o ambiente básico (Python, CUDA, drivers etc.) seguindo o guia de instalação. **Não instale `lerobot` nesta etapa**.
2. Instale o PyTorch (faixa de versões conforme os requisitos oficiais):

```bash
pip install "torch>=2.2.1,<2.8.0" "torchvision>=0.21.0,<0.23.0"
```

:::tip
Se você estiver usando a série RTX 50, precisará de: Python=3.10, CUDA=12.8, Torch=2.7.1

```bash
pip install torch==2.7.1 torchvision==0.22.1 torchaudio==2.7.1 --index-url https://download.pytorch.org/whl/cu128
```

:::

3. Instale a dependência do flash-attn e o próprio flash-attn:

```bash
pip install ninja "packaging>=24.2,<26.0"
pip install "flash-attn>=2.5.9,<3.0.0" --no-build-isolation
python -c "import flash_attn; print(f'Flash Attention {flash_attn.__version__} imported successfully')"
```

:::tip
Se você estiver usando a série RTX 50, precisará de: flash_attn=2.8.0

```bash
pip install flash_attn==2.8.0.post2 torch==2.7.1 --no-build-isolation
```

:::

4. Instale a dependência groot do LeRobot:

```bash
pip install "lerobot[groot]"
```

:::tip
Se a instalação do flash-attn falhar, geralmente isso está relacionado a (1) incompatibilidade entre as versões do PyTorch e do CUDA, (2) ausência de dependências de compilação ou (3) ambiente muito novo ou muito antigo. Nesse caso, consulte primeiro a documentação oficial do GR00T e o guia de instalação do PyTorch.
:::

**Treinamento (ajuste fino)**

A documentação oficial fornece um exemplo de treinamento com várias GPUs (`accelerate launch --multi_gpu ...`). Se você tiver apenas uma GPU, também poderá tentar executá-lo primeiro no modo de processo único (consulte a documentação oficial para obter detalhes sobre suporte e parâmetros).

Várias GPUs (as variáveis precisam ser substituídas):

```bash
accelerate launch \
  --multi_gpu \
  --num_processes=$NUM_GPUS \
  $(which lerobot-train) \
  --output_dir=$OUTPUT_DIR \
  --save_checkpoint=true \
  --batch_size=$BATCH_SIZE \
  --steps=$NUM_STEPS \
  --save_freq=$SAVE_FREQ \
  --log_freq=$LOG_FREQ \
  --policy.push_to_hub=true \
  --policy.type=groot \
  --policy.repo_id=$REPO_ID \
  --policy.tune_diffusion_model=false \
  --dataset.repo_id=$DATASET_ID \
  --wandb.enable=true \
  --wandb.disable_artifact=true \
  --job_name=$JOB_NAME
```

Explicação dos parâmetros (mais frequentemente modificados):

- `--dataset.repo_id`: Seu conjunto de dados de treinamento (`username/dataset_name` no Hub ou o `repo_id` correspondente no cache local).
- `--output_dir`: Diretório de saída do treinamento (os pesos e pontos de verificação serão armazenados aqui).
- `--steps`, `--batch_size`: Etapas de treinamento e tamanho do lote. Modelos grandes são sensíveis à quantidade de VRAM; se não funcionar, reduza primeiro o `batch_size`.
- `--policy.repo_id`: Se quiser enviar o modelo para o Hub, informe o nome do repositório de modelo que deseja criar.

**Avaliação (execução no robô)**

Após o treinamento, você pode usar `lerobot-record` para avaliação e gravação, assim como em outras políticas. Para usuários do reBot B601-RS com um único braço, consulte o seguinte comando:

```bash
lerobot-record \
  --robot.type=seeed_b601_rs_follower \
  --robot.port=can0 \
  --robot.can_adapter=socketcan \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30} }' \
  --robot.id=follower1 \
  --display_data=true \
  --dataset.repo_id=${HF_USER}/eval_groot_rebot \
  --dataset.num_episodes=10 \
  --dataset.single_task="Grab the black cube and put it in the box" \
  --policy.path=${HF_USER}/groot-rebot \
  --dataset.episode_time_s=30 \
  --dataset.reset_time_s=10
```

Licença: Este modelo segue a licença Apache 2.0 (em conformidade com o repositório original do GR00T).

</TabItem>

<TabItem value="peft" label="PEFT (opcional)">

PEFT (ajuste fino eficiente em parâmetros) é um conjunto de métodos e ferramentas de "adaptação eficiente em parâmetros" para adaptar grandes modelos pré-treinados a novas tarefas **sem atualizar todos os parâmetros do modelo**. Para as políticas pré-treinadas do LeRobot (por exemplo, SmolVLA, π₀ etc.), normalmente é possível treinar apenas um pequeno número de parâmetros de "adaptador" (por exemplo, LoRA) para obter resultados próximos aos do ajuste fino completo, reduzindo o uso de VRAM e o custo de treinamento.

**Instalação**

Instale a dependência opcional `peft` do LeRobot para usar parâmetros relacionados ao PEFT:

```bash
# Method 1: Source installation (in the lerobot root directory)
pip install -e ".[peft]"
```

```bash
# Method 2: pip installation
pip install "lerobot[peft]"
```

Para conhecer mais métodos de adaptação e explicações dos conceitos, consulte a documentação oficial:
[🤗 Documentação do PEFT](https://huggingface.co/docs/peft/index)

**Exemplo: ajuste fino do SmolVLA com LoRA (subtarefa libero_spatial do Libero)**

O exemplo a seguir mostra como realizar o ajuste fino com LoRA de `lerobot/smolvla_base` no conjunto de dados `HuggingFaceVLA/libero`. Os nomes dos parâmetros são baseados na versão atual do LeRobot; consulte também `lerobot-train --help`.

```bash
lerobot-train \
  --policy.path=lerobot/smolvla_base \
  --policy.repo_id=${HF_USER}/my_libero_smolvla_peft \
  --dataset.repo_id=HuggingFaceVLA/libero \
  --env.type=libero \
  --env.task=libero_spatial \
  --output_dir=outputs/train/my_libero_smolvla_peft \
  --job_name=my_libero_smolvla_peft \
  --policy.device=cuda \
  --steps=10000 \
  --batch_size=32 \
  --optimizer.lr=1e-3 \
  --peft.method_type=LORA \
  --peft.r=64
```

**Principais parâmetros do PEFT**

- `--peft.method_type`: Selecione o método PEFT. LoRA (adaptador de baixo posto) é um dos métodos mais usados.
- `--peft.r`: Posto do LoRA. Em geral, um posto maior significa maior capacidade de expressão, mas também mais parâmetros e maior uso de VRAM.

**Especificação das camadas para injetar LoRA (opcional)**

Por padrão, o PEFT normalmente injeta LoRA nas camadas de projeção mais importantes do modelo (por exemplo, `q_proj`, `v_proj` etc. do mecanismo de atenção) e também pode abranger camadas de projeção relacionadas a estados e ações. Se precisar direcionar outras camadas, use `--peft.target_modules` para especificar as camadas desejadas.

Padrões comuns incluem:

1) Por lista de sufixos de nomes de módulos (exemplo):

```bash
--peft.target_modules="['q_proj', 'v_proj']"
```

2) Usando uma expressão regular (exemplo, ajuste de acordo com os nomes reais dos módulos):

```bash
--peft.target_modules='(model\\.vlm_with_expert\\.lm_expert\\..*\\.(down|gate|up)_proj|.*\\.(state_proj|action_in_proj|action_out_proj|action_time_mlp_in|action_time_mlp_out))'
```

**Especificação de determinadas camadas para treinamento completo (opcional)**

Se quiser que determinados módulos sejam "treinados integralmente" (em vez de apenas injetar LoRA), use `--peft.full_training_modules` para especificá-los. Por exemplo, treine integralmente apenas `state_proj`:

```bash
--peft.full_training_modules="['state_proj']"
```

**Recomendações de taxa de aprendizado (valores empíricos)**

A taxa de aprendizado do LoRA normalmente pode ser uma ordem de grandeza maior que a do ajuste fino completo (valor empírico comum: ~10x). Por exemplo, o ajuste fino completo geralmente usa `1e-4`, enquanto o LoRA pode começar com `1e-3`; se a redução da taxa de aprendizado por um agendador estiver ativada, a taxa de aprendizado final também costuma ser definida em torno de `1e-4` como referência.

</TabItem>

<TabItem value="multi-gpu" label="Várias GPUs (opcional)">

**1. Etapas de treinamento**

**Método um: treinamento com várias GPUs por argumentos de linha de comando**

Primeiro, instale o sistema de aceleração de treinamento no seu ambiente lerobot:

```bash
pip install accelerate
```

Em seguida, execute o comando a seguir para iniciar o treinamento com várias GPUs:

```bash
accelerate launch \
  --multi_gpu \
  --num_processes=2 \
  $(which lerobot-train) \
  --dataset.repo_id=${HF_USER}/my_dataset \
  --policy.type=act \
  --policy.repo_id=${HF_USER}/my_trained_policy \
  --output_dir=outputs/train/act_multi_gpu \
  --job_name=act_multi_gpu \
  --wandb.enable=true
```

Explicação dos principais parâmetros do accelerate:

- `--multi_gpu`: Ativa o treinamento com várias GPUs
- `--num_processes=2`: Número de GPUs a usar (geralmente igual ao número de GPUs)
- `--mixed_precision=fp16`: Usa precisão mista fp16 (ou bf16, se o hardware for compatível)

Observe que **bf16 requer suporte de hardware** e não está disponível em todas as GPUs.

| Tipo de precisão | Suporte de hardware |
| -- | -- |
| fp16 | Compatível com quase todas as GPUs NVIDIA |
| bf16 | Compatível apenas com GPUs mais recentes (arquitetura Ampere e posteriores) |

Se sua GPU não for compatível com bf16, escolha fp16 na configuração do accelerate ou especifique fp16 explicitamente na linha de comando.

**Método dois: uso de um arquivo de configuração do Accelerate (opcional)**

Se você realiza treinamentos com várias GPUs com frequência, pode salvar a configuração de treinamento acima para evitar a inserção repetitiva de argumentos na linha de comando.

> **Dica**: Se você não entender esta seção ou apenas quiser começar rapidamente,
> **pode ignorá-la e usar o método um (argumentos de linha de comando).**

A finalidade de `accelerate config` é:

**Salvar seu ambiente de hardware (número de GPUs, precisão mista etc.) em um arquivo de configuração,
para que você não precise preencher esses parâmetros repetidamente ao executar `accelerate launch` no futuro.**

Isso não altera nenhuma lógica de treinamento do LeRobot; apenas reduz a inserção repetitiva de parâmetros.

Se você **usa várias GPUs apenas ocasionalmente** ou esta é sua primeira tentativa, **não há problema em não usá-lo**.

---

Execute:

```bash
accelerate config
```

Durante o processo de configuração interativa, para o cenário comum de várias GPUs em uma única máquina, você pode selecionar as opções da seguinte forma:

- Ambiente de computação: Esta máquina
- Número de máquinas: 1
- Número de processos: Número de GPUs a usar (geralmente igual ao número de GPUs)
- IDs das GPUs a usar: Pressione Enter diretamente (significa usar todas as GPUs)
- Precisão mista:
  - Prefira fp16
  - Se confirmar que a GPU oferece suporte a bf16, você também pode escolher bf16

Após a configuração, você pode treinar com:

```bash
accelerate launch $(which lerobot-train) \
  --dataset.repo_id=${HF_USER}/my_dataset \
  --policy.type=act \
  --policy.repo_id=${HF_USER}/my_trained_policy \
  --output_dir=outputs/train/act_multi_gpu \
  --job_name=act_multi_gpu \
  --wandb.enable=true
```

**Impacto do treinamento com várias GPUs nos parâmetros de treinamento e estratégias de ajuste**

O LeRobot não ajusta automaticamente a taxa de aprendizado nem as etapas de treinamento com base no número de GPUs, para evitar alterações no comportamento do treinamento sem o conhecimento do usuário. Isso difere de outras estruturas de treinamento distribuído comumente usadas.

Se quiser **ajustar os hiperparâmetros para treinamento com várias GPUs**, você precisará fazê-lo manualmente seguindo estas etapas.

**Impacto nas etapas e estratégia de ajuste**

Como o uso de várias GPUs aumenta o tamanho efetivo do lote (batch_size × num_gpus):

(Para entender isso intuitivamente: se o treinamento fosse uma caminhada, uma GPU daria um passo de um metro, enquanto duas GPUs dariam um passo de dois metros. Para percorrer a mesma distância (total de dados aprendidos pelo modelo), o treinamento com duas GPUs deve reduzir o número de etapas pela metade. Da mesma forma, n GPUs = 1/n.)

Portanto, ao treinar com várias GPUs, você deve reduzir adequadamente o número de etapas de treinamento.

Treinamento com uma GPU:

- batch_size = 8
- steps = 100000

Treinamento com duas GPUs (o tamanho efetivo do lote passa a ser 16):

- batch_size, se ainda estiver definido como 8
- steps pode ser reduzido para 50000

```bash
accelerate launch --num_processes=2 $(which lerobot-train) \
  --batch_size=8 \
  --steps=50000 \
  --dataset.repo_id=lerobot/pusht \
  --policy=act
```

**Impacto na taxa de aprendizado e estratégia de ajuste**

Ao usar várias GPUs, cada atualização de etapa usa mais amostras.

Se quiser manter a "velocidade de aprendizado" do modelo semelhante à de uma única GPU,
geralmente será necessário aumentar a taxa de aprendizado proporcionalmente ao número de GPUs.

- Nova taxa de aprendizado = taxa de aprendizado com uma GPU × número de GPUs

Por exemplo:

Se a taxa de aprendizado com uma GPU (optimizer.lr) for 1e-4,
ao usar 2 GPUs, você poderá alterá-la para 2e-4:

```bash
accelerate launch --num_processes=2 $(which lerobot-train) \
  --optimizer.lr=2e-4 \
  --dataset.repo_id=lerobot/pusht \
  --policy=act
```

Observação:

Estas não são regras obrigatórias, mas boas práticas comuns.

Se não souber como ajustar, você também pode:

- Manter a taxa de aprendizado inalterada
- Manter as etapas de treinamento inalteradas

Desde que o processo de treinamento seja estável, os resultados ainda poderão ser usados.

Para configurações mais avançadas e solução de problemas, consulte a documentação do [Accelerate](https://huggingface.co/docs/accelerate/index). Se quiser saber mais sobre treinamento com um grande número de GPUs, confira este excelente guia: [Ultrascale Playbook](https://github.com/huggingface/ultrascale-playbook).
</TabItem>

<TabItem value="async-inference" label="Inferência assíncrona (opcional)">

Sem inferência assíncrona, o fluxo de controle do LeRobot pode ser entendido como uma inferência sequencial/síncrona convencional: a política prevê um bloco de ações, executa-o e aguarda a próxima previsão. Para modelos maiores, isso pode causar pausas perceptíveis enquanto o robô aguarda novos blocos de ações. O objetivo da inferência assíncrona é permitir que o robô execute o bloco de ações atual enquanto calcula antecipadamente o próximo, reduzindo o tempo ocioso e melhorando a capacidade de resposta. A inferência assíncrona se aplica a políticas compatíveis com o LeRobot que geram blocos de ações, como ACT, OpenVLA, Pi0 e SmolVLA. Como a inferência e o controle efetivo são desacoplados, a inferência assíncrona também permite usar máquinas mais potentes remotamente para a inferência do robô.

Você pode saber mais sobre inferência assíncrona nesta [publicação do blog](https://huggingface.co/blog/async-robot-inference) da Hugging Face.

Vamos apresentar alguns conceitos básicos:

- **Cliente**: Conecta-se ao braço robótico e às câmeras, coleta observações (imagens, pose do robô etc.) e as envia ao servidor; também recebe blocos de ações do servidor e os executa em ordem.
- **Servidor**: O dispositivo que fornece capacidade de processamento. Recebe dados das câmeras e do robô, infere (calcula) blocos de ações e os envia de volta ao cliente. Pode ser o mesmo dispositivo conectado ao robô e às câmeras, outro computador na mesma rede local ou um servidor em nuvem.
- **Bloco de ações**: Uma série de comandos de ação do braço robótico, produzida pela política por meio de inferência no servidor.
- **Inferência síncrona**: Prevê um bloco e executa um bloco; o robô terá intervalos ociosos enquanto aguarda a inferência do próximo bloco. Quando o modelo é maior e a capacidade de processamento é insuficiente, o intervalo de inferência é significativo — o braço se move, pausa (inferência) e depois se move novamente.
- **Inferência assíncrona**: Diferentemente da inferência síncrona, enquanto o robô executa o bloco atual, o servidor já está calculando o próximo bloco; as partes sobrepostas são combinadas para um controle mais responsivo.

**Três cenários de implantação de inferência assíncrona**

**1. Implantação em uma única máquina**

Robô, câmeras, cliente e servidor estão todos no mesmo dispositivo.
Este é o caso mais simples — o servidor escuta em 127.0.0.1, e o cliente também se conecta a 127.0.0.1:porta. Os exemplos de comandos na documentação oficial seguem esse cenário.

**2. Implantação em rede local**

O robô e as câmeras se conectam a um dispositivo leve, e o servidor da política é executado em outro dispositivo com alta capacidade de processamento na mesma rede local.
Nesse caso, o servidor deve escutar em um endereço acessível a outras máquinas, e o cliente deve se conectar ao IP do servidor na rede local, não a 127.0.0.1.

**3. Implantação entre redes / em nuvem**

O servidor da política é executado em um host na nuvem acessível publicamente, e o cliente se conecta por uma rede pública.
Essa abordagem pode aproveitar GPUs mais potentes em hosts na nuvem. Com boas condições de rede, o tempo de ida e volta (latência de rede) pode ser relativamente pequeno em comparação com o tempo de inferência, mas isso depende do seu ambiente de rede real.

> Nota de segurança: O fluxo de inferência assíncrona do LeRobot apresenta riscos de gRPC sem autenticação e desserialização de pickle. Se o servidor hospedar informações ou serviços importantes, não é recomendável expor o serviço diretamente à internet pública ao implantá-lo em uma rede pública. Uma abordagem mais segura é usar VPN, tunelamento SSH ou, no mínimo, restringir os IPs de origem do grupo de segurança ao IP público do cliente.

**Iniciando a implantação da inferência assíncrona**

**Etapa 1: Configuração do ambiente**

Primeiro, instale as dependências adicionais necessárias para a inferência assíncrona usando pip. Tanto o cliente quanto o servidor precisam ter o lerobot instalado com a dependência adicional:

```bash
pip install -e ".[async]"
```

**Etapa 2: Configuração e verificação da rede**

**1. Problemas de proxy**

Se o terminal tiver variáveis de ambiente de proxy configuradas e ocorrerem problemas de conexão, você poderá desativá-las temporariamente:

```bash
unset http_proxy https_proxy ftp_proxy all_proxy HTTP_PROXY HTTPS_PROXY FTP_PROXY ALL_PROXY
```

Observação: O comando acima afeta apenas a sessão atual do terminal. Se você abrir uma nova janela de terminal, precisará executá-lo novamente.

**2. Liberar portas no firewall / nos grupos de segurança**

- Implantação em uma única máquina: Geralmente pode ser ignorada.
- Implantação em rede local: É necessário liberar a porta de escuta no servidor.
  Exemplo de liberação de uma porta de escuta na rede local (execute no servidor):

```bash
sudo ufw allow 8080/tcp
```

- Implantação em nuvem: É necessário liberar a porta no grupo de segurança do servidor em nuvem e, idealmente, restringir os IPs de origem.

Se estiver executando em um servidor em nuvem:
Libere a porta 8080 no grupo de segurança na página de gerenciamento do servidor ou use outra porta já liberada. Os métodos variam conforme o provedor de nuvem.

**3. Confirmar o endereço IP**

Na implantação em uma única máquina, esta etapa pode ser ignorada (o IP é sempre 127.0.0.1).

**4. Teste de conexão**

- Implantação em uma única máquina: Ignore esta etapa.
- Implantação em rede local / nuvem: É recomendável testar se o cliente consegue acessar a porta do servidor:

```bash
nc -vz <LAN_IP_address> 8080
```

```bash
nc -vz <server_public_IP> 8080
```

**Etapa 3: Iniciar o serviço**

**Cenário A: Implantação em uma única máquina**

Inicie o serviço local em um terminal:

```bash
python -m lerobot.async_inference.policy_server \
  --model_path=outputs/train/act_rebot_test/checkpoints/last/pretrained_model \
  --server_address=127.0.0.1:8080
```

Após a inicialização bem-sucedida, mantenha esse terminal aberto e abra um novo terminal para executar outros comandos.

**Cenário B: Implantação em rede local**

Execute no servidor:

```bash
python -m lerobot.async_inference.policy_server \
  --model_path=outputs/train/act_rebot_test/checkpoints/last/pretrained_model \
  --server_address=0.0.0.0:8080
```

Quando o cliente se conectar, `--server_address` deverá usar o endereço IP do servidor na rede local: `<LAN_IP_address>:8080`.

**Cenário C: Implantação em servidor na nuvem**

Execute no servidor:

```bash
python -m lerobot.async_inference.policy_server \
  --model_path=outputs/train/act_rebot_test/checkpoints/last/pretrained_model \
  --server_address=0.0.0.0:8080
```

Quando o cliente se conectar, `--server_address` deverá usar o endereço IP público do servidor: `<server_public_IP>:8080`.

**Etapa 4: Escolher os parâmetros de inferência**

Execute no cliente:

```bash
python -m lerobot.async_inference.robot_client \
  --robot.type=seeed_b601_rs_follower \
  --robot.port=can0 \
  --robot.can_adapter=socketcan \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \
  --robot.id=follower1 \
  --server_address=127.0.0.1:8080 \
  --actions_per_chunk=50 \
  --chunk_size_threshold=0.5 \
  --fixed_update_fps=30 \
  --visualize_action_queue=false
```

Explicação dos principais parâmetros:

- `--server_address`: Endereço do servidor. Use `127.0.0.1:port` para uma única máquina e o IP do servidor para rede local/nuvem.
- `--actions_per_chunk`: Tamanho de cada bloco de ações (número de ações). Valores maiores significam menor frequência de inferência, mas resultados mais estáveis por inferência; valores menores significam movimentos mais suaves, mas maior carga de inferência no servidor.
- `--chunk_size_threshold`: Limite de combinação entre blocos de ações antigos e novos. Quando o bloco antigo é executado até essa proporção, começa a combinação com o novo bloco.
- `--fixed_update_fps`: Frequência de envio dos comandos de controle, correspondente à suavidade do movimento do braço robótico.
- `--visualize_action_queue`: Define se o tamanho da fila de ações será visualizado durante a execução. Quando ativado, permite ver de forma mais intuitiva se a fila frequentemente fica vazia, ajudando a ajustar actions_per_chunk e chunk_size_threshold.

**Etapa 5: Ajustar os parâmetros com base no comportamento do robô**

Na inferência assíncrona, há dois parâmetros adicionais que não estão presentes na inferência síncrona e precisam ser ajustados:

- `--actions_per_chunk`: Tamanho de cada bloco de ações. Se o movimento do robô estiver irregular ou aos solavancos, aumente esse valor; se a resposta do robô apresentar um atraso perceptível, diminua esse valor.
- `--chunk_size_threshold`: Limite de mesclagem entre blocos de ações antigos e novos. Geralmente, comece testando com `0.5`.

A inferência assíncrona precisa manter um equilíbrio: a velocidade de geração de blocos de ações do servidor deve ser maior ou igual à velocidade de consumo do cliente. Caso contrário, a fila de ações ficará vazia e o robô começará a se mover aos solavancos (isso pode ser observado quando a curva de visualização da fila atinge o nível mínimo).

</TabItem>
</Tabs>

## Perguntas frequentes

- Se você estiver seguindo este tutorial, clone com git o repositório GitHub recomendado `https://github.com/Seeed-Projects/lerobot.git`. O repositório recomendado nesta documentação é uma versão estável verificada; o repositório oficial do LeRobot é atualizado continuamente para a versão mais recente, o que pode causar problemas imprevistos, como versões diferentes de conjuntos de dados, comandos diferentes etc.

- Se você encontrar:

  ```bash
  Could not connect on port "/dev/ttyUSB0" or "/dev/ttyACM0"
  ```

  E puder ver que o dispositivo existe ao executar `ls /dev/ttyUSB*` ou `ls /dev/ttyACM*`, isso significa que você esqueceu de conceder permissões à porta serial. Digite `sudo chmod 666 /dev/ttyUSB* /dev/ttyACM*` no terminal para corrigir o problema.

- Se você encontrar:

  ```bash
  No valid stream found in input file. Is -1 of the desired media type?
  ```

  Instale o ffmpeg 7.1.1 usando `conda install ffmpeg=7.1.1 -c conda-forge`.

- O treinamento do ACT com 50 conjuntos de dados leva aproximadamente 6 horas em um notebook com uma RTX 3060 (8 GB) e cerca de 2 a 3 horas em computadores com GPUs RTX 4090 ou A100.

- Durante a coleta de dados, mantenha estáveis a posição e o ângulo da câmera e a iluminação ambiente. Reduza a quantidade de elementos instáveis no fundo e de pedestres capturados pela câmera, pois mudanças excessivas no ambiente de operação podem impedir que o braço robótico agarre objetos corretamente.

- No comando de coleta de dados, certifique-se de que o parâmetro `num-episodes` esteja configurado para coletar dados suficientes. Não interrompa manualmente a coleta antes do fim, pois a média e a variância dos dados, necessárias para o treinamento, são calculadas somente após a conclusão da coleta.

- Se o programa indicar que não consegue ler os dados de imagem da câmera USB, certifique-se de que ela não esteja conectada por meio de um hub. A câmera USB deve estar conectada diretamente ao dispositivo para garantir uma transmissão rápida das imagens.

:::tip
Se você encontrar problemas de software ou de dependências do ambiente que não possam ser resolvidos, além de consultar a seção de perguntas frequentes no final deste tutorial, relate o problema prontamente na [plataforma LeRobot](https://github.com/huggingface/lerobot) ou no [canal do LeRobot no Discord](https://discord.gg/8TnwDdjFGU).
:::

## Referências

Wiki em inglês da Seeed Studio: [Como usar o braço robótico SO100Arm no Lerobot](https://wiki.seeedstudio.com/pt-br/lerobot_so100m/)

Projeto TheRobotStudio: [SO-ARM10x](https://github.com/TheRobotStudio/SO-ARM100)

Projeto Huggingface: [LeRobot](https://github.com/huggingface/lerobot/tree/main)

Dnsty: [Jetson Containers](https://github.com/dusty-nv/jetson-containers/tree/master/packages/robots/lerobot)

[Jetson AI Lab](https://www.jetson-ai-lab.com/lerobot.html)

[Diffusion Policy](https://diffusion-policy.cs.columbia.edu/)

[ACT ou ALOHA](https://tonyzhaozh.github.io/aloha/)

[TDMPC](https://www.nicklashansen.com/td-mpc/)

[VQ-BeT](https://sjlee.cc/vq-bet/)

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
