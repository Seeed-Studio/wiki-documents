---
draft: true
description: O reComputer Mini J401 v2 é uma placa carrier Jetson compacta com E/S compartilhada, permitindo escolher módulos J401 ou J4012 conforme as cargas de trabalho de IA, a memória e o orçamento de energia.
title: Primeiros passos com o reComputer Mini J401 v2
keywords:
  - reComputer Mini
  - J401
  - v2
  - Jetson
  - Primeiros passos
image: https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/placeholder.jpg
slug: /jetson/recomputer_j401_mini_v2_getting_started
aliases:
  - /recomputer_jetson_mini_v2_getting_started
sku: TBD
last_update:
  date: 12/06/2026
  author: TBD
createdAt: '2026-12-03'
updatedAt: '2026-12-06'
url: https://wiki.seeedstudio.com/pt-br/jetson/recomputer_j401_mini_v2_getting_started/
---

import JetsonProductDocNav from '@site/src/components/jetson/JetsonProductDocNav';
import {miniJ40V2DocNav} from '@site/src/data/jetson/productDocNavigation';

# Primeiros passos com o reComputer Mini J401 v2

<JetsonProductDocNav {...miniJ40V2DocNav} />

<div className="jetson-product-page">

<section className="jetson-product-hero">
  <div>
    <span className="jetson-product-eyebrow">IA de borda compacta · NVIDIA Jetson</span>
    <h2>Desempenho compacto do Jetson Orin para IA de borda em espaços limitados</h2>
    <p>O reComputer Mini J401 v2 combina o poder computacional do NVIDIA Jetson Orin NX/Nano com um formato compacto de 63 mm x 95 mm x 56 mm, oferecendo até 157 TOPS de desempenho de IA em um gabinete que pode ser instalado sobre uma mesa ou em um trilho DIN. Com diversas interfaces de E/S, incluindo câmeras MIPI-CSI, CAN, UART, GPIO e HDMI 2.1, ele foi projetado para a implantação de IA de borda em espaços limitados.</p>
    <div className="jetson-product-actions">
      <a className="jetson-product-button" href="TBD" target="_blank" rel="noopener noreferrer">Adquira o reComputer Mini V2</a>
      <a className="jetson-product-button jetson-product-button--secondary" href="#flash-jetpack">Comece com o JetPack</a>
    </div>
  </div>
  <div className="jetson-product-hero-media">
    <img src="TBD" alt="reComputer Mini J401 v2" />
  </div>
</section>

<div className="jetson-product-fact-grid">
  <div className="jetson-product-fact"><strong>Até 157 TOPS</strong><span>Jetson Orin NX 16GB no modo Super</span></div>
  <div className="jetson-product-fact"><strong>63 x 95 x 56 mm</strong><span>Formato compacto, 380 g</span></div>
  <div className="jetson-product-fact"><strong>Diversas interfaces de E/S</strong><span>MIPI-CSI, CAN, UART, GPIO, HDMI 2.1</span></div>
  <div className="jetson-product-fact"><strong>-20 a +55 C</strong><span>Operação sem ventoinha ou com resfriamento ativo</span></div>
</div>

## Escolha sua configuração Jetson

Ambas as configurações compartilham a mesma placa de suporte compacta e o mesmo conjunto de interfaces de E/S. Escolha o módulo Jetson de acordo com sua carga de trabalho de IA, necessidade de memória e limite de consumo de energia.

<div className="jetson-product-variant-grid">
  <article className="jetson-product-variant-card">
    <span className="jetson-product-variant-badge">Configuração de desempenho</span>
    <h3>reComputer Mini J4012 v2</h3>
    <p>Para visão com várias câmeras, modelos de IA maiores e cargas de trabalho que se beneficiam de maior largura de banda da GPU e da memória.</p>
    <div className="jetson-product-variant-metrics">
      <span>Jetson Orin NX</span>
      <span>16GB LPDDR5</span>
      <span>157 TOPS</span>
    </div>
  </article>
  <article className="jetson-product-variant-card">
    <span className="jetson-product-variant-badge">Configuração de eficiência</span>
    <h3>reComputer Mini J3011 v2</h3>
    <p>Para cargas de trabalho eficientes de percepção, monitoramento e controle industrial com menor consumo de energia.</p>
    <div className="jetson-product-variant-metrics">
      <span>Jetson Orin Nano</span>
      <span>8GB LPDDR5</span>
      <span>67 TOPS</span>
    </div>
  </article>
</div>

