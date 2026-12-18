---
description: Identificación completa de parámetros estáticos y dinámicos en dos etapas, compensación de gravedad en el robot real y control anticipativo de trayectorias geodésicas y MoveL a 100 Hz para el reBot Arm B601-DM mediante MuJoCo, Pinocchio y MotorBridge.
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png
title: Identificación de parámetros y control dinámico de reBot-DM
keywords:
  - reBot Arm
  - B601-DM
  - Identificación de parámetros
  - Identificación de parámetros estáticos
  - Identificación de parámetros dinámicos
  - Compensación de gravedad
  - Planificación geodésica
  - MuJoCo
  - Pinocchio
slug: /rebot_arm_b601_dm_parameter_identification
sku: 100065783, 100095532, 100063143, 100045679, 100040187
last_update:
  date: 2026-12-12
translation:
  skip: [zh-CN]
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import '/src/css/rebot-wiki-style.css';

<div align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png" alt="reBot Arm B601-DM" />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-B601-DM-Bundle.html" target="_blank" rel="noopener noreferrer">
    <span>Consigue uno ahora</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

Este tutorial describe el flujo de trabajo de ingeniería completo para el **reBot Arm B601-DM** mediante el repositorio unificado `reBot-Parameter-Identification`: desde la **identificación de parámetros estáticos de gravedad** y la **identificación de parámetros dinámicos físicamente consistentes** hasta la **compensación de gravedad en el robot real** y el **control anticipativo de trayectorias geodésicas y lineales MoveL a 100 Hz**.

<GitHubStarButton
  owner="pioneer-yolo-12"
  repo="reBot-Parameter-Identification"
  ariaLabel="Star reBot-Parameter-Identification on GitHub"
/>

Todos los comandos de esta guía pasan explícitamente `--model dm` y se ejecutan desde el directorio raíz del repositorio.

## Arquitectura de identificación en dos etapas

El flujo de trabajo completo se estructura en dos etapas progresivas:

- **Etapa 1 (identificación estática de gravedad)**: Muestreo de poses estáticas en MuJoCo → filtrado de seguridad y planificación de rutas → inspección de la reproducción de la simulación → recopilación bidireccional de datos del robot real → identificación de parámetros base de gravedad estática → comprobación rápida opcional de compensación de gravedad puramente estática.
- **Etapa 2 (identificación dinámica y control)**: Generación de trayectorias de excitación suaves de múltiples segmentos → recopilación de datos de trayectorias en tiempo real del robot real → identificación dinámica SDP físicamente consistente en dos etapas (con carga automática de los parámetros de gravedad de la etapa 1) → compensación de gravedad en el robot real / prueba de arrastre sin fuerza → control anticipativo interactivo de trayectorias geodésicas y lineales MoveL a 100 Hz.

:::note ¿Por qué usar una arquitectura de dos etapas, «primero estática y después dinámica»?
1. **Cobertura completa del espacio de trabajo sin deriva por extrapolación**: Las trayectorias de excitación dinámica están limitadas por restricciones de seguridad y par, y rara vez cubren posturas límite como el plegado profundo, el alcance elevado o las poses verticales del efector final. Identificar conjuntamente la gravedad solo a partir de trayectorias dinámicas suele introducir una deriva de `0.2~0.3 Nm` al extrapolar a poses no cubiertas. El muestreo estático bidireccional cubre el espacio de trabajo de forma más completa y produce un modelo de gravedad preciso en todo el espacio.
2. **Dinámica desacoplada y viabilidad física garantizada**: Las mediciones estáticas prácticamente no contienen términos de velocidad ni aceleración, y el promedio de pares bidireccionales reduce la fricción estática dependiente de la dirección. Fijar el modelo de gravedad estática identificado permite que la etapa 2 se centre exclusivamente en la inercia, los efectos de Coriolis y centrífugos, y la fricción no negativa. Al imponer restricciones de cono semidefinido positivo a las matrices de pseudoinercia de 4×4 de los 6 eslabones, sin depender de valores previos de inercia CAD, se garantiza matemáticamente que la matriz de masa identificada `M_id(q)` sea definida positiva al 100 % en todas las configuraciones.
:::

