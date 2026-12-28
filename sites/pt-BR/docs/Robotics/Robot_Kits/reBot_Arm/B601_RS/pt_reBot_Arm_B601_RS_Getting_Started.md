---
description: Este guia ajudará você a começar a usar o reBot Arm B601-RS, incluindo opções de compra, montagem, calibração e configuração de software.
title: Guia rápido do B601-RS
keywords:
  - reBot
  - B601-DM
  - B601-RS
  - Braço robótico
  - Robô
  - Lerobot
  - Pinocchio
  - 6 graus de liberdade
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp
slug: /rebot_b601_rs_getting_started
translation:
  skip: [zh-CN]
last_update:
  date: 2026-08-17
  author: LiuJunjie
createdAt: '2026-05-26'
updatedAt: '2026-10-30'
url: https://wiki.seeedstudio.com/pt-br/rebot_b601_rs_getting_started/
---

import '/src/css/rebot-wiki-style.css';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';

# Guia rápido do reBot Arm B601-RS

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
    <img src="https://img.shields.io/badge/Python-3.10+-blue.svg" alt="Python Version" />
    <img src="https://img.shields.io/badge/Platform-Linux%20%7C%20Ubuntu-orange.svg" alt="Platform" />
    <img src="https://img.shields.io/badge/Framework-Pinocchio-yellow.svg" alt="Pinocchio" />
</p>

<p align="center">
  <strong>Braço robótico de 6 graus de liberdade · Suporte a vários motores · Solucionador de cinemática · Planejamento de trajetória · Totalmente de código aberto</strong>
</p>

