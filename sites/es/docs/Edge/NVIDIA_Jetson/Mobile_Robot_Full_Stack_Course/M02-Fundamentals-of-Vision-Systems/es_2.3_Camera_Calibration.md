---
title: "2.3 Calibración de cámaras: de la comprensión de los parámetros intrínsecos y extrínsecos a la calibración estéreo"
description: "Curso integral de robótica móvil: 2.3 Calibración de cámaras: de la comprensión de los parámetros intrínsecos y extrínsecos a la calibración estéreo"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_camera_calibration
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 2.3 Calibración de cámaras: de la comprensión de los parámetros intrínsecos y extrínsecos a la calibración estéreo

## Descripción general del curso

Una cámara captura una imagen, pero no sabe por sí misma dónde se encuentra un píxel en el mundo real. La calibración proporciona esta relación geométrica que falta: la corrección de la distorsión de imágenes, la localización SLAM, la medición de distancias estéreo, la reconstrucción 3D y el agarre robótico utilizan el mismo resultado de calibración. Esta lección convierte un conjunto de parámetros abstractos en una configuración `camera_info` que los nodos ROS2 pueden cargar y validar directamente.

### Antes de empezar: qué aprenderás en esta lección

| Etapa     | Qué comprenderás                                                | Qué podrás hacer al final                                          |
| --------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Interpretar | Cómo se relacionan los píxeles con el espacio y qué explican los parámetros intrínsecos y extrínsecos | Leer los resultados de calibración sin tratar los parámetros como una caja negra |
| Capturar   | Por qué el tablero de ajedrez debe ocupar distintas posiciones, distancias e inclinaciones | Capturar datos lo bastante variados para resolver la calibración                                |
| Validar  | Qué indican el error de reproyección y la alineación epipolar            | Determinar si un archivo de calibración es realmente utilizable                 |

### Resultados de aprendizaje

- Comprender el significado físico del modelo de cámara estenopeica y los modelos de distorsión, y dominar el cálculo de la matriz intrínseca $K$ y los coeficientes de distorsión $(k_1, k_2, p_1, p_2, k_3)$.
- Comprender el significado geométrico de los parámetros extrínsecos (rotación $R$ y traslación $t$) y ser capaz de construir la transformación entre el sistema de coordenadas de la cámara y el del mundo.
- Completar la calibración de cámaras monoculares y estéreo, generando un archivo YAML $camera\_info$ utilizable.
- Evaluar cuantitativamente la precisión de la calibración mediante el error de reproyección, e identificar y descartar datos de calibración de baja calidad.
- Comprender los conceptos básicos de la calibración mano-ojo (ojo en la mano / ojo externo a la mano), sentando las bases para el módulo de visión del brazo robótico M9.
- Ruta avanzada: explicar por qué un ojo de pez de 198° no utiliza `plumb_bob`, por qué la diversidad importa más que acumular imágenes, por qué unos nuevos parámetros intrínsecos requieren recalcular los extrínsecos y por qué el tablero de ajedrez presenta una ambigüedad de 180°; y generar los archivos YAML y JSON `equidistant` que utiliza directamente la sección 2.4.

### Lista de comprobación de hardware y software

| Categoría           | Descripción                                                                                                                                                                                                                                                                                |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Plataforma de cómputo   | Placa J501 (o un equipo x86/ARM equivalente con Ubuntu 22.04)                                                                                                                                                                                                                            |
| Cámaras            | 1–2 cámaras (GMSL / USB / MIPI; este curso utiliza cámaras GMSL como ejemplo): 1 cámara para calibración monocular, 2 cámaras sincronizadas para calibración estéreo                                                                                                                          |
| Patrón de calibración | Tablero de ajedrez o ChArUco. El ejemplo principal de ROS utiliza un tablero A4 de 9×7; **el flujo de trabajo avanzado con cuatro cámaras de ojo de pez debe utilizar 8×6 esquinas interiores a 25 mm**, de acuerdo con la configuración en vivo de la sección 2.4. El tamaño de los cuadrados debe conocerse y ser preciso, los tableros deben imprimirse sin escalado y no deben confundirse entre sí. |
| Herramientas de calibración  | Principales: ROS `camera_calibration` o Kalibr. Avanzada: `python3 tools/calib_web.py` (navegador `http://<jetson-ip>:8090`). No utilices el concentrador GPU de `fisheye-avm-calib` en `:8787`.                                                                                                                |
| Accesorios        | Cinta métrica (para medir el tamaño de los cuadrados del patrón), trípode o soporte rígido, iluminación uniforme                                                                                                                                                                                                |

### Requisitos previos

- M2.1–M2.3: el controlador de la cámara funciona correctamente y puedes obtener de forma fiable un flujo de imágenes mediante temas de ROS o un SDK.
- Fundamentos de álgebra lineal: multiplicación de matrices, coordenadas homogéneas y operaciones básicas con matrices de rotación y vectores de traslación.
- Fundamentos de ROS: saber publicar y suscribirse a temas de imágenes, y comprender los formatos de mensaje $sensor\_msgs/Image$ y $sensor\_msgs/CameraInfo$.

> **Comprobación previa a la calibración:** Debes bloquear el enfoque o desactivar el enfoque automático; de lo contrario, los parámetros intrínsecos cambiarán durante la captura y el resultado no podrá reutilizarse. La lente debe estar limpia y el tablero de calibración, plano. Ajusta la exposición y el balance de blancos para obtener «esquinas nítidas, sin sobreexposición ni reflejos intensos»; la conveniencia de desactivar la exposición automática depende de la cámara y de la iluminación del lugar, por lo que no es necesario aplicar una regla fija de forma mecánica.

## Lee primero: cómo una cámara convierte el mundo en píxeles

Piensa primero en una cámara como un instrumento de medición que «comprime el mundo 3D en una fotografía 2D». La calibración no requiere dominar matemáticas complejas de antemano; solo necesitas responder tres preguntas en orden:

1. ¿Cómo convierte esta cámara la luz en píxeles?
2. ¿Cuánto curva la lente las líneas rectas?
3. ¿A qué distancia y con qué orientación se encuentra la cámara respecto a otro sistema de coordenadas?

Las fórmulas siguientes responden a estas tres preguntas.

### Modelo de cámara estenopeica y distorsión

La esencia de la calibración de cámaras consiste en utilizar un conjunto de puntos cuyas posiciones se conocen para deducir **cómo proyecta una cámara el mundo 3D en píxeles 2D**: este modelo determina dónde aparece un mismo punto espacial, qué tamaño tiene y cuánto se desplazan los bordes. Primero describimos el proceso con el modelo de cámara estenopeica (el caso más ideal).

#### Formación de imágenes estenopeicas: la «cámara» más sencilla

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/ILTUbTCaJo627QxZcM9cIPZKnie.gif" alt="Pinhole imaging illustration" /></div>

