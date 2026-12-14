---
description: Este tutorial explica cómo utilizar Pinocchio y MeshCat para el análisis y la visualización cinemáticos del brazo robótico reBot Arm B601-RS.
title: B601-RS con Pinocchio
keywords:
  - Pinocchio
  - MeshCat
  - Brazo robótico
  - Robot
  - LeRobot
  - Cinemática
  - Robostride
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp
slug: /rebot_arm_b601_rs_pinocchio_meshcat
sku: 100019336
last_update:
  date: 2026-07-22
  author: LiJie
translation:
  skip: [zh-CN]
createdAt: '2026-06-11'
updatedAt: '2026-10-21'
url: https://wiki.seeedstudio.com/es/rebot_arm_b601_rs_pinocchio_meshcat/
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';

# reBot Arm B601-RS con Pinocchio y MeshCat

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp" alt="reBot Arm B601-RS" />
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
  <strong>Brazo robótico de 6 grados de libertad · Compatibilidad con múltiples motores · Solucionador cinemático · Planificación de trayectorias · Totalmente de código abierto</strong>
</p>

<p align="center">
  <a href="https://github.com/stack-of-tasks/pinocchio">Pinocchio</a> es una biblioteca de código abierto para el análisis y la optimización de la dinámica de robots. Ofrece cálculos eficientes de cinemática directa e inversa, dinámica y planificación de trayectorias.
</p>

<p align="center">
  <a href="https://github.com/rdeits/meshcat">MeshCat</a> es una herramienta de visualización 3D basada en la web que puede mostrar los estados y las trayectorias de movimiento del robot en tiempo real.
</p>

Este proyecto combina las potentes capacidades de cálculo de Pinocchio con la visualización intuitiva de MeshCat, proporcionando un conjunto completo de herramientas de análisis cinemático y depuración para reBot Arm B601-RS.

<GitHubStarButton owner="Seeed-Projects" repo="reBotArm_control_py" />

---

## Características del proyecto

1. **Análisis cinemático completo**
   Admite cálculos de cinemática directa (FK) e inversa (IK), lo que permite determinar en tiempo real la pose del efector final del brazo robótico.

2. **Visualización 3D en tiempo real**
   Muestra en tiempo real el estado y las trayectorias de movimiento del brazo robótico en el navegador mediante MeshCat, sin software adicional.

3. **Planificación y seguimiento de trayectorias**
   Implementa la planificación de trayectorias geodésicas SE(3) y admite el control de seguimiento CLIK (cinemática inversa de lazo cerrado).

4. **Control de compensación de gravedad**
   Calcula los pares gravitacionales de las articulaciones a partir del modelo dinámico de Pinocchio, logrando un efecto de «flotación» para el brazo robótico. Admite tanto la versión básica como la versión con bloqueo de velocidad del efector final.

5. **Control de motores multimodo**
   Admite los modos de control MIT, POS_VEL y VEL, y es compatible con los protocolos de motores Damiao y Robostride.

6. **Código abierto y extensible**
   Todo el código es abierto, lo que permite a los usuarios personalizar los algoritmos de control y los efectos de visualización según sus necesidades.

## Especificaciones

El hardware para este tutorial es proporcionado por [Seeed Studio](https://www.seeedstudio.com/)

| Parámetro | Especificación |
| ----------- | -------------- |
| Modelo de brazo robótico | Kit ensamblado reBot Arm B601-RS con pinza |
| Grados de libertad | 6+1 (con pinza) |
| Alcance | 754.7 mm (con pinza) / 587.5 mm (sin pinza) |
| Capacidad de carga | Carga nominal de 2.5 kg / Carga máxima de 5 kg |
| Rango de movimiento de las articulaciones | J1: ±150° / J2: 220° ~ 0° / J3: 220° ~ 0° / J4: ±90° / J5: ±90° / J6: ±180° / Pinza: 345° ~ 0° |
| Repetibilidad | 0.1 mm |
| Peso propio | 6.7 kg |
| Servomotores | RobStride 06 × 3 / RobStride 00 × 4 |
| Comunicación | Bus CAN a 1 Mbps |
| Tensión de funcionamiento | CC 48V |
| Fuente de alimentación | CC 48V 15A |
| Temperatura de funcionamiento | -20°C ~ 50°C |
| Método de control | PC |

### Plataformas de software compatibles

| Plataforma | Estado de compatibilidad |
| ---------- | --------------- |
| ROS1 | ✅ |
| MoveIt1 | ✅ |
| ROS2 | ✅ |
| MoveIt2 | ✅ |
| Python | ✅ |
| LeRobot | ✅ |
| Isaac Sim | ✅ |
| Pinocchio | ✅ |

### Parámetros de los motores de las articulaciones

| Parámetro | RobStride 00 | RobStride 06 |
| ----------- | -------------- | -------------- |
| Tensión nominal | 48V | 48V |
| Corriente nominal | 4.7 Apk ± 10% | 14.3 Apk ± 10% |
| Corriente máxima | 15.5 Apk ± 10% | 57 Apk ± 10% |
| Par nominal | 5 N.m | 11 N.m |
| Par máximo | 14 N.m | 36 N.m |
| Velocidad nominal | 100 rpm ± 10% | 100 rpm ± 10% |
| Velocidad máxima sin carga | 315 rpm ± 10% | 480 rpm ± 10% |
| Relación de reducción | 10 : 1 | 9 : 1 |
| Pares de polos | 28 | — |
| Inductancia del motor | 750 ± 20 μH | 0.165 mH ± 10% |
| Resistencia de línea | 1.5 ± 10% Ω | 0.23 ± 10% Ω |
| Diámetro exterior | 57 mm | 82 mm |
| Altura | 51 ± 1 mm | 49 ± 0.5 mm |
| Peso del motor | 310 g ± 3 g | 621 g |
| Resolución del codificador | 14 bits (absoluto de una vuelta) | |
| Número de codificadores | 2 | |
| Tipo de codificador | Codificador magnético (de una vuelta) | |
| Interfaz de control | CAN a 1 Mbps | |
| Interfaz de depuración | UART a 921600 bps | |
| Modos de control | Modo MIT / Modo de velocidad / Modo de posición / Modo de par | |
| Protección | Protección contra sobretemperatura: la temperatura del termistor del motor supera los 145°C<br />Protección contra subtensión: la tensión del motor es inferior a la tensión de protección de 12V | |

## Lista de materiales (BOM)

| Componente | Cantidad | Incluido |
| ----------- | ---------- | ---------- |
| Brazo robótico reBot Arm B601-RS | 1 | ✅ |
| CANABLE | 1 | ✅ |
| Adaptador de corriente (CC 48V 15A) | 1 | ✅ |
| Cable USB-C | 1 | ✅ |
| Pinza | 1 | ✅ |

## Requisitos del entorno

:::caution Requisito previo: completa primero la guía de inicio rápido del brazo
Antes de continuar con este tutorial, **debes** completar de principio a fin el documento **[Guía de inicio rápido de reBot Arm B601-RS](/es/rebot_b601_rs_getting_started)**, que incluye:

- Desembalaje del hardware, cableado y lista de comprobación de encendido
- Puesta en marcha del canal CAN (`can0` a 1 Mbps) y permisos del dispositivo (`sudo chmod 666 /dev/can0`)
- Calibración a cero de todas las articulaciones (`2_zero_and_read.py`) y verificación de que el brazo puede recibir órdenes en modo MIT / POS_VEL

Este tutorial presupone que el brazo ya responde en el bus CAN, que las articulaciones están calibradas a cero y que el operador conoce los límites de seguridad (mantenerse dentro del **70% del espacio de trabajo alcanzable del brazo**). Omitir la guía de inicio rápido puede provocar una configuración incorrecta de los motores, el bloqueo de las articulaciones o la caída del brazo.
:::

| Elemento | Requisito |
| ------ | ------------- |
| **Python** | 3.10+ |
| **Sistema operativo** | Ubuntu (se recomienda Ubuntu 24.04 LTS) |
| **Interfaz de comunicación** | Interfaz CAN (can0) |
| **Fuente de alimentación** | CC 48V 15A |

:::caution
Mientras el brazo robótico ejecuta los ejemplos, debe funcionar dentro del 70% de su espacio de trabajo alcanzable. Permanecer fuera de ese espacio durante un período prolongado hará que el motor de la segunda articulación active la protección contra bloqueo, lo que provocará la caída del brazo.
:::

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

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4>Cambiar a la configuración de hardware RS</h4>
<p className="rebot-step-label">Paso 3</p>

Esta wiki es para **reBot Arm B601-RS**. Antes de ejecutar cualquier ejemplo, cambia la configuración de hardware en `config/rebotarm.yaml` de la versión DM a la versión RS:

```yaml
# Before modification
hardware_yaml: "rebotarm_dm.yaml"

# After modification
hardware_yaml: "rebotarm_rs.yaml"
```

:::caution
Si no se modifica esta configuración, el programa se comunicará mediante el protocolo de motores Damiao, lo que impedirá que los motores RS se reconozcan o funcionen correctamente.
:::

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">
<h4>Configurar el canal CAN</h4>
<p className="rebot-step-label">Paso 4</p>

:::tip Configuración del canal CAN
Antes de ejecutar ejemplos de control en el equipo real y depurar los motores, debes configurar el canal CAN (para PCAN-USB, debes volver a configurarlo después de reconectarlo):

```bash
# PCAN-USB should usually appear directly as can0 or can1
sudo modprobe peak_usb
ip -br link

# If can0 appears, set the bitrate
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000 
sudo ip link set can0 up    # Bring up can0
```

:::

<details className="rebot-demo-details">
<summary>Herramientas de depuración (utilízalas solo cuando se produzca una excepción)</summary>

**Consola para un solo motor — Robostride RS06 (`0x01rs06_test.py`)**

Utiliza directamente el SDK de motorbridge para probar un solo motor Robostride RS06. Los motores RS06 se comunican mediante el **bus CAN**.

**Comando de ejecución**:

```bash
uv run python example/0x01rs06_test.py
```

**Comandos interactivos**:

| Comando | Descripción |
| --------- | ------------- |
| `enable` / `disable` | Habilitar/Deshabilitar |
| `set_zero` | Establecer la posición cero por software |
| `state` | Ver el estado actual |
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

**Nota**: Los motores Robostride utilizan la interfaz CAN (`can0` por defecto), con el ID de host/retroalimentación establecido en `0xFD` por defecto. Durante las pruebas, es necesario deshabilitar primero el motor y volver a habilitarlo para permitir la lectura y el control normales.

---

**Calibración del cero y supervisión de ángulos (`2_zero_and_read.py`)**

Establece automáticamente las posiciones cero de todas las articulaciones y muestra sus ángulos en tiempo real.

**Comando de ejecución**:

```bash
uv run python example/2_zero_and_read.py

# Example output
-0.12  +0.23  -6.42  +41.74  -0.45  -0.01  -0.01
```

---
</details>

</div>
</section>
</div>

---

## Ajuste de los parámetros del controlador MIT / POS_VEL {#tune-controller-params}

Esta sección explica **cómo modificar** los parámetros del controlador de cada articulación del brazo en los **modos MIT y POS_VEL**, y cómo aplicar los cambios.

:::tip Esta sección solo explica «dónde y cómo cambiar», no «qué valor usar»
Los parámetros adecuados solo pueden obtenerse mediante el **ajuste en el hardware**. Esta sección solo explica dónde se encuentran los parámetros, qué controla cada campo y cómo aplicar y verificar los cambios. Para conocer estrategias de ajuste específicas (por ejemplo, prueba y error o Ziegler‑Nichols), consulta referencias generales sobre control de motores.
:::

### Ubicación del archivo de configuración

| Versión de hardware | Archivo de configuración del motor | Entrada de selección |
| --- | --- | --- |
| **reBot Arm B601-RS** (este documento) | `config/rebotarm_rs.yaml` | Establece `hardware_yaml: "rebotarm_rs.yaml"` en `config/rebotarm.yaml` |
| **reBot Arm B601-DM** | `config/rebotarm_dm.yaml` | Establece `hardware_yaml: "rebotarm_dm.yaml"` en `config/rebotarm.yaml` |

:::caution No edites `rebotarm.yaml` directamente
Ese archivo solo contiene una línea, `hardware_yaml: ...`; todos los parámetros del motor se encuentran en `rebotarm_rs.yaml` / `rebotarm_dm.yaml`.
:::

### Estructura del archivo de configuración

Cada articulación tiene su propia entrada, agrupada por **modo de control**:

```yaml
joints:
  - name: joint1
    motor_id: 0x01
    feedback_id: 0xFD
    model: "rs-06"
    vendor: "robstride"
    MIT:
      kp: 50.0
      kd: 3.0
    POS_VEL:
      vel_kp: 12.0
      vel_ki: 0.1
      pos_kp: 13.0
      vlim: 10.0
  # ... joint2 ~ joint6 follow the same structure ...
```

Cómo localizarlos:

- **Por nombre de articulación**: para modificar una articulación, busca el bloque `- name: jointX`;
- **Por modo**: dentro de esa articulación, `MIT:` contiene los parámetros del modo MIT y `POS_VEL:` contiene los del modo POS_VEL;
- **El modo actual determina qué conjunto se envía**: el script cambia de modo mediante `mode mit` / `mode posvel`; el motor recibe los parámetros del subbloque correspondiente.

### Significado de los campos del modo MIT

| Campo | Función |
| --- | --- |
| `kp` | Ganancia proporcional del bucle de posición: la «rigidez» del seguimiento de la posición objetivo. |
| `kd` | Ganancia de amortiguación del bucle de velocidad: suprime las oscilaciones causadas por el error de posición. |

### Significado de los campos del modo POS_VEL

| Campo | Función |
| --- | --- |
| `vel_kp` | Ganancia proporcional del bucle de velocidad. |
| `vel_ki` | Ganancia integral del bucle de velocidad. |
| `pos_kp` | Ganancia proporcional del bucle de posición (funciona con `vlim` para el control híbrido de posición y velocidad). |
| `vlim` | Límite de velocidad: restringe la velocidad máxima de movimiento. |

:::warning Las definiciones de los campos varían según el fabricante
Los motores Damiao (DM) y Robostride (RS) utilizan unidades diferentes en la capa de protocolo, por lo que **un mismo nombre de campo no es comparable entre fabricantes**. Modificar `vel_kp` de RS y modificar `vel_kp` de DM son cosas distintas. Interpreta cada YAML según su propio orden de campos y no compares valores entre archivos de configuración.
:::

:::caution Limita el alcance de las pruebas antes del ajuste
Los cambios grandes de `kp` / `kd` en varias articulaciones pueden causar oscilaciones inmediatas, sobrecorriente o colisiones contra los topes mecánicos si la dirección o el signo de alguna articulación son incorrectos. Antes del ajuste, despeja el espacio de trabajo del brazo y planifica las pruebas **de una articulación y un modo a la vez, en pequeños pasos**.
:::

### Procedimiento de edición

1. **Detén cualquier script en ejecución**. Si el motor está habilitado mientras editas el YAML, los cambios no se aplican inmediatamente y pueden producirse comportamientos incoherentes.
2. **Edita el archivo YAML correspondiente**:

   ```bash
   # Example for RS
   vim config/rebotarm_rs.yaml
   ```

   - Cambia solo la articulación que necesites ajustar (por ejemplo, `joint1`); no modifiques las demás;
   - Dentro de una articulación, cambia solo el modo que necesites ajustar (MIT o POS_VEL); no modifiques los campos del otro modo sin motivo.
3. **Conserva la sangría de YAML**: 2 espacios por nivel y claves separadas de los valores por `:`. Una sangría incorrecta provoca un error de análisis en `yaml.safe_load` y todos los parámetros vuelven a sus valores predeterminados.
4. **Reinicia el script después de guardar**. El YAML se lee una sola vez al iniciar el script; **las ediciones durante la ejecución no se aplican inmediatamente**.
5. **Verificación de una sola articulación**: utiliza un script como demo3 (MIT) / demo4 (POS_VEL) para verificar el cambio con un **pequeño movimiento de una sola articulación** antes de probar todo el brazo.

### Verificación de la aplicación del cambio

- **Observación durante la ejecución**: habilita el motor en demo3 / demo4 y comprueba `state`; si los parámetros parecen no haber cambiado o el motor se comporta exactamente igual que antes, el YAML se editó incorrectamente o sus valores fueron sustituidos por los predeterminados.
- **Comprobación del YAML**: analízalo directamente con Python e imprime los campos de una articulación para confirmar que los valores coinciden con los que acabas de escribir:

  ```bash
  uv run python -c "import yaml; print(yaml.safe_load(open('config/rebotarm_rs.yaml'))['joints'][0])"
  ```

- **Reversión rápida**: `git checkout config/rebotarm_rs.yaml` restaura los valores predeterminados del repositorio.

---

## Pruebas básicas de control

<div className="rebot-step-flow">
<section className="rebot-step-item rebot-step-item--optional">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4>Control de todas las articulaciones en modo MIT</h4>
<p className="rebot-step-label">Demostración 3 · 3_mit_control.py</p>

Todas las articulaciones utilizan el modo MIT de manera uniforme y envían comandos de control de forma sincronizada en cada ciclo.

**Entrada**: Todos los ángulos de las articulaciones (en grados), separados por espacios. Si hay una pinza configurada, se requiere un ángulo adicional para ella.

:::danger Opcional: este ejemplo no incluye planificación de trayectorias suaves
Este ejemplo envía los ángulos objetivo de las articulaciones directamente a los motores, **sin planificación de trayectoria ni de velocidad**. Un cambio grande del objetivo puede provocar un movimiento repentino a alta velocidad y activar la protección contra sobrecorriente.

- Este ejemplo no es necesario para completar el tutorial. Si buscas un movimiento seguro y suave del brazo, **omite este ejemplo** y ve directamente a [Control de cinemática inversa con trayectoria suave (`8_arm_traj_control.py`)](#demo8-control-de-trayectoria);
- Ejecútalo solo cuando necesites verificar el control de bajo nivel de las articulaciones en modo MIT. Comienza moviendo una articulación solo entre 5 y 10 grados y aumenta el cambio gradualmente después de confirmar la respuesta y la dirección;
- Despeja el espacio de trabajo del brazo antes de ejecutarlo y asegúrate de poder cortar la alimentación inmediatamente.
:::

<details className="rebot-demo-details">
<summary>Mostrar instrucciones de ejecución (opcional)</summary>

**Comando de ejecución**:

```bash
uv run python example/3_mit_control.py
> 30 0 0 0 0 0 # Control motor 1 to rotate 30 degrees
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
<h4>Control de todas las articulaciones en modo POS_VEL (opcional)</h4>
<p className="rebot-step-label">Demostración 4 · 4_pos_vel_control.py</p>

:::warning Opcional: los parámetros predeterminados no garantizan un movimiento suave
Este ejemplo actualiza directamente la posición objetivo de cada articulación y no incluye una planificación completa de la trayectoria. En el **reBot Arm B601-RS**, el modo POS_VEL (posición-velocidad) también requiere un **ajuste independiente de los parámetros** para obtener buenos resultados; sus parámetros predeterminados suelen producir movimientos menos suaves que un modo MIT correctamente ajustado.

Este ejemplo no es necesario para completar el tutorial. A menos que necesites depurar específicamente el modo POS_VEL, **omite este ejemplo** y ve directamente a [Control de cinemática inversa con trayectoria suave (`8_arm_traj_control.py`)](#demo8-control-de-trayectoria). Si lo ejecutas, utiliza solo cambios pequeños del objetivo y mantén a las personas y los equipos fuera del espacio de trabajo del brazo.
:::

Introduce los ángulos objetivo de todas las articulaciones para controlar los motores en el modo híbrido POS_VEL (posición-velocidad). Cuando está correctamente ajustado, este modo puede limitar la velocidad utilizada para alcanzar un ángulo objetivo; el ejemplo en sí no proporciona una planificación completa de trayectorias suaves.

<details className="rebot-demo-details">
<summary>Mostrar instrucciones de ejecución (opcional)</summary>

**Comando de ejecución**:

```bash
uv run python example/4_pos_vel_control.py
> 30 0 0 0 0 0 # Control motor 1 to rotate 30 degrees
> state
  pos (deg): ['+29.99', '+0.00', '-45.00', '+0.00', '+0.00', '+0.00']
> q # Exit system
```

</details>

</div>
</section>
</div>

## Pruebas de cinemática

<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">5</span>
<div className="rebot-step-content">
<h4>Prueba de cinemática directa</h4>
<p className="rebot-step-label">Demostración 5 · 5_fk_test.py</p>

Calcula la pose del efector final a partir de los ángulos de las articulaciones.

**Entrada**: 6 ángulos de articulación (en grados)

**Salida**:

- Posición del efector final (X, Y, Z): unidad en metros
- Matriz de rotación (3×3)
- Ángulos de Euler (alabeo/cabeceo/guiñada): unidad en grados

**Ejemplo**:

```bash
uv run python example/5_fk_test.py
> 0 0 0 0 0 0
> 45 -30 15 -60 90 180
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
> 0.25 0.0 0.15              # Position only
> 0.25 0.0 0.15 0 0 0        # Position + orientation
```

</div>
</section>

<section className="rebot-step-item rebot-step-item--optional">
<span className="rebot-step-number">7</span>
<div className="rebot-step-content">
<h4>Control de cinemática inversa en modo MIT (opcional)</h4>
<p className="rebot-step-label">Demostración 7 · 7_arm_ik_control.py</p>

Utiliza la cinemática inversa (IK) en modo MIT para especificar las coordenadas 3D (X, Y, Z) y la orientación (ángulos de Euler) a las que debe desplazarse el efector final del brazo robótico.

**Formato de entrada**:

- Solo posición: `<x> <y> <z>` (metros)
- Posición + orientación: `<x> <y> <z> <roll> <pitch> <yaw>` (grados)
- Introduce `state`: muestra los valores actuales reales en radianes de cada articulación.
- Introduce `end_state`: muestra las coordenadas actuales reales (m) y los ángulos de Euler (rad) del efector final en el espacio.

:::danger Opcional — Este ejemplo no incluye planificación de trayectoria suave
Este ejemplo envía la solución de IK directamente como objetivo de las articulaciones, **sin planificación de trayectoria ni de velocidad**. Un cambio grande en la pose objetivo puede provocar un movimiento repentino a alta velocidad y activar la protección contra sobrecorriente.

- No es necesario ejecutar este ejemplo para completar el tutorial. En la mayoría de los casos, **omite este ejemplo** y utiliza la siguiente sección, [Control de IK con trayectoria suave (`8_arm_traj_control.py`)](#demostración8-control-de-trayectoria), que incluye planificación de aceleración y desaceleración con tirón mínimo;
- Ejecútalo solo cuando necesites comparar o depurar el control de IK sin planificación de trayectoria. Mantén el primer objetivo a una distancia de entre 5 y 10 cm de la posición actual del efector final;
- Antes de ejecutarlo, confirma que la pose objetivo sea alcanzable, despeja el espacio de trabajo de personas y obstáculos y asegúrate de poder cortar la alimentación inmediatamente.
:::

<details className="rebot-demo-details">
<summary>Mostrar instrucciones de ejecución (opcional)</summary>

**Comando de ejecución**:

```bash
uv run python example/7_arm_ik_control.py

#Usage A
> 0.3 0.0 0.4 # Position only (orientation defaults to 0), move the arm end-effector to 0.3 meters forward and 0.4 meters above.

#Usage B
> 0.3 0.0 0.4 0.0 0.0 0.5 # Control both position and orientation: move to the specified position while rotating the wrist yaw angle by 0.5 radians.

> ctrl + c # Exit system
```

</details>

</div>
</section>

<section className="rebot-step-item rebot-step-item--recommended">
<span className="rebot-step-number">8</span>
<div className="rebot-step-content">
<h4 id="demo8-traj-control">Control de cinemática inversa con trayectoria suave (recomendado)</h4>
<p className="rebot-step-label">Demostración 8 · 8_arm_traj_control.py</p>

Utiliza la cinemática inversa (IK) en modo MIT para planificar automáticamente una trayectoria de movimiento uniforme o con aceleración y desaceleración suaves dentro del tiempo objetivo, evitando vibraciones intensas en las articulaciones.

**Formato de entrada**:

- Solo posición: `<x> <y> <z>` (metros)
- Posición + orientación: `<x> <y> <z> <roll> <pitch> <yaw>` (grados)
- Posición + orientación + tiempo (2.0 por defecto): `<x> <y> <z> <roll> <pitch> <yaw> <time>` (grados)
- Introduce `state`: muestra los valores actuales reales en radianes de cada articulación.
- Introduce `end_state`: muestra las coordenadas actuales reales (m) y los ángulos de Euler (rad) del efector final en el espacio.

**Comando de ejecución**:

```bash
uv run python example/8_arm_traj_control.py

#Usage A
> 0.3 0.0 0.4 # Position only, orientation defaults to 0, default movement time is 2.0 seconds

#Usage B
> 0.3 0.0 0.4 0.0 0.0 0.5 # Control both position and orientation: move to the specified position while rotating the wrist yaw angle by 0.5 radians, default movement time is 2.0 seconds

#Usage C
> 0.3 0.0 0.4 0.0 0.0 0.0 5.0 # Move the arm to the specific position and specify 5.0 seconds to slowly move there. (Note: If entering time, the preceding orientation parameters 0 0 0 cannot be omitted)

> ctrl + c # Exit system
```

:::tip ¿Qué ocurre si observo una desviación de la pose?
Si observas que la **pose leída del efector final** difiere de la **pose objetivo ordenada**, y la **pose en sí es alcanzable** (no está fuera del espacio de trabajo ni en una singularidad), es probable que el problema esté en los parámetros del controlador MIT / POS_VEL. En ese caso, consulta la sección anterior [Ajuste de los parámetros del controlador MIT / POS_VEL](#ajustar-parámetros-del-controlador) y ajusta manualmente `kp` / `kd`, etc., siguiendo el enfoque de «una articulación, modo por modo, en pasos pequeños»; una vez ajustados, vuelve a este ejemplo para verificarlo.
:::

</div>
</section>
</div>

## Pruebas de compensación de gravedad

<div className="rebot-step-flow">
<section className="rebot-step-item rebot-step-item--caution">
<span className="rebot-step-number">9</span>
<div className="rebot-step-content">
<h4>Control de compensación de gravedad — Versión básica</h4>
<p className="rebot-step-label">Demostración 9 · 9_gravity_compensation.py</p>

Utiliza el modelo dinámico de Pinocchio para compensar la gravedad en las articulaciones.

**Ley de control**:

```
tau = g(q)          — Gravity feedforward
pos = current motor position   — Joint position follows current position
kp = 2,  kd = 1     — Unified stiffness/damping for all joints
```

**Comportamiento esperado**:

- El brazo robótico puede «flotar» en cualquier pose
- No caerá por su propio peso después de soltarlo
- Puede moverse manualmente a cualquier posición

:::caution La salida normal realiza un retorno seguro a la posición inicial
Cuando detienes el script normalmente con `Ctrl+C`, primero detiene el control de compensación de gravedad y mantiene la pose actual con ganancias rígidas y prealimentación de gravedad. Después devuelve el brazo a cero mediante una trayectoria de tirón mínimo; solo cuando se completa el retorno a la posición inicial, desconecta y desactiva los motores.

El retorno automático a la posición inicial depende de la ejecución normal del programa, la comunicación y la alimentación. Mantén a las personas y los obstáculos fuera del espacio de trabajo del brazo y prepárate para sostenerlo durante el retorno. Un fallo de comunicación, una pérdida inesperada de alimentación o una terminación forzada pueden impedir que se complete la secuencia de protección; corta la alimentación inmediatamente si se produce un movimiento anormal.
:::

**Comando de ejecución**:

```bash
uv run python example/9_gravity_compensation.py
```

**Salida**:

- Muestra el par deseado para cada articulación en tiempo real (N·m)
- Pulsa `Ctrl+C` para detener y desconectar

:::tip Ajuste de la compensación de cada articulación
Si algunas articulaciones presentan una compensación insuficiente o excesiva debido a la fricción estructural o a diferencias de montaje, puedes aplicar un factor de escala adicional al elemento correspondiente del arreglo `tau_g` en el código:

```python
tau_g[x] *= y  # x is the joint motor id, y is the compensation factor, usually starting from 1
# This compensation is generally only used for joints 2 and 3
```

Por ejemplo, `tau_g[2] *= 1.2` significa aumentar el par de compensación de gravedad de la articulación 2 en un 20 %. Se recomienda ajustar cada elemento según el efecto de flotación real para evitar cambios excesivamente grandes de una sola vez.
:::

</div>
</section>

<section className="rebot-step-item rebot-step-item--caution">
<span className="rebot-step-number">10</span>
<div className="rebot-step-content">
<h4>Control de compensación de gravedad — Versión con bloqueo de velocidad del efector final</h4>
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
Cuando detienes el script normalmente con `Ctrl+C`, primero detiene el control de compensación de gravedad y mantiene la pose actual con ganancias rígidas y prealimentación de gravedad. Después devuelve el brazo a cero mediante una trayectoria de tirón mínimo; solo cuando se completa el retorno a la posición inicial, desconecta y desactiva los motores.

El retorno automático a la posición inicial depende de la ejecución normal del programa, la comunicación y la alimentación. Mantén a las personas y los obstáculos fuera del espacio de trabajo del brazo y prepárate para sostenerlo durante el retorno. Un fallo de comunicación, una pérdida inesperada de alimentación o una terminación forzada pueden impedir que se complete la secuencia de protección; corta la alimentación inmediatamente si se produce un movimiento anormal.
:::

**Comando de ejecución**:

```bash
uv run python example/10_gravity_compensation_lock.py
```

**Salida**:

- Muestra el estado de bloqueo en tiempo real (BLOQUEADO / ACTUALIZACIÓN)
- Velocidad lineal y velocidad angular del efector final
- Par de compensación de gravedad para cada articulación (N·m)
- Pulsa `Ctrl+C` para detener y desconectar

:::tip Ajuste de la compensación de cada articulación
Si algunas articulaciones presentan una compensación insuficiente o excesiva debido a la fricción estructural o a diferencias de montaje, puedes aplicar un factor de escala adicional al elemento correspondiente del arreglo `tau_g` en el código:

```python
tau_g[x] *= y  # x is the joint motor id, y is the compensation factor, usually starting from 1
# This compensation is generally only used for joints 2 and 3
```

Por ejemplo, `tau_g[2] *= 1.2` significa aumentar el par de compensación de gravedad de la articulación 2 en un 20 %. Se recomienda ajustar cada elemento según el efecto de flotación real para evitar cambios excesivamente grandes de una sola vez.
:::

**Configuración de la prueba de seguridad**:
Puedes modificar la lista `ENABLED_JOINTS` al principio del script para habilitar solo las articulaciones especificadas para las pruebas de seguridad:

```python
ENABLED_JOINTS = ["joint1"]  # Enable only joint1
```

</div>
</section>
</div>

---

## Amortiguación guiada a mano y retorno por resorte

En la demostración 11, empuja el mango del B601-RS a dos velocidades diferentes para sentir cómo la amortiguación se opone al movimiento. En la demostración 12, mueve el mango una distancia corta desde su pose inicial y mantenlo ahí. Podrás sentir cómo tira hacia esa pose incluso después de dejar de moverlo.

**Obtén los ejemplos.** En el ordenador Linux conectado al brazo, abre una terminal en el directorio donde guardas tus proyectos. Clona la rama del SDK que contiene los ejemplos en su propio directorio y ejecuta allí los comandos restantes.

```bash
git clone --branch codex/cartesian-damping https://github.com/Seeed-Projects/reBotArm_control_py.git reBotArm_control_py_demos
cd reBotArm_control_py_demos
uv sync --locked
```

:::caution Antes de habilitar el brazo
Completa la configuración de CAN y la calibración del cero descritas anteriormente. Cierra cualquier otro programa de control de motores y vacía la pinza. Despeja el espacio tanto para el movimiento guiado a mano como para el retorno a cero. Ten preparado un soporte en la posición cero. Sujeta el brazo durante la comprobación previa y el arranque, y mantente preparado para sostener su peso durante cada ejercicio.
:::

Cada demostración tiene una **comprobación previa de solo lectura** seguida de un **comando de movimiento** independiente. La interfaz CAN predeterminada es `can0`. Si el brazo está conectado a `can1`, añade `--channel can1` a ambos comandos. La comprobación previa lee la información de las seis articulaciones durante aproximadamente un segundo. Espera a que aparezca `只读反馈通过` (comprobación de lectura superada) y a que el proceso finalice correctamente antes de iniciar el movimiento. Si no recibes información, comprueba la alimentación y la interfaz CAN. Si la comprobación previa indica una deriva de las articulaciones superior a 0,5°, mantén el brazo inmóvil y repite la comprobación.

<div className="rebot-step-flow">
<section className="rebot-step-item rebot-step-item--caution">
<span className="rebot-step-number">11</span>
<div className="rebot-step-content">
<h4>Compara la resistencia a dos velocidades</h4>
<p className="rebot-step-label">Demostración 11 · 11_rs_hand_guided_damping.py</p>

Mantén el mango inmóvil y ejecuta la comprobación previa.

```bash
uv run python example/11_rs_hand_guided_damping.py --preflight
```

Una vez superada la comprobación previa, inicia la demostración.

```bash
uv run python example/11_rs_hand_guided_damping.py
```

1. Espera a que aparezcan `手动拖动已就绪` (listo para el guiado a mano) y `ON`. Empuja lentamente el mango una distancia corta. Detente y repite el movimiento un poco más rápido en la misma dirección.
2. Compara lo que sientes con la velocidad del efector final (m/s) y el par máximo de amortiguación adicional (N·m) que aparecen en la terminal. Deberías sentir más resistencia a mayor velocidad. Cuando el brazo esté inmóvil, el par de amortiguación adicional debería bajar hasta casi cero.
3. Con el brazo inmóvil, escribe `off` en la terminal donde se ejecuta el programa y pulsa Enter. Repite el movimiento para sentir la resistencia con solo la compensación de gravedad. Detente, escribe `on` y pulsa Enter para restablecer la amortiguación.
4. Sigue las instrucciones de [Retorno a cero y salida](#retorno-a-cero-y-salida). Espera a que el programa termine antes de iniciar la demostración 12.

</div>
</section>
<section className="rebot-step-item rebot-step-item--caution">
<span className="rebot-step-number">12</span>
<div className="rebot-step-content">
<h4>Siente cómo el mango tira hacia una pose de referencia</h4>
<p className="rebot-step-label">Demostración 12 · 12_rs_cartesian_impedance.py</p>

Sujeta el mango en una pose dentro de los límites de las articulaciones, con espacio para moverse en todas las direcciones. Ejecuta la comprobación previa.

```bash
uv run python example/12_rs_cartesian_impedance.py --preflight
```

Una vez superada la comprobación previa, mantén el mango inmóvil en esa pose e inicia la demostración.

```bash
uv run python example/12_rs_cartesian_impedance.py
```

1. Espera a que aparezcan `已将当前末端位置和姿态设为弹簧参考` (referencia del resorte establecida) y `手动拖动已就绪` (listo para el guiado a mano). Observa la posición y la orientación del mango. Juntas forman la pose de referencia.
2. Mueve lentamente el mango una distancia corta sin girarlo y mantenlo inmóvil. Deberías seguir sintiendo una fuerza hacia la posición inicial. En la terminal, `参考偏差` muestra la distancia respecto a la referencia en milímetros y el error de orientación en grados.
3. Reduce gradualmente la fuerza con la que empujas mientras te mantienes preparado para sostener el brazo. Observa si el mango se mueve hacia la referencia y si disminuye la distancia indicada. Si `已达力矩限幅` (límite de par alcanzado) permanece activo, prueba un movimiento más corto la próxima vez.
4. Para elegir una nueva referencia, deja de mover el brazo, escribe `off` y pulsa Enter. Sujeta el mango mientras lo mueves a la nueva pose. Mantenlo inmóvil, escribe `on` y pulsa Enter. Vuelve a empujar suavemente para sentir la fuerza hacia la nueva referencia.

En un escritorio Linux, añade `--ui` al comando de movimiento para ver el error de pose y el estado del límite de par en una ventana. Para comparar varios retornos después de salir, abre el archivo CSV que coincida con `logs/rs_cartesian_impedance_*.csv` y comprueba `position_error_mm` y `orientation_error_deg`.

</div>
</section>
</div>

### Retorno a cero y salida

En cualquiera de las dos demostraciones, detén el mango y comprueba que la trayectoria de retorno esté despejada. Escribe `q` en la terminal donde se ejecuta el programa y pulsa Enter. Las seis articulaciones volverán a sus posiciones cero calibradas. Cuando se te indique, sostén el peso del brazo o apóyalo en su soporte. Espera mientras el programa reduce gradualmente el par, deshabilita los motores y termina. Pulsar `Ctrl+C` una vez durante el guiado a mano también solicita un retorno a cero. Pulsarlo de nuevo durante el retorno o la reducción gradual del par interrumpe la secuencia e intenta deshabilitar los motores.

---

## Entorno de simulación

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/meshcat_RS.png" alt="MeshCat simulation of the reBot Arm B601-RS" />
</div>

:::tip Dirección del visor web de MeshCat
Después de iniciar una simulación, la terminal muestra la URL de acceso real. La predeterminada es `http://127.0.0.1:7000/static/`; si el puerto está ocupado, MeshCat prueba automáticamente el siguiente puerto, así que utiliza la URL mostrada en la terminal.
:::

<div className="rebot-step-flow">
<section className="rebot-step-item rebot-step-item--simulation">
<span className="rebot-step-number">S1</span>
<div className="rebot-step-content">
<h4>Simulación de cinemática directa</h4>
<p className="rebot-step-label">Demostración de simulación 1 · sim/fk_sim.py</p>

Simulación interactiva de cinemática directa que visualiza la pose del brazo robótico en MeshCat al introducir los ángulos de las articulaciones.

**Comando de ejecución**:

```bash
uv run python example/sim/fk_sim.py
```

**Comandos interactivos**:

- Introduce 6 ángulos de articulación (grados), separados por espacios
- Ejemplo: `0 0 0 0 0 0`
- Ejemplo: `45 -30 15 -60 90 -180`
- `q`/`quit`/`exit`: Salir

**Características**:

- Muestra la posición y orientación del efector final en tiempo real
- Permite la entrada continua para probar diferentes poses
- Muestra información de la pose con formato

</div>
</section>

<section className="rebot-step-item rebot-step-item--simulation">
<span className="rebot-step-number">S2</span>
<div className="rebot-step-content">
<h4>Simulación de cinemática inversa</h4>
<p className="rebot-step-label">Demostración de simulación 2 · sim/ik_sim.py</p>

Simulación interactiva de cinemática inversa que calcula automáticamente los ángulos de las articulaciones y visualiza una pose objetivo.

**Comando de ejecución**:

```bash
uv run python example/sim/ik_sim.py
```

**Formato de entrada**:

- Solo posición: `x y z` (metros)
- Posición + orientación: `x y z roll pitch yaw` (radianes)

**Ejemplo**:

```bash
> 0.25 0.0 0.25              # Position only
> 0.29545 0.0 0.28664 0 0.17453 0  # Position + orientation
```

**Características**:

- Determina automáticamente si la cinemática inversa converge
- Muestra el número de iteraciones y el error
- Actualiza la pose del robot en tiempo real

</div>
</section>

<section className="rebot-step-item rebot-step-item--simulation">
<span className="rebot-step-number">S3</span>
<div className="rebot-step-content">
<h4>Simulación de planificación de trayectorias</h4>
<p className="rebot-step-label">Demostración de simulación 3 · sim/traj_sim.py</p>

Simulación de planificación de trayectorias geodésicas SE(3), que incluye seguimiento CLIK y reproducción de animaciones en MeshCat.

**Comando de ejecución**:

```bash
uv run python example/sim/traj_sim.py
```

**Comandos interactivos**:

- Entrada: `x y z [roll pitch yaw]` (metros/radianes)
- Pulsa Enter directamente para usar la configuración predeterminada
- `q`: Salir

**Características**:

- Planifica desde la posición actual hasta la pose objetivo
- Utiliza un perfil de trayectoria de mínima sacudida
- Muestra estadísticas de la trayectoria en tiempo real
- Reproduce la animación completa de la trayectoria en MeshCat
- Muestra la trayectoria de referencia (gris) y la trayectoria real (verde)

</div>
</section>

<section className="rebot-step-item rebot-step-item--simulation">
<span className="rebot-step-number">S4</span>
<div className="rebot-step-content">
<h4>Herramienta de visualización</h4>
<p className="rebot-step-label">Demostración de simulación 4 · viz_test.py</p>

Mediante la visualización de MeshCat y la cinemática inversa, el brazo robótico simulado dibuja gradualmente un corazón y escribe "LOVE" encima.

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS_MeshCat_LOVE.png" alt="Heart and LOVE drawing result of viz_test.py" />
</div>

**Funciones principales**:

- Carga el modelo URDF y muestra el movimiento del brazo robótico
- Resuelve la cinemática inversa punto por punto, siguiendo las trayectorias del corazón y las letras
- La línea gris muestra la trayectoria ideal, mientras que la línea roja muestra progresivamente la trayectoria simulada del efector final
- Levanta el lápiz entre los trazos de las letras para que no se dibujen líneas de conexión
- Muestra el error máximo de posición una vez completado el dibujo

**Comando de ejecución**:

Ejecuta desde el directorio raíz del proyecto:

```bash
uv run python viz_test.py
```

**Pasos**:

1. Abre en un navegador la URL de MeshCat mostrada en la terminal.
2. Vuelve a la terminal y pulsa Enter para empezar a dibujar el corazón y LOVE.
3. Una vez completado el dibujo, arrastra en el navegador para ver el resultado desde diferentes ángulos.
4. Pulsa Enter de nuevo para salir del programa.

La trayectoria roja se calcula mediante la cinemática directa del modelo de simulación y no representa mediciones de la máquina real.

</div>
</section>
</div>

---

## Preguntas frecuentes

- **Aparece el error `Permission denied`**
  Asegúrate de ejecutar `sudo chmod 666 /dev/ttyACM0` (Damiao) o `sudo chmod 666 /dev/can0` (Robostride) para establecer los permisos del dispositivo.

- **La resolución de IK falla o los resultados son anómalos**
  Comprueba si la pose objetivo está dentro del espacio de trabajo del brazo robótico y asegúrate de que los límites de las articulaciones estén configurados correctamente.

- **La compensación de gravedad es deficiente**
  Esto puede deberse a errores estructurales y a la precisión del mecanizado. La compensación de gravedad de este proyecto se basa en URDF y Pinocchio. Puedes intentar corregir el URDF con los parámetros que hayas medido realmente (puedes pedir ayuda a una IA para este paso).

- **No se puede leer el estado de los motores Robostride**
  Los problemas de configuración del protocolo interno de motorbridge pueden impedir que los motores RS consulten su estado como los motores DM. Evalúa el funcionamiento según el movimiento real o intenta usar el comando `ping` para confirmar que la comunicación con los motores es normal.

- **Cómo cambiar entre las configuraciones de motores Damiao y Robostride**
  Modifica el archivo de configuración `config/rebotarm_dm.yaml` (Damiao) o `config/rebotarm_rs.yaml` (Robostride) y carga la configuración correspondiente en el código.

- **Si el brazo robótico permanece inmóvil durante un período prolongado más allá del 70 % de su alcance, el motor de la segunda articulación activará la protección contra bloqueo**  
  Apaga y vuelve a encender el brazo robótico; el error de protección contra bloqueo del motor de la segunda articulación se borrará automáticamente.

---

## Contacto

- **Soporte técnico**: [Enviar una incidencia](https://github.com/Seeed-Projects/reBotArm_control_py/issues)
- **Repositorio del proyecto**: [GitHub](https://github.com/Seeed-Projects/reBotArm_control_py)
- **Foro**: [Foro de Seeed Studio](https://forum.seeedstudio.com/)

---

## Documentos de referencia

- [Documentación oficial de Pinocchio](https://stack-of-tasks.github.io/pinocchio/)
- [Documentación oficial de MeshCat](https://github.com/rdeits/meshcat)
- [SDK de motorbridge](https://github.com/motorbridge/motorbridge)

---
