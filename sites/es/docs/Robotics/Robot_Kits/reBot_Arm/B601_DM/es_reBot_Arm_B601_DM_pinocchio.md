---
description: Este tutorial explica cómo usar Pinocchio y MeshCat para el análisis cinemático y la visualización del brazo robótico reBot Arm B601-DM.
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png
title: B601-DM con Pinocchio
keywords:
  - Pinocchio
  - MeshCat
  - Brazo robótico
  - Robot
  - LeRobot
  - Cinemática
slug: /rebot_arm_b601_dm_pinocchio_meshcat
sku: 100065783, 100095532, 100063143, 100045679, 100040187
last_update:
  date: 2026-06-30
  author: LiuJunjie
translation:
  skip: [zh-CN]
createdAt: '2026-03-24'
updatedAt: '2026-10-29'
url: https://wiki.seeedstudio.com/es/rebot_arm_b601_dm_pinocchio_meshcat/
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';

# reBot Arm B601-DM con Pinocchio y MeshCat

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png" alt="reBot Arm B601-DM" />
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

:::tip
Este código de ejemplo permite controlar los motores o las poses del brazo robótico, incluido el control de motores individuales, el control y las pruebas de cinemática directa e inversa, el ajuste de la posición cero del brazo y la lectura de los ángulos de los motores, el sistema de visualización MeshCat y mucho más.
:::

<div align="center">
  <a href="https://github.com/stack-of-tasks/pinocchio">Pinocchio</a> es una biblioteca de código abierto para el análisis y la optimización de la dinámica robótica. Ofrece funciones eficientes de cinemática directa e inversa, cálculos dinámicos y planificación de trayectorias.
</div>

<div align="center">
  <a href="https://github.com/rdeits/meshcat">MeshCat</a> es una herramienta de visualización 3D basada en la web que puede mostrar el estado del robot y sus trayectorias de movimiento en tiempo real.
</div>

Este proyecto combina las potentes capacidades de cálculo de Pinocchio con la visualización intuitiva de MeshCat y proporciona un conjunto completo de herramientas de análisis cinemático y depuración para reBot Arm B601-DM.

<GitHubStarButton owner="Seeed-Projects" repo="reBotArm_control_py" />

---

## Características del proyecto

1. **Análisis cinemático completo**
   Admite cálculos de cinemática directa (FK) e inversa (IK) y permite determinar la pose del efector final del brazo robótico en tiempo real.

2. **Visualización 3D en tiempo real**
   Muestra el estado del brazo robótico y sus trayectorias de movimiento en tiempo real mediante MeshCat en el navegador, sin necesidad de software adicional.

3. **Planificación y seguimiento de trayectorias**
   Implementa la planificación de trayectorias geodésicas SE(3) y admite el control de seguimiento mediante cinemática inversa de lazo cerrado (CLIK).

4. **Control de compensación de gravedad**
   Calcula el par gravitatorio de las articulaciones a partir del modelo dinámico de Pinocchio, lo que permite lograr el efecto de «flotación» del brazo robótico.

5. **Código abierto y ampliable**
   Todo el código es abierto y permite a los usuarios personalizar los algoritmos de control y los efectos de visualización según sus necesidades.

## Especificaciones