Antes de profundizar en las fórmulas, conviene comprender intuitivamente la formación de imágenes estenopeicas. Imagina una caja oscura completamente cerrada con una única abertura del tamaño de un pequeño orificio en una de sus paredes. Cada punto de la superficie de un objeto refleja luz en todas las direcciones, pero solo entra en la caja el rayo que pasa exactamente por el orificio. Como la luz viaja en línea recta, la luz de la parte superior del objeto atraviesa el orificio y llega a la parte **inferior** de la pared interior opuesta, mientras que la luz de la parte inferior llega a la parte **superior**. Así aparece en la pared opuesta una imagen invertida vertical y horizontalmente. Esta es la cámara más primitiva: la cámara oscura; la palabra «cámara» procede del latín y significa «habitación».

El tamaño del orificio plantea un compromiso inevitable: cuanto más pequeño es, más estrecho es el haz de luz de cada punto del objeto y más nítida es la imagen, pero entra menos luz en la caja y la imagen se oscurece; un orificio más grande ilumina la imagen, pero la mancha de luz de cada punto del objeto se dispersa y la imagen se vuelve borrosa. Las cámaras reales resuelven este compromiso con una lente convexa: la gran apertura recoge más luz para garantizar la luminosidad, mientras que la lente vuelve a enfocar la luz en un punto para garantizar la nitidez. La «pared opuesta» que recibe la imagen se sustituye por el sensor de imagen.

El modelo de cámara estenopeica idealiza esta relación geométrica: todos los rayos de luz convergen en un «centro óptico» de volumen cero, lo atraviesan en línea recta y se proyectan sobre el plano de imagen. A continuación, utilizamos triángulos semejantes para proyectar la posición de un punto espacial en el sistema de coordenadas de la cámara sobre el plano de imagen; la desviación de una lente real respecto a este modelo ideal se explica más adelante en la sección «Distorsión de la lente».

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/Uxllb8S0joMT8cxfzCmcHLsinqf.png" alt="Pinhole model and extrinsics" /></div>

Sean las coordenadas 3D de un punto espacial $P$ en el sistema de coordenadas del mundo:

$P_w = \begin{bmatrix} X_w \\ Y_w \\ Z_w \end{bmatrix}$

Primero, debemos transformar el punto del sistema de coordenadas del mundo al de la cámara mediante los **parámetros extrínsecos de la cámara**:

$P_c = R P_w + t$

Aquí, **$R$ representa la diferencia de orientación entre los dos sistemas de coordenadas y $t$ representa la diferencia entre sus orígenes**; juntos se denominan parámetros extrínsecos. Es importante indicar siempre «con respecto a qué» se definen. En la captura monocular, normalmente se estima la pose temporal de la cámara con respecto a cada tablero de calibración; en un sistema estéreo o multicámara, lo que realmente nos interesa es la pose relativa fija entre las cámaras.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/OGRrbXTGvoZ03Px04vxc9tIXnDe.png" alt="Normalized imaging plane" /></div>

En el sistema de coordenadas de la cámara, el centro óptico de la cámara se encuentra en el origen:

$O_c = (0, 0, 0)$

Según la convención del sistema de coordenadas de la cámara utilizada habitualmente en OpenCV, el eje $X_c$ apunta hacia la derecha de la imagen, el eje $Y_c$ apunta hacia abajo y el eje $Z_c$ apunta hacia delante a lo largo del eje óptico de la cámara.

El rayo emitido desde el punto espacial $P_c=(X_c, Y_c, Z_c)$ pasa por el centro óptico de la cámara e interseca el plano de imagen. Mediante la relación de semejanza de triángulos, obtenemos las coordenadas del punto en el plano de imagen normalizado:

$x = \frac{X_c}{Z_c}, \qquad y = \frac{Y_c}{Z_c}$

Aquí, $(x, y)$ se denominan **coordenadas de imagen normalizadas**. Todavía no son las coordenadas finales en píxeles de la imagen; describen la posición del punto espacial con respecto al eje óptico de la cámara.

---

### Parámetros intrínsecos de la cámara y coordenadas en píxeles

Las coordenadas de imagen normalizadas aún deben convertirse en las coordenadas finales en píxeles mediante los parámetros intrínsecos de la cámara.

La matriz intrínseca de la cámara suele escribirse como:

$K = \begin{bmatrix} f_x & 0 & c_x \\ 0 & f_y & c_y \\ 0 & 0 & 1 \end{bmatrix}$

donde:

- $f_x$: la distancia focal efectiva en la dirección horizontal, en píxeles;
- $f_y$: la distancia focal efectiva en la dirección vertical, en píxeles;
- $(c_x, c_y)$: las coordenadas en píxeles del punto principal de la cámara;
- $K$: la matriz intrínseca de la cámara.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/Zh6UbJquxo3EzExc4GscxxTXn4d.png" alt="Intrinsic matrix" /></div>

En el modelo ideal de cámara estenopeica, las coordenadas normalizadas y las coordenadas en píxeles satisfacen:

$u = f_x x + c_x$

$v = f_y y + c_y$

Por lo tanto:

$\begin{bmatrix} u \\ v \\ 1 \end{bmatrix} = K \begin{bmatrix} x \\ y \\ 1 \end{bmatrix}$

Combinando esto con $x = \frac{X_c}{Z_c}, \qquad y = \frac{Y_c}{Z_c}$,

obtenemos la fórmula habitual de proyección de la cámara estenopeica:

$\begin{bmatrix} u \\ v \\ 1 \end{bmatrix} = \frac{1}{Z_c} \begin{bmatrix} f_x & 0 & c_x \\ 0 & f_y & c_y \\ 0 & 0 & 1 \end{bmatrix} \begin{bmatrix} X_c \\ Y_c \\ Z_c \end{bmatrix}$

La distancia focal física $f$ impresa en el objetivo se expresa en mm, mientras que los valores calibrados $(f_x, f_y)$ se expresan en píxeles; no son la misma magnitud física.

Si el tamaño de cada píxel del sensor en las dos direcciones es $s_x$ y $s_y$, respectivamente, pueden expresarse aproximadamente como:

$f_x = \frac{f}{s_x}, \qquad f_y = \frac{f}{s_y}$

Por lo tanto, en la práctica solemos utilizar directamente $f_x$ y $f_y$, en lugar de la distancia focal $f$ del objetivo en milímetros.

---

### Distorsión del objetivo

El modelo ideal de cámara estenopeica supone que la luz pasa por un orificio ideal para completar la proyección, pero un objetivo real está compuesto por múltiples elementos ópticos, por lo que las imágenes reales suelen presentar cierta distorsión geométrica. La distorsión habitual del objetivo incluye principalmente la **distorsión radial** y la **distorsión tangencial**. El modelo de distorsión actúa sobre las coordenadas de imagen normalizadas $(x, y)$, no sobre las coordenadas finales en píxeles $(u, v)$.

Definición: sean $(x, y)$ las coordenadas de imagen normalizadas y sea $r$ la distancia radial desde ese punto hasta el centro de la imagen (punto principal), que satisface:

$r^2 = x^2 + y^2$

En el modelo de distorsión habitual de Brown–Conrady, la distorsión radial corrige las coordenadas normalizadas a:

$x_r = x(1 + k_1 r^2 + k_2 r^4 + k_3 r^6)$

$y_r = y(1 + k_1 r^2 + k_2 r^4 + k_3 r^6)$

