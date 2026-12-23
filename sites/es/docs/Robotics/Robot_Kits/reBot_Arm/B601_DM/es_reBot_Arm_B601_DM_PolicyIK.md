---
title: Cinemática inversa de reBot-DM con PolicyIK
description: Compara dos controladores de cinemática inversa para el reBot Arm B601-DM en MuJoCo, calibra el brazo, ejecuta el control de pose y trayectoria con compensación de gravedad, y entrena y evalúa políticas PPO.
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-policyik-cover.png
keywords:
  - reBot Arm
  - B601-DM
  - PolicyIK
  - MuJoCo
  - Cinemática inversa
slug: /rebot_arm_b601_dm_policyik
sku: 100065783, 100095532
last_update:
  date: 2026-12-22
  author: LiJie
translation:
  skip: [zh-CN]
---

import '/src/css/rebot-wiki-style.css';
import PolicyIKTabs from '@site/src/components/robotics/RebotGraspingTabs';
import TabItem from '@theme/TabItem';
import tabStyles from '@site/src/components/robotics/rebot-grasping-demo.module.css';

<div>
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-policyik-cover.png" alt="The B601-DM reaches the target along the red path in MuJoCo. The left panel pairs the target coordinates with the six joint angles from PolicyIK." width={2400} height={1200} style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true" />
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-B601-DM-Bundle.html" target="_blank" rel="noopener noreferrer">
    <span>Consigue uno ahora</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7" />
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4" />
    </svg>
  </a>
</div>

<p className="text--center">
  <img src="https://img.shields.io/badge/PolicyIK-v0.1.0-E43824.svg" alt="PolicyIK v0.1.0" title="PolicyIK simulation and training v0.1.0" />{' '}
  <img src="https://img.shields.io/badge/MuJoCo-3.8.1-teal.svg" alt="MuJoCo 3.8.1" />{' '}
  <img src="https://img.shields.io/badge/Python-3.12%20%2F%203.10-blue.svg" alt="Python 3.12 for simulation and training, Python 3.10 for the hardware SDK" title="Python 3.12 for simulation and training, Python 3.10 for the hardware SDK" />{' '}
  <img src="https://img.shields.io/badge/SDK-v0.6.0-brightgreen.svg" alt="Hardware SDK v0.6.0" />{' '}
  <img src="https://img.shields.io/badge/Platform-Linux%20x86--64-orange.svg" alt="Linux x86-64" />
</p>

<p className="text--center"><strong>Simulación en MuJoCo · RRT-Connect · PolicyIK 6D · Control MIT · Calibración automática</strong></p>

