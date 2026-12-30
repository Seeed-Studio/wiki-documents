---
title: "Inicio rápido de ROS 2 Humble en Jetson para robots móviles"
description: "Curso integral de robótica móvil: 1.4 Introducción a ROS 2 Humble"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_getting_started_ros_humble
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 1.4 Middleware de software para robótica: guía rápida de ROS 2 Humble

> **Entorno de hardware real**: reComputer Robotics J501 (AGX Orin 32GB), L4T 36.4.4 / JetPack 6.2.1
>
> **PC anfitrión**: Ubuntu 22.04.5 LTS, x86\_64

ROS 2 (sistema operativo para robots 2) es el middleware de software estándar en el campo de la robótica. Proporciona comunicación entre nodos, abstracción de hardware, gestión de paquetes y otras funciones, y sirve de base para todos los módulos de robótica posteriores (navegación, SLAM y control de brazos robóticos). En esta sección, instalarás ROS 2 Humble tanto en el J501 como en el PC anfitrión, escribirás nodos publicadores y suscriptores e implementarás la comunicación entre equipos. Este capítulo sigue la secuencia «instalar ROS 2 → ejecutar la primera demostración → configurar el espacio de trabajo» para preparar el entorno de desarrollo de ROS 2 tanto en el J501 como en el PC anfitrión.

> **¿Por qué elegir ROS 2 Humble?** Humble Hawksbill es la versión LTS (soporte a largo plazo) de ROS 2, con soporte hasta mayo de 2027, y es totalmente compatible con Ubuntu 22.04 + JetPack 6.2.
>
> **Notas sobre el entorno**: Este capítulo utiliza como ejemplos el sistema Ubuntu 22.04 integrado en el J501 y un PC anfitrión con Ubuntu 22.04 (x86). En ambos equipos se instala ROS 2 mediante el script de instalación con un clic de FishROS (consulta 1.4.2 (2) para obtener más información); otros métodos de instalación, como la compilación desde el código fuente, pueden seguirse de forma similar.

### 1.4.1 Descripción general de la arquitectura de ROS 2

Esta sección presenta qué son ROS 2 y DDS y cómo funcionan juntos; consulta la [documentación oficial](https://docs.ros.org/en/humble/index.html) para obtener información detallada.

#### (1) Conceptos fundamentales

| Concepto          | Descripción                                                             | Analogía                 |
| ---------------- | ----------------------------------------------------------------------- | ----------------------- |
| **Nodo**         | La unidad de ejecución más pequeña; cada nodo se encarga de un módulo funcional | Una función en un programa |
| **Tema**        | Comunicación asíncrona de publicación y suscripción, adecuada para flujos de datos de sensores | Una emisora de radio         |
| **Servicio**      | Comunicación síncrona de solicitud y respuesta, adecuada para comandos puntuales | Una llamada a una función         |
| **Acción**       | Tareas de larga duración (con retroalimentación y cancelación), adecuadas para navegación y otras aplicaciones | Una tarea asíncrona    |
| **Parámetro**    | Configuración de un nodo en tiempo de ejecución                                         | Argumentos de línea de comandos  |
| **DDS**          | El middleware subyacente, responsable del transporte de datos               | TCP/IP                  |

#### (2) Middleware DDS

ROS 2 utiliza DDS (servicio de distribución de datos) como middleware de comunicación subyacente de forma predeterminada. En la plataforma Jetson se utiliza CycloneDDS de forma predeterminada (ofrece un mejor rendimiento que FastDDS, la opción predeterminada).

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble/images/1.4.1_dds_architecture.png" alt="ROS 2 + DDS communication architecture diagram" /></div>

#### (3) Comparación de modelos de comunicación

| Característica              | Tema           | Servicio      | Acción                              |
| -------------------- | --------------- | ------------ | ----------------------------------- |
| Modo de comunicación   | Publicación/suscripción | Solicitud/respuesta | Objetivo/retroalimentación/resultado            |
| Sincronía        | Asíncrona    | Síncrona  | Asíncrona                        |
| Casos de uso            | Flujos de datos de sensores | Comandos puntuales | Tareas largas como navegación y agarre |
| Ejemplo              | `/camera/image` | `/set_speed` | `/navigate_to_pose`                 |

### 1.4.2 Instalación de ROS 2 Humble

ROS 2 Humble no viene preinstalado en el J501 y debe instalarse manualmente. Esta sección presenta dos métodos de instalación.

#### (1) Método 1: instalación con un clic de FishROS (recomendado)

FishROS (un instalador comunitario de ROS con un clic) es una herramienta de instalación con un clic mantenida por la comunidad de ROS en China. Configura automáticamente repositorios espejo nacionales y es adecuada para los entornos de red de China.

```bash
# [J501 local terminal] Install ROS 2 with one click using FishROS
wget http://fishros.com/install -O fishros && . fishros
```

Opciones interactivas clave durante la instalación:

1. Selecciona `1` (instalación de ROS/ROS2 con un clic)
2. Selecciona `2` (ROS 2 Humble)
3. Selecciona `1` (versión completa de escritorio, incluidas herramientas de visualización como rviz y rqt)
4. Espera a que finalice la instalación (entre 10 y 20 minutos aproximadamente, según la red)

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble/images/1.4.2_fishros_install_step1.png" alt="FishROS installation - Step 1" /></div>

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble/images/1.4.2_fishros_install_step2.png" alt="FishROS installation - Step 2" /></div>

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble/images/1.4.2_fishros_install_step3.png" alt="FishROS installation - Step 3" /></div>

```bash
# [J501 local terminal] Verify the installation
source /opt/ros/humble/setup.bash
ros2 --version 2>/dev/null || ros2 doctor --report | grep "distribution"
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble/images/1.4.2_fishros_install_done.png" alt="Installation complete and verified" /></div>

**Salida real:**

```
distribution: humble
```

#### (2) Método 2: instalación oficial mediante apt

Si falla la instalación de FishROS, puedes instalarlo manualmente desde los repositorios oficiales:

```bash
# [J501 local terminal] Add the official ROS 2 apt source
sudo apt update && sudo apt install -y software-properties-common
sudo add-apt-repository universe

# Add the ROS 2 GPG key
sudo apt update && sudo apt install -y curl gnupg lsb-release
sudo curl -sSL https://raw.githubusercontent.com/ros/rosdistro/master/ros.key \
    -o /usr/share/keyrings/ros-archive-keyring.gpg

# Add the ROS 2 source
echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/ros-archive-keyring.gpg] \
http://packages.ros.org/ros2/ubuntu $(. /etc/os-release && echo $UBUNTU_CODENAME) main" | \
    sudo tee /etc/apt/sources.list.d/ros2.list > /dev/null