donde $(k_1, k_2, k_3)$ son los coeficientes de distorsión radial.

La distorsión radial suele presentarse de dos formas:

- **Distorsión de barril**: los bordes de la imagen se abomban hacia fuera;
- **Distorsión de cojín**: los bordes de la imagen se contraen hacia dentro.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/PG2ibERDtot1aBx2JPIcclBEnif.png" alt="Radial distortion" /></div>

Además de la distorsión radial, cuando el eje óptico del objetivo no puede alinearse perfectamente con el plano del sensor de imagen, también aparece la distorsión tangencial, que se expresa como:

$x_t = 2p_1 xy + p_2(r^2 + 2x^2)$

$y_t = p_1(r^2 + 2y^2) + 2p_2 xy$

donde $(p_1, p_2)$ son los coeficientes de distorsión tangencial.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/WcB3bPgN3oEttJxpKj8cdb8ZnRf.png" alt="Tangential distortion" /></div>

Al considerar conjuntamente la distorsión radial y la tangencial, obtenemos las coordenadas normalizadas distorsionadas:

$x_d = x(1 + k_1 r^2 + k_2 r^4 + k_3 r^6) + 2p_1 xy + p_2(r^2 + 2x^2)$

$y_d = y(1 + k_1 r^2 + k_2 r^4 + k_3 r^6) + p_1(r^2 + 2y^2) + 2p_2 xy$

A continuación, las coordenadas normalizadas distorsionadas se convierten en coordenadas en píxeles mediante los parámetros intrínsecos de la cámara:

$u = f_x x_d + c_x$

$v = f_y y_d + c_y$

Por lo tanto, el proceso completo de formación de imágenes de una cámara real puede resumirse como:

**Coordenadas del mundo → Coordenadas de la cámara → Coordenadas de imagen normalizadas → Distorsión del objetivo → Coordenadas en píxeles**

es decir:

$P_w \xrightarrow{R,t} P_c \xrightarrow{\div Z_c} (x,y) \xrightarrow{\text{Distorsión}} (x_d,y_d) \xrightarrow{K} (u,v)$

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/GdNgbONSfoNdZYxxPyfcgvdCnHg.png" alt="Imaging pipeline" /></div>

---

### Qué determina realmente la calibración de la cámara

Ahora podemos entender la «calibración» como una medición inversa: se conocen las posiciones de las esquinas del tablero de calibración, el software encuentra estas esquinas en la imagen y luego ajusta los parámetros del modelo para que las «posiciones de píxeles predichas por el modelo» coincidan lo más posible con las «posiciones realmente detectadas». El resultado no es un conjunto de números misteriosos, sino un manual que describe cómo forma imágenes la cámara, cómo corregirlas y cómo alinearla con otros sistemas de coordenadas.

Los parámetros que se deben determinar suelen dividirse en tres categorías:

#### Parámetros intrínsecos de la cámara

$K = \begin{bmatrix} f_x & 0 & c_x \\ 0 & f_y & c_y \\ 0 & 0 & 1 \end{bmatrix}$

Describe las características propias de formación de imágenes de la cámara, incluidas la distancia focal y la posición del punto principal.

#### Parámetros de distorsión

Una forma habitual es:

$D = (k_1, k_2, p_1, p_2, k_3, \ldots)$

Se utilizan para describir la distorsión geométrica de un objetivo real con respecto al modelo ideal de cámara estenopeica.

#### Parámetros extrínsecos de la cámara

$R, \quad t$

Describen la relación de posición y orientación entre el sistema de coordenadas de la cámara y el sistema de coordenadas del mundo, del tablero de calibración o del vehículo.

Por lo tanto, el resultado de la calibración puede entenderse simplemente como:

$\{K, D, R, t\}$

**Resumen para recordar:** los parámetros intrínsecos $K$ y la distorsión $D$ describen «cómo ve esta cámara»; los parámetros extrínsecos $(R,t)$ describen «dónde está y hacia dónde apunta con respecto a un sistema de referencia». En una configuración monocular, la referencia suele ser el tablero de calibración; en una configuración estéreo, la referencia es la otra cámara; en sistemas de vehículos o robots, la referencia suele ser la carrocería del vehículo o la base del brazo robótico.

Para aplicaciones de AVM, BEV y unión de imágenes de múltiples cámaras, no basta con obtener únicamente los parámetros intrínsecos de las cámaras. Además de corregir con precisión la distorsión del objetivo de cada cámara, también se deben obtener los parámetros extrínsecos de cada cámara con respecto al sistema de coordenadas del vehículo o a un sistema de coordenadas del mundo unificado, para que lo que observan las distintas cámaras pueda proyectarse correctamente sobre un mismo plano de vista cenital.

> **Nota complementaria:** Para objetivos de perspectiva convencionales, se puede utilizar el modelo de cámara estenopeica anterior con el modelo de distorsión de Brown–Conrady. Para objetivos ultra gran angular o de ojo de pez con un campo de visión muy amplio, es posible que el modelo estenopeico convencional no describa con precisión sus características de proyección; en ese caso, suelen ser necesarios modelos específicos de cámara de ojo de pez, como OpenCV Fisheye o Kannala–Brandt, en lugar de simplemente añadir parámetros de distorsión radial de orden superior.

### Fundamentos de la calibración mano-ojo (base para M9)

La calibración mano-ojo determina la transformación entre el sistema de coordenadas de la cámara y el del efector final del brazo robótico (o su base); es un requisito previo para el servocontrol visual y la planificación del agarre. Según dónde esté montada la cámara, existen dos configuraciones típicas:

| Aspecto          | Ojo en la mano                                                             | Ojo externo a la mano                                                                         |
| ---------------- | -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Montaje          | Cámara fijada al efector final del brazo y que se mueve con él              | Cámara fijada fuera del espacio de trabajo y que no se mueve con el brazo                     |
| Objetivo de calibración | Determinar la transformación de la cámara a la brida final $T_{cam \to tool}$ | Determinar la transformación de la cámara a la base del brazo $T_{cam \to base}$          |
| Campo de visión  | Se mueve con el brazo, puede observar el objetivo de cerca, pero existe riesgo de desenfoque por movimiento | Vista fija, puede observar el brazo y el objetivo en todo momento, pero la resolución está limitada por la distancia de trabajo |
| Ecuación típica  | $AX = XB$                                                                  | $AX = ZB$                                                                                     |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/EXzwbTRkMoVNR3xl8ubcoQKDndf.png" alt="Two hand–eye configurations" /></div>

Este curso no aborda la resolución propiamente dicha de la calibración mano-ojo; solo requiere comprender la diferencia entre las dos configuraciones y sus escenarios de aplicación. Las expresiones $AX=XB$ y $AX=ZB$ de la tabla son solo notaciones habituales; las distintas referencias utilizan convenciones diferentes para las direcciones de los sistemas de coordenadas y los nombres de las transformaciones, por lo que no pueden aplicarse directamente sin las definiciones de dichos sistemas. El módulo de visión del brazo robótico M9 definirá por completo los sistemas de coordenadas antes de explicar la solución y la práctica.

### Calibración estéreo y rectificación epipolar