## Preparación del entorno y del hardware

### Requisitos previos

Completa primero la [guía de inicio rápido del reBot Arm B601-DM](/es/rebot_b601_dm_getting_started) para verificar el cableado, la alimentación, la comunicación con los motores y la calibración del cero de las articulaciones.

| Elemento | Requisito |
| --- | --- |
| Brazo robótico | reBot Arm B601-DM (modelos de motor `4340P` / `4310`) |
| Sistema operativo | Ubuntu 22.04 (ROS 2 Humble) o Ubuntu 24.04 (ROS 2 Jazzy) |
| Rango de trabajo de las articulaciones | `joint2` y `joint3` tienen un rango negativo de `[-3.8, 0]` rad; no lo confundas con los límites positivos del modelo RS |
| Python | 3.10 o posterior (se recomienda Conda / Miniforge) |
| Comunicación | Admite `serial` (normalmente `/dev/ttyACM0` en Linux, velocidad de `921600` baudios) y `pcan` (canal predeterminado `can0`) |
| Archivos de configuración | `config/rebotDM.yaml` (recopilación), `config/rebotDM_gravity.yaml` (compensación de gravedad), `config/rebotDM_traj.yaml` (control de trayectoria) |

Antes de usar la comunicación serie en Linux, verifica el nombre real del dispositivo serie (normalmente `/dev/ttyACM0`; ejecuta `sudo chmod 666 /dev/ttyACM*` si necesitas permisos) y especifícalo mediante `--channel`. Para PCAN, asegúrate de que `can0` y el controlador correspondiente estén configurados.

:::warning Comprobación de seguridad previa a la operación
Fija firmemente la base del robot, despeja el espacio de trabajo y asegúrate de que un operador experimentado supervise el robot en todo momento. Verifica que las posiciones cero, las direcciones y el orden de las articulaciones (de `joint1` a `joint6`), así como los modelos de motor DM (`4340P` / `4310`), coincidan con la configuración YAML. Las comprobaciones de colisión en simulación no sustituyen la inspección física y no tienen en cuenta cables ni obstáculos no modelados.
:::

### Clonar el repositorio e instalar las dependencias

Clona el repositorio unificado y entra en su directorio raíz:

```bash
git clone https://github.com/pioneer-yolo-12/reBot-Parameter-Identification.git
cd reBot-Parameter-Identification
```

Elige uno de los métodos de instalación en Linux:

<Tabs>
<TabItem value="conda" label="Linux / Conda (recomendado)" default>

```bash
conda create -n rebot_id python=3.10 -y
conda activate rebot_id
conda install -c conda-forge pinocchio -y
pip install scipy mujoco pyyaml matplotlib motorbridge
```

</TabItem>
<TabItem value="pip" label="Linux (pip)">

```bash
pip install numpy scipy mujoco pyyaml pin matplotlib motorbridge
```

</TabItem>
</Tabs>

Puedes omitir `motorbridge` si solo ejecutas simulaciones e identificación sin conexión; `matplotlib` es opcional (la generación de gráficos se omite automáticamente si no está instalado). Dependencias principales de Python y versiones de referencia:

| Paquete | Nombre de importación | Versión de referencia | Propósito / etapa | Requisito |
| --- | --- | --- | --- | --- |
| `numpy` | `numpy` | `2.2.6` | Cálculo numérico y resolución matricial (todas las etapas) | Obligatorio |
| `scipy` | `scipy` | — | Filtrado de señales, optimización de trayectorias y resolución dinámica (etapa 2) | Obligatorio |
| `mujoco` | `mujoco` | `3.13.0` | Muestreo de simulación en MuJoCo, comprobaciones de seguridad, reproducción y vista previa sin conexión | Obligatorio |
| `PyYAML` | `yaml` | `6.0.3` | Carga de configuraciones de motores y límites desde `config/*.yaml` | Obligatorio |
| `pinocchio` | `pinocchio` | `4.1.0` | Matrices regresoras URDF, modelado de gravedad y planificación geodésica | Obligatorio |
| `motorbridge` | `motorbridge` | `0.5.5` | Comunicación y control de motores DM | Solo para hardware (opcional para simulación) |
| `matplotlib` | `matplotlib` | `3.10.9` | Representación de curvas de ajuste de par y residuos | Opcional (se omite automáticamente si no está instalado) |

