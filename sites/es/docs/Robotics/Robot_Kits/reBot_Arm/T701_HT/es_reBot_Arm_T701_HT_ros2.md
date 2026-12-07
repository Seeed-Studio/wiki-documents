---
title: SDK de ROS 2 para reBot Arm T701 HT
sidebar_label: SDK de ROS 2
toc_max_heading_level: 2
description: Instala el SDK de ROS 2 para T701-HT en Ubuntu 22.04 con ROS 2 Humble, utiliza RViz2 y ejemplos de simulación cinemática o hardware, y controla los brazos mediante tópicos, servicios y una acción de trayectoria.
keywords:
  - reBot
  - T701 HT
  - ROS 2
  - Humble
  - RViz2
  - QP IK
slug: /rebot_t701_ht_ros2
image: https://raw.githubusercontent.com/Welt-liu/T701_ROS2_SDK/main/assets/docs/rviz_overview.png
translation:
  skip: [zh-CN]
last_update:
  date: 12/03/2026
  author: liujunjie
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# SDK de ROS 2 para reBot Arm T701 HT

<div className="rebot-page">

<div align="center">
  <img
    width={800}
    height={586}
    style={{ height: 'auto', aspectRatio: '800 / 586', objectFit: 'contain', backgroundColor: '#000' }}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp"
    alt="reBot Arm T701 HT bimanual robot"
  />
</div>

<GitHubStarButton
  owner="Welt-liu"
  repo="T701_ROS2_SDK"
  fallbackCount={0}
  ariaLabel="Star T701-HT ROS 2 SDK on GitHub"
/>

El SDK de ROS 2 para T701-HT proporciona control de articulaciones, trayectorias multipunto, cinemática inversa QP, control de la pinza, retorno a cero y frenado por amortiguación. Comienza con RViz2 y los ejemplos sin conectar un robot; después, cambia al hardware y envía comandos desde tus propios nodos de ROS 2.

