---
description: Conecta la reCamera Pro a Frigate
title: Conectar reCamera Pro a Frigate
keywords:
  - IA en el borde
  - reCamera
  - Frigate
image: https://files.seeedstudio.com/wiki/reCamera/recamera_banner.webp
slug: /recamera_pro_frigate
sidebar_position: 5
last_update:
  date: 12/28/2026
  author: yylin
createdAt: 2026-10-22T00:00:00.000Z
updatedAt: '2026-10-23'
url: https://wiki.seeedstudio.com/es/recamera_pro_frigate/
---

# Integrar reCamera Pro en Frigate

Frigate es una plataforma de NVR y análisis de vídeo de código abierto que puede recibir transmisiones de vídeo RTSP estándar para la detección de objetos, la grabación y las alertas. La reCamera Pro puede publicar una transmisión RTSP directamente desde su interfaz web, por lo que integrarla con Frigate solo requiere dos pasos: habilitar la transmisión RTSP en la reCamera Pro y añadirla como cámara en Frigate.

:::tip
Esta guía se aplica a la **reCamera Pro**. La reCamera 2002 Serie utiliza un método de conexión diferente; consulta la documentación de conexión de reCamera 2002.
:::

La integración completa consta de dos pasos:

1. Habilitar la transmisión RTSP en la interfaz web de la reCamera Pro;
2. Añadir esa transmisión RTSP como cámara en la interfaz web de Frigate.

## Requisitos previos

- Un dispositivo reCamera Pro encendido y conectado a tu red local, cuya dirección IP conozcas (esta guía utiliza `192.168.3.207` como ejemplo).
- Las credenciales de acceso a la interfaz web del dispositivo (nombre de usuario predeterminado `admin`; la contraseña es la configurada en el dispositivo, `recamera.1` en esta guía).
- Un equipo en la misma red local con Frigate instalado (una implementación con Docker es suficiente) y cuya interfaz web sea accesible.
- Un ordenador con `ffprobe` / `ffplay` o VLC instalado, para verificar la transmisión (opcional).

## Habilitar la transmisión RTSP en la reCamera Pro

1. Abre la interfaz web de la reCamera Pro en un navegador, por ejemplo, `https://192.168.42.1/`, e inicia sesión con el nombre de usuario y la contraseña del dispositivo.
2. Abre **Live View** desde el menú de navegación de la izquierda.
3. En el panel de configuración de la derecha, selecciona la pestaña **Stream Settings**.
4. Activa el interruptor **Streaming Settings**. El panel mostrará el protocolo de transmisión (**RTSP**), la **Stream URL** y las credenciales de **Authentication**. Conserva los valores predeterminados o ajústalos y, a continuación, haz clic en **Apply Settings**.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/pro_stream_settings.png" alt="reCamera Pro Development Skill workflow" /></div>

5. Copia la **Stream URL** que aparece en el panel; esta es la dirección de la que Frigate recibirá la transmisión. Con la configuración predeterminada es:

```
rtsp://admin:admin@<device-ip>:554/main
```

:::note
El nombre de usuario y la contraseña RTSP del panel Stream Settings son independientes de las credenciales de acceso a la interfaz web. En esta guía, la interfaz web utiliza `admin` / `recamera.1`, mientras que la transmisión RTSP utiliza `admin` / `admin`. Si cambias aquí las credenciales RTSP, utiliza los nuevos valores en Frigate.
:::

La reCamera Pro ofrece dos transmisiones:

| Transmisión | URL | Formato predeterminado |
| --- | --- | --- |
| Principal | `rtsp://<user>:<password>@<device-ip>:554/main` | 3840x2160 (4K) a 30 fps, H.264, audio G.711A |
| Secundaria | `rtsp://<user>:<password>@<device-ip>:554/sub` | 640x480, H.265 |

Para Frigate, la transmisión principal es la opción adecuada: úsala tanto para la detección como para la grabación. Verifícala desde un ordenador antes de configurar Frigate:

```bash
# Inspect codec / resolution / frame rate
ffprobe -rtsp_transport tcp "rtsp://admin:admin@192.168.3.207:554/main"

# Play it directly
ffplay  -rtsp_transport tcp "rtsp://admin:admin@192.168.3.207:554/main"
```

Deberías ver una transmisión de vídeo `h264`, `3840x2160`, a 30 fps, junto con una pista de audio `pcm_alaw`.

## Añadir la cámara en la interfaz de Frigate

