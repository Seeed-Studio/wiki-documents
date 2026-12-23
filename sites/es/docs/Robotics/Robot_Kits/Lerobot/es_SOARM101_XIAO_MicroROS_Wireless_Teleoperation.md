---
description: Crea un enlace inalámbrico de teleoperación ROS 2 de baja latencia para un SO-ARM101 seguidor mediante el adaptador de servos de bus XIAO ESP32-C3 y micro-ROS sobre Wi-Fi UDP.
title: Teleoperación inalámbrica de SO-101 con XIAO
keywords:
  - Seeed SO-101
  - LeRobot SO-101
  - SO-ARM101
  - XIAO ESP32-C3
  - micro-ROS
  - ROS 2
  - LeRobot
  - Teleoperación
  - Robótica
image: https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp
slug: /soarm101_xiao_microros_wireless_teleoperation
last_update:
  date: 09/20/2026
  author: linao681
createdAt: '2026-07-24'
updatedAt: '2026-11-24'
url: https://wiki.seeedstudio.com/es/soarm101_xiao_microros_wireless_teleoperation/
---

import '/src/css/rebot-wiki-style.css';
import '/src/css/soarm101-pinocchio-style.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Teleoperación cableada e inalámbrica de SO-ARM101 con XIAO ESP32-C3 y micro-ROS

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp" width={800} height={600} style={{height: 'auto'}} alt="SO-ARM100 and SO-ARM101 robotic arm kits" />
</div>

<div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem 1rem', margin: '1.1rem 0 1.35rem'}}>

<div className="rebot-buy-button-group" style={{margin: 0}}>
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/SO-101-Assembled-Kit-Pro-p-6691.html" target="_blank" rel="noopener noreferrer">
    <span>Consigue el kit SO-ARM101</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

<div className="rebot-buy-button-group" style={{margin: 0}}>
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/Bus-Servo-Driver-Board-for-XIAO-p-6413.html" target="_blank" rel="noopener noreferrer">
    <span>Consigue el adaptador de servos XIAO</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

</div>

