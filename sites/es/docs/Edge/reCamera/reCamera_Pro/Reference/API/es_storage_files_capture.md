---
description: Referencia para la gestión de ranuras de almacenamiento de reCamera Pro, el acceso a archivos mediante el mecanismo de retransmisión y la API básica de archivos, y los puntos de conexión HTTP para la captura manual de fotos y vídeos.
title: Almacenamiento, archivos y captura
keywords:
  - IA en el borde
  - reCamera Pro
  - API
  - almacenamiento
  - captura
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_storage-files-capture
sku: 10003420
sidebar_position: 7
last_update:
  date: 12/25/2026
  author: Rick
createdAt: '2026-12-25'
updatedAt: '2026-12-25'
url: https://wiki.seeedstudio.com/es/recamera_pro_api_storage-files-capture/
---

# Almacenamiento, archivos y captura

Esta página abarca tres grupos relacionados de puntos de conexión:

- **API de almacenamiento** — seleccionan y configuran la ranura de almacenamiento (tarjeta SD / partición interna), consultan los estados de las ranuras y ejecutan operaciones de almacenamiento como formatear, liberar espacio, expulsar, eliminar archivos y retransmitir.
- **API de archivos** — enumeran y descargan archivos de grabación mediante el directorio temporal de retransmisión, o recuperan y eliminan archivos individuales mediante la API básica de archivos.
- **Captura HTTP** — captura manualmente clips de vídeo o fotos, independientemente del sistema de grabación basado en reglas.

Salvo que se indique lo contrario, los puntos de conexión utilizan la ruta base CGI `http://<DEVICE_IP>/cgi-bin/entry.cgi` y requieren la cookie de token (consulta [Autenticación](/es/recamera_pro_api_authentication/)).

## Resumen de puntos de conexión

| Método | Ruta | Propósito |
|---|---|---|
| GET | `/record/storage/config` | Consultar la configuración de la ranura de almacenamiento de destino |
| POST | `/record/storage/config` | Seleccionar y configurar la ranura de almacenamiento que se habilitará |
| GET | `/record/storage/status` | Consultar el estado de todas las ranuras de almacenamiento |
| POST | `/record/storage/control` | Ejecutar operaciones de almacenamiento (formatear, liberar espacio, expulsar, eliminar archivos, configurar, retransmitir) |
| GET | `/storage/relay/<relay_uuid>` | Enumerar archivos en un directorio de retransmisión (ruta directa, índice automático de Nginx) |
| GET | `/storage/relay/<relay_uuid>/<file_path>` | Descargar un archivo mediante retransmisión (ruta directa) |
| GET | `/api/v1/file?path=...` | Recuperar un archivo individual (ruta directa) |
| DELETE | `/api/v1/file?path=...` | Eliminar un archivo individual (ruta directa) |
| GET | `/record/capture/status` | Consultar el estado de la captura manual |
| POST | `/record/capture/start` | Iniciar una captura manual (MP4 / JPG / RAW) |
| POST | `/record/capture/stop` | Detener la captura de vídeo activa |

## Configuración del almacenamiento

### Consultar la configuración

```text
GET /record/storage/config
```

Respuesta:

```json
{
  "dSelectSlotToEnable": {
    "sByDevPath": "/dev/sda1",
    "sByUUID": "550e8400-e29b-41d4-a716-446655440000"
  }
}
```

### Establecer la configuración

```text
POST /record/storage/config
Content-Type: application/json
```

Cuerpo de la solicitud (misma estructura que la respuesta GET). Establece `dSelectSlotToEnable` en `null` para deshabilitar la ranura habilitada actualmente.

| Campo | Descripción |
|---|---|
| `sByDevPath` | Filtro de ruta del dispositivo para la ranura que se habilitará; una cadena vacía omite este filtro |
| `sByUUID` | Filtro UUID para la ranura que se habilitará; una cadena vacía omite este filtro |

