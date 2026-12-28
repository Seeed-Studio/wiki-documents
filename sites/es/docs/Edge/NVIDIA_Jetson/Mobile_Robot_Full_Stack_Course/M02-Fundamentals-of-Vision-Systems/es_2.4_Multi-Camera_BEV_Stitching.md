---
title: "2.4 Unión BEV multicámara y fundamentos de percepción de visión envolvente"
description: "Curso integral de robótica móvil: 2.4 Unión BEV multicámara y fundamentos de percepción de visión envolvente"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_multi_camera_bev_stitching
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 2.4 Unión BEV multicámara y fundamentos de percepción de visión envolvente

## Descripción general del curso

La calibración responde a «cómo ve cada cámara, dónde está montada y hacia dónde apunta»; la unión responde a «cómo colocar lo que ven las cuatro cámaras en un solo mapa». Al finalizar la sección 2.3, `calib_results/` ya contiene los archivos de parámetros intrínsecos de las cuatro direcciones y un archivo `extrinsics.json`. Este capítulo pone esos parámetros en práctica: primero explica detalladamente la geometría de la proyección y la unión, y después ejecuta la vista cenital en tiempo real en Jetson.

### Antes de empezar: qué aprenderás en esta lección

| Etapa | Qué comprenderás | Qué podrás hacer al final |
| --- | --- | --- |
| Leer | Cómo la homografía $H$ relaciona los «puntos del suelo» con los «píxeles de la imagen» | Seguir cada paso de la proyección BEV y dejar de tratar la unión como una caja negra |
| Comprender | Por qué las vistas de las cuatro cámaras pueden compartir un mismo lienzo sin entrar en conflicto | Diagnosticar desalineaciones en las uniones, diferencias de brillo y huecos de cobertura |
| Ejecutar | Cómo `avm_ros2` utiliza los resultados de calibración y qué tópicos publica | Obtener una BEV en tiempo real en RViz2 y verificarla punto por punto |

Todo el proceso de percepción de visión envolvente puede dividirse en seis etapas: 4 entradas de ojo de pez → calibración de cámaras → corrección de la distorsión de ojo de pez → transformación de perspectiva / proyección BEV → unión y mezcla de imágenes → salida de una vista envolvente de 360°. **La sección 2.3 avanzada ya ha generado** `calib_results/{front,back,left,right}.json`, `extrinsics.json` y 4 archivos YAML `equidistant`. Este capítulo no vuelve a calibrar; solo utiliza estos archivos y ejecuta las últimas cuatro etapas para obtener una BEV en tiempo real.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.4_Multi-Camera_BEV_Stitching/images/SadCb2VUrocSAPxunAKcS5b1nNV.png" alt="Six-stage pipeline" /></div>

### Resultados de aprendizaje

- Comprender el significado geométrico de la homografía $H$ y explicar su relación con los parámetros intrínsecos y extrínsecos calculados en la sección 2.3.
- Comprender dónde reside lo «inverso» en el mapeo inverso de perspectiva (IPM): desde cada píxel del lienzo BEV, retroceder hasta la posición de muestreo en la imagen original de ojo de pez.
- Comprender la estrategia de fusión multicámara: selección exclusiva de la cámara responsable, banda de transición estrecha, ajuste de ganancia de brillo y refinamiento de las uniones, así como el problema que previene cada técnica.
- Ejecutar el proceso BEV en tiempo real de `avm_ros2` en Jetson y visualizar y verificar su salida en RViz2.
- Conocer los límites de validez de la suposición de planaridad y determinar qué contenido de una imagen BEV es fiable y cuál es solo un artefacto de proyección.
- Distinguir entre la BEV métrica, `valid_mask` y la vista de observación envolvente o de cuenco, y explicar por qué las regiones desconocidas no deben rellenarse con color.

### Lista de comprobación de hardware y software

| Categoría | Descripción |
| --- | --- |
| Plataforma de cómputo | reComputer J501 (Jetson AGX Orin 32GB, JetPack 6.2.1, ROS 2 Humble) |
| Cámaras | 4 cámaras de ojo de pez GMSL 3G (Hov 198) en un soporte fijo a intervalos de 90°, ya calibradas en sus parámetros intrínsecos y extrínsecos según la sección 2.3 |
| Tablero de calibración | Tablero de ajedrez A4 (8×6 esquinas interiores, cuadrados de 25 mm; utilizado para la colocación en la calibración extrínseca de la sección 2.3) |
| Paquetes ROS 2 | `avm_ros2` (renderizado BEV y publicación de tópicos), `j501_avm_calib` (controlador de cámara y configuración de calibración), RViz2 |
| Resultados de calibración | Archivos JSON de parámetros intrínsecos de las cuatro direcciones en `calib_results/` y `extrinsics.json` (salida de la sección 2.3 y entrada directa de este capítulo) |

