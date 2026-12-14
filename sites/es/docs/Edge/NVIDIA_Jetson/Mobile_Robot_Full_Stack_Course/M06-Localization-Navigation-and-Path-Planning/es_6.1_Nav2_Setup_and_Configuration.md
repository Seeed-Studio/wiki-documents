---
title: "6.1 Instalación y configuración de ROS 2 Nav2"
description: "Curso integral de robótica móvil: 6.1 Instalación y configuración de ROS 2 Nav2"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_nav_setup_configuration
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 6.1 Instalación y configuración de ROS 2 Nav2

[Descripción general de M6](M06-Localization-Navigation-and-Path-Planning_index.md) | [Siguiente: planificación de rutas](6.2_Global_and_Local_Path_Planning.md)

En M3 se establecieron los sensores, las transformaciones y la odometría continua; en M5 se estableció SLAM. Esta lección conecta esos resultados con la navegación: adquirir observaciones láser, construir y guardar un mapa, reiniciar, relocalizar con AMCL y, después, dejar que Nav2 planifique y controle el chasis.

Se proporcionan programas de simulación y resultados registrados. Los experimentos con el robot físico aún no han comenzado; sus tablas de registro siguen marcadas explícitamente como pendientes.

## Objetivos de aprendizaje y requisitos previos

- Distinguir entre SLAM, localización, planificación global y control local.
- Identificar el publicador único de cada enlace TF y diagnosticar errores de reloj y transformación.
- Completar el mapeo, el guardado, el reinicio, la relocalización y la navegación.
- Explicar la activación del ciclo de vida de Nav2 y la recuperación mediante árboles de comportamiento.
- Mantener separadas las coordenadas objetivo del mapa medido y del mapa de prueba.

| Requisito previo | Capacidad reutilizada |
| --- | --- |
| [M3.1 Integración de LiDAR](../M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing.md) | Formato de puntos, alcance, parámetros extrínsecos |
| [M3.4 EKF](../M03-LiDAR-and-Multi-Sensor-Fusion/3.4_EKF_and_State_Estimation.md) | Fusión de ruedas e IMU y odometría continua |
| [M5.1 Estimación del movimiento](../M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO.md) | VO/VIO/LIO, requisitos de entrada de Fast-LIO2, odometría continua |
| [M5.2 SLAM completo](../M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization.md) | Cierre de bucle, grafos de poses, optimización global del mapa |
| [M5.5 Gestión de mapas e interfaces de navegación](../M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface.md) | Capítulo reservado para la transición, con el texto de la lección pendiente; esta lección proporciona un flujo de trabajo 2D ejecutable |

Una hora de clase preparada abarca la arquitectura, una ejecución de mapeo y navegación, y la revisión. La descarga de dependencias y los ajustes repetidos deben realizarse antes de clase o como trabajo posterior.

## Parte A. Estimación de estado y navegación

### 6.1.1 Arquitectura

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/navigation_architecture.png" alt="Sensors, localization, costmaps, and Nav2" /></div>

*Figura 6.1-1: arquitectura del curso. SLAM y AMCL se ejecutan en fases separadas; solo uno controla `map → odom` a la vez.*

| Componente | Función | Implementación |
| --- | --- | --- |
| Estimación local | Pose y velocidad continuas | EKF de `robot_localization` → `/odom` |
| SLAM | Escaneo y odometría → mapa observado | SLAM Toolbox, solo mapeo |
| Servidor de mapas | Ocupación guardada → `/map` | `.yaml + .pgm` |
| AMCL | Mapa, escaneo y odometría → localización global | Publica `map → odom` |
| Servidor de planificación | Inicio, objetivo y mapa de costes global → ruta | A*, Dijkstra, Theta* |
| Servidor de control | Ruta, estado y mapa de costes local → velocidad | MPPI por defecto; DWB y RPP disponibles |
| Navegador BT | Organizar la planificación, el seguimiento y la recuperación | `NavigateToPose` y árbol de comportamiento |
| Gestor del ciclo de vida | Configuración, activación y estado | La navegación se activa tras las comprobaciones de localización |

Nav2 es un marco de navegación; Gazebo proporciona la simulación física. La descripción del robot, los sensores y los puentes requieren un trabajo de integración independiente. J501 es la plataforma informática, mientras que este curso modela un chasis concreto de tracción diferencial.

### 6.1.2 Marcos de referencia y tiempo

```text
map -- SLAM/AMCL --> odom -- EKF --> base_footprint -- URDF --> base_link --> laser_link
```

Si ${}^{A}T_B$ denota una transformación de B a A:

```math
{}^{map}T_{base}={}^{map}T_{odom}\,{}^{odom}T_{base}.
```

La odometría permanece localmente continua; la localización en el mapa puede corregir la deriva acumulada. SLAM/AMCL ajusta `map → odom` sin redefinir el marco de odometría a corto plazo.

Los puntos del sensor requieren parámetros extrínsecos calibrados:

```math
{}^{base}\mathbf p={}^{base}R_{laser}\,{}^{laser}\mathbf p+{}^{base}\mathbf t_{laser}.
```

Una transformación incorrecta introduce un sesgo en cada observación. Una discrepancia en las marcas de tiempo desalinea los escaneos durante el movimiento. Comprueba ambos aspectos antes de ajustar SLAM para compensar paredes distorsionadas.

### 6.1.3 EKF de ruedas e IMU

Para la tracción diferencial:

```math
x_{k+1}=x_k+v_k\cos\theta_k\Delta t,\quad
y_{k+1}=y_k+v_k\sin\theta_k\Delta t,\quad
\theta_{k+1}=\theta_k+\omega_k\Delta t.
```

El error de rumbo se acumula y produce un error de posición. Las ruedas locas simuladas y el deslizamiento de las ruedas también pueden alterar el rumbo calculado únicamente con los codificadores.

La [configuración del EKF](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/config/ekf.yaml) fusiona la velocidad de avance de las ruedas, una velocidad lateral nula y la velocidad angular Z de la IMU. Excluye la posición y la guiñada integradas a partir de las ruedas y la orientación absoluta de la IMU, evitando duplicar la información de origen y utilizar la inicialización del rumbo del mundo del simulador.

```math
P_k^-=F_kP_{k-1}F_k^T+Q_k,\qquad
K_k=P_k^-H_k^T(H_kP_k^-H_k^T+R_k)^{-1}.
```

Por defecto, `odometry_source:=ekf` convierte al EKF en el único publicador de `odom → base_footprint`. La TF sin procesar de las ruedas permanece en `/wheel/tf`, sin puente. `odometry_source:=wheel` es un modo de comparación explícito.

### 6.1.4 Relocalización con AMCL

AMCL aproxima la probabilidad de la pose mediante partículas. La odometría propaga las muestras; la concordancia entre el escaneo y el mapa modifica sus pesos:

```math
\overline{x}_k^{(i)}\sim p(x_k\mid x_{k-1}^{(i)},u_k),\qquad
w_k^{(i)}\propto p(z_k\mid\overline{x}_k^{(i)},m)w_{k-1}^{(i)}.
```

Normaliza y remuestrea. **2D Pose Estimate** proporciona una estimación inicial aproximada, no una prueba de que la localización haya tenido éxito.

El monitor del curso exige una desviación estándar de posición inferior a 0,20 m, una desviación estándar de guiñada inferior a 0,30 rad, al menos un 55 % de concordancia entre los extremos del escaneo y las celdas ocupadas, observaciones recientes y cinco actualizaciones distintas de AMCL que superen las comprobaciones. La TF se consulta en el momento de adquisición del escaneo. Solo entonces se activa la navegación.

Estos umbrales didácticos no pueden descartar una solución incorrecta de baja covarianza en un entorno simétrico. Verifica la geometría distintiva y las observaciones en lugar de omitir las comprobaciones.

### 6.1.5 Árbol de comportamiento y ciclo de vida

Los nodos del árbol de comportamiento devuelven `SUCCESS`, `FAILURE` o `RUNNING`. Las secuencias avanzan por los nodos hijos; los nodos de alternativa seleccionan opciones; los nodos de recuperación organizan los reintentos.

El [árbol del curso](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/behavior_trees/navigate.xml) selecciona el planificador y el controlador, calcula periódicamente una ruta y la sigue. Su `RateController hz="0.5"` limita la replanificación global a 0,5 Hz, a diferencia del controlador de 15 Hz. El lanzamiento sustituye el controlador predeterminado de la plantilla XML por el solicitado. La recuperación incluye borrar los mapas de costes, esperar, girar y retroceder; la disponibilidad de estas acciones no garantiza el éxito.

Los estados del ciclo de vida incluyen `unconfigured`, `inactive` y `active`. El mapeo no inicia ningún nodo de navegación de Nav2. En modo de navegación, los nodos sin configurar pueden estar esperando deliberadamente la relocalización.

## Parte B. Plataforma de simulación

### 6.1.6 Entorno y límites del sensor

