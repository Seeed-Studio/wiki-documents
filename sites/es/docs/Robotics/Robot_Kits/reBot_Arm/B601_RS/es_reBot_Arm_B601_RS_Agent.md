---
description: Configure wrc_demo en el reBot Arm B601-RS, verifíquelo en modo Mock, configure los modelos de visión y de tarea, calibre la cámara cenital y ejecute una demo de pick-and-place.
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.png
title: B601-RS Agent Claw
keywords:
  - wrc_demo
  - reBot Arm B601-RS
  - agarre visual
  - modelo de visión y lenguaje
  - Qwen3-VL
  - YOLOE
  - calibración mano-ojo
  - conda
  - tutorial
slug: /wrc_demo_tutorial
last_update:
  date: 2026-11-11
  author: Seeed Studio
translation:
  skip: [zh-CN]
createdAt: '2026-06-15'
updatedAt: '2026-11-11'
url: https://wiki.seeedstudio.com/es/wrc_demo_tutorial/
---

import '/src/css/rebot-wiki-style.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Marco de diseño de un agente de IA con cuerpo físico para el reBot Arm B601-RS

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.png" alt="reBot Arm B601-RS" />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-B601-RS-Disassembly-Kit-Version-with-Power-Supply-Bundle.html" target="_blank" rel="noopener noreferrer">
    <span>Comprar ahora</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

<p align="center">
  <a href="https://github.com/TheMoonAstronaut/wrc/blob/main/LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="Licencia: MIT" />
  </a>
  <img src="https://img.shields.io/badge/Python-3.10+-blue.svg" alt="Versión de Python" />
  <img src="https://img.shields.io/badge/Platform-Ubuntu%2022.04+-orange.svg" alt="Plataforma compatible" />
  <img src="https://img.shields.io/badge/Camera-RGB--D-green.svg" alt="Cámara RGB-D" />
  <img src="https://img.shields.io/badge/Brain-VLM-purple.svg" alt="Modelo visión-lenguaje" />
</p>

<p align="center">
  <strong>Comandos en lenguaje natural · Agarre visual · Calibración mano-ojo · Modelos locales y en la nube · Extensiones MCP</strong>
</p>

