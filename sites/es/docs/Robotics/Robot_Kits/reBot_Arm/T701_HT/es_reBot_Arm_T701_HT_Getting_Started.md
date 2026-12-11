---
title: Guía de inicio rápido de reBot Arm T701 HT
sidebar_label: Quick Start
description: Desembala y monta el reBot Arm T701 HT, instala el SDK en Ubuntu, comprueba la retroalimentación de las articulaciones, establece las posiciones cero y ejecuta las demostraciones.
keywords:
  - reBot
  - T701 HT
  - OpenArm-HT-A1
  - Bimanual Robot
  - Python SDK
slug: /rebot_t701_ht_getting_started
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp
translation:
  skip: [zh-CN]
last_update:
  date: 11/19/2026
  author: liujunjie
createdAt: '2026-11-14'
url: https://wiki.seeedstudio.com/es/rebot_t701_ht_getting_started/
updatedAt: '2026-11-23'
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Guía de inicio rápido de reBot Arm T701 HT

<div align="center">
  <img
    width={800}
    height={586}
    style={{ height: 'auto', aspectRatio: '800 / 586', objectFit: 'contain', backgroundColor: '#000' }}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp"
    alt="reBot Arm T701 HT bimanual robot"
  />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-T701-HT-p-7044.html" target="_blank" rel="noopener noreferrer">
    <span>Consigue uno ahora</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

<GitHubStarButton
  owner="Seeed-Projects"
  repo="reBot-Arm-T701"
  fallbackCount={35}
  ariaLabel="Star reBot Arm T701 on GitHub"
/>

## Introducción al proyecto

El reBot Arm T701 es una plataforma robótica bimanual de código abierto de Seeed Studio para IA física, aprendizaje robótico y recopilación de datos del mundo real. Se basa en el diseño de código abierto del reBot Arm B601 y ofrece a los desarrolladores una única plataforma para recopilar datos y estudiar tareas coordinadas con dos brazos.

- **Configuración bimanual.** Dos brazos de 7 grados de libertad se montan en un único torso. Los motores de bus CAN accionan las articulaciones y cada brazo tiene su propia pinza.
- **Visión y computación en el borde.** La plataforma cuenta con puntos de montaje para cámaras de muñeca RealSense D405, una cámara de cabeza D435i y un módulo de computación NVIDIA Jetson Orin. **La versión Basic no incluye cámaras.**
- **Recursos de código abierto.** Los archivos CAD, la lista de materiales (BOM), las guías de montaje y el software se publican por etapas según la hoja de ruta del proyecto.

## Exención de responsabilidad de seguridad y aviso de riesgos

<div className="rebot-disclaimer-gallery">
  <figure className="rebot-disclaimer-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/Chinese%20version%20statement.png" alt="reBot Arm safety disclaimer and risk notice in Chinese" />
  </figure>
  <figure className="rebot-disclaimer-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/English%20Version%20Statement.png" alt="reBot Arm safety disclaimer and risk notice in English" />
  </figure>
</div>

{/*
## Acerca de la fuente de alimentación

- **PENDIENTE** Añadir el modelo de la fuente de alimentación, la salida nominal, las especificaciones del conector y la disponibilidad.
*/}

## Desembala y monta el robot

Selecciona tu modelo T701 para ver el vídeo de desembalaje y montaje.

<Tabs>
<TabItem value="basic" label="Básico">

<div className="video-container">
  <iframe
    src="https://www.youtube.com/embed/x3CkpDcxyFI"
    title="reBot Arm T701 Basic unboxing and assembly"
    loading="lazy"
    referrerPolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; picture-in-picture"
    allowFullScreen
  />
</div>

</TabItem>

<TabItem value="pro" label="Pro">

<div className="video-container">
  <iframe
    src="https://www.youtube.com/embed/D7Cj482WSlQ"
    title="reBot Arm T701 Pro unboxing and assembly"
    loading="lazy"
    referrerPolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; picture-in-picture"
    allowFullScreen
  />
</div>

</TabItem>
</Tabs>