| Elemento | Configuración de referencia |
| --- | --- |
| Sistema operativo / ROS | Ubuntu 22.04 / ROS 2 Humble |
| Simulador / navegación | Fortress 6.16.0 / Nav2 1.1.20 en las ejecuciones registradas |
| Chasis | Tracción diferencial derivada de STEP; huella conservadora de aproximadamente 0,49 × 0,49 m |
| LiDAR | `gpu_lidar` de Fortress, 720 × 32 rayos regulares, 10 Hz |
| Campo de visión | 360° horizontal, de −7° a 52° vertical |
| Alcance | Máximo del sensor: 12 m; ROI de procesamiento: 10 m |
| Mapeo | Corte por altura de la nube 3D → LaserScan → SLAM Toolbox |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/gazboo.png" alt="Actual Gazebo course world" /></div>

*Figura 6.1-2: las paredes, las puertas y las estanterías obligan a tomar un desvío entre el inicio y el objetivo.*

Mantén abierta esta interfaz de Gazebo para observar el movimiento físico del chasis, junto con los escaneos, mapas y rutas en RViz2. Usa el árbol de entidades para identificar paredes y estanterías. Durante el mapeo, observa cómo se amplía el mapa cuando el chasis atraviesa las puertas; durante la navegación, comprueba que siga los pasillos planificados. Mantén la simulación en marcha, ya que pausar Gazebo detiene el tiempo de simulación.