La calibración estéreo se basa en la calibración monocular y añade el cálculo de la relación extrínseca $(R, t)$ entre las cámaras izquierda y derecha, es decir, la rotación $R$ y la traslación $t$ del sistema de coordenadas de la cámara izquierda al de la cámara derecha. Con estos parámetros extrínsecos, también se puede realizar la **rectificación epipolar** de las imágenes izquierda y derecha.

Primero hay que comprender la **geometría epipolar**: para cualquier punto espacial $P$ proyectado en $p_L$ en la imagen izquierda, su punto correspondiente $p_R$ en la imagen derecha debe estar situado sobre una línea determinada: la **línea epipolar**. Antes de la rectificación, las líneas epipolares suelen estar inclinadas, por lo que la correspondencia estéreo debe buscar coincidencias en una región 2D, lo que resulta costoso desde el punto de vista computacional y propenso a errores.

La **rectificación estéreo** utiliza los parámetros $(R, t)$ de la calibración estéreo para aplicar una rotación virtual a cada una de las imágenes izquierda y derecha, de modo que los planos de imagen de ambas cámaras sean coplanares y sus filas queden alineadas. Tras la rectificación, todas las líneas epipolares se vuelven horizontales y las proyecciones de un mismo punto espacial en las imágenes izquierda y derecha quedan estrictamente en la misma fila horizontal. Así, la correspondencia estéreo se reduce de una búsqueda 2D a una búsqueda 1D en dirección horizontal, lo que mejora considerablemente tanto la eficiencia como la precisión.

Los pasos principales de la rectificación:

1. Calibrar por separado los parámetros intrínsecos y los coeficientes de distorsión de las cámaras izquierda y derecha (calibración monocular).
2. A partir de pares de imágenes del tablero de calibración capturadas simultáneamente, calcular la rotación $R$ y la traslación $t$ entre las cámaras izquierda y derecha (el núcleo de la calibración estéreo).
3. Utilizar $(R, t)$ para construir las matrices de rotación virtual $R_1, R_2$ de las cámaras izquierda y derecha, de modo que los dos planos de imagen sean coplanares y sus filas queden alineadas.
4. Generar las tablas de mapeo para la rectificación y volver a mapear las imágenes originales izquierda y derecha para obtener el par de imágenes rectificadas.

Tras la rectificación, las proyecciones de un mismo punto espacial en las imágenes izquierda y derecha quedan estrictamente en la misma fila horizontal, por lo que la correspondencia estéreo solo necesita una búsqueda 1D en dirección horizontal.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/O2pFbJn65ouMDwxJyn6cTuUQnwg.png" alt="Epipolar rectification" /></div>

## Calibración práctica: de las imágenes a los parámetros utilizables

### Antes de empezar: comprueba estos 4 aspectos

| Comprobación                  | Por qué es importante                                                                          | Criterio de aceptación                                                        |
| ---------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Imágenes estables          | El desenfoque y la pérdida de fotogramas hacen que las posiciones de las esquinas no sean fiables                                | El tópico de imágenes sigue publicando; los bordes del tablero de ajedrez son nítidos              |
| Estado fijo del objetivo       | El enfoque automático cambia la distancia focal efectiva; la exposición automática puede afectar a la detección de esquinas | Bloquea el enfoque; fija la exposición y el balance de blancos en la medida de lo posible        |
| Tamaño preciso del tablero    | Un tamaño de casilla incorrecto altera toda la escala de distancias                                   | Mide el lado de una casilla y conviértelo a metros                         |
| Sincronización estéreo | Ambas cámaras deben ver el mismo tablero en el mismo instante                                 | Prefiere la sincronización por hardware; de lo contrario, registra y controla la tolerancia temporal |

> **Nota:** En esta sección se realiza la calibración de la cámara con ROS2. Si ROS2 aún no está instalado, consulta primero [1.4 Middleware de software para robots: guía rápida de ROS2 Humble](../M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble.md).

### Configuración del entorno y captura de datos

**Paso 1: Instala el paquete de calibración de cámaras de ROS2**

```bash
sudo apt install ros-humble-camera-calibration
sudo apt install ros-${ROS_DISTRO}-v4l2-camera
```

**Paso 2: Inicia el nodo de la cámara**

*Terminal 1*

```bash
ros2 run v4l2_camera v4l2_camera_node --ros-args \
    -r __node:=gmsl_cam0 \
    -r __ns:=/gmsl/cam0 \
    -p video_device:=/dev/video0 \
    -p image_size:="[1920,1536]" \
    -p pixel_format:=YUYV \
    -p output_encoding:=rgb8 \
    -p camera_frame_id:=gmsl_cam0_optical_frame \
    -p camera_info_url:=file:///home/seeed/.ros/camera_info/gmsl_cam0.yaml
```

**Comprueba primero la versión del controlador:** los parámetros anteriores se aplican al uso habitual de `v4l2_camera`; los distintos controladores GMSL / USB / MIPI pueden utilizar nombres de parámetros diferentes. Después de iniciar el nodo, ejecuta `ros2 param list /gmsl/cam0` para comprobar que los parámetros de dispositivo, resolución, codificación y `camera_info_url` existen y se aplican realmente antes de continuar con la calibración.

Abre otra terminal para comprobar si los datos del nodo de la cámara son normales:

*Terminal 2*

```bash
#查看相机话题是否存在
ros2 topic list -t
#查看画面数据是否正常
ros2 topic hz /gmsl/cam0/image_raw
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/CjIybHUa9our1nxs7ZFcCTJjn5g.png" alt="Topic list" /></div>

Si aparece el resultado anterior, significa que el nodo de la cámara puede transmitir con normalidad.

**Paso 3: Prepara el tablero de calibración e inicia la herramienta de calibración**

Este ejemplo utiliza el [tablero de ajedrez de 9×7](https://www.mrpt.org/downloads/camera-calibration-checker-board_9x7.pdf): tiene 9×7 casillas, por lo que sus esquinas interiores detectables son 8×6. Mide el lado de una casilla con una regla; si mide 20 mm, escribe el tamaño de la casilla en el comando como `0.020` (unidad: metros). Al imprimir, asegúrate de desactivar las opciones de escala, como "fit to page".

*Iniciar la calibración monocular*

```bash
ros2 run camera_calibration cameracalibrator \
  --no-service-check \
  --size 8x6 --square 0.020 \
  --ros-args -r image:=/gmsl/cam0/image_raw
