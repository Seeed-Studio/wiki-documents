---
title: "M6 Capa de decisión: localización, navegación y planificación de rutas"
description: "Curso integral de robótica móvil: M6 Capa de decisión: localización, navegación y planificación de rutas (4 horas de clase)"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_m_localization_navigation_and_path_planning_overview
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones de los experimentos: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# M6 Capa de decisión: localización, navegación y planificación de rutas

M3 proporciona sensores y odometría continua; M5 establece mapas; M6 los utiliza para tomar decisiones de navegación. Sigue la secuencia **iniciar fuente → grabar rosbag → mapeo con LiDAR → guardar → relocalización → planificación global → detección de obstáculos/evasión local → fundamentos multirrobot** con la simulación del chasis del curso y, después, prepárate para el trabajo posterior con el hardware J501.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/navigation_architecture.png" alt="Navigation architecture" /></div>

*Figura M6-1: la percepción, la estimación, la localización, la planificación y el control tienen interfaces y criterios de aceptación distintos.*

## Lecciones y objetivos

| Lección | Principios | Práctica/entregables |
| --- | --- | --- |
| [6.1 Configuración de Nav2](6.1_Nav2_Setup_and_Configuration.md) | TF, EKF, AMCL, ciclo de vida, árboles de comportamiento | Mapeo en vivo, guardado/recarga, navegación condicionada a la relocalización |
| [6.2 Algoritmos de planificación](6.2_Global_and_Local_Path_Planning.md) | Dijkstra/A*/Theta*, DWB/MPPI/RPP, mapas de costes | Comparación en una escena fija, control local aislado, fallos |
| [6.3 Obstáculos y predicción](6.3_Dynamic_Obstacle_Avoidance_and_Pedestrian_Prediction.md) | RANSAC para el suelo, agrupamiento, teoría de seguimiento/predicción | Visualización de puntos/cajas detectados y trayectorias; extensiones de predicción |
| [6.4 Fundamentos multirrobot](6.4_Multi-Robot_Collaboration_and_Formation_Navigation.md) | DDS, espacios de nombres/TF, líder-seguidor, gestión de fallos | Comunicación y geometría de objetivos sin conexión; integración de dos robots pendiente |

Una hora de clase por lección, con preparación previa. Las descargas, los ajustes repetidos, la evaluación completa de la predicción y el trabajo con hardware se realizan antes o después de clase. Los textos de las cuatro lecciones contienen principios, fórmulas, ilustraciones, instrucciones y criterios de evaluación, sin presentar la integración planificada como un resultado medido.

## Requisitos previos y entorno

- [M1.4 ROS 2](../M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble.md): nodos/temas/acciones/lanzamiento.
- [M3.1 LiDAR](../M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing.md): formatos de puntos/parámetros extrínsecos.
- [M3.4 EKF](../M03-LiDAR-and-Multi-Sensor-Fusion/3.4_EKF_and_State_Estimation.md): fusión de ruedas/IMU.
- [M5.1 estimación del movimiento](../M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO.md): VO/VIO/LIO, Fast-LIO2 y odometría; Fast-LIO2 no se ejecuta aquí.
- [M5.2 SLAM completo](../M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization.md): cierre de bucle, grafos de poses y optimización global.
- [M5.5 gestión de mapas e interfaces de navegación](../M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface.md): capítulo reservado para la transición del curso, con el texto de la lección pendiente; este módulo proporciona el flujo de trabajo 2D ejecutable.
- [M4.2 seguimiento](../M04-AI-Vision-And-Edge-Acceleration/4.2_Multi-Object_Tracking.md): extensiones opcionales de visión/múltiples objetos.

| Elemento | Configuración de referencia del curso |
| --- | --- |
| SO/ROS | Ubuntu 22.04 / Humble |
| Simulación | Fortress 6.16.0 / chasis diferencial derivado de STEP |
| Navegación | Entorno registrado con Nav2 1.1.20; configuración de referencia AMCL + MPPI |
| Odometría | `robot_localization`, velocidad de avance del codificador y velocidad de guiñada de la IMU |
| LiDAR | Sensor 3D de rayos regulares que aproxima el campo de visión del MID-360, sin escaneo nativo de Livox |
| Mapas | Observaciones de SLAM en vivo; mapa de prueba preconstruido solo para comparaciones explícitas |
| Hardware | PC de desarrollo para simulación; J501/chasis/LiDAR más adelante, dos conjuntos para la formación |

