---
description: Recopila muestras de sonido, entrena un modelo personalizado de clasificación de sonidos en reCamera Pro o SenseCraft y despliégalo para activar eventos mediante sonidos.
title: Entrenar un modelo de sonido
keywords:
  - reCamera
  - reCamera Pro
  - Acoustic Lab
  - modelo de sonido
  - entrenamiento
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_acoustic_lab_usage
sku: 10003420
sidebar_position: 1
sidebar_label: 'Entrena tu primer modelo de sonido con Acoustic Lab'
last_update:
  date: 12/28/2026
  author: sizhaozhou
url: https://wiki.seeedstudio.com/es/recamera_pro_acoustic_lab_usage/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# Entrenar un modelo de sonido

reCamera Pro incluye una plataforma local de entrenamiento de sonido llamada **Acoustic Lab**. Puedes recopilar muestras de sonidos ambientales, entrenar modelos de sonido personalizados y desplegarlos para activar eventos mediante sonidos, todo en el dispositivo y sin conexión a Internet.

## Acceso a Acoustic Lab

1. Haz clic en **Record Settings** en la interfaz web.
2. Haz clic en **Recording Configuration**.
3. Debajo del botón **Sound Event Trigger**, haz clic en **Open Acoustic Lab**.

<div align="left"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Acoustic_Lab_Usage/reCamera-PRO_Acoustic_Lab_Enter.png" /></div>

## Descripción general de la interfaz

La interfaz principal de Acoustic Lab incluye:

1. **Espectrograma de audio en tiempo real** — espectro de frecuencias del audio actual
2. **Clasificación de confianza en tiempo real** — clasificación de confianza de los sonidos actuales
3. **Configuración del micrófono** — fuente de entrada y número de canales
4. **Frecuencia de muestreo de audio** — menor = respuesta más rápida, más recursos
5. **Precisión de visualización de la clasificación de confianza** — precisión numérica
6. **Información de estado** — tiempo de ejecución del algoritmo + número de modelos de sonido en el espacio de trabajo

<div align="left"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Acoustic_Lab_Usage/reCamera-PRO_AcousticsLab_Introuce.png" /></div>

## Entrenamiento local

### 1. Adquisición de audio

1. Haz clic en **Workspace** y luego en **New workspace**. Asígnale un nombre y haz clic en **Create**.
2. En el área **Dataset**, recopila primero ruido de fondo (recomendado: 20 segundos). Haz clic en **Background Noise** → **Record**. El menú desplegable permite seleccionar la fuente de entrada del micrófono; la opción predeterminada es el audio del dispositivo.

<div align="left"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Acoustic_Lab_Usage/reCamera-PRO_Background_Noise_Start.png" /></div>

3. Después de grabar, haz clic en **Stop** y luego en **Slice** para dividir el ruido de fondo en segmentos de 1 segundo:
   - (1) Recortar desde el principio
   - (2) Recortar desde el final
   - (3) Dividir la muestra
   - (4) Área de visualización de las muestras divididas

<div align="left"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Acoustic_Lab_Usage/reCamera-PRO_Background_Noise_Slice.png" /></div>

4. Haz clic en **Add category** para añadir una categoría de sonido y asignarle un nombre.
5. Haz clic en **Record** para grabar muestras de sonido (recomendado: 10 segundos). Divídelas de la misma manera.

<div align="left"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Acoustic_Lab_Usage/reCamera-PRO_Voice_Slice.png" /></div>

### 2. Iniciar el entrenamiento

1. Haz clic en **Hyperparameter** para revisar los parámetros de entrenamiento (mantén los valores predeterminados salvo que tengas necesidades específicas).
2. Haz clic en **Train model** para comenzar.

<div align="left"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Acoustic_Lab_Usage/reCamera-PRO_Train_Model.png" /></div>

## Entrenamiento en SenseCraft

Ve a la plataforma de [entrenamiento de modelos de SenseCraft](https://sensecraft.seeed.cc/ai/training) y haz clic en **Audio Classification Detection**.

### 1. Seleccionar la fuente de entrada de audio

Hay varias fuentes de entrada disponibles. La opción predeterminada es el audio del ordenador.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Acoustic_Lab_Usage/reCamera-PRO_Voice_SenseCraft_Source.png" /></div>

:::warning
SenseCraft aún no admite la entrada de audio del dispositivo, lo que puede afectar a la precisión del reconocimiento del modelo después del despliegue. Consulta [Precisión del modelo de SenseCraft](#precisión-del-modelo-de-SenseCraft) a continuación.
:::

### 2. Recopilar ruido de fondo

Recopila al menos 20 segundos de ruido ambiental de fondo. Haz clic en **Collect Training Data**.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Acoustic_Lab_Usage/reCamera-Pro_Voice_Noice_Capture.png" /></div>

### 3. Recopilar muestras de sonido

Establece la duración de cada segmento de audio (valor predeterminado: 2 segundos).

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Acoustic_Lab_Usage/reCamera-Pro_Sample_Set_data.png" /></div>

### 4. Entrenar

Haz clic en **Train Model**.

## Desplegar el modelo

1. En Acoustic Lab, busca la opción **Deploy** en la parte inferior. En la lista **MODELS**, selecciona el modelo entrenado y despliégalo.

<div align="left"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Acoustic_Lab_Usage/reCamera-PRO_Voice_Model_Deploy.png" /></div>

2. Vuelve a la interfaz principal de la interfaz web → **Record Settings** → **Sound Event Trigger** → **Configuration**.
3. Selecciona la categoría de sonido entrenada y haz clic en **Confirm**.

<div align="left"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Acoustic_Lab_Usage/reCamera-PRO_Voice_Choice_Trigger.png" /></div>

## Solución de problemas

### No se encuentra el modelo entrenado en la lista de despliegue
- Confirma que el entrenamiento haya finalizado y que se haya generado un archivo de modelo.
- Comprueba que estés en el mismo espacio de trabajo utilizado durante el entrenamiento.
- Actualiza la página de Acoustic Lab.

### El activador de sonido es poco sensible o se activa por error
- Vuelve a recopilar al menos 20 segundos de ruido de fondo.
- Ajusta el umbral de confianza en los hiperparámetros.
- Confirma la fuente de entrada del micrófono y la configuración de canales.

### La precisión del modelo de SenseCraft disminuye después del despliegue {#sensecraft-model-accuracy}

Las características de audio del entrenamiento en SenseCraft difieren de las de la inferencia en el dispositivo. Para optimizar el modelo:

1. Al desplegar en SenseCraft, marca la opción para incluir el conjunto de datos.
2. Abre el espacio de trabajo en el dispositivo. Según los resultados reales de detección, añade al menos 5 segundos de grabaciones del micrófono del dispositivo:
   - **A.** Reconocimiento erróneo de sonidos no deseados → graba ese sonido como ruido de fondo y añade segmentos.
   - **B.** Reconocimiento erróneo de sonidos objetivo → graba ese sonido en la categoría objetivo y añade segmentos.
3. Vuelve a entrenar en el dispositivo y cambia al nuevo modelo.

{/* TODO(verify): confirm whether local training supports multi-category models and maximum number of categories per model */}

## Páginas relacionadas

- [Activar la captura mediante sonido](/es/recamera_pro_sound_trigger/)
- [Configurar la grabación de eventos](/es/recamera_pro_record_settings/)

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintos tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
