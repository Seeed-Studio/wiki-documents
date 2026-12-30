---
title: "Gestión de mapas, relocalización e interfaces de mapas de navegación en Jetson"
description: "Curso integral de robótica móvil: 5.5 Gestión de mapas, relocalización e interfaces de mapas de navegación"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_map_management_relocalization_navigation_interface
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 5.5 Gestión de mapas, relocalización e interfaces de mapas de navegación

En las lecciones anteriores, utilizamos RTAB-Map para implementar SLAM RGB-D, construimos mapas geométricos 3D con Nvblox y aprendimos a combinar la percepción mediante IA para crear mapas semánticos espaciales. Pero en las aplicaciones reales de robots, normalmente solo es necesario crear el mapa una vez, mientras que el robot debe utilizarlo repetidamente. Por ejemplo, después de reiniciarse, ¿cómo sabe el robot dónde se encuentra en el mapa? ¿Cómo guardamos el mapa SLAM y lo ponemos a disposición del sistema de navegación?

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-rtabmap-interface-overview.png" alt="RTAB-Map software interface: loop-closure image at top-left, odometry video stream at bottom-left, and the 3D map at top-right, showing how a robot explores the environment to build and optimize a map" /></div>

Esta lección se centra en el guardado y la carga de mapas, la relocalización y las interfaces de navegación. Con RTAB-Map y ROS 2 Nav2, completamos en Jetson todo el proceso, desde la creación de mapas SLAM hasta la preparación de mapas de navegación.

---

## 1. De la creación al uso de mapas

Las lecciones anteriores se centraron principalmente en cómo el robot obtiene información del entorno, mientras que esta lección aborda cómo se almacena esa información a largo plazo y cómo se reutiliza.

Un robot móvil real suele funcionar en dos etapas:

- **Mapeo**: el robot explora el entorno, estima su propio movimiento y construye y optimiza el mapa.
- **Localización**: el robot carga un mapa existente y utiliza datos de sensores en tiempo real para determinar su posición en él.

La diferencia fundamental es que el mapeo debe ampliar y actualizar continuamente el mapa, mientras que la localización utiliza principalmente el mapa existente para calcular la pose actual.

En ROS 2, los distintos mapas resuelven diferentes problemas:

| Tipo de mapa | Contenido principal | Uso habitual |
| - | - | - |
| Base de datos SLAM | Fotogramas clave, características, grafo de poses, restricciones | Cierre de bucle y relocalización |
| Mapa geométrico 3D | Nubes de puntos, vóxeles, TSDF, ESDF | Comprensión de escenas 3D y evasión de obstáculos |
| Mapa semántico | Categorías de objetos, posiciones y relaciones espaciales | Consultas semánticas y navegación hacia objetivos |
| Cuadrícula de ocupación 2D | Regiones libres, ocupadas y desconocidas | Planificación de rutas con Nav2 |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-map-types-comparison.png" alt="Comparison of four map types — SLAM database, 3D geometric map, semantic map and 2D occupancy grid — and their roles in robot applications" /></div>

Estos mapas no son mutuamente excluyentes. Por ejemplo, la base de datos de RTAB-Map se utiliza para la relocalización visual, mientras que la cuadrícula de ocupación 2D indica a Nav2 qué regiones son transitables.

---

## 2. De un mapa SLAM a un sistema de navegación

En las lecciones anteriores, utilizamos RTAB-Map para crear un mapa del entorno. Pero disponer de un mapa no permite por sí solo la navegación autónoma.

Por ejemplo, para desplazarse desde la entrada de una oficina hasta una sala de reuniones, el robot necesita dos datos:

- **Mapa del entorno**: ¿por dónde puede pasar y dónde están los obstáculos?
- **Posición del robot**: ¿dónde se encuentra actualmente en el mapa?

El sistema de navegación debe combinar estos dos datos para planificar una ruta de movimiento.

### 2.1 El mapa de cuadrícula de ocupación 2D

Los mapas SLAM presentados anteriormente contienen trayectorias de movimiento, fotogramas clave e información espacial 3D. Pero para un robot que se desplaza sobre terreno plano, la planificación de rutas normalmente solo necesita información 2D del entorno. Por ello, los sistemas de navegación ROS 2 suelen utilizar una cuadrícula de ocupación para representar el entorno. La cuadrícula de ocupación divide el entorno en celdas regulares, cada una de las cuales representa el estado de ocupación de la región correspondiente.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-occupancy-grid-map.png" alt="ROS 2 navigation Occupancy Grid map: white is free space, dark gray is occupied, light gray is unknown, and the blue circle marks the robot position" /></div>