### Requisitos previos

Completa la sección 2.3 avanzada: `~/workspace/ros2_bev/calib_results/` ya debe contener los archivos JSON de las cuatro direcciones y `extrinsics.json`, además de `camera_info/<dir>.yaml` (`distortion_model: equidistant`). El YAML `plumb_bob` del recorrido principal no puede utilizarse como entrada para este capítulo.

- Coordenadas homogéneas y multiplicación de matrices (continuación de los requisitos previos de la sección 2.3; este capítulo también utiliza ampliamente las matrices inversas).
- Conceptos básicos de ROS 2: lanzamiento, suscripción a tópicos y configuración de visualización de RViz2.

## Lee primero: de los resultados de calibración a una vista cenital

### ¿Por qué necesitamos BEV?

BEV (vista cenital) convierte el mundo visto por las cámaras en un mapa desde arriba. Una cámara convencional captura una imagen en perspectiva —los objetos cercanos aparecen grandes y los lejanos, pequeños—, a partir de la cual es difícil determinar directamente las posiciones reales de los objetos entre sí; BEV, en cambio, utiliza la información de calibración para proyectar el contenido de la superficie de la carretera sobre un plano, haciendo que los vehículos, peatones y obstáculos aparezcan como en un mapa. Esto no solo resulta más intuitivo para las personas, sino que también facilita a las máquinas calcular distancias, determinar posiciones relativas y planificar movimientos. Por tanto, ya sea para la vista envolvente de 360° de un automóvil, el estacionamiento automatizado o la percepción del entorno de un robot, la función principal de BEV es convertir la «imagen vista» en un «mapa espacial comprensible».

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.4_Multi-Camera_BEV_Stitching/images/E657bSIT5oAl7jxX2VjcOAWYnNg.png" alt="The role of BEV" /></div>

### De los resultados de calibración a un mapa: la homografía H

La geometría de la unión BEV se basa casi por completo en una suposición: **el suelo alrededor del vehículo es aproximadamente un plano**. Bajo esta suposición, el mundo 3D se reduce a 2D y cada punto del suelo puede describirse con solo dos coordenadas $(X, Y)$ (el sistema de referencia sigue el sistema del cuerpo del vehículo de la sección 2.3, con `base_link` como origen).

Para cada cámara, la $H$ calculada mediante la calibración extrínseca de la sección 2.3 describe exactamente la correspondencia entre los «puntos del suelo» y los «píxeles de la imagen»:

$s \begin{bmatrix} u \\ v \\ 1 \end{bmatrix} = H \begin{bmatrix} X \\ Y \\ 1 \end{bmatrix}$

donde $(X, Y)$ es la posición del punto del suelo en el sistema de referencia del cuerpo del vehículo, $(u, v)$ es su coordenada de píxel en la imagen de esa cámara y $s$ es un factor de escala para cada punto; «multiplicar por la misma matriz y luego dividir una vez más» es la característica distintiva de una transformación proyectiva. $H$ es una matriz de 3×3 con 8 grados de libertad, por lo que bastan 4 pares de correspondencias «punto del suelo ↔ punto de píxel» para calcularla.

$H$ no es un nuevo parámetro mágico: es la compresión de toda la cadena de formación de imagen de la sección 2.3 sobre el plano del suelo. Para el modelo estenopeico, si se establece el suelo en $Z=0$, la fórmula de proyección completa se reduce a una sola matriz:

$H = K \begin{bmatrix} r_1 & r_2 & t \end{bmatrix}$

es decir, los parámetros intrínsecos $K$ multiplicados por las dos primeras columnas de la rotación extrínseca y la traslación. Pero este proyecto no deriva $H$ de $K, R, t$, sino que realiza una **medición directa**: durante la calibración extrínseca de la sección 2.3, el tablero de ajedrez se coloca plano sobre el suelo y su posición se mide con una cinta métrica (borde cercano a 0,35 m del centro del vehículo); se miden las coordenadas de las esquinas sobre el suelo, se detectan sus coordenadas de píxel y `findHomography` calcula $H$ directamente a partir de estas correspondencias. Esto evita el error del modelo: $H$ encapsula en conjunto «cómo ve esta cámara esta zona del suelo»; se utiliza durante la ejecución exactamente como se obtuvo en el momento de la calibración.

