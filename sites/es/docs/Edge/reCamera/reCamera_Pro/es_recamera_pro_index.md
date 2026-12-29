---
description: "Empieza aquí: encuentra la guía adecuada para lo que quieras hacer con reCamera Pro."
title: reCamera Pro
keywords:
  - reCamera
  - reCamera Pro
  - IA en el borde
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro
sku: 10003420
last_update:
  date: '2026-12-28'
  author: Seeed Studio
url: https://wiki.seeedstudio.com/es/recamera_pro/
createdAt: '2026-09-21'
updatedAt: '2026-12-22'
---

# Empieza aquí

reCamera Pro es una cámara con IA basada en el SoC Rockchip RV1126B (Cortex-A53 de cuatro núcleos a 1,2 GHz, NPU de 3 TOPS), con una cámara 4K (SC850SL, 4K a 30 FPS), una IMU de 6 ejes, entrada de micrófono, un altavoz de 1 W, 16 GB de eMMC más una ranura para tarjetas SD y numerosas interfaces de expansión (GPIO, UART, CAN, MIPI-DSI). Todas las funciones del dispositivo —vista previa en directo, detección por IA, grabación de eventos y entrenamiento de modelos de sonido— se pueden controlar desde la interfaz web integrada, y es posible lograr una integración más profunda mediante la API HTTP y el SDK nativo.

Esta página te ayuda a encontrar la guía adecuada: elige lo que quieras hacer a continuación o sigue la ruta de inicio predeterminada si es tu primera vez.

<!-- TODO(O1, según el mapa de migración): añadir una captura de pantalla real de la vista previa como imagen de presentación de las capacidades (de los recursos de la página de vista previa en directo); verificar todas las afirmaciones de esta introducción con el firmware de producción antes del lanzamiento. -->

## Ruta de inicio predeterminada

¿Es tu primera vez con reCamera Pro? Sigue estos tres pasos en orden:

1. [Inicio rápido: observa tu primera detección por IA](/es/recamera_pro_getting_started/) — enciende el dispositivo, inicia sesión en la interfaz web y observa una detección en directo.
2. [Primera tarea: detectar y grabar](/es/recamera_pro_first_recording/) — convierte una detección en una grabación de evento y reprodúcela.
3. [Accede al dispositivo mediante Wi-Fi](/es/recamera_pro_wifi_access/) — pasa de la conexión directa a tu red local.

## ¿Qué quieres hacer?

### 1. Primeros pasos

- [Observa tu primera detección por IA](/es/recamera_pro_getting_started/)
- [Detecta y graba tu primer evento](/es/recamera_pro_first_recording/)
- [Accede al dispositivo mediante Wi-Fi](/es/recamera_pro_wifi_access/)

### 2. Crea tu aplicación

- [Obtén una vista previa, toma fotos y graba manualmente](/es/recamera_pro_live_preview/)
- [Ajusta la calidad de imagen y el rendimiento con poca luz](/es/recamera_pro_image_quality/) — incluye la muestra con poca luz de 0,3 lux <!-- TODO(O1/B2): enlazar la muestra real de 0,3 lux una vez capturada y verificada en la página de calidad de imagen; no inventar imágenes de muestra. -->
- [Visualiza la transmisión en un reproductor externo (RTSP)](/es/recamera_pro_rtsp/)
- [Configura la visualización en pantalla (OSD) y las máscaras de privacidad](/es/recamera_pro_osd_masks/)
- [Configura la detección: clases, umbrales y programación](/es/recamera_pro_ai_inference/)
- [Configura la grabación de eventos](/es/recamera_pro_record_settings/) y [encuentra tus grabaciones y gestiona el almacenamiento](/es/recamera_pro_storage/)
- [Entrena tu propio modelo de sonido](/es/recamera_pro_acoustic_lab_usage/) y [activa la captura mediante sonido](/es/recamera_pro_sound_trigger/)
- [Envía los resultados de detección: MQTT](/es/recamera_pro_mqtt/) · [HTTP / UART](/es/recamera_pro_http_uart/)
- [Activa la captura desde un dispositivo externo](/es/recamera_pro_uart_usage/)
- [Alertas activadas por sonido en Home Assistant](/es/recamera_pro_ha_sound_alert/)
- [Realiza tu primera llamada a la API](/es/recamera_pro_api_quick_start/)

### 3. Usa tu propio modelo

