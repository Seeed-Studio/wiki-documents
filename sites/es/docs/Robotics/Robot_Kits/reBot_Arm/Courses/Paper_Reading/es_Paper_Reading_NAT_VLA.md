---
description: "Un análisis detallado de NAT VLA, la tokenización causal de acciones, la decodificación en flujo, la división en bloques en tiempo real y la integración con LeRobot."
title: "NAT VLA: Movimiento antes de que esté listo el bloque completo de acciones"
hide_title: true
keywords: ["Análisis detallado del artículo", "NAT VLA", "Tokenización de acciones", "Inferencia en flujo", "División en bloques en tiempo real", "LeRobot"]
image: https://raw.githubusercontent.com/Seeed-Projects/reBot-DevArm/main/media/v1.0.png
slug: /robotics/paper_reading_nat_vla
displayed_sidebar: PaperReadingSidebar
translation:
  skip: [zh-CN]
sku: 100019336,100065783,100095532,100063143,100045679,100040187,114993666,114993667,114993668,101090144
last_update:
  date: 2026-12-01
  author: LiuJunJie
createdAt: '2026-12-01'
updatedAt: '2026-12-01'
url: https://wiki.seeedstudio.com/es/robotics/paper_reading_nat_vla/
---

import '/src/css/paper-reading-style.css';

export const toc = [
  { value: 'Requisitos previos: pasos y tokens de acción', id: 'action-steps-and-tokens', level: 2 },
  { value: 'Resumen y guía de lectura', id: 'abstract-and-reading-guide', level: 2 },
  { value: 'Método principal: un tokenizador causal de acciones', id: 'causal-action-tokenizer', level: 2 },
  { value: 'Cómo se convierten 32 pasos en 14 tokens', id: 'token-timeline', level: 3 },
  { value: 'Qué aprenden el tokenizador y el VLA', id: 'training', level: 2 },
  { value: 'División en bloques en tiempo real: conexión de bloques consecutivos', id: 'real-time-chunking', level: 2 },
  { value: 'Experimentos: éxito, latencia y transiciones entre bloques', id: 'experiments', level: 2 },
  { value: 'Transferencia a configuraciones robóticas reservadas', id: 'held-out-embodiments', level: 3 },
  { value: 'NAT VLA y FAST+ VLA bajo una configuración común', id: 'nat-vla-and-fast-vla', level: 3 },
  { value: 'Qué miden los 19 ms y qué aporta el ajuste de flujo', id: 'latency-and-flow-matching', level: 3 },
  { value: 'Integración con LeRobot: LIBERO y configuración del robot', id: 'lerobot-integration', level: 2 },
  { value: 'Conclusiones y limitaciones', id: 'takeaways', level: 2 },
];

<div className="paper-reading-page">

<section className="paper-reading-intro" aria-labelledby="paper-reading-nat_vla-title">
  <span className="paper-reading-eyebrow">SEEED STUDIO · ANÁLISIS DETALLADO DEL ARTÍCULO</span>
  <h1 id="paper-reading-nat_vla-title">NAT VLA: Movimiento antes de que esté listo el bloque completo de acciones</h1>
  <p className="paper-reading-lead">NAT: Escalado de tokenizadores neuronales causales de acciones entre configuraciones robóticas</p>
  <ul className="paper-reading-badges" aria-label="Topics">
    <li><a href="#causal-action-tokenizer">Tokenización causal</a></li>
    <li><a href="#token-timeline">Decodificación en flujo</a></li>
    <li><a href="#real-time-chunking">División en bloques en tiempo real</a></li>
  </ul>
  <a className="paper-reading-source-link" href="https://arxiv.org/html/2611.28873v1" target="_blank" rel="noopener noreferrer">
    <span className="paper-reading-source-tag">arXiv</span><span>Leer el artículo</span><span className="paper-reading-source-arrow" aria-hidden="true">↗</span>
  </a>