# Install ROS 2 Humble desktop-full
sudo apt update
sudo apt install -y ros-humble-desktop ros-dev-tools
```

> **Nota**: El acceso a los repositorios oficiales es lento desde China, por lo que se recomienda el método de FishROS. `ros-dev-tools` incluye herramientas de desarrollo como `colcon` y `rosdep`.

#### (3) Configuración de las variables de entorno

> **Nota**: Si realizaste la instalación con FishROS (método 1), el script ya habrá añadido automáticamente `source /opt/ros/humble/setup.bash` a `~/.bashrc`. Puedes omitir el paso de añadirlo y verificarlo directamente.

Primero, comprueba si las variables de entorno ya están configuradas:

```bash
# [J501 local terminal] Check whether the ROS environment variables are already in bashrc
grep "setup.bash" ~/.bashrc
```

- Si la salida contiene `source /opt/ros/humble/setup.bash`, ya está configurado; omite el siguiente paso.
- Si no hay salida, ejecuta los siguientes comandos para añadirlo manualmente:

```bash
# [J501 local terminal] Add the ROS 2 environment variables to bashrc
echo 'source /opt/ros/humble/setup.bash' >> ~/.bashrc
source ~/.bashrc
```

```bash
# [J501 local terminal] Verify the environment variables
echo $ROS_DISTRO
echo $AMENT_PREFIX_PATH | tr ":" "\n" | head -3
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble/images/1.4.2_verify_env.png" alt="Verifying the ROS 2 environment variables" /></div>

**Salida real:**

```
humble
/opt/ros/humble
```

```bash
# [Host PC -> J501 SSH] Verify the environment variables (non-interactive SSH requires manual sourcing)
ssh J501 'source /opt/ros/humble/setup.bash && echo $ROS_DISTRO && echo "$AMENT_PREFIX_PATH" | tr ":" "\n" | head -3'
```

**Salida real:**

```
humble
/opt/ros/humble
```

#### (4) Instalación de ROS 2 en el PC anfitrión

La comunicación entre equipos también requiere ROS 2 Humble en el PC anfitrión. El método de instalación es el mismo que en el J501:

```bash
# [Host PC terminal] FishROS one-click installation
wget http://fishros.com/install -O fishros && . fishros
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble/images/1.4.2_hostpc_ros2_installed.png" alt="ROS 2 successfully installed on the Host PC" /></div>

```bash
# Configure the environment variables
echo 'source /opt/ros/humble/setup.bash' >> ~/.bashrc
source ~/.bashrc
```

```bash
# [Host PC terminal] Verify the installation
ros2 --version 2>/dev/null || echo $ROS_DISTRO
```

**Salida real:**

```
humble
```

### 1.4.3 El sistema de compilación colcon y la gestión de espacios de trabajo

`colcon` es el sistema de compilación oficial de ROS 2, utilizado para compilar varios paquetes en un espacio de trabajo.

#### (1) Creación de un espacio de trabajo

```bash
# [J501 local terminal] Create a ROS 2 workspace
mkdir -p ~/ros2_ws/src
cd ~/ros2_ws
colcon build --symlink-install
```

**Salida real:**

```
Summary: 0 packages finished
```

> **Nota**: El argumento `--symlink-install` permite que los cambios en los scripts de Python surtan efecto sin volver a compilar, y se recomienda durante el desarrollo. Es normal que se compilen 0 paquetes en la primera compilación, porque el directorio `src` todavía está vacío.

```bash
# [J501 local terminal] Source the workspace environment variables
echo 'source ~/ros2_ws/install/setup.bash' >> ~/.bashrc
source ~/.bashrc
```

#### (2) Comandos habituales de colcon

| Comando                                  | Descripción                                  |
| ---------------------------------------- | -------------------------------------------- |
| `colcon build`                           | Compila todos los paquetes del espacio de trabajo          |
| `colcon build --packages-select <pkg>`   | Compila solo el paquete especificado             |
| `colcon build --symlink-install`         | Instalación mediante enlaces simbólicos (modo de desarrollo)      |
| `colcon list`                            | Enumera todos los paquetes del espacio de trabajo           |
| `colcon graph`                           | Muestra el grafo de dependencias de los paquetes            |

### 1.4.4 Escritura de nodos publicadores y suscriptores

En esta sección se crea una **demostración de control de robot**: el J501 actúa como el robot y publica periódicamente el estado del sistema (temperatura de la CPU, memoria y disco), mientras recibe comandos de control del PC anfitrión (encender o apagar el LED de estado y enviar saludos). Esta demostración simula el patrón de comunicación bidireccional de «notificación de estado + envío de comandos» presente en robots reales.

#### (1) Creación de un paquete de Python

```bash
# [J501 local terminal] Create a ROS 2 Python package
cd ~/ros2_ws/src
ros2 pkg create --build-type ament_python j501_robot \
    --license MIT \
    --description "J501 robot status publisher and command console" \
    --dependencies rclpy std_msgs
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble/images/1.4.4_create_pkg.png" alt="Creating a ROS 2 Python package" /></div>

**Salida real:**

