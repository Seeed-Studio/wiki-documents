---
description: "Configura Seeed SO-101 con LeRobot, desde el montaje y la calibración hasta la teleoperación, la recopilación de datos y el entrenamiento. La guía también cubre los pasos aplicables al SO-100."
title: "Primeros pasos con Seeed SO-101 en LeRobot"
keywords: ["Seeed SO-101","LeRobot SO-101","Lerobot","Huggingface","Brazo","Robótica"]
image: https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp
slug: /lerobot_so100m_new
aliases:
  - /lerobot_so100m
sku: 114993666,114993667,114993668,101090144
last_update:
  date: 3/11/2026
  author: ZhangJiaQuan
createdAt: '2025-06-05'
updatedAt: '2026-11-23'
translation:
  skip: [zh-CN]
url: https://wiki.seeedstudio.com/es/lerobot_so100m_new/
---

import '/src/css/rebot-wiki-style.css';
import So101CommunityShowcase from '@site/src/components/robotics/So101CommunityShowcase';
import '/src/css/soarm101-pinocchio-style.css';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';

# Primeros pasos con Seeed SO-101 en LeRobot (también cubre SO-100)

<div className="sensecraft-banner soarm-sensecraft">
  <div className="sensecraft-banner__copy">
    <span className="sensecraft-banner__badge">⚡ Sin código · Sin configuración del entorno</span>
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
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp" alt="SO-ARM100 and SO-ARM101 robotic arm kits" />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/SO-101-Assembled-Kit-Pro-p-6691.html" target="_blank" rel="noopener noreferrer">
    <span>Consigue uno ahora</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

<p align="center">
    <img src="https://img.shields.io/badge/Python-3.10+-blue.svg" alt="Python Version" />
    <img src="https://img.shields.io/badge/Platform-Ubuntu%20%7C%20Jetson-orange.svg" alt="Platform" />
    <img src="https://img.shields.io/badge/Framework-LeRobot-yellow.svg" alt="Framework" />
</p>

<p align="center">
  <strong>Brazo de código abierto y bajo coste · Ecosistema LeRobot · Aprendizaje por imitación · Despliegue en robots reales</strong>
</p>

Esta wiki te guía por el flujo de trabajo completo de SO-ARM100 / SO-ARM101 en LeRobot: configuración del hardware y de los servomotores, calibración del brazo, teleoperación, integración de cámaras, grabación de conjuntos de datos, visualización, reproducción, entrenamiento y evaluación de políticas, y consejos de despliegue.

<GitHubStarButton owner="Seeed-Projects" repo="lerobot" />

:::caution Advertencia de seguridad: despeja el espacio de trabajo antes de ejecutar programas de movimiento
Antes de ejecutar cualquier programa que pueda mover el brazo robótico, retira los objetos de valor, objetos frágiles, herramientas, cables y objetos ajenos en un radio de 1 metro del espacio de trabajo. Durante la depuración y el funcionamiento, mantén a las personas alejadas del alcance de movimiento del brazo.

- No toques las articulaciones, los motores, los eslabones, la pinza ni las herramientas del extremo después de encender el brazo.
- Antes de configurar los servomotores, calibrar, teleoperar, grabar conjuntos de datos, reproducir o evaluar políticas, asegúrate de que el brazo esté firmemente sujeto.
- Mantén una distancia de seguridad de al menos 1 metro y asegúrate de que las personas cercanas sepan que el brazo puede moverse repentinamente.
- Si se producen movimientos anómalos, ruidos, sacudidas, cables sueltos, mal contacto de alimentación o pérdida de comunicación, detén el programa inmediatamente y desconecta la alimentación antes de inspeccionar.
- Desconecta la alimentación antes de conectar o desconectar cables de servomotores, cables USB, conectores de alimentación o cables de la placa de control de motores.
:::

<div className="rebot-page soarm-guide">

## Ruta de aprendizaje recomendada

Si configuras SO-ARM10x por primera vez, completa la preparación del hardware, la configuración del entorno y la calibración antes de pasar a la teleoperación, las cámaras, los conjuntos de datos, el entrenamiento y la evaluación.

<div className="rebot-step-flow soarm-learning-path">
<div className="soarm-pino-step-header">
  Tu ruta desde la configuración hasta el despliegue
</div>

<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4><a href="#overview">Conoce el kit</a></h4>
<p className="rebot-step-label">Preparación</p>
<p>Comprueba la versión de SO-ARM100 / SO-ARM101, el tipo de motor, el voltaje y la lista de materiales.</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4><a href="#install-lerobot">Instala LeRobot</a></h4>
<p className="rebot-step-label">Entorno</p>
<p>Configura Miniforge, el repositorio de LeRobot verificado por Seeed, ffmpeg, PyTorch y las dependencias de las cámaras.</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4><a href="#setup-motors-assembly">Configura los motores y realiza el montaje</a></h4>
<p className="rebot-step-label">Hardware</p>
<p>Configura los ID y las velocidades en baudios de los servomotores y, a continuación, monta los brazos líder y seguidor.</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">
<h4><a href="#calibration">Calibra y teleopera</a></h4>
<p className="rebot-step-label">Control</p>
<p>Calibra ambos brazos y comprueba que la cadena de control del líder al seguidor sea estable.</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">5</span>
<div className="rebot-step-content">
<h4><a href="#camera">Añade cámaras y graba datos</a></h4>
<p className="rebot-step-label">Datos</p>
<p>Conecta cámaras OpenCV, RealSense u Orbbec y graba episodios limpios y reproducibles.</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">6</span>
<div className="rebot-step-content">
<h4><a href="#training">Entrena y evalúa políticas</a></h4>
<p className="rebot-step-label">IA</p>
<p>Empieza con ACT y después explora SmolVLA, Pi0, Pi0.5, GR00T, PEFT y la inferencia asíncrona.</p>
</div>
</section>
</div>

## Descripción general

<section id="overview" className="section-card">
  <div className="section-title">
    <span>Descripción general</span>
    <h2>Introducción al proyecto</h2>
    <p>SO-ARM10x combina un brazo robótico de código abierto y bajo coste con el ecosistema LeRobot para la recopilación de datos, el aprendizaje por imitación y el despliegue en robots reales.</p>
  </div>

