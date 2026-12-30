---
description: Presenta las API básicas del equipo y los sistemas.
title: Dispositivo y sistema
keywords:
  - IA en el borde
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_device-and-system
sku: 10003420
sidebar_position: 5
last_update:
  date: 12/28/2026
  author: Sizhao zhou
createdAt: '2026-07-15'
updatedAt: '2026-09-21'
url: https://wiki.seeedstudio.com/es/recamera_pro_api_device-and-system/
---

# Dispositivo y sistema

## Resumen de los puntos de conexión

| Método | Ruta | Propósito |
|---|---|---|
| GET | `/system/device-info` | Obtener el número de serie del dispositivo, la versión del firmware y los modelos del sensor y de la placa base |
| GET | `/system/resource-info` | Obtener el uso de CPU, NPU, memoria y almacenamiento |
| GET | `/system/time` | Obtener la hora del sistema, la zona horaria y la configuración de NTP |
| PUT | `/system/time` | Establecer la hora del sistema |
| GET | `/system/battery` | Obtener el estado de la batería |
| GET | `/system/check` | Comprobar si es el primer inicio de sesión |
| GET | `/system/ssh` | Consultar el estado de ejecución de SSH |
| POST | `/system/ssh` | Iniciar o detener SSH |
| GET | `/system/secure` | Consultar el estado de HTTPS |
| POST | `/system/secure` | Activar o desactivar HTTPS |
| GET | `/system/adb` | Consultar el estado de ADB |
| POST | `/system/adb` | Activar o desactivar ADB |
| POST | `/system/firmware-upgrade` | Iniciar una actualización de firmware (carga local o descarga de red) |
| GET | `/system/firmware-download-progress` | Consultar el progreso de la descarga de firmware por red |
| POST | `/system/firmware-download-cancel` | Cancelar una descarga de firmware en curso |
| GET | `/system/update-status` | Consultar si la actualización de firmware se realizó correctamente |
| POST | `/system/recovery` | Reiniciar en modo de recuperación (solo para actualizaciones OTA) |
| GET | `/api/v1/device/serial-port` | Obtener la configuración del puerto serie (ruta directa, sin CGI) |
| POST | `/api/v1/device/serial-port` | Establecer la configuración del puerto serie (ruta directa, sin CGI) |
| GET | `/config/export` | Exportar la configuración del dispositivo |
| POST | `/config/upload` | Importar la configuración del dispositivo |
| POST | `/system/reboot` | Reiniciar el dispositivo |
| POST | `/system/factory-reset` | Restaurar la configuración de fábrica |

## Obtener información del dispositivo

```text
GET /system/device-info
```

Respuesta:

```json
{
  "sSerialNumber": "RC1126B-20240101-001",
  "sFirmwareVersion": "V1.0.10",
  "sSensorModel": "SC850SL",
  "sBasePlateModel": "Base Board-V1.0,Expand Board-V1.0"
}
```

| Campo | Descripción |
|---|---|
| `sSerialNumber` | Número de serie del dispositivo |
| `sFirmwareVersion` | Versión del firmware |
| `sSensorModel` | Modelo de la placa del sensor |
| `sBasePlateModel` | Modelo de la placa base |

## Obtener el estado de los recursos del sistema

```text
GET /system/resource-info
```

Respuesta:

```json
{
  "iCpuUsage": 12,
  "iNpuUsage": 69,
  "sMem": {
    "iMemTotal": 1.94,
    "iMemUsage": 33,
    "iMemUsed": 0.65
  },
  "sStorage": {
    "iStorageTotal": 11.29,
    "iStorageUsage": 37,
    "iStorageUsed": 4.22
  }
}
```

| Campo | Descripción |
|---|---|
| `iCpuUsage` | Porcentaje de uso de la CPU |
| `iNpuUsage` | Porcentaje de uso de la NPU |
| `sMem.iMemTotal` | Memoria total |
| `sMem.iMemUsed` | Memoria utilizada |
| `sMem.iMemUsage` | Porcentaje de uso de la memoria |
| `sStorage.iStorageTotal` | Almacenamiento total |
| `sStorage.iStorageUsed` | Almacenamiento utilizado |
| `sStorage.iStorageUsage` | Porcentaje de uso del almacenamiento |

