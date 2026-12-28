---
title: SDK de control MIT de reBot Arm T701 HT
sidebar_label: SDK de control MIT
description: Ejecuta el control MIT de cinco parámetros para un solo motor con el SDK de T701-HT y comprende la selección de CAN, las trayectorias objetivo, la retroalimentación y el apagado con retorno a cero.
keywords:
  - reBot
  - T701 HT
  - SDK de Python
  - Control MIT
  - Control de motores
slug: /rebot_t701_ht_control_mit
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp
translation:
  skip: [zh-CN]
last_update:
  date: 12/22/2026
  author: liujunjie
createdAt: '2026-11-18'
url: https://wiki.seeedstudio.com/es/rebot_t701_ht_control_mit/
updatedAt: '2026-11-27'
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';

# SDK de control MIT de reBot Arm T701 HT

<div className="rebot-page">

<div align="center">
  <img
    width={800}
    height={586}
    style={{ height: 'auto', aspectRatio: '800 / 586', objectFit: 'contain', backgroundColor: '#000' }}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp"
    alt="reBot Arm T701 HT bimanual robot"
  />
</div>

<GitHubStarButton
  owner="Seeed-Projects"
  repo="reBot-Arm-T701-SDK"
  fallbackCount={0}
  ariaLabel="Star T701-HT SDK on GitHub"
/>

