---
title: "Seguimiento multiobjeto en NVIDIA Jetson para robots móviles"
description: "El módulo de seguimiento multiobjeto de NVIDIA Jetson usa código de experimentos de GitHub y compilaciones del espacio de trabajo ROS para detectar, seguir y visualizar varios objetos en la visión de IA de robots móviles."
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_multi_object_tracking
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 4.2 Seguimiento de múltiples objetos

## Descripción general

### Punto de entrada al código del curso

Comienza en el directorio `code/` de M4 del código fuente del curso que clonaste y compila el espacio de trabajo una vez:

```bash
export M4_CODE_ROOT="$HOME/mobile-robot-full-stack-course/docs/M04-AI-Vision-And-Edge-Acceleration/code"
cd "$M4_CODE_ROOT"
./scripts/setup_workspace.sh
source /opt/ros/humble/setup.bash
cd ros2_ws
colcon build --symlink-install --packages-select \
  bev_interfaces bev_detection bev_tracking bev_segmentation bev_pose m4_demo_bringup
source install/setup.bash
cd "$M4_CODE_ROOT"
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.2_Multi-Object_Tracking/images/XCQhblwpeo0Zu1x2vOecGZLcnyb.gif" alt="Course Overview" /></div>

En 4.1 se consiguió que el modelo dibujara cuadros en cada fotograma, pero los cuadros no tienen nombres: el mismo coche pequeño parece casi idéntico en los fotogramas 10 y 40, y el detector no indica que se trata del mismo objetivo. El seguimiento de múltiples objetos (MOT) cubre precisamente esta necesidad de continuidad de identidad: recibe cuadros de detección de cada fotograma y genera trayectorias con identificadores estables.

Código del curso: el paquete ROS 2 `bev_tracking` envía los cuadros de detección de `/perception/detections` a un rastreador ByteTrack y publica los resultados en `/perception/tracks`. No tienes que escribir el rastreador; lo que necesitas es entender qué rastrea, qué cambia cada uno de los cinco parámetros y qué parámetro ajustar para cada síntoma.

La entrada del seguimiento son los resultados de detección de 4.1, por lo que la calidad de la detección determina directamente el límite de calidad del seguimiento. Si la detección de 4.1 todavía omite objetivos, los ajustes de este capítulo solo darán vueltas sin avanzar debido a una entrada deficiente. Primero consigue que la canalización de 4.1 funcione correctamente y luego vuelve a leer este capítulo.

### Antes de empezar: qué aprenderás en esta lección

| Etapa       | Qué comprenderás                                                                                           | Qué podrás hacer al final                                                              |
| ----------- | ------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| Leer        | Por qué los cuadros de detección no son suficientes: en qué paso surge un cambio de ID y qué resuelven la predicción y la asociación | Comprender la configuración inicial del rastreador y saber a qué paso afecta cada parámetro |
| Comprender | La motivación de la asociación en dos etapas: por qué no se pueden descartar sin más los cuadros con puntuación baja                            | Explicar por qué se puede recuperar un ID después de una oclusión y cuándo no es posible                  |
| Ejecutar         | Cómo se convierten los resultados del seguimiento en un tema de ROS 2 y de dónde procede el campo `id`                                   | Poner en marcha `bev_tracking` en el J501 y verificar la continuidad de las trayectorias con `ros2 topic`    |
| Ajustar        | Qué cambia cada uno de los cinco parámetros del equipo real                                                              | Identificar qué parámetro ajustar según el síntoma, en lugar de hacerlo a ciegas             |

### Resultados de aprendizaje

- Explicar claramente las cuatro acciones del seguimiento por detección (predicción, asociación, creación y eliminación) y el parámetro de configuración que corresponde a cada acción.

- Explicar claramente el límite de responsabilidad entre la detección y el seguimiento: por qué el nodo de detección no debe responder a la pregunta «¿es este el mismo objetivo?».

- Explicar la asociación en dos etapas de ByteTrack: qué función cumplen los cuadros con puntuación alta y los de puntuación baja, y por qué estos últimos no inician nuevas trayectorias.

- Explicar claramente la función de `lost_track_buffer` en situaciones de oclusión y su relación de compromiso con las «trayectorias fantasma».

- Poner en marcha `bev_tracking` en el J501 y observar la continuidad de los ID con `ros2 topic echo /perception/tracks`.

- Saber por qué este capítulo no genera MOTA / IDF1 y qué falta si realmente quieres cuantificar los resultados.

### Lista de comprobación de hardware y software

- Plataforma: reComputer Robotics J501 (Jetson AGX Orin 32GB)
- JetPack 6.2.1
- ROS 2 Humble
- Cámara GMSL o USB

### Requisitos previos

- 4.1: comprende primero el contrato de mensajes de detección. El script de ejecución con un clic inicia la detección y el seguimiento conjuntamente; solo un nodo de seguimiento independiente necesita un flujo existente de `/perception/detections`. Este capítulo no vuelve a entrenar el detector.

- [1.4 Middleware de software para robots: primeros pasos con ROS 2 Humble](https://seeedstudio.feishu.cn/docx/QdL7dbITroR6btxqesrcNJE9nib): puedes usar `ros2 topic` para consultar temas y mensajes. Este capítulo no requiere que escribas nodos.

- Conceptos básicos de álgebra lineal: basta con saber leer multiplicaciones de matrices y entender una representación como «estado más covarianza». Este capítulo no deduce la ganancia de Kalman.

### Vista previa de la ejecución

Desde `$M4_CODE_ROOT` en el Jetson, ejecuta `./scripts/m4/run_m4_2_demo.sh`; el script inicia la canalización de detección y seguimiento que necesita, por lo que no es necesario iniciar la demostración de 4.1 por separado. Para el modo de navegador, ejecuta `./scripts/m4/run_m4_web_hub.sh`, abre `http://<Jetson-IP>:8080/m4/2` y selecciona “4.2 Tracking.” Confirma que `/perception/tracks` sigue publicando y luego observa los ID de los objetivos en pantalla.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.2_Multi-Object_Tracking/images/m4_runtime_m42_tracking.png" alt="M4.2 tracking preview from a local video on the Jetson, with IDs on vehicle boxes" /></div>

