---
description: "Cuenta las entradas y salidas del aparcamiento con las cámaras existentes de la puerta y publica las plazas libres en tiempo real: hardware, despliegue, interfaces y datos medidos en equipos Jetson y RK"
title: "Conteo de vehículos en entradas y salidas de aparcamientos: selección, despliegue y datos medidos"
sidebar_label: Conteo de vehículos en aparcamientos
keywords:
  - conteo de vehículos en aparcamientos
  - conteo de entradas y salidas
  - plazas de aparcamiento libres
  - señal de orientación de aparcamiento
  - contador de cruces de línea
  - Jetson Orin Nano
  - RK3588
  - RK3576
  - YOLOX
  - MQTT
image: https://files.seeedstudio.com/wiki/reference-design/edge_parking_counting/panel-counting-2-totals-20261222-b42343b1.jpg
slug: /solutions/edge-parking-counting
sidebar_position: 21
last_update:
  date: 12/24/2026
  author: seeed-solutions-hub
createdAt: '2026-10-09'
updatedAt: '2026-12-24'
url: https://wiki.seeedstudio.com/es/solutions/edge-parking-counting/
generated_from: sensecraft-solutions@76f6c0f
---

:::caution[Antes de usarlo]
Cada conjunto utiliza una cámara y cubre una entrada. El conteo depende de que los vehículos crucen una línea dibujada en la imagen; los vehículos ocultos o que no cruzan la línea no se cuentan.
:::

## Qué hace esta solución

Conoce cuántas plazas quedan sin enterrar lazos en cada carril ni instalar contadores en las barreras. Tras el despliegue, arrastra una línea de conteo sobre la imagen en un navegador; cada vehículo que la cruza se cuenta como entrada o salida, y el número de vehículos dentro y de plazas libres se envía en tiempo real a tu bróker MQTT, listo para alimentar un cartel de plazas libres o un sistema de aparcamiento. Es adecuada para aparcamientos de centros comerciales y oficinas, así como para accesos a campus y fábricas.

