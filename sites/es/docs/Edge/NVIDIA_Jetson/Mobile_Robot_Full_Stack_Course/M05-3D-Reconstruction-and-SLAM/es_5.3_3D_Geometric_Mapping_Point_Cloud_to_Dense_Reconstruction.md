---
title: "Mapeo geométrico 3D en Jetson: de la nube de puntos a la reconstrucción densa"
description: "Curso integral de robótica móvil: 5.3 Mapeo geométrico 3D: de la nube de puntos a la reconstrucción densa"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_d_geometric_mapping_point_cloud
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 5.3 Mapeo geométrico 3D: de la nube de puntos a la reconstrucción densa

En la lección anterior, utilizamos RTAB-Map para implementar SLAM RGB-D y completar la estimación del movimiento del robot, el cierre de bucles y la optimización global del mapa. Sin embargo, para la navegación autónoma y la manipulación con brazos robóticos, conocer la propia posición no es suficiente. El robot también necesita comprender **qué espacios están ocupados por obstáculos, a qué distancia se encuentran y cómo utilizar esta información para planificar el movimiento.** Para ello, debemos combinar los datos de profundidad capturados por una cámara RGB-D con la información de pose proporcionada por SLAM para construir un mapa 3D que describa la estructura geométrica del entorno y las distancias a los obstáculos.

Esta lección parte de la nube de puntos 3D, presenta sucesivamente los fundamentos de **vóxel, TSDF, ESDF y malla**, y utiliza **Isaac ROS Nvblox** para implementar el mapeo 3D acelerado por GPU en Jetson.

---

## 1. De los mapas SLAM a los mapas geométricos 3D

**Mapa SLAM:** Un ejemplo de mapa de RTAB-Map con una trayectoria optimizada, centrado en las poses del robot y la coherencia global del mapa.

**Mapa geométrico 3D:** Un ejemplo de visualización de superficies 3D y campos de distancia de Nvblox en RViz, centrado en la forma del entorno y las distancias a los obstáculos.

El sistema SLAM estudiado anteriormente resuelve principalmente problemas de localización y coherencia del mapa, mientras que el mapeo geométrico de esta lección describe además las formas y la distribución espacial de los objetos del entorno. La relación entre ambos puede resumirse así:

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-rgbd-to-3d-map-pipeline.png" alt="The complete pipeline from an RGB-D camera to a 3D geometric map: SLAM pose + depth fusion → TSDF → Mesh / ESDF" /></div>

En este flujo, RTAB-Map proporciona las poses espaciales, mientras que Nvblox construye el mapa geométrico a partir de los datos de profundidad y las poses. No se sustituyen entre sí; desempeñan tareas diferentes.

---

## 2. Representaciones fundamentales de mapas espaciales 3D

### 2.1 Nubes de puntos dispersas y densas

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-sparse-vs-dense-pointcloud.png" alt="Comparison of sparse and dense point clouds: differences in density, coverage and geometric detail" /></div>

Una nube de puntos es la representación geométrica 3D más intuitiva. Cada punto suele contener coordenadas XYZ y también puede incluir información de color RGB.

| | Nube de puntos dispersa | Nube de puntos densa |
|-|-|-|
| Fuente de datos | Puntos característicos de la imagen | Gran cantidad de píxeles de profundidad válidos |
| Densidad de puntos | Baja | Alta |
| Uso principal | Localización SLAM y correspondencia de características | Reconstrucción del espacio 3D |
| Detalle geométrico | Incompleto | Relativamente abundante |

Por ejemplo, una imagen de profundidad de 640×480 contiene 307.200 píxeles. Si todos los píxeles tienen profundidades válidas, teóricamente se pueden retroproyectar hasta unos 307 mil puntos 3D. Sin embargo, una nube de puntos es solo un conjunto de coordenadas discretas. Si el robot necesita realizar comprobaciones de colisión y cálculos de distancia a obstáculos de forma eficiente, se requiere una representación espacial más estructurada.

### 2.2 Vóxel: división del espacio 3D en pequeños cubos

> Figura: ejemplo de voxelización del espacio 3D. El espacio se discretiza en muchos cubos pequeños y cada vóxel puede almacenar información local del mapa.

