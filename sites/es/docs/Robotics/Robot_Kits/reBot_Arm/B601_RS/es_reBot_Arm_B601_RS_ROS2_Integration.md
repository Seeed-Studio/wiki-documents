---
description: Este tutorial muestra cómo configurar el espacio de trabajo de control ROS2 para el reBot Arm B601-RS, incluida la conexión SocketCAN, el control del brazo, la visualización en RViz y la integración con MoveIt 2.
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp
title: B601-RS con ROS2
keywords:
  - reBot Arm
  - B601-RS
  - ROS2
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


# Integración de ROS2 con reBot Arm B601-RS

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp" alt="reBot Arm B601-RS" />
</div>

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

<p align="center">
    <a href="./LICENSE">
        <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT" />
    </a>
    <img src="https://img.shields.io/badge/ROS2-Humble | Jazzy-blue.svg" alt="ROS2 Humble | Jazzy" />
    <img src="https://img.shields.io/badge/Python-3.10%2B-blue.svg" alt="Python Version" />
    <img src="https://img.shields.io/badge/Version-v0.3.0-brightgreen.svg" alt="Version v0.3.0" />
    <img src="https://img.shields.io/badge/Platform-Ubuntu%2022.04+-orange.svg" alt="Platform" />
</p>

<p align="center">
  <strong>Control ROS2 · SocketCAN · Visualización en RViz · Compatibilidad con MoveIt 2 · Compensación de gravedad</strong>
</p>

Este tutorial muestra cómo controlar el reBot Arm B601-RS mediante el espacio de trabajo ROS2 `rebotarm_ros2`. El espacio de trabajo integra el SDK de Python `reBotArm_control_py`, que incluye cinemática inversa basada en Pinocchio, planificación de trayectorias y compensación de gravedad, en temas, servicios y acciones de ROS2. Esto facilita el uso de la planificación de alto nivel, la visualización en RViz, la compensación de gravedad, el control de la pinza y el desarrollo de aplicaciones personalizadas.

:::note
Este tutorial utiliza `Ubuntu 24.04 + ROS2 Jazzy` como entorno de referencia principal. Se puede seguir el mismo procedimiento con ROS2 Humble / Ubuntu 22.04.
:::

<p align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/ros2/MoveIt2_RS.gif" alt="reBot Arm B601-RS MoveIt 2 demo" />
</p>

## Características del proyecto

1. **Interfaces ROS2 estándar**  
   Proporciona interfaces comunes como `/rebotarm/joint_states`, `/rebotarm/arm_status`, `FollowJointTrajectory`, `GripperCommand` y `MoveToPose`.

2. **Nodos de cinemática, planificación de trayectorias y compensación de gravedad listos para usar**  
   Proporciona compatibilidad inmediata con cinemática directa e inversa, planificación de trayectorias, compensación de gravedad y visualización en RViz.

3. **Integración con MoveIt 2**  
   Incluye la configuración de MoveIt 2 y demostraciones de aplicaciones, con compatibilidad para la planificación simulada mediante el complemento MotionPlanning de RViz y la ejecución en hardware real mediante el nodo de control de hardware.

## Especificaciones