El [repositorio del SDK](https://github.com/Welt-liu/T701_ROS2_SDK) incluye el código fuente, el modelo, paquetes wheel de dependencias y archivos README en chino e inglés. Ejecuta todos los comandos de esta página desde el **directorio raíz de `T701_ROS2_SDK`** que contiene `start.sh`.

:::note[Instalación independiente del SDK de Python]

Este capítulo utiliza Python 3.10 del sistema y el entorno `.venv` del SDK; no necesitas activar el entorno Conda `t701-ht` de la guía de inicio rápido. Ejecuta solo un SDK a la vez con una placa de comunicación. Las páginas existentes de [Pinocchio](https://wiki.seeedstudio.com/es/rebot_t701_ht_pinocchio/) y [teleoperación por VR](https://wiki.seeedstudio.com/es/rebot_t701_ht_vr/) describen ejemplos del SDK de Python. Este paquete de ROS 2 no incluye un receptor de entrada de VR, MoveIt, un complemento `ros2_control` ni simulación física de Gazebo.

:::

<section className="section-card">

## Instalación y compilación

### Instalar las dependencias del sistema

| Elemento del entorno | Requisito |
| --- | --- |
| Sistema operativo | Ubuntu 22.04 |
| Versión de ROS | ROS 2 Humble |
| Python | Python 3.10 del sistema con el entorno `.venv` del SDK |
| Arquitectura del procesador | Linux x86_64 o ARM64 |
| Bibliotecas de modelos y numéricas | Pinocchio y FCL de apt, además de NumPy 1.x; necesarias tanto para la simulación como para el hardware |

Configura el repositorio de ROS siguiendo las [instrucciones oficiales de instalación de ROS 2 Humble](https://docs.ros.org/en/humble/Installation/Ubuntu-Install-Debs.html) y, a continuación, instala las dependencias:

```bash
sudo apt update
sudo apt install python3-venv python3-pip python3-pytest \
  python3-colcon-common-extensions python3-numpy python3-scipy python3-yaml \
  python3-jinja2 python3-joblib \
  ros-humble-desktop ros-humble-control-msgs ros-humble-diagnostic-msgs \
  ros-humble-pinocchio ros-humble-hpp-fcl
```

Pinocchio y FCL proporcionan cinemática, cálculo de gravedad y comprobaciones de colisiones de mallas. Tanto la simulación como el hardware las necesitan. Utiliza las bibliotecas de modelos de apt y NumPy 1.x descritas aquí en lugar de reutilizar el entorno Conda del SDK de Python.

### Obtener el SDK

```bash
git clone https://github.com/Welt-liu/T701_ROS2_SDK.git
cd T701_ROS2_SDK
```

### Crear el entorno y compilar

```bash
python3.10 -m venv --system-site-packages .venv
.venv/bin/python -m pip install \
  'numpy>=1.23,<2' 'scipy>=1.9,<2' 'PyYAML>=6,<7' 'osqp>=1,<2' pytest
./build.sh
```

`build.sh` y `start.sh` cargan ROS 2 Humble y este espacio de trabajo. Después de la configuración inicial, utiliza `start.sh` para el funcionamiento diario. Vuelve a crear `.venv` y compila de nuevo después de mover el directorio o copiarlo a otro equipo. La simulación no necesita el SDK del motor; consulta la pestaña **Conectar el hardware** a continuación para instalarlo.

</section>

<section className="section-card">

## Elegir un modo de ejecución

| Comparación | Simulación `sim` | Hardware `real` |
| --- | --- | --- |
| Conexión del robot | No se necesita un robot ni una placa de comunicación | Enciende el robot y conecta la placa de comunicación |
| SDK del motor | No es necesario | Instala el paquete wheel correspondiente a la arquitectura de tu equipo |
| Movimiento habilitado al inicio | Habilitado automáticamente | Deshabilitado de forma predeterminada; comprueba la retroalimentación antes de habilitarlo |
| Dominio de comunicación predeterminado | `20` | `21` |

Abre dos terminales: **mantén el controlador en ejecución en la terminal A y ejecuta los ejemplos en la terminal B**. Ambas terminales deben estar en el directorio raíz del SDK y utilizar el mismo prefijo `sim` o `real`. Elige los ejemplos que necesites y ejecútalos de uno en uno.

<Tabs defaultValue="sim" groupId="t701-ros2-mode">
<TabItem value="sim" label="Simulación y RViz2">

No es necesario conectar un robot. La simulación actualiza los estados de las articulaciones a partir de los comandos para visualizar el modelo y practicar con la interfaz de ROS. No simula la dinámica, el contacto ni la caída por gravedad.

### Terminal A: iniciar la simulación

```bash
./start.sh sim arms:=dual
```

Mantén esta terminal en ejecución. Establece Fixed Frame de RViz2 en `base_link`; el modelo debería actualizarse durante los ejemplos. Para utilizar un solo brazo, cierra el controlador actual y sustituye `arms:=dual` por `arms:=left` o `arms:=right`.

La simulación de dos brazos utiliza `T701-HT-gripper.urdf` de forma predeterminada para mostrar el movimiento de los dedos. La simulación de un solo brazo utiliza el modelo original de forma predeterminada; añade `gripper_model:=true` para habilitar los dedos móviles, por ejemplo, `./start.sh sim arms:=left gripper_model:=true`. Utiliza `gripper_model:=false` para seleccionar el modelo original.

### Terminal B: leer el estado

```bash
./start.sh sim demo --mode state --duration 5
```

Lee una vez la posición, la velocidad y el par de las articulaciones, así como la pose de la herramienta izquierda:

```bash
./start.sh sim topic echo /t701_ht/motor_states --once
./start.sh sim topic echo /t701_ht/left_tool_pose --once
```

### Terminal B: ejecutar ejemplos de movimiento

| Ejemplo | Comportamiento esperado | Parámetros y selección de brazos |
| --- | --- | --- |
| Movimiento de articulaciones | J1 de cada brazo seleccionado se mueve hacia delante y hacia atrás desde su posición actual | Amplitud de `0.10 rad` durante `5 s` |
| Trayectoria multipunto | Ejecuta cuatro segmentos pequeños de trayectoria desde la posición actual | Tiempo de movimiento de `8 s` |
| Cinemática inversa QP | Genera un objetivo cercano para la herramienta a partir de la pose actual, lo resuelve y comprueba la llegada medida | El ejemplo utiliza el brazo izquierdo; utiliza `--side right` con el brazo derecho o ambos brazos seleccionados por el controlador |
| Control de la pinza | Establece un objetivo para el motor de la pinza; el modelo de dedos móviles muestra la apertura y el cierre en RViz2 | Objetivo izquierdo de `0.4 rad`, observado durante `5 s` de forma predeterminada; utiliza `--side right` para la pinza derecha |

Cada bloque de comandos siguiente ejecuta un ejemplo.

**Movimiento de articulaciones**

```bash
./start.sh sim demo --mode enable
./start.sh sim demo --mode joint --duration 5 --amplitude 0.10
```

**Trayectoria multipunto**

```bash
./start.sh sim demo --mode enable
./start.sh sim demo --mode trajectory --duration 8 --amplitude 0.10
```

**Cinemática inversa QP**

```bash
./start.sh sim demo --mode enable
./start.sh sim demo --mode ik --side left
```

**Control de la pinza**

:::info[Visualización de los dedos y alcance de la simulación]

La simulación de dos brazos muestra el movimiento de los dedos en RViz2 de forma predeterminada. Las posiciones de las articulaciones de los dedos también están disponibles en `/joint_states`. La visualización asigna linealmente ángulos del motor de la pinza de `0–2.2 rad` a un recorrido de `0–50 mm` por dedo; utiliza `--gripper 2.2` para mostrar la apertura completa. Los cuatro dedos móviles son solo para visualización y se excluyen de las comprobaciones de colisiones. La simulación no modela el contacto ni el agarre, por lo que no puede verificar el rendimiento real del agarre.

:::

```bash
./start.sh sim demo --mode enable
./start.sh sim demo --mode gripper --side left --gripper 0.4
```

El ejemplo de la pinza observa el estado durante 5 segundos de forma predeterminada antes de solicitar el retorno a cero; utiliza `--duration` para cambiar el tiempo de observación. Estos ejemplos de movimiento devuelven a cero las siete articulaciones y la pinza de cada brazo seleccionado por el controlador y, después, aplican el frenado por amortiguación. Habilita el control antes de cada nuevo ejemplo. Los valores de `--duration` para articulaciones y trayectorias excluyen el tiempo final de retorno a cero.

### Terminal B: volver a cero y detener

Para solicitar un retorno a cero independiente:

```bash
./start.sh sim demo --mode enable
./start.sh sim demo --mode home
```

Para detener inmediatamente el movimiento simulado y deshabilitar el control:

```bash
./start.sh sim demo --mode stop
```

</TabItem>
<TabItem value="real" label="Conectar el hardware">

Sigue la [guía de inicio rápido](https://wiki.seeedstudio.com/es/rebot_t701_ht_getting_started/) para montar y encender el robot y verificar sus posiciones cero. Este capítulo utiliza el directorio y la configuración independientes del SDK de ROS 2.

:::warning[Primera ejecución con hardware]

Asegura el robot, retira cualquier carga y despeja su rango de movimiento y la trayectoria de retorno a cero. Comienza con un brazo y supervisa la ejecución. Comprueba la retroalimentación después de iniciar el controlador y antes de habilitar el movimiento.

:::

### Instalar el SDK del motor

Elige un comando para la arquitectura de tu equipo. Instálalo una sola vez.

Linux x86_64, Python 3.10:

```bash
.venv/bin/python -m pip install hardware_wheels/hightorque_robot-1.2.0-cp310-cp310-linux_x86_64.whl
```

Linux ARM64, Python 3.10:

```bash
.venv/bin/python -m pip install hardware_wheels/hightorque_robot-1.0.0-cp310-cp310-linux_aarch64.whl
```

### Comprobar el cableado y los puertos serie

| Conexión | Puerto |
| --- | --- |
| Brazo izquierdo | CAN1 en la placa de comunicación |
| Brazo derecho | CAN2 en la placa de comunicación |
| Equipo | Conexión USB a la placa de comunicación |

Comprueba la identidad USB de la placa y establece `board_serial` en `src/t701_ht_description/config/serial_binding.yaml` con su número de serie real. El controlador identifica los puertos mediante la identidad de la placa, por lo que los cambios en la enumeración ACM no requieren cambios manuales de configuración.

```bash
ls -l /dev/serial/by-id/
ls -l /dev/ttyACM*
id -nG
```

Si tu usuario no pertenece al grupo `dialout`, ejecuta el siguiente comando, cierra la sesión del escritorio y vuelve a iniciarla:

```bash
sudo usermod -aG dialout "$USER"
```

### Terminal A: iniciar el controlador de hardware

Utiliza el brazo izquierdo para la primera ejecución:

```bash
./start.sh real arms:=left
```

Utiliza `arms:=right` para el brazo derecho o `arms:=dual` para ambos. Cierra el controlador actual antes de cambiar la selección de brazos. Al iniciarse, el controlador lee la retroalimentación con el movimiento deshabilitado de forma predeterminada; mantén la terminal A en ejecución.

El hardware utiliza `T701-HT-gripper.urdf` de forma predeterminada. RViz2 estima el recorrido de los dedos a partir de la retroalimentación del motor de la pinza mediante una correspondencia de visualización sin calibrar; no es una medición de la anchura de apertura física. Añade `gripper_model:=false` al comando de inicio para seleccionar el modelo original.

### Terminal B: comprobar la retroalimentación

```bash
./start.sh real demo --mode state --duration 5
./start.sh real topic echo /t701_ht/motor_states --once
./start.sh real topic echo /diagnostics --once
```

Comprueba la retroalimentación de las articulaciones y los diagnósticos del brazo seleccionado antes de ejecutar un ejemplo de movimiento. Usa el ejemplo de la pinza que aparece a continuación para observar la respuesta física de la pinza.

### Terminal B: ejecutar ejemplos de movimiento

| Ejemplo | Comportamiento esperado | Parámetros y selección de brazos |
| --- | --- | --- |
| Movimiento articular | J1 de cada brazo seleccionado se mueve hacia delante y hacia atrás desde su posición actual | Amplitud de `0.10 rad` durante `5 s` |
| Trayectoria multipunto | Ejecuta cuatro segmentos de trayectoria pequeños desde la posición actual | Tiempo de movimiento de `8 s` |
| Cinemática inversa QP | Genera un objetivo cercano para la herramienta a partir de la pose actual, lo resuelve y comprueba la llegada medida | El ejemplo usa el brazo izquierdo; usa `--side right` con el brazo derecho o ambos brazos seleccionados por el controlador |
| Control de la pinza | Establece un objetivo para el motor de la pinza y observa su respuesta | Objetivo izquierdo de `0.4 rad`, observado durante `5 s` de forma predeterminada; usa `--side right` para la pinza derecha |

Cada bloque de comandos siguiente ejecuta un ejemplo.

**Movimiento articular**

```bash
./start.sh real demo --mode enable
./start.sh real demo --mode joint --duration 5 --amplitude 0.10
```

**Trayectoria multipunto**

```bash
./start.sh real demo --mode enable
./start.sh real demo --mode trajectory --duration 8 --amplitude 0.10
```

**Cinemática inversa QP**

```bash
./start.sh real demo --mode enable
./start.sh real demo --mode ik --side left
```

**Control de la pinza**

```bash
./start.sh real demo --mode enable
./start.sh real demo --mode gripper --side left --gripper 0.4
```

Al finalizar, estos ejemplos de movimiento devuelven a cero las articulaciones y las pinzas de todos los brazos seleccionados por el controlador y, a continuación, aplican el frenado por amortiguación. Vuelve a habilitar el control antes de cada nuevo ejemplo. Los tiempos de movimiento articular y de trayectoria no incluyen el retorno a la posición inicial.

### Terminal B: volver a la posición inicial y detener

Para solicitar un retorno a cero por separado:

```bash
./start.sh real demo --mode enable
./start.sh real demo --mode home
```

Para solicitar inmediatamente el frenado por amortiguación de los motores y deshabilitar el control sin seguir la trayectoria de retorno a la posición inicial:

```bash
./start.sh real demo --mode stop
```

</TabItem>
</Tabs>

| Parámetro | Propósito | Rango o comportamiento |
| --- | --- | --- |
| `arms` | Selecciona los brazos al iniciar el controlador para el movimiento articular, las trayectorias multipunto y el retorno a la posición inicial | `left`, `right` o `dual` |
| `--side` | Selecciona el lado para la cinemática inversa o la pinza | `left` o `right`; el controlador debe haber iniciado ese lado |
| `--amplitude` | Amplitud de los ejemplos de movimiento articular y de trayectoria | `(0, 0.20]` rad |
| `--gripper` | Ángulo objetivo del motor de la pinza | `[-0.2, 2.2]` rad |
| `--duration` | Tiempo de movimiento articular y de trayectoria, o tiempo de observación del estado y de la pinza | Los tiempos de movimiento articular y de trayectoria no incluyen el retorno final a la posición inicial. La cinemática inversa finaliza según las comprobaciones de llegada, no según esta duración |

En el modo de dos brazos, el movimiento articular se ejecuta en ambos brazos a la vez, con el signo de J1 del brazo derecho invertido. Durante el ejemplo de cinemática inversa, el otro brazo mantiene su posición actual.

</section>

<section className="section-card">

## RViz2 y funcionamiento sin interfaz gráfica

<div className="image-frame">

![Modelo y sistemas de coordenadas del SDK ROS 2 de T701-HT en RViz2](https://raw.githubusercontent.com/Welt-liu/T701_ROS2_SDK/main/assets/docs/rviz_overview.png)

</div>

| Ajuste de RViz2 | Valor o acción | Propósito |
| --- | --- | --- |
| Fixed Frame | `base_link` | Usar la base del robot como sistema de referencia de visualización |
| TF | Habilitar | Mostrar los sistemas de coordenadas |
| RobotModel → Collision Enabled | Habilitar | Mostrar las mallas de colisión |

El modo de hardware usa la retroalimentación medida de las articulaciones; la simulación usa estados articulares simulados.

En un ordenador sin escritorio gráfico, inicia el controlador en la terminal A sin RViz2:

```bash
./start.sh sim arms:=dual rviz:=false
```

Para hardware, usa `./start.sh real arms:=left rviz:=false`. Con el controlador ya en ejecución, abre RViz2 por separado en otra terminal:

```bash
./start.sh sim run rviz2 rviz2 -d src/t701_ht_ros2/config/t701_ht.rviz
```

Usa el prefijo `real` para hardware. Si GLX/OpenGL falla, cierra el controlador original y reinícialo con `T701_HT_SOFTWARE_RENDERING=1 ./start.sh sim` o el comando `real` correspondiente.

Cuando el controlador y RViz2 se ejecuten en ordenadores distintos, usa el mismo modo del SDK y dominio de comunicación en ambos. Establece `export ROS_LOCALHOST_ONLY=0` antes del inicio y permite la comunicación DDS en la LAN. Inicia un solo controlador.

</section>

<section className="section-card">

## Conecta tu programa ROS 2

### Interfaces comunes

| Interfaz | Tipo de mensaje | Propósito |
| --- | --- | --- |
| `/joint_states` | `sensor_msgs/msg/JointState` | Estado en coordenadas URDF para TF y RViz2 |
| `/t701_ht/motor_states` | `sensor_msgs/msg/JointState` | Posición, velocidad y par de las articulaciones en coordenadas del motor |
| `/t701_ht/joint_command` | `sensor_msgs/msg/JointState` | Objetivos articulares completos para los brazos seleccionados |
| `/t701_ht/follow_joint_trajectory` | `control_msgs/action/FollowJointTrajectory` | Trayectorias multipunto, retroalimentación, resultados y cancelación |
| `/t701_ht/left_tool_pose`, `/t701_ht/right_tool_pose` | `geometry_msgs/msg/PoseStamped` | Poses medidas de las herramientas |
| `/t701_ht/left_target_pose`, `/t701_ht/right_target_pose` | `geometry_msgs/msg/PoseStamped` | Objetivos QP de las herramientas |
| `/t701_ht/left_gripper`, `/t701_ht/right_gripper` | `std_msgs/msg/Float64` | Ángulos objetivo de los motores de las pinzas |
| `/t701_ht/home`, `/t701_ht/stop` | `std_srvs/srv/Trigger` | Solicitar el retorno a la posición inicial o el frenado inmediato por amortiguación |
| `/t701_ht/set_enabled` | `std_srvs/srv/SetBool` | Habilitar o deshabilitar el movimiento |
| `/diagnostics` | `diagnostic_msgs/msg/DiagnosticArray` | Modo, estado de habilitación, objetivo activo y errores |

El modo de un solo brazo crea únicamente las interfaces de herramienta y pinza del lado seleccionado. La posición, la velocidad y el par del motor usan rad, rad/s y N·m; las posiciones de las herramientas usan metros.

:::note[Coordenadas del motor y del modelo]

Los comandos articulares usan desde `left_joint1` hasta `left_joint7` y desde `right_joint1` hasta `right_joint7`. `/joint_states` usa nombres URDF como `A_l_joint1_link` con los signos de los ejes ya convertidos; no lo envíes sin modificar como comando de motor. Cada comando articular debe incluir todas las articulaciones seleccionadas por el controlador: 14 articulaciones en el modo de dos brazos.

:::

### Enviar un objetivo articular

Este ejemplo requiere un **controlador de simulación del brazo izquierdo**. Cierra el controlador actual y ejecuta en la terminal A:

```bash
./start.sh sim arms:=left
```

Envía un objetivo de siete ejes desde la terminal B. El tiempo predeterminado de transición suave es de 2 segundos:

```bash
./start.sh sim demo --mode enable
./start.sh sim topic pub --once /t701_ht/joint_command sensor_msgs/msg/JointState \
  '{name: [left_joint1, left_joint2, left_joint3, left_joint4, left_joint5, left_joint6, left_joint7], position: [0.10, 0, 0, 0, 0, 0, 0]}'
```

Los objetivos enviados directamente a los temas y las acciones de trayectoria mantienen sus posiciones finales al completarse. Ejecuta `./start.sh sim demo --mode home` cuando quieras volver a cero. Consulta los [comandos ROS estándar del README del SDK](https://github.com/Welt-liu/T701_ROS2_SDK/blob/main/README_EN.md) para ver ejemplos completos de dos brazos, acciones de trayectoria y mensajes de pose QP.

Las poses objetivo se expresan en `base_link`, con cuaterniones normalizados en el orden x, y, z, w. Solo se ejecuta una tarea de movimiento a la vez; esta interfaz no es un receptor directo de objetivos de teleoperación continua a alta frecuencia.

</section>

<section className="section-card">

## Parámetros de inicio y apagado

| Parámetro | Valor predeterminado | Descripción |
| --- | --- | --- |
| `arms` | `dual` | `left`, `right` o `dual` |
| `gripper_model` | `auto` | Usa dedos móviles de forma predeterminada en hardware y en la simulación de dos brazos; `true` los habilita explícitamente y `false` selecciona el modelo original |
| `gravity_model` | `auto` | La compensación anticipativa de gravedad en hardware sigue el modelo de control de forma predeterminada; selecciona explícitamente `standard` o `gripper` para cambiarlo |
| `rviz` | `true` | Iniciar RViz2 |
| `state_rate` | `50.0` | Frecuencia de control y publicación del estado, de 5 a 100 Hz |
| `enable_on_start` | `false` | Habilitar el movimiento al iniciar el hardware; la simulación lo habilita automáticamente |

Reinicia el controlador después de cambiar los parámetros. Ejecutar `./start.sh` sin argumentos inicia la simulación, y los ejemplos comprueban el modo del controlador.

| Modo | Dominio de comunicación predeterminado | Variable de entorno para personalización |
| --- | --- | --- |
| Simulación | `20` | `T701_HT_SIM_DOMAIN_ID` |
| Hardware | `21` | `T701_HT_REAL_DOMAIN_ID` |

Para varios robots, establece valores coincidentes de las variables de entorno en las terminales correspondientes. Los valores de simulación y hardware deben ser distintos y estar en el rango de 0 a 232.

| Evento | Comportamiento del controlador | Notas |
| --- | --- | --- |
| Finaliza un ejemplo articular, de trayectoria, de cinemática inversa o de pinza | Volver a la posición inicial, aplicar el frenado por amortiguación y deshabilitar el movimiento | Vuelve a habilitarlo antes del siguiente movimiento |
| Primera pulsación de Ctrl+C en la terminal B | Solicitar que finalice el movimiento actual y se vuelva a la posición inicial | Mantén la terminal A en ejecución hasta que finalicen las acciones de apagado |
| Ctrl+C en la terminal A | Volver a la posición inicial y frenar antes de salir cuando las condiciones lo permitan | El control debe estar habilitado, la retroalimentación debe ser válida y la trayectoria de retorno debe haberse comprobado |
| Segunda interrupción | Solicitar inmediatamente el frenado por amortiguación | Dejar de esperar el retorno a la posición inicial |
| Detención o deshabilitación explícita | Solicitar inmediatamente el frenado por amortiguación | No seguir la trayectoria de retorno a la posición inicial |
| Cancelación de trayectoria | Finalizar la trayectoria original y solicitar el retorno a la posición inicial | Confirmar que el retorno se ha completado a partir del estado real |

Una respuesta del servicio de retorno a la posición inicial con `success: true` significa que se aceptó la solicitud. Confirma que se ha completado mediante `home_phase=complete` para la tarea correspondiente en `/diagnostics`, o usa `demo --mode home` para esperar el resultado. `mode=braked` por sí solo no confirma que el retorno se haya realizado correctamente, ya que una detención explícita también activa ese estado.

Antes de enviar el comando de frenado por amortiguación, el controlador confirma que cada articulación del brazo tiene un error de posición de como máximo `0.040 rad` y una velocidad absoluta de como máximo `0.080 rad/s`, y que las pinzas han llegado a su posición. El envío correcto del comando de frenado completa el retorno a la posición inicial y desactiva el movimiento; si el envío falla, se informa de un fallo en el retorno. Los objetivos, ángulos medidos, errores y velocidades de cada articulación están disponibles en `/diagnostics`. Las articulaciones aún pueden moverse por efecto de la gravedad en el modo de amortiguación.

Las comprobaciones geométricas predeterminadas cubren las autocolisiones de los brazos seleccionados, las colisiones con el cuerpo y las colisiones entre brazos en el modo de dos brazos. Con el modelo de pinza, las comprobaciones cubren el cuerpo, los brazos y las carcasas de las muñecas, excluidos los cuatro dedos móviles. El modo de un solo brazo no comprueba el otro brazo. Los cables y los obstáculos externos también quedan fuera de las comprobaciones, y las comprobaciones discretas de malla no representan una distancia de parada medida. Si la información de estado no es válida, se rechaza la trayectoria de retorno a la posición inicial o no se alcanza la posición cero, se informa de un error y se intenta frenar en lugar de indicar que el retorno se ha completado correctamente.

</section>

<section className="section-card">

## Solución de problemas

| Síntoma | Acción |
| --- | --- |
| Falta `ros2` o `rclpy` | Comprueba la instalación de ROS 2 Humble y vuelve a compilar usando el entorno Python 3.10 del sistema indicado en este capítulo |
| Error de importación de NumPy o de una extensión de Python | Usa NumPy 1.x, mantén Conda separado de las bibliotecas nativas de ROS y vuelve a crear `.venv` en la raíz del SDK |
| `control is disabled` | Ejecuta `demo --mode enable` en la terminal B usando el mismo modo. Vuelve a habilitar el control después de cada ejemplo que retorne a la posición inicial y frene |
| Falta el controlador o el ejemplo informa de una discrepancia de modo | Mantén la terminal A en ejecución y usa el mismo prefijo `sim` / `real` y dominio de comunicación en ambas terminales |
| Error del SDK del motor, del puerto serie o de la identidad USB | Instala el paquete wheel correspondiente a tu arquitectura y comprueba el cableado, `board_serial` y los permisos de `dialout` |
| RViz2 no muestra ningún modelo o informa de un error de TF | Comprueba `/joint_states` y `/robot_description`, y usa `base_link` como Fixed Frame |
| Se rechaza la trayectoria o QP no converge | Comprueba los nombres de las articulaciones, el número total de articulaciones, los tiempos, los límites, el marco de referencia de la pose y los diagnósticos. Empieza con los ejemplos sencillos de esta página |

</section>

</div>
