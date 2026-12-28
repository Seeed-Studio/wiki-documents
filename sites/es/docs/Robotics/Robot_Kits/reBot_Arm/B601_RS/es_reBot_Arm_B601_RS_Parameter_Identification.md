---
description: Identificación completa de parámetros estáticos y dinámicos en dos etapas, compensación de gravedad en el robot real, control anticipativo de trayectorias geodésicas y MoveL a 100 Hz y exportación de URDF físicamente realizable para el reBot Arm B601-RS mediante MuJoCo, Pinocchio y MotorBridge.
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp
title: Identificación de parámetros y control dinámico de reBot-RS
keywords:
  - reBot Arm
  - B601-RS
  - Identificación de parámetros
  - Identificación de parámetros estáticos
  - Identificación de parámetros dinámicos
  - Compensación de gravedad
  - Planificación geodésica
  - Exportación de URDF
  - MuJoCo
  - Pinocchio
slug: /rebot_arm_b601_rs_parameter_identification
sku: 100019336
last_update:
  date: 2026-12-20
translation:
  skip: [zh-CN]
createdAt: '2026-12-12'
url: https://wiki.seeedstudio.com/es/rebot_arm_b601_rs_parameter_identification/
updatedAt: '2026-12-20'
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import '/src/css/rebot-wiki-style.css';

<div align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp" alt="reBot Arm B601-RS" />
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

Este tutorial explica el flujo de trabajo de ingeniería completo para el **reBot Arm B601-RS** mediante el repositorio `Parameter-Identification`: desde la **identificación de parámetros estáticos de gravedad** y la **identificación de parámetros dinámicos físicamente consistentes en dos etapas sin CAD** hasta la **compensación de gravedad en el robot real**, el **control anticipativo de trayectorias geodésicas y lineales MoveL a 100 Hz** y la **exportación de URDF físicamente realizable**.

<GitHubStarButton
  owner="hopcan"
  repo="Parameter-Identification"
  ariaLabel="Star Parameter-Identification on GitHub"
/>

Todos los comandos de esta guía incluyen explícitamente `--model rs` y se ejecutan desde el **directorio raíz del repositorio** (el directorio principal de `Static-Parameter-Identification/` y `Dynamic-Parameter-Identification/`).

## Entorno de funcionamiento y seguridad del espacio de trabajo

:::danger Mantén completamente despejado un hemisferio de 55 cm de radio: nunca coloques el ordenador dentro
Durante la identificación de parámetros y la recopilación de trayectorias de excitación, el brazo robótico **se mueve continuamente por un amplio espacio de trabajo**. Asegúrate de que el entorno físico cumpla estos requisitos antes de encenderlo:
- **Espacio de trabajo despejado (debe coincidir con el rango de recopilación)**: De forma predeterminada, mantén completamente libre de obstáculos un **hemisferio de 55 cm (0,55 m) de radio** centrado en la base del robot (correspondiente al valor predeterminado `--max-reach 0.55`), con la base firmemente atornillada o sujeta al banco de trabajo. Si cambias los límites de muestreo o trayectoria mediante opciones de la CLI (como `--max-reach`, `--max-z` o `--qmin` / `--qmax`), **ajusta el espacio físico de seguridad para que iguale o supere el rango de recopilación configurado**.
- **Mantén los ordenadores fuera de la zona**: **Nunca coloques el portátil, el monitor, la fuente de alimentación ni otros equipos frágiles dentro del hemisferio de 55 cm (o del rango de recopilación personalizado).** Durante el movimiento continuo, el brazo puede desactivarse y caer inesperadamente debido a la **protección térmica del motor, fallos de comunicación u otras anomalías**, lo que puede aplastar y dañar los ordenadores cercanos o causar lesiones.
- **Posición segura del operador**: Coloca el ordenador anfitrión fuera de la zona de seguridad, organiza los cables sin tensión y mantén a un operador preparado para cortar la alimentación inmediatamente si es necesario.
:::

:::warning Sustituye el URDF si se modifica algún componente estructural
Los modelos URDF y MuJoCo incluidos en el repositorio corresponden al **brazo robótico oficial sin modificaciones**. Si has **sustituido o añadido algún componente estructural (como montar una cámara o sustituir la pinza)**, debes sustituir el URDF (y el modelo `.xml` de MuJoCo correspondiente) en ambos subproyectos para que coincidan con tu robot real antes de ejecutar la identificación (o pasar `--urdf` donde se admita):
- `Static-Parameter-Identification/reBot-B601-RS_fixend/urdf/ReBot_Arm_RS_sim.urdf`
- `Dynamic-Parameter-Identification/reBot-B601-RS_fixend/urdf/ReBot_Arm_RS_sim.urdf`

Usar un URDF que no coincida introducirá errores cinemáticos, de comprobación de colisiones y del regresor, lo que dará lugar a una identificación imprecisa de los parámetros.
:::

