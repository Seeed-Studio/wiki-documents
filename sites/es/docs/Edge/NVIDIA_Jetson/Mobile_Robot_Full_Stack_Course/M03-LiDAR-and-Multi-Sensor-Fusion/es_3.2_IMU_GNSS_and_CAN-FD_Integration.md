---
title: "Integración de sensores IMU, GPS y CAN-FD en Jetson"
description: "Curso integral de robótica móvil: 3.2 Integración de sensores IMU, GPS y CAN-FD"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_imu_gnss_can_fd_integration
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 3.2 Integración de sensores IMU, GPS y CAN-FD

Con solo LiDAR, un robot puede observar la geometría de su entorno, pero no puede determinar de forma fiable su orientación, movimiento a corto plazo o posición global. Esta lección añade tres fuentes de información complementarias: una IMU proporciona velocidad angular y aceleración a alta frecuencia, GNSS/GPS proporciona posición absoluta a baja frecuencia y CAN-FD transmite a la plataforma de computación la velocidad de las ruedas, la dirección y el estado de los dispositivos del chasis.

## Objetivos de aprendizaje

- Comprender las ventajas y limitaciones de los datos de IMU, GNSS y velocidad de las ruedas;
- Validar los mensajes `Imu`, `NavSatFix` y `Odometry`;
- Habilitar y probar CAN-FD con Linux SocketCAN;
- Generar odometría de las ruedas con covarianza a partir de señales CAN;
- Preparar datos bien formados para la sincronización temporal y la alineación de coordenadas en la siguiente lección.

## 3.2.1 Cómo se complementan los tres tipos de sensores

| Fuente | Frecuencia típica | Ventajas | Errores principales |
| --- | ---: | --- | --- |
| IMU | 100–1000 Hz | Respuesta rápida; mide la rotación y la aceleración a corto plazo | Sesgo y deriva térmica; deriva por integración |
| GNSS/GPS | 1–20 Hz | Proporciona posición global absoluta sin acumular deriva a largo plazo | Obstrucción, multitrayectoria, saltos de posición y latencia |
| Velocidad de las ruedas/CAN del chasis | 20–200 Hz | Velocidad planar estable y conexión directa con el bucle de control | Deslizamiento, error del radio de las ruedas y holgura mecánica |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.2_IMU_GNSS_and_CAN-FD_Integration/images/imu_gnss_canfd_integration.png" alt="IMU, GNSS, and CAN-FD data integrated into the mobile robot computing platform" /></div>

> La IMU captura cambios rápidos de orientación, GNSS proporciona la posición global y CAN-FD informa del movimiento del chasis. Los tres flujos de datos llegan a la plataforma de computación integrada.

La fusión no consiste simplemente en calcular un promedio. Utiliza la incertidumbre de las mediciones para que cada sensor contribuya en la escala temporal en la que mejor funciona.

## 3.2.2 Integración y validación de la IMU

### Convenciones de coordenadas

Siempre que sea posible, utiliza un sistema de coordenadas del cuerpo de mano derecha: `x` hacia delante, `y` hacia la izquierda y `z` hacia arriba. Los fabricantes de IMU suelen utilizar NED (norte, este, abajo) u otras convenciones de ejes. El controlador debe convertirlas a la convención ENU/del cuerpo utilizada habitualmente por ROS.

Un mensaje estándar `sensor_msgs/msg/Imu` contiene:

- `orientation`: orientación como cuaternión;
- `angular_velocity`: velocidad angular en `rad/s`;
- `linear_acceleration`: aceleración lineal en `m/s²`;
- Tres matrices de covarianza de `3×3`.

Si el dispositivo no proporciona una estimación determinada, márcala como no disponible según la especificación del mensaje. No utilices una matriz de covarianza llena de ceros para fingir que es perfectamente precisa.

Después de iniciar el controlador del fabricante, ejecuta:

```bash
ros2 topic info /imu/data --verbose
ros2 topic hz /imu/data
ros2 topic echo /imu/data --once
```

Una prueba en reposo debe incluir:

1. Deja la unidad inmóvil durante 60 segundos; la velocidad angular media debe ser cercana a cero;
2. Cuando la unidad esté nivelada, la magnitud de la aceleración debe ser cercana a la aceleración gravitatoria, aunque el eje exacto y si se ha eliminado la gravedad dependen del controlador;
3. Gira en sentido antihorario alrededor del eje `z`; según la regla de la mano derecha, `angular_velocity.z` debe ser positivo;
4. Comprueba que la norma del cuaternión de orientación sea cercana a 1;
5. Registra cómo cambia el sesgo con la temperatura después de un arranque en frío.

> Los motores, los cables de alimentación y las estructuras de acero alteran fácilmente los magnetómetros. No confíes ciegamente en el rumbo absoluto antes de completar la calibración magnética y verificar el entorno de instalación.

### Ejemplo práctico: IMU integrada del Livox MID-360

El siguiente ejemplo utiliza la IMU integrada del Livox MID-360 para ir más allá de confirmar que existe un tópico y validar su frecuencia, marcas de tiempo, sesgo estático, unidades, orientación y covarianza.

#### 1. Entorno de prueba

| Elemento | Configuración probada |
| --- | --- |
| Plataforma de computación | reComputer Robotics J5011 |
| Sistema operativo | Ubuntu 22.04.5 LTS, aarch64 |
| ROS 2 | Humble |
| Sensor | IMU integrada del Livox MID-360 |
| Controlador ROS | Livox ROS Driver2 1.2.7 |
| IP cableada de Jetson | `192.168.1.5` |
| IP del MID-360 | `192.168.1.3` |
| Tópico de la IMU | `/livox/imu` |
| Tipo de mensaje | `sensor_msgs/msg/Imu` |
| Sistema de coordenadas | `livox_frame` |

Consulta la sección 3.1.4 para la instalación de Livox-SDK2, la compilación del controlador y la configuración de red del MID-360. Esta sección parte de una conexión LiDAR operativa:

```bash
source /opt/ros/humble/setup.bash
source ~/ws_livox/install/setup.bash
ros2 launch livox_ros_driver2 msg_MID360_launch.py
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.2_IMU_GNSS_and_CAN-FD_Integration/images/launch_mid360.jpg" alt="Starting the Livox driver" /></div>

#### 2. Inspeccionar el tópico, el publicador y la QoS

En una segunda terminal, ejecuta:

```bash
source /opt/ros/humble/setup.bash
source ~/ws_livox/install/setup.bash
ros2 topic list -t
ros2 topic info /livox/imu --verbose
```

Resultado de referencia:

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.2_IMU_GNSS_and_CAN-FD_Integration/images/imu_topic.jpg" alt="IMU topic" /></div>

Esto confirma el tipo de mensaje, que hay un único publicador y la QoS, pero aún no demuestra que las unidades numéricas y los campos de orientación sean correctos.

#### 3. Inspeccionar un mensaje real

```bash
ros2 topic echo /livox/imu --once
```

A continuación se muestra un mensaje de referencia capturado en reposo:

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.2_IMU_GNSS_and_CAN-FD_Integration/images/imu_data.jpg" alt="IMU data" /></div>

Un solo mensaje revela únicamente el formato, no la estabilidad. Recopila al menos varios segundos de datos y calcula la media, la desviación estándar, el intervalo de tiempo y la latencia.

#### 4. Frecuencia de publicación, marcas de tiempo y latencia

```bash
ros2 topic hz /livox/imu
```

Resultado medido en la línea de comandos:

```text
average rate: 199.99 Hz
min: 0.004 s
max: 0.006 s
```

Estadísticas de 2.000 mensajes consecutivos:

| Métrica | Resultado medido |
| --- | ---: |
| Número de mensajes | 2000 |
| Duración de la captura | 9.998 s |
| Frecuencia calculada a partir del tiempo de recepción | 200.030 Hz |
| Frecuencia calculada a partir de las marcas de tiempo de los mensajes | 199.984 Hz |
| Intervalo medio entre marcas de tiempo | 4.999808 ms |
| Desviación estándar del intervalo entre marcas de tiempo | 0.746762 ms |
| Intervalo mínimo / máximo | 3.803991 / 6.085605 ms |
| Marcas de tiempo no crecientes | 0 |
| Intervalos superiores a 7.5 ms | 0 |
| Latencia media de los mensajes | 0.700 ms |
| Latencia mínima / máxima | 0.360 / 1.387 ms |

En esta prueba, `/livox/imu` se mantuvo estable a aproximadamente 200 Hz, las marcas de tiempo aumentaron estrictamente y no se observaron intervalos anómalos evidentes. Un sistema en producción debe seguir supervisando estas métricas continuamente; una sola prueba no garantiza el rendimiento en todas las condiciones de red y carga.

## 3.2.3 Integración y validación de GNSS/GPS

GNSS es el término general para los sistemas de navegación por satélite; GPS es uno de ellos. Los receptores suelen transmitir NMEA, UBX o protocolos binarios específicos del fabricante a través de UART, USB o Ethernet. El controlador debe convertir los datos a `sensor_msgs/msg/NavSatFix`.

El reComputer Robotics J5011 incluye una interfaz M.2 Key B reservada. En ella se puede instalar un módulo 4G/5G con posicionamiento GPS. Para más detalles, consulta:
https://wiki.seeedstudio.com/es/ai_robotics_recomputer_j501_robotics_getting_started/#m2-key-b-4g5g-module

Deja el receptor inmóvil en una zona abierta durante 5–10 minutos y registra la dispersión de la posición, el estado, el número de satélites y la covarianza. Al utilizar RTK, registra por separado los estados de posicionamiento fijo, flotante y autónomo. Una sola observación fija no significa que el receptor haya mantenido una solución fija durante toda la prueba.

## 3.2.4 Integración de CAN-FD

En comparación con CAN clásico, CAN-FD puede utilizar una tasa de bits mayor durante la fase de datos y transportar hasta 64 bytes de datos por trama. Los dos extremos del bus deben tener resistencias de terminación compatibles. Con la alimentación desconectada, la resistencia entre CAN-H y CAN-L suele medir aproximadamente 60 Ω, según el diseño real del hardware.

Instala las herramientas e inspecciona la interfaz:

```bash
sudo apt update
sudo apt install -y can-utils
ip -details link show can0
```

El siguiente ejemplo utiliza una tasa de arbitraje de 500 kbit/s y una tasa de datos de 2 Mbit/s. Estos parámetros deben coincidir en todos los nodos del bus:

```bash
sudo ip link set can0 down
sudo ip link set can0 type can bitrate 500000 dbitrate 2000000 fd on restart-ms 100
sudo ip link set can0 up
ip -details -statistics link show can0
```

Supervisa el bus:

```bash
candump -tz can0
```

Antes de enviar una trama de prueba, verifica que el dispositivo permita el ID seleccionado y asegura el robot real con las ruedas elevadas, una parada de emergencia disponible o medidas de seguridad equivalentes. Ejemplo de trama CAN-FD:

```bash
cansend can0 123##1DEADBEEF
```

La notación `##` indica CAN-FD; el primer carácter hexadecimal que le sigue contiene los indicadores FD. Nunca envíes tramas arbitrarias a un chasis en producción cuyo protocolo sea desconocido.

### Pruebas sin conexión con CAN virtual

Cuando no haya hardware disponible, utiliza `vcan` para familiarizarte con las herramientas:

```bash
sudo modprobe vcan
sudo ip link add dev vcan0 type vcan
sudo ip link set vcan0 up

# Terminal A
candump vcan0
# Terminal B
cansend vcan0 123#11223344
```

`vcan` solo valida la ruta de transmisión y recepción del software. No valida las tasas de bits, la terminación, los transceptores ni la capa física.

### Ejemplo práctico: depuración de un chasis de dos motores con reComputer Robotics J5011

Este ejemplo valida un reComputer Robotics J5011 conectado a un chasis con dos motores DM-H65. El `CAN0` del J5011 se conecta al bus compartido de los motores. El motor izquierdo utiliza el ID `0x01` y el derecho utiliza el ID `0x02`.

> **Distinga primero entre CAN y CAN-FD:** Los motores DM-H65 de este ejemplo utilizan **CAN clásico a 1 Mbit/s**. `ip -details link show can0` indica una MTU de 16 y la configuración no contiene ni `fd on` ni `dbitrate`. No aplique la configuración CAN-FD anterior a estos motores, ya que la comunicación fallará.

#### 1. Comprobaciones previas al encendido

1. Eleve y asegure el chasis para que las ruedas no puedan entrar en contacto con personas u objetos mientras giran. Mantenga al alcance una parada de emergencia o un dispositivo de desconexión de la alimentación del chasis;
2. Compruebe que el J5011, los controladores de los motores y el sistema de alimentación de los motores compartan una conexión a tierra fiable y que CAN-H y CAN-L no estén invertidos;
3. Con la alimentación desconectada, inspeccione la terminación en ambos extremos del bus;
4. Las comprobaciones de esta sección son de solo lectura y no emiten comandos de movimiento. La primera prueba de movimiento requiere una confirmación de seguridad independiente en el lugar.

#### 2. Inspeccionar los servicios del sistema y CAN0

Este proyecto proporciona servicios para la inicialización de CAN, la terminación del J5011 y la interfaz web del chasis. Compruebe primero su estado:

```bash
systemctl status dm-h65-can.service \
  dm-h65-can-termination.service \
  dm-h65-webui.service --no-pager

ip -details -statistics link show can0
```

Si los servicios no se han configurado, inicie la interfaz manualmente como CAN clásico a 1 Mbit/s:

```bash
sudo ip link set can0 down
sudo ip link set can0 type can bitrate 1000000 berr-reporting on restart-ms 100
sudo ip link set can0 txqueuelen 1000
sudo ip link set can0 up
```

Si `dm-h65-can.service` ya está activo, no repita la configuración manual. El estado medido de la interfaz fue:

| Comprobación | Resultado medido | Interpretación |
| --- | --- | --- |
| Estado del enlace | `UP, LOWER_UP` | La interfaz está habilitada |
| Formato de trama | MTU 16, CAN clásico | Coincide con el DM-H65 |
| Velocidad de arbitraje | `1000000 bit/s` | Coincide con ambos motores |
| Estado del controlador | `ERROR-ACTIVE` | El controlador puede participar actualmente en la comunicación del bus |
| Contadores de errores actuales | `tx 0, rx 0` | El controlador no se encuentra actualmente en estado de advertencia de errores |
| Reinicio automático | `restart-ms 100` | Se reinicia 100 ms después de la desconexión del bus |

#### 3. Confirmar las respuestas de ambos motores mediante una captura de solo lectura

La interfaz web del chasis lee periódicamente el estado de los motores, por lo que `candump` puede observar el tráfico de forma pasiva sin enviar una trama de prueba:

```bash
timeout 4s candump -L can0
```

La prueba mostró continuamente pares de solicitudes y respuestas similares a estos:

```text
can0  7FF   [4]  01 00 33 3C
can0  000   [8]  01 00 33 3C ...
can0  7FF   [4]  02 00 33 3C
can0  000   [8]  02 00 33 3C ...
```

Aquí, el ID de arbitraje CAN `0x7FF` transporta una solicitud de lectura y `0x000` transporta una respuesta. El primer byte de la carga útil, `01` o `02`, es el ID del motor. El controlador consulta estos registros:

| Registro | Significado |
| --- | --- |
| `0x3C` | Tensión del bus |
| `0x3D` | Temperatura de la PCB del controlador |
| `0x3E` | Temperatura del motor |
| `0x50` | Posición del motor |

Aparecieron continuamente solicitudes y respuestas para ambos ID de motor, lo que confirma la comunicación bidireccional entre CAN0, el mazo de cables y ambos nodos. No confunda el ID de arbitraje de respuesta `0x000` con un ID de motor ni intente adivinar tramas de control con `cansend` sin comprender el protocolo.

#### 4. Leer el estado decodificado en tiempo real

Abra `http://192.168.3.201:8765` en un navegador para acceder a la consola de depuración del chasis. También se puede consultar la API localmente en el J5011 sin escribir datos:

```bash
curl -s http://127.0.0.1:8765/api/state | python3 -m json.tool
```

Resultados de la prueba del hardware en reposo realizada el 11 de septiembre de 2026:

| Elemento | Rueda izquierda `0x01` | Rueda derecha `0x02` |
| --- | ---: | ---: |
| Estado de conexión | Conectada | Conectada |
| Velocidad | 0.0 rad/s | 0.0 rad/s |
| Tensión del bus | 50.23 V | 50.45 V |
| Temperatura del motor | 24.0 °C | 24.0 °C |
| Temperatura de la PCB del controlador | 49.79 °C | 50.86 °C |

