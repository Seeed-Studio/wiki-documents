---
description: "Un análisis detallado de Praxis-1, la eliminación conjunta de ruido de vídeo y acciones, el entrenamiento con distintos robots, la ejecución en bucle cerrado y la integración con LeRobot."
title: "Praxis-1: Cómo un modelo de vídeo genera acciones para robots"
hide_title: true
keywords: ["Análisis detallado del informe técnico", "Praxis-1", "Modelo de acción del mundo", "Preentrenamiento con vídeo", "Ajuste de flujo", "LeRobot"]
image: https://raw.githubusercontent.com/Seeed-Projects/reBot-DevArm/main/media/v1.0.png
slug: /robotics/paper_reading_praxis_1
displayed_sidebar: PaperReadingSidebar
translation:
  skip: [zh-CN]
sku: 100019336,100065783,100095532,100063143,100045679,100040187,114993666,114993667,114993668,101090144
last_update:
  date: 2026-12-01
  author: LiuJunJie
createdAt: '2026-12-01'
updatedAt: '2026-12-01'
url: https://wiki.seeedstudio.com/es/robotics/paper_reading_praxis_1/
---

import '/src/css/paper-reading-style.css';

export const toc = [
  { value: 'Requisitos previos: cómo entra la predicción de vídeo en el bucle de control', id: 'video-and-actions', level: 2 },
  { value: 'Resumen del informe y guía de lectura', id: 'reading-guide', level: 2 },
  { value: 'Método principal: eliminación conjunta de ruido de vídeo y acciones', id: 'architecture', level: 2 },
  { value: 'Cómo utiliza el historial el modelo base de vídeo', id: 'video-history', level: 3 },
  { value: 'Cómo lee el experto en acciones las características del vídeo predicho', id: 'action-expert', level: 3 },
  { value: 'Cuatro etapas de entrenamiento, del vídeo general a un robot objetivo', id: 'training', level: 2 },
  { value: 'Ejecución en bucle cerrado y temporización de bloques', id: 'inference', level: 2 },
  { value: 'Experimentos: éxito, transferencia y fuentes de error', id: 'experiments', level: 2 },
  { value: 'Tres escenarios de evaluación', id: 'evaluation-settings', level: 3 },
  { value: '¿Cuánto error de acción queda si se conoce el futuro real?', id: 'oracle-video', level: 3 },
  { value: 'Integración con LeRobot y alcance de la reproducción', id: 'lerobot-integration', level: 2 },
  { value: 'Conclusiones y limitaciones', id: 'takeaways', level: 2 },
];

<div className="paper-reading-page">

<section className="paper-reading-intro" aria-labelledby="paper-reading-praxis-1-title">
  <span className="paper-reading-eyebrow">SEEED STUDIO · ANÁLISIS DETALLADO DEL INFORME TÉCNICO</span>
  <h1 id="paper-reading-praxis-1-title">Praxis-1: Cómo un modelo de vídeo genera acciones para robots</h1>
  <p className="paper-reading-lead">Praxis-1: Del preentrenamiento con vídeo al control de robots</p>
  <ul className="paper-reading-badges" aria-label="Topics">
    <li><a href="#architecture">Predicción conjunta de vídeo y acciones</a></li>
    <li><a href="#training">Entrenamiento entre distintas configuraciones robóticas</a></li>
    <li><a href="#inference">Ejecución en bucle cerrado</a></li>
  </ul>
  <a className="paper-reading-source-link" href="https://runway.com/research/praxis-1-video-pretraining-to-robot-control" target="_blank" rel="noopener noreferrer">
    <span className="paper-reading-source-tag">Runway</span><span>Leer el informe técnico</span><span className="paper-reading-source-arrow" aria-hidden="true">↗</span>
  </a>
</section>

<aside className="paper-reading-key-commands" aria-label="Integration and key settings">

<a className="paper-reading-hf-link" href="https://huggingface.co/docs/lerobot/main/en/praxis" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/huggingface-logo.svg" alt="" width="24" height="24" /> Hugging Face · Documentación de Praxis-1 en LeRobot ↗</a>

**Configuración clave de LeRobot**