- Paquete de despliegue (Docker Compose y configuración): [github.com/suharvest/sensecraft-solutions](https://github.com/suharvest/sensecraft-solutions/tree/main/solutions/parking-entry-exit-counting)
- Selección y despliegue: [página del diseño de referencia](https://www.seeed.cc/solutions/reference-designs/parking-entry-exit-counting)

<div class="info-section">
    <ul class="info-list">
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
            </div>
            <div class="info-content">
                <h3>El vídeo permanece en las instalaciones</h3>
                <p>La imagen se analiza en el equipo situado junto a la puerta; solo se envían los recuentos.</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div class="info-content">
                <h3>Conteo al cruzar</h3>
                <p>En un reComputer J30 Serie se contaron los 41 cruces en la dirección correcta; consulta «Rendimiento y datos medidos».</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" /></svg>
            </div>
            <div class="info-content">
                <h3>Usa las cámaras que ya tienes</h3>
                <p>Las cámaras de red RTSP existentes en la puerta se conectan directamente; sin lazos ni cambios en las barreras.</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15.91 11.672a.375.375 0 010 .656l-5.603 3.113a.375.375 0 01-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112z" /></svg>
            </div>
            <div class="info-content">
                <h3>Entradas y salidas por tipo de vehículo</h3>
                <p>Cada registro de cruce incluye la dirección y el tipo de vehículo (coche, motocicleta, autobús o camión).</p>
            </div>
        </li>
    </ul>
</div>

### En un dispositivo real

El editor de la línea de conteo en el navegador del equipo de conteo (`/counting/editor`, en inglés de forma predeterminada, con un selector de idioma EN/ZH) y la vista previa en directo: la línea amarilla es la línea de conteo, cada vehículo tiene un ID de seguimiento y un valor de confianza, y el panel derecho muestra los vehículos dentro, las plazas libres y los totales de hoy.

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/wiki/reference-design/edge_parking_counting/panel-counting-1-crossing-20261222-4b2c7038.jpg" alt="Entry/exit counting: minivan #114 crossing the line inbound; 5/120 inside, 115 free, 7 in and 2 out today"/>
</div>

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/wiki/reference-design/edge_parking_counting/panel-counting-2-totals-20261222-b42343b1.jpg" alt="Later in the same clip: red car #174 heading out; 7/120 inside, 113 free, 11 in and 4 out today"/>
</div>

La entrada de ambas capturas es una grabación pública de un aparcamiento (vídeo 29947 de Pixabay, licencia de contenido de Pixabay), no una grabación de las instalaciones de un cliente.

## Hardware necesario

Hay dos configuraciones de despliegue disponibles:

- **Cámara IP + equipo de computación perimetral (`ip_camera_box`)**: conserva la cámara RTSP existente de la entrada y añade un equipo de conteo y un bróker MQTT (uno existente o Mosquitto).
- **Cámara inteligente con IA (`ai_camera`)**: ejecuta el conteo de vehículos por cruce de línea directamente en una **reCamera Pro** (`vision-generic` 0.1.1, NPU RV1126B) o **reCamera 2002** (`vision-edge` 0.2.0, TPU SG2002), sin un equipo de computación externo, y publica los mismos temas MQTT `parking.crossing/1` y `parking.occupancy/1` (la verificación integral del hardware en `reCamera Pro` y `reCamera 2002` está pendiente).

**① Cámara de la puerta (`ip_camera_box`)**: una cámara de red existente con una transmisión RTSP en H.264 o H.265 (intervalo recomendado de fotogramas clave/GOP ≤ 2 s), fijada y orientada hacia el carril.

**② Equipo de conteo (`ip_camera_box`)**: elige uno; un equipo por cámara.

| | Equipo de conteo | Velocidad medida | Elígelo cuando |
|---|---|---:|---|
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-114110311-recomputer-super-j3010-nano-8g.jpg" alt="reComputer Super J3011" width="110" /> | [reComputer Super J3011](https://www.seeedstudio.com/reComputer-Super-J3011-p-6444.html)<br/>Jetson Orin Nano, JetPack 6.2 | 30 fps | Los vehículos circulan a velocidad normal |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-114110311-recomputer-super-j3010_1.jpg" alt="reComputer Super J4012" width="110" /> | [reComputer Super J4012](https://www.seeedstudio.com/reComputer-Super-J4012-p-6443.html)<br/>Jetson Orin NX, JetPack 6.2 | Mismo paquete que J30 | El equipo también ejecuta otros modelos |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/3/5/3576_gif_26__3_1.gif" alt="reComputer RK3576" width="110" /> | [reComputer RK3576 Serie](https://www.seeedstudio.com/reComputer-RK3576-30-p-6815.html)<br/>NPU integrada | 30 fps | Tráfico a velocidad normal, con prioridad al coste |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/3/5/3588_26__1.png" alt="reComputer RK3588" width="110" /> | [reComputer RK3588 Serie](https://www.seeedstudio.com/reComputer-RK3588-30-p-6817.html)<br/>NPU integrada | unos 3 fps | Accesos con barrera donde los vehículos reducen la velocidad o se detienen |

Las velocidades de J30 y RK3576 se midieron con una entrada de 640×360 a 30 fps; la de RK3588, con una entrada de 1280×720 a 5 fps.

El equipo de conteo, la cámara y el bróker MQTT comparten una LAN o pueden comunicarse entre sí. El primer despliegue descarga la aplicación (unos 0,5–0,7 GB) y los modelos; después funciona sin conexión.

## Despliegue en las instalaciones

### 1. Monta la cámara

:::tip[Los vehículos deben cruzar completamente la línea]
Fija la cámara orientada hacia el carril para que los vehículos entren por un lado de la imagen y salgan por el otro. En un equipo RK3588, un vehículo debe permanecer visible alrededor de la línea durante aproximadamente 1 s o más para que se cuente de forma fiable, lo que resulta adecuado para accesos con barrera.
:::

### 2. Instala el software: tres pasos

Los pasos para cada dispositivo están en la página del diseño de referencia; este es el resumen.

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeed.cc/solutions/reference-designs/parking-entry-exit-counting" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}>Elige una configuración y despliégala 🖱️</font></span></strong>
    </a>
</div><br />

1. **Despliega el equipo de conteo**: introduce la dirección RTSP de la cámara (intervalo recomendado de GOP / fotogramas clave ≤ 2 s), el bróker MQTT y el número total de plazas; el despliegue comprueba las bibliotecas de ejecución de la placa y, en placas RK3576 / RK3588 con Debian 12 cuyo núcleo carece de `nf_tables`, cambia Docker a `iptables-legacy` automáticamente cuando `sudo` está disponible.
2. **Dibuja la línea de conteo**: abre `http://<device-ip>:8080/counting/editor` (en inglés de forma predeterminada, con un selector EN/ZH), arrastra la línea a través del carril, elige qué lado significa "IN", haz clic en **Save** (se guarda en `data/app-options.override.json`) y establece **Vehicles inside now**.
3. **Comprueba**: después de que un vehículo cruce, el contador de entradas o salidas en `/counting/editor` aumenta en uno y llega un par `.../crossing` + `.../occupancy` por MQTT.

### 3. Pruebas de banco sin cámara física ni bróker (opcional)

- **Bróker MQTT anónimo temporal**:

```bash
printf 'listener 1883 0.0.0.0\nallow_anonymous true\n' > /tmp/mosquitto.conf
docker run -d --rm --name mosquitto -p 1883:1883 \
  -v /tmp/mosquitto.conf:/mosquitto/config/mosquitto.conf:ro eclipse-mosquitto:2
```

- **Transmisión RTSP de prueba local desde un clip MP4**: inicia un servidor RTSP local (como MediaMTX, a la escucha en el puerto `8554`) en un equipo de la LAN y reproduce el clip en bucle con un intervalo corto de fotogramas clave para que el inicio no alcance `open_timeout_s = 8.0 s`:

```bash
ffmpeg -re -stream_loop -1 -i <video.mp4> \
  -c:v libx264 -preset veryfast -g 15 -bf 0 -an \
  -f rtsp -rtsp_transport tcp rtsp://<host-ip>:8554/gate
```

### Notas para la resolución de problemas

- **`HTTP 503` en `/healthz` o `add timed out after 8.0s` en los registros del contenedor**: comprueba la conectividad RTSP y la compatibilidad del códec H.264/H.265, y asegúrate de que el intervalo de fotogramas clave/GOP de la cámara o de la transmisión de prueba sea ≤ 2 s (vuelve a codificar los clips MP4 de prueba con `-g 15 -bf 0`).
- **`iptables: Failed to initialize nft` en RK3576 / RK3588**: cambia a iptables heredado (`sudo update-alternatives --set iptables /usr/sbin/iptables-legacy && sudo update-alternatives --set ip6tables /usr/sbin/ip6tables-legacy && sudo systemctl restart docker`).
- **Conflicto de puertos en `8080` o `8099`**: cambia **Counter service port** (`http_port`) o **Status port** (`health_port`, compatible con Jetson, RK3588 y RK3576) en el paso 1.
- **`Permission denied` al acceder a `data/`**: el contenedor se ejecuta como `root` y establece `data/` (`state_dir`) en `0700`; usa `sudo` al inspeccionar `data/app-options.override.json` o limpiar el directorio de despliegue.
- **`HTTP 429` en `/preview.jpg` en la consola del navegador**: límite de frecuencia inofensivo (1 fotograma/s por transmisión) al recargar antes de que transcurra 1 s; la siguiente captura se carga con normalidad.

## Interfaces

Los recuentos se envían por MQTT a tu bróker; la configuración y el estado utilizan HTTP.

- **Cartel de plazas libres / sistema de aparcamiento**: suscríbete al tema de estado del aparcamiento y consulta las plazas libres; cambia a "Completo" cuando lleguen a cero.
- **Estadísticas de tráfico**: suscríbete al tema de cruces y cuenta por dirección y tipo de vehículo.
- **Varias entradas**: despliega un conjunto por entrada y suma los recuentos por ID de sitio en el sistema receptor.

| Tema / puerto | Contenido |
|---|---|
| MQTT `<site>/parking/<entrance>/crossing` | Uno por cruce: dirección (entrada / salida), tipo de vehículo, confianza, vehículos dentro y plazas libres después del cruce |
| MQTT `<site>/parking/<entrance>/occupancy` | Vehículos dentro, plazas totales, plazas libres, entradas y salidas de hoy; se envía después de cada cruce |
| HTTP `8080` (configurable) `/counting/editor` | Editor bilingüe de la línea de conteo (inglés por defecto, con selector EN/ZH): dibujar/guardar línea, intercambiar entrada/salida, establecer vehículos dentro, recuentos en directo |
| HTTP `8080` (configurable) `/preview` | Página de vista previa heredada de solo lectura en el navegador (imagen, cuadros delimitadores, recuentos) |
| HTTP `8099` (configurable mediante `health_port`) `/healthz` | Disponibilidad del servicio, motor de decodificación y velocidad de procesamiento |

## Rendimiento y datos medidos

### Recuentos y velocidad de procesamiento

| Dispositivo | Entrada | Velocidad de procesamiento | Resultado del conteo |
|---|---|---|---|
| reComputer J30 Serie (Orin Nano) | 640×360, 30 fps | 29.98 fps, análisis por fotograma p50 3.6 ms (medido) | Los 41 cruces contados, todas las direcciones correctas (medido) |
| reComputer RK3576 Serie | 640×360, 30 fps | 30.0 fps, CPU del contenedor 14.9%, memoria 95 MiB (medido) | 19 eventos de cruce: 9 entradas, 10 salidas (medido) |
| reComputer RK3588 Serie | 1280×720, 5 fps | 3.0 fps, análisis por fotograma p50 17.8 ms (medido) | 107 eventos de cruce (medido) |

Todas las entradas utilizan un clip de prueba sintético: la imagen de un vehículo que cruza de un lado a otro sobre un fondo gris. El RK3588 procesa unos 3 fps, por debajo de los 5 fps de entrada, por lo que un vehículo debe permanecer cerca de la línea durante aproximadamente 1 s o más.

Para reproducir: `sensecraft-solutions/solutions/parking-entry-exit-counting` (paquete de despliegue) con el clip sintético `count-synthetic-120s.mp4`

### Modelos y entornos de ejecución

| Dispositivo | Detección de vehículos | Entorno de ejecución |
|---|---|---|
| reComputer J30 / J40 Serie | YOLOX, 416×416, FP16 | TensorRT, decodificación por hardware NVDEC |
| reComputer RK3588 / RK3576 Serie | YOLOX, 416×416, INT8 (w8a8) | RKNN, decodificación por hardware MPP |
| reCamera Pro (preajuste `ai_camera`) | YOLOv8n (`yolo8n_rawhead_int8.rknn`) | `vision-generic` 0.1.1, NPU RV1126B |
| reCamera 2002 (preajuste `ai_camera`) | YOLO11n (`yolo11n_detection_cv181x_int8.cvimodel`) | `vision-edge` 0.2.0, TPU SG2002 |

Parámetros que afectan al conteo (paquete de despliegue `config/counting*.json`):

- `counting.line` / `in_side`: posición de la línea y lado que cuenta como "entrada"; cámbialos en la página de vista previa después del despliegue.
- `counting.min_track_frames`: se debe seguir un vehículo durante al menos 3 fotogramas consecutivos antes de contarlo, por lo que a bajas tasas de fotogramas debe permanecer visible durante más tiempo.
- `counting.capacity`: plazas totales; plazas libres = total − vehículos dentro.

### Degradación conocida

- **Circulación a corta distancia y oclusión en paralelo**: Cuando la distancia entre vehículos es inferior a 1 m o dos vehículos cruzan simultáneamente uno al lado del otro, los cuadros delimitadores pueden fusionarse u ocultarse, lo que provoca recuentos inferiores a los reales o vectores de dirección invertidos. Se recomiendan separadores físicos de carril.
- **Interferencia de peatones y bicicletas**: El modelo está entrenado con vehículos motorizados. Los cruces con muchos peatones o las motocicletas que pasan muy cerca de un coche pueden fragmentar los ID de seguimiento.
- **Velocidad y fotogramas de seguimiento**: Cruzar la línea de conteo requiere al menos 3 fotogramas de seguimiento. Los carriles de acceso deben tener un límite de velocidad recomendado ≤ 15 km/h; los pasos a alta velocidad pueden provocar cruces no contabilizados.

## Fuentes de datos y recursos

- Las capturas de pantalla de vista previa utilizan imágenes públicas de un aparcamiento (vídeo 29947 de Pixabay, licencia de contenido de Pixabay).
- La tabla de rendimiento utiliza un clip de prueba sintético (`count-synthetic-120s.mp4`); la fuente original del recorte del vehículo aún está pendiente de confirmación.
- Código del modelo de detección YOLOX: Apache-2.0.
