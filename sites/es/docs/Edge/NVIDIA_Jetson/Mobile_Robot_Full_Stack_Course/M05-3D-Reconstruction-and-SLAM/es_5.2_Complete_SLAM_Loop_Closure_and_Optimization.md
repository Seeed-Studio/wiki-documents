---
title: "5.2 SLAM completo: cierre de bucle y optimización global del mapa"
description: "Curso integral de robótica móvil: 5.2 SLAM completo: cierre de bucle y optimización global del mapa"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_complete_slam_loop_closure_optimization
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 5.2 SLAM completo: cierre de bucle y optimización global del mapa

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-rtabmap-optimized-map.png" alt="RTAB-Map map comparison before and after optimization: loop closure and global optimization significantly reduce error accumulation" /></div>

*Fuente de la imagen: https://learn-udacity.top/udrb552921/Robotics%20Software%20Engineer%20v5.0.0/Part%2006-Module%2001-Lesson%2004_GraphSLAM/18.%20RTAB-Map%20Optimization%20and%20Output.html*

En la lección anterior, presentamos los fundamentos de la estimación del movimiento de un robot e implementamos la estimación de pose en tiempo real. Sin embargo, también encontramos un problema: aunque los algoritmos de estimación del movimiento pueden calcular continuamente la posición y la orientación del robot, no pueden evitar por completo la acumulación de errores. Por ejemplo, un robot recorre el pasillo de una oficina y finalmente regresa al punto de partida. Aunque el robot haya regresado realmente a su posición original, es posible que la trayectoria estimada por la odometría no se cierre.

Entonces, ¿puede un robot reconocer lugares que ha visitado antes y utilizar esta información para corregir su trayectoria anterior? Este es uno de los problemas fundamentales que resuelve SLAM (localización y mapeo simultáneos) y es el tema central de esta lección. Nos centraremos en el cierre de bucle y la optimización del grafo de poses, y utilizaremos RTAB-Map en el Jetson J501 para implementar un flujo completo de mapeo SLAM con RGB-D.

Objetivos de aprendizaje de esta lección:

- **Comprender la arquitectura completa de SLAM**: distinguir la odometría del módulo frontal de la optimización del módulo posterior;
- **Dominar el cierre de bucle**: comprender cómo un robot reconoce lugares que ha visitado antes;
- **Comprender la optimización del grafo de poses**: aprender cómo se corrigen la trayectoria global y el mapa;
- **Completar el experimento con RTAB-Map**: implementar el cierre de bucle, la optimización del mapa y la verificación de los resultados.

## 1. De la odometría a SLAM

Ya sea que utilicemos VO, VIO o LIO, cada estimación puede contener errores. A medida que el robot sigue moviéndose, estos errores se acumulan gradualmente. Esta deriva genera un problema directo: cuando el robot pasa por la misma posición en distintos momentos, puede registrar incorrectamente el mismo objeto en diferentes ubicaciones del mapa.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-loop-closure-path.png" alt="Closed-loop path illustration: the estimated trajectory (orange) and the true starting point (blue) do not precisely coincide" /></div>

Para reducir este error acumulado, un sistema SLAM completo normalmente no depende únicamente de las estimaciones de movimiento de los fotogramas más recientes. En su lugar, compara las nuevas observaciones de los sensores con el mapa ya construido. Cuando el robot vuelve a pasar por una posición visitada anteriormente, SLAM tiene la oportunidad de descubrir una relación entre la posición actual y una posición anterior. Este proceso se denomina cierre de bucle.

Por lo tanto, a diferencia de la odometría, que se centra principalmente en la estimación continua del movimiento, un sistema SLAM completo no solo estima el movimiento del robot, sino que también corrige la trayectoria mediante observaciones anteriores y mantiene un mapa del entorno con mayor coherencia global.

## 2. Flujo de trabajo principal de un sistema SLAM completo

Un sistema SLAM típico no solo necesita estimar el movimiento del robot mediante la odometría del módulo frontal, sino que también registra observaciones anteriores, reconoce escenas por las que vuelve a pasar y utiliza esta información para optimizar la trayectoria del robot. Todo el proceso se puede resumir así:

`Motion estimation` → `Pose graph construction` → `Loop closure` → `Global optimization` → `Map update`.

### 2.1 Fotogramas clave y construcción del grafo de poses

