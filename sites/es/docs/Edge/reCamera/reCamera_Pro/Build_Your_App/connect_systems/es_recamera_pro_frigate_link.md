---
description: "Gestiona todo un sistema de seguridad NVR Frigate multicámara con una sola reCamera Pro: sin cómputo de IA en el host, búsqueda de etiquetas personalizadas con vocabulario abierto, vinculación entre cámaras y exportación forense con un clic."
title: Seguridad multicámara con reCamera Pro y Frigate Link
keywords:
  - IA en el borde
  - reCamera
  - Frigate
  - NVR
  - Frigate Link
image: https://files.seeedstudio.com/wiki/reCamera/recamera_banner.webp
slug: /recamera_pro_frigate_link
sidebar_position: 6
last_update:
  date: 12/28/2026
  author: Rick
createdAt: 2026-12-15T00:00:00.000Z
updatedAt: '2026-12-15'
url: https://wiki.seeedstudio.com/es/recamera_pro_frigate_link/
---

# Seguridad multicámara con reCamera Pro y Frigate Link

En una configuración tradicional de seguridad de código abierto, los flujos de vídeo RTSP de todas las cámaras convergen en el host NVR Frigate, que decodifica cada flujo y ejecuta la detección de objetos en su CPU, una GPU dedicada o una TPU Coral. A medida que aumenta el número de cámaras, suelen aparecer tres problemas:

- **Alto coste de cómputo y hardware del host.** Más cámaras implican más inferencias en tiempo real. Un mini PC, NAS o Raspberry Pi convencional puede tener dificultades para ejecutar varias canalizaciones de detección YOLO al mismo tiempo.
- **Clases de detección limitadas a un modelo fijo.** Los modelos integrados de Frigate suelen admitir un conjunto fijo de clases COCO, como `person` y `car`. Reconocer un casco, fuego, uniformes de trabajo u otros elementos específicos suele requerir entrenar e implementar un modelo independiente.
- **Vinculación entre cámaras y recopilación de pruebas engorrosas.** Después de que la cámara principal detecte una anomalía, todavía hay que buscar grabaciones del mismo periodo en las cámaras del pasillo, el almacén y otras cámaras relacionadas, y luego exportar cada grabación una por una.

Con la NPU integrada (RV1126B) y App Center v2 de Seeed Studio reCamera Pro, presentamos **Frigate Link** (`frigate-link`), una aplicación puente ligera. La reCamera Pro ejecuta la detección por IA localmente sobre su propio flujo de vídeo. Frigate Link reenvía los resultados de detección a Frigate y activa eventos vinculados en otras cámaras RTSP configuradas, lo que permite la grabación sincronizada y la exportación multicámara.

Qué obtienes:

- **Sin inferencia de IA en el host (`detection_fps = 0.0`).** La detección de objetos se ejecuta en la NPU de borde de la reCamera Pro. El host Frigate desactiva la detección (`detect.enabled: false`) y solo se encarga del reenvío de vídeo y la conservación de grabaciones.
- **Suscripción a múltiples fuentes de detección.** Frigate Link se conecta al Result Hub v2 local de la reCamera Pro. Admite los modelos de detección RKNN integrados (p. ej., `yolox_s`), así como aplicaciones de App Center como Open Vocabulary Detection, Fall Detection, PPE Detection, detección de objetos y detección acústica.
- **Una cámara activa la alerta, varias cámaras responden y las pruebas se obtienen con un clic.** Cuando el canal principal de la reCamera Pro genera una alerta, Frigate guarda una instantánea con los cuadros de detección dibujados en el borde y puede activar eventos vinculados en cámaras RTSP convencionales (Hikvision, Dahua, etc.) para conservar grabaciones del mismo periodo. Una vez finalizado el evento, las grabaciones relacionadas se agrupan automáticamente en un caso de exportación multicámara.
- **Funcionamiento ligero con reintentos sin conexión.** `frigate-link` está implementado con la biblioteca estándar de Python; recibe resultados de detección y envía solicitudes de vinculación en la CPU. Admite HTTP en la LAN (`:5000`) y HTTPS con autenticación JWT (`:8971`), incluye una cola integrada de reintentos sin conexión (RetrySpool) y aplica los cambios de configuración en tiempo real.

