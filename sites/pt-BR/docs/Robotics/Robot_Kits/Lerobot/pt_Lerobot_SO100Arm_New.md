---
description: "Configure o Seeed SO-101 com o LeRobot, desde a montagem e calibração até a teleoperação, coleta de dados e treinamento. O guia também aborda as etapas aplicáveis ao SO-100."
title: "Primeiros passos com o Seeed SO-101 no LeRobot"
keywords: ["Seeed SO-101","LeRobot SO-101","Lerobot","Huggingface","Braço","Robótica"]
image: https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp
slug: /lerobot_so100m_new
aliases:
  - /lerobot_so100m
sku: 114993666,114993667,114993668,101090144
last_update:
  date: 3/11/2026
  author: ZhangJiaQuan
createdAt: '2025-06-05'
updatedAt: '2026-11-23'
translation:
  skip: [zh-CN]
url: https://wiki.seeedstudio.com/pt-br/lerobot_so100m_new/
---

import '/src/css/rebot-wiki-style.css';
import So101CommunityShowcase from '@site/src/components/robotics/So101CommunityShowcase';
import '/src/css/soarm101-pinocchio-style.css';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';

# Primeiros passos com o Seeed SO-101 no LeRobot (também aborda o SO-100)

<div className="sensecraft-banner soarm-sensecraft">
  <div className="sensecraft-banner__copy">
    <span className="sensecraft-banner__badge">⚡ Sem código · Sem configuração de ambiente</span>
    <p className="sensecraft-banner__title">Dispense a configuração — execute o reBot Arm e o LeRobot em um único aplicativo</p>
    <p className="sensecraft-banner__lead">O SenseCraft Robotics é a plataforma sem código da Seeed para o SO-ARM101, reBot Arm 102 + B601-RS e B601-DM. Conecte os braços, calibre, colete demonstrações, treine e execute inferências em uma interface guiada — sem ambiente Python, sem terminal.</p>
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
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp" alt="SO-ARM100 and SO-ARM101 robotic arm kits" />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/SO-101-Assembled-Kit-Pro-p-6691.html" target="_blank" rel="noopener noreferrer">
    <span>Adquira agora</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

<p align="center">
    <img src="https://img.shields.io/badge/Python-3.10+-blue.svg" alt="Python Version" />
    <img src="https://img.shields.io/badge/Platform-Ubuntu%20%7C%20Jetson-orange.svg" alt="Platform" />
    <img src="https://img.shields.io/badge/Framework-LeRobot-yellow.svg" alt="Framework" />
</p>

<p align="center">
  <strong>Braço de código aberto e baixo custo · Ecossistema LeRobot · Aprendizado por imitação · Implantação em robôs reais</strong>
</p>

Este wiki orienta você por todo o fluxo de trabalho do SO-ARM100 / SO-ARM101 no LeRobot: configuração do hardware, configuração dos servomotores, calibração dos braços, teleoperação, integração de câmeras, gravação de conjuntos de dados, visualização, reprodução, treinamento e avaliação de políticas e dicas de implantação.

<GitHubStarButton owner="Seeed-Projects" repo="lerobot" />

:::caution Aviso de segurança — desobstrua a área de trabalho antes de executar programas de movimento
Antes de executar qualquer programa que possa mover o braço robótico, retire itens valiosos, objetos frágeis, ferramentas, cabos e objetos não relacionados em um raio de 1 metro da área de trabalho. Durante a depuração e a operação, mantenha as pessoas afastadas do alcance de movimento do braço.

- Não toque nas articulações, motores, elos, garra ou ferramentas da extremidade depois que o braço estiver ligado.
- Antes da configuração dos servomotores, calibração, teleoperação, gravação de conjuntos de dados, reprodução ou avaliação de políticas, certifique-se de que o braço esteja firmemente fixado.
- Mantenha uma distância de segurança de pelo menos 1 metro e certifique-se de que as pessoas próximas saibam que o braço pode se mover repentinamente.
- Se ocorrerem movimentos anormais, ruídos, tremores, cabos soltos, mau contato na alimentação ou perda de comunicação, interrompa o programa imediatamente e desligue a alimentação antes da inspeção.
- Desligue a alimentação antes de conectar ou desconectar cabos dos servomotores, cabos USB, conectores de alimentação ou cabos da placa de controle dos motores.
:::

<div className="rebot-page soarm-guide">

## Trilha de aprendizado recomendada

Para configurar o SO-ARM10x pela primeira vez, conclua a preparação do hardware, a configuração do ambiente e a calibração antes de avançar para teleoperação, câmeras, conjuntos de dados, treinamento e avaliação.

<div className="rebot-step-flow soarm-learning-path">
<div className="soarm-pino-step-header">
  Seu caminho da configuração à implantação
</div>

<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4><a href="#overview">Conheça o kit</a></h4>
<p className="rebot-step-label">Preparação</p>
<p>Confirme a versão do seu SO-ARM100 / SO-ARM101, o tipo de motor, a tensão e a lista de materiais.</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4><a href="#install-lerobot">Instale o LeRobot</a></h4>
<p className="rebot-step-label">Ambiente</p>
<p>Configure o Miniforge, o repositório LeRobot verificado pela Seeed, o ffmpeg, o PyTorch e as dependências das câmeras.</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4><a href="#setup-motors-assembly">Configure os motores e monte os braços</a></h4>
<p className="rebot-step-label">Hardware</p>
<p>Defina os IDs e as taxas de transmissão dos servomotores e, em seguida, monte os braços líder e seguidor.</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">
<h4><a href="#calibration">Calibre e teleopere</a></h4>
<p className="rebot-step-label">Controle</p>
<p>Calibre ambos os braços e verifique se a cadeia de controle do líder para o seguidor está estável.</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">5</span>
<div className="rebot-step-content">
<h4><a href="#camera">Adicione câmeras e grave dados</a></h4>
<p className="rebot-step-label">Dados</p>
<p>Conecte câmeras OpenCV, RealSense ou Orbbec e grave episódios sem interferências e reproduzíveis.</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">6</span>
<div className="rebot-step-content">
<h4><a href="#training">Treine e avalie políticas</a></h4>
<p className="rebot-step-label">IA</p>
<p>Comece com ACT e depois explore SmolVLA, Pi0, Pi0.5, GR00T, PEFT e inferência assíncrona.</p>
</div>
</section>
</div>

## Visão geral

<section id="overview" className="section-card">
  <div className="section-title">
    <span>Visão geral</span>
    <h2>Introdução ao projeto</h2>
    <p>O SO-ARM10x combina um braço robótico de código aberto e baixo custo com o ecossistema LeRobot para coleta de dados, aprendizado por imitação e implantação em robôs reais.</p>
  </div>