```

> Parámetros y guardado:
>
> - `--size 8x6` es el número de esquinas interiores: 9×7 casillas corresponden a 8×6 esquinas interiores.
> - `--square 0.020` es la longitud del lado de una casilla en metros; debe coincidir con el valor medido.
> - `--no-service-check` permite que los controladores sin un servicio `SetCameraInfo` inicien la herramienta de calibración. Tras el cálculo, haz clic en **SAVE** para guardar el resultado; utiliza **COMMIT** solo cuando el controlador proporcione realmente ese servicio.

**Paso 4: Captura imágenes de calibración**

Coloca el tablero de calibración en el campo de visión de la cámara y varía su posición y orientación para cubrir distintas zonas de la imagen (centro, cuatro esquinas y bordes) y distintas profundidades. Consejos para la captura:

- Para la calibración monocular, captura **20–40** imágenes válidas; para la calibración estéreo, captura **30–50** pares sincronizados.
- El tablero debe ocupar **entre 1/3 y 2/3** del campo de visión; evita que sea demasiado pequeño (baja precisión en la detección de esquinas) o demasiado grande (fuera del campo de visión).

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/VJetbzVdfoyMkWxA3qhcZDyHnGe.jpg" alt="Calibration board size comparison" /></div>

- Las poses deben incluir inclinación (rotación de 30°–45° alrededor de los ejes X/Y) y rotación en el plano (alrededor del eje óptico), evitando poses similares en todas las imágenes.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/ZJvkbcxIMoI2ucxjUfGcL3N3nnb.png" alt="Capture coverage strategy" /></div>

- Asegúrate de que el tablero permanezca nítido y sin desenfoque por movimiento en todo momento, con iluminación uniforme y sin reflejos intensos.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/UOzBbirknoeGWyx3Zxcc6o3Dn7b.png" alt="Stereo calibration capture" /></div>

> **Consejo para la captura:** Utiliza la ventana de vista previa en directo de la herramienta $camera\_calibration$ y captura solo cuando las cuatro barras de progreso (X/Y/Size/Skew) estén en la zona verde; esto ayuda a garantizar la diversidad de los datos.

Después de capturar suficientes datos, haz clic en **CALIBRATE** para calcular los parámetros. Una vez finalizado el cálculo, comprueba los parámetros intrínsecos, los coeficientes de distorsión y el error de reproyección mostrados en la terminal; después, haz clic en **SAVE** para guardar el resultado. El archivo predeterminado es `/tmp/calibrationdata.tar.gz`. **COMMIT** es solo para controladores que proporcionan el servicio `SetCameraInfo`; este tutorial guarda un archivo YAML y lo carga cuando se inicia el controlador, por lo que no es necesario que COMMIT se ejecute correctamente.

**Convierte los resultados a YAML:** extrae `/tmp/calibrationdata.tar.gz`; la salida monocular contiene `ost.yaml` (es decir, el formato YAML estándar de camera_info), y la salida estéreo contiene `left.yaml` / `right.yaml`. Cámbiales el nombre y cópialos según sea necesario a la ruta de `camera_info_url` del paso 2 (por ejemplo, `/home/seeed/.ros/camera_info/gmsl_cam0.yaml`); después, reinicia el nodo de la cámara para que el controlador cargue la nueva calibración.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/rectification.png" alt="rectification.png" /></div>

### Calibración estéreo

La calibración estéreo requiere la captura sincronizada de imágenes de las cámaras izquierda y derecha. Al usar $camera\_calibration$, el comando de lanzamiento debe especificar los temas de ambas cámaras:

```bash
ros2 run camera_calibration cameracalibrator \
  --size 8x6 \
  --square 0.020 \
  --no-service-check \
  --ros-args -r left:=/stereo/left/image_raw \
  -r right:=/stereo/right/image_raw
```

**Principio de sincronización:** es preferible la sincronización por hardware, por lo que el comando estándar anterior no establece `--approximate`. Si el dispositivo solo admite sincronización por software, comprueba primero la diferencia entre las marcas de tiempo de las imágenes izquierda y derecha y, después, comienza con una tolerancia pequeña (por ejemplo, `--approximate=0.01`); no uses 0,1 s como valor predeterminado, ya que un tablero de calibración en movimiento puede cambiar de pose en 100 ms. Tras la calibración, además de los parámetros intrínsecos y la distorsión de cada cámara, también se obtienen $R$ y $T$ entre cámaras, así como $R_1/R_2$ y $P_1/P_2$ para la rectificación.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/ByPmbVDHRobNHfx0OhYcQdmAnfH.png" alt="Before/after epipolar rectification" /></div>

Al usar Kalibr para la calibración estéreo, basta con enumerar los temas izquierdo y derecho en `--topics` y especificar los dos modelos de cámara correspondientes en `--models`.

### Evaluación de la precisión y error de reproyección

El error de reproyección es el primer indicador de si una calibración es fiable. Puede entenderse como la distancia en píxeles entre «las esquinas que el software dibuja usando los parámetros de calibración» y «las esquinas realmente detectadas en la imagen»: cuanto menor sea la diferencia, mejor explicará el modelo este conjunto de imágenes. Pero no puede representarlo todo por sí solo: al evaluar, combínalo con la nitidez de las imágenes, la cobertura de las esquinas y la alineación epipolar estéreo.

$e_{rms} = \sqrt{\frac{1}{N} \sum_{i=1}^{N} \| \hat{p}_i - p_i \|^2}$

donde $\hat{p}_i$ es el punto proyectado, $p_i$ es la esquina realmente detectada y $N$ es el número total de esquinas.

| Error de reproyección (píxeles) | Grado de precisión | Notas                                                                                   |
| --------------------------- | -------------- | --------------------------------------------------------------------------------------- |
| < 0.5                       | Excelente      | Adecuado para mediciones de alta precisión y reconstrucción 3D                           |
| 0.5 – 1.0                   | Bueno          | Adecuado para la mayoría de las aplicaciones de SLAM y detección                         |
| 1.0 – 2.0                   | Aceptable      | Utilizable en escenarios menos exigentes en precisión; se recomienda mejorar los datos de captura |
| > 2.0                       | Inaceptable    | Vuelve a calibrar; comprueba el objetivo, el tablero de calibración y la calidad de captura |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/OAzGbzkpBoSutixCSFxcYUkLntc.png" alt="Reprojection error" /></div>

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/RZLZbnjCioHYDSximPFc20vPnih.png" alt="Per-frame error" /></div>

Los valores de la tabla son una referencia inicial para cámaras de perspectiva convencionales, no un umbral universal para todos los objetivos y resoluciones: en imágenes ultra gran angular, de ojo de pez o de baja resolución, evalúa según el modelo específico. Independientemente del valor, inspecciona siempre la distribución del error imagen por imagen; unas pocas imágenes claramente por encima de la media suelen indicar desenfoque por movimiento, detección incorrecta de esquinas o un tablero deformado, y deben eliminarse antes de volver a calcular.

### Exportación del YAML de camera_info

Tras la calibración, guarda los parámetros en formato YAML estándar para que los utilicen los módulos posteriores. A continuación se muestra el formato estándar de un archivo YAML monocular de $camera\_info$:

```yaml
image_width: 1280
image_height: 720
camera_name: front_camera
camera_matrix:
  rows: 3
  cols: 3
  data: [640.5, 0.0, 640.0, 0.0, 640.5, 360.0, 0.0, 0.0, 1.0]
distortion_model: plumb_bob
distortion_coefficients:
  rows: 1
  cols: 5
  data: [0.05, -0.02, 0.001, -0.001, 0.0]
rectification_matrix:
  rows: 3
  cols: 3
  data: [1.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 1.0]
projection_matrix:
  rows: 3
  cols: 4
  data: [640.5, 0.0, 640.0, 0.0, 0.0, 640.5, 360.0, 0.0, 0.0, 0.0, 1.0, 0.0]
