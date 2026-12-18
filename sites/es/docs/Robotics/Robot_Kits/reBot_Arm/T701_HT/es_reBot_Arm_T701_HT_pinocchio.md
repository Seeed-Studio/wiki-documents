---
title: reBot Arm T701 HT con Pinocchio
sidebar_label: Pinocchio
description: Verifica la cinemática directa e inversa y ejecuta ejemplos de compensación de gravedad, trayectoria cartesiana y control por teclado en el reBot Arm T701 HT.
keywords:
  - reBot
  - T701 HT
  - Pinocchio
  - Cinemática
  - Compensación de gravedad
slug: /rebot_t701_ht_pinocchio
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp
translation:
  skip: [zh-CN]
last_update:
  date: 12/17/2026
  author: liujunjie
createdAt: '2026-11-17'
url: https://wiki.seeedstudio.com/es/rebot_t701_ht_pinocchio/
updatedAt: '2026-12-17'
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';

# reBot Arm T701 HT con Pinocchio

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

El SDK de T701-HT utiliza Pinocchio para cargar el modelo URDF y calcular las poses del efector final y los pares articulares debidos a la gravedad. Utiliza los ejemplos de cinemática directa (FK) e inversa (IK) para comprobar la retroalimentación de las articulaciones del robot antes de ejecutar los ejemplos de compensación de gravedad, trayectoria cartesiana y control por teclado.

<section className="section-card">

## Preparar el robot