**[Rebot-PolicyIK](https://github.com/LAN-GER/Rebot-PolicyIK)** proporciona cinemática inversa y control MIT para los brazos reBot B601-RS y B601-DM de seis ejes. Comprueba si hay colisiones a lo largo de toda la trayectoria durante la planificación global con RRT-Connect, splines C2 o movimiento cartesiano en línea recta. A medida que la pinza se acerca al objetivo, el controlador incorpora continuamente correcciones de una política PPO de PolicyIK 6D para ajustar con precisión la pose del efector final (error medido `< 1 mm / 1°`). El sistema utiliza un único URDF para el modelo dinámico identificado, compensa el par de enclavamiento y la fricción estática mediante control anticipativo e incluye herramientas para la calibración y el ajuste automáticos en un solo ordenador. En conjunto, estas funciones permiten un movimiento seguro, preciso y fluido del brazo físico.

El repositorio incluye pesos preentrenados para B601-DM. **Elige cualquiera de las dos opciones de forma independiente.** Si tienes un brazo, selecciona **Hardware** para empezar sin ejecutar una simulación ni entrenar una política.

<div className={tabStyles.page}>
<PolicyIKTabs defaultValue="simulation" queryString="mode">
<TabItem value="simulation" label="Simulación y entrenamiento (opcional)">

**Solo necesitas un ordenador.** Configura Python 3.12 para ejecutar la simulación XYZ, comparar controladores de cinemática inversa o ir directamente al [entrenamiento y la evaluación](#entrenamiento-DM). Solo la simulación de carga útil necesita el entorno adicional del SDK con Python 3.10.

## Alcanza tres objetivos en MuJoCo

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-xyz.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-xyz.gif" alt="B601-DM reaching three XYZ targets in MuJoCo and returning home, with the tool path in white" width={1000} height={560} style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

El círculo rojo marca el objetivo. La línea blanca traza el punto central de la herramienta (TCP). Las coordenadas en tiempo real de la izquierda están en **milímetros**. Introduce los valores en **metros** en la terminal, de modo que 480 mm se convierte en `0.48`.

`sim_xyz` permite que la pinza gire libremente. El ejemplo 10 de hardware mantiene su orientación actual para la misma entrada XYZ, lo que puede cambiar el espacio de trabajo alcanzable.

<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>Configura el entorno de simulación</h4>
<p className="rebot-step-label">Paso 1</p>

Utiliza un ordenador de escritorio Linux x86-64 con Git y [uv](https://docs.astral.sh/uv/getting-started/installation/). Si ya tienes el proyecto, abre su directorio raíz y comienza con `uv sync`. Ejecuta todos los comandos posteriores desde ese directorio.

```bash
git clone https://github.com/LAN-GER/Rebot-PolicyIK.git
cd Rebot-PolicyIK
uv sync --frozen --python 3.12
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4>Inicia el modelo DM</h4>
<p className="rebot-step-label">Paso 2</p>

El repositorio utiliza RS de forma predeterminada. Los siguientes comandos seleccionan DM con `--config rebotarm_dm.yaml`. Para establecer DM como predeterminado, cambia `hardware_yaml` en [config/rebotarm.yaml](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/config/rebotarm.yaml) como se muestra a continuación, guarda el archivo y reinicia el programa.

```yaml
hardware_yaml: rebotarm_dm.yaml
```

```bash
.venv/bin/python -m rebot_policyik.sim_xyz --config rebotarm_dm.yaml
```

Cuando el brazo DM aparece en el visor, la terminal muestra `Simulation ready` y las coordenadas iniciales del TCP.

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4>Introduce un objetivo a la vez y vuelve a la posición inicial</h4>
<p className="rebot-step-label">Paso 3</p>

Vuelve a la terminal desde la que iniciaste el visor. Cada línea proporciona valores absolutos de X, Y y Z en el sistema de referencia de la base. Pulsa Intro y espera a que aparezca `Reached, holding` antes de enviar la siguiente línea. Introduce `q` al final y comprueba que aparezca `Homed` antes de que termine el programa.

```text
0.48 -0.04 0.38
0.32 0.30 0.56
0.38 -0.28 0.24
q
```

</div>
</section>
</div>

## Compara Pinocchio y PolicyIK en directo

Envía los mismos objetivos a ambos controladores. Compara las trayectorias de las pinzas y después comprueba cómo cambian los errores de posición. El lado izquierdo ejecuta cinemática inversa solo de posición con Pinocchio. El lado derecho utiliza planificación RRT-Connect y refinamiento con PolicyIK. Ambos utilizan el modelo DM.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-compare.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-compare.gif" alt="Two DM arms reaching identical targets, with TCP error in white for Pinocchio and red for PolicyIK" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

Ejecuta el siguiente comando desde la raíz del repositorio.

```bash
./compare-ik.sh --interactive --config rebotarm_dm.yaml
```

Introduce estos objetivos uno a la vez. Espera a que ambos brazos terminen cada movimiento e introduce `q` para salir. El gráfico muestra el error del TCP en una escala logarítmica. El blanco representa a Pinocchio y el rojo a PolicyIK. El error se reinicia con respecto a cada nuevo objetivo.

```text
0.32 0.30 0.56
0.38 -0.28 0.24
```

| Objetivo en el sistema de referencia de la base (m) | Error final de Pinocchio | Error final de PolicyIK |
| --- | ---: | ---: |
| `0.32 0.30 0.56` | 0.057 mm | 0.017 mm |
| `0.38 -0.28 0.24` | 0.098 mm | 0.019 mm |

La tabla muestra los dos movimientos simulados anteriores. Para reproducirlos sin una ventana y guardar los resultados, proporciona la misma secuencia en modo sin interfaz gráfica. Elige un nombre de archivo nuevo para cada informe.

```bash
mkdir -p runs
./compare-ik.sh --config rebotarm_dm.yaml --headless --controller hybrid \
  --goal 0.32 0.30 0.56 --goal 0.38 -0.28 0.24 \
  --output runs/dm-ik-comparison.json
```

:::tip Si Python no puede importar Pinocchio

La comparación se ejecuta en Python 3.12. Si Pinocchio está instalado en otro entorno compatible de Python 3.12, actívalo y ejecuta estas dos líneas antes de volver a intentar la comparación. Establece `PINOCCHIO_SITE` en el directorio que contiene `pinocchio/`. Los archivos binarios de Python 3.10 del SDK de hardware son incompatibles.

```bash
export PINOCCHIO_SITE="$(python -c 'import pathlib, pinocchio; print(pathlib.Path(pinocchio.__file__).resolve().parent.parent)')"
test -d "$PINOCCHIO_SITE/pinocchio"
```

:::

## Simula el control de pose con una carga útil de 100 g en MuJoCo

Instala el SDK en un entorno independiente de Python 3.10 junto al de Python 3.12. Este experimento ejecuta la lógica de control del ejemplo 10 en MuJoCo sin conectarse al brazo.

```bash
python3.10 -m venv .venv-hardware
.venv-hardware/bin/python -m pip install -e ./rebot_policyik_sdk
```

La simulación de carga útil utiliza el URDF identificado incluido en el proyecto. El SDK y la simulación de MuJoCo comparten un [modelo dinámico de Pinocchio](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/rebot_policyik_sdk/dynamics.py). Puedes ejecutar esta simulación sin instalar las herramientas de identificación. Los siguientes comandos muestran las versiones sin conectarse a los motores.

```bash
.venv/bin/python -m rebot_policyik.train --version
.venv-hardware/bin/python examples/10_policyIK_pose.py --version
```

### Compara dos momentos de refinamiento en MuJoCo

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-pose.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-pose.gif" alt="MuJoCo replay of example 10 with the B601-DM keeping the gripper orientation fixed under a simulated 100 g payload" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

Observa la pinza durante todo el movimiento. El TCP puede seguir una trayectoria curva incluso cuando la pinza mantiene su orientación.

Usa el modelo calibrado incluido para desplazarte desde la posición inicial hasta `0.30 0.30 0.30` manteniendo la orientación inicial. La carga útil de 100 g solo se aplica al brazo simulado.

```bash
.venv-hardware/bin/python -m rebot_policyik.sim_pose \
  --config rebotarm_dm.yaml --xyz 0.30 0.30 0.30 --payload-kg 0.1
```

El comando imprime dos registros JSON. La primera ejecución pospone cualquier ajuste hasta que termina la trayectoria. La segunda permite realizar ajustes durante la desaceleración (`pose_blend=true`). El GIF muestra la segunda ejecución. Estos resultados proceden de esta simulación. El rendimiento del hardware varía según la calibración y la carga útil.

| Ajuste | Tiempo de llegada | Error de posición | Error de orientación |
| --- | ---: | ---: | ---: |
| Después de la trayectoria | 3.350 s | 0.944 mm | 0.168° |
| Durante la desaceleración | 3.350 s | 0.944 mm | 0.168° |

En esta ejecución de DM, ambos modos alcanzaron el objetivo directamente. Tanto `policy_evaluations` como `blend_updates` fueron `0`. Establecer `pose_blend=true` permite realizar correcciones durante la desaceleración. El controlador utiliza el error de seguimiento para decidir si debe intervenir.

El proyecto también proporciona [24 ejecuciones de referencia](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/pose-comparison.csv) en su [comparación de control de pose](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/development-notes.en.md#pose-control-comparison). Filtra por `arm=dm` para ver 12 ejecuciones con cargas de 0, 50, 100 y 150 g, utilizando el controlador anterior, PPO por etapas y PPO combinado. Compara `staged_ppo` con `blended_ppo` bajo la misma carga para aislar el efecto de la combinación. La tabla anterior muestra una ejecución local independiente.

## Entrenar y evaluar políticas PPO {#dm-training}

Usa el entorno de Python 3.12 para el entrenamiento y la evaluación locales. Estos comandos no se conectan a los motores. Elige un directorio de salida nuevo para cada ejecución. Establece una referencia con los pesos incluidos y, después, prueba la nueva política en las mismas tareas y con las mismas tolerancias.

| Tarea | Punto de control para reanudar | Pesos del controlador |
| --- | --- | --- |
| Pose 6D (ejemplo 10) | `models/dm/b601_dm_pose_ppo.pth` | `models/dm/b601_dm_pose.pt` |
| Posición XYZ | `models/dm/b601_dm_ppo.zip` | `models/dm/b601_dm.pt` |

### Política de pose 6D

Reanuda el entrenamiento desde el punto de control de DM durante 20 actualizaciones. Compara el número de tareas completadas correctamente, el error medio de posición y el error medio de orientación en `Before PPO` y `After PPO`.

```bash
.venv/bin/python -m rebot_policyik.train_pose --arm dm \
  --resume models/dm/b601_dm_pose_ppo.pth --updates 20 --out runs/pose-dm-next
```

El directorio de salida contiene `pose_ppo.pth` para continuar el entrenamiento, el modelo TorchScript exportado `b601_dm_pose.pt` y las métricas de evaluación anteriores y posteriores en `metrics.json`.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-six.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-six.gif" alt="Local evaluation of 1,024 DM pose tasks with white dots meeting both the 1 mm and 1° tolerances" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

Cada punto representa una tarea. El eje horizontal muestra el error de posición y el eje vertical muestra el error de orientación. Los puntos blancos cumplen ambas tolerancias de 1 mm y 1°. Con los pesos incluidos, **972 de 1.024** tareas se completaron correctamente en el paso 48. Esta [evaluación local 6D](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/development-notes.en.md#6d-pose-refinement) omite la dinámica completa de contacto y no puede predecir la tasa de éxito del hardware.

### Reanudar la política XYZ con cuatro entornos paralelos

```bash
.venv/bin/python -m rebot_policyik.train --config rebotarm_dm.yaml \
  --resume models/dm/b601_dm_ppo.zip --parallel --envs 4 --render \
  --steps 16384 --out runs/dm-next
```

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-train.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-train.gif" alt="Four parallel DM simulations with independent targets and TCP position errors" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

Cada panel es un entorno de muestreo con su propio objetivo en rojo. La opción `--render` muestra los cuatro en una sola ventana. Omítela en una máquina sin interfaz gráfica. Para entrenar desde cero, omite `--resume` y la ruta de su punto de control. Comprueba que exista `runs/dm-next/policy.zip` cuando termine el entrenamiento.

### Evaluar la nueva política y reproducir un episodio

Evalúa primero el archivo `policy.zip` recién generado. Una tolerancia de `0.001` m equivale a 1 mm. Añade `--details` para ver los errores finales y las colisiones por episodio.

```bash
.venv/bin/python -m rebot_policyik.evaluate runs/dm-next/policy.zip \
  --config rebotarm_dm.yaml --episodes 32 --tolerance 0.001
```

En esta ejecución local posterior al entrenamiento, **32/32** episodios se completaron correctamente con **0** colisiones. En tu propia ejecución, comprueba `Success`, `Collisions` y `Mean tail error` en la terminal.

Vuelve al punto de control XYZ incluido y usa la semilla `10005` para reproducir la simulación de cuatro segundos del README.

```bash
.venv/bin/python -m rebot_policyik.evaluate models/dm/b601_dm_ppo.zip \
  --config rebotarm_dm.yaml --episodes 1 --seed 10005 --details --render
```

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-eval.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-eval.gif" alt="DM episode with seed 10005 and a logarithmic plot of TCP position error" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

La línea blanca muestra la trayectoria del TCP. La curva roja representa el error de posición en una escala logarítmica. Los valores inferiores a 0.001 mm aparecen en la línea inferior, que es el límite mínimo de la gráfica.

</TabItem>
<TabItem value="hardware" label="Hardware">

Después de instalar el SDK de hardware y sustituir el URDF por el de tu brazo, ejecuta el [ejemplo 13 para calibrar la ondulación del par](#dm-ondulación) y, después, el [ejemplo 14 para ajustar las ganancias MIT](#dm-autoajuste). Una vez completados la calibración y el ajuste, ejecuta el [ejemplo 9](#dm-gravedad) seguido de los ejemplos 10–12.

:::danger Despeja el área de trabajo antes de activar los motores

Sigue la [guía de inicio rápido de B601-DM](/es/rebot_b601_dm_getting_started/) para montar y cablear el brazo, escribir los parámetros de los motores y establecer los puntos cero. Fija la base, despeja las trayectorias de movimiento y retorno, mantén el ordenador y los cables fuera del área de barrido del brazo y deja accesible el corte de alimentación de emergencia. El modelo no puede detectar personas ni obstáculos que no estén modelados.

Las animaciones simulan los movimientos. Los comandos de calibración y movimiento accionan el brazo físico. Sal del programa actual y confirma que los motores estén desactivados antes de cambiar de ejemplo.

:::

## Configurar los entornos de hardware

Usa un equipo Linux x86-64 con Git y Python 3.10 con `venv`. Conecta el brazo mediante el puente serie Damiao y cierra cualquier herramienta que esté usando el puerto. Si ya tienes el repositorio, comienza con el comando del entorno virtual. Ejecuta los comandos restantes desde la raíz del repositorio.

```bash
git clone https://github.com/LAN-GER/Rebot-PolicyIK.git
cd Rebot-PolicyIK
python3.10 -m venv .venv-hardware
.venv-hardware/bin/python -m pip install -e ./rebot_policyik_sdk
```

La instalación del SDK con `pip` también instala Pinocchio (el [paquete `pin`](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/rebot_policyik_sdk/pyproject.toml)). El SDK carga el URDF identificado para tu brazo y utiliza Pinocchio para calcular la compensación de gravedad y la prealimentación de dinámica inversa (RNEA) durante el movimiento. Solo necesitas las herramientas de identificación para generar el URDF.

## Sustituir el URDF para el control dinámico

Exporta el URDF de tu brazo mediante [Identificación de parámetros y control dinámico de reBot-DM](/es/rebot_arm_b601_dm_parameter_identification/). Detén el controlador y, después, usa tu gestor de archivos y editor de texto.

<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>Busca el URDF exportado</h4>
<p className="rebot-step-label">Paso 1</p>

Abre `Parameter-Identification` → `Dynamic-Parameter-Identification` → `reBot-B601_DM_fixend` → `urdf` y localiza `reBot-DevArm_identified.urdf`.

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4>Sustituye el archivo antiguo</h4>
<p className="rebot-step-label">Paso 2</p>

Abre `Rebot-PolicyIK/config/dm_calibration/`. Mueve el archivo `.urdf` antiguo al escritorio como copia de seguridad y, después, copia el archivo nuevo en la carpeta. Mantén **un solo URDF** en esta carpeta.

```text
config/
├── rebotarm.yaml
├── rebotarm_dm.yaml
└── dm_calibration/
    ├── README.md
    └── reBot-DevArm_identified.urdf
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4>Selecciona el modelo DM</h4>
<p className="rebot-step-label">Paso 3</p>

Abre `config/rebotarm.yaml`, establece `hardware_yaml: rebotarm_dm.yaml` y pulsa **Ctrl + S**.

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">
<h4>Configura la carpeta de calibración y el puerto serie</h4>
<p className="rebot-step-label">Paso 4</p>

Abre `config/rebotarm_dm.yaml`. Busca estas dos opciones y deja las demás entradas sin cambios.

- `calibration_dir: dm_calibration` — Usa solo el nombre de la carpeta. Deja la opción `urdf` sin cambios.
- `channel: /dev/ttyACM0` — Introduce la ruta de dispositivo asignada a tu puente serie, como `/dev/ttyACM1`.

Comprueba `arm_control_mode: mit` y `rate: 200`, y luego pulsa **Ctrl + S**. El SDK se conecta a 921600 baudios. Confirma que tienes acceso de lectura y escritura al puerto serie antes de iniciar el [ejemplo 13](#DM-rizado).

</div>
</section>
</div>

## Ejemplo 13 · Calibrar el rizado de par {#dm-ripple}

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-ripple.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-ripple.gif" alt="MuJoCo simulation of example 13 with J1 sweeping between −30° and +30°. White and red traces show torque residuals in each direction." width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

Esta simulación acelerada de MuJoCo muestra un barrido de J1 en ambas direcciones. La gráfica representa el par, tras restar la gravedad, frente al ángulo de la articulación. El blanco muestra el barrido de ida y el rojo, el de vuelta. La rutina de calibración ajusta el rizado periódico utilizando ambas pasadas.

El ejemplo 13 mueve el brazo DM a `[0, -45, -60, 0, 0, 0]` en grados y luego desplaza lentamente cada articulación en ambas direcciones. Despeja todo el rango de movimiento antes de comenzar. El programa escribe los coeficientes `<torque_ripple>` ajustados en el URDF identificado para este brazo.

```bash
.venv-hardware/bin/python examples/13_ripple_calibrate.py --config rebotarm_dm.yaml --joints 1 2 3 4 5 6
```

Durante el funcionamiento, `RipplePhaseGuard` supervisa la fase de la compensación. Vuelve a calibrar cuando cambies de brazo.

## Ejemplo 14 · Ajustar automáticamente las ganancias MIT {#dm-autotune}

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-autotune.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-autotune.gif" alt="MuJoCo simulation of example 14 with J2 repeating the same motion under two MIT gain settings. White and red traces compare joint tracking errors." width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

Esta simulación de MuJoCo ilustra una comparación durante el ajuste. J2 repite un barrido de ±12° centrado en −45°. Las curvas blanca y roja muestran el error de seguimiento para los conjuntos de ganancias A y B, respectivamente. Los valores debajo de la gráfica muestran el error cuadrático medio (RMS) de cada ejecución. Las ganancias mostradas son solo para la simulación. El script de ajuste utiliza la retroalimentación de tu propio brazo para seleccionar las ganancias del hardware.

:::warning El ajuste automático mueve el brazo y actualiza la configuración

Despeja el espacio de trabajo y mantén el interruptor de corte de alimentación al alcance. El programa estima las ganancias iniciales a partir del URDF identificado y luego mueve el brazo bajo control de lazo cerrado para ajustar `kp`, `kd` y `friction_scale` para cada articulación.

:::

```bash
.venv-hardware/bin/python examples/14_mit_autotune.py --config rebotarm_dm.yaml
```

Después del ajuste, el programa crea una copia de seguridad del YAML original y guarda los resultados. La terminal muestra las rutas de la configuración y de su copia de seguridad `.bak`. Reinicia el controlador para cargar los nuevos parámetros.

## Ejemplo 9 · Guiado manual con compensación de gravedad {#dm-gravity}

El [ejemplo 9](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/examples/9_gravity_compensation.py) inicia una sesión MIT independiente. Lee los ángulos `q` de los seis codificadores y calcula el par de prealimentación de gravedad `g(q)` a partir del modelo identificado. Las actualizaciones de retroalimentación y gravedad se ejecutan a 100 Hz. El DM envía comandos MIT a 200 Hz de forma predeterminada.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-gravity.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-gravity.gif" alt="Six gravity feedforward torques from example 9 evaluated along a simulated joint sequence" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

La animación utiliza una secuencia simulada de articulaciones para ilustrar el guiado. Cada barra roja muestra el signo y la magnitud del par de gravedad calculado por el SDK para esa pose. La animación no mide la fuerza aplicada por un operador.

:::warning Sujeta el brazo sin carga antes de comenzar

La precisión de la compensación depende del modelo y de la carga útil real. Sujeta el brazo durante el arranque y el guiado, y mantente alejado de los puntos de atrapamiento. El ejemplo 9 regresa directamente desde la pose medida hasta la posición inicial siguiendo una curva quíntica, con un límite de velocidad de 45°/s. Comprueba toda la trayectoria y supervisa el regreso.

:::

```bash
.venv-hardware/bin/python examples/9_gravity_compensation.py --config rebotarm_dm.yaml
```

Tras asumir el control en la pose actual, el controlador pasa de las ganancias de mantenimiento a las ganancias de cumplimiento de `gravity_compensation` durante 0,5 segundos de forma predeterminada. A continuación, las referencias de las articulaciones siguen los ángulos medidos.

| Comando | Acción |
| --- | --- |
| `tau` | Mostrar los pares de prealimentación de gravedad para J1–J6 en N·m. |
| `hold` | Restablecer las ganancias MIT de mantenimiento de cada articulación y mantener la posición actual. |
| `guide` | Reanudar el guiado manual flexible. |
| `q` | Iniciar el retorno a la posición inicial después de que el brazo se detenga y la trayectoria de regreso esté despejada. |

Si la retroalimentación sigue siendo válida y es seguro mantener la posición, el controlador mantiene la pose actual e informa del fallo. Después de resolverlo, utiliza `guide` para reanudar el guiado o `q` para volver a intentar el retorno a la posición inicial. Una retroalimentación desactualizada persistente, un fallo del accionamiento o una situación insegura de mantenimiento pueden activar una solicitud de deshabilitación. El brazo podría caer.

## Ejemplo 10 · Control de pose y movimiento lineal {#dm-first-move}

El punto central de la herramienta (TCP) utiliza el sistema de referencia `end_link`. Introduce las coordenadas XYZ en **metros**. La animación muestra el desplazamiento en **milímetros**.

:::tip Inicio desde una pose plegada

Los ejemplos 10 y 12 comprueban automáticamente la pose de arranque del DM. Los límites de retroalimentación de la posición cero son +2° para J2 y +3° para J3. Ambas articulaciones tienen un límite de comando de 0° en la dirección positiva. Cuando J3 indica entre −3° y +3°, el controlador intenta mantener J3 en −1° o en una posición más abierta. Deja espacio para la elevación inicial.

Si el controlador informa de una separación insuficiente, `gap` es la distancia modelada entre eslabones y `margin` es la separación requerida. Un `gap` positivo aún puede ser inferior a `margin`. [Diagnósticos de arranque plegado y separación del DM](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/development-notes.en.md#dm-folded-startup-and-clearance-diagnostics)

:::

<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>Iniciar el control de pose</h4>
<p className="rebot-step-label">Paso 1</p>

Despeja el espacio de trabajo y la trayectoria de retorno a la posición inicial antes de iniciar el ejemplo 10. Este comando limita cada articulación a 15°/s durante el movimiento. El retorno a la posición inicial utiliza un límite independiente de 45°/s.

```bash
.venv-hardware/bin/python examples/10_policyIK_pose.py \
  --config rebotarm_dm.yaml --max-joint-speed-deg-s 15 --details
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4>Subir 5 mm a lo largo de Z y regresar a la posición inicial</h4>
<p className="rebot-step-label">Paso 2</p>

Introduce `end_state` para leer la pose actual. Una vez que confirmes que hay espacio libre por encima y que el objetivo es alcanzable, mantén X e Y sin cambios y suma `0.005` al valor medido de Z. Por ejemplo, si las tres primeras lecturas son `0.300 0.300 0.300`, introduce `lin 0.300 0.300 0.305`. Calcula el objetivo a partir de tus propias lecturas.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-lin.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-lin.gif" alt="Slow-motion MuJoCo replay of a linear lift in hardware example 10, with a white trace of the simulated vertical TCP displacement" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

La animación de MuJoCo muestra el movimiento `lin`. La línea roja marca la elevación solicitada de 5 mm y el trazo blanco muestra el desplazamiento vertical del TCP.

Después de que el controlador confirme la llegada con `已到位，保持位置 / Holding`, introduce `end_state` de nuevo para verificar el cambio en Z y la orientación de la pinza. Despeja la trayectoria de regreso, introduce `q` y espera a que aparezca `Homed and disabled`.

</div>
</section>
</div>

### Comandos de pose, movimiento lineal y salida

| Entrada de consola | Acción o resultado |
| --- | --- |
| `state` | Leer los ángulos de las articulaciones J1–J6 en radianes. |
| `end_state` | Leer XYZ en metros y alabeo, cabeceo y guiñada en radianes. |
| `x y z` | Moverse a coordenadas absolutas del sistema de referencia de la base manteniendo la orientación actual. |
| `x y z roll pitch yaw` | Especificar tanto la posición como la orientación. |
| `lin x y z` | Seguir una línea cartesiana con comprobación de colisiones. Puedes añadir los tres ángulos de orientación. |
| `q` | Planificar el regreso a la posición inicial y deshabilitar los motores una vez estabilizado el brazo. Este comando inicia el movimiento. |

:::warning Si el retorno a la posición inicial está bloqueado

Si la consola muestra `Holding torque`, los motores siguen aplicando par. Mantén a las personas alejadas y vuelve a intentarlo con `q` una vez que la trayectoria esté despejada. Para evitar una caída, utiliza `disable` solo cuando el brazo esté sujeto de forma segura y el mensaje de recuperación ofrezca explícitamente esta opción.

:::

El objetivo de estacionamiento del DM es `home_deg: [0, -1, -1, 0, 0, 0]`, con una tolerancia de estabilización de ±5° por articulación. Si se rechaza un objetivo o se agota el tiempo de espera, lee el mensaje de la terminal y confirma que el brazo mantiene la posición antes de introducir un objetivo alcanzable.

### Límites de velocidad, refinamiento y diagnósticos

El ejemplo 10 permite 60 segundos por objetivo de forma predeterminada. Los límites de velocidad por articulación son 40°/s durante la trayectoria, 5°/s durante el refinamiento y 45°/s durante el retorno a la posición inicial. A menos de 6 mm del objetivo, el controlador utiliza la velocidad y el error de seguimiento persistente para decidir si incorpora correcciones PPO 6D a la desaceleración. Omite el refinamiento si el brazo alcanza el objetivo directamente.

| Opción de inicio | Efecto |
| --- | --- |
| Predeterminada | Indica que el brazo mantiene la posición. Introduce `end_state` para obtener la pose medida. |
| `--max-joint-speed-deg-s` | Establece el límite de la trayectoria en grados por segundo, con `0 < v ≤ 90`. El refinamiento utiliza el menor valor entre ese límite y 5°/s. |
| `--timeout` | Establece un tiempo de espera por objetivo en segundos. |
| `--details` | Muestra en una línea el tiempo transcurrido, ambos errores, las evaluaciones de PPO y las actualizaciones combinadas. |
| `--verbose` | Permite inspeccionar el perfil, el error de seguimiento de cada articulación y los cambios de velocidad y par durante la transición. |
| `--no-pose-blend` | Aplaza el refinamiento hasta que termine la trayectoria, manteniendo la política PPO 6D. |

El controlador utiliza las lecturas de los codificadores y la cinemática directa para estimar los errores que muestra `--details`. Un recuento de PPO de cero al llegar significa que el movimiento alcanzó la tolerancia directamente.

<details>
<summary>Movimiento opcional con orientación libre de la pinza</summary>

Si la tarea solo restringe la posición del TCP, sal del ejemplo 10 y espera a que termine el retorno a la posición inicial y se desactiven los motores antes de iniciar el [ejemplo de solo posición](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/examples/policyik_xyz.py). Este activa el brazo físico. Introduce un objetivo XYZ a la vez en el sistema de coordenadas de la base y usa `q` para volver a la posición inicial y salir.

```bash
.venv-hardware/bin/python examples/policyik_xyz.py --config rebotarm_dm.yaml --details
```

</details>

## Ejemplo 11 · Barrido a lo largo de X y Z {#dm-sweep}

El controlador primero mueve la pinza al centro y luego sigue una curva spline C2 con posición, velocidad y aceleración articulares continuas. La animación de MuJoCo muestra la trayectoria de referencia a mayor velocidad.

:::warning La trayectoria completa se ejecuta automáticamente

Los ejemplos 11 y 12 activan los motores. Mantén a las personas y los obstáculos alejados de toda la trayectoria de barrido y retorno. Vuelve a comprobar el espacio libre cada vez que cambies el centro, la amplitud, los ejes o la velocidad.

:::

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-sweep.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-sweep.gif" alt="Example 11 reference path with one X sweep and one Z sweep around the DM center point" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

El anillo rojo marca el centro en `0.3 0 0.5` m. X realiza un barrido de unos 100 mm a cada lado de 300 mm y, después, Z se mueve por encima y por debajo de 500 mm.

Este comando realiza un barrido en cada uno de los ejes X y Z. La opción `--log-csv` registra los datos articulares de referencia y medidos a 100 Hz. Otras opciones de `--axes` incluyen `y`, `roll`, `pitch` y `yaw`.

```bash
.venv-hardware/bin/python examples/11_tcp_6axis_sweep.py --config rebotarm_dm.yaml \
  --max-joint-speed-deg-s 15 --axes x z --repeats-per-axis 1 \
  --log-csv runs/dm-sweep.csv
```

El brazo vuelve automáticamente a la posición inicial después del barrido. Espera a que termine el retorno y confirma que los motores estén desactivados antes de iniciar el siguiente ejemplo.

## Ejemplo 12 · Cambiar la orientación alrededor de un TCP fijo {#dm-pivot}

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-pivot.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-pivot.gif" alt="Example 12 cone, pitch, yaw and roll splines rotating the gripper around a fixed TCP" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

El modo predeterminado `pivot` mantiene el TCP en `0.3 0 0.3` m mientras la muñeca sigue trayectorias de cono, cabeceo, guiñada y alabeo. Observa el punto blanco dentro del anillo rojo y la lectura XYZ. La muñeca y el codo siguen necesitando espacio libre aunque el punto de la herramienta permanezca fijo.

La trayectoria completa se ejecuta automáticamente. Despeja el área de barrido de la muñeca y el codo y la trayectoria de retorno a la posición inicial antes de comenzar. El límite de velocidad predeterminado de la trayectoria es de 45°/s. Usa `--max-joint-speed-deg-s` para cambiarlo.

```bash
.venv-hardware/bin/python examples/12_tcp_point_orbit.py --config rebotarm_dm.yaml
```

Con `--mode circle`, el TCP traza círculos en los planos YZ y XY. La opción `--mode both` ejecuta las secuencias de pivote y círculo en ese orden. El brazo vuelve automáticamente a la posición inicial al terminar. Comprueba el estado de los motores antes de abandonar el espacio de trabajo.

## Control MIT de DM y movimiento a baja velocidad

El puente serie DM envía comandos MIT a **200 Hz**, con una actualización de retroalimentación de la trayectoria a **100 Hz** por cada dos envíos. El SDK calcula los pares de gravedad y dinámica inversa a partir del URDF identificado y aplica prealimentación de fricción, ondulación de par y velocidad según la fase del movimiento. Si `kd` supera el límite de 5.0 del protocolo Damiao, el equipo anfitrión proporciona la amortiguación adicional.

| Campo en `config/rebotarm_dm.yaml` | Propósito |
| --- | --- |
| `joints[].kp`, `joints[].kd` | Ganancias de posición y amortiguación por articulación para mantener la posición y realizar el seguimiento. |
| `friction_scale` | Ajusta la escala de la prealimentación de fricción durante movimientos lentos y cambios de dirección. |
| `home_deg`, `home_tolerance_deg` | Establece los ángulos de estacionamiento y la tolerancia de estabilización por articulación en grados. |
| `ripple_scale` | Ajusta la escala de la compensación calibrada de la ondulación de par. |
| `gravity_compensation` | Configura las ganancias de control flexible, el tiempo de transición y la escala de par para el ejemplo 9. |

Para consultar las mediciones que respaldan estos ajustes, consulta las [notas de optimización del hardware](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/development-notes.en.md#technical-roadmap-and-hardware-optimization).

</TabItem>
</PolicyIKTabs>
</div>

<details>
<summary>Estructura y recursos del proyecto</summary>

Esta guía sigue las secciones de DM del [README de Rebot-PolicyIK](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/README.en.md) para entrenamiento y simulación **0.1.0** y el SDK de hardware **0.6.0**. El sistema de coordenadas de la herramienta DM es `end_link`. La política 6D corrige tanto la posición como la orientación. La política XYZ solo realiza el seguimiento de la posición. Cada una tiene sus propios pesos.

| Ruta | Componentes DM |
| --- | --- |
| [config/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/config) | Selector de modelo `rebotarm.yaml`, ajustes de DM en `rebotarm_dm.yaml` y el URDF identificado en `dm_calibration/`. |
| [examples/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/examples) | Ejemplos 9–14 y control XYZ con orientación libre en `policyik_xyz.py`. |
| [rebot_policyik_sdk/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/rebot_policyik_sdk) | Programación de MIT en `controller.py`, planificación en `motion.py` y `motion_planner.py`, inferencia de la política en `policy.py` y `pose_io.py`. [`dynamics.py`](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/rebot_policyik_sdk/dynamics.py) utiliza Pinocchio para la compensación de gravedad y la prealimentación RNEA. |
| [rs_bus.py](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/rebot_policyik_sdk/rs_bus.py) y [rs_tracking.py](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/rebot_policyik_sdk/rs_tracking.py) | Comprobaciones de retroalimentación serie de DM, compensación de la ondulación de par y protección de fase. `mit_autotune.py` implementa el ajuste en dos etapas. |
| [rebot_policyik/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/rebot_policyik) | `sim_xyz.py`, `sim_pose.py`, `compare.py`, `live_compare.py` y scripts de entrenamiento y evaluación. |
| [models/dm/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/models/dm) | URDF de DM, mallas de MuJoCo, geometría de colisión y pesos preentrenados. |
| [docs/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/docs) | Notas de desarrollo, pruebas comparativas de poses en `pose-comparison.csv`, [resultados de simulación antes y después del cambio a Pinocchio](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/pinocchio-comparison.csv) y animaciones del README. |
| [tests/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/tests) y [tools/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/tools) | Pruebas de regresión y el generador de modelos de simulación y colisión de DM `build_dm_model.py`. |

[Notas de desarrollo y resultados](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/development-notes.en.md) · [Fuentes y licencias de los modelos](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/models/THIRD_PARTY_MODELS.md) · [Referencia de compensación de gravedad de Seeed](https://github.com/Seeed-Projects/reBotArm_control_py/blob/131dcf2c252802be54903e3f14c3222e16ce4125/reBotArm_control_py/controllers/gravity_compensation.py)

</details>
