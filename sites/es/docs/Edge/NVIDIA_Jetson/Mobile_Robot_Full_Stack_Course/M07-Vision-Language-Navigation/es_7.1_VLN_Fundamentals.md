---
title: "7.1 Introducción a la navegación basada en visión y lenguaje"
description: "Curso integral de robótica móvil: 7.1 Introducción a la navegación basada en visión y lenguaje"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_vln_fundamentals
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 7.1 Introducción a la navegación basada en visión y lenguaje

[Inglés](/es/jetson_mobile_robot_vln_fundamentals)

«Localiza el refrigerador en la habitación y detente a su lado». Esta instrucción no proporciona al robot coordenadas en un mapa ni una ruta paso a paso. El robot debe buscar el objetivo en las imágenes de su cámara, elegir cómo acercarse y decidir cuándo detenerse. Este capítulo utiliza esa tarea para introducir la navegación basada en visión y lenguaje.

## Objetivos de aprendizaje y requisitos previos

- Explicar las funciones de la instrucción, las imágenes de la cámara, las decisiones de navegación y la retroalimentación del movimiento.
- Distinguir la imagen actual del historial visual.
- Describir cómo pueden trabajar juntos los mapas, los modelos entrenados y los controladores.
- Definir un objetivo, las condiciones de funcionamiento y criterios de finalización medibles para una aplicación.

Para esta introducción no es necesario instalar ROS 2, SLAM ni Nav2. El capítulo 7.2 utiliza arreglos, probabilidad y trigonometría básica; el capítulo 7.3 presupone conocimientos básicos de Linux y Python.

## 7.1.1 ¿Qué exige una instrucción?

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.1_VLN_Fundamentals/assets/images/01-find-refrigerator.jpg" alt="Finding a refrigerator and choosing an approach" /></div>

*Figura 7.1-1. Opciones de ruta y zonas de parada durante la búsqueda de un refrigerador en interiores.*

Al entrar en una habitación desconocida, una persona podría buscar una abertura hacia la cocina, reconocer un refrigerador entre otros electrodomésticos, acercarse por el suelo despejado y elegir un lugar donde detenerse. Esto combina el conocimiento de la apariencia de los objetos, las observaciones de la habitación y una valoración de dónde hay suficiente espacio para moverse.

Utilizaremos la misma instrucción a lo largo del capítulo:

```text
Locate the refrigerator in the room and stop beside it.
```

Contiene cuatro requisitos:

| Expresión | Qué debe comprender el sistema | Efecto en la navegación |
| --- | --- | --- |
| Localiza | Determinar dónde está el objetivo; buscarlo si no es visible | Girar o desplazarse a un nuevo punto de vista |
| el refrigerador | Reconocer un refrigerador e identificar el ejemplar indicado | Distinguirlo de armarios o puertas similares |
| en la habitación | Interpretar el área de búsqueda | Relacionar las observaciones obtenidas durante el recorrido |
| detente a su lado | Elegir un lugar accesible para detenerse cerca del refrigerador y finalizar el movimiento | Considerar tanto la proximidad como el espacio para el robot |

«A su lado» no indica una distancia exacta ni un lado concreto. Una aplicación necesita una región de parada que refleje el espacio disponible y la intención del usuario, seguida de una evaluación de si el robot llegó a ella. «Detente en el suelo despejado frente al refrigerador sin bloquear su puerta» es más específico. El video conserva la formulación original, por lo que su interpretación también conserva esta ambigüedad.

**Reflexiona:** ¿Cómo aclararías la instrucción si hubiera dos refrigeradores en la habitación? ¿Qué lugares seguirían siendo adecuados si un lado estuviera contra una pared y el otro estuviera lleno de objetos?

## 7.1.2 ¿Qué es la navegación basada en visión y lenguaje?

La **navegación basada en visión y lenguaje (VLN)** estudia cómo un agente combina una instrucción en lenguaje natural con observaciones visuales obtenidas a lo largo de una ruta para elegir acciones y completar una tarea de desplazamiento. El agente puede ser un robot físico o un vehículo simulado en MuJoCo. Ambos necesitan observar, decidir cómo moverse y volver a observar después de desplazarse.

Una descripción compacta de una decisión es:

$$
a_t=\pi_\theta(I,O_{\leq t}).
$$

$I$ es la instrucción; $O_{\leq t}$ es el conjunto de observaciones de la cámara disponibles hasta la decisión $t$; $\pi_\theta$ es el modelo de decisión entrenado con parámetros $\theta$; y $a_t$ es su representación de la acción. Según el método, esa representación podría ser una categoría como «girar a la izquierda» o una trayectoria local corta.

LightNav expresa sus salidas como **tokens**, símbolos del vocabulario del modelo. Un token puede representar un fragmento de texto o un código de señalamiento o acción definido específicamente. El modelo genera símbolos de señalamiento y códigos de acción, y un decodificador convierte los códigos de acción en diez puntos de referencia locales. Un controlador utiliza la trayectoria y la pose actual del robot para calcular la velocidad lineal y angular. A continuación, el simulador actualiza la posición y la orientación. El capítulo 7.2 explica la predicción y la decodificación; el capítulo 7.3 muestra cómo ejecutar el sistema integrado.

### VLN, VLM y VLA describen conceptos diferentes

| Término | Significado | Función aquí |
| --- | --- | --- |
| VLM: modelo de visión y lenguaje | Un modelo que procesa imágenes y texto conjuntamente | Proporciona una base para reconocer objetos e interpretar relaciones espaciales e instrucciones |
| VLA: modelo de visión, lenguaje y acción | Un modelo que produce una representación de acción condicionada por la visión y el lenguaje | LightNav codifica las acciones de navegación como tokens que puede generar |
| VLN: navegación basada en visión y lenguaje | Una tarea que utiliza el lenguaje y la visión para guiar el movimiento | El problema que aborda el sistema completo |

Para la tarea del refrigerador, un VLM puede respaldar la conclusión «el refrigerador está a la derecha». Un VLA, además, produce una representación de acción. Un sistema VLN debe ejecutar acciones, obtener nuevas imágenes y decidir cuándo terminar. Esto ofrece oportunidades independientes para evaluar la comprensión, la generación de acciones y la navegación.

### Tres tipos comunes de instrucciones de navegación

| Tipo | Ejemplo | Qué debe hacer el robot |
| --- | --- | --- |
| Seguir una ruta | «Atraviesa la puerta, gira a la izquierda y detente en la segunda ventana». | Reconocer puntos de referencia, seguir la secuencia y controlar el avance por la ruta |
| Encontrar un objeto | «Encuentra el refrigerador y detente a su lado». | Buscar, elegir cómo acercarse y seleccionar un lugar de parada |
| Seguir un objetivo en movimiento | «Sigue a la persona vestida de azul». | Mantener la identidad del objetivo y adaptarse a medida que la persona se mueve |

Este capítulo se centra en encontrar un objeto. El seguimiento de rutas pone más énfasis en relacionar los pasos ordenados con los puntos de referencia. Seguir a una persona también requiere rastrear un objetivo cambiante. Cada tarea plantea exigencias diferentes al historial de observaciones y a las condiciones de finalización.

## 7.1.3 Vinculación del lenguaje con el entorno

La navegación basada en coordenadas puede aceptar una pose objetivo como $(5.5\,\mathrm{m},15.6\,\mathrm{m},0\,\mathrm{rad})$. En un mapa determinado, estos números especifican una posición y una orientación. La localización, la planificación y el control trabajan conjuntamente para alcanzarla.

En cambio, «Encuentra el refrigerador» describe un objeto. El sistema debe identificar qué objeto visible coincide con la descripción o buscar otro punto de vista si no puede verlo. La **vinculación** consiste en relacionar el lenguaje con objetos, regiones o ubicaciones del entorno. Asociar «refrigerador» con un electrodoméstico gris en una imagen es una vinculación a nivel de imagen. Identificar suelo accesible a su lado acerca al sistema a un objetivo de movimiento utilizable.

### Cómo pueden trabajar juntos los mapas y los modelos entrenados

Un enfoque asocia objetos con un mapa y traduce el lenguaje en una región objetivo. El sistema podría localizar un refrigerador en un mapa semántico y recurrir a un planificador para acercarse a una zona despejada cercana. Los modelos entrenados pueden ayudar a reconocer objetos o interpretar la instrucción.

