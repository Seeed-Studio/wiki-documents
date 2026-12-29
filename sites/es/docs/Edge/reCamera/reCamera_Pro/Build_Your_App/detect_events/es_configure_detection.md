---
description: Elige qué modelo de IA ejecutar, configura las clases de detección, establece los umbrales de confianza e IOU, controla la frecuencia de inferencia y supervisa los resultados en tiempo real en reCamera Pro.
title: 'Configurar la detección: clases, umbrales y frecuencia'
keywords:
  - reCamera
  - reCamera Pro
  - inferencia de IA
  - detección
  - confianza
  - IOU
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_ai_inference
sku: 10003420
sidebar_position: 1
sidebar_label: 'Configurar las clases de detección y la confianza'
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/es/recamera_pro_ai_inference/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# Configurar la detección: clases, umbrales y frecuencia

reCamera Pro incorpora una página de gestión de inferencia de IA en la interfaz web. Puedes gestionar, cargar y convertir modelos, configurar parámetros de inferencia y supervisar los resultados en tiempo real, todo sin usar la línea de comandos.

Después de iniciar sesión, haz clic en **AI Inference** en el menú de la izquierda.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_YJH8NuV7ED.png" />

## Descripción general de las funciones

La página AI Inference contiene estos módulos:

- **Model Management** — ver, configurar, eliminar o cargar archivos de modelos
- **SenseCraft Model Conversion** — convertir modelos ONNX a RKNN
- **Inference Configuration** — seleccionar el modelo en ejecución, activar o desactivar la inferencia y establecer su frecuencia
- **Real-time Inference Monitoring** — ver los resultados del modelo mientras se ejecuta
- **Inference Output Configuration** — enviar resultados a sistemas externos mediante HTTP, MQTT o UART

## Gestión de modelos

El área Model Management enumera los modelos integrados o cargados en el dispositivo. Campos habituales:

| Campo | Descripción |
|---|---|
| Model File | Nombre del archivo en el dispositivo |
| Model Name | Nombre mostrado |
| Framework | Entorno de ejecución, por ejemplo, RKNN |
| Algorithm | Tipo de algoritmo, por ejemplo, YOLO o nanodet |
| Type | Tipo de tarea, por ejemplo, detección |
| Version | Versión del modelo |
| Size | Tamaño del archivo |
| Operations | Configurar o eliminar |

reCamera Pro admite modelos de detección integrados y modelos personalizados cargados por el usuario. Para la detección de objetos, puedes elegir modelos para detectar personas, cascos de seguridad, vehículos o supervisar la seguridad en obras, entre otros.

### Cargar un modelo

Haz clic en **Upload Model** para cargar archivos de modelos locales. La ventana de carga permite arrastrar y soltar archivos o seleccionarlos manualmente.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_NzrWUUba84.png" />

Actualmente, la página permite cargar archivos de modelos RKNN. Una vez cargado, el modelo aparece en Model Management, donde puedes configurar su nombre, categorías y parámetros de posprocesamiento.

### Configurar un modelo

Cada modelo tiene una página **Configure** para la información básica, las categorías de detección y los parámetros de posprocesamiento.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_fakpGBUpzn.png" />

| Elemento de configuración | Descripción |
|---|---|
| Model Name | Nombre mostrado |
| Framework | Entorno de ejecución, por ejemplo, RKNN |
| Version | Versión del modelo |
| Type | Tipo de tarea, por ejemplo, detección de objetos |
| Algorithm | Algoritmo, por ejemplo, YOLOv5 |
| Author | Información del autor |
| Description | Descripción del modelo |
| Detection Categories | Nombres de las categorías de salida del modelo |
| Post-processing Configuration | IOU, Confidence, max_obj |

Las categorías de detección se pueden añadir manualmente o importar en bloque desde un archivo TXT. Una vez configuradas, los resultados de inferencia se muestran y se envían utilizando los nombres de tus categorías.

Los **parámetros de posprocesamiento** controlan cómo se filtran los resultados de detección:

| Parámetro | Descripción |
|---|---|
| IOU | Umbral de intersección sobre unión para la supresión de no máximos de los cuadros delimitadores |
| Confidence | Umbral de confianza para la detección de objetos |
| max_obj | Número máximo de objetos emitidos por fotograma |

Una confianza menor produce más detecciones y más falsos positivos. Un IOU mayor produce menos cuadros duplicados. Ajusta estos valores según la escena.

{/* TODO(verify): document recommended confidence/IOU ranges for common scenarios, and confirm max_obj upper limit on production firmware */}

Haz clic en **Save** para aplicar los cambios.

## Configuración de inferencia

El área Inference Configuration controla si la inferencia de IA está en ejecución y qué modelo está activo.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_PaSSqyKuWi.png" />

| Parámetro | Descripción |
|---|---|
| Inference Enable | Activar o desactivar la inferencia de IA |
| Running Model | Seleccionar el modelo que se ejecutará |
| Inference Frequency (FPS) | Número de fotogramas por segundo en los que se ejecuta la inferencia |
| Inference Status | Indica si la tarea de inferencia está en ejecución |
| Real-time Inference FPS | Frecuencia real de fotogramas de inferencia |

Selecciona un modelo, establece la frecuencia de inferencia con el control deslizante y haz clic en **Save Configuration**. A la derecha se muestran el estado actual (por ejemplo, **Running**) y los FPS reales.

{/* TODO(verify): confirm maximum supported inference frequency and behavior when FPS exceeds model throughput */}

## Supervisión de inferencia en tiempo real

La página proporciona un registro en tiempo real de los resultados de inferencia para depurar las coordenadas de los cuadros delimitadores, los identificadores de clase, las puntuaciones de confianza y las marcas de tiempo.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_VulyBOkn3D.png" />

| Campo | Descripción |
|---|---|
| timestamp | Marca de tiempo del resultado de inferencia |
| task_type | Tipo de tarea actual |
| class_id | Identificador de la clase detectada |
| class_name | Nombre de la clase detectada |
| score | Confianza de la detección |
| bbox | Coordenadas del cuadro delimitador |
| detection_count | Número de objetos detectados en el fotograma actual |

El área de supervisión permite desactivar, pausar y borrar el registro.

## Conectar la detección con la grabación y la salida

Una vez configurada la detección, puedes utilizar los resultados de inferencia para:

- **Activar grabaciones** — consulta [Configurar la grabación de eventos](/es/recamera_pro_record_settings/) (activación por inferencia de IA)
- **Enviar resultados mediante MQTT** — consulta [Enviar resultados de detección mediante MQTT](/es/recamera_pro_mqtt/)
- **Enviar resultados mediante HTTP o UART** — consulta [Enviar resultados de detección mediante HTTP/UART](/es/recamera_pro_http_uart/)

## Páginas relacionadas

- [Cargar y configurar un modelo RKNN](/es/recamera_pro_rknn_upload/)
- [Conversión de ONNX a RKNN con SenseCraft](/es/recamera_pro_sensecraft/)
- [Calidad de imagen y poca luz](/es/recamera_pro_image_quality/)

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
