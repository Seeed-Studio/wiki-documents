---
title: "Integración de LiDAR y preprocesamiento de nubes de puntos en Jetson"
description: "Curso integral de robótica móvil: 3.1 Integración de LiDAR y preprocesamiento de nubes de puntos"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_lidar_integration_point_cloud_preprocessing
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 3.1 Integración de LiDAR y preprocesamiento de nubes de puntos

LiDAR mide la distancia a los objetos mediante la luz láser reflejada. Un LiDAR 2D suele generar una secuencia circular de distancias, mientras que un LiDAR 3D produce una nube de puntos espacial. Esta lección se centra en hacer que los datos sean visibles, verificables y limpios, para proporcionar una entrada estable a la localización, el mapeo y la evasión de obstáculos.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing/images/lidar_point_cloud_preprocessing.png" alt="LiDAR point cloud processing from raw acquisition through range cropping, robot-body removal, and downsampling" /></div>

> La nube de puntos sin procesar pasa por un recorte espacial, la eliminación de la región correspondiente al cuerpo del robot y un submuestreo. El resultado conserva una estructura clara del entorno para los algoritmos posteriores.

## Objetivos de aprendizaje

- Distinguir `LaserScan` de `PointCloud2`;
- Integrar un LiDAR Ethernet o USB con el J501;
- Inspeccionar la frecuencia y el ancho de banda de los tópicos, las marcas de tiempo, los marcos de coordenadas y la QoS;
- Aplicar recorte por distancia, submuestreo por vóxeles y eliminación de valores atípicos;
- Validar los resultados del procesamiento con RViz2 y rosbag.

## 3.1.1 Modelos de datos LiDAR

El tiempo de vuelo puede expresarse como $d=c\Delta t/2$. La luz viaja hasta el objetivo y regresa, por lo que la distancia de propagación se divide entre dos.

| Mensaje de ROS 2 | Dispositivos habituales | Contenido | Aplicaciones típicas |
| --- | --- | --- | --- |
| `sensor_msgs/msg/LaserScan` | LiDAR 2D | Ángulo inicial, resolución angular y matrices de distancias e intensidades | SLAM 2D y evasión de obstáculos en un plano |
| `sensor_msgs/msg/PointCloud2` | LiDAR 3D y cámaras de profundidad | `x/y/z` más intensidad, número de anillo y tiempo por punto opcionales | SLAM 3D, detección y segmentación del suelo |

`PointCloud2` es un mensaje binario estructurado. No todos los dispositivos proporcionan los mismos campos, por lo que nunca se debe asumir que existen `intensity`, `ring` o `time`. El `LaserScan` de un LiDAR 2D también puede contener valores NaN, Inf o fuera de rango. Los nodos posteriores deben usar `range_min` y `range_max` del mensaje para determinar su validez.

## 3.1.2 Preparación del hardware y la red

Prepara un J501, ROS 2 Humble, un LiDAR compatible con un controlador de ROS 2, el cable de datos necesario y una fuente de alimentación independiente que cumpla las especificaciones. No alimentes un LiDAR de alta potencia directamente desde un puerto USB convencional. Antes de encenderlo, comprueba la tensión, la corriente máxima, la polaridad y la conexión a tierra.

### LiDAR Ethernet

Si la dirección del LiDAR es `192.168.1.201/24` y su interfaz dedicada es `eth1`, configura temporalmente el equipo anfitrión de la siguiente manera:

```bash
sudo ip addr flush dev eth1
sudo ip addr add 192.168.1.100/24 dev eth1
sudo ip link set eth1 up
ip -br addr show eth1
ping -c 4 192.168.1.201
```

Usa los parámetros reales indicados en el manual del dispositivo. Si hay varias interfaces en la misma subred, ejecuta `ip route get 192.168.1.201` para confirmar que los paquetes usan la interfaz correcta.

### LiDAR USB o serie

```bash
lsusb
ls -l /dev/ttyUSB* /dev/ttyACM* 2>/dev/null
sudo dmesg | grep -Ei 'usb|ttyUSB|ttyACM' | tail -50
```

Usa una regla udev para crear un nombre de dispositivo persistente, de modo que al volver a conectar el sensor no cambie su número `/dev/ttyUSB*`. Gestiona el acceso al puerto serie mediante el grupo `dialout` en lugar de aplicar `chmod 777` de forma permanente.

### Inicio de un controlador del fabricante

Los paquetes y parámetros de los controladores varían según el fabricante. Inspecciona primero el archivo de lanzamiento y, después, inícialo siguiendo este patrón general:

```bash
source /opt/ros/humble/setup.bash
source ~/robot_ws/install/setup.bash
ros2 launch <lidar_driver_package> <driver_launch_file> \
  <connection_parameters> frame_id:=lidar_link
```

El controlador debe publicar al menos `/scan` o `/points_raw`. Si publica tanto mensajes específicos del fabricante como mensajes estándar, el resto de este curso utiliza el mensaje estándar de ROS 2 siempre que sea posible.

## 3.1.3 Demostración de integración de RPLIDAR A1

Esta sección utiliza el SLAMTEC RPLIDAR A1 para demostrar el flujo de trabajo completo de un LiDAR USB 2D, desde la instalación hasta la visualización. Es un ejemplo concreto; otros LiDAR 2D y 3D siguen el método general de integración descrito anteriormente.

> Antes de continuar, instala ROS 2 siguiendo el [tutorial para principiantes](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners).
> Si utilizas otro modelo de LiDAR, sigue el manual del fabricante.

### Entorno de demostración

| Elemento | Configuración probada |
| --- | --- |
| Dispositivo informático | reComputer Robotics J5011 |
| Sistema operativo | Ubuntu 22.04.5 LTS, aarch64 |
| ROS 2 | Humble |
| LiDAR | SLAMTEC RPLIDAR A1 |
| Adaptador USB a serie | Silicon Labs CP210x |
| Controlador ROS | `rplidar_ros 2.1.4` |
| SDK incluido con el controlador | 2.0.0 |

### Instalación del controlador

```bash
source /opt/ros/humble/setup.bash
sudo apt update
sudo apt install -y ros-humble-rplidar-ros

ros2 pkg prefix rplidar_ros
ros2 pkg executables rplidar_ros
```

Si necesitas modificar el controlador, también puedes compilarlo desde el código fuente. Elige entre el paquete APT o una compilación desde el código fuente. Evita la confusión entre versiones que se produce cuando un paquete del espacio de trabajo oculta el paquete del sistema.

### Comprobación del dispositivo

```bash
lsusb
ls -l /dev/rplidar /dev/ttyUSB0
```

En condiciones normales, el dispositivo CP210x y el enlace simbólico persistente del puerto serie aparecen así:

```text
ID 10c4:ea60 Silicon Labs CP210x UART Bridge
/dev/rplidar -> ttyUSB0
```

El paquete del controlador instala su regla udev en:

```text
/lib/udev/rules.d/60-ros-humble-rplidar-ros.rules
```

### Inicio del controlador y comprobación del estado

```bash
source /opt/ros/humble/setup.bash
ros2 launch rplidar_ros rplidar_a1_launch.py \
  serial_port:=/dev/rplidar
```

La velocidad en baudios predeterminada del A1 es `115200`. Un inicio correcto produjo el siguiente registro:

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing/images/rplidar_launch.jpg" alt="Starting the LiDAR" /></div>

El controlador y el dispositivo de control del LiDAR solo han establecido comunicación cuando se puede leer la información del dispositivo y aparece `health status: OK`.

### Visualización de la salida de `/scan`

```bash
ros2 node list
ros2 topic info /scan --verbose
ros2 topic hz /scan
ros2 topic echo /scan --once
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing/images/check_topic.jpg" alt="Inspecting the topic" /></div>

Resultados de la prueba de referencia:

| Dato | Resultado medido |
| --- | ---: |
| Tipo de mensaje | `sensor_msgs/msg/LaserScan` |
| Marco de coordenadas | `laser` |
| Muestras por escaneo | 1080 |
| Muestras con distancia finita | 862 |
| Proporción de muestras válidas | 79.8% |
| Distancia mínima medida | Aproximadamente 0.121 m |
| Distancia máxima medida | Aproximadamente 9.768 m |
| Rango configurado del mensaje | 0.15–12 m |
| Cobertura del escaneo | Casi 360° |
| Frecuencia media de mensajes ROS | Aproximadamente 7.55 Hz |

El controlador indica una frecuencia objetivo de 10 Hz, mientras que la frecuencia medida de mensajes ROS fue de aproximadamente 7.55 Hz. La velocidad de rotación mecánica, el modo de escaneo y la compensación angular pueden afectar al resultado. El valor medido de 0.121 m es inferior al `range_min=0.15 m` declarado; las aplicaciones no deben tratar este punto como un obstáculo fiable.

Inicia el controlador y RViz2 juntos:

```bash
ros2 launch rplidar_ros view_rplidar_a1_launch.py \
  serial_port:=/dev/rplidar
