---
title: Ping-pong con reBot-DM
sidebar_label: Ping-pong con reBot-DM
description: Prueba a hacer rebotar una pelota con el reBot Arm B601-DM en tu navegador o en MuJoCo. Aprende a montar la pala, calibrar la cámara y probar el brazo real por etapas.
slug: /rebot_arm_b601_dm_ping_pong
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png
sku: 100065783, 100095532
keywords:
  - reBot Arm B601-DM
  - Scratch 120
  - ping-pong
  - RealSense D435i
  - MuJoCo
  - Isaac Lab
translation:
  skip: [zh-CN]
last_update:
  date: 2026-12-23
  author: liujunjie
createdAt: '2026-12-23'
updatedAt: '2026-12-23'
url: https://wiki.seeedstudio.com/es/rebot_arm_b601_dm_ping_pong/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import '/src/css/rebot-wiki-style.css';

<style>{`
  article .anchor > .hash-link { display: none; }
`}</style>

<div className="text--center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png" width={800} alt="reBot Arm B601-DM" />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-B601-DM-Bundle.html" target="_blank" rel="noopener noreferrer">
    <span>Consigue uno ahora</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

Comprueba cuántas veces puede hacer rebotar una pelota el **reBot Arm B601-DM** en tu navegador. La altura objetivo es de **17 cm** por encima de la pala. No se requiere instalación ni hardware.

