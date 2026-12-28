---
description: Este wiki fornece um guia completo para implementar a coleta de dados e o treinamento do reBot Arm B601-DM no framework LeRobot.
title: B601-DM com LeRobot
keywords:
  - Lerobot
  - Huggingface
  - Braço robótico
  - rebot arm
  - Robô
image: https://files.seeedstudio.com/wiki/robotics/projects/lerobot/b601dm_zeroposition.jpg
slug: /rebot_arm_b601_dm_lerobot
sku: 100065783, 100095532, 100063143, 100045679, 100040187
last_update:
  date: 2026-04-15
  author: LiuJunjie
translation:
  skip: [zh-CN]
createdAt: '2026-04-09'
updatedAt: '2026-11-20'
url: https://wiki.seeedstudio.com/pt-br/rebot_arm_b601_dm_lerobot/
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# reBot Arm B601-DM no LeRobot

<div className="sensecraft-banner">
  <div className="sensecraft-banner__copy">
    <span className="sensecraft-banner__badge">⚡ Sem código · Sem configuração de ambiente</span>
    <p className="sensecraft-banner__title">Dispense a configuração — execute o reBot Arm e o LeRobot em um único aplicativo</p>
    <p className="sensecraft-banner__lead">SenseCraft Robotics é a plataforma sem código da Seeed para SO-ARM101, reBot Arm 102 + B601-RS e B601-DM. Conecte os braços, calibre, colete demonstrações, treine e execute inferências em uma interface guiada — sem ambiente Python, sem terminal.</p>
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
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png" />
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