Otro enfoque predice acciones o trayectorias locales principalmente a partir de imágenes y lenguaje. LightNav sigue este enfoque: utiliza indicios visuales actuales y anteriores para proponer una trayectoria de referencia y luego toma otra decisión a partir de nuevas observaciones. Su interfaz de entrada no requiere un mapa anotado con las coordenadas del refrigerador.

Estos enfoques pueden combinarse. Un mapa representa información del entorno; un modelo entrenado procesa información. Un sistema puede utilizar ambos. Aquí nos centramos en LightNav, guiado por imágenes, y en la capa de ejecución que gestiona las coordenadas y las colisiones.

En los experimentos, MuJoCo proporciona la pose real del robot para la transformación de trayectorias, la generación de imágenes de la cámara y los registros. La geometría de la escena permite comprobar las colisiones. Las coordenadas del refrigerador utilizadas para la evaluación no se pasan al modelo como pista oculta. **El modelo propone una trayectoria a partir de imágenes y lenguaje; la capa de integración conecta esa propuesta con el movimiento simulado.**

## 7.1.4 Uso de imágenes anteriores y desplazamiento para ver más

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.1_VLN_Fundamentals/assets/images/03-observe-remember-act.jpg" alt="Changing viewpoints and visual history" /></div>

*Figura 7.1-2. Los cambios de posición y orientación revelan nuevas vistas, mientras que las imágenes anteriores proporcionan pistas para decisiones posteriores.*

### Algo que falta en la vista actual puede haber aparecido antes

Una cámara captura solo una parte del espacio que tiene delante. Al entrar en una habitación, el robot puede ver un sofá. En la entrada puede descubrir un refrigerador detrás de la puerta. Tras otro giro, el refrigerador puede volver a salir de la imagen. Por lo tanto, la imagen actual no puede describir toda la habitación ni todo lo que el robot ya ha visto. Esto es la **observabilidad parcial**: la salida actual de los sensores revela solo una parte del estado del entorno.

El **historial visual** es el conjunto ordenado de imágenes de la cámara recopiladas durante esta tarea de navegación. «Un sofá al principio», «un refrigerador en la entrada» y «una pared después de girar» forman un historial visual. Estas observaciones proceden de la ejecución actual; las imágenes utilizadas para entrenar el modelo son una fuente de información diferente.

El sistema guarda las observaciones y selecciona algunas para acompañar la imagen actual y la instrucción. Si el refrigerador desaparece temporalmente de la vista, una imagen anterior que lo contenga aún puede ayudar en la siguiente decisión. Las imágenes consecutivas también proporcionan pistas sobre cómo cambió el punto de vista.

Es necesario comprobar en las salidas del modelo si utiliza correctamente esas pistas. Guardar imágenes no produce automáticamente un inventario preciso de todas las regiones exploradas. El capítulo 7.2 explica cómo LightNav selecciona el historial y procesa de forma diferente las vistas recientes y las más antiguas.

El orden importa. Una imagen anterior puede ser útil; presentarla como una observación recién capturada o alterar la secuencia proporciona indicaciones temporales incorrectas. Es normal obtener imágenes similares mientras el robot está inmóvil. Esto debe distinguirse de enviar dos veces el mismo registro de captura.

### Una acción puede revelar el entorno

Si un sofá bloquea la zona detrás de una puerta, es posible que la imagen actual no revele si hay un refrigerador allí. Desplazarse a un punto de vista que deje ver la abertura cambia tanto la posición del robot como la información de su siguiente imagen.

Por lo tanto, un giro puede evaluarse de dos maneras:

1. ¿Ayudó al robot a acercarse al objetivo?
2. ¿Dejó ver una zona que antes estaba oculta?

La segunda pregunta requiere comparar imágenes reales de antes y después del movimiento. Un giro predicho por sí solo no demuestra que la exploración haya sido útil.

### Ver un objetivo y caber por una abertura son cuestiones distintas

Elevar una cámara puede revelar el refrigerador por encima de un sofá. Pasar por una puerta depende de la anchura del vehículo, su orientación y los obstáculos. La cámara virtual aquí está a unos 1 m de altura y el cuerpo del DM-H65 tiene aproximadamente 0,49 m de ancho. Las comprobaciones de colisión también abarcan las ruedas y los espacios que ocupan las ruedas giratorias.