Mientras el robot se mueve, la odometría del módulo frontal estima continuamente nuevas poses. Un sistema SLAM completo también necesita registrar las relaciones entre estas poses. Para evitar la carga computacional de almacenar todos los datos de los sensores, muchos algoritmos SLAM seleccionan observaciones representativas para formar **fotogramas clave** o nodos del mapa. Estos nodos y sus relaciones forman un **grafo de poses**.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-pose-graph.png" alt="Pose graph example: nodes T0–T4 connected by odometry constraints" /></div>

En un grafo de poses:

- Nodo: representa la pose del robot en un momento determinado;
- Arista: representa la restricción de movimiento relativo entre dos poses.

Inicialmente, estas restricciones provienen principalmente de la odometría. Sin embargo, debido a que la odometría acumula errores, las restricciones entre nodos adyacentes por sí solas no pueden garantizar la coherencia global de todo el mapa. Por lo tanto, SLAM también necesita crear restricciones adicionales a partir de observaciones anteriores.

### 2.2 Cierre de bucle y creación de restricciones

Supongamos que un robot sale de la oficina, atraviesa un pasillo y regresa a la oficina. Aunque las posiciones obtenidas por odometría en ambos momentos puedan diferir, en realidad corresponden al mismo lugar. La tarea del cierre de bucle es descubrir esta relación entre una posición anterior y la posición actual.

Tomando RTAB-Map como ejemplo, este puede utilizar características visuales y un modelo de bolsa de palabras para recuperar observaciones anteriores similares a la imagen actual y, a continuación, confirmar si realmente se produjo un cierre de bucle mediante comprobaciones de coherencia geométrica.

El proceso completo consta principalmente de tres pasos:

1. **Búsqueda de escenas**: encontrar posiciones en las observaciones anteriores que sean similares a la escena actual;
2. **Verificación geométrica**: utilizar la correspondencia de características y las relaciones geométricas para descartar coincidencias incorrectas;
3. **Restricción de bucle**: crear una nueva restricción de pose entre el nodo actual y un nodo anterior.

Ten en cuenta que el cierre de bucle no consiste simplemente en determinar si dos imágenes parecen similares. Por ejemplo, dos pasillos que se parecen no corresponden necesariamente a la misma posición. Si se crea una restricción de bucle incorrecta, esta podría distorsionar todo el mapa. Por lo tanto, una verificación geométrica fiable es muy importante.

### 2.3 Optimización del grafo de poses y actualización del mapa

Una vez que el cierre de bucle se realiza correctamente, el sistema SLAM añade una nueva restricción al grafo de poses existente. En este punto puede surgir una contradicción: la odometría indica que la posición actual del robot todavía está a cierta distancia del punto de partida, mientras que el cierre de bucle ha detectado que el robot ya ha regresado cerca de ese punto.

La función de la optimización del grafo de poses es combinar estas restricciones y volver a calcular un conjunto más coherente de poses del robot.

La optimización no se limita a mover el punto final al punto de partida. En su lugar, ajusta conjuntamente las poses de los nodos pertinentes, teniendo en cuenta las restricciones de odometría, las restricciones de bucle y sus respectivas incertidumbres. Cuando se ajustan las poses, las nubes de puntos u otros datos del mapa generados a partir de ellas también pueden realinearse, lo que reduce problemas como las imágenes fantasma en el mapa y las paredes desalineadas. En ROS 2, esta corrección global suele reflejarse mediante la transformación de coordenadas `map → odom`.

De este modo, el robot puede conservar sus estimaciones continuas del movimiento local y, al mismo tiempo, utilizar SLAM para obtener posiciones corregidas en el mapa global.

## 3. Práctica: SLAM completo con RTAB-Map

Hemos aprendido el flujo de trabajo principal de un sistema SLAM completo. A continuación, utilizaremos la cámara Orbbec Gemini 2 y RTAB-Map para implementar el mapeo con fotogramas clave, el cierre de bucle y la optimización global del mapa.

La mayor diferencia entre este experimento y la lección anterior es que la lección anterior solo se ocupaba de cómo se mueve la cámara, mientras que esta lección también utiliza observaciones anteriores para corregir la trayectoria y construir un mapa del entorno con coherencia global.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-rtabmap-gemini2-dataflow.png" alt="Orbbec Gemini 2 and RTAB-Map data flow: RGB-D observations are used by both the odometry and the SLAM back-end" /></div>

### 3.1 Preparación del entorno de software

Antes de comenzar el experimento SLAM, debemos confirmar que el Jetson tenga instalados ROS 2, el controlador de la cámara Orbbec, RTAB-Map y las herramientas de desarrollo relacionadas. Si algún programa ya está instalado, puedes omitir el paso de instalación correspondiente y continuar comprobando el siguiente componente para evitar reinstalarlo.

