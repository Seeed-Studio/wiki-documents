---
description: Esta guía explica cómo flashear el firmware EasySkyMesh en Wio Tracker L2 Pro y configurar las funciones de ahorro de energía para redes MeshCore de bajo consumo y aplicaciones IoT.
title: Ahorro de energía
keywords:
  - MeshCore
  - EasySkyMesh
  - Wio Tracker L2 Pro
  - Ahorro de energía
  - Bajo consumo de energía
  - Red de malla LoRa
  - Firmware IoT
image: https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/L2Pro/Easyskymesh/Easyskymesh.png
slug: /easyskymesh_wio_tracker_l2_pro
sku: 100029766
sidebar_position: 1
last_update:
  date: 12/29/2026
  author: Michelle Huang
createdAt: 2026-12-29T00:00:00.000Z
updatedAt: '2026-12-29'
url: https://wiki.seeedstudio.com/es/easyskymesh_wio_tracker_l2_pro/
---

# Firmware IoT EasySkyMesh para Wio Tracker L2 Pro

[EasySkyMesh](https://github.com/IoTThinks/EasySkyMesh) añade gestión de energía y envío de datos de sensores a [MeshCore](https://meshcore.io/). En Wio Tracker L2 Pro, puedes usar la radio con un teléfono o un ordenador, retransmitir paquetes como repetidor o alojar una sala de chat compartida.

![Hardware Wio Tracker L2 Pro con su pantalla táctil y antena](https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/L2Pro/Easyskymesh/Easyskymesh.png)

## Flasheo del firmware

### Preparación del hardware

- [Wio Tracker L2 Pro](https://wiki.seeedstudio.com/es/meshtastic_wio_tracker_l2_intro/) con su antena LoRa conectada
- Cable de datos USB tipo C
- Ordenador con Chrome o Edge de escritorio

Exporta tu configuración actual antes de flashear. Al cambiar desde Meshtastic, se reemplaza el firmware existente. Guarda una copia de tu configuración si planeas [volver a Meshtastic](https://wiki.seeedstudio.com/es/get_started_with_meshtastic_wio_tracker_l2/).

### Seleccionar y compilar el firmware EasySkyMesh

1. Abre [EasySkyMesh Build & Flash](https://easyskymesh.com/).
2. Establece **Release** en **PowerSaving-v18**. Desmarca **Built only** e **In progress** para ver todos los destinos.
3. Introduce `Wio_Tracker_L2` en **Target**. Despliega **wio-tracker-l2** si es necesario.
4. Elige una fila de la tabla y haz clic en **Build** en esa fila. Espera a que termine la compilación.

| Lo que quieres hacer | Destino |
| --- | --- |
| Conectar un teléfono mediante Bluetooth Low Energy | `Wio_Tracker_L2_companion_radio_ble` |
| Conectar un ordenador mediante USB | `Wio_Tracker_L2_companion_radio_usb` |
| Retransmitir paquetes entre nodos | `Wio_Tracker_L2_repeater` |
| Alojar un chat grupal | `Wio_Tracker_L2_room_server` |

![EasySkyMesh mostrando los cuatro destinos de Wio Tracker L2 en PowerSaving-v18](https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/L2Pro/Easyskymesh/l2-targets.png)

### Flashear mediante USB

1. Conecta el L2 Pro a tu ordenador. Cierra cualquier monitor serie que esté usando el dispositivo.
2. Haz clic en **Flash** para la compilación completada. Para una primera instalación o un cambio desde otra familia de firmware, elige la opción de instalación nueva. Para una actualización compatible con la misma función, elige la opción de actualización y deja **Erase device** sin marcar.
3. Selecciona el puerto serie del L2 Pro en el cuadro de diálogo del navegador y haz clic en **Connect**. Mantén el cable conectado hasta que la herramienta de flasheo indique que el proceso se ha completado correctamente.
4. Reinicia el dispositivo si no se reinicia automáticamente.

#### Alternativa: MeshCore Web Flasher

Si descargaste la compilación para ESP32-S3, abre [MeshCore Web Flasher](https://meshcore.io/flasher) y selecciona **Custom Firmware**.

![Opción Custom Firmware en la lista de dispositivos de MeshCore Web Flasher](https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/L2Pro/Easyskymesh/Choose_Custom_Firmware_MeshCore_EasySkyMesh.png)

Selecciona el archivo L2 que termina en `freshInstall-merged.bin` para una instalación nueva o en `upgrade.bin` para una actualización compatible. Comprueba la placa y la función en el nombre del archivo antes de hacer clic en **Flash**. Elige el puerto serie USB y espera a que termine el proceso.

### Verificar la instalación

Para un dispositivo complementario, abre la [aplicación MeshCore](https://app.meshcore.nz/) y conéctate mediante el transporte que seleccionaste. Para un repetidor o servidor de sala, abre la consola del dispositivo y ejecuta `powersaving` para comprobar que el firmware responde.

Antes de transmitir, selecciona una configuración de radio predefinida permitida en tu región. Usa la misma configuración en un segundo nodo MeshCore. Para un dispositivo complementario BLE o USB, envía un mensaje de prueba y confirma que el otro nodo lo recibe.

## Ahorro de energía

Una instalación nueva de PowerSaving activa el ahorro de energía de forma predeterminada. Una actualización puede conservar la configuración anterior. Comprueba el estado actual antes de cambiarlo.

### Firmware para dispositivo complementario

Si tu dispositivo complementario ofrece la CLI de PowerSaving, usa el siguiente comando para seleccionar el perfil de recepción equilibrado.

```text
set radio.rxps balanced
```

Prueba la recepción de mensajes con la pantalla inactiva antes de confiar en esta configuración sobre el terreno.

### Firmware para repetidor y servidor de sala

Abre la consola de administración del nodo. Para la administración remota, inicia sesión primero como administrador.

![Apertura de la consola de administración del repetidor MeshCore](https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/L2Pro/Easyskymesh/EasySkyMesh_Powersaving_On.png)

Ejecuta el siguiente comando para comprobar el estado actual.

```text
powersaving
```

Si el ahorro de energía está desactivado, actívalo y vuelve a comprobarlo.

```text
powersaving on
powersaving
```

Confirma que la respuesta indica que el ahorro de energía está activado. Después de reiniciar, repite la comprobación y verifica que el nodo sigue retransmitiendo paquetes o prestando servicio a la sala.

## Soporte técnico y debate sobre productos

<p style={{textAlign: 'center'}}>
  <a href="https://www.facebook.com/groups/1755190828846458" target="_blank">
    <img
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BannerQRCode_FBNew.jpg"
      border="0"
      style={{width: '90%', maxWidth: '800px', height: 'auto'}}
    />
  </a>
</p>

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion"></a>
</div>