Un vóxel puede entenderse como una versión 3D de un píxel. Una imagen 2D está formada por píxeles, mientras que un mapa de vóxeles 3D está formado por pequeños cubos con volumen. Cada vóxel puede registrar el estado de ocupación, la distancia, el color o información semántica. La resolución de los vóxeles determina tanto el detalle geométrico del mapa como su consumo de recursos. A medida que aumenta la resolución de los vóxeles, el volumen teórico de datos crece rápidamente. Por lo tanto, es necesario encontrar un equilibrio entre la precisión del mapa y los recursos computacionales de la GPU de Jetson.

### 2.3 Tres mapas fundamentales: ocupación, TSDF y ESDF

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-occupancy-tsdf-esdf.png" alt="Comparison of three map representations: Occupancy, TSDF and ESDF" /></div>

**Cuadrícula de ocupación: ¿dónde están los obstáculos?**

Cada celda de la cuadrícula o vóxel registra un estado libre, ocupado o desconocido, y permite determinar si se puede atravesar un espacio.

**TSDF: ¿dónde está la superficie del objeto?**

TSDF (campo de distancia con signo truncado) describe principalmente las distancias con signo cerca de la superficie del objeto y fusiona múltiples observaciones de profundidad. En la figura anterior, la línea negra discontinua representa la superficie del objeto y las celdas circundantes de la cuadrícula utilizan valores de distancia con signo para representar el espacio a ambos lados de la superficie.

**ESDF: ¿a qué distancia está un obstáculo?**

ESDF (campo de distancia euclidiana con signo) describe la distancia euclidiana desde una posición en el espacio hasta la superficie del obstáculo más cercano.

La diferencia clave entre TSDF y ESDF: las distancias TSDF se representan principalmente dentro de una región truncada finita alrededor de la superficie del objeto, lo que las hace más adecuadas para la reconstrucción de superficies; ESDF se centra en la distancia desde una posición espacial hasta el obstáculo más cercano, lo que lo hace más adecuado para consultas de distancia de seguridad y planificación del movimiento.

### 2.4 Malla: recuperación del espacio 3D como superficie continua

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-nvblox-mesh-reconstruction.png" alt="Nvblox 3D space reconstruction result: the Mesh surface extracted from TSDF" /></div>

*Fuente de la imagen: https://forums.developer.nvidia.com/t/isaac-ros-nvblox-2-1-with-live-realsense-camera/346703*

Tanto TSDF como ESDF, presentados anteriormente, son representaciones de campos de distancia basadas en vóxeles. Sin embargo, si queremos mostrar una habitación 3D completa en pantalla, mostrar únicamente los vóxeles no suele ser el enfoque más intuitivo. Por ello, podemos extraer una malla de triángulos a partir del TSDF.

Un algoritmo habitual de extracción de superficies es Marching Cubes. Este encuentra las posiciones de cruce por cero de la superficie a partir de los valores de distancia de los vóxeles circundantes y construye triángulos. De este modo, el robot puede obtener un modelo geométrico 3D de la superficie más intuitivo.

---

## 3. Isaac ROS Nvblox: mapeo 3D acelerado por GPU en Jetson

En las secciones anteriores, aprendimos sobre representaciones de mapas 3D como las nubes de puntos, los vóxeles, TSDF, ESDF y las mallas. Entre ellas, TSDF puede fusionar observaciones de profundidad y reconstruir superficies de objetos, mientras que ESDF puede proporcionar además información sobre la distancia entre el robot y los obstáculos. Entonces, ¿cómo aplicamos estas teorías a un sistema robótico real?

En M5.2, ya obtuvimos poses de la cámara en tiempo real con RTAB-Map. A continuación, al combinar las imágenes de profundidad capturadas por la cámara RGB-D, podemos fusionar observaciones espaciales desde distintos puntos de vista en un mapa 3D unificado.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-nvblox-core-workflow.png" alt="Isaac ROS Nvblox core workflow: perception → SLAM/localization → GPU 3D geometric mapping → outputs" /></div>

Para implementar este proceso, esta lección utiliza NVIDIA Isaac ROS Nvblox. Este puede aprovechar la GPU de Jetson para acelerar la fusión de profundidad, las actualizaciones del mapa TSDF, la reconstrucción de mallas y el cálculo de ESDF, llevando al robot de la estimación de trayectorias al mapeo espacial 3D en tiempo real.

### 3.1 El flujo de trabajo principal de Nvblox

Isaac ROS Nvblox es un componente proporcionado por NVIDIA para la reconstrucción 3D y el cálculo de mapas espaciales para robots. Recibe imágenes de profundidad, parámetros intrínsecos de la cámara e información de pose, actualiza el mapa 3D con la GPU y proporciona tanto visualización de mallas como mapas de distancia ESDF.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-nvblox-warehouse-mapping.png" alt="Nvblox 3D mapping result: warehouse environment reconstruction, color image and depth mask image" /></div>

