---
description: Aprende a implementar en reCamera Pro un sistema bilingüe de reconocimiento de voz en streaming, ejecutado en el dispositivo y activado por la mirada, con vistas de estado en terminal, web y RTSP.
title: Activación visual y reconocimiento de voz sin conexión
keywords:
  - reCamera Pro
  - RV1126B
  - RKNN
  - activación visual
  - reconocimiento de voz
  - Zipformer
  - IA en el borde
image: https://files.seeedstudio.com/wiki/reCamera-Pro/Application/recamera_pro_visual_wake_stt/gpt_images.png
slug: /recamera_pro_visual_wake_stt
sku: 10003420
sidebar_position: 2
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/es/recamera_pro_visual_wake_stt/
createdAt: '2026-08-24'
updatedAt: '2026-12-03'
---

# Crea un sistema de activación visual y reconocimiento de voz sin conexión con reCamera Pro

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/recamera_pro_visual_wake_stt/gpt_images.png" /></div>

## Introducción

Este proyecto implementa un flujo de interacción natural que se ejecuta íntegramente en reCamera Pro (RV1126B). La cámara detecta un rostro y estima la orientación de la cabeza. Solo después de que una persona haya mirado a la cámara de forma continua, la aplicación activa el micrófono e inicia el reconocimiento de voz en streaming. A continuación, entra en un breve período de espera para evitar activaciones repetidas.

Es adecuado para asistentes de voz, quioscos de exposición y puntos de entrada de voz en el borde que priorizan la privacidad. La visión, la evaluación de la orientación, las características de voz y la inferencia de Zipformer se ejecutan localmente. El panel web no requiere ningún servicio en la nube, proceso de Node.js, CDN ni fuente externa.