Verifica el entorno después de la instalación:

```bash
python -c "import numpy, scipy, mujoco, yaml, pinocchio, matplotlib, motorbridge; print('All dependencies OK')"
```

## Etapa 1: Identificación de parámetros estáticos

Esta etapa recopila ángulos y pares articulares en poses estacionarias para identificar los parámetros base de gravedad y los desplazamientos de par del brazo DM, que la etapa 2 carga automáticamente.

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Generar poses estáticas en MuJoCo</h4>
    <p className="rebot-step-label">Etapa 1 · Paso 1</p>

    Genera poses estáticas mediante muestreo por hipercubo latino y registra las posiciones articulares `q`, velocidades `dq` y pares `tau` una vez estabilizados:

    ```bash
    python src/robot_arm_joint_generator.py --model dm --poses 120 --qmin "-1.4,-3.08,-3.08,-1.81,-1.51,-2" --qmax "1.4,-0.06,-0.06,1.51,1.51,2" --hw-config config/rebotDM.yaml --headless
    ```

    | Opción | Significado |
    | --- | --- |
    | `--poses 120` | Número objetivo de poses tras el filtrado de seguridad (la recopilación en hardware selecciona uniformemente hasta 100 poses de forma predeterminada para estimar con rango completo 10 parámetros base de gravedad) |
    | `--qmin`, `--qmax` | Límites de muestreo de `joint1` a `joint6` en radianes |
    | `--hw-config` | Interseca los límites de muestreo con `posmin` / `posmax` en `config/rebotDM.yaml` |
    | `--headless` | Ejecuta el muestreo en segundo plano sin abrir una ventana de visualización |

    Las comprobaciones de seguridad integradas están activadas de forma predeterminada: reducción del margen articular (`--joint-margin`, valor predeterminado `0.06 rad`), límites de altura del efector final (`--min-z` predeterminado `0.085 m`, `--max-z` predeterminado `0.65 m`), distancia libre respecto a la mesa para todos los eslabones (`0.04 m`), alcance horizontal máximo (`--max-reach`, valor predeterminado `0.55 m`), zona de exclusión cilíndrica de la base, comprobación de autocolisión entre eslabones no adyacentes (`--collision-dist`, valor predeterminado `0.005 m`) y verificación de seguridad del desplazamiento previo bidireccional (`q ± 0.10 rad`).

    Archivos de salida: `results/static/sim_dm/dm_static_records.{csv,npz}`.

    :::tip Ajuste de las poses de muestreo ante colisiones o límites del espacio de trabajo
    - **Efector final o eslabones demasiado cerca de la mesa**: Aumenta `--min-z` (valor predeterminado `0.085 m`, por ejemplo, `0.12 ~ 0.15`) y restringe `--qmin` / `--qmax` en `joint2` y `joint3`.
    - **Alcance demasiado amplio o cercano a obstáculos circundantes**: Reduce `--max-reach` (valor predeterminado `0.55 m`), disminuye `--max-z` (valor predeterminado `0.65 m`) o reduce el rango de giro de `joint1`.
    - **Autocolisión o proximidad a los límites articulares**: Ajusta `--collision-dist` (valor predeterminado `0.005 m`) y aumenta `--joint-margin` (valor predeterminado `0.06 rad`).
    - **Mantén la coherencia entre los pasos de la etapa 1**: Cada vez que cambies `--min-z`, `--max-z` o `--max-reach`, pasa las mismas restricciones a `export_hardware_joints.py` en el paso 2 y vuelve a verificarlas durante la reproducción del paso 3.
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>Exportar el plan seguro para el hardware</h4>
    <p className="rebot-step-label">Etapa 1 · Paso 2</p>

    Vuelve a comprobar los límites articulares, la envolvente cartesiana y las autocolisiones, y planifica una secuencia de ejecución segura:

    ```bash
    python src/export_hardware_joints.py --model dm
    ```

    Los archivos se exportan a `results/static/hardware_dm/`, incluidos `dm_hw_static_plan.csv` (objetivos ordenados de las 6 articulaciones), `dm_hw_static_waypoints.csv`, `dm_hw_static_trajectory.csv` y `dm_hw_static_report.txt`. Revisa el informe de seguridad antes de la reproducción.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>Inspeccionar el plan mediante la reproducción en MuJoCo</h4>
    <p className="rebot-step-label">Etapa 1 · Paso 3</p>

    Reproduce la secuencia de aproximación bidireccional a una velocidad de 8× en MuJoCo para inspeccionar las transiciones y los movimientos de desplazamiento previo:

    ```bash
    python src/play_hw_static_plan.py --model dm --speed 8
    ```

    :::caution Verifica la amplitud de las transiciones antes de ejecutar en el hardware
    `--speed 8` solo ajusta la velocidad de reproducción de la simulación, no la velocidad del robot real. DM utiliza movimientos punto a punto `POS_VEL` durante la recopilación, y las poses adyacentes pueden abarcar ángulos grandes; comprueba siempre tanto la reproducción de la simulación como el espacio físico libre antes de ejecutar en el hardware.
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">4</span>
  <div className="rebot-step-content">
    <h4>Recopilación bidireccional de datos del robot real</h4>
    <p className="rebot-step-label">Etapa 1 · Paso 4</p>

    El script selecciona uniformemente hasta 100 poses, se aproxima a cada pose desde ambas direcciones y registra 50 fotogramas después de estabilizarse en cada lado (el controlador escribe automáticamente los parámetros `POS_VEL` de DM en la RAM y verifica su lectura antes de habilitar los motores). Elige el comando correspondiente a tu conexión:

    <Tabs>
    <TabItem value="serial" label="Puerto serie USB (predeterminado)" default>

    ```bash
    python src/rebot_arm_collect_data.py --model dm --transport serial --channel /dev/ttyACM0 --baudrate 921600
    ```

    </TabItem>
    <TabItem value="pcan" label="PCAN">

    ```bash
    python src/rebot_arm_collect_data.py --model dm --transport pcan --channel can0
    ```

    </TabItem>
    </Tabs>

    Opciones habituales: `--channel`, `--baudrate` (predeterminado: `921600`), `--max-poses` (predeterminado: `100`; `0` para todas las poses), `--plan` y `--out`.

    Los datos recopilados se guardan en `results/static/hardware_dm/dm_joint_angles.csv`.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">5</span>
  <div className="rebot-step-content">
    <h4>Identificación de parámetros de gravedad estática</h4>
    <p className="rebot-step-label">Etapa 1 · Paso 5</p>

    Calcula el promedio de los pares bidireccionales y ajusta los parámetros base de gravedad mediante el solucionador predeterminado `robust_wls` (mínimos cuadrados ponderados robustos escalados por MAD para cada articulación):

    ```bash
    # Real-robot identification (outputs to results/static/id_dm/real/)
    python src/identify_static.py --model dm

    # Optional: compare solvers or validate with simulation data
    python src/identify_static.py --model dm --method ols
    python src/identify_static.py --model dm --method huber
    python src/identify_static.py --model dm --sim
    ```

    Genera `results/static/id_dm/real/dm_static_robust_wls.npz` y gráficos del ajuste y los residuos del par (`*.png`). Comprueba el rango efectivo, el RMSE global y el RMSE de cada articulación en la salida del terminal.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">6</span>
  <div className="rebot-step-content">
    <h4>Comprobación rápida de la compensación de gravedad puramente estática (opcional)</h4>
    <p className="rebot-step-label">Etapa 1 · Paso 6</p>

    Para probar el modelo de gravedad estática antes de pasar a la etapa 2:

    <Tabs>
    <TabItem value="serial" label="Puerto serie USB (predeterminado)" default>

    ```bash
    python src/rebot_arm_id_gravity_compensation.py --model dm --transport serial --channel /dev/ttyACM0 --baudrate 921600
    ```

    </TabItem>
    <TabItem value="pcan" label="PCAN">

    ```bash
    python src/rebot_arm_id_gravity_compensation.py --model dm --transport pcan --channel can0
    ```

    </TabItem>
    </Tabs>

    Carga `results/static/id_dm/real/dm_static_robust_wls.npz` de forma predeterminada. Opciones habituales:

    | Opción | Propósito |
    | --- | --- |
    | `--method {robust_wls,ols,huber}` | Seleccionar el archivo `.npz` generado por el solucionador correspondiente del paso 5 |
    | `--sim` | Cargar los resultados de identificación de la simulación (`results/static/id_dm/sim/`) |
    | `--npz` | Especificar explícitamente la ruta del archivo `.npz` de identificación |
    | `--config` | Especificar un archivo de configuración YAML personalizado para el modo de gravedad |
    | `--urdf` | Especificar una ruta URDF personalizada del robot |
    | `--no-bias` | Desactivar la aplicación del sesgo de par estático identificado |

  </div>
</section>
</div>

## Etapa 2: Identificación de parámetros dinámicos

Tras completar la etapa 1, esta etapa genera trayectorias de excitación suaves de varios segmentos, recopila datos dinámicos del hardware y carga automáticamente el modelo de gravedad de la etapa 1 para identificar la inercia, los términos de Coriolis y centrífugos, y la fricción no negativa mediante optimización convexa físicamente consistente sin CAD (SDP / FISTA).

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Generar trayectorias de excitación suaves de varios segmentos</h4>
    <p className="rebot-step-label">Etapa 2 · Paso 1</p>

    Genera trayectorias de excitación periódicas de Fourier con continuidad $C^2$ (por defecto: 6 segmentos de entrenamiento + 2 segmentos de validación a 50 Hz, con inicio y retorno suaves de quinto grado desde la posición inicial), junto con datos de referencia de simulación 1:1 en MuJoCo:

    ```bash
    # With live MuJoCo visualization preview
    python src/dynamic_joint_generator.py --model dm

    # Headless fast generation
    python src/dynamic_joint_generator.py --model dm --headless
    ```

    Resultados:
    - Trayectorias para el hardware: `results/dynamic/generate_traj/dm_{train,val}_traj.{csv,npz}`
    - Datos de referencia de simulación: `results/dynamic/sim_dm/dm_{train,val}_sim_records.{csv,npz}`

    :::tip Ajuste de las trayectorias de excitación por colisiones, amplitud o velocidad
    - **Eslabones demasiado cerca de la mesa o riesgo de autocolisión**: Aumenta `--min-z` (predeterminado: `0.12 m`) y `--table-z` (predeterminado: `0.04 m`), restringe `--qmin` / `--qmax` o `--collision-dist` (predeterminado: `0.005 m`), o prueba otra semilla aleatoria `--seed`.
    - **Rango de movimiento o tensión de los cables excesivos**: Reduce `--amp-scale` (predeterminado: `1.0`, por ejemplo, `0.7 ~ 0.8`), disminuye `--max-z` (predeterminado: `0.5 m`) o aumenta `--joint-margin` (predeterminado: `0.06 rad`).
    - **Movimiento demasiado rápido o transiciones demasiado bruscas**: Reduce `--max-vel` (predeterminado: `2.5 rad/s`) y `--max-acc` (predeterminado: `8.0 rad/s²`), y aumenta `--period` (predeterminado: `8.0 s`), `--transition-duration` (predeterminado: `2.5 s`) o `--home-transition` (predeterminado: `4.0 s`).
    - **Vista previa antes de ejecutar en el hardware**: Después de ajustar los parámetros, omite `--headless` para inspeccionar la trayectoria completa en MuJoCo antes de recopilar datos del hardware.
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>Recopilación de trayectorias dinámicas del robot real</h4>
    <p className="rebot-step-label">Etapa 2 · Paso 2</p>

    DM transmite las trayectorias en modo `POS_VEL`. Ejecuta primero `--dry-run` para verificar la continuidad (y, opcionalmente, `--speed 0.5` para una prueba lenta) antes de recopilar los conjuntos de entrenamiento y validación a `1.0x`:

    <Tabs>
    <TabItem value="serial" label="Puerto serie USB (predeterminado)" default>

    ```bash
    # 1. Offline trajectory continuity check
    python src/collect_hardware_dynamic.py --model dm --split train --dry-run

    # 2. Full-speed (1.0x) training and validation collection over serial
    python src/collect_hardware_dynamic.py --model dm --split train --transport serial --channel /dev/ttyACM0 --speed 1.0
    python src/collect_hardware_dynamic.py --model dm --split val --transport serial --channel /dev/ttyACM0 --speed 1.0
    ```

    </TabItem>
    <TabItem value="pcan" label="PCAN">

    ```bash
    # 1. Offline trajectory continuity check
    python src/collect_hardware_dynamic.py --model dm --split train --dry-run

    # 2. Full-speed (1.0x) training and validation collection over PCAN
    python src/collect_hardware_dynamic.py --model dm --split train --transport pcan --channel can0 --speed 1.0
    python src/collect_hardware_dynamic.py --model dm --split val --transport pcan --channel can0 --speed 1.0
    ```

    </TabItem>
    </Tabs>

    Resultado: `results/dynamic/hardware_dm/dm_{train,val}_real_records.csv`.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>Identificación dinámica físicamente consistente en dos etapas</h4>
    <p className="rebot-step-label">Etapa 2 · Paso 3</p>

    En `--mode real`, el script **carga automáticamente** `results/static/id_dm/real/dm_static_robust_wls.npz` de la etapa 1 (no es necesario copiar archivos manualmente; usa `--static-params` para sustituirlo si es necesario), fija la gravedad estática e identifica la inercia, los términos de Coriolis y la fricción no negativa:

    ```bash
    # 1. Simulation benchmark verification (validates regressor accuracy, RMSE ~ 1e-5 Nm)
    python -u src/identify_dynamics.py --model dm --mode sim --no-plot

    # 2. Real-robot two-stage identification
    python -u src/identify_dynamics.py --model dm --mode real --vel-mode diff --trim-edges 80 --filter-cutoff 2.5
    ```

    Resultados en `results/dynamic/ident_dm_<mode>/`:
    - `dm_<mode>_identified_params.npz`: Conjunto completo de parámetros de las dos etapas (gravedad estática integrada + inercia y fricción dinámicas)
    - `dm_<mode>_identified_params.csv`: Tabla detallada de parámetros
    - `dm_<mode>_report.json`: Informe de adecuación de la excitación de los datos, comprobación de que la matriz de masa `M(q)` es definida positiva y precisión de entrenamiento y validación
    - `dm_<mode>_val_torque_fit.png`: Gráficas del par medido frente al predicho para las 6 articulaciones en el conjunto de validación

  </div>
