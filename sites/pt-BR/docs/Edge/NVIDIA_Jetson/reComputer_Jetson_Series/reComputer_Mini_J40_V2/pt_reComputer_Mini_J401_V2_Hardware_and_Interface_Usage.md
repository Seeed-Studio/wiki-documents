---
draft: true
description: A visão geral do hardware do reComputer Mini J401 v2 Jetson cobre interfaces, conectores, alimentação e portas para implantar aplicações compactas de IA com NVIDIA Jetson.
title: Uso do hardware e das interfaces do reComputer Mini J401 v2
keywords:
  - reComputer Mini
  - J401
  - v2
  - Hardware
  - Interface
  - I/O
image: https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/placeholder.jpg
slug: /jetson/recomputer_j401_mini_v2_hardware_and_interface_usage
aliases:
  - /recomputer_jetson_mini_v2_hardware_and_interface_usage
sku: TBD
last_update:
  date: 12/07/2026
  author: TBD
createdAt: '2026-12-07'
updatedAt: '2026-12-07'
url: https://wiki.seeedstudio.com/pt-br/jetson/recomputer_j401_mini_v2_hardware_and_interface_usage/
---

import JetsonProductDocNav from '@site/src/components/jetson/JetsonProductDocNav';
import {miniJ40V2DocNav} from '@site/src/data/jetson/productDocNavigation';

# Uso do hardware e das interfaces do reComputer Mini J401 v2

<JetsonProductDocNav {...miniJ40V2DocNav} />

<div className="jetson-product-page">

<p>Esta wiki apresenta as diversas interfaces e conectores de hardware do reComputer Mini J401 v2 e explica como usá-los para expandir seus projetos. A placa de suporte oferece entradas de câmera MIPI-CSI, barramento CAN, UART, I2C, GPIO, I2S, HDMI 2.1, USB 3.2 e Gigabit Ethernet em um formato compacto de 63 x 95 x 56 mm.</p>

## Visão geral do hardware

<!-- TODO: Add hardware overview images -->

<div className="jetson-product-hardware-gallery">
  <figure>
    <img src="TBD" alt="TBD" />
    <figcaption>A definir</figcaption>
  </figure>
</div>

## Especificações da placa de suporte

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr>
      <th colSpan={2}>Categoria</th>
      <th>Especificação</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowSpan={12}>E/S</td>
      <td>Ethernet</td>
      <td>1x Gigabit Ethernet RJ45</td>
    </tr>
    <tr>
      <td>USB</td>
      <td>2x USB 3.2 tipo A (10 Gbps) + 1x USB 3.0 tipo C (recuperação / dispositivo)</td>
    </tr>
    <tr>
      <td>Câmera</td>
      <td>2x MIPI-CSI (4 vias, 22 pinos)</td>
    </tr>
    <tr>
      <td>Tela</td>
      <td>1x HDMI 2.1</td>
    </tr>
    <tr>
      <td>CAN</td>
      <td>1x CAN (4 pinos)</td>
    </tr>
    <tr>
      <td>Depuração</td>
      <td>1x depuração (4 pinos)</td>
    </tr>
    <tr>
      <td>I2C</td>
      <td>1x I2C (4 pinos)</td>
    </tr>
    <tr>
      <td>UART</td>
      <td>1x UART (4 pinos)</td>
    </tr>
    <tr>
      <td>GPIO</td>
      <td>1x GPIO (5 pinos)</td>
    </tr>
    <tr>
      <td>I2S</td>
      <td>1x I2S (6 pinos)</td>
    </tr>
    <tr>
      <td>Ventoinha</td>
      <td>1x conector de ventoinha (12 V PWM, 4 pinos) + 1x conector de ventoinha (5 V PWM, 4 pinos)</td>
    </tr>
    <tr>
      <td>RTC</td>
      <td>1x RTC (2 pinos)</td>
    </tr>
    <tr>
      <td rowSpan={2}>Expansão</td>
      <td>M.2 chave M</td>
      <td>1x M.2 chave M (2280) para SSD NVMe - 128 GB incluídos</td>
    </tr>
    <tr>
      <td>M.2 chave E</td>
      <td>1x M.2 chave E para módulo Wi-Fi / Bluetooth (incluído)</td>
    </tr>
    <tr>
      <td rowSpan={2}>Botões</td>
      <td>Reinicialização</td>
      <td>1x botão de reinicialização</td>
    </tr>
    <tr>
      <td>Recuperação</td>
      <td>1x botão de recuperação</td>
    </tr>
    <tr>
      <td rowSpan={2}>Alimentação</td>
      <td>Entrada</td>
      <td>9-20 V CC via conector XT30</td>
    </tr>
    <tr>
      <td>LED</td>
      <td>3x LED (ACT / USR / PWR)</td>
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
  </tbody>
</table>
</div>

## Ethernet {#ethernet}

<!-- TODO: Add Ethernet interface details and pinout -->

<div className="jetson-product-step-flow">
<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">1</span>
  <div className="jetson-product-step-content">
    <h3>Conecte o cabo Ethernet</h3>
    <p className="jetson-product-step-label">Etapa 1 - Conecte o cabo RJ45</p>
    <!-- TODO: Add connection instructions -->
  </div>
</section>
</div>

## USB {#usb}

<!-- TODO: Add USB interface details -->

