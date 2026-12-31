---
title: "Colaboración multirrobot y navegación en formación en Jetson"
description: "Curso integral de robótica móvil: 6.4 Colaboración multirrobot y navegación en formación"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_multi_robot_collaboration_formation_navigation
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 6.4 Colaboración multirrobot y navegación en formación

[Anterior: evasión de obstáculos](/es/jetson_mobile_robot_dynamic_obstacle_avoidance_pedestrian_prediction) | [Descripción general de M6](/es/jetson_mobile_robot_m_localization_navigation_and_path_planning_overview)

Los sistemas multirrobot añaden comunicación, coordenadas compartidas, asignación de tareas y gestión local de fallos a la navegación de un solo robot. Esta lección utiliza la geometría líder-seguidor para establecer esos fundamentos.

Se proporcionan instrucciones de comunicación y un programa sin conexión para calcular objetivos de formación. **Todavía no se proporciona ningún lanzamiento de formación con dos J501/Fortress, coordinador en línea ni resultado validado de navegación con dos robots.** La integración descrita a continuación es un plan de diseño, no evidencia obtenida mediante mediciones.

## Objetivos y preparación

Verificar la comunicación y la QoS de los tópicos DDS; distinguir los espacios de nombres de los identificadores de marcos TF; calcular los objetivos del seguidor en un mapa compartido; comparar métodos de formación; diseñar el comportamiento ante estados desactualizados y cancelaciones.

Requisito previo: localización y navegación de 6.1. Las ampliaciones de seguimiento reutilizan M4.2; la evasión local reutiliza 6.3. Una hora de clase cubre los principios, la comunicación y la geometría; la integración de dos robots se aborda más adelante.

Utiliza dos ordenadores con entornos ROS 2 compatibles. Las pruebas físicas posteriores requieren dos sistemas J501, chasis y sensores. Dos terminales en un mismo equipo demuestran la comunicación entre procesos, pero no establecen la conectividad entre máquinas.

## Parte A. Comunicación y marcos de referencia

### 6.4.1 Descubrimiento y datos

DDS descubre participantes y empareja tópicos, tipos y QoS. El descubrimiento no garantiza que todas las rutas de datos funcionen: los cortafuegos, el aislamiento, los tipos y las políticas de fiabilidad aún pueden impedir la recepción.

| Ajuste | Significado | Limitación |
| --- | --- | --- |
| `ROS_DOMAIN_ID` | Partición del dominio de descubrimiento | No alinea mapas ni garantiza la conectividad de red |
| `ROS_LOCALHOST_ONLY` | Restricción al equipo local | El funcionamiento entre máquinas requiere `0` |
| RMW | Implementación de ROS/DDS | La configuración del servidor de descubrimiento depende de la implementación |
| Fiabilidad/durabilidad | Políticas de entrega e historial | El mismo nombre de tópico no garantiza la compatibilidad |
| Espacio de nombres | Nomenclatura de nodos, tópicos y acciones | No reescribe el `frame_id` del mensaje |

Comienza con multidifusión en una red pequeña. El servidor de descubrimiento de Fast DDS es opcional cuando la multidifusión está restringida o es necesario escalar el descubrimiento. No retransmite todos los datos de usuario de navegación ni sincroniza los relojes.

### 6.4.2 Misión centralizada, control local

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/multi_robot.png" alt="Multi-robot architecture design" /></div>

*Figura 6.4-1: coordinación propuesta. Cada robot conserva la localización, Nav2 y la gestión local de fallos. Esta no es una captura de resultados de dos robots.*

Un coordinador asigna objetivos; cada robot conserva la odometría, la detección, el control y la detención por tiempo de espera. Enviar poses y estados suele ser más fácil de validar que intercambiar nubes de puntos completas. Las nubes compartidas requieren una evaluación independiente del ancho de banda, el tiempo, la compresión y las pérdidas.

### 6.4.3 El espacio de nombres no aísla TF

