---
description: Configura el agarre visual de objetos sobre una mesa con el reBot Arm B601-RS, una Orbbec Gemini 336 y YOLOE. Previsualiza agarres OBB, realiza la calibración mano-ojo y utiliza el brazo con los backends opcionales AnyGrasp o GraspNet-Baseline.
title: Agarre visual con múltiples backends para reBot-RS
sidebar_label: Agarre visual con múltiples backends para reBot-RS
keywords:
  - reBot Arm B601-RS
  - RGB-D
  - YOLOE
  - OBB
  - AnyGrasp
  - GraspNet
  - Calibración mano-ojo
slug: /rebot_arm_b601_rs_python_visual_grasping
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rs_python_visual_grasping/obb.gif
sku: 100019336
last_update:
  date: 2026-11-24
  author: LiJie
translation:
  skip: [zh-CN]
createdAt: '2026-11-23'
updatedAt: '2026-11-25'
url: https://wiki.seeedstudio.com/es/rebot_arm_b601_rs_python_visual_grasping/
---

import '/src/css/rebot-wiki-style.css';
import GraspingTabs from '@site/src/components/robotics/RebotGraspingTabs';
import GraspingDemoVideo from '@site/src/components/robotics/GraspingDemoVideo';
import styles from '@site/src/components/robotics/rebot-grasping-demo.module.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<div className="text--center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp" alt="reBot Arm B601-RS" width={800} height={586} style={{ height: 'auto' }} />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true" />
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-B601-RS-Disassembly-Kit-Version-with-Power-Supply-Bundle.html" target="_blank" rel="noopener noreferrer">
    <span>Consigue uno ahora</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7" />
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4" />
    </svg>
  </a>
</div>

<p className="text--center">
  <img src="https://img.shields.io/badge/Camera-Gemini%20336-teal.svg" alt="Orbbec Gemini 336 RGB-D camera" />{' '}
  <img src="https://img.shields.io/badge/Python-3.10-blue.svg" alt="Python 3.10" />{' '}
  <img src="https://img.shields.io/badge/Version-v0.1.0-brightgreen.svg" alt="Version v0.1.0" />{' '}
  <img src="https://img.shields.io/badge/Platform-Ubuntu%20x86--64-orange.svg" alt="Ubuntu x86-64" />
</p>

<p className="text--center"><strong>AnyGrasp · GraspNet · OBB · Calibración mano-ojo · YOLOE</strong></p>

Este tutorial utiliza una Orbbec Gemini 336 montada en el efector final del reBot Arm B601-RS para identificar y agarrar objetos sobre una mesa. YOLOE segmenta los objetos mediante etiquetas de texto. El backend de agarre estima las poses de agarre a partir del contorno del objeto objetivo y los datos de profundidad. Tras la calibración mano-ojo, el software transforma los candidatos al sistema de coordenadas de la base del robot y comprueba los límites del espacio de trabajo y la cinemática inversa (IK).

