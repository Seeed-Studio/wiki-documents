---
title: "Estimación de pose 6D nativa NVlabs FoundationPose en Jetson a partir de RGB-D"
description: "Curso integral de robótica móvil: 4.5 FoundationPose nativo de NVlabs: de RGB-D a la pose 6D"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_native_foundationpose_d_pose
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 4.5 FoundationPose nativo de NVlabs: de RGB-D a la pose 6D

## Objetivos del capítulo

### Punto de entrada al código del curso

Ejecuta este capítulo desde el código fuente clonado del curso; indica la ruta local de tu copia externa de FoundationPose:

```bash
export M4_CODE_ROOT="$HOME/mobile-robot-full-stack-course/docs/M04-AI-Vision-And-Edge-Acceleration/code"
export FOUNDATIONPOSE_DIR="$HOME/third_party/FoundationPose"
export PYTHON=python3
cd "$M4_CODE_ROOT"
./scripts/setup_workspace.sh
```

Este capítulo utiliza directamente FoundationPose de NVlabs/PyTorch para convertir imágenes RGB-D, parámetros intrínsecos de la cámara, una máscara de instancia y la malla CAD de un objeto conocido en su pose 6D en el sistema de coordenadas de la cámara. El curso conserva el adaptador ROS 2 `bev_pose` y también proporciona un MVP independiente más fácil de reproducir para que puedas comprender el algoritmo antes de conectar los tópicos de ROS.

Al completar este capítulo, deberías poder:

- Explicar la pose 6D mediante traslación, rotación, matrices homogéneas y cuaterniones.
- Describir las funciones de RGB, profundidad, CameraInfo, una máscara de instancia y una malla CAD.
- Distinguir la inicialización `register` del primer fotograma del seguimiento posterior con `track_one` en FoundationPose.
- Preparar la copia de NVlabs, los pesos, las extensiones CUDA y los datos de ejemplo Mustard en un Jetson.
- Ejecutar el MVP mínimo y leer su `report.json` y las imágenes de pose del primer y último fotograma.
- Comprender cómo `bev_pose` publica los resultados del modelo como `PoseStamped`, `Detection3DArray` y TF.

## 1. Fundamentos de la pose 6D

La pose 6D de un cuerpo rígido consta de una traslación tridimensional y una rotación tridimensional:

```text
t = (x, y, z)
R = 3×3 rotation matrix
T_cam_obj = [[R, t], [0, 0, 0, 1]]
```

Un punto `p_obj` en el sistema de coordenadas del objeto se ubica en el sistema de coordenadas de la cámara tras la transformación de pose:

```text
p_cam = R · p_obj + t
```

ROS 2 suele representar las poses con `geometry_msgs/Pose`, donde la rotación se almacena como un cuaternión en el orden `x,y,z,w`. Un cuaternión debe ser finito y estar normalizado; `q` y `-q` representan la misma rotación. El campo `header.frame_id` del mensaje de pose es igual de importante: una posición en el sistema de coordenadas de la cámara debe transformarse mediante TF y los parámetros extrínsecos calibrados de la cámara antes de poder utilizarse para planificar movimientos de la base del robot o del manipulador.

### Cajas delimitadoras, máscaras semánticas y máscaras de instancia

| Entrada | Qué representa | Función en FoundationPose |
| --- | --- | --- |
| Caja delimitadora | La región rectangular del objetivo en la imagen | Proporciona una región de búsqueda o una referencia para la inicialización |
| Máscara semántica | La clase de cada píxel | Describe categorías como carretera, pared o mesa |
| Máscara de instancia | Los píxeles pertenecientes a un objeto específico | Extrae la profundidad del objetivo y se convierte en `ob_mask` para `register` |

La máscara semántica de carretera del capítulo 4.3 no puede utilizarse directamente como máscara de instancia para un router o una botella. Una máscara de instancia del objetivo debe cubrir un solo objeto y tener la misma resolución y alineación que RGB y profundidad.

### Funciones de RGB, profundidad y CameraInfo

- RGB proporciona textura y apariencia para comparar la imagen observada con el modelo renderizado.
- La profundidad proporciona la distancia de cada píxel, lo que permite reconstruir una región 2D como puntos 3D.
- `CameraInfo.K` proporciona las distancias focales y el punto principal, que definen cómo se retroproyectan los píxeles al sistema de coordenadas de la cámara.
- La malla CAD proporciona la geometría del objeto, las normales de superficie, la escala física y un modelo renderizable.