</section>

<aside className="paper-reading-key-commands" aria-label="Integration and key settings">

<a className="paper-reading-hf-link" href="https://huggingface.co/docs/lerobot/main/en/nat_vla" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/huggingface-logo.svg" alt="" width="24" height="24" /> Hugging Face · Documentación de LeRobot NAT VLA ↗</a>

**Configuración clave de LeRobot**

- `--policy.type=nat_vla` se inicializa a partir de `ahad-j/nat-vla-450m` de forma predeterminada.
- `--policy.setup` y `--policy.control_mode` describen la configuración del robot y la convención de control de los datos.
- El tokenizador predeterminado tiene `chunk_size=32`. Establece `n_action_steps` en el número de pasos que se consumirán por predicción.
- RTC con prefijo de tokens y el tokenizador predeterminado admite hasta 7 dimensiones de acción y longitudes de prefijo de 8, 16 o 24 pasos. Consulta la sección de integración para conocer las reglas de configuración síncrona.

</aside>

Un brazo robótico debe colocar un marcador en un recipiente. Su plan abarca 32 pasos. Los primeros acercan la pinza al marcador y los posteriores cierran la pinza y lo levantan. **Si el modelo ya tiene suficiente información para acercarse al marcador, ¿puede el brazo empezar a moverse mientras se sigue generando el resto del plan?**

Este artículo sigue la versión 1 de arXiv de Ahad Jawaid, Alexander Swerdlow y Yu Xiang. Los experimentos siguen los protocolos del artículo y la configuración de integración sigue la rama principal de LeRobot.

## Requisitos previos: pasos y tokens de acción {#action-steps-and-tokens}

Una actualización de control equivale a un paso de acción. Puede contener varios valores, como seis objetivos de articulación y uno de la pinza. Una secuencia de $H$ pasos forma un bloque de acciones de $H\times D$, donde $D$ es la dimensión de la acción. A 30 Hz, 32 pasos abarcan aproximadamente 1,07 segundos.

Un tokenizador de acciones comprime esa trayectoria numérica en tokens discretos. Un modelo de visión-lenguaje-acción (VLA) predice los tokens a partir de imágenes, una instrucción y el estado del robot. Un decodificador recupera los comandos numéricos. Un token puede contribuir a varios pasos y un paso puede depender de varios tokens.

En el [análisis detallado de FAST / π0-FAST](/es/robotics/paper_reading_pi0_fast/), FAST comprime la trayectoria en el dominio de la frecuencia y normalmente espera a tener la secuencia completa de tokens antes de decodificarla. NAT ordena los tokens según el momento en que se pueden decodificar sus acciones, de modo que la política puede entregar parte del bloque antes.

## Resumen y guía de lectura {#abstract-and-reading-guide}

**Resumen breve.** Los autores estudian una representación de acciones compartida entre robots utilizando aproximadamente 49.000 horas de datos de movimiento de varias fuentes. Su tokenizador neuronal de acciones (NAT) puede recuperar las primeras acciones a partir de un prefijo de tokens. Evalúan la transferencia a configuraciones robóticas reservadas, el éxito en las tareas de un VLA entrenado con NAT y la latencia para producir sus primeras acciones ejecutables.

**Nota de lectura.** Presta atención a qué componente se entrena en cada experimento. El tokenizador aprende a representar trayectorias numéricas. Un VLA aprende qué trayectoria producir a partir de una observación y una tarea. En la comparación con configuraciones robóticas reservadas, el tokenizador no ha visto los robots de evaluación, mientras que las políticas posteriores sí se entrenan con demostraciones de los conjuntos de evaluación objetivo.

## Método principal: un tokenizador causal de acciones {#causal-action-tokenizer}