<p>O reComputer Mini J401 v2 oferece três portas USB:</p>

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>Porta</th><th>Tipo</th><th>Velocidade</th><th>Função</th></tr>
  </thead>
  <tbody>
    <tr><td>USB 1</td><td>USB 3.2 tipo A</td><td>10 Gbps</td><td>Dados</td></tr>
    <tr><td>USB 2</td><td>USB 3.2 tipo A</td><td>10 Gbps</td><td>Dados</td></tr>
    <tr><td>USB 3</td><td>USB 3.0 tipo C</td><td>5 Gbps</td><td>Modo de recuperação / dispositivo</td></tr>
  </tbody>
</table>
</div>

## Câmera MIPI-CSI {#camera}

<!-- TODO: Add MIPI-CSI camera interface details and pinout -->

<p>A placa de suporte oferece 2 conectores MIPI-CSI (4 vias, 22 pinos) para entrada de câmera.</p>

<div className="jetson-product-hardware-gallery">
  <figure>
    <img src="TBD" alt="MIPI-CSI pinout" />
    <figcaption>Pinagem MIPI-CSI - a definir</figcaption>
  </figure>
</div>

## HDMI 2.1 {#hdmi}

<!-- TODO: Add HDMI interface details -->

<p>1 saída HDMI 2.1 para conexão de uma tela externa.</p>

## Barramento CAN {#can}

<!-- TODO: Add CAN bus interface details and pinout -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>Pino</th><th>Sinal</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>A definir</td></tr>
    <tr><td>2</td><td>A definir</td></tr>
    <tr><td>3</td><td>A definir</td></tr>
    <tr><td>4</td><td>A definir</td></tr>
  </tbody>
</table>
</div>

## UART {#uart}

<!-- TODO: Add UART interface details and pinout -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>Pino</th><th>Sinal</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>A definir</td></tr>
    <tr><td>2</td><td>A definir</td></tr>
    <tr><td>3</td><td>A definir</td></tr>
    <tr><td>4</td><td>A definir</td></tr>
  </tbody>
</table>
</div>

## I2C {#i2c}

<!-- TODO: Add I2C interface details and pinout -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>Pino</th><th>Sinal</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>A definir</td></tr>
    <tr><td>2</td><td>A definir</td></tr>
    <tr><td>3</td><td>A definir</td></tr>
    <tr><td>4</td><td>A definir</td></tr>
  </tbody>
</table>
</div>

## GPIO {#gpio}

<!-- TODO: Add GPIO interface details and pinout -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>Pino</th><th>Sinal</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>A definir</td></tr>
    <tr><td>2</td><td>A definir</td></tr>
    <tr><td>3</td><td>A definir</td></tr>
    <tr><td>4</td><td>A definir</td></tr>
    <tr><td>5</td><td>A definir</td></tr>
  </tbody>
</table>
</div>

## I2S {#i2s}

<!-- TODO: Add I2S interface details and pinout -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>Pino</th><th>Sinal</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>A definir</td></tr>
    <tr><td>2</td><td>A definir</td></tr>
    <tr><td>3</td><td>A definir</td></tr>
    <tr><td>4</td><td>A definir</td></tr>
    <tr><td>5</td><td>A definir</td></tr>
    <tr><td>6</td><td>A definir</td></tr>
  </tbody>
</table>
</div>

## Porta de depuração {#debug}

<!-- TODO: Add Debug port details and pinout -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>Pino</th><th>Sinal</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>A definir</td></tr>
    <tr><td>2</td><td>A definir</td></tr>
    <tr><td>3</td><td>A definir</td></tr>
    <tr><td>4</td><td>A definir</td></tr>
  </tbody>
</table>
</div>

## Expansão M.2 {#m2-expansion}

<!-- TODO: Add M.2 expansion details -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>Slot</th><th>Chave</th><th>Tamanho</th><th>Uso</th></tr>
  </thead>
  <tbody>
    <tr><td>Slot 1</td><td>Chave M</td><td>2280</td><td>SSD NVMe (128 GB incluídos)</td></tr>
    <tr><td>Slot 2</td><td>Chave E</td><td>2230</td><td>Wi-Fi / Bluetooth (incluído)</td></tr>
  </tbody>
</table>
</div>

## RTC {#rtc}

<!-- TODO: Add RTC details -->

<p>1 conector RTC (2 pinos) para bateria do relógio de tempo real.</p>

## Conectores de ventoinha {#fan}

<!-- TODO: Add fan connector details -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>Conector</th><th>Tensão</th><th>Tipo</th></tr>
  </thead>
  <tbody>
    <tr><td>Ventoinha 1</td><td>12 V</td><td>PWM de 4 pinos</td></tr>
    <tr><td>Ventoinha 2</td><td>5 V</td><td>PWM de 4 pinos</td></tr>
  </tbody>
</table>
</div>

## Fonte de alimentação {#power}

<!-- TODO: Add power supply details -->

<p>O reComputer Mini J401 v2 aceita entrada de 9-20 V CC por meio de um conector XT30.</p>

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>Parâmetro</th><th>Valor</th></tr>
  </thead>
  <tbody>
    <tr><td>Tensão de entrada</td><td>9-20 V CC</td></tr>
    <tr><td>Conector</td><td>XT30</td></tr>
    <tr><td>Potência típica</td><td>10-40 W (depende do módulo)</td></tr>
  </tbody>
</table>
</div>

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes formas de suporte e garantir que sua experiência com nossos produtos seja a melhor possível.

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion"></a>
</div>

</div>
