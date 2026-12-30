---
title: "Estimación de movimiento de robots en Jetson: odometría visual y LiDAR-inercial"
description: "Curso integral de robótica móvil: 5.1 Estimación del movimiento del robot: odometría visual e inercial con LiDAR"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_motion_estimation_vo_vio_lio
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 5.1 Estimación del movimiento del robot: odometría visual e inercial con LiDAR

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-rtabmap-motion-estimation-ui.png" alt="RTAB-Map software interface: 3D trajectory visualization for robot motion estimation" /></div>

*Fuente de la imagen: https://limo-agx.github.io/navigation_rtabmap.html*

En las lecciones anteriores, aprendimos a conectar una cámara, un LiDAR y una IMU a Jetson, y a adquirir imágenes, nubes de puntos y mediciones inerciales. Sin embargo, una vez que el robot empieza a moverse, adquirir datos de los sensores no es suficiente. El robot también debe responder a una pregunta muy básica: ¿cuánto me acabo de desplazar? ¿En qué dirección? ¿Cuáles son mi posición y orientación actuales?

Esta lección parte de esa pregunta e introduce los fundamentos de la estimación del movimiento del robot. Los objetivos de aprendizaje de esta lección son:

1. **Comprender las poses de 6DoF**: cómo expresa un robot su posición y rotación;
2. **Dominar los principios de la odometría**: cómo funcionan VO, VIO y LIO;
3. **Conocer algoritmos habituales**: RTAB-Map, ORB-SLAM3, FAST-LIO2;
4. **Completar una práctica con ROS 2**: generar datos de odometría en tiempo real y observar el movimiento.

## 1. Estimación del movimiento del robot

Para que un robot se mueva de forma autónoma en un entorno real, primero debe resolver un problema básico: **¿cómo sabe el robot cuánto se ha desplazado y hacia dónde se dirige en ese momento?** Los seres humanos podemos evaluar nuestro propio movimiento mediante la visión, las sensaciones corporales y otras señales. Los robots no tienen esas capacidades naturales. Deben recurrir a sensores como cámaras, IMU y codificadores de rueda para estimar continuamente su propio estado de movimiento. Este proceso se denomina **estimación del movimiento del robot**. La estimación del movimiento es una base importante para la localización del robot, la creación de mapas, la planificación de rutas y la navegación autónoma. A continuación, utilizamos una cámara RGB-D como ejemplo para comprender cómo un robot deduce su propio movimiento a partir de los datos de los sensores.

### 1.1 Deducción del movimiento del robot a partir de cambios en el entorno

Supongamos que montamos una cámara RGB-D en un robot. En el instante $t_0$, la cámara ve una mesa; después de que el robot se desplace cierta distancia hacia la derecha, vuelve a ver la misma mesa en el instante $t_1$. Aunque la posición de la mesa en el sistema de coordenadas del mundo no ha cambiado, su posición en la imagen de la cámara sí ha cambiado. Al analizar estos cambios visuales, podemos deducir el movimiento de la propia cámara.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-motion-estimation-static-scene.png" alt="Static scene example for motion estimation: the robot's position relative to the same table at times t₀ and t₁" /></div>

Esto revela la idea central de la estimación visual del movimiento: **deducir el movimiento de la propia cámara observando cómo cambia el entorno estático con respecto a ella.**

Un proceso típico de estimación del movimiento consta de tres pasos:

1. **Encontrar características comunes de la escena**: en los dos fotogramas de `t₀` y `t₁`, identificar puntos característicos observables repetidamente, como las esquinas de la mesa y los bordes de los objetos, y establecer correspondencias.
2. **Establecer restricciones geométricas espaciales**: combinar los parámetros intrínsecos de la cámara y la información de profundidad para convertir las características de imagen emparejadas en puntos del espacio 3D y analizar sus relaciones de posición en los dos sistemas de coordenadas de la cámara.
3. **Calcular la transformación de pose relativa**: encontrar la rotación y la traslación que mejor expliquen estas correspondencias espaciales, obteniendo así el movimiento relativo de la cámara de `t₀` a `t₁`.

