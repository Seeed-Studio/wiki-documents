---
title: Simulación y recopilación de datos de SO-101 con Isaac Sim DLI
description: Usa Isaac Sim 6.1 para ejecutar la escena de clasificación de viales con SO-ARM101, teleoperar el robot, vincular un brazo seguidor físico y recopilar datos de LeRobot.
keywords:
  - Seeed SO-101
  - LeRobot SO-101
  - SO-ARM101
  - Isaac Sim
  - NVIDIA DLI
  - LeRobot
slug: /soarm101_isaac_sim_dli
image: https://files.seeedstudio.com/wiki/robotics/projects/lerobot/isaac%20sim/isaac_sim_dli.gif
last_update:
  date: 11/16/2026
  author: ZhuYuan
url: https://wiki.seeedstudio.com/es/soarm101_isaac_sim_dli/
createdAt: '2026-11-16'
updatedAt: '2026-11-24'
---

import '/src/css/rebot-wiki-style.css';
import '/src/css/soarm101-pinocchio-style.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Recopilación de datos de SO-ARM101 con Isaac Sim 6.1

<div className="rebot-page soarm-guide">

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/isaac%20sim/isaac_sim_dli.gif" width={800} height={500} style={{height: 'auto'}} alt="SO-ARM101 data collection demo in Isaac Sim" />
</div>

Usa Isaac Sim 6.1 para clasificar viales con el SO-ARM101, registrar datos en formato LeRobot y validar el entrenamiento de ACT. Puedes usar el teclado, conectar un brazo líder físico o vincular un brazo seguidor físico con la simulación.

## Ruta de aprendizaje recomendada

<div className="rebot-step-flow soarm-learning-path">

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">
    <h4><a href="#2-install-isaac-sim-61">Configura el entorno</a></h4>
    <p>Instala Isaac Sim, descarga los recursos de la escena y configura LeRobot.</p>
  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">
    <h4><a href="#5-connect-and-calibrate-the-so-arm101">Calibra los brazos</a></h4>
    <p>Comprueba los puertos serie y calibra los brazos físicos que utilices.</p>
  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">
    <h4><a href="#6-start-teleoperation-and-collect-data">Teleopera y registra</a></h4>
    <p>Elige un modo de control y registra la tarea de clasificación de viales.</p>
  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">
    <h4><a href="#7-inspect-visualize-and-replay-the-dataset">Inspecciona y reproduce</a></h4>
    <p>Comprueba ambas transmisiones de cámara frente a las acciones y luego reproduce un episodio.</p>
  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">5</span>
  <div className="rebot-step-content">
    <h4><a href="#9-train-an-act-policy">Entrena ACT</a></h4>
    <p>Verifica el flujo de entrenamiento con tus grabaciones.</p>
  </div>
</section>

</div>

## 1. Requisitos

:::warning
**Requisito de GPU.** Usa una GPU NVIDIA RTX con al menos 12 GB de VRAM, como la RTX 3080 de 12 GB o la RTX 4070 Ti SUPER de 16 GB, y un controlador reciente.

El robot, las tres vistas de cámara y la simulación física se ejecutan simultáneamente. Con 8 GB de VRAM, el renderizador predeterminado puede saturar el compositor de escritorio en cuestión de minutos. La pantalla puede congelarse y dejar de responder al ratón y al teclado, lo que requiere un reinicio forzado. Es posible que Isaac Sim siga ejecutándose y escribiendo registros. Durante el desarrollo, un portátil con 8 GB se congeló dos veces incluso con las medidas de mitigación integradas y `--single-viewport` activadas. Usa una GPU con al menos 12 GB de VRAM para un funcionamiento fiable.

Si tu GPU tiene 8 GB de VRAM, consulta la sección 10 para conocer formas de reducir la carga de renderizado. El sistema aún podría congelarse.
:::

| Elemento | Requisito |
| --- | --- |
| Sistema operativo | Ubuntu 22.04. Isaac Sim 6.1 también es compatible con Ubuntu 24.04. |
| GPU y controlador | NVIDIA RTX con al menos 12 GB de VRAM y un controlador NVIDIA reciente. |
| Software de simulación | Paquete independiente de Isaac Sim 6.1. |
| Entorno de Python | Instala [uv](https://docs.astral.sh/uv/getting-started/installation/) para crear el entorno virtual de Python 3.12. |
| Brazos físicos | Conecta un brazo líder SO-ARM101 por USB para la teleoperación física. Conecta también un brazo seguidor para el modo de seguidor físico. |

Usa la siguiente estructura de directorios.

```text
~
├── isaacsim/                 # Isaac Sim 6.1 installation directory
└── rebot_lerobot/
    └── .venv/bin/python      # LeRobot virtual environment
```

## 2. Instala Isaac Sim 6.1

<div className="rebot-step-flow">

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">
    <h4>Extrae e instala</h4>

Descarga `isaac-sim-standalone-6.1.0-linux-x86_64.zip` (unos 12,4 GB) desde la [página de descargas de NVIDIA](https://docs.isaacsim.omniverse.nvidia.com/latest/installation/download.html). Extráelo en `~/isaacsim` y ejecuta el script de posinstalación.

```bash
unzip isaac-sim-standalone-6.1.0-linux-x86_64.zip -d ~/isaacsim
cd ~/isaacsim
./post_install.sh
```

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">
    <h4>Comprueba la compatibilidad</h4>

Ejecuta el comprobador de compatibilidad para confirmar que tu sistema cumple los requisitos.

```bash
./isaac-sim.compatibility_check.sh     # Expected output: System checking result: PASSED
```

  </div>
</section>

</div>

- En el primer inicio con `./isaac-sim.sh`, la compilación de sombreadores puede tardar varios minutos.
- Si instalaste Isaac Sim en otra ubicación, establece `ISAACSIM_ROOT` en el directorio de instalación antes de iniciar la simulación. Consulta la sección 6.
- Las advertencias sobre IOMMU, DLSS-RR y el ancho del enlace PCIe en el registro de inicio no impiden ejecutar el tutorial.

## 3. Obtén el código (se requiere Git LFS)

:::warning
El robot, el soporte de la cámara, el banco de trabajo, los viales y la gradilla utilizan recursos USD almacenados en Git LFS. Instala `git-lfs` antes de clonar para que Isaac Sim pueda cargar los recursos completos.
:::

<div className="rebot-step-flow">

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">
    <h4>Clona el repositorio y descarga los recursos</h4>

```bash
sudo apt update
sudo apt install -y git-lfs

cd ~
git clone https://github.com/Seeed-Projects/rebot-arm-dli-isaacsim.git
cd rebot-arm-dli-isaacsim
git lfs install
git lfs pull
```

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">
    <h4>Verifica los archivos USD</h4>

Comprueba que los recursos se hayan descargado correctamente.

```bash
du -sh assets/
# Expected size: about 157 MB

head -c 8 assets/so101/SO-ARM101-USD-NO-CAMERA.usd
# Expected output: PXR-USDC. If you see version, run git lfs pull again.
```

  </div>
</section>

</div>

## 4. Configura el entorno de LeRobot

```bash
mkdir ~/rebot_lerobot
cd ~/rebot_lerobot
sudo apt update
sudo apt install -y ffmpeg

# Create a virtual environment with Python 3.12
uv venv --python 3.12 .venv
source .venv/bin/activate

uv pip install "lerobot[feetech]==0.4.4"
```

> El script de grabación de este proyecto de simulación utiliza la API de escritura de conjuntos de datos de LeRobot 0.4.4. Mantén esta versión en el entorno dedicado para crear conjuntos de datos y añadir episodios.

## 5. Conecta y calibra el SO-ARM101

Conecta el brazo líder físico a la alimentación y enchufa su cable de datos USB. Ejecuta `lerobot-find-port` para identificar los puertos del líder y del seguidor. Los ejemplos usan `/dev/ttyACM1` para el líder y `/dev/ttyACM0` para el seguidor. Sustitúyelos por las rutas reales de tus puertos. Guarda la calibración con los nombres `so101_leader` y `so101_follower` para que coincidan con los identificadores de dispositivo predeterminados del proyecto.

<div className="rebot-step-flow">

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

### Calibra el brazo líder

```bash
source ~/rebot_lerobot/.venv/bin/activate

lerobot-calibrate \
  --teleop.type=so101_leader \
  --teleop.port=/dev/ttyACM1 \
  --teleop.id=so101_leader
```

Cuando se te indique, mueve cada articulación al punto medio de su recorrido y pulsa Intro. Después, mueve cada articulación por todo su recorrido y pulsa Intro de nuevo para guardar. Consulta la [demostración de calibración de LeRobot SO-101](https://huggingface.co/docs/lerobot/so101#calibrate).

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

### Calibra el brazo seguidor

Calibra el seguidor antes de vincularlo con la simulación. Usa el mismo procedimiento de punto medio y recorrido completo y espera a que el comando guarde la calibración y finalice.

```bash
source ~/rebot_lerobot/.venv/bin/activate

lerobot-calibrate \
  --robot.type=so101_follower \
  --robot.port=/dev/ttyACM0 \
  --robot.id=so101_follower
```

  </div>
</section>

</div>

## 6. Inicia la teleoperación y recopila datos

Abre el directorio del proyecto. Si Isaac Sim está instalado en otra ubicación, ejecuta `export ISAACSIM_ROOT=/path/to/isaacsim` en la terminal actual.

```bash
cd ~/rebot-arm-dli-isaacsim
```

### Elige un modo de teleoperación

<Tabs>
<TabItem value="leader" label="Líder físico">

Usa el líder físico para controlar el brazo simulado. El estado `src=LEADER` indica que la simulación sigue al líder.

```bash
./run_so101.sh --leader-port /dev/ttyACM1 --no-follower
```

</TabItem>
<TabItem value="follower" label="Seguidor físico">

Para vincular el seguidor físico, coloca primero ambos brazos físicos en posiciones similares y luego ejecuta el siguiente comando. El estado `src=FOLLOWER` indica que la simulación sigue las posiciones medidas de las articulaciones del seguidor.

```bash
./run_so101.sh --leader-port /dev/ttyACM1 --follower-port /dev/ttyACM0
```

</TabItem>
<TabItem value="keyboard" label="Teclado">

Para controlar el brazo simulado sin un líder físico, inicia la simulación, haz clic en la ventana gráfica 3D y pulsa `Y` para entrar en el modo de teclado.

```bash
./run_so101.sh --no-start-bridge
```

| Tecla | Acción en modo de teclado |
| --- | --- |
| `W` / `S` / `A` / `D` | Mover el efector final hacia delante, atrás, la izquierda o la derecha |
| `↑` / `↓` | Subir o bajar el efector final |
| `Q` / `E` | Girar la muñeca |
| `Z` / `C` | Ajustar la inclinación del efector final |
| `G` | Abrir o cerrar la pinza |
| `B` | Alternar entre pasos de 5 mm y 15 mm |

</TabItem>
</Tabs>

### Registra la tarea de clasificación de viales

<div className="rebot-step-flow">

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">
    <h4>Restablecer la escena</h4>

Haz clic en la ventana de simulación y pulsa `R` para restablecer los tres viales y volver a aleatorizar la escena.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">
    <h4>Iniciar la grabación</h4>

Pulsa `S` en modo líder o `T` en modo teclado para iniciar la grabación.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">
    <h4>Ordenar los viales</h4>

Coloca los tres viales en posición vertical en la gradilla, uno a la vez. A medida que la pinza se acerca a un vial, la línea guía te ayuda a calcular la distancia de agarre. La terminal muestra `[GRASP]` y `[RELEASE]`.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">
    <h4>Guardar el episodio</h4>

Pulsa de nuevo la tecla de grabación para guardar el episodio. En modo líder, también puedes pulsar `C` para descartarlo.

  </div>
</section>

</div>

El conjunto de datos se guarda en `~/rebot-arm-dli-isaacsim/datasets/so101_vials_front_side` con el ID `local/so101_vials_front_side` y el texto de tarea `Put the three vials into the vial rack`. Cada grabación contiene datos de las articulaciones y la pinza del SO-ARM101, junto con vídeo a 30 FPS de las cámaras de muñeca y cenital.

### Vistas de las cámaras

| ![frontal](https://media.githubusercontent.com/media/Seeed-Projects/rebot-arm-dli-isaacsim/6235773b9475f56b434d30be47105e8d34f9c4ac/media/so101_camera_previews/so101_front.png) | ![lateral](https://media.githubusercontent.com/media/Seeed-Projects/rebot-arm-dli-isaacsim/6235773b9475f56b434d30be47105e8d34f9c4ac/media/so101_camera_previews/so101_side.png) | ![externa](https://media.githubusercontent.com/media/Seeed-Projects/rebot-arm-dli-isaacsim/6235773b9475f56b434d30be47105e8d34f9c4ac/media/so101_camera_previews/so101_external.png) |
| --- | --- | --- |
| Cámara de muñeca `front` (grabada) | Cámara lateral `side` (para visualización) | Cámara cenital `external` (grabada) |

## 7. Inspeccionar, visualizar y reproducir el conjunto de datos

<div className="rebot-step-flow">

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

### Comprobar la sincronización del vídeo y las acciones

```bash
source ~/rebot_lerobot/.venv/bin/activate

lerobot-dataset-viz \
  --repo-id local/so101_vials_front_side \
  --root ~/rebot-arm-dli-isaacsim/datasets/so101_vials_front_side \
  --mode local \
  --episode-index 0
```

Comprueba que ambos vídeos permanezcan sincronizados con las acciones y los estados. Busca fotogramas negros, fotogramas congelados y objetos que obstruyan la vista.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

### Reproducir acciones en Isaac Sim

En la primera terminal, inicia el receptor de simulación.

```bash
cd ~/rebot-arm-dli-isaacsim
./run_so101.sh --no-start-bridge --no-recording --no-dr
```

En una segunda terminal, reproduce el episodio 0. Añade `--loop` para reproducirlo continuamente.

```bash
source ~/rebot_lerobot/.venv/bin/activate
cd ~/rebot-arm-dli-isaacsim
PYTHONPATH=scripts python scripts/replay_episode_so101.py --episode 0
```

  </div>
</section>

</div>

## 8. Validar sin hardware

<div className="rebot-step-flow">

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">
    <h4>Comprobar el seguimiento de las articulaciones y la grabación</h4>

Los siguientes comandos utilizan un líder simulado para comprobar el seguimiento de las articulaciones. El segundo comando también comprueba ambas cámaras, la codificación H.264 y la salida del conjunto de datos de LeRobot.

```bash
cd ~/rebot-arm-dli-isaacsim
./run_so101.sh --headless --test
./run_so101.sh --headless --test --test-recording
```

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">
    <h4>Generar un conjunto de datos de prueba independiente</h4>

Para generar dos grabaciones simuladas, ejecuta el siguiente comando. El ejemplo guarda los datos de validación en un directorio distinto al de tus grabaciones habituales.

```bash
./run_so101.sh --headless --auto-record 2 \
  --dataset-root datasets/so101_vials_smoke_test \
  --repo-id local/so101_vials_smoke_test
```

  </div>
</section>

</div>

## 9. Entrenar una política ACT

Ejecuta 60 pasos de entrenamiento ACT con datos del directorio de grabación habitual para verificar el flujo de entrenamiento. El modelo entrenado y los archivos relacionados se guardan en `checkpoints/last/pretrained_model/` dentro del directorio de salida.

```bash
source ~/rebot_lerobot/.venv/bin/activate
lerobot-train \
  --policy.type=act \
  --policy.push_to_hub=false \
  --dataset.repo_id=local/so101_vials_front_side \
  --dataset.root=~/rebot-arm-dli-isaacsim/datasets/so101_vials_front_side \
  --output_dir=~/rebot_lerobot/outputs/train/act_so101 \
  --steps=60 --batch_size=4 --num_workers=2
```

## 10. Problemas conocidos

La escena SO-ARM101 utiliza trazado de rutas de forma predeterminada. Si la carga de renderizado es demasiado alta, utiliza `--single-viewport` para mostrar solo la ventana principal mientras se siguen grabando ambas cámaras. Utiliza `--realtime-renderer` para cambiar al renderizado en tiempo real. El vídeo en tiempo real puede tener más ruido.

```bash
cd ~/rebot-arm-dli-isaacsim
./run_so101.sh --no-start-bridge --no-recording --single-viewport --realtime-renderer
```

## 11. Solución de problemas

<details className="rebot-demo-details">
<summary>No se puede acceder al puerto serie</summary>

Comprueba el puerto del dispositivo y el cable de datos. Si tu cuenta no tiene permisos para el puerto serie, ejecuta `sudo usermod -aG dialout "$USER"`, cierra la sesión, vuelve a iniciarla e inténtalo de nuevo.

</details>

<details className="rebot-demo-details">
<summary>Los brazos simulado y físico tienen posturas diferentes</summary>

Verifica los puertos serie y los ID de calibración de ambos brazos. Vuelve a comprobar el punto medio de calibración y el rango de movimiento de cada articulación.

</details>

<details className="rebot-demo-details">
<summary>No se encuentra Python de Isaac Sim</summary>

Comprueba que el directorio de instalación contenga `python.sh` y establece `ISAACSIM_ROOT` en ese directorio.

</details>

<details className="rebot-demo-details">
<summary>Faltan recursos de la escena</summary>

Ejecuta `git lfs pull` desde el directorio del proyecto y comprueba los recursos como se describe en la sección 3.

</details>

<details className="rebot-demo-details">
<summary>La grabación informa de <code>[dataset-error]</code></summary>

Asegúrate de que el script de simulación utilice el entorno virtual de la sección 4 con LeRobot 0.4.4 instalado.

</details>

<details className="rebot-demo-details">
<summary>La terminal informa de <code>[watchdog] Se agotó el tiempo de espera de los datos del líder</code></summary>

Comprueba la conexión USB del líder y el proceso del puente serie. La simulación mantiene su último objetivo mientras se interrumpe la comunicación.

</details>

<details className="rebot-demo-details">
<summary>Licencia MIT del proyecto original</summary>

Licencia MIT

Derechos de autor (c) 2026 colaboradores de reBot Arm DLI Isaac Sim

Por la presente se concede permiso, sin cargo, a cualquier persona que obtenga una copia de este software y de los archivos de documentación asociados (el «Software»), para utilizar el Software sin restricciones, incluidos, entre otros, los derechos de usar, copiar, modificar, fusionar, publicar, distribuir, sublicenciar y/o vender copias del Software, y para permitir que las personas a quienes se proporcione el Software hagan lo mismo, con sujeción a las siguientes condiciones:

El aviso de derechos de autor anterior y este aviso de permiso deberán incluirse en todas las copias o partes sustanciales del Software.

EL SOFTWARE SE PROPORCIONA «TAL CUAL», SIN GARANTÍA DE NINGÚN TIPO, EXPRESA O IMPLÍCITA, INCLUIDAS, ENTRE OTRAS, LAS GARANTÍAS DE COMERCIABILIDAD, IDONEIDAD PARA UN FIN PARTICULAR Y AUSENCIA DE INFRACCIÓN. EN NINGÚN CASO LOS AUTORES O TITULARES DE LOS DERECHOS DE AUTOR SERÁN RESPONSABLES DE RECLAMACIONES, DAÑOS U OTRAS RESPONSABILIDADES, YA SEA EN UNA ACCIÓN CONTRACTUAL, EXTRACONTRACTUAL O DE OTRO TIPO, QUE SURJAN DEL SOFTWARE, DE SU USO U OTRAS OPERACIONES CON ÉL, O EN RELACIÓN CON ESTOS.

</details>

</div>
