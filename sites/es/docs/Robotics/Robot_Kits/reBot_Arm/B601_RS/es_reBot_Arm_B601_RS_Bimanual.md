---
description: Esta wiki abarca la calibración, la teleoperación, la recopilación de datos y el entrenamiento de ACT para dos brazos reBot RS / DM con LeRobot.
title: Colaboración bimanual con reBot-RS
keywords:
  - LeRobot
  - Huggingface
  - brazo robótico
  - brazo rebot
  - robótica
slug: /rebot_arm_b601_rs_bimanual
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS_Bimanual/rs_bimanual.webp
sku: 100065783, 100095532, 100063143, 100045679, 100040187
last_update:
  date: 2026-11-19
  author: zhuyuan
translation:
  skip: [[zh-CN]]
createdAt: '2026-11-19'
updatedAt: '2026-11-23'
url: https://wiki.seeedstudio.com/es/rebot_arm_b601_rs_bimanual/
---

import '/src/css/rebot-wiki-style.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Colaboración bimanual con reBot-RS

<div style={{ textAlign: 'center' }}>
    <img width={800} style={{ maxWidth: '100%', height: 'auto' }} alt="reBot-RS bimanual collaboration"
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS_Bimanual/rs_bimanual.webp" />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/catalog/product/view/id/7046" target="_blank" rel="noopener noreferrer">
    <span>Consigue uno ahora</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>


## 1. Configuración del entorno

Antes de usar dos brazos, configura el entorno siguiendo los tutoriales de introducción para un solo brazo:

- [Inicio rápido de reBot-RS](/es/rebot_b601_rs_getting_started/)
- [reBot-RS con LeRobot](/es/rebot_arm_b601_rs_lerobot/)

### 1.1 Activar el entorno existente

Después de completar correctamente todo el flujo de trabajo con un solo brazo, procede a instalar el entorno bimanual.

```bash
conda activate lerobot

cd ~
git clone https://github.com/xiehuangbao888/lerobot-robot-seeed-b601.git
cd lerobot-robot-seeed-b601
pip install -e .
```

### 1.2 Asignaciones de puertos utilizadas en esta guía

| Dispositivo | Izquierda | Derecha |
| --- | --- | --- |
| Brazo líder 102 | `/dev/ttyUSB0` | `/dev/ttyUSB1` |
| Seguidor RS | `can0` | `can1` |
| Seguidor DM, serie Damiao | `/dev/ttyACM0` | `/dev/ttyACM1` |

## 2. Calibración bimanual

Mantén los mismos valores de `robot.id` y `teleop.id` durante la calibración y las operaciones posteriores. Tanto los ejemplos de RS como los de DM usan `bi_follower`, y los dos líderes usan `bi_leader`. El `id` identifica los archivos de calibración, no el modelo del motor. Si calibraste previamente tus brazos DM con `bi_follower_dm`, sigue usando ese ID en los comandos posteriores para esos brazos.

<Tabs groupId="rebot-bimanual-motor" defaultValue="rs">
<TabItem value="rs" label="RS">

### 2.1 Calibrar dos seguidores RS

**RS**

**izquierda**

```bash
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can0 up
```

**derecha**

```bash
sudo ip link set can1 down 2>/dev/null
sudo ip link set can1 type can bitrate 1000000
sudo ip link set can1 up
```

```bash
lerobot-calibrate \
    --robot.type=bi_seeed_b601_follower \
    --robot.id=bi_follower \
    --robot.left_arm_config.motor_family=rs \
    --robot.left_arm_config.port=can0 \
    --robot.right_arm_config.motor_family=rs \
    --robot.right_arm_config.port=can1
```

</TabItem>
<TabItem value="dm" label="DM">

### 2.2 Calibrar dos seguidores DM: serie Damiao

```bash
sudo chmod 666 /dev/ttyACM*
```

```bash
lerobot-calibrate \
    --robot.type=bi_seeed_b601_follower \
    --robot.id=bi_follower \
    --robot.left_arm_config.motor_family=dm \
    --robot.left_arm_config.port=/dev/ttyACM0 \
    --robot.right_arm_config.motor_family=dm \
    --robot.right_arm_config.port=/dev/ttyACM1
```

</TabItem>
</Tabs>

### 2.3 Calibrar dos líderes

```bash
lerobot-calibrate \
    --teleop.type=bi_seeed_102_leader \
    --teleop.id=bi_leader \
    --teleop.left_arm_config.port=/dev/ttyUSB0 \
    --teleop.right_arm_config.port=/dev/ttyUSB1
```

### 2.4 Procedimiento de calibración

:::warning

1. Sigue las indicaciones para calibrar los brazos izquierdo y derecho en orden.
2. Si ya existe una calibración, pulsa Enter para reutilizarla, o escribe `c` y pulsa Enter para volver a calibrar.
3. Cuando se te indique que coloques manualmente el brazo en cero, mueve todo el brazo actual a la posición cero especificada, cierra completamente la pinza vacía y confirma.
4. La calibración del seguidor restablece las posiciones cero de todos los motores de todo el brazo seguidor, no solo de la pinza. No confirmes la puesta a cero en una posición arbitraria.

Salir de la calibración no restablece automáticamente los brazos. Los archivos de calibración se almacenan de forma predeterminada en `~/.cache/huggingface/lerobot/calibration/`, con subdirectorios para los tipos de dispositivo correspondientes y `_left` o `_right` añadidos al ID de cada lado. Vuelve a comprobar la calibración después de sustituir un brazo físico o cambiar las posiciones cero de los motores.

:::

## 3. Teleoperación bimanual

<Tabs groupId="rebot-bimanual-motor" defaultValue="rs">
<TabItem value="rs" label="RS">

### 3.1 Teleoperar dos brazos RS

```bash
lerobot-teleoperate \
    --robot.type=bi_seeed_b601_follower \
    --robot.id=bi_follower \
    --robot.left_arm_config.motor_family=rs \
    --robot.left_arm_config.port=can0 \
    --robot.right_arm_config.motor_family=rs \
    --robot.right_arm_config.port=can1 \
    --teleop.type=bi_seeed_102_leader \
    --teleop.id=bi_leader \
    --teleop.left_arm_config.port=/dev/ttyUSB0 \
    --teleop.right_arm_config.port=/dev/ttyUSB1
```

</TabItem>
<TabItem value="dm" label="DM">

### 3.2 Teleoperar dos brazos DM: serie Damiao

```bash
lerobot-teleoperate \
    --robot.type=bi_seeed_b601_follower \
    --robot.id=bi_follower \
    --robot.left_arm_config.motor_family=dm \
    --robot.left_arm_config.port=/dev/ttyACM0 \
    --robot.right_arm_config.motor_family=dm \
    --robot.right_arm_config.port=/dev/ttyACM1 \
    --teleop.type=bi_seeed_102_leader \
    --teleop.id=bi_leader \
    --teleop.left_arm_config.port=/dev/ttyUSB0 \
    --teleop.right_arm_config.port=/dev/ttyUSB1
```

</TabItem>
</Tabs>

## 4. Recopilación de datos

Comprueba que la teleoperación funciona antes de ejecutar los comandos de grabación. Los ejemplos graban dos episodios de 20 segundos para comprobar el flujo de datos. Sustituye `dataset.single_task` por la tarea que realmente demuestres.

<Tabs groupId="rebot-bimanual-motor" defaultValue="rs">
<TabItem value="rs" label="RS">

### 4.1 Dos brazos RS: grabación con tres cámaras

```bash
lerobot-record \
    --robot.type=bi_seeed_b601_follower \
    --robot.id=bi_follower \
    --robot.left_arm_config.motor_family=rs \
    --robot.left_arm_config.port=can0 \
    --robot.right_arm_config.motor_family=rs \
    --robot.right_arm_config.port=can1 \
    --robot.cameras='{
      top: {
        type: opencv,
        index_or_path: "/dev/video0",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      left_wrist: {
        type: opencv,
        index_or_path: "/dev/video2",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      right_wrist: {
        type: opencv,
        index_or_path: "/dev/video4",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      }
    }' \
    --teleop.type=bi_seeed_102_leader \
    --teleop.id=bi_leader \
    --teleop.left_arm_config.port=/dev/ttyUSB0 \
    --teleop.right_arm_config.port=/dev/ttyUSB1 \
    --dataset.repo_id=seeed_rebot/test \
    --dataset.single_task="pick the cube" \
    --dataset.fps=30 \
    --dataset.num_episodes=2 \
    --dataset.episode_time_s=20 \
    --dataset.reset_time_s=10 \
    --dataset.push_to_hub=false \
    --display_data=false
```

</TabItem>
<TabItem value="dm" label="DM">

### 4.2 Dos brazos DM: serie Damiao y grabación con tres cámaras

```bash
lerobot-record \
    --robot.type=bi_seeed_b601_follower \
    --robot.id=bi_follower \
    --robot.left_arm_config.motor_family=dm \
    --robot.left_arm_config.port=/dev/ttyACM0 \
    --robot.right_arm_config.motor_family=dm \
    --robot.right_arm_config.port=/dev/ttyACM1 \
    --robot.cameras='{
      top: {
        type: opencv,
        index_or_path: "/dev/video0",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      left_wrist: {
        type: opencv,
        index_or_path: "/dev/video2",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      right_wrist: {
        type: opencv,
        index_or_path: "/dev/video4",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      }
    }' \
    --teleop.type=bi_seeed_102_leader \
    --teleop.id=bi_leader \
    --teleop.left_arm_config.port=/dev/ttyUSB0 \
    --teleop.right_arm_config.port=/dev/ttyUSB1 \
    --dataset.repo_id=seeed_rebot/test \
    --dataset.single_task="pick the cube" \
    --dataset.fps=30 \
    --dataset.num_episodes=2 \
    --dataset.episode_time_s=20 \
    --dataset.reset_time_s=10 \
    --dataset.push_to_hub=false \
    --display_data=false
```

</TabItem>
</Tabs>

## 5. Entrenamiento y evaluación

:::note

Esta sección conserva los métodos de entrenamiento de reBot-RS con LeRobot y adapta la evaluación, la teleoperación opcional y el cliente de inferencia asíncrona a la configuración bimanual RS anterior. Usa un modelo entrenado con tu conjunto de datos bimanual y mantén los ID de calibración, los nombres de las cámaras, la resolución y la frecuencia de fotogramas coherentes con la grabación. Sustituye los nombres de los conjuntos de datos, las descripciones de las tareas y las rutas de los modelos por tus valores reales. Este entorno bimanual usa `trackio.enable`; adapta la configuración `wandb.enable` del tutorial original a la versión que tengas instalada.

:::

<Tabs>
<TabItem value="act" label="ACT">

Consulta el tutorial oficial de [ACT](https://huggingface.co/docs/lerobot/act)

**Entrenamiento**

Para entrenar una política que controle tu robot, usa el script `python -m lerobot.scripts.train`. Algunos parámetros son obligatorios. Aquí tienes un comando de ejemplo:

```bash
lerobot-train \
  --dataset.repo_id=${HF_USER}/rebot_test \
  --policy.type=act \
  --output_dir=outputs/train/act_rebot_test \
  --job_name=act_rebot_test \
  --policy.device=cuda \
  --wandb.enable=false \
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
  --wandb.enable=false \
  --policy.push_to_hub=false \
  --steps=300000
```

:::tip

Si utilizas una GPU de la serie RTX 50, debes añadir `--dataset.video_backend=pyav` para evitar las API que faltan en la versión preliminar de torchvision. El comando de entrenamiento queda así:

```bash
lerobot-train \
  --dataset.repo_id=seeed_rebot_b601_rs/test \
  --dataset.video_backend=pyav \
  --policy.type=act \
  --output_dir=outputs/train/act_rebot_test \
  --policy.device=cuda \
  --wandb.enable=false \
  --policy.push_to_hub=false \
  --steps=300000
```

:::

Explicación del comando

- **Especificación del conjunto de datos**: Indicamos el conjunto de datos mediante el parámetro `--dataset.repo_id=${HF_USER}/rebot_test`.
- **Pasos de entrenamiento**: Modificamos el número de pasos de entrenamiento mediante `--steps=300000`. El algoritmo utiliza 800000 pasos de forma predeterminada; ajústalo según la dificultad de tu tarea. Si no estás seguro, puedes establecer un valor mayor, ya que se generan puntos de control durante el entrenamiento y la evaluación puede reanudarse desde cualquiera de ellos.
- **Tipo de política**: Indicamos la política mediante `policy.type=act`. Del mismo modo, puedes cambiar entre políticas como [`act`, `diffusion`, `pi0`, `pi0fast`, `sac`, `smolvla`]. Esto cargará la configuración de `configuration_act.py`. Es importante destacar que esta política se adaptará automáticamente a los estados y las acciones de los motores de tu robot, así como al número de cámaras, ya que esta información ya está almacenada en tu conjunto de datos.
- **Selección del dispositivo**: Indicamos `policy.device=cuda` porque entrenamos en una GPU Nvidia, pero puedes usar `policy.device=mps` para entrenar en Apple Silicon.
- **Herramienta de visualización**: Indicamos `wandb.enable=true` para visualizar gráficos de entrenamiento mediante [Weights and Biases](https://docs.wandb.ai/quickstart). Esto es opcional, pero si lo utilizas, asegúrate de haber iniciado sesión ejecutando `wandb login`.

**Evaluación**

Puedes usar la función `record` de [`lerobot/record.py`](https://github.com/huggingface/lerobot/blob/main/lerobot/record.py), pero con un punto de control de la política como entrada. Por ejemplo, ejecuta este comando para grabar 10 episodios de evaluación:

```bash
lerobot-record \
  --robot.type=bi_seeed_b601_follower \
  --robot.left_arm_config.motor_family=rs \
  --robot.left_arm_config.port=can0 \
  --robot.right_arm_config.motor_family=rs \
  --robot.right_arm_config.port=can1 \
  --robot.cameras='{
      top: {
        type: opencv,
        index_or_path: "/dev/video0",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      left_wrist: {
        type: opencv,
        index_or_path: "/dev/video2",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      right_wrist: {
        type: opencv,
        index_or_path: "/dev/video4",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      }
    }' \
  --robot.id=bi_follower \
  --display_data=false \
  --dataset.repo_id=seeed/eval_test123 \
  --dataset.single_task="Put lego brick into the transparent box" \
  --policy.path=outputs/train/act_rebot_test/checkpoints/last/pretrained_model
```

1. El parámetro `--policy.path` indica la ruta al archivo de pesos resultante del entrenamiento de tu política (por ejemplo, `outputs/train/act_rebot_test/checkpoints/last/pretrained_model`). Si subes el archivo de pesos resultante del entrenamiento del modelo a Hub, también puedes usar el repositorio del modelo (por ejemplo, `${HF_USER}/act_rebot_test`).
2. El nombre del conjunto de datos `dataset.repo_id` comienza con `eval_`. Esta operación grabará por separado los vídeos y los datos durante la evaluación, que se guardarán en la carpeta cuyo nombre comienza con `eval_`, como `seeed/eval_test123`.
3. Si aparece `File exists: 'home/xxxx/.cache/huggingface/lerobot/xxxxx/seeed/eval_xxxx'` durante la fase de evaluación, elimina primero la carpeta cuyo nombre comienza con `eval_` y vuelve a ejecutar el programa.
4. Si aparece `mean is infinity. You should either initialize with stats as an argument or use a pretrained model`, ten en cuenta que las palabras clave como `top`, `left_wrist` y `right_wrist` del parámetro `--robot.cameras` deben coincidir exactamente con las utilizadas al recopilar el conjunto de datos.

</TabItem>

<TabItem value="smolvla" label="SmolVLA">

Consulta el tutorial oficial de [SmolVLA](https://huggingface.co/docs/lerobot/smolvla).

SmolVLA es un **modelo fundacional ligero para robots** proporcionado por Hugging Face. Está diseñado para que puedas tomar tu propio conjunto de datos grabado con LeRobot y **ajustarlo rápidamente** para obtener resultados en robots reales.

En pocas palabras, sus entradas y salidas son:

- Entrada: imágenes de varias cámaras + estado actual del robot (sensores, articulaciones, etc.) + una instrucción de tarea en lenguaje natural
- Salida: un bloque continuo de acciones para que el brazo robótico ejecute la tarea

```bash
pip install -e ".[smolvla]"
```

**Recopilación de conjuntos de datos (recomendado)**

SmolVLA es un «modelo fundacional». Para que funcione bien en tu mesa de trabajo, con tus cámaras, pinza y objetos, normalmente debes ajustarlo con tus propios datos.

- Comienza con unos 50 episodios (una cantidad demasiado pequeña puede dar lugar a un aprendizaje o una generalización deficientes).
- Si tu tarea tiene «variables» (por ejemplo, distintas posiciones de un cubo sobre la mesa), asegúrate de que cada variación tenga suficientes demostraciones:
  - Ejemplo: 5 posiciones × 10 episodios cada una = 50 episodios
- Experiencia: Grabar solo 25 episodios suele ser insuficiente. Tanto la calidad como la cantidad de los datos son importantes.

**Entrenamiento**

Usa `smolvla_base` (el modelo preentrenado de 450 millones de parámetros) como punto de partida y ajústalo con tu conjunto de datos. El ejemplo oficial entrena durante 20 000 pasos; en una sola A100 esto tarda unas 4 horas (solo como referencia; el tiempo real varía según el hardware).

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
  --wandb.enable=true
```

Consejos:

- Si te quedas sin memoria, reduce primero `--batch_size`. Una vez que funcione, auméntalo gradualmente.
- Para consultar los parámetros disponibles: `lerobot-train --help`

**Evaluación**

La fase de evaluación carga tu modelo ajustado, permite que el robot realice la tarea y registra el proceso de evaluación como un nuevo conjunto de datos (para revisar los vídeos y analizar los resultados).

```bash
lerobot-record \
  --robot.type=bi_seeed_b601_follower \
  --robot.left_arm_config.motor_family=rs \
  --robot.left_arm_config.port=can0 \
  --robot.right_arm_config.motor_family=rs \
  --robot.right_arm_config.port=can1 \
  --robot.id=bi_follower \
  --robot.cameras='{
      top: {
        type: opencv,
        index_or_path: "/dev/video0",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      left_wrist: {
        type: opencv,
        index_or_path: "/dev/video2",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      right_wrist: {
        type: opencv,
        index_or_path: "/dev/video4",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      }
    }' \
  --dataset.single_task="Grasp a lego block and put it in the bin." \
  --dataset.repo_id=${HF_USER}/eval_DATASET_NAME_test \
  --dataset.episode_time_s=50 \
  --dataset.num_episodes=10 \
  --policy.path=${HF_USER}/FINETUNE_MODEL_NAME
```

Cómo completar los parámetros:

- `--robot.left_arm_config.port` y `--robot.right_arm_config.port`: usa las interfaces CAN de los seguidores RS izquierdo y derecho, `can0` y `can1` en esta guía.
- `--robot.id`: El ID de tu robot (debe coincidir con el que utilizaste durante la calibración y la grabación).
- `--robot.cameras`: Cambia `index_or_path` por el de tu cámara real y asegúrate de que las claves de las cámaras (por ejemplo, `top`, `left_wrist`, `right_wrist`) coincidan exactamente con las que utilizaste al grabar el conjunto de datos.
- `--dataset.single_task`: Debe coincidir con la descripción de la tarea utilizada al grabar el conjunto de datos.
- `--dataset.repo_id`: El nombre del conjunto de datos de salida de la evaluación; si has iniciado sesión en Hugging Face, se creará o subirá en tu cuenta.
- `--policy.path`:
  - Si el modelo es local: introduce la ruta de los pesos dentro del directorio de salida del entrenamiento (por ejemplo, `outputs/train/my_smolvla/checkpoints/last/pretrained_model`)
  - Si el modelo está en Hub: introduce `${HF_USER}/FINETUNE_MODEL_NAME`

Opcional: Si quieres «teleoperar manualmente para ajustar» entre episodios de evaluación, puedes añadir la teleoperación (complétala según tu dispositivo y configuración):

```bash
--teleop.type=bi_seeed_102_leader \
--teleop.left_arm_config.port=/dev/ttyUSB0 \
--teleop.right_arm_config.port=/dev/ttyUSB1 \
--teleop.id=bi_leader
```

</TabItem>

<TabItem value="pi0" label="Pi0">

Consulta el tutorial oficial de [Pi0](https://huggingface.co/docs/lerobot/pi0).

π₀ (Pi0) es un modelo de **visión, lenguaje y acción** propuesto por Physical Intelligence para un control más «general» de robots. Puedes entenderlo así: puede ver imágenes de cámaras y comprender una instrucción en lenguaje natural, para después generar acciones que controlen el brazo robótico.

Usarlo en LeRobot es sencillo: basta con establecer el tipo de política en `--policy.type=pi0` durante el entrenamiento (no es necesario repetir los conceptos generales de entrenamiento y evaluación tratados en la sección de ACT).

```bash
pip install -e ".[pi]"
```

:::tip
Si utilizas una versión anterior de LeRobot (por ejemplo, la 0.4.0), es posible que debas instalar la dependencia `pi` desde el código fuente de GitHub (la documentación oficial corregirá esto en un parche posterior):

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
  --wandb.enable=false
```

Parámetros habituales (solo los específicos de Pi0 o los que se ajustan con más frecuencia):

- `--policy.pretrained_path=lerobot/pi0_base`: Modelo base. También se proporciona oficialmente `lerobot/pi0_libero` (versión orientada al conjunto de datos Libero); puedes probar a cambiarlo según tu tarea.
- `--policy.compile_model=true`: Activa la optimización mediante compilación; el entrenamiento puede ser más rápido (la primera compilación es más lenta).
- `--policy.gradient_checkpointing=true`: Ahorra una cantidad considerable de VRAM, por lo que resulta adecuado cuando esta es limitada.
- `--policy.dtype=bfloat16`: Precisión mixta, más favorable para la velocidad y el uso de VRAM (recomendado cuando el hardware lo admite).
- `--policy.train_expert_only=true` (truco para ahorrar VRAM): Congela la parte del modelo grande (VLM) y solo entrena el «experto en acciones» y las capas de proyección; ahorra más VRAM, pero la capacidad de entrenamiento es más limitada, por lo que resulta adecuado para empezar o realizar experimentos rápidos con pocos datos.

**Evaluación**

```bash
lerobot-record \
  --robot.type=bi_seeed_b601_follower \
  --robot.left_arm_config.motor_family=rs \
  --robot.left_arm_config.port=can0 \
  --robot.right_arm_config.motor_family=rs \
  --robot.right_arm_config.port=can1 \
  --robot.cameras='{
      top: {
        type: opencv,
        index_or_path: "/dev/video0",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      left_wrist: {
        type: opencv,
        index_or_path: "/dev/video2",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      right_wrist: {
        type: opencv,
        index_or_path: "/dev/video4",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      }
    }' \
  --robot.id=bi_follower \
  --display_data=false \
  --dataset.repo_id=${HF_USER}/eval_my_pi0_test \
  --dataset.single_task="Put lego brick into the transparent box" \
  --dataset.episode_time_s=50 \
  --dataset.num_episodes=10 \
  --policy.path=outputs/pi0_training/checkpoints/last/pretrained_model
```

</TabItem>

<TabItem value="pi05" label="Pi0.5">

Consulta el tutorial oficial de [Pi0.5](https://huggingface.co/docs/lerobot/pi05).

π₀.₅ (Pi0.5) también es un modelo de **visión-lenguaje-acción** propuesto por Physical Intelligence, que puede entenderse como una «versión mejorada» de π₀, centrada en una mayor capacidad de **generalización en entornos abiertos**: no solo funciona bien en escenarios fijos vistos durante el entrenamiento, sino que también completa tareas de forma más fiable en habitaciones nuevas, con objetos nuevos y en disposiciones nuevas.

La «generalización» que aborda puede dividirse aproximadamente en tres niveles (ejemplos para facilitar la comprensión):

- **Capa física**: Agarrar una cuchara o un plato desconocidos sabiendo cómo sujetarlos (por el mango o el borde) y operar en entornos desordenados.
- **Capa semántica**: Entender «dónde colocar las cosas / qué herramienta usar», por ejemplo, los zapatos deben ir en el zapatero y la ropa en el cesto de la ropa sucia.
- **Capa ambiental**: Adaptarse a escenarios «desordenados» más realistas, como hogares, oficinas, hospitales, etc.

Para usarlo en LeRobot, basta con establecer el tipo de política en `--policy.type=pi05`.

```bash
pip install -e ".[pi]"
```

:::tip
Si utilizas una versión anterior de LeRobot (por ejemplo, la 0.4.0), es posible que debas instalar la dependencia `pi` desde el código fuente de GitHub (la documentación oficial corregirá esto en un parche posterior):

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
  --wandb.enable=false
```

Parámetros comunes (relacionados con Pi0.5):

- `--policy.pretrained_path=lerobot/pi05_base`: Modelo base. También se proporciona oficialmente `lerobot/pi05_libero`.
- `--policy.train_expert_only=true` (truco para ahorrar VRAM): Congela la parte del modelo grande (VLM) y solo entrena el «experto en acciones» y las capas de proyección.
- `--policy.normalization_mapping=...`: Si las estadísticas de normalización de tu conjunto de datos no coinciden o faltan, puedes usar esta asignación para forzar un método de normalización.

Si tu conjunto de datos no tiene estadísticas de cuantiles (requeridas por algunas versiones o formatos), también se proporciona oficialmente un script de conversión: completa o convierte las estadísticas del conjunto de datos antes del entrenamiento (consulta la documentación oficial para obtener más detalles).

**Evaluación**

```bash
lerobot-record \
  --robot.type=bi_seeed_b601_follower \
  --robot.left_arm_config.motor_family=rs \
  --robot.left_arm_config.port=can0 \
  --robot.right_arm_config.motor_family=rs \
  --robot.right_arm_config.port=can1 \
  --robot.cameras='{
      top: {
        type: opencv,
        index_or_path: "/dev/video0",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      left_wrist: {
        type: opencv,
        index_or_path: "/dev/video2",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      right_wrist: {
        type: opencv,
        index_or_path: "/dev/video4",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      }
    }' \
  --robot.id=bi_follower \
  --display_data=false \
  --dataset.repo_id=${HF_USER}/eval_my_pi05_test \
  --dataset.single_task="Put lego brick into the transparent box" \
  --dataset.episode_time_s=50 \
  --dataset.num_episodes=10 \
  --policy.path=outputs/pi05_training/checkpoints/last/pretrained_model
```

</TabItem>

<TabItem value="groot-n15" label="GR00T N1.5">

Consulta el tutorial oficial de [GR00T N1.5](https://huggingface.co/docs/lerobot/groot).

GR00T N1.5 es un modelo fundacional abierto proporcionado por NVIDIA para el razonamiento y el aprendizaje de habilidades robóticas más generales. Es un modelo **compatible con distintas morfologías robóticas**: puede recibir entradas multimodales como **lenguaje** e **imágenes**, y ejecutar tareas de manipulación en distintos entornos.

La clave para usarlo en LeRobot es establecer el tipo de política en `--policy.type=groot`. Nota: GR00T N1.5 tiene actualmente mayores requisitos de entorno (depende de FlashAttention y requiere una GPU compatible con CUDA). Se recomienda hacer funcionar primero ACT / Pi0 antes de probar GR00T.

**Instalación (importante)**

Según la documentación oficial, GR00T N1.5 requiere **flash-attn** para funcionar y solo puede utilizarse en **dispositivos compatibles con CUDA**.

Pasos recomendados (ejecútalos en orden):

1. Configura primero el entorno base (Python, CUDA, controladores, etc.) siguiendo la guía de instalación. **No instales `lerobot` en este paso**.
2. Instala PyTorch (el intervalo de versiones debe ajustarse a los requisitos oficiales):

```bash
pip install "torch>=2.2.1,<2.8.0" "torchvision>=0.21.0,<0.23.0"
```

:::tip
Si utilizas la serie RTX 50, necesitas: Python=3.10, CUDA=12.8, Torch=2.7.1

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
Si utilizas la serie RTX 50, necesitas: flash_attn=2.8.0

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

Se proporciona oficialmente un ejemplo de entrenamiento con varias GPU (`accelerate launch --multi_gpu ...`). Si solo tienes una GPU, también puedes intentar ejecutarlo primero en modo de proceso único (consulta la documentación oficial para conocer la compatibilidad y los detalles de los parámetros).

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
  --wandb.enable=true \
  --wandb.disable_artifact=true \
  --job_name=$JOB_NAME
```

Explicación de los parámetros (los que se modifican con más frecuencia):

- `--dataset.repo_id`: Tu conjunto de datos de entrenamiento (`username/dataset_name` en Hub o el `repo_id` correspondiente en la caché local).
- `--output_dir`: Directorio de salida del entrenamiento (aquí se guardarán los pesos y puntos de control).
- `--steps`, `--batch_size`: Pasos de entrenamiento y tamaño del lote. Los modelos grandes son sensibles a la VRAM disponible; si no funciona, reduce primero `batch_size`.
- `--policy.repo_id`: Si quieres subir el modelo a Hub, introduce el nombre del repositorio de modelos que deseas crear.

**Evaluación (ejecución en el robot)**

Después del entrenamiento, puedes usar `lerobot-record` para evaluar y grabar, igual que con otras políticas. Si utilizas el reBot B601-RS bimanual, consulta el siguiente comando:

```bash
lerobot-record \
  --robot.type=bi_seeed_b601_follower \
  --robot.left_arm_config.motor_family=rs \
  --robot.left_arm_config.port=can0 \
  --robot.right_arm_config.motor_family=rs \
  --robot.right_arm_config.port=can1 \
  --robot.cameras='{
      top: {
        type: opencv,
        index_or_path: "/dev/video0",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      left_wrist: {
        type: opencv,
        index_or_path: "/dev/video2",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      right_wrist: {
        type: opencv,
        index_or_path: "/dev/video4",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      }
    }' \
  --robot.id=bi_follower \
  --display_data=true \
  --dataset.repo_id=${HF_USER}/eval_groot_rebot \
  --dataset.num_episodes=10 \
  --dataset.single_task="Grab the black cube and put it in the box" \
  --policy.path=${HF_USER}/groot-rebot \
  --dataset.episode_time_s=30 \
  --dataset.reset_time_s=10
```

Licencia: Este modelo sigue la licencia Apache 2.0 (al igual que el repositorio original de GR00T).

</TabItem>

<TabItem value="peft" label="PEFT (opcional)">

PEFT (ajuste fino eficiente en parámetros) es un conjunto de métodos y herramientas de «adaptación eficiente en parámetros» para adaptar grandes modelos preentrenados a nuevas tareas **sin actualizar todos los parámetros del modelo**. Para las políticas preentrenadas de LeRobot (por ejemplo, SmolVLA, π₀, etc.), normalmente puedes entrenar solo un pequeño número de parámetros de «adaptador» (por ejemplo, LoRA) para obtener resultados cercanos a los del ajuste fino completo, reduciendo al mismo tiempo el uso de VRAM y el coste de entrenamiento.

**Instalación**

Instala la dependencia opcional `peft` de LeRobot para usar parámetros relacionados con PEFT:

```bash
# Method 1: Source installation (in the lerobot root directory)
pip install -e ".[peft]"
```

```bash
# Method 2: pip installation
pip install "lerobot[peft]"
```

Para conocer más métodos de adaptación y explicaciones de conceptos, consulta la documentación oficial:
[🤗 Documentación de PEFT](https://huggingface.co/docs/peft/index)

**Ejemplo: ajuste fino de SmolVLA con LoRA (subtarea libero_spatial de Libero)**

El siguiente ejemplo muestra cómo realizar el ajuste fino con LoRA de `lerobot/smolvla_base` en el conjunto de datos `HuggingFaceVLA/libero`. Los nombres de los parámetros se basan en la versión actual de LeRobot; consulta también `lerobot-train --help`.

```bash
lerobot-train \
  --policy.path=lerobot/smolvla_base \
  --policy.repo_id=${HF_USER}/my_libero_smolvla_peft \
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
  --peft.r=64
```

**Parámetros clave de PEFT**

- `--peft.method_type`: Selecciona el método PEFT. LoRA (adaptador de bajo rango) es uno de los métodos más utilizados.
- `--peft.r`: Rango de LoRA. En general, un rango mayor implica una mayor capacidad expresiva, pero también más parámetros y uso de VRAM.

**Especificación de las capas en las que se inyecta LoRA (opcional)**

De forma predeterminada, PEFT suele inyectar LoRA en las capas de proyección más importantes del modelo (por ejemplo, `q_proj`, `v_proj`, etc., del mecanismo de atención), y también puede incluir capas de proyección relacionadas con el estado y las acciones. Si necesitas seleccionar otras capas, usa `--peft.target_modules` para especificarlas.

Entre los patrones habituales se incluyen:

1) Mediante una lista de sufijos de nombres de módulos (ejemplo):

```bash
--peft.target_modules="['q_proj', 'v_proj']"
```

2) Mediante una expresión regular (ejemplo; ajústala según los nombres reales de los módulos):

```bash
--peft.target_modules='(model\\.vlm_with_expert\\.lm_expert\\..*\\.(down|gate|up)_proj|.*\\.(state_proj|action_in_proj|action_out_proj|action_time_mlp_in|action_time_mlp_out))'
```

**Especificación de determinadas capas para entrenamiento completo (opcional)**

Si quieres que determinados módulos se «entrenen por completo» (en lugar de limitarte a inyectar LoRA), usa `--peft.full_training_modules` para especificarlos. Por ejemplo, para entrenar por completo solo `state_proj`:

```bash
--peft.full_training_modules="['state_proj']"
```

**Recomendaciones sobre la tasa de aprendizaje (valores orientativos)**

La tasa de aprendizaje de LoRA suele ser un orden de magnitud mayor que la del ajuste fino completo (según la experiencia habitual: unas 10 veces mayor). Por ejemplo, el ajuste fino completo suele usar `1e-4`, mientras que LoRA puede comenzar con `1e-3`; si tienes activada la reducción programada de la tasa de aprendizaje, también se suele establecer una tasa final cercana a `1e-4` como referencia.

</TabItem>

<TabItem value="multi-gpu" label="Varias GPU (opcional)">

**1. Pasos de entrenamiento**

**Primer método: entrenamiento con varias GPU mediante argumentos de línea de comandos**

Primero, instala el sistema de aceleración del entrenamiento en tu entorno lerobot:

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
  --wandb.enable=true
```

Explicación de los parámetros clave de Accelerate:

- `--multi_gpu`: Activa el entrenamiento con varias GPU
- `--num_processes=2`: Número de GPU que se utilizarán (normalmente coincide con el número de GPU)
- `--mixed_precision=fp16`: Usa precisión mixta fp16 (o bf16 si tu hardware lo admite)

Ten en cuenta que **bf16 requiere compatibilidad del hardware** y no está disponible en todas las GPU.

| Tipo de precisión | Compatibilidad del hardware |
| -- | -- |
| fp16 | Compatible con casi todas las GPU de NVIDIA |
| bf16 | Solo compatible con GPU más recientes (arquitectura Ampere y posteriores) |

Si tu GPU no admite bf16, elige fp16 en la configuración de Accelerate o especifica fp16 explícitamente en la línea de comandos.

**Segundo método: uso de un archivo de configuración de Accelerate (opcional)**

Si entrenas con varias GPU con frecuencia, puedes guardar la configuración de entrenamiento anterior para evitar introducir repetidamente los argumentos en la línea de comandos.

> **Consejo**: Si no entiendes esta sección o simplemente quieres empezar rápidamente,
> **puedes omitirla y usar el primer método (argumentos de línea de comandos).**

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

- Entorno de cómputo: esta máquina
- Número de máquinas: 1
- Número de procesos: número de GPU que se utilizarán (normalmente coincide con el número de GPU)
- Identificadores de GPU que se utilizarán: pulsa Intro directamente (significa usar todas las GPU)
- Precisión mixta:
  - Es preferible fp16
  - Si confirmas que la GPU admite bf16, también puedes elegir bf16

Después de la configuración, puedes entrenar con:

```bash
accelerate launch $(which lerobot-train) \
  --dataset.repo_id=${HF_USER}/my_dataset \
  --policy.type=act \
  --policy.repo_id=${HF_USER}/my_trained_policy \
  --output_dir=outputs/train/act_multi_gpu \
  --job_name=act_multi_gpu \
  --wandb.enable=true
```

**Impacto del entrenamiento con varias GPU en los parámetros de entrenamiento y estrategias de ajuste**

LeRobot no ajusta automáticamente la tasa de aprendizaje ni los pasos de entrenamiento en función del número de GPU, para evitar cambiar el comportamiento del entrenamiento sin que el usuario lo sepa. Esto difiere de otros marcos de entrenamiento distribuido de uso habitual.

Si quieres **ajustar los hiperparámetros para el entrenamiento con varias GPU**, debes hacerlo manualmente siguiendo estos pasos.

**Impacto en los pasos y estrategia de ajuste**

Dado que el uso de varias GPU aumenta el tamaño efectivo del lote (tamaño del lote × número de GPU):

(Para entenderlo de forma intuitiva: si entrenar es como caminar, una GPU da un paso de un metro y dos GPU dan un paso de dos metros. Para recorrer la misma distancia (el total de datos aprendidos por el modelo), el entrenamiento con dos GPU debería reducir los pasos a la mitad. Del mismo modo, con n GPU se necesitan 1/n de los pasos).

Por lo tanto, al entrenar con varias GPU, debes reducir adecuadamente el número de pasos de entrenamiento.

Entrenamiento con una sola GPU:

- tamaño del lote = 8
- pasos = 100000

Entrenamiento con dos GPU (el tamaño efectivo del lote pasa a ser 16):

- tamaño del lote, si sigue establecido en 8
- los pasos pueden reducirse a 50000

```bash
accelerate launch --num_processes=2 $(which lerobot-train) \
  --batch_size=8 \
  --steps=50000 \
  --dataset.repo_id=lerobot/pusht \
  --policy=act
```

**Impacto en la tasa de aprendizaje y estrategia de ajuste**

Al usar varias GPU, cada actualización de paso utiliza más muestras.

Si quieres mantener una «velocidad de aprendizaje» del modelo similar a la de una sola GPU,
normalmente debes aumentar la tasa de aprendizaje en proporción al número de GPU.

- Nueva tasa de aprendizaje = tasa de aprendizaje con una GPU × número de GPU

Por ejemplo:

Si la tasa de aprendizaje con una GPU (tasa de aprendizaje del optimizador) es 1e-4,
al usar 2 GPU, puedes cambiarla a 2e-4:

```bash
accelerate launch --num_processes=2 $(which lerobot-train) \
  --optimizer.lr=2e-4 \
  --dataset.repo_id=lerobot/pusht \
  --policy=act
```

Nota:

Estas no son reglas obligatorias, sino buenas prácticas habituales.

Si no sabes cómo realizar el ajuste, también puedes:

- Mantener la tasa de aprendizaje sin cambios
- Mantener los pasos de entrenamiento sin cambios

Siempre que el proceso de entrenamiento sea estable, los resultados seguirán siendo utilizables.

Para obtener información sobre configuraciones más avanzadas y resolución de problemas, consulta la documentación de [Accelerate](https://huggingface.co/docs/accelerate/index). Si quieres saber más sobre el entrenamiento con un gran número de GPU, consulta esta excelente guía: [Ultrascale Playbook](https://github.com/huggingface/ultrascale-playbook).
</TabItem>

<TabItem value="async-inference" label="Inferencia asíncrona (opcional)">

Sin inferencia asíncrona, el flujo de control de LeRobot puede entenderse como una inferencia secuencial o síncrona convencional: la política predice un bloque de acciones, lo ejecuta y luego espera la siguiente predicción. En modelos más grandes, esto puede causar pausas perceptibles mientras el robot espera nuevos bloques de acciones. El objetivo de la inferencia asíncrona es permitir que el robot ejecute el bloque de acciones actual mientras calcula previamente el siguiente, lo que reduce el tiempo de inactividad y mejora la capacidad de respuesta. La inferencia asíncrona se aplica a las políticas compatibles con LeRobot que generan bloques de acciones, como ACT, OpenVLA, Pi0 y SmolVLA. Dado que la inferencia y el control real están desacoplados, la inferencia asíncrona también permite usar máquinas más potentes de forma remota para realizar la inferencia del robot.

Puedes obtener más información sobre la inferencia asíncrona en esta [entrada del blog](https://huggingface.co/blog/async-robot-inference) de Hugging Face.

Presentemos algunos conceptos básicos:

- **Cliente**: Se conecta al brazo robótico y a las cámaras, recopila observaciones (imágenes, postura del robot, etc.) y las envía al servidor; también recibe bloques de acciones del servidor y los ejecuta en orden.
- **Servidor**: El dispositivo que proporciona capacidad de cómputo. Recibe datos de las cámaras y del robot, infiere (calcula) bloques de acciones y los devuelve al cliente. Puede ser el mismo dispositivo conectado al robot y a las cámaras, otro ordenador de la misma red local o un servidor en la nube.
- **Bloque de acciones**: Una serie de comandos de acción del brazo robótico, generados por la política mediante inferencia en el servidor.
- **Inferencia síncrona**: Se predice un bloque y se ejecuta; el robot tendrá intervalos de inactividad mientras espera que se infiera el siguiente bloque. Cuando el modelo es más grande y la capacidad de cómputo es insuficiente, la pausa de inferencia es considerable: el brazo se mueve, se detiene durante la inferencia y vuelve a moverse.
- **Inferencia asíncrona**: A diferencia de la inferencia síncrona, mientras el robot ejecuta el bloque actual, el servidor ya está calculando el siguiente; las partes superpuestas se combinan para lograr un control con mayor capacidad de respuesta.

**Tres escenarios de despliegue de inferencia asíncrona**

**1. Despliegue en una sola máquina**

El robot, las cámaras, el cliente y el servidor están en el mismo dispositivo.
Este es el caso más sencillo: el servidor escucha en 127.0.0.1 y el cliente también se conecta a 127.0.0.1:puerto. Los ejemplos de comandos de la documentación oficial siguen este escenario.

**2. Despliegue en LAN**

El robot y las cámaras se conectan a un dispositivo ligero, y el servidor de políticas se ejecuta en otro dispositivo de alta capacidad de cómputo en la misma LAN.
En este caso, el servidor debe escuchar en una dirección accesible para otras máquinas, y el cliente debe conectarse a la IP LAN del servidor, no a 127.0.0.1.

**3. Despliegue entre redes / en la nube**

El servidor de políticas se ejecuta en un host en la nube accesible públicamente, y el cliente se conecta a través de una red pública.
Este enfoque permite aprovechar GPU más potentes en hosts en la nube. Con buenas condiciones de red, el tiempo de ida y vuelta (latencia de red) puede ser relativamente pequeño en comparación con el tiempo de inferencia, pero esto depende de tu entorno de red real.

> Nota de seguridad: El flujo de inferencia asíncrona de LeRobot presenta riesgos de gRPC sin autenticación y deserialización de pickle. Si el servidor aloja información o servicios importantes, no se recomienda exponer el servicio directamente a Internet al desplegarlo en una red pública. Una opción más segura es usar una VPN, un túnel SSH o, como mínimo, restringir las IP de origen de los grupos de seguridad a la IP pública de tu cliente.

**Inicio del despliegue de inferencia asíncrona**

**Paso 1: Configuración del entorno**

Primero, instala las dependencias adicionales necesarias para la inferencia asíncrona mediante pip. Tanto el cliente como el servidor necesitan tener lerobot instalado con la dependencia adicional:

```bash
pip install -e ".[async]"
```

**Paso 2: Configuración y comprobación de la red**

**1. Problemas de proxy**

Si tu terminal tiene configuradas variables de entorno de proxy y se producen problemas de conexión, puedes desactivarlas temporalmente:

```bash
unset http_proxy https_proxy ftp_proxy all_proxy HTTP_PROXY HTTPS_PROXY FTP_PROXY ALL_PROXY
```

Nota: El comando anterior solo afecta a la sesión actual de la terminal. Si abres una nueva ventana de terminal, tendrás que ejecutarlo de nuevo.

**2. Permitir puertos en el cortafuegos / los grupos de seguridad**

- Despliegue en una sola máquina: Normalmente se puede omitir.
- Despliegue en LAN: Debes permitir el puerto de escucha en el servidor.
  Ejemplo para permitir un puerto de escucha en la LAN (ejecutar en el servidor):

```bash
sudo ufw allow 8080/tcp
```

- Despliegue en la nube: Debes permitir el puerto en el grupo de seguridad del servidor en la nube y, preferiblemente, restringir las IP de origen.

Si se ejecuta en un servidor en la nube:
Permite el puerto 8080 en el grupo de seguridad de la página de administración del servidor, o utiliza otro puerto que ya esté permitido. Los métodos varían según el proveedor de la nube.

**3. Confirmar la dirección IP**

En un despliegue en una sola máquina se puede omitir este paso (la IP siempre es 127.0.0.1).

**4. Prueba de conexión**

- Despliegue en una sola máquina: Omite este paso.
- Despliegue en LAN / en la nube: Se recomienda comprobar si el cliente puede acceder al puerto del servidor:

```bash
nc -vz <LAN_IP_address> 8080
```

```bash
nc -vz <server_public_IP> 8080
```

**Paso 3: Iniciar el servicio**

**Escenario A: Despliegue en una sola máquina**

Inicia el servicio local en una terminal:

```bash
python -m lerobot.async_inference.policy_server \
  --model_path=outputs/train/act_rebot_test/checkpoints/last/pretrained_model \
  --server_address=127.0.0.1:8080
```

Una vez que se haya iniciado correctamente, debes mantener esta terminal abierta y abrir una nueva para ejecutar otros comandos.

**Escenario B: Despliegue en LAN**

Ejecuta en el servidor:

```bash
python -m lerobot.async_inference.policy_server \
  --model_path=outputs/train/act_rebot_test/checkpoints/last/pretrained_model \
  --server_address=0.0.0.0:8080
```

Cuando el cliente se conecte, `--server_address` debe usar la dirección IP LAN del servidor: `<LAN_IP_address>:8080`.

**Escenario C: Despliegue en un servidor en la nube**

Ejecuta en el servidor:

```bash
python -m lerobot.async_inference.policy_server \
  --model_path=outputs/train/act_rebot_test/checkpoints/last/pretrained_model \
  --server_address=0.0.0.0:8080
```

Cuando el cliente se conecte, `--server_address` debe usar la dirección IP pública del servidor: `<server_public_IP>:8080`.

**Paso 4: Elegir los parámetros de inferencia**

Ejecuta en el cliente:

```bash
python -m lerobot.async_inference.robot_client \
  --robot.type=bi_seeed_b601_follower \
  --robot.left_arm_config.motor_family=rs \
  --robot.left_arm_config.port=can0 \
  --robot.right_arm_config.motor_family=rs \
  --robot.right_arm_config.port=can1 \
  --robot.cameras='{
      top: {
        type: opencv,
        index_or_path: "/dev/video0",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      left_wrist: {
        type: opencv,
        index_or_path: "/dev/video2",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      },
      right_wrist: {
        type: opencv,
        index_or_path: "/dev/video4",
        width: 640,
        height: 480,
        fps: 30,
        fourcc: "MJPG"
      }
    }' \
  --robot.id=bi_follower \
  --server_address=127.0.0.1:8080 \
  --actions_per_chunk=50 \
  --chunk_size_threshold=0.5 \
  --fixed_update_fps=30 \
  --visualize_action_queue=false
```

Explicación de los parámetros principales:

- `--server_address`: Dirección del servidor. Usa `127.0.0.1:port` para una sola máquina y la IP del servidor para LAN o la nube.
- `--actions_per_chunk`: Tamaño de cada bloque de acciones (número de acciones). Los valores mayores implican una menor frecuencia de inferencia, pero resultados más estables por inferencia; los valores menores implican un movimiento más fluido, pero una mayor carga de inferencia en el servidor.
- `--chunk_size_threshold`: Umbral de combinación entre los bloques de acciones antiguo y nuevo. Cuando el bloque antiguo se ha ejecutado hasta esta proporción, comienza la combinación con el nuevo bloque.
- `--fixed_update_fps`: Frecuencia de envío de comandos de control, que determina la fluidez del movimiento del brazo robótico.
- `--visualize_action_queue`: Indica si se visualiza el tamaño de la cola de acciones durante la ejecución. Al activarlo, puedes ver de forma más intuitiva si la cola se vacía con frecuencia, lo que te ayuda a ajustar actions_per_chunk y chunk_size_threshold.

**Paso 5: Ajustar los parámetros según el comportamiento del robot**

En la inferencia asíncrona hay dos parámetros adicionales que no están presentes en la inferencia síncrona y que deben ajustarse:

- `--actions_per_chunk`: Tamaño de cada bloque de acciones. Si el movimiento del robot es entrecortado o brusco, aumenta este valor; si la respuesta del robot presenta un retraso notable, disminúyelo.
- `--chunk_size_threshold`: Umbral de combinación entre los bloques de acciones antiguo y nuevo. Normalmente se empieza probando con `0.5`.

La inferencia asíncrona requiere un equilibrio: la velocidad de generación de bloques de acciones del servidor debe ser mayor o igual que la velocidad de consumo del cliente. De lo contrario, la cola de acciones se vaciará y el robot comenzará a moverse a tirones (esto se puede observar cuando la curva de visualización de la cola llega al mínimo).

</TabItem>
</Tabs>