```

Como alternativa, si el controlador del LiDAR ya está en ejecución, inicia solo RViz2:

```bash
rviz2 -d /opt/ros/humble/share/rplidar_ros/rviz/rplidar_ros.rviz
```

No ejecutes el archivo de lanzamiento de visualización mientras el archivo de lanzamiento normal esté activo. El lanzamiento de visualización inicia un segundo `rplidar_node`, lo que hace que ambos nodos compitan por el puerto serie.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing/images/rviz_rplidar.jpg" alt="RPLIDAR data in RViz2" /></div>

## 3.1.4 Demostración de integración de Livox MID-360

Esta sección utiliza el Livox MID-360 para demostrar el uso de un LiDAR Ethernet 3D. A diferencia del RPLIDAR A1, que publica un `LaserScan` bidimensional mediante una conexión serie USB, el MID-360 transmite una nube de puntos 3D a través de una red cableada y también publica datos de la IMU a alta frecuencia.

### Entorno de demostración y topología de red

| Elemento | Configuración probada |
| --- | --- |
| Dispositivo informático | reComputer Robotics J5011 |
| Sistema operativo | Ubuntu 22.04.5 LTS, aarch64 |
| ROS 2 | Humble |
| LiDAR | Livox MID-360 |
| Controlador ROS | Livox ROS Driver2 1.2.7 |
| IP cableada de Jetson | `192.168.1.5` (estática) |
| IP del MID-360 | `192.168.1.3` |

La prueba utilizó dos adaptadores de red: la interfaz cableada se conectó directamente al LiDAR, mientras que la conexión Wi-Fi mantuvo el acceso a la red externa. Las interfaces estaban en subredes diferentes y la conexión Wi-Fi siguió proporcionando la ruta predeterminada.

```bash
ip -br link
ip -br addr
ip route
```

Configuración de referencia:

```text
enP8p1s0   192.168.1.5/24       # Dedicated wired LiDAR interface
wlP1p1s0   192.168.3.188/24     # Wi-Fi external network
```

Comprueba la conexión del LiDAR:

```bash
ping -I enP8p1s0 -c 3 192.168.1.3
ip neigh show dev enP8p1s0
```

La prueba de referencia envió y recibió tres paquetes con una pérdida del 0% y una latencia media de aproximadamente 1.6 ms. La interfaz del LiDAR no necesita una puerta de enlace predeterminada; añadir una puede interrumpir la conectividad Wi-Fi.

### Instalación de Livox-SDK2

```bash
cd ~
git clone https://github.com/Livox-SDK/Livox-SDK2.git
cd ~/Livox-SDK2
mkdir -p build
cd build
cmake ..
make -j$(nproc)
sudo make install
sudo ldconfig
```

Después de la instalación, la biblioteca compartida y los archivos de cabecera del SDK suelen estar en `/usr/local/lib` y `/usr/local/include`. Compruébalos con:

```bash
ls -l /usr/local/lib/liblivox_lidar_sdk_shared.so
ls -l /usr/local/include/livox_lidar_api.h
```

### Instalación y compilación de Livox ROS Driver2

```bash
mkdir -p ~/ws_livox/src
cd ~/ws_livox/src
git clone https://github.com/Livox-SDK/livox_ros_driver2.git

