---
description: "Crea un sistema local de alertas por zonas restringidas, cruce de líneas y permanencia prolongada para una planta, un almacén o la puerta de una sala de servidores: qué hardware necesitas, cómo desplegarlo, qué interfaces ofrece y los tiempos y el rendimiento medidos en tres equipos."
title: 'Alertas de seguridad en el borde: zonas restringidas, cruce de líneas y permanencia prolongada'
sidebar_label: Alertas de seguridad en el borde
keywords:
  - seguridad en el borde
  - detección de intrusiones
  - seguridad perimetral
  - detección de cruce de líneas
  - detección de permanencia prolongada
  - detección de personas
  - IA en el borde
  - reComputer
  - Jetson
  - RK3588
  - RK3576
  - Hailo-8
  - MQTT
  - RTSP
image: https://files.seeedstudio.com/wiki/reference-design/edge_security/wall-4up-en-25c00317.png
slug: /solutions/edge-security
sidebar_position: 3
last_update:
  date: 12/23/2026
  author: seeed-solutions-hub
createdAt: '2026-09-07'
updatedAt: '2026-12-23'
url: https://wiki.seeedstudio.com/es/solutions/edge-security/
generated_from: sensecraft-solutions@edge_security
---

:::caution[Antes de confiar en este sistema]
Solo proporciona alertas de apoyo. No es un producto de seguridad certificado ni sustituye a las patrullas o a un sistema de control de acceso.
:::

## Qué hace esta solución

Dibuja una zona restringida o una línea de detección en la vista de la cámara; entrar o cruzarla genera una alerta, y permanecer dentro demasiado tiempo añade una alerta de permanencia prolongada. La detección, la evaluación, las pruebas y la distribución se realizan en el equipo de borde del lugar. El vídeo nunca sale de las instalaciones y el sistema sigue funcionando sin conexión a Internet; el editor de reglas y el mosaico también obtienen la imagen del dispositivo local, con el navegador conectado al equipo local.

