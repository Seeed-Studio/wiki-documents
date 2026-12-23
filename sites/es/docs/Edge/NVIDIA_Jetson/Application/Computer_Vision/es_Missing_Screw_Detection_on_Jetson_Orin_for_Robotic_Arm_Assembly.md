---
title: Detección de tornillos faltantes en Jetson Orin para el ensamblaje de brazos robóticos
description: "Descubre cómo una cámara PoE y NVIDIA Jetson Orin NX comprueban 52 posiciones de tornillos en un brazo robótico mediante estimación de pose, recortes a resolución completa y votación entre fotogramas."
keywords:
  - NVIDIA Jetson Orin NX
  - detección de tornillos faltantes
  - inspección visual industrial
  - TensorRT
  - YOLOv8-Pose
  - reComputer Industrial J4012
tags:
  - Visión por Computador
  - Industrial
  - TensorRT
  - Jetson
  - reComputer
slug: /jetson/industrial-screw-inspection
draft: false
image: https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/assembly-inspection-cover.gif
last_update:
  date: 12/09/2026
  author: zibo
createdAt: '2026-12-08'
updatedAt: '2026-12-08'
url: https://wiki.seeedstudio.com/es/jetson/industrial-screw-inspection/
---

# Detección de tornillos faltantes en Jetson Orin para el ensamblaje de brazos robóticos

<img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/assembly-inspection-cover.gif" alt="Animated inspection screen showing the live SO-ARM, a magnified screw position, and a prompt to tilt the arm for a clearer view." width={960} height={494} style={{display: 'block', maxWidth: '100%', height: 'auto'}} />


## Introducción

Antes de que un brazo robótico SO-ARM blanco salga de nuestro banco de ensamblaje, alguien debe comprobar 52 tornillos pequeños, 26 en cada lado. Bajo las luces intensas del taller, los reflejos en el plástico blanco hacen que sea fácil pasar por alto un tornillo faltante después de revisar decenas de unidades. Una máquina de inspección grande con varias cámaras ocupa demasiado espacio para un banco de producción en lotes pequeños, así que añadimos una cámara PoE y un **reComputer Industrial J4012 equipado con NVIDIA Jetson Orin NX** directamente a la mesa existente.

El operario simplemente coloca el brazo sobre la mesa, deja que el sistema compruebe un lado y le da la vuelta para revisar el otro. En el Jetson, nuestro flujo de **inspección visual asistida por IA** localiza automáticamente cada orificio de tornillo y lo comprueba a resolución completa en varios fotogramas. En las reproducciones de referencia, el primer orificio se confirma en aproximadamente un segundo.

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/operator-workflow-wide.webp">
    <picture>
      <source media="(max-width: 600px)" srcSet="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/operator-workflow-mobile.webp" />
      <img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/operator-workflow-wide.webp" alt="Three views of the SO-ARM inspection: place the arm on the bench, check the first side with a screw close-up, then turn it over. The final panel shows 52/52." width={960} style={{display: 'block', maxWidth: '100%', height: 'auto'}} />
    </picture>
  </a>
</figure>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Industrial-J4012-p-5684.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
  </a>
</div>

## Requisitos previos

- **[reComputer Industrial](https://www.seeedstudio.com/reComputer-Industrial-J4012-p-5684.html)** con JetPack 6.2.1 (la versión utilizada en este caso)
- Una cámara industrial PoE
- Un monitor HDMI para la interfaz de inspección en directo

## Conexión del hardware
:::note
`LAN1` en reComputer Industrial proporciona alimentación PoE nativa y vídeo a través de un único cable Ethernet, mientras que `LAN2` se conecta a la red local.
:::

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/hardware-connections.webp"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/hardware-connections.webp" alt="SO-ARM inspection bench showing the camera’s PoE jack and the reComputer Industrial J4012 connections for LAN1 with PoE, HDMI display output and DC power input." width={960} style={{maxWidth: '100%', height: 'auto'}} /></a>
</figure>

## Arquitectura técnica

<figure style={{margin: '1.25rem 0', overflowX: 'auto'}}>
  <a style={{display: 'block', minWidth: 740}} href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/screw-inspection-architecture-v3.svg"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/screw-inspection-architecture-v3.svg" alt="The PoE camera feeds a live preview and a Jetson Orin NX inspection path. YOLO locates holes, full-resolution crops are checked and classified, and votes across frames update the operator display." width={1040} height={310} style={{display: 'block', width: '100%', minWidth: 740, height: 'auto'}} /></a>
</figure>

Una cámara PoE alimenta tanto la vista previa en directo como el flujo de inspección en Jetson Orin. El flujo localiza cada orificio de tornillo, comprueba su imagen en varios fotogramas y muestra el resultado junto a la vista en directo.

### 1. Captura de fotogramas y vista previa en directo

Un servicio local de fotogramas decodifica una sola vez la transmisión RTSP H.265 de la cámara PoE (~20 fps) y asigna un número de secuencia a cada fotograma. La ruta de vista previa envía una imagen escalada para que los marcadores de los orificios sigan inmediatamente el movimiento del brazo. Cuando necesita recortar un orificio, la ruta de verificación busca por su ID de secuencia el fotograma vertical sin comprimir correspondiente de **1440 × 2560**.

### 2. Localización de orificios por grupo local de piezas

**YOLOv8n-Pose** encuentra **9 pequeños grupos locales de orificios por lado** (de 1 a 5 orificios por recuadro) para que cada tornillo conserve un ID fijo. Cuando gira la pinza, sus orificios se mueven juntos sin afectar a los eslabones ni a la base, y los eslabones largos se dividen en recuadros ajustados alrededor de las placas de los extremos para que los centros de los orificios predichos sigan siendo precisos. Si la inclinación o una obstrucción oculta un grupo, el Jetson ejecuta una pasada local rápida de respaldo con vistas de referencia.

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/local-hole-groups.png"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/local-hole-groups.png" alt="Nine boxes labeled G1 through G9 group the marked hole centers on the gripper, link ends, brackets, and base of the SO-ARM." width={640} style={{maxWidth: '100%', height: 'auto'}} /></a>
</figure>

### 3. Recorte a resolución nativa y comprobaciones de calidad

El Jetson vuelve a ubicar el centro de cada orificio en el fotograma vertical de **1440 × 2560** y ajusta el tamaño del recorte alrededor del borde, utilizando los orificios cercanos para limitar su extensión. Comprueba la exposición y la nitidez, y después redimensiona los recortes utilizables a **96 × 96** píxeles para su clasificación.

Si un cable o un reflejo bloquea el orificio (como `L20` en el lado izquierdo), el sistema no intenta adivinar. Estima la región a partir de los orificios cercanos dentro de un **recuadro guía discontinuo** y desactiva la confirmación manual hasta que el operario gire el brazo para obtener una vista clara.

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/review-l20-en.png"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/review-l20-en.png" alt="The screen flags L20 as unclear. A yellow dashed box below a servo wire marks the estimated area, and a prompt asks the operator to turn the hole toward the camera." width={760} style={{maxWidth: '100%', height: 'auto'}} /></a>
</figure>

### 4. Clasificación de tornillos por orificio

Todos los recortes utilizables de `96 × 96` de un lado (hasta 26 orificios) se procesan juntos en un único lote mediante un clasificador ligero **MobileNetV3-Small** en TensorRT.

Como algunos orificios se encuentran en cavidades profundas o justo al lado de cables de servomotores, una regla universal no basta para todas las posiciones. Durante el entrenamiento local en el Jetson, el modelo combina una decisión compartida de *instalado frente a faltante* con un pequeño ajuste por orificio para las posiciones más difíciles y, al exportarlo, fusiona ambos en una sola capa para que la inferencia no suponga un coste adicional. Los resultados con baja confianza y los ángulos difíciles quedan pendientes de revisión en lugar de adivinar.

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/missing-r22.webp"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/missing-r22.webp" alt="The screen flags R22 as possibly missing a screw. A line connects its position on the arm to a close-up of the empty pocket beside two screw heads." width={760} style={{maxWidth: '100%', height: 'auto'}} /></a>
</figure>

### 5. Confirmación entre fotogramas e información para el operario

Cada orificio mantiene un historial móvil de votos de hasta **cinco fotogramas nativos distintos en cinco segundos** (reutilizar la misma exposición no añade ningún voto). Un orificio se confirma con el cuarto voto coincidente, siempre que al menos uno proceda de una pasada completa de localización; cualquier voto contrario lo mantiene pendiente.

Los marcadores verdes confirmados permanecen asociados al brazo activo para que un leve temblor de la mano no los vuelva amarillos. Una vez confirmados los primeros 26 orificios, el operario da la vuelta al brazo. La estación conserva los resultados del primer lado y muestra **52/52** cuando se confirman los 26 orificios del segundo lado. Al retirar el brazo, se activa la comprobación calibrada del banco vacío y se borra la sesión.

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/both-sides-confirmed.webp"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/both-sides-confirmed.webp" alt="A green check beside the live arm view reads “52 holes confirmed.” The screen asks the operator to remove the arm to start the next check." width={760} style={{maxWidth: '100%', height: 'auto'}} /></a>
</figure>

## Optimización de TensorRT en Jetson y pruebas de rendimiento

Para que tanto la localización como la clasificación de 26 orificios sean lo bastante rápidas para la ventana de votación de 5 segundos en **reComputer Industrial J4012 (Jetson Orin NX de 16 GB, 40 W)**, la estación ejecuta ambas redes neuronales en la GPU.

1. Ejecutar el motor de estimación de pose directamente mediante **TensorRT 10 FP32** en lugar de usar un envoltorio de Python.
2. Agrupar hasta 26 recortes de orificios en una sola pasada de MobileNetV3 con **TensorRT FP32** y comprobar el brillo solo dentro de cada pequeño recorte de orificio en lugar de hacerlo en la imagen completa.
3. Activar el refinamiento SIFT solo cuando falte un grupo de orificios o esté bloqueado, y ejecutar la correspondencia de características en la GPU.
4. Mantener desactivados los servicios de depuración inactivos en el equipo de producción para que los núcleos de la CPU queden libres para decodificar fotogramas y transmitir la interfaz.

:::tip Evita los cuellos de botella de la CPU en flujos de varios fotogramas
En la prueba de rendimiento por lotes, el flujo optimizado clasificó 26 recortes de orificios en una mediana de **17.2 ms**, frente a los **143.2 ms** de la versión de referencia. Una comprobación de equivalencia independiente no encontró ningún cambio de clase entre 5,256 recortes guardados en campo.
:::

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/jetson-trt-performance.svg"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/jetson-trt-performance.svg" alt="Median batch classification time rises from 2.7 ms for one hole to 17.2 ms for 26. A full pass takes 0.25–0.28 s. In replay, the first confirmation takes about 1 s and none of 36 missing-screw checks falsely passes." width={920} style={{maxWidth: '100%', height: 'auto'}} /></a>
</figure>

| Métrica | Medición en reComputer Industrial J4012 (40 W, FP32) | Notas |
| --- | --- | --- |
| Clasificación por lotes de 26 orificios (mediana) | **17,2 ms** | Un solo lote en la GPU con TensorRT (~0,66 ms/orificio) |
| Pasada completa de verificación (mediana) | **0,25–0,28 s** | Localización, recorte nativo, control de calidad y clasificación |
| Primer orificio confirmado | **~1,0 s** | Cuatro fotogramas coincidentes en una ventana de cinco fotogramas, medidos en reproducciones de referencia |
| Comprobaciones de tornillos ausentes en reproducciones | **0 / 36 falsos positivos** | Ningún tornillo ausente se dio por válido en estas 36 comprobaciones de reproducción. La aceptación en producción sigue requiriendo comprobaciones físicas independientes. |


## Compilación y adaptación en Jetson

El código fuente, los scripts de entrenamiento y el script CAD del soporte elevador de la cámara están disponibles públicamente en [zibochen6/soarm-hole-localization](https://github.com/zibochen6/soarm-hole-localization). Para reproducir el flujo de trabajo, proporciona tus propias imágenes de referencia y pesos del modelo. El lanzador de la estación también requiere un Jetson preparado con los recursos de ejecución enumerados en el [manifiesto del repositorio](https://github.com/zibochen6/soarm-hole-localization/blob/main/station/runtime-assets.json). Puedes adaptar el mismo flujo de trabajo a otras comprobaciones sin utillaje, como las de componentes de PCBA o cierres de arneses de cables.

**Paso 1. Clona el repositorio y verifica la transmisión RTSP**

```bash
git clone https://github.com/zibochen6/soarm-hole-localization.git
cd soarm-hole-localization
export RTSP_URL="rtsp://<camera-ip>/<stream-path>"
./start-inspection.sh preview
```

Para esta configuración, comprueba que la transmisión se decodifique a `2560 × 1440` antes de girarla a la vista de inspección vertical y que el objetivo más pequeño abarque al menos 48–96 píxeles originales.

**Paso 2. Asigna los puntos clave y compila el motor de estimación de pose de TensorRT**

Actualiza `schema.json` con tus grupos de piezas y posiciones de puntos clave, entrena un punto de control de `YOLOv8n-Pose` (`best.pt`), registra su SHA-256 en `selection.json` y compila el motor FP32 dinámico en el Jetson de destino.

```bash
SOARM_TRT_PRECISION=fp32 python3 lowlatency/build_engine.py
```

El script genera `lowlatency/engine/pose-fp32.engine` con el encabezado de metadatos JSON que espera `DirectTRTPose`.

**Paso 3. Captura recortes de cada orificio y entrena el clasificador fusionado**

Recopila ejemplos de posiciones con tornillos instalados y ausentes bajo la iluminación del turno. Proporciona un directorio de clasificador base que contenga `model.onnx` y `model.json`, y después entrena el modelo residual MobileNetV3-Small de `96×96` en la GPU de Jetson.

```bash
./start-inspection.sh sample-web --split train --placement train-01 --all-installed
./start-inspection.sh sample-web --split train --placement train-01 --hole R20:missing
python3 src/train_binary_collection.py /path/to/dataset --baseline /path/to/baseline-model --head per_hole_residual --delta-l2 0.001
```

Este script ejecuta la validación cruzada, fusiona `PerHoleResidualHead` en una sola capa lineal y exporta `model.onnx` junto con las sumas de comprobación SHA-256.

**Paso 4. Inicia una estación de inspección preparada**

```bash
./station/start.sh
```

El comando anterior inicia la estación predeterminada en el puerto 18781. Abre `http://127.0.0.1:18781/` en el Jetson. Para el flujo de trabajo asistido de 52 orificios que se muestra aquí, `station/start-desktop-18848.sh` abre la interfaz del navegador si el contenedor ya está en ejecución y lo inicia correctamente si está detenido, sin reiniciar una sesión de inspección activa.

## Recursos

- [Código fuente de inspección de tornillos SOARM](https://github.com/zibochen6/soarm-hole-localization)
- [Primeros pasos con reComputer Industrial](/es/reComputer_Industrial_Getting_Started)
- [Uso de las interfaces de hardware de reComputer Industrial J40/J30](/es/reComputer_Industrial_J40_J30_Hardware_Interfaces_Usage)
- [Monitorización de visión industrial en Industrial](/es/industrial_vision_monitoring_on_industrial)
- [Implementación de YOLOv8 con TensorRT en Jetson](/es/YOLOv8-TRT-Jetson)

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diferentes tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum" aria-label="Seeed Studio Forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email" aria-label="Contact Seeed Studio"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord" aria-label="Seeed Studio Discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion" aria-label="Wiki discussion on GitHub"></a>
</div>
