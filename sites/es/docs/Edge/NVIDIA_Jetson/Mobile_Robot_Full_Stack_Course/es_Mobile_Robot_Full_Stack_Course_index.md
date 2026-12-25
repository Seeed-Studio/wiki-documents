---
title: "Desarrollo integral de robots móviles en la práctica"
description: "Curso de desarrollo integral de robots móviles: construye un robot móvil, desde sensores y percepción con IA hasta SLAM, Nav2, navegación visión-lenguaje y manipulación con reComputer J501"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_course_overview
last_update:
  date: 12/25/2026
  author: Youjiang
createdAt: '2026-12-11'
url: https://wiki.seeedstudio.com/es/jetson_mobile_robot_course_overview/
updatedAt: '2026-12-15'
---

> Código y configuraciones de los experimentos: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

<div align="center">

# Desarrollo integral de robots móviles en la práctica
</div>

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/course/banner-en.png" alt="The J501 dual-arm robot with cameras, LiDAR, SLAM, Nav2, VLN and active vision" /></div>

## Demostración del robot

| `SIM` **[Búsqueda de un sofá con VLN](M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control.md)** | `REAL` **[Recogida y colocación con SO-101](M09-Robot-Arms/9.1_SO101_Pick_and_Place.md)** |
| :---: | :---: |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/01-vln-sofa.webp" alt="A simulated robot crosses the doorway and approaches the white sofa. Sped up." /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/07-so101-grasp.gif" alt="One SO-101 arm lifts a toy banana over the fence and places it in the tray." /> |
| `REAL` **[Mapeo con LiDAR](M06-Localization-Navigation-and-Path-Planning/6.1_Nav2_Setup_and_Configuration.md)** | `REAL` **[Seguimiento con gimbal](M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking.md)** |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/03-lidar-mapping.webp" alt="The occupancy grid updates as the robot drives between desks." /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/04-gimbal-tracking.webp" alt="A pan-tilt camera tracks a moving banana. The inset shows the detection box." /> |
| `REPLAY` **[Correspondencia estéreo](M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration.md)** | `REAL` **[Vista panorámica](M02-Fundamentals-of-Vision-Systems/2.4_Multi-Camera_BEV_Stitching.md)** |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/05-stereo-matches.webp" alt="Two detectors match 13 and 28 shared corners on the same pair of front camera images." /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/06-surround-view.webp" alt="A person passes a parked robot. Two stitching versions use the same four camera feeds." /> |
| `3D` **[Montaje del J501](#actualizaciones-del-robot)** | `REAL` **[Marcha atrás guiada por visión](M10-Integrated-Projects/10.2_Vision_Based_Parking.md)** |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/02-j501-assembly.webp" alt="The J501, chassis, battery, sensors and two optional SO-101 arms come together." /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M10-Integrated-Projects/08-visual-parking.gif" alt="Supervised reversing next to a BEV replay from a separate run." /> |

## Descripción general del proyecto

Construye un robot móvil con **reComputer J501 y ROS 2**. Empieza conectando una cámara y un sensor LiDAR. Después, enseña al robot a reconocer objetos y mapear una habitación mientras se desplaza.

En la simulación, elige un destino en el mapa y observa cómo el robot navega alrededor de los obstáculos para llegar hasta él. Después, prueba a darle una sola instrucción: «Encuentra el refrigerador». Esta vez, el robot utiliza su cámara para elegir una ruta sobre la marcha.

## Primeros pasos

El curso tiene **10 módulos**. Puedes empezar antes de terminar de construir el robot.

- **¿Aún no tienes un robot?** Abre una [sesión de navegación grabada](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/code/evidence/README.md). El modelo propuso cinco rutas, pero el controlador solo aceptó las cuatro primeras. Compara los fotogramas de la cámara y las comprobaciones de las rutas para entender por qué rechazó la quinta.

- **Prueba la navegación en tu ordenador.** Sigue la [lección 6.1](M06-Localization-Navigation-and-Path-Planning/6.1_Nav2_Setup_and_Configuration.md) para mapear una habitación en Gazebo Fortress con ROS 2 Humble en Ubuntu 22.04. Guarda el mapa, reinicia la simulación y comprueba si el robot puede encontrar su posición en el mapa.

- **¿Acabas de recibir un J501?** [Instala JetPack](M01-Platform-and-Dev-Environment/1.2_System_Flashing_and_Basic_Configuration.md) y [ejecuta tu primer nodo de ROS 2](M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble.md). Si el chasis está montado, utiliza la [guía del SDK](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/README_EN.md) para comprobar el cableado y la interfaz CAN. Después, [lee el estado del motor](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/examples/read_status.py) sin girar las ruedas.

- **Dale al robot una tarea en lenguaje natural.** Descubre [cómo LightNav utiliza imágenes de la cámara e instrucciones para elegir una ruta](M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN.md). Sigue la [guía de laboratorio](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md) para configurar los pesos del modelo y la escena; después, prueba «Encuentra el refrigerador» en la [simulación de la lección 7.3](M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control.md).

## Aspectos destacados del curso

| Tema | Pruébalo tú mismo |
| --- | --- |
| **Sincronización de cámaras** | Lee un reloj en cuatro vistas de ojo de pez para comprobar que las cámaras coinciden. |
| **IA en el borde** | Ejecuta YOLO con TensorRT en Jetson y sigue cada objeto detectado mediante su identificador de seguimiento. |
| **Mapeo** | Regresa al punto de partida y observa cómo el cierre de bucle corrige un mapa. |
| **Navegación** | Coloca un cono que no esté en el mapa en la trayectoria del robot y compara DWB con MPPI. |
| **Lenguaje** | Sigue una predicción de LightNav desde un fotograma de la cámara y una instrucción hasta un conjunto de puntos de ruta. |
| **Actuación** | Convierte el error de imagen en comandos de giro e inclinación que devuelvan un objetivo en movimiento al centro. |

## Itinerario del curso

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/course/roadmap-en.png" alt="Course roadmap: M9 covers pick and place, M10 covers mobile manipulation and reverse parking" /></div>

Si eres principiante en robótica móvil, empieza por M1 y sigue las flechas continuas.

**Después de M4, puedes ir directamente a la simulación «Encuentra el refrigerador» en M7.** M6 trata la navegación y la evasión de obstáculos. Puedes cursarlo antes de M7 o volver a él después del experimento. Eso es lo que significa la flecha discontinua de M6 a M7.

## Módulos del curso

**33 lecciones tienen puntos de acceso en inglés y chino.** Abre el número de una lección para consultar su guía. La lección 1.3 remite al curso introductorio de Jetson para instalar las herramientas.

| Módulo | Resultados y lecciones | Estado |
| --- | --- | --- |
| **[M1 · Configuración de Jetson](M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview.md)** | Configura JetPack y ejecuta un nodo de ROS 2. [1.1 Hardware](M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview.md) · [1.2 Flasheo](M01-Platform-and-Dev-Environment/1.2_System_Flashing_and_Basic_Configuration.md) · [1.3 Herramientas](M01-Platform-and-Dev-Environment/1.3_Installation_of_Common_Tools.md) · [1.4 Nodos de ROS 2](M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble.md) | Listo |
| **[M2 · Sistemas de cámaras](M02-Fundamentals-of-Vision-Systems/M02-Fundamentals-of-Vision-Systems_index.md)** | Sincroniza cámaras y combina sus imágenes en una vista cenital. [2.1 GMSL2](M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration.md) · [2.2 Profundidad](M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception.md) · [2.3 Calibración](M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration.md) · [2.4 Composición de imágenes BEV](M02-Fundamentals-of-Vision-Systems/2.4_Multi-Camera_BEV_Stitching.md) | Listo |
| **[M3 · Fusión de sensores](M03-LiDAR-and-Multi-Sensor-Fusion/M03-LiDAR-and-Multi-Sensor-Fusion_index.md)** | Combina datos de LiDAR, IMU y ruedas. [3.1 Nubes de puntos](M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing.md) · [3.2 IMU y CAN-FD](M03-LiDAR-and-Multi-Sensor-Fusion/3.2_IMU_GNSS_and_CAN-FD_Integration.md) · [3.3 Alineación](M03-LiDAR-and-Multi-Sensor-Fusion/3.3_Multi-Sensor_Time_Synchronization_and_Spatial_Alignment.md) · [3.4 EKF](M03-LiDAR-and-Multi-Sensor-Fusion/3.4_EKF_and_State_Estimation.md) | Listo |
| **[M4 · Visión con IA](M04-AI-Vision-And-Edge-Acceleration/M04-AI-Vision-And-Edge-Acceleration_index.md)** | Implementa modelos de detección, seguimiento y segmentación. [4.1 YOLO y TensorRT](M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment.md) · [4.2 Seguimiento](M04-AI-Vision-And-Edge-Acceleration/4.2_Multi-Object_Tracking.md) · [4.3 Máscaras de píxeles](M04-AI-Vision-And-Edge-Acceleration/4.3_Semantic_Segmentation_and_Drivable_Area_Analysis.md) · [4.4 Pose con Isaac ROS](M04-AI-Vision-And-Edge-Acceleration/4.4_Isaac_ROS_FoundationPose_and_Acceleration.md) · [4.5 Pose 6D nativa](M04-AI-Vision-And-Edge-Acceleration/4.5_Native_FoundationPose_6D_Pose.md) | Listo |
| **[M5 · Mapeo 3D y SLAM](M05-3D-Reconstruction-and-SLAM/M05-3D-Reconstruction-and-SLAM_index.md)** | Corrige la deriva mediante el cierre de bucle y construye un mapa 3D. [5.1 Odometría](M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO.md) · [5.2 Cierre de bucle](M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization.md) · [5.3 Geometría 3D](M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction.md) · [5.4 Mapas semánticos](M05-3D-Reconstruction-and-SLAM/5.4_Semantic_Mapping_From_Geometry_to_Scene_Understanding.md) · [5.5 Reutilización de mapas](M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface.md) | Listo |
| **[M6 · Navegación](M06-Localization-Navigation-and-Path-Planning/M06-Localization-Navigation-and-Path-Planning_index.md)** | Mapea, localiza y evita obstáculos con Nav2. [6.1 Configuración de Nav2](M06-Localization-Navigation-and-Path-Planning/6.1_Nav2_Setup_and_Configuration.md) · [6.2 Planificación de rutas](M06-Localization-Navigation-and-Path-Planning/6.2_Global_and_Local_Path_Planning.md) · [6.3 Obstáculos dinámicos](M06-Localization-Navigation-and-Path-Planning/6.3_Dynamic_Obstacle_Avoidance_and_Pedestrian_Prediction.md) · [6.4 Equipos de varios robots](M06-Localization-Navigation-and-Path-Planning/6.4_Multi-Robot_Collaboration_and_Formation_Navigation.md) | Listo |
| **[M7 · Navegación visión-lenguaje](M07-Vision-Language-Navigation/M07-Vision-Language-Navigation_index.md)** | Ejecuta un bucle de control de LightNav en MuJoCo. [7.1 Fundamentos de VLN](M07-Vision-Language-Navigation/7.1_VLN_Fundamentals.md) · [7.2 LightNav](M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN.md) · [7.3 Control de bucle cerrado](M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control.md) | Listo |
| **[M8 · Visión activa](M08-PTZ-and-Active-Vision/M08-PTZ-and-Active-Vision_index.md)** | Utiliza el error de imagen para orientar el gimbal. [8.1 Seguimiento con gimbal](M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking.md) · 8.2 Control del gimbal y la base (en curso) | Listo |
| **[M9 · Brazos robóticos](M09-Robot-Arms/M09-Robot-Arms_index.md)** | Localiza un punto de agarre a partir de la profundidad y comprueba el alcance de la pinza. [9.1 Recogida y colocación con SO-101](M09-Robot-Arms/9.1_SO101_Pick_and_Place.md) | Listo |
| **[M10 · Proyectos finales](M10-Integrated-Projects/M10-Integrated-Projects_index.md)** | [10.1 Manipulación móvil](M10-Integrated-Projects/10.1_Mobile_Manipulation.md) · [10.2 Aparcamiento marcha atrás guiado por visión](M10-Integrated-Projects/10.2_Vision_Based_Parking.md) | Listo |

## Hardware principal

Elige el equipo según la práctica. M6 se ejecuta en simulación, la lección 8.1 funciona sin una base móvil y el montaje del chasis se puede realizar sin brazos.

| Parte | Configuración del curso |
| --- | --- |
| Computación | reComputer Robotics J5012 con Jetson AGX Orin, JetPack 6.2 y ROS 2 Humble |
| Visión | Comienza con una cámara. Elige CSI, GMSL2 o RGB-D para la práctica seleccionada. |
| Localización | LiDAR, IMU y odometría de ruedas, con GNSS para trabajos en exteriores. |
| Accionamiento | Tracción diferencial DM-H65 y una unidad de giro e inclinación. Los dos brazos SO-101 son opcionales. |
| Interfaces | CAN-FD, UART o Ethernet para sensores. El controlador del chasis utiliza CAN clásico. |
| Alimentación | Batería del chasis y fuentes de alimentación adecuadas para cada dispositivo. Comprueba las especificaciones de entrada de cada uno. |

### Lista de materiales del chasis

Los siguientes precios son precios de referencia del documento original. No incluyen gastos de envío, impuestos, aranceles de importación ni fluctuaciones de precios.

#### Componentes mecánicos y eléctricos

| Componente | Modelo / Especificación | Cantidad | Precio unitario de referencia | Total de referencia | Enlace de compra |
| --- | --- | ---: | ---: | ---: | --- |
| Motor de buje (con controlador) | DM-H65 | 2 | USD 102.00 | USD 204.00 | [Taobao](https://item.taobao.com/item.htm?id=1002963236796) |
| Rueda giratoria | 2 pulgadas | 4 | USD 1.25 | USD 5.00 | [Taobao](https://item.taobao.com/item.htm?id=983591596145) |
| Guía lineal de eje cilíndrico | 10 × 100 mm | 4 | USD 1.65 | USD 6.60 | [Tmall](https://detail.tmall.com/item.htm?id=1059125228704&skuId=6265384679529) |
| Bloque de rodamiento lineal tipo caja SCS | 10 mm | 4 | USD 1.20 | USD 4.80 | [Tmall](https://detail.tmall.com/item.htm?id=768281961318&skuId=5270283392468) |
| Resorte de compresión | 1 × 12 × 90 mm | 4 | USD 0.80 | USD 3.20 | [Tmall](https://detail.tmall.com/item.htm?id=681532707350&skuId=5054730067587) |
| Batería de litio | 48 V, 20 Ah | 1 | USD 45.00 | USD 45.00 | [Taobao](https://item.taobao.com/item.htm?id=742408712433) |
| Juego de tornillos y tuercas | M5 × 8 | 50 | -- | CNY 3.69 | [Tmall](https://detail.tmall.com/item.htm?id=733911022247) |
| Juego de tornillos y tuercas | M5 × 16 | 20 | -- | CNY 3.42 | [Tmall](https://detail.tmall.com/item.htm?id=670156781468) |

**Subtotal de referencia: USD 269.60 + CNY 7.11**

#### Perfiles de aluminio y conectores

El documento original solo proporciona los siguientes totales de referencia, no los precios unitarios individuales.

| Componente | Longitud | Cantidad | Total de referencia | Enlace de compra |
| --- | ---: | ---: | ---: | --- |
| Perfil de aluminio anodizado plateado de la serie 20, estándar europeo | 450 mm | 8 | CNY 50.00 | [Taobao](https://item.taobao.com/item.htm?id=758268175413) |
| Perfil de aluminio anodizado plateado de la serie 20, estándar europeo | 490 mm | 4 | CNY 27.00 | [Taobao](https://item.taobao.com/item.htm?id=758268175413) |
| Perfil de aluminio anodizado plateado de la serie 20, estándar europeo | 116 mm | 8 | CNY 13.00 | [Taobao](https://item.taobao.com/item.htm?id=758268175413) |
| Escuadra de la serie 20, estándar europeo | No especificada | 50 | CNY 35.00 | [Taobao](https://item.taobao.com/item.htm?id=758268175413) |

**Subtotal de referencia: CNY 125.00**

> Nota: Estos costes son solo orientativos. Los costes reales de adquisición dependen de los precios en el momento de la compra, los gastos de envío y los impuestos aplicables.

#### Diseño del chasis

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/hardware/chassis-cad.jpg" alt="Chassis CAD with front and side views on the left and top view on the right" /></div>

El chasis utiliza perfiles de aluminio de la serie 20 y escuadras. Un motor de buje DM-H65 impulsa cada lado. El robot gira variando la velocidad de las ruedas. Cuatro ruedas giratorias sostienen la estructura y una batería de 48 V alimenta la base.

<a id="robot-updates"></a>

### Actualizaciones del robot

| Modelo de simulación de dos brazos | Vista lateral |
| :---: | :---: |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/hardware/vln-assembly.png" alt="VLN model with cameras, LiDAR and two SO-101 arms" /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/hardware/vln-side.png" alt="Side view of the upper deck and folded arms" /> |

**Hardware.** La base se desplaza hasta que el objeto queda a su alcance y, a continuación, uno de los dos brazos SO-101 lo coloca en la bandeja. Para dar marcha atrás, el robot utiliza una vista combinada de cuatro cámaras de ojo de pez para alinearse con el espacio de estacionamiento. [Explora ambos proyectos](M10-Integrated-Projects/M10-Integrated-Projects_index.md).

### SDK de Python para el chasis DM-H65

El SDK de Python utiliza SocketCAN para la tracción diferencial. Incluye diagnósticos por CLI, una interfaz web y un puente de velocidad para ROS 2. Ajusta la interfaz CAN del ejemplo a tu cableado. La interfaz web y el control de velocidad de ROS 2 son mutuamente excluyentes.

[Instalación](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/README_EN.md) · [Ejemplo de solo lectura](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/examples/read_status.py) · [API de Python](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/docs/PYTHON_API.md) · [Puente de ROS 2](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/docs/ROS2.md)


## Notas de seguridad

> Antes de encender el hardware, comprueba la alimentación, el cableado y la parada de emergencia. Despeja toda la zona de movimiento de las ruedas y los brazos. Prueba primero las nuevas políticas en simulación y después a baja velocidad y bajo supervisión. Mantén las políticas no verificadas alejadas de las multitudes.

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
