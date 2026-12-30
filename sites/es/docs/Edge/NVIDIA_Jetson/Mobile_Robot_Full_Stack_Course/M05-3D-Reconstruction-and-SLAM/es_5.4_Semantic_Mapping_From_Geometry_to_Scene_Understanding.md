---
title: "Mapeo semántico en Jetson para la comprensión de escenas de robots móviles"
description: "Curso integral de robótica móvil: 5.4 Mapeo semántico: del espacio geométrico a la comprensión de escenas"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_semantic_mapping_geometry_scene_understanding
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 5.4 Mapeo semántico: del espacio geométrico a la comprensión de escenas

> **Entorno de hardware**: reComputer J501 (AGX Orin 32GB), L4T 36.4.4 / JetPack 6.2.1
> **Pila de software**: ROS 2 Humble, OpenCV 4.10 (CUDA), PCL / Open3D, TensorRT 10.x, RViz2

En las lecciones anteriores podemos obtener un mapa geométrico: qué zonas están ocupadas, cuáles son transitables y dónde están los obstáculos. Pero el robot todavía no puede comprender el mundo: no sabe «si esa masa que representa un obstáculo es una silla o una puerta», y mucho menos «dónde está la sala de reuniones». Esta lección integra la detección de objetos y la segmentación semántica de M4 en el mapa 3D, para producir un mapa semántico con categorías de objetos y posiciones espaciales: el robot no solo sabe que hay algo aquí, sino también qué es, si puede atravesarlo y si merece la pena recordarlo.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.4_Semantic_Mapping_From_Geometry_to_Scene_Understanding/images/m5-4-semantic-map-dataflow.jpg" alt="Semantic map system data flow: M4's three outputs (detections / tracks / semantic mask) and the depth image feed into the semantic_map node, which outputs three layers: static, drivable and dynamic" /></div>

## 1. Qué podrás hacer después de esta lección

- Explicar la diferencia entre un mapa geométrico y un mapa semántico, y por qué la capa semántica se superpone a la capa geométrica en lugar de sustituirla;
- Proyectar etiquetas semánticas 2D (cuadros de detección y máscaras de segmentación), combinadas con datos de profundidad, en las coordenadas del mapa 3D;
- Distinguir los tres niveles de granularidad de los mapas semánticos: nubes de puntos semánticas, mapas a nivel de objeto y puntos de referencia semánticos espaciales, así como las tareas posteriores a las que sirve cada uno;
- Representar los objetos estáticos, los objetos dinámicos y las áreas transitables en tres capas separadas, evitando que los objetivos dinámicos contaminen el mapa a largo plazo;
- Crear un mapa semántico que fusione la percepción mediante IA con el mapa 3D y superponerlo en RViz2.

## 2. Lista de comprobación de hardware y software

**Hardware:** J501 (modo MAXN), cámara de profundidad RGB-D (Orbbec Gemini 2, conectada y alineada mediante D2C en M2.2/5.2/5.3), LiDAR (M3.1), chasis móvil.

**Software:**

- Salidas de M4 (tres canales): `/perception/detections` (YOLO, `vision_msgs/Detection2DArray`), `/perception/tracks` (ByteTrack, con `id`), `/perception/semantic_mask` (19 clases, uint8) + `/perception/drivable_mask` (0/255, candidata a transitable);
- Mapa 3D: el mapa geométrico 3D de Nvblox de 5.3 (malla / ESDF / cuadrícula de ocupación);
- Herramientas de proyección: Open3D / PCL, `tf2`, `cv_bridge`;
- El directorio de trabajo es `/home/seeed/workspace/ros2_bev`, y el nodo semántico se encuentra en `ros2_ws/src/semantic_map/`.

## 3. Requisitos previos

- M4.1: la canalización de detección de objetos funciona y `/perception/detections` se publica continuamente;
- M4.2: el seguimiento de múltiples objetos funciona, `/perception/tracks` se publica continuamente y cada cuadro tiene un `id` estable;
- M4.3: ambas salidas de segmentación semántica funcionan: `/perception/semantic_mask` (19 clases de Cityscapes, uint8, 0–18) y `/perception/drivable_mask` (una máscara de áreas candidatas a transitables derivada de `drivable_class_ids`);
- M2.2: la cámara de profundidad y la imagen en color están alineadas mediante D2C (registro); la imagen de profundidad y la imagen en color tienen la misma resolución y un `camera_info` coherente; la profundidad 16UC1 se lee en milímetros y debe dividirse entre 1000;
- M3.3: se conocen los parámetros extrínsecos cámara→LiDAR→chasis;
- 5.3: el mapa geométrico 3D de Nvblox funciona y el árbol TF (map→odom→base_link→camera_link) es continuo.

