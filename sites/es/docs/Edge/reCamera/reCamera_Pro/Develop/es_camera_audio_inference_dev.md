---
description: Desarrolla canalizaciones de captura de cámara, captura y reproducción de audio, inferencia RKNN y transmisión RTSP en tus propias aplicaciones de reCamera Pro.
title: Desarrollo con cámara, audio e inferencia
keywords:
  - reCamera
  - reCamera Pro
  - RV1126B
  - GStreamer
  - RKNN
  - ALSA
  - RTSP
  - IA en el borde
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_media_dev
sku: 10003420
sidebar_position: 4
sidebar_label: 'Trabajar con cámara, audio e inferencia'
last_update:
  date: '2026-12-28'
  author: yylin
url: https://wiki.seeedstudio.com/es/recamera_pro_media_dev/
createdAt: '2026-09-21'
updatedAt: '2026-12-22'
---

# Desarrollo con cámara, audio e inferencia

Esta página describe los componentes básicos de una aplicación nativa de reCamera Pro: captura de cámara con GStreamer, captura y reproducción de audio con ALSA, inferencia RKNN y salida de vídeo RTSP. Toda la información procede de proyectos funcionales en el dispositivo; la mayoría de los ejemplos provienen de la aplicación [Activación visual y reconocimiento de voz sin conexión](/es/recamera_pro_visual_wake_stt/).

Para configurar el entorno y realizar el despliegue, consulta [SDK y aplicación mínima](/es/recamera_pro_sdk_setup/).

## Canalización de referencia

Una aplicación completa de IA en el dispositivo encadena las siguientes etapas. Esta es la canalización real del proyecto Visual Wake:

```text
GStreamer camera
  -> SCRFD face detection (RKNN)
  -> IoU tracking + PFLD 98-point landmarks (RKNN)
  -> OpenCV solvePnP head-pose estimation
  -> EMA smoothing, hysteresis, and continuous-look timer
  -> visual-wake event
  -> bilingual streaming Zipformer STT (RKNN)
```

El punto clave para tu propia aplicación: los fotogramas de la cámara pasan por GStreamer, cada fotograma (o una copia reducida) se envía a uno o varios modelos RKNN y la lógica de la aplicación consume las salidas de los modelos. La captura de audio solo comienza cuando la lógica de la aplicación la solicita; la aplicación no graba continuamente.

## Captura de cámara

- Dispositivo de cámara: `/dev/video13`, leído por GStreamer (`v4l2src`)
- Formato de captura predeterminado: `1920x1080` a un máximo de 30 fps; la velocidad de procesamiento real depende del tiempo de inferencia
- Elementos de GStreamer del firmware utilizados por proyectos funcionales: `appsrc`, `videoconvert`, `jpegenc`, `rtpjpegpay`

Captura fotogramas en tu aplicación mediante una canalización de GStreamer y, a continuación, realiza el preprocesamiento exacto que requiere tu modelo.

:::warning
No envíes los bytes NV12 de la cámara directamente a un modelo RGB o BGR. La canalización o la aplicación debe realizar la conversión de NV12 a RGB/BGR y la normalización que requiere el modelo; un orden de colores o una normalización incorrectos producen colores y resultados de inferencia erróneos.
:::

## Captura y reproducción de audio

### Entrada de micrófono

El firmware proporciona un dispositivo de audio PCM dedicado para las aplicaciones:

- Nombre del dispositivo: `ai_asr` — 16 kHz, S16_LE, cuatro canales; normalmente se selecciona el canal 0
- El uso de `ai_asr` evita competir con el proceso del proveedor que controla `hw:0,0`

Graba un clip de prueba directamente en el dispositivo para verificar la ruta de entrada de audio:

```bash
arecord -D ai_asr -f S16_LE -r 16000 -c 4 -d 5 /tmp/test.wav
```

### Salida de altavoz

El altavoz integrado se controla mediante la interfaz ALSA estándar de Linux. Reproduce un archivo WAV con:

```bash
aplay test.wav
```

`aplay` es un reproductor PCM de ALSA: solo puede reproducir datos PCM/WAV y no puede decodificar MP3. Si es necesario, realiza primero la conversión:

```bash
ffmpeg -i test.mp3 test.wav
```

El control de volumen y la enumeración de dispositivos (`aplay -l`, `amixer`) se describen en [Reproducir audio y controlar el volumen](/es/recamera_pro_speaker_usage/).

{/* TODO(verify): document how the vendor audio service coexists with user applications — which processes hold hw:0,0, how to release audio/camera resources safely, and how to restore vendor services after stopping them */}

## Inferencia RKNN

- Utiliza la **API de C de RKNN Runtime** para aplicaciones nativas en C/C++; `rknn-toolkit-lite2` no se utiliza en este flujo de trabajo
- Versión del kit de herramientas y del entorno de ejecución: **RKNN-Toolkit2 2.3.2 / RKNN Runtime 2.3.2**, destino `rv1126b`
- Enlaza con una versión de RKNN Runtime compatible con la placa y utiliza el entorno de ejecución ya instalado en el dispositivo; tu aplicación no debe reemplazarlo
- Una conversión correcta del modelo no garantiza una inferencia correcta: compara la salida numérica de RKNN con la del modelo ONNX de origen y mantén explícito el preprocesamiento

La conversión de modelos desde ONNX (incluida la cuantización FP16 e INT8 con imágenes de calibración) se explica en [Usar la habilidad (SDK de Python)](/es/recamera_pro_python_sdk_skill/) y en la sección de despliegue de modelos de esta wiki.

## Salida de vídeo RTSP

Las aplicaciones pueden publicar una transmisión de vídeo con anotaciones mediante RTSP para la supervisión remota. El proyecto Visual Wake ejecuta un servidor RTSP con estos valores predeterminados:

| Elemento | Valor predeterminado |
| --- | --- |
| Puerto | `8554` |
| Ruta de montaje | `/visual-wake` |
| Resolución de salida | `960x540` |
| Frecuencia de fotogramas declarada | 15 fps (la frecuencia real depende del rendimiento de inferencia) |

Reproduce la transmisión desde un ordenador anfitrión mediante transporte TCP:

```bash
ffplay -rtsp_transport tcp rtsp://192.168.42.1:8554/visual-wake
```

El firmware original también proporciona su propia transmisión RTSP para la canalización configurada en la interfaz web; consulta la documentación de RTSP en la sección Crea tu propia aplicación.

{/* TODO(verify): document whether a user application's RTSP server can run at the same time as the stock firmware's RTSP service, and which ports each uses by default */}

## Herramientas de supervisión y depuración

Las aplicaciones funcionales muestran su estado a través de varios canales; adopta el que mejor se adapte a tu proyecto:

- **Eventos de terminal** — imprime en la salida estándar eventos que permiten tomar medidas (por ejemplo, `VISUAL_WAKE track=1`, `STT_RESULT ...`)
- **Registro de depuración** — registros de inicio, pose por fotograma, nivel de audio, RTSP y rendimiento de inferencia activados mediante la opción `--debug`
- **Panel web** — un servicio HTTP/WebSocket (puerto predeterminado `8080`, punto de acceso de estado `/health`) sin dependencia de la nube
- **Panel de terminal** — una vista interactiva dentro de la terminal (mínimo de 80×18 caracteres)

## Solución rápida de problemas

| Problema | Causa probable | Solución |
| --- | --- | --- |
| No hay fotogramas de la cámara | Dispositivo de vídeo incorrecto | Comprueba que `/dev/video13` existe y que otro proceso no lo está utilizando |
| Colores incorrectos o detecciones deficientes | Conversión de NV12 a RGB/BGR o normalización incorrecta | Vuelve a comprobar los requisitos del modelo; haz explícito el preprocesamiento |
| La captura de audio falla | `ai_asr` no está disponible o el formato es diferente | Ejecuta en el dispositivo el comando de prueba `arecord` indicado anteriormente |
| No se puede reproducir RTSP | Problema de red, puerto o complemento de GStreamer | Utiliza la reproducción mediante TCP y comprueba los elementos de GStreamer requeridos en el firmware |

Para problemas que afectan a todo el dispositivo, consulta [Solución de problemas](/es/recamera_pro_qa/#solucionar-problemas-por-síntoma).

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diversas formas de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para satisfacer diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