:::tip
Esta guía sigue la configuración de LeRobot verificada por Seeed. Antes de usar una versión más reciente, consulta los [requisitos de dependencias](https://github.com/Seeed-Projects/lerobot/blob/main/pyproject.toml).
:::

:::caution
Seeed Studio es responsable de la calidad del hardware del kit. El tutorial de software sigue la documentación oficial de LeRobot lo más fielmente posible. Si encuentras problemas de software o dependencias sin resolver, consulta las preguntas frecuentes al final de esta página y notifica los problemas en el [repositorio de LeRobot en GitHub](https://github.com/huggingface/lerobot) o en el [canal de LeRobot en Discord](https://discord.gg/8TnwDdjFGU).
:::

</section>

## Guía de impresión 3D

<section id="3d-printing" className="section-card">
  <div className="section-title">
    <span>Impresión 3D</span>
    <h2>Guía de impresión 3D</h2>
    <p>Configuración de impresión y descarga del archivo STL para la versión del brazo en kit.</p>
  </div>

<details className="rebot-demo-details">
<summary>Ver la configuración de impresión y la descarga</summary>

**Configuración de impresión recomendada** (probada en impresoras FDM comunes):

- Material: PLA+
- Boquilla / altura de capa: boquilla de 0,4 mm con altura de capa de 0,2 mm, o boquilla de 0,6 mm con altura de capa de 0,4 mm
- Relleno: 15%
- Soportes: en todas partes, ignorando pendientes superiores a 45°; sin soportes en los orificios horizontales para tornillos

**Descarga e impresión:**

Todas las piezas del líder y del seguidor están agrupadas en un único archivo STL, ya orientadas para minimizar los soportes; solo tienes que descargarlo e imprimirlo:

[Descargar el archivo de impresión de SO-ARM101 (soarm101.stl)](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/soarm101.stl)

**Opcional:** imprime una pinza blanda (dedos de TPU) o el inserto del soporte de la cámara; los archivos están en el repositorio [soarm_soft_gripper](https://github.com/xiehuangbao888/soarm_soft_gripper.git).

</details>

</section>

## Entorno inicial del sistema

<section id="environment" className="section-card">
  <div className="section-title">
    <span>Entorno</span>
    <h2>Entorno inicial del sistema</h2>
    <p>Comprueba los requisitos de Ubuntu, Jetson, CUDA, Python, PyTorch y Torchvision antes de la instalación.</p>
  </div>

**Para Ubuntu x86:**

- Ubuntu 22.04
- CUDA 12+
- Python 3.12
- Torch 2.6+

**Para Jetson Orin:**

- Jetson JetPack 6.0 y 6.1; JetPack 6.2 aún no es compatible
- Python 3.12
- Torch 2.3+

</section>

## Instalar LeRobot

<section id="install-lerobot" className="section-card">
  <div className="section-title">
    <span>Paso 1</span>
    <h2>Instalar LeRobot</h2>
    <p>Instala Miniforge, el repositorio de LeRobot verificado por Seeed, ffmpeg, PyTorch y las dependencias específicas del hardware.</p>
  </div>

Los entornos como pytorch y torchvision deben instalarse según tu versión de CUDA.

<Tabs defaultValue="Jetson">

<TabItem value="Jetson" label="Jetson">
<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>Instalar Miniforge</h4>
<p className="rebot-step-label">Paso 1</p>

<CodeBlock language="bash">
{`wget https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-Linux-aarch64.sh
chmod +x Miniforge3-Linux-aarch64.sh
./Miniforge3-Linux-aarch64.sh
# Follow the prompts by entering 'yes' or pressing Enter. Once the installation is complete:
source ~/.bashrc`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4>Crea y activa el entorno de conda</h4>
<p className="rebot-step-label">Paso 2</p>

<CodeBlock language="bash">
{`conda create -y -n lerobot python=3.12 && conda activate lerobot`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4>Clona el repositorio de LeRobot</h4>
<p className="rebot-step-label">Paso 3</p>

<CodeBlock language="bash">
{`git clone https://github.com/Seeed-Projects/lerobot.git ~/lerobot`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">
<h4>Instala ffmpeg</h4>
<p className="rebot-step-label">Paso 4</p>

<CodeBlock language="bash">
{`conda install ffmpeg -c conda-forge`}
</CodeBlock>

:::tip
Esto suele instalar ffmpeg 7.X para tu plataforma, compilado con el codificador libsvtav1. Si libsvtav1 no es compatible (comprueba los codificadores compatibles con `ffmpeg -encoders`), puedes:

- [En cualquier plataforma] Instalar explícitamente ffmpeg 7.X mediante:

<CodeBlock language="bash">
{`conda install ffmpeg=7.1.1 -c conda-forge`}
</CodeBlock>

- [Solo en Linux] Instalar las dependencias de compilación de ffmpeg y compilar ffmpeg desde el código fuente con libsvtav1, y asegurarte de usar el binario de ffmpeg correspondiente a tu instalación mediante `which ffmpeg`.

Si encuentras un error como este, también puedes usar este comando.

<div className="image-frame">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/lekiwi/No valid stream.png" alt="No valid stream error" />
</div>

:::

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">5</span>
<div className="rebot-step-content">
<h4>Instala LeRobot y las dependencias de los motores</h4>
<p className="rebot-step-label">Paso 5</p>

<CodeBlock language="bash">
{`cd ~/lerobot && python -m pip install -e ".[feetech,core_scripts,training]"`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">6</span>
<div className="rebot-step-content">
<h4>Instala las dependencias de Jetson</h4>
<p className="rebot-step-label">Paso 6</p>

Para dispositivos Jetson con JetPack 6.0 y 6.1 (asegúrate de instalar [Pytorch-gpu y Torchvision](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners/tree/main/3-Basic-Tools-and-Getting-Started/3.5-Pytorch) del paso 5 antes de ejecutar este paso):

<CodeBlock language="bash">
{`conda install -y -c conda-forge "opencv>=4.10.0.84"  # Install OpenCV and other dependencies through conda, this step is only for Jetson JetPack 6.0 and 6.1
conda remove opencv   # Uninstall OpenCV
pip3 install opencv-python==4.10.0.84  # Then install opencv-python via pip3
conda install -y -c conda-forge ffmpeg
python -m pip check`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">7</span>
<div className="rebot-step-content">
<h4>Comprueba PyTorch y Torchvision</h4>
<p className="rebot-step-label">Paso 7</p>

Dado que la instalación del entorno lerobot mediante pip desinstala las versiones originales de Pytorch y Torchvision e instala sus versiones para CPU, debes realizar una comprobación en Python.

<CodeBlock language="python">
{`python   # Command to start Python in the terminal
import torch
print(torch.cuda.is_available())
exit()   # Exit Python`}
</CodeBlock>

Si el resultado mostrado es `False`, el entorno actual utiliza la versión de PyTorch para CPU. Si necesitas PyTorch y Torchvision con soporte para GPU en Jetson, instálalos siguiendo [este tutorial](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners/blob/main/3-Basic-Tools-and-Getting-Started/3.3-Pytorch-and-Tensorflow/README.md#installing-pytorch-on-recomputer-nvidia-jetson). Para entornos que requieren entrenamiento o inferencia con GPU, el resultado final de la comprobación debe ser `True`.

</div>
</section>
</div>

</TabItem>

<TabItem value="X86" label="X86 Ubuntu 22.04">
<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>Instala Miniforge</h4>
<p className="rebot-step-label">Paso 1</p>

<CodeBlock language="bash">
{`wget https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-Linux-x86_64.sh
chmod +x Miniforge3-Linux-x86_64.sh
./Miniforge3-Linux-x86_64.sh
# Once the installation is complete:
source ~/.bashrc
# Initialize all shells
conda init --all`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4>Crea y activa el entorno de conda</h4>
<p className="rebot-step-label">Paso 2</p>

<CodeBlock language="bash">
{`conda create -y -n lerobot python=3.12 && conda activate lerobot`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4>Clona el repositorio de LeRobot</h4>
<p className="rebot-step-label">Paso 3</p>

<CodeBlock language="bash">
{`git clone https://github.com/Seeed-Projects/lerobot.git ~/lerobot`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">
<h4>Instala ffmpeg</h4>
<p className="rebot-step-label">Paso 4</p>

<CodeBlock language="bash">
{`conda install ffmpeg -c conda-forge`}
</CodeBlock>

:::tip
Esto suele instalar ffmpeg 7.X para tu plataforma, compilado con el codificador libsvtav1. Si libsvtav1 no es compatible (comprueba los codificadores compatibles con `ffmpeg -encoders`), puedes:

- [En cualquier plataforma] Instalar explícitamente ffmpeg 7.X mediante:

<CodeBlock language="bash">
{`conda install ffmpeg=7.1.1 -c conda-forge`}
</CodeBlock>

- [Solo en Linux] Instalar las dependencias de compilación de ffmpeg y compilar ffmpeg desde el código fuente con libsvtav1, y asegurarte de usar el binario de ffmpeg correspondiente a tu instalación mediante `which ffmpeg`.

Si encuentras un error como este, también puedes usar este comando.

<div className="image-frame">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/lekiwi/No valid stream.png" alt="No valid stream error" />
</div>

:::

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">5</span>
<div className="rebot-step-content">
<h4>Instala LeRobot y las dependencias de los motores</h4>
<p className="rebot-step-label">Paso 5</p>

:::tip
En una máquina virtual Ubuntu 22.04 recién configurada, especialmente con una instalación mínima, es posible que `gcc` y otras herramientas de compilación de C no estén instaladas de forma predeterminada. En ese caso, la instalación de LeRobot con las dependencias de feetech puede fallar porque no se puede compilar el paquete de Python `evdev`.

Instala primero las herramientas básicas de compilación:

<CodeBlock language="bash">
{`sudo apt update
sudo apt install build-essential`}
</CodeBlock>

Después de la instalación, vuelve a ejecutar el comando de instalación de LeRobot.
:::

<CodeBlock language="bash">
{`cd ~/lerobot && python -m pip install -e ".[feetech,core_scripts,training]"`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">6</span>
<div className="rebot-step-content">
<h4>Comprueba PyTorch y Torchvision</h4>
<p className="rebot-step-label">Paso 6</p>

Dado que la instalación del entorno lerobot mediante pip desinstala las versiones originales de Pytorch y Torchvision e instala sus versiones para CPU, debes realizar una comprobación en Python.

<CodeBlock language="python">
{`python   # Command to start Python in the terminal
import torch
print(torch.cuda.is_available())
exit()   # Exit Python`}
</CodeBlock>

Si el resultado mostrado es `False`, el entorno actual utiliza la versión de PyTorch para CPU. Si necesitas entrenamiento o inferencia con GPU, instala las versiones de Pytorch y Torchvision que correspondan a tu versión de CUDA siguiendo la [guía oficial de PyTorch](https://pytorch.org/index.html). Para entornos con una GPU NVIDIA que requieren aceleración por GPU, el resultado final de la comprobación debe ser `True`.

:::tip

Nota: Las GPU NVIDIA de la serie RTX 50 requieren la versión preliminar de CUDA 12.8 o superior.

El comando de descarga es el siguiente:

<CodeBlock language="bash">
{`pip install --pre torch torchvision torchaudio --index-url https://download.pytorch.org/whl/nightly/cu128`}
</CodeBlock>

:::

</div>
</section>
</div>

</TabItem>

</Tabs>

</section>

## Configura los motores y ensambla el brazo

<section id="setup-motors-assembly" className="section-card">
  <div className="section-title">
    <span>Paso 2</span>
    <h2>Configura los motores y ensambla el brazo</h2>
    <p>Configura los ID y las velocidades en baudios de los servomotores, comprueba el cableado y la alimentación, y luego ensambla los brazos líder y seguidor.</p>
  </div>

:::tip
¿Utilizas un SO-ARM101 preensamblado? Omite el ensamblaje de los motores y pasa directamente a la [sección de calibración del brazo](#calibración).
:::
<details className="rebot-demo-details">

<summary> Para la versión en kit, sigue los pasos a continuación </summary>

El proceso de calibración e inicialización de los servomotores del SO-ARM101 es el mismo que el del SO-ARM100, tanto en el método como en el código. Sin embargo, ten en cuenta que las relaciones de transmisión de las tres primeras articulaciones del brazo líder SO-ARM101 difieren de las del SO-ARM100, por lo que es importante distinguirlas y calibrarlas cuidadosamente.

Para configurar los motores, asigna un adaptador de bus para servomotores y 6 motores al brazo líder y, de igual manera, el otro adaptador de bus y 6 motores al brazo seguidor. Es conveniente etiquetarlos e indicar en cada motor si corresponde al seguidor F o al líder L, así como su ID del 1 al 6. Usamos **F1–F6** para representar las articulaciones 1 a 6 del **brazo seguidor** y **L1–L6** para representar las articulaciones 1 a 6 del **brazo líder**. Los detalles correspondientes al modelo de servomotor, la asignación de articulaciones y la relación de transmisión son los siguientes:

<div className="wiki-responsive-table" role="group" aria-label="Servo Model, Gear Ratio, Corresponding Joints" tabIndex={0}>

| Modelo de servo                            | Relación de transmisión | Articulaciones correspondientes         |
|----------------------------------------|------------|------------------------------|
| ST-3215-C044(7.4V)                            | 1:191      | L1                           |
| ST-3215-C001(7.4V)                       | 1:345      | L2                           |
| ST-3215-C044(7.4V)                           | 1:191      | L3                           |
| ST-3215-C046(7.4V)                           | 1:147      | L4–L6                        |
| ST-3215-C001(7.4V) / C018(12V) / C047(12V)             | 1:345      | F1–F6                        |

</div>

:::danger
En la versión de SO-ARM de DAMO Academy, tanto el brazo líder como el brazo seguidor utilizan una **fuente de alimentación de 5 V**.
:::

:::danger
Ahora debes conectar la fuente de alimentación de 5 V o 12 V al bus de motores. Usa 5 V para los motores STS3215 de 7,4 V y 12 V para los motores STS3215 de 12 V. Ten en cuenta que el brazo líder siempre utiliza motores de 7,4 V, así que asegúrate de conectar la fuente de alimentación correcta si tienes motores de 12 V y de 7,4 V; de lo contrario, ¡podrías quemarlos! Ahora conecta el bus de motores a tu ordenador mediante USB. Ten en cuenta que el USB no suministra energía y que tanto la fuente de alimentación como el USB deben estar conectados.
:::

<div className="image-frame">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/all_motos.png" alt="SO-ARM101 leader and follower servos labeled L1 to L6 and F1 to F6 with gear ratios" />
</div>

***A continuación se indican los pasos de calibración mediante código; calibra los servos siguiendo el cableado de referencia de la imagen anterior***

Busca los puertos USB asociados a tus brazos
Para encontrar los puertos correctos de cada brazo, ejecuta el script de utilidad dos veces:

<CodeBlock language="bash">
{`lerobot-find-port`}
</CodeBlock>

Ejemplo de salida:

<CodeBlock language="bash">
{`Finding all available ports for the MotorBus.
['/dev/ttyACM0', '/dev/ttyACM1']
Remove the usb cable from your MotorsBus and press Enter when done.

[...Disconnect corresponding leader or follower arm and press Enter...]

The port of this MotorsBus is /dev/ttyACM1
Reconnect the USB cable.`}
</CodeBlock>

:::tip
Recuerda desconectar el USB; de lo contrario, no se detectará la interfaz.
:::

Ejemplo de salida al identificar el puerto del brazo seguidor (por ejemplo, `/dev/tty.usbmodem575E0031751` en Mac, o posiblemente `/dev/ttyACM0` en Linux):

Ejemplo de salida al identificar el puerto del brazo líder (por ejemplo, `/dev/tty.usbmodem575E0032081`, o posiblemente `/dev/ttyACM1` en Linux):

Es posible que debas conceder acceso a los puertos USB ejecutando:

<CodeBlock language="bash">
{`sudo chmod 666 /dev/ttyACM0
sudo chmod 666 /dev/ttyACM1`}
</CodeBlock>

:::tip

Al conectar los brazos, el primer dispositivo conectado se asignará a ttyACM0 (brazo esclavo/seguidor) y el segundo dispositivo conectado se asignará a ttyACM1 (brazo maestro/líder).

:::

**Configura tus motores**

**Imágenes de referencia para la calibración de los servos del brazo líder**

<div className="wiki-responsive-table" role="group" aria-label="Leader Arm Joint 6 Calibration, Leader Arm Joint 5 Calibration, Leader Arm Joint 4 Calibration, Leader Arm Joint 3 Calibration, Leader Arm Joint 2 Calibration, Leader Arm Joint 1 Calibration" tabIndex={0}>

| **Calibración de la articulación 6 del brazo líder** | **Calibración de la articulación 5 del brazo líder** | **Calibración de la articulación 4 del brazo líder** | **Calibración de la articulación 3 del brazo líder** | **Calibración de la articulación 2 del brazo líder** | **Calibración de la articulación 1 del brazo líder** |
|:---------:|:---------:|:---------:|:---------:|:---------:|:---------:|
| ![Servo L6 del brazo líder SO-ARM101 conectado al adaptador del bus de motores](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_L6.jpg) | ![Servo L5 del brazo líder SO-ARM101 conectado al adaptador del bus de motores](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_L5.jpg) | ![Servo L4 del brazo líder SO-ARM101 conectado al adaptador del bus de motores](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_L4.jpg) |![Servo L3 del brazo líder SO-ARM101 conectado al adaptador del bus de motores](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_L3.jpg) |![Servo L2 del brazo líder SO-ARM101 conectado al adaptador del bus de motores](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_L2.jpg) |![Servo L1 del brazo líder SO-ARM101 conectado al adaptador del bus de motores](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_L1.jpg) |

</div>

**Imágenes de referencia para la calibración de los servos del brazo seguidor**

<div className="wiki-responsive-table" role="group" aria-label="Follower Arm Joint 6 Calibration, Follower Arm Joint 5 Calibration, Follower Arm Joint 4 Calibration, Follower Arm Joint 3 Calibration, Follower Arm Joint 2 Calibration, Follower Arm Joint 1 Calibration" tabIndex={0}>

| **Calibración de la articulación 6 del brazo seguidor** | **Calibración de la articulación 5 del brazo seguidor** | **Calibración de la articulación 4 del brazo seguidor** | **Calibración de la articulación 3 del brazo seguidor** | **Calibración de la articulación 2 del brazo seguidor** | **Calibración de la articulación 1 del brazo seguidor** |
|:---------:|:---------:|:---------:|:---------:|:---------:|:---------:|
| ![Servo F6 del brazo seguidor SO-ARM101 conectado al adaptador del bus de motores](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_F6.jpg) | ![Servo F5 del brazo seguidor SO-ARM101 conectado al adaptador del bus de motores](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_F5.jpg) | ![Servo F4 del brazo seguidor SO-ARM101 conectado al adaptador del bus de motores](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_F4.jpg) |![Servo F3 del brazo seguidor SO-ARM101 conectado al adaptador del bus de motores](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_F3.jpg) |![Servo F2 del brazo seguidor SO-ARM101 conectado al adaptador del bus de motores](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_F2.jpg) |![Servo F1 del brazo seguidor SO-ARM101 conectado al adaptador del bus de motores](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_F1.jpg) |

</div>

:::tip
Una vez más, asegúrate de que los identificadores de las articulaciones de los servos y las relaciones de transmisión correspondan exactamente a los del SO-ARM101.
:::

**Calibra los servos del brazo seguidor**

Conecta el cable USB de tu ordenador y la fuente de alimentación a la placa controladora del brazo seguidor. A continuación, ejecuta el siguiente comando.

<CodeBlock language="bash">
{`lerobot-setup-motors \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0  # <- paste here the port found at previous step`}
</CodeBlock>

Deberías ver la siguiente instrucción.

<CodeBlock language="bash">
{`Connect the controller board to the 'gripper' motor only and press enter.`}
</CodeBlock>

Como se indica, conecta el motor de la pinza. Asegúrate de que sea el único motor conectado a la placa y de que el propio motor aún no esté conectado en cadena a ningún otro motor. Al pulsar [Enter], el script establecerá automáticamente el identificador y la velocidad en baudios de ese motor.

A continuación, deberías ver el siguiente mensaje:

<CodeBlock language="bash">
{`'gripper' motor id set to 6`}
</CodeBlock>

Seguido de la siguiente instrucción:

<CodeBlock language="bash">
{`Connect the controller board to the 'wrist_roll' motor only and press enter.`}
</CodeBlock>

Puedes desconectar el cable de 3 pines de la placa controladora, pero puedes dejar el otro extremo conectado al motor de la pinza, ya que estará en el lugar correcto. Ahora conecta otro cable de 3 pines al motor de rotación de la muñeca y conéctalo a la placa controladora. Al igual que con el motor anterior, asegúrate de que sea el único motor conectado a la placa y de que el propio motor no esté conectado a ningún otro.

:::caution
Repite la operación para cada motor según las instrucciones.
:::

:::tip
Comprueba el cableado en cada paso antes de pulsar Enter. Por ejemplo, el cable de alimentación podría desconectarse mientras manipulas la placa.
:::

Cuando termines, el script finalizará y los motores estarán listos para usarse. Ahora puedes conectar el cable de 3 pines de cada motor al siguiente y el cable del primer motor (el de giro del hombro con id=1) a la placa controladora, que ya puede fijarse a la base del brazo.

**Calibra los servos del brazo líder**

Sigue los mismos pasos para el brazo líder.

<CodeBlock language="bash">
{`lerobot-setup-motors \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM0  # <- paste here the port found at previous step`}
</CodeBlock>

**Montaje**

<div className="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/hbW6eFYkHTg?si=jKdpTyI8wRC-iHxO" title="youtube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

:::tip

- El proceso de montaje de los dos brazos del SO-ARM101 es el mismo que el del SO-ARM100. Las únicas diferencias son la incorporación de clips para cables en el SO-ARM101 y las distintas relaciones de transmisión de los servos de las articulaciones del brazo líder. Por tanto, tanto el SO100 como el SO101 pueden montarse siguiendo las indicaciones siguientes.
- Antes del montaje, comprueba de nuevo el modelo del motor, la relación de transmisión y la tensión de alimentación. Si compraste el SO101, consulta la tabla anterior de modelos de servos y correspondencia de articulaciones para distinguir de F1 a F6 y de L1 a L6.

:::

**Monta el brazo líder**

<div className="wiki-responsive-table" role="group" aria-label="Step 1, Step 2, Step 3, Step 4, Step 5, Step 6" tabIndex={0}>

| **Paso 1** | **Paso 2** | **Paso 3** | **Paso 4** | **Paso 5** | **Paso 6** |
|:---------:|:---------:|:---------:|:---------:|:---------:|:---------:|
| ![Paso 1 del montaje del brazo líder SO-ARM101, que muestra un servo fijado al soporte impreso en 3D](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L1.jpg) | ![Paso 2 del montaje del brazo líder SO-ARM101, que muestra el recorrido del cable del servo a través del soporte](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L2.jpg) | ![fig3](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L3.jpg) |![fig4](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L4.jpg) |![fig5](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L5.jpg) |![fig6](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L6.jpg) |
| **Paso 7** | **Paso 8** | **Paso 9** | **Paso 10** | **Paso 11** | **Paso 12** |
| ![fig1](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L7.jpg) | ![fig2](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L8.jpg) | ![fig3](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L9.jpg) |![fig4](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L10.jpg) |![fig5](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L11.jpg) |![fig6](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L12.jpg) |
| **Paso 13** | **Paso 14** | **Paso 15** | **Paso 16** | **Paso 17** | **Paso 18** |
| ![fig1](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L13.jpg) | ![fig2](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L14.jpg) | ![fig3](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L15.jpg) |![fig4](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L16.jpg) |![fig5](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L18.jpg) |![fig6](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L21.jpg) |
| **Paso 19** | **Paso 20** |
| ![fig1](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L22.jpg) | ![fig2](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L23.jpg) |

</div>

**Montaje del brazo seguidor**

:::tip

- Los pasos para montar el brazo seguidor son, en general, los mismos que para el brazo líder. La única diferencia está en el método de instalación del efector final (pinza y mango) después del paso 12.

:::

<div className="wiki-responsive-table" role="group" aria-label="Step 1, Step 2, Step 3, Step 4, Step 5, Step 6" tabIndex={0}>

| **Paso 1** | **Paso 2** | **Paso 3** | **Paso 4** | **Paso 5** | **Paso 6** |
|:---------:|:---------:|:---------:|:---------:|:---------:|:---------:|
| ![fig1](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F1.jpg) | ![fig2](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F2.jpg) | ![fig3](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F3.jpg) |![fig4](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F3.5.jpg) |![fig5](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F4.jpg) |![fig6](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F5.jpg) |
| **Paso 7** | **Paso 8** | **Paso 9** | **Paso 10** | **Paso 11** | **Paso 12** |
| ![fig1](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F6.jpg) | ![fig2](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F7.jpg) | ![fig3](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F8.jpg) |![fig4](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F9.jpg) |![fig5](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F11.jpg) |![fig6](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F12.jpg) |
| **Paso 13** | **Paso 14** | **Paso 15** | **Paso 16** | **Paso 17** |
| ![fig1](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F13.jpg) | ![fig2](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F14.jpg) | ![fig3](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F15.jpg) |![fig4](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F16.jpg) |![fig5](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F17.jpg) |

</div>

</details>

</section>

## Calibrar el brazo robótico

<section id="calibration" className="section-card">
  <div className="section-title">
    <span>Paso 3</span>
    <h2>Calibrar el brazo robótico</h2>
    <p>Calibra los brazos seguidor y líder para que sus posiciones físicas coincidan con su estado en el software.</p>
  </div>

**Antes de comenzar:** Retira los objetos de valor y aleja a las personas ajenas a la tarea en un radio de 1 metro del espacio de trabajo. Comprueba que el brazo esté firmemente montado y que la alimentación y los cables estén conectados correctamente.

El código de SO100 y SO101 es compatible; los usuarios de SO100 pueden utilizar los parámetros y el código de SO101. La calibración alinea los valores de posición de los brazos líder y seguidor en las mismas posiciones físicas, lo que permite transferir políticas entrenadas entre robots del mismo modelo.

:::danger
Si compraste el **SO101 Arm Kit Standard Edition**, todas las fuentes de alimentación son de 5 V. Si compraste el **SO101 Arm Kit Pro Edition**, el brazo líder debe calibrarse y utilizarse en cada paso con una fuente de alimentación de 5 V, mientras que el brazo seguidor debe calibrarse y utilizarse en cada paso con una fuente de alimentación de 12 V.
:::

<div className="rebot-step-flow">

<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">

<h3>Conectar los brazos y comprobar los puertos</h3>

<p className="rebot-step-label">Paso 1</p>

Conecta los seis servos mediante sus interfaces de 3 pines, conecta el servo de la base a la placa controladora y conecta los cables de alimentación y datos del brazo.

Los PC con Linux y los dispositivos Jetson suelen asignar los puertos `ttyACM0` y `ttyACM1` al primer y segundo dispositivo USB conectado, respectivamente. Comprueba los puertos reales de los brazos líder y seguidor antes de ejecutar los comandos.

Concede acceso a los puertos serie:

<CodeBlock language="bash">
{`sudo chmod 666 /dev/ttyACM*`}
</CodeBlock>

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">

### Calibrar el brazo seguidor

<p className="rebot-step-label">Paso 2</p>

Ejecuta el siguiente comando para calibrar el brazo seguidor:

<CodeBlock language="bash">
{`lerobot-calibrate \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 # <- The port of your robot
    --robot.id=my_awesome_follower_arm  # <- Give the robot a unique name`}
</CodeBlock>

Mueve todas las articulaciones al punto medio de sus rangos. Después de pulsar Enter, mueve cada articulación por todo su rango de movimiento.

Debido a una actualización del repositorio de LeRobot, es posible que la terminal no reciba una señal del servo 5 durante la calibración de los brazos líder y seguidor; esta guía considera que es normal.

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">

### Calibrar el brazo líder

<p className="rebot-step-label">Paso 3</p>

Repite el mismo procedimiento para el brazo líder con el siguiente comando:

<CodeBlock language="bash">
{`lerobot-calibrate \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM1 # <- The port of your robot
    --teleop.id=my_awesome_leader_arm  # <- Give the robot a unique name`}
</CodeBlock>

Si falla una conexión serie, comprueba la asignación de puertos y los permisos. Consulta las preguntas frecuentes para solucionar problemas.

</div>
</section>

</div>

### Recalibrar el brazo robótico

<details className="rebot-demo-details">
<summary>Ver opciones de recalibración</summary>

Si necesitas recalibrar los brazos robóticos, hay dos opciones disponibles:

**Opción 1: Eliminar los archivos de calibración locales**

Elimina por completo los archivos de `~/.cache/huggingface/lerobot/calibration/robots` o `~/.cache/huggingface/lerobot/calibration/teleoperators` antes de recalibrar. De lo contrario, el sistema podría mostrar un mensaje de error porque los datos de calibración anteriores se almacenan en archivos JSON dentro de estos directorios.

**Opción 2: Elegir la recalibración en el comando de calibración**

Ejecuta el comando de calibración directamente en la terminal. Si el brazo se ha calibrado antes, aparecerá el siguiente mensaje:

<CodeBlock language="bash">
{`Press ENTER to use provided calibration file associated with the id my_awesome_leader_arm, or type 'c' and press ENTER to run calibration:`}
</CodeBlock>

Escribe `c` y pulsa **Enter** para iniciar la recalibración. Pulsa **Enter** directamente para conservar y utilizar los datos de calibración existentes.

</details>

<div className="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/22n6f5xH9Dk?si=2QTzn1CDbsSv6Y_H" title="youtube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

### (Opcional) Calibración de la posición central con la herramienta rápida SoARM de Seeed Studio

Si al calibrar o utilizar el robot aparecen errores como:

`Magnitude 30841 exceeds 2047 (max for sign_bit_index=11)`

Esto suele significar que la posición actual o el desplazamiento del punto cero de un servo es anómalo, lo que provoca que el ángulo leído supere el rango esperado. En ese caso, puedes utilizar la herramienta SoARM de Seeed Studio para realizar una **calibración de la posición central** (registrar la posición actual como el valor central **2048**) y después repetir la calibración completa del brazo.

#### 1) Clonar la herramienta desde GitHub e instalar las dependencias

<CodeBlock language="bash">
{`git clone https://github.com/Seeed-Projects/Seeed_RoboController.git
cd Seeed_RoboController
pip install -r requirements.txt`}
</CodeBlock>

#### 2) Calibración y verificación de la posición central

Ubicaciones de los scripts:

- `src/tools/servo_middle_calibration.py`: calibración de la posición central (registrar la posición actual como **2048**)
- `src/tools/servo_disable.py`: desactivar el par del servo (facilita el giro manual de las articulaciones)
- `src/tools/servo_center_test.py`: mover a **2048** para verificar el resultado de la calibración

Ejecuta los comandos en orden (te pedirán que selecciones un puerto de forma interactiva):

1. (Opcional) Desactiva el par para ajustar las articulaciones manualmente:

<CodeBlock language="bash">
{`python -m src.tools.servo_disable`}
</CodeBlock>

2. Realiza la calibración de la posición central (establece la posición actual en 2048):

<CodeBlock language="bash">
{`python -m src.tools.servo_middle_calibration`}
</CodeBlock>

3. Verifica: mueve el servo a 2048 y comprueba si vuelve a la posición central esperada:

<CodeBlock language="bash">
{`python -m src.tools.servo_center_test`}
</CodeBlock>

Después de calibrar la posición central, vuelve a los pasos de `lerobot-calibrate` anteriores y repite la calibración completa del brazo.

Si encuentras los errores anteriores, puedes utilizar la herramienta de depuración de servos para diagnosticarlos. Es compatible con Windows, Ubuntu y Mac.

<div className="rebot-buy-button-group soarm-tool-button">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="/es/lerobot_steering_gear_debugging_tool">
    <span>Abrir el tutorial de la herramienta de depuración de servos</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>
</section>

## Teleoperación

<section id="teleoperation" className="section-card">
  <div className="section-title">
    <span>Paso 4</span>
    <h2>Teleoperación</h2>
    <p>Realiza una prueba de teleoperación del brazo líder al seguidor antes de añadir cámaras o recopilar datos.</p>
  </div>

  <div className="safety-alert compact">
    <div className="safety-alert-icon">⚠️</div>
    <div className="safety-alert-content">
      <strong>Comprobación de seguridad antes de comenzar</strong>
      <p>
        Retira los objetos de valor y aleja a las personas ajenas a la tarea en un radio de 1 metro del espacio de trabajo del brazo robótico.
        Asegúrate de que el brazo esté firmemente montado y de que la alimentación y los cables estén conectados correctamente antes de ejecutar esta sección.
      </p>
    </div>
  </div>

**Teleoperación sencilla**
¡Ya puedes teleoperar tu robot! Ejecuta este sencillo script (no conectará ni mostrará las cámaras):

Ten en cuenta que el identificador asociado a un robot se utiliza para almacenar el archivo de calibración. Es importante usar el mismo identificador al teleoperar, grabar y evaluar con la misma configuración.

<CodeBlock language="bash">
{`sudo chmod 666 /dev/ttyACM*`}
</CodeBlock>

<CodeBlock language="bash">
{`lerobot-teleoperate \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 \\
    --robot.id=my_awesome_follower_arm \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM1 \\
    --teleop.id=my_awesome_leader_arm`}
</CodeBlock>

El comando de teleoperación realizará automáticamente lo siguiente:

1. Identificar las calibraciones que falten e iniciar el procedimiento de calibración.
2. Conectar el robot y el dispositivo de teleoperación e iniciar la teleoperación.

<div className="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/hnRwfcyX1ZI?si=RuzYjP_FUTK16lfs" title="YouTube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</section>

## Añadir cámaras

<section id="camera" className="section-card">
  <div className="section-title">
    <span>Paso 5</span>
    <h2>Añadir cámaras</h2>
    <p>Añade cámaras OpenCV, RealSense u Orbbec y verifica los flujos de imágenes antes de grabar conjuntos de datos.</p>
  </div>

<details className="rebot-demo-details">
<summary> Si utilizas RealSense D435i/D405 </summary>

Las cámaras de profundidad RealSense pueden proporcionar percepción RGB-D a LeRobot y son adecuadas para tareas como el reconocimiento de objetos, la reconstrucción de nubes de puntos y la manipulación sobre una mesa. Los modelos recomendados aquí son **RealSense D405** y **RealSense D435i**.

**RealSense D405**

<div className="image-frame">
    <img width={420}
    src="https://files.seeedstudio.com/wiki/robotics/Sensor/Camera/RealsenseD405/D405.jpg" alt="Intel RealSense D405 close-range depth camera" />
</div>

La RealSense D405 es una cámara de profundidad estéreo de corto alcance diseñada para tareas de alta precisión a corta distancia, como la manipulación robótica sobre una mesa, con un alcance de trabajo típico de **7 cm a 50 cm**.

**RealSense D435i**

<div className="image-frame">
    <img width={420}
    src="https://files.seeedstudio.com/wiki/robotics/Sensor/Camera/RealsenseD435i/D435i_1.jpg" alt="" />
</div>

La RealSense D435i combina detección de profundidad, captura de imágenes RGB y una IMU, lo que la hace adecuada para aplicaciones de corto y medio alcance, como la reconstrucción 3D, SLAM y la percepción del entorno robótico.

**1. Cambiar a la rama de cámaras**

La compatibilidad actual con cámaras está disponible en la rama `DepthCameraSupport`:

<CodeBlock language="bash">
{`if ! conda run -n lerobot-depth python --version >/dev/null 2>&1; then
  conda create -y -n lerobot-depth python=3.12
fi
conda activate lerobot-depth
if [ ! -d "$HOME/lerobot-depth/.git" ]; then
  git clone --single-branch --branch DepthCameraSupport https://github.com/Seeed-Projects/lerobot.git "$HOME/lerobot-depth"
fi
cd "$HOME/lerobot-depth" && git pull --ff-only`}
</CodeBlock>

Comprueba la rama actual:

<CodeBlock language="bash">
{`git branch --show-current`}
</CodeBlock>

Salida esperada:

<CodeBlock language="bash">
{`DepthCameraSupport`}
</CodeBlock>

**2. Instalar RealSense en modo editable**

Si solo utilizas RealSense:

<CodeBlock language="bash">
{`pip install -e ".[realsense,feetech]"`}
</CodeBlock>

**3. Conceder permisos a la cámara**

<CodeBlock language="bash">
{`chmod a+rw /dev/bus/usb/*/*`}
</CodeBlock>

**4. Detectar cámaras**

<CodeBlock language="bash">
{`lerobot-find-cameras realsense`}
</CodeBlock>

Este paso mostrará:

- Modelo de cámara
- Número de serie
- Información USB
- Configuración predeterminada del flujo

Introduce el `Serial number` obtenido en el parámetro `serial_number_or_name` del comando de cámara que aparece a continuación.

**5. Ejemplo de RealSense**

Prueba con dos cámaras RealSense:

<CodeBlock language="bash">
{`lerobot-teleoperate \\
  --robot.type=so101_follower \\
  --robot.port=/dev/ttyACM0 \\
  --robot.id=my_awesome_follower_arm \\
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
  }' \\
  --teleop.type=so101_leader \\
  --teleop.port=/dev/ttyACM1 \\
  --teleop.id=my_awesome_leader_arm \\
  --display_data=true`}
</CodeBlock>

**6. Notas sobre los parámetros**

- `depth_alpha` controla el factor de escala de la imagen de profundidad y puede ajustarse según el resultado visualizado y el rango de distancia deseado.
- Si conectas tres o más cámaras de profundidad, se recomienda reducir `fps` a `15` para mejorar la estabilidad general.
- Se recomienda mantener la resolución en `640x480` para lograr un mejor equilibrio entre estabilidad y rendimiento en tiempo real.

</details>

<details className="rebot-demo-details">
<summary> Si utilizas cámaras Orbbec Gemini2/Gemini336 </summary>


<div className="image-frame">
    <img width={800}
    src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/0/-/0-101090144--orbbec-gemini-2-3d-camera.jpg" alt="" />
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

Orbbec Gemini 2 es una cámara RGB-D de alto rendimiento para aplicaciones robóticas que proporciona flujos sincronizados de RGB y profundidad con una alineación precisa entre ambos. Gracias a la detección de profundidad estéreo y a una IMU integrada de 6 ejes, es adecuada para tareas robóticas como la detección de objetos, la percepción 3D, el mapeo y la navegación. Su diseño compacto y la compatibilidad completa con el SDK de Orbbec la hacen adecuada tanto para la investigación como para su implementación en entornos reales.

<div className="image-frame">
    <img width={400}
    src="https://files.seeedstudio.com/wiki/robotics/Sensor/Camera/Orbbec_Gemini_336/orbbec336.webp" alt="" />
</div>

Gemini 336 es un nuevo miembro de la serie Gemini 330. Hereda el sólido rendimiento de profundidad de Gemini 335 y mejora aún más la calidad de las imágenes de profundidad en zonas interiores reflectantes, regiones oscuras de escenas de alto rango dinámico y entornos exteriores luminosos. Para aplicaciones robóticas, puede proporcionar datos de profundidad más estables y de alta calidad para tareas como la percepción, la localización y la manipulación.

**1. Cambiar a la rama de cámaras**

La compatibilidad actual con cámaras está disponible en la rama `DepthCameraSupport`:

<CodeBlock language="bash">
{`if ! conda run -n lerobot-depth python --version >/dev/null 2>&1; then
  conda create -y -n lerobot-depth python=3.12
fi
conda activate lerobot-depth
if [ ! -d "$HOME/lerobot-depth/.git" ]; then
  git clone --single-branch --branch DepthCameraSupport https://github.com/Seeed-Projects/lerobot.git "$HOME/lerobot-depth"
fi
cd "$HOME/lerobot-depth" && git pull --ff-only`}
</CodeBlock>

Comprueba la rama actual:

<CodeBlock language="bash">
{`git branch --show-current`}
</CodeBlock>

Salida esperada:

<CodeBlock language="bash">
{`DepthCameraSupport`}
</CodeBlock>

**2. Instalar LeRobot en modo editable**

Si solo utilizas Orbbec:

<CodeBlock language="bash">
{`pip install -e ".[orbbec,feetech]"`}
</CodeBlock>

**3. Conceder permisos a la cámara**

<CodeBlock language="bash">
{`chmod a+rw /dev/bus/usb/*/*`}
</CodeBlock>

**4. Configuración del tamaño de la caché USBFS**

De forma predeterminada, el tamaño de la caché USBFS es de 16 MB. Este valor es insuficiente para imágenes de alta resolución, múltiples flujos de datos y situaciones con varios dispositivos. Los usuarios pueden aumentar el tamaño de la caché hasta 128 MB.

Comprobar el tamaño de la caché USBFS
<CodeBlock language="bash">
{`cat /sys/module/usbcore/parameters/usbfs_memory_mb`}
</CodeBlock>

Aumentar temporalmente el tamaño de la caché USBFS
<CodeBlock language="bash">
{`sudo sh -c 'echo 128> /sys/module/usbcore/parameters/usbfs_memory_mb'`}
</CodeBlock>

:::tip

Si sigues encontrando el error `timeout error TimeoutError: Timed out waiting for frame from <lerobot.cameras.orbbec.camera_orbbec.OrbbecDepthCamera object at 0x7ba4ba130910.........>`, simplemente vuelve a conectar la cámara.

:::

**5. Detectar cámaras**

<CodeBlock language="bash">
{`conda run --no-capture-output -n lerobot-depth lerobot-find-cameras orbbec`}
</CodeBlock>

Este paso mostrará:

- Modelo de cámara（Nombre）
- Número de serie（Número de serie）
- Información USB
- Configuración predeterminada del flujo

Introduce el `Serial Number` obtenido en el parámetro `serial_number_or_name` del comando de cámara que se muestra a continuación.

**6. Ejemplo de Orbbec**

Prueba con una cámara Orbbec:

<CodeBlock language="bash">
{`lerobot-teleoperate \\
  --robot.type=so101_follower \\
  --robot.port=/dev/ttyACM0 \\
  --robot.id=my_awesome_follower_arm \\
  --robot.cameras='{
    orbbec_color: {
      type: orbbec_color,
      serial_number_or_name: "CP9JA530003A",
      width: 640,
      height: 480,
      fps: 30,
      color_mode: rgb,
      rotation: 0,
      warmup_s: 1
    },
    orbbec_depth: {
      type: orbbec_depth,
      serial_number_or_name: "CP9JA530003A",
      width: 640,
      height: 400,
      fps: 30,
      depth_alpha: 0.2,
      rotation: 0,
      warmup_s: 5
    }
  }' \\
  --teleop.type=so101_leader \\
  --teleop.port=/dev/ttyACM1 \\
  --teleop.id=my_awesome_leader_arm \\
  --display_data=true`}
</CodeBlock>

Prueba de una cámara Orbbec + prueba de una cámara estándar:

<CodeBlock language="bash">
{`  lerobot-teleoperate \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 \\
    --robot.id=my_awesome_follower_arm \\
    --robot.cameras='{
      orbbec_color: {
        type: orbbec_color,
        serial_number_or_name: "CP9JA530003A",
        width: 640,
        height: 480,
        fps: 30,
        color_mode: rgb,
        rotation: 0,
        warmup_s: 1
      },
      orbbec_depth: {
        type: orbbec_depth,
        serial_number_or_name: "CP9JA530003A",
        width: 640,
        height: 400,
        fps: 30,
        depth_alpha: 0.2,
        rotation: 0,
        warmup_s: 5
      },
      side: {
      type: opencv,
      index_or_path: 8,
      width: 640,
      height: 480,
      fps: 30,
      fourcc: "MJPG"}
    }' \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM1 \\
    --teleop.id=my_awesome_leader_arm \\
    --display_data=true`}
</CodeBlock>

:::tip
Cuando utilices una cámara Orbbec junto con una cámara estándar, se recomienda conectar primero la cámara Orbbec y después la cámara estándar.

Al ejecutar el comando lerobot-find-cameras opencv para detectar los identificadores de las cámaras, verás que la cámara Orbbec ocupa 3 números de cámara consecutivos. Por lo tanto, es aconsejable conectar la cámara estándar al final para que su número se asigne después de los demás.
:::

**7. Notas sobre los parámetros**

- `depth_alpha` controla el factor de escala de la imagen de profundidad. Un buen punto de partida es `0.2`; después puedes ajustarlo según el resultado mostrado.
- Si conectas tres o más cámaras de profundidad, se recomienda reducir `fps` a `15` para mejorar la estabilidad.
- Se recomienda mantener la resolución en `640x480` para una visualización y transferencia de datos más estables.

Para errores relacionados con la cámara, consulta la sección de preguntas frecuentes al final de esta página.

</details>

<details className="rebot-demo-details">

<summary> Si utilizas una cámara convencional </summary>


:::tip
El código de SO100 y SO101 es compatible. Los usuarios de SO100 pueden utilizar directamente los parámetros y el código de SO101 para su funcionamiento.
:::

Para instanciar una cámara, necesitas un identificador de cámara. Este identificador puede cambiar si reinicias el ordenador o vuelves a conectar la cámara, un comportamiento que depende principalmente del sistema operativo.

Para encontrar los índices de las cámaras conectadas a tu sistema, ejecuta el siguiente script:

<CodeBlock language="python">
{`lerobot-find-cameras opencv # or realsense for Intel Realsense cameras`}
</CodeBlock>

El terminal mostrará la siguiente información.

<CodeBlock language="text">
{`--- Detected Cameras ---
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
(more cameras ...)`}
</CodeBlock>

Puedes encontrar las imágenes tomadas por cada cámara en el directorio `outputs/captured_images`.

:::warning
Al utilizar cámaras Intel RealSense en macOS, podrías recibir un error al buscar las cámaras RealSense debido a que no se pudieron establecer los estados de alimentación. Puedes solucionarlo ejecutando el mismo comando con permisos de administrador. Ten en cuenta que el uso de cámaras RealSense en macOS es inestable.
:::

A continuación, podrás visualizar las cámaras en tu ordenador mientras teleoperas ejecutando el siguiente código. Esto resulta útil para preparar tu configuración antes de grabar tu primer conjunto de datos.

<CodeBlock language="bash">
{`lerobot-teleoperate \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 \\
    --robot.id=my_awesome_follower_arm \\
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM1 \\
    --teleop.id=my_awesome_leader_arm \\
    --display_data=true`}
</CodeBlock>

Si tienes más cámaras, puedes modificar `--robot.cameras` para añadirlas. Debes tener en cuenta el formato de index_or_path, que viene determinado por el último dígito del identificador de cámara que muestra `lerobot-find-cameras opencv`.

:::tip
Las imágenes en formato `fourcc: "MJPG"` están comprimidas. Puedes probar resoluciones más altas y también el formato `YUYV`. Sin embargo, este último reducirá la resolución de la imagen y los FPS, lo que provocará retrasos en el funcionamiento del brazo robótico. Actualmente, el formato `MJPG` admite 3 cámaras con una resolución de `1920*1080` manteniendo `30FPS`. Aun así, no se recomienda conectar 2 cámaras a un ordenador a través del mismo concentrador USB.
:::

Por ejemplo, si quieres añadir una cámara lateral:

<CodeBlock language="bash">
{`lerobot-teleoperate \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 \\
    --robot.id=my_awesome_follower_arm \\
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM1 \\
    --teleop.id=my_awesome_leader_arm \\
    --display_data=true`}
</CodeBlock>

:::tip
Las imágenes en formato `fourcc: "MJPG"` están comprimidas. Puedes probar resoluciones más altas y también el formato `YUYV`. Sin embargo, este último reducirá la resolución de la imagen y los FPS, lo que provocará retrasos en el funcionamiento del brazo robótico. Actualmente, el formato `MJPG` admite 3 cámaras con una resolución de `1920*1080` manteniendo `30FPS`. Aun así, no se recomienda conectar 2 cámaras a un ordenador a través del mismo concentrador USB.
:::

:::tip
Si encuentras un error como este:

<div className="image-frame">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/starai/rerun-version.png" alt="" />
</div>

Puedes instalar una versión anterior de rerun para resolver el problema.

<CodeBlock language="bash">
{`pip3 install rerun-sdk==0.23`}
</CodeBlock>

:::

<div className="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/EUcXlLlOjGE?si=6ncQ7o5ZFLR4PGTU" title="YouTube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</details>

<details className="rebot-demo-details">

<summary>Instalación y uso del soporte para cámara</summary>

**Instalación del soporte para cámara**

Fija la posición de la cámara para recopilar datos sin interferencias. Permite ajustar libremente varios ángulos, incluidas las vistas superior + muñeca y superior + lateral. Funciona con cámaras USB convencionales y cámaras de profundidad como D435i, D405 y Gemini 2. Es compatible con los brazos robóticos SO-ARM101 y reBot. Puede utilizarse con la caja de experimentación para la recopilación de datos y permite reutilizar directamente los conjuntos de datos y modelos descargados.

<div class="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/2r3tvA7oJ_c" title="YouTube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/Robot-Arm-Camera-Mount-for-LeRobot-SO-10&reBot-B601-p-7003.html" target="_blank" rel="noopener noreferrer">
    <span>Consigue uno ahora</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

</details>

</section>

## Grabar un conjunto de datos

<section id="record-dataset" className="section-card">
  <div className="section-title">
    <span>Paso 6</span>
    <h2>Grabar un conjunto de datos</h2>
    <p>Graba conjuntos de datos locales o súbelos a Hugging Face Hub y, después, mantén el conjunto de datos limpio y coherente.</p>
  </div>

  - Si quieres guardar el conjunto de datos localmente, puedes ejecutar directamente lo siguiente:

<CodeBlock language="bash">
{`conda activate lerobot
lerobot-record \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 \\
    --robot.id=my_awesome_follower_arm \\
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM1 \\
    --teleop.id=my_awesome_leader_arm \\
    --display_data=true \\
    --dataset.no_stamp=true \\
    --dataset.repo_id=seeedstudio123/test \\
    --dataset.num_episodes=5 \\
    --dataset.single_task="Grab the black cube" \\
    --dataset.push_to_hub=false \\
    --dataset.episode_time_s=30 \\
    --dataset.reset_time_s=30`}
</CodeBlock>

Entre estos parámetros, `repo_id` se puede personalizar y `push_to_hub=false`. Finalmente, el conjunto de datos se guardará en el directorio `~/.cache/huggingface/lerobot` de la carpeta de inicio, donde se creará la carpeta `seeedstudio123/test` mencionada anteriormente.

- Si quieres usar las funciones del hub de Hugging Face para subir tu conjunto de datos y aún no lo has hecho, asegúrate de haber iniciado sesión con un token de acceso de escritura, que puedes generar en la [configuración de Hugging Face](https://huggingface.co/settings/tokens):

<CodeBlock language="bash">
{`hf auth login --token \${HUGGINGFACE_TOKEN} --add-to-git-credential`}
</CodeBlock>

Guarda el nombre de tu repositorio de Hugging Face en una variable para ejecutar estos comandos:

<CodeBlock language="bash">
{`HF_USER=$(python -c "from huggingface_hub import whoami; print(whoami()['name'])")
echo $HF_USER`}
</CodeBlock>

Graba 5 episodios y sube tu conjunto de datos al hub:

<CodeBlock language="bash">
{`conda activate lerobot
lerobot-record \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 \\
    --robot.id=my_awesome_follower_arm \\
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM1 \\
    --teleop.id=my_awesome_leader_arm \\
    --display_data=true \\
    --dataset.no_stamp=true \\
    --dataset.repo_id=\${HF_USER}/record-test \\
    --dataset.num_episodes=5 \\
    --dataset.single_task="Grab the black cube" \\
    --dataset.push_to_hub=true \\
    --dataset.episode_time_s=30 \\
    --dataset.reset_time_s=30`}
</CodeBlock>

Verás aparecer muchas líneas como esta:

<CodeBlock language="bash">
{`INFO 2024-08-10 15:02:58 ol_robot.py:219 dt:33.34 (30.0hz) dtRlead: 5.06 (197.5hz) dtWfoll: 0.25 (3963.7hz) dtRfoll: 6.22 (160.7hz) dtRlaptop: 32.57 (30.7hz) dtRphone: 33.84 (29.5hz)`}
</CodeBlock>

**Función de grabación**

La función **record** proporciona un conjunto de herramientas para capturar y gestionar datos durante el funcionamiento del robot.

**1. Almacenamiento de datos**

- Los datos se almacenan en el disco durante la grabación mediante el formato `LeRobotDataset`.
- De forma predeterminada, el conjunto de datos se sube a tu página de Hugging Face después de la grabación.
- Para desactivar la subida, usa: `--dataset.push_to_hub=False`

**2. Puntos de control y reanudación**

- Los puntos de control se crean automáticamente durante la grabación.
- Para reanudar después de una interrupción, vuelve a ejecutar el mismo comando con: `--resume=true`

⚠️ Nota importante: Al reanudar, establece `--dataset.num_episodes` en el número de episodios adicionales que deseas grabar (no en el número total de episodios previsto para el conjunto de datos).

- Para empezar a grabar desde cero, **elimina manualmente** el directorio del conjunto de datos.

**3. Parámetros de grabación**

Configura el flujo de grabación de datos mediante argumentos de línea de comandos:

<div className="wiki-responsive-table" role="group" aria-label="Parameter, Description, Default" tabIndex={0}>

| Parámetro | Descripción | Valor predeterminado |
|-----------|-------------|---------|
| --dataset.episode_time_s | Duración de cada episodio de datos (segundos) | 60 |
| --dataset.reset_time_s | Tiempo de restablecimiento del entorno después de cada episodio (segundos) | 60 |
| --dataset.num_episodes | Número total de episodios que se grabarán | 50 |

</div>

**4. Controles de teclado durante la grabación**

Controla el flujo de grabación de datos mediante atajos de teclado:

<div className="wiki-responsive-table" role="group" aria-label="Key, Action" tabIndex={0}>

| Tecla | Acción |
|-----|--------|
| → (flecha derecha) | Detener anticipadamente el episodio o restablecimiento actual; pasar al siguiente. |
| ← (flecha izquierda) | Cancelar el episodio actual; volver a grabarlo. |
| ESC | Detener la sesión inmediatamente, codificar los vídeos y subir el conjunto de datos. |

</div>

:::tip

Si el teclado no funciona, es posible que debas instalar otra versión de pynput.

<CodeBlock language="bash">
{`pip install pynput==1.6.8`}
</CodeBlock>

:::

**Consejos para recopilar datos**

- Sugerencia de tarea: Agarra objetos en distintas ubicaciones y colócalos en un recipiente.
- Escala: Graba ≥50 episodios (10 episodios por ubicación).
- Consistencia:
  - Mantén las cámaras fijas.
  - Mantén un comportamiento de agarre idéntico.
  - Asegúrate de que los objetos manipulados sean visibles en las imágenes de las cámaras.
- Progresión:
  - Empieza con un agarre fiable antes de añadir variaciones (nuevas ubicaciones, técnicas y ajustes de cámara).
  - Evita aumentar la complejidad rápidamente para prevenir fallos.

💡 Regla general: Deberías poder realizar la tarea tú mismo mirando únicamente las imágenes de las cámaras.

Si quieres profundizar en este importante tema, puedes consultar la [entrada de blog](https://huggingface.co/blog/lerobot-datasets#what-makes-a-good-dataset) que escribimos sobre qué hace que un conjunto de datos sea bueno.

Si tienes problemas con los atajos de teclado durante la grabación, consulta la sección de preguntas frecuentes al final de esta página.
<div className="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/wc-qh7UFkuQ?si=-eDB73KgUksyJXa-" title="YouTube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</section>

## Visualizar el conjunto de datos

<section id="visualize-dataset" className="section-card">
  <div className="section-title">
    <span>Conjunto de datos</span>
    <h2>Visualizar el conjunto de datos</h2>
    <p>Inspecciona las imágenes, acciones y episodios grabados antes del entrenamiento.</p>
  </div>

:::tip
Los códigos de SO100 y SO101 son compatibles. Los usuarios de SO100 pueden utilizar directamente los parámetros y el código de SO101 para su funcionamiento.
:::

Si subiste tu conjunto de datos al hub con `--dataset.push_to_hub=true`, puedes [visualizarlo en línea](https://huggingface.co/spaces/lerobot/visualize_dataset) copiando y pegando el identificador de tu repositorio obtenido mediante:

<CodeBlock language="bash">
{`echo \${HF_USER}/record-test`}
</CodeBlock>

Si subiste el conjunto de datos, también puedes visualizarlo localmente con:

<CodeBlock language="bash">
{`lerobot-dataset-viz \\
  --repo-id \${HF_USER}/record-test`}
</CodeBlock>

Si grabaste con `--dataset.push_to_hub=false`, también puedes visualizarlo localmente con:

<CodeBlock language="bash">
{`lerobot-dataset-viz \\
  --repo-id seeedstudio123/test`}
</CodeBlock>

**Aquí, `seeedstudio123/test` es el nombre personalizado de `repo_id` definido al recopilar los datos.**

<div className="image-frame">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/visualize_datasets.png" alt="LeRobot dataset viewer showing camera recordings and robot joint state and action plots" />
</div>

</section>

## Reproducir el conjunto de datos

<section id="replay-dataset" className="section-card">
  <div className="section-title">
    <span>Conjunto de datos</span>
    <h2>Reproducir el conjunto de datos</h2>
    <p>Reproduce un episodio grabado en el brazo real para comprobar la consistencia de las acciones.</p>
  </div>

  :::tip
Los códigos de SO100 y SO101 son compatibles. Los usuarios de SO100 pueden utilizar directamente los parámetros y el código de SO101 para su funcionamiento.
:::

Una función útil es `replay`, que permite reproducir cualquier episodio que hayas grabado o episodios de cualquier conjunto de datos disponible. Esta función te ayuda a comprobar la repetibilidad de las acciones de tu robot y a evaluar su transferibilidad entre robots del mismo modelo.

Puedes reproducir el primer episodio en tu robot con el siguiente comando o con el ejemplo de la API:

<CodeBlock language="bash">
{`lerobot-replay \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 \\
    --robot.id=my_awesome_follower_arm \\
    --dataset.repo_id=seeedstudio123/test \\
    --dataset.root=~/.cache/huggingface/lerobot/seeedstudio123/test \\
    --dataset.episode=0`}
</CodeBlock>

Tu robot debería reproducir movimientos similares a los que grabaste.

En este comando, `dataset.root` especifica la ruta física al conjunto de datos y dataset.`repo_id` es el nombre personalizado definido durante la recopilación de datos.

</section>

## Entrenar y evaluar

<section id="training" className="section-card">
  <div className="section-title">
    <span>Paso 7</span>
    <h2>Entrenar y evaluar</h2>
    <p>Entrena y evalúa políticas como ACT, SmolVLA, Pi0, Pi0.5, GR00T, PEFT e inferencia asíncrona.</p>
  </div>

  <details className="rebot-demo-details">

<summary>[ACT](https://huggingface.co/docs/lerobot/act) </summary>

Consulta [ACT](https://huggingface.co/docs/lerobot/act)

Para entrenar una política que controle tu robot, usa el script [lerobot-train](https://github.com/huggingface/lerobot/blob/main/src/lerobot/scripts/train.py).

**Entrenamiento**

<CodeBlock language="bash">
{`lerobot-train \\
  --dataset.repo_id=\${HF_USER}/record-test \\
  --policy.type=act \\
  --policy.repo_id=\${HF_USER}/act_so101_test \\
  --output_dir=outputs/train/act_so101_test \\
  --job_name=act_so101_test \\
  --policy.device=cuda \\
  --trackio.enable=false \\
  --steps=300000`}
</CodeBlock>


**Si quieres entrenar con un conjunto de datos local, asegúrate de que `repo_id` coincida con el utilizado durante la recopilación de datos y añade `--policy.push_to_hub=False`.**

<CodeBlock language="bash">
{`lerobot-train \\
  --dataset.repo_id=seeedstudio123/test \\
  --policy.type=act \\
  --output_dir=outputs/train/act_so101_test \\
  --job_name=act_so101_test \\
  --policy.device=cuda \\
  --trackio.enable=false \\
  --policy.push_to_hub=false \\
  --steps=300000`}
</CodeBlock>

:::tip

Si utilizas una GPU de la serie RTX 50, debes añadir --dataset.video_backend=pyav al comando de entrenamiento. Esto evita el uso de API que faltan en la versión preliminar de torchvision. El comando de entrenamiento completo debería ser así:

<CodeBlock language="bash">
{`lerobot-train \\
  --dataset.repo_id=seeedstudio123/test \\
  --dataset.video_backend=pyav \\
  --policy.type=act \\
  --output_dir=outputs/train/act_so101_test \\
  --policy.device=cuda \\
  --trackio.enable=false \\
  --policy.push_to_hub=false \\
  --steps=300000`}
</CodeBlock>

:::

Veamos la explicación:

<div className="wiki-responsive-table" role="group" aria-label="Item, Description" tabIndex={0}>

| Elemento | Descripción |
| --- | --- |
| Especificación del conjunto de datos | Proporcionamos el conjunto de datos mediante el parámetro `--dataset.repo_id=\${HF_USER}/record-test`. |
| Pasos de entrenamiento | Modificamos el número de pasos de entrenamiento mediante `--steps=300000`. El algoritmo utiliza 800000 pasos de forma predeterminada, y puedes ajustarlo según la dificultad de tu tarea y observando la pérdida durante el entrenamiento. |
| Tipo de política | Especificamos la política con `policy.type=act`. Del mismo modo, puedes cambiar entre políticas como [`act`, `diffusion`, `pi0`, `pi0fast`, `pi0fast`, `sac`, `smolvla`], lo que cargará la configuración desde `configuration_act.py`. Es importante destacar que esta política se adaptará automáticamente a los estados y acciones de los motores de tu robot (por ejemplo, `laptop` y `phone`) y al número de cámaras, ya que esta información está almacenada en tu conjunto de datos. |
| Selección del dispositivo | Especificamos `policy.device=cuda` porque entrenamos en una GPU Nvidia, pero puedes usar `policy.device=mps` para entrenar en Apple Silicon. |
| Herramienta de visualización | Usa `--trackio.enable=true` para registrar las métricas de entrenamiento. |

</div>

**Evaluar**

:::tip
Los códigos de SO100 y SO101 son compatibles. Los usuarios de SO100 pueden utilizar directamente los parámetros y el código de SO101 para su funcionamiento.
:::

Usa `lerobot-rollout --strategy.type=episodic` con un punto de control de una política entrenada. Conserva el ID del robot, la configuración de las cámaras y la descripción de la tarea utilizados durante la recopilación de datos.

<CodeBlock language="bash">
{`lerobot-rollout \\
  --strategy.type=episodic \\
  --robot.type=so100_follower \\
  --robot.port=/dev/ttyACM0 \\
  --robot.cameras="{ up: {type: opencv, index_or_path: /dev/video10, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: intelrealsense, serial_number_or_name: 233522074606, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \\
  --robot.id=my_awesome_follower_arm \\
  --display_data=false \\
  --dataset.no_stamp=true \\
  --dataset.repo_id=\${HF_USER}/rollout_so100 \\
  --dataset.single_task="Put lego brick into the transparent box" \\
  --policy.path=\${HF_USER}/my_policy`}
</CodeBlock>

Por ejemplo:

<CodeBlock language="bash">
{`lerobot-rollout \\
  --strategy.type=episodic \\
  --robot.type=so101_follower \\
  --robot.port=/dev/ttyACM0 \\
  --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"},   side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \\
  --robot.id=my_awesome_follower_arm \\
  --display_data=false \\
  --dataset.no_stamp=true \\
  --dataset.repo_id=seeed/rollout_so101_act \\
  --dataset.num_episodes=10 \\
  --dataset.push_to_hub=false \\
  --dataset.single_task="Grab the black cube" \\
  --policy.path=outputs/train/act_so101_test/checkpoints/last/pretrained_model`}
</CodeBlock>

1. El parámetro `--policy.path` indica la ruta al archivo de pesos resultante del entrenamiento de la política (por ejemplo, `outputs/train/act_so101_test/checkpoints/last/pretrained_model`). Si subes el archivo de pesos resultante del entrenamiento del modelo a Hub, también puedes usar el repositorio del modelo (por ejemplo, `\${HF_USER}/act_so100_test`).

2. Usa un nombre de conjunto de datos que comience por `rollout_` en `--dataset.repo_id`, por ejemplo, `seeed/rollout_so101_act`.

3. Si aparece `File exists`, elige un nuevo nombre de conjunto de datos que comience por `rollout_` u omite `--dataset.no_stamp=true` para añadir una marca de tiempo.

4. Si aparece `mean is infinity. You should either initialize with stats as an argument or use a pretrained model`, ten en cuenta que las palabras clave como frontal y lateral en el parámetro `--robot.cameras` deben coincidir exactamente con las utilizadas al recopilar el conjunto de datos.

<div className="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/wc-qh7UFkuQ?si=Y2SXU9T0DSmtz4ll" title="YouTube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</details>

<details className="rebot-demo-details">
<summary> SmolVLA </summary>

[SmolVLA](https://huggingface.co/docs/lerobot/smolvla) es el modelo fundacional ligero de Hugging Face para robótica. Diseñado para facilitar el ajuste fino con conjuntos de datos de LeRobot, ¡ayuda a acelerar tu desarrollo!

**Configura tu entorno**

Instala las dependencias de SmolVLA ejecutando:

<CodeBlock language="bash">
{`conda activate lerobot
python -m pip install -e "$HOME/lerobot[feetech,core_scripts,training,smolvla]"`}
</CodeBlock>

**Ajusta SmolVLA con tus datos**

Usa [smolvla_base](https://hf.co/lerobot/smolvla_base), nuestro modelo preentrenado de 450 millones de parámetros, y ajústalo con tus datos. Entrenar el modelo durante 20 000 pasos tardará aproximadamente 4 horas en una sola GPU A100. Debes ajustar el número de pasos según el rendimiento y tu caso de uso.

Si no tienes una GPU, puedes entrenar usando nuestro cuaderno en [Google Colab](https://colab.research.google.com/github/huggingface/notebooks/blob/main/lerobot/training-smolvla.ipynb).

Usa el conjunto de datos que grabaste anteriormente. Asigna sus cámaras `front` y `side` a las entradas esperadas por `smolvla_base` y usa la misma asignación durante la inferencia.

<CodeBlock language="bash">
{`lerobot-train \\
  --policy.path=lerobot/smolvla_base \\
  --dataset.repo_id=\${HF_USER}/record-test \\
  --policy.repo_id=\${HF_USER}/so101_smolvla \\
  --rename_map='{"observation.images.front": "observation.images.camera1", "observation.images.side": "observation.images.camera2"}' \\
  --batch_size=64 \\
  --steps=20000 \\
  --output_dir=outputs/train/my_smolvla \\
  --job_name=my_smolvla_training \\
  --policy.device=cuda \\
  --trackio.enable=true`}
</CodeBlock>

:::tip
Puedes comenzar con un tamaño de lote pequeño y aumentarlo gradualmente, si la GPU lo permite, siempre que los tiempos de carga sigan siendo cortos.
:::

El ajuste fino es un arte. Para obtener una descripción completa de las opciones de ajuste fino, ejecuta

<CodeBlock language="bash">
{`lerobot-train --help`}
</CodeBlock>

**Evalúa el modelo ajustado y ejecútalo en tiempo real**

Al igual que al grabar un episodio, se recomienda iniciar sesión en HuggingFace Hub. Puedes seguir los pasos correspondientes: [Grabar un conjunto de datos](https://huggingface.co/docs/lerobot/il_robots). Una vez que hayas iniciado sesión, puedes ejecutar la inferencia en tu configuración de la siguiente manera:

<CodeBlock language="bash">
{`lerobot-rollout \\
  --strategy.type=episodic \\
  --policy.path=\${HF_USER}/so101_smolvla \\
  --robot.type=so101_follower \\
  --robot.port=/dev/ttyACM0 \\
  --robot.id=my_awesome_follower_arm \\
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \\
  --rename_map='{"observation.images.front": "observation.images.camera1", "observation.images.side": "observation.images.camera2"}' \\
  --display_data=true \\
  --dataset.single_task="Grab the black cube" \\
  --dataset.repo_id=\${HF_USER}/rollout_so101_smolvla \\
  --dataset.num_episodes=10 \\
  --dataset.episode_time_s=60`}
</CodeBlock>


Según tu configuración de evaluación, puedes establecer la duración y el número de episodios que se grabarán para tu conjunto de evaluación.

</details>

<details className="rebot-demo-details">
<summary> LIBERO </summary>

[LIBERO](https://huggingface.co/docs/lerobot/libero) es un banco de pruebas diseñado para estudiar el aprendizaje continuo de los robots. La idea es que los robots no solo se preentrenen una vez en una fábrica, sino que deban seguir aprendiendo y adaptándose con sus usuarios humanos a lo largo del tiempo. Esta adaptación continua se denomina aprendizaje continuo en la toma de decisiones (LLDM) y es un paso clave para crear robots que se conviertan en asistentes verdaderamente personalizados.

- 📄 [Artículo de LIBERO](https://arxiv.org/abs/2306.03310)
- 💻 [Repositorio original de LIBERO](https://github.com/Lifelong-Robot-Learning/LIBERO)

**Evaluación con LIBERO**

En **LeRobot**, adaptamos LIBERO a nuestro marco de trabajo y lo usamos principalmente para **evaluar** [SmolVLA](https://huggingface.co/docs/lerobot/en/smolvla), nuestro modelo ligero de visión, lenguaje y acción.

LIBERO ahora forma parte de nuestra **simulación compatible con evaluaciones múltiples**, lo que significa que puedes evaluar tus políticas en un **único conjunto de tareas** o en **varios conjuntos a la vez** con solo un indicador.

Para instalar LIBERO, después de seguir las instrucciones oficiales de LeRobot, ejecuta: `pip install -e ".[libero]"`

***Evaluación de un solo conjunto***

Evalúa una política en un conjunto de LIBERO:

<CodeBlock language="bash">
{`lerobot-eval \\
  --policy.path="your-policy-id" \\
  --env.type=libero \\
  --env.task=libero_object \\
  --eval.batch_size=2 \\
  --eval.n_episodes=3`}
</CodeBlock>

<div className="wiki-responsive-table" role="group" aria-label="Option or field, Description" tabIndex={0}>

| Opción o campo | Descripción |
| --- | --- |
| `--env.task` | selecciona el conjunto (`libero_object`, `libero_spatial`, etc.). |
| `--eval.batch_size` | controla cuántos entornos se ejecutan en paralelo. |
| `--eval.n_episodes` | establece cuántos episodios se ejecutan en total. |

</div>

***Evaluación de varios conjuntos***

Evalúa una política en varios conjuntos a la vez:

<CodeBlock language="bash">
{`lerobot-eval \\
  --policy.path="your-policy-id" \\
  --env.type=libero \\
  --env.task=libero_object,libero_spatial \\
  --eval.batch_size=1 \\
  --eval.n_episodes=2`}
</CodeBlock>

- Pasa una lista separada por comas a `--env.task` para evaluar varios conjuntos.

**Ejemplo de comando de entrenamiento**

<CodeBlock language="bash">
{`lerobot-train \\
  --policy.type=smolvla \\
  --policy.repo_id=\${HF_USER}/libero-test \\
  --dataset.repo_id=HuggingFaceVLA/libero \\
  --env.type=libero \\
  --env.task=libero_10 \\
  --output_dir=./outputs/ \\
  --steps=100000 \\
  --batch_size=4 \\
  --eval.batch_size=1 \\
  --eval.n_episodes=1 \\
  --eval_freq=1000 \\`}
</CodeBlock>

-----

**Nota sobre el renderizado**

LeRobot usa MuJoCo para la simulación. Debes configurar el motor de renderizado antes del entrenamiento o la evaluación:

- `export MUJOCO_GL=egl` → para servidores sin interfaz gráfica (por ejemplo, HPC o la nube)

</details>

<details className="rebot-demo-details">
<summary>[Pi0](https://huggingface.co/docs/lerobot/pi0) </summary>

Consulta [Pi0](https://huggingface.co/docs/lerobot/pi0)

<CodeBlock language="bash">
{`conda activate lerobot
python -m pip install -e "$HOME/lerobot[feetech,core_scripts,training,pi]"`}
</CodeBlock>

**Entrenar**

<CodeBlock language="bash">
{`lerobot-train \\
    --dataset.repo_id=your_dataset \\
    --policy.type=pi0 \\
    --output_dir=./outputs/pi0_training \\
    --job_name=pi0_training \\
    --policy.pretrained_path=lerobot/pi0_base \\
    --policy.repo_id=your_repo_id \\
    --policy.compile_model=true \\
    --policy.gradient_checkpointing=true \\
    --policy.dtype=bfloat16 \\
    --policy.freeze_vision_encoder=false \\
    --policy.train_expert_only=false \\
    --steps=3000 \\
    --policy.device=cuda \\
    --batch_size=32`}
</CodeBlock>

**Evaluar**

<CodeBlock language="bash">
{`lerobot-rollout \\
  --strategy.type=episodic \\
  --robot.type=so101_follower \\
  --robot.port=/dev/ttyACM0 \\
  --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"},   side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30,fourcc: "MJPG"}}" \\
  --robot.id=my_awesome_follower_arm \\
  --display_data=false \\
  --dataset.no_stamp=true \\
  --dataset.repo_id=seeed/rollout_so101_pi0 \\
  --dataset.single_task="Put lego brick into the transparent box" \\
  --policy.path=outputs/pi0_training/checkpoints/last/pretrained_model`}
</CodeBlock>

</details>

<details className="rebot-demo-details">
<summary>[Pi0.5](https://huggingface.co/docs/lerobot/pi05) </summary>

Consulta [Pi0.5](https://huggingface.co/docs/lerobot/pi05)

<CodeBlock language="bash">
{`conda activate lerobot
python -m pip install -e "$HOME/lerobot[feetech,core_scripts,training,pi]"`}
</CodeBlock>

**Entrenamiento**

<CodeBlock language="bash">
{`lerobot-train \\
    --dataset.repo_id=your_dataset \\
    --policy.type=pi05 \\
    --output_dir=./outputs/pi05_training \\
    --job_name=pi05_training \\
    --policy.repo_id=your_repo_id \\
    --policy.pretrained_path=lerobot/pi05_base \\
    --policy.compile_model=true \\
    --policy.gradient_checkpointing=true \\
    --trackio.enable=true \\
    --policy.dtype=bfloat16 \\
    --policy.freeze_vision_encoder=false \\
    --policy.train_expert_only=false \\
    --steps=3000 \\
    --policy.device=cuda \\
    --batch_size=32`}
</CodeBlock>

**Evaluación**

<CodeBlock language="bash">
{`lerobot-rollout \\
  --strategy.type=episodic \\
  --robot.type=so101_follower \\
  --robot.port=/dev/ttyACM0 \\
  --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"},   side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30,fourcc: "MJPG"}}" \\
  --robot.id=my_awesome_follower_arm \\
  --display_data=false \\
  --dataset.no_stamp=true \\
  --dataset.repo_id=seeed/rollout_so101_pi05 \\
  --dataset.single_task="Put lego brick into the transparent box" \\
  --policy.path=outputs/pi05_training/checkpoints/last/pretrained_model`}
</CodeBlock>

</details>

<details className="rebot-demo-details">
<summary>[GR00T N1.5](https://huggingface.co/docs/lerobot/groot) </summary>

Consulta la documentación oficial: [GR00T N1.5](https://huggingface.co/docs/lerobot/groot).

GR00T N1.5 es un modelo fundacional abierto de NVIDIA para el razonamiento robótico y el aprendizaje de habilidades más generales. Es un modelo **multimorfología**: puede recibir entradas multimodales como **lenguaje** e **imágenes**, y ejecutar tareas de manipulación en distintos entornos.

En LeRobot, la clave es establecer el tipo de política en `--policy.type=groot`. Ten en cuenta que GR00T N1.5 tiene requisitos de entorno más exigentes (depende de FlashAttention y requiere una GPU CUDA). Se recomienda primero poner en funcionamiento ACT / Pi0 de principio a fin y después probar GR00T.

**Instalación (importante)**

Según la documentación oficial actual, GR00T N1.5 requiere `flash-attn` y solo puede utilizarse en hardware compatible con CUDA.

Orden recomendado:

1. Prepara primero el entorno base (Python, CUDA, controladores, etc.). **No** instales `lerobot` todavía.
2. Instala PyTorch para tu versión de CUDA (las distintas versiones de CUDA pueden requerir un `--index-url` diferente; sigue la página de instalación de PyTorch).

<CodeBlock language="bash">
{`if ! conda run -n lerobot-groot-n15 python --version >/dev/null 2>&1; then
  conda create -y -n lerobot-groot-n15 python=3.12
fi
conda activate lerobot-groot-n15
pip install torch==2.7.1 torchvision==0.22.1`}
</CodeBlock>

:::tip

Si utilizas una GPU RTX 50 Serie, deben cumplirse los siguientes requisitos: Python=3.10, CUDA=12.8, Torch=2.7.1

El comando de descarga es el siguiente:
<CodeBlock language="bash">
{`if ! conda run -n lerobot-groot-n15 python --version >/dev/null 2>&1; then
  conda create -y -n lerobot-groot-n15 python=3.12
fi
conda activate lerobot-groot-n15
pip install torch==2.7.1 torchvision==0.22.1 torchaudio==2.7.1 --index-url https://download.pytorch.org/whl/cu128`}
</CodeBlock>
:::

3. Instala las dependencias de compilación de `flash-attn` y, a continuación, instala `flash-attn`.

<CodeBlock language="bash">
{`pip install ninja "packaging>=24.2,<26.0"
pip install "flash-attn>=2.5.9,<3.0.0" --no-build-isolation
python -c "import flash_attn; print(f'Flash Attention {flash_attn.__version__} imported successfully')"`}
</CodeBlock>

:::tip

Si utilizas una GPU RTX 50 Serie, debe cumplirse el siguiente requisito: flash_attn=2.8.0

El comando de descarga es el siguiente:
<CodeBlock language="bash">
{`pip install flash_attn==2.8.0.post2 torch==2.7.1 --no-build-isolation`}
</CodeBlock>
:::

4. Instala LeRobot con las dependencias opcionales de `groot` (`lerobot[groot]`).

<CodeBlock language="bash">
{`conda activate lerobot-groot-n15
python -m pip install "lerobot[groot,feetech]==0.5.1"`}
</CodeBlock>

:::tip
Si falla la instalación de `flash-attn`, normalmente se debe a (1) una incompatibilidad entre PyTorch y CUDA, (2) la falta de dependencias de compilación o (3) un entorno demasiado nuevo o demasiado antiguo. Consulta primero la documentación oficial de GR00T y las instrucciones de instalación de PyTorch.
:::

**Entrenamiento (ajuste fino)**

La documentación oficial proporciona un ejemplo con varias GPU mediante `accelerate launch --multi_gpu ...`. Si solo tienes una GPU, puedes empezar por poner en funcionamiento una ejecución de un solo proceso (la compatibilidad y los argumentos exactos dependen de la documentación oficial).

<CodeBlock language="bash">
{`conda activate lerobot-groot-n15
accelerate launch \\
  --multi_gpu \\
  --num_processes=$NUM_GPUS \\
  $(which lerobot-train) \\
  --output_dir=$OUTPUT_DIR \\
  --save_checkpoint=true \\
  --batch_size=$BATCH_SIZE \\
  --steps=$NUM_STEPS \\
  --save_freq=$SAVE_FREQ \\
  --log_freq=$LOG_FREQ \\
  --policy.push_to_hub=true \\
  --policy.type=groot \\
  --policy.repo_id=$REPO_ID \\
  --policy.tune_diffusion_model=false \\
  --dataset.repo_id=$DATASET_ID \\
  --wandb.enable=true \\
  --wandb.disable_artifact=true \\
  --job_name=$JOB_NAME`}
</CodeBlock>

**Validación en el robot (evaluación)**

Después del entrenamiento, puedes evaluar y grabar repeticiones con `lerobot-record`, como con otras políticas. La documentación oficial incluye un ejemplo bimanual; los usuarios de SO101 con un solo brazo no necesitan argumentos del tipo `left_arm_port/right_arm_port`.

<CodeBlock language="bash">
{`conda activate lerobot-groot-n15
lerobot-record \\
  --robot.type=bi_so_follower \\
  --robot.left_arm_config.port=/dev/ttyACM1 \\
  --robot.right_arm_config.port=/dev/ttyACM0 \\
  --robot.id=bimanual_follower \\
  --robot.cameras='{ right: {"type": "opencv", "index_or_path": 0, "width": 640, "height": 480, "fps": 30}, left: {"type": "opencv", "index_or_path": 2, "width": 640, "height": 480, "fps": 30}, top: {"type": "opencv", "index_or_path": 4, "width": 640, "height": 480, "fps": 30} }' \\
  --display_data=true \\
  --dataset.repo_id=\${HF_USER}/eval_groot_bimanual \\
  --dataset.num_episodes=10 \\
  --dataset.single_task="Grab and handover the red cube to the other arm" \\
  --policy.path=\${HF_USER}/groot-bimanual \\
  --dataset.episode_time_s=30 \\
  --dataset.reset_time_s=10`}
</CodeBlock>

Licencia: Apache 2.0 (igual que el repositorio original de GR00T).

</details>

<details className="rebot-demo-details">
<summary>(Opcional) Ajuste fino eficiente en parámetros (PEFT)</summary>

PEFT (ajuste fino eficiente en parámetros) es una familia de métodos y herramientas que ayudan a un modelo grande preentrenado a adaptarse a nuevas tareas **sin actualizar todos los parámetros**. Para las políticas preentrenadas de LeRobot (p. ej., SmolVLA, Pi0), a menudo puedes entrenar solo un pequeño conjunto de parámetros «adaptadores» (p. ej., LoRA) para reducir el uso de VRAM y el coste de entrenamiento, manteniendo un rendimiento cercano al del ajuste fino completo.

**Instalación**

Después de instalar LeRobot con las dependencias opcionales de `peft`, puedes utilizar argumentos relacionados con PEFT durante el entrenamiento.

<CodeBlock language="bash">
{`conda activate lerobot
python -m pip install -e "$HOME/lerobot[feetech,core_scripts,training,peft]"`}
</CodeBlock>

<CodeBlock language="bash">
{`conda activate lerobot
python -m pip install "lerobot[feetech,core_scripts,training,peft] @ git+https://github.com/Seeed-Projects/lerobot.git@d490e472a5d1a207cfe0255caaaf74b6d66e4656"`}
</CodeBlock>

Más conceptos y métodos: [🤗 Documentación de PEFT](https://huggingface.co/docs/peft/index).

**Ejemplo: ajuste fino de SmolVLA con LoRA (subtarea `libero_spatial` de LIBERO)**

Este ejemplo realiza el ajuste fino de `lerobot/smolvla_base` con LoRA en el conjunto de datos `HuggingFaceVLA/libero`. Los nombres de los argumentos dependen de la versión de LeRobot; también se recomienda consultar `lerobot-train --help`.

<CodeBlock language="bash">
{`lerobot-train \\
  --policy.path=lerobot/smolvla_base \\
  --policy.repo_id=\${HF_USER}/my_libero_smolvla_peft \\
  --dataset.repo_id=HuggingFaceVLA/libero \\
  --env.type=libero \\
  --env.task=libero_spatial \\
  --output_dir=outputs/train/my_libero_smolvla_peft \\
  --job_name=my_libero_smolvla_peft \\
  --policy.device=cuda \\
  --steps=10000 \\
  --batch_size=32 \\
  --optimizer.lr=1e-3 \\
  --peft.method_type=LORA \\
  --peft.r=64`}
</CodeBlock>

**Argumentos clave de PEFT**

<div className="wiki-responsive-table" role="group" aria-label="Option or field, Description" tabIndex={0}>

| Opción o campo | Descripción |
| --- | --- |
| `--peft.method_type` | Selecciona el método PEFT. LoRA (adaptador de rango bajo) es una de las opciones más comunes. |
| `--peft.r` | Rango de LoRA. Un rango mayor suele aumentar la capacidad, pero también incrementa el número de parámetros y el uso de VRAM. |

</div>

**Elegir las capas o módulos en los que insertar LoRA (opcional)**

De forma predeterminada, PEFT suele insertar LoRA en las capas de proyección más importantes (p. ej., las de atención `q_proj`, `v_proj`) y también puede abarcar las proyecciones de estado y acción. Si deseas personalizarlo, utiliza `--peft.target_modules`.

Patrones habituales:

1) Proporciona una lista de sufijos de nombres de módulos (ejemplo):

<CodeBlock language="bash">
{`--peft.target_modules="['q_proj', 'v_proj']"`}
</CodeBlock>

2) Proporciona una expresión regular (ejemplo; ajústala a los nombres reales de los módulos del modelo):

<CodeBlock language="bash">
{`--peft.target_modules='(model\\\\.vlm_with_expert\\\\.lm_expert\\\\..*\\\\.(down|gate|up)_proj|.*\\\\.(state_proj|action_in_proj|action_out_proj|action_time_mlp_in|action_time_mlp_out))'`}
</CodeBlock>

**Entrenar completamente algunos módulos (opcional)**

Si deseas entrenar completamente algunos módulos (en lugar de limitarte a insertar LoRA), utiliza `--peft.full_training_modules`. Por ejemplo, para entrenar completamente solo `state_proj`:

<CodeBlock language="bash">
{`--peft.full_training_modules="['state_proj']"`}
</CodeBlock>

**Sugerencia de tasa de aprendizaje (regla general)**

Las tasas de aprendizaje de LoRA suelen ser unas 10 veces mayores que las del ajuste fino completo. Por ejemplo, si el ajuste fino completo suele utilizar `1e-4`, LoRA puede comenzar con `1e-3`. Si utilizas un programador de tasa de aprendizaje, la tasa final suele rondar `1e-4` como referencia.

</details>

<details className="rebot-demo-details">
<summary>(Opcional) Entrenamiento con varias GPU mediante Accelerate</summary>

**Pasos de entrenamiento**

Método 1: Usar opciones de la CLI.

1. Instala `accelerate` en tu entorno `lerobot`.

<CodeBlock language="bash">
{`pip install accelerate`}
</CodeBlock>

2. Inicia el entrenamiento con varias GPU mediante `accelerate launch` y las opciones `--multi_gpu` y `--num_processes`.

<CodeBlock language="bash">
{`accelerate launch \\
--num_processes=2 \\
$(which lerobot-train) \\
--dataset.repo_id=\${HF_USER}/my_dataset \\
--policy.type=act \\
--policy.repo_id=\${HF_USER}/my_trained_policy \\
--output_dir=outputs/train/act_multi_gpu \\
--job_name=act_multi_gpu \\
--trackio.enable=true`}
</CodeBlock>

Opciones principales de `accelerate`:

- `--multi_gpu`: Activa el entrenamiento con varias GPU.
- `--num_processes`: Número de GPU que se utilizarán (normalmente coincide con el número de GPU disponibles en la máquina).
- `--mixed_precision=fp16`: Usa precisión mixta fp16 (si tu hardware lo admite, también puedes usar bf16).

Ten en cuenta que **bf16 requiere compatibilidad de hardware** y no está disponible en todas las GPU.

<div className="wiki-responsive-table" role="group" aria-label="Precision, Hardware support" tabIndex={0}>

| Precisión | Compatibilidad de hardware |
|--|--|
| fp16 | Compatible con casi todas las GPU NVIDIA |
| bf16 | Solo compatible con algunas GPU más recientes (Ampere y posteriores) |

</div>

Si tu GPU no admite bf16, elige fp16 en la configuración de Accelerate o especifica fp16 explícitamente.

Método 2: Usar un archivo de configuración de `accelerate` (opcional).

Si entrenas con varias GPU con frecuencia, puedes guardar la configuración para evitar escribir las mismas opciones repetidamente.

`accelerate config` guarda la configuración de tu hardware (número de GPU, precisión mixta, etc.) en un archivo de configuración, para que no tengas que volver a introducir esas opciones al ejecutar `accelerate launch` más adelante. No cambia la lógica de entrenamiento de LeRobot; solo reduce las entradas repetidas en la CLI.

Si solo usas varias GPU ocasionalmente (o es tu primera vez), puedes omitir este paso sin problema.

En la configuración interactiva, para el caso habitual de «una sola máquina + varias GPU», las opciones típicas son:

- Entorno de cómputo: Esta máquina
- Número de máquinas: 1
- Número de procesos: Número de GPU que deseas usar
- Identificadores de GPU que se usarán: pulsa Intro (usar todas las GPU)
- Precisión mixta: preferiblemente fp16; elige bf16 solo si sabes que tu GPU lo admite

<CodeBlock language="bash">
{`accelerate config`}
</CodeBlock>

<CodeBlock language="bash">
{`accelerate launch --num_processes=2 $(which lerobot-train) \\
--dataset.repo_id=\${HF_USER}/my_dataset \\
--policy.type=act \\
--policy.repo_id=\${HF_USER}/my_trained_policy \\
--output_dir=outputs/train/act_multi_gpu \\
--job_name=act_multi_gpu \\
--trackio.enable=true`}
</CodeBlock>

**Cómo afecta el uso de varias GPU a los hiperparámetros y cómo ajustarlos**

LeRobot no ajusta automáticamente la tasa de aprendizaje ni los pasos de entrenamiento en función del número de GPU, para evitar cambios inadvertidos en el comportamiento del entrenamiento. Esto difiere de algunos otros marcos de entrenamiento distribuido.

Si deseas ajustar los hiperparámetros para varias GPU, un enfoque habitual es:

- **Pasos**: el tamaño efectivo del lote aumenta (batch_size × num_gpus), por lo que puedes reducir los pasos aproximadamente en proporción a `1 / num_gpus` para mantener un número total similar de muestras procesadas.

<CodeBlock language="bash">
{`accelerate launch --num_processes=2 $(which lerobot-train) \\
--batch_size=8 \\
--steps=50000 \\
--dataset.repo_id=lerobot/pusht \\
--policy.type=act`}
</CodeBlock>

- **Tasa de aprendizaje**: dado que cada paso utiliza más muestras, a menudo puedes escalar la tasa de aprendizaje linealmente con el número de GPU:
  new_lr = single_gpu_lr × num_gpus

<CodeBlock language="bash">
{`accelerate launch --num_processes=2 $(which lerobot-train) \\
--optimizer.lr=2e-4 \\
--dataset.repo_id=lerobot/pusht \\
--policy.type=act`}
</CodeBlock>

Estas no son reglas estrictas, sino pautas habituales. Si tienes dudas, también puedes mantener la tasa de aprendizaje y los pasos sin cambios, siempre que el entrenamiento siga siendo estable.

Para obtener información sobre la configuración avanzada y la resolución de problemas, consulta la documentación de Accelerate: [Accelerate](https://huggingface.co/docs/accelerate/index).

</details>

<details className="rebot-demo-details">

<summary>(Opcional) Inferencia asíncrona</summary>

Cuando la inferencia asíncrona no está activada, el flujo de control de LeRobot puede entenderse como una **inferencia secuencial o síncrona convencional**: la política primero predice un segmento de acciones, luego lo ejecuta y solo después espera la siguiente predicción.

En modelos más grandes, esto puede hacer que el robot se detenga de forma perceptible mientras espera el siguiente bloque de acciones.

El objetivo de la inferencia asíncrona es permitir que el robot ejecute el bloque de acciones actual mientras calcula el siguiente por adelantado, lo que reduce el tiempo de inactividad y mejora la capacidad de respuesta.

La inferencia asíncrona se aplica a las políticas compatibles con LeRobot, incluidas las **políticas de acciones basadas en bloques** como **ACT, OpenVLA, Pi0 y SmolVLA**.

Dado que la inferencia está desacoplada del control real, la inferencia asíncrona también permite aprovechar máquinas con mayores recursos de cómputo para realizar la inferencia del robot.

Puedes obtener más información sobre la inferencia asíncrona en el [blog de Hugging Face](https://huggingface.co/blog/async-robot-inference)

Primero, presentemos algunos conceptos básicos:

<div className="wiki-responsive-table" role="group" aria-label="Item, Description" tabIndex={0}>

| Elemento | Descripción |
| --- | --- |
| Cliente | se conecta al brazo robótico y a las cámaras, recopila datos de observación (como imágenes y poses del robot), envía estas observaciones al servidor, recibe los bloques de acciones que devuelve el servidor y los ejecuta en orden. |
| Servidor | el dispositivo que proporciona recursos de cómputo. Recibe datos de las cámaras y del brazo robótico, realiza la inferencia (es decir, el cálculo) para generar bloques de acciones y los envía de vuelta al cliente. Puede ser el mismo dispositivo conectado al brazo robótico y a las cámaras, otro ordenador de la misma red local o un servidor en la nube alquilado en Internet. |
| Bloque de acciones | una secuencia de comandos de acción del brazo robótico obtenida mediante la inferencia de la política en el servidor. |

</div>

Tres escenarios de despliegue para la inferencia asíncrona

1. Despliegue en una sola máquina

El robot, las cámaras, el cliente y el servidor están todos en el mismo dispositivo.

Este es el caso más sencillo: el servidor puede escuchar en 127.0.0.1 y el cliente también puede conectarse a 127.0.0.1:puerto. El ejemplo de comando de la documentación oficial corresponde a este escenario.

2. Despliegue en una LAN

El robot y las cámaras están conectados a un dispositivo ligero, mientras que el servidor de políticas se ejecuta en otra máquina con mayor capacidad de cómputo en la misma red local.

En este caso, el servidor debe escuchar en una dirección accesible desde otras máquinas y el cliente también debe conectarse a la IP de la LAN del servidor, en lugar de a 127.0.0.1.

3. Despliegue entre redes o en la nube

El servidor de políticas se ejecuta en un servidor en la nube accesible públicamente y el cliente se conecta a él a través de Internet.

Este enfoque permite usar la GPU más potente del servidor en la nube. Cuando las condiciones de la red son buenas, el tiempo de ida y vuelta de la red (latencia de red) puede ser relativamente pequeño en comparación con el tiempo de inferencia, aunque esto depende de tu entorno de red real.

Nota de seguridad: el flujo de inferencia asíncrona de LeRobot presenta un riesgo relacionado con gRPC sin autenticación y la deserialización de pickle. Si hay información o servicios importantes en el servidor, no se recomienda exponer el servicio directamente a Internet en un despliegue público. Una opción más segura es usar una VPN o un túnel SSH, o al menos restringir las IP de origen permitidas en el grupo de seguridad a la IP pública de tu propio cliente.

**Primeros pasos para desplegar la inferencia asíncrona**

**Paso 1: Configuración del entorno**

Primero, usa pip para instalar las dependencias adicionales necesarias para la inferencia asíncrona. Tanto el cliente como el servidor deben tener instalado lerobot junto con las dependencias adicionales:

<CodeBlock language="bash">
{`python -m venv "$HOME/.venvs/lerobot-async"
"$HOME/.venvs/lerobot-async/bin/python" -m pip install "lerobot[async,core_scripts,feetech,smolvla]==0.6.1"`}
</CodeBlock>

**Paso 2: Configuración y comprobaciones de red**

1. **Problemas con el proxy**

Si tu terminal actual está configurada para usar un proxy y la conexión se comporta de forma anómala, puedes desactivar temporalmente las variables de entorno del proxy:

<CodeBlock language="bash">
{`unset http_proxy https_proxy ftp_proxy all_proxy HTTP_PROXY HTTPS_PROXY FTP_PROXY ALL_PROXY`}
</CodeBlock>

Nota: el comando anterior solo afecta a la sesión actual de la terminal. Si abres otra ventana de terminal, tendrás que ejecutarlo de nuevo.

2. **Abrir el puerto en el cortafuegos o grupo de seguridad**

Despliegue en una sola máquina: normalmente puedes omitir este paso.

Despliegue en una LAN: debes abrir el puerto de escucha en el servidor.

Ejemplo para abrir el puerto de escucha en una configuración de LAN (ejecútalo en el servidor):

<CodeBlock language="bash">
{`sudo ufw allow 8080/tcp`}
</CodeBlock>

Despliegue en la nube: debes abrir este puerto en el grupo de seguridad del servidor en la nube y se recomienda restringir las IP de origen tanto como sea posible.

Si utilizas un servidor en la nube:

Abre el puerto 8080 en el grupo de seguridad de la consola de administración del servidor o usa otro puerto que ya esté abierto. Cada plataforma de servicios en la nube gestiona esto de forma diferente; consulta la documentación de tu proveedor.

3. **Confirmar la dirección IP**

Este paso puede omitirse en un despliegue en una sola máquina (la dirección IP para una sola máquina siempre es 127.0.0.1).

Si se trata de un despliegue en una LAN:

Debes confirmar y recordar la dirección IP de la LAN del servidor. Cuando el cliente se conecte, debe introducirse la IP de la LAN de la máquina que ejecuta policy_server, no la IP del propio cliente.

Linux / Jetson / Raspberry Pi:

<CodeBlock language="bash">
{`hostname -I`}
</CodeBlock>

Si se muestran varias direcciones, generalmente debes elegir la que corresponda a la interfaz de red de la LAN actual, por ejemplo, 192.168.x.x.

También puedes usar:

<CodeBlock language="bash">
{`ip addr`}
</CodeBlock>

para ver el campo inet de la interfaz de red conectada actualmente.

Windows:

<CodeBlock language="shell">
{`ipconfig`}
</CodeBlock>

Busca un campo como Dirección IPv4 . . . . . . . . . . : 192.168.14.140; esa es la dirección IP de la LAN de ese equipo.

macOS:

<CodeBlock language="bash">
{`ifconfig`}
</CodeBlock>

Busca el campo inet correspondiente a la interfaz de red conectada actualmente; esa es la dirección IP de la LAN.

Debemos recordar la dirección IP de la LAN del servidor. Usaremos `<LAN IP address>` para referirnos a ella.

Si se trata de una implementación en un servidor en la nube:

Busca la IP pública en el panel de control del servidor. Normalmente se denomina de alguna de las siguientes maneras:

IPv4 pública

IP externa

Dirección IP pública

EIP

IP pública

Debemos recordar la dirección IP pública. Usaremos `<server public IP>` para referirnos a ella.

4. **Prueba de conexión**

Implementación en un solo equipo: se puede omitir este paso

Implementación en LAN / nube: se recomienda comprobar desde el cliente si se puede acceder al puerto del servidor. A continuación se muestran ejemplos de pruebas:

Ejemplo de LAN: ejecuta en el cliente

<CodeBlock language="bash">
{`nc -vz "YOUR_SERVER_IP" 8080`}
</CodeBlock>

Ejemplo de nube: ejecuta en el cliente

<CodeBlock language="bash">
{`nc -vz "YOUR_SERVER_IP" 8080`}
</CodeBlock>

**Paso 3: Iniciar el servicio**

**Escenario A: Implementación en un solo equipo**

Inicia el servicio local en una terminal:

<CodeBlock language="bash">
{`"$HOME/.venvs/lerobot-async/bin/python" -m lerobot.async_inference.policy_server \\
--host=127.0.0.1 \\
--port=8080`}
</CodeBlock>

Una vez que se inicie correctamente, debes mantener esta terminal abierta. Tendrás que abrir una nueva terminal para ejecutar otros comandos.

**Escenario B: Implementación en LAN**

Ejecuta en el servidor:

<CodeBlock language="bash">
{`"$HOME/.venvs/lerobot-async/bin/python" -m lerobot.async_inference.policy_server \\
--host=0.0.0.0 \\
--port=8080`}
</CodeBlock>

En este caso, cuando el cliente se conecte, `--server_address` debe ser la dirección IP de la LAN del servidor, por ejemplo, `<LAN IP address>:8080`.

**Escenario C: Implementación en un servidor en la nube**

Ejecuta en el servidor:

<CodeBlock language="bash">
{`"$HOME/.venvs/lerobot-async/bin/python" -m lerobot.async_inference.policy_server \\
--host=0.0.0.0 \\
--port=8080`}
</CodeBlock>

En este caso, cuando el cliente se conecte, `--server_address` debe ser la dirección IP pública del servidor, por ejemplo, `<server public IP>:8080`.

**Paso 4: Elegir los parámetros de inferencia**

Ejecuta en el cliente:

<CodeBlock language="bash">
{`"$HOME/.venvs/lerobot-async/bin/python" -m lerobot.async_inference.robot_client \\
--server_address="YOUR_SERVER_IP:8080" \\
--robot.type=so100_follower \\
--robot.port=/dev/tty.usbmodem585A0076841 \\
--robot.id=follower_so100 \\
--robot.cameras="{ laptop: {type: opencv, index_or_path: 0, width: 1920, height: 1080, fps: 30}, phone: {type: opencv, index_or_path: 0, width: 1920, height: 1080, fps: 30}}" \\
--task="dummy" \\
--policy_type=your_policy_type \\
--pretrained_name_or_path=user/model \\
--policy_device=cuda \\
--actions_per_chunk=50 \\
--chunk_size_threshold=0.5 \\
--aggregate_fn_name=weighted_average \\
--debug_visualize_queue_size=True`}
</CodeBlock>

Explicación de los parámetros:

- `--server_address`

Especifica la dirección y el puerto del servidor de políticas. `<ip address>` debe sustituirse por 127.0.0.1 (equipo local), `<LAN IP address>` (LAN) o `<server public IP>` (servidor en la nube).

- `--robot.type, --robot.port, --robot.id, --robot.cameras`

Parámetros de los dispositivos de hardware. Deben coincidir con los parámetros utilizados durante la recopilación del conjunto de datos.

- `--task`

La descripción de la tarea. Las políticas de visión y lenguaje, como SmolVLA, pueden determinar el objetivo de la acción a partir del texto de la tarea.

- `--policy_type`

Sustituye este valor por el nombre de la política específica, por ejemplo:

- smolvla

- act

- `--pretrained_name_or_path`

Este valor debe sustituirse por la ruta del modelo en el servidor o por una ruta de modelo en Hugging Face.

- `--policy_device`

Especifica el dispositivo de inferencia utilizado en el servidor.

Puede ser cuda, mps o cpu.

- `--actions_per_chunk=50`

Especifica cuántas acciones se generan en cada inferencia.

Cuanto mayor sea este valor:

Ventaja: el búfer de acciones tiene más capacidad, por lo que es menos probable que se agote
Desventaja: el horizonte de predicción es más largo, por lo que el error de control puede acumularse de forma más notable

- `--chunk_size_threshold=0.5`

Especifica cuándo solicitar al servidor el siguiente bloque de acciones.

Es un umbral, normalmente comprendido entre 0 y 1.

Puede entenderse así: cuando la proporción restante de la cola de acciones actual cae por debajo de este umbral, el cliente envía una nueva observación por adelantado y solicita el siguiente bloque de acciones.

Establecerlo aquí en 0.5 significa que:

cuando se ha consumido aproximadamente la mitad del bloque de acciones actual

el cliente comienza a solicitar el siguiente bloque de acciones

Cuanto mayor sea este valor, más frecuentemente se enviarán solicitudes y más rápido responderá el sistema, pero también aumentará la carga del servidor.

Cuanto menor sea este valor, más se aproximará el comportamiento al de la inferencia síncrona.

- `--aggregate_fn_name=weighted_average`

Especifica el método de agregación para los intervalos de acciones superpuestos.

En la inferencia asíncrona, cuando el bloque de acciones anterior aún no se ha ejecutado por completo, es posible que el nuevo bloque ya haya llegado.

En ese caso, los dos bloques se superponen durante parte del intervalo de tiempo y se necesita una función de agregación para combinarlos en la acción final ejecutada.

El significado de weighted_average es:

usar una media ponderada para fusionar la parte superpuesta.

Esto suele suavizar la transición entre acciones y reducir los cambios bruscos.

- `--debug_visualize_queue_size=True`

Indica si se debe visualizar el tamaño de la cola de acciones durante la ejecución.

Al activarlo, puedes ver más directamente si la cola se vacía con frecuencia, lo que ayuda a ajustar actions_per_chunk y chunk_size_threshold.

**Paso 5: Ajustar los parámetros según el comportamiento del robot**

En la inferencia asíncrona, hay dos parámetros adicionales que deben ajustarse y que no existen en la inferencia síncrona:

Parámetro Valor inicial sugerido Descripción

actions_per_chunk 50 Número de acciones que la política genera a la vez. Valores habituales: 10–50.

chunk_size_threshold 0.5 Cuando la proporción restante de la cola de acciones es ≤ chunk_size_threshold, el cliente envía una nueva solicitud de bloque de acciones. El intervalo de valores es [0, 1].

Cuando --debug_visualize_queue_size=True, se representa gráficamente el cambio en el tamaño de la cola de acciones durante la ejecución.

La inferencia asíncrona debe mantener este equilibrio: la velocidad a la que el servidor genera bloques de acciones debe ser mayor o igual que la velocidad a la que el cliente los consume. De lo contrario, la cola de acciones se vaciará y el robot volverá a moverse a tirones (esto se observa cuando la curva llega al fondo en la visualización de la cola).

La velocidad a la que el servidor genera bloques de acciones depende de factores como el tamaño del modelo, el tipo de dispositivo, la VRAM / memoria y la potencia de cálculo de la GPU.

La velocidad a la que el cliente consume bloques de acciones depende de los fps de ejecución configurados.

Si la cola se vacía con frecuencia, debes aumentar actions_per_chunk, aumentar chunk_size_threshold o reducir los fps.

Si la curva de la cola fluctúa con frecuencia, pero las acciones restantes en la cola siempre son suficientes, puedes reducir chunk_size_threshold de forma adecuada.

En general:

el intervalo empírico de actions_per_chunk es 10–50

el intervalo empírico de chunk_size_threshold es 0.5–0.7; al ajustarlo, se recomienda comenzar en 0.5 y aumentarlo gradualmente

</details>

Si encuentras el siguiente error:

<CodeBlock language="bash">
{`TypeError: stack(): argument 'tensors' (position 1) must be tuple of Tensors, not Column`}
</CodeBlock>

Prueba a ejecutar el siguiente comando para resolverlo:

<CodeBlock language="bash">
{`python -m pip install "datasets>=4.8,<6"`}
</CodeBlock>

El entrenamiento debería tardar varias horas. Encontrarás los puntos de control en `outputs/train/act_so100_test/checkpoints`.

Para reanudar el entrenamiento desde un punto de control, a continuación se muestra un comando de ejemplo para reanudar desde el punto de control `last` de la política `act_so101_test`:

<CodeBlock language="bash">
{`lerobot-train \\
  --config_path=outputs/train/act_so101_test/checkpoints/last/pretrained_model/train_config.json \\
  --resume=true`}
</CodeBlock>

**Subir puntos de control de la política**

Una vez finalizado el entrenamiento, sube el punto de control más reciente con:

<CodeBlock language="bash">
{`hf upload \${HF_USER}/act_so101_test \\
  outputs/train/act_so101_test/checkpoints/last/pretrained_model`}
</CodeBlock>

También puedes subir puntos de control intermedios con:

<CodeBlock language="bash">
{`CKPT=010000
hf upload \${HF_USER}/act_so101_test\${CKPT} \\
  outputs/train/act_so101_test/checkpoints/\${CKPT}/pretrained_model`}
</CodeBlock>

</section>

<section className="section-card" aria-labelledby="community-showcase">

## Muestra comunitaria de Seeed SO-101 {#community-showcase}

<So101CommunityShowcase language="es" />

</section>

## Preguntas frecuentes

<section id="faq" className="section-card">
  <div className="section-title">
    <span>Preguntas frecuentes</span>
    <h2>Preguntas frecuentes</h2>
    <p>Solución centralizada de problemas relacionados con puertos, ID de servos, ffmpeg, cámaras, conjuntos de datos, evaluación y entrenamiento.</p>
  </div>

<details className="rebot-demo-details">
<summary>¿Qué repositorio de LeRobot debo usar?</summary>

Usa el repositorio recomendado en esta wiki:

<CodeBlock language="bash">
{`git clone https://github.com/Seeed-Projects/lerobot.git ~/lerobot`}
</CodeBlock>

Esta versión se ha verificado con SO-ARM10x. El repositorio original de LeRobot cambia rápidamente, por lo que los argumentos de los comandos, los formatos de los conjuntos de datos y las dependencias pueden diferir de los de este tutorial.

</details>

<details className="rebot-demo-details">
<summary>`Motor 'gripper' was not found` durante la configuración del ID del servo</summary>

Si aparece el siguiente error:

<CodeBlock language="text">
{`Motor 'gripper' was not found, Make sure it is connected`}
</CodeBlock>

comprueba que el cable de comunicación esté conectado correctamente y que el bus de servos reciba la tensión adecuada.

</details>

<details className="rebot-demo-details">
<summary>`Could not connect on port "/dev/ttyACM0"`</summary>

Si `/dev/ttyACM0` existe pero LeRobot no puede conectarse, normalmente faltan los permisos del puerto serie. Ejecuta:

<CodeBlock language="bash">
{`sudo chmod 666 /dev/ttyACM*`}
</CodeBlock>

Comprueba también que los brazos líder y seguidor estén asignados a los puertos esperados.

</details>

<details className="rebot-demo-details">
<summary>`No valid stream found in input file`</summary>

Si aparece:

<CodeBlock language="text">
{`No valid stream found in input file. Is -1 of the desired media type?`}
</CodeBlock>

instala ffmpeg 7.1.1:

<CodeBlock language="bash">
{`conda install ffmpeg=7.1.1 -c conda-forge`}
</CodeBlock>

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/lekiwi/No valid stream.png" alt="No valid stream error" />
</div>

</details>

<details className="rebot-demo-details">
<summary>Falló la lectura sincronizada de `Present_Position`</summary>

Si aparece:

<CodeBlock language="text">
{`ConnectionError: Failed to sync read 'Present_Position' on ids=[1,2,3,4,5,6] after 1 tries. [TxRxResult] There is no status packet!`}
</CodeBlock>

comprueba que el brazo correspondiente esté encendido y que los cables de datos de los servos de bus no estén sueltos ni desconectados. Si el LED de un servo está apagado, es posible que el cable anterior a ese servo esté suelto.

</details>

<details className="rebot-demo-details">
<summary>`Magnitude 30841 exceeds 2047` durante la calibración</summary>

Si aparece:

<CodeBlock language="text">
{`Magnitude 30841 exceeds 2047 (max for sign_bit_index=11)`}
</CodeBlock>

apaga y reinicia el brazo y, a continuación, vuelve a calibrarlo. Si el problema persiste, utiliza la herramienta de calibración rápida de Seeed Studio SoARM para calibrar la posición central y verificar los ID de los servos; después, vuelve a calibrar el brazo completo.

</details>

<details className="rebot-demo-details">
<summary>¿Cómo vuelvo a calibrar después de una reparación o sustitución de piezas?</summary>

Elimina los archivos de calibración antiguos y vuelve a calibrar:

<CodeBlock language="bash">
{`rm -rf ~/.cache/huggingface/lerobot/calibration/robots
rm -rf ~/.cache/huggingface/lerobot/calibration/teleoperators`}
</CodeBlock>

La información de calibración se almacena como archivos JSON en estos directorios. Si el hardware cambia pero se conservan los archivos de calibración antiguos, LeRobot podría reutilizar valores de compensación obsoletos.

</details>

<details className="rebot-demo-details">
<summary>Los atajos de teclado no funcionan durante la grabación</summary>

Si la flecha derecha, la flecha izquierda o la tecla ESC no responden durante la grabación del conjunto de datos, comprueba primero que la variable de entorno `$DISPLAY` esté configurada. También puedes probar a instalar una versión anterior de `pynput`:

<CodeBlock language="bash">
{`pip install pynput==1.6.8`}
</CodeBlock>

</details>

<details className="rebot-demo-details">
<summary>¿Cómo debo gestionar los episodios fallidos durante la grabación?</summary>

Si el objeto se cae, la pinza no lo agarra o la calidad del episodio es deficiente, devuelve el brazo a una posición de reposo segura y pulsa la flecha izquierda para descartar y volver a grabar el episodio. Si la tarea termina antes de tiempo y el robot ha vuelto a la posición de reposo, pulsa la flecha derecha para pasar al siguiente episodio sin esperar a que transcurra todo el tiempo restante.

</details>

<details className="rebot-demo-details">
<summary>¿A qué debo prestar atención durante la recopilación del conjunto de datos?</summary>

Mantén estables la posición y el ángulo de la cámara, así como la iluminación ambiental. Evita fondos inestables o peatones en el campo de visión de la cámara, ya que las grandes diferencias entre el entorno de grabación y el de despliegue pueden provocar que la política falle.

Establece un valor suficientemente alto para `--dataset.num_episodes` antes de comenzar. No detengas manualmente la grabación a mitad de proceso salvo que sea necesario, ya que las estadísticas del conjunto de datos, como la media y la varianza, se calculan al finalizar la recopilación y son necesarias para el entrenamiento.

</details>

<details className="rebot-demo-details">
<summary>¿Cómo elimino o modifico los conjuntos de datos grabados?</summary>

Para eliminar o editar conjuntos de datos grabados, consulta el tutorial de la herramienta de conjuntos de datos:

[Herramienta de conjuntos de datos](/es/lerobot_dataset_tool)

</details>

<details className="rebot-demo-details">
<summary>No se pueden leer los datos de imagen de la cámara USB</summary>

Evita conectar la cámara USB a través de un concentrador USB. Conéctala directamente al dispositivo, preferiblemente mediante un puerto USB 3.0, para garantizar un ancho de banda suficiente para la transmisión de imágenes.

</details>

<details className="rebot-demo-details">
<summary>Tiempo de espera agotado o número de serie incorrecto de la cámara Orbbec</summary>

Si se agota el tiempo de espera mientras se esperan fotogramas, desconecta y vuelve a conectar la cámara. Si aparece:

<CodeBlock language="text">
{`No Orbbec camera found for 'XXXX'`}
</CodeBlock>

ejecuta el comando de detección de cámaras y actualiza `serial_number_or_name` con el número de serie real:

<CodeBlock language="bash">
{`conda run --no-capture-output -n lerobot-depth lerobot-find-cameras orbbec`}
</CodeBlock>

</details>

<details className="rebot-demo-details">
<summary>`File exists` durante la evaluación</summary>

Si la evaluación indica que ya existe un directorio `eval_`, elimina primero la carpeta de evaluación existente y vuelve a ejecutar el programa.

<CodeBlock language="text">
{`File exists: 'home/xxxx/.cache/huggingface/lerobot/xxxxx/seeed/eval_xxxx'`}
</CodeBlock>

</details>

<details className="rebot-demo-details">
<summary>`mean is infinity` durante la evaluación</summary>

Si aparece:

<CodeBlock language="text">
{`mean is infinity. You should either initialize with stats as an argument or use a pretrained model`}
</CodeBlock>

asegúrate de que las claves de cámara en `--robot.cameras`, como `front` y `side`, coincidan exactamente con las utilizadas durante la grabación del conjunto de datos.

</details>

<details className="rebot-demo-details">
<summary>`TypeError: stack(): argument 'tensors' must be tuple of Tensors`</summary>

Si aparece:

<CodeBlock language="text">
{`TypeError: stack(): argument 'tensors' (position 1) must be tuple of Tensors, not Column`}
</CodeBlock>

prueba a instalar la versión compatible de datasets:

<CodeBlock language="bash">
{`python -m pip install "datasets>=4.8,<6"`}
</CodeBlock>

</details>

<details className="rebot-demo-details">
<summary>`rerun` no tiene el atributo `scalar`</summary>

Si aparece:

<CodeBlock language="text">
{`AttributeError: module 'rerun' has no attribute 'scalar'. Did you mean: 'scalars'?`}
</CodeBlock>

instala una versión anterior del SDK de rerun:

<CodeBlock language="bash">
{`pip3 install rerun-sdk==0.23`}
</CodeBlock>

</details>

<details className="rebot-demo-details">
<summary>¿Cuánto suele durar el entrenamiento de ACT?</summary>

Como referencia aproximada, entrenar ACT con 50 episodios tarda unas 6 horas en una RTX 3060 de 8 GB para portátil y unas 2–3 horas en una RTX 4090 o A100. El tiempo real depende del tamaño del conjunto de datos, la resolución de las imágenes, el tamaño del lote y el hardware.

</details>

:::tip
Si encuentras problemas de software o dependencias sin resolver después de consultar estas preguntas frecuentes, notifícalos en el [repositorio de GitHub de LeRobot](https://github.com/huggingface/lerobot) o en el [canal de Discord de LeRobot](https://discord.gg/8TnwDdjFGU).
:::

</section>


## Citas

<section id="references" className="section-card">
  <div className="section-title">
    <span>Referencias</span>
    <h2>Citas</h2>
    <p>Documentación, proyectos, artículos y recursos externos relacionados.</p>
  </div>

[Documento en chino](https://wiki.seeedstudio.com/cn/lerobot_so100m_new/)

Proyecto TheRobotStudio: [SO-ARM10x](https://github.com/TheRobotStudio/SO-ARM100)

Proyecto Huggingface: [Lerobot](https://github.com/huggingface/lerobot/tree/main)

Dnsty: [Jetson Containers](https://github.com/dusty-nv/jetson-containers/tree/master/packages/robots/lerobot)

[Jetson AI Lab](https://www.jetson-ai-lab.com/lerobot.html)

[Diffusion Policy](https://diffusion-policy.cs.columbia.edu/)

[ACT o ALOHA](https://tonyzhaozh.github.io/aloha/)

[TDMPC](https://www.nicklashansen.com/td-mpc/)

[VQ-BeT](https://sjlee.cc/vq-bet/)

</section>

## Soporte técnico y debate sobre productos

<section id="support" className="section-card">
  <div className="section-title">
    <span>Soporte</span>
    <h2>Soporte técnico y debate sobre productos</h2>
    <p>Contacta con Seeed Studio y participa en los debates de la comunidad para resolver dudas sobre los productos.</p>
  </div>

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintas formas de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para adaptarnos a diferentes preferencias y necesidades.


<div className="path-grid">
  <a className="path-card" href="https://forum.seeedstudio.com/" target="_blank" rel="noopener noreferrer"><strong>Foro</strong><span>Haz preguntas técnicas y sobre productos en el foro de Seeed.</span></a>
  <a className="path-card" href="https://www.seeedstudio.com/contacts" target="_blank" rel="noopener noreferrer"><strong>Soporte por correo electrónico</strong><span>Contacta directamente con el soporte de Seeed Studio.</span></a>
  <a className="path-card" href="https://discord.gg/eWkprNDMU7" target="_blank" rel="noopener noreferrer"><strong>Discord</strong><span>Únete a la comunidad de Seeed en Discord.</span></a>
  <a className="path-card" href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" target="_blank" rel="noopener noreferrer"><strong>Debate en GitHub</strong><span>Debate sobre el contenido de la wiki y los problemas de documentación.</span></a>
</div>


</section>

</div>