- `--policy.path=runwayml/praxis-1-droid-lerobot` selecciona el punto de control DROID convertido para un solo brazo. Su muestreador predeterminado utiliza dos pasos de Euler, un desplazamiento de flujo de 12,5, CFG de vídeo de 4 y un bloque de contexto.
- La política DROID recibe datos de una cámara exterior, una cámara de muñeca y siete valores para la pose de la brida y la pinza. Un bloque completo contiene 24 comandos a 15 Hz.
- YAM tiene un punto de control bimanual independiente. Los pesos base necesitan estadísticas específicas del robot, cabezales recién inicializados y ajuste fino.

</aside>

Dos tazas blancas similares están sobre una mesa. Un brazo robótico debe recoger la más pequeña y colocarla boca abajo en una bandeja. Si el vídeo predicho ya muestra la pinza acercándose a la taza más grande, el experto en acciones puede ejecutar con precisión el movimiento equivocado. **La predicción de vídeo ayuda al control cuando la escena predicha coincide con la instrucción, la observación actual y las capacidades del robot.**

Este artículo sigue el informe técnico de Runway de noviembre de 2026. Los resultados experimentales utilizan los protocolos del informe; los detalles de integración siguen la rama principal de LeRobot, consultada el 1 de diciembre de 2026.

## Requisitos previos: cómo entra la predicción de vídeo en el bucle de control {#video-and-actions}

Un modelo de acción del mundo (WAM) aprende a predecir cómo cambiará una escena mientras aprende a controlar un robot. En Praxis-1, las imágenes, la instrucción y la pose actual condicionan ambas salidas. La rama de vídeo predice una representación comprimida de los próximos fotogramas, y la rama de acciones predice comandos para la pose del robot y la pinza durante el mismo intervalo.

A 15 Hz, un comando abarca unos 67 ms y 24 comandos abarcan 1,6 segundos. Predecir un bloque proporciona al robot una trayectoria corta que ejecutar. Los fotogramas capturados por la cámara mientras se mueve se convierten en entradas para la siguiente llamada. La sección 5 del informe describe cómo estas predicciones forman un bucle cerrado.

## Resumen del informe y guía de lectura {#reading-guide}

**Resumen del informe.** Runway parte de un modelo de vídeo general, lo adapta para predecir secuencias de agentes físicos a partir del historial observado y después añade un experto en acciones e interfaces específicas para cada robot. El informe evalúa el aprendizaje de vídeo y acciones en simulación, en hardware y entre distintas configuraciones robóticas. Un experimento sin conexión sustituye el vídeo futuro del modelo por fotogramas futuros reales para examinar cuánto cambia el error de acción.

**Nota de lectura.** La sección 2 explica qué características puede leer el experto en acciones. Las secciones 3–5 muestran de dónde procede su historial durante el entrenamiento y la ejecución. Las secciones 6, 8 y 10 abordan distintas cuestiones sobre el éxito de las tareas, la transferencia y las fuentes de error.

## Método principal: eliminación conjunta de ruido de vídeo y acciones {#architecture}

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/praxis-1/fig-01-architecture.png" alt="The video backbone supplies features to its video decoder and to eight cross-attention layers in the action expert" width="1500" height="909" loading="lazy" />
  <figcaption><strong>Modelo base de vídeo y experto en acciones.</strong> Captura de la figura 1 del informe técnico de Runway. Las conexiones punteadas alimentan ocho capas de atención cruzada. Muestran el flujo de información hacia delante, mientras que los gradientes de entrenamiento de la pérdida de acciones aún pueden actualizar el modelo base a través de esas conexiones.</figcaption>
</figure>

### Cómo utiliza el historial el modelo base de vídeo {#video-history}

Un VAE Wan2.2 congelado codifica las imágenes de las cámaras en representaciones latentes de vídeo. Un codificador Qwen3.5-2B congelado representa la instrucción. El codificador de condiciones del transformador de difusión procesa estas entradas y su decodificador de velocidad predice cómo actualizar el bloque de vídeo actual con ruido. El modelo base tiene unos 26.900 millones de parámetros, y el enrutamiento de mezcla de expertos activa unos 2.800 millones por token. El número de parámetros activos describe el cálculo realizado. Cargar el punto de control sigue requiriendo el modelo base completo.