</section>
</div>

## Verificación y aplicaciones en el robot real

### 1. Compensación de gravedad en dos etapas / Prueba de arrastre sin fuerza

Esta prueba carga `results/dynamic/ident_dm_real/dm_real_identified_params.npz` de forma predeterminada y utiliza los parámetros de gravedad estática integrados y la compensación opcional de fricción dinámica de Coulomb (`--fc-scale`), con una rampa suave de par al inicio y una limitación estricta del par.

:::warning Configuración de gravedad y salida segura
Comprueba que todas las articulaciones de `config/rebotDM_gravity.yaml` estén configuradas en modo `MIT` con `kp: 0.0` y `kd: 0.0`. El programa reduce los pares gradualmente al salir: **sujeta siempre el brazo con firmeza antes de pulsar `Ctrl+C`**.
:::

<Tabs>
<TabItem value="serial" label="Serie USB (predeterminado)" default>

```bash
# 1. Offline compensation torque check
python src/gravity_compensation_test.py --model dm --dry-run

# 2. Real-robot pure gravity hover test
python src/gravity_compensation_test.py --model dm --transport serial --channel /dev/ttyACM0

# 3. Add 30% Coulomb friction compensation (DM has higher friction; start around 0.3)
python src/gravity_compensation_test.py --model dm --transport serial --channel /dev/ttyACM0 --fc-scale 0.3
```