Dos publicadores de `odom → base_footprint` en tópicos TF compartidos entran en conflicto aunque los nombres de los nodos utilicen `/robot1` y `/robot2`.

| Enfoque | Configuración | Coordinador |
| --- | --- | --- |
| Tópicos TF privados | Reasignar `/tf` y `/tf_static` para cada robot | Mantener búferes separados |
| Marcos únicos | Usar `robot1/odom`, `robot1/base_footprint`, etc. | Leer un árbol compartido con prefijos coherentes |

URDF, AMCL, los mapas de costes y las cabeceras de los sensores deben coincidir. La simulación actual de un solo robot utiliza tópicos absolutos y un nombre de modelo fijo; añadir `namespace:=robot2` no es suficiente.

### 6.4.4 Mapa compartido

```math
{}^{map}T_{base_1}={}^{map}T_{odom_1}\,{}^{odom_1}T_{base_1},\qquad
{}^{map}T_{base_2}={}^{map}T_{odom_2}\,{}^{odom_2}T_{base_2}.
```

Cada robot se relocaliza de forma independiente. Verifica la imagen, el origen, la orientación, la resolución y el marco de referencia. Los mapas independientes requieren una transformación explícita entre mapas y su incertidumbre; dos orígenes `(0,0)` no son automáticamente el mismo lugar.

## Parte B. Geometría de formación

### 6.4.5 Métodos de formación

| Método | Idea | Compensación |
| --- | --- | --- |
| Líder-seguidor | Mantener la pose relativa | La latencia del estado del líder se propaga |
| Estructura virtual | Tratar la formación como un cuerpo rígido | La geometría puede ser inviable en pasillos |
| Basado en comportamientos | Combinar seguimiento, separación y evasión | Ponderación, oscilación y verificación |

Aquí solo se puede ejecutar el cálculo geométrico del objetivo líder-seguidor.

### 6.4.6 Transformar un desplazamiento

La pose del líder es $(x_L,y_L,\theta_L)$ en un mapa compartido. El desplazamiento deseado $[\Delta x,\Delta y]^T$ está en el marco del cuerpo del líder:

```math
\begin{bmatrix}
x_{F}^{\star} \\
y_{F}^{\star}
\end{bmatrix}
=
\begin{bmatrix}
x_{L} \\
y_{L}
\end{bmatrix}
+
\begin{bmatrix}
\cos\theta_{L} & -\sin\theta_{L} \\
\sin\theta_{L} & \cos\theta_{L}
\end{bmatrix}
\begin{bmatrix}
\Delta x \\
\Delta y
\end{bmatrix}.
```

Una distancia de seguimiento $d$ por detrás significa $\Delta x=-d,\Delta y=0$:

```math
x_{F}^{\star}=x_{L}-d\cos\theta_{L},\qquad
y_{F}^{\star}=y_{L}-d\sin\theta_{L}.
```

Una orientación objetivo sencilla es $\theta_{F}^{\star}=\theta_{L}$. Este cálculo no controla la velocidad ni comprueba si el objetivo está libre.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/formation_geometry.png" alt="Formation geometry illustration" /></div>

*Figura 6.4-2: el desplazamiento deseado gira con el líder, en lugar de restar siempre la distancia a lo largo del eje X del mapa.*

### 6.4.7 Error y retardo

```math
\mathbf e=R(\theta_L)^T(\mathbf p_F-\mathbf p_L)-\Delta\mathbf p.
```

Registra los errores longitudinales y laterales, no solo la distancia entre robots. El retardo $\tau$ introduce un desfase aproximado de posición de $`\lVert\mathbf{v}_{L}\rVert_{2}\tau`$, sin tener en cuenta los giros ni la aceleración.

Un coordinador en línea debe actualizar los objetivos mediante umbrales de desplazamiento, ángulo y tiempo, en lugar de cancelarlos y volver a emitirlos en cada fotograma del sensor. Define la confirmación de cancelación, la gestión de objetivos inalcanzables y el comportamiento de espera.