## Arquitectura y funcionamiento

El flujo de vinculación consta de tres etapas:

1. **Flujos de vídeo desacoplados de la IA.** La reCamera Pro y las demás cámaras envían sus flujos RTSP a go2rtc de Frigate. El host Frigate desactiva la detección de objetos (`detect.enabled: false`) y conserva únicamente el búfer de grabación y las instantáneas de baja frecuencia de fotogramas (`fps: 2`).
2. **Confirmación con filtro antirrebote de varios fotogramas.** `frigate-link` se suscribe a los resultados de detección del Result Hub v2 local, filtra las fuentes y clases según tu configuración y confirma las detecciones dentro de una ventana deslizante. Por ejemplo, los resultados con una confianza de al menos 0,5 deben aparecer en al menos 3 fotogramas en un plazo de 3 segundos antes de que se active una alerta.
3. **Vinculación entre cámaras y archivo forense.**
   - Cuando se activa una alerta, Frigate Link crea un evento manual para la cámara principal, dibuja los cuadros de detección del borde sobre la instantánea mediante `draw.boxes` y crea eventos vinculados para las cámaras convencionales asociadas.
   - Cuando el objetivo desaparece y transcurre el periodo de espera sin actividad (`cooldown_sec`), o el evento alcanza su duración máxima (`max_event_sec`), Frigate Link cierra los eventos en todos los canales y escribe un resumen del evento con un marcador de origen (`sub_label`).
   - Después de esperar a que los segmentos de grabación se escriban en el disco (`export_post_sec`), Frigate Link llama a `POST /api/exports/batch` para agrupar las grabaciones de varias cámaras en un único caso forense.

## Requisitos previos

### Hardware

| Dispositivo | Descripción |
| --- | --- |
| Seeed Studio reCamera Pro | La cámara principal de IA en el borde (RV1126B con NPU integrada) |
| Host NVR Frigate | Cualquier host Linux, mini PC o NAS compatible con Docker (no se requiere GPU ni TPU dedicada) |
| Cámaras convencionales vinculadas (opcional) | Cualquier cámara de red RTSP tradicional (p. ej., Hikvision, Dahua) utilizada para demostrar la grabación vinculada entre cámaras |

### Software

- **Firmware de reCamera Pro:** V1.3.x o posterior (necesario para App Center v2 y Result Hub v2).
- **NVR Frigate:** se recomienda la versión 0.18.3 o posterior (necesaria para la exportación forense multicámara mediante `POST /api/exports/batch` y las actualizaciones de configuración en caliente).
- **Aplicación de App Center:** `frigate-link`.

## Paso 1: Activar la transmisión RTSP y la detección en el borde

### 1.1 Obtener la URL del flujo RTSP y añadir la cámara a Frigate

