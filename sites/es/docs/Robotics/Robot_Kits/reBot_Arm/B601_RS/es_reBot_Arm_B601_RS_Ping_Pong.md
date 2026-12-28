---
title: reBot-RS Ping-Pong
sidebar_label: reBot-RS Ping-Pong
description: Ejecuta tareas de equilibrio, rebote y devolución de globos con una pelota en el reBot Arm B601-RS mediante simulación en MuJoCo, entrenamiento opcional en Isaac Lab y hardware real.
slug: /rebot_arm_b601_rs_ping_pong
image: https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/banner.png
keywords:
  - reBot Arm B601-RS
  - ping-pong
  - RealSense D435i
  - MuJoCo
  - Isaac Lab
  - PPO
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import '/src/css/rebot-wiki-style.css';

<div className="text--center">
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/banner.png" width={800} alt="reBot Arm B601-RS ping-pong project" />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-B601-RS-Disassembly-Kit-Version-with-Power-Supply-Bundle.html" target="_blank" rel="noopener noreferrer">
    <span>Consigue uno ahora</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

Ejecuta tareas de equilibrio, rebote y devolución de globos con una pelota en MuJoCo y en el reBot Arm B601-RS. El robot real utiliza una pala impresa en 3D y una Intel RealSense D435i.

:::tip Guía para agentes de programación

Clona el proyecto localmente, abre la carpeta en un agente de programación como Codex, Claude Code o Cursor y pídele que te ayude a reproducir el proyecto siguiendo [`AGENTS.md`](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/AGENTS.md).

```bash
git clone https://github.com/Yakamoz-27/rebot-b601-pingpong.git
```

:::

<GitHubStarButton owner="Yakamoz-27" repo="rebot-b601-pingpong" fallbackCount={14} />

## Demostraciones

### Simulación en el navegador

Haz clic en el círculo situado sobre la pala para dejar caer una pelota. Haz clic de nuevo para reemplazarla o arrastra la escena para girar la vista.

<div className="video-container" style={{height: 'clamp(380px, 64vh, 580px)', paddingBottom: 0}}>
  <iframe
    src="https://welt-liu.github.io/rebot-b601-pingpong/?lang=en"
    title="Interactive reBot-RS ball-bouncing simulation"
    loading="lazy"
    allowFullScreen
  />
</div>

<div className="text--center margin-bottom--md">
  <a className="rebot-simulation-launch" href="https://welt-liu.github.io/rebot-b601-pingpong/?lang=en" target="_blank" rel="noopener noreferrer">Abrir la simulación en una pestaña nueva <span aria-hidden="true">↗</span></a>
</div>

<Tabs defaultValue="balance">

<TabItem value="balance" label="Equilibrio de la pelota">

<p className="text--center">
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/balance_real.png" width={760} loading="lazy" alt="Real-robot ball-balancing logs showing ball displacement and paddle tilt over time" />
</p>

Coloca la pelota en cualquier punto de la pala o déjala caer desde una altura de 10–30 cm sobre ella. El brazo inclina la pala para hacer rodar la pelota de vuelta al centro. [Guía de equilibrio de la pelota](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/demo1_ball_balance.md)

</TabItem>

<TabItem value="bounce" label="Rebote de la pelota">

<p className="text--center">
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/demo_bounce_mujoco.gif" width={760} loading="lazy" alt="The robot repeatedly bounces a ping-pong ball in MuJoCo" />
</p>

El brazo hace rebotar la pelota hasta unos 20 cm por encima de la pala. Comienza con la pelota sobre la pala o déjala caer desde una altura de 10–45 cm sobre ella. [Guía de rebote de la pelota y reentrenamiento](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/demo2_ball_bounce.md)

</TabItem>

<TabItem value="rally" label="Devolución de globos (en desarrollo)">

<p className="text--center">
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/demo_return_mujoco.gif" width={760} loading="lazy" alt="The robot returns a lob in MuJoCo at half speed" />
</p>

Lanza la pelota en globo desde una distancia de 1,0–1,4 m directamente frente al brazo. El brazo se mueve hacia arriba para devolverla. Entrena la política de devolución con la calibración de cámara de tu propia configuración. [Guía de devolución de globos](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/demo3_table_tennis.md)

</TabItem>

</Tabs>

## Requisitos previos

| Uso | Requisitos |
| --- | --- |
| Simulación en MuJoCo | Linux y Python 3.10 o 3.11. Una GPU dedicada es opcional. |
| Entrenamiento en Isaac Lab | GPU NVIDIA RTX, Isaac Sim 6.2 e Isaac Lab 3.0 |
| Implementación en el robot real | El entorno Python de MuJoCo, reBot Arm B601-RS, adaptador USB-CAN, pala impresa y D435i |

| Equipo | Especificación | Uso | Notas |
| --- | --- | --- | --- |
| Brazo robótico | reBot Arm B601-RS | Retira las puntas originales de la pinza e instala la pala de ping-pong. | |
| Cámara principal | Intel RealSense D435i, infrarroja estéreo con obturador global a 90 fps | Rastrea la pelota. La calibración utiliza su imagen en color. | |
| Cámara cenital | Cámara USB. La configuración de referencia utiliza una cámara de 5 MP y 30 fps. | Graba la pala durante la calibración y la configuración del seguimiento de la pelota. | Configuración alternativa<br />[Cámara USB de 720p](https://www.seeedstudio.com/Camera-Module-OV9732-1MP-100-USB2-0-USB2-0-L38-W38-H16-05mm-p-6982.html) + [Soporte de cámara en tercera persona](https://www.seeedstudio.com/Robot-Arm-Camera-Mount-for-LeRobot-SO-10-reBot-B601-p-7003.html)<span style={{display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem'}}><img src="https://media-cdn.seeedstudio.com/cdn-cgi/image/format%3Dauto%2Cwidth%3D828%2Cquality%3D75/media/catalog/product/1/0/100079619-gallery_img_1_1.png" width={96} height={72} loading="lazy" alt="Seeed Studio 720p USB camera" /><img src="https://media-cdn.seeedstudio.com/cdn-cgi/image/format%3Dauto%2Cwidth%3D828%2Cquality%3D75/media/catalog/product/t/h/third_person_camera_mount.png" width={96} height={72} loading="lazy" alt="Seeed Studio third-person camera mount" /></span> |
| Cámara de muñeca (opcional) | Cámara USB de 720p y 30 fps | Móntala junto a la pala para equilibrar la pelota. | |
| Pelota de ping-pong | Naranja | Demostraciones y calibración extrínseca de la cámara. | |
| Iluminación | Iluminación LED blanca, con una lámpara halógena o luz diurna para la iluminación infrarroja | Mantén las lámparas fuera del campo de visión de la cámara. | |
| Tablero de calibración (según sea necesario) | [Tablero ChArUco A4](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/calibration/charuco_A4.pdf) | Imprímelo en papel a escala del 100 % para calibrar los parámetros intrínsecos de la cámara cenital. | |

### Archivos de impresión

Imprime la pala de una sola pieza de Ø150 mm con la cara hacia abajo en PLA blanco. Instálala entre las dos bases TCP de la pinza. [Ajustes de impresión e instrucciones de montaje](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/README.md)

<figure className="text--center">
  <a href="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/hardware/out/paddle_preview.png">
    <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/hardware/out/paddle_preview.png" width={800} loading="lazy" alt="Paddle assembly and cross-sections showing the two stock TCP bases and four sets of fasteners" />
  </a>
  <figcaption>El gris muestra las bases TCP originales. El rojo muestra los elementos de fijación.</figcaption>
</figure>

<Tabs defaultValue="balance">

<TabItem value="balance" label="Equilibrio de la pelota">

| Vista previa | Archivo de impresión | Uso |
| --- | --- | --- |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/paddle_tcp.png" width={168} loading="lazy" alt="One-piece paddle with ribs and mounting block" /> | [STL de la pala](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_tcp.stl) · [3MF para Bambu Lab A1](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_tcp_A1_PLA.3mf) | **Obligatorio.** Mantén blanca la cara de la pala.<br /><mark><strong>El montaje estándar utiliza cuatro tornillos M2.5 × 12 de cabeza cilíndrica con sus correspondientes tuercas y arandelas planas.</strong></mark><br />Si utilizas tornillos autorroscantes, adapta los orificios guía a los tornillos y comprueba la resistencia de la unión en una impresión de prueba. |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/soft_gripper_base_DM.png" width={168} loading="lazy" alt="TCP base with triangular reinforcement" /> | [STL de la base TCP](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/soft_gripper_base_DM.stl) | **Obligatorio.** Imprime dos por brazo. Se recomienda PETG. |

</TabItem>

<TabItem value="bounce" label="Rebote de la pelota">

| Vista previa | Archivo de impresión | Uso |
| --- | --- | --- |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/paddle_tcp.png" width={168} loading="lazy" alt="One-piece paddle with ribs and mounting block" /> | [STL de la pala](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_tcp.stl) · [3MF para Bambu Lab A1](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_tcp_A1_PLA.3mf) | **Obligatorio.**<br /><mark><strong>El montaje estándar utiliza cuatro tornillos M2.5 × 12 de cabeza cilíndrica con sus correspondientes tuercas y arandelas planas.</strong></mark><br />Si utilizas tornillos autorroscantes, adapta los orificios guía a los tornillos y comprueba la resistencia de la unión en una impresión de prueba. |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/soft_gripper_base_DM.png" width={168} loading="lazy" alt="TCP base with triangular reinforcement" /> | [STL de la base TCP](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/soft_gripper_base_DM.stl) | **Obligatorio.** Imprime dos por brazo. Se recomienda PETG. |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/face_sheet_D149_T0.8.png" width={168} loading="lazy" alt="Black circular paddle face sheet, 149 mm in diameter" /> | [STL de la lámina de la pala](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/face_sheet_D149_T0.8.stl) | **Recomendado.** Imprímela en PLA negro mate con un grosor de 0,8 mm para mejorar el contraste con la pelota. |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/ball_probe_tcp.png" width={168} loading="lazy" alt="Calibration probe with a ball cup" /> | [STL de la sonda de calibración](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/ball_probe_tcp.stl) | **Opcional.** Sujeta la pelota de calibración. También puedes fijar la pelota al centro de la pala con cinta adhesiva. |

</TabItem>

<TabItem value="rally" label="Devolución de globos (en desarrollo)">

| Vista previa | Archivo de impresión | Uso |
| --- | --- | --- |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/paddle_tcp.png" width={168} loading="lazy" alt="One-piece paddle with ribs and mounting block" /> | [STL de la pala](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_tcp.stl) · [3MF para Bambu Lab A1](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_tcp_A1_PLA.3mf) | **Obligatorio.**<br /><mark><strong>El montaje estándar utiliza cuatro tornillos M2.5 × 12 de cabeza cilíndrica con hexágono interior, con sus correspondientes tuercas y arandelas planas.</strong></mark><br />Si utilizas tornillos autorroscantes, adapta los orificios guía a los tornillos y comprueba la resistencia de la unión en una impresión de prueba. |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/soft_gripper_base_DM.png" width={168} loading="lazy" alt="TCP base with triangular reinforcement" /> | [STL de la base TCP](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/soft_gripper_base_DM.stl) | **Obligatorio.** Imprime dos por brazo. Se recomienda PETG. |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/face_sheet_D149_T0.8.png" width={168} loading="lazy" alt="Black circular paddle face sheet, 149 mm in diameter" /> | [STL de la lámina de la pala](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/face_sheet_D149_T0.8.stl) | **Recomendado.** Imprime en PLA negro mate con un grosor de 0,8 mm para mejorar el contraste con la pelota. |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/ball_probe_tcp.png" width={168} loading="lazy" alt="Calibration probe with a ball cup" /> | [STL de la sonda de calibración](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/ball_probe_tcp.stl) | **Opcional.** Sujeta la pelota de calibración. También puedes fijar la pelota al centro de la pala con cinta adhesiva. |

</TabItem>

</Tabs>

<details className="rebot-demo-details">
<summary>Impresión de prueba y modelo alternativo</summary>

| Vista previa | Archivo de impresión | Uso |
| --- | --- | --- |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/fit_sample.png" width={168} loading="lazy" alt="Sample of the paddle mounting block" /> | [STL de la muestra de ajuste](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/fit_sample.stl) | Comprueba el ajuste entre la pala y ambas bases TCP antes de imprimir la pala completa. |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/paddle_fwd.png" width={168} loading="lazy" alt="Alternative paddle with a forward-facing playing surface" /> | [STL de la pala orientada hacia delante](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_fwd.stl) | Diseño alternativo para golpes planos. |

</details>

## 1. Prueba las demostraciones en MuJoCo

:::tip Versiones de dependencias probadas
Si las versiones más recientes de las dependencias fallan, clona sus historiales completos y cambia a los commits probados. Usa `131dcf2` para `reBotArm_control_py` y `f1b95a6` para `ReBot_Arm_DigitalTwin_RS`.
:::

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h3>Configura el entorno de Python</h3>

Usa Python 3.10 o 3.11 para el entorno virtual.

```bash
git clone https://github.com/Yakamoz-27/rebot-b601-pingpong.git
cd rebot-b601-pingpong
mkdir -p external
git clone --depth 1 https://github.com/Seeed-Projects/reBotArm_control_py.git external/reBotArm_control_py
git clone --depth 1 https://github.com/Yang-Ci/ReBot_Arm_DigitalTwin_RS.git external/ReBot_Arm_DigitalTwin_RS
python3 -m venv .venv
source .venv/bin/activate
pip install numpy pyyaml mujoco opencv-python
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h3>Ejecuta una demostración</h3>

<Tabs defaultValue="balance">

<TabItem value="balance" label="Equilibrio de la pelota">

El primer comando coloca la pelota al azar. El segundo la deja caer desde 20 cm. La terminal informa si la pelota se estabilizó en cada episodio.

```bash
python real/balance_ball.py --backend mujoco --yes --episodes 3
python real/balance_ball.py --backend mujoco --yes --episodes 3 --sim-drop-height 0.2
```

</TabItem>

<TabItem value="bounce" label="Rebote de la pelota">

De forma predeterminada, la simulación ejecuta cinco pelotas durante un máximo de 30 s cada una. La terminal informa de la duración, el número de golpes y la altura máxima de cada pelota.

```bash
python real/deploy_bounce.py --backend mujoco --policy deploy/policies/bounce_v10_it7996.npz --yes
```

</TabItem>

<TabItem value="rally" label="Devolución de globos (en desarrollo)">

Los parámetros extrínsecos de ejemplo simulan el campo de visión de la D435i. El comando de copia conserva cualquier archivo de calibración existente. `skipped (path outside the hit zone)` significa que la trayectoria proyectada no pasa por la zona de golpeo.

```bash
mkdir -p logs/calib
cp -n config/calib_example/cams_to_base.json logs/calib/
python real/deploy_return.py --backend mujoco --policy deploy/policies/return_lob_v4_explore_it4500.npz --yes
```

:::caution Calibración de cámara de ejemplo
Si copiaste el ejemplo, elimina esa copia de `logs/calib/cams_to_base.json` antes de calibrar las cámaras reales. Usa parámetros extrínsecos medidos para la configuración real.
:::

Para grabar la simulación, instala `imageio` e `imageio-ffmpeg` y añade `--video logs/return.mp4`.

</TabItem>

</Tabs>

Añade `--viewer` a cualquier comando de simulación para abrir MuJoCo. Los registros de ejecución se guardan en `logs/`.

  </div>
</section>

</div>

## 2. Configura el robot y las cámaras

:::warning Seguridad del robot real
Las velocidades de las articulaciones pueden alcanzar 6 rad/s durante el rebote y la devolución de globos. Antes de cada movimiento, despeja todo el rango de movimiento del brazo, fija el brazo, bloquea la pinza y confirma que la parada de emergencia física esté al alcance. Comienza con todas las articulaciones a menos de 0,15 rad de la posición cero plegada. Mantén J7 bloqueada con la pala instalada. Ejecuta el brazo en una terminal en primer plano donde puedas pulsar **Ctrl+C** y confirmar cada movimiento cuando se te solicite. Mantén activados los límites de las articulaciones, las zonas de movimiento y el temporizador de vigilancia. Mantén breves las sesiones de rebote y supervisa la temperatura de J3.
:::

### Organiza la escena

Usa el centro de la base del brazo como origen. La dirección hacia delante apunta hacia el jugador. Mide las alturas desde la superficie de la mesa.

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/scene-layout-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/scene-layout-en.png" width="100%" loading="lazy" alt="3D, top and right-side views. The D435i left infrared lens sits 530 mm forward, 770 mm right and 510 mm high. The reference overhead lens sits 540 mm forward, 40 mm right and 1280 mm high." />
</a>

**Cámara cenital alternativa.** La configuración de referencia sitúa el objetivo de 5 MP a **1280 mm** por encima de la mesa. Para la cámara USB de 720p, usa la [placa de montaje superior a **592 mm**](https://files.seeedstudio.com/Bazaar/product_pdf/100006505.pdf#page=3). La altura del objetivo depende de cómo fijes la cámara.

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/top-camera-height-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/top-camera-height-en.png" width="100%" loading="lazy" alt="Both setups share the same tabletop. The upper plate of the third-person camera mount is 688 mm below the reference lens." />
</a>

**La placa de 592 mm se encuentra dentro del rango de altura de rebote.** Mantén la cámara y el soporte alejados del brazo, la pala y la trayectoria de la pelota. Inclina la cámara hacia abajo desde un lado para ver la pala y todos los puntos de calibración. Vuelve a calibrar tanto los parámetros intrínsecos como los extrínsecos después de cambiar de cámara.

<details>
<summary>Coordenadas de referencia, trayectoria del globo y profundidad estéreo</summary>

<p className="text--center">
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/scene_layout.png" width={800} loading="lazy" alt="Positions of the robot arm, D435i, overhead camera, and operator" />
</p>

| Objeto | Posición en el sistema de coordenadas de la base del robot (m) | Orientación |
| --- | --- | --- |
| Centro de la pala (equilibrio y rebote) | (0.44, 0.00, 0.36) | Horizontal, cara hacia arriba |
| Centro de la pala (posición de preparación para devolver globos) | (0.45, 0.10, 0.35) | Inclinada unos 30° hacia el operador |
| Cámara infrarroja izquierda de la D435i | (0.53, −0.77, 0.51) | Delante y a la derecha del brazo, en horizontal, casi nivelada a lo largo de +y, a unos 0,79 m de la pala |
| Objetivo cenital de referencia | (0.54, −0.04, 1.28) | Apuntando hacia abajo a la pala |
| Placa superior alternativa | z = 0.592 | Ajusta la posición horizontal para obtener una cobertura completa |
| Operador (devolución de globos) | x 1.0–1.4, y −0.3–0.4 | Delante del robot |

<p className="text--center">
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/stereo_principle.png" width={800} loading="lazy" alt="Stereo depth measurements have greater error along the viewing axis than in the image plane" />
</p>

</details>

Para el rebote, coloca la D435i a unos 0,6–1,0 m de la pala con una vista casi horizontal. Mantén visible y despejado el espacio desde 5 cm por debajo hasta 70 cm por encima de la pala, ejecuta la transmisión infrarroja a 90 fps y verifica la calibración. La estrategia de devolución de globos es más sensible a la ubicación de la cámara. [Configuración de cámaras, iluminación y fondos](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/02_scene_and_cameras.md)

### Instala las dependencias del robot real y activa CAN

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>Instala los paquetes</h4>

```bash
source .venv/bin/activate
pip install matplotlib pillow imageio imageio-ffmpeg pyrealsense2 "motorbridge>=0.4.9"
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>Activa y verifica CAN</h4>

Activa `can0` después de cada arranque o reconexión de USB-CAN. Detén cualquier otro proceso que utilice la interfaz antes de ejecutar una demostración.

```bash
sudo ip link set can0 up type can bitrate 1000000 restart-ms 100
```

Confirma que la interfaz esté activa y que la velocidad de bits sea de 1.000.000 bit/s.

```bash
ip -details link show can0
```

  </div>
</section>

</div>

### Comprueba la vista de la cámara, calibra y nivela la pala

Para equilibrar la pelota, completa solo el paso 1 después de [preparar la escena](#organizar-la-escena). El rebote y la devolución de globos requieren una cámara cenital y los cuatro pasos.

**Antes de confirmar cualquier movimiento**, despeja el área de trabajo y mantén una mano sobre la parada de emergencia. Cuando aparezca `[type yes]`, escribe `yes` tú mismo y pulsa **Enter**.

Los pasos 2 y 3 buscan `5MP USB Camera`. Para otro modelo, busca su número de dispositivo en `/sys/class/video4linux/*/name` y sustituye `N` a continuación por el número de `/dev/videoN`.

```bash
export REBOT_TOP_CAMERA=N
```

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>Comprueba la vista de la cámara</h4>

Comienza con el brazo plegado en la posición cero y la pala vacía. Ejecuta esto en la terminal del brazo.

```bash
python real/goto_pose.py --backend real
```

Escribe `yes` para desplazarte lentamente a la posición de rebote. **No pulses Enter de nuevo todavía.** Mientras el brazo permanece inmóvil, ejecuta esto en una segunda terminal.

```bash
python tools/view_check.py
```

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/check-view-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/check-view-en.png" width="100%" loading="lazy" alt="The arm unfolds from zero and holds the empty paddle still. The D435i should see the full 50 cm column above the paddle." />
</a>

Abre `logs/camera/view_check.png`. Comprueba que toda la columna de 0–50 cm sea visible y que no haya puntos brillantes detrás. Despeja el área y pulsa **Enter en la terminal del brazo** para plegarlo de nuevo a la posición cero.

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>Calibra los parámetros extrínsecos de las cámaras</h4>

Con el brazo plegado y los motores apagados, fija la pelota naranja al centro de la pala con cinta adhesiva. Apaga la lámpara halógena y utiliza iluminación blanca en la habitación. Elige el comando correspondiente a tu pala.

<Tabs defaultValue="no-face-sheet">

<TabItem value="no-face-sheet" label="Sin lámina de superficie">

```bash
python real/calibrate_cams.py
```

</TabItem>

<TabItem value="black-face-sheet" label="Lámina de superficie negra de 0,8 mm">

```bash
python real/calibrate_cams.py --face-layer-mm 0.8
```

</TabItem>

</Tabs>

1. Comprueba que la pelota esté bien sujeta. Escribe `yes` para mover el brazo a la posición de rebote.
2. Haz clic una vez en la pelota en cada imagen de la **fila superior**. Cuando ambas muestren `ONE ball - ok`, pulsa **Enter en la ventana de imagen**. El brazo comienza inmediatamente a desplazarse por unos 20 puntos de calibración. Pulsa `q` para salir antes de confirmar.

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/calibrate-ball-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/calibrate-ball-en.png" width="100%" loading="lazy" alt="Tape the ball in place before startup. Once the arm is in position, click the ball in the upper left D435i image and the upper right overhead image." />
</a>

Continúa solo si la mediana del error de localización con las dos cámaras es inferior a 5 mm y el máximo es inferior a 10 mm. [Guía de calibración de cámaras](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/03_calibration.md)

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h4>Registra muestras de seguimiento de la pelota</h4>

Después de la calibración, espera a que el brazo se pliegue y los motores se apaguen. Retira la pelota y la cinta adhesiva. Vuelve a registrar las muestras si cambia la iluminación o la posición de las cámaras.

```bash
python real/goto_pose.py --backend real --record 25
```

Escribe `yes` y espera a que el brazo nivele la pala. Sigue las tres indicaciones de la terminal del brazo.

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/record-ball-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/record-ball-en.png" width="100%" loading="lazy" alt="Leave the paddle empty for the first Enter press. Keep the ball still at the center for the next two presses. Wait two seconds after recording starts before lifting the ball." />
</a>

1. **Primera indicación.** Deja la pala vacía, sal del campo de visión de ambas cámaras y pulsa **Enter**.
2. **Segunda y tercera indicaciones.** Coloca la pelota en el centro y retira la mano. Cuando la pelota esté inmóvil, pulsa **Enter**. Déjala ahí y pulsa **Enter** de nuevo en la siguiente indicación.
3. Cuando aparezca `【开始】` (inicio), **espera 2 segundos** antes de recoger la pelota. Déjala caer desde unos 30 cm por encima del centro y recógela después de unos cuantos rebotes. Intenta soltarla al menos cinco veces en 25 segundos.

Cuando aparezca la indicación para reintentar, escribe `y` y pulsa **Enter** para volver a registrar las muestras. Para terminar, retira la pelota, despeja el área y pulsa **Enter** sin escribir nada. El brazo vuelve a plegarse a la posición cero.

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">

<h4>Ajusta con precisión la nivelación de la pala</h4>

Sitúate detrás de la base mirando hacia la pala. La dirección hacia delante apunta en sentido opuesto a la base.

```bash
python real/goto_pose.py --backend real --target bounce --level-check
```

1. Escribe `yes` y espera a que termine la nivelación automática. Haz clic en la **terminal del brazo** y coloca suavemente la pelota en el centro.
2. Pulsa la tecla de flecha que corresponda a la dirección en la que rueda la pelota (1° por pulsación). Para ajustes de 0,2°, usa las minúsculas `w` (adelante), `s` (atrás), `a` (izquierda) o `d` (derecha). **No pulses Enter durante el ajuste.**

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/level-paddle-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/level-paddle-en.png" width="100%" loading="lazy" alt="Looking down from behind the base, press w for forward, s for back, a for left or d for right. Each key raises the edge the ball rolls toward." />
</a>

Cuando la pelota permanezca inmóvil, retírala y despeja el área. Pulsa **q** o **Enter** para guardar el resultado. El brazo se pliega inmediatamente. Espera a que se detenga antes de ejecutar el siguiente comando.

```bash
python tools/apply_level_check.py
```

Revisa los valores de compensación antiguos y nuevos de J4 y J6. Si parecen correctos, escribe `yes` cuando aparezca `write it?` para guardarlos.

  </div>
</section>

</div>

## 3. Ejecuta las demostraciones con el robot real

Usa dos terminales. Inicia la cámara antes que el controlador del brazo. Durante los primeros tres segundos del arranque de la cámara, mantén la pala vacía y las manos fuera del campo de visión. En modo sombra, el brazo se mueve lentamente a la posición de espera y permanece allí.

<Tabs defaultValue="balance">

<TabItem value="balance" label="Equilibrio de la pelota">

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h3>Inicia la cámara</h3>

```bash
python tools/d435_ball_tracker.py --udp 127.0.0.1:9870
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h3>Inicia el equilibrio de la pelota</h3>

```bash
python real/balance_ball.py --backend real
```

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/balance-start-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/balance-start-en.png" width="100%" loading="lazy" alt="Keep the white paddle empty until you confirm start balancing. Then place the ball on it or drop it from 10–30 cm above the center." />
</a>

1. Mantén la pala blanca vacía y escribe `yes` cuando se te indique para desplazarte a la posición de recepción. Espera a que la D435i detecte la pala, incluso con `--ball-source wrist`.
2. Cuando aparezca `calibration`, mantén la pala vacía y escribe `yes`. J4 y J6 giran 3° cada uno y regresan; después, el brazo nivela la pala.
3. Cuando aparezca `start balancing?`, escribe `yes` antes de colocar la pelota sobre la pala o dejarla caer desde 10–30 cm por encima del centro.

[Procedimiento de equilibrio con el robot real](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/demo1_ball_balance.md)

  </div>
</section>

</div>

</TabItem>

<TabItem value="bounce" label="Rebote de la pelota">

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h3>Inicia la cámara</h3>

```bash
python tools/ball_stream.py --show
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h3>Ejecuta el modo sombra</h3>

```bash
python real/deploy_bounce.py --backend real --policy deploy/policies/bounce_v10_it7996.npz --no-wrist --mode shadow
```

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/bounce-start-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/bounce-start-en.png" width="100%" loading="lazy" alt="Bounce shadow mode. Keep the paddle empty for 3 seconds. At ball 1, release the ball 15–30 cm above the center." />
</a>

1. Cuando sea seguro, escribe `yes` para mover el brazo a la posición de rebote. En `EMPTY`, mantén la pala vacía y las manos fuera de la vista durante 3 segundos.
2. En `SHADOW mode`, confirma que el brazo permanecerá inmóvil y escribe `yes`. Espera a `ball 1` y luego deja caer la pelota desde 15–30 cm por encima del centro de la pala. Compara los golpes y las alturas máximas registrados con lo que observas.

Una vez superada la comprobación, elimina `--mode shadow`. Para una primera ejecución real, usa `--max-s 60 --episodes 3`. [Rebotes con el robot real y registros](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/demo2_ball_bounce.md)

  </div>
</section>

</div>

</TabItem>

<TabItem value="rally" label="Devolución de globos (en desarrollo)">

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h3>Valida la simulación y la ejecución fantasma</h3>

Vuelve a ejecutar MuJoCo con los parámetros extrínsecos medidos de las cámaras y sigue la guía del proyecto para probar pelotas fantasma. El brazo se mueve durante una ejecución con `--phantom`. Revisa el registro después de cada etapa. Si aparece `WARNING`, detén las pruebas e inspecciona los registros de las articulaciones. [Etapas de validación de la devolución de globos](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/demo3_table_tennis.md)

```bash
python tools/check_return_log.py
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h3>Inicia la cámara</h3>

```bash
python tools/ball_stream.py --show --volume return
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h3>Ejecuta el modo sombra</h3>

```bash
python real/deploy_return.py --backend real --policy deploy/policies/return_lob_v4_explore_it4500.npz --mode shadow
```

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/rally-shadow-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/rally-shadow-en.png" width="100%" loading="lazy" alt="Lob return shadow mode. The empty paddle tilts 30 degrees toward the player. At ball 1, lob the ball from 1.0–1.4 m in front of the base." />
</a>

1. Cuando sea seguro, escribe `yes` para mover el brazo a la posición de espera. En `EMPTY`, mantén la pala vacía y las manos fuera de la vista durante 3 segundos.
2. En `SHADOW`, escribe `yes`. Espera a `ball 1` y luego lanza suavemente la pelota en globo hacia la pala desde una distancia de 1,0–1,4 m delante del brazo. El brazo permanece inmóvil.

Vuelve a revisar el registro después de la ejecución en modo sombra.

  </div>
</section>

</div>

</TabItem>

</Tabs>

Para los rebotes y la devolución de globos, comprueba el estado de `ball_stream.py`. Con una pelota a la vista, la mayoría de los fotogramas deberían detectar exactamente una pelota. El procesamiento debería tardar menos de 11 ms, con unos 10–20 ms desde la exposición hasta el envío. Si el seguimiento pierde la pelota con frecuencia, comprueba la iluminación, la grabación de la pelota y la calibración. Después de un corte de corriente, de mover una cámara o de cambiar la pala, comprueba los desplazamientos de cero, los parámetros extrínsecos de las cámaras y la nivelación correspondientes. [Solución de problemas](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/troubleshooting.md)

## Recursos

| Recurso | Contenido |
| --- | --- |
| [README del proyecto](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/README.md) | Descripción general del proyecto, estructura del repositorio y despliegue |
| [Hardware y montaje](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/01_hardware.md) | Brazo, cámaras, CAN, montaje de la pala, bloqueo de la pinza y propiedades de masa |
| [Visión y filtrado](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/04_vision_and_ekf.md) | Seguimiento estéreo por infrarrojos, triangulación, latencia y filtrado |
| [Políticas entrenadas](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/deploy/policies/README.md) | Modelos de rebote y devolución y formatos de archivo |
| [Notas sobre PPO](https://github.com/Yakamoz-27/rebot-b601-pingpong/tree/main/docs/ppo_notes) | Gradientes de política, estimación de ventajas y derivaciones de PPO (en chino) |
| [Notas de despliegue en el robot real para agentes de programación](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/AGENTS.md) | Pasos de despliegue y reglas para operar el brazo real |

### Estructura del repositorio

| Ruta | Contenido |
| --- | --- |
| `source/rebot_lab/` | Parámetros en `spec.py`, tareas de entrenamiento, recompensas y visión |
| `scripts/` | Punto de entrada de entrenamiento de Isaac Lab `train.py` |
| `real/` | Controladores, scripts de despliegue y calibración de cámaras |
| `tools/`, `tools_docs/` | Herramientas de transmisión de cámaras, calibración, exportación de políticas y recursos multimedia para la documentación |
| `assets/b601_rs/` | Archivos URDF y mallas de entrenamiento |
| `deploy/policies/` | Políticas entrenadas y puntos de control |
| `hardware/` | Scripts CAD, modelos y archivos de impresión |
| `config/calib_example/` | Ejemplos de parámetros extrínsecos de cámaras para la simulación de devolución de globos |
| `docs/` | Documentación del proyecto, imágenes y notas sobre PPO |
| `external/` | Dependencias externas clonadas en el paso 1 |

Después de cambiar la geometría del robot o de la pala en `spec.py`, usa `python3 tools/make_urdf.py --task bounce` para regenerar el URDF de rebote. Para la devolución de globos, ejecuta el mismo script con `--task return` y después con `--task return_v4`. Vuelve a entrenar la política afectada después de reconstruir su URDF.

Este es un proyecto comunitario de Yakamoz-27. El código utiliza [Apache-2.0](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/LICENSE). Los archivos de impresión utilizan [CERN-OHL-W-2.0](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/LICENSE). Las mallas del brazo y los modelos de la base de la pinza proceden de [reBot-DevArm](https://github.com/Seeed-Projects/reBot-DevArm). [Atribución y licencias](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/NOTICE)

## Apéndice: Entrenar una política en Isaac Lab (opcional)

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h3>Configura Isaac Lab</h3>

Usa un entorno independiente de Python 3.12 para cambiar la altura de rebote o entrenar una política de devolución de globos.

```bash
conda create -n env_isaaclab3 python=3.12 -y
conda activate env_isaaclab3
pip install --upgrade pip
pip install "isaacsim[all,extscache]==6.2.0.0" --extra-index-url https://pypi.nvidia.com
pip install -U torch==2.11.0 torchvision==0.26.0 --index-url https://download.pytorch.org/whl/cu130
git clone --branch v3.0.0 --depth 1 https://github.com/isaac-sim/IsaacLab.git ~/IsaacLab3
cd ~/IsaacLab3 && ./isaaclab.sh -i 'rl[rsl-rl],visualizer[kit]' && cd -
```

`il.sh` utiliza `~/miniforge3/envs/env_isaaclab3` y `~/IsaacLab3` de forma predeterminada. Modifícalos con `ISAACLAB_ENV` e `ISAACLAB_DIR` según sea necesario. El primer inicio compila los sombreadores.

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h3>Entrena una política</h3>

```bash
OMNI_KIT_ACCEPT_EULA=YES bash il.sh scripts/train.py --task Rebot-B601-Bounce-v10 --max_iterations 2000
```

Añade al comando de entrenamiento parámetros de sustitución de Hydra como `env.rewards.apex_event.params.target=0.30`. La tarea `Rebot-B601-Return-v4` lee `logs/calib/cams_to_base.json`, así que [calibra las cámaras](#comprueba-la-vista-de-la-cámara-calibra-y-nivela-la-pala) antes del entrenamiento. Incluye `v4` en el nombre del archivo de la política de devolución exportada para que el script de despliegue seleccione las zonas de seguridad correctas. [Entorno de entrenamiento, recompensas y configuración de PPO](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/05_training.md)

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h3>Exporta la política</h3>

Sustituye `RUN_DIR` por el directorio de tu ejecución de entrenamiento para exportar archivos ONNX y NPZ.

```bash
python tools/export_actor.py logs/rsl_rl/rebot_b601_bounce/RUN_DIR/model_1999.pt deploy/policies/my_bounce_v10
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">

<h3>Prueba en MuJoCo</h3>

Vuelve al entorno de Python del paso 1 del tutorial.

```bash
python real/deploy_bounce.py --backend mujoco --policy deploy/policies/my_bounce_v10.npz --yes
```

  </div>
</section>

</div>