Al adaptar un chasis, comprueba por separado si la imagen proporciona indicios útiles del objetivo, si todo el robot cabe a lo largo de la ruta y si el controlador puede seguirla.

### ¿Qué información se realimenta exactamente en el bucle?

Hay dos flujos de retroalimentación. El **modelo** recibe nuevas imágenes de la cámara después del movimiento y las utiliza para su siguiente predicción. El **controlador** recibe continuamente la posición y orientación actuales del robot para corregir el error de seguimiento. Funcionan a distintas frecuencias, pero ambos deben corresponder al estado actual de la simulación.

Por ejemplo, el modelo propone una aproximación a la puerta. El controlador mueve el robot, la cámara genera una vista más cercana y la siguiente predicción utiliza esa vista para ajustar la aproximación. Las decisiones afectan al movimiento, el movimiento cambia las observaciones y las observaciones afectan a la siguiente decisión: este es el bucle cerrado.

La inferencia de LightNav puede tardar segundos, mientras que el controlador se actualiza cada pocas decenas de milisegundos. El sistema puede seguir una ruta existente durante la inferencia mientras esa ruta siga siendo válida. Se detiene cuando la ruta se agota, caduca o deja de ser segura. El capítulo 7.3 presenta la demostración en funcionamiento que utiliza esta disposición asíncrona.

## 7.1.5 ¿Dónde puede ser útil la VLN?

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.1_VLN_Fundamentals/assets/images/02-vln-applications.jpg" alt="Applications of vision-language navigation" /></div>

*Figura 7.1-3. Aplicaciones en asistencia doméstica, reparto, búsqueda, inspección y movilidad asistida.*

| Entorno | Ejemplo de solicitud | Cuestiones de implementación |
| --- | --- | --- |
| Asistencia doméstica | «Espera junto al refrigerador de la cocina». | Objetos ambiguos, oclusión por muebles, niños, mascotas y privacidad |
| Reparto en hoteles | «Ve al mostrador de atención junto al ascensor». | Distribuciones similares, control de acceso, interacción con el ascensor y personas |
| Búsqueda en almacenes | «Encuentra la estantería azul cerca de la zona de carga». | Coincidencia de atributos, anchura de los pasillos y cambios en la ubicación del inventario |
| Inspección de instalaciones | «Ve al armario eléctrico de la derecha y toma una foto». | Pose de llegada, ángulo de la cámara, autorización y recuperación ante fallos |
| Movilidad asistida | «Llévame al espacio despejado a la derecha de la entrada». | Comodidad, parada fiable y toma de control |

El lenguaje natural permite a los usuarios expresar su intención sin memorizar identificadores de mapa, coordenadas ni una interfaz compleja. También introduce ambigüedad y el reconocimiento visual puede fallar. El diseño de la aplicación debe establecer si la cámara puede observar el objetivo, si la instrucción puede convertirse en condiciones medibles, cómo se gestionan los fallos y cómo detiene el usuario la tarea.

Parte de la necesidad y trabaja hacia atrás. Para el reparto a ubicaciones fijas pueden bastar una lista de destinos y un planificador. Las descripciones frecuentes de objetos nuevos hacen más valiosos la comprensión del lenguaje y el reconocimiento de categorías abiertas. La VLN es útil cuando reduce una carga concreta para el usuario y puede gestionar la incertidumbre resultante.

**Ejercicio de aplicación:** Elige uno de los entornos anteriores. Escribe una solicitud ordinaria, una solicitud ambigua y otra que la cámara actual no pueda atender. Explica qué condiciones necesitan aclaración.

## 7.1.6 Evaluación de «Lo encontró y se detuvo a su lado»

Distingue cuatro resultados antes de evaluar una ejecución:

| Resultado | Evidencia que se debe comprobar |
| --- | --- |
| Predicción válida del modelo | Asociación correcta entre solicitud y respuesta, tokens decodificables y valores finitos de la ruta |
| Funcionamiento en bucle cerrado | Las predicciones afectan al movimiento, que produce nuevas observaciones y predicciones posteriores |
| Aproximación al objetivo | El movimiento real reduce la distancia al objetivo medida de forma independiente |
| Éxito de la tarea | Se cumplen todas las condiciones prerregistradas de relación con el objetivo, finalización, parada estable y colisión |

