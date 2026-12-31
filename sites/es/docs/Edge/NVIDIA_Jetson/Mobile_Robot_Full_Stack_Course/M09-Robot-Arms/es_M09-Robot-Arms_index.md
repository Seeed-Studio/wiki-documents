---
title: "M09 Brazos robóticos: curso full-stack de manipulación móvil en Jetson"
description: "El módulo de brazo robótico Jetson proporciona código y configuraciones de GitHub para el agarre accionado por servos, la recogida de plátanos y las tareas de manipulación móvil en M09."
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_m_robot_arms_overview
last_update:
  date: 12/24/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# M9 Brazos robóticos

> Los dedos se cierran, pero el plátano de juguete permanece sobre la paja.

## [9.1 Recogida y colocación con SO-101](/jetson_mobile_robot_so101_pick_and_place)

Los dedos se cierran, pero el plátano de juguete permanece sobre la paja. ¿Era incorrecta la lectura de profundidad o se detuvo la pinza demasiado arriba? Compara las imágenes de color y profundidad y, después, comprueba cada posición durante la recogida.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/07-so101-grasp.gif" alt="An SO-101 lifts a toy banana from the straw" /></div>

Prueba el [ejercicio sin conexión](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/mobile_manipulation/scripts/arm_only.py) en tu ordenador. Cambia la distancia y la altura del objetivo para encontrar la primera pose que el brazo no puede alcanzar.

Los temas previstos incluyen la calibración mano-ojo, MoveIt 2, Pinocchio y GraspNet.

## Lecturas adicionales · Aprender a agarrar mediante demostraciones

En el ejercicio sin conexión de la sección 9.1, alejaste el plátano para comprobar si la pinza aún podía alcanzarlo. Ahora imagina que un operador guía el brazo para recoger el plátano desde varias posiciones diferentes. ¿Cómo podría el robot aprender a agarrarlo a partir de esas demostraciones?

El [curso práctico de Seeed Studio sobre reBot Arm y NVIDIA Isaac](https://www.seeedstudio.com/sim-to-real-with-seeed-rebot-and-nvidia-isaac) utiliza el reBot Arm B601 RS para mostrar cómo grabar demostraciones teleoperadas con LeRobot, entrenar un modelo de visión-lenguaje-acción (VLA) e implementarlo en Jetson.

| Pregunta | Por dónde empezar en el curso |
| --- | --- |
| ¿Qué debes registrar durante una recogida? | Empieza por la sección 3.1 para ver cómo asociar cada fotograma de la cámara con los estados de las articulaciones y los comandos del operador registrados al mismo tiempo. |
| ¿Cómo puede la simulación complementar los datos del mundo real? | Lee las secciones 1.3 y 3.4–3.5 para explorar los desafíos de transferir habilidades de la simulación a un robot real. Aprende a recopilar demostraciones en Isaac Sim y a variar la apariencia de una escena con Cosmos Transfer. |
| ¿Cómo puedes saber si el brazo ha aprendido a agarrar? | Las secciones 3.2–3.3 explican cómo entrenar una política GR00T 1.7 y probarla en el brazo real. El capítulo 4 muestra cómo ejecutar el modelo en Jetson con TensorRT. |

Después de leer la sección 3.1, vuelve a reproducir la animación anterior y busca el fotograma en el que los dedos empiezan a cerrarse. ¿Puedes determinar a qué altura sobre la paja se encuentra la pinza solo a partir de esa imagen? ¿Cómo utilizarías la imagen de profundidad y los ángulos de las articulaciones de ese mismo instante para comprobar si la pinza había descendido lo suficiente para agarrar el plátano?

---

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
