---
draft: true
description: reComputer Mini J401 v2 es una placa portadora Jetson compacta con E/S compartida, que permite elegir módulos J401 o J4012 según las cargas de trabajo de IA, la memoria y el presupuesto de energía.
title: Primeros pasos con reComputer Mini J401 v2
keywords:
  - reComputer Mini
  - J401
  - v2
  - Jetson
  - Primeros pasos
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
url: https://wiki.seeedstudio.com/es/jetson/recomputer_j401_mini_v2_getting_started/
---

import JetsonProductDocNav from '@site/src/components/jetson/JetsonProductDocNav';
import {miniJ40V2DocNav} from '@site/src/data/jetson/productDocNavigation';

# Primeros pasos con reComputer Mini J401 v2

<JetsonProductDocNav {...miniJ40V2DocNav} />

<div className="jetson-product-page">

<section className="jetson-product-hero">
  <div>
    <span className="jetson-product-eyebrow">IA perimetral compacta · NVIDIA Jetson</span>
    <h2>Rendimiento compacto de Jetson Orin para IA perimetral en espacios reducidos</h2>
    <p>El reComputer Mini J401 v2 combina la capacidad de cómputo de NVIDIA Jetson Orin NX/Nano con un formato compacto de 63 mm x 95 mm x 56 mm y ofrece hasta 157 TOPS de rendimiento de IA en una carcasa que puede montarse sobre una mesa o en un carril DIN. Con una amplia variedad de interfaces de E/S, incluidas cámaras MIPI-CSI, CAN, UART, GPIO y HDMI 2.1, está diseñado para implementar IA perimetral en espacios reducidos.</p>
    <div className="jetson-product-actions">
      <a className="jetson-product-button" href="TBD" target="_blank" rel="noopener noreferrer">Consigue reComputer Mini V2</a>
      <a className="jetson-product-button jetson-product-button--secondary" href="#flash-jetpack">Comienza con JetPack</a>
    </div>
  </div>
  <div className="jetson-product-hero-media">
    <img src="TBD" alt="reComputer Mini J401 v2" />
  </div>
</section>

<div className="jetson-product-fact-grid">
  <div className="jetson-product-fact"><strong>Hasta 157 TOPS</strong><span>Jetson Orin NX 16GB en modo Super</span></div>
  <div className="jetson-product-fact"><strong>63 x 95 x 56 mm</strong><span>Formato compacto, 380 g</span></div>
  <div className="jetson-product-fact"><strong>Amplia variedad de E/S</strong><span>MIPI-CSI, CAN, UART, GPIO, HDMI 2.1</span></div>
  <div className="jetson-product-fact"><strong>De -20 a +55 C</strong><span>Funcionamiento sin ventilador o con refrigeración activa</span></div>
</div>

## Elige tu configuración Jetson

Ambas configuraciones comparten la misma placa portadora compacta y el mismo conjunto de interfaces de E/S. Elige el módulo Jetson según tu carga de trabajo de IA, tus requisitos de memoria y tu presupuesto energético.

<div className="jetson-product-variant-grid">
  <article className="jetson-product-variant-card">
    <span className="jetson-product-variant-badge">Configuración de rendimiento</span>
    <h3>reComputer Mini J4012 v2</h3>
    <p>Para visión con múltiples cámaras, modelos de IA más grandes y cargas de trabajo que se benefician de un mayor ancho de banda de GPU y memoria.</p>
    <div className="jetson-product-variant-metrics">
      <span>Jetson Orin NX</span>
      <span>16GB LPDDR5</span>
      <span>157 TOPS</span>
    </div>
  </article>
  <article className="jetson-product-variant-card">
    <span className="jetson-product-variant-badge">Configuración de eficiencia</span>
    <h3>reComputer Mini J3011 v2</h3>
    <p>Para cargas de trabajo eficientes de percepción, supervisión y control industrial con un menor consumo energético.</p>
    <div className="jetson-product-variant-metrics">
      <span>Jetson Orin Nano</span>
      <span>8GB LPDDR5</span>
      <span>67 TOPS</span>
    </div>
  </article>
</div>

## Especificaciones

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr>
      <th colSpan={2}>Nombre del producto</th>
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
      <td rowSpan={5}>Sistema de procesamiento</td>
      <td>Rendimiento de IA</td>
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
      <td>Arm Cortex-A78 de 8 núcleos a 2.0 GHz</td>
      <td>Arm Cortex-A78 de 6 núcleos a 1.7 GHz</td>
    </tr>
    <tr>
      <td>Memoria</td>
      <td>16GB LPDDR5 de 128 bits a 102.4 GB/s</td>
      <td>8GB LPDDR5 de 128 bits a 102 GB/s</td>
    </tr>
    <tr>
      <td>Potencia del módulo</td>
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
      <td rowSpan={2}>Almacenamiento</td>
      <td>eMMC</td>
      <td colSpan={2}>-</td>
    </tr>
    <tr>
      <td>Expansión</td>
      <td colSpan={2}>1x SSD NVMe M.2 Key M (2280) - 128 GB incluidos</td>
    </tr>
    <tr>
      <td rowSpan={12}>E/S</td>
      <td>Ethernet</td>
      <td colSpan={2}>1x Ethernet Gigabit RJ45</td>
    </tr>
    <tr>
      <td>USB</td>
      <td colSpan={2}>2x USB 3.2 tipo A (10 Gbps) + 1x USB 3.0 tipo C (recuperación / dispositivo)</td>
    </tr>
    <tr>
      <td>Cámara</td>
      <td colSpan={2}>2x MIPI-CSI (4 carriles, 22 pines)</td>
    </tr>
    <tr>
      <td>Pantalla</td>
      <td colSpan={2}>1x HDMI 2.1</td>
    </tr>
    <tr>
      <td>CAN</td>
      <td colSpan={2}>1x CAN (4 pines)</td>
    </tr>
    <tr>
      <td>Depuración</td>
      <td colSpan={2}>1x depuración (4 pines)</td>
    </tr>
    <tr>
      <td>I2C</td>
      <td colSpan={2}>1x I2C (4 pines)</td>
    </tr>
    <tr>
      <td>UART</td>
      <td colSpan={2}>1x UART (4 pines)</td>
    </tr>
    <tr>
      <td>GPIO</td>
      <td colSpan={2}>1x GPIO (5 pines)</td>
    </tr>
    <tr>
      <td>I2S</td>
      <td colSpan={2}>1x I2S (6 pines)</td>
    </tr>
    <tr>
      <td>Ventilador</td>
      <td colSpan={2}>1x conector de ventilador (12V PWM de 4 pines) + 1x conector de ventilador (5V PWM de 4 pines)</td>
    </tr>
    <tr>
      <td>RTC</td>
      <td colSpan={2}>1x RTC (2 pines)</td>
    </tr>
    <tr>
      <td rowSpan={2}>Expansión</td>
      <td>M.2 Key E</td>
      <td colSpan={2}>Módulo Wi-Fi / Bluetooth (incluido)</td>
    </tr>
    <tr>
      <td>LED</td>
      <td colSpan={2}>3x LED (ACT / USR / PWR)</td>
    </tr>
    <tr>
      <td rowSpan={2}>Botones</td>
      <td>Reinicio</td>
      <td colSpan={2}>1x botón de reinicio</td>
    </tr>
    <tr>
      <td>Recuperación</td>
      <td colSpan={2}>1x botón de recuperación</td>
    </tr>
    <tr>
      <td rowSpan={2}>Alimentación</td>
      <td>Entrada</td>
      <td colSpan={2}>9-20 V CC mediante conector XT30</td>
    </tr>
    <tr>
      <td>Consumo</td>
      <td>10-40 W típicos (según el módulo)</td>
      <td>10-25 W típicos</td>
    </tr>
    <tr>
      <td rowSpan={4}>Entorno</td>
      <td>Temperatura de funcionamiento</td>
      <td>De -20 a +55 C (modo de 25W) / de -20 a +50 C (modo MAXN)</td>
      <td>De -20 a +55 C (modo de 25W) / de -20 a +50 C (modo MAXN)</td>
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
      <td colSpan={2}>Mesa, carril DIN</td>
    </tr>
    <tr>
      <td colSpan={2}>Certificación</td>
      <td colSpan={2}>RoHS, CE, FCC</td>
    </tr>
    <tr>
      <td colSpan={2}>Garantía</td>
      <td colSpan={2}>2 años</td>
    </tr>
  </tbody>
</table>
</div>

## Descripción general del hardware

<!-- TODO: Add hardware overview images -->

<div className="jetson-product-hardware-gallery">
  <figure>
    <img src="TBD" alt="TBD" />
    <figcaption>Pendiente</figcaption>
  </figure>
</div>

### Indicadores LED

| LED | Color | Estado | Descripción |
| --- | --- | --- | --- |
| PWR | Verde | Encendido | El dispositivo recibe alimentación |
| PWR | Verde | Apagado | El dispositivo no recibe alimentación |
| ACT | Verde | Parpadeando | Actividad de acceso al SSD |
| USR | - | - | Definido por el usuario |

Para consultar las asignaciones de pines de los conectores, la configuración de las interfaces y las instrucciones de expansión, continúa con la [guía de hardware y E/S](/es/jetson/recomputer_j401_mini_v2_hardware_and_interface_usage/).

## Inicio rápido {#flash-jetpack}

<!-- TODO: Add Quick Start content -->

### Requisitos previos

Prepara los siguientes elementos antes de comenzar:

- reComputer Mini J401 v2
- Adaptador de alimentación (9-20 V CC, XT30)
- PC anfitrión con Ubuntu (compatible con JetPack 7.2)
- Cable de datos USB tipo C para el flasheo
- Monitor externo y cable HDMI
- Teclado y ratón

### Flashear JetPack

<div className="jetson-product-step-flow">
<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">1</span>
  <div className="jetson-product-step-content">
    <h3>Descarga el BSP</h3>
    <p className="jetson-product-step-label">Paso 1 - Selecciona la imagen correspondiente a la configuración exacta de Jetson</p>

    <!-- TODO: Add BSP download links and table -->

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">2</span>
  <div className="jetson-product-step-content">
    <h3>Prepara el equipo</h3>
    <p className="jetson-product-step-label">Paso 2 - Prepara el equipo anfitrión con Ubuntu y los cables</p>

    <!-- TODO: Add equipment preparation details -->

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">3</span>
  <div className="jetson-product-step-content">
    <h3>Entra en el modo de recuperación forzada</h3>
    <p className="jetson-product-step-label">Paso 3 - Conecta el puerto DEVICE y verifica el ID de USB</p>

    <!-- TODO: Add recovery mode instructions -->

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">4</span>
  <div className="jetson-product-step-content">
    <h3>Extrae y flashea la imagen</h3>
    <p className="jetson-product-step-label">Paso 4 - Ejecuta el paquete de flasheo masivo desde el equipo anfitrión con Ubuntu</p>

    <!-- TODO: Add flashing commands -->

  </div>
</section>
</div>

## Aplicaciones {#applications}

Explora ejemplos de aplicaciones que combinan el hardware de reComputer Mini J401 v2 con flujos de trabajo de IA perimetral listos para implementar. Se pueden añadir nuevos ejemplos a esta colección a medida que estén disponibles.

<div className="jetson-product-application-grid">
  <!-- TODO: Add application cards -->
</div>

## Recursos

<!-- TODO: Add resource links -->

<div className="jetson-product-resource-grid">
  <!-- TODO: Add resource cards -->
</div>

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintas opciones de soporte y garantizar que tu experiencia con nuestros productos sea lo más fluida posible.

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion"></a>
</div>

</div>