```
going to create a new package
package name: j501_robot
destination directory: /home/seeed/ros2_ws/src
package format: 3
version: 0.0.0
description: J501 robot status publisher and command console
maintainer: ['seeed <seeed@todo.todo>']
licenses: ['MIT']
build type: ament_python
dependencies: ['rclpy', 'std_msgs']
creating folder ./j501_robot
creating ./j501_robot/package.xml
creating source folder
creating folder ./j501_robot/j501_robot
creating ./j501_robot/setup.py
creating ./j501_robot/setup.cfg
creating folder ./j501_robot/resource
creating ./j501_robot/resource/j501_robot
creating ./j501_robot/j501_robot/__init__.py
creating folder ./j501_robot/test
creating ./j501_robot/test/test_copyright.py
creating ./j501_robot/test/test_flake8.py
creating ./j501_robot/test/test_pep257.py
```

> **Nota**: Con los argumentos `--license MIT` y `--description`, se evita la advertencia `WARNING: Unknown license`. Entre las licencias compatibles se encuentran `Apache-2.0`, `MIT`, `BSD-3-Clause`, `GPL-3.0-only`, entre otras.

#### (2) Publicador del estado del robot (se ejecuta en el J501)

Este nodo simula un robot que informa periódicamente de su propio estado: temperatura de la CPU, uso de memoria, uso de disco y un contador de «latidos». También escucha el tema de comandos de control, responde cuando recibe un saludo y simula el encendido o apagado del LED cuando recibe un comando para el LED.

```bash
# [J501 local terminal] Create the robot status publisher
cat > ~/ros2_ws/src/j501_robot/j501_robot/robot_status.py << 'PYEOF'
"""
J501 robot status publisher (runs on the J501)

Features:
  1. Periodically (every 2 seconds) publishes system status to the /robot/status topic
     - CPU temperature (read from thermal_zone0)
     - Memory usage (read from /proc/meminfo)
     - Disk usage (via df -h /)
     - Heartbeat counter (used to detect whether the node is alive)
  2. Listens on the /robot/cmd topic to receive control commands
     - LED:ON / LED:OFF  -> Simulates turning the LED on/off
     - SAY:<text>        -> Receives a greeting and replies
     - STATUS            -> Triggers an immediate status report

Communication model:
  /robot/status  <- publishes (String)  -> subscribed by the Host PC
  /robot/cmd     <- subscribes (String) <- published by the Host PC
"""

import os
import subprocess
import rclpy
from rclpy.node import Node
from std_msgs.msg import String


class RobotStatusNode(Node):
    """J501 robot status node - the robot side of the bidirectional communication"""

    def __init__(self):
        # Call the parent class constructor and set the node name to 'robot_status'
        super().__init__('robot_status')

        # Create a publisher: publishes String messages on the /robot/status topic
        # The argument 10 is the QoS (Quality of Service) depth, i.e. the buffer queue length
        self.status_pub = self.create_publisher(String, '/robot/status', 10)

        # Create a subscriber: listens for String messages on the /robot/cmd topic
        # The self.cmd_callback callback is invoked automatically when a message arrives
        self.cmd_sub = self.create_subscription(
            String, '/robot/cmd', self.cmd_callback, 10
        )

        # Heartbeat counter: incremented by 1 on every status publication,
        # used to detect whether the node is alive
        self.heartbeat = 0

        # Create a timer: calls self.publish_status every 2.0 seconds
        # This is the standard way to implement periodic tasks in ROS 2
        self.timer = self.create_timer(2.0, self.publish_status)

        # Print startup information so it is easy to confirm the node is running properly
        self.get_logger().info('🤖 J501 机器人状态节点已启动')
        self.get_logger().info('   发布话题: /robot/status')
        self.get_logger().info('   订阅话题: /robot/cmd')

    def publish_status(self):
        """Timer callback: collects system status and publishes it to /robot/status"""
        self.heartbeat += 1

        # Collect the three system metrics
        cpu_temp = self._get_cpu_temp()      # CPU temperature
        mem_usage = self._get_mem_usage()    # memory usage
        disk_usage = self._get_disk_usage()  # disk usage

        # Assemble the status string, example format: [#1] CPU=42.0°C | MEM=7898/32676MB(24%) | DISK=45G/116G(41%)
        msg = String()
        msg.data = (
            f'[#{self.heartbeat}] '
            f'CPU={cpu_temp}°C | '
            f'MEM={mem_usage} | '
            f'DISK={disk_usage}'
        )

        # Publish the message to the topic
        self.status_pub.publish(msg)
        self.get_logger().info(f'📤 上报: {msg.data}')

    def cmd_callback(self, msg):
        """
        Command callback: called when a /robot/cmd message is received

        Supported command formats:
          LED:ON     -> turn the LED on (simulated)
          LED:OFF    -> turn the LED off (simulated)
          SAY:<text> -> receive a greeting and reply
          STATUS     -> report the status immediately
        """
        cmd = msg.data.strip()  # strip leading/trailing whitespace

        # Command parsing: dispatch to different handling logic based on the prefix
        if cmd.startswith('LED:'):
            # LED command: format is LED:ON or LED:OFF
            led_state = cmd.split(':')[1]
            if led_state.upper() == 'ON':
                self.get_logger().info('💡 收到指令: 点亮 LED（模拟）')
                # In a real project you could call GPIO pin control functions here
            elif led_state.upper() == 'OFF':
                self.get_logger().info('💡 收到指令: 熄灭 LED（模拟）')
            else:
                self.get_logger().warn(f'⚠️ 未知 LED 指令: {led_state}')

        elif cmd.startswith('SAY:'):
            # Greeting command: format is SAY:<any text>
            # split(':', 1) splits only on the first colon,
            # avoiding issues when the text itself contains colons
            text = cmd.split(':', 1)[1]
            self.get_logger().info(f'💬 收到问候: "{text}" -> 回复: 你好！我是 J501 机器人')

        elif cmd == 'STATUS':
            # Query command: trigger an immediate status report (without waiting for the timer)
            self.get_logger().info('📋 收到查询指令，立即上报状态')
            self.publish_status()

        else:
            # Unknown command: print a warning for easier debugging
            self.get_logger().warn(f'⚠️ 未知指令: "{cmd}"')

    def _get_cpu_temp(self):
        """Read the CPU temperature (°C) via the sysfs thermal_zone0 interface"""
        try:
            # On Jetson, the CPU temperature is exposed at /sys/class/thermal/thermal_zone0/temp
            # The value is in milli-degrees Celsius; divide by 1000 to convert to °C
            with open('/sys/class/thermal/thermal_zone0/temp', 'r') as f:
                return f'{int(f.read().strip()) / 1000:.1f}'
        except Exception:
            return 'N/A'

    def _get_mem_usage(self):
        """Read memory usage via the /proc/meminfo interface"""
        try:
            with open('/proc/meminfo', 'r') as f:
                lines = f.readlines()
            # /proc/meminfo format:
            #   line 0: MemTotal:  33489000 kB
            #   line 2: MemAvailable: 25400000 kB
            total = int(lines[0].split()[1])       # total memory (kB)
            avail = int(lines[2].split()[1])        # available memory (kB)
            used = (total - avail) / 1024           # used (MB)
            total_mb = total / 1024                 # total (MB)
            pct = (total - avail) / total * 100     # usage (%)
            return f'{used:.0f}/{total_mb:.0f}MB({pct:.0f}%)'
        except Exception:
            return 'N/A'

    def _get_disk_usage(self):
        """Read the disk usage of the root partition via the df command"""
        try:
            # Run df -h / to get the root partition usage
            result = subprocess.run(
                ['df', '-h', '/'],
                capture_output=True, text=True, timeout=2
            )
            # Output format:
            #   Filesystem      Size  Used Avail Use% Mounted on
            #   /dev/nvme0n1p1  116G   45G   65G  41% /
            # parts[2]=used, parts[1]=total, parts[4]=usage
            parts = result.stdout.strip().split('\n')[1].split()
            return f'{parts[2]}/{parts[1]}({parts[4]})'
        except Exception:
            return 'N/A'


def main(args=None):
    """Node entry function"""
    # Initialize the ROS 2 Python client library
    rclpy.init(args=args)

    # Create the node instance
    node = RobotStatusNode()

    try:
        # spin() blocks the current thread and keeps processing callbacks
        # (timers, subscribers, etc.) until Ctrl+C is received or the node is shut down
        rclpy.spin(node)
    except KeyboardInterrupt:
        node.get_logger().info('🤖 机器人状态节点已停止')

    # Clean up resources: destroy the node and shut down rclpy
    node.destroy_node()
    rclpy.shutdown()


if __name__ == '__main__':
    main()
PYEOF
```

