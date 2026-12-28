---
description: "Preguntas frecuentes sobre reCamera Pro: reinicio del sistema, actualización del firmware, controlador USB NCM, Wi-Fi, descarga del SDK, sustitución de la lente, configuración de IP estática, conversión de modelos, archivos 3D/CAD y transmisión RTSP."
title: Preguntas frecuentes sobre reCamera Pro
sidebar_label: Preguntas frecuentes
keywords:
  - reCamera
  - reCamera Pro
  - Preguntas frecuentes
  - Preguntas y respuestas
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_qa
sku: 10003420
sidebar_position: 8
last_update:
  date: 12/18/2026
  author: Rick
createdAt: '2026-12-18'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/es/recamera_pro_qa/
---

# Preguntas frecuentes sobre reCamera Pro

Preguntas frecuentes sobre reCamera Pro. Si tu pregunta no aparece aquí, consulta [Recopilar registros y contactar con soporte](#recopilar-registros--y-contactar-con-soporte) al final de esta página.

## 1. ¿Cómo reinicio el dispositivo?

Consulta https://wiki.seeedstudio.com/es/recamera_pro_firmware_update/#reiniciar-el-sistema

## 2. ¿Cómo actualizo el firmware?

Consulta https://wiki.seeedstudio.com/es/recamera_pro_firmware_update/#actualizar-el-firmware

## 3. ¿Qué debo hacer si no se reconoce el controlador NCM?

Primero, asegúrate de haber actualizado el firmware a la versión más reciente. Si sigue sin funcionar, consulta https://wiki.seeedstudio.com/es/recamera_network_connection/#configuración-de-red-USB

## 4. ¿Por qué no puedo conectarme a Wi-Fi?

Comprueba si tu versión del firmware es la más reciente. Si el problema persiste, contacta con nosotros para recibir asistencia posventa.

## 5. ¿Dónde puedo obtener el SDK?

El enlace al SDK está aquí: https://wiki.seeedstudio.com/es/recamera_pro_bsp_download/

## 6. ¿Puedo sustituir la lente?

Sí. reCamera Pro tiene un diseño con lente intercambiable. El panel frontal de la lente es magnético: retira la cubierta frontal y gira la lente para sustituirla.

## 7. ¿Cómo configuro una IP estática?

1. Abre un navegador e introduce la dirección IP actual de la cámara en la barra de direcciones. (Si no la conoces, conecta la cámara al ordenador con un cable USB e introduce `192.168.42.1`.) Pulsa Intro e inicia sesión: el nombre de usuario es `admin` y la contraseña es la que estableciste al iniciar sesión por primera vez.
2. Ve a **Device Info** → **Network Settings** → **Wired Network Settings**.
3. Busca **IP Assignment** y cambia **Automatic** por **Manual**.
4. Rellena los tres campos siguientes:
   - **IP address**: una dirección de la misma subred que tu router que no esté utilizando ningún otro dispositivo. Por ejemplo, si la dirección de tu router es `192.168.1.1`, utiliza `192.168.1.200` (mantén los tres primeros segmentos iguales a los del router y elige un último segmento poco habitual, como 200).
   - **Subnet mask**: `255.255.255.0`
   - **Gateway**: la dirección de tu router, por ejemplo, `192.168.1.1`.
5. Deja el DNS en automático. Si prefieres introducirlo manualmente, utiliza `223.5.5.5` como DNS principal y `8.8.8.8` como DNS secundario.
6. Haz clic en **Save**. Después, accede a la cámara desde el navegador utilizando la nueva IP que acabas de configurar: si la página se abre, la configuración se ha realizado correctamente.

:::warning
⚠️ Ten en cuenta lo siguiente: los tres primeros segmentos de la IP deben coincidir con los de tu router; de lo contrario, no podrás acceder a la cámara. Si eso ocurre, no te preocupes: conecta la cámara al ordenador con un cable USB y visita `192.168.42.1` para volver a cambiarla.
:::

## 8. ¿Cómo convierto un modelo?

Consulta https://wiki.seeedstudio.com/es/recamera_pro_sensecraft/

## 9. ¿Dónde están los archivos 3D / archivos CAD?

Todavía estamos organizando los archivos correspondientes.

## 10. ¿Cómo utilizo RTSP?

En la interfaz web, busca el área de configuración de vídeo y visualización y abre **Streaming Settings**. Selecciona el protocolo de transmisión que necesites (por ejemplo, RTSP) y configura la dirección de transmisión, el nombre de usuario y la contraseña de la cuenta. Una vez configurado, puedes utilizar VLC media player para recibir la transmisión de vídeo.

## Recopilar registros y contactar con soporte

Si ninguna de las respuestas anteriores resuelve tu problema, recopila los registros del dispositivo y contacta con nuestro equipo de soporte técnico.

El método recomendado es a través de la interfaz web: abre **Terminal** → **System Log** y descarga los archivos de registro inmediatamente después de que ocurra el problema. Consulta [Recopilar registros para soporte](/es/recamera_pro_collect_logs/) para obtener la guía completa, incluida la ubicación de la versión del firmware y la información del dispositivo.

También puedes recopilar registros mediante SSH (sustituye `<device-ip>` por la dirección IP de tu dispositivo; SSH debe estar habilitado en Connection Settings):

```bash
# Pack device logs (falls back to /var/log + dmesg if /userdata/log is absent)
ssh root@<device-ip> 'tar czf /tmp/recamera-pro-logs.tar.gz /var/log /userdata/log 2>/dev/null; dmesg > /tmp/recamera-pro-dmesg.log'

# Pull the archives back to your computer
scp root@<device-ip>:/tmp/recamera-pro-logs.tar.gz .
scp root@<device-ip>:/tmp/recamera-pro-dmesg.log .
```

Envía los archivos de registro a **techsupport@seeed.io** junto con:

- Una descripción del problema: qué hiciste, qué ocurrió y qué esperabas que ocurriera.
- El modelo de hardware y la versión del firmware.
