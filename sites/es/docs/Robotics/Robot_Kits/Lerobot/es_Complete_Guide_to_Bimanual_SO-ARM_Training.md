---
description: 'Cómo entrenar una política bimanual (de doble brazo) SO-ARM con LeRobot: calibrar cuatro brazos, teleoperar, grabar conjuntos de datos, entrenar ACT y desplegarlo en los robots reales.'
title: Teleoperación bimanual de SO-Arm
keywords:
  - LeRobot
  - SO-ARM
  - Doble brazo
  - Robótica
  - Entrenamiento
image: https://files.seeedstudio.com/wiki/robotics/projects/lerobot/double_soarm/Arm_kit.webp
slug: /lerobot_double_arm_so_arm_training
sku: 114993666,114993667
last_update:
  date: 6/29/2026
  author: ZhuYuan
translation:
  skip: [zh-CN]
url: https://wiki.seeedstudio.com/es/lerobot_double_arm_so_arm_training/
createdAt: '2026-07-01'
updatedAt: '2026-11-24'
---

import '/src/css/rebot-wiki-style.css';
import '/src/css/soarm101-pinocchio-style.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Guía completa para el entrenamiento bimanual de SO-ARM

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/double_soarm/Arm_kit.webp" width={800} height={456} style={{height: 'auto'}} alt="Bimanual SO-ARM robotic arm kit" />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/SO-ARM101-Bimanual-Robot-Arm-Kit.html" target="_blank" rel="noopener noreferrer">
    <span>Consigue el kit SO-ARM101</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

## Introducción

Esta guía explica el proceso completo para entrenar un sistema robótico bimanual SO-ARM con LeRobot. Abarca la configuración del hardware, la calibración de los brazos, la teleoperación bimanual, la grabación y gestión de conjuntos de datos, el entrenamiento de una política ACT y su despliegue en un robot real. Siguiendo estos pasos, puedes recopilar datos de demostración con dos brazos líderes y dos brazos seguidores, entrenar una política de aprendizaje por imitación y desplegarla en el robot real.

### Ruta de aprendizaje recomendada

<div className="rebot-page rebot-step-flow soarm-learning-path">

<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4><a href="#0-requisitos-previos">Prepara el entorno</a></h4>
<p>Instala LeRobot e identifica los cuatro puertos serie.</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4><a href="#1-calibración-paso-clave">Calibra los brazos</a></h4>
<p>Calibra los brazos líderes y seguidores izquierdo y derecho.</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4><a href="#2-teleoperación-bimanual">Teleopera ambos brazos</a></h4>
<p>Verifica el control y añade cámaras según sea necesario.</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">
<h4><a href="#3-grabar-conjunto-de-datos">Graba un conjunto de datos</a></h4>
<p>Graba demostraciones y luego reanúdalas o reprodúcelas según sea necesario.</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">5</span>
<div className="rebot-step-content">
<h4><a href="#4-entrenamiento-ACT">Entrena una política ACT</a></h4>
<p>Elige un conjunto de datos local o del Hub como entrada.</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">6</span>
<div className="rebot-step-content">
<h4><a href="#5-despliegue-en-robot-real">Evalúa en el robot</a></h4>
<p>Carga un punto de control y guarda los datos de evaluación.</p>
</div>
</section>

</div>

### Demostración de colaboración bimanual de SO-ARM

<div className="video-container">
  <iframe src="https://www.youtube.com/embed/Y_P0BmlM7VI" title="SO-ARM bimanual collaboration demo" width="900" height="500" loading="lazy" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
</div>

## 0. Requisitos previos

<div className="rebot-step-flow">

<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">

### Instalar dependencias {#01-install-dependencies}

<p className="rebot-step-label">Paso 1</p>