## Hora del sistema

### Obtener la hora del sistema

```text
GET /system/time
```

Respuesta:

```json
{
  "sMethod": "ntp",
  "dNtpConfig": {
    "sAddress": "pool.ntp.org",
    "sPort": "123",
    "status": 0
  },
  "iTimestamp": 1784083074,
  "sTimezone": "Asia/Shanghai",
  "sTz": "UTC+8"
}
```

| Campo | Descripción |
|---|---|
| `sMethod` | Fuente de hora, `ntp` o `manual` |
| `dNtpConfig.sAddress` | Dirección del servidor NTP |
| `dNtpConfig.sPort` | Puerto NTP |
| `dNtpConfig.status` | Estado de NTP, `0` indica que se realizó correctamente |
| `iTimestamp` | Marca de tiempo Unix en segundos |
| `sTimezone` | Ciudad de la zona horaria |
| `sTz` | Zona horaria, por ejemplo, `UTC+8` |

### Establecer la hora del sistema

```text
PUT /system/time
```

Cuerpo de la solicitud en modo NTP:

```json
{
  "sMethod": "ntp",
  "dNtpConfig": {
    "sAddress": "pool.ntp.org",
    "sPort": "123"
  },
  "sTimezone": "Asia/Shanghai",
  "sTz": "UTC+8"
}
```

Cuerpo de la solicitud en modo manual:

```json
{
  "sMethod": "manual",
  "iTimestamp": 1784083074,
  "sTimezone": "Asia/Shanghai",
  "sTz": "UTC+8"
}
```

Respuesta:

```json
{
  "iTimestamp": 1784083074,
  "sTimezone": "Asia/Shanghai",
  "sTz": "UTC+8"
}
```

## Estado de la batería

```text
GET /system/battery
```

Respuesta:

```json
{
  "isAttached": true,
  "displaySteps": 0,
  "totalSteps": 5,
  "isCharging": false
}
```

| Campo | Descripción |
|---|---|
| `isAttached` | Indica si hay una batería conectada |
| `displaySteps` | Pasos actuales del nivel de batería |
| `totalSteps` | Pasos totales del nivel de batería |
| `isCharging` | Indica si la batería se está cargando |

## Comprobar el primer inicio de sesión

```text
GET /system/check
```

Respuesta:

```json
{
  "bFirst": false
}
```

`bFirst=true` indica que el dispositivo está en el proceso de primer inicio de sesión y que se debe cambiar la contraseña predeterminada.

## SSH

### Consultar el estado de SSH

```text
GET /system/ssh
```

Respuesta:

```json
{
  "bRunning": true
}
```

### Iniciar o detener SSH

```text
POST /system/ssh
```

Cuerpo de la solicitud:

```json
{
  "bRunning": true
}
```

| Campo | Descripción |
|---|---|
| `bRunning` | `true` para iniciar SSH, `false` para detenerlo |

## HTTPS

### Consultar el estado de HTTPS

```text
GET /system/secure
```

Respuesta:

```json
{
  "sEnable": true
}
```

### Activar o desactivar HTTPS

```text
POST /system/secure
```

Cuerpo de la solicitud:

```json
{
  "sEnable": true
}
```

Respuesta:

```json
{
  "code": 0,
  "message": "Settings applied successfully"
}
```

Después de activar HTTPS, utiliza `https://<DEVICE_IP>` para los accesos posteriores.

## ADB

### Consultar el estado de ADB

```text
GET /system/adb
```

Respuesta:

```json
{
  "bEnable": true
}
```

### Activar o desactivar ADB

```text
POST /system/adb
```

Cuerpo de la solicitud:

```json
{
  "bEnable": true
}
```

Respuesta:

```json
{
  "code": 0,
  "message": "Settings applied successfully"
}
```

## Configuración del puerto serie

Los puntos de conexión del puerto serie **no** pasan por la ruta base de CGI. Se accede a ellos directamente y siguen requiriendo el token JWT en la cabecera Cookie.

### Obtener la configuración del puerto serie

