---
title: "Isaac ROS FoundationPose en Jetson: de RGB-D a pose 6D"
description: "Curso integral de robótica móvil: 4.4 Isaac ROS FoundationPose: De RGB-D a la pose 6D"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_isaac_ros_foundationpose_acceleration
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 4.4 Isaac ROS FoundationPose: De RGB-D a la pose 6D

## Objetivos del capítulo

### Punto de entrada al código del curso

Comienza en el directorio `code/` de M4 de la copia clonada del código fuente del curso. El contenedor de Isaac ROS y los recursos del modelo se configuran por separado; los scripts del curso se ejecutan desde este directorio:

```bash
export M4_CODE_ROOT="$HOME/mobile-robot-full-stack-course/docs/M04-AI-Vision-And-Edge-Acceleration/code"
export ISAAC_ROS_CONTAINER=m4-isaacros-foundationpose
export ISAAC_ROS_HOST_ASSET_ROOT="$HOME/isaac_ros_assets"
export HOST_MODEL_ROOT="$ISAAC_ROS_HOST_ASSET_ROOT/models/foundationpose"
cd "$M4_CODE_ROOT"
./scripts/setup_workspace.sh
```

La detección 2D responde «¿dónde está el objeto en la imagen?» y la segmentación semántica responde «¿a qué clase pertenece cada píxel?». El agarre, la evasión y la alineación espacial de un robot también requieren la posición y orientación 3D del objeto. Este capítulo utiliza FoundationPose en NVIDIA Isaac ROS 3.2 para explicar ese proceso:

```text
RGB-D + CameraInfo + target instance mask
    -> pose hypothesis generation
    -> iterative refine network
    -> score network comparison and ranking
    -> vision_msgs/Detection3DArray
```

Este capítulo distingue tres tipos de evidencia: el algoritmo general descrito en el artículo, las interfaces de ingeniería de la implementación oficial de Isaac ROS y los resultados de ejecución ya verificados en el Jetson de este curso. El estado actual de M4.4 es **PARCIAL**: tanto el grafo oficial FP32/252 de un solo fotograma de Mustard como la adaptación independiente FP32/42 produjeron poses válidas, pero Orbbec Gemini 2 no está conectada, por lo que no se han validado el seguimiento continuo con una cámara real, la tasa de fotogramas ni la precisión.

### Al finalizar este capítulo

- Explicar la pose 6D, las coordenadas de cámara, los cuaterniones y TF.
- Distinguir un cuadro de detección, una máscara semántica y una máscara de instancia para un objeto.
- Describir las configuraciones de FoundationPose basadas en modelos y sin modelos, el refinamiento de poses y la puntuación de candidatos.
- Interpretar los temas de entrada, el mensaje de salida y la configuración del motor TensorRT de Isaac ROS FoundationPose.
- Ejecutar el rosbag oficial de Mustard en Jetson y explicar exactamente qué demuestra `valid_pose`.

### Requisitos previos y plataforma

- Jetson: Seeed reComputer Robotics J501, AGX Orin 32 GB, JetPack 6.2.1 / L4T R36.4.4.
- Software: CUDA 12.6, TensorRT 10.3, ROS 2 Humble e Isaac ROS 3.2.
- El contenedor independiente `m4-isaacros-foundationpose`, los recursos NGC de Mustard y los modelos ONNX de FoundationPose están desplegados.
- La guía de inicio rápido utiliza datos grabados y no requiere una cámara; la integración RGB-D real tiene un criterio de aceptación independiente.
- Detén M4.1, M4.3 o la inferencia de GPU del Hub compartido antes de ejecutar el proceso para evitar la contención de memoria unificada.

## 1. ¿Qué aporta una pose 6D?

### 1.1 De un cuadro de detección a una transformación rígida

La pose 6D de un cuerpo rígido consta de una traslación 3D y una rotación 3D:

```text
t = (x, y, z)       position, normally in metres
R                   orientation of the object frame relative to the camera frame
T_camera_object     the combined 4 x 4 homogeneous transform
```

Los mensajes de ROS 2 suelen almacenar la rotación como el cuaternión `x, y, z, w`. Tiene cuatro valores almacenados, pero la restricción de longitud unitaria deja tres grados de libertad de rotación. Al interpretar una pose, comprueba todo lo siguiente:

1. ¿Qué sistema de coordenadas indica `header.frame_id`?
2. ¿Son finitos los valores de traslación, están expresados en metros y se encuentra `z` delante de la cámara?
3. ¿Es la norma del cuaternión cercana a 1?

Una posición en el sistema de coordenadas de la cámara no puede utilizarse directamente como objetivo en el sistema de la base del robot. Cuando los parámetros extrínsecos calibrados de la cámara se publican mediante TF, el proceso de agarre también debe calcular:

```text
T_base_object = T_base_camera * T_camera_object
```

### 1.2 No confundas tres tipos de máscaras

| Entrada            | A qué responde                                                | ¿Puede ser directamente la máscara objetivo de FoundationPose?   |
| ---------------- | -------------------------------------------------------------- | ---------------------------------------------------- |
| Cuadro de detección 2D | Qué rectángulo de la imagen probablemente contiene el objeto | No; puede contener el fondo y otros objetos |
| Máscara semántica | Si cada píxel pertenece a una clase, como carretera o edificio | No; no separa las instancias de una misma clase |
| Máscara de instancia | Qué píxeles pertenecen a este objeto objetivo concreto | Sí; selecciona la profundidad y la apariencia del objetivo |

La máscara semántica de carretera o escena de 4.3 no puede sustituir la máscara de instancia de este capítulo. La guía de inicio rápido oficial utiliza primero detecciones de objetos y convierte el cuadro del objetivo en una máscara binaria del objeto; un sistema de producción debería utilizar un resultado más fiable de segmentación de instancias o seguimiento de objetos.

### 1.3 Las funciones de RGB, profundidad y CameraInfo

- **RGB** proporciona información de color, textura y apariencia.
- **La profundidad** proporciona la distancia de cada píxel válido a la cámara, lo que ayuda a recuperar la traslación y la geometría 3D.
- **CameraInfo** proporciona parámetros intrínsecos como `fx, fy, cx, cy`, que relacionan los píxeles con los rayos de la cámara.
- **La máscara de instancia** limita los píxeles de profundidad al objetivo y evita que el fondo o los objetos cercanos contaminen el registro.

Por lo tanto, un cuadro de detección RGB por sí solo no puede determinar la distancia y orientación reales del objeto. Las imágenes de color y profundidad desalineadas, las unidades de profundidad incorrectas o los parámetros intrínsecos que no coinciden generan desviaciones sistemáticas en la pose.

## 2. El método FoundationPose

### 2.1 Basado en modelos y sin modelos

El artículo de FoundationPose presenta un marco unificado con dos posibles fuentes de información previa sobre el objeto durante la inferencia:

- **Basado en modelos**: proporciona una malla CAD texturizada del objetivo. El ejemplo de Mustard de Isaac ROS utiliza este enfoque.
- **Sin modelos**: cuando no hay un modelo CAD disponible, proporciona un pequeño conjunto de vistas de referencia y construye una representación neuronal implícita para renderizar vistas RGB-D nuevas.

Ambas configuraciones utilizan los mismos módulos posteriores de refinamiento de poses y puntuación de candidatos. Los datos sintéticos a gran escala, el aumento de texturas asistido por lenguaje y el campo neuronal de objetos descritos en el artículo explican por qué el modelo puede generalizar a objetos no vistos; no significan que este Jetson haya ejecutado el proceso de entrenamiento.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.4_Isaac_ROS_FoundationPose_and_Acceleration/images/foundationpose_paper_pipeline.png" alt="FoundationPose paper Figure 2: the complete pipeline from data generation and object modeling to pose hypotheses, refinement, and scoring" /></div>

Fuente: Wen et al., *FoundationPose: estimación y seguimiento unificados de poses 6D de objetos nuevos*, arXiv:2312.08344, figura 2. Artículo completo: [HTML de arXiv](https://arxiv.org/html/2312.08344).

### 2.2 Generación de hipótesis de pose

FoundationPose no obtiene directamente una única pose mediante regresión a partir de una imagen. Primero crea varias poses globales posibles:

1. Inicializa la traslación a partir de la profundidad mediana dentro del cuadro de detección.
2. Muestrea uniformemente las direcciones de observación en una icosfera centrada en el objeto.
3. Añade varias rotaciones en el plano a cada dirección de observación para formar poses candidatas.
4. Renderiza observaciones RGB-D comparables a partir de la malla para cada pose candidata.

Un mayor número de candidatos suele proporcionar una cobertura inicial más amplia de orientaciones, pero también aumenta las dimensiones del lote del motor de puntuación, el uso de memoria y el tiempo de la primera estimación. El grafo oficial admite hasta 252 candidatos; este proyecto también cuenta con una adaptación de 42 candidatos. Cada uno debe utilizar su motor y configuración correspondientes.

### 2.3 Refinamiento: alinear cada candidato de forma iterativa

El modelo de refinamiento observa ambos elementos:

- el RGB-D del objetivo renderizado a partir de la pose candidata actual;
- un recorte local de la imagen de la cámara real condicionado por esa pose candidata.

La red predice una actualización de traslación `Delta t` y una actualización de rotación `Delta R` en el sistema de coordenadas de la cámara. El artículo desacopla ambas: la traslación se suma directamente, mientras que la rotación se compone en el espacio de rotaciones, evitando el acoplamiento causado por «primero rotar y después trasladar». Volver a renderizar la pose actualizada y proporcionarla al modelo de refinamiento puede mejorar la alineación de forma iterativa.

### 2.4 Puntuación: seleccionar un candidato

Varias poses refinadas pueden seguir pareciéndose. El modelo de puntuación primero compara la renderización de cada candidato con su recorte real, después utiliza autoatención jerárquica sobre todo el conjunto de candidatos y, por último, emite una puntuación para cada uno. El candidato con la puntuación más alta se convierte en la pose final.

Por eso, un `Detection3DArray` no vacío solo muestra que el flujo de mensajes produjo un resultado; por sí solo no demuestra que el error de pose sea pequeño. La evaluación de la precisión requiere secuencias con valores de referencia y métricas como ADD/ADD-S o las métricas BOP.

### 2.5 Estimación del primer fotograma y seguimiento

- **La estimación de pose** utiliza hipótesis globales, refinamiento y puntuación para encontrar un objeto a partir de una pose inicial desconocida.
- **El seguimiento** parte de la pose anterior y utiliza principalmente el refinamiento para actualizar la pose actual, en lugar de enumerar toda la cuadrícula global en cada fotograma.

Por lo tanto, la estimación del primer fotograma suele ser una operación que tarda varios segundos o se ejecuta a baja frecuencia, mientras que el seguimiento puede acercarse a la frecuencia de la cámara. La documentación de Isaac ROS 3.2 señala explícitamente que el seguimiento es mucho más rápido que la primera detección; el archivo README oficial también indica una cifra de seguimiento en Jetson Orin superior a 120 FPS como orden de magnitud. Estos son contextos de pruebas de rendimiento oficiales, no una medición de esta cámara física.

## 3. Implementación de ingeniería de Isaac ROS

### 3.1 Cómo interpretar el grafo oficial

El repositorio de estimación de poses de Isaac ROS contiene los paquetes FoundationPose, DOPE y CenterPose. FoundationPose depende de la inferencia DNN acelerada por GPU, los motores TensorRT y los nodos componibles de ROS 2. Su grafo ilustra el patrón de ingeniería: las imágenes entran en nodos acelerados y los resultados de inferencia continúan hacia el procesamiento posterior.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.4_Isaac_ROS_FoundationPose_and_Acceleration/images/foundationpose_isaac_ros_graph.svg" alt="Isaac ROS FoundationPose input, inference, and output data flow" /></div>

Fuente: redibujado a partir del contrato de lanzamiento/API de NVIDIA Isaac ROS 3.2 FoundationPose. Las referencias oficiales son la [documentación de Isaac ROS FoundationPose](https://nvidia-isaac-ros.github.io/v/release-3.2/repositories_and_packages/isaac_ros_pose_estimation/isaac_ros_foundationpose/index.html) y el [repositorio de estimación de poses](https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_pose_estimation/tree/release-3.2). Destaca las entradas, `refine/score`, el seguimiento y el remapeo de `/output`; no es una captura de pantalla de la ejecución.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.4_Isaac_ROS_FoundationPose_and_Acceleration/images/isaac_ros_foundationpose_pipeline.png" alt="Official Isaac ROS FoundationPose pipeline" /></div>

Fuente: imagen oficial de recursos de NVIDIA Isaac ROS FoundationPose. Sus secciones de entrenamiento y modelado proporcionan contexto sobre el artículo y el modelo; este despliegue solo utiliza los modelos ONNX publicados, la malla, la textura y los motores TensorRT, y no vuelve a entrenar en Jetson.

La guía de inicio rápido se puede simplificar así:

```text
RGB + depth + CameraInfo
        + object detections
        -> bbox-to-mask / instance mask
        -> FoundationPose refine + score
        -> Detection3DArray / pose matrix / TF
```

### 3.2 Tópicos ROS y contrato de mensajes

Las entradas y salidas habituales del nodo FoundationPose son:

| Dirección | Tópico (nombre interno del nodo)     | Tipo                                          | Propósito                           |
| --------- | ------------------------------------ | --------------------------------------------- | ----------------------------------- |
| Entrada   | `pose_estimation/image`              | `sensor_msgs/Image`                           | Imagen en color rectificada         |
| Entrada   | `pose_estimation/depth_image`        | `sensor_msgs/Image`                           | Imagen de profundidad               |
| Entrada   | `pose_estimation/camera_info`        | `sensor_msgs/CameraInfo`                      | Parámetros intrínsecos de la cámara |
| Entrada   | `pose_estimation/segmentation`       | `sensor_msgs/Image`                           | Máscara de la instancia objetivo   |
| Salida    | `pose_estimation/output`             | `vision_msgs/Detection3DArray`                | Pose 3D del objeto                  |
| Salida    | `pose_estimation/pose_matrix_output` | `isaac_ros_tensor_list_interfaces/TensorList` | Matriz de pose para el seguimiento en el siguiente fotograma |

El archivo de lanzamiento de este proyecto remapea esos puertos internos a `rgb/image_rect_color`, `depth_image`, `rgb/camera_info`, `segmentation` y `output`. Por tanto, el tópico absoluto observado durante la validación es **`/output`**, no la ruta completa mostrada en el ejemplo de la documentación. El verificador se suscribe a `/output` y comprueba el identificador del marco de referencia, que la detección y el resultado no estén vacíos, que la traslación sea finita, que la profundidad sea positiva y que el cuaternión sea unitario.

### 3.3 ComposableNode, TensorRT y NITROS

- **ComposableNode**: carga varios nodos ROS 2 en un contenedor de componentes, lo que reduce los límites entre procesos y la sobrecarga de copia.
- **Motor TensorRT**: convierte un modelo ONNX en un plan de inferencia que Jetson puede cargar; refinamiento y puntuación son motores separados.
- **NITROS**: tipos y adaptadores de Isaac ROS para el transporte eficiente de mensajes mediante GPU o aceleradores. Reduce el movimiento de datos, pero no puede corregir una máscara, calibración o forma del motor incorrectas.
- **Contenedor**: aísla las dependencias de Isaac ROS, ROS 2, TensorRT y los controladores; la presencia de un contenedor no demuestra que la inferencia se haya realizado correctamente.

Mantén estas capas separadas durante la resolución de problemas: valida primero las entradas y los marcos de referencia, después la compilación y deserialización del motor y, por último, la salida interpretable de ROS.

## 4. Despliegue en Jetson y los dos perfiles de motor

### 4.1 Recursos y modelos oficiales

La guía de inicio rápido de Isaac ROS 3.2 descarga los recursos NGC Mustard, `refine_model.onnx` y `score_model.onnx`, y después genera los motores TensorRT. El origen de la malla debe estar en el centro del objeto, y el color y la profundidad deben estar alineados.

La documentación oficial indica que los motores FoundationPose se ejecutan en FP32 con TensorRT 10.3 y versiones posteriores debido a la pérdida de precisión de FP16; la conversión del modelo necesita al menos unos 7,5 GB de memoria GPU libre. No cambies automáticamente FoundationPose a FP16 o INT8 solo porque otros modelos de detección o segmentación utilicen FP16.

### 4.2 Perfil oficial de 252 candidatos

El motor oficial de puntuación utiliza el perfil de forma dinámica `1/1/252`, que indica los tamaños mínimo, óptimo y máximo del lote de candidatos. En este Jetson, una compilación en un contenedor inactivo falló una vez cuando una táctica requería 2190 MB y solo había 1405 MB disponibles; posteriormente, el mismo perfil FP32/252 se compiló correctamente en el host con TensorRT 10.3, y el contenedor lo deserializó con una forma máxima de 252.

Estas comprobaciones demuestran que:

- el motor se puede compilar con el perfil objetivo;
- el contenedor de ejecución puede cargar el motor con el máximo de candidatos;
- el grafo ROS aún necesita una comprobación independiente de pose válida.

### 4.3 Adaptación de 42 candidatos

La adaptación utiliza archivos independientes `score_trt_engine_42_fp32.plan`, `foundationpose_42.yaml` y `m4_4_foundationpose_42.launch.py`, con `max_hypothesis: 42` y `fixed_axis_angles: ['z_0']`. `max_hypothesis` es solo un límite; restringir los ángulos en el plano permite que la cuadrícula muestreada se ajuste a 42 candidatos.

Cuarenta y dos candidatos reducen el uso de memoria y el cómputo, pero también limitan la cobertura de orientación inicial. No conectes el motor de 42 al grafo predeterminado de 252 candidatos ni informes de su aprobación como una aprobación de la configuración oficial de 252.

## 5. Ejecutar el ejemplo Mustard en Jetson

### 5.1 Aceptación oficial de un solo fotograma

En Jetson, desde `$M4_CODE_ROOT`, ejecuta:

```bash
M44_MODE=official ./scripts/m4/run_m4_4_isaacros_quickstart.sh
```

El ejecutor comprueba el contenedor, los modelos, los motores y el rosbag de Mustard; si falta el motor oficial de 252, intenta compilarlo con TensorRT en el host. Después inicia el grafo Isaac ROS, reproduce en bucle un bag que contiene un fotograma RGB, uno de profundidad y uno de CameraInfo, y espera un `Detection3DArray` válido en `/output`.

### 5.2 Demostración de la adaptación de 42 candidatos

Ejecuta esto solo cuando compares el perfil con recursos limitados:

```bash
M44_MODE=adapted ./scripts/m4/run_m4_4_isaacros_quickstart.sh
```

El motor, la configuración y el archivo de lanzamiento deben utilizarse como un conjunto. Esta es una demostración de adaptación independiente y no cambia el resultado de aceptación oficial de 252.

### 5.3 Visualización en RViz

Desde una terminal gráfica en el escritorio de Jetson, ejecuta:

```bash
M44_MODE=official ./scripts/m4/run_m4_4_isaacros_visual.sh
```

Después de `valid_pose`, el script mantiene activos el grafo y el rosbag. El panel Camera de RViz a la izquierda muestra la imagen RGB de Mustard y la vista 3D central muestra la detección. Esta vista reproduce en bucle un bag de un solo fotograma; no es una cámara en directo.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.4_Isaac_ROS_FoundationPose_and_Acceleration/images/c32b14ff43a82a78a4aeeffba3451ee29f87111f.gif" alt="FoundationPose input and pose visualization in RViz" /></div>

## 6. Casos de aplicación y requisitos previos de ingeniería

| Caso                     | Cómo se utiliza la pose                                                                             | Requisitos previos adicionales                                        |
| ------------------------ | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Agarre robótico          | Transformar `T_camera_object` mediante TF al marco de la base o del efector final y generar un objetivo de agarre | Malla del objeto, máscara de instancia, parámetros extrínsecos de la cámara y calibración de la pinza |
| Robot móvil              | Usar la distancia y dirección del objeto respecto a la cámara para evitarlo, acercarse o interactuar | RGB-D continuo, seguimiento estable y sincronización temporal         |
| Superposición AR/MR      | Colocar un modelo virtual en la pose 3D del objeto real                                             | Baja latencia y parámetros intrínsecos, extrínsecos y marcos de referencia coherentes de la cámara |
| Inventario e inspección  | Comparar la posición, orientación o cambios de pose del objeto                                      | Vistas repetibles, gestión de oclusiones y métricas de calidad         |

Todos estos casos comparten un límite: FoundationPose estima o sigue la pose de un objeto; la detección, el enmascaramiento de instancias, la calibración de la cámara, TF y las decisiones de la tarea siguen siendo responsabilidad de otros módulos del sistema. El artículo también señala que las detecciones externas falsas o ausentes son un cuello de botella habitual.

## 7. Límites de aceptación y resolución de problemas

| Comprobación                        | Conclusión actual  | Evidencia o limitación                                                         |
| ----------------------------------- | ------------------ | ------------------------------------------------------------------------------ |
| Motor oficial de puntuación FP32/252 | Aprobado          | Compilado con TensorRT 10.3 en el host y deserializado en el contenedor con una forma máxima de 252 |
| Grafo oficial Mustard de un fotograma | Aprobado         | `Detection3DArray` no vacío en `/output`; el verificador devolvió `valid_pose` |
| Grafo de adaptación FP32/42         | Aprobado por separado | Motor, configuración y lanzamiento independientes, y pose válida           |
| Prueba de rendimiento oficial de AGX Orin | Aproximadamente 1,54 FPS | Prueba oficial de Isaac ROS 3.2 release-3.2 a 720p, no una nueva medición local |
| Seguimiento continuo con cámara física | No aceptado     | Orbbec Gemini 2 no está conectada; el bag actual tiene un fotograma            |
| Precisión física                    | No aceptada        | No hay una secuencia RGB-D física con valores de referencia, por lo que no se informa de ADD/ADD-S |

Problemas habituales:

- **Sin salida:** comprueba la reproducción del bag, los publicadores de entrada, la sincronización de la máscara y CameraInfo, y la pareja de motor y configuración.
- **Compilación sin memoria:** distingue entre un fallo del compilador del contenedor y una compilación correcta del perfil en el host; nunca cambies el nombre de un motor de 42 para hacerlo pasar por uno de 252.
- **Desplazamiento de la pose:** comprueba el origen de la malla, las unidades de profundidad, la alineación RGB-D, CameraInfo y los parámetros extrínsecos de TF.
- **RViz solo muestra una cuadrícula:** usa el ejecutor de visualización y observa después de `valid_pose`; una sesión SSH normal sin un DISPLAY gráfico no puede abrir la ventana.
- **La GPU está ocupada:** detén la tarea M4.1, M4.3 o Hub que la esté utilizando en lugar de eludir la protección del ejecutor.

### Comprueba lo que has aprendido

1. ¿Por qué ni un cuadro de detección ni una máscara semántica pueden sustituir a una máscara de instancia?
2. ¿Por qué el motor de 42 candidatos no puede conectarse al grafo predeterminado de 252 candidatos?
3. ¿Por qué un `valid_pose` de un solo fotograma no demuestra la tasa de fotogramas de una cámara en directo?
4. ¿Por qué debe transformarse la pose del sistema de coordenadas de la cámara al sistema de coordenadas de la base del robot para realizar el agarre?

Respuestas: (1) No identifican de forma fiable el conjunto de píxeles de este objeto concreto. (2) La forma dinámica máxima del motor no coincide con el número de candidatos del grafo, y la adaptación a 42 también restringe la cobertura angular. (3) Un archivo bag de un solo fotograma no tiene una serie temporal continua ni el coste real de adquisición de la cámara. (4) El control del robot necesita un objetivo en el sistema de coordenadas de la base o del efector final, no valores expresados en el sistema de coordenadas de la cámara.

### Lecturas adicionales y fuentes de imágenes

- [Artículo de FoundationPose (arXiv:2312.08344)](https://arxiv.org/html/2312.08344)
- [Documentación de NVIDIA Isaac ROS 3.2 FoundationPose](https://nvidia-isaac-ros.github.io/v/release-3.2/repositories_and_packages/isaac_ros_pose_estimation/isaac_ros_foundationpose/index.html)
- [NVIDIA-ISAAC-ROS/isaac_ros_pose_estimation release-3.2](https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_pose_estimation/tree/release-3.2)
- [NVlabs/FoundationPose](https://github.com/NVlabs/FoundationPose)

---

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