Configura LeRobot siguiendo la [guía de inicio rápido de SO-ARM](/es/lerobot_so100m_new/#instalar-LeRobot).

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">

### Conectar los brazos y comprobar los permisos USB {#02-usb-permissions}

<p className="rebot-step-label">Paso 2</p>

Confirma los puertos asignados a tus cuatro brazos. Los comandos posteriores utilizan los puertos de ejemplo que se muestran a continuación. Sustitúyelos por tus puertos reales y mantén coherentes las asignaciones de izquierda y derecha.

| Función | Puerto serie de ejemplo | Tipo de LeRobot |
| --- | --- | --- |
| Brazo seguidor izquierdo | `/dev/ttyACM0` | `so101_follower` |
| Brazo seguidor derecho | `/dev/ttyACM1` | `so101_follower` |
| Brazo líder izquierdo | `/dev/ttyACM2` | `so101_leader` |
| Brazo líder derecho | `/dev/ttyACM3` | `so101_leader` |

`so100_leader` y `so101_leader` comparten la misma implementación.

```bash
sudo chmod 666 /dev/ttyACM0 /dev/ttyACM1 /dev/ttyACM2 /dev/ttyACM3
```

</div>
</section>

</div>

## 1. Calibración (paso clave)

<div className="rebot-step-flow">

<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">

### Calibrar el brazo seguidor izquierdo {#11-calibrate-the-left-follower-arm}

<p className="rebot-step-label">Paso 1</p>

```bash
lerobot-calibrate \
  --robot.type=so101_follower \
  --robot.port=/dev/ttyACM0 \
  --robot.id=my_awesome_bimanual_follower_left
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">

### Calibrar el brazo seguidor derecho {#12-calibrate-the-right-follower-arm}

<p className="rebot-step-label">Paso 2</p>

```bash
lerobot-calibrate \
  --robot.type=so101_follower \
  --robot.port=/dev/ttyACM1 \
  --robot.id=my_awesome_bimanual_follower_right
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">

### Calibrar el brazo líder izquierdo {#13-calibrate-the-left-leader-arm}

<p className="rebot-step-label">Paso 3</p>

```bash
lerobot-calibrate \
  --teleop.type=so101_leader \
  --teleop.port=/dev/ttyACM2 \
  --teleop.id=my_awesome_bimanual_leader_left
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">

### Calibrar el brazo líder derecho {#14-calibrate-the-right-leader-arm}

<p className="rebot-step-label">Paso 4</p>

```bash
lerobot-calibrate \
  --teleop.type=so101_leader \
  --teleop.port=/dev/ttyACM3 \
  --teleop.id=my_awesome_bimanual_leader_right
```

</div>
</section>

</div>

Comprueba la ruta de guardado que muestra LeRobot. Estas son las carpetas predeterminadas actuales de Seeed LeRobot. Cada nombre de archivo corresponde a `<id>.json`.

| Brazo | Carpeta de calibración |
| --- | --- |
| Seguidor | `~/.cache/huggingface/lerobot/calibration/robots/so_follower/` |
| Líder | `~/.cache/huggingface/lerobot/calibration/teleoperators/so_leader/` |

<div className="rebot-page soarm-guide">

<details className="rebot-demo-details" id="optional-if-you-have-previously-calibrated-with-other-ids">
<summary>Opcional: reutilizar archivos de calibración para los mismos brazos</summary>

Reutiliza los archivos únicamente para el mismo brazo físico. El ejemplo utiliza identificadores antiguos. Comprueba la carpeta y los nombres de archivo en los registros de LeRobot.

```bash
CAL_DIR=~/.cache/huggingface/lerobot/calibration

cp $CAL_DIR/robots/so_follower/my_awesome_follower_arm1.json \
   $CAL_DIR/robots/so_follower/my_awesome_bimanual_follower_left.json

cp $CAL_DIR/robots/so_follower/my_awesome_follower_arm2.json \
   $CAL_DIR/robots/so_follower/my_awesome_bimanual_follower_right.json

cp $CAL_DIR/teleoperators/so_leader/my_awesome_leader_arm3.json \
   $CAL_DIR/teleoperators/so_leader/my_awesome_bimanual_leader_left.json

cp $CAL_DIR/teleoperators/so_leader/my_awesome_leader_arm4.json \
   $CAL_DIR/teleoperators/so_leader/my_awesome_bimanual_leader_right.json
```

</details>

</div>

## 2. Teleoperación bimanual

<span id="safety-tips" aria-hidden="true" />

:::caution Consejos de seguridad
Antes de la teleoperación, fija los brazos, despeja su espacio de trabajo y comprueba que cada líder controle su seguidor correspondiente.
:::

<span id="21-without-camera" aria-hidden="true" />
<span id="22-with-camera" aria-hidden="true" />

<Tabs defaultValue="no-camera">
<TabItem value="no-camera" label="Sin cámaras">

```bash
lerobot-teleoperate \
  --robot.type=bi_so_follower \
  --robot.left_arm_config.port=/dev/ttyACM0 \
  --robot.right_arm_config.port=/dev/ttyACM1 \
  --robot.id=my_awesome_bimanual_follower \
  --teleop.type=bi_so_leader \
  --teleop.left_arm_config.port=/dev/ttyACM2 \
  --teleop.right_arm_config.port=/dev/ttyACM3 \
  --teleop.id=my_awesome_bimanual_leader \
  --display_data=true
```

</TabItem>
<TabItem value="with-camera" label="Con cámaras">

Ejecuta `lerobot-find-cameras opencv` para encontrar los índices de las cámaras y sustituye los valores por los de tu configuración.

```bash
lerobot-teleoperate \
  --robot.type=bi_so_follower \
  --robot.left_arm_config.port=/dev/ttyACM0 \
  --robot.right_arm_config.port=/dev/ttyACM1 \
  --robot.id=my_awesome_bimanual_follower \
  --robot.left_arm_config.cameras='{
    left_wrist: {"type": "opencv", "index_or_path": 2, "width": 640, "height": 480, "fps": 30}
  }' \
  --robot.right_arm_config.cameras='{
    right_wrist: {"type": "opencv", "index_or_path": 4, "width": 640, "height": 480, "fps": 30}
  }' \
  --teleop.type=bi_so_leader \
  --teleop.left_arm_config.port=/dev/ttyACM2 \
  --teleop.right_arm_config.port=/dev/ttyACM3 \
  --teleop.id=my_awesome_bimanual_leader \
  --display_data=true
