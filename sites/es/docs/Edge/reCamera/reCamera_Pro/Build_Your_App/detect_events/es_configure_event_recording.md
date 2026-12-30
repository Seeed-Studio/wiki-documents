---
description: Configura la grabación activada por eventos en reCamera Pro mediante detección por IA, temporizadores programados, GPIO, puerto serie, HTTPS, bucle o eventos de sonido.
title: Configurar la grabación de eventos
keywords:
  - reCamera
  - reCamera Pro
  - grabación
  - activación por eventos
  - GPIO
  - activación por IA
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_record_settings
sku: 10003420
sidebar_position: 2
sidebar_label: 'Grabar eventos en un área seleccionada o según un horario'
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/es/recamera_pro_record_settings/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# Configurar la grabación de eventos

reCamera Pro admite la grabación de vídeo activada por reglas. En la interfaz web, haz clic en **Recording Settings** en el menú de la izquierda y, después, en **Recording Configuration**.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_gejZVIuI5B.png" />

La página tiene cuatro módulos:

- **Recording Configuration** — reglas de activación, formato de vídeo y horario de grabación
- **Storage Management** — espacio de almacenamiento del dispositivo
- **File Preview** — archivos de vídeo grabados
- **Schedule Management** — períodos de vigencia de las reglas de grabación

## Formato de grabación

| Parámetro | Descripción |
|---|---|
| Formato de grabación | MP4 (vídeo), datos de imagen JPG o datos de imagen originales RAW |

Cuando se selecciona MP4, cada grabación tiene una duración fija de 1 minuto.

## Métodos de activación

En la página de configuración de grabación, cada método de activación tiene los botones **Configure** y **Apply**. Haz clic en **Configure** para establecer los parámetros y, después, en **Apply** para activarlo. El estado en la parte superior muestra el método de activación activo en ese momento, por ejemplo, "Current: Sound Event Trigger".

### Activación por inferencia de IA

Activa automáticamente la grabación cuando los resultados de reconocimiento del modelo de IA cumplen tus condiciones.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_TmHQB024iW.png" />

| Elemento de configuración | Descripción |
|---|---|
| Tarea de inferencia | Selecciona la tarea de inferencia de IA que activará la grabación |
| Rango de confianza | Rango del umbral de confianza para los resultados de reconocimiento de IA |
| Filtro de categorías | Categorías objetivo que activarán la grabación (por ejemplo, persona, vehículo o casco de seguridad) |
| Área de activación | Región poligonal de la pantalla para la activación; de forma predeterminada abarca todo el fotograma |

{/* TODO(verify): confirm whether multiple trigger methods can be active simultaneously or are mutually exclusive */}

### Activación programada

Activa la grabación a intervalos de tiempo fijos.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_uzhd2b91Fx.png" />

| Elemento de configuración | Descripción |
|---|---|
| Intervalo de activación | Intervalo de tiempo en segundos |

:::note
La **activación programada** inicia la grabación a intervalos fijos. **Schedule Management** (a continuación) controla *cuándo* se permite que se active cualquier método. Son funciones independientes.
:::

### Activación por GPIO

Activa la grabación mediante señales de hardware externo.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_tLth7eTsfP.png" />

| Elemento de configuración | Descripción |
|---|---|
| Nombre del pin GPIO | Selecciona el pin GPIO |
| Estado del pin | Estado predeterminado del pin, por ejemplo, flotante |
| Señal de activación | Nivel de activación, por ejemplo, nivel alto |
| Duración del antirrebote | Tiempo de antirrebote en milisegundos |

Adecuado para la integración con sensores externos, botones, contactos magnéticos de puertas, sensores PIR o relés.

### Activación por puerto serie

Activa la grabación mediante comandos serie.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_RS8p10rmUL.png" />

| Elemento de configuración | Descripción |
|---|---|
| Nombre del puerto serie | Puerto serie en el que se escuchará, por ejemplo, ttyS4 |
| Comando de activación | Comando serie para activar la grabación |

Adecuado para la integración con controladores externos, MCU o equipos industriales.

### Activación por HTTPS

Activa la grabación mediante solicitudes de red. La página muestra la dirección de activación HTTPS a la que pueden llamar los sistemas externos.

Adecuado para la integración con plataformas de terceros, sistemas de alarma o scripts de automatización.

{/* TODO(verify): document the exact HTTPS trigger URL format, authentication method, and request body schema */}

### Activación en bucle

Grabación continua o cíclica para la supervisión durante todo el día o la adquisición continua de datos.

### Activación por evento de sonido

Activa la grabación en función de los eventos de audio reconocidos por el modelo de sonido.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_7a3c7kZ2np.png" />

| Elemento de configuración | Descripción |
|---|---|
| Filtro de categorías de sonido | Categorías de sonido que activarán la grabación |
| Ventana de actividad continua | Duración requerida de la actividad continua (ms) |
| Rango de confianza | Umbral de confianza para el reconocimiento de sonido |

Para entrenar modelos de sonido personalizados, consulta [Entrenar un modelo de sonido](/es/recamera_pro_acoustic_lab_usage/).

## Gestión de horarios

Establece los períodos de vigencia de las reglas de grabación mediante un horario semanal (cuadrícula de días × horas). Haz clic en las celdas o arrastra el cursor sobre ellas para seleccionar períodos.

| Acceso rápido | Descripción |
|---|---|
| Días laborables (9:00 – 18:00) | Horario laboral diurno |
| Noche (18:00 – 6:00) | Grabación nocturna |
| Todo el día (24 horas) | Grabación durante todo el día |
| Borrar | Borra los períodos seleccionados |

## Páginas relacionadas

- [Buscar grabaciones y almacenamiento](/es/recamera_pro_storage/)
- [Entrenar un modelo de sonido](/es/recamera_pro_acoustic_lab_usage/)
- [Activar la captura mediante sonido](/es/recamera_pro_sound_trigger/)
- [Activar la captura desde dispositivos externos](/es/recamera_pro_uart_usage/)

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
