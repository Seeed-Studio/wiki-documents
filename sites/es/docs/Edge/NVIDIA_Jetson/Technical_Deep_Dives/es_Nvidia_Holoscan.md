---
description: 'Presentación de NVIDIA Holoscan, la plataforma de procesamiento de sensores en tiempo real e IA física: Holoscan Sensor Bridge, operadores del SDK de Holoscan, transferencia de datos sin copia, aislamiento de GPU con asignación fija de núcleos de CPU, contratos temporales de múltiples frecuencias, el ecosistema HoloHub y una demostración de detección de objetos con YOLOX Nano ejecutada en Jetson Orin Nano Super a 30,3 FPS.'
title: NVIDIA Holoscan
keywords:
  - jetson
  - holoscan
  - IA física
  - puente de sensores
  - hsb
  - tiempo real
  - baja latencia
  - sin copia
  - operador
  - holohub
  - tensorrt
  - yolox
  - contrato temporal
  - contexto verde de CUDA
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_holoscan
last_update:
  date: 12/31/2026
  author: youjiang
createdAt: '2026-12-31'
url: https://wiki.seeedstudio.com/es/jetson_holoscan/
updatedAt: '2026-12-31'
---

## Antecedentes e introducción

NVIDIA Holoscan es una plataforma de hardware y software para el procesamiento de datos de sensores en tiempo real y la IA física. Se utiliza principalmente para crear aplicaciones de IA de alto rendimiento, baja latencia y fusión de múltiples sensores.

Puede recopilar, transmitir, preprocesar, ejecutar inferencias de IA, fusionar y visualizar datos producidos por cámaras, LiDAR, IMU, sensores ultrasónicos y otros dispositivos, así como generar acciones de control a partir de ellos, mientras utiliza la GPU de NVIDIA para acelerar toda la canalización de procesamiento.

Holoscan se centró originalmente en dispositivos médicos y desde entonces se ha expandido a la robótica, la inspección industrial, los instrumentos científicos y otros campos. Su valor reside en organizar una amplia gama de tecnologías de computación y transferencia de datos de bajo nivel en un único marco unificado de procesamiento en tiempo real.

## ¿Por qué Holoscan?

En un sistema tradicional de IA en el borde, la inferencia de IA a partir de datos sin procesar de sensores suele pasar por varias etapas de procesamiento. Tomemos como ejemplo una aplicación de visión artificial: la imagen capturada por la cámara debe pasar por la recepción del controlador, el almacenamiento en búfer, el preprocesamiento de imágenes, la inferencia de IA y el posprocesamiento antes de producir un resultado de detección.

Cuando un sistema conecta varios sensores de alta velocidad, la arquitectura tradicional tiende a presentar los siguientes problemas:

- **Alta sobrecarga de transferencia de datos:** las copias repetidas en memoria pueden consumir una gran cantidad de recursos del sistema.
- **Alta carga de CPU:** la recepción y conversión de datos y la planificación de tareas pueden consumir una capacidad de cómputo considerable de la CPU.
- **Alta latencia de extremo a extremo:** incluso si el modelo de IA realiza inferencias rápidamente, la cadena de procesamiento completa puede seguir teniendo una latencia considerable.
- **Dificultad para fusionar múltiples sensores:** los distintos tipos de sensores utilizan diferentes formatos de datos, protocolos de transporte y frecuencias de adquisición.
- **Rendimiento insuficiente en tiempo real:** cuando se ejecutan varias tareas en paralelo, las variaciones en la carga del sistema pueden provocar fluctuaciones en la latencia de procesamiento.

El objetivo de diseño de Holoscan no se limita a acelerar la inferencia de IA. En cambio, optimiza toda la cadena de procesamiento de datos, desde la entrada del sensor hasta la salida del resultado del cómputo. En comparación con otros marcos de aceleración, Holoscan presta más atención a la entrada de datos.

## NVIDIA Holoscan Sensor Bridge

