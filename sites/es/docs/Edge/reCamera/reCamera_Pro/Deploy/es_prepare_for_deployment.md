---
description: "Una lista de verificación previa al despliegue de reCamera Pro: comprueba la alimentación, la red, la hora, el almacenamiento, el modelo de IA y el comportamiento tras el reinicio antes de poner el dispositivo en funcionamiento."
title: Lista de verificación previa al despliegue
keywords:
  - reCamera
  - reCamera Pro
  - despliegue
  - lista de verificación
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_deploy_checklist
sku: 10003420
sidebar_position: 1
sidebar_label: 'Preparar un dispositivo para su despliegue'
last_update:
  date: 12/28/2026
  author: Rick
url: https://wiki.seeedstudio.com/es/recamera_pro_deploy_checklist/
createdAt: '2026-09-21'
updatedAt: '2026-12-10'
---

# Lista de comprobación previa al despliegue

Realiza esta lista de comprobación **en el banco de pruebas, antes de montar reCamera Pro en su ubicación definitiva**. Cada elemento tiene un criterio de aprobación concreto: si alguno falla, corrígelo primero (consulta las guías enlazadas) o recopila los registros y contacta con soporte. Un dispositivo que supere las seis comprobaciones puede desplegarse sin supervisión.

| # | Comprobación | Criterio de aprobación |
| --- | --- | --- |
| 1 | Alimentación | El dispositivo arranca y muestra un LED verde fijo con la fuente de alimentación definitiva |
| 2 | Red | Se puede acceder a la interfaz web en la dirección LAN desde el ordenador de supervisión |
| 3 | Hora | El reloj del dispositivo coincide con la hora real y se mantiene tras un reinicio |
| 4 | Almacenamiento | El almacenamiento de grabaciones tiene capacidad para el periodo de retención necesario y la política de disco lleno está configurada |
| 5 | Modelo de IA | Se ejecuta el modelo correcto y detecta el objetivo real |
| 6 | Reinicio | El dispositivo vuelve a funcionar automáticamente, con la configuración y la detección intactas |

{/* TODO(verify): validate each check below on a real device in the field-installation orientation, and add measured pass/fail thresholds (e.g. minimum supply voltage, Wi-Fi signal level, retention days per GB) once tested. */}

## 1. Alimentación

- Utiliza la fuente de alimentación de fábrica de 12 V CC (12 V, 1 A como mínimo; la fuente de fábrica es de 12 V, 3 A) u otra fuente igual de estable con el cableado **definitivo**, no el cable USB del banco de pruebas.
- **Aprobado**: el LED verde permanece fijo después del arranque y el dispositivo sigue funcionando durante una sesión completa de vista previa e inferencia. Consulta la sección de hardware de la [guía de inicio rápido](/es/recamera_pro_getting_started/).

## 2. Red

- Conecta el dispositivo a la red Wi-Fi o de producción, reserva una dirección fija para su MAC en el router (o anota la dirección asignada) y confirma que la interfaz web se abre desde el ordenador que lo supervisará.
- Configura el acceso de forma deliberada: habilita SSH solo si lo necesitas, revisa la configuración HTTP y cambia la contraseña predeterminada.
- **Aprobado**: se puede acceder a la interfaz web en la dirección LAN después de desconectar el cable USB. Consulta [Acceder al dispositivo por Wi-Fi](/es/recamera_pro_wifi_access/) y [Red, hora y control de acceso](/es/recamera_pro_device_info/).

## 3. Hora

- Los horarios de grabación y las marcas de tiempo de los archivos dependen de que el reloj sea correcto. Configura la hora del sistema y su fuente en **Device Info → Time Settings**.
- **Aprobado**: la hora mostrada coincide con la hora real y las marcas de tiempo de los archivos grabados corresponden al directorio de fecha correcto, incluso después de un reinicio.

## 4. Almacenamiento

- Inserta o verifica el almacenamiento que utilizarás para grabar y, después, en **Recording Settings → Storage Management**: comprueba el uso del disco, establece el tamaño o la cuota de almacenamiento disponible y decide la política de disco lleno (sobrescribir las grabaciones más antiguas o detener la grabación).
- **Aprobado**: la cuota y la política están configuradas y aparece una grabación de prueba en **File Preview**. Consulta [Encontrar grabaciones y almacenamiento](/es/recamera_pro_storage/).

## 5. Modelo de IA

- Carga el modelo que ejecutarás en producción (preinstalado o propio), configura sus categorías y umbrales de detección, habilita la inferencia y verifica que detecta **tu objetivo real en la posición de montaje definitiva**, incluidas las condiciones de iluminación, ángulo y distancia.
- **Aprobado**: la supervisión de inferencia en tiempo real muestra los valores correctos de `class_name`/`score` para tu objetivo, con una tasa de FPS aceptable. Consulta [Configuración de inferencia de IA](/es/recamera_pro_ai_inference/); para modelos personalizados, consulta [Elegir una vía de despliegue de modelos](/es/recamera_pro_model_path/).

## 6. Reinicio

- Como prueba final, reinicia el dispositivo desde **Device Info → System Settings** o apágalo y vuelve a encenderlo.
- **Aprobado**: el dispositivo arranca por sí solo con un LED verde fijo, conserva la hora, la red, la contraseña, las reglas de grabación y el modelo en ejecución, y vuelve a detectar sin ningún paso manual.

## Antes de cerrar la caja

- [Haz una copia de seguridad de la configuración](/es/recamera_pro_backup_restore/) y guarda el archivo exportado en un lugar seguro: es la forma más rápida de recuperarla.
- Anota en tu inventario la versión de firmware que aparece en **Device Info → System Settings**; ten a mano la guía de [actualización y recuperación del firmware](/es/recamera_pro_firmware_update/).
- Anota la dirección LAN del dispositivo, la política de la cuenta de administrador y la ubicación de montaje en tu documentación operativa.

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diferentes tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender distintas preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