cd ~/ws_livox/src/livox_ros_driver2
source /opt/ros/humble/setup.bash
./build.sh humble
```

La compilación de referencia produjo:

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing/images/build_livox_sdk.jpg" alt="Livox driver build output" /></div>

Carga e inspecciona el espacio de trabajo:

```bash
source /opt/ros/humble/setup.bash
source ~/ws_livox/install/setup.bash
ros2 pkg prefix livox_ros_driver2
ros2 pkg executables livox_ros_driver2
```

### Configuración de las direcciones IP del equipo anfitrión y del LiDAR

Edita la configuración del controlador:

```bash
nano ~/ws_livox/src/livox_ros_driver2/config/MID360_config.json
```

Los ajustes clave de la prueba de referencia son:

```json
{
  "MID360": {
    "host_net_info": {
      "cmd_data_ip": "192.168.1.5",
      "push_msg_ip": "192.168.1.5",
      "point_data_ip": "192.168.1.5",
      "imu_data_ip": "192.168.1.5"
    }
  },
  "lidar_configs": [
    {
      "ip": "192.168.1.3",
      "pcl_data_type": 1,
      "pattern_mode": 0
    }
  ]
}
```

Cada valor de `host_*_ip` debe usar la IP de la conexión por cable del equipo anfitrión en la misma subred que el MID-360, no la IP de Wi-Fi. El dispositivo de referencia utilizó puertos de control, envío, nube de puntos, IMU y registro en el intervalo `56100–56501`. No los cambies sin comprender el protocolo.

Después de modificar la configuración en el directorio de origen, vuelve a compilar:

```bash
cd ~/ws_livox/src/livox_ros_driver2
./build.sh humble
source ~/ws_livox/install/setup.bash
```

### Inicio de la salida de nube de puntos personalizada e IMU

```bash
source /opt/ros/humble/setup.bash
source ~/ws_livox/install/setup.bash
ros2 launch livox_ros_driver2 msg_MID360_launch.py
```

Cuando el controlador se conecta correctamente, el registro de referencia contiene:

```text
Livox Ros Driver2 Version: 1.2.7
Init lds lidar success!
successfully set lidar attitude, ip: 192.168.1.3
successfully change work mode
successfully enable Livox Lidar imu, ip: 192.168.1.3
livox/imu publish use imu format
livox/lidar publish use livox custom format
```

Inspecciona el nodo y los temas:

```bash
ros2 node list
ros2 topic list -t
ros2 topic info /livox/lidar --verbose
ros2 topic info /livox/imu --verbose
```

Salida de referencia:

```text
/livox_lidar_publisher
/livox/lidar [livox_ros_driver2/msg/CustomMsg]
/livox/imu [sensor_msgs/msg/Imu]
```

`CustomMsg` almacena la base de tiempo del fotograma, el número de puntos, el identificador del dispositivo y la matriz de puntos. Cada punto contiene `x/y/z`, reflectividad, etiqueta, número de línea de escaneo y tiempo relativo `offset_time`. El tiempo relativo de cada punto es esencial para corregir la distorsión por movimiento.

### Inicio de PointCloud2 y RViz2

Para mostrar directamente datos `PointCloud2` estándar y abrir RViz2, ejecuta:

```bash
source /opt/ros/humble/setup.bash
source ~/ws_livox/install/setup.bash
ros2 launch livox_ros_driver2 rviz_MID360_launch.py
```

Establece `Fixed Frame` de RViz2 en `livox_frame` y añade el tema `PointCloud2` publicado por el controlador. `msg_MID360_launch.py` está destinado a algoritmos que requieren los campos por punto de Livox, mientras que `rviz_MID360_launch.py` es más adecuado para la visualización estándar de nubes de puntos y el flujo general de preprocesamiento de esta lección.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing/images/pointcloud2_view.jpg" alt="PointCloud2 view" /></div>

### Rendimiento medido de los datos

```bash
ros2 topic echo /livox/lidar --once --field header.frame_id
ros2 topic echo /livox/lidar --once --field point_num
ros2 topic echo /livox/lidar --once --field lidar_id
ros2 topic hz /livox/lidar
ros2 topic hz /livox/imu
ros2 topic bw /livox/lidar
```

Resultados de la prueba de referencia:

| Elemento de datos | Resultado medido |
| --- | ---: |
| Marco de la nube de puntos | `livox_frame` |
| Puntos por fotograma | 19,968 |
| Frecuencia media de la nube de puntos | 10.00 Hz |
| Intervalo del período de la nube de puntos | 0.092–0.108 s |
| Frecuencia media de la IMU | 199.99 Hz |
| Intervalo del período de la IMU | 0.004–0.006 s |
| Ancho de banda de la nube de puntos | Aproximadamente 3.8 MB/s |
| Tamaño del mensaje de la nube de puntos | Aproximadamente 0.40 MB |

Este ancho de banda indica que las nubes de puntos sin procesar requieren una conexión por cable estable. Continúa inspeccionando las estadísticas de la NIC:

```bash
ip -s link show enP8p1s0
```

Presta especial atención a `errors`, `dropped`, `overrun` y `carrier` de RX/TX. En la prueba de referencia no se observaron errores de la NIC, paquetes descartados, desconexiones del dispositivo ni tiempos de espera agotados del controlador.

El informe de la prueba registró una aceleración lineal en el eje Z de la IMU de aproximadamente `0.98` mientras el dispositivo estaba inmóvil. Dado que la unidad estándar de aceleración lineal de `sensor_msgs/msg/Imu` es `m/s²`, esta magnitud por sí sola no demuestra que el valor de la IMU sea correcto. Confirma las unidades del controlador, los ejes de coordenadas y si se incluye la gravedad; después, compara la magnitud de la aceleración con aproximadamente `9.81 m/s²`.

## 3.1.5 Lista de comprobación posterior a la integración

Para un LiDAR 2D:

```bash
ros2 topic info /scan --verbose
ros2 topic hz /scan
ros2 topic bw /scan
ros2 topic echo /scan --once --field header
```

Para un LiDAR 3D:

```bash
ros2 topic info /points_raw --verbose
ros2 topic hz /points_raw
ros2 topic bw /points_raw
ros2 topic echo /points_raw --once --field header
ros2 topic echo /points_raw --once --field fields
```

Confirma que:

- La frecuencia se aproxima al valor estable medido del dispositivo en el modo actual;
- `header.stamp` no es cero y aumenta con cada fotograma;
- `header.frame_id` identifica un marco explícito del sensor;
- El alcance, la cobertura angular y el período de `LaserScan` son razonables;
- `PointCloud2` contiene al menos `x/y/z` y todos los campos adicionales requeridos existen realmente;
- Los ajustes de QoS del publicador y del suscriptor son compatibles. Los sensores de alta frecuencia suelen usar el perfil de QoS de datos de sensores de mejor esfuerzo.

## 3.1.6 Flujo de preprocesamiento de datos

### LaserScan 2D

```text
/scan → Remove NaN/Inf → Filter by range_min/range_max
      → Apply range crop → Optional angle/robot-body mask → /scan_filtered