**Para recordar en una línea:** $T_{base_camera}$ responde a «dónde está montada la cámara en el vehículo y hacia dónde apunta»; $H$ responde a «dónde aparece un punto del suelo en su imagen». La primera se utiliza para TF de RViz; la segunda, para la proyección BEV.

### Mapeo inverso de perspectiva: de dónde toma su color cada píxel del lienzo BEV

Con $H$ en mano, el modelo mental más directo es «proyectar la imagen original sobre el suelo». Pero la implementación plantea la pregunta a la inversa: **¿a qué píxel de la imagen original corresponde este píxel del lienzo BEV?** Responder «de dónde vienes» píxel por píxel rellena todo el lienzo en una sola pasada, sin huecos y sin necesidad de gestionar correspondencias de uno a muchos. Eso es lo que significa «inverso» en el mapeo inverso de perspectiva (IPM).

El método clásico consta de dos etapas: primero se corrige la distorsión de ojo de pez para obtener una imagen en perspectiva convencional y después se aplica una transformación de perspectiva a la imagen corregida. Es intuitivo y permite comprobar el resultado intermedio, pero el lienzo de corrección tiene un tamaño limitado y una imagen de ojo de pez con un campo de visión amplio pierde sus bordes. Este proyecto utiliza **mapeo inverso directo**: omite el lienzo intermedio y retrocede desde el píxel BEV hasta el píxel original de ojo de pez. Tomando como ejemplo los parámetros predeterminados (lienzo de 600×600 y extensión del suelo de 4×4 m), cada píxel pasa por cinco pasos:

**Paso 1: píxel del lienzo → coordenadas del suelo.** El centro del lienzo es el centro del vehículo; la escala es $s_{px} = \text{canvas_px} / \text{view_m} = 600 / 4 = 150$ píxeles/metro:

$X = \frac{u - c}{s_{px}}, \qquad Y = -\frac{v - c}{s_{px}}$

$Y$ lleva un signo negativo porque las coordenadas de la imagen aumentan hacia abajo, mientras que la parte superior del lienzo corresponde a la dirección de avance del vehículo.

**Paso 2: suelo → coordenadas de la imagen corregida.** La $H$ guardada durante la calibración relaciona los píxeles de la imagen corregida con el lienzo de calibración (1000×1000, 100 píxeles/metro). Se compone con una transformación de vista $T_{view}$ (que escala y traslada las coordenadas del lienzo de calibración al lienzo actual) para obtener $H_s = T_{view} \cdot H$ y luego se invierte, para llevar el píxel del lienzo actual de vuelta a la imagen corregida:

$\begin{bmatrix} u_d \\ v_d \\ 1 \end{bmatrix} \sim H_s^{-1} \begin{bmatrix} u \\ v \\ 1 \end{bmatrix}$

**Paso 3: coordenadas corregidas → coordenadas normalizadas.** Se multiplican las coordenadas homogéneas por la izquierda por la inversa de los parámetros intrínsecos de corrección $K_{new}^{-1}$ y luego se divide por la tercera componente para obtener $(x, y)$. Esto es exactamente lo que describe la sección «coordenadas de imagen normalizadas» de la sección 2.3. $K_{new}$ se genera durante la calibración con balance=0.8 (0 = recortar todas las regiones no válidas, 1 = conservar todo el campo de visión, 0.8 favorece la conservación).

**Paso 4: coordenadas normalizadas → píxeles de la imagen de origen de ojo de pez.** Este paso es el más contraintuitivo y elegante: en 2.3, la distorsión $D$ es el error que se debe eliminar, pero aquí se **utiliza en sentido directo**. `cv2.fisheye.distortPoints` deforma la posición ideal del rayo $(x, y)$ mediante el modelo de ojo de pez para obtener $(u_{raw}, v_{raw})$, la posición en la que la lente real lo captura.

La cadena de formación de imagen de 2.3 avanza de «mundo → píxeles»; la cadena de este capítulo recorre el **camino inverso**:

$(u, v)_{bev} \xrightarrow{\ \div s_{px}\ } (X, Y) \xrightarrow{\ H_s^{-1}\ } (u, v)_d \xrightarrow{\ K_{new}^{-1}\ } (x, y) \xrightarrow{\ \text{ojo de pez } D\ } (u, v)_{raw}$

**Paso 5: muestreo mediante tabla de consulta.** En conjunto, los cinco pasos calculan una coordenada de muestreo de la imagen de origen para cada píxel del lienzo. La tabla de consulta completa (mapx / mapy) se construye una sola vez; durante la ejecución, `cv2.remap` realiza el muestreo con interpolación, sin resolver matrices para cada fotograma. Esto es lo que permite cumplir el criterio de verificación «en tiempo real» al final del capítulo.

El recorrido completo de esta cadena es el siguiente: la cadena principal avanza de izquierda a derecha a través de cinco transformaciones, y solo los píxeles que también superan los tres filtros siguientes cuentan como cobertura válida; eso es lo que hace que un muestreo sea realmente fiable.

### Un mapeo, tres filtros

Una coordenada calculada mediante mapeo inverso es matemáticamente válida, pero no necesariamente tiene sentido físico muestrearla. El muestreo directo introduciría tres tipos de «píxeles falsos», por lo que el código establece un filtro para cada uno:

| Filtro | Qué bloquea | Criterio |
| --- | --- | --- |
| Comprobación de límites | Coordenadas de muestreo que quedan fuera de la imagen de origen | $0 \le u_{raw} < w$ y $0 \le v_{raw} < h$ |
| Rama frontal del suelo | El mapeo inverso de la homografía tiene dos ramas: el suelo real delante de la cámara y la imagen plegada detrás de ella (esta última invertiría la vista hacia el lado opuesto del vehículo) | Prueba de pertenencia al mismo lado respecto a los puntos de referencia del tablero de ajedrez guardados durante la calibración (insensible a una inversión global del signo de $H$) |
| Sector angular | Extrapolación de la homografía: extensión de la vista de una cámara más allá de su sector de visión | Para cada cámara, un sector de transición suave alrededor de su propia línea de visión: peso completo dentro de un semiángulo de 50°, cero más allá de 75° |

Cada uno de los tres filtros bloquea una cosa: la comprobación de límites bloquea el «muestreo fuera de la imagen»; la rama frontal de la homografía bloquea el «plegado hacia el lado opuesto del vehículo»; el sector angular bloquea la «extrapolación de la vista de una cámara hacia un sector que no puede ver». Su intersección es la **cobertura válida** de esta cámara. La unión de las cuatro cámaras es el conjunto de píxeles realmente observados, publicado como `/avm/bev/valid_mask`. Los píxeles sin cobertura de ninguna cámara permanecen desconocidos: `owner` solo elige entre las puntuaciones del sector frontal y nunca toma datos de cámaras vecinas para rellenarlos. Si se pinta una región desconocida, el mapa local tratará el hueco como suelo transitable. Una proporción no observada inferior al 5 % fuera de la región de la carrocería (0.46×0.46 m) es el umbral de buen funcionamiento del flujo de procesamiento.

### Unión y fusión de varias cámaras

Las cuatro cámaras están separadas 90°, y el campo de visión de ojo de pez supera ampliamente los 90°, por lo que las vistas adyacentes necesariamente se solapan. El solapamiento es la base de la calidad de la unión (el refinamiento de la costura de 2.3 se realiza en la banda de solapamiento), pero también plantea una pregunta: en la región de solapamiento, ¿a quién pertenece cada píxel?

La respuesta más simple es un promedio ponderado. Pero promediar produce **imágenes fantasma**: las proyecciones de un mismo objeto en las dos vistas adyacentes siempre difieren en unos pocos píxeles, y promediar en una región amplia convierte esa diferencia en una imagen doble y borrosa.

El enfoque de este proyecto es «primero una asignación estricta y luego una transición suave»:

**Selección estricta de propiedad (propietario)**: cada píxel del lienzo pertenece exactamente a una cámara: la que obtiene la puntuación más alta de «peso del sector angular × cobertura válida». Los píxeles sin cobertura de ninguna cámara permanecen desconocidos y no se rellenan con datos de cámaras vecinas.

1. **Banda de transición estrecha**: aplicar suavizado gaussiano solo dentro de los 4 cm (`transition_m` = 0.04) a cada lado del límite de propiedad. Un límite abrupto parpadea entre fotogramas y una transición amplia produce imágenes fantasma; 4 cm es el compromiso entre ambos.
2. **Ajuste de ganancia de brillo**: multiplicar la imagen de cada cámara por una ganancia escalar estimada a partir de la mediana de la relación de brillo en la región de solapamiento (mínimos cuadrados en el dominio logarítmico, cámara frontal fijada en 1.0 y valores limitados a 0.85–1.15), para reducir las diferencias de exposición entre las cuatro cámaras.
3. **Refinamiento de la costura (opcional)**: ejecutarlo una vez cuando la escena esté estática: usar corte de grafos dentro de una banda de unos 6 cm a cada lado del límite estable de propiedad para desplazar la costura por la trayectoria de mínima diferencia entre imágenes, rodeando el contenido con grandes diferencias.

El flujo completo de fusión funciona así: la cadena principal es la ruta de renderizado de cada fotograma; la ganancia y el refinamiento de la costura son ramas secundarias de optimización que se ejecutan una sola vez después de la calibración.

La composición final se expresa en una línea de superposición ponderada:

$I_{bev} = \frac{\sum_{d} g_d \, w_d \, \mathcal{W}_d(I_d)}{\sum_{d} w_d}$

donde $\mathcal{W}_d$ es la proyección mediante tabla de consulta de la cámara $d$, $w_d$ es el peso de la banda de transición y $g_d$ es la ganancia. La región de 0.46×0.46 m cubierta por la propia carrocería se enmascara: ninguna de las cuatro cámaras puede ver debajo del chasis.

**Para recordar en una línea:** la contradicción de la unión es «las costuras deben ser suaves» frente a «los objetos no deben quedar cortados por la mitad»; la solución es una banda de transición estrecha y una costura trazada por una trayectoria de baja diferencia, en lugar de promediar a gran escala.

### BEV y AVM

BEV (vista de pájaro) es un «mapa espacial visto desde arriba», mientras que AVM (monitor de visión periférica) es una «función de visión envolvente de 360° para personas». BEV se centra en unificar las vistas de varias cámaras en un único sistema de coordenadas para que el sistema pueda comprender la posición, la distancia y las relaciones de movimiento de los objetos; **AVM, además, une y fusiona estas vistas en una imagen cenital intuitiva** para que el conductor observe el entorno del vehículo. **BEV trata de «comprender el espacio»; AVM trata de «presentar el espacio»**: el primero se orienta a la percepción de las máquinas y el segundo a la interacción entre personas y máquinas. Los sistemas modernos de visión periférica para automóviles suelen basarse en tecnología BEV.

El sistema en funcionamiento separa ambos conceptos: `/avm/bev/metric/image` es el mapa medible del suelo de 4×4 m, que solo puede incorporarse al mapa local junto con `valid_mask`; `/avm/bev/surround/image` es la vista de observación en forma de cuenco para personas, cuya geometría no puede usarse para medir. El nombre oficial de la cobertura es `valid_mask`: lo desconocido permanece desconocido.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.4_Multi-Camera_BEV_Stitching/images/DKD5b3gWZo4ozaxLxcoch6L3nuf.png" alt="BEV and AVM" /></div>

### Los límites de la suposición de planaridad

La única condición previa para que la homografía sea válida es que «el punto esté en el suelo». Para el contenido situado por encima del suelo, la imagen BEV no muestra su forma real, sino la proyección de su relación de contacto con el suelo:

- **Los objetos por encima del suelo se estiran**: los peatones, las mesas y las sillas aparecen en BEV como manchas alargadas que apuntan hacia la cámara: el punto de contacto es correcto, pero la «altura» se convierte en una estela a lo largo de la línea de visión. Al evaluar obstáculos, confía en el punto de contacto, no en el contorno de la mancha.
- **Irregularidades del suelo**: las rampas y los bordillos invalidan la suposición de planaridad y provocan desviaciones en la proyección; el suelo interior plano de este curso es aceptable.
- **Diferencias de iluminación**: el ajuste de ganancia compensa diferencias pequeñas; cuando la exposición automática de las cuatro cámaras difiere mucho, fija la exposición y el balance de blancos en el origen (como en la comprobación previa a la calibración de 2.3).
- **Desfase temporal**: `avm_bev` toma de forma independiente el fotograma más reciente de cada cámara (un tiempo de espera de 0.7 s lo marca como no válido) y no realiza sincronización por hardware. Cuando el vehículo está parado es imperceptible; en movimiento, la unión muestra desalineaciones momentáneas.

Un recordatorio más que retoma el final de 2.3: la BEV de esta sección es una proyección del **plano del suelo**, no una reconstrucción 3D. Proporciona una «entrada fiable de la vista del suelo» para las cuadrículas de ocupación y la navegación, pero no predice la forma de los objetos situados por encima del suelo. El proyecto tiene una línea principal independiente de BEV neuronal (BEVDet obtiene directamente la percepción 3D mediante regresión a partir de las imágenes de varias cámaras); es un enfoque distinto de la unión geométrica clásica de este capítulo y no se desarrolla aquí.

## Práctica: usar los resultados de calibración para obtener una vista de pájaro en tiempo real

La numeración de los pasos continúa desde la sección avanzada 2.3: la estación de calibración ya ha entregado los archivos. Este capítulo **no vuelve a calibrar**. Antes de empezar, detén la estación de calibración (exclusión mutua de V4L2) y luego ejecuta `avm_ros2` en Jetson. La página web `/bev` es solo una vista previa; la aceptación formal se basa en los temas de ROS.

### Paso 5: compilar el paquete AVM de ROS 2

`avm_ros2` solo se suscribe a temas de imágenes de ROS 2, renderiza la BEV y publica el resultado; no abre `/dev/video*` directamente: el control del dispositivo de cámara permanece en manos del controlador y de la estación de calibración.

```bash
cd /home/seeed/workspace/ros2_bev/ros2_ws
source /opt/ros/humble/setup.bash
source /home/seeed/ros2_ws/install/setup.bash
colcon build --packages-select avm_ros2 --symlink-install
source install/setup.bash
```

### Paso 6: iniciar la unión BEV en tiempo real

```bash
ros2 launch avm_ros2 avm_rviz.launch.py start_camera_driver:=true
```

Si los cuatro temas `/cameras/{front,back,left,right}/image_raw` ya tienen publicadores (por ejemplo, durante la reproducción de un archivo bag), puedes omitir `start_camera_driver` e iniciar solo el renderizado. En la práctica del curso, el controlador se inicia conjuntamente de forma predeterminada. Si no se detiene la estación de calibración, el dispositivo estará ocupado y no se capturará ningún fotograma.

```bash
ros2 launch avm_ros2 avm_rviz.launch.py
```

> **Consejo:** la estación de calibración `calib_web.py` y el controlador de la cámara se excluyen mutuamente en el dispositivo V4L2: detén la estación de calibración antes de iniciar `start_camera_driver`; de lo contrario, el dispositivo estará ocupado y no se capturará ningún fotograma.

RViz2 abre automáticamente una vista preconfigurada que muestra `/avm/bev/image_annotated` de forma predeterminada (con el estado de funcionamiento superpuesto). Para realizar mediciones, marca `/avm/bev/metric/image` y `/avm/bev/valid_mask`; `/avm/bev/surround/image` es solo para observación: su geometría no sirve para medir. Los nombres antiguos `/avm/bev/image` y `/avm/bev/coverage` solo se mantienen por compatibilidad. Parámetros habituales del nodo de renderizado BEV `avm_bev`:

| Parámetro | Valor predeterminado | Significado |
| --- | --- | --- |
| `view_m` | 4.0 | Extensión de la cobertura del suelo (metros); el centro del lienzo es el centro del vehículo |
| `canvas_px` | 600 | Longitud del lado del lienzo (píxeles), puede ser de 400 a 1000; equilibrio entre detalle y latencia |
| `rate_hz` | 5.0 | Frecuencia de renderizado |
| `transition_m` | 0.04 | Anchura de la banda de transición de la unión (metros) |
| `require_all_cameras` | verdadero | No se produce ninguna imagen si falta alguna de las cuatro cámaras (puede desactivarse durante la resolución de problemas) |

Tópicos de salida principales:

| Tópico | Contenido |
| --- | --- |
| `/avm/bev/metric/image` | Mapa medible del suelo de 4×4 m. Solo puede incorporarse al mapa local junto con `valid_mask` |
| `/avm/bev/surround/image` | Vista de observación en forma de cuenco para personas; su geometría no sirve para medir |
| `/avm/bev/valid_mask` | Píxeles fiables del suelo en mono8; lo desconocido permanece desconocido, está prohibido rellenarlo |
| `/avm/bev/camera_mask` | Asignación final en mono8: 0 = desconocido, 1–4 = las cuatro cámaras |
| `/avm/local_costmap` | Cuadrícula de ocupación de 4×4 m, 5 cm/celda (-1 desconocido / 0 libre / 50 candidato / 100 candidato persistente) |
| `/avm/bev/diagnostics` | Motor de renderizado (cuda/cpu), proporción de cobertura, estado de conexión de las cuatro cámaras |

RViz también muestra `/avm/bev/image_annotated` (con el estado de funcionamiento superpuesto; no sirve para medir). Los nombres antiguos `/avm/bev/image` y `/avm/bev/coverage` son solo alias de compatibilidad para la imagen métrica y la máscara de validez. La entrada puede tener la resolución de calibración de 1920×1536 o la del flujo DDS del controlador de 960×768; el renderizador escala la tabla de muestreo en la misma proporción, por lo que la geometría no se distorsiona.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.4_Multi-Camera_BEV_Stitching/images/XcDkb0TrxoTVGTx64agcUG4rnkg.png" alt="Real-time BEV" /></div>

### Paso 7: Verificar y ajustar

- **Alineación de las uniones**: observa las regiones de solapamiento de cámaras adyacentes: el tablero de ajedrez debe ser continuo en la unión, sin desalineaciones; si hay una desalineación evidente, vuelve a calibrar los parámetros extrínsecos de la cámara correspondiente.
- **Precisión de las distancias**: coloca un objeto de tamaño conocido en distintas posiciones, mídelo en `/avm/bev/metric/image` y comprueba al mismo tiempo `/avm/bev/valid_mask` para confirmar la cobertura de observación. La vista envolvente o en forma de cuenco no puede utilizarse para medir.
- **Uniformidad del brillo**: cuando las cámaras difieran mucho en exposición o balance de blancos, fija primero ambos valores (consulta la comprobación previa a la calibración de la sección 2.3) y después utiliza la alineación de ganancia.
- **Rendimiento en tiempo real**: prioriza las tablas de consulta de remapeo frente al cálculo de matrices para cada fotograma. Este proyecto ya está implementado de esa manera; comprueba `/avm/bev/diagnostics` para confirmar que el motor de renderizado y la cobertura funcionan correctamente. Los píxeles desconocidos deben permanecer desconocidos: no los rellenes en la imagen.

### Ejecutar el código

> **Nota**: sustituye `<Jetson IP>` por la IP real de tu Jetson. Para encontrarla, ejecuta `hostname -I` en el Jetson; no reutilices una dirección fija.

El código de este capítulo se encuentra en `code/2.4_bev_avm/` de este repositorio; el núcleo es `ros2_ws/src/avm_ros2`. Los paquetes restantes `bev_*` / `bevdet_vendor` en `ros2_ws/src/` constituyen la línea principal de BEV neuronal; su inferencia depende de CUDA/TensorRT y de archivos de modelo que no están incluidos en el repositorio, por lo que solo sirven como referencia del código fuente. Las herramientas de calibración se comparten con la sección 2.3 y no se duplican aquí: consulta [2.3](/es/jetson_mobile_robot_camera_calibration) y `code/2.3_camera_calibration/` para obtener `j501_avm_calib` y `calib_web.py`.

**clonar / obtener el código** (enviar desde la copia local de este repositorio al Jetson)

```bash
scp -r code/2.4_bev_avm/ros2_ws/src/avm_ros2 \
      seeed@<Jetson IP>:~/workspace/ros2_bev/ros2_ws/src/
```

`avm_ros2` depende de `j501_avm_calib`, ya compilado en la sección 2.3: `start_camera_driver:=true` en el archivo de lanzamiento inicia su nodo `camera_driver`. Antes del despliegue, completa la sección «Ejecutar el código» de 2.3 y asegúrate de que el paquete pueda cargarse desde `~/ros2_ws`.

**configurar (compilar)**

```bash
cd ~/workspace/ros2_bev/ros2_ws
source /opt/ros/humble/setup.bash
source ~/ros2_ws/install/setup.bash        # 提供 j501_avm_calib 的接口与驱动
colcon build --packages-select avm_ros2 --symlink-install
source install/setup.bash
```

**ejecutar (iniciar)**

```bash
# 标定台 calib_web.py 与相机驱动互斥占用 V4L2，先停掉
pkill -f calib_web.py || true
ros2 launch avm_ros2 avm_rviz.launch.py start_camera_driver:=true
```

**Verificar los tópicos**: confirma que `/avm/bev/metric/image`, `/avm/bev/valid_mask`, `/avm/bev/surround/image` y `/avm/bev/diagnostics` siguen publicando; visualiza `/avm/bev/image_annotated` en RViz.

## Entregables y criterios de aceptación

### Lista de entregables

1. Una canalización BEV en tiempo real en funcionamiento: `/avm/bev/metric/image` y `/avm/bev/valid_mask` siguen publicando.
2. Capturas de pantalla de RViz2: BEV métrica y máscara de validez, con un tablero de ajedrez o un objeto de tamaño conocido colocado en la unión. Se puede adjuntar una imagen envolvente, pero no sirve como base para mediciones.
3. (Avanzado) capturas de pantalla del antes y el después de un ajuste de unión (la página web de la estación de calibración proporciona la comparación).

### Criterios de aceptación

| Comprobación | Criterio de aprobación | Qué inspeccionar primero en caso de fallo |
| --- | --- | --- |
| Geometría de la unión | Las líneas del suelo son continuas en las uniones, sin desalineaciones evidentes | Mediciones de colocación extrínseca, si los parámetros intrínsecos están desactualizados y si las cuatro cámaras están conectadas. Si hay desalineación en una unión, vuelve a la dirección correspondiente en `/extrinsics` de la sección 2.3, no a la página de parámetros intrínsecos, salvo que estos estén desactualizados |
| Estado de la cobertura | Proporción no observada fuera de la región de la carrocería < 5 %; las regiones desconocidas permanecen desconocidas y no se rellenan con datos vecinos | Pérdidas de conexión de las cámaras (diagnósticos), filtros de sector y rama |
| Brillo | Sin saltos de brillo visibles en la región de solapamiento | Exposición fija en las cuatro cámaras y eficacia de la alineación de ganancia |
| Tiempo real | `/avm/bev/metric/image` sigue publicando y los diagnósticos no muestran errores | Motor de renderizado, `canvas_px`, resolución de entrada |

## Preguntas frecuentes y resolución de problemas

### BEV no produce ninguna imagen

- **Causa**: `require_all_cameras` está activado y falta el tópico de una dirección o se ha agotado su tiempo de espera (0,7 s).
- **Solución**: comprueba cada dirección con `ros2 topic hz /cameras/front/image_raw`; durante la resolución de problemas puedes desactivar temporalmente `require_all_cameras` y utilizar la unión parcial para localizar la dirección problemática.

### Desalineación de la unión

- **Causa**: medición incorrecta de la colocación extrínseca, especificaciones del tablero de ajedrez incompatibles o deformación del soporte de la cámara.
- **Solución**: detén `avm_ros2`, vuelve a `/extrinsics` de la sección avanzada 2.3 y recalibra la dirección correspondiente. No vuelvas primero a la página de parámetros intrínsecos, salvo que los de esa dirección se hayan marcado como desactualizados. Cuando la desalineación aparezca de forma constante en un par de cámaras adyacentes, comprueba primero el valor near_m y el orden de las esquinas a 180° de esa dirección.

### Saltos de brillo en la región de solapamiento

- **Causa**: la exposición automática de las cuatro cámaras es inconsistente y supera el límite de 0,85–1,15 de la alineación de ganancia.
- **Solución**: fija la exposición y el balance de blancos y, después, recalibra los parámetros extrínsecos para que la ganancia se estime a partir de la nueva región de solapamiento.

### El inicio informa de que el dispositivo está ocupado

- **Causa**: `calib_web.py` y el controlador de la cámara se excluyen mutuamente en el dispositivo V4L2.
- **Solución**: detén la estación de calibración y utiliza `start_camera_driver:=true`; o mantén el modo predeterminado y deja que una fuente de tópicos existente proporcione las imágenes.

> **Siguiente paso:** después de completar esta sección, la vista envolvente de 360° puede servir como entrada para algoritmos de nivel superior: al conectar la detección de carriles y obstáculos (M4) o SLAM visual (M3), proporciona a los nodos correspondientes los resultados de calibración de la sección avanzada 2.3 (camera_info `equidistant`, homografía H) junto con los tópicos BEV de este capítulo (`/avm/bev/metric/image`, `/avm/bev/valid_mask`, `/avm/local_costmap`). La vista envolvente o en forma de cuenco es solo para personas.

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
