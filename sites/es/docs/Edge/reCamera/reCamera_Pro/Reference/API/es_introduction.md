---
description: Esta página ofrece una descripción general de la API e informa sobre la dirección base, el protocolo y el método de autenticación. Comienza por esta página para obtener una comprensión completa.
title: Introducción
keywords:
  - IA en el borde
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_introduction
sku: 10003420
sidebar_position: 1
last_update:
  date: 12/28/2026
  author: Sizhao zhou
createdAt: '2026-07-15'
updatedAt: '2026-09-21'
url: https://wiki.seeedstudio.com/es/recamera_pro_api_introduction/
---

# Introducción

reCamera RV1126B proporciona un conjunto de API web basadas en HTTP que permiten obtener información del dispositivo, configurar parámetros del sistema, gestionar redes, controlar audio y vídeo, ejecutar inferencias de IA, gestionar archivos y actualizar el firmware.

## Información básica

| Elemento | Descripción |
|---|---|
| IP del dispositivo | Predeterminada: `192.168.42.1`; la dirección real depende de tu red |
| Protocolo | HTTP o HTTPS |
| Ruta base | `/cgi-bin/entry.cgi` |
| Tipo de contenido | `application/json` |
| Autenticación | Token JWT mediante cookie |

## Estructura de URL

Todos los puntos de acceso de la API CGI siguen esta estructura:

```text
http://<DEVICE_IP>/cgi-bin/entry.cgi/<api_category>/<resource>/<sub_resource>
```

Por ejemplo, para obtener información del dispositivo:

```text
http://192.168.42.1/cgi-bin/entry.cgi/system/device-info
```

Algunos puntos de acceso no pasan por la ruta base CGI y se accede a ellos directamente, como las API de puerto serie, archivos y retransmisión de almacenamiento:

```text
http://<DEVICE_IP>/api/v1/device/serial-port
http://<DEVICE_IP>/api/v1/file?path=/mnt/sdcard/test.mp4
http://<DEVICE_IP>/storage/relay/<relay_uuid>
```

## Descripción general de la documentación

| Documento | Contenido |
|---|---|
| Inicio rápido | Inicia sesión y realiza tu primera llamada a la API desde cero |
| Autenticación | Flujo de inicio de sesión, uso del token y cambio de contraseña |
| Convenciones comunes | Formato de respuesta, nomenclatura de campos y códigos de error |
| Referencia de la API | Descripciones detalladas de los puntos de acceso organizadas por función |
| Códigos de error | Referencia de códigos de error |
| Preguntas frecuentes | Preguntas frecuentes |

## Preguntas y respuestas

### ¿Qué puntos de acceso necesitan la ruta base CGI?

La mayoría de los puntos de acceso utilizan `http://<DEVICE_IP>/cgi-bin/entry.cgi/<api_category>/<resource>`. Los puntos de acceso de puerto serie (`/api/v1/device/serial-port`), archivos básicos (`/api/v1/file`) y retransmisión de almacenamiento (`/storage/relay/...`) son rutas directas sin el prefijo CGI. Todos ellos siguen requiriendo la cookie del token, salvo que se indique explícitamente que no requieren autenticación.

### ¿Por dónde empiezo si nunca he llamado a la API?

Sigue [Tu primera llamada a la API](/es/recamera_pro_api_quick_start/) para iniciar sesión y realizar tu primera solicitud; después, lee [Autenticación](/es/recamera_pro_api_authentication) y [Convenciones comunes](/es/recamera_pro_api_common_conventions).

### Cómo exportar registros para soporte técnico

Si una llamada a la API falla y no puedes determinar la causa, recopila los registros del dispositivo y envíalos al soporte técnico:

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

Envía el archivo comprimido de registros, una descripción del problema (qué hiciste / qué ocurrió / qué esperabas), el modelo de hardware y la versión del firmware a **techsupport@seeed.io**. Consulta [Recopilar registros para soporte técnico](/es/recamera_pro_qa/#recopilar-registros-para-soporte-técnico) para conocer otras formas de recopilar registros.

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diversas opciones de soporte y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para satisfacer diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