**Comprobar ROS 2 Humble**

ROS 2 es la base de software de este experimento. Tanto el controlador de la cámara Orbbec como RTAB-Map necesitan ejecutarse en un entorno ROS 2.

```bash
ls /opt/ros/
source /opt/ros/humble/setup.bash
echo $ROS_DISTRO
ros2 --help
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-ros2-humble-check.png" alt="Checking the ROS 2 Humble environment in a terminal" /></div>

Si muestra `humble` y `ros2 --help` presenta correctamente la información de ayuda, el entorno de línea de comandos de ROS 2 está disponible. De lo contrario, consulta la [guía para principiantes](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners) para instalar ROS.

**Comprobar las herramientas de compilación y de gestión de dependencias**

Es posible que sea necesario compilar el controlador Orbbec para ROS 2 a partir del código fuente, por lo que se requieren herramientas como Git, CMake, Colcon y rosdep.

```bash
git --version
cmake --version
colcon version-check
rosdep --version
```

Si todos los comandos muestran la información de versión con normalidad, las herramientas correspondientes están disponibles y puedes continuar comprobando el controlador de Orbbec. Si aparece `command not found`, instala las herramientas que faltan.

**Comprobar el controlador de Orbbec Gemini 2**

Asegúrate de que el entorno de ROS 2 esté cargado. Si ya has creado un espacio de trabajo `~/ros2_ws`, carga también su entorno:

```bash
source /opt/ros/humble/setup.bash

if [ -f ~/ros2_ws/install/setup.bash ]; then
  source ~/ros2_ws/install/setup.bash
fi

ros2 pkg prefix orbbec_camera
ls /etc/udev/rules.d/99-obsensor-libusb.rules
ros2 run orbbec_camera list_devices_node
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-orbbec-driver-check.png" alt="Checking the Orbbec Gemini 2 driver and device recognition in a terminal" /></div>

Si el programa reconoce la Gemini 2 y muestra información del dispositivo, la conexión de la cámara y el acceso al SDK funcionan correctamente. De lo contrario, ejecuta los siguientes comandos para instalar el controlador.

```bash
# Download the source code
mkdir -p ~/ros2_ws/src
cd ~/ros2_ws/src
git clone -b v2-main https://github.com/orbbec/OrbbecSDK_ROS2.git
cd ~/ros2_ws

# Install the driver
sudo rosdep init
rosdep update
rosdep install --from-paths src --ignore-src -r -y
colcon build --symlink-install --cmake-args -DCMAKE_BUILD_TYPE=Release
source ~/ros2_ws/install/setup.bash

# Configure permissions
cd ~/ros2_ws/src/OrbbecSDK_ROS2/orbbec_camera/scripts
sudo bash install_udev_rules.sh
sudo udevadm control --reload-rules
sudo udevadm trigger

# Check the environment
ros2 pkg prefix orbbec_camera
ls /etc/udev/rules.d/99-obsensor-libusb.rules
```

**Instalar RTAB-Map**

RTAB-Map proporciona paquetes binarios para ROS 2 Humble, que se pueden instalar directamente con apt:

```bash
sudo apt update
sudo apt install -y ros-humble-rtabmap-ros
ros2 pkg list | grep rtabmap
```

Si la salida no está vacía, puedes continuar configurando el entorno de visualización.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-rtabmap-pkg-list.png" alt="Checking the installed RTAB-Map packages in a terminal" /></div>

**Comprobar las herramientas de visualización y depuración**

```bash
command -v rviz2
command -v rtabmap-databaseViewer
ros2 pkg prefix tf2_tools
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-tools-check.png" alt="Checking rviz2, rtabmap-databaseViewer and tf2_tools in a terminal" /></div>

Si se encuentran las tres herramientas, tu dispositivo ya dispone de las herramientas de visualización necesarias para los experimentos posteriores. De lo contrario, consulta la [Guía para principiantes](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners) para instalarlas.

### 3.2 Inicio de RTAB-Map SLAM

#### Iniciar la cámara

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

#### Iniciar SLAM

```bash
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
  database_path:=$HOME/slam_maps/m5_2_gemini2.db \
  rtabmap_viz:=true \
  rviz:=false
