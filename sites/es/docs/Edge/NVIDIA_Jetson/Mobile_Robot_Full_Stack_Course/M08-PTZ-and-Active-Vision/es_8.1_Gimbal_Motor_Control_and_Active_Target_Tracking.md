---
title: "Control de motores del gimbal PTZ y seguimiento activo de objetivos en NVIDIA Jetson"
description: "Curso integral de robótica móvil: 8.1 Control de motores de un gimbal y seguimiento activo de objetivos"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_gimbal_motor_control_active_target
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 8.1 Control de motores de un gimbal y seguimiento activo de objetivos

[Inglés](/es/jetson_mobile_robot_gimbal_motor_control_active_target)

En los robots móviles, las cámaras suelen utilizarse para la percepción del entorno, la detección de objetos y la navegación autónoma. Sin embargo, una cámara fija solo puede observar el entorno en una dirección determinada. Una vez que el objetivo sale del campo de visión de la cámara, el robot puede perder la capacidad de percibirlo.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/01-gimbal-hardware.png" alt="A dual-axis motorized gimbal carrying a camera" /></div>


Al añadir un gimbal motorizado, un robot puede ajustar activamente la dirección de visión de la cámara según lo que percibe y, de este modo, seguir un objetivo en tiempo real. Combinar la percepción visual con el control del movimiento de esta manera es una de las aplicaciones principales de la visión activa.

## Objetivos de aprendizaje y requisitos previos

- Explicar la diferencia entre visión pasiva y activa, y la función del gimbal en cada una.
- Describir los ejes de giro horizontal y vertical de un gimbal de dos ejes y explicar por qué es importante la retroalimentación de posición.
- Expresar el error de seguimiento mediante el desplazamiento entre el centro del cuadro de detección y el centro de la imagen.
- Explicar qué aporta cada uno de los términos P, I y D, y por qué es razonable comenzar solo con P.
- Describir cómo afectan la banda muerta, el filtrado, la latencia del sistema y los límites de velocidad al comportamiento del seguimiento.

Este capítulo aborda conceptos y principios de control antes de la práctica y no requiere los contenidos de mapeo y navegación de M6. En la práctica se ejecutan comandos de terminal y programas de Python en un Jetson, por lo que se espera experiencia básica con la línea de comandos de Linux.

## 8.1.1 De la visión pasiva a la visión activa

La **visión pasiva** significa que el robot obtiene información del entorno mediante una cámara fija. La **visión activa** permite al robot ajustar la posición, la pose o la dirección de visión de la cámara según los resultados de la percepción, para obtener información más útil.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/02-passive-vs-active.png" alt="Field of view in passive and active vision" /></div>


La diferencia no se limita a si la cámara puede girar. En la visión pasiva, el campo de visión es un cono fijo y un objetivo fuera de ese cono simplemente no se observa. La visión activa permite mover ese cono, lo que añade al sistema un grado de libertad controlable: hacia dónde mirar.

## 8.1.2 Estructura y principio de funcionamiento de un gimbal

Un gimbal es un actuador mecánico que ajusta la pose espacial de un dispositivo. Se utiliza ampliamente en robots, drones, cámaras de seguridad y equipos fotográficos. Los robots móviles suelen utilizar un **gimbal de giro horizontal y vertical**, que controla las direcciones de visión horizontal y vertical de la cámara mediante dos ejes de rotación independientes.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/03-dual-axis-gimbal.png" alt="Mechanical structure of a dual-axis gimbal" /></div>


- Giro horizontal / guiñada: rotación horizontal
- Giro vertical / cabeceo: rotación vertical
- Cámara: sensor visual
- Motor: actuador de accionamiento
- Codificador: retroalimentación de posición