</TabItem>
<TabItem value="pcan" label="PCAN">

```bash
# 1. Offline compensation torque check
python src/gravity_compensation_test.py --model dm --dry-run

# 2. Real-robot pure gravity hover test
python src/gravity_compensation_test.py --model dm --transport pcan --channel can0

# 3. Add 30% Coulomb friction compensation
python src/gravity_compensation_test.py --model dm --transport pcan --channel can0 --fc-scale 0.3
```

</TabItem>
</Tabs>

### 2. Control interactivo geodésico y anticipativo MoveL a 100 Hz

Mediante la matriz de masa definida positiva identificada `M_id(q)`, el controlador admite la planificación geodésica riemanniana (que minimiza la energía cinética de la trayectoria y evita singularidades) y el movimiento lineal cartesiano (MoveL, perfil de velocidad trapezoidal $C^2$ + cinemática inversa amortiguada con inicialización previa y linealidad de `< 0.1 mm`).

:::warning Verifica las ganancias de trayectoria en lazo cerrado
Antes de ejecutar, confirma que todas las articulaciones de `config/rebotDM_traj.yaml` tengan ganancias `kp` / `kd` de `MIT` adecuadas y distintas de cero. No cargues accidentalmente `rebotDM_gravity.yaml` (`kp=0.0, kd=0.0`), ya que funcionaría exclusivamente en lazo abierto.
:::