En ROS 2, la cuadrícula de ocupación utiliza el tipo de mensaje `nav_msgs/msg/OccupancyGrid`. Los principales estados de ocupación son: `0` = libre, `100` = ocupado, `-1` = desconocido.

El mapa también incluye la resolución, las dimensiones y el origen. Por ejemplo, con una resolución de `0.05 m/cell`, cada celda corresponde a un área de 5 cm × 5 cm en el mundo real. RTAB-Map puede convertir el resultado del mapeo en una cuadrícula de ocupación 2D para su posterior uso en la navegación con Nav2. La cuadrícula de ocupación responde a «¿por dónde puedo desplazarme?», pero el robot aún necesita saber dónde se encuentra en el mapa.

### 2.2 Marcos de referencia del mapa, la odometría y el robot

El sistema de navegación debe asociar la posición del robot en tiempo real con el mapa. ROS 2 utiliza TF2 para gestionar las transformaciones entre distintos marcos de referencia.

En un sistema de navegación, los tres marcos de referencia más importantes son:

- `map`: el marco de referencia global del mapa, que representa la posición del robot en el mapa construido.
- `odom`: el marco de referencia local de odometría, que proporciona una estimación continua del movimiento que puede acumular deriva gradualmente.
- `base_link`: el marco de referencia del cuerpo del robot, normalmente definido en el chasis.

La pose del robot en el mapa se puede obtener mediante la siguiente transformación:

$$T_{\mathrm{map}}^{\mathrm{base}} = T_{\mathrm{map}}^{\mathrm{odom}} \, T_{\mathrm{odom}}^{\mathrm{base}}$$

Donde:

- $T_{\mathrm{map}}^{\mathrm{odom}}$ es proporcionada por la localización global y corrige la deriva acumulada de la odometría.
- $T_{\mathrm{odom}}^{\mathrm{base}}$ es proporcionada por el sistema de odometría y refleja el movimiento continuo del robot.

Después de reiniciarse, el robot puede cargar una base de datos existente de RTAB-Map y comparar la imagen actual de la cámara con los fotogramas clave anteriores para recuperar su posición en el mapa. Este proceso se denomina **relocalización**.

### 2.3 ¿Cómo utilizan Nav2 el mapa y la localización?

Con la cuadrícula de ocupación y la pose del robot en el mapa, Nav2 puede combinarlas con una posición objetivo para planificar una ruta.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-nav2-pipeline.png" alt="Nav2 navigation pipeline: three inputs — Occupancy Grid, TF2 robot pose and Goal Pose — feed the Nav2 Path Planning module, whose output feeds Path Following and Motion Control" /></div>

En este punto queda establecida la relación entre el mapa y la localización: la cuadrícula de ocupación indica al robot «por dónde puede desplazarse», TF2 y la relocalización le indican «dónde está» y Nav2 planifica «cómo desplazarse».

A continuación, cargaremos en Jetson la base de datos de RTAB-Map guardada anteriormente, verificaremos la relocalización y exportaremos el mapa como un mapa de navegación 2D compatible con Nav2.

---

## 3. Práctica en Jetson: carga de mapas y relocalización

En M5.2, ya utilizamos Orbbec Gemini 2 y RTAB-Map para completar SLAM RGB-D y guardamos el resultado del mapeo como una base de datos.

Esta lección parte del mapa existente y completa tres tareas:

1. **Cargar el mapa**: recuperar la información del entorno creada anteriormente.
2. **Relocalizar**: utilizar imágenes de la cámara en tiempo real para recuperar la posición del robot en el mapa.
3. **Exportar el mapa de navegación**: convertir el mapa SLAM a un formato 2D compatible con Nav2.

### 3.1 Preparación

Este experimento reutiliza el entorno de software y hardware de M5.2. Instala los componentes de gestión de mapas sobre el entorno base de M5.2:

```bash
sudo apt update
sudo apt install -y ros-humble-nav2-map-server ros-humble-rviz2
```

Comprueba la base de datos guardada en M5.2:

```bash
ls -lh ~/slam_maps/m5_2_gemini2.db
```

Para conservar los datos originales, crea una copia para el experimento:

```bash
mkdir -p ~/slam_maps/m5_5
cp ~/slam_maps/m5_2_gemini2.db ~/slam_maps/m5_5/localization.db
```

### 3.2 Iniciar la cámara RGB-D

En la terminal 1, inicia la Gemini 2:

```bash
source /opt/ros/humble/setup.bash
source ~/ros2_ws/install/setup.bash

ros2 launch orbbec_camera gemini2.launch.py \
  enable_color:=true \
  enable_depth:=true \
  depth_registration:=true \
  align_mode:=HW \
  enable_frame_sync:=true \
  depth_colorizer_mode:=none \
  enable_point_cloud:=false \
  enable_ir:=false
```

Comprueba que la cámara publica datos con normalidad:

```bash
ros2 topic hz /camera/color/image_raw
ros2 topic hz /camera/depth/image_raw
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-camera-topic-hz.png" alt="Terminal output checking the publish rates of the Gemini 2 color and depth topics" /></div>

### 3.3 Cargar el mapa e iniciar la relocalización

En la terminal 2, inicia RTAB-Map en modo de localización:

```bash
source /opt/ros/humble/setup.bash
source ~/ros2_ws/install/setup.bash

ros2 launch rtabmap_launch rtabmap.launch.py \
  localization:=true \
  visual_odometry:=true \
  depth:=true \
  frame_id:=camera_link \
  vo_frame_id:=odom \
  odom_topic:=/odom \
  rgb_topic:=/camera/color/image_raw \
  depth_topic:=/camera/depth/image_raw \
  camera_info_topic:=/camera/color/camera_info \
  approx_sync:=true \
  qos:=2 \
  publish_tf_odom:=true \
  publish_tf_map:=true \
  database_path:=$HOME/slam_maps/m5_5/localization.db \
  rtabmap_viz:=true \
  rviz:=false
```

En comparación con el comando de mapeo de M5.2, el cambio principal es `localization:=true`. Este parámetro pone RTAB-Map en modo de localización, en el que busca coincidencias con el mapa existente en lugar de continuar con el mapeo incremental normal.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-rtabmap-localization-mode.png" alt="RTAB-Map running in localization mode: it loads the existing database and waits for the current image to match a historical keyframe" /></div>

### 3.4 Verificar la relocalización

Después de iniciar RTAB-Map, mueve la cámara a las áreas registradas en M5.2 y cambia lentamente el punto de vista.

Cuando la imagen actual coincide correctamente con un fotograma clave anterior, RTAB-Map recupera la pose de la cámara en el mapa.

En la terminal 3, inspecciona TF:

```bash
ros2 run tf2_ros tf2_echo map camera_link
```

Sugerimos comprobar especialmente los siguientes puntos:

- Si el mapa existente se ha cargado correctamente.
- Si la imagen actual puede coincidir con el entorno registrado anteriormente.
- Si se puede consultar `map → camera_link` para obtener una transformación válida cuya posición coincida con el entorno real.

> Nota: una consulta TF correcta no garantiza que la relocalización se haya realizado correctamente. También deben inspeccionarse el estado de las coincidencias y el resultado de la alineación con el mapa de RTAB-Map. Una vez superadas las comprobaciones anteriores, el robot habrá demostrado su capacidad para recuperar su posición mediante un mapa anterior.

---

## 4. Exportar un mapa de navegación 2D

La base de datos de RTAB-Map es adecuada para almacenar fotogramas clave e información de SLAM, pero Nav2 normalmente necesita una cuadrícula de ocupación 2D como mapa de navegación estático.

El siguiente paso es guardar el mapa de cuadrícula 2D generado por RTAB-Map como un archivo estándar.

### 4.1 Exportar la cuadrícula de ocupación

Mantén RTAB-Map en ejecución y comprueba el tema del mapa 2D:

```bash
ros2 topic list -t | grep OccupancyGrid
```

Con la configuración predeterminada de RTAB-Map en este tutorial, el tema del mapa suele ser `/rtabmap/map`; consulta la salida real.

Comprueba los datos del mapa:

```bash
ros2 topic echo /rtabmap/map --once --field info
```

Una vez confirmado que el mapa se está publicando, ejecuta:

```bash
mkdir -p ~/slam_maps/m5_5/nav2

ros2 run nav2_map_server map_saver_cli \
  -t /rtabmap/map \
  -f $HOME/slam_maps/m5_5/nav2/office_map