### 6.4.8 La evasión puede deformar la formación

El punto situado detrás de un líder que gira puede quedar dentro de una pared. La geometría del objetivo no resuelve la evasión de colisiones entre robots. Cada seguidor conserva sus capacidades de detección y control, y puede detenerse o cambiar de formación en pasillos estrechos.

```mermaid
stateDiagram-v2
  [*] --> WaitForState
  WaitForState --> Following: Localization and leader state valid
  Following --> Hold: Unreachable goal or insufficient separation
  Following --> Lost: Leader state stale
  Hold --> Following: Conditions revalidated
  Lost --> WaitForState: Cancel goal and request stop
```

Este es un diseño de coordinador pendiente. Un único mensaje de velocidad cero no puede garantizar por sí solo que el robot permanezca detenido mientras otros publicadores o controladores sigan activos; incluye arbitraje, cancelación y tiempo de espera del controlador.

## Parte C. Ejercicios de comunicación y geometría

### 6.4.9 Tópicos básicos entre máquinas

Direcciones de ejemplo: A `192.168.10.10`, B `192.168.10.11`. Sustitúyelas por direcciones reales accesibles. Desde B:

```bash
ping -c 3 192.168.10.10
```

La conectividad ICMP no garantiza el funcionamiento de DDS. En la terminal de cada máquina:

```bash
source /opt/ros/humble/setup.bash
export ROS_DOMAIN_ID=42
export ROS_LOCALHOST_ONLY=0
export RMW_IMPLEMENTATION=rmw_fastrtps_cpp
```

Ambas necesitan `demo_nodes_cpp` y `rmw_fastrtps_cpp`. Compruébalo con `ros2 pkg prefix demo_nodes_cpp`; instala los paquetes Humble correspondientes si faltan.

Antes de iniciar el emisor, configura C con el mismo dominio, RMW y red que ambas máquinas y registra el tópico de comunicación utilizando la hora del sistema:

```bash
mkdir -p build/m06_sessions
ros2 bag record -s sqlite3 -o build/m06_sessions/dds_status_01 /robot1/status
```

El grabador espera a que se descubra el tópico. Inicia el publicador y el receptor indicados a continuación y, después, confirma la suscripción de grabación y la recepción continua de mensajes. Luego detén el grabador con Ctrl+C e inspecciona el número de mensajes con `ros2 bag info build/m06_sessions/dds_status_01`. El trabajo futuro con dos robots requiere sensores y TF con espacios de nombres explícitos, así como registros de sincronización; la herramienta auxiliar para un solo robot no adapta estas interfaces automáticamente. Consulta el [laboratorio de grabación](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md). El cálculo geométrico sin conexión no necesita ninguna grabación.

A publica:

```bash
ros2 run demo_nodes_cpp talker --ros-args \
  -r __ns:=/robot1 -r chatter:=status
```

B recibe:

```bash
ros2 run demo_nodes_cpp listener --ros-args \
  -r __ns:=/robot2 -r chatter:=/robot1/status
```

B debería mostrar continuamente las cadenas de A. Esto solo prueba la comunicación, no TF ni la navegación. En otra terminal configurada de forma idéntica:

```bash
ros2 topic info /robot1/status --verbose
ros2 node list
```

Si los resultados del grafo en la CLI siguen desactualizados después de cambiar las variables de entorno, detén el `ros2 daemon` local y vuelve a intentarlo. Distingue la información del grafo almacenada en caché de la recepción real.

### 6.4.10 Servidor de descubrimiento opcional de Fast DDS

Completa primero el descubrimiento básico y detén el emisor y el receptor. Comprueba `command -v fastdds`; instala y configura una CLI compatible antes de este experimento opcional.

En A:

```bash
fastdds discovery -i 0 -l 192.168.10.10 -p 11811
```

En ambas terminales de nodos ROS:

```bash
export ROS_DISCOVERY_SERVER=192.168.10.10:11811
```