Por último, utilizamos una transformación de pose relativa ΔT para describir este movimiento.

Ten en cuenta que aquí el robot no mide directamente su posición absoluta en el mundo. En cambio, mediante la relación geométrica entre dos observaciones, estima **cuánto se desplazó y giró con respecto al instante anterior**. Esta es la idea básica de la odometría visual (VO).

### 1.2 Del movimiento relativo a una pose de 6DoF

Al comparar dos fotogramas consecutivos, podemos estimar cómo se movió la cámara. Pero ¿cómo describimos matemáticamente este movimiento? Para un robot que se mueve en el espacio 3D, conocer la distancia recorrida no es suficiente. También necesitamos describir tanto su posición como su orientación. Por lo tanto, una pose completa de un cuerpo rígido en 3D suele contener seis grados de libertad (6DoF).

Tres grados de libertad de traslación describen el cambio de posición a lo largo de los tres ejes de coordenadas: traslación a lo largo del eje X, traslación a lo largo del eje Y y traslación a lo largo del eje Z; tres grados de libertad de rotación describen el cambio de orientación alrededor de los tres ejes: alabeo, cabeceo y guiñada.

Por lo tanto, **6DoF = 3 grados de libertad de traslación + 3 grados de libertad de rotación**.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-6dof-pose.png" alt="6DoF pose composition: 3 translational and 3 rotational degrees of freedom" /></div>

En SLAM y robótica, se suele utilizar una matriz de transformación homogénea de 4×4 para describir de forma unificada la posición y la orientación de un cuerpo rígido en 3D:

$$T = \begin{bmatrix}R & t \\0_{1 \times 3} & 1\end{bmatrix}$$

Donde:

- **R** es una matriz de rotación de 3×3 que describe la orientación en el espacio 3D;
- **t** es un vector de traslación de 3×1 que describe la posición;
- **T** pertenece al grupo euclídeo especial SE(3) y representa una transformación completa de un cuerpo rígido en 3D.

En comparación con almacenar la posición y los ángulos de Euler por separado, la matriz de transformación homogénea facilita la conversión de coordenadas y la composición de movimientos consecutivos.

Volvamos al ejemplo de la cámara RGB-D. Supongamos que, cuando el robot arranca, la cámara está en la posición inicial `t₀` y definimos temporalmente esta posición como el origen de un sistema de coordenadas de referencia, con la pose inicial $T_0 = I_{4 \times 4}$. Cuando el robot se desplaza hasta `t₁`, el algoritmo de estimación visual del movimiento calcula la transformación de pose relativa ΔT₀ de `t₀` a `t₁`. La nueva pose de la cámara en el sistema de referencia puede expresarse entonces como $T_1 = T_0 \Delta T_0$. Si el robot continúa desplazándose hasta `t₂`, entonces $T_2 = T_1 \Delta T_1$. Este patrón se generaliza a cualquier par de instantes consecutivos.

Las poses se actualizan mediante multiplicación por la derecha. Al estimar continuamente el movimiento entre instantes consecutivos y componerlos en secuencia, obtenemos las poses sucesivas del robot con respecto a la posición inicial, así como su trayectoria. Así es como funciona fundamentalmente la **odometría**. Si también conocemos el intervalo de tiempo entre dos fotogramas consecutivos, podemos estimar las velocidades lineal y angular medias del robot a partir del cambio de pose.

> Cabe destacar que la odometría visual estima directamente el movimiento de la cámara. Para obtener la pose del propio chasis del robot, también debe tenerse en cuenta la transformación fija de montaje entre la cámara y el chasis.

### 1.3 ¿Por qué se produce deriva en la estimación del movimiento?

Según la fórmula anterior, la pose actual del robot depende de las estimaciones de movimiento de todos los instantes anteriores. Sin embargo, en un entorno real, cada estimación de movimiento puede contener errores. El fenómeno por el cual los errores de movimiento relativo acumulados continuamente alejan gradualmente la trayectoria estimada de la trayectoria real se denomina **deriva de la odometría**. Hay muchas causas de error, por ejemplo:

- Imágenes borrosas o textura insuficiente, que provocan un emparejamiento impreciso de características;
- Ruido de medición en la cámara de profundidad, que reduce la precisión de las posiciones de los puntos 3D;
- Objetos en movimiento en la escena que interfieren con la estimación geométrica del entorno estático;
- Rotación rápida o vibración de la cámara, que dificulta el emparejamiento entre fotogramas consecutivos.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-odometry-drift.png" alt="Odometry drift illustration: the true trajectory (green) and the estimated trajectory (orange) gradually separate over motion" /></div>

Esto también revela una limitación importante de depender únicamente de la estimación del movimiento: **la estimación del movimiento puede indicar al robot «cuánto me he desplazado con respecto al instante anterior», pero no puede garantizar la precisión de la posición a largo plazo basándose únicamente en el movimiento acumulado localmente.**

Por lo tanto, los sistemas SLAM prácticos suelen necesitar mecanismos adicionales, como características estables en el mapa, observaciones históricas, detección de cierre de bucle y optimización global, para limitar y corregir los errores de pose acumulados. Establezcamos primero una idea básica: **la estimación del movimiento resuelve el problema del movimiento relativo entre instantes consecutivos; la odometría obtiene una trayectoria componiendo estas estimaciones de movimiento en secuencia; y SLAM aprovecha además el mapa del entorno y las observaciones de múltiples instantes para mejorar la coherencia de la localización y la creación de mapas a largo plazo.**

## 2. La diferencia entre VO, VIO y LIO

Un robot puede estimar su propio movimiento con distintos sensores, pero estas técnicas no son exactamente iguales.

<table>
  <tr>
    <td width="45%">
      <img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-vo-feature-matching.png" alt="Visual Odometry: ORB feature extraction and brute-force matching diagram" />
    </td>
    <td>
      <strong>VO — Odometría visual</strong><br/>
      Estima el movimiento de la cámara a partir de las posiciones de las características, la información fotométrica y la geometría de la escena en imágenes consecutivas.<br/>
      Adecuado para RGB-D, estéreo o entornos con suficiente textura visual.
    </td>
  </tr>
  <tr>
    <td width="45%">
      <img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-vio-sensor-rig.png" alt="Visual-Inertial Odometry: sensor rig combining a camera and an IMU" />
    </td>
    <td>
      <strong>VIO — Odometría visual-inercial</strong><br/>
      Utiliza cámara + IMU. La visión proporciona restricciones del entorno, mientras que la IMU proporciona predicciones inerciales de alta frecuencia.<br/>
      Adecuado para robots que se mueven rápidamente y para escenarios que requieren una estimación fluida de la pose.
    </td>
  </tr>
  <tr>
    <td width="45%">
      <img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-lio-livox-mid360.png" alt="LiDAR-Inertial Odometry: Livox MID-360 point cloud and motion pose visualization" />
    </td>
    <td>
      <strong>LIO — Odometría LiDAR-inercial</strong><br/>
      Utiliza LiDAR + IMU y estima el movimiento mediante la correspondencia geométrica de nubes de puntos 3D y restricciones inerciales.<br/>
      Es independiente de la iluminación ambiental, pero su rendimiento puede disminuir en entornos con geometría uniforme.
    </td>
  </tr>
</table>

**Comparación de algoritmos habituales:**

| Algoritmo | Enfoque técnico | Características principales | Función en esta lección |
|-|-|-|-|
| ORB-SLAM3 | SLAM basado en características, puede fusionar datos de la IMU | Cierre de bucle, relocalización, múltiples mapas | Comprensión conceptual |
| OpenVINS | VIO basado en el filtro MSCKF | Estimación visual-inercial en tiempo real | Ampliación |
| RTAB-Map Odometry | Odometría RGB-D / estéreo | Interfaz ROS 2 completa, fácil de usar para experimentar | Práctica principal |
| FAST-LIO2 | LiDAR-IMU estrechamente acoplados | EKF iterativo e ikd-Tree | Experimento ampliado |
| LIO-SAM | Grafo de factores LiDAR-IMU | Odometría y optimización de grafos | Comprensión conceptual |