Sin profundidad, es difícil determinar la escala y la distancia a partir de una región 2D. Sin parámetros intrínsecos, los píxeles de profundidad no pueden transformarse correctamente al sistema de coordenadas de la cámara. Sin una máscara de instancia, el fondo y los objetos vecinos interfieren con el registro.

## 2. El algoritmo FoundationPose

FoundationPose combina un modelo del objeto y la observación actual en un flujo híbrido de geometría y aprendizaje automático. El artículo analiza tanto las entradas basadas en modelos como las que no lo están: el funcionamiento basado en modelos utiliza un CAD o una malla conocidos, mientras que el funcionamiento sin modelo puede construir una representación del objeto a partir de imágenes de referencia. El MVP del curso sigue el enfoque basado en modelos y utiliza la malla preparada `textured_simple.obj`.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.4_Isaac_ROS_FoundationPose_and_Acceleration/images/foundationpose_paper_pipeline.png" alt="FoundationPose paper Figure 2: pose hypotheses, refinement, scoring, and tracking" /></div>

*Figura: flujo unificado de estimación y seguimiento de FoundationPose. Fuente: [artículo de FoundationPose, arXiv 2312.08344](https://arxiv.org/abs/2312.08344), figura 2. El primer fotograma parte de candidatos de pose globales; los fotogramas posteriores parten de la pose anterior.*

### `register` del primer fotograma

`register` recibe:

```text
RGB + aligned depth + camera K + object instance mask + mesh
```

Los pasos principales son:

1. Estimar el centro 3D aproximado del objetivo a partir de la máscara de instancia y la profundidad.
2. Generar hipótesis de pose a partir de puntos de vista muestreados en una icosfera y rotaciones en el plano.
3. Utilizar la red de refinamiento para comparar los modelos renderizados con la observación RGB-D real y actualizar iterativamente la traslación y la rotación.
4. Utilizar la red de puntuación para clasificar las poses candidatas y seleccionar el resultado del fotograma actual.

Por tanto, una caja delimitadora es solo una referencia 2D; la salida final es un `T_cam_obj` que contiene la distancia métrica, la escala y la orientación.

### `track_one` posterior

El seguimiento ya no parte de la cuadrícula global completa de poses. Utiliza la pose del fotograma anterior como punto de partida y se concentra en actualizaciones locales. El registro del primer fotograma suele evaluar más candidatos con más iteraciones de refinamiento, mientras que el seguimiento posterior requiere menos cómputo. El script del curso registra `register_ms` y `track_ms` por separado para que las dos etapas no se mezclen en una sola cifra de frecuencia de fotogramas.

Las interfaces oficiales pueden consultarse en [`estimater.py` de NVlabs](https://github.com/NVlabs/FoundationPose/blob/main/estimater.py) y en el [`run_demo.py` oficial](https://github.com/NVlabs/FoundationPose/blob/main/run_demo.py):

```python
pose = est.register(K=K, rgb=rgb, depth=depth, ob_mask=mask, iteration=5)
pose = est.track_one(rgb=rgb, depth=depth, K=K, iteration=2)
```

### Fuentes habituales de error

- Los objetos simétricos pueden presentar apariencias similares con distintas rotaciones.
- La oclusión o las máscaras que incluyen el fondo hacen que la clasificación de candidatos sea menos fiable.
- La desalineación entre RGB y profundidad, las unidades de profundidad incorrectas o un CameraInfo que no corresponda generan desplazamientos 3D sistemáticos.
- Si las unidades o la orientación de la malla CAD no coinciden con las del objeto real, la dirección de la pose puede parecer plausible mientras que la distancia y la escala siguen siendo incorrectas en términos generales.

## 3. Entorno del MVP en Jetson

La plataforma objetivo del curso es un Seeed reComputer Robotics J501 con Jetson AGX Orin de 32 GB, JetPack 6.2.1 / L4T R36.4.4, CUDA 12.6 y Python 3.10. La copia de NVlabs está fijada al commit verificado para el curso:

```text
a1b694b83e633c2cb6115b9063d940a687759392
```

El MVP utiliza la siguiente estructura:

```text
$FOUNDATIONPOSE_DIR/
├── demo_data/mustard0/
├── weights/2023-10-28-18-33-37/model_best.pth
├── weights/2024-01-11-20-02-45/model_best.pth
└── mycpp/build/mycpp*.so
```

Las redes de refinamiento y puntuación cargan sus respectivos archivos `config.yml` y `model_best.pth`. `mycpp` agrupa los candidatos de pose, `nvdiffrast` realiza la rasterización en la GPU y PyTorch ejecuta las redes y los cálculos tensoriales.

## 4. Ejecutar el MVP mínimo

Los scripts del curso están en `code/scripts/m4/`. Ejecuta lo siguiente desde la raíz del módulo M4 en el Jetson:

```bash
cd "$M4_CODE_ROOT"

# Compatibility entry point; forwards to the MVP runner
bash scripts/m4/phase0_foundationpose_verify.sh --frames 8

# Recommended entry point
bash scripts/m4/run_m4_5_native_mvp.sh --frames 8
```

El script utiliza por defecto la secuencia grabada oficial Mustard de NVlabs. Ejecuta una llamada a `register`, seguida de varias llamadas a `track_one`. El directorio de salida es:

```text
output/m4/m45_native_mvp/
├── report.json
├── pose_0000.txt
├── pose_0001.txt
├── ...
├── frame_0000_pose.png
├── frame_0007_pose.png
└── debug/
```

Los campos importantes de `report.json` son:

| Campo | Significado |
| --- | --- |
| `register_ms` | Tiempo de inicialización de la pose global del primer fotograma |
| `track_ms` | Valores de latencia de seguimiento por fotograma |
| `track_fps` | Frecuencia de referencia calculada únicamente a partir de la latencia media de seguimiento |
| `first_pose` / `last_pose` | Transformaciones 4×4 de la cámara al objeto del primer y último fotograma |

El MVP reúne el ciclo de vida del algoritmo y sus resultados en un proceso reproducible: primero examina cómo el registro selecciona un candidato y después observa cómo el seguimiento utiliza el resultado anterior.

### Resultados de la ejecución de Mustard en Jetson

En el J501 / AGX Orin de 32 GB con JetPack 6.2.1 y CUDA 12.6, se ejecutó la secuencia RGB-D oficial `mustard0` durante 8 fotogramas con estos resultados:

| Elemento | Resultado medido |
| --- | --- |
| `register` del primer fotograma | 11050.90 ms |
| `track_one` posterior | 89.37–237.11 ms/fotograma, aproximadamente 120.43 ms/fotograma de media |
| Conversión a frecuencia de referencia del seguimiento | 8.30 FPS, que representa únicamente la latencia media de esta etapa de seguimiento |
| Salidas | 8 matrices de pose 4×4 con valores finitos, `report.json` e imágenes anotadas del primer y último fotograma |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.5_Native_FoundationPose_6D_Pose/images/m45_native_mustard_register.png" alt="Mustard first-frame register result" /></div>

*Figura: resultado del registro en el primer fotograma de la secuencia oficial Mustard. Fuente: `demo_data/mustard0` de NVlabs FoundationPose, generado por el script del curso en el Jetson.*

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.5_Native_FoundationPose_6D_Pose/images/m45_native_mustard_tracking.png" alt="Mustard subsequent tracking result" /></div>

*Figura: Resultado del seguimiento en el fotograma 8 de la misma secuencia. Interpreta por separado el registro del primer fotograma y la latencia del seguimiento posterior; 8,30 FPS no debe interpretarse como la frecuencia de fotogramas completa de una cámara RGB-D en tiempo real.*

El script exporta `PYTHONNOUSERSITE=1` de forma predeterminada para que una instalación de NumPy en el directorio de usuario no prevalezca sobre la del entorno conda. En JetPack 6.2.1, CUDA 12.6 y el paquete wheel actual de PyTorch difieren en los símbolos disponibles para la inversión de matrices de 3×3, por lo que el ejecutor utiliza una vía local de compatibilidad basada en la inversa analítica para las matrices de cámara y recorte de 3×3 que usa FoundationPose; la copia original de FoundationPose permanece sin cambios.

## 5. Malla CAD y escala

El modelo del objeto real del curso procede de un modelo CAD del GL.iNet GL-SFT1200 Opal. El archivo STEP de origen utiliza milímetros. El script de preprocesamiento escala la malla a metros y registra su origen y dimensiones en `object.yaml`. El entorno de ejecución no requiere un núcleo CAD; carga un archivo OBJ o `.npz` ya triangulado.

```bash
python3 scripts/m4/step_to_foundationpose_mesh.py models/m4/pose
bash scripts/m4/preprocess_mesh.sh
```

Comprueba al menos las siguientes propiedades:

1. Los arreglos de vértices y normales tienen la forma `(N,3)`.
2. Los índices de las caras se mantienen dentro de los límites del arreglo de vértices.
3. Las dimensiones de la caja delimitadora coinciden con el orden de magnitud del objeto físico.
4. Las antenas, los puertos y los ejes de la carcasa de la malla coinciden con el sistema de coordenadas del objeto real.

## 6. El adaptador ROS 2 `bev_pose`

El MVP independiente permite determinar si FoundationPose nativo puede procesar datos RGB-D y devolver una pose. El adaptador ROS 2 aborda cómo integrarlo en un grafo de percepción de un robot móvil. La relación principal entre sus nodos es:

```text
RGB ───────────────┐
aligned depth ─────┼─> foundationpose_node ─> PoseStamped
CameraInfo ────────┤                         ├─> Detection3DArray
object instance mask┘                         └─> camera_front → object TF
```

### Contrato de tópicos

| Dirección | Tópico | Tipo |
| --- | --- | --- |
| Entrada | `/perception/cameras/front/image` | `sensor_msgs/Image` |
| Entrada | `/perception/cameras/front/depth` | `sensor_msgs/Image`, profundidad métrica |
| Entrada | `/perception/cameras/front/camera_info` | `sensor_msgs/CameraInfo` |
| Entrada | `/perception/object_mask` | `sensor_msgs/Image`, máscara binaria de un solo objeto |
| Salida | `/perception/object_pose` | `geometry_msgs/PoseStamped` |
| Salida | `/perception/object_poses_3d` | `vision_msgs/Detection3DArray` |
| Salida | `/tf` | `camera_front → object` |

`foundationpose_engine.py` divide el ciclo de vida en `load_object_model`, `register` y `track`. `foundationpose_node.py` gestiona la sincronización de mensajes, la conversión de imágenes, la extracción de parámetros intrínsecos y la publicación de poses. Esto permite probar por separado el algoritmo, la validación de entradas y la comunicación ROS, en lugar de concentrar todas las funciones en una sola función de devolución de llamada.

## 7. Aplicaciones

| Escenario | Entradas necesarias | Función de la pose |
| --- | --- | --- |
| Agarre robótico | RGB-D, máscara de instancia del objeto objetivo, malla CAD, calibración mano-ojo | Transformar `T_cam_obj` en `T_base_obj` y generar una pose de agarre |
| Robots móviles | Profundidad alineada, CameraInfo, malla del objeto objetivo | Determinar la distancia, la orientación y la relación espacial del objeto objetivo con respecto a la base |
| Superposición AR/MR | RGB, parámetros intrínsecos de la cámara, malla del objeto objetivo | Superponer ejes o un modelo virtual sobre el objeto real |
| Inventario e inspección | Máscara de instancia del objeto objetivo, malla de referencia, seguimiento continuo | Detectar la presencia, los cambios de pose y la cobertura de puntos de vista |

Las cuatro aplicaciones dependen de la misma cadena: datos RGB-D correctos, una máscara de instancia fiable, un modelo escalado correctamente y calibración de coordenadas. Una pose en el sistema de coordenadas de la cámara no puede utilizarse directamente en la base del robot sin pasar por TF.

## 8. Preguntas y lecturas adicionales

1. ¿Por qué el primer fotograma necesita hipótesis de pose basadas en una icosfera, mientras que el seguimiento posterior puede utilizar el resultado anterior?
2. ¿Qué ocurre con el vector de traslación si la profundidad en metros se interpreta erróneamente como milímetros?
3. ¿Por qué un mapa de segmentación semántica no puede sustituir directamente a una máscara de instancia de un solo objeto?
4. En `T_base_obj = T_base_cam · T_cam_obj`, ¿qué transformación procede de la calibración y cuál de FoundationPose?

Referencias:

- [Artículo de FoundationPose, arXiv 2312.08344](https://arxiv.org/abs/2312.08344)
- [FoundationPose de NVlabs](https://github.com/NVlabs/FoundationPose)
- [FoundationPose de Isaac ROS](https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_pose_estimation)
- [`run_demo.py` oficial de FoundationPose](https://github.com/NVlabs/FoundationPose/blob/main/run_demo.py)

---

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintas formas de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