Sigue la [guía de inicio rápido](https://wiki.seeedstudio.com/es/rebot_t701_ht_getting_started/#instalar-el-SDK) para instalar el SDK, comprobar la retroalimentación de las articulaciones y las pinzas, y verificar las posiciones cero.

:::warning[Antes de ejecutar los ejemplos en el robot]

- Asegúrate de que los brazos estén bien montados y retira cualquier carga. Utiliza un solo brazo para la primera ejecución.
- Los brazos pueden empezar a moverse en cuanto los selecciones en un ejemplo de movimiento. Despeja todo el rango de movimiento, incluido el espacio superior y la trayectoria de regreso a cero. Permanece junto al robot durante toda la ejecución y mantente alejado de los puntos de atrapamiento en las articulaciones y las pinzas.

:::

En una terminal nueva, ejecuta estos comandos desde la raíz del SDK.

```bash
conda activate t701-ht
cd scripts
```

Cuando se te solicite después de iniciar un ejemplo, introduce `1` para el brazo izquierdo, `2` para el derecho o `3` para ambos brazos.

</section>

<section className="section-card">

## Verificar la cinemática directa e inversa

La cinemática directa calcula la pose del efector final a partir de los ángulos articulares actuales. La comprobación de cinemática inversa calcula los ángulos articulares que producen esa pose y los compara con las lecturas actuales. Ambos ejemplos utilizan la retroalimentación de las articulaciones únicamente para sus cálculos y envían un comando de parada de los motores cuando sales con `Ctrl+C`.

| Ejemplo | Comando | Salida esperada |
| --- | --- | --- |
| Cinemática directa (FK) en tiempo real | `python t701_ht_forward_kinematics_test.py` | Muestra la posición del efector final en metros y el alabeo, cabeceo y guiñada (RPY) en grados aproximadamente una vez por segundo. |
| Comprobación de FK a IK en la pose actual | `python t701_ht_inverse_kinematics_test.py` | Muestra los errores absolutos máximo y medio entre los ángulos articulares calculados y medidos, en radianes. |

</section>

<section className="section-card">

## Compensación de gravedad

`G(q)` es el par gravitatorio que el modelo calcula a partir de los ángulos articulares `q`. La compensación de gravedad facilita el movimiento manual de los brazos.

| Ejemplo | Comando | Comportamiento esperado |
| --- | --- | --- |
| Compensación de gravedad | `python t701_ht_gravity_compensation.py` | Aplica `G(q)` dentro de los límites de par y muestra el par de compensación. |
| Compensación de gravedad con salida de FK | `python t701_ht_gravity_compensation_with_fk.py` | Aplica `G(q)` sujeto a los límites de par y muestra los ángulos articulares, el par de compensación y la pose del efector final. |

Sujeta el brazo al iniciar y detener cualquiera de las dos demostraciones. Al pulsar `Ctrl+C`, los motores se detienen inmediatamente.

</section>

<section className="section-card">

## Control cartesiano

Estos ejemplos regresan a cero y se detienen al finalizar normalmente. Si se interrumpen, el programa solicita el frenado y el brazo puede detenerse a mitad del movimiento.

### Cinemática inversa mediante programación cuadrática (QP)

<div className="row row--align-top">
<div className="col col--8" style={{minWidth: 0}}>

El brazo se mueve cerca de cero con el codo ligeramente flexionado, luego se eleva y traza un círculo por encima.

```bash
python t701_ht_qp_ik.py
```

</div>
<div className="col col--4">
<div className="image-frame" style={{marginTop: 0}}>

![Demostración de cinemática inversa QP con un círculo por encima](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/T701_HT/pinocchio/rebot-t701-ht-qp-ik-circle.gif)

</div>
</div>
</div>

### Traslación MoveL

<div className="row row--align-top">
<div className="col col--8" style={{minWidth: 0}}>

Ambos ejemplos de MoveL regresan a cero antes de desplazarse a la pose inicial. El ejemplo de traslación sigue trayectorias rectas, diagonales y cuadradas mientras mantiene fija la orientación del efector final.

```bash
python t701_ht_moveL_pos_control.py
```

</div>
<div className="col col--4">
<div className="image-frame" style={{marginTop: 0}}>

![Demostración de traslación MoveL](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/T701_HT/pinocchio/rebot-t701-ht-movel-translation.gif)

</div>
</div>
</div>

### Rotación MoveL

Mantiene la posición objetivo del efector final mientras gira alrededor de sus ejes locales y realiza un movimiento cónico.

```bash
python t701_ht_moveL_rotate_control.py
```

</section>

<section className="section-card">

## Control por teclado

- **Trasladar.** Utiliza `W` / `S`, `A` / `D` y `Q` / `E` para desplazarte a lo largo de los ejes X, Y y Z, respectivamente.
- **Girar.** Utiliza `1` / `2`, `3` / `4` y `5` / `6` para girar alrededor de los ejes X, Y y Z, respectivamente.
- **Restablecer la postura de referencia.** En el ejemplo de bloqueo de postura en el espacio nulo, pulsa `R` para establecer la postura articular actual como referencia.
- **Salir.** Pulsa `Esc` o `Ctrl+C` para regresar a cero y detenerte.

<div className="row row--align-top">
<div className="col col--8" style={{minWidth: 0}}>

Ejecuta estos ejemplos en una terminal de escritorio local para que `pynput` pueda leer las pulsaciones de teclas. Tras la selección, los brazos regresan a cero y se desplazan a la pose inicial antes de aceptar entradas del teclado.

**Pose del efector final**

Cada pulsación cambia la pose objetivo del efector final en un paso. Si falla la IK, el ejemplo conserva el objetivo articular anterior.

```bash
python t701_ht_keyboard_cartesian_pos_control.py
```

**Velocidad del efector final**

Mantén pulsada una tecla para trasladar o girar el efector final de forma continua. Suéltala para reducir gradualmente la velocidad ordenada hasta cero.

```bash
python t701_ht_keyboard_cartesian_vel_control.py
```

**Velocidad del efector final con predicción de colisiones**

Utiliza las teclas para controlar la velocidad del efector final. Si el ejemplo predice una colisión o una infracción de los límites articulares, ordena una velocidad cero y muestra un mensaje.

```bash
python t701_ht_keyboard_cartesian_vel_collision_control.py
```

**Bloqueo de postura en el espacio nulo**

Sigue la pose objetivo del efector final mientras mantiene la postura articular lo más cerca posible de la postura de referencia.

```bash
python t701_ht_keyboard_cartesian_pd_nullspace_lock_control.py
```

</div>
<div className="col col--4">
<div className="image-frame" style={{marginTop: 0}}>

![Demostraciones de control por teclado](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/T701_HT/pinocchio/rebot-t701-ht-keyboard-control.gif)

</div>
</div>
</div>

:::warning[Alcance de la predicción de colisiones]

Una vez que los brazos alcanzan la pose inicial, el programa comprueba los límites articulares y utiliza cajas delimitadoras para predecir colisiones durante los siguientes 0,20 segundos. El modo de dos brazos también comprueba si hay colisiones entre ellos. El modelo supone que los dedos están en cero y excluye los obstáculos externos. Deja espacio para el movimiento y el frenado durante el arranque y el regreso a cero.

:::

</section>

</div>