```text
GET /api/v1/device/serial-port
Cookie: token=<JWT_TOKEN>
```

Respuesta:

```json
{
  "iBaudrate": 115200,
  "sParity": "N",
  "iStopbits": 1,
  "iBytesize": 8
}
```

| Campo | Descripción |
|---|---|
| `iBaudrate` | Velocidad en baudios. Opciones: `9600`, `19200`, `38400`, `57600`, `115200`, `230400`, `460800`, `500000`, `576000`, `921600` |
| `sParity` | Paridad, por ejemplo, `N` (ninguna) |
| `iStopbits` | Bits de parada |
| `iBytesize` | Bits de datos |

### Establecer la configuración del puerto serie

```text
POST /api/v1/device/serial-port
Cookie: token=<JWT_TOKEN>
Content-Type: application/json
```

Cuerpo de la solicitud:

```json
{
  "iBaudrate": 115200,
  "sParity": "N",
  "iStopbits": 1,
  "iBytesize": 8
}
```

:::note
Para la configuración (POST), las velocidades en baudios admitidas son `115200`, `500000`, `1000000` y `1500000`.
:::

## Gestión del firmware

### Actualización de firmware por red

Paso 1 — solicitar una comprobación o descarga de firmware por red:

```text
POST /system/firmware-upgrade?upload-type=network
Content-Type: application/json
```

Cuerpo de la solicitud:

```json
{
  "sReleaseURL": "http://github.com"
}
```

Respuesta:

```json
{
  "code": 0,
  "iUpdateAvailable": true,
  "sCurrentVersion": "V1.0.0",
  "sLatestVersion": "V1.1.0",
  "sConfirmToken": "xxxxxxxxxx",
  "sUpdating": true
}
```

| Campo | Descripción |
|---|---|
| `iUpdateAvailable` | Indica si hay una actualización disponible |
| `sCurrentVersion` | Versión actual del firmware |
| `sLatestVersion` | Versión más reciente del firmware |
| `sConfirmToken` | Token de confirmación de corta duración para el siguiente paso |
| `sUpdating` | Indica si hay una actualización en curso |

Paso 2 — confirmar la actualización remota con el token:

```text
POST /system/firmware-upgrade?upload-type=network
Content-Type: application/json
```

Cuerpo de la solicitud:

```json
{
  "sConfirmToken": "xxxxxxxxxx"
}
```

Respuesta:

```json
{
  "code": 0,
  "message": "success"
}
```

Si ya hay una descarga en curso, el dispositivo devuelve el código de error `10003`.

### Progreso de la descarga

```text
GET /system/firmware-download-progress
```

Respuesta:

```json
{
  "iCurrent": 589431.0,
  "iPercent": 1,
  "sStatus": "downloading",
  "iTotal": 49219701.0
}
```

| Campo | Descripción |
|---|---|
| `iCurrent` | Bytes descargados hasta el momento |
| `iPercent` | Porcentaje de progreso de la descarga |
| `sStatus` | `downloading` o `idle` |
| `iTotal` | Total de bytes que se van a descargar |

### Cancelar la descarga

```text
POST /system/firmware-download-cancel
```

Respuesta:

```json
{
  "code": 0,
  "message": "Download cancelled"
}
```

### Resultado de la actualización

```text
GET /system/update-status
```

Respuesta:

```json
{
  "sStatus": "success",
  "sCurrentVersion": "V1.0.5"
}
```

| Campo | Descripción |
|---|---|
| `sStatus` | Indica si la actualización se realizó correctamente |
| `sCurrentVersion` | Versión actual del firmware después de la actualización |

### Carga local de firmware (reanudable)

Las cargas locales utilizan `upload-type=resumable` y un proceso de tres pasos por fragmentos.

Paso 1 — crear una sesión de carga:

```text
POST /system/firmware-upgrade?upload-type=resumable
Content-Type: text/plain
Content-Length: 0
```

La respuesta incluye una cabecera `File-Id`, por ejemplo, `File-Id: 123`.

Paso 2 — cargar el contenido del firmware en fragmentos (repetir con rangos sucesivos hasta enviar el archivo completo):

