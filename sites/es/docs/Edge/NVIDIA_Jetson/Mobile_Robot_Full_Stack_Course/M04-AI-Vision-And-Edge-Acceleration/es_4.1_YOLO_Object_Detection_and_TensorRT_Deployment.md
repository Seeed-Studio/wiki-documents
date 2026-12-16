---
title: "4.1 Detección de objetos con YOLO: de un modelo preentrenado a TensorRT"
description: "Curso integral de robótica móvil: 4.1 Detección de objetos con YOLO: de un modelo preentrenado a TensorRT"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_yolo_object_detection_tensorrt_deployment
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 4.1 Detección de objetos con YOLO: de un modelo preentrenado a TensorRT

## Descripción general

### Punto de entrada al código del curso

Ejecuta los siguientes comandos desde el código fuente del curso que has clonado. Cambia `M4_CODE_ROOT` una vez para que coincida con tu copia local:

```bash
export M4_CODE_ROOT="$HOME/mobile-robot-full-stack-course/docs/M04-AI-Vision-And-Edge-Acceleration/code"
cd "$M4_CODE_ROOT"
./scripts/setup_workspace.sh
source /opt/ros/humble/setup.bash
cd ros2_ws
colcon build --symlink-install --packages-select \
  bev_interfaces bev_detection bev_tracking bev_segmentation bev_pose m4_demo_bringup
source install/setup.bash
cd "$M4_CODE_ROOT"
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/ZDIIbrRovoXY93x5OKAczK2NnNd.png" alt="Course Overview" /></div>

Una cámara puede proporcionarte una imagen completa de píxeles, pero no te dice qué hay en ella ni dónde se encuentra. La detección de objetos responde precisamente a estas dos preguntas: a qué clase pertenece cada objeto y dónde se encuentra en coordenadas de píxeles. Al finalizar la sección 2.4, obtuviste una vista cenital que se actualiza en tiempo real; esa imagen responde a «cómo se extiende el suelo», pero no puede responder a «qué hay en el camino». M4 parte de la detección para añadir esta capa, y este capítulo toma como punto de partida el detector de objetos YOLO, ampliamente utilizado.

### Qué aprenderás en esta lección

| Etapa     | Qué comprenderás                                                                              | Qué podrás hacer al final                                                                               |
| --------- | ----------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Interpretar      | Qué es la salida `[1, 84, 8400]` del modelo y a qué pregunta responden la confianza, IoU y mAP    | Interpretar los resultados de detección sin tratar el posprocesamiento como una caja negra                                |
| Desplegar    | La exportación en tres etapas PyTorch → ONNX → TensorRT y cómo un motor está vinculado al hardware y a las versiones | Explicar claramente si un motor puede utilizarse en otra máquina y saber por qué la forma de entrada es fija |
| Integrar | Cómo se convierten los resultados de detección en tópicos de ROS 2: tipo de mensaje, QoS, marca de tiempo y fotogramas vacíos                 | Interpretar cada decisión de diseño clave de `/perception/detections` y saber de qué dependen los componentes posteriores                     |
| Verificar    | Cómo debe medirse el rendimiento del flujo de detección y qué condiciones deben registrarse            | Elaborar un registro de medición reproducible y comparable                                                    |

### Resultados de aprendizaje

- Explicar el significado de cada dimensión del tensor de salida de YOLO `[1, 84, 8400]` y cómo se obtiene el número 8400.

- Comprender el escalado y el relleno Letterbox, y por qué la transformación inversa debe reutilizar los mismos valores de `s`, `dw` y `dh`.

- Explicar las diferencias de convención entre IoU, mAP@0.5, mAP@0.5:0.95 y precisión / exhaustividad, y saber qué condiciones deben acompañar a cualquier valor de mAP comunicado.

- Explicar qué resuelve cada una de las tres etapas PyTorch → ONNX → TensorRT y por qué un motor está vinculado a la arquitectura de la GPU y a la versión de TensorRT.

- Ejecutar el flujo de detección `bev_detection` en el J501 y usar `ros2 topic` para verificar el tipo de mensaje de salida, la QoS y la marca de tiempo.

- Explicar el límite de responsabilidades entre M4.1 y M4.2: por qué el nodo de detección no rellena `id` y por qué también deben publicarse los fotogramas vacíos.

- Usar los scripts del dispositivo para elaborar un registro de medición del rendimiento con sus condiciones, en lugar de una cifra aislada de fotogramas por segundo.

### Lista de comprobación de hardware y software

- Plataforma: reComputer Robotics J501 (Jetson AGX Orin 32GB)
- JetPack 6.2.1
- ROS 2 Humble
- Cámara GMSL o USB

### Requisitos previos

- El sistema ya está flasheado: sigue [1.2 Flasheo del sistema JetPack 6.2 y configuración básica](https://seeedstudio.feishu.cn/docx/UweQdPUKYobmfMxYjZkcy1ZpnNh)
- Puedes usar `ros2 topic list` / `ros2 topic echo` / `ros2 topic info -v` para consultar los tópicos y la QoS. Este capítulo no requiere que escribas nodos de ROS 2.
- Conocimientos generales: uso básico de Python 3 (lectura de las formas de tensores y consulta de segmentos de matrices).

### Vista previa de la ejecución

En el Jetson, ejecuta `./scripts/m4/run_m4_1_demo.sh` desde `$M4_CODE_ROOT` para ejecutar la detección de forma independiente. Para cambiar de módulo en un navegador, ejecuta `./scripts/m4/run_m4_web_hub.sh`, abre `http://<Jetson-IP>:8080/m4/1` y selecciona “4.1 Detection.” Ambas opciones publican `/perception/detections`, así que no inicies dos flujos de cámara al mismo tiempo.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/m4_runtime_m41_detection.png" alt="M4.1 running on the Jetson's physical indoor camera, with detection labels and scores" /></div>