```

</TabItem>
</Tabs>

## 3. Grabar un conjunto de datos

Aquí, un episodio es una grabación completa de una acción del robot.

Ejecuta `lerobot-find-cameras opencv` para encontrar los índices de las cámaras y sustituye los valores por los de tu configuración.

<span id="31-save-locally-do-not-upload-to-hub" aria-hidden="true" />
<span id="32-upload-to-hugging-face-hub" aria-hidden="true" />

<Tabs defaultValue="local">
<TabItem value="local" label="Guardar localmente">

Este ejemplo desactiva la subida y utiliza el directorio de caché predeterminado. Para usar una ruta personalizada, añade `--dataset.root`. El formato de `repo_id` es `namespace/dataset`.

```bash
lerobot-record \
  --robot.type=bi_so_follower \
  --robot.left_arm_config.port=/dev/ttyACM0 \
  --robot.right_arm_config.port=/dev/ttyACM1 \
  --robot.id=my_awesome_bimanual_follower \
  --robot.left_arm_config.cameras='{
    left_wrist: {"type": "opencv", "index_or_path": 2, "width": 640, "height": 480, "fps": 30}
  }' \
  --robot.right_arm_config.cameras='{
    right_wrist: {"type": "opencv", "index_or_path": 4, "width": 640, "height": 480, "fps": 30}
  }' \
  --teleop.type=bi_so_leader \
  --teleop.left_arm_config.port=/dev/ttyACM2 \
  --teleop.right_arm_config.port=/dev/ttyACM3 \
  --teleop.id=my_awesome_bimanual_leader \
  --dataset.no_stamp=true \
  --dataset.repo_id=seeed/bimanual_so101_task \
  --dataset.push_to_hub=false \
  --dataset.single_task="Pick the cube with left arm and hand it to right arm" \
  --dataset.num_episodes=50 \
  --dataset.fps=30 \
  --dataset.episode_time_s=30 \
  --dataset.reset_time_s=10 \
  --dataset.video=true \
  --dataset.rgb_encoder.vcodec=libsvtav1 \
  --display_data=true
