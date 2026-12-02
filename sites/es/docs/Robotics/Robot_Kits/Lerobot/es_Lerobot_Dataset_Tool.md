---
description: "Gestiona conjuntos de datos grabados con Seeed SO-101. Encuentra comandos y ejemplos de LeRobot para eliminar episodios, dividir, combinar, convertir y visualizar conjuntos de datos."
title: "Herramientas de conjuntos de datos de LeRobot para Seeed SO-101"
keywords: ["Seeed SO-101","herramientas de conjuntos de datos de lerobot SO-101","LeRobot","Hugging Face","Brazo","Robótica"]
image: https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp
slug: /lerobot_dataset_tool
sku: E24122002, 114993609, 114993608, 108090023, 108090003, 101090141, 101090142, 114090081,114090080,100049805,100038899,100028196
last_update:
  date: 2/11/2026
  author: ZhangJiaQuan
translation:
  skip: [zh-CN]
createdAt: '2026-03-02'
updatedAt: '2026-11-24'
url: https://wiki.seeedstudio.com/es/lerobot_dataset_tool/
---

import '/src/css/rebot-wiki-style.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Herramientas de conjuntos de datos de LeRobot para Seeed SO-101

<div align="center">
  <img
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp"
    width={800}
    height={600}
    style={{height: 'auto'}}
    alt="SO-ARM100 and SO-ARM101 robotic arm kits"
  />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/SO-101-Assembled-Kit-Pro-p-6691.html" target="_blank" rel="noopener noreferrer">
    <span>Consigue el kit SO-ARM101</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

## Descripción general

Usa `lerobot-edit-dataset` para editar conjuntos de datos y `lerobot-dataset-viz` para ver episodios localmente.

Para grabar primero un conjunto de datos, consulta [Primeros pasos con SO-ARM100 y SO-ARM101](/es/lerobot_so100m_new/).