Utiliza servomotores de bus con retroalimentación de posición para construir el gimbal de dos ejes, lo que simplifica el control del hardware. El gimbal necesita saber hacia dónde apunta en ese momento antes de poder realizar el siguiente movimiento desde ese ángulo. Sin retroalimentación de posición, el controlador solo puede estimar el ángulo mediante la medición del tiempo, y el error acumulado se manifiesta directamente como una desviación de apuntado.

## 8.1.3 Localización del objetivo en coordenadas de imagen

Utiliza OpenCV o un modelo de detección de objetos para obtener el cuadro delimitador del objetivo y, a continuación, calcula su centro.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/04-yolo-detection.png" alt="Detection boxes and confidence scores" /></div>

*Fuente de la imagen: [demostración en vivo de YOLO](https://labs.itsyall.com/demos/yolo).*

Dado un cuadro de detección $(x_1,y_1,x_2,y_2)$, el centro del objetivo es:

$$
u=\frac{x_1+x_2}{2},\quad v=\frac{y_1+y_2}{2}.
$$

Si el centro de la imagen está en $(c_x,c_y)$, el error de seguimiento es:

$$
e_x=u-c_x,\quad e_y=v-c_y.
$$

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/05-tracking-error.png" alt="Offset between the image center and the target center" /></div>


Calcular el desplazamiento entre el centro del objetivo y el centro de la imagen indica al gimbal en qué dirección y cuánto debe girar. El objetivo básico del seguimiento activo es seguir ajustando la pose del gimbal hasta que ese desplazamiento se aproxime a cero.

**Reflexiona:** ¿Qué indica el signo del error? Si $e_x>0$, ¿a qué lado del centro de la imagen se encuentra el objetivo y en qué dirección debe girar el eje horizontal?

## 8.1.4 Seguimiento activo de objetivos basado en PID

En la práctica, el objetivo sigue moviéndose, por lo que el gimbal no puede ajustarse una sola vez y detenerse. Debe adquirir imágenes, calcular el error y actualizar su movimiento repetidamente. Este proceso forma un **sistema de control de lazo cerrado** típico.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/06-pid-loop.png" alt="PID-based active tracking loop" /></div>


### Fundamentos del control PID

PID (proporcional-integral-derivativo) es un algoritmo clásico de control por retroalimentación compuesto por tres términos: proporcional, integral y derivativo. Su forma básica es:

$$
U(t)=\underbrace{K_p e(t)}_{\text{Proporcional}}+\underbrace{K_i\int_0^t e(\tau)\,\mathrm{d}\tau}_{\text{Integral}}+\underbrace{K_d\frac{\mathrm{d}e(t)}{\mathrm{d}t}}_{\text{Derivativo}}.
$$

En un sistema de seguimiento con gimbal, los ejes de guiñada y cabeceo pueden tener cada uno un controlador independiente. Los tres términos pueden entenderse de la siguiente manera:

| Término | Función | Interpretación |
| --- | --- | --- |
| P: proporcional | Genera una salida de control a partir del error actual | Cuanto mayor sea la desviación respecto al objetivo, más rápido será el giro |
| I: integral | Acumula el error pasado para eliminar la desviación en estado estacionario | Si sigue desviado del objetivo, continúa corrigiendo |
| D: derivativo | Ajusta la salida según cómo cambia el error | Reduce la velocidad al acercarse al objetivo |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/07-pid-response.png" alt="System response under different damping" /></div>

*Fuente de la imagen: [Explicación del controlador PID](https://electrical-world.com/posts/pid-controller-explained-loop-tunning-and-formulas).*

Si la ganancia proporcional es demasiado pequeña, el gimbal responde lentamente al movimiento del objetivo. Si es demasiado grande, la latencia del procesamiento visual y la del motor pueden provocar sobreimpulso u oscilaciones sostenidas. Unos parámetros de control adecuados permiten que el gimbal alcance el objetivo rápidamente y mantenga un movimiento estable y suave.

Para una tarea de seguimiento sencilla, comienza con control P e introduce I y D gradualmente según lo requiera el comportamiento observado. No es necesario utilizar un controlador PID completo desde el principio.

## 8.1.5 Cuestiones de ingeniería en la visión activa

En teoría, calcular continuamente el error visual y accionar el motor es suficiente para seguir un objetivo. Las aplicaciones robóticas reales también deben gestionar el ruido de detección, la latencia del sistema, los límites del motor y la pérdida del objetivo.

1. **Banda muerta**

   Los resultados de detección proceden de un modelo de estimación, por lo que contienen cierto grado de error. Incluso cuando el objetivo está inmóvil, el centro del cuadro de detección puede seguir desplazándose. Si el gimbal reacciona a cada píxel de cambio, vibrará continuamente con pequeños movimientos.

   Un margen de tolerancia alrededor del centro de la imagen, denominado banda muerta, resuelve este problema. Cuando el error cae por debajo del umbral, el gimbal deja de ajustarse, lo que elimina movimientos innecesarios del motor.

2. **Filtrado del resultado de detección**

   Para reducir el efecto del ruido de detección en el control del motor, suaviza el centro del objetivo con un filtro de paso bajo. Una opción sencilla es una media móvil exponencial:

   $$
   \hat e_t=\alpha e_t+(1-\alpha)\hat e_{t-1}.
   $$

   Aquí $\alpha$ es el coeficiente del filtro, mayor que 0 y menor o igual que 1.

   <div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/08-filter-compare.png" alt="Visual error before and after filtering" /></div>


   El filtrado mejora la suavidad, pero un filtrado más intenso también añade latencia. Es necesario equilibrar la velocidad de respuesta y la estabilidad.

3. **Latencia del sistema y frecuencia de control**

   La velocidad de respuesta de un sistema de visión activa depende no solo del motor, sino también de la captura de imágenes, la inferencia de IA, la transferencia de datos y el envío de comandos. Cuando el procesamiento visual es lento, la posición del objetivo que llega al controlador puede estar desactualizada y el gimbal se retrasa. Normalmente, el lazo de control visual y el lazo de control de bajo nivel del motor funcionan a distintas frecuencias.

## 8.1.6 Práctica: seguimiento activo de objetivos con un gimbal de dos ejes en Jetson

Esta práctica recibe imágenes RGB como entrada, utiliza YOLO26 para detectar una banana y acciona un gimbal de dos ejes a partir del desplazamiento entre el centro de la banana y el centro de la imagen, de modo que la cámara siga activamente el objetivo.

### Objetivos del laboratorio

1. Controlar los ángulos de giro e inclinación del gimbal.
2. Detectar un plátano con YOLO26 y mostrar el cuadro de detección y la confianza en la vista previa.
3. Ajustar la dirección del gimbal a partir del error en la imagen y observar el comportamiento del seguimiento.
4. Comprender cómo afectan la banda muerta, el filtrado y el control proporcional no lineal a la suavidad del movimiento.

### Equipo

- reComputer Robotics J5012
- Cámara de profundidad USB Orbbec Gemini 335Lg
- Gimbal de servomotores de dos ejes WHEELTEC C06 con una fuente de alimentación externa de 12 V
- Un plátano como objetivo de seguimiento

Nota: estos dispositivos pueden sustituirse por otros modelos.

### Principio de funcionamiento

Después de que YOLO26 detecta el plátano, el centro del objetivo y el centro de la imagen son:

```text
target center: (u, v)
image center:  (cx, cy)
```

Los errores horizontal y vertical de la imagen son:

```text
horizontal error: ex = u - cx
vertical error:   ey = v - cy
```

El programa controla el eje de giro a partir de `ex` y el eje de inclinación a partir de `ey`, de modo que el plátano se desplaza hacia el centro del fotograma.

Para reducir las oscilaciones, el programa de referencia aplica las siguientes medidas:

1. **Filtrado de la posición del objetivo**: media móvil exponencial sobre el centro de detección, que reduce el efecto de las fluctuaciones del cuadro.
2. **Banda muerta central**: deja de ajustar un eje cuando su error es inferior a 30 píxeles.
3. **Control proporcional no lineal**: se mueve rápidamente ante errores grandes y reduce la velocidad cerca del objetivo.
4. **Límite de velocidad**: la velocidad máxima de comando predeterminada es de 45°/s.
5. **Protección ante la pérdida del objetivo**: cuando no se detecta el plátano, mantiene la última posición conocida del objetivo.

La ganancia integral `Ki` y la ganancia derivativa `Kd` predeterminadas son ambas 0, por lo que se trata de un **control P no lineal**, no de un controlador PID completo.

### Procedimiento

**Paso 1.** Conecta la cámara y la placa de control del gimbal al Jetson mediante USB, y conecta la fuente de alimentación externa de 12 V a la placa de control.

**Paso 2.** Pulsa brevemente el botón **User** de la placa de control para cambiar al modo de control serie.

Comprueba los nodos de dispositivo:

```bash
ls /dev/video*
ls /dev/ttyACM* /dev/ttyUSB* 2>/dev/null
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/09-device-nodes.png" alt="Confirming video and serial device nodes" /></div>


> Sigue el manual del gimbal de la cámara que utilices para completar esta configuración.

**Paso 3.** Mueve el gimbal a su posición inicial.

Entra en el directorio del laboratorio y establece el giro en 40° y la inclinación en 120°:

```bash
cd ~/active-gimbal-lab
python3 gimbal_move.py 40 120
```

**Paso 4.** Prueba la detección del plátano.

Ejecuta lo siguiente en el escritorio gráfico o en una terminal compatible con el reenvío de X11:

```bash
python3 active_gimbal_tracking.py --confidence 0.25
```

Coloca el plátano en el campo de visión de la cámara. Si la detección se realiza correctamente, el fotograma muestra un cuadro delimitador y el programa permanece en modo de vista previa sin controlar el gimbal. Pulsa `q` o `Esc` para salir.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/10-preview-detection.png" alt="Banana detection in preview mode" /></div>


**Paso 5.** Inicia el seguimiento activo.

Ejecuta lo siguiente en una terminal del Jetson:

```bash
python3 active_gimbal_tracking.py \
  --actuate \
  --port /dev/ttyACM0 \
  --confidence 0.25
```

Mueve el plátano lentamente y observa si el gimbal lo mantiene cerca del centro del fotograma. Pulsa `q`, `Esc` o `Ctrl+C` en la terminal para detener el programa.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/11-tracking-run.gif" alt="Active tracking in operation" /></div>


**Paso 6.** Ajusta los parámetros.

Si el gimbal oscila, reduce la ganancia y la velocidad máxima:

```bash
python3 active_gimbal_tracking.py \
  --actuate \
  --port /dev/ttyACM0 \
  --confidence 0.25 \
  --kp 0.18 \
  --max-speed 25
```

## 8.1.7 Resumen

Este capítulo presentó los conceptos básicos de la visión activa, la estructura mecánica de un gimbal de dos ejes, el método de control de motores y el seguimiento de objetivos basado en retroalimentación visual. Al cerrar este bucle, el robot ya no solo recibe información visual de forma pasiva, sino que puede reorientar activamente su propia dirección de visión en función de lo que percibe.

El seguimiento de un objetivo únicamente con un gimbal sigue teniendo limitaciones. Si el objetivo continúa moviéndose, el gimbal puede alcanzar su límite mecánico de rotación; si cambia la distancia al objetivo, el gimbal no puede ajustar la distancia entre el robot y el objetivo.

Por ello, el siguiente capítulo, 8.2 Coordinación entre el gimbal y el chasis y servocontrol visual, introduce un chasis móvil para que el robot no solo pueda mirar al objetivo, sino también desplazarse hacia él. Esto amplía la capacidad de seguimiento visual del objetivo a seguimiento mediante desplazamiento.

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

