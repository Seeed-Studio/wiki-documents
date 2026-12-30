---
title: "Evitación dinámica de obstáculos y predicción de peatones en NVIDIA Jetson"
description: "Curso integral de robótica móvil: 6.3 Evasión de obstáculos dinámicos y predicción de peatones"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_dynamic_obstacle_avoidance_pedestrian_prediction
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 6.3 Evasión de obstáculos dinámicos y predicción de peatones

[Anterior: planificación](/es/jetson_mobile_robot_global_local_path_planning) | [Siguiente: sistemas multirrobot](/es/jetson_mobile_robot_multi_robot_collaboration_formation_navigation)

Un mapa describe el entorno durante su adquisición. Los nuevos conos, carros y peatones requieren detección en tiempo real. Esta lección implementa la detección geométrica mediante LiDAR y luego explica la asociación, la compensación de movimiento y la incertidumbre adicionales necesarias para el seguimiento y la predicción.

La separación del suelo, la agrupación, las cajas, la integración en el mapa de costes local y la evasión de conos son ejecutables. Los ID persistentes, la predicción de peatones y el control que tiene en cuenta las predicciones siguen siendo extensiones, no experimentos completados.

## Objetivos y preparación

Comprender las transformaciones de nubes, el filtrado ROI/vóxel, RANSAC, la agrupación euclidiana, la integración en mapas de costes y la visualización. Derivar los conceptos básicos de predicción de Kalman/velocidad constante y VO/ORCA. Los requisitos previos son detección/sincronización temporal de M3, localización de M6.1 y control de M6.2; la fusión visual también utiliza [M4.2](/es/jetson_mobile_robot_multi_object_tracking).

Una hora de clase preparada se centra en la detección y en un desvío en bucle cerrado. El seguimiento y la predicción son materia de derivación y trabajo posterior.

## Parte A. Detección geométrica de obstáculos

### 6.3.1 La detección no es seguimiento

| Etapa | Salida | Estado |
| --- | --- | --- |
| Detección | Grupos/centros/tamaños/marcas de tiempo actuales | Implementada |
| Seguimiento | ID persistente, velocidad, covarianza | Diseño de extensión |
| Predicción | Distribución de posiciones futuras | Teoría/extensión |
| Planificación predictiva | Coste/restricción de colisión dependiente del tiempo | Interfaz pendiente |

Un grupo puede ser parte de una pared, persona, estantería o cono. Una caja por sí sola no establece la clase semántica ni el movimiento. Las etiquetas como `C15` son locales a cada fotograma.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/lidar_detection.png" alt="LiDAR processing pipeline" /></div>

*Figura 6.3-1: los escaneos proyectados sirven para SLAM/AMCL/limpieza; los puntos que no pertenecen al suelo marcan obstáculos; la agrupación revela posibles objetos.*

### 6.3.2 Transformación y ROI

Transforma los puntos del sensor en el momento de adquisición:

```math
\mathbf p_B(t)=R_{BL}(t)\mathbf p_L(t)+\mathbf t_{BL}(t).
```

Espera a que haya una TF válida en lugar de usar una marca de tiempo incorrecta. Elimina NaN/Inf, los retornos cercanos al propio robot y los puntos fuera de la ROI: aproximadamente 0,35–10 m de alcance en el plano y −0,15–1,5 m de altura. Los límites de procesamiento no son los límites físicos del sensor.

### 6.3.3 Reducción por vóxeles

```math
\mathbf v_i=\lfloor\mathbf p_i/l\rfloor,\qquad
\overline{\mathbf p}_{v}=\frac{1}{N_v}\sum_{i\in v}\mathbf p_i.
```

La configuración base utiliza vóxeles de 0,06 m. Un tamaño menor conserva los detalles con más trabajo; uno mayor puede fusionar o eliminar objetos pequeños. Elige según el tamaño del objetivo y la densidad de retornos.

### 6.3.4 RANSAC restringido para el suelo

```math
\mathbf n^T\mathbf p+d=0,\quad\|\mathbf n\|=1,\qquad
|\mathbf n^T\mathbf p_i+d|\lt \tau.
```