```

| Campo                     | Cómo interpretarlo                                                                             | Usos principales                     |
| ------------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------ |
| `camera_matrix`           | Parámetros intrínsecos K: escala y centro que usa la cámara para convertir coordenadas normalizadas en píxeles | Corrección de distorsión, PnP, SLAM, medición |
| `distortion_coefficients` | Distorsión D: regla según la cual el objetivo desplaza los píxeles de los bordes de sus posiciones ideales | Corrección de imágenes               |
| `rectification_matrix`    | Rotación de rectificación R: transformación que alinea por filas el par de imágenes estéreo    | Correspondencia estéreo              |
| `projection_matrix`       | Proyección rectificada P; en la cámara derecha también codifica información de la línea base    | Cálculo de profundidad estéreo       |

En el caso estéreo, guarda un YAML para cada una de las cámaras izquierda y derecha; el $projection\_matrix$ de la cámara derecha contiene la información de la línea base ($P[0][3] = -f_x \cdot b$, donde $b$ es la longitud de la línea base).

En un sistema ROS, se recomienda cargar este YAML mediante el parámetro $camera\_info\_url$ del controlador de la cámara (de acuerdo con el paso 2 de este curso): por ejemplo, $v4l2\_camera$ especifica `-p camera_info_url:=file:///home/seeed/.ros/camera_info/gmsl_cam0.yaml`, y el controlador publica entonces el tema $sensor\_msgs/CameraInfo$ según esa calibración, para que se suscriban nodos como los de corrección de imágenes y SLAM.

### Avanzado: calibración de cuatro cámaras de ojo de pez (web) y entrega de archivos a 2.4

**Problema que resuelve esta sección:** el recorrido principal ya ha utilizado ROS para calibrar los parámetros `K/D` y `(R,t)` de la cámara estenopeica. El recorrido avanzado calibra las cuatro cámaras de ojo de pez de 198° y genera archivos que 2.4 puede utilizar directamente: JSON para AVM y YAML `equidistant` para el controlador ROS. La unión de imágenes en tiempo real, `valid_mask` y la aceptación métrica y de visión envolvente permanecen en 2.4; aquí no se inicia `avm_ros2`.

> **Punto de partida didáctico:** abre `http://<jetson-ip>:8090` en un navegador y sigue las páginas existentes: `/intrinsics` → `/extrinsics` (`/seam` es opcional; `/bev` en la web es solo una vista previa). Usa un tablero de ajedrez con **8×6 esquinas interiores, 25 mm**, distinto del tablero del ejemplo ROS del recorrido principal; no los mezcles. El YAML `plumb_bob` del recorrido principal no se utiliza en 2.4.

#### Lee primero: qué son los parámetros extrínsecos avanzados

Define el centro de la carrocería del vehículo como `base_link`. Para cada cámara, el programa utiliza el tablero de ajedrez situado en el suelo para calcular `T_base_camera` (la pose de la cámara respecto a la carrocería) y la homografía plana `H` que transforma «este conjunto de coordenadas corregidas de distorsión con `K/D/balance` → el suelo». `T_base_camera` se usa para TF; `H` es lo que realmente utiliza la IPM posterior. La BEV aquí es una proyección sobre el **plano del suelo**, no una reconstrucción 3D a una altura arbitraria.

El sistema de coordenadas del plano del suelo sigue la convención interna del paquete adjunto: `+X` hacia la derecha, `+Y` hacia delante, `+Z` hacia arriba; es diferente de ROS REP-103 (`+X` hacia delante, `+Y` hacia la izquierda). Al consultar otros materiales de ROS o conectar módulos, intercambia primero los ejes; no copies los valores directamente.

#### Por qué debe seguirse este procedimiento en la página de parámetros intrínsecos

En los bordes de la imagen de una cámara de ojo de pez de 198°, «añadir unos cuantos órdenes más a `k` de `plumb_bob`» ya no basta para compensar. La hipótesis estenopeica establece que, tras pasar por el centro óptico, la luz aún puede describirse mediante una perspectiva plana; cuando el campo de visión es demasiado amplio, los residuos de los bordes se amplifican con la `H` y la IPM posteriores, por lo que se debe usar Kannala–Brandt / `equidistant` de 4 parámetros mediante `cv2.fisheye.calibrate`.

**Diversidad, no acumulación de fotogramas.** La calibración es un problema inverso: cuando las poses son demasiado similares, `K/D` quedan indeterminados. La página sigue la cobertura X/Y/tamaño/inclinación de `camera_calibration` de ROS, en lugar de «simplemente tomar más imágenes». Se necesitan al menos 15 imágenes; se recomienda pulsar Calibrate solo cuando los cuatro ejes estén completamente cubiertos o el número de imágenes llegue aproximadamente a 40. Si pulsas el botón de cálculo con muestras insuficientes, los bordes pueden parecer corregidos, pero las uniones extrínsecas se desplazarán.

**Calcula antes de guardar.** El cálculo solo produce un resultado candidato. Comprueba primero la vista previa de corrección de distorsión y el informe de calidad: un fallo bloquea el guardado y una advertencia requiere confirmación; después, escribe en disco. Una vez que los errores de los bordes de ojo de pez se guardan en los parámetros intrínsecos oficiales, toda la `H` posterior será incorrecta.

**`balance` escala la `K_new` corregida de distorsión, no el objetivo.** `0` recorta la región no válida, `1` conserva todo el campo de visión y el valor predeterminado, cercano a `0.8`, tiende a conservar más. La vista previa de parámetros intrínsecos y los parámetros extrínsecos/BEV deben usar el mismo ajuste; de lo contrario, `H` no coincidirá.

**Archivos escritos en dos formatos:** YAML para el controlador ROS y JSON para AVM. Los nuevos parámetros intrínsecos marcan los parámetros extrínsecos anteriores como obsoletos, porque `H` se mide sobre «este conjunto de coordenadas corregidas de distorsión con `K/D/balance`». No uses el YAML `plumb_bob` del recorrido principal en este procedimiento.

#### Paso 1: iniciar la estación de calibración

La estación de calibración accede directamente al dispositivo V4L2 y no puede utilizarse al mismo tiempo que el controlador de cámara ROS. Primero detén cualquier instancia de `camera_driver` / `avm_ros2` y, después, inicia en el Jetson:

```bash
python3 tools/calib_web.py
```

Abre `http://<jetson-ip>:8090` en un navegador de un ordenador externo. No uses el centro de GPU `fisheye-avm-calib` en `:8787`: no es un comando de este curso.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/Lc1sbKOiVonIhtxGzoMcOzglnFg.png" alt="Four-fisheye interface" /></div>

#### Paso 2: Completa primero /intrinsics

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/KoFMbMvwgokPQ7xyQpEctsgRnQf.png" alt="Intrinsics calibration page" /></div>