El código fuente y las futuras versiones están disponibles en el [repositorio de GitHub recamera_pro_face_stt](https://github.com/yyling0101-a11y/recamera_pro_face_stt). El repositorio contendrá el proyecto completo después de que se suba este directorio.

## Características y flujo de procesamiento

```text
GStreamer camera
  -> SCRFD face detection (RKNN)
  -> IoU tracking + PFLD 98-point landmarks (RKNN)
  -> OpenCV solvePnP head-pose estimation
  -> EMA smoothing, hysteresis, and continuous-look timer
  -> visual-wake event
  -> bilingual streaming Zipformer STT (RKNN)
```

Los estados predeterminados son `IDLE`, `FACE_DETECTED`, `ATTENTION_PENDING`, `LISTENING` y `COOLDOWN`. Se acepta una mirada cuando el valor absoluto de la guiñada es como máximo 18° y el de la inclinación es como máximo 13°. Mantener esa orientación durante 700 ms activa `LISTENING`. La captura de audio solo comienza en el estado de escucha, por lo que la aplicación no graba continuamente.

## Requisitos de hardware

- Una reCamera Pro (RV1126B, aarch64)
- Un ordenador que pueda conectarse al dispositivo mediante Ethernet virtual por USB o una LAN
- Un SDK de reCamera Pro funcional
- Elementos de GStreamer del firmware: `appsrc`, `videoconvert`, `jpegenc` y `rtpjpegpay`
- El dispositivo de audio PCM `ai_asr` proporcionado por el firmware

:::note
La entrada de audio predeterminada es `ai_asr`: 16 kHz, S16_LE, cuatro canales y el canal 0 seleccionado. Esto evita competir con el proceso del fabricante que utiliza `hw:0,0`.
:::

## Obtén el proyecto

Una vez publicado el proyecto, clónalo en el equipo de desarrollo:

```bash
git clone https://github.com/yyling0101-a11y/recamera_pro_face_stt.git
cd recamera_pro_face_stt
```

El repositorio contiene modelos de visión, modelos Zipformer, el panel web y el script de compilación cruzada. No mezcles versiones arbitrarias de RKNN Runtime: este proyecto utiliza **RKNN 2.3.2** y está dirigido a `rv1126b`.

## Compilación e implementación

### 1. Configura el SDK de reCamera Pro

El script de compilación busca el SDK en `/home/yylin/recamera_pro/recamera-pro-sdk` de forma predeterminada. Establece esta variable si el tuyo está en otra ubicación:

```bash
export RECAMERA_PRO_SDK=/absolute/path/to/recamera-pro-sdk
```

`scripts/build_recamera.sh` también valida `librknnrt.so`. Si tu SDK o entorno de ejecución utiliza otra ubicación, actualiza `qualified_rknnrt` en el script para que apunte a un entorno de ejecución RKNN 2.3.2 verificado, conservando el paso de validación de la suma de comprobación.

### 2. Compila de forma cruzada

Desde la raíz del proyecto, ejecuta:

```bash
bash scripts/build_recamera.sh
```

El script valida el SDK, carga su entorno de compilación y crea `build-recamera/deploy/`:

```text
deploy/
├── visual_wake_app
├── models/
│   ├── scrfd_500m_640_fp16.rknn
│   ├── pfld_98_112_fp16.rknn
│   └── stt/                         # encoder, decoder, joiner, and vocabulary
└── web/dashboard.html
```

### 3. Copia el paquete de implementación al dispositivo

Copia el **contenido** del directorio de implementación en un directorio de reCamera Pro. Para un dispositivo en `192.168.42.1`:

```bash
scp -r build-recamera/deploy/* root@192.168.42.1:/userdata/visual-wake/
ssh root@192.168.42.1
cd /userdata/visual-wake
chmod +x visual_wake_app
```

:::tip
Mantén los directorios `models/` y `web/` en las rutas relativas indicadas. La aplicación utiliza esas rutas relativas predeterminadas para cargar sus recursos.
:::

## Ejecuta la aplicación

Ejecuta la aplicación desde su directorio de implementación:

```bash
./visual_wake_app
```

Durante el funcionamiento normal, los eventos relevantes aparecen en la terminal:

```text
VISUAL_WAKE track=1
STT_RESULT 打开灯
```

### Opciones de inicio

Utiliza el siguiente comando para ver todas las opciones compatibles con el ejecutable en el dispositivo:

```bash
./visual_wake_app --help
```

Las opciones se pueden combinar. Por ejemplo, este comando verifica únicamente el flujo de procesamiento visual y desactiva los servicios de red:

```bash
./visual_wake_app --no-stt --no-rtsp --no-web --debug
```

#### Cámara y activación visual

| Opción | Valor predeterminado | Descripción |
| --- | --- | --- |
| `--detector FILE` | `models/scrfd_500m_640_fp16.rknn` | Ruta al modelo RKNN de detección facial SCRFD. |
| `--landmark FILE` | `models/pfld_98_112_fp16.rknn` | Ruta al modelo RKNN PFLD de 98 puntos de referencia. |
| `--camera DEVICE` | `/dev/video13` | Dispositivo de cámara leído por GStreamer. |
| `--width N` | `1920` | Anchura solicitada para la captura de la cámara. |
| `--height N` | `1080` | Altura solicitada para la captura de la cámara. |
| `--fps N` | `30` | Frecuencia de fotogramas solicitada para la cámara; la frecuencia de procesamiento depende del tiempo de inferencia. |
| `--attention-dropout-ms N` | `250` | Período de gracia, en milisegundos, para una orientación brevemente no válida después de que comience la atención. Establece `0` para desactivarlo. |
| `--no-stt` | STT activado | No iniciar el reconocimiento de voz; probar únicamente la máquina de estados de activación visual. |

#### Reconocimiento de voz y detección del final de la intervención

| Opción | Valor predeterminado | Descripción |
| --- | --- | --- |
| `--stt-encoder FILE` | `models/stt/encoder-epoch-99-avg-1-rv1126b.rknn` | Ruta al modelo codificador de Zipformer. |
| `--stt-decoder FILE` | `models/stt/decoder-epoch-99-avg-1-rv1126b.rknn` | Ruta al modelo decodificador de Zipformer. |
| `--stt-joiner FILE` | `models/stt/joiner-epoch-99-avg-1-rv1126b.rknn` | Ruta al modelo de unión de Zipformer. |
| `--stt-vocab FILE` | `models/stt/vocab.txt` | Ruta al vocabulario. Debe coincidir con el conjunto de modelos seleccionado. |
| `--audio-device NAME` | `ai_asr` | Nombre del dispositivo de audio ALSA/`arecord`. |
| `--audio-channels N` | `4` | Número total de canales en la entrada PCM. |
| `--audio-channel N` | `0` | Canal que se utilizará; establece `-1` para promediar todos los canales. |
| `--stt-chunk-ms N` | `160` | Duración de cada fragmento de audio enviado a STT, en milisegundos. |
| `--speech-rms-threshold F` | `0.006` | Umbral RMS que detecta el inicio de la voz; auméntalo en entornos más ruidosos. |
| `--stt-min-speech-ms N` | `160` | Duración mínima de voz aceptada en una sesión de reconocimiento, en milisegundos. |
| `--stt-end-silence-ms N` | `2500` | Duración del silencio que finaliza el reconocimiento después de que comienza la voz, en milisegundos. |
| `--stt-start-timeout-ms N` | `4000` | Tiempo de espera si la voz no comienza después de la activación visual, en milisegundos. |
| `--stt-max-ms N` | `30000` | Duración máxima de una sesión de escucha y reconocimiento, en milisegundos. |

#### Visualización en RTSP, web y terminal

| Opción | Valor predeterminado | Descripción |
| --- | --- | --- |
| `--no-rtsp` | RTSP activado | Desactivar la transmisión RTSP anotada con recuadros faciales, puntos de referencia y orientación. |
| `--rtsp-port PORT` | `8554` | Puerto del servidor RTSP. |
| `--rtsp-mount PATH` | `/visual-wake` | Ruta de montaje RTSP; por ejemplo, `/demo` produce `rtsp://DEVICE_IP:8554/demo`. |
| `--rtsp-width N` | `960` | Anchura de salida RTSP. |
| `--rtsp-height N` | `540` | Altura de salida RTSP. |
| `--rtsp-fps N` | `15` | Frecuencia de fotogramas declarada para la salida RTSP; la frecuencia real depende del rendimiento de inferencia. |
| `--no-web` | Servicio web activado | Desactivar el panel HTTP y WebSocket. |
| `--web-port PORT` | `8080` | Puerto para el panel web y el punto de comprobación de estado. |
| `--web-page PATH` | `web/dashboard.html` | Ruta a una página de panel personalizada. |
| `--dashboard` | Desactivado | Mostrar un panel en la terminal interactiva local. No se puede combinar con `--debug`. |
| `--debug` | Desactivado | Mostrar registros de inicio, orientación por fotograma, nivel de audio, RTSP, contrato de tensores y rendimiento de STT. No se puede combinar con `--dashboard`. |

## Dos formas de supervisar el sistema

### Panel de terminal

Utiliza `--dashboard` en una terminal interactiva:

```bash
./visual_wake_app --dashboard
```

La terminal debe tener al menos 80×18 caracteres. El panel izquierdo muestra el estado de STT, el texto parcial y los resultados finales; el panel derecho muestra el número de rostros, si están orientados hacia la cámara, los ángulos de orientación, el estado del cliente RTSP y la latencia de visión. Pulsa `Ctrl-C` para restaurar la terminal normal. `--dashboard` no se puede combinar con `--debug`.

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/recamera_pro_visual_wake_stt/dashboard.png" /></div>

### Panel web

De forma predeterminada, la aplicación inicia un servicio HTTP/WebSocket en todas las interfaces de red. Abre esta dirección desde un ordenador o teléfono:

```text
http://DEVICE_IP:8080/
```

Por ejemplo, para una conexión de red virtual por USB:

```text
http://192.168.42.1:8080/
```

La página se conecta automáticamente a `ws://DEVICE_IP:8080/ws` y vuelve a conectarse después de las interrupciones. Muestra transcripciones parciales y finales, estado visual, número de rostros, guiñada/inclinación/balanceo, estado de RTSP y un gráfico de latencia. El punto de comprobación de estado es `http://DEVICE_IP:8080/health`. Utiliza `--web-port 8081` para usar otro puerto o `--web-page PATH` para una página personalizada.

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/recamera_pro_visual_wake_stt/web.png" /></div>

## Visualiza la transmisión de vídeo anotada

La aplicación inicia un servidor RTSP de forma predeterminada:

```text
rtsp://DEVICE_IP:8554/visual-wake
```

En el ordenador anfitrión, utiliza:

```bash
ffplay -rtsp_transport tcp rtsp://192.168.42.1:8554/visual-wake
```

La superposición muestra recuadros faciales, los 98 puntos de referencia, los valores sin procesar de guiñada e inclinación, `facing=YES/NO` y el estado actual. El verde indica que la orientación está dentro de los umbrales de entrada, el naranja indica que es válida pero está fuera de los umbrales y el rojo indica que no es válida.

## Ajuste

La ubicación de la cámara, las características de la lente y el ruido ambiental afectan a la experiencia. Realiza los ajustes en este orden:

1. Utiliza `--debug` para observar la guiñada y la inclinación mientras miras a la cámara y, después, ajusta los umbrales de entrada.
2. Ajusta `--attention-dropout-ms` para oclusiones breves; utiliza `0` para desactivar el período de gracia.
3. Observa el RMS del audio en el entorno de destino y ajusta `--speech-rms-threshold`.
4. Utiliza `--stt-end-silence-ms`, `--stt-start-timeout-ms` y `--stt-max-ms` para equilibrar la capacidad de respuesta con los comandos más largos.

El controlador utiliza suavizado EMA e histéresis de entrada y salida. Una sola pose no válida nunca activa la escucha ni reinicia inmediatamente un temporizador de atención activo, mientras que la pérdida del seguimiento facial restablece el estado de inmediato.

## Solución de problemas

| Problema | Causa probable | Solución |
| --- | --- | --- |
| La compilación no encuentra OpenCV o RKNN | Falta el entorno del SDK o el entorno de ejecución es incompatible | Comprueba `RECAMERA_PRO_SDK`, carga `env.sh` del SDK y utiliza RKNN 2.3.2. |
| No se encuentran los archivos del modelo | No se conservó la estructura de despliegue | Confirma que `models/` y `web/dashboard.html` existen en el directorio de ejecución. |
| La activación visual nunca se produce | Cámara incorrecta, umbrales estrictos o rostro pequeño | Utiliza `--debug` y la superposición RTSP para comprobar `/dev/video13`, los puntos de referencia y la guiñada/cabeceo. |
| STT informa de un error de audio | `ai_asr` no está disponible o su formato es diferente | En el dispositivo, prueba `arecord -D ai_asr -f S16_LE -r 16000 -c 4 -d 5 /tmp/test.wav`. |
| La página web no está disponible | No se puede acceder al puerto o se desactivó el servicio web | No utilices `--no-web`; prueba `http://DEVICE_IP:8080/health`. |
| No se puede reproducir RTSP | Problema de red, puerto o complemento de GStreamer | Utiliza la reproducción por TCP y comprueba los elementos de GStreamer necesarios en el firmware. |

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintos niveles de soporte y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