En el preentrenamiento con vídeo general, los fotogramas pueden verse entre sí a lo largo del clip. Para el control de robots, la atención pasa a ser **causal por bloques**. El bloque actual con ruido puede atender a sus propios elementos y a bloques anteriores limpios. Aquí, limpio significa que el historial no tiene ruido de difusión añadido. El entrenamiento utiliza vídeo anterior real mediante alimentación forzada. El despliegue predeterminado utiliza fotogramas reales del bloque de ejecución anterior.

### Cómo lee el experto en acciones las características del vídeo predicho {#action-expert}

El experto en acciones tiene unos 314 millones de parámetros y 16 capas que alternan entre autoatención y atención cruzada. Ocho capas de atención cruzada leen distintas profundidades del codificador de vídeo, incluidos el historial y el bloque actual al que se está eliminando el ruido. Por ejemplo, el modelo puede precisar dónde aparecerán la taza y la pinza mientras perfecciona el movimiento numérico que lleva la pinza hasta allí. El experto lee características intermedias del vídeo durante el muestreo conjunto.

El entrenamiento combina con igual peso las dos pérdidas de velocidad del ajuste de flujo. Los niveles de ruido del vídeo y de las acciones se muestrean de forma independiente. Durante el despliegue, dos actualizaciones de Euler hacen avanzar ambas predicciones desde el ruido. La configuración DROID publicada utiliza una CFG de texto de 4 para el vídeo y de 1 para las acciones. La guía refuerza directamente la respuesta del vídeo a la instrucción y puede influir en las acciones a través de las características que estas leen.

## Cuatro etapas de entrenamiento, del vídeo general a un robot objetivo {#training}

| Etapa | Enfoque del entrenamiento | Qué se conserva para la siguiente etapa |
| --- | --- | --- |
| Preentrenamiento con vídeo general | Aprender conocimientos previos visuales y de movimiento a partir de vídeo y otras tareas de generación | Modelo base de vídeo inicializado |
| Entrenamiento intermedio con vídeo de agentes físicos | Predecir bloques a partir del historial en secuencias en primera persona de humanos y robots | Atención causal por bloques y objetivo de predicción de vídeo |
| Entrenamiento intermedio conjunto de vídeo y acciones | Añadir el experto en acciones y las proyecciones de entrada y salida para cada robot | Modelo base y experto en acciones compartidos, con aproximadamente un 30 % de tareas de entrenamiento solo con vídeo |
| Ajuste fino para el robot objetivo | Utilizar demostraciones del robot objetivo para adaptarse a la convención de control | Objetivos conjuntos de vídeo y acciones en el procedimiento DROID descrito |

El ajuste fino de DROID descrito por Runway utiliza unas 277 horas de demostraciones exitosas y 50.000 actualizaciones del optimizador. RT-1 se excluye del entrenamiento intermedio y, posteriormente, los autores realizan un ajuste fino con demostraciones de RT-1. La figura 6 compara puntos de control de una misma ejecución de entrenamiento intermedio. Un mayor entrenamiento tiende a mejorar los ajustes finos de RT-1, pero el tercer y el cuarto punto muestran que la mejora no es monótona.

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/praxis-1/fig-06-rt1-training-scale.png" alt="RT-1 success varies across five middle-training checkpoints and rises overall from 56.3 percent to 80 percent" width="735" height="605" loading="lazy" />
  <figcaption><strong>Cómputo de entrenamiento y transferencia a RT-1.</strong> Captura de la figura 6 del informe de Runway. Cada punto utiliza un ajuste fino de RT-1 de 30.000 pasos y 864 evaluaciones en cuatro tareas. Las barras representan intervalos de confianza del 95 %.</figcaption>
</figure>