## Lee primero: de una imagen a un cuadro de detección

### Qué produce el modelo: punto central, anchura, altura y confianza

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/X0IebHJTPocTj3x7x0LcxEgRnHh.gif" alt="What the Model Outputs: Center Point, Width and Height, and Confidence" /></div>

La salida de YOLO no consiste directamente en unos pocos cuadros finales; primero produce un gran número de predicciones candidatas a varias escalas. Tomando como ejemplo **YOLO11, una entrada de 640×640 y las 80 clases de COCO**, el tensor de salida de inferencia sin procesar suele tener la forma:

`[1, 84, 8400]`

Las tres dimensiones significan:

- `1`: tamaño del lote;

- `84 = 4 + 80`: 4 parámetros del cuadro + 80 puntuaciones de clase;

- `8400`: número total de posiciones de predicción.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/yolo11.png" alt="YOLO11 output layout" /></div>

Las 8400 posiciones de predicción proceden de tres escalas diferentes: `80×80 + 40×40 + 20×20 = 8400`, correspondientes a capas de características con pasos de 8, 16 y 32. En otras palabras, YOLO realiza predicciones simultáneamente en mapas de características de distintas resoluciones: las capas de mayor resolución son mejores para encontrar objetos pequeños, mientras que las de menor resolución tienen un campo receptivo más amplio. Para cada posición de predicción, el modelo proporciona finalmente:

`[cx, cy, w, h, class_0, class_1, ..., class_79]`

Aquí `cx` y `cy` son el punto central del cuadro predicho, y `w` y `h` son su anchura y altura. En la salida de inferencia habitual de YOLO11, estos parámetros del cuadro ya están decodificados y suelen corresponder al sistema de coordenadas de la imagen de entrada de la red, por ejemplo, coordenadas de píxeles para una entrada de 640×640. Los 80 valores siguientes son las **puntuaciones predichas por el modelo para cada clase**. Para un cuadro candidato, la puntuación de clase más alta suele tomarse como la confianza de ese cuadro, y la clase correspondiente como la clase predicha. Si esa puntuación está por debajo del umbral `conf` configurado, el cuadro candidato puede descartarse directamente. Por tanto, no todos los 8400 candidatos llegan al resultado final. Un flujo de posprocesamiento típico es:

`8400 candidates → confidence filtering → NMS → final detection boxes`

### Definiciones de métricas: IoU, mAP, precisión / exhaustividad, matriz de confusión

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/THqIbcVPuovArkxO4VAcgyhdngh.png" alt="Metric Definitions: IoU, mAP, Precision / Recall, Confusion Matrix" /></div>