Muestrea tres puntos no colineales, ajusta candidatos y cuenta los puntos concordantes. El curso restringe las normales a 15° de la vertical y la altura del suelo a las proximidades del plano base calibrado, con una tolerancia de 0,04 m para los puntos concordantes. Los puntos candidatos bajos reducen la selección de superficies de mesas.

Para un muestreo independiente con una proporción de puntos concordantes $w$, una estimación ideal de iteraciones es:

```math
N\ge\frac{\log(1-p)}{\log(1-w^3)}.
```

La implementación utiliza como máximo 45 candidatos restringidos; no garantiza dinámicamente esta probabilidad de éxito. Cuando los retornos del suelo son escasos, informa explícitamente `ground_fitted=false` y utiliza una alternativa horizontal calibrada. La suposición de suelo nivelado no cubre pendientes, escaleras ni fosos.

### 6.3.5 Grupos euclidianos y cajas

Conecta los puntos dentro del radio:

```math
\|\mathbf p_i-\mathbf p_j\|_2\le r_c.
```

Las consultas de radio con árbol KD y la expansión de puntos conectados producen grupos. La tolerancia base es de 0,18 m y se requieren cinco puntos para una caja de detección. Calcula:

```math
\mathbf c=(\mathbf p_{max}+\mathbf p_{min})/2,\qquad
\mathbf s=\mathbf p_{max}-\mathbf p_{min}.
```

Las cajas se alinean con los ejes de `base_footprint`, por lo que pueden aparecer giradas al mostrarse en `map`. Las paredes conectadas pueden fusionarse; la oclusión o los rayos dispersos pueden dividir objetos. El tamaño mínimo de grupo solo afecta a las cajas: todos los puntos aceptados que no pertenecen al suelo siguen participando en el marcado de obstáculos.

Consulta los [algoritmos](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/j501_navigation/lidar_algorithms.py) y el [nodo ROS](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/j501_navigation/perception.py).

### 6.3.6 Interfaces de control

| Tema | Contenido | Consumidor |
| --- | --- | --- |
| `/livox/lidar` | `PointCloud2` sin procesar | Entrada de aproximación del campo de visión del MID-360 |
| `/scan` | Franja de altura de 0,12–0,42 m | SLAM, AMCL, limpieza |
| `/perception/ground` | Nube del suelo | Inspección del ajuste |
| `/perception/obstacles` | Nube de puntos que no pertenecen al suelo | Marcado local de obstáculos |
| `/perception/boxes` | Todos los marcadores de grupos | Visualización sin procesar |
| `/perception/detections` | Geometría/recuentos/tiempos en JSON | Grabación y ajuste |
| `/lab/algorithm_markers` | Cajas/etiquetas compactas | Visualización en clase, no entrada de control |

En modo 3D, las nubes marcan con `marking=true, clearing=false`; los escaneos limpian con `clearing=true, marking=false`, seguidos de la inflación. Los controladores consumen mapas de costes, no cajas de RViz.

La proyección toma los puntos más cercanos de cada rayo y usa Inf para las celdas vacías. Los escaneos reales no repetitivos de Livox deben distinguir las direcciones no escaneadas de las direcciones observadas sin retorno antes de reutilizar las reglas de limpieza. La oclusión, las diferencias de altura y la latencia pueden dejar restos.

## Parte B. Detección y evasión ejecutables

Para recalcular la detección a partir de un bag de nubes existente, sigue las [secciones 0 y 5 del laboratorio de bags](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md): A ejecuta `replay.launch.py mode:=perception lidar:=3d`, mientras que B establece `BAG` en el directorio real y reproduce la lista permitida de entradas sin procesar. Proporciona la configuración de detección por separado mediante `perception_params:=/absolute/path/lidar_perception.yaml`. Las observaciones posteriores permanecen fijadas por el bag; valida la evasión con el experimento en vivo que aparece a continuación.

### 6.3.7 Iniciar y relocalizar

