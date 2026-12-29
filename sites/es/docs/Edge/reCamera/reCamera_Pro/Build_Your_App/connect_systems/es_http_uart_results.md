---
description: Envía los resultados de detección de IA de reCamera Pro a sistemas externos mediante HTTP o el puerto serie UART.
title: Enviar resultados de detección mediante HTTP o UART
keywords:
  - reCamera
  - reCamera Pro
  - HTTP
  - UART
  - inferencia de IA
  - salida de detección
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_http_uart
sku: 10003420
sidebar_position: 2
last_update:
  date: 12/28/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/es/recamera_pro_http_uart/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# Enviar resultados de detección mediante HTTP o UART

Además de [MQTT](/es/recamera_pro_mqtt/), reCamera Pro permite enviar los resultados de inferencia de IA a sistemas externos mediante HTTP y UART.

## Salida HTTP

En la interfaz web, ve a **AI Inference** → **Inference Output Configuration** y selecciona **HTTP** como método de salida.

{/* TODO(verify): document HTTP output configuration fields (target URL, method, headers, payload format), and confirm whether reCamera Pro sends a POST request with the inference JSON */}

La salida HTTP es adecuada para la integración con API REST, webhooks, servicios de backend personalizados o plataformas de terceros que acepten solicitudes HTTP.

## Salida UART

La salida UART envía los resultados de inferencia a través del puerto serie de la interfaz de expansión. Esto resulta útil para la integración con controladores externos, MCU o equipos industriales que se comunican mediante un protocolo serie.

### Configurar la salida UART

1. En **AI Inference** → **Output Method**, selecciona **Serial Port**.

![Configuración de salida de IA por UART](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/UART_AI_OUTPUT_CONFIG.png)

2. Abre tu herramienta de puerto serie para recibir los resultados de inferencia.

![Resultados de salida de IA por UART](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/UART_AI_OUTPUT.png)

### Formato de salida

La salida UART contiene los mismos campos que el registro de supervisión de inferencia en tiempo real (marca de tiempo, tipo de tarea, ID de clase, nombre de clase, puntuación, cuadro delimitador, número de detecciones).

{/* TODO(verify): confirm UART output baud rate (set in Device Info → Connection Settings), data format (JSON lines? raw text?), and whether output is sent only when detection_count > 0 or on every frame */}

:::note
El comando de activación para el disparo mediante el puerto serie (consulta [Activar la captura desde dispositivos externos](/es/recamera_pro_uart_usage/)) solo se puede enviar en formato ASCII. No se admite el envío en formato HEX ni de caracteres chinos.
:::

## Páginas relacionadas

- [Configurar la detección](/es/recamera_pro_ai_inference/)
- [Enviar resultados de detección mediante MQTT](/es/recamera_pro_mqtt/)
- [Activar la captura desde dispositivos externos](/es/recamera_pro_uart_usage/)

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintas opciones de soporte y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