*Jetson Hub reproduciendo el archivo local `test_seg.mp4` el 2026-09-23. Este único fotograma muestra cómo aparecen los ID; no demuestra que un ID permanezca estable entre fotogramas.*

## Lee primero: de un conjunto de cuadros de detección a trayectorias individuales

### Los tres problemas que debe resolver el seguimiento de múltiples objetos

La diferencia entre detección y seguimiento puede expresarse en una frase: la detección responde «qué hay en este fotograma», mientras que el seguimiento responde «a qué objetivo de qué fotograma corresponde el cuadro de este fotograma». Responder a la segunda pregunta requiere abordar tres cuestiones a la vez.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.2_Multi-Object_Tracking/images/fig-detection-vs-tracking.png" alt="Detection versus tracking" /></div>

Un objetivo se mueve entre dos fotogramas, por lo que el modelo de movimiento debe poder predecir aproximadamente dónde estará en el siguiente; de lo contrario, la asociación es imposible. Un objetivo que aparece por primera vez necesita una nueva trayectoria, y la de uno que sale del fotograma debe cerrarse; abrir y cerrar repetidamente una trayectoria entre ambos momentos constituye un cambio de ID (IDSW). La oclusión, el desenfoque de movimiento y el cruce de objetivos también pueden hacer que los cuadros de detección desaparezcan o se asignen a otro objetivo; la capa de asociación debe detener estos errores en el fotograma actual y evitar que se propaguen al siguiente.

**Para recordar en una frase:** la detección indica «qué hay en este fotograma» y el seguimiento indica «qué objetivo numerado es este».

#### Seguimiento por detección y máquina de estados de las trayectorias

Esta página utiliza el paradigma de **seguimiento por detección**.

El detector encuentra objetivos fotograma a fotograma; el rastreador decide si las detecciones de distintos fotogramas pertenecen al mismo objetivo y conserva el ID de trayectoria correspondiente.

> **El detector responde «qué hay en este fotograma»; el rastreador responde «¿sigue siendo el mismo objetivo de antes?».**

Por ejemplo, cuando una persona camina de izquierda a derecha en el fotograma, el detector genera un cuadro nuevo en cada fotograma. Por sí solos, estos cuadros no tienen relación entre sí; el rastreador debe asociarlos y mantener el mismo ID para la persona durante todo el recorrido.

## Qué sucede en cada fotograma

Un ciclo completo de seguimiento suele constar de cuatro pasos:

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.2_Multi-Object_Tracking/images/fig-per-frame-pipeline.png" alt="Per-frame tracking pipeline" /></div>

1. **Predecir las posiciones de las trayectorias:** a partir de la posición anterior y la tendencia de movimiento de cada objetivo, predecir dónde puede aparecer en el fotograma actual.

2. **Asociar las detecciones actuales:** relacionar los cuadros de detección del fotograma actual con las trayectorias existentes. Si la asociación tiene éxito, actualizar la posición y el estado de movimiento de la trayectoria con la nueva detección.

3. **Crear nuevas trayectorias:** si un cuadro de detección no coincide con ninguna trayectoria existente, crear una nueva trayectoria provisional para él.

4. **Conservar las trayectorias temporalmente sin asociación:** si una trayectoria existente no encuentra una detección correspondiente en el fotograma actual, no eliminarla inmediatamente; conservarla durante un tiempo y esperar a que vuelva a asociarse en fotogramas posteriores.

Este mecanismo gestiona las detecciones omitidas ocasionales y las oclusiones breves, y es la razón por la que existe la máquina de estados de las trayectorias.

## La máquina de estados de las trayectorias (conceptual)

Las etiquetas Provisional / Confirmada / Perdida / Eliminada de la siguiente figura son una abstracción didáctica; el equipo real llama a `supervision.ByteTrack`, así que no consideres estas etiquetas como campos de mensajes definidos por el proyecto ni como una interfaz ROS real.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.2_Multi-Object_Tracking/images/fig-track-state-machine.png" alt="Track lifecycle" /></div>

Una trayectoria no sigue existiendo para siempre una vez creada.

