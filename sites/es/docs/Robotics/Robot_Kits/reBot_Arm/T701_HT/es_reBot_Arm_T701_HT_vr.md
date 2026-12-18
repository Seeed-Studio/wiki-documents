---
title: Teleoperación por VR del reBot Arm T701 HT
sidebar_label: Teleoperación por VR
description: Controla el reBot Arm T701 HT con mandos de VR mediante USB o WiFi, comprueba los datos de los mandos y utiliza el seguimiento de la pose del efector final y el control de las pinzas.
keywords:
  - reBot
  - T701 HT
  - VR
  - Quest
  - Pico
  - Teleoperación de dos brazos
  - WebXR
slug: /rebot_t701_ht_vr
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp
aliases:
  - /rebot_t701_ht_quest
translation:
  skip: [zh-CN]
last_update:
  date: 12/17/2026
  author: liujunjie
createdAt: '2026-11-19'
url: https://wiki.seeedstudio.com/es/rebot_t701_ht_vr/
updatedAt: '2026-12-17'
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Teleoperación por VR del reBot Arm T701 HT

<div className="rebot-page">

<div align="center">
  <img
    width={800}
    height={586}
    style={{ height: 'auto', aspectRatio: '800 / 586', objectFit: 'contain', backgroundColor: '#000' }}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp"
    alt="reBot Arm T701 HT bimanual robot"
  />
</div>

<GitHubStarButton
  owner="Seeed-Projects"
  repo="reBot-Arm-T701-SDK"
  fallbackCount={0}
  ariaLabel="Star T701-HT SDK on GitHub"
/>

Utiliza los mandos de VR izquierdo y derecho para controlar los brazos correspondientes del T701 HT, incluido el seguimiento de la pose del efector final y el control de las pinzas. El navegador del visor lee los datos de los mandos mediante WebXR y los envía al ordenador a través de WebSocket. A continuación, el servidor de transmisión los reenvía al controlador de dos brazos mediante UDP.

:::note[Compatibilidad de dispositivos]

Se ha probado y confirmado que esta demostración funciona tanto en visores Quest como Pico 4. Ambos utilizan un navegador del visor compatible con WebXR para conectarse mediante la cadena WebXR → WebSocket → UDP. Las siguientes instrucciones utilizan Quest como ejemplo y abarcan conexiones USB y WiFi.

:::

:::warning[Requisitos de orientación y área de juego de Pico]

Al utilizar Pico, debes permanecer dentro del área de juego de VR configurada en el visor y mirar en la misma dirección que cuando se encendió. Estar fuera de esta área o mirar en otra dirección provocará una asignación incorrecta de las articulaciones. Comprueba tanto tu posición como la dirección en la que miras antes de iniciar la teleoperación.

:::

<section className="section-card">

## Entorno y conexiones