:::note
- `sByDevPath` y `sByUUID` no deben estar vacíos al mismo tiempo. Para las particiones internas (`bInternal=true` en el estado del almacenamiento), es preferible filtrar por ruta del dispositivo, ya que el UUID puede cambiar después de una actualización de la partición del sistema. Para el almacenamiento extraíble, es preferible filtrar por UUID.
- Puedes configurar una ranura que no esté presente actualmente; cuando se inserta un dispositivo coincidente, el sistema lo inicializa automáticamente.
- Esta es una operación de **configuración asíncrona**: el éxito solo significa que la configuración se validó y guardó. El campo `bEnabled` del estado del almacenamiento determina si la ranura está realmente habilitada. Consulta periódicamente `/record/storage/status` para seguir el cambio (normalmente se completa en 30 segundos). Si el cambio falla, no se revierte automáticamente.
- Habilitar una ranura no formatea el dispositivo. Si la ranura no está formateada o utiliza un sistema de archivos no compatible, ejecuta primero la operación de formateo (con la confirmación del usuario).
:::

## Estado del almacenamiento

```text
GET /record/storage/status
```

Respuesta (abreviada; una entrada por ranura en `lSlots`):

```json
{
  "lSlots": [
    {
      "sDevPath": "/dev/sda1",
      "sMountPath": "/mnt/sda1",
      "bRemovable": true,
      "bInternal": false,
      "sLabel": "MyDrive",
      "sUUID": "550e8400-e29b-41d4-a716-446655440000",
      "sType": "ext4",
      "bSelected": true,
      "bEnabled": true,
      "bDirty": false,
      "bSyncing": false,
      "bWriting": false,
      "bRotating": false,
      "eState": 8,
      "sState": "READY",
      "iStatsSizeBytes": 1000000000,
      "iStatsFreeBytes": 500000000,
      "iQuotaMinimumRecommendBytes": 200000000,
      "iQuotaPreservedBytes": 0,
      "iQuotaUsedBytes": 10000000,
      "iQuotaLimitBytes": 100000000,
      "bQuotaRotate": true
    }
  ],
  "sDataDirPath": "DCIM/100RECAM"
}
```

| Campo | Descripción |
|---|---|
| `sDevPath` | Ruta del dispositivo de la partición o volumen (utilizada como `sSlotDevPath` en las operaciones de control) |
| `sMountPath` | Ruta de montaje; nunca está vacía, pero el punto de montaje puede no existir mientras `eState < MOUNTED` |
| `bRemovable` | Indica si el medio puede separarse del lector o unidad |
| `bInternal` | Indica si se trata de una partición interna |
| `sLabel` / `sUUID` / `sType` | Etiqueta del volumen, UUID y tipo de sistema de archivos (`null` si no está disponible o no está formateado) |
| `bSelected` | La ranura está seleccionada para habilitarse (si `bSelected=true` pero `bEnabled=false`, la habilitación está en curso) |
| `bEnabled` | La ranura está habilitada |
| `bDirty` | Indicador de sistema de archivos marcado como sucio (`null` = no comprobado); se recomienda repararlo o formatearlo en un ordenador |
| `bSyncing` | Sincronización del índice en curso (por ejemplo, después de eliminar archivos por otros medios) |
| `bWriting` | Tareas de escritura activas (grabación de vídeo, escritura de imágenes) |
| `bRotating` | Recuperación de espacio (rotación) en curso |
| `eState` / `sState` | Enumeración / cadena del estado de la ranura; consulta la tabla siguiente |
| `iStatsSizeBytes` / `iStatsFreeBytes` | Bytes totales / libres de la partición (imprecisos mientras `eState < MOUNTED`) |
| `iQuotaMinimumRecommendBytes` | Cuota mínima recomendada; los valores inferiores pueden reducir la funcionalidad |
| `iQuotaPreservedBytes` | Espacio reservado para el sistema; es posible que la cuota que supere `size - preserved` no pueda utilizarse por completo |
| `iQuotaUsedBytes` | Bytes utilizados dentro de la cuota (`null` mientras `eState < CONFIGURED`) |
| `iQuotaLimitBytes` | Límite de cuota configurado en bytes; `0` = ilimitado |
| `bQuotaRotate` | Indica si está habilitada la sobrescritura circular (eliminar los archivos más antiguos cuando se llena) |
| `sDataDirPath` | Directorio de datos de grabación relativo a la ruta de montaje (por ejemplo, `/mnt/sda1/DCIM/100RECAM`); advierte a los usuarios de que este directorio puede sobrescribirse o eliminarse al habilitar una ranura |

Estados de la ranura (`eState` / `sState`):