En esta lección, elegimos Fast-LIO2 como algoritmo de estimación de movimiento. Mediante la nube de puntos y los datos de la IMU del Livox MID-360, proporciona odometría LiDAR-inercial (LIO) en tiempo real. El experimento se centra en observar la pose, la trayectoria y la deriva acumulada del robot, sin abordar la optimización completa del cierre de bucle de SLAM.

## 3. ¿Cómo representa ROS 2 el movimiento del robot?

Todo lo presentado hasta ahora es teoría. En la práctica de ingeniería, los distintos algoritmos de estimación de movimiento tienen implementaciones diferentes, mientras que los módulos de un sistema robótico, como los de mapeo, navegación y planificación de rutas, necesitan la información de movimiento que generan estos algoritmos. ¿Cómo pueden otros módulos utilizar de manera uniforme los resultados de distintos algoritmos? ¿Y cómo relacionamos las posiciones de la cámara, el LiDAR y el propio cuerpo del robot?

Para resolver estos problemas, ROS 2 proporciona un mecanismo estandarizado de comunicación de datos y transformación de coordenadas. Debemos comprender dos conceptos fundamentales:

- Odometría (mensaje de odometría): describe la posición, la orientación y las velocidades de movimiento actuales del robot;
- TF2 (sistema de transformación de coordenadas): gestiona las relaciones de posición y orientación entre los distintos marcos de coordenadas del robot.

### 3.1 Odometría: una representación unificada del estado de movimiento del robot

Independientemente de que la estimación de movimiento la realicen RTAB-Map, FAST-LIO2 o los codificadores de las ruedas, el resultado debe proporcionarse finalmente a ROS 2. ROS 2 define el tipo de mensaje estándar `nav_msgs/msg/Odometry` para la información de odometría, que contiene principalmente los siguientes datos:

| Datos | Significado | Ejemplo |
|-|-|-|
| Posición | Posición actual del robot | X=2m, Y=1m |
| Orientación | Orientación actual del robot | Orientado a 90° |
| Velocidad lineal | Velocidad lineal | 0.5 m/s |
| Velocidad angular | Velocidad angular | 0.2 rad/s |
| Covarianza | Incertidumbre de la estimación | Covarianza de la pose y la velocidad |

Por ejemplo, cuando el robot avanza, el algoritmo de estimación de movimiento actualiza continuamente estos datos y los publica a través de un tópico de ROS 2.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-ros2-odom-architecture.png" alt="ROS 2 odometry architecture: the motion estimation algorithm publishes standard Odometry messages on the /odom topic to RViz2, state estimation and navigation modules" /></div>

De este modo, los demás módulos no necesitan conocer la implementación interna del algoritmo de estimación de movimiento. Solo tienen que suscribirse al tópico correspondiente para obtener el estado de movimiento del robot, lo que permite el desacoplamiento funcional.

### 3.2 TF2: unificación de los marcos de coordenadas de las partes del robot

La odometría resuelve el problema de cómo se transmiten los datos de movimiento. Pero un robot real se enfrenta a otro problema: los datos de distintos sensores suelen estar expresados en diferentes marcos de coordenadas. Por ejemplo, una cámara detecta un objeto a 1 metro delante de ella, pero el sistema de navegación del robot necesita conocer la posición del objeto con respecto al chasis. Como la cámara y el chasis están montados en lugares diferentes, se requiere una transformación de coordenadas. En ROS 2, TF2 gestiona estas relaciones entre coordenadas.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-tf-coordinate-frames.png" alt="Coordinate frames of a mobile robot: map, odom, base_link and camera_link / lidar_link" /></div>

La figura anterior muestra los marcos de coordenadas habituales de un robot móvil. El punto clave es que la odometría nos indica cómo se mueve el robot, mientras que TF2 nos indica con respecto a qué marco de coordenadas se expresan estos movimientos y las observaciones de los sensores.