O [reBot Arm B601-DM](https://wiki.seeedstudio.com/pt-br/rebot_b601_dm_getting_started/) é um projeto de braço robótico de código aberto lançado pela Seeed, dedicado a facilitar o aprendizado de inteligência incorporada. Disponibilizamos todos os projetos estruturais e códigos sem restrições, tornando a tecnologia robótica acessível a todos.

O [LeRobot](https://github.com/huggingface/lerobot/tree/main) dedica-se a fornecer modelos, conjuntos de dados e ferramentas em PyTorch para robótica no mundo real. Seu objetivo é reduzir as barreiras de entrada na robótica, permitindo que todos contribuam e se beneficiem do compartilhamento de conjuntos de dados e modelos pré-treinados. O LeRobot integra metodologias de ponta validadas para aplicações no mundo real, com foco em aprendizado por imitação e aprendizado por reforço. Ele oferece um conjunto de modelos pré-treinados, conjuntos de dados com demonstrações coletadas por pessoas e ambientes de simulação, permitindo que os usuários comecem sem precisar montar um robô.

<GitHubStarButton owner="Seeed-Projects" repo="lerobot" />

Este wiki fornece tutoriais de depuração para o reBot-DevArm e implementa a coleta de dados e o treinamento no framework LeRobot.

:::caution
Os tutoriais da Seeed Studio são atualizados rigorosamente de acordo com a documentação oficial. Se você encontrar problemas de software ou de ambiente que não consiga resolver, consulte primeiro as perguntas frequentes no final do artigo ou entre em contato com o atendimento ao cliente para participar do grupo de discussão SeeedStudio LeRobot. Você também pode fazer perguntas aqui: [LeRobot GitHub](https://github.com/huggingface/lerobot) ou [Canal do Discord](https://discord.gg/8TnwDdjFGU).
:::

<div class="video-container">
<iframe width="900" height="600" src="https://www.youtube.com/embed/PoMv3mw8SGk" title="youtube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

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

<div class="video-container">
<iframe width="900" height="600" src="https://www.youtube.com/embed/mWrWeqAPDSY" title="youtube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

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
Para obter detalhes sobre as funções dos pacotes, consulte:

- [lerobot-teleoperator-rebot-arm-102](https://github.com/Seeed-Projects/lerobot-teleoperator-rebot-arm-102)
- [lerobot-robot-seeed-b601](https://github.com/Seeed-Projects/lerobot-robot-seeed-b601)

:::

O repositório lerobot já possui um arquivo pyproject.toml. Crie um ambiente conda e instale todas as dependências.

```bash
cd ~/rebot_lerobot

# Create conda environment (Python 3.12)
conda create -y -n lerobot python=3.12

# Activate environment
conda activate lerobot

# Install lerobot main project (editable mode)
pip install -e ./lerobot

# Add dependency packages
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

O ffmpeg é uma dependência para decodificação de vídeo; instale-o pelo conda:

```bash
conda install ffmpeg -c conda-forge
```

:::tip
**Notas sobre versões**:

- Por padrão, o ffmpeg 7.X será instalado (compatível com o codificador libsvtav1)
- Se encontrar problemas de compatibilidade de versão, você pode especificar o ffmpeg 7.1.1:

  ```bash
  conda install ffmpeg=7.1.1 -c conda-forge
  ```

- Você pode verificar se o codificador libsvtav1 é compatível usando `ffmpeg -encoders | grep svtav1`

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
pip3 install opencv-python==4.10.0.84  # Install specific OpenCV version using pip3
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

Se a saída for `False`, o ambiente atual está usando a versão do PyTorch para CPU. Isso é esperado em computadores sem GPU NVIDIA, e você pode continuar com fluxos de trabalho básicos baseados em CPU, embora o treinamento seja muito mais lento. Se o computador tiver uma GPU NVIDIA e você precisar de aceleração por GPU, instale versões do PyTorch e do Torchvision compatíveis com sua versão do CUDA seguindo o [guia oficial do PyTorch](https://pytorch.org/index.html). Nesse caso, a verificação final deve retornar `True`.

:::tip
Se você estiver usando um dispositivo Jetson, instale o PyTorch e o Torchvision com suporte a GPU de acordo com [este tutorial](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners/blob/main/3-Basic-Tools-and-Getting-Started/3.3-Pytorch-and-Tensorflow/README.md#installing-pytorch-on-recomputer-nvidia-jetson).

As GPUs NVIDIA RTX série 50 exigem a versão de prévia do PyTorch com CUDA 12.8 ou posterior:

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
Desligue a alimentação antes de conectar ou desconectar cabos JST, XT30 ou outros. Ligue a alimentação somente após confirmar que todos os cabos estão conectados corretamente.
O B601 RS e o B601 DM são parecidos. Certifique-se de distingui-los.
:::


### Monte e conecte o reBot Arm 102 (braço líder)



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

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-dm/02-1-connect-leader-dm-en.webp" />
</div>


As conexões consistem em dois caminhos:

* **Caminho do sinal (braço -> cabo USB-C -> computador)**
  1. Prepare um cabo USB-C para conectar o braço ao computador (**não o conecte ao computador ainda; conecte-o quando chegar à vinculação da porta serial e à busca por dispositivos**).

* **Caminho da alimentação (braço -> adaptador de alimentação de 12 V 2 A -> régua de tomadas -> ligar)**
  1. Conecte o **adaptador de alimentação de 12 V 2 A** ao conector de alimentação do braço.
  2. Conecte o adaptador à régua de tomadas para ligar o braço.

</div>
</section>

</div>

### Monte e conecte o B601 DM (braço seguidor)

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-dm/02-2-follower-wiring-overview-dm-en.png" />
</div>

<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">3</span>
<div className="rebot-step-content">
      <h4>Monte o B601 DM</h4>
      <p className="rebot-step-label">Etapa 3</p>

Use grampos tipo C para fixar o B601 DM a uma mesa plana e estável. Após fixá-lo, gire o braço suavemente para a esquerda e para a direita para confirmar que a base não se move.

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">4</span>
<div className="rebot-step-content">
      <h4>Conecte os cabos</h4>
      <p className="rebot-step-label">Etapa 4</p>

Certifique-se de que a alimentação esteja desligada antes de começar. As conexões consistem em dois caminhos:

* **Caminho do sinal (braço -> placa de separação de sinal e alimentação -> placa controladora USB-CAN -> computador)**
  1. Use um cabo XT30 2+2 para conectar o primeiro motor na parte inferior à placa de separação de sinal e alimentação.
  2. Use o cabo JST de 2 pinos para conectar a placa de separação de sinal e alimentação à placa controladora USB-CAN.
  3. Use o cabo JST de 3 pinos para conectar o primeiro motor na parte inferior à placa controladora USB-CAN (este é um cabo de depuração e pode permanecer desconectado).
  4. Prepare um cabo de dados USB-C para conectar a placa controladora USB-CAN ao computador (**não o conecte ao computador ainda; conecte-o quando chegar à vinculação da porta serial e à busca por dispositivos**).

* **Caminho da alimentação (braço -> placa de separação de sinal e alimentação -> adaptador de alimentação de 24 V -> tomada -> ligar)**
  1. Use um cabo XT30 2+2 para conectar o primeiro motor na parte inferior à placa de separação de sinal e alimentação.
  2. Conecte a placa de separação de sinal e alimentação ao **adaptador de alimentação de 24 V**.
  3. Conecte o adaptador de alimentação à tomada. Após confirmar que o braço está fixado, que os cabos estão corretos e que a área ao redor está desobstruída, ligue a alimentação.

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-dm/02-2-connect-follower-dm-en.webp" />
</div>

</div>
</section>

</div>

## Calibre o braço robótico

<div class="video-container">
<iframe width="900" height="600" src="https://www.youtube.com/embed/v8Ek1Ad1VWo" title="youtube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

Em seguida, conecte a fonte de alimentação e o cabo de dados ao robô reBot B601-DM para calibrá-lo, garantindo que os braços líder e seguidor tenham os mesmos valores de posição quando estiverem na mesma posição física. Essa calibração é essencial porque permite que uma rede neural treinada em um robô reBot B601-DM funcione em outro. Se precisar recalibrar o braço robótico, exclua completamente os arquivos em `~/.cache/huggingface/lerobot/calibration/robots` ou `~/.cache/huggingface/lerobot/calibration/teleoperators` e recalibre o braço robótico. Caso contrário, uma mensagem de erro será exibida. As informações de calibração do braço robótico serão armazenadas nos arquivos JSON desse diretório.

Primeiro, conceda permissões de acesso à interface executando os seguintes comandos:

```bash
sudo chmod 666 /dev/ttyUSB*  # Leader arm
sudo chmod 666 /dev/ttyACM*  # Follower arm (serial bridge)
```

<Tabs>
<TabItem value="follower-arm" label="Braço seguidor">

O B601-DM só precisa ser calibrado uma vez após a montagem. Veja abaixo o comando de calibração. Consulte a figura para verificar a posição zero (garra totalmente fechada).

```bash
sudo chmod 666 /dev/ttyACM*  # follower arm (serial bridge)

lerobot-calibrate \
    --robot.type=seeed_b601_dm_follower \
    --robot.port=/dev/ttyACM0 \
    --robot.id=follower1 \
    --robot.can_adapter=damiao
```

  <div align="center">
      <img width={800}
      src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/b601dm_zeroposition.jpg" />
  </div>

</TabItem>
<TabItem value="leader-arm" label="Braço líder">

As etapas de calibração são fundamentais e afetam diretamente o funcionamento normal do braço robótico. Siga o processo rigorosamente.

:::tip
**Observações sobre a calibração do reBot 102 líder**:

- Quando a calibração começar, a posição atual de cada servo no reBot Arm 102 será **redefinida para zero**
- Os `joint_ranges` (limites das articulações) são obtidos do arquivo de configuração `config_rebot_arm_102_leader.py`, não dos dados de calibração
- Se uma articulação parecer sempre presa perto de um limite, verifique primeiro a configuração de `joint_ranges`
- As direções das articulações são definidas no arquivo de configuração. Se as direções não corresponderem, modifique a configuração em vez de recalibrar
- O reBot 102 líder usa um módulo USB para UART, normalmente mapeado para `/dev/ttyUSB*`
- Use `ls /dev/ttyUSB*` para verificar o número real da porta

Se esta for a primeira conexão, poderá ocorrer um erro informando que `/dev/ttyACM0` não foi encontrado. Isso ocorre porque o brltty está ocupando a porta serial. Execute as seguintes etapas:

```bash
sudo dmesg | grep ttyUSB #Check the last line shows "disconnected"
sudo apt remove brltty #Remove brltty
```

:::

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/102_zeroposition.jpg" />
</div>

Seguindo as instruções exibidas, mova o braço líder para a posição zero mostrada acima,

```bash
sudo chmod 666 /dev/ttyUSB0

lerobot-calibrate \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader
```

Mantenha-o imóvel e pressione Enter até que a calibração seja concluída.

</TabItem>
</Tabs>

:::danger
Durante a teleoperação, se o braço robótico mestre-escravo sofrer uma desconexão de energia, mau contato na alimentação ou desconexão da linha de sinal, primeiro interrompa o programa e retorne o braço robótico à sua posição inicial zero. Só então reconecte a fonte de alimentação e reinicie o programa. Isso evita que a desordem dos dados cause movimentos descontrolados do braço robótico e possíveis riscos à segurança.
:::

## Teleoperação

:::danger
Durante a teleoperação, se o braço robótico mestre-escravo sofrer uma desconexão de energia, mau contato na alimentação ou desconexão da linha de sinal, primeiro interrompa o programa e retorne o braço robótico à sua posição inicial zero. Só então reconecte a fonte de alimentação e reinicie o programa. Isso evita que a desordem dos dados cause movimentos descontrolados do braço robótico e possíveis riscos à segurança.
:::

Primeiro, conceda permissões de acesso às portas seriais:

```bash
sudo chmod 666 /dev/ttyUSB*  # Leader arm
sudo chmod 666 /dev/ttyACM*  # Follower arm (serial bridge)
```

Execute a teleoperação:

```bash
lerobot-teleoperate \
    --robot.type=seeed_b601_dm_follower \
    --robot.port=/dev/ttyACM0 \
    --robot.id=follower1 \
    --robot.can_adapter=damiao \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader
```

<div class="video-container">
<iframe width="900" height="600" src="https://www.youtube.com/embed/6_hXd_QXO2A" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

## Adicione câmeras

:::danger
Durante a teleoperação, se o braço robótico mestre-escravo sofrer uma desconexão de energia, mau contato na alimentação ou desconexão da linha de sinal, primeiro interrompa o programa e retorne o braço robótico à sua posição inicial zero. Só então reconecte a fonte de alimentação e reinicie o programa. Isso evita que a desordem dos dados cause movimentos descontrolados do braço robótico e possíveis riscos à segurança.
:::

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

A RealSense D405 é uma câmera estéreo de profundidade de curto alcance projetada para tarefas de alta precisão a curta distância, como manipulação robótica sobre mesas, com uma faixa de operação típica de **7 cm a 50 cm**.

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
    <h4>Alterne para a branch da câmera</h4>
    <p className="rebot-step-label">Etapa 1</p>

O suporte atual a câmeras está disponível na branch `DepthCameraSupport`:

```bash
git checkout DepthCameraSupport
git pull origin DepthCameraSupport
```

Confirme a branch atual:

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
    <h4>Instale o LeRobot em modo editável</h4>
    <p className="rebot-step-label">Etapa 2</p>

Se você usa apenas RealSense:

```bash
pip install -e ".[realsense]"
```

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>Conceda permissões</h4>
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
    <h4>Exemplo com RealSense</h4>
    <p className="rebot-step-label">Etapa 5</p>

Teste com duas câmeras RealSense:

```bash
lerobot-teleoperate \
    --robot.type=seeed_b601_dm_follower \
    --robot.port=/dev/ttyACM0 \
    --robot.id=follower1 \
    --robot.can_adapter=damiao \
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
    <h4>Observações sobre os parâmetros</h4>
    <p className="rebot-step-label">Etapa 6</p>

- `depth_alpha` controla o fator de escala da imagem de profundidade e pode ser ajustado de acordo com o resultado exibido e a faixa de distância desejada.
- Se você conectar três ou mais câmeras de profundidade, recomenda-se reduzir `fps` para `15` para melhorar a estabilidade geral.
- Recomenda-se manter a resolução em `640x480` para obter um melhor equilíbrio entre estabilidade e desempenho em tempo real.

</div>
</section>
</div>

</div>

</TabItem>

<TabItem value="orbbec-gemini2" label="Orbbec Gemini2">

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

A Gemini 336 é um novo membro da série Gemini 330. Ela herda o excelente desempenho de profundidade da Gemini 335 e melhora ainda mais a qualidade das imagens de profundidade em áreas internas com superfícies refletivas, regiões escuras em cenas de alto alcance dinâmico e ambientes externos iluminados. Para aplicações robóticas, ela pode fornecer dados de profundidade mais estáveis e de alta qualidade para tarefas como percepção, localização e manipulação.

<div className="rebot-step-flow">
<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Alterne para a branch da câmera</h4>
    <p className="rebot-step-label">Etapa 1</p>

O suporte atual a câmeras está disponível na branch `DepthCameraSupport`:

```bash
git checkout DepthCameraSupport
git pull origin DepthCameraSupport
```

Confirme a branch atual:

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
    <h4>Instale o LeRobot em modo editável</h4>
    <p className="rebot-step-label">Etapa 2</p>

Se você usa apenas Orbbec:

```bash
pip install -e ".[orbbec]"
```

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>Conceda permissões</h4>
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
    <h4>Exemplo com Orbbec</h4>
    <p className="rebot-step-label">Etapa 5</p>

Teste com uma câmera Orbbec:

```bash
lerobot-teleoperate \
    --robot.type=seeed_b601_dm_follower \
    --robot.port=/dev/ttyACM0 \
    --robot.id=follower1 \
    --robot.can_adapter=damiao \
    --robot.cameras="{
    orbbec_color: {
      type: orbbec_color,
      serial_number_or_name: "CP9JA530003A",
      width: 640,
      height: 480,
      fps: 30,
      color_mode: rgb,
      rotation: 0,
      warmup_s: 1
    },
    orbbec_depth: {
      type: orbbec_depth,
      serial_number_or_name: "CP9JA530003A",
      width: 640,
      height: 400,
      fps: 30,
      depth_alpha: 0.2,
      rotation: 0,
      warmup_s: 5
    }
  }" \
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
    <h4>Observações sobre os parâmetros</h4>
    <p className="rebot-step-label">Etapa 6</p>

- `depth_alpha` controla o fator de escala da imagem de profundidade. Um bom ponto de partida é `0.2`; depois, você pode ajustá-lo com base no resultado exibido.
- Se você conectar três ou mais câmeras de profundidade, recomenda-se reduzir `fps` para `15` para obter maior estabilidade.
- Recomenda-se manter a resolução em `640x480` para uma exibição e transferência de dados mais estáveis.

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">7</span>
  <div className="rebot-step-content">
    <h4>Problemas comuns</h4>
    <p className="rebot-step-label">Etapa 7</p>

Se você vir o seguinte erro:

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

Você pode encontrar as fotos tiradas por cada câmera no diretório `~/lerobot/outputs/captured_images`.

:::warning
Ao usar câmeras Intel RealSense no **macOS**, você pode receber este erro: **"Erro ao encontrar câmeras RealSense: falha ao definir o estado de energia"**. Isso pode ser resolvido executando o mesmo comando com permissões `sudo`. Observe que o uso de câmeras RealSense no **macOS** é instável.
:::

Depois disso, você poderá exibir as imagens das câmeras no computador durante a teleoperação executando o código a seguir. Isso é útil para preparar sua configuração antes de gravar seu primeiro conjunto de dados.

:::danger
Durante a teleoperação, se o braço robótico mestre-escravo sofrer uma desconexão de energia, mau contato na alimentação ou desconexão da linha de sinal, você deverá primeiro interromper o código do programa e retornar o braço robótico à sua posição inicial zero. Só então reconecte a alimentação e reinicie o programa. Isso evita que a desordem dos dados cause movimentos descontrolados do braço robótico e possíveis riscos à segurança.
:::

```bash
lerobot-teleoperate \
    --robot.type=seeed_b601_dm_follower \
    --robot.port=/dev/ttyACM0 \
    --robot.id=follower1 \
    --robot.can_adapter=damiao \
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader \
    --display_data=true
```

:::tip
As imagens no formato `fourcc: "MJPG"` são compactadas. Você pode experimentar resoluções mais altas e também tentar o formato `YUYV`. No entanto, este último reduzirá a resolução da imagem e os FPS, causando atrasos na operação do braço robótico. Atualmente, o formato `MJPG` permite usar 3 câmeras com resolução de `1920*1080`, mantendo `30FPS`. No entanto, ainda não é recomendável conectar 2 câmeras a um computador pelo mesmo hub USB.
:::

Se você tiver mais câmeras, poderá alterar o parâmetro `--robot.cameras` para adicioná-las. Observe o formato de `index_or_path`, que é determinado pelo último dígito do ID da câmera exibido por `lerobot-find-cameras opencv`.

Por exemplo, se você quiser adicionar uma câmera:

:::danger
Durante a teleoperação, se o braço robótico mestre-escravo sofrer uma desconexão de energia, mau contato na alimentação ou desconexão da linha de sinal, você deverá primeiro interromper o código do programa e retornar o braço robótico à sua posição inicial zero. Só então reconecte a alimentação e reinicie o programa. Isso evita que a desordem dos dados cause movimentos descontrolados do braço robótico e possíveis riscos à segurança.
:::

<!-- TODO: reBot multi-camera configuration command -->
```bash
lerobot-teleoperate \
    --robot.type=seeed_b601_dm_follower \
    --robot.port=/dev/ttyACM0 \
    --robot.id=follower1 \
    --robot.can_adapter=damiao \
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader \
    --display_data=true
```

</TabItem>

<TabItem value="camera-mount" label="Suporte para câmera">

**Instalação do suporte para câmera**

Fixe a posição da câmera para coletar dados sem interferências. O suporte permite ajustes livres em vários ângulos, incluindo vistas de cima e do pulso ou de cima e lateral. Funciona com câmeras USB comuns e câmeras de profundidade, como D435i, D405 e Gemini 2. É compatível com os braços robóticos SO-ARM101 e reBot. Pode ser usado com a caixa de experimentos para coleta de dados, e você pode reutilizar conjuntos de dados e modelos baixados imediatamente.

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

<div class="video-container">
<iframe width="900" height="600" src="https://www.youtube.com/embed/PLACEHOLDER" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

:::danger
Durante a teleoperação, se o braço robótico mestre-escravo sofrer uma desconexão de energia, mau contato na alimentação ou desconexão da linha de sinal, você deverá primeiro interromper o código do programa e retornar o braço robótico à sua posição inicial zero. Só então reconecte a alimentação e reinicie o programa. Isso evita que a desordem dos dados cause movimentos descontrolados do braço robótico e possíveis riscos à segurança.
:::

<Tabs>
<TabItem value="local-dataset" label="Salvar localmente">

<!-- TODO: reBot local data collection command -->
```bash
lerobot-record \
    --robot.type=seeed_b601_dm_follower \
    --robot.port=/dev/ttyACM0 \
    --robot.id=follower1 \
    --robot.can_adapter=damiao \
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader \
    --display_data=true \
    --dataset.repo_id=seeed_rebot_b601_dm/test \
    --dataset.num_episodes=5 \
    --dataset.single_task="Grab the black cube" \
    --dataset.push_to_hub=false \
    --dataset.episode_time_s=30 \
    --dataset.reset_time_s=30 
```

Entre eles, `repo_id` pode ser personalizado, e `push_to_hub=false`. Por fim, o conjunto de dados será salvo no diretório `~/.cache/huggingface/lerobot` da pasta pessoal, onde a pasta `seeed_rebot_b601_dm/test` mencionada acima será criada.

</TabItem>

<TabItem value="hugging-face-hub" label="Enviar para o Hugging Face Hub">

- Se você quiser usar os recursos do Hugging Face Hub para enviar seu conjunto de dados e ainda não tiver feito isso, certifique-se de ter feito login usando um token com acesso de escrita, que pode ser gerado nas [configurações do Hugging Face](https://huggingface.co/settings/tokens):

```bash
hf auth login --token ${HUGGINGFACE_TOKEN} --add-to-git-credential
```

Armazene o nome do seu repositório Hugging Face em uma variável para executar estes comandos:

```bash
HF_USER=$(hf auth whoami --quiet)
echo $HF_USER
```

Grave 5 episódios e envie seu conjunto de dados para o Hub:

<!-- TODO: reBot data collection and upload to Hugging Face command -->
```bash
lerobot-record \
    --robot.type=seeed_b601_dm_follower \
    --robot.port=/dev/ttyACM0 \
    --robot.id=follower1 \
    --robot.can_adapter=damiao \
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

A função de **gravação** oferece um conjunto de ferramentas para capturar e gerenciar dados durante a operação do robô.

**1. Armazenamento de dados**

- Os dados são armazenados no formato `LeRobotDataset` e salvos em disco durante a gravação.
- Por padrão, o conjunto de dados é enviado para sua página no Hugging Face após a gravação.
- Para desativar o envio, use: `--dataset.push_to_hub=False`.

**2. Pontos de verificação e retomada**

- Pontos de verificação são criados automaticamente durante a gravação.
- Para retomar após uma interrupção, execute novamente o mesmo comando com: `--resume=true`

⚠️ **Observação importante**: Ao retomar, defina `--dataset.num_episodes` como o número de episódios adicionais a serem gravados (não o número total desejado de episódios no conjunto de dados).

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

💡 **Regra geral**: Você deve conseguir realizar a tarefa apenas olhando as imagens das câmeras na tela.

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
  --repo-id seeed_rebot_b601_dm/test \
  --episode-index 0 \
  --display-compressed-images=false
```

Aqui, `seeed_rebot_b601_dm/test` é o nome personalizado de `repo_id` definido durante a coleta de dados.

## Reproduzir um episódio

:::tip
Instável; pode ser ignorado ou testado.
:::

Agora, tente reproduzir o primeiro conjunto de dados no seu robô:

<!-- TODO: reBot dataset replay command -->
```bash
lerobot-replay \
    --robot.type=seeed_b601_dm_follower \
    --robot.port=/dev/ttyACM0 \
    --robot.can_adapter=damiao \
    --robot.id=follower1 \
    --dataset.repo_id=seeed_rebot_b601_dm/test \
    --dataset.episode=0
```

Neste ponto, o robô deve executar as mesmas ações que você realizou por teleoperação durante a gravação.

## Treinamento e avaliação

<Tabs>
<TabItem value="act" label="ACT">

Consulte o tutorial oficial [ACT](https://huggingface.co/docs/lerobot/act)

**Treinamento**

Para treinar uma política que controle seu robô, use o comando `lerobot-train`. Alguns parâmetros são obrigatórios. Veja um exemplo de comando:

```bash
lerobot-train \
  --dataset.repo_id=${HF_USER}/rebot_test \
  --policy.type=act \
  --output_dir=outputs/train/act_rebot_test \
  --job_name=act_rebot_test \
  --policy.device=cuda \
  --trackio.enable=false \
  --steps=300000
```

**Se quiser treinar com um conjunto de dados local, certifique-se de que o `repo_id` corresponda ao nome usado durante a coleta de dados e adicione `--policy.push_to_hub=false`.**

```bash
lerobot-train \
  --dataset.repo_id=seeed_rebot_b601_dm/test \
  --policy.type=act \
  --output_dir=outputs/train/act_rebot_test \
  --job_name=act_rebot_test \
  --policy.device=cuda \
  --trackio.enable=false \
  --policy.push_to_hub=false \
  --steps=300000
```

:::tip

Se você estiver usando uma GPU da série RTX 50, precisará adicionar `--dataset.video_backend=pyav` para contornar a ausência de APIs na versão de prévia do torchvision. O comando de treinamento fica assim:

```bash
lerobot-train \
  --dataset.repo_id=seeed_rebot_b601_dm/test \
  --dataset.video_backend=pyav \
  --policy.type=act \
  --output_dir=outputs/train/act_rebot_test \
  --policy.device=cuda \
  --trackio.enable=false \
  --policy.push_to_hub=false \
  --steps=300000
```

:::

Explicação do comando

- **Especificação do conjunto de dados**: Fornecemos o conjunto de dados por meio do parâmetro `--dataset.repo_id=${HF_USER}/rebot_test`.
- **Etapas de treinamento**: Alteramos o número de etapas de treinamento usando `--steps=300000`. O padrão do algoritmo é 800000 etapas; ajuste conforme a dificuldade da sua tarefa. Em caso de dúvida, você pode definir um valor maior, pois pontos de verificação são gerados durante o treinamento e a avaliação pode ser retomada a partir de qualquer um deles.
- **Tipo de política**: Fornecemos a política com `--policy.type=act`. Da mesma forma, você pode alternar entre políticas como [`act`, `diffusion`, `pi0`, `pi0fast`, `sac`, `smolvla`]. Isso carregará a configuração de `configuration_act.py`. É importante destacar que essa política se adaptará automaticamente aos estados e às ações dos motores do robô e ao número de câmeras, pois essas informações já estão armazenadas no conjunto de dados.
- **Seleção de dispositivo**: Fornecemos `--policy.device=cuda` porque estamos treinando em uma GPU Nvidia, mas você pode usar `--policy.device=mps` para treinar em Apple Silicon.
- **Ferramenta de visualização**: O LeRobot v0.7.0 substitui o Weights & Biases pelo **Trackio** (as opções `--wandb.*` foram removidas). Ative o registro com `--trackio.enable=true` (visualize localmente com `trackio show --project lerobot`) e, opcionalmente, forneça `--trackio.space_id=${HF_USER}/my_trackio_space` para sincronizar as execuções com um Hugging Face Space.

**Avaliação**

No LeRobot v0.7.0, a implantação e a avaliação de políticas são unificadas no comando `lerobot-rollout`. Por exemplo, execute o comando a seguir para carregar seu ponto de verificação treinado e realizar uma avaliação autônoma no robô real:

```bash
lerobot-rollout \
  --strategy.type=base \
  --policy.path=outputs/train/act_rebot_test/checkpoints/last/pretrained_model \
  --robot.type=seeed_b601_dm_follower \
  --robot.port=/dev/ttyACM0 \
  --robot.can_adapter=damiao \
  --robot.id=follower1 \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \
  --task="Put lego brick into the transparent box" \
  --display_data=false \
  --duration=60
```

1. O parâmetro `--policy.path` indica o caminho para o arquivo de pesos dos resultados do treinamento da sua política (por exemplo, `outputs/train/act_rebot_test/checkpoints/last/pretrained_model`). Se você enviar os pesos do modelo para o Hub, também poderá usar o repositório do modelo (por exemplo, `${HF_USER}/act_rebot_test`).
2. `--strategy.type=base` executa a inferência autônoma da política sem gravar dados. Se quiser gravar vídeos e trajetórias de avaliação como um conjunto de dados, use `--strategy.type=sentry` e adicione `--dataset.repo_id=seeed/eval_test123` e `--dataset.single_task="..."`.
3. Se encontrar `File exists: 'home/xxxx/.cache/huggingface/lerobot/xxxxx/seeed/eval_xxxx'` ao gravar conjuntos de dados de avaliação, exclua primeiro a pasta `eval_` correspondente e execute o comando novamente.
4. Ao encontrar `mean is infinity. You should either initialize with stats as an argument or use a pretrained model`, observe que as chaves das câmeras, como `front` e `side` em `--robot.cameras`, devem corresponder exatamente às usadas na coleta do conjunto de dados.

</TabItem>

<TabItem value="smolvla" label="SmolVLA">

Consulte o tutorial oficial [SmolVLA](https://huggingface.co/docs/lerobot/smolvla).

O SmolVLA é um **modelo fundamental leve para robôs** fornecido pelo Hugging Face. Ele foi projetado para permitir que você use seu próprio conjunto de dados LeRobot gravado e **faça um ajuste fino rapidamente** para obter resultados em robôs reais.

Em resumo, suas entradas e saídas são:

- Entrada: imagens de várias câmeras + estado atual do robô (sensores, articulações etc.) + uma instrução de tarefa em linguagem natural
- Saída: um bloco contínuo de ações para acionar o braço robótico e executar a tarefa

```bash
pip install -e ".[smolvla]"
```

**Coleta de conjuntos de dados (recomendado)**

O SmolVLA é um "modelo fundamental". Para obter um bom desempenho na sua bancada, com suas câmeras, garra e objetos, normalmente é necessário fazer um ajuste fino com seus próprios dados.

- Comece com aproximadamente 50 episódios (poucos episódios podem prejudicar o aprendizado e a generalização).
- Se sua tarefa tiver "variáveis" (por exemplo, diferentes posições de cubos na mesa), certifique-se de que cada variação tenha demonstrações suficientes:
  - Exemplo: 5 posições × 10 episódios cada = 50 episódios
- Experiência: Gravar apenas 25 episódios geralmente é insuficiente. Tanto a qualidade quanto a quantidade dos dados são importantes.

**Treinamento**

Use `smolvla_base` (o modelo pré-treinado de 450 milhões de parâmetros) como ponto de partida e faça o ajuste fino com seu conjunto de dados. O exemplo oficial treina por 20 mil etapas; em uma única A100, isso leva cerca de 4 horas (apenas para referência; o tempo real varia conforme o hardware).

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
  --trackio.enable=true
```

Dicas:

- Se a memória se esgotar, reduza primeiro `--batch_size`. Quando funcionar, aumente-o gradualmente.
- Para consultar os parâmetros disponíveis: `lerobot-train --help`

**Avaliação**

A fase de avaliação usa `lerobot-rollout` para carregar seu modelo ajustado e executar a tarefa no robô. Para gravar episódios de avaliação, altere `--strategy.type=base` para `--strategy.type=sentry` e especifique `--dataset.repo_id`.

```bash
lerobot-rollout \
  --strategy.type=base \
  --policy.path=${HF_USER}/FINETUNE_MODEL_NAME \
  --robot.type=seeed_b601_dm_follower \
  --robot.port=/dev/ttyACM0 \
  --robot.can_adapter=damiao \
  --robot.id=follower1 \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \
  --task="Grasp a lego block and put it in the bin." \
  --display_data=false \
  --duration=60
```

Como preencher os parâmetros:

- `--robot.port`: Altere para a porta serial reconhecida em sua máquina (geralmente `/dev/ttyACM0` ou `/dev/ttyUSB0`).
- `--robot.id`: O ID do seu robô (deve corresponder ao usado durante a calibração/gravação).
- `--robot.cameras`: Altere para o `index_or_path` da sua câmera real e certifique-se de que as chaves das câmeras (por exemplo, `front`, `side`) correspondam exatamente às usadas na gravação do conjunto de dados.
- `--task`: Deve corresponder à descrição da tarefa usada na gravação do conjunto de dados; você também pode adicionar `--interactive=true` para orientar subtarefas interativamente pela CLI.
- `--policy.path`:
  - Se o modelo for local: preencha o caminho dos pesos no diretório de saída do treinamento (por exemplo, `outputs/train/my_smolvla/checkpoints/last/pretrained_model`)
  - Se o modelo estiver no Hub: preencha `${HF_USER}/FINETUNE_MODEL_NAME`

Opcional: Se quiser intervenção humana por teleoperação durante a avaliação (modo DAgger), defina `--strategy.type=dagger` e adicione os parâmetros de teleoperação (configurados para seu dispositivo):

```bash
--strategy.type=dagger \
--teleop.type=rebot_arm_102_leader \
--teleop.port=/dev/ttyUSB0 \
--teleop.id=rebot_arm_102_leader
```

</TabItem>

<TabItem value="pi0" label="Pi0">

Consulte o tutorial oficial [Pi0](https://huggingface.co/docs/lerobot/pi0).

π₀ (Pi0) é um modelo de **visão, linguagem e ação** proposto pela Physical Intelligence para um controle mais "geral" de robôs. Você pode entendê-lo assim: ele consegue ver imagens de câmeras e compreender uma instrução em linguagem natural, para então gerar ações que controlam o braço robótico.

Usá-lo no LeRobot é simples: basta definir o tipo de política como `--policy.type=pi0` durante o treinamento (não é necessário repetir os conceitos gerais de treinamento/avaliação abordados na seção ACT).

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
  --trackio.enable=false
```

Parâmetros comuns (apenas os específicos do Pi0 / ajustados com mais frequência):

- `--policy.pretrained_path=lerobot/pi0_base`: Modelo base. A documentação oficial também disponibiliza `lerobot/pi0_libero` (versão voltada ao conjunto de dados Libero); você pode experimentar a troca conforme sua tarefa.
- `--policy.compile_model=true`: Ativa a otimização por compilação; o treinamento pode ser mais rápido (a primeira compilação é mais lenta).
- `--policy.gradient_checkpointing=true`: Economiza bastante VRAM, sendo adequado quando ela é limitada.
- `--policy.dtype=bfloat16`: Precisão mista, mais favorável à velocidade e ao uso de VRAM (recomendado quando o hardware oferece suporte).
- `--policy.train_expert_only=true` (recurso para economizar VRAM): Congela a parte do modelo grande (VLM) e treina apenas o "especialista em ações" e as camadas de projeção; economiza mais VRAM, mas a capacidade de treinamento é mais limitada, sendo adequado para começar ou fazer experimentos rápidos com poucos dados.

**Avaliação**

```bash
lerobot-rollout \
  --strategy.type=base \
  --policy.path=outputs/pi0_training/checkpoints/last/pretrained_model \
  --robot.type=seeed_b601_dm_follower \
  --robot.port=/dev/ttyACM0 \
  --robot.can_adapter=damiao \
  --robot.id=follower1 \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \
  --task="Put lego brick into the transparent box" \
  --display_data=false \
  --duration=60
```

</TabItem>

<TabItem value="pi05" label="Pi0.5">

Consulte o tutorial oficial [Pi0.5](https://huggingface.co/docs/lerobot/pi05).

π₀.₅ (Pi0.5) também é um modelo de **visão, linguagem e ação** proposto pela Physical Intelligence, que pode ser entendido como uma "versão aprimorada" do π₀, com foco em uma capacidade aprimorada de **generalização em mundo aberto**.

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
  --trackio.enable=false
```

Parâmetros comuns (relacionados ao Pi0.5):

- `--policy.pretrained_path=lerobot/pi05_base`: Modelo base. A documentação oficial também disponibiliza `lerobot/pi05_libero`.
- `--policy.train_expert_only=true` (recurso para economizar VRAM): Congela a parte do modelo grande (VLM) e treina apenas o "especialista em ações" e as camadas de projeção.
- `--policy.normalization_mapping=...`: Se as estatísticas de normalização do seu conjunto de dados não corresponderem ou estiverem ausentes, você poderá usar esse mapeamento para impor um método de normalização.

**Avaliação**

```bash
lerobot-rollout \
  --strategy.type=base \
  --policy.path=outputs/pi05_training/checkpoints/last/pretrained_model \
  --robot.type=seeed_b601_dm_follower \
  --robot.port=/dev/ttyACM0 \
  --robot.can_adapter=damiao \
  --robot.id=follower1 \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \
  --task="Put lego brick into the transparent box" \
  --display_data=false \
  --duration=60
```

</TabItem>

<TabItem value="groot-n15" label="GR00T N1.5">

Consulte o tutorial oficial [GR00T N1.5](https://huggingface.co/docs/lerobot/groot).

GR00T N1.5 é um modelo fundacional aberto fornecido pela NVIDIA. Para usá-lo no LeRobot, é essencial definir o tipo de política como `--policy.type=groot`. Observação: atualmente, o GR00T N1.5 tem requisitos de ambiente mais exigentes (depende do FlashAttention e requer uma GPU CUDA). Recomenda-se fazer o ACT / Pi0 funcionar antes de experimentar o GR00T.

**Instalação (importante)**

De acordo com a documentação oficial, o GR00T N1.5 requer **flash-attn** para funcionar e só pode ser usado em **dispositivos compatíveis com CUDA**.

Etapas recomendadas (execute na ordem):

1. Primeiro, configure o ambiente base (Python, CUDA, drivers etc.) seguindo o guia de instalação. **Não instale `lerobot` nesta etapa**.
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
Se a instalação do flash-attn falhar, geralmente isso está relacionado a (1) incompatibilidade entre as versões do PyTorch/CUDA, (2) ausência de dependências de compilação ou (3) ambiente muito novo ou muito antigo. Nesse caso, consulte primeiro a documentação oficial do GR00T e o guia de instalação do PyTorch.
:::

**Treinamento (ajuste fino)**

A documentação oficial fornece um exemplo de treinamento com várias GPUs (`accelerate launch --multi_gpu ...`). Se você tiver apenas uma GPU, também poderá tentar executá-lo primeiro no modo de processo único (o suporte e os detalhes dos parâmetros estão sujeitos à documentação oficial).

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
  --trackio.enable=true \
  --job_name=$JOB_NAME
```

Explicação dos parâmetros (modificados com mais frequência):

- `--dataset.repo_id`: Seu conjunto de dados de treinamento (`username/dataset_name` no Hub ou o `repo_id` correspondente no cache local).
- `--output_dir`: Diretório de saída do treinamento (os pesos e checkpoints serão armazenados aqui).
- `--steps`, `--batch_size`: Etapas de treinamento e tamanho do lote. Modelos grandes são sensíveis à VRAM; se não funcionar, reduza primeiro `batch_size`.
- `--policy.repo_id`: Se quiser enviar o modelo para o Hub, informe o nome do repositório de modelo que deseja criar.

**Avaliação (execução no robô)**

Após o treinamento, você pode usar `lerobot-rollout` para avaliar no robô, assim como com outras políticas. Para usuários do reBot B601-DM com um único braço, consulte o comando a seguir:

```bash
lerobot-rollout \
  --strategy.type=base \
  --policy.path=${HF_USER}/groot-rebot \
  --robot.type=seeed_b601_dm_follower \
  --robot.port=/dev/ttyACM0 \
  --robot.can_adapter=damiao \
  --robot.id=follower1 \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30} }' \
  --task="Grab the black cube and put it in the box" \
  --display_data=true \
  --duration=60
```

Licença: Este modelo segue a licença Apache 2.0 (consistente com o repositório original do GR00T).

</TabItem>

<TabItem value="peft" label="PEFT (Opcional)">

PEFT (ajuste fino eficiente em parâmetros) é um conjunto de métodos e ferramentas de "adaptação eficiente em parâmetros" para adaptar grandes modelos pré-treinados a novas tarefas **sem atualizar todos os parâmetros do modelo**. Para as políticas pré-treinadas do LeRobot (por exemplo, SmolVLA, π₀ etc.), normalmente é possível treinar apenas um pequeno número de parâmetros de "adaptadores" (por exemplo, LoRA) para obter resultados próximos aos do ajuste fino completo, reduzindo o uso de VRAM e o custo de treinamento.

**Instalação**

Instale a dependência opcional `peft` do LeRobot para usar parâmetros relacionados ao PEFT:

```bash
pip install -e ".[peft]"
```

```bash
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
  --policy.use_peft=true \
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
  --peft.r=64 \
  --peft.lora_alpha=64
```

**Principais parâmetros do PEFT**

- `--policy.use_peft=true`: Ativa explicitamente o treinamento com LoRA / PEFT no LeRobot v0.7.0 (em vez de recorrer silenciosamente ao ajuste fino completo).
- `--peft.method_type`: Seleciona o método PEFT. LoRA (adaptador de baixo posto) é um dos métodos mais usados.
- `--peft.r`: Posto do LoRA. Em geral, um posto maior significa maior capacidade de expressão, mas também mais parâmetros e maior uso de VRAM.
- `--peft.lora_alpha`: Fator de escala do LoRA (geralmente definido como igual a `r`, por exemplo, `64`).

**Especificação das camadas para injeção de LoRA (opcional)**

Por padrão, o PEFT normalmente injeta LoRA nas camadas de projeção mais importantes do modelo (por exemplo, `q_proj`, `v_proj` etc. da atenção) e também pode abranger camadas de projeção relacionadas a estado/ação. Se precisar direcionar outras camadas, use `--peft.target_modules` para especificá-las.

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

Se quiser que determinados módulos sejam "treinados completamente" (em vez de apenas injetar LoRA), use `--peft.full_training_modules` para especificá-los. Por exemplo, para treinar completamente apenas `state_proj`:

```bash
--peft.full_training_modules="['state_proj']"
```

**Recomendações de taxa de aprendizado (valores empíricos)**

A taxa de aprendizado do LoRA normalmente pode ser uma ordem de grandeza maior que a do ajuste fino completo (experiência comum: ~10x). Por exemplo, o ajuste fino completo geralmente usa `1e-4`, enquanto o LoRA pode começar com `1e-3`; se você tiver o decaimento da taxa de aprendizado (agendador) ativado, a taxa de aprendizado final também costuma ser definida em torno de `1e-4` como referência.

</TabItem>

<TabItem value="multi-gpu" label="Múltiplas GPUs (Opcional)">

**1. Etapas de treinamento**

**Método um: treinamento com múltiplas GPUs por meio de argumentos de linha de comando**

Primeiro, instale o sistema de aceleração de treinamento no seu ambiente lerobot:

```bash
pip install accelerate
```

Em seguida, execute o comando a seguir para iniciar o treinamento com múltiplas GPUs:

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
  --trackio.enable=true
```

Explicação dos principais parâmetros:

- `--multi_gpu`: Ativa o treinamento com múltiplas GPUs
- `--num_processes=2`: Número de GPUs a usar (geralmente igual ao número de GPUs)
- `--accelerator.mixed_precision=fp16`: Define a precisão mista em `lerobot-train` (`fp16` ou `bf16`); o treinamento distribuído de modelos grandes também oferece suporte a FSDP2/HSDP por meio de `--parallelism.dp_shard` e `--parallelism.dp_replicate`

Observe que **bf16 requer suporte de hardware** e não está disponível em todas as GPUs.

| Tipo de precisão | Suporte de hardware |
| -- | -- |
| fp16 | Compatível com quase todas as GPUs NVIDIA |
| bf16 | Compatível apenas com GPUs mais recentes (arquitetura Ampere e posteriores) |

Se sua GPU não for compatível com bf16, escolha fp16 na configuração do Accelerate ou especifique fp16 explicitamente na linha de comando.

**Método dois: uso de um arquivo de configuração do Accelerate (opcional)**

Se você realiza treinamentos com múltiplas GPUs com frequência, pode salvar a configuração de treinamento acima para evitar a entrada repetitiva na linha de comando.

> **Dica**: Se você não entender esta seção ou quiser apenas começar rapidamente,
> **pode ignorá-la e usar o método um (argumentos de linha de comando).**

A finalidade de `accelerate config` é:

**Salvar seu ambiente de hardware (número de GPUs, precisão mista etc.) como um arquivo de configuração,
para que você não precise preencher esses parâmetros repetidamente ao executar `accelerate launch` no futuro.**

Isso não altera nenhuma lógica de treinamento do LeRobot; apenas reduz a entrada repetitiva de parâmetros.

Se você usa **múltiplas GPUs apenas ocasionalmente**, ou se esta é sua primeira tentativa, **não há problema em não usá-lo**.

---

Execute:

```bash
accelerate config
```

No processo de configuração interativa, para o cenário comum de múltiplas GPUs em uma única máquina, você pode selecionar as opções a seguir:

- Ambiente de computação: Esta máquina
- Número de máquinas: 1
- Número de processos: Número de GPUs a usar (geralmente igual ao número de GPUs)
- IDs das GPUs a usar: Pressione Enter diretamente (significa usar todas as GPUs)
- Precisão mista:
  - Prefira fp16
  - Se confirmar que a GPU é compatível com bf16, você também pode escolher bf16

Após a configuração, você pode treinar com:

```bash
accelerate launch $(which lerobot-train) \
  --dataset.repo_id=${HF_USER}/my_dataset \
  --policy.type=act \
  --policy.repo_id=${HF_USER}/my_trained_policy \
  --output_dir=outputs/train/act_multi_gpu \
  --job_name=act_multi_gpu \
  --trackio.enable=true
```

**Impacto do treinamento com múltiplas GPUs nos parâmetros de treinamento e estratégias de ajuste**

O LeRobot não ajusta automaticamente a taxa de aprendizado nem as etapas de treinamento com base no número de GPUs, para evitar alterações no comportamento do treinamento sem o conhecimento do usuário. Isso difere de outros frameworks de treinamento distribuído comumente usados.

Se quiser **ajustar os hiperparâmetros para treinamento com múltiplas GPUs**, você precisará fazê-lo manualmente seguindo estas etapas.

**Impacto nas etapas e estratégia de ajuste**

Como o uso de múltiplas GPUs aumenta o tamanho efetivo do lote (tamanho do lote × número de GPUs):

(Para entender intuitivamente: se o treinamento fosse uma caminhada, uma GPU daria um passo de um metro, enquanto duas GPUs dariam um passo de dois metros. Para percorrer a mesma distância (total de dados aprendidos pelo modelo), o treinamento com duas GPUs deve reduzir as etapas pela metade. Da mesma forma, n GPUs = 1/n.)

Portanto, ao treinar com múltiplas GPUs, você deve reduzir adequadamente o número de etapas de treinamento.

Treinamento com uma GPU:

- tamanho do lote = 8
- etapas = 100000

Treinamento com duas GPUs (o tamanho efetivo do lote passa a ser 16):

- tamanho do lote, se ainda estiver definido como 8
- as etapas podem ser reduzidas para 50000

```bash
accelerate launch --num_processes=2 $(which lerobot-train) \
  --batch_size=8 \
  --steps=50000 \
  --dataset.repo_id=lerobot/pusht \
  --policy.type=act
```

**Impacto na taxa de aprendizado e estratégia de ajuste**

Ao usar múltiplas GPUs, cada atualização de etapa usa mais amostras.

Se quiser manter a "velocidade de aprendizado" do modelo semelhante à de uma única GPU,
normalmente será necessário aumentar a taxa de aprendizado proporcionalmente ao número de GPUs.

- Nova taxa de aprendizado = taxa de aprendizado com uma GPU × número de GPUs

Por exemplo:

Se a taxa de aprendizado com uma GPU (optimizer.lr) for 1e-4,
ao usar 2 GPUs, você pode alterá-la para 2e-4:

```bash
accelerate launch --num_processes=2 $(which lerobot-train) \
  --optimizer.lr=2e-4 \
  --dataset.repo_id=lerobot/pusht \
  --policy.type=act
```

Observação:

Estas não são regras obrigatórias, mas boas práticas comuns.

Se não tiver certeza de como ajustar, você também pode:

- Manter a taxa de aprendizado inalterada
- Manter as etapas de treinamento inalteradas

Desde que o processo de treinamento seja estável, os resultados ainda poderão ser usados.

Para configurações mais avançadas e solução de problemas, consulte a documentação do [Accelerate](https://huggingface.co/docs/accelerate/index). Se quiser saber mais sobre treinamento com um grande número de GPUs, confira este excelente guia: [Ultrascale Playbook](https://github.com/huggingface/ultrascale-playbook).
</TabItem>

<TabItem value="async-inference" label="Inferência remota (opcional)">

Sem inferência remota, o LeRobot executa a inferência síncrona localmente: a política prevê um bloco de ações, executa-o e aguarda a próxima previsão. Para modelos maiores (como VLAs ou modelos de ação de mundo), isso causa pausas perceptíveis enquanto novos blocos são aguardados. O LeRobot v0.7.0 remove o módulo legado `lerobot.async_inference` e o extra `lerobot[async]`, substituindo-os por uma arquitetura de inferência remota baseada em **Zenoh** (`lerobot[remote]` + `lerobot-policy-server` + `lerobot-rollout --inference.type=remote`). Isso permite que um computador leve do robô controle os motores e as câmeras enquanto um servidor com GPU de alto desempenho computa blocos de ações de forma assíncrona.

Conceitos básicos:

- **Cliente (`lerobot-rollout --inference.type=remote`)**: Conecta-se ao braço robótico e às câmeras, envia observações (imagens, estado do robô etc.) ao servidor de políticas e executa os blocos de ações retornados de forma contínua.
- **Servidor (`lerobot-policy-server`)**: É executado em uma máquina equipada com GPU (estação de trabalho local, servidor na LAN ou host com GPU na nuvem), carrega o checkpoint da política e transmite os blocos de ações previstos de volta ao cliente.
- **Bloco de ações**: Uma sequência de comandos de ação do robô prevista pelo servidor de políticas.

**Três cenários de implantação de inferência remota**

**1. Implantação em uma única máquina**

O robô, as câmeras, o cliente e o servidor operam na mesma máquina usando o endpoint local padrão `tcp/127.0.0.1:7447`.

**2. Implantação em LAN**

O robô e as câmeras se conectam a uma máquina leve, enquanto `lerobot-policy-server` é executado em uma estação de trabalho com GPU na mesma LAN. Configure o endereço de escuta do servidor em `server.yaml` e aponte o cliente para `--inference.endpoint=tcp/<LAN_IP_address>:7447`.

**3. Implantação entre redes / na nuvem**

O servidor de políticas é executado em um host com GPU na nuvem e o cliente se conecta por meio de `tcp/<server_public_IP>:7447` (recomenda-se usar uma VPN ou um túnel SSH).

> Nota de segurança: Evite expor portas de inferência diretamente à internet pública; use uma VPN, um túnel SSH ou restrinja as regras do grupo de segurança ao IP do cliente.

**Iniciando a implantação da inferência remota**

**Etapa 1: Configuração do ambiente**

Instale o extra opcional `remote` no cliente e no servidor (e instale no servidor quaisquer extras específicos do modelo, como `pi` ou `smolvla`):

```bash
pip install -e ".[remote]"
```

**Etapa 2: Configuração e verificação da rede**

**1. Problemas de proxy**

Se o terminal tiver variáveis de ambiente de proxy configuradas e ocorrerem problemas de conexão, desative-as temporariamente:

```bash
unset http_proxy https_proxy ftp_proxy all_proxy HTTP_PROXY HTTPS_PROXY FTP_PROXY ALL_PROXY
```

Observação: Este comando afeta apenas a sessão atual do terminal.

**2. Liberar portas no firewall / nos grupos de segurança**

- Implantação em uma única máquina: Geralmente pode ser ignorada.
- Implantação em LAN: Libere a porta de escuta do Zenoh (padrão `7447`) no servidor:

```bash
sudo ufw allow 7447/tcp
```

- Implantação na nuvem: Libere a porta `7447` (ou a porta personalizada configurada em `server.yaml`) no grupo de segurança da nuvem e restrinja os IPs de origem.

**3. Teste de conexão**

- Implantação em uma única máquina: Ignore esta etapa.
- Implantação em LAN / na nuvem: Teste a conectividade do cliente com a porta do servidor:

```bash
nc -vz <LAN_IP_address> 7447
```

```bash
nc -vz <server_public_IP> 7447
```

**Etapa 3: Iniciar o servidor de políticas (`lerobot-policy-server`)**

Copie o modelo de configuração oficial `server.yaml` e ajuste o caminho do modelo, o dispositivo, o FPS das ações e o endpoint de escuta do Zenoh conforme necessário (para implantação em LAN/nuvem, defina o endereço de escuta como um IP acessível ou `0.0.0.0`):

```bash
cp examples/remote_inference/server.yaml server.yaml
```

Inicie o servidor de políticas (todos os campos YAML aceitam substituições aninhadas pela CLI):

```bash
lerobot-policy-server \
  --config_path=server.yaml \
  --model.repo_or_path=outputs/train/act_rebot_test/checkpoints/last/pretrained_model \
  --model.device=cuda \
  --execution.idle_timeout_s=10
```

Mantenha este terminal aberto e abra um novo terminal para o cliente do robô.

**Etapa 4: Iniciar o cliente do robô (`lerobot-rollout --inference.type=remote`)**

Execute no computador do robô (use `tcp/127.0.0.1:7447` para uma única máquina ou `tcp/<server_IP>:7447` para LAN/nuvem; omita `--policy.path` ao usar inferência remota):

```bash
lerobot-rollout \
  --inference.type=remote \
  --inference.endpoint=tcp/127.0.0.1:7447 \
  --inference.mode=chunk \
  --inference.chunk_merge=aligned \
  --robot.type=seeed_b601_dm_follower \
  --robot.port=/dev/ttyACM0 \
  --robot.can_adapter=damiao \
  --robot.id=follower1 \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \
  --fps=30 \
  --task="Put lego brick into the transparent box" \
  --display_data=false
```

Explicação dos principais parâmetros:

- `--inference.type=remote`: Ativa a inferência remota usando `lerobot-policy-server`.
- `--inference.endpoint`: Endpoint Zenoh do servidor de políticas (`tcp/127.0.0.1:7447` localmente ou `tcp/<server_IP>:7447` em LAN/nuvem).
- `--inference.mode=chunk`: Recebe e executa blocos de ações do servidor.
- `--inference.chunk_merge=aligned`: Alinha e combina suavemente blocos de ações sobrepostos.
- `--fps`: Frequência do ciclo de controle do cliente (deve corresponder ao FPS do conjunto de dados e a `execution.action_fps` em `server.yaml`).

**Etapa 5: Ajustar os parâmetros com base no comportamento do robô**

O equilíbrio fundamental na inferência remota é garantir que o servidor gere blocos de ações pelo menos tão rápido quanto o cliente os consome. Se o movimento apresentar interrupções, verifique a latência da rede, otimize a inferência no servidor (por exemplo, GPU / `bfloat16`) ou ajuste `--inference.chunk_merge` e `--fps`.

</TabItem>
</Tabs>

Para retomar o treinamento a partir de um checkpoint, veja um exemplo de comando para retomar a partir do checkpoint `last` da política `act_rebot_test`:

```bash
lerobot-train \
  --config_path=outputs/train/act_rebot_test/checkpoints/last/pretrained_model/train_config.json \
  --resume=true
```

## Perguntas frequentes

- Se você estiver seguindo este tutorial, clone com git o repositório recomendado no GitHub `https://github.com/Seeed-Projects/lerobot.git`. O repositório recomendado nesta documentação é uma versão estável verificada; o repositório oficial do LeRobot é atualizado continuamente para a versão mais recente, o que pode causar problemas imprevistos, como versões diferentes de conjuntos de dados, comandos diferentes etc.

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

- Durante a coleta de dados, mantenha estáveis a posição e o ângulo da câmera e a iluminação ambiente. Reduza a quantidade de elementos instáveis no fundo e de pedestres capturados pela câmera, pois mudanças excessivas no ambiente de implantação podem impedir que o braço robótico agarre objetos corretamente.

- No comando de coleta de dados, certifique-se de que o parâmetro `num-episodes` esteja configurado para coletar dados suficientes. Não interrompa manualmente a coleta antes do fim, pois a média e a variância dos dados, necessárias para o treinamento, são calculadas somente após a conclusão da coleta.

- Se o programa indicar que não consegue ler os dados de imagem da câmera USB, verifique se ela não está conectada por meio de um hub. A câmera USB deve estar conectada diretamente ao dispositivo para garantir uma transmissão rápida das imagens.

:::tip
Se você encontrar problemas de software ou de dependências do ambiente que não possam ser resolvidos, além de consultar a seção de perguntas frequentes no final deste tutorial, relate o problema prontamente à [plataforma LeRobot](https://github.com/huggingface/lerobot) ou ao [canal do LeRobot no Discord](https://discord.gg/8TnwDdjFGU).
:::

## Referências

Wiki em inglês da Seeed Studio: [Como usar o braço robótico SO100Arm no LeRobot](https://wiki.seeedstudio.com/pt-br/lerobot_so100m/)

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
