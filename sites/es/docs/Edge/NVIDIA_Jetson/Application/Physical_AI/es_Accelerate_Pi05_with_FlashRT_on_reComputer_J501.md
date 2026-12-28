---
description: "Explora la inferencia de pi0.5 en reComputer J501: unos 12 Hz con caché de fotogramas FlashRT INT8 en la referencia original de Orin, junto con 5.80 Hz BF16 medidos localmente en JetPack 7.2 y comparaciones con los flujos optimizados de PKU."
title: Acelera pi0.5 con FlashRT en reComputer J501
keywords:
  - reComputer J501
  - Jetson AGX Orin
  - JetPack 7.2
  - FlashRT
  - pi0.5
  - Jetson-Pi
  - IA física
image: https://files.seeedstudio.com/wiki/other/faster-pi-0.5-cover.png
slug: /accelerate_pi05_flashrt_recomputer_j501
last_update:
  date: 12/14/2026
  author: Dayu
createdAt: '2026-12-12'
updatedAt: '2026-12-12'
---

# Acelera π0.5 con FlashRT en reComputer J501

![pi0.5 más rápido en reComputer J501 con FlashRT](https://files.seeedstudio.com/wiki/other/faster-pi-0.5-cover.png)

Ejecutar un modelo de visión, lenguaje y acción en el robot convierte la latencia de inferencia en una limitación práctica: cada nuevo bloque de acciones debe llegar mientras la escena siga siendo relevante. Esta guía implementa **π0.5 en reComputer J501 con JetPack 7.2**, basándose en el **proyecto Jetson-Pi** de la Universidad de Pekín y utilizando **FlashRT** como motor de inferencia.

La configuración de mayor rendimiento tratada aquí es **FlashRT INT8 con caché de prefijos entre fotogramas, con aproximadamente 12 llamadas al modelo por segundo** en la referencia original de AGX Orin. Frente a los resultados de Orin publicados por PKU, esto supone aproximadamente **4.49 veces el rendimiento de su flujo optimizado de 374.5 ms**, o **3.25 veces el de su resultado más reciente de 271.1 ms, ajustado con caché temporal y GEMM**. Estas proporciones comparan resultados publicados por separado; la configuración con caché reutiliza información visual en llamadas alternas.

La guía cubre dos opciones complementarias: **aproximadamente 12 Hz en INT8 con `cache_frames=2` según la referencia original**, y **5.80 Hz en BF16 con `cache_frames=1` medidos localmente en AGX Orin 64GB / JetPack 7.2**. Esta última alcanza **172.39 ms P50** con los pesos de la tarea reparados y un prefijo visual nuevo en cada llamada. Una ejecución local anterior en INT8 sin reutilización entre fotogramas alcanzó **126.8 ms P50**, o **7.89 Hz**. El modo de 12 Hz aún no se ha reproducido en esta configuración de JetPack 7.2; los 172.39 ms describen el punto de funcionamiento BF16 validado, no la configuración más rápida citada.

La implementación está dirigida a las **familias reComputer J501 Classic, Robotics y Mini**, disponibles con módulos **Jetson AGX Orin de 32GB o 64GB**. Elige la carcasa y las interfaces que se adapten a tu robot; los resultados medidos a continuación corresponden al dispositivo de 64GB y no garantizan el mismo rendimiento ni que el modelo quepa en la memoria de los modelos de 32GB.

<div class="table-center">
  <table class="table-nobg">
    <thead>
      <tr class="table-trnobg">
        <th class="table-trnobg">reComputer Classic J501</th>
        <th class="table-trnobg">reComputer Robotics J501</th>
        <th class="table-trnobg">reComputer Mini J501</th>
      </tr>
    </thead>
    <tbody>
      <tr class="table-trnobg">
        <td class="table-trnobg"><img alt="reComputer Classic J501" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/100006184-gallery_img_1.jpg" style={{width:260, height:'auto'}} /></td>
        <td class="table-trnobg"><img alt="reComputer Robotics J501" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/hardware_overview.png.jpg" style={{width:260, height:'auto'}} /></td>
        <td class="table-trnobg"><img alt="reComputer Mini J501" src="https://files.seeedstudio.com/wiki/recomputer_mini_j501_wifi_module_installation/reComputer-Mini-J501_WiFi_installation_picture_08.png" style={{width:260, height:'auto'}} /></td>
      </tr>
      <tr class="table-trnobg">
        <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Classic-J5012-p-6881.html" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={'4'}>Compra uno 🖱️</font></span></strong></a></div></td>
        <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Robotics-J5012-with-GMSL-extension-board-p-6682.html" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={'4'}>Compra uno 🖱️</font></span></strong></a></div></td>
        <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Mini-J5012-with-GMSL-Extension-p-6878.html" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={'4'}>Compra uno 🖱️</font></span></strong></a></div></td>
      </tr>
    </tbody>
  </table>
</div>

El código fuente, los scripts de implementación, las entradas de ejemplo y los registros de las pruebas de rendimiento están disponibles en [Jetson-pi0.5_faster](https://github.com/jjjadand/Jetson-pi0.5_faster). Puedes reproducir la inferencia del modelo sin conectar un robot y después utilizar el adaptador opcional de reBot para una implementación física.

## De Jetson-Pi a un flujo de FlashRT

[Jetson-Pi](https://github.com/PKU-SEC-Lab/Jetson-Pi), que ahora redirige a **EagleVLA**, y su [entorno de ejecución EagleVLA-Edge](https://github.com/PKU-SEC-Lab/EagleVLA-Edge) demuestran la inferencia VLA a bordo y el valor de la reutilización de grafos, los búferes intermedios residentes en la GPU y la optimización del experto en acciones. Proporcionan el proyecto de referencia y el contexto de rendimiento publicado para este trabajo.

Nuestra implementación medida utiliza la **interfaz nativa de PyTorch/CUDA de FlashRT para SM87**, que carga directamente un punto de control safetensors convertido. EagleVLA-Edge también ofrece un proveedor GGUF al que se puede llamar mediante FlashRT, pero la prueba de rendimiento aquí utiliza la interfaz nativa. El algoritmo de control asíncrono de EagleVLA no forma parte del bucle síncrono de bloques de acciones de esta implementación.

**Opción BF16: 5.80 Hz medidos localmente.** Cada llamada procesa las imágenes actuales y actualiza el prefijo visual.

![Ruta técnica de FlashRT BF16 con codificación visual nueva: 172.39 ms P50 y 5.80 Hz medidos localmente](https://files.seeedstudio.com/wiki/other/technical-route-5.8hz.png)

**Opción INT8 con caché de fotogramas: aproximadamente 12 Hz en la referencia original.** Las llamadas completas se alternan con llamadas que reutilizan el prefijo visual anterior; este rendimiento no se ha reproducido localmente en JetPack 7.2.

![Ruta técnica de FlashRT INT8 con reutilización del prefijo visual entre fotogramas: aproximadamente 12 Hz en la referencia original](https://files.seeedstudio.com/wiki/other/technical-route-12hz.png)

Dos vistas RGB y una instrucción en lenguaje natural forman la entrada del modelo. SigLIP codifica las imágenes frontal y de la muñeca, PaliGemma construye el prefijo de visión y lenguaje, y el experto en acciones realiza diez pasos de correspondencia de flujo para predecir un bloque de acciones. En la tarea Orange Rack demostrada, cada bloque contiene diez acciones para seis articulaciones del brazo y una pinza.

FlashRT reduce la sobrecarga mediante núcleos CUDA especializados, operaciones fusionadas, búferes persistentes en la GPU y **reproducción de CUDA Graph**. El prefijo de visión y lenguaje se reutiliza durante los diez pasos de eliminación de ruido. Las dos opciones difieren en lo que ocurre entre llamadas al modelo: **BF16 con `cache_frames=1`** vuelve a calcular ese prefijo a partir de las imágenes actuales cada vez, mientras que **INT8 con `cache_frames=2`** alterna una llamada de inferencia completa con una llamada al decodificador que utiliza el prefijo anterior. Ambas conservan **27 capas visuales**, **`vision_pool_factor=1`** y **10 pasos de eliminación de ruido**; la opción con caché reduce la frecuencia de ejecución de la codificación visual, en lugar de reducir su profundidad.

AGX Orin utiliza la arquitectura Ampere **SM87** y no dispone de Tensor Cores FP8 nativos. FlashRT ofrece opciones **BF16 e INT8** en esta arquitectura. BF16 es la opción predeterminada para el adaptador de tareas suministrado porque el punto de control reparado se comprobó frente al modelo original. INT8 proporciona los puntos de funcionamiento de mayor rendimiento de esta guía, incluido el modo con caché de aproximadamente 12 Hz. Las pruebas anteriores de INT8 utilizaron los pesos de la tarea vigentes en ese momento y mostraron desviaciones considerables en las acciones; aún está pendiente una validación equivalente de INT8 con los pesos reparados.

La conversión del punto de control es igualmente importante. El conversor suministrado corrige la fusión LoRA de la proyección de salida de atención: la operación original de dos etapas suma entre las cabezas de atención, lo que requiere `W[n] + A[n] @ sum_m(B[m])`. Una fusión cabeza por cabeza `A[n] @ B[n]` omite las contribuciones entre cabezas. La reparación de las 36 proyecciones afectadas redujo la diferencia máxima de acción entre HF FP32 convertido y JAX FP32 original a **0.001602°** con la entrada y la semilla registradas. FlashRT BF16 frente a JAX BF16 original presentó diferencias máximas de **0.299° / 0.406° / 0.615°** para tres semillas de ruido registradas. Estas comprobaciones establecen la coherencia de la conversión para esas entradas, no una tasa de éxito de la tarea.

## Prepara el J501 y ejecuta la inferencia

Comienza con la [imagen de JetPack adecuada para tu reComputer](/es/flash/jetpack_to_selected_product/). El dispositivo probado tenía el siguiente entorno:

| Componente | Configuración verificada |
| --- | --- |
| Módulo | Jetson AGX Orin 64GB, SM87 |
| JetPack / Jetson Linux | 7.2-b187 / L4T 39.2.0 |
| Sistema operativo / Python | Ubuntu 24.04.4 / Python 3.12.3 |
| Kit de herramientas CUDA del sistema | 13.2.78 |
| PyTorch | 2.8.0, compilado con CUDA 12.9 |
| FlashRT | Revisión `66df522c`, más el parche local publicado |
| CUTLASS | 4.4.2 |
| Modo de energía / regulador de CPU | MAXN / schedutil |

El kit de herramientas CUDA del sistema y la versión de CUDA de PyTorch se indican por separado de forma intencionada. El entorno de trabajo proporciona bibliotecas de ejecución CUDA 12 para PyTorch junto con el kit de herramientas CUDA 13 del sistema. El script de entorno del repositorio configura las rutas de sus bibliotecas. Invocar el ejecutable de Python sin esas rutas puede producir un error por falta de `libcudart.so.12`.

Clona los recursos y prepara el árbol de código fuente fijado a una versión:

```bash
git clone --recurse-submodules https://github.com/jjjadand/Jetson-pi0.5_faster.git
cd Jetson-pi0.5_faster
bash scripts/prepare_source.sh
```

En un sistema aarch64 con Python 3.12 y el kit de herramientas CUDA de JetPack instalado, prepara el entorno:

```bash
sudo apt-get update
sudo apt-get install -y python3-venv python3-dev build-essential cmake git curl
python3 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip setuptools wheel
python -m pip install -r environment/torch-requirement.txt
python -m pip install -r environment/runtime-requirements.txt
source scripts/env.sh

python -c 'import torch; print(torch.__version__, torch.version.cuda); print(torch.cuda.get_device_properties(0))'
bash scripts/build_orin.sh
```

El requisito de PyTorch apunta al wheel público exacto para aarch64 cuyo SHA-256 coincide con la instalación probada. El script de compilación selecciona **`GPU_ARCH=87`**, utiliza CUTLASS 4.4.2 y compila los kernels de atención BF16 con el intérprete de Python activo. También descarga el tokenizador de PaliGemma desde su servidor de origen. Se verificaron el dispositivo y el entorno de ejecución existentes; no se repitió una instalación limpia completa de todas las dependencias para este artículo. Consulta las [notas del entorno](https://github.com/jjjadand/Jetson-pi0.5_faster/blob/main/docs/environment.md) del repositorio para conocer el inventario de paquetes y los detalles de compilación.

Prepara un directorio de punto de control π0.5 compatible con FlashRT que contenga `model.safetensors`, `config.json` y el archivo `norm_stats.json` correspondiente. El repositorio incluye los scripts corregidos de conversión de OpenPI LoRA y los metadatos de Orange Rack. **El archivo de pesos específico de la tarea, de aproximadamente 13 GB, y el conjunto de datos de entrenamiento original no están incluidos en GitHub**, por lo que reproducir exactamente el resultado de esta tarea requiere esos pesos. La [guía de preparación del modelo](https://github.com/jjjadand/Jetson-pi0.5_faster/blob/main/docs/models.md) registra sus hashes y explica cómo convertir tu propio punto de control compatible. No se puede pasar directamente un archivo GGUF de EagleVLA a esta interfaz nativa de safetensors.

Una vez que el punto de control esté listo, selecciona la configuración de funcionamiento: el siguiente comando reproduce la **ruta BF16 de 5.80 Hz** utilizando imágenes guardadas. La **ruta INT8/caché de aproximadamente 12 Hz** utiliza el comando independiente de la sección de rendimiento, con ajustes explícitos de precisión y `--cache-frames 2`. Inicia la prueba de rendimiento con imágenes guardadas mediante:

```bash
source .venv/bin/activate
source scripts/env.sh
export CHECKPOINT=/absolute/path/to/your/pi05_checkpoint
bash scripts/run_benchmark.sh
```

Este comando utiliza las imágenes frontal y de muñeca incluidas, ejecuta ocho llamadas de calentamiento del modelo, mide quince llamadas y guarda las latencias individuales en `results/local-benchmark.json`. No se conecta a cámaras ni a dispositivos CAN. La prueba establece explícitamente **`chunk_size=10`**, **10 pasos de eliminación de ruido**, **BF16**, **CUDA Graph** y **`cache_frames=1`**. Esto es importante porque los metadatos de conversión conservados contienen valores predeterminados de 50 acciones. Para otro modelo, asegúrate también de que coincidan su convención de instrucciones y estado y su horizonte de acciones antes de comparar los resultados.

![Imágenes reales guardadas de las cámaras frontal y de muñeca para la tarea Orange Rack](https://files.seeedstudio.com/wiki/other/camera-inputs.png)

## Rendimiento y configuración de mayor tasa de procesamiento

Las siguientes configuraciones mantienen **dos vistas de cámara, las 27 capas visuales, un factor de agrupación de 1 y 10 pasos de eliminación de ruido**. Se diferencian en la precisión numérica y en si el prefijo visual se actualiza en cada llamada.

| Configuración | Latencia | Tasa de llamadas al modelo | Evidencia |
| --- | --- | --- | --- |
| **INT8 + reutilización del prefijo entre fotogramas, `cache_frames=2`** | **Aproximadamente 127 ms completa / 39 ms en caché** | **Aproximadamente 12 Hz** | Mayor tasa de procesamiento entre las configuraciones citadas; referencia de Orin del proyecto original FlashRT, no una repetición local con JetPack 7.2 |
| INT8, prefijo nuevo en cada llamada, `cache_frames=1` | 124 ms P50 | Aproximadamente 8 Hz | Referencia de Orin del proyecto original FlashRT |
| INT8, prefijo nuevo en cada llamada, `cache_frames=1` | **126.8 ms P50 / 136.5 ms P95** | **7.89 Hz**, inverso de P50 | Registro histórico local, 9 de noviembre de 2026; punto de control vigente en ese momento, imágenes aleatorias, 8 llamadas de calentamiento / 15 llamadas cronometradas |
| BF16, prefijo nuevo en cada llamada, `cache_frames=1` | **172.39 ms P50 / 172.85 ms P95** | **5.80 Hz**, inverso de P50 | Repetición local con pesos de la tarea reparados, 14 de diciembre de 2026 |

**Cómo funciona el modo más rápido.** INT8 W8A8 acelera las operaciones matriciales compatibles en los Tensor Cores SM87 de Orin. Con `cache_frames=2`, una llamada calcula el prefijo visual-lingüístico y la siguiente lo reutiliza mientras ejecuta el decodificador de acciones. Esto reduce el trabajo del codificador, pero la segunda predicción utiliza información visual de la llamada completa anterior. No proporciona doce observaciones de cámara recién codificadas por segundo.

La [guía de despliegue de FlashRT en Orin](https://github.com/flashrt-project/FlashRT/blob/66df522cf0fb04a47972f4420e22651f592689c5/docs/deployment_orin.md) fijada a una versión indica **12.2 Hz**. Sus tiempos redondeados para llamadas completas y en caché implican `2 × 1000 / (127 + 39) ≈ 12.05 Hz`, por lo que este artículo utiliza **aproximadamente 12 Hz**. El valor de 39 ms describe la llamada en caché, no una inferencia completa con imágenes nuevas. Esa guía del proyecto original indica JetPack 6.x / CUDA 12.6 como entorno probado; el resultado con caché no se ha reproducido aquí en la configuración local con JetPack 7.2.

**Evalúa el modo de mayor tasa de procesamiento.** Después de compilar el repositorio de recursos como se describió anteriormente, ejecuta la prueba de rendimiento independiente del proyecto original sin conectar un robot. Establece `CHECKPOINT` en un modelo compatible y, a continuación, sustituye explícitamente los valores predeterminados de BF16 de `scripts/env.sh`:

```bash
source .venv/bin/activate
source scripts/env.sh
export CHECKPOINT=/absolute/path/to/your/pi05_checkpoint

export FVK_PI05_RTX_FORCE_BF16=0
export FVK_PI05_RTX_FORCE_INT8=1
export FVK_PI05_RTX_INT8_ENCODER_ONLY=0
export FVK_PI05_RTX_INT8_DECODER_ONLY=0

python work/FlashRT/examples/orin/bench_pi05.py \
  --checkpoint "$CHECKPOINT" \
  --num-views 2 --pool 1 --layers 27 --steps 10 \
  --cache-frames 2 --warmup 8 --reps 100
```

CUDA Graph está habilitado de forma predeterminada. Este script del proyecto original utiliza imágenes sintéticas y el tamaño predeterminado de bloque de acciones de su interfaz; es una prueba independiente del controlador de imágenes guardadas que establece explícitamente `chunk_size=10`. Comprueba la forma de las acciones mostrada y asegúrate de que coincida con el horizonte previsto del punto de control antes de interpretar el resultado. Utiliza `--cache-frames 1` para la ejecución INT8 correspondiente con un prefijo nuevo en cada llamada. Ejecuta `source scripts/env.sh` de nuevo para restaurar los valores predeterminados de BF16 del repositorio.

Para llamadas alternas completas y en caché, mide la tasa de procesamiento agregada como **el número de llamadas cronometradas dividido por su tiempo total transcurrido**. El script del proyecto original muestra una frecuencia calculada como el inverso de P50, que no es una medida fiable de la tasa de procesamiento agregada para esta distribución de latencia de dos modos. Además, llamar a `set_prompt()` antes de cada inferencia reinicia el contador de caché de prefijos en el adaptador registrado, por lo que cambiar únicamente su ajuste `cache_frames` no reproduce automáticamente en el bucle del robot la ventaja de la caché observada en la prueba independiente.

**Precisión y validación de la tarea.** Las pruebas históricas de INT8 con los pesos de Orange Rack vigentes en ese momento produjeron diferencias máximas en las acciones de aproximadamente **26.9°–39.6°** con respecto al modelo de referencia. El punto de control reparado no se ha sometido a una comprobación equivalente de paridad INT8. La puntuación de coseno de 0.991 de la ruta con caché del proyecto original se aplica a su propia secuencia de prueba y no demuestra la corrección para esta tarea. BF16 sigue siendo la ruta de despliegue de la tarea cuya precisión numérica se ha comprobado; INT8 y la reutilización entre fotogramas son configuraciones de rendimiento que deben evaluarse frente a acciones de referencia correspondientes y escenas representativas antes de la ejecución física.

**Tasa de procesamiento de las tres configuraciones de FlashRT.** La siguiente comparación incluye la referencia INT8 con caché, el resultado histórico de INT8 sin caché y la repetición más reciente de BF16, junto con los flujos de procesamiento básico y optimizado de PKU. Para las mediciones de un solo modo, los Hz son el inverso de la latencia P50; para el modo alterno con caché, representan la tasa agregada de llamadas al modelo indicada.

![Comparación de la tasa de procesamiento de políticas en Orin, incluidos aproximadamente 12 Hz con INT8 en caché, 7.89 Hz del resultado histórico de INT8, 5.80 Hz medidos con BF16 y las referencias optimizadas de PKU](https://files.seeedstudio.com/wiki/other/latency-comparison.png)

| Implementación en Orin | Base temporal | Llamadas al modelo/s | Fuente de datos |
| --- | --- | ---: | --- |
| π0.5 básico | 1420.8 ms P50 | 0.70 | Referencia publicada de PKU EagleVLA-Edge |
| Reutilización de grafos, búferes de GPU/KV y desenrollado | 374.5 ms P50 | 2.67 | Etapa optimizada anterior de la tabla de PKU |
| Caché temporal adicional y ajuste de GEMM | 271.1 ms P50 | 3.69 | Resultado actualizado de PKU, comprobado el 14 de diciembre de 2026 |
| FlashRT BF16, prefijo nuevo, pesos de la tarea reparados | 172.39 ms P50 | **5.80** | Repetición local, 14 de diciembre de 2026 |
| FlashRT INT8, prefijo nuevo, pesos vigentes en ese momento | 126.8 ms P50 | **7.89** | Ejecución histórica local, 9 de noviembre de 2026 |
| **FlashRT INT8, llamadas alternas completas y en caché** | **Aproximadamente 127 / 39 ms; aproximadamente 83 ms amortizados por llamada** | **Aproximadamente 12** | **Referencia de Orin del proyecto original FlashRT; no es una repetición local con JetPack 7.2** |

**Comparación con el flujo de procesamiento optimizado de PKU.** A aproximadamente 12 Hz, INT8 con caché alcanza **4.49×** la tasa calculada como inverso de P50 de la implementación de PKU de **374.5 ms** con grafos, búferes, KV y desenrollado, y **3.25×** la de su implementación más reciente de **271.1 ms** con caché temporal y ajuste de GEMM. La relación de **17.05×** se aplica únicamente a la **implementación básica de 1420.8 ms** de PKU. No es una aceleración medida frente a una prueba oficial de Physical Intelligence OpenPI en Orin.

| Referencia de PKU en Orin | Tasa de referencia, inverso de P50 | BF16 local a 5.80 Hz / referencia | INT8 con caché del proyecto original a ~12 Hz / referencia |
| --- | ---: | ---: | ---: |
| Básica, 1420.8 ms | 0.70 Hz | 8.24× | **17.05×** |
| Flujo de procesamiento optimizado, 374.5 ms | 2.67 Hz | 2.17× | **4.49×** |
| Ajuste adicional de caché temporal/GEMM, 271.1 ms | 3.69 Hz | 1.57× | **3.25×** |

Las relaciones utilizan las tasas de referencia sin redondear y 12 Hz para el modo con caché. Los puntos de control, los horizontes de acciones, las versiones del entorno de ejecución, la configuración del sistema y las condiciones de alimentación no se mantuvieron constantes entre las fuentes. En particular, **83 ms es un tiempo amortizado entre dos tipos de llamada diferentes, no una latencia P50 con fotogramas nuevos**. Los valores de referencia externos proceden de la [tabla de rendimiento del entorno de ejecución de PKU](https://github.com/PKU-SEC-Lab/EagleVLA-Edge#performance-on-rtx-4090-jetson-orin-and-thor).

**Cómo interpretar los perfiles de tiempos.** El panel izquierdo de abajo contiene las quince muestras reales de BF16 obtenidas localmente. El panel derecho ilustra un ciclo de llamadas completas y en caché utilizando los tiempos redondeados publicados por FlashRT: **127 ms + 39 ms = 166 ms para dos predicciones**, equivalentes a **aproximadamente 12 Hz** en ciclos repetidos. Es un esquema de tiempos, no un registro de INT8 medido localmente. Todavía no hay una serie de muestras locales del modo con caché ni un valor P95 que representar.

![Perfiles de tiempo: quince muestras locales reales de BF16 a 5,80 Hz junto al ciclo completo/en caché de INT8 del proyecto original, que ilustra aproximadamente 12 Hz](https://files.seeedstudio.com/wiki/other/latency-samples.png)

La prueba local de BF16 utilizó el punto de control reparado de Orange Rack y el par de entradas guardado anteriormente el **14 de diciembre de 2026**. Se midió el tiempo real de inferencia del modelo, incluida la materialización de las acciones devueltas, después de la inicialización y el calentamiento.

| Detalle de tiempo | BF16 local, prefijo nuevo | INT8 del proyecto original, reutilización alterna del prefijo |
| --- | --- | --- |
| Latencia por llamada | **172,39 ms P50 / 172,85 ms P95** | **Aproximadamente 127 ms completo / 39 ms en caché**; sin P50/P95 local |
| Frecuencia | **5,80 Hz**, inverso del P50 local | **Aproximadamente 12 Hz**, llamadas agregadas al modelo |
| Actualización del prefijo visual | En cada llamada | Cada dos llamadas; aproximadamente 6 actualizaciones/s a 12 llamadas/s |
| Registro de medición | 8 calentamientos / 15 llamadas medidas; mínimo de 172,20 ms | Resumen del proyecto original; sin serie local de tiempos en caché |
| Horizonte de salida | **10 × 7 acciones** explícitas | Valor predeterminado de la interfaz del proyecto original; comprueba la forma antes de comparar |

Las [muestras BF16 sin procesar](https://github.com/jjjadand/Jetson-pi0.5_faster/blob/main/results/bf16_20261214.json) y el [resultado BF16 anterior](https://github.com/jjjadand/Jetson-pi0.5_faster/blob/main/results/fixed_benchmark_20261114.json) se conservan en el repositorio de recursos. La ejecución anterior con pesos reparados registró un P50 de 192,42 ms; la diferencia con la ejecución más reciente de 172,39 ms no se atribuye a una sola optimización.

La captura de cámara, la comunicación CAN, la ejecución de acciones y el arranque del modelo quedan fuera de estas cifras de tiempo del modelo. **Ni 5,80 Hz ni aproximadamente 12 Hz representan una frecuencia de comandos del motor ni los FPS de la cámara.** Cada llamada al modelo produce un bloque de acciones que el controlador ejecuta a lo largo del tiempo; la ruta con caché también reutiliza el prefijo visual anterior en llamadas alternas. Una ejecución anterior del robot envió 292 acciones en 20,04 segundos, aproximadamente 14,57 Hz, aunque su configuración de ejecución de bloques era de 20 Hz. Estos registros no miden la energía por acción ni el éxito de la tarea, y quince muestras locales no caracterizan los casos poco frecuentes de latencia extrema.

## Conecta la política a un robot

El adaptador Orange Rack incluido muestra una integración con reBot B601-RS mediante la **ruta BF16 con prefijo nuevo**. La prueba de rendimiento INT8 con caché de aproximadamente 12 Hz es un punto de funcionamiento independiente: el bucle del robot registrado restablece la caché con `set_prompt()` en cada iteración, por lo que esa frecuencia de prueba no es un resultado establecido del bucle físico. Los fotogramas RGB en directo de las cámaras frontal y de muñeca se preprocesan al tamaño de entrada del modelo; el controlador lee los ángulos físicos de las articulaciones, predice un bloque, lo decodifica según las convenciones utilizadas durante el entrenamiento y envía objetivos mediante el SDK de motores MIT a través de CAN.

Para este punto de control, las primeras seis salidas del modelo son incrementos en el espacio de comandos relativos a la **pose física de los codificadores capturada en el momento de la inferencia**, mientras que la salida de la pinza es absoluta. Cada acción del bloque utiliza esa misma pose fija como origen. Añadir cada incremento a la pose articular ya actualizada acumularía un movimiento no deseado. La política se entrenó con una instrucción de texto que solo describía la tarea, por lo que el despliegue no introduce tokens de estado que estaban ausentes durante el entrenamiento.

Después de instalar las dependencias opcionales del robot y comprobar la configuración de las cámaras y CAN, utiliza la comprobación previa de solo lectura del repositorio:

```bash
python -m pip install motorbridge==0.5.6 PyYAML
export CHECKPOINT=/path/to/hf_orange_rack_640_fresh_20261102_lora_headfix_20261114
export REBOT_CONFIG="$PWD/robot/rebot_control/config/rebotarm_rs.yaml"
export FRONT_DEVICE=/dev/video0
export WRIST_DEVICE=/dev/video2
bash scripts/run_preflight.sh
```

La comprobación previa lee las cámaras y los codificadores, comprueba el primer bloque predicho y guarda su salida de diagnóstico sin habilitar los motores ni enviar objetivos de movimiento. El adaptador completo conserva las comprobaciones de arranque y la confirmación explícita del movimiento. La envolvente estadística de acciones registrada es específica de la tarea y no sustituye la comprobación de colisiones de la trayectoria; que el primer bloque supere la comprobación tampoco garantiza el éxito de la tarea. Sigue las [notas de integración del robot](https://github.com/jjjadand/Jetson-pi0.5_faster/blob/main/docs/robot-integration.md) antes de pasar de la inferencia a la ejecución física.

El proyecto se basa en [OpenPI de Physical Intelligence](https://github.com/Physical-Intelligence/openpi), [PKU Jetson-Pi / EagleVLA](https://github.com/PKU-SEC-Lab/EagleVLA), [EagleVLA-Edge](https://github.com/PKU-SEC-Lab/EagleVLA-Edge) y [FlashRT](https://github.com/flashrt-project/FlashRT). El [repositorio de recursos](https://github.com/jjjadand/Jetson-pi0.5_faster) conserva la revisión del código fuente desplegada, los cambios locales, las comprobaciones de conversión y los registros de tiempos para que cada parte del resultado pueda inspeccionarse de forma independiente.

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Ofrecemos varios canales de soporte para preguntas, debates y notificación de problemas.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
