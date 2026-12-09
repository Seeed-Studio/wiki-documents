---
title: Guia rápido do reBot Arm T701 HT
sidebar_label: Início Rápido
description: Desembale e monte o reBot Arm T701 HT, instale o SDK no Ubuntu, verifique o feedback das articulações, defina as posições zero e execute as demonstrações.
keywords:
  - reBot
  - T701 HT
  - OpenArm-HT-A1
  - Bimanual Robot
  - Python SDK
slug: /rebot_t701_ht_getting_started
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp
translation:
  skip: [zh-CN]
last_update:
  date: 11/19/2026
  author: liujunjie
createdAt: '2026-11-14'
url: https://wiki.seeedstudio.com/pt-br/rebot_t701_ht_getting_started/
updatedAt: '2026-11-23'
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Guia rápido do reBot Arm T701 HT

<div align="center">
  <img
    width={800}
    height={586}
    style={{ height: 'auto', aspectRatio: '800 / 586', objectFit: 'contain', backgroundColor: '#000' }}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp"
    alt="reBot Arm T701 HT bimanual robot"
  />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-T701-HT-p-7044.html" target="_blank" rel="noopener noreferrer">
    <span>Adquira agora</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

<GitHubStarButton
  owner="Seeed-Projects"
  repo="reBot-Arm-T701"
  fallbackCount={35}
  ariaLabel="Star reBot Arm T701 on GitHub"
/>

## Introdução ao projeto

O reBot Arm T701 é uma plataforma robótica bimanual de código aberto da Seeed Studio para IA física, aprendizado de robôs e coleta de dados no mundo real. Ela se baseia no projeto de código aberto do reBot Arm B601 e oferece aos desenvolvedores uma única plataforma para coletar dados e estudar tarefas coordenadas com dois braços.

- **Configuração bimanual.** Dois braços de 7 graus de liberdade são montados em um único torso. Motores com barramento CAN acionam as articulações, e cada braço tem sua própria garra.
- **Visão e computação de borda.** A plataforma possui pontos de montagem para câmeras de pulso RealSense D405, uma câmera de cabeça D435i e um módulo de computação NVIDIA Jetson Orin. **A versão Basic não inclui câmeras.**
- **Recursos de código aberto.** Arquivos CAD, a lista de materiais (BOM), guias de montagem e software são disponibilizados em etapas, de acordo com o roteiro do projeto.

## Isenção de responsabilidade de segurança e aviso de riscos

<div className="rebot-disclaimer-gallery">
  <figure className="rebot-disclaimer-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/Chinese%20version%20statement.png" alt="reBot Arm safety disclaimer and risk notice in Chinese" />
  </figure>
  <figure className="rebot-disclaimer-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/English%20Version%20Statement.png" alt="reBot Arm safety disclaimer and risk notice in English" />
  </figure>
</div>

{/*
## Sobre a fonte de alimentação

- **A FAZER** Adicionar o modelo da fonte de alimentação, a saída nominal, as especificações do conector e a disponibilidade.
*/}

## Desembale e monte o robô

Selecione seu modelo T701 para assistir ao vídeo de desembalagem e montagem.

<Tabs>
<TabItem value="basic" label="Básico">

<div className="video-container">
  <iframe
    src="https://www.youtube.com/embed/x3CkpDcxyFI"
    title="reBot Arm T701 Basic unboxing and assembly"
    loading="lazy"
    referrerPolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; picture-in-picture"
    allowFullScreen
  />
</div>

</TabItem>

<TabItem value="pro" label="Pro">

<div className="video-container">
  <iframe
    src="https://www.youtube.com/embed/D7Cj482WSlQ"
    title="reBot Arm T701 Pro unboxing and assembly"
    loading="lazy"
    referrerPolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; picture-in-picture"
    allowFullScreen
  />
</div>

</TabItem>
</Tabs>

<div className="rebot-step-flow" role="list">

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