NAT se basa en el códec neuronal de acciones (NAC). Un codificador comprime bloques de acciones en variables latentes continuas. La cuantización escalar finita multiescala (MS-FSQ) convierte esas variables latentes en códigos discretos. El decodificador reconstruye la trayectoria a partir de las variables latentes cuantizadas mediante una capa de salida lineal.

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/nat-vla/fig-01-nat-architecture.png" alt="NAT action encoding, four-stage quantization, and decoding, alongside the causal encoder and decoder stacks" width="2151" height="714" loading="lazy" />
  <figcaption><strong>Arquitectura de NAT y orden de los tokens.</strong> Recorte de la figura 1 de la página 3 del artículo sobre NAT (arXiv:2611.28873v1). El recuadro numera los tokens en orden de emisión. Las pilas de la derecha muestran el codificador y el decodificador causales.</figcaption>
</figure>

FSQ acota cada canal proyectado y lo redondea a un conjunto fijo de niveles. Por ejemplo, los canales con tres y cuatro niveles tienen 12 códigos conjuntos. El cuantizador multiescala comienza con una ventana temporal más amplia y distribuye su contribución cuantizada a las posiciones correspondientes. Las etapas más finas codifican lo que queda y recuperan más detalles locales.

El artículo utiliza convoluciones con relleno a la izquierda y una LSTM unidireccional en el codificador. Las convoluciones, la atención y la normalización del decodificador están limitadas temporalmente, de modo que la salida para la variable latente $t$ depende únicamente de las variables latentes cuantizadas hasta $t$. Dos variables latentes vecinas pueden compartir un código de escala gruesa. Las primeras acciones están disponibles una vez que han llegado todas las etapas necesarias para la primera variable latente. Consulta la figura 1 de la sección IV.

### Cómo se convierten 32 pasos en 14 tokens {#token-timeline}

**Universal NAT**, el tokenizador utilizado por el VLA del artículo, representa 32 pasos por grupo con cuatro variables latentes de ocho pasos cada una. La etapa de escala más gruesa utiliza un token por cada dos variables latentes. Cada una de las otras tres etapas utiliza un token por variable latente. Por tanto, la segunda y la cuarta variable latente pueden reutilizar un token de escala gruesa que ya ha llegado.

<figure className="paper-reading-figure">

| Tokens recién generados | Pasos adicionales disponibles | Tokens acumulados |
| --- | --- | --- |
| 1–4 | Pasos 1–8 | 4 |
| 5–7 | Pasos 9–16 | 7 |
| 8–11 | Pasos 17–24 | 11 |
| 12–14 | Pasos 25–32 | 14 |

  <figcaption>Cronología explicativa basada en la sección IV-B y el apéndice B del artículo. Los recuentos corresponden a un grupo de acciones de hasta siete dimensiones.</figcaption>
</figure>

Una vez disponibles cuatro tokens, el decodificador puede devolver los pasos 1–8. Al añadir tokens posteriores, se obtienen pasos adicionales y los primeros ocho permanecen sin cambios. Después de que llega el primer token, el decodificador sigue esperando las demás etapas que componen la primera variable latente.

En las distintas configuraciones robóticas, las dimensiones de acción se dividen en grupos de hasta siete. El artículo permite agrupar por brazo cuando un conjunto de datos define brazos y excluye las dimensiones rellenadas con ceros de la pérdida de reconstrucción. Para un robot bimanual de 14 dimensiones, cada grupo produce 14 tokens y los dos grupos decodificados se combinan en 32 pasos bimanuales. Con el tokenizador predeterminado de LeRobot, las acciones de varios grupos llegan como un bloque completo. La transmisión en flujo está disponible para un solo grupo. El orden de las articulaciones, las unidades y el modo de control deben seguir siendo coherentes.

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/nat-vla/fig-02-action-dimensions.png" alt="A 17-dimensional action splits into three groups of up to seven dimensions, with zero padding in the last group" width="928" height="486" loading="lazy" />
  <figcaption><strong>Uso de un tokenizador para distintas dimensiones de acción.</strong> Recorte de la figura 2 de la página 4 del artículo sobre NAT. Los 17 canales se dividen en grupos de siete, siete y tres. El último grupo se rellena hasta llegar a siete.</figcaption>
