---
description: Comprueba la versión del firmware, actualiza el firmware de reCamera Pro, reinicia el sistema y recupera un dispositivo mediante el restablecimiento de fábrica (botón o interfaz web).
title: Actualización y recuperación del firmware
keywords:
  - reCamera
  - reCamera Pro
  - actualización de firmware
  - restablecimiento de fábrica
  - recuperación
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_firmware_update
sku: 10003420
sidebar_position: 4
sidebar_label: 'Actualizar el firmware y recuperar el dispositivo'
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/es/recamera_pro_firmware_update/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# Actualización y recuperación del firmware

Esta página describe las operaciones de gestión en **Device Info → System Settings**: comprobar la versión del firmware, actualizarlo y reiniciar el sistema, así como el procedimiento de recuperación cuando el dispositivo no funciona correctamente: el restablecimiento de fábrica.

:::caution Antes de empezar
Exporta una [copia de seguridad de la configuración](/es/recamera_pro_backup_restore/) y anota la versión actual del firmware antes de cualquier actualización o restablecimiento. Mantén el dispositivo conectado a una fuente de alimentación estable durante todo el proceso: una actualización interrumpida puede impedir que el dispositivo arranque.
:::

## Comprobar la versión actual del firmware

Abre **Device Info → System Settings**: la página muestra la versión actual del firmware del dispositivo (las versiones básicas de hardware y software también aparecen en [Información básica](/es/recamera_pro_device_info/#información-básica)). Anota esta versión en tu inventario de activos: siempre es necesaria para solicitar asistencia o informar de errores.

{/* TODO(verify): add a screenshot of System Settings highlighting the firmware version field, and document where official firmware packages are published (download page / release notes) and how version numbers map to releases. */}

## Actualizar el firmware

En **Device Info → System Settings**, elige si deseas actualizar el firmware y sigue las instrucciones en pantalla. Durante una actualización inalámbrica, el LED de estado verde **parpadea aproximadamente cada 100 ms**; no apagues el dispositivo mientras esté en este estado. Cuando finaliza la actualización y el dispositivo se reinicia, el LED vuelve a permanecer encendido en verde.

Después de actualizar:

1. Vuelve a comprobar la versión del firmware en System Settings para confirmar que se está ejecutando la nueva versión.
2. Comprueba que el dispositivo sigue detectando y grabando como se espera (los puntos 5 y 6 de la [lista de comprobación previa al despliegue](/es/recamera_pro_deploy_checklist/) son una buena prueba rápida).
3. Si importaste una configuración de una versión anterior, vuelve a realizar los [pasos de verificación de la restauración](/es/recamera_pro_backup_restore/#verificar-una-restauración).

{/* TODO(verify): document the exact update flow on current firmware — whether updates are pulled OTA from the Internet, uploaded as a package, or both; what data is preserved across an update (settings, uploaded models, recordings); and the failure-recovery path if an update is interrupted. */}

## Reiniciar el sistema

System Settings también ofrece la opción de **reinicio** remoto. Úsala después de importar configuraciones, realizar cambios de red o para desbloquear un servicio. El dispositivo se reinicia y el LED debería volver a permanecer encendido en verde dentro del tiempo de arranque habitual.

## Recuperación: restablecimiento de fábrica

Si el dispositivo está bloqueado, no puedes acceder a él con la contraseña configurada o no funciona correctamente después de una actualización, restablece los ajustes de fábrica. Hay dos métodos:

### Método 1: botón físico

Pulsa y **mantén presionado el botón lateral durante unos 15 segundos** hasta que escuches un sonido de aviso: el dispositivo habrá entrado en modo de restablecimiento. Espera a que el LED de estado verde permanezca encendido de forma continua y, a continuación, vuelve a iniciar sesión (se aplica el proceso de primer inicio de sesión con la contraseña inicial, como en un dispositivo nuevo).

### Método 2: interfaz web

Haz clic en **Device Info → System Settings → Factory Reset**.

![Diagrama de restablecimiento de fábrica](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera-Pro_reset_Device.jpg)

:::warning Un restablecimiento de fábrica devuelve el dispositivo a su estado original
Los ajustes se borran: planifica volver a importar tu [copia de seguridad de la configuración](/es/recamera_pro_backup_restore/) después y, a continuación, vuelve a comprobar el acceso a la red, la hora y la detección.

{/* TODO(verify): state exactly what a factory reset preserves vs wipes on current firmware (recorded media on SD/eMMC, uploaded model files, Wi-Fi credentials, admin password), and whether the button-reset prompt sound/15 s timing is unchanged. */}
:::

## Si el dispositivo no arranca en absoluto

- Comprueba primero la alimentación: si el LED verde está apagado, significa que el proceso principal no se está ejecutando; un parpadeo verde breve indica que se ha detectado una tarjeta SD con un sistema de archivos sin desmontar correctamente: vuelve a insertar o formatear la tarjeta SD.
- Si el LED presenta una pulsación gradual y nunca permanece encendido de forma continua, significa que el arranque está bloqueado: apaga y vuelve a encender el dispositivo y, después, intenta restablecerlo de fábrica con el botón.
- Referencia de estados del LED: [inicio rápido, indicador de estado](/es/recamera_pro_getting_started/#referencia-del-indicador-de-estado). Otros síntomas: [Solución de problemas por síntoma](/es/recamera_pro_qa/#solucionar-problemas-por-síntoma).

{/* TODO(verify): confirm the last-resort recovery path (e.g. re-flashing factory system image over USB/SD) for a device that does not respond to button reset, and link the official recovery material once identified. */}

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diferentes tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para adaptarnos a diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