## Especificações

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr>
      <th colSpan={2}>Nome do produto</th>
      <th>reComputer Mini J4012 v2</th>
      <th>reComputer Mini J3011 v2</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td colSpan={2}>Módulo NVIDIA Jetson</td>
      <td>Orin NX 16GB</td>
      <td>Orin Nano 8GB</td>
    </tr>
    <tr>
      <td rowSpan={5}>Sistema de processamento</td>
      <td>Desempenho de IA</td>
      <td>157 TOPS (modo Super)</td>
      <td>67 TOPS (modo Super)</td>
    </tr>
    <tr>
      <td>GPU</td>
      <td>1024 núcleos CUDA, 32 núcleos Tensor, 1173 MHz</td>
      <td>1024 núcleos CUDA, 32 núcleos Tensor, 1020 MHz</td>
    </tr>
    <tr>
      <td>CPU</td>
      <td>Arm Cortex-A78 de 8 núcleos, 2.0 GHz</td>
      <td>Arm Cortex-A78 de 6 núcleos, 1.7 GHz</td>
    </tr>
    <tr>
      <td>Memória</td>
      <td>16GB LPDDR5 de 128 bits a 102.4 GB/s</td>
      <td>8GB LPDDR5 de 128 bits a 102 GB/s</td>
    </tr>
    <tr>
      <td>Potência do módulo</td>
      <td>10 W / 15 W / 25 W / 40 W</td>
      <td>10 W / 15 W / 25 W</td>
    </tr>
    <tr>
      <td rowSpan={2}>Vídeo</td>
      <td>Codificador</td>
      <td>1x 4K60 (H.265), 3x 4K30, 6x 1080p60, 12x 1080p30</td>
      <td>1080p30 (1-2 núcleos de CPU)</td>
    </tr>
    <tr>
      <td>Decodificador</td>
      <td>1x 8K30 (H.265), 2x 4K60, 4x 4K30, 9x 1080p60, 18x 1080p30</td>
      <td>1x 4K60 (H.265), 2x 4K30, 5x 1080p60, 11x 1080p30</td>
    </tr>
    <tr>
      <td colSpan={2}>JetPack</td>
      <td colSpan={2}>JetPack 7.2</td>
    </tr>
    <tr>
      <td rowSpan={2}>Armazenamento</td>
      <td>eMMC</td>
      <td colSpan={2}>-</td>
    </tr>
    <tr>
      <td>Expansão</td>
      <td colSpan={2}>1x SSD NVMe M.2 Key M (2280) - 128 GB incluídos</td>
    </tr>
    <tr>
      <td rowSpan={12}>E/S</td>
      <td>Ethernet</td>
      <td colSpan={2}>1x RJ45 Gigabit Ethernet</td>
    </tr>
    <tr>
      <td>USB</td>
      <td colSpan={2}>2x USB 3.2 tipo A (10 Gbps) + 1x USB 3.0 tipo C (recuperação / dispositivo)</td>
    </tr>
    <tr>
      <td>Câmera</td>
      <td colSpan={2}>2x MIPI-CSI (4 vias, 22 pinos)</td>
    </tr>
    <tr>
      <td>Vídeo</td>
      <td colSpan={2}>1x HDMI 2.1</td>
    </tr>
    <tr>
      <td>CAN</td>
      <td colSpan={2}>1x CAN (4 pinos)</td>
    </tr>
    <tr>
      <td>Depuração</td>
      <td colSpan={2}>1x depuração (4 pinos)</td>
    </tr>
    <tr>
      <td>I2C</td>
      <td colSpan={2}>1x I2C (4 pinos)</td>
    </tr>
    <tr>
      <td>UART</td>
      <td colSpan={2}>1x UART (4 pinos)</td>
    </tr>
    <tr>
      <td>GPIO</td>
      <td colSpan={2}>1x GPIO (5 pinos)</td>
    </tr>
    <tr>
      <td>I2S</td>
      <td colSpan={2}>1x I2S (6 pinos)</td>
    </tr>
    <tr>
      <td>Ventoinha</td>
      <td colSpan={2}>1x conector de ventoinha (12V PWM, 4 pinos) + 1x conector de ventoinha (5V PWM, 4 pinos)</td>
    </tr>
    <tr>
      <td>RTC</td>
      <td colSpan={2}>1x RTC (2 pinos)</td>
    </tr>
    <tr>
      <td rowSpan={2}>Expansão</td>
      <td>M.2 Key E</td>
      <td colSpan={2}>Módulo Wi-Fi / Bluetooth (incluído)</td>
    </tr>
    <tr>
      <td>LED</td>
      <td colSpan={2}>3x LED (ACT / USR / PWR)</td>
    </tr>
    <tr>
      <td rowSpan={2}>Botões</td>
      <td>Reinicialização</td>
      <td colSpan={2}>1x botão de reinicialização</td>
    </tr>
    <tr>
      <td>Recuperação</td>
      <td colSpan={2}>1x botão de recuperação</td>
    </tr>
    <tr>
      <td rowSpan={2}>Alimentação</td>
      <td>Entrada</td>
      <td colSpan={2}>9-20 V CC via conector XT30</td>
    </tr>
    <tr>
      <td>Consumo</td>
      <td>Típico de 10-40 W (depende do módulo)</td>
      <td>Típico de 10-25 W</td>
    </tr>
    <tr>
      <td rowSpan={4}>Ambiente</td>
      <td>Temperatura de operação</td>
      <td>-20 a +55 C (modo 25W) / -20 a +50 C (modo MAXN)</td>
      <td>-20 a +55 C (modo 25W) / -20 a +50 C (modo MAXN)</td>
    </tr>
    <tr>
      <td>Dimensões (LxPxA)</td>
      <td colSpan={2}>63 mm x 95 mm x 56 mm</td>
    </tr>
    <tr>
      <td>Peso</td>
      <td colSpan={2}>380 g</td>
    </tr>
    <tr>
      <td>Instalação</td>
      <td colSpan={2}>Mesa, trilho DIN</td>
    </tr>
    <tr>
      <td colSpan={2}>Certificação</td>
      <td colSpan={2}>RoHS, CE, FCC</td>
    </tr>
    <tr>
      <td colSpan={2}>Garantia</td>
      <td colSpan={2}>2 anos</td>
    </tr>
  </tbody>
