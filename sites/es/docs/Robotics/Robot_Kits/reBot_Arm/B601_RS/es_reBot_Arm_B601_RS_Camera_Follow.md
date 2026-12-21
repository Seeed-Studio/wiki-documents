---
title: Seguimiento de la palma con la cámara de muñeca de reBot-RS
description: Utiliza una cámara de profundidad montada en la muñeca para seguir una mano y controlar la pinza del reBot Arm B601-RS con un gesto de pellizco.
slug: /rebot_arm_b601_rs_camera_follow
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp
keywords:
  - reBot Arm
  - B601-RS
  - seguimiento de manos
  - cámara de profundidad
  - servocontrol visual
createdAt: '2026-11-16'
url: https://wiki.seeedstudio.com/es/rebot_arm_b601_rs_camera_follow/
updatedAt: '2026-11-16'
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';

export const CompactPurchaseLink = ({href, children, ...props}) => (
  <span className="rebot-buy-button-group" style={{margin: '0 auto'}}>
    <span className="rebot-buy-button-glow" aria-hidden="true" />
    <a className="rebot-buy-button" href={href} target="_blank" rel="noopener noreferrer"
      style={{minHeight: '2rem', padding: '0.3rem 0.65rem', gap: '0.3rem', fontSize: '0.875rem'}} {...props}>
      <span>{children}</span>
      <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" fill="none">
        <path className="rebot-buy-button-arrow-line" d="M0 5h7" />
        <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4" />
      </svg>
    </a>
  </span>
)

# Seguimiento de la palma con la cámara de muñeca de reBot-RS

<div align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp" alt="reBot Arm B601-RS robotic arm" />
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
  <img src="https://img.shields.io/badge/Python-3.10-blue.svg" alt="Reference environment: Python 3.10" />
  <img src="https://img.shields.io/badge/Platform-Linux-orange.svg" alt="Platform: Linux" />
  <img src="https://img.shields.io/badge/Camera-RGB--D-green.svg" alt="Camera: RGB-D depth camera" />
  <img src="https://img.shields.io/badge/Tracking-MediaPipe-yellow.svg" alt="Hand detection: MediaPipe" />
</p>

<p align="center">
  <strong>Detección de profundidad desde la muñeca · Seguimiento de la palma · Agarre mediante pellizco · Vista previa web local</strong>
</p>