#### (3) Consola de comandos (se ejecuta en el PC anfitrión)

Este nodo se ejecuta en el PC anfitrión. Se suscribe al estado del J501 y permite al usuario enviar comandos de control desde la línea de comandos. El código también se crea en el J501 y posteriormente se sincroniza con el PC anfitrión mediante `scp`.

```bash
# [J501 local terminal] Create the command console node (to be synced to the Host PC later)
cat > ~/ros2_ws/src/j501_robot/j501_robot/command_console.py << 'PYEOF'
"""
Host PC command console (runs on the Host PC)

Features:
  1. Subscribes to the /robot/status topic and displays the system status reported by the J501 in real time
  2. Provides an interactive command line; the user can send control commands to the J501 by entering a number
  3. Uses a multi-threaded executor to handle subscription callbacks and user input simultaneously

Numeric command mapping:
  1 -> LED:ON      turn the robot LED on
  2 -> LED:OFF     turn the robot LED off
  3 -> SAY:你好     send a greeting
  4 -> STATUS      request an immediate status report
  0 -> quit        exit the console

Communication model:
  /robot/status  <- subscribes (String) <- published by the J501
  /robot/cmd     <- publishes (String)  -> subscribed by the J501
"""

import sys
import threading
import rclpy
from rclpy.node import Node
from rclpy.executors import MultiThreadedExecutor
from std_msgs.msg import String

# Numeric command mapping: user enters a number -> the corresponding command string
# This way the user only needs to enter a number instead of memorizing the full command format
CMD_MAP = {
    '1': 'LED:ON',       # turn the LED on
    '2': 'LED:OFF',      # turn the LED off
    '3': 'SAY:你好J501，我是Host PC',  # send a greeting
    '4': 'STATUS',       # request an immediate status report
    '0': 'quit',         # exit the console
}


class CommandConsoleNode(Node):
    """Host PC command console node - the Host PC side of the bidirectional communication"""

    def __init__(self):
        # Call the parent class constructor and set the node name to 'command_console'
        super().__init__('command_console')

        # Create a subscriber: listens to the /robot/status topic published by the J501
        # The self.status_callback callback is invoked automatically when a message arrives
        self.status_sub = self.create_subscription(
            String, '/robot/status', self.status_callback, 10
        )

        # Create a publisher: sends control commands to the J501 on the /robot/cmd topic
        self.cmd_pub = self.create_publisher(String, '/robot/cmd', 10)

        # Print startup information and the command menu
        self.get_logger().info('🖥️  Host PC 指令控制台已启动')
        self.get_logger().info('   订阅话题: /robot/status')
        self.get_logger().info('   发布话题: /robot/cmd')
        self.get_logger().info('')
        self.get_logger().info('可用指令（输入数字即可）:')
        self.get_logger().info('  1 - 点亮机器人 LED')
        self.get_logger().info('  2 - 熄灭机器人 LED')
        self.get_logger().info('  3 - 发送问候语')
        self.get_logger().info('  4 - 请求立即上报状态')
        self.get_logger().info('  0 - 退出控制台')
        self.get_logger().info('')

    def status_callback(self, msg):
        """Status callback: called when a J501 status message is received"""
        self.get_logger().info(f'📥 收到机器人状态: {msg.data}')

    def send_cmd(self, cmd_text):
        """Send a control command to the /robot/cmd topic"""
        msg = String()
        msg.data = cmd_text
        self.cmd_pub.publish(msg)
        self.get_logger().info(f'📤 发送指令: {cmd_text}')


def main(args=None):
    """Node entry function"""
    # Initialize the ROS 2 Python client library
    rclpy.init(args=args)
    node = CommandConsoleNode()

    # Use a multi-threaded executor (MultiThreadedExecutor)
    # Reason: the default single-threaded executor cannot process subscription callbacks
    # while input() is blocking. The multi-threaded executor can process callbacks in one
    # thread and handle user input in another thread
    executor = MultiThreadedExecutor()
    executor.add_node(node)

    def input_loop():
        """
        User input loop (runs in a separate thread)

        Reads the number entered by the user, maps it to the full command via CMD_MAP,
        and sends it. Enter 0 or press Ctrl+C to exit
        """
        while rclpy.ok():
            try:
                # input() blocks the current thread waiting for user input
                user_input = input().strip()

                # Look up the command corresponding to the number
                cmd = CMD_MAP.get(user_input)
                if cmd is None:
                    # The user entered something not in the mapping table;
                    # send it as a raw command directly
                    cmd = user_input

                if cmd.lower() == 'quit':
                    break

                # Send the command to the J501
                node.send_cmd(cmd)

            except EOFError:
                # Non-interactive environments (e.g. piped input) trigger EOFError
                break

    # Start the input thread (daemon=True means it terminates automatically
    # when the main program exits)
    thread = threading.Thread(target=input_loop, daemon=True)
    thread.start()

    try:
        # spin() blocks the main thread and keeps processing subscription callbacks
        executor.spin()
    except KeyboardInterrupt:
        pass

    node.get_logger().info('🖥️  控制台已退出')
    node.destroy_node()
    rclpy.shutdown()


if __name__ == '__main__':
    main()
PYEOF
```