Los ejemplos siguen la [implementación de la herramienta de conjuntos de datos de Seeed LeRobot](https://github.com/Seeed-Projects/lerobot/blob/d490e472a5d1a207cfe0255caaaf74b6d66e4656/src/lerobot/scripts/lerobot_edit_dataset.py). Otras versiones pueden usar opciones diferentes.

<div className="wiki-responsive-table" role="group" aria-label="Task, Purpose" tabIndex={0}>

| Tarea | Propósito |
| --- | --- |
| [Eliminar episodios](#eliminar-episodios) | Eliminar episodios por índice. |
| [Dividir un conjunto de datos](#dividir-un-conjunto-de-datos) | Dividir datos por fracción o índice de episodio. |
| [Combinar conjuntos de datos](#combinar-conjuntos-de-datos) | Combinar varios conjuntos de datos en uno nuevo. |
| [Eliminar características](#eliminar-características) | Eliminar características seleccionadas, como imágenes de una cámara. |
| [Convertir a vídeo](#convertir-a-vídeo) | Codificar fotogramas de imágenes como vídeo y, opcionalmente, subir el resultado a Hugging Face Hub. |
| [Visualizar un conjunto de datos en línea](#visualizar-un-conjunto-de-datos-en-línea) | Ver un conjunto de datos subido en el navegador. |
| [Visualizar un conjunto de datos localmente](#visualizar-un-conjunto-de-datos-localmente) | Usar el visor de línea de comandos con un conjunto de datos del Hub o local. |

</div>

## Herramientas de conjuntos de datos de Seeed SO-101: migrar de v2.1 a v3.0

LeRobot proporciona el script `convert_dataset_v21_to_v30` para migrar un conjunto de datos existente de v2.1 al formato v3.0. El script agrupa los archivos Parquet y MP4 de cada episodio en fragmentos más grandes y escribe los desplazamientos y metadatos de los episodios.

<div className="rebot-step-flow">

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">
    <h4>Identifica el conjunto de datos y el ID del repositorio</h4>
    <p className="rebot-step-label">Paso 1</p>

Confirma el ID del repositorio del conjunto de datos en Hugging Face Hub con el formato `<HF_USER/DATASET_ID>` y confirma que el conjunto de datos usa el formato v2.1.

</div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">
    <h4>Ejecuta el comando de migración</h4>
    <p className="rebot-step-label">Paso 2</p>

Ejecuta el siguiente comando en un entorno con LeRobot instalado para convertir el conjunto de datos v2.1 alojado en el Hub a v3.0:

```bash
python -m lerobot.scripts.convert_dataset_v21_to_v30 --repo-id=<HF_USER/DATASET_ID>
```

</div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">
    <h4>Comprueba los archivos migrados</h4>
    <p className="rebot-step-label">Paso 3</p>

Después de la conversión, comprueba que los fragmentos agrupados, como `file-000.parquet` y `file-000.mp4`, aparezcan en el directorio del conjunto de datos y confirma que `meta/episodes/*` se haya actualizado a Parquet dividido en bloques que contienen las duraciones, tareas y desplazamientos de bytes y fotogramas de cada episodio.

</div>
</section>

</div>

<details className="rebot-demo-details">

<summary>Ver la estructura de archivos y metadatos</summary>

<div className="wiki-responsive-table" role="group" aria-label="Before migration (v2.1), After migration (v3.0)" tabIndex={0}>

| Antes de la migración (v2.1) | Después de la migración (v3.0) |
| --- | --- |
| Archivos Parquet por episodio (`episode_000000.parquet`, `episode_000001.parquet`, …) | Fragmentos Parquet agrupados (`file-000.parquet`, …) |
| Archivos MP4 por episodio (`episode_000000.mp4`, `episode_000001.mp4`, …) | Fragmentos MP4 agrupados (`file-000.mp4`, …) |
| Ruta existente de metadatos de episodios `meta/episodes/*` | Actualizada a Parquet dividido en bloques que contienen las duraciones, tareas y desplazamientos de bytes y fotogramas de cada episodio |

</div>

</details>

## Eliminar episodios

Aquí, un episodio es una grabación completa de una acción del robot.

<span id="command-1-delete-specific-episodes-in-a-dataset" aria-hidden="true" />
<span id="command-2-delete-episodes-and-save-as-a-new-dataset-preserve-the-original" aria-hidden="true" />

<Tabs defaultValue="new-dataset">
<TabItem value="new-dataset" label="Guardar como un nuevo conjunto de datos">

Configura `--new_repo_id` para guardar el resultado y conservar el conjunto de datos original. Este ejemplo elimina los episodios 0, 2 y 5.

```bash
# Delete episodes and save to a new dataset (preserves original dataset)
lerobot-edit-dataset \
    --repo_id lerobot/pusht \
    --new_repo_id lerobot/pusht_after_deletion \
    --operation.type delete_episodes \
    --operation.episode_indices "[0, 2, 5]"
```

</TabItem>
<TabItem value="in-place" label="Modificar el original">

:::caution
Este comando modifica el conjunto de datos original. Comprueba primero el ID del conjunto de datos y los índices de los episodios. Selecciona **Guardar como un nuevo conjunto de datos** para conservar los datos originales.
:::

```bash
# Delete episodes 0, 2, and 5 (modifies original dataset)
lerobot-edit-dataset \
    --repo_id lerobot/pusht \
    --operation.type delete_episodes \
    --operation.episode_indices "[0, 2, 5]"
```

</TabItem>
</Tabs>

<div className="wiki-responsive-table" role="group" aria-label="Option, Purpose" tabIndex={0}>

| Opción | Propósito |
| --- | --- |
| `--repo_id` | ID del conjunto de datos de entrada, como `lerobot/pusht`. |
| `--new_repo_id` | ID del nuevo conjunto de datos al guardar una copia. |
| `--operation.episode_indices` | Lista de índices de episodios que se van a eliminar. |

</div>

## Dividir un conjunto de datos

<span id="command-1-split-by-fractions" aria-hidden="true" />
<span id="command-2-split-by-explicit-episode-indices" aria-hidden="true" />

<Tabs defaultValue="fractions">
<TabItem value="fractions" label="Dividir por fracción">

Este ejemplo asigna aproximadamente el 80 %, el 10 % y el 10 % de los episodios a los conjuntos de entrenamiento, prueba y validación.

```bash
# Split by fractions (e.g. 80% train, 10% test, 10% val)
lerobot-edit-dataset \
    --repo_id lerobot/pusht \
    --operation.type split \
    --operation.splits '{"train": 0.8, "test": 0.1, "val": 0.1}'
```

</TabItem>
<TabItem value="indices" label="Dividir por índice de episodio">

Este ejemplo coloca los episodios 0–3 en `task1` y los episodios 4–5 en `task2`.

```bash
lerobot-edit-dataset \
    --repo_id lerobot/pusht \
    --operation.type split \
    --operation.splits '{"task1": [0, 1, 2, 3], "task2": [4, 5]}'
```

</TabItem>
</Tabs>

Cada partición añade su nombre al ID de entrada, por ejemplo `lerobot/pusht_train`. Estos ejemplos guardan los resultados localmente. Para subirlos se requiere `--push_to_hub true`.

## Combinar conjuntos de datos

```bash
lerobot-edit-dataset \
    --new_repo_id lerobot/pusht_merged \
    --operation.type merge \
    --operation.repo_ids "['lerobot/pusht_train', 'lerobot/pusht_val']"
```

<div className="wiki-responsive-table" role="group" aria-label="Option, Example value, Purpose" tabIndex={0}>

| Opción | Valor de ejemplo | Propósito |
| --- | --- | --- |
| `--new_repo_id` | `lerobot/pusht_merged` | ID del nuevo conjunto de datos combinado. |
| `--operation.type` | `merge` | Combinar conjuntos de datos. |
| `--operation.repo_ids` | `"['lerobot/pusht_train', 'lerobot/pusht_val']"` | ID de los conjuntos de datos de origen que se van a combinar. |

</div>

## Eliminar características

Si solo necesitas las imágenes de la cámara de la muñeca, puedes eliminar la característica de la cámara superior. Este ejemplo elimina `observation.images.top` del conjunto de datos.

```bash
lerobot-edit-dataset \
    --repo_id lerobot/pusht \
    --operation.type remove_feature \
    --operation.feature_names "['observation.images.top']"
```

## Convertir a vídeo

Codifica fotogramas de imágenes en vídeo en un nuevo conjunto de datos. Esto puede reducir el uso de almacenamiento y mejorar el rendimiento de lectura.

<div className="rebot-step-flow">

<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>Elige una salida</h4>
<p className="rebot-step-label">Paso 1</p>

<Tabs defaultValue="local-folder">
<TabItem value="local-folder" label="Guardar en una carpeta local">

Configura el directorio de salida con `--new_root`. El resultado permanece en el equipo local.

```bash
# Local-only: Save to a custom output directory (no hub push)
lerobot-edit-dataset \
    --repo_id lerobot/pusht_image \
    --operation.type convert_image_to_video \
    --new_root /path/to/output/pusht_video
```

</TabItem>
<TabItem value="new-id" label="Usar un nuevo ID de conjunto de datos">

Configura el ID del conjunto de datos resultante con `--new_repo_id`. Los archivos permanecen en el equipo local.

```bash
# Save with new repo_id (local storage)
lerobot-edit-dataset \
    --repo_id lerobot/pusht_image \
    --new_repo_id lerobot/pusht_video \
    --operation.type convert_image_to_video
```

</TabItem>
<TabItem value="hub" label="Convertir y subir al Hub">

Confirma que tienes acceso de escritura al repositorio de destino. `--push_to_hub true` sube el resultado después de la conversión.

```bash
# Convert and push to Hugging Face Hub
lerobot-edit-dataset \
    --repo_id lerobot/pusht_image \
    --new_repo_id lerobot/pusht_video \
    --operation.type convert_image_to_video \
    --push_to_hub true
```

</TabItem>
</Tabs>

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4>Comprueba el resultado</h4>
<p className="rebot-step-label">Paso 2</p>

Comprueba que el directorio de salida `videos/` contiene los archivos MP4 de la cámara y confirma que los episodios, las estadísticas y las definiciones de tareas siguen presentes. Los archivos `.parquet` contienen metadatos, mientras que los fotogramas de imagen se almacenan en los vídeos.

</div>
</section>

</div>

### Opciones de conversión que puedes combinar

Utiliza las siguientes opciones con la configuración de salida según sea necesario.

#### Personalizar la codificación

```bash
# Convert with custom video codec and quality settings
lerobot-edit-dataset \
    --repo_id lerobot/pusht_image \
    --operation.type convert_image_to_video \
    --new_root outputs/pusht_video \
    --operation.rgb_encoder.vcodec libsvtav1 \
    --operation.rgb_encoder.pix_fmt yuv420p \
    --operation.rgb_encoder.g 2 \
    --operation.rgb_encoder.crf 30
```

#### Establecer procesos paralelos

```bash
# Convert with multiple workers for parallel processing
lerobot-edit-dataset \
    --repo_id lerobot/pusht_image \
    --operation.type convert_image_to_video \
    --new_root outputs/pusht_video \
    --operation.num_workers 8
```

#### Limitar el tamaño del lote

```bash
# For memory-constrained systems, users can now specify limits:
lerobot-edit-dataset \
    --repo_id lerobot/pusht_image \
    --operation.type convert_image_to_video \
    --operation.max_episodes_per_batch 50 \
    --operation.max_frames_per_batch 10000
```

<div className="wiki-responsive-table" role="group" aria-label="Option, Purpose" tabIndex={0}>

| Opción | Propósito |
| --- | --- |
| `--new_root` | Directorio de salida local personalizado. |
| `--operation.rgb_encoder.vcodec` | Códec de vídeo RGB, como `h264`, `hevc` o `libsvtav1`. |
| `--operation.rgb_encoder.pix_fmt` | Formato de píxeles de vídeo RGB, como `yuv420p`. |
| `--operation.rgb_encoder.g` | Intervalo entre fotogramas clave. |
| `--operation.rgb_encoder.crf` | Ajuste de calidad de codificación. Los valores más bajos suelen aumentar la calidad y el tamaño del archivo. |
| `--operation.rgb_encoder.fast_decode` | Ajuste para una decodificación rápida. Los valores admitidos dependen del códec. |
| `--operation.episode_indices` | Índices de los episodios que se van a convertir. Omítelo para convertir todos los episodios. |
| `--operation.num_workers` | Número de procesos paralelos. El valor predeterminado es 4. |
| `--operation.max_episodes_per_batch` | Número máximo de episodios por lote. |
| `--operation.max_frames_per_batch` | Número máximo de fotogramas por lote. |

</div>

## Visualizar un conjunto de datos en línea

Abre un conjunto de datos cargado en el [visualizador de conjuntos de datos de Hugging Face](https://huggingface.co/spaces/lerobot/visualize_dataset).

## Visualizar un conjunto de datos localmente

<span id="visualize-a-dataset-from-the-hub-locally" aria-hidden="true" />
<span id="visualize-a-local-dataset" aria-hidden="true" />

<Tabs defaultValue="hub-dataset">
<TabItem value="hub-dataset" label="Ver un conjunto de datos del Hub">

Utiliza el ID del conjunto de datos del Hub. Este ejemplo abre el episodio 0.

```bash
lerobot-dataset-viz \
    --repo-id lerobot/pusht \
    --episode-index 0
```

</TabItem>
<TabItem value="local-dataset" label="Ver un conjunto de datos local">

Indica el directorio del conjunto de datos local con `--root` y selecciona `--mode local`.

```bash
lerobot-dataset-viz \
    --repo-id lerobot/pusht \
    --root ./my_local_data_dir \
    --mode local \
    --episode-index 0
```

</TabItem>
</Tabs>

<div className="wiki-responsive-table" role="group" aria-label="Option, Purpose" tabIndex={0}>

| Opción | Propósito |
| --- | --- |
| `--repo-id` | ID del conjunto de datos que se va a visualizar. |
| `--episode-index` | Índice del episodio, comenzando en 0. |
| `--root` | Directorio del conjunto de datos local. |
| `--mode local` | Leer desde el sistema de archivos local. |

</div>

## Preguntas frecuentes

- Obtén la herramienta utilizada en esta guía del [repositorio de Seeed LeRobot](https://github.com/Seeed-Projects/lerobot.git). Otras versiones pueden utilizar comandos o formatos de conjuntos de datos diferentes.
- Si la salida del terminal no se ha actualizado durante un tiempo, pulsa Enter para comprobar si hay nueva salida. Las operaciones con conjuntos de datos comprimidos pueden tardar. Observa la barra de progreso.

Consulta la [documentación de las herramientas de conjuntos de datos de LeRobot](https://huggingface.co/docs/lerobot/using_dataset_tools).
