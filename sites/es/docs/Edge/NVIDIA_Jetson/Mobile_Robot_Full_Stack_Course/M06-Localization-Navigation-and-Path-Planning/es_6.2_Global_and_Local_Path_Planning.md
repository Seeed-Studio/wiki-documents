---
title: "Algoritmos de planificación de rutas global y local en Jetson para robots móviles"
description: "Curso integral de robótica móvil: 6.2 Algoritmos de planificación de rutas globales y locales"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_global_local_path_planning
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 6.2 Algoritmos de planificación de rutas globales y locales

[Anterior: configuración de Nav2](/es/jetson_mobile_robot_nav_setup_configuration) | [Siguiente: obstáculos detectados por LiDAR](/es/jetson_mobile_robot_dynamic_obstacle_avoidance_pedestrian_prediction)

La planificación global elige corredores a través de un mapa conocido. El control local selecciona repetidamente velocidades ejecutables utilizando el estado actual, la ruta de referencia y las observaciones cercanas. Esta lección estudia ambos por separado con un mapa de varias habitaciones y obstáculos no cartografiados.

## Objetivos y escenarios experimentales

Comprender Dijkstra/A*/Theta*, DWA/DWB/MPPI/RPP, el ajuste de mapas de costes y la evaluación reproducible. Completa primero la sección 6.1. Una hora de clase preparada cubre una comparación global y una tarea de evasión local; los barridos repetidos de parámetros son trabajo posterior.

| Ruta | Propósito | Coordenadas |
| --- | --- | --- |
| Mapa medido + AMCL | Flujo de trabajo completo del curso | Objetivo aproximadamente `(9,5.7,0)` |
| Escenario predefinido explícito | Reproducir registros de algoritmos con un mapa fijo | `(-4.5,-3)` → `(4.5,2.7)` |

La parte B utiliza deliberadamente el escenario predefinido. No sustituye la validación del mapeo ni de la relocalización.

## Parte A. Principios e implementaciones

### 6.2.1 Ruta, predicción y trayectoria ejecutada

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/planning_loop.png" alt="Global and local navigation loop" /></div>

*Figura 6.2-1: una ruta describe el espacio; un controlador predice el movimiento a corto plazo y ejecuta velocidades repetidamente.*

Una ruta suele ser una secuencia:

```math
\mathcal P=\{(x_0,y_0,\theta_0),\ldots,(x_N,y_N,\theta_N)\}.
```

No está parametrizada temporalmente de forma automática. El control busca una secuencia de velocidades de horizonte finito y ejecuta su primer paso antes de volver a observar.

El mapa de costes global del curso tiene capas estáticas y de inflación; el mapa de costes local también recibe los obstáculos actuales. Otros sistemas pueden actualizar el mapa global con observaciones; esta separación es una configuración del experimento.

### 6.2.2 Dijkstra

Representa las celdas transitables como un grafo con costes de arista no negativos. Relaja los nodos vecinos:

```math
g_{new}(v)=\min\{g(v),g(u)+c(u,v)\}.
```

Expandir el nodo con el menor coste acumulado produce una ruta de coste mínimo en el grafo bajo las hipótesis habituales, pero puede explorar regiones irrelevantes. El coste puede combinar penalizaciones geométricas y de ocupación:

```math
c(u,v)=\ell(u,v)+\lambda_c C(v).
```

Cambiar el modelo de costes cambia el problema de optimización; «más corta» no tiene por qué significar la longitud geométrica mínima.

### 6.2.3 A*

```math
f(n)=g(n)+h(n),\qquad h(n)=\sqrt{(x_n-x_g)^2+(y_n-y_g)^2}.
```

Una heurística admisible con condiciones de búsqueda adecuadas preserva la optimalidad; la consistencia ayuda a evitar reexpansiones innecesarias. Las unidades y la escala de la heurística deben coincidir con el modelo de aristas.

Nav2 Navfn utiliza propagación de potencial y extracción de rutas. `use_astar` cambia la estrategia de propagación; las diferencias en la extracción pueden producir longitudes ligeramente distintas para A* y Dijkstra. No es idéntico a la implementación didáctica independiente con cola de prioridad.

### 6.2.4 Theta*

Cuando un sucesor tiene línea de visión libre de colisiones con el nodo padre del nodo actual, prueba:

```math
g(s')\leftarrow g(parent(s))+\|parent(s)-s'\|.
```

Esto reduce las restricciones de dirección de la cuadrícula y permite rutas con ángulos arbitrarios, sin garantizar la ruta continua más corta exacta. La visibilidad debe comprobar las celdas a lo largo del segmento y las esquinas bloqueadas, no solo los extremos.