La intersección sobre la unión (IoU) mide el grado de solapamiento entre un cuadro predicho y un cuadro de referencia; es el umbral para decidir entre «detección correcta / detección incorrecta» y el origen del umbral de cada métrica mAP.

$\mathrm{IoU} = \frac{|A \cap B|}{|A \cup B|}$, **donde A es el cuadro predicho y B es el cuadro de referencia**; el numerador es el área de su intersección y el denominador es el área de su unión. Cuanto más se acerca IoU a 1, más coinciden los dos cuadros. mAP@0.5 utiliza un umbral de coincidencia IoU de 0.5.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/MTT0bEIBdoVIKuxTsMccUISwnPb.png" alt="Metric Definitions: IoU, mAP, Precision / Recall, Confusion Matrix" /></div>

- **mAP@0.5**: fija el umbral IoU en 0.5, calcula el área bajo la curva de precisión-exhaustividad para cada clase (precisión media, AP) y después calcula el promedio de AP entre todas las clases.

- **mAP@0.5:0.95**: calcula el promedio de los resultados para diez umbrales IoU de 0.5 a 0.95 en incrementos de 0.05. Es más sensible a la precisión de localización de los cuadros y es una métrica principal habitual de COCO.

- **Precisión**: P = TP / (TP + FP), responde a «cuántos de los cuadros que has detectado son reales». Aumenta a medida que sube el umbral `conf`.

- **Exhaustividad**: R = TP / (TP + FN), responde a «cuántos de los objetos que realmente existen en el fotograma has encontrado». Disminuye a medida que sube el umbral `conf`.

### De PyTorch a TensorRT: exportación en tres etapas

Primero, respondamos a una pregunta natural: ¿de dónde viene el modelo? El `yolo11n` utilizado en esta página corresponde a los pesos preentrenados en COCO publicados por Ultralytics y no necesitas entrenarlo. Si las clases de tu entorno difieren mucho de las de COCO (por ejemplo, para reconocer piezas específicas en una estación de trabajo), primero debes realizar un ajuste fino con tus propios datos. Ese es un flujo de entrenamiento independiente que no se solapa con el flujo de despliegue que aborda este capítulo. Este capítulo parte de la premisa de que «ya tienes un modelo».

El despliegue consta de tres etapas, cada una de las cuales puede verificarse por separado; cuando algo falla, primero identifica la etapa y después cambia los parámetros.

1. **PyTorch → ONNX**:

```bash
yolo export model=yolo11n.pt format=onnx simplify=True dynamic=False
```

- **simplify=True** fusiona nodos redundantes, lo que reduce la probabilidad de encontrar operadores no compatibles durante la compilación;
- **dynamic=False** fija la forma de entrada, a cambio de un motor estático cuya asignación de memoria puede determinarse durante la compilación.

2. **ONNX → motor TensorRT**:

```bash
trtexec --onnx=yolo11n.onnx --saveEngine=yolo11n_fp16.engine --fp16 --memPoolSize=workspace:4096
```

Aquí se realizan la fusión de operadores, la selección de capas y el ajuste automático de kernels, por lo que el motor compilado a partir del mismo ONNX con distintas versiones de TensorRT y en **distintas GPU no es portable**.

3. **Determinar el contrato de salida**: la salida del motor en esta máquina es `output0: float32[1, 84, 8400]`, es decir, la ruta de uno a muchos, por lo que el posprocesamiento debe incluir NMS. Las opciones elegidas durante la exportación quedan incorporadas al grafo de cálculo; volver a pasar parámetros durante la carga no reconstruirá el grafo.

**Un motor está vinculado a la arquitectura de la GPU y a la versión de TensorRT**, por lo que cambiar de dispositivo requiere recompilarlo. No es un problema de configuración, sino la esencia de un motor serializado: almacena los kernels compilados y el plan de ejecución, no una representación intermedia portable.

Una vez terminada la exportación, comprueba primero que el propio ONNX sea válido y después pásalo a trtexec:

```bash
python3 -c "import onnx; m=onnx.load('yolo11n.onnx'); onnx.checker.check_model(m); print(len(m.graph.node))"
```

