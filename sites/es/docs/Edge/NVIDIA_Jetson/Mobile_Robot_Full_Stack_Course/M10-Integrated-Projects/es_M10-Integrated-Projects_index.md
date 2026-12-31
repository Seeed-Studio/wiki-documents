---
title: "Proyectos finales integrados M10 de robot móvil Jetson"
description: "Los proyectos finales M10 del robot móvil Jetson proporcionan código y ajustes de GitHub para la detección de plátanos basada en cámara, la navegación que tiene en cuenta vallas y las tareas de pick-and-place limitadas por la pinza."
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_m_integrated_projects_overview
last_update:
  date: 12/24/2026
  author: Youjiang
---

> Código y configuraciones de los experimentos: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# M10 Proyectos finales

> La cámara puede ver un plátano de juguete al otro lado de la valla mucho antes de que la pinza pueda alcanzarlo.

## Descripción general de los proyectos

La cámara puede ver un plátano de juguete al otro lado de la valla mucho antes de que la pinza pueda alcanzarlo. En la plaza de aparcamiento ocurre lo contrario. Cuanto más se acerca el robot, más cinta desaparece bajo el chasis.

En el primer proyecto decides cuánto debe desplazarse la base antes de que el brazo tome el relevo. En el segundo decides cuándo hay demasiado poca información visual para seguir retrocediendo.

| [10.1 Manipulación móvil](/jetson_mobile_robot_mobile_manipulation_so101) | [10.2 Aparcamiento marcha atrás guiado por visión](/jetson_mobile_robot_vision_guided_reverse_parking) |
| :---: | :---: |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M10-Integrated-Projects/10.1_Mobile_Manipulation/approach.gif" alt="The base approaches the fence before the arm reaches out" /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M10-Integrated-Projects/08-visual-parking.gif" alt="Supervised reversing and a BEV replay from a separate run" /> |
| [Código y ejemplo de agarre](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main/projects/mobile_manipulation) | [Código y ejemplo de aparcamiento](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main/projects/visual_parking) |

## Cómo estudiar este módulo

Elige cualquiera de los dos proyectos. Comienza con el 10.1 después de [9.1 Recogida y colocación](/jetson_mobile_robot_so101_pick_and_place), o con el 10.2 si has combinado las imágenes de cuatro cámaras para crear una vista envolvente. Ambos ejercicios sin conexión se ejecutan en un ordenador con Python 3.10.

| Práctica | En tu ordenador | En el robot |
| --- | --- | --- |
| 10.1 | Cambia la posición de un objetivo y comprueba cuándo puede alcanzarlo un brazo | J501, tracción diferencial, Gemini 2 y dos brazos SO-101 |
| 10.2 | Previsualiza una trayectoria a partir de las esquinas de la plaza e investiga una parada | J501, tracción diferencial con retroalimentación de las ruedas y cuatro cámaras de ojo de pez calibradas |

Ambos proyectos utilizan el servicio de chasis existente. El aparcamiento también requiere un servicio BEV. Completa el ejercicio sin conexión antes de conectar el hardware. Ejecuta un proyecto a la vez con un operador presente.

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
