---
title: "Robot móvil NVIDIA Jetson M08: gimbal PTZ y visión activa"
description: "Curso integral de robótica móvil: M8 Capa de ejecución: gimbal y visión activa"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_m_ptz_and_active_vision_overview
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# M8 Capa de ejecución: gimbal y visión activa

[Inglés](/es/jetson_mobile_robot_m_ptz_and_active_vision_overview)

> Deja de limitarte a recibir imágenes; decide hacia dónde mirar.

Los capítulos de percepción y decisión responden a qué hay en el entorno y adónde ir. En la capa de ejecución, el robot debe moverse para obtener información. Este módulo se centra en un gimbal de dos ejes: primero aborda la diferencia entre visión pasiva y activa, después el bucle que convierte un error de imagen en un ángulo del motor y, por último, una configuración de cámara y servomotores en un Jetson que mantiene a la vista un objetivo en movimiento.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/01-gimbal-hardware.png" alt="A dual-axis motorized gimbal" /></div>

*Un gimbal motorizado de dos ejes con un módulo de cámara, que redirige el campo de visión mediante rotación horizontal y vertical.*

## Cómo estudiar este módulo

| Capítulo | Pregunta central | Resultado |
| --- | --- | --- |
| [8.1 Control de motores del gimbal y seguimiento activo de objetivos](/es/jetson_mobile_robot_gimbal_motor_control_active_target) | ¿Cómo se convierte el desplazamiento de un cuadro de detección en un comando de ángulo para el gimbal? | Un registro de una ejecución de seguimiento de un plátano |
| 8.2 Coordinación entre el gimbal y el chasis y servocontrol visual (en curso) | ¿Cómo sigue el chasis a un objetivo en lugar de limitarse a girar hacia él? | Un experimento de seguimiento de objetivos |

El capítulo 8.1 es independiente: requiere un Jetson con una cámara USB, un gimbal con servomotores y realimentación de posición, y un objetivo detectable. El capítulo 8.2 añade un chasis móvil, ampliando la capacidad de seguimiento visual a seguimiento mediante desplazamiento.

## Estructura de directorios

```text
M08-PTZ-and-Active-Vision/
├── README.md                        # this page
├── README_zh_CN.md
└── 8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/
    ├── README_en_US.md              # chapter text and lab procedure
    ├── README_zh_CN.md
    └── assets/images/               # figures
```

Se añadirá una lista de sumas de comprobación del módulo cuando el código correspondiente esté en el repositorio.

## Requisitos previos y hardware

Antes de abordar el capítulo 8.1, es útil estar familiarizado con la formación de imágenes de cámara y los cuadros de detección (consulta los capítulos correspondientes de M2 y M4). El capítulo no depende del contenido de mapeo y navegación de M6. La práctica presupone conocimientos básicos de la terminal de Linux y de Python.

| Elemento | Dispositivo utilizado en 8.1 |
| --- | --- |
| Computación | reComputer Robotics J5012 |
| Visión | Cámara de profundidad USB Orbbec Gemini 335Lg |
| Actuación | Gimbal de dos ejes con servomotores WHEELTEC C06 + fuente de alimentación externa de 12 V |
| Objetivo | Un plátano (fácil de detectar y geométricamente estable) |

Se pueden utilizar dispositivos equivalentes, pero será necesario ajustar los nodos de dispositivo y el programa de control del gimbal en consecuencia.

## Estado actual

**Texto de 8.1:** completo en inglés y chino; abarca conceptos de visión activa, estructura del gimbal, cálculo del error de imagen, fundamentos de PID, cuestiones de ingeniería y el procedimiento completo de la práctica.

**Coordinación entre el gimbal y el chasis de 8.2:** en curso. Introduce un chasis móvil y aborda el servocontrol visual, el mantenimiento de la distancia y la coordinación cuando el gimbal alcanza su límite.

**Código:** aún no está incluido en este repositorio. Los comandos de la práctica hacen referencia a `~/active-gimbal-lab` en la máquina del experimento, que contiene los dos scripts de entrada `gimbal_move.py` y `active_gimbal_tracking.py`. Se añadirán aquí las instrucciones de inicio cuando el código esté organizado en el repositorio.

## Véase también

- [8.1 Control de motores del gimbal y seguimiento activo de objetivos](/es/jetson_mobile_robot_gimbal_motor_control_active_target)
- [Descripción general del curso](/es/jetson_mobile_robot_course_overview)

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