<div style={{margin: '1.25rem auto 1.5rem', maxWidth: '820px', textAlign: 'center'}}>
  <svg
    viewBox="0 0 820 340"
    role="img"
    aria-label="reBot Arm parameter identification workspace safety diagram showing a 55 cm radius clear hemisphere and safe computer placement outside the zone"
    style={{width: '100%', height: 'auto', borderRadius: '10px', border: '1px solid var(--ifm-color-emphasis-300)', background: 'var(--ifm-background-surface-color, #ffffff)'}}
  >
    <defs>
      <radialGradient id="rsDangerDomeEn" cx="50%" cy="100%" r="100%">
        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#ef4444" stopOpacity="0.06" />
      </radialGradient>
      <radialGradient id="rsDangerCircleEn" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.20" />
        <stop offset="100%" stopColor="#ef4444" stopOpacity="0.06" />
      </radialGradient>
      <marker id="rsArrowRedEn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626" />
      </marker>
    </defs>

    {/* Left: Side View */}
    <text x="230" y="28" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">Vista lateral (hemisferio de seguridad de 55 cm)</text>

    {/* Danger Hemisphere */}
    <path d="M 55 255 A 145 145 0 0 1 345 255 Z" fill="url(#rsDangerDomeEn)" stroke="#dc2626" strokeWidth="2" strokeDasharray="6 4" />

    {/* Workbench Line */}
    <line x1="25" y1="255" x2="495" y2="255" stroke="var(--ifm-color-emphasis-500, #64748b)" strokeWidth="2.5" />
    <text x="58" y="274" fontSize="11" fill="var(--ifm-color-emphasis-600, #64748b)">Banco de trabajo fijo</text>

    {/* Robot Arm Sketch */}
    <rect x="178" y="239" width="44" height="16" rx="3" fill="#334155" />
    <circle cx="200" cy="233" r="8" fill="#0f766e" />
    <line x1="200" y1="233" x2="165" y2="170" stroke="#0f766e" strokeWidth="7" strokeLinecap="round" />
    <circle cx="165" cy="170" r="6" fill="#0d9488" />
    <line x1="165" y1="170" x2="232" y2="142" stroke="#0d9488" strokeWidth="6" strokeLinecap="round" />
    <circle cx="232" cy="142" r="5" fill="#14b8a6" />
    <line x1="232" y1="142" x2="252" y2="155" stroke="#14b8a6" strokeWidth="4" strokeLinecap="round" />

    {/* Motion & Drop Hazard */}
    <path d="M 135 162 Q 200 108 265 162" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="4 3" />
    <text x="200" y="95" textAnchor="middle" fontSize="11" fontWeight="600" fill="#dc2626">Zona de peligro por movimiento y caída repentina</text>
    <text x="200" y="111" textAnchor="middle" fontSize="10.5" fill="#dc2626">Sin portátiles, monitores ni obstáculos</text>

    {/* Radius Callout */}
    <line x1="200" y1="255" x2="303" y2="153" stroke="#dc2626" strokeWidth="1.8" markerEnd="url(#rsArrowRedEn)" />
    <rect x="242" y="191" width="76" height="20" rx="4" fill="var(--ifm-background-surface-color, #ffffff)" opacity="0.9" />
    <text x="280" y="205" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#dc2626">R = 55 cm</text>

    {/* Safe Zone & Laptop */}
    <rect x="368" y="182" width="118" height="72" rx="6" fill="#10b981" fillOpacity="0.10" stroke="#16a34a" strokeWidth="1.5" strokeDasharray="5 3" />
    <rect x="394" y="205" width="54" height="34" rx="3" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
    <rect x="399" y="210" width="44" height="24" rx="1.5" fill="#38bdf8" fillOpacity="0.75" />
    <rect x="386" y="241" width="70" height="6" rx="2" fill="#475569" />
    <text x="427" y="174" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#15803d">Zona segura (&gt; 55 cm)</text>
    <text x="427" y="274" textAnchor="middle" fontSize="11" fill="#15803d">Coloca el PC fuera de la zona</text>

    {/* Cable */}
    <path d="M 222 250 Q 305 268 386 245" fill="none" stroke="#64748b" strokeWidth="1.6" strokeDasharray="3 3" />

    {/* Divider */}
    <line x1="515" y1="25" x2="515" y2="315" stroke="var(--ifm-color-emphasis-300, #cbd5e1)" strokeWidth="1.2" strokeDasharray="4 4" />

    {/* Right: Top View */}
    <text x="668" y="28" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">Vista superior (espacio libre en el banco)</text>
    <circle cx="650" cy="170" r="95" fill="url(#rsDangerCircleEn)" stroke="#dc2626" strokeWidth="2" strokeDasharray="6 4" />
    <circle cx="650" cy="170" r="15" fill="#334155" />
    <text x="650" y="173.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff">Base</text>
    <line x1="650" y1="170" x2="742" y2="170" stroke="#dc2626" strokeWidth="1.8" markerEnd="url(#rsArrowRedEn)" />
    <text x="698" y="162" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">55 cm</text>
    <text x="650" y="116" textAnchor="middle" fontSize="11" fontWeight="600" fill="#dc2626">Mantener despejado</text>

    {/* Top View Safe PC */}
    <rect x="756" y="146" width="48" height="48" rx="5" fill="#10b981" fillOpacity="0.14" stroke="#16a34a" strokeWidth="1.5" />
    <text x="780" y="168" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#15803d">PC</text>
    <text x="780" y="183" textAnchor="middle" fontSize="9.5" fill="#15803d">Zona segura</text>

    {/* Footer Caption */}
    <text x="410" y="324" textAnchor="middle" fontSize="11.5" fill="var(--ifm-color-emphasis-700, #475569)">
      Mantén el hemisferio de 55 cm de radio completamente libre de portátiles, monitores y obstáculos durante la identificación.
    </text>
  </svg>
</div>

## Arquitectura de identificación en dos etapas

El repositorio combina ambos subproyectos bajo una única raíz (`Static-Parameter-Identification/` y `Dynamic-Parameter-Identification/`), organizados en dos etapas progresivas:

- **Etapa 1 (identificación estática de gravedad)**: Muestreo de poses estáticas en MuJoCo → filtrado de seguridad y planificación de rutas → inspección mediante reproducción de la simulación → recopilación bidireccional de datos del robot real → identificación de parámetros base de gravedad estática (**los resultados del robot real se sincronizan automáticamente con el subproyecto de dinámica**) → comprobación rápida opcional de compensación de gravedad puramente estática.
- **Etapa 2 (identificación dinámica, control y exportación de URDF)**: Generación de trayectorias de excitación suaves de múltiples segmentos → recopilación de trayectorias transmitidas al robot real → identificación dinámica SDP en dos etapas, físicamente consistente y sin CAD (con carga automática de los parámetros de gravedad de la etapa 1) → compensación de gravedad en el robot real / prueba de arrastre con fuerza cero → control anticipativo interactivo de trayectorias geodésicas y lineales MoveL a 100 Hz → exportación de URDF físicamente realizable con verificación en bucle cerrado mediante Pinocchio.

:::note Sincronización automática de resultados y ventajas de la arquitectura de dos etapas
1. **Sincronización automática mediante escritura doble, sin copia manual**: Ejecutar la identificación estática del robot real (`identify_static.py` sin `--sim`) dentro de `Static-Parameter-Identification` escribe `rs_static_<method>.npz` y `.png` tanto en `Static-Parameter-Identification/results/id_rs/real/` como en `Dynamic-Parameter-Identification/result/static_id/id_rs/real/`. La etapa 2 con `--mode real` lee directamente de este directorio.
2. **Cobertura completa del espacio de trabajo sin desviaciones por extrapolación**: Las trayectorias de excitación dinámica están restringidas por límites de seguridad y par, y rara vez cubren posturas límite como el plegado profundo, el alcance elevado o las posiciones verticales del efector final. El muestreo estático bidireccional cubre el espacio de trabajo de forma más completa y produce un modelo de gravedad preciso en todo el espacio.
3. **Dinámica desacoplada y definición positiva estricta**: El promedio de pares bidireccionales en la etapa 1 reduce el sesgo de fricción estática. Fijar el modelo de gravedad estática permite que la etapa 2 identifique la inercia, los efectos de Coriolis y centrífugos, y la fricción no negativa bajo restricciones de cono semidefinido positivo en las seis matrices de pseudoinercia de 4×4 (sin información previa de inercia CAD), lo que garantiza matemáticamente una matriz de masa `M_id(q)` 100 % definida positiva en todas las configuraciones.
:::

## Preparación del entorno y del hardware

### Requisitos previos

Completa primero la [guía de inicio rápido de reBot Arm B601-RS](/es/rebot_b601_rs_getting_started) para verificar el cableado, la alimentación, la comunicación CAN y la calibración del cero de las articulaciones.

| Elemento | Requisito |
| --- | --- |
| Brazo robótico | reBot Arm B601-RS (modelos de motor `rs-06` / `rs-00`) |
| Sistema operativo | Ubuntu 22.04 (ROS 2 Humble) o Ubuntu 24.04 (ROS 2 Jazzy) |
| Rango de trabajo de las articulaciones | `joint2` y `joint3` tienen un rango positivo de `[0, 3.14]` rad; no lo confundas con los límites negativos del modelo DM |
| Python | 3.10 o posterior (se recomienda Conda / Miniforge) |
| Comunicación | Solo admite `pcan`, canal predeterminado `can0` (asegúrate de que los controladores PEAK PCAN y la interfaz CAN estén configurados) |
| Archivos de configuración | Etapa 1: `Static-Parameter-Identification/config/rebotRS*.yaml`; etapa 2: `Dynamic-Parameter-Identification/config/rebotRS*.yaml` (recopilación, compensación de gravedad y control de trayectoria) |

:::warning Comprobación de seguridad previa a la operación
Fija firmemente la base del robot, despeja el espacio de trabajo y asegúrate de que un operador experimentado supervise el robot en todo momento. Verifica que las posiciones cero, las direcciones y el orden de las articulaciones (de `joint1` a `joint6`), así como los modelos de motor, coincidan con la configuración YAML. Las comprobaciones de colisión en simulación no sustituyen la inspección física y no tienen en cuenta los cables ni los obstáculos no modelados.
:::

### Clonar el repositorio e instalar las dependencias

Clona el repositorio y entra en su directorio raíz:

```bash
git clone https://github.com/hopcan/Parameter-Identification.git
cd Parameter-Identification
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
| `numpy` | `numpy` | `2.2.6` | Cálculo numérico y resolución de matrices (todas las etapas) | Obligatorio |
| `scipy` | `scipy` | — | Filtrado de señales, optimización de trayectorias y resolución de la dinámica (etapa 2) | Obligatorio |
| `mujoco` | `mujoco` | `3.13.0` | Muestreo en simulación MuJoCo, comprobaciones de seguridad, reproducción y vista previa sin conexión | Obligatorio |
| `PyYAML` | `yaml` | `6.0.3` | Carga de configuraciones de motores y límites desde `config/*.yaml` | Obligatorio |
| `pinocchio` | `pinocchio` | `4.1.0` | Matrices regresoras URDF, modelado de gravedad, planificación geodésica y verificación URDF | Obligatorio |
| `motorbridge` | `motorbridge` | `0.5.5` | Comunicación y control de motores RS | Solo para hardware (opcional para simulación) |
| `matplotlib` | `matplotlib` | `3.10.9` | Representación gráfica del ajuste de par y las curvas de residuos | Opcional (se omite automáticamente si no está instalado) |

Verifica el entorno después de la instalación:

```bash
python -c "import numpy, scipy, mujoco, yaml, pinocchio, matplotlib, motorbridge; print('All dependencies OK')"
```

## Etapa 1: Identificación de parámetros estáticos

Ejecuta los scripts de `Static-Parameter-Identification/src/` desde la raíz del repositorio para recopilar posiciones y pares de las articulaciones en reposo, identificar los parámetros base de gravedad y las compensaciones, y sincronizar automáticamente los resultados con la etapa 2.

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Generar posiciones estáticas en MuJoCo</h4>
    <p className="rebot-step-label">Etapa 1 · Paso 1</p>

    Genera posiciones estáticas seguras mediante muestreo por hipercubo latino y registra las posiciones `q`, velocidades `dq` y pares `tau` de las articulaciones una vez estabilizadas (carga automáticamente los límites de `Static-Parameter-Identification/config/rebotRS.yaml` para `--model rs`):

    ```bash
    python Static-Parameter-Identification/src/robot_arm_joint_generator.py --model rs --poses 100 --headless
    ```

    | Opción | Valor predeterminado y significado |
    | --- | --- |
    | `--poses` | Número objetivo de posiciones seguras (`100` en este ejemplo para estimar los parámetros base de gravedad con rango completo) |
    | `--qmin`, `--qmax` | Límites inferior y superior de muestreo para las 6 articulaciones (separados por comas, en rad; por defecto `[-1.4, 1.4]` para `joint1` y los límites del modelo o motor para las demás) |
    | `--hw-config` | YAML de límites de motor (carga automáticamente `config/rebotRS.yaml`; desactívalo con `--no-hw-config`) |
    | `--joint-margin` | Margen de reducción de los límites articulares (por defecto `0.06 rad`) |
    | `--min-z`, `--max-z` | Límites de altura del efector final (por defecto `0.12 m` / `0.65 m`, `<= 0` para no establecer límite) |
    | `--max-reach` | Radio máximo de alcance horizontal (por defecto `0.55 m`, `<= 0` para no establecer límite) |
    | `--collision-dist` | Separación mínima permitida entre eslabones no adyacentes (por defecto `0.01 m`) |
    | `--headless` | Se ejecuta en segundo plano sin abrir una ventana de MuJoCo |

    Archivos de salida: `Static-Parameter-Identification/results/sim_rs/rs_static_records.{csv,npz}`.

    :::tip Ajuste de las posiciones de muestreo ante colisiones o límites del espacio de trabajo
    - **Efector final o eslabones demasiado cerca de la mesa**: Aumenta `--min-z` (por defecto `0.12 m`, por ejemplo, `0.15+`) y restringe `--qmin` / `--qmax` en `joint2` y `joint3`.
    - **Alcance demasiado amplio o cercano a obstáculos circundantes**: Reduce `--max-reach` (por defecto `0.55 m`), disminuye `--max-z` (por defecto `0.65 m`) o estrecha el rango de giro de `joint1`.
    - **Autocolisión o proximidad a los límites articulares**: Aumenta `--collision-dist` (por defecto `0.01 m`) y `--joint-margin` (por defecto `0.06 rad`).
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
    python Static-Parameter-Identification/src/export_hardware_joints.py --model rs
    ```

    Opciones ajustables principales: `--joint-margin` (por defecto `0.05 rad`), `--collision-dist` (umbral de rechazo por autocolisión, por defecto `0.02 m`, por ejemplo, auméntalo a `0.025`), `--min-z` / `--max-z` / `--max-reach`, `--vmax` / `--amax` (por defecto `0.5 rad/s` / `1.0 rad/s²`), `--hold` (por defecto `2.0 s`), `--sample-dt` (por defecto `0.01 s`) y `--max-waypoints` (por defecto, todos).

    Los archivos se exportan a `Static-Parameter-Identification/results/hardware_rs/`, incluidos `rs_hw_static_plan.csv`, `rs_hw_static_waypoints.csv`, `rs_hw_static_trajectory.csv` y `rs_hw_static_report.txt`. Revisa el informe de seguridad antes de la reproducción.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>Inspeccionar el plan mediante la reproducción en MuJoCo</h4>
    <p className="rebot-step-label">Etapa 1 · Paso 3</p>

    Reproduce la secuencia de aproximación bidireccional a 8× de velocidad en MuJoCo para inspeccionar las transiciones y los movimientos de desplazamiento previo:

    ```bash
    python Static-Parameter-Identification/src/play_hw_static_plan.py --model rs --speed 8
    ```

    Opciones ajustables principales: `--speed` (por defecto `4.0`), `--hold` (por defecto `1.0 s`), `--vmax` / `--amax` (por defecto `0.5 rad/s` / `1.0 rad/s²`), `--delta` (ángulo de desplazamiento previo bidireccional, por defecto `0.10 rad`), `--collision-tol` (por defecto `0.005 m`) y `--check-only` (comprobación de colisiones sin conexión y sin visualización).

    :::caution Verifica los desplazamientos de transición antes de ejecutar en el hardware
    `--speed 8` solo ajusta la velocidad de reproducción de la simulación, no la velocidad del robot real. Las posiciones adyacentes del plan pueden estar separadas por ángulos grandes; confirma siempre tanto la reproducción de la simulación como el espacio libre físico antes de ejecutar en el hardware.
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">4</span>
  <div className="rebot-step-content">
    <h4>Recopilación bidireccional de datos del robot real</h4>
    <p className="rebot-step-label">Etapa 1 · Paso 4</p>

    Conecta el brazo RS y ejecuta la recopilación bidireccional. El script selecciona uniformemente hasta 100 posiciones, se aproxima a cada una desde ambas direcciones y registra los datos tras la estabilización. RS solo admite PCAN (por defecto `can0`) y utiliza automáticamente interpolación polinómica de quinto grado entre posiciones para evitar impactos en modo MIT:

    ```bash
    python Static-Parameter-Identification/src/rebot_arm_collect_data.py --model rs --channel can0
    ```

    Opciones habituales: `--channel` (valor predeterminado `can0`), `--max-poses` (valor predeterminado `100`, `0` para todas las poses), `--vmax` (velocidad máxima de interpolación de RS, valor predeterminado `0.4 rad/s`), `--plan` y `--out`.

    Los datos recopilados se guardan en `Static-Parameter-Identification/results/hardware_rs/rs_joint_angles.csv`.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">5</span>
  <div className="rebot-step-content">
    <h4>Identificación estática de la gravedad y sincronización automática</h4>
    <p className="rebot-step-label">Etapa 1 · Paso 5</p>

    Calcula el promedio de pares bidireccionales y ajusta los parámetros base de gravedad mediante el solucionador predeterminado `robust_wls`. Las ejecuciones en el robot real (sin `--sim`) **sincronizan automáticamente** los resultados con `Dynamic-Parameter-Identification/result/static_id/id_rs/real/`:

    ```bash
    # Real-robot identification (auto-syncs to the dynamics sub-project)
    python Static-Parameter-Identification/src/identify_static.py --model rs

    # Optional: compare solvers or validate with simulation data (--sim does not trigger sync)
    python Static-Parameter-Identification/src/identify_static.py --model rs --method ols
    python Static-Parameter-Identification/src/identify_static.py --model rs --method huber
    python Static-Parameter-Identification/src/identify_static.py --model rs --sim
    ```

    Opciones ajustables principales: `--method` (`robust_wls` predeterminado / `ols` / `huber`), `--k-coulomb` (valor predeterminado `300.0`), `--joint-weights` (valor predeterminado `"1,1,1,1,1,1"`, por ejemplo, `"1,1,1,3,1,1"` para dar más peso a J4), `--no-offset` / `--no-scale` y `--data-path` / `--results-dir` / `--urdf`.

    Los resultados del robot real se guardan en `Static-Parameter-Identification/results/id_rs/real/rs_static_robust_wls.{npz,png}` y se copian automáticamente en `Dynamic-Parameter-Identification/result/static_id/id_rs/real/`.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">6</span>
  <div className="rebot-step-content">
    <h4>Comprobación rápida de la compensación de gravedad puramente estática (opcional)</h4>
    <p className="rebot-step-label">Etapa 1 · Paso 6</p>

    Para probar el modelo de gravedad estática antes de pasar a la etapa 2:

    ```bash
    python Static-Parameter-Identification/src/rebot_arm_id_gravity_compensation.py --model rs --channel can0
    ```

    Carga `Static-Parameter-Identification/results/id_rs/real/rs_static_robust_wls.npz` de forma predeterminada. Opciones habituales:

    | Opción | Propósito |
    | --- | --- |
    | `--method {robust_wls,ols,huber}` | Selecciona el archivo `.npz` generado por el solucionador correspondiente del paso 5 |
    | `--sim` | Carga los resultados de identificación de la simulación (`Static-Parameter-Identification/results/id_rs/sim/`) |
    | `--npz` | Especifica explícitamente la ruta del archivo `.npz` de identificación |
    | `--config` | Especifica un archivo de configuración YAML personalizado para el modo de gravedad |
    | `--urdf` | Especifica una ruta personalizada al archivo URDF del robot |
    | `--no-bias` | Desactiva la aplicación del sesgo de par estático identificado (activada de forma predeterminada) |

  </div>
</section>
</div>

## Etapa 2: Identificación de parámetros dinámicos

Ejecuta los scripts de `Dynamic-Parameter-Identification/src/` desde la raíz del repositorio para generar trayectorias de excitación multisegmento, recopilar datos dinámicos y cargar automáticamente el modelo de gravedad sincronizado de la etapa 1 para realizar una optimización convexa físicamente coherente sin CAD (SDP / FISTA).

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Generar trayectorias de excitación suaves multisegmento</h4>
    <p className="rebot-step-label">Etapa 2 · Paso 1</p>

    Genera trayectorias de excitación periódicas de Fourier con continuidad $C^2$ (valor predeterminado: 6 segmentos de entrenamiento + 2 segmentos de validación a 50 Hz, con arranque y retorno suaves de quinto grado desde la posición inicial), junto con datos de referencia de simulación MuJoCo 1:1:

    ```bash
    # Headless fast generation
    python Dynamic-Parameter-Identification/src/dynamic_joint_generator.py --model rs --headless

    # With live MuJoCo visualization preview
    python Dynamic-Parameter-Identification/src/dynamic_joint_generator.py --model rs
    ```

    Resultados:
    - Trayectorias para el hardware: `Dynamic-Parameter-Identification/result/generate_traj/rs_{train,val}_traj.{csv,npz}`
    - Datos de referencia de simulación: `Dynamic-Parameter-Identification/result/sim_rs/rs_{train,val}_sim_records.{csv,npz}`

    :::tip Ajuste de las trayectorias de excitación para evitar colisiones o modificar la amplitud o la velocidad
    - **Eslabones demasiado cerca de la mesa o riesgo de autocolisión**: Aumenta `--min-z` (valor predeterminado `0.12 m`) y `--table-z` (valor predeterminado `0.04 m`), restringe `--qmin` / `--qmax` o `--collision-dist` (valor predeterminado `0.005 m`), o prueba otra semilla aleatoria `--seed`.
    - **Rango de movimiento o tensión de los cables excesivos**: Reduce `--amp-scale` (valor predeterminado `1.0`, por ejemplo, `0.7 ~ 0.8`), disminuye `--max-z` (valor predeterminado `0.5 m`) o aumenta `--joint-margin` (valor predeterminado `0.06 rad`).
    - **Movimiento demasiado rápido o transiciones demasiado bruscas**: Reduce `--max-vel` (valor predeterminado `2.5 rad/s`) y `--max-acc` (valor predeterminado `8.0 rad/s²`), y aumenta `--period` (valor predeterminado `8.0 s`), `--transition-duration` (valor predeterminado `2.5 s`) o `--home-transition` (valor predeterminado `4.0 s`).
    - **Vista previa antes de ejecutar en el hardware**: Después de ajustar los parámetros, omite `--headless` para inspeccionar la trayectoria completa en MuJoCo antes de recopilar datos con el hardware.
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>Recopilación de trayectorias dinámicas del robot real</h4>
    <p className="rebot-step-label">Etapa 2 · Paso 2</p>

    RS transmite trayectorias mediante PCAN (`can0`) en modo `MIT`, con suavizado automático de quinto grado en los saltos grandes. Para las primeras ejecuciones, sigue esta progresión: `--dry-run` → `--speed 0.5` → `--speed 1.0`:

    ```bash
    # 1. Offline trajectory continuity check
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model rs --split train --dry-run

    # 2. Safe dry run at 0.5x speed
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model rs --split train --channel can0 --speed 0.5

    # 3. Full-speed (1.0x) training and validation collection
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model rs --split train --channel can0 --speed 1.0
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model rs --split val --channel can0 --speed 1.0
    ```

    Opciones ajustables principales: `--split` (`train` predeterminado / `val`), `--speed` (valor predeterminado `1.0`; usa `0.5` para las pruebas), `--send-vel-ff` (envía la velocidad deseada como prealimentación en el modo MIT de RS, desactivado de forma predeterminada), `--no-return-home` y `--dry-run`.

    Resultados: `Dynamic-Parameter-Identification/result/hardware_rs/rs_{train,val}_real_records.csv`.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>Identificación dinámica físicamente coherente en dos etapas</h4>
    <p className="rebot-step-label">Etapa 2 · Paso 3</p>

    En `--mode real`, el script **carga automáticamente** el archivo sincronizado `Dynamic-Parameter-Identification/result/static_id/id_rs/real/rs_static_robust_wls.npz` (puedes sustituirlo con `--static-params` si es necesario), fija la gravedad estática e identifica la inercia, los términos de Coriolis y la fricción no negativa:

    ```bash
    # 1. Simulation benchmark verification (validates regressor accuracy, RMSE ~ 1e-5 Nm)
    python -u Dynamic-Parameter-Identification/src/identify_dynamics.py --model rs --mode sim --no-plot

    # 2. Real-robot two-stage SDP identification
    python -u Dynamic-Parameter-Identification/src/identify_dynamics.py --model rs --mode real --vel-mode diff --trim-edges 100 --filter-cutoff 2.5
    ```

    Opciones ajustables principales: `--method` (`wls` predeterminado / `ols`), `--vel-mode` (`diff` predeterminado para el robot real / `raw` predeterminado para simulación / `fourier`), `--filter-cutoff` / `--filter-order` (orden predeterminado `4`), `--trim-edges`, `--coulomb-v0` (valor predeterminado `0.05 rad/s`), `--ensure-spd` / `--no-ensure-spd` (activado de forma predeterminada en modo `real`), `--include-friction` / `--no-friction` / `--allow-neg-friction`, `--include-bias`, `--check-only`, `--no-plot` y `--output-dir`.

    Resultados en `Dynamic-Parameter-Identification/result/ident_rs_<mode>/`:
    - `rs_<mode>_identified_params.npz`: Conjunto completo de parámetros de las dos etapas (gravedad estática integrada + inercia y fricción dinámicas)
    - `rs_<mode>_identified_params.csv`: Tabla detallada de parámetros
    - `rs_<mode>_report.json`: Informe sobre la suficiencia de la excitación de los datos, la comprobación de que la matriz de masa `M(q)` es definida positiva y la precisión del entrenamiento y la validación
    - `rs_<mode>_val_torque_fit.png`: Gráficas del par medido frente al predicho para las 6 articulaciones en el conjunto de validación

  </div>
</section>
</div>

## Verificación y control del robot real y exportación de URDF

### 1. Compensación de gravedad en dos etapas / Prueba de arrastre con fuerza cero

Esta prueba carga `Dynamic-Parameter-Identification/result/ident_rs_real/rs_real_identified_params.npz` de forma predeterminada y utiliza los parámetros de gravedad estática integrados con una rampa suave de par al arrancar, escalado de gravedad, amortiguación por software y compensación opcional de fricción de Coulomb.

:::warning Configuración de gravedad y salida segura
Comprueba que todas las articulaciones de `Dynamic-Parameter-Identification/config/rebotRS_gravity.yaml` estén configuradas en modo `MIT` (se valida al arrancar; RS incluye una configuración `MIT` de baja ganancia que puedes ajustar mediante `kp` / `kd`, `--scale` o `--soft-kd` para obtener la sensación de arrastre deseada). El programa reduce los pares suavemente al salir: **sujeta siempre el brazo con firmeza antes de pulsar `Ctrl+C`**.
:::

```bash
# 1. Offline compensation torque check
python Dynamic-Parameter-Identification/src/gravity_compensation_test.py --model rs --dry-run

# 2. Real-robot gravity compensation & zero-force drag test
python Dynamic-Parameter-Identification/src/gravity_compensation_test.py --model rs --channel can0
```

| Opción | Valor predeterminado y propósito |
| --- | --- |
| `--scale` | Factor de escala de compensación de gravedad (valor predeterminado `1.0`; prueba `0.92 ~ 0.98` si el brazo se desplaza hacia arriba) |
| `--fc-scale` | Proporción de compensación de fricción de Coulomb (valor predeterminado `0.0`, desactivada) |
| `--fc-v0` | Umbral de velocidad para el suavizado de la fricción de Coulomb (valor predeterminado `0.10 rad/s`) |
| `--soft-kd` | Coeficiente de amortiguación por software (valor predeterminado `0.0 Nm·s/rad`) |
| `--ramp-time` | Duración de la rampa suave de par al arrancar (valor predeterminado `1.0 s`) |
| `--no-bias` | Fuerza la desactivación del sesgo de par (de forma predeterminada, sigue el archivo `.npz`) |
| `--dry-run` | Verificación del par sin conexión y sin hardware |

### 2. Control interactivo geodésico y anticipativo MoveL a 100 Hz

Mediante la matriz de masa definida positiva identificada `M_id(q)`, el controlador admite la planificación geodésica riemanniana (que minimiza la energía cinética de la trayectoria mientras evita singularidades) y el movimiento lineal cartesiano (MoveL, perfil de velocidad trapezoidal $C^2$ + cinemática inversa amortiguada con inicialización previa y linealidad `< 0.1 mm`).

:::warning Verifica las ganancias de trayectoria en lazo cerrado
Antes de ejecutar, confirma que todas las articulaciones de `Dynamic-Parameter-Identification/config/rebotRS_traj.yaml` tengan ganancias `MIT` `kp` / `kd` adecuadas y distintas de cero. No cargues accidentalmente `*_gravity.yaml`, ya que funcionaría prácticamente en lazo abierto.
:::

Comandos de inicio:

```bash
# RS real-robot 100 Hz interactive control (gravity + inertia/Coriolis feedforward enabled by default)
python Dynamic-Parameter-Identification/src/interactive_geodesic_control.py --model rs --channel can0

# Offline interactive simulation (opens MuJoCo 3D preview by default; pass --no-viewer to disable)
python Dynamic-Parameter-Identification/src/interactive_geodesic_control.py --model rs --dry-run
```

Opciones de inicio habituales: `--duration` (valor predeterminado `3.0 s`), `--dt` (valor predeterminado `0.01 s`, es decir, `100 Hz`), `--knots` (nodos interiores geodésicos, valor predeterminado `10`), `--no-ff` (iniciar con la compensación dinámica anticipativa desactivada, PD puro) y `--dry-run` / `--no-viewer`.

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
| `ff on` / `ff off` | Activar o desactivar la compensación dinámica anticipativa en tiempo real (para comparar el seguimiento A/B) | — |
| `q` | Salir | — |

#### Secuencia de prueba con el robot real RS

Ten en cuenta que `joint2` / `joint3` en RS usan límites positivos `[0, 3.14]`:

```text
# 1. Gentle lift test
0.0,0.5,0.5,0.0,0.0,0.0 3.0

# 2. End-effector vertically downward ready pose (RS satisfies q4 = q2 - q3 - 1.57)
0.0,1.2,1.2,-1.57,0.0,0.0 3.0

# 3. Linear side-to-side translation keeping end-effector vertical (0, 1.57, 0)
movel 0.22,-0.22,0.16,0,1.57,0 3.0
movel 0.22,0.22,0.16,0,1.57,0 3.5

# 4. Smooth return to home
home
```

#### Planificador geodésico independiente sin conexión

```bash
python Dynamic-Parameter-Identification/src/geodesic_planner.py --model rs --target "0.5,1.0,1.0,0.3,0.3,0.5" --duration 3.0
```

### 3. Exportar un URDF físicamente realizable

Tras la identificación, exporta los parámetros identificados de gravedad, inercia y fricción a un URDF físicamente realizable para su uso posterior en simulación, planificación o control:

```bash
# Reads Dynamic-Parameter-Identification/result/ident_rs_real/rs_real_identified_params.npz by default
python Dynamic-Parameter-Identification/src/export_identified_urdf.py --model rs
```

El script conserva el árbol cinemático original, las rutas de las mallas, la geometría visual y de colisión, y los límites articulares; calcula inercias de eslabones físicamente realizables en el cono de pseudoinercia definida positiva (anclando las direcciones no observables del espacio nulo al URDF original); escribe la fricción viscosa `fv` y la fricción de Coulomb `fc` en `<dynamics damping="..." friction="..."/>`; y vuelve a cargar automáticamente el URDF exportado en Pinocchio para verificar la gravedad, el par dinámico y que la matriz de masa sea definida positiva.

| Opción | Descripción |
| --- | --- |
| `--params` | Ruta personalizada del archivo `.npz` de entrada con los parámetros identificados |
| `--out` | Ruta personalizada del archivo `.urdf` de salida |
| `--no-friction-tag` | Conservar las etiquetas `<dynamics>` originales de las articulaciones sin escribir la fricción identificada |

Ruta de salida predeterminada: `Dynamic-Parameter-Identification/reBot-B601-RS_fixend/urdf/ReBot_Arm_RS_identified.urdf`.

## Referencia de archivos de salida

| Ruta | Etapa | Descripción |
| --- | --- | --- |
| `Static-Parameter-Identification/results/sim_rs/rs_static_records.{csv,npz}` | Etapa 1 | Registros de muestreo estático de MuJoCo |
| `Static-Parameter-Identification/results/hardware_rs/rs_hw_static_plan.csv` | Etapa 1 | Plan ordenado de poses estáticas para el hardware |
| `Static-Parameter-Identification/results/hardware_rs/rs_hw_static_report.txt` | Etapa 1 | Informe de comprobación de seguridad de poses estáticas |
| `Static-Parameter-Identification/results/hardware_rs/rs_joint_angles.csv` | Etapa 1 | Datos estáticos bidireccionales del robot real |
| `Static-Parameter-Identification/results/id_rs/real/rs_static_robust_wls.{npz,png}` | Etapa 1 | Resultados de gravedad estática (sincronizados automáticamente con `Dynamic-Parameter-Identification/result/static_id/id_rs/real/`) |
| `Dynamic-Parameter-Identification/result/generate_traj/rs_{train,val}_traj.{csv,npz}` | Etapa 2 | Trayectorias de excitación generadas para entrenamiento y validación |
| `Dynamic-Parameter-Identification/result/sim_rs/rs_{train,val}_sim_records.{csv,npz}` | Etapa 2 | Pruebas de referencia de simulación dinámica de MuJoCo |
| `Dynamic-Parameter-Identification/result/hardware_rs/rs_{train,val}_real_records.csv` | Etapa 2 | Registros dinámicos de entrenamiento y validación del robot real |
| `Dynamic-Parameter-Identification/result/ident_rs_real/rs_real_identified_params.{npz,csv}` | Etapa 2 | Conjunto y tabla de parámetros identificados en dos etapas |
| `Dynamic-Parameter-Identification/result/ident_rs_real/rs_real_report.json` | Etapa 2 | Informe de precisión de identificación y verificación SPD |
| `Dynamic-Parameter-Identification/result/ident_rs_real/rs_real_val_torque_fit.png` | Etapa 2 | Gráfica del par medido frente al predicho en el conjunto de validación |
| `Dynamic-Parameter-Identification/reBot-B601-RS_fixend/urdf/ReBot_Arm_RS_identified.urdf` | Etapa 2 | URDF físicamente realizable exportado |

## Solución de problemas

### 1. Fallo de comunicación de RS
Confirma `--model rs` y `--channel can0` (RS solo admite `pcan`) y verifica los controladores PEAK PCAN, el estado de la interfaz CAN, la alimentación y el cableado. RS no admite el transporte serie de DM.

### 2. Signo incorrecto de articulación o límite activado
En RS, `joint2` y `joint3` funcionan en `[0, 3.14]`, mientras que en DM funcionan en `[-3.8, 0]`. Nunca reutilices objetivos de prueba negativos de DM en RS.

### 3. Archivo de configuración incorrecto u oscilación
- `Dynamic-Parameter-Identification/config/rebotRS_gravity.yaml` es exclusivamente para compensación de gravedad (modo `MIT` de baja ganancia).
- `Dynamic-Parameter-Identification/config/rebotRS_traj.yaml` es para seguimiento de trayectorias con `kp` / `kd` distintos de cero. Las articulaciones de la muñeca `J4~J6` tienen una inercia muy baja; mantén `kd` alrededor de `0.3 ~ 1.0` para evitar amplificar el ruido de velocidad del codificador.

### 4. Vibración por adherencia-deslizamiento a velocidades muy bajas
Los reductores planetarios pueden presentar movimiento intermitente por adherencia-deslizamiento a velocidades extremadamente bajas (por ejemplo, `40 cm` en `10 s`). Mantén las duraciones de movimiento MIT alrededor de `2.5 ~ 5.0 s`.

### 5. Comando rechazado por el bloqueo de seguridad
`interactive_geodesic_control.py` rechaza automáticamente los comandos si `|qd|max > 3.5 rad/s`, el error de linealidad de `MoveL` es `> 15 mm` o el valor singular mínimo es `< 0.01`. Reduce la distancia del paso, aumenta la duración o ajusta la pose objetivo y vuelve a intentarlo.