Relación con RTAB-Map de la lección anterior: RTAB-Map puede corregir la trayectoria histórica mediante el cierre de bucles, pero cuando Nvblox realiza una fusión incremental en tiempo real, no reconstruye automáticamente el mapa TSDF ya fusionado a partir de las nuevas poses históricas. Por lo tanto, el siguiente experimento utiliza primero el marco de coordenadas continuo `odom` como marco de mapeo de Nvblox para verificar la reconstrucción 3D local en tiempo real. La refusión y el mantenimiento a largo plazo de mapas globales a gran escala se dejan como temas de investigación adicionales.

---

## 4. Práctica: reconstrucción de mallas 3D en tiempo real con Nvblox

### 4.1 Comprobación del entorno base

Primero, confirma en el equipo Jetson que ROS 2 y RTAB-Map estén disponibles:

```bash
source /opt/ros/humble/setup.bash

echo $ROS_DISTRO
ros2 pkg prefix rtabmap_launch
ros2 pkg prefix rtabmap_odom
ros2 pkg prefix orbbec_camera
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-ros2-env-check.png" alt="Checking the ROS 2 and RTAB-Map package paths in a terminal" /></div>

Si se pueden localizar todos los paquetes, el entorno cumple los requisitos de los experimentos posteriores. De lo contrario, consulta el contenido anterior para configurar el entorno de ejecución del software.

### 4.2 Instalación de Isaac ROS Nvblox

Prepara el espacio de trabajo en el dispositivo Jetson:

```bash
mkdir -p ~/workspaces/isaac_ros-dev/src
cd ~/workspaces/isaac_ros-dev/src

git clone -b release-3.2 https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_common.git
cd ~/workspaces/isaac_ros-dev
./src/isaac_ros_common/scripts/run_dev.sh
```

> Si tu dispositivo Jetson no tiene Docker, consulta la [Guía para principiantes](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners/blob/main/3-Basic-Tools-and-Getting-Started/3.7-Docker/README.md) para instalar Docker.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-isaac-ros-container.png" alt="Isaac ROS development container creation: image pull and container startup logs" /></div>

Instala Nvblox dentro del contenedor:

```bash
source /opt/ros/humble/setup.bash
sudo apt update
sudo apt install -y ros-humble-isaac-ros-nvblox
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-nvblox-pkg-prefix.png" alt="Querying the Nvblox package path inside the container" /></div>

### 4.3 Inicio de la cámara y SLAM

Esta etapa requiere cuatro terminales, que forman la siguiente estructura de ejecución:

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-four-terminal-architecture.png" alt="Four-terminal runtime structure: the Gemini 2 camera and RTAB-Map SLAM feed the Nvblox container, which outputs RViz / Mesh / ESDF" /></div>

**Terminal 1: inicia la Orbbec Gemini 2**

Ejecuta en el equipo anfitrión Jetson:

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

Comprueba los datos de la cámara:

```bash
ros2 topic list | grep camera
ros2 topic hz /camera/depth/image_raw
ros2 topic echo /camera/depth/image_raw --once --field header
ros2 topic echo /camera/depth/image_raw --once --field encoding
```

Nvblox admite valores de profundidad en coma flotante expresados en metros, así como imágenes de profundidad de 16 bits en formato OpenNI expresadas en milímetros. Sin embargo, el CameraInfo correspondiente debe contener los parámetros intrínsecos correctos de la cámara.

**Terminal 2: inicia RTAB-Map**

Sigue la configuración de SLAM de M5.2 y desactiva las ventanas de visualización:

```bash
source /opt/ros/humble/setup.bash
source ~/ros2_ws/install/setup.bash

ros2 launch rtabmap_launch rtabmap.launch.py \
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
    database_path:=$HOME/slam_maps/m5_3_gemini2.db \
    rtabmap_viz:=false \
    rviz:=false
```

Comprueba TF:

```bash
ros2 run tf2_ros tf2_echo \
  odom camera_link
```

También debes confirmar que el sistema de coordenadas óptico correspondiente al `header.frame_id` de la imagen de profundidad se puede transformar a `odom` mediante TF.

### 4.4 Configuración de la interfaz entre Gemini 2 y Nvblox