```

Estos parámetros los proporciona el archivo de lanzamiento oficial de RTAB-Map para ROS 2. En particular, `visual_odometry:=true` inicia el nodo de odometría RGB-D, por lo que no es necesario ejecutar `rgbd_odometry` por separado.

Los parámetros principales son los siguientes:

| Parámetro | Descripción |
|-|-|
| `visual_odometry:=true` | Inicia automáticamente la odometría visual RGB-D |
| `frame_id:=camera_link` | Utiliza el cuerpo de la cámara como referencia de movimiento |
| `vo_frame_id:=odom` | Establece el marco de coordenadas de la odometría local |
| `approx_sync:=true` | Utiliza sincronización temporal aproximada |
| `qos:=2` | Recibe datos de sensores con QoS de mejor esfuerzo |
| `publish_tf_odom:=true` | Publica la TF de odometría local |
| `publish_tf_map:=true` | Publica la TF de corrección del mapa global |
| `database_path` | Ubicación donde se guarda la base de datos SLAM |
| `rtabmap_viz:=true` | Activa la interfaz de visualización de RTAB-Map |

Si ejecutas el programa mediante SSH en un entorno sin interfaz gráfica, establece `rtabmap_viz:=false` para evitar errores de inicialización de la interfaz gráfica.

Para el primer experimento, utiliza un nombre de archivo nuevo para la base de datos. Si ya existe una base de datos con el mismo nombre, RTAB-Map podría cargar el mapa anterior y seguir utilizándolo.

### 3.3 Observación del mapeo SLAM en tiempo real

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-database-viewer-loop.png" alt="RTAB-Map Database Viewer: 3D map, odometry and loop closure views" /></div>

Primero, mantén la cámara apuntando a una zona con textura claramente visible, como una mesa, el marco de una puerta o carteles en una pared, y después mueve la cámara lentamente. En condiciones normales, el mapa se amplía gradualmente a medida que se mueve la cámara y se siguen añadiendo nuevos nodos al grafo de poses.

**Para verificar el cierre de bucle y la optimización del grafo, este experimento requiere que la cámara vuelva a observar posiciones visitadas anteriormente.**

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-map-labels.png" alt="RTAB-Map map visualization: Table, Cabinet, Equipment labels and a closed trajectory" /></div>

### 3.4 Visualización del mapa con el visor de bases de datos

Después del experimento, pulsa CTRL+C en la ventana del terminal para detener el programa SLAM y espera a que se guarde el mapa. A continuación, utiliza la herramienta específica de visualización de bases de datos de RTAB-Map para inspeccionar el mapa SLAM guardado.

Ejecútala en un terminal con un escritorio gráfico:

```bash
rtabmap-databaseViewer ~/slam_maps/m5_2_gemini2.db
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-database-viewer-saved.png" alt="RTAB-Map Database Viewer: inspecting the saved SLAM database" /></div>

Después de abrir la base de datos, recomendamos comprobar si los nodos de poses históricas, las restricciones de cierre de bucle, la trayectoria optimizada y el mapa de nube de puntos son coherentes con el entorno capturado. Esta lección solo requiere guardar e inspeccionar la base de datos SLAM. En M5.5 se tratarán con más detalle la carga de mapas, la relocalización y la exportación del mapa de navegación 2D que necesita Nav2.

## 4. Resumen

En esta lección, aprendimos los principios fundamentales de funcionamiento de un sistema SLAM completo y realizamos un experimento de SLAM RGB-D en Jetson utilizando Orbbec Gemini 2 y RTAB-Map.

Desde la perspectiva del flujo de trabajo del sistema:

- La odometría visual estima continuamente el movimiento de la cámara y proporciona información de la pose local;
- El grafo de poses gestiona las poses históricas y sus restricciones;
- El cierre de bucle reconoce escenas visitadas anteriormente y crea nuevas restricciones entre posiciones históricas;
- La optimización global ajusta las poses correspondientes según estas restricciones, mejorando la coherencia global de la trayectoria y del mapa.

Mediante este experimento, no solo implementamos el mapeo en tiempo real, sino que también aprendimos a inspeccionar los resultados del cierre de bucle, analizar la calidad del mapa y guardar y visualizar bases de datos SLAM. Sin embargo, la trayectoria, el grafo de poses y las nubes de puntos generados por un sistema SLAM no pueden resolver directamente todos los problemas de comprensión espacial del robot. Cuando un robot necesita determinar cuánto espacio ocupa un obstáculo, a qué distancia se encuentra el extremo de un brazo robótico de la superficie de una mesa o si una ruta mantiene una distancia segura respecto a los obstáculos, se necesita una representación geométrica 3D más adecuada para el cálculo espacial.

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