Desde la primera aparición de un objetivo, pasando por el seguimiento estable, hasta su desaparición temporal o salida definitiva, una trayectoria pasa por distintos estados de su ciclo de vida:

```text
                    consecutive hits reach the threshold
new detection ──→ Tentative ─────────────→ Confirmed
              │                         │
              │ unmatched before        │ unmatched in the
              │ confirmation            │ current frame
              ↓                         ↓
           Deleted                    Lost
                                       │
                         ┌─────────────┴─────────────┐
                         │                           │
                     re-matched                window exceeded
                         │                           │
                         ↓                           ↓
                     Confirmed                    Deleted
```

Los cuatro estados se pueden resumir así:

| Estado         | Significado                                        |
| ------------- | ---------------------------------------------- |
| **Provisional** | Objetivo recién detectado; requiere más observación   |
| **Confirmado** | Objetivo confirmado; puede emitirse de forma estable         |
| **Perdido**      | Sin detección por ahora, pero se conserva la trayectoria |
| **Eliminado**   | Ciclo de vida de la trayectoria terminado; ya no se asocia        |

### Provisional: trayectorias provisionales

Cuando aparece un objetivo nuevo por primera vez, normalmente no se considera de inmediato una trayectoria fiable; primero entra en el estado **Provisional**.

La razón es sencilla: una detección en un solo fotograma puede ser un falso positivo. La trayectoria solo pasa a Confirmado cuando las detecciones consecutivas alcanzan `minimum_consecutive_frames`. Si se produce una falta de coincidencia antes de cumplir la condición de confirmación, la trayectoria se elimina directamente.

Por ejemplo:

| `minimum_consecutive_frames` | Efecto                                                          |
| ---------------------------- | --------------------------------------------------------------- |
| `1`                          | Respuesta rápida, pero las detecciones falsas se convierten en trayectorias con más facilidad    |
| `3`                          | Más estable, pero un objetivo nuevo espera varios fotogramas para confirmarse |

Lo que este parámetro controla realmente es el **equilibrio entre la rapidez de confirmación de una trayectoria y la intensidad con que se suprimen las detecciones falsas**.

### Confirmado: trayectorias estables

Una vez que una trayectoria Provisional acumula suficientes detecciones en fotogramas consecutivos, entra en el estado **Confirmado**.

En este punto, el rastreador considera que el objetivo es real y estable, y el ID de la trayectoria se emite normalmente.

Mientras las detecciones posteriores sigan coincidiendo, el ID se conserva de forma continua:

```text
Frame 120    ID = 7
Frame 121    ID = 7
Frame 122    ID = 7
```

Si en algún fotograma no se encuentra el cuadro de detección correspondiente, la trayectoria no desaparece de inmediato; pasa a Perdido.

### Perdido: ausencia temporal

**Perdido no significa que el objetivo se haya marchado.**

Significa que no se detectó el objetivo en el fotograma actual, pero el rastreador aún conserva esta trayectoria.

Entre las causas habituales se incluyen:

- el objetivo queda oculto brevemente por otro objeto;

- el detector omite ocasionalmente una detección;

- desenfoque de movimiento;

- cambios de iluminación;

- el objetivo sale brevemente del área de detección efectiva.

En el estado Perdido, el rastreador aún puede seguir prediciendo la posición del objetivo a partir de su historial de movimiento.

Por ejemplo:

```text
Frame 100    ID = 5
Frame 101    not detected
Frame 102    not detected
Frame 103    detected again → ID = 5
```

Mientras la trayectoria no se haya eliminado, un objetivo que reaparezca en el fotograma 103 tiene la posibilidad de seguir usando su ID original. Por tanto, **el estado Perdido determina si la trayectoria original puede recuperarse tras una breve oclusión.**

### Eliminado: fin de la trayectoria

Una vez que una trayectoria entra en **Eliminado**, deja de participar en las asociaciones posteriores.

Normalmente hay dos casos:

- la trayectoria Provisional no encontró una coincidencia antes de confirmarse;

- el estado Perdido duró más que el período de retención permitido.

Una vez eliminada una trayectoria, su ID original también deja de existir. Aunque el mismo objetivo reaparezca más tarde, se trata como un objetivo nuevo:

```text
original track: ID = 5
        ↓
long absence
        ↓
track deleted
        ↓
reappears: ID = 12
```

Desde el punto de vista de una persona, puede seguir siendo el mismo objetivo; pero para el rastreador, la trayectoria original ha terminado.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.2_Multi-Object_Tracking/images/fig-id-continuity.png" alt="ID changes after brief occlusion and track deletion" /></div>

### Cuánto tiempo se conserva una trayectoria perdida

`lost_track_buffer` controla durante cuántos fotogramas se puede conservar una trayectoria Perdida cuando no llegan resultados de detección.

Este parámetro afecta directamente a la continuidad del ID en situaciones de oclusión.

| `lost_track_buffer` | Ventaja                                                                          | Coste                                                                                              |
| ------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| **Mayor**          | Tras una oclusión más larga, aún se puede recuperar el ID original; mejor continuidad | Los objetivos que han salido del fotograma permanecen más tiempo; pueden aparecer breves «trayectorias fantasma»                      |
| **Menor**         | Las trayectorias no válidas se eliminan más rápido; la imagen se ve más limpia                    | Incluso una breve oclusión puede eliminar la trayectoria; un objetivo que reaparece recibe un ID nuevo con más facilidad         |