Primero completa [6.1](/es/jetson_mobile_robot_nav_setup_configuration). En una máquina con un mapa EKF existente, terminal A:

```bash
# Run from your course repository root / 在课程仓库根目录执行
./docs/M06-Localization-Navigation-and-Path-Planning/modules/build.sh
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_navigation.sh \
  map:="$PWD/build/m06_maps/ekf/office.yaml" algorithm_view:=true
```

Un clon recién creado no incluye ese mapa generado en `build/`. Usa la herramienta auxiliar predeterminada después de guardar tu propio mapa de 6.1.

Primero graba en C y confirma las entradas antes de la relocalización de B, la posterior inserción o movimiento de obstáculos y la navegación:

```bash
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/record_bag.sh sim "$PWD/build/m06_sessions/lidar_avoidance_01/bag"
```

Conserva las nubes sin procesar, TF, escaneos, cajas, JSON de detección y mapas de costes. Usa el [laboratorio compartido](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md) con `replay.launch.py mode:=perception` y su lista permitida de entradas sin procesar para comparar parámetros, excluyendo escaneos y detecciones antiguos. Después de la evasión en vivo, detén el movimiento, exporta los resultados y luego cierra e inspecciona el bag con `ros2 bag info`.

Terminal B:

```bash
# Run from your course repository root / 在课程仓库根目录执行
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
ros2 run j501_navigation relocalize --pose 0 0 0
```

Espera a que finalice correctamente. El lanzamiento ya inicia la percepción y la vista del algoritmo; no los dupliques.

### 6.3.8 Inspeccionar la salida

```bash
ros2 topic info /perception/obstacles --verbose
ros2 topic echo /perception/detections --once
ros2 topic hz /perception/obstacles
```

Detén la medición continua de frecuencia con Ctrl+C. El procesamiento está limitado a unos 5 Hz en tiempo de simulación; mide la frecuencia y la latencia reales. `processing_ms` es el tiempo de trabajo del nodo, no la latencia de extremo a extremo desde la detección hasta el control.

Solo si hay un controlador compatible ejecutándose de forma independiente, inicia el detector por separado:

```bash
ros2 run j501_navigation lidar_perception --ros-args \
  --params-file docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/config/lidar_perception.yaml
```

Haz coincidir los parámetros de tema y marco de referencia. No se admite `CustomMsg` de Livox sin adaptar.

### 6.3.9 Navegar alrededor del nuevo cono

```bash
ros2 run j501_navigation navigate --planner astar --controller MPPI \
  --goal 9 5.7 0 --output build/m06_results/lidar_avoidance.json
```

El mapeo omitió el cono; la navegación lo restituye. «No mapeado» no significa que esté en movimiento.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/arrival_cone.png" alt="Actual Gazebo cone" /></div>

*Figura 6.3-2: las superficies visibles y la geometría de colisión producen retornos láser reales.*

Sigue la cadena causal: retornos → puntos que no pertenecen al suelo → cajas → costes locales/inflación → cambio de velocidad/ruta. El mapa global sigue reflejando el espacio libre anterior.

### 6.3.10 Leer y exportar la vista del algoritmo

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/algorithm_view.png" alt="Navigation and actual cluster detections" /></div>

*Figura 6.3-3: salida de simulación registrada. Trayectoria estimada completa, desvío local y un fotograma de agrupaciones con marca de tiempo y proyección de cajas 3D.*

- Verde discontinuo: referencia global inicial; `/plan` puede cambiar durante la ejecución.
- Azul: trayectoria localizada mediante AMCL/EKF, no la posición real del simulador.
- Naranja: puntos que no pertenecen al suelo del fotograma seleccionado.
- Cajas de colores: candidatos geométricos compactos; sin clase semántica ni ID de seguimiento.

Activa `LiDAR detected boxes` para ver todas las agrupaciones sin procesar, incluidos los grupos grandes de paredes. El filtrado de visualización no cambia las observaciones de colisión.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/algorithm_view_rviz.png" alt="Actual RViz view" /></div>