```

Si el tema real del mapa es `/map`, sustituye `-t` por `/map`.

### 4.2 Inspeccionar el resultado de la exportación

Después de guardar correctamente, la estructura del directorio es:

```text
~/slam_maps/m5_5/nav2/
├── office_map.pgm
└── office_map.yaml
```

Los dos archivos tienen propósitos diferentes:

| Archivo | Propósito |
| - | - |
| `office_map.pgm` | Almacena la imagen de la cuadrícula de ocupación 2D |
| `office_map.yaml` | Describe la resolución, el origen y los umbrales de ocupación del mapa |

Consulta la configuración YAML:

```bash
cat ~/slam_maps/m5_5/nav2/office_map.yaml
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-map-yaml-config.png" alt="Example office_map.yaml configuration: fields such as resolution, origin and image" /></div>

Los campos más importantes son:

- `resolution`: la distancia real representada por cada píxel.
- `origin`: la pose del origen del mapa en el marco `map`.
- `image`: el archivo de imagen del mapa.

En este punto, hemos convertido el resultado del mapeo SLAM en un archivo de mapa que Nav2 puede cargar.

> Si la cuadrícula 2D no se genera correctamente, comprueba si RTAB-Map tiene habilitada la generación de cuadrículas de ocupación y si la base de datos anterior contiene los datos de mapa necesarios.

---

## 5. Cargar y verificar el mapa con Nav2

Una vez obtenido el mapa de navegación 2D, podemos cargarlo mediante el servidor de mapas de Nav2 e inspeccionar el resultado en RViz2.

Esta lección solo verifica la interfaz del mapa; no inicia la planificación completa de rutas ni el control del chasis.

### 5.1 Iniciar el servidor de mapas

Primero detén el nodo RTAB-Map de la sección anterior para evitar que dos nodos publiquen `/map` al mismo tiempo.

Terminal 1:

```bash
source /opt/ros/humble/setup.bash

ros2 run nav2_map_server map_server \
  --ros-args \
  -p yaml_filename:=$HOME/slam_maps/m5_5/nav2/office_map.yaml
```

El servidor de mapas es un nodo de ciclo de vida de ROS 2 y debe activarse después de iniciarse.

En la terminal 2, ejecuta:

```bash
ros2 lifecycle set /map_server configure
ros2 lifecycle set /map_server activate
```

Comprueba el estado del nodo:

```bash
ros2 lifecycle get /map_server
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-map-server-lifecycle.png" alt="Nav2 Map Server lifecycle node: output of the configure / activate state query" /></div>

Una vez activado, el servidor de mapas publica los datos del mapa en el tema `/map`.

### 5.2 Ver el mapa en RViz2

Inicia RViz2:

```bash
rviz2
```

Completa la siguiente configuración:

1. Establece `Fixed Frame` en `map`.
2. Haz clic en Add → Map.
3. Establece Topic en `/map`.

Si RViz2 puede mostrar el contorno del mapa, las paredes y el espacio libre, el servidor de mapas ha cargado el mapa correctamente.

---

## 6. Resumen

Esta lección presentó los principios básicos de la gestión de mapas y la relocalización, y utilizó RTAB-Map y Nav2 para completar la carga del mapa, la relocalización del robot y la exportación y verificación del mapa de navegación 2D. A lo largo de M5, hemos dominado el proceso completo, desde la estimación del movimiento, el mapeo SLAM y la reconstrucción de escenas 3D hasta el guardado y la reutilización de mapas. En este punto, el robot puede tanto construir un mapa del entorno como determinar su propia posición mediante un mapa existente.

---

## Referencias

1. [Documentación de RTAB-Map: modo de localización](https://rtabmap.readthedocs.io/en/latest/localization.html)
2. [nav2_map_server de ROS 2](https://docs.nav2.org/configuration/packages/configuring-map-server.html)
3. [Definición del mensaje nav_msgs/OccupancyGrid de ROS 2](https://docs.ros.org/en/humble/p/nav_msgs/interfaces/msg/OccupancyGrid.html)
4. [Transformaciones de coordenadas TF2 de ROS 2](https://docs.ros.org/en/humble/concepts/intermediate/tf2.html)
5. [Controlador OrbbecSDK_ROS2](https://github.com/orbbec/OrbbecSDK_ROS2)
6. [Documentación de Nav2](https://docs.nav2.org/)

---

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diferentes tipos de soporte y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
