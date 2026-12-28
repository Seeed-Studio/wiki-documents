---
description: Explica cómo iniciar sesión en el dispositivo mediante la API.
title: Autenticación
keywords:
  - IA en el borde
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_authentication
sku: 10003420
sidebar_position: 2
last_update:
  date: 12/25/2026
  author: Sizhao zhou
createdAt: '2026-07-15'
updatedAt: '2026-09-21'
url: https://wiki.seeedstudio.com/es/recamera_pro_api_authentication/
---

# Autenticación

reCamera utiliza autenticación mediante tokens JWT. Tras iniciar sesión correctamente, el dispositivo devuelve un token mediante la cabecera de respuesta `Set-Cookie`. Las solicitudes posteriores deben incluir este token.

## Resumen de los puntos de acceso

| Método | Ruta | Propósito | Requiere iniciar sesión |
|---|---|---|---|
| GET | `/system/key` | Obtener la clave pública RSA (utilizada para cifrar la contraseña de inicio de sesión y para cambiarla) | No |
| POST | `/system/login` | Iniciar sesión y obtener un token | No |
| POST | `/system/logout` | Cerrar sesión e invalidar la sesión actual | Sí |
| GET | `/system/check` | Comprobar si es el primer inicio de sesión | No |
| PUT | `/system/password` | Cambiar la contraseña de administrador | Sí |

## Inicio de sesión

### Solicitud

```text
POST /cgi-bin/entry.cgi/system/login
Content-Type: application/json
```

Cuerpo de la solicitud:

```json
{
  "sUserName": "admin",
  "sPassword": "your_password"
}
```

| Campo | Descripción |
|---|---|
| `sUserName` | Nombre de usuario para iniciar sesión; el valor predeterminado es `admin` |
| `sPassword` | Contraseña de inicio de sesión |

:::note
La clave pública RSA devuelta por `/system/key` se utiliza para cifrar la contraseña de inicio de sesión y las contraseñas enviadas durante el cambio de contraseña. Utiliza HTTPS siempre que sea posible para que TLS también proteja las credenciales durante la transmisión.
:::

### Respuesta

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
| `iStatus` | `0` = contraseña correcta, `-1` = contraseña incorrecta, `-3` = bloqueado temporalmente |
| `iAuth` | `1` = inicio de sesión correcto, `0` = inicio de sesión fallido, `2` = se requiere cambiar la contraseña |
| `sWaittime` | Tiempo de espera en segundos cuando hay un bloqueo |
| `iLoginAttempts` | Número actual de intentos fallidos consecutivos de inicio de sesión; el inicio de sesión se restringe después de 5 intentos fallidos |

### Obtención del token

Cuando el inicio de sesión se realiza correctamente, las cabeceras de respuesta contienen `Set-Cookie`:

```text
Set-Cookie: token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXUyJ9...; Max-Age=86400; Path=/
```

La duración del token está determinada por `Max-Age`, cuyo valor predeterminado es de 86400 segundos (24 horas).

### Uso del token

Todas las solicitudes autenticadas deben incluir el token en la cabecera Cookie:

```text
Cookie: token=<JWT_TOKEN>
```

Por ejemplo, para obtener información del dispositivo:

```text
GET /cgi-bin/entry.cgi/system/device-info
Cookie: token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXUyJ9...
```

Si el token falta o ha caducado, el dispositivo devuelve:

```json
{
  "code": 401,
  "message": "Unauthorized: Invalid token or NO token provided"
}
```

### Bloqueo del inicio de sesión

El dispositivo aplica un límite de intentos fallidos basado en la dirección IP. Tras introducir contraseñas incorrectas repetidamente, `iLoginAttempts` aumenta. Cuando se alcanza el límite (5 intentos), el dispositivo devuelve `iStatus=-3` con un valor de `sWaittime`. Debes esperar a que finalice el bloqueo antes de volver a intentarlo.

## Cierre de sesión

```text
POST /cgi-bin/entry.cgi/system/logout
Cookie: token=<JWT_TOKEN>
```

Respuesta:

```json
{
  "code": 0,
  "message": "success"
}
```

`code=0` indica que la operación se realizó correctamente; cualquier otro valor indica un fallo. Después de cerrar sesión, no se debe seguir utilizando el token actual; inicia sesión de nuevo para obtener uno nuevo.

## Comprobar el primer inicio de sesión

```text
GET /cgi-bin/entry.cgi/system/check
```

Respuesta:

```json
{
  "bFirst": false
}
```

`bFirst=true` indica que el dispositivo está en el proceso de primer inicio de sesión y que se debe cambiar la contraseña predeterminada.

## Cambiar la contraseña

Para cambiar la contraseña, primero hay que obtener una clave pública RSA y después cifrar las contraseñas antigua y nueva antes de enviarlas.

### Obtener la clave pública

```text
GET /cgi-bin/entry.cgi/system/key
```

Respuesta:

```json
{
  "sPublicKey": "-----BEGIN RSA PUBLIC KEY-----\nMIIBCgKCAQEA...\n-----END RSA PUBLIC KEY-----"
}
```

| Campo | Descripción |
|---|---|
| `sPublicKey` | Clave pública RSA, utilizada para cifrar las contraseñas durante el cambio de contraseña |

### Cifrado de contraseñas

Calcula el hash SHA256 de la contraseña como una cadena hexadecimal, cífralo con la clave pública utilizando el relleno RSA PKCS1v15 y, por último, codifica el resultado en Base64.

### Enviar el cambio

```text
PUT /cgi-bin/entry.cgi/system/password
Content-Type: application/json
```

Cuerpo de la solicitud:

```json
{
  "sUserName": "admin",
  "sOldPassword": "<encrypted_old_password>",
  "sNewPassword": "<encrypted_new_password>"
}
```

| Campo | Descripción |
|---|---|
| `sUserName` | Nombre de usuario |
| `sOldPassword` | Contraseña antigua cifrada |
| `sNewPassword` | Contraseña nueva cifrada |

Respuesta correcta:

```json
{
  "code": 0,
  "message": "success"
}
```

Códigos de error:

| Código | Descripción |
|---:|---|
| `10001` | La contraseña nueva es demasiado débil |
| `10002` | El token ha caducado; inicia sesión de nuevo |

Después de cambiar la contraseña, el token actual puede dejar de ser válido. Inicia sesión de nuevo para obtener un token nuevo.

## Preguntas y respuestas

### El inicio de sesión devuelve iStatus=-3, ¿qué debo hacer?

Los intentos fallidos repetidos de inicio de sesión activaron un bloqueo basado en la dirección IP (5 intentos fallidos). Espera `sWaittime` segundos y vuelve a intentarlo con la contraseña correcta.

### ¿Debo cerrar sesión explícitamente?

En clientes compartidos o temporales, llama a `POST /system/logout` cuando termines para invalidar el token de sesión. El token también caduca automáticamente después de su `Max-Age` (24 horas de forma predeterminada).

### Cómo exportar registros para soporte técnico

Si un problema de autenticación persiste, recopila los registros del dispositivo y envíalos al soporte técnico:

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

Envía el archivo comprimido de registros, una descripción del problema (qué hiciste / qué ocurrió / qué esperabas), el modelo de hardware y la versión del firmware a **techsupport@seeed.io**. Consulta [Recopilar registros para soporte técnico](/es/recamera_pro_collect_logs/) para conocer más formas de recopilar registros.

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diversas formas de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para satisfacer diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>