## Ejecución en bucle cerrado y temporización de bloques {#inference}

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/praxis-1/fig-07-inference-chunk.png" alt="Each call starts from real observations, predicts video and actions, and uses new camera feedback for the following call" width="1500" height="450" loading="lazy" />
  <figcaption><strong>Ejecución predeterminada, un bloque a la vez.</strong> Captura de la figura 7 del informe de Runway. El azul indica los fotogramas reales disponibles como contexto. El magenta indica el vídeo y las acciones que se van a predecir. El bloque azul de la siguiente llamada procede de los fotogramas capturados durante la ejecución.</figcaption>
</figure>

1. Utiliza la pose actual, la tarea y el contexto real de la cámara para predecir un nuevo fragmento de vídeo y acciones.
2. En el modo predeterminado, ejecuta el fragmento completo mientras sigue recopilando fotogramas de la cámara.
3. Actualiza el contexto con los fotogramas capturados durante la ejecución. El primer fragmento de una ventana de contexto tiene 21 comandos reales y los fragmentos posteriores tienen 24.

La sección 5 informa de una mediana de tiempo del servidor DROID por llamada en una H100 de **522 ms** en modo predeterminado y **124 ms** con RTC nativo y optimizaciones de transmisión. Esos son tiempos del servidor. El robot consume comandos a 15 Hz. RTC solapa la nueva predicción con las acciones restantes del fragmento actual, lo que reduce el tiempo de inactividad entre bloques. En una tarea de embolsado con YAM, la mediana del tiempo hasta el éxito baja de **15,2 s** a **9,1 s**, mientras que el número de éxitos cambia de **28/30** a **24/30**. Ambos resultados importan al elegir un modo de ejecución.

## Experimentos: éxito, transferencia y fuentes de error {#experiments}

### Tres entornos de evaluación {#evaluation-settings}

| Evaluación | Resultado informado por Runway | Cómo interpretarlo |
| --- | --- | --- |
| Simulación RoboLab-120 | Ajuste fino de DROID: 555/1.200, informado como 46,2 % | 120 tareas de mesa con 10 pruebas cada una, utilizando la versión de evaluación del informe |
| Hardware Franka FR3 | Praxis-1 88/100, FLUX 3 Action 80/100 | Misma configuración y 10 pruebas en cada una de las 10 tareas con un solo objeto |
| RT-1 en SimplerEnv | Praxis-1 80,0 %, RT-1 publicado 52,4 % | Praxis-1 se ajusta con RT-1 y se evalúa en la cuadrícula de correspondencia visual |

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/praxis-1/fig-10-real-robot-results.png" alt="Per-task hardware success for Praxis-1 and FLUX 3 Action on ten Franka tasks" width="735" height="552" loading="lazy" />
  <figcaption><strong>Comparación en hardware Franka.</strong> Captura de la figura 10 del informe de Runway. Cada tarea tiene 10 intentos, por lo que la diferencia entre el 60 % y el 70 % en una tarea es un episodio exitoso.</figcaption>
</figure>

El informe también muestra hardware SO-101 tras un ajuste fino con unas 1.070 horas de datos de entrenamiento de la comunidad. Genera cinco desplazamientos articulares y un comando para la pinza. El repositorio nativo de Runway proporciona un punto de control SO-101. Esa convención de espacio articular difiere de la interfaz cartesiana de LeRobot Praxis DROID, por lo que el punto de control y el cliente de ejecución deben corresponder al robot.

### ¿Cuánto error de acción queda si se conoce el futuro real? {#oracle-video}

Los autores miden el error de posición predicho del efector final en 32 ventanas DROID reservadas para evaluación. En la condición de despliegue, el modelo muestrea su propio vídeo y sus propias acciones. En la condición de oráculo, lee vídeo futuro real al nivel de ruido del muestreador y muestrea acciones. La figura 15 muestra que el error medio de posición baja de **5,71 cm** a **1,14 cm**. La calidad del vídeo futuro afecta considerablemente a la predicción de acciones en esta configuración sin conexión.

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/praxis-1/fig-15-oracle-action-error.png" alt="Mean position error is 1.14 centimeters using the true future, compared with 5.71 centimeters from the model's predicted future" width="930" height="637" loading="lazy" />
  <figcaption><strong>Futuro real frente a futuro predicho.</strong> Captura de la figura 15 del informe de Runway. Las barras de error muestran un error estándar. El futuro real se proporciona únicamente para la comparación sin conexión. La ejecución en bucle cerrado utiliza cámaras para observar eventos que ya han ocurrido.</figcaption>