</figure>

## Qué aprenden el tokenizador y el VLA {#training}

| Etapa | Señal de entrenamiento | Qué aprende |
| --- | --- | --- |
| Entrenamiento del tokenizador NAT | Error cuadrático medio de reconstrucción en bloques de acciones normalizados | Recuperar trayectorias numéricas a partir de códigos discretos |
| Preentrenamiento robótico de NAT VLA | Predecir tokens de acción sobre LFM2-VL-450M con NAT congelado | Generar representaciones de acciones a partir de imágenes, lenguaje y el estado del robot |
| Ajuste fino para el objetivo | Continuar el entrenamiento del VLA con demostraciones del robot y las tareas objetivo | Adaptar la generación a la interfaz de control objetivo |

El corpus del tokenizador abarca 156 conjuntos de datos de robots físicos, simulaciones, pinzas manuales y manos humanas. Universal NAT se entrena con aproximadamente 49.000 horas de esos datos de movimiento. El VLA utiliza una mezcla de preentrenamiento independiente de siete robots de unas 1.843 horas, que incluye SO-100/101, YAM bimanual y DROID. Consulta los apéndices A, B y F.

En LeRobot, el procesador convierte las imágenes de las cámaras, la tarea, la configuración identificada del robot, el estado discretizado y el modo de control en entradas para el modelo. Durante la inferencia, el VLA genera tokens de acción uno a uno, el decodificador NAT congelado recupera las acciones normalizadas y el posprocesador restablece las unidades de control. Durante el entrenamiento, las acciones de demostración tokenizadas proporcionan la secuencia objetivo.

## Fragmentación en tiempo real: conexión de fragmentos consecutivos {#real-time-chunking}

La transmisión reduce la espera para las primeras acciones **dentro de un fragmento**. La fragmentación en tiempo real (RTC) también ayuda **en el límite entre fragmentos**. Supongamos que el plan actual ejecuta 16 pasos. Justo antes del paso 9, la inferencia puede comenzar a partir de una nueva observación de la cámara mientras los pasos 9–16 del fragmento anterior están a punto de ejecutarse.

1. Coloca esas ocho acciones al principio del nuevo fragmento, rellena el resto repitiendo la última acción y codifica sus primeros cuatro tokens.
2. Mantén esos tokens fijos y genera los tokens restantes a partir de la nueva observación. El fragmento anterior sigue siendo responsable de ejecutar esas ocho acciones.
3. Cambia a las acciones posteriores al prefijo. El prefijo actúa como condición para la generación porque el robot ya ha ejecutado esos pasos. En el modo síncrono de LeRobot, esta predicción abarca 24 pasos, incluidos ocho pasos solapados y 16 pasos nuevos.

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/nat-vla/fig-03-token-prefix-rtc.png" alt="Gray marks steps already executed, magenta marks the frozen token prefix, and teal marks tokens generated from the new observation" width="1055" height="291" loading="lazy" />
  <figcaption><strong>Conexión de dos fragmentos mediante un prefijo fijo.</strong> Recorte de la Figura 3 de la página 4 del artículo de NAT. El magenta marca las acciones del fragmento anterior que aún deben ejecutarse. El verde azulado marca la continuación generada a partir de la nueva observación.</figcaption>
</figure>

El prefijo reconstruye aproximadamente las acciones solapadas porque la cuantización conlleva pérdida de información. El artículo mide la continuidad mediante el cambio absoluto medio en las acciones normalizadas. En la Tabla XVII del apéndice, RTC reduce el cambio entre fragmentos de la política ajustada de **0.126** a **0.065**, frente a **0.031** entre pasos adyacentes dentro del mismo fragmento. El éxito aún debe medirse en la tarea. Consulta la Figura 3 y el Apéndice F.

