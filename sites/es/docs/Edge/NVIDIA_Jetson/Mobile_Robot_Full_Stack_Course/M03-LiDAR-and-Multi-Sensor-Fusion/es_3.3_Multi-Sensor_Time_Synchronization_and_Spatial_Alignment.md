---
title: "3.3 Sincronización temporal y alineación espacial de múltiples sensores"
description: "Curso integral de robótica móvil: 3.3 Sincronización temporal y alineación espacial de múltiples sensores"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_multi_sensor_time_synchronization_spatial
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 3.3 Sincronización temporal y alineación espacial de múltiples sensores

La fusión de sensores requiere algo más que la publicación de datos en todos los tópicos. Cada medición debe responder a dos preguntas: ¿cuándo se produjo? ¿Dónde se realizó en el robot y en qué dirección? La primera corresponde a la sincronización temporal; la segunda, a la alineación espacial. Un error en cualquiera de las dos puede hacer que un entorno estático parezca moverse mientras el robot está en movimiento.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.3_Multi-Sensor_Time_Synchronization_and_Spatial_Alignment/images/time_and_spatial_alignment.png" alt="Multi-sensor time pulse synchronization and coordinate-frame alignment" /></div>

> Figura 3.3: A la izquierda se muestran las marcas de tiempo de distintos sensores alineadas con un reloj común. A la derecha se muestran los sistemas de coordenadas de los sensores transformados al sistema de coordenadas del cuerpo del robot mediante parámetros extrínsecos.

## Objetivos de aprendizaje

- Distinguir entre el tiempo de muestreo, el tiempo del dispositivo, el tiempo de recepción del equipo anfitrión y el tiempo de ROS;
- Establecer un reloj común a nivel de equipo anfitrión mediante chrony o PTP;
- Diseñar un árbol TF correcto `map → odom → base_link → sensor_link`;
- Comprender los parámetros intrínsecos, los parámetros extrínsecos y las convenciones de coordenadas;
- Verificar los desfases temporales y los errores extrínsecos mediante métodos reproducibles.

## 3.3.1 Por qué importa la sincronización temporal

Supongamos que un robot se desplaza a $1\,m/s$. Si los datos del LiDAR y de velocidad de las ruedas difieren en $100\,ms$, sus posiciones correspondientes pueden diferir en $0.1\,m$. Durante la rotación, incluso unos pocos milisegundos de error pueden producir bordes duplicados en una nube de puntos.

Un mensaje de sensor puede implicar:

- **Tiempo de muestreo**: momento en que se midió realmente la magnitud física;
- **Tiempo del dispositivo**: marca de tiempo registrada por el reloj interno del sensor;
- **Tiempo de recepción**: momento en que los datos llegaron al controlador del J501;
- **Tiempo de ROS**: dominio temporal utilizado por `header.stamp` del mensaje;
- **Tiempo de procesamiento**: momento en que el algoritmo terminó de procesar y publicó su resultado.

Siempre que sea posible, el controlador debe establecer `header.stamp` con el tiempo de muestreo, en lugar del momento de inicio de la función de devolución de llamada o de publicación del mensaje. La transmisión por red y la agrupación de paquetes pueden introducir fluctuaciones en el tiempo de recepción.

## 3.3.2 Selección de un método de sincronización

| Método | Condiciones de aplicación | Características |
| --- | --- | --- |
| Línea de disparo/sincronización por hardware | El dispositivo admite disparo, PPS o sincronización | Máxima precisión; alinea los instantes reales de muestreo |
| PTP (IEEE 1588) | Los dispositivos y las tarjetas de red admiten marcas de tiempo por hardware | Adecuado para LiDAR Ethernet, cámaras y sistemas con varios equipos |
| PPS de GNSS + mensaje de tiempo | Hay un receptor GNSS disponible | PPS proporciona el límite de cada segundo; el mensaje proporciona el tiempo absoluto |
| NTP/chrony | Dispositivos de red generales | Fácil de implementar para sincronizar los relojes de los equipos anfitriones; la precisión depende de la red |
| Sincronización aproximada por software | Ya existen mensajes con marcas de tiempo | Solo empareja mensajes cercanos; no puede corregir marcas de tiempo incorrectas |

La prioridad habitual es: reloj de hardware compartido o disparo por hardware > PTP/PPS > chrony > emparejamiento de mensajes solo por software.

## 3.3.3 Sincronización del reloj del equipo anfitrión

### chrony

chrony es adecuado cuando el J501 y el equipo de desarrollo están en la misma LAN, pero los dispositivos no admiten PTP por hardware:

```bash
sudo apt install -y chrony
chronyc tracking
chronyc sources -v
```

Inspecciona `System time`, `Last offset` y el estado de la fuente. No basta con que los relojes de los equipos anfitriones coincidan; el controlador también debe convertir correctamente el tiempo del dispositivo del sensor.