Si el número de nodos difiere demasiado de lo esperado, `simplify` fusionó operadores que no debía; vuelve atrás y exporta de nuevo con `simplify=False`.

**Regla mnemotécnica en una línea**: ONNX responde «**cómo están escritos los operadores**»; el motor responde «**cómo ejecutarlos más rápido en esta GPU**».

### Modos de precisión: FP32 y FP16

| Modo de precisión | Cómo compilar                     | Coste                                                                                                                                                                                                                   |
| -------------- | -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FP32           | trtexec sin indicador de precisión | La referencia de precisión, con la mayor latencia; se utiliza como valor de referencia para comparar la precisión                                                                                                                  |
| FP16           | añadir `--fp16`                     | Los Tensor Cores de AGX Orin admiten de forma nativa la precisión media, lo que reduce a la mitad tanto el acceso a memoria como el cálculo; la mejora real depende de la estructura de las capas, así que mídela en las mismas condiciones y completa la tabla |

### Preprocesamiento y posprocesamiento: Letterbox y restauración de coordenadas

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/resize.png" alt="Letterbox scaling" /></div>

El preprocesamiento debe resolver una contradicción: la red solo acepta entradas cuadradas de tamaño fijo, mientras que la cámara proporciona fotogramas con una relación de aspecto arbitraria. Estirarlos directamente cambiaría la relación de aspecto de los objetos y enseñaría a la regresión de cajas una forma incorrecta, por lo que se utiliza Letterbox (escalado que conserva la relación de aspecto + relleno gris).

Primero calcula la escala y después los márgenes; estos dos pasos determinan si el posprocesamiento puede restaurar las coordenadas de la imagen original.

$s = \min\left(\frac{640}{W_{src}},\ \frac{640}{H_{src}}\right)$

donde $W_{src}$ / $H_{src}$ son el ancho y el alto de la imagen original y $s$ es la escala. El nuevo tamaño tras el escalado es $(\mathrm{round}(W_{src}\cdot s),\ \mathrm{round}(H_{src}\cdot s))$, la parte restante se rellena uniformemente a izquierda y derecha y arriba y abajo con el valor de gris 114, y los márgenes se denotan como $d_w$ y $d_h$. La transformación inversa consiste simplemente en restar los márgenes de las coordenadas de las cajas generadas por el modelo y después dividir por la escala:

$x_{src} = \frac{x_{model} - d_w}{s}, \quad y_{src} = \frac{y_{model} - d_h}{s}$

El error más común aquí es tratar `dw` / `dh` como el tamaño escalado, u olvidar que la entrada de la red está organizada como CHW y pasarle directamente HWC. Al escribir el código, incorpora estos pasos en una función y haz que la transformación inversa reutilice los mismos `s`, `dw` y `dh`; así, el error se reduce a un máximo de 1 px debido al redondeo a enteros.

```python
import cv2
import numpy as np

def letterbox(img, new_shape=640, color=114):
    h, w = img.shape[:2]
    s = min(new_shape / w, new_shape / h)
    nw, nh = int(round(w * s)), int(round(h * s))
    resized = cv2.resize(img, (nw, nh), interpolation=cv2.INTER_LINEAR)
    canvas = np.full((new_shape, new_shape, 3), color, dtype=np.uint8)
    dw, dh = (new_shape - nw) // 2, (new_shape - nh) // 2
    canvas[dh:dh + nh, dw:dw + nw] = resized
    return canvas, s, dw, dh

def to_nchw_bgr2rgb(canvas):
    x = canvas[:, :, ::-1].astype(np.float32) / 255.0        # BGR -> RGB, normalized to 0-1
    return np.ascontiguousarray(x.transpose(2, 0, 1))[None]  # HWC -> 1CHW
```

El posprocesamiento consta de cuatro pasos, y `bev_detection` en el dispositivo sigue exactamente esta secuencia:

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/nms.png" alt="Non-maximum suppression (NMS)" /></div>