<div className="rebot-step-flow" role="list">

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

### Comprueba el contenido del paquete

Abre el maletín de transporte y comprueba las piezas y los elementos de fijación del robot con la lista de embalaje.

:::note[La versión Basic no incluye cámaras]
Consulta la lista de embalaje para conocer el contenido de tu envío.
:::

<div align="center">
  <img width={760} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/10-unpacking.webp" alt="Open carrying case showing both arms, the torso column, the covers, and the cameras in the pictured configuration" loading="lazy" />
</div>

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

### Monta ambos brazos en la columna del torso

1. Saca la columna del torso y el brazo derecho. Alinea los cuatro orificios de montaje marcados con círculos rojos en ambas fotos.
2. Fija el brazo derecho a la columna con cuatro de los **tornillos M6** suministrados.

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <figcaption>Orificios de montaje en la columna del torso</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/11-torso-holes.webp" alt="Four mounting holes circled in red on the side of the torso column" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>Orificios correspondientes en la placa de montaje del brazo derecho</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/11-arm-holes.webp" alt="Four mounting holes circled in red on the right arm's metal mounting plate" loading="lazy" />
  </figure>
</div>

Una vez fijado el brazo derecho, comprueba cómo queda colocado contra la columna desde arriba y desde el lateral.

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <figcaption>Brazo derecho montado, vista superior</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/12-arm-mounted-top.webp" alt="Top view of the right arm mounting plate and upper screws" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>Brazo derecho montado, vista lateral</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/12-arm-mounted-side.webp" alt="Side view of the right arm mounting plate and lower screws" loading="lazy" />
  </figure>
</div>

Con la alimentación desconectada, enchufa el **mazo de cables XT30 2+2** que sale del lateral de la columna del torso al conector del brazo derecho que se muestra a continuación. Monta y conecta el brazo izquierdo de la misma manera en el otro lado de la columna.

<div align="center">
  <img width={680} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/13-arm-connector.webp" alt="Routing of the XT30 2+2 cable harness from the torso column to the arm connector" loading="lazy" />
</div>

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

### Instala los soportes de las cámaras (Basic)

<section aria-labelledby="install-d405-wrist-camera-bracket">

#### Instala el soporte de la cámara de muñeca D405 {#install-d405-wrist-camera-bracket}