### PTP

Primero, comprueba las capacidades de marcado de tiempo de la tarjeta de red:

```bash
ethtool -T eth1
ls -l /dev/ptp*
```

A continuación se muestran comandos habituales para depurar un dispositivo PTP esclavo. La interfaz, la configuración y los roles maestro/esclavo reales dependen del diseño de la red:

```bash
sudo apt install -y linuxptp
sudo ptp4l -i eth1 -m -s
sudo phc2sys -s eth1 -c CLOCK_REALTIME -m
```

Para el despliegue en producción, utiliza servicios de systemd y un archivo de configuración explícito. No permitas que chrony y `phc2sys` compitan por el control del reloj del sistema. Registra el rango estable del desfase PTP y espera a que el reloj se sincronice antes de iniciar la fusión de sensores.

## 3.3.4 Diagnóstico de marcas de tiempo en ROS 2

```bash
ros2 topic echo /points_raw --once --field header
ros2 topic echo /imu/data --once --field header
ros2 topic echo /wheel/odometry --once --field header
```

Realiza las siguientes comprobaciones:

- Las marcas de tiempo deben ser distintas de cero y aumentar de forma monótona;
- Un reinicio del dispositivo o un cambio de fuente de tiempo no debe hacer retroceder el tiempo sin aviso;
- Todos los mensajes de un mismo rosbag deben utilizar el mismo dominio temporal;
- Al reproducir un rosbag, utiliza de forma coherente `/clock` y `use_sim_time=true`;
- Mide por separado la latencia, la fluctuación y la pérdida de paquetes. Una latencia media baja no implica una fluctuación baja.

La sincronización aproximada solo empareja mensajes cuya diferencia de marcas de tiempo está dentro de un umbral. Un umbral demasiado pequeño descarta pares con frecuencia; uno demasiado grande combina mediciones de distintos instantes. Mide la distribución de las diferencias entre marcas de tiempo antes de establecer la longitud de la cola y la tolerancia.

```python
from message_filters import Subscriber, ApproximateTimeSynchronizer
from sensor_msgs.msg import Imu, PointCloud2

cloud_sub = Subscriber(node, PointCloud2, '/points_raw')
imu_sub = Subscriber(node, Imu, '/imu/data')
sync = ApproximateTimeSynchronizer(
    [cloud_sub, imu_sub], queue_size=30, slop=0.02)
sync.registerCallback(synchronized_callback)
```

`slop=0.02` solo permite una diferencia temporal entre mensajes de aproximadamente 20 ms; no es un método de sincronización de relojes. La corrección de la distorsión por movimiento del LiDAR también suele requerir el desfase temporal de cada punto con respecto al escaneo completo.

## 3.3.5 Construcción de un árbol TF unificado

Estructura básica recomendada:

```text
map                 Global continuity is not guaranteed; corrected by localization
└── odom            Locally continuous and jump-free, but drifts over time
    └── base_link   Robot body reference frame
        ├── lidar_link
        ├── imu_link
        └── gps_link
```

- `map → odom` suele publicarse mediante la localización global o SLAM;
- `odom → base_link` suele publicarse mediante la odometría o un nodo de fusión local;
- `base_link → sensor_link` es una transformación extrínseca estática obtenida mediante medición o calibración;
- Cada par de sistemas de coordenadas padre-hijo debe tener exactamente un publicador.

Según REP-103, la convención habitual para el sistema de coordenadas del cuerpo es `x` hacia delante, `y` hacia la izquierda y `z` hacia arriba. Si los ejes nativos de un sensor son diferentes, el controlador o una transformación fija deben convertirlos explícitamente. Cambiar únicamente el nombre de `frame_id` no transforma los datos.

## 3.3.6 Medición y publicación de parámetros extrínsecos

Una transformación extrínseca consta de una traslación $t$ y una rotación $R$:

$$
p_{base}=R_{base}^{sensor}p_{sensor}+t_{base}^{sensor}
$$

Obtén una estimación inicial con una cinta métrica, un calibre y herramientas de medición angular; después, ajústala mediante planos, esquinas de paredes o un patrón de calibración. Registra las unidades, el orden de rotación, los sistemas de coordenadas padre e hijo y la fecha de calibración.

El siguiente ejemplo sitúa el sensor 0,20 m por delante de `base_link`, 0 m a su izquierda y 0,35 m por encima, sin rotación:

```bash
ros2 run tf2_ros static_transform_publisher \
  --x 0.20 --y 0.00 --z 0.35 \
  --roll 0.0 --pitch 0.0 --yaw 0.0 \
  --frame-id base_link --child-frame-id lidar_link
```

