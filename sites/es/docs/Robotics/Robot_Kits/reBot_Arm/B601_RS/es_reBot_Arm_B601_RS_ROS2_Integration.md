---
description: Configura el reBot Arm B601-RS, un brazo robótico de 6 grados de libertad con soporte oficial para ROS 2. Configura SocketCAN, visualiza el brazo en RViz y planifica movimientos con MoveIt 2.
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp
title: Integración de reBot Arm B601-RS con ROS 2
keywords:
  - reBot Arm
  - B601-RS
  - ROS 2
  - Humble
  - Jazzy
  - SocketCAN
  - RViz
  - MoveIt 2
  - Brazo robótico
  - Robótica
slug: /rebot_arm_b601_rs_ros2_integration
last_update:
  date: 2026-06-10
  author: YinHaizhou
translation:
  skip: [zh-CN]
createdAt: '2026-06-10'
updatedAt: '2026-11-19'
url: https://wiki.seeedstudio.com/es/rebot_arm_b601_rs_ros2_integration/
---
import '/src/css/rebot-wiki-style.css';
import '/src/css/soarm101-pinocchio-style.css';
import TabItem from '@theme/TabItem';
import Ros2GuideTabs from '@site/src/components/robotics/Ros2GuideTabs';


<div className="rebot-page">

<p className="eyebrow">reBot Arm / Control y planificación de movimientos</p>

# Integración de reBot Arm B601-RS con ROS 2

<figure className="image-frame">
  <img width={5507} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp" alt="reBot Arm B601-RS" />
</figure>

<div className="text--center margin-vert--md">

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-B601-RS-Disassembly-Kit-Version-with-Power-Supply-Bundle.html" target="_blank" rel="noopener noreferrer">
    <span>Consigue uno ahora</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>
</div>

<p className="text--center">
    <a href="https://github.com/Seeed-Projects/reBotArmController_ROS2/blob/main/src/rebotarmcontroller/package.xml">
        <img src="https://img.shields.io/badge/rebotarmcontroller-Apache%202.0-blue.svg" alt="rebotarmcontroller package license: Apache-2.0" />
    </a>
    <img src="https://img.shields.io/badge/ROS2-Humble | Jazzy-blue.svg" alt="ROS2 Humble | Jazzy" />
    <img src="https://img.shields.io/badge/Python-3.10%2B-blue.svg" alt="Python Version" />
    <img src="https://img.shields.io/badge/Version-v0.3.0-brightgreen.svg" alt="Version v0.3.0" />
    <img src="https://img.shields.io/badge/Platform-Ubuntu%2022.04+-orange.svg" alt="Platform" />
</p>

<p className="text--center">
  <strong>Control con ROS 2 · SocketCAN · Visualización en RViz · Compatibilidad con MoveIt 2 · Compensación de gravedad</strong>
</p>

El reBot Arm B601-RS es un brazo robótico de código abierto con 6 grados de libertad, una carga útil nominal de 2,5 kg, una repetibilidad de ±0,1 mm y un alcance de 754 mm. Con los paquetes oficiales de ROS 2 de Seeed Studio, los desarrolladores disponen de interfaces ROS 2 listas para usar, cinemática basada en Pinocchio, compensación de gravedad e integración con MoveIt 2, lo que reduce el tiempo de configuración y facilita el paso de la simulación a tareas reales como el agarre y la planificación de trayectorias.

Esta guía te explica cómo conectar el brazo mediante SocketCAN, visualizarlo en RViz y usar MoveIt 2 para planificar movimientos en simulación y en el brazo físico.

:::note
Este tutorial utiliza `Ubuntu 24.04 + ROS2 Jazzy` como entorno de referencia principal. ROS2 Humble / Ubuntu 22.04 puede seguir el mismo procedimiento.
:::

<nav className="rebot-step-flow soarm-learning-path" aria-label="From hardware setup to motion planning">
<div className="soarm-pino-step-header">De la configuración del hardware a la planificación de movimientos</div>

<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4><a href="#specifications">Consulta las especificaciones del brazo</a></h4>
    <p className="rebot-step-label">Preparación</p>
    <p>Consulta la carga útil, el alcance y la lista de piezas del B601-RS.</p>
  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4><a href="#wiring">Conecta el brazo</a></h4>
    <p className="rebot-step-label">Hardware</p>
    <p>Sigue el diagrama de cableado para la alimentación y la comunicación CAN.</p>
  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4><a href="#installation-steps">Compila el espacio de trabajo de ROS 2</a></h4>
    <p className="rebot-step-label">Entorno</p>
    <p>Instala las dependencias, clona los paquetes de ROS 2 y compila el espacio de trabajo.</p>
  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">4</span>
  <div className="rebot-step-content">
    <h4><a href="#quick-start">Inicia los nodos de ROS 2</a></h4>
    <p className="rebot-step-label">Puesta en marcha</p>
    <p>Elige entre el sistema completo, la visualización en RViz o solo el nodo de control.</p>
  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">5</span>
  <div className="rebot-step-content">
    <h4><a href="#basic-control-examples">Controla el brazo y la pinza</a></h4>
    <p className="rebot-step-label">Control</p>
    <p>Lee el estado del brazo, envía un objetivo de articulación y abre o cierra la pinza.</p>
  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">6</span>
  <div className="rebot-step-content">
    <h4><a href="#moveit-2">Planifica movimientos con MoveIt 2</a></h4>
    <p className="rebot-step-label">Planificación de movimientos</p>
    <p>Planifica una trayectoria en RViz y pruébala en simulación antes de ejecutarla en el brazo.</p>
  </div>
</section>

</nav>

<figure className="image-frame">
  <img width={848} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/ros2/MoveIt2_RS.gif" alt="reBot Arm B601-RS MoveIt 2 demo" />
  <figcaption>MoveIt 2 · Planificación de movimientos en RViz y ejecución en el brazo físico</figcaption>
</figure>

## Características del proyecto

