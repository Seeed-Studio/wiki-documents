---
title: "9.1 Recogida y colocación con SO-101"
description: "Curso integral de robótica móvil: 9.1 Recogida y colocación con SO-101"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_so101_pick_and_place
last_update:
  date: 12/24/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 9.1 Recogida y colocación con SO-101

[M9 Brazos robóticos](M09-Robot-Arms_index.md) · [10.1 Manipulación móvil](../M10-Integrated-Projects/10.1_Mobile_Manipulation.md)

Observa los dedos mientras desciende la pinza. Deben quedar a ambos lados del plátano de juguete. Una vez que se cierren, el brazo debe levantar el plátano lo suficiente para superar la valla.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/07-so101-grasp.gif" alt="An SO-101 lifts the banana over the fence and places it in the tray" /></div>

*Figura 9.1-1. La cámara está situada entre dos brazos SO-101. Uno de ellos realiza la recogida desde una posición de montaje fija.*

## Objetivos de aprendizaje y requisitos previos

- Localizar un objeto mediante imágenes de color y profundidad.
- Comprobar si la pinza puede mantenerse sobre el objeto, descender y levantarlo.
- Utilizar la grabación para identificar dónde puede fallar una recogida.

La [calibración de la cámara](../M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration.md) y la [detección de objetos de M4](../M04-AI-Vision-And-Edge-Acceleration/M04-AI-Vision-And-Edge-Acceleration_index.md) proporcionan conocimientos previos útiles. La sección 3 se puede realizar sin un robot.

## 1. Localizar un punto de agarre

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/9.1_SO101_Pick_and_Place/rgbd.jpg" alt="A Gemini 2 color image and its aligned depth view" /></div>

*Figura 9.1-2. La Gemini 2 captura la imagen de color a la izquierda y la de profundidad a la derecha. Algunos píxeles no tienen datos de profundidad utilizables.*

Un cuadro delimitador puede incluir paja, postes de la valla y huecos. Utilizamos YOLO para segmentar el plátano y buscar lecturas de profundidad dentro de su contorno.

| Fotograma de la cámara | Segmentación con YOLO |
| :---: | :---: |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/9.1_SO101_Pick_and_Place/banana.png" alt="RGB crop from the camera recording" /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/9.1_SO101_Pick_and_Place/annotated.png" alt="The segmented banana above the fence" /> |

*Figura 9.1-3. Ejecutamos sin conexión los pesos YOLO26n-seg del robot sobre la imagen de la izquierda. La puntuación de 0,93 mide la confianza de la detección en este fotograma. No indica nada sobre la estabilidad del agarre.*

El [código de visión](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/mobile_manipulation/src/yolo_grasp.py) comienza con una ventana de 5 × 5 alrededor del centro del objetivo. Da preferencia a la mediana de las lecturas de profundidad válidas dentro de la máscara. Cuando hay muy pocas, comprueba los píxeles cercanos, amplía la ventana a 9 × 9 y luego a 15 × 15 y, por último, recurre a la mediana de todo el objetivo.

Para una imagen rectificada, sean `(u, v)` el píxel objetivo y `fx, fy, cx, cy` los parámetros intrínsecos de la cámara. El punto en coordenadas de la cámara es

```text
X = (u - cx) × Z / fx
Y = (v - cy) × Z / fy
Z = depth in metres
```

La cámara está situada entre los brazos. El [URDF](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/mobile_manipulation/models/dual_so101_gemini2_20mm.urdf) describe su posición con respecto al plano de montaje, `mount_plane`. Comprueba esta transformación si mueves el soporte de la cámara. Incluso una máscara precisa puede provocar fallos sistemáticos si el soporte se ha desplazado.

## 2. ¿Qué posiciones debe alcanzar la pinza?

En el sistema de coordenadas de montaje, `x` apunta hacia delante, `y` hacia la izquierda y `z` hacia arriba. La cámara mide un punto en la superficie del objeto. Para bajar los dedos a ambos lados, el [controlador](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/mobile_manipulation/src/robot_controller.py) ajusta ese punto mediante desplazamientos correspondientes al brazo seleccionado.

Supongamos que el punto de agarre corregido está a 5 cm por encima del plano de montaje. La pinza abierta se mantiene 6 cm por encima de ese punto, desciende para cerrarse alrededor del objeto y luego lo levanta 8 cm. Las tres alturas son **11, 5 y 13 cm**.

El [solucionador de cinemática inversa](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/mobile_manipulation/src/kinematics.py) calcula los ángulos de las articulaciones para cada posición y los utiliza como punto de partida para la siguiente. Comprobar las tres antes de mover el brazo permite detectar casos en los que puede alcanzar el objeto, pero no levantarlo.

## 3. Ejercicio sin conexión: alejar el plátano

Comienza en la raíz del [repositorio del curso](https://github.com/Seeed-Projects/mobile-robot-full-stack-course). Este ejercicio utiliza el modelo del brazo izquierdo y no necesita cámara, dispositivo serie ni ningún servicio en ejecución.

```bash
cd projects/mobile_manipulation
python3.10 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python scripts/arm_only.py
```

El objetivo predeterminado `(0.18, 0.14, 0.05)` es un ejemplo didáctico expresado en metros, con los desplazamientos ya aplicados. Las coordenadas son independientes de la grabación.

| Salida | Altura | Movimiento que se debe comprobar |
| --- | ---: | --- |
| `hover` | 11 cm | Mantener la pinza abierta sobre el objeto |
| `grasp` | 5 cm | Descender y cerrar los dedos |
| `lift` | 13 cm | Levantar el objeto |

Las tres comprobaciones deberían indicar `OK`. Mueve el objetivo a 90 cm hacia delante, sin cambiar su posición lateral ni su altura.

```bash
python scripts/arm_only.py --xyz 0.90 0.14 0.05
```

La primera línea ahora muestra `hover` y `UNREACHABLE`. El brazo no puede alcanzar la posición inicial sobre el plátano, por lo que el ejercicio se detiene. Prueba algunas distancias intermedias. ¿Hasta qué distancia puede el brazo alcanzar las tres posiciones a estas alturas?

El script completo del ejercicio está disponible en GitHub: [arm_only.py](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/mobile_manipulation/scripts/arm_only.py).

## 4. Comprobar la recogida y la colocación en vídeo

| Aproximación | Colocación |
| :---: | :---: |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/9.1_SO101_Pick_and_Place/grip.jpg" alt="Gripper descending toward the banana" /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/9.1_SO101_Pick_and_Place/place.jpg" alt="Arm carrying the banana back over the tray" /> |

Después de levantar el objeto, el brazo se mueve a una posición predefinida sobre la bandeja, abre la pinza y se repliega. El ejercicio comprueba los ángulos de las articulaciones en tres posiciones. Observa el vídeo para verificar que el plátano permanece entre los dedos, supera la valla y cae en la bandeja.

| Síntoma | Primera comprobación |
| --- | --- |
| Detección sin punto de agarre | Inspecciona la cobertura de profundidad y la alineación entre RGB y profundidad. |
| Fallos repetidos en una dirección | Comprueba la transformación de la cámara, los ceros de las articulaciones y los desplazamientos de cada brazo. |
| La pinza se cierra sin agarrar nada | Comprueba desde un lado la altura de descenso, la orientación de la muñeca y la separación de los dedos. |

[Siguiente · 10.1 Manipulación móvil](../M10-Integrated-Projects/10.1_Mobile_Manipulation.md)

---

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diferentes tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender distintas preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