La [implementación didáctica](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/j501_navigation/grid_search.py) incluye las tres búsquedas, la inflación y las comprobaciones de esquinas diagonales. La navegación real utiliza complementos nativos de Nav2 en C++.

### 6.2.5 Extensión Hybrid A*

Los vehículos con restricciones de radio de giro pueden necesitar el estado `(x,y,theta)` y expansiones cinemáticamente viables, como:

```math
\dot x=v\cos\theta,\quad\dot y=v\sin\theta,\quad\dot\theta=\frac{v}{L}\tan\delta.
```

Hybrid A* es aquí un ejercicio de extensión de Smac, no uno de los tres planificadores validados. Los chasis diferenciales y omnidireccionales requieren modelos de movimiento adecuados.

### 6.2.6 DWA y DWB de Nav2

Una ventana dinámica conceptual alrededor de la velocidad actual es:

```math
V_d=[v_k-a_v\Delta t,v_k+a_v\Delta t]\times
[\omega_k-a_\omega\Delta t,\omega_k+a_\omega\Delta t].
```

Calcula su intersección con las restricciones de velocidad y parada, simula los candidatos, descarta las colisiones y puntúa:

```math
x_{k+1}=x_k+v\cos\theta_k\Delta t,\quad
y_{k+1}=y_k+v\sin\theta_k\Delta t,\quad
\theta_{k+1}=\theta_k+\omega\Delta t,\qquad J=\sum_jw_jJ_j.
```

DWB modulariza la generación de trayectorias y los evaluadores. Su comportamiento exacto de alcanzabilidad y frenado depende de los componentes configurados; no todas las configuraciones de DWB garantizan las mismas propiedades de ventana dinámica.

Este curso utiliza `ObstacleFootprint` y Rotation Shim para la alineación inicial de la orientación. Tanto DWB como el verificador general de objetivos utilizan una tolerancia de posición de 0,18 m para evitar condiciones de finalización inconsistentes.

### 6.2.7 MPPI

Perturba una secuencia de control, simula cada muestra, calcula el coste y genera actualizaciones ponderadas:

```math
\tilde w_i=\exp[-(S_i-S_{min})/\lambda],\qquad
u_k^{new}=u_k+\frac{\sum_i\tilde w_i\epsilon_k^{(i)}}{\sum_i\tilde w_i}.
```

Esto recoge la idea central; MPPI completo incluye detalles de la distribución de muestreo y del coste de control, así como restricciones. Ejecuta el primer control y desplaza el horizonte hacia delante.

La configuración de referencia utiliza 80 pasos de aproximadamente 0,0667 s, un horizonte de unos 5,33 s, 1.000 muestras y dos iteraciones. Los horizontes más largos y un mayor número de muestras aumentan la carga de trabajo y pueden ayudar a evitar obstáculos; no eliminan los mínimos locales. Mantén la coherencia entre el paso del modelo y la frecuencia del controlador.

### 6.2.8 RPP y TEB

La persecución pura utiliza un punto de anticipación en coordenadas del robot:

```math
\kappa=2y_L/L_d^2,\qquad\omega=v\kappa.
```

RPP regula la velocidad utilizando la curvatura, el coste de los obstáculos y la predicción de colisiones. Puede detenerse en lugar de buscar un desvío lateral, lo que requiere esperar o actualizar la ruta global.

TEB optimiza conjuntamente las poses de la ruta y los intervalos de tiempo según objetivos de suavidad, obstáculos, temporización y cinemática. Sigue siendo un ejercicio teórico y de validación de adaptación; aquí no se proporciona ninguna adaptación verificada de TEB para Nav2.

### 6.2.9 Inflación

Un ejemplo de decaimiento fuera de la región inscrita es:

```math
C(d)\approx252\exp[-k(d-r_{inscribed})],\quad
r_{inscribed}\lt d\le r_{inflation}.
```

Las celdas letales, inscritas y desconocidas tienen reglas independientes. `inflation_radius` establece el alcance de influencia; aumentar `cost_scaling_factor` hace que los costes disminuyan más rápido, no que se extiendan automáticamente más lejos de los obstáculos.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/planning_principles.png" alt="Inflation and sampled local motion illustrations" /></div>

*Figura 6.2-2: ilustraciones basadas en fórmulas, no mediciones del controlador. Las curvas de muestra omiten las comprobaciones completas de viabilidad de la huella del robot.*

## Parte B. Comparaciones ejecutables

### 6.2.10 Iniciar el escenario predefinido

Detén la simulación anterior. Terminal A:

```bash
# Run from your course repository root / 在课程仓库根目录执行
./docs/M06-Localization-Navigation-and-Path-Planning/modules/build.sh
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_navigation.sh \
  demo_map:=true lidar:=2d odometry_source:=wheel
```

Esto carga explícitamente el mapa predefinido y la localización inicializada. Terminal B:

```bash
# Run from your course repository root / 在课程仓库根目录执行
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/office_map.png" alt="Fixture and goals" /></div>

*Figura 6.2-3: aproximadamente 12,4 × 10,4 m, celdas de 0,05 m. Las anotaciones naranjas ilustran obstáculos experimentales no cartografiados, no celdas ocupadas del escenario predefinido.*

Antes de planificar o mover el robot, carga el mismo espacio de trabajo en C e inicia la grabación de esta prueba:

```bash
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/record_bag.sh sim "$PWD/build/m06_sessions/planning_mppi_01/bag"
```

Archiva el mapa, la pose inicial, la configuración de ejecución y el JSON de la ruta utilizando el [laboratorio de bags](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md). Cierra el bag anterior y utiliza un directorio nuevo después de cada reinicio de la escena o cambio de controlador. `grid_plan` independiente no tiene una fuente ROS y no necesita un bag vacío. Las salidas de control sin conexión no demuestran el éxito del bucle de realimentación en vivo.

### 6.2.11 Planificadores globales nativos

```bash
ros2 run j501_navigation global_plan --planner astar \
  --start -4.5 -3 0 --goal 4.5 2.7 0 --output build/m06_results/astar.json
ros2 run j501_navigation global_plan --planner dijkstra \
  --start -4.5 -3 0 --goal 4.5 2.7 0 --output build/m06_results/dijkstra.json
ros2 run j501_navigation global_plan --planner theta_star \
  --start -4.5 -3 0 --goal 4.5 2.7 0 --output build/m06_results/theta_star.json
ros2 run j501_navigation benchmark --trials 3
```

`ComputePathToPose` no mueve el chasis. Inspecciona `/plan`, los puntos, la longitud y la duración indicada por el servidor; la medición con el reloj de simulación no es una prueba de rendimiento de la CPU.

| Planificador | Implementación en Humble |
| --- | --- |
| A* | `nav2_navfn_planner/NavfnPlanner`, `use_astar=true` |
| Dijkstra | Mismo complemento, `use_astar=false` |
| Theta* | `nav2_theta_star_planner/ThetaStarPlanner` |

Los [registros históricos](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/nav2_global_planners.json), con tres pruebas cada uno, presentan longitudes aproximadas de 12.709 m, 12.584 m y 12.373 m, respectivamente. No establecen una clasificación universal de los algoritmos.

### 6.2.12 Búsqueda didáctica independiente

Después de compilar y cargar el entorno, no es necesario ejecutar nodos de ROS ni Gazebo:

```bash
ros2 run j501_navigation grid_plan --algorithm astar --output build/m06_results/grid_astar.json
ros2 run j501_navigation grid_plan --algorithm dijkstra --output build/m06_results/grid_dijkstra.json
ros2 run j501_navigation grid_plan --algorithm theta_star --output build/m06_results/grid_theta.json
```

Estudia la conversión de coordenadas a celdas, la inflación, la generación de vecinos, la visibilidad, la cola de prioridad y la extracción. Sus costes y su extracción difieren de los complementos nativos; compara los resultados por separado.

### 6.2.13 Navegación combinada

```bash
ros2 run j501_navigation navigate --planner astar --controller MPPI \
  --goal 4.5 2.7 0 --output build/m06_results/fixture_navigation.json
```

`NavigateToPose` selecciona los algoritmos y ejecuta el árbol. Repite la prueba de forma independiente con DWB/RPP después de restablecer la misma posición inicial. La carga de complementos por sí sola no demuestra que la tarea se haya completado; se han registrado casos de estancamiento de DWB en esquinas.

En un mapa medido, utiliza en su lugar el flujo de relocalización de la sección 6.1 y el objetivo de ese mapa cercano a `(9,5.7)`.

### 6.2.14 Evasión local aislada

Reinicia el entorno de prueba en su pose inicial. Guarda una referencia recta y luego añade una caja que no figure en el mapa:

```bash
ros2 run j501_navigation global_plan --planner astar \
  --goal -2 -3 0 --output build/m06_results/local_path.json
ros2 run j501_navigation obstacle
ros2 run j501_navigation local_follow --controller MPPI \
  --path build/m06_results/local_path.json \
  --obstacle -3.3 -3.15 0.35 0.35 --timeout 90 \
  --output build/m06_results/local_mppi.json