ROS 2 no es un simulador físico. El curso utiliza Fortress y `ros_gz_bridge`; los comandos de ejemplo de Classic no son sustitutos directos. El CustomMsg real de Livox, la temporización por punto y Fast-LIO requieren una adaptación independiente.

## Interfaz de simulación y qué observar

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/gazboo.png" alt="J501 chassis, multi-room Gazebo world, and entity tree" /></div>

*Figura M6-2: la interfaz real de Gazebo. La vista 3D muestra el chasis, las paredes, las puertas y las estanterías; el árbol de entidades enumera las entidades de la escena. Esta captura utiliza el mundo de navegación. El mapeo utiliza la misma disposición estática sin el cono añadido para la posterior evasión.*

Después de iniciar el flujo de trabajo siguiente, utiliza estas vistas conjuntamente:

| Vista | Qué observar | Experimento |
| --- | --- | --- |
| Gazebo, mostrado arriba | Movimiento físico del chasis, puertas, obstáculos y contactos; comprueba las paredes y estanterías en el árbol de entidades | 6.1 recorrido de mapeo, 6.2 desvíos entre habitaciones, 6.3 evasión del cono |
| RViz2 | `/map`, escaneos, TF, ruta global, mapa de costes local y cajas de agrupaciones | Alinea los resultados de percepción y planificación con la escena física |
| Figura exportada del algoritmo | Ruta de referencia inicial, trayectoria estimada y un fotograma de detección con marca de tiempo | Guarda las comparaciones e inspecciona los fallos |

Mantén la simulación de Gazebo en ejecución: al pausarla se detiene `/clock` y se impide que el mapeo y la navegación avancen con normalidad. Comprueba que un objeto visible también produzca la respuesta esperada en el escaneo y el mapa de costes de RViz. El mundo 3D en sí no es el mapa de SLAM.

## Requisito previo común: graba primero

Sigue la [práctica de rosbag](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md) para entradas simuladas y físicas: inspecciona las fuentes, graba antes del movimiento, inspecciona después de detenerlo y luego reproduce. Utiliza bags separados para mapeo y navegación. La práctica proporciona ajustes de reloj/QoS y comandos de reproducción independientes para entradas sin procesar y salidas grabadas. Las figuras históricas y los archivos JSON de validación no incluyen los bags originales; consérvalos junto con las capturas futuras.

**¿Ya tienes un bag grabado?** Sigue los [comandos para dos terminales de la sección 0](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md). A inicia `replay.launch.py`; B establece `BAG="/your/data/path/bag"` y luego ejecuta `ros2 bag info "$BAG"` y `ros2 bag play "$BAG"` con la lista de entradas permitidas. Proporciona el directorio que contiene `metadata.yaml` y todos los segmentos de datos. `replay.launch.py` no tiene un argumento `bag:=`. El mapeo y la detección sin conexión pueden utilizar directamente las entradas existentes; la navegación en vivo utiliza el mapa guardado resultante.

## Flujo de trabajo principal

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/mapping_workflow.png" alt="Mapping-to-navigation phases" /></div>

*Figura M6-3: guardar no detiene automáticamente SLAM ni inicia AMCL.*

Terminal A:

```bash
# Run from your course repository root / 在课程仓库根目录执行
./docs/M06-Localization-Navigation-and-Path-Planning/modules/build.sh
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_mapping.sh
```

Primero inicia la grabación en una terminal C independiente; espera a que se establezcan las suscripciones de entrada antes de realizar el recorrido en B:

```bash
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/record_bag.sh sim "$PWD/build/m06_sessions/mapping_sim_01/bag"
```

Terminal B:

```bash
# Run from your course repository root / 在课程仓库根目录执行
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
ros2 run j501_navigation survey --output build/m06_results/survey.json
ros2 run j501_navigation save_map --output build/m06_maps/office
```

