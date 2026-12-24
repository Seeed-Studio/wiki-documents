---
description: "Añade detección de fuego y humo en tiempo real a cámaras IP RTSP existentes con reComputer RK3576, RK3588, Jetson Orin (J40 / J30), o de forma autónoma con reCamera Pro / reCamera 2002: selección de hardware, filtrado temporal, interfaces MQTT, pasos de implementación y rendimiento medido."
title: 'Detección de fuego y humo con IA en el borde: selección, interfaces, implementación y datos medidos'
sidebar_label: Detección de fuego y humo con IA en el borde
keywords:
  - detección de fuego
  - detección de humo
  - IA en el borde
  - RTSP
  - MQTT
  - YOLO11
  - filtrado temporal
  - reComputer
  - RK3576
  - RK3588
  - Jetson Orin NX
  - Jetson Orin Nano
  - reCamera Pro
  - reCamera 2002
image: https://files.seeedstudio.com/ReferenceDesign/landpage_asset/fire_smoke_detection/fire_smoke_detection_cover-01de30ce.webp
slug: /solutions/fire-smoke-detection
sidebar_position: 5
last_update:
  date: 12/24/2026
  author: seeed-solutions-hub
createdAt: '2026-12-24'
updatedAt: '2026-12-24'
url: https://wiki.seeedstudio.com/es/solutions/fire-smoke-detection/
generated_from: sensecraft-solutions@fire_smoke_detection
---

:::caution[Antes de confiar en esta solución: límites de las alertas auxiliares no certificadas]
**Solo para alertas visuales auxiliares.** Este diseño de referencia **no** es un dispositivo de seguridad para la vida ni un sistema certificado de alarma contra incendios y **no puede sustituir** a los detectores físicos de humo o calor certificados según UL, EN o GB, los paneles de rociadores ni la infraestructura obligatoria de protección contra incendios.

La detección visual de fuego y humo está sujeta tanto a **detecciones omitidas (falsos negativos)** como a **falsas alarmas (falsos positivos)**, según el tamaño de las llamas o del humo, la distancia de la cámara, las obstrucciones, la iluminación, la dispersión por el viento, el vapor o la niebla, o el deslumbramiento intenso por contraluz o faros. Mantén siempre instaladas alarmas físicas contra incendios certificadas y valida los umbrales (`conf_threshold`, `min_hits`, `window_size`) con grabaciones de tus propias cámaras antes de conectar las alertas MQTT a cualquier flujo de notificación operativo.
:::

## Qué hace esta solución

Conecta cámaras IP RTSP existentes a un equipo de IA en el borde (o implementa la solución directamente en una cámara de IA reCamera autónoma) para detectar **`smoke`** y **`fire`** en fases tempranas de forma local dentro de tu LAN. Los fotogramas entrantes pasan por un detector YOLO11n y un filtro temporal de ventana deslizante (`min_hits=5` fotogramas positivos dentro de `window_size=8` fotogramas, con un tiempo de retención de `cooldown_s=5.0`) para suprimir los falsos positivos causados por deslumbramientos nocturnos en un solo fotograma. Después, se emiten alertas JSON estructuradas `fire_smoke.alert/1` mediante MQTT, mientras se muestra un monitor web SenseCraft bilingüe (`zh`/`en`) en el puerto HTTP `8082`.

Se admiten dos opciones de implementación con la versión de contenedor `0.1.0-ippfix` (y los entornos de ejecución de cámara `vision-generic` `0.1.1` / `vision-edge` `0.1.0`):

- **Cámara IP + equipo de IA en el borde (`ip_camera_box`)**: Ejecuta Docker Compose (`fire-smoke-vision` + `eclipse-mosquitto:2.0` local) en `reComputer RK3576`, `reComputer RK3588`, `reComputer J40` (Jetson Orin NX) o `reComputer J30` (Jetson Orin Nano 8GB).
  - **Vídeo de demostración integrado como alternativa**: Si se deja `RTSP_URL` vacío durante la implementación, se reproducen automáticamente en bucle los clips de demostración incluidos (`fire_smoke_alert.mp4` y `normal_scene.mp4`), lo que permite verificar las superposiciones, el filtrado temporal y las alertas MQTT antes de conectar cámaras en directo.
  - **Modo RTSP en directo**: Al proporcionar la `RTSP_URL` de la cámara en el formulario de implementación, o actualizarla durante la ejecución mediante el monitor web (`POST /api/rtsp`, guardada en `./data/rtsp_source.json` para conservarla entre reinicios del contenedor mediante `./data:/app/data`), el flujo cambia a la vigilancia con la cámara en directo.