Sigue la [guía de inicio rápido](https://wiki.seeedstudio.com/es/rebot_t701_ht_getting_started/#instalar-el-SDK) para instalar el SDK, comprobar la retroalimentación de las articulaciones y las pinzas, y verificar las posiciones cero. Conecta el brazo izquierdo a CAN1 y el derecho a CAN2.

Prepara un visor de VR y ambos mandos. El modo USB también requiere un cable de datos USB; el modo WiFi requiere que el visor y el ordenador estén en la misma LAN.

Ejecuta los siguientes comandos desde la raíz del SDK. En cada terminal nueva, vuelve a ese directorio y activa el entorno `t701-ht`.

```bash
conda activate t701-ht
```

</section>

<section className="section-card">

## Iniciar la transmisión

En la primera terminal, inicia la interfaz de transmisión:

```bash
python Quest_controller_stream/quest_stream_tui.py
```

Utiliza las flechas arriba/abajo para seleccionar un campo, izquierda/derecha para ajustarlo, `E` para editar direcciones o puertos y Enter para activar un botón. Los valores iniciales predeterminados son WiFi / 8080 y la interfaz guarda tu configuración. Al cambiar de modo, selecciona primero **Stop Server** y después configura el modo y los puertos indicados en la pestaña correspondiente.

<Tabs defaultValue="usb" groupId="t701-vr-connection">
<TabItem value="usb" label="USB (con cable)">

#### Conexión y configuración

Activa el modo de desarrollador en el visor, conéctalo al ordenador que ejecuta el SDK mediante un cable de datos USB y autoriza la depuración USB en el visor. Comprueba la conexión en otra terminal:

```bash
adb devices
```

El dispositivo debe mostrar el estado `device`. Si muestra `unauthorized`, confirma la autorización en el visor. En Ubuntu, si falta `adb`, instálalo con `sudo apt install adb`.

Configura la interfaz de transmisión de la siguiente manera:

| Ajuste | Valor |
| --- | --- |
| Mode | USB |
| Force HTTPS | Falso |
| HTTP Host / Port | 0.0.0.0 / 8080 |
| WS Host / Port | 0.0.0.0 / 8765 |
| UDP IP / Port | 127.0.0.1 / 5005 |
| Verify Port | 5005 |

#### Iniciar y abrir la página

Selecciona **Start Server**. El programa utiliza `adb reverse` para redirigir los puertos 8080 y 8765 del visor al ordenador. Abre esta URL en el navegador del visor:

```text
http://localhost:8080/index.html?ws=ws://localhost:8765
```

Establece el campo WebSocket de la página en `ws://localhost:8765`. El modo USB utiliza **HTTP / WS** y no necesita un certificado HTTPS. Aquí, `localhost` accede al ordenador mediante la redirección USB.

#### Inicio desde la línea de comandos (opcional)

Sin la interfaz de transmisión, ejecuta este comando desde la raíz del SDK. No lo ejecutes junto con un servidor iniciado desde la interfaz:

```bash
python Quest_controller_stream/start_stream_server.py --http-host 0.0.0.0 --http-port 8080 --ws-host 0.0.0.0 --ws-port 8765 --udp-ip 127.0.0.1 --udp-port 5005 --adb auto
```

</TabItem>
<TabItem value="wifi" label="WiFi (inalámbrico)">

#### Conexión y configuración

Conecta el visor y el ordenador que ejecuta el SDK a la misma LAN. Este modo no requiere un cable USB, ADB ni autorización de depuración USB.

En el ordenador, busca su IP de LAN y comprueba OpenSSL:

```bash
hostname -I
openssl version
```

Utiliza la IP real del ordenador en esa LAN, no la dirección de un adaptador Docker o VPN. En Ubuntu, si falta OpenSSL, instálalo con `sudo apt install openssl`.

Configura la interfaz de transmisión de la siguiente manera:

| Ajuste | Valor |
| --- | --- |
| Mode | WiFi |
| Force HTTPS | Verdadero |
| HTTP Host / Port | 0.0.0.0 / 8080 |
| WS Host / Port | 0.0.0.0 / 8765 |
| UDP IP / Port | 127.0.0.1 / 5005 |
| Verify Port | 5005 |
| Cert File | .certs/quest-controller.crt |
| Key File | .certs/quest-controller.key |

#### Iniciar y abrir la página

Selecciona **Start Server**. El modo WiFi utiliza **HTTPS / WSS**. Si faltan el certificado y la clave privada, el programa genera un certificado autofirmado con OpenSSL.

Abre la URL de WiFi que aparece en la interfaz en el navegador del visor y comprueba que utiliza la IP real del ordenador en la LAN. Por ejemplo, si la IP del ordenador es `192.168.1.100`:

```text
https://192.168.1.100:8080/index.html?ws=wss://192.168.1.100:8765
```

Sustituye la IP del ejemplo por la IP real del ordenador. En el primer acceso, responde al aviso del navegador sobre el certificado autofirmado y vuelve a cargar la página. Establece el campo WebSocket en `wss://ACTUAL_COMPUTER_IP:8765`, no en `localhost` ni en `ws://`.

Los valores `0.0.0.0` de HTTP Host y WS Host son direcciones de escucha, no direcciones que deban abrirse en el visor. Cuando el servidor de transmisión y el controlador de dos brazos se ejecutan en el mismo ordenador, el destino UDP sigue siendo `127.0.0.1:5005`.

#### Inicio desde la línea de comandos (opcional)

Sin la interfaz de transmisión, ejecuta este comando desde la raíz del SDK. No lo ejecutes junto con un servidor iniciado desde la interfaz. `--adb never` desactiva la redirección ADB y activa automáticamente HTTPS / WSS.

```bash
python Quest_controller_stream/start_stream_server.py --http-host 0.0.0.0 --http-port 8080 --ws-host 0.0.0.0 --ws-port 8765 --udp-ip 127.0.0.1 --udp-port 5005 --adb never
```

</TabItem>
</Tabs>

Después de conectarte con el modo seleccionado, selecciona **Start XR Stream** en la página del visor. Comprueba los siguientes valores de estado:

| Estado de la página | Valor esperado |
| --- | --- |
| WebSocket | Conectado |
| XR | En ejecución |
| Ambos mandos | En seguimiento |

La página restaura la configuración guardada de WebSocket. Después de cambiar de modo, comprueba que el protocolo, la IP y el puerto del campo coincidan con la pestaña seleccionada y guarda la configuración.

</section>

<section className="section-card">

## Comprobar los datos de los mandos

Selecciona **Start Verify** en la interfaz de transmisión del ordenador. Mueve ambos mandos y comprueba que el recuento de paquetes aumente y que los datos de pose y botones cambien según tus acciones.

A continuación, selecciona **Stop Verify**. Mantén en funcionamiento el servidor, la conexión USB o WiFi seleccionada y la transmisión XR del visor. La verificación y el controlador de dos brazos utilizan el mismo puerto UDP 5005 y no pueden recibir datos simultáneamente.

| Tecla de terminal | Función |
| --- | --- |
| `1` / `2` / `3` / `4` | Abrir Controls, Left Hand, Right Hand y Logs. |
| `Tab` | Cambiar de página. |
| `Q` | Detener el servidor de transmisión y salir de la interfaz. |

</section>

<section className="section-card">

## Iniciar el control de dos brazos

:::warning[Despeja el área de movimiento antes de comenzar]

Detén la verificación y cualquier otro receptor en UDP 5005. Una vez que ambos mandos envíen datos válidos, el brazo izquierdo se moverá primero y después el derecho, sin solicitar la selección de un brazo. Asegura el robot, retira las cargas y despeja las trayectorias de movimiento y retorno antes de comenzar. Permanece junto al robot y mantente alejado de los puntos de atrapamiento.

:::

En una segunda terminal, desde la raíz del SDK:

```bash
conda activate t701-ht
cd scripts
python t701_ht_vr_dual_cartesian_qp_control.py
```

Espera a que ambos brazos alcancen sus poses iniciales y a que la terminal muestre `开始控制` (control iniciado).

| Entrada | Comportamiento del robot |
| --- | --- |
| Mantén pulsado **Squeeze** en el mando izquierdo o derecho | El brazo correspondiente sigue la pose del mando. |
| Suelta **Squeeze** | Mantiene la posición actual. |
| Utiliza **Trigger** mientras mantienes pulsado Squeeze | Abre o cierra la pinza correspondiente. |
| Pulsa el botón principal, identificado como A en el programa | Restablece suavemente los ángulos iniciales de las articulaciones de ese brazo para esta ejecución. |
| Pulsa `Ctrl+C` en la terminal de control | Devuelve los brazos a cero en modo MIT y detiene los motores. Espera a que finalice el apagado. |

Después de que finalice el controlador, pulsa `Q` en la interfaz de transmisión para detener el servidor y salir.

</section>

<section className="section-card">

## Solución de problemas

| Síntoma | Comprobación y acción |
| --- | --- |
| La página USB no se abre | Confirma la autorización de depuración USB, el estado `device` del dispositivo en `adb devices` y que el servidor de transmisión esté en ejecución. Utiliza `http://localhost:8080`. |
| La página WiFi no se abre | Confirma que el visor y el ordenador estén en la misma LAN. Utiliza `https://ACTUAL_COMPUTER_IP:8080`, responde al aviso del certificado y comprueba que el ordenador permita conexiones en los puertos 8080 y 8765. |
| WebSocket alterna entre Connecting y Reconnecting | USB utiliza `ws://localhost:8765` con Force HTTPS desactivado; WiFi utiliza `wss://ACTUAL_COMPUTER_IP:8765`. Comprueba si la página restauró la configuración del otro modo. |
| No se puede vincular el puerto UDP 5005 | Detén la verificación, `udp_receiver_test.py` o cualquier otro receptor que utilice el puerto. |
| No se reciben datos válidos de ambos mandos en 10 segundos | El programa finaliza antes de inicializar los brazos. Comprueba el seguimiento de ambos mandos, selecciona Start XR Stream, verifica la conexión WebSocket y confirma que el destino UDP sea `127.0.0.1:5005`. |
| Un brazo deja de seguir el mando | Si un mando no envía actualizaciones durante más de 250 ms, el programa detiene el seguimiento de ese lado y ordena al brazo mantener su posición. Suelta Squeeze y espera a que se recupere el seguimiento antes de volver a mantenerlo pulsado. |
| El modo de conexión cambia después de restablecer la configuración | Reset Defaults o la eliminación de la configuración guardada restablece WiFi / 8080. Vuelve a configurar el modo y los puertos en la pestaña seleccionada; cambiar de modo no restablece los puertos automáticamente. |

</section>

<section className="section-card">

## Interfaz de escritorio (opcional)

La interfaz de escritorio es `Quest_controller_stream/quest_stream_ui.py`. Requiere la dependencia opcional `PyQt5` y utiliza una configuración independiente en `.quest_stream_ui.json`. Se aplican los mismos requisitos de protocolo y dirección para USB y WiFi; configúralos por separado en la interfaz de escritorio.

</section>

</div>