| Elemento | Cantidad (ambos brazos) | Notas |
| --- | ---: | --- |
| [Soporte de la cámara de muñeca D405 (STEP)](https://github.com/Seeed-Projects/reBot-Arm-T701/blob/main/hardware/reBot_T701/3D_Printed_Parts/Part_01_D405_Wrist_Camera_Bracket.step) | 2 unidades (1 por brazo) | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/camera-bracket-reference.png" width={240} alt="CAD rendering of the gripper-mounted bracket for the D405 wrist camera" /> |
| [Cámara de profundidad RealSense D405](https://www.seeedstudio.com/RealSense-D405-3D-Camera-p-6758.html) | 2 unidades (1 por brazo) | <img src="https://media-cdn.seeedstudio.com/media/catalog/product/1/-/1-100000540-realsense-d405-3d-camera.jpg" width={240} alt="RealSense D405 depth camera" loading="lazy" /> |
| Tornillo M3 × 8 de cabeza cilíndrica con hexágono interior | 4 unidades (2 por brazo) | Fija el soporte impreso al conjunto de la muñeca |
| Tornillo M3 × 6 de cabeza cilíndrica con hexágono interior | 4 unidades (2 por brazo) | Fija la cámara D405 al soporte impreso |

**Pasos de instalación del soporte**

Las fotos muestran un brazo. Repite estos pasos para el otro brazo.

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <figcaption>1. Afloja los tornillos de la cubierta verde de la muñeca de un brazo.</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d405-01-loosen-wrist-cover-screws.jpg" alt="Screws on both sides of the green wrist cover" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>2. Retira la cubierta verde de la muñeca.</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d405-02-remove-wrist-cover.jpg" alt="Wrist assembly with both halves of the green cover removed" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>3. Fija el soporte impreso en 3D al conjunto de la muñeca con dos tornillos M3 × 8 de cabeza cilíndrica con hexágono interior.</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d405-03-secure-wrist-camera-bracket.jpg" alt="White printed bracket mounted to the wrist assembly" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>4. Vuelve a colocar la cubierta verde alrededor del conjunto de la muñeca.</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d405-04-refit-wrist-cover.jpg" alt="Fitting the green cover back around the wrist assembly" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>5. Aprieta los tornillos de la cubierta verde de la muñeca.</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d405-05-tighten-wrist-cover-screws.jpg" alt="Green wrist cover secured with the white bracket protruding from it" loading="lazy" />
  </figure>
</div>

</section>

<section aria-labelledby="install-d435i-head-camera-bracket">

#### Instala el soporte de la cámara de cabeza D435i {#install-d435i-head-camera-bracket}

| Elemento | Cantidad | Notas |
| --- | ---: | --- |
| [Soporte de la cámara de cabeza D435i (STEP)](https://github.com/Seeed-Projects/reBot-Arm-T701/blob/main/hardware/reBot_T701/3D_Printed_Parts/Part_01_D435i_Head_Camera_Bracket.step) | 1 | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d435-bracket-preview.png" width={240} alt="CAD rendering of the D435i head camera bracket" /> |
| [Cámara de profundidad Intel RealSense D435i](https://www.seeedstudio.com/Intel-RealSense-Depth-Camera-D435i-p-4423.html) | 1 | <img src="https://media-cdn.seeedstudio.com/media/catalog/product/i/n/intel_realsense_d435i_34_1_1.jpg" width={240} alt="Intel RealSense D435i depth camera" loading="lazy" /> |
| Tornillo avellanado M3 × 10 | 4 | Fija el soporte impreso a la columna del torso |
| Tornillo avellanado M3 × 8 | 2 | Fija la cámara D435i al soporte impreso |

**Ubicación de montaje del soporte**

Primero fija la cámara D435i al soporte impreso en 3D. Después, fija el conjunto del soporte y la cámara a la parte frontal de la columna del torso en la posición que se muestra a continuación.

<div align="center">
  <img width={420} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d435i-head-camera-bracket-location.jpg" alt="D435i head camera bracket on the front of the torso column" loading="lazy" />
</div>

</section>

</div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">

### Instala las cubiertas de los hombros

1. Encaja las mitades superior e inferior de cada cubierta verde alrededor del hombro.
2. Inserta los **tornillos M3 medianos-cortos** suministrados en las posiciones marcadas con círculos rojos. Usa cuatro tornillos por lado, ocho en total.

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <figcaption>Mitades superior e inferior de una cubierta de hombro</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/13-shoulder-cover-parts.webp" alt="Two green semicircular shoulder cover pieces" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>Cubierta de hombro instalada</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/14-shoulder-cover-fit.webp" alt="Red box marking the position of the assembled green shoulder cover" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>Posiciones de los tornillos de la cubierta del hombro, vista superior</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/15-shoulder-cover-screws-top.webp" alt="Two shoulder cover screws circled in red in the top view" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>Posición del tornillo de la cubierta del hombro, vista lateral</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/15-shoulder-cover-screws-side.webp" alt="Shoulder cover screw circled in red in the side view" loading="lazy" />
  </figure>
</div>

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">5</span>
  <div className="rebot-step-content">

### Instala la cubierta del torso

1. Una vez fijadas ambas cubiertas de los hombros, coloca la cubierta del torso y pasa los cables laterales por las aberturas correspondientes. Si tu robot tiene la cámara **RealSense D435i** que se muestra a continuación, alinéala con la abertura de la cubierta frontal. **La versión Basic no incluye cámaras.**

   <div className="rebot-power-gallery">
     <figure className="rebot-power-gallery-item">
       <figcaption>Abertura para la cámara en la cubierta frontal (la versión Basic no incluye cámaras)</figcaption>
       <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/16-torso-cover-front.webp" alt="Red box marking where the D435i aligns with the opening in the front cover" loading="lazy" />
     </figure>
     <figure className="rebot-power-gallery-item">
       <figcaption>Abertura lateral para cables</figcaption>
       <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/16-torso-cover-cable.webp" alt="Red circle marking the cable cutout on the side of the torso cover" loading="lazy" />
     </figure>
   </div>

2. Fija la cubierta del torso insertando los cuatro **tornillos M3 más largos suministrados** en los orificios marcados con círculos rojos en la parte posterior.

   <div align="center">
     <img width={760} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/17-torso-cover-screws-repaired.webp" alt="Four screw positions circled in red on the rear torso cover" loading="lazy" />
   </div>

  </div>
</div>

</div>

{/* - **TODO** Add instructions for securing the base and installing the grippers separately. */}

## Conecta el robot

:::warning
Desconecta la alimentación antes de realizar el cableado. Antes de encender el robot, asegúrate de que esté bien fijado y mantén despejado todo el rango de movimiento de ambos brazos.
:::

1. Conecta la fuente de alimentación como se muestra a continuación.
2. Pulsa el botón de encendido redondo para encender el robot.
3. Conecta el ordenador al puerto USB-C de la placa principal con un cable de datos USB.

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <figcaption>Conexión de alimentación</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-power-connection.jpg" alt="Power connector and cable at the base of the T701 HT" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>Botón de encendido redondo y puerto USB-C de la placa principal</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-type-c-mainboard.jpg" alt="Round power button next to the mainboard and a USB data cable plugged into the USB-C port" loading="lazy" />
  </figure>
</div>

## Calibra y ejecuta el robot con el SDK T701-HT

<div className="rebot-step-flow" role="list">

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

### Instala el SDK

:::info[Plataformas compatibles con la biblioteca de motores]

El SDK incluye los siguientes paquetes wheel precompilados de `hightorque_robot` en `motor_whl/`.

| Plataforma | Versión de la biblioteca de motores | Versiones de CPython |
| --- | --- | --- |
| Linux x86_64 | 1.2.0 | 3.9, 3.10, 3.11, 3.12 |
| Linux aarch64 (ARM64) | 1.0.0 | 3.9, 3.10, 3.11, 3.12 |

El siguiente ejemplo de instalación utiliza **Ubuntu 22.04 (x86_64) y Python 3.10**. Para otra combinación de la tabla, elige el archivo `.whl` que corresponda a tu arquitectura y versión de Python y, a continuación, ejecuta la comprobación del entorno que se indica más abajo.

:::

Clona el [repositorio del SDK T701-HT](https://github.com/Seeed-Projects/reBot-Arm-T701-SDK) y entra en el directorio raíz del SDK.

```bash
git clone https://github.com/Seeed-Projects/reBot-Arm-T701-SDK.git
cd reBot-Arm-T701-SDK
```

Ejecuta los siguientes comandos del SDK desde este directorio, salvo que se indique lo contrario.

Si no tienes Conda, instala Miniforge.

```bash
wget "https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-$(uname)-$(uname -m).sh"
bash Miniforge3-$(uname)-$(uname -m).sh
```

Sigue las indicaciones para inicializar Conda. Abre una nueva terminal y vuelve al directorio raíz del SDK. Crea el entorno y, a continuación, instala el SDK y sus dependencias.

```bash
conda create -n t701-ht python=3.10 pip
conda activate t701-ht
python -I -m pip install ./motor_whl/hightorque_robot-1.2.0-cp310-cp310-linux_x86_64.whl
python -I -m pip install -r requirements.txt
```

Ejecuta el siguiente comando para comprobar que Python puede importar las dependencias y cargar el modelo URDF. Puedes realizar esta comprobación con el robot desconectado.

```bash
python -I -c "import hightorque_robot, numpy, osqp, pinocchio, scipy, yaml; pinocchio.buildModelFromUrdf('T701-HT_URDF/urdf/T701-HT.urdf'); print('T701-HT environment check passed')"
```

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

### Comprueba la conexión serie

El brazo izquierdo se conecta a CAN1 y el derecho a CAN2. Configura `board_serial` en `T701-HT_robot_param/serial_binding.yaml` del SDK con el número de serie USB de tu placa de comunicación. El SDK utiliza la identidad USB de la placa para encontrar los dispositivos serie actuales al iniciarse.

Ejecuta los siguientes comandos para comprobar la asignación de ambos brazos sin abrir los puertos serie. Para comprobar un solo brazo, proporciona únicamente su archivo YAML.

```bash
ls -l /dev/serial/by-id/
python scripts/t701_ht_can_serial_adapter.py T701-HT_robot_param/T701-HT_left.yaml T701-HT_robot_param/T701-HT_right.yaml
```

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

### Lee el estado de las articulaciones y la pinza

Ejecuta el script e introduce `1` para el brazo izquierdo, `2` para el derecho o `3` para ambos. Confirma que las siete articulaciones y la pinza de cada brazo seleccionado proporcionan datos de estado. Pulsa `Ctrl+C` para salir.

```bash
python scripts/t701_ht_read_state.py
```

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">

### Establece las posiciones cero

<div align="center">
  <img width={520} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-zero-pose.png" alt="T701-HT zero pose" loading="lazy" />
</div>

Inicia el script y selecciona el brazo. Mueve las articulaciones y la pinza a las posiciones cero deseadas y, a continuación, selecciona `3` en el menú de operaciones para sustituir las posiciones cero guardadas del brazo seleccionado por la postura actual. Selecciona `4` para moverlo a la posición cero guardada o `0` para salir.

```bash
python scripts/t701_ht_set_zero.py
```

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">5</span>
  <div className="rebot-step-content">

### Ejecuta las demostraciones

:::warning[Antes de ejecutar las demostraciones]
Verifica las posiciones cero de las articulaciones, retira cualquier carga y despeja el rango de movimiento de los brazos. En la primera ejecución, comienza con un solo brazo. Sujeta el brazo al iniciar y detener la demostración de compensación de gravedad.
:::

Entra en el directorio `scripts`. Después de iniciar una demostración, introduce `1` para el brazo izquierdo, `2` para el derecho o `3` para ambos.

```bash
cd scripts
```

#### Compensación de gravedad

La demostración aplica `0.8 × G(q)` como par de prealimentación MIT para facilitar el movimiento manual del brazo. Las ganancias `Kp` y `Kd` de las articulaciones y el par de la pinza son cero.

```bash
python t701_ht_gravity_compensation.py
```

La demostración aplica los límites de par configurados para las articulaciones. Pulsa `Ctrl+C` para detener los motores.

Para el control de cinco parámetros de un solo motor, la retroalimentación de estado y la parada con retorno a cero, consulta [SDK de control MIT](https://wiki.seeedstudio.com/es/rebot_t701_ht_control_mit/).

Consulta [T701 HT con Pinocchio](https://wiki.seeedstudio.com/es/rebot_t701_ht_pinocchio/) para ver comprobaciones de cinemática directa e inversa, trayectorias cartesianas y ejemplos de control mediante teclado.

Para temas, servicios, acciones de trayectoria, RViz2 y simulación cinemática de ROS 2, consulta [SDK de ROS 2](https://wiki.seeedstudio.com/es/rebot_t701_ht_ros2/). Instala ese SDK por separado siguiendo sus propias instrucciones.

  </div>
</div>

</div>

## Solución de problemas

- **No se encontró ningún puerto serie.** Confirma que el robot esté encendido y que el cable de datos USB esté conectado al puerto USB-C de la placa principal; después, ejecuta `ls -l /dev/serial/by-id/` de nuevo.
- **Falta la interfaz USB correspondiente.** Comprueba que `board_serial` coincida con la placa conectada y que el brazo izquierdo use CAN1 y el derecho use CAN2.
- **Permiso denegado.** En Ubuntu, comprueba que tu usuario tenga acceso de lectura y escritura al dispositivo serie a través del grupo `dialout`.