```

Conserva los campos originales `header.stamp`, `frame_id`, de ángulo y de tiempo durante el filtrado. Las distancias no válidas suelen representarse mediante infinito positivo en lugar de cero para que los algoritmos posteriores no las interpreten como obstáculos en contacto con el LiDAR.

Ejemplo de la lógica principal:

```python
import math

max_keep_range = min(8.0, msg.range_max)
filtered_ranges = [
    value
    if math.isfinite(value) and msg.range_min <= value <= max_keep_range
    else math.inf
    for value in msg.ranges
]
```

`8.0 m` es solo un punto de partida para un experimento en interiores. Ajústalo al entorno y al alcance del mapa de costes de navegación. Mide la máscara del cuerpo del robot a partir de la instalación real; no copies los ángulos de otro robot.

### PointCloud2 3D

```text
Raw cloud → Remove NaN/Inf → Crop range and robot-body region
          → Voxel downsampling → Outlier removal → Frame transform → Publish
```

El recorte por alcance conserva solo la región que necesita el algoritmo y excluye la caja delimitadora del propio robot. El submuestreo por vóxeles divide el espacio en una cuadrícula con celdas de arista $l$ y conserva un punto representativo por vóxel:

- Comienza con `0.03–0.05 m` para escenas detalladas en interiores;
- Comienza con `0.10–0.20 m` para escenas exteriores o de largo alcance;
- El tamaño del vóxel no debe superar el tamaño del obstáculo más pequeño que deba conservarse.

La eliminación estadística de valores atípicos descarta puntos anómalos según su distancia media a los puntos vecinos. La eliminación de valores atípicos por radio requiere un número mínimo de vecinos dentro de un radio determinado. Ambas operaciones son costosas desde el punto de vista computacional; no filtres en exceso solo para que la visualización parezca más limpia.

Ejemplo del flujo principal de PCL:

```cpp
pcl::CropBox<pcl::PointXYZI> crop;
crop.setInputCloud(input);
crop.setMin(Eigen::Vector4f(-10.0f, -10.0f, -0.3f, 1.0f));
crop.setMax(Eigen::Vector4f( 10.0f,  10.0f,  2.0f, 1.0f));
crop.filter(*cropped);

pcl::VoxelGrid<pcl::PointXYZI> voxel;
voxel.setInputCloud(cropped);
voxel.setLeafSize(0.05f, 0.05f, 0.05f);
voxel.filter(*downsampled);