NVIDIA proporciona oficialmente ejemplos como RealSense e Isaac Sim, pero esta lección utiliza la Gemini 2, por lo que se debe configurar una asignación personalizada de temas.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-gemini2-nvblox-interface.png" alt="Gemini 2 and Nvblox interface configuration: depth image, CameraInfo and TF/pose feed into Nvblox" /></div>

Primero crea el directorio de lanzamiento:

```bash
mkdir -p ~/workspaces/isaac_ros-dev/m5_3_launch
```

Luego crea `gemini2_nvblox.launch.py` con la siguiente configuración de ejemplo:

```python
from launch import LaunchDescription
from launch_ros.actions import ComposableNodeContainer
from launch_ros.descriptions import ComposableNode


def generate_launch_description():

    nvblox = ComposableNode(
        package='nvblox_ros',
        plugin='nvblox::NvbloxNode',
        name='nvblox_node',

        remappings=[
            ('camera_0/depth/image',
             '/camera/depth/image_raw'),

            ('camera_0/depth/camera_info',
             '/camera/depth/camera_info'),

            ('camera_0/color/image',
             '/camera/color/image_raw'),

            ('camera_0/color/camera_info',
             '/camera/color/camera_info'),
        ],

        parameters=[{
            'global_frame': 'odom',
            'num_cameras': 1,
            'voxel_size': 0.05,
            'mapping_type': 'static_tsdf',
            'esdf_mode': '2d',

            'use_depth': True,
            'use_color': True,
            'use_lidar': False,

            'use_tf_transforms': True,
            'use_topic_transforms': False,
            'input_qos': 'SENSOR_DATA',

            'map_clearing_frame_id': 'camera_link',
            'map_clearing_radius_m': 0.0,

            'esdf_slice_bounds_visualization_attachment_frame_id':
                'camera_link',

            'static_mapper.esdf_slice_min_height': 0.0,
            'static_mapper.esdf_slice_max_height': 1.2,
            'static_mapper.esdf_slice_height': 0.5,
        }]
    )

    container = ComposableNodeContainer(
        name='nvblox_container',
        namespace='',
        package='rclcpp_components',
        executable='component_container_mt',
        composable_node_descriptions=[nvblox],
        output='screen'
    )

    return LaunchDescription([container])
```

Entre ellos, los parámetros principales son:

| Parámetro | Significado |
|-|-|
| `global_frame` | El sistema de coordenadas del mapa 3D |
| `voxel_size` | Longitud de la arista del vóxel, 5 cm en este ejemplo |
| `mapping_type` | Mapeo TSDF estático |
| `esdf_mode` | Corte de distancia ESDF en 2D |
| `use_tf_transforms` | Obtener poses mediante TF |
| `map_clearing_radius_m` | 0 desactiva la limpieza del mapa basada en el radio |

