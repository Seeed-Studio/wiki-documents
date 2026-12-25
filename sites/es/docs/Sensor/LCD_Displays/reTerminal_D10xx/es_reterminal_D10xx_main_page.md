---
description: "Descripción general de los terminales HMI multimedia reTerminal D Serie, encabezados por reTerminal D1001 (ESP32-P4 + ESP32-C6, pantalla táctil MIPI-DSI de 8 pulgadas y 800x1280, cámara y audio con dos micrófonos)."
title: reTerminal D Serie
image: https://files.seeedstudio.com/wiki/reTerminal_d10xx/6-reTeriminal-D1001.webp
slug: /reterminal_d10xx_main_page
sidebar_position: 1
last_update:
  date: 03/06/2026
  author: Jackson.Li
createdAt: '2026-03-06'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/es/reterminal_d10xx_main_page/
---

# Descripción general de reTerminal D Serie

## Introducción

reTerminal D Serie representa la familia más reciente de terminales inteligentes de Seeed Studio. Basándose en el éxito de reTerminal E Serie, reTerminal D Serie ofrece un mayor rendimiento y nuevas tecnologías de visualización para aplicaciones profesionales e industriales. Equipados con el chip de alto rendimiento ESP32-P4, estos dispositivos están diseñados para escenarios de AIoT que requieren gráficos avanzados, procesamiento de vídeo e interacción multidimensional.

## reTerminal D1001

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/6-reTeriminal-D1001.jpg" style={{width:700, height:'auto'}}/></div><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" href="https://wiki.seeedstudio.com/es/getting_started_with_reterminal_d1001" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"3"}>Wiki de reTerminal D1001</font></span></strong>
  </a>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/catalogsearch/result/?q=D1001" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}>Consigue uno ahora</font></span></strong>
  </a>
</div><br />

El reTerminal D1001 cuenta con una pantalla táctil capacitiva de alta resolución de 8 pulgadas, controlada por el procesador RISC-V de doble núcleo ESP32-P4. Integra una cámara de 2 MP, dos micrófonos y conectividad Wi-Fi 6, lo que lo convierte en un terminal potente y energéticamente eficiente para el control del hogar inteligente, HMI industrial y aplicaciones de IA en el borde.

:::note Revisión de hardware V2.0
Los nuevos envíos de reTerminal D1001 utilizan la **revisión de hardware V2.0**, que actualiza el procesador principal a **ESP32-P4NRW32X (revisión del chip v3.2)** y añade un **medidor de carga de batería BQ27220** con una resistencia de derivación de 10 mΩ y un NTC de batería. La plataforma inalámbrica ESP32-C6, la pantalla táctil de 8 pulgadas, la cámara y la arquitectura de audio no han cambiado. El firmware V1.0 y el V2.0 **no son intercambiables**; consulta [Identifica tu revisión de hardware](https://wiki.seeedstudio.com/es/getting_started_with_reterminal_d1001/#identifica-tu-revisión-de-hardware-v10-frente-a-v20) y [Revisión de hardware V2.0](https://wiki.seeedstudio.com/es/getting_started_with_reterminal_d1001/#revisión-de-hardware-v20) en la guía de introducción.
:::

### Características principales

- **Procesamiento potente**: procesador RISC-V de doble núcleo ESP32-P4 (400 MHz); ESP32-P4NRW32X (V2.0, revisión del chip v3.2) / ESP32-P4NRW32 (V1.0), ambos con 32 MB de PSRAM.
- **Pantalla táctil de 8 pulgadas**: resolución de 800×1280 con interfaz MIPI-DSI y compatibilidad con orientación vertical y horizontal.
- **Visión y audio integrados**: cámara MIPI-CSI de 2 MP, dos micrófonos y altavoz integrado.
- **Conectividad inalámbrica**: Wi-Fi 6 (2,4 GHz) y Bluetooth 5 (LE) integrados mediante ESP32-C6.
- **Diseño industrial**: carcasa robusta con interfaces de expansión flexibles (GPIO, I2C, UART).
- **Revisión de hardware V2.0**: ESP32-P4NRW32X (revisión del chip v3.2) con un medidor de carga de batería BQ27220; requiere una compilación de firmware V2.0 independiente.

## Aplicaciones

reTerminal D Serie es compatible con múltiples plataformas y marcos de desarrollo, lo que proporciona un entorno versátil para tus proyectos.

- [Primeros pasos con reTerminal D1001](https://wiki.seeedstudio.com/es/getting_started_with_reterminal_d1001)

  Una guía completa para configurar el entorno de desarrollo ESP-IDF y ejecutar el firmware de demostración de fábrica.

## Recursos

- [Esquema y PCB de la placa principal reTerminal D1001 V1.0](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/reTerminal_D1001_main_board_V1.0_SCH_&_PCB_251128.zip)
- [Hoja de datos de ESP32-P4](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/ESP32P4-Datasheet-V0.4.pdf)
- [Hoja de datos del módulo de cámara (SC2356)](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/ZD2481-D1001-V2.0_Datasheet.pdf)

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintos tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