Comandos de inicio:

<Tabs>
<TabItem value="serial" label="Serie USB (predeterminado)" default>

```bash
# DM real-robot 100 Hz interactive control
python src/interactive_geodesic_control.py --model dm --transport serial --channel /dev/ttyACM0

# Offline interactive simulation (opens MuJoCo 3D preview by default; pass --no-viewer to disable)
python src/interactive_geodesic_control.py --model dm --dry-run
```

</TabItem>
<TabItem value="pcan" label="PCAN">

```bash
# DM real-robot 100 Hz interactive control
python src/interactive_geodesic_control.py --model dm --transport pcan --channel can0

# Offline interactive simulation
python src/interactive_geodesic_control.py --model dm --dry-run
```

</TabItem>
</Tabs>

#### Comandos interactivos de terminal

| Comando | Descripción | Unidades |
| --- | --- | --- |
| `q1,q2,q3,q4,q5,q6 [duration]` | Movimiento geodésico en el espacio articular (evita singularidades) | rad, s |
| `xyz x,y,z [duration]` | Movimiento geodésico de la posición del efector final (orientación libre) | m, s |
| `pose x,y,z,r,p,y [duration]` | Movimiento geodésico de la pose 6D del efector final | m + rad, s |
| `movel x,y,z [duration]` | Traslación estrictamente lineal (conserva la orientación actual) | m, s |
| `movel x,y,z,r,p,y [duration]` | Traslación estrictamente lineal + interpolación de orientación SLERP | m + rad, s |
| `home` o `0` | Retorno suave a la posición inicial | — |
| `pos` | Mostrar los ángulos articulares actuales, la pose del efector final y el valor singular mínimo | — |
| `ff on` / `ff off` | Activar o desactivar el control anticipativo dinámico en tiempo real (para comparar el seguimiento A/B) | — |
| `q` | Salir | — |

#### Secuencia de prueba del robot real DM

Ten en cuenta que `joint2` / `joint3` en DM usan límites negativos `[-3.8, 0]`:

```text
# 1. Gentle lift test
0.0,-0.5,-0.5,0.0,0.0,0.0 3.0

# 2. Mid-range deflection test
0.3,-1.0,-1.0,0.3,-0.2,0.2 3.0

# 3. Linear translation (check current coordinates with pos first, then adjust nearby)
pos
movel 0.25,0.10,0.30 3.0

# 4. Smooth return to home
home
```

