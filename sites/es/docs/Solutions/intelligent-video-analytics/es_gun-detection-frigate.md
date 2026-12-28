---
description: "Añade detección local de armas de fuego a cámaras IP RTSP existentes con Frigate NVR en Jetson (J30 / J40 / J50), Hailo-8 (reComputer R2000 / R21), RK3588 o RK3576: selección de hardware, requisitos de códec RTSP, interfaces y rendimiento medido."
title: 'Detección de armas con IA en el borde y Frigate NVR: selección, interfaces y datos medidos'
sidebar_label: Detección de armas con IA en el borde (Frigate)
keywords:
  - detección de armas
  - detección de armas de fuego
  - Frigate NVR
  - IA en el borde
  - RTSP
  - Uniview RTSP
  - MQTT
  - reComputer
  - Jetson Orin Nano
  - Jetson Orin NX
  - AGX Orin
  - Hailo-8
  - RK3588
  - RK3576
image: https://files.seeedstudio.com/ReferenceDesign/landpage_asset/gun_detection_frigate/gun_detection_frigate_cover-7ecde134.webp
slug: /solutions/gun-detection-frigate
aliases:
  - /solutions/gun_detection_frigate
sidebar_position: 4
last_update:
  date: 12/23/2026
  author: seeed-solutions-hub
createdAt: '2026-12-23'
updatedAt: '2026-12-23'
url: https://wiki.seeedstudio.com/es/solutions/gun-detection-frigate/
generated_from: sensecraft-solutions@gun_detection_frigate
---

:::caution[Antes de confiar en esta solución]
Solo proporciona alertas de apoyo. No es un producto certificado de seguridad o detección de armas, ni sustituye al personal de seguridad. La detección depende del tamaño y la visibilidad del arma de fuego, la iluminación y el ángulo de la cámara; valida el sistema con grabaciones de tus propias cámaras antes de conectar las alertas a un flujo de respuesta.
:::

## Qué hace esta solución

Conecta cámaras IP RTSP existentes a un equipo de IA en el borde que ejecuta Frigate NVR. El equipo inspecciona localmente los fotogramas entrantes, marca las detecciones con cuadros delimitadores y puntuaciones de confianza, guarda un clip y una captura de cada evento de detección y publica alertas mediante MQTT. Todo el procesamiento y la grabación de vídeo permanecen en el equipo local dentro de tu red.

La implementación incluye dos fuentes de demostración integradas que se reproducen en bucle (incluida `handgun.mp4`), para que puedas verificar la detección, la reproducción de eventos y las alertas MQTT en el navegador antes de conectar cámaras en directo.

De forma predeterminada, la configuración incluida rastrea **solo la clase `gun`** (umbral predeterminado de `0.3` en Jetson y `0.25` en Hailo). El modelo Hailo YOLO11s también genera `person`, que se puede habilitar en `config/config.yml` junto con objetos personalizados para el seguimiento si es necesario.

