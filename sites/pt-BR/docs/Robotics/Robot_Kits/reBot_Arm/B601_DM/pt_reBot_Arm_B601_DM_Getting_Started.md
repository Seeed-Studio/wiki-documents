---
description: Este guia ajudará você a começar a usar o reBot Arm B601-DM, incluindo opções de compra, montagem, calibração e configuração de software.
title: Guia rápido do B601-DM
keywords:
  - reBot
  - B601-DM
  - Braço robótico
  - Robô
  - Lerobot
  - Pinocchio
  - 6 graus de liberdade
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png
slug: /rebot_b601_dm_getting_started
translation:
  skip: [zh-CN]
last_update:
  date: 2026-07-28
  author: LiuJunjie
createdAt: '2026-04-13'
updatedAt: '2026-10-30'
url: https://wiki.seeedstudio.com/pt-br/rebot_b601_dm_getting_started/
---

import '/src/css/rebot-wiki-style.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';

# Guia rápido do reBot Arm B601-DM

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
    <img src="https://img.shields.io/badge/Python-3.10+-blue.svg" alt="Python Version" />
    <img src="https://img.shields.io/badge/Platform-Linux%20%7C%20Ubuntu-orange.svg" alt="Platform" />
    <img src="https://img.shields.io/badge/Framework-Pinocchio-yellow.svg" alt="Pinocchio" />
</p>

<p align="center">
  <strong>Braço robótico de 6 graus de liberdade · Suporte a vários motores · Solucionador de cinemática · Planejamento de trajetória · Totalmente de código aberto</strong>
</p>

