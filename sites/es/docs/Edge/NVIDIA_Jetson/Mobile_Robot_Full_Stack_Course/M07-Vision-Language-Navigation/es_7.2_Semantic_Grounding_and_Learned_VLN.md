---
title: "Anclaje semántico LightNav-0 en Jetson para VLN aprendida"
description: "Curso integral de robótica móvil: 7.2 Comprender LightNav-0"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_semantic_grounding_learned_vln
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 7.2 Comprender LightNav-0

[Inglés](/es/jetson_mobile_robot_semantic_grounding_learned_vln)

El capítulo 7.1 presentó la navegación visual mediante lenguaje (VLN) con la instrucción «Localiza el refrigerador en la habitación y detente a su lado». Este capítulo explica cómo LightNav-0 convierte las imágenes de la cámara y el lenguaje en una trayectoria local que un robot puede seguir.

Ten presente una idea: **el modelo lee la instrucción y el historial visual, genera dos símbolos de señalamiento en la imagen y tres códigos de acción, y un decodificador reconstruye diez puntos de ruta a partir de esos códigos.**

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/assets/images/13-lightnav-pipeline-v1.png" alt="LightNav-0 pipeline: instruction and visual history to ten local waypoints" /></div>

*Flujo principal de LightNav-0. APOS y OPOS expresan el señalamiento de la acción y del objetivo; la decodificación RVQ convierte tres códigos de acción en diez poses locales acumulativas.*

## Objetivos de aprendizaje

- Explicar cómo LightNav utiliza un modelo de visión y lenguaje para generar resultados de navegación.
- Describir las funciones de SlowFast, APOS/OPOS y RVQ.
- Distinguir entre una trayectoria predicha, la ejecución del controlador y el resultado final de la tarea.

## 7.2.1 ¿Cómo puede un modelo de lenguaje generar una trayectoria de navegación?

Un modelo de lenguaje genera **tokens**, símbolos de su vocabulario, de uno en uno. Un token puede ser un fragmento de texto o un marcador definido específicamente. Un **modelo de visión y lenguaje (VLM)** también convierte imágenes en características numéricas y las procesa junto con el texto. Por tanto, puede responder preguntas como «¿Qué hay en la imagen?» o «¿En qué lado está el refrigerador?».

Decir «ve hacia el refrigerador» sigue siendo insuficiente para el control. La capa de ejecución necesita una dirección de movimiento, una distancia y un comportamiento de giro. LightNav añade al vocabulario del modelo **símbolos específicos de navegación con significados espaciales definidos**.

Su salida contiene cinco tokens de tarea:

| Salida | Pregunta a la que responde |
| --- | --- |
| APOS: señalamiento de la acción | ¿Hacia qué lugar de la imagen debe dirigirse la siguiente acción? |
| OPOS: señalamiento del objeto u objetivo | ¿Dónde está en la imagen el objetivo indicado? |
| Tres códigos de acción | ¿Qué trayectoria local se propone para esta decisión? |

Los dos símbolos de señalamiento expresan la intención en el espacio de la imagen, mientras que los tres códigos de acción representan conjuntamente una trayectoria geométrica. El modelo genera símbolos en secuencia; el decodificador los convierte en posiciones de la imagen y datos de movimiento.

Supongamos que el refrigerador está en la habitación contigua. OPOS puede señalar el electrodoméstico, APOS la puerta y los códigos de acción una trayectoria que se aproxima a esa abertura. Esto permite examinar la intención espacial y proporciona información de movimiento más específica que «adelante» o «izquierda».

## 7.2.2 Arquitectura general

LightNav-0 se basa en Qwen3-VL-4B-Instruct. Conserva la estructura principal compartida del modelo y la generación autorregresiva de tokens, y aprende símbolos de navegación mediante entrenamiento en lugar de añadir un cabezal independiente de predicción de trayectorias continuas.

Una solicitud puede entenderse en cinco pasos:

1. **Seleccionar observaciones.** Elegir la imagen actual de la cámara y algunas anteriores del historial ordenado de la tarea.
2. **Extraer características visuales.** Codificar esas imágenes numéricamente y después comprimir el detalle espacial según su nivel en el historial.
3. **Interpretar las entradas conjuntamente.** Proporcionar al modelo de lenguaje las características de las imágenes, la información temporal y la instrucción para que pueda relacionar el objetivo, la escena y las vistas anteriores.
4. **Generar símbolos de navegación.** Producir APOS, OPOS y tres códigos de acción en orden. Los símbolos generados anteriormente también condicionan las predicciones posteriores.
5. **Decodificar la trayectoria.** Consultar las características de movimiento y componer diez poses acumulativas relativas al sistema de referencia del robot en el momento de la captura.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/assets/lightnav/01-decision-loop.gif" alt="One LightNav decision" /></div>

*Figura 7.2-1. Las entradas, los cinco tokens de navegación y la salida de diez puntos de ruta de una decisión de LightNav.*

El historial visual es la secuencia de imágenes capturadas durante esta tarea de navegación. Permite al modelo tener en cuenta muebles, puertas y objetivos vistos anteriormente, además de la vista actual.

**¿Por qué generar cinco símbolos puede tardar varios segundos?** El modelo debe procesar las imágenes y todo el contexto de entrada antes de generarlos. La caché permite reutilizar los cálculos que lo admitan. SlowFast reduce la cantidad de información visual que debe procesar cada solicitud. Mide la latencia real de la solicitud completa.

## 7.2.3 SlowFast: más detalle para las vistas recientes

Cerca del refrigerador, el robot necesita detalles sobre la puerta, el suelo y los obstáculos. Las vistas anteriores aún pueden ayudarle a inferir la dirección del objetivo. Procesar todas las imágenes con todo su detalle haría que el coste computacional aumentara con la duración de la tarea.

**SlowFast procesa el historial visual con diferentes resoluciones temporales y espaciales.** Las vistas recientes se muestrean con mayor frecuencia y conservan más detalle; las vistas antiguas se muestrean con menor frecuencia y se representan de forma más general. El nombre no describe la velocidad de desplazamiento del robot.

### Compresión temporal: seleccionar menos imágenes para esta predicción

A 4 Hz, la cámara aporta una imagen cada 0,25 segundos. Después de aproximadamente un minuto, el búfer contiene 240 fotogramas. SlowFast selecciona los fotogramas según su antigüedad en lugar de enviar los 240 a la predicción actual.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/assets/slowfast/time-selection.gif" alt="SlowFast temporal selection" /></div>

*Figura 7.2-2. SlowFast selecciona observaciones actuales, recientes, de medio plazo, de largo plazo e iniciales según su antigüedad.*

El principio consiste en **conservar vistas actuales y recientes consecutivas, muestrear grupos a intervalos en la parte intermedia, distribuir las selecciones por el historial más antiguo y conservar las observaciones iniciales como anclas.**

En este ejemplo, los otros 158 fotogramas no se seleccionan para esta predicción; pueden permanecer en el historial original. La selección se repite con respecto al siguiente fotograma actual. Sigue reglas temporales, en lugar de reconocer primero qué imagen contiene un refrigerador, por lo que aún puede pasar por alto información útil.

### Compresión espacial: conservar menos características de las vistas antiguas

Tras la selección, el codificador visual produce características organizadas por ubicación espacial. Imagina una cuadrícula sobre la imagen, en la que cada celda contiene números que describen la apariencia y el contexto locales. La **agrupación espacial** resume las celdas vecinas en un número menor de celdas.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/assets/slowfast/spatial-pooling.gif" alt="SlowFast spatial pooling" /></div>

*Figura 7.2-3. La agrupación espacial resume una cuadrícula de características de 8×8 en cuadrículas de 4×4 o 2×2.*

Para la misma cuadrícula de ejemplo de 8×8:

| Factor de agrupación | Operación | Ubicaciones espaciales conservadas |
| --- | --- | ---: |
| 1 | Mantener las celdas sin cambios | 8×8 = 64 |
| 2 | Resumir cada región de 2×2 en una celda | 4×4 = 16 |
| 4 | Resumir cada región de 4×4 en una celda | 2×2 = 4 |

El factor 2 reduce ambas dimensiones y deja una cuarta parte de las ubicaciones espaciales.

### Combinación de ambas

