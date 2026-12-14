---
description: Esta wiki proporciona una guía completa para implementar la recopilación de datos y el entrenamiento con reBot Arm B601-RS en el framework LeRobot.
title: B601-RS con LeRobot
keywords:
  - Lerobot
  - Huggingface
  - Brazo robótico
  - rebot arm
  - Robot
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp
slug: /rebot_arm_b601_rs_lerobot
sku: 100065783, 100095532, 100063143, 100045679, 100040187
last_update:
  date: 2026-04-15
  author: LiuJunjie
translation:
  skip: [zh-CN]
createdAt: '2026-06-17'
updatedAt: '2026-11-20'
url: https://wiki.seeedstudio.com/es/rebot_arm_b601_rs_lerobot/
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# reBot Arm B601-RS en LeRobot

<div className="sensecraft-banner">
  <div className="sensecraft-banner__copy">
    <span className="sensecraft-banner__badge">⚡ Sin código · Sin configurar el entorno</span>
    <p className="sensecraft-banner__title">Omite la configuración: ejecuta reBot Arm y LeRobot desde una sola aplicación</p>
    <p className="sensecraft-banner__lead">SenseCraft Robotics es la plataforma sin código de Seeed para SO-ARM101, reBot Arm 102 + B601-RS y B601-DM. Conecta los brazos, calibra, recopila demostraciones, entrena y ejecuta inferencias desde una interfaz guiada, sin entorno Python ni terminal.</p>
    <ul className="sensecraft-banner__points">
      <li>✅ Flujo de trabajo guiado de 6 pasos</li>
      <li>✅ Entrenamiento en la nube, sin GPU local</li>
      <li>✅ Cliente para Windows / macOS</li>
      <li>✅ SO-ARM101 · B601-RS · B601-DM</li>
    </ul>
  </div>
  <div className="sensecraft-banner__actions">
    <a className="sensecraft-banner__cta" href="https://sensecraft.seeed.cc/en/download?utm_source=rebot_wiki&utm_medium=wiki&utm_campaign=sensecraft_banner" target="_blank" rel="noopener noreferrer">Ir a SenseCraft Robotics ↗</a>
    <a className="sensecraft-banner__link" href="/es/sensecraft_robotics/">Guía de software</a>
  </div>
</div>

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp" />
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
    <img src="https://img.shields.io/badge/Python-3.12+-blue.svg" alt="Python Version" />
    <img src="https://img.shields.io/badge/Platform-Linux%20%7C%20Ubuntu-orange.svg" alt="Platform" />
    <img src="https://img.shields.io/badge/Framework-Pinocchio-yellow.svg" alt="Pinocchio" />
</p>

<p align="center">
  <strong>Brazo robótico de 6 grados de libertad · Compatibilidad con múltiples motores · Solucionador cinemático · Planificación de trayectorias · Totalmente de código abierto</strong>
</p>