El hardware de este tutorial es proporcionado por [Seeed Studio](https://www.seeedstudio.com/)

<table>
  <thead>
    <tr>
      <th>Parámetro</th>
      <th>Especificación</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Modelo del brazo robótico</td>
      <td>reBot Arm B601-DM</td>
    </tr>
    <tr>
      <td>Grados de libertad</td>
      <td>6 grados de libertad + pinza</td>
    </tr>
    <tr>
      <td>Modelo del motor</td>
      <td>Damiao DM4340 / DM4310</td>
    </tr>
    <tr>
      <td>Método de comunicación</td>
      <td>Bus CAN mediante adaptador USB-CAN</td>
    </tr>
    <tr>
      <td>Tensión de funcionamiento</td>
      <td>24 V CC</td>
    </tr>
    <tr>
      <td>Método de control</td>
      <td>PC</td>
    </tr>
    <tr>
      <td>Intervalo de temperatura de funcionamiento recomendado</td>
      <td>0°C ~ 40°C</td>
    </tr>
  </tbody>
</table>

## Lista de materiales (BOM)

| Componente | Cantidad | Incluido |
| -- | -- | -- |
| Brazo robótico reBot Arm B601-DM | 1 | ✅ |
| Puente serie USB2CAN | 1 | ✅ |
| Adaptador de corriente (24 V) | 1 | ✅ |
| Cable USB-C | 1 | ✅ |
| Pinza | 1 | ✅ |

## Requisitos del entorno

:::caution Requisito previo: completa primero la guía de inicio rápido del brazo
Antes de continuar con este tutorial, **debes** completar íntegramente la **[guía de inicio rápido de reBot Arm B601-DM](/es/rebot_b601_dm_getting_started)**, incluidos los siguientes pasos:

- Desembalaje del hardware, cableado y lista de comprobación de encendido
- Permisos del dispositivo serie / CAN (`sudo chmod 666 /dev/ttyACM0` o `/dev/can0`)
- Calibración del cero de todas las articulaciones (`2_zero_and_read.py`) y verificación de que el brazo puede recibir órdenes en modo MIT / POS_VEL

Este tutorial presupone que el brazo ya responde en el bus, que las articulaciones están calibradas a cero y que el operador conoce los límites de seguridad pertinentes. Omitir la guía de inicio rápido puede provocar una configuración incorrecta de los motores, el bloqueo de las articulaciones o la caída del brazo.
:::

| Elemento | Requisito |
| ------ | ------------- |
| **Python** | 3.10+ |
| **Sistema operativo** | Ubuntu (se recomienda Ubuntu 24.04 LTS) |
| **Interfaz de comunicación** | Puente serie USB2CAN o interfaz CAN |

---

## Pasos de instalación

<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>Instalar uv (si no está instalado)</h4>
<p className="rebot-step-label">Paso 1</p>

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

Después de la instalación, ejecuta el siguiente comando para verificar que `uv` está disponible:

```bash
uv --version
```

Si la instalación se realizó correctamente, deberías ver una salida similar a la siguiente (la versión y la plataforma pueden variar):

```text
uv 0.11.31 (x86_64-unknown-linux-gnu)
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4>Sincronizar el entorno (instalar todas las dependencias)</h4>
<p className="rebot-step-label">Paso 2</p>

```bash
git clone https://github.com/Seeed-Projects/reBotArm_control_py.git
cd reBotArm_control_py
uv sync
```

:::tip
`uv sync` creará automáticamente un entorno virtual (si no existe) e instalará todas las dependencias según `pyproject.toml` y `uv.lock`.
:::

</div>
</section>
</div>

## Ajuste de los parámetros del controlador MIT / POS_VEL {#tune-controller-params}

Esta sección explica **cómo modificar** los parámetros del controlador de cada articulación del brazo en **modo MIT** y **modo POS_VEL**, y cómo aplicar los cambios.

:::tip Esta sección solo explica «dónde y cómo cambiar», no «qué valor usar»
Los parámetros adecuados solo pueden obtenerse mediante el **ajuste en el hardware**. Esta sección solo explica dónde se encuentran los parámetros, qué controla cada campo y cómo aplicar y verificar los cambios. Para conocer estrategias de ajuste específicas (por ejemplo, prueba y error o Ziegler‑Nichols), consulta referencias generales sobre control de motores.
:::

### Ubicación del archivo de configuración

| Versión del hardware | Archivo de configuración de motores | Entrada de selección |
| --- | --- | --- |
| **reBot Arm B601-DM** (este documento) | `config/rebotarm_dm.yaml` | Establece `hardware_yaml: "rebotarm_dm.yaml"` en `config/rebotarm.yaml` |
| **reBot Arm B601-RS** | `config/rebotarm_rs.yaml` | Establece `hardware_yaml: "rebotarm_rs.yaml"` en `config/rebotarm.yaml` |

:::caution No edites `rebotarm.yaml` directamente
Ese archivo solo contiene una línea, `hardware_yaml: ...`; todos los parámetros de los motores se encuentran en `rebotarm_dm.yaml` / `rebotarm_rs.yaml`.
:::

### Estructura del archivo de configuración

Cada articulación tiene su propia entrada, agrupada por **modo de control**:

```yaml
joints:
  - name: joint1
    motor_id: 0x01
    feedback_id: 0x11
    model: "4340P"
    vendor: "damiao"
    MIT:
      kp: 120.0
      kd: 8.0
    POS_VEL:
      vel_kp: 0.0125
      vel_ki: 0.004
      pos_kp: 150.0
      pos_ki: 0.5
      vlim: 5.0
  # ... joint2 ~ joint6 follow the same structure ...
```

Cómo localizar los parámetros:

- **Por nombre de articulación**: para modificar una articulación, busca el bloque `- name: jointX`;
- **Por modo**: dentro de esa articulación, `MIT:` contiene los parámetros del modo MIT y `POS_VEL:` contiene los parámetros del modo POS_VEL;
- **El modo actual determina qué conjunto se envía**: el script cambia de modo mediante `mode mit` / `mode posvel`; el motor recibe los parámetros del subbloque correspondiente.

### Significado de los campos del modo MIT

| Campo | Función |
| --- | --- |
| `kp` | Ganancia proporcional del lazo de posición: la «rigidez» del seguimiento de la posición objetivo. |
| `kd` | Ganancia de amortiguación del lazo de velocidad: suprime las oscilaciones causadas por el error de posición. |

### Significado de los campos del modo POS_VEL

| Campo | Función |
| --- | --- |
| `vel_kp` | Ganancia proporcional del lazo de velocidad. |
| `vel_ki` | Ganancia integral del lazo de velocidad. |
| `pos_kp` | Ganancia proporcional del lazo de posición. |
| `pos_ki` | Ganancia integral del lazo de posición (solo presente en algunas configuraciones de fabricantes). |
| `vlim` | Límite de velocidad, restringe la velocidad máxima de movimiento. |

:::warning Las definiciones de los campos varían según el fabricante
Los motores Damiao (DM) y Robostride (RS) utilizan unidades diferentes en la capa de protocolo, por lo que **un mismo nombre de campo no permite comparar valores entre fabricantes**. Modificar `vel_kp` de RS y modificar `vel_kp` de DM son acciones distintas. Interpreta cada archivo YAML según su propio orden de campos y no compares valores entre archivos de configuración.
:::

:::caution Limita el alcance de las pruebas antes del ajuste
Los cambios grandes de `kp` / `kd` en varias articulaciones pueden causar oscilaciones inmediatas, sobrecorriente o colisiones contra los topes mecánicos si la dirección o el signo de alguna articulación es incorrecto. Antes del ajuste, despeja el espacio de trabajo del brazo y planifica las pruebas **de una articulación y un modo a la vez, en pequeños incrementos**.
:::

### Procedimiento de edición

1. **Detén cualquier script en ejecución**. Si el motor está habilitado al editar el archivo YAML, los cambios no se aplican inmediatamente y es fácil provocar un comportamiento incoherente.
2. **Edita el archivo YAML correspondiente**:

   ```bash
   # Example for DM
   vim config/rebotarm_dm.yaml
   ```

   - Cambia únicamente la articulación que necesites ajustar (por ejemplo, `joint1`); no modifiques las demás;
   - Dentro de una articulación, cambia únicamente el modo que necesites ajustar (MIT o POS_VEL); no modifiques los campos del otro modo sin motivo.
3. **Conserva la indentación de YAML**: 2 espacios por nivel, con las claves separadas de los valores por `:`. Una indentación incorrecta provoca un error de análisis en `yaml.safe_load` y todos los parámetros volverán a sus valores predeterminados.
4. **Reinicia el script después de guardar**. El archivo YAML se lee una vez al iniciar el script; **los cambios realizados durante la ejecución no surten efecto inmediatamente**.
5. **Verificación de una sola articulación**: utiliza un script como `3_mit_control.py` (MIT) / `4_pos_vel_control.py` (POS_VEL) para verificar el cambio con un **pequeño movimiento de una sola articulación** antes de probar el brazo completo.

### Verificar que el cambio haya surtido efecto

- **Observación durante la ejecución**: habilita el motor en `3_mit_control.py` / `4_pos_vel_control.py` y comprueba `state`; si los parámetros parecen no haber cambiado o el motor se comporta exactamente igual que antes, el archivo YAML se editó incorrectamente o sus valores fueron sustituidos por los predeterminados.
- **Comprobación del YAML**: analízalo directamente con Python e imprime los campos de una articulación para confirmar que los valores coinciden con los que acabas de escribir:

  ```bash
  uv run python -c "import yaml; print(yaml.safe_load(open('config/rebotarm_dm.yaml'))['joints'][0])"
  ```

- **Reversión rápida**: `git checkout config/rebotarm_dm.yaml` restaura los valores predeterminados del repositorio.

---

## Introducción a las herramientas de depuración

:::tip Configuración de permisos
Antes de ejecutar los ejemplos de control de hardware, debes configurar los permisos del dispositivo:

```bash
# Set serial device permissions (Damiao USB2CAN)
sudo chmod 666 /dev/ttyACM0

# Or set CAN device permissions (e.g., can0)
sudo chmod 666 /dev/can0
```

:::
<details className="rebot-demo-details">
<summary>Herramientas de depuración (utilízalas solo cuando se produzca una excepción)</summary>

**Consola de control de un solo motor (`0x01damiao_test.py`)**

Prueba directa de un solo motor mediante el SDK de motorbridge.

**Cómo ejecutar**:

```bash
uv run python example/0x01damiao_test.py
```

**Comandos interactivos**:

| Comando | Descripción |
| ------ | ------ |
| `enable` / `disable` | Habilitar/deshabilitar el motor |
| `set_zero` | Establecer la posición cero |
| `state` | Ver el estado |
| `ping` | Enviar un ping al motor para obtener una respuesta |
| `clear_error` | Borrar los errores del motor |
| `mode <mit/posvel/vel>` | Cambiar el modo de control |
| `mit <pos> [vel] [kp] [kd]` | Comando del modo MIT |
| `posvel <pos> [vlim]` | Comando del modo POS_VEL |
| `vel <velocity>` | Comando del modo de velocidad pura |
| `read_param <id> [type]` | Leer los parámetros del motor |
| `write_param <id> <value> [type]` | Escribir los parámetros del motor |
| `loop` | Entrar en el modo de control en bucle |
| `q` / `quit` | Salir |

---

**Calibración del cero y supervisión de ángulos (`2_zero_and_read.py`)**

Establece automáticamente el cero de todas las articulaciones y muestra sus ángulos en tiempo real.

**Cómo ejecutar**:

```bash
uv run python example/2_zero_and_read.py

# Example Output
-0.12  +0.23  -6.42  +41.74  -0.45  -0.01  -0.01
```

---
</details>

<div className="rebot-step-flow">
<section className="rebot-step-item rebot-step-item--optional">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4>Modo de control MIT (alternativa en reBot DM, consulta opcional; se recomienda POS_VEL)</h4>
<p className="rebot-step-label">Demostración 3 · 3_mit_control.py</p>

:::warning Opcional: MIT es el modo alternativo en DM
Para el **reBot Arm B601-DM**, POS_VEL (posición-velocidad) suele ser el modo de control de articulaciones más adecuado; el protocolo del motor Damiao admite de forma nativa el control híbrido de posición y velocidad con limitación de velocidad integrada. El modo MIT suele requerir un ajuste más cuidadoso de `kp` / `kd`.

Este ejemplo no es necesario para completar el tutorial. A menos que necesites depurar específicamente el modo MIT, **omite este ejemplo** y utiliza el ejemplo de POS_VEL que aparece a continuación. Si tu objetivo es lograr un movimiento suave del efector final a lo largo de una trayectoria planificada, ve directamente a [Control de cinemática inversa con trayectoria suave (`8_arm_traj_control.py`)](#demo8-control-de-trayectoria).
:::

Introduce los ángulos objetivo de todas las articulaciones para controlar los motores en modo MIT, que suele utilizarse para el control de fuerza, el control de impedancia o situaciones que requieren una respuesta dinámica elevada.

:::danger Antes de ejecutar: este ejemplo no incluye planificación de trayectorias suaves
Este ejemplo envía los ángulos objetivo de las articulaciones directamente a los motores, **sin planificación de la trayectoria ni de la velocidad**. Un cambio grande en el objetivo puede provocar un movimiento brusco a alta velocidad y activar la protección contra sobrecorriente.

- Ejecútalo solo cuando necesites verificar el control de articulaciones MIT de bajo nivel. Comienza moviendo una sola articulación entre 5 y 10 grados y, tras confirmar la respuesta y la dirección, aumenta el cambio gradualmente;
- Si necesitas una trayectoria suave completa, omite este ejemplo y ve a [Control de cinemática inversa con trayectoria suave (`8_arm_traj_control.py`)](#demo8-control-de-trayectoria);
- Despeja el espacio de trabajo del brazo antes de ejecutarlo y asegúrate de poder cortar la alimentación inmediatamente.
:::

<details className="rebot-demo-details">
<summary>Desplegar instrucciones de ejecución (opcional)</summary>

**Cómo ejecutar**:

```bash
uv run python example/3_mit_control.py
> 30 0 0 0 0 0 0 # Control motor 1 to rotate 30 degrees
> state
  pos (deg): ['+29.99', '+0.00', '-45.00', '+0.00', '+0.00', '+0.00']
> q # Exit system
```

</details>

</div>
</section>

<section className="rebot-step-item rebot-step-item--optional">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">
<h4>Modo de control de posición y velocidad</h4>
<p className="rebot-step-label">Demostración 4 · 4_pos_vel_control.py</p>

Introduce los ángulos objetivo de todas las articulaciones para controlar los motores en el modo híbrido POS_VEL (posición-velocidad). La limitación de velocidad integrada de Damiao puede reducir el impacto de los cambios de objetivo, pero este ejemplo no proporciona por sí mismo una planificación completa de trayectorias suaves.

:::danger Opcional: la limitación de velocidad no equivale a una planificación completa de la trayectoria
Aunque POS_VEL es el modo de control de articulaciones recomendado para DM, este ejemplo sigue actualizando directamente los objetivos de posición de las articulaciones y no planifica la trayectoria intermedia. Un cambio grande en el objetivo aún puede provocar un movimiento brusco, una colisión o una sobrecorriente.

- Este ejemplo no es necesario para completar el tutorial. Si solo necesitas un movimiento suave del efector final, **omite este ejemplo** y ve directamente a [Control de cinemática inversa con trayectoria suave (`8_arm_traj_control.py`)](#demo8-control-de-trayectoria);
- Al verificar el control de articulaciones POS_VEL, comienza moviendo una sola articulación entre 5 y 10 grados y después aumenta gradualmente el cambio del objetivo;
- Despeja el espacio de trabajo del brazo antes de ejecutarlo y asegúrate de poder cortar la alimentación inmediatamente.
:::

<details className="rebot-demo-details">
<summary>Desplegar instrucciones de ejecución (opcional)</summary>

**Cómo ejecutar**:

```bash
uv run python example/4_pos_vel_control.py
> 30 0 0 0 0 0 0 # Control motor 1 to rotate 30 degrees
> state
  pos (deg): ['+29.99', '+0.00', '-45.00', '+0.00', '+0.00', '+0.00']
> q # Exit system
```

</details>

</div>
</section>
</div>

---

## Pruebas de cinemática

<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">5</span>
<div className="rebot-step-content">
<h4>Prueba de cinemática directa</h4>
<p className="rebot-step-label">Demostración 5 · 5_fk_test.py</p>

Calcula la pose del efector final a partir de los ángulos de las articulaciones.

**Entrada**: 6 ángulos de articulación (grados)

**Salida**:

- Posición del efector final (X, Y, Z) — Unidad: metros
- Matriz de rotación (3×3)
- Ángulos de Euler (alabeo/cabeceo/guiñada) — Unidad: grados

**Ejemplo**:

```bash
uv run python example/5_fk_test.py
> 0 0 0 0 0 0
====================================================
  Result / Result
====================================================
  Joint angles (deg): [0. 0. 0. 0. 0. 0.]
  End-effector position (m):
    X = +0.260306
    Y = +0.000000
    Z = +0.191701
  Rotation matrix (R_world^end):
    [+1.000000  +0.000000  -0.000007]
    [+0.000000  +1.000000  +0.000100]
    [+0.000007  -0.000100  +1.000000]
  Euler XYZ (roll, pitch, yaw) [deg]:
    roll   = -0.0057
    pitch  = -0.0004
    yaw    = +0.0000
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">6</span>
<div className="rebot-step-content">
<h4>Prueba de cinemática inversa</h4>
<p className="rebot-step-label">Demostración 6 · 6_ik_test.py</p>

Calcula los ángulos de las articulaciones a partir de la pose deseada del efector final.

**Formato de entrada**:

- Solo posición: `<x> <y> <z>` (metros)
- Posición + orientación: `<x> <y> <z> <roll> <pitch> <yaw>` (grados)

**Ejemplo**:

```bash
uv run python example/6_ik_test.py

# Usage A
> 0.28 0 0.3  # Position only
====================================================
  Result / Result
====================================================
  Target position : [+0.2800, +0.0000, +0.3000] m
  Converged : Yes
  Iterations: 2000
  Position error: 5.62e-17 m
  Joint angles (deg) [first 6 control joints]:
    joint1     =  -0.0003 deg  (-0.0000 rad)
    joint2     = -22.9687 deg  (-0.4009 rad)
    joint3     = -24.2191 deg  (-0.4227 rad)
    joint4     =  +1.2508 deg  (+0.0218 rad)
    joint5     =  -0.0003 deg  (-0.0000 rad)
    joint6     =  +0.0057 deg  (+0.0001 rad)

# Usage B
> 0.28 0 0.3 0 1 0       # Position + Orientation
====================================================
  Result / Result
====================================================
  Target position   : [+0.2800, +0.0000, +0.3000] m
  Target orientation : [+0.00, +1.00, +0.00] deg
  Converged  : Yes
  Iterations: 2000
  Position error: 6.28e-17 m
  Joint angles (deg) [first 6 control joints]:
    joint1     =  -0.0003 deg  (-0.0000 rad)
    joint2     = -23.3968 deg  (-0.4084 rad)
    joint3     = -25.3018 deg  (-0.4416 rad)
    joint4     =  +2.9054 deg  (+0.0507 rad)
    joint5     =  -0.0003 deg  (-0.0000 rad)
    joint6     =  +0.0057 deg  (+0.0001 rad)
```

</div>
</section>

<section className="rebot-step-item rebot-step-item--optional">
<span className="rebot-step-number">7</span>
<div className="rebot-step-content">
<h4>Control de cinemática inversa en modo MIT</h4>
<p className="rebot-step-label">Demostración 7 · 7_arm_ik_control.py</p>

Usa la cinemática inversa (IK) en modo MIT para especificar las coordenadas 3D (X, Y, Z) y la orientación (ángulos de Euler) a las que debe desplazarse el efector final del brazo robótico.

**Formato de entrada**:

- Solo posición: `<x> <y> <z>` (metros)
- Posición + orientación: `<x> <y> <z> <roll> <pitch> <yaw>` (grados)
- Introduce `state`: muestra los valores reales actuales en radianes de cada articulación.
- Introduce `end_state`: muestra las coordenadas reales actuales (m) y los ángulos de Euler (rad) del efector final en el espacio.

:::danger Opcional: este ejemplo no incluye planificación de trayectoria suave
Este ejemplo envía la solución de IK directamente como objetivo de las articulaciones, **sin planificación de ruta ni de velocidad**. Un cambio grande en la pose objetivo puede provocar un movimiento repentino a alta velocidad y activar la protección contra sobrecorriente.

- Este ejemplo no es necesario para completar el tutorial. En la mayoría de los casos, **omite este ejemplo** y utiliza la siguiente sección, [Control de IK con trayectoria suave (`8_arm_traj_control.py`)](#demo8-control-de-trayectoria), que incluye planificación de aceleración y desaceleración con sacudida mínima;
- Ejecútalo solo cuando necesites comparar o depurar el control de IK sin planificación de trayectoria. Mantén el primer objetivo a una distancia de entre 5 y 10 cm de la posición actual del efector final;
- Antes de ejecutarlo, confirma que la pose objetivo sea alcanzable, despeja el espacio de trabajo de personas y obstáculos y asegúrate de poder cortar la alimentación inmediatamente.
:::

<details className="rebot-demo-details">
<summary>Desplegar instrucciones de ejecución (opcional)</summary>

**Cómo ejecutarlo**:

```bash
uv run python example/7_arm_ik_control.py

#Usage A
> 0.3 0.0 0.4 # Position only (orientation defaults to 0), move the arm end-effector to 0.3 meters forward and 0.4 meters above.

#Usage B
> 0.3 0.0 0.4 0.0 0.0 0.5 # Control both position and orientation: move to the specified position while rotating the wrist yaw angle by 0.5 radians.

> ctrl + c # Return to zero position and exit system
```

</details>

</div>
</section>

<section className="rebot-step-item rebot-step-item--recommended">
<span className="rebot-step-number">8</span>
<div className="rebot-step-content">
<h4 id="demo8-traj-control">Control de cinemática inversa con trayectoria suave</h4>
<p className="rebot-step-label">Demostración 8 · 8_arm_traj_control.py</p>

Usa la cinemática inversa (IK) en modo MIT para planificar automáticamente una trayectoria de movimiento uniforme o con aceleración y desaceleración suaves dentro del tiempo objetivo, evitando vibraciones intensas en las articulaciones.

**Formato de entrada**:

- Solo posición: `<x> <y> <z>` (metros)
- Posición + orientación: `<x> <y> <z> <roll> <pitch> <yaw>` (grados)
- Posición + orientación + tiempo (valor predeterminado 2.0): `<x> <y> <z> <roll> <pitch> <yaw> <time>` (grados)
- Introduce `state`: muestra los valores reales actuales en radianes de cada articulación.
- Introduce `end_state`: muestra las coordenadas reales actuales (m) y los ángulos de Euler (rad) del efector final en el espacio.

**Cómo ejecutarlo**:

```bash
uv run python example/8_arm_traj_control.py

#Usage A
> 0.3 0.0 0.4 # Position only, orientation defaults to 0, default movement time is 2.0 seconds

#Usage B
> 0.3 0.0 0.4 0.0 0.0 0.5 # Control both position and orientation: move to the specified position while rotating the wrist yaw angle by 0.5 radians, default movement time is 2.0 seconds

#Usage C
> 0.3 0.0 0.4 0.0 0.0 0.0 5.0 # Move the arm to the specific position and specify 5.0 seconds to slowly move there. (Note: If entering time, the preceding orientation parameters 0 0 0 cannot be omitted)

> ctrl + c # Return to zero position and exit system
```

:::tip ¿Qué ocurre si observo una desviación de la pose?
Si observas que la **pose leída del efector final** difiere de la **pose objetivo indicada**, y la **pose en sí es alcanzable** (no está fuera del espacio de trabajo ni en una singularidad), es probable que el problema esté en los parámetros del controlador MIT / POS_VEL. En ese caso, consulta la sección anterior [Ajuste de los parámetros del controlador MIT / POS_VEL](#ajustar-parámetros-del-controlador) y ajusta manualmente `kp` / `kd`, etc., siguiendo el enfoque de «una articulación, modo por modo, en pasos pequeños»; una vez ajustados, vuelve a este ejemplo para verificarlo.
:::

</div>
</section>
</div>

---

## Pruebas de compensación de gravedad

<div className="rebot-step-flow">
<section className="rebot-step-item rebot-step-item--caution">
<span className="rebot-step-number">9</span>
<div className="rebot-step-content">
<h4>Control de compensación de gravedad: versión básica</h4>
<p className="rebot-step-label">Demostración 9 · 9_gravity_compensation.py</p>

Usa el modelo dinámico de Pinocchio para compensar la gravedad en las articulaciones.

**Ley de control**:

```
tau = g(q)          — Gravity feedforward
pos = current motor position   — Joint position follows current position
kp = 2,  kd = 1     — Unified stiffness/damping for all joints
```

**Comportamiento esperado**:

- El brazo puede «flotar» en cualquier pose
- No caerá por su propio peso al soltarlo
- Se puede mover manualmente a cualquier posición

:::caution La salida normal realiza un retorno seguro a la posición inicial
Cuando detienes el script normalmente con `Ctrl+C`, primero detiene el control de compensación de gravedad y mantiene la pose actual con ganancias de rigidez y prealimentación de gravedad. Después devuelve el brazo a cero mediante una trayectoria de sacudida mínima; solo cuando se completa el retorno a la posición inicial desconecta y desactiva los motores.

El retorno automático a la posición inicial depende de la ejecución normal del programa, la comunicación y la alimentación. Mantén a las personas y los obstáculos fuera del espacio de trabajo del brazo y prepárate para sostenerlo durante el retorno. Un fallo de comunicación, una pérdida inesperada de alimentación o una terminación forzada pueden impedir que se complete la secuencia de protección; corta la alimentación inmediatamente si se produce un movimiento anómalo.
:::

**Cómo ejecutarlo**:

```bash
uv run python example/9_gravity_compensation.py
```

**Salida**:

- Visualización en tiempo real del par deseado para cada articulación (N·m)
- Pulsa `Ctrl+C` para detener y desconectar

:::tip Ajuste de la compensación de cada articulación
Si algunas articulaciones presentan una compensación insuficiente o excesiva debido a la fricción estructural o a diferencias de montaje, puedes aplicar un factor de escala adicional al elemento correspondiente del arreglo `tau_g` en el código:

```python
tau_g[x] *= y  # x is the joint motor id, y is the compensation factor, usually starting from 1
# This compensation is generally only used for joints 2 and 3
```

Por ejemplo, `tau_g[2] *= 1.2` significa aumentar un 20 % el par de compensación de gravedad de la articulación 2. Se recomienda ajustar cada elemento según el efecto de flotación real para evitar cambios demasiado grandes de una sola vez.
:::

</div>
</section>

<section className="rebot-step-item rebot-step-item--caution">
<span className="rebot-step-number">10</span>
<div className="rebot-step-content">
<h4>Control de compensación de gravedad: versión con bloqueo por velocidad del efector final</h4>
<p className="rebot-step-label">Demostración 10 · 10_gravity_compensation_lock.py</p>

Basado en la compensación de gravedad básica, añade detección de velocidad del efector final y un mecanismo de bloqueo del ángulo de las articulaciones.

**Ley de control**:

```
tau = g(q) + integral_term    — Gravity feedforward + integral term
pos = q_target                 — Target joint angle (locked or updated)
kp = 8.0,  kd = 1.0           — Enhanced stiffness/damping
```

**Lógica de bloqueo**:

- Cuando la velocidad lineal del efector final es `||v_ee|| < 0.04 m/s` y la velocidad angular es `||w_ee|| < 0.08 rad/s`:
  - El ángulo objetivo de la articulación `q_target` permanece bloqueado
  - El brazo robótico se bloquea en la posición actual
- Cuando la velocidad del efector final supera el umbral:
  - `q_target` se actualiza al ángulo actual de la articulación
  - Permite empujar manualmente para cambiar de posición

**Comportamiento esperado**:

- El brazo robótico se bloquea en la posición actual y requiere fuerza para cambiar el ángulo objetivo
- Más estable que la versión básica, adecuado para situaciones que requieren mantener la pose

:::caution La salida normal realiza un retorno seguro a la posición inicial
Cuando detienes el script normalmente con `Ctrl+C`, primero detiene el control de compensación de gravedad y mantiene la pose actual con ganancias de rigidez y prealimentación de gravedad. Después devuelve el brazo a cero mediante una trayectoria de sacudida mínima; solo cuando se completa el retorno a la posición inicial desconecta y desactiva los motores.

El retorno automático a la posición inicial depende de la ejecución normal del programa, la comunicación y la alimentación. Mantén a las personas y los obstáculos fuera del espacio de trabajo del brazo y prepárate para sostenerlo durante el retorno. Un fallo de comunicación, una pérdida inesperada de alimentación o una terminación forzada pueden impedir que se complete la secuencia de protección; corta la alimentación inmediatamente si se produce un movimiento anómalo.
:::

**Cómo ejecutarlo**:

```bash
uv run python example/10_gravity_compensation_lock.py
```

**Salida**:

- Visualización en tiempo real del estado de bloqueo (BLOQUEADO / ACTUALIZACIÓN)
- Velocidad lineal y velocidad angular del efector final
- Par de compensación de gravedad para cada articulación (N·m)
- Pulsa `Ctrl+C` para detener y desconectar

:::tip Ajuste de la compensación de cada articulación
Si algunas articulaciones presentan una compensación insuficiente o excesiva debido a la fricción estructural o a diferencias de montaje, puedes aplicar un factor de escala adicional al elemento correspondiente del arreglo `tau_g` en el código:

```python
tau_g[x] *= y  # x is the joint motor id, y is the compensation factor, usually starting from 1
# This compensation is generally only used for joints 2 and 3
```

Por ejemplo, `tau_g[2] *= 1.2` significa aumentar un 20 % el par de compensación de gravedad de la articulación 2. Se recomienda ajustar cada elemento según el efecto de flotación real para evitar cambios demasiado grandes de una sola vez.
:::

**Configuración de pruebas de seguridad**:
Puedes modificar la lista `ENABLED_JOINTS` al principio del script para habilitar únicamente las articulaciones especificadas para las pruebas de seguridad:

```python
ENABLED_JOINTS = ["joint1"]  # Enable only joint1
```

</div>
</section>
</div>

---

## Amortiguación guiada a mano y retorno por resorte

Ejecuta una demostración a la vez desde la raíz del repositorio `reBotArm_control_py`. El puerto serie predeterminado es `/dev/ttyACM0`. Para `/dev/ttyACM1`, añade `--channel /dev/ttyACM1` al comando.

Las demostraciones 11 y 12 incluyen en `urdf/DM/identified/` un ajuste de referencia para un B601-DM con su pinza original vacía. No es necesaria ninguna descarga adicional. Usa `--dry-run` para comprobar el modelo y la configuración seleccionados sin conexión y, después, `--preflight` para realizar una comprobación de solo lectura del hardware. El ajuste de referencia procede de un solo brazo. Verifica las posiciones cero, la pinza y la carga de tu propio brazo antes de usarlo.

Para usar un ajuste para tu brazo, coloca `dm_real_identified_params.npz` y su correspondiente `ReBot_Arm_DM_fixed_gripper.urdf` en `calibration/dm/`. Ambas demostraciones dan prioridad a este par frente al ajuste incluido. También puedes seleccionar explícitamente un NPZ con `--params FILE`. Si el par local está incompleto o falla la validación, el programa termina antes de conectarse a los motores.

:::caution Antes de empezar
Calibra las posiciones cero, cierra los demás programas que utilicen el puerto serie y vacía la pinza. Despeja las trayectorias para el guiado manual y el retorno a cero. Mantén colocado un soporte independiente que sostenga el peso del brazo. **Los seis motores están habilitados incluso cuando el panel muestra `OFF`. Dentro del rango normal de movimiento, solo permanece activa la compensación de gravedad en `OFF`.**
:::

Ambas demostraciones abren el panel de ajuste de forma predeterminada. Haz clic en **中文** en la esquina superior derecha para cambiar al chino. También puedes escribir comandos en el terminal que ejecuta el script y pulsar Enter. La demostración 11 y el modo de guiado manual de la demostración 12 aceptan `--no-ui`. El banco aislado requiere el panel.

<div className="rebot-step-flow">
<section className="rebot-step-item rebot-step-item--caution">
<span className="rebot-step-number">11</span>
<div className="rebot-step-content">
<h4>Compara el guiado manual con la amortiguación desactivada y activada</h4>
<p className="rebot-step-label">Demostración 11 · 11_dm_hand_guided_damping.py</p>

```bash
.venv/bin/python example/11_dm_hand_guided_damping.py
```

1. **La amortiguación comienza desactivada (`OFF`).** Sujeta el mango y espera a que aparezca `手动拖动已就绪` (listo para el guiado manual). Empuja lentamente una distancia corta, vuelve a la posición inicial y mantén el brazo inmóvil.
2. **Escribe `on` o haz clic en Enable damping.** Cuando veas `ON`, repite el movimiento a la misma velocidad y en la misma dirección. Compara la resistencia. Detente y repite el movimiento un poco más rápido. Deberías notar más resistencia.
3. **Mantén el brazo inmóvil y escribe `off` o haz clic en Disable damping.** Repite el movimiento. Puedes alternar entre `on` y `off` cada vez que te detengas para comparar la sensación en el mango.
4. Sigue las instrucciones de [Retorno a cero y salida](#retorno-a-cero-y-salida). Confirma que los seis motores estén deshabilitados antes de iniciar la demostración 12.

Si la amortiguación estaba en `ON` cuando una articulación superó un límite, se reanuda automáticamente cuando todas las articulaciones vuelven a estar dentro del rango. Escribe `off` mientras estén fuera de los límites para cancelar la recuperación automática.

</div>
</section>
<section className="rebot-step-item rebot-step-item--caution">
<span className="rebot-step-number">12</span>
<div className="rebot-step-content">
<h4>Selecciona un modo de impedancia y establece una pose de referencia</h4>
<p className="rebot-step-label">Demostración 12 · 12_dm_cartesian_impedance.py</p>

**El modo predeterminado requiere un dispositivo de prueba aislado. No muevas el brazo con la mano.** Cada articulación utiliza una rigidez de 3,0 N·m/rad, una amortiguación de 0,10 N·m·s/rad y un límite de par añadido de 5,0 N·m. La compensación de gravedad se aplica por separado. El efector final utiliza amortiguación basada en la masa con una relación de 0,6. El Kd base es cero en las seis articulaciones.

Comprueba la configuración del banco sin conexión. Si no hay un ajuste local, el terminal debería mostrar `DM 内置参考辨识参数` (ajuste de referencia DM incluido).

```bash
.venv/bin/python example/12_dm_cartesian_impedance.py --dry-run
```

**Inicio del banco aislado.** Verifica que la protección independiente contra caídas y la parada de emergencia estén listas. Despeja el área de trabajo y la trayectoria de retorno. Ejecuta el siguiente comando e introduce `BENCH` cuando se solicite. Cualquier otra entrada cancela el inicio.

```bash
.venv/bin/python example/12_dm_cartesian_impedance.py
```

Espera a que aparezca `隔离台架已就绪` (banco aislado listo). La impedancia comienza en `OFF`. Cuando el dispositivo esté inmóvil, introduce `on` para capturar la pose de referencia. Utiliza únicamente el dispositivo para desplazar el brazo. Mantén a todas las personas fuera del área de trabajo e introduce `off` cuando el brazo esté inmóvil para desactivar la impedancia.

**Guiado manual.** Ejecuta el siguiente comando por separado. Este modo utiliza de forma predeterminada una rigidez articular de 2,5 N·m/rad y una amortiguación articular de 0,08 N·m·s/rad. El límite de par añadido comienza en 0,80 N·m y no puede superar 1,50 N·m. Los siguientes pasos solo se aplican al guiado manual.

```bash
.venv/bin/python example/12_dm_cartesian_impedance.py --hand-guided
```

1. **La impedancia comienza desactivada (`OFF`).** Sujeta el mango y espera a que aparezca `手动拖动已就绪` (listo para el guiado manual). Elige una posición dentro de los límites articulares con espacio para moverse en todas las direcciones. Ajusta la orientación y mantén el brazo inmóvil.
2. **Escribe `on` o haz clic en Enable impedance.** La posición y orientación actuales del mango se convierten en la pose de referencia. Empuja suavemente una distancia corta y mantén el brazo inmóvil para sentir la fuerza de retorno. Reduce gradualmente la presión y observa cómo el mango se mueve hacia la referencia.
3. **Mantén el brazo inmóvil y escribe `off` o haz clic en Disable impedance.** La fuerza de retorno del resorte se detiene. Muévete a una nueva pose, mantén el brazo inmóvil y escribe `on` de nuevo para restablecer la referencia.

De forma predeterminada, el brazo utiliza impedancia del efector final y resortes en las seis articulaciones. Para probar únicamente la impedancia del efector final, añade `--no-joint-impedance` al iniciar. Cuando una articulación supera un límite, los resortes permanecen desactivados. Devuelve el brazo al rango permitido y mantenlo inmóvil antes de escribir `on` de nuevo.

</div>
</section>
</div>

### Retorno a cero y salida

Espera a que el brazo se detenga y despeja la trayectoria de retorno. Escribe `q` y pulsa Enter, o haz clic en **Home and exit**. **Cerrar el panel también solicita un retorno a cero.** Si ves `启动暂停` (inicio pausado), sujeta el brazo sin moverlo y sal como se describe arriba.

:::warning Un tiempo de espera agotado durante el retorno puede deshabilitar los motores inmediatamente
Un fallo de retroalimentación o un tiempo de espera agotado durante el retorno pueden deshabilitar los motores inmediatamente. Verifica por separado que el brazo haya llegado a cero y que el terminal muestre `已从新反馈确认六轴失能` (la retroalimentación reciente confirma que los seis motores están deshabilitados). Si alguno de los resultados no está claro, mantén el soporte en su lugar y revisa `logs/dm_cartesian_*.feedback.txt` de la ejecución actual.
:::

---

## Entorno de simulación

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/meshcat_DM.png" alt="MeshCat simulation of the reBot Arm B601-DM" />
</div>

:::tip Dirección del visor web de MeshCat
Después de iniciar una simulación, el terminal muestra la URL de acceso real. La predeterminada es `http://127.0.0.1:7000/static/`; si el puerto está ocupado, MeshCat prueba automáticamente el siguiente puerto, así que utiliza la URL mostrada en el terminal.
:::

<div className="rebot-step-flow">
<section className="rebot-step-item rebot-step-item--simulation">
<span className="rebot-step-number">S1</span>
<div className="rebot-step-content">
<h4>Simulación de cinemática directa</h4>
<p className="rebot-step-label">Demostración de simulación 1 · sim/fk_sim.py</p>

Simulación interactiva de cinemática directa: visualiza la pose del brazo robótico introduciendo ángulos articulares en MeshCat.

**Cómo ejecutar**:

```bash
uv run python example/sim/fk_sim.py
```

**Comandos interactivos**:

- Introduce 6 ángulos articulares (grados), separados por espacios
- Ejemplo: `0 0 0 0 0 0`
- Ejemplo: `45 -30 15 -60 90 -180`
- `q`/`quit`/`exit`: Salir

**Características**:

- Visualización en tiempo real de la posición y orientación del efector final
- Admite la entrada continua para probar diferentes poses
- Salida formateada de la información de la pose

</div>
</section>

<section className="rebot-step-item rebot-step-item--simulation">
<span className="rebot-step-number">S2</span>
<div className="rebot-step-content">
<h4>Simulación de cinemática inversa</h4>
<p className="rebot-step-label">Demostración de simulación 2 · sim/ik_sim.py</p>

Simulación interactiva de cinemática inversa: calcula automáticamente los ángulos articulares a partir de la pose objetivo y los visualiza.

**Cómo ejecutar**:

```bash
uv run python example/sim/ik_sim.py
```

**Formato de entrada**:

- Solo posición: `x y z` (metros)
- Posición+orientación: `x y z roll pitch yaw` (radianes)

**Ejemplo**:

```bash
> 0.25 0.0 0.25              # Position only
> 0.25 0.0 0.25 0 0 0        # Position+Orientation
```

**Características**:

- Evaluación automática de la convergencia de la cinemática inversa
- Visualización del número de iteraciones y del error
- Actualizaciones en tiempo real de la pose del robot

</div>
</section>

<section className="rebot-step-item rebot-step-item--simulation">
<span className="rebot-step-number">S3</span>
<div className="rebot-step-content">
<h4>Simulación de planificación de trayectorias</h4>
<p className="rebot-step-label">Demostración de simulación 3 · sim/traj_sim.py</p>

Simulación de planificación de trayectorias basada en geodésicas SE(3), que incluye seguimiento CLIK y reproducción de animaciones en MeshCat.

**Cómo ejecutar**:

```bash
uv run python example/sim/traj_sim.py
```

**Comandos interactivos**:

- Entrada: `x y z [roll pitch yaw]` (metros/radianes)
- Pulsa Enter para usar la configuración predeterminada
- `q`: Salir

**Características**:

- Planificación desde la posición actual hasta la posición objetivo
- Uso de un perfil de trayectoria de tirón mínimo
- Visualización en tiempo real de las estadísticas de la trayectoria
- Reproducción completa de la animación de la trayectoria en MeshCat
- Visualización de la trayectoria de referencia (gris) y la trayectoria real (verde)

</div>
</section>

<section className="rebot-step-item rebot-step-item--simulation">
<span className="rebot-step-number">S4</span>
<div className="rebot-step-content">
<h4>Herramienta de visualización</h4>
<p className="rebot-step-label">Demostración de simulación 4 · viz_test.py</p>

Basándose en la visualización de MeshCat y la cinemática inversa, el brazo robótico simulado dibuja gradualmente un corazón y escribe "AMOR" encima.

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/DM_MeshCat_LOVE.png" alt="Heart and LOVE drawing result of viz_test.py" />
</div>

**Funciones principales**:

- Cargar el modelo URDF y mostrar el movimiento del brazo robótico
- Resolver la cinemática inversa punto por punto, siguiendo las trayectorias del corazón y las letras
- La línea gris muestra la trayectoria ideal, mientras que la línea roja muestra progresivamente la trayectoria simulada del efector final
- La pluma se levanta entre los trazos de las letras, por lo que no se dibujan líneas de conexión
- Mostrar el error máximo de posición una vez completado el dibujo

**Comando de ejecución**:

Ejecuta desde el directorio raíz del proyecto:

```bash
uv run python viz_test.py
```

**Pasos**:

1. Abre en un navegador la URL de MeshCat mostrada en el terminal.
2. Vuelve al terminal y pulsa Enter para empezar a dibujar el corazón y AMOR.
3. Una vez completado el dibujo, arrastra en el navegador para ver el resultado desde diferentes ángulos.
4. Pulsa Enter de nuevo para salir del programa.

La trayectoria roja se calcula mediante la cinemática directa del modelo de simulación y no representa mediciones de la máquina real.

</div>
</section>
</div>

---

## Preguntas frecuentes

- **Aparece el error `Permission denied`**
  Asegúrate de haber ejecutado `sudo chmod 666 /dev/ttyACM0` o `sudo chmod 666 /dev/can0` para establecer los permisos del dispositivo.

- **La resolución de la cinemática inversa falla o produce resultados anómalos**
  Comprueba si la pose objetivo está dentro del espacio de trabajo del brazo robótico y asegúrate de que la configuración de los límites articulares sea correcta.

- **La compensación de gravedad no funciona bien**
  Esto puede deberse a errores estructurales y a la precisión del mecanizado. La compensación de gravedad de este proyecto depende de URDF y Pinocchio. Puedes intentar corregir el URDF según los parámetros medidos reales (puedes pedir ayuda a una IA para este paso).

---

## Contacto

- **Soporte técnico**: [Enviar incidencia](https://github.com/Seeed-Projects/reBotArm_control_py/issues)
- **Repositorio del proyecto**: [GitHub](https://github.com/Seeed-Projects/reBotArm_control_py)
- **Foro**: [Foro de Seeed Studio](https://forum.seeedstudio.com/)

---

## Documentos de referencia

- [Documentación oficial de Pinocchio](https://stack-of-tasks.github.io/pinocchio/)
- [Documentación oficial de MeshCat](https://github.com/rdeits/meshcat)
- [SDK de motorbridge](https://github.com/motorbridge/motorbridge)

---

<div align="center">
  <strong>Si este proyecto te resulta útil, ¡danos una estrella!</strong>
</div>