:::note Contribución de la comunidad
Este tutorial es una contribución de la comunidad de [@linao681](https://github.com/linao681). ¡Gracias por compartir este proyecto con la comunidad de Seeed Studio!
:::

## Introducción

Este tutorial documenta dos formas compatibles de controlar un SO-ARM101 seguidor desde un SO-ARM101 líder:

| Modo | Conexión del líder | Conexión del seguidor |
| --- | --- | --- |
| Líder cableado | Conexión al ordenador mediante una placa controladora USB estándar para servos de bus. | XIAO mediante Wi-Fi. |
| Líder inalámbrico | XIAO mediante Wi-Fi. | XIAO mediante Wi-Fi. |

En ambos modos, el seguidor se comunica con ROS 2 mediante micro-ROS sobre Wi-Fi UDP. El XIAO del líder inalámbrico lee las posiciones de los seis actuadores del líder y publica su estado de solo lectura; nunca escribe comandos de posición en el brazo líder.

La implementación proporciona:

- retroalimentación de las seis articulaciones del seguidor en `/joint_states`;
- comandos para las seis articulaciones del seguidor en `/joint_command`;
- correspondencia de articulaciones de líder a seguidor de LeRobot;
- un intercambio inicial que evita un salto inesperado de posición;
- comprobaciones de calibración, límites de articulación, incrementos de comandos y estado del bus;
- comprobaciones de secuencia, temporizadores de vigilancia de retroalimentación, mantenimiento seguro del último comando y recuperación de sesión;
- detección del agente en tiempo de ejecución a partir de la dirección Wi-Fi actual del ordenador, de modo que un cambio de dirección del punto de acceso no requiera volver a flashear;
- un líder cableado como alternativa para el diagnóstico y la operación cuando el líder inalámbrico no esté disponible;
- comprobaciones previas automáticas e inicio de la teleoperación con un solo comando.

El código fuente completo está disponible en el [repositorio soarm101-drone-teleop](https://github.com/linao681/soarm101-drone-teleop).

:::note

Este proyecto se desarrolló como un prototipo probado en tierra para una futura demostración de un SO-ARM101 montado en un dron. Esta guía solo cubre la comunicación del brazo robótico y el enlace de teleoperación. No proporciona un sistema de control o seguridad certificado para vuelo.

:::

### Ruta de configuración recomendada

<div className="rebot-page rebot-step-flow soarm-learning-path">

<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4><a href="#step-1-clone-the-project">Clona el proyecto</a></h4>
<p>Obtén el código y los proyectos de firmware.</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4><a href="#step-2-calibrate-both-arms">Calibra ambos brazos</a></h4>
<p>Calibra los brazos físicos que vas a utilizar.</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4><a href="#step-3-configure-wi-fi-and-agent-discovery">Configura Wi-Fi y la detección del agente</a></h4>
<p>Conecta el ordenador y los XIAO a la misma LAN.</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">
<h4><a href="#step-4-build-and-flash-the-xiaos">Compila y flashea el firmware</a></h4>
<p>Prueba y luego flashea el firmware XIAO correspondiente.</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">5</span>
<div className="rebot-step-content">
<h4><a href="#step-5-start-the-micro-ros-agent-and-preflight">Inicia el agente y ejecuta las comprobaciones previas</a></h4>
<p>Comprueba la retroalimentación de ROS 2 para el modo elegido.</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">6</span>
<div className="rebot-step-content">
<h4><a href="#step-6-run-wired-or-dual-wireless-teleoperation">Inicia la teleoperación</a></h4>
<p>Inicia el modo de líder seleccionado y verifica su funcionamiento.</p>
</div>
</section>

</div>

## Arquitectura del sistema

```text
SO-ARM101 leader
  ├─ wireless: leader XIAO ── Wi-Fi / micro-ROS ──┐
  └─ wired: USB bus-servo driver ────────────────┤
                                                  ▼
Ubuntu 22.04 PC
  ├─ LeRobot reads the leader
  ├─ ROS 2 Humble bridge publishes /joint_command
  └─ micro-ROS Agent, UDP port 8888
              │
              │  2.4 GHz Wi-Fi LAN
              ▼
follower XIAO ESP32-C3 Bus Servo Adapter
  ├─ micro-ROS publishes /joint_states
  └─ 1 Mbps UART Sync Read/Write
              │
              ▼
SO-ARM101 follower, 6 × STS3215
```

El PC y el XIAO deben estar conectados a la misma red local. Para una demostración se puede utilizar un punto de acceso de un teléfono o un punto de acceso dedicado de 2,4 GHz.

## Hardware

| Elemento | Cantidad o requisito | Propósito |
| --- | --- | --- |
| SO-ARM101 líder y seguidor | Uno de cada uno | Brazos de entrada y controlado. |
| Placa controladora USB estándar para servos de bus | Una | Calibración y conexión del líder cableado. |
| Adaptador de servos de bus XIAO ESP32-C3 | Uno, más otro para el modo de líder inalámbrico | Necesario para el seguidor; añade uno para el líder inalámbrico. |
| Fuentes de alimentación de los brazos | Dos, adecuadas para los brazos | Alimentar el líder y el seguidor de forma independiente. |
| Ordenador | Uno, Ubuntu 22.04 | Ejecutar ROS 2 y el agente micro-ROS. |
| Red Wi-Fi | Una, 2,4 GHz | Conectar el ordenador y los XIAO a la misma LAN. |
| Cables USB | Según sea necesario | Calibración, flasheo y monitorización serie. |

Este firmware de referencia se probó con el seguidor SO-ARM101 estándar de 5 V, que utiliza seis servos STS3215 con número de modelo `777`.

:::danger

- Desconecta la alimentación de los servos antes de cambiar cualquier cable de servo.
- Utiliza la tensión especificada para tu versión exacta de SO-ARM101. No conectes una fuente de 12 V a un brazo de 5 V.
- USB no suministra suficiente energía para los servos.
- Realiza la primera prueba en un banco de trabajo estable con un medio de desconexión de emergencia de la alimentación claramente accesible.
- Si realizas pruebas cerca de un dron, retira las hélices.

:::

## Requisitos de software

La configuración del equipo anfitrión probada es:

| Elemento | Configuración probada |
| --- | --- |
| Sistema operativo | Ubuntu 22.04 |
| ROS 2 | Humble |
| Framework de robótica | LeRobot con compatibilidad con Feetech |
| Comunicación micro-ROS | Agente micro-ROS |
| Python | 3.12 |
| Herramientas de firmware | PlatformIO |

Instala el agente micro-ROS y PlatformIO si aún no están disponibles:

```bash
sudo snap install micro-ros-agent
python3 -m pip install --user platformio
```

Sigue la [guía de LeRobot para SO-ARM100/101](https://wiki.seeedstudio.com/es/lerobot_so100m_new/) para instalar LeRobot y configurar los ID de los servos antes de continuar.

<div className="rebot-step-flow">

<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">

## Clona el proyecto {#step-1-clone-the-project}

<p className="rebot-step-label">Paso 1</p>

```bash
git clone https://github.com/linao681/soarm101-drone-teleop.git
cd soarm101-drone-teleop
```

Las rutas importantes del proyecto son:

| Ruta | Propósito |
| --- | --- |
| `firmware/xiao_soarm/` | Firmware del seguidor inalámbrico |
| `firmware/xiao_soarm_leader/` | Firmware del líder inalámbrico |
| `tools/wireless_teleoperate.py` | Puente de teleoperación de ROS 2 y LeRobot |
| `tools/soarm_agent_discovery.py` | Detección del agente para ambos XIAO |
| `start_soarm_demo.sh` | Comprobaciones previas de red, agente, hardware y temas |
| `cali/` | Archivos de calibración del líder y el seguidor |

El repositorio incluye proyectos de firmware PlatformIO independientes para el seguidor inalámbrico y el líder inalámbrico. Los proyectos incluyen las bibliotecas micro-ROS necesarias para ESP32-C3, por lo que un usuario normal no necesita realizar una compilación cruzada de micro-ROS.

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">

## Calibra ambos brazos {#step-2-calibrate-both-arms}

<p className="rebot-step-label">Paso 2</p>

Primero calibra el seguidor con un controlador USB estándar para servos de bus. Sustituye `/dev/ttyACM0` por el puerto correcto:

```bash
lerobot-calibrate \
  --robot.type=so101_follower \
  --robot.port=/dev/ttyACM0 \
  --robot.id=follower_recal \
  --robot.calibration_dir="$PWD/cali"
```

Después conecta y calibra el líder:

```bash
lerobot-calibrate \
  --teleop.type=so101_leader \
  --teleop.port=/dev/ttyACM0 \
  --teleop.id=leader_recal \
  --teleop.calibration_dir="$PWD/cali"
```

Esto crea:

```text
cali/follower_recal.json
cali/leader_recal.json
```

:::warning

Los valores de calibración son específicos de un brazo físico. No controles otro brazo seguidor con los valores de calibración incluidos como ejemplo en el repositorio.

:::

### Copiar la calibración del seguidor al firmware

El XIAO del seguidor valida la EEPROM de los servos antes de habilitar el par. Abre:

```text
firmware/xiao_soarm/src/servo_bus.cpp
```

Sustituye estos tres arreglos por los valores de tu archivo `cali/follower_recal.json`:

```cpp
constexpr int16_t kHomingOffsets[kJointCount] = {
    /* homing_offset for joints 1 to 6 */
};
constexpr int16_t kRangeMin[kJointCount] = {
    /* range_min for joints 1 to 6 */
};
constexpr int16_t kRangeMax[kJointCount] = {
    /* range_max for joints 1 to 6 */
};
```

El orden esperado es:

```text
shoulder_pan, shoulder_lift, elbow_flex,
wrist_flex, wrist_roll, gripper
```

El siguiente comando muestra los tres arreglos en el orden correcto:

```bash
python3 - <<'PY'
import json

joints = [
    "shoulder_pan", "shoulder_lift", "elbow_flex",
    "wrist_flex", "wrist_roll", "gripper",
]
with open("cali/follower_recal.json", encoding="utf-8") as calibration_file:
    calibration = json.load(calibration_file)

for key in ("homing_offset", "range_min", "range_max"):
    print(key, [calibration[joint][key] for joint in joints])
PY
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">

## Configurar Wi-Fi y el descubrimiento del agente {#step-3-configure-wi-fi-and-agent-discovery}

<p className="rebot-step-label">Paso 3</p>

Conecta el ordenador Ubuntu y los XIAO utilizados en tu modo a la misma red Wi-Fi de 2,4 GHz. El modo de líder con cable solo utiliza el XIAO del seguidor; el modo de líder inalámbrico utiliza ambos XIAO. El firmware de XIAO solo almacena el SSID y la contraseña. El lanzador y el servicio de descubrimiento anuncian la dirección actual del agente del ordenador durante la ejecución. No codifiques de forma fija la IP del ordenador en un archivo de firmware público.

```bash
ip -4 address
```

Entra en el directorio del firmware del seguidor y crea el archivo de configuración privado:

```bash
cd firmware/xiao_soarm
cp src/wifi_config.example.h src/wifi_config.h
```

Para el modo de líder inalámbrico, repite el mismo paso en `firmware/xiao_soarm_leader`.

Edita `src/wifi_config.h`:

```cpp
#pragma once

const char* WIFI_SSID = "YOUR_2G4_WIFI_SSID";
const char* WIFI_PASS = "YOUR_WIFI_PASSWORD";
```

Para el firmware del líder, utiliza los marcadores correspondientes `#define WIFI_SSID` y `#define WIFI_PASS` en `firmware/xiao_soarm_leader/src/wifi_config.example.h`.

Git ignora `wifi_config.h` y nunca debe incluirse en un commit de un repositorio público. El lanzador actual utiliza el descubrimiento del agente para anunciar la dirección Wi-Fi actual del ordenador, por lo que un cambio de IP del punto de acceso normalmente no requiere volver a flashear ninguno de los XIAO.

:::tip

El ESP32-C3 utiliza Wi-Fi de 2,4 GHz. Si el punto de acceso de un teléfono admite ambas bandas, selecciona el modo de compatibilidad o de 2,4 GHz.

:::

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">

## Compilar y flashear el firmware {#step-4-build-and-flash-the-xiaos}

<p className="rebot-step-label">Paso 4</p>

Conecta un solo XIAO a la vez al ordenador mediante USB. Ejecuta las pruebas nativas y compila para ESP32-C3 antes de cargar el firmware:

```bash
(cd firmware/xiao_soarm && \
  pio test -e native && \
  pio run -e seeed_xiao_esp32c3)
(cd firmware/xiao_soarm_leader && \
  pio test -e native && \
  pio run -e seeed_xiao_esp32c3)
```

Una vez que las pruebas y compilaciones se completen correctamente, carga el firmware seleccionado:

```bash
cd firmware/xiao_soarm
pio run -e seeed_xiao_esp32c3 --target upload
pio device monitor -b 115200
```

Para el modo de líder inalámbrico, ejecuta los comandos de carga y monitorización desde `firmware/xiao_soarm_leader`.

Alimenta el brazo seguidor con su fuente externa. Un arranque correcto muestra mensajes similares a:

```text
Servo Ping mask: 0x3f (expected 0x3f)
Servo calibration match: YES
IP: 192.168.x.x  RSSI: -xx
Waiting for micro-ROS Agent...
```

`0x3f` significa que respondieron los seis ID de servo. Si la calibración no coincide, el firmware sigue informando del estado, pero rechaza los comandos de movimiento.

Después del flasheo, el cable USB solo es necesario para la monitorización serie. Mantén conectada la alimentación externa de los servos del brazo correspondiente. El firmware del líder deshabilita el par y solo publica la posición y el estado; el firmware del seguidor es el componente que ejecuta los comandos de posición.

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">5</span>
<div className="rebot-step-content">

## Iniciar el agente y ejecutar la comprobación previa {#step-5-start-the-micro-ros-agent-and-preflight}

<p className="rebot-step-label">Paso 5</p>

Desde la raíz del proyecto, establece el nombre de la red Wi-Fi y el ejecutable de Python utilizado por LeRobot. Después, ejecuta la comprobación previa para tu modo de líder.

```bash
export SOARM_WIFI_SSID="YOUR_2G4_WIFI_SSID"
export SOARM_PYTHON="$(command -v python)"
```

```bash
source /opt/ros/humble/setup.bash
./start_soarm_demo.sh --leader wireless --check
```

El ejemplo comprueba el modo de líder inalámbrico. Para un líder con cable, sustituye `--leader wireless` por `--leader wired`. La comprobación previa para el modo con cable omite la comprobación USB del líder, que se ejecuta al iniciar.

El lanzador inicia el agente y el servicio de descubrimiento, y después comprueba los temas de ROS 2 necesarios. Cuando los XIAO descubran el agente, sus monitores serie deberían mostrar:

```text
micro-ROS ready
```

Las interfaces de ROS 2 son:

| Tema | Tipo de mensaje | Dirección | Frecuencia nominal |
|---|---|---|---|
| `/joint_states` | `sensor_msgs/msg/JointState` | del seguidor al PC | 20 Hz |
| `/joint_command` | `sensor_msgs/msg/JointState` | del PC al seguidor | hasta 30 Hz |

Mientras el agente esté en ejecución, utiliza otra terminal para verificar la retroalimentación. Si la comprobación previa inició el agente, lo detiene al salir. En ese caso, realiza esta comprobación después de iniciar la teleoperación.

```bash
source /opt/ros/humble/setup.bash
ros2 topic echo /joint_states --once
ros2 topic hz /joint_states
```

No envíes valores arbitrarios de articulación antes de completar el intercambio inicial de la pose actual.

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">6</span>
<div className="rebot-step-content">

## Iniciar la teleoperación {#step-6-run-wired-or-dual-wireless-teleoperation}

<p className="rebot-step-label">Paso 6</p>

Una vez superada la comprobación previa, selecciona el comando de inicio correspondiente a la conexión de tu líder. Ambas opciones utilizan un seguidor inalámbrico.

<Tabs defaultValue="wired">

<TabItem value="wired" label="Líder con cable">

Conecta el líder mediante su controlador USB estándar para el bus de servos y busca la ruta serie estable.

```bash
ls -l /dev/serial/by-id/
```

Sustituye `YOUR_USB_ADAPTER` por el nombre real del dispositivo y, a continuación, inicia el modo de líder con cable.

```bash
export SOARM_LEADER_PORT="/dev/serial/by-id/YOUR_USB_ADAPTER"
./start_soarm_demo.sh --leader wired
```

</TabItem>
<TabItem value="wireless" label="Líder inalámbrico">

Alimenta el líder con su fuente externa, confirma que su XIAO se ha conectado a la red Wi-Fi configurada y, a continuación, inicia el modo inalámbrico dual.

```bash
./start_soarm_demo.sh --leader wireless
```

</TabItem>
</Tabs>

El puente lee la pose inicial del seguidor y publica repetidamente la misma pose antes de habilitar el par. Después utiliza un mapeo relativo, de modo que el seguidor comienza donde está y sigue los cambios realizados en el líder seleccionado. Si se recupera la sesión inalámbrica, el puente realiza una transición gradual hacia la pose actual del líder antes de reanudar los comandos normales. Pulsa `Ctrl+C` para detenerlo; el seguidor mantiene la última posición ordenada.

:::warning

Detener el puente o perder los comandos no desactiva el par. El seguidor mantiene la última posición ordenada. Desconecta la alimentación de los servos para realizar una parada de emergencia.

:::

</div>
</section>

</div>

## Mecanismos de seguridad

La implementación de referencia incluye varias comprobaciones destinadas a hacer más predecible una demostración:

| Comprobación | Condición o comportamiento |
| --- | --- |
| Identidad de los servos | Los seis ID y números de modelo deben coincidir. |
| Calibración de la EEPROM | Los desplazamientos de origen y los límites deben coincidir con la calibración del seguidor compilada en el firmware. |
| Intercambio de la pose actual | El primer comando debe estar a menos de `0.05 rad` de la pose medida. |
| Límites de software de las articulaciones | Cada comando debe permanecer dentro del rango calibrado. |
| Límite de paso por comando | Después de la activación, un objetivo no puede cambiar más de `0.25 rad` en un solo comando. |
| Vigilancia de la retroalimentación | El puente del PC deja de publicar si la retroalimentación del seguidor tiene más de `0.5 s` de antigüedad. |
| Recuperación de Wi-Fi | El XIAO se reinicia si la conexión Wi-Fi no puede recuperarse en 10 segundos. |

Estas comprobaciones de software complementan, pero no sustituyen, una parada de emergencia física.

## Solución de problemas

<div className="rebot-page soarm-guide">

<details className="rebot-demo-details" id="the-xiao-stays-at-waiting-for-micro-ros-agent">
<summary>El XIAO permanece en <code>Esperando al agente micro-ROS</code></summary>

- Confirma que el ordenador y el XIAO están en la misma LAN.
- Confirma que el lanzador muestra la dirección IPv4 actual de Wi-Fi e inicia el descubrimiento del agente.
- Confirma que el agente utiliza el puerto UDP `8888`.
- Comprueba si el punto de acceso tiene habilitado el aislamiento de clientes.
- Si hay un cortafuegos activo, permite el puerto UDP `8888`.

</details>

<details className="rebot-demo-details" id="servo_mask-is-not-0x3f">
<summary><code>servo_mask</code> no es <code>0x3f</code></summary>

Uno o más servos no respondieron:

- desconecta la alimentación e inspecciona los cables de tres hilos del bus;
- verifica que cada servo tenga un ID único del 1 al 6;
- verifica la tensión y la corriente nominal de la fuente de alimentación;
- mantén el bus de servos a la velocidad de transmisión configurada de 1 Mbps.

</details>

<details className="rebot-demo-details" id="the-firmware-reports-calib0">
<summary>El firmware informa de <code>calib:0</code></summary>

La EEPROM de los servos no coincide con los valores compilados en `servo_bus.cpp`. Vuelve a conectar el seguidor mediante la placa controladora USB, recalíbralo, actualiza los tres arreglos del firmware y vuelve a flashear el XIAO.

</details>

<details className="rebot-demo-details" id="wi-fi-disconnects-during-motion">
<summary>La conexión Wi-Fi se interrumpe durante el movimiento</summary>

- acerca el punto de acceso;
- coloca la antena externa lejos de los cables de alimentación de los servos y de las piezas metálicas;
- utiliza una red de 2,4 GHz dedicada para la demostración;
- observa el valor RSSI en la salida de diagnóstico serie;
- compara el resultado con los servos apagados para identificar posibles interferencias eléctricas o electromagnéticas.

</details>

<details className="rebot-demo-details" id="the-wireless-leader-is-not-ready">
<summary>El líder inalámbrico no está listo</summary>

- confirma que el XIAO líder publica tanto `/leader/raw_state` como `/leader/status`;
- confirma que los seis servos del líder responden y que el par está desactivado;
- confirma que `cali/leader_recal.json` corresponde al líder físico;
- utiliza `./start_soarm_demo.sh --leader wired` como alternativa temporal.

</details>

<details className="rebot-demo-details" id="a-joint-direction-or-range-is-incorrect">
<summary>La dirección o el rango de una articulación es incorrecto</summary>

Vuelve a calibrar ambos brazos y confirma el orden de las articulaciones en ambos archivos JSON. Comprueba también que los arreglos del seguidor en `servo_bus.cpp` proceden del mismo seguidor físico conectado actualmente al XIAO.

</details>

</div>

## Alcance de la validación

El proyecto se ha probado en la configuración de referencia con los siguientes resultados:

- se detectaron los seis servos del seguidor (`servo_mask=0x3f`);
- `/joint_states` se publicó a aproximadamente 20 Hz;
- el puente del líder publicó comandos a 30 Hz;
- las seis articulaciones siguieron el movimiento simultáneamente a través de un punto de acceso de teléfono;
- el XIAO siguió funcionando sin su cable de datos USB después de flashearlo y conectar la alimentación externa del brazo.

El lanzador actual admite tanto la conexión doble inalámbrica como la alternativa por cable. El 20 de septiembre de 2026 se completó una prueba de resistencia inalámbrica de referencia que duró 783 segundos (unos 13 minutos). La prueba registró cero tiempos de espera agotados para comandos, cero rechazos de comandos y cero recuperaciones del líder; la retroalimentación promedió 19,87 Hz, la latencia de confirmación de comandos fue de 66,0 ms en el percentil 50 y el RSSI mínimo observado fue de -65 dBm. Estas cifras describen una prueba de referencia y no constituyen una garantía para todos los entornos Wi-Fi.

## Referencias

- [Código fuente del proyecto](https://github.com/linao681/soarm101-drone-teleop)
- [Primeros pasos con SO-ARM100 y SO-ARM101 en LeRobot](https://wiki.seeedstudio.com/es/lerobot_so100m_new/)
- [Primeros pasos con el adaptador de servos de bus XIAO](https://wiki.seeedstudio.com/es/xiao_bus_servo_adapter/)
- [micro-ROS](https://micro.ros.org/)
- [ROS 2 Humble](https://docs.ros.org/en/humble/)
- [LeRobot](https://github.com/huggingface/lerobot)

Esta contribución documenta una integración desarrollada de forma independiente. LeRobot, ROS 2, micro-ROS, PlatformIO y la biblioteca de servos siguen sujetos a sus respectivas licencias.
