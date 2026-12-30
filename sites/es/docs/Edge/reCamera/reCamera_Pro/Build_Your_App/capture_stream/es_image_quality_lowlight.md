---
description: Configura la codificación del flujo principal y del flujo secundario, y ajusta el brillo, la exposición y el cambio entre día y noche para obtener una imagen utilizable con poca luz en reCamera Pro.
title: Calidad de imagen y poca luz
keywords:
  - reCamera
  - reCamera Pro
  - calidad de imagen
  - poca luz
  - exposición
  - día y noche
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_image_quality
sku: 10003420
sidebar_position: 2
sidebar_label: 'Ajustar la calidad de imagen y probar la captura con poca luz'
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/es/recamera_pro_image_quality/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# Calidad de imagen y poca luz

Usa la interfaz web para ajustar cómo reCamera Pro codifica el vídeo y cómo se ve la imagen, incluido su comportamiento con poca luz y durante el día y la noche. Todos los ajustes están en la página de visualización en directo: la ventana de vista previa está a la izquierda y el área de configuración, a la derecha.

## Ajustes básicos: codificación de vídeo

En **Basic Settings** puedes configurar por separado los parámetros de codificación del flujo principal y del flujo secundario.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_5SsPulbjjc.jpg" />

| Parámetro | Descripción |
|---|---|
| Resolución | Resolución de salida de vídeo, por ejemplo, 1920×1080 (1080P) |
| Formato de codificación | Códec de vídeo, por ejemplo, H.264 |
| Frecuencia de fotogramas (FPS) | Frecuencia de fotogramas del vídeo, por ejemplo, 30 FPS |
| GOP | Intervalo de fotogramas clave: frecuencia con la que se generan |
| Modo de control de tasa de bits | Método de control de la tasa de bits, por ejemplo, VBR (tasa de bits variable) |
| Tasa de bits máxima | Tasa de bits máxima del flujo de vídeo, en Kbps |
| Calidad de la tasa de bits | Nivel de calidad de codificación |

Elige qué flujo configurar según tu caso de uso:

- **Flujo principal**: vista previa de alta definición, almacenamiento de vídeo y análisis con IA.
- **Flujo secundario**: vista previa con bajo ancho de banda, visualización remota o acceso multicanal.

Después de realizar cualquier cambio, haz clic en **Save Video Settings** para aplicarlo. Haz clic en **Reset** para restaurar o volver a introducir los parámetros.

La página también ofrece los interruptores **Audio Settings** y **Audio Storage Settings**, para que puedas activar o desactivar la captura y el almacenamiento de audio según sea necesario.

## Ajustes de visualización: orientación y día/noche

**Display Settings** ajusta cómo la cámara representa la imagen.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_B1NHc7CXGa.jpg" />

| Parámetro | Descripción |
|---|---|
| Voltear | Refleja o voltea la imagen para adaptarla a la orientación de instalación |
| Girar | Ángulo de rotación, por ejemplo, 0° |
| Estándar de vídeo | Estándar de vídeo, por ejemplo, PAL (50HZ) |

El cambio entre día y noche se configura en la misma página:

| Parámetro | Descripción |
|---|---|
| Modo de cambio | Cómo cambia el modo día/noche, por ejemplo, automáticamente |
| Sensibilidad del umbral de cambio | Sensibilidad al nivel de luz que activa el cambio |
| Tiempo de histéresis del cambio | Retardo antes de volver a cambiar, para evitar cambios frecuentes |

## Ajuste de imagen para poca luz

En el área de ajuste básico de imagen puedes seleccionar un perfil y ajustar:

- Brillo
- Contraste
- Saturación
- Nitidez
- Tono
- Modo de exposición
- Modo de ganancia

Consejos prácticos para poca luz:

1. Configura **Exposure Mode** para que la cámara pueda aumentar el tiempo de exposición en escenas oscuras; vigila el desenfoque de los sujetos en movimiento.
2. Aumenta **Gain** solo lo necesario: una ganancia alta añade ruido, lo que también reduce la precisión de detección de la IA.
3. Usa el cambio **automático** entre día y noche con un umbral moderado y suficiente tiempo de histéresis para instalaciones que funcionan las 24 horas.
4. Vuelve a comprobar la imagen con la iluminación real de la escena (interior, exterior, contraluz, noche) en lugar de evaluarla con la escena de prueba predeterminada.

{/* TODO(verify): añadir un fotograma de muestra a 0,3 lux (sin luz de relleno) capturado con el firmware de producción y confirmar los valores recomendados de exposición y ganancia y la versión mínima de firmware para escenas con poca luz */}

Después de realizar cualquier cambio, haz clic en **Save Display Settings** / **Save Configuration** para aplicarlo.

## Páginas relacionadas

- [Vista previa, captura y grabación manual](/es/recamera_pro_live_preview/)
- [Configurar la detección: clases, umbrales y frecuencia](/es/recamera_pro_ai_inference/)
- [Ver el flujo en un reproductor externo (RTSP)](/es/recamera_pro_rtsp/)

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