ros2 run j501_navigation obstacle --remove
```

`FollowPath` utiliza una referencia fija sin replanificación global. `--obstacle` proporciona geometría únicamente para la evaluación independiente; la detección y el control utilizan LiDAR.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/planning_results.png" alt="Native global paths and a separate MPPI local task" /></div>

*Figura 6.2-4: tareas diferentes, no una comparación de velocidad de los controladores.*

El [registro local](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/local_mppi_obstacle.json) se completó con una trayectoria real de aproximadamente 2.596 m y una distancia libre mínima muestreada de 0.148 m. El coste local de obstáculos alcanzó un máximo de 99, frente a cero en el punto global. Esta es una tarea con una caja en la sala inicial, distinta de la tarea del cono de llegada.

## Parte C. Ajuste y evaluación

### 6.2.15 Cambia un factor

Edita los [parámetros de origen](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/config/nav2_params.yaml) y reinicia; los archivos de parámetros generados durante el lanzamiento en `/tmp` no constituyen una configuración persistente.

| Factor | Observa | Compensación |
| --- | --- | --- |
| Huella/margen | Viabilidad de pasos y esquinas | Un tamaño demasiado pequeño no detecta colisiones; uno demasiado grande bloquea rutas |
| Velocidad/horizonte de DWB | Detención, giros, oscilación | Un horizonte mayor o una velocidad más alta no siempre mejoran el recorrido |
| Horizonte/muestras de MPPI | Éxito del desvío y tiempo de ciclo | Mayor carga de cálculo |
| Peso de alineación con la trayectoria | Desviación alrededor de un bloqueo | Un peso excesivo puede atrapar el control cerca de una ruta bloqueada |
| Radio/decaimiento de inflación | Distancia libre y forma de la ruta | Puede cambiar la elección del pasillo |
| Tolerancias del objetivo | Comportamiento al completar la tarea | Una discrepancia puede causar giros o tiempos de espera agotados |

### 6.2.16 Métricas

```math
L=\sum_i\|\mathbf p_i-\mathbf p_{i-1}\|,\qquad
S=\sum_i|\mathrm{wrap}(\psi_{i+1}-\psi_i)|.
```

Compara la suavidad angular después de remuestrear a una distancia común. La distancia libre utiliza los polígonos completos de la huella:

```math
d_{min}=\min_{k,j}\mathrm{dist}(\mathcal F(x_k,y_k,\theta_k),\mathcal O_j).
```

Informa también de la finalización, la duración, el error de posición y guiñada, las recuperaciones y el tiempo de ciclo. La ausencia de contactos discretos no demuestra la ausencia de colisiones continuas.

### 6.2.17 Los fallos son resultados

- [Estancamiento de MPPI ante un bloqueo simétrico](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/failures/mppi_initial_symmetric.json): mínimos locales/horizonte/muestreo.
- [Discrepancia de tolerancias de DWB](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/failures/dwb_tolerance_timeout.json): comprobaciones de llegada incoherentes.
- [Estancamiento de DWB en una esquina antes del cono](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/failures/dwb_arrival_cone_stagnation.json): fallo antes de llegar al cono, no evidencia de un fallo de detección del cono.

Elige un caso y documenta el desencadenante, las observaciones, la hipótesis y una prueba de un solo factor, en lugar de emitir un juicio sobre el algoritmo que no pueda comprobarse.

### 6.2.18 Entregables y hardware pendiente

Entrega tres registros JSON globales de la misma escena, una tarea de control local, los ajustes de parámetros e imágenes del mapa de costes y de las trayectorias. Quedan pendientes la calibración de la huella física y del frenado, las pruebas en pasos estrechos, los obstáculos dinámicos, los ajustes finales y los vídeos. No completes resultados de hardware que no se hayan medido.

## Referencias

- [Navfn](https://github.com/ros-navigation/navigation2/tree/humble/nav2_navfn_planner)
- [Theta*](https://github.com/ros-navigation/navigation2/tree/humble/nav2_theta_star_planner)
- [DWB](https://github.com/ros-navigation/navigation2/tree/humble/nav2_dwb_controller)
- [MPPI](https://github.com/ros-navigation/navigation2/tree/humble/nav2_mppi_controller)
- [RPP](https://github.com/ros-navigation/navigation2/tree/humble/nav2_regulated_pure_pursuit_controller)
- [Ajuste de Nav2](https://docs.nav2.org/rolling/configuration_and_development/tuning_guide/): utiliza la configuración real de Humble como referencia para los parámetros.

---

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