Este no es el simulador completo de MID-360. El [complemento de Livox](https://github.com/Livox-SDK/livox_laser_simulation/tree/main) proporcionado está destinado a ROS Melodic / Gazebo 9 y no puede cargarse directamente en Fortress. El curso aproxima su campo de visión, sin escaneo no repetitivo nativo, temporización por punto, corrección de distorsión ni ruido realista. `/livox/lidar` es `PointCloud2`, no `CustomMsg`.

Esta lección reutiliza los conceptos de odometría y temporización de M5.1 y los principios de mapeo y cierre de bucle de M5.2, e implementa el recorrido 2D ejecutable con SLAM Toolbox en Fortress. Migrar Fast-LIO2 de M5.1 también requiere verificar los tipos de puntos y su temporización, la sincronización de la IMU y los parámetros extrínsecos.

### 6.1.7 Archivos y fases

`docs/M06-Localization-Navigation-and-Path-Planning/modules/` contiene herramientas auxiliares de compilación y configuración, herramientas de lanzamiento para mapeo y navegación, la descripción del chasis y el paquete de navegación. Ese paquete contiene la configuración, los clientes de algoritmos, los árboles de comportamiento, la visualización y los registros de validación.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/mapping_workflow.png" alt="Mapping and relocalization phase flow" /></div>

*Figura 6.1-3: guardar un mapa no cambia el modo de lanzamiento en ejecución. Detén el mapeo antes de la localización.*

## Parte C. Flujo de trabajo ejecutable

Si ya dispones de un archivo bag de sensores sin procesar, sigue la [sección 0 del laboratorio de archivos bag](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md): pasa el directorio de tu archivo bag a `ros2 bag play "$BAG"` y ejecuta `replay.launch.py mode:=mapping` para realizar el mapeo sin conexión. No se necesita Gazebo ni `survey`. Las secciones 6.1.8–6.1.10 siguientes tratan la adquisición nueva en línea; la sección 5 del laboratorio de archivos bag proporciona comandos para guardar mapas sin conexión. Después, carga el mapa guardado para validar la navegación en simulación en vivo o con hardware.

### 6.1.8 Compilar e iniciar el mapeo

Detén las simulaciones anteriores del mismo dominio. Terminal A:

```bash
# Run from your course repository root / 在课程仓库根目录执行
./docs/M06-Localization-Navigation-and-Path-Planning/modules/build.sh
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_mapping.sh
```

Las dependencias que faltan se descargan y extraen en `build/m06_nav2_deps/` sin modificar la instalación del sistema. Las descargas iniciales requieren acceso a la red. Añade `headless:=true rviz:=false` para ejecutar solo el servidor.

El mundo de mapeo omite el cono; la navegación lo restituye como un obstáculo ausente del mapa guardado.

Terminal B:

```bash
# Run from your course repository root / 在课程仓库根目录执行
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
ros2 topic info /livox/lidar
ros2 topic info /wheel/odometry
ros2 topic info /imu/data
ros2 topic info /odom
ros2 topic info /scan
ros2 run tf2_ros tf2_echo odom base_footprint
```

Detén el comando continuo `tf2_echo` con Ctrl+C después de comprobarlo. Carga el entorno del espacio de trabajo en cada terminal de comandos.

### Grabar el bag de mapeo antes del recorrido

Sigue el [laboratorio de grabación](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md) para comprobar las entradas y la QoS. En una terminal C independiente, ejecuta:

```bash
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/record_bag.sh sim "$PWD/build/m06_sessions/mapping_sim_01/bag"
```

Confirma las suscripciones de entrada necesarias antes de ejecutar `survey` en B. Para el hardware, elige `real` con los controladores M3, en lugar de este lanzador de simulación.

### 6.1.9 Recorrido y cierre de bucle

```bash
ros2 run j501_navigation survey --output build/m06_results/survey.json
```

La ruta de 14 puntos de paso elegida manualmente cruza la puerta, cubre la región de destino y regresa hacia el inicio. El control utiliza la pose SLAM en línea y los escaneos en directo, no un mapa preexistente ni los datos reales del simulador. Es un recorrido didáctico, no una exploración autónoma.

Inspecciona el crecimiento del mapa, la continuidad de las paredes y el cierre de bucle. Las regiones grises desconocidas pueden estar ocultas o dentro de objetos; no las rellenes como espacio libre por motivos estéticos. Diagnostica la IMU, la odometría, TF y el tiempo de adquisición antes de cambiar los parámetros de correspondencia.

### 6.1.10 Guardar la ocupación y el grafo de poses

Mantén A en ejecución y detén el robot. En B:

```bash
ros2 run j501_navigation save_map --output build/m06_maps/office
```

| Salida | Propósito |
| --- | --- |
| `office.pgm`, `office.yaml` | Ocupación observada para Map Server, AMCL y Nav2 |
| `office_posegraph.posegraph`, `.data` | Estado SLAM serializado |
| `office.metadata.json` | Relación entre marcos de simulación, solo para evaluación |

La herramienta guarda `/map` en directo y solicita la serialización de SLAM; no rasteriza el YAML de la escena como sustituto del mapeo. Al compartir los resultados, copia las salidas de `build/m06_maps/` a un directorio persistente de tu elección. Guarda antes de detener SLAM.

Después de guardar, pulsa Ctrl+C en C y espera a que termine la grabación; luego ejecuta `ros2 bag info build/m06_sessions/mapping_sim_01/bag`. Comprueba que los recuentos de entradas de odometría, IMU, LiDAR y TF estática sean distintos de cero y que cubran todo el recorrido. Archiva los parámetros, el mapa y el grafo de poses antes de reiniciar la simulación.

### 6.1.11 Reiniciar y relocalizar

Pulsa Ctrl+C en la terminal A y luego:

```bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_navigation.sh
```

Por defecto se lee `build/m06_maps/office.yaml`; no se sustituye silenciosamente un mapa ausente. Para usar otro mapa medido existente:

```bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_navigation.sh map:="$PWD/build/m06_maps/ekf/office.yaml"
```

Esa ruta solo existe en las máquinas donde se guardó el mapa EKF. En un clon recién creado se debe realizar el flujo de mapeo de esta lección.

En C, inicia un nuevo bag de navegación y confirma las entradas antes de relocalizar en B:

```bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/record_bag.sh sim "$PWD/build/m06_sessions/navigation_sim_01/bag"
```

En B:

```bash
ros2 run j501_navigation relocalize --pose 0 0 0 \
  --output build/m06_results/relocalization.json
```

Espera a que aparezca `"succeeded": true`. Una alternativa es usar **2D Pose Estimate** de RViz junto con una rotación lenta. `relocalize --global` solicita la inicialización global, pero no garantiza la convergencia.

```bash
ros2 topic echo /localization/metrics --once
ros2 topic echo /localization_ready --once
ros2 lifecycle get /bt_navigator
```

La navegación debería pasar a `active`. No la actives manualmente para eludir un fallo de localización.

### 6.1.12 Navegar y exportar una figura

```bash
ros2 run j501_navigation global_plan --planner astar --goal 9 5.7 0
ros2 run j501_navigation navigate --planner astar --controller MPPI \
  --goal 9 5.7 0 --output build/m06_results/mapped_navigation.json
```

El destino en el mapa del primer escaneo es aproximadamente `(9,5.7)`, frente a `(4.5,2.7)` en el escenario de prueba. Su relación es:

```math
\mathbf p_{world}=R(\theta_0)\mathbf p_{map}+\mathbf t_0.
```

El recorrido comienza cerca de la traslación del mundo `(-4.5,-3)`. Si cambia la pose o la orientación del primer escaneo, es necesario volver a seleccionar los destinos en RViz.

La vista predeterminada del algoritmo muestra la referencia inicial en verde, la trayectoria localizada en azul y los puntos y cuadros de LiDAR. Después de la navegación, mantén A en ejecución:

```bash
ros2 service call /algorithm_view/save std_srvs/srv/Trigger '{}'
```

Las salidas son `build/m06_results/algorithm_view.png` y `.json`. La traza representa la localización estimada; los puntos y cuadros corresponden a un fotograma de detección con marca de tiempo.

Después de la navegación, detén el movimiento, guarda la figura y luego cierra e inspecciona `navigation_sim_01/bag` de C. Entrega ambos informes de información de los bags y la configuración. El archivo `replay.launch.py` del laboratorio compartido vuelve a calcular EKF, la detección y SLAM a partir de las entradas de mapeo sin procesar, sin Gazebo.

## Parte D. Resultados y solución de problemas

### 6.1.13 Interpretar las evidencias

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/mapping_drift_comparison.png" alt="Encoder-only and EKF measured maps" /></div>

*Figura 6.1-4: ejecuciones medidas por separado. EKF mejoró la estimación previa del giro y redujo las paredes inclinadas o duplicadas.*

El [registro de mapeo con EKF](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/ekf_mapping/environment.json) indica que el percentil 95 de la distancia de las celdas ocupadas a las superficies conocidas de la escena disminuyó de aproximadamente 0,400 m a 0,075 m. Esta métrica unidireccional calculada sin conexión no mide la cobertura de las áreas desconocidas ni la precisión de la pose durante todo el recorrido. La geometría de la escena nunca se utiliza como entrada para SLAM ni EKF.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/lidar_workflow.png" alt="Recorded mapping-to-navigation workflow" /></div>

*Figura 6.1-5: una ejecución anterior registrada del flujo de procesamiento. Las distintas versiones del mapa y de la configuración deben conservar sus propias mediciones.*

Los registros de [relocalización con EKF](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/ekf_mapping/relocalization.json) y [navegación](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/ekf_mapping/navigation.json) proporcionan el estado, los errores y las distancias de separación muestreadas. La ausencia de muestras de contacto no demuestra la seguridad continua ni constituye una aceptación del hardware.

### 6.1.14 Solución de problemas

| Síntoma | Primera comprobación | Respuesta |
| --- | --- | --- |
| No hay navegador, pero SLAM está presente | ¿Sigue en modo de mapeo? | Guarda, detén el mapeo e inicia la navegación |
| Navegador sin configurar | Estimación inicial y comprobaciones de AMCL | Relocaliza e inspecciona las métricas |
| `actual_trajectory_map: null` | Metadatos y modo de evaluación | No demuestra que la localización sea válida |
| Paredes inclinadas o duplicadas | IMU, odometría, TF y marcas de tiempo | Restablece la configuración de referencia de EKF y vuelve a mapear |
| Destino fuera del mapa | Coordenadas del escenario de prueba y medidas mezcladas | Selecciona el destino en el mapa actual |
| No se ha cargado el mapa nuevo | Ruta absoluta del mapa y hora de guardado | Reinicia con `map:=` explícito |
| Falta la traza azul | Nuevo lanzamiento, localización y movimiento | Inspecciona `/lab/estimated_path` |

### 6.1.15 Ejercicios y tareas pendientes de hardware

Dibuja el árbol TF con publicadores únicos; inspecciona el estado del planificador antes de la localización; guarda tu propio mapa y configuración; compara dos estimaciones iniciales; prueba tres destinos alcanzables y registra los resultados medidos o «no probado». Explica el marco de referencia y los límites de cada métrica de error.

| Registro de hardware | Estado |
| --- | --- |
| Controlador del chasis, LiDAR, parámetros extrínsecos | Calibración pendiente |
| Covarianza de ruedas e IMU y EKF | Adquisición pendiente |
| Mapa del lugar y relocalización | Mapeo pendiente |
| Trayectoria, parada y error del punto final | Pruebas a baja velocidad pendientes |
| Fotos, vídeo y fallos | Añadir después de los experimentos |

En el hardware, desactiva el tiempo de simulación, reutiliza las entradas de M3, evita duplicar TF y calibra la huella, la velocidad, la distancia de frenado y el tiempo de espera de los comandos antes de navegar.

## Referencias

- [Conceptos de Nav2](https://docs.nav2.org/rolling/getting_started/navigation_concepts/): comprueba la compatibilidad con Humble.
- [Puesta en marcha de Nav2 Humble](https://github.com/ros-navigation/navigation2/tree/humble/nav2_bringup)
- [SLAM Toolbox](https://github.com/SteveMacenski/slam_toolbox)
- [robot_localization](https://docs.ros.org/en/humble/p/robot_localization/)
- [Requisitos de simulación de Livox](https://github.com/Livox-SDK/livox_laser_simulation/tree/main)

---

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diferentes tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender distintas preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