:::tip
Este guia segue a configuração do LeRobot verificada pela Seeed. Antes de usar uma versão mais recente, consulte os [requisitos de dependências](https://github.com/Seeed-Projects/lerobot/blob/main/pyproject.toml).
:::

:::caution
A Seeed Studio é responsável pela qualidade do hardware do kit. O tutorial de software segue a documentação oficial do LeRobot o mais fielmente possível. Se você encontrar problemas de software ou dependências não resolvidos, consulte as perguntas frequentes no final desta página e relate os problemas no [repositório do LeRobot no GitHub](https://github.com/huggingface/lerobot) ou no [canal do LeRobot no Discord](https://discord.gg/8TnwDdjFGU).
:::

</section>

## Guia de impressão 3D

<section id="3d-printing" className="section-card">
  <div className="section-title">
    <span>Impressão 3D</span>
    <h2>Guia de impressão 3D</h2>
    <p>Configurações de impressão e download do STL para a versão do braço em kit.</p>
  </div>

<details className="rebot-demo-details">
<summary>Ver configurações de impressão e download</summary>

**Configurações de impressão recomendadas** (testadas em impressoras FDM comuns):

- Material: PLA+
- Bico / altura da camada: bico de 0,4 mm com altura de camada de 0,2 mm ou bico de 0,6 mm com altura de camada de 0,4 mm
- Preenchimento: 15%
- Suportes: em toda parte, ignorando inclinações superiores a 45°; sem suportes nos furos horizontais para parafusos

**Baixe e imprima:**

Todas as peças dos braços líder e seguidor estão reunidas em um único arquivo STL, já orientadas para minimizar os suportes — basta baixar e imprimir:

[Baixe o arquivo de impressão do SO-ARM101 (soarm101.stl)](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/soarm101.stl)

**Opcional:** imprima uma garra flexível (dedos de TPU) ou o encaixe do suporte da câmera — arquivos no repositório [soarm_soft_gripper](https://github.com/xiehuangbao888/soarm_soft_gripper.git).

</details>

</section>

## Ambiente inicial do sistema

<section id="environment" className="section-card">
  <div className="section-title">
    <span>Ambiente</span>
    <h2>Ambiente inicial do sistema</h2>
    <p>Confirme os requisitos de Ubuntu, Jetson, CUDA, Python, PyTorch e Torchvision antes da instalação.</p>
  </div>

**Para Ubuntu x86:**

- Ubuntu 22.04
- CUDA 12+
- Python 3.12
- Torch 2.6+

**Para Jetson Orin:**

- Jetson JetPack 6.0 e 6.1; o JetPack 6.2 ainda não é compatível
- Python 3.12
- Torch 2.3+

</section>

## Instalar o LeRobot

<section id="install-lerobot" className="section-card">
  <div className="section-title">
    <span>Etapa 1</span>
    <h2>Instalar o LeRobot</h2>
    <p>Instale o Miniforge, o repositório LeRobot verificado pela Seeed, o ffmpeg, o PyTorch e as dependências específicas do hardware.</p>
  </div>

Ambientes como pytorch e torchvision precisam ser instalados de acordo com sua versão do CUDA.

<Tabs defaultValue="Jetson">

<TabItem value="Jetson" label="Jetson">
<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>Instalar o Miniforge</h4>
<p className="rebot-step-label">Etapa 1</p>

<CodeBlock language="bash">
{`wget https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-Linux-aarch64.sh
chmod +x Miniforge3-Linux-aarch64.sh
./Miniforge3-Linux-aarch64.sh
# Follow the prompts by entering 'yes' or pressing Enter. Once the installation is complete:
source ~/.bashrc`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4>Crie e ative o ambiente conda</h4>
<p className="rebot-step-label">Etapa 2</p>

<CodeBlock language="bash">
{`conda create -y -n lerobot python=3.12 && conda activate lerobot`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4>Clone o repositório LeRobot</h4>
<p className="rebot-step-label">Etapa 3</p>

<CodeBlock language="bash">
{`git clone https://github.com/Seeed-Projects/lerobot.git ~/lerobot`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">
<h4>Instale o ffmpeg</h4>
<p className="rebot-step-label">Etapa 4</p>

<CodeBlock language="bash">
{`conda install ffmpeg -c conda-forge`}
</CodeBlock>

:::tip
Isso geralmente instala o ffmpeg 7.X para sua plataforma, compilado com o codificador libsvtav1. Se o libsvtav1 não for compatível (verifique os codificadores compatíveis com `ffmpeg -encoders`), você pode:

- [Em qualquer plataforma] Instalar explicitamente o ffmpeg 7.X usando:

<CodeBlock language="bash">
{`conda install ffmpeg=7.1.1 -c conda-forge`}
</CodeBlock>

- [Somente no Linux] Instalar as dependências de compilação do ffmpeg e compilar o ffmpeg a partir do código-fonte com libsvtav1, e verificar com `which ffmpeg` se você está usando o binário do ffmpeg correspondente à sua instalação.

Se encontrar um erro como este, você também pode usar este comando.

<div className="image-frame">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/lekiwi/No valid stream.png" alt="No valid stream error" />
</div>

:::

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">5</span>
<div className="rebot-step-content">
<h4>Instale o LeRobot e as dependências dos motores</h4>
<p className="rebot-step-label">Etapa 5</p>

<CodeBlock language="bash">
{`cd ~/lerobot && python -m pip install -e ".[feetech,core_scripts,training]"`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">6</span>
<div className="rebot-step-content">
<h4>Instale as dependências do Jetson</h4>
<p className="rebot-step-label">Etapa 6</p>

Para dispositivos Jetson JetPack 6.0 e 6.1 (instale o [Pytorch-gpu e o Torchvision](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners/tree/main/3-Basic-Tools-and-Getting-Started/3.5-Pytorch) da etapa 5 antes de executar esta etapa):

<CodeBlock language="bash">
{`conda install -y -c conda-forge "opencv>=4.10.0.84"  # Install OpenCV and other dependencies through conda, this step is only for Jetson JetPack 6.0 and 6.1
conda remove opencv   # Uninstall OpenCV
pip3 install opencv-python==4.10.0.84  # Then install opencv-python via pip3
conda install -y -c conda-forge ffmpeg
python -m pip check`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">7</span>
<div className="rebot-step-content">
<h4>Verifique o PyTorch e o Torchvision</h4>
<p className="rebot-step-label">Etapa 7</p>

Como a instalação do ambiente lerobot via pip desinstala o Pytorch e o Torchvision originais e instala as versões para CPU do Pytorch e do Torchvision, é necessário fazer uma verificação no Python.

<CodeBlock language="python">
{`python   # Command to start Python in the terminal
import torch
print(torch.cuda.is_available())
exit()   # Exit Python`}
</CodeBlock>

Se o resultado exibido for `False`, o ambiente atual está usando a versão do PyTorch para CPU. Se precisar do PyTorch e do Torchvision com suporte a GPU no Jetson, instale-os de acordo com [este tutorial](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners/blob/main/3-Basic-Tools-and-Getting-Started/3.3-Pytorch-and-Tensorflow/README.md#installing-pytorch-on-recomputer-nvidia-jetson). Para ambientes que precisam de treinamento ou inferência em GPU, o resultado final da verificação deve ser `True`.

</div>
</section>
</div>

</TabItem>

<TabItem value="X86" label="X86 Ubuntu 22.04">
<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>Instale o Miniforge</h4>
<p className="rebot-step-label">Etapa 1</p>

<CodeBlock language="bash">
{`wget https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-Linux-x86_64.sh
chmod +x Miniforge3-Linux-x86_64.sh
./Miniforge3-Linux-x86_64.sh
# Once the installation is complete:
source ~/.bashrc
# Initialize all shells
conda init --all`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4>Crie e ative o ambiente conda</h4>
<p className="rebot-step-label">Etapa 2</p>

<CodeBlock language="bash">
{`conda create -y -n lerobot python=3.12 && conda activate lerobot`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4>Clone o repositório LeRobot</h4>
<p className="rebot-step-label">Etapa 3</p>

<CodeBlock language="bash">
{`git clone https://github.com/Seeed-Projects/lerobot.git ~/lerobot`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">
<h4>Instale o ffmpeg</h4>
<p className="rebot-step-label">Etapa 4</p>

<CodeBlock language="bash">
{`conda install ffmpeg -c conda-forge`}
</CodeBlock>

:::tip
Isso geralmente instala o ffmpeg 7.X para sua plataforma, compilado com o codificador libsvtav1. Se o libsvtav1 não for compatível (verifique os codificadores compatíveis com `ffmpeg -encoders`), você pode:

- [Em qualquer plataforma] Instalar explicitamente o ffmpeg 7.X usando:

<CodeBlock language="bash">
{`conda install ffmpeg=7.1.1 -c conda-forge`}
</CodeBlock>

- [Somente no Linux] Instalar as dependências de compilação do ffmpeg e compilar o ffmpeg a partir do código-fonte com libsvtav1, e verificar com `which ffmpeg` se você está usando o binário do ffmpeg correspondente à sua instalação.

Se encontrar um erro como este, você também pode usar este comando.

<div className="image-frame">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/lekiwi/No valid stream.png" alt="No valid stream error" />
</div>

:::

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">5</span>
<div className="rebot-step-content">
<h4>Instale o LeRobot e as dependências dos motores</h4>
<p className="rebot-step-label">Etapa 5</p>

:::tip
Em uma máquina virtual Ubuntu 22.04 recém-configurada, especialmente em uma instalação mínima, o `gcc` e outras ferramentas de compilação C podem não estar instalados por padrão. Nesse caso, a instalação do LeRobot com as dependências feetech pode falhar porque o pacote Python `evdev` não pode ser compilado.

Primeiro, instale as ferramentas básicas de compilação:

<CodeBlock language="bash">
{`sudo apt update
sudo apt install build-essential`}
</CodeBlock>

Após a instalação, execute novamente o comando de instalação do LeRobot.
:::

<CodeBlock language="bash">
{`cd ~/lerobot && python -m pip install -e ".[feetech,core_scripts,training]"`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">6</span>
<div className="rebot-step-content">
<h4>Verifique o PyTorch e o Torchvision</h4>
<p className="rebot-step-label">Etapa 6</p>

Como a instalação do ambiente lerobot via pip desinstala o Pytorch e o Torchvision originais e instala as versões para CPU do Pytorch e do Torchvision, é necessário fazer uma verificação no Python.

<CodeBlock language="python">
{`python   # Command to start Python in the terminal
import torch
print(torch.cuda.is_available())
exit()   # Exit Python`}
</CodeBlock>

Se o resultado exibido for `False`, o ambiente atual está usando a versão do PyTorch para CPU. Se precisar de treinamento ou inferência em GPU, instale as versões do Pytorch e do Torchvision compatíveis com sua versão do CUDA, de acordo com o [guia oficial do PyTorch](https://pytorch.org/index.html). Para ambientes com uma GPU NVIDIA que precisam de aceleração por GPU, o resultado final da verificação deve ser `True`.

:::tip

Observação: as GPUs NVIDIA RTX série 50 exigem a versão de pré-lançamento do CUDA 12.8 ou superior.

O comando para download é o seguinte:

<CodeBlock language="bash">
{`pip install --pre torch torchvision torchaudio --index-url https://download.pytorch.org/whl/nightly/cu128`}
</CodeBlock>

:::

</div>
</section>
</div>

</TabItem>

</Tabs>

</section>

## Configure os motores e monte o braço

<section id="setup-motors-assembly" className="section-card">
  <div className="section-title">
    <span>Etapa 2</span>
    <h2>Configure os motores e monte o braço</h2>
    <p>Defina os IDs e as taxas de transmissão dos servos, verifique a fiação e a alimentação e, em seguida, monte os braços líder e seguidor.</p>
  </div>

:::tip
Está usando um SO-ARM101 pré-montado? Pule a montagem dos motores e prossiga diretamente para a [seção de calibração do braço](#calibração).
:::
<details className="rebot-demo-details">

<summary> Para a versão em kit, siga as etapas abaixo </summary>

O processo de calibração e inicialização dos servos do SO-ARM101 é igual ao do SO-ARM100, tanto no método quanto no código. No entanto, observe que as relações de transmissão das três primeiras articulações do braço líder SO-ARM101 diferem das do SO-ARM100, por isso é importante distingui-las e calibrá-las com cuidado.

Para configurar os motores, separe um adaptador de barramento para servos e 6 motores para o braço líder e, da mesma forma, o outro adaptador e 6 motores para o braço seguidor. É conveniente etiquetá-los e escrever em cada motor se ele é para o seguidor F ou para o líder L, além do seu ID de 1 a 6. Usamos **F1–F6** para representar as articulações 1 a 6 do **braço seguidor** e **L1–L6** para representar as articulações 1 a 6 do **braço líder**. Os modelos de servo correspondentes, as atribuições das articulações e os detalhes das relações de transmissão são os seguintes:

<div className="wiki-responsive-table" role="group" aria-label="Servo Model, Gear Ratio, Corresponding Joints" tabIndex={0}>

| Modelo do servo                            | Relação de redução | Articulações correspondentes         |
|----------------------------------------|------------|------------------------------|
| ST-3215-C044(7.4V)                            | 1:191      | L1                           |
| ST-3215-C001(7.4V)                       | 1:345      | L2                           |
| ST-3215-C044(7.4V)                           | 1:191      | L3                           |
| ST-3215-C046(7.4V)                           | 1:147      | L4–L6                        |
| ST-3215-C001(7.4V) / C018(12V) / C047(12V)             | 1:345      | F1–F6                        |

</div>

:::danger
Na versão do SO-ARM da DAMO Academy, tanto o braço líder quanto o braço seguidor usam uma **fonte de alimentação de 5 V**.
:::

:::danger
Agora você deve conectar a fonte de alimentação de 5 V ou 12 V ao barramento dos motores. Use 5 V para os motores STS3215 de 7,4 V e 12 V para os motores STS3215 de 12 V. Observe que o braço líder sempre usa motores de 7,4 V. Portanto, se você tiver motores de 12 V e de 7,4 V, tome cuidado para conectar a fonte de alimentação correta, caso contrário, você poderá queimar os motores! Agora, conecte o barramento dos motores ao computador via USB. Observe que a conexão USB não fornece energia e que tanto a fonte de alimentação quanto o cabo USB precisam estar conectados.
:::

<div className="image-frame">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/all_motos.png" alt="SO-ARM101 leader and follower servos labeled L1 to L6 and F1 to F6 with gear ratios" />
</div>

***A seguir estão as etapas de calibração por código. Faça a calibração usando como referência a conexão dos servos na imagem acima***

Encontre as portas USB associadas aos seus braços
Para encontrar as portas corretas de cada braço, execute o script utilitário duas vezes:

<CodeBlock language="bash">
{`lerobot-find-port`}
</CodeBlock>

Exemplo de saída:

<CodeBlock language="bash">
{`Finding all available ports for the MotorBus.
['/dev/ttyACM0', '/dev/ttyACM1']
Remove the usb cable from your MotorsBus and press Enter when done.

[...Disconnect corresponding leader or follower arm and press Enter...]

The port of this MotorsBus is /dev/ttyACM1
Reconnect the USB cable.`}
</CodeBlock>

:::tip
Lembre-se de desconectar o cabo USB, caso contrário a interface não será detectada.
:::

Exemplo de saída ao identificar a porta do braço seguidor (por exemplo, `/dev/tty.usbmodem575E0031751` no Mac ou possivelmente `/dev/ttyACM0` no Linux):

Exemplo de saída ao identificar a porta do braço líder (por exemplo, `/dev/tty.usbmodem575E0032081` ou possivelmente `/dev/ttyACM1` no Linux):

Talvez seja necessário conceder acesso às portas USB executando:

<CodeBlock language="bash">
{`sudo chmod 666 /dev/ttyACM0
sudo chmod 666 /dev/ttyACM1`}
</CodeBlock>

:::tip

Ao conectar os braços, o primeiro dispositivo conectado será atribuído a ttyACM0 (braço escravo/seguidor), e o segundo dispositivo conectado será atribuído a ttyACM1 (braço mestre/líder).

:::

**Configure seus motores**

**Imagens de referência para calibração dos servos do braço líder**

<div className="wiki-responsive-table" role="group" aria-label="Leader Arm Joint 6 Calibration, Leader Arm Joint 5 Calibration, Leader Arm Joint 4 Calibration, Leader Arm Joint 3 Calibration, Leader Arm Joint 2 Calibration, Leader Arm Joint 1 Calibration" tabIndex={0}>

| **Calibração da articulação 6 do braço líder** | **Calibração da articulação 5 do braço líder** | **Calibração da articulação 4 do braço líder** | **Calibração da articulação 3 do braço líder** | **Calibração da articulação 2 do braço líder** | **Calibração da articulação 1 do braço líder** |
|:---------:|:---------:|:---------:|:---------:|:---------:|:---------:|
| ![Servo L6 do braço líder SO-ARM101 conectado ao adaptador do barramento dos motores](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_L6.jpg) | ![Servo L5 do braço líder SO-ARM101 conectado ao adaptador do barramento dos motores](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_L5.jpg) | ![Servo L4 do braço líder SO-ARM101 conectado ao adaptador do barramento dos motores](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_L4.jpg) |![Servo L3 do braço líder SO-ARM101 conectado ao adaptador do barramento dos motores](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_L3.jpg) |![Servo L2 do braço líder SO-ARM101 conectado ao adaptador do barramento dos motores](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_L2.jpg) |![Servo L1 do braço líder SO-ARM101 conectado ao adaptador do barramento dos motores](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_L1.jpg) |

</div>

**Imagens de referência para calibração dos servos do braço seguidor**

<div className="wiki-responsive-table" role="group" aria-label="Follower Arm Joint 6 Calibration, Follower Arm Joint 5 Calibration, Follower Arm Joint 4 Calibration, Follower Arm Joint 3 Calibration, Follower Arm Joint 2 Calibration, Follower Arm Joint 1 Calibration" tabIndex={0}>

| **Calibração da articulação 6 do braço seguidor** | **Calibração da articulação 5 do braço seguidor** | **Calibração da articulação 4 do braço seguidor** | **Calibração da articulação 3 do braço seguidor** | **Calibração da articulação 2 do braço seguidor** | **Calibração da articulação 1 do braço seguidor** |
|:---------:|:---------:|:---------:|:---------:|:---------:|:---------:|
| ![Servo F6 do braço seguidor SO-ARM101 conectado ao adaptador do barramento dos motores](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_F6.jpg) | ![Servo F5 do braço seguidor SO-ARM101 conectado ao adaptador do barramento dos motores](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_F5.jpg) | ![Servo F4 do braço seguidor SO-ARM101 conectado ao adaptador do barramento dos motores](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_F4.jpg) |![Servo F3 do braço seguidor SO-ARM101 conectado ao adaptador do barramento dos motores](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_F3.jpg) |![Servo F2 do braço seguidor SO-ARM101 conectado ao adaptador do barramento dos motores](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_F2.jpg) |![Servo F1 do braço seguidor SO-ARM101 conectado ao adaptador do barramento dos motores](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_F1.jpg) |

</div>

:::tip
Mais uma vez, certifique-se de que os IDs dos servos das articulações e as relações de redução correspondam exatamente aos do SO-ARM101.
:::

**Calibre os servos do braço seguidor**

Conecte o cabo USB do computador e a fonte de alimentação à placa controladora do braço seguidor. Em seguida, execute o comando abaixo.

<CodeBlock language="bash">
{`lerobot-setup-motors \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0  # <- paste here the port found at previous step`}
</CodeBlock>

Você deverá ver a seguinte instrução.

<CodeBlock language="bash">
{`Connect the controller board to the 'gripper' motor only and press enter.`}
</CodeBlock>

Conforme instruído, conecte o motor da garra. Certifique-se de que ele seja o único motor conectado à placa e de que o próprio motor ainda não esteja conectado em cadeia a nenhum outro motor. Ao pressionar [Enter], o script definirá automaticamente o ID e a taxa de transmissão desse motor.

Em seguida, você deverá ver a seguinte mensagem:

<CodeBlock language="bash">
{`'gripper' motor id set to 6`}
</CodeBlock>

Seguida da próxima instrução:

<CodeBlock language="bash">
{`Connect the controller board to the 'wrist_roll' motor only and press enter.`}
</CodeBlock>

Você pode desconectar o cabo de 3 pinos da placa controladora, mas pode deixar a outra extremidade conectada ao motor da garra, pois ela já estará no lugar certo. Agora, conecte outro cabo de 3 pinos ao motor de rotação do punho e conecte-o à placa controladora. Assim como no motor anterior, certifique-se de que ele seja o único motor conectado à placa e de que o próprio motor não esteja conectado a nenhum outro.

:::caution
Repita a operação para cada motor conforme as instruções.
:::

:::tip
Verifique as conexões em cada etapa antes de pressionar Enter. Por exemplo, o cabo da fonte de alimentação pode se desconectar enquanto você manuseia a placa.
:::

Quando terminar, o script será encerrado e os motores estarão prontos para uso. Agora você pode conectar o cabo de 3 pinos de cada motor ao próximo e o cabo do primeiro motor (o de rotação do ombro, com id=1) à placa controladora, que agora pode ser fixada à base do braço.

**Calibre os servos do braço líder**

Execute as mesmas etapas para o braço líder.

<CodeBlock language="bash">
{`lerobot-setup-motors \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM0  # <- paste here the port found at previous step`}
</CodeBlock>

**Montagem**

<div className="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/hbW6eFYkHTg?si=jKdpTyI8wRC-iHxO" title="youtube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

:::tip

- O processo de montagem dos dois braços do SO-ARM101 é igual ao do SO-ARM100. As únicas diferenças são a adição de presilhas para cabos no SO-ARM101 e as diferentes relações de redução dos servos das articulações do braço líder. Portanto, tanto o SO100 quanto o SO101 podem ser montados seguindo as instruções abaixo
- Antes da montagem, verifique novamente o modelo do motor, a relação de redução e a tensão da fonte de alimentação. Se você comprou o SO101, consulte a tabela acima de modelos de servos e articulações correspondentes para distinguir F1 a F6 e L1 a L6.

:::

**Monte o braço líder**

<div className="wiki-responsive-table" role="group" aria-label="Step 1, Step 2, Step 3, Step 4, Step 5, Step 6" tabIndex={0}>

| **Etapa 1** | **Etapa 2** | **Etapa 3** | **Etapa 4** | **Etapa 5** | **Etapa 6** |
|:---------:|:---------:|:---------:|:---------:|:---------:|:---------:|
| ![Etapa 1 da montagem do braço líder SO-ARM101 mostrando um servo fixado ao suporte impresso em 3D](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L1.jpg) | ![Etapa 2 da montagem do braço líder SO-ARM101 mostrando a passagem do cabo do servo pelo suporte](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L2.jpg) | ![fig3](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L3.jpg) |![fig4](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L4.jpg) |![fig5](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L5.jpg) |![fig6](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L6.jpg) |
| **Etapa 7** | **Etapa 8** | **Etapa 9** | **Etapa 10** | **Etapa 11** | **Etapa 12** |
| ![fig1](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L7.jpg) | ![fig2](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L8.jpg) | ![fig3](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L9.jpg) |![fig4](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L10.jpg) |![fig5](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L11.jpg) |![fig6](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L12.jpg) |
| **Etapa 13** | **Etapa 14** | **Etapa 15** | **Etapa 16** | **Etapa 17** | **Etapa 18** |
| ![fig1](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L13.jpg) | ![fig2](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L14.jpg) | ![fig3](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L15.jpg) |![fig4](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L16.jpg) |![fig5](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L18.jpg) |![fig6](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L21.jpg) |
| **Etapa 19** | **Etapa 20** |
| ![fig1](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L22.jpg) | ![fig2](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L23.jpg) |

</div>

**Montar o braço seguidor**

:::tip

- As etapas de montagem do braço seguidor são, em geral, as mesmas do braço líder. A única diferença está no método de instalação do efetuador final (garra e manopla) após a etapa 12.

:::

<div className="wiki-responsive-table" role="group" aria-label="Step 1, Step 2, Step 3, Step 4, Step 5, Step 6" tabIndex={0}>

| **Etapa 1** | **Etapa 2** | **Etapa 3** | **Etapa 4** | **Etapa 5** | **Etapa 6** |
|:---------:|:---------:|:---------:|:---------:|:---------:|:---------:|
| ![fig1](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F1.jpg) | ![fig2](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F2.jpg) | ![fig3](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F3.jpg) |![fig4](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F3.5.jpg) |![fig5](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F4.jpg) |![fig6](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F5.jpg) |
| **Etapa 7** | **Etapa 8** | **Etapa 9** | **Etapa 10** | **Etapa 11** | **Etapa 12** |
| ![fig1](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F6.jpg) | ![fig2](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F7.jpg) | ![fig3](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F8.jpg) |![fig4](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F9.jpg) |![fig5](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F11.jpg) |![fig6](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F12.jpg) |
| **Etapa 13** | **Etapa 14** | **Etapa 15** | **Etapa 16** | **Etapa 17** |
| ![fig1](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F13.jpg) | ![fig2](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F14.jpg) | ![fig3](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F15.jpg) |![fig4](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F16.jpg) |![fig5](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F17.jpg) |

</div>

</details>

</section>

## Calibrar o braço robótico

<section id="calibration" className="section-card">
  <div className="section-title">
    <span>Etapa 3</span>
    <h2>Calibrar o braço robótico</h2>
    <p>Calibre os braços seguidor e líder para que suas posições físicas correspondam ao estado no software.</p>
  </div>

**Antes de executar:** Retire objetos de valor e afaste pessoas não envolvidas em um raio de 1 metro da área de trabalho. Confirme se o braço está firmemente fixado e se a alimentação e os cabos estão conectados corretamente.

Os códigos do SO100 e do SO101 são compatíveis; usuários do SO100 podem usar os parâmetros e o código do SO101. A calibração alinha os valores de posição dos braços líder e seguidor nas mesmas posições físicas, permitindo transferir políticas treinadas entre robôs do mesmo modelo.

:::danger
Se você adquiriu o **SO101 Arm Kit Standard Edition**, todas as fontes de alimentação são de 5 V. Se você adquiriu o **SO101 Arm Kit Pro Edition**, o braço líder deve ser calibrado e operado em todas as etapas com uma fonte de 5 V, enquanto o braço seguidor deve ser calibrado e operado em todas as etapas com uma fonte de 12 V.
:::

<div className="rebot-step-flow">

<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">

<h3>Conectar os braços e verificar as portas</h3>

<p className="rebot-step-label">Etapa 1</p>

Conecte os seis servos pelas interfaces de 3 pinos, conecte o servo da base à placa controladora e conecte os cabos de alimentação e de dados do braço.

Computadores Linux e dispositivos Jetson normalmente mapeiam o primeiro e o segundo dispositivos USB conectados para `ttyACM0` e `ttyACM1`. Verifique as portas reais dos braços líder e seguidor antes de executar os comandos.

Conceda acesso às portas seriais:

<CodeBlock language="bash">
{`sudo chmod 666 /dev/ttyACM*`}
</CodeBlock>

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">

### Calibrar o braço seguidor

<p className="rebot-step-label">Etapa 2</p>

Execute o seguinte comando para calibrar o braço seguidor:

<CodeBlock language="bash">
{`lerobot-calibrate \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 # <- The port of your robot
    --robot.id=my_awesome_follower_arm  # <- Give the robot a unique name`}
</CodeBlock>

Mova todas as articulações para o meio de seus respectivos intervalos. Após pressionar Enter, mova cada articulação por toda a sua amplitude de movimento.

Devido a uma atualização do repositório LeRobot, o terminal pode não receber um sinal do servo 5 durante a calibração dos braços líder e seguidor; isso é considerado normal neste guia.

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">

### Calibrar o braço líder

<p className="rebot-step-label">Etapa 3</p>

Repita o mesmo procedimento para o braço líder usando o seguinte comando:

<CodeBlock language="bash">
{`lerobot-calibrate \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM1 # <- The port of your robot
    --teleop.id=my_awesome_leader_arm  # <- Give the robot a unique name`}
</CodeBlock>

Se uma conexão serial falhar, verifique o mapeamento e as permissões das portas. Consulte as perguntas frequentes para solucionar problemas.

</div>
</section>

</div>

### Recalibrar o braço robótico

<details className="rebot-demo-details">
<summary>Ver opções de recalibração</summary>

Se precisar recalibrar os braços robóticos, há duas opções disponíveis:

**Opção 1: Excluir arquivos locais de calibração**

Exclua completamente os arquivos em `~/.cache/huggingface/lerobot/calibration/robots` ou `~/.cache/huggingface/lerobot/calibration/teleoperators` antes de recalibrar. Caso contrário, o sistema poderá exibir uma mensagem de erro, pois os dados da calibração anterior são armazenados em arquivos JSON nesses diretórios.

**Opção 2: Escolher a recalibração no comando de calibração**

Execute o comando de calibração diretamente no terminal. Se o braço já tiver sido calibrado, a seguinte mensagem será exibida:

<CodeBlock language="bash">
{`Press ENTER to use provided calibration file associated with the id my_awesome_leader_arm, or type 'c' and press ENTER to run calibration:`}
</CodeBlock>

Digite `c` e pressione **Enter** para iniciar a recalibração. Pressione **Enter** diretamente para manter e usar os dados de calibração existentes.

</details>

<div className="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/22n6f5xH9Dk?si=2QTzn1CDbsSv6Y_H" title="youtube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

### (Opcional) Calibração da posição central com a ferramenta rápida SoARM da Seeed Studio

Ao calibrar ou operar o robô, se você encontrar erros como:

`Magnitude 30841 exceeds 2047 (max for sign_bit_index=11)`

Isso geralmente significa que a posição atual ou o deslocamento de zero de um servo está anormal, fazendo com que o ângulo lido exceda o intervalo esperado. Nesse caso, você pode usar a ferramenta SoARM da Seeed Studio para fazer uma **calibração da posição central** (gravar a posição atual como o valor central **2048**) e, em seguida, refazer a calibração completa do braço.

#### 1) Clone a ferramenta do GitHub e instale as dependências

<CodeBlock language="bash">
{`git clone https://github.com/Seeed-Projects/Seeed_RoboController.git
cd Seeed_RoboController
pip install -r requirements.txt`}
</CodeBlock>

#### 2) Calibração e verificação da posição central

Localização dos scripts:

- `src/tools/servo_middle_calibration.py`: calibração da posição central (grava a posição atual como **2048**)
- `src/tools/servo_disable.py`: desativa o torque do servo (facilita a rotação manual das articulações)
- `src/tools/servo_center_test.py`: move para **2048** para verificar o resultado da calibração

Execute na ordem indicada (os comandos solicitarão interativamente que você selecione uma porta):

1. (Opcional) Desative o torque para ajustar as articulações manualmente:

<CodeBlock language="bash">
{`python -m src.tools.servo_disable`}
</CodeBlock>

2. Faça a calibração da posição central (defina a posição atual como 2048):

<CodeBlock language="bash">
{`python -m src.tools.servo_middle_calibration`}
</CodeBlock>

3. Verifique: mova o servo para 2048 e confira se ele retorna à posição central esperada:

<CodeBlock language="bash">
{`python -m src.tools.servo_center_test`}
</CodeBlock>

Após a calibração da posição central, retorne às etapas de `lerobot-calibrate` acima e refaça a calibração completa do braço.

Se encontrar os erros acima, você pode usar a ferramenta de depuração de servos para investigar o problema. Ela é compatível com Windows, Ubuntu e Mac.

<div className="rebot-buy-button-group soarm-tool-button">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="/pt-br/lerobot_steering_gear_debugging_tool">
    <span>Abrir o tutorial da ferramenta de depuração de servos</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>
</section>

## Teleoperação

<section id="teleoperation" className="section-card">
  <div className="section-title">
    <span>Etapa 4</span>
    <h2>Teleoperação</h2>
    <p>Execute um teste de teleoperação do braço líder para o seguidor antes de adicionar câmeras ou coletar dados.</p>
  </div>

  <div className="safety-alert compact">
    <div className="safety-alert-icon">⚠️</div>
    <div className="safety-alert-content">
      <strong>Verificação de segurança antes da execução</strong>
      <p>
        Retire objetos de valor e afaste pessoas não envolvidas em um raio de 1 metro da área de trabalho do braço robótico.
        Certifique-se de que o braço esteja firmemente fixado e que a alimentação e os cabos estejam conectados corretamente antes de executar esta seção.
      </p>
    </div>
  </div>

**Teleoperação simples**
Agora você está pronto para teleoperar seu robô! Execute este script simples (ele não conectará nem exibirá as câmeras):

Observe que o ID associado a um robô é usado para armazenar o arquivo de calibração. É importante usar o mesmo ID ao teleoperar, gravar e avaliar com a mesma configuração.

<CodeBlock language="bash">
{`sudo chmod 666 /dev/ttyACM*`}
</CodeBlock>

<CodeBlock language="bash">
{`lerobot-teleoperate \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 \\
    --robot.id=my_awesome_follower_arm \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM1 \\
    --teleop.id=my_awesome_leader_arm`}
</CodeBlock>

O comando de teleoperação irá automaticamente:

1. Identificar calibrações ausentes e iniciar o procedimento de calibração.
2. Conectar o robô e o dispositivo de teleoperação e iniciar a teleoperação.

<div className="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/hnRwfcyX1ZI?si=RuzYjP_FUTK16lfs" title="YouTube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</section>

## Adicionar câmeras

<section id="camera" className="section-card">
  <div className="section-title">
    <span>Etapa 5</span>
    <h2>Adicionar câmeras</h2>
    <p>Adicione câmeras OpenCV, RealSense ou Orbbec e verifique os fluxos de imagem antes de gravar conjuntos de dados.</p>
  </div>

<details className="rebot-demo-details">
<summary> Se estiver usando RealSense D435i/D405 </summary>

As câmeras de profundidade RealSense podem fornecer percepção RGB-D para o LeRobot e são adequadas para tarefas como reconhecimento de objetos, reconstrução de nuvens de pontos e manipulação sobre uma mesa. Os modelos recomendados aqui são **RealSense D405** e **RealSense D435i**.

**RealSense D405**

<div className="image-frame">
    <img width={420}
    src="https://files.seeedstudio.com/wiki/robotics/Sensor/Camera/RealsenseD405/D405.jpg" alt="Intel RealSense D405 close-range depth camera" />
</div>

A RealSense D405 é uma câmera estéreo de profundidade de curto alcance projetada para tarefas de alta precisão a curta distância, como manipulação robótica sobre uma mesa, com alcance operacional típico de **7 cm a 50 cm**.

**RealSense D435i**

<div className="image-frame">
    <img width={420}
    src="https://files.seeedstudio.com/wiki/robotics/Sensor/Camera/RealsenseD435i/D435i_1.jpg" alt="" />
</div>

A RealSense D435i combina detecção de profundidade, captura de imagens RGB e uma IMU, tornando-a adequada para aplicações de médio e curto alcance, como reconstrução 3D, SLAM e percepção do ambiente por robôs.

**1. Mudar para a ramificação de câmeras**

O suporte atual a câmeras está disponível na ramificação `DepthCameraSupport`:

<CodeBlock language="bash">
{`if ! conda run -n lerobot-depth python --version >/dev/null 2>&1; then
  conda create -y -n lerobot-depth python=3.12
fi
conda activate lerobot-depth
if [ ! -d "$HOME/lerobot-depth/.git" ]; then
  git clone --single-branch --branch DepthCameraSupport https://github.com/Seeed-Projects/lerobot.git "$HOME/lerobot-depth"
fi
cd "$HOME/lerobot-depth" && git pull --ff-only`}
</CodeBlock>

Confirme a ramificação atual:

<CodeBlock language="bash">
{`git branch --show-current`}
</CodeBlock>

Saída esperada:

<CodeBlock language="bash">
{`DepthCameraSupport`}
</CodeBlock>

**2. Instalar o RealSense em modo editável**

Se você usa apenas RealSense:

<CodeBlock language="bash">
{`pip install -e ".[realsense,feetech]"`}
</CodeBlock>

**3. Conceder permissões para a câmera**

<CodeBlock language="bash">
{`chmod a+rw /dev/bus/usb/*/*`}
</CodeBlock>

**4. Detectar câmeras**

<CodeBlock language="bash">
{`lerobot-find-cameras realsense`}
</CodeBlock>

Esta etapa exibirá:

- Modelo da câmera
- Número de série
- Informações USB
- Configuração padrão do fluxo

Insira o `Serial number` obtido no parâmetro `serial_number_or_name` do comando da câmera abaixo.

**5. Exemplo com RealSense**

Teste com duas câmeras RealSense:

<CodeBlock language="bash">
{`lerobot-teleoperate \\
  --robot.type=so101_follower \\
  --robot.port=/dev/ttyACM0 \\
  --robot.id=my_awesome_follower_arm \\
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
  }' \\
  --teleop.type=so101_leader \\
  --teleop.port=/dev/ttyACM1 \\
  --teleop.id=my_awesome_leader_arm \\
  --display_data=true`}
</CodeBlock>

**6. Observações sobre os parâmetros**

- `depth_alpha` controla o fator de escala da imagem de profundidade e pode ser ajustado com base no resultado da exibição e na faixa de distância desejada.
- Se você conectar três ou mais câmeras de profundidade, recomenda-se reduzir `fps` para `15` para melhorar a estabilidade geral.
- Recomenda-se manter a resolução em `640x480` para obter um melhor equilíbrio entre estabilidade e desempenho em tempo real.

</details>

<details className="rebot-demo-details">
<summary> Se estiver usando câmeras Orbbec Gemini2/Gemini336 </summary>


<div className="image-frame">
    <img width={800}
    src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/0/-/0-101090144--orbbec-gemini-2-3d-camera.jpg" alt="" />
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

A Orbbec Gemini 2 é uma câmera RGB-D de alto desempenho para aplicações de robótica, que fornece fluxos sincronizados de RGB e profundidade com alinhamento preciso entre profundidade e cor. Combinada com detecção estéreo de profundidade e uma IMU integrada de 6 eixos, ela é adequada para tarefas robóticas como detecção de objetos, percepção 3D, mapeamento e navegação. Seu design compacto e o suporte completo ao SDK da Orbbec a tornam adequada tanto para pesquisa quanto para implantação em ambientes reais.

<div className="image-frame">
    <img width={400}
    src="https://files.seeedstudio.com/wiki/robotics/Sensor/Camera/Orbbec_Gemini_336/orbbec336.webp" alt="" />
</div>

A Gemini 336 é um novo membro da série Gemini 330. Ela herda o excelente desempenho de profundidade da Gemini 335 e aprimora ainda mais a qualidade das imagens de profundidade em áreas internas reflexivas, regiões escuras em cenas de alta faixa dinâmica e ambientes externos iluminados. Para aplicações de robótica, ela pode fornecer dados de profundidade mais estáveis e de alta qualidade para tarefas como percepção, localização e manipulação.

**1. Mudar para a ramificação de câmeras**

O suporte atual a câmeras está disponível na ramificação `DepthCameraSupport`:

<CodeBlock language="bash">
{`if ! conda run -n lerobot-depth python --version >/dev/null 2>&1; then
  conda create -y -n lerobot-depth python=3.12
fi
conda activate lerobot-depth
if [ ! -d "$HOME/lerobot-depth/.git" ]; then
  git clone --single-branch --branch DepthCameraSupport https://github.com/Seeed-Projects/lerobot.git "$HOME/lerobot-depth"
fi
cd "$HOME/lerobot-depth" && git pull --ff-only`}
</CodeBlock>

Confirme a ramificação atual:

<CodeBlock language="bash">
{`git branch --show-current`}
</CodeBlock>

Saída esperada:

<CodeBlock language="bash">
{`DepthCameraSupport`}
</CodeBlock>

**2. Instalar o LeRobot em modo editável**

Se você usa apenas Orbbec:

<CodeBlock language="bash">
{`pip install -e ".[orbbec,feetech]"`}
</CodeBlock>

**3. Conceder permissões para a câmera**

<CodeBlock language="bash">
{`chmod a+rw /dev/bus/usb/*/*`}
</CodeBlock>

**4. Configuração do tamanho do cache USBFS**

Por padrão, o tamanho do cache USBFS é de 16 MB. Esse valor é insuficiente para imagens de alta resolução, múltiplos fluxos de dados e cenários com vários dispositivos. Os usuários podem aumentar o tamanho do cache para até 128 MB.

Verificar o tamanho do cache USBFS
<CodeBlock language="bash">
{`cat /sys/module/usbcore/parameters/usbfs_memory_mb`}
</CodeBlock>

Aumentar temporariamente o tamanho do cache USBFS
<CodeBlock language="bash">
{`sudo sh -c 'echo 128> /sys/module/usbcore/parameters/usbfs_memory_mb'`}
</CodeBlock>

:::tip

Se você ainda encontrar o erro `timeout error TimeoutError: Timed out waiting for frame from <lerobot.cameras.orbbec.camera_orbbec.OrbbecDepthCamera object at 0x7ba4ba130910.........>`, basta reconectar a câmera.

:::

**5. Detectar câmeras**

<CodeBlock language="bash">
{`conda run --no-capture-output -n lerobot-depth lerobot-find-cameras orbbec`}
</CodeBlock>

Esta etapa exibirá:

- Modelo da câmera（Nome）
- Número de série（Número de série）
- Informações USB
- Configuração padrão do fluxo

Insira o `Serial Number` obtido no parâmetro `serial_number_or_name` do comando da câmera mostrado abaixo.

**6. Exemplo com Orbbec**

Teste com uma câmera Orbbec:

<CodeBlock language="bash">
{`lerobot-teleoperate \\
  --robot.type=so101_follower \\
  --robot.port=/dev/ttyACM0 \\
  --robot.id=my_awesome_follower_arm \\
  --robot.cameras='{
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
  }' \\
  --teleop.type=so101_leader \\
  --teleop.port=/dev/ttyACM1 \\
  --teleop.id=my_awesome_leader_arm \\
  --display_data=true`}
</CodeBlock>

Teste de uma única câmera Orbbec + teste de câmera comum:

<CodeBlock language="bash">
{`  lerobot-teleoperate \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 \\
    --robot.id=my_awesome_follower_arm \\
    --robot.cameras='{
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
      },
      side: {
      type: opencv,
      index_or_path: 8,
      width: 640,
      height: 480,
      fps: 30,
      fourcc: "MJPG"}
    }' \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM1 \\
    --teleop.id=my_awesome_leader_arm \\
    --display_data=true`}
</CodeBlock>

:::tip
Ao usar uma única câmera Orbbec junto com uma câmera comum, recomenda-se conectar primeiro a câmera Orbbec e depois a câmera comum.

Ao executar o comando lerobot-find-cameras opencv para detectar os IDs das câmeras, você verá que a câmera Orbbec ocupa 3 números consecutivos. Portanto, é recomendável conectar a câmera comum por último para que seu número seja atribuído ao final.
:::

**7. Observações sobre os parâmetros**

- `depth_alpha` controla o fator de escala da imagem de profundidade. Um bom ponto de partida é `0.2`; depois, você pode ajustá-lo com base no resultado exibido.
- Se você conectar três ou mais câmeras de profundidade, recomenda-se reduzir `fps` para `15` para obter maior estabilidade.
- Recomenda-se manter a resolução em `640x480` para uma exibição e transferência de dados mais estáveis.

Para erros relacionados à câmera, consulte a seção de perguntas frequentes no final desta página.

</details>

<details className="rebot-demo-details">

<summary> Se estiver usando uma câmera comum </summary>


:::tip
Os códigos do SO100 e do SO101 são compatíveis. Usuários do SO100 podem utilizar diretamente os parâmetros e o código do SO101 para operá-lo.
:::

Para instanciar uma câmera, você precisa de um identificador de câmera. Esse identificador pode mudar se você reiniciar o computador ou reconectar a câmera, um comportamento que depende principalmente do sistema operacional.

Para encontrar os índices das câmeras conectadas ao seu sistema, execute o seguinte script:

<CodeBlock language="python">
{`lerobot-find-cameras opencv # or realsense for Intel Realsense cameras`}
</CodeBlock>

O terminal exibirá as seguintes informações.

<CodeBlock language="text">
{`--- Detected Cameras ---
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
(more cameras ...)`}
</CodeBlock>

Você pode encontrar as imagens capturadas por cada câmera no diretório `outputs/captured_images`.

:::warning
Ao usar câmeras Intel RealSense no macOS, você pode receber um erro ao localizar as câmeras RealSense, indicando que não foi possível definir o estado de energia. Isso pode ser resolvido executando o mesmo comando com permissões de sudo. Observe que o uso de câmeras RealSense no macOS é instável.
:::

Em seguida, você poderá exibir as imagens das câmeras no computador enquanto realiza a teleoperação, executando o código a seguir. Isso é útil para preparar sua configuração antes de gravar seu primeiro conjunto de dados.

<CodeBlock language="bash">
{`lerobot-teleoperate \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 \\
    --robot.id=my_awesome_follower_arm \\
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM1 \\
    --teleop.id=my_awesome_leader_arm \\
    --display_data=true`}
</CodeBlock>

Se você tiver mais câmeras, poderá alterar `--robot.cameras` para adicioná-las. Observe o formato de index_or_path, que é determinado pelo último dígito do ID da câmera exibido por `lerobot-find-cameras opencv`.

:::tip
As imagens no formato `fourcc: "MJPG"` são compactadas. Você pode experimentar resoluções mais altas e também o formato `YUYV`. No entanto, este último reduzirá a resolução da imagem e os FPS, causando atrasos na operação do braço robótico. Atualmente, o formato `MJPG` suporta 3 câmeras com resolução de `1920*1080`, mantendo `30FPS`. Ainda assim, não é recomendável conectar 2 câmeras a um computador pelo mesmo hub USB.
:::

Por exemplo, se você quiser adicionar uma câmera lateral:

<CodeBlock language="bash">
{`lerobot-teleoperate \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 \\
    --robot.id=my_awesome_follower_arm \\
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM1 \\
    --teleop.id=my_awesome_leader_arm \\
    --display_data=true`}
</CodeBlock>

:::tip
As imagens no formato `fourcc: "MJPG"` são compactadas. Você pode experimentar resoluções mais altas e também o formato `YUYV`. No entanto, este último reduzirá a resolução da imagem e os FPS, causando atrasos na operação do braço robótico. Atualmente, o formato `MJPG` suporta 3 câmeras com resolução de `1920*1080`, mantendo `30FPS`. Ainda assim, não é recomendável conectar 2 câmeras a um computador pelo mesmo hub USB.
:::

:::tip
Se você encontrar um erro como este:

<div className="image-frame">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/starai/rerun-version.png" alt="" />
</div>

Você pode instalar uma versão anterior do rerun para resolver o problema.

<CodeBlock language="bash">
{`pip3 install rerun-sdk==0.23`}
</CodeBlock>

:::

<div className="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/EUcXlLlOjGE?si=6ncQ7o5ZFLR4PGTU" title="YouTube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</details>

<details className="rebot-demo-details">

<summary>Instalação e uso do suporte para câmera</summary>

**Instalação do suporte para câmera**

Fixe a posição da câmera para coletar dados de forma consistente. O suporte permite ajustes livres em vários ângulos, incluindo vistas superior + pulso e superior + lateral. Ele funciona com câmeras USB comuns e câmeras de profundidade, como D435i, D405 e Gemini 2. É compatível com os braços robóticos SO-ARM101 e reBot. Pode ser usado com a caixa de experimentos para coleta de dados, e você pode reutilizar conjuntos de dados e modelos baixados imediatamente.

<div class="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/2r3tvA7oJ_c" title="YouTube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/Robot-Arm-Camera-Mount-for-LeRobot-SO-10&reBot-B601-p-7003.html" target="_blank" rel="noopener noreferrer">
    <span>Adquira agora</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

</details>

</section>

## Gravar conjunto de dados

<section id="record-dataset" className="section-card">
  <div className="section-title">
    <span>Etapa 6</span>
    <h2>Gravar conjunto de dados</h2>
    <p>Grave conjuntos de dados localmente ou envie-os ao Hugging Face Hub e mantenha-os limpos e consistentes.</p>
  </div>

  - Se quiser salvar o conjunto de dados localmente, você pode executar o comando diretamente:

<CodeBlock language="bash">
{`conda activate lerobot
lerobot-record \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 \\
    --robot.id=my_awesome_follower_arm \\
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM1 \\
    --teleop.id=my_awesome_leader_arm \\
    --display_data=true \\
    --dataset.no_stamp=true \\
    --dataset.repo_id=seeedstudio123/test \\
    --dataset.num_episodes=5 \\
    --dataset.single_task="Grab the black cube" \\
    --dataset.push_to_hub=false \\
    --dataset.episode_time_s=30 \\
    --dataset.reset_time_s=30`}
</CodeBlock>

Nesses parâmetros, `repo_id` pode ser personalizado e `push_to_hub=false`. Ao final, o conjunto de dados será salvo no diretório `~/.cache/huggingface/lerobot` da pasta pessoal, onde a pasta `seeedstudio123/test` mencionada acima será criada.

- Se você quiser usar os recursos do hub Hugging Face para enviar seu conjunto de dados e ainda não tiver feito isso, faça login usando um token com acesso de gravação, que pode ser gerado nas [configurações do Hugging Face](https://huggingface.co/settings/tokens):

<CodeBlock language="bash">
{`hf auth login --token \${HUGGINGFACE_TOKEN} --add-to-git-credential`}
</CodeBlock>

Armazene o nome do seu repositório Hugging Face em uma variável para executar estes comandos:

<CodeBlock language="bash">
{`HF_USER=$(python -c "from huggingface_hub import whoami; print(whoami()['name'])")
echo $HF_USER`}
</CodeBlock>

Grave 5 episódios e envie seu conjunto de dados para o hub:

<CodeBlock language="bash">
{`conda activate lerobot
lerobot-record \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 \\
    --robot.id=my_awesome_follower_arm \\
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM1 \\
    --teleop.id=my_awesome_leader_arm \\
    --display_data=true \\
    --dataset.no_stamp=true \\
    --dataset.repo_id=\${HF_USER}/record-test \\
    --dataset.num_episodes=5 \\
    --dataset.single_task="Grab the black cube" \\
    --dataset.push_to_hub=true \\
    --dataset.episode_time_s=30 \\
    --dataset.reset_time_s=30`}
</CodeBlock>

Você verá muitas linhas como esta:

<CodeBlock language="bash">
{`INFO 2024-08-10 15:02:58 ol_robot.py:219 dt:33.34 (30.0hz) dtRlead: 5.06 (197.5hz) dtWfoll: 0.25 (3963.7hz) dtRfoll: 6.22 (160.7hz) dtRlaptop: 32.57 (30.7hz) dtRphone: 33.84 (29.5hz)`}
</CodeBlock>

**Função de gravação**

A função **record** oferece um conjunto de ferramentas para capturar e gerenciar dados durante a operação do robô.

**1. Armazenamento de dados**

- Os dados são armazenados no formato `LeRobotDataset` e salvos em disco durante a gravação.
- Por padrão, o conjunto de dados é enviado para sua página no Hugging Face após a gravação.
- Para desativar o envio, use: `--dataset.push_to_hub=False`

**2. Pontos de verificação e retomada**

- Pontos de verificação são criados automaticamente durante a gravação.
- Para retomar após uma interrupção, execute novamente o mesmo comando com: `--resume=true`

⚠️ Observação importante: Ao retomar, defina `--dataset.num_episodes` como o número de episódios adicionais a gravar (não o número total desejado de episódios no conjunto de dados).

- Para iniciar a gravação do zero, **exclua manualmente** o diretório do conjunto de dados.

**3. Parâmetros de gravação**

Configure o fluxo de gravação de dados usando argumentos de linha de comando:

<div className="wiki-responsive-table" role="group" aria-label="Parameter, Description, Default" tabIndex={0}>

| Parâmetro | Descrição | Padrão |
|-----------|-------------|---------|
| --dataset.episode_time_s | Duração de cada episódio de dados (segundos) | 60 |
| --dataset.reset_time_s | Tempo de reinicialização do ambiente após cada episódio (segundos) | 60 |
| --dataset.num_episodes | Total de episódios a gravar | 50 |

</div>

**4. Controles de teclado durante a gravação**

Controle o fluxo de gravação de dados usando atalhos de teclado:

<div className="wiki-responsive-table" role="group" aria-label="Key, Action" tabIndex={0}>

| Tecla | Ação |
|-----|--------|
| → (seta para a direita) | Encerra antecipadamente o episódio ou a reinicialização atual; avança para o próximo. |
| ← (seta para a esquerda) | Cancela o episódio atual; grava-o novamente. |
| ESC | Encerra a sessão imediatamente, codifica os vídeos e envia o conjunto de dados. |

</div>

:::tip

Se o teclado não funcionar, talvez seja necessário instalar outra versão do pynput.

<CodeBlock language="bash">
{`pip install pynput==1.6.8`}
</CodeBlock>

:::

**Dicas para coletar dados**

- Sugestão de tarefa: Pegue objetos em diferentes locais e coloque-os em um recipiente.
- Escala: Grave ≥50 episódios (10 episódios por local).
- Consistência:
  - Mantenha as câmeras fixas.
  - Mantenha o mesmo comportamento de preensão.
  - Certifique-se de que os objetos manipulados estejam visíveis nas imagens das câmeras.
- Progressão:
  - Comece com uma preensão confiável antes de adicionar variações (novos locais, técnicas e ajustes de câmera).
  - Evite aumentar a complexidade rapidamente para prevenir falhas.

💡 Regra geral: Você deve ser capaz de realizar a tarefa apenas olhando as imagens das câmeras.

Se quiser se aprofundar nesse tópico importante, confira a [publicação no blog](https://huggingface.co/blog/lerobot-datasets#what-makes-a-good-dataset) que escrevemos sobre o que torna um conjunto de dados bom.

Para problemas com atalhos de teclado durante a gravação, consulte a seção de perguntas frequentes no final desta página.
<div className="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/wc-qh7UFkuQ?si=-eDB73KgUksyJXa-" title="YouTube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</section>

## Visualizar conjunto de dados

<section id="visualize-dataset" className="section-card">
  <div className="section-title">
    <span>Conjunto de dados</span>
    <h2>Visualizar conjunto de dados</h2>
    <p>Inspecione imagens, ações e episódios gravados antes do treinamento.</p>
  </div>

:::tip
Os códigos do SO100 e do SO101 são compatíveis. Usuários do SO100 podem utilizar diretamente os parâmetros e o código do SO101 para operá-lo.
:::

Se você enviou seu conjunto de dados para o hub com `--dataset.push_to_hub=true`, pode [visualizá-lo on-line](https://huggingface.co/spaces/lerobot/visualize_dataset) copiando e colando o ID do repositório obtido com:

<CodeBlock language="bash">
{`echo \${HF_USER}/record-test`}
</CodeBlock>

Se você enviou o conjunto de dados, também pode visualizá-lo localmente com:

<CodeBlock language="bash">
{`lerobot-dataset-viz \\
  --repo-id \${HF_USER}/record-test`}
</CodeBlock>

Se você gravou com `--dataset.push_to_hub=false`, também pode visualizá-lo localmente com:

<CodeBlock language="bash">
{`lerobot-dataset-viz \\
  --repo-id seeedstudio123/test`}
</CodeBlock>

**Aqui, `seeedstudio123/test` é o nome personalizado de `repo_id` definido durante a coleta de dados.**

<div className="image-frame">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/visualize_datasets.png" alt="LeRobot dataset viewer showing camera recordings and robot joint state and action plots" />
</div>

</section>

## Reproduzir conjunto de dados

<section id="replay-dataset" className="section-card">
  <div className="section-title">
    <span>Conjunto de dados</span>
    <h2>Reproduzir conjunto de dados</h2>
    <p>Reproduza um episódio gravado no braço real para verificar a consistência das ações.</p>
  </div>

  :::tip
Os códigos do SO100 e do SO101 são compatíveis. Usuários do SO100 podem utilizar diretamente os parâmetros e o código do SO101 para operá-lo.
:::

Um recurso útil é a função `replay`, que permite reproduzir qualquer episódio que você tenha gravado ou episódios de qualquer conjunto de dados disponível. Essa função ajuda a testar a repetibilidade das ações do robô e a avaliar a possibilidade de transferi-las entre robôs do mesmo modelo.

Você pode reproduzir o primeiro episódio no seu robô usando o comando abaixo ou o exemplo da API:

<CodeBlock language="bash">
{`lerobot-replay \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 \\
    --robot.id=my_awesome_follower_arm \\
    --dataset.repo_id=seeedstudio123/test \\
    --dataset.root=~/.cache/huggingface/lerobot/seeedstudio123/test \\
    --dataset.episode=0`}
</CodeBlock>

Seu robô deve reproduzir movimentos semelhantes aos que você gravou.

Nesse comando, `dataset.root` especifica o caminho físico para o conjunto de dados, e dataset.`repo_id` é o nome personalizado definido durante a coleta de dados.

</section>

## Treinar e avaliar

<section id="training" className="section-card">
  <div className="section-title">
    <span>Etapa 7</span>
    <h2>Treinar e avaliar</h2>
    <p>Treine e avalie políticas como ACT, SmolVLA, Pi0, Pi0.5, GR00T, PEFT e inferência assíncrona.</p>
  </div>

  <details className="rebot-demo-details">

<summary>[ACT](https://huggingface.co/docs/lerobot/act) </summary>

Consulte [ACT](https://huggingface.co/docs/lerobot/act)

Para treinar uma política que controle seu robô, use o script [lerobot-train](https://github.com/huggingface/lerobot/blob/main/src/lerobot/scripts/train.py).

**Treinar**

<CodeBlock language="bash">
{`lerobot-train \\
  --dataset.repo_id=\${HF_USER}/record-test \\
  --policy.type=act \\
  --policy.repo_id=\${HF_USER}/act_so101_test \\
  --output_dir=outputs/train/act_so101_test \\
  --job_name=act_so101_test \\
  --policy.device=cuda \\
  --trackio.enable=false \\
  --steps=300000`}
</CodeBlock>


**Se quiser treinar com um conjunto de dados local, certifique-se de que o `repo_id` corresponda ao usado durante a coleta de dados e adicione `--policy.push_to_hub=False`.**

<CodeBlock language="bash">
{`lerobot-train \\
  --dataset.repo_id=seeedstudio123/test \\
  --policy.type=act \\
  --output_dir=outputs/train/act_so101_test \\
  --job_name=act_so101_test \\
  --policy.device=cuda \\
  --trackio.enable=false \\
  --policy.push_to_hub=false \\
  --steps=300000`}
</CodeBlock>

:::tip

Se você estiver usando uma GPU da série RTX 50, deverá acrescentar --dataset.video_backend=pyav ao comando de treinamento. Isso contorna a ausência de APIs na versão de prévia do torchvision. O comando de treinamento completo deve ser assim:

<CodeBlock language="bash">
{`lerobot-train \\
  --dataset.repo_id=seeedstudio123/test \\
  --dataset.video_backend=pyav \\
  --policy.type=act \\
  --output_dir=outputs/train/act_so101_test \\
  --policy.device=cuda \\
  --trackio.enable=false \\
  --policy.push_to_hub=false \\
  --steps=300000`}
</CodeBlock>

:::

Vamos explicar:

<div className="wiki-responsive-table" role="group" aria-label="Item, Description" tabIndex={0}>

| Item | Descrição |
| --- | --- |
| Especificação do conjunto de dados | Fornecemos o conjunto de dados por meio do parâmetro `--dataset.repo_id=\${HF_USER}/record-test`. |
| Etapas de treinamento | Alteramos o número de etapas de treinamento usando `--steps=300000`. O algoritmo usa 800000 etapas por padrão, e você pode ajustar esse número com base na dificuldade da tarefa e na observação da perda durante o treinamento. |
| Tipo de política | Especificamos a política com `policy.type=act`. Da mesma forma, você pode alternar entre políticas como [`act`, `diffusion`, `pi0`, `pi0fast`, `pi0fast`, `sac`, `smolvla`], o que carregará a configuração de `configuration_act.py`. É importante destacar que essa política se adaptará automaticamente aos estados e às ações dos motores do robô, bem como ao número de câmeras (por exemplo, `laptop` e `phone`), pois essas informações já estão armazenadas no conjunto de dados. |
| Seleção de dispositivo | Usamos `policy.device=cuda` porque estamos treinando em uma GPU Nvidia, mas você pode usar `policy.device=mps` para treinar em Apple Silicon. |
| Ferramenta de visualização | Use `--trackio.enable=true` para registrar métricas de treinamento. |

</div>

**Avaliar**

:::tip
Os códigos do SO100 e do SO101 são compatíveis. Usuários do SO100 podem utilizar diretamente os parâmetros e o código do SO101 para operá-lo.
:::

Use `lerobot-rollout --strategy.type=episodic` com um checkpoint de política treinada. Mantenha o ID do robô, a configuração das câmeras e a descrição da tarefa usados na coleta de dados.

<CodeBlock language="bash">
{`lerobot-rollout \\
  --strategy.type=episodic \\
  --robot.type=so100_follower \\
  --robot.port=/dev/ttyACM0 \\
  --robot.cameras="{ up: {type: opencv, index_or_path: /dev/video10, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: intelrealsense, serial_number_or_name: 233522074606, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \\
  --robot.id=my_awesome_follower_arm \\
  --display_data=false \\
  --dataset.no_stamp=true \\
  --dataset.repo_id=\${HF_USER}/rollout_so100 \\
  --dataset.single_task="Put lego brick into the transparent box" \\
  --policy.path=\${HF_USER}/my_policy`}
</CodeBlock>

por exemplo:

<CodeBlock language="bash">
{`lerobot-rollout \\
  --strategy.type=episodic \\
  --robot.type=so101_follower \\
  --robot.port=/dev/ttyACM0 \\
  --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"},   side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \\
  --robot.id=my_awesome_follower_arm \\
  --display_data=false \\
  --dataset.no_stamp=true \\
  --dataset.repo_id=seeed/rollout_so101_act \\
  --dataset.num_episodes=10 \\
  --dataset.push_to_hub=false \\
  --dataset.single_task="Grab the black cube" \\
  --policy.path=outputs/train/act_so101_test/checkpoints/last/pretrained_model`}
</CodeBlock>

1. O parâmetro `--policy.path` indica o caminho para o arquivo de pesos resultante do treinamento da sua política (por exemplo, `outputs/train/act_so101_test/checkpoints/last/pretrained_model`). Se você enviar o arquivo de pesos resultante do treinamento do modelo para o Hub, também poderá usar o repositório do modelo (por exemplo, `\${HF_USER}/act_so100_test`).

2. Use um nome de conjunto de dados que comece com `rollout_` em `--dataset.repo_id`, por exemplo, `seeed/rollout_so101_act`.

3. Se receber `File exists`, escolha um novo nome de conjunto de dados com `rollout_` ou omita `--dataset.no_stamp=true` para acrescentar um carimbo de data e hora.

4. Ao encontrar `mean is infinity. You should either initialize with stats as an argument or use a pretrained model`, observe que palavras-chave como frontal e lateral no parâmetro `--robot.cameras` devem ser exatamente iguais às usadas na coleta do conjunto de dados.

<div className="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/wc-qh7UFkuQ?si=Y2SXU9T0DSmtz4ll" title="YouTube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</details>

<details className="rebot-demo-details">
<summary> SmolVLA </summary>

[SmolVLA](https://huggingface.co/docs/lerobot/smolvla) é o modelo fundamental leve da Hugging Face para robótica. Projetado para facilitar o ajuste fino em conjuntos de dados do LeRobot, ele ajuda a acelerar seu desenvolvimento!

**Configure seu ambiente**

Instale as dependências do SmolVLA executando:

<CodeBlock language="bash">
{`conda activate lerobot
python -m pip install -e "$HOME/lerobot[feetech,core_scripts,training,smolvla]"`}
</CodeBlock>

**Faça o ajuste fino do SmolVLA com seus dados**

Use o [smolvla_base](https://hf.co/lerobot/smolvla_base), nosso modelo pré-treinado de 450 milhões de parâmetros, e faça o ajuste fino com seus dados. Treinar o modelo por 20 mil etapas levará aproximadamente 4 horas em uma única GPU A100. Ajuste o número de etapas de acordo com o desempenho e seu caso de uso.

Se você não tiver uma GPU, poderá treinar usando nosso notebook no [Google Colab](https://colab.research.google.com/github/huggingface/notebooks/blob/main/lerobot/training-smolvla.ipynb).

Use o conjunto de dados que você gravou anteriormente. Mapeie suas câmeras `front` e `side` para as entradas esperadas pelo `smolvla_base` e use o mesmo mapeamento na inferência.

<CodeBlock language="bash">
{`lerobot-train \\
  --policy.path=lerobot/smolvla_base \\
  --dataset.repo_id=\${HF_USER}/record-test \\
  --policy.repo_id=\${HF_USER}/so101_smolvla \\
  --rename_map='{"observation.images.front": "observation.images.camera1", "observation.images.side": "observation.images.camera2"}' \\
  --batch_size=64 \\
  --steps=20000 \\
  --output_dir=outputs/train/my_smolvla \\
  --job_name=my_smolvla_training \\
  --policy.device=cuda \\
  --trackio.enable=true`}
</CodeBlock>

:::tip
Você pode começar com um tamanho de lote pequeno e aumentá-lo gradualmente, se a GPU permitir, desde que os tempos de carregamento permaneçam curtos.
:::

O ajuste fino é uma arte. Para obter uma visão geral completa das opções de ajuste fino, execute

<CodeBlock language="bash">
{`lerobot-train --help`}
</CodeBlock>

**Avalie o modelo ajustado e execute-o em tempo real**

Assim como ao gravar um episódio, é recomendável que você esteja conectado ao HuggingFace Hub. Você pode seguir as etapas correspondentes: [Gravar um conjunto de dados](https://huggingface.co/docs/lerobot/il_robots). Depois de se conectar, você pode executar a inferência em sua configuração com:

<CodeBlock language="bash">
{`lerobot-rollout \\
  --strategy.type=episodic \\
  --policy.path=\${HF_USER}/so101_smolvla \\
  --robot.type=so101_follower \\
  --robot.port=/dev/ttyACM0 \\
  --robot.id=my_awesome_follower_arm \\
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \\
  --rename_map='{"observation.images.front": "observation.images.camera1", "observation.images.side": "observation.images.camera2"}' \\
  --display_data=true \\
  --dataset.single_task="Grab the black cube" \\
  --dataset.repo_id=\${HF_USER}/rollout_so101_smolvla \\
  --dataset.num_episodes=10 \\
  --dataset.episode_time_s=60`}
</CodeBlock>


Dependendo da sua configuração de avaliação, você pode definir a duração e o número de episódios a serem gravados para sua suíte de avaliação.

</details>

<details className="rebot-demo-details">
<summary> LIBERO </summary>

[LIBERO](https://huggingface.co/docs/lerobot/libero) é um benchmark projetado para estudar o aprendizado contínuo de robôs. A ideia é que os robôs não sejam apenas pré-treinados uma vez em uma fábrica: eles precisarão continuar aprendendo e se adaptando com seus usuários humanos ao longo do tempo. Essa adaptação contínua é chamada de aprendizado contínuo na tomada de decisões (LLDM) e é uma etapa fundamental para criar robôs que se tornem assistentes verdadeiramente personalizados.

- 📄 [Artigo do LIBERO](https://arxiv.org/abs/2306.03310)
- 💻 [Repositório original do LIBERO](https://github.com/Lifelong-Robot-Learning/LIBERO)

**Avaliação com LIBERO**

No **LeRobot**, adaptamos o LIBERO para nosso framework e o usamos principalmente para **avaliar** o [SmolVLA](https://huggingface.co/docs/lerobot/en/smolvla), nosso modelo leve de visão, linguagem e ação.

O LIBERO agora faz parte da nossa **simulação com suporte a múltiplas avaliações**, o que significa que você pode testar suas políticas em uma **única suíte de tarefas** ou em **várias suítes ao mesmo tempo** com apenas uma opção.

Para instalar o LIBERO, depois de seguir as instruções oficiais do LeRobot, basta executar: `pip install -e ".[libero]"`

***Avaliação em uma única suíte***

Avalie uma política em uma suíte do LIBERO:

<CodeBlock language="bash">
{`lerobot-eval \\
  --policy.path="your-policy-id" \\
  --env.type=libero \\
  --env.task=libero_object \\
  --eval.batch_size=2 \\
  --eval.n_episodes=3`}
</CodeBlock>

<div className="wiki-responsive-table" role="group" aria-label="Option or field, Description" tabIndex={0}>

| Opção ou campo | Descrição |
| --- | --- |
| `--env.task` | seleciona a suíte (`libero_object`, `libero_spatial` etc.). |
| `--eval.batch_size` | controla quantos ambientes são executados em paralelo. |
| `--eval.n_episodes` | define quantos episódios serão executados no total. |

</div>

***Avaliação em múltiplas suítes***

Teste uma política em várias suítes ao mesmo tempo:

<CodeBlock language="bash">
{`lerobot-eval \\
  --policy.path="your-policy-id" \\
  --env.type=libero \\
  --env.task=libero_object,libero_spatial \\
  --eval.batch_size=1 \\
  --eval.n_episodes=2`}
</CodeBlock>

- Passe uma lista separada por vírgulas para `--env.task` para avaliar em múltiplas suítes.

**Exemplo de comando de treinamento**

<CodeBlock language="bash">
{`lerobot-train \\
  --policy.type=smolvla \\
  --policy.repo_id=\${HF_USER}/libero-test \\
  --dataset.repo_id=HuggingFaceVLA/libero \\
  --env.type=libero \\
  --env.task=libero_10 \\
  --output_dir=./outputs/ \\
  --steps=100000 \\
  --batch_size=4 \\
  --eval.batch_size=1 \\
  --eval.n_episodes=1 \\
  --eval_freq=1000 \\`}
</CodeBlock>

-----

**Observação sobre renderização**

O LeRobot usa o MuJoCo para simulação. Você precisa definir o mecanismo de renderização antes do treinamento ou da avaliação:

- `export MUJOCO_GL=egl` → para servidores sem interface gráfica (por exemplo, HPC, nuvem)

</details>

<details className="rebot-demo-details">
<summary>[Pi0](https://huggingface.co/docs/lerobot/pi0) </summary>

Consulte [Pi0](https://huggingface.co/docs/lerobot/pi0)

<CodeBlock language="bash">
{`conda activate lerobot
python -m pip install -e "$HOME/lerobot[feetech,core_scripts,training,pi]"`}
</CodeBlock>

**Treinar**

<CodeBlock language="bash">
{`lerobot-train \\
    --dataset.repo_id=your_dataset \\
    --policy.type=pi0 \\
    --output_dir=./outputs/pi0_training \\
    --job_name=pi0_training \\
    --policy.pretrained_path=lerobot/pi0_base \\
    --policy.repo_id=your_repo_id \\
    --policy.compile_model=true \\
    --policy.gradient_checkpointing=true \\
    --policy.dtype=bfloat16 \\
    --policy.freeze_vision_encoder=false \\
    --policy.train_expert_only=false \\
    --steps=3000 \\
    --policy.device=cuda \\
    --batch_size=32`}
</CodeBlock>

**Avaliar**

<CodeBlock language="bash">
{`lerobot-rollout \\
  --strategy.type=episodic \\
  --robot.type=so101_follower \\
  --robot.port=/dev/ttyACM0 \\
  --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"},   side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30,fourcc: "MJPG"}}" \\
  --robot.id=my_awesome_follower_arm \\
  --display_data=false \\
  --dataset.no_stamp=true \\
  --dataset.repo_id=seeed/rollout_so101_pi0 \\
  --dataset.single_task="Put lego brick into the transparent box" \\
  --policy.path=outputs/pi0_training/checkpoints/last/pretrained_model`}
</CodeBlock>

</details>

<details className="rebot-demo-details">
<summary>[Pi0.5](https://huggingface.co/docs/lerobot/pi05) </summary>

Consulte [Pi0.5](https://huggingface.co/docs/lerobot/pi05)

<CodeBlock language="bash">
{`conda activate lerobot
python -m pip install -e "$HOME/lerobot[feetech,core_scripts,training,pi]"`}
</CodeBlock>

**Treinamento**

<CodeBlock language="bash">
{`lerobot-train \\
    --dataset.repo_id=your_dataset \\
    --policy.type=pi05 \\
    --output_dir=./outputs/pi05_training \\
    --job_name=pi05_training \\
    --policy.repo_id=your_repo_id \\
    --policy.pretrained_path=lerobot/pi05_base \\
    --policy.compile_model=true \\
    --policy.gradient_checkpointing=true \\
    --trackio.enable=true \\
    --policy.dtype=bfloat16 \\
    --policy.freeze_vision_encoder=false \\
    --policy.train_expert_only=false \\
    --steps=3000 \\
    --policy.device=cuda \\
    --batch_size=32`}
</CodeBlock>

**Avaliação**

<CodeBlock language="bash">
{`lerobot-rollout \\
  --strategy.type=episodic \\
  --robot.type=so101_follower \\
  --robot.port=/dev/ttyACM0 \\
  --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"},   side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30,fourcc: "MJPG"}}" \\
  --robot.id=my_awesome_follower_arm \\
  --display_data=false \\
  --dataset.no_stamp=true \\
  --dataset.repo_id=seeed/rollout_so101_pi05 \\
  --dataset.single_task="Put lego brick into the transparent box" \\
  --policy.path=outputs/pi05_training/checkpoints/last/pretrained_model`}
</CodeBlock>

</details>

<details className="rebot-demo-details">
<summary>[GR00T N1.5](https://huggingface.co/docs/lerobot/groot) </summary>

Consulte a documentação oficial: [GR00T N1.5](https://huggingface.co/docs/lerobot/groot).

O GR00T N1.5 é um modelo de base aberto da NVIDIA para raciocínio robótico e aprendizado de habilidades mais gerais. É um modelo **compatível com diferentes configurações físicas**: ele pode receber entradas multimodais, como **linguagem** e **imagens**, e executar tarefas de manipulação em diferentes ambientes.

No LeRobot, o essencial é definir o tipo de política como `--policy.type=groot`. Observe que o GR00T N1.5 tem requisitos de ambiente mais exigentes (depende do FlashAttention e requer uma GPU CUDA). Recomenda-se primeiro fazer o ACT / Pi0 funcionar de ponta a ponta e depois experimentar o GR00T.

**Instalação (importante)**

De acordo com a documentação oficial atual, o GR00T N1.5 requer `flash-attn` e só pode ser usado em hardware compatível com CUDA.

Ordem recomendada:

1. Primeiro, prepare seu ambiente básico (Python, CUDA, drivers etc.). **Não** instale o `lerobot` ainda.
2. Instale o PyTorch para sua versão do CUDA (versões diferentes do CUDA podem exigir um `--index-url` diferente; siga a página de instalação do PyTorch).

<CodeBlock language="bash">
{`if ! conda run -n lerobot-groot-n15 python --version >/dev/null 2>&1; then
  conda create -y -n lerobot-groot-n15 python=3.12
fi
conda activate lerobot-groot-n15
pip install torch==2.7.1 torchvision==0.22.1`}
</CodeBlock>

:::tip

Se você estiver usando uma GPU da série RTX 50, os seguintes requisitos deverão ser atendidos: Python=3.10, CUDA=12.8, Torch=2.7.1

O comando de download é o seguinte:
<CodeBlock language="bash">
{`if ! conda run -n lerobot-groot-n15 python --version >/dev/null 2>&1; then
  conda create -y -n lerobot-groot-n15 python=3.12
fi
conda activate lerobot-groot-n15
pip install torch==2.7.1 torchvision==0.22.1 torchaudio==2.7.1 --index-url https://download.pytorch.org/whl/cu128`}
</CodeBlock>
:::

3. Instale as dependências de compilação do `flash-attn` e, em seguida, instale o próprio `flash-attn`.

<CodeBlock language="bash">
{`pip install ninja "packaging>=24.2,<26.0"
pip install "flash-attn>=2.5.9,<3.0.0" --no-build-isolation
python -c "import flash_attn; print(f'Flash Attention {flash_attn.__version__} imported successfully')"`}
</CodeBlock>

:::tip

Se você estiver usando uma GPU da série RTX 50, o seguinte requisito deverá ser atendido: flash_attn=2.8.0

O comando de download é o seguinte:
<CodeBlock language="bash">
{`pip install flash_attn==2.8.0.post2 torch==2.7.1 --no-build-isolation`}
</CodeBlock>
:::

4. Instale o LeRobot com as dependências opcionais `groot` (`lerobot[groot]`).

<CodeBlock language="bash">
{`conda activate lerobot-groot-n15
python -m pip install "lerobot[groot,feetech]==0.5.1"`}
</CodeBlock>

:::tip
Se a instalação do `flash-attn` falhar, geralmente isso ocorre devido a (1) incompatibilidade entre PyTorch e CUDA, (2) dependências de compilação ausentes ou (3) um ambiente muito recente ou muito antigo. Primeiro, confira a documentação oficial do GR00T e as instruções de instalação do PyTorch.
:::

**Treinamento (ajuste fino)**

A documentação oficial fornece um exemplo com várias GPUs usando `accelerate launch --multi_gpu ...`. Se você tiver apenas uma GPU, ainda poderá começar fazendo uma execução com um único processo funcionar primeiro (o suporte e os argumentos exatos dependem da documentação oficial).

<CodeBlock language="bash">
{`conda activate lerobot-groot-n15
accelerate launch \\
  --multi_gpu \\
  --num_processes=$NUM_GPUS \\
  $(which lerobot-train) \\
  --output_dir=$OUTPUT_DIR \\
  --save_checkpoint=true \\
  --batch_size=$BATCH_SIZE \\
  --steps=$NUM_STEPS \\
  --save_freq=$SAVE_FREQ \\
  --log_freq=$LOG_FREQ \\
  --policy.push_to_hub=true \\
  --policy.type=groot \\
  --policy.repo_id=$REPO_ID \\
  --policy.tune_diffusion_model=false \\
  --dataset.repo_id=$DATASET_ID \\
  --wandb.enable=true \\
  --wandb.disable_artifact=true \\
  --job_name=$JOB_NAME`}
</CodeBlock>

**Validação no robô (avaliação)**

Após o treinamento, você pode avaliar e gravar reproduções com `lerobot-record`, como em outras políticas. A documentação oficial inclui um exemplo com dois braços; usuários do SO101 com um único braço não precisam de argumentos como `left_arm_port/right_arm_port`.

<CodeBlock language="bash">
{`conda activate lerobot-groot-n15
lerobot-record \\
  --robot.type=bi_so_follower \\
  --robot.left_arm_config.port=/dev/ttyACM1 \\
  --robot.right_arm_config.port=/dev/ttyACM0 \\
  --robot.id=bimanual_follower \\
  --robot.cameras='{ right: {"type": "opencv", "index_or_path": 0, "width": 640, "height": 480, "fps": 30}, left: {"type": "opencv", "index_or_path": 2, "width": 640, "height": 480, "fps": 30}, top: {"type": "opencv", "index_or_path": 4, "width": 640, "height": 480, "fps": 30} }' \\
  --display_data=true \\
  --dataset.repo_id=\${HF_USER}/eval_groot_bimanual \\
  --dataset.num_episodes=10 \\
  --dataset.single_task="Grab and handover the red cube to the other arm" \\
  --policy.path=\${HF_USER}/groot-bimanual \\
  --dataset.episode_time_s=30 \\
  --dataset.reset_time_s=10`}
</CodeBlock>

Licença: Apache 2.0 (a mesma do repositório original do GR00T).

</details>

<details className="rebot-demo-details">
<summary>(Opcional) Ajuste fino eficiente em parâmetros (PEFT)</summary>

PEFT (ajuste fino eficiente em parâmetros) é uma família de métodos e ferramentas que ajudam um grande modelo pré-treinado a se adaptar a novas tarefas **sem atualizar todos os parâmetros**. Para políticas pré-treinadas do LeRobot (por exemplo, SmolVLA, Pi0), muitas vezes é possível treinar apenas um pequeno conjunto de parâmetros de “adaptador” (por exemplo, LoRA) para reduzir o uso de VRAM e o custo de treinamento, mantendo um desempenho próximo ao do ajuste fino completo.

**Instalação**

Após instalar o LeRobot com as dependências opcionais `peft`, você poderá usar argumentos relacionados ao PEFT no treinamento.

<CodeBlock language="bash">
{`conda activate lerobot
python -m pip install -e "$HOME/lerobot[feetech,core_scripts,training,peft]"`}
</CodeBlock>

<CodeBlock language="bash">
{`conda activate lerobot
python -m pip install "lerobot[feetech,core_scripts,training,peft] @ git+https://github.com/Seeed-Projects/lerobot.git@d490e472a5d1a207cfe0255caaaf74b6d66e4656"`}
</CodeBlock>

Mais conceitos e métodos: [🤗 Documentação do PEFT](https://huggingface.co/docs/peft/index).

**Exemplo: ajuste fino do SmolVLA com LoRA (subtarefa `libero_spatial` do LIBERO)**

Este exemplo faz o ajuste fino de `lerobot/smolvla_base` com LoRA no conjunto de dados `HuggingFaceVLA/libero`. Os nomes dos argumentos dependem da versão do LeRobot; recomenda-se também consultar `lerobot-train --help`.

<CodeBlock language="bash">
{`lerobot-train \\
  --policy.path=lerobot/smolvla_base \\
  --policy.repo_id=\${HF_USER}/my_libero_smolvla_peft \\
  --dataset.repo_id=HuggingFaceVLA/libero \\
  --env.type=libero \\
  --env.task=libero_spatial \\
  --output_dir=outputs/train/my_libero_smolvla_peft \\
  --job_name=my_libero_smolvla_peft \\
  --policy.device=cuda \\
  --steps=10000 \\
  --batch_size=32 \\
  --optimizer.lr=1e-3 \\
  --peft.method_type=LORA \\
  --peft.r=64`}
</CodeBlock>

**Principais argumentos do PEFT**

<div className="wiki-responsive-table" role="group" aria-label="Option or field, Description" tabIndex={0}>

| Opção ou campo | Descrição |
| --- | --- |
| `--peft.method_type` | Seleciona o método PEFT. LoRA (adaptador de baixo posto) é uma das opções mais comuns. |
| `--peft.r` | Posto do LoRA. Um posto maior geralmente aumenta a capacidade, mas também aumenta o número de parâmetros e o uso de VRAM. |

</div>

**Escolher em quais camadas ou módulos inserir o LoRA (opcional)**

Por padrão, o PEFT geralmente insere o LoRA nas camadas de projeção mais importantes (por exemplo, `q_proj` e `v_proj` de atenção) e também pode abranger projeções de estado e ação. Se quiser personalizar, use `--peft.target_modules`.

Padrões comuns:

1) Forneça uma lista de sufixos de nomes de módulos (exemplo):

<CodeBlock language="bash">
{`--peft.target_modules="['q_proj', 'v_proj']"`}
</CodeBlock>

2) Forneça uma expressão regular (exemplo; ajuste aos nomes reais dos módulos no modelo):

<CodeBlock language="bash">
{`--peft.target_modules='(model\\\\.vlm_with_expert\\\\.lm_expert\\\\..*\\\\.(down|gate|up)_proj|.*\\\\.(state_proj|action_in_proj|action_out_proj|action_time_mlp_in|action_time_mlp_out))'`}
</CodeBlock>

**Treinar alguns módulos completamente (opcional)**

Se quiser que alguns módulos sejam treinados completamente (em vez de apenas inserir o LoRA), use `--peft.full_training_modules`. Por exemplo, para treinar completamente apenas `state_proj`:

<CodeBlock language="bash">
{`--peft.full_training_modules="['state_proj']"`}
</CodeBlock>

**Sugestão de taxa de aprendizado (regra geral)**

As taxas de aprendizado do LoRA costumam ser cerca de 10 vezes maiores que as do ajuste fino completo. Por exemplo, se o ajuste fino completo costuma usar `1e-4`, o LoRA pode começar com `1e-3`. Se você usar um escalonador de taxa de aprendizado, a taxa final costuma ficar em torno de `1e-4` como referência.

</details>

<details className="rebot-demo-details">
<summary>(Opcional) Treinamento com várias GPUs usando Accelerate</summary>

**Etapas de treinamento**

Método 1: Use opções da linha de comando.

1. Instale `accelerate` no seu ambiente `lerobot`.

<CodeBlock language="bash">
{`pip install accelerate`}
</CodeBlock>

2. Inicie o treinamento com várias GPUs usando `accelerate launch` e as opções `--multi_gpu` e `--num_processes`.

<CodeBlock language="bash">
{`accelerate launch \\
--num_processes=2 \\
$(which lerobot-train) \\
--dataset.repo_id=\${HF_USER}/my_dataset \\
--policy.type=act \\
--policy.repo_id=\${HF_USER}/my_trained_policy \\
--output_dir=outputs/train/act_multi_gpu \\
--job_name=act_multi_gpu \\
--trackio.enable=true`}
</CodeBlock>

Principais opções do `accelerate`:

- `--multi_gpu`: Ativa o treinamento com várias GPUs.
- `--num_processes`: Número de GPUs a usar (geralmente igual ao número de GPUs disponíveis na máquina).
- `--mixed_precision=fp16`: Usa precisão mista fp16 (se o hardware for compatível, você também pode usar bf16).

Observe: **bf16 requer suporte de hardware** e não está disponível em todas as GPUs.

<div className="wiki-responsive-table" role="group" aria-label="Precision, Hardware support" tabIndex={0}>

| Precisão | Suporte de hardware |
|--|--|
| fp16 | Compatível com quase todas as GPUs NVIDIA |
| bf16 | Compatível apenas com algumas GPUs mais recentes (Ampere e posteriores) |

</div>

Se sua GPU não for compatível com bf16, escolha fp16 na configuração do Accelerate ou especifique fp16 explicitamente.

Método 2: Use um arquivo de configuração do `accelerate` (opcional).

Se você treina com várias GPUs com frequência, pode salvar a configuração para evitar digitar as mesmas opções repetidamente.

O comando `accelerate config` salva a configuração do seu hardware (número de GPUs, precisão mista etc.) em um arquivo de configuração, para que você não precise inserir essas opções novamente ao executar `accelerate launch` mais tarde. Ele não altera a lógica de treinamento do LeRobot; apenas reduz a repetição de entradas na linha de comando.

Se você usa várias GPUs apenas ocasionalmente (ou se esta é sua primeira vez), não há problema em pular esta etapa.

Na configuração interativa, para o cenário comum de “uma máquina + várias GPUs”, as escolhas típicas são:

- Ambiente de computação: Esta máquina
- Número de máquinas: 1
- Número de processos: Número de GPUs que você deseja usar
- IDs das GPUs a usar: pressione Enter (usar todas as GPUs)
- Precisão mista: prefira fp16; escolha bf16 somente se souber que sua GPU é compatível

<CodeBlock language="bash">
{`accelerate config`}
</CodeBlock>

<CodeBlock language="bash">
{`accelerate launch --num_processes=2 $(which lerobot-train) \\
--dataset.repo_id=\${HF_USER}/my_dataset \\
--policy.type=act \\
--policy.repo_id=\${HF_USER}/my_trained_policy \\
--output_dir=outputs/train/act_multi_gpu \\
--job_name=act_multi_gpu \\
--trackio.enable=true`}
</CodeBlock>

**Como o uso de várias GPUs afeta os hiperparâmetros (e como ajustá-los)**

O LeRobot não ajusta automaticamente a taxa de aprendizado nem o número de etapas de treinamento com base no número de GPUs, para evitar alterações silenciosas no comportamento do treinamento. Isso difere de alguns outros frameworks de treinamento distribuído.

Se você quiser ajustar os hiperparâmetros para várias GPUs, uma abordagem comum é:

- **Etapas**: o tamanho efetivo do lote aumenta (batch_size × num_gpus), portanto, você pode reduzir o número de etapas aproximadamente na proporção de `1 / num_gpus` para manter um número total semelhante de amostras processadas.

<CodeBlock language="bash">
{`accelerate launch --num_processes=2 $(which lerobot-train) \\
--batch_size=8 \\
--steps=50000 \\
--dataset.repo_id=lerobot/pusht \\
--policy.type=act`}
</CodeBlock>

- **Taxa de aprendizado**: como cada etapa usa mais amostras, muitas vezes é possível aumentar a taxa de aprendizado linearmente com o número de GPUs:
  new_lr = single_gpu_lr × num_gpus

<CodeBlock language="bash">
{`accelerate launch --num_processes=2 $(which lerobot-train) \\
--optimizer.lr=2e-4 \\
--dataset.repo_id=lerobot/pusht \\
--policy.type=act`}
</CodeBlock>

Essas não são regras rígidas; são heurísticas comuns. Se tiver dúvidas, você também pode manter a taxa de aprendizado e o número de etapas inalterados, desde que o treinamento permaneça estável.

Para configurações avançadas e solução de problemas, consulte a documentação do Accelerate: [Accelerate](https://huggingface.co/docs/accelerate/index).

</details>

<details className="rebot-demo-details">

<summary>(Opcional) Inferência assíncrona</summary>

Quando a inferência assíncrona não está ativada, o fluxo de controle do LeRobot pode ser entendido como uma **inferência sequencial / síncrona convencional**: a política primeiro prevê um segmento de ações, depois executa esse segmento e só então aguarda a próxima previsão.

Para modelos maiores, isso pode fazer com que o robô pause de forma perceptível enquanto aguarda o próximo bloco de ações.

O objetivo da inferência assíncrona é permitir que o robô execute o bloco de ações atual enquanto calcula o próximo antecipadamente, reduzindo assim o tempo ocioso e melhorando a capacidade de resposta.

A inferência assíncrona é aplicável às políticas compatíveis com o LeRobot, incluindo **políticas de ação baseadas em blocos**, como **ACT, OpenVLA, Pi0 e SmolVLA**.

Como a inferência é desacoplada do controle real, a inferência assíncrona também ajuda a aproveitar máquinas com mais recursos computacionais para realizar a inferência para o robô.

Você pode ler mais sobre inferência assíncrona no [blog da Hugging Face](https://huggingface.co/blog/async-robot-inference)

Primeiro, vamos apresentar alguns conceitos básicos:

<div className="wiki-responsive-table" role="group" aria-label="Item, Description" tabIndex={0}>

| Item | Descrição |
| --- | --- |
| Cliente | conecta-se ao braço robótico e às câmeras, coleta dados de observação (como imagens e poses do robô), envia essas observações ao servidor, recebe os blocos de ações retornados pelo servidor e os executa em ordem. |
| Servidor | o dispositivo que fornece recursos computacionais. Ele recebe dados das câmeras e do braço robótico, realiza a inferência (ou seja, o cálculo) para produzir blocos de ações e os envia de volta ao cliente. Pode ser o mesmo dispositivo conectado ao braço robótico e às câmeras, outro computador na mesma rede local ou um servidor em nuvem alugado na Internet. |
| Bloco de ações | uma sequência de comandos de ação do braço robótico obtida por inferência da política no servidor. |

</div>

Três cenários de implantação para inferência assíncrona

1. Implantação em uma única máquina

O robô, as câmeras, o cliente e o servidor estão todos no mesmo dispositivo.

Este é o caso mais simples: o servidor pode escutar em 127.0.0.1, e o cliente também pode se conectar a 127.0.0.1:porta. O exemplo de comando na documentação oficial é para esse cenário.

2. Implantação em rede local

O robô e as câmeras estão conectados a um dispositivo leve, enquanto o servidor de políticas é executado em outra máquina com alto poder computacional na mesma rede local.

Nesse caso, o servidor deve escutar em um endereço acessível por outras máquinas, e o cliente também deve se conectar ao IP do servidor na rede local, em vez de 127.0.0.1.

3. Implantação entre redes / na nuvem

O servidor de políticas é executado em um host na nuvem acessível publicamente, e o cliente se conecta a ele pela Internet pública.

Essa abordagem pode usar a GPU mais potente do host na nuvem. Quando as condições de rede são boas, o tempo de ida e volta pela rede (latência de rede) pode ser relativamente pequeno em comparação com o tempo de inferência, mas isso depende do seu ambiente de rede.

Nota de segurança: o fluxo de inferência assíncrona do LeRobot apresenta um risco relacionado à desserialização com gRPC + pickle sem autenticação. Se houver informações ou serviços importantes no servidor, não é recomendável expor o serviço diretamente à Internet em uma implantação pública. Uma abordagem mais segura é usar VPN ou tunelamento SSH, ou pelo menos restringir os IPs de origem permitidos no grupo de segurança ao IP público do seu cliente.

**Primeiros passos para implantar a inferência assíncrona**

**Etapa 1: Configuração do ambiente**

Primeiro, use o pip para instalar as dependências adicionais necessárias para a inferência assíncrona. Tanto o cliente quanto o servidor precisam ter o lerobot instalado junto com as dependências extras:

<CodeBlock language="bash">
{`python -m venv "$HOME/.venvs/lerobot-async"
"$HOME/.venvs/lerobot-async/bin/python" -m pip install "lerobot[async,core_scripts,feetech,smolvla]==0.6.1"`}
</CodeBlock>

**Etapa 2: Configuração e verificações de rede**

1. **Problemas de proxy**

Se o terminal atual estiver configurado para usar um proxy e a conexão apresentar comportamento anormal, você poderá remover temporariamente as variáveis de ambiente do proxy:

<CodeBlock language="bash">
{`unset http_proxy https_proxy ftp_proxy all_proxy HTTP_PROXY HTTPS_PROXY FTP_PROXY ALL_PROXY`}
</CodeBlock>

Observação: o comando acima afeta apenas a sessão atual do terminal. Se você abrir outra janela de terminal, precisará executá-lo novamente.

2. **Abra a porta no firewall / grupo de segurança**

Implantação em uma única máquina: geralmente é possível pular esta etapa.

Implantação em rede local: é necessário abrir a porta de escuta no servidor.

Exemplo de abertura da porta de escuta em uma configuração de rede local (execute no servidor):

<CodeBlock language="bash">
{`sudo ufw allow 8080/tcp`}
</CodeBlock>

Implantação na nuvem: é necessário abrir essa porta no grupo de segurança do servidor em nuvem, e recomenda-se restringir os IPs de origem tanto quanto possível.

Se você estiver usando um servidor em nuvem:

Abra a porta 8080 no grupo de segurança do console de gerenciamento do servidor ou use outra porta que já esteja aberta. Cada plataforma de serviços em nuvem lida com isso de maneira diferente; consulte a documentação do seu provedor de nuvem.

3. **Confirme o endereço IP**

Esta etapa pode ser ignorada na implantação em uma única máquina (o endereço IP para uma única máquina é sempre 127.0.0.1).

Se esta for uma implantação em rede local:

Você precisa confirmar e anotar o endereço IP do servidor na rede local. Quando o cliente se conectar, deve ser informado o IP da máquina que executa policy_server na rede local, e não o IP do próprio cliente.

Linux / Jetson / Raspberry Pi:

<CodeBlock language="bash">
{`hostname -I`}
</CodeBlock>

Se vários endereços forem exibidos, geralmente escolha aquele correspondente à interface de rede local atual, por exemplo, 192.168.x.x.

Você também pode usar:

<CodeBlock language="bash">
{`ip addr`}
</CodeBlock>

para visualizar o campo inet na interface de rede conectada no momento.

Windows:

<CodeBlock language="shell">
{`ipconfig`}
</CodeBlock>

Encontre um campo como Endereço IPv4 . . . . . . . . . . . : 192.168.14.140; esse é o endereço IP da máquina na LAN.

macOS:

<CodeBlock language="bash">
{`ifconfig`}
</CodeBlock>

Encontre o campo inet correspondente à interface de rede conectada no momento; esse é o endereço IP na LAN.

Precisamos guardar o endereço IP do servidor na LAN. Usaremos `<LAN IP address>` para nos referir a ele.

Se esta for uma implantação em servidor na nuvem:

Procure o IP público no painel de controle do servidor. Ele geralmente é identificado por um dos seguintes nomes:

IPv4 público

IP externo

Endereço IP público

EIP

IP público

Precisamos guardar o endereço IP público. Usaremos `<server public IP>` para nos referir a ele.

4. **Teste de conexão**

Implantação em uma única máquina: esta etapa pode ser ignorada

Implantação em LAN / nuvem: recomenda-se testar no cliente se a porta do servidor está acessível. Veja exemplos de testes a seguir:

Exemplo em LAN: execute no cliente

<CodeBlock language="bash">
{`nc -vz "YOUR_SERVER_IP" 8080`}
</CodeBlock>

Exemplo na nuvem: execute no cliente

<CodeBlock language="bash">
{`nc -vz "YOUR_SERVER_IP" 8080`}
</CodeBlock>

**Etapa 3: Inicie o serviço**

**Cenário A: Implantação em uma única máquina**

Inicie o serviço local em um terminal:

<CodeBlock language="bash">
{`"$HOME/.venvs/lerobot-async/bin/python" -m lerobot.async_inference.policy_server \\
--host=127.0.0.1 \\
--port=8080`}
</CodeBlock>

Após a inicialização bem-sucedida, mantenha esse terminal aberto. Você precisará abrir um novo terminal para executar outros comandos.

**Cenário B: Implantação em LAN**

Execute no servidor:

<CodeBlock language="bash">
{`"$HOME/.venvs/lerobot-async/bin/python" -m lerobot.async_inference.policy_server \\
--host=0.0.0.0 \\
--port=8080`}
</CodeBlock>

Nesse caso, quando o cliente se conectar, `--server_address` deverá ser o endereço IP do servidor na LAN, como `<LAN IP address>:8080`.

**Cenário C: Implantação em servidor na nuvem**

Execute no servidor:

<CodeBlock language="bash">
{`"$HOME/.venvs/lerobot-async/bin/python" -m lerobot.async_inference.policy_server \\
--host=0.0.0.0 \\
--port=8080`}
</CodeBlock>

Nesse caso, quando o cliente se conectar, `--server_address` deverá ser o endereço IP público do servidor, como `<server public IP>:8080`.

**Etapa 4: Escolha os parâmetros de inferência**

Execute no cliente:

<CodeBlock language="bash">
{`"$HOME/.venvs/lerobot-async/bin/python" -m lerobot.async_inference.robot_client \\
--server_address="YOUR_SERVER_IP:8080" \\
--robot.type=so100_follower \\
--robot.port=/dev/tty.usbmodem585A0076841 \\
--robot.id=follower_so100 \\
--robot.cameras="{ laptop: {type: opencv, index_or_path: 0, width: 1920, height: 1080, fps: 30}, phone: {type: opencv, index_or_path: 0, width: 1920, height: 1080, fps: 30}}" \\
--task="dummy" \\
--policy_type=your_policy_type \\
--pretrained_name_or_path=user/model \\
--policy_device=cuda \\
--actions_per_chunk=50 \\
--chunk_size_threshold=0.5 \\
--aggregate_fn_name=weighted_average \\
--debug_visualize_queue_size=True`}
</CodeBlock>

Explicação dos parâmetros:

- `--server_address`

Especifica o endereço e a porta do servidor de política. `<ip address>` deve ser substituído por 127.0.0.1 (máquina local), `<LAN IP address>` (LAN) ou `<server public IP>` (servidor na nuvem).

- `--robot.type, --robot.port, --robot.id, --robot.cameras`

Parâmetros dos dispositivos de hardware. Eles devem ser consistentes com os parâmetros usados durante a coleta do conjunto de dados.

- `--task`

A descrição da tarefa. Políticas de visão e linguagem, como SmolVLA, podem determinar o objetivo da ação com base no texto da tarefa.

- `--policy_type`

Substitua pelo nome da política específica, por exemplo:

- smolvla

- act

- `--pretrained_name_or_path`

Esse valor deve ser substituído pelo caminho do modelo no servidor ou por um caminho de modelo no Hugging Face.

- `--policy_device`

Especifica o dispositivo de inferência usado no servidor.

Pode ser cuda, mps ou cpu.

- `--actions_per_chunk=50`

Especifica quantas ações são geradas em cada inferência.

Quanto maior esse valor:

Vantagem: o buffer de ações fica mais abastecido, reduzindo a chance de esgotamento
Desvantagem: o horizonte de previsão é maior, portanto o erro de controle pode se acumular de forma mais perceptível

- `--chunk_size_threshold=0.5`

Especifica quando solicitar o próximo bloco de ações ao servidor.

Esse é um limite, geralmente no intervalo de 0 a 1.

Pode ser entendido assim: quando a proporção restante da fila de ações atual fica abaixo desse limite, o cliente envia antecipadamente uma nova observação e solicita o próximo bloco de ações.

Definir esse valor como 0.5 significa:

quando cerca de metade do bloco de ações atual tiver sido consumida

o cliente começa a solicitar o próximo bloco de ações

Quanto maior esse valor, mais frequentemente as solicitações são enviadas e mais responsivo o sistema se torna, mas a carga no servidor também aumenta.

Quanto menor esse valor, mais o comportamento se aproxima da inferência síncrona.

- `--aggregate_fn_name=weighted_average`

Especifica o método de agregação para intervalos de ações sobrepostos.

Na inferência assíncrona, quando o bloco de ações anterior ainda não foi totalmente executado, o novo bloco de ações já pode ter chegado.

Nesse caso, os dois blocos se sobrepõem durante parte do intervalo de tempo, e uma função de agregação é necessária para combiná-los na ação final executada.

O significado de weighted_average é:

usar uma média ponderada para combinar a parte sobreposta.

Isso geralmente torna a transição entre ações mais suave e reduz mudanças bruscas.

- `--debug_visualize_queue_size=True`

Define se o tamanho da fila de ações será visualizado durante a execução.

Quando ativado, permite verificar mais diretamente se a fila se esgota com frequência, o que ajuda a ajustar actions_per_chunk e chunk_size_threshold.

**Etapa 5: Ajuste os parâmetros com base no comportamento do robô**

Na inferência assíncrona, há dois parâmetros adicionais que precisam ser ajustados e que não existem na inferência síncrona:

Parâmetro Valor inicial sugerido Descrição

actions_per_chunk 50 Quantidade de ações que a política gera de uma só vez. Valores típicos: 10–50.

chunk_size_threshold 0.5 Quando a proporção restante da fila de ações é ≤ chunk_size_threshold, o cliente envia uma nova solicitação de bloco de ações. O intervalo de valores é [0, 1].

Quando --debug_visualize_queue_size=True, a variação do tamanho da fila de ações será exibida em um gráfico durante a execução.

O equilíbrio necessário na inferência assíncrona é o seguinte: a velocidade com que o servidor gera blocos de ações deve ser maior ou igual à velocidade com que o cliente os consome. Caso contrário, a fila de ações ficará vazia e o robô voltará a apresentar movimentos entrecortados (isso pode ser observado quando a curva atinge o fundo na visualização da fila).

A velocidade com que o servidor gera blocos de ações é afetada por fatores como tamanho do modelo, tipo de dispositivo, VRAM / memória e capacidade de processamento da GPU.

A velocidade com que o cliente consome blocos de ações é afetada pelo fps de execução configurado.

Se a fila ficar vazia com frequência, aumente actions_per_chunk, aumente chunk_size_threshold ou reduza o fps.

Se a curva da fila oscilar com frequência, mas as ações restantes na fila forem sempre suficientes, você poderá reduzir chunk_size_threshold conforme necessário.

Em geral:

o intervalo empírico para actions_per_chunk é de 10–50

o intervalo empírico para chunk_size_threshold é de 0.5–0.7; durante o ajuste, recomenda-se começar em 0.5 e aumentá-lo gradualmente

</details>

Se você encontrar o seguinte erro:

<CodeBlock language="bash">
{`TypeError: stack(): argument 'tensors' (position 1) must be tuple of Tensors, not Column`}
</CodeBlock>

Tente executar o seguinte comando para resolvê-lo:

<CodeBlock language="bash">
{`python -m pip install "datasets>=4.8,<6"`}
</CodeBlock>

O treinamento deve levar várias horas. Você encontrará os pontos de verificação em `outputs/train/act_so100_test/checkpoints`.

Para retomar o treinamento a partir de um ponto de verificação, veja abaixo um exemplo de comando para retomar a partir do ponto de verificação `last` da política `act_so101_test`:

<CodeBlock language="bash">
{`lerobot-train \\
  --config_path=outputs/train/act_so101_test/checkpoints/last/pretrained_model/train_config.json \\
  --resume=true`}
</CodeBlock>

**Envie os pontos de verificação da política**

Após a conclusão do treinamento, envie o ponto de verificação mais recente com:

<CodeBlock language="bash">
{`hf upload \${HF_USER}/act_so101_test \\
  outputs/train/act_so101_test/checkpoints/last/pretrained_model`}
</CodeBlock>

Você também pode enviar pontos de verificação intermediários com:

<CodeBlock language="bash">
{`CKPT=010000
hf upload \${HF_USER}/act_so101_test\${CKPT} \\
  outputs/train/act_so101_test/checkpoints/\${CKPT}/pretrained_model`}
</CodeBlock>

</section>

<section className="section-card" aria-labelledby="community-showcase">

## Vitrine da comunidade Seeed SO-101 {#community-showcase}

<So101CommunityShowcase language="pt-br" />

</section>

## Perguntas frequentes

<section id="faq" className="section-card">
  <div className="section-title">
    <span>Perguntas frequentes</span>
    <h2>Perguntas frequentes</h2>
    <p>Solução de problemas centralizada para portas, IDs de servos, ffmpeg, câmeras, conjuntos de dados, avaliação e treinamento.</p>
  </div>

<details className="rebot-demo-details">
<summary>Qual repositório do LeRobot devo usar?</summary>

Use o repositório recomendado nesta wiki:

<CodeBlock language="bash">
{`git clone https://github.com/Seeed-Projects/lerobot.git ~/lerobot`}
</CodeBlock>

Esta versão foi verificada com o SO-ARM10x. O repositório original do LeRobot muda rapidamente, portanto os argumentos dos comandos, os formatos dos conjuntos de dados e as dependências podem ser diferentes dos apresentados neste tutorial.

</details>

<details className="rebot-demo-details">
<summary>`Motor 'gripper' was not found` durante a configuração do ID do servo</summary>

Se você vir o seguinte erro:

<CodeBlock language="text">
{`Motor 'gripper' was not found, Make sure it is connected`}
</CodeBlock>

verifique se o cabo de comunicação está conectado corretamente e se o barramento dos servos está alimentado com a tensão correta.

</details>

<details className="rebot-demo-details">
<summary>`Could not connect on port "/dev/ttyACM0"`</summary>

Se `/dev/ttyACM0` existir, mas o LeRobot não conseguir se conectar a ela, geralmente faltam permissões para a porta serial. Execute:

<CodeBlock language="bash">
{`sudo chmod 666 /dev/ttyACM*`}
</CodeBlock>

Verifique também se os braços líder e seguidor estão mapeados para as portas esperadas.

</details>

<details className="rebot-demo-details">
<summary>`No valid stream found in input file`</summary>

Se você vir:

<CodeBlock language="text">
{`No valid stream found in input file. Is -1 of the desired media type?`}
</CodeBlock>

instale o ffmpeg 7.1.1:

<CodeBlock language="bash">
{`conda install ffmpeg=7.1.1 -c conda-forge`}
</CodeBlock>

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/lekiwi/No valid stream.png" alt="No valid stream error" />
</div>

</details>

<details className="rebot-demo-details">
<summary>Falha na leitura sincronizada de `Present_Position`</summary>

Se você vir:

<CodeBlock language="text">
{`ConnectionError: Failed to sync read 'Present_Position' on ids=[1,2,3,4,5,6] after 1 tries. [TxRxResult] There is no status packet!`}
</CodeBlock>

verifique se o braço correspondente está ligado e se os cabos de dados dos servos do barramento estão soltos ou desconectados. Se o LED de um servo estiver apagado, o cabo anterior a esse servo pode estar solto.

</details>

<details className="rebot-demo-details">
<summary>`Magnitude 30841 exceeds 2047` durante a calibração</summary>

Se você vir:

<CodeBlock language="text">
{`Magnitude 30841 exceeds 2047 (max for sign_bit_index=11)`}
</CodeBlock>

desligue e reinicie o braço e, em seguida, calibre-o novamente. Se o problema persistir, use a ferramenta de calibração rápida Seeed Studio SoARM para calibrar a posição central e verificar os IDs dos servos. Depois, refaça a calibração completa do braço.

</details>

<details className="rebot-demo-details">
<summary>Como faço para recalibrar após um reparo ou a substituição de peças?</summary>

Exclua os arquivos de calibração antigos e calibre novamente:

<CodeBlock language="bash">
{`rm -rf ~/.cache/huggingface/lerobot/calibration/robots
rm -rf ~/.cache/huggingface/lerobot/calibration/teleoperators`}
</CodeBlock>

As informações de calibração são armazenadas como arquivos JSON nesses diretórios. Se o hardware for alterado, mas os arquivos de calibração antigos permanecerem, o LeRobot poderá reutilizar valores de compensação desatualizados.

</details>

<details className="rebot-demo-details">
<summary>Os atalhos de teclado não funcionam durante a gravação</summary>

Se as teclas de seta para a direita, seta para a esquerda ou ESC não responderem durante a gravação do conjunto de dados, verifique primeiro se a variável de ambiente `$DISPLAY` está definida. Você também pode tentar instalar uma versão anterior do `pynput`:

<CodeBlock language="bash">
{`pip install pynput==1.6.8`}
</CodeBlock>

</details>

<details className="rebot-demo-details">
<summary>Como devo lidar com episódios malsucedidos durante a gravação?</summary>

Se o objeto cair, a garra não conseguir pegá-lo ou a qualidade do episódio for ruim, retorne o braço a uma posição de repouso segura e pressione a tecla de seta para a esquerda para descartar e gravar novamente o episódio. Se a tarefa terminar antes do previsto e o robô tiver retornado à posição de repouso, pressione a tecla de seta para a direita para passar ao próximo episódio sem esperar todo o tempo restante.

</details>

<details className="rebot-demo-details">
<summary>Ao que devo prestar atenção durante a coleta do conjunto de dados?</summary>

Mantenha estáveis a posição e o ângulo da câmera e a iluminação ambiente. Evite fundos instáveis ou pedestres no campo de visão da câmera, pois grandes diferenças entre o ambiente de gravação e o de implantação podem causar falhas na política.

Defina `--dataset.num_episodes` com um valor suficientemente alto antes de começar. Não interrompa a gravação manualmente antes do fim, a menos que seja necessário, pois estatísticas do conjunto de dados, como média e variância, são calculadas após o término da coleta e são necessárias para o treinamento.

</details>

<details className="rebot-demo-details">
<summary>Como faço para excluir ou modificar conjuntos de dados gravados?</summary>

Para excluir ou editar conjuntos de dados gravados, consulte o tutorial da ferramenta de conjuntos de dados:

[Ferramenta de conjuntos de dados](/pt-br/lerobot_dataset_tool)

</details>

<details className="rebot-demo-details">
<summary>Não é possível ler os dados de imagem da câmera USB</summary>

Evite conectar a câmera USB por meio de um hub USB. Conecte-a diretamente ao dispositivo, de preferência por uma porta USB 3.0, para garantir largura de banda suficiente para a transmissão de imagens.

</details>

<details className="rebot-demo-details">
<summary>Tempo limite esgotado ou número de série incompatível da câmera Orbbec</summary>

Se o tempo limite se esgotar enquanto aguarda os quadros, desconecte e reconecte a câmera. Se você vir:

<CodeBlock language="text">
{`No Orbbec camera found for 'XXXX'`}
</CodeBlock>

execute o comando de detecção de câmeras e atualize `serial_number_or_name` com o número de série real:

<CodeBlock language="bash">
{`conda run --no-capture-output -n lerobot-depth lerobot-find-cameras orbbec`}
</CodeBlock>

</details>

<details className="rebot-demo-details">
<summary>`File exists` durante a avaliação</summary>

Se a avaliação informar que um diretório `eval_` já existe, exclua primeiro a pasta de avaliação existente e execute o programa novamente.

<CodeBlock language="text">
{`File exists: 'home/xxxx/.cache/huggingface/lerobot/xxxxx/seeed/eval_xxxx'`}
</CodeBlock>

</details>

<details className="rebot-demo-details">
<summary>`mean is infinity` durante a avaliação</summary>

Se você vir:

<CodeBlock language="text">
{`mean is infinity. You should either initialize with stats as an argument or use a pretrained model`}
</CodeBlock>

certifique-se de que as chaves das câmeras em `--robot.cameras`, como `front` e `side`, correspondam exatamente às chaves usadas durante a gravação do conjunto de dados.

</details>

<details className="rebot-demo-details">
<summary>`TypeError: stack(): argument 'tensors' must be tuple of Tensors`</summary>

Se você vir:

<CodeBlock language="text">
{`TypeError: stack(): argument 'tensors' (position 1) must be tuple of Tensors, not Column`}
</CodeBlock>

tente instalar a versão compatível do datasets:

<CodeBlock language="bash">
{`python -m pip install "datasets>=4.8,<6"`}
</CodeBlock>

</details>

<details className="rebot-demo-details">
<summary>`rerun` não possui o atributo `scalar`</summary>

Se você vir:

<CodeBlock language="text">
{`AttributeError: module 'rerun' has no attribute 'scalar'. Did you mean: 'scalars'?`}
</CodeBlock>

instale uma versão anterior do SDK rerun:

<CodeBlock language="bash">
{`pip3 install rerun-sdk==0.23`}
</CodeBlock>

</details>

<details className="rebot-demo-details">
<summary>Quanto tempo geralmente leva o treinamento do ACT?</summary>

Como referência aproximada, treinar o ACT com 50 episódios leva cerca de 6 horas em uma RTX 3060 de 8 GB para notebook e cerca de 2 a 3 horas em uma RTX 4090 ou A100. O tempo real depende do tamanho do conjunto de dados, da resolução das imagens, do tamanho do lote e do hardware.

</details>

:::tip
Se você encontrar problemas de software ou dependências que não foram resolvidos após consultar estas perguntas frequentes, relate-os no [repositório do LeRobot no GitHub](https://github.com/huggingface/lerobot) ou no [canal do LeRobot no Discord](https://discord.gg/8TnwDdjFGU).
:::

</section>


## Citação

<section id="references" className="section-card">
  <div className="section-title">
    <span>Referências</span>
    <h2>Citação</h2>
    <p>Documentação, projetos, artigos e recursos externos relacionados.</p>
  </div>

[Documento em chinês](https://wiki.seeedstudio.com/cn/lerobot_so100m_new/)

Projeto TheRobotStudio: [SO-ARM10x](https://github.com/TheRobotStudio/SO-ARM100)

Projeto Huggingface: [Lerobot](https://github.com/huggingface/lerobot/tree/main)

Dnsty: [Jetson Containers](https://github.com/dusty-nv/jetson-containers/tree/master/packages/robots/lerobot)

[Jetson AI Lab](https://www.jetson-ai-lab.com/lerobot.html)

[Diffusion Policy](https://diffusion-policy.cs.columbia.edu/)

[ACT ou ALOHA](https://tonyzhaozh.github.io/aloha/)

[TDMPC](https://www.nicklashansen.com/td-mpc/)

[VQ-BeT](https://sjlee.cc/vq-bet/)

</section>

## Suporte técnico e discussão sobre produtos

<section id="support" className="section-card">
  <div className="section-title">
    <span>Suporte</span>
    <h2>Suporte técnico e discussão sobre produtos</h2>
    <p>Entre em contato com a Seeed Studio e participe das discussões da comunidade para esclarecer dúvidas sobre produtos.</p>
  </div>

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diferentes formas de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.


<div className="path-grid">
  <a className="path-card" href="https://forum.seeedstudio.com/" target="_blank" rel="noopener noreferrer"><strong>Fórum</strong><span>Faça perguntas técnicas e sobre produtos no fórum da Seeed.</span></a>
  <a className="path-card" href="https://www.seeedstudio.com/contacts" target="_blank" rel="noopener noreferrer"><strong>Suporte por e-mail</strong><span>Entre em contato diretamente com o suporte da Seeed Studio.</span></a>
  <a className="path-card" href="https://discord.gg/eWkprNDMU7" target="_blank" rel="noopener noreferrer"><strong>Discord</strong><span>Participe da comunidade Seeed no Discord.</span></a>
  <a className="path-card" href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" target="_blank" rel="noopener noreferrer"><strong>Discussão no GitHub</strong><span>Discuta o conteúdo da wiki e problemas na documentação.</span></a>
</div>


</section>

</div>