Repite la prueba del emisor y el receptor. Las terminales de diagnóstico requieren una configuración coherente de descubrimiento y RMW; la visibilidad completa del grafo y la configuración de Super Client dependen de la versión de Fast DDS.

Aquí no se presenta ningún registro de red entre dos máquinas. Registra el tiempo de descubrimiento, la continuidad de la recepción, el comportamiento de reconexión y el entorno.

### 6.4.11 Programa de objetivos sin conexión

[formation_goal.py](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/6.4_Multi-Robot_Collaboration_and_Formation_Navigation/code/formation_goal.py) no publica mensajes ROS ni mueve ningún robot:

```bash
# Run from your course repository root / 在课程仓库根目录执行
/usr/bin/python3 docs/M06-Localization-Navigation-and-Path-Planning/6.4_Multi-Robot_Collaboration_and_Formation_Navigation/code/formation_goal.py \
  --leader 2 3 1.5707963267948966 --offset -1 0
```

Para el líder en `(2,3)` orientado en la dirección +Y del mapa, el objetivo es aproximadamente `(2,2)` con una guiñada de `1.5708 rad`. Repite la prueba con guiñadas de `0`, `π/2`, `π` y `−π/2`; después, prueba desplazamientos laterales positivos y negativos usando la convención de ROS: x hacia delante e y hacia la izquierda.

## Parte D. Integración y aceptación pendientes

### 6.4.12 Plan de simulación de dos robots

1. Parametriza los nombres de los modelos, los tópicos de comandos, odometría y sensores, y los puentes.
2. Ejecuta instancias independientes de EKF, AMCL y Nav2 con un esquema completo de aislamiento de TF.
3. Relocaliza y prueba cada robot de forma independiente en el mapa común.
4. Envía la pose y el estado del líder con marca de tiempo a un coordinador.
5. Valida las actualizaciones, cancelaciones y fallos de `NavigateToPose` del seguidor.
6. Añade comprobaciones de alcanzabilidad, supervisores de estado obsoleto y arbitraje de parada local.
7. Solo entonces prueba los casos de trayectos rectos, giros, pasos estrechos, obstáculos y desconexiones.

El ejemplo de varios TurtleBot3 de Humble ilustra los espacios de nombres, pero su lanzamiento para Classic no es una implementación de dos J501 en Fortress. No sustituyas esta adaptación por dos lanzamientos de un solo robot con nombres fijos.

### 6.4.13 Registros y apartados reservados para hardware

| Elemento | Evidencia | Estado |
| --- | --- | --- |
| Geometría del objetivo sin conexión | Comando y valores esperados | Programa proporcionado |
| DDS entre máquinas | Registros de entorno, IP y recepción | Instrucciones proporcionadas; medición pendiente |
| TF/localización común | Dos árboles TF y comprobaciones del mapa y la pose inicial | Integración pendiente |
| Errores de formación y giro | Dos trayectorias, error longitudinal y lateral, retardo | Simulación pendiente |
| Pérdida de comunicación | Tiempo de espera, cancelación y tiempo de parada | Pendiente |
| Imágenes/vídeo de dos J501 | Hardware, ubicación y configuración | No iniciado |

Presenta una arquitectura de comunicación y TF, comprobaciones geométricas y observaciones sobre la comunicación. Deja en blanco los resultados de formación física hasta que se midan; una demostración con un cono y un solo robot no constituye evidencia de dos robots.

## Referencias

- [Entorno de ROS 2 Humble](https://docs.ros.org/en/humble/Tutorials/Beginner-CLI-Tools/Configuring-ROS2-Environment.html)
- [Tutorial del servidor de descubrimiento](https://docs.ros.org/en/humble/Tutorials/Advanced/Discovery-Server/Discovery-Server.html)
- [Código fuente multirrobot de Humble](https://github.com/ros-navigation/navigation2/blob/humble/nav2_bringup/launch/cloned_multi_tb3_simulation_launch.py)
- [Paquete del chasis del curso](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_chassis_description/README.md)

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