[reBot Arm B601-RS](https://wiki.seeedstudio.com/es/rebot_b601_rs_getting_started/) es un proyecto de brazo robótico de código abierto lanzado por Seeed, dedicado a facilitar el aprendizaje de la inteligencia incorporada. Publicamos todos los diseños estructurales y el código sin reservas, para que la tecnología robótica sea accesible para todos.

[LeRobot](https://github.com/huggingface/lerobot/tree/main) se dedica a proporcionar modelos, conjuntos de datos y herramientas en PyTorch para la robótica en el mundo real. Su objetivo es reducir las barreras de entrada a la robótica, permitiendo que todos contribuyan y se beneficien del intercambio de conjuntos de datos y modelos preentrenados. LeRobot integra metodologías de vanguardia validadas para aplicaciones reales, centradas en el aprendizaje por imitación y el aprendizaje por refuerzo. Ofrece un conjunto de modelos preentrenados, conjuntos de datos con demostraciones recopiladas por personas y entornos de simulación, lo que permite a los usuarios comenzar sin necesidad de montar un robot.

<GitHubStarButton owner="Seeed-Projects" repo="lerobot" />

Esta wiki proporciona tutoriales de depuración para reBot-DevArm e implementa la recopilación de datos y el entrenamiento en el framework LeRobot.

:::caution
Los tutoriales de Seeed Studio se actualizan estrictamente de acuerdo con la documentación oficial. Si encuentras problemas de software o del entorno que no puedas resolver, consulta primero las preguntas frecuentes al final del artículo o contacta con atención al cliente para unirte al grupo de discusión de SeeedStudio LeRobot. También puedes hacer preguntas aquí: [GitHub de LeRobot](https://github.com/huggingface/lerobot) o [canal de Discord](https://discord.gg/8TnwDdjFGU).
:::

<!-- <div class="video-container">
<iframe width="900" height="600" src="//player.bilibili.com/player.html?bvid=BV1mFo7BiEwX&autoplay=0&muted=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div> -->

## Entorno inicial del sistema

<Tabs groupId="lerobot-platform">
<TabItem value="ubuntu-x86" label="Ubuntu x86">

- Ubuntu 22.04/Ubuntu 24.04
- GPU NVIDIA con CUDA 12+ (opcional, para entrenamiento e inferencia acelerados por GPU)
- Python 3.12
- Torch 2.6 (las compilaciones para CPU pueden ejecutar flujos de trabajo básicos; las compilaciones para CUDA son necesarias para la aceleración por GPU)

</TabItem>
<TabItem value="jetson-orin" label="Jetson Orin">

- Jetson JetPack 6.0 y 6.1; la versión 6.2 no es compatible
- Python 3.12
- Torch 2.3+

</TabItem>
</Tabs>

## Instalar LeRobot

<!-- <div class="video-container">
<iframe width="900" height="600" src="//player.bilibili.com/player.html?bvid=BV12Fo7BvE7G&autoplay=0&muted=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div> -->

LeRobot se puede instalar y ejecutar en equipos que solo disponen de CPU para flujos de trabajo básicos. Si necesitas entrenamiento o inferencia acelerados por GPU, comprueba que tu equipo tenga una GPU NVIDIA e instala las versiones de PyTorch y Torchvision correspondientes a tu versión de CUDA.

<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">1</span>
<div className="rebot-step-content">
      #### 1. Instalar Miniforge

```bash
cd ~
wget "https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-$(uname)-$(uname -m).sh"
bash Miniforge3-$(uname)-$(uname -m).sh

~/miniforge3/bin/conda init bash
source ~/.bashrc
```

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">2</span>
<div className="rebot-step-content">
      #### 2. Clonar el repositorio de LeRobot

```bash
mkdir ~/rebot_lerobot
cd ~/rebot_lerobot
git clone https://github.com/Seeed-Projects/lerobot.git
```

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">3</span>
<div className="rebot-step-content">
      #### 3. Crear un entorno Conda e instalar LeRobot

:::tip
Para obtener detalles sobre los paquetes de funciones, consulta:

- [lerobot-teleoperator-rebot-arm-102](https://github.com/Seeed-Projects/lerobot-teleoperator-rebot-arm-102)
- [lerobot-robot-seeed-b601](https://github.com/Seeed-Projects/lerobot-robot-seeed-b601)

:::

El repositorio de LeRobot incluye un archivo `pyproject.toml`. Crea un entorno Conda e instala todas las dependencias.

```bash
cd ~/rebot_lerobot

# Create the conda environment (Python 3.12)
conda create -y -n lerobot python=3.12

# Activate the environment
conda activate lerobot

# Install the main LeRobot project in editable mode
pip install -e ./lerobot

# Add the dependency packages
pip install lerobot-teleoperator-rebot-arm-102
pip install lerobot-robot-seeed-b601
pip install motorbridge
```

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">4</span>
<div className="rebot-step-content">
      #### 4. Instalar las dependencias de vídeo

ffmpeg es una dependencia para la decodificación de vídeo. Instálala con Conda:

```bash
conda install ffmpeg -c conda-forge
```

:::tip
**Notas sobre las versiones**:

- De forma predeterminada, se instalará ffmpeg 7.X, que admite el codificador `libsvtav1`.
- Si encuentras problemas de compatibilidad entre versiones, instala ffmpeg 7.1.1:

  ```bash
  conda install ffmpeg=7.1.1 -c conda-forge
  ```

- Comprueba si el codificador `libsvtav1` es compatible con `ffmpeg -encoders | grep svtav1`.

:::

<Tabs groupId="lerobot-platform" className="rebot-linked-platform-content">
<TabItem value="ubuntu-x86" label="Ubuntu x86">

Ubuntu x86 no requiere ninguna otra configuración de dependencias de vídeo. Continúa con el paso 5.

</TabItem>
<TabItem value="jetson-orin" label="Jetson Orin">

:::note Dispositivos Jetson JetPack 6.0+

En un dispositivo Jetson JetPack 6.0+, asegúrate de haber instalado PyTorch y Torchvision con compatibilidad con GPU siguiendo el paso 5 de [este tutorial](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners/tree/main/3-Basic-Tools-and-Getting-Started/3.5-Pytorch) antes de ejecutar los siguientes comandos.

```bash
conda install -y -c conda-forge "opencv>=4.10.0.84"  # Install OpenCV and other dependencies via conda, for Jetson JetPack 6.0+ only
conda remove opencv   # Uninstall OpenCV
pip3 install opencv-python==4.10.0.84  # Install the specified OpenCV version with pip3
conda uninstall numpy
pip3 install numpy==1.26.0  # This version must be compatible with torchvision
```

:::

</TabItem>
</Tabs>

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">5</span>
<div className="rebot-step-content">
      #### 5. Comprobar PyTorch y Torchvision

La instalación del entorno LeRobot con pip puede sustituir las versiones originales de PyTorch y Torchvision por compilaciones para CPU, así que comprueba el resultado en Python.

```bash
python3
```

```python
import torch
print(torch.cuda.is_available())
exit()
```

Si el resultado es `False`, el entorno actual está utilizando la versión de PyTorch para CPU. Esto es normal en equipos sin una GPU NVIDIA y puedes continuar con los flujos de trabajo básicos basados en CPU, aunque el entrenamiento será mucho más lento. Si tu equipo tiene una GPU NVIDIA y necesitas aceleración por GPU, instala las versiones de PyTorch y Torchvision que correspondan a tu versión de CUDA siguiendo la [guía oficial de PyTorch](https://pytorch.org/index.html). En ese caso, la comprobación final debería devolver `True`.

:::tip
Si utilizas un dispositivo Jetson, instala PyTorch y Torchvision con compatibilidad para GPU siguiendo [este tutorial](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners/blob/main/3-Basic-Tools-and-Getting-Started/3.3-Pytorch-and-Tensorflow/README.md#installing-pytorch-on-recomputer-nvidia-jetson).

Las GPU NVIDIA RTX de la serie 50 requieren la versión preliminar de PyTorch con CUDA 12.8 o posterior:

```bash
pip install --pre torch torchvision torchaudio --index-url https://download.pytorch.org/whl/nightly/cu128
```

:::

</div>
</section>
</div>

## Conectar los brazos

:::warning
**Aviso de seguridad:**
Desconecta la alimentación antes de conectar o desconectar cables JST, XT30 u otros. Enciende la alimentación solo después de confirmar que todos los cables están conectados correctamente.
B601 RS y B601 DM tienen un aspecto similar. Asegúrate de distinguirlos.
:::


### Montar y conectar el reBot Arm 102 (brazo líder)

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-dm/02-1-connect-leader-dm-en.webp" />
</div>

<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">1</span>
<div className="rebot-step-content">
      <h4>Montar el reBot Arm 102</h4>
      <p className="rebot-step-label">Paso 1</p>

Utiliza sargentos de carpintería para fijar el reBot Arm 102 a una mesa plana. Empuja suavemente la base para comprobar que no se mueve.

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">2</span>
<div className="rebot-step-content">
      <h4>Conectar los cables</h4>
      <p className="rebot-step-label">Paso 2</p>

Las conexiones constan de dos rutas:

* **Ruta de señal (brazo -> cable USB-C -> equipo)**
  1. Prepara un cable USB-C para conectar el brazo al equipo (**no lo conectes todavía al equipo; conéctalo cuando llegues a la asignación del puerto serie y busca dispositivos**).

* **Ruta de alimentación (brazo -> fuente de alimentación de 12 V 2 A -> regleta)**
  1. Conecta el **adaptador de alimentación de 12 V 2 A** al conector de alimentación del brazo.
  2. Conecta el adaptador a la regleta para encender el brazo.



---

</div>
</section>

</div>

### Montar y conectar el B601 RS (brazo seguidor)
<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-rs/02-2-follower-wiring-overview-rs-en.png" />
</div>

<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">4</span>
<div className="rebot-step-content">
      <h4>Montar el B601 RS</h4>
      <p className="rebot-step-label">Paso 4</p>

Utiliza sargentos en G para fijar el B601 RS a una mesa plana. Gira suavemente el brazo hacia la izquierda y la derecha para comprobar que la base no se mueve.

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">5</span>
<div className="rebot-step-content">
      <h4>Conectar los cables</h4>
      <p className="rebot-step-label">Paso 5</p>

Asegúrate de que la alimentación esté desconectada antes de comenzar. Las conexiones constan de dos rutas:

* **Ruta de señal (brazo -> placa de separación de señales -> USB-CAN -> equipo)**
  1. Utiliza un cable XT30 2+2 para conectar la base del brazo al módulo de separación de señales.
  2. Corta el cable de 2 pines. Conecta un extremo al módulo de separación de señales; conecta el hilo rojo del otro extremo a H en el USB-CAN y el hilo negro a L.
  3. Conecta un extremo del USB-CAN al equipo mediante el cable de extensión USB (**no lo conectes todavía al equipo; conéctalo cuando esté lista la asignación del puerto serie y busca dispositivos**).

* **Ruta de alimentación (brazo -> placa de separación de señales -> fuente de alimentación de 48 V 12,5 A -> toma de corriente)**
  1. Utiliza un cable XT30 2+2 para conectar la base del brazo al módulo de separación de señales.
  2. Utiliza el cable de alimentación XT30 para conectar el módulo de separación de señales a la fuente de alimentación de 48 V 12,5 A.
  3. Conecta la fuente de alimentación a la toma de corriente. Después de confirmar que el brazo está fijado, que los cables están conectados correctamente y que el área circundante está despejada, enciende la alimentación.

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-rs/02-2-connect-follower-rs-en.webp" />
</div>


---

</div>
</section>

</div>

## Calibrar el brazo robótico

<!-- <div class="video-container">
<iframe width="900" height="600" src="//player.bilibili.com/player.html?bvid=BV1KFo7BiE1h&autoplay=0&muted=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div> -->

A continuación, debes conectar la fuente de alimentación y el cable de datos a tu robot reBot B601-RS para calibrarlo y garantizar que los brazos líder y seguidor tengan los mismos valores de posición cuando se encuentren en la misma posición física. Esta calibración es esencial porque permite que una red neuronal entrenada en un robot reBot B601-RS funcione en otro. Si necesitas recalibrar el brazo robótico, elimina por completo los archivos de `~/.cache/huggingface/lerobot/calibration/robots` o `~/.cache/huggingface/lerobot/calibration/teleoperators` y vuelve a calibrarlo. De lo contrario, aparecerá un mensaje de error. La información de calibración del brazo robótico se almacenará en los archivos JSON de este directorio.

<Tabs>
<TabItem value="follower-arm" label="Brazo seguidor">

:::tip
Si no puedes conectarte al brazo seguidor, consulta la wiki de introducción e intenta utilizar la interfaz proporcionada por motorbridge para comprobar si el brazo robótico funciona correctamente.
:::

El B601-RS solo necesita calibrarse una vez después del montaje. A continuación se muestra el comando de calibración. Consulta la figura para ver la posición cero (pinza completamente cerrada).

```bash

# follower
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can0 up

lerobot-calibrate \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan
```

  <div align="center">
      <img width={800}
      src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rs_0pos.jpg" />
  </div>

Si utilizas Jetson (Jetpack 6.x), sigue las siguientes instrucciones para encontrar el número de puerto CAN correspondiente a tu Jetson.

```bash
for i in /sys/class/net/can*; do
    [ "$(basename "$(readlink -f "$i/device/driver" 2>/dev/null)")" = "pcan" ] && basename "$i"
done
```

resultado:

```
cam2  # also maybe can0,can1,can x
```

El número de puerto de todos los comandos posteriores del brazo seguidor debe coincidir con el resultado mostrado aquí.

Si tu Jetson no tiene el controlador PCAN, la comunicación fallará de forma constante. Consulta la guía de instalación del controlador PCAN para Jetson en la sección [Inicio rápido](https://wiki.seeedstudio.com/es/rebot_b601_rs_getting_started/#3pcan-usb).

</TabItem>
<TabItem value="leader-arm" label="Brazo líder">

Los pasos de calibración son fundamentales y afectan directamente al funcionamiento normal del brazo robótico. Sigue el proceso estrictamente.

:::tip
**Notas de calibración del brazo líder reBot 102**:

- Cuando comienza la calibración, la posición actual de cada servomotor del reBot Arm 102 se **restablecerá a cero**
- Los valores de `joint_ranges` (límites de las articulaciones) se toman del archivo de configuración `config_rebot_arm_102_leader.py`, no de los datos de calibración
- Si una articulación parece estar siempre atascada cerca de un límite, comprueba primero la configuración de `joint_ranges`
- Las direcciones de las articulaciones se definen en el archivo de configuración. Si las direcciones no coinciden, modifica la configuración en lugar de volver a calibrar
- El brazo líder reBot 102 utiliza un módulo USB a UART, normalmente asignado a `/dev/ttyUSB*`
- Utiliza `ls /dev/ttyUSB*` para comprobar el número de puerto real

Si esta es la primera conexión, es posible que aparezca un error indicando que no se encuentra `/dev/ttyACM0`. Esto se debe a que brltty está ocupando el puerto serie. Ejecuta los siguientes pasos:

```bash
sudo dmesg | grep ttyUSB #Check the last line shows "disconnected"
sudo apt remove brltty #Remove brltty
```

:::

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/102_zeroposition.jpg" />
</div>

Siguiendo las indicaciones, mueve el brazo líder a la posición cero mostrada arriba,

```bash
sudo chmod 666 /dev/ttyUSB0

lerobot-calibrate \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader
```

Mantenlo inmóvil y pulsa Enter hasta que se complete la calibración.
Después de la calibración, introduce el siguiente comando para probar el brazo líder.

```bash
python ./lerobot-teleoperator-rebot-arm-102/examples/read_raw_angles.py \
      --port /dev/ttyUSB0

#If you observe terminal output similar to the following printing continuously, and when at the zero position shown above, all joint output values are 0, then leader calibration is complete.
#shoulder_pan=    0.00  shoulder_lift=    0.00  elbow_flex=    0.00  wrist_flex=    0.00  wrist_yaw=    0.00  wrist_roll=    0.00  gripper=    0.00
```

</TabItem>
</Tabs>

## Teleoperación

:::danger
**¡Todas las situaciones de movimiento del brazo robótico requieren la misma atención!**

Durante la teleoperación, si el sistema de brazos robóticos maestro-esclavo sufre una desconexión de alimentación, un mal contacto eléctrico o la desconexión de una línea de señal, primero debes detener el programa y devolver el brazo robótico a su posición inicial cero. Solo entonces debes volver a conectar la fuente de alimentación y reiniciar el programa. Esto evita que la desorganización de los datos provoque movimientos descontrolados del brazo robótico y posibles riesgos de seguridad.

:::

Primero, concede permisos a los puertos serie:

```bash
# leader
sudo chmod 666 /dev/ttyUSB*
# follower
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can0 up
```

Ejecuta la teleoperación:

```bash
lerobot-teleoperate \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader
```
<!-- <div class="video-container">
    <iframe
        width="900"
        height="600"
        src="https://player.bilibili.com/player.html?bvid=BV1A6JM62EeK&page=1&high_quality=1&danmaku=0&autoplay=0&muted=1"
        scrolling="no"
        border="0"
        frameborder="no"
        framespacing="0"
        allowfullscreen="true">
    </iframe>
</div> -->

## Añadir cámaras

<Tabs>
<TabItem value="realsense" label="RealSense D435i / D405">

Las cámaras de profundidad RealSense pueden proporcionar percepción RGB-D a LeRobot y son adecuadas para tareas como el reconocimiento de objetos, la reconstrucción de nubes de puntos y la manipulación sobre una mesa. Los modelos recomendados aquí son **RealSense D405** y **RealSense D435i**.

**RealSense D405**

<div align="center">
    <img width={420}
    src="https://files.seeedstudio.com/wiki/robotics/Sensor/Camera/RealsenseD405/D405.jpg" />
</div>
<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/RealSense-D405-3D-Camera-p-6758.html" target="_blank" rel="noopener noreferrer" aria-label="Buy RealSense D405">
    <span>Consigue uno ahora</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

La RealSense D405 es una cámara de profundidad estéreo de corto alcance diseñada para tareas de alta precisión a corta distancia, como la manipulación robótica sobre una mesa, con un rango de trabajo típico de **7 cm a 50 cm**.

**RealSense D435i**

<div align="center">
    <img width={420}
    src="https://files.seeedstudio.com/wiki/robotics/Sensor/Camera/RealsenseD435i/D435i_1.jpg" />
</div>
<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/Intel-RealSense-Depth-Camera-D435i-p-4423.html" target="_blank" rel="noopener noreferrer" aria-label="Buy RealSense D435i">
    <span>Consigue uno ahora</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

La RealSense D435i combina detección de profundidad, captura de imágenes RGB y una IMU, lo que la hace adecuada para aplicaciones de corto y medio alcance, como la reconstrucción 3D, SLAM y la percepción del entorno robótico.

<div className="rebot-step-flow">
<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Cambiar a la rama de cámaras</h4>
    <p className="rebot-step-label">Paso 1</p>

La compatibilidad actual con cámaras está disponible en la rama `DepthCameraSupport`:

```bash
git checkout DepthCameraSupport
git pull origin DepthCameraSupport
```

Comprueba la rama actual:

```bash
git branch --show-current
```

Salida esperada:

```bash
DepthCameraSupport
```

  </div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>Instalar RealSense</h4>
    <p className="rebot-step-label">Paso 2</p>

Si solo utilizas RealSense:

```bash
pip install -e ".[realsense]"
```

  </div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>Conceder permisos a los dispositivos USB</h4>
    <p className="rebot-step-label">Paso 3</p>

```bash
sudo chmod a+rw /dev/bus/usb/*/*
```

  </div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">4</span>
  <div className="rebot-step-content">
    <h4>Detectar cámaras</h4>
    <p className="rebot-step-label">Paso 4</p>

```bash
lerobot-find-cameras realsense
```

Este paso mostrará:

- Modelo de cámara
- Número de serie
- Información USB
- Configuración predeterminada de los flujos

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">5</span>
  <div className="rebot-step-content">
    <h4>Ejecutar el ejemplo de RealSense</h4>
    <p className="rebot-step-label">Paso 5</p>

Prueba con dos cámaras RealSense:

```bash
lerobot-teleoperate \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan \
    --robot.cameras='{
    d435i_color: {
      type: realsense_d435i_color,
      serial_number_or_name: "419522072950",
      width: 640,
      height: 480,
      fps: 30,
      color_mode: rgb,
      color_stream_format: rgb8,
      rotation: 0,
      warmup_s: 1
    },
    d435i_depth: {
      type: realsense_d435i_depth,
      serial_number_or_name: "419522072950",
      width: 640,
      height: 480,
      fps: 30,
      max_depth_m: 2.0,
      depth_alpha: 0.2,
      rotation: 0,
      warmup_s: 5
    },
    d405_color: {
      type: realsense_d405_color,
      serial_number_or_name: "409122273421",
      width: 640,
      height: 480,
      fps: 30,
      color_mode: rgb,
      color_stream_format: rgb8,
      rotation: 0,
      warmup_s: 1
    },
    d405_depth: {
      type: realsense_d405_depth,
      serial_number_or_name: "409122273421",
      width: 640,
      height: 480,
      fps: 30,
      depth_alpha: 0.03,
      rotation: 0,
      warmup_s: 5
    }
  }' \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader \
    --display_data=true
```

  </div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">6</span>
  <div className="rebot-step-content">
    <h4>Revisar la configuración de los parámetros</h4>
    <p className="rebot-step-label">Paso 6</p>

- `depth_alpha` controla el factor de escala de la imagen de profundidad y puede ajustarse según el resultado visualizado y el rango de distancia objetivo.
- Si conectas tres o más cámaras de profundidad, se recomienda reducir `fps` a `15` para mejorar la estabilidad general.
- Se recomienda mantener la resolución en `640x480` para lograr un mejor equilibrio entre estabilidad y rendimiento en tiempo real.

</div>
</section>
</div>

</div>

</TabItem>

<TabItem value="orbbec-gemini2" label="Orbbec Gemini 2 / 305 / 336">

<div align="center">
    <img width={800}
    src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/0/-/0-101090144--orbbec-gemini-2-3d-camera.jpg" />
</div>
<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/Orbbec-Gemini-2-3D-Camera-p-6464.html" target="_blank" rel="noopener noreferrer">
    <span>Consigue uno ahora</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

proporciona flujos sincronizados de RGB y profundidad con una alineación precisa entre profundidad y color. Combinada con la detección de profundidad estéreo y una IMU integrada de 6 ejes, es adecuada para tareas robóticas como la detección de objetos, la percepción 3D, el mapeo y la navegación. Su diseño compacto y la compatibilidad completa con el SDK de Orbbec la hacen adecuada tanto para la investigación como para su implementación en entornos reales.

<div align="center">
    <img width={400}
    src="https://files.seeedstudio.com/wiki/robotics/Sensor/Camera/Orbbec_Gemini_336/orbbec336.webp" />
</div>

Gemini 336 es un nuevo miembro de la serie Gemini 330. Hereda el sólido rendimiento de profundidad de Gemini 335 y mejora aún más la calidad de las imágenes de profundidad en zonas interiores reflectantes, regiones oscuras de escenas de alto rango dinámico y entornos exteriores luminosos. Para aplicaciones robóticas, puede proporcionar datos de profundidad más estables y de alta calidad para tareas como la percepción, la localización y la manipulación.

También puedes probar el flujo de trabajo de Orbbec que se muestra a continuación con Gemini 305. El SDK de Python de Orbbec es compatible con este modelo, pero este tutorial no proporciona una validación del hardware de Gemini 305 con LeRobot. Detecta la cámara y comprueba sus perfiles de flujo de color y profundidad antes de la teleoperación o la recopilación de datos.

<div className="rebot-step-flow">
<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Cambiar a la rama de cámaras</h4>
    <p className="rebot-step-label">Paso 1</p>

La compatibilidad actual con cámaras está disponible en la rama `DepthCameraSupport`:

```bash
cd ~/rebot_lerobot/lerobot
git checkout DepthCameraSupport
git pull origin DepthCameraSupport
```

Comprueba la rama actual:

```bash
git branch --show-current
```

Salida esperada:

```bash
DepthCameraSupport
```

  </div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>Instalar Orbbec</h4>
    <p className="rebot-step-label">Paso 2</p>

```bash
pip install -e ".[orbbec]"
```

  </div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>Conceder permisos a los dispositivos USB</h4>
    <p className="rebot-step-label">Paso 3</p>

```bash
sudo chmod a+rw /dev/bus/usb/*/*
```

  </div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">4</span>
  <div className="rebot-step-content">
    <h4>Detectar cámaras</h4>
    <p className="rebot-step-label">Paso 4</p>

```bash
lerobot-find-cameras orbbec
```

Este paso mostrará:

- Modelo de cámara
- Número de serie
- Información USB
- Configuración predeterminada de transmisión

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">5</span>
  <div className="rebot-step-content">
    <h4>Ejecutar el ejemplo de Orbbec</h4>
    <p className="rebot-step-label">Paso 5</p>

Prueba con una sola cámara Orbbec: sustituye ambas instancias de `YOUR_CAMERA_SERIAL` por el número de serie detectado de la misma cámara. Las resoluciones y la frecuencia de fotogramas siguientes son ejemplos, no una configuración validada para Gemini 305. Cámbialas por perfiles compatibles con tu cámara y utiliza la misma frecuencia de fotogramas para ambas transmisiones.

Los ejemplos posteriores de recopilación de datos e inferencia utilizan cámaras OpenCV de forma predeterminada. Para Gemini 305, sustituye sus valores de `--robot.cameras` por tu configuración verificada de Orbbec y mantén las mismas claves de cámara entre la recopilación y la inferencia.

```bash
lerobot-teleoperate \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan \
    --robot.cameras='{
    orbbec_color: {
      type: orbbec_color,
      serial_number_or_name: "YOUR_CAMERA_SERIAL",
      width: 640,
      height: 480,
      fps: 30,
      color_mode: rgb,
      rotation: 0,
      warmup_s: 1
    },
    orbbec_depth: {
      type: orbbec_depth,
      serial_number_or_name: "YOUR_CAMERA_SERIAL",
      width: 640,
      height: 400,
      fps: 30,
      depth_alpha: 0.2,
      rotation: 0,
      warmup_s: 5
    }
  }' \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader \
    --display_data=true
```

  </div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">6</span>
  <div className="rebot-step-content">
    <h4>Revisar la configuración de los parámetros</h4>
    <p className="rebot-step-label">Paso 6</p>

- `depth_alpha` controla el factor de escala de la imagen de profundidad. Un buen punto de partida es `0.2`; después puedes ajustarlo según el resultado visualizado.
- Si conectas tres o más cámaras de profundidad, se recomienda reducir `fps` a `15` para mejorar la estabilidad.
- El color y la profundidad pueden utilizar resoluciones diferentes, pero la cámara debe admitir cada resolución, frecuencia de fotogramas y formato. El controlador solicita `RGB` para el color y `Y16` para la profundidad. El comando de detección muestra los perfiles predeterminados, no la lista completa; consulta el [SDK de Python de Orbbec](https://github.com/orbbec/pyorbbecsdk) para consultar los perfiles compatibles.

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">7</span>
  <div className="rebot-step-content">
    <h4>Solucionar problemas comunes</h4>
    <p className="rebot-step-label">Paso 7</p>

Si aparece el siguiente error:

```bash
No Orbbec camera found for 'XXXX'
```

normalmente significa que el número de serie de la configuración no coincide con el dispositivo conectado actualmente. Ejecuta:

```bash
lerobot-find-cameras orbbec
```

Después, confirma el `serial` real y actualiza `serial_number_or_name` en tu comando.

**💡 Autoría y contribución**

- Autores: Zhang Jiaquan, Wang Wenzhao - Universidad Normal del Sur de China

</div>
</section>
</div>

</div>

</TabItem>

<TabItem value="generic-camera" label="Cámara genérica">

Para crear una instancia de una cámara, necesitas un identificador de cámara. Este identificador puede cambiar si reinicias el ordenador o vuelves a conectar la cámara, un comportamiento que depende principalmente del sistema operativo.

Para encontrar los índices de las cámaras conectadas a tu sistema, ejecuta el siguiente script:

```bash
lerobot-find-cameras opencv # or realsense for Intel Realsense cameras
```

La terminal mostrará información relevante sobre las cámaras.

```markdown
--- Detected Cameras ---
Camera #0:
  Name: OpenCV Camera @ 0
  Type: OpenCV
  Id: 0
  Backend api: AVFOUNDATION
  Default stream profile:
    Format: 16.0
    Width: 1920
    Height: 1080
    Fps: 15.0
--------------------
(more cameras ...)
```

Puedes encontrar las imágenes tomadas por cada cámara en el directorio `~/lerobot/outputs/captured_images`.

:::warning
Al utilizar cámaras Intel RealSense en **macOS**, podría aparecer este error: **"Error al buscar cámaras RealSense: no se pudo establecer el estado de alimentación"**. Puedes solucionarlo ejecutando el mismo comando con permisos de `sudo`. Ten en cuenta que el uso de cámaras RealSense en **macOS** es inestable.
:::

Después, podrás visualizar las cámaras en tu ordenador mientras teleoperas ejecutando el siguiente código. Esto resulta útil para preparar tu configuración antes de grabar tu primer conjunto de datos.

```bash
lerobot-teleoperate \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan \
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader \
    --display_data=true
```

:::tip
Las imágenes en formato `fourcc: "MJPG"` están comprimidas. Puedes probar resoluciones más altas y también el formato `YUYV`. Sin embargo, este último reducirá la resolución de la imagen y los FPS, lo que provocará retrasos en el funcionamiento del brazo robótico. Actualmente, con el formato `MJPG`, se pueden utilizar 3 cámaras con una resolución de `1920*1080` manteniendo `30FPS`. Sin embargo, sigue sin recomendarse conectar 2 cámaras a un ordenador a través del mismo concentrador USB.
:::

Si tienes más cámaras, puedes modificar el parámetro `--robot.cameras` para añadirlas. Debes tener en cuenta el formato de `index_or_path`, que viene determinado por el último dígito del identificador de cámara que muestra `lerobot-find-cameras opencv`.

Por ejemplo, si quieres añadir una cámara:

<!-- TODO: comando de configuración multicámara de reBot -->
```bash
lerobot-teleoperate \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan \
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader \
    --display_data=true
```

</TabItem>

<TabItem value="camera-mount" label="Soporte de cámara">

**Instalación del soporte de cámara**

Fija la posición de la cámara para recopilar datos sin interferencias. Permite ajustar libremente varios ángulos, incluidas las vistas superior + muñeca y superior + lateral. Funciona con cámaras USB convencionales y cámaras de profundidad como D435i, D405 y Gemini 2. Es compatible con los brazos robóticos SO-ARM101 y reBot. Puede utilizarse con la caja de experimentación para la recopilación de datos, y puedes reutilizar directamente los conjuntos de datos y modelos descargados.

<div class="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/2r3tvA7oJ_c" title="YouTube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/Robot-Arm-Camera-Mount-for-LeRobot-SO-10&reBot-B601-p-7003.html" target="_blank" rel="noopener noreferrer">
    <span>Comprar ahora</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

</TabItem>
</Tabs>

## Recopilación de conjuntos de datos

<!-- <div class="video-container">
<iframe width="900" height="600" src="//player.bilibili.com/player.html?bvid=BV1W3okBNEAJ&autoplay=0&muted=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div> -->

<Tabs>
<TabItem value="local-dataset" label="Guardar localmente">

<!-- TODO: comando de recopilación local de datos de reBot -->
```bash
lerobot-record \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan \
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader \
    --display_data=true \
    --dataset.repo_id=seeed_rebot_b601_rs/test \
    --dataset.num_episodes=5 \
    --dataset.single_task="Grab the black cube" \
    --dataset.push_to_hub=false \
    --dataset.episode_time_s=30 \
    --dataset.reset_time_s=30
```

Entre ellos, `repo_id` se puede personalizar y `push_to_hub=false`. Finalmente, el conjunto de datos se guardará en el directorio `~/.cache/huggingface/lerobot` de la carpeta personal, donde se creará la carpeta `seeed_rebot_b601_rs/test` mencionada anteriormente.

</TabItem>

<TabItem value="hugging-face-hub" label="Subir a Hugging Face Hub">

- Si quieres utilizar las funciones de Hugging Face Hub para subir tu conjunto de datos y no lo has hecho antes, asegúrate de haber iniciado sesión con un token de acceso de escritura, que puedes generar desde la [configuración de Hugging Face](https://huggingface.co/settings/tokens):

```bash
hf auth login --token ${HUGGINGFACE_TOKEN} --add-to-git-credential
```

Guarda el nombre de tu repositorio de Hugging Face en una variable para ejecutar estos comandos:

```bash
HF_USER=$(hf auth whoami --quiet)
echo $HF_USER
```

Graba 5 episodios y sube tu conjunto de datos al Hub:

<!-- TODO: reBot data collection and upload to Hugging Face command -->
```bash
lerobot-record \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan \
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader \
    --display_data=true \
    --dataset.repo_id=${HF_USER}/record-test \
    --dataset.num_episodes=5 \
    --dataset.single_task="Grab the black cube" \
    --dataset.push_to_hub=true \
    --dataset.episode_time_s=30 \
    --dataset.reset_time_s=30
```

Verás aparecer muchas líneas como esta:

```bash
INFO 2024-08-10 15:02:58 ol_robot.py:219 dt:33.34 (30.0hz) dtRlead: 5.06 (197.5hz) dtWfoll: 0.25 (3963.7hz) dtRfoll: 6.22 (160.7hz) dtRlaptop: 32.57 (30.7hz) dtRphone: 33.84 (29.5hz)
```

</TabItem>
</Tabs>

**Función de grabación**

La función de **grabación** proporciona un conjunto de herramientas para capturar y gestionar datos durante el funcionamiento del robot.

**1. Almacenamiento de datos**

- Los datos se almacenan en formato `LeRobotDataset` y se guardan en el disco durante la grabación.
- De forma predeterminada, el conjunto de datos se sube a tu página de Hugging Face después de la grabación.
- Para desactivar la subida, usa: `--dataset.push_to_hub=False`.

**2. Puntos de control y reanudación**

- Los puntos de control se crean automáticamente durante la grabación.
- Para reanudar después de una interrupción, vuelve a ejecutar el mismo comando con: `--resume=true`

⚠️ **Nota importante**: Al reanudar, establece `--dataset.num_episodes` en el número de episodios adicionales que deseas grabar (no en el número total de episodios previsto para el conjunto de datos).

- Para empezar a grabar desde cero, **elimina manualmente** el directorio del conjunto de datos.

**3. Parámetros de grabación**

Configura el flujo de grabación de datos mediante argumentos de línea de comandos:

| Parámetro | Descripción | Valor predeterminado |
| ------ | ------ | -------- |
| --dataset.episode_time_s | Duración de cada episodio de datos (segundos) | 60 |
| --dataset.reset_time_s | Tiempo de restablecimiento del entorno después de cada episodio (segundos) | 60 |
| --dataset.num_episodes | Número total de episodios que se grabarán | 50 |

**4. Controles de teclado durante la grabación**

Controla el flujo de grabación de datos mediante atajos de teclado:

| Tecla | Acción |
| ---- | ------ |
| → (flecha derecha) | Detener anticipadamente el episodio o restablecimiento actual; pasar al siguiente. |
| ← (flecha izquierda) | Cancelar el episodio actual; volver a grabarlo. |
| ESC | Detener la sesión inmediatamente, codificar los vídeos y subir el conjunto de datos. |

:::tip
Si las pulsaciones del teclado no responden, es posible que debas instalar una versión anterior de pynput, como la versión 1.6.8.

```bash
pip install pynput==1.6.8
```

:::

**Consejos para recopilar datos**

- **Sugerencia de tarea**: Agarra objetos en distintas ubicaciones y colócalos en un recipiente.
- **Escala**: Graba ≥50 episodios (10 episodios por ubicación).
- **Consistencia**:
  - Mantén las cámaras fijas.
  - Mantén un comportamiento de agarre idéntico.
  - Asegúrate de que los objetos manipulados sean visibles en las imágenes de las cámaras.
- **Progresión**:
  - Empieza con un agarre fiable antes de añadir variaciones (nuevas ubicaciones, técnicas de agarre, ajustes de cámara).
  - Evita aumentar la complejidad rápidamente para prevenir fallos.

💡 **Regla general**: Deberías poder realizar la tarea tú mismo mirando únicamente las imágenes de las cámaras en la pantalla.

Si quieres profundizar en este importante tema, puedes consultar la [entrada del blog](https://huggingface.co/blog/lerobot-datasets#what-makes-a-good-dataset) que escribimos sobre qué hace que un conjunto de datos sea bueno.

**Solución de problemas**

Problema específico de Linux:
Si las teclas de flecha derecha, flecha izquierda o ESC no responden durante la grabación:

- Comprueba que la variable de entorno `$DISPLAY` esté configurada (consulta las [limitaciones de pynput](https://pynput.readthedocs.io/en/latest/limitations.html)).

## Visualizar el conjunto de datos

```bash
echo ${HF_USER}/rebot_test
```

Si subiste los datos, también puedes visualizarlos localmente con el siguiente comando:

```bash
lerobot-dataset-viz \
  --repo-id ${HF_USER}/rebot_test \
  --episode-index 0 \
  --display-compressed-images=false
```

Si usaste `--dataset.push_to_hub=false` y no subiste los datos, también puedes visualizarlos localmente con:

```bash
lerobot-dataset-viz \
  --repo-id seeed_rebot_b601_rs/test \
  --episode-index 0 \
  --display-compressed-images=false
```

Aquí, `seeed_rebot_b601_rs/test` es el nombre personalizado de `repo_id` definido durante la recopilación de datos.

## Reproducir un episodio

:::tip
Es inestable; puedes omitirlo o probarlo.
:::

Ahora, intenta reproducir el primer conjunto de datos en tu robot:

<!-- TODO: reBot dataset replay command -->
```bash
lerobot-replay \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.can_adapter=socketcan \
    --robot.id=follower1 \
    --dataset.repo_id=seeed_rebot_b601_rs/test \
    --dataset.episode=0
```

En este punto, el robot debería realizar las mismas acciones que cuando lo teleoperaste durante la grabación.

## Entrenamiento y evaluación

<Tabs>
<TabItem value="act" label="ACT">

Consulta el tutorial oficial de [ACT](https://huggingface.co/docs/lerobot/act)

**Entrenamiento**

Para entrenar una política que controle tu robot, usa el comando `lerobot-train`. Se requieren algunos parámetros. Aquí tienes un comando de ejemplo:

```bash
lerobot-train \
  --dataset.repo_id=${HF_USER}/rebot_test \
  --policy.type=act \
  --output_dir=outputs/train/act_rebot_test \
  --job_name=act_rebot_test \
  --policy.device=cuda \
  --trackio.enable=false \
  --steps=300000
```

**Si quieres entrenar con un conjunto de datos local, asegúrate de que `repo_id` coincida con el nombre utilizado durante la recopilación de datos y añade `--policy.push_to_hub=false`.**

```bash
lerobot-train \
  --dataset.repo_id=seeed_rebot_b601_rs/test \
  --policy.type=act \
  --output_dir=outputs/train/act_rebot_test \
  --job_name=act_rebot_test \
  --policy.device=cuda \
  --trackio.enable=false \
  --policy.push_to_hub=false \
  --steps=300000
```

:::tip

Si usas una GPU de la serie RTX 50, debes añadir `--dataset.video_backend=pyav` para evitar las API que faltan en la versión preliminar de torchvision. El comando de entrenamiento queda así:

```bash
lerobot-train \
  --dataset.repo_id=seeed_rebot_b601_rs/test \
  --dataset.video_backend=pyav \
  --policy.type=act \
  --output_dir=outputs/train/act_rebot_test \
  --policy.device=cuda \
  --trackio.enable=false \
  --policy.push_to_hub=false \
  --steps=300000
```

:::

Explicación del comando

- **Especificación del conjunto de datos**: Proporcionamos el conjunto de datos mediante el parámetro `--dataset.repo_id=${HF_USER}/rebot_test`.
- **Pasos de entrenamiento**: Modificamos el número de pasos de entrenamiento mediante `--steps=300000`. El algoritmo utiliza 800000 pasos de forma predeterminada; ajústalo según la dificultad de tu tarea. Si no estás seguro, puedes establecer un valor mayor, ya que se generan puntos de control durante el entrenamiento y la evaluación puede reanudarse desde cualquiera de ellos.
- **Tipo de política**: Especificamos la política con `--policy.type=act`. Del mismo modo, puedes elegir entre políticas como [`act`, `diffusion`, `pi0`, `pi0fast`, `sac`, `smolvla`]. Esto cargará la configuración desde `configuration_act.py`. Es importante destacar que esta política se adaptará automáticamente a los estados y acciones de los motores de tu robot y al número de cámaras, ya que esta información está almacenada en tu conjunto de datos.
- **Selección del dispositivo**: Especificamos `--policy.device=cuda` porque entrenamos en una GPU Nvidia, pero puedes usar `--policy.device=mps` para entrenar en Apple Silicon.
- **Herramienta de visualización**: LeRobot v0.7.0 sustituye Weights & Biases por **Trackio** (se han eliminado las opciones `--wandb.*`). Activa el registro con `--trackio.enable=true` (visualízalo localmente mediante `trackio show --project lerobot`) y, opcionalmente, añade `--trackio.space_id=${HF_USER}/my_trackio_space` para sincronizar las ejecuciones con un Space de Hugging Face.

**Evaluación**

En LeRobot v0.7.0, el despliegue y la evaluación de políticas se unifican bajo el comando `lerobot-rollout`. Por ejemplo, ejecuta el siguiente comando para cargar el punto de control entrenado y realizar una evaluación autónoma en el robot real:

```bash
lerobot-rollout \
  --strategy.type=base \
  --policy.path=outputs/train/act_rebot_test/checkpoints/last/pretrained_model \
  --robot.type=seeed_b601_rs_follower \
  --robot.port=can0 \
  --robot.can_adapter=socketcan \
  --robot.id=follower1 \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \
  --task="Put lego brick into the transparent box" \
  --display_data=false \
  --duration=60
```

1. El parámetro `--policy.path` indica la ruta al archivo de pesos resultante del entrenamiento de tu política (por ejemplo, `outputs/train/act_rebot_test/checkpoints/last/pretrained_model`). Si subes los pesos del modelo al Hub, también puedes usar el repositorio del modelo (por ejemplo, `${HF_USER}/act_rebot_test`).
2. `--strategy.type=base` ejecuta la inferencia autónoma de la política sin grabar datos. Si quieres grabar vídeos y trayectorias de evaluación como un conjunto de datos, usa `--strategy.type=sentry` y añade `--dataset.repo_id=seeed/eval_test123` y `--dataset.single_task="..."`.
3. Si aparece `File exists: 'home/xxxx/.cache/huggingface/lerobot/xxxxx/seeed/eval_xxxx'` al grabar conjuntos de datos de evaluación, elimina primero la carpeta `eval_` correspondiente y vuelve a ejecutar el comando.
4. Si aparece `mean is infinity. You should either initialize with stats as an argument or use a pretrained model`, ten en cuenta que las claves de cámara como `front` y `side` en `--robot.cameras` deben coincidir exactamente con las utilizadas al recopilar el conjunto de datos.

</TabItem>

<TabItem value="smolvla" label="SmolVLA">

Consulta el tutorial oficial de [SmolVLA](https://huggingface.co/docs/lerobot/smolvla).

SmolVLA es un **modelo fundacional ligero para robots** proporcionado por Hugging Face. Está diseñado para que puedas utilizar tu propio conjunto de datos LeRobot grabado y **ajustarlo rápidamente** para obtener resultados en robots reales.

En pocas palabras, sus entradas y salidas son:

- Entrada: imágenes de varias cámaras + estado actual del robot (sensores, articulaciones, etc.) + una instrucción de tarea en lenguaje natural
- Salida: un bloque continuo de acciones para que el brazo robótico ejecute la tarea

```bash
pip install -e ".[smolvla]"
```

**Recopilación de conjuntos de datos (recomendado)**

SmolVLA es un "modelo fundacional". Para que funcione bien en tu mesa de trabajo, con tus cámaras, pinza y objetos, normalmente tendrás que ajustarlo con tus propios datos.

- Comienza con unos 50 episodios (si son demasiado pocos, el aprendizaje y la generalización pueden ser deficientes).
- Si tu tarea tiene "variables" (por ejemplo, distintas posiciones de un cubo sobre la mesa), asegúrate de que cada variación tenga suficientes demostraciones:
  - Ejemplo: 5 posiciones × 10 episodios cada una = 50 episodios
- Según la experiencia: grabar solo 25 episodios suele ser insuficiente. Tanto la calidad como la cantidad de los datos son importantes.

**Entrenamiento**

Utiliza `smolvla_base` (el modelo preentrenado de 450 millones de parámetros) como punto de partida y ajústalo con tu conjunto de datos. El ejemplo oficial entrena durante 20 000 pasos; en una sola A100 esto tarda unas 4 horas (solo como referencia; el tiempo real varía según el hardware).

Si no tienes una GPU disponible, considera entrenar mediante un cuaderno de Colab (consulta el tutorial oficial).

```bash
lerobot-train \
  --policy.path=lerobot/smolvla_base \
  --dataset.repo_id=${HF_USER}/mydataset \
  --batch_size=64 \
  --steps=20000 \
  --output_dir=outputs/train/my_smolvla \
  --job_name=my_smolvla_training \
  --policy.device=cuda \
  --trackio.enable=true
```

Consejos:

- Si te quedas sin memoria, reduce primero `--batch_size`. Una vez que funcione, auméntalo gradualmente.
- Para consultar los parámetros disponibles: `lerobot-train --help`

**Evaluación**

La fase de evaluación utiliza `lerobot-rollout` para cargar tu modelo ajustado y ejecutar la tarea en el robot. Para grabar episodios de evaluación, cambia `--strategy.type=base` por `--strategy.type=sentry` y especifica `--dataset.repo_id`.

```bash
lerobot-rollout \
  --strategy.type=base \
  --policy.path=${HF_USER}/FINETUNE_MODEL_NAME \
  --robot.type=seeed_b601_rs_follower \
  --robot.port=can0 \
  --robot.can_adapter=socketcan \
  --robot.id=follower1 \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \
  --task="Grasp a lego block and put it in the bin." \
  --display_data=false \
  --duration=60
```

Cómo completar los parámetros:

- `--robot.port`: Cámbialo por el puerto reconocido en tu equipo (normalmente `can0` o `/dev/ttyACM0`).
- `--robot.id`: El identificador de tu robot (debe coincidir con el que utilizaste durante la calibración y la grabación).
- `--robot.cameras`: Cámbialo por el `index_or_path` real de tu cámara y asegúrate de que las claves de las cámaras (por ejemplo, `front`, `side`) coincidan exactamente con las que utilizaste al grabar el conjunto de datos.
- `--task`: Debe coincidir con la descripción de la tarea utilizada al grabar el conjunto de datos; también puedes añadir `--interactive=true` para dirigir subtareas de forma interactiva desde la CLI.
- `--policy.path`:
  - Si el modelo es local: introduce la ruta de los pesos dentro del directorio de salida del entrenamiento (por ejemplo, `outputs/train/my_smolvla/checkpoints/last/pretrained_model`)
  - Si el modelo está en Hub: introduce `${HF_USER}/FINETUNE_MODEL_NAME`

Opcional: Si deseas intervenir mediante teleoperación humana durante la evaluación (modo DAgger), establece `--strategy.type=dagger` y añade los parámetros de teleoperación (configurados para tu dispositivo):

```bash
--strategy.type=dagger \
--teleop.type=rebot_arm_102_leader \
--teleop.port=/dev/ttyUSB0 \
--teleop.id=rebot_arm_102_leader
```

</TabItem>

<TabItem value="pi0" label="Pi0">

Consulta el tutorial oficial [Pi0](https://huggingface.co/docs/lerobot/pi0).

π₀ (Pi0) es un modelo de **visión-lenguaje-acción** propuesto por Physical Intelligence para un control más "general" de robots. Puedes entenderlo así: puede ver imágenes de cámaras y comprender una instrucción en lenguaje natural, para después generar acciones que controlen el brazo robótico.

Usarlo en LeRobot es sencillo: solo tienes que establecer el tipo de política en `--policy.type=pi0` durante el entrenamiento (no es necesario repetir los conceptos generales de entrenamiento y evaluación tratados en la sección ACT).

```bash
pip install -e ".[pi]"
```

:::tip
Si utilizas una versión anterior de LeRobot (por ejemplo, 0.4.0), es posible que debas instalar la dependencia `pi` desde el código fuente de GitHub (la documentación oficial corregirá esto en un parche posterior):

```bash
pip install "lerobot[pi]@git+https://github.com/huggingface/lerobot.git"
```

:::

**Entrenamiento**

```bash
lerobot-train \
  --policy.type=pi0 \
  --dataset.repo_id=${HF_USER}/my_dataset \
  --job_name=pi0_training \
  --output_dir=outputs/pi0_training \
  --policy.pretrained_path=lerobot/pi0_base \
  --policy.repo_id=${HF_USER}/my_pi0_policy \
  --policy.compile_model=true \
  --policy.gradient_checkpointing=true \
  --policy.dtype=bfloat16 \
  --policy.freeze_vision_encoder=false \
  --policy.train_expert_only=false \
  --steps=3000 \
  --policy.device=cuda \
  --batch_size=32 \
  --trackio.enable=false
```

Parámetros habituales (solo los específicos de Pi0 o los que se ajustan con más frecuencia):

- `--policy.pretrained_path=lerobot/pi0_base`: Modelo base. También se proporciona oficialmente `lerobot/pi0_libero` (versión orientada al conjunto de datos Libero); puedes probar a cambiarlo según tu tarea.
- `--policy.compile_model=true`: Activa la optimización mediante compilación; el entrenamiento puede ser más rápido (la primera compilación es más lenta).
- `--policy.gradient_checkpointing=true`: Ahorra una cantidad considerable de VRAM, adecuado cuando hay poca VRAM disponible.
- `--policy.dtype=bfloat16`: Precisión mixta, más favorable para la velocidad y el uso de VRAM (recomendado cuando el hardware lo admite).
- `--policy.train_expert_only=true` (truco para ahorrar VRAM): Congela la parte del modelo grande (VLM) y solo entrena el "experto en acciones" y las capas de proyección; ahorra más VRAM, pero la capacidad de entrenamiento es más limitada, por lo que resulta adecuado para empezar o realizar experimentos rápidos con pocos datos.

**Evaluación**

```bash
lerobot-rollout \
  --strategy.type=base \
  --policy.path=outputs/pi0_training/checkpoints/last/pretrained_model \
  --robot.type=seeed_b601_rs_follower \
  --robot.port=can0 \
  --robot.can_adapter=socketcan \
  --robot.id=follower1 \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \
  --task="Put lego brick into the transparent box" \
  --display_data=false \
  --duration=60
```

</TabItem>

<TabItem value="pi05" label="Pi0.5">

Consulta el tutorial oficial [Pi0.5](https://huggingface.co/docs/lerobot/pi05).

π₀.₅ (Pi0.5) también es un modelo de **visión-lenguaje-acción** propuesto por Physical Intelligence, que puede entenderse como una "versión mejorada" de π₀, centrada en una mayor capacidad de **generalización en entornos abiertos**: no solo funciona bien en escenarios fijos vistos durante el entrenamiento, sino que también completa tareas de forma más fiable en habitaciones nuevas, con objetos nuevos y en disposiciones nuevas.

La "generalización" que aborda puede dividirse aproximadamente en tres niveles (ejemplos para facilitar la comprensión):

- **Nivel físico**: Agarrar una cuchara o un plato desconocidos sabiendo cómo sujetarlos (por el mango o el borde) y operar en entornos desordenados.
- **Nivel semántico**: Comprender "dónde colocar las cosas / qué herramienta utilizar"; por ejemplo, los zapatos deben ir en el zapatero y la ropa en el cesto de la ropa sucia.
- **Nivel ambiental**: Adaptarse a escenarios "desordenados" más realistas, como hogares, oficinas, hospitales, etc.

Para usarlo en LeRobot: solo tienes que establecer el tipo de política en `--policy.type=pi05`.

```bash
pip install -e ".[pi]"
```

:::tip
Si utilizas una versión anterior de LeRobot (por ejemplo, 0.4.0), es posible que debas instalar la dependencia `pi` desde el código fuente de GitHub (la documentación oficial corregirá esto en un parche posterior):

```bash
pip install "lerobot[pi]@git+https://github.com/huggingface/lerobot.git"
```

:::

**Entrenamiento**

```bash
lerobot-train \
  --dataset.repo_id=${HF_USER}/my_dataset \
  --policy.type=pi05 \
  --output_dir=outputs/pi05_training \
  --job_name=pi05_training \
  --policy.repo_id=${HF_USER}/my_pi05_policy \
  --policy.pretrained_path=lerobot/pi05_base \
  --policy.compile_model=true \
  --policy.gradient_checkpointing=true \
  --policy.dtype=bfloat16 \
  --policy.freeze_vision_encoder=false \
  --policy.train_expert_only=false \
  --steps=3000 \
  --policy.device=cuda \
  --batch_size=32 \
  --trackio.enable=false
```

Parámetros habituales (relacionados con Pi0.5):

- `--policy.pretrained_path=lerobot/pi05_base`: Modelo base. También se proporciona oficialmente `lerobot/pi05_libero`.
- `--policy.train_expert_only=true` (truco para ahorrar VRAM): Congela la parte del modelo grande (VLM) y solo entrena el "experto en acciones" y las capas de proyección.
- `--policy.normalization_mapping=...`: Si las estadísticas de normalización de tu conjunto de datos no coinciden o faltan, puedes usar esta asignación para forzar un método de normalización.

Si tu conjunto de datos no tiene estadísticas de cuantiles (necesarias en algunas versiones o formatos), también se proporciona oficialmente un método mediante un script de conversión: completa o convierte las estadísticas del conjunto de datos antes del entrenamiento (consulta la documentación oficial para obtener más detalles).

**Evaluación**

```bash
lerobot-rollout \
  --strategy.type=base \
  --policy.path=outputs/pi05_training/checkpoints/last/pretrained_model \
  --robot.type=seeed_b601_rs_follower \
  --robot.port=can0 \
  --robot.can_adapter=socketcan \
  --robot.id=follower1 \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \
  --task="Put lego brick into the transparent box" \
  --display_data=false \
  --duration=60
```

</TabItem>

<TabItem value="groot-n15" label="GR00T N1.5">

Consulta el tutorial oficial [GR00T N1.5](https://huggingface.co/docs/lerobot/groot).

GR00T N1.5 es un modelo fundacional abierto proporcionado por NVIDIA para un razonamiento y aprendizaje de habilidades más generales en robots. Es un modelo **compatible con distintas configuraciones físicas**: puede recibir entradas multimodales como **lenguaje** e **imágenes**, y ejecutar tareas de manipulación en distintos entornos.

La clave para usarlo en LeRobot es establecer el tipo de política en `--policy.type=groot`. Nota: GR00T N1.5 tiene actualmente requisitos de entorno más exigentes (depende de FlashAttention y requiere una GPU CUDA). Se recomienda hacer funcionar ACT / Pi0 antes de probar GR00T.

**Instalación (importante)**

Según la documentación oficial, GR00T N1.5 requiere **flash-attn** para funcionar y solo se puede usar en **dispositivos compatibles con CUDA**.

Pasos recomendados (ejecutar en orden):

1. Configura primero el entorno base (Python, CUDA, controladores, etc.) siguiendo la guía de instalación. **No instales `lerobot` en este paso**.
2. Instala PyTorch (el rango de versiones debe cumplir los requisitos oficiales):

```bash
pip install "torch>=2.2.1,<2.8.0" "torchvision>=0.21.0,<0.23.0"
```

:::tip
Si usas la serie RTX 50, necesitas: Python=3.10, CUDA=12.8, Torch=2.7.1

```bash
pip install torch==2.7.1 torchvision==0.22.1 torchaudio==2.7.1 --index-url https://download.pytorch.org/whl/cu128
```

:::

3. Instala la dependencia de flash-attn y el propio flash-attn:

```bash
pip install ninja "packaging>=24.2,<26.0"
pip install "flash-attn>=2.5.9,<3.0.0" --no-build-isolation
python -c "import flash_attn; print(f'Flash Attention {flash_attn.__version__} imported successfully')"
```

:::tip
Si usas la serie RTX 50, necesitas: flash_attn=2.8.0

```bash
pip install flash_attn==2.8.0.post2 torch==2.7.1 --no-build-isolation
```

:::

4. Instala la dependencia groot de LeRobot:

```bash
pip install "lerobot[groot]"
```

:::tip
Si falla la instalación de flash-attn, normalmente se debe a (1) una incompatibilidad entre las versiones de PyTorch y CUDA, (2) la falta de dependencias de compilación o (3) un entorno demasiado nuevo o demasiado antiguo. En ese caso, consulta primero la documentación oficial de GR00T y la guía de instalación de PyTorch.
:::

**Entrenamiento (ajuste fino)**

La documentación oficial proporciona un ejemplo de entrenamiento con varias GPU (`accelerate launch --multi_gpu ...`). Si solo tienes una GPU, también puedes probar primero a ejecutarlo en modo de proceso único (la compatibilidad y los detalles de los parámetros están sujetos a la documentación oficial).

Varias GPU (es necesario sustituir las variables):

```bash
accelerate launch \
  --multi_gpu \
  --num_processes=$NUM_GPUS \
  $(which lerobot-train) \
  --output_dir=$OUTPUT_DIR \
  --save_checkpoint=true \
  --batch_size=$BATCH_SIZE \
  --steps=$NUM_STEPS \
  --save_freq=$SAVE_FREQ \
  --log_freq=$LOG_FREQ \
  --policy.push_to_hub=true \
  --policy.type=groot \
  --policy.repo_id=$REPO_ID \
  --policy.tune_diffusion_model=false \
  --dataset.repo_id=$DATASET_ID \
  --trackio.enable=true \
  --job_name=$JOB_NAME
```

Explicación de los parámetros (los que se modifican con más frecuencia):

- `--dataset.repo_id`: Tu conjunto de datos de entrenamiento (`username/dataset_name` en Hub o el `repo_id` correspondiente en la caché local).
- `--output_dir`: Directorio de salida del entrenamiento (aquí se guardarán los pesos y puntos de control).
- `--steps`, `--batch_size`: Pasos de entrenamiento y tamaño del lote. Los modelos grandes son sensibles a la VRAM disponible; si no funciona, reduce primero `batch_size`.
- `--policy.repo_id`: Si quieres subir el modelo a Hub, introduce el nombre del repositorio de modelos que deseas crear.

**Evaluación (ejecución en el robot)**

Después del entrenamiento, puedes usar `lerobot-rollout` para evaluar el modelo en el robot, igual que con otras políticas. Si usas un reBot B601-RS de un solo brazo, consulta el siguiente comando:

```bash
lerobot-rollout \
  --strategy.type=base \
  --policy.path=${HF_USER}/groot-rebot \
  --robot.type=seeed_b601_rs_follower \
  --robot.port=can0 \
  --robot.can_adapter=socketcan \
  --robot.id=follower1 \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30} }' \
  --task="Grab the black cube and put it in the box" \
  --display_data=true \
  --duration=60
```

Licencia: Este modelo sigue la licencia Apache 2.0 (igual que el repositorio original de GR00T).

</TabItem>

<TabItem value="peft" label="PEFT (opcional)">

PEFT (ajuste fino eficiente en parámetros) es un conjunto de métodos y herramientas de «adaptación eficiente en parámetros» para adaptar grandes modelos preentrenados a nuevas tareas **sin actualizar todos los parámetros del modelo**. Para las políticas preentrenadas de LeRobot (por ejemplo, SmolVLA, π₀, etc.), normalmente puedes entrenar solo un pequeño número de parámetros de «adaptador» (por ejemplo, LoRA) para obtener resultados cercanos a los del ajuste fino completo, reduciendo al mismo tiempo el uso de VRAM y el coste de entrenamiento.

**Instalación**

Instala la dependencia opcional `peft` de LeRobot para usar los parámetros relacionados con PEFT:

```bash
# Method 1: Source installation (in the lerobot root directory)
pip install -e ".[peft]"
```

```bash
# Method 2: pip installation
pip install "lerobot[peft]"
```

Para conocer más métodos de adaptación y explicaciones de los conceptos, consulta la documentación oficial:
[🤗 Documentación de PEFT](https://huggingface.co/docs/peft/index)

**Ejemplo: ajuste fino de SmolVLA con LoRA (subtarea libero_spatial de Libero)**

El siguiente ejemplo muestra cómo realizar el ajuste fino con LoRA de `lerobot/smolvla_base` en el conjunto de datos `HuggingFaceVLA/libero`. Los nombres de los parámetros se basan en la versión actual de LeRobot; consulta también `lerobot-train --help`.

```bash
lerobot-train \
  --policy.path=lerobot/smolvla_base \
  --policy.repo_id=${HF_USER}/my_libero_smolvla_peft \
  --policy.use_peft=true \
  --dataset.repo_id=HuggingFaceVLA/libero \
  --env.type=libero \
  --env.task=libero_spatial \
  --output_dir=outputs/train/my_libero_smolvla_peft \
  --job_name=my_libero_smolvla_peft \
  --policy.device=cuda \
  --steps=10000 \
  --batch_size=32 \
  --optimizer.lr=1e-3 \
  --peft.method_type=LORA \
  --peft.r=64 \
  --peft.lora_alpha=64
```

**Parámetros clave de PEFT**

- `--policy.use_peft=true`: Activa explícitamente el entrenamiento con LoRA / PEFT en LeRobot v0.7.0 (en lugar de recurrir silenciosamente al ajuste fino completo).
- `--peft.method_type`: Selecciona el método PEFT. LoRA (adaptador de bajo rango) es uno de los métodos más utilizados.
- `--peft.r`: Rango de LoRA. En general, un rango mayor implica una mayor capacidad expresiva, pero también más parámetros y uso de VRAM.
- `--peft.lora_alpha`: Factor de escala de LoRA (normalmente se establece igual a `r`, por ejemplo, `64`).

**Especificación de las capas en las que se inyecta LoRA (opcional)**

De forma predeterminada, PEFT suele inyectar LoRA en las capas de proyección más importantes del modelo (por ejemplo, `q_proj`, `v_proj`, etc., del mecanismo de atención) y también puede incluir capas de proyección relacionadas con el estado y la acción. Si necesitas seleccionar otras capas, usa `--peft.target_modules` para especificarlas.

Entre los patrones habituales se incluyen:

1) Mediante una lista de sufijos de nombres de módulos (ejemplo):

```bash
--peft.target_modules="['q_proj', 'v_proj']"
```

2) Mediante una expresión regular (ejemplo; ajústala según los nombres reales de los módulos):

```bash
--peft.target_modules='(model\\.vlm_with_expert\\.lm_expert\\..*\\.(down|gate|up)_proj|.*\\.(state_proj|action_in_proj|action_out_proj|action_time_mlp_in|action_time_mlp_out))'
```

**Especificación de determinadas capas para el entrenamiento completo (opcional)**

Si quieres que determinados módulos se «entrenen por completo» (en lugar de limitarse a inyectar LoRA), usa `--peft.full_training_modules` para especificarlos. Por ejemplo, para entrenar por completo solo `state_proj`:

```bash
--peft.full_training_modules="['state_proj']"
```

**Recomendaciones sobre la tasa de aprendizaje (valores basados en la experiencia)**

La tasa de aprendizaje de LoRA suele ser un orden de magnitud mayor que la del ajuste fino completo (según la experiencia habitual: ~10 veces). Por ejemplo, el ajuste fino completo suele usar `1e-4`, mientras que LoRA puede comenzar con `1e-3`; si tienes activada la reducción programada de la tasa de aprendizaje, como referencia, la tasa final también suele establecerse alrededor de `1e-4`.

</TabItem>

<TabItem value="multi-gpu" label="Varias GPU (opcional)">

**1. Pasos de entrenamiento**

**Método uno: entrenamiento con varias GPU mediante argumentos de línea de comandos**

Primero, instala el sistema de aceleración del entrenamiento en tu entorno de lerobot:

```bash
pip install accelerate
```

A continuación, ejecuta el siguiente comando para iniciar el entrenamiento con varias GPU:

```bash
accelerate launch \
  --multi_gpu \
  --num_processes=2 \
  $(which lerobot-train) \
  --dataset.repo_id=${HF_USER}/my_dataset \
  --policy.type=act \
  --policy.repo_id=${HF_USER}/my_trained_policy \
  --output_dir=outputs/train/act_multi_gpu \
  --job_name=act_multi_gpu \
  --trackio.enable=true
```

Explicación de los parámetros clave:

- `--multi_gpu`: Activa el entrenamiento con varias GPU
- `--num_processes=2`: Número de GPU que se van a usar (normalmente coincide con el número de GPU)
- `--accelerator.mixed_precision=fp16`: Establece la precisión mixta en `lerobot-train` (`fp16` o `bf16`); el entrenamiento distribuido de modelos grandes también admite FSDP2/HSDP mediante `--parallelism.dp_shard` y `--parallelism.dp_replicate`

Ten en cuenta que **bf16 requiere compatibilidad de hardware** y no está disponible en todas las GPU.

| Tipo de precisión | Compatibilidad de hardware |
| -- | -- |
| fp16 | Compatible con casi todas las GPU NVIDIA |
| bf16 | Solo compatible con GPU más recientes (arquitectura Ampere y posteriores) |

Si tu GPU no admite bf16, elige fp16 en la configuración de accelerate o especifica fp16 explícitamente en la línea de comandos.

**Método dos: uso de un archivo de configuración de Accelerate (opcional)**

Si entrenas con varias GPU con frecuencia, puedes guardar la configuración de entrenamiento anterior para evitar introducirla repetidamente en la línea de comandos.

> **Consejo**: Si no entiendes esta sección o simplemente quieres empezar rápidamente,
> **puedes omitirla y usar el método uno (argumentos de línea de comandos).**

El propósito de `accelerate config` es:

**Guardar tu entorno de hardware (número de GPU, precisión mixta, etc.) en un archivo de configuración,
para que no tengas que introducir repetidamente estos parámetros cuando ejecutes `accelerate launch` en el futuro.**

No cambia ninguna lógica de entrenamiento de LeRobot; solo reduce la introducción repetitiva de parámetros.

Si solo **usas varias GPU ocasionalmente**, o es tu primer intento, **no hay ningún problema en no usarlo**.

---

Ejecuta:

```bash
accelerate config
```

Durante el proceso de configuración interactiva, para el caso habitual de varias GPU en una sola máquina, puedes seleccionar lo siguiente:

- Entorno de cómputo: Esta máquina
- Número de máquinas: 1
- Número de procesos: Número de GPU que se van a usar (normalmente coincide con el número de GPU)
- Identificadores de GPU que se van a usar: Pulsa Intro directamente (significa usar todas las GPU)
- Precisión mixta:
  - Preferiblemente fp16
  - Si confirmas que la GPU admite bf16, también puedes elegir bf16

Después de la configuración, puedes entrenar con:

```bash
accelerate launch $(which lerobot-train) \
  --dataset.repo_id=${HF_USER}/my_dataset \
  --policy.type=act \
  --policy.repo_id=${HF_USER}/my_trained_policy \
  --output_dir=outputs/train/act_multi_gpu \
  --job_name=act_multi_gpu \
  --trackio.enable=true
```

**Impacto del entrenamiento con múltiples GPU en los parámetros de entrenamiento y estrategias de ajuste**

LeRobot no ajusta automáticamente la tasa de aprendizaje ni los pasos de entrenamiento en función del número de GPU, para evitar cambiar el comportamiento del entrenamiento sin que el usuario lo sepa. Esto difiere de otros frameworks de entrenamiento distribuido de uso común.

Si quieres **ajustar los hiperparámetros para el entrenamiento con múltiples GPU**, debes hacerlo manualmente siguiendo estos pasos.

**Impacto en los pasos y estrategia de ajuste**

Dado que el uso de múltiples GPU aumenta el tamaño efectivo del lote (batch_size × num_gpus):

(Para entenderlo de forma intuitiva: si entrenar es como caminar, una GPU da un paso de un metro y dos GPU dan un paso de dos metros. Para recorrer la misma distancia (el total de datos aprendidos por el modelo), el entrenamiento con dos GPU debe reducir los pasos a la mitad. Del mismo modo, n GPU = 1/n).

Por lo tanto, al entrenar con múltiples GPU, debes reducir adecuadamente el número de pasos de entrenamiento.

Entrenamiento con una GPU:

- batch_size = 8
- steps = 100000

Entrenamiento con dos GPU (el tamaño efectivo del lote pasa a ser 16):

- batch_size, si sigue establecido en 8
- steps puede reducirse a 50000

```bash
accelerate launch --num_processes=2 $(which lerobot-train) \
  --batch_size=8 \
  --steps=50000 \
  --dataset.repo_id=lerobot/pusht \
  --policy.type=act
```

**Impacto en la tasa de aprendizaje y estrategia de ajuste**

Al usar múltiples GPU, cada actualización de paso utiliza más muestras.

Si quieres mantener la «velocidad de aprendizaje» del modelo similar a la de una sola GPU,
normalmente debes aumentar la tasa de aprendizaje en proporción al número de GPU.

- Nueva tasa de aprendizaje = tasa de aprendizaje con una GPU × número de GPU

Por ejemplo:

Si la tasa de aprendizaje con una GPU (optimizer.lr) es 1e-4,
al usar 2 GPU, puedes cambiarla a 2e-4:

```bash
accelerate launch --num_processes=2 $(which lerobot-train) \
  --optimizer.lr=2e-4 \
  --dataset.repo_id=lerobot/pusht \
  --policy.type=act
```

Nota:

Estas no son reglas obligatorias, sino buenas prácticas habituales.

Si no sabes cómo ajustarlos, también puedes:

- Mantener la tasa de aprendizaje sin cambios
- Mantener los pasos de entrenamiento sin cambios

Siempre que el proceso de entrenamiento sea estable, los resultados seguirán siendo utilizables.

Para obtener información sobre configuraciones avanzadas y resolución de problemas, consulta la documentación de [Accelerate](https://huggingface.co/docs/accelerate/index). Si quieres saber más sobre el entrenamiento con un gran número de GPU, consulta esta excelente guía: [Ultrascale Playbook](https://github.com/huggingface/ultrascale-playbook).
</TabItem>

<TabItem value="async-inference" label="Inferencia remota (opcional)">

Sin inferencia remota, LeRobot ejecuta la inferencia síncrona localmente: la política predice un bloque de acciones, lo ejecuta y espera la siguiente predicción. En modelos más grandes (como los VLA o los modelos de acción del mundo), esto introduce pausas perceptibles mientras se esperan nuevos bloques. LeRobot v0.7.0 elimina el módulo heredado `lerobot.async_inference` y el complemento `lerobot[async]`, y los sustituye por una arquitectura de inferencia remota basada en **Zenoh** (`lerobot[remote]` + `lerobot-policy-server` + `lerobot-rollout --inference.type=remote`). Esto permite que un ordenador ligero del robot controle los motores y las cámaras mientras un servidor GPU de alta capacidad de cómputo calcula los bloques de acciones de forma asíncrona.

Conceptos básicos:

- **Cliente (`lerobot-rollout --inference.type=remote`)**: Se conecta al brazo robótico y a las cámaras, envía observaciones (imágenes, estado del robot, etc.) al servidor de políticas y ejecuta fluidamente los bloques de acciones recibidos.
- **Servidor (`lerobot-policy-server`)**: Se ejecuta en una máquina equipada con GPU (estación de trabajo local, servidor LAN o equipo con GPU en la nube), carga el punto de control de la política y transmite los bloques de acciones predichos al cliente.
- **Bloque de acciones**: Una secuencia de comandos de acción del robot predicha por el servidor de políticas.

**Tres escenarios de despliegue de inferencia remota**

**1. Despliegue en una sola máquina**

El robot, las cámaras, el cliente y el servidor funcionan en la misma máquina utilizando el punto de conexión local predeterminado `tcp/127.0.0.1:7447`.

**2. Despliegue en LAN**

El robot y las cámaras se conectan a una máquina ligera mientras `lerobot-policy-server` se ejecuta en una estación de trabajo con GPU en la misma LAN. Configura la dirección de escucha del servidor en `server.yaml` y apunta el cliente a `--inference.endpoint=tcp/<LAN_IP_address>:7447`.

**3. Despliegue entre redes / en la nube**

El servidor de políticas se ejecuta en un equipo con GPU en la nube y el cliente se conecta mediante `tcp/<server_public_IP>:7447` (se recomienda usar una VPN o un túnel SSH).

> Nota de seguridad: Evita exponer los puertos de inferencia directamente a Internet; utiliza una VPN, un túnel SSH o restringe las reglas del grupo de seguridad a la IP de tu cliente.

**Inicio del despliegue de inferencia remota**

**Paso 1: Configuración del entorno**

Instala el complemento opcional `remote` tanto en el cliente como en el servidor (e instala en el servidor los complementos específicos del modelo, como `pi` o `smolvla`):

```bash
pip install -e ".[remote]"
```

**Paso 2: Configuración y comprobación de la red**

**1. Problemas con el proxy**

Si tu terminal tiene variables de entorno de proxy configuradas y se producen problemas de conexión, desactívalas temporalmente:

```bash
unset http_proxy https_proxy ftp_proxy all_proxy HTTP_PROXY HTTPS_PROXY FTP_PROXY ALL_PROXY
```

Nota: Este comando solo afecta a la sesión actual de la terminal.

**2. Permitir puertos en el cortafuegos / grupos de seguridad**

- Despliegue en una sola máquina: Normalmente se puede omitir.
- Despliegue en LAN: Permite el puerto de escucha de Zenoh (por defecto `7447`) en el servidor:

```bash
sudo ufw allow 7447/tcp
```

- Despliegue en la nube: Permite el puerto `7447` (o el puerto personalizado configurado en `server.yaml`) en el grupo de seguridad de la nube y restringe las IP de origen.

**3. Prueba de conexión**

- Despliegue en una sola máquina: Omite este paso.
- Despliegue en LAN / nube: Comprueba la conectividad desde el cliente hasta el puerto del servidor:

```bash
nc -vz <LAN_IP_address> 7447
```

```bash
nc -vz <server_public_IP> 7447
```

**Paso 3: Iniciar el servidor de políticas (`lerobot-policy-server`)**

Copia la plantilla de configuración oficial `server.yaml` y ajusta la ruta del modelo, el dispositivo, los FPS de las acciones y el punto de conexión de escucha de Zenoh según sea necesario (para despliegues en LAN o en la nube, establece la dirección de escucha en una IP accesible o en `0.0.0.0`):

```bash
cp examples/remote_inference/server.yaml server.yaml
```

Inicia el servidor de políticas (todos los campos YAML admiten sobrescrituras anidadas mediante la CLI):

```bash
lerobot-policy-server \
  --config_path=server.yaml \
  --model.repo_or_path=outputs/train/act_rebot_test/checkpoints/last/pretrained_model \
  --model.device=cuda \
  --execution.idle_timeout_s=10
```

Mantén esta terminal abierta y abre una nueva terminal para el cliente del robot.

**Paso 4: Iniciar el cliente del robot (`lerobot-rollout --inference.type=remote`)**

Ejecuta el comando en el ordenador del robot (usa `tcp/127.0.0.1:7447` para una sola máquina o `tcp/<server_IP>:7447` para LAN o nube; omite `--policy.path` al usar inferencia remota):

```bash
lerobot-rollout \
  --inference.type=remote \
  --inference.endpoint=tcp/127.0.0.1:7447 \
  --inference.mode=chunk \
  --inference.chunk_merge=aligned \
  --robot.type=seeed_b601_rs_follower \
  --robot.port=can0 \
  --robot.can_adapter=socketcan \
  --robot.id=follower1 \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \
  --fps=30 \
  --task="Put lego brick into the transparent box" \
  --display_data=false
```

Explicación de los parámetros clave:

- `--inference.type=remote`: Activa la inferencia remota mediante `lerobot-policy-server`.
- `--inference.endpoint`: Punto de conexión Zenoh del servidor de políticas (`tcp/127.0.0.1:7447` localmente o `tcp/<server_IP>:7447` a través de LAN o la nube).
- `--inference.mode=chunk`: Recibe y ejecuta bloques de acciones del servidor.
- `--inference.chunk_merge=aligned`: Alinea y combina suavemente los bloques de acciones superpuestos.
- `--fps`: Frecuencia del bucle de control del cliente (debe coincidir con los FPS del conjunto de datos y con `execution.action_fps` en `server.yaml`).

**Paso 5: Ajustar los parámetros según el comportamiento del robot**

El equilibrio clave en la inferencia remota consiste en garantizar que el servidor genere bloques de acciones al menos tan rápido como el cliente los consume. Si el movimiento presenta interrupciones, comprueba la latencia de la red, optimiza la inferencia en el servidor (por ejemplo, GPU / `bfloat16`) o ajusta `--inference.chunk_merge` y `--fps`.

</TabItem>
</Tabs>

## Preguntas frecuentes

- Si sigues el tutorial de esta documentación, clona con git el repositorio de GitHub recomendado `https://github.com/Seeed-Projects/lerobot.git`. El repositorio recomendado en esta documentación es una versión estable verificada; el repositorio oficial de LeRobot se actualiza continuamente a la versión más reciente, lo que puede causar problemas imprevistos, como versiones diferentes de conjuntos de datos, comandos distintos, etc.

- Si encuentras:

  ```bash
  Could not connect on port "/dev/ttyUSB0" or "/dev/ttyACM0"
  ```

  Y puedes ver que el dispositivo existe al ejecutar `ls /dev/ttyUSB*` o `ls /dev/ttyACM*`, significa que olvidaste conceder permisos al puerto serie. Introduce `sudo chmod 666 /dev/ttyUSB* /dev/ttyACM*` en la terminal para solucionarlo.

- Si encuentras:

  ```bash
  No valid stream found in input file. Is -1 of the desired media type?
  ```

  Instala ffmpeg 7.1.1 mediante `conda install ffmpeg=7.1.1 -c conda-forge`.

- Entrenar ACT con 50 conjuntos de datos tarda aproximadamente 6 horas en un portátil con una RTX 3060 (8 GB), y unas 2-3 horas en ordenadores con GPU RTX 4090 o A100.

- Durante la recopilación de datos, asegúrate de que la posición y el ángulo de la cámara, así como la iluminación ambiental, sean estables. Reduce la cantidad de elementos inestables del fondo y de peatones captados por la cámara, ya que los cambios excesivos en el entorno de despliegue pueden impedir que el brazo robótico agarre correctamente.

- Para el comando de recopilación de datos, asegúrate de configurar el parámetro `num-episodes` para recopilar suficientes datos. No lo pauses manualmente a mitad del proceso, ya que la media y la varianza de los datos, necesarias para el entrenamiento, solo se calculan una vez finalizada la recopilación.

- Si el programa indica que no puede leer los datos de imagen de la cámara USB, asegúrate de que la cámara USB no esté conectada a través de un concentrador. La cámara USB debe estar conectada directamente al dispositivo para garantizar una transmisión rápida de imágenes.

:::tip
Si encuentras problemas de software o de dependencias del entorno que no puedes resolver, además de consultar la sección de preguntas frecuentes al final de este tutorial, informa del problema lo antes posible en la [plataforma LeRobot](https://github.com/huggingface/lerobot) o en el [canal de Discord de LeRobot](https://discord.gg/8TnwDdjFGU).
:::

## Referencias

Wiki en inglés de Seeed Studio: [Cómo usar el brazo robótico SO100Arm en Lerobot](https://wiki.seeedstudio.com/es/lerobot_so100m/)

Proyecto TheRobotStudio: [SO-ARM10x](https://github.com/TheRobotStudio/SO-ARM100)

Proyecto Huggingface: [LeRobot](https://github.com/huggingface/lerobot/tree/main)

Dnsty: [Jetson Containers](https://github.com/dusty-nv/jetson-containers/tree/master/packages/robots/lerobot)

[Jetson AI Lab](https://www.jetson-ai-lab.com/lerobot.html)

[Diffusion Policy](https://diffusion-policy.cs.columbia.edu/)

[ACT o ALOHA](https://tonyzhaozh.github.io/aloha/)

[TDMPC](https://www.nicklashansen.com/td-mpc/)

[VQ-BeT](https://sjlee.cc/vq-bet/)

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