Considéralo como un equilibrio directo:

> **Mayor retención → mejor continuidad del ID**
> **Menor retención → eliminación más rápida de trayectorias**

### No interpretes el búfer como segundos

`lost_track_buffer` es un búfer de pérdida medido en fotogramas; los segundos transcurridos reales también dependen de la frecuencia de fotogramas de entrada. La configuración base actual es **90**, con `frame_rate` establecido en **30**. La siguiente tabla solo muestra cuánto duran «los mismos 90 fotogramas procesados» a distintas velocidades reales de procesamiento:

El tiempo de oclusión que realmente se puede tolerar también depende de la frecuencia de fotogramas del vídeo:

| Frecuencia de fotogramas real | Tiempo de retención de la trayectoria |
| ----------------- | -------------------- |
| 30 FPS            | unos 3 s            |
| 15 FPS            | unos 6 s            |
| 10 FPS            | unos 9 s            |

Por tanto, al ajustar el sistema en la máquina real no basta con mirar el valor de `lost_track_buffer`; también debes tener en cuenta la frecuencia de fotogramas real del sistema.

## Predicción de Kalman y asociación húngara: qué resuelve cada una

En el seguimiento de objetivos, el filtro de Kalman y el algoritmo húngaro suelen aparecer juntos, pero resuelven problemas completamente distintos:

> **El filtro de Kalman predice «aproximadamente dónde está el objetivo»; el algoritmo húngaro decide «qué cuadro de detección pertenece a cada trayectoria».**

### Predicción de Kalman: dónde estará el objetivo

Los cuadros que produce un detector fluctúan y, en ocasiones, este omite detecciones, por lo que no puedes depender únicamente de la posición del fotograma actual. Un rastreador suele mantener un estado para cada trayectoria, como la **posición, el tamaño y la velocidad** del objetivo. Al llegar a un nuevo fotograma, el filtro de Kalman hace principalmente dos cosas:

1. **Predecir**: estimar dónde puede aparecer ahora el objetivo, basándose en el estado de movimiento del fotograma anterior;

2. **Actualizar**: si se asocia correctamente un cuadro de detección en el fotograma actual, usar esa nueva observación para corregir la predicción.

Se puede entender así:

```text
previous frame's state
    ↓
motion-model prediction
    ↓
predicted position
    ↓
match the current detection box
    ↓
correct the state with the detection
```

El filtro de Kalman mantiene no solo «dónde está el objetivo», sino también la **incertidumbre** de esa estimación. Cuando pasan varios fotogramas consecutivos sin observaciones, la predicción se vuelve cada vez menos fiable y la incertidumbre aumenta; cuando vuelve a llegar una detección, la nueva observación ayuda a que la trayectoria vuelva a converger.

Por tanto, no se limita a promediar «la posición predicha» y «la posición detectada»; decide en cuál confiar más según sus incertidumbres.

### Asociación húngara: qué cuadro de detección pertenece a cada trayectoria

Después de la predicción, queda otra pregunta:

Supongamos que actualmente hay `N` trayectorias y `M` objetivos detectados al mismo tiempo; ¿cómo deben asociarse uno a uno?

Por ejemplo:

```text
existing tracks              current detections

Track 1  ─────────────── Detection A
Track 2  ─────────────── Detection B
Track 3  ─────────────── Detection C
```

En realidad, por supuesto, estas correspondencias no se conocen de antemano. El rastreador calcula primero el **coste de asociación** de cada par «trayectoria-detección» para formar una matriz de costes, y después el algoritmo húngaro busca el conjunto de asociaciones con el menor coste total. El algoritmo húngaro en sí no sabe qué es un objetivo ni qué es IoU. **Solo se encarga de completar la asignación a partir de costes ya calculados.** Por tanto, una de las claves de la calidad del seguimiento es:

> **Cómo se calcula realmente el coste entre una trayectoria y un cuadro de detección.**

### Criterios de asociación habituales

Hay principalmente tres tipos de criterios de asociación:

| Criterio                 | Qué evalúa                                            | Características                                              |
| ------------------------- | --------------------------------------------------------- | ------------------------------------------------------------ |
| **IoU / solapamiento**         | Si los cuadros predicho y de detección se solapan lo suficiente      | Cálculo sencillo y rápido                                   |
| **Características de apariencia**   | Si el objetivo actual se parece a los objetivos anteriores  | Mejor ante oclusiones y cruces, pero requiere ReID       |
| **Distancia de Mahalanobis**  | Si la detección se encuentra dentro de un rango plausible de la trayectoria predicha | Puede incorporar la incertidumbre del filtro de Kalman |

De ellos, **IoU es el enfoque más directo**. Cuanto más se solapan un cuadro predicho y uno de detección, más probable es que pertenezcan al mismo objetivo; si la coincidencia está por debajo del umbral permitido, se descarta la asociación. El `minimum_matching_threshold` del código de este capítulo participa en el filtrado de estos resultados de asociación.

