---
description: "Un índice detallado de los campos de la interfaz web integrada de reCamera Pro: cada página, sus ajustes principales y dónde encontrar la guía completa."
title: Referencia de la interfaz web
keywords:
  - reCamera
  - reCamera Pro
  - interfaz web
  - vista previa en directo
  - inferencia de IA
  - ajustes de grabación
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_webui_reference
sku: 10003420
sidebar_position: 2
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/es/recamera_pro_webui_reference/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# Referencia de la interfaz web

reCamera Pro incluye una interfaz web integrada. Conecta el dispositivo a tu red, abre su dirección IP en un navegador e inicia sesión (credenciales predeterminadas: `root` / `recamera`; cámbialas antes de la implementación, consulta [Red, hora y acceso](/es/recamera_pro_device_info/)).

Esta página es un índice detallado de los campos: para cada módulo de la interfaz web enumera los ajustes principales que puedes configurar y enlaza a la guía que explica cuándo y cómo utilizarlos.

## Mapa de módulos

| Módulo de la interfaz web | Función | Guía completa |
| --- | --- | --- |
| Live Preview | Vídeo en tiempo real, captura de fotos, grabación de vídeo, cambio entre flujo principal y secundario | [Vista previa, captura y grabación](/es/recamera_pro_live_preview/) |
| Basic / Display Settings | Resolución, codificación, FPS, GOP, tasa de bits; volteo/rotación, cambio entre día y noche, ajuste de imagen | [Calidad de imagen y poca luz](/es/recamera_pro_image_quality/) |
| OSD Settings | Superposición del nombre del canal, fecha/hora y número de serie | [OSD y máscaras de privacidad](/es/recamera_pro_osd_masks/) |
| Image Masking | Enmascaramiento de privacidad de zonas sensibles | [OSD y máscaras de privacidad](/es/recamera_pro_osd_masks/) |
| Streaming Settings | Transmisión RTSP para plataformas de terceros y NVR | [Transmitir vídeo mediante RTSP](/es/recamera_pro_rtsp/) |
| AI Inference | Gestión, carga y configuración de modelos; control, supervisión y salida de inferencia | [Configurar la detección](/es/recamera_pro_ai_inference/) |
| Record Settings | Reglas de activación (IA / programada / GPIO / serie / HTTPS / bucle / sonido), almacenamiento, vista previa de archivos | [Configurar la grabación de eventos](/es/recamera_pro_record_settings/) |
| Device Info | Información del sistema, hora, red (WiFi), ajustes de conexión (SSH/HTTP/baudios), firmware, exportación/importación de configuración | [Red, hora y acceso](/es/recamera_pro_device_info/) |
| Terminal | Registros del sistema en directo y una consola de terminal en el navegador | [Terminal, SSH y UART de depuración](/es/recamera_pro_terminal/) |

## Live Preview

El lado izquierdo de la página muestra la vista previa del vídeo en tiempo real; el lado derecho muestra los paneles de configuración.

- **Start/Stop Playback** — reproduce la señal actual de la cámara en el navegador
- **Main Stream / Sub-Stream** — flujo principal para vista previa de alta definición, almacenamiento y análisis de IA; flujo secundario para visualización con poco ancho de banda o de varios canales
- **Take Photo / Record Video** — captura una imagen fija o un clip de vídeo de la señal actual
- **Volume / Connection status** — volumen de reproducción y estado de la conexión en directo; aparece un aviso de error cuando el dispositivo se desconecta o el flujo presenta anomalías

## Basic Settings (codificación de vídeo)

Se configura por separado para el flujo principal y el secundario; haz clic en **Save Video Settings** para aplicar los cambios y en **Reset** para restablecerlos.

| Parámetro | Descripción |
| --- | --- |
| Resolution | Resolución de salida de vídeo, por ejemplo, 1920×1080 (1080P) |
| Encoding Format | Códec de vídeo, por ejemplo, H.264 |
| Frame Rate (FPS) | Frecuencia de fotogramas de vídeo, por ejemplo, 30 FPS |
| GOP | Intervalo entre fotogramas clave |
| Bitrate Control Mode | Por ejemplo, VBR (tasa de bits variable) |
| Max Bitrate | Tasa de bits máxima en Kbps |
| Bitrate Quality | Nivel de calidad de codificación |

Aquí se pueden activar o desactivar la captura y el almacenamiento de audio (**Audio Settings** / **Audio Storage Settings**).

## Display Settings

| Grupo | Parámetros |
| --- | --- |
| Orientation | Flip, Rotate (por ejemplo, 0°), Video Standard (por ejemplo, PAL 50 Hz) |
| Day/Night | Switch Mode (por ejemplo, automático), Switch Threshold Sensitivity, Switch Hysteresis Time |
| Ajuste de imagen | Brightness, Contrast, Saturation, Sharpness, Hue, Exposure Mode, Gain Mode (basado en perfiles) |

## OSD Settings

Elementos superpuestos en la señal de vídeo. Las coordenadas son posiciones relativas y los elementos también se pueden arrastrar directamente.

