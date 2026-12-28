---
description: Esta guía te ayudará a comenzar con el reBot Arm B601-RS, incluidas las opciones de compra, el montaje, la calibración y la configuración del software.
title: Inicio rápido de B601-RS
keywords:
  - reBot
  - B601-DM
  - B601-RS
  - Brazo robótico
  - Robot
  - Lerobot
  - Pinocchio
  - 6 grados de libertad
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp
slug: /rebot_b601_rs_getting_started
translation:
  skip: [zh-CN]
last_update:
  date: 2026-08-17
  author: LiuJunjie
createdAt: '2026-05-26'
updatedAt: '2026-10-30'
url: https://wiki.seeedstudio.com/es/rebot_b601_rs_getting_started/
---

import '/src/css/rebot-wiki-style.css';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';

# Inicio rápido de reBot Arm B601-RS

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp" />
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

<p align="center">
    <a href="./LICENSE">
        <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT" />
    </a>
    <img src="https://img.shields.io/badge/Python-3.10+-blue.svg" alt="Python Version" />
    <img src="https://img.shields.io/badge/Platform-Linux%20%7C%20Ubuntu-orange.svg" alt="Platform" />
    <img src="https://img.shields.io/badge/Framework-Pinocchio-yellow.svg" alt="Pinocchio" />
</p>

<p align="center">
  <strong>Brazo robótico de 6 grados de libertad · Compatibilidad con varios motores · Solucionador cinemático · Planificación de trayectorias · Totalmente de código abierto</strong>
</p>

<div align="center">
  El proyecto reBot Arm es de código abierto y está disponible en [GitHub](https://github.com/Seeed-Projects/reBot-DevArm): ¡visita el repositorio y dale una estrella! El repositorio contiene la lista completa de materiales. Esta guía te ayudará a comenzar con el B601-RS, desde el montaje hasta su funcionamiento.
</div>

<GitHubStarButton owner="Seeed-Projects" repo="reBot-DevArm" />

## Introducción al proyecto

**reBot-DevArm (reBot Arm B601 DM y reBot Arm B601 RS)** es un proyecto de brazo robótico dedicado a reducir las barreras de entrada al aprendizaje de la inteligencia incorporada. Nos centramos en el **«verdadero código abierto»**: no solo el código, sino que publicamos sin reservas todo lo siguiente:

- 🦾 **Brazos robóticos de código abierto con dos versiones de motor**: proporcionamos todos los archivos de código abierto para las versiones con motores RoboStride y Damiao, que tienen la misma apariencia.
- 🛠️ **Planos de hardware**: archivos fuente de las piezas de chapa y de las piezas impresas en 3D.
- 🔩 **BOM (lista de materiales)**: incluye las especificaciones y el enlace de compra de cada tornillo.
- 💻 **Software y algoritmos**: SDK de Python, ROS1/2, Isaac Sim, LeRobot, etc.

## Exención de responsabilidad de seguridad y aviso de riesgos

<div className="rebot-disclaimer-gallery">
  <figure className="rebot-disclaimer-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/Chinese%20version%20statement.png" alt="reBot Arm safety disclaimer and risk notice in Chinese" />
  </figure>
  <figure className="rebot-disclaimer-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/English%20Version%20Statement.png" alt="reBot Arm safety disclaimer and risk notice in English" />
  </figure>
</div>

## Acerca de la fuente de alimentación

1. El brazo robótico no se envía con una fuente de alimentación / no incluye una fuente de alimentación de forma predeterminada. Puedes conectar una batería por tu cuenta o adquirir nuestra [fuente de alimentación MeanWell de 48 V y 12,5 A](https://www.seeedstudio.com/Power-Adapter-Kit-for-reBot-Arm-B601-RS-p-6873.html) de código abierto o en [Amazon](https://www.amazon.com/LRS-600-48-Switching-Upgrade-Version-SE-600-48/dp/B0BV5XFYNS/ref=sr_1_1?crid=2MK5Y1UI66CW9&dib=eyJ2IjoiMSJ9.FAt8rrpVeLIbeU2px5Bpe3WU2xsHpE3Kw1Fc6ZdPBFrIpRsaASOwU1dL9jPUNnpXO5u67hvlSXTsKCXH7jehZ8VWfiSFbcHmsVhJY_ua86iPUltJFeWlT9LIXphFER27jHWGnaJb2NdRIpPBMVdae8qgIllUI1J-Q8pZranpyjkkiJP2RmiEdhUBXTvvH3-vhk8z2uhf7BJrGW7hjRbjyCO7WHwwBQ3tMcnEKwto2doy9qus35djHRzODSFPbMuiA66PdgPuib4VL1aQghehDEiceMIpTUiCHHeRHfpB71M._yrosm8mVfpUq-5PjNTLSaYPgv8Dot6YbQTaGULjlLQ&dib_tag=se&keywords=LRS-600-48&qid=1781762081&s=electronics&sprefix=lrs-600-48%2Celectronics%2C351&sr=1-1). No compres fuentes de alimentación de fabricantes sin marca ni a través de canales poco seguros. La persona asumirá cualquier riesgo o consecuencia que se derive de ello.

Si la tensión de tu hogar es de 220 V, ajusta el selector de tensión situado en el lateral de la fuente de alimentación a 230 V. Si la tensión de tu hogar es de 110 V, ajústalo a 115 V.

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <figcaption>220V</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/230V.jpg" alt="Power supply voltage selector set to 230V" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>110V</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/115V.jpg" alt="Power supply voltage selector set to 115V" />
  </figure>
  <figure className="rebot-power-gallery-item rebot-power-gallery-item--wide">
    <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/0/100054289-gallery-6.jpg" alt="MeanWell power adapter for reBot Arm B601-RS" />
  </figure>
</div>

### Montaje de la fuente de alimentación

Si tienes experiencia en el montaje de fuentes de alimentación, consulta el diseño de la carcasa, las instrucciones y la lista de materiales de la fuente de 48 V del B601-RS en el [repositorio de GitHub](https://github.com/LAN-GER/reBot-DevArm/tree/main/hardware/reBot_B601_RS).

Vídeo de referencia para el montaje:

   <div class="video-container">
     <iframe width="900" height="600" src="https://www.youtube.com/embed/5GitUWT9gx0?si=I_dnd2bSNHbB95BW" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
   </div>

## Guía de montaje

<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">1</span>
<div className="rebot-step-content">
      <h4>Monta el reBot Arm</h4>
      <p className="rebot-step-label">Paso 1</p>

<Tabs>
<TabItem value="unassembled" label="Versión sin montar">

<div class="video-container">
  <iframe width="900" height="600" src="https://www.youtube.com/embed/Bv60NPO0TRo?list=PLpH_4mf13-A38iXew5DxqswGLjPQ0BflR&amp;index=6" title="reBot Arm B601-RS assembly video" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

- Antes del montaje, lee atentamente las siguientes instrucciones. Para garantizar un proceso de montaje sin contratiempos y una experiencia práctica completa, ten paciencia, mantén la concentración y sigue siempre estos puntos clave:
  1. Este kit incluye numerosos tornillos y piezas estructurales, algunos de aspecto similar. Comprueba cuidadosamente las especificaciones de los tornillos y los modelos de las piezas, y confirma la orientación de instalación antes de fijarlos.
  2. El vídeo se grabó a principios de abril. Es posible que posteriormente se realicen pequeños ajustes en las piezas, pero esto no afecta a la calidad del montaje si se sigue el vídeo. Las piezas definitivas serán las que se envíen.
  3. Para facilitar la instalación y extracción de los tornillos, la lista de materiales de código abierto especifica tornillos estándar. Sin embargo, los tornillos suministrados con el kit llevan fijador de roscas aplicado. También puedes utilizar tus propias herramientas preferidas o un destornillador eléctrico (se recomienda encarecidamente tener uno preparado). Si utilizas una herramienta eléctrica, asegúrate de ajustar el par a un nivel bajo o medio (3–6 kgf·cm) para evitar un par excesivo que pueda dañar la cabeza de los tornillos y causar daños irreversibles que impidan desmontar las piezas. Si hay alguna señal de deterioro, sustituye inmediatamente el tornillo o vuelve a alinearlo e inténtalo de nuevo. Los tornillos con fijador de roscas y la cabeza dañada no se pueden retirar con un extractor de tornillos y obligarán a desechar toda la pieza. Por lo tanto, procede con precaución.
  4. Prioriza la seguridad durante el montaje para evitar pellizcos en los dedos o lesiones por aplastamiento. Los niños deben completar este proyecto acompañados por un padre, una madre o un tutor.

</TabItem>
<TabItem value="assembled" label="Versión montada">

Conecta los cables del brazo robótico y, a continuación, utiliza MotorBridge Studio para escribir los parámetros de los motores y establecer la posición cero.

Para este paso, consulta el vídeo de desembalaje e inicio del reBot Arm B601-RS que aparece a continuación.

Conecta el motor 1 y el motor 2 como se muestra a continuación.

<div align="center">
  <img width={400} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS_m1m2_c.jpg" alt="Connect Motor 1 and Motor 2 on the reBot Arm B601-RS" />
</div>

Si planeas utilizar un módulo de descarga, consulta primero las [instrucciones de cableado del módulo de descarga](#módulo-de-descarga). El siguiente diagrama muestra la configuración estándar sin el módulo.

A continuación, conecta el módulo USB a CAN, la placa divisora de alimentación y señal, el cable de alimentación XT30 y el cable XT30 2+2 como se muestra a continuación, y ajusta el interruptor DIP de PCAN a **120R**. Conecta el otro extremo del cable XT30 2+2 al motor 1 y conecta el cable de alimentación a la fuente de alimentación de 48 V.

<div align="center">
  <img width={400} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rs_connecting_cable.jpg" alt="Connect the USB-to-CAN module and power cables to the reBot Arm B601-RS" />
</div>

</TabItem>
</Tabs>

</div>
</section>
</div>

### Instalación de la pinza flexible

<div class="video-container">
<iframe width="900" height="600" src="https://www.youtube.com/embed/y6GfyjJf9cA?si=fbkTdCW3nsamFYbE" title="Flexible gripper installation" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

## Conexión de los brazos

:::warning
**Aviso de seguridad:**
Desconecta la alimentación antes de conectar o desconectar cables JST, XT30 u otros cables. Enciende la alimentación solo después de confirmar que todos los cables están conectados correctamente.
B601 RS y B601 DM tienen un aspecto similar. Asegúrate de distinguirlos.
:::


### Montar y conectar el reBot Arm 102 (brazo líder)

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-dm/02-1-connect-leader-dm-en.webp" />
</div>

<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">1</span>
<div className="rebot-step-content">
      <h4>Montar el reBot Arm 102</h4>
      <p className="rebot-step-label">Paso 1</p>

Usa sargentos de carpintería para fijar el reBot Arm 102 a una mesa plana. Empuja suavemente la base para comprobar que no se mueve.

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">2</span>
<div className="rebot-step-content">
      <h4>Conectar los cables</h4>
      <p className="rebot-step-label">Paso 2</p>

Las conexiones constan de dos rutas:

* **Ruta de señal (brazo -> cable USB-C -> ordenador)**
  1. Prepara un cable USB-C para conectar el brazo al ordenador (**no lo conectes todavía al ordenador; conéctalo cuando llegues a la vinculación del puerto serie y busca dispositivos**).

* **Ruta de alimentación (brazo -> fuente de alimentación de 12 V 2 A -> regleta)**
  1. Conecta el **adaptador de alimentación de 12 V 2 A** al conector de alimentación del brazo.
  2. Conecta el adaptador a la regleta para encender el brazo.



---

</div>
</section>

</div>

### Montar y conectar el B601 RS (brazo seguidor)
<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-rs/02-2-follower-wiring-overview-rs-en.png" />
</div>

<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">4</span>
<div className="rebot-step-content">
      <h4>Montar el B601 RS</h4>
      <p className="rebot-step-label">Paso 4</p>

Usa sargentos en G para fijar el B601 RS a una mesa plana. Gira suavemente el brazo hacia la izquierda y la derecha para comprobar que la base no se mueve.

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">5</span>
<div className="rebot-step-content">
      <h4>Conectar los cables</h4>
      <p className="rebot-step-label">Paso 5</p>

Si vas a instalar un módulo de descarga, consulta [Conectar el módulo de descarga](#módulo-de-descarga) para el cableado del brazo seguidor. Ajusta el interruptor DIP del PCAN en **120R**.

Para el cableado estándar sin módulo de descarga, desconecta la fuente de alimentación y sigue las rutas de señal y alimentación que se indican a continuación.

* **Ruta de señal (brazo -> placa separadora de señal -> USB-CAN -> ordenador)**
  1. Usa un cable XT30 2+2 para conectar la base del brazo al módulo separador de señal.
  2. Corta el cable de 2 pines. Conecta un extremo al módulo separador de señal; conecta el hilo rojo del otro extremo a H en el USB-CAN y el hilo negro a L.
  3. Conecta un extremo del USB-CAN al ordenador mediante el cable de extensión USB (**no lo conectes todavía al ordenador; conéctalo cuando esté lista la vinculación del puerto serie y busca dispositivos**).

* **Ruta de alimentación (brazo -> placa separadora de señal -> fuente de alimentación de 48 V 12,5 A -> toma de corriente)**
  1. Usa un cable XT30 2+2 para conectar la base del brazo al módulo separador de señal.
  2. Usa el cable de alimentación XT30 para conectar el módulo separador de señal a la fuente de alimentación de 48 V 12,5 A.
  3. Conecta la fuente de alimentación a la toma de corriente. Después de comprobar que el brazo está fijado, que los cables están conectados correctamente y que la zona circundante está despejada, enciende la alimentación.

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-rs/02-2-connect-follower-rs-en.webp" />
</div>


---

Ya deberías haber completado la preparación preliminar para el montaje del brazo robótico siguiendo el vídeo. A continuación, presentaremos los pasos para escribir los identificadores de los motores y calibrar el brazo robótico.

Consulta el vídeo y el tutorial escrito. Antes de controlar el brazo robótico, debes restablecer el punto cero de nuevo.

<div class="video-container">
<iframe width="900" height="600" src="https://www.youtube.com/embed/llSa6qn3yrY?si=hMuZKVDY9yqx3qHx" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

</div>
</section>

</div>

### Conectar el módulo de descarga (opcional) {#discharge-module}

Cuando el brazo reduce la velocidad, los motores devuelven energía a la fuente de alimentación. El [módulo de descarga B601-RS](https://www.seeedstudio.com/Rebotic-Bleeder-Module-for-reBot-Arm-B601-RS-p-6987.html) disipa esta energía mediante una resistencia de frenado para reducir el riesgo de una desconexión por sobretensión.

:::warning
Desconecta la alimentación antes de conectar o retirar cualquier cable. Usa una **fuente de alimentación de 48 V y un módulo de descarga de 48 V** para el B601-RS. Las fotos muestran la versión de **24 V** únicamente para identificar los puertos. Nunca conectes el módulo de 24 V a una fuente de alimentación de 48 V.
:::

Desembala el módulo y localiza los terminales de entrada de alimentación (**PWR IN**), salida al brazo (**PWR OUT**) y **CAN IN**. Deja los dos cables blancos de la resistencia de frenado conectados a **R−** y **R+**.

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/ports.webp" alt="Power and signal input, arm output and CAN IN terminals on the discharge module" width={1440} height={1080} loading="lazy" style={{width: "100%", maxWidth: 560, height: "auto"}} />
</div>

Elige un método de cableado. Conecta directamente si tu adaptador PCAN tiene terminales **H** y **L**. Para conservar la placa separadora de señal y alimentación, comprueba que la entrada del módulo esté marcada como **SIG IN** y acepte un conector **XT30 (2+2)**. Necesitarás un cable adicional con conectores rectos en ambos extremos.

<Tabs>

<TabItem value="pcan" label="Directamente a PCAN">

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Insertar los cables CAN</h4>
    <p className="rebot-step-label">Paso 1</p>

Toma los dos cables negros aislados del kit de cables. Afloja los tornillos **H** y **L** de **CAN IN** con un destornillador. Inserta un cable en cada terminal. Etiqueta los extremos libres como H y L para poder distinguirlos.

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/loosen-can.webp" alt="Loosening the CAN IN terminal screws" width={1440} height={1080} loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/can-wires.webp" alt="Black wires inserted into the H and L terminals" width={1440} height={1080} loading="lazy" />
  </figure>
</div>

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>Fijar los cables y conectar el adaptador PCAN</h4>
    <p className="rebot-step-label">Paso 2</p>

Aprieta ambos tornillos y tira suavemente de cada cable para comprobar que está bien sujeto. Conecta los extremos libres al adaptador PCAN, haciendo coincidir **H con H** y **L con L**.

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/secure-can.webp" alt="Tightening the H and L terminal screws" width={1440} height={1080} loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/pcan.webp" alt="Two black signal wires between CAN IN and the PCAN adapter" width={1440} height={1080} loading="lazy" />
  </figure>
</div>

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>Conectar los cables de alimentación y del brazo</h4>
    <p className="rebot-step-label">Paso 3</p>

Con la alimentación aún desconectada, enchufa el cable de alimentación **XT30** en **PWR IN**. Conecta **PWR OUT** al motor 1 en la base del brazo con un cable de alimentación y señal **XT30 (2+2)**.

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/xt30-input.webp" alt="XT30 power plug entering PWR IN" width={1440} height={1080} loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/direct-wiring.webp" alt="Completed direct connections from the PCAN adapter, supply and arm to the module" width={1440} height={1080} loading="lazy" />
  </figure>
</div>

  </div>
</section>
</div>

</TabItem>

<TabItem value="splitter" label="Con placa separadora">

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Preparar dos cables de alimentación y señal</h4>
    <p className="rebot-step-label">Paso 1</p>

Usa dos cables **XT30 (2+2)** con conectores rectos en ambos extremos. Con la alimentación apagada, conecta la fuente de alimentación y el adaptador USB-CAN a la placa como se muestra en las instrucciones de cableado estándar anteriores. Si ya hay un cable que conecta la placa al brazo, desconéctalo del brazo y reutilízalo en el siguiente paso.

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/straight-cables.webp" alt="Two XT30 (2+2) cables with straight connectors at both ends" width={1440} height={1080} loading="lazy" style={{width: "100%", maxWidth: 560, height: "auto"}} />
</div>

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>Conectar la placa a la entrada del módulo</h4>
    <p className="rebot-step-label">Paso 2</p>

Conecta el primer cable desde la salida **XT30 (2+2)** de la placa hasta **PWR IN / SIG IN** del módulo. Este cable transporta tanto la alimentación como las señales CAN. Deja sin usar los terminales de tornillo **CAN IN**.

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/board-input.webp" alt="First cable plugged into PWR IN / SIG IN on the module" width={750} height={563} loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/splitter.webp" alt="Other end of the first cable connected to the splitter board output" width={750} height={563} loading="lazy" />
  </figure>
</div>

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>Conecta la salida del módulo al brazo</h4>
    <p className="rebot-step-label">Paso 3</p>

Conecta el segundo cable desde **PWR OUT** hasta el motor 1 en la base del brazo. Sigue los cables para confirmar el orden **placa distribuidora → módulo de descarga → brazo**.

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/board-wiring.webp" alt="Discharge module wired between the splitter board and the arm base" width={750} height={563} loading="lazy" style={{width: "100%", maxWidth: 560, height: "auto"}} />
</div>

  </div>
</section>
</div>

</TabItem>

</Tabs>

**Antes de encender**, comprueba que la tensión de alimentación sea compatible tanto con el módulo como con el brazo. Verifica las conexiones de entrada y salida y comprueba que todos los conectores y terminales estén bien sujetos. Enciende el sistema solo después de asegurar el brazo y despejar su espacio de trabajo. Deja desconectado el extremo del cable USB que va al ordenador hasta la vinculación del puerto serie.

## Usa MotorBridge para calibrar el brazo y completar la primera puesta en marcha

:::tip

1. Explora nuestra plataforma **MotorBridge**. Esta solución integral es compatible con una gama cada vez mayor de motores, incluidos [Damiao](https://www.seeedstudio.com/DIP-Servo-Motor-24V-120RPM-Brushless-98-9mm-4P-L56-W56-H46mm-p-6660.html), [RobStride](https://www.seeedstudio.com/Robostride-00-Actuator-p-6664.html), [HighTorque](https://www.seeedstudio.com/Hightorque-HTDW-4438-30-NE-Gear-Motor-p-6482.html), [MyActuator](https://www.seeedstudio.com/Myactuator-X4-P36-Planetary-Actuator-p-6469.html), Hexfellow y brazos robóticos como reBot, con actualizaciones continuas. Es fácil de usar para principiantes y ofrece a los desarrolladores un SDK de Python con las mismas funciones que la interfaz web.

2. Las funciones de MotorBridge adaptadas a reBot incluyen calibración del punto cero con un clic, escritura de parámetros, control de motores mediante arrastrar y soltar y visualización integrada del modelo.

3. MotorBridge es compatible con **Windows, Ubuntu y macOS**.

:::

:::tip

1. Las máquinas virtuales no ofrecen suficiente rendimiento para ejecutar la demostración de forma fiable y pueden causar problemas de configuración. Utiliza una máquina física con Ubuntu siempre que sea posible.

   Recomendamos instalar **Ubuntu 24.04 LTS**.

2. (Beta) Puedes pedirle a un agente que inicialice el brazo robótico. Envíale la siguiente instrucción:

```text
Please follow the process in AGENTS.md (https://github.com/Welt-liu/reBot-B601-Agent-Guide/blob/main/en/AGENTS.md) to help the user complete the initialization of a new robotic arm.
```

Si compraste un kit premontado, dile al agente durante el paso de identificación de motores: "Compré un kit premontado. Escanea los motores del 1 al 7 y verifica que estén conectados. No reescribas los identificadores de los motores".

3. El agente escribe los identificadores de los motores mediante comandos de la CLI, mientras que esta wiki utiliza la interfaz web. Ambos métodos funcionan.

:::

### Flujo de configuración del software y calibración

Sigue estos pasos en orden para instalar Miniforge y crear un entorno de Python aislado para el desarrollo con reBot.

<div className="rebot-step-flow">
<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">1</span>
<div className="rebot-step-content">
      <h4>Instala Miniforge</h4>
      <p className="rebot-step-label">Paso 1</p>

Descarga e instala Miniforge para tu sistema operativo:

<Tabs>
<TabItem value="Ubuntu" label="Ubuntu\Jetson\Raspberry Pi">

```bash
wget "https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-$(uname)-$(uname -m).sh"
bash Miniforge3-$(uname)-$(uname -m).sh
```

Durante la instalación, pulsa <kbd>Intro</kbd> para continuar, introduce `yes` para aceptar los términos e introduce `yes` cuando se te pregunte si deseas inicializar Conda.

Reinicia la terminal y verifica la instalación con `conda --version`.

:::tip Si no se encuentra `conda`
Carga Miniforge e inicializa Bash:

```bash
source ~/miniforge3/etc/profile.d/conda.sh
conda init bash
```

:::

</TabItem>
<TabItem value="macOS" label="macOS">

```bash
curl -L -O "https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-MacOSX-$(uname -m).sh"
bash Miniforge3-MacOSX-$(uname -m).sh
```

Durante la instalación, pulsa <kbd>Intro</kbd> para continuar, introduce `yes` para aceptar los términos e introduce `yes` cuando se te pregunte si deseas inicializar Conda.

Reinicia la terminal y verifica la instalación con `conda --version`.

:::tip Si no se encuentra `conda`
Carga Miniforge e inicializa Zsh, el intérprete de comandos predeterminado en las versiones actuales de macOS:

```bash
source ~/miniforge3/etc/profile.d/conda.sh
conda init zsh
```

:::

</TabItem>
<TabItem value="windows" label="Windows">

Abre la [página de versiones de Miniforge](https://github.com/conda-forge/miniforge/releases), busca la versión más reciente de `Miniforge3-Windows-x86_64.exe` y descárgala.

:::tip Inicializa Conda para tu terminal
**Usuarios de Git Bash:** Si no se encuentra `conda`, carga Conda primero:

```bash
# Temporary: replace <install_path> with the actual path
source <install_path>/etc/profile.d/conda.sh

# Permanent: add it to bashrc once
echo 'source <install_path>/etc/profile.d/conda.sh' >> ~/.bashrc
source ~/.bashrc
```

Para PowerShell, inicializa Conda con:

```bash
conda init powershell
```

:::

</TabItem>
</Tabs>

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">2</span>
<div className="rebot-step-content">
      <h4>Desactiva la activación automática del entorno base (opcional)</h4>
      <p className="rebot-step-label">Paso 2</p>

Después de que Miniforge inicialice Conda, cada nueva terminal activa automáticamente el entorno `(base)`. Si prefieres iniciar en el entorno del sistema, desactiva la activación automática del entorno base:

```bash
conda config --set auto_activate_base false
```

**Verificación:** Cierra la terminal actual y abre una nueva. El prefijo `(base)` ya no debería aparecer. Activa manualmente el entorno de reBot cuando lo necesites con `conda activate rebot`.

**Restablecer la configuración predeterminada:** Ejecuta `conda config --set auto_activate_base true` para volver a activar automáticamente el entorno base.

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">3</span>
<div className="rebot-step-content">
      <h4>Crea el entorno de Python</h4>
      <p className="rebot-step-label">Paso 3</p>

Crea el entorno de Python 3.12:

```bash
conda create -y -n rebot python=3.12
```

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">4</span>
<div className="rebot-step-content">
      <h4>Activa el entorno</h4>
      <p className="rebot-step-label">Paso 4</p>

Ejecuta este comando cada vez que abras una nueva terminal para reBot:

```bash
conda activate rebot
```

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">5</span>
<div className="rebot-step-content">
      <h4>Instala Motorbridge</h4>
      <p className="rebot-step-label">Paso 5</p>

Después de activar el entorno virtual de reBot, ejecuta el siguiente comando para instalar motorbridge:

:::tip Nota para usuarios de macOS
Si experimentas una baja tasa de fotogramas durante la teleoperación en macOS, puede deberse a una versión obsoleta del controlador WCH CH34x. En **macOS 10.14 y versiones posteriores**, el sistema incluye el controlador integrado `AppleUSBCHC0M`. Puedes desinstalar el controlador antiguo y cambiar al controlador integrado de macOS, lo que debería mejorar la tasa de fotogramas.
:::

```bash
pip install motorbridge
```

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">6</span>
<div className="rebot-step-content">
      <h4>Configura PCAN-USB</h4>
      <p className="rebot-step-label">Paso 6</p>

Configura el dispositivo PCAN-USB para que funcione en el bus CAN a 1 Mbps y permita la comunicación con el brazo robótico.

<Tabs>
<TabItem value="Ubuntu" label="Ubuntu\Raspberry Pi">

```bash
# The kit includes PCAN-USB, which should normally show up as can0 or can1
sudo modprobe peak_usb
ip -br link

# If can0 appears, set the bitrate
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can0 up
```

:::tip Atención
Si el dispositivo PCAN tiene un firmware incorrecto después de instalar el controlador, despliega la sección siguiente, descarga el firmware de PCAN y sigue los pasos de recuperación.
:::

<details className="rebot-demo-details">
<summary>Descarga del firmware de PCAN y pasos para reparar el controlador - Ubuntu</summary>

Los usuarios de Ubuntu deben consultar esta guía

1.> 📦 [Haz clic para descargar USB2CAN.zip](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/USB2CAN.zip)

2.Cambia USB2CAN al modo BOOT

3.Extrae USB2CAN.zip del paso 1 y coloca flash_pcan_ubuntu.sh y pcan_canable_hw.bin (del interior de USB2CAN.zip) en el mismo directorio

[Haz clic para descargar flash_pcan_ubuntu.sh](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/flash_pcan_ubuntu.sh)

Si transfieres los archivos desde otro ordenador (por ejemplo, mediante scp):

```text
scp flash_pcan_ubuntu.sh pcan_canable_hw.bin seeed@your_Ubuntu_IP:~/Downloads/
```

O simplemente cópialo en una memoria USB y conéctala al equipo Ubuntu; siempre que los archivos estén en ~/Downloads, el directorio actual o /tmp, el script los encontrará automáticamente.

4.Ejecuta:

```text
bash flash_pcan_ubuntu.sh
```

Introduce tu contraseña y espera a que finalice

Una vez finalizado, vuelve a seleccionar "120R"

Desconecta y vuelve a conectar el USB.

</details>

</TabItem>

<TabItem value="Jetson" label="Jetson">

Descarga el archivo: [peak-linux-driver-9.2.0.tar.gz](https://www.peak-system.com/quick/PCAN-Linux-Driver?_gl=1*1shem7p*_up*MQ..*_gs*MQ..&gclid=CjwKCAjwj7HTBhBiEiwA8s35OkNgKcwSr95URUncy5ADLlO-AjdZSFxtqTgof7UY2-LgkXWyoHMX3RoC0i4QAvD_BwE&gbraid=0AAAAAD_YjBa3gnuD4t8dG6dxnFEdZOcTz)

- Elimina brltty
En Jetson, brltty puede ocupar el puerto serie USB utilizado por el dispositivo líder. Elimínalo primero:

```bash
sudo apt remove -y brltty
```

- Instala las dependencias

```bash
sudo apt update
sudo apt install -y \
    build-essential \
    gcc \
    g++ \
    make \
    libpopt-dev \
    can-utils \
    ethtool
```

Comprueba que existe el directorio de cabeceras del kernel actual:

```bash
ls -l /lib/modules/$(uname -r)/build
```

- Compila el controlador PEAK SocketCAN
Descarga y extrae PEAK Linux Driver 9.2.0 y, a continuación, accede al directorio de código fuente:

```bash
tar -xvf peak-linux-driver-9.2.0.tar.gz
cd ~/peak-linux-driver-9.2.0
```

Elimina los archivos generados por compilaciones anteriores:

```bash
make clean
```

Compila en modo netdev:

```bash
make netdev
```

El modo netdev registra PCAN-USB como una interfaz de red SocketCAN de Linux.
**No** uses `make` sin opciones. `make` sin opciones compila en modo chardev, mientras que LeRobot y motorbridge-cli dependen de interfaces SocketCAN.

- Instala y carga el controlador
Instala el controlador:

```bash
sudo make install
sudo depmod -a
```

Carga el módulo pcan del kernel:

```bash
sudo modprobe pcan
```

Activa la carga automática al arrancar:

```bash
echo pcan | sudo tee /etc/modules-load.d/pcan.conf
```

Confirma que el controlador está cargado:

```bash
ip -br link | grep can
```

Salida esperada:

```
can0             DOWN           <NOARP,ECHO>
can1             DOWN           <NOARP,ECHO>
.....
```

- Identifica qué interfaz PCAN corresponde a tu brazo robótico

```bash
for i in /sys/class/net/can*; do [ "$(basename "$(readlink -f "$i/device/driver" 2>/dev/null)")" = "pcan" ] && basename "$i"; done
```

Las interfaces enumeradas aquí son dispositivos PEAK PCAN-USB, por ejemplo:

```
can2
```

- Haz persistente el comando `pcan_refresh`
Las variables de entorno de Linux no se conservan tras reiniciar y la numeración de las interfaces PCAN puede cambiar. Una opción más fiable es definir permanentemente una función de actualización y ejecutarla después de abrir una terminal.

Añade la función a `~/.bashrc`:

```bash
grep -q '^pcan_refresh()' ~/.bashrc || cat >> ~/.bashrc <<'EOF'

pcan_refresh() {
    local iface
    iface=$(sudo setup-pcan-if) || return 1
    export PCAN_IF="$iface"
    echo "PCAN_IF=$PCAN_IF"
}
EOF
```

```bash
source ~/.bashrc
```

Ejecuta esto después de reiniciar o de volver a conectar PCAN-USB:

```bash
pcan_refresh
```

Si se ejecuta correctamente, muestra:

```
PCAN_IF=can1
```

Usa `$PCAN_IF` en todos los comandos posteriores en lugar de especificar `can1` o `can2` directamente.

```bash
sudo modprobe peak_usb
ip -br link

# If $PCAN_IF appears, set the bitrate
sudo ip link set $PCAN_IF down 2>/dev/null
sudo ip link set $PCAN_IF type can bitrate 1000000 restart-ms 100
sudo ip link set $PCAN_IF up
```

</TabItem>
<TabItem value="macos" label="macOS">

Si no se puede cargar `libPCBUSB.dylib`, instala primero PCBUSB:

```zsh
curl -L -o macOS_Library_for_PCANUSB_v0.13.tar.gz \
  https://raw.githubusercontent.com/tianrking/motorbridge/main/third_party/pcan/macos/macOS_Library_for_PCANUSB_v0.13.tar.gz
tar -xzf macOS_Library_for_PCANUSB_v0.13.tar.gz
cd PCBUSB
sudo ./install.sh
```

`install.sh` solo crea `libPCBUSB.dylib`. El cargador nativo de motorbridge usa `dlopen` con el nombre simple `PCBUSB`, por lo que debes añadir este enlace simbólico. Sin él, la conexión del brazo falla con `load PCBUSB failed`, incluso si una comprobación de `libPCBUSB.dylib` con ctypes se realiza correctamente:

```zsh
sudo ln -sf /usr/local/lib/libPCBUSB.dylib /usr/local/lib/PCBUSB
```

Configura `DYLD_FALLBACK_LIBRARY_PATH` para que motorbridge-gateway pueda encontrar PCBUSB durante la ejecución. Prefiere FALLBACK a `DYLD_LIBRARY_PATH`: esta última anula el orden de búsqueda predeterminado de dyld para todo el proceso y puede afectar a otros programas. Crea un script de activación en el entorno conda para que se aplique automáticamente cada vez que ejecutes `conda activate rebot`:

```bash
mkdir -p "$CONDA_PREFIX/etc/conda/activate.d"
cat > "$CONDA_PREFIX/etc/conda/activate.d/env_vars.sh" << 'EOF'
export DYLD_FALLBACK_LIBRARY_PATH="/usr/local/lib${DYLD_FALLBACK_LIBRARY_PATH:+:$DYLD_FALLBACK_LIBRARY_PATH}"
EOF

echo $DYLD_FALLBACK_LIBRARY_PATH
```

Opcional, sin sudo (equipos compartidos): instala en `~/.local/lib`. Si tienes el árbol de código fuente de motorbridge:

```bash
./scripts/setup_pcbusb_macos.sh --user-local
ln -sf "$HOME/.local/lib/libPCBUSB.dylib" "$HOME/.local/lib/PCBUSB"
```

Configura el script de activación de conda para que apunte a `$HOME/.local/lib` en lugar de `/usr/local/lib`.

Comprueba si está listo. Conecta primero el adaptador PCAN. `ctypes.CDLL('libPCBUSB.dylib')` no es una comprobación válida en tiempo de ejecución: motorbridge nunca carga ese nombre.

```zsh
# Check Python package and CLI are ready
python3 -c "import motorbridge; print('motorbridge OK')"
motorbridge-cli --help

# Native loader dlopens the bare name PCBUSB
python3 -c "import ctypes; ctypes.CDLL('PCBUSB'); print('PCBUSB load OK')"

# Real runtime check (can0 maps to PCAN_USBBUS1 on macOS)
motorbridge-cli scan --vendor robstride --channel can0 --start-id 1 --end-id 7 --timeout-ms 300
```

:::tip Atención
Si el dispositivo PCAN tiene un firmware incorrecto después de instalar el controlador, despliega la sección siguiente, descarga el firmware de PCAN y sigue los pasos de recuperación.
:::

<details className="rebot-demo-details">
<summary>Descarga del firmware de PCAN y pasos para reparar el controlador - macOS</summary>

Los usuarios de Mac pueden consultar esta guía

1.> 📦 [Haz clic para descargar USB2CAN.zip](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/USB2CAN.zip)

2.Cambia USB2CAN a BOOT

3.Extrae USB2CAN.zip del paso 1 y coloca flash_pcan_mac.sh y pcan_canable_hw.bin (del interior de USB2CAN.zip) en el mismo directorio

[Haz clic para descargar flash_pcan_mac.sh](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/flash_pcan_mac.sh)

Si los transfieres desde otro equipo (por ejemplo, mediante scp):

```text
scp flash_pcan_mac.sh pcan_canable_hw.bin seeed@your_MAC_IP:~/Downloads/
```

O simplemente cópialos en una memoria USB y conéctala al Mac; siempre que los archivos estén en ~/Downloads, el directorio actual o /tmp, el script los encontrará automáticamente.

4.Ejecuta:

```text
bash /Users/"your_username"/Downloads/flash_pcan_mac.sh "/Users/"your_username"/Downloads/pcan_canable_hw.bin"
```

El comando anterior presupone que los archivos están en la ruta de descargas del Mac; ajústalo según la ruta real

Introduce tu contraseña y espera a que finalice

Una vez finalizado, vuelve a seleccionar "120R"

Desconecta y vuelve a conectar el USB.

</details>

</TabItem>
<TabItem value="windows" label="Windows">

Descarga [PEAK-System_Driver-Setup.zip](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/PEAK-System_Driver-Setup.zip) e instala el controlador PCAN-USB.

:::tip Atención
Si **PCAN-USB** no se detecta en Device Manager después de instalar el controlador, despliega la sección siguiente, descarga el firmware de PCAN y sigue los pasos de recuperación.
:::

<details className="rebot-demo-details">

<summary>Descarga del firmware de PCAN y pasos para reparar el controlador - Windows</summary>

Si PCAN-USB sigue sin funcionar después de instalar el controlador y Device Manager no muestra el dispositivo **PCAN-USB** ilustrado a continuación, descarga el paquete de firmware de PCAN y sigue estos pasos para instalar el controlador DFU y volver a flashear el firmware.

![PCAN-USB detectado en Device Manager](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/01-pcan-usb-device.png)

> 📦 [Descargar USB2CAN.zip](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/USB2CAN.zip)

### Instala el controlador DFU

1. Extrae el paquete descargado. Contiene las carpetas `Dfu tool` y `pcan`.

![Carpetas Dfu tool y pcan extraídas del paquete](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/02-extracted-folders.png)

2. Abre la carpeta `Dfu tool` y ejecuta el instalador `.exe`. Después de la instalación, anota la ruta de instalación del controlador, por ejemplo:

```text
C:\Program Files (x86)\STMicroelectronics\Software\DfuSe v3.0.6\Bin\Driver
```

![Instalador de DfuSe y ruta de instalación del controlador](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/03-dfuse-install-location.png)

3. Coloca el interruptor DIP del módulo USB2CAN en **BOOT** y, a continuación, conecta el módulo al equipo.

![Coloca el interruptor DIP de USB2CAN en BOOT](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/04-usb2can-boot-switch.jpg)

4. Abre **Device Manager**, localiza **Other devices → STM32 BOOTLOADER**, haz clic derecho sobre él, selecciona **Update driver** y, a continuación, selecciona **Browse my computer for drivers**.

![STM32 BOOTLOADER en Device Manager](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/05-stm32-bootloader.png)

![Selecciona Browse my computer for drivers](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/06-update-driver.png)

5. Pega la ruta del controlador DfuSeDemo anotada anteriormente en el campo de ubicación, selecciona **Include subfolders** y haz clic en **Next**.

![Introduce la ruta del controlador DfuSeDemo y selecciona Include subfolders](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/07-driver-path.png)

6. Desconecta y vuelve a conectar el módulo USB2CAN. Si ahora se identifica como **STM Device in DFU Mode**, la actualización del controlador se ha realizado correctamente.

7. Abre **DfuSeDemo** y confirma que detecta correctamente el módulo USB2CAN.

![DfuSeDemo detecta correctamente el módulo USB2CAN](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/08-dfuse-detects-usb2can.png)

### Flashear el firmware PCAN

1. En DfuSeDemo, haz clic en **Upgrade or Verify Action → Choose...** y selecciona el firmware de la carpeta `pcan` extraída.
2. Haz clic en **Upgrade**, haz clic en **Yes** en el cuadro de confirmación y espera a que termine el proceso de flasheo del firmware. Después puedes cerrar DfuSeDemo.

![Selecciona el firmware PCAN y haz clic en Upgrade en DfuSeDemo](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/09-select-pcan-firmware.png)

![Actualización del firmware completada](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/10-firmware-upgrade-complete.png)

### Restaurar y verificar el dispositivo

Desconecta el módulo USB2CAN, coloca el interruptor DIP en **120R** y vuelve a conectarlo al ordenador. Abre el Administrador de dispositivos. Si el dispositivo se identifica como **PCAN-USB**, el problema se ha resuelto y puedes continuar con esta guía.

![PCAN-USB detectado correctamente en el Administrador de dispositivos](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/11-pcan-usb-recognized.png)

</details>

</TabItem>

</Tabs>
<!-- ### 3. Escribir los ID de los motores

:::tip Si utilizas un kit premontado, omite este paso
:::

Utiliza un destornillador para desconectar todos los cables de los motores y, a continuación, conecta un solo motor al módulo USB a CAN.

Ejecuta el siguiente comando para comprobar si se detecta el motor. El ID de fábrica puede ser 127.

```bash
motorbridge-cli scan --vendor robstride --channel can0 --start-id 126 --end-id 127 --timeout-ms 300
```

Después de confirmar el ID actual del motor, ejecuta el comando de modificación (nota: no conectes varios motores al mismo tiempo, ya que esto sobrescribirá los ID de todos ellos):

```bash
# Example: Change ID 127 to 5
motorbridge-cli id-set --vendor robstride --channel can0 --motor-id 127 --new-motor-id 5
```

Repite los pasos anteriores hasta que se hayan escrito correctamente todos los ID de los motores. Después, conecta todos los cables de los motores y ejecuta el siguiente comando para realizar una comprobación final. Si se detectan 7 motores, has terminado.

```bash
motorbridge-cli scan --vendor robstride --channel can0 --start-id 1 --end-id 7 --timeout-ms 300
``` -->


</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">7</span>
<div className="rebot-step-content">
      <h4>Escribir los puntos cero y realizar la depuración con MotorBridge Gateway</h4>
      <p className="rebot-step-label">Paso 7</p>

#### Antes de restablecer los motores

Antes de configurar los parámetros de los motores, ten en cuenta los siguientes preparativos y normas de seguridad:

- Prepara 2 abrazaderas de sujeción (de tamaño ≥3 pulgadas) y una fuente de alimentación conmutada de 48 V con salida XT30 (elige una marca de confianza; no utilices fuentes de alimentación de baja calidad).
- Durante la depuración y el funcionamiento, mantén una distancia de seguridad de al menos 1 metro.
- No conectes ni desconectes los motores en caliente; desconecta la fuente de alimentación antes de conectar o desconectar el conector XT30 2+2.
- No sobrecargues los motores ni excedas su velocidad máxima; comprueba el cableado y las fijaciones antes de la puesta en marcha; no los utilices en entornos húmedos, con altas temperaturas o con polvo.
- Configura parámetros de programa adecuados y una función de parada de emergencia para evitar movimientos descontrolados del equipo.
- **Sigue estrictamente las normas anteriores. El vendedor no se hace responsable de los riesgos y las pérdidas causados por operaciones que incumplan las normas o por errores humanos.**


#### Escritura de puntos cero y depuración mediante la interfaz web

Abre la dirección [motorbridge-studio](https://motorbridge.github.io/motorbridge-studio/) en tu navegador, haz clic en la opción Help, copia el comando correspondiente a tu sistema operativo y placa controladora, verifica la dirección IP y el número de puerto y, a continuación, pulsa Intro en la terminal para ejecutarlo.


```bash
motorbridge-gateway --bind 127.0.0.1:9002  
```

macOS:

```bash
motorbridge-gateway --bind 127.0.0.1:9002 
```

o

```bash
DYLD_FALLBACK_LIBRARY_PATH=/usr/local/lib motorbridge-gateway --bind 127.0.0.1:9002 
```

#### Inicializar los parámetros de control de los motores RS

:::warning Completa la inicialización de los parámetros antes del primer uso

La mayoría de los ejemplos de reBot Arm B601-RS funcionan en modo MIT. El modo nativo Position (`pos_vel`) utiliza directamente la ganancia del lazo de posición `loc_kp` y la velocidad máxima `vel_max`. Su comportamiento de movimiento también se ve afectado por la ganancia del lazo de velocidad `spd_kp` y el parámetro de aceleración `acc_rad`. Si no se han inicializado los parámetros recomendados para B601-RS, o si los parámetros guardados en cada articulación no son coherentes, el modo Position puede presentar anomalías en la respuesta, la velocidad o el comportamiento de aceleración y desaceleración.

Primero selecciona `rebot-arm-robstride` en **Robot Model** en [MotorBridge Studio](https://motorbridge.github.io/motorbridge-studio/), realiza un escaneo y confirma que las articulaciones 1-7 estén todas conectadas, y completa la calibración del punto cero del brazo robótico descrita anteriormente. Después, sigue estos pasos:

1. Haz clic en **Read Parameters** para leer los parámetros guardados actualmente en todas las articulaciones conectadas. Esta operación solo lee datos y no modifica los motores. Espera hasta que la página indique que los parámetros de control se han leído correctamente y conserva los valores actuales como registro.
2. Haz clic en **Apply Default Template** y confirma que la página indique que la plantilla de parámetros predeterminados de reBot Arm RobStride se ha aplicado a las articulaciones 1-7. Esta operación solo carga los valores recomendados en la página; todavía no los escribe en los motores.

<div align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/en_b601_rs_motorbridge_read_params.png" alt="Read the B601-RS motor parameters and apply the default template" />
</div>

3. Haz clic en **Write Parameters**. Confirma que el brazo robótico esté apoyado de forma segura y que no haya personas ni obstáculos cerca; después, confirma la operación de escritura en el cuadro de diálogo. No desconectes la alimentación ni conectes o desconectes los cables de los motores mientras se escriben los parámetros.

<div align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/en_b601_rs_motorbridge_write_params.png" alt="Confirm writing the B601-RS motor parameters" />
</div>

4. Una vez completada la escritura, MotorBridge Studio vuelve a leer automáticamente los parámetros. La inicialización se habrá realizado correctamente cuando la página indique que la verificación de lectura posterior a la escritura coincide.

:::

</div>
</section>
</div>

</div>