*Figura 6.3-4: la trayectoria persiste después de la navegación.*

Mantén la terminal A en ejecución y exporta:

```bash
ros2 service call /algorithm_view/save std_srvs/srv/Trigger '{}'
```

Archivos de salida: `build/m06_results/algorithm_view.png` y `.json`. Vuelve a representar el registro proporcionado sin conexión:

```bash
/usr/bin/python3 docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/j501_navigation/plot_algorithm_view.py \
  docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/algorithm_view/snapshot.json \
  --output build/m06_results/replot.png
```

Consulta la [instantánea](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/algorithm_view/snapshot.json) y el [resultado de la navegación](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/algorithm_view/navigation.json). Una trayectoria de toda la ejecución superpuesta a un fotograma no es un mapa acumulativo de detecciones.

### 6.3.11 Observación opcional de objetos en movimiento

En otra terminal con el entorno cargado, mientras se ejecuta el mismo mundo:

```bash
ros2 run j501_navigation obstacle --name crossing_box \
  --x 4.0 --y 1.0 --size 0.35 0.35 --crossing --duration 20
```

Las posiciones del servicio usan coordenadas del mundo de Gazebo, no el sistema de referencia SLAM del primer escaneo. Verifica visualmente la ubicación. Esta herramienta de alcance limitado actualiza las poses de forma discreta; no simula la dinámica de los peatones. Después, el modelo permanece en su pose final:

```bash
ros2 run j501_navigation obstacle --name crossing_box --remove
```

Inspecciona la detección, la eliminación y los restos antes de realizar pruebas con movimiento simultáneo del robot. El funcionamiento de la herramienta no implica la aceptación de todos los escenarios de evasión dinámica; registra las paradas, los estancamientos y los fallos.

## Parte C. Extensiones de seguimiento y predicción

### 6.3.12 Compensación del movimiento propio

Las paredes inmóviles se mueven en las coordenadas del robot durante los giros. Transforma las observaciones en el momento de su adquisición al sistema de odometría continua antes de asociarlas o estimar la velocidad:

```math
\mathbf p_{O,k}=R_{OB}(t_k)\mathbf p_{B,k}+\mathbf t_{OB}(t_k).
```

Las correcciones del mapa de AMCL pueden presentar saltos; el seguimiento local continuo y la conversión posterior al mapa evitan confundir las correcciones con el movimiento de los objetos.

### 6.3.13 Modelo de Kalman de velocidad constante

```math
\mathbf x=[p_x,p_y,v_x,v_y]^T,\quad
F=\begin{bmatrix}1&0&\Delta t&0\\0&1&0&\Delta t\\0&0&1&0\\0&0&0&1\end{bmatrix},\quad
H=\begin{bmatrix}1&0&0&0\\0&1&0&0\end{bmatrix}.
```

```math
\hat{\mathbf x}_k^-=F\hat{\mathbf x}_{k-1},\quad P_k^-=FP_{k-1}F^T+Q,
```

```math
K_k=P_k^-H^T(HP_k^-H^T+R)^{-1},\quad
\hat{\mathbf x}_k=\hat{\mathbf x}_k^-+K_k(\mathbf z_k-H\hat{\mathbf x}_k^-).
```

La asociación es lo primero: filtrado por distancia o distancia de Mahalanobis y asignación uno a uno, además de confirmación de trayectorias, tiempo de permanencia ante detecciones perdidas y eliminación. Los números de agrupación locales a cada fotograma no son suficientes.

### 6.3.14 Predicción a dos segundos

```math
\hat{\mathbf p}(t+\tau)=\hat{\mathbf p}(t)+\hat{\mathbf v}(t)\tau,\quad\tau=2\ s,
```

```math
P(t+\tau)=F(\tau)P(t)F(\tau)^T+Q(\tau).
```

Los giros, la aceleración y la oclusión invalidan la hipótesis de velocidad constante; amplía la incertidumbre o descarta las predicciones caducadas. La integración de la visualización y la planificación requiere una aceptación independiente. Las capas de obstáculos estándar no utilizan automáticamente un tópico de puntos futuros.