Pero la posición por sí sola no siempre es fiable. Cuando varias personas se cruzan o se ocultan entre sí, los cuadros de distintos objetivos pueden estar muy cerca, por lo que DeepSORT introdujo **características de apariencia ReID**. Extrae características visuales adicionales para determinar si la persona detectada ahora sigue siendo la misma que antes. La configuración de este capítulo no habilita ReID, por lo que no utiliza esa información de apariencia.

La **distancia de Mahalanobis** resuelve un problema diferente: un cuadro de detección se desvía de la posición predicha, pero ¿es realmente anormal esa desviación? No solo tiene en cuenta la distancia, sino también la incertidumbre mantenida por el filtro de Kalman. Cuanto más estable sea la predicción de la trayectoria, más estrecho puede ser el rango de asociación; tras varios fotogramas sin observaciones, la incertidumbre de la predicción aumenta y el rango de búsqueda razonable cambia con ella.

Estos criterios no son «escuelas algorítmicas» independientes entre las que un rastreador elige una; en la práctica, un rastreador selecciona uno o una combinación según su estrategia de asociación. Las diferencias entre SORT, DeepSORT, ByteTrack y BoT-SORT tampoco se limitan a una función de distancia distinta; toman decisiones de diseño diferentes para la **predicción del movimiento, los criterios de asociación y el flujo de asociación**.

| Algoritmo     | Idea principal                                                                                                                     |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| **SORT**      | Utiliza el filtro de Kalman para predecir el movimiento e IoU para asociar trayectorias con cuadros de detección                    |
| **DeepSORT**  | Añade características de apariencia ReID a la asociación por movimiento y posición para reforzar la asociación de identidades        |
| **ByteTrack** | No depende de ReID; aprovecha al máximo los cuadros de detección de baja confianza para reducir las interrupciones de trayectoria causadas por la caída de la confianza de detección |
| **BoT-SORT**  | Añade además compensación del movimiento de la cámara a la estrategia de asociación y puede combinar características de apariencia ReID |

ByteTrack merece especial atención. Su clave no es haber inventado una nueva distancia de asociación, sino haber cambiado **cómo participan los cuadros de detección en la asociación**: los cuadros de alta confianza completan primero la asociación principal y, después, las trayectorias que siguen sin asociarse se comparan por segunda vez con los cuadros de baja confianza.

De este modo, aunque la confianza de detección de un objetivo disminuya temporalmente por una oclusión o por desenfoque, siempre que la posición del cuadro siga siendo razonable, puede conservar la trayectoria original en lugar de descartarse inmediatamente por una «puntuación demasiado baja». La siguiente sección profundiza en este mecanismo de asociación en dos etapas.

> **El nombre de un parámetro no puede interpretarse sin conocer su implementación.**
> Distintas bibliotecas de seguimiento pueden usar nombres de parámetros similares con significados, sentidos y rangos diferentes. Por ejemplo, «umbral de asociación = 0.8» no describe necesariamente la misma condición en distintas implementaciones. Por eso, siempre que este capítulo menciona un umbral, también indica la implementación específica y el parámetro de la máquina real.

### Asociación en dos etapas de ByteTrack: por qué se siguen usando cuadros de baja puntuación

Antes dijimos «asociar los cuadros predichos con los cuadros de detección», pero no respondimos a una pregunta: **qué cuadros pueden entrar en esta tabla de asociación**. A menudo, un objetivo ocluido todavía puede detectarse, aunque su confianza disminuya a un valor entre 0.1 y 0.3. El enfoque convencional los descarta durante el filtrado por puntuación, por lo que la trayectoria se interrumpe. La observación fundamental de ByteTrack es que, entre estos cuadros de baja puntuación, algunos corresponden precisamente a la posición del objetivo ocluido. Descartarlos significa renunciar a la observación que más se necesita.

Por eso divide la asociación en dos rondas:

1. **Primera ronda**: los cuadros de alta puntuación (puntuación ≥ el umbral de activación) se asocian con todas las trayectorias.

2. **Segunda ronda**: los cuadros restantes de baja puntuación se vuelven a asociar, únicamente con las trayectorias que **no se asociaron** en la primera ronda.

Dos restricciones son fundamentales. Un cuadro de baja puntuación **solo recupera una trayectoria existente; no inicia una nueva**. De lo contrario, cualquier zona de ruido del fotograma se convertiría en una nueva trayectoria. Además, el umbral de la segunda ronda suele ser más estricto que el de la primera, porque la posición de un cuadro de baja puntuación no es muy fiable por sí misma.

La máquina real condensa este mecanismo en un parámetro: `track_activation_threshold` (0.25) determina «qué puntuación es lo bastante alta para considerar una detección»; un cuadro por debajo de ese valor no puede activar una nueva trayectoria, pero aún tiene la posibilidad de participar en la recuperación de la segunda ronda.

**Para recordarlo en una línea:** los cuadros de alta puntuación se encargan de «descubrir nuevos objetivos» y los de baja puntuación de «no perder los objetivos anteriores».

### Compensación del movimiento de la cámara: cuándo es realmente necesaria