#### (4) Configuración de puntos de entrada

```bash
# [J501 local terminal] Edit setup.py
cat > ~/ros2_ws/src/j501_robot/setup.py << 'EOF'
from setuptools import setup

package_name = 'j501_robot'

setup(
    name=package_name,
    version='0.1.0',
    packages=[package_name],
    data_files=[
        ('share/ament_index/resource_index/packages',
            ['resource/' + package_name]),
        ('share/' + package_name, ['package.xml']),
    ],
    install_requires=['setuptools'],
    zip_safe=True,
    maintainer='seeed',
    maintainer_email='seeed@todo.todo',
    description='J501 robot status publisher and command console',
    license='MIT',
    tests_require=['pytest'],
    entry_points={
        'console_scripts': [
            'robot_status = j501_robot.robot_status:main',
            'console = j501_robot.command_console:main',
        ],
    },
)
EOF
```

#### (5) Compilación

```bash
# [J501 local terminal] Build the package
cd ~/ros2_ws
colcon build --packages-select j501_robot --symlink-install
```

**Salida real:**

```
--- stderr: j501_robot
---
Finished <<< j501_robot [2.45s]

Summary: 1 package finished [2.45s]
```

```bash
# [J501 local terminal - terminal 1] Run the robot status node
source ~/ros2_ws/install/setup.bash
ros2 run j501_robot robot_status
```

**Salida real (estado del robot):**

```
[INFO] [robot_status]: 🤖 J501 机器人状态节点已启动
[INFO] [robot_status]:    发布话题: /robot/status
[INFO] [robot_status]:    订阅话题: /robot/cmd
[INFO] [robot_status]: 📤 上报: [#1] CPU=42.0°C | MEM=7898/32676MB(24%) | DISK=45G/116G(41%)
[INFO] [robot_status]: 📤 上报: [#2] CPU=42.1°C | MEM=7900/32676MB(24%) | DISK=45G/116G(41%)
```

```bash
# [J501 local terminal - terminal 2] Send a command for testing
source /opt/ros/humble/setup.bash
ros2 topic pub --once /robot/cmd std_msgs/String "data: 'LED:ON'"
```

**Salida real (el terminal 1 recibe el comando):**

```
[INFO] [robot_status]: 💡 收到指令: 点亮 LED（模拟）
```

```bash
# [J501 local terminal - terminal 2] Send a greeting (same as command 3 in the console's CMD_MAP)
ros2 topic pub --once /robot/cmd std_msgs/String "data: 'SAY:你好J501，我是Host PC'"
```

**Salida real (el terminal 1 recibe el comando):**

```
[INFO] [robot_status]: 💡 收到问候: "你好J501，我是Host PC" -> 回复: 你好！我是 J501 机器人
```

> **Confirmación**: La comunicación bidireccional en una sola máquina funciona con normalidad; tanto la publicación del estado como las respuestas a los comandos funcionan.

### 1.4.5 Demostración de comunicación entre máquinas: control remoto del robot J501

La comunicación distribuida de ROS 2 se basa en DDS. Los nodos de distintos equipos se descubren automáticamente mediante multidifusión y establecen una comunicación punto a punto (si no hay un router entre las dos máquinas, se puede configurar `ROS_DOMAIN_ID` manualmente).

#### (1) Topología de red

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble/images/1.4.5_network_topology.png" alt="ROS 2 cross-machine communication topology diagram" /></div>

#### (2) Sincronización del código con el PC anfitrión

La ejecución entre máquinas requiere que el mismo paquete esté también en el PC anfitrión. Sincronízalo desde el J501 mediante `scp`:

```bash
# [Host PC terminal] Sync the j501_robot package from the J501
mkdir -p ~/ros2_ws/src
scp -r J501:~/ros2_ws/src/j501_robot ~/ros2_ws/src/

# Build on the Host PC
cd ~/ros2_ws
colcon build --packages-select j501_robot --symlink-install
```

#### (3) Inicio de la demostración entre máquinas

**Paso 1: Ejecuta el nodo de estado del robot en el J501**

```bash
# [J501 local terminal] Start the robot status publisher
source ~/ros2_ws/install/setup.bash
ros2 run j501_robot robot_status
```

**Salida real (J501):**

```
[INFO] [robot_status]: 🤖 J501 机器人状态节点已启动
[INFO] [robot_status]:    发布话题: /robot/status
[INFO] [robot_status]:    订阅话题: /robot/cmd
[INFO] [robot_status]: 📤 上报: [#1] CPU=42.0°C | MEM=7898/32676MB(24%) | DISK=45G/116G(41%)
[INFO] [robot_status]: 📤 上报: [#2] CPU=42.1°C | MEM=7900/32676MB(24%) | DISK=45G/116G(41%)
```

**Paso 2: Ejecutar la consola de comandos en el PC anfitrión**

```bash
# [Host PC terminal] Start the command console
source ~/ros2_ws/install/setup.bash
ros2 run j501_robot console
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble/images/1.4.5_hostpc_console.png" alt="Host PC command console started" /></div>

**Salida real (el PC anfitrión recibe automáticamente el estado del J501):**

```
[INFO] [command_console]: 🖥️  Host PC 指令控制台已启动
[INFO] [command_console]:    订阅话题: /robot/status
[INFO] [command_console]:    发布话题: /robot/cmd
[INFO] [command_console]:
[INFO] [command_console]: 可用指令（输入数字即可）:
[INFO] [command_console]:   1 - 点亮机器人 LED
[INFO] [command_console]:   2 - 熄灭机器人 LED
[INFO] [command_console]:   3 - 发送问候语
[INFO] [command_console]:   4 - 请求立即上报状态
[INFO] [command_console]:   0 - 退出控制台
[INFO] [command_console]:
[INFO] [command_console]: 📥 收到机器人状态: [#1] CPU=42.0°C | MEM=7898/32676MB(24%) | DISK=45G/116G(41%)
[INFO] [command_console]: 📥 收到机器人状态: [#2] CPU=42.1°C | MEM=7900/32676MB(24%) | DISK=45G/116G(41%)
```

**Paso 3: Enviar comandos de control desde el PC anfitrión**

Introduce un número en la consola para enviar el comando correspondiente:

[🎬 Vídeo de demostración de la comunicación entre equipos (haz clic para reproducir)](https://files.seeedstudio.com/1.4.5.3_cross_machine_demo.mp4)

Introduce `1` (encender el LED):

```
1
```

**Salida real (PC anfitrión):**

```
[INFO] [command_console]: 📤 发送指令: LED:ON
```

**Salida real (recibida por el J501 al mismo tiempo):**

```
[INFO] [robot_status]: 💡 收到指令: 点亮 LED（模拟）
```

Introduce `3` (enviar un saludo):

```
3
```

**Salida real (J501):**

```
[INFO] [robot_status]: 💡 收到问候: "你好J501，我是Host PC" -> 回复: 你好！我是 J501 机器人
```

Introduce `4` (solicitar un informe de estado inmediato):

```
4
```

**Salida real (informe inmediato del J501):**

```
[INFO] [robot_status]: 📋 收到查询指令，立即上报状态
[INFO] [robot_status]: 📤 上报: [#15] CPU=42.3°C | MEM=7905/32676MB(24%) | DISK=45G/116G(41%)
```

**Salida real (recibida por el PC anfitrión):**

```
[INFO] [command_console]: 📥 收到机器人状态: [#15] CPU=42.3°C | MEM=7905/32676MB(24%) | DISK=45G/116G(41%)
```

Introduce `0` para salir de la consola:

```
0
```

> **Confirmación**: El PC anfitrión se suscribe correctamente a los informes de estado del J501, y el J501 recibe correctamente los comandos de control del PC anfitrión. ¡La comunicación bidireccional entre equipos funciona perfectamente!

#### (4) Inspección de temas remotos

```bash
# [Host PC terminal] List the topics published on the J501
ros2 topic list
```

**Salida real:**

```
/parameter_events
/robot/cmd
/robot/status
/rosout
```

```bash
# [Host PC terminal] Inspect the /robot/status topic
ros2 topic info /robot/status
ros2 topic hz /robot/status
ros2 topic echo /robot/status --once
```

**Salida real:**

```
Type: std_msgs/msg/String
Publisher count: 1
Subscriber count: 1
---
average rate: 0.5 Hz
---
data: '[#3] CPU=42.1°C | MEM=7900/32676MB(24%) | DISK=45G/116G(41%)'
---
```

```bash
# [Host PC terminal] List the remote nodes
ros2 node list
```

**Salida real:**

```
/command_console
/robot_status
```

> **Confirmación**: El nodo `/robot_status` se ejecuta en el J501 y el nodo `/command_console` se ejecuta en el PC anfitrión; DDS descubrió automáticamente los nodos entre los equipos.

#### (5) Configuración de CycloneDDS (optimización opcional)

Si el descubrimiento predeterminado de DDS es inestable, puedes cambiar a CycloneDDS:

```bash
# [J501 local terminal] Install CycloneDDS
sudo apt install -y ros-humble-rmw-cyclonedds-cpp

# Configure the default DDS implementation
echo 'export RMW_IMPLEMENTATION=rmw_cyclonedds_cpp' >> ~/.bashrc
source ~/.bashrc
```

```bash
# [Host PC terminal] Configure CycloneDDS the same way
sudo apt install -y ros-humble-rmw-cyclonedds-cpp
echo 'export RMW_IMPLEMENTATION=rmw_cyclonedds_cpp' >> ~/.bashrc
source ~/.bashrc
```

```bash
# [Host PC -> J501 SSH] Verify the DDS implementation
ssh J501 'echo $RMW_IMPLEMENTATION'
```

**Salida real:**

```
rmw_cyclonedds_cpp
```

#### (6) Aislamiento mediante ROS\_DOMAIN\_ID (opcional)

Si hay varios grupos de dispositivos ROS 2 en la red, puedes aislar los dominios de comunicación con `ROS_DOMAIN_ID`:

```bash
# [J501 local terminal] Set DOMAIN_ID to 42
echo 'export ROS_DOMAIN_ID=42' >> ~/.bashrc
source ~/.bashrc
```

```bash
# [Host PC terminal] Set the same DOMAIN_ID
echo 'export ROS_DOMAIN_ID=42' >> ~/.bashrc
source ~/.bashrc
```

> **Nota**: Solo los nodos con el mismo `ROS_DOMAIN_ID` pueden descubrirse entre sí. Los valores válidos son 0-101 (se recomienda evitar 0 y 1 para prevenir conflictos con el grupo predeterminado).

### 1.4.6 Introducción a Isaac ROS y verificación de image\_pipeline

Isaac ROS es una colección de paquetes ROS 2 con aceleración por hardware proporcionada por NVIDIA. Aprovecha la GPU, DLA, PVA y otros aceleradores de Jetson para lograr una percepción de alto rendimiento. Esta sección presenta primero el ecosistema de Isaac ROS y después ejecuta el ejemplo `isaac_ros_image_pipeline` para verificar el procesamiento de imágenes acelerado por GPU.

> **Referencias**:
>
> - Documentación oficial de Isaac ROS: [NVIDIA Isaac ROS 3.2](https://nvidia-isaac-ros.github.io/v/release-3.2/)
> - Repositorio de procesamiento de imágenes: [isaac_ros_image_pipeline](https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_image_pipeline)

#### (1) Paquetes principales de Isaac ROS

| Paquete                       | Función                                                         | Acelerador  |
| ----------------------------- | --------------------------------------------------------------- | ----------- |
| `isaac_ros_image_pipeline`    | Conversión de formato, corrección de distorsión, recorte y escalado de imágenes | GPU + PVA   |
| `isaac_ros_apriltag`          | Detección de etiquetas visuales AprilTag                        | GPU + DLA   |
| `isaac_ros_stereo_image_proc` | Estimación de profundidad mediante visión estéreo                | GPU         |
| `isaac_ros_nitros`            | Canalización de inferencia acelerada NITROS                      | GPU + DLA   |
| `isaac_ros_dnn_inference`     | Inferencia de aprendizaje profundo (TensorRT)                    | GPU + DLA   |

> **Isaac ROS frente al image\_pipeline tradicional**: El `image_pipeline` tradicional procesa cada píxel unas 3 veces en la CPU (corrección de distorsión, escalado y conversión de color), mientras que `isaac_ros_image_pipeline` realiza las mismas operaciones mediante la GPU y motores de hardware dedicados, con un uso de CPU cercano a cero.

#### (2) Requisitos del sistema y requisitos previos

| Elemento                 | Requisito                                        | Estado en el J501    |
| ------------------------ | ------------------------------------------------ | -------------------- |
| Hardware                 | Jetson Orin (Nano 4GB no recomendado)            | AGX Orin 32GB        |
| JetPack                  | 6.1 o 6.2                                        | 6.2.1 (L4T 36.4.4)   |
| ROS 2                    | Humble                                           | Instalado            |
| Docker                   | 27.2.0+ (requerido por Isaac ROS 3.2)            | 29.6.2               |
| NVIDIA Container Toolkit | Acceso directo a la GPU configurado              | Configurado          |
| VPI                      | 3.x (requerido para la aceleración PVA)          | 3.2.4                |
| Espacio en disco         | ≥30GB (imágenes de contenedor + datos)           | 65GB disponibles     |

```bash
# [Host PC -> J501 SSH] Verify the Isaac ROS prerequisites
ssh J501 'echo "=== JetPack ==="; cat /etc/nv_tegra_release 2>/dev/null | head -1; echo "=== Docker ==="; docker --version; echo "=== ROS2 ==="; source /opt/ros/humble/setup.bash && echo "ROS_DISTRO=$ROS_DISTRO"; echo "=== VPI ==="; dpkg -l | grep -i "nvidia-vpi " | awk "{print \$2, \$3}"; echo "=== 磁盘 ==="; df -h / | tail -1'
```

**Salida real:**

```
=== JetPack ===
# R36 (release), REVISION: 4.4, GCID: 34842085, BOARD: t186ref, EABI: aarch64
=== Docker ===
Docker version 29.6.2, build dfc4efb
=== ROS2 ===
ROS_DISTRO=humble
=== VPI ===
nvidia-vpi 6.2.1+b38
=== 磁盘 ===
/dev/nvme0n1p1  116G   46G   65G  42% /
```

> **Confirmación clave**: JetPack R36.4.4 corresponde a Isaac ROS 3.2, Docker 29.6.2 cumple el requisito de ≥27.2.0, VPI 3.2.4 admite la aceleración PVA y hay 65GB de espacio en disco disponibles.

#### (3) Configuración del entorno de desarrollo de Isaac ROS (método con Docker)

NVIDIA recomienda encarecidamente utilizar la imagen Docker de Isaac ROS Dev para el desarrollo; esta imagen configura automáticamente las versiones correctas de las dependencias y el repositorio Apt de Isaac.

**Paso 1: Clonar el repositorio isaac\_ros\_common**

```bash
# [J501 local terminal] Clone the Isaac ROS common utilities repository
mkdir -p ~/isaac_ros_ws/src
cd ~/isaac_ros_ws
git clone https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_common.git ~/isaac_ros_ws/src/isaac_ros_common
```

**Paso 2: Iniciar el contenedor Isaac ROS Dev**

```bash
# [J501 local terminal] Start the development container (the image is pulled automatically on first run, about 15-20 minutes)
cd ~/isaac_ros_ws/src/isaac_ros_common/scripts
./run_dev.sh
```

> **Nota**: `run_dev.sh` descarga automáticamente la imagen de Isaac ROS Dev correspondiente a la versión de JetPack, monta el espacio de trabajo y los dispositivos GPU y, a continuación, abre una terminal interactiva dentro del contenedor. La primera descarga de la imagen ocupa unos 5-8GB, así que asegúrate de tener una buena conexión de red.

**Paso 3: Verificar el entorno dentro del contenedor**

```bash
# [Inside the Isaac ROS Dev container] Verify the environment inside the container
ros2 topic list
echo "ROS_DISTRO=$ROS_DISTRO"
nvidia-smi
```

> **Resultado esperado**: Dentro del contenedor, `ROS_DISTRO=humble` y `nvidia-smi` muestra la GPU de Orin, lo que indica que el acceso directo a la GPU funciona.

#### (4) Ejecución del ejemplo isaac\_ros\_image\_pipeline

**Paso 1: Clonar el repositorio image\_pipeline**

```bash
# [Inside the Isaac ROS Dev container] Clone the image_pipeline repository
cd /workspaces/isaac_ros_ws/src
git clone https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_image_pipeline.git
```

**Paso 2: Instalar las dependencias y compilar**

```bash
# [Inside the Isaac ROS Dev container] Install ROS 2 dependencies
cd /workspaces/isaac_ros_ws
sudo apt-get update
rosdep install --from-paths src --ignore-src -y --rosdistro humble

# Build the image_pipeline packages
colcon build --packages-select isaac_ros_image_proc isaac_ros_image_pipeline
```

**Paso 3: Ejecutar el ejemplo de procesamiento de imágenes**

```bash
# [Inside the Isaac ROS Dev container - terminal 1] Start the isaac_ros_image_proc undistortion node
source /workspaces/isaac_ros_ws/install/setup.bash
ros2 launch isaac_ros_image_proc isaac_ros_image_proc.launch.py
```

```bash
# [Inside the Isaac ROS Dev container - terminal 2] List the topics
source /workspaces/isaac_ros_ws/install/setup.bash
ros2 topic list
ros2 topic info /image_rect_color
```

> **Resultado esperado**:
>
> ```
> /image_rect_color
> /image_raw
> /parameter_events
> /rosout
> ```
>
> `/image_raw` es la imagen de entrada y `/image_rect_color` es la imagen de salida después de corregir la distorsión mediante la GPU.

**Paso 4: Comparar el rendimiento de la CPU y la GPU (opcional)**

```bash
# [Inside the Isaac ROS Dev container] Watch GPU utilization
watch -n 1 nvidia-smi
```

> **Puntos de verificación**: Al ejecutar `isaac_ros_image_proc`, la utilización de la GPU debería aumentar notablemente mientras que la de la CPU se mantiene baja. En comparación con el `image_proc` tradicional (la versión para CPU), el uso de la CPU disminuye considerablemente.

#### (5) Interfaces reservadas

> **Conexiones con cursos posteriores**:
>
> - **M2.2** utilizará `isaac_ros_image_pipeline` para implementar la corrección de distorsión y la conversión de formato de imágenes de cámara aceleradas por GPU
> - **M2.4** utilizará `isaac_ros_apriltag` para implementar la localización mediante etiquetas visuales
> - **M4.2** utilizará `isaac_ros_dnn_inference` para implementar la inferencia de detección de objetos

> **Nota**: La instalación completa y la práctica en profundidad de Isaac ROS se tratarán en el curso de la capa de percepción M2. Esta sección solo verifica la disponibilidad del entorno base y garantiza que Docker, el acceso directo a la GPU y ROS 2 Humble funcionen conjuntamente.

### 1.4.7 Preguntas frecuentes

| Problema                          | Causa                                  | Solución                                                  |
| -------------------------------- | -------------------------------------- | --------------------------------------------------------- |
| `ros2: command not found`        | No se han cargado las variables de entorno      | `source /opt/ros/humble/setup.bash`                       |
| `colcon: command not found`      | colcon no está instalado                   | `sudo apt install python3-colcon-common-extensions`       |
| No se pueden ver los temas de la otra máquina | No está en la misma subred o un cortafuegos los bloquea | Comprueba la conectividad con `ping`; abre los puertos con `sudo ufw allow` |
| `RMW_IMPLEMENTATION` no está definido     | Se utiliza FastDDS de forma predeterminada             | `export RMW_IMPLEMENTATION=rmw_cyclonedds_cpp`            |
| No se encuentra el comando `rosdep`       | rosdep no está instalado                   | `sudo apt install python3-rosdep`                         |
| Los cambios en un nodo de Python no surten efecto | No se utilizó `--symlink-install` | `colcon build --symlink-install --packages-select <pkg>`  |
| Error de `entry_points`             | console\_scripts no está configurado en setup.py | Comprueba los nombres de los nodos en `entry_points`               |
| El emisor se ejecuta, pero el receptor no recibe nada | Falló el descubrimiento de DDS       | Prueba a cambiar a CycloneDDS o a configurar `ROS_DOMAIN_ID` |
| `Could not find package`         | Las fuentes de apt no están actualizadas                | `sudo apt update && sudo apt install ros-humble-<pkg>`    |
| Los nombres de temas en chino aparecen ilegibles  | La configuración regional no está establecida en UTF-8                | `sudo locale-gen en_US en_US.UTF-8 && sudo update-locale` |

<br />

***

> **Resumen del módulo M1**
>
> A lo largo de las cuatro secciones 1.1-1.4, has completado:
>
> - **1.1** Análisis de la plataforma de hardware: aprendizaje de las interfaces, especificaciones y métodos de verificación del hardware de J501
> - **1.2** Flasheo y configuración del sistema: flasheo de JetPack 6.2, cambio del modo de alimentación e instalación del software faltante
> - **1.3** Entorno de desarrollo en contenedores: Docker + NVIDIA Runtime + VS Code Remote + Jupyter Lab
> - **1.4** ROS 2 Humble: instalación, espacio de trabajo de colcon, escritura de nodos y comunicación entre máquinas
>
> **Siguiente paso**: Capa de percepción M2: comenzar por «ver», conectar varias cámaras GMSL2 y cámaras de profundidad, y aprovechar la GPU para acelerar el procesamiento de imágenes.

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