| Valor | Estado | Significado |
|---:|---|---|
| `-1` | `ERROR` | Error |
| `1` | `NOT_FORMATTED_OR_FORMAT_UNSUPPORTED` | Sin formatear o con un sistema de archivos no compatible |
| `2` | `FORMATTING` | Formateo en curso |
| `3` | `NOT_MOUNTED` | Formateado pero no montado |
| `4` | `FILESYSTEM_CHECKING` | Comprobación del sistema de archivos en curso |
| `5` | `MOUNTED` | Montado |
| `6` | `CONFIGURED` | Configurado (los ajustes de cuota surten efecto a partir de este estado) |
| `7` | `INDEXING` | Indexación de archivos |
| `8` | `READY` | Listo para usar |
| `9` | `SATURATED` | Cuota o espacio físico agotados; no se pueden realizar nuevas escrituras |

:::note
- El estado del almacenamiento es dinámico; consúltalo periódicamente.
- Solo se puede habilitar una ranura a la vez; al habilitar una nueva ranura, la anterior se deshabilita automáticamente.
- El límite de cuota y los ajustes de rotación se guardan por ranura y solo surten efecto en `CONFIGURED` o en un estado superior.
- Evita modificar archivos directamente en el directorio de datos de grabación de una ranura habilitada (especialmente de forma masiva); utiliza en su lugar la API de control de almacenamiento para eliminarlos.
- En el firmware actual, las tarjetas SD exFAT se notifican como no formateadas o no compatibles debido a una limitación del núcleo; al formatearlas se convierten a FAT32 (vFAT).
:::

## Control del almacenamiento

```text
POST /record/storage/control
Content-Type: application/json
```

Cuerpo de la solicitud:

```json
{
  "sTask": "SYNC",
  "sAction": "FREE_UP",
  "sSlotDevPath": "/dev/sda1",
  "dSlotConfig": {
    "iQuotaLimitBytes": 1073741824,
    "bQuotaRotate": true
  },
  "lFilesOrDirectoriesToRemove": [
    "DCIM/20251016/event.mp4"
  ]
}
```

| Campo | Descripción |
|---|---|
| `sTask` | Modo de tarea opcional: `SYNC` (predeterminado), `ASYNC_SUBMIT`, `ASYNC_STATUS`, `ASYNC_CANCEL` |
| `sAction` | Operación: `FORMAT`, `FREE_UP`, `EJECT`, `REMOVE_FILES_OR_DIRECTORIES`, `CONFIG`, `RELAY`, `RELAY_STATUS`, `UNRELAY` |
| `sSlotDevPath` | Ruta del dispositivo de la ranura de destino (obligatoria para cada acción) |
| `sTaskUID` | Filtro opcional para `ASYNC_STATUS` / `ASYNC_CANCEL` |
| `dSlotConfig` | Obligatorio solo para `CONFIG` síncrono: límite de cuota en bytes (`-1` = ilimitado) y activación de la rotación |
| `lFilesOrDirectoriesToRemove` | Obligatorio solo para `REMOVE_FILES_OR_DIRECTORIES` con `SYNC` / `ASYNC_SUBMIT`: rutas relativas de los archivos o directorios que se eliminarán |

Reglas del modo de tarea:

- Los modos `ASYNC_*` solo son compatibles con `FORMAT`, `FREE_UP`, `EJECT` y `REMOVE_FILES_OR_DIRECTORIES`.
- `CONFIG`, `RELAY`, `RELAY_STATUS` y `UNRELAY` solo son síncronos.
- `RELAY` requiere que el estado de la ranura sea `CONFIGURED` o superior.
- Solo se ejecuta una tarea asíncrona a nivel global; la cola admite hasta 6 tareas pendientes y se conservan 3 tareas finalizadas por cada `{sAction, sSlotDevPath}`.
- `FORMAT` y `EJECT` solo se pueden cancelar mientras están en cola; `FREE_UP` y `REMOVE_FILES_OR_DIRECTORIES` también se pueden cancelar durante su ejecución. Una cancelación aceptada informa primero de `CANCEL_REQUESTED`; el estado final `CANCELED` aparece en una consulta posterior de `ASYNC_STATUS`.

### Respuesta síncrona (RELAY / RELAY_STATUS)

```json
{
  "dRelayStatus": {
    "iRelayTimeoutRemain": 25,
    "iRelayTimeout": 300,
    "sRelayDirectory": "550e8400-e29b-41d4-a716-446655440000"
  }
}
```