[NVIDIA Holoscan Sensor Bridge (HSB)](https://docs.nvidia.com/holoscan/sensor-bridge/getting-started/introduction) es una tecnología de sensores basada en Ethernet diseñada para la transmisión de datos en tiempo real y para simplificar la fusión de sensores de alta velocidad y la integración de actuadores en plataformas de IA en el borde de NVIDIA. Proporciona API estándar y software de código abierto que transmiten datos de sensores de alta velocidad directamente a la memoria de la GPU a través de una interfaz FPGA.

HSB se puede utilizar para integrar diversos sensores y actuadores, como cámaras, LiDAR, motores y ADC/DAC de RF. Las interfaces compatibles exactas dependen del diseño del hardware FPGA y de la implementación del firmware.

<div align="center"><img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/hsb.PNG" alt="NVIDIA Holoscan Sensor Bridge architecture: sensors and actuators on the left, the HSB bridge in the middle, and edge and data center systems on the right" /></div>

<div align="center"><img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/data_transfer.PNG" alt="Comparison between traditional sensor data transfer routed through CPU memory and HSB-based direct transfer into GPU memory" /></div>

Ten en cuenta que HSB no es un requisito obligatorio para utilizar el SDK de Holoscan. Los desarrolladores también pueden adquirir datos mediante USB, MIPI CSI, GMSL y otros métodos, y después introducirlos en la canalización de procesamiento de software de Holoscan.

## SDK de NVIDIA Holoscan

El [SDK de Holoscan](https://docs.nvidia.com/clara-holoscan/sdk-user-guide/index.html) es un marco de desarrollo de software para el procesamiento de flujos de datos en tiempo real. Divide una tarea compleja de procesamiento de datos en unidades de cómputo independientes y las conecta mediante un grafo de flujo de datos para formar una canalización completa de procesamiento de aplicaciones.

Un **operador** es la unidad básica de procesamiento de una aplicación de Holoscan. Cada operador puede encargarse de una tarea independiente, como la adquisición de imágenes, la conversión de formatos de imagen, la inferencia de IA, la fusión de datos o la visualización.

<div align="center"><img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/holoscan_software.PNG" alt="Holoscan SDK layered architecture: accelerated libraries, I/O/AI/visualization libraries, operators, Python/C++/Graph Composer interfaces, and reference applications" /></div>

Cabe destacar que Holoscan SDK 5.x refuerza aún más la arquitectura de procesamiento de datos en tiempo real para aplicaciones de IA física. Introduce el mecanismo de comunicación entre procesos sin copia HoloMQ y el contrato temporal, lo que permite a los desarrolladores describir de forma más explícita cuándo se activa una tarea de procesamiento, qué muestras de entrada se seleccionan y cómo se gestionan los datos obsoletos.

## ¿Cómo se logra el cómputo en tiempo real con baja latencia?

Para las aplicaciones de IA física, la capacidad de cómputo por sí sola no es suficiente. La velocidad de procesamiento no es la única métrica importante; también lo es que el sistema pueda completar el procesamiento de datos dentro del tiempo previsto. Holoscan optimiza la capacidad de cómputo en tiempo real de todo el sistema principalmente mediante los siguientes mecanismos.

### Transferencia de datos sin copia

El procesamiento tradicional puede requerir copiar datos repetidamente entre distintos espacios de memoria. En el caso de imágenes de alta resolución y alta frecuencia de fotogramas y de datos de sensores multicanal, estas copias introducen latencia adicional y consumen ancho de banda de memoria. Mediante la comunicación sin copia, la gestión de memoria de la GPU y tecnologías compatibles de transferencia directa de datos, Holoscan minimiza el movimiento innecesario de datos, de modo que se dedican más recursos de cómputo a las tareas reales de procesamiento de datos.

### Aislamiento de recursos de GPU y asignación fija de núcleos de CPU

Cuando varios modelos de IA, algoritmos de visión y tareas de control se ejecutan simultáneamente, pueden competir por los recursos de GPU y CPU, lo que provoca fluctuaciones en los tiempos de ejecución de las tareas. Holoscan puede combinar tecnologías como CUDA Green Contexts y la asignación fija de núcleos de CPU para distribuir adecuadamente los recursos de cómputo y reducir las interferencias entre las distintas tareas de cómputo.

<div align="center"><img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/data_flow.png" alt="GPU resource isolation with CUDA green contexts and CPU core pinning for concurrent sensing, fusion, and control tasks" /></div>

Por ejemplo, puedes asignar los recursos de GPU correspondientes a las tareas de percepción visual, fusión de sensores y control de robots, y fijar algunas tareas de cómputo a núcleos de CPU dedicados, de modo que otras tareas en segundo plano tengan menos impacto en la ruta crítica de cómputo.

La importancia de este mecanismo no solo radica en reducir la latencia media, sino también en reducir su variabilidad y mejorar la previsibilidad del funcionamiento del sistema.

### Procesamiento de sensores con múltiples frecuencias

En las aplicaciones reales, los distintos sensores suelen tener diferentes frecuencias de adquisición. Establecer relaciones temporales correctas entre datos de distintas frecuencias es un desafío clave en la fusión de múltiples sensores. Holoscan SDK 5.x utiliza contratos temporales para describir cuándo se ejecutan los operadores, cómo se seleccionan las muestras de entrada y cómo se gestionan los datos anómalos, y valida estas reglas antes de que se ejecute la canalización. Esto ayuda a los desarrolladores a crear sistemas de procesamiento de sensores con múltiples frecuencias más fiables.

## HoloHub: ecosistema para desarrolladores

[HoloHub](https://github.com/nvidia-holoscan/holohub) es el ecosistema abierto para desarrolladores creado en torno a Holoscan. Proporciona a los desarrolladores aplicaciones de referencia, tutoriales de desarrollo, módulos funcionales y recursos de evaluación comparativa del rendimiento.

<div align="center"><img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/holohub.png" alt="HoloHub source registry and discovery center linking applications, tutorials, benchmarks, sensor bridge, finance, partner modules, the SDK, and the archive" /></div>

Los desarrolladores pueden utilizar estos recursos de código abierto para aprender rápidamente cómo se desarrollan las aplicaciones de Holoscan y crear sus propias aplicaciones de IA en tiempo real a partir de los ejemplos existentes.

## Relación de Holoscan con otras plataformas de NVIDIA

NVIDIA ya cuenta con numerosos marcos tecnológicos, incluidos CUDA, TensorRT, DeepStream e Isaac ROS. Entonces, ¿qué lugar ocupa Holoscan en el ecosistema tecnológico general de NVIDIA?

Estas tecnologías no se sustituyen entre sí; son componentes tecnológicos dirigidos a distintas capas y requisitos de aplicación. Por ejemplo, en un sistema robótico basado en Jetson, puedes utilizar Holoscan para crear una canalización de procesamiento de sensores en tiempo real, utilizar TensorRT para acelerar la inferencia de modelos de IA e interactuar con módulos de navegación, planificación de movimiento y control del robot mediante ROS 2.

## Caso práctico: creación de un flujo de trabajo de detección de objetos con Holoscan

Después de repasar los conceptos básicos y los principios de funcionamiento de Holoscan, veamos un ejemplo sencillo de detección de objetos para comprender cómo Holoscan crea una aplicación de IA en tiempo real en Jetson.

Este ejemplo utiliza NVIDIA Jetson Orin Nano Super como plataforma de cómputo. Crea una canalización de procesamiento de vídeo con el SDK de Holoscan, acelera el modelo de detección de objetos YOLOX Nano con TensorRT y permite la decodificación de vídeo, la detección de objetos y la visualización de resultados en tiempo real.

### Entorno de prueba

| Elemento | Configuración |
|---|---|
| Plataforma de hardware | Jetson Orin Nano Super 8GB |
| Sistema operativo | JetPack 7.2 |
| SDK de Holoscan | 5.1.0 (núcleo) |
| CUDA | 13.2 |
| TensorRT | 10.16 |
| Modelo de IA | YOLOX Nano |
| Precisión de inferencia | FP16 |
| Resolución de vídeo | 1280 × 720 |

### Diseño del flujo de trabajo

En Holoscan, la aplicación completa de detección de objetos se puede dividir en tres operadores independientes conectados mediante un grafo de flujo de datos.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/workflow.png" alt="Object detection workflow: Video Input, Reader Operator, Detect Operator, Screen Operator, and Result Display" /></div>

Cada operador se encarga de una tarea relativamente independiente.

- **Operador de lectura:** lee un archivo de vídeo local, decodifica el vídeo mediante el decodificador de vídeo por hardware de Jetson y genera datos de imagen de forma continua.
- **Operador de detección:** preprocesa la imagen de entrada, llama a TensorRT para realizar la inferencia de IA, ejecuta el posprocesamiento y dibuja cuadros de detección, clases de objetos y puntuaciones de confianza sobre la imagen original.
- **Operador de pantalla:** recibe la imagen procesada y el número de objetos detectados, y muestra los resultados de la detección en la pantalla en tiempo real.

Con este diseño modular, los desarrolladores pueden desarrollar, depurar y reutilizar distintos operadores de forma independiente, y ajustar con flexibilidad el flujo de procesamiento de toda la aplicación según los requisitos reales.

### Creación de la aplicación con Holoscan

El SDK de Holoscan proporciona interfaces de desarrollo tanto para Python como para C++. Aquí usamos Python como ejemplo para mostrar cómo definir operadores y construir el grafo de flujo de datos.

Primero, definimos un operador de detección de objetos.

```Python
import holoscan as hs

class Detect(hs.Operator):
    frame = hs.Input(hs.pyobject)
    result = hs.Output(hs.pyobject)

    def compute(self, ctx):
        image = self.frame.receive_data()
        count = detector.draw(image)
        self.result.emit((image, count))
```

En el código anterior:

- `hs.Input()` y `hs.Output()` definen los puertos de entrada y salida del operador, respectivamente.
- `compute()` define la lógica de procesamiento principal del operador.
- `receive_data()` recibe la imagen del operador anterior.
- `detector.draw()` llama a la rutina encapsulada de inferencia con TensorRT y posprocesamiento en este ejemplo.
- `emit()` envía el resultado del procesamiento al operador siguiente.

Después de definir todos los operadores, el siguiente código los organiza en un flujo de trabajo completo de detección de objetos.

```Python
# Create the data-flow graph
graph = hs.Graph("road_detection")

# Create Operators
reader = graph.op(Reader, "reader")
detect = graph.op(Detect, "detect")
screen = graph.op(Screen, "screen")

# Establish data connections between Operators
graph.add_flow(reader.frame, detect.frame)
graph.add_flow(detect.result, screen.result)

# Compile and run the application
plan = hs.compile(graph)
session = hs.run(plan)
```

Como puedes ver, la lógica de procesamiento de toda la aplicación se corresponde directamente con el grafo de flujo de datos anterior. El desarrollador define la función de cada operador, las relaciones de transferencia de datos y las condiciones de ejecución; Holoscan organiza y programa la aplicación según estas definiciones.

Además, Holoscan 5.1 puede controlar el ritmo de ejecución de los operadores mediante contratos temporales. Por ejemplo, añade el siguiente código al operador de lectura de vídeo:

```Plain Text
def contract(self):
    return hs.Contract().trigger(
        hs.OnClock(period=hs.time.ms(33))
    ).complete_after(622)
```

Este código configura el operador de lectura de vídeo para que se active una vez cada 33 milisegundos y finalice después de 622 ejecuciones, de modo que el vídeo se procese a una velocidad cercana a 30 FPS. En aplicaciones multisensor más complejas, los desarrolladores también pueden usar contratos temporales para definir las condiciones de activación, la selección de muestras y las reglas de sincronización de datos para distintos flujos de sensores.

<div align="center"><img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/run.gif" alt="Real-time YOLOX Nano road vehicle detection on Jetson Orin Nano Super with bounding boxes, class labels, and confidence scores" /></div>

Como se muestra arriba, Jetson puede reconocer coches, camiones y otros objetos en la carretera en tiempo real, y anotar la posición, la clase y la confianza de cada objeto en el fotograma de vídeo.

En este experimento, Jetson Orin Nano Super completó el procesamiento de los 622 fotogramas del vídeo y alcanzó una velocidad real de **30,3 FPS**, lo que cumple el requisito de procesamiento en tiempo real a la velocidad de reproducción original del vídeo.

Durante todo el proceso, la decodificación de vídeo, el preprocesamiento de imágenes, la inferencia de IA, el posprocesamiento y la visualización de resultados se realizaron localmente en Jetson, sin depender de recursos de cómputo en la nube. Esto demuestra plenamente la capacidad de cómputo de Jetson en aplicaciones de visión con IA en el borde.

Para consultar el proyecto de demostración completo, visita: [Descargar el proyecto completo de ejemplo de detección de objetos (código fuente, modelo e instrucciones de implementación)](https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/Jetson-Road-Demo.zip)

## Conclusión

A medida que la inteligencia artificial pasa gradualmente del mundo digital al mundo físico, el desafío al que se enfrentan los dispositivos de computación en el borde ya no consiste solo en cómo ejecutar modelos de IA más grandes, sino en cómo completar todo el proceso de cómputo, desde la percepción del entorno hasta la toma de decisiones inteligentes, de forma más eficiente y fiable. Holoscan puede servir como una base técnica importante para crear robots de nueva generación, dispositivos médicos inteligentes, sistemas de visión industrial y aplicaciones de IA física.

## Referencias

- https://docs.nvidia.com/holoscan/sdk-user-guide/introduction/overview
- https://nvidia-holoscan.github.io/#overview
- https://docs.nvidia.com/holoscan/sensor-bridge/getting-started/introduction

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