---

## 4. Lee primero: en qué se diferencia un mapa geométrico de un mapa semántico

### 4.1 El mapa geométrico responde «¿Puedo pasar por ahí?», el mapa semántico responde «¿Qué es?»

| Dimensión | Mapa geométrico (5.3) | Mapa semántico (esta lección) |
|-|-|-|
| Datos | Probabilidades de ocupación de la cuadrícula, coordenadas de la nube de puntos | Coordenadas + etiquetas de categoría + confianza + ID (de objeto) |
| Pregunta típica | «¿Puedo pasar por aquí?» | «¿Eso es una puerta o una pared? ¿Dónde está la mesa?» |
| Uso posterior | Planificación de rutas, mapas de costes | Búsqueda de objetos, consultas de posición espacial |
| Frecuencia de actualización | Capa estática a largo plazo, cambios lentos | Capa estática de cambios lentos + capa dinámica en tiempo real |

Idea clave: **un mapa semántico no es otro mapa, sino una capa semántica superpuesta al mapa geométrico.** La capa geométrica determina la transitabilidad, la capa semántica determina «qué es» y ambas comparten el mismo sistema de coordenadas, alineado mediante TF.

### 4.2 Cómo se proyectan las etiquetas semánticas 2D en el espacio 3D

La percepción mediante IA proporciona elementos en el sistema de coordenadas de la imagen: YOLO proporciona cuadros de píxeles y la segmentación proporciona máscaras de píxeles. Para incorporarlos al mapa, se requiere una proyección en tres pasos:

1. **Obtener la profundidad**: para cada píxel (u, v) dentro de la máscara o el cuadro, leer la distancia d de ese punto en la imagen de profundidad;
2. **Retroproyectar al sistema de coordenadas de la cámara**: usar los parámetros intrínsecos de la cámara para recuperar el píxel como un punto 3D: $X_c = (u - c_x) \cdot d / f_x$, y de forma similar para Y y Z;
3. **Transformar al mapa mediante TF**: transformar el punto siguiendo `camera_link → base_link → odom → map` hasta el sistema de coordenadas del mapa, situándolo en la cuadrícula o nube de puntos correspondiente.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.4_Semantic_Mapping_From_Geometry_to_Scene_Understanding/images/m5-4-2d-to-3d-projection.jpg" alt="Projection pipeline from 2D pixels to 3D map grids: read depth d → back-project to the camera frame with camera intrinsics → land on the map grid via TF" /></div>

La retroproyección completa necesita cuatro parámetros intrínsecos (de `camera_info`, ya proporcionados por la calibración de M2.2): `fx, fy, cx, cy`. Para cada píxel válido `(u, v)` de la imagen de profundidad con valor de profundidad `d` (en metros):

$$\begin{bmatrix} x_c \\ y_c \\ z_c \end{bmatrix} = \begin{bmatrix} (u - c_x)\,d / f_x \\ (v - c_y)\,d / f_y \\ d \end{bmatrix}$$

Después, usa TF para transformar el punto del sistema de coordenadas de la cámara al mapa: $p_{map} = T_{map}^{camera} \cdot [x_c,\, y_c,\, z_c,\, 1]^\top$, donde `T` se consulta en tiempo real con `tf2`. Tres puntos prácticos:

- La profundidad `d` es una lectura 16UC1 en milímetros y primero debe convertirse a metros con `d / 1000.0`; de lo contrario, los puntos se agrupan cerca de la cámara;
- Los píxeles con `d <= 0` o fuera del alcance de la cámara se omiten directamente (alcance oficial de Gemini 2: 0,15–10 m; alcance ideal: 0,2–5 m; en interiores se suele usar un intervalo conservador de 0,4–10 m);
- La máscara y la imagen de profundidad deben tener la misma resolución y el mismo punto principal; de lo contrario, usa `cv_bridge` + `image_proc` para alinearlas primero.