| Campo | Descripción |
|---|---|
| `iRelayTimeoutRemain` | Segundos restantes antes de que caduque la retransmisión |
| `iRelayTimeout` | Tiempo total de espera de la retransmisión en segundos (300 por defecto) |
| `sRelayDirectory` | Nombre del directorio de retransmisión (el `<relay_uuid>` utilizado en las URL de los archivos) |

### Respuesta al envío asíncrono

```json
{
  "sUID": "0-12345678901234567890",
  "iCreatedTimestamp": 1776353445000,
  "iUpdatedTimestamp": 1776353445000,
  "sAction": "FREE_UP",
  "sDevPath": "/dev/sda1",
  "sStatus": "QUEUED",
  "bDone": false,
  "bCancelable": true,
  "iProgressPercent": 0,
  "dResult": {}
}
```

Valores de `sStatus`: `QUEUED`, `RUNNING`, `SUCCEEDED`, `FAILED`, `CANCEL_REQUESTED`, `CANCELED`. `bDone=true` para los estados finales (`SUCCEEDED`, `FAILED`, `CANCELED`).

### Respuesta de estado asíncrono

`ASYNC_STATUS` devuelve `lTasks`, una matriz de objetos de tarea con los mismos campos anteriores, además de:

| Campo | Descripción |
|---|---|
| `dResult` | Detalles específicos de la acción, por ejemplo, para operaciones con archivos: `sFileOpsType` (`FREE_UP`/`REMOVE`), `iRequestedCount`, `iProcessedCount`, `iSuccessCount`, `iFailedCount`, `iCode`, `sMessage` |
| `iQueuePosition` | `0` = en ejecución, `1..N` = en cola, `null` = finalizada |

Si ninguna tarea coincide, se omite `lTasks` y la respuesta puede ser simplemente `{ "code": 0 }`. De forma similar, `ASYNC_CANCEL` devuelve `lCancelledTasks`.

## Acceso a archivos mediante retransmisión

El mecanismo de retransmisión expone a través de Nginx un directorio temporal (enlace simbólico) de una ranura de almacenamiento habilitada. Estas rutas **no** pasan por CGI y las respuestas siguen las convenciones de Nginx (comprueba los códigos de estado HTTP, no `code`/`message`).

1. Solicita `RELAY` mediante el control de almacenamiento; el UUID se devuelve en `dRelayStatus.sRelayDirectory` (también visible en `RelayStatus` del estado de almacenamiento).
2. Accede a los archivos en `/storage/relay/<relay_uuid>`.
3. La retransmisión caduca tras un periodo de inactividad (300 segundos de forma predeterminada; el tiempo restante y total se indica en `dRelayStatus`). Solicitar `RELAY` de nuevo reinicia el tiempo de espera; `UNRELAY` la cierra explícitamente.

### Listar archivos

```text
GET /storage/relay/<relay_uuid>
GET /storage/relay/<relay_uuid>/<subdirectory>
```

Respuesta (JSON del índice automático de Nginx):

```json
[
  {
    "name": "2025-10-16",
    "type": "directory",
    "mtime": "Tue, 02 Dec 2025 03:31:20 GMT"
  },
  {
    "name": "2025-10-16 11-23-21 12345.mp4",
    "type": "file",
    "mtime": "Tue, 02 Dec 2025 03:31:20 GMT"
  }
]
```

`type` puede ser `directory`, `file` u `other` (consulta la documentación del módulo de índice automático de Nginx).

### Descargar un archivo

```text
GET /storage/relay/<relay_uuid>/<file_path>
```

La respuesta es el flujo binario del archivo con `Content-Type: video/mp4` (o `image/jpeg` para imágenes). El estado es `200`, o `206` para solicitudes de rango. Puedes enviar `Range: bytes=0-1023` para obtener solo el comienzo de un vídeo (útil para miniaturas); consulta la documentación de `ngx_http_mp4_module` para obtener más detalles.

:::tip Miniaturas de vídeo
Las miniaturas generadas previamente siguen la correspondencia `/path/to/video.mp4` → `/path/to/.thumb/video.mp4.thumb.jpg`. Solicitar primero la miniatura reduce considerablemente el tiempo de carga. Es posible que no exista una miniatura, por lo que siempre debes implementar una alternativa que utilice el propio vídeo.
:::

## API básica de archivos