pcl::StatisticalOutlierRemoval<pcl::PointXYZI> sor;
sor.setInputCloud(downsampled);
sor.setMeanK(20);
sor.setStddevMulThresh(1.0);
sor.filter(*output);
```

Conserva la marca de tiempo de entrada y `frame_id` durante toda la transformación; de lo contrario, fallarán la sincronización y la consulta de TF posteriores.

### Conversión de LaserScan a una nube de puntos

`laser_geometry` convierte un `LaserScan` 2D a `PointCloud2`, lo que permite una visualización unificada o su uso con algoritmos de nubes de puntos:

```bash
sudo apt install -y ros-humble-laser-geometry
```

La conversión requiere una TF correcta. Cuando el robot se mueve, un escaneo completo no se captura en un solo instante. Usa `time_increment`, datos de la IMU u odometría para compensar la distorsión por movimiento, como se describe en la sección 3.3.

## 3.1.7 Grabación y reproducción

Ejemplo de A1 2D:

```bash
mkdir -p ~/bags/m3_rplidar_a1
ros2 bag record -o ~/bags/m3_rplidar_a1/raw \
  /scan /scan_filtered /tf /tf_static
```

Ejemplo de LiDAR 3D:

```bash
mkdir -p ~/bags/m3_lidar
ros2 bag record -o ~/bags/m3_lidar/raw \
  /points_raw /points_filtered /tf /tf_static
```

Ejemplo de nube de puntos personalizada e IMU del MID-360:

```bash
mkdir -p ~/bags/m3_mid360
ros2 bag record -o ~/bags/m3_mid360/raw \
  /livox/lidar /livox/imu /tf /tf_static
```

Reproduce una grabación con:

```bash
ros2 bag play <bag_directory>/raw/raw_0.db3 --clock
```

Establece `use_sim_time` en `true` para los nodos de procesamiento y RViz2. Mezclar la hora del sistema con la hora de la grabación suele provocar errores de extrapolación de TF hacia el pasado o el futuro.

## Solución de problemas

| Síntoma | Posible causa | Método de diagnóstico |
| --- | --- | --- |
| No aparece ningún puerto serie para un LiDAR USB | Problema con el cable de datos, el puerto, el concentrador, la alimentación o udev | Inspecciona `lsusb` y `dmesg`; sustituye el cable o usa otro puerto |
| Se agota el tiempo de espera de la operación del puerto serie | Varios nodos compiten por el puerto o el controlador del LiDAR no responde | Inspecciona `pgrep`, `fuser` y el cable de comunicación del LiDAR |
| El LiDAR Ethernet responde a ping pero no envía datos | IP o puerto de destino, cortafuegos o interfaz de multidifusión incorrectos | Comprueba los parámetros de lanzamiento, el enrutamiento y los registros del controlador |
| RViz2 no muestra datos | Incompatibilidad de QoS, tema o Fixed Frame | Inspecciona `topic info --verbose` y TF |
| La nube de puntos se curva durante el movimiento | Se produce movimiento durante el escaneo sin corrección de distorsión | Sincroniza el tiempo según la sección 3.3 y compensa con IMU/odometría |
| El uso de CPU es demasiado alto | Demasiados puntos o un orden de filtrado ineficiente | Recorta y submuestrea antes del filtrado por vecindad |
| Aparecen puntos anómalos a corta distancia | Las mediciones están por debajo del alcance mínimo fiable del sensor | Filtra según `range_min` |

## Resumen

Esta lección estableció un flujo de trabajo general de integración, inspección, preprocesamiento y reproducción para LiDAR 2D y 3D. Las demostraciones de RPLIDAR A1 y Livox MID-360 mostraron el comportamiento real de un LiDAR 2D USB y un LiDAR 3D Ethernet. La siguiente lección integra datos de IMU, GNSS/GPS y CAN-FD para proporcionar información de orientación, posición global y velocidad de las ruedas para la fusión de sensores.

## Referencias

- [ROS 2 Humble: sensor_msgs](https://docs.ros.org/en/humble/p/sensor_msgs/)
- [ROS 2 Humble: LaserScan](https://docs.ros.org/en/humble/p/sensor_msgs/msg/LaserScan.html)
- [ROS 2 Humble: laser_geometry](https://docs.ros.org/en/humble/p/laser_geometry/)
- [Rama ROS 2 de SLAMTEC rplidar_ros](https://github.com/Slamtec/rplidar_ros/tree/ros2)
- [Manual de usuario de RPLIDAR A1](https://bucket-download.slamtec.com/af084741a46129dfcf2b516110be558561d55767/LM108_SLAMTEC_rplidarkit_usermanual_A1M8_v2.2_en.pdf)
- [Livox-SDK2](https://github.com/Livox-SDK/Livox-SDK2)
- [Livox ROS Driver2](https://github.com/Livox-SDK/livox_ros_driver2)
- [Point Cloud Library: filtros](https://pointclouds.org/documentation/group__filters.html)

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