```

La ruta predeterminada es `~/.cache/huggingface/lerobot/seeed/bimanual_so101_task/`.

```text
├── meta/
│   ├── info.json
│   ├── episodes/
│   ├── stats/
│   └── tasks/
├── data/
└── videos/
```

</TabItem>
<TabItem value="hub" label="Subir a Hugging Face Hub">

Establece `HF_USER` con tu nombre de usuario de Hugging Face y verifica que tienes acceso de escritura al repositorio de destino. Este ejemplo activa explícitamente la subida.

```bash
export HF_USER=your_hf_username

lerobot-record \
  --robot.type=bi_so_follower \
  --robot.left_arm_config.port=/dev/ttyACM0 \
  --robot.right_arm_config.port=/dev/ttyACM1 \
  --robot.id=my_awesome_bimanual_follower \
  --robot.left_arm_config.cameras='{
    left_wrist: {"type": "opencv", "index_or_path": 2, "width": 640, "height": 480, "fps": 30}
  }' \
  --robot.right_arm_config.cameras='{
    right_wrist: {"type": "opencv", "index_or_path": 4, "width": 640, "height": 480, "fps": 30}
  }' \
  --teleop.type=bi_so_leader \
  --teleop.left_arm_config.port=/dev/ttyACM2 \
  --teleop.right_arm_config.port=/dev/ttyACM3 \
  --teleop.id=my_awesome_bimanual_leader \
  --dataset.no_stamp=true \
  --dataset.repo_id=${HF_USER}/bimanual_so101_task \
  --dataset.push_to_hub=true \
  --dataset.single_task="Pick the cube with left arm and hand it to right arm" \
  --dataset.num_episodes=50 \
  --dataset.fps=30 \
  --dataset.episode_time_s=30 \
  --dataset.reset_time_s=10 \
  --dataset.video=true \
  --dataset.rgb_encoder.vcodec=libsvtav1 \
  --display_data=true
```

</TabItem>
</Tabs>

| Opción | Significado |
| --- | --- |
| `--dataset.num_episodes` | Número de episodios que se grabarán en esta ejecución. |
| `--dataset.episode_time_s` | Duración de cada grabación, en segundos. |
| `--dataset.reset_time_s` | Tiempo de reinicio entre grabaciones, en segundos. |
| `--dataset.fps` | Frecuencia de fotogramas de la grabación. |
| `--dataset.single_task` | Descripción textual de la tarea que se está demostrando. |

### 3.3 Continuar la grabación (reanudar)

Usa `--resume=true` para añadir datos al mismo conjunto de datos. Mantén el mismo ID del conjunto de datos, la misma ruta de almacenamiento y la misma configuración de dispositivos. Si ya has grabado 15 episodios y necesitas 50 en total, establece `--dataset.num_episodes` en 35. Cuando sea posible, detén la grabación después de que termine un episodio para evitar una grabación sin fotogramas durante el reinicio.

```bash
lerobot-record \
  --resume=true \
  --robot.type=bi_so_follower \
  --robot.left_arm_config.port=/dev/ttyACM0 \
  --robot.right_arm_config.port=/dev/ttyACM1 \
  --robot.id=my_awesome_bimanual_follower \
  --robot.left_arm_config.cameras='{
    left_wrist: {"type": "opencv", "index_or_path": 2, "width": 640, "height": 480, "fps": 30}
  }' \
  --robot.right_arm_config.cameras='{
    right_wrist: {"type": "opencv", "index_or_path": 4, "width": 640, "height": 480, "fps": 30}
  }' \
  --teleop.type=bi_so_leader \
  --teleop.left_arm_config.port=/dev/ttyACM2 \
  --teleop.right_arm_config.port=/dev/ttyACM3 \
  --teleop.id=my_awesome_bimanual_leader \
  --dataset.no_stamp=true \
  --dataset.repo_id=seeed/bimanual_so101_task \
  --dataset.push_to_hub=false \
  --dataset.single_task="Pick the cube with left arm and hand it to right arm" \
  --dataset.num_episodes=35 \
  --dataset.fps=30 \
  --dataset.episode_time_s=30 \
  --dataset.reset_time_s=10 \
  --dataset.video=true \
  --dataset.rgb_encoder.vcodec=libsvtav1 \
  --display_data=true
