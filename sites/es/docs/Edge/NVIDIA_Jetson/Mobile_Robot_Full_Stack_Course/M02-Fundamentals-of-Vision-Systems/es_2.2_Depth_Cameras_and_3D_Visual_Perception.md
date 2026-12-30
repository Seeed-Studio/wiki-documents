---
title: "Fundamentos de cámaras de profundidad y percepción visual 3D en Jetson"
description: "Curso integral de robótica móvil: 2.2 Cámaras de profundidad y percepción visual 3D"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_depth_cameras_d_visual_perception
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 2.2 Cámaras de profundidad y percepción visual 3D

### Objetivos del curso

Al completar esta sección, podrás utilizar una cámara de profundidad como entrada para la percepción 3D: primero determinarás qué tecnología de profundidad se adapta a cada escenario, después iniciarás el controlador oficial de ROS 2 para obtener datos RGB-D alineados y nubes de puntos coloreadas, comprenderás cómo un píxel de profundidad se convierte en un punto 3D mediante una transformación de coordenadas y verificarás los resultados con RViz2. Tras completar las partes obligatorias, también podrás afrontar el reto de escribir un nodo de nube de puntos sincronizado, visualizarlo con Open3D y aplicar filtrado de profundidad.

| Etapa | Qué haces | Resultado verificable |
| --- | --- | --- |
| Conexión | Iniciar la Gemini 2 con el controlador oficial de ROS 2 | Aparecen los tópicos RGB, de profundidad y CameraInfo |
| Alineación | Activar el registro de profundidad con color | Los bordes de profundidad coinciden con la imagen en color |
| Nube de puntos | Activar la nube de puntos coloreada oficial e inspeccionarla en RViz2 | El marco de coordenadas, los colores y la forma de la nube de puntos son correctos |
| Avanzado | Comprender la retroproyección, la sincronización y el filtrado | Puedes explicar y modificar tu propio nodo de nube de puntos |

### Lista de hardware

| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/X4rubDsSdogV0hxOxH0cUOpCnif.png" alt="Orbbec Gemini 2" /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/WDPJbqqEAo80bExmNa1cx4gXnyb.png" alt="reComputer Robotics J5012" /> |
| --- | --- |
| [Orbbec Gemini 2](https://www.seeedstudio.com/Orbbec-Gemini-2-3D-Camera-p-6464.html) | [reComputer Robotics J5012](https://www.seeedstudio.com/reComputer-Robotics-J5012-with-GMSL-extension-board-p-6682.html) |

- Cámara de profundidad: Orbbec Gemini 2 (interfaz USB3, tecnología de profundidad estéreo infrarroja activa, IMU de 6 ejes integrada, compatible con sincronización RGB-D y alineación de profundidad por hardware).
- Plataforma de cómputo: reComputer Robotics J5012 (NVIDIA Jetson AGX Orin; o una plataforma de cómputo x86/ARM equivalente que cumpla el requisito de ROS 2 Humble o posterior).
- Cable: cable de datos USB3.0 (para conectar la Gemini 2 a la plataforma de cómputo).

Documentación oficial: [documentación de OrbbecSDK_ROS2 Wrapper v2](https://orbbec.github.io/OrbbecSDK_ROS2/). Los parámetros y tópicos del controlador cambian entre versiones; durante la práctica, consulta la salida de `ros2 topic list -t` en el equipo y la documentación oficial vigente.

### Requisitos previos

- Conceptos básicos de ROS 2: familiaridad con nodos, tópicos, tipos de mensajes y el método de inicio `ros2 launch`.
- Conceptos básicos de álgebra lineal: coordenadas homogéneas y composición de matrices de rotación con vectores de traslación.

---

### Fundamentos teóricos

#### 1. Comparación de tecnologías de detección de profundidad

Las cámaras de profundidad de consumo e industriales más comunes en la actualidad siguen principalmente tres enfoques tecnológicos, cada uno con sus propias ventajas y desventajas en precisión, alcance de medición, resistencia a las interferencias luminosas, coste y consumo energético.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/JxILbxDM8oIEgBxeFgqcrAMYnDd.jpg" alt="Comparison of three depth technologies" /></div>

| Enfoque tecnológico | Principio fundamental | Ventajas | Limitaciones |
| --- | --- | --- | --- |
| Luz estructurada | Proyecta un patrón conocido y codificado de puntos o franjas infrarrojas, calcula la disparidad a partir de la deformación del patrón sobre las superficies de los objetos y después triangula la profundidad. | Alta precisión a corta distancia; adecuado para superficies con poca textura; menor consumo energético. | Se ve afectado fácilmente por la luz intensa; interferencia entre patrones cuando funcionan varios dispositivos a la vez; alcance de medición normalmente ≤ 3 m. |
| Visión estéreo | Utiliza cámaras infrarrojas o de luz visible izquierda y derecha para imitar la disparidad binocular humana; un algoritmo de correspondencia estéreo (SGBM, BM, etc.) calcula el mapa de disparidad y la profundidad se obtiene a partir de la línea base y la distancia focal. | La textura infrarroja activa mejora los resultados en regiones con poca textura; amplio alcance de medición; suele funcionar bien en interiores y exteriores parcialmente cubiertos. | Es difícil encontrar correspondencias en regiones sin textura; alta complejidad computacional; la precisión disminuye con la distancia. |
| ToF (tiempo de vuelo) | Emite luz infrarroja modulada hacia la escena y calcula directamente la distancia de cada píxel a partir del desfase o del tiempo de vuelo de ida y vuelta del pulso de luz. | No requiere correspondencia estéreo; es insensible a la textura; alcanza altas frecuencias de fotogramas en un módulo compacto. | Susceptible a interferencias por trayectos múltiples (MPI); precisión moderada a corta distancia; la relación señal-ruido (SNR) disminuye bajo la luz solar directa. |

> El hardware utilizado en esta sección, la Orbbec Gemini 2, emplea un sistema estéreo infrarrojo activo: dos cámaras infrarrojas obtienen la profundidad mediante triangulación de disparidad y la textura infrarroja activa ayuda a encontrar correspondencias en superficies con poca textura. Integra una IMU de 6 ejes y admite sincronización RGB-D y alineación D2C por hardware; sin embargo, la luz solar intensa, las superficies reflectantes, las oclusiones y las grandes distancias siguen degradando la calidad de la profundidad.

#### 2. Alineación extrínseca de imágenes de profundidad y color (registro)

Una cámara de profundidad suele contener dos unidades de imagen independientes —un sensor de profundidad (IR/ToF) y un sensor de color (RGB)— cuyos centros ópticos no coinciden y que mantienen una relación extrínseca fija (rotación `R` y traslación `t`). La simple superposición de las imágenes de profundidad y color produce una desalineación de píxeles, por lo que es necesario alinear la profundidad.

Objetivo de la alineación: asignar cada píxel de la imagen de profundidad al marco de coordenadas de la cámara de color para que los valores de profundidad se correspondan uno a uno con los píxeles RGB, produciendo datos RGB-D alineados.

Proceso principal de transformación:

1. Para cada píxel `(u_d, v_d)` de la imagen de profundidad, combina el valor de profundidad `Z` con los parámetros intrínsecos `K_d` de la cámara de profundidad para retroproyectar un punto 3D `P_d = (X_d, Y_d, Z_d)` en el marco de la cámara de profundidad.
2. Transforma el punto al marco de la cámara de color mediante los parámetros extrínsecos de profundidad→color `(R_{d2c}, t_{d2c})`: `P_c = R_{d2c} · P_d + t_{d2c}`.
3. Proyecta `P_c` sobre el plano de la imagen en color mediante los parámetros intrínsecos `K_c` de la cámara de color para obtener las coordenadas del píxel correspondiente `(u_c, v_c)`.
4. Escribe el valor de profundidad `Z_c = P_c.z` en la posición `(u_c, v_c)` de la imagen de profundidad alineada; los píxeles sin rellenar se marcan como no válidos (0 o NaN).

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/Uu6vbimB2oTW8AxixW1cKnnbnWd.jpg" alt="Depth alignment D2C" /></div>

> La precisión de la calibración extrínseca afecta directamente a la calidad de la alineación. La calibración de fábrica suele ser suficiente; si sustituyes las lentes o la estructura mecánica se deforma, vuelve a calibrar con Kalibr o MATLAB Stereo Camera Calibrator.

#### 3. Generación de nubes de puntos: RGB-D → PointCloud2

Una nube de puntos es un conjunto de puntos discretos en el espacio 3D; cada punto contiene al menos coordenadas 3D `(x, y, z)` y puede incluir atributos adicionales como color, normales e intensidad. La conversión de datos RGB-D en una nube de puntos consiste esencialmente en la retroproyección de cada píxel de la imagen de profundidad.

Fórmula de retroproyección (modelo de cámara estenopeica): para un píxel `(u, v)` de la imagen de profundidad alineada con valor de profundidad `Z` y parámetros intrínsecos de la cámara `K = [[f_x, 0, c_x], [0, f_y, c_y], [0, 0, 1]]`, las coordenadas 3D son:

`X = (u - c_x) · Z / f_x`
`Y = (v - c_y) · Z / f_y`
`Z = Z` (el valor de profundidad, normalmente en metros)

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/Npa9berNHonc9txRidOcFjaTnJe.jpg" alt="Back-projection produces a point cloud" /></div>

Aspectos clave de la estructura del mensaje `PointCloud2` de ROS 2:

- `header.frame_id`: el marco de referencia de la nube de puntos, normalmente el marco óptico de la cámara (por ejemplo, `camera_color_optical_frame`).
- `height` / `width`: la disposición de la nube de puntos. Una nube de puntos organizada conserva la estructura 2D de la imagen y `height` es el número de filas de la imagen; una nube de puntos no organizada tiene `height=1`.
- `fields`: descripciones de los campos; una combinación habitual es `x, y, z` (FLOAT32) + `rgb` (FLOAT32, bytes RGB empaquetados) o `r, g, b` (UINT8).
- `point_step` / `row_step`: el tamaño en bytes de un punto y de una fila, respectivamente; `data` es el arreglo de bytes sin procesar.

Bibliotecas de uso habitual:

- PCL (biblioteca de nubes de puntos): la biblioteca de C++ más común para procesar nubes de puntos; permite convertir entre `pcl::PointCloud<pcl::PointXYZRGB>` y mensajes de ROS 2 (`pcl_conversions`).
- Open3D: compatible con Python y C++, con una API fácil de usar, adecuada para la creación rápida de prototipos y la visualización.
- depth_image_proc (un paquete de ROS 2): convierte imágenes de profundidad en nubes de puntos mediante una configuración de lanzamiento, sin necesidad de escribir código.

---

### Ejercicios

> La plataforma de cómputo utilizada en esta práctica es la reComputer Robotics J5012 (NVIDIA Jetson AGX Orin), la cámara es la Orbbec Gemini 2 y el sistema de software es JetPack 6.2.1. Comprueba primero si tu entorno coincide: si las versiones son diferentes, es posible que debas ajustar los comandos de instalación e inicio que aparecen a continuación.

#### Tarea 1: Conectar la cámara de profundidad y publicar un tópico PointCloud2 de ROS 2

Objetivo: conectar el hardware de la cámara de profundidad, iniciar el controlador oficial de ROS 2, obtener datos RGB-D alineados y publicarlos como un tópico `sensor_msgs/PointCloud2`.

Paso A: Conexión del hardware e instalación del controlador

Orbbec Gemini 2 (USB3)

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/XQj0bCCHXotbQgxEjJgcHjcsnoc.png" alt="Gemini 2 USB3 connection" /></div>

1. Usa un cable USB3.0 para conectar la Gemini 2 a un puerto USB3.0 del J5012 (ten en cuenta la diferencia entre USB2.0 y USB3.0: el ancho de banda de USB2.0 es insuficiente para transmitir simultáneamente los flujos de profundidad y color).
2. Compila e instala el controlador Orbbec ROS 2 desde el código fuente (clona el repositorio, instala las dependencias y las reglas udev, compila y verifica el reconocimiento del dispositivo):

```bash
mkdir -p ~/ros2_ws/src && cd ~/ros2_ws/src && git clone https://github.com/orbbec/OrbbecSDK_ROS2.git && sudo apt install libgflags-dev nlohmann-json3-dev ros-$ROS_DISTRO-image-transport ros-${ROS_DISTRO}-image-transport-plugins ros-${ROS_DISTRO}-compressed-image-transport ros-$ROS_DISTRO-image-publisher ros-${ROS_DISTRO}-camera-info-manager ros-$ROS_DISTRO-diagnostic-updater ros-$ROS_DISTRO-diagnostic-msgs ros-$ROS_DISTRO-statistics-msgs ros-${ROS_DISTRO}-backward-ros libdw-dev && cd ~/ros2_ws/src/OrbbecSDK_ROS2/orbbec_camera/scripts && sudo bash install_udev_rules.sh && sudo udevadm control --reload-rules && sudo udevadm trigger && cd ~/ros2_ws/ && colcon build --packages-select orbbec_camera --cmake-args -DCMAKE_BUILD_TYPE=Release -DOpenCV_DIR=/usr/lib/cmake/opencv4 && source ./install/setup.bash && ls /dev/video*
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/B0O9bezNToWUmZxDsbIctK52ncR.png" alt="Orbbec ROS2 build output" /></div>
<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/RuWrbanQdo4uh6xDqpRc9pGynpd.png" alt="Video device list" /></div>

Paso B: Iniciar el nodo del controlador de la cámara

Inicia el nodo de la cámara Gemini 2 y habilita la alineación de profundidad y la publicación de nubes de puntos coloreadas:

```bash
ros2 launch orbbec_camera gemini2.launch.py \
  depth_registration:=true \
  enable_point_cloud:=true \
  enable_colored_point_cloud:=true
```

Después del inicio, verifica los temas con los siguientes comandos:

```bash
ros2 topic list | grep camera
# 检查彩色图、深度图与点云话题
ros2 topic hz /camera/depth_registered/points
ros2 topic info /camera/depth_registered/points
ros2 topic echo /camera/color/camera_info --once
```

> `depth_registration:=true` alinea la imagen de profundidad con el sistema de coordenadas de la cámara de color, de modo que cada punto de la nube de puntos coloreada publicada en `/camera/depth_registered/points` corresponde directamente a un píxel RGB. Si la alineación está deshabilitada, la nube de puntos se expresa en el sistema de coordenadas de la cámara de profundidad y el color requiere una correspondencia adicional.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/Xhvgb0LbHoy1wOxdOVPcO1FenWe.png" alt="Camera topic list" /></div>

Paso C (avanzado): Escribir tu propio nodo de nube de puntos

Qué obtendrás: `pointcloud_utils` se suscribe a la imagen RGB, la imagen de profundidad alineada mediante D2C y el `CameraInfo` de la cámara de color, y publica una nube de puntos coloreada en `/camera/points` en tiempo real.

¿Por qué escribirlo manualmente en lugar de usar `depth_image_proc`? `depth_image_proc` puede convertir una imagen de profundidad en una nube de puntos sin escribir código, pero en esta sección se escribe el nodo manualmente de forma deliberada para que comprendas dos pasos clave —la retroproyección y la sincronización temporal—, que son precisamente los puntos que modificarás más adelante al ajustar parámetros, añadir filtros o realizar una fusión de múltiples fotogramas.

> Antes de comenzar, completa los pasos A y B y confirma que el tema oficial `/camera/depth_registered/points` publica con normalidad. El nodo escrito manualmente no sustituye al controlador de la cámara; convierte los datos RGB-D ya alineados en un PointCloud2 que puedes modificar.
>
> Nota: el repositorio original actualmente solo proporciona dos nodos, `rgbd_to_pointcloud` y `open3d_viewer`. No hay ningún archivo de lanzamiento ni un script `start_orbbec_rviz.sh` de ejecución con un solo clic. El nodo de la cámara, el nodo escrito manualmente y RViz2 deben iniciarse manualmente en tres terminales independientes.

Paso C1: Clonar el código y compilar

```bash
mkdir -p ~/ros2_ws/src

# 方式 A：拷贝本课程仓库随附的代码（已整理为 pointcloud_utils 单包，与上游 GitHub 同源）
cp -r docs/M02-Fundamentals-of-Vision-Systems/code/2.2_depth_camera/pointcloud_utils ~/ros2_ws/src/

# 方式 B：从上游 GitHub 克隆（规范源；仓库内还含其他包，只取 pointcloud_utils 子目录）
# git clone https://github.com/zibochen6/Mobile_Robot_Code.git
# cp -r Mobile_Robot_Code/pointcloud_utils ~/ros2_ws/src/

sudo apt update
sudo apt install -y ros-$ROS_DISTRO-cv-bridge ros-$ROS_DISTRO-vision-opencv ros-$ROS_DISTRO-sensor-msgs-py ros-$ROS_DISTRO-message-filters python3-numpy

cd ~/ros2_ws
source /opt/ros/$ROS_DISTRO/setup.bash
colcon build --packages-select pointcloud_utils
source install/setup.bash
```

Si `~/ros2_ws/src/pointcloud_utils` ya existe, elimina primero el directorio antiguo o sobrescríbelo con la versión incluida en este curso y, a continuación, ejecuta `colcon build --packages-select pointcloud_utils`.

Paso C2: Ejecutar el nodo escrito manualmente y verificarlo

```bash
cd ~/ros2_ws
source /opt/ros/$ROS_DISTRO/setup.bash
source install/setup.bash

ros2 run pointcloud_utils rgbd_to_pointcloud
```

Parámetros de `rgbd_to_pointcloud` y sus valores predeterminados:

```bash
# registered_depth_topic := /camera/depth/image_raw   # D2C 对齐后的深度
# color_topic            := /camera/color/image_raw
# color_camera_info_topic:= /camera/color/camera_info
# output_topic           := /camera/points
# pixel_stride           := 2      # 采样步长，1 表示全分辨率
# sync_slop_sec          := 0.03   # 深度/彩色近似同步窗口（秒）
# depth_unit_m           := 0.001  # 16UC1 深度图每单位 = 1 mm

# 想要更密的点云，把 pixel_stride 降到 1：
ros2 run pointcloud_utils rgbd_to_pointcloud --ros-args -p pixel_stride:=1
```

Configuración manual de RViz2 (el repositorio no proporciona un lanzamiento con un solo clic ni una configuración `.rviz` integrada):

```bash
ros2 run rviz2 rviz2
# Fixed Frame 设为 camera_color_optical_frame；
# Add → By topic → /camera/points → PointCloud2，Color Transformer 选 RGB8。
```

Resultado esperado para la aceptación:

```bash
ros2 topic hz /camera/points --window 30
ros2 topic echo /camera/points --once --field header.frame_id
ros2 topic echo /camera/points --once --field fields
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/VITxb9RmPotDxUxQKbqcbsx4npg.png" alt="RViz colored point cloud" /></div>

Criterios de éxito: `/camera/points` publica continuamente a una frecuencia estable; `header.frame_id` es `camera_color_optical_frame`; `fields` contiene `x`, `y`, `z` y `rgb`; y en RViz2 se ve una nube de puntos coloreada que cubre el rango de profundidad de la escena.

#### Implementación propia: dos elementos esenciales

1. Las imágenes RGB y de profundidad deben llegar en pares. El nodo no considera «una imagen recibida» como una iteración. Para el flujo D2C de la Gemini 2, la implementación del repositorio usa `message_filters.ApproximateTimeSynchronizer` (slop=0.03 s) para emparejar aproximadamente los fotogramas según su marca de tiempo; la función de devolución de llamada que se muestra a continuación es una versión simplificada de la misma idea.

```python
self.depth_sub = self.create_subscription(
    Image, depth_topic, self.depth_callback, qos_profile_sensor_data)
self.color_sub = self.create_subscription(
    Image, color_topic, self.color_callback, qos_profile_sensor_data)

# Orbbec Gemini 2 的 RGB/Depth stamp 可能有固定偏移；
# 对已 D2C 对齐的流，仓库默认用近似时间同步把最新帧配对。

def depth_callback(self, msg):
    self.latest_depth = msg
    self.maybe_publish()

def color_callback(self, msg):
    self.latest_color = msg
    self.maybe_publish()
```

2. Retroproyecta los píxeles en puntos 3D usando los parámetros intrínsecos. Para cada profundidad válida `Z`, las coordenadas de píxel `(u, v)` se convierten mediante los parámetros intrínsecos de la cámara de color en `X=(u-cx)×Z/fx`, `Y=(v-cy)×Z/fy`. El nodo comprueba primero si coinciden las resoluciones de RGB, profundidad y CameraInfo; si no coinciden, deja de publicar para evitar generar nubes de puntos mal ubicadas.

```python
sampled_z = z[::stride, ::stride]
valid = np.isfinite(sampled_z) & (sampled_z > 0)
v, u = np.mgrid[0:z.shape[0]:stride, 0:z.shape[1]:stride]

points['x'] = (u[valid] - cx) * sampled_z[valid] / fx
points['y'] = (v[valid] - cy) * sampled_z[valid] / fy
points['z'] = sampled_z[valid]
points['rgb'] = (r << 16) | (g << 8) | b
```

El nodo usa `pixel_stride=2` de forma predeterminada y publica en `/camera/points`. Para obtener una nube de puntos más densa, usa `-p pixel_stride:=1`; si la CPU está sobrecargada, aumenta el valor a `4`. Si la nube de puntos es solo una pequeña mancha pegada a la cámara, comprueba primero el rango válido real de la imagen de profundidad en lugar de apresurarte a habilitar el relleno de huecos.

#### Tarea 2: Visualizar el flujo de nubes de puntos en Open3D

Este paso es avanzado y opcional. RViz2 es suficiente para la validación requerida en esta sección; solo necesitas Open3D si quieres continuar con el submuestreo, la segmentación o la fusión en Python. La posibilidad de instalar Open3D depende de la combinación de Python, Ubuntu y la arquitectura de la CPU; no poder instalarlo no afecta a la aceptación.

Aspectos esenciales de la implementación:

- Usa `open3d.geometry.PointCloud` para almacenar puntos y colores.
- Analiza un fotograma completo de la nube de puntos en la función de devolución de llamada de ROS 2 y actualiza la geometría en el hilo principal de visualización; no supongas que el campo rgb se encuentra en un desplazamiento de bytes fijo.
- Seguridad entre hilos: aísla la función de devolución de llamada de ROS 2 y el hilo principal de visualización mediante un bloqueo o `copy.deepcopy`.

```python
import threading
import numpy as np

import rclpy
from rclpy.node import Node
from rclpy.qos import qos_profile_sensor_data
from sensor_msgs.msg import PointCloud2
from sensor_msgs_py import point_cloud2


class PointCloudViewer(Node):
    def __init__(self):
        import open3d as o3d
        super().__init__('open3d_viewer')
        self.declare_parameter('pointcloud_topic', '/camera/depth_registered/points')
        topic = self.get_parameter('pointcloud_topic').value
        self.sub = self.create_subscription(PointCloud2, topic, self.pc_callback, qos_profile_sensor_data)
        self.lock = threading.Lock()
        self.latest_xyz = None
        self.latest_colors = None
        self.vis = o3d.visualization.Visualizer()
        self.vis.create_window(window_name='RGB-D PointCloud', width=960, height=720)
        self.geometry = o3d.geometry.PointCloud()
        self.vis.add_geometry(self.geometry)

    def pc_callback(self, msg):
        names = {field.name for field in msg.fields}
        if not {'x', 'y', 'z'} <= names:
            self.get_logger().error('点云缺少 x/y/z 字段', throttle_duration_sec=2.0)
            return
        data = point_cloud2.read_points(msg, skip_nans=True)
        if data.size == 0:
            return
        xyz = np.column_stack((data['x'], data['y'], data['z'])).astype(np.float64)
        valid = np.isfinite(xyz).all(axis=1) & (xyz[:, 2] > 0)
        xyz = xyz[valid]
        if xyz.size == 0:
            return

        colors = None
        if 'rgb' in names:
            raw = np.asarray(data['rgb'][valid])
            packed = raw.view(np.uint32) if np.issubdtype(raw.dtype, np.floating) else raw.astype(np.uint32)
            colors = np.column_stack(((packed >> 16) & 255, (packed >> 8) & 255, packed & 255)) / 255.0
        elif {'r', 'g', 'b'} <= names:
            colors = np.column_stack((data['r'][valid], data['g'][valid], data['b'][valid])) / 255.0

        with self.lock:
            self.latest_xyz = xyz
            self.latest_colors = colors

    def run(self):
        while rclpy.ok():
            rclpy.spin_once(self, timeout_sec=0.01)
            with self.lock:
                if self.latest_xyz is not None:
                    self.geometry.points = o3d.utility.Vector3dVector(self.latest_xyz)
                    if self.latest_colors is not None:
                        self.geometry.colors = o3d.utility.Vector3dVector(self.latest_colors)
                    self.vis.update_geometry(self.geometry)
            self.vis.poll_events()
            self.vis.update_renderer()
        self.vis.destroy_window()


def main(args=None):
    rclpy.init(args=args)
    viewer = PointCloudViewer()
    try:
        viewer.run()
    finally:
        viewer.destroy_node()
        rclpy.shutdown()


if __name__ == '__main__':
    main()
```

Ubicación del archivo y cómo ejecutarlo:

Este código corresponde al archivo `pointcloud_utils/pointcloud_utils/scripts/open3d_pointcloud_viewer.py` del repositorio; su punto de entrada ya está registrado en `setup.py`:

```python
entry_points={
    "console_scripts": [
        "rgbd_to_pointcloud = pointcloud_utils.scripts.rgbd_to_pointcloud:main",
        "open3d_viewer = pointcloud_utils.scripts.open3d_pointcloud_viewer:main",
    ],
},
```

Instala Open3D y ejecútalo (solo si existe un paquete wheel compatible con la plataforma actual):

```bash
# 隔离环境；--system-site-packages 让它复用 ROS 2 Python 包。
sudo apt install -y python3-venv
cd ~/ros2_ws
python3 -m venv --system-site-packages .venv-open3d
source .venv-open3d/bin/activate
python -m pip install --only-binary=:all: open3d
python -c "import open3d as o3d; print(o3d.__version__)"
```

Comprobado en Jetson: Open3D 0.19.0 de PyPI solo ofrece paquetes wheel para Linux x86_64, sin ningún paquete wheel para ARM64; además, al acceder a PyPI desde esta máquina se produjo un error TLS EOF. Por tanto, no lo consideres una opción principal obligatoria ni insistas en compilarlo desde el código fuente en Jetson. Si no se puede instalar, utiliza RViz2 o la imagen renderizada en tiempo real ya validada en esta sección para la aceptación.

Antes de ejecutarlo, confirma que el tema de la nube de puntos esté publicando:

```bash
ros2 topic list | grep points

# 官方彩色点云：/camera/depth_registered/points
# 手写节点输出：/camera/points
```

Ejecuta el `open3d_viewer` registrado (requiere un escritorio gráfico, una pantalla o redirección X11):

```bash
cd ~/ros2_ws
source /opt/ros/$ROS_DISTRO/setup.bash
source install/setup.bash
source .venv-open3d/bin/activate

# 默认订阅官方点云：
ros2 run pointcloud_utils open3d_viewer

# 切换到手写节点输出：
ros2 run pointcloud_utils open3d_viewer --ros-args -p pointcloud_topic:=/camera/points
```

También puedes ejecutar el script directamente (sin usar `ros2 run`):

```bash
source .venv-open3d/bin/activate
python ~/ros2_ws/src/pointcloud_utils/pointcloud_utils/scripts/open3d_pointcloud_viewer.py \
  --ros-args -p pointcloud_topic:=/camera/depth_registered/points
```

> La ventana de visualización de Open3D necesita una interfaz gráfica. En dispositivos sin pantalla como el J5012, utiliza primero `ssh -X user@<device-IP>` (redirección X11) o conecta una pantalla / VNC antes de iniciar el script; de lo contrario, verás errores relacionados con la visualización.

> Para verificar rápidamente la calidad de la nube de puntos, utiliza RViz2 directamente (consulta la Tarea 1). La ventaja de Open3D es que permite superponer los resultados del procesamiento de la nube de puntos (submuestreo, segmentación de planos y agrupamiento) en una sola ventana, lo que facilita la depuración de algoritmos.

#### Tarea 3: Filtrado de profundidad y relleno de huecos

> Define el propósito antes de elegir un filtro: para evitar obstáculos y visualizar, se puede priorizar una salida continua y suave; para medición, agarre y mapeo, se deben conservar siempre la profundidad sin procesar y la máscara de píxeles válidos. Cualquier relleno de huecos es una estimación: nunca lo consideres una medición real.

Objetivo: comprender de dónde provienen el ruido y los huecos en una imagen de profundidad sin procesar, aprender los principios y la implementación del filtrado bilateral y temporal, y obtener una imagen de profundidad más suave y completa.

Contexto: una imagen de profundidad sin procesar suele presentar los siguientes problemas:

- Ruido: fluctuaciones aleatorias en los valores de profundidad, especialmente perceptibles en regiones con poca textura o a gran distancia.
- Huecos / datos faltantes: píxeles con profundidad 0 o NaN, causados por la absorción de IR (objetos negros), la reflexión especular, la superación del alcance de medición o fallos en la correspondencia estéreo (regiones ocluidas).
- Píxeles flotantes: valores atípicos aislados producidos por saltos en los valores de profundidad en los bordes de los objetos.

Método 1: Filtro bilateral — Reducción de ruido en el dominio espacial con preservación de bordes

El filtro bilateral considera dos factores a la vez: la proximidad espacial de un píxel (núcleo gaussiano espacial) y la similitud de su valor de profundidad (núcleo gaussiano de rango). Como resultado, se suaviza el ruido en las regiones planas mientras se conservan los bordes de los objetos. Tanto Open3D como OpenCV ofrecen implementaciones listas para usar.

```python
import cv2
import numpy as np

def bilateral_filter_depth(depth_uint16, d=9, sigma_color=50, sigma_space=50):
    """
    对 uint16 深度图执行双边滤波。
    输入先转换为 float32；sigma 参数必须与深度单位和量级匹配。
    """
    # 转换为 float32 以获得更稳定的滤波效果
    depth_f = depth_uint16.astype(np.float32)
    # 仅对有效深度区域滤波，无效区域保持 0
    mask = depth_uint16 > 0
    filtered = cv2.bilateralFilter(depth_f, d, sigma_color, sigma_space)
    result = np.where(mask, filtered, 0).astype(np.uint16)
    return result

# 使用示例
# depth_raw = cv2.imread('depth_raw.png', cv2.IMREAD_UNCHANGED)
# depth_filtered = bilateral_filter_depth(depth_raw, d=9, sigma_color=80, sigma_space=80)
```

Este ejemplo tiene una limitación: primero restablece los píxeles no válidos a 0, pero el propio filtro bilateral no sabe que «0 significa no válido». Por tanto, solo es adecuado para el suavizado local de la visualización cuando no hay huecos significativos; cuando los huecos son numerosos, es preferible usar el filtrado espacial de la cámara o un algoritmo que tenga en cuenta explícitamente la máscara, y conservar también la profundidad sin procesar.

Método 2: Filtro temporal — Suavizado temporal para reducir las fluctuaciones

El filtrado temporal se basa en la coherencia de la profundidad entre fotogramas adyacentes y aplica una media móvil exponencial (EMA) o un filtro de mediana al mismo píxel a lo largo del tiempo para reducir las fluctuaciones entre fotogramas. Funciona mejor en escenas estáticas o con movimiento lento.

```python
import numpy as np

class TemporalFilter:
    def __init__(self, alpha=0.3, max_diff=50):
        """
        alpha: 平滑系数，越小越平滑但延迟越大（0~1）。
        max_diff: 单帧深度变化阈值（mm），超过则认为是运动物体，不参与平滑。
        """
        self.alpha = alpha
        self.max_diff = max_diff
        self.accumulated = None

    def apply(self, depth_uint16):
        if self.accumulated is None:
            self.accumulated = depth_uint16.astype(np.float32).copy()
            return depth_uint16.copy()

        current = depth_uint16.astype(np.float32)
        valid = depth_uint16 > 0
        # 计算与历史值的差异
        diff = np.abs(current - self.accumulated)
        # 仅对变化在阈值内的像素做 EMA（避免运动模糊）
        stable = valid & (diff < self.max_diff)
        self.accumulated[stable] = (
            self.alpha * current[stable] +
            (1 - self.alpha) * self.accumulated[stable]
        )
        # 新出现的有效像素直接赋值
        new_valid = valid & ~stable
        self.accumulated[new_valid] = current[new_valid]
        # 无效像素保持历史值（简单空洞填充）
        result = self.accumulated.copy()
        result[~valid] = self.accumulated[~valid]  # 保留历史填充
        return result.astype(np.uint16)

# 使用示例
# temporal_filter = TemporalFilter(alpha=0.3, max_diff=50)
# for frame in depth_stream:
#     smoothed = temporal_filter.apply(frame)
```

El filtrado temporal introduce latencia y rellenar los píxeles no válidos actuales con datos de profundidad anteriores puede dejar «imágenes fantasma». Para objetos en movimiento, agarre o evasión rápida de obstáculos, reduce la ventana de historial o utiliza únicamente la máscara de píxeles válidos del fotograma actual.

Método 3: Relleno de huecos

Para los píxeles no válidos (0 / NaN) de la imagen de profundidad, se pueden utilizar las siguientes estrategias de relleno:

- Interpolación por vecino más cercano (reconstrucción de imagen): puedes pasar la imagen de visualización normalizada a cv2.inpaint() para mostrarla; no consideres directamente su salida como una medición fiel de profundidad.
- Cierre morfológico: dilatar y luego erosionar para rellenar huecos pequeños y suavizar los bordes.
- Acumulación de varios fotogramas: combinada con el filtrado temporal, rellena los huecos actuales utilizando la profundidad válida de esa posición en fotogramas anteriores.

```python
import cv2
import numpy as np

def fill_small_holes_for_visualization(depth_uint16, max_hole_area=9):
    """仅填补很小的 0 深度连通域，返回填充结果和原始有效掩码。
    不要将 filled 用于尺寸测量、抓取位姿或高精度建图。
    """
    valid_mask = depth_uint16 > 0
    holes = (~valid_mask).astype(np.uint8)
    count, labels, stats, _ = cv2.connectedComponentsWithStats(holes, connectivity=8)
    dilated = cv2.dilate(depth_uint16, np.ones((3, 3), np.uint8))
    filled = depth_uint16.copy()

    for label in range(1, count):
        area = stats[label, cv2.CC_STAT_AREA]
        if area <= max_hole_area:
            filled[labels == label] = dilated[labels == label]
    return filled, valid_mask

# depth_visual, original_valid_mask = fill_small_holes_for_visualization(depth_raw)
```

El relleno de huecos introduce valores estimados; úsalo con precaución en situaciones de alta precisión, como la reconstrucción 3D y el agarre con brazos robóticos. Conserva una copia de la imagen de profundidad sin procesar y otra de la imagen con los huecos rellenados, y envíalas a distintos módulos posteriores.

---

### Entregables

Después de completar los ejercicios de esta sección, presenta los siguientes entregables:

1. Validación oficial de la nube de puntos coloreada (obligatoria): presenta los parámetros de lanzamiento de Gemini 2, el nombre real del tema de la nube de puntos, una captura de pantalla de RViz2 y los resultados de la comprobación de frame_id y CameraInfo de la nube de puntos. Para el entregable avanzado, incluye también el comando de lanzamiento `ros2 run pointcloud_utils rgbd_to_pointcloud` y una captura de pantalla de RViz2 de la nube de puntos `/camera/points` generada con código escrito a mano.
2. Archivo de configuración de visualización de RViz2: una configuración `.rviz` que incluya el ajuste Fixed Frame (usa el valor real de header.frame_id de la nube de puntos), el complemento de visualización PointCloud2 (suscrito al tema de la nube de puntos, con Color Transformer establecido en RGB8) y las visualizaciones de Grid y de los ejes TF. Guárdala como un archivo que se pueda cargar con `rviz2 -d config.rviz`.
3. Informe del experimento de filtrado de profundidad: compara los resultados visualizados de cuatro grupos —profundidad sin procesar, filtrada bilateralmente, filtrada temporalmente y con huecos rellenados (imagen de profundidad en pseudocolor + capturas de pantalla de las nubes de puntos correspondientes)— y explica brevemente cómo afecta cada parámetro de los filtros al resultado.

---

### Preguntas y ampliaciones

1. ¿Por qué se degrada la calidad de profundidad bajo la luz solar en las cámaras de luz estructurada o visión estéreo activa? Analízalo desde las perspectivas de la potencia del proyector IR y el ruido IR ambiental.
2. ¿Qué transformaciones TF se necesitan para cambiar el `frame_id` de una nube de puntos de `camera_color_optical_frame` a `base_link`? Dibuja el árbol TF.
3. Al aumentar por separado `sigma_color` y `sigma_space` del filtro bilateral, ¿cómo afectan al suavizado y a la conservación de bordes de la imagen de profundidad?
4. Prueba a reducir la resolución de la nube de puntos con `VoxelGrid` de PCL y compara el número de puntos y la visualización antes y después.
5. Lecturas adicionales: infórmate sobre `nvblox` en NVIDIA Isaac ROS o `TSDFVolume` de Open3D y piensa en cómo fusionar nubes de puntos RGB-D de fotogramas individuales en un mapa global de reconstrucción 3D.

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