```text
POST /system/firmware-upgrade?id=123
Content-Type: text/plain
Content-Range: bytes 0-524288

<firmware binary chunk>
```

Paso 3 — finalizar la carga, proporcionando el ID del archivo y la suma de comprobación MD5 del archivo de firmware completo:

```text
POST /system/firmware-upgrade?start=123&md5sum=b3312af49a5d59a2533c973695a2267a
Content-Type: text/plain
```

Respuesta:

```json
{
  "code": 0,
  "message": "success"
}
```

## Recuperación (solo OTA)

```text
POST /system/recovery
```

Reinicia el dispositivo en modo de recuperación. Este punto de conexión está reservado para el proceso de actualización OTA y no devuelve ningún cuerpo de respuesta. No lo invoques durante el funcionamiento normal.

## Gestión de la configuración

### Exportar la configuración

```text
GET /config/export
```

Respuesta:

```json
{
  "size": 35116544,
  "url": "/download/config.tar"
}
```

| Campo | Descripción |
|---|---|
| `size` | Tamaño del archivo de configuración |
| `url` | Ruta de descarga; antepón la IP del dispositivo para obtener una URL completa |

URL de descarga:

```text
http://<DEVICE_IP>/download/config.tar
```

### Importar la configuración

```text
POST /config/upload
```

La importación de la configuración sobrescribe los ajustes actuales del dispositivo. Exporta primero la configuración actual como copia de seguridad.

## Reinicio

```text
POST /system/reboot
```

Respuesta:

```json
{
  "code": 0,
  "message": "success"
}
```

El dispositivo se reiniciará y se perderá la conexión actual. Espera a que el dispositivo vuelva a estar en línea antes de continuar.

## Restablecimiento de fábrica

El restablecimiento de fábrica requiere una confirmación en dos etapas.

Etapa 1:

```text
POST /system/factory-reset
```

Respuesta:

```json
{
  "code": 0,
  "sConfirmToken": "adfagghvshf"
}
```

Etapa 2: envía el token de confirmación dentro de su período de validez:

```text
POST /system/factory-reset
```

Cuerpo de la solicitud:

```json
{
  "sConfirmToken": "adfagghvshf"
}
```

Respuesta:

```json
{
  "code": 0,
  "message": "success"
}
```

El restablecimiento de fábrica borra toda la configuración del dispositivo. Asegúrate de tener una copia de seguridad antes de continuar.

## Preguntas y respuestas

### La actualización del firmware devuelve el código 10003, ¿qué debo hacer?

Ya hay una descarga de firmware en curso. Consulta `GET /system/firmware-download-progress`; espera a que termine o cancélala con `POST /system/firmware-download-cancel` antes de iniciar una nueva actualización.

### ¿Cómo verifico que una actualización del firmware se haya realizado correctamente?

Después de que el dispositivo se reinicie, llama a `GET /system/update-status` y comprueba `sStatus` y `sCurrentVersion`. También puedes comparar `sFirmwareVersion` de `GET /system/device-info`.

### ¿Por qué /api/v1/device/serial-port devuelve 404 bajo /cgi-bin/entry.cgi?

Los puntos de acceso del puerto serie son rutas directas y no deben llevar el prefijo `/cgi-bin/entry.cgi`. Llama a `http://<DEVICE_IP>/api/v1/device/serial-port` con la cookie Token.

### Cómo exportar registros para soporte técnico

Si una operación del sistema falla inesperadamente, recopila los registros del dispositivo y envíalos al soporte técnico:

1. Asegúrate de que SSH esté habilitado (`POST /system/ssh` con `{"bRunning": true}`, o mediante la interfaz web) y, a continuación, empaqueta los registros en el dispositivo:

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

Envía el archivo comprimido de registros, una descripción del problema (qué hiciste / qué ocurrió / qué esperabas), el modelo de hardware y la versión del firmware a **techsupport@seeed.io**. Consulta [Recopilar registros para soporte técnico](/es/recamera_pro_qa/#recopilar-registros-para-soporte-técnico) para conocer más formas de recopilar registros.

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diversos tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos múltiples canales de comunicación para satisfacer diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>