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
  skip: [zh-CN]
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

Antes de utilizar dos brazos, configura el entorno siguiendo los tutoriales de introducción para un solo brazo:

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

| Dispositivo | Izquierdo | Derecho |
| --- | --- | --- |
| Brazo líder 102 | `/dev/ttyUSB0` | `/dev/ttyUSB1` |
| Seguidor RS | `can0` | `can1` |
| Seguidor DM, conexión serie Damiao | `/dev/ttyACM0` | `/dev/ttyACM1` |

## 2. Calibración bimanual

Mantén los mismos valores de `robot.id` y `teleop.id` durante la calibración y las operaciones posteriores. Tanto los ejemplos de RS como los de DM utilizan `bi_follower`, y los dos líderes utilizan `bi_leader`. El `id` identifica los archivos de calibración, no el modelo del motor. Si calibraste previamente tus brazos DM con `bi_follower_dm`, sigue utilizando ese ID en los comandos posteriores para esos brazos.

<Tabs groupId="rebot-bimanual-motor" defaultValue="rs">
<TabItem value="rs" label="RS">

### 2.1 Calibrar dos seguidores RS

**RS**

**izquierdo**

```bash
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can0 up
```

**derecho**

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

### 2.2 Calibrar dos seguidores DM: conexión serie Damiao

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
3. Cuando se te indique que coloques manualmente el brazo en cero, mueve todo el brazo que estés calibrando a la posición cero especificada, cierra completamente la pinza vacía y confirma.
4. La calibración del seguidor restablece las posiciones cero de todos los motores de todo el brazo seguidor, no solo de la pinza. No confirmes el ajuste a cero en una posición arbitraria.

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

### 3.2 Teleoperar dos brazos DM: conexión serie Damiao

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

### 4.2 Dos brazos DM: conexión serie Damiao y grabación con tres cámaras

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

Esta sección conserva los métodos de entrenamiento de reBot-RS con LeRobot y adapta la evaluación, la teleoperación opcional y el cliente de inferencia remota a la configuración bimanual RS anterior, actualizada para la CLI de LeRobot v0.7.0 (`--trackio.enable`, `lerobot-rollout` y `lerobot[remote]`). Utiliza un modelo entrenado con tu conjunto de datos bimanual y mantén los ID de calibración, los nombres de las cámaras, la resolución y la frecuencia de fotogramas coherentes con la grabación. Sustituye los nombres de los conjuntos de datos, las descripciones de las tareas y las rutas de los modelos por tus valores reales.

:::

<Tabs>
<TabItem value="act" label="ACT">

Consulta el tutorial oficial de [ACT](https://huggingface.co/docs/lerobot/act)

**Entrenamiento**

Para entrenar una política que controle tu robot, utiliza el comando `lerobot-train`. Algunos parámetros son obligatorios. Aquí tienes un ejemplo de comando:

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

Si utilizas una GPU de la serie RTX 50, debes añadir `--dataset.video_backend=pyav` para evitar las API que faltan en la versión preliminar de torchvision. El comando de entrenamiento queda así:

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
- **Pasos de entrenamiento**: Modificamos el número de pasos de entrenamiento con `--steps=300000`. El algoritmo utiliza 800000 pasos por defecto; ajústalo según la dificultad de tu tarea. Si no estás seguro, puedes establecer un valor mayor, ya que se generan puntos de control durante el entrenamiento y la evaluación puede reanudarse desde cualquiera de ellos.
- **Tipo de política**: Especificamos la política con `--policy.type=act`. Del mismo modo, puedes cambiar entre políticas como [`act`, `diffusion`, `pi0`, `pi0fast`, `sac`, `smolvla`]. Esto cargará la configuración de `configuration_act.py`. Es importante destacar que esta política se adaptará automáticamente a los estados y las acciones de los motores de tu robot, así como al número de cámaras, ya que esta información ya está almacenada en tu conjunto de datos.
- **Selección del dispositivo**: Especificamos `--policy.device=cuda` porque entrenamos en una GPU Nvidia, pero puedes usar `--policy.device=mps` para entrenar en Apple Silicon.
- **Herramienta de visualización**: LeRobot v0.7.0 sustituye Weights & Biases por **Trackio** (se han eliminado las opciones `--wandb.*`). Activa el registro con `--trackio.enable=true` (consúltalo localmente mediante `trackio show --project lerobot`) y, opcionalmente, añade `--trackio.space_id=${HF_USER}/my_trackio_space` para sincronizar las ejecuciones con un Space de Hugging Face.

**Evaluación**

En LeRobot v0.7.0, el despliegue y la evaluación de políticas se unifican bajo el comando `lerobot-rollout`. Por ejemplo, ejecuta el siguiente comando para cargar el punto de control bimanual entrenado y realizar una evaluación autónoma en el robot real:

```bash
lerobot-rollout \
  --strategy.type=base \
  --policy.path=outputs/train/act_rebot_test/checkpoints/last/pretrained_model \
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
  --task="Put lego brick into the transparent box" \
  --display_data=false \
  --duration=60
```

1. El parámetro `--policy.path` indica la ruta al archivo de pesos resultante del entrenamiento de tu política (por ejemplo, `outputs/train/act_rebot_test/checkpoints/last/pretrained_model`). Si subes los pesos del modelo al Hub, también puedes usar el repositorio del modelo (por ejemplo, `${HF_USER}/act_rebot_test`).
2. `--strategy.type=base` ejecuta la inferencia autónoma de la política sin registrar datos. Si quieres registrar vídeos y trayectorias de evaluación como un conjunto de datos, usa `--strategy.type=sentry` y añade `--dataset.repo_id=seeed/eval_test123` y `--dataset.single_task="..."`.
3. Si aparece `File exists: 'home/xxxx/.cache/huggingface/lerobot/xxxxx/seeed/eval_xxxx'` al registrar conjuntos de datos de evaluación, elimina primero la carpeta `eval_` correspondiente y vuelve a ejecutar el comando.
4. Si aparece `mean is infinity. You should either initialize with stats as an argument or use a pretrained model`, ten en cuenta que las claves de cámara como `top`, `left_wrist` y `right_wrist` en `--robot.cameras` deben coincidir exactamente con las utilizadas al recopilar el conjunto de datos.

</TabItem>

<TabItem value="smolvla" label="SmolVLA">

Consulta el tutorial oficial [SmolVLA](https://huggingface.co/docs/lerobot/smolvla).

SmolVLA es un **modelo fundacional ligero para robots** proporcionado por Hugging Face. Está diseñado para que puedas tomar tu propio conjunto de datos registrado con LeRobot y **ajustarlo rápidamente** para obtener resultados en robots reales.

En pocas palabras, sus entradas y salidas son:

- Entrada: imágenes de varias cámaras + estado actual del robot (sensores, articulaciones, etc.) + una instrucción de tarea en lenguaje natural
- Salida: un bloque continuo de acciones para que el brazo robótico ejecute la tarea

```bash
pip install -e ".[smolvla]"
```

**Recopilación de conjuntos de datos (recomendado)**

SmolVLA es un «modelo fundacional». Para que funcione bien en tu mesa de trabajo, con tus cámaras, pinza y objetos, normalmente necesitas ajustarlo con tus propios datos.

- Empieza con unos 50 episodios (una cantidad demasiado pequeña puede perjudicar el aprendizaje y la generalización).
- Si tu tarea tiene «variables» (por ejemplo, distintas posiciones de un cubo sobre la mesa), asegúrate de que cada variación tenga suficientes demostraciones:
  - Ejemplo: 5 posiciones × 10 episodios cada una = 50 episodios
- Experiencia: Registrar solo 25 episodios suele ser insuficiente. Tanto la calidad como la cantidad de los datos son importantes.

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
  --trackio.enable=true
```

Consejos:

- Si te quedas sin memoria, reduce primero `--batch_size`. Una vez que funcione, auméntalo gradualmente.
- Para consultar los parámetros disponibles: `lerobot-train --help`

**Evaluación**

La fase de evaluación utiliza `lerobot-rollout` para cargar tu modelo ajustado y ejecutar la tarea en el robot bimanual. Para registrar episodios de evaluación, cambia `--strategy.type=base` por `--strategy.type=sentry` y especifica `--dataset.repo_id`.

```bash
lerobot-rollout \
  --strategy.type=base \
  --policy.path=${HF_USER}/FINETUNE_MODEL_NAME \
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
  --task="Grasp a lego block and put it in the bin." \
  --display_data=false \
  --duration=60
```

Cómo completar los parámetros:

- `--robot.left_arm_config.port` y `--robot.right_arm_config.port`: usa las interfaces CAN de los seguidores RS izquierdo y derecho, `can0` y `can1` en esta guía.
- `--robot.id`: El ID de tu robot (debe coincidir con el que usaste durante la calibración y el registro).
- `--robot.cameras`: Cambia `index_or_path` por el de tu cámara real y asegúrate de que las claves de cámara (por ejemplo, `top`, `left_wrist`, `right_wrist`) coincidan exactamente con las que usaste al registrar el conjunto de datos.
- `--task`: Debe coincidir con la descripción de la tarea utilizada al registrar el conjunto de datos; también puedes añadir `--interactive=true` para dirigir las subtareas de forma interactiva desde la CLI.
- `--policy.path`:
  - Si el modelo es local: introduce la ruta de los pesos dentro del directorio de salida del entrenamiento (por ejemplo, `outputs/train/my_smolvla/checkpoints/last/pretrained_model`)
  - Si el modelo está en el Hub: introduce `${HF_USER}/FINETUNE_MODEL_NAME`

Opcional: Si quieres intervenir mediante teleoperación humana durante la evaluación (modo DAgger), establece `--strategy.type=dagger` y añade los parámetros de teleoperación (configurados para tu dispositivo):

```bash
--strategy.type=dagger \
--teleop.type=bi_seeed_102_leader \
--teleop.left_arm_config.port=/dev/ttyUSB0 \
--teleop.right_arm_config.port=/dev/ttyUSB1 \
--teleop.id=bi_leader
```

</TabItem>

<TabItem value="pi0" label="Pi0">

Consulta el tutorial oficial [Pi0](https://huggingface.co/docs/lerobot/pi0).

π₀ (Pi0) es un modelo de **visión, lenguaje y acción** propuesto por Physical Intelligence para un control más «general» de robots. Puedes entenderlo así: puede ver imágenes de cámaras y comprender una instrucción en lenguaje natural, para después generar acciones que controlen el brazo robótico.

Usarlo en LeRobot es sencillo: basta con establecer el tipo de política en `--policy.type=pi0` durante el entrenamiento (no es necesario repetir los conceptos generales de entrenamiento y evaluación tratados en la sección ACT).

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

Parámetros comunes (solo los específicos de Pi0 o los que se ajustan con más frecuencia):

- `--policy.pretrained_path=lerobot/pi0_base`: Modelo base. También se proporciona oficialmente `lerobot/pi0_libero` (versión orientada al conjunto de datos Libero); puedes probar a cambiarlo según tu tarea.
- `--policy.compile_model=true`: Activa la optimización mediante compilación; el entrenamiento puede ser más rápido (la primera compilación es más lenta).
- `--policy.gradient_checkpointing=true`: Ahorra una cantidad considerable de VRAM, adecuado cuando hay poca VRAM disponible.
- `--policy.dtype=bfloat16`: Precisión mixta, más favorable para la velocidad y el uso de VRAM (recomendado cuando el hardware lo admite).
- `--policy.train_expert_only=true` (truco para ahorrar VRAM): Congela la parte del modelo grande (VLM) y solo entrena el «experto en acciones» y las capas de proyección; ahorra más VRAM, pero la capacidad de entrenamiento es más limitada. Es adecuado para empezar o realizar experimentos rápidos con pocos datos.

**Evaluación**

```bash
lerobot-rollout \
  --strategy.type=base \
  --policy.path=outputs/pi0_training/checkpoints/last/pretrained_model \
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
  --task="Put lego brick into the transparent box" \
  --display_data=false \
  --duration=60
```

</TabItem>

<TabItem value="pi05" label="Pi0.5">

Consulta el tutorial oficial de [Pi0.5](https://huggingface.co/docs/lerobot/pi05).

π₀.₅ (Pi0.5) también es un modelo de **visión-lenguaje-acción** propuesto por Physical Intelligence, que puede entenderse como una «versión mejorada» de π₀, centrada en una mayor capacidad de **generalización en entornos abiertos**: no solo funciona bien en escenarios fijos vistos durante el entrenamiento, sino que también completa tareas de forma más fiable en habitaciones nuevas, con objetos nuevos y en disposiciones nuevas.

La «generalización» que aborda puede dividirse aproximadamente en tres niveles (ejemplos para facilitar la comprensión):

- **Nivel físico**: Agarrar una cuchara o un plato desconocidos sabiendo cómo sujetarlos (por el mango o el borde) y operar en entornos desordenados.
- **Nivel semántico**: Entender «dónde colocar las cosas / qué herramienta usar»; por ejemplo, los zapatos deben ir en el zapatero y la ropa en el cesto de la ropa sucia.
- **Nivel ambiental**: Adaptarse a escenarios «desordenados» más realistas, como hogares, oficinas, hospitales, etc.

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
  --trackio.enable=false
```

Parámetros habituales (relacionados con Pi0.5):

- `--policy.pretrained_path=lerobot/pi05_base`: Modelo base. También se proporciona oficialmente `lerobot/pi05_libero`.
- `--policy.train_expert_only=true` (truco para ahorrar VRAM): Congela la parte del modelo grande (VLM) y solo entrena el «experto en acciones» y las capas de proyección.
- `--policy.normalization_mapping=...`: Si las estadísticas de normalización de tu conjunto de datos no coinciden o faltan, puedes usar esta asignación para imponer un método de normalización.

Si tu conjunto de datos no tiene estadísticas de cuantiles (necesarias en algunas versiones o formatos), también se proporciona oficialmente un script de conversión: completa o convierte las estadísticas del conjunto de datos antes del entrenamiento (consulta la documentación oficial para obtener más detalles).

**Evaluación**

```bash
lerobot-rollout \
  --strategy.type=base \
  --policy.path=outputs/pi05_training/checkpoints/last/pretrained_model \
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
  --task="Put lego brick into the transparent box" \
  --display_data=false \
  --duration=60
```

</TabItem>

<TabItem value="groot-n15" label="GR00T N1.5">

Consulta el tutorial oficial de [GR00T N1.5](https://huggingface.co/docs/lerobot/groot).

GR00T N1.5 es un modelo fundacional abierto proporcionado por NVIDIA para el razonamiento y el aprendizaje de habilidades robóticas más generales. Es un modelo **compatible con distintas configuraciones físicas**: puede recibir entradas multimodales como **lenguaje** e **imágenes**, y ejecutar tareas de manipulación en distintos entornos.

La clave para usarlo en LeRobot es establecer el tipo de política en `--policy.type=groot`. Nota: GR00T N1.5 tiene actualmente requisitos de entorno más exigentes (depende de FlashAttention y requiere una GPU CUDA). Se recomienda hacer funcionar primero ACT / Pi0 antes de probar GR00T.

**Instalación (importante)**

Según la documentación oficial, GR00T N1.5 requiere **flash-attn** para funcionar y solo puede utilizarse en **dispositivos compatibles con CUDA**.

Pasos recomendados (ejecútalos en orden):

1. Configura primero el entorno base (Python, CUDA, controladores, etc.) siguiendo la guía de instalación. **No instales `lerobot` en este paso**.
2. Instala PyTorch (el intervalo de versiones debe cumplir los requisitos oficiales):

```bash
pip install "torch>=2.2.1,<2.8.0" "torchvision>=0.21.0,<0.23.0"
```

:::tip
Si utilizas la Serie RTX 50, necesitas: Python=3.10, CUDA=12.8, Torch=2.7.1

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
Si utilizas la Serie RTX 50, necesitas: flash_attn=2.8.0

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

Se proporciona oficialmente un ejemplo de entrenamiento con varias GPU (`accelerate launch --multi_gpu ...`). Si solo tienes una GPU, también puedes probar primero a ejecutarlo en modo de proceso único (consulta la documentación oficial para conocer la compatibilidad y los detalles de los parámetros).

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

- `--dataset.repo_id`: Tu conjunto de datos de entrenamiento (`username/dataset_name` en Hub o el `repo_id` correspondiente de la caché local).
- `--output_dir`: Directorio de salida del entrenamiento (aquí se guardarán los pesos y los puntos de control).
- `--steps`, `--batch_size`: Pasos de entrenamiento y tamaño del lote. Los modelos grandes son sensibles a la VRAM disponible; si no se ejecuta, reduce primero `batch_size`.
- `--policy.repo_id`: Si quieres subir el modelo a Hub, introduce el nombre del repositorio de modelos que deseas crear.

**Evaluación (ejecución en el robot)**

Después del entrenamiento, puedes usar `lerobot-rollout` para evaluar el modelo en el robot, igual que con otras políticas. Si utilizas el reBot B601-RS bimanual, consulta el siguiente comando:

```bash
lerobot-rollout \
  --strategy.type=base \
  --policy.path=${HF_USER}/groot-rebot \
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
  --task="Grab the black cube and put it in the box" \
  --display_data=true \
  --duration=60
```

Licencia: Este modelo sigue la licencia Apache 2.0 (al igual que el repositorio original de GR00T).

</TabItem>

<TabItem value="peft" label="PEFT (opcional)">

PEFT (ajuste fino eficiente en parámetros) es un conjunto de métodos y herramientas de «adaptación eficiente en parámetros» para adaptar grandes modelos preentrenados a nuevas tareas **sin actualizar todos los parámetros del modelo**. Para las políticas preentrenadas de LeRobot (por ejemplo, SmolVLA, π₀, etc.), normalmente se puede entrenar solo un pequeño número de parámetros de «adaptador» (por ejemplo, LoRA) para obtener resultados cercanos a los del ajuste fino completo, reduciendo al mismo tiempo el uso de VRAM y el coste de entrenamiento.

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

De forma predeterminada, PEFT suele inyectar LoRA en las capas de proyección más importantes del modelo (por ejemplo, `q_proj`, `v_proj`, etc., del mecanismo de atención), y también puede abarcar capas de proyección relacionadas con el estado o las acciones. Si necesitas seleccionar otras capas, usa `--peft.target_modules` para especificar las capas de destino.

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

Si quieres que determinados módulos se «entrenen por completo» (en lugar de limitarte a inyectar LoRA), usa `--peft.full_training_modules` para especificarlos. Por ejemplo, para entrenar por completo solo `state_proj`:

```bash
--peft.full_training_modules="['state_proj']"
```

**Recomendaciones sobre la tasa de aprendizaje (valores basados en la experiencia)**

La tasa de aprendizaje de LoRA suele ser un orden de magnitud mayor que la del ajuste fino completo (según la experiencia habitual: ~10 veces). Por ejemplo, el ajuste fino completo suele usar `1e-4`, mientras que LoRA puede comenzar con `1e-3`; si tienes activada la reducción de la tasa de aprendizaje mediante un planificador, la tasa final también suele establecerse en torno a `1e-4` como referencia.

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
- `--num_processes=2`: Número de GPU que se van a usar (normalmente igual al número de GPU)
- `--accelerator.mixed_precision=fp16`: Establece la precisión mixta en `lerobot-train` (`fp16` o `bf16`); el entrenamiento distribuido de modelos grandes también admite FSDP2/HSDP mediante `--parallelism.dp_shard` y `--parallelism.dp_replicate`

Ten en cuenta que **bf16 requiere compatibilidad de hardware** y no está disponible en todas las GPU.

| Tipo de precisión | Compatibilidad de hardware |
| -- | -- |
| fp16 | Compatible con casi todas las GPU de NVIDIA |
| bf16 | Solo compatible con GPU más recientes (arquitectura Ampere y posteriores) |

Si tu GPU no admite bf16, elige fp16 en la configuración de accelerate o especifica fp16 explícitamente en la línea de comandos.

**Método dos: uso de un archivo de configuración de Accelerate (opcional)**

Si entrenas con varias GPU con frecuencia, puedes guardar la configuración de entrenamiento anterior para evitar introducirla repetidamente en la línea de comandos.

> **Consejo**: Si no entiendes esta sección o simplemente quieres empezar rápidamente,
> **puedes omitirla y usar el método uno (argumentos de línea de comandos).**

El propósito de `accelerate config` es:

**Guardar tu entorno de hardware (número de GPU, precisión mixta, etc.) en un archivo de configuración,
para que no tengas que volver a introducir estos parámetros cada vez que ejecutes `accelerate launch` en el futuro.**

No cambia la lógica de entrenamiento de LeRobot; solo reduce la introducción repetitiva de parámetros.

Si solo **usas varias GPU ocasionalmente**, o es tu primer intento, **no hay ningún problema en no usarlo**.

---

Ejecuta:

```bash
accelerate config
```

Durante el proceso de configuración interactiva, para el caso habitual de varias GPU en una sola máquina, puedes seleccionar lo siguiente:

- Entorno de cómputo: esta máquina
- Número de máquinas: 1
- Número de procesos: número de GPU que se van a usar (normalmente igual al número de GPU)
- Identificadores de GPU que se van a usar: pulsa Intro directamente (significa usar todas las GPU)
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

**Impacto del entrenamiento con varias GPU en los parámetros de entrenamiento y estrategias de ajuste**

LeRobot no ajusta automáticamente la tasa de aprendizaje ni los pasos de entrenamiento en función del número de GPU, para evitar cambiar el comportamiento del entrenamiento sin que el usuario lo sepa. Esto difiere de otros entornos de entrenamiento distribuido de uso habitual.

Si quieres **ajustar los hiperparámetros para el entrenamiento con varias GPU**, debes hacerlo manualmente siguiendo estos pasos.

**Impacto en los pasos y estrategia de ajuste**

Dado que el uso de varias GPU aumenta el tamaño efectivo del lote (tamaño del lote × número de GPU):

(Para entenderlo de forma intuitiva: si entrenar es como caminar, una GPU da un paso de un metro y dos GPU dan un paso de dos metros. Para recorrer la misma distancia (cantidad total de datos aprendidos por el modelo), el entrenamiento con dos GPU debería reducir los pasos a la mitad. Del mismo modo, con n GPU se necesitan 1/n de los pasos).

Por lo tanto, al entrenar con varias GPU, debes reducir adecuadamente el número de pasos de entrenamiento.

Entrenamiento con una GPU:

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
  --policy.type=act
```

**Impacto en la tasa de aprendizaje y estrategia de ajuste**

Al usar varias GPU, cada actualización de paso utiliza más muestras.

Si quieres mantener la «velocidad de aprendizaje» del modelo similar a la de una sola GPU,
normalmente debes aumentar la tasa de aprendizaje proporcionalmente al número de GPU.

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

Si no estás seguro de cómo realizar el ajuste, también puedes:

- Mantener la tasa de aprendizaje sin cambios
- Mantener los pasos de entrenamiento sin cambios

Siempre que el proceso de entrenamiento sea estable, los resultados seguirán siendo utilizables.

Para obtener información sobre configuraciones más avanzadas y resolución de problemas, consulta la documentación de [Accelerate](https://huggingface.co/docs/accelerate/index). Si quieres saber más sobre el entrenamiento con un gran número de GPU, consulta esta excelente guía: [Ultrascale Playbook](https://github.com/huggingface/ultrascale-playbook).
</TabItem>

<TabItem value="async-inference" label="Inferencia remota (opcional)">

Sin inferencia remota, LeRobot ejecuta la inferencia síncrona localmente: la política predice un bloque de acciones, lo ejecuta y espera la siguiente predicción. En modelos más grandes (como los VLA o los modelos de acción del mundo), esto introduce pausas perceptibles mientras se esperan nuevos bloques. LeRobot v0.7.0 elimina el módulo antiguo `lerobot.async_inference` y la dependencia adicional `lerobot[async]`, y los sustituye por una arquitectura de inferencia remota basada en **Zenoh** (`lerobot[remote]` + `lerobot-policy-server` + `lerobot-rollout --inference.type=remote`). Esto permite que un ordenador ligero del robot gestione los motores y las cámaras de ambos brazos mientras un servidor GPU de alta capacidad de cómputo calcula los bloques de acciones de forma asíncrona.

Conceptos básicos:

- **Cliente (`lerobot-rollout --inference.type=remote`)**: Se conecta a los dos brazos y las cámaras, envía observaciones (imágenes, estado del robot, etc.) al servidor de políticas y ejecuta de forma fluida los bloques de acciones recibidos.
- **Servidor (`lerobot-policy-server`)**: Se ejecuta en una máquina equipada con GPU (estación de trabajo local, servidor de la red local o equipo con GPU en la nube), carga el punto de control de la política y transmite al cliente los bloques de acciones predichos.
- **Bloque de acciones**: Una secuencia de comandos de acción del robot predicha por el servidor de políticas.

**Tres escenarios de despliegue de inferencia remota**

**1. Despliegue en una sola máquina**

El robot, las cámaras, el cliente y el servidor se ejecutan en la misma máquina mediante el punto de conexión local predeterminado `tcp/127.0.0.1:7447`.

**2. Despliegue en LAN**

El robot y las cámaras se conectan a una máquina ligera, mientras que `lerobot-policy-server` se ejecuta en una estación de trabajo con GPU en la misma LAN. Configura la dirección de escucha del servidor en `server.yaml` y apunta el cliente a `--inference.endpoint=tcp/<LAN_IP_address>:7447`.

**3. Despliegue entre redes / en la nube**

El servidor de políticas se ejecuta en un host con GPU en la nube y el cliente se conecta mediante `tcp/<server_public_IP>:7447` (se recomienda usar una VPN o un túnel SSH).

> Nota de seguridad: Evita exponer los puertos de inferencia directamente a Internet; usa una VPN, un túnel SSH o restringe las reglas del grupo de seguridad a la IP de tu cliente.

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

Nota: Este comando solo afecta a la sesión actual del terminal.

**2. Permitir puertos en el cortafuegos / los grupos de seguridad**

- Despliegue en una sola máquina: Normalmente se puede omitir.
- Despliegue en LAN: Permite el puerto de escucha de Zenoh (por defecto, `7447`) en el servidor:

```bash
sudo ufw allow 7447/tcp
```

- Despliegue en la nube: Permite el puerto `7447` (o el puerto personalizado configurado en `server.yaml`) en el grupo de seguridad de la nube y restringe las IP de origen.

**3. Prueba de conexión**

- Despliegue en una sola máquina: Omite este paso.
- Despliegue en LAN / en la nube: Comprueba la conectividad desde el cliente hasta el puerto del servidor:

```bash
nc -vz <LAN_IP_address> 7447
```

```bash
nc -vz <server_public_IP> 7447
```

**Paso 3: Iniciar el servidor de políticas (`lerobot-policy-server`)**

Copia la plantilla de configuración oficial `server.yaml` y ajusta la ruta del modelo, el dispositivo, los FPS de las acciones y el punto de conexión de escucha de Zenoh según sea necesario (para el despliegue en LAN o en la nube, establece la dirección de escucha en una IP accesible o en `0.0.0.0`):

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

Mantén este terminal abierto y abre uno nuevo para el cliente del robot.

**Paso 4: Iniciar el cliente del robot (`lerobot-rollout --inference.type=remote`)**

Ejecuta el siguiente comando en el ordenador del robot (usa `tcp/127.0.0.1:7447` para una sola máquina o `tcp/<server_IP>:7447` para LAN o la nube; omite `--policy.path` cuando uses inferencia remota):

```bash
lerobot-rollout \
  --inference.type=remote \
  --inference.endpoint=tcp/127.0.0.1:7447 \
  --inference.mode=chunk \
  --inference.chunk_merge=aligned \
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
  --fps=30 \
  --task="Put lego brick into the transparent box" \
  --display_data=false
```

Explicación de los parámetros principales:

- `--inference.type=remote`: Activa la inferencia remota mediante `lerobot-policy-server`.
- `--inference.endpoint`: Punto de conexión Zenoh del servidor de políticas (`tcp/127.0.0.1:7447` localmente o `tcp/<server_IP>:7447` a través de LAN o la nube).
- `--inference.mode=chunk`: Recibe y ejecuta bloques de acciones del servidor.
- `--inference.chunk_merge=aligned`: Alinea y combina suavemente los bloques de acciones superpuestos.
- `--fps`: Frecuencia del bucle de control del cliente (debe coincidir con los FPS del conjunto de datos y con `execution.action_fps` en `server.yaml`).

**Paso 5: Ajustar los parámetros según el comportamiento del robot**

El equilibrio clave en la inferencia remota consiste en garantizar que el servidor genere bloques de acciones al menos tan rápido como el cliente los consume. Si el movimiento presenta interrupciones, comprueba la latencia de la red, optimiza la inferencia en el servidor (por ejemplo, GPU / `bfloat16`) o ajusta `--inference.chunk_merge` y `--fps`.

</TabItem>
</Tabs>
