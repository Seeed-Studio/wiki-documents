---
description: Esta página describe las reglas comunes aplicables a todas las interfaces, incluidos los formatos de respuesta, las convenciones de nomenclatura de campos y los métodos de concatenación de URL. Se recomienda leer primero esta página. Así, al consultar interfaces específicas más adelante, no tendrás que volver a ella con frecuencia.
title: Convenciones comunes
keywords:
  - IA en el borde
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_common_conventions
sku: 10003420
sidebar_position: 3
last_update:
  date: 12/28/2026
  author: Sizhao zhou
createdAt: '2026-07-15'
updatedAt: '2026-09-21'
url: https://wiki.seeedstudio.com/es/recamera_pro_api_common_conventions/
---

# Convenciones comunes

## Formato de respuesta

### Puntos de acceso de lectura

Los puntos de acceso de lectura (GET) suelen devolver directamente el objeto de datos de negocio, sin un campo `code`. Por ejemplo:

```json
{
  "sSerialNumber": "RC1126B-20240101-001",
  "sFirmwareVersion": "V1.0.10"
}
```

### Puntos de acceso de operación

Los puntos de acceso de operación (POST, PUT, DELETE) devuelven un objeto que contiene `code` y `message`:

```json
{
  "code": 0,
  "message": "success"
}
```

`code=0` indica que la operación se realizó correctamente. Un `code` distinto de cero indica un error y `message` proporciona una descripción.

### Puntos de acceso atendidos por Nginx

Los puntos de acceso de archivos y retransmisión de almacenamiento (`/api/v1/file`, `/storage/relay/...`) son atendidos internamente por Nginx. **No** siguen la convención `code`/`message` ni las reglas de nomenclatura de campos según su tipo. Para estos puntos de acceso, comprueba el código de estado HTTP; las respuestas de error tienen un cuerpo vacío y los detalles se encuentran en el encabezado de respuesta `X-Error`.

### Respuesta de error

Cuando una solicitud falla, el dispositivo devuelve:

```json
{
  "code": 401,
  "message": "Unauthorized: Invalid token or NO token provided"
}
```

## Nomenclatura de campos

Los nombres de los campos JSON usan el formato de mayúsculas y minúsculas camelCase. La primera letra indica el tipo de dato:

| Prefijo | Tipo | Ejemplo |
|---|---|---|
| `i` | Entero | `iCpuUsage` |
| `f` | Coma flotante | `fTemperature` |
| `s` | Cadena | `sSerialNumber` |
| `b` | Booleano | `bRunning` |
| `l` | Lista | `lDetection` |
| `d` | Objeto | `dIpv4` |

## Construcción de URL

### Puntos de acceso CGI

La mayoría de los puntos de acceso requieren la ruta base CGI:

```text
http://<DEVICE_IP>/cgi-bin/entry.cgi/<API_PATH>
```

### Puntos de acceso de ruta directa

Algunos puntos de acceso omiten la capa CGI y se accede a ellos directamente:

```text
http://<DEVICE_IP>/api/v1/device/serial-port
http://<DEVICE_IP>/api/v1/file?path=/mnt/sdcard/test.mp4
http://<DEVICE_IP>/storage/relay/<relay_uuid>
```

## Autenticación

Con pocas excepciones (`/system/key`, `/system/login`, `/system/check`), todos los puntos de acceso requieren el token en el encabezado de la solicitud:

```text
Cookie: token=<JWT_TOKEN>
```

Consulta [Autenticación](https://wiki.seeedstudio.com/es/recamera_pro_api_authentication) para saber cómo obtener un token.

## Códigos de error

Los códigos de error se dividen por módulo funcional:

| Prefijo | Módulo |
|---|---|
| `100xx` | Dispositivo y sistema |
| `200xx` | Vista en directo |
| `300xx` | Grabación |
| `400xx` | Inferencia de IA |
| `500xx` | Terminal y registros |

Códigos de error comunes:

| Código | Descripción |
|---:|---|
| `10001` | Contraseña demasiado débil |
| `10002` | Token caducado |
| `10003` | Ya hay una descarga de firmware en curso |
| `10004` | Número de puerto fuera de rango |
| `10005` | Número de puerto ya en uso |

Consulta [Códigos de error](https://wiki.seeedstudio.com/es/recamera_pro_api_error_codes) para ver la lista completa.

## Preguntas y respuestas

### ¿Por qué un punto de acceso de archivos no devuelve un campo de código?

Los puntos de acceso de archivos y retransmisión de almacenamiento son atendidos por Nginx y usan códigos de estado HTTP en lugar de la convención `code`/`message`. Comprueba el estado HTTP y el encabezado de respuesta `X-Error` para obtener detalles del error.

### ¿Qué significa la primera letra del nombre de un campo?

Indica el tipo de valor: `i` entero, `f` coma flotante, `s` cadena, `b` booleano, `l` lista, `d` objeto (diccionario). Los nombres de los campos usan el formato camelCase, por ejemplo, `iCpuUsage`, `sSerialNumber`, `dIpv4`.

### Cómo exportar registros para soporte técnico

Si una API se comporta de forma inesperada, recopila los registros del dispositivo y envíalos al soporte técnico:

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

Envía el archivo comprimido de registros, una descripción del problema (qué hiciste / qué ocurrió / qué esperabas), el modelo de hardware y la versión del firmware a **techsupport@seeed.io**. Consulta [Recopilar registros para soporte técnico](/es/recamera_pro_qa/#recopilar-registros-para-soporte-técnico) para conocer más formas de recopilar registros.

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