<div align="center">
  O projeto reBot Arm é de código aberto no [GitHub](https://github.com/Seeed-Projects/reBot-DevArm)—visite o repositório e dê uma estrela! O repositório contém a lista completa de materiais. Este guia ajudará você a começar a usar o B601-DM, da montagem à operação.
</div>

<GitHubStarButton owner="Seeed-Projects" repo="reBot-DevArm" />

## Introdução ao projeto

**reBot-DevArm (reBot Arm B601 DM e reBot Arm B601 RS)** é um projeto de braço robótico dedicado a facilitar o aprendizado de inteligência incorporada. Nosso foco é o **"verdadeiro código aberto"** — não apenas o código: disponibilizamos todos os itens a seguir sem restrições:

- 🦾 **Braços robóticos de código aberto com duas versões de motor**: fornecemos todos os arquivos de código aberto para as versões com motores RoboStride e Damiao, que têm a mesma aparência.
- 🛠️ **Projetos de hardware**: arquivos-fonte das peças de chapa metálica e impressas em 3D.
- 🔩 **BOM (lista de materiais)**: detalhada até a especificação e o link de compra de cada parafuso.
- 💻 **Software e algoritmos**: SDK Python, ROS1/2, Isaac Sim, LeRobot etc.

:::tip
Se você comprou um kit pré-montado, vá diretamente para o vídeo tutorial na **Etapa 3**, no final deste artigo, e siga as instruções. Não é necessário gravar os IDs dos motores nem calibrar as posições zero.

Foi verificado que o desempenho de máquinas virtuais é insuficiente para executar as demonstrações e que há problemas de configuração. Recomenda-se usar uma máquina física com Ubuntu para controlar o braço robótico.

Recomendamos instalar o **Ubuntu 24.04 LTS**.
:::

## Isenção de responsabilidade e aviso de riscos de segurança

<div className="rebot-disclaimer-gallery">
  <figure className="rebot-disclaimer-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/Chinese%20version%20statement.png" alt="reBot Arm safety disclaimer and risk notice in Chinese" />
  </figure>
  <figure className="rebot-disclaimer-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/English%20Version%20Statement.png" alt="reBot Arm safety disclaimer and risk notice in English" />
  </figure>
</div>

## Sobre a fonte de alimentação

1. O braço robótico não é enviado com uma fonte de alimentação / não inclui uma fonte de alimentação por padrão. Você pode conectar uma bateria por conta própria ou comprar nossa [fonte de alimentação MeanWell de 24 V e 14,6 A](https://www.seeedstudio.com/Power-Adapter-Kit-for-reBot-Arm-B601-DM-p-6874.html) de código aberto ou adquiri-la na [Amazon](https://www.amazon.com/MEAN-WELL-LRS-350-24-350-4W-Switchable/dp/B013ETVO12/ref=sr_1_1?crid=36B2HIB8MM2IT&dib=eyJ2IjoiMSJ9.vpZwmjb4m5KMNcsg2Kb7wr8DDWa-ryUqO5fConlxqlsGoTVB5HN2uBBnRNZI0kcACiaR5DKFiYWvIHLEUN3luZqJAzogeQkeT-fol0m835-oBBWSud1ixkGayrl5nRsF5KMgfvkwAIW949dTTpU2CWdNMrf8g43_vKWaytfX9SHeMJ1hmhS6Kab6fBgER6CgB47K_eEmoJj3KhrjJMtn980osDG-bCLniBcRAHThmXsVRVdpGPsmckGLLyaXrIGRG9plhKI-F7H8hfqW7vzGbwIV_bF8cFtRjdRm5Shtb0o.ekLYD0hsc1Uzji4qKl0Q0USpDTr92JEMQobBXl9lYD0&dib_tag=se&keywords=LRS-350-24&qid=1780021690&s=industrial&sprefix=lrs-350-24%2Cindustrial%2C696&sr=1-1&th=1). Não compre fontes de alimentação de fabricantes sem marca ou por canais não confiáveis. Quaisquer riscos ou consequências decorrentes serão de responsabilidade do usuário.

2. Se a tensão da sua rede elétrica for 220 V, ajuste a chave seletora de tensão na lateral da fonte de alimentação para 230 V. Se a tensão da sua rede elétrica for 110 V, ajuste-a para 115 V.

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <figcaption>220V</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/230V.jpg" alt="Power supply voltage selector set to 230V" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>110V</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/115V.jpg" alt="Power supply voltage selector set to 115V" />
  </figure>
  <figure className="rebot-power-gallery-item rebot-power-gallery-item--wide">
    <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/0/100029903-gallery-6_1.jpg" alt="MeanWell power adapter for reBot Arm B601-DM" />
  </figure>
</div>

### Monte a fonte de alimentação

Como alternativa, você pode optar pelo nosso gabinete de código aberto para a fonte de alimentação MeanWell de 24 V e 14,6 A e montá-lo por conta própria. As instruções em texto e a lista de materiais estão disponíveis como código aberto no [repositório do GitHub](https://github.com/LAN-GER/reBot-DevArm/tree/main/hardware/reBot_B601_DM) (recomendado apenas para desenvolvedores com experiência relevante na montagem de fontes de alimentação).

Vídeo de referência para a montagem:

   <div class="video-container">
     <iframe width="900" height="600" src="https://www.youtube.com/embed/DHFA2UfQzUo?si=GYy-Z38qTUW6KPqq" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
   </div>

## Etapa 1: [Guia de montagem](https://youtu.be/rfTQoFCfnMc)

Antes da montagem:

- Leia atentamente as instruções a seguir para garantir uma montagem tranquila.
  1. Este kit inclui vários parafusos e peças de aparência semelhante. Verifique as especificações e a orientação antes de fixá-los.
  2. O vídeo foi gravado no início de abril. Pode haver pequenas atualizações, mas a montagem permanece a mesma. Considere as peças enviadas como referência definitiva.
  3. Os parafusos enviados têm trava-rosca aplicada. Use ferramentas adequadas ou uma parafusadeira elétrica (recomendada). Ajuste o torque para 3–6 kgf·cm para evitar espanar os parafusos. Se isso ocorrer, pare imediatamente e substitua ou realinhe o parafuso. Parafusos espanados com trava-rosca são difíceis de remover e podem danificar as peças.
  4. Garanta a segurança durante a montagem. Evite prender os dedos ou se ferir. Crianças devem ser supervisionadas.

  :::tip
  Lembrete: o parafuso D4 * 7 entre os motores 5 e 6 mostrado no vídeo de montagem não precisa ser instalado. Trata-se de um erro no vídeo. Se você comprou a versão para montagem própria do reBot Arm B601-DM, os 7 parafusos D4 * 7 são suficientes para concluir a montagem.
  :::

<div class="video-container">
<iframe width="900" height="600" src="https://www.youtube.com/embed/rfTQoFCfnMc?si=KkEfY0NePxC96Xdu" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

Vídeo tutorial de cabeamento:

<div class="video-container">
<iframe width="900" height="600" src="https://www.youtube.com/embed/vVxCOfu5ZCE" title="reBot-B601-DM Wiring" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### Instalação da garra flexível

<div class="video-container">
<iframe width="900" height="600" src="https://www.youtube.com/embed/y6GfyjJf9cA?si=fbkTdCW3nsamFYbE" title="Flexible gripper installation" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

## Conecte os braços

:::warning
**Aviso de segurança:**
Desligue a alimentação antes de conectar ou desconectar cabos JST, XT30 ou outros. Ligue a alimentação somente após confirmar que todos os cabos estão conectados corretamente.
O B601 RS e o B601 DM são semelhantes. Certifique-se de distingui-los.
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
  1. Prepare um cabo USB-C para conectar o braço ao computador (**ainda não o conecte ao computador; conecte-o quando chegar à vinculação da porta serial e procure dispositivos**).

* **Caminho de alimentação (braço -> adaptador de alimentação de 12 V 2 A -> régua de tomadas -> ligar)**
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

Use grampos tipo G para fixar o B601 DM a uma mesa estável e plana. Após fixá-lo, gire suavemente o braço para a esquerda e para a direita para confirmar que a base não se move.

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">4</span>
<div className="rebot-step-content">
      <h4>Conecte os cabos</h4>
      <p className="rebot-step-label">Etapa 4</p>

Se estiver instalando um módulo de descarga, vá para [Conecte o módulo de descarga](#módulo-de-descarga) para fazer as conexões do braço seguidor.

Para a conexão padrão sem módulo de descarga, desconecte a fonte de alimentação e siga os caminhos de sinal e alimentação abaixo.

* **Caminho de sinal (braço -> placa separadora de sinal e alimentação -> placa controladora USB-CAN -> computador)**
  1. Use um cabo XT30 2+2 para conectar o primeiro motor na parte inferior à placa separadora de sinal e alimentação.
  2. Use o cabo JST de 2 pinos para conectar a placa separadora de sinal e alimentação à placa controladora USB-CAN.
  3. Use o cabo JST de 3 pinos para conectar o primeiro motor na parte inferior à placa controladora USB-CAN (este é um cabo de depuração e pode permanecer desconectado).
  4. Prepare um cabo de dados USB-C para conectar a placa controladora USB-CAN ao computador (**ainda não o conecte ao computador; conecte-o quando chegar à vinculação da porta serial e procure dispositivos**).

* **Caminho de alimentação (braço -> placa separadora de sinal e alimentação -> adaptador de alimentação de 24 V -> tomada -> ligar)**
  1. Use um cabo XT30 2+2 para conectar o primeiro motor na parte inferior à placa separadora de sinal e alimentação.
  2. Conecte a placa separadora de sinal e alimentação ao **adaptador de alimentação de 24 V**.
  3. Conecte o adaptador de alimentação à tomada. Após confirmar que o braço está fixado, que os cabos estão conectados corretamente e que a área ao redor está desobstruída, ligue a alimentação.

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-dm/02-2-connect-follower-dm-en.webp" />
</div>

</div>
</section>

</div>

### Conecte o módulo de descarga (opcional) {#discharge-module}

Quando o braço desacelera, os motores devolvem energia à fonte de alimentação. O [módulo de descarga B601-DM](https://www.seeedstudio.com/Rebotic-Power-Discharge-Module-for-reBot-Arm-B601-DM-p-6988.html) dissipa essa energia por meio de um resistor de frenagem para reduzir o risco de desligamento por sobretensão.

:::warning
Desconecte a alimentação antes de conectar ou remover qualquer cabo. Use uma **fonte de 24 V e um módulo de descarga de 24 V** para o B601-DM. Os componentes de 48 V usados com o B601-RS são incompatíveis com o B601-DM.
:::

Retire o módulo da embalagem e localize os terminais de entrada de alimentação (**PWR IN**), saída para o braço (**PWR OUT**) e **CAN IN**. Mantenha os dois fios brancos do resistor de frenagem conectados a **R−** e **R+**.

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/ports.webp" alt="Power and signal input, arm output and CAN IN terminals on the discharge module" width={1440} height={1080} loading="lazy" style={{width: "100%", maxWidth: 560, height: "auto"}} />
</div>

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Prepare o cabo de 2 pinos e afrouxe os terminais</h4>
    <p className="rebot-step-label">Etapa 1</p>

Pegue no kit de cabos o **cabo de 2 pinos** com fios vermelho e preto e um conector em cada extremidade. Use uma chave de fenda para afrouxar os parafusos dos terminais **H** e **L** no conector **CAN IN** do módulo.

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge_dm/module-and-cable.webp" alt="24 V discharge module, braking resistor and red and black two-wire cable with a 2-pin plug at each end" width={750} height={1000} loading="lazy" style={{width: "100%", maxWidth: 360, height: "auto"}} />
</div>

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>Remova um conector e desencape os fios</h4>
    <p className="rebot-step-label">Etapa 2</p>

**Corte apenas um conector.** Mantenha o outro conector intacto para a placa controladora USB-CAN. Separe os fios vermelho e preto na extremidade cortada e remova um pequeno trecho do isolamento de cada fio.

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge_dm/cut-connector.webp" alt="Cutting off one of the two 2-pin plugs" width={750} height={563} loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge_dm/strip-wires.webp" alt="Stripped red and black wires with the 2-pin plug intact at the other end" width={750} height={563} loading="lazy" />
  </figure>
</div>

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>Conecte e fixe os fios CAN</h4>
    <p className="rebot-step-label">Etapa 3</p>

Siga as marcações em **CAN IN**. Insira o **fio vermelho em H** e o **fio preto em L**. Aperte os dois parafusos e puxe suavemente cada fio para garantir que esteja bem preso.

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge_dm/can-h-l.webp" alt="Red wire inserted into H and black wire into L on CAN IN" width={750} height={563} loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge_dm/secure-wires.webp" alt="Tightening the CAN IN terminal screws" width={750} height={563} loading="lazy" />
  </figure>
</div>

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">4</span>
  <div className="rebot-step-content">
    <h4>Conecte o cabo de alimentação de 24 V e o braço</h4>
    <p className="rebot-step-label">Etapa 4</p>

Mantenha a fonte desconectada da tomada. Conecte o cabo **XT30** da fonte de 24 V à entrada **PWR IN**. Use o cabo de alimentação e sinal **XT30 (2+2)** para conectar **PWR OUT** ao Motor 1 na base do braço.

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge_dm/xt30-input.webp" alt="XT30 plug from the 24 V supply connected to PWR IN" width={750} height={563} loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge_dm/xt30-output.webp" alt="XT30 (2+2) cable from the arm connected to PWR OUT" width={750} height={563} loading="lazy" />
  </figure>
</div>

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">5</span>
  <div className="rebot-step-content">
    <h4>Conecte a placa controladora USB-CAN</h4>
    <p className="rebot-step-label">Etapa 5</p>

Insira o **conector de 2 pinos** restante no **soquete de 2 pinos** da placa controladora USB-CAN. Verifique se o conector está totalmente encaixado, conforme mostrado abaixo.

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge_dm/usb-can-board.webp" alt="Remaining 2-pin plug connected to the DM USB-CAN driver board" width={750} height={1000} loading="lazy" style={{width: "100%", maxWidth: 360, height: "auto"}} />
</div>

  </div>
</section>
</div>

**Antes de ligar**, verifique se a tensão da fonte é compatível com o módulo e com o braço. Verifique as conexões de entrada e saída e confira se todos os conectores e terminais estão bem presos. Ligue a alimentação somente após fixar o braço e desobstruir sua área de trabalho. Mantenha a extremidade do cabo USB desconectada do computador até a vinculação da porta serial.

## Etapa 2: Redefina os IDs dos motores

:::tip
Ao montar o braço robótico, não se esqueça de conectar o chicote de cabos entre o Motor 1 e o Motor 2. A posição exata está destacada na imagem abaixo. Antes de mudar a conexão do cabo de 3 pinos, certifique-se de que o motor atual esteja desativado e a alimentação desconectada para evitar conexões com o equipamento energizado ou operações incorretas que possam causar parâmetros anormais no motor.

<div align="center">
    <img width={200}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/1to2_ID_set.jpg" />
</div>
:::

### AGENTE DE IA

:::tip
Esta seção está em versão beta. Observe as precauções de segurança durante o uso. Se as sugestões da IA forem diferentes desta documentação, siga este guia e solicite ajuda aos nossos engenheiros.
:::

Deixe um AGENTE DE IA ajudar você durante este processo. Copie o prompt abaixo para seu assistente de IA:

```text

Please follow the workflow in AGENTS.md (https://github.com/Welt-liu/reBot-B601-RS-Skills/blob/main/en/AGENTS.md) to help me initialize the robotic arm.

```

### Antes de redefinir os motores:

  Antes de configurar os parâmetros dos motores, observe os seguintes preparativos e regras de segurança:

- Compre 2 grampos de fixação (≥3 polegadas) e uma fonte de alimentação chaveada de 24 V e 15 A com saída XT30 (use uma marca confiável, sem produtos de qualidade inferior).
- Mantenha uma distância ≥1 m durante a depuração/operação.
- Não conecte nem desconecte o motor com a alimentação ligada; desligue a alimentação antes de conectar/desconectar a interface XT30 2+2.
- Não exceda a carga nem a velocidade; verifique a fiação e os elementos de fixação antes de iniciar; evite ambientes úmidos, com altas temperaturas ou empoeirados.
- Defina parâmetros adequados no programa e uma parada de emergência para evitar a perda de controle.
- **Siga rigorosamente estas regras. O vendedor não se responsabiliza por riscos ou responsabilidades decorrentes de operação ilegal ou erros pessoais.**

### Lista de preparação

#### Hardware

- [Braço robótico reBot Arm B601 DM × 1](https://www.seeedstudio.com/reBot-Arm-B601-DM-Bundle.html)
- [Placa adaptadora USB-CAN × 1](https://www.seeedstudio.com/DM-CAN-USB-Driver-Borad-p-6706.html)
- [Placa de separação de sinal e alimentação × 1](https://www.seeedstudio.com/XT30-2-2-Power-Separation-Board-p-6707.html)
- Grampos de marcenaria × 2
- Cabo USB-C × 1
- [Fonte de alimentação de 24 V e 15 A (saída XT30) × 1](https://www.seeedstudio.com/AC-DC-Power-Adapter-IEC-60320-C14-XT30-Female-24V-4-5A-1200mm-L190-W92-5-H36mm-p-6764.html)
- [Cabo de alimentação - EUA](https://www.seeedstudio.com/reServer-AC-US-p-5052.html) \  [Cabo de alimentação - UE](https://www.seeedstudio.com/reServer-AC-EU-p-5051.html)

#### Requisitos do computador

- Computador pessoal com inicialização dupla (Windows + Ubuntu / macOS)

#### Software

- [Link para download do software](https://github.com/dmBots/motor-debugging-tool)

#### Gravar o ID do motor e testar a habilitação

Configure o ID CAN e o ID mestre de cada motor de articulação de acordo com os parâmetros da tabela abaixo:

| Número do motor | Modelo do motor | ID CAN | ID mestre |
| :---: | :---: | :---: | :---: |
| Motor 1 | J4340P | 0x01 | 0x11 |
| Motor 2 | J4340P | 0x02 | 0x12 |
| Motor 3 | J4340P | 0x03 | 0x13 |
| Motor 4 | J4310 | 0x04 | 0x14 |
| Motor 5 | J4310 | 0x05 | 0x15 |
| Motor 6 | J4310 | 0x06 | 0x16 |
| Motor 7 | J4310 | 0x07 | 0x17 |

:::danger
A seguir, apresentamos um exemplo de operação usando o Motor 1. Certifique-se de que o ID CAN e o ID mestre de cada motor de articulação estejam configurados corretamente de acordo com a tabela acima.
:::
1.Abra o software de controle **DM_Tools**, selecione a porta COM USB correspondente e defina a taxa de transmissão como `921600`. Após a conexão bem-sucedida, as informações serão exibidas na interface `Serial`.

<div align="center">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/1_damiao_tool_en.png" width="800" />
</div>

2.Use o cabo de 3 pinos para conectar o Motor 1 à placa adaptadora USB-CAN.

3.Após a conexão, acesse a interface `Parameter Settings`. Clique em `Read Parameters` para obter os parâmetros atuais e, em seguida, defina `CAN ID` como `0x01` e `Master ID` como `0x11`.

4.Após a configuração, clique em `Write Parameters` para salvar os parâmetros.

<div align="center">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/2_damiao_tool_en.png" width="800" />
</div>

:::tip
O modo USB na caixa laranja à esquerda representa o método usado para ler e gravar os parâmetros do motor na página de configurações atual.
:::

5.Acesse a interface `Debug`. Após verificar se `CAN ID` e `Master ID` estão configurados corretamente, clique em `Enable`. A luz indicadora do motor ficará verde contínua, indicando que o motor está habilitado. O teste do Motor 1 está concluído.

<div align="center">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/3_damiao_tool_en.png" width="800" />
</div>

:::tip
Após o teste, lembre-se de clicar em `Disable` para desabilitar o motor.
:::

**Pontos de conexão do cabo de 3 pinos e indicação de habilitação de cada motor**

| Configuração do Motor 1 | Configuração do Motor 2 | Configuração do Motor 3 | Configuração do Motor 4 | Configuração do Motor 5 | Configuração do Motor 6 | Configuração do Motor 7 |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/1_ID_set.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/2_ID_set.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/3_ID_set.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/4_ID_set.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/5_ID_set.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/6_ID_set.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/7_ID_set.jpg" width="120" /> |

| Motor 1 habilitado | Motor 2 habilitado | Motor 3 habilitado | Motor 4 habilitado | Motor 5 habilitado | Motor 6 habilitado | Motor 7 habilitado |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/1_Enable.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/2_Enable.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/3_Enable.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/4_Enable.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/5_Enable.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/6_Enable.jpg" width="120" /> | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/7_Enable2.jpg" width="120" /> |

<div class="video-container">
<iframe width="900" height="600" src="https://www.youtube.com/embed/uXuzs1qmj6A?si=lfgXXlF1awhtnvaA" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

## Etapa 3: Use o MotorBridge para calibrar o braço e realizar a primeira execução

Esperamos que você tenha concluído a montagem do braço robótico, a inicialização do ponto zero, a configuração dos IDs dos motores e as demais etapas de preparação seguindo o vídeo. Agora você está pronto para começar a explorar a série de tutoriais e ferramentas que disponibilizamos.

:::tip

1. Explore nossa plataforma **MotorBridge**, uma solução completa que oferece suporte a uma lista crescente de motores, incluindo [Damiao](https://www.seeedstudio.com/DIP-Servo-Motor-24V-120RPM-Brushless-98-9mm-4P-L56-W56-H46mm-p-6660.html), [Robstride](https://www.seeedstudio.com/Robostride-00-Actuator-p-6664.html), [Hightorque](https://www.seeedstudio.com/Hightorque-HTDW-4438-30-NE-Gear-Motor-p-6482.html), [Myactuator](https://www.seeedstudio.com/Myactuator-X4-P36-Planetary-Actuator-p-6469.html), Hexfellow e outros. Ela também é compatível com braços robóticos continuamente atualizados, como o reBot. Projetada para iniciantes, a plataforma também oferece um SDK Python que implementa as mesmas funcionalidades para desenvolvedores.

2. Experimente os novos recursos e detalhes do MotorBridge para o braço robótico reBot, incluindo a definição do ponto zero com um clique, a gravação de parâmetros, o controle dos motores por arrastar e soltar na interface e uma interface integrada de visualização do modelo.

3. Esta ferramenta é totalmente compatível com os sistemas operacionais **Windows, Ubuntu e macOS**.

:::

Consulte o vídeo e o tutorial em texto. Antes de controlar o braço robótico, é necessário redefinir o ponto zero.

<div class="video-container">
<iframe width="900" height="600" src="https://www.youtube.com/embed/SI1PRQYkhdg?si=E0m7uTF4IhCVZYl_" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### Fluxo de configuração do software e calibração

Siga estas etapas na ordem para instalar o Miniforge e criar um ambiente Python isolado para o desenvolvimento com reBot.

<div className="rebot-step-flow">
<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">1</span>
<div className="rebot-step-content">
      <h4>Instalar o Miniforge</h4>
      <p className="rebot-step-label">Etapa 1</p>

Baixe e instale o Miniforge para seu sistema operacional:

<Tabs>
<TabItem value="Ubuntu" label="Ubuntu\Jetson\Raspberry Pi">

```bash
wget "https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-$(uname)-$(uname -m).sh"
bash Miniforge3-$(uname)-$(uname -m).sh
```

Durante a instalação, pressione <kbd>Enter</kbd> para continuar, digite `yes` para aceitar os termos e digite `yes` quando perguntado se deseja inicializar o Conda.

Reinicie o terminal e verifique a instalação com `conda --version`.

:::tip Se `conda` não for encontrado
Carregue o Miniforge e inicialize o Bash:

```bash
source ~/miniforge3/etc/profile.d/conda.sh
conda init bash
```

:::

</TabItem>
<TabItem value="macOS" label="macOS">

```bash
curl -L -O "https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-MacOSX-$(uname -m).sh"
bash Miniforge3-MacOSX-$(uname -m).sh
```

Durante a instalação, pressione <kbd>Enter</kbd> para continuar, digite `yes` para aceitar os termos e digite `yes` quando perguntado se deseja inicializar o Conda.

Reinicie o terminal e verifique a instalação com `conda --version`.

:::tip Se `conda` não for encontrado
Carregue o Miniforge e inicialize o Zsh, o shell padrão nas versões atuais do macOS:

```bash
source ~/miniforge3/etc/profile.d/conda.sh
conda init zsh
```

:::

</TabItem>
<TabItem value="windows" label="Windows">

Abra a [página de lançamentos do Miniforge](https://github.com/conda-forge/miniforge/releases), encontre a versão mais recente de `Miniforge3-Windows-x86_64.exe` e faça o download.

:::tip Inicialize o Conda para seu terminal
**Usuários do Git Bash:** Se `conda` não for encontrado, carregue o Conda primeiro:

```bash
# Temporary: replace <install_path> with the actual path
source <install_path>/etc/profile.d/conda.sh

# Permanent: add it to bashrc once
echo 'source <install_path>/etc/profile.d/conda.sh' >> ~/.bashrc
source ~/.bashrc
```

Para o PowerShell, inicialize o Conda com:

```bash
conda init powershell
```

:::

</TabItem>
</Tabs>

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">2</span>
<div className="rebot-step-content">
      <h4>Configuração do ambiente</h4>
      <p className="rebot-step-label">Etapa 2</p>

Crie um ambiente virtual com Python 3.12:

```
conda create -y -n rebot python=3.12
```

Em seguida, ative seu ambiente virtual. Você deve fazer isso sempre que abrir um terminal para usar o rebot:

```bash
conda activate rebot
```

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">3</span>
<div className="rebot-step-content">
      <h4>Instalar o Motorbridge</h4>
      <p className="rebot-step-label">Etapa 3</p>

:::tip

**Observação para usuários do macOS:**
Se você observar baixas taxas de quadros durante a teleoperação no macOS, a causa pode ser um driver WCH CH34x desatualizado. No **macOS 10.14 e versões posteriores**, o sistema inclui o driver integrado `AppleUSBCHC0M`. Você pode desinstalar o driver antigo e passar a usar o driver integrado do macOS, o que deve melhorar efetivamente as taxas de quadros.

:::

Após ativar o ambiente virtual do reBot, execute o seguinte comando para instalar o motorbridge:

```bash
pip install motorbridge
```

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">4</span>
<div className="rebot-step-content">
      <h4>Conectar o braço reBot</h4>
      <p className="rebot-step-label">Etapa 4</p>

Após conectar o braço robótico ao computador por um cabo USB e ligar sua fonte de alimentação, configure as permissões de acesso 666 para a porta serial. (Sistemas Windows não exigem configuração de permissões; você pode pular esta etapa.)

```bash
sudo chmod 666 /dev/ttyACM*
```

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">5</span>
<div className="rebot-step-content">
      <h4>Iniciar o MotorBridge</h4>
      <p className="rebot-step-label">Etapa 5</p>

Abra o endereço [motorbridge-studio](https://motorbridge.github.io/motorbridge-studio/) no navegador, clique na opção Help, copie o comando correspondente ao seu sistema operacional e à sua placa controladora, verifique o endereço IP e o número da porta e pressione Enter no terminal para executá-lo.

Por exemplo, no Windows:

```bash
motorbridge-gateway -- --bind 127.0.0.1:9002 --vendor damiao --transport dm-serial --serial-port COM3 --serial-baud 921600 --model 4340P --motor-id 0x01 --feedback-id 0x11 --dt-ms 20
```

  <div align="center">
      <img width={800}
      src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/motorbridge_help.png" />
  </div>

</div>
</section>
</div>

</div>

## Perguntas frequentes

### 1. Um ruído anormal alto ocorre imediatamente após a partida do motor

- Esse problema geralmente ocorre quando a calibração de parâmetros é acionada acidentalmente durante a configuração do ID, sobrescrevendo parâmetros predefinidos de fábrica, como a inércia do motor. Use o **DMTool-v2.1.9.4.exe (somente para Windows)**, disponível em:
https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/DMTool-v2.1.9.4.exe
Exporte todos os parâmetros de um motor intacto do mesmo modelo pelo software de controle, importe esses parâmetros para a unidade com defeito, atualize o ID CAN correspondente, salve os parâmetros gravados e prossiga com a calibração do ponto zero.

<div align="center">
    <img width={400}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/csbd_en.png" />
</div>

<div align="center">
    <img width={400}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/fix_param_en.png" />
</div>

[Parâmetros padrão do DM4310](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/DM4310_Default_Parameters.txt)
[Parâmetros padrão do DM4340P](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/DM4340P_Default_Parameters.txt)

### 2. Todos os motores compartilham IDs CAN idênticos

- Ao realizar a calibração do ponto zero pelo **DMTool-v2.1.9.4.exe (somente para Windows)**, evite clicar nos botões Read ou Set ao lado do campo de ID CAN. A interface de depuração se comunica pelo barramento CAN; clicar em Set fará com que todos os motores conectados ao CANBUS recebam o mesmo ID CAN.