1. Captura imágenes de cada cámara por separado: el tablero de ajedrez debe cubrir distintas posiciones, distancias e inclinaciones en el encuadre; observa X/Y/Size/Skew y no captures ráfagas de la misma pose solo para aumentar el número de imágenes.
2. Calibra solo cuando haya suficientes muestras. Comprueba primero la vista previa de corrección de distorsión: las líneas rectas deben verse rectas y los bordes no deben presentar ondulaciones.
3. No se puede guardar un informe de calidad con resultado de fallo; si aparece una advertencia, lee el motivo antes de confirmar. Después de guardar, deberían aparecer el JSON de esa dirección y un YAML con `distortion_model: equidistant`.

#### Por qué la página de parámetros extrínsecos debe completarse de esta manera

**Mide `H` directamente, sin derivarla de `K[r1 r2 t]`.** Cuando el suelo es aproximadamente plano, `H` reúne en una sola matriz «cómo ve esta cámara este suelo», evitando los residuos del modelo. La ecuación clave:

$s\begin{bmatrix}u\\v\\1\end{bmatrix}=H\begin{bmatrix}X\\Y\\1\end{bmatrix}$

**Colocación con cinta métrica:** los puntos del mundo se miden y los puntos de píxel se detectan. Si la distancia al borde cercano es incorrecta, la escala de toda la BEV también se desplazará.

**Promedio de ráfagas:** las esquinas de un solo fotograma presentan fluctuaciones y detecciones falsas. Tras la estabilización, captura una ráfaga de unos 8 fotogramas, alinea el orden, descarta los valores atípicos, calcula el promedio de las esquinas y ejecuta `findHomography`.

**Ambigüedad de 180°:** un tablero de ajedrez girado 180° se ve casi igual. Primero usa los bordes largos y cortos para descartar la solución falsa de 90°; después, usa la regla de perspectiva según la cual «el borde cercano parece más grande» para resolver la ambigüedad de 180°. Si se resuelve al revés, la imagen de esa dirección se invierte hacia el lado opuesto del vehículo.

**La página web `/bev` es solo una vista previa.** La unión en tiempo real con ROS, la máscara y la aceptación métrica y de visión envolvente corresponden a la sección 2.4. `/seam` es opcional: el corte de grafo traza la línea de unión por la ruta de mínima diferencia, en lugar de promediar una gran región de solapamiento.

#### Paso 3: Completa después /extrinsics

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/ZpkCbeTqNowTyvxtqd1clvQvnog.png" alt="Extrinsics calibration page" /></div>

1. Prepara solo una dirección a la vez. Coloca el tablero de ajedrez plano sobre el suelo y, siguiendo los valores `near_m` / `lateral_m` de la página, mide hasta el centro del vehículo con una cinta métrica; por defecto, el borde cercano está a unos 0,35 m y el borde largo queda en posición lateral.
2. Cuando las esquinas se estabilicen, captura una ráfaga para fijar la `H` de esa dirección. Las cuatro direcciones deben estar fijadas y guardadas para que los parámetros extrínsecos se consideren completos.
3. Si la imagen de una dirección se invierte hacia el lado opuesto, comprueba primero el orden de las esquinas a 180°; no te apresures a cambiar los parámetros intrínsecos.
4. Opcionalmente, accede a `/seam` para ver la línea de unión entre dos direcciones adyacentes; la página web `/bev` solo confirma que «la unión es aproximadamente correcta» y no constituye la aceptación de la sección 2.4.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/Ry6mbg0uDoTOYPx2UyUcCKtSnyv.png" alt="Seam diagnosis page" /></div>

#### Paso 4: Comprueba solo los archivos generados, no inicies avm_ros2

La finalización avanzada se evalúa en el disco, no en RViz. Debes tener todos los archivos siguientes:

- `calib_results/{front,back,left,right}.json`
- `calib_results/extrinsics.json`
- `camera_info/{front,back,left,right}.yaml` (`distortion_model: equidistant`)

El directorio de resultados predeterminado es `/home/seeed/workspace/ros2_bev/calib_results/`. Los nuevos parámetros intrínsecos marcan los extrínsecos anteriores como obsoletos: en ese caso, vuelve a calcular solo los extrínsecos; no es necesario repetir la calibración ROS del flujo principal. Al comienzo de la sección 2.4 se utilizan estos archivos directamente; allí no se realiza ninguna recalibración.

#### Lista de comprobación de aceptación y pautas de depuración

| Comprobación               | Criterio de aprobación                                                                          | Si falla, inspecciona primero                                          |
| ------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Modelo intrínseco    | Los YAML de las cuatro direcciones son `equidistant`, no `plumb_bob` del flujo principal                  | Si se introdujo por error un archivo de calibración monocular ROS en AVM |
| Diversidad           | Al menos 15 imágenes por dirección con cobertura de X/Y/Size/Skew, sin acumular la misma pose | Desviación de la corrección de distorsión en los bordes y líneas de unión extrínsecas inestables                 |
| Archivos extrínsecos | Cuatro JSON + `extrinsics.json`, sin marcar como obsoletos                                     | near_m, tablero de ajedrez de 8×6/25 mm y orden de las esquinas a 180°                   |
| Vista previa web         | `/bev` muestra las cuatro direcciones aproximadamente alrededor del vehículo                             | Es solo una vista previa; la aceptación métrica formal está en la sección 2.4                 |

**Recordatorio del alcance:** esta sección no controla el chasis ni trata la BEV web como un mapa LiDAR. Solo entrega los archivos de calibración que necesita la sección 2.4.

#### Ejecutar el código

> **Nota**: sustituye `<Jetson IP>` por la IP real de tu Jetson. Para encontrarla, ejecuta `hostname -I` en Jetson; no reutilices una dirección fija.

El código de esta sección se encuentra en `code/2.3_camera_calibration/` de este repositorio. `run_calib_web.sh` y `calib_web.py` usan por defecto las siguientes rutas de Jetson; despliégalos con esta estructura:

| Archivo del repositorio                             | Destino en Jetson              |
| ------------------------------------- | ------------------------------- |
| `j501_avm_calib/`                     | `~/ros2_ws/src/j501_avm_calib`  |
| `calib_web.py`, `camera_probe_gui.py` | `~/workspace/ros2_bev/tools/`   |
| `run_calib_web.sh`                    | `~/workspace/ros2_bev/scripts/` |

**clonar / obtener el código** (envíalo desde la copia local de este repositorio a Jetson)

```bash
scp -r code/2.3_camera_calibration/j501_avm_calib \
      seeed@<Jetson IP>:~/ros2_ws/src/
scp code/2.3_camera_calibration/calib_web.py \
    code/2.3_camera_calibration/camera_probe_gui.py \
    seeed@<Jetson IP>:~/workspace/ros2_bev/tools/
scp code/2.3_camera_calibration/run_calib_web.sh \
    seeed@<Jetson IP>:~/workspace/ros2_bev/scripts/
```

`j501_avm_calib` es el paquete de algoritmos que importa `calib_web.py` (`config`, `fisheye_math`, `homography`, `detect_board`, etc.). Las dependencias de Python son `numpy` / `opencv-python` (cv2) / `PyYAML`; se usa python3 del sistema, sin necesidad de un entorno virtual.

**configurar (compilar)**

```bash
cd ~/ros2_ws
source /opt/ros/humble/setup.bash
colcon build --packages-select j501_avm_calib --symlink-install
source install/setup.bash
```