La interfaz funcionaba en modo de hardware. Ambos motores estaban conectados y en reposo, y los valores de tensión y temperatura se decodificaron de forma coherente. Esto completó la validación del circuito de comunicación sin girar las ruedas.

Consulte [`hardware/robot_drivers`](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/README.md) para obtener el controlador, los scripts de prueba y las instrucciones completas de seguridad.

## 3.2.5 Conversión de la velocidad de las ruedas por CAN a odometría

Para un chasis de tracción diferencial, sean $v_l$ y $v_r$ las velocidades lineales de las ruedas izquierda y derecha, y sea $b$ el ancho de vía:

$$
v = \frac{v_r+v_l}{2}, \qquad \omega = \frac{v_r-v_l}{b}
$$

La integración discreta proporciona la pose en el plano:

$$
\theta_{k+1}=\theta_k+\omega\Delta t
$$

$$
x_{k+1}=x_k+v\cos\theta\Delta t, \qquad
y_{k+1}=y_k+v\sin\theta\Delta t
$$

El nodo decodificador CAN debe:

1. Validar el ID de trama, la longitud, el orden de bytes, los bits de signo y el escalado según el protocolo;
2. Utilizar la hora de recepción o una marca de tiempo de hardware proporcionada por el controlador;
3. Detectar contadores detenidos, tiempos de espera agotados y saltos anómalos;
4. Publicar `nav_msgs/msg/Odometry` con `frame_id=odom` y `child_frame_id=base_link`;
5. Asignar covarianzas razonables a la velocidad y la pose;
6. Asegurarse de que solo un nodo publique `odom → base_link` para evitar conflictos de TF.

Si el SDK del chasis ya proporciona el estado de las ruedas izquierda y derecha, reutilice su análisis del protocolo y sus mecanismos de seguridad. Utilice la capa de adaptación de ROS 2 únicamente para estandarizar el formato de los mensajes.

## Solución de problemas

| Síntoma | Posible causa | Acción correctiva |
| --- | --- | --- |
| La IMU indica una rotación continua mientras está en reposo | Sesgo, deriva térmica, unidades incorrectas o ejes incorrectos | Deje que la IMU alcance su temperatura de funcionamiento y calíbrela; compruebe `rad/s` y las convenciones de coordenadas |
| El GNSS proporciona coordenadas, pero la trayectoria presenta saltos | Multitrayectoria, solución de posicionamiento no válida o covarianza incorrecta | Desplácese a una zona abierta e inspeccione el estado de la solución y la covarianza |
| La interfaz CAN entra en estado de desconexión del bus | Velocidad de bits, terminación, cableado o referencia de tierra incorrectos | Detenga la transmisión e inspeccione la capa física y los contadores de errores |
| Los valores CAN tienen un orden de magnitud incorrecto | Orden de bytes, bit de signo o factor de escala incorrectos | Valide cada campo con el protocolo y una condición de funcionamiento conocida |
| La odometría gira en la dirección incorrecta | La asignación de las ruedas izquierda y derecha o la convención de dirección positiva es incorrecta | Eleve las ruedas, pruebe a baja velocidad y estandarice los signos |

## Resumen

Esta lección estableció las rutas de datos de la IMU, el GNSS y el CAN-FD del chasis, y llevó la validación más allá de la mera existencia de datos para garantizar unidades, coordenadas, marcas de tiempo e incertidumbres fiables. La siguiente lección sincroniza los relojes y alinea los sistemas de coordenadas de estos sensores.

## Referencias

- [ROS 2 Humble: mensaje Imu](https://docs.ros.org/en/humble/p/sensor_msgs/msg/Imu.html)
- [ROS 2 Humble: mensaje NavSatFix](https://docs.ros.org/en/humble/p/sensor_msgs/msg/NavSatFix.html)
- [Núcleo de Linux: SocketCAN](https://docs.kernel.org/networking/can.html)
- [ROS REP-103: convenciones de coordenadas y unidades](https://www.ros.org/reps/rep-0103.html)
- [Protocolo de comunicación Ethernet de Livox MID-360](https://github.com/Livox-SDK/livox_wiki_en/blob/master/source/tutorials/new_product/mid360/livox_eth_protocol_mid360.md)
- [Controlador Livox ROS Driver2](https://github.com/Livox-SDK/livox_ros_driver2)

---

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerle diferentes tipos de asistencia y garantizar que su experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