</table>
</div>

## Visão geral do hardware

<!-- TODO: Add hardware overview images -->

<div className="jetson-product-hardware-gallery">
  <figure>
    <img src="TBD" alt="TBD" />
    <figcaption>A definir</figcaption>
  </figure>
</div>

### Indicadores LED

| LED | Cor | Estado | Descrição |
| --- | --- | --- | --- |
| PWR | Verde | Aceso | O dispositivo está ligado |
| PWR | Verde | Apagado | O dispositivo está desligado |
| ACT | Verde | Piscando | Atividade de acesso ao SSD |
| USR | - | - | Definido pelo usuário |

Para pinagens dos conectores, configuração das interfaces e instruções de expansão, consulte o [guia de hardware e E/S](/pt-br/jetson/recomputer_j401_mini_v2_hardware_and_interface_usage/).

## Início rápido {#flash-jetpack}

<!-- TODO: Add Quick Start content -->

### Pré-requisitos

Prepare os seguintes itens antes de começar:

- reComputer Mini J401 v2
- Adaptador de alimentação (9-20 V CC, XT30)
- Computador host com Ubuntu (compatível com JetPack 7.2)
- Cabo de dados USB tipo C para gravação
- Monitor externo e cabo HDMI
- Teclado e mouse

### Gravar o JetPack

<div className="jetson-product-step-flow">
<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">1</span>
  <div className="jetson-product-step-content">
    <h3>Baixe o BSP</h3>
    <p className="jetson-product-step-label">Etapa 1 - Escolha a imagem correspondente à configuração exata do Jetson</p>

    <!-- TODO: Add BSP download links and table -->

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">2</span>
  <div className="jetson-product-step-content">
    <h3>Prepare os equipamentos</h3>
    <p className="jetson-product-step-label">Etapa 2 - Prepare o host Ubuntu e os cabos</p>

    <!-- TODO: Add equipment preparation details -->

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">3</span>
  <div className="jetson-product-step-content">
    <h3>Entre no modo de recuperação forçada</h3>
    <p className="jetson-product-step-label">Etapa 3 - Conecte a porta DEVICE e verifique o ID USB</p>

    <!-- TODO: Add recovery mode instructions -->

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">4</span>
  <div className="jetson-product-step-content">
    <h3>Extraia e grave a imagem</h3>
    <p className="jetson-product-step-label">Etapa 4 - Execute o pacote de gravação em massa no host Ubuntu</p>

    <!-- TODO: Add flashing commands -->

  </div>
</section>
</div>

## Aplicações {#applications}

Explore exemplos de aplicações que combinam o hardware do reComputer Mini J401 v2 com fluxos de trabalho de IA de borda prontos para implantação. Novos exemplos podem ser adicionados a esta coleção à medida que estiverem disponíveis.

<div className="jetson-product-application-grid">
  <!-- TODO: Add application cards -->
</div>

## Recursos

<!-- TODO: Add resource links -->

<div className="jetson-product-resource-grid">
  <!-- TODO: Add resource cards -->
</div>

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível.

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion"></a>
</div>

</div>