### 3.3 Visualización de la información de movimiento en ROS 2

Después de iniciar un algoritmo de estimación de movimiento en el Jetson, podemos examinar los resultados con unos sencillos comandos.

1. **Ver el mensaje de odometría y su frecuencia de actualización:**

```bash
ros2 topic echo /odom --once
ros2 topic hz /odom
```

2. **Ver la transformación de coordenadas**

Suponiendo que el sistema ya haya publicado `odom → base_link`:

```bash
ros2 run tf2_ros tf2_echo odom base_link
```

Este comando muestra continuamente la traslación y la rotación del robot con respecto al marco de coordenadas de odometría.

3. **Visualizar con RViz2**

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-rviz2-odometry.jpg" alt="Visualizing the robot motion state in RViz2: Odometry and TF displays" /></div>

En RViz2, establece `Fixed Frame` en `odom`, añade los componentes de visualización Odometry y TF, y podrás observar de forma intuitiva el estado de movimiento del robot y las relaciones entre coordenadas. Ten en cuenta que los distintos algoritmos de odometría pueden utilizar diferentes nombres de tópicos y configuraciones de marcos de coordenadas; guíate siempre por la salida real durante la ejecución.

## 4. Práctica en el Jetson

Hemos presentado los fundamentos de la estimación de movimiento de robots y cómo ROS 2 representa el movimiento del robot mediante odometría y TF2. A continuación, utilizaremos el Jetson y un LiDAR Livox MID-360 para implementar Fast-LIO2, estimar la posición y la orientación del robot en tiempo real a partir de la nube de puntos y los datos de la IMU, y observar la trayectoria en RViz2.

Este experimento se centra en tres preguntas:

1. ¿Cómo recibe Fast-LIO2 los datos del LiDAR y la IMU?
2. ¿Cómo podemos ver la posición, la orientación y la trayectoria en tiempo real a través de ROS 2?
3. Durante el movimiento del robot, ¿cómo se actualiza la odometría y por qué se produce la deriva?

### 4.1 Instalación de Livox-SDK2

Livox-SDK2 es el kit de desarrollo de software de bajo nivel para conectar los LiDAR de Livox. Primero, descarga el SDK:

```bash
cd ~
git clone https://github.com/Livox-SDK/Livox-SDK2.git
```

Entra en el directorio, compila e instala:

```bash
cd ~/Livox-SDK2
mkdir build && cd build

cmake ..
make -j
sudo make install
```

Después de la instalación, puedes utilizar el programa de ejemplo proporcionado por el SDK para comprobar si se inicia correctamente:

```bash
cd ~/Livox-SDK2/build/samples/livox_lidar_quick_start
./livox_lidar_quick_start /home/$USER/Livox-SDK2/samples/livox_lidar_quick_start/mid360_config.json
```

Si el SDK se inicia con normalidad, la instalación del software de bajo nivel está prácticamente completa. Cuando no hay ningún LiDAR conectado, pueden aparecer mensajes relacionados con la conexión del dispositivo.

### 4.2 Instalación del controlador Livox para ROS 2

Después de instalar el SDK, configura el controlador de ROS 2 para que el MID-360 pueda publicar la nube de puntos y los datos de la IMU.

1. **Descargar el controlador**

```bash
mkdir -p ~/ros2_ws/src
cd ~/ros2_ws/src
git clone https://github.com/Livox-SDK/livox_ros_driver2.git
```

2. **Compilar el controlador**

```bash
cd ~/ros2_ws
colcon build --packages-select livox_ros_driver2 --cmake-args -DROS_EDITION=ROS2 -DDISTRO_ROS=humble
source install/setup.bash
```

### 4.3 Configuración de la red del MID-360 y verificación de los datos del sensor

El MID-360 se comunica con el Jetson a través de Ethernet. Antes de ejecutar el controlador, configura la interfaz de red cableada del Jetson en la misma subred que el LiDAR. Este experimento utiliza la siguiente configuración de red:

| Elemento | Valor de ejemplo |
|-|-|
| IP cableada del Jetson | 192.168.1.5 (estática) |
| Máscara de subred | 255.255.255.0 |
| Puerta de enlace | 192.168.1.1 |
| IP del MID-360 | Predeterminada |

También debes modificar el archivo de configuración del LiDAR:

```bash
...
"lidar_configs" : [
  {
    "ip" : "192.168.1.3",
    ...
  }
]
...
```

Después de la configuración, inicia el controlador del MID-360:

```bash
cd ~/ros2_ws
source /opt/ros/humble/setup.bash
source install/setup.bash
ros2 launch livox_ros_driver2 rviz_MID360_launch.py
```

En condiciones normales, deberías ver en RViz2 la nube de puntos 3D actualizándose en tiempo real.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-rviz2-livox-pointcloud.png" alt="Real-time updating 3D point cloud in RViz2" /></div>

Para verificar también que se están publicando los datos del sensor, abre una nueva terminal:

```bash
source ~/ros2_ws/install/setup.bash
ros2 topic list
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-ros2-topic-list-livox.png" alt="Running ros2 topic list in a terminal to view published topics" /></div>

Comprueba los tópicos de la nube de puntos y de la IMU:

```bash
ros2 topic hz /livox/lidar
ros2 topic hz /livox/imu
```

Visualiza un mensaje de la IMU:

```bash
ros2 topic echo /livox/imu --once
```

En condiciones normales, el mensaje de la IMU contiene la velocidad angular `angular_velocity`, la aceleración lineal `linear_acceleration` y la marca de tiempo `header.stamp`. Continúa con la implementación de Fast-LIO2 solo cuando tanto la nube de puntos como los datos de la IMU se publiquen de forma estable.

### 4.4 Instalación y configuración de Fast-LIO2

Fast-LIO2 utiliza un enfoque de estimación de estado LiDAR-inercial estrechamente acoplado, que combina la predicción de movimiento de alta frecuencia de la IMU con la correspondencia geométrica de nubes de puntos para calcular continuamente la posición y orientación del sensor.

1. **Instala las dependencias**

```bash
sudo apt install -y libeigen3-dev libpcl-dev
sudo apt install -y ros-humble-pcl-conversions ros-humble-pcl-ros
```

2. **Descarga la versión de Fast-LIO2 para ROS 2**

```bash
cd ~/ros2_ws/src
git clone --recursive https://github.com/Ericsii/FAST_LIO_ROS2.git
```

3. **Compila Fast-LIO2**

```bash
cd ~/ros2_ws

source /opt/ros/humble/setup.bash
source install/setup.bash
colcon build --packages-select fast_lio --symlink-install --cmake-args -DCMAKE_BUILD_TYPE=Release
source install/setup.bash
```

4. **Configura los parámetros del MID-360**

Abre el archivo de configuración de Fast-LIO2:

```bash
vim ~/ros2_ws/src/FAST_LIO_ROS2/config/mid360.yaml
```

Comprueba los tópicos de la nube de puntos y de la IMU:

```yaml
common:
    lid_topic: "/livox/lidar"
    imu_topic: "/livox/imu"
```

Comprueba también la configuración de los parámetros extrínsecos LiDAR-IMU. Para la IMU integrada del MID-360, la configuración debe ajustarse a la relación real entre las coordenadas del dispositivo y del controlador. No utilices sin más los parámetros extrínsecos de otros sensores.

Para una primera implementación, puedes desactivar la estimación de parámetros extrínsecos en línea:

```yaml
extrinsic_est_en: false
```

El algoritmo utilizará entonces los parámetros extrínsecos fijos del archivo de configuración.

### 4.6 Inicio de Fast-LIO2

Después de la configuración, inicia el controlador y el algoritmo en dos terminales.

**Terminal A: inicia el controlador de Livox**

```bash
cd ~/ros2_ws

source /opt/ros/humble/setup.bash
source install/setup.bash

ros2 launch livox_ros_driver2 msg_MID360_launch.py
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-livox-driver-log.png" alt="Livox driver startup terminal log" /></div>