Comienza previsualizando los candidatos de agarre del backend de caja delimitadora orientada (OBB) filtrada. Después, calibra la cámara y prueba un agarre con el brazo. Utiliza AnyGrasp o GraspNet-Baseline para estimar poses de agarre de seis grados de libertad a partir de nubes de puntos. Para un flujo de trabajo de recogida y colocación con ROS 2, consulta el método ROS 2 en la [demostración de agarre visual del B601-RS](https://wiki.seeedstudio.com/es/rebot_arm_b601_rs_grasping_demo/).

## Prepara el hardware y el equipo anfitrión

- **Brazo robótico.** Reúne un reBot Arm B601-RS, una pinza, una fuente de alimentación adecuada y un adaptador USB a CAN configurado. Primero completa el montaje, la configuración de la posición cero y las comprobaciones básicas de comunicación. [Inicio rápido del B601-RS](https://wiki.seeedstudio.com/es/rebot_b601_rs_getting_started/)
- **Cámara.** Utiliza una Orbbec Gemini 336, un cable de datos USB 3.0 y un soporte de cámara para el efector final. El proyecto también proporciona controladores para Orbbec Gemini 2, RealSense D405 y RealSense D435i. Vuelve a comprobar la vista de la cámara y repite la calibración mano-ojo después de sustituir la cámara o el soporte. [Configuración del SDK de la cámara](https://github.com/LAN-GER/Rebot-Arm-B601-Visual-Grasping/blob/main/docs/sdk_setup.md#cameras)
- **Equipo anfitrión.** Utiliza un equipo Ubuntu x86-64 con escritorio gráfico, Git y curl. Los scripts crean un entorno Conda llamado `rebot` con Python 3.10. AnyGrasp y GraspNet-Baseline requieren una GPU NVIDIA y un controlador compatibles.
- **Objeto de prueba y tablero de calibración.** Prepara un plátano u otro objeto de la lista de clases configurada. Para la calibración mano-ojo, fija un tablero de calibración ArUco a la superficie de trabajo. [Descargar el tablero ArUco de 100 mm (PDF)](https://raw.githubusercontent.com/LAN-GER/Rebot-Arm-B601-Visual-Grasping/main/examples/hand_eye/boards/aruco_100mm.pdf)

## 1. Configura el entorno y los SDK

Clona el proyecto desde una terminal de Ubuntu. Ejecuta los comandos restantes desde la raíz del repositorio.

```bash
git clone https://github.com/LAN-GER/Rebot-Arm-B601-Visual-Grasping.git
cd Rebot-Arm-B601-Visual-Grasping
```

Abre `config/default.yaml` y ajusta `camera.type` para que coincida con tu dispositivo. Los valores predeterminados para Gemini 336 son `orbbec_gemini336`, 640 × 480 y 30 FPS. Configura `camera.serial` si tienes varias cámaras del mismo modelo. Selecciona el modelo antes de ejecutar el script de configuración para que instale el controlador correspondiente.

**Elige entre la configuración automática o manual.** La configuración automática te permite instalar lo que necesites, desde una vista previa de cámara OBB en la CPU hasta todos los backends de agarre. Elige la configuración manual para instalar las dependencias componente por componente.

<div className={styles.page}>
<GraspingTabs defaultValue="automatic" queryString="grasping-setup">

<TabItem value="automatic" label="Configuración automática">

<h3 id="option-a--automatic-setup">Opción A — Configuración automática</h3>

<div className="rebot-step-flow" role="list">

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">
    <h4>Comprueba e instala las dependencias</h4>

Elige uno de los conjuntos de comandos siguientes. Ejecuta en orden la comprobación inicial, el script de configuración y la comprobación posterior a la instalación. Si la comprobación inicial indica que faltan dependencias, continúa con el comando de configuración. Puedes desconectar la cámara y el brazo durante la configuración.

**Solo para la vista previa de cámara OBB**, puedes utilizar la CPU. Después de instalar y activar el entorno, continúa con la sección 2.

```bash
bash scripts/check_env.sh --backend obb
bash scripts/setup_env.sh --backend obb
bash scripts/check_env.sh --backend obb
```

**Para el agarre OBB con el brazo**, añade `--robot` para instalar y comprobar el SDK de control del B601. OBB puede ejecutarse en la CPU.

```bash
bash scripts/check_env.sh --backend obb --robot
bash scripts/setup_env.sh --backend obb --robot
bash scripts/check_env.sh --backend obb --robot
```

**Para instalar todos los backends y el SDK de control del B601**, utiliza una GPU NVIDIA y un controlador compatibles. Ejecuta `nvidia-smi -L` para confirmar que el equipo anfitrión detecta la GPU antes de ejecutar estos comandos. El script de configuración compila los operadores CUDA necesarios.

```bash
bash scripts/check_env.sh
bash scripts/setup_env.sh
bash scripts/check_env.sh
```

- **Instala un único backend de nube de puntos.** Utiliza `--backend anygrasp` o `--backend graspnet` en los comandos de configuración y comprobación. Añade `--robot` si planeas agarrar objetos con el brazo. Si falla la descarga de los pesos de GraspNet, añade `--checkpoint-file /path/to/checkpoint-rs.tar` al comando de configuración y sustituye la ruta por la de tu copia local.
- **Revisa los cambios.** El script instala los componentes que faltan y reutiliza los SDK de Git existentes. Muestra los cambios y solicita confirmación antes de cambiar las versiones de las dependencias, las compilaciones de Conda o las ramas de los SDK. Introduce `y` para confirmar. Si pulsas Intro, introduces `n` o ejecutas el script de forma no interactiva, se omiten estos cambios. Consulta los cambios aplicados debajo de `----`.
- **Comprueba el resultado.** Revisa el resumen debajo de `----`. El código de salida `3` significa que solo quedan elementos `[MANUAL]`. Para AnyGrasp, configura la licencia y los pesos como se describe a continuación. Para agarrar objetos con el brazo, genera la matriz mano-ojo en la sección 3. Después de proporcionar los archivos para tu configuración, vuelve a ejecutar la comprobación con las mismas opciones.

</div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">
    <h4>Activa el entorno</h4>

Si el script instaló Miniforge, primero ejecuta `source ~/miniforge3/etc/profile.d/conda.sh` en la terminal actual. Después, activa el entorno.

```bash
conda activate rebot
```

</div>
</div>

</div>

</TabItem>

<TabItem value="manual" label="Configuración manual">

<h3 id="option-b--manual-setup">Opción B — Configuración manual</h3>

<div className="rebot-step-flow" role="list">

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

#### Crea el entorno e instala PyTorch

Ejecuta los siguientes comandos en una terminal con Conda disponible. El archivo `environment.yml` especifica Python 3.10, una versión de NumPy anterior a la 2 y Pinocchio 3.9.0 para el B601. Si ya tienes un entorno `rebot`, actívalo y compara sus dependencias con las del archivo de entorno.

```bash
conda env create -f environment.yml
conda activate rebot
```

<Tabs defaultValue="cuda">

<TabItem value="cuda" label="GPU NVIDIA">

Instala la compilación de PyTorch para GPU para utilizar todos los backends o ejecutar AnyGrasp o GraspNet. El proyecto ha verificado PyTorch 2.5.1 con CUDA 12.1. La comprobación debería mostrar `12.1` y `True`.

```bash
python -m pip install 'torch==2.5.1+cu121' 'torchvision==0.20.1+cu121' 'torchaudio==2.5.1+cu121' \
  --index-url https://download.pytorch.org/whl/cu121
python -c 'import torch; print(torch.__version__, torch.version.cuda, torch.cuda.is_available())'
```

</TabItem>

<TabItem value="cpu" label="CPU">

Para utilizar OBB en un sistema que solo dispone de CPU, instala la compilación de PyTorch para CPU.

```bash
python -m pip install -r requirements-pytorch.txt --index-url https://download.pytorch.org/whl/cpu
```

</TabItem>

</Tabs>

</div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

#### Instala el controlador de la cámara, YOLOE y el SDK del B601

Para la Orbbec Gemini 336, ejecuta `python -m pip install 'pyorbbecsdk2==2.0.18'`. Para la RealSense D405 o D435i, ejecuta `python -m pip install 'pyrealsense2>=2.54'`. Sigue las instrucciones del fabricante de la cámara para configurar el acceso USB. [Configuración del SDK de la cámara](https://github.com/LAN-GER/Rebot-Arm-B601-Visual-Grasping/blob/main/docs/sdk_setup.md#cameras)

```bash
python -m pip install -e '.[obb,yolo,visualization]' scipy
python -m pip install 'git+https://github.com/ultralytics/CLIP.git@7ffa84b3bfa40c42ecc1c77147a855e69cb2dd40'
mkdir -p models
curl -fL --retry 3 -o models/yoloe-26s-seg.pt \
  https://github.com/ultralytics/assets/releases/download/v8.4.0/yoloe-26s-seg.pt
curl -fL --retry 3 -o mobileclip2_b.ts \
  https://github.com/ultralytics/assets/releases/download/v8.4.0/mobileclip2_b.ts
git clone https://github.com/Seeed-Projects/reBotArm_control_py.git sdk/reBotArm_control_py
python -m pip install 'motorbridge==0.6.0' 'meshcat>=0.3.2' 'matplotlib>=3.10'
```

Si OBB es el único backend que planeas usar con el brazo, ejecuta `bash scripts/check_env.sh --backend obb --robot` para comprobar las dependencias y continúa con la sección 2. Generarás la matriz mano-ojo en la sección 3.

</div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

#### Configura la cadena de herramientas CUDA para AnyGrasp y GraspNet

En el entorno `rebot` activo, instala un compilador y una cadena de herramientas compatibles con CUDA 12.1. Confirma que `nvcc --version` muestra `release 12.1` antes de continuar.

```bash
conda install --override-channels -c conda-forge 'gcc_linux-64=12' 'gxx_linux-64=12'
conda install --override-channels -c nvidia/label/cuda-12.1.1 -c conda-forge 'cuda-toolkit=12.1'
conda activate rebot
export CUDA_HOME="$CONDA_PREFIX"
export PATH="$CUDA_HOME/bin:$PATH"
export MAX_JOBS=2
nvcc --version
python -m pip install wheel ninja
python -m pip install 'transforms3d>=0.4.2' \
  'graspnetAPI @ git+https://github.com/graspnet/graspnetAPI.git@eb57dd2092d8dbe05312a29c3d0c22f3226efbfc'
```

**AnyGrasp.** Instala el SDK y su extensión PointNet2 y, después, compila MinkowskiEngine con OpenBLAS. Sigue las instrucciones de [Licencia y pesos de AnyGrasp](#licencia-de-AnyGrasp-y-pesos) para colocar los archivos necesarios.

```bash
git clone https://github.com/graspnet/anygrasp_sdk.git sdk/anygrasp_sdk
git clone --branch cuda-12-1 https://github.com/chenxi-wang/MinkowskiEngine.git sdk/MinkowskiEngine-cuda-12-1
conda install --override-channels -c conda-forge 'openblas>=0.3.30,<0.4' 'numpy<2'
python -c 'import ctypes, sys; ctypes.CDLL(sys.prefix + "/lib/libopenblas.so")'
python -m pip install --no-build-isolation --no-deps ./sdk/anygrasp_sdk/pointnet2
(
  cd sdk/MinkowskiEngine-cuda-12-1 &&
  python setup.py bdist_wheel --force_cuda --blas=openblas \
    --blas_include_dirs="$CONDA_PREFIX/include" --blas_library_dirs="$CONDA_PREFIX/lib" &&
  python -m pip install --no-deps dist/*.whl
)
```

**GraspNet-Baseline.** Instala las extensiones PointNet2 y kNN en subdirectorios separados del SDK de GraspNet-Baseline. Esto permite que AnyGrasp y GraspNet usen sus propias compilaciones de PointNet2 en el mismo entorno `rebot`. Descarga los pesos preentrenados de RealSense y guárdalos en `sdk/graspnet-baseline/checkpoints/checkpoint-rs.tar`. [Pesos preentrenados oficiales de GraspNet-Baseline](https://github.com/graspnet/graspnet-baseline#training-and-testing)

```bash
git clone https://github.com/graspnet/graspnet-baseline.git sdk/graspnet-baseline
baseline="$PWD/sdk/graspnet-baseline"
python -m pip install --no-build-isolation --no-deps --upgrade --target "$baseline/pointnet2" "$baseline/pointnet2"
touch "$baseline/pointnet2/pointnet2/__init__.py"
python -m pip install --no-build-isolation --no-deps --upgrade --target "$baseline/knn" "$baseline/knn"
mkdir -p "$baseline/checkpoints"
```

Después de completar toda la configuración manual, ejecuta `bash scripts/check_env.sh`. Si solo configuraste algunos de los backends, usa `--backend obb`, `--backend anygrasp` o `--backend graspnet` para comprobar las dependencias correspondientes. Añade `--robot` para comprobar también el brazo. [Guía de configuración manual del proyecto](https://github.com/LAN-GER/Rebot-Arm-B601-Visual-Grasping/blob/main/README.md#2-manual-environment-and-sdk-setup)

</div>
</div>

</div>

</TabItem>

</GraspingTabs>
</div>

### Licencia y pesos de AnyGrasp

Para usar AnyGrasp, obtén la licencia oficial y los pesos de detección y, después, configúralos con `bash scripts/anygrasp_license.sh`. Los pasos se aplican tanto a la configuración automática como a la manual. Al ejecutar el script sin argumentos, se abre un menú interactivo.

<div className="rebot-step-flow" role="list">

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">
    <h4>Obtén el ID de características de la máquina</h4>

En la máquina que ejecutará la inferencia, usa la interfaz de red que utilizarás en el despliegue. Selecciona `1` para obtener el `feature_id` y, después, úsalo para solicitar la licencia y los pesos correspondientes. [Registro oficial de la licencia de AnyGrasp](https://github.com/graspnet/anygrasp_sdk/tree/main/license_registration)

```bash
bash scripts/anygrasp_license.sh 1
```

</div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">
    <h4>Instala la licencia y los pesos</h4>

Coloca el archivo ZIP de la licencia oficial o el directorio de la licencia extraído junto a `checkpoint_detection.tar` en el mismo directorio de entrega. Selecciona `2` para instalar ambos. Sustituye `/path/to/delivery` por la ruta de tu directorio de entrega.

```bash
bash scripts/anygrasp_license.sh 2 "/path/to/delivery"
```

El script usa el SDK oficial para validar la licencia y comprueba que puede leer los pesos. Después, instala los archivos según `config/backends/anygrasp.yaml`.

**Ubicaciones predeterminadas de los archivos.** Busca los archivos de licencia en `license/` y los pesos de detección, `checkpoint_detection.tar`, en `log/`.

```text
sdk/anygrasp_sdk/grasp_detection/
├── gsnet.so
├── license/
│   ├── licenseCfg.json
│   ├── *.lic
│   ├── *.public_key
│   └── *.signature
└── log/
    └── checkpoint_detection.tar
```

Cuando es necesario, el script de configuración del entorno y la opción `2` colocan una versión de `gsnet.so` compatible con el entorno Python activo junto a `license/`.

**Si el backend filtrado usa una ruta de SDK o de pesos independiente**, usa el siguiente comando. El script instala los archivos según `config/backends/anygrasp_filtered.yaml`.

```bash
bash scripts/anygrasp_license.sh --backend anygrasp_filtered 2 "/path/to/delivery"
```

</div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">
    <h4>Verifica la instalación</h4>

Revisa el estado de la licencia y los pesos debajo de `----`. `[PARTIAL]` y el código de salida `3` indican que la licencia está lista y que aún faltan los pesos de detección. Una vez que tengas los pesos, pasa la ruta de `checkpoint_detection.tar` directamente a la opción `2`. Si el script informa de `[ERROR]`, comprueba la causa indicada, como una discrepancia en el ID de la máquina o pesos ilegibles. Vuelve a ejecutar la comprobación del entorno de AnyGrasp.

```bash
bash scripts/check_env.sh --backend anygrasp
```

Una vez superada la comprobación, usa la vista previa de la cámara de AnyGrasp en la sección 5 para verificar la carga del modelo y la inferencia.

</div>
</div>

</div>

## 2. Previsualiza fotogramas de la cámara y candidatos de agarre

Ejecuta `conda activate rebot` antes de iniciar los ejemplos. Estos usan `scripts/run_python.sh` para ejecutar Python desde ese entorno. De forma predeterminada, el lanzador aísla `rebot` de los valores heredados de `PYTHONPATH` y `LD_LIBRARY_PATH`, así como de los paquetes Python del usuario, para evitar que se carguen dependencias de ROS Humble u otros entornos. [Lanzador de Python](https://github.com/LAN-GER/Rebot-Arm-B601-Visual-Grasping/blob/main/docs/sdk_setup.md#python-launcher)

<div className="rebot-step-flow" role="list">

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">
    <h4>Captura un fotograma RGB-D</h4>

Conecta la cámara y captura un fotograma. El comando debería generar un archivo `.npz`.

```bash
bash examples/rgbd_capture/run.sh --output "outputs/rgbd/frame-$(date +%s%N).npz"
```

</div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">
    <h4>Abre la vista previa de OBB filtrado</h4>

Coloca el objetivo en el centro de la imagen y abre la vista previa de OBB filtrado. El ejemplo usa `yellow banana` de forma predeterminada. Usa `--target-class` para seleccionar otra clase de la lista configurada. Este comando solo se conecta a la cámara.

```bash
bash examples/obb_filtered/run.sh
```

</div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">
    <h4>Compara los candidatos de agarre</h4>

Pulsa **G** en la ventana de imagen para guardar una instantánea y comparar los candidatos sin procesar y filtrados del mismo fotograma. Confirma que la máscara cubre el objetivo y que el centro de agarre filtrado y el eje de apertura de la pinza son adecuados para el objeto. Pulsa **Q** o **Esc** para salir. Para inspeccionar la calidad de la segmentación o de la nube de puntos, ejecuta `bash examples/camera_check/run.sh --target-class "yellow banana"`. [Detalles de OBB filtrado](https://github.com/LAN-GER/Rebot-Arm-B601-Visual-Grasping/blob/main/docs/obb_filtered.md)

</div>
</div>

</div>

## 3. Realiza la calibración mano-ojo

<div className="rebot-step-flow" role="list">

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">
    <h4>Prepara el tablero de calibración</h4>

Descarga `aruco_100mm.pdf` e imprímelo a escala del 100 %. Mide la longitud del lado del cuadrado negro. En `config/default.yaml`, establece `calibration.aruco.marker_length_m` con esa longitud en metros. La longitud predeterminada es `0.100` m y el ID del marcador es `0`. Fija el tablero a la superficie de trabajo donde la cámara pueda verlo desde varias posiciones. [Descarga el tablero ArUco de 100 mm (PDF)](https://raw.githubusercontent.com/LAN-GER/Rebot-Arm-B601-Visual-Grasping/main/examples/hand_eye/boards/aruco_100mm.pdf)

</div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">
    <h4>Comprueba la detección del marcador</h4>

Comprueba el marcador con la cámara. La terminal informa en cuántos de los 10 fotogramas se detecta el marcador configurado. Si la detección es irregular, ajusta la iluminación, la distancia o el ángulo del tablero.

```bash
bash examples/hand_eye/run.sh --check-marker
```

</div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">
    <h4>Comprueba la conexión del brazo</h4>

En `sdk/reBotArm_control_py/config/rebotarm.yaml`, confirma que esté configurado `hardware_yaml: rebotarm_rs.yaml`. Comprueba la interfaz CAN y el modelo cinemático de ese perfil de hardware. Sustituye el ejemplo `can0` por el nombre de la interfaz que configuraste. [SDK de control y configuración CAN de B601-RS](https://wiki.seeedstudio.com/es/rebot_arm_b601_rs_pinocchio_meshcat/)

```bash
ip -details link show can0
```

</div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">
    <h4>Ejecuta la calibración automática</h4>

:::warning
La calibración automática mueve el brazo siguiendo trayectorias predefinidas. Fija la base, despeja toda la zona de movimiento y deja suficiente holgura en el cable de la cámara. Prepárate para cortar la alimentación de los actuadores si es necesario. Puedes hacer una copia de seguridad del archivo `hand_eye.npz` existente antes de volver a calibrar.
:::

Inicia la calibración automática. El programa empareja las poses del efector final con las poses del marcador observadas por la cámara. Tras recopilar las muestras, calcula la transformación fija de la cámara al efector final.

```bash
bash examples/hand_eye/run.sh
```

<div className="text--center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rs_python_visual_grasping/Cal.gif" alt="reBot Arm B601-RS automatic hand-eye calibration demo" width={1138} height={640} loading="lazy" style={{ height: 'auto' }} />
</div>

</div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">5</span>
  <div className="rebot-step-content">
    <h4>Verifica el resultado de la calibración</h4>

Confirma que el terminal muestre `[OK] Saved to .../hand_eye.npz` para la ejecución actual. Si el script indica que hay menos de 15 muestras válidas, ajusta la posición del tablero o la iluminación para que el marcador sea visible desde más poses y vuelve a ejecutar la calibración.

El archivo de calibración de Gemini 336 es `config/calibration/orbbec_gemini336/hand_eye.npz`. Para otras cámaras, el resultado se guarda en el directorio del modelo correspondiente dentro de `config/calibration/`. En `config/default.yaml`, comprueba `calibration.hand_eye_path`. Las rutas relativas se resuelven a partir de `config/`. Después, comprueba las dependencias del brazo y el archivo de calibración.

```bash
bash scripts/check_env.sh --backend obb --robot
```

</div>
</div>

</div>

## 4. Ejecuta un agarre OBB filtrado

<div className="rebot-step-flow" role="list">

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">
    <h4>Comprueba la configuración del objetivo y del brazo</h4>

Confirma que la vista previa detecte el objetivo de forma constante. Comprueba `robot.ready_pose`, la orientación de la pinza y los límites del espacio de trabajo. Si has modificado la pinza, comprueba también `planning.T_grasp_tcp`.

</div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">
    <h4>Ejecuta el agarre</h4>

:::warning
`--execute` habilita el brazo y lo mueve a la pose de preparación al iniciar. Al pulsar **G** se inicia el agarre. Antes de ejecutar el comando, confirma que no haya personas, cables ni obstáculos en la zona de movimiento.
:::

```bash
bash examples/obb_filtered/run.sh --execute --target-class "yellow banana"
```

Espera a que el brazo se detenga en la pose de preparación. Pulsa **G** en la ventana de imagen para capturar la escena actual y seleccionar un candidato de agarre filtrado que supere las comprobaciones. El programa omite el intento si no encuentra ningún objetivo o candidato ejecutable. Pulsa **Q** o **Esc** para finalizar la sesión.

<div className="text--center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rs_python_visual_grasping/obb.gif" alt="reBot Arm B601-RS filtered OBB grasp demo" loading="lazy" style={{ height: 'auto' }} />
</div>

</div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">
    <h4>Inspecciona los resultados</h4>

Abre el directorio de ejecución indicado en el terminal. El directorio `result/snapshot-NNN/` contiene el archivo `frame.npz` capturado, los candidatos y planes de agarre en `result.json`, y los resultados sin filtrar y filtrados en `comparison.png` y `comparison.json`. Una vez iniciado un intento de agarre, el programa también escribe `execution.json`. El campo `object_held` registra el estado de agarre comunicado por el controlador.

</div>
</div>

</div>

## 5. Prueba los motores de agarre mediante nubes de puntos

<div className={styles.page}>
<GraspingTabs defaultValue="anygrasp" queryString="grasping-backend">

<TabItem value="anygrasp" label="AnyGrasp">

<h3 id="anygrasp">AnyGrasp</h3>

Después de completar la configuración del entorno en la sección 1 y colocar los archivos de [Licencia y pesos de AnyGrasp](#licencia-de-anygrasp-y-pesos), inicia la vista previa de la cámara.

```bash
bash examples/anygrasp_filtered/run.sh --target-class "yellow banana"
```

Pulsa **G** en la ventana de imagen para guardar una captura. El panel izquierdo muestra la nube de puntos de referencia sin filtrar y el panel derecho muestra el resultado filtrado. El orden predeterminado de las clases es `pen`, `orange` y `yellow banana`. Pulsa **1**, **2** o **3** en la ventana de imagen para cambiar de clase. Después de comprobar los candidatos, pulsa **Q** o **Esc** para salir de la vista previa.

Después de verificar la vista previa y la calibración mano-ojo, comprueba las dependencias del brazo.

```bash
bash scripts/check_env.sh --backend anygrasp --robot
```

:::warning
El comando de agarre habilita el brazo y lo mueve a la pose de preparación al iniciar. Antes de ejecutarlo, retira a las personas, los cables y los obstáculos de la zona de movimiento.
:::

Una vez superadas las comprobaciones, ejecuta el siguiente comando para iniciar el agarre con el brazo.

```bash
bash examples/anygrasp_filtered/run.sh --target-class "yellow banana" --execute
```

Espera a que el brazo se detenga en la pose de preparación. Pulsa **G** en la ventana de imagen para capturar un nuevo fotograma y ejecutar un candidato del panel derecho que supere las comprobaciones del espacio de trabajo y de cinemática inversa. Pulsa **Q** o **Esc** para finalizar la sesión. [Detalles de AnyGrasp filtrado](https://github.com/LAN-GER/Rebot-Arm-B601-Visual-Grasping/blob/main/examples/anygrasp_filtered/README.md)

<div className="rebot-power-gallery">
  <figure className={`rebot-power-gallery-item ${styles.demoFrame}`}>
    <GraspingDemoVideo src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rs_python_visual_grasping/anygrasp-arm-demo.mp4" poster="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rs_python_visual_grasping/anygrasp-arm-poster.webp" label="AnyGrasp robotic arm grasping demo" />
  </figure>
  <figure className={`rebot-power-gallery-item ${styles.demoFrame}`}>
    <GraspingDemoVideo src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rs_python_visual_grasping/anygrasp-software-demo.mp4" poster="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rs_python_visual_grasping/anygrasp-software-poster.webp" label="AnyGrasp software and point cloud demo" />
  </figure>
</div>

</TabItem>

<TabItem value="graspnet" label="GraspNet-Baseline">

<h3 id="graspnet-baseline">GraspNet-Baseline</h3>

Después de configurar el entorno y los pesos de GraspNet-Baseline en la sección 1, comprueba las dependencias y abre la vista previa de la cámara.

```bash
bash scripts/check_env.sh --backend graspnet
bash examples/graspnet_camera/run.sh
```

Pulsa **G** o **Space** en la ventana de la cámara para generar candidatos y, después, inspecciónalos en la ventana de la nube de puntos. Pulsa **R** para reanudar la transmisión en directo. Después de comprobar los candidatos, pulsa **Q** o **Esc** para salir de la vista previa.

Completa la calibración mano-ojo y la comprobación de la conexión del brazo de la sección 3 y, después, comprueba las dependencias para el agarre con GraspNet.

```bash
bash scripts/check_env.sh --backend graspnet --robot
```

:::warning
El comando de agarre habilita el brazo y lo mueve a la pose de preparación al iniciar, incluso con `--dry-run`. Antes de ejecutarlo, retira a las personas, los cables y los obstáculos de la zona de movimiento.
:::

Una vez superadas las comprobaciones, ejecuta el siguiente comando para iniciar el agarre con el brazo.

```bash
bash examples/graspnet_grasp/run.sh --target-class "yellow banana"
```

Espera a que el brazo se detenga en la pose de preparación. Pulsa **G** o **Space** en la ventana de imagen para ejecutar la inferencia y realizar un agarre alcanzable. Pulsa **Q** o **Esc** para finalizar la sesión y devolver el brazo a su posición inicial. [Ejemplo de brazo con GraspNet](https://github.com/LAN-GER/Rebot-Arm-B601-Visual-Grasping/blob/main/examples/graspnet_grasp/README.md)

</TabItem>

</GraspingTabs>
</div>

## Solución de problemas

- **La cámara no puede grabar.** Comprueba `camera.type`, el número de serie y los permisos USB. Confirma que la cámara admita la resolución y la frecuencia de fotogramas seleccionadas y vuelve a ejecutar el comando de captura de la sección 2.
- **El brazo permanece inmóvil después de pulsar G.**
  - **OBB filtrado o AnyGrasp.** Confirma que el comando incluya `--execute`. Comprueba `result.json` y los registros del terminal para determinar si el detector no encontró el objetivo, la nube de puntos no superó las comprobaciones de calidad, el candidato estaba fuera del espacio de trabajo o la cinemática inversa no encontró una solución.
  - **GraspNet-Baseline.** Confirma que estés ejecutando `examples/graspnet_grasp/run.sh`. Con `--dry-run`, el programa omite el movimiento de agarre. Comprueba si el terminal indica que falta la calibración mano-ojo, que no es válida o que no hay ningún candidato alcanzable.
- **El candidato parece correcto en la imagen, pero el agarre está desplazado.** Comprueba si el soporte de la cámara se ha movido, si la matriz mano-ojo corresponde a la cámara actual y si `planning.T_grasp_tcp` coincide con la pinza actual. Tras confirmar un desplazamiento en la dirección de aproximación, usa `--insertion-depth-mm` con los motores filtrados para sustituir la distancia de inserción adicional de la ejecución, en milímetros. El valor predeterminado es 0 mm para OBB filtrado y 5 mm para AnyGrasp filtrado. Comprueba el candidato y la separación entre la pinza y la mesa después de cada ajuste.
- **La comprobación del entorno indica `[MANUAL]`.** El código de salida `3` significa que debes proporcionar manualmente los elementos restantes, como la licencia de AnyGrasp, los pesos de detección o la matriz mano-ojo. Añade los archivos y vuelve a ejecutar la comprobación con los mismos argumentos. [Solución de problemas del entorno y del SDK](https://github.com/LAN-GER/Rebot-Arm-B601-Visual-Grasping/blob/main/docs/sdk_setup.md)
- **Falta un script antiguo.** Inicia cada ejemplo con el archivo `run.sh` de su directorio. Los lanzadores de compatibilidad se encuentran en `scripts/legacy/`, por ejemplo `bash scripts/legacy/anygrasp.sh`. Ejecuta `bash scripts/run_python.sh -m rebot_grasp --help` para ver las opciones de la CLI del proyecto.

Para consultar la lista completa de puntos de entrada y convenciones de coordenadas, consulta el [índice de ejemplos](https://github.com/LAN-GER/Rebot-Arm-B601-Visual-Grasping/blob/main/examples/README.md) y la [arquitectura del proyecto](https://github.com/LAN-GER/Rebot-Arm-B601-Visual-Grasping/blob/main/docs/architecture.md).
