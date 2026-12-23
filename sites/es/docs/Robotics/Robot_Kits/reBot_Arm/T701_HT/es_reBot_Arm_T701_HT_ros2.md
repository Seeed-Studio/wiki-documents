---
title: SDK de ROS 2 para reBot Arm T701 HT
sidebar_label: SDK de ROS 2
toc_max_heading_level: 2
description: Instala el SDK de ROS 2 para T701 HT en Ubuntu 22.04 con ROS 2 Humble, mueve el brazo izquierdo simulado en RViz2 y, después, conecta el robot, lee la retroalimentación y controla las articulaciones y la pinza.
keywords:
  - reBot
  - T701 HT
  - ROS 2
  - Humble
  - RViz2
  - QP IK
slug: /rebot_t701_ht_ros2
image: https://raw.githubusercontent.com/Welt-liu/T701_ROS2_SDK/main/assets/docs/rviz_overview.png
translation:
  skip: [zh-CN]
last_update:
  date: 12/22/2026
  author: liujunjie
createdAt: '2026-11-27'
url: https://wiki.seeedstudio.com/es/rebot_t701_ht_ros2/
updatedAt: '2026-12-22'
---

import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# SDK de ROS 2 para reBot Arm T701 HT

El [SDK de ROS 2 para T701](https://github.com/Welt-liu/T701_ROS2_SDK) te permite visualizar el robot en RViz2 y controlar uno o ambos brazos mediante ROS 2. Empieza moviendo la primera articulación (J1) del brazo izquierdo simulado. Después, conecta el robot, lee la retroalimentación de los motores y controla la pinza.

<GitHubStarButton
  owner="Welt-liu"
  repo="T701_ROS2_SDK"
  fallbackCount={0}
  ariaLabel="Star T701-HT ROS 2 SDK on GitHub"
/>

| Modo | Hardware | Movimiento al iniciar | Dominio ROS predeterminado |
| --- | --- | --- | --- |
| `sim` | Solo el ordenador | Habilitado | `20` |
| `real` | Robot, placa de comunicación y fuente de alimentación | Deshabilitado hasta que lo habilites | `21` |

## Instalar el SDK

Usa **Ubuntu 22.04, ROS 2 Humble y Python 3.10 del sistema**. Configura los repositorios de paquetes siguiendo la [guía de instalación de ROS 2 Humble](https://docs.ros.org/en/humble/Installation/Ubuntu-Install-Debs.html). Abre una terminal Bash con Conda desactivado e instala las dependencias.

```bash
sudo apt update
sudo apt install git python3-venv python3-pip python3-pytest \
  python3-colcon-common-extensions python3-numpy python3-scipy python3-yaml \
  python3-jinja2 python3-joblib \
  ros-humble-desktop ros-humble-control-msgs ros-humble-diagnostic-msgs \
  ros-humble-pinocchio ros-humble-hpp-fcl
```

Clona el repositorio y compila ambos paquetes de ROS 2. La opción `--system-site-packages` da al entorno virtual acceso a ROS 2, Pinocchio y FCL.

```bash
git clone https://github.com/Welt-liu/T701_ROS2_SDK.git
cd T701_ROS2_SDK
python3.10 -m venv --system-site-packages .venv
.venv/bin/python -m pip install \
  'numpy>=1.23,<2' 'scipy>=1.9,<2' 'PyYAML>=6,<7' 'osqp>=1,<2' pytest
./build.sh
```

Cuando veas `Build complete`, abre dos terminales en el directorio que contiene `start.sh`. **Ejecuta el controlador en la terminal A y envía comandos desde la terminal B.** El script carga el espacio de trabajo de ROS 2 por ti.

## Mover el brazo izquierdo en RViz2

Puedes ejecutar la simulación sin el robot ni la biblioteca de motores. Inicia el brazo izquierdo con los dedos móviles V2 en la **terminal A** y déjalo en ejecución.

```bash
./start.sh sim arms:=left gripper_model:=true
```

Busca `SIMULATION` en la terminal. En RViz2, establece **Fixed Frame** en `base_link`. En un ordenador sin interfaz gráfica, añade `rviz:=false` al comando de lanzamiento y sigue las posiciones de las articulaciones en la terminal.

![Modelo T701 HT y sistemas de coordenadas en RViz2](https://raw.githubusercontent.com/Welt-liu/T701_ROS2_SDK/main/assets/docs/rviz_overview.png)

En la **terminal B**, lee los ángulos de las siete articulaciones del brazo izquierdo. Después, mueve J1 `0.05 rad` (unos 3°) y devuélvela a su posición inicial.

```bash
./start.sh sim demo --mode state --duration 3
./start.sh sim demo --mode joint --duration 5 --amplitude 0.05
```

Busca un valor cercano a `left_joint1=0.0500` en `Measured peaks`. La unidad es el radián. La demostración muestra `Home reached` cuando finaliza el retorno a la posición inicial. El controlador deshabilita el movimiento después de ese retorno.

Para permanecer en la simulación, deja la terminal A en ejecución y pasa a [Más ejemplos de movimiento](#más-ejemplos-de-movimiento). La simulación actualiza las posiciones de las articulaciones sin modelar el contacto, las fuerzas de agarre ni las caídas por gravedad.

## Conectar el robot

Pulsa `Ctrl+C` en la terminal A para salir de la simulación. Sigue la [guía de introducción](https://wiki.seeedstudio.com/es/rebot_t701_ht_getting_started/) para montar y cablear el robot y verificar sus posiciones cero. Usa la versión 6.0.0 o posterior del firmware de la placa de comunicación. Cierra cualquier otro programa que utilice la placa.

:::warning[Antes de encender]

Asegura la base, retira la carga útil y vacía las pinzas. Mantente fuera del alcance del robot y asegúrate de que la parada de emergencia física esté accesible. Comprueba que haya espacio libre respecto a la mesa, los cables y el otro brazo durante todo el movimiento, el retorno a la posición inicial y cualquier caída si se pierde el par de retención.

**Incluso la demostración de la pinza devuelve a la posición inicial todas las articulaciones y pinzas de los brazos seleccionados cuando finaliza normalmente.** Si el robot parte de una posición distinta de su [posición cero](https://raw.githubusercontent.com/Welt-liu/T701_ROS2_SDK/main/assets/docs/model_zero_pose.png), el retorno a la posición inicial puede desplazarlo mucho más que la propia demostración. Limita la sesión a leer la retroalimentación si no estás seguro de que haya espacio libre.

:::

### Instalar la biblioteca de motores

Ejecuta `uname -m` para comprobar la arquitectura del ordenador. En `x86_64`, instala el paquete HighTorque 6.1.1 corregido que se incluye con el SDK.

```bash
.venv/bin/python -m pip install --no-index --no-deps hardware_wheels/hightorque_robot-6.1.1+ros2.1-cp310-cp310-linux_x86_64.whl
.venv/bin/python -I -c 'from importlib.metadata import version; import hightorque_robot as h; print(h.__version__, version("hightorque-robot"))'
```

Deberías ver `6.1.1 6.1.1+ros2.1`. El segundo número identifica la compilación con la corrección del cierre de la conexión serie.

En `aarch64`, sigue las [instrucciones para ARM64](https://github.com/Welt-liu/T701_ROS2_SDK/blob/main/hardware_wheels/README.md) para recompilar la biblioteca y verificar la comunicación y el cierre. El paquete wheel de ARM64 incluido carece de esta corrección y no se ha verificado en hardware.

### Identificar la placa de comunicación

Comprueba las conexiones CAN con el [diagrama de cableado](https://raw.githubusercontent.com/Welt-liu/T701_ROS2_SDK/main/assets/docs/board_wiring.png) y conecta la placa al ordenador mediante USB.

| Brazo | Conector de la placa | Interfaz USB | Opción de lanzamiento |
| --- | --- | --- | --- |
| Izquierdo | CAN1 | `00` | `arms:=left` |
| Derecho | CAN2 | `02` | `arms:=right` |

```bash
for port in /dev/ttyACM* /dev/ttyUSB*; do
  [ -c "$port" ] || continue
  udevadm info -q property -n "$port" | grep -E '^(DEVNAME|ID_VENDOR_ID|ID_MODEL_ID|ID_SERIAL_SHORT|ID_USB_INTERFACE_NUM)='
done
id -nG
```

Busca el dispositivo con `ID_VENDOR_ID=caf1` e `ID_MODEL_ID=ffff`. Identifica los brazos mediante `ID_USB_INTERFACE_NUM`. Los nombres de los dispositivos pueden cambiar al volver a conectar la placa.

Copia el `ID_SERIAL_SHORT` de la placa en el campo `board_serial` de `src/t701_ht_description/config/serial_binding.yaml`. Conserva las comillas, guarda el archivo y vuelve a compilar.

```bash
./build.sh
```

Si `id -nG` no muestra `dialout`, ejecuta `sudo usermod -aG dialout "$USER"`, cierra la sesión y vuelve a iniciarla.

## Controlar el brazo izquierdo

### Leer la retroalimentación de los motores

Inicia el controlador del brazo izquierdo en la **terminal A**. Busca `HARDWARE` y `left`. Comprueba que el número de serie de la placa, la interfaz y la ruta del dispositivo en `V6 ports` coincidan con los del paso anterior.

```bash
./start.sh real arms:=left
```

Comprueba las lecturas de las articulaciones y el estado del controlador en la **terminal B**.

```bash
./start.sh real demo --mode state --duration 3
./start.sh real topic echo /diagnostics --once
```

Comprueba que las lecturas de las siete articulaciones se actualicen y coincidan con el brazo físico. El motor con ID 8 controla la pinza por separado. Los ángulos iniciales pueden ser distintos de cero. El retorno a la posición inicial no modifica la calibración.

En `/diagnostics`, verifica que `backend=real`, `enabled=False`, `collision_blocked=False` y que `last_error` esté vacío. Es posible que veas `WARN` mientras el movimiento esté deshabilitado. Si solo necesitas la retroalimentación, pulsa `Ctrl+C` en la terminal A para salir en este punto.

### Detener el movimiento

**Si alguien está en peligro, usa inmediatamente la parada de emergencia física.** Pulsar `Ctrl+C` puede activar el retorno a la posición inicial. Durante el funcionamiento normal, usa el siguiente comando en otra terminal para detener el robot sin volver a la posición inicial.

```bash
./start.sh real demo --mode stop
```

El comando `stop` requiere comunicación. Deshabilita el movimiento y solicita amortiguación. El estado `brake_requested` solo confirma que el controlador envió la solicitud. Las articulaciones aún pueden moverse por efecto de la gravedad.

### Mover la primera articulación

:::warning[Cuándo detener las pruebas]

Detén las pruebas si el movimiento no alcanza la posición prevista, se agota el tiempo de espera del retorno a la posición inicial, una articulación sigue moviéndose después del apagado o ves `Excursion unconfirmed`, `ik_hold` o `fault`. Guarda el primer error. Evita aumentar la amplitud o repetir el comando.

:::

Una vez que la retroalimentación sea válida y las trayectorias de movimiento y retorno a la posición inicial estén despejadas, habilita el brazo izquierdo en la terminal B.

```bash
./start.sh real demo --mode enable
```

Comprueba que el brazo mantenga estable su posición actual antes de ejecutar un pequeño movimiento de articulación.

```bash
./start.sh real demo --mode joint --duration 5 --amplitude 0.05
```

El controlador solicita un movimiento de ida y vuelta de J1 de cinco segundos y, después, devuelve todo el brazo izquierdo y la pinza a la posición inicial. Comprueba `Measured peaks` y espera a que aparezca `Home reached`. Vuelve a leer `/diagnostics` para comprobar `home_phase=complete`, `enabled=False` y `mode=brake_requested`. Observa el brazo desde fuera de su alcance para confirmar que permanece inmóvil.

## Más ejemplos de movimiento

Mantén la terminal A en ejecución. En la terminal B, selecciona el modo que corresponda al controlador. Habilita el movimiento y elige un ejemplo. Vuelve a habilitar el movimiento después de cada retorno a cero.

<Tabs defaultValue="sim">
<TabItem value="sim" label="Simulación">

```bash
./start.sh sim demo --mode enable
```

**Trayectoria multipunto**

J1 se mueve `0.05 rad` a cada lado de su posición inicial y regresa.

```bash
./start.sh sim demo --mode trajectory --duration 8 --amplitude 0.05
```

**Cinemática inversa (IK)**

Calcula una solución para un objetivo cercano de la herramienta y observa cómo se mueve la muñeca izquierda en RViz2.

```bash
./start.sh sim demo --mode ik --side left
```

**Pinza**

Establece el objetivo del motor en `0.4 rad` y observa cómo se mueven los dedos en RViz2.

```bash
./start.sh sim demo --mode gripper --side left --gripper 0.4
```

**Devolver el brazo a la posición inicial**

```bash
./start.sh sim demo --mode home
```

</TabItem>
<TabItem value="real" label="Hardware">

Continúa solo después de superar la comprobación de un solo brazo. Comprueba los diagnósticos y la trayectoria de retorno a la posición inicial antes de cada comando de habilitación. Espera a que el brazo se mantenga estable y elige uno de los siguientes ejemplos.

```bash
./start.sh real demo --mode enable
```

**Trayectoria multipunto**

Comprueba que haya espacio libre en ambas direcciones y revisa los dos valores máximos medidos de J1.

```bash
./start.sh real demo --mode trajectory --duration 8 --amplitude 0.05
```

**Cinemática inversa (IK)**

El controlador calcula una solución para un objetivo cercano de la herramienta y comprueba la retroalimentación medida para verificar la llegada.

```bash
./start.sh real demo --mode ik --side left
```

**Pinza sin carga**

El valor `0.4` es el ángulo del motor en radianes. RViz2 estima la apertura de los dedos. Todo el brazo y la pinza vuelven a cero después de la demostración.

```bash
./start.sh real demo --mode gripper --side left --gripper 0.4
```

**Llevar el brazo a la posición inicial**

Comprueba toda la trayectoria de retorno de los brazos y las pinzas seleccionados antes de llevarlos a la posición inicial.

```bash
./start.sh real demo --mode home
```

</TabItem>
</Tabs>

### Salir del controlador o cambiar de brazo

Cuando termine la demostración y el robot esté estable, pulsa `Ctrl+C` en la terminal A para salir. Reinicia el controlador con `arms:=right` o `arms:=dual` en lugar de `arms:=left`. Las [pruebas de hardware de dos brazos](https://github.com/Welt-liu/T701_ROS2_SDK/blob/main/VALIDATION.md) mostraron un recorrido insuficiente de J1 y un tiempo de espera agotado al regresar a la posición inicial. Verifica la retroalimentación, el movimiento y el retorno a la posición inicial de cada brazo por separado antes de usar ambos.

- Con `arms:=dual`, obtienes 14 lecturas de articulaciones. Las demostraciones de articulaciones y trayectorias mueven ambos brazos a la vez, invirtiendo el signo de J1 del brazo derecho.
- `--side right` selecciona el brazo derecho para los comandos de cinemática inversa o de la pinza. **En el modo de dos brazos, ambos brazos y ambas pinzas siguen volviendo a cero.**
- El modo de un solo brazo no puede comprobar el otro brazo. Las comprobaciones de colisiones en el modo de dos brazos abarcan ambos brazos, pero excluyen los dedos móviles, los cables y los obstáculos externos.

## Enviar un objetivo de articulaciones mediante ROS 2

Usa **solo la simulación del brazo izquierdo** para este ejemplo. Cierra cualquier otro controlador y ejecuta `./start.sh sim arms:=left gripper_model:=true` en la terminal A. Publica un objetivo completo de siete articulaciones desde la terminal B.

```bash
./start.sh sim demo --mode enable
./start.sh sim topic pub --once /t701_ht/joint_command sensor_msgs/msg/JointState \
  '{name: [left_joint1, left_joint2, left_joint3, left_joint4, left_joint5, left_joint6, left_joint7], position: [0.05, 0, 0, 0, 0, 0, 0]}'
```

Un comando directo mantiene la posición final. Espera unos dos segundos, comprueba que el primer valor de `position` esté cerca de `0.05` y solicita el retorno a la posición inicial.

```bash
./start.sh sim topic echo /t701_ht/motor_states --once
./start.sh sim demo --mode home
```

La retroalimentación de los motores en `/t701_ht/motor_states` y los comandos de articulaciones usan coordenadas de motor (de `left_joint1` a `left_joint7`). RViz2 lee las coordenadas del modelo V2 (de `l_joint1` a `l_joint7`) desde `/joint_states`. Algunas direcciones de las articulaciones difieren, por lo que debes evitar enviar posiciones del modelo directamente como comandos de motor.

Consulta la [referencia del SDK](https://github.com/Welt-liu/T701_ROS2_SDK/blob/main/README_EN.md) para obtener información sobre objetivos de dos brazos, `FollowJointTrajectory`, poses de la herramienta y control de la pinza.

## Solución de problemas

### No hay retroalimentación en la terminal B

Comprueba que el controlador siga ejecutándose en la terminal A. Usa el mismo directorio del SDK y el mismo prefijo `sim` o `real` en ambas terminales. Si configuraste `T701_HT_SIM_DOMAIN_ID` o `T701_HT_REAL_DOMAIN_ID`, comprueba que ambas terminales usen la misma configuración.

### No se encuentra la placa de comunicación

Comprueba los permisos de `dialout`, el número de serie de la placa y los números de interfaz USB. Vuelve a compilar después de editar `serial_binding.yaml` y reinicia el controlador después de volver a conectar el USB.

### Movimiento deshabilitado después de la primera demostración

El retorno a la posición inicial deshabilita el movimiento. Comprueba la retroalimentación y que haya espacio libre antes de ejecutar `demo --mode enable` en el modo correspondiente. Resuelve primero cualquier error en `last_error`.

### Los dedos no se mueven en RViz2

La simulación de un solo brazo usa dedos fijos de forma predeterminada. Detén el controlador y reinícialo con `gripper_model:=true`. La simulación de dos brazos y el hardware usan dedos móviles de forma predeterminada.
