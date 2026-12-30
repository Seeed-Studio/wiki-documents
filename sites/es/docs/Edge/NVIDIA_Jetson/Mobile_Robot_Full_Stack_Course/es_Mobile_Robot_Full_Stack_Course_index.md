---
title: "Curso de desarrollo full-stack de robots móviles NVIDIA Jetson"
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

| `SIM` **[Búsqueda de un sofá con VLN](/jetson_mobile_robot_navigation_prediction_closed_loop_control)** | `REAL` **[Recogida y colocación con SO-101](/jetson_mobile_robot_so101_pick_and_place)** |
| :---: | :---: |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/01-vln-sofa.webp" alt="A simulated robot crosses the doorway and approaches the white sofa. Sped up." /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/07-so101-grasp.gif" alt="One SO-101 arm lifts a toy banana over the fence and places it in the tray." /> |
| `REAL` **[Mapeo con LiDAR](/jetson_mobile_robot_nav_setup_configuration)** | `REAL` **[Seguimiento con gimbal](/jetson_mobile_robot_gimbal_motor_control_active_target)** |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/03-lidar-mapping.webp" alt="The occupancy grid updates as the robot drives between desks." /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/04-gimbal-tracking.webp" alt="A pan-tilt camera tracks a moving banana. The inset shows the detection box." /> |
| `REPLAY` **[Correspondencia estéreo](/jetson_mobile_robot_camera_calibration)** | `REAL` **[Vista panorámica](/jetson_mobile_robot_multi_camera_bev_stitching)** |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/05-stereo-matches.webp" alt="Two detectors match 13 and 28 shared corners on the same pair of front camera images." /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/06-surround-view.webp" alt="A person passes a parked robot. Two stitching versions use the same four camera feeds." /> |
| `3D` **[Montaje del J501](#actualizaciones-del-robot)** | `REAL` **[Marcha atrás guiada por visión](/jetson_mobile_robot_vision_guided_reverse_parking)** |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/02-j501-assembly.webp" alt="The J501, chassis, battery, sensors and two optional SO-101 arms come together." /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M10-Integrated-Projects/08-visual-parking.gif" alt="Supervised reversing next to a BEV replay from a separate run." /> |

## Descripción general del proyecto

Construye un robot móvil con **reComputer J501 y ROS 2**. Empieza conectando una cámara y un sensor LiDAR. Después, enseña al robot a reconocer objetos y mapear una habitación mientras se desplaza.

En la simulación, elige un destino en el mapa y observa cómo el robot navega alrededor de los obstáculos para llegar hasta él. Después, prueba a darle una sola instrucción: «Encuentra el refrigerador». Esta vez, el robot utiliza su cámara para elegir una ruta sobre la marcha.

## Primeros pasos

El curso tiene **10 módulos**. Puedes empezar antes de terminar de construir el robot.

- **¿Aún no tienes un robot?** Abre una [sesión de navegación grabada](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/code/evidence/README.md). El modelo propuso cinco rutas, pero el controlador solo aceptó las cuatro primeras. Compara los fotogramas de la cámara y las comprobaciones de las rutas para entender por qué rechazó la quinta.

- **Prueba la navegación en tu ordenador.** Sigue la [lección 6.1](/jetson_mobile_robot_nav_setup_configuration) para mapear una habitación en Gazebo Fortress con ROS 2 Humble en Ubuntu 22.04. Guarda el mapa, reinicia la simulación y comprueba si el robot puede encontrar su posición en el mapa.

- **¿Acabas de recibir un J501?** [Instala JetPack](/jetson_mobile_robot_system_flashing_basic_configuration) y [ejecuta tu primer nodo de ROS 2](/jetson_mobile_robot_getting_started_ros_humble). Si el chasis está montado, utiliza la [guía del SDK](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/README_EN.md) para comprobar el cableado y la interfaz CAN. Después, [lee el estado del motor](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/examples/read_status.py) sin girar las ruedas.

- **Dale al robot una tarea en lenguaje natural.** Descubre [cómo LightNav utiliza imágenes de la cámara e instrucciones para elegir una ruta](/jetson_mobile_robot_semantic_grounding_learned_vln). Sigue la [guía de laboratorio](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md) para configurar los pesos del modelo y la escena; después, prueba «Encuentra el refrigerador» en la [simulación de la lección 7.3](/jetson_mobile_robot_navigation_prediction_closed_loop_control).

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
| **[M1 · Configuración de Jetson](/jetson_mobile_robot_hardware_platform_overview)** | Configura JetPack y ejecuta un nodo de ROS 2. [1.1 Hardware](/jetson_mobile_robot_hardware_platform_overview) · [1.2 Flasheo](/jetson_mobile_robot_system_flashing_basic_configuration) · [1.3 Herramientas](/jetson_mobile_robot_installation_common_tools) · [1.4 Nodos de ROS 2](/jetson_mobile_robot_getting_started_ros_humble) | Listo |
| **[M2 · Sistemas de cámaras](/jetson_mobile_robot_m_fundamentals_of_vision_systems_overview)** | Sincroniza cámaras y combina sus imágenes en una vista cenital. [2.1 GMSL2](/jetson_mobile_robot_gmsl_automotive_grade_multi_camera) · [2.2 Profundidad](/jetson_mobile_robot_depth_cameras_d_visual_perception) · [2.3 Calibración](/jetson_mobile_robot_camera_calibration) · [2.4 Composición de imágenes BEV](/jetson_mobile_robot_multi_camera_bev_stitching) | Listo |
| **[M3 · Fusión de sensores](/jetson_mobile_robot_m_lidar_and_multi_sensor_fusion_overview)** | Combina datos de LiDAR, IMU y ruedas. [3.1 Nubes de puntos](/jetson_mobile_robot_lidar_integration_point_cloud_preprocessing) · [3.2 IMU y CAN-FD](/jetson_mobile_robot_imu_gnss_can_fd_integration) · [3.3 Alineación](/jetson_mobile_robot_multi_sensor_time_synchronization_spatial) · [3.4 EKF](/jetson_mobile_robot_ekf_state_estimation) | Listo |
| **[M4 · Visión con IA](/jetson_mobile_robot_m_ai_vision_and_edge_acceleration_overview)** | Implementa modelos de detección, seguimiento y segmentación. [4.1 YOLO y TensorRT](/jetson_mobile_robot_yolo_object_detection_tensorrt_deployment) · [4.2 Seguimiento](/jetson_mobile_robot_multi_object_tracking) · [4.3 Máscaras de píxeles](/jetson_mobile_robot_semantic_segmentation_drivable_area_analysis) · [4.4 Pose con Isaac ROS](/jetson_mobile_robot_isaac_ros_foundationpose_acceleration) · [4.5 Pose 6D nativa](/jetson_mobile_robot_native_foundationpose_d_pose) | Listo |
| **[M5 · Mapeo 3D y SLAM](/jetson_mobile_robot_m_d_reconstruction_and_slam_overview)** | Corrige la deriva mediante el cierre de bucle y construye un mapa 3D. [5.1 Odometría](/jetson_mobile_robot_motion_estimation_vo_vio_lio) · [5.2 Cierre de bucle](/jetson_mobile_robot_complete_slam_loop_closure_optimization) · [5.3 Geometría 3D](/jetson_mobile_robot_d_geometric_mapping_point_cloud) · [5.4 Mapas semánticos](/jetson_mobile_robot_semantic_mapping_geometry_scene_understanding) · [5.5 Reutilización de mapas](/jetson_mobile_robot_map_management_relocalization_navigation_interface) | Listo |
| **[M6 · Navegación](/jetson_mobile_robot_m_localization_navigation_and_path_planning_overview)** | Mapea, localiza y evita obstáculos con Nav2. [6.1 Configuración de Nav2](/jetson_mobile_robot_nav_setup_configuration) · [6.2 Planificación de rutas](/jetson_mobile_robot_global_local_path_planning) · [6.3 Obstáculos dinámicos](/jetson_mobile_robot_dynamic_obstacle_avoidance_pedestrian_prediction) · [6.4 Equipos de varios robots](/jetson_mobile_robot_multi_robot_collaboration_formation_navigation) | Listo |
| **[M7 · Navegación visión-lenguaje](/jetson_mobile_robot_vision_language_navigation_overview)** | Ejecuta un bucle de control de LightNav en MuJoCo. [7.1 Fundamentos de VLN](/jetson_mobile_robot_vln_fundamentals) · [7.2 LightNav](/jetson_mobile_robot_semantic_grounding_learned_vln) · [7.3 Control de bucle cerrado](/jetson_mobile_robot_navigation_prediction_closed_loop_control) | Listo |
| **[M8 · Visión activa](/jetson_mobile_robot_m_ptz_and_active_vision_overview)** | Utiliza el error de imagen para orientar el gimbal. [8.1 Seguimiento con gimbal](/jetson_mobile_robot_gimbal_motor_control_active_target) · 8.2 Control del gimbal y la base (en curso) | Listo |
| **[M9 · Brazos robóticos](/jetson_mobile_robot_m_robot_arms_overview)** | Localiza un punto de agarre a partir de la profundidad y comprueba el alcance de la pinza. [9.1 Recogida y colocación con SO-101](/jetson_mobile_robot_so101_pick_and_place) | Listo |
| **[M10 · Proyectos finales](/jetson_mobile_robot_m_integrated_projects_overview)** | [10.1 Manipulación móvil](/jetson_mobile_robot_mobile_manipulation_so101) · [10.2 Aparcamiento marcha atrás guiado por visión](/jetson_mobile_robot_vision_guided_reverse_parking) | Listo |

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

**Hardware.** La base se desplaza hasta que el objeto queda a su alcance y, a continuación, uno de los dos brazos SO-101 lo coloca en la bandeja. Para dar marcha atrás, el robot utiliza una vista combinada de cuatro cámaras de ojo de pez para alinearse con el espacio de estacionamiento. [Explora ambos proyectos](/jetson_mobile_robot_m_integrated_projects_overview).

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