![Tres personas están dentro de la zona restringida roja al final del pasillo mientras una cuarta cruza la línea ámbar, cuya flecha indica la dirección que cuenta la regla](https://files.seeedstudio.com/wiki/reference-design/edge_security/corridor-overlay-63abe979.jpg)

Las tres reglas:

| Regla | Se activa cuando |
|---|---|
| Zona restringida | el centroide de una persona rastreada entra en el polígono que dibujaste |
| Permanencia prolongada | esa persona permanece dentro más allá del tiempo establecido; la alerta **se añade a** la de intrusión en lugar de sustituirla |
| Cruce de línea | la trayectoria de esa persona cruza la línea que dibujaste; la línea puede contar solo una dirección, de modo que el paso en sentido contrario no genera alertas |

Las reglas se almacenan en coordenadas normalizadas, por lo que un cambio de resolución no requiere volver a dibujarlas. Mover la cámara sí lo requiere, porque las reglas se dibujan sobre esa vista.

El sistema consta de dos procesos. El **detector** detecta personas, realiza el seguimiento individual y publica por MQTT en un formato de mensaje documentado. El **concentrador** se suscribe, evalúa las reglas, almacena las alertas y sirve el panel de trabajo. Una nueva placa solo necesita un detector nuevo, sin cambiar nada en la parte de evaluación.

Alcance: solo personas; los vehículos, paquetes y herramientas necesitan otro modelo de detección y una nueva validación. Cada alerta almacena un fotograma, no un clip de vídeo; no hay grabación apta como prueba.

- Implementación de código abierto: [github.com/suharvest/edge-security-kit](https://github.com/suharvest/edge-security-kit)
- Selección de hardware y despliegue: [página del diseño de referencia](https://www.seeed.cc/solutions/reference-designs/edge_security)

<div class="info-section">
    <ul class="info-list">
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
            </div>
            <div class="info-content">
                <h3>Evaluación en el borde, el vídeo permanece en las instalaciones</h3>
                <p>La detección, el seguimiento y la evaluación de zonas se realizan en el equipo local. Las alertas y las capturas se transmiten por la red; el vídeo sin procesar nunca sale de las instalaciones.</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div class="info-content">
                <h3>Se aprovechan las cámaras RTSP existentes</h3>
                <p>Recibe flujos RTSP H.264 estándar. Despliega el sistema sin sustituir las cámaras existentes ni instalar cableado nuevo.</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" /></svg>
            </div>
            <div class="info-content">
                <h3>Autónomo, sin servidor en la nube</h3>
                <p>El intermediario, el motor de reglas y el panel de trabajo web se ejecutan en el equipo. Adminístralo desde un navegador local sin suscripciones ni servidores en la nube.</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15.91 11.672a.375.375 0 010 .656l-5.603 3.113a.375.375 0 01-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112z" /></svg>
            </div>
            <div class="info-content">
                <h3>Multiplataforma y de código abierto</h3>
                <p>Compatible con Jetson (TensorRT), RK3588 / RK3576 (RKNN) y Hailo-8 (HailoRT). La configuración de contenedores y los scripts de modelos son completamente abiertos.</p>
            </div>
        </li>
    </ul>
</div>

### El panel de trabajo

**Mosaico de vídeo**: la imagen en directo de cada flujo se muestra en una cuadrícula, con recuadros de detección (identificador de seguimiento y puntuación), el polígono de la zona y la línea direccional superpuestos; una franja inferior cuenta los flujos conectados y las alertas pendientes y reconocidas.

![Mosaico de cuatro paneles: recuadros y formas de reglas superpuestos en cada panel, un control deslizante de confianza por flujo y un panel desconectado bajo una capa](https://files.seeedstudio.com/wiki/reference-design/edge_security/wall-4up-en-25c00317.png)

*Captura de demostración: la fuente de vídeo es la fuente de prueba de barras de color del repositorio, utilizada para mostrar la interfaz, las superposiciones y los valores.*

La cuadrícula se adapta al número de flujos y pasa a 3x3 cuando hay más de cuatro.

![Mosaico de nueve paneles](https://files.seeedstudio.com/wiki/reference-design/edge_security/wall-9up-zh-0b724776.png)

*Captura de demostración.*

Pulsa `F` para activar la pantalla completa: la barra superior se contrae y los paneles llenan la pantalla, por ejemplo, una pantalla HDMI en una sala de control.

![Modo de pantalla completa: la barra superior ha desaparecido y nueve paneles llenan la pantalla](https://files.seeedstudio.com/wiki/reference-design/edge_security/wall-fullscreen-zh-2509b6e9.png)

*Captura de demostración.*

**Dibujo de reglas**: el fondo de la página de reglas es la imagen de la propia cámara, que el concentrador obtiene a través del punto de acceso de vista previa del detector, de modo que el límite que dibujas y el fotograma que evalúa el detector comparten el mismo espacio de coordenadas. Haz clic varias veces para cerrar un polígono (una zona restringida) o dos veces para trazar una línea; una línea cuenta en ambos sentidos, solo hacia delante o solo hacia atrás. La permanencia prolongada corresponde al tiempo de permanencia establecido en la zona. El botón Simulate envía una alerta por toda la cadena (se almacena y se envía); las alertas simuladas se marcan y omiten el periodo de espera.

![Editor de reglas: cierre de un polígono de zona restringida y trazado de una línea direccional sobre la imagen en directo](https://files.seeedstudio.com/wiki/reference-design/edge_security/rules-editor-4c1e3847.jpg)

**Reajuste de confianza**: el umbral de cada flujo se cambia en el mosaico, sin editar un archivo de configuración ni reiniciar. 200 significa que el detector ya lo está usando; un rechazo explícito devuelve 409; si no llega una confirmación a tiempo, se devuelve 504 y la interfaz no se actualiza como si el cambio hubiera funcionado.

![Un control deslizante de confianza durante un cambio, con cuatro flujos que muestran cuatro valores diferentes](https://files.seeedstudio.com/wiki/reference-design/edge_security/wall-confidence-en-1f517542.png)

*Captura de demostración.*

**Añadir una cámara**: el cuadro de diálogo Add Camera incorpora un nuevo flujo durante la ejecución, sin volver a desplegar el sistema. El concentrador bloquea los identificadores de flujo duplicados antes de enviar nada; un detector de un solo flujo responde con `ok:false` y la interfaz muestra 409 con el motivo; cuando no llega ninguna confirmación, el cuadro permanece abierto e indica que se desconoce el resultado.

![El cuadro de diálogo para añadir una cámara, con la contraseña RTSP oculta en la línea de confirmación](https://files.seeedstudio.com/wiki/reference-design/edge_security/wall-add-camera-en-aff6fa40.png)

*Captura de demostración.*

![Tiempo de espera agotado al añadir una cámara: el detector no respondió, por lo que el cuadro de diálogo permanece abierto e indica que se desconoce el resultado](https://files.seeedstudio.com/wiki/reference-design/edge_security/wall-add-camera-timeout-zh-99ae7cc2.png)

*Captura de demostración.*

**Gestión de alertas**: la lista muestra primero las más recientes; cada fila incluye el fotograma capturado al activarse, además del dispositivo, flujo, nombre de la regla, identificador de seguimiento y puntuación. Al reconocer una alerta se registran el operador y la hora; la lista se filtra por dispositivo, flujo, nombre de regla e intervalo de tiempo, y las filas filtradas se exportan a CSV.

![Panel de trabajo de alertas: la lista de alertas con controles de gestión y la barra para deshacer](https://files.seeedstudio.com/wiki/reference-design/edge_security/workbench-alerts-9a0d30e9.jpg)

![Detalle de la alerta: el fotograma capturado a tamaño completo y todos los campos de esa fila](https://files.seeedstudio.com/wiki/reference-design/edge_security/alert-detail-bd474e60.jpg)

## Qué hardware necesitas

### La cámara

Una cámara IP de montaje fijo por flujo, y **debe producir H.264**: la ruta de decodificación de cada opción está diseñada para ese formato. Utiliza RTSP estándar, por lo que las cámaras que ya tienes pueden permanecer donde están.

:::caution[Desactiva Ultra 265 / H.265 en las cámaras Uniview]
H.265 y **Ultra 265** de Uniview no son compatibles. Antes del despliegue, abre la interfaz web de la cámara y cambia el códec del flujo a **H.264**; después, verifica la URL RTSP en VLC.

Rutas RTSP habituales de Uniview:
- Cámara IP directa: `rtsp://<user>:<pass>@<ip>:554/media/video1` (flujo principal) / `rtsp://<user>:<pass>@<ip>:554/media/video2` (flujo secundario)
- NVR de Uniview: `rtsp://<user>:<pass>@<nvr-ip>:554/unicast/c<ch>/s0/live` (flujo principal) / `rtsp://<user>:<pass>@<nvr-ip>:554/unicast/c<ch>/s1/live` (flujo secundario)
:::

### El equipo

Una sola máquina es suficiente: la detección, la evaluación y el panel de trabajo se ejecutan en ella.

| | Equipo | Acelerador | Decodificación de vídeo | Puertos utilizados | Espacio libre en disco |
|---|---|---|---|---|---|
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-114110311-recomputer-super-j3010-nano-8g.jpg" alt="reComputer Super J3011" width="110" /> | [reComputer Super J3011 / Super J4012](https://www.seeedstudio.com/reComputer-Super-J3011-p-6444.html)<br/>Módulo Jetson Orin | GPU Jetson (TensorRT) | Decodificación por hardware NVDEC | 8090 / 1883 / 8099 | ~10 GB, incluida la compilación del motor |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/3/5/3588_26__1.png" alt="reComputer RK3588" width="110" /> | [reComputer RK3588 Serie](https://www.seeedstudio.com/reComputer-RK3588-30-p-6817.html)<br/>NPU Rockchip | NPU Rockchip (RKNN) | Decodificación por hardware MPP integrado | 8090 / 1883 / 8099 | ~6 GB |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/3/5/3576_gif_26__3_1.gif" alt="reComputer RK3576" width="110" /> | [reComputer RK3576 Serie](https://www.seeedstudio.com/reComputer-RK3576-30-p-6815.html)<br/>NPU Rockchip | NPU Rockchip (RKNN) | Decodificación por hardware MPP integrado | 8090 / 1883 / 8099 | ~6 GB |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-recomputer-industrail-r2000.jpg" alt="reComputer Industrial R2035-12" width="110" /> | [reComputer Industrial R2035-12](https://www.seeedstudio.com/reComputer-Industrial-R2035-12-p-6542.html)<br/>Equipo industrial sin ventilador | Hailo-8 (HailoRT) | Decodificación por software en CPU | 8090 / 1883 / 8099 | ~6 GB |

Requisitos previos específicos de cada ruta:

- **Jetson**: el detector carga un motor TensorRT compilado en el dispositivo de destino, y el primer despliegue lo compila allí; se midieron 361 s. La decodificación se realiza en NVDEC, por lo que un host que no sea Jetson no supera las comprobaciones previas y no recurre a la decodificación por software.
- **RK3588 / RK3576**: la placa debe ejecutar una imagen del sistema operativo del fabricante o de fábrica con `/usr/lib/librknnrt.so` (2.3.2), `python3` capaz de importar `rknn_toolkit_lite2`, `gstreamer1.0-rockchip1` y el nodo de decodificación por hardware `/dev/mpp_service` (las imágenes genéricas de Armbian sin estos paquetes no superan la comprobación previa). RK3576 utiliza el modelo `yolov8n_zoo_int8.rk3576.rknn` (`edge-security-detector-rknpu2`); la prueba prolongada completa de múltiples flujos RTSP en RK3576 se encuentra actualmente en fase de preparación.
- **Hailo-8**: HailoRT debe coincidir con el controlador (medido con la versión 4.21.0). Los contextos del acelerador son exclusivos: ningún otro proceso puede tener abierto `/dev/hailo0`.

**Una lista de alertas para varios sitios**: despliega la configuración predefinida del concentrador compartido —intermediario, motor de reglas y entorno de trabajo en una máquina siempre encendida sin detector propio— y, después, apunta el `mqtt_host` de cada detector hacia ella. Los detectores no tienen que ser iguales.

El concentrador no necesita un servidor propio: se midió un uso del 3.7% de un núcleo y 52.8 MB de RSS en una placa RK3588 que también ejecutaba un detector.

### Límites para descartar opciones

- **Número de flujos y carga**: Para el seguimiento de fotogramas completos en más de 8 canales de 1080p o 16 canales de 720p, evita el J3011 de gama básica; elige J4012 o RK3588 con decodificadores de vídeo por hardware.
- **Riesgo del enlace inalámbrico**: El análisis de vídeo perimetral es sensible a la pérdida de paquetes; evita el Wi-Fi de banda única para enlaces ascendentes RTSP de múltiples flujos y asegúrate de contar con Ethernet Gigabit por cable.

## Cómo desplegarlo en el sitio

Montaje: la puerta, el pasillo o la zona que proteges debe quedar completamente dentro del encuadre, y una persona que pase por allí no debe quedar oculta durante mucho tiempo detrás de estanterías, armarios o un pilar. Una vez instalada, la cámara no debe moverse.

Las cinco configuraciones predefinidas (Jetson en un solo equipo, RK3588 en un solo equipo, RK3576 en un solo equipo, Hailo en un solo equipo y concentrador compartido) constan de dos pasos: desplegar la pila y abrir el entorno de trabajo. Las opciones de configuración y los paquetes completos están en la página del diseño de referencia:

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeed.cc/solutions/reference-designs/edge_security" target="_blank">
        <strong>Ver la selección completa y los pasos de despliegue en la página del diseño de referencia</strong>
    </a>
</div>

### Paso 1: desplegar la pila

Introduce la dirección del host y la URL RTSP de la cámara. Se inician tres contenedores: `mosquitto` (intermediario), `hub` (motor de reglas y entorno de trabajo) y `detector`.

Este paso muestra la respuesta de estado del concentrador y la contraseña de administrador generada en el primer inicio; **no hay una contraseña predeterminada fija**. La contraseña generada también se guarda en `/data/initial-password.txt` dentro del contenedor del concentrador. A continuación, muestra la ruta de decodificación que el detector negoció realmente; la opción deseada es la decodificación por hardware: `mppvideodec` en RK3588 / RK3576 y `nvv4l2decoder` en Jetson.

### Paso 2: abrir el entorno de trabajo

Accede a `http://<host>:8090`, inicia sesión como `admin` con la contraseña mostrada y establece una nueva cuando se te solicite.

![Página de dispositivos: una fila por detector con la disponibilidad, la ruta de decodificación realmente utilizada y la versión del modelo](https://files.seeedstudio.com/wiki/reference-design/edge_security/devices-table-a04ae23a.jpg)

En la página **Devices**, confirma que el host está en línea y que la columna de decodificación muestra `hw`. El detector lee ese valor de las capacidades de GStreamer negociadas por la canalización activa, no de un archivo de configuración.

## Qué interfaces ofrece

Tres formas de acceso:

- **Usar el entorno de trabajo**: la sala de control supervisa el panel y gestiona las alertas; la lista de alertas filtrada se exporta a CSV (`/api/alerts/export.csv`).
- **Obtener alertas en un sistema empresarial**: llama al punto de acceso REST del concentrador `GET /api/alerts`, filtrando por estado, dispositivo, flujo, nombre de regla e intervalo de tiempo; `after_id` permite obtenerlas de forma incremental.
- **Usar tu propio detector o suscribirte a las detecciones**: los detectores publican `sensecraft.detection/1` mediante MQTT; el control en tiempo de ejecución utiliza `cmd/control` / `cmd/ack`.

En las configuraciones predefinidas de un solo equipo, el intermediario está vinculado a la interfaz de bucle local. Un suscriptor externo necesita que se abra el puerto y se añada un archivo de contraseñas; ambos son necesarios.

### El enlace ascendente de detección

Cada detector publica `sensecraft.detection/1`: las coordenadas son `frame_norm` (normalizadas respecto al fotograma original); `track_id` comienza en 1 y, dado que la permanencia y el cruce son estados asociados a cada trayectoria, un detector sin seguimiento no puede alimentar las reglas del concentrador; `session_id` cambia cada vez que se inicia el proceso, de modo que el concentrador puede identificar un dispositivo reiniciado y restablecer el estado de sus reglas.

```json
{
  "version": "1.0",
  "device_id": "edge-sec-j4012-01",
  "stream_id": "camera_gate_north",
  "session_id": "sess_8f2a9c10",
  "timestamp": 1729000000.123,
  "detections": [
    {
      "track_id": 14,
      "class": "person",
      "confidence": 0.92,
      "bbox_norm": [0.42, 0.35, 0.58, 0.82]
    }
  ]
}
```

### El enlace descendente de control en tiempo de ejecución

La confianza de un flujo y las cámaras que supervisa un detector pueden cambiarse en tiempo de ejecución sin reiniciar. Los comandos se envían como `sensecraft.command/1` por `cmd/control` y se responden con `sensecraft.ack/1` por `cmd/ack`.

| `command` | `params` obligatorios | Efecto |
|---|---|---|
| `set_conf_threshold` | `stream_id`, `conf_threshold` (0-1) | el detector del flujo funciona con el nuevo umbral a partir del siguiente fotograma |
| `add_stream` | `stream_id`, `source`; opcionales `name`, `rtsp_transport` | se inicia un nuevo flujo y aparece en el siguiente mensaje de estado |
| `remove_stream` | `stream_id` | ese flujo se detiene y desaparece del mensaje de estado |

Semántica de las confirmaciones:

- **`ok: true` significa que el cambio está en vigor**; un cambio que solo surte efecto al reiniciar se confirma con `ok: false` y el motivo.
- **Las solicitudes y las confirmaciones se corresponden mediante `request_id`**; un `request_id` repetido se aplica una vez y se confirma dos veces, por lo que un comando QoS 1 reenviado no añade un flujo dos veces.
- **`applied` es la referencia definitiva**: el detector informa de lo que realmente hizo; `persisted` indica si el cambio se guardó en la configuración y se conserva tras un reinicio.
- **La ausencia de respuesta se considera un fallo**: la capa REST del concentrador responde con 504. `cmd/control` es opcional, por lo que un detector sin el canal de control aún puede conectarse; un detector que solo implementa algunos comandos confirma los demás con `ok: false` e indica la capacidad que falta.

### La API REST del concentrador

| Método | Ruta | Notas |
|---|---|---|
| GET | `/api/alerts` | Filtra por `state`, `device_id`, `stream_id`, `event_type`, `rule_name` y un intervalo de fechas; 50 filas de forma predeterminada, las más recientes primero. Con `after_id` devuelve los identificadores superiores en orden ascendente, para que una reconexión de WebSocket pueda recuperar lo pendiente |
| GET | `/api/alerts/export.csv` | El mismo análisis de parámetros, en formato CSV UTF-8 con BOM |
| PUT | `/api/rules/{device_id}/{stream_id}` | Guarda las reglas; se incrementa la revisión |
| POST | `/api/rules/{device_id}/{stream_id}/simulate` | Envía una alerta marcada como simulada por toda la cadena, omitiendo el periodo de espera y sin solicitar una captura |
| PUT | `/api/devices/{device_id}/streams/{stream_id}/conf` | Reajusta el umbral, con la semántica 200 / 409 / 504 descrita anteriormente |
| POST | `/api/devices/{device_id}/streams` | Añade un flujo en tiempo de ejecución; 201 si se realiza correctamente |
| DELETE | `/api/devices/{device_id}/streams/{stream_id}` | Elimina un flujo |
| GET | `/api/devices/{device_id}/streams/{stream_id}/preview.jpg` | Proxy de vista previa de un solo fotograma, almacenado en caché durante 1.5 s. Un dispositivo inaccesible o un cuerpo que no sea JPEG produce un 502, no un marcador gris |

Todo excepto `/api/health` y la ruta de inicio de sesión requiere una sesión mediante cookie. La tabla de sesiones se guarda de forma persistente, por lo que las sesiones que no hayan caducado sobreviven a un reinicio del concentrador.

## Rendimiento y datos medidos

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/suharvest/edge-security-kit" target="_blank">
        <strong>Ver el código fuente y los archivos Compose en GitHub</strong>
    </a>
</div>

### Tiempos de las reglas

| Host de detección | Error de cruce de línea | Error de zona restringida | Error de permanencia | Dirección | Capturas |
|---|---|---|---|---|---|
| reComputer J40 Serie (J4012, Orin NX 16GB) | 0.109-0.268 s | 0.090 s | 0.090-0.290 s | 8/8 correctas | 8/8 decodificables |
| reComputer RK3588 Serie | 0.085-0.248 s | 0.056-0.057 s | 0.080-0.233 s | 8/8 correctas | 8/8 decodificables |
| reComputer R2000 Serie (R2135-12, Hailo-8) | 0.006-0.189 s | 0.001 s | 0.004-0.200 s | 8/8 correctas | 8/8 decodificables |

Condiciones: los tres hosts ejecutaron la misma fuente de referencia H.264 de 1280x720 a 5 fps durante un periodo de observación de 130 s; el error es la diferencia entre la alerta y el instante de referencia, con una tolerancia de +/-0.5 s. Ningún host generó una alerta en la dirección incorrecta.

Reproducir: [edge-security-kit](https://github.com/suharvest/edge-security-kit).

| Métrica | Valor | Condiciones |
|---|---|---|
| Del fotograma evaluado a la alerta almacenada | p50 **23.8 ms** / p95 206.2 ms | reComputer R2000 Serie |
| Del fotograma evaluado a la alerta almacenada | p50 **117.4 ms** / p95 297.0 ms | reComputer J40 Serie |
| Alineación de trayectorias (cuadros normalizados frente a la trayectoria de referencia) | media 0.00115, máximo 0.00298 | reComputer J40 Serie |
| Alineación de trayectorias (cuadros normalizados frente a la trayectoria de referencia) | media 0.00204, p95 0.00322, máximo 0.00463 | reComputer RK3588 Serie |

### Rendimiento de un solo flujo

| Host de detección | Inferencia p50 | p95 | Canalización completa p50 | CPU del detector | RSS | Decodificación |
|---|---:|---:|---:|---:|---:|---|
| reComputer J40 Serie (J4012, Orin NX 16GB) | 4.16 ms | 4.19 ms | 6.99 ms | 5.5% de un núcleo | 310 MB | NVDEC, confirmado en el núcleo |
| reComputer RK3588 Serie | 36.2-44.5 ms | 55.8-56.2 ms | 38.1-46.3 ms | 16.4-17.9% de un núcleo | 214 MB | Rockchip MPP, confirmado en el núcleo |
| reComputer R2000 Serie (R2135-12, Hailo-8) | 7.7 ms | 8.4 ms | 9.5 ms | 8.7-13.0% de un núcleo | 127-131 MB | Decodificación por software en la CPU |

Condiciones: 30 s de calentamiento y después una muestra de 120 s; `inference_time_ms` y `pipeline_ms` se leen de los campos del mensaje, con definiciones idénticas en todas las plataformas; la CPU se expresa como porcentaje de un núcleo en intervalos de 5 s. El reComputer R2000 Serie no tiene decodificador H.264 por hardware, por lo que sus cifras de canalización completa y CPU incluyen la decodificación por software: la columna de inferencia es comparable con las de los otros dos hosts, pero la de canalización completa no lo es, y la diferencia aumenta con la resolución. La latencia de un bucle de prueba de rendimiento a máxima velocidad resulta optimista: el bucle es un 8% más rápido que la canalización real en Jetson y entre un 6% y un 66% más rápido en RK3588. En reComputer RK3576 Serie (`librknnrt.so` 2.3.2, `yolov8n_zoo_int8.rk3576.rknn`), la inferencia de un solo fotograma en la NPU midió **59.2 ms**; la validación completa del rendimiento de múltiples flujos RTSP está en curso.

Reproducir: [edge-security-kit](https://github.com/suharvest/edge-security-kit).

### Múltiples flujos

Se realizaron mediciones en reComputer RK3588 Serie con hasta 32 flujos:

| Flujos (720p a 5 fps) | Resultado |
|---|---|
| 16 | **Tasa completa de la fuente**, peor p95 de 46,9 ms, NPU al 41 % de su capacidad de tres núcleos, 1,4 de ocho núcleos de CPU, 7,3 GB de RAM libres |
| 24 | 119,9 inferencias/s, cuatro flujos pierden entre uno y tres fotogramas; los tres núcleos de la NPU registran 79,5 / 61,3 / 42,6 % |
| 32 | Se entregan 157 de los 160 solicitados, catorce flujos pierden fotogramas, el p50 de inferencia aumenta de 33 a 99 ms |

- **RGA se satura antes que la NPU.** La pérdida de fotogramas con 32 flujos corresponde a `RGA_BLIT fail` en el escalador durante la decodificación, y el recuento de fallos por flujo coincide con los flujos que pierden fotogramas. La decodificación por hardware nunca recurrió a una alternativa; los 32 flujos se ejecutaron en `mppvideodec`.
- **Las implementaciones con múltiples flujos están limitadas por la memoria.** Los procesos recién iniciados ocupan entre 173 y 226 MB, pero los ciclos de referencias de rknnlite hacen que un proceso crezca: un detector que había funcionado durante dos días ocupaba 1839 MB, y dieciséis de ellos no caben en 16 GB. Utiliza el backend ctypes o ejecuta `gc.collect()` periódicamente para múltiples flujos.
- Dos detectores simultáneos es la configuración más grande medida en un único concentrador compartido.

### Entornos de ejecución y parámetros clave

El entorno de ejecución y la ruta de decodificación de cada host figuran en la tabla de hosts bajo "Qué hardware necesitas". Parámetros que modifican el comportamiento de la implementación:

- `require_hw_decode` (activado de forma predeterminada) — el detector rechaza la decodificación por CPU. Si la página del dispositivo muestra `sw` para la decodificación, significa que se desactivó.
- `conf_threshold` por flujo (0-1, ajustable en el panel durante la ejecución) — cuando un modelo int8 produce cuadros adicionales de baja confianza, aumenta primero el umbral y vuelve a fp16 solo si eso no es suficiente.
- `preview_advertise_host` — debe ser la dirección LAN del host para que el concentrador pueda actuar como proxy de un fotograma desde el puerto 8099; de lo contrario, el fondo de la página de reglas aparece gris.

### Degradación conocida

- El p50 de inferencia de reComputer RK3588 Serie varía unos 8 ms entre ejecuciones; el p95 es reproducible.
- Cuando el detector no puede seguir el ritmo del flujo, el rastreador sigue generando nuevos identificadores de seguimiento y una persona inmóvil activa alertas repetidamente. Compara la tasa de detección en la página del dispositivo con la tasa de fotogramas de la cámara.

## Fuentes de datos y recursos

- El clip de referencia para la temporización de reglas se compone mediante un script a partir de una trayectoria definida en segundos, por lo que los instantes reales de cruce y entrada se conocen antes de la ejecución.
- La fuente de vídeo en las capturas de pantalla del entorno de trabajo es la fuente de prueba de barras de color del repositorio.
- El código de ejecución puede incorporarse a un producto comercial, pero los modelos de detección de personas conservan sus propias condiciones. Confirma que la licencia de los pesos de detección que utilizas sea adecuada para tu producto, o sustitúyelos por un modelo con una licencia compatible.
