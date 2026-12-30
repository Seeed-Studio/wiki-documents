---
description: Activa la captura de fotos o vídeos en reCamera Pro desde dispositivos externos mediante pines GPIO, comandos serie o solicitudes HTTPS.
title: Activar la captura desde dispositivos externos
keywords:
  - reCamera
  - reCamera Pro
  - GPIO
  - UART
  - activación por puerto serie
  - activación por HTTPS
  - activación externa
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_uart_usage
sku: 10003420
sidebar_position: 3
sidebar_label: 'Activar la grabación desde un dispositivo externo'
last_update:
  date: 12/28/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/es/recamera_pro_uart_usage/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# Activar la captura desde dispositivos externos

reCamera Pro tiene dos puertos serie: un **UART de depuración** para depurar el sistema y una **interfaz UART** en el puerto de expansión para activar la captura desde la interfaz web y recibir datos de inferencia de IA. En combinación con los activadores GPIO y HTTPS, puedes integrar la cámara con controladores externos, sensores y sistemas de automatización.

![Diagrama de interfaces de la placa base](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/base_board_pin.png)
![Esquema del puerto de expansión](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/EXT_GPIO.jpg)

## Conexión del UART de depuración

La velocidad en baudios del puerto serie de depuración es **1500000** y la interfaz física es **MX1.25**.

![Pines del UART de depuración](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/DEBUG_UART_PIN.jpg)

1. Prepara un convertidor de USB a serie.
2. Conecta TX→RX, RX→TX y GND→GND entre el convertidor y el dispositivo.
3. Enciende el dispositivo para ver la información de depuración en el convertidor.

![Salida del UART de depuración](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/DEBUG_UART_SHOW.png)

{/* TODO(verify): confirmar si la velocidad en baudios del UART de depuración es configurable o está fijada en 1500000 */}

## Uso del UART de expansión para activar la captura

### Conectar el puerto de expansión

1. Prepara un **cable MX1.25 de 10 pines** y conéctalo a la interfaz de expansión.
2. Conecta TX→RX, RX→TX y GND→GND a tu adaptador USB a TTL según el diagrama de expansión anterior.

### Establecer la velocidad en baudios

En **Device Info** → **Connection Settings**, establece la velocidad en baudios del puerto serie.

![Configuración de la conexión UART](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/UART_CONNECT_CONFIG.png)

### Activación por puerto serie

1. En **Recording Settings** → **Recording Configuration** → **Serial Port Trigger**, haz clic en **Configure** para establecer el comando de activación.

![Configuración de activación por UART](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/UART_TRIGGER_CONFIG.png)

2. Abre tu herramienta de puerto serie, selecciona el puerto serie correcto y envía el comando de activación.

![Envío de comandos por UART](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/UART_SEND_COMMAND.png)

3. En **Recording Settings** → **File Preview**, visualiza la foto o el vídeo capturado.

![Vista previa del archivo UART](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/DEBUG_UART_FILE_SHOW.png)

:::note
El comando de activación solo se puede enviar en **formato ASCII**. No se admiten el envío en formato hexadecimal ni los caracteres chinos.
:::

### Recibir resultados de inferencia de IA

1. En **AI Inference** → **Output Method**, selecciona **Serial Port**.

![Configuración de salida de IA por UART](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/UART_AI_OUTPUT_CONFIG.png)

2. Abre tu herramienta de puerto serie para ver los resultados de inferencia.

![Salida de IA por UART](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/UART_AI_OUTPUT.png)

{/* TODO(verify): documentar el formato exacto de los datos serie para los resultados de inferencia y si coincide con los campos del registro de supervisión en tiempo real */}

## Activación por GPIO

La activación por GPIO se configura en **Recording Settings** → **Recording Configuration** → **GPIO Trigger**:

| Elemento de configuración | Descripción |
|---|---|
| Nombre del pin GPIO | Selecciona el pin GPIO |
| Estado del pin | Estado predeterminado del pin, por ejemplo, flotante |
| Señal de activación | Nivel de activación, por ejemplo, nivel alto |
| Duración del antirrebote | Tiempo de antirrebote en milisegundos |

Adecuado para la integración con sensores externos, botones, contactos magnéticos de puertas, sensores PIR o relés.

{/* TODO(verify): documentar qué pines GPIO están disponibles en el puerto de expansión y sus niveles de tensión */}

## Activación por HTTPS

La activación por HTTPS se configura en **Recording Settings** → **Recording Configuration** → **HTTPS Trigger**. La página muestra la dirección de activación HTTPS a la que pueden llamar los sistemas externos.

Adecuado para la integración con plataformas de terceros, sistemas de alarma o scripts de automatización.

{/* TODO(verify): documentar el formato exacto de la URL de activación HTTPS, el método HTTP y el esquema del cuerpo de la solicitud */}

## Páginas relacionadas

- [Configurar la grabación de eventos](/es/recamera_pro_record_settings/)
- [Enviar resultados de detección por HTTP/UART](/es/recamera_pro_http_uart/)
- [Guía de pines GPIO](/es/recamera_pro_gpio_guide/)

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diferentes tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