Sustituye estos valores de ejemplo por mediciones reales; no los copies directamente en un robot real.

Inspecciona TF:

```bash
ros2 run tf2_ros tf2_echo base_link lidar_link
ros2 run tf2_tools view_frames
ros2 topic echo /tf_static --once
```

`view_frames` genera un informe del árbol de coordenadas. Si falla la búsqueda de TF, comprueba la escritura de los nombres de los sistemas de coordenadas, la dirección de publicación, las marcas de tiempo, los subárboles desconectados y los publicadores duplicados.

## 3.3.7 Validación espaciotemporal conjunta

### Validación estática

1. Mantén el robot inmóvil sobre un suelo nivelado cerca de una pared vertical;
2. Transforma la nube de puntos a `base_link`;
3. El suelo debe aparecer aproximadamente horizontal y la pared vertical;
4. Mueve un tablero de calibración alrededor del sensor y verifica que las direcciones hacia delante, izquierda y arriba coincidan con las de RViz2.

### Validación dinámica

1. Conduce el robot lentamente en línea recta junto a una esquina fija de una pared;
2. Después, hazlo girar lentamente una vuelta completa sobre sí mismo;
3. Registra simultáneamente la nube de puntos, la IMU, la velocidad de las ruedas, TF y el estado del reloj;
4. Si los datos se alinean en reposo, pero producen bordes dobles o curvaturas en movimiento, sospecha primero de un desfase temporal;
5. Si aparece un desfase direccional fijo tanto en reposo como en movimiento, sospecha primero de la transformación extrínseca.

Pequeños cambios controlados en el desfase temporal o en el parámetro extrínseco de guiñada pueden ayudar a determinar si el error disminuye de forma sistemática. Sin embargo, los parámetros finales deben estar respaldados por datos y no ajustarse únicamente a ojo.

## Práctica y criterios de aceptación

1. Exporta el estado de sincronización de chrony o PTP;
2. Mide las frecuencias de los mensajes y las diferencias entre marcas de tiempo consecutivas de los datos del LiDAR, la IMU y la velocidad de las ruedas;
3. Publica los parámetros extrínsecos estáticos de los tres sensores y genera un árbol TF completo;
4. Completa una prueba estática frente a una pared, una prueba en línea recta y una prueba de rotación sobre el mismo punto;
5. Guarda el rosbag, el informe TF y los parámetros extrínsecos finales.

Criterios de aceptación: todos los mensajes utilizan el mismo dominio temporal y las marcas de tiempo nunca retroceden; el error de sincronización de los equipos anfitriones cumple los requisitos del algoritmo seleccionado; el árbol TF no tiene ciclos, sistemas de coordenadas desconectados ni publicadores duplicados; la nube de puntos tiene la orientación correcta en `base_link`; y las escenas en movimiento no muestran imágenes fantasma evidentes causadas por desfases temporales.

## Solución de problemas

| Síntoma | Posible causa | Acción correctiva |
| --- | --- | --- |
| TF informa de una «extrapolación hacia el futuro» | El reloj del sensor está adelantado o se mezcla el tiempo de simulación con el tiempo real | Unifica los relojes y la configuración de `use_sim_time` |
| Los datos se alinean en reposo, pero presentan imágenes fantasma en movimiento | Desfase temporal entre mensajes o temporización incorrecta de cada punto | Comprueba el tiempo de muestreo, la latencia del enlace y la corrección de distorsión |
| Todos los puntos presentan una rotación angular fija | Dirección incorrecta de la rotación extrínseca u orden RPY incorrecto | Verifica los sistemas de coordenadas padre e hijo y la regla de la mano derecha |
| Los mensajes solo se emparejan ocasionalmente y los datos se descartan con frecuencia | La tolerancia de sincronización es demasiado pequeña o las frecuencias fluctúan | Mide las diferencias y ajusta el tamaño de la cola y la tolerancia |
| El árbol TF presenta saltos | Varios nodos publican la misma transformación | Identifica y detén el publicador duplicado |

## Resumen

Esta lección estableció un reloj común, un árbol TF bien formado y un método de validación conjunta estática y dinámica. La siguiente lección utiliza esta base espaciotemporal fiable para fusionar la velocidad de las ruedas y los datos de la IMU mediante un EKF, y explica cómo se incorpora el GNSS a la estimación del estado global.

## Referencias

- [ROS 2 Humble: message_filters](https://docs.ros.org/en/humble/p/message_filters/)
- [ROS 2 Humble: tf2](https://docs.ros.org/en/humble/Concepts/Intermediate/About-Tf2.html)
- [ROS REP-105: Marcos de coordenadas para plataformas móviles](https://www.ros.org/reps/rep-0105.html)
- [Documentación de linuxptp](https://www.linuxptp.org/documentation/)

---

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diferentes tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