## Experimentos: éxito, latencia y transiciones entre fragmentos {#experiments}

### Transferencia a configuraciones robóticas reservadas {#held-out-embodiments}

La Tabla I excluye los robots de evaluación del entrenamiento del tokenizador y entrena la política posterior con las demostraciones de los conjuntos de evaluación. En cuatro conjuntos de evaluación, NAT obtiene una media del **47.0%** y FAST del **43.4%**. NAT lidera en LIBERO-Long y RoboCasa, mientras que FAST lidera en Meta-World y OAT en RoboMimic. Esta comparación utiliza NAT estándar con 28 tokens por grupo. Los experimentos con VLA utilizan Universal NAT con 14.

En la Tabla II, utilizar únicamente movimientos de manos humanas para entrenar el tokenizador NAT cambia la tasa de éxito en LIBERO-Long del **77.9%** al **74.4%**. En ambos casos, la política posterior sigue entrenándose con demostraciones de LIBERO. Esto mide cuánta estructura de acciones transferible puede aprender el tokenizador únicamente a partir del movimiento de las manos.

### NAT VLA y FAST+ VLA con un procedimiento común {#nat-vla-and-fast-vla}

La Tabla V utiliza LFM2-VL-450M como modelo base común. Al ejecutar mediante tokens de acción, la tasa media de éxito en cuatro conjuntos de evaluación simulados es del **61.4% para NAT** y del **37.4% para FAST+**. Ajustar NAT directamente a partir del VLM base da un **54.9%**, por lo que el preentrenamiento robótico añade **6.5 puntos porcentuales** con este procedimiento.

En un brazo Trossen AI Solo, la Tabla VII compara las tareas de doblar una toalla, encender una báscula, poner un rotulador en un recipiente y colocar uvas en un plato. En 10 pruebas por tarea, NAT obtiene una media del **55%** y FAST+ del **35%**. En la tarea de las uvas, NAT obtiene un **20%** y FAST+ un **70%**. Un error de acción bajo medido fuera de línea aún puede dejar un desplazamiento significativo cuando la pinza intenta alcanzar un objeto.

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/nat-vla/fig-06-real-robot-tasks.png" alt="Start and goal views for towel folding, turning on a scale, placing a marker in a bin, and placing grapes on a plate" width="1071" height="499" loading="lazy" />
  <figcaption><strong>Evaluación del hardware Trossen AI Solo.</strong> Recorte de la Figura 6 de la página 6 del artículo de NAT. Cada par muestra la escena inicial de la tarea y el estado objetivo.</figcaption>
</figure>

### Qué miden los 19 ms y qué aporta el ajuste de flujo {#latency-and-flow-matching}

| Ruta de inferencia de la Tabla VI | Primeras acciones disponibles | Fragmento completo disponible |
| --- | --- | --- |
| Tokens NAT | 19.0 ms | 39.5 ms |
| Tokens FAST+ | 97.5 ms | 97.5 ms |
| Experto experimental de ajuste de flujo de NAT VLA | 42.0 ms | 42.0 ms |

Los tiempos se miden con una RTX 4090, un tamaño de lote de 1 y CUDA Graphs. Los primeros ocho pasos de NAT provienen de cuatro tokens y el fragmento completo utiliza 14. La respuesta integral del robot también depende de la captura de la cámara, el transporte y el bucle de control.

El experto experimental de flujo eleva la media de NAT VLA al **73.6%**, frente al **61.4%** de su ruta de tokens. Los dos intervalos de confianza de LIBERO se solapan, mientras que la diferencia es mayor en otras tareas. Los experimentos de flujo añaden una fase intermedia de entrenamiento y cambian el procedimiento de entrenamiento, por lo que esta comparación abarca dos rutas de entrenamiento e inferencia. La política `nat_vla` publicada por LeRobot ofrece la ruta de tokens. Consulta la Sección V y la implementación de LeRobot.