El proyecto incluye el modelo entrenado **Scratch 120**. Antes de [usar el brazo real](#brazo-real), [ejecuta el modelo localmente en MuJoCo](#simulación-local) para comprobar tu configuración.

<GitHubStarButton owner="Yakamoz-27" repo="rebot-b601-pingpong" fallbackCount={14} />

## Prueba el ping-pong en tu navegador {#experience}

Selecciona **DM Bounce** y haz clic en **Drop**. La pelota cae desde unos 25 cm por encima del centro de la pala.

Haz clic dentro del anillo para elegir un punto de caída. Arrastra para girar la vista, pulsa la barra espaciadora para soltar la pelota en el centro o pulsa `R` para reiniciar.

<div className="video-container" style={{height: 'clamp(380px, 64vh, 580px)', paddingBottom: 0}}>
  <iframe
    src="https://welt-liu.github.io/rebot-b601-pingpong/?lang=en"
    title="Interactive reBot-DM Scratch 120 ping-pong experience"
    loading="lazy"
    allowFullScreen
  />
</div>

<div className="text--center margin-bottom--md">
  <a className="rebot-simulation-launch" href="https://welt-liu.github.io/rebot-b601-pingpong/?lang=en" target="_blank" rel="noopener noreferrer">Pruébalo en una pestaña nueva <span aria-hidden="true">↗</span></a>
</div>

## 1. Haz rebotar una pelota en la simulación {#simulation}

### Comprueba la altura del rebote y la distancia al centro de la pala

Cambia de pestaña para ver la altura del rebote y la distancia al centro de la pala en los ejemplos de MuJoCo.

<Tabs defaultValue="bounce">

<TabItem value="bounce" label="Rebotes de Scratch 120">

<figure className="text--center" style={{margin: '1rem 0'}}>
  <svg role="img" aria-label="One MuJoCo trial with 36 consecutive hits in 12 s and an average bounce height of 16.8 cm." width="100%" viewBox="0 0 720 294" style={{maxWidth: 800}} fontSize="21" fontFamily="inherit" fill="#193449">
    <rect width="720" height="294" rx="14" fill="#f0f6fa" />
    <text x="22" y="34" fontWeight="bold">Altura máxima (cm)</text>
    <text x="695" y="34" textAnchor="end" fill="#007064">Objetivo: 17 cm</text>
    <path d="M58 62H684M58 218H684" stroke="#aec3cd"/>
    <path d="M58 140.0H684" stroke="#007064" strokeWidth="2" strokeDasharray="8 6"/>
    <g textAnchor="end"><text x="45" y="69">21</text><text x="45" y="147.0" fill="#007064">17</text><text x="45" y="225">13</text></g>
    <polyline points="75.4,109.5 92.8,117.6 110.2,125.9 127.6,120.7 144.9,135.2 162.3,163.8 179.7,146.8 197.1,134.0 214.5,100.7 231.9,137.8 249.3,165.3 266.7,175.3 284.1,185.2 301.4,184.8 318.8,131.6 336.2,160.6 353.6,171.6 371.0,121.2 388.4,122.0 405.8,112.9 423.2,118.5 440.6,138.4 457.9,143.4 475.3,144.4 492.7,154.6 510.1,112.3 527.5,118.4 544.9,136.5 562.3,163.2 579.7,169.6 597.1,156.3 614.4,154.5 631.8,154.2 649.2,164.2 666.6,154.9 684.0,174.0" fill="none" stroke="#265e9d" strokeWidth="4" strokeLinejoin="round" />
    <g textAnchor="middle"><text x="75.4" y="248">1</text><text x="197.1" y="248">8</text><text x="318.8" y="248">15</text><text x="440.6" y="248">22</text><text x="562.3" y="248">29</text><text x="684.0" y="248">36</text><text x="364" y="277">Número de golpe</text></g>
  </svg>
  <figcaption>Una prueba en MuJoCo con 36 golpes consecutivos en 12 s y una altura media de rebote de 16,8 cm.</figcaption>
</figure>

</TabItem>

<TabItem value="balance" label="Equilibrio (solo simulación)">

<figure className="text--center" style={{margin: '1rem 0'}}>
  <svg role="img" aria-label="DM balancing in MuJoCo, sampled every 0.1 s. The dashed line marks 1 cm from the paddle center." width="100%" viewBox="0 0 720 294" style={{maxWidth: 800}} fontSize="21" fontFamily="inherit" fill="#193449">
    <rect width="720" height="294" rx="14" fill="#f0f6fa" />
    <text x="22" y="34" fontWeight="bold">Distancia al centro (mm)</text>
    <text x="695" y="34" textAnchor="end" fill="#007064">Tolerancia respecto al centro: 10 mm</text>
    <path d="M58 62H684M58 218H684" stroke="#aec3cd"/>
    <path d="M58 173.4H684" stroke="#007064" strokeWidth="2" strokeDasharray="8 6"/>
    <g textAnchor="end"><text x="45" y="69">35</text><text x="45" y="180.4" fill="#007064">10</text><text x="45" y="225">0</text></g>
    <polyline points="58.0,83.5 65.8,93.8 73.7,95.0 81.5,94.1 89.3,99.3 97.1,118.1 104.9,139.9 112.8,160.5 120.6,184.5 128.4,203.8 136.2,213.8 144.1,207.5 151.9,207.9 159.7,208.2 167.6,209.3 175.4,198.2 183.2,198.5 191.0,201.3 198.8,199.6 206.7,197.6 214.5,187.3 222.3,188.4 230.2,194.5 238.0,191.1 245.8,191.8 253.6,190.3 261.5,189.4 269.3,191.8 277.1,194.6 284.9,196.7 292.8,198.2 300.6,196.8 308.4,200.4 316.2,200.6 324.1,198.8 331.9,200.0 339.7,198.4 347.5,197.6 355.3,202.9 363.2,208.0 371.0,205.7 378.8,210.5 386.7,202.5 394.5,203.4 402.3,201.6 410.1,203.4 417.9,207.3 425.8,213.1 433.6,211.0 441.4,213.0 449.2,209.9 457.1,214.9 464.9,211.4 472.7,212.9 480.6,208.4 488.4,207.5 496.2,213.5 504.0,211.3 511.8,207.3 519.7,212.2 527.5,212.2 535.3,213.8 543.2,214.3 551.0,216.5 558.8,212.2 566.6,212.9 574.4,212.1 582.3,214.8 590.1,210.0 597.9,217.4 605.8,212.0 613.6,213.4 621.4,216.8 629.2,213.3 637.1,211.7 644.9,212.8 652.7,214.7 660.5,215.7 668.4,211.2 676.2,209.5 684.0,212.9" fill="none" stroke="#265e9d" strokeWidth="4" strokeLinejoin="round" />
    <g textAnchor="middle"><text x="58.0" y="248">0</text><text x="214.5" y="248">2</text><text x="371.0" y="248">4</text><text x="527.5" y="248">6</text><text x="684.0" y="248">8</text><text x="364" y="277">Tiempo (s)</text></g>
  </svg>
  <figcaption>Equilibrio de DM en MuJoCo, con muestras cada 0,1 s. La línea discontinua marca 1 cm de distancia al centro de la pala.</figcaption>
</figure>

</TabItem>

</Tabs>

### Ejecuta MuJoCo localmente {#local-simulation}

Usa un ordenador Linux con Python 3.11, Git y un compilador G++ compatible con OpenMP. Deja el brazo desconectado. Puedes omitir la impresión y no necesitas una GPU dedicada. Ejecuta los comandos en orden.

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>Configura el entorno de Python</h4>

Abre una nueva terminal de Linux. Usa `.venv` como nombre del entorno del proyecto. Conda es opcional.

Si ya tienes el proyecto, comienza en su carpeta principal y omite la primera línea.

```bash
git clone https://github.com/Yakamoz-27/rebot-b601-pingpong.git
cd rebot-b601-pingpong
python3.11 -m venv .venv
```

En cada terminal nueva, ejecuta ambas líneas desde la carpeta del proyecto, también para la simulación.

```bash
source .venv/bin/activate
export REBOT_ARM=dm
```

Instala las dependencias y ejecuta las comprobaciones. Busca `OK` junto a cada archivo y al final de la prueba.

```bash
.venv/bin/python -m pip install numpy pyyaml "mujoco>=3.6,<4" opencv-python
(cd deploy/policies/scratch120_20261220 && sha256sum -c SHA256SUMS)
python -B tests/test_dm_scratch120.py -v
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>Simula rebotes o equilibrio</h4>

<Tabs defaultValue="bounce">

<TabItem value="bounce" label="Rebotes de Scratch 120">

Comprueba el entorno de simulación. La primera ejecución puede tardar un momento.

```bash
export OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1
python -B tools/dm_scratch/test_holdout.py
```

Cuando veas `Ran 3 tests` y `OK`, simula una prueba.

```bash
OUT="logs/dm/review_$(date +%Y%m%d_%H%M%S)"
ACTOR=deploy/policies/scratch120_20261220/scratch.npz
python -B tools/dm_scratch/holdout.py --seed 809173 --balls 1 --jobs 1 \
  --target-cm 17 --policies "scratch=$ACTOR" --output "$OUT/one"
```

Esta prueba no tiene ventana de animación. Muestra la duración (`seconds`), los golpes consecutivos (`streak`) y la altura media de rebote (`apex_cm`).

```bash
python - "$OUT/one/summary.csv" <<'PY'
import csv, sys
with open(sys.argv[1]) as f:
    row = next(csv.DictReader(f))
print("seconds:", row["seconds"], "streak:", row["streak"], "apex_cm:", round(float(row["apex_cm"]), 1))
PY
```

El ejemplo se ejecutó durante **12 segundos con 36 golpes consecutivos y una altura media de rebote de 16,8 cm**. Los resultados pueden variar ligeramente según la versión. Para más detalles, consulta `episodes.csv` y `hits.csv` en `$OUT/one/`.

</TabItem>

<TabItem value="balance" label="Equilibrio (solo simulación)">

Ejecuta tres pruebas y comprueba si la pelota se estabiliza a menos de 1 cm del centro de la pala. Añade `--viewer` para ver la simulación.

```bash
python real/balance_ball.py --backend mujoco --yes --episodes 3
```

</TabItem>

</Tabs>

  </div>
</section>

</div>

Si aparece un error que indica que falta `mujoco/mujoco.h`, ejecuta `source .venv/bin/activate` y reinstala MuJoCo con el comando anterior. Otros entornos de Python pueden colocar los archivos en ubicaciones diferentes.

### Entrena y prueba un modelo de rebote en simulación (opcional)

Entrenar un modelo nuevo requiere una GPU NVIDIA compatible con CUDA. Si usas el modelo Scratch 120 suministrado, pasa directamente a [el brazo real](#brazo-real).

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>Prepara los entornos de entrenamiento</h4>

Prepara los tres entornos siguientes. Desde la raíz del proyecto, establece `M`, `P` y `C` con sus respectivas rutas de Python.

| Entorno | Dependencias |
| --- | --- |
| M · Simulación y gráficos | [Entorno de simulación local](#simulación-local) más Matplotlib |
| P · Entrenamiento y evaluación | Python 3.12, Isaac Lab 3.0.0, ovphysx 0.6.4.72118723, PyTorch 2.11.0, NumPy 2.2.6, Numba 0.68.1 |
| C · Conversión inicial | Python 3.12, isaacsim-asset-isolated e isaacsim-robot-schema 6.2.0.0, urdf-usd-converter 0.3.2 |

```bash
export REBOT_ARM=dm OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1
S=tools/dm_scratch
M="$PWD/.venv/bin/python"
export PYTHONPATH="$PWD:$PWD/tools/dm_identify:$PWD/source:$PWD/tools:$PWD/$S:$PWD/real"
P="$PWD/.venv-isaac/bin/python"
C="$PWD/.venv-import/bin/python"
export NUMBA_CACHE_DIR="$PWD/logs/dm/numba_ppo"
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>Convierte el modelo DM</h4>

Ejecuta esto solo si `logs/dm/isaac_dm` no existe. Si falla la validación, comprueba los archivos del modelo y de las mallas.

```bash
"$C" -B tools/dm_identify/dm_usd.py
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h4>Entrena y exporta la política</h4>

Prueba la cámara simulada y el software de entrenamiento. Inicia el entrenamiento cuando ambas pruebas se hayan superado.

```bash
NUMBA_CACHE_DIR="$PWD/logs/dm/numba_test" "$P" -B "$S/test_camera.py"
"$P" -B "$S/test_learner.py"
```

```bash
RUN="logs/dm/train_$(date +%Y%m%d_%H%M%S)"
"$P" -Bu "$S/train.py" --envs 1024 --updates 144 --rollout 24 --save-every 12 \
  --seed 636127 --target-cm 17 --output "$RUN"
```

Después del entrenamiento, busca `scratch.pt` y `scratch.npz` de la actualización 120 en `$RUN/u0120/`. Mantén intactos los archivos originales del modelo.

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">

<h4>Prueba en ambos simuladores</h4>

Prueba 64 pelotas en cada simulador, MuJoCo e Isaac Lab.

```bash
"$M" -B "$S/screen.py" "$RUN"
"$M" -B "$S/final_check.py" "$RUN" --isaac-python "$P" --balls 64 --jobs 5
"$M" -B "$S/report.py" "$RUN"
```

Abre `$RUN/comparison.csv`. Una prueba satisfactoria dura 12 segundos activos con al menos 20 golpes válidos consecutivos. El Scratch 120 original obtuvo 62/64 en MuJoCo y 30/64 en Isaac Lab. Después de la simulación, inicia la verificación en hardware de cualquier política nueva en modo sombra.

  </div>
</section>

</div>

## 2. Haz rebotar una pelota con el brazo real {#real-arm}

### Comprueba los requisitos de hardware y seguridad

Después de [simular un rebote en MuJoCo](#simulación-local), utiliza el mismo ordenador y entorno de Python. Prepara un B601-DM, un adaptador USB–CAN, una cámara RealSense D435i con soporte fijo, una pala blanca, una pelota de ping-pong blanca y el marcador impreso que se muestra a continuación.

:::caution Comprueba estos requisitos antes de usar un brazo real

- Necesitas una **parada de emergencia física y un soporte independiente** que pueda sostener el brazo si pierde alimentación.
- La calibración requiere un **programa de guiado manual** que transmita los ángulos de las seis articulaciones. El proyecto no incluye ninguno. Si aún no tienes uno, utiliza las [simulaciones](#simulación) por ahora.

:::

:::warning Antes de cada movimiento

- Asegura la base y comprueba que el soporte independiente pueda sostener el brazo. El brazo puede caer incluso después de que termine el programa.
- Despeja toda la trayectoria del brazo y la pala, incluida la trayectoria de retorno. Mantén una mano sobre la parada de emergencia física.
- Mantén visible la terminal del brazo. El operador debe comprobar la zona y escribir cada `yes` personalmente. Utiliza solo las primeras seis articulaciones (J1 a J6). Mantén activas todas las protecciones de velocidad, ángulo y comunicación.
- Si el brazo se mueve de forma inesperada, una articulación se retrasa o el ordenador pierde la comunicación con el brazo, detén la prueba inmediatamente y sigue el procedimiento de emergencia de tu instalación. En caso de peligro, utiliza la parada de emergencia física.
:::

### Imprime el marcador y monta la pala

**Imprime el marcador.** [Descarga el marcador ArUco para la pala (PDF A4)](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-dm-ping-pong/dm-marker-a4.pdf). Imprime al 100 % con el ajuste a la página desactivado. Comprueba que la escala mida 10 cm.

**Imprime la pala en 3D.** Imprime primero la muestra de ajuste y comprueba que encaje entre los soportes de la pinza. Omite la tabla si ya tienes la pala blanca correspondiente.

:::warning Sujeta el brazo y desconecta la alimentación antes de montar la pala

La pala une los dos soportes de la pinza. Mantén la pinza cerrada una vez montada la pala. Nunca envíes comandos a la articulación 7 (J7), que acciona la pinza. Esto incluye abrir, cerrar, llevar a la posición de origen y establecer el cero.

:::

<figure className="text--center" style={{margin: '1rem 0'}}>
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/3e8fae0a099bfdd11ecf1d7748b6795ad97cfb68/hardware/out/paddle_preview.png" width={800} loading="lazy" alt="Paddle fitted between two gray mounts with four sets of fasteners in red" />
  <figcaption>Monta la pala entre los dos soportes grises. Las piezas rojas muestran dónde van los cuatro tornillos, tuercas y arandelas.</figcaption>
</figure>

| Vista previa | Archivo de impresión | Uso |
| --- | --- | --- |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/paddle_tcp.png" width={168} style={{minWidth: 86}} loading="lazy" alt="One-piece paddle with ribs and mounting block" /> | [STL de la pala](https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/main/hardware/out/paddle_tcp.stl) · [3MF A1 prelaminado](https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/main/hardware/out/paddle_tcp_A1_PLA.3mf) | Imprime una pala de 150 mm en PLA blanco con la cara hacia abajo. Mantén la cara blanca para Scratch 120.<br /><mark><strong>Utiliza cuatro tornillos de cabeza cilíndrica con hexágono interior M2.5 × 12 mm con sus correspondientes tuercas y arandelas planas.</strong></mark> |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/soft_gripper_base_DM.png" width={168} style={{minWidth: 86}} loading="lazy" alt="Gripper mount with triangular reinforcement" /> | [STL del soporte de la pinza](https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/main/hardware/out/soft_gripper_base_DM.stl) | Utiliza dos soportes de pinza. Imprime repuestos en PETG si es necesario. |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/fit_sample.png" width={168} style={{minWidth: 86}} loading="lazy" alt="Sample of the paddle mounting block" /> | [STL de la muestra de ajuste](https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/main/hardware/out/fit_sample.stl) | Comprueba el ajuste entre los dos soportes antes de imprimir la pala completa. |

### Coloca la cámara y el brazo

Sujeta la base del brazo a una mesa plana. Monta la D435i a un lado con la lente casi nivelada. Ambas vistas infrarrojas deben incluir la pala y toda la trayectoria de la pelota. Mantén la iluminación constante y el soporte y los cables fuera del alcance del brazo.

<figure className="text--center" style={{margin: '1rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-dm-ping-pong/dm-bounce-scene.webp" width={770} loading="lazy" alt="The D435i on the left faces the white ball above the level paddle on the B601-DM" />
  <figcaption>Ejemplo de disposición en el simulador. Desde un lado, la cámara debe ver la pelota durante todo su recorrido, desde el punto más alto hasta la pala.</figcaption>
</figure>

### Instala MotorBridge y comprueba la retroalimentación de las articulaciones

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>Configura el ordenador para leer los datos del motor</h4>

Deja el hardware desconectado. Instala Rust (versión de referencia 1.89.0), Cargo, GNU patch, tar y binutils.

Instala MotorBridge en el entorno de Python (`.venv`) que creaste para la simulación local.

<div className="margin-bottom--md">
  <a className="rebot-simulation-launch" href="#local-simulation">Ver la configuración de la simulación local <span aria-hidden="true">↑</span></a>
</div>

Si las carpetas ya existen en `external`, comprueba primero sus versiones.

```bash
mkdir -p external
git clone https://github.com/Seeed-Projects/reBotArm_control_py.git external/reBotArm_control_py &&
  git -C external/reBotArm_control_py checkout --detach 131dcf2c252802be54903e3f14c3222e16ce4125
git clone --branch v0.5.0 --depth 1 https://github.com/motorbridge/motorbridge.git external/motorbridge
.venv/bin/python -m pip install pyrealsense2 zstandard "motorbridge==0.5.0"
bash tools/build_dm_pair.sh --check
```

Una vez superadas todas las comprobaciones, compila MotorBridge.

```bash
bash tools/build_dm_pair.sh
```

Verifica la instalación. Copia íntegramente cada comando que comience por `MOTORBRIDGE_LIB=`. No lo incluyas en `~/.bashrc`.

```bash
MOTORBRIDGE_LIB="$PWD/.local/dm_pair/libmotor_abi.so" \
  .venv/bin/python -B - <<'PY'
import os
from motorbridge import __version__, abi_version
from motorbridge.abi import get_abi
lib = get_abi().lib
assert __version__ == abi_version() == '0.5.0'
assert os.path.samefile(lib._name, os.environ['MOTORBRIDGE_LIB'])
for name in ('rebot_dm_state_age', 'rebot_dm_serial_counts',
             'rebot_dm_frame_pair', 'rebot_dm_frame_pair_v2'):
    assert hasattr(lib, name), name
print('ABI OK', lib._name)
PY
```

Cuando veas `ABI OK` y la ruta a `.local/dm_pair/libmotor_abi.so`, ejecuta las pruebas de comunicación simulada.

```bash
MOTORBRIDGE_LIB="$PWD/.local/dm_pair/libmotor_abi.so" \
  .venv/bin/python -B tests/test_dm_link_pty.py -v
```

Conecta el hardware solo después de que se superen ambas pruebas. Si ves `skipped`, comprueba la ruta del paso anterior.

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>Conecta los cables y comprueba las lecturas de las articulaciones</h4>

Con la alimentación desconectada, conecta los cables de señal y alimentación como se muestra a continuación. Comprueba la base y el cableado antes de encender el equipo. Cierra cualquier otro programa que utilice el puerto serie del adaptador USB–CAN y comprueba que Linux detecta el puerto.

<figure className="text--center" style={{margin: '1rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-dm/02-2-follower-wiring-overview-dm-en.webp" width={800} loading="lazy" alt="B601-DM base with a power and signal splitter and a USB–CAN adapter connected to the computer." />
  <figcaption>Sigue ambos recorridos desde la base, a través del divisor, hasta el adaptador USB–CAN y la alimentación. Usa un equipo Linux para esta demostración.</figcaption>
</figure>

```bash
ls -l /dev/ttyACM0
```

Comprueba que `/dev/ttyACM0` coincide con `channel` en `real/config/rebotarm_dm_arm_only.yaml` y que tu cuenta tiene permisos de lectura y escritura. Si no aparece, consulta la sección de solución de problemas más abajo.

Sujeta el brazo en su posición inicial plegada, denominada posición cero. Este comando solo muestra los ángulos de las articulaciones. Los motores permanecen apagados.

```bash
MOTORBRIDGE_LIB="$PWD/.local/dm_pair/libmotor_abi.so" \
  .venv/bin/python real/read_joints.py
```

1. Las seis lecturas están en grados. Levanta suavemente a mano la parte superior del brazo. La segunda lectura (J2) debería volverse positiva. Levanta el antebrazo y comprueba que la tercera lectura (J3) también se vuelve positiva.
2. **Detente si una lectura cambia en la dirección incorrecta o muestra `nan`. No continúes con el siguiente paso.**
3. Vuelve a plegar el brazo hasta la posición cero. Comprueba que los seis ángulos estén a unos 8,6° o menos de cero. Cuando veas `ZERO POSE OK`, pulsa **Ctrl+C** para salir.

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h4>Mueve lentamente la pala hasta su posición</h4>

**El brazo se moverá después de que confirmes.** Despeja la zona y mantén una mano sobre la parada de emergencia. Cuando escribas `yes` en el indicador, el brazo se extenderá lentamente y mantendrá la pala boca arriba y casi nivelada. El centro debe quedar a unos 40 cm delante de la base y a 35 cm de altura. Esta es la *posición de rebote*, que aparece como `工作位` en la terminal.

```bash
MOTORBRIDGE_LIB="$PWD/.local/dm_pair/libmotor_abi.so" \
  .venv/bin/python real/goto_pose.py --backend real --target bounce
```

Detén el movimiento inmediatamente si difiere de la simulación. De lo contrario, comprueba que el recorrido de regreso esté despejado y pulsa **Enter** para volver a plegar el brazo. Confirma que el brazo se haya detenido y que los motores estén apagados antes de continuar.

  </div>
</section>

</div>

### Calibra la cámara y nivela la pala

:::caution El paso 2 requiere un programa de guiado manual

Durante la captura, solo el programa de guiado manual puede utilizar el puerto serie del brazo. **Si no dispones de uno, detente después de la vista previa del paso 1.**
:::

<details className="rebot-demo-details">
<summary>Para desarrolladores que ayudan con la configuración: envío de lecturas de las articulaciones</summary>

Usa un socket de datagramas Unix abstracto de Linux con el mismo usuario en la misma máquina. Envía `b"ready"` una vez a `f"\0dm_probe_{os.getuid()}"` y, después, envía cada muestra de retroalimentación en el siguiente formato.

```python
payload = struct.pack("<d6d?", time.perf_counter(), *q_rad, status == "LOCKED")
```

Usa `time.perf_counter()` en el instante del muestreo. Para `q_rad`, envía los ángulos sin procesar en radianes del kit de desarrollo de software (SDK) del motor, en orden de J1 a J6. Al levantar la parte superior del brazo o el antebrazo, la lectura del SDK para J2 o J3 es negativa. La visualización anterior de `read_joints.py` invierte el signo, por lo que allí se ven valores positivos. Conserva los signos originales y omite las compensaciones de nivelación al enviar los datos.

El receptor rechaza una muestra si transcurren más de 50 ms entre lecturas de retroalimentación, si el estado deja de ser `LOCKED` o si el ángulo de alguna articulación varía más de 0,003 rad durante la captura.

</details>

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>Coloca el marcador y comprueba que la cámara lo detecta</h4>

[Descarga el marcador de la pala (PDF A4)](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-dm-ping-pong/dm-marker-a4.pdf) e imprímelo al 100 %. Usa el siguiente diagrama únicamente como guía de medición.

1. Comprueba que la escala impresa mida 10 cm de largo. Recorta por las marcas de las esquinas, conservando el margen blanco.
2. Mide desde el exterior del borde negro izquierdo hasta el exterior del borde negro derecho. Anota el ancho en milímetros, normalmente **37,5 mm**.
3. Con el brazo sujeto y la alimentación desconectada, pega el papel plano sobre la pala blanca. Fija la cámara y la base y deja ambas en su sitio.

<figure className="text--center" style={{margin: '1rem 0'}}>
  <svg role="img" aria-label="ArUco DICT_4X4_50 ID 1. Measure between the outer edges of the black border, excluding the white margin." width="100%" viewBox="0 0 720 310" style={{maxWidth: 800}} fontSize="21" fontFamily="inherit" fill="#193449">
    <rect width="720" height="310" rx="14" fill="#f0f6fa" />
    <rect x="24" y="18" width="224" height="224" fill="white"/>
    <path fill="black" d="M52 46h168v168H52z"/>
    <path fill="white" d="M80 102h112v28H80zM80 130h28v56H80zM164 130h28v28H164zM136 158h28v28H136z"/>
    <path d="M52 224v45m168-45v45M52 260H220" stroke="#007e70" strokeWidth="3"/>
    <text x="136" y="291" textAnchor="middle" fill="#007e70" fontWeight="bold">37,5 mm</text>
    <text x="282" y="55" fontWeight="bold">DICT_4X4_50 · ID 1</text>
    <text x="282" y="94">Mide solo el cuadrado negro</text>
    <path d="M282 125H682" stroke="#b3c9d4"/>
    <text x="282" y="175" fontWeight="bold" fill="#007e70">Espacio</text>
    <text x="390" y="175">Registra 12 o más posiciones</text>
    <text x="282" y="222" fontWeight="bold" fill="#007e70">V</text>
    <text x="390" y="222">Verifica con 5 o más poses nuevas</text>
    <text x="282" y="269" fontWeight="bold" fill="#007e70">q</text>
    <text x="390" y="269">Solo detiene la captura</text>
  </svg>
  <figcaption>Mide el ancho indicado por la línea verde. Conserva el margen blanco en el papel y exclúyelo de la medición.</figcaption>
</figure>

Abre una terminal para la cámara en la carpeta del proyecto y configura el entorno como se describe en [Ejecutar MuJoCo localmente](#simulación-local). Introduce el número de serie de la D435i cuando se te solicite. Comprueba que haya un único marcador etiquetado como `ID 1`. Pulsa `q` para cerrar la vista previa y deja la terminal abierta.

```bash
read -r -p 'D435i serial: ' SERIAL
bash tools/dm_aruco.sh preview --serial "$SERIAL"
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>Registra poses distintas para la calibración y la verificación</h4>

Sustituye `37.5` después de `--side-mm` por el ancho medido del cuadrado negro en milímetros.

```bash
bash tools/dm_aruco.sh collect --serial "$SERIAL" --id 1 --side-mm 37.5
```

1. Anota la ruta completa de la carpeta que aparece después de `采集就绪`. Comprueba el soporte, la parada de emergencia y la zona circundante; después, inicia el programa de guiado manual en otra terminal siguiendo el procedimiento de tu instalación.
2. Guía la pala según las indicaciones del programa de guiado manual. Espera a que aparezca `LOCKED` y un recuadro verde estable alrededor del marcador en la ventana de la cámara. Pulsa **Espacio** una vez y mantén la pala inmóvil hasta que veas `SAVED`.
3. Varía la posición y la inclinación de la pala. Repite el proceso hasta que `fit` alcance al menos **12**.
4. Repite el proceso con al menos **5** poses nuevas, usando `V` en lugar de Espacio. Comprueba que `check` alcance al menos **5**. Ambos conjuntos deben incluir poses en las que el marcador sea legible en las dos imágenes infrarrojas.
5. Al pulsar **q** en la ventana de la cámara solo se detiene la grabación. Sal del programa de guiado manual en su propia terminal. Comprueba que el brazo esté sujeto y que la alimentación esté desconectada antes de retirar el marcador.

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h4>Comprueba los errores de calibración, el seguimiento y las coordenadas de la pelota</h4>

En la terminal de la cámara, pega la ruta de la carpeta de captura del paso anterior cuando se te solicite.

```bash
read -r -p 'Session directory: ' SESSION
bash tools/dm_aruco.sh joint "$SESSION"
```

Abre `stereo_report.json` y revisa los errores de calibración en `joint` → `check`.

<details>
<summary>¿Cómo interpreto los valores de error?</summary>

Los dos valores de `ir_raw_rms_px` indican el error cuadrático medio en píxeles de las esquinas del marcador en las imágenes infrarrojas izquierda y derecha. `center_median_mm` y `center_max_mm` indican los errores mediano y máximo de la posición del centro del marcador en milímetros.

</details>

**Comprueba el seguimiento de la pelota.** Mantén el brazo sujeto y apagado durante ambas comprobaciones.

```bash
python -B tools/dm_drop_check.py "$SESSION"
```

1. Retira la pelota y las manos del campo de visión. Pulsa Espacio en la vista previa.
2. Espera a que aparezca `READY` y alinea la pelota blanca con el anillo. Aleja la pelota de la cámara si aparece `AWAY` o acércala si aparece `CLOSER`. Suéltala cuando el anillo se vuelva verde y muestre `OK - DROP`.
3. Comprueba que el marcador siga la pelota durante toda su caída. Pulsa `q` para terminar antes o espera 30 segundos.

**Verifica las coordenadas de la pelota.** Coloca un soporte en la zona de rebote donde puedas medir de forma independiente el centro de la pelota.

```bash
python -B tools/dm_static_ball.py "$SESSION"
```

1. Deja el soporte vacío dentro del campo de visión. Retira la pelota y las manos y, después, pulsa `B` en la ventana de imagen para registrar el fondo. Repite este paso cada vez que muevas el soporte.
2. Coloca la pelota en el soporte, aparta las manos y pulsa Espacio. Anota los valores X, Y y Z que aparecen después de `球心中位数 XYZ mm`.
3. Compara cada valor con tus mediciones en milímetros respecto a la base del brazo. Pulsa `q` para salir y retira el soporte y la pelota.

**Detente aquí si faltan las coordenadas, el seguimiento se interrumpe con frecuencia o no estás seguro de que los errores sean aceptables.** Revisa el informe y tus mediciones con alguien familiarizado con el equipo.

**Guarda la calibración.** Verifica la carpeta de la sesión, el número de serie de la cámara, la posición de montaje y las mediciones; después, calcula la suma de comprobación SHA-256.

```bash
sha256sum "$SESSION/joint_candidate.json"
```

Anota por separado los primeros 64 caracteres del resultado.

Haz una copia de seguridad de los archivos existentes con estos nombres y sácalos de `config` antes de guardar manualmente los siguientes archivos.

- Copia el archivo `joint_candidate.json` de esta sesión sin modificarlo en la carpeta `config` del proyecto con el nombre `dm_aruco_joint.json`.
- En la misma carpeta, crea un archivo de texto sin formato llamado `dm_aruco_joint.sha256`. Introduce únicamente los 64 caracteres que verificaste de forma independiente. No incluyas el nombre del archivo.

Mantén el archivo de calibración sin cambios y nunca actualices la suma de comprobación automáticamente. Repite la calibración si mueves la cámara o la base del brazo.

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">

<h4>Nivela la pala con una pelota blanca</h4>

**El brazo volverá a extenderse.** Comienza con el brazo plegado en la posición cero. Comprueba el soporte, despeja la zona y mantén una mano sobre la parada de emergencia. Después de confirmar, espera a que la pala deje de moverse y sigue las instrucciones en pantalla.

```bash
MOTORBRIDGE_LIB="$PWD/.local/dm_pair/libmotor_abi.so" \
  .venv/bin/python real/goto_pose.py --backend real --target bounce --level-check
```

<figure className="text--center" style={{margin: '1rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/level-paddle-en.png" width={800} loading="lazy" alt="Looking toward the paddle from behind the base, use w, s, a and d for forward, back, left and right." />
  <figcaption>La pelota naranja ilustra la dirección del movimiento. Usa una pelota blanca y pulsa la tecla correspondiente a la dirección en la que rueda.</figcaption>
</figure>

1. Mira desde detrás de la base y observa hacia dónde rueda la pelota blanca desde el centro.
2. Mantén las manos alejadas y haz clic en la terminal del brazo. Pulsa `w` si la pelota rueda hacia delante, `s` hacia atrás, `a` hacia la izquierda o `d` hacia la derecha. Cada pulsación eleva ese lado 0,2°.
3. Cuando la pelota permanezca quieta, retírala y despeja la trayectoria de retorno. Pulsa `q` en la terminal del brazo para guardar. El brazo intentará volver a plegarse hasta la posición cero. Espera a que se detenga y los motores estén apagados antes de continuar.

```bash
python tools/apply_level_check.py
```

Comprueba la marca de tiempo y los desplazamientos de J4 y J6. Si son correctos, escribe `yes`. Busca `written:` y la ruta a `logs/bounce/camera_to_base.json`.

  </div>
</section>

</div>

### Ejecuta las pruebas en modo sombra, con una pelota y en modo continuo

Abre las terminales A y B. Ejecuta ambas líneas en cada terminal desde la carpeta del proyecto.

```bash
source .venv/bin/activate
export REBOT_ARM=dm
```

Inicia la cámara antes que el brazo en cada etapa.

1. **Terminal A (cámara)** — Mantén las manos y las pelotas fuera del campo de visión durante los primeros 3 segundos. Comprueba que aparezca `no ball` en la vista previa, que el contador de fotogramas aumente y que no haya fotogramas perdidos (`相机丢帧`). Deja la cámara en funcionamiento.
2. **Terminal B (brazo)** — Mantén `scratch120` al final de cada comando del brazo para evitar seleccionar un modelo anterior.

:::warning El brazo se extiende incluso en modo sombra

1. Comienza cada etapa con el brazo plegado en la posición cero. Comprueba el soporte, despeja ambas trayectorias y mantén una mano sobre la parada de emergencia. Tras la primera confirmación, el brazo se mueve lentamente hasta la posición de rebote (velocidad configurada en 0,3 rad/s, unos 17° por segundo).
2. Después de que la pala se extienda, mantenla vacía y las manos fuera del campo de visión durante otros 3 segundos. Comprueba el modo y los desplazamientos de nivelación antes de volver a confirmar.
3. Espera mientras la terminal B muestre `[WAIT]`. Espera a que aparezca **`[READY]`** antes de soltar una pelota. Mantén el cuerpo y las manos fuera del alcance del brazo en todo momento.

**Para una parada normal, detén primero el brazo y después la cámara.** Pulsa `q` en la terminal B para solicitar el retorno a la posición cero plegada. Una vez que el brazo se haya detenido y los motores estén apagados, pulsa `q` en la vista previa de la cámara. Revisa los registros después de cada etapa.

En un retorno registrado a la posición de rebote, el ordenador perdió las lecturas de las seis articulaciones. La causa aún se desconoce. El brazo puede caer incluso después de que se cierre el programa. En caso de peligro, usa la parada de emergencia física. La tecla `q` por sí sola no puede protegerte.
:::

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>Comprueba el seguimiento de la pelota (modo sombra)</h4>

**Terminal A · Cámara**

```bash
bash tools/dm_ball.sh shadow camera
```

**Terminal B · Brazo**

Tras la confirmación, el brazo extiende la pala y la mantiene inmóvil en la posición de rebote.

```bash
bash tools/dm_ball.sh shadow arm scratch120
```

Cuando la terminal B muestre `[READY]`, deja caer una pelota verticalmente sobre el centro de la pala. Compara lo que ves con `估计反弹` (número de rebotes) y `平均顶点` (altura media de rebote) en la terminal B.

Detén ambos programas en el orden indicado anteriormente. Investiga las discrepancias importantes o las pérdidas frecuentes de seguimiento. Continúa con la prueba de una pelota solo después de que el operador confirme que las lecturas coinciden con lo que observó.

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>Prueba el rebote activo con una pelota (ensayo)</h4>

**Terminal A · Cámara**

```bash
bash tools/dm_ball.sh trial camera
```

**Terminal B · Brazo**

El brazo puede golpear rápidamente después de la segunda confirmación. Espera a que aparezca `[READY]` en la terminal B y suelta una sola pelota.

```bash
bash tools/dm_ball.sh trial arm scratch120
```

Después de un ensayo normal, la pala vuelve a la posición de rebote extendida. **Los motores siguen activos. Mantente alejado y no sueltes otra pelota.** Pulsa `q` en la terminal B para solicitar el retorno a la posición cero plegada. Una vez que el brazo se haya detenido y los motores estén apagados, pulsa `q` en la vista previa de la cámara. Comprueba el seguimiento, los golpes y el movimiento de retorno antes de continuar.

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h4>Realiza ensayos repetidos con una pelota a la vez (modo continuo)</h4>

**Terminal A · Cámara**

```bash
bash tools/dm_ball.sh continuous camera
```

**Terminal B · Brazo**

El brazo puede golpear rápidamente después de la segunda confirmación. **El modo continuo no tiene límite de pelotas ni de tiempo. El operador finaliza la sesión pulsando `q` en la terminal B.** Mantén una mano sobre la parada de emergencia en todo momento. Haz sesiones cortas y vigila el calentamiento de la articulación 3 (J3).

```bash
bash tools/dm_ball.sh continuous arm scratch120
```

Espera a que aparezca `[READY]` en la terminal B antes de soltar la primera pelota. Después de un fallo normal, el brazo vuelve a la posición de rebote con los motores aún activos. Espera a que aparezca `[READY]` para el siguiente ensayo antes de soltar otra pelota. Detén primero el brazo. Una vez que se haya detenido y los motores estén apagados, detén la cámara.

  </div>
</section>

</div>

### Solución de problemas

| Síntoma | Qué comprobar primero |
| --- | --- |
| No se puede encontrar o abrir `/dev/ttyACM0` | Comprueba el adaptador y el cable. Ejecuta `echo "$REBOT_ARM"` y busca `dm`. Comprueba que el nombre del dispositivo coincida con `channel`, verifica el acceso de lectura y escritura y cierra otros programas que usen el puerto. |
| No aparece `ID 1` en la vista previa | Usa el PDF anterior. Comprueba que el borde negro esté intacto, que haya un margen blanco, que no haya reflejos y que solo haya un marcador visible. |
| La barra espaciadora no guarda una lectura | Espera a que aparezcan un recuadro verde estable y `LOCKED`. Si nunca aparecen, comprueba si el programa de guiado manual está enviando los ángulos de las articulaciones. |
| El programa de la cámara no se inicia | Comprueba el número de serie de la cámara, el archivo de calibración y la suma de comprobación SHA-256. Si la configuración de la cámara es diferente, detente y verifica el dispositivo y sus registros de calibración. Deja activadas todas las comprobaciones. |
| La terminal B permanece en `[WAIT]` | No sueltes ninguna pelota. Si ves `启动区仍有目标`, comprueba si hay una detección falsa en la pala vacía. Si aparece `未稳定`, detén la prueba y comprueba los errores y las velocidades de las articulaciones indicados. |
| La cámara pierde la pelota con frecuencia | Detén las pruebas. Comprueba la iluminación y las obstrucciones y, después, revisa las grabaciones estéreo en `logs/camera/white_*/`. |
| Las lecturas de las articulaciones se detienen de repente | Deja de soltar pelotas y sigue el procedimiento de emergencia del lugar. El brazo puede caer o no regresar. Para que regrese, es necesario restablecer la comunicación, superar las comprobaciones y obtener la confirmación `HOME` del operador. Conserva `*_live.bin` y `*_servo.npz` en `logs/bounce/` para solucionar el problema. |

### Encuentra los archivos del proyecto

Si usas un asistente de programación, pídele que lea primero [AGENTS.md](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/AGENTS.md).

| Ruta | Contenido |
| --- | --- |
| `assets/b601_dm/` | Modelos del brazo DM y la pala |
| `deploy/policies/scratch120_20261220/` | Modelo de rebote entrenado y comprobaciones de archivos |
| `tools/dm_scratch/` | Herramientas para entrenar y comparar programas de rebote |
| `tools/dm_ball.sh` | Comandos para la cámara, el brazo y los informes sin conexión |
| `real/deploy_bounce.py` | Mueve la pala según la posición y la velocidad de la pelota |

Este proyecto comunitario es mantenido por Yakamoz-27. El código usa Apache-2.0 y los archivos de impresión usan CERN-OHL-W-2.0.