**ejecutar (iniciar la estación de calibración)**

```bash
# 先确认 camera_driver / avm_ros2 已停（共享 V4L2 设备，否则 device busy）
pkill -x camera_driver || true
cd ~/workspace/ros2_bev
bash scripts/run_calib_web.sh        # 等价 python3 tools/calib_web.py --port 8090
```

Abre `http://<Jetson IP>:8090` en un navegador externo y sigue `/intrinsics` → `/extrinsics` (`/seam` es opcional; `/bev` es solo una vista previa).

**Ubicaciones de los archivos generados**

- JSON de parámetros intrínsecos + extrínsecos: `~/workspace/ros2_bev/calib_results/{front,back,left,right}.json`, `~/workspace/ros2_bev/calib_results/extrinsics.json`
- YAML de camera_info: `~/ros2_ws/src/j501_avm_calib/config/camera_info/{front,back,left,right}.yaml` (`distortion_model: equidistant`), con una copia en `~/ros2_ws/install/j501_avm_calib/share/j501_avm_calib/config/camera_info/`

## Entregables y criterios de aceptación

No des el trabajo por terminado solo porque «la herramienta indica que se ha completado correctamente». Después de la calibración, comprueba en orden: si el controlador puede cargar el archivo de parámetros, si las líneas rectas se ven más rectas tras corregir la distorsión, si el error de reproyección monocular es razonable y si las correspondencias estéreo se encuentran en la misma fila horizontal. Solo cuando se cumplan las cuatro condiciones podrán los sistemas posteriores utilizar esta calibración de forma fiable.

### Lista de comprobación de entregables

1. **Archivos YAML de parámetros de calibración**: 1 para monocular, 2 para estéreo (left.yaml / right.yaml), en el formato estándar indicado anteriormente.
2. **Informe de precisión de la calibración**: incluye el error de reproyección (RMS global + distribución por fotograma), la matriz intrínseca, los coeficientes de distorsión, los parámetros extrínsecos estéreo (si los hay), el número de imágenes capturadas y el número de fotogramas válidos.
3. **Datos sin procesar** (opcionales, pero recomendados): el conjunto de imágenes de calibración o el archivo bag de ROS, para su posterior reproducción y optimización.
4. **Avanzado (opcional, pero obligatorio antes de pasar a la sección 2.4)**: `calib_results/{front,back,left,right}.json`, `extrinsics.json` y 4 archivos `camera_info/<dir>.yaml` (`distortion_model: equidistant`). Puedes superar esta etapa sin iniciar `avm_ros2`. El YAML `plumb_bob` del flujo principal no está en esta lista.

### Criterios de aceptación

- Para objetivos de perspectiva convencionales, un RMS de reproyección ≤ 1,0 píxel puede servir como referencia inicial; para objetivos ultra gran angular, de ojo de pez y tareas de medición de alta precisión, evalúa el modelo del objetivo, la resolución, la distribución del error y la aplicación real, en lugar de usar un único umbral.
- Los archivos YAML tienen todos los campos completos y $image\_proc$ o el controlador de la cámara ($camera\_info\_url$) pueden cargarlos normalmente.
- Tras la rectificación estéreo, las líneas epipolares están alineadas horizontalmente y la diferencia de coordenadas de fila de los puntos correspondientes entre las imágenes izquierda y derecha es ≤ 1 píxel.
- El informe de precisión contiene todos los datos y no presenta fotogramas anómalos con valores atípicos en la distribución del error.
- Avanzado: puedes explicar verbalmente por qué las cuatro cámaras de ojo de pez no se calibran con `plumb_bob`, por qué importa la diversidad en lugar de acumular fotogramas, por qué los nuevos parámetros intrínsecos requieren recalcular los extrínsecos y por qué el tablero de ajedrez presenta una ambigüedad de 180°; los archivos generados en disco están completos y el YAML es `equidistant`.

## Preguntas frecuentes y solución de problemas

### La detección de esquinas falla o es inestable

- **Causa**: tablero demasiado pequeño, imagen borrosa, iluminación insuficiente o excesiva, o contraste insuficiente del tablero de ajedrez.
- **Solución**: aumenta la proporción del campo de visión que ocupa el tablero, asegúrate de que la imagen sea nítida, ajusta la iluminación para evitar reflejos y utiliza un tablero de alto contraste.

### Error de reproyección demasiado alto

- **Causa**: poses de captura poco variadas, fotogramas borrosos por movimiento, enfoque automático que cambia la distancia focal o medición imprecisa del tamaño de los cuadrados del tablero.
- **Solución**: aumenta la variedad de poses, inspecciona los fotogramas uno por uno y elimina los que tengan errores elevados, bloquea el enfoque y la exposición de la cámara y vuelve a medir con precisión el tamaño de los cuadrados.

### Líneas epipolares desalineadas después de la rectificación estéreo

- **Causa**: error elevado de sincronización temporal entre las cámaras izquierda y derecha, datos insuficientes de calibración estéreo o vibraciones debidas a una fijación flexible entre las cámaras.
- **Solución**: utiliza un disparo de sincronización por hardware o reduce la tolerancia de `--approximate`, aumenta el número de pares de imágenes de calibración estéreo y asegúrate de que las cámaras estén montadas rígidamente.

### Kalibr presenta errores o no converge

- **Causa**: tópicos de imagen discontinuos en el archivo bag, configuración del tablero que no coincide con la realidad o resolución de imagen demasiado alta que provoca memoria insuficiente.
- **Solución**: comprueba los tópicos y la frecuencia de fotogramas del archivo bag, verifica los parámetros de `aprilgrid.yaml`, reduce la resolución de la imagen o utiliza la opción `--dont-show-extract`.

### Avanzado: falla la calibración de las cuatro cámaras de ojo de pez o los archivos generados no coinciden con 2.4

- **Desviación de los bordes en los parámetros intrínsecos / uniones inestables en los parámetros extrínsecos**: no se trata de añadir más órdenes a `plumb_bob`. Confirma que utilizaste `equidistant` de `/intrinsics`, con cobertura de X/Y/tamaño/inclinación en lugar de acumular la misma pose.
- **Los parámetros extrínsecos anteriores quedan obsoletos tras obtener nuevos parámetros intrínsecos**: `H` está vinculado a este `K/D/balance`. Repite únicamente `/extrinsics`; no vuelvas a modificar el YAML de ROS del flujo principal.
- **Una dirección se invierte hacia el lado opuesto del vehículo**: comprueba primero el orden de las esquinas a 180° (el borde cercano debe verse más grande); no recalibres primero los parámetros intrínsecos.
- **2.4 no puede leer los archivos**: confirma que el disco contiene 4 archivos json, `extrinsics.json` y 4 archivos YAML de `equidistant`; el `plumb_bob` del flujo principal no se puede utilizar como entrada para `avm_ros2`.

> **Siguiente paso:** después de completar la calibración de esta lección, puedes continuar con M3 (SLAM visual) o M4 (detección de objetos), configurando el YAML de $camera\_info$ en los algoritmos correspondientes. Para la visión de brazos robóticos, continúa con la calibración mano-ojo y el servocontrol visual de M9.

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