1. **Filtrado por confianza**: entre los 8400 puntos de predicción, las puntuaciones de clase del punto i están en `output[4 + c][i]`, no en «las columnas 5 a 84 de la fila i». Toma la puntuación de clase máxima de cada punto según esta disposición y descarta el punto completo si está por debajo del umbral `conf`. En esta máquina, `confidence_threshold` tiene un valor predeterminado de 0.25. Si hay muchas detecciones omitidas, redúcelo a 0.1 y vuelve a comprobar.

2. **Conversión de coordenadas**: convierte (cx, cy, w, h) en las esquinas superior izquierda e inferior derecha (x1, y1, x2, y2).

3. **Supresión de no máximos**: ordena por puntuación dentro de la misma clase y suprime las cajas cuya IoU con una caja ya conservada supere el umbral `iou`. En esta máquina, `nms_threshold` tiene un valor predeterminado de 0.45. Este paso se ejecuta en un solo hilo y tiene complejidad O(n²); con 8400 puntos candidatos, el peor caso requiere unos 35 millones de cálculos de IoU, lo que lo convierte en el coste que más conviene vigilar en este flujo.

4. **Restauración y recorte de coordenadas**: utiliza las dos fórmulas anteriores para volver a las coordenadas de la imagen original y después recorta las cajas a los límites de la imagen para que no se dibujen fuera del fotograma.

NMS se realiza por clase, por lo que se conservan dos objetos superpuestos de clases diferentes; por el contrario, si se asignan dos clases al mismo objeto, se superpondrán dos cajas. Si quieres que las distintas clases también se supriman entre sí, puedes cambiar a NMS independiente de la clase, que no se trata en esta página.

### Visión general: cómo funciona este flujo

Una vez vista la teoría, no te apresures a escribir comandos. Esta figura muestra el flujo completo de `bev_detection`:

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/m4_1_detection_pipeline.png" alt="Detection pipeline overview: the journey of one frame and model preparation" /></div>

**1. La cámara produce imágenes.** La cámara GMSL genera continuamente fotogramas desde `/dev/video0`, en formato YUY2 sin procesar.

**2. Decodificar y publicar.** `csi_camera_publisher.py` utiliza GStreamer para decodificar YUY2 en imágenes de color BGR, las empaqueta como `sensor_msgs/Image` y las publica en `/perception/cameras/front/image`. A partir de ese momento, cualquier nodo puede suscribirse a este flujo de imágenes. Si la fuente no es este script (por ejemplo, otro módulo publica en un espacio de nombres de imágenes diferente), puedes intercalar un `camera_adapter_node`, que solo reenvía y no participa en la inferencia.

**3. El nodo de detección recibe la tarea.** Cada vez que `yolo_trt_node` recibe un fotograma, hace tres cosas:

- **Preprocesamiento (CPU)**: escalado Letterbox a 640×640, relleno gris y conversión de BGR a RGB; es como colocar una foto grande en un marco cuadrado, guardando la escala y los márgenes para restaurarla después;
- **Inferencia (GPU)**: el motor TensorRT recibe `1×3×640×640` y genera `1×84×8400`: 8400 posiciones candidatas, cada una con las coordenadas de la caja y 80 puntuaciones de clase;
- **Posprocesamiento (CPU)**: filtrado por confianza (valor predeterminado 0.25), eliminación de duplicados mediante NMS (valor predeterminado 0.45) y restauración de las cajas a las coordenadas de la imagen original mediante la escala y los márgenes registrados durante el preprocesamiento.

**4. Publicar los resultados.** Las cajas detectadas se empaquetan como `vision_msgs/Detection2DArray` y se publican en `/perception/detections`, el mensaje estándar de detección 2D de ROS 2 que los componentes posteriores pueden consumir directamente. Este mensaje incorpora tres decisiones de diseño deliberadas: la marca de tiempo se hereda de la imagen de origen en lugar de generarse de nuevo, se publica un arreglo vacío incluso cuando no hay ningún objeto y `id` se deja vacío. Las dos primeras son fáciles de entender; `id` está reservado para el identificador de seguimiento del rastreador de la sección 4.2: si el nodo de detección lo rellenara, el seguimiento no podría distinguir «el objeto anterior del fotograma previo» de «un número inventado por el propio detector».

