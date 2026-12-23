---
title: Guia rápido do reBot Arm T701 HT
sidebar_label: Guia rápido
description: Desembale e monte o reBot Arm T701 HT, instale o SDK no Ubuntu, verifique o feedback das articulações, defina as posições zero e execute as demonstrações.
keywords:
  - reBot
  - T701 HT
  - OpenArm-HT-A1
  - Robô bimanual
  - SDK Python
slug: /rebot_t701_ht_getting_started
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp
translation:
  skip: [zh-CN]
last_update:
  date: 12/22/2026
  author: liujunjie
createdAt: '2026-11-14'
url: https://wiki.seeedstudio.com/pt-br/rebot_t701_ht_getting_started/
updatedAt: '2026-12-17'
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

- **PENDENTE** Adicionar o modelo da fonte de alimentação, a saída nominal, as especificações do conector e a disponibilidade.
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

Abra a maleta de transporte e confira as peças e os elementos de fixação do robô com a lista de embalagem.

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

Depois de fixar o braço direito, verifique seu encaixe na coluna por cima e pela lateral.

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

Com a alimentação desconectada, conecte o **chicote de cabos XT30 2+2** que sai da lateral da coluna do torso ao conector do braço direito mostrado abaixo. Monte e conecte o braço esquerdo da mesma maneira no outro lado da coluna.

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
| [Suporte da câmera de pulso D405 (STEP)](https://github.com/Seeed-Projects/reBot-Arm-T701/blob/main/hardware/reBot_T701/3D_Printed_Parts/Part_01_D405_Wrist_Camera_Bracket.step) | 2 unidades (1 por braço) | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/camera-bracket-reference.png" width={240} alt="CAD rendering of the gripper-mounted bracket for the D405 wrist camera" /> |
| [Câmera de profundidade RealSense D405](https://www.seeedstudio.com/RealSense-D405-3D-Camera-p-6758.html) | 2 unidades (1 por braço) | <img src="https://media-cdn.seeedstudio.com/media/catalog/product/1/-/1-100000540-realsense-d405-3d-camera.jpg" width={240} alt="RealSense D405 depth camera" loading="lazy" /> |
| Parafuso M3 × 8 de cabeça cilíndrica com sextavado interno | 4 unidades (2 por braço) | Fixa o suporte impresso ao conjunto do pulso |
| Parafuso M3 × 6 de cabeça cilíndrica com sextavado interno | 4 unidades (2 por braço) | Fixa a câmera D405 ao suporte impresso |

**Etapas de instalação do suporte**

As fotos mostram um braço. Repita estas etapas para o outro braço.

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <figcaption>1. Afrouxe os parafusos da tampa verde do pulso de um dos braços.</figcaption>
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

#### Instale o suporte da câmera D435i da cabeça {#install-d435i-head-camera-bracket}

| Item | Quantidade | Observações |
| --- | ---: | --- |
| [Suporte da câmera D435i da cabeça (STEP)](https://github.com/Seeed-Projects/reBot-Arm-T701/blob/main/hardware/reBot_T701/3D_Printed_Parts/Part_01_D435i_Head_Camera_Bracket.step) | 1 | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d435-bracket-preview.png" width={240} alt="CAD rendering of the D435i head camera bracket" /> |
| [Câmera de profundidade Intel RealSense D435i](https://www.seeedstudio.com/Intel-RealSense-Depth-Camera-D435i-p-4423.html) | 1 | <img src="https://media-cdn.seeedstudio.com/media/catalog/product/i/n/intel_realsense_d435i_34_1_1.jpg" width={240} alt="Intel RealSense D435i depth camera" loading="lazy" /> |
| Parafuso de cabeça escareada M3 × 10 | 4 | Fixa o suporte impresso à coluna do torso |
| Parafuso de cabeça escareada M3 × 8 | 2 | Fixa a câmera D435i ao suporte impresso |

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

### Instale as tampas dos ombros

1. Encaixe as metades superior e inferior de cada tampa verde ao redor do ombro.
2. Insira os **parafusos M3 médio-curtos** fornecidos nas posições circuladas em vermelho. Use quatro parafusos de cada lado, oito no total.

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <figcaption>Metades superior e inferior de uma tampa do ombro</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/13-shoulder-cover-parts.webp" alt="Two green semicircular shoulder cover pieces" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>Tampa do ombro instalada</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/14-shoulder-cover-fit.webp" alt="Red box marking the position of the assembled green shoulder cover" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>Posições dos parafusos da tampa do ombro, vista superior</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/15-shoulder-cover-screws-top.webp" alt="Two shoulder cover screws circled in red in the top view" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>Posição do parafuso da tampa do ombro, vista lateral</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/15-shoulder-cover-screws-side.webp" alt="Shoulder cover screw circled in red in the side view" loading="lazy" />
  </figure>
</div>

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">5</span>
  <div className="rebot-step-content">

### Instale a tampa do torso

1. Depois de fixar as duas tampas dos ombros, encaixe a tampa do torso e passe os cabos laterais pelos recortes correspondentes. Se o robô tiver a câmera **RealSense D435i** mostrada abaixo, alinhe-a com a abertura na tampa frontal. **A versão Basic não inclui câmeras.**

   <div className="rebot-power-gallery">
     <figure className="rebot-power-gallery-item">
       <figcaption>Abertura para a câmera na tampa frontal (a versão Basic não inclui câmeras)</figcaption>
       <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/16-torso-cover-front.webp" alt="Red box marking where the D435i aligns with the opening in the front cover" loading="lazy" />
     </figure>
     <figure className="rebot-power-gallery-item">
       <figcaption>Recorte lateral para cabos</figcaption>
       <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/16-torso-cover-cable.webp" alt="Red circle marking the cable cutout on the side of the torso cover" loading="lazy" />
     </figure>
   </div>

2. Fixe a tampa do torso inserindo os quatro **parafusos M3 mais longos fornecidos** nos furos circulados em vermelho na parte traseira.

   <div align="center">
     <img width={760} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/17-torso-cover-screws-repaired.webp" alt="Four screw positions circled in red on the rear torso cover" loading="lazy" />
   </div>

  </div>
</div>

</div>

{/* - **TODO** Add instructions for securing the base and installing the grippers separately. */}

## Conecte o robô

:::warning
Desconecte a alimentação antes de fazer as conexões. Antes de ligar o robô, certifique-se de que ele esteja bem fixado e mantenha livre toda a área de movimento dos dois braços.
:::

1. Conecte a fonte de alimentação conforme mostrado abaixo.
2. Pressione o botão redondo de alimentação para ligar o robô.
3. Conecte o computador à porta USB-C da placa principal com um cabo USB de dados.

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

## Calibre e execute o robô com o SDK T701-HT

<div className="rebot-step-flow" role="list">

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

### Instale o SDK

Recomendamos **Ubuntu 22.04 (x86_64) e Python 3.10**. O diretório `motor_whl/` contém pacotes wheel `hightorque_robot` para CPython 3.8–3.14 no Linux x86_64 e ARM64.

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

Inicialize o Conda, abra um novo terminal e retorne ao diretório raiz do SDK. Execute o comando a seguir somente ao criar o ambiente `t701-ht` pela primeira vez.

```bash
conda create -n t701-ht python=3.10 pip
```

Ative o ambiente Python 3.10 e instale o driver 6.1.1 incluído e as dependências.

```bash
conda activate t701-ht
python -I -m pip install --no-index --find-links=motor_whl hightorque_robot==6.1.1
python -I -m pip install -r requirements.txt
```

Com o robô desconectado, verifique as dependências, a versão do driver e o URDF padrão. A última linha deve exibir `hightorque-robot 6.1.1, URDF nq=14`.

```bash
python -I -m pip check
python -I - <<'PYTHON'
from importlib.metadata import version
import hightorque_robot, numpy, osqp, pinocchio, scipy, yaml

driver = version("hightorque-robot")
if driver != "6.1.1":
    raise SystemExit(f"Expected hightorque-robot 6.1.1, got {driver}")
model = pinocchio.buildModelFromUrdf("T701-HT_URDF/urdf/T701-HT.urdf")
print(f"hightorque-robot {driver}, URDF nq={model.nq}")
PYTHON
```

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

### Verifique a placa de comunicação

A placa requer **firmware 6.0.0 ou posterior**. A instalação do driver Python não atualiza o firmware.

Conecte o braço esquerdo à **CAN1** e o braço direito à **CAN2**. Conecte apenas uma placa para a primeira verificação. Procure `caf1:ffff` na saída de `lsusb` e, em seguida, examine os detalhes da porta serial.

```bash
lsusb -d caf1:ffff
for port in /dev/ttyACM* /dev/ttyUSB*; do
    [ -c "$port" ] || continue
    udevadm info --query=property --name="$port" | grep -E '^(DEVNAME|ID_VENDOR_ID|ID_MODEL_ID|ID_SERIAL_SHORT|ID_USB_INTERFACE_NUM)='
done
```

Na saída de `udevadm`, encontre as entradas `DEVNAME` com `ID_VENDOR_ID=caf1` e `ID_MODEL_ID=ffff`. O driver atribui `canport_id` na ordem em que enumera as portas seriais correspondentes. O braço esquerdo usa a primeira porta. O braço direito precisa da segunda porta mesmo quando testado sozinho. Reconectar uma placa ou adicionar outra pode alterar a ordem. Use o registro do driver na próxima etapa para confirmar o mapeamento. Os nomes dos arquivos de dispositivo, por si só, não determinam a ordem das portas.

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

### Leia o estado das articulações e das garras

Digite `1` para o braço esquerdo, `2` para o braço direito ou `3` para ambos. O script abre as portas seriais. Verifique os caminhos dos dispositivos ao lado de `[CanPort1] serial ->` e `[CanPort2] serial ->` no registro de inicialização. Confirme que todas as sete articulações e a garra de cada braço selecionado estejam fornecendo leituras atualizadas. Pressione `Ctrl+C` para sair e solicitar a frenagem. Se o mapeamento estiver incorreto ou você vir `无反馈` (sem retorno), adie a calibração e os testes de movimento. Desligue a alimentação antes de verificar as conexões.

```bash
python scripts/t701_ht_read_state.py
```

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">

### Definir as posições zero

<div align="center">
  <img width={520} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-zero-pose.png" alt="T701-HT zero pose" loading="lazy" />
</div>

:::warning[Defina a pose antes de selecionar um braço]

Posicione as articulações e as garras conforme mostrado. Execute o script e digite `1` para o braço esquerdo, `2` para o braço direito ou `3` para ambos. **Assim que você pressionar Enter e as verificações preliminares forem aprovadas, o script substituirá imediatamente as posições zero salvas pelas posições atuais. Não há uma segunda confirmação.** Para apenas ler o estado, use a etapa anterior.

:::

No modo de dois braços, o script verifica ambos antes de gravar. Se qualquer uma das verificações preliminares falhar, ele cancelará as duas gravações. Após a aprovação das verificações, as duas gravações serão executadas independentemente e apenas uma poderá ser bem-sucedida. Verifique o resultado de cada braço. Após a conclusão bem-sucedida, o script exibirá o retorno em tempo real até você pressionar `Ctrl+C`.

```bash
python scripts/t701_ht_set_zero.py
```

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">5</span>
  <div className="rebot-step-content">

### Executar as demonstrações

:::warning[Antes de executar as demonstrações]
Verifique as posições zero das articulações, remova qualquer carga e desobstrua a área de movimento dos braços. Na primeira execução, comece com um braço. Sustente o braço ao iniciar e interromper a demonstração de compensação da gravidade.
:::

Acesse o diretório `scripts`. Após iniciar uma demonstração, digite `1` para o braço esquerdo, `2` para o braço direito ou `3` para ambos.

```bash
cd scripts
```

#### Compensação da gravidade

A demonstração envia torques de compensação da gravidade assim que os braços selecionados passam nas verificações de retorno. Verifique os sentidos das articulações do motor e do URDF antes de começar. A demonstração aplica `joint_signs` aos ângulos medidos, converte os torques do modelo `G(q)` de volta para as coordenadas do motor e os limita antes do envio.

```bash
python t701_ht_gravity_compensation.py
```

Sustente o braço, pressione `Ctrl+C` para solicitar a frenagem e verifique se o braço parou.

Para mais exemplos, consulte [Cinemática e controle por teclado com Pinocchio](https://wiki.seeedstudio.com/pt-br/rebot_t701_ht_pinocchio/) e [Teleoperação por VR](https://wiki.seeedstudio.com/pt-br/rebot_t701_ht_vr/).

Para tópicos, serviços e ações de trajetória do ROS 2, RViz2 e simulação cinemática, consulte [SDK do ROS 2](https://wiki.seeedstudio.com/pt-br/rebot_t701_ht_ros2/). Instale esse SDK separadamente, seguindo as instruções próprias dele.

  </div>
</div>

</div>

## Solução de problemas

- **Nenhuma saída de `lsusb`**. Verifique a alimentação da placa e o cabo de dados USB-C. Verifique se o firmware é da versão 6.0.0 ou posterior.
- **Ausência de retorno das articulações**. Desligue a alimentação antes de verificar as conexões dos braços esquerdo e direito com CAN1 e CAN2. Ligue a alimentação e leia cada braço separadamente.
- **Permissão negada para a porta serial**. Execute `groups` para verificar se você pertence ao grupo `dialout`. Saia da sessão e entre novamente após ingressar no grupo.
