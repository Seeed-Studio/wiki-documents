---
title: "4.3 Segmentación semántica: de las clases de píxeles a los candidatos a suelo"
description: "Curso integral de robótica móvil: 4.3 Segmentación semántica: de las clases de píxeles a los candidatos a suelo"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_semantic_segmentation_drivable_area_analysis
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 4.3 Segmentación semántica: de las clases de píxeles a los candidatos a suelo

## Qué explica este capítulo

### Punto de entrada al código del curso

Ejecuta este capítulo desde el directorio `code/` de M4 en el código fuente del curso que has clonado:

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

La detección de objetos dibuja cuadros alrededor de los objetos. La segmentación semántica predice una clase para **cada píxel** de una imagen. Muestra qué regiones se parecen a una carretera, una pared o un vehículo, y una asignación de clases puede convertir las regiones seleccionadas en una máscara de candidatos a suelo. Una clase predicha responde a «¿a qué se parece este píxel?». Por sí sola, no responde a «¿puede el robot pasar por aquí de forma segura?».

Este capítulo utiliza un modelo SegFormer-B0 con 19 clases de Cityscapes para explicar dos salidas. `/perception/semantic_mask` almacena un ID de clase para cada píxel. `/perception/drivable_mask` escribe 255 donde la clase predicha está seleccionada en la configuración y 0 en el resto. El segundo tópico conserva su nombre actual, pero su interpretación útil es **candidato a suelo**.

Al terminar, deberías poder distinguir tres tareas de segmentación, interpretar las métricas y los logits de segmentación, explicar por qué se restaura la geometría antes de asignar las clases finales e interpretar correctamente las dos máscaras.

### Vista previa de la ejecución

Desde `$M4_CODE_ROOT` en el Jetson, ejecuta la demostración independiente de segmentación:

```bash
./scripts/m4/run_m4_3_demo.sh
```

Para cambiar de módulo en un navegador, ejecuta `./scripts/m4/run_m4_web_hub.sh` en su lugar y abre `http://<Jetson-IP>:8080/m4/3`. Selecciona “4.3 Segmentation” para ver la imagen original, la vista semántica y la vista de candidatos a suelo. Ejecuta un modo a la vez.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.3_Semantic_Segmentation_and_Drivable_Area_Analysis/images/m4_runtime_m43_segmentation.png" alt="M4.3 semantic segmentation and ground-candidate view in the Jetson Hub" /></div>

*Un vídeo de una carretera al aire libre. El verde marca los píxeles que el modelo predice como carretera y que la asignación incluye en la máscara de candidatos a suelo.*

## 1. Clases de píxeles e instancias de objetos

Imagina un fotograma con dos coches, un tramo de carretera y una pared. Las tareas de segmentación se diferencian en si necesitan distinguir los dos coches:

| Tarea | Salida | ¿Puede separar los dos coches? |
| --- | --- | --- |
| Segmentación semántica | Un ID de clase por píxel | No; los píxeles de ambos coches están etiquetados como coche |
| Segmentación de instancias | Una máscara y un ID de instancia por objeto | Sí; cada coche tiene su propia máscara |
| Segmentación panóptica | Un resultado unificado para regiones como carretera y pared, además de instancias de objetos identificables | Sí, y conserva la clase de la región de carretera |

Este capítulo utiliza la **segmentación semántica** para asignar píxeles a clases como carretera, pared y coche. Una máscara semántica no tiene ID de objetivo, distancia ni altura. Seguir un coche concreto entre fotogramas también requiere información sobre la identidad del objeto.

## 2. Cómo se convierte una imagen en un mapa de clases

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.3_Semantic_Segmentation_and_Drivable_Area_Analysis/images/6a769168c7fb4465ce536068fb66a385a2afde28.png" alt="Segmentation pipeline: source image → letterbox → SegFormer-B0 logits → restore to the original size → semantic mask and ground candidates" /></div>

Un fotograma pasa por esta secuencia:

```text
Original image → aspect-preserving resize and letterbox padding → normalized input
               → SegFormer-B0 → class logits
               → restore logits to the original image geometry → pixelwise argmax
               → semantic mask → configured class mapping → ground-candidate mask
```

**Cambio de tamaño y relleno.** El modelo recibe una entrada de tamaño fijo, mientras que la imagen de la cámara tiene su propia relación de aspecto. Cambiar el tamaño sin estirar conserva las formas de los objetos; el relleno completa el área restante. El proceso registra la escala y el relleno para que la salida pueda alinearse con la imagen original. La implementación actual muestrea la imagen redimensionada mediante interpolación bilineal y después convierte sus colores al orden de canales y a los valores normalizados del modelo. Perder la geometría registrada desplazaría los límites de la máscara en el fotograma original.