**5. Transferencia al seguimiento (línea discontinua).** Aquí termina la responsabilidad del nodo de detección: solo responde a «qué se vio en este fotograma». ByteTrack de la sección 4.2 se encarga de determinar «si es el mismo objetivo que en el fotograma anterior» y asigna un `id` de seguimiento estable a cada cuadro.

La rama de la derecha muestra de dónde procede el motor: `yolo11n.pt → yolo11n.onnx → trtexec --fp16 → yolo11n_fp16.engine`. El motor es un artefacto compilado para esta GPU; si se cambia el dispositivo o la versión de TensorRT, hay que volver a compilarlo. En la ruta principal, cada fotograma lo utiliza y ya no vuelve a acceder al modelo original.

Una última nota sobre QoS: todos los temas de imágenes usan `SensorDataQoS` (BEST_EFFORT); perder un fotograma no importa, mientras que retransmitir fotogramas antiguos solo acumula latencia. El suscriptor también debe usarlo; de lo contrario, DDS no establecerá una conexión, lo que se manifiesta como «el publicador tiene datos, pero el suscriptor no recibe nada». La sección de solución de problemas incluye un apartado específico sobre esto.

Con la visión general completa, el siguiente paso es poner en marcha la canalización y verificar cada decisión de diseño con `ros2 topic`.

## Práctica: ejecutar el modelo de detección y publicar en un tema de ROS 2

Cuatro pasos, cada uno con un resultado verificable. Todos los comandos se ejecutan en el J501 y el directorio de trabajo es `$M4_CODE_ROOT`. Antes de ejecutar nada, confirma que el modo de alimentación sea MAXN; de lo contrario, las cifras medidas después no serán comparables.

### Paso 1: confirmar el entorno, los artefactos del modelo y los nodos

Primero confirma que el modelo, las etiquetas y el nodo estén listos, para no confundir después un problema del entorno con un error de funcionamiento.

```bash
cd "$M4_CODE_ROOT"

# Model artifacts
ls -l models/m4/detection/engines/yolo11n_fp16.engine
ls -l models/m4/detection/labels/coco.names

# Installed executable
ls -l install/bev_detection/lib/bev_detection/yolo_trt_node

# Check the installed version
python3 -c "import tensorrt as trt; print('trt', trt.__version__)"   # 10.3.0
```

El motor, las etiquetas y el ejecutable son indispensables. La configuración en `4.1-yolo-object-detection/ros2/bev_detection/config/yolo.yaml` también declara `expected_trt_version: "10.3"`; si la versión no coincide, vuelve a compilar el motor en el dispositivo de destino.

### Paso 2: iniciar la demostración existente

Este paso pone en marcha la canalización de detección.

```bash
cd "$M4_CODE_ROOT"
./scripts/m4/run_m4_1_demo.sh
```

El script usa `CAMERA_SOURCE=csi` de forma predeterminada, lee `/dev/video0` y publica imágenes de 1920×1080@30 de forma predeterminada. Después envía las imágenes a `yolo_trt_node` y publica la imagen de depuración en `/perception/demo/m4_1`.

Opciones adicionales (todas son variables de entorno): `CAMERA_SOURCE`, `CAMERA_DEVICE`, `CAMERA_WIDTH` / `CAMERA_HEIGHT` / `CAMERA_FPS`, `VIEWER`, `DURATION`.

### Paso 3: verificar el mensaje de `/perception/detections`

A continuación, no te limites a comprobar si existe el tema; verifica una por una las tres decisiones de diseño deliberadas de la visión general.

```bash
ros2 topic list | grep perception
ros2 topic info -v /perception/detections
ros2 topic hz /perception/detections
ros2 topic echo /perception/detections --once
```

Compruébalas una por una:

- El **tipo de mensaje** es `vision_msgs/msg/Detection2DArray`;

- La **QoS** es `BEST_EFFORT` / `KEEP_LAST` (profundidad 10) / `VOLATILE`, correspondiente a `SensorDataQoS` en el lado del suscriptor;

- La **marca de tiempo y frame_id** coinciden con los de la imagen de origen, no con la hora actual. Compara los valores de `header.stamp` de `/perception/cameras/front/image` y `/perception/detections`; ambos deben ser idénticos;