1. Abre la interfaz web de Frigate e inicia sesión. Si aún no hay cámaras configuradas, el panel muestra "No Cameras Configured"; haz clic en **Add Camera** para abrir el asistente. También puedes acceder desde **Settings → Global configuration → Camera management** y hacer clic en **Add New Camera**.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_no_camera.png" alt="reCamera Pro Development Skill workflow" /></div>

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_camera_management.png" alt="reCamera Pro Development Skill workflow" /></div>

2. En el asistente "Add Camera", introduce un nombre para la cámara y la IP del dispositivo. En **Stream Detection Method**, elige **Manual selection**, establece **Camera Brand** en **Other** y pega la URL de la transmisión principal de la reCamera Pro (incluidas las credenciales RTSP) en **Custom Stream URL**.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_add_camera_rtsp.png" alt="reCamera Pro Development Skill workflow" /></div>

3. Haz clic en **Continue**. Frigate se conecta a la dirección y prueba la transmisión. Si la prueba se realiza correctamente, muestra un fotograma junto con la resolución, la frecuencia de fotogramas, el códec y el audio (3840x2160, 30 FPS, h264, pcm_alaw); confirma y vuelve a hacer clic en **Continue**.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_stream_test_ok.png" alt="reCamera Pro Development Skill workflow" /></div>

4. En la página de configuración de la transmisión, habilita las funciones que necesites para esta transmisión: activa **detect** (detección de objetos) y **record** (grabación). Deja **audio** desactivado (consulta la nota siguiente). Después, haz clic en **Next**.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_stream_roles.png" alt="reCamera Pro Development Skill workflow" /></div>

5. El último paso valida la transmisión antes de guardarla. Muestra el ancho de banda estimado (unos 3,4 GB por hora para la transmisión principal 4K) y dos avisos que puedes aceptar sin problema:
   - *Se requiere el códec de audio AAC para admitir audio en las grabaciones*: la transmisión principal de la Pro incluye audio G.711A (`pcm_alaw`), que Frigate no puede almacenar en las grabaciones. Como la función **audio** está desactivada, las grabaciones simplemente no contienen sonido; nada más se ve afectado.
   - *Una resolución de 3840x2160 puede aumentar el uso de recursos*: es lo esperado para una transmisión 4K. La detección se ejecuta sobre un fotograma reducido a 1280x720 (consulta más abajo), y la decodificación acelerada por hardware mantiene moderada la carga del equipo.

   Cuando el estado indique **Connected**, haz clic en **Save New Camera**.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_stream_validate.png" alt="reCamera Pro Development Skill workflow" /></div>

6. Después de guardar, la cámara aparece en la lista de gestión de cámaras con el estado **On**.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_camera_saved.png" alt="reCamera Pro Development Skill workflow" /></div>

7. Vuelve al panel para ver la imagen en directo de la reCamera Pro; Frigate ahora ejecuta la detección de objetos y la grabación en esta transmisión.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_live_view.png" alt="reCamera Pro Development Skill workflow" /></div>

### Opcional: ajustar los parámetros de detección

En **Settings → Camera configuration → `<camera name>` → Object detection** puedes ajustar la resolución y la frecuencia de fotogramas de detección. La Pro emite en 4K, pero la detección no necesita la resolución completa: mantener los valores predeterminados de 1280x720 a 5 fps proporciona una detección estable en la mayoría de las escenas y mantiene bajo el uso de CPU / GPU del equipo.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_camera_detect_settings.png" alt="reCamera Pro Development Skill workflow" /></div>

:::tip
Si tu equipo tiene dificultades para decodificar 4K, reduce la resolución de la transmisión principal en la interfaz web de la reCamera Pro (Live View → Basic Settings), o añade la transmisión secundaria (`rtsp://<user>:<password>@<device-ip>:554/sub`) como una segunda entrada dedicada a la función **detect**, manteniendo la transmisión principal para **record**.
:::

Los pasos anteriores en la interfaz equivalen a escribir lo siguiente en `config.yaml`, que los usuarios familiarizados con el archivo de configuración pueden editar directamente:

```yaml
go2rtc:
  streams:
    recamera_pro:
      - rtsp://admin:admin@192.168.3.207:554/main

cameras:
  recamera_pro:
    enabled: true
    ffmpeg:
      inputs:
        - path: rtsp://admin:admin@192.168.3.207:554/main
          roles:
            - detect
            - record
    detect:
      width: 1280
      height: 720
```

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