**Terminal B: inicia Fast-LIO2**

```bash
cd ~/ros2_ws

source /opt/ros/humble/setup.bash
source install/setup.bash

ros2 launch fast_lio mapping.launch.py \
  config_file:=mid360.yaml \
  rviz:=true
```

Después del inicio, mantén primero el MID-360 inmóvil durante unos 5–10 segundos para que el sistema complete la estimación del estado inicial. Luego mueve el LiDAR lentamente y observa la nube de puntos y la trayectoria actualizadas en tiempo real en RViz2.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-fastlio2-rviz2-trajectory.png" alt="Fast-LIO2 real-time updating point cloud and trajectory in RViz2" /></div>

### 4.7 Visualización de datos de odometría en tiempo real

En la sección 3, presentamos cómo ROS 2 utiliza `nav_msgs/msg/Odometry` para representar el estado de movimiento del robot. Ahora verificamos este mecanismo con la salida real de Fast-LIO2.

Abre una tercera terminal:

```bash
source ~/ros2_ws/install/setup.bash
ros2 topic list
```

Localiza el tópico `/Odometry` publicado por Fast-LIO2.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-ros2-topic-list-odometry.png" alt="Locating the /Odometry topic in the ros2 topic list output" /></div>

Comprueba primero su tipo de mensaje:

```bash
ros2 topic info /Odometry
```

Luego visualiza un mensaje en tiempo real:

```bash
ros2 topic echo /Odometry --once
```

En condiciones normales, puedes ver campos de odometría como `pose`, que contienen la posición y orientación actuales.

1. **Observa los cambios de posición**

```bash
ros2 topic echo /Odometry \
  --field pose.pose.position
```

Mantén el LiDAR inmóvil y registra la posición inicial. Luego mueve el LiDAR lentamente en línea recta y observa los cambios en las coordenadas X, Y y Z. Ten en cuenta que estas coordenadas describen la posición del sensor con respecto al marco de referencia y no necesariamente corresponden directamente a las direcciones delante/detrás/izquierda/derecha del chasis del robot.

2. **Observa los cambios de orientación**

```bash
ros2 topic echo /Odometry \
  --field pose.pose.orientation
```

Gira el LiDAR lentamente y comprueba si cambian los datos del cuaternión. Esto corresponde a los tres grados de libertad de rotación de la pose de 6DoF presentada anteriormente.

3. **Comprueba la frecuencia de actualización de la odometría**

```bash
ros2 topic hz /Odometry
```

Si la información de frecuencia se muestra continuamente, Fast-LIO2 está publicando datos de odometría.

### 4.8 Observación de la trayectoria con RViz2

Después de verificar los datos, podemos observar el resultado de la estimación de movimiento de forma más intuitiva en RViz2. Mantén Fast-LIO2 en ejecución, comprueba las visualizaciones de la nube de puntos y la trayectoria en RViz2, y configura los componentes de visualización Odometry, Path y TF según los tópicos que se estén publicando. Para el primer experimento, elige un entorno interior con una estructura geométrica clara, como paredes, marcos de puertas, pilares y pasillos.

En condiciones normales, Fast-LIO2 debería actualizar continuamente la pose del sensor a medida que se mueve el dispositivo. Si la trayectoria presenta saltos, la nube de puntos se estira o aparecen imágenes fantasma evidentes durante el movimiento, comprueba los datos de la IMU, las marcas de tiempo, los parámetros extrínsecos LiDAR-IMU y si se están produciendo giros rápidos o vibraciones fuertes.

## 5. Resumen

Esta lección presentó los fundamentos de la estimación de movimiento de robots, el funcionamiento de VO, VIO, LIO y la odometría de ROS 2, e implementó la estimación de pose en tiempo real y la visualización de trayectorias con Fast-LIO2.

**La estimación de movimiento puede seguir continuamente el estado de movimiento del robot, pero es difícil evitar los errores acumulados a largo plazo.** En la próxima lección, aprenderemos técnicas de SLAM para construir mapas del entorno y realizar una optimización global.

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
