---
description: Problemas comunes y pasos de autoinspección para Reachy Mini Lite y Wireless, que cubren la cámara, el micrófono, los servos, SSH, la instalación de la app y el Wi‑Fi.
title: Guía de Preguntas Frecuentes y Autoinspección de Reachy Mini
slug: /reachymini_self_check
image: https://files.seeedstudio.com/wiki/robotics/Reachymini/funny/Reachy-mini-wake-up-companion.webp
keywords:
  - reachy mini
  - faq
  - self-check
  - troubleshooting
sku: 100090917,100025004
last_update:
  date: 11/27/2026
  author: ZhuYuan
translation:
  skip: [zh-CN]
createdAt: '2026-11-23'
updatedAt: '2026-11-23'
url: https://wiki.seeedstudio.com/es/reachymini_self_check/
---
import SelfCheckTabs from '@site/src/components/robotics/RebotGraspingTabs';
import TabItem from '@theme/TabItem';
import styles from '@site/src/components/robotics/rebot-grasping-demo.module.css';

# Guía de Preguntas Frecuentes y Autoinspección de Reachy Mini

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/funny/Reachy-mini-wake-up-companion.webp"
alt="Robot de escritorio Reachy Mini"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

Esta guía cubre problemas comunes y pasos de resolución de problemas para las versiones con cable (Lite) e inalámbrica de Reachy Mini.

## Elige una categoría de resolución de problemas

Haz clic en una pestaña a continuación para ver los pasos de resolución de problemas o la guía de uso correspondiente.

<div className={styles.page}>
<SelfCheckTabs defaultValue="camera" queryString="self-check">
<TabItem value="camera" label="1 · Cámara">

## 1. Resolución de problemas de la cámara

### 1. Comprueba la orientación del cable

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini1.webp"
alt="Orientación correcta del cable de la cámara"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 2. Si el cableado es correcto pero el problema continúa

Actualiza el firmware del robot y la app a las últimas versiones.

La app te avisará cuando haya una actualización disponible. Puedes actualizar el firmware del robot desde los ajustes de la app.

### 3. Si el problema continúa después de actualizar

**Versión inalámbrica:**

Cierra la app para evitar que ocupe la cámara. Conéctate a Reachy Mini mediante SSH y luego ejecuta `reachyminios_check` en la terminal y revisa los registros de la cámara en busca de errores.

**Versión con cable (Lite):**

Conecta Reachy Mini a tu ordenador con un cable USB. Cierra la app para liberar la cámara y luego abre la app Cámara de Windows y comprueba si muestra la señal de la cámara de Reachy Mini.

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini2.webp"
alt="Comprobación de la cámara en Windows"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini3.webp"
alt="Comprobando la señal de la cámara"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 4. Si el problema persiste, contacta con el soporte técnico

**Proporciona capturas de pantalla de los pasos 1–3 y el número de serie (SN) de la parte inferior del robot para que el equipo de soporte pueda ayudarte con las piezas de repuesto. SKUs relacionados:**

SKU de la cámara: 114993030

SKU del cable de la cámara: 100093903

</TabItem>

<TabItem value="microphone" label="2 · Micrófono">

## 2. Resolución de problemas del micrófono

### 1. Comprueba la orientación del cable: la conexión que se muestra a continuación es incorrecta; el lado marcado GND debe mirar hacia abajo

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini4.webp"
alt="Conexión incorrecta del micrófono; el lado GND debe mirar hacia abajo"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 2. Si el cableado es correcto pero el problema continúa

Actualiza el firmware del robot y la app a las últimas versiones.

La app te avisará cuando haya una actualización disponible. Puedes actualizar el firmware del robot desde los ajustes de la app.

### 3. Si el problema continúa después de actualizar

**Versión inalámbrica:**

Cierra la app para liberar los dispositivos de cámara y audio. Conéctate a Reachy Mini mediante SSH y luego ejecuta `reachyminios_check` en la terminal y revisa los registros del micrófono en busca de errores.

**Versión con cable (Lite):**

Conecta Reachy Mini a tu ordenador con un cable USB. Cierra la app para liberar el micrófono y luego busca la configuración de micrófono en Windows y comprueba si el micrófono de Reachy Mini está disponible y recibiendo entrada.

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini5.webp"
alt="Configuración del micrófono en Windows"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini6.webp"
alt="Comprobando la entrada del micrófono"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 4. Si el problema persiste, contacta con el soporte técnico

