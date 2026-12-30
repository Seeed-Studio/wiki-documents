---
description: Habilita la salida RTSP en reCamera Pro y visualiza la transmisión de vídeo en reproductores externos como VLC, o intégrala con NVR y sistemas de gestión de vídeo.
title: Ver la transmisión en un reproductor externo (RTSP)
keywords:
  - reCamera
  - reCamera Pro
  - RTSP
  - transmisión
  - VLC
  - NVR
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_rtsp
sku: 10003420
sidebar_position: 4
sidebar_label: 'Ver la transmisión RTSP en un reproductor externo'
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/es/recamera_pro_rtsp/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# Ver la transmisión en un reproductor externo (RTSP)

La página **Streaming Settings** de la interfaz web configura cómo reCamera Pro emite sus transmisiones de vídeo, para que puedas verlas en un reproductor de terceros (VLC, ffplay, etc.) o integrar la cámara con NVR, sistemas de gestión de vídeo o tus propias aplicaciones.

## 1. Habilitar la transmisión en el dispositivo

1. Inicia sesión en la interfaz web y abre la página de visualización en directo.
2. Ve a **Streaming Settings** a la derecha.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_ZrIYeGVxqa.png" />

3. Configura los siguientes elementos:

| Parámetro | Descripción |
|---|---|
| Stream Setting Switch | Habilita o deshabilita la transmisión actual |
| Main Stream / Sub-Stream | Selecciona la transmisión que deseas configurar |
| Streaming Protocol | Protocolo de transmisión, por ejemplo, RTSP |
| Authentication Type | Autenticación necesaria para acceder a la transmisión, por ejemplo, sin autenticación |

4. Haz clic en **Apply Settings** para guardar.

La transmisión principal y la secundaria se configuran por separado, por lo que puedes, por ejemplo, enviar la transmisión principal de alta definición a un grabador y la transmisión secundaria de baja tasa de bits a espectadores remotos.

## 2. Obtener la dirección de la transmisión

{/* TODO(verify): document exactly where the RTSP URL (including port and stream path) is shown in the Web UI, and the default port/path for main stream and sub-stream */}

La dirección de la transmisión se basa en la IP del dispositivo: `rtsp://<reCamera_IP>:<port>/<stream path>`. Consulta la página Streaming Settings después de aplicar la configuración para obtener la dirección exacta de cada transmisión.

## 3. Reproducir en un reproductor externo

**VLC**: Media → Open Network Stream → pega la dirección RTSP → Play.

**ffplay** (de FFmpeg):

```bash
ffplay rtsp://<reCamera_IP>:<port>/<stream path>
```

Si habilitaste un tipo de autenticación distinto de «sin autenticación», proporciona las credenciales que solicite el reproductor.
{/* TODO(verify): confirm how credentials are passed in the RTSP URL / player dialog for each supported authentication type */}

**NVR / VMS**: añade la cámara como dispositivo RTSP usando la misma dirección; selecciona la transmisión secundaria si el NVR gestiona muchos canales.

## Solución de problemas

- **No hay imagen en el reproductor**: comprueba que Stream Setting Switch esté activado para la transmisión que estás reproduciendo y que el reproductor esté en la misma red que el dispositivo.
- **Reproducción entrecortada por Wi-Fi**: cambia a la transmisión secundaria o reduce la tasa de bits de la transmisión principal en [Configuración básica](/es/recamera_pro_image_quality/).
- **La transmisión funciona en la vista previa del navegador, pero no externamente**: comprueba Authentication Type y los controles de acceso a la red (consulta [Red, hora y control de acceso](/es/recamera_pro_device_info/)).

## Páginas relacionadas

- [Calidad de imagen y poca luz](/es/recamera_pro_image_quality/) (parámetros de codificación por transmisión)
- [Configurar la grabación de eventos](/es/recamera_pro_record_settings/)

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diferentes tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