Primero pulsa Ctrl+C en C para cerrar e inspeccionar el bag de mapeo; después detén A e inicia la navegación:

```bash
# C
ros2 bag info build/m06_sessions/mapping_sim_01/bag
# A: Ctrl+C, then
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_navigation.sh
```

Una vez iniciada la navegación, graba un nuevo bag en C y confirma las entradas antes de la relocalización y la navegación en B:

```bash
# C
./docs/M06-Localization-Navigation-and-Path-Planning/modules/record_bag.sh sim "$PWD/build/m06_sessions/navigation_sim_01/bag"
```

En B:

```bash
ros2 run j501_navigation relocalize --pose 0 0 0
# Wait for succeeded=true before navigation
ros2 run j501_navigation navigate --planner astar --controller MPPI --goal 9 5.7 0
ros2 service call /algorithm_view/save std_srvs/srv/Trigger '{}'
```

Consulta la sección 6.1 para las comprobaciones, los marcos de referencia y la resolución de problemas. `build/m06_maps/` es una salida local; en los clones nuevos hay que realizar el recorrido de mapeo. Se puede seleccionar un mapa EKF local existente con `map:="$PWD/build/m06_maps/ekf/office.yaml"`. El objetivo del mapa de prueba `(4.5,2.7)` difiere del objetivo del mapa medido `(9,5.7)`.

Después de la navegación, detén el movimiento y exporta los resultados; luego pulsa Ctrl+C en C y ejecuta `ros2 bag info build/m06_sessions/navigation_sim_01/bag`.

## Interfaces compartidas

| Interfaz | Responsable |
| --- | --- |
| `/wheel/odometry`, `/imu/data` | Entradas simuladas; sustitúyelas por los controladores de hardware de M3 |
| `/odom`, `odom → base_footprint` | EKF, único publicador de TF |
| `/livox/lidar` | PointCloud2; el nombre no implica una simulación nativa del MID-360 |
| `/scan` | Proyección por altura para SLAM/AMCL/limpieza |
| `/perception/obstacles` | Puntos que no pertenecen al suelo y marcan el mapa de costes local |
| `/perception/boxes`, `/perception/detections` | Geometría, no identificadores persistentes ni clases semánticas |
| `/map`, `map → odom` | SLAM durante el mapeo; servidor de mapas/AMCL después |
| `/cmd_vel` | Mensaje Twist del controlador al sistema de tracción en esta configuración de referencia de Humble |
| `/clock` | Tiempo de simulación; el hardware utiliza la hora del sistema |

## Evidencias y trabajo pendiente

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/algorithm_view.png" alt="Measured trajectory and LiDAR cluster output" /></div>

*Figura M6-4: trayectoria estimada y un fotograma de detección con marca de tiempo, con una proyección ortográfica de agrupaciones 3D.*

Los programas, las configuraciones y los registros independientes se encuentran en el [paquete de navegación](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/README.md) y el [directorio de validación](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation). Los distintos escenarios y versiones de configuración deben evaluarse por separado, sin combinarlos en una clasificación universal de rendimiento.

Pendientes: adaptación nativa de MID-360/Fast-LIO, seguimiento de múltiples fotogramas, predicción a dos segundos, control predictivo, coordinación en línea de múltiples robots y experimentos físicos. Las lecciones 6.3/6.4 proporcionan teoría, interfaces y ejercicios, pero dejan los resultados pendientes.

Las tablas de hardware están pendientes de modelos medidos, parámetros extrínsecos, covarianza, ubicación, velocidad, trayectorias, fotos, vídeos y fallos. La masa, la fricción y la suspensión simuladas siguen siendo estimaciones. Presenta mapas y grafos, versiones y ajustes, registros de localización, planificación y control, figuras del detector y análisis de fallos. Indica qué trabajos de hardware no se han realizado.

El [directorio de imágenes](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/images/README.md) incluye archivos fuente editables de draw.io, ilustraciones SVG/PNG y código de regeneración; las capturas de pantalla de las mediciones permanecen en el paquete complementario.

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