Este tutorial explica cómo ejecutar [reBot RS Camera Follow](https://github.com/Yang-Ci/reBot_RS_Camera-Follow). Una cámara de profundidad montada en la muñeca captura imágenes de color y profundidad, mientras que el programa detecta la palma y calcula comandos de seguimiento para el brazo. También puedes controlar la pinza juntando el pulgar y el índice y utilizar una página web local para ver la cámara, el estado de las articulaciones y el modelo del robot.

El proyecto combina puntos de referencia de la mano con datos de profundidad alineados para estimar la posición tridimensional de la palma. Filtra el objetivo, transforma las coordenadas y calcula comandos para las articulaciones mediante la cinemática del robot. La página web muestra una vista previa de los datos y gestiona el proceso de control. Los valores de las articulaciones pueden proceder de la retroalimentación, los comandos o una estimación del modelo; comprueba la etiqueta de la fuente de datos en la página.

<GitHubStarButton
  owner="Yang-Ci"
  repo="reBot_RS_Camera-Follow"
  ariaLabel="Star reBot_RS_Camera-Follow on GitHub"
/>

:::warning Seguridad del robot real
La inicialización activa los motores y mueve el brazo a la posición inicial; al salir, el brazo también vuelve a la posición cero. Despeja toda el área de movimiento, fija el brazo, comprueba la alimentación, CAN y la trayectoria hasta la posición inicial, y asegúrate de que la parada de emergencia física esté disponible. Comienza a baja velocidad y dentro de un rango reducido cuando ejecutes el sistema por primera vez o después de cambiar el hardware. Las protecciones de software y la visualización web no pueden sustituir la detección de colisiones ni una parada de emergencia física.
:::

## Arquitectura y enfoque del sistema

### Arquitectura del sistema

<p align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/camera_follow/system-architecture-en-dark.png" alt="System architecture: a wrist camera sends frames to a Linux host, which controls the arm over CAN and receives joint feedback; a local web page displays status." />
</p>

La cámara de muñeca proporciona fotogramas de color y profundidad al equipo anfitrión, que controla el brazo mediante CAN y recibe información de las articulaciones. La página web local gestiona el controlador y muestra la vista previa y el estado.

El hilo de visión captura fotogramas de la cámara y detecta la mano. El hilo de servocontrol lee el objetivo más reciente y utiliza el modelo del robot y la pose de la cámara para calcular comandos para las articulaciones. La página web inicia y gestiona el controlador mediante un servicio local y recibe información de estado; no se conecta directamente a CAN. La pantalla puede mostrar datos reales de retroalimentación, comandos o estimaciones; comprueba la etiqueta de la fuente de datos.

### Seguimiento de la palma y control de la pinza

<p align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/camera_follow/following-workflow-en-dark.png" alt="Palm following detects the 3D palm, generates a target, and moves the arm. Pinch control detects fingertips, calculates pinch distance, and commands the gripper." />
</p>

El seguimiento de la palma detecta la palma en 3D, calcula un objetivo de seguimiento y mueve el brazo. El control de la pinza utiliza las posiciones de las yemas de los dedos y la distancia entre ellas para generar un comando de apertura.

Como la cámara está montada en la muñeca, el controlador debe transformar las coordenadas de la cámara en coordenadas del robot. Si se pierde la detección de la palma brevemente, el programa puede extrapolar su posición durante un tiempo limitado; si la pérdida se prolonga, mantiene la posición. El movimiento puede reanudarse cuando se detecta de nuevo la mano. El control mediante pellizco comparte el resultado de la detección de la mano con el seguimiento, y la página web también permite mantener la pinza en su posición actual.

## Requisitos previos

- Un reBot Arm B601-RS configurado, su fuente de alimentación y una interfaz CAN operativa. Consulta primero la [guía de inicio rápido de reBot-RS](https://wiki.seeedstudio.com/es/rebot_b601_rs_getting_started/).
- Un ordenador con Linux. El entorno de referencia utiliza Python 3.10; el proyecto requiere el SDK de la cámara, Pinocchio y motorbridge. Las bibliotecas del sistema y los permisos de los dispositivos varían según el equipo.
- Una cámara de profundidad montada en la muñeca y un soporte compatible. En la página web se puede seleccionar Gemini 2, Gemini 305, Gemini 336 o RealSense D435i. Consulta los requisitos de pose de la cámara a continuación.

## Elige tu cámara

Elige la Gemini 305 si tu palma suele permanecer a una distancia de entre 7 y 50 cm de la cámara de muñeca. La Gemini 335Lg se incluye solo a modo de comparación. No puedes seleccionarla en la interfaz de seguimiento.

| Parámetro | [<u>Gemini 2</u>](https://www.seeedstudio.com/Orbbec-Gemini-2-3D-Camera-p-6464.html) | [<u>Gemini 335Lg</u>](https://www.seeedstudio.com/Orbbec-Gemini-335LG-3D-Camera-p-6541.html) | [<u>Gemini 336</u>](https://www.seeedstudio.com/Orbbec-Gemini-336-3D-Camera-3D-p-6662.html) | [<u>Gemini 305</u>](https://www.seeedstudio.com/Orbbec-Gemini-305-p-7053.html) | [<u>RealSense D435i</u>](https://www.seeedstudio.com/Intel-RealSense-Depth-Camera-D435i-p-4423.html) |
| --- | --- | --- | --- | --- | --- |
| **Compra** | <CompactPurchaseLink href="https://www.seeedstudio.com/Orbbec-Gemini-2-3D-Camera-p-6464.html" aria-label="Buy Gemini 2 from Seeed Studio">Comprar ahora</CompactPurchaseLink> | <CompactPurchaseLink href="https://www.seeedstudio.com/Orbbec-Gemini-335LG-3D-Camera-p-6541.html" aria-label="Buy Gemini 335Lg from Seeed Studio">Comprar ahora</CompactPurchaseLink> | <CompactPurchaseLink href="https://www.seeedstudio.com/Orbbec-Gemini-336-3D-Camera-3D-p-6662.html" aria-label="Buy Gemini 336 from Seeed Studio">Comprar ahora</CompactPurchaseLink> | <CompactPurchaseLink href="https://www.seeedstudio.com/Orbbec-Gemini-305-p-7053.html" aria-label="Buy Gemini 305 from Seeed Studio">Comprar ahora</CompactPurchaseLink> | <CompactPurchaseLink href="https://www.seeedstudio.com/Intel-RealSense-Depth-Camera-D435i-p-4423.html" aria-label="Buy RealSense D435i from Seeed Studio">Comprar ahora</CompactPurchaseLink> |
| **Ideal para** | Visión robótica general y SLAM | Robots industriales, AMR y tendidos de cable largos | Robots de exterior e iluminación difícil | Montaje en la muñeca y agarre a corta distancia | Robots móviles y SLAM visual-inercial |
| **Tecnología de profundidad** | Estéreo infrarrojo activo | Estéreo activo y pasivo | Estéreo activo y pasivo | Estéreo pasivo | Estéreo infrarrojo activo |
| **Rango recomendado** | 0,2–5 m | 0,25–6 m | 0,26–3 m | 7–50 cm | 0,3–3 m |
| **Rango de funcionamiento** | 0,15–10 m | 0,17–20 m o más | 0,10–20 m o más | 4–100 cm o más | Aprox. 0,2–10 m |
| **Resolución de profundidad** | 1280 × 800 a 30 fps | 1280 × 800 a 30 fps<br />848 × 480 a 60 fps | 1280 × 800 a 30 fps | 1280 × 800 a 30 fps<br />848 × 480 a 60 fps | 1280 × 720 a 30 fps<br />848 × 480 a 90 fps |
| **Resolución de color** | 1920 × 1080 a 30 fps | 1280 × 800 a 60 fps | 1920 × 1080 a 30 fps | 1280 × 800 a 60 fps | 1920 × 1080 a 30 fps |
| **Obturador de color** | Secuencial | Global | Secuencial | Global | Secuencial |
| **IMU** | Sí | Sí | Sí | No | Sí |
| **Conexión** | USB 3.0 tipo C | GMSL2 (FAKRA-Z) o USB | USB 3.0 tipo C | USB 3.0/2.0 tipo C | USB 3.1 Gen 1 tipo C |
| **Protección contra la entrada** | IP5X | IP65 | IP5X | IP54 | Sin clasificación IP |
| **Dimensiones** | 90 × 25 × 30 mm | 124 × 29 × 36 mm | 90 × 25 × 30,7 mm | 42 × 42 × 23 mm | 90 × 25 × 25 mm |
| **Peso** | 98 g | 164 g | 99 g | 68 g | 75 g |
| **Ventaja principal** | Amplio rango de profundidad para detección 3D general | Conexión GMSL2 segura de hasta 15 m y protección industrial | Un filtro de paso infrarrojo estabiliza las lecturas de profundidad ante reflejos, sombras y luz solar intensa | Diseño compacto optimizado para distancias cortas | Amplio campo de visión, sensores de profundidad con obturador global e IMU integrada para el seguimiento del movimiento |

Para cumplir las clasificaciones IP de las Gemini 335Lg, 336 y 305, conecta y fija un cable con la clasificación de protección correspondiente.

## Elige un soporte para la cámara

Las Gemini 2, D435i y Gemini 336 utilizan el soporte nivelado V1, con un URDF de cámara independiente para cada modelo. La figura muestra el modelo STL del soporte compartido desde tres vistas; sus etiquetas están en chino:

<p align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/camera_follow/gemini2-level-mount.png" alt="Perspective, top, and side views of the mount shared by Gemini 2, Gemini 336, and D435i" />
</p>

La figura indica que las dimensiones máximas del modelo son X 95.8 × Y 51.0 × Z 25.1 mm. Descarga los archivos STEP y STL del [directorio compartido de soportes](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/tree/main/models/wrist_camera/gemini2-gemini336-d435i).

Gemini 305 utiliza un soporte nivelado centrado independiente, que se muestra a continuación como una vista previa del modelo STL. El soporte también es compatible con D405; las opciones de cámara para el siguiente programa dependen de la compatibilidad del proyecto.

<p align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/camera_follow/gemini305-level-mount.png" alt="Perspective, top, and side views of the mount shared by Gemini 305 and D405" />
</p>

Las etiquetas de la figura están en chino e indican que las dimensiones máximas del modelo son X 46.0 × Y 73.4 × Z 24.7 mm. Consulta el [modelo STL del soporte](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/models/wrist_camera/meshes/Gemini305_D405_Mount.stl) y las [notas del modelo](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/models/wrist_camera/README.md). La carcasa de la cámara Gemini 305 se representa de forma aproximada en el modelo URDF.

Los centros ópticos y las posiciones de montaje varían entre cámaras. Estas poses corresponden a ensamblajes CAD nominales. Antes de usar el sistema, comprueba que el montaje, el campo de visión y el URDF coincidan con la configuración física y, después, verifica la dirección del movimiento a baja velocidad.

## Instalar el proyecto y las dependencias

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Obtener el proyecto y crear un entorno</h4>
    <p className="rebot-step-label">Paso 1</p>

Ejecuta lo siguiente en una terminal de Linux:

```bash
git clone https://github.com/Yang-Ci/reBot_RS_Camera-Follow.git
cd reBot_RS_Camera-Follow
python3.10 -m venv .venv-arm
.venv-arm/bin/python -m pip install -r requirements.txt
```

Instala y verifica el SDK de tu cámara. Para D435i, instala también los enlaces de Python de RealSense en este entorno:

```bash
.venv-arm/bin/python -m pip install 'pyrealsense2>=2.54'
```

El archivo [requirements-d435i.txt](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/requirements-d435i.txt) del proyecto proporciona un conjunto de dependencias para usar D435i solo con visión; el control del robot real también requiere las dependencias principales. Si la instalación falla, comprueba la versión de Python, las bibliotecas del sistema, los permisos del dispositivo y el SDK de la cámara.
  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>Comprobar los recursos incluidos</h4>
    <p className="rebot-step-label">Paso 2</p>

El controlador del robot, el URDF de RS, el modelo web y los recursos de detección de manos en el navegador están incluidos en este repositorio. No necesitas clonar otros proyectos ni configurar rutas de recursos. Comprueba los archivos desde la raíz del proyecto:

```bash
ls vendor/rebot_control
ls assets/robot/description/urdf/ReBot_Arm_RS.urdf
ls web/lib/mediapipe
```

Estos comandos deberían mostrar los directorios o el archivo correspondientes. Aun así, debes instalar las dependencias de Python y el SDK de la cámara. Consulta las [notas sobre los recursos incluidos](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/assets/README.md) para conocer sus fuentes.
  </div>
</section>
</div>

## Comprobar la pose de la cámara

Gemini 2, D435i, Gemini 305 y Gemini 336 utilizan de forma predeterminada la pose CAD nominal de la cámara de sus respectivos archivos URDF; no se requiere ningún archivo de calibración mano-ojo. Gemini 2, D435i y Gemini 336 utilizan sus correspondientes modelos nivelados V1. D435i selecciona el marco óptico según la imagen actual en color o infrarroja. Gemini 305 utiliza el modelo de soporte nivelado centrado.

Antes de usar el sistema, asegúrate de que la cámara física y el soporte coincidan con el URDF seleccionado y, después, comprueba la dirección del movimiento a baja velocidad. Las poses CAD nominales no son resultados medidos. Consulta las [notas del modelo de muñeca](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/models/wrist_camera/README.md) para obtener más información.

## Comprobar la vista previa de la cámara

Inicia el servicio web desde la raíz del proyecto:

```bash
python3 web/server.py
```

En el mismo ordenador, abre [http://127.0.0.1:8765](http://127.0.0.1:8765). El servicio solo escucha en el equipo local. La interfaz web actual está en chino: selecciona **Real Robot Control** (真机控制), selecciona la cámara conectada y haz clic en **Open Camera** (打开摄像头) para comprobar la imagen antes de conectar el brazo. La imagen insertada de profundidad en las vistas previas de Gemini ayuda a comprobar si hay datos de profundidad disponibles; no es un dispositivo de medición ni de seguridad.

Para **Computer Camera Simulation** (电脑摄像头模拟), cambia de modo, haz clic en **Enable Camera** (开启摄像头) y permite el acceso desde el navegador. Este modo solo acciona el modelo web; no controla el brazo físico, no estima la profundidad de la palma ni realiza cinemática inversa del efector final.

Para ejecutar la visión de Gemini 336 sin conectar el brazo:

```bash
.venv-arm/bin/python palm_follow_grasp.py --camera gemini336 --no-arm
```

Si no aparece ninguna imagen, comprueba la conexión de la cámara, los permisos del dispositivo, el SDK y si otro programa está usando la cámara. Si falta el modelo web, comprueba que los recursos `assets/` y `web/lib/` del repositorio estén completos.

## Iniciar el seguimiento con el robot real

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Comprobar el equipo y el espacio de trabajo</h4>
    <p className="rebot-step-label">Paso 1</p>

Cierra los demás programas que utilicen CAN y comprueba la pose de la cámara, las posiciones cero de las articulaciones, HOME, el espacio de trabajo y la parada de emergencia física. Asegúrate de que las trayectorias desde la pose actual hasta HOME y de regreso a cero estén despejadas.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>Seleccionar la cámara y el ajuste predefinido de baja velocidad</h4>
    <p className="rebot-step-label">Paso 2</p>

Selecciona la cámara en la página web. Para la primera ejecución, utiliza **Low-Speed Validation** (低速验证) y **Keep Gripper Position** (保持当前位置). El ajuste predefinido de baja velocidad establece las ganancias de seguimiento y horizontal en 1.5 y limita la velocidad del efector final a 0.10 m/s. Estos ajustes solo se aplican a la ejecución actual y no se guardan en los archivos de configuración.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>Inicializar el robot real</h4>
    <p className="rebot-step-label">Paso 3</p>

Haz clic en **Initialize Real Robot** (初始化真机). El programa toma el control de la cámara, habilita el brazo y lo mueve a HOME. Observa el movimiento real; una vez alcanzada la posición HOME, el brazo espera una orden de inicio.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">4</span>
  <div className="rebot-step-content">
    <h4>Iniciar el seguimiento de la palma</h4>
    <p className="rebot-step-label">Paso 4</p>

Pulsa `R`, haz clic en **Start Following** (开始跟随) o mantén la palma abierta durante 3 segundos para comenzar. Mueve la mano lentamente para verificar la dirección y el alcance reales del movimiento. Si está seleccionado **Pinch Control** (捏合控制), junta el pulgar y el índice para controlar la pinza mientras el seguimiento está activado.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">5</span>
  <div className="rebot-step-content">
    <h4>Pausar y salir</h4>
    <p className="rebot-step-label">Paso 5</p>

Pulsa la barra espaciadora para pausar. Haz clic en **Exit and Return to Zero** (退出并回零), o pulsa `Q` / `Esc`, para solicitar que el programa detenga el seguimiento, regrese a cero y deshabilite los motores. Una solicitud de salida durante la inicialización se procesa cuando esta termina; en caso de emergencia, utiliza la parada de emergencia física.

  </div>
</section>
</div>

Cuando se pierde brevemente la detección de la palma, el programa puede extrapolar su posición durante un tiempo limitado; si la pérdida se prolonga, mantiene la posición. El movimiento puede reanudarse automáticamente cuando se detecta de nuevo la mano. Después de que un bloqueo de protección por retroalimentación o de protección de la superficie de trabajo pause el sistema, pulsa `R` o haz clic manualmente en el control de reanudación. El modelo web y la visualización de la pinza pueden mostrar órdenes o estimaciones y no deben utilizarse como prueba de seguridad de la posición real. Consulta la [guía web](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/web/README.md) para obtener detalles sobre el funcionamiento y las protecciones.

## Configuración y solución de problemas

| Síntoma | Qué comprobar |
| --- | --- |
| La vista previa de la cámara funciona, pero la inicialización falla | Comprueba el modelo de cámara seleccionado, el URDF, CAN, HOME, las posiciones cero de las articulaciones y el mensaje de error de la página. |
| La dirección o la posición de seguimiento es incorrecta | Pausa inmediatamente y comprueba la orientación física de la cámara, la transformación de la cámara al brazo, el URDF y las posiciones cero de las articulaciones. No ocultes el problema aumentando la velocidad. |
| No se detecta la mano o la profundidad | Comprueba la iluminación, si la mano está en el campo de visión, la imagen de profundidad y las conexiones del dispositivo; evita las obstrucciones. |
| El brazo no responde o una protección lo pausa | Comprueba si otro programa está usando CAN, la retroalimentación del dispositivo y los mensajes de la página. No eludas la protección por retroalimentación. |

`config/follow.yaml` controla la distancia de seguimiento, las ganancias, la velocidad y los parámetros del espacio de trabajo. Cuando se selecciona Gemini 336 sin una configuración personalizada, también se aplica `config/follow_gemini336.yaml`. `config/grasp.yaml` asigna el gesto de pellizco a la pinza. Consulta las opciones de la línea de comandos con:

```bash
.venv-arm/bin/python palm_follow_grasp.py --help
```

:::warning
`--no-arm` es la opción de solo visión. `--no-gripper` y `--no-follow` siguen conectándose al brazo. Vuelve a comprobar la configuración y valida el funcionamiento a baja velocidad después de cambiar la configuración o el hardware.
:::

## Recursos

- [Repositorio del proyecto y README más reciente](https://github.com/Yang-Ci/reBot_RS_Camera-Follow)
- [Funcionamiento web y fuentes de datos](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/web/README.md)
- [Manual de calibración, control y diagnóstico](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/docs/技术手册.md)
- [Recursos incluidos y sus fuentes](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/assets/README.md)