- **Interfaces ROS 2 para el brazo y la pinza**

  El espacio de trabajo de ROS 2 de Seeed Studio integra el SDK de Python de reBot Arm y expone los estados de las articulaciones, el estado del brazo, la ejecución de trayectorias y el control de la pinza mediante temas, servicios y acciones de ROS 2. Consulta las [API comunes](#API-comunes) para conocer las interfaces disponibles.
- **Cinemática y compensación de gravedad**

  Una vez compilado el espacio de trabajo, la integración con ROS 2 proporciona cinemática directa e inversa, planificación de trayectorias y compensación de gravedad mediante el SDK de reBot Arm.
- **Integración con MoveIt 2**

  Comienza con la [simulación de MoveIt 2](#usar-MoveIt-en-simulación) para probar la planificación de movimientos en RViz. Cuando el brazo físico esté conectado, utiliza la [configuración del hardware](#usar-MoveIt-con-hardware-reBotArm) para ejecutar trayectorias mediante el nodo de control de hardware de ROS 2.

## Especificaciones

El reBot Arm B601-RS tiene seis grados de libertad en el brazo (6 DoF) y una pinza controlada por separado. El [espacio de trabajo oficial de ROS 2](https://github.com/Seeed-Projects/reBotArmController_ROS2) proporciona el modelo de robot B601-RS (URDF/Xacro), un nodo de control de hardware y configuraciones de MoveIt 2. Para controlar el brazo físico, compila el espacio de trabajo en un equipo Ubuntu compatible y conéctalo mediante SocketCAN.

[Ver el kit ensamblado de reBot Arm B601-RS](https://www.seeedstudio.com/reBot-Arm-B601-RS-Assembled-Kit-with-Gripper-p-6865.html)

| Parámetro | Especificación |
|---|---|
| Modelo de brazo robótico | reBot Arm B601-RS |
| Grados de libertad | 6 DoF + pinza independiente |
| Compatibilidad con ROS 2 | Paquetes oficiales de ROS 2 para control de hardware, URDF/Xacro, RViz y MoveIt 2 |
| Carga útil nominal | 2,5 kg |
| Repetibilidad | ±0,1 mm |
| Alcance máximo | 754 mm |
| Comunicación | CAN |
| Canal CAN predeterminado | `can0` |
| Modo de control predeterminado del brazo | `mit` |
| Sistema recomendado | Ubuntu 24.04 + ROS2 Jazzy + Python 3.12 |
| Sistema de referencia | Ubuntu 22.04 + ROS2 Humble + Python 3.10 |

## Lista de materiales (BOM)

| Equipo | Cantidad | Adquisición |
|---|---|---|
| reBot Arm B601-RS con pinza | 1 | Incluido en el kit ensamblado B601-RS. |
| Adaptador CAN | 1 | Comprueba si el adaptador figura en la lista de piezas del kit seleccionado. |
| Cable de comunicación | 1 | Comprueba los requisitos de cable para tu adaptador CAN. |
| Fuente de alimentación de 48 V y 12,5 A | 1 | Se vende por separado del kit ensamblado. Comprueba si está incluida en el paquete seleccionado. |
| Sargento de tornillo | 1 | Se vende por separado del kit ensamblado. Comprueba si está incluido en el paquete seleccionado. |
| PC anfitrión con Ubuntu | 1 | Proporcionado por el usuario. |

Esta tabla enumera el equipo utilizado en el tutorial. Los elementos incluidos con el brazo varían según el kit. Consulta la [página del producto](https://www.seeedstudio.com/reBot-Arm-B601-RS-Assembled-Kit-with-Gripper-p-6865.html) para conocer el contenido del paquete y los accesorios necesarios.

## Cableado

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

Conecta el adaptador CAN al bus CAN del brazo robótico.

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

Conecta el motor de la pinza al mismo bus CAN.

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
<div className="rebot-step-content">

Enciende el brazo robótico y conecta el adaptador CAN al equipo anfitrión.

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
<div className="rebot-step-content">

Confirma que el equipo anfitrión reconoce la interfaz CAN:

```bash
ip -br link
```

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">5</span>
<div className="rebot-step-content">

Activa la interfaz CAN:

```bash
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can0 up
ip -details link show can0
```

</div>
</section>

</div>

## Requisitos del entorno

| Elemento | Requisito recomendado |
|---|---|
| Sistema operativo | Ubuntu 24.04; Ubuntu 22.04 puede utilizarse como referencia |
| ROS2 | Jazzy; Humble puede utilizarse como referencia |
| Python | Python del sistema. Jazzy suele usar 3.12, mientras que Humble suele usar 3.10 |

## Pasos de instalación

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">0</span>
<div className="rebot-step-content">

### Paso 0. Completa la preparación básica del brazo robótico

Antes de comenzar la integración con ROS2, completa la [guía de inicio rápido de reBot Arm B601-RS](https://wiki.seeedstudio.com/es/rebot_b601_rs_getting_started/), incluidos el montaje, la configuración de los ID de los motores, la inicialización de la posición cero y otras tareas básicas de preparación.

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

### Paso 1. Instalar la versión de ROS2 para tu sistema Ubuntu

Consulta la guía de instalación de ROS2 de Seeed Studio Wiki o la documentación oficial de ROS2:

- [Instalación de ROS2 Jazzy en Ubuntu](https://docs.ros.org/en/jazzy/Installation/Ubuntu-Install-Debs.html)
- [Instalación de ROS2 Humble en Ubuntu](https://docs.ros.org/en/humble/Installation/Ubuntu-Install-Debs.html)
- [Instalación de ROS2 Humble en Seeed Studio Wiki](https://wiki.seeedstudio.com/es/install_ros2_humble/)

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

### Paso 2. Instalar las herramientas de compilación y las dependencias de ROS

Instala colcon, pip, Git y los paquetes de ROS necesarios para este espacio de trabajo. Los siguientes comandos utilizan el valor de `ROS_DISTRO` en la terminal actual:

```bash
sudo apt update
sudo apt install -y python3-colcon-common-extensions python3-pip git
sudo apt install -y \
  ros-${ROS_DISTRO}-control-msgs \
  ros-${ROS_DISTRO}-trajectory-msgs \
  ros-${ROS_DISTRO}-tf-transformations \
  ros-${ROS_DISTRO}-robot-state-publisher \
  ros-${ROS_DISTRO}-rviz2 \
  ros-${ROS_DISTRO}-pinocchio
```

Verifica después de la instalación:

```bash
source /opt/ros/${ROS_DISTRO}/setup.bash
python3 -c "import pinocchio; print('pinocchio', pinocchio.__version__)"
```

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
<div className="rebot-step-content">

### Paso 3. Clonar el repositorio de código

Este tutorial utiliza `~/rebotarm_ros2` como directorio del espacio de trabajo y el repositorio oficial de Seeed-Projects:

```bash
cd ~
git clone https://github.com/Seeed-Projects/reBotArmController_ROS2.git rebotarm_ros2
cd ~/rebotarm_ros2
```

Si clonaste el repositorio en otro directorio, sustituye cada `~/rebotarm_ros2` a continuación por su ruta absoluta. Las rutas relativas como `third_party`, `src` e `install` son relativas a la raíz del espacio de trabajo.

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
<div className="rebot-step-content">

### Paso 4. Instalar motorbridge

Instala `motorbridge` desde la fuente oficial de PyPI:

```bash
python3 -m pip install --user --break-system-packages --index-url https://pypi.org/simple motorbridge
```

Si utilizas Ubuntu 22.04 / ROS2 Humble, normalmente puedes eliminar `--break-system-packages`:

```bash
python3 -m pip install --user --index-url https://pypi.org/simple motorbridge
```

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">5</span>
<div className="rebot-step-content">

### Paso 5. Obtener el SDK de bajo nivel

```bash
cd ~/rebotarm_ros2
mkdir -p third_party
git clone https://github.com/Seeed-Projects/reBotArm_control_py.git third_party/reBotArm_control_py
```

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">6</span>
<div className="rebot-step-content">

### Paso 6. Compilar el espacio de trabajo

:::note Versión del código
La señal periódica de estado, la detección de salida de la compensación de gravedad y el trazado rectangular descritos aquí corresponden a la [PR n.º 7 del controlador ROS2](https://github.com/Seeed-Projects/reBotArmController_ROS2/pull/7). Antes de utilizar estas funciones, asegúrate de que tu copia del repositorio incluya esos cambios; después, vuelve a compilar y reinicia el nodo de control.
:::

```bash
cd ~/rebotarm_ros2
source /opt/ros/${ROS_DISTRO}/setup.bash
colcon build --symlink-install
source install/setup.bash
```

Verifica las entradas de los ejecutables:

```bash
ros2 pkg executables rebotarmcontroller
```

Las entradas esperadas incluyen al menos:

```text
rebotarmcontroller reBotArmController
rebotarmcontroller GravityCompensation
rebotarmcontroller GripperControl
rebotarmcontroller MoveTo
rebotarmcontroller MoveToPose
```

</div>
</section>

</div>

## Inicio rápido

:::caution
Antes de utilizar el brazo robótico, ten en cuenta lo siguiente: **El controlador del brazo robótico tiene un alto grado de libertad. Antes de habilitar el controlador o encender el brazo, asegúrate de que no haya personas ni obstáculos en el espacio de trabajo. Revisa cuidadosamente cada comando de movimiento para evitar accidentes. Está estrictamente prohibido realizar operaciones peligrosas; eres responsable de cualquier consecuencia.**
:::

En cada terminal nueva, entra en el espacio de trabajo y carga tanto el entorno de ROS2 como el del espacio de trabajo. Los siguientes comandos utilizan `/opt/ros/jazzy/setup.bash`; para ROS2 Humble, utiliza `/opt/ros/humble/setup.bash` en su lugar.

Elige una de las siguientes opciones de inicio. Inicia un solo controlador para el mismo brazo.

<Ros2GuideTabs defaultValue="full" anchors={{ full: ['start-the-full-system'], rviz: ['start-rviz-visualization'], driver: ['start-only-the-control-node'] }}>

<TabItem value="full" label="Sistema completo">

### Iniciar el sistema completo

Primero confirma que la interfaz CAN esté activa:

```bash
ip -details link show can0
```

El inicio completo ejecuta:

- Nodo de control `reBotArmController`
- `robot_state_publisher`
- RViz opcional

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 launch rebotarm_bringup bringup.launch.py model:=rs channel:=can0
```

Si solo utilizas B601-RS durante un periodo prolongado, puedes cambiar manualmente `default_model` en `src/rebotarm_bringup/config/rebotarm_hardware.yaml` a `rs`. Después, puedes omitir `model:=rs` y conservar únicamente el parámetro del canal CAN real:

```bash
ros2 launch rebotarm_bringup bringup.launch.py channel:=can0
```

</TabItem>

<TabItem value="rviz" label="Con RViz">

### Iniciar la visualización de RViz

```bash
ros2 launch rebotarm_bringup bringup.launch.py model:=rs channel:=can0 use_rviz:=true
```

Si el modelo aparece demasiado pequeño en RViz, ajusta la vista desde el panel `Views` de la izquierda:

- Establece `Target Frame` en `base_link`
- Cambia el tipo de vista a `Move Camera`
- Ajusta `Distance`, por ejemplo a `1.0` o `1.5`
- Confirma que `Fixed Frame` esté establecido en `base_link`

</TabItem>

<TabItem value="driver" label="Solo nodo de control">

### Iniciar solo el nodo de control

Si no necesitas URDF ni RViz:

```bash
ros2 launch rebotarm_bringup driver.launch.py model:=rs channel:=can0
```

Utiliza ros launch para iniciar el nodo, ya que el archivo de lanzamiento proporciona la configuración de hardware desde `rebotarm_bringup/config`.

</TabItem>

</Ros2GuideTabs>

## Espacio de nombres de ROS2

El espacio de nombres predeterminado es:

```text
/rebotarm
```

Por lo tanto, todos los temas, servicios y acciones llevan el prefijo `/rebotarm`, por ejemplo:

```text
/rebotarm/joint_states
/rebotarm/enable
/rebotarm/move_to_pose
```

Si necesitas varios brazos robóticos, puedes cambiar el espacio de nombres al iniciar:

```bash
ros2 launch rebotarm_bringup bringup.launch.py model:=rs channel:=can0 arm_namespace:=right_arm
```

En este caso, `/rebotarm/joint_states` se convierte en `/right_arm/joint_states`.

## API comunes

### Temas de estado

| API | Tipo | Descripción |
|---|---|---|
| `/rebotarm/joint_states` | `sensor_msgs/msg/JointState` | Posiciones, velocidades y esfuerzos de las articulaciones de 6 ejes, incluidas las articulaciones visuales de la pinza para RViz |
| `/rebotarm/arm_status` | `rebotarm_msgs/msg/ArmStatus` | Modo de control, estado de habilitación, máquina de estados y códigos de error |
| `/rebotarm/joints/<joint>/state` | `rebotarm_msgs/msg/JointMotorState` | Estado del motor de una articulación |
| `/rebotarm/gripper/state` | `rebotarm_msgs/msg/JointMotorState` | Estado del motor de la pinza |

Ejemplos:

```bash
ros2 topic echo /rebotarm/joint_states --once
ros2 topic echo /rebotarm/arm_status --once
```

`--once` finaliza después de recibir un mensaje. El nodo de control publica `arm_status` cada segundo y al iniciarse o cambiar de estado, por lo que no se necesitan opciones adicionales de QoS. Después de volver a compilar el código fuente modificado, reinicia el nodo de control. Si no aparece ninguna salida, pulsa `Ctrl+C` para detener la comprobación y confirma que el nodo de control de la terminal A esté en ejecución.

### Servicios

| API | Tipo | Descripción |
|---|---|---|
| `/rebotarm/enable` | `std_srvs/srv/Trigger` | Habilitar el brazo robótico |
| `/rebotarm/disable` | `std_srvs/srv/Trigger` | Deshabilitar el brazo robótico |
| `/rebotarm/safe_home` | `std_srvs/srv/Trigger` | Volver a la posición inicial segura |
| `/rebotarm/set_zero` | `rebotarm_msgs/srv/SetZero` | Establecer la posición cero para todas las articulaciones o una sola |
| `/rebotarm/move_to_pose_ik` | `rebotarm_msgs/srv/MoveToPoseIK` | Comprobación previa de IK y solución de articulaciones objetivo |
| `/rebotarm/gripper/set` | `rebotarm_msgs/srv/SetGripper` | Establecer la posición del motor de la pinza en rad |
| `/rebotarm/gripper/open` | `rebotarm_msgs/srv/GripperCommand` | Abrir la pinza según el valor configurado |
| `/rebotarm/gripper/close` | `rebotarm_msgs/srv/GripperCommand` | Cerrar la pinza según el valor configurado |
| `/rebotarm/gravity_compensation/start` | `std_srvs/srv/Trigger` | Iniciar la compensación de gravedad |
| `/rebotarm/gravity_compensation/stop` | `std_srvs/srv/Trigger` | Detener la compensación de gravedad |

### Acciones

| API | Tipo | Descripción |
|---|---|---|
| `/rebotarm/move_to_pose` | `rebotarm_msgs/action/MoveToPose` | Movimiento de la pose del efector final |
| `/rebotarm/follow_joint_trajectory` | `control_msgs/action/FollowJointTrajectory` | Punto de entrada compatible con trayectorias articulares estándar |
| `/rebotarm/gripper/command` | `control_msgs/action/GripperCommand` | Acción estándar de la pinza |

## Ejemplos de control básico

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

### 1. Iniciar el nodo de control y comprobar su estado

**Terminal A: inicia el nodo de control y mantenlo en ejecución.** Gestiona continuamente las solicitudes de temas, servicios y acciones. Si `bringup.launch.py` o `driver.launch.py` ya se está ejecutando desde el inicio rápido, mantén esa terminal abierta; no inicies un segundo controlador para el mismo brazo.

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 launch rebotarm_bringup driver.launch.py model:=rs channel:=can0
```

Cuando aparezca `reBotArmController started`, mantén la terminal A en ejecución y utiliza otra terminal para los comandos posteriores.

**Terminal B: carga el entorno y comprueba que llegan los mensajes de estado.**

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 topic echo /rebotarm/joint_states --once
ros2 topic echo /rebotarm/arm_status --once
```

Cada comando `--once` finaliza después de recibir un mensaje. Continúa con los pasos 2–5 en la terminal B. Para supervisar continuamente, carga el mismo entorno en una terminal adicional y ejecuta `ros2 topic echo /rebotarm/joint_states`. No es necesario escuchar continuamente un tema para enviar comandos; el controlador de la terminal A debe permanecer en ejecución.

El nodo de control habilita automáticamente el brazo e inicia su bucle de control después de conectarse. Normalmente, tanto `enabled` como `control_loop_active` en `arm_status` tienen el valor `true`, por lo que no es necesario llamar manualmente a `/rebotarm/enable`. Si deshabilitaste el brazo anteriormente, confirma primero que no haya ninguna tarea de trayectoria, retorno a la posición inicial o compensación de gravedad activa y, después, vuelve a habilitarlo:

```bash
# Only needed to resume control after the arm was disabled
ros2 service call /rebotarm/enable std_srvs/srv/Trigger "{}"
```

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

### 2. Mover a una pose del efector final

```bash
ros2 action send_goal /rebotarm/move_to_pose rebotarm_msgs/action/MoveToPose \
  "{target_pose: {position: {x: 0.30, y: 0.0, z: 0.30}, orientation: {x: 0.0, y: 0.0, z: 0.0, w: 1.0}}, duration: 2.0}"
```

La acción `move_to_pose` la ejecuta el controlador de pose final del SDK. El modo de control del brazo B601-RS tiene el valor predeterminado `mit` en `rebotarm_hardware.yaml`.

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
<div className="rebot-step-content">

### 3. Enviar un objetivo de articulación

```bash
ros2 action send_goal /rebotarm/follow_joint_trajectory \
  control_msgs/action/FollowJointTrajectory \
  "{trajectory: {joint_names: ['joint1','joint2','joint3','joint4','joint5','joint6'],
    points: [{positions: [0.1,0,0,0,0,0], time_from_start: {sec: 5}}]}}"
```

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
<div className="rebot-step-content">

### 4. Controlar la pinza

```bash
ros2 service call /rebotarm/gripper/open rebotarm_msgs/srv/GripperCommand "{}"
ros2 service call /rebotarm/gripper/close rebotarm_msgs/srv/GripperCommand "{}"
```

También puedes enviar una posición explícita para el motor de la pinza:

```bash
ros2 service call /rebotarm/gripper/set rebotarm_msgs/srv/SetGripper "{position: 5.0}"
```

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">5</span>
<div className="rebot-step-content">

### 5. Retorno seguro a la posición inicial y deshabilitación

```bash
ros2 service call /rebotarm/safe_home std_srvs/srv/Trigger
ros2 service call /rebotarm/disable std_srvs/srv/Trigger
```

</div>
</section>

</div>

## Ejemplos de demostración

Mantén el nodo de control en ejecución en la terminal A y utiliza la terminal B para los siguientes ejemplos. No repitas el comando de lanzamiento si ya hay un controlador en ejecución. En cada terminal nueva, carga primero el entorno:

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
```

`MoveTo` y `MoveToPose` pueden ejecutarse directamente después de iniciar el nodo de control. `GravityCompensation` y `GripperControl` llaman internamente a `/rebotarm/enable`; no habilites el brazo manualmente antes de iniciarlos. Ejecuta los ejemplos de uno en uno y espera a que termine cada uno antes de iniciar otro.

### Ejemplo de movimiento de articulaciones

Controla las 6 articulaciones a la vez. La unidad es el radián:

```bash
ros2 run rebotarmcontroller MoveTo -- \
  0.20 -0.20 -0.20 -0.20 0.10 -0.10 \
  --duration 8.0
```

Controla una sola articulación:

```bash
ros2 run rebotarmcontroller MoveTo -- --joint joint3 --position -0.20 --duration 5.0
```

### Ejemplo de pose del efector final

```bash
ros2 run rebotarmcontroller MoveToPose -- --x 0.30 --y 0.0 --z 0.30 --qw 1.0 --duration 2.0
```

### Ejemplo de compensación de gravedad

```bash
ros2 run rebotarmcontroller GravityCompensation
```

El script llama primero a `/rebotarm/enable` y después inicia la compensación de gravedad. Al pulsar `Ctrl+C`, llama a `/rebotarm/safe_home` y luego a `/rebotarm/disable`. `safe_home` se encarga de salir de la compensación de gravedad antes de mover el brazo a la posición inicial segura.

Si el nodo de control de la terminal A se cierra, el programa de compensación de gravedad de la terminal B también finaliza automáticamente. También finaliza si falta la señal periódica de estado durante unos 3 segundos, sin enviar solicitudes duplicadas de retorno a la posición inicial o de deshabilitación. Cuando RS ya está en su modo MIT predeterminado, al entrar en la compensación de gravedad se conserva el estado habilitado. DM mantiene su procedimiento existente de cambio de modo al pasar del modo de posición/velocidad a MIT.

También puedes llamar a los servicios manualmente; no ejecutes esta secuencia junto con el script. Un nodo de control iniciado normalmente no necesita otra solicitud de habilitación. Si se deshabilitó, sigue primero los ejemplos de control básico para volver a habilitarlo.

```bash
ros2 service call /rebotarm/gravity_compensation/start std_srvs/srv/Trigger
ros2 service call /rebotarm/gravity_compensation/stop std_srvs/srv/Trigger
ros2 service call /rebotarm/safe_home std_srvs/srv/Trigger
ros2 service call /rebotarm/disable std_srvs/srv/Trigger
```

### Ejemplo interactivo de la pinza

```bash
ros2 run rebotarmcontroller GripperControl
```

Al salir, el script cierra la pinza y llama a `/rebotarm/disable`. Vuelve a habilitar el brazo antes de enviar más comandos manuales a la pinza. Al ejecutar de nuevo este script, el brazo se habilita internamente.

Después del lanzamiento, introduce:

```text
o / open    Open the gripper
c / close   Close the gripper
q / quit    Quit
```

## Configuración

Los archivos de configuración predeterminados se encuentran en:

```text
src/rebotarm_bringup/config/
```

| Archivo | Descripción |
|---|---|
| `rebotarm_hardware.yaml` | Selección de hardware de la capa superior de ROS2 y valores de parámetros del SDK que sobrescriben los predeterminados para B601-RS |
| `driver_params.yaml` | Ejemplos de parámetros de ROS |

El valor predeterminado de `default_model` al principio de `rebotarm_hardware.yaml` puede ser `dm`. Si quieres que B601-RS sea el modelo predeterminado, cámbialo a:

```yaml
default_model: rs
```

Después de este cambio, B601-RS se utilizará automáticamente cuando no se pase explícitamente `model:=...`.

Parámetros de lanzamiento habituales:

| Parámetro | Valor predeterminado | Descripción |
|---|---|---|
| `hardware_config` | `rebotarm_hardware.yaml` integrado de inicialización | Ruta de configuración del hardware de la capa superior de ROS2 |
| `model` | `rs` | Este tutorial pasa explícitamente `rs` para seleccionar la configuración de B601-RS |
| `channel` | `can0` | Canal SocketCAN |
| `joint_state_rate` | `100.0` | Frecuencia de publicación de `/rebotarm/joint_states` |
| `cmd_arbitration` | `reject` | Arbitraje de comandos de bajo nivel para las articulaciones del brazo durante la ejecución de trayectorias, `reject` o `preempt` |
| `arm_namespace` | `rebotarm` | Prefijo del espacio de nombres de ROS |
| `frame_id` | `base_link` | Sistema de referencia de la base del brazo robótico |
| `ee_frame_id` | `gripper_end` | Sistema de referencia del efector final |
| `use_rviz` | `false` | Indica si se inicia RViz durante la inicialización |
| `disable_after_safe_home` | `true` | Controla si los motores se deshabilitan después de completar el retorno seguro a la posición inicial |

Configuración clave predeterminada para B601-RS en `rebotarm_hardware.yaml`:

| Elemento | Valor predeterminado |
|---|---|
| Canal de comunicación | `can0` |
| Modo de control del brazo | `mit` |
| Posición de apertura de la pinza | `5.0` |
| Posición de cierre de la pinza | `0.0` |
| Ganancia de salida de compensación de gravedad para las articulaciones 2/3 | `1.5` |

## Temas de comandos de bajo nivel

El espacio de trabajo de ROS2 también proporciona temas de depuración de motores de bajo nivel:

| API | Tipo | Descripción |
|---|---|---|
| `/rebotarm/joints/<joint>/cmd/mit` | `rebotarm_msgs/msg/JointMitCmd` | Comando MIT sin procesar para una sola articulación |
| `/rebotarm/joints/<joint>/cmd/pos_vel` | `rebotarm_msgs/msg/JointPosVelCmd` | Comando de posición-velocidad sin procesar para una sola articulación |
| `/rebotarm/gripper/cmd/mit` | `rebotarm_msgs/msg/JointMitCmd` | Comando MIT sin procesar para la pinza |
| `/rebotarm/gripper/cmd/pos_vel` | `rebotarm_msgs/msg/JointPosVelCmd` | Comando de posición-velocidad sin procesar para la pinza |

:::caution
Los temas de comandos de bajo nivel están destinados a la depuración y la experimentación. No realizan comprobaciones de cinemática inversa, planificación de trayectorias ni validez de URDF. Para el movimiento a nivel de aplicación, utiliza preferentemente servicios y acciones como `/move_to_pose`, `/follow_joint_trajectory` y `/gripper/set`.
:::

## MoveIt 2

MoveIt 2 es un marco de planificación de movimiento para brazos robóticos. Aquí se encarga principalmente de la cinemática inversa, la comprobación de colisiones, la planificación de trayectorias y la ejecución de trayectorias. El paquete de demostración mantiene los flujos de aplicación separados del controlador de bajo nivel. Para obtener más información, consulta la [documentación oficial de MoveIt 2](https://moveit.picknik.ai/main/index.html).

El contenido relacionado con MoveIt se divide en dos paquetes:

| Paquete | Propósito |
|---|---|
| `rebotarm_moveit_config` | Modelo del robot, SRDF, cinemática, límites de articulaciones y configuración del controlador y de RViz |
| `rebotarm_moveit_demos` | Demostraciones de aplicaciones basadas en MoveIt 2 |

El entorno de MoveIt utiliza hardware simulado mediante `ros2_control` y `move_group` para la planificación y la ejecución. Es adecuado para validar el modelo, la cinemática inversa, la planificación de trayectorias y el flujo de demostración en RViz.

Este repositorio también admite hardware real. Antes de conectar hardware real, asegúrate de que la configuración de posición cero del brazo, las direcciones y los límites de las articulaciones, los límites de velocidad y el rango de apertura y cierre de la pinza sean correctos, o conserva la configuración predeterminada del repositorio.

### Configuración del entorno de MoveIt

Asegúrate primero de que el entorno de ROS2 esté disponible. El siguiente comando instala las dependencias para la `ROS_DISTRO` cargada actualmente:

```bash
sudo apt update
sudo apt install -y \
  ros-${ROS_DISTRO}-moveit \
  ros-${ROS_DISTRO}-moveit-configs-utils \
  ros-${ROS_DISTRO}-moveit-kinematics \
  ros-${ROS_DISTRO}-moveit-planners-ompl \
  ros-${ROS_DISTRO}-moveit-simple-controller-manager \
  ros-${ROS_DISTRO}-ros2-control \
  ros-${ROS_DISTRO}-ros2-controllers \
  ros-${ROS_DISTRO}-xacro
```

La configuración y las demostraciones de MoveIt están incluidas en este espacio de trabajo. Después de instalar las dependencias, vuelve a compilar el espacio de trabajo:

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
colcon build --symlink-install
source install/setup.bash
```

Verifica los paquetes de MoveIt y los puntos de entrada de las demostraciones:

```bash
ros2 pkg list | grep rebotarm_moveit
ros2 pkg executables rebotarm_moveit_demos
```

Las entradas esperadas incluyen al menos:

```text
rebotarm_moveit_demos draw_square
rebotarm_moveit_demos pick_place
```

### Usar MoveIt

La planificación de MoveIt se puede utilizar mediante la interfaz gráfica de RViz o llamando a nodos, tanto en simulación como en entornos reales.

<Ros2GuideTabs defaultValue="simulation" anchors={{ simulation: ['use-moveit-in-simulation'], hardware: ['use-moveit-with-rebotarm-hardware'] }}>

<TabItem value="simulation" label="Simulación">

#### Usar MoveIt en simulación

MoveIt utiliza la interfaz de hardware virtual de ros2_control para la simulación en RViz:

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 launch rebotarm_moveit_config demo.launch.py model:=rs
```

De forma predeterminada, esto inicia:

- `move_group`
- `robot_state_publisher`
- `ros2_control_node`
- `joint_state_broadcaster`
- `rebotarm_controller`
- `gripper_controller`
- RViz con el complemento MotionPlanning de MoveIt

RViz se abre automáticamente y carga el modelo B601-RS. Puedes controlar el movimiento mediante el panel de la interfaz gráfica situado a la izquierda.

Para ejecutar el entorno de MoveIt sin RViz:

```bash
ros2 launch rebotarm_moveit_config demo.launch.py model:=rs use_rviz:=false
```

</TabItem>

<TabItem value="hardware" label="Brazo físico">

#### Usar MoveIt con el hardware de reBotArm

Para entornos reales, inicia primero el nodo de control de hardware y, después, inicia el entorno de MoveIt para hardware real:

```bash
ros2 launch rebotarm_bringup driver.launch.py model:=rs channel:=can0
```

En otra terminal:

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 launch rebotarm_moveit_config hardware.launch.py model:=rs
```

:::caution
Antes de ejecutar cualquier demostración en hardware real, asegúrate de que el espacio de trabajo del brazo robótico esté libre de personas y obstáculos, verifica primero la trayectoria planificada en RViz y prepárate para detener el controlador en cualquier momento.
:::

</TabItem>

</Ros2GuideTabs>

#### Establecer un objetivo y ejecutarlo en RViz

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

En `MotionPlanning` → `Planning`, establece `Start State` en `<current>` para planificar a partir de la retroalimentación actual de las articulaciones. Si ya muestra `<current>`, selecciona `home`, vuelve a seleccionar `<current>` y espera a que se actualice el estado.

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

Establece `Goal State` en `home` y abre `Joints` para ajustar el objetivo. Si `home` ya está seleccionado, elige otra opción y vuelve a seleccionar `home`. **Confirma que el encabezado de la tabla indique `Group joints of goal state` antes de editar.** Si indica `Group joints of start state`, estás editando el estado inicial; vuelve a `Planning` y selecciona `Goal State` de nuevo.

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
<div className="rebot-step-content">

Para una comprobación inicial en simulación, establece únicamente el objetivo de `joint1` en aproximadamente `10°` y deja las demás articulaciones en cero. Los valores de las articulaciones rotativas en el editor `Joints` utilizan grados; los estados y las trayectorias de las articulaciones en ROS utilizan radianes.

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
<div className="rebot-step-content">

Haz clic en `Plan`, inspecciona la vista previa y, después, haz clic en `Execute`. Si el estado del brazo cambia después de la planificación, vuelve a planificar desde el estado actual.

</div>
</section>

</div>

En el complemento de RViz para ROS2 Humble, `Joints` edita el estado inicial o el estado objetivo que se haya actualizado más recientemente. Después de establecer `Start State` o finalizar la ejecución, confirma que aparezca `Group joints of goal state` antes de volver a editar.

La esfera cian y los anillos rojo, verde y azul son controles de interacción del efector final para la planificación manual. En el panel `Displays` de la parte inferior izquierda, despliega `MotionPlanning` → `Planning Request`:

- **Arrastrar el efector final manualmente:** desactiva `Query Start State` y activa `Query Goal State` para editar el objetivo.
- **Ejecutar scripts de rectángulo o de recogida y colocación:** desactiva tanto `Query Start State` como `Query Goal State` para ocultar la esfera y los anillos. Vuelve a activar `Query Goal State` para reanudar el arrastre manual.
- **Mantener visibles el robot y la traza:** mantén activados `PlanningScene` y `RectangleTrace`. Establece el tema de `RectangleTrace` en `/draw_square/markers`. Si una ventana antigua de RViz no muestra la traza, selecciona `Add` → `By display type` → `MarkerArray` y establece su `Topic` en `/draw_square/markers`, o reinicia MoveIt para cargar la configuración actualizada de RViz.

Si la ejecución informa `Invalid Trajectory: start point deviates from current robot state more than 0.05`, seguido de `failed or timeout reached`, el inicio de la trayectoria no coincide con la retroalimentación actual de las articulaciones. En este error, `expected` es el inicio de la trayectoria y `current` es la retroalimentación, no el objetivo final. Restablece el estado inicial, confirma que estás editando el objetivo y vuelve a planificar. Aumentar los tiempos de espera de ejecución o ampliar la tolerancia del estado inicial no corrige esta discrepancia.

Usa `demo.launch.py` para la simulación, o el controlador de hardware junto con `hardware.launch.py` para el brazo real. No ejecutes ambos entornos de MoveIt al mismo tiempo. Para inspeccionar los publicadores de estados de articulaciones, ejecuta:

```bash
ros2 topic info /joint_states --verbose
ros2 topic info /rebotarm/joint_states --verbose
```

### Ejecutar la demostración de dibujo de un cuadrado

Este ejemplo utiliza una **simulación simulada**: una interfaz de hardware simulada de `ros2_control` muestra el robot y su movimiento en RViz sin simular el contacto físico. La demostración se conecta al entorno de MoveIt en ejecución. `model:=rs` selecciona el modelo del robot; no selecciona entre simulación y hardware real.

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

**1. Terminal A: inicia la simulación y mantenla en ejecución.** Si esta simulación ya está en ejecución, no la inicies de nuevo:

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 launch rebotarm_moveit_config demo.launch.py model:=rs
```

Para ROS2 Humble, sustituye `jazzy` por `humble` en estos comandos y en los siguientes. La demostración solo controla el brazo real si has iniciado el controlador de hardware y `hardware.launch.py` como se describió anteriormente. No ejecutes ambos entornos al mismo tiempo.

</div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

**2. Terminal B: ejecuta la demostración del rectángulo.** Después de modificar el código de la demostración, ejecuta `colcon build --symlink-install --packages-select rebotarm_moveit_demos rebotarm_moveit_config` desde el espacio de trabajo y vuelve a cargar el entorno. No necesitas hacer clic en `Plan` ni en `Execute` en RViz:

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 launch rebotarm_moveit_demos draw_square.launch.py model:=rs
```

</div>
</section>

</div>

`draw_square` primero cierra la pinza. Tras confirmar que se ha cerrado correctamente, restablece el brazo, lo mueve por las cuatro esquinas de un rectángulo coplanario y regresa a la primera esquina. Si la interfaz de la pinza no está disponible o el cierre falla, la demostración se detiene.

En RViz, **la línea cian fina es el rectángulo de referencia; la línea amarilla es el movimiento real de `gripper_tcp` muestreado desde TF**. El registro comienza después de alcanzar la primera esquina, excluyendo los movimientos de restablecimiento y aproximación. Al volver a ejecutar la demostración, se borra la traza anterior. La demostración utiliza planificación en el espacio de articulaciones entre las esquinas, por lo que no se garantiza que el movimiento real siga los cuatro bordes rectos de referencia.

Los parámetros predeterminados se encuentran en:

```text
src/rebotarm_moveit_demos/config/draw_square_rs.yaml
```

Parámetros habituales:

| Parámetro | Descripción |
|---|---|
| `start_point` | Posición de restablecimiento de las articulaciones antes de que comience la demostración |
| `closed_gripper_position` | Posición simulada de la articulación de un lado de la pinza cuando está cerrada; valor predeterminado `0.0` |
| `hardware_closed_gripper_position` | Posición del motor de la pinza física cuando está cerrada; valor predeterminado `0.0`; verifica los límites del hardware antes de usarlo |
| `rectangle_center` | Centro del rectángulo en `base_link` |
| `rectangle_width` / `rectangle_height` | Dimensiones del rectángulo en metros |
| `tcp_rpy` | Orientación del TCP; de forma predeterminada, la pinza apunta hacia abajo |
| `tcp_yaw_offsets` | Valores alternativos de guiñada para la cinemática inversa, utilizados para evitar giros excesivos de joint6 |

`draw_square` es útil para verificar si la cinemática inversa, la planificación de trayectorias y la ejecución de MoveIt funcionan correctamente. Si la planificación falla, comprueba primero si el estado inicial de las articulaciones, el centro del rectángulo, la orientación del TCP y los límites de las articulaciones son razonables.

### Ejecutar la demostración de recogida y colocación

Mantén en ejecución la simulación de la terminal A. Cuando termine la demostración del rectángulo, ejecuta lo siguiente en la terminal B. Mantén desactivados tanto `Query Goal State` como `Query Start State` en RViz; no hagas clic en `Plan` ni en `Execute`.

Si en su lugar iniciaste el controlador de hardware y `hardware.launch.py`, el mismo comando controla el brazo real. La demostración de recogida y colocación no inicia ni cambia entre los entornos de simulación y hardware:

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 launch rebotarm_moveit_demos pick_place.launch.py model:=rs
```

Los parámetros predeterminados se encuentran en:

```text
src/rebotarm_moveit_demos/config/pick_place_rs.yaml
```

Parámetros habituales:

| Parámetro | Descripción |
|---|---|
| `ready_point` | Posición de preparación de las articulaciones utilizada antes y después de la recogida y colocación |
| `pick_position` | Posición del centro de la base del objeto en `base_link` |
| `pick_tcp_rpy` / `place_tcp_rpy` | Orientación del TCP para la recogida y la colocación |
| `object_dimensions` | Dimensiones del objeto en la escena de planificación, en metros |
| `max_gripper_width` | Apertura total máxima de la pinza; valor predeterminado `0.09m` |
| `open_gripper_position` / `grasp_gripper_position` / `closed_gripper_position` | Posiciones simuladas de la articulación de un lado de la pinza |
| `hardware_open_gripper_position` / `hardware_closed_gripper_position` | Posiciones de apertura y cierre del motor de la pinza física |

En la simulación con hardware simulado, `pick_place` añade un objeto virtual a la escena de planificación. La vinculación y desvinculación en la escena hacen que el objeto siga a la pinza; esto no simula el contacto físico ni la fuerza de agarre.

`pick_place` abre la pinza, se desplaza a la pose de recogida, cierra la pinza, se desplaza a la pose de colocación y suelta el objeto. Las posiciones simuladas de las articulaciones de la pinza y las posiciones del motor de la pinza en el hardware real son parámetros diferentes. Antes de ejecutar en hardware real, confirma la dirección y los límites de apertura y cierre de la pinza.

### Archivos de configuración de MoveIt

| Archivo | Descripción |
|---|---|
| `rebotarm_moveit_config/config/rebotarm_rs.urdf.xacro` | Modelo del robot B601-RS utilizado por MoveIt, incluidos la pinza y `gripper_tcp` |
| `rebotarm_moveit_config/config/rebotarm_rs.ros2_control.xacro` | Descripción del hardware simulado de ros2_control para la simulación |
| `rebotarm_moveit_config/config/rebotarm_rs.srdf` | Grupos de MoveIt, efector final, estados predeterminados y configuración semántica |
| `rebotarm_moveit_config/config/kinematics.yaml` | Configuración del solucionador de cinemática inversa |
| `rebotarm_moveit_config/config/joint_limits.yaml` | Límites de las articulaciones utilizados por la planificación de MoveIt |
| `rebotarm_moveit_config/config/ompl_planning.yaml` | Parámetros del planificador OMPL |
| `rebotarm_moveit_config/config/moveit_controllers.yaml` | Configuración del controlador de ejecución de trayectorias de MoveIt para la simulación |
| `rebotarm_moveit_config/config/moveit_hardware_controllers.yaml` | Configuración del controlador de ejecución de trayectorias de MoveIt para hardware real |
| `rebotarm_moveit_config/config/ros2_controllers.yaml` | Configuración del controlador de ros2_control para la simulación |
| `rebotarm_moveit_config/config/initial_positions.yaml` | Posiciones iniciales de las articulaciones para el hardware simulado |
| `rebotarm_moveit_demos/config/draw_square_rs.yaml` | Parámetros de la demostración de dibujo de un cuadrado |
| `rebotarm_moveit_demos/config/pick_place_rs.yaml` | Parámetros de la demostración de recogida y colocación |

## Preguntas frecuentes

### ¿Qué necesito para usar ROS 2 con el reBot Arm B601-RS?

Usa un equipo compatible con Ubuntu, el espacio de trabajo de ROS 2 de Seeed Studio y una conexión SocketCAN para el brazo físico. Esta guía utiliza ROS 2 Jazzy en Ubuntu 24.04 como configuración principal y ROS 2 Humble en Ubuntu 22.04 como referencia.

### ¿Puedo probar MoveIt 2 antes de conectar el reBot Arm B601-RS?

Sí. El espacio de trabajo oficial incluye un modelo del robot B601-RS y una configuración de simulación de MoveIt 2 para planificar en RViz. Usa la [configuración de hardware](#usar-MoveIt-con-hardware-rebotarm) independiente cuando estés listo para ejecutar trayectorias en el brazo físico.

[Ver la configuración de simulación de MoveIt 2](#usar-MoveIt-en-simulación)

### 1. Aparece `socketcan write failed: Network is down` al iniciar

Esto significa que la interfaz CAN aún no se ha activado. Primero comprueba la interfaz:

```bash
ip -details link show can0
```

Reinicia CAN:

```bash
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can0 up
```

### 2. No se encuentra `can0`

Primero confirma que el adaptador CAN esté conectado y comprueba el nombre de la interfaz:

```bash
ip -br link
```

Si usas PCAN-USB:

```bash
sudo modprobe peak_usb
ip -br link
```

Si el nombre de la interfaz no es `can0`, sustituye `channel` al iniciar:

```bash
ros2 launch rebotarm_bringup bringup.launch.py model:=rs channel:=can1
```

### 3. El modelo del robot no se muestra en RViz

Comprueba lo siguiente:

- Si se ha cargado el entorno del espacio de trabajo: `source install/setup.bash`
- Si `Fixed Frame` está configurado como `base_link`
- Si `robot_state_publisher` se inició correctamente
- Si la ruta de la malla URDF es `package://rebotarm_bringup/description/...`

Si el modelo se muestra pero la vista no es adecuada, cambia el tipo de vista a `Move Camera` en el panel `Views` de RViz, configura `Target Frame` como `base_link` y ajusta `Distance`.

### 4. La planificación de MoveIt falla

Si la demostración muestra `MoveIt planning failed`, comprueba lo siguiente:

- Confirma que se haya iniciado `demo.launch.py` o `hardware.launch.py` y que `move_group` esté funcionando correctamente.
- Confirma que el estado actual de las articulaciones no esté desactualizado y que `/joint_states` o `/rebotarm/joint_states` se esté publicando con normalidad.
- Confirma que el punto objetivo esté dentro del espacio de trabajo alcanzable y que la orientación objetivo no provoque que la muñeca o la pinza colisionen con el cuerpo del brazo.
- Confirma que los límites de las articulaciones y de velocidad en `joint_limits.yaml` coincidan con los del brazo robótico actual.
- Primero planifica manualmente en el complemento MotionPlanning de RViz. Ejecuta la demostración solo después de confirmar que la trayectoria esté libre de colisiones.

### 5. Aparece una advertencia del puerto SHM de FastDDS

Si el terminal muestra algo como:

```text
[RTPS_TRANSPORT_SHM Error] Failed init_port fastrtps_port7002: open_and_lock_file failed
```

Esto suele deberse a archivos de bloqueo de memoria compartida de FastDDS que quedaron después de que un proceso anterior de ROS2 terminara de forma anormal. Si los servicios y las acciones siguen respondiendo con normalidad, esta advertencia normalmente no afecta al control.

Para eliminarlos, detén primero los procesos de ROS2 relacionados y luego ejecuta:

```bash
pkill -f ros2
pkill -f reBotArmController
rm -f /dev/shm/fastrtps_port*
```

Si quieres omitir temporalmente el transporte por memoria compartida, configura lo siguiente antes de iniciar ROS2:

```bash
export FASTDDS_BUILTIN_TRANSPORTS=UDPv4
```

### 6. ¿Qué ocurre si uso Humble?

Los usuarios de Humble pueden seguir el mismo flujo de trabajo, sustituir `jazzy` por `humble` en los comandos e instalar las dependencias correspondientes según la documentación oficial de Humble. Después de cambiar de distribución de ROS2, ejecuta `colcon build` de nuevo.

### 7. No se encuentra `pinocchio`

Si un nodo o comando de verificación informa:

```text
ModuleNotFoundError: No module named 'pinocchio'
```

Primero asegúrate de que el paquete Pinocchio para tu distribución de ROS2 esté instalado:

```bash
sudo apt install -y ros-${ROS_DISTRO}-pinocchio
```

Luego asegúrate de que el terminal actual haya cargado el entorno de ROS2:

```bash
source /opt/ros/${ROS_DISTRO}/setup.bash
python3 -c "import pinocchio; print(pinocchio.__version__)"
```

Si aún no se encuentra, comprueba si la ruta de búsqueda actual de Python contiene la ruta de los paquetes de Python de ROS2:

```bash
python3 -c "import sys; print('\n'.join(sys.path))"
```

Después de cargar el entorno de Jazzy, deberías ver una ruta similar a `/opt/ros/jazzy/lib/python3.12/site-packages`. Si usas Humble, sustituye `jazzy` por `humble` en los comandos.

## Contacto

- Soporte técnico: [Enviar una incidencia](https://github.com/Seeed-Projects/reBotArmController_ROS2/issues)
- Repositorio del proyecto: [Espacio de trabajo oficial de ROS 2 para reBot Arm](https://github.com/Seeed-Projects/reBotArmController_ROS2)
- Foro: [Foro de Seeed Studio](https://forum.seeedstudio.com/)

## Referencias

- [Guía de inicio rápido de reBot Arm B601-RS](https://wiki.seeedstudio.com/es/rebot_b601_rs_getting_started/)
- [Documentación de ROS2 Humble](https://docs.ros.org/en/humble/)
- [Documentación de ROS2 Jazzy](https://docs.ros.org/en/jazzy/)
- [reBotArm_control_py](https://github.com/Seeed-Projects/reBotArm_control_py)
- [Documentación de MoveIt 2](https://moveit.picknik.ai/main/index.html)

</div>