```

### 3.4 Reproducir y eliminar episodios

#### Reproducir un episodio específico

```bash
lerobot-replay \
  --robot.type=bi_so_follower \
  --robot.left_arm_config.port=/dev/ttyACM0 \
  --robot.right_arm_config.port=/dev/ttyACM1 \
  --robot.id=my_awesome_bimanual_follower \
  --dataset.repo_id=seeed/bimanual_so101_task \
  --dataset.episode=24
```

Los índices de los episodios comienzan en 0, por lo que `24` se refiere a la grabación número 25.

#### Eliminar un episodio específico

:::caution
El siguiente ejemplo sobrescribe el conjunto de datos en su ubicación original y guarda una copia de seguridad de los datos anteriores en un directorio que termina en `_old`. Para conservar el conjunto de datos original, usa [Guardar como un nuevo conjunto de datos](/es/lerobot_dataset_tool/#eliminar-episodios).
:::

```bash
lerobot-edit-dataset \
  --repo_id=seeed/bimanual_so101_task \
  --operation.type=delete_episodes \
  --operation.episode_indices="[24]"
```

#### Limpiar la copia de seguridad antigua {#delete-the-entire-dataset}

Una vez verificado el nuevo conjunto de datos y cuando ya no necesites la copia de seguridad, confirma que la ruta termina en `_old` antes de eliminarla.

```bash
rm -rf ~/.cache/huggingface/lerobot/seeed/bimanual_so101_task_old
```

## 4. Entrenamiento de ACT

<span id="41-train-from-local-dataset" aria-hidden="true" />
<span id="42-train-from-hugging-face-hub" aria-hidden="true" />

<Tabs defaultValue="local">
<TabItem value="local" label="Entrenar con datos locales">

Si grabaste en un directorio personalizado, establece también `--dataset.root` para el entrenamiento.

```bash
lerobot-train \
  --dataset.repo_id=seeed/bimanual_so101_task \
  --policy.type=act \
  --policy.device=cuda \
  --steps=60000 \
  --output_dir=outputs/train/act_bimanual_so101 \
  --trackio.enable=false \
  --policy.push_to_hub=false
```

</TabItem>
<TabItem value="hub" label="Entrenar con datos de Hub">

```bash
export HF_USER=your_hf_username

lerobot-train \
  --dataset.repo_id=${HF_USER}/bimanual_so101_task \
  --policy.type=act \
  --policy.device=cuda \
  --steps=100000 \
  --output_dir=outputs/train/act_bimanual_so101 \
  --trackio.enable=false \
  --policy.push_to_hub=false
```

</TabItem>
</Tabs>

| Opción | Significado |
| --- | --- |
| `--dataset.repo_id` | ID del conjunto de datos de entrenamiento. |
| `--policy.type=act` | Selecciona la política ACT. |
| `--policy.device=cuda` | Entrena en una GPU CUDA. |
| `--steps` | Número de pasos de entrenamiento. Los comandos muestran valores de ejemplo. |
| `--output_dir` | Directorio para los resultados del entrenamiento. |

Los ejemplos usan los valores predeterminados de ACT, incluidos `chunk_size=100` y `dim_model=512`.

## 5. Despliegue en un robot real

:::caution
Verifica el punto de control de la política, los puertos serie y las cámaras; después, despeja el espacio de trabajo de los brazos antes de iniciar la evaluación.
:::

<span id="51-save-evaluation-data-locally" aria-hidden="true" />
<span id="52-upload-to-hugging-face-hub" aria-hidden="true" />

<Tabs defaultValue="local">
<TabItem value="local" label="Guardar los datos de evaluación localmente">

```bash
lerobot-rollout \
  --strategy.type=episodic \
  --robot.type=bi_so_follower \
  --robot.left_arm_config.port=/dev/ttyACM0 \
  --robot.right_arm_config.port=/dev/ttyACM1 \
  --robot.id=my_awesome_bimanual_follower \
  --robot.left_arm_config.cameras='{
    left_wrist: {"type": "opencv", "index_or_path": 2, "width": 640, "height": 480, "fps": 30}
  }' \
  --robot.right_arm_config.cameras='{
    right_wrist: {"type": "opencv", "index_or_path": 4, "width": 640, "height": 480, "fps": 30}
  }' \
  --dataset.no_stamp=true \
  --dataset.repo_id=seeed_eval/eval_bimanual_so101_task8 \
  --dataset.root=seeed_eval/eval_bimanual_so101_task8 \
  --dataset.push_to_hub=false \
  --dataset.num_episodes=10 \
  --dataset.single_task="Pick the cube with left arm and hand it to right arm" \
  --dataset.fps=30 \
  --dataset.video=true \
  --policy.path=outputs/train/act_bimanual_so101/checkpoints/last/pretrained_model \
  --display_data=true