- [Elige una ruta de despliegue de modelos](/es/recamera_pro_model_path/)
- [Carga y configura un modelo RKNN](/es/recamera_pro_rknn_upload/)
- [Convierte modelos ONNX con SenseCraft](/es/recamera_pro_sensecraft/)
- [Convierte modelos con RKNN-Toolkit2](/es/recamera_pro_rknn_model_conversion/)
- [Valida el rendimiento del modelo en el dispositivo](/es/recamera_pro_model_validate/)

### 4. Desarrolla tu propia aplicación

- [Elige una ruta de desarrollo](/es/recamera_pro_dev_path/)
- [Crea una aplicación mínima con el SDK](/es/recamera_pro_sdk_setup/)
- [Terminal, SSH y UART de depuración](/es/recamera_pro_terminal/)
- [Usa la Skill (SDK de Python)](/es/recamera_pro_python_sdk_skill/)
- [Canalizaciones de cámara / audio / inferencia](/es/recamera_pro_media_dev/)
- Periféricos: [datos de la IMU](/es/recamera_pro_imu_usage/) · [pantalla MIPI-DSI](/es/recamera_pro_mipi_dsi_screen_usage/) · [altavoz y volumen](/es/recamera_pro_speaker_usage/) · [pines GPIO](/es/recamera_pro_gpio_guide/)
- Ejemplos: [detección de inclinación y sacudidas](/es/recamera_pro_imu_tilt_shake_detection/) · [activación visual + reconocimiento de voz](/es/recamera_pro_visual_wake_stt/)
- [Imagen experimental de Debian 13](/es/recamera_pro_debian/)

### 5. Despliegue y mantenimiento

- [Lista de comprobación previa al despliegue](/es/recamera_pro_deploy_checklist/)
- [Red, hora y control de acceso](/es/recamera_pro_device_info/)
- [Haz una copia de seguridad y restaura la configuración](/es/recamera_pro_backup_restore/)
- [Actualización y recuperación del firmware](/es/recamera_pro_firmware_update/)

### 6. Referencia

- [Especificaciones de hardware y diagramas de interfaces](/es/recamera_pro_hardware_specifications/)
- [Índice de campos y botones de la interfaz web](/es/recamera_pro_webui_reference/)
- [Compatibilidad de modelos y formatos de salida](/es/recamera_pro_model_compatibility/)
- [Descargas y notas de la versión](/es/recamera_pro_downloads/)
- [Referencia de la API](/es/recamera_pro_api_introduction/)

### 7. Solución de problemas

- [Soluciona problemas según el síntoma](/es/recamera_pro_qa/#solucionar-problemas-según-el-síntoma)
- [Recopila registros para soporte](/es/recamera_pro_qa/#recopilar-registros-para-soporte)
- [Solución de problemas de llamadas a la API](/es/recamera_pro_qa/#solucionar-problemas-de-llamadas-a-la-API)

## Capacidades de un vistazo

<!-- TODO(O1, según «estado de las capacidades» del mapa de migración): crear la matriz de estado de las capacidades a partir del firmware de producción; para cada capacidad (detección por IA, grabación de eventos, entrenamiento de sonido/Acoustic Lab, transmisión RTSP, salida MQTT/HTTP/UART, activación externa, API), indicar la disponibilidad y las limitaciones conocidas. Fuentes: Ai_Inference §Descripción general de las funciones, Acoustic Lab §Introducción, imagen real de la vista previa en directo. No inventar datos sobre el firmware; verificar versión por versión. -->

- **Visión con IA** — detección de objetos y personas en el dispositivo con clases, umbrales y horarios configurables.
- **Detección de sonido** — Acoustic Lab para entrenar modelos de sonido personalizados; el sonido puede activar capturas y alertas.
- **Grabación** — grabación manual y grabación basada en eventos con gestión del almacenamiento.
- **Transmisión** — vista previa en directo en la interfaz web y salida RTSP a reproductores externos.
- **Integración** — API HTTP, salida de resultados por MQTT/HTTP/UART, activadores externos GPIO/UART y ejemplo de Home Assistant.
- **Desarrollo** — SDK nativo, flujo de trabajo con agentes de programación con IA y Debian 13 experimental.

## Próximos pasos

- ¿Es tu primera vez aquí? Empieza con la [ruta de inicio predeterminada](#ruta-de-inicio-predeterminada) anterior.
- ¿Traes tu propio modelo? Ve a [Usa tu propio modelo](/es/recamera_pro_model_path/).
- ¿Escribes código? Ve a [Desarrolla tu propia aplicación](/es/recamera_pro_dev_path/).
- ¿Algo no funciona? Consulta [Solución de problemas](/es/recamera_pro_qa/).