Activa la transmisión RTSP en la reCamera Pro y añade el flujo como cámara en Frigate siguiendo la guía de Seeed Studio Wiki: [Conectar reCamera Pro a Frigate](https://wiki.seeedstudio.com/es/recamera_pro_frigate/).

### 1.2 Activar las aplicaciones de detección en el dispositivo

Activa las aplicaciones de detección que necesite tu caso de uso. `frigate-link` puede suscribirse a varias fuentes al mismo tiempo, con reglas de activación independientes para cada una.

- **AI Model Inference integrado (`builtin`):** detecta las 80 clases comunes de COCO, como `person` y `car`. Asegúrate de que la aplicación esté en ejecución con un modelo cargado (p. ej., `yolox_s.rknn`) y ajusta la frecuencia de inferencia en **Inference Configuration** si es necesario.

  <div align="center"><img width={400} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/ai-model-inference-card.png" alt="AI Model Inference app card running with yolox_s.rknn" /></div>

  <div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/ai-inference-config.png" alt="Inference Configuration dialog: enable inference, running model and inference FPS" /></div>

- **Open Vocabulary Detection (`open-vocabulary`):** inicia Open Vocabulary Detection en App Center e introduce el vocabulario personalizado que necesites, p. ej., `helmet`, `cup`, `person`, o `fire`, `smoking`.

  Si la aplicación aún no está instalada, abre **App Store** en App Center, busca **Open Vocabulary Detection** y haz clic en **Install**:

  <div align="center"><img width={400} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/ov-store-install.png" alt="Open Vocabulary Detection card in the App Store with Install button" /></div>

  Revisa los permisos solicitados, marca **I reviewed and approve these permissions** y haz clic en **Confirm install**:

  <div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/ov-install-permissions.png" alt="Install store app dialog: review and approve permissions before Confirm install" /></div>

  Espera hasta que la tarjeta muestre **Installed** y, a continuación, inicia la aplicación desde App Center:

  <div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/ov-store-installed.png" alt="App Store showing Open Vocabulary Detection installed" /></div>

  Abre **Application configuration** en la tarjeta de la aplicación, introduce tu vocabulario en **Detection vocabulary** (nombres en inglés separados por comas) y haz clic en **Save**. La aplicación en ejecución recarga el nuevo vocabulario en tiempo real:

  <div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/open-vocabulary-config.png" alt="Open Vocabulary Detection configuration: detection vocabulary helmet, cup, fire saved and reloaded live" /></div>

- **AcousticsLab:** recopila tus propias muestras de sonido y entrena un modelo; la aplicación genera una etiqueta correspondiente para cada sonido reconocido.

La tienda de App Center ofrece más aplicaciones. Según el tipo de vinculación, se dividen en tres categorías: aplicaciones **de tipo evento** (p. ej., Fall Detection), **de clase de objetivo** (p. ej., detección de objetos YOLO) y **de condición de atributo** (p. ej., análisis facial de clientes).
## Paso 2: Instalar y configurar Frigate Link

### 2.1 Cargar e iniciar la aplicación

1. Abre la interfaz web de la reCamera Pro y ve a **App Center**.
2. Haz clic en **Upload app**, selecciona el paquete `frigate-link-0.3.10-arm64.tar.gz` en el cuadro de diálogo **Upload and install an app**, revisa la información de la aplicación y los permisos necesarios y, a continuación, confirma la instalación.

   <div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/app-upload-dialog.png" alt="Upload and install an app dialog: choose a tar.gz application package" /></div>

3. Busca **Frigate Link** (puente de vinculación multicámara de Frigate) en la lista de aplicaciones y haz clic en **Start**.

   <div align="center"><img width={400} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/frigate-link-start.png" alt="Frigate Link app card in Stopped state with Start button" /></div>

   Una vez iniciada, la tarjeta muestra **Running**:

   <div align="center"><img width={400} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/frigate-link-running.png" alt="Frigate Link app card running after start" /></div>

4. Haz clic en **Application configuration** en la tarjeta de la aplicación para abrir la ventana de configuración.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/app-center-config.png" alt="Frigate Link application configuration window in App Center" /></div>

### 2.2 Referencia de configuración

La ventana de configuración se divide en tres grupos. Los parámetros marcados como **Live** se aplican automáticamente en cuanto guardas; los marcados como **Restart** requieren reiniciar la aplicación.

**(1) Conexión con el VMS Frigate**

| Parámetro | Descripción | Recomendación / Ejemplo | Aplicación |
| --- | --- | --- | --- |
| URL del servidor Frigate (`frigate_url`) | Dirección raíz del servicio Frigate (HTTP `:5000` o HTTPS `:8971`) | `http://<FRIGATE_HOST>:5000` o `https://<FRIGATE_HOST>:8971` | En tiempo real |
| Nombre de usuario / contraseña de Frigate | Solo se necesitan al conectarse a HTTPS autenticado en `:8971`; déjalos vacíos para la LAN en `:5000` | `admin` / `<password>` | En tiempo real |
| Verificar el certificado TLS de HTTPS (`verify_tls`) | Valida el certificado TLS; mantenlo desactivado si `:8971` utiliza un certificado autofirmado | `false` | En tiempo real |
| Tiempo de espera de solicitudes HTTP (s) | Tiempo de espera para las solicitudes a la API | `5.0` | En tiempo real |
| Límite de la cola de reintentos sin conexión (MiB) | Capacidad máxima de disco local de la cola de reintentos utilizada cuando Frigate está desconectado o reiniciándose | `32` | Al reiniciar |

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/frigate-vms-connection.png" alt="Frigate Link configuration: Frigate VMS Connection group" /></div>

**(2) Vinculación de cámaras y exportación forense**

| Parámetro | Descripción | Recomendación / Ejemplo | Aplicación |
| --- | --- | --- | --- |
| Nombre de la cámara principal en Frigate (`self_camera_name`) | El nombre del canal de esta reCamera Pro en el archivo `config.yml` de Frigate | `entrance_recam` | En vivo |
| Nombres de cámaras vinculadas (`linked_cameras`) | Otros nombres de canales de Frigate que se vincularán para la grabación y la exportación forense (separados por comas; puede dejarse vacío) | `corridor_ipc` | En vivo |
| Tiempo de captura previa (s) (`pre_capture_sec`) | Número de segundos de grabación que se incluirán antes de que comience el evento | `5` | En vivo |
| Exportar automáticamente el caso forense multicámara (`auto_export_case`) | Empaqueta automáticamente un caso forense multicámara después de que finalice el evento | `true` | En vivo |
| Retardo de escritura antes de exportar tras el evento (s) (`export_post_sec`) | Tiempo de espera después de que finalice el evento para que los segmentos de grabación se escriban en el disco antes de iniciar la exportación | `6.0` | En vivo |

**(3) Result Hub y reglas de activación**

| Parámetro | Descripción | Recomendación / Ejemplo | Aplicación |
| --- | --- | --- | --- |
| URL de WebSocket de Result Hub v2 | Dirección de suscripción local de Result Hub v2 (mantén el valor predeterminado) | `ws://127.0.0.1:8125` | Reinicio |
| Filtro de fuentes (aplicaciones en ejecución) (`source_filter`) | Casillas de selección múltiple nativas: muestran automáticamente las aplicaciones de IA que se están ejecutando (por ejemplo, AI Model Inference y Open Vocabulary Detection). Marca las fuentes a las que quieras suscribirte; si no marcas ninguna, se reciben todas las fuentes de forma predeterminada | Marca AI Model Inference y Open Vocabulary Detection | En vivo |
| Etiquetas de destino (`target_labels`) | Selector vinculado de clases de origen: muestra automáticamente una fila por cada aplicación marcada y obtiene las clases que admite actualmente el modelo de origen para una selección de segundo nivel (por ejemplo, `helmet`, `cup`, `person` para vocabulario abierto, o las 80 clases de COCO para el modelo integrado). También puedes marcar `All (*)` para aceptar todas las clases de esa aplicación | Por ejemplo, `person` para AI Model Inference; `helmet`, `cup` para Open Vocabulary Detection | En vivo |
| Puntuación mínima de confianza (`min_score`) | Umbral mínimo de confianza para activar una alerta | `0.45` ~ `0.55` | En vivo |
| Detecciones de confirmación / ventana deslizante (s) | Confirmación con filtrado de detecciones transitorias: el número especificado de fotogramas debe contener detecciones dentro de la ventana deslizante antes de que se active oficialmente la alerta | 3 fotogramas / `3.0` s | En vivo |
| Tiempo de espera sin detecciones antes de cerrar el evento (s) | Tiempo durante el cual el objetivo debe permanecer ausente antes de que el evento se cierre automáticamente | `8.0` ~ `10.0` s | En vivo |
| Duración máxima de un incidente (s) | Límite estricto para un evento cuando un objetivo inmóvil permanece durante mucho tiempo (evita eventos interminables) | `60` ~ `90` s | En vivo |

Haz clic en **Save** en la esquina inferior derecha para guardar la configuración.

### 2.3 Ejemplos de reglas de vinculación

**Aplicaciones basadas en clases de destino.** Marca una o varias clases de destino. Cuando un resultado de detección coincide con una clase seleccionada, se generan alertas e instantáneas según la regla.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/rule-target-class.png" alt="Target-class linkage rule: selecting object classes such as person or helmet" /></div>

**Aplicaciones basadas en tipos de evento.** Tomemos como ejemplo Motion Detection y Fall Detection: la propia aplicación determina el evento. Cuando Frigate Link recibe un evento seleccionado del dispositivo de borde, se activa directamente para ese evento.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/rule-event.png" alt="Event-type linkage rule: motion and fall edge events" /></div>

**Aplicaciones basadas en condiciones de atributos.** Tomemos como ejemplo el análisis facial de clientes: puedes combinar atributos como el rango de edad y el género, e introducir la etiqueta del evento que se enviará a Frigate. Cuando un resultado cumple todas las condiciones seleccionadas, se activan la alerta y la instantánea.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/rule-attribute.png" alt="Attribute-condition linkage rule: combining age and gender attributes with a custom Frigate event label" /></div>

Después, en Frigate puedes buscar los eventos y las instantáneas correspondientes mediante la etiqueta de evento personalizada.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/frigate-label-search.png" alt="Searching Frigate events by a custom label" /></div>

## Paso 3: Verificar y buscar por etiqueta

Después de la configuración, haz que una persona o un objetivo personalizado (por ejemplo, un casco o una taza) permanezca frente al objetivo de la reCamera Pro durante unos segundos y, a continuación, abre la interfaz web de Frigate para comprobar los resultados de la vinculación.

### 3.1 Review: filtrar grabaciones de alertas por etiqueta personalizada

Abre la página **Review** en el menú de navegación izquierdo de Frigate. La línea de tiempo marca las alertas en rojo; puedes ver las alertas del mismo período tanto en el canal principal `entrance_recam` como en el canal vinculado `corridor_ipc`.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/review-timeline.png" alt="Frigate Review timeline with red alert markers on primary and linked channels" /></div>

Haz clic en **Filter** en la esquina superior derecha para abrir el filtro de etiquetas.

- Después de que una etiqueta de vocabulario abierto configurada en la reCamera Pro (por ejemplo, `helmet`, `cup`, `fire`) active una alerta correctamente por primera vez, Frigate Link registra la etiqueta en caliente en segundo plano para que aparezca automáticamente en la lista de filtros.
- Selecciona `helmet` u otra etiqueta personalizada para filtrar las grabaciones de alertas correspondientes a esa etiqueta.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/review-filter.png" alt="Frigate Review label filter with custom open-vocabulary labels" /></div>

### 3.2 Explore: examinar instantáneas y sus grabaciones

Abre la página **Explore** en el menú de navegación izquierdo de Frigate para ver las instantáneas etiquetadas y los clips de grabación correspondientes.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/explore.png" alt="Frigate Explore page with labeled snapshots" /></div>

Filtra los eventos en la parte superior de la página por **Label** (por ejemplo, `helmet`, `person`) o **Sub Label**.

- Los eventos del canal principal muestran una etiqueta como `Helmet (open-vocabulary: Helmet)`, y la instantánea muestra superpuestos los cuadros de detección generados por la reCamera Pro.
- Los eventos de las cámaras vinculadas muestran una etiqueta como `Helmet (open-vocabulary: helmet (linked:entrance_recam))`. Abre el evento para ver la grabación y la instantánea del mismo período.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/explore-linked-events.png" alt="Explore page showing linked-camera events with sub labels" /></div>

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/linked-event-recording.png" alt="Linked camera event with recording and snapshot from the same period" /></div>

Despliega los detalles del evento para ver la aplicación de origen, la confianza máxima, la duración, el número de fotogramas con detecciones, los canales vinculados y más información.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/event-details.png" alt="Event details: source app, peak confidence, duration, hit frames and linked channels" /></div>

En los detalles del evento, selecciona **View in History** para ir al punto de la grabación donde se produjo la alerta y revisar las imágenes anteriores y posteriores.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/view-in-history.png" alt="View in History jumps to the alert position in the recording" /></div>

En la página **History**, arrastra la línea de tiempo para ver un contexto más completo de la grabación. En este ejemplo, las grabaciones de alertas y eventos de detección se conservan durante 30 días, mientras que las grabaciones continuas se conservan durante 3 días. Frigate elimina automáticamente las grabaciones caducadas; los períodos de conservación se pueden configurar en Frigate.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/history-timeline.png" alt="Frigate History timeline with alert and continuous recording retention" /></div>

### 3.3 Export: descargar grabaciones forenses multicámara

Después de que finalice el evento y transcurra el tiempo de espera para la escritura (6 segundos de forma predeterminada), abre la página **Export** en el menú de navegación izquierdo de Frigate.

La duración de cada grabación exportada depende conjuntamente de la duración del evento, el tiempo de captura previa y el retardo de escritura antes de exportar tras el evento.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/export.png" alt="Frigate Export page listing multi-camera forensic cases" /></div>

El caso generado automáticamente organiza las grabaciones MP4 de la vista principal de la reCamera Pro y de cada cámara vinculada dentro del mismo intervalo de tiempo, por ejemplo, `Edge helmet @ entrance_recam (20261203-120000Z)`.

Haz clic en el botón de descarga del caso para exportar este conjunto de grabaciones forenses de varias cámaras.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/case-download.png" alt="Downloading a multi-camera forensic Case" /></div>

### 3.4 Métricas del sistema: observar el uso de recursos del equipo anfitrión

Abre la página **System Metrics** de Frigate para inspeccionar la carga del equipo anfitrión.

- El valor de **Detection FPS es 0.0** en el equipo anfitrión, lo que confirma que la detección de objetos se realiza íntegramente en el dispositivo de borde.
- En el escenario de grabación multicanal 4K / 1080p de este ejemplo, el uso de CPU y memoria del equipo anfitrión de bajo consumo se mantiene bajo.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/system-metrics.png" alt="Frigate System Metrics showing Detection FPS 0.0 and low host CPU and memory usage" /></div>

## Preguntas frecuentes

### P1: Frigate tiene instantáneas, pero no hay alertas en Review ni grabaciones exportables. ¿Por qué?

Primero, asegúrate de que la grabación esté habilitada para la cámara en Frigate (`record.enabled: true`). En Frigate 0.18 y versiones posteriores, ReviewSegmentMaintainer requiere que la grabación esté habilitada en el canal para poder generar alertas y clips de vídeo. Si solo quieres conservar las grabaciones de eventos, mantén `record.enabled: true`, establece `record.continuous.days` y `record.motion.days` en `0`, y conserva la configuración de captura previa de 5 segundos para los eventos.

### P2: Después de añadir nuevas palabras de vocabulario abierto (por ejemplo, carretilla elevadora o fumar), ¿debo editar manualmente la configuración de Frigate?

No.

- Después de que una palabra nueva se active por primera vez, puedes consultar los eventos correspondientes en la página Explore o mediante `/api/events?label=<custom-word>`.
- Para que la nueva etiqueta aparezca en el filtro Review, la conexión de Frigate Link necesita permisos de configuración; por ejemplo, utiliza el puerto LAN `:5000` o una cuenta `admin` en `:8971`. `frigate-link` v0.3.10 registra las nuevas etiquetas en segundo plano y las almacena en caché. Con una cuenta restringida, el envío de alertas y la búsqueda en Explore siguen funcionando.

### P3: Frigate utiliza un certificado autofirmado en HTTPS :8971. ¿Cómo me conecto?

En el grupo **Frigate VMS Connection** de `frigate-link`:

1. Establece la URL del servidor Frigate en `https://<FRIGATE_HOST>:8971`.
2. Introduce el nombre de usuario y la contraseña de Frigate. El cliente llama a `/api/login` para obtener un JWT y lo renueva automáticamente cuando el token caduca o se recibe una respuesta 401.
3. Si Frigate utiliza su certificado autofirmado predeterminado, desactiva **Verify HTTPS TLS certificate**.

### P4: ¿Qué ocurre con las alertas y las tareas de exportación cuando Frigate se reinicia o la red se interrumpe brevemente?

Ante fallos transitorios, como respuestas 503 o tiempos de espera de conexión agotados, `frigate-link` guarda los eventos o las solicitudes de exportación pendientes en su directorio local de datos de la aplicación mediante la cola de reintentos sin conexión (RetrySpool). Una vez que Frigate se recupera, la aplicación vuelve a enviar esas solicitudes.

### P5: ¿Frigate Link ocupa la NPU de reCamera Pro o afecta a la tasa de fotogramas de inferencia?

`frigate-link` declara `needs_model: false` y `needs_frames: false` en su manifiesto. Es un puente ligero WebSocket/HTTP que procesa los resultados de detección y las solicitudes de vinculación en la CPU, con un impacto insignificante en la tasa de fotogramas de inferencia de IA en el dispositivo.

### P6: ¿Por qué la detección de caídas solo ofrece "fall"? ¿Una caída necesita confirmación en varios fotogramas?

La aplicación de detección de caídas utiliza los resultados `person` para localizar el cuerpo y analizar la postura; después, emite un evento `fall` en el dispositivo una vez confirmada la caída. Frigate Link ofrece la opción `fall` en "Events & other results" y se activa directamente cuando recibe el evento correspondiente del dispositivo. Los eventos `motion` de detección de movimiento siguen el mismo flujo.

### P7: ¿El análisis facial de clientes requiere completar todos los atributos?

Añade solo las condiciones que te interesen. Por ejemplo, puedes guardar por sí sola la condición "el rango de edad es igual a 20–29". Dentro de una regla, todas las condiciones seleccionadas deben cumplirse en el mismo resultado de detección. Si quieres que se active cualquiera de dos condiciones, crea dos reglas independientes y asígnales la misma etiqueta de evento de Frigate.

### P8: ¿Cuánto duran las grabaciones multicámara exportadas automáticamente?

La ventana de exportación abarca desde el tiempo de captura previa al inicio de la alerta hasta el búfer posterior a su cierre. Los valores predeterminados son 5 segundos de captura previa y 6 segundos después del final. Si un evento dura 20 segundos desde su activación hasta su cierre, cada cámara solicita la misma ventana de aproximadamente 31 segundos. La duración real depende de los segmentos de grabación almacenados por cada cámara.

### P9: ¿Cuáles son las reglas de retención para las grabaciones continuas, las grabaciones de eventos de Review y los archivos de Export?

Las grabaciones continuas y las grabaciones de eventos de Review se eliminan según la configuración de retención de grabaciones de Frigate. Las grabaciones de eventos incluyen el intervalo de la alerta o detección más el tiempo configurado de captura previa y posterior. Los archivos exportados se conservan hasta que los elimines en la página Export.

### P10: Después de reducir los días de retención de grabaciones, ¿por qué todavía puedo ver grabaciones antiguas?

Primero comprueba si la grabación coincide con un evento de Review: esos clips siguen protegidos por el período de retención de eventos. En Frigate 0.18.3-a19e23a, utilizado para esta prueba, también debes reiniciar Frigate después de cambiar los días de retención para que la tarea de limpieza en segundo plano aplique la nueva configuración. Las grabaciones continuas caducadas se eliminan en los ciclos de limpieza posteriores.

### Exportar registros y contactar con soporte

Si encuentras un problema que no puedes resolver, recopila los registros y los datos de la aplicación `frigate-link` de reCamera Pro y envíalos al soporte técnico de Seeed.

<!-- TODO: confirm frigate-link log path -->

```bash
# 1) Pack the frigate-link app data directory and logs on the device
#    (adjust the path if your firmware stores app data elsewhere)
ssh recamera@<device-ip> \
  "tar -czf /tmp/frigate-link-logs.tar.gz -C /userdata/frigate-link logs data"

# 2) Pull the archive back to your computer
scp recamera@<device-ip>:/tmp/frigate-link-logs.tar.gz .
```

Envía el archivo por correo electrónico junto con:

- Una descripción del problema: qué hiciste, qué ocurrió y qué esperabas;
- El modelo de hardware y la versión del firmware (firmware de reCamera Pro, versión de Frigate y versión de `frigate-link`).

Envía todo a **techsupport@seeed.io**.

## Recursos

- [Documentación oficial de Frigate NVR](https://docs.frigate.video/)
- [Wiki de Seeed Studio: documentación oficial de reCamera](https://wiki.seeedstudio.com/es/)
- [Conectar reCamera Pro a Frigate](https://wiki.seeedstudio.com/es/recamera_pro_frigate/)

Si encuentras problemas durante el uso o tienes nuevos escenarios de vinculación multicámara que compartir, te invitamos a participar en el foro de la comunidad de Seeed Studio o en la comunidad de desarrolladores de Discord.

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diferentes tipos de soporte y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para adaptarnos a diferentes preferencias y necesidades.

<div class="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" class="button_forum"></a>
  <a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