```mermaid
flowchart LR
  D[Clusters] --> T[Transform to odom at acquisition time]
  T --> A[Association and track lifecycle]
  A --> K[Kalman state and covariance]
  K --> P[Two-second position distribution]
  P --> V[Visualization and offline evaluation]
  P --> C[Pending time-dependent planning interface]
```

### 6.3.15 VO y ORCA

Sea $\mathbf p=\mathbf p_o-\mathbf p_r$ la posición del obstáculo relativa al robot, con radio combinado $R$. Expresa la velocidad candidata del robot $\mathbf v_r$ y la velocidad del obstáculo $\mathbf v_o$ en el mismo sistema de referencia. Para un horizonte $T>0$:

```math
\mathrm{VO}_{T}=
\left\{
\mathbf{v}_{r}\in\mathbb{R}^{2}
\;\middle|\;
\exists t\in(0,T],\quad
\left\lVert\mathbf{p}-(\mathbf{v}_{r}-\mathbf{v}_{o})t\right\rVert_{2}\lt R
\right\}.
```

VO excluye las velocidades candidatas que provocarían una colisión. ORCA comparte la corrección de evasión bajo supuestos de cooperación recíproca y construye semiplanos de velocidades permitidas. Los peatones no tienen por qué cooperar; los robots de tracción diferencial no pueden ejecutar instantáneamente una velocidad arbitraria en el plano. La aceleración, el seguimiento y la cinemática siguen siendo importantes.

Aquí no se integra ningún controlador VO/ORCA; esto es teoría, no un parámetro que se pueda activar.

## Parte D. Evaluación y hardware pendiente

| Síntoma | Investigar |
| --- | --- |
| Suelo marcado como obstáculo | Altura extrínseca, modelo del suelo, `ground_fitted` |
| Sin caja, pero con desaceleración | Muy pocos puntos para la caja; inspecciona la nube de puntos que no pertenecen al suelo |
| Caja de agrupación enorme | Paredes o estanterías conectadas y tolerancia |
| Restos de objetos en movimiento | Rayos de eliminación, oclusión, altura, latencia |
| Cajas que saltan | Tiempo de TF, corrección de localización, cambios en la pertenencia a las agrupaciones |
| Faltan datos en la exportación | Se necesitan una ruta, movimiento y una detección compacta cercana |

Entrega los parámetros del detector, un fotograma JSON con marca de tiempo, la visualización, evidencia del mapa de costes local y el resultado de la tarea. Varía por separado el tamaño del vóxel, el radio de agrupación y el umbral del suelo. Registra las detecciones falsas o perdidas, las agrupaciones fusionadas o divididas y los tiempos.

Las extensiones de seguimiento evalúan por separado la continuidad de los ID, la velocidad, el comportamiento ante oclusiones y el error a dos segundos. Los datos reales se usan únicamente para una evaluación independiente. El número de fotogramas de detección emparejados no representa la precisión de toda la escena sin etiquetas, criterios de emparejamiento y estadísticas definidos.

Siguen pendientes los parámetros extrínsecos del hardware, el formato de puntos, las muestras del terreno, el rendimiento y la latencia, los cruces de carritos y peatones, las fotos y los vídeos. El seguimiento, la predicción y el control predictivo requieren su propia implementación y aceptación.

## Referencias

- [Agrupación euclidiana de PCL](https://pointclouds.org/documentation/tutorials/cluster_extraction.html)
- [Segmentación de planos de PCL](https://pointclouds.org/documentation/tutorials/planar_segmentation.html)
- [Capa de obstáculos de Nav2](https://docs.nav2.org/rolling/configuration_and_development/configuration_guide/core_servers/costmap_2d/costmap_plugins/obstacle/): la página en línea está dirigida a Rolling; utiliza la configuración y el código fuente de Humble de este repositorio para consultar los nombres y tipos de parámetros.
- [ORCA](https://gamma-web.iacs.umd.edu/ORCA/)
- [Configuración del detector](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/config/lidar_perception.yaml)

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