Puntos de acceso de ruta directa para obtener o eliminar un único archivo. La autenticación utiliza la cookie del token JWT. Los errores devuelven un cuerpo vacío con detalles en la cabecera de respuesta `X-Error`.

### Obtener un archivo

```text
GET /api/v1/file?path=/mnt/sdcard/test.mp4
Cookie: token=<JWT_TOKEN>
```

| Parámetro | Tipo | Descripción |
|---|---|---|
| `path` | cadena | Obligatorio. Ruta absoluta que comienza por `/mnt` (restricción de seguridad) |

Cabecera opcional: `Range: bytes=start-end` para contenido parcial.

Cabeceras de respuesta habituales:

- `Content-Type` deducido de la extensión: `.jpg/.jpeg` → `image/jpeg`, `.png` → `image/png`, `.gif` → `image/gif`, `.mp4` → `video/mp4`, `.json` → `application/json`, `.txt` → `text/plain`, otras → `application/octet-stream`
- `Accept-Ranges: bytes`, `Content-Length` y `Content-Range` (en respuestas `206`)

### Eliminar un archivo

```text
DELETE /api/v1/file?path=/mnt/sdcard/test.mp4
Cookie: token=<JWT_TOKEN>
```

Devuelve HTTP `204` o `200` si la operación se realiza correctamente. `path` tiene la misma restricción de `/mnt`.

:::caution
Para los archivos dentro del directorio de datos de grabación de una ranura de almacenamiento habilitada, utiliza preferentemente `REMOVE_FILES_OR_DIRECTORIES` mediante la API de control de almacenamiento para mantener la coherencia del índice de almacenamiento.
:::

## Captura HTTP

Los puntos de acceso de captura manual pasan por CGI y están implementados en el IPC. Permiten capturar fotos y vídeos independientemente del sistema de grabación basado en reglas. Todas las operaciones de captura son **asíncronas**: una respuesta satisfactoria solo significa que se creó el evento de captura (o que se aceptó la solicitud de detención); consulta el progreso mediante el punto de acceso de estado.

### Consultar el estado de captura

```text
GET /record/capture/status
```

Respuesta:

```json
{
  "dLastCapture": {
    "sID": "194e8b2c0000194e8b2c0001",
    "sOutputDirectory": "/mnt/sdcard/DCIM/20260114",
    "sFormat": "MP4",
    "iVideoLengthSeconds": 60,
    "sStatus": "WRITING",
    "iTimestamp": 1736870400000,
    "sFileName": "Capture 20260114 143000 123456.mp4"
  },
  "bReadyToStartNew": true,
  "bStopRequested": false
}
```

| Campo | Descripción |
|---|---|
| `dLastCapture` | Captura activa si hay una en curso; de lo contrario, la última captura completada; `null` si no hay ninguna |
| `dLastCapture.sID` | ID único del evento de captura |
| `dLastCapture.sOutputDirectory` | Ruta del directorio de salida |
| `dLastCapture.sFormat` | Formato de captura: `MP4`, `JPG` o `RAW` |
| `dLastCapture.iVideoLengthSeconds` | Presente solo para capturas de vídeo con una duración limitada |
| `dLastCapture.sStatus` | Estado del evento de escritura: `PENDING`, `WRITING`, `COMPLETED`, `FAILED`, `INTERRUPTED`, `CANCELED`, `UNKNOWN` |
| `dLastCapture.iTimestamp` | Marca de tiempo Unix en milisegundos |
| `dLastCapture.sFileName` | Nombre del archivo generado |
| `bReadyToStartNew` | Indica si se puede iniciar una nueva captura (`false` mientras hay una captura activa) |
| `bStopRequested` | Indica si hay una solicitud de detención pendiente |

### Iniciar una captura

```text
POST /record/capture/start
Content-Type: application/json
```

Cuerpo de la solicitud:

```json
{
  "sOutput": "/mnt/sdcard/DCIM/20260114",
  "sFormat": "MP4",
  "iVideoLengthSeconds": 60
}
```

| Campo | Descripción |
|---|---|
| `sOutput` | Obligatorio: ruta absoluta no vacía dentro de `/mnt`. Un directorio o una ruta completa de archivo |
| `sFormat` | `MP4` (vídeo), `JPG` (imagen) o `RAW` (imagen) |
| `iVideoLengthSeconds` | Duración opcional del vídeo en segundos; omítela para una grabación continua (detención manual) |

Respuesta:

```json
{
  "dCapture": {
    "sID": "194e8b2c0000194e8b2c0001",
    "sOutputDirectory": "/mnt/sdcard/DCIM/20260114",
    "sFormat": "MP4",
    "iVideoLengthSeconds": 60,
    "sStatus": "PENDING",
    "iTimestamp": 1736870400000,
    "sFileName": "Capture 20260114 143000 123456.mp4"
  }
}
```

Reglas de la ruta de salida:

- Si `sOutput` es un directorio, el archivo recibe automáticamente el nombre `Capture YYYY-MM-DD HH.MM.SS XXXX.XXX`. Se crean los directorios que falten y se sobrescriben los archivos existentes.
- Si `sOutput` termina con una extensión que coincide con el formato de captura (por ejemplo, `.mp4` para `MP4`), se trata como una ruta de archivo; los directorios principales se crean si es necesario y se sobrescribe cualquier archivo existente. De lo contrario, la ruta se trata como un directorio.
- Se desaconseja encarecidamente almacenar capturas dentro del directorio de datos de grabación basada en reglas.
- Si se establece `iVideoLengthSeconds`, la grabación se detiene automáticamente al alcanzar esa duración (la espera del siguiente fotograma I cuenta para la duración). Las duraciones muy cortas pueden producir vídeos en blanco.

### Detener una captura

```text
POST /record/capture/stop
```

- Solo es válido para capturas de vídeo (`MP4`); también permite finalizar antes de tiempo una captura de duración limitada.
- Solo se realiza correctamente cuando hay una captura activa y no hay ninguna solicitud de detención pendiente.
- Asíncrono: consulta periódicamente `/record/capture/status` hasta que la captura indique un estado final.

## Preguntas y respuestas

### ¿Por qué la URL de retransmisión devuelve 404 o deja de funcionar?

El directorio de retransmisión es temporal y caduca tras un periodo de inactividad (300 segundos de forma predeterminada). Solicita `RELAY` de nuevo mediante `/record/storage/control` para renovarlo y comprueba `iRelayTimeoutRemain` en `dRelayStatus`. Verifica también que el estado de la ranura sea `CONFIGURED` o superior.

### El inicio de la captura se realizó correctamente, pero no aparece ningún archivo. ¿Qué debo comprobar?

La captura es asíncrona. Consulta periódicamente `GET /record/capture/status` y revisa `dLastCapture.sStatus` (`PENDING` → `WRITING` → `COMPLETED`). Verifica que `sOutput` sea una ruta absoluta dentro de `/mnt` y que la ranura de almacenamiento esté en estado `READY` y tenga cuota disponible. Los valores muy bajos de `iVideoLengthSeconds` pueden producir vídeos en blanco.

### ¿Por qué /api/v1/file devuelve un cuerpo de error vacío?

La API básica de archivos es gestionada por Nginx: los errores tienen un cuerpo vacío con detalles en la cabecera de respuesta `X-Error`. Comprueba el código de estado HTTP y esa cabecera. `path` debe ser una ruta absoluta que comience por `/mnt`.

### Cómo exportar registros para soporte

Si las operaciones de almacenamiento o captura siguen fallando, recopila los registros del dispositivo y envíalos al soporte técnico:

1. Asegúrate de que SSH esté habilitado en el dispositivo (en la configuración de conexión de la interfaz web o mediante `POST /system/ssh` con `{"bRunning": true}`) y, a continuación, empaqueta los registros en el dispositivo:

```bash
ssh root@<DEVICE_IP> "tar -czf /tmp/recamera-pro-logs.tar.gz /var/log"
```

2. Descarga el archivo comprimido en tu ordenador:

```bash
scp root@<DEVICE_IP>:/tmp/recamera-pro-logs.tar.gz .
```

3. Anota la versión del firmware y el modelo del dispositivo:

```bash
curl -s -H "Cookie: token=<JWT_TOKEN>" http://<DEVICE_IP>/cgi-bin/entry.cgi/system/device-info
```

Envía el archivo comprimido de registros, una descripción del problema (qué hiciste / qué ocurrió / qué esperabas), el modelo de hardware y la versión del firmware a **techsupport@seeed.io**. Consulta [Recopilar registros para soporte](/es/recamera_pro_collect_logs/) para conocer otras formas de recopilar registros.

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diversas formas de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos múltiples canales de comunicación para satisfacer diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
