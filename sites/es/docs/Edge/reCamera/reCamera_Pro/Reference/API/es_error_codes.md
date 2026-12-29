---
description: Presenta los códigos de error devueltos por la API.
title: Códigos de error
keywords:
  - IA en el borde
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_error_codes
sku: 10003420
sidebar_position: 4
last_update:
  date: 12/28/2026
  author: Sizhao zhou
createdAt: '2026-07-15'
updatedAt: '2026-09-21'
url: https://wiki.seeedstudio.com/es/recamera_pro_api_error_codes/
---

# Códigos de error

## Segmentos de códigos de error

Los códigos de error se dividen por módulo funcional:

| Prefijo | Módulo |
|---|---|
| `100xx` | Dispositivo y sistema |
| `200xx` | Vista en directo |
| `300xx` | Grabación |
| `400xx` | Inferencia de IA |
| `500xx` | Terminal y registros |

## Dispositivo y sistema (100xx)

| Código | Descripción |
|---:|---|
| `10001` | Contraseña demasiado débil |
| `10002` | Token caducado |
| `10003` | Ya hay una descarga de firmware en curso |
| `10004` | Número de puerto fuera de rango |
| `10005` | Número de puerto ya en uso |

## Códigos de estado HTTP

| Estado HTTP | Descripción |
|---:|---|
| `200` | Solicitud correcta |
| `401` | No autenticado o token no válido |
| `404` | Punto de conexión no encontrado |
| `405` | Método no permitido |
| `500` | Error interno del servidor |

## Errores de autenticación

Cuando una solicitud no incluye un token o el token ha caducado, el dispositivo devuelve:

```json
{
  "code": 401,
  "message": "Unauthorized: Invalid token or NO token provided"
}
```

Solución: Inicia sesión de nuevo para obtener un token nuevo e incluye `Cookie: token=<JWT_TOKEN>` en las solicitudes posteriores.

## Puntos de conexión atendidos por Nginx

Los puntos de conexión de retransmisión de archivos y almacenamiento (`/api/v1/file`, `/storage/relay/...`) son atendidos internamente por Nginx y no utilizan los códigos de error de la aplicación indicados anteriormente. Para estos puntos de conexión, comprueba el código de estado HTTP; las respuestas de error tienen un cuerpo vacío y los detalles se encuentran en la cabecera de respuesta `X-Error`.

## Preguntas y respuestas

### Un punto de conexión devolvió un código que no aparece aquí, ¿qué debo hacer?

Los módulos del servidor pueden definir códigos adicionales específicos de cada módulo dentro de su segmento (por ejemplo, `200xx` para la vista en directo). Consulta el campo `message` para obtener una descripción y asegúrate de que el firmware esté actualizado: se añaden nuevos puntos de conexión y códigos con las versiones de firmware.

### Cómo exportar registros para soporte técnico

Si sigues recibiendo errores que no puedes explicar, recopila los registros del dispositivo y envíalos al soporte técnico:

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

Envía el archivo comprimido de registros, una descripción del problema (qué hiciste / qué ocurrió / qué esperabas, incluidos la solicitud y el código o mensaje de error exacto), y el modelo de hardware y la versión del firmware a **techsupport@seeed.io**. Consulta [Recopilar registros para soporte técnico](/es/recamera_pro_qa/#recopilar-registros-para-soporte) para conocer más formas de recopilar registros.

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diversas opciones de soporte y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos múltiples canales de comunicación para satisfacer diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