Para una imagen original `W×H` y una entrada del modelo `Wm×Hm`, la escala es `min(Wm/W, Hm/H)`. Las dimensiones redimensionadas se redondean y el ancho o alto restante se convierte en relleno. La restauración debe utilizar las **dimensiones redondeadas y las posiciones de relleno reales**; estirar directamente el lienzo rellenado del modelo hasta el tamaño de la imagen original desalinearía las regiones.

**Logits.** Este modelo recibe una entrada de forma `[1,3,512,1024]` y produce logits de forma `[1,19,128,256]`: tamaño del lote, 19 clases y, después, alto y ancho a un cuarto de la resolución de entrada. Cada posición de salida tiene 19 puntuaciones. Se denominan logits y todavía no son probabilidades. La clase con la puntuación más alta puede convertirse en la clase final una vez que el resultado se haya restaurado a la imagen original.

**Restaurar antes de clasificar.** La implementación utiliza la escala y el relleno guardados para restaurar los logits de cada clase a las posiciones correspondientes de la imagen original mediante interpolación bilineal. El relleno no forma parte de la escena real. Después selecciona la clase con la puntuación más alta (argmax) en cada píxel. Esos ID de clase forman `/perception/semantic_mask`.

Considera un ejemplo didáctico con solo carretera y pared. En la posición de salida izquierda, los logits son `road=4, wall=0`; en la derecha son `road=0, wall=2`. En un punto situado al 60 % del recorrido de izquierda a derecha, la interpolación lineal da `road=1.6, wall=1.2`, por lo que carretera sigue ganando. Si primero se clasifica cada extremo y se amplía el mapa de clases mediante el muestreo del vecino más cercano, ese punto hereda pared desde la derecha. **Interpola las puntuaciones antes de elegir una clase** para conservar la competencia cerca de un límite.

Una geometría correcta no garantiza una clase correcta. La geometría determina dónde se dibuja una predicción; los pesos del modelo determinan qué se predice. Los muebles y cables de interiores difieren de las escenas y clases de un conjunto de datos de carreteras, por lo que la geometría por sí sola no puede eliminar esa discrepancia entre escenas.

## 3. Interpretación de las métricas de segmentación

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.3_Semantic_Segmentation_and_Drivable_Area_Analysis/images/9cdd9d6e2fa9a2e0ee913415eb2c10e57ebf6560.png" alt="TP / FP / FN and the IoU convention" /></div>

Evaluar un mapa de clases requiere una imagen de referencia con píxeles etiquetados. Para una clase, como carretera:

- **TP:** un píxel es carretera tanto en la referencia como en la predicción.
- **FP:** un píxel no es carretera en la referencia, pero se predice como carretera.
- **FN:** un píxel de carretera se predice como otra clase.

Para esa clase, `IoU = TP / (TP + FP + FN)`. **mIoU** calcula el promedio de los IoU de cada clase. La **exactitud por píxel** es la proporción de todos los píxeles clasificados correctamente. **FW-IoU** promedia los IoU de las clases con ponderaciones basadas en la proporción de píxeles de referencia de cada clase: `Σ(class frequency × class IoU)`.

En una imagen didáctica de 100 píxeles, supongamos que la referencia tiene 80 píxeles de suelo, 15 de pared y 5 de persona. Si un modelo predice suelo en todas partes, la exactitud por píxel sigue siendo del 80 %. El IoU de suelo es del 80 %, mientras que los IoU de pared y persona son cero, por lo que mIoU es aproximadamente del 26,7 % y FW-IoU es del 64 %. La misma predicción produce cifras diferentes porque las métricas plantean preguntas distintas: cuántos píxeles son correctos en total, qué resultado obtiene cada clase y cuánto contribuyen las clases frecuentes.

Examina también el **IoU por clase y la matriz de confusión**. Clasificar erróneamente muchos píxeles de persona como pared podría apenas cambiar la exactitud global y, sin embargo, ser muy importante para la tarea. Estas métricas describen la calidad de la predicción de clases; incluso una clase de suelo predicha correctamente no demuestra que el paso sea seguro.

## 4. Por qué este capítulo utiliza SegFormer-B0

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.3_Semantic_Segmentation_and_Drivable_Area_Analysis/images/aa16630b65003953c2aa5276a7a7bb82b2b29244.png" alt="SegFormer versus DeepLabV3+ architecture" /></div>

Los modelos de segmentación semántica extraen características de la imagen y las combinan en un mapa de puntuaciones de clase. Dos diseños habituales obtienen contexto de distintas maneras:

| Arquitectura | Cómo obtiene contexto | Cómo forma un resultado de segmentación |
| --- | --- | --- |
| SegFormer | Un Transformer MiT jerárquico extrae características a múltiples escalas | Un decodificador ligero compuesto íntegramente por MLP combina esas características en logits |
| DeepLabV3+ | Una red troncal convolucional utiliza convolución dilatada y ASPP para combinar información de distintos campos receptivos | Un decodificador combina características de capas menos profundas para refinar los límites de los objetos |

¿Por qué utilizar múltiples escalas? Una región amplia de carretera se beneficia de un contexto más extenso, mientras que un poste delgado o el límite de un objeto necesita detalles locales. SegFormer recopila información de características a varias resoluciones. DeepLabV3+ utiliza ramas de convolución dilatada con distintas tasas para observar diferentes rangos y después combina características de capas menos profundas para recuperar los límites.

El proceso que se ejecuta aquí utiliza SegFormer-B0, por lo que la idea clave es **características multiescala → logits → mapa de clases de la imagen original**. La tabla describe la arquitectura, no una clasificación universal de velocidad o exactitud. La selección del modelo depende de los datos etiquetados de la escena objetivo y de las condiciones de despliegue.

Lecturas adicionales: [artículo de SegFormer](https://arxiv.org/abs/2105.15203), [artículo de DeepLabV3+](https://arxiv.org/abs/1802.02611) y [documentación del modelo SegFormer](https://huggingface.co/docs/transformers/model_doc/segformer).

## 5. De la máscara semántica a los candidatos de suelo

Los ID de clase del modelo actual proceden de Cityscapes. La configuración `drivable_class_ids: [0]` selecciona el ID 0, `road`. La implementación primero crea una tabla de consulta a partir de la configuración y luego comprueba la clase predicha de cada píxel. Un ID seleccionado produce 255 en la máscara de candidatos; cualquier otro ID produce 0. Por tanto, un píxel de carretera pasa a ser 255, mientras que un píxel de acera (ID 1) permanece en 0. Añadir 1 a la lista cambia la asignación, no la predicción de clase original del modelo.

| Tópico | Significado del píxel | Pregunta que plantear |
| --- | --- | --- |
| `/perception/semantic_mask` | ID de clase de 0 a 18 | ¿Qué clase predijo el modelo aquí? |
| `/perception/drivable_mask` | 0 o 255 | ¿Se seleccionó esa clase predicha como candidata de suelo? |

«Transitable» en el nombre del tópico no significa que sea seguro atravesarlo. La máscara no sabe si la superficie puede soportar al robot, si hay un cable fino o un obstáculo elevado, ni si el cuerpo del robot cabe en el espacio. Proporciona una **pista semántica**; el movimiento seguro también requiere información geométrica, información sobre obstáculos y las dimensiones del robot.

## 6. Inspección de las dos salidas

Con la demostración independiente en ejecución, utiliza otra terminal con el entorno de ROS 2 cargado para inspeccionar ejemplos de cabeceras de los dos tópicos:

```bash
source "$M4_CODE_ROOT/ros2_ws/install/setup.bash"
ros2 topic echo /perception/semantic_mask --once --field header
ros2 topic echo /perception/drivable_mask --once --field header
```

En el navegador, alterna entre la imagen de origen, el mapa semántico y la vista de candidatos de suelo. Busca un límite entre la carretera y otra clase: primero observa dónde asigna clases el modelo y luego comprueba si la asignación selecciona solo las clases configuradas. Si un suelo interior se predice como carretera, interprétalo como un **candidato predicho de carretera**, no como una ruta aprobada para el robot.

### Comprueba lo aprendido

1. ¿Tienen dos coches contiguos ID diferentes en una máscara semántica? ¿Qué información adicional se necesita para distinguirlos entre fotogramas?
2. ¿Por qué restaurar los logits al tamaño de la imagen original antes de aplicar argmax? ¿Qué cambia si primero se clasifica el ejemplo del límite?
3. ¿Qué métrica puede seguir pareciendo alta cuando todos los píxeles se predicen como la clase más común? ¿Qué más deberías inspeccionar?
4. Si se añade la acera a `drivable_class_ids`, ¿qué cambia en la máscara semántica y en la máscara de candidatos de suelo?

**Respuestas:** 1. Ambos coches pertenecen a la clase coche; se necesitan ID de instancia o de seguimiento para distinguirlos a lo largo del tiempo. 2. Clasificar primero hace que el punto intermedio del ejemplo herede la clase pared y se pierda la información de puntuación que aún favorece a la carretera. 3. La precisión por píxel puede seguir siendo alta; inspecciona la IoU por clase, la mIoU y la matriz de confusión. 4. La máscara semántica no cambia; los píxeles predichos como acera pasan a ser 255 en la máscara de candidatos.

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