- Implementación de código abierto: [github.com/Seeed-Studio/frigate-on-jetson](https://github.com/Seeed-Studio/frigate-on-jetson)
- Selección de hardware e implementación: [página del diseño de referencia](https://www.seeed.cc/solutions/reference-designs/gun_detection_frigate)

<div class="info-section">
    <ul class="info-list">
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
            </div>
            <div class="info-content">
                <h3>Inferencia y grabación locales</h3>
                <p>La detección, la captura de imágenes, el almacenamiento de clips y la intermediación MQTT se ejecutan en el equipo local. Ningún vídeo de las cámaras sale de tu LAN.</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div class="info-content">
                <h3>Vídeo de demostración integrado y listo para usar</h3>
                <p>Incluye transmisiones de vídeo de demostración en bucle para que los operadores puedan probar el panel, las superposiciones de detección y los eventos MQTT antes de conectar las cámaras.</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" /></svg>
            </div>
            <div class="info-content">
                <h3>RTSP estándar, MQTT y retransmisión</h3>
                <p>Recibe transmisiones de cámaras RTSP existentes de Hikvision, Dahua, Uniview y ONVIF, publica alertas MQTT y retransmite las fuentes mediante RTSP en el puerto 8554.</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15.91 11.672a.375.375 0 010 .656l-5.603 3.113a.375.375 0 01-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112z" /></svg>
            </div>
            <div class="info-content">
                <h3>Compatibilidad con hardware multiplataforma</h3>
                <p>Se ejecuta en Jetson Orin (J30 / J40 / J50), Hailo-8 (reComputer R2000 / R21), RK3588 y RK3576 con plantillas Compose abiertas.</p>
            </div>
        </li>
    </ul>
</div>

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/gun_detection_frigate/frigate-live-machinegun-6128286f.png" alt="Frigate live view showing gun detection bounding box and alert border" />
</div>

*Captura de demostración: reproducción de la transmisión de vídeo de demostración incluida en la vista en directo de Frigate.*

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/gun_detection_frigate/frigate-explore-2demos-ccdfd312.png" alt="Frigate Explore grid with saved snapshots and confidence scores" />
</div>

*Captura de demostración: imágenes guardadas de eventos e indicadores de confianza de las fuentes de demostración incluidas.*

## Qué hardware necesitas

### La cámara

Funciona cualquier cámara IP que ofrezca una transmisión RTSP estándar (Hikvision, Dahua, Uniview y ONVIF genérica). Utiliza una transmisión secundaria de baja resolución (por ejemplo, 720p) para la detección y la transmisión principal para la grabación, a fin de mantener predecible la carga del equipo.

:::caution[Cámaras Uniview: desactiva Ultra 265 / H.265 y utiliza H.264]
Las cámaras IP Uniview suelen tener **Ultra 265 / H.265** activado de forma predeterminada. Cambia el códec de la transmisión deseada a **H.264** en la interfaz web de la cámara antes de la implementación (especialmente importante para una decodificación fiable y para la decodificación por CPU en Hailo) y prueba primero la URL RTSP en VLC.

URL RTSP habituales de Uniview:
- Cámara directa: `rtsp://<user>:<pass>@<ip>:554/media/video1` (transmisión principal) / `rtsp://<user>:<pass>@<ip>:554/media/video2` (transmisión secundaria)
- NVR Uniview: `rtsp://<user>:<pass>@<nvr-ip>:554/unicast/c<ch>/s0/live` (transmisión principal) / `rtsp://<user>:<pass>@<nvr-ip>:554/unicast/c<ch>/s1/live` (transmisión secundaria)
:::

### El equipo

Un equipo de borde ejecuta Frigate NVR, el modelo de detección de armas de fuego y el intermediario MQTT local.

| | Equipo | Acelerador | Decodificación de vídeo | Modelo (seguimiento predeterminado: `gun`) | Espacio libre en disco | Cuándo elegirlo |
|---|---|---|---|---|---|---|
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-114110311-recomputer-super-j3010-nano-8g.jpg" alt="reComputer Super J3011" width="110" /> | [reComputer J30 Serie (J3011)](https://www.seeedstudio.com/reComputer-Super-J3011-p-6444.html)<br/>Jetson Orin Nano 8GB | GPU Jetson (TensorRT) | Decodificación por hardware NVDEC | YOLOv4-tiny (`yolov4-tiny-288_gun_v3.trt`) | **≥ 15 GB** | Equipo con GPU de nivel básico; inferencia TensorRT de 7,0 ms |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-114110311-recomputer-super-j3010_1.jpg" alt="reComputer Super J4012" width="110" /> | [reComputer J40 / J50 Serie](https://www.seeedstudio.com/reComputer-Super-J4012-p-6443.html)<br/>Orin NX / AGX Orin | GPU Jetson (TensorRT) | Decodificación por hardware NVDEC | YOLOv4-tiny (`yolov4-tiny-288_gun_v3.trt`) | **≥ 15 GB** | Mayor número de transmisiones o margen para cargas de trabajo adicionales |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/i/m/image-_r235.jpeg" alt="reComputer AI Industrial R2135-12" width="110" /> | [reComputer AI Industrial R21 / R2000 + Hailo-8](https://www.seeedstudio.com/reComputer-AI-Industrial-R2135-12-p-6432.html)<br/>Equipo industrial sin ventilador | NPU Hailo-8 (HailoRT 4.21.0) | Decodificación por software en CPU | YOLO11s (`yolov11s.hef`, también genera `person`) | ≥ 4 GB | Equipo industrial compacto para 1–2 transmisiones secundarias |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/3/5/3588_26__1.png" alt="reComputer RK3588" width="110" /> | [reComputer RK3588 Serie](https://www.seeedstudio.com/reComputer-RK3588-30-p-6817.html)<br/>NPU Rockchip | NPU Rockchip (RKNN) | Decodificación por hardware MPP | Modelo RKNN de armas | ≥ 6 GB | Instalaciones estandarizadas en Rockchip ARM64 |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/3/5/3576_gif_26__3_1.gif" alt="reComputer RK3576" width="110" /> | [reComputer RK3576 Serie](https://www.seeedstudio.com/reComputer-RK3576-30-p-6815.html)<br/>NPU Rockchip | NPU Rockchip (RKNN) | Decodificación por hardware MPP | Modelo RKNN de armas | ≥ 6 GB | Implementaciones Rockchip con presupuesto ajustado |

Requisitos previos específicos de cada plataforma:

- **Jetson (J30 / J40 / J50)**: Requiere JetPack 6 / L4T R36, Docker con NVIDIA Container Toolkit y **al menos 15 GB de espacio libre en disco** (solo la imagen `frigate:0.16.0-beta4-tensorrt-jp6` descomprimida ocupa 12,7 GB). En el primer inicio, el contenedor compila el motor TensorRT (`yolov4-tiny-288_gun_v3.trt`, 12 MiB) en el dispositivo; espera **4–10 minutos** sin interrumpir el arranque.
- **Hailo-8 (reComputer R2000 / R21)**: Requiere HailoRT **4.21.0** compatible con el controlador del kernel y acceso exclusivo a `/dev/hailo0`. Como reComputer R2000 / R21 Serie no tiene decodificador H.264 por hardware, la decodificación de vídeo se ejecuta en la CPU; limita el uso a 1–2 transmisiones secundarias de 720p.
- **RK3588 / RK3576**: Requiere una imagen del sistema operativo del proveedor o de fábrica con `librknnrt.so` (2.3.2), `rknn_toolkit_lite2` y `gstreamer1.0-rockchip1` / `/dev/mpp_service` preinstalados (las imágenes genéricas de Armbian que carezcan de estos componentes no ejecutarán la canalización RKNN/MPP).

## Cómo implementar la solución en las instalaciones

Instala las cámaras en entradas, pasillos o puntos de paso obligado del vestíbulo, con buena iluminación y vistas despejadas. Conecta las cámaras y el equipo de borde a la misma LAN Gigabit cableada y verifica que los puertos `5000`, `1883` y `8554` estén libres en el equipo.

El formulario de implementación configura hasta dos cámaras RTSP en directo junto con las fuentes de demostración incluidas; se pueden añadir más cámaras posteriormente en `config/config.yml` y ejecutar después `docker compose restart`.

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeed.cc/solutions/reference-designs/gun_detection_frigate" target="_blank">
        <strong>Consulta la selección completa y los pasos de implementación en la página del diseño de referencia</strong>
    </a>
</div>

1. Verifica la URL RTSP de cada cámara en VLC (y confirma que los dispositivos Uniview utilicen el códec H.264).
2. Ejecuta el paquete de despliegue de la plataforma desde la página del diseño de referencia para descargar la imagen de Frigate, obtener los pesos del modelo y el vídeo de demostración, e iniciar la pila.
3. En Jetson, espera entre 4 y 10 minutos durante el primer arranque mientras el motor `.trt` de TensorRT se compila automáticamente.
4. Abre `http://<host>:5000` para comprobar el panel en directo y las detecciones de demostración; después, cambia a las transmisiones RTSP en directo de tus cámaras.

> ¿Buscas un flujo de trabajo personalizado con Node-RED y revisión opcional de alertas mediante LLM sobre Frigate? Consulta el tutorial complementario [Solución de detección de armas con IA para alertas en tiempo real en el borde](https://wiki.seeedstudio.com/es/solutions/frigate-on-jetson-nodered-gun-alerts/).

## Interfaces que expone

Tres vías de integración:

- **Panel del operador (`HTTP 5000`)**: Cuadrícula de cámaras en directo, vista Birdseye, historial de eventos con instantáneas que incluyen cuadros delimitadores y reproducción de clips MP4, y estadísticas del estado del sistema (`/api/version`, `/api/stats`).
- **Alertas de alarma / VMS / automatización (`MQTT 1883`)**: Frigate publica mensajes de eventos JSON estructurados en `frigate/events` (tipo `new` / `update` / `end`) cada vez que un objeto rastreado (`gun` de forma predeterminada) supera el umbral de confianza configurado.
- **Retransmisión para NVR / videomuro (`RTSP 8554`)**: Vuelve a servir las transmisiones recibidas mediante go2rtc para que los reproductores o monitores VMS posteriores no abran conexiones redundantes a la cámara.

| Puerto | Protocolo | Propósito |
|---|---|---|
| `5000` | HTTP | Interfaz web de Frigate, reproducción de eventos, `/api/version`, `/api/stats`, `/api/events` |
| `1883` | MQTT | Agente Mosquitto local que publica eventos de detección de Frigate (`frigate/events`) |
| `8554` | RTSP | Retransmisión de cámaras para NVR y reproductores externos |

Ejemplos de campos de la carga útil de `frigate/events` utilizados por los sistemas de alarma posteriores: `after.camera`, `after.label` (`"gun"`), `after.top_score`, `after.box`, `after.has_clip`, `after.has_snapshot` y `after.start_time`.

## Rendimiento y datos medidos

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/Seeed-Studio/frigate-on-jetson" target="_blank">
        <strong>Ver el código fuente y los scripts del modelo en GitHub</strong>
    </a>
</div>

### Rendimiento de detección de una sola transmisión

| Equipo de detección | Entorno de ejecución / Imagen | Modelo | Velocidad de inferencia | FPS de cámara / procesamiento | FPS omitidos | FPS de detección | Notas |
|---|---|---|---:|---:|---:|---:|---|
| reComputer J30 Serie (Orin Nano 8GB) | TensorRT (`frigate:0.16.0-beta4-tensorrt-jp6`) | `yolov4-tiny-288_gun_v3.trt` | **7.0 ms** (medido) | 5.1 / 5.0 fps (medido) | 0.0 fps (medido) | 24.3 fps (medido) | Compilación de TRT en el primer arranque medida en 3 min 35 s; imagen descomprimida de 12.7 GB |
| reComputer R2000 / R21 Serie (Hailo-8) | HailoRT 4.21.0 (`frigate:0.16.0-standard-arm64`) | `yolov11s.hef` | **25.18 ms** (medido) | 5.1 / 5.1 fps (medido) | 0.0 fps (medido) | 5.2 fps (medido) | Decodificación H.264 por software en la CPU; contenedor listo en ~20 s |

Condiciones: mediciones realizadas mediante `/api/stats` de Frigate con la transmisión de demostración `handgun.mp4` incluida y una tasa de detección de 5 fps; Jetson J30 ejecutó JetPack 6.2 / L4T R36.4.3 con decodificación por hardware NVDEC, y Hailo-8 ejecutó HailoRT 4.21.0 con decodificación H.264 por software en la CPU.

Para reproducirlo: [Seeed-Studio/frigate-on-jetson](https://github.com/Seeed-Studio/frigate-on-jetson) con el archivo `handgun.mp4` incluido y `/api/stats`.

### Parámetros clave que afectan al despliegue

La configuración se encuentra en `config/config.yml` en el equipo anfitrión (reinicia con `docker compose restart` después de editarla):

- `objects.track`: su valor predeterminado es `["gun"]`. Añade `"person"` a la configuración predefinida de Hailo YOLO11s si también quieres rastrear personas.
- `objects.filters.gun.min_score` / `threshold`: sus valores predeterminados son `0.3` (Jetson) y `0.25` (Hailo). Auméntalos para reducir las falsas alarmas causadas por herramientas o paraguas; redúcelos solo después de comprobar la iluminación de la escena.
- `record.retain.days` y `snapshots.retain.days`: sus valores predeterminados son 3 días para las grabaciones y 14 días para las instantáneas; dimensiona el almacenamiento local en consecuencia al añadir cámaras.

### Degradación conocida

- Las armas de fuego pequeñas, ocultas o borrosas por movimiento en vistas de gran angular o con poca luz reducen considerablemente la confianza de detección; coloca las cámaras para cubrir entradas y puntos de paso obligado en lugar de grandes aparcamientos.
- En equipos Hailo-8 (reComputer R2000 / R21), la decodificación H.264 se ejecuta en la CPU; añadir transmisiones de alta resolución (transmisiones principales de 1080p o más) aumenta la carga de la CPU y puede provocar la omisión de fotogramas. Utiliza siempre transmisiones secundarias para la función `detect`.

## Fuentes de datos y recursos

- Frigate NVR se distribuye bajo la **licencia MIT** ([blakeblackshear/frigate](https://github.com/blakeblackshear/frigate)).
- Archivos Compose de referencia y scripts de compilación del modelo: [Seeed-Studio/frigate-on-jetson](https://github.com/Seeed-Studio/frigate-on-jetson).
- Los pesos de detección tienen sus propias licencias: la configuración predefinida de Hailo utiliza un modelo basado en YOLO11s (los modelos Ultralytics YOLO tienen licencia **AGPL-3.0**, salvo que cuenten con una licencia comercial). Confirma los términos de la licencia del modelo antes de redistribuirlo comercialmente.
- Las capturas de pantalla anteriores se han tomado de las transmisiones de vídeo de demostración incluidas, reproducidas en bucle en Frigate.