La interfaz MIT del SDK de T701-HT establece conjuntamente la posición objetivo, la velocidad objetivo, el par de prealimentación, la ganancia de posición `Kp` y la ganancia de velocidad `Kd`. Esta página presenta el ejemplo de seguimiento sinusoidal de un solo motor, sus parámetros, la retroalimentación y la secuencia de apagado. Para la compensación de gravedad y el control cartesiano del brazo completo, consulta [T701 HT con Pinocchio](https://wiki.seeedstudio.com/es/rebot_t701_ht_pinocchio/).

<section className="section-card">

## Preparar el robot

Obtén el SDK e instala sus dependencias siguiendo las [instrucciones de instalación de la guía de inicio rápido de T701 HT](https://wiki.seeedstudio.com/es/rebot_t701_ht_getting_started/#instalar-el-SDK). Completa la asignación de puertos serie y las comprobaciones de retroalimentación de las articulaciones y la pinza; después, verifica la posición cero del motor seleccionado.

- **Conexiones.** Conecta el brazo izquierdo a CAN1 y el derecho a CAN2. El controlador utiliza los puertos serie coincidentes en orden de enumeración. Comprueba la asignación en la guía de inicio rápido antes de ejecutar el ejemplo. El brazo derecho necesita el segundo puerto coincidente incluso cuando se prueba por separado.
- **ID de motor.** En cada brazo, ID1–ID7 corresponden a las siete articulaciones e ID8 a la pinza.
- **Directorio de trabajo.** Ejecuta todos los comandos de esta página desde la raíz del SDK. En cada nueva sesión de terminal o SSH, vuelve a ese directorio y activa el entorno.

```bash
conda activate t701-ht
```

:::warning[Comprueba el rango de movimiento antes de ejecutar]

El motor seleccionado comienza a moverse inmediatamente al ejecutar un comando de movimiento, sin otra selección de brazo ni confirmación. Asegura el hardware, retira las cargas y despeja el rango de movimiento y la trayectoria de retorno. Permanece junto al hardware y mantente alejado de los puntos de atrapamiento de las articulaciones y la pinza.

El objetivo original es **±π rad (±180°)**. El bucle de movimiento llama directamente a la interfaz de bajo nivel del motor, sin aplicar los límites de articulación de alto nivel ni la compensación de gravedad. **No ejecutes la trayectoria original en un brazo ensamblado.** En particular, el rango de alto nivel de la pinza ID8 es de **−0.2 a 2.2 rad**, por lo que no puede ejecutar la trayectoria original. Antes de ejecutar el ejemplo, ajusta la posición objetivo y la velocidad correspondiente al mecanismo seleccionado y verifica toda la trayectoria y el recorrido de retorno.

:::

</section>

<section className="section-card">

## Seleccionar y ejecutar un motor

El ejemplo es `scripts/motor_example/t701_ht_pos_vel_torque_kp_kd_control.py`. Después de comprobar y ajustar la trayectoria anterior, elige un comando que corresponda a tu cableado.

**Brazo izquierdo CAN1, motor ID8:**

```bash
python scripts/motor_example/t701_ht_pos_vel_torque_kp_kd_control.py --can-port 1 --motor-id 8 --arm left
```

**Brazo derecho CAN2, motor ID8:**

```bash
python scripts/motor_example/t701_ht_pos_vel_torque_kp_kd_control.py --can-port 2 --motor-id 8 --arm right
```

| Argumento | Valores | Propósito |
| --- | --- | --- |
| `--can-port` | 1–7 | El `canport_id` del controlador, numerado a partir de uno. Con el cableado estándar y la asignación de puertos verificada, usa 1 para el brazo izquierdo y 2 para el derecho. |
| `--motor-id` | 1–8 | Selecciona un solo motor con este ID en el canal especificado. |
| `--arm` | `left` / `right` | Selecciona los tipos de motor y la configuración de retorno a cero de ese lado. |

Los tres argumentos son obligatorios; no hay una selección predeterminada de brazo ni de motor. `--arm` no selecciona el canal CAN ni refleja la trayectoria del brazo derecho. El ejemplo genera una configuración temporal para un solo motor a partir del YAML correspondiente, por lo que no necesitas editar la lista de motores del brazo completo.

</section>

<section className="section-card">

## Parámetros MIT y trayectoria objetivo

Este fragmento procede del bucle de movimiento; el ejemplo crea `motor` y `robot`. Establece el comando del motor seleccionado y luego envíalo.

```python
motor.pos_vel_tqe_kp_kd(pos, vel, 0.0, 2, 0.5)
robot.send()
```

| Parámetro (en orden de llamada) | Significado | Valor original |
| --- | --- | --- |
| `pos` | Posición objetivo, rad | `π × sin(2π × 0.1 × t)`, con una amplitud de π rad. |
| `vel` | Velocidad objetivo, rad/s | `0.2 × π² × cos(2π × 0.1 × t)`, la derivada temporal de la posición objetivo. |
| `tqe` | Par de prealimentación, Nm | `0.0`. Una prealimentación nula no significa que el par de salida del motor sea cero. |
| `kp` | Ganancia de posición | `2`. |
| `kd` | Ganancia de velocidad | `0.5`. |

La frecuencia original es **0.1 Hz**, el período es de **10 segundos** y la velocidad objetivo máxima es de aproximadamente **1.974 rad/s**. Si cambias la posición a `offset + A × sin(2π × f × t)`, usa la velocidad correspondiente `A × 2π × f × cos(2π × f × t)` y verifica que esté permitido todo el rango desde `offset − A` hasta `offset + A`.

El ejemplo usa `time.time()` para `t`. La fase inicial depende del momento de inicio, por lo que el objetivo puede comenzar lejos de cero.

El bucle espera `0.001` segundos después de cada envío. La comunicación, el cálculo y la impresión aumentan el tiempo de ciclo, por lo que no se trata de un bucle de tiempo real fijo de 1 kHz.

</section>

<section className="section-card">

## Leer la retroalimentación de estado

Al iniciarse, la terminal muestra el número de motores controlados. Después, imprime el estado del motor seleccionado cada 100 iteraciones del bucle.

| Campo | Significado |
| --- | --- |
| `position` | Posición actual del motor, impresa en rad y convertida a grados. |
| `velocity` | Velocidad actual del motor, rad/s. |
| `torque` | Par del motor notificado, Nm. |
| `mode` | Valor de modo devuelto por el SDK de bajo nivel. |
| `fault` | Código de fallo devuelto por el SDK de bajo nivel, impreso en hexadecimal. |

El ejemplo lee estos campos mediante `motor.get_motor_state()`. El intervalo de impresión depende de la duración real del bucle. El ejemplo muestra los valores de modo y fallo sin decodificar los códigos de fallo.

</section>

<section className="section-card">

## Volver a cero y salir

1. La primera pulsación de `Ctrl+C` finaliza el seguimiento sinusoidal. El script comprueba la retroalimentación e intenta volver a cero suavemente.
2. El retorno a cero utiliza la interfaz de posición, velocidad y par máximo `pos_vel_MAXtqe()`, con la configuración de retorno a cero del lado seleccionado mediante `--arm`.
3. Después del retorno a cero, la lógica de apagado envía comandos de frenado por amortiguación. Pulsa `Ctrl+C` de nuevo durante el retorno a cero para interrumpirlo e intentar frenar. Una retroalimentación no válida o un fallo en el retorno a cero también hacen que la lógica de apagado intente frenar.

La primera pulsación de `Ctrl+C` puede provocar movimiento. El frenado por amortiguación no garantiza que se mantenga la posición. Sujeta el mecanismo durante el arranque y el apagado.

</section>

<section className="section-card">

## Usar el control MIT para el brazo completo

El ejemplo de un solo motor utiliza un objeto `motor` de bajo nivel. El control del brazo completo utiliza `Lib.t701_ht.T701HT`, con interfaces separadas para las articulaciones y la pinza.

| Interfaz | Parámetros y comportamiento de envío |
| --- | --- |
| `motor.pos_vel_tqe_kp_kd(pos, vel, tqe, kp, kd)` | Cinco parámetros escalares para un motor. Llama después a `robot.send()` para enviarlos. |
| `arm.pos_vel_tqe_kp_kd(pos, vel, tqe, kp, kd)` | Cinco vectores de articulaciones de longitud 7, sin incluir la pinza. Comprueba el rango configurado de posiciones objetivo de las articulaciones antes de enviar; devuelve `False` si el objetivo está fuera de rango. |
| `arm.gripper_control_MIT(pos, vel, tqe, kp, kd, send=True)` | Cinco parámetros escalares de la pinza. Comprueba el rango de posiciones objetivo de la pinza y envía el comando de forma predeterminada. Con `send=False`, solo pone el comando en cola para enviarlo junto con el comando de las articulaciones en el mismo ciclo. Devuelve `False` si el objetivo está fuera de rango. |

Las comprobaciones de posición objetivo de la interfaz MIT para el brazo completo no sustituyen el diseño de la trayectoria ni la limitación del par. Para la prealimentación de gravedad o la gestión automática del apagado, usa los ejemplos completos enlazados desde la [página de Pinocchio](https://wiki.seeedstudio.com/es/rebot_t701_ht_pinocchio/).

</section>

</div>