Lo que falla con más frecuencia en esta canalización no son las matemáticas, sino la **alineación**: si la máscara y la imagen de profundidad tienen el mismo tamaño, si las marcas de tiempo proceden del mismo fotograma y si los parámetros extrínsecos de la cámara están actualizados. Una desalineación en cualquier paso desplaza todas las etiquetas en conjunto; consulta la sección de solución de problemas.

### 4.3 Tres granularidades semánticas para tres tareas posteriores

| Granularidad | Qué es | Para qué sirve |
|-|-|-|
| **Nube de puntos semántica** | Cada punto lleva una etiqueta de categoría (suelo verde, obstáculos rojos, personas amarillas) | Visualización, análisis de áreas transitables |
| **Mapa a nivel de objeto** | Cada objeto es un registro: ID, categoría, posición o cuadro delimitador 3D, confianza | Búsqueda de objetos, localización para el agarre |
| **Puntos de referencia semánticos espaciales** | Objetos persistentes (puertas, mesas, electrodomésticos) registrados como puntos de referencia con nombre | Consulta de posiciones por nombre o categoría, compatibilidad con órdenes de tareas de alto nivel |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.4_Semantic_Mapping_From_Geometry_to_Scene_Understanding/images/m5-4-semantic-granularity.png" alt="Comparison of three semantic granularities: left is a semantic point cloud (colored by category), middle is an object-level map (3D bounding boxes), right is spatial semantic landmarks (topological nodes)" /></div>

### 4.4 Áreas estáticas, dinámicas y transitables en tres capas

- **Objetos estáticos** (paredes, puertas, mesas, sillas, electrodomésticos): aparecen de forma estable durante muchos fotogramas y se registran en el mapa semántico a largo plazo;
- **Objetos dinámicos** (peatones, carros en movimiento): una capa en tiempo real que **nunca se registra en el mapa estático**; de lo contrario, el mapa se «contamina» con personas y la siguiente ejecución del mapeo se llena de imágenes fantasma;
- **Áreas transitables**: consumen directamente `/perception/drivable_mask` de M4.3 (candidata a transitable, por defecto solo la clase de carretera) y la proyectan en la capa navegable del mapa. Ten en cuenta que es «candidata a transitable», **no libre de colisiones**: solo es realmente transitable después de superponerla con la capa geométrica de obstáculos de 5.3.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.4_Semantic_Mapping_From_Geometry_to_Scene_Understanding/images/m5-4-three-layer-map.png" alt="Three-layer semantic map overlay: the bottom layer is the geometric Occupancy Grid, the middle layer is static semantic objects (table/door/obstacle), the top layer is dynamic pedestrians (yellow dashed outlines)" /></div>

**Resumen en una frase:** la capa geométrica determina «si puedo pasar», la capa semántica determina «qué es»; los objetivos dinámicos siempre permanecen en la capa en tiempo real y el mapa estático solo contiene objetos persistentes.

---

## 5. Práctica: de la percepción a un mapa semántico

Próximamente...


## Referencias

1. [Documentación de transformación de coordenadas de ROS 2 TF2](https://index.ros.org/p/tf2/)
2. [ROS 2 cv_bridge: conversión entre imágenes y OpenCV](https://index.ros.org/p/cv_bridge/)
3. [ROS 2 message_filters: sincronización temporal (ApproximateTimeSynchronizer)](https://index.ros.org/p/message_filters/)
4. [vision_msgs: Detection2DArray y otras definiciones de mensajes](https://index.ros.org/p/vision_msgs/)
5. [Orbbec ROS 2 Driver (controlador y temas de Gemini 2)](https://github.com/orbbec/OrbbecSDK_ROS2)
6. [Conjunto de datos Cityscapes: definiciones de etiquetas de 19 clases para segmentación semántica](https://www.cityscapes-dataset.com/)
7. [Biblioteca de nubes de puntos PCL](https://pointclouds.org/) / [Open3D](https://www.open3d.org/)
8. [NVIDIA Isaac ROS Nvblox: el mapa geométrico 3D de origen de 5.3](https://nvidia-isaac-ros.github.io/v/release-3.2/repositories_and_packages/isaac_ros_nvblox/index.html)

---

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintas formas de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para adaptarnos a diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