Todo el razonamiento anterior supone que la cámara está inmóvil. Cuando el robot camina o un estabilizador gira, toda la imagen experimenta un desplazamiento rígido y la suposición de «velocidad constante» del modelo de movimiento deja de cumplirse de inmediato: la posición que extrapola puede diferir de la posición de detección real en cientos de píxeles, IoU cae directamente a cero y la trayectoria se interrumpe. La compensación del movimiento de la cámara (compensación global del movimiento, GMC) está destinada a estimar precisamente este desplazamiento rígido; el enfoque consiste en estimar una transformación global a partir de dos fotogramas consecutivos y desplazar la posición predicha en consecuencia.

Si el robot dispone de su propia odometría o IMU, existe una vía más fiable: usar la información de movimiento externa para transformar la predicción del sistema de coordenadas de la cámara al sistema de coordenadas del mundo, en lugar de inferirla a partir de la imagen.

> **GMC no está habilitada en la máquina real de este capítulo.** `supervision.ByteTrack` no ofrece esta opción y `config/bytetrack.yaml` tampoco tiene un parámetro correspondiente. Esta sección se conserva para que sepas que, cuando pases a un escenario con una cámara en movimiento, esta será la primera pieza que deberás incorporar y que no podrás resolverlo ajustando `lost_track_buffer`.

### Del algoritmo a los parámetros de la máquina real: qué cambia cada uno de los cinco parámetros

Los cinco parámetros de `config/bytetrack.yaml` corresponden directamente a los parámetros del constructor de `supervision.ByteTrack`:

| Parámetro                    | Valor en la máquina real | Qué cambia                                                                                         | Efecto                                                                                                                                                                                                                                                                                                                       |
| ---------------------------- | ------------------ | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `track_activation_threshold` | 0.25               | El umbral para una **detección de alta puntuación** y la puntuación de la que depende la activación de una nueva trayectoria | Al aumentarlo: las trayectorias son más limpias y estables, pero se pierden objetivos débiles; al reducirlo: los objetivos débiles también pueden iniciar trayectorias, pero con ellos entran ruido e inestabilidad. **No** es «la confianza mínima para que una detección participe en el seguimiento»: un cuadro por debajo de ese valor aún puede participar en la asociación de la segunda etapa |
| `lost_track_buffer`          | 90                 | La **base del búfer** para trayectorias perdidas                                                   | Al aumentarlo: la tolerancia a las oclusiones dura más y las trayectorias se interrumpen con menos facilidad, a costa de que las trayectorias fantasma duren más; al reducirlo: las trayectorias se eliminan antes, pero los ID pueden cambiar tras una oclusión. La duración real también depende de `frame_rate` |
| `minimum_matching_threshold` | 0.8                | El **coste máximo de asociación** permitido en la asociación de la primera etapa                    | Al aumentarlo: la asociación es más permisiva, se aceptan emparejamientos con peor solapamiento y las trayectorias se interrumpen con menos facilidad; al reducirlo: es más estricta y, cuando un objetivo se mueve rápido o el solapamiento de los cuadros es deficiente, se interrumpe fácilmente y recibe un nuevo ID. Solo rige la primera etapa y no es un umbral compartido por todas las etapas |
| `frame_rate`                 | 30                 | El factor de escala correspondiente a la frecuencia real de procesamiento de fotogramas             | Interviene en el cálculo de la ventana de pérdida; si cambia el rendimiento sin actualizarlo, la predicción del movimiento y la tolerancia a las oclusiones pueden desviarse de lo esperado |
| `minimum_consecutive_frames` | 1                  | Cuántas asociaciones consecutivas necesita una trayectoria antes de utilizarse externamente como **trayectoria estable** | Al aumentarlo: se suprimen las trayectorias accidentales producidas por detecciones falsas breves, pero un nuevo objetivo debe esperar varios fotogramas antes de obtener un ID estable |

Hay otros dos parámetros que no afectan al comportamiento del seguimiento, pero que encontrarás al leer los registros: `tracker_type` (fijado en `bytetrack`, el único rastreador de la máquina real) y `publish_log_throttle_ms` (limitación de la frecuencia de los registros, 1000 ms).

**`frame_rate` y `lost_track_buffer` deben interpretarse conjuntamente.** La ventana real de pérdida no es `lost_track_buffer` en sí, sino:

```text
max_time_lost = int(frame_rate / 30 × lost_track_buffer)
```

Al sustituir la configuración actual (`frame_rate = 30`, `lost_track_buffer = 90`) se obtienen 90 fotogramas procesados. A unos 30 FPS son 3 segundos; si el rendimiento real cae a unos 15 FPS sin cambiar la configuración, esos mismos 90 fotogramas abarcan unos 6 segundos.

El comentario de `config/bytetrack.yaml` indica que `frame_rate` corresponde al rendimiento observado de `bev_detection` en el Orin. Si cambias la detección a otra fuente de entrada y cambia la tasa de fotogramas, este valor también debe cambiar; de lo contrario, la ventana real de tolerancia a la oclusión diferirá de lo esperado.

## Práctica: conectar los cuadros de detección a un tema de seguimiento