```

</TabItem>
<TabItem value="hub" label="Subir los datos de evaluación a Hub">

Establece `HF_USER` con tu nombre de usuario de Hugging Face y verifica que tienes acceso de escritura al repositorio de destino. Este ejemplo activa explícitamente la subida.

```bash
export HF_USER=your_hf_username

lerobot-rollout \
  --strategy.type=episodic \
  --robot.type=bi_so_follower \
  --robot.left_arm_config.port=/dev/ttyACM0 \
  --robot.right_arm_config.port=/dev/ttyACM1 \
  --robot.id=my_awesome_bimanual_follower \
  --robot.left_arm_config.cameras='{
    left_wrist: {"type": "opencv", "index_or_path": 2, "width": 640, "height": 480, "fps": 30}
  }' \
  --robot.right_arm_config.cameras='{
    right_wrist: {"type": "opencv", "index_or_path": 4, "width": 640, "height": 480, "fps": 30}
  }' \
  --dataset.no_stamp=true \
  --dataset.repo_id=${HF_USER}/eval_bimanual_so101_task \
  --dataset.push_to_hub=true \
  --dataset.num_episodes=10 \
  --dataset.single_task="Pick the cube with left arm and hand it to right arm" \
  --dataset.fps=30 \
  --dataset.video=true \
  --policy.path=outputs/train/act_bimanual_so101/checkpoints/last/pretrained_model \
  --display_data=true
```

</TabItem>
</Tabs>

## 6. Preguntas frecuentes

| Problema                                                                   | Causa                                                                         | Solución                                                                                                                                                                 |
| ------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| La teleoperación solicita volver a calibrar                                      | `bi_so_follower` no encuentra archivos de calibración con los sufijos `_left` / `_right` | Vuelve a calibrar con ID que contengan `_left` / `_right`, o copia los archivos de calibración existentes                                                                                    |
| El brazo líder no se puede mover a mano                                        | El par motor del brazo líder no está desactivado                                                 | Vuelve a calibrar o comprueba los motores                                                                                                                                          |
| Aparece "Directory already exists" al continuar la grabación                      | No se añadió `--resume=true`                                                 | Añade `--resume=true` al comando `lerobot-record`                                                                                                                       |
| Los brazos izquierdo y derecho están intercambiados                                           | Error de configuración de puertos                                                      | Intercambia `left_arm_config.port` y `right_arm_config.port`                                                                                                                   |
| No se encuentra el conjunto de datos durante el entrenamiento                                         | No se especificó `root` para el conjunto de datos local                                | Añade `--dataset.root=./datasets/xxx` durante el entrenamiento                                                                                                                       |
| El conjunto de datos se sube automáticamente                                         | No se estableció `push_to_hub=false`                                               | Añade `--dataset.push_to_hub=false` durante la grabación                                                                                                                        |
| El proceso termina con `You must add one or several frames before calling add_episode` | El proceso terminó durante la fase de reinicio y el episodio actual no tiene fotogramas              | No afecta a los datos ya grabados; continúa la grabación con `--resume=true`; el código actual ha corregido esta situación y los episodios vacíos se omitirán automáticamente |