Esta guía muestra cómo ejecutar [wrc_demo](https://github.com/TheMoonAstronaut/wrc) en el reBot Arm B601-RS. El proyecto traduce comandos en lenguaje natural a habilidades del robot, localiza objetos con una cámara de profundidad y usa Pinocchio para resolver las poses del brazo. Verifique el software en modo Mock antes de conectar el brazo para la calibración y el pick-and-place.

<p align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_agent/agent3.PNG" alt="Demostración de agarre visual con wrc_demo en el reBot Arm B601-RS" />
</p>

## Características del proyecto

- Los comandos habituales usan plantillas Reflex. Los comandos que coinciden con experiencia previa usan Habit. El modelo configurado planifica el resto de las tareas.
- YOLOE proporciona detección de vocabulario abierto y segmentación de instancias. Los datos de profundidad y los extrínsecos mano-ojo localizan los objetos en el marco base del brazo.
- `SafetyHarness` comprueba los waypoints transmitidos. El directorio de ejecución guarda las llamadas de habilidades y los fotogramas clave para diagnosticar detección, planificación y ejecución.
- El runtime de habilidades, la pasarela MCP y los backends Mock permiten probar la orquestación de tareas antes de conectar el hardware.

<p align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_agent/agent2.PNG" alt="Demostración de un agente de IA con cuerpo físico en el reBot Arm B601-RS" />
</p>

## Especificaciones

| Elemento | Configuración |
| --- | --- |
| Brazo | reBot Arm B601-RS, 6 grados de libertad más pinza, bus RobStride |
| Comunicación | SocketCAN, interfaz predeterminada `can0`, 1 Mbps |
| Cámara cenital | Orbbec Gemini 2, RealSense D435i o RealSense D405, montaje fijo eye-to-hand |
| Detector | YOLOE-26s-seg de forma predeterminada, con el codificador de texto MobileCLIP2-B |
| Backends de modelo | Qwen3-VL local, Anthropic, API compatibles con OpenAI, MiniMax y Mock |
| Entorno recomendado | Ubuntu 22.04, Python 3.10 y el entorno Conda `wrc-demo` |
| Recursos del host | Se recomiendan al menos 16 GB de RAM y 10 GB de disco libre. El ejemplo local de Qwen3-VL usa 8 GB de VRAM como referencia. Los requisitos reales dependen del modelo y de la configuración de inferencia. |

## Lista de materiales

| Pieza | Cantidad | Propósito |
| --- | --- | --- |
| reBot Arm B601-RS con pinza | 1 | Recoger y colocar objetos |
| Adaptador CAN y cable | 1 juego | Conectar el brazo al host |
| Adaptador de alimentación de 48 V | 1 | Alimentar el brazo |
| Orbbec Gemini 2, RealSense D435i o RealSense D405, con cable USB 3.0 y soporte fijo | 1 juego | Capturar datos RGB-D cenitales |
| Tablero de calibración ArUco | 1 | Recoger muestras de calibración mano-ojo |
| Host Ubuntu | 1 | Ejecutar detección, planificación y control |

La verificación Mock requiere un host y Conda. Antes de operar el brazo real, siga la [guía de inicio de B601-RS](https://wiki.seeedstudio.com/es/rebot_b601_rs_getting_started/) para montar el brazo, configurar los ID de motor y establecer la posición cero. Conecte la alimentación al brazo y, después, conecte el adaptador CAN y la cámara al host.

## Elegir una ruta de inferencia

La ruta de inferencia determina dónde se ejecuta el modelo de planificación de tareas. Ambas rutas ejecutan YOLOE, leen datos de profundidad y controlan el brazo en el host.

| Ruta | Requisitos del host | Detección de objetos en el dispositivo | Planificación de tareas |
| --- | --- | --- | --- |
| 1. Inferencia local | GPU NVIDIA compatible y controlador | Compilación CUDA de PyTorch con `detector.device: cuda:0` | Servidor vLLM local que ejecuta Qwen3-VL |
| 2. Inferencia en la nube | CPU Intel y acceso a una API en la nube | Compilación CPU de PyTorch con `detector.device: cpu` | Modelo seleccionado a través de su API en la nube |

Use la misma pestaña al instalar PyTorch, configurar el modelo de tarea y lanzar la demo. Ambas rutas comparten el SDK de la cámara, los pesos de YOLOE y los pasos de calibración mano-ojo.

## Configurar el entorno

### Instalación y verificación

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

#### Paso 1. Clonar el repositorio y crear el entorno Conda

Instale Git y [Miniforge](https://conda-forge.org/miniforge/) u otra distribución de Conda. Después de clonar, ejecute el resto de los comandos desde la raíz del repositorio `wrc`. Cuando abra un terminal nuevo, vuelva a este directorio y active el entorno.

```bash
git clone https://github.com/TheMoonAstronaut/wrc.git
cd wrc
conda env create -f environment.yml
conda activate wrc-demo
python --version
command -v wrc-demo
```

Compruebe que Python informa la versión 3.10 y que `wrc-demo` se resuelve dentro del entorno Conda activo. El `environment.yml` del repositorio instala el proyecto y sus dependencias. A continuación, instale y verifique la compilación de PyTorch para su ruta de inferencia.

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

#### Paso 2. Instalar PyTorch para su ruta de inferencia

Con el entorno `wrc-demo` activo, seleccione una pestaña a continuación. Los comandos usan las versiones del tutorial de agarre visual y pueden sustituir otra compilación de la misma versión.

<Tabs groupId="rebot-agent-inference" defaultValue="local">
<TabItem value="local" label="1. Inferencia local (GPU NVIDIA)">

Ejecute `nvidia-smi` para comprobar que el controlador reconoce su GPU. El ejemplo usa la compilación CUDA 12.8. Elija una versión compatible con su GPU y su controlador. [Versiones de PyTorch](https://pytorch.org/get-started/previous-versions/)

```bash
nvidia-smi
PYTHONNOUSERSITE=1 python -m pip install \
  'torch==2.9.1+cu128' 'torchvision==0.24.1+cu128' 'torchaudio==2.9.1+cu128' \
  --index-url https://download.pytorch.org/whl/cu128
python -c "import torch; print(torch.__version__, torch.version.cuda, torch.cuda.is_available()); print(torch.rand(2, 3, device='cuda'))"
```

Compruebe que la versión termina en `+cu128`, que la disponibilidad de CUDA es `True` y que el comando imprime un tensor CUDA. En `configs/demo.yaml`, establezca `device` bajo la sección `detector` existente en `cuda:0`. Esto verifica la instalación de PyTorch que usa YOLOE. Configure vLLM para la planificación de tareas en el paso posterior de configuración del modelo.

:::tip La biblioteca CUDA no se carga
Si al importar PyTorch se informa que falta `libcudart.so`, compruebe que el controlador coincide con el wheel. Después, instale el hook de activación de Conda del repositorio si es necesario.

```bash
bash scripts/install_nvidia_libs_hook.sh
conda deactivate
conda activate wrc-demo
python -c "import torch; print(torch.cuda.is_available())"
```
:::

</TabItem>
<TabItem value="cloud" label="2. Inferencia en la nube (CPU + API)">

En un host que solo tiene CPU Intel, instale PyTorch desde el índice de wheels de CPU. En esta configuración, YOLOE se ejecuta en la CPU.

```bash
PYTHONNOUSERSITE=1 python -m pip install \
  'torch==2.9.1+cpu' 'torchvision==0.24.1+cpu' 'torchaudio==2.9.1+cpu' \
  --index-url https://download.pytorch.org/whl/cpu
python -c "import torch; print(torch.__version__, torch.version.cuda, torch.cuda.is_available()); print(torch.rand(2, 3))"
```

Compruebe que la versión termina en `+cpu`, que la compilación CUDA es `None`, que la disponibilidad de CUDA es `False` y que el comando imprime un tensor CPU. En `configs/demo.yaml`, establezca `device` bajo `detector` en `cpu`.

</TabItem>
</Tabs>

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">3</span>
<div className="rebot-step-content">

#### Paso 3. Verificar en modo Mock

```bash
wrc-demo --camera mock --arm mock --llm mock \
  --task "go home" --no-view --no-serve
```

Compruebe que el informe de la tarea muestra `success: True`. Este comando usa una cámara, un brazo y un modelo simulados para verificar el punto de entrada y el flujo de la tarea. También puede ejecutar las pruebas de calibración y configuración del repositorio.

```bash
cd ~/wrc
pytest tests/test_extrinsics_loader.py \
       tests/test_hand_eye_compensation_per_camera.py \
       tests/test_demo_yaml_llm_profile.py -q
```

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">4</span>
<div className="rebot-step-content">

#### Paso 4. Instalar las dependencias del sistema y de la cámara para el brazo real

Ejecute este paso desde la raíz del repositorio `wrc`. Seleccione la pestaña de la cámara que haya conectado.

<div className="rebot-step-flow rebot-step-flow--substeps">
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">4.1</span>
<div className="rebot-step-content">

##### 4.1 Instalar las dependencias comunes del sistema

```bash
sudo apt update
sudo apt install -y libusb-1.0-0-dev ffmpeg git can-utils
```

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">4.2</span>
<div className="rebot-step-content">

##### 4.2 Instalar el SDK y configurar la cámara

Establezca `camera.profile` en `configs/demo.yaml`. La calibración mano-ojo y la demo con hardware real leen este ajuste.

```yaml
camera:
  profile: orbbec_overhead
```

| Cámara conectada | `camera.profile` | Archivo de configuración de la cámara |
| --- | --- | --- |
| Orbbec Gemini 2 | `orbbec_overhead` | `configs/cameras/orbbec_overhead.yaml` |
| RealSense D435i | `d435i` | `configs/cameras/d435i.yaml` |
| RealSense D405 | `d405` | `configs/cameras/d405.yaml` |

<Tabs groupId="rebot-agent-camera-sdk" defaultValue="orbbec">
<TabItem value="orbbec" label="Orbbec Gemini 2">

Instale el SDK de la cámara por separado en el entorno `wrc-demo`. Después, siga las [instrucciones del SDK de Orbbec para Linux](https://github.com/orbbec/pyorbbecsdk) para configurar las reglas udev.

```bash
PYTHONNOUSERSITE=1 python -m pip install "pyorbbecsdk2>=2.1.1"
```

Desconecte y vuelva a conectar la cámara después de configurar las reglas.

:::tip Falla la instalación del SDK de Orbbec
Si pip informa `resolution-too-deep`, compruebe que está instalando el SDK por separado en el entorno Conda activo. Consulte el [SDK de Python de Orbbec](https://github.com/orbbec/pyorbbecsdk) para instalarlo desde el código fuente.
:::

</TabItem>
<TabItem value="realsense" label="RealSense D435i / D405">

Instale `pyrealsense2` en el entorno `wrc-demo` y conecte la cámara por USB 3. [SDK de Python de RealSense](https://pypi.org/project/pyrealsense2/)

```bash
PYTHONNOUSERSITE=1 python -m pip install pyrealsense2
```

El rango de profundidad ideal es de 7–50 cm para la D405 y de 0.3–3 m para la D435i. Al cambiar a una D405, compruebe que el tablero de calibración y los objetivos de agarre quedan dentro del rango después de montar la cámara. El perfil de la D405 usa de forma predeterminada flujos de color y profundidad de 848 × 480 a 15 FPS. [Especificaciones de las cámaras RealSense](https://www.realsenseai.com/compare-depth-cameras/)

</TabItem>
</Tabs>

Después de guardar el perfil e instalar el SDK correspondiente, ejecute `wrc-calib-top --list`. Compruebe que la lista incluye el número de serie de su cámara antes de continuar con la calibración mano-ojo.

</div>
</section>
</div>

</div>
</section>
</div>

## Preparar el modelo de visión

Ambas rutas de inferencia usan YOLOE para la detección en el dispositivo. El proyecto usa de forma predeterminada `models/yoloe-26s-seg.pt` y MobileCLIP2-B para codificar los nombres de clase. Con el entorno `wrc-demo` activo, ejecute el comando siguiente desde la raíz del repositorio. La primera vez que configure clases de texto, Ultralytics intenta instalar el tokenizador CLIP y descargar `mobileclip2_b.ts` al directorio actual. [Instrucciones de instalación de Ultralytics](https://docs.ultralytics.com/models/yoloe#installation-and-requirements)

```bash
PYTHONNOUSERSITE=1 python -c "from ultralytics import YOLOE; model = YOLOE('models/yoloe-26s-seg.pt'); model.set_classes(['cube', 'box']); print('YOLOE weights and text encoder OK')"
```

Continúe cuando vea `YOLOE weights and text encoder OK`. Puede ejecutar esta comprobación sin conectar la cámara ni el brazo.

:::tip Falla la descarga o la instalación automática
Si `mobileclip2_b.ts` no está en la raíz del repositorio, descárguelo de la versión oficial con el comando siguiente.

```bash
wget -c https://github.com/ultralytics/assets/releases/download/v8.4.0/mobileclip2_b.ts
```

Si el archivo ya existe en `models/`, use `ln -sf models/mobileclip2_b.ts mobileclip2_b.ts` para crear un enlace simbólico. Si el error indica que falta el módulo `clip`, ejecute `PYTHONNOUSERSITE=1 python -m pip install git+https://github.com/ultralytics/CLIP.git`. Después, vuelva a ejecutar el comando de verificación.
:::

## Configurar el modelo de planificación de tareas

Establezca `llm.profile` en `configs/demo.yaml` para seleccionar el backend predeterminado. Use un nombre de archivo de `configs/llm/` sin la extensión `.yaml`.

El perfil `local_qwen3_vl` apunta `base_url` al servidor vLLM local en `http://127.0.0.1:8080/v1`.

El perfil predeterminado `kimi_code` apunta `base_url` a `https://api.kimi.com/coding/v1`.

```yaml
llm:
  profile: kimi_code
```

- Para cambiar de backend en una sola ejecución, pase `--llm` a `wrc-demo`, por ejemplo `--llm local_qwen3_vl`. El indicador de CLI anula `llm.profile` en `demo.yaml`.
- Para usar otro modelo con el mismo backend, actualice `model` en el perfil bajo `configs/llm/`. Para un servicio en la nube, introduzca el ID de modelo del proveedor. Para vLLM, use el nombre de modelo que devuelve el comando `/v1/models` siguiente.

Siga la pestaña de su backend. El script de lanzamiento puede iniciar vLLM para la ruta local. En la ruta de nube, configure la clave de API antes de ejecutar `wrc-demo`. Ambas rutas ejecutan YOLOE localmente en el dispositivo seleccionado por `detector.device` en `configs/demo.yaml`.

<Tabs groupId="rebot-agent-inference" defaultValue="local">
<TabItem value="local" label="1. Inferencia local (GPU NVIDIA)">

Con el entorno `wrc-demo` activo, descargue los pesos de Qwen3-VL desde la raíz del repositorio para el servidor vLLM local.

```bash
hf download cyankiwi/Qwen3-VL-2B-Instruct-AWQ-4bit \
  --local-dir models/qwen3-vl-2b-awq-4bit
```

Abra otro terminal y cambie a la raíz del repositorio. Instale `uv`, cree un entorno separado para vLLM e instale sus dependencias. Si el entorno ya existe, puede reutilizarlo.

```bash
uv venv ~/cosmos3-venv --python 3.13
source ~/cosmos3-venv/bin/activate
uv pip install --torch-backend=auto "vllm>=0.23.0" "transformers>=5.11.0"
```

Cuando los pesos y el entorno estén listos, continúe con el paso de lanzamiento en hardware real.

:::tip Iniciar y comprobar vLLM por separado (opcional)
Ejecute los comandos siguientes para comprobar el servicio del modelo de antemano o para iniciar la demo directamente con `wrc-demo --llm local_qwen3_vl`. La opción `--bg` inicia vLLM en segundo plano.

```bash
bash scripts/start_cosmos3_server.sh --bg
bash scripts/start_cosmos3_server.sh --status
curl --fail --silent --show-error http://127.0.0.1:8080/v1/models
```

Espere a que el último comando devuelva la lista de modelos antes de ejecutar la demo. Si vLLM está instalado en otro lugar, establezca `VLLM_VENV_BIN` en el directorio `bin` del entorno. El registro de servicio predeterminado es `/tmp/vllm_cosmos3.log`.
:::

</TabItem>
<TabItem value="cloud" label="2. Inferencia en la nube (CPU + API)">

La ruta de nube usa una API para la planificación de tareas. Sigue usando los pesos de YOLOE y MobileCLIP2-B de la sección anterior para la detección local. Los pesos locales de Qwen3-VL y vLLM son opcionales en esta ruta.

1. **Elija un perfil.** Seleccione su proveedor y compruebe qué variable de entorno usa.

   | Perfil | Archivo de configuración | Variable de entorno de la clave de API |
   | --- | --- | --- |
   | `anthropic` | `configs/llm/anthropic.yaml` | `ANTHROPIC_API_KEY` |
   | `openai` | `configs/llm/openai.yaml` | `OPENAI_API_KEY` |
   | `minimax` | `configs/llm/minimax.yaml` | `MINIMAX_API_KEY` |
   | `kimi_code` (predeterminado) | `configs/llm/kimi_code.yaml` | `KIMI_CODE_API_KEY` |
   | `kimi` (Kimi Open Platform) | `configs/llm/kimi.yaml` | `MOONSHOT_API_KEY` |

   El perfil Kimi Code usa el endpoint de China `https://api.kimi.com/coding/v1` y el modelo `kimi-for-coding` para planificar tareas a partir de las detecciones locales de YOLOE. Use una clave emitida por la consola de Kimi Code. [Configuración de la API de Kimi Code](https://www.kimi.com/code/docs/)

2. **Configure la clave de API.** Ejecute el comando siguiente desde la raíz del repositorio WRC. Introduzca su clave de API de Kimi Code en el indicador oculto y pulse Enter.

   ```bash
   bash scripts/setup_kimi_code_key.sh
   ```

   El script guarda la clave en `.kimi-code-api-key` en la raíz del repositorio. Git ignora el archivo, que tiene el modo de permiso `600`. WRC carga la clave guardada cuando lanza el mismo checkout desde un terminal nuevo. Ejecute el mismo comando de nuevo para sustituir la clave. Para los demás proveedores de la tabla, exporte la variable de entorno correspondiente en el terminal desde el que lanza la demo.

3. **Verifique en modo Mock.** Active `wrc-demo` y ejecute el comando siguiente. Para otro proveedor, sustituya el perfil de `--llm kimi_code` por un nombre de la tabla.

   ```bash
   wrc-demo --camera mock --arm mock --llm kimi_code \
     --task "Survey the workspace and report the objects you find." --no-view --no-serve
   ```

   Compruebe que el informe de la tarea muestra `path: llm` y `success: True`. Los comandos habituales como `go home` usan Reflex y pueden verificar el flujo de arranque.

</TabItem>
</Tabs>

## Calibración mano-ojo

Gemini 2, D435i y D405 usan el mismo procedimiento de calibración. La calibración mano-ojo establece la transformación de la cámara al marco base del brazo. Vuelva a calibrar después de sustituir o mover la cámara. Si falta SciPy en su entorno `wrc-demo`, instálelo con `python -m pip install scipy`.

### Procedimiento de calibración

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

#### Paso 1. Preparar el tablero de calibración y conectar los dispositivos

Imprima el [tablero de calibración ArUco de 100 mm](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_agent/aruco100x100.pdf) a tamaño real. Use el diccionario `4x4_50` y el ID de marcador 0. Mida la longitud del lado del marcador impreso en metros y pásela a `--marker-size`.

<p align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_agent/agent4.PNG" alt="Tablero de calibración ArUco colocado en el campo de visión de la cámara cenital" />
</p>

Compruebe que el host reconoce la interfaz CAN. Si no reconoce el adaptador PCAN-USB del kit, ejecute `sudo modprobe peak_usb`. Si la interfaz se llama `can1`, actualice tanto los comandos como `channel` en `sdk/config/rebotarm_rs.yaml`.

```bash
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can0 up
```

Liste los modelos y números de serie de las cámaras.

```bash
wrc-calib-top --list
```

Sustituya el marcador de posición siguiente por el número de serie de la cámara cenital. El comando bind lo escribe en el perfil de cámara seleccionado.

```bash
wrc-calib-top --bind top --serial YOUR_CAMERA_SERIAL
```

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

#### Paso 2. Recoger muestras y guardar la calibración

De forma predeterminada, `wrc-calib-top` escribe en `extrinsics.source` del perfil de cámara seleccionado. La demo de agarre lee desde la misma ruta. Los archivos predeterminados son `data/calibration/hand_eye_top.local.json` para Gemini 2, `data/calibration/hand_eye_d435i.local.json` para D435i y `data/calibration/hand_eye_d405.local.json` para D405. Para usar una calibración existente, apunte `extrinsics.source` del archivo YAML de cámara correspondiente a ella.

:::warning Movimiento del brazo
La calibración automática mueve el brazo. Antes de empezar, verifique la posición cero, fije el soporte de la cámara y el tablero de calibración, despeje el rango de movimiento del brazo y esté listo para detenerlo. Antes de muestrear manualmente, compruebe que puede guiar el brazo con seguridad.
:::

<Tabs groupId="rebot-agent-calibration-mode" defaultValue="auto">
<TabItem value="auto" label="Muestreo automático">

Recoja muestras automáticamente en poses predefinidas. Sustituya `0.10` por la longitud medida del lado del marcador.

```bash
wrc-calib-top --marker-size 0.10 --n 30
```

</TabItem>
<TabItem value="manual" label="Muestreo manual">

Mueva el brazo por una serie de poses. Pulse Enter para capturar una muestra cada vez que el marcador sea claramente visible y estable. Sustituya `0.10` por la longitud medida del lado del marcador.

```bash
wrc-calib-top --marker-size 0.10 --manual --n 30
```

</TabItem>
</Tabs>

</div>
</section>
</div>

## Ejecutar la demo de agarre visual

El vídeo siguiente muestra la demo de agarre visual en Bilibili.

<div className="video-container">
  <iframe
    width="900"
    height="600"
    src="https://player.bilibili.com/player.html?bvid=BV1aWtz6MEKf&page=1&autoplay=0"
    title="From VLM inference to real-time control on the reBot Arm B601-RS"
    frameBorder="0"
    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    referrerPolicy="strict-origin-when-cross-origin"
    allowFullScreen
  />
</div>

### Lanzar e interactuar

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

#### Paso 1. Lanzar la demo con hardware real

:::warning Arranque y operación del brazo real
Antes de lanzar, compruebe la interfaz CAN, la cámara y la configuración de calibración. Mantenga a las personas y los obstáculos fuera del espacio de trabajo. Con el brazo en una pose segura, compruebe la vista de la cámara y las detecciones de objetos antes de enviar un comando de pick-and-place.
:::

Ejecute los comandos desde la raíz del repositorio. Ambos métodos de lanzamiento usan el `camera.profile` configurado en el paso 4.2.

<Tabs groupId="rebot-agent-inference" defaultValue="local">
<TabItem value="local" label="1. Inferencia local (GPU NVIDIA)">

Después de descargar los pesos y configurar vLLM, ejecute los comandos siguientes. `WRC_LLM=local_qwen3_vl` selecciona el perfil local. El script comprueba la API del modelo en el puerto `8080`. Reutiliza un servidor que responda o inicia vLLM en segundo plano y espera a la API antes de lanzar la demo.

```bash
conda activate wrc-demo
sudo -v
WRC_LLM=local_qwen3_vl bash scripts/start_all.sh --repl --real
```

</TabItem>
<TabItem value="cloud" label="2. Inferencia en la nube (CPU + API)">

Ejecute `wrc-demo` desde la raíz del repositorio. Kimi Code carga automáticamente la clave de proyecto guardada. Para otro proveedor, exporte su clave de API en el terminal de lanzamiento y sustituya `kimi_code` por el perfil que verificó en modo Mock.

```bash
conda activate wrc-demo
wrc-demo --arm rebot_rs \
  --llm kimi_code --interactive --no-view
```

</TabItem>
</Tabs>

**Ajustar la profundidad de inserción de la pinza**

Si las mordazas solo tocan la superficie superior del objeto al cerrarse, aumente el valor actual de `insertion_depth_m` bajo `grasp` en `configs/demo.yaml` en `0.005` (5 mm). Por ejemplo, si el valor actual es `0.02`, pruebe `0.025`. Este ajuste mueve el punto de agarre a lo largo de la dirección de aproximación y usa metros.

Guarde el archivo y reinicie la demo. Compruebe dónde contactan las mordazas con el objeto y cuánto espacio libre tienen sobre la mesa. Si el agarre sigue demasiado alto, aumente el valor de 2–3 mm (`0.002`–`0.003` m) cada vez y pruebe después de cada cambio.

`insertion_depth_m` se aplica a los agarres planificados a partir de una máscara de segmentación y una imagen de profundidad. `pregrasp_offset_m` establece la distancia entre las poses de preagarre y agarre. Si la ejecución usa el fallback de oriented bounding box (OBB), aumente `grasp.depth_fraction` para mover el punto de agarre más adentro.

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

#### Paso 2. Observar la escena y enviar una tarea

Introduzca un comando cuando el terminal muestre el indicador `task>`. Si el terminal imprime una URL de `LIVESTREAM dashboard`, ábrala en un navegador para ver la vista de la cámara y el estado de la tarea.

| Comando de ejemplo | Acción |
| --- | --- |
| `look around` | Listar los objetos detectados |
| `open the gripper` | Abrir la pinza |
| `pick up X and put in Y` | Recoger X y colocarlo en Y. Use nombres que el detector pueda reconocer en la escena. |
| `go home` | Devolver el brazo a su pose de inicio |

Compruebe `success`, `path` y `summary` en el informe de la tarea. Para inspeccionar las llamadas de habilidades individuales y los fotogramas de ejecución, abra `trace.jsonl` y los fotogramas clave del directorio `runs/` correspondiente.

</div>
</section>
</div>

## Resolución de problemas

| Síntoma | Qué comprobar |
| --- | --- |
| Falta el comando `wrc-demo` | Active el entorno `wrc-demo` y ejecute `command -v wrc-demo`. Si no devuelve una ruta, revise el registro de instalación de pip de la configuración del entorno. |
| Falta la cámara o el número de serie no coincide | Vuelva a conectar la cámara y compruebe la conexión USB y las reglas udev. Ejecute `wrc-calib-top --list` y compare los números de serie de la cámara en el resultado de calibración y en el perfil de cámara. |
| La detección de ArUco es inestable o el residual es alto | Compruebe el tamaño de impresión, la iluminación y la claridad del marcador. Asegúrese de que el marcador sea visible en las poses de muestreo y recoja más muestras válidas. |
| El detector encuentra el objeto, pero el punto de agarre está desplazado o IK falla | Compruebe los extrínsecos mano-ojo, el soporte de la cámara, la imagen de profundidad y si el objeto está al alcance. Vuelva a calibrar después de mover el soporte. |
| YOLOE no carga el codificador de texto | Lance desde la raíz del repositorio y compruebe el archivo o enlace simbólico `mobileclip2_b.ts`. Repita la comprobación de clases de texto en Preparar el modelo de visión. |
| El modelo en la nube no se inicializa | Compruebe el modelo, la URL del servicio y la clave de API del perfil. Para Kimi Code, ejecute de nuevo `bash scripts/setup_kimi_code_key.sh` para actualizar la clave. Para otro proveedor, compruebe la variable de entorno correspondiente en el terminal de lanzamiento. |
| La GPU se queda sin memoria durante la inferencia local | Establezca `detector.device` de YOLOE en `cpu` para liberar VRAM para vLLM y, después, revise los registros de vLLM y la configuración de contexto. |
| El flujo de nube informa un error de arranque de vLLM | Ejecute el comando `wrc-demo --llm` de la pestaña de nube y configure la clave de API del perfil seleccionado. |

## Personalizar la configuración

### Añadir un perfil de modelo

Para otro servicio compatible con OpenAI Chat Completions, copie `configs/llm/openai.yaml` a un archivo nuevo y conserve `type: openai_compat`. Establezca `base_url`, `model` y `env_key` con la URL de API, el ID de modelo y la variable de entorno de la clave de API del proveedor. Elija un modelo que admita tool calling. Establezca `supports_vision` en `false` si el modelo solo necesita los resultados de detección locales de YOLOE. El perfil nativo de Anthropic, `configs/llm/anthropic.yaml`, usa `type: anthropic` y lee `ANTHROPIC_API_KEY`.

Verifique el nuevo perfil con la cámara y el brazo Mock. Sustituya `custom` por el nombre del archivo YAML sin la extensión. Use un comando que requiera el modelo y compruebe la ruta de ejecución en el informe de la tarea.

```bash
wrc-demo --camera mock --arm mock --llm custom \
  --task "Survey the workspace and report the objects you find." --no-view --no-serve
```

### Ajustar la detección y el pick-and-place

- Añada los nombres de los objetos de su escena a `detect_classes` en `configs/demo.yaml`. Ajuste `detector.conf` y compruebe tanto las detecciones omitidas como los falsos positivos.
- Bajo `grasp`, ajuste el desplazamiento de preagarre (`pregrasp_offset_m`), la profundidad de inserción (`insertion_depth_m`) o la altura de liberación (`release_height_m`). Cambie un valor cada vez y compruebe la trayectoria y la colocación.
- Si la calibración es correcta y ve un desplazamiento de traslación constante, ajuste `x`, `y` y `z` en `extrinsics.hand_eye_compensation_m` del perfil de cámara. Los valores están en metros.
- `safety` define el espacio de trabajo del TCP, el espacio libre respecto a la mesa, los márgenes articulares y el tiempo de espera de percepción. Al ajustar los límites articulares, mantenga `limit_margin` de IK mayor que `joint_margin` de la comprobación de seguridad y verifique el cambio primero en modo Mock.

## Extender el proyecto

### Añadir una habilidad

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

#### Paso 1. Implementar el método de la habilidad

Implemente `skill_<name>()` en `SkillRuntime` en `src/wrc_demo/skills/runtime.py`. Valide las entradas antes de ejecutar la habilidad y use `self.arm` para acceder a la interfaz del brazo con comprobaciones de seguridad.

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

#### Paso 2. Registrar la especificación de la herramienta

Defina el nombre de la herramienta, la descripción, los tipos de parámetro y los parámetros obligatorios en `TOOL_SPECS`. La traza registra las llamadas despachadas a través de `SkillRuntime.execute()`. La pasarela MCP expone herramientas según la especificación y sus reglas de filtrado.

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">3</span>
<div className="rebot-step-content">

#### Paso 3. Registrar las habilidades que mueven el brazo

Añada las habilidades que mueven el brazo a `_MOTION_SKILLS` para que el runtime pause las actualizaciones de las creencias del modelo del mundo durante el movimiento. También puede registrar comandos de texto habituales en `src/wrc_demo/agent/reflex.py` para despacharlos directamente a una habilidad.

</div>
</section>
</div>

### Extender la percepción y la planificación de agarre

- Para añadir un detector, implemente la interfaz en `src/wrc_demo/perception/detector.py` y devuelva una lista de instancias `Detection`. Regístrelo en `_make_detector()` en `apps/demo.py`.
- Para añadir un planificador de agarre, genere candidatos `Grasp` bajo `src/wrc_demo/grasping/` y conéctelos al filtrado de candidatos, IK y las comprobaciones de seguridad existentes mediante `SkillRuntime._plan_grasps()`.

## Descripción de la arquitectura

| Módulo | Responsabilidad |
| --- | --- |
| `apps/` | Puntos de entrada de CLI, vista previa en vivo y servidor MCP |
| `agent/` | Reflex, Habit, orquestación LLM y trazas |
| `perception/`, `memory/` | Flujos de cámara, detección, localización de objetos y memoria de escena |
| `calibration/` | Estimar extrínsecos mano-ojo con ArUco, intrínsecos de cámara y cinemática directa de Pinocchio |
| `grasping/` | Generar y filtrar candidatos de agarre |
| `skills/`, `control/`, `safety/` | Despachar habilidades, resolver cinemática y comprobar waypoints de trayectoria |

El detector usa el fotograma de cámara más reciente. El modelo del mundo rastrea las posiciones de los objetos con profundidad y extrínsecos. El planificador puede generar candidatos a partir de máscaras de imagen en el marco de la cámara o de oriented bounding boxes en el marco base. Cuando GraspGen-X está habilitado y su servicio está disponible, el planificador también incluye candidatos aprendidos. Cada ruta produce el mismo tipo de datos `Grasp`. Los candidatos pasan por el filtrado de anchura de pinza, IK y las comprobaciones de seguridad antes de ejecutarse.

Cada tarea de pick-and-place registra su ruta de decisión, las llamadas de habilidades y los fotogramas clave. Use la traza bajo `runs/` para identificar si un fallo ocurrió durante la localización, el filtrado de candidatos o la ejecución del movimiento.

## Referencias

- [Código fuente y documentación de wrc_demo](https://github.com/TheMoonAstronaut/wrc)
- [Inicio de reBot Arm B601-RS](https://wiki.seeedstudio.com/es/rebot_b601_rs_getting_started/)
- [Demo de agarre visual de reBot Arm B601-RS](https://wiki.seeedstudio.com/es/rebot_arm_b601_rs_grasping_demo/)