## Integración con LeRobot: LIBERO y configuración del robot {#lerobot-integration}

Estos comandos corresponden a la rama principal de LeRobot. Instala los componentes adicionales en una copia del código fuente de LeRobot y utiliza el ejemplo oficial de LIBERO para verificar la carga de datos, el ajuste fino y la evaluación.

```bash
pip install -e ".[nat_vla,training,libero]"

lerobot-train \
  --policy.type=nat_vla \
  --policy.setup="single franka robotic arm in libero" \
  --policy.control_mode="delta end-effector pose" \
  --policy.repo_id="${HF_USER}/nat_vla_libero" \
  --policy.push_to_hub=false \
  --dataset.repo_id=lerobot/libero \
  --batch_size=64 \
  --steps=50000 \
  --output_dir=outputs/nat_vla_libero

lerobot-eval \
  --policy.path=outputs/nat_vla_libero/checkpoints/last/pretrained_model \
  --env.type=libero \
  --env.task=libero_spatial
```

Primero, establece `HF_USER` con tu nombre de usuario de Hub. Para una GPU de 24 GB, la guía oficial utiliza `--batch_size=16 --accelerator.gradient_accumulation.steps=4 --steps=200000`. Acumular cuatro microlotes mantiene el tamaño de lote efectivo en 64. El número de pasos aumenta porque `--steps` cuenta microlotes. Este ejemplo evalúa una sola suite. El experimento conjunto del artículo utiliza cuatro conjuntos de evaluación distintos.

| Punto de integración | Qué comprobar |
| --- | --- |
| Normalización | Las acciones requieren `min` y `max`. El estado utiliza `q01` y `q99` de forma predeterminada. Ajusta las estadísticas al conjunto de datos y al punto de control. |
| Inicialización y carga | `--policy.type=nat_vla` parte del modelo base. `--policy.path` carga una política guardada y sus procesadores. |
| Configuración del robot | Alinea las claves de las cámaras, los campos de estado, el orden de las acciones y las unidades. Establece `setup` y `control_mode` para describir tus datos y hardware. |
| RTC síncrono | Con el tokenizador predeterminado, `n_action_steps=16` y `rtc_steps=8` cumplen `rtc_steps <= n_action_steps <= chunk_size - rtc_steps`. Las acciones pueden tener como máximo siete dimensiones. |
| RTC asíncrono o remoto | El entorno de ejecución utiliza un prefijo válido de las acciones restantes para cubrir el retraso de inferencia. El horizonte de ejecución debe dar cabida a ese prefijo. Consulta la guía de despliegue de RTC. |

Utiliza un punto de control ajustado para el robot de destino al desplegarlo en hardware. El ejemplo oficial utiliza SO-100. Para reBot o SO101, comprueba que las claves de las cámaras, la semántica de las acciones del conjunto de datos y el controlador coincidan. La ficha del modelo base indica la licencia LFM Open License v1.0 para los pesos. La integración de LeRobot utiliza Apache 2.0.

## Conclusiones y limitaciones {#takeaways}

NAT organiza los tokens de acción de modo que un prefijo pueda decodificarse a lo largo del eje temporal. El tiempo hasta la primera acción mide el beneficio de la transmisión. La magnitud del salto entre fragmentos mide el efecto de RTC en la continuidad. El éxito en la tarea mide si la política logra realmente el comportamiento previsto.

El punto de control predeterminado representa cada grupo con un horizonte y un presupuesto de tokens fijos. La transmisión y RTC con prefijo de tokens dependen de cómo se agrupen las dimensiones de las acciones. Las tareas de contacto preciso siguen siendo sensibles a la exactitud y a la frecuencia de retroalimentación. Evalúalas en el robot de destino e informa por separado de la latencia, las transiciones entre fragmentos y el éxito en la tarea.

</div>