Los nombres y significados de los parámetros se pueden consultar en la documentación oficial de NVIDIA sobre [parámetros de Nvblox ROS](https://nvidia-isaac-ros.github.io/v/release-3.2/repositories_and_packages/isaac_ros_nvblox/isaac_ros_nvblox/api/parameters.html).

Hay dos puntos que deben verificarse mediante pruebas reales.

En primer lugar, la imagen de profundidad alineada de la Gemini 2 debe coincidir con el CameraInfo proporcionado a Nvblox. Si la imagen de profundidad publicada por el controlador está alineada con el sistema de coordenadas RGB, se debe verificar que CameraInfo coincida con el tamaño real de la imagen, los parámetros intrínsecos y el identificador del sistema de coordenadas; no reutilices sin comprobar los parámetros intrínsecos originales de profundidad.

En segundo lugar, el ESDF 2D se corta de forma predeterminada a lo largo del eje de altura del sistema de coordenadas del mapa. Si el eje Z de `odom` no está correctamente alineado con la dirección vertical real, el corte de distancia podría no coincidir con el plano horizontal real del suelo. Se deben confirmar la orientación de la cámara y la definición de coordenadas antes de utilizarlo para evitar obstáculos reales.

> Este archivo de lanzamiento personalizado es un ejemplo de adaptación para Gemini 2 basado en la interfaz oficial y aún no se ha verificado en un entorno real con J501 + Gemini 2.

### 4.5 Inicio de Nvblox

**Terminal 3: accede al contenedor de Isaac ROS en el equipo anfitrión Jetson**

```bash
cd ~/workspaces/isaac_ros-dev

./src/isaac_ros_common/scripts/run_dev.sh
```

Dentro del contenedor, ejecuta:

```bash
source /opt/ros/humble/setup.bash

ros2 launch /workspaces/isaac_ros-dev/m5_3_launch/gemini2_nvblox.launch.py
```

Si el nodo se inicia correctamente, comprueba si puede suscribirse a los datos RGB-D:

```bash
ros2 node list
ros2 topic info /camera/depth/image_raw -v
ros2 topic list | grep nvblox
```

En condiciones normales, aparecen temas de malla y ESDF relacionados con Nvblox.

Nota: dado que la cámara y RTAB-Map se ejecutan en el equipo anfitrión mientras Nvblox se ejecuta en un contenedor Docker, ambos deben poder comunicarse mediante ROS 2 DDS. Si el contenedor no puede detectar los temas de la cámara, comprueba el identificador de dominio de ROS, el modo de red y la configuración de DDS.

### 4.6 Observación de la reconstrucción 3D en RViz

**Terminal 4: inicia RViz2 en el Jetson**

```bash
source /opt/ros/jazzy/setup.bash
rviz2
```

Luego configura el contenido de visualización en la ventana de RViz.

**Global Options → Fixed Frame: `odom`**

**Add → By display type → nvblox_rviz_plugin → NvbloxMesh**

**Topic: `/nvblox_node/mesh`**

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-nvblox-mesh-rviz-config.png" alt="Configuring the NvbloxMesh display in RViz: Fixed Frame and Topic settings" /></div>

En condiciones normales, una vez que Nvblox recibe la imagen de profundidad y una pose válida de la cámara, la superficie 3D del entorno aparece en RViz. A continuación se muestra el resultado que obtuvimos al ejecutarlo en un Jetson AGX Thor:

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-nvblox-rviz-mesh-result.png" alt="Real-time Nvblox 3D Mesh reconstruction result on the Jetson AGX Thor" /></div>

Ya hemos visto la forma 3D de los objetos mediante la malla. A continuación, observamos con más detalle el ESDF para comprobar si el mapa geométrico 3D puede proporcionar información sobre la distancia a los obstáculos.

De vuelta en RViz, con la malla ya añadida, haz clic en `Add` y añade una visualización `PointCloud2`. Establece el tema en:

```bash
/nvblox_node/static_esdf_pointcloud
```

Sugerimos desactivar temporalmente `NvbloxMesh` y mostrar solo el ESDF para poder distinguir los dos mapas.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-nvblox-esdf-rviz.png" alt="Mesh and ESDF overlaid in RViz: comparison of surface and distance information" /></div>

Aquí podemos observar que la malla representa las superficies de los obstáculos, mientras que el ESDF representa la distancia del robot a los obstáculos.

---

## 5. Resumen

En esta lección, partiendo de datos de profundidad RGB-D, presentamos representaciones de mapas 3D como nubes de puntos, vóxeles, cuadrículas de ocupación, TSDF, ESDF y mallas, y utilizamos Isaac ROS Nvblox para implementar la reconstrucción geométrica 3D en tiempo real en Jetson.

En este experimento, ejecutamos Nvblox correctamente en un Jetson AGX Thor y observamos una malla 3D en tiempo real en RViz. A continuación, mediante la comprobación de la relación entre la cámara, el movimiento y el mapa, la verificación de distancias del ESDF y la exportación del mapa, podemos examinar con más detalle la integridad y los resultados del proceso de mapeo 3D. Desde la perspectiva de la representación del mapa, el TSDF se utiliza principalmente para la fusión de datos de profundidad y la reconstrucción de superficies, la malla representa de forma intuitiva la geometría 3D del entorno y el ESDF proporciona además la distancia al obstáculo más cercano, sentando las bases para la evasión de obstáculos y la planificación del movimiento. En este punto, el robot no solo puede estimar su propio movimiento, sino también describir la estructura espacial 3D que lo rodea.

---

## Referencias

1. [Documentación de NVIDIA Isaac ROS Nvblox](https://nvidia-isaac-ros.github.io/v/release-3.2/repositories_and_packages/isaac_ros_nvblox/index.html)
2. [OrbbecSDK_ROS2](https://github.com/orbbec/OrbbecSDK_ROS2)
3. [Robbyant/lingbot-map](https://github.com/Robbyant/lingbot-map)
4. [Wiki de Seeed: deploy_nvblox_jetson_agx_orin](https://wiki.seeedstudio.com/es/deploy_nvblox_jetson_agx_orin)

---

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintas opciones de soporte y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