Una orden de parada del modelo solicita finalizar la tarea; una orden de parada del usuario la cancela. Un evaluador también debe inspeccionar la posición de parada y el registro de movimiento. Si la tarea del refrigerador no tiene una región de evaluación registrada, informa de la aproximación y la parada observadas sin utilizar las coordenadas de otro objetivo para asignar una puntuación.

### Tasa de éxito: SR

Para $N$ ensayos independientes, sea $S_i=1$ para el éxito y $S_i=0$ para el fallo:

$$
\mathrm{SR}=\frac{1}{N}\sum_{i=1}^{N}S_i.
$$

Seis éxitos en diez ensayos dan una SR de 0,6. Define los estados iniciales, los objetivos, los límites de recursos y las reglas de puntuación antes de las pruebas y, después, informa de todos los resultados. Un vídeo seleccionado de una ejecución exitosa no permite estimar la tasa de éxito global.

### Éxito ponderado por la longitud de la ruta: SPL

Un robot que logra su objetivo aún puede tomar un largo desvío. SPL combina el éxito y la eficiencia de la ruta:

$$
\mathrm{SPL}=\frac{1}{N}\sum_{i=1}^{N}S_i\frac{L_i}{\max(P_i,L_i)}.
$$

$L_i$ es la ruta viable más corta desde el inicio hasta una región de objetivo válida, y $P_i$ es la distancia real recorrida, en las mismas unidades. Una ruta exitosa de 3 m con una ruta viable más corta de 2 m aporta aproximadamente 0,667. Un fallo aporta cero. La ruta más corta debe tener en cuenta los muebles y los pasajes, en lugar de usar una línea recta que atraviese obstáculos.

Los conjuntos de evaluación definen distintas distancias de llegada, regiones de objetivo y condiciones de parada. Comprueba esas condiciones antes de comparar SR o SPL.

## Repaso y autoevaluación

La tarea del refrigerador conecta los objetivos expresados en lenguaje, las imágenes actuales, el historial visual, las decisiones del modelo y la retroalimentación del movimiento. El modelo propone acciones, el controlador sigue una referencia mediante la retroalimentación de la pose y las nuevas imágenes sirven para tomar decisiones posteriores. La predicción, el funcionamiento en bucle cerrado, la aproximación y la finalización de la tarea se evalúan por separado.

1. ¿Qué contiene el historial visual y en qué se diferencia de los datos de entrenamiento y de un mapa?
2. ¿Por qué detectar el refrigerador sigue dejando pendiente el problema de elegir un lugar de parada accesible?
3. ¿Qué retroalimentación recibe el modelo y cuál recibe el controlador?
4. ¿Cómo podrían mostrar las imágenes anteriores y posteriores a un giro si este redujo la oclusión?
5. ¿Qué contribución a SPL aporta una ruta exitosa de 4 m si la ruta viable más corta es de 2 m?
6. ¿Por qué registrar por separado la orden de parada del modelo, la orden de parada del usuario y el éxito de la tarea?

**Entregables:** Desglosa la instrucción del refrigerador, describe una posible secuencia de observaciones y define las condiciones de funcionamiento y las reglas de evaluación para una aplicación.

## Lecturas adicionales

- [Artículo de R2R](https://arxiv.org/abs/1711.07280): instrucciones de ruta en lenguaje natural y navegación.
- [Recomendaciones de evaluación de Habitat](https://arxiv.org/abs/1807.06757): medidas de éxito y eficiencia de la ruta.
- [Implementación oficial de VLN-CE](https://github.com/jacobkrantz/VLN-CE): navegación en entornos continuos.
- [Artículo de LightNav-0](https://arxiv.org/html/2608.30935v2): el algoritmo utilizado en este módulo.

[Volver a M7](/es/jetson_mobile_robot_vision_language_navigation_overview) · [7.2 Comprender LightNav-0](/es/jetson_mobile_robot_semantic_grounding_learned_vln)

---

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diferentes tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender distintas preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