El hardware de este tutorial es proporcionado por [Seeed Studio](https://www.seeedstudio.com/).

| Parámetro | Especificación |
|---|---|
| Modelo de brazo robótico | reBot Arm B601-RS |
| Grados de libertad | 6 grados de libertad + pinza |
| Comunicación | CAN |
| Canal CAN predeterminado | `can0` |
| Modo de control predeterminado del brazo | `mit` |
| Sistema recomendado | Ubuntu 24.04 + ROS2 Jazzy + Python 3.12 |
| Sistema de referencia | Ubuntu 22.04 + ROS2 Humble + Python 3.10 |

## Lista de materiales (BOM)

| Componente | Cantidad | Incluido |
|---|---|---|
| Brazo robótico reBot Arm B601-RS | 1 | ✅ |
| Pinza | 1 | ✅ |
| Adaptador CAN | 1 | ✅ |
| Adaptador de alimentación | 1 | ✅ |
| Cable de comunicación | 1 | ✅ |
| PC anfitrión con Ubuntu | 1 | A cargo del usuario |

## Cableado

1. Conecta el adaptador CAN al bus CAN del brazo robótico.
2. Conecta el motor de la pinza al mismo bus CAN.
3. Enciende el brazo robótico y conecta el adaptador CAN al equipo anfitrión.
4. Comprueba que el equipo anfitrión reconoce la interfaz CAN:

```bash
ip -br link
```

Activa la interfaz CAN:

```bash
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can0 up
ip -details link show can0
```

## Requisitos del entorno

| Elemento | Requisito recomendado |
|---|---|
| Sistema operativo | Ubuntu 24.04; Ubuntu 22.04 puede utilizarse como referencia |
| ROS2 | Jazzy; Humble puede utilizarse como referencia |
| Python | Python del sistema. Jazzy suele utilizar la versión 3.12, mientras que Humble suele utilizar la 3.10 |

## Pasos de instalación

### Paso 0. Completa la preparación básica del brazo robótico

Antes de comenzar la integración con ROS2, completa la [guía de inicio rápido del reBot Arm B601-RS](https://wiki.seeedstudio.com/es/rebot_b601_rs_getting_started/), incluidos el montaje, la configuración de los ID de los motores, la inicialización de la posición cero y otras tareas básicas de preparación.

### Paso 1. Instala la versión de ROS2 para tu sistema Ubuntu

Consulta la guía de instalación de ROS2 de Seeed Studio Wiki o la documentación oficial de ROS2:

- [Instalación de ROS2 Jazzy en Ubuntu](https://docs.ros.org/en/jazzy/Installation/Ubuntu-Install-Debs.html)
- [Instalación de ROS2 Humble en Ubuntu](https://docs.ros.org/en/humble/Installation/Ubuntu-Install-Debs.html)
- [Instalación de ROS2 Humble en Seeed Studio Wiki](https://wiki.seeedstudio.com/es/install_ros2_humble/)

### Paso 2. Instala las herramientas de compilación y las dependencias de ROS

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

Verifica la instalación:

```bash
source /opt/ros/${ROS_DISTRO}/setup.bash
python3 -c "import pinocchio; print('pinocchio', pinocchio.__version__)"
```

### Paso 3. Clona el repositorio de código

Este tutorial utiliza `~/rebotarm_ros2` como directorio del espacio de trabajo y el repositorio oficial de Seeed-Projects:

```bash
cd ~
git clone https://github.com/Seeed-Projects/reBotArmController_ROS2.git rebotarm_ros2
cd ~/rebotarm_ros2
```

Si clonaste el repositorio en otro directorio, sustituye cada aparición de `~/rebotarm_ros2` a continuación por su ruta absoluta. Las rutas relativas como `third_party`, `src` e `install` son relativas a la raíz del espacio de trabajo.



### Paso 4. Instala motorbridge

Instala `motorbridge` desde la fuente oficial de PyPI:

```bash
python3 -m pip install --user --break-system-packages --index-url https://pypi.org/simple motorbridge
```

Si utilizas Ubuntu 22.04 / ROS2 Humble, normalmente puedes eliminar `--break-system-packages`:

```bash
python3 -m pip install --user --index-url https://pypi.org/simple motorbridge
```

### Paso 5. Obtén el SDK de bajo nivel

```bash
cd ~/rebotarm_ros2
mkdir -p third_party
git clone https://github.com/Seeed-Projects/reBotArm_control_py.git third_party/reBotArm_control_py
```

### Paso 6. Compila el espacio de trabajo

:::note Versión del código
La señal periódica de estado, la detección de salida de la compensación de gravedad y el trazado de rectángulos descritos aquí corresponden a la [PR n.º 7 del controlador ROS2](https://github.com/Seeed-Projects/reBotArmController_ROS2/pull/7). Antes de utilizar estas funciones, asegúrate de que tu copia del repositorio incluya esos cambios; después, vuelve a compilar y reinicia el nodo de control.
:::

```bash
cd ~/rebotarm_ros2
source /opt/ros/${ROS_DISTRO}/setup.bash
colcon build --symlink-install
source install/setup.bash
```

Verifica las entradas ejecutables:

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

## Inicio rápido

:::caution
Antes de utilizar el brazo robótico, ten en cuenta lo siguiente: **El controlador del brazo robótico tiene un alto grado de libertad. Antes de habilitar el controlador o encender el brazo, asegúrate de que no haya personas ni obstáculos en el espacio de trabajo. Revisa cuidadosamente cada comando de movimiento para evitar accidentes. Las operaciones peligrosas están estrictamente prohibidas; eres responsable de cualquier consecuencia.**
:::

### Inicia el sistema completo

En cada terminal nueva, accede al espacio de trabajo y carga tanto el entorno de ROS2 como el del espacio de trabajo. Los siguientes comandos utilizan `/opt/ros/jazzy/setup.bash`; para ROS2 Humble, utiliza `/opt/ros/humble/setup.bash` en su lugar.

Primero, comprueba que la interfaz CAN esté activa:

```bash
ip -details link show can0
```

El inicio completo pone en marcha:

- El nodo de control `reBotArmController`
- `robot_state_publisher`
- RViz opcional

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 launch rebotarm_bringup bringup.launch.py model:=rs channel:=can0
```

Si solo vas a utilizar B601-RS durante un periodo prolongado, puedes cambiar manualmente `default_model` en `src/rebotarm_bringup/config/rebotarm_hardware.yaml` a `rs`. Después, puedes omitir `model:=rs` y conservar únicamente el parámetro del canal CAN utilizado:

```bash
ros2 launch rebotarm_bringup bringup.launch.py channel:=can0
```

### Inicia la visualización en RViz

```bash
ros2 launch rebotarm_bringup bringup.launch.py model:=rs channel:=can0 use_rviz:=true
```

Si el modelo aparece demasiado pequeño en RViz, ajusta la vista desde el panel `Views` de la izquierda:

- Establece `Target Frame` en `base_link`
- Cambia el tipo de vista a `Move Camera`
- Ajusta `Distance`, por ejemplo, a `1.0` o `1.5`
- Comprueba que `Fixed Frame` esté establecido en `base_link`

### Inicia solo el nodo de control

Si no necesitas URDF ni RViz:

```bash
ros2 launch rebotarm_bringup driver.launch.py model:=rs channel:=can0
```

Utiliza ros launch para iniciar el nodo, ya que el archivo de lanzamiento proporciona la configuración de hardware desde `rebotarm_bringup/config`.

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

En este caso, `/rebotarm/joint_states` pasa a ser `/right_arm/joint_states`.

## API comunes

### Tópicos de estado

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

`--once` finaliza después de recibir un mensaje. El nodo de control publica `arm_status` cada segundo y al iniciarse o cambiar de estado, por lo que no se necesitan opciones adicionales de QoS. Después de recompilar el código fuente modificado, reinicia el nodo de control. Si no llega ningún resultado, pulsa `Ctrl+C` para detener la comprobación y confirma que el nodo de control de la terminal A esté en ejecución.

### Servicios

| API | Tipo | Descripción |
|---|---|---|
| `/rebotarm/enable` | `std_srvs/srv/Trigger` | Habilitar el brazo robótico |
| `/rebotarm/disable` | `std_srvs/srv/Trigger` | Deshabilitar el brazo robótico |
| `/rebotarm/safe_home` | `std_srvs/srv/Trigger` | Volver a la posición inicial segura |
| `/rebotarm/set_zero` | `rebotarm_msgs/srv/SetZero` | Establecer la posición cero de todas las articulaciones o de una sola |
| `/rebotarm/move_to_pose_ik` | `rebotarm_msgs/srv/MoveToPoseIK` | Comprobación previa de cinemática inversa y solución de articulaciones objetivo |
| `/rebotarm/gripper/set` | `rebotarm_msgs/srv/SetGripper` | Establecer la posición del motor de la pinza en radianes |
| `/rebotarm/gripper/open` | `rebotarm_msgs/srv/GripperCommand` | Abrir la pinza según el valor configurado |
| `/rebotarm/gripper/close` | `rebotarm_msgs/srv/GripperCommand` | Cerrar la pinza según el valor configurado |
| `/rebotarm/gravity_compensation/start` | `std_srvs/srv/Trigger` | Iniciar la compensación de gravedad |
| `/rebotarm/gravity_compensation/stop` | `std_srvs/srv/Trigger` | Detener la compensación de gravedad |

### Acciones

| API | Tipo | Descripción |
|---|---|---|
| `/rebotarm/move_to_pose` | `rebotarm_msgs/action/MoveToPose` | Movimiento a una pose del efector final |
| `/rebotarm/follow_joint_trajectory` | `control_msgs/action/FollowJointTrajectory` | Punto de entrada compatible con trayectorias articulares estándar |
| `/rebotarm/gripper/command` | `control_msgs/action/GripperCommand` | Acción estándar de la pinza |

## Ejemplos de control básico

### 1. Iniciar el nodo de control y comprobar su estado

**Terminal A: inicia el nodo de control y mantenlo en ejecución.** Gestiona continuamente las solicitudes de tópicos, servicios y acciones. Si `bringup.launch.py` o `driver.launch.py` ya está en ejecución desde la guía de inicio rápido, mantén esa terminal abierta; no inicies un segundo controlador para el mismo brazo.

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 launch rebotarm_bringup driver.launch.py model:=rs channel:=can0
```

Cuando aparezca `reBotArmController started`, mantén la terminal A en ejecución y utiliza otra terminal para los comandos posteriores.

**Terminal B: carga el entorno y comprueba que lleguen los mensajes de estado.**

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 topic echo /rebotarm/joint_states --once
ros2 topic echo /rebotarm/arm_status --once
```

Cada comando `--once` finaliza después de recibir un mensaje. Continúa con los pasos 2–5 en la terminal B. Para supervisar continuamente, carga el mismo entorno en una terminal adicional y ejecuta `ros2 topic echo /rebotarm/joint_states`. No es necesario escuchar continuamente un tópico para enviar comandos; el controlador de la terminal A debe permanecer en ejecución.

El nodo de control habilita automáticamente el brazo e inicia su bucle de control después de conectarse. Normalmente, tanto `enabled` como `control_loop_active` en `arm_status` tienen el valor `true`, por lo que no es necesario llamar manualmente a `/rebotarm/enable`. Si deshabilitaste el brazo anteriormente, confirma primero que no haya ninguna tarea de trayectoria, retorno a la posición inicial o compensación de gravedad activa y, a continuación, vuelve a habilitarlo:

```bash
# Only needed to resume control after the arm was disabled
ros2 service call /rebotarm/enable std_srvs/srv/Trigger "{}"
```

### 2. Mover a una pose del efector final

```bash
ros2 action send_goal /rebotarm/move_to_pose rebotarm_msgs/action/MoveToPose \
  "{target_pose: {position: {x: 0.30, y: 0.0, z: 0.30}, orientation: {x: 0.0, y: 0.0, z: 0.0, w: 1.0}}, duration: 2.0}"
```

La acción `move_to_pose` la ejecuta el controlador de pose final del SDK. El modo de control del brazo B601-RS está configurado de forma predeterminada como `mit` en `rebotarm_hardware.yaml`.

### 3. Enviar un objetivo articular

```bash
ros2 action send_goal /rebotarm/follow_joint_trajectory \
  control_msgs/action/FollowJointTrajectory \
  "{trajectory: {joint_names: ['joint1','joint2','joint3','joint4','joint5','joint6'],
    points: [{positions: [0.1,0,0,0,0,0], time_from_start: {sec: 5}}]}}"
```

### 4. Controlar la pinza

```bash
ros2 service call /rebotarm/gripper/open rebotarm_msgs/srv/GripperCommand "{}"
ros2 service call /rebotarm/gripper/close rebotarm_msgs/srv/GripperCommand "{}"
```

También puedes enviar una posición explícita para el motor de la pinza:

```bash
ros2 service call /rebotarm/gripper/set rebotarm_msgs/srv/SetGripper "{position: 5.0}"
```

### 5. Volver a la posición inicial segura y deshabilitar

```bash
ros2 service call /rebotarm/safe_home std_srvs/srv/Trigger
ros2 service call /rebotarm/disable std_srvs/srv/Trigger
```

## Ejemplos de demostración

Mantén el nodo de control en ejecución en la terminal A y utiliza la terminal B para los siguientes ejemplos. No repitas el comando de lanzamiento si ya hay un controlador en ejecución. En cada terminal nueva, carga primero el entorno:

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
```

`MoveTo` y `MoveToPose` pueden ejecutarse directamente después de iniciar el nodo de control. `GravityCompensation` y `GripperControl` llaman internamente a `/rebotarm/enable`; no habilites el brazo manualmente antes de iniciarlos. Ejecuta los ejemplos de uno en uno y espera a que termine cada uno antes de iniciar otro.

### Ejemplo de movimiento articular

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

El script llama primero a `/rebotarm/enable` y después inicia la compensación de gravedad. Al pulsar `Ctrl+C`, llama a `/rebotarm/safe_home` y luego a `/rebotarm/disable`. `safe_home` se encarga de salir de la compensación de gravedad antes de moverse a la posición inicial segura.

Si el nodo de control de la terminal A se cierra, el programa de compensación de gravedad de la terminal B también finaliza automáticamente. También finaliza si falta la señal periódica de estado durante unos 3 segundos, sin enviar solicitudes duplicadas de retorno a la posición inicial o deshabilitación. Cuando RS ya está en su modo MIT predeterminado, al entrar en la compensación de gravedad se conserva el estado de habilitación. DM mantiene su procedimiento actual de cambio de modo al pasar del modo de posición/velocidad a MIT.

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

Al salir, el script cierra la pinza y llama a `/rebotarm/disable`. Vuelve a habilitar el brazo antes de enviar más comandos manuales a la pinza. Al ejecutar este script de nuevo, el brazo se habilita internamente.

Después de iniciarlo, introduce:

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
| `rebotarm_hardware.yaml` | Selección de hardware de la capa superior de ROS2 y valores que sobrescriben los parámetros del SDK para B601-RS |
| `driver_params.yaml` | Ejemplos de parámetros de ROS |

El valor predeterminado de `default_model` al principio de `rebotarm_hardware.yaml` puede ser `dm`. Si quieres que B601-RS sea el modelo predeterminado, cámbialo a:

```yaml
default_model: rs
```

Después de este cambio, B601-RS se utilizará automáticamente cuando no se pase explícitamente `model:=...`.

Parámetros de lanzamiento comunes:

| Parámetro | Valor predeterminado | Descripción |
|---|---|---|
| `hardware_config` | `rebotarm_hardware.yaml` integrado de la inicialización | Ruta de configuración del hardware de la capa superior de ROS2 |
| `model` | `rs` | Este tutorial pasa explícitamente `rs` para seleccionar la configuración de B601-RS |
| `channel` | `can0` | Canal SocketCAN |
| `joint_state_rate` | `100.0` | Frecuencia de publicación de `/rebotarm/joint_states` |
| `cmd_arbitration` | `reject` | Arbitraje de comandos de bajo nivel para las articulaciones del brazo durante la ejecución de trayectorias, `reject` o `preempt` |
| `arm_namespace` | `rebotarm` | Prefijo del espacio de nombres de ROS |
| `frame_id` | `base_link` | Marco de referencia de la base del brazo robótico |
| `ee_frame_id` | `gripper_end` | Marco de referencia del efector final |
| `use_rviz` | `false` | Indica si se inicia RViz durante la inicialización |
| `disable_after_safe_home` | `true` | Controla si los motores se deshabilitan después de completar el retorno a la posición inicial segura |

Configuración clave predeterminada para B601-RS en `rebotarm_hardware.yaml`:

| Elemento | Valor predeterminado |
|---|---|
| Canal de comunicación | `can0` |
| Modo de control del brazo | `mit` |
| Posición de apertura de la pinza | `5.0` |
| Posición de cierre de la pinza | `0.0` |
| Ganancia de salida de compensación de gravedad para las articulaciones 2/3 | `1.5` |

## Tópicos de comandos de bajo nivel

El espacio de trabajo de ROS2 también proporciona tópicos de depuración de motores de bajo nivel:

| API | Tipo | Descripción |
|---|---|---|
| `/rebotarm/joints/<joint>/cmd/mit` | `rebotarm_msgs/msg/JointMitCmd` | Comando MIT sin procesar para una articulación |
| `/rebotarm/joints/<joint>/cmd/pos_vel` | `rebotarm_msgs/msg/JointPosVelCmd` | Comando de posición-velocidad sin procesar para una articulación |
| `/rebotarm/gripper/cmd/mit` | `rebotarm_msgs/msg/JointMitCmd` | Comando MIT sin procesar para la pinza |
| `/rebotarm/gripper/cmd/pos_vel` | `rebotarm_msgs/msg/JointPosVelCmd` | Comando de posición-velocidad sin procesar para la pinza |

:::caution
Los tópicos de comandos de bajo nivel están destinados a la depuración y la experimentación. No realizan comprobaciones de cinemática inversa, planificación de trayectorias ni validez de URDF. Para movimientos a nivel de aplicación, utiliza preferentemente servicios y acciones como `/move_to_pose`, `/follow_joint_trajectory` y `/gripper/set`.
:::

## MoveIt 2

MoveIt 2 es un framework de planificación de movimientos para brazos robóticos. Aquí se encarga principalmente de la cinemática inversa, la detección de colisiones, la planificación de trayectorias y su ejecución. El paquete de demostración mantiene los flujos de la aplicación separados del controlador de bajo nivel. Para obtener más información, consulta la [documentación oficial de MoveIt 2](https://moveit.picknik.ai/main/index.html).

El contenido relacionado con MoveIt se divide en dos paquetes:

| Paquete | Propósito |
|---|---|
| `rebotarm_moveit_config` | Modelo del robot, SRDF, cinemática, límites de articulaciones y configuración del controlador y RViz |
| `rebotarm_moveit_demos` | Demostraciones de aplicaciones basadas en MoveIt 2 |

El entorno de MoveIt utiliza hardware simulado mediante `ros2_control` y `move_group` para la planificación y la ejecución. Es adecuado para validar el modelo, la cinemática inversa, la planificación de trayectorias y el flujo de la demostración en RViz.

Este repositorio también admite hardware real. Antes de conectar el hardware real, asegúrate de que la configuración de posición cero del brazo, las direcciones y los límites de las articulaciones, los límites de velocidad y el rango de apertura y cierre de la pinza sean correctos, o conserva la configuración predeterminada del repositorio.

### Configuración del entorno de MoveIt

Primero, asegúrate de que el entorno ROS2 esté disponible. El siguiente comando instala las dependencias para la `ROS_DISTRO` cargada actualmente:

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

La planificación de MoveIt se puede utilizar mediante la interfaz gráfica de RViz o llamando a nodos, tanto en simulación como en escenarios reales.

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

#### Usar MoveIt con hardware reBotArm

Para escenarios reales, inicia primero el nodo de control del hardware y, después, el entorno de MoveIt para hardware real:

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
Antes de ejecutar cualquier demostración en hardware real, asegúrate de que no haya personas ni obstáculos en el espacio de trabajo del brazo robótico, verifica primero la trayectoria planificada en RViz y prepárate para detener el controlador en cualquier momento.
:::

#### Establecer un objetivo y ejecutarlo en RViz

1. En `MotionPlanning` → `Planning`, establece `Start State` en `<current>` para planificar a partir de la retroalimentación actual de las articulaciones. Si ya muestra `<current>`, selecciona `home`, vuelve a seleccionar `<current>` y espera a que se actualice el estado.
2. Establece `Goal State` en `home` y abre `Joints` para ajustar el objetivo. Si `home` ya está seleccionado, elige otra opción y vuelve a seleccionar `home`. **Confirma que el encabezado de la tabla indique `Group joints of goal state` antes de editar.** Si indica `Group joints of start state`, estás editando el estado inicial; vuelve a `Planning` y selecciona `Goal State` de nuevo.
3. Para una comprobación inicial en simulación, establece únicamente el objetivo de `joint1` en aproximadamente `10°` y deja las demás articulaciones en cero. Los valores de las articulaciones rotativas en el editor `Joints` utilizan grados; los estados y las trayectorias de las articulaciones en ROS utilizan radianes.
4. Haz clic en `Plan`, inspecciona la vista previa y luego haz clic en `Execute`. Si el estado del brazo cambia después de la planificación, vuelve a planificar desde el estado actual.

En el complemento de RViz para ROS2 Humble, `Joints` edita el estado inicial o el objetivo que se haya actualizado más recientemente. Después de establecer `Start State` o finalizar la ejecución, confirma que aparezca `Group joints of goal state` antes de volver a editar.

La esfera cian y los anillos rojo, verde y azul son controles de interacción del efector final para la planificación manual. En el panel `Displays` de la parte inferior izquierda, despliega `MotionPlanning` → `Planning Request`:

- **Arrastrar el efector final manualmente:** desactiva `Query Start State` y activa `Query Goal State` para editar el objetivo.
- **Ejecutar scripts de rectángulo o de recogida y colocación:** desactiva tanto `Query Start State` como `Query Goal State` para ocultar la esfera y los anillos. Vuelve a activar `Query Goal State` para reanudar el arrastre manual.
- **Mantener visibles el robot y el trazado:** mantén activados `PlanningScene` y `RectangleTrace`. Establece el tópico de `RectangleTrace` en `/draw_square/markers`. Si una ventana antigua de RViz no muestra el trazado, selecciona `Add` → `By display type` → `MarkerArray` y establece su `Topic` en `/draw_square/markers`, o reinicia MoveIt para cargar la configuración actualizada de RViz.

Si la ejecución informa `Invalid Trajectory: start point deviates from current robot state more than 0.05`, seguido de `failed or timeout reached`, el inicio de la trayectoria no coincide con la retroalimentación actual de las articulaciones. En este error, `expected` es el inicio de la trayectoria y `current` es la retroalimentación, no el objetivo final. Restablece el inicio, confirma que estás editando el objetivo y vuelve a planificar. Aumentar los tiempos de espera de ejecución o ampliar la tolerancia del inicio no corrige esta discrepancia.

Usa `demo.launch.py` para la simulación, o el controlador de hardware junto con `hardware.launch.py` para el brazo real. No ejecutes ambos entornos de MoveIt al mismo tiempo. Para inspeccionar los publicadores de estados de articulaciones, ejecuta:

```bash
ros2 topic info /joint_states --verbose
ros2 topic info /rebotarm/joint_states --verbose
```

### Ejecutar la demostración de dibujo de un cuadrado

Este ejemplo utiliza una **simulación ficticia**: una interfaz de hardware simulada de `ros2_control` muestra el robot y su movimiento en RViz sin simular el contacto físico. La demostración se conecta al entorno de MoveIt en ejecución. `model:=rs` selecciona el modelo del robot; no selecciona entre simulación y hardware real.

**1. Terminal A: inicia la simulación y mantenla en ejecución.** Si esta simulación ya está en ejecución, no la inicies de nuevo:

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 launch rebotarm_moveit_config demo.launch.py model:=rs
```

Para ROS2 Humble, sustituye `jazzy` por `humble` en estos comandos y en los siguientes. La demostración solo controla el brazo real si has iniciado el controlador de hardware y `hardware.launch.py` como se describió anteriormente. No ejecutes ambos entornos al mismo tiempo.

**2. Terminal B: ejecuta la demostración del rectángulo.** Después de modificar el código de la demostración, ejecuta `colcon build --symlink-install --packages-select rebotarm_moveit_demos rebotarm_moveit_config` desde el espacio de trabajo y vuelve a cargar el entorno. No necesitas hacer clic en `Plan` ni en `Execute` en RViz:

```bash
cd ~/rebotarm_ros2
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 launch rebotarm_moveit_demos draw_square.launch.py model:=rs
```

`draw_square` primero cierra la pinza. Tras confirmar que se ha cerrado correctamente, restablece el brazo, pasa por las cuatro esquinas de un rectángulo coplanario y regresa a la primera esquina. Si la interfaz de la pinza no está disponible o el cierre falla, la demostración se detiene.

En RViz, **la línea cian fina es el rectángulo de referencia; la línea amarilla es el movimiento real de `gripper_tcp` muestreado desde TF**. El registro comienza después de alcanzar la primera esquina, excluyendo los movimientos de restablecimiento y aproximación. Al ejecutar de nuevo la demostración, se borra el trazado anterior. La demostración utiliza planificación en el espacio de articulaciones entre las esquinas, por lo que no se garantiza que el movimiento real siga los cuatro lados rectos de referencia.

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
| `tcp_yaw_offsets` | Valores alternativos de guiñada para la cinemática inversa, utilizados para evitar giros excesivos de la articulación 6 |

`draw_square` es útil para verificar si la cinemática inversa, la planificación de trayectorias y la ejecución de MoveIt funcionan correctamente. Si la planificación falla, comprueba primero si el estado inicial de las articulaciones, el centro del rectángulo, la orientación del TCP y los límites de las articulaciones son razonables.

### Ejecutar la demostración de recogida y colocación

Mantén en ejecución la simulación ficticia en la terminal A. Cuando termine la demostración del rectángulo, ejecuta lo siguiente en la terminal B. Mantén desactivados tanto `Query Goal State` como `Query Start State` en RViz; no hagas clic en `Plan` ni en `Execute`.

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

Parámetros comunes:

| Parámetro | Descripción |
|---|---|
| `ready_point` | Posición de las articulaciones de preparación utilizada antes y después de recoger y colocar |
| `pick_position` | Posición del centro de la base del objeto en `base_link` |
| `pick_tcp_rpy` / `place_tcp_rpy` | Orientación del TCP para recoger y colocar |
| `object_dimensions` | Dimensiones del objeto en la escena de planificación, en metros |
| `max_gripper_width` | Apertura total máxima de la pinza, por defecto `0.09m` |
| `open_gripper_position` / `grasp_gripper_position` / `closed_gripper_position` | Posiciones simuladas de la articulación de un lado de la pinza |
| `hardware_open_gripper_position` / `hardware_closed_gripper_position` | Posiciones de apertura y cierre del motor de la pinza física |

En la simulación con hardware simulado, `pick_place` añade un objeto virtual a la escena de planificación. La vinculación y desvinculación en la escena hacen que el objeto siga a la pinza; esto no simula el contacto físico ni la fuerza de agarre.

`pick_place` abre la pinza, se desplaza a la pose de recogida, cierra la pinza, se desplaza a la pose de colocación y suelta el objeto. Las posiciones simuladas de las articulaciones de la pinza y las posiciones del motor de la pinza física son parámetros diferentes. Antes de ejecutarlo en hardware real, confirma la dirección y los límites de apertura y cierre de la pinza.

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

Si utilizas PCAN-USB:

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

- Confirma que se haya iniciado `demo.launch.py` o `hardware.launch.py` y que `move_group` se esté ejecutando correctamente.
- Confirma que el estado actual de las articulaciones esté actualizado y que `/joint_states` o `/rebotarm/joint_states` se esté publicando con normalidad.
- Confirma que el punto de destino esté dentro del espacio de trabajo alcanzable y que la orientación de destino no provoque que la muñeca o la pinza colisionen con el cuerpo del brazo.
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

Si deseas omitir temporalmente el transporte de memoria compartida, configura lo siguiente antes de iniciar ROS2:

```bash
export FASTDDS_BUILTIN_TRANSPORTS=UDPv4
```

### 6. ¿Qué ocurre si utilizo Humble?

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

Si aún no se encuentra, comprueba si la ruta de búsqueda actual de Python contiene la ruta de los paquetes Python de ROS2:

```bash
python3 -c "import sys; print('\n'.join(sys.path))"
```

Después de cargar el entorno de Jazzy, deberías ver una ruta similar a `/opt/ros/jazzy/lib/python3.12/site-packages`. Si utilizas Humble, sustituye `jazzy` por `humble` en los comandos.

## Contacto

- Soporte técnico: [Enviar una incidencia](https://github.com/Seeed-Projects/reBotArmController_ROS2/issues)
- Repositorio del proyecto: [Github](https://github.com/Seeed-Projects/reBotArmController_ROS2)
- Foro: [Foro de Seeed Studio](https://forum.seeedstudio.com/)

## Referencias

- [Inicio rápido de reBot Arm B601-RS](https://wiki.seeedstudio.com/es/rebot_b601_rs_getting_started/)
- [Documentación de ROS2 Humble](https://docs.ros.org/en/humble/)
- [Documentación de ROS2 Jazzy](https://docs.ros.org/en/jazzy/)
- [reBotArm_control_py](https://github.com/Seeed-Projects/reBotArm_control_py)
- [Documentación de MoveIt 2](https://moveit.picknik.ai/main/index.html)
