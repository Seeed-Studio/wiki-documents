---
description: Primeros pasos con Wio Tracker L2 Serie. Guía para la instalación del dispositivo, el flasheo del firmware y la conexión del dispositivo.
title: Primeros pasos con Meshtastic
keywords:
  - Meshtastic
image: https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/L2First.png
slug: /get_started_with_meshtastic_wio_tracker_l2
sku: 100029766
sidebar_position: 1
last_update:
  date: 11/26/2026
  author: Advent Jiang
createdAt: '2025-06-17'
updatedAt: '2026-12-09'
url: https://wiki.seeedstudio.com/es/get_started_with_meshtastic_wio_tracker_l2/
---

import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';


:::danger nota
Cuando el dispositivo se encuentre en los siguientes estados, no lo reinicies ni lo apagues manualmente. De lo contrario, podría quedar inutilizable.

1. Cuando no haya terminado el proceso de transmisión de mensajes
2. Cuando se esté configurando
:::

## Flashear el firmware


Visita [Meshtastic Web Flasher](https://flasher.meshtastic.org/).

Para flashear el firmware de `Wio Tracker L2 Pro` y `Wio Tracker L2`, selecciona `Seeed Wio Tracker L2` como dispositivo de destino y elige el firmware más reciente; después, haz clic en `Flash`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/Flash.png" alt="pir" width={800} height="auto" /></p>

Enciende el dispositivo y haz clic en `Enter DFU Mode`. Aparecerá un puerto serie llamado `Tracker L2`; haz clic en él y conéctalo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/StartFlash.png" alt="pir" width={800} height="auto" /></p>

Haz clic en **Flash** para comenzar. Al seleccionar **Full Erase and Install**, también se borran los ajustes y canales guardados en el dispositivo.

Si una actualización falla y el L2 deja de responder, sigue los [pasos de recuperación por USB](#la-pantalla-permanece-negra-después-de-flashear-el-firmware).

## Primeros pasos


### Cambio de interfaz


<Tabs>

<TabItem value="1" label="De MUI a BaseUI">
Ve a la página Setting **->** Selecciona `Reboot/Shutdown` **->** Mantén pulsado el icono de Bluetooth **->** Haz clic en `OK`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/MUIToBaseUI.png" alt="pir" width={900} height="auto" /></p>

:::tip
La ventana emergente para cambiar a BaseUI aparece cuando haces una `long-press` en el icono de Bluetooth.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/LongPress.gif" alt="pir" width={250} height="auto" /></p>

Si solo pulsas el icono de Bluetooth, entrarás en el modo Bluetooth. En ese caso, mantén pulsado el icono de Bluetooth que aparece en la pantalla y el dispositivo se reiniciará automáticamente en MUI.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/GoBackMUI.gif" alt="pir" width={250} height="auto" /></p>

:::

</TabItem>

<TabItem value="2" label="De BaseUI a MUI">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BasetoMui.png" alt="pir" width={900} height="auto" /></p>

</TabItem>
</Tabs>

### Conexión con el teléfono

**Paso 1. Buscar el ID del nodo**

Busca la dirección MAC en la etiqueta del dispositivo. El ID del nodo se basa en los últimos cuatro dígitos de la dirección MAC. Al último dígito se le debe aplicar `-2`. Por ejemplo, si el dispositivo indica 29CA, el ID real del nodo debe ser 29c8.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/MACAddress.png" alt="pir" width={300} height="auto" /></p>

**Paso 2. Entrar en el modo de conexión Bluetooth**

<Tabs>

<TabItem value="3" label="MUI">

Ve a la página `Setting`, pulsa `Reboot/Shutdown` y luego pulsa el `Bluetooth icon`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BluetoothModeMUI.png" alt="pir" width={800} height="auto" /></p>

:::tip

Al usar MUI, cambia primero al modo de emparejamiento Bluetooth antes de emparejar el teléfono. De lo contrario, el teléfono no podrá reconocer el dispositivo.
:::

El dispositivo se reiniciará en modo Bluetooth. El código de emparejamiento Bluetooth aparecerá en la pantalla.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BluetoothParingMode1.png" alt="pir" width={500} height="auto" /></p>

</TabItem>

<TabItem value="4" label="BaseUI">

El dispositivo siempre está en modo de emparejamiento Bluetooth, por lo que no requiere ninguna operación especial.

</TabItem>
</Tabs>

**Paso 2. Descargar la aplicación Meshtastic**

[Haz clic aquí](https://meshtastic.org/downloads/) para descargar la aplicación Meshtastic.

**Paso 3. Emparejar con el dispositivo**

<Tabs>

<TabItem value="5" label="IOS">

- Selecciona el dispositivo de destino en el panel de Bluetooth.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connect-radio.png" alt="pir" width={300} height="auto" /></p>

- Introduce el código que aparece en la pantalla y pulsa `Pair` para conectar el dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/pair1.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="6" label="Android">

- Selecciona el dispositivo de destino en el panel de Bluetooth.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndroidX1Connection.png" alt="pir" width={300} height="auto" /></p>

- Introduce el código que aparece en la pantalla y pulsa `OK` para conectar el dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/CodePairingPhone.png" alt="pir" width={300} height="auto" /></p>


</TabItem>
</Tabs>

### Configurar LoRa

Para comenzar a comunicarte a través de la red de malla, debes establecer tu región. Este ajuste controla el rango de frecuencias que utiliza el dispositivo y debe configurarse según tu ubicación.

**Lista de regiones**

|**Código de región**|**Descripción**|**Rango de frecuencias (MHz)**|**Ciclo de trabajo (%)**|**Límite de potencia (dBm)**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|Sin establecer|No aplicable|No aplicable|No aplicable|
|US|Estados Unidos|902.0 - 928.0|100|30|
|EU_868|Unión Europea 868 MHz|869.4 - 869.65|10|27|

Consulta [Regiones LoRa por país](https://meshtastic.org/docs/configuration/region-by-country/) para obtener una lista más completa.

:::info
**EU_868** debe cumplir un límite de ciclo de trabajo del 10 % por hora, calculado cada minuto sobre una ventana móvil de una hora. Si alcanzas ese límite, el dispositivo dejará de transmitir hasta que se permita de nuevo.
:::

<Tabs>

<TabItem value="7" label="Configurar en MUI">

Ve a la página `Setting` y pulsa `LeoR Region`; el dispositivo se reiniciará automáticamente.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/LoRaSetting.png" alt="pir" width={900} height="auto" /></p>

</TabItem>

<TabItem value="8" label="Configurar en BaseUI">

Ve a la página `LoRa Info`, pulsa `Region`, elige la región y luego pulsa `OK`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BaseUILoRa.png" alt="pir" width={900} height="auto" /></p>

</TabItem>

<TabItem value="9" label="Configurar en el teléfono">

<Tabs>
<TabItem value="ios" label="Aplicación para IOS">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/set-region.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicación para Android">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndridLorasetting.jpg" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

</TabItem>

</Tabs>

Ahora que has establecido la región LoRa en tu dispositivo, puedes continuar ajustando las [configuraciones de LoRa](https://meshtastic.org/docs/configuration/radio/lora/) según tus necesidades.

### Uso del mapa

<Tabs>

<TabItem value="10" label="Mapa sin conexión">

**Paso 1. Activar el GPS**

Debes activar el GPS para obtener la ubicación. Puedes configurarlo directamente en el dispositivo mediante `long pressing the position icon`. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/GPSEnableMUI.png" alt="pir" width={900} height="auto" /></p>

También puedes configurarlo en la aplicación del teléfono.

**Paso 2. Preparar la tarjeta SD**

Debes formatear la tarjeta SD e instalar el mapa en ella. Para consultar un tutorial detallado sobre el uso de la tarjeta SD, [haz clic aquí](/es/l2_sd_card).

**Paso 3. Instalar la tarjeta SD**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/SDCardPlugin.gif" alt="pir" width={450} height="auto" /></p>

**Paso 4. Ver el mapa**

Espera a que se cargue el mapa. Después de conectarse correctamente a Wi-Fi y obtener la ubicación, el dispositivo mostrará un mapa sin conexión.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/OfflineMapL2.png" alt="pir" width={450} height="auto" /></p>

</TabItem>

<TabItem value="11" label="Mapa en línea">

**Paso 1. Activar el GPS**

Debes activar el GPS para obtener la ubicación. Puedes configurarlo directamente en el dispositivo mediante `long pressing the position icon`. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/GPSEnableMUI.png" alt="pir" width={900} height="auto" /></p>

También puedes configurarlo en la aplicación del teléfono.

**Paso 2. Configurar y activar Wi-Fi**

Configura el nombre y la contraseña de Wi-Fi. Puedes hacerlo directamente en el dispositivo. 

:::tip

La red Wi-Fi a la que te conectes debe ser de 2,4 GHz. El dispositivo no puede utilizar redes Wi-Fi de 5 GHz.

:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiSetting.png" alt="pir" width={450} height="auto" /></p>

Wi-Fi está desactivado cuando la dirección IP de Wi-Fi está vacía y el icono de Wi-Fi está gris. Wi-Fi está activado cuando se muestra la dirección IP de Wi-Fi y el icono de Wi-Fi está blanco. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiStatus.png" alt="pir" width={900} height="auto" /></p>

Mantén pulsado el icono `Wifi` para cambiar su estado.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiSwitchMUI.png" alt="pir" width={450} height="auto" /></p>



**Paso 3. Ver el mapa**

Espera a que se cargue el mapa. Después de conectarse correctamente a Wi-Fi y obtener la ubicación, el dispositivo mostrará un mapa en línea.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/OfflineMapL2.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>


## Uso avanzado

### Conectar a través del sitio web

Si quieres enviar mensajes de texto y comunicarte con otros nodos desde el sitio web, ahora puedes conectar el dispositivo al [sitio web de Meshtastic](https://client.meshtastic.org/messages/broadcast/0).

  **Paso 1**: Cambia a BaseUI

  **Paso 2**: Abre el sitio web

[Haz clic aquí](https://client.meshtastic.org/messages/broadcast/0) para ir al sitio web.
 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshtasticWeb.png" alt="pir" width={1000} height="auto" /></p>

  **Paso 3**: Añade el nuevo dispositivo

    Haz clic en "+ New Connection". 

  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteAddNewConnection.png" alt="pir" width={600} height="auto" /></p>

    Elige el método de conexión serie. Abre el administrador de dispositivos para ver a qué puerto está conectado el dispositivo. Selecciona ese puerto en la ventana emergente.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteSerialConnection.png" alt="pir" width={1000} height="auto" /></p>

    Tu dispositivo aparecerá en la lista. Haz clic para conectarlo. Si la conexión se realiza correctamente, podrás ver el estado del dispositivo directamente en el sitio web.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteConnectionSuccess.png" alt="pir" width={300} height="auto" /></p>

### Configurar el GPS

Puedes ajustar el intervalo de actualización y el intervalo de difusión para obtener información de ubicación más actualizada.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS.png" alt="pir" width={500} height="auto" /></p>

En iOS, activa `Accurate Location`. De lo contrario, la ubicación podría ser imprecisa.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/IOSAccurateLocation.jpg" alt="pir" width={200} height="auto" /></p>


### Conexión de sensores

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/SensorConnection.png" alt="pir" width={500} height="auto" /></p>

Puedes añadir sensores al dispositivo mediante la interfaz Grove. Se ha comprobado que los siguientes sensores son compatibles con la interfaz Grove del dispositivo.

<table>
  <tr>
    <th colspan="2">Tipo de sensor</th>
    <th colspan="1">Modelo de sensor</th>
  </tr>
  <tr>
    <td rowspan="4">Sensor ambiental</td>
    <td>Presión</td>
    <td>BMP085</td>
  </tr>
  <tr>
    <td>Temperatura</td>
    <td>[MCP9808](https://www.seeedstudio.com/Grove-I2C-High-Accuracy-Temperature-Sensor-MCP9808.html) 、PCT2075</td>
  </tr>
  <tr>
    <td>Temperatura y humedad</td>
    <td>[SHT31](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-SHT31.html)/SHTC3/[SHT4X](https://www.seeedstudio.com/Grove-Temp-Humi-Sensor-SHT40-p-5384.html)、AHT10</td>
  </tr>
  <tr>
    <td>Temperatura, humedad y presión</td>
    <td>[BME280](https://www.seeedstudio.com/Grove-BME280-Environmental-Sensor-Temperature-Humidity-Barometer.html)</td>
  </tr>
  <tr>
    <td rowspan="2">Otros</td>
    <td>Frecuencia cardíaca y SpO₂</td>
    <td>[MAX30102](https://www.seeedstudio.com/MAXREFDES117-HEART-RATE-AND-PULSE-OXIMETRY-MONITOR-p-2762.html)</td>
  </tr>
  <tr>
    <td>Teclado I2C</td>
    <td>CardKB</td>
  </tr>
</table>

<Tabs>

<TabItem value="ios" label="iOS">

- Activa la telemetría para obtener datos de los sensores. Si quieres mostrar los datos de los sensores en la pantalla OLED, activa `on screen`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/TelemetryIOS.png" alt="pir" width={900} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicación Android">

- Activa la telemetría para obtener datos de los sensores. Si quieres mostrar los datos de los sensores en la pantalla OLED, activa `on screen`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/TelemetryL2.png" alt="pir" width={900} height="auto" /></p>

</TabItem>
</Tabs>

Por ejemplo, cuando se conecta un sensor ambiental Grove BME280 (temperatura, humedad y presión barométrica) a la interfaz Grove, las lecturas pueden mostrarse directamente en la pantalla táctil del dispositivo:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BME280.png" alt="BME280 display effect" width={600} height="auto" /></p>

### Otras funciones

<Tabs>

<TabItem value="12" label="MUI">

<Tabs>

<TabItem value="13" label="Barra de menú">
| Método de interacción | Efecto |
|---|---|
| Mantener pulsado el icono de inicio | Se resincroniza |
| Mantener pulsado el icono de la lista de nodos | Abre la página de filtrado de nodos |
| Mantener pulsado el icono de configuración | La pantalla se apaga |

</TabItem>


<TabItem value="15" label="Página de inicio">

| Método de interacción | Efecto |
|---|---|
| Pulsar el icono de mensajes| Abre la página de mensajes |
| Pulsar el icono de nodos | Abre la página de nodos |
| Pulsar el icono del reloj| Alterna entre la hora real y el tiempo de actividad |
| Mantener pulsado el icono de LoRa| Activa o desactiva la transmisión LoRa|
| Mantener pulsado el icono de notificaciones| Activa o desactiva las notificaciones|
| Pulsar el icono de notificaciones| Alterna entre sonido, aviso y sonido y aviso|
| Mantener pulsado el icono de GPS| Activa o desactiva el GPS|
| Mantener pulsado el icono de WiFi| Activa o desactiva WiFi|
| Mantener pulsado el icono de MQTT| Activa o desactiva MQTT|
| Pulsar el icono del código QR| Muestra el código QR del dispositivo |

</TabItem>

<TabItem value="16" label="Página de nodos">
| Método de interacción | Efecto |
|---|---|
| Pulsar un nodo| Muestra información detallada|
| Mantener pulsado un nodo| Abre el chat privado|
| Ver la posición de un nodo| Muestra la ubicación del nodo en el mapa|

</TabItem>

<TabItem value="17" label="Página de canales">
Mantén pulsado un canal para desactivar o activar las notificaciones. Selecciona y pulsa un canal para abrir la ventana de chat.

</TabItem>

<TabItem value="18" label="Página de mensajes">
Mantén pulsado un chat para eliminarlo. Selecciona y pulsa un chat para abrir la ventana de chat.

</TabItem>

<TabItem value="19" label="Página de configuración">

| Método de interacción | Efecto |
|---|---|
| Nombre corto del usuario | Cambia el nombre corto del dispositivo|
| Nombre largo del usuario | Cambia el nombre largo del dispositivo|
| PIN de pantalla | Establece una contraseña para iniciar el dispositivo |
| PIN de configuración | Establece una contraseña para modificar la configuración |
| Región | Configura la región LoRa|
| Ajuste predefinido del módem| Configura el ajuste predefinido de LoRa |
| Canal | Edita el canal|
| Función del dispositivo | Configura la función |
| WiFi | Establece el SSID y la contraseña de WiFi |
| Tiempo de espera de la pantalla| Establece el tiempo de espera de la pantalla|
| Brillo de la pantalla| Ajusta el brillo de la pantalla|
| Tema| Alterna entre fondos oscuros y claros |
| Calibración de la pantalla | Calibra la pantalla|
| Idioma| Cambia el idioma mostrado|
| Restablecimiento de fábrica | Restablece la configuración predeterminada |
| Restablecimiento de NodeDB | Borra los datos de los nodos |
| Borrar historial de chat | Borra el historial de chat |
| Reiniciar (icono verde) | Reinicia el dispositivo |
| Apagar (icono rojo) | Apaga el dispositivo |

</TabItem>

<TabItem value="20" label="Herramientas">
| Método de interacción | Efecto |
|---|---|
| Detector de malla| Muestra los nodos activos detectados |
| Escáner de señal| Muestra el RSSI y el SNR del nodo seleccionado |
| Trazado de ruta| Muestra la ruta del nodo seleccionado |
| Estadísticas | Muestra información sobre la decodificación de paquetes |
| Registro de paquetes | Muestra el registro del dispositivo|

</TabItem>
</Tabs>

</TabItem>

<TabItem value="13" label="BaseUI">

<Tabs>

<TabItem value="21" label="Inicio">
| Método de interacción | Efecto |
|---|---|
| Seleccionar "Sleep Screen" | Apaga temporalmente la pantalla; se reactiva al pulsar el botón de usuario |
| Seleccionar "Send Position" | Anuncia manualmente la posición del dispositivo a los nodos de la malla (acelera el descubrimiento) |

</TabItem>

<TabItem value="23" label="Nodo">

Ve a "Node Action"

| Método de interacción | Efecto |
|---|---|
| Seleccionar "Favorite" | Marca el nodo seleccionado como favorito|
| Seleccionar "Trace Route" | Realiza un trazado de ruta hasta el nodo seleccionado |

</TabItem>

<TabItem value="24" label="Posición">
| Método de interacción | Efecto |
|---|---|
| Seleccionar "GPS Toggle" | Activa o desactiva el GPS|
| Seleccionar "GPS Format" | Cambia el formato de PS|
| Seleccionar "Compass Headings" | Alterna entre rumbo dinámico, fijo y congelado para "N" |
| Seleccionar "Compass Calibrate" | Inicia una rutina de calibración de la brújula de 30 segundos |
</TabItem>

<TabItem value="25" label="LoRa">
| Método de interacción | Efecto |
|---|---|
| Seleccionar "LoRa Region" | Selecciona la región LoRa |
| Seleccionar "Device Role" | Cambia la función del dispositivo |
| Seleccionar "Radio Preset" | Permite elegir entre los ajustes predefinidos disponibles|

</TabItem>

<TabItem value="26" label="Sistema">
| Método de interacción | Efecto |
|---|---|
| Seleccionar "Notifications" | Activa o desactiva los pitidos|
| Seleccionar "Bluetooth Toggle" | Activa o desactiva Bluetooth|
| Seleccionar "Reboot/Shutdown" | Reinicia o apaga manualmente el dispositivo|

</TabItem>

</Tabs>

</TabItem>
</Tabs>

## Preguntas frecuentes

### El dispositivo no puede emparejarse con el teléfono mediante BLE

- Al usar MUI, cambia primero al modo de emparejamiento Bluetooth antes de emparejarlo con el teléfono. De lo contrario, el teléfono no podrá reconocer el dispositivo. Ve a la página `Setting`, pulsa `Reboot/Shutdown` y después pulsa el `Bluetooth icon`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BluetoothModeMUI.png" alt="pir" width={800} height="auto" /></p>

- Al usar BaseUI, después de configurar y activar WiFi, solo puedes conectar el dispositivo con la aplicación del teléfono a través de la red. 

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Network%20Connection.png" style={{width:350, height:'auto'}}/></div> 

### El dispositivo no puede conectarse a mi WiFi

- Asegúrate de conectarte a una red `2.4g Wifi`. El dispositivo no puede conectarse a una red WiFi de 5 GHz. Normalmente, el punto de acceso del teléfono se puede ajustar a 2,4 GHz en la configuración del teléfono. Por tanto, puedes probar primero con el punto de acceso del teléfono.

- Activa WiFi después de configurar el nombre y la contraseña de la red WiFi.

WiFi está desactivado cuando la dirección IP de WiFi está vacía y el icono de WiFi aparece en gris. WiFi está activado cuando se muestra la dirección IP de WiFi y el icono de WiFi aparece en blanco. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiStatus.png" alt="pir" width={900} height="auto" /></p>

### El dispositivo se apaga automáticamente

**Descripción**

- Después de encender el dispositivo, este se apaga o reinicia automáticamente al cabo de un tiempo.
- El registro del puerto serie funcionó durante un tiempo y luego se detuvo.

 Esto puede deberse a que el dispositivo se reinició o apagó manualmente de forma forzada mientras se encontraba en alguno de los siguientes estados: sin haber terminado el proceso de transmisión de mensajes, durante la configuración......

**Solución de problemas**

Debes borrar la memoria flash y volver a flashear el firmware más reciente.

### Restablecimiento de fábrica

Si deseas restaurar la configuración predeterminada, puedes realizar un restablecimiento de fábrica. Hay dos métodos para hacerlo.

<Tabs>

<TabItem value="7" label="Configurar en MUI">

Ve a la página `Setting`, haz clic en `Configure Reset`, selecciona `Factory Reset` y luego haz clic en `OK`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/FactoryResetMUI.png" alt="pir" width={900} height="auto" /></p>

El dispositivo se reiniciará con la configuración predeterminada.

</TabItem>

<TabItem value="9" label="Configurar en el teléfono">

Pulsa el botón `Factory Reset` en la aplicación. El dispositivo se reiniciará automáticamente con la configuración de fábrica. 
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Factory.png" alt="pir" width={400} height="auto" /></p>

</TabItem>

</Tabs>

### Fallo de mensajes directos

#### Restablecimiento de NodeDB

NodeDB es la base de datos local que almacena información sobre los nodos detectados en la red de malla actual. Si no puedes comunicarte con un nodo determinado, es posible que tu NodeDB haya almacenado información desactualizada de ese nodo. Tendrás que actualizarla.

<Tabs>

<TabItem value="7" label="Configurar en MUI">

Ve a la página `Setting`, haz clic en `Configure Reset`, selecciona `NodedB Reset` y luego haz clic en `OK`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/NodedbL2.png" alt="pir" width={900} height="auto" /></p>

El dispositivo se reiniciará.

</TabItem>

<TabItem value="9" label="Configurar en el teléfono">

Abre la aplicación y conéctate al dispositivo deseado. Ve a **Settings**->**Device**->**Device Config**->**Reset NodeDB**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDB3.png" alt="Device entry in Settings" width={300} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDB4.png" alt="Reset NodeDB button in Device Config" width={300} height="auto" /></p>

</TabItem>
</Tabs>


#### Intercambiar información de usuario

Cada nodo enviará periódicamente su propia información para que otros nodos de la red de malla puedan «verlo» y «reconocerlo». Dos nodos deben intercambiar su información para poder comunicarse entre sí. Si no puedes enviar ni recibir mensajes privados con otro nodo de la lista, puedes solicitar manualmente que intercambien información en la aplicación.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/USERINFO.png" alt="Device entry in Settings" width={300} height="auto" /></p>

#### Regenerar la clave privada

Cada nodo posee un par de claves pública y privada. Para intercambiar un mensaje privado cifrado, el remitente lo cifra con la clave pública del destinatario y solo la clave privada de ese destinatario puede descifrarlo. Por tanto, dos nodos pueden comunicarse de forma privada una vez que conocen sus respectivas claves públicas. Si un nodo sigue fallando al transmitir mensajes privados, prueba a regenerar su clave privada. Después, elimina ese nodo de las listas de nodos de los demás dispositivos para que puedan volver a conectarse y obtener su nueva clave pública.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/RenerateKey.png" alt="Device entry in Settings" width={600} height="auto" /></p>

Reinicia el dispositivo que presenta el fallo para que la configuración surta efecto.

:::note
Después de regenerar la clave, los demás dispositivos deben volver a conectarse al nodo. Por ello, es mejor eliminar el nodo de sus listas de nodos.
:::

### Calidad de la señal

- **SNR** refleja la calidad del enlace de comunicación. Un dispositivo normal suele funcionar por encima de -7 dB. Un dispositivo con una SNR inferior a -10 dB presenta un rendimiento deficiente.

- **RSSI** depende tanto del dispositivo como de su entorno. Un dispositivo normal suele funcionar por encima de -110 dBm. Se considera que un dispositivo con una RSSI inferior a -115 dBm presenta un rendimiento deficiente.

      Para obtener la mejor señal, utiliza el dispositivo en una zona abierta, sin obstáculos y con interferencias mínimas.

### ¿Por qué los mensajes solo llegan en una dirección?

Si recibes mensajes de otro nodo con regularidad, pero tus respuestas rara vez le llegan, es posible que tengas un **enlace asimétrico**. Por ejemplo, un nodo de alta potencia puede llegar hasta ti aunque tu respuesta sea demasiado débil para que la reciba. Las interferencias cerca de ese nodo también pueden ocultar tu respuesta. Un solo mensaje perdido no indica por sí mismo un fallo de hardware.

1. Comprueba que ambas radios utilicen la misma región, configuración predefinida del módem y ranura de frecuencia. Para probar un canal, utiliza el mismo nombre y la misma clave de canal.
2. En una zona abierta y a corta distancia, envíen por turnos algunos mensajes numerados en ese canal. Comprueben qué números llegaron realmente a cada extremo. Una confirmación de difusión puede significar simplemente que otro nodo retransmitió el mensaje.
3. Repite la prueba a la distancia original. Si solo una dirección deja de ser fiable, eleva las antenas o aleja el nodo receptor de los transmisores cercanos y vuelve a intentarlo.

### Mapeo de la batería

```bash
#define OCV_ARRAY 4180, 4040, 3864, 3800, 3745, 3710, 3687, 3663, 3623, 3482, 3300 
```

### ¿Por qué mi posición aparece desplazada en otros nodos?

Este es el comportamiento esperado, no un fallo del GPS ni del hardware. Cada canal tiene un ajuste **Position precision**, cuyo valor predeterminado es **13 bits**. Esto redondea cada posición que transmites a una cuadrícula de aproximadamente ±2,9 km (un valor predeterminado de privacidad para canales compartidos), mientras que tu propio dispositivo muestra su posición con precisión completa a través de Bluetooth. Por eso tu posición parece precisa en tu dispositivo, pero otros nodos la ven desplazada.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-off.png" alt="Precise location off, slider at ±2.9 km" width={300} height="auto" /></p>

Para enviar la posición con precisión completa, actívala en **cada** dispositivo:

1. Abre **Channels** en la aplicación Meshtastic y pulsa tu canal.
2. Activa **Precise location** (establece la precisión en 32 = completa).
3. Repite el proceso en cada dispositivo: el ajuste surte efecto en el emisor.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-on.jpg" alt="Precise location on (full precision)" width={300} height="auto" /></p>

Alternativa mediante CLI: `meshtastic --ch-set module_settings.position_precision 32 --ch-index 0`

**Nota (firmware 2.8+):** los canales públicos (sin clave, con la clave predeterminada o con una clave de un solo byte) están limitados a 15 bits (aproximadamente 729 m). Utiliza un **canal privado con una clave aleatoria** para obtener precisión completa.

### La pantalla permanece negra después de flashear el firmware

Si la herramienta de flasheo ha terminado o ha informado de un error y la pantalla permanece negra, pulsa **RST** una vez (en el lado derecho, debajo de la ranura microSD). Si Meshtastic se inicia, la recuperación ha finalizado.

**Prueba la pantalla del L2 Pro antes de volver a flashear**

Si la pantalla permanece negra, prueba la prueba experimental para la pantalla LCD a color del **Wio Tracker L2 Pro**. Esta restablece la pantalla y enciende la retroiluminación. La prueba se ejecuta en la RAM y deja intactos el firmware y la configuración.

1. Descarga [L2-Pro-Screen-Test-v1.0.zip](https://files.seeedstudio.com/wiki/Display_Recovery/L2-Pro-Screen-Test-v1.0.zip) y descomprímelo. Abre `L2-Screen-Test.html` en Chrome o Edge de escritorio. Cierra cualquier otra herramienta de flasheo o monitor serie y desconecta las demás placas ESP.
2. Pon el interruptor del L2 Pro en **OFF** y conéctalo al ordenador con un cable USB de datos. Mantén pulsado **U/B**, pon el interruptor en **ON**, espera dos segundos y suelta **U/B**. Es normal que la pantalla esté negra en el modo de descarga.
3. Confirma el modelo, haz clic en **Run screen test**, selecciona el puerto serie USB del rastreador y haz clic en **Connect**. Si no aparece ningún puerto, prueba con otro cable de datos o puerto USB y repite el paso 2. Si sigue sin aparecer ningún puerto, suelta **U/B**, pulsa **RST** una vez e informa del problema de conexión al [soporte de Seeed](mailto:techsupport@seeed.io). La prueba de pantalla no se ha ejecutado.
4. Observa el rastreador hasta que termine la prueba y luego haz clic en **Save log**.

**¿Qué debería mostrar la pantalla LCD?**

<p style={{textAlign: 'center'}}><a href="https://files.seeedstudio.com/wiki/Display_Recovery/L2-Pro-Screen-Test-Guide.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/Display_Recovery/L2-Pro-Screen-Test-Guide.png" alt="L2 Pro LCD test. White, red, green and blue screens lead to eight vertical bars. A dark screen, a faint glow without an image or incomplete bars are abnormal during the test." width={920} height="auto" /></a></p>

- **Normal.** Los colores blanco, rojo, verde y azul llenan la pantalla durante unos dos segundos cada uno. Después aparecen ocho barras verticales que permanecen en pantalla hasta que pulses **RST**. La barra situada más a la derecha es negra por diseño.
- **Anormal.** Durante la prueba, la pantalla permanece completamente oscura, emite un brillo tenue sin imagen, se queda fija en un color o muestra barras incompletas o distorsionadas. El navegador puede mostrar `Test finished` aunque la pantalla haya permanecido negra.

**Volver al firmware instalado**

Suelta **U/B** y pulsa **RST** una vez. Si aparecen la pantalla de inicio y el menú habituales, puedes detenerte aquí. Si la pantalla permanece negra o vuelve a ponerse negra, envía el registro guardado al [soporte de Seeed](mailto:techsupport@seeed.io). Indica si viste las barras de colores, solo un brillo o ninguna luz.

**Reinstala Meshtastic si el dispositivo sigue sin iniciarse**

Si el L2 sigue sin iniciarse, utiliza el modo de descarga USB para reinstalar el firmware.

1. Desliza el interruptor de alimentación a **OFF**. Conecta el L2 directamente al ordenador con un cable USB-C de datos.
2. Mantén pulsado **U/B** (el botón situado justo debajo del interruptor de alimentación). Mantenlo pulsado mientras deslizas el interruptor a **ON**. Espera unos dos segundos y luego suelta **U/B**.

   <p style={{textAlign: 'center'}}>
     <a href="https://files.seeedstudio.com/l2-pro-games/L2_USB_Recovery.gif">
       <img src="https://files.seeedstudio.com/l2-pro-games/L2_USB_Recovery.gif" alt="Holding the U/B button while sliding the Wio Tracker L2 power switch to ON, then releasing U/B." width={270} height={480} loading="lazy" />
     </a>
   </p>

3. La pantalla permanece negra en el modo de descarga. Abre [Meshtastic Web Flasher](https://flasher.meshtastic.org/) en Chrome o Edge de escritorio, selecciona **Seeed Wio Tracker L2**, elige la versión del firmware y haz clic en **Flash**. Selecciona el puerto serie USB del L2 cuando se te solicite. Si no aparece ningún puerto, prueba con otro cable USB de datos u otro puerto USB y repite los pasos 1 y 2.
4. Mantén conectado el cable USB hasta que la herramienta de flasheo indique que la instalación ha finalizado. Con **U/B** suelto, pulsa **RST** una vez para iniciar Meshtastic.

Si el L2 sigue mostrando una pantalla negra después de un flasheo correcto, prueba primero el firmware de fábrica del L2 o Meshtastic `2.8.2 beta` y, después, flashea la versión que necesites.

### ¿Por qué mi rastreador muestra coordenadas en cero o no obtiene una posición GPS?

En la aplicación Meshtastic, abre la [configuración de posición](https://meshtastic.org/docs/configuration/radio/position/). Para usar el receptor integrado, establece **GPS Mode** en **Enabled** y desactiva **Fixed Position**. Guarda los cambios y deja el rastreador inmóvil a cielo abierto durante un máximo de 15 minutos. Si las coordenadas siguen en cero, prueba la siguiente prueba.

**Ejecutar la prueba de GPS en exteriores**

Esta prueba temporal se ejecuta en la RAM del **Wio Tracker L2 y L2 Pro con pantalla LCD a color**. No modifica el firmware ni la configuración instalados. Carga primero el L2 Pro. Para la placa L2, conecta una batería compatible y cargada.

1. Descarga [L2-GPS-Outdoor-v1.1.zip](https://files.seeedstudio.com/l2-pro-games/L2-GPS-Outdoor-v1.1.zip), descomprímelo y abre `L2-GPS-Outdoor.html` en Chrome o Edge de escritorio. Cierra las demás herramientas de comunicación serie.
2. Apaga el rastreador (**OFF**) y conecta un cable USB de datos. Mantén pulsado **U/B**, enciéndelo (**ON**), espera dos segundos y suelta **U/B**.
3. Confirma el modelo en la página, haz clic en **Load into RAM** y selecciona el puerto USB del rastreador. Espera a que aparezca **READY** en el rastreador. Deja el interruptor de alimentación en **ON** y desconecta el USB.
4. En exteriores, pulsa **U/B** una vez y suéltalo. Comprueba que aparezca **LIVE** y que el temporizador se inicie. Deja el rastreador inmóvil con una vista despejada del cielo hasta que aparezca **RESULT**, durante un máximo de 15 minutos.

<div style={{display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "1rem", marginBottom: "1rem"}}>
  <figure style={{flex: "1 1 270px", maxWidth: "340px", margin: 0, textAlign: "center"}}>
    <a href="https://files.seeedstudio.com/l2-pro-games/L2-GPS-Ready.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/l2-pro-games/L2-GPS-Ready.png" alt="READY screen prompting you to press U/B to start the test" style={{width: "100%", height: "auto", borderRadius: "6px"}} /></a>
    <figcaption><strong>READY</strong> · Esperando a que se pulse U/B</figcaption>
  </figure>
  <figure style={{flex: "1 1 270px", maxWidth: "340px", margin: 0, textAlign: "center"}}>
    <a href="https://files.seeedstudio.com/l2-pro-games/L2-GPS-Live.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/l2-pro-games/L2-GPS-Live.png" alt="LIVE screen at eight seconds with valid GPS messages and no fix yet" style={{width: "100%", height: "auto", borderRadius: "6px"}} /></a>
    <figcaption><strong>LIVE</strong> · Temporizador en marcha, buscando una posición</figcaption>
  </figure>
</div>

Cuando el temporizador avanza, la prueba está en marcha. Si los contadores `RX` y `NMEA` aumentan, el rastreador está recibiendo bytes y leyendo mensajes válidos. Es posible que aún esté buscando una posición.

**¿Sigue en READY?** La prueba no ha llegado a la pantalla de ejecución. Suelta **U/B** por completo y, después, púlsalo durante aproximadamente medio segundo. Si nada cambia, vuelve a cargar la prueba e intenta pulsar **U/B** con el USB conectado. Si el rastreador se reinicia al desconectarlo, comprueba la batería y vuelve a cargar la prueba.

**Consultar el resultado en el rastreador**

<div style={{display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "1rem", marginBottom: "1rem"}}>
  <figure style={{flex: "1 1 270px", maxWidth: "340px", margin: 0, textAlign: "center"}}>
    <a href="https://files.seeedstudio.com/l2-pro-games/L2-GPS-Fix.jpg" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/l2-pro-games/L2-GPS-Fix.jpg" alt="Photo of the L2 showing GPS FIX at 54 seconds, with a first fix at 44 seconds" style={{width: "100%", height: "auto", borderRadius: "6px"}} /></a>
    <figcaption><strong>GPS FIX</strong> · Foto de una prueba real</figcaption>
  </figure>
  <figure style={{flex: "1 1 270px", maxWidth: "340px", margin: 0, textAlign: "center"}}>
    <a href="https://files.seeedstudio.com/l2-pro-games/L2-GPS-No-Fix.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/l2-pro-games/L2-GPS-No-Fix.png" alt="Simulated NO FIX screen after 15 minutes with four satellites in view and none used" style={{width: "100%", height: "auto", borderRadius: "6px"}} /></a>
    <figcaption><strong>NO FIX</strong> · Ejemplo después de 15 minutos</figcaption>
  </figure>
</div>

La foto muestra una primera posición a los **44 segundos** (`TTFF`) y una posición confirmada a los **54 segundos**. El receptor detectó hasta 19 satélites (`MAX SV`) y utilizó hasta 5 (`MAX U`). Estas cifras varían según las condiciones. Un único resultado **NO FIX** no demuestra que exista un fallo de hardware.

| Pantalla | Qué significa y qué hacer |
| --- | --- |
| **GPS FIX** | El receptor mantuvo una posición durante unos 10 segundos. Si Meshtastic sigue mostrando coordenadas en cero después de reiniciar, vuelve a comprobar su configuración de posición. |
| **BRIEF FIX** | El receptor obtuvo una posición, pero no pudo confirmarla durante 10 segundos. Mantén el rastreador inmóvil y vuelve a intentarlo. |
| **NO FIX** | No se recibió ninguna posición válida en 15 minutos. Vuelve a intentarlo lejos de edificios y árboles. |
| **NO UART DATA** | No se recibió ningún byte del receptor. Guarda una foto de la pantalla que incluya el contador `RX`. |
| **NO VALID NMEA**, **NMEA ONLY** o **DATA LOST** | La prueba no pudo leer mensajes GPS válidos, no recibió el estado de posición o perdió el flujo de datos. Incluye los contadores `NMEA` y `BAD` al informar del problema. |
| **POWER ERROR** o **UART ERROR** | La prueba no pudo confirmar el control de alimentación del GPS o encontró un error en el puerto serie. Anota el mensaje exacto. |

**Toma una foto antes de reiniciar.** El registro del navegador solo cubre la configuración inicial. Pulsa **U/B** para repetir la prueba, o suelta **U/B** y pulsa **RST** una vez para volver a tu firmware habitual. Si el problema persiste, envía la foto y la versión de tu firmware Meshtastic al [soporte de Seeed](mailto:techsupport@seeed.io). Si la pantalla permaneció en **READY**, indica si el botón funcionó con el USB conectado.

## Recursos

- [Cálculo del consumo de energía](https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/wio-tracker-l2%20power%20consumption%20.xlsx)

## Soporte técnico y debate sobre el producto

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
