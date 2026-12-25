---
description: "Diagnostica y soluciona fallos comunes de la API web de reCamera Pro: errores de inicio de sesión, caducidad de tokens, cambios de red, certificados HTTPS y problemas con las rutas de la API."
title: Solución de problemas de llamadas a la API
keywords:
  - IA en el borde
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_faq
sku: 10003420
sidebar_position: 3
last_update:
  date: 12/25/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/es/recamera_pro_api_faq/
createdAt: '2026-07-15'
updatedAt: '2026-12-03'
---

# Solución de problemas de llamadas a la API

## Inicio de sesión

### El inicio de sesión devuelve iStatus=-1, ¿qué debo hacer?

La contraseña es incorrecta. Comprueba que el nombre de usuario y la contraseña sean correctos. El nombre de usuario predeterminado es `admin`.

### El inicio de sesión devuelve iStatus=-3, ¿qué debo hacer?

Los intentos fallidos de inicio de sesión repetidos han activado un bloqueo basado en la dirección IP. Espera `sWaittime` segundos a que expire el bloqueo y vuelve a intentarlo.

### El inicio de sesión se realiza correctamente, pero las llamadas posteriores a la API devuelven 401, ¿qué debo hacer?

El token falta o ha caducado. Asegúrate de que el encabezado de la solicitud incluya `Cookie: token=<JWT_TOKEN>` y de que el token no haya superado su período de validez de 24 horas. Si ha caducado, vuelve a iniciar sesión.

### ¿Durante cuánto tiempo es válido el token?

El token es válido durante 24 horas de forma predeterminada (`Max-Age=86400`). Una vez que caduque, vuelve a iniciar sesión para obtener uno nuevo.

## Red

### No se puede acceder al dispositivo después de cambiar la configuración de red, ¿qué debo hacer?

Cambiar la dirección IP, la puerta de enlace o los parámetros de Wi-Fi puede hacer que cambie la dirección del dispositivo. Accede al dispositivo mediante la nueva dirección o restablece el acceso mediante una conexión de red directa.

### ¿Cuál es la diferencia entre /network/wlan y /network/wifi?

`/network/wlan` sirve para configurar IPv4 inalámbrico (dirección, puerta de enlace, máscara y DNS). `/network/wifi` sirve para consultar la información de la conexión Wi-Fi actual, conectarse y desconectarse.

### ¿Qué debo introducir en sSsid al conectarme a una red Wi-Fi?

`sSsid` es el identificador único de la red Wi-Fi. Primero llama a `/network/wifi-list` y luego utiliza el valor `sBssid` de la lista para conectarte.

## HTTPS

### El navegador advierte que el certificado no es de confianza al acceder mediante HTTPS, ¿qué debo hacer?

El dispositivo utiliza un certificado autofirmado. Para pruebas locales, puedes continuar a pesar de la advertencia. Para un despliegue en producción, instala un certificado de confianza.

### No puedo acceder al dispositivo mediante HTTP después de habilitar HTTPS, ¿qué debo hacer?

Después de habilitar HTTPS, utiliza `https://<DEVICE_IP>` para todos los accesos posteriores.

## Rutas de la API

### ¿Por qué algunas rutas comienzan con /api/v1/ y otras con /cgi-bin/?

La mayoría de los puntos de acceso requieren la ruta base CGI `/cgi-bin/entry.cgi`. Los puntos de acceso del puerto serie (`/api/v1/device/serial-port`), de archivos básicos (`/api/v1/file`) y de retransmisión de almacenamiento (`/storage/relay/...`) son rutas directas que omiten la capa CGI.

### ¿Por qué un punto de acceso devuelve 404?

Es posible que la versión actual del firmware no implemente ese punto de acceso o que la ruta esté construida incorrectamente. Comprueba si la ruta necesita `/cgi-bin/entry.cgi` y verifica la versión del firmware.

## Almacenamiento y captura

### Mi URL /storage/relay/... ha dejado de funcionar, ¿por qué?

Los directorios de retransmisión son temporales y caducan tras un período de inactividad (300 segundos de forma predeterminada). Solicita `RELAY` de nuevo mediante `POST /record/storage/control` para renovar el tiempo de espera y comprueba `iRelayTimeoutRemain` en `dRelayStatus`. La ranura debe estar en estado `CONFIGURED` o superior.

### El inicio de la captura indicó que se realizó correctamente, pero falta el archivo, ¿qué debo comprobar?

La captura es asíncrona. Consulta periódicamente `GET /record/capture/status` y observa `dLastCapture.sStatus` (`PENDING` → `WRITING` → `COMPLETED`). Asegúrate de que `sOutput` sea una ruta absoluta dentro de `/mnt` y de que la ranura de almacenamiento esté en estado `READY`.

### La actualización del firmware devuelve el código 10003, ¿qué debo hacer?

Ya hay una descarga de firmware en curso. Consulta `GET /system/firmware-download-progress`, espera a que termine o cancélala con `POST /system/firmware-download-cancel`.

## Exportación de registros

### Cómo exportar registros para soporte técnico

Si los pasos anteriores no resuelven el problema, recopila los registros del dispositivo y envíalos al soporte técnico:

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

Envía el archivo comprimido de registros, una descripción del problema (qué hiciste / qué ocurrió / qué esperabas) y el modelo de hardware y la versión del firmware a **techsupport@seeed.io**. Consulta [Recopilar registros para soporte técnico](/es/recamera_pro_collect_logs/) para conocer otras formas de recopilar registros, incluida la descarga del registro del sistema desde la interfaz web.

Para consultar la lista completa de códigos de estado de respuesta, visita [Códigos de error de la API](/es/recamera_pro_api_error_codes/). Para obtener información general sobre el uso de la API, comienza con la [Introducción a la API](/es/recamera_pro_api_introduction/).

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