### Verifique o conteúdo da embalagem

Abra a maleta de transporte e confira as peças do robô e os elementos de fixação com a lista de embalagem.

:::note[A versão Basic não inclui câmeras]
Consulte a lista de embalagem para verificar o conteúdo da sua remessa.
:::

<div align="center">
  <img width={760} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/10-unpacking.webp" alt="Open carrying case showing both arms, the torso column, the covers, and the cameras in the pictured configuration" loading="lazy" />
</div>

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

### Monte os dois braços na coluna do torso

1. Retire a coluna do torso e o braço direito. Alinhe os quatro furos de montagem circulados em vermelho nas duas fotos.
2. Fixe o braço direito à coluna usando quatro dos **parafusos M6** fornecidos.

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <figcaption>Furos de montagem na coluna do torso</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/11-torso-holes.webp" alt="Four mounting holes circled in red on the side of the torso column" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>Furos correspondentes na placa de montagem do braço direito</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/11-arm-holes.webp" alt="Four mounting holes circled in red on the right arm's metal mounting plate" loading="lazy" />
  </figure>
</div>

Depois de fixar o braço direito, verifique como ele está encaixado na coluna, observando-o de cima e de lado.

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <figcaption>Braço direito montado, vista superior</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/12-arm-mounted-top.webp" alt="Top view of the right arm mounting plate and upper screws" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>Braço direito montado, vista lateral</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/12-arm-mounted-side.webp" alt="Side view of the right arm mounting plate and lower screws" loading="lazy" />
  </figure>
</div>

Com a alimentação desconectada, conecte o **chicote de cabos XT30 2+2** que sai da lateral da coluna do torso ao conector do braço direito mostrado abaixo. Monte e conecte o braço esquerdo da mesma forma no outro lado da coluna.

<div align="center">
  <img width={680} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/13-arm-connector.webp" alt="Routing of the XT30 2+2 cable harness from the torso column to the arm connector" loading="lazy" />
</div>

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

### Instale os suportes das câmeras (Basic)

<section aria-labelledby="install-d405-wrist-camera-bracket">

#### Instale o suporte da câmera de pulso D405 {#install-d405-wrist-camera-bracket}

| Item | Quantidade (ambos os braços) | Observações |
| --- | ---: | --- |
| [Suporte da câmera de pulso D405 (STEP)](https://github.com/Seeed-Projects/reBot-Arm-T701/blob/main/hardware/reBot_T701/3D_Printed_Parts/Part_01_D405_Wrist_Camera_Bracket.step) | 2 peças (1 por braço) | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/camera-bracket-reference.png" width={240} alt="CAD rendering of the gripper-mounted bracket for the D405 wrist camera" /> |
| [Câmera de profundidade RealSense D405](https://www.seeedstudio.com/RealSense-D405-3D-Camera-p-6758.html) | 2 peças (1 por braço) | <img src="https://media-cdn.seeedstudio.com/media/catalog/product/1/-/1-100000540-realsense-d405-3d-camera.jpg" width={240} alt="RealSense D405 depth camera" loading="lazy" /> |
| Parafuso M3 × 8 de cabeça cilíndrica com sextavado interno | 4 peças (2 por braço) | Fixa o suporte impresso ao conjunto do pulso |
| Parafuso M3 × 6 de cabeça cilíndrica com sextavado interno | 4 peças (2 por braço) | Fixa a câmera D405 ao suporte impresso |

**Etapas de instalação do suporte**

As fotos mostram um braço. Repita estas etapas para o outro braço.

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <figcaption>1. Solte os parafusos da tampa verde do pulso de um dos braços.</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d405-01-loosen-wrist-cover-screws.jpg" alt="Screws on both sides of the green wrist cover" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>2. Remova a tampa verde do pulso.</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d405-02-remove-wrist-cover.jpg" alt="Wrist assembly with both halves of the green cover removed" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>3. Fixe o suporte impresso em 3D ao conjunto do pulso com dois parafusos M3 × 8 de cabeça cilíndrica com sextavado interno.</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d405-03-secure-wrist-camera-bracket.jpg" alt="White printed bracket mounted to the wrist assembly" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>4. Recoloque a tampa verde ao redor do conjunto do pulso.</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d405-04-refit-wrist-cover.jpg" alt="Fitting the green cover back around the wrist assembly" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>5. Aperte os parafusos da tampa verde do pulso.</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d405-05-tighten-wrist-cover-screws.jpg" alt="Green wrist cover secured with the white bracket protruding from it" loading="lazy" />
  </figure>
</div>

</section>

<section aria-labelledby="install-d435i-head-camera-bracket">

#### Instale o suporte da câmera de cabeça D435i {#install-d435i-head-camera-bracket}

| Item | Quantidade | Observações |
| --- | ---: | --- |
| [Suporte da câmera de cabeça D435i (STEP)](https://github.com/Seeed-Projects/reBot-Arm-T701/blob/main/hardware/reBot_T701/3D_Printed_Parts/Part_01_D435i_Head_Camera_Bracket.step) | 1 | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d435-bracket-preview.png" width={240} alt="CAD rendering of the D435i head camera bracket" /> |
| [Câmera de profundidade Intel RealSense D435i](https://www.seeedstudio.com/Intel-RealSense-Depth-Camera-D435i-p-4423.html) | 1 | <img src="https://media-cdn.seeedstudio.com/media/catalog/product/i/n/intel_realsense_d435i_34_1_1.jpg" width={240} alt="Intel RealSense D435i depth camera" loading="lazy" /> |
| Parafuso M3 × 10 de cabeça escareada | 4 | Fixa o suporte impresso à coluna do torso |
| Parafuso M3 × 8 de cabeça escareada | 2 | Fixa a câmera D435i ao suporte impresso |

**Local de montagem do suporte**

Primeiro, fixe a câmera D435i ao suporte impresso em 3D. Em seguida, fixe o conjunto do suporte e da câmera à parte frontal da coluna do torso, na posição mostrada abaixo.

<div align="center">
  <img width={420} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d435i-head-camera-bracket-location.jpg" alt="D435i head camera bracket on the front of the torso column" loading="lazy" />
</div>

</section>

</div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">

### Instale as coberturas dos ombros

1. Encaixe as metades superior e inferior de cada cobertura verde ao redor do ombro.
2. Insira os **parafusos M3 médio-curtos** fornecidos nas posições circuladas em vermelho. Use quatro parafusos de cada lado, oito no total.

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <figcaption>Metades superior e inferior de uma cobertura de ombro</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/13-shoulder-cover-parts.webp" alt="Two green semicircular shoulder cover pieces" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>Cobertura de ombro instalada</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/14-shoulder-cover-fit.webp" alt="Red box marking the position of the assembled green shoulder cover" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>Posições dos parafusos da cobertura de ombro, vista superior</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/15-shoulder-cover-screws-top.webp" alt="Two shoulder cover screws circled in red in the top view" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>Posição do parafuso da cobertura de ombro, vista lateral</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/15-shoulder-cover-screws-side.webp" alt="Shoulder cover screw circled in red in the side view" loading="lazy" />
  </figure>
</div>

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">5</span>
  <div className="rebot-step-content">

### Instale a cobertura do torso

1. Depois de fixar as duas coberturas dos ombros, encaixe a cobertura do torso e passe os cabos laterais pelas aberturas correspondentes. Se o seu robô tiver a câmera **RealSense D435i** mostrada abaixo, alinhe-a com a abertura na cobertura frontal. **A versão Basic não inclui câmeras.**

   <div className="rebot-power-gallery">
     <figure className="rebot-power-gallery-item">
       <figcaption>Abertura para a câmera na cobertura frontal (a versão Basic não inclui câmeras)</figcaption>
       <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/16-torso-cover-front.webp" alt="Red box marking where the D435i aligns with the opening in the front cover" loading="lazy" />
     </figure>
     <figure className="rebot-power-gallery-item">
       <figcaption>Abertura lateral para cabos</figcaption>
       <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/16-torso-cover-cable.webp" alt="Red circle marking the cable cutout on the side of the torso cover" loading="lazy" />
     </figure>
   </div>

2. Fixe a cobertura do torso inserindo os quatro **parafusos M3 mais longos fornecidos** nos furos circulados em vermelho na parte traseira.

   <div align="center">
     <img width={760} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/17-torso-cover-screws-repaired.webp" alt="Four screw positions circled in red on the rear torso cover" loading="lazy" />
   </div>

  </div>
</div>

</div>

{/* - **TODO** Add instructions for securing the base and installing the grippers separately. */}

## Conecte o robô

:::warning
Desconecte a alimentação antes de fazer as conexões. Antes de ligar o robô, certifique-se de que ele esteja firmemente fixado e mantenha livre toda a área de movimento dos dois braços.
:::

1. Conecte a fonte de alimentação conforme mostrado abaixo.
2. Pressione o botão redondo de alimentação para ligar o robô.
3. Conecte o computador à porta USB-C da placa principal usando um cabo USB de dados.

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <figcaption>Conexão de alimentação</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-power-connection.jpg" alt="Power connector and cable at the base of the T701 HT" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>Botão redondo de alimentação e porta USB-C da placa principal</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-type-c-mainboard.jpg" alt="Round power button next to the mainboard and a USB data cable plugged into the USB-C port" loading="lazy" />
  </figure>
</div>

## Calibre e opere o robô com o SDK T701-HT

<div className="rebot-step-flow" role="list">

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

### Instale o SDK

:::info[Plataformas compatíveis com a biblioteca de motores]

O SDK inclui os seguintes pacotes wheel pré-compilados de `hightorque_robot` em `motor_whl/`.

| Plataforma | Versão da biblioteca de motores | Versões do CPython |
| --- | --- | --- |
| Linux x86_64 | 1.2.0 | 3.9, 3.10, 3.11, 3.12 |
| Linux aarch64 (ARM64) | 1.0.0 | 3.9, 3.10, 3.11, 3.12 |

O exemplo de instalação abaixo usa **Ubuntu 22.04 (x86_64) e Python 3.10**. Para outra combinação da tabela, escolha o arquivo `.whl` correspondente à sua arquitetura e versão do Python e execute a verificação do ambiente abaixo.

:::

Clone o [repositório do SDK T701-HT](https://github.com/Seeed-Projects/reBot-Arm-T701-SDK) e acesse o diretório raiz do SDK.

```bash
git clone https://github.com/Seeed-Projects/reBot-Arm-T701-SDK.git
cd reBot-Arm-T701-SDK
```

Execute os comandos do SDK abaixo a partir desse diretório, salvo indicação em contrário.

Se você não tiver o Conda, instale o Miniforge.

```bash
wget "https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-$(uname)-$(uname -m).sh"
bash Miniforge3-$(uname)-$(uname -m).sh
```

Siga as instruções para inicializar o Conda. Abra um novo terminal e retorne ao diretório raiz do SDK. Crie o ambiente e instale o SDK e suas dependências.

```bash
conda create -n t701-ht python=3.10 pip
conda activate t701-ht
python -I -m pip install ./motor_whl/hightorque_robot-1.2.0-cp310-cp310-linux_x86_64.whl
python -I -m pip install -r requirements.txt
```

Execute o comando a seguir para verificar se o Python consegue importar as dependências e carregar o modelo URDF. Você pode executar essa verificação com o robô desconectado.

```bash
python -I -c "import hightorque_robot, numpy, osqp, pinocchio, scipy, yaml; pinocchio.buildModelFromUrdf('T701-HT_URDF/urdf/T701-HT.urdf'); print('T701-HT environment check passed')"
```

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

### Verifique a conexão serial

O braço esquerdo se conecta à CAN1 e o braço direito à CAN2. Defina `board_serial` em `T701-HT_robot_param/serial_binding.yaml` do SDK como o número de série USB da sua placa de comunicação. O SDK usa a identidade USB da placa para localizar os dispositivos seriais atuais na inicialização.

Execute os comandos a seguir para verificar o mapeamento dos dois braços sem abrir as portas seriais. Para verificar um braço, informe apenas o arquivo YAML correspondente.

```bash
ls -l /dev/serial/by-id/
python scripts/t701_ht_can_serial_adapter.py T701-HT_robot_param/T701-HT_left.yaml T701-HT_robot_param/T701-HT_right.yaml
```

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

### Leia o estado das articulações e da garra

Execute o script e digite `1` para o braço esquerdo, `2` para o braço direito ou `3` para ambos. Confirme se todas as sete articulações e a garra de cada braço selecionado retornam dados. Pressione `Ctrl+C` para sair.

```bash
python scripts/t701_ht_read_state.py
```

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">

### Defina as posições zero

<div align="center">
  <img width={520} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-zero-pose.png" alt="T701-HT zero pose" loading="lazy" />
</div>

Inicie o script e selecione o braço. Mova as articulações e a garra para as posições zero desejadas e selecione `3` no menu de operações para substituir as posições zero armazenadas do braço selecionado pela configuração atual. Selecione `4` para mover o braço para a posição zero salva ou `0` para sair.

```bash
python scripts/t701_ht_set_zero.py
```

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">5</span>
  <div className="rebot-step-content">

### Execute as demonstrações

:::warning[Antes de executar as demonstrações]
Verifique as posições zero das articulações, remova qualquer carga e desobstrua a área de movimento dos braços. Na primeira execução, comece com um braço. Apoie o braço ao iniciar e interromper a demonstração de compensação da gravidade.
:::

Acesse o diretório `scripts`. Após iniciar uma demonstração, digite `1` para o braço esquerdo, `2` para o braço direito ou `3` para ambos.

```bash
cd scripts
```

#### Compensação da gravidade

A demonstração aplica `0.8 × G(q)` como torque de antecipação MIT para facilitar a movimentação manual do braço. Os ganhos `Kp` e `Kd` das articulações e o torque da garra são zero.

```bash
python t701_ht_gravity_compensation.py
```

A demonstração aplica os limites de torque configurados para as articulações. Pressione `Ctrl+C` para parar os motores.

Para controle de um único motor com cinco parâmetros, feedback de estado e desligamento com retorno à posição zero, consulte [SDK de controle MIT](https://wiki.seeedstudio.com/pt-br/rebot_t701_ht_control_mit/).

Consulte [T701 HT com Pinocchio](https://wiki.seeedstudio.com/pt-br/rebot_t701_ht_pinocchio/) para verificações de cinemática direta e inversa, trajetórias cartesianas e exemplos de controle por teclado.

Para tópicos, serviços e ações de trajetória do ROS 2, RViz2 e simulação cinemática, consulte [SDK do ROS 2](https://wiki.seeedstudio.com/pt-br/rebot_t701_ht_ros2/). Instale esse SDK separadamente, seguindo as instruções correspondentes.

  </div>
</div>

</div>

## Solução de problemas

- **Nenhuma porta serial encontrada.** Confirme se o robô está ligado e se o cabo de dados USB está conectado à porta USB-C da placa principal. Em seguida, execute `ls -l /dev/serial/by-id/` novamente.
- **Interface USB correspondente não encontrada.** Verifique se `board_serial` corresponde à placa conectada e se o braço esquerdo usa CAN1 e o braço direito usa CAN2.
- **Permissão negada.** No Ubuntu, verifique se o usuário tem acesso de leitura e gravação ao dispositivo serial por meio do grupo `dialout`.
