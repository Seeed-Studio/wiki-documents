---
description: Superpón el nombre del canal, la fecha y hora y el número de serie en el vídeo (OSD), y oculta áreas sensibles con máscaras de privacidad en reCamera Pro.
title: Superposiciones OSD y máscaras de privacidad
keywords:
  - reCamera
  - reCamera Pro
  - OSD
  - máscara de privacidad
  - enmascaramiento de imagen
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_osd_masks
sku: 10003420
sidebar_position: 3
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/es/recamera_pro_osd_masks/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# Superposiciones OSD y máscaras de privacidad

Ambas funciones se configuran desde la página de visualización en directo de la interfaz web: **OSD Settings** añade superposiciones de texto al vídeo e **Image Masking** oculta áreas sensibles.

## Configuración de OSD

La **OSD (visualización en pantalla)** superpone información como el nombre del canal, la fecha y hora y el número de serie del dispositivo en la señal de vídeo; resulta útil para la vigilancia, la revisión de grabaciones y la identificación de dispositivos.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_bdTuIGi3cp.jpg" />

| Elemento de configuración | Descripción |
|---|---|
| Tamaño de fuente | Tamaño del texto OSD |
| Color de fuente | Color del texto OSD |
| Modo de color | Modo de color de OSD, con una opción de color personalizado |
| Superposición del nombre del canal | Muestra el nombre del canal en pantalla |
| Nombre del canal | Nombre personalizado del canal, p. ej., Cámara 01 |
| Coordenadas del nombre del canal | Ubicación del nombre del canal en pantalla |
| Superposición de fecha y hora | Muestra la fecha y hora en pantalla |
| Formato de fecha | Formato de visualización de la fecha |
| Formato de hora | Formato de visualización de la hora, p. ej., 24 horas |
| Mostrar día de la semana | Indica si se muestra el día de la semana |
| Coordenadas de fecha y hora | Ubicación de la fecha y hora en pantalla |
| Superposición del número de serie | Indica si se muestra el número de serie del dispositivo |

Las posiciones de OSD utilizan coordenadas relativas, por lo que puedes colocar el texto en cualquier lugar permitido por la disposición o simplemente **arrastrar el texto** hasta la posición que prefieras en la vista previa.

Después de configurar los parámetros de OSD, haz clic en **Save Settings** para aplicarlos.

## Enmascaramiento de imagen (máscaras de privacidad)

**Image Masking** configura áreas de máscara de privacidad que ocultan partes sensibles de la escena, de modo que la información privada nunca aparece en las vistas previas en directo, las grabaciones ni las transmisiones.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_wj02u6saTl.jpg" />

Puedes añadir máscaras manualmente o dejar que la interfaz web las dibuje automáticamente. Después de añadirlas, guarda la configuración: el efecto se muestra inmediatamente en la vista previa.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_NtmxY1TDqE.png" />

Situaciones habituales:

- Ocultar información sensible en áreas de oficina
- Ocultar áreas privadas como viviendas, números de puerta y pantallas
- Cumplir los requisitos de protección de la privacidad en vídeo en espacios públicos o compartidos

## Verificar el resultado

Después de guardar, comprueba los dos destinos posibles de la imagen:

1. **Vista previa en directo**: confirma que el texto OSD sea legible y que las máscaras cubran por completo las áreas previstas con la resolución actual.
2. **Grabaciones y transmisiones**: toma una foto, realiza una grabación breve y, si está habilitada, visualiza la transmisión RTSP para confirmar que las superposiciones y máscaras estén integradas en la salida y no solo se muestren en el navegador.

{/* TODO(verify): confirmar si las máscaras de privacidad y OSD se aplican de forma idéntica a las instantáneas, las grabaciones de eventos y la salida RTSP en el firmware de producción, y si las máscaras afectan a la detección por IA en las áreas enmascaradas */}

## Páginas relacionadas

- [Vista previa, captura y grabación manual](/es/recamera_pro_live_preview/)
- [Calidad de imagen y poca luz](/es/recamera_pro_image_quality/)
- [Configurar la detección: clases, umbrales y frecuencia](/es/recamera_pro_ai_inference/)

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