Tres pasos. Todos los comandos se ejecutan en el J501 desde `$M4_CODE_ROOT`. Como requisito previo, la canalización de detección de 4.1 ya debe estar en ejecución, o debes usar `mock_detection_publisher` del repositorio para generar un flujo de detecciones.

### Paso 5: iniciar la canalización de seguimiento

Conecta la salida de detección de 4.1 al seguimiento. La opción más sencilla es ejecutar directamente el script de un solo clic:

```bash
cd "$M4_CODE_ROOT"
./scripts/m4/run_m4_2_demo.sh
```

El script sigue la ruta GMSL2 del hardware del curso, inicia por sí mismo `camera_adapter_node` para convertir las imágenes de entrada al tema que espera el nodo de seguimiento y, después, inicia `tracking_node` y el visualizador. Para ejecutar solo el nodo de seguimiento, usa `tracking_demo.launch.py`, cuyos parámetros predeterminados ya configuran los temas de entrada y salida.

### Paso 6: verificar `/perception/tracks`

A continuación, no te limites a comprobar si existe el tema; confirma que los mensajes de seguimiento realmente se pueden consumir.

```bash
ros2 topic info -v /perception/tracks
ros2 topic hz /perception/tracks
ros2 topic echo /perception/tracks --once
```

Comprueba cada elemento:

- El **tipo de mensaje** es `vision_msgs/msg/Detection2DArray`, el mismo que en `/perception/detections`. El seguimiento reutiliza el mensaje estándar; no hay un tipo de mensaje de seguimiento desarrollado específicamente.

- La **QoS** es la misma que en 4.1 (`BEST_EFFORT` / `KEEP_LAST` con profundidad 10 / `VOLATILE`). Ambos extremos están configurados para datos de sensores y el suscriptor debe usar la misma QoS.

- **Cada cuadro de detección lleva un `id`**. Este `id` es el número de seguimiento y también es el campo que 4.1 deja vacío deliberadamente: el nodo de detección no lo rellena; solo lo hace el nodo de seguimiento.

`tracking_visualizer` también publica `/perception/tracking_debug_image`, donde cada objetivo lleva su ID. En un entorno sin interfaz gráfica puedes usar `--no-gui` para omitir `rqt_image_view`, pero la imagen de depuración se sigue publicando con normalidad.

### Paso 7: observar los síntomas y ajustar los parámetros

Ejecuta la misma escena, observa los siguientes síntomas y localiza el problema mediante el parámetro correspondiente:

```bash
# Restart after changing a parameter, then compare the same scene
vim 4.2-multi-object-tracking/ros2/bev_tracking/config/bytetrack.yaml
```

| Síntoma                                                            | Qué parámetro revisar primero                                                                                                              |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| El ID cambia inmediatamente después de una oclusión                         | Aumenta `lost_track_buffer` (y confirma al mismo tiempo que `frame_rate` coincide con la tasa de fotogramas real)                                         |
| El objetivo ha salido del encuadre, pero el cuadro sigue desplazándose en el mismo lugar    | Reduce `lost_track_buffer`                                                                                                                 |
| Las trayectorias se interrumpen con frecuencia cuando el objetivo se mueve rápido                 | Comprueba primero si los cuadros de detección son estables; si la asociación de la primera etapa es demasiado estricta, **aumenta** `minimum_matching_threshold` |
| El ruido en el encuadre se convierte en una trayectoria                                 | Aumenta `track_activation_threshold` o aumenta `minimum_consecutive_frames`                                                                 |
| La duración de la tolerancia a la oclusión difiere mucho de lo esperado | Comprueba si `frame_rate` coincide con la tasa de fotogramas real de entrada                                                                                |

Cambiar `lost_track_buffer` es el experimento más intuitivo: el valor actual es 90 y aumentarlo puede permitir recuperar un ID después de una oclusión más larga, pero también conserva durante más tiempo un objetivo que ya se ha ido. Registra ambos efectos en la misma escena.

## Entregables y criterios de aceptación

### Lista de entregables

1. Una canalización de seguimiento en funcionamiento: `./scripts/m4/run_m4_2_demo.sh` se inicia con normalidad y `/perception/tracks` sigue publicando.

2. Un registro de verificación del contrato de seguimiento: el tipo y la QoS obtenidos con `ros2 topic info -v`, y un fragmento de los cuadros de detección con un `id` obtenido con `ros2 topic echo`.

3. Una comparación de ajuste de parámetros: cambia al menos un parámetro (recomendado: `lost_track_buffer`) y registra la diferencia entre los síntomas antes y después.

4. Una prueba visual: una captura de pantalla de `/perception/tracking_debug_image` con los ID en la imagen.

### Criterios de aceptación