<div align="center">
  O projeto reBot Arm é de código aberto no [GitHub](https://github.com/Seeed-Projects/reBot-DevArm)—visite o repositório e dê uma estrela! O repositório contém a lista completa de materiais. Este guia ajudará você a começar a usar o B601-RS, da montagem à operação.
</div>

<GitHubStarButton owner="Seeed-Projects" repo="reBot-DevArm" />

## Introdução ao projeto

**reBot-DevArm (reBot Arm B601 DM e reBot Arm B601 RS)** é um projeto de braço robótico dedicado a facilitar o aprendizado de inteligência incorporada. Nosso foco é o **"verdadeiro código aberto"** — não apenas o código: disponibilizamos abertamente todos os itens a seguir, sem restrições:

- 🦾 **Braços robóticos de código aberto com duas versões de motor**: Fornecemos todos os arquivos de código aberto para as versões com motores RoboStride e Damiao, que têm a mesma aparência.
- 🛠️ **Projetos de hardware**: Arquivos-fonte das peças de chapa metálica e das peças impressas em 3D.
- 🔩 **BOM (lista de materiais)**: Detalhada até a especificação e o link de compra de cada parafuso.
- 💻 **Software e algoritmos**: SDK Python, ROS1/2, Isaac Sim, LeRobot etc.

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

1. O braço robótico não é enviado com uma fonte de alimentação / não inclui uma fonte de alimentação por padrão. Você pode conectar uma bateria por conta própria ou adquirir nossa [fonte de alimentação MeanWell de 48 V e 12,5 A](https://www.seeedstudio.com/Power-Adapter-Kit-for-reBot-Arm-B601-RS-p-6873.html) de código aberto ou pela [Amazon](https://www.amazon.com/LRS-600-48-Switching-Upgrade-Version-SE-600-48/dp/B0BV5XFYNS/ref=sr_1_1?crid=2MK5Y1UI66CW9&dib=eyJ2IjoiMSJ9.FAt8rrpVeLIbeU2px5Bpe3WU2xsHpE3Kw1Fc6ZdPBFrIpRsaASOwU1dL9jPUNnpXO5u67hvlSXTsKCXH7jehZ8VWfiSFbcHmsVhJY_ua86iPUltJFeWlT9LIXphFER27jHWGnaJb2NdRIpPBMVdae8qgIllUI1J-Q8pZranpyjkkiJP2RmiEdhUBXTvvH3-vhk8z2uhf7BJrGW7hjRbjyCO7WHwwBQ3tMcnEKwto2doy9qus35djHRzODSFPbMuiA66PdgPuib4VL1aQghehDEiceMIpTUiCHHeRHfpB71M._yrosm8mVfpUq-5PjNTLSaYPgv8Dot6YbQTaGULjlLQ&dib_tag=se&keywords=LRS-600-48&qid=1781762081&s=electronics&sprefix=lrs-600-48%2Celectronics%2C351&sr=1-1). Não compre fontes de alimentação de fabricantes sem marca ou por canais não confiáveis. Quaisquer riscos ou consequências decorrentes serão de responsabilidade do usuário.

Se a tensão da sua rede elétrica for 220 V, ajuste a chave seletora de tensão na lateral da fonte de alimentação para 230 V. Se a tensão da sua rede elétrica for 110 V, ajuste-a para 115 V.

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
    <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/0/100054289-gallery-6.jpg" alt="MeanWell power adapter for reBot Arm B601-RS" />
  </figure>
</div>

### Monte a fonte de alimentação

Se você tem experiência na montagem de fontes de alimentação, consulte o projeto do gabinete, as instruções e a BOM da fonte de 48 V do B601-RS no [repositório do GitHub](https://github.com/LAN-GER/reBot-DevArm/tree/main/hardware/reBot_B601_RS).

Vídeo de referência para a montagem:

   <div class="video-container">
     <iframe width="900" height="600" src="https://www.youtube.com/embed/5GitUWT9gx0?si=I_dnd2bSNHbB95BW" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
   </div>

## Guia de montagem

<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">1</span>
<div className="rebot-step-content">
      <h4>Monte o reBot Arm</h4>
      <p className="rebot-step-label">Etapa 1</p>

<Tabs>
<TabItem value="unassembled" label="Versão desmontada">

<div class="video-container">
  <iframe width="900" height="600" src="https://www.youtube.com/embed/Bv60NPO0TRo?list=PLpH_4mf13-A38iXew5DxqswGLjPQ0BflR&amp;index=6" title="reBot Arm B601-RS assembly video" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

- Antes da montagem, leia atentamente as instruções a seguir. Para garantir uma montagem tranquila e uma experiência prática completa, tenha paciência, mantenha o foco e siga sempre estes pontos importantes:
  1. Este kit inclui vários parafusos e peças estruturais, alguns dos quais são semelhantes. Verifique cuidadosamente as especificações dos parafusos e os modelos das peças e confirme a orientação de instalação antes de fixá-los.
  2. O vídeo foi gravado no início de abril. Pode haver pequenos ajustes nas peças posteriormente, mas isso não afeta a qualidade da montagem ao seguir o vídeo. As peças finais são as efetivamente enviadas.
  3. Para facilitar a instalação e a remoção dos parafusos, a BOM de código aberto especifica parafusos padrão. No entanto, os parafusos enviados com o kit têm trava-rosca aplicada. Você também pode usar suas próprias ferramentas de preferência ou uma parafusadeira elétrica (é altamente recomendável ter uma à disposição). Se usar uma ferramenta elétrica, ajuste o torque para um nível baixo a médio (3–6 kgf·cm) para evitar torque excessivo que possa espanar os parafusos, causando danos irreversíveis que impeçam a remoção das peças. Ao primeiro sinal de que um parafuso está espanando, substitua-o imediatamente ou realinhe-o e tente novamente. Parafusos com trava-rosca espanados não podem ser removidos com um extrator de parafusos e inutilizarão a peça inteira. Portanto, proceda com cuidado.
  4. Priorize a segurança durante a montagem para evitar prender os dedos ou sofrer lesões por esmagamento. Crianças devem realizar este projeto acompanhadas por um dos pais ou responsável.

</TabItem>
<TabItem value="assembled" label="Versão montada">

Conecte os cabos do braço robótico e use o MotorBridge Studio para gravar os parâmetros dos motores e definir a posição zero.

Para esta etapa, consulte o vídeo abaixo sobre a abertura da embalagem e os primeiros passos com o reBot Arm B601-RS.

Conecte o Motor 1 e o Motor 2 conforme mostrado abaixo.

<div align="center">
  <img width={400} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS_m1m2_c.jpg" alt="Connect Motor 1 and Motor 2 on the reBot Arm B601-RS" />
</div>

Se você planeja usar um módulo de descarga, consulte primeiro as [instruções de conexão do módulo de descarga](#módulo-de-descarga). O diagrama abaixo mostra a configuração padrão sem o módulo.

Em seguida, conecte o módulo USB para CAN, a placa divisora de alimentação e sinal, o cabo de alimentação XT30 e o cabo XT30 2+2 conforme mostrado abaixo e ajuste a chave DIP do PCAN para **120R**. Conecte a outra extremidade do cabo XT30 2+2 ao Motor 1 e conecte o cabo de alimentação à fonte de 48 V.

<div align="center">
  <img width={400} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rs_connecting_cable.jpg" alt="Connect the USB-to-CAN module and power cables to the reBot Arm B601-RS" />
</div>

</TabItem>
</Tabs>

</div>
</section>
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

Use grampos de marcenaria para fixar o reBot Arm 102 a uma mesa plana. Empurre suavemente a base para confirmar que ela não se move.

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">2</span>
<div className="rebot-step-content">
      <h4>Conecte os cabos</h4>
      <p className="rebot-step-label">Etapa 2</p>

As conexões consistem em dois caminhos:

* **Caminho do sinal (braço -> cabo USB-C -> computador)**
  1. Prepare um cabo USB-C para conectar o braço ao computador (**não o conecte ao computador ainda; conecte-o quando chegar à vinculação da porta serial e procure dispositivos**).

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

Use grampos tipo C para fixar o B601 RS a uma mesa plana. Gire suavemente o braço para a esquerda e para a direita para confirmar que a base não se move.

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">5</span>
<div className="rebot-step-content">
      <h4>Conecte os cabos</h4>
      <p className="rebot-step-label">Etapa 5</p>

Se estiver instalando um módulo de descarga, vá para [Conecte o módulo de descarga](#módulo-de-descarga) para fazer as conexões do braço seguidor. Ajuste a chave DIP do PCAN para **120R**.

Para a conexão padrão sem módulo de descarga, desconecte a fonte de alimentação e siga os caminhos de sinal e alimentação abaixo.

* **Caminho do sinal (braço -> placa separadora de sinal -> USB-CAN -> computador)**
  1. Use um cabo XT30 2+2 para conectar a base do braço ao módulo separador de sinal.
  2. Corte o cabo de 2 pinos. Conecte uma extremidade ao módulo separador de sinal; conecte o fio vermelho da outra extremidade ao H no USB-CAN e o fio preto ao L.
  3. Conecte uma extremidade do USB-CAN ao computador por meio do cabo de extensão USB (**não o conecte ao computador ainda; conecte-o quando a vinculação da porta serial estiver pronta e procure dispositivos**).

* **Caminho da alimentação (braço -> placa separadora de sinal -> fonte de alimentação de 48 V 12,5 A -> tomada)**
  1. Use um cabo XT30 2+2 para conectar a base do braço ao módulo separador de sinal.
  2. Use o cabo de alimentação XT30 para conectar o módulo separador de sinal à fonte de alimentação de 48 V 12,5 A.
  3. Conecte a fonte de alimentação à tomada. Após confirmar que o braço está fixo, que os cabos estão conectados corretamente e que a área ao redor está desobstruída, ligue a alimentação.

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-rs/02-2-connect-follower-rs-en.webp" />
</div>


---

Você deve ter concluído a preparação preliminar para a montagem do braço robótico seguindo o vídeo. Em seguida, apresentaremos as etapas para gravar os IDs dos motores e calibrar o braço robótico.

Consulte o vídeo e o tutorial em texto. Antes de controlar o braço robótico, é necessário redefinir o ponto zero novamente.

<div class="video-container">
<iframe width="900" height="600" src="https://www.youtube.com/embed/llSa6qn3yrY?si=hMuZKVDY9yqx3qHx" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

</div>
</section>

</div>

### Conecte o módulo de descarga (opcional) {#discharge-module}

Quando o braço desacelera, os motores devolvem energia à fonte de alimentação. O [módulo de descarga B601-RS](https://www.seeedstudio.com/Rebotic-Bleeder-Module-for-reBot-Arm-B601-RS-p-6987.html) dissipa essa energia por meio de um resistor de frenagem para reduzir o risco de desligamento por sobretensão.

:::warning
Desconecte a alimentação antes de conectar ou remover qualquer cabo. Use uma **fonte de 48 V e um módulo de descarga de 48 V** para o B601-RS. As fotos mostram a versão de **24 V** apenas para identificação das portas. Nunca conecte o módulo de 24 V a uma fonte de 48 V.
:::

Retire o módulo da embalagem e localize os terminais de entrada de alimentação (**PWR IN**), saída para o braço (**PWR OUT**) e **CAN IN**. Deixe os dois fios brancos do resistor de frenagem conectados a **R−** e **R+**.

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/ports.webp" alt="Power and signal input, arm output and CAN IN terminals on the discharge module" width={1440} height={1080} loading="lazy" style={{width: "100%", maxWidth: 560, height: "auto"}} />
</div>

Escolha um método de conexão. Conecte diretamente se o adaptador PCAN tiver terminais **H** e **L**. Para manter a placa separadora de sinal e alimentação, verifique se a entrada do módulo está identificada como **SIG IN** e aceita um conector **XT30 (2+2)**. Você precisará de um cabo adicional com conectores retos nas duas extremidades.

<Tabs>

<TabItem value="pcan" label="Diretamente ao PCAN">

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Insira os fios CAN</h4>
    <p className="rebot-step-label">Etapa 1</p>

Pegue os dois fios pretos isolados do kit de cabos. Solte os parafusos **H** e **L** do **CAN IN** com uma chave de fenda. Insira um fio em cada terminal. Identifique as extremidades livres como H e L para diferenciá-las.

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/loosen-can.webp" alt="Loosening the CAN IN terminal screws" width={1440} height={1080} loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/can-wires.webp" alt="Black wires inserted into the H and L terminals" width={1440} height={1080} loading="lazy" />
  </figure>
</div>

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>Fixe os fios e conecte o adaptador PCAN</h4>
    <p className="rebot-step-label">Etapa 2</p>

Aperte os dois parafusos e puxe suavemente cada fio para verificar se está bem preso. Conecte as extremidades livres ao adaptador PCAN, ligando **H a H** e **L a L**.

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/secure-can.webp" alt="Tightening the H and L terminal screws" width={1440} height={1080} loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/pcan.webp" alt="Two black signal wires between CAN IN and the PCAN adapter" width={1440} height={1080} loading="lazy" />
  </figure>
</div>

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>Conecte os cabos de alimentação e do braço</h4>
    <p className="rebot-step-label">Etapa 3</p>

Com a alimentação ainda desconectada, conecte o cabo de alimentação **XT30** ao **PWR IN**. Conecte o **PWR OUT** ao motor 1 na base do braço com um cabo de alimentação e sinal **XT30 (2+2)**.

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/xt30-input.webp" alt="XT30 power plug entering PWR IN" width={1440} height={1080} loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/direct-wiring.webp" alt="Completed direct connections from the PCAN adapter, supply and arm to the module" width={1440} height={1080} loading="lazy" />
  </figure>
</div>

  </div>
</section>
</div>

</TabItem>

<TabItem value="splitter" label="Com placa separadora">

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Prepare dois cabos de alimentação e sinal</h4>
    <p className="rebot-step-label">Etapa 1</p>

Use dois cabos **XT30 (2+2)** com conectores retos nas duas extremidades. Com a alimentação desligada, conecte a fonte de alimentação e o adaptador USB-CAN à placa conforme mostrado nas instruções de conexão padrão acima. Se já houver um cabo conectando a placa ao braço, desconecte-o do braço e reutilize-o na próxima etapa.

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/straight-cables.webp" alt="Two XT30 (2+2) cables with straight connectors at both ends" width={1440} height={1080} loading="lazy" style={{width: "100%", maxWidth: 560, height: "auto"}} />
</div>

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>Conecte a placa à entrada do módulo</h4>
    <p className="rebot-step-label">Etapa 2</p>

Conecte o primeiro cabo da saída **XT30 (2+2)** na placa à **PWR IN / SIG IN** no módulo. Esse cabo transporta tanto a alimentação quanto os sinais CAN. Deixe os terminais de parafuso **CAN IN** sem conexão.

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/board-input.webp" alt="First cable plugged into PWR IN / SIG IN on the module" width={750} height={563} loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/splitter.webp" alt="Other end of the first cable connected to the splitter board output" width={750} height={563} loading="lazy" />
  </figure>
</div>

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>Conecte a saída do módulo ao braço</h4>
    <p className="rebot-step-label">Etapa 3</p>

Conecte o segundo cabo da **PWR OUT** ao motor 1 na base do braço. Acompanhe os cabos para confirmar a ordem **placa divisora → módulo de descarga → braço**.

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/board-wiring.webp" alt="Discharge module wired between the splitter board and the arm base" width={750} height={563} loading="lazy" style={{width: "100%", maxWidth: 560, height: "auto"}} />
</div>

  </div>
</section>
</div>

</TabItem>

</Tabs>

**Antes de ligar**, verifique se a tensão da fonte é compatível com o módulo e com o braço. Confira as conexões de entrada e saída e verifique se todos os conectores e terminais estão firmes. Ligue o equipamento somente após fixar o braço e desobstruir sua área de trabalho. Deixe a extremidade do cabo USB que se conecta ao computador desconectada até a vinculação da porta serial.

## Use o MotorBridge para calibrar o braço e realizar a primeira execução

:::tip

1. Explore nossa plataforma **MotorBridge**. Essa solução completa oferece suporte a uma variedade crescente de motores, incluindo [Damiao](https://www.seeedstudio.com/DIP-Servo-Motor-24V-120RPM-Brushless-98-9mm-4P-L56-W56-H46mm-p-6660.html), [RobStride](https://www.seeedstudio.com/Robostride-00-Actuator-p-6664.html), [HighTorque](https://www.seeedstudio.com/Hightorque-HTDW-4438-30-NE-Gear-Motor-p-6482.html), [MyActuator](https://www.seeedstudio.com/Myactuator-X4-P36-Planetary-Actuator-p-6469.html), Hexfellow e braços robóticos continuamente atualizados, como o reBot. Ela é acessível para iniciantes e oferece aos desenvolvedores um SDK Python com os mesmos recursos da interface web.

2. Os recursos do MotorBridge adaptados ao reBot incluem calibração de zero com um clique, gravação de parâmetros, controle de motores por arrastar e soltar e visualização integrada do modelo.

3. O MotorBridge é compatível com **Windows, Ubuntu e macOS**.

:::

:::tip

1. Máquinas virtuais não oferecem desempenho suficiente para uma operação confiável da demonstração e podem causar problemas de configuração. Sempre que possível, use uma máquina física com Ubuntu.

   Recomendamos instalar o **Ubuntu 24.04 LTS**.

2. (Beta) Você pode pedir a um agente que inicialize o braço robótico. Envie a ele o seguinte prompt:

```text
Please follow the process in AGENTS.md (https://github.com/Welt-liu/reBot-B601-Agent-Guide/blob/main/en/AGENTS.md) to help the user complete the initialization of a new robotic arm.
```

Se você comprou um kit pré-montado, informe ao agente durante a etapa de identificação dos motores: "Comprei um kit pré-montado. Faça a varredura dos motores 1 a 7 e verifique se estão on-line. Não regrave os IDs dos motores."

3. O agente grava os IDs dos motores por meio de comandos da CLI, enquanto este Wiki usa a interface web. Ambos os métodos funcionam.

:::

### Fluxo de configuração do software e calibração

Siga estas etapas na ordem para instalar o Miniforge e criar um ambiente Python isolado para o desenvolvimento com o reBot.

<div className="rebot-step-flow">
<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">1</span>
<div className="rebot-step-content">
      <h4>Instale o Miniforge</h4>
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

Abra a [página de versões do Miniforge](https://github.com/conda-forge/miniforge/releases), encontre o `Miniforge3-Windows-x86_64.exe` mais recente e baixe-o.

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
      <h4>Desative a ativação automática do ambiente base (opcional)</h4>
      <p className="rebot-step-label">Etapa 2</p>

Depois que o Miniforge inicializa o Conda, cada novo terminal ativa automaticamente o ambiente `(base)`. Se preferir iniciar no ambiente do sistema, desative a ativação automática do ambiente base:

```bash
conda config --set auto_activate_base false
```

**Verifique:** Feche o terminal atual e abra um novo. O prefixo `(base)` não deve mais aparecer. Ative o ambiente reBot manualmente quando necessário com `conda activate rebot`.

**Restaure o padrão:** Execute `conda config --set auto_activate_base true` para ativar novamente a ativação automática do ambiente base.

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">3</span>
<div className="rebot-step-content">
      <h4>Crie o ambiente Python</h4>
      <p className="rebot-step-label">Etapa 3</p>

Crie o ambiente Python 3.12:

```bash
conda create -y -n rebot python=3.12
```

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">4</span>
<div className="rebot-step-content">
      <h4>Ative o ambiente</h4>
      <p className="rebot-step-label">Etapa 4</p>

Execute este comando sempre que abrir um novo terminal para o reBot:

```bash
conda activate rebot
```

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">5</span>
<div className="rebot-step-content">
      <h4>Instale o Motorbridge</h4>
      <p className="rebot-step-label">Etapa 5</p>

Após ativar o ambiente virtual do reBot, execute o seguinte comando para instalar o motorbridge:

:::tip Observação para usuários do macOS
Se você observar baixas taxas de quadros durante a teleoperação no macOS, isso pode ser causado por uma versão desatualizada do driver WCH CH34x. Para o **macOS 10.14 e versões posteriores**, o sistema inclui o driver integrado `AppleUSBCHC0M`. Você pode desinstalar o driver antigo e passar a usar o driver integrado do macOS, o que deve melhorar efetivamente as taxas de quadros.
:::

```bash
pip install motorbridge
```

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">6</span>
<div className="rebot-step-content">
      <h4>Configure o PCAN-USB</h4>
      <p className="rebot-step-label">Etapa 6</p>

Configure o dispositivo PCAN-USB para operar no barramento CAN a 1 Mbps para a comunicação com o braço robótico.

<Tabs>
<TabItem value="Ubuntu" label="Ubuntu\Raspberry Pi">

```bash
# The kit includes PCAN-USB, which should normally show up as can0 or can1
sudo modprobe peak_usb
ip -br link

# If can0 appears, set the bitrate
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can0 up
```

:::tip Atenção
Se o dispositivo PCAN estiver com o firmware incorreto após a instalação do driver, expanda a seção abaixo, baixe o firmware PCAN e siga as etapas de recuperação.
:::

<details className="rebot-demo-details">
<summary>Download do firmware PCAN e etapas de reparo do driver - Ubuntu</summary>

Usuários do Ubuntu, consultem este guia

1.> 📦 [Clique para baixar USB2CAN.zip](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/USB2CAN.zip)

2.Altere o USB2CAN para BOOT

3.Extraia o USB2CAN.zip da etapa 1 e coloque flash_pcan_ubuntu.sh e pcan_canable_hw.bin (de dentro do USB2CAN.zip) no mesmo diretório

[Clique para baixar flash_pcan_ubuntu.sh](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/flash_pcan_ubuntu.sh)

Se estiver transferindo de outro computador (por exemplo, scp):

```text
scp flash_pcan_ubuntu.sh pcan_canable_hw.bin seeed@your_Ubuntu_IP:~/Downloads/
```

Ou simplesmente copie os arquivos para um pendrive e conecte-o à máquina Ubuntu — desde que os arquivos estejam em ~/Downloads, no diretório atual ou em /tmp, o script os encontrará automaticamente.

4.Execute:

```text
bash flash_pcan_ubuntu.sh
```

Digite sua senha e aguarde a conclusão

Após a conclusão, volte para "120R"

Desconecte e reconecte o USB.

</details>

</TabItem>

<TabItem value="Jetson" label="Jetson">

Baixe o arquivo: [peak-linux-driver-9.2.0.tar.gz](https://www.peak-system.com/quick/PCAN-Linux-Driver?_gl=1*1shem7p*_up*MQ..*_gs*MQ..&gclid=CjwKCAjwj7HTBhBiEiwA8s35OkNgKcwSr95URUncy5ADLlO-AjdZSFxtqTgof7UY2-LgkXWyoHMX3RoC0i4QAvD_BwE&gbraid=0AAAAAD_YjBa3gnuD4t8dG6dxnFEdZOcTz)

- Remova o brltty
No Jetson, o brltty pode ocupar a porta serial USB usada pelo dispositivo líder. Remova-o primeiro:

```bash
sudo apt remove -y brltty
```

- Instale as dependências

```bash
sudo apt update
sudo apt install -y \
    build-essential \
    gcc \
    g++ \
    make \
    libpopt-dev \
    can-utils \
    ethtool
```

Verifique se o diretório de cabeçalhos do kernel atual existe:

```bash
ls -l /lib/modules/$(uname -r)/build
```

- Compile o driver PEAK SocketCAN
Baixe e extraia o PEAK Linux Driver 9.2.0 e, em seguida, acesse o diretório de código-fonte:

```bash
tar -xvf peak-linux-driver-9.2.0.tar.gz
cd ~/peak-linux-driver-9.2.0
```

Limpe os artefatos de compilações anteriores:

```bash
make clean
```

Compile no modo netdev:

```bash
make netdev
```

O modo netdev registra o PCAN-USB como uma interface de rede Linux SocketCAN.
**Não** use apenas `make`. O comando `make` sem opções compila no modo chardev, enquanto o LeRobot e o motorbridge-cli dependem de interfaces SocketCAN.

- Instale e carregue o driver
Instale o driver:

```bash
sudo make install
sudo depmod -a
```

Carregue o módulo pcan do kernel:

```bash
sudo modprobe pcan
```

Ative o carregamento automático na inicialização:

```bash
echo pcan | sudo tee /etc/modules-load.d/pcan.conf
```

Confirme se o driver está carregado:

```bash
ip -br link | grep can
```

Saída esperada:

```
can0             DOWN           <NOARP,ECHO>
can1             DOWN           <NOARP,ECHO>
.....
```

- Descubra qual interface PCAN corresponde ao seu braço robótico

```bash
for i in /sys/class/net/can*; do [ "$(basename "$(readlink -f "$i/device/driver" 2>/dev/null)")" = "pcan" ] && basename "$i"; done
```

As interfaces listadas aqui são dispositivos PEAK PCAN-USB, por exemplo:

```
can2
```

- Torne o comando `pcan_refresh` persistente
As variáveis de ambiente do Linux não persistem após a reinicialização, e a numeração das interfaces PCAN pode mudar. Uma abordagem mais confiável é definir permanentemente uma função de atualização e executá-la após abrir um terminal.

Adicione a função ao final de `~/.bashrc`:

```bash
grep -q '^pcan_refresh()' ~/.bashrc || cat >> ~/.bashrc <<'EOF'

pcan_refresh() {
    local iface
    iface=$(sudo setup-pcan-if) || return 1
    export PCAN_IF="$iface"
    echo "PCAN_IF=$PCAN_IF"
}
EOF
```

```bash
source ~/.bashrc
```

Execute isto após reiniciar ou reconectar o PCAN-USB:

```bash
pcan_refresh
```

Em caso de sucesso, a saída será:

```
PCAN_IF=can1
```

Use `$PCAN_IF` em todos os comandos seguintes em vez de definir `can1` ou `can2` diretamente.

```bash
sudo modprobe peak_usb
ip -br link

# If $PCAN_IF appears, set the bitrate
sudo ip link set $PCAN_IF down 2>/dev/null
sudo ip link set $PCAN_IF type can bitrate 1000000 restart-ms 100
sudo ip link set $PCAN_IF up
```

</TabItem>
<TabItem value="macos" label="macOS">

Se não for possível carregar `libPCBUSB.dylib`, instale primeiro o PCBUSB:

```zsh
curl -L -o macOS_Library_for_PCANUSB_v0.13.tar.gz \
  https://raw.githubusercontent.com/tianrking/motorbridge/main/third_party/pcan/macos/macOS_Library_for_PCANUSB_v0.13.tar.gz
tar -xzf macOS_Library_for_PCANUSB_v0.13.tar.gz
cd PCBUSB
sudo ./install.sh
```

O `install.sh` cria apenas `libPCBUSB.dylib`. O carregador nativo do motorbridge usa `dlopen` com o nome simples `PCBUSB`, portanto adicione este link simbólico. Sem ele, a conexão do braço falha com `load PCBUSB failed`, mesmo que uma verificação de `libPCBUSB.dylib` com ctypes seja bem-sucedida:

```zsh
sudo ln -sf /usr/local/lib/libPCBUSB.dylib /usr/local/lib/PCBUSB
```

Configure `DYLD_FALLBACK_LIBRARY_PATH` para que o motorbridge-gateway encontre o PCBUSB em tempo de execução. Prefira FALLBACK a `DYLD_LIBRARY_PATH`: esta última substitui a ordem de busca padrão do dyld para todo o processo e pode causar falhas em outros softwares. Crie um script de ativação no ambiente conda para que ele entre em vigor automaticamente sempre que você executar `conda activate rebot`:

```bash
mkdir -p "$CONDA_PREFIX/etc/conda/activate.d"
cat > "$CONDA_PREFIX/etc/conda/activate.d/env_vars.sh" << 'EOF'
export DYLD_FALLBACK_LIBRARY_PATH="/usr/local/lib${DYLD_FALLBACK_LIBRARY_PATH:+:$DYLD_FALLBACK_LIBRARY_PATH}"
EOF

echo $DYLD_FALLBACK_LIBRARY_PATH
```

Opcional, sem sudo (máquinas compartilhadas): instale em `~/.local/lib`. Se você tiver a árvore de código-fonte do motorbridge:

```bash
./scripts/setup_pcbusb_macos.sh --user-local
ln -sf "$HOME/.local/lib/libPCBUSB.dylib" "$HOME/.local/lib/PCBUSB"
```

Configure o script de ativação do conda para apontar para `$HOME/.local/lib` em vez de `/usr/local/lib`.

Verifique se está pronto. Primeiro, conecte o adaptador PCAN. `ctypes.CDLL('libPCBUSB.dylib')` não é uma verificação válida em tempo de execução — o motorbridge nunca carrega esse nome.

```zsh
# Check Python package and CLI are ready
python3 -c "import motorbridge; print('motorbridge OK')"
motorbridge-cli --help

# Native loader dlopens the bare name PCBUSB
python3 -c "import ctypes; ctypes.CDLL('PCBUSB'); print('PCBUSB load OK')"

# Real runtime check (can0 maps to PCAN_USBBUS1 on macOS)
motorbridge-cli scan --vendor robstride --channel can0 --start-id 1 --end-id 7 --timeout-ms 300
```

:::tip Atenção
Se o dispositivo PCAN estiver com o firmware incorreto após a instalação do driver, expanda a seção abaixo, baixe o firmware PCAN e siga as etapas de recuperação.
:::

<details className="rebot-demo-details">
<summary>Download do firmware PCAN &amp; etapas de reparo do driver - macOS</summary>

Usuários de Mac, consultem este guia

1.> 📦 [Clique para baixar USB2CAN.zip](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/USB2CAN.zip)

2.Altere o USB2CAN para BOOT

3.Extraia o USB2CAN.zip da etapa 1 e coloque flash_pcan_mac.sh e pcan_canable_hw.bin (de dentro de USB2CAN.zip) no mesmo diretório

[Clique para baixar flash_pcan_mac.sh](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/flash_pcan_mac.sh)

Se estiver transferindo de outro computador (por exemplo, via scp):

```text
scp flash_pcan_mac.sh pcan_canable_hw.bin seeed@your_MAC_IP:~/Downloads/
```

Ou simplesmente copie os arquivos para um pendrive e conecte-o ao Mac — desde que os arquivos estejam em ~/Downloads, no diretório atual ou em /tmp, o script os encontrará automaticamente.

4.Execute:

```text
bash /Users/"your_username"/Downloads/flash_pcan_mac.sh "/Users/"your_username"/Downloads/pcan_canable_hw.bin"
```

O comando acima pressupõe que os arquivos estejam na pasta Downloads do Mac; ajuste-o de acordo com o caminho real

Digite sua senha e aguarde a conclusão

Após a conclusão, volte para "120R"

Desconecte e reconecte o USB.

</details>

</TabItem>
<TabItem value="windows" label="Windows">

Baixe [PEAK-System_Driver-Setup.zip](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/PEAK-System_Driver-Setup.zip) e instale o driver PCAN-USB.

:::tip Atenção
Se o **PCAN-USB** não for detectado no Gerenciador de Dispositivos após a instalação do driver, expanda a seção abaixo, baixe o firmware PCAN e siga as etapas de recuperação.
:::

<details className="rebot-demo-details">

<summary>Download do firmware PCAN &amp; etapas de reparo do driver - Windows</summary>

Se o PCAN-USB ainda não funcionar após a instalação do driver e o Gerenciador de Dispositivos não mostrar o dispositivo **PCAN-USB** ilustrado abaixo, baixe o pacote de firmware PCAN e siga estas etapas para instalar o driver DFU e regravar o firmware.

![PCAN-USB detectado no Gerenciador de Dispositivos](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/01-pcan-usb-device.png)

> 📦 [Baixar USB2CAN.zip](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/USB2CAN.zip)

### Instale o driver DFU

1. Extraia o pacote baixado. Ele contém as pastas `Dfu tool` e `pcan`.

![Pastas Dfu tool e pcan extraídas do pacote](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/02-extracted-folders.png)

2. Abra a pasta `Dfu tool` e execute o instalador `.exe`. Após a instalação, anote o caminho de instalação do driver, por exemplo:

```text
C:\Program Files (x86)\STMicroelectronics\Software\DfuSe v3.0.6\Bin\Driver
```

![Instalador DfuSe e caminho de instalação do driver](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/03-dfuse-install-location.png)

3. Ajuste a chave DIP no módulo USB2CAN para **BOOT** e conecte o módulo ao computador.

![Ajuste a chave DIP do USB2CAN para BOOT](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/04-usb2can-boot-switch.jpg)

4. Abra o **Device Manager**, localize **Other devices → STM32 BOOTLOADER**, clique com o botão direito do mouse, selecione **Update driver** e, em seguida, selecione **Browse my computer for drivers**.

![STM32 BOOTLOADER no Gerenciador de Dispositivos](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/05-stm32-bootloader.png)

![Selecione Browse my computer for drivers](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/06-update-driver.png)

5. Cole o caminho do driver DfuSeDemo anotado anteriormente no campo de localização, selecione **Include subfolders** e clique em **Next**.

![Insira o caminho do driver DfuSeDemo e selecione Include subfolders](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/07-driver-path.png)

6. Desconecte e reconecte o módulo USB2CAN. Se ele for identificado como **STM Device in DFU Mode**, a atualização do driver foi bem-sucedida.

7. Abra o **DfuSeDemo** e confirme se ele detecta corretamente o módulo USB2CAN.

![O DfuSeDemo detecta corretamente o módulo USB2CAN](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/08-dfuse-detects-usb2can.png)

### Gravar o firmware PCAN

1. No DfuSeDemo, clique em **Upgrade or Verify Action → Choose...** e selecione o firmware na pasta `pcan` extraída.
2. Clique em **Upgrade**, clique em **Yes** na caixa de diálogo de confirmação e aguarde a conclusão da gravação do firmware. Em seguida, você pode fechar o DfuSeDemo.

![Selecione o firmware PCAN e clique em Upgrade no DfuSeDemo](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/09-select-pcan-firmware.png)

![Atualização do firmware concluída](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/10-firmware-upgrade-complete.png)

### Restaurar e verificar o dispositivo

Desconecte o módulo USB2CAN, ajuste a chave DIP para **120R** e reconecte-o ao computador. Abra o Gerenciador de Dispositivos. Se o dispositivo for identificado como **PCAN-USB**, o problema foi resolvido e você pode continuar com este guia.

![PCAN-USB detectado com sucesso no Gerenciador de Dispositivos](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/11-pcan-usb-recognized.png)

</details>

</TabItem>

</Tabs>
<!-- ### 3. Gravar os IDs dos motores

:::tip Usuários do kit pré-montado devem pular esta etapa
:::

Use uma chave de fenda para desconectar todos os cabos dos motores e, em seguida, conecte um único motor ao módulo USB para CAN.

Execute o comando a seguir para verificar se o motor é detectado. O ID de fábrica pode ser 127.

```bash
motorbridge-cli scan --vendor robstride --channel can0 --start-id 126 --end-id 127 --timeout-ms 300
```

Após confirmar o ID atual do motor, execute o comando de modificação (observação: não conecte vários motores ao mesmo tempo, pois isso fará com que todos sejam sobrescritos):

```bash
# Example: Change ID 127 to 5
motorbridge-cli id-set --vendor robstride --channel can0 --motor-id 127 --new-motor-id 5
```

Repita as etapas acima até que todos os IDs dos motores tenham sido gravados com sucesso. Em seguida, conecte todos os cabos dos motores e execute o comando a seguir para fazer uma verificação final. Se 7 motores forem detectados, o processo estará concluído.

```bash
motorbridge-cli scan --vendor robstride --channel can0 --start-id 1 --end-id 7 --timeout-ms 300
``` -->


</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">7</span>
<div className="rebot-step-content">
      <h4>Gravar pontos zero e depurar com o gateway MotorBridge</h4>
      <p className="rebot-step-label">Etapa 7</p>

#### Antes da redefinição dos motores

Antes de configurar os parâmetros dos motores, observe os seguintes preparativos e regras de segurança:

- Prepare 2 grampos de fixação (tamanho ≥3 polegadas) e uma fonte de alimentação chaveada de 48 V com saída XT30 (escolha uma marca confiável; não use fontes de qualidade inferior).
- Durante a depuração e a operação, mantenha uma distância segura de pelo menos 1 metro.
- Não conecte nem desconecte os motores com a alimentação ligada; desligue a fonte de alimentação antes de conectar ou desconectar o conector XT30 2+2.
- Não sobrecarregue os motores nem exceda sua velocidade máxima; verifique a fiação e os elementos de fixação antes da inicialização; não use em ambientes úmidos, com altas temperaturas ou poeira.
- Defina parâmetros adequados no programa e uma função de parada de emergência para evitar movimentos descontrolados do equipamento.
- **Siga rigorosamente as regras acima. O vendedor não se responsabiliza por riscos e perdas causados por operações em desacordo com as regras ou por erros humanos.**


#### Gravação do ponto zero e depuração pela interface web

Abra o endereço [motorbridge-studio](https://motorbridge.github.io/motorbridge-studio/) no navegador, clique na opção Help, copie o comando correspondente ao seu sistema operacional e à placa controladora, verifique o endereço IP e o número da porta e pressione Enter no terminal para executá-lo.


```bash
motorbridge-gateway --bind 127.0.0.1:9002  
```

macOS:

```bash
motorbridge-gateway --bind 127.0.0.1:9002 
```

ou

```bash
DYLD_FALLBACK_LIBRARY_PATH=/usr/local/lib motorbridge-gateway --bind 127.0.0.1:9002 
```

#### Inicializar os parâmetros de controle dos motores RS

:::warning Conclua a inicialização dos parâmetros antes do primeiro uso

A maioria dos exemplos do reBot Arm B601-RS é executada no modo MIT. O modo nativo de posição (`pos_vel`) usa diretamente o ganho da malha de posição `loc_kp` e a velocidade máxima `vel_max`. Seu comportamento de movimento também é afetado pelo ganho da malha de velocidade `spd_kp` e pelo parâmetro de aceleração `acc_rad`. Se os parâmetros recomendados para o B601-RS não tiverem sido inicializados ou se os parâmetros salvos em cada articulação forem inconsistentes, o modo de posição poderá apresentar resposta, velocidade ou comportamento de aceleração e desaceleração anormais.

Primeiro, selecione `rebot-arm-robstride` em **Robot Model** no [MotorBridge Studio](https://motorbridge.github.io/motorbridge-studio/), faça uma varredura e confirme que as articulações 1 a 7 estão todas on-line e conclua a calibração do ponto zero do braço robótico descrita acima. Em seguida, execute as etapas a seguir:

1. Clique em **Read Parameters** para ler os parâmetros atualmente salvos em todas as articulações on-line. Essa operação apenas lê os dados e não modifica os motores. Aguarde até que a página informe que os parâmetros de controle foram lidos com sucesso e guarde os valores atuais como registro.
2. Clique em **Apply Default Template** e confirme que a página informa que o modelo de parâmetros padrão do reBot Arm RobStride foi aplicado às articulações 1 a 7. Essa operação apenas carrega os valores recomendados na página; ela ainda não os grava nos motores.

<div align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/en_b601_rs_motorbridge_read_params.png" alt="Read the B601-RS motor parameters and apply the default template" />
</div>

3. Clique em **Write Parameters**. Confirme que o braço robótico está apoiado com segurança e que não há pessoas ou obstáculos por perto e, em seguida, confirme a operação de gravação na caixa de diálogo. Não desligue a alimentação nem conecte ou desconecte os cabos dos motores enquanto os parâmetros estiverem sendo gravados.

<div align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/en_b601_rs_motorbridge_write_params.png" alt="Confirm writing the B601-RS motor parameters" />
</div>

4. Após a conclusão da gravação, o MotorBridge Studio lê novamente os parâmetros de forma automática. A inicialização é bem-sucedida quando a página informa que a verificação da leitura após a gravação confirma a correspondência dos valores.

:::

</div>
</section>
</div>

</div>
