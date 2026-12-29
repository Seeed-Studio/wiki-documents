---
description: Implementa un modelo de sonido entrenado y configura activadores de eventos sonoros en reCamera Pro para capturar fotos o grabaciones automáticamente.
title: Activar la captura mediante sonido
keywords:
  - reCamera
  - reCamera Pro
  - activación por sonido
  - laboratorio acústico
  - grabación
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_sound_trigger
sku: 10003420
sidebar_position: 2
sidebar_label: 'Activar una captura o grabación mediante sonido'
last_update:
  date: 12/28/2026
  author: sizhaozhou
url: https://wiki.seeedstudio.com/es/recamera_pro_sound_trigger/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# Activar la captura mediante sonido

Después de entrenar un modelo de sonido (consulta [Entrenar un modelo de sonido](/es/recamera_pro_acoustic_lab_usage/)), impleméntalo y configura activadores de eventos sonoros para capturar fotos o grabaciones automáticamente cuando se detecten sonidos específicos.

## Implementar el modelo

1. En Acoustic Lab, busca la opción **Deploy** en la parte inferior de la interfaz.
2. En la lista **MODELS**, selecciona el modelo entrenado e impleméntalo.

<div align="left"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Acoustic_Lab_Usage/reCamera-PRO_Voice_Model_Deploy.png" /></div>

## Configurar el activador de eventos sonoros

1. Vuelve a la interfaz principal de la interfaz web → **Record Settings** → **Recording Configuration**.
2. Busca la opción **Sound Event Trigger** y haz clic en **Configure**.
3. Selecciona las categorías de sonido que deseas que activen la grabación.
4. Haz clic en **Confirm** para aplicar los cambios.

<div align="left"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Acoustic_Lab_Usage/reCamera-PRO_Voice_Choice_Trigger.png" /></div>

### Elementos de configuración

| Elemento de configuración | Descripción |
|---|---|
| Filtro de categorías de sonido | Categorías de sonido que activan la grabación |
| Ventana de actividad continua | Duración requerida de la actividad continua (ms) |
| Rango de confianza | Umbral de confianza para el reconocimiento de sonido |

{/* TODO(verify): confirm default confidence threshold and whether continuous activity window is required or optional */}

## Casos de uso habituales

- Detección de sonidos anómalos (rotura de cristales, alarmas, fallos de maquinaria)
- Activación mediante comandos de voz (p. ej., "ayuda", "detente")
- Reconocimiento de sonidos del estado de los equipos
- Monitorización ambiental

## Páginas relacionadas

- [Entrenar un modelo de sonido](/es/recamera_pro_acoustic_lab_usage/)
- [Configurar la grabación de eventos](/es/recamera_pro_record_settings/)
- [Encontrar grabaciones y almacenamiento](/es/recamera_pro_storage/)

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
