---
description: "Guía rápida de tres pasos para realizar tu primera llamada a la API de reCamera Pro: inicia sesión, obtén un token y realiza una llamada a la API."
title: Tu primera llamada a la API
keywords:
  - reCamera
  - reCamera Pro
  - API
  - inicio rápido
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_quick_start
sku: 10003420
sidebar_position: 1.5
last_update:
  date: 12/28/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/es/recamera_pro_api_quick_start/
createdAt: '2026-07-15'
updatedAt: '2026-12-03'
---

# Inicio rápido

Esta página te guía desde cero hasta iniciar sesión y realizar tu primera llamada a la API.

## Requisitos previos

* El dispositivo está encendido y conectado a tu red
* Conoces la dirección IP del dispositivo (esta guía utiliza `192.168.7.200` como ejemplo)
* Conoces el nombre de usuario y la contraseña de inicio de sesión (el nombre de usuario predeterminado es `admin`)

## Paso 1: Verificar la accesibilidad del dispositivo

Abre esta URL en un navegador web:

```text
https://192.168.7.200
```

Si el dispositivo tiene HTTPS habilitado con un certificado autofirmado, el navegador advertirá que el certificado no es de confianza. Para realizar pruebas locales, puedes continuar a pesar de la advertencia.

## Paso 2: Iniciar sesión para obtener un token

El punto de conexión de inicio de sesión no requiere autenticación. Envía una solicitud de inicio de sesión al dispositivo:

```text
POST https://192.168.7.200/cgi-bin/entry.cgi/system/login
Content-Type: application/json
```

Cuerpo de la solicitud:

```json
{
  "sUserName": "admin",
  "sPassword": "your_password"
}
```

:::note
Si HTTPS está habilitado, TLS protege la contraseña durante la transmisión. El dispositivo también proporciona una clave pública RSA mediante `GET /system/key`, que se utiliza para cifrar la contraseña de inicio de sesión y las contraseñas enviadas durante el cambio de contraseña; consulta [Autenticación](https://wiki.seeedstudio.com/es/recamera_pro_api_authentication) para obtener más información.
:::

Si la operación se realiza correctamente, la respuesta es:

```json
{
  "iStatus": 0,
  "iAuth": 1,
  "sWaittime": 0,
  "iLoginAttempts": 1
}
```

| Campo | Descripción |
|---|---|
| `iStatus` | `0` = contraseña correcta, `-1` = contraseña incorrecta, `-3` = bloqueo temporal tras varios intentos fallidos |
| `iAuth` | `1` = inicio de sesión correcto, `0` = inicio de sesión fallido, `2` = cambio de contraseña obligatorio |
| `sWaittime` | Tiempo de espera en segundos durante el bloqueo |
| `iLoginAttempts` | Número actual de intentos fallidos consecutivos de inicio de sesión; el inicio de sesión se restringe después de 5 intentos fallidos |

Las cabeceras de la respuesta también contendrán:

```text
Set-Cookie: token=<JWT_TOKEN>; Max-Age=86400; Path=/
```

Este `token` es la credencial de autenticación para todas las solicitudes posteriores a la API.

## Paso 3: Llamar a una API con el token

Obtén información del dispositivo:

```text
GET https://192.168.7.200/cgi-bin/entry.cgi/system/device-info
Cookie: token=<JWT_TOKEN>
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

Si la solicitud no incluye un token o el token ha caducado, el dispositivo devuelve:

```json
{
  "code": 401,
  "message": "Unauthorized: Invalid token or NO token provided"
}
```

## Duración del token

El token es válido durante 24 horas de forma predeterminada (`Max-Age=86400`). Una vez que caduque, inicia sesión de nuevo para obtener un token nuevo.

## Próximos pasos

* Consulta [Autenticación](https://wiki.seeedstudio.com/es/recamera_pro_api_authentication) para obtener la referencia completa sobre el inicio de sesión, el cierre de sesión y el cambio de contraseña
* Consulta [Convenciones comunes](https://wiki.seeedstudio.com/es/recamera_pro_api_common_conventions) para conocer los formatos de respuesta y las reglas de nomenclatura de campos
* Consulta [Dispositivo y sistema](https://wiki.seeedstudio.com/es/recamera_pro_api_device-and-system) y las demás páginas de referencia de la API para ver las descripciones de los puntos de conexión organizadas por función

## Preguntas y respuestas

### La solicitud de inicio de sesión falla con iStatus=-3, ¿qué debo hacer?

Cinco intentos fallidos consecutivos activan un bloqueo basado en la IP. Espera `sWaittime` segundos antes de volver a intentarlo.

### Cómo exportar registros para soporte técnico

Si tu primera llamada a la API sigue fallando, recopila los registros del dispositivo y envíalos al soporte técnico:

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

Envía el archivo comprimido de registros, una descripción del problema (qué hiciste / qué ocurrió / qué esperabas) y el modelo de hardware y la versión del firmware a **techsupport@seeed.io**. Consulta [Recopilar registros para soporte técnico](/es/recamera_pro_qa/#recopilar-registros-para-soporte-técnico) para conocer más formas de recopilar registros.

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diversos tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para satisfacer diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