- **Los fotogramas vacíos también publican mensajes**: apunta la cámara a una escena sin objetivos detectables y confirma que `/perception/detections` siga publicando continuamente, con `detections` como un arreglo vacío. Desconectar la cámara no sirve para probar este diseño, porque su premisa es «un fotograma de entrada que completó la inferencia». Para una comprobación rigurosa, usa `./scripts/m4/test_empty_frame_contract.sh`;

- **El campo `id` está vacío**: `ros2 topic echo /perception/detections --field detections[0].id` no debería mostrar ningún valor válido. Asignarlo es tarea de la sección 4.2.

### Paso 4: método de medición del rendimiento

Lo que necesitas al final es una medición que registre todas las condiciones, no una tasa de fotogramas aislada.

```bash
cd "$M4_CODE_ROOT"
./scripts/m4/run_m4_1_benchmark.sh 30
```

El script mide la tasa de fotogramas y la latencia de esta canalización con una entrada real de cámara, y los resultados se guardan en `output/m4/4.1`.

**Esta página no proporciona una tasa de fotogramas objetivo.** Hay dos razones: primero, dos documentos de diseño del repositorio ofrecen resultados contradictorios para el mismo motor y ninguno indica sus condiciones de medición; segundo, la propia tasa de fotogramas depende en gran medida del modo de alimentación, la resolución de la cámara y la escena. Debes registrar todas las condiciones y luego medirla por tu cuenta.

### Criterios de aceptación

| Comprobación                      | Criterio de aceptación                                                                                                                             | Si falla, inspecciona primero                                                                                              |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| Autocomprobación del entorno     | Existen los tres elementos: el motor, `coco.names` y `yolo_trt_node`; la versión de TensorRT es 10.3.x                                           | Si se ha ejecutado `colcon build`; si el motor se ha sustituido por uno compilado con otra versión de TensorRT |
| Mensaje y QoS            | El tipo de `/perception/detections` es `vision_msgs/msg/Detection2DArray`; la QoS es `BEST_EFFORT` / `KEEP_LAST` (profundidad 10) / `VOLATILE` | Si el suscriptor también usa `SensorDataQoS` (consulta «el componente posterior no recibe nada» en la solución de problemas)                  |
| Herencia de la marca de tiempo      | El `header.stamp` del mensaje de detección coincide con el de la imagen de origen                                                                            | Si alguien ha sustituido la marca de tiempo por `now()`                                                                    |
| Comportamiento con fotogramas vacíos       | El tema sigue publicando en una escena sin objetivos, con `detections` como un arreglo vacío                                                 | Si el nodo retorna antes de tiempo cuando el conjunto de cuadros está vacío                                                                       |
| Límite de responsabilidad | `detections[i].id` está vacío                                                                                                                | Si la lógica de ID del seguimiento se ha incorporado por error al nodo de detección                                               |
| Restablecimiento de coordenadas     | Verifica con un objetivo en una posición de píxeles conocida; el error de restablecimiento no supera 1 px                                                       | Si `dw` / `dh` usaron el tamaño escalado; si se recalculó `s`                                                     |
| Registro de medición         | Se indican las siete condiciones y se adjunta la salida sin procesar del script                                                                       | Si solo se copió la tasa de fotogramas y se omitieron las condiciones                                                        |

## Preguntas frecuentes y solución de problemas

### Los cuadros de detección están desplazados en conjunto o la escala es incorrecta

- **Síntoma**: las posiciones de los cuadros están desplazadas sistemáticamente hacia un lado, o los cuadros son más grandes o más pequeños que el objetivo, mientras que las clases y las confianzas son normales.

- **Causa**: la transformación inversa de Letterbox usó valores incorrectos de `dw` / `dh`, o la imagen se introdujo directamente en la red como HWC, o la escala se recalculó usando el tamaño estirado.

- **Solución**: primero imprime las dimensiones de los tensores de entrada y salida del modelo para confirmar su disposición; después dibuja una imagen cuadrada de tamaño conocido (por ejemplo, un marcador en ángulo recto de 100×100 píxeles) y pásala por toda la canalización, comprobando si el cuadro restablecido vuelve a su posición original con un error máximo de 1 px. Al corregirlo, haz que el preprocesamiento y el posprocesamiento compartan los mismos valores de `s`, `dw` y `dh`.

### La tasa de fotogramas está muy por debajo de lo esperado

- **Síntoma**: con un motor procedente de otro lugar o en otra máquina, la tasa de fotogramas difiere mucho para la misma entrada.

- **Causa**: lo más probable es que no sea la inferencia. Los casos habituales son el redimensionamiento fotograma a fotograma en la CPU durante el preprocesamiento, la espera síncrona de la GPU en cada fotograma, la carga efectiva de un motor FP32 o el recorrido de 8400 puntos de predicción en Python durante el posprocesamiento.

- **Solución**: usa `jtop` para consultar la utilización de la GPU; si está por debajo del 50 %, básicamente puedes concluir que el cuello de botella es la CPU o una espera síncrona. Mide por fotograma el tiempo de las tres etapas de preprocesamiento, inferencia y posprocesamiento, y corrige primero la más larga. Confirma que el nodo carga `yolo11n_fp16.engine` y no un motor FP32 que hayas sustituido por tu cuenta.

### La canalización de la cámara pierde fotogramas

- **Síntoma**: el vídeo se muestra, pero se entrecorta de vez en cuando, o las marcas de tiempo de los fotogramas leídos presentan grandes saltos.

- **Causa**: almacenamiento excesivo en búfer de la cámara, conversión de formato realizada en la CPU o una tasa de fotogramas realmente alcanzable inferior al valor configurado.

- **Solución**: primero verifica por separado la canalización de la cámara y la inferencia: ejecuta solo el nodo de publicación de la cámara y confirma que puede alcanzar de forma estable la tasa de fotogramas objetivo; después añade la detección. Si intentas diagnosticar ambos a la vez, no podrás determinar si el problema es de la cámara o de la inferencia.

### `/perception/detections` tiene datos, pero el componente posterior no recibe nada

- **Síntoma**: `ros2 topic hz /perception/detections` parece normal, pero un suscriptor que has escrito no recibe ni un solo mensaje y tampoco informa de ningún error.

- **Causa**: **incompatibilidad de QoS**. El publicador utiliza `SensorDataQoS` (BEST_EFFORT); si el suscriptor utiliza el valor predeterminado RELIABLE, DDS determina que ambos no pueden conectarse, simplemente no establece la conexión y no informa de ningún error.

- **Solución**: utiliza `ros2 topic info -v /perception/detections` para confirmar la QoS del publicador y cambia el suscriptor a `rclcpp::SensorDataQoS()` (C++) o `qos_profile_sensor_data` (Python). Este es el problema más común al suscribirse a temas de sensores en tiempo real.

### Los fotogramas de detección vacíos provocan recuentos anómalos de trayectorias en las etapas posteriores

- **Síntoma**: después de conectar la detección con 4.2, una trayectoria se interrumpe inmediatamente cuando el objetivo queda oculto, como si `lost_track_buffer` no funcionara.

- **Causa**: el nodo de detección decide no publicar los fotogramas en los que `detections` está vacío, o las etapas posteriores interpretan «un arreglo vacío» como «ningún mensaje recibido».

- **Solución**: confirma que el nodo de detección **publica cada fotograma** y que, para un fotograma vacío, publica un arreglo vacío; las etapas posteriores también deben tratar un arreglo vacío como una observación válida para incrementar el contador de pérdidas. Este diseño tiene una comprobación específica en los criterios de aceptación de M4.1; al modificar el nodo de detección, no añadas sin más un «retorno anticipado ante un conjunto vacío de cuadros».

> **Siguiente paso:** entrega el `/perception/detections` de esta página al seguimiento de múltiples objetos de 4.2. El seguimiento no vuelve a entrenar el detector ni cambia los resultados de detección; solo se encarga de asignar un ID estable a los cuadros del mismo objetivo. Tres aspectos de la detección afectan directamente al rendimiento del seguimiento: la precisión de las coordenadas de los cuadros, el umbral `iou` y si se siguen publicando los fotogramas vacíos. La división de responsabilidades ya se ha establecido en la visión general: el nodo de detección no rellena `id`, ya que esa es la tarea del seguimiento.

---

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintas formas de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