**Proporciona capturas de pantalla de los pasos 1–3 y el número de serie (SN) de la parte inferior del robot para que el equipo de soporte pueda ayudarte con las piezas de repuesto. SKUs relacionados:**

SKU del micrófono: 100018615

</TabItem>

<TabItem value="servo" label="3 · Servos">

## 3. Resolución de problemas de los servos

### 1. Comprueba que los servos estén instalados correctamente

Consulta la imagen siguiente.

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini7.webp"
alt="Referencia de instalación de los servos"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 2. Una vez que la instalación sea correcta, reasigna los IDs de los servos

#### Versión con cable (Lite)

Instala primero Python 3.10 o posterior.

##### Windows PowerShell

```powershell
git clone https://github.com/xiehuangbao888/Reachymini_Servo_Assistant.git
cd Reachymini_Servo_Assistant
python -m pip install -r requirements.txt
python web_tool.py --port 8767
```

##### Terminal de macOS (se recomienda un entorno virtual para evitar restricciones de la instalación de Python del sistema)

```bash
git clone https://github.com/xiehuangbao888/Reachymini_Servo_Assistant.git
cd Reachymini_Servo_Assistant
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python web_tool.py --port 8767
```

El navegador se abre automáticamente cuando se inicia la herramienta. También puedes visitar [http://127.0.0.1:8767](http://127.0.0.1:8767).

#### Versión inalámbrica

##### 1. Conecta el ordenador y el robot a la misma red Wi‑Fi y luego ejecuta esto en Windows PowerShell (sustituye ROBOT_IP por la dirección IP del robot)

```powershell
ssh pollen@ROBOT_IP
```

Introduce la contraseña `root`.

##### 2. Después de iniciar sesión en la Raspberry Pi del robot, instala el proyecto por primera vez

```bash
git clone https://github.com/xiehuangbao888/Reachymini_Servo_Assistant.git
cd Reachymini_Servo_Assistant

python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
```

##### 3. Detén el servicio que usa el puerto serie de los servos antes de iniciar la herramienta; de lo contrario, no se podrán escanear los servos

Sujeta la cabeza del robot y cierra otros programas de depuración de servos y luego ejecuta:

```bash
sudo systemctl stop reachy-mini-daemon.service

.venv/bin/python web_tool.py --no-browser --port 8767
```

##### 4. Abre otra ventana de PowerShell en Windows y ejecuta el siguiente comando (sustituye ROBOT_IP por la dirección IP del robot). Es normal que no haya salida después de introducir la contraseña

```powershell
ssh -N -o ExitOnForwardFailure=yes -L 127.0.0.1:8767:127.0.0.1:8767 pollen@ROBOT_IP
```

**Abre la siguiente dirección en tu navegador de Windows:**

http://localhost:8767

o

http://127.0.0.1:8767

##### 5. Restaura el servicio cuando termines

En la terminal del robot donde se está ejecutando la herramienta, pulsa `Ctrl+C` para detenerla y luego ejecuta:

```bash
sudo systemctl start reachy-mini-daemon.service
```

Selecciona el puerto serie `/dev/ttyAMA3`.

Configura la velocidad en baudios a `1000000`.

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini8.webp"
alt="Interfaz del asistente de servos"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

</TabItem>

<TabItem value="ssh" label="4 · Conexión SSH">

## 4. Conexión al robot mediante SSH

### 1. Nombre de usuario: pollen

Contraseña: `root`

### 2. Busca la dirección IP

Puedes encontrar la dirección IP del robot en la app Reachy Mini (por ejemplo, una dirección que empiece por `192.168`).

### 3. Conecta Reachy Mini y tu ordenador a la misma red Wi‑Fi

Si estás familiarizado con SSH, ejecuta `ssh pollen@ROBOT_IP` en una terminal, sustituyendo `ROBOT_IP` por la dirección IP del robot. De lo contrario, puedes descargar [XTerminal](https://www.xterminal.cn/).

Después de la instalación, omite el registro y usa el botón de conexión en la esquina superior derecha.

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini9.webp"
alt="Creación de una conexión SSH en XTerminal"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

Introduce los datos de conexión como se muestra a continuación, guárdalos y haz clic en Connect para abrir una terminal en Reachy Mini.

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini10.webp"
alt="Configuración de la conexión SSH en XTerminal"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 4. Un adaptador de red virtual habilitado puede interferir con la conexión SSH

</TabItem>

<TabItem value="download" label="5 · Descargas de la App">

## 5. Descargas de la app Reachy Mini

### 1. App de escritorio

Descarga el instalador más reciente para Windows, macOS o Linux desde la [página oficial de descargas](https://pollen-robotics.com/reachy-mini/download/).

Las versiones anteriores están disponibles en la [página de lanzamientos de GitHub](https://github.com/pollen-robotics/reachy-mini-desktop-app/releases).

### 2. App móvil

Solo para la versión inalámbrica.

La app móvil es compatible con iOS y Android.

Usa los enlaces de App Store o Google Play en la [página oficial de descargas](https://pollen-robotics.com/reachy-mini/download/).

Consulta la [guía de la app móvil](https://pollen-robotics.com/reachy-mini/blog/software-stack/).

</TabItem>

<TabItem value="assembly" label="6 · Guías de Montaje">

## 6. Videos y guías de montaje

**Guía en video**

https://pollen-robotics.com/reachy-mini/getting-started/

**Guía ilustrada**

https://huggingface.co/spaces/pollen-robotics/Reachy_Mini_BETA_Assembly_Guide

</TabItem>

<TabItem value="wifi" label="7 · Wi-Fi y zona Wi-Fi">

## 7. La versión inalámbrica no puede conectarse a la red Wi‑Fi ni a su zona Wi‑Fi

### 1. Evita redes públicas que requieran autenticación, como redes de campus; prueba con una zona Wi‑Fi personal del teléfono si no hay una red Wi‑Fi estable disponible

### 2. Conéctate por Bluetooth y restablece la configuración de red usando el botón que se muestra a continuación

Cuando se te pida un PIN:

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini11.webp"
alt="Solicitud de PIN de Bluetooth"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

Usa esta opción para restablecer la configuración de red:

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini12.webp"
alt="Restablecer la configuración de red de Reachy Mini"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

Luego apaga y enciende el robot y reinicia la app.

### 3. Si el robot se conecta a la red Wi‑Fi pero se queda atascado en el paso final, conéctate por Bluetooth para obtener su dirección IP

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini13.webp"
alt="Obtener la dirección IP del robot por Bluetooth"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

Una vez que tengas la dirección IP, vuelve a la pantalla de inicio y conéctate usando esa dirección.

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini14.webp"
alt="Conectarse por dirección IP desde la pantalla de inicio"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 4. Reinicia el robot y la app, y vuelve a intentar la conexión

</TabItem>

<TabItem value="usb" label="8 · Uso del USB">

## 8. Para qué se usa el puerto USB

**Versión inalámbrica:** El puerto USB admite periféricos como altavoces USB. La versión inalámbrica no usa USB para conectarse al ordenador.

**Versión con cable (Lite):** El puerto USB conecta Reachy Mini a tu ordenador.

</TabItem>

<TabItem value="tutorials" label="9 · Tutoriales">

## 9. Tutoriales y ejemplos

### 1. Consulta la [Seeed Wiki](https://wiki.seeedstudio.com/es/reachymini_getting_started/) para ver tutoriales de desarrollo que cubren Doubao y otros modelos de lenguaje, integración con Home Assistant, control por voz del brazo robótico y control de movimiento Reachy Mini × XIAO con pantalla

### 2. Consulta la [documentación oficial de Hugging Face](https://huggingface.co/docs/reachy_mini/index)

</TabItem>

<TabItem value="huggingface" label="10 · Hugging Face y actualizaciones">

## 10. Inicio de sesión en Hugging Face, desconexiones de expresiones, descargas de apps y errores de actualización

Si tu red no puede acceder a Hugging Face, configura una conexión mediante proxy o VPN. Para la versión con cable (Lite), configúrala en tu ordenador. Para la versión inalámbrica, configúrala en el propio robot.

Puedes pedir ayuda a un asistente de IA para configurar la conexión. Por ejemplo, haz a Codex la siguiente petición:

> Ayúdame a configurar un proxy o una VPN en mi Reachy Mini para que pueda usar sus apps. Conéctate de forma remota al robot y ayúdame a configurarlo. El nombre de usuario es `pollen`, la contraseña es `root` y la dirección IP es ROBOT_IP (sustituye esto por la dirección que consultaste).

</TabItem>

</SelfCheckTabs>
</div>
