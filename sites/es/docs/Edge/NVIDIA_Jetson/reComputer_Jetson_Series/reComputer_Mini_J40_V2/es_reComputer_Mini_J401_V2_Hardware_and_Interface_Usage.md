---
draft: true
description: La descripción del hardware de reComputer Mini J401 v2 Jetson cubre interfaces, conectores, alimentación y puertos para implementar aplicaciones compactas de IA con NVIDIA Jetson.
title: Uso del hardware y las interfaces de reComputer Mini J401 v2
keywords:
  - reComputer Mini
  - J401
  - v2
  - Hardware
  - Interfaz
  - E/S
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
url: https://wiki.seeedstudio.com/es/jetson/recomputer_j401_mini_v2_hardware_and_interface_usage/
---

import JetsonProductDocNav from '@site/src/components/jetson/JetsonProductDocNav';
import {miniJ40V2DocNav} from '@site/src/data/jetson/productDocNavigation';

# Uso del hardware y las interfaces de reComputer Mini J401 v2

<JetsonProductDocNav {...miniJ40V2DocNav} />

<div className="jetson-product-page">

<p>Esta wiki presenta las distintas interfaces de hardware y conectores de reComputer Mini J401 v2, y explica cómo utilizarlos para ampliar tus proyectos. La placa portadora ofrece entradas de cámara MIPI-CSI, bus CAN, UART, I2C, GPIO, I2S, HDMI 2.1, USB 3.2 y Gigabit Ethernet en un formato compacto de 63 x 95 x 56 mm.</p>

## Descripción general del hardware

<!-- TODO: Add hardware overview images -->

<div className="jetson-product-hardware-gallery">
  <figure>
    <img src="TBD" alt="TBD" />
    <figcaption>Por determinar</figcaption>
  </figure>
</div>

## Especificaciones de la placa portadora

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr>
      <th colSpan={2}>Categoría</th>
      <th>Especificación</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowSpan={12}>E/S</td>
      <td>Ethernet</td>
      <td>1x RJ45 Gigabit Ethernet</td>
    </tr>
    <tr>
      <td>USB</td>
      <td>2x USB 3.2 tipo A (10 Gbps) + 1x USB 3.0 tipo C (recuperación / dispositivo)</td>
    </tr>
    <tr>
      <td>Cámara</td>
      <td>2x MIPI-CSI (4 carriles y 22 pines)</td>
    </tr>
    <tr>
      <td>Pantalla</td>
      <td>1x HDMI 2.1</td>
    </tr>
    <tr>
      <td>CAN</td>
      <td>1x CAN (4 pines)</td>
    </tr>
    <tr>
      <td>Depuración</td>
      <td>1x depuración (4 pines)</td>
    </tr>
    <tr>
      <td>I2C</td>
      <td>1x I2C (4 pines)</td>
    </tr>
    <tr>
      <td>UART</td>
      <td>1x UART (4 pines)</td>
    </tr>
    <tr>
      <td>GPIO</td>
      <td>1x GPIO (5 pines)</td>
    </tr>
    <tr>
      <td>I2S</td>
      <td>1x I2S (6 pines)</td>
    </tr>
    <tr>
      <td>Ventilador</td>
      <td>1x conector de ventilador (12 V PWM de 4 pines) + 1x conector de ventilador (5 V PWM de 4 pines)</td>
    </tr>
    <tr>
      <td>RTC</td>
      <td>1x RTC (2 pines)</td>
    </tr>
    <tr>
      <td rowSpan={2}>Expansión</td>
      <td>M.2 clave M</td>
      <td>1x M.2 clave M (2280) para SSD NVMe - 128 GB incluidos</td>
    </tr>
    <tr>
      <td>M.2 clave E</td>
      <td>1x M.2 clave E para módulo Wi-Fi / Bluetooth (incluido)</td>
    </tr>
    <tr>
      <td rowSpan={2}>Botones</td>
      <td>Reinicio</td>
      <td>1x botón de reinicio</td>
    </tr>
    <tr>
      <td>Recuperación</td>
      <td>1x botón de recuperación</td>
    </tr>
    <tr>
      <td rowSpan={2}>Alimentación</td>
      <td>Entrada</td>
      <td>9-20 V CC mediante conector XT30</td>
    </tr>
    <tr>
      <td>LED</td>
      <td>3x LED (ACT / USR / PWR)</td>
    </tr>
    <tr>
      <td>Dimensiones (ancho x fondo x alto)</td>
      <td colSpan={2}>63 mm x 95 mm x 56 mm</td>
    </tr>
    <tr>
      <td>Peso</td>
      <td colSpan={2}>380 g</td>
    </tr>
    <tr>
      <td>Instalación</td>
      <td colSpan={2}>Escritorio, carril DIN</td>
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
    <h3>Conecta el cable Ethernet</h3>
    <p className="jetson-product-step-label">Paso 1 - Conecta el cable RJ45</p>
    <!-- TODO: Add connection instructions -->
  </div>
</section>
</div>

## USB {#usb}

<!-- TODO: Add USB interface details -->

<p>reComputer Mini J401 v2 dispone de tres puertos USB:</p>

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>Puerto</th><th>Tipo</th><th>Velocidad</th><th>Función</th></tr>
  </thead>
  <tbody>
    <tr><td>USB 1</td><td>USB 3.2 tipo A</td><td>10 Gbps</td><td>Datos</td></tr>
    <tr><td>USB 2</td><td>USB 3.2 tipo A</td><td>10 Gbps</td><td>Datos</td></tr>
    <tr><td>USB 3</td><td>USB 3.0 tipo C</td><td>5 Gbps</td><td>Modo de recuperación / dispositivo</td></tr>
  </tbody>
</table>
</div>

## Cámara MIPI-CSI {#camera}

<!-- TODO: Add MIPI-CSI camera interface details and pinout -->

<p>La placa portadora dispone de 2 conectores MIPI-CSI (4 carriles y 22 pines) para la entrada de cámaras.</p>

<div className="jetson-product-hardware-gallery">
  <figure>
    <img src="TBD" alt="MIPI-CSI pinout" />
    <figcaption>Distribución de pines MIPI-CSI - Por determinar</figcaption>
  </figure>
</div>

## HDMI 2.1 {#hdmi}

<!-- TODO: Add HDMI interface details -->

<p>1x salida HDMI 2.1 para conectar una pantalla externa.</p>

## Bus CAN {#can}

<!-- TODO: Add CAN bus interface details and pinout -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>Pin</th><th>Señal</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>Por determinar</td></tr>
    <tr><td>2</td><td>Por determinar</td></tr>
    <tr><td>3</td><td>Por determinar</td></tr>
    <tr><td>4</td><td>Por determinar</td></tr>
  </tbody>
</table>
</div>

## UART {#uart}

<!-- TODO: Add UART interface details and pinout -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>Pin</th><th>Señal</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>Por determinar</td></tr>
    <tr><td>2</td><td>Por determinar</td></tr>
    <tr><td>3</td><td>Por determinar</td></tr>
    <tr><td>4</td><td>Por determinar</td></tr>
  </tbody>
</table>
</div>

## I2C {#i2c}

<!-- TODO: Add I2C interface details and pinout -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>Pin</th><th>Señal</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>Por determinar</td></tr>
    <tr><td>2</td><td>Por determinar</td></tr>
    <tr><td>3</td><td>Por determinar</td></tr>
    <tr><td>4</td><td>Por determinar</td></tr>
  </tbody>
</table>
</div>

## GPIO {#gpio}

<!-- TODO: Add GPIO interface details and pinout -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>Pin</th><th>Señal</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>Por determinar</td></tr>
    <tr><td>2</td><td>Por determinar</td></tr>
    <tr><td>3</td><td>Por determinar</td></tr>
    <tr><td>4</td><td>Por determinar</td></tr>
    <tr><td>5</td><td>Por determinar</td></tr>
  </tbody>
</table>
</div>

## I2S {#i2s}

<!-- TODO: Add I2S interface details and pinout -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>Pin</th><th>Señal</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>Por determinar</td></tr>
    <tr><td>2</td><td>Por determinar</td></tr>
    <tr><td>3</td><td>Por determinar</td></tr>
    <tr><td>4</td><td>Por determinar</td></tr>
    <tr><td>5</td><td>Por determinar</td></tr>
    <tr><td>6</td><td>Por determinar</td></tr>
  </tbody>
</table>
</div>

## Puerto de depuración {#debug}

<!-- TODO: Add Debug port details and pinout -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>Pin</th><th>Señal</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>Por determinar</td></tr>
    <tr><td>2</td><td>Por determinar</td></tr>
    <tr><td>3</td><td>Por determinar</td></tr>
    <tr><td>4</td><td>Por determinar</td></tr>
  </tbody>
</table>
</div>

## Expansión M.2 {#m2-expansion}

<!-- TODO: Add M.2 expansion details -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>Ranura</th><th>Clave</th><th>Tamaño</th><th>Uso</th></tr>
  </thead>
  <tbody>
    <tr><td>Ranura 1</td><td>Clave M</td><td>2280</td><td>SSD NVMe (128 GB incluidos)</td></tr>
    <tr><td>Ranura 2</td><td>Clave E</td><td>2230</td><td>Wi-Fi / Bluetooth (incluido)</td></tr>
  </tbody>
</table>
</div>

## RTC {#rtc}

<!-- TODO: Add RTC details -->

<p>1x conector RTC (2 pines) para la batería del reloj en tiempo real.</p>

## Conectores de ventilador {#fan}

<!-- TODO: Add fan connector details -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>Conector</th><th>Tensión</th><th>Tipo</th></tr>
  </thead>
  <tbody>
    <tr><td>Ventilador 1</td><td>12 V</td><td>PWM de 4 pines</td></tr>
    <tr><td>Ventilador 2</td><td>5 V</td><td>PWM de 4 pines</td></tr>
  </tbody>
</table>
</div>

## Fuente de alimentación {#power}

<!-- TODO: Add power supply details -->

<p>reComputer Mini J401 v2 admite una entrada de 9-20 V CC mediante un conector XT30.</p>

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>Parámetro</th><th>Valor</th></tr>
  </thead>
  <tbody>
    <tr><td>Tensión de entrada</td><td>9-20 V CC</td></tr>
    <tr><td>Conector</td><td>XT30</td></tr>
    <tr><td>Potencia típica</td><td>10-40 W (según el módulo)</td></tr>
  </tbody>
</table>
</div>

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintas formas de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible.

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion"></a>
</div>

</div>