| Intervalo de observación | Tratamiento temporal | Tratamiento espacial |
| --- | --- | --- |
| Actual | Conservar las vistas más recientes | Conservar características detalladas |
| Reciente | Muestrear con alta frecuencia | Aplicar una agrupación moderada |
| Medio y largo plazo | Muestrear a intervalos o a lo largo del intervalo | Usar representaciones más generales para las vistas antiguas |
| Anclas iniciales | Conservar las observaciones iniciales | Resumirlas con menos características |

La compresión temporal reduce **cuántas imágenes entran en la solicitud**. La compresión espacial reduce **cuántas ubicaciones de características conserva cada imagen seleccionada**. El orden es **selección de fotogramas → codificación visual → agrupación espacial de las características codificadas**. La fuente denomina a la última operación `post-ViT pooling`: agrupación después del codificador Vision Transformer (ViT).

Consulta la [lectura avanzada](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/ADVANCED_READING.md#slowfast-configuration-and-time-representation) para conocer los niveles y las reglas de selección exactos.

## 7.2.4 APOS y OPOS: el objetivo y la siguiente acción

Ver un refrigerador no significa que el robot pueda dirigirse directamente hacia él. Una puerta o una mesa pueden requerir una aproximación inmediata diferente. LightNav expresa esta distinción mediante dos canales de señalamiento en la imagen:

- **OPOS señala el objetivo:** dónde aparece el refrigerador en la imagen.
- **APOS señala hacia la acción:** por ejemplo, el suelo transitable en la puerta.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/assets/lightnav/02-pointing-grid.gif" alt="APOS and OPOS pointing grid" /></div>

*Figura 7.2-4. APOS en naranja indica la dirección de la acción; OPOS en verde indica la ubicación del objetivo.*

Para señalar con un símbolo, la implementación divide la imagen en **48 columnas y 27 filas**, asigna un código a cada celda y convierte un código predicho en el centro de la celda correspondiente.

En una imagen de 480×270, una celda mide 10×10 píxeles. Con índices de fila y columna que comienzan en cero, la fila 10, columna 24 tiene el código `1 + 10×48 + 24 = 505`, que corresponde al píxel central `(245,105)`. El código 0 está reservado para un caso especial.

Los píxeles no proporcionan distancia, por lo que una coordenada de píxel OPOS no puede convertirse simplemente a metros mediante una escala.

Cuando el objetivo está fuera del campo de visión, OPOS puede indicar que no se proporcionó un punto objetivo ordinario. APOS también admite valores especiales para girar a la izquierda, girar a la derecha y detenerse. Antes de interpretar una salida, determina si es un punto de la cuadrícula o un estado especial.

En nuestro ejemplo, **tanto OPOS sobre el refrigerador como APOS sobre el suelo de la entrada pueden ser apropiados**. Un punto de acción en el suelo no garantiza que todo el chasis quepa por la entrada. Comprueba que no haya colisiones en la trayectoria e inspecciona el punto señalado en la imagen capturada correspondiente: no se puede trasladar una ubicación de píxel antigua a una nueva vista después de girar.

## 7.2.5 RVQ: ¿Cómo pueden tres códigos describir una trayectoria?

Una trayectoria de diez puntos de paso contiene diez conjuntos de posición y orientación: 30 números en total. En lugar de escribir los 30, LightNav **predice tres códigos que un decodificador utiliza para buscar y reconstruir características de movimiento**.

### Piensa en un boceto base y dos correcciones

Podrías dibujar una ruta curva trazando su forma general, corrigiendo las diferencias más grandes y refinando después lo que queda. RVQ funciona de forma similar: el primer nivel representa el componente principal, el segundo aporta una corrección y el tercero aborda la diferencia restante. Se combinan en una sola trayectoria.

En el programa, tanto el «boceto» como las «correcciones» son matrices de características de movimiento. Sus valores se suman antes de convertirlos en una trayectoria. El robot no recorre una ruta base seguida de dos rutas de corrección.

### Un código es una dirección; se suma el contenido almacenado

Empecemos con un número en lugar de 30. Supongamos que queremos representar `1.00` usando tres tablas preparadas. El modelo predice los códigos `12, 7, 25` y el decodificador busca:

| Tabla | Código predicho | Valor almacenado | Suma acumulada |
| --- | ---: | ---: | ---: |
| Tabla base | 12 | 0.80 | 0.80 |
| Primera tabla de corrección | 7 | 0.15 | 0.95 |
| Segunda tabla de corrección | 25 | 0.05 | 1.00 |

Estos códigos y valores son un ejemplo didáctico construido sin unidad de distancia. El código 12 significa «leer la entrada 12 de la tabla base». No significa ni 12 metros ni el número 0.80 en sí. **El decodificador suma los contenidos recuperados, no los índices de código `12 + 7 + 25`.**

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/assets/images/14-rvq-three-codes-v1.png" alt="RVQ: Three Codes, One Path" /></div>

*Figura 7.2-5. Tres códigos seleccionan entradas de tablas cuyas características de movimiento se suman y decodifican en una trayectoria de diez puntos de paso.*

### Un residuo es la parte que aún falta

Para representar 1.00, el primer nivel aporta 0.80 y deja 0.20. El segundo añade 0.15 y deja 0.05. El tercero añade 0.05. El valor objetivo menos la aproximación actual es el **residuo**.

Ahora la terminología tiene un significado concreto: una tabla de consulta es un **libro de códigos**, el vector almacenado en una entrada es una **palabra de código** y las tablas sucesivas que aproximan la diferencia restante forman la **cuantización vectorial residual (RVQ)**. Este ejemplo reconstruye el número exactamente; la cuantización real suele dejar cierto error.

### Volvamos a la trayectoria de diez puntos de paso

El paquete real utilizado aquí tiene 256 entradas por tabla, cada una con 30 valores de características de movimiento. El modelo predice un índice por tabla. El decodificador recupera los tres vectores, suma los elementos correspondientes y restablece las unidades de movimiento según las reglas incluidas:

**Tres códigos → recuperar y sumar palabras de código → recuperar diez incrementos de movimiento → componer diez poses acumuladas.**

Un incremento describe cuánto hay que desplazarse y girar en un paso. Una pose acumulada describe dónde termina ese paso con respecto al sistema de referencia inicial. La sección 7.2.6 explica la conversión.

Durante el entrenamiento, una trayectoria de demostración conocida puede codificarse en tres códigos como objetivo de aprendizaje. Durante la navegación, el modelo predice códigos a partir del lenguaje y las imágenes, y el decodificador reconstruye la propuesta. Los libros de códigos se preparan junto con el modelo, no se reconstruyen en cada solicitud. La consulta es determinista; la adecuación a la escena sigue dependiendo de la predicción y de las comprobaciones de ejecución.

## 7.2.6 Diez puntos de paso: después de girar, ¿hacia dónde está adelante?

El decodificador ha recuperado diez incrementos de movimiento, como «avanzar un poco» y «girar un poco a la izquierda». Para convertirlos en una trayectoria, pregúntate: **después de cada paso, ¿dónde está el robot con respecto a su posición inicial y hacia dónde está orientado?**

### El robot gira; el sistema de referencia inicial no

Imagina que estás en el punto de partida del robot. Llama X a su dirección inicial hacia adelante e Y a su dirección inicial hacia la izquierda, y mantén esos ejes fijos. Después de que el robot gire, su propia dirección «hacia adelante» cambia, pero tus ejes de registro no.

La posición y la orientación juntas forman una **pose**, escrita `(x, y, θ)`. Los dos primeros números sitúan al robot con respecto al punto de partida; el tercero registra su ángulo con respecto a la orientación inicial.

### Sigue tres movimientos

Comienza en `(0, 0)`, orientado hacia X:

1. **Avanza 0.5 m.** El robot llega a `(0.5, 0)`, todavía orientado hacia X.
2. **Gira 90° a la izquierda sobre el mismo punto.** La posición sigue siendo `(0.5, 0)`, mientras que la orientación cambia hacia Y.
3. **Avanza otros 0.5 m en la nueva orientación.** El robot se desplaza a lo largo de Y y termina en `(0.5, 0.5)`, todavía orientado hacia Y.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/assets/images/15-waypoints-turning-v1.png" alt="The robot turns while the starting axes stay fixed" /></div>

*Figura 7.2-6. El estado inicial y las tres poses posteriores. X sigue siendo la dirección inicial hacia adelante e Y la dirección inicial hacia la izquierda; el movimiento hacia adelante después del giro a la izquierda incrementa Y.*

El detalle importante es el paso 3: **«hacia adelante» se refiere a la orientación del robot en ese momento.** Después de un giro a la izquierda, ya no incrementa la coordenada X original. Un giro sobre el mismo punto deja la posición sin cambios, pero afecta a la dirección del siguiente movimiento.

### Los incrementos indican «cuánto más»; los puntos de paso indican «dónde ahora»

«Avanzar otros 0.5 m» es un **incremento**. «El robot está ahora en `(0.5, 0.5)`, orientado 90° a la izquierda de su orientación inicial» es una **pose acumulada**.

El movimiento rectilíneo deja la diferencia especialmente clara. Dos movimientos sucesivos de 0.15 m tienen incrementos idénticos, pero posiciones acumuladas de 0.15 m y 0.30 m. La segunda posición ya incluye el primer movimiento; sumar otros 0.15 m lo contaría dos veces.

Para el movimiento con giro, el decodificador considera la orientación anterior antes de acumular la traslación. Esta composición de posición y orientación en el plano se describe matemáticamente mediante **SE(2)**. El ejemplo de tres movimientos basta para entender la idea principal; las fórmulas están en la lectura avanzada.

### Las diez poses devueltas por LightNav ya son acumuladas

Cada punto devuelto especifica **una posición y orientación propuestas con respecto al sistema de referencia del robot cuando se capturó la imagen de entrada**. El decodificador ya ha compuesto los incrementos. La capa de ejecución no debe volver a sumar las diez poses devueltas.

Esta utiliza la posición y orientación del robot en la habitación en el momento de la captura para situar esta trayectoria local en el sistema de referencia global de la simulación y, después, entrega el resultado al controlador. El capítulo 7.3 muestra cómo ejecutar la integración.

Los diez puntos especifican un orden espacial, no plazos. No asignan cada punto a un segundo concreto. El controlador elige la velocidad de desplazamiento y el recorrido real debe registrarse por separado.

## 7.2.7 ¿Cómo aprende el modelo a navegar?

Añadir símbolos a un vocabulario no enseña a un modelo cuándo utilizarlos. El artículo describe tres etapas de entrenamiento que adaptan sus capacidades de visión y lenguaje para la navegación.

### Etapa 1: Reforzar la comprensión espacial y de las acciones

Reconocer un refrigerador es distinto de comprender cómo llegar al suelo que está a su lado. El entrenamiento intermedio de razonamiento incorporado utiliza tareas relacionadas con relaciones espaciales, señalamiento en imágenes, respuestas a preguntas sobre vídeos y asociaciones entre puntos de vista. Por ejemplo, determinar qué abertura conduce a otra habitación conecta la comprensión visual con las acciones posibles.

### Etapa 2: Aprender salidas de navegación a partir de demostraciones

El ajuste fino supervisado empareja instrucciones y observaciones con APOS, OPOS y trayectorias de referencia. Las trayectorias de referencia se codifican en códigos RVQ y el modelo aprende a predecir estos símbolos. Esto conecta la comprensión visual con la representación de acciones.

Aprender solo de rutas expertas deja una brecha: el modelo puede desviarse durante sus propias ejecuciones y encontrar vistas ausentes en las demostraciones. **DAgger (agregación de conjuntos de datos)** añade ejemplos de esos estados. Se ejecuta la política actual, se obtienen etiquetas correctivas de una política de referencia para los estados que realmente visita y se añaden esos ejemplos al entrenamiento. El objetivo es cubrir tanto los estados probables del propio modelo como las rutas ideales.

### Etapa 3: Mejorar las decisiones mediante ejecuciones completas

Coincidir con una demostración en una decisión no garantiza que toda la tarea tenga éxito. El aprendizaje por refuerzo en línea ejecuta tareas en simulación y utiliza los retornos resultantes para actualizar la política. El artículo utiliza **GRPO (optimización de políticas relativa al grupo)**, que compara los retornos de varios intentos de la misma tarea para favorecer un mejor comportamiento.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/assets/lightnav/05-training-stages.gif" alt="LightNav training stages" /></div>

*Figura 7.2-7. El razonamiento incorporado, el ajuste fino supervisado y el aprendizaje por refuerzo en línea desarrollan las capacidades de navegación de LightNav.*

Las etapas refuerzan la comprensión espacial y de las acciones, enseñan salidas de referencia y refinan las decisiones mediante retroalimentación de las ejecuciones. Los datos de entrenamiento y las recompensas proporcionan señales de aprendizaje; durante el despliegue, el modelo predice a partir de imágenes y lenguaje sin recibir las coordenadas globales reales del objetivo como pista oculta.

Una habitación, cámara o chasis nuevos pueden seguir siendo distintos de los usados en el entrenamiento. El modelo puede señalar correctamente el refrigerador, pero proponer una trayectoria por la que no pueda pasar por la entrada, o decidir detenerse demasiado pronto. Evalúa conjuntamente las entradas, las predicciones y la ejecución real.

## Interpretación de las detenciones y los resultados de las tareas

APOS STOP es un estado especial del canal de señalamiento. La detención de la acción se expresa mediante la decodificación de acciones y el campo `stop` de nivel superior de la respuesta. Interprétalos por separado. Si APOS STOP va acompañado de un movimiento distinto de cero, la integración local rechaza la inconsistencia y debe registrar un conflicto semántico en lugar de clasificar cada evento de este tipo como un fallo de decodificación.

Una detención del modelo, una orden STOP del usuario y una detención por protección contra colisiones tienen causas diferentes. **Completar la tarea del refrigerador sigue requiriendo comprobar la posición real, la velocidad, las colisiones y las condiciones de detención definidas para la tarea.** La orden STOP del modelo es una decisión observable, no una puntuación de éxito de la tarea.

## Repaso y autoevaluación

El algoritmo conecta **instrucción e historial visual → selección y compresión SlowFast → dos símbolos de señalamiento y tres códigos de acción → decodificación RVQ → diez poses locales acumuladas**. La capa de ejecución los transforma en una trayectoria en el sistema de coordenadas global, la sigue y proporciona nuevas imágenes.

1. ¿Cómo puede LightNav utilizar la generación de tokens de un modelo de lenguaje para la navegación? ¿Qué representan los dos símbolos de señalamiento y los tres códigos de acción?
2. ¿Qué reducen la compresión temporal y la espacial, respectivamente? ¿Por qué la agrupación con un factor de 2 convierte 64 ubicaciones espaciales en 16?
3. ¿Por qué pueden ser razonables tanto OPOS en el refrigerador como APOS en la puerta?
4. Explica RVQ de tres niveles utilizando el ejemplo del residuo. ¿En qué se diferencia la codificación de una trayectoria de entrenamiento de la predicción de códigos durante la navegación?
5. ¿Por qué avanzar 0,5 m, girar 90° a la izquierda y avanzar 0,5 m termina en `(0.5, 0.5)`? ¿Por qué no deben acumularse de nuevo las poses devueltas?
6. ¿Qué aporta cada etapa de entrenamiento? ¿Por qué es necesaria una evaluación independiente después de una orden STOP del modelo?

No es necesario memorizar los campos de configuración. Consulta [Lectura avanzada](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/ADVANCED_READING.md) para conocer las fórmulas, los ajustes exactos, las ubicaciones del código fuente y las comprobaciones sin conexión. Para asociar imágenes reales, tokens y las diez poses, sigue el [Laboratorio 2: Interpretar una predicción real](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md#lab-2-interpret-a-real-prediction).

## Referencias y próximos pasos

El artículo, la versión fija del código fuente, la revisión del modelo y las comprobaciones de los recursos didácticos se enumeran en [Versiones y código fuente](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/ADVANCED_READING.md#versions-and-source). Los tiempos de las animaciones ilustran los mecanismos, pero no miden la latencia de inferencia ni el rendimiento de la tarea.

[7.1 Introducción a VLN](/es/jetson_mobile_robot_vln_fundamentals) · [Volver a M7](/es/jetson_mobile_robot_vision_language_navigation_overview) · [7.3 Ejecutar la demostración](/es/jetson_mobile_robot_navigation_prediction_closed_loop_control)

---

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diferentes tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para adaptarnos a diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
