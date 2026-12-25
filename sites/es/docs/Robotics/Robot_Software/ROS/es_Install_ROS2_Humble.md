---
description: 'Guía paso a paso para instalar ROS 2 Humble en Ubuntu y Jetson: configuración de repositorios, instalación, creación de espacios de trabajo y primeros nodos.'
title: Instalar ROS2 Humble
keywords:
  - NVIDIA
  - Isaac ROS
  - ROS
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /install_ros2_humble
last_update:
  date: 5/28/2025
  author: ZhuYaoHui
createdAt: '2025-05-28'
updatedAt: '2026-10-29'
url: https://wiki.seeedstudio.com/es/install_ros2_humble/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Instalación de ROS2 Humble

ROS 2 es un middleware de robótica de código abierto de nueva generación, diseñado para crear sistemas robóticos fiables y escalables que funcionan en tiempo real. Esta wiki muestra el proceso detallado de instalación de ROS 2 utilizando Jetson como ejemplo.


<Tabs>

<TabItem value="JP5.1.2" label="JP5.1.2">

## Configurar la configuración regional
```bash
locale  # check for UTF-8
sudo apt update && sudo apt install locales
sudo locale-gen en_US en_US.UTF-8
sudo update-locale LC_ALL=en_US.UTF-8 LANG=en_US.UTF-8
export LANG=en_US.UTF-8
locale  # verify settings
```

## Instalar dependencias
```bash
sudo apt update && sudo apt install gnupg wget
sudo apt install software-properties-common
sudo add-apt-repository universe
```

## Inicializar las fuentes (elige una región)
```bash
# US Region
echo 'deb https://isaac.download.nvidia.com/isaac-ros/ubuntu/main focal main' | sudo tee -a /etc/apt/sources.list

# China Region
echo 'deb https://isaac.download.nvidia.cn/isaac-ros/ubuntu/main focal main' | sudo tee -a /etc/apt/sources.list
```

## Añadir el repositorio APT de ROS 2
```bash
sudo apt update && sudo apt install curl -y \
&& sudo curl -sSL https://raw.githubusercontent.com/ros/rosdistro/master/ros.key -o /usr/share/keyrings/ros-archive-keyring.gpg

echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/ros-archive-keyring.gpg] http://packages.ros.org/ros2/ubuntu focal main" | sudo tee /etc/apt/sources.list.d/ros2.list > /dev/null
```

## Instalar ROS2
```bash
sudo apt update
sudo apt install ros-humble-desktop-full  # Options: ros-humble-desktop-full, ros-humble-desktop, or ros-humble-ros-base
```

## Instalar herramientas de compilación adicionales
```bash
sudo apt install ros-dev-tools
```

## Inicializar el entorno de ROS
```bash
sudo rosdep init
rosdep update
```

## Configurar las variables de entorno de ROS
```bash
echo "source /opt/ros/humble/setup.bash" >> ~/.bashrc
source ~/.bashrc
```

</TabItem>

<TabItem value="JP6.2" label="JP6.2">

En el dispositivo Jetson, abre una terminal e introduce el siguiente comando:

```bash
sudo apt install software-properties-common -y
sudo add-apt-repository universe
sudo apt update
sudo apt install curl -y
sudo curl -sSL https://raw.githubusercontent.com/ros/rosdistro/master/ros.key -o /usr/share/keyrings/ros-archive-keyring.gpg
echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/ros-archive-keyring.gpg] http://packages.ros.org/ros2/ubuntu $(. /etc/os-release && echo $UBUNTU_CODENAME) main" | sudo tee /etc/apt/sources.list.d/ros2.list > /dev/null
sudo apt update
sudo apt install ros-humble-desktop -y
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/ros/ros_install.png"/>
</div>

</TabItem>

</Tabs>

Para verificar si ROS2 se ha instalado correctamente, podemos abrir dos terminales nuevas en el dispositivo y ejecutar los siguientes comandos, uno en cada terminal.

Si tu intérprete de comandos no carga ROS 2 Humble automáticamente, ejecuta `source /opt/ros/humble/setup.bash` en cada terminal Bash antes de iniciar los nodos.

```bash
# terminal1
ros2 run demo_nodes_cpp talker

# terminal2
ros2 run demo_nodes_py listener
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/ros/ros_test.png"/>
</div>

Si ambas terminales muestran los mensajes, ¡significa que ROS 2 Humble se ha instalado correctamente! 🎉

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