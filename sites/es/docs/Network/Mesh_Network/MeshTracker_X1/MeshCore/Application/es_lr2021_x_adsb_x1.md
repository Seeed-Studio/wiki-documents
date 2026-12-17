---
description: Esta guía explica cómo recibir transmisiones ADS-B de 1090 MHz en MeshTracker X1 y ver informes de aeronaves en MTools BLE.
title: Seguimiento de aeronaves ADS-B con SenseCAP MeshTracker X1
sidebar_label: ADS-B
keywords:
  - ADS-B
  - LR2021
  - MeshTracker X1
  - MeshCore
  - MTools BLE
  - TapTap
  - 1090 MHz
image: https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/ADS-FIrst.png
slug: /lr2021_x_adsb_x1
sku: 100093876,100019795
sidebar_position: 2
last_update:
  date: 11/13/2026
  author: Michelle Huang
createdAt: 2026-12-17T00:00:00.000Z
updatedAt: '2026-12-17'
url: https://wiki.seeedstudio.com/es/lr2021_x_adsb_x1/
---

El SenseCAP MeshTracker X1 utiliza una radio Semtech LR2021. Con una versión de TapTap compatible con ADS-B, un X1 puede escuchar transmisiones de aeronaves cercanas en 1090 MHz y enviar informes a un teléfono por Bluetooth.

:::caution
Utiliza esta configuración únicamente para recepción pasiva y aprendizaje. Cumple la normativa local y nunca transmitas en frecuencias aeronáuticas. Los informes pueden estar retrasados o incompletos. No utilices esta pantalla para navegar ni para evitar colisiones. Busca otra forma de comunicarte mientras el X1 esté en modo ADS-B.
:::

## Hardware y aplicaciones

- [SenseCAP MeshTracker X1](https://www.seeedstudio.com/SenseCAP-MeshTracker-X1-for-Meshcore-p-7047.html)
- [Aplicación MeshCore](https://meshcore.co.uk/) para configurar el X1 y comprobar la comunicación de malla después de las pruebas
- [MTools BLE](https://taptap.mtoolstec.com/) para consultar la lista de aeronaves, el radar y los detalles
- Un lugar seguro con una vista despejada del cielo

## Instalar el firmware TapTap

### USB con MTools Flasher

**Paso 1. Selecciona la versión para X1**

Abre [MTools Firmware Flasher](https://mtoolstec.com/flasher/) y selecciona **nRF52840** -> **MeshTracker X1 TapTapFW**.

![MTools Flasher con MeshTracker X1 TapTapFW seleccionado y compatibilidad con ADS-B indicada en las notas de la versión](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/flash1.png)

**Paso 2. Conéctate al gestor de arranque**

1. Conecta el X1 al ordenador. Haz clic en **Enter DFU Mode** y selecciona el puerto serie del X1 si se te solicita.
2. Espera a que el X1 se reinicie en su gestor de arranque. El puerto serie original puede desaparecer brevemente. Cuando aparezca el nuevo puerto, haz clic en **Connect**, selecciona el puerto del gestor de arranque del X1 y confirma en el navegador.
3. Comprueba el estado de la conexión. 

![Panel de conexión del dispositivo con los controles Connect y Enter DFU Mode antes de conectar el X1](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/flash2.png)

**Paso 3. Flashea el firmware y espera al reinicio**

Haz clic una vez en **Flash Firmware**. Deja abierta la pestaña del navegador y mantén el cable conectado hasta que termine la transferencia.

![Botón Flash Firmware antes de conectar el gestor de arranque](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/flash3.png)

Espera a que el X1 se reinicie antes de desconectarlo. Si el registro muestra `Flash failed`, comprueba el dispositivo de destino seleccionado y el puerto del gestor de arranque antes de volver a intentarlo.

## Uso de ADS-B

### Cambiar el X1 al modo ADS-B

Mantén el X1 encendido. Sal al exterior y busca un lugar seguro con una vista despejada del cielo. Mantén el teléfono dentro del alcance de Bluetooth. **Pulsa y suelta el botón frontal cuatro veces seguidas rápidamente.** Escucha el tono de cambio de modo. Si lo pulsas cuatro veces más, el X1 volverá al modo MeshCore.

### Ver informes de aeronaves en MTools BLE

1. Abre **MTools BLE**->**Tool**->**ADS-B**, permite el acceso a dispositivos cercanos y selecciona tu X1.

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/ADS-B-MTOOL.png" width="290" loading="lazy" alt="MTools BLE radar in North up mode with aircraft markers" />
</div>

2. Busca **NMEA stream confirmed**. Si la pantalla muestra **Waiting for aircraft**, deja el receptor en funcionamiento. La luz verde parpadeará cuando no se reciban datos. Debes llevar tu X1 a un lugar con el cielo despejado.

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/normal_scanning_status.gif" width="290" loading="lazy" alt="MTools BLE radar in North up mode with aircraft markers" />
</div>

La luz azul parpadeará cuando se reciban datos.

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/scanned_statis_must_open_sky.gif" width="290" loading="lazy" alt="MTools BLE radar in North up mode with aircraft markers" />
</div>

Comprueba **Active** y la antigüedad de **Report** de cada aeronave. La caché puede conservar entradas antiguas. Estos ejemplos proceden de tres pantallas observadas en la aplicación cliente.
<div align="center">
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/ADS_B_Airplane.png" width="290" loading="lazy" alt="MTools BLE aircraft list showing four active targets" />
</div>


### Ver aeronaves en el radar

Pulsa **Radar**. Elige **North up** para mantener el norte en la parte superior o **Heading up** para orientar la pantalla según el rumbo. Pulsa una aeronave para resaltarla y, a continuación, abre **Details**.

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/Radar_ADS_B.png" width="290" loading="lazy" alt="MTools BLE radar in North up mode with aircraft markers" />
</div>


## Volver a MeshCore

Desconecta MTools BLE. Con el X1 todavía en modo ADS-B, pulsa el botón cuatro veces de nuevo para volver a MeshCore.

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

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>