---
description: Seeed reComputer for NVIDIA Jetson es una familia compacta de ordenadores de IA en el borde para cargas de trabajo de visión por computador, robótica e inferencia en tiempo real en implementaciones industriales.
title: Introducción a la Serie reComputer for Jetson
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /reComputer_Jetson_Series_Introduction
sku: 114992562,114110047,114110049,114110048,103110043,110991666,110061363,110061401,110061361,102991694,102991695,102991714,110061482,110061481
last_update:
  date: 01/03/2023
  author: w0x7ce
createdAt: '2025-09-03'
updatedAt: '2026-03-24'
url: https://wiki.seeedstudio.com/es/reComputer_Jetson_Series_Introduction/
---

import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

# Introducción a la Serie reComputer for Jetson

<div align="center"><img width={900} src="https://files.seeedstudio.com/wiki/recomputer-Jetson-20-1-H1/reComputerheadline.png" alt="Banner de titular de la serie reComputer for Jetson" /></div>

## ✨ Proyecto de Colaboradores

- Actualizaciones de la Plataforma Wiki Pública de Seeed Studio
- Tenemos una lista de tareas para actualizar esta página, que está categorizada bajo nuestro [proyecto de colaboradores](https://github.com/orgs/Seeed-Studio/projects/6/views/1?pane=issue&itemId=30957479), ya que estamos dedicados a mejorar la experiencia del usuario y proporcionar mejor soporte a través del desarrollo de nuestra plataforma wiki.
- [Tu contribución a esta página](https://github.com/orgs/Seeed-Studio/projects/6/views/1?pane=issue&itemId=35025656) es esencial para nosotros! Realmente valoramos tu aporte y agradeceríamos enormemente tu asistencia para generar ideas.

## Introducción

La serie reComputer for Jetson son computadoras edge compactas construidas con sistemas embebidos de IA avanzada de NVIDIA: reComputer J10 (Nano) y reComputer J20 (Xavier NX). Con módulos de extensión ricos, periféricos industriales, gestión térmica combinada con décadas de experiencia en hardware de Seeed, reComputer for Jetson está listo para ayudarte a acelerar y escalar el producto de IA de próxima generación emergente en diversos escenarios de IA.

La serie es compatible con el stack de software NVIDIA Jetson, flujos de trabajo nativos en la nube, frameworks de IA líderes en la industria, ayudando a entregar integración de IA sin problemas. Actualmente, hemos lanzado cuatro de ellos como se muestra a continuación:

| Producto                 | [reComputer J1010](https://www.seeedstudio.com/Jetson-10-1-A0-p-5336.html ) | [reComputer J1020](https://www.seeedstudio.com/Jetson-10-1-H0-p-5335.html) | [reComputer J2011](https://www.seeedstudio.com/Jetson-20-1-H1-p-5328.html)   | [reComputer J2012](https://www.seeedstudio.com/Jetson-20-1-H2-p-5329.html)   |
|-------------------------|----------------|----------------|------------------|------------------|
| SKU | 110061362 |110061361 |110061363 | 110061401 |
|          Vista Lateral               |  <img src="https://files.seeedstudio.com/wiki/recomputer-Jetson-20-1-H1/frontview3_1.png" alt="Vista frontal de reComputer con puertos e indicadores de estado" />|     <img src="https://files.seeedstudio.com/wiki/recomputer-Jetson-20-1-H1/frontview5.png" alt="Vista frontal de reComputer con puertos e indicadores de estado" />          |     <img src="https://files.seeedstudio.com/wiki/recomputer-Jetson-20-1-H1/frontview5.png" alt="Vista frontal de reComputer con puertos e indicadores de estado" />            |    <img src="https://files.seeedstudio.com/wiki/recomputer-Jetson-20-1-H1/frontview5.png"  alt="Vista frontal de reComputer con puertos e indicadores de estado" />            |
| Módulo Equipado         | Jetson Nano 4GB   | Jetson Nano 4GB   | Jetson Xavier NX 8GB | Jetson Xavier NX 16GB |
| Placa Portadora Operativa | Placa Portadora J1010  | Jetson A206           | Jetson A206             |Jetson A206             |
| Interfaz de Alimentación         | Conector Type-C  | Adaptador de alimentación DC           | Adaptador de alimentación DC             | Adaptador de alimentación DC            |
|Enlace |<a href="https://www.seeedstudio.com/Jetson-10-1-A0-p-5336.html" target="_blank"><img src="https://files.seeedstudio.com/wiki/recomputer-Jetson-20-1-H1/getonenow.png" alt="pir" width="200" height="auto"/></a> |<a href="https://www.seeedstudio.com/Jetson-10-1-H0-p-5335.html" target="_blank"><img src="https://files.seeedstudio.com/wiki/recomputer-Jetson-20-1-H1/getonenow.png" alt="pir" width="200" height="auto"/></a> |<a href="https://www.seeedstudio.com/Jetson-20-1-H1-p-5328.html" target="_blank"><img src="https://files.seeedstudio.com/wiki/recomputer-Jetson-20-1-H1/getonenow.png" alt="pir" width="200" height="auto"/></a> |<a href="https://www.seeedstudio.com/Jetson-20-1-H2-p-5329.html" target="_blank"><img src="https://files.seeedstudio.com/wiki/recomputer-Jetson-20-1-H1/getonenow.png" alt="pir" width="200" height="auto"/></a> |

## Detalles de la Interfaz

Los 4 productos reComputer actuales tienen la misma apariencia, la diferencia radica en la interfaz en la parte posterior. [reComputer J1010](https://www.seeedstudio.com/Jetson-10-1-A0-p-5336.html) utiliza una combinación de interfaz, y los otros tres utilizan la misma otra combinación de interfaz porque se utilizan dos placas portadoras diferentes en el chasis.

### Placa portadora J1010

Esta placa portadora es adecuada para [reComputer J1010](https://www.seeedstudio.com/Jetson-10-1-A0-p-5336.html).

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/recomputer-Jetson-20-1-H1/jetson-a01mark.png" alt="pir" width={900} height="auto" /></p>

| Marca. | Nombre                    | Nota                  |
|-------|-------------------------|-----------------------|
| <image src = "https://files.seeedstudio.com/wiki/recomputer-Jetson-20-1-H1/num1.png" width="30px" height="30px"></image> | DCIN(interfaz Type-C)  | Solo suministro de energía     |
| <image src = "https://files.seeedstudio.com/wiki/recomputer-Jetson-20-1-H1/num5.png" width="30px" height="30px"></image>     |  HDMI               |                       |
| <image src = "https://files.seeedstudio.com/wiki/recomputer-Jetson-20-1-H1/num4.png" width="30px" height="30px"></image>    | 1x puerto USB 3.0 Type-A  |                       |
| <image src = "https://files.seeedstudio.com/wiki/recomputer-Jetson-20-1-H1/num3.png" width="30px" height="30px"></image>    | 2x puertos USB 2.0 Type-A |                       |
| <image src = "https://files.seeedstudio.com/wiki/recomputer-Jetson-20-1-H1/num2.png" width="30px" height="30px"></image>    | LAN                     |                       |
| <image src = "https://files.seeedstudio.com/wiki/recomputer-Jetson-20-1-H1/num6.png" width="30px" height="30px"></image>   | Puerto USB Type-C         | Solo transmisión de datos |

### Placa portadora Jetson A206

Esta placa portadora es para [reComputer J1020](https://www.seeedstudio.com/Jetson-10-1-H0-p-5335.html), [reComputer J2011](https://www.seeedstudio.com/Jetson-20-1-H1-p-5328.html), y [reComputer J2012](https://www.seeedstudio.com/Jetson-20-1-H2-p-5329.html).

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/recomputer-Jetson-20-1-H1/jetson-h01mark.png" alt="pir" width={900} height="auto" /></p>

| Marca. | Nombre                    | Nota                  |
|-------|-------------------------|-----------------------|
| <image src = "https://files.seeedstudio.com/wiki/recomputer-Jetson-20-1-H1/num1.png" width="30px" height="30px"></image>    | DCIN(interfaz circular)| Solo suministro de energía     |
| <image src = "https://files.seeedstudio.com/wiki/recomputer-Jetson-20-1-H1/num5.png" width="30px" height="30px"></image>    | DP
| <image src = "https://files.seeedstudio.com/wiki/recomputer-Jetson-20-1-H1/num4.png" width="30px" height="30px"></image>    | HDMI |                       |
| <image src = "https://files.seeedstudio.com/wiki/recomputer-Jetson-20-1-H1/num3.png" width="30px" height="30px"></image>    | 4x puertos USB 3.0 Type-A                     |                       |
| <image src = "https://files.seeedstudio.com/wiki/recomputer-Jetson-20-1-H1/num2.png" width="30px" height="30px"></image>    | LAN        |             |
| <image src = "https://files.seeedstudio.com/wiki/recomputer-Jetson-20-1-H1/num6.png" width="30px" height="30px"></image>    | Puerto Micro-B         | Solo transmisión de datos |

## Qué hay en la caja

Antes de encender y arrancar, necesitas hacer todas las verificaciones y preparativos para el primer encendido del reComputer. Desempaca el producto que recibiste y verifica que el contenido del paquete esté completo según el modelo de producto que compraste.

### [reComputer J1010](https://www.seeedstudio.com/Jetson-10-1-A0-p-5336.html)

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/recomputer-Jetson-20-1-H1/jetson-10-1-A0shangxiang.png" alt="pir" width={500} height="auto" /></p>

**La lista de lo incluido en la caja:**

- reComputer J1010, incluyendo:
  - Módulo Jetson Nano de 4G1 x1
  - Placa portadora J1010 x1

**Accesorios no incluidos pero requeridos para encender:**

- Teclado y ratón USB
- Pantalla de visualización
- Cable de alimentación Type-C y fuente de alimentación

:::note
    No se incluirá ningún cable de alimentación Type-C ni fuente de alimentación en el producto.
:::

### [reComputer J1020](https://www.seeedstudio.com/Jetson-10-1-H0-p-5335.html)

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/recomputer-Jetson-20-1-H1/jetson-10-1-H0shangxiang.png" alt="pir" width={500} height="auto" /></p>

**La lista de contenido de la caja incluye:**

- reComputer J1020, incluyendo:
  - Módulo Jetson Nano de 4G1 x1
  - Placa portadora Jetson A206 x1
- Adaptador de corriente de 12V/2A (con 5 enchufes adaptadores intercambiables) x1

**Accesorios no incluidos pero requeridos para encender:**

- Teclado y ratón USB
- Pantalla de visualización

:::note
Habrá 5 adaptadores de corriente seleccionables para ti. El cable de alimentación Type-C y la fuente de alimentación están incluidos en el producto. Por lo tanto, puedes elegir el que sea adecuado para tu país o región para alimentar el reComputer sin necesidad de comprar una fuente de alimentación adicional.
:::

### [reComputer J2011](https://www.seeedstudio.com/Jetson-20-1-H1-p-5328.html)

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/recomputer-Jetson-20-1-H1/jetson-20-1-H1shangxiang.png" alt="pir" width={500} height="auto" /></p>

**La lista de lo incluido en la caja:**

- reComputer Jetson J2011, incluyendo:
  - Módulo 8G Jetson Xavier NX x1
  - Placa portadora Jetson A206 x1
- Adaptador de corriente 19V/4.74A (MÁX 90W) (sin cable de alimentación) x1

**Accesorios no incluidos pero requeridos para encender:**

- Teclado y ratón USB
- Pantalla de visualización
- Cable de alimentación del adaptador

:::note
Por favor, combina el cable de la fuente de alimentación con el adaptador de corriente según el estándar de enchufe de tu localidad.
:::

### [reComputer J2012](https://www.seeedstudio.com/Jetson-20-1-H2-p-5329.html)

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/recomputer-Jetson-20-1-H1/jetson-20-1-H2shangxiang.png" alt="pir" width={500} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/recomputer-Jetson-20-1-H1/jetson-20-1-H2shangxiang1.png" alt="pir" width={500} height="auto" /></p>

**La lista de lo incluido en la caja:**

- reComputer J2012, incluyendo:
  - Módulo Jetson Xavier NX de 16G x1
  - Placa portadora Jetson A206 x1
- Adaptador de corriente 19V/4.74A (MÁX 90W) (sin cable de alimentación) x1

**Accesorios no incluidos pero requeridos para encender:**

- Teclado y ratón USB
- Pantalla de visualización
- Cable de alimentación del adaptador

:::note
Por favor, combina el cable de la fuente de alimentación con el adaptador de corriente según el estándar de enchufe de tu localidad.
:::

## Qué Más

Aquí te presentamos tablas más completas sobre la Comparación de Dispositivos Alimentados por Módulos NVIDIA® Jetson y la Comparación de Placas Portadoras Compatibles con Módulos NVIDIA® Jetson. Puedes hacer clic en la imagen o el título para una mejor visualización.

### <a href="https://files.seeedstudio.com/wiki/reComputer/NVIDIA-Jetson-Devices-and-carrier-boards-comparision_00.png" target="_blank"><span>Comparación de Dispositivos Alimentados por Módulos NVIDIA® Jetson</span></a>

<div class="document">
<div class="document">
<p class="paragraph text-align-type-left pap-line-1.3 pap-line-rule-auto pap-spacing-before-3pt pap-spacing-after-3pt"> </p>
<p class="paragraph text-align-type-left pap-line-1.3 pap-line-rule-auto pap-spacing-before-3pt pap-spacing-after-3pt"><a href="https://files.seeedstudio.com/wiki/reComputer/NVIDIA-Jetson-Devices-and-carrier-boards-comparision_00.png" target="_blank" rel="noopener"><img src="https://files.seeedstudio.com/wiki/reComputer/NVIDIA-Jetson-Devices-and-carrier-boards-comparision_00.png" alt="Tabla comparativa de dispositivos impulsados por módulos NVIDIA Jetson" /></a></p>
</div>
</div>

### <a href="https://files.seeedstudio.com/wiki/reComputer/NVIDIA-Jetson-Devices-and-carrier-boards-comparision_01.png" target="_blank"><span>Comparación de Placas Portadoras Compatibles con Módulos NVIDIA® Jetson</span></a>

<div class="document">
<div class="document">
<p class="paragraph text-align-type-left pap-line-1.3 pap-line-rule-auto pap-spacing-before-3pt pap-spacing-after-3pt"> </p>
<p class="paragraph text-align-type-left pap-line-1.3 pap-line-rule-auto pap-spacing-before-3pt pap-spacing-after-3pt"><a href="https://files.seeedstudio.com/wiki/reComputer/NVIDIA-Jetson-Devices-and-carrier-boards-comparision_01.png" target="_blank" rel="noopener"><img src="https://files.seeedstudio.com/wiki/reComputer/NVIDIA-Jetson-Devices-and-carrier-boards-comparision_01.png" alt="Tabla comparativa de placas carrier compatibles con NVIDIA Jetson" /></a></p>
</div>
</div>

## Recursos

- **[PDF]** [Comparación de dispositivos NVIDIA Jetson y placas portadoras](https://files.seeedstudio.com/wiki/reComputer/NVIDIA-Jetson-Devices-and-carrier-boards-comparision.pdf)

<JetsonLeadQuote
  buttonText="Solicitar presupuesto personalizado"
  imageSrc="https://files.seeedstudio.com/wiki/JetsonLeadQuote-Component/NVIDIA_Jetson.jpg"
  imageAlt="Request Quote for Jetson"
  triggerValue={typeof window !== 'undefined' ? window.location.href : ''}
/>

## Soporte Técnico y Discusión de Productos

¡Gracias por elegir nuestros productos! Estamos aquí para brindarte diferentes tipos de soporte para asegurar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para satisfacer diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