| Elemento de configuración | Descripción |
| --- | --- |
| Font Size / Font Color / Color Mode | Apariencia del texto OSD, con opción de color personalizado |
| Channel Name Overlay / Name / Coordinates | Por ejemplo, "Cámara 01", situado en la pantalla |
| Date and Time Overlay / Date Format / Time Format / Show Weekday / Coordinates | Opciones de superposición de la hora |
| Serial Number Overlay | Muestra u oculta el número de serie del dispositivo |

## Image Masking

Dibuja máscaras de privacidad manual o automáticamente para ocultar zonas sensibles (oficinas, viviendas, números de puerta, pantallas) en la vista previa, las grabaciones y los flujos. Las máscaras surten efecto inmediatamente después de guardarlas.

## Streaming Settings

Se configura para cada flujo (principal/secundario):

| Parámetro | Descripción |
| --- | --- |
| Stream Setting Switch | Activa o desactiva la transmisión del flujo actual |
| Streaming Protocol | Por ejemplo, RTSP |
| Authentication Type | Por ejemplo, sin autenticación |
| Apply Settings | Guarda y aplica la configuración |

Tras la configuración, los clientes, plataformas o NVR de terceros pueden obtener la señal de vídeo desde la dirección del flujo.

## AI Inference

| Submódulo | Campos principales |
| --- | --- |
| Model Management | Model File, Model Name, Framework (por ejemplo, RKNN), Algorithm (por ejemplo, YOLO, nanodet), Type (por ejemplo, detección), Version, Size, Operations (Configure / Delete) |
| Upload Model | Arrastrar y soltar o selector de archivos; archivos de modelo RKNN |
| SenseCraft Model Conversion | Punto de acceso **View SenseCraft Models**; convierte ONNX a RKNN (conjunto de datos de cuantización opcional) |
| Model Configuration | Model Name, Framework, Version, Type, Algorithm, Author, Description, Detection Categories (manual o importación de TXT), Post-processing (IOU, Confidence, max_obj) |
| Inference Configuration | Inference Enable, Running Model, Inference Frequency (FPS), Inference Status, Real-time Inference FPS |
| Real-time Monitoring | Campos del registro: timestamp, task_type, class_id, class_name, score, bbox, detection_count; controles para desactivar, pausar o borrar |
| Inference Output | Plantilla de salida, tipo de tarea y método: HTTP, MQTT o UART |

Detalles de los campos y flujo de trabajo: [Configurar la detección](/es/recamera_pro_ai_inference/). Integración de salida: [HTTP/UART](/es/recamera_pro_http_uart/), [MQTT](/es/recamera_pro_mqtt/).

## Record Settings

| Submódulo | Campos principales |
| --- | --- |
| Recording Configuration | Formato de grabación, reglas de activación, horarios |
| Trigger Methods | AI Inference Trigger (categorías, rango de confianza, zonas de activación), Scheduled Trigger (intervalo), GPIO Trigger (pin, estado, señal, antirrebote), Serial Trigger (puerto, comando), HTTPS Trigger (URL de activación), Loop Trigger (continuo), Sound Event Trigger (modelos de Sound Lab y categorías de sonido) |
| Schedule Management | Períodos de vigencia de las reglas de grabación |
| Storage Management | Consulta y gestión del espacio de almacenamiento del dispositivo |
| File Preview | Exploración de archivos de vídeo grabados |

Paso a paso: [Configurar la grabación de eventos](/es/recamera_pro_record_settings/) y [Encontrar grabaciones y almacenamiento](/es/recamera_pro_storage/).

## Device Info

| Submódulo | Campos principales |
| --- | --- |
| Basic Information | Versiones de hardware y software, uso de recursos del sistema |
| Time Settings | Hora del sistema |
| Network Settings | Estado de WiFi; información detallada de cada red conectada |
| Connection Settings | Activación de la conexión remota SSH, ajustes HTTP, velocidad en baudios del puerto serie |
| System Settings | Versión y actualización del firmware, reinicio, cambio de contraseña, restablecimiento de fábrica |
| Export/Import Configuration | La exportación descarga un archivo de configuración (tar); la importación lo carga y lo aplica después de reiniciar |

Detalles: [Red, hora y acceso](/es/recamera_pro_device_info/), [Actualización y recuperación del firmware](/es/recamera_pro_firmware_update/), [Copia de seguridad y restauración](/es/recamera_pro_backup_restore/).

## Terminal

- **System Log** — registros de funcionamiento en tiempo real; permite filtrar por nivel o palabras clave, borrar o descargar archivos de registro para análisis y asistencia
- **Terminal console** — inicia sesión en la consola del dispositivo desde el navegador sin una herramienta SSH (credenciales predeterminadas: `root` / `recamera`)

Detalles: [Terminal, SSH y UART de depuración](/es/recamera_pro_terminal/); recopilación de registros para asistencia: [Recopilar registros](/es/recamera_pro_qa/#recopilar-registros-para-asistencia).

<!-- TODO(verify): confirmar las credenciales predeterminadas de inicio de sesión de la interfaz web y los valores predeterminados incluidos en el firmware con la versión actual; confirmar las etiquetas exactas de los módulos en la interfaz del firmware suministrado. -->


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