- **Cámara inteligente con IA (`ai_camera`)**: Ejecuta la detección de fuego y humo INT8 y `temporal_debounce` directamente en **reCamera Pro** (NPU RV1126B mediante `vision-generic` `0.1.1`) o **reCamera 2002** (TPU SG2002 mediante `vision-edge` `0.1.0`), sin un equipo de cómputo externo, y publica el mismo esquema MQTT `fire_smoke.alert/1`.

- Selección de hardware e implementación con un clic: [Página del diseño de referencia](https://www.seeed.cc/solutions/reference-designs/fire_smoke_detection)

<div class="info-section">
    <ul class="info-list">
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
            </div>
            <div class="info-content">
                <h3>Inferencia RTSP local</h3>
                <p>Se conecta directamente a cámaras RTSP existentes de exteriores, patios, almacenes y garajes sin subir vídeos a la nube.</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div class="info-content">
                <h3>Supresión de deslumbramientos nocturnos</h3>
                <p>Entrenado con D-Fire y ejemplos negativos difíciles, y controlado mediante filtrado temporal de ventana deslizante (por defecto, 5 detecciones en 8 fotogramas) para suprimir los falsos positivos causados por farolas y faros.</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" /></svg>
            </div>
            <div class="info-content">
                <h3>Contrato unificado de alertas MQTT</h3>
                <p>Publica cargas JSON <code>fire_smoke.alert/1</code> agrupadas a 1 Hz con el estado de alarma filtrado temporalmente y coordenadas porcentuales normalizadas en todas las plataformas compatibles.</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15.91 11.672a.375.375 0 010 .656l-5.603 3.113a.375.375 0 01-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112z" /></svg>
            </div>
            <div class="info-content">
                <h3>Monitor web bilingüe y demostración integrada</h3>
                <p>Incluye un monitor web SenseCraft en directo (<code>zh</code>/<code>en</code>) con 4 tarjetas de indicadores, una tabla de detecciones normalizadas y reproducción de demostración integrada cuando se deja vacío <code>RTSP_URL</code>.</p>
            </div>
        </li>
    </ul>
</div>

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/fire_smoke_detection/architecture-en-1720952b.png" alt="Fire and smoke edge vision detection system architecture" />
</div>

*Arquitectura del sistema: las cámaras IP RTSP existentes transmiten por LAN a un equipo de IA en el borde que aloja el monitor web SenseCraft (`HTTP 8082`) y publica alertas `fire_smoke.alert/1` (`MQTT 1883`).*

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/Solution/landpage_asset/fire-smoke-detection/panel-dashboard-alert-en-41163e5c.png" alt="SenseCraft Web Monitor showing active fire and smoke detection bounding boxes and normalized coordinates" />
</div>

*Monitor web en directo (inglés): detección activa de fuego (`0.89`) y humo (`0.79`) en imágenes nocturnas de videovigilancia, con un indicador de alarma filtrada temporalmente y coordenadas normalizadas de los cuadros delimitadores.*

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/Solution/landpage_asset/fire-smoke-detection/panel-dashboard-normal-en-8eeed970.png" alt="SenseCraft Web Monitor showing normal night streetlamp glare scene with zero false alarms" />
</div>

*Monitor web en directo: escena nocturna con deslumbramiento de farolas que mantiene el estado normal sin falsos positivos.*

## Qué hardware necesitas

### Opción A: cámara IP + equipo de IA en el borde (`ip_camera_box`)

#### La cámara

Funciona cualquier cámara IP fija que ofrezca una transmisión RTSP estándar (Hikvision, Dahua, Uniview y cámaras ONVIF genéricas). Utiliza un soporte de montaje estable y codificación de vídeo H.264 para obtener la máxima compatibilidad con OpenCV/FFmpeg.

:::caution[Consejos para la transmisión de la cámara]
- Si tu cámara (por ejemplo, Uniview) utiliza **Ultra 265 / H.265** de forma predeterminada, cambia la transmisión deseada a **H.264** en la interfaz web de la cámara para garantizar una decodificación fiable en todas las plataformas.
- Prueba la URL exacta `rtsp://<user>:<pass>@<ip>:554/...` en VLC desde la misma LAN antes de la implementación.
- Evita apuntar las cámaras directamente hacia faros de vehículos sin protección o hacia el intenso resplandor del atardecer; ajusta `conf_threshold` y `min_hits` si persiste el deslumbramiento.
:::

#### El equipo de borde

| | Equipo | Acelerador y entorno de ejecución | Modelo y precisión | Imagen (`0.1.0-ippfix`) | Espacio libre en disco | Estado de verificación |
|---|---|---|---|---|---|---|
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/3/5/3576_gif_26__3_1.gif" alt="reComputer RK3576" width="110" /> | [reComputer RK3576 Serie](https://www.seeedstudio.com/reComputer-RK3576-30-p-6815.html)<br />NPU Rockchip (6 TOPS) | RKNN Lite (montaje vinculado de `librknnrt.so` `2.3.2` del equipo) | `fire_smoke_yolo11n.rk3576.rknn`<br />FP16, 640×640 | `fire-smoke-vision-rk:0.1.0-ippfix` | ≥ 4 GB | Verificado de extremo a extremo en hardware (`0.1.0-ippfix`) |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/3/5/3588_26__1.png" alt="reComputer RK3588" width="110" /> | [reComputer RK3588 Serie](https://www.seeedstudio.com/reComputer-RK3588-30-p-6817.html)<br />NPU Rockchip | RKNN Lite (montaje vinculado de `librknnrt.so` `2.3.2` del equipo) | `fire_smoke_yolo11n.rk3588.rknn`<br />FP16, 640×640 | `fire-smoke-vision-rk:0.1.0-ippfix` | ≥ 4 GB | Equivalencia en un solo fotograma verificada en hardware |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-114110311-recomputer-super-j3010_1.jpg" alt="reComputer J40 Series" width="110" /> | [reComputer J40 Serie](https://www.seeedstudio.com/reComputer-Super-J4012-p-6443.html)<br />Jetson Orin NX (8GB / 16GB) | TensorRT 10.3 + `libcudart` del equipo (JetPack 6.x) | `fire_smoke_yolo11n.onnx` → `.engine` FP16 en el dispositivo (640×640) | `fire-smoke-vision-jetson:0.1.0-ippfix` | ≥ 8 GB | Verificado de extremo a extremo en hardware (`0.1.0-ippfix`) |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-114110311-recomputer-super-j3010-nano-8g.jpg" alt="reComputer J30 Series" width="110" /> | [reComputer J30 Serie](https://www.seeedstudio.com/reComputer-Super-J3011-p-6444.html)<br />Jetson Orin Nano 8GB | TensorRT 10.3 + `libcudart` del equipo (JetPack 6.x) | `fire_smoke_yolo11n.onnx` → `.engine` FP16 en el dispositivo (640×640) | `fire-smoke-vision-jetson:0.1.0-ippfix` | ≥ 8 GB | Comparte la pila Compose de Jetson; se ha verificado que los paquetes CUDA/TRT/cuDLA de JetPack 6.2 son idénticos a los de J40 (pendiente una prueba independiente de rendimiento de `0.1.0-ippfix`) |

### Opción B: Cámara inteligente con IA (`ai_camera`, autónoma)

| | Cámara | Acelerador y entorno de ejecución | Modelo y precisión | Interfaces | Estado de verificación |
|---|---|---|---|---|---|
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/0/100021896main_4.jpg" alt="reCamera Pro" width="110" /> | [reCamera Pro](https://www.seeedstudio.com/reCamera-Pro-p-5984.html)<br />NPU RV1126B | `vision-generic` `0.1.1` (App Center, HTTPS 443) | `fire_smoke_yolo11n.rv1126b.int8.rknn` (INT8) | OSD local de App Center (`https://<camera-ip>/`), MQTT opcional (`1883`) | Verificación integral del hardware en curso |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/2/-/2-102991894.jpg" alt="reCamera 2002" width="110" /> | [reCamera 2002](https://www.seeedstudio.com/reCamera-2002-8GB-p-6251.html)<br />TPU SG2002 | `vision-edge` `0.1.0` (`.deb` mediante SSH) | `fire_smoke_yolo11n_cv181x_int8.cvimodel` (INT8) | Bucle local `/healthz` y `/snapshot.jpg` (`127.0.0.1:8099`), MQTT opcional (`1883`) | Hardware verificado (despliegue de `vision-edge`) |

### Requisitos previos de la plataforma

- **Hosts Docker (`ip_camera_box`)**:
  - Docker y `docker compose` v2 instalados en el host de borde.
  - Los puertos `8082` (monitor web) y `1883` (broker Mosquitto local) del host deben estar libres (se utiliza `network_mode: host`). Detén cualquier servicio Mosquitto del host que entre en conflicto antes del despliegue.
  - **reComputer RK3576 / RK3588**: El controlador NPU del kernel del host y `/usr/lib/librknnrt.so` (`2.3.2`) deben estar presentes para el montaje vinculado de solo lectura (nunca se incluyen en la imagen). En RK3588, conserva únicamente el archivo `.rknn` de destino en `./models`.
  - **reComputer J40 / J30 (Jetson Orin)**: JetPack 6.x (L4T R36.x) con NVIDIA Container Runtime (`runtime: nvidia`), CUDA del host (`/usr/local/cuda`, incluidos `libcudart.so.12` y `libcudla.so.1` de `libcudla-12-6`), bibliotecas compartidas de TensorRT 10.3 (`libnvinfer10`: `libnvinfer.so.10`, `libnvinfer_plugin.so.10`, `libnvonnxparser.so.10`) y enlaces de Python (`python3-libnvinfer` en `/usr/lib/python3.10/dist-packages/tensorrt`). En el primer arranque, el contenedor genera automáticamente `/app/models/fire_smoke_yolo11n.engine` (FP16, ~8,5 MB) a partir del archivo `.onnx` descargado mediante `tensorrt.Builder` de Python; espera **~3 minutos** sin interrumpir el arranque (se midieron **174 s** en reComputer J40 Orin NX 16GB; los reinicios posteriores reutilizan el archivo `.engine` almacenado en caché en ~12 s).

## Cómo desplegar en el sitio

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeed.cc/solutions/reference-designs/fire_smoke_detection" target="_blank">
        <strong>Ver la selección completa y el despliegue con un clic en la página de diseño de referencia</strong>
    </a>
</div>

### Imágenes de contenedor fijadas (`0.1.0-ippfix`)

| Plataforma | Imagen y resumen |
|---|---|
| Jetson (J40 / J30) | `sensecraft-missionpack.seeed.cn/solution/fire-smoke-vision-jetson:0.1.0-ippfix@sha256:336b5566f13c95781c8b2aec0355173b410cfacb5ad1918face5878d1014c74f` |
| Rockchip (RK3576 / RK3588) | `sensecraft-missionpack.seeed.cn/solution/fire-smoke-vision-rk:0.1.0-ippfix@sha256:8d6aebcd593e11bb9cc3ced304df97c0e5f8fedfe9a6cffbfece066b4235347a` |
| Broker MQTT local | `eclipse-mosquitto:2.0` |

### Ruta 1: Equipo de IA de borde (`reComputer RK3576 / RK3588 / J40 / J30`)

1. **Elige el destino e introduce las credenciales**: Selecciona **IP Camera + Edge AI Box** en la página de diseño de referencia, elige tu placa (`rk3576_remote`, `rk3588_remote`, `jetson_remote` o `j30_remote`, o el destino `*_local` correspondiente) e introduce el host SSH, el nombre de usuario (`recomputer` de forma predeterminada; ajústalo si la imagen de tu sistema operativo utiliza `nvidia` u otro usuario) y la contraseña.
2. **Elige la ruta de entrada de vídeo (`RTSP_URL`)**:
   - **Modo de demostración (recomendado para la primera verificación)**: Deja `rtsp_url` **vacío**. El contenedor recurre a los clips de demostración incluidos, que se reproducen en bucle (`fire_smoke_alert.mp4` y `normal_scene.mp4`).
   - **Modo de cámara RTSP en directo**: Introduce la URL de tu cámara, por ejemplo `rtsp://user:pass@192.168.1.64:554/media/video1`.
   - Los cambios realizados durante la ejecución en el monitor web (`POST /api/rtsp`) se escriben en `./data/rtsp_source.json` y persisten tras los reinicios del contenedor mediante `./data:/app/data`.
3. **Espera al arranque**:
   - **reComputer RK3576 / RK3588**: Descarga el modelo `.rknn` y arranca en ~5 segundos.
   - **reComputer J40 / J30**: Descarga `fire_smoke_yolo11n.onnx` en `./models`, monta JetPack 6 CUDA y TensorRT 10.3 en modo de solo lectura en rutas privadas del contenedor (`/usr/local/cuda`, `/host-trt`, `/host-python/tensorrt`, `/host-arch-libs`) y compila `fire_smoke_yolo11n.engine` en `./models` durante el primer inicio (~3 minutos en J40). Los reinicios posteriores reutilizan el archivo `.engine` almacenado en caché.
4. **Verifica el monitor web**: Abre `http://<host>:8082/?lang=en` (o `?lang=zh` para chino) y comprueba la superposición de vídeo en directo, las tarjetas de KPI y las filas de detección.
5. **Verifica las alertas MQTT**: Suscríbete en el puerto `1883` desde el host u otro equipo de la LAN:
   ```bash
   mosquitto_sub -h <host> -p 1883 -t 'vision/fire-smoke/#' -v
   ```
   Comprueba que los mensajes JSON `fire_smoke.alert/1` llegan a 1 Hz y que `alarm.active` cambia a `true` una vez que se acumulan `min_hits` detecciones dentro de la ventana deslizante.

### Ruta 2: Cámara inteligente con IA autónoma (`reCamera Pro` / `reCamera 2002`)

- **reCamera Pro**: Instala previamente `vision-generic` (`0.1.1`) en App Center de reCamera Pro (`https://<camera-ip>/`); después, ejecuta el modo **reCamera Pro** del paso 1 con la IP de tu cámara, la contraseña de `admin`, los parámetros de umbral y antirrebote, y el `mqtt_host` opcional. Verifica el OSD en directo en `https://<camera-ip>/`.
- **reCamera 2002**: Conéctate mediante USB (`192.168.42.1`) o una LAN PoE/Ethernet y ejecuta el modo **reCamera 2002** mediante SSH (usuario `recamera`) para instalar `vision-edge_0.1.0_riscv64.deb` y `fire_smoke_yolo11n_cv181x_int8.cvimodel`. Verifica el estado del dispositivo mediante SSH:
  ```bash
  curl -fsS http://127.0.0.1:8099/healthz
  ```
  Comprueba que `"status": "ok"`, `"infer_failed": false`, `"frame_stale": false` y que `"frames"` aumenta.

## Interfaces disponibles

| Interfaz | Configuración predefinida | Punto de acceso / Tema | Protocolo / Esquema | Notas |
|---|---|---|---|---|
| Monitor web SenseCraft | `ip_camera_box` | `http://<host>:8082/` (`?lang=en` o `?lang=zh`) | HTTP (`GET` / `POST /api/rtsp`) | Superposición de vídeo en directo, 4 tarjetas de KPI, tabla de detecciones normalizada, cambio de RTSP durante la ejecución |
| Flujo de alertas MQTT | `ip_camera_box` / `ai_camera` | `vision/fire-smoke/<device_id>/<stream_id>` (puerto `1883`) | MQTT JSON (`fire_smoke.alert/1`) | Publicado a `1 Hz`; Mosquitto local permite el acceso anónimo de forma predeterminada para la prueba de concepto; habilita ACL y TLS en producción |
| OSD de la cámara | `ai_camera` (`reCamera Pro`) | `https://<camera-ip>/` | HTTPS | Estado de App Center en la cámara y superposición de cuadros delimitadores |
| Estado e instantánea | `ai_camera` (`reCamera 2002`) | `http://127.0.0.1:8099/healthz`, `/snapshot.jpg` | HTTP (bucle local) | Estado de disponibilidad en JSON (`status`, `frames`, `infer_failed`, `mqtt_connected`) e instantánea JPEG |

### Ejemplo de carga útil MQTT `fire_smoke.alert/1`

```json
{
  "schema": "fire_smoke.alert/1",
  "device_id": "rk-fire-smoke",
  "stream_id": "cam-01",
  "timestamp": 1733480001000,
  "frame_width": 1280,
  "frame_height": 720,
  "alarm": {
    "active": true,
    "fire_count": 1,
    "smoke_count": 1,
    "max_confidence": 0.87,
    "consecutive_hits": 5
  },
  "detections": [
    {
      "slot": 0,
      "label": "fire",
      "class_id": 1,
      "confidence": 0.87,
      "cx_pct": 56.8,
      "cy_pct": 41.7,
      "bbox": { "x": 680, "y": 260, "w": 90, "h": 80 }
    }
  ]
}
```

### Persistencia de datos y archivos de configuración (`ip_camera_box`)

Dentro de la carpeta de despliegue remoto (`/home/<user>/fire-smoke-vision/`):

| Ruta del host | Ruta del contenedor | Modo | Propósito |
|---|---|---|---|
| `./config/config.yaml` | `/app/config.yaml` | `ro` | `device_id`, `stream_id`, `conf_threshold`, `nms_threshold`, `publish_hz`, `debouncer` (`window_size`, `min_hits`, `cooldown_s`), `mqtt` |
| `./config/mosquitto.conf` | `/mosquitto/config/mosquitto.conf` | `ro` | Configuración del broker Mosquitto local (`listener 1883`, `allow_anonymous true`) |
| `./models` | `/app/models` | `rw` (Jetson) / `ro` (RK) | Pesos descargados del modelo `.onnx`/`.rknn` y caché del archivo `.engine` compilado en el dispositivo Jetson |
| `./data` | `/app/data` | `rw` | Archivo `rtsp_source.json` de ejecución conservado entre reinicios del contenedor |

## Rendimiento y datos medidos

### Evaluación del modelo y paridad entre plataformas (medidas)

| Métrica | Valor | Condiciones | Fuente |
|---|---|---|---|
| mAP@50 de validación (total) | **0.786** | Validación de D-Fire (`1,722` imágenes, 80 épocas, 640×640, YOLO11n) | Medido en este trabajo |
| Precisión / exhaustividad de validación | **0.807 / 0.706** | Validación de D-Fire (`1,722` imágenes, 80 épocas, 640×640) | Medido en este trabajo |
| Paridad entre plataformas en un solo fotograma (`RK3576` / `RK3588` / `Orin NX`) | **5 de fuego + 1 de humo** | Mismo fotograma de validación de D-Fire (confianza de `smoke`: `0.874` / `0.874` / `0.873`) | Medido en hardware |

### Rendimiento en ejecución y latencia de arranque (`0.1.0-ippfix`)

Medido con una entrada de vídeo de `1280×720` (flujo de demostración `fire_smoke_alert.mp4` y flujo RTSP local), con el monitor web SenseCraft ejecutándose con su límite predeterminado de bucle de demostración (`--fps 5.0`), la publicación MQTT a 1 Hz habilitada y la inferencia FP16 de `640×640`:

| Host | Entorno de ejecución / Imagen | Latencia de inferencia (`ms`) | FPS efectivos del bucle | Primer arranque / Reinicio en caliente | Notas |
|---|---|---|---|---|---|
| reComputer J40 Serie (Orin NX 16GB, JetPack 6.2 / R36.4.3) | TensorRT 10.3 (`0.1.0-ippfix`) | **9,9 ms** de media (mediana `9.35 ms`, intervalo `8.3–12.4 ms`, n=10) | **~4,5 fps** (límite de demostración `5.0 fps`) | **174 s** en frío (incluida la generación del archivo `.engine` FP16 de 8,5 MB) / **12 s** de reinicio en caliente | Verificado de extremo a extremo: recurso de demostración, antirrebote de `normal_scene`, RTSP en directo, persistencia de `./data`, MQTT |
| reComputer RK3576 Serie (Linux `6.1.99`, controlador NPU `0.9.8`) | RKNN 2.3.2 (`0.1.0-ippfix`) | **96,0 ms** de media (mediana `94.6 ms`, intervalo `68.4–126.7 ms`, n=10) | **~3,0–3,1 fps** | **5 s** de arranque en frío | Verificado de extremo a extremo: recurso de demostración, 0 falsos positivos en `normal_scene`, RTSP en directo, persistencia de `./data`, MQTT (medido junto con contenedores de voz en segundo plano) |
| reComputer J30 Serie (Orin Nano 8GB, JetPack 6.2 / R36.4.3) | TensorRT 10.3 (`0.1.0-ippfix`) | Aún no se ha evaluado el rendimiento en `0.1.0-ippfix` | Aún no se ha evaluado el rendimiento en `0.1.0-ippfix` | Aún no se ha evaluado el rendimiento en `0.1.0-ippfix` | Se verificó que los paquetes JetPack 6.2 / TRT 10.3 / `libcudla-12-6` son idénticos a los de J40; comparte la misma pila Compose de Jetson |

### Parámetros clave que afectan al despliegue

Edita `config/config.yaml` y ejecuta `docker compose restart` para aplicar los cambios:

- `conf_threshold` (valor predeterminado `0.35`): Puntuación mínima de confianza por cuadro delimitador. Auméntala (p. ej., `0.45`–`0.55`) en escenas con reflejos intensos, vapor o lámparas de sodio anaranjadas.
- `debouncer.window_size` (valor predeterminado `8`) &amp; `debouncer.min_hits` (valor predeterminado `5`): Requiere al menos `min_hits` fotogramas positivos dentro de los últimos `window_size` fotogramas (`1 <= min_hits <= window_size`) antes de establecer `alarm.active = true`. Aumenta `min_hits` para reducir las falsas alarmas transitorias a costa de una latencia de activación ligeramente mayor.
- `debouncer.cooldown_s` (valor predeterminado `5.0`): Segundos durante los que se mantiene `alarm.active = true` después de que cesen las detecciones para evitar que las alertas posteriores se activen y desactiven repetidamente.
- `device_id` &amp; `stream_id`: Determinan el tema MQTT `vision/fire-smoke/<device_id>/<stream_id>`. Ten en cuenta que el `config.yaml` predeterminado de Jetson usa `device_id: orin-nx-fire-smoke` y el de RK usa `device_id: rk-fire-smoke`; personalízalos para cada equipo en despliegues con varios dispositivos.

### Limitaciones conocidas

- **Columnas pequeñas o distantes**: Las fuentes de ignición muy pequeñas o las volutas finas de humo en vistas de gran angular pueden quedar por debajo de `conf_threshold`; instala cámaras que cubran las zonas o patios de interés con una densidad de píxeles adecuada.
- **Vapor, niebla, polvo y reflejos anaranjados**: El vapor industrial denso, los gases de escape de vehículos en climas fríos o los reflejos directos del atardecer o de los faros pueden parecerse al humo o a las llamas. Valida con grabaciones del lugar y ajusta `conf_threshold` / `min_hits`.

## Solución de problemas

| Problema | Causa probable | Solución |
|---|---|---|
| No se encuentra `librknnrt.so` o hay una incompatibilidad de ABI (reComputer RK3576 / RK3588) | Falta `/usr/lib/librknnrt.so` en el equipo anfitrión o la versión es incorrecta | Comprueba que existan el controlador NPU del núcleo del sistema operativo de fábrica del equipo anfitrión y `/usr/lib/librknnrt.so` (`2.3.2`) antes de iniciar Compose. |
| Web Monitor (`:8082`) o MQTT (`:1883`) no puede vincularse al puerto | El puerto del equipo anfitrión ya está en uso (`network_mode: host`) | Comprueba `ss -tulpn \| grep -E '8082\|1883'`; detén cualquier servicio local de Mosquitto que entre en conflicto o libera el puerto `8082`. |
| El contenedor no puede abrir el flujo RTSP | Cortafuegos, credenciales incorrectas o problema con el códec H.265/Ultra 265 | Prueba la URL en VLC desde la LAN del equipo anfitrión, verifica las credenciales y la codificación de caracteres especiales en la URL, y cambia el flujo secundario de la cámara a **H.264**. |
| La descarga de `eclipse-mosquitto:2.0` falla en réplicas con límite de solicitudes en China continental | Las réplicas gratuitas de terceros (como `docker.xuanyuan.me`) limitan las descargas anónimas | Despliega mediante la herramienta de despliegue de SenseCraft (reescribe automáticamente las imágenes públicas para usar `docker.m.daocloud.io`) o coloca `https://docker.m.daocloud.io` en primer lugar en `/etc/docker/daemon.json`. |
| Error CUDA 999 o error de importación de `libnvinfer.so.10` / `tensorrt` (Jetson) | Falta el entorno de ejecución de NVIDIA o las bibliotecas TensorRT de JetPack 6 en el equipo anfitrión | Confirma JetPack 6.x (`dpkg -l libnvinfer10 python3-libnvinfer`), `runtime: nvidia` y `NVIDIA_VISIBLE_DEVICES=all`. |
| No se puede deserializar el archivo `.engine` de TensorRT tras cambiar la placa o actualizar JetPack | Los planes `.engine` son específicos de la arquitectura SM del SoC Jetson y de la versión de TensorRT | Elimina `./models/fire_smoke_yolo11n.engine` y reinicia el contenedor para que lo reconstruya a partir de `fire_smoke_yolo11n.onnx`. |
| Error de directorio vacío / `Is a directory` de `libcudla.so.1` en Jetson (`reComputer J30` / J40) | Un montaje de enlace de Docker mal configurado anteriormente que apuntaba a un `/usr/lib/aarch64-linux-gnu/nvidia/libcudla.so.1` inexistente creó automáticamente un directorio vacío que no pertenece a ningún paquete en el equipo anfitrión (`libcudla.so.1` se encuentra realmente en `/usr/local/cuda/targets/aarch64-linux/lib/libcudla.so.1`, proporcionado por `libcudla-12-6`) | Comprueba con `ls -ld /usr/lib/aarch64-linux-gnu/nvidia/libcudla.so.1` y `dpkg -S /usr/lib/aarch64-linux-gnu/nvidia/libcudla.so.1`. Si es un directorio vacío que no pertenece a ningún paquete, elimínalo con `sudo rmdir /usr/lib/aarch64-linux-gnu/nvidia/libcudla.so.1` y asegúrate de usar `0.1.0-ippfix` (que coloca `/usr/local/cuda/lib64` en primer lugar en `LD_LIBRARY_PATH`). |
| No hay vídeo en modo de demostración frente al flujo RTSP en directo | `RTSP_URL` apunta a un flujo inaccesible o hay un estado persistente en `./data/rtsp_source.json` | Deja `RTSP_URL` vacío para probar los clips de demostración incluidos, o inspecciona `./data/rtsp_source.json` y `docker logs` para detectar errores de flujo de OpenCV. |

## Fuentes de datos y recursos

- **Conjunto de datos de entrenamiento**: `Stevebirth/fire-ulm-dfire` (originalmente `gaia-solutions-on-demand/DFireDataset`, `CC0-1.0` con una advertencia sobre imágenes de terceros).
- **Arquitectura del modelo**: YOLO11n (clase `smoke` `0`, clase `fire` `1`). Los pesos de Ultralytics YOLO están sujetos a **AGPL-3.0** salvo que se disponga de una licencia comercial; confirma los términos de la licencia antes de redistribuirlos comercialmente.
- **Capturas de pantalla**: Capturadas desde SenseCraft Web Monitor en funcionamiento, ejecutando inferencias reales con ONNX/RKNN/TensorRT sobre secuencias de vigilancia nocturna de D-Fire `Camera0002`.
