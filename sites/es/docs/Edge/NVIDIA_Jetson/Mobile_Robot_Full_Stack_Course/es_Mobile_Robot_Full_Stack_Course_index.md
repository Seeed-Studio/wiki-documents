---
title: "Desarrollo full-stack de robots móviles en la práctica"
description: "Curso full-stack de robots móviles: Desarrollo full-stack de robots móviles en la práctica"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_course_overview
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones de los experimentos: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

<div align="center">

# Desarrollo full-stack de robots móviles en la práctica

### Un curso de código abierto sobre inteligencia incorporada y sistemas autónomos basado en reComputer J501 (Jetson AGX Orin)

Construye un ciclo completo de desarrollo de robótica móvil, desde la integración de sensores, la percepción mediante IA, SLAM y la navegación autónoma hasta la comprensión semántica, la visión activa y el agarre robótico.

[![Estado](https://img.shields.io/badge/Status-Work%20in%20Progress-orange)](#estado-del-proyecto)
[![Plataforma](https://img.shields.io/badge/Platform-reComputer%20J501-76B900)](#hardware-y-software)
[![JetPack](https://img.shields.io/badge/JetPack-6.2-76B900)](#hardware-y-software)
[![ROS](https://img.shields.io/badge/ROS%202-Humble-22314E)](#hardware-y-software)
[![Licencia](https://img.shields.io/badge/License-TBD-lightgrey)](#licencia-de-código-abierto)

</div>

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/images/readme_en.png" alt="image" /></div>

## Descripción general del proyecto

Este proyecto es un curso práctico de código abierto para desarrolladores de robótica, ingenieros de IA y estudiantes universitarios. Utiliza **Seeed Studio reComputer J501 (Jetson AGX Orin 32GB/64GB)** como plataforma de cómputo principal y abarca:

```text
Perception -> Cognition -> Decision -> Actuation -> Deployment
```

El curso hace hincapié en la integración de sistemas en robots reales, en lugar de explicar únicamente un algoritmo aislado. El contenido se publicará progresivamente. Si te interesa este proyecto, dale una estrella y contribuye con nosotros.


## Aspectos destacados del curso

- **Pila tecnológica completa**: abarca Jetson, ROS 2, visión, LiDAR, SLAM, Nav2, VLN, brazos robóticos y optimización del despliegue.
- **Progresión rigurosa**: comienza con los fundamentos de sensores y sistemas de coordenadas, y continúa con navegación, comprensión semántica y agarre.
- **Práctica con hardware real**: utiliza J501, cámaras, LiDAR, chasis, PTZ y brazos robóticos como plataforma principal de validación.
- **Resultados verificables por capítulo**: cada módulo proporciona código, configuración, pasos de los experimentos, resultados esperados y problemas comunes.
- **Orientado a la ingeniería**: el curso concluye con TensorRT, DeepStream, Isaac ROS, supervisión del sistema y OTA.


<a id="project-status"></a>

## Módulos del curso

El curso está planificado en **11 módulos, con unas 43 horas de clase** en total. A partir del **22 de julio de 2026**, se prevé completar un módulo cada dos semanas. Si no hay cambios importantes, se prevé completar todos los módulos antes del **22 de diciembre de 2026**.

| Módulo | Tema                                                                                                                                    | Contenido principal                                                                                   | Estado                                                               |
| ------ | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| M1     | Introducción a la plataforma y entorno de desarrollo                                                                                        | J501, JetPack, Docker, ROS 2                                                                   | ✅ Completado                                                          |
| M2     | Fundamentos de sistemas de visión                                                                                                                | CSI, GMSL2, RGB-D, calibración, BEV                                                            | ✅ Completado                                                          |
| M3     | LiDAR y fusión multisensor                                                       | LiDAR, IMU, GNSS, CAN-FD, PTP, EKF                                                             | ✅ Completado                                                          |
| M4     | Visión con IA y aceleración en el borde                                                                                                          | YOLO, seguimiento, segmentación, pose 6D, Isaac ROS                                               | ✅ Completado                                                          |
| M5     | Reconstrucción 3D y SLAM                                                                                                               | ORB-SLAM3, Fast-LIO, R3LIVE, 3DGS, mapas semánticos                                               | ✅ Completado                                                      |
| M6     | [Capa de decisión: localización, navegación y planificación de rutas](M06-Localization-Navigation-and-Path-Planning/M06-Localization-Navigation-and-Path-Planning_index.md) | Mapeo con LiDAR, guardado de mapas, relocalización con AMCL, planificación global/local, detección de obstáculos mediante nubes de puntos | ✅ Completado |
| M7     | [Navegación mediante visión y lenguaje](M07-Vision-Language-Navigation/M07-Vision-Language-Navigation_index.md) · [Código](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/code/README.md) | Fundamentos de VLN, principios de LightNav, simulación del chasis con Jetson, demostración de navegación hacia un refrigerador | ✅ Completado |
| M8     | [Capa de ejecución: estabilizador y visión activa](M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking.md) | Control PTZ, seguimiento de objetivos, coordinación del chasis | ✅ Completado |
| M9     | Brazo robótico y manipulación                                                                                                             | MoveIt 2, Pinocchio, calibración mano-ojo, GraspNet                                            | ⏳ Planificado                                                            |
| M10    | Proyectos integrados                                                                                                                      | inspección, BEV+3DGS, VLN, agarre semántico                                                   | ⏳ Planificado                                                            |

> El estado de progreso se actualizará a `✅ Completed` después de publicar cada módulo, junto con la documentación, el código, las configuraciones, los resultados de las pruebas y los vídeos de demostración correspondientes.


<a id="hardware-and-software"></a>

## Hardware principal

| Categoría | Configuración recomendada |
|---|---|
| Controlador principal | [reComputer Robotics J5012](https://www.seeedstudio.com/reComputer-Robotics-J5012-with-GMSL-extension-board-p-6682.html) |
| Visión | Cámaras CSI / GMSL2 / RGB-D |
| Localización | LiDAR, IMU, GNSS |
| Actuación | Chasis móvil, PTZ de 2 ejes, reBot o brazo robótico compatible |
| Bus | CAN-FD, UART, Ethernet |
| Alimentación | Sistema de alimentación para robot móvil |

No es necesario comprar todo el hardware de una vez. Los primeros módulos se pueden completar solo con el J501 y una cámara. El hardware relacionado con la navegación y el brazo robótico se puede añadir gradualmente más adelante.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/images/amr_structural_frame.jpg" alt="image" /></div>

### Lista de materiales del chasis

Visita [GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course) para obtener la lista de materiales (BOM) más reciente.

### SDK de Python para el chasis DM-H65

El repositorio incluye un [SDK de Python instalable para el chasis de dos ruedas DM-H65](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/README.md), con comunicación SocketCAN, control de tracción diferencial, diagnóstico mediante CLI, servicios de Jetson y una interfaz web para depuración remota. Esta integración solo utiliza Python; no se incluye ninguna implementación en C++.


## Estructura del repositorio

```text
mobile-robot-full-stack-course/
├── hardware/             # Hardware-related files
├── docs/                 # Course documentation
├── projects/             # Integrated projects
├── hardware/             # Mobile chassis Python drivers and WebUI
├── assets/               # Images and videos
├── README.md
├── README_CN.md
├── CONTRIBUTING.md
└── LICENSE
```


## Público destinatario y requisitos previos

Adecuado para:

- principiantes en ROS 2 y desarrollo de robótica;
- ingenieros de IA, visión artificial y computación en el borde;
- desarrolladores de AMR, AGV, robots de inspección y robots de servicio;
- estudiantes universitarios, docentes y equipos de laboratorio.

Se recomiendan conocimientos básicos de Linux, Python, Git y álgebra lineal. Los fundamentos de ROS 2, Docker y Jetson se presentarán en el curso.


<a id="open-source-license"></a>

## Licencia de código abierto

Este proyecto se publicará íntegramente como código abierto. Todo el contenido del curso desarrollado por el equipo se hará público, incluidos:

- documentación del curso e instrucciones de laboratorio;
- código fuente de ROS 2 y archivos de configuración;
- Dockerfiles, scripts de instalación y herramientas de despliegue;
- scripts de conversión de modelos, pruebas y evaluación del rendimiento;
- código de proyectos integrados y soluciones de integración de sistemas;
- datos de ejemplo, imágenes y recursos de demostración que puedan distribuirse públicamente.

Los términos específicos de la licencia se definirán en el archivo `LICENSE` de la raíz y en las notas de licencia específicas de cada subdirectorio. El código, la documentación, los datos y los archivos de diseño de hardware pueden utilizar distintas licencias de código abierto según el tipo de contenido.


## Notas de seguridad

Los sistemas robóticos incluyen baterías, motores, brazos robóticos y piezas que se mueven a gran velocidad. Antes de utilizar hardware real, asegúrate de:

- configurar una parada de emergencia;
- limitar la velocidad del chasis y del brazo robótico;
- comprobar la alimentación y el cableado;
- despejar el área de movimiento;
- completar primero la simulación o la validación a baja velocidad;
- evitar ejecutar políticas no verificadas en entornos concurridos.


## Comunidad

Únete a la comunidad para hacer preguntas, compartir tus proyectos y conectar con otros desarrolladores:

- [Discord](https://discord.gg/9PQnDAHmkK)
- [Grupo de Facebook](https://www.facebook.com/groups/rebotarm)


## Agradecimientos

Este curso utilizará o hará referencia a proyectos de código abierto, incluidos ROS 2, NVIDIA Jetson, Isaac ROS, Nav2, MoveIt 2, OpenCV, PyTorch, Open3D, ORB-SLAM3, Fast-LIO, LIO-SAM, 3D Gaussian Splatting, GraspNet y LeRobot.


<div align="center">

**De «ver» a «comprender», de la «movilidad autónoma» a la «manipulación autónoma».**

Marca con una estrella, sigue, crea una bifurcación y contribuye.

</div>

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