| Comprobación                  | Criterio de aprobación                                                                                                                | Si falla, inspecciona primero                                                                                                                                                                          |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Conectividad de la canalización  | `tracking_node` se inicia con normalidad, `/perception/tracks` tiene datos y su frecuencia coincide con la entrada de detección                       | Si el tema de entrada `/perception/detections` está publicando; si se omitió `camera_adapter_node` al iniciar                                                                                     |
| Contrato de mensajes       | El tipo es `vision_msgs/msg/Detection2DArray`; la QoS es la misma que en 4.1                                                        | Si el suscriptor usó la QoS RELIABLE predeterminada                                                                                                                                                 |
| Asignación de ID           | Cada cuadro de detección en `/perception/tracks` lleva un `id` no vacío; los de `/perception/detections` siguen vacíos       | Si se confundieron los dos temas                                                                                                                                                                 |
| Continuidad             | La misma trayectoria continua conserva el mismo `id` antes y después de la oclusión (dentro de la duración cubierta por `lost_track_buffer`) | Si `lost_track_buffer` es demasiado pequeño; si `frame_rate` no coincide con la tasa de fotogramas real                                                                                                  |
| Los parámetros surten efecto | Después de cambiar `config/bytetrack.yaml` y reiniciar, el comportamiento cambia en consecuencia                                       | Si cambiaste la copia perteneciente a `bev_tracking`; si se reinstaló el paquete (después de cambiar la configuración de un paquete de Python debes reinstalarlo o editar directamente la copia en install) |
| Registro de síntomas         | Al menos una comparación de antes y después, que indique claramente qué se cambió y qué se observó                                      | —                                                                                                                                                                                                    |

## Preguntas frecuentes y solución de problemas

### El ID de un mismo objetivo cambia con frecuencia

- **Síntoma**: el objetivo está visible continuamente en el encuadre, pero el ID cambia cada pocos fotogramas.

- **Causa**: por orden de probabilidad. Las posiciones de los propios cuadros de detección fluctúan mucho (vuelve a 4.1 para comprobarlo), `minimum_matching_threshold` es demasiado alto y un movimiento leve impide la asociación, o `frame_rate` no coincide con la tasa de fotogramas real y la duración de la ventana de pérdida se calcula incorrectamente.

- **Solución**: primero compara la imagen de depuración de `/perception/detections` con la de `/perception/tracks` para confirmar si los propios cuadros de detección son estables; si la detección funciona bien, ajusta el umbral de asociación; por último, comprueba `frame_rate`. Ten en cuenta que las características de apariencia no están habilitadas en la máquina real, por lo que **ajustar los parámetros por sí solo no puede resolver el problema de «dos objetivos de apariencia similar que intercambian sus ID»**; eso requiere información de apariencia y es otro enfoque.

### El objetivo ha salido del encuadre, pero la trayectoria sigue ahí

- **Síntoma**: después de que el objetivo salga del encuadre, el cuadro original sigue desplazándose cerca del borde durante unos pocos fotogramas.

- **Causa**: este es precisamente el comportamiento previsto de `lost_track_buffer`: mantiene una ventana de pérdida de N fotogramas, que se usa para recuperar objetivos ocluidos. El rastreador no puede distinguir en el fotograma actual si el objetivo realmente se ha ido o está ocluido.

- **Solución**: decide si necesitas tolerar oclusiones o evitar trayectorias fantasma. Reducir `lost_track_buffer` elimina las trayectorias más rápido, a costa de un cambio inevitable de ID después de una oclusión. No hay una solución que satisfaga ambas necesidades; elige según el escenario.

### El tema de seguimiento tiene datos, pero los componentes posteriores no reciben nada

- **Síntoma**: `ros2 topic hz /perception/tracks` parece normal, pero el suscriptor que escribiste no recibe ningún mensaje ni informa de ningún error.

- **Causa**: incompatibilidad de QoS. Ambos temas usan `SensorDataQoS` (BEST_EFFORT); si el suscriptor usa el valor predeterminado RELIABLE, DDS determina que no pueden conectarse, simplemente no establece la conexión y no informa de ningún error.

- **Solución**: confirma la QoS del publicador con `ros2 topic info -v` y cambia la del suscriptor a `rclcpp::SensorDataQoS()` (C++) o `qos_profile_sensor_data` (Python).

### Tras añadir el seguimiento, se altera el comportamiento de detección de fotogramas vacíos

- **Síntoma**: la canalización de detección de 4.1 publicaba originalmente un mensaje por cada fotograma, incluidos los vacíos; tras una revisión del código, las trayectorias se interrumpen inmediatamente en situaciones de oclusión.

- **Causa**: el nodo de detección retorna antes de tiempo cuando `detections` está vacío y no publica ningún mensaje. El seguimiento incrementa su contador de pérdidas basándose en que «no se observó nada en este fotograma»; si no llega ningún mensaje, no se cuenta como una observación y se interpreta más bien como que «no ocurrió nada».

- **Solución**: vuelve a 4.1 y confirma que se sigue cumpliendo el contrato para fotogramas vacíos: publica cada fotograma y publica un arreglo vacío para los fotogramas vacíos. Al modificar el nodo de detección, no añadas sin más un «retorno anticipado cuando las cajas estén vacías».

> **Siguiente paso:** 4.3 asigna una clase semántica a cada píxel y obtiene una máscara de candidatos a suelo; no puede demostrar que el espacio esté libre de colisiones. Los ID de seguimiento y las máscaras de segmentación son actualmente salidas independientes, por lo que cualquier integración posterior debe alinear explícitamente sus marcas de tiempo, y una integración planificada no debe documentarse como si ya se hubiera realizado.

---

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintos tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