#### Planificador geodésico independiente sin conexión

```bash
python src/geodesic_planner.py --model dm --target "0.5,-1.0,-1.0,0.3,-0.3,0.5" --duration 3.0
```

## Referencia de archivos de salida

| Ruta | Etapa | Descripción |
| --- | --- | --- |
| `results/static/sim_dm/dm_static_records.{csv,npz}` | Etapa 1 | Registros de muestreo estático de MuJoCo |
| `results/static/hardware_dm/dm_hw_static_plan.csv` | Etapa 1 | Plan ordenado de poses estáticas del hardware |
| `results/static/hardware_dm/dm_hw_static_report.txt` | Etapa 1 | Informe de comprobación de seguridad de poses estáticas |
| `results/static/hardware_dm/dm_joint_angles.csv` | Etapa 1 | Datos estáticos bidireccionales del robot real |
| `results/static/id_dm/real/dm_static_robust_wls.{npz,png}` | Etapa 1 | Resultados de identificación de gravedad estática (cargados automáticamente por la etapa 2) |
| `results/dynamic/generate_traj/dm_{train,val}_traj.{csv,npz}` | Etapa 2 | Trayectorias de excitación generadas para entrenamiento y validación |
| `results/dynamic/sim_dm/dm_{train,val}_sim_records.{csv,npz}` | Etapa 2 | Referencias de simulación dinámica de MuJoCo |
| `results/dynamic/hardware_dm/dm_{train,val}_real_records.csv` | Etapa 2 | Registros dinámicos de entrenamiento y validación del robot real |
| `results/dynamic/ident_dm_real/dm_real_identified_params.{npz,csv}` | Etapa 2 | Conjunto y tabla de parámetros identificados en dos etapas |
| `results/dynamic/ident_dm_real/dm_real_report.json` | Etapa 2 | Informe de precisión de identificación y verificación SPD |
| `results/dynamic/ident_dm_real/dm_real_val_torque_fit.png` | Etapa 2 | Gráfica del par medido frente al predicho en el conjunto de validación |

## Solución de problemas

### 1. Fallo de comunicación con DM
Confirma `--model dm` y ajusta `--transport` a tu conexión de hardware. Para la conexión serie, verifica la ruta del dispositivo (por ejemplo, `/dev/ttyACM0`), los permisos del puerto y la velocidad en baudios `921600`; para PCAN, comprueba la configuración del controlador, el nombre del canal y el cableado CAN.

### 2. Signo incorrecto de articulación o límite activado
En DM, `joint2` y `joint3` funcionan en `[-3.8, 0]`, mientras que en RS funcionan en `[0, 3.14]`. Nunca reutilices objetivos de prueba positivos de RS en DM.

### 3. Archivo de configuración incorrecto u oscilación
- `config/rebotDM_gravity.yaml` es exclusivamente para compensación de gravedad (`kp=0.0, kd=0.0`).
- `config/rebotDM_traj.yaml` es para seguimiento de trayectorias con `kp` / `kd` distintos de cero. Las articulaciones de la muñeca `J4~J6` tienen una inercia muy baja: mantén `kd` bajo para evitar amplificar el ruido de velocidad del codificador.

### 4. Vibración por adherencia-deslizamiento a velocidades muy bajas
Los reductores planetarios pueden presentar movimiento intermitente por adherencia-deslizamiento a velocidades extremadamente bajas (por ejemplo, `40 cm` en `10 s`). Mantén las duraciones de movimiento MIT entre `2.5 ~ 5.0 s`.

### 5. Comando rechazado por el bloqueo de seguridad
`interactive_geodesic_control.py` rechaza automáticamente los comandos si `|qd|max > 3.5 rad/s`, el error de linealidad de `MoveL` es `> 15 mm` o el valor singular mínimo es `< 0.01`. Reduce la distancia del paso, aumenta la duración o ajusta la pose objetivo y vuelve a intentarlo.