</figure>

El error de posición debe interpretarse junto con el éxito de la tarea. La demostración grabada es una solución posible. A la inversa, una trayectoria fluida puede fallar si el vídeo predicho ha seleccionado el objeto equivocado.

## Integración con LeRobot y alcance de la reproducción {#lerobot-integration}

Instala las dependencias de la política en una copia local del código fuente de LeRobot. La evaluación oficial de DROID utiliza una GPU de 80 GB y los pesos del modelo ocupan unos 54 GB. Comprueba las versiones de PyTorch y CUDA y el motor de atención con la guía oficial.

```bash
pip install -e ".[praxis,dataset]"
```

| Punto de control | Uso compatible | Qué comprobar |
| --- | --- | --- |
| `runwayml/praxis-1-droid-lerobot` | Inferencia con Franka de un solo brazo y punto de partida para el ajuste fino de un solo brazo | Cámaras exterior y de muñeca, convención de pose DROID, temporización a 15 Hz |
| `runwayml/praxis-1-yam-lerobot` | Inferencia bimanual con YAM | Cámara de escena y dos cámaras de muñeca, orden de los brazos, poses bimanuales |
| `runwayml/praxis-1-base-lerobot` | Punto de partida para una nueva configuración de un solo brazo | Ejecuta `compute_norm_stats.py` para obtener las estadísticas e `init_heads.py` para inicializar las cabezas específicas de la configuración |

**Representaciones del modelo y de los comandos.** Los datos DROID de LeRobot contienen siete valores por cada objetivo absoluto de la brida: posición, ángulos de Euler y pinza. El modelo utiliza diez valores de acción internos: posición relativa, una representación de rotación 6D y pinza. Los procesadores y la política gestionan las conversiones. Un ajuste fino con un conjunto de datos que tenga columnas articulares y cartesianas debe asignar las características cartesianas a las claves de estado y acción y cambiar el nombre de las claves de cámara según sea necesario. La receta DROID documentada filtra las instrucciones válidas y muestrea 93 fotogramas consecutivos de episodios suficientemente largos.

**Proporciona observaciones en cada ciclo de control.** La configuración DROID predeterminada utiliza `n_obs_steps=1`, mientras que la política conserva internamente las últimas 25 observaciones. Llama a `select_action` con la observación actual en cada ciclo de 15 Hz, incluidos los ciclos con acciones en cola. Establecer `n_action_steps` por debajo de 24 cambia el comportamiento del contexto al iniciar una nueva ventana para cada fragmento.

**Simulación y despliegue.** La política DROID publicada alcanza 54/56 en H100 en la comparación `droid_guard` de la documentación de LeRobot. Esa suite utiliza el entorno externo `praxis-sim` y difiere de RoboLab-120. Para ejecutar la evaluación nativa, utiliza una copia local de Runway con sus dependencias del simulador y los pesos originales de DROID instalados:

```bash
MUJOCO_GL=egl python scripts/run_sim_eval.py \
  --suite droid_guard \
  --checkpoint checkpoints/praxis-1-droid \
  --out outputs/eval/droid_guard
```

El adaptador principal de LeRobot admite inferencia dentro del proceso y actualmente ofrece entrenamiento de un solo brazo. El ejecutor genérico de políticas remotas no admite el historial de observaciones que requiere Praxis. Las optimizaciones de RTC y transmisión del informe se refieren al servidor nativo de Runway.

## Conclusiones y limitaciones {#takeaways}

Praxis-1 permite que un experto en acciones lea el futuro que toma forma dentro de un modelo de vídeo y luego actualiza su contexto con información real después de cada fragmento de acciones. El informe muestra la transferencia del aprendizaje general de vídeo a hardware específico y lo que ocurre cuando el modelo de vídeo elige el objetivo equivocado. Evalúa por separado el error de posición sin conexión, el éxito en bucle cerrado y la latencia del servidor, prestando especial atención a objetos similares, instrucciones imprecisas y tareas largas que requieren seguimiento del progreso.

</div>
