---
description: Comienza a usar la SenseCAP MeshPager X2 Serie con botones físicos, MUI y Base UI, emparejamiento Bluetooth, mensajería, GNSS y mapas en microSD.
title: Primeros pasos con Meshtastic
keywords:
  - MeshPager X2 Serie
  - Meshtastic
slug: /x2_get_started_for_meshtastic
sidebar_position: 1
last_update:
  date: 11/26/2026
  author: Advent Jiang
createdAt: '2026-08-28'
updatedAt: '2026-12-07'
url: https://wiki.seeedstudio.com/es/x2_get_started_for_meshtastic/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

La SenseCAP MeshPager X2 Serie utiliza botones físicos para manejar dos interfaces de Meshtastic: **MUI**, con páginas gráficas y mapas, y **Base UI**, con pantallas de información y menús.

Para consultar las especificaciones, los conectores y las asignaciones de pines, consulta la [introducción a la SenseCAP MeshPager X2 Serie](/es/meshpager_x2_intro/).

:::caution Antes de encender
Conecta una antena LoRa adecuada para la banda de funcionamiento. Utiliza la batería especificada para X2, apta para una **carga de 4,4 V**; una celda con una tensión máxima de carga de 4,2 V no es adecuada.
:::

## Flashear el firmware

Si el firmware ya está instalado, continúa con [Primeros pasos](/es/x2_get_started_for_meshtastic/#primeros-pasos). Si no aparece el puerto serie de X2 o la herramienta de flasheo no puede conectarse, [entra manualmente en el modo de descarga](/es/x2_get_started_for_meshtastic/#entrar-en-el-modo-de-descarga-manualmente).

1. Conecta X2 a tu ordenador con un cable USB de datos. Abre [Meshtastic Web Flasher](https://flasher.meshtastic.org/) en Chrome o Edge para escritorio.
2. Haz clic en **Select Target Device**, busca `MeshPager` y elige **Seeed MeshPager X2** en **Supported Devices**.

   <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/X2_flasher1.png" alt="Supported Devices list with the Seeed MeshPager X2 card outlined in red" width={2578} height={1552} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

3. En **Firmware**, selecciona una versión que incluya X2. Haz clic en **Flash**, revisa las notas de la versión y haz clic en **Continue** si se te solicita. La captura muestra una compilación nocturna como ejemplo.

   <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/X2_flasher2.png" alt="Web Flasher with Seeed MeshPager X2 selected and the firmware version selector visible" width={3488} height={1614} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

4. Para una actualización rutinaria del firmware, deja **Full Erase and Install** sin marcar y haz clic en **Update**. Un borrado completo elimina la configuración y los canales. Haz primero una copia de seguridad si necesitas una instalación limpia.

   <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/meshpager-x2-web-flasher-update.png" alt="MeshPager X2 flash dialog with Full Erase and Install unchecked and the Update button below it" width={1036} height={883} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

5. En el selector de puertos del navegador, selecciona el puerto que apareció al conectar X2 y haz clic en **Connect**. En el siguiente ejemplo de macOS, aparece como **USB JTAG/serial debug unit**.

   <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/X2_flasher3.png" alt="Browser serial port chooser with the USB JTAG/serial debug unit outlined in red" width={3520} height={1624} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

6. Mantén el cable conectado hasta que la herramienta de flasheo indique que ha terminado y espera a que se inicie Meshtastic. La captura muestra la escritura del sistema de archivos durante un borrado e instalación completos.

   <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/X2_flasher4.png" alt="Web Flasher showing the filesystem write at 100% during a full erase and install" width={3614} height={1788} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

Si has descargado una versión, puedes [flashear las imágenes de X2 con la herramienta de navegador de Espressif](/es/x2_get_started_for_meshtastic/#flashear-una-versión-con-esptool-js). Para obtener instrucciones de línea de comandos, consulta [Instalación manual del firmware con esptool](/es/x2_get_started_for_meshtastic/#instalación-manual-del-firmware).

:::caution Utiliza únicamente firmware para X2
Utiliza firmware para **Seeed MeshPager X2** (`seeed_meshpager_x2`) y sigue las instrucciones suministradas con la imagen. Activa el borrado completo solo cuando sea necesario y haz primero una copia de seguridad de la configuración.
:::

### Entrar manualmente en el modo de descarga

1. Con el USB desconectado, mantén pulsados **Encendido** (en el lado derecho de X2) y **Volver** (a la derecha de la cruceta).
2. Mantén ambos botones pulsados mientras conectas X2 al ordenador con un cable USB-C de datos.
3. Mantén ambos botones pulsados **1 segundo más**.
4. Suelta ambos botones. Deja el cable conectado.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/meshpager-x2-download-mode.webp" alt="Holding the side Power button and front Return button while connecting USB-C, then releasing both buttons after one second" width={800} height={520} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

Vuelve a abrir la lista de puertos de la herramienta de flasheo y selecciona el puerto serie de X2. Es posible que el nombre del puerto haya cambiado.

## Primeros pasos

### Encendido y navegación

1. Conecta una **fuente de alimentación USB regulada de 5 V** al puerto USB-C para cargar la batería.
2. Utiliza la tecla **Encendido** para iniciar X2. Para salir de la pantalla de solo carga, suelta Encendido y mantenla pulsada durante aproximadamente **5 segundos**.
3. Espera a que se cargue Base UI o MUI.

Con el USB conectado, al apagar X2 puede volver a la pantalla de solo carga.

#### Reinicio forzado

Para forzar el reinicio de X2, **pulsa Encendido y conecta al mismo tiempo un cable USB-C (tipo C) con alimentación**.

### Controles de los botones

| Tecla | Base UI | MUI |
| --- | --- | --- |
| Arriba / Abajo | Recorre los elementos del menú, los nodos o los hilos de mensajes. Desde la pantalla de inicio, abre el editor de mensajes. | Resalta iconos de navegación o controles. |
| Izquierda / Derecha | Cambia entre pantallas de información o desplázate entre las teclas del teclado. | Derecha abre una página resaltada. Dentro de una página, cambia de pestaña, ajusta los controles deslizantes o desplázate entre las teclas del teclado. |
| Confirmar (tecla naranja izquierda) | Abre el menú de una pantalla o selecciona un elemento. | Activa el elemento resaltado. |
| Mantener pulsado Confirmar | Ejecuta la acción de pulsación prolongada del control seleccionado, cuando esté disponible. | Ejecuta la acción de pulsación prolongada del control seleccionado, cuando esté disponible. |
| Volver | Cancela la entrada o cierra un menú. | Cierra un teclado, una lista o un cuadro de diálogo, o retrocede un nivel. |
| Encendido | Pulsación breve: apaga o activa la pantalla. Mantener pulsado aproximadamente 4 segundos: apaga el dispositivo. | Pulsación breve: apaga o activa la pantalla. Mantener pulsado aproximadamente 4 segundos: apaga el dispositivo. |

En esta guía, **seleccionar** significa resaltar un elemento con las teclas de dirección y pulsar **Confirmar**. **Confirmar** es la tecla naranja situada debajo de la pantalla a la izquierda, marcada con una línea horizontal. **Izquierda/Derecha** se refieren a la cruceta.

### Cambio de interfaz

Elige a continuación el sentido del cambio. No es necesario volver a flashear.

<div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', margin: '1.5rem 0'}}>
  <figure style={{textAlign: 'center', margin: 0, width: '280px', maxWidth: '100%'}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-142916.png" alt="Close-up of MeshPager X2 Base UI showing battery, node, satellite, and channel-utilization information" width={1276} height={1010} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>Base UI</strong> — pantallas de información y menús.</figcaption>
  </figure>
  <figure style={{textAlign: 'center', margin: 0, width: '280px', maxWidth: '100%'}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-142835.png" alt="Close-up of MeshPager X2 MUI showing the Home page and navigation icons along the left edge" width={1546} height={1172} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>MUI</strong> — páginas gráficas y mapas.</figcaption>
  </figure>
</div>

<Tabs groupId="x2-ui-switch">
<TabItem value="base-to-mui" label="De Base UI a MUI">

1. Utiliza Izquierda/Derecha para llegar a **System** y pulsa Confirmar.
2. Selecciona **Reboot/Shutdown → Switch to MUI → Yes**.
3. Espera a que X2 se reinicie en MUI.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <video controls playsInline muted preload="none" poster="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-to-mui-poster.jpg" width={360} height={640} style={{maxWidth: '100%', height: 'auto'}} aria-label="MeshPager X2 demonstration: select Switch to MUI in Base UI and confirm the restart">
    <source src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-to-mui.mp4" type="video/mp4" />
    <a href="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-to-mui.mp4">Descarga la demostración del cambio de Base UI a MUI.</a>
  </video>
  <figcaption>De Base UI a MUI. El vídeo termina durante el reinicio.</figcaption>
</figure>

</TabItem>
<TabItem value="mui-to-base" label="De MUI a Base UI">

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem', margin: '1.5rem 0'}}>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-bluetooth-menu-portrait.jpg" alt="X2 MUI Settings and Tools screen with red outlines around the Settings icon and Reboot / Shutdown menu entry" width={900} height={1100} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>1. Abre el menú.</strong> Resalta Settings en la barra de navegación y pulsa Derecha para acceder. Selecciona Reboot / Shutdown y pulsa Confirmar.</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-bluetooth-select-portrait.jpg" alt="X2 reboot menu with red outlines around the Bluetooth icon and left orange Confirm key used to switch to Base UI" width={900} height={1100} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>2. Mantén pulsado Confirmar para cambiar de interfaz.</strong> Utiliza Izquierda/Derecha para resaltar el icono de Bluetooth. <strong>Mantén pulsado Confirmar (la tecla naranja izquierda)</strong> hasta que aparezca el cuadro de diálogo <strong>Reboot into BaseUI?</strong> y, a continuación, suelta la tecla.</figcaption>
  </figure>
</div>

**3. Confirma el reinicio.** Selecciona **OK** y espera a que X2 se reinicie en Base UI.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <video controls playsInline muted preload="none" poster="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-to-base-poster.jpg" width={360} height={640} style={{maxWidth: '100%', height: 'auto'}} aria-label="MeshPager X2 demonstration: hold Confirm on the MUI Bluetooth icon and confirm the switch to Base UI">
    <source src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-to-base.mp4" type="video/mp4" />
    <a href="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-to-base.mp4">Descarga la demostración del cambio de MUI a Base UI.</a>
  </video>
  <figcaption>De MUI a Base UI. El vídeo termina durante el reinicio.</figcaption>
</figure>

</TabItem>
</Tabs>

### Conexión al teléfono

**Paso 1. Activa Bluetooth en X2.**

<Tabs groupId="x2-ui-mode">
<TabItem value="base" label="Base UI">

Bluetooth se activa después de cambiar desde MUI. Para activarlo manualmente, abre **System**, pulsa Confirm y selecciona **Bluetooth Toggle**. Reinicia si se te solicita. Si Wi-Fi impide el emparejamiento por Bluetooth, desactiva primero Wi-Fi.

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', maxWidth: 640, margin: '1.5rem auto'}}>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-ui-home.png" alt="X2 Base UI Home screen with BT off and the example node name outlined in red" width={900} height={1200} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>1. Comprueba el estado de Bluetooth.</strong> <code>BT off</code> significa que Bluetooth está desactivado. El nombre del nodo que se muestra aquí es un ejemplo; busca tu propio X2 en la aplicación.</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-ui-bluetooth-toggle.png" alt="X2 Base UI System Action menu with Bluetooth Toggle and the left orange Confirm key outlined in red" width={900} height={1200} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>2. Activa Bluetooth.</strong> En la pantalla System, pulsa Confirm, selecciona Bluetooth Toggle y sigue las indicaciones de reinicio que aparezcan.</figcaption>
  </figure>
</div>

</TabItem>
<TabItem value="mui" label="MUI">

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem', margin: '1.5rem 0'}}>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-bluetooth-menu-portrait.jpg" alt="X2 MUI Settings and Tools screen with red outlines around the Settings icon and Reboot / Shutdown menu entry" width={900} height={1100} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>1. Abre el menú.</strong> Entra en Settings, selecciona Reboot / Shutdown y pulsa Confirm.</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-bluetooth-select-portrait.jpg" alt="X2 reboot menu with red outlines around the Bluetooth icon and left orange Confirm key" width={900} height={1100} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>2. Entra en el modo de conexión Bluetooth.</strong> Usa las teclas izquierda/derecha para resaltar el icono de Bluetooth y, a continuación, pulsa brevemente Confirm (la tecla naranja izquierda).</figcaption>
  </figure>
</div>

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-145102.png" alt="MeshPager X2 MUI Bluetooth connection screen showing the Bluetooth icon, Programming mode label, and a six-digit pairing PIN" width={480} height={341} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  <figcaption><strong>3. Espera el PIN de emparejamiento.</strong> La pantalla de conexión Bluetooth muestra Programming mode y un PIN de seis dígitos.</figcaption>
</figure>

:::caution Volver a MUI
Después de la configuración, pulsa **Confirm** para volver a MUI.
:::

</TabItem>
</Tabs>

**Paso 2. Descarga la aplicación Meshtastic**

[Haz clic aquí](https://meshtastic.org/downloads/) para descargar la aplicación Meshtastic para **iOS** o **Android**.

**Paso 3. Empareja el dispositivo**

Activa Bluetooth en tu teléfono, abre la aplicación Meshtastic y concede los permisos de Bluetooth o de dispositivos cercanos que se soliciten. Las siguientes capturas de pantalla ilustran el proceso en la aplicación; selecciona el nombre de tu dispositivo X2 en la lista.

<Tabs groupId="x2-phone-os">
<TabItem value="ios" label="iOS">

1. Abre el panel **Bluetooth** en la aplicación Meshtastic y selecciona tu X2 en **Available Radios**.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connect-radio.png" alt="Meshtastic iOS app Bluetooth panel with an example radio highlighted under Available Radios" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

2. Introduce el código que aparece en la pantalla de X2 y pulsa **Pair** para conectarte. Si configuraste un PIN fijo, utiliza ese PIN.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/pair1.png" alt="iOS Bluetooth pairing request showing the PIN entry field and Pair button" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
<TabItem value="android" label="Android">

1. Abre el panel **Connection** en la aplicación Meshtastic, elige **BLE** y selecciona tu X2 en la lista de dispositivos.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndroidX1Connection.png" alt="Meshtastic Android app Connection panel with BLE selected and nearby radios listed" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

2. Introduce el código que aparece en la pantalla de X2 y pulsa **OK** para conectarte. Si configuraste un PIN fijo, utiliza ese PIN.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/CodePairingPhone.png" alt="Android Bluetooth pairing request with a PIN entry field and the OK button highlighted" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
</Tabs>

Espera a que se cargue la configuración del dispositivo antes de modificar los ajustes.

### Configurar LoRa

Antes de comunicarte a través de la red de malla, configura tu **región**. Este ajuste controla el rango de frecuencias que utiliza tu dispositivo y debe corresponder a tu ubicación, al hardware de radio de **863–928 MHz** de X2 y a su antena.

**Lista de regiones**

| **Código de región** | **Descripción** | **Rango de frecuencias (MHz)** | **Ciclo de trabajo (%)** | **Límite de potencia (dBm)** |
| :---: | :---: | :---: | :---: | :---: |
| UNSET | Sin configurar | No disponible | No disponible | No disponible |
| US | Estados Unidos | 902.0 - 928.0 | 100 | 30 |
| EU_868 | Unión Europea 868 MHz | 869.4 - 869.65 | 10 | 27 |

Consulta [Regiones LoRa por país](https://meshtastic.org/docs/configuration/region-by-country/) para obtener una lista más completa. Los límites de potencia anteriores son los límites regionales de Meshtastic; la potencia de transmisión real de X2 también depende de su hardware y firmware.

:::info Ciclo de trabajo de EU_868
EU_868 tiene un **límite de ciclo de trabajo del 10 %**, calculado cada minuto sobre una ventana móvil de una hora. Si el dispositivo alcanza este límite, deja de transmitir hasta que se permita de nuevo la transmisión.
:::

<Tabs groupId="x2-lora-method">
<TabItem value="base" label="Base UI">

1. Usa las teclas izquierda/derecha para llegar a **LoRa** y pulsa Confirm.
2. Selecciona **LoRa Region**, elige tu región y confirma las indicaciones que aparezcan.

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', maxWidth: 640, margin: '1.5rem auto'}}>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-ui-lora-region.png" alt="X2 Base UI LoRa Actions menu with LoRa Region and the Confirm key outlined in red" width={900} height={1200} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>Abre los ajustes de región.</strong> Selecciona LoRa Region y, en la siguiente pantalla, elige la región correspondiente a tu ubicación.</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-ui-lora-info.png" alt="X2 Base UI LoRa Info screen showing the example US region, LongTurbo preset, frequency, and a BLE identifier" width={900} height={1200} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>Comprueba la configuración actual.</strong> LoRa Info muestra la región, el ajuste preestablecido del módem y la frecuencia. Este ejemplo utiliza US / LongTurbo; usa los ajustes adecuados para tu ubicación y grupo.</figcaption>
  </figure>
</div>

La etiqueta **BLE** de cuatro caracteres en LoRa Info es un identificador del dispositivo, no el PIN de emparejamiento Bluetooth. Al emparejar, utiliza el PIN que aparece en la solicitud de emparejamiento de X2 o el PIN fijo que hayas configurado.

</TabItem>
<TabItem value="mui" label="MUI">

1. Entra en **Settings → Region**.
2. Elige tu región y selecciona **OK**. Reinicia si se te solicita.

</TabItem>
<TabItem value="phone" label="Configurar en el teléfono">

Conecta la aplicación Meshtastic a X2 y espera a que se cargue su configuración. Elige las instrucciones correspondientes a tu teléfono:

<Tabs groupId="x2-phone-os">
<TabItem value="ios" label="iOS">

1. Si la aplicación muestra **Set LoRa Region** en la página de conexión, púlsalo. De lo contrario, abre **LoRa** desde la configuración del dispositivo en **Settings**.
2. Configura **Region** según tu ubicación y guarda la configuración.
3. Vuelve a conectarte si X2 se reinicia y comprueba que la región ya no sea **UNSET**.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/set-region.png" alt="Meshtastic iOS app LoRa configuration and region selection" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
<TabItem value="android" label="Android">

1. Abre **Radio Configuration → LoRa** desde el menú de la aplicación.
2. Elige tu **Region** y guarda la configuración.
3. Vuelve a conectarte si X2 se reinicia y comprueba la región seleccionada.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndridLorasetting.jpg" alt="Meshtastic Android app LoRa settings with the region selector" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
</Tabs>

Las capturas de pantalla ilustran el flujo de trabajo de la aplicación móvil. Selecciona el X2 conectado; los nombres de los menús pueden variar según la versión de la aplicación.

</TabItem>
</Tabs>

Para comunicarte con otros nodos, utiliza los mismos valores de **configuración predefinida del módem, ranura de frecuencia, nombre del canal y clave precompartida**. Puedes configurar estos ajustes o importar la configuración del canal de tu grupo en la aplicación móvil.

Los ajustes de potencia de transmisión y ciclo de trabajo deben cumplir la normativa local. Consulta la [configuración LoRa de Meshtastic](https://meshtastic.org/docs/configuration/radio/lora/) para obtener más información.

### Uso del mapa

<span id="microsd-and-offline-maps"></span>
<span id="wi-fi"></span>

Usa MUI para ver mapas. Para obtener tu ubicación actual, activa el GPS y espera a que se determine la posición al aire libre; consulta [Configurar GPS](/es/x2_get_started_for_meshtastic/#configurar-GPS).

<Tabs groupId="x2-map-mode">
<TabItem value="offline" label="Mapa sin conexión">

Los mapas sin conexión requieren **MUI** y una tarjeta microSD.

**Paso 1. Prepara la tarjeta.**

1. Haz una copia de seguridad de la tarjeta antes de formatearla; el formateo borra su contenido. Prepara la tarjeta con **particiones MBR y FAT32**.
2. Descarga un archivo ZIP de estilo del [kit inicial de mapas de Meshtastic UI](https://github.com/meshtastic/device-ui/tree/master/maps), como `osm.zip` o `atlas.zip`.
3. Extrae el archivo en la raíz de la tarjeta, conservando las carpetas que contiene. Comprueba la ruta resultante en lugar de añadir otra carpeta `maps` alrededor de los archivos extraídos:

```text
microSD root/
└── maps/
    └── <style>/
        └── <zoom>/
            └── <x>/
                └── <y>.png
```

Por ejemplo, un estilo llamado `osm` debe estar en `/maps/osm/`. Evita un nivel adicional de carpetas como `/maps/maps/osm/`.

4. Expulsa la tarjeta de forma segura cuando termine la copia.

:::tip Comienza con un mapa general
Los archivos oficiales del kit inicial contienen teselas de todo el mundo en los **niveles de zoom 1–6**. Aleja el mapa hasta el nivel 6 o inferior para comprobar que se carga. Para obtener detalles a nivel de calle, descarga teselas que cubran tu zona en niveles de zoom superiores; el kit inicial por sí solo no incluye esos detalles. Consulta las [instrucciones de descarga de mapas](https://github.com/meshtastic/device-ui/tree/master/maps#downloading-tiles).
:::

**Paso 2. Inserta la tarjeta y abre el mapa.**

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-142948.png" alt="MeshPager X2 microSD card slot with the outer cover removed" width={600} height={242} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  <figcaption>Ranura para tarjeta microSD del X2.</figcaption>
</figure>

1. Apaga el X2 y desconecta el USB antes de insertar o extraer la tarjeta.
2. Inserta completamente la tarjeta microSD, inicia el X2 y accede a MUI.
3. Para obtener tu ubicación actual, activa GNSS y espera a que se determine la posición al aire libre.
4. Accede a **Map** y selecciona el estilo correspondiente a tus teselas.

Las teselas descargadas funcionan sin Wi-Fi ni servicio de telefonía móvil.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-151638.png" alt="MeshPager X2 MUI Locations Map showing street tiles, location markers, zoom buttons, and navigation controls" width={600} height={455} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  <figcaption>Mapa de MUI con marcadores de ubicación y controles de zoom y navegación.</figcaption>
</figure>

**Paso 3. Navega con los botones.**

| Estado del mapa | Operación |
| --- | --- |
| Explorar | Usa las teclas de dirección para desplazarte. |
| Abrir controles | Pulsa Confirmar. |
| Zoom o posición | Usa Arriba/Abajo para resaltar un control y luego pulsa Confirmar. |
| Volver al mapa | Pulsa Volver. |
| Volver a la barra de navegación | Pulsa Volver de nuevo. |

</TabItem>
<TabItem value="online" label="Mapa en línea">

**Paso 1. Activa el GPS.**

Abre **Home**, resalta el **control de ubicación/GPS** y mantén pulsado Confirmar para activar GNSS si está desactivado. Reinicia si se te solicita y espera a que se determine la posición al aire libre.

**Paso 2. Configura y activa el Wi-Fi.**

En MUI, abre **Settings → Wi-Fi**, introduce el nombre de la red Wi-Fi (**WiFi SSID**) y la contraseña (**WiFi pre-shared Key**) y selecciona **OK**. Puedes configurar ambos directamente en el dispositivo.

:::tip
Conéctate a una red Wi-Fi de **2,4 GHz**. El Wi-Fi de **5 GHz** no es compatible.
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiSetting.png" alt="MUI Wi-Fi settings with the network name, password, and OK button highlighted" width={450} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

En **Home**, un icono de Wi-Fi gris con **0.0.0.0** indica que está desactivado. Un icono de Wi-Fi blanco con una dirección IP asignada indica que está conectado.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiStatus.png" alt="MUI Home screen comparing disabled Wi-Fi with 0.0.0.0 and connected Wi-Fi with an assigned IP address" width={900} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

Mantén pulsado el **icono de Wi-Fi** para activar o desactivar el Wi-Fi. En el X2, resalta el icono con las teclas de dirección y luego **mantén pulsado Confirmar (la tecla naranja izquierda)** para realizar la pulsación prolongada.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiSwitchMUI.png" alt="MUI Home screen with the Wi-Fi icon highlighted for a long press to change its state" width={450} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

El modo de conexión Bluetooth desactiva el Wi-Fi. Vuelve a activarlo después de regresar a MUI si es necesario. Los mapas en línea requieren que la red Wi-Fi tenga acceso a Internet.

**Paso 3. Visualiza el mapa.**

Abre **Map** y espera a que se carguen las teselas del mapa. Mantén el Wi-Fi conectado a Internet mientras se cargan nuevas zonas.

</TabItem>
</Tabs>

### Enviar y leer mensajes

<Tabs groupId="x2-ui-mode">
<TabItem value="base" label="Interfaz básica">

**Redactar un mensaje**

1. Usa Izquierda/Derecha para llegar a la pantalla de información **Home**.
2. Pulsa Arriba o Abajo para abrir el editor de mensajes.
3. Selecciona **[Select Destination]** y luego elige un canal o nodo.
4. Selecciona un mensaje predefinido para enviarlo o **[-- Free Text --]** para abrir el teclado.
5. Usa las teclas de dirección y Confirmar para introducir caracteres. Usa la tecla de retroceso del teclado para borrar.
6. Selecciona la tecla **Enter** del teclado para enviar. **Volver** cancela la entrada.

También puedes abrir el editor desde la pantalla **Messages**: pulsa Confirmar y selecciona **New Preset Msg** en el menú **Message Action**. Comprueba el destino antes de elegir un mensaje predefinido o introducir texto libre.

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', maxWidth: 640, margin: '1.5rem auto'}}>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-ui-new-preset-message.png" alt="X2 Base UI Message Action menu with New Preset Msg and the Confirm key outlined in red" width={900} height={1200} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>Abre el editor de mensajes.</strong> En Messages, pulsa Confirmar y selecciona New Preset Msg. Elige el destino y un mensaje predefinido, o selecciona Free Text para abrir el teclado.</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-ui-keyboard.png" alt="X2 Base UI free-text keyboard with the character keys and ENTER outlined in red, addressed to the example LongTurbo channel" width={900} height={1200} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>Escribe y envía.</strong> Comprueba el destinatario junto a <code>To:</code>, usa las teclas de dirección y Confirmar para escribir y selecciona ENTER para enviar. LongTurbo es el destino de ejemplo.</figcaption>
  </figure>
</div>

Si el editor no está disponible, activa el módulo **Canned Message** en la aplicación móvil y usa firmware compatible con el teclado en pantalla.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-151656.png" alt="MeshPager X2 Base UI showing the Message sent to LongFast confirmation" width={480} height={390} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  <figcaption>Interfaz básica: mensaje enviado al canal LongFast.</figcaption>
</figure>

**Leer mensajes**

Usa Izquierda/Derecha para llegar a la pantalla de mensajes, Arriba/Abajo para explorar los hilos y Confirmar para abrir las acciones de la conversación.

</TabItem>
<TabItem value="mui" label="MUI">

**Iniciar un mensaje directo desde la lista de nodos**

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem', margin: '1.5rem 0'}}>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-node-select.png" alt="X2 node list with red outlines around the Nodes icon, selected node 9028, direction Right, and the left orange Confirm key" width={940} height={1270} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>1. Selecciona un nodo.</strong> Resalta Nodes en la barra de navegación y pulsa Derecha para acceder a la lista. Usa Arriba/Abajo para seleccionar un nodo y mantén pulsado Confirmar (la tecla naranja izquierda) hasta que se abra su conversación.</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-open-keyboard.png" alt="X2 conversation with red outlines around recipient Meshtastic 9028, the keyboard icon, and the orange Confirm key" width={925} height={1215} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>2. Abre el teclado.</strong> Comprueba el nombre del destinatario en la parte superior. Desplaza el foco al campo de texto, pulsa Derecha para resaltar el icono del teclado y luego pulsa Confirmar para abrirlo.</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-type-send.png" alt="X2 on-screen keyboard with red outlines around the typed letter w, the keyboard, and the lower-right submit checkmark" width={825} height={1085} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>3. Escribe y envía.</strong> Usa las teclas de dirección para seleccionar caracteres y pulsa Confirm para introducirlos. Selecciona la marca de verificación de la esquina inferior derecha y pulsa Confirm para enviar.</figcaption>
  </figure>
</div>

<figure style={{maxWidth: 320, margin: '1.5rem auto', textAlign: 'center'}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-message-sent.png" alt="X2 conversation after submission, with red outlines around recipient Meshtastic 9028 and the outgoing message w" width={770} height={1065} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>4. Consulta el mensaje enviado.</strong> El teclado se cierra y el mensaje enviado aparece en la conversación. Este ejemplo envía <code>w</code> a Meshtastic 9028.</figcaption>
</figure>

Para iniciar una conversación en un canal, abre **Channels** y selecciona un canal. Para volver a una conversación existente, abre **Messages** y selecciona el chat.

**Return** cierra el teclado sin enviar; púlsalo de nuevo para volver a la lista de chats.

<h4 id="mute-and-unmute-a-channel">Silenciar y reactivar las notificaciones de un canal</h4>

1. Resalta **Channels** en la barra de navegación y pulsa **Right** para acceder a la lista de canales. Usa las teclas arriba/abajo para resaltar un canal configurado, como **LongTurbo** en este ejemplo.
2. **Mantén pulsado Confirm** (la tecla naranja izquierda) hasta que el icono de campana cambie a una **campana naranja tachada** y, a continuación, suelta la tecla. Las notificaciones del canal están ahora silenciadas.
3. Para reactivar las notificaciones del mismo canal, **mantén pulsado Confirm de nuevo** hasta que vuelva a aparecer la **campana blanca** y, a continuación, suelta la tecla.

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', margin: '1.5rem 0'}}>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-channel-select.png" alt="X2 Group Channels page with red outlines around the Channels icon, selected LongTurbo channel, and left orange Confirm key" width={1080} height={1680} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>1. Selecciona el canal.</strong> Mantén pulsada la tecla naranja izquierda Confirm para cambiar su estado de silencio.</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-channel-muted.png" alt="Selected LongTurbo channel with an orange crossed-out bell outlined in red after holding Confirm" width={1080} height={1680} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>2. Silenciado.</strong> La campana naranja tachada indica que las notificaciones del canal están silenciadas.</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-channel-unmuted.png" alt="Selected LongTurbo channel with a white bell outlined in red after holding Confirm again" width={1080} height={1680} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>3. Notificaciones reactivadas.</strong> Mantén pulsado Confirm de nuevo para restaurar la campana blanca y activar las notificaciones del canal.</figcaption>
  </figure>
</div>

</TabItem>
</Tabs>

La mensajería directa requiere que los dispositivos intercambien primero información de los nodos y claves públicas.

## Uso avanzado

<span id="advanced-tutorial"></span>

### Flashear una versión con esptool-js

La herramienta de Espressif para navegadores te permite seleccionar cada imagen de una versión de Meshtastic y especificar su dirección de flasheo. El siguiente ejemplo utiliza **Seeed MeshPager X2** y **Meshtastic 2.8.3.65961e2 Alpha**.

1. Descarga y extrae el [ZIP del firmware ESP32-S3 para esta versión](https://github.com/meshtastic/firmware/releases/download/v2.8.3.65961e2/firmware-esp32s3-2.8.3.65961e2.zip). Conserva las tres imágenes del mismo ZIP.
2. Cierra cualquier herramienta de flasheo o monitor serie que esté usando X2. Con el USB desconectado, mantén pulsados **Power** y **Return** a la vez y conecta un cable USB de datos. Después de un segundo, suelta ambos botones. [Consulta la demostración de los botones](/es/x2_get_started_for_meshtastic/#entrar-en-modo-de-descarga-manualmente).
3. Abre [esptool-js de Espressif](https://espressif.github.io/esptool-js/) en Chrome o Edge de escritorio. Haz clic en **Connect**, selecciona el puerto serie de X2 y comprueba que la página identifica un **ESP32-S3**.
4. Selecciona el archivo `.factory.bin` en la primera fila. Haz clic dos veces en **Add File** y, a continuación, completa las tres filas como se muestra.

   | Dirección de flasheo | Archivo |
   | --- | --- |
   | `0x0000` | `firmware-seeed_meshpager_x2-2.8.3.65961e2.factory.bin` |
   | `0x650000` | `mt-esp32s3-ota.bin` |
   | `0xC90000` | `littlefs-seeed_meshpager_x2-2.8.3.65961e2.bin` |

   Para otra versión, consulta el archivo `.mt.json` de X2 y el script de instalación de ese ZIP. El script indica la dirección de la imagen de fábrica. El manifiesto enumera las direcciones de OTA y del sistema de archivos en `part` y los nombres de archivo correspondientes en `files`.

5. Deja **Flash Mode**, **Flash Frequency** y **Flash Size** configurados en **keep**. Deja **Erase all** sin marcar, como se muestra a continuación. Al escribir la imagen LittleFS se reemplaza el sistema de archivos del dispositivo, así que haz una copia de seguridad de los ajustes o canales que necesites. Selecciona **Erase all** solo si deseas borrar toda la memoria flash antes de programar.

   <figure style={{textAlign: 'center', margin: '1rem 0'}}>
     <a href="https://files.seeedstudio.com/wiki/MeshPagerX2/20261207-153606.jpg" target="_blank" rel="noopener noreferrer">
       <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/20261207-153606.jpg" alt="ESP Tool connected to an ESP32-S3 with the factory, OTA, and LittleFS images at 0x0000, 0x650000, and 0xC90000. Erase all is unchecked." width={2542} height={1690} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
     </a>
     <figcaption>El navegador acorta los nombres de archivo de fábrica y LittleFS en esta vista. Usa los nombres completos de la tabla anterior al seleccionar esos archivos.</figcaption>
   </figure>

6. Haz clic en **Program** y mantén el USB conectado hasta que las tres escrituras finalicen correctamente. Haz clic en **Disconnect**. Una vez que se inicie Meshtastic, comprueba la versión del firmware en la información del dispositivo o en el registro de inicio. Para este ejemplo, debe indicar `2.8.3.65961e2`.

**Si la pantalla permanece negra después de programar**, comprueba el registro serie. `waiting for download` significa que el ESP32-S3 sigue en su modo de descarga de ROM. Para iniciar el firmware instalado, desconecta el monitor serie, desenchufa el USB y deja **Return** sin pulsar. Pulsa **Power** mientras vuelves a conectar el USB y luego suéltalo. Si aparece la pantalla de carga, mantén pulsado **Power** de nuevo durante unos cinco segundos. Si el dispositivo sigue sin iniciarse, guarda el registro de programación y las primeras líneas del registro de inicio antes de intentar otra escritura.

### Conectar mediante el sitio web

<span id="connect-via-web-client"></span>

Usa el [cliente web de Meshtastic](https://client.meshtastic.org/) para leer mensajes, enviar texto y configurar tu nodo desde un navegador. Usa **Chrome o Edge** de escritorio con un firmware compatible con el método de conexión seleccionado. La compatibilidad varía según el navegador; consulta la [guía de compatibilidad del cliente web](https://meshtastic.org/docs/software/web-client/).

**Paso 1. Abre el cliente web.**

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshtasticWeb.png" alt="Meshtastic Web Client landing page" width={1000} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

**Paso 2. Añade una conexión.** Selecciona **New Connection**. Las capturas de pantalla ilustran el flujo de trabajo del cliente; los nombres de dispositivos y números de puerto son ejemplos. Selecciona tu propio X2 al conectarte.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteAddNewConnection.png" alt="New Connection button in the Meshtastic Web Client" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

**Paso 3. Elige un método de conexión.**

<Tabs groupId="x2-web-connection">
<TabItem value="bluetooth" label="Bluetooth">

1. Activa Bluetooth en X2. En MUI, accede al modo de conexión Bluetooth descrito en [Conexión con el teléfono](/es/x2_get_started_for_meshtastic/#conexión-con-el-teléfono).
2. Desconecta la aplicación del teléfono de X2 para que el navegador pueda conectarse.
3. Selecciona **Bluetooth** en el cliente web y elige X2 en el selector de dispositivos del navegador. Completa el emparejamiento si se te solicita.
4. Espera a que se cargue la configuración del nodo y, a continuación, abre un canal o una conversación.

</TabItem>
<TabItem value="serial" label="Serie USB">

1. Inicia X2 con Meshtastic en ejecución y conéctalo mediante un cable USB de **datos**. El modo de descarga de firmware sirve para flashear, no para usar el cliente web.
2. Cierra la herramienta de flasheo web, los monitores serie y otras aplicaciones que utilicen el puerto serie de X2.
3. Selecciona **Serial** en el cliente web, elige **New device** si se te solicita y selecciona el puerto USB de X2 en el selector de dispositivos del navegador.
4. Espera a que se cargue la configuración del nodo y, a continuación, abre un canal o una conversación.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteSerialConnection.png" alt="Meshtastic Web Client serial connection and browser serial-port picker" width={1000} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

El dispositivo USB puede aparecer como **USB JTAG/serial debug unit**. Si vuelves a conectar X2 o cambias de puerto USB, selecciona de nuevo su puerto actual.

</TabItem>
</Tabs>

**Paso 4. Comprueba la conexión.** Selecciona el dispositivo añadido para conectarte si aún no está conectado. El cliente muestra entonces el estado del nodo y carga su configuración. Abre la vista de mensajes para seleccionar un canal o una conversación con un nodo.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteConnectionSuccess.png" alt="Example node shown as connected in the Meshtastic Web Client" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

### Configurar GPS

<span id="gnss-positioning"></span>

Usa X2 al aire libre, con una vista despejada del cielo, y espera a que obtenga una posición por satélite.

<Tabs groupId="x2-ui-mode">
<TabItem value="base" label="Interfaz básica">

Usa las teclas izquierda y derecha para llegar a **Position**, pulsa Confirmar y selecciona **On/Off Toggle → Enabled**.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-151648.png" alt="MeshPager X2 Base UI Position screen showing satellite count, latitude, longitude, and altitude" width={480} height={407} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  <figcaption>Pantalla de posición de la interfaz básica.</figcaption>
</figure>

</TabItem>
<TabItem value="mui" label="MUI">

Entra en **Home** y resalta el **control de ubicación/GPS**. Si GNSS está desactivado, mantén pulsado Confirmar para activarlo. Reinicia si se te solicita.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-151629.png" alt="MeshPager X2 MUI Home page with the location control selected and coordinates, satellite count, and altitude displayed" width={480} height={385} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  <figcaption>Estado de ubicación de MUI en la página de inicio.</figcaption>
</figure>

</TabItem>
</Tabs>

**Configurar en el teléfono**

Conecta la aplicación Meshtastic a X2, abre **Position** en la configuración de radio del dispositivo y ajusta las opciones siguientes. Guarda los cambios y vuelve a conectarte si el dispositivo se reinicia.

| Ajuste | Qué controla |
| --- | --- |
| GPS Mode | Activa o desactiva el receptor GNSS de X2. |
| GPS Update Interval | La frecuencia con la que el dispositivo solicita una nueva posición GNSS. |
| Position Broadcast Interval | La frecuencia con la que el dispositivo difunde su posición por la red de malla. |
| Smart Position | Permite difundir la posición en función del movimiento, según los umbrales configurados. |
| Fixed Position | Usa una ubicación fija. Desactívalo cuando quieras que la ubicación del dispositivo siga su movimiento. |

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS.png" alt="Meshtastic phone app Position settings for GPS updates and position broadcasts" width={500} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

Los intervalos más cortos pueden proporcionar actualizaciones más frecuentes, pero aumentan el consumo de energía o el tráfico de la red de malla. Elige intervalos adecuados para la frecuencia con la que se mueve el dispositivo. Consulta la [configuración de posición de Meshtastic](https://meshtastic.org/docs/configuration/radio/position/).

**Permiso de ubicación de iOS**

Si usas la **ubicación del teléfono** en la aplicación Meshtastic o la compartes con un nodo, permite el acceso a la ubicación y activa **Precise Location** para Meshtastic en los ajustes de iOS. Este permiso controla la ubicación proporcionada por el teléfono; el receptor GNSS integrado de X2 obtiene su propia posición de forma independiente.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/IOSAccurateLocation.jpg" alt="iOS location permission settings with Precise Location enabled for Meshtastic" width={250} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

### Conexión de sensores

X2 tiene sensores integrados para lecturas ambientales, orientación de la brújula y detección de movimiento. Configúralos según la función que quieras usar:

| Sensor | Función | Configuración |
| --- | --- | --- |
| Barómetro SPA06-003 | Lecturas de presión y temperatura del sensor. | **Telemetry → Environment** en la aplicación del teléfono. |
| Magnetómetro BMM350 | Orientación de la brújula. | **Position → Compass** y **Compass Calibrate** en la interfaz básica. |
| IMU de seis ejes | Mediciones de aceleración y velocidad angular. | Lo usan las funciones compatibles del firmware; la página de telemetría ambiental no muestra lecturas sin procesar de los seis ejes. |

**Activar la telemetría ambiental**

<Tabs groupId="x2-phone-os">
<TabItem value="ios" label="iOS">

1. Conéctate a X2 y abre **Settings → Module Configuration → Telemetry**.
2. Activa **Environment Metrics Enabled** y establece el intervalo de **Environment Metrics**.
3. Activa **Show on device screen** si quieres ver las lecturas ambientales compatibles en la interfaz básica y, a continuación, guarda los ajustes.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/TelemetryIOS.png" alt="Meshtastic iOS app Telemetry settings for environmental measurements and on-screen display" width={900} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
<TabItem value="android" label="Android">

1. Conéctate a X2 y abre **Module Configuration → Telemetry**.
2. Activa **Environment metrics module enabled** y establece su intervalo de actualización.
3. Activa **Environment metrics on-screen enabled** para mostrar las lecturas ambientales compatibles en la interfaz básica y, a continuación, guarda los ajustes.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/TelemetryL2.png" alt="Meshtastic Android app Telemetry settings with environment metrics and on-screen display options" width={900} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
</Tabs>

Las capturas de pantalla usan nodos y lecturas de ejemplo. La telemetría ambiental de X2 muestra las lecturas compatibles con el sensor detectado y el firmware instalado. No activa la calibración de la brújula ni transmite lecturas sin procesar del acelerómetro y el giroscopio. Para usar la brújula, consulta la pestaña **Position** en [Otra función](/es/x2_get_started_for_meshtastic/#otra-función).

### Otra función

<span id="sensors-display-and-audio"></span>

Usa las teclas de dirección para resaltar un control. **Pulsa Confirmar** para seleccionarlo o **mantén pulsado Confirmar** para ejecutar su acción de pulsación prolongada. Pulsa **Volver** para cerrar un cuadro de diálogo o regresar. La disponibilidad de los menús depende del firmware instalado y de los módulos activados.

<Tabs groupId="x2-other-ui">
<TabItem value="mui" label="MUI">

<Tabs groupId="x2-mui-function-page">
<TabItem value="menu" label="Barra de menús">

| Operación en X2 | Efecto |
| --- | --- |
| Mantener pulsado Confirmar en **Home** | Resincroniza MUI con la configuración y los datos del nodo. |
| Mantener pulsado Confirmar en **Nodes** | Abre los filtros de nodos. |
| Mantener pulsado Confirmar en **Settings** | Bloquea la pantalla. Usa el botón de encendido para activarla e introduce el PIN de pantalla si está configurado. |

</TabItem>
<TabItem value="home" label="Página de inicio">

| Control resaltado | Operación en X2 | Efecto |
| --- | --- | --- |
| Icono de mensaje | Pulsar Confirmar | Abre la lista de mensajes. |
| Icono de nodo | Pulsar Confirmar | Abre la lista de nodos conectados. |
| Reloj | Pulsar Confirmar | Alterna entre la fecha y hora y el tiempo de actividad. |
| Icono de LoRa | Mantener pulsado Confirmar | Activa o desactiva la transmisión LoRa. |
| Icono de notificación | Mantener pulsado Confirmar | Activa o desactiva las notificaciones. |
| Icono de notificación | Pulsar Confirmar | Alterna entre sonido, aviso y sonido con aviso. |
| Icono de GPS | Mantener pulsado Confirmar | Activa o desactiva GNSS. Reinicia si se te solicita. |
| Icono de Wi-Fi | Mantener pulsado Confirmar | Activa o desactiva Wi-Fi, o abre los ajustes de Wi-Fi si faltan las credenciales. |
| Icono de MQTT | Mantener pulsado Confirmar | Activa o desactiva el módulo MQTT. Reinicia si se te solicita. |
| Icono de código QR | Pulsar Confirmar | Muestra el código QR del dispositivo. |

Configura el servidor MQTT y los ajustes correspondientes de enlace ascendente y descendente del canal en la aplicación del teléfono antes de usar MQTT. El acceso directo de la página de inicio activa o desactiva el módulo; consulta la [configuración de MQTT de Meshtastic](https://meshtastic.org/docs/configuration/module/mqtt/) para configurarlo.

</TabItem>
<TabItem value="node" label="Página de nodos">

| Operación en X2 | Efecto |
| --- | --- |
| Resaltar un nodo y pulsar Confirmar | Abre sus detalles. |
| Resaltar un nodo y mantener pulsado Confirmar | Abre su conversación de mensajes directos. |
| Seleccionar el control de posición de un nodo | Muestra su posición comunicada en el mapa, cuando hay datos de posición disponibles. |

Consulta [Enviar y leer mensajes](/es/x2_get_started_for_meshtastic/#enviar-y-leer-mensajes) para ver el procedimiento ilustrado de uso del teclado de X2.

</TabItem>
<TabItem value="channel" label="Página de canales">

Selecciona un canal y pulsa Confirmar para abrir su conversación. Mantén pulsado Confirmar sobre el canal para silenciar o reactivar sus notificaciones. La campana cambia entre una **campana blanca** y una **campana naranja tachada**; consulta [Silenciar y reactivar un canal](/es/x2_get_started_for_meshtastic/#silenciar-y-reactivar-un-canal).

</TabItem>
<TabItem value="message" label="Página de mensajes">

Selecciona una conversación y pulsa Confirmar para abrirla. Para eliminar una conversación, **mantén pulsado Confirmar** sobre ella para mostrar el botón **eliminar** y, a continuación, selecciónalo. Esto elimina el historial local de la conversación.

</TabItem>
<TabItem value="settings" label="Página de ajustes">

Abre **Settings** desde la barra de navegación, resalta el ajuste y pulsa Confirmar. Guarda o confirma el cambio antes de salir del cuadro de diálogo.

| Ajuste | Efecto |
| --- | --- |
| User Short Name / User Long Name | Cambia los nombres que se muestran para el nodo. |
| Lock: Screen / Settings | Configura los bloqueos mediante PIN de la pantalla y los ajustes. |
| Region | Selecciona la región LoRa. |
| Modem Preset | Selecciona el ajuste predefinido del módem de radio. |
| Channel | Edita los ajustes del canal. |
| Device Role | Selecciona la función del nodo. |
| Wi-Fi | Establece el nombre y la contraseña de la red. |
| Screen Timeout | Establece cuánto tiempo permanece activa la pantalla. |
| Screen Brightness | Ajusta la retroiluminación. |
| Theme | Alterna entre la apariencia clara y oscura. |
| Language | Cambia el idioma mostrado. |
| Configuration Reset → Factory Reset | Restablece la configuración predeterminada. |
| Configuration Reset → NodeDB Reset | Borra la información almacenada de los nodos. |
| Configuration Reset → Clear Chat History | Borra el historial local de chat. |
| Reboot / Shutdown → Icono verde de reinicio | Reinicia X2. |
| Reboot / Shutdown → Icono rojo de encendido | Apaga X2. Si está conectado por USB, puede volver a la pantalla de carga. |

Para consultar las instrucciones de restablecimiento y las capturas de pantalla, consulta [Restablecimiento de fábrica](/es/x2_get_started_for_meshtastic/#restablecimiento-de-fábrica) y [Restablecimiento de NodeDB](/es/x2_get_started_for_meshtastic/#restablecimiento-de-NodeDB).

</TabItem>
<TabItem value="tools" label="Herramienta">

Abre **Settings & Tools** y cambia a **Tools**. Resalta una herramienta y pulsa Confirm. Selecciona un nodo cuando la herramienta solicite un destino.

| Herramienta | Función |
| --- | --- |
| Mesh Detector | Ver los nodos detectados recientemente. |
| Signal Scanner | Inspeccionar la información de la señal recibida, incluidos RSSI y SNR. |
| Trace Route | Solicitar la ruta a un nodo seleccionado y ver la respuesta. |
| Statistic | Ver las estadísticas de paquetes y decodificación. |
| Packet Log | Inspeccionar la actividad de paquetes de la malla. |

Para obtener un resultado de ruta o señal, se requiere tráfico del nodo correspondiente. Espera a que lleguen las respuestas y consulta [Calidad de la señal](/es/x2_get_started_for_meshtastic/#calidad-de-la-señal) al evaluar el enlace.

</TabItem>
</Tabs>

</TabItem>
<TabItem value="base" label="Interfaz básica">

Usa los botones izquierdo y derecho para llegar a la pantalla de información, pulsa Confirm para abrir su menú de acciones y, después, usa los botones arriba y abajo y Confirm para seleccionar un elemento.

<Tabs groupId="x2-base-function-page">
<TabItem value="home" label="Inicio">

| Acción | Efecto |
| --- | --- |
| Sleep Screen / Toggle Backlight | Apagar la pantalla o activar o desactivar su retroiluminación, según el firmware. Usa Power para activar X2. |
| Send Position | Difundir la posición actual cuando GNSS esté activado y haya una posición válida disponible. |
| Send Node Info | Anunciar la información del nodo; esta opción se muestra cuando GNSS está desactivado. |

</TabItem>
<TabItem value="node" label="Nodo">

Abre el menú **Node Action** del nodo seleccionado.

| Acción | Efecto |
| --- | --- |
| Favorite / Unfavorite | Añadir o quitar el nodo de favoritos. |
| Trace Route | Solicitar la ruta al nodo seleccionado. |
| Mute Notifications / Unmute Notifications | Cambiar las notificaciones de ese nodo. |

</TabItem>
<TabItem value="position" label="Posición">

| Acción | Efecto |
| --- | --- |
| On/Off Toggle | Activar o desactivar GNSS. |
| Format | Seleccionar el formato de visualización de coordenadas. |
| Smart Position | Configurar las difusiones en función del movimiento. |
| Update Interval | Establecer el intervalo de actualización de GNSS. |
| Broadcast Interval | Establecer el intervalo de difusión de la posición. |
| Compass | Elegir **Dynamic**, **Fixed Ring** o **Freeze Heading**. |
| Compass Calibrate | Iniciar una calibración de la brújula de **30 segundos**. |

Para calibrar, selecciona **Compass Calibrate** y sigue las indicaciones en pantalla mientras giras X2 en distintas orientaciones. Mantenlo alejado de imanes y objetos metálicos grandes, y espera a que termine la cuenta atrás. La opción de calibración requiere que el firmware detecte un sensor compatible.

</TabItem>
<TabItem value="lora" label="LoRa">

| Acción | Efecto |
| --- | --- |
| LoRa Region | Seleccionar la región de funcionamiento. |
| Device Role | Seleccionar la función del nodo. |
| Radio Preset | Elegir una configuración predefinida del módem. |
| Frequency Slot | Elegir la ranura de frecuencia para la región y la configuración predefinida seleccionadas. |
| Transmit Enabled | Activar o desactivar la transmisión de radio. |

Coordina los cambios de la configuración predefinida y la ranura de frecuencia con los nodos con los que quieras comunicarte.

</TabItem>
<TabItem value="system" label="Sistema">

| Acción | Efecto |
| --- | --- |
| Notifications | Configurar los sonidos de notificación y del sistema. |
| Display Options | Ajustar la configuración de pantalla disponible en el firmware. |
| Bluetooth Toggle | Activar o desactivar Bluetooth. |
| WiFi Toggle | Activar o desactivar Wi-Fi. Configura primero las credenciales de la red. |
| Reboot/Shutdown | Reiniciar, apagar o cambiar de interfaz. |

</TabItem>
</Tabs>

</TabItem>
</Tabs>

El micrófono y el altavoz proporcionan el hardware necesario para futuras actualizaciones de mensajería de voz. Los sonidos de notificación se pueden configurar mediante los controles anteriores.

## Preguntas frecuentes

### El dispositivo no puede emparejarse con el teléfono mediante BLE

<span id="x2-is-not-listed-in-the-phone-app"></span>

- **En MUI**, activa el modo de emparejamiento Bluetooth antes de buscar X2 en la aplicación del teléfono. Abre **Settings → Reboot / Shutdown**, resalta el **icono de Bluetooth** y **pulsa brevemente Confirm**. Espera a que aparezca la pantalla de emparejamiento y usa el PIN que se muestra en X2.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BluetoothModeMUI.png" alt="MUI Settings, Reboot / Shutdown menu, and Bluetooth pairing mode" width={800} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

En X2, usa las teclas de dirección para resaltar los controles y pulsa **Confirm** para seleccionarlos. Para ver las ilustraciones de los botones de X2, consulta [Conexión del teléfono](/es/x2_get_started_for_meshtastic/#conexión-del-teléfono).

- **En la interfaz básica**, activar Wi-Fi desactiva Bluetooth. Para seguir usando Wi-Fi, conecta el teléfono a la misma red y selecciona **Network** en la aplicación Meshtastic, usando la dirección IP de X2. Para emparejar mediante BLE, desactiva Wi-Fi y activa **System → Bluetooth Toggle** en X2.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Network%20Connection.png" alt="Meshtastic phone app Network connection settings" width={350} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

- Activa Bluetooth en el teléfono y concede a la aplicación los permisos de **Bluetooth / Nearby Devices**. Desconecta cualquier otro teléfono o navegador que ya esté conectado a X2 y vuelve a buscar.
- Si el emparejamiento sigue fallando, elimina el emparejamiento anterior de X2 en los ajustes de Bluetooth del teléfono y vuelve a conectarte desde la aplicación Meshtastic. Introduce el PIN que aparece actualmente en pantalla o el PIN fijo que hayas configurado.

### El dispositivo no puede conectarse a mi Wi-Fi

<span id="wi-fi-does-not-connect-or-turns-off"></span>

1. Usa una red **Wi-Fi de 2,4 GHz**. X2 no admite Wi-Fi de 5 GHz. Para probar la conexión, utiliza un punto de acceso del teléfono configurado para 2,4 GHz.
2. Comprueba el nombre y la contraseña de la red Wi-Fi, incluidas las mayúsculas y minúsculas, y activa Wi-Fi después de guardarlos. Sigue la pestaña **Online Map** en [Uso del mapa](/es/x2_get_started_for_meshtastic/#uso-del-mapa).
3. Comprueba el icono de Wi-Fi y la dirección IP en la página de inicio de MUI. Un icono gris y un campo de IP vacío indican que Wi-Fi está desactivado o no se ha conectado. Un icono blanco con una dirección IP indica que hay conexión.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiStatus.png" alt="MUI Home page showing Wi-Fi icon and IP address before and after connecting" width={900} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

Al entrar en el modo de conexión Bluetooth, se desactiva Wi-Fi. Después de volver a MUI, activa Wi-Fi de nuevo cuando necesites mapas en línea. La red Wi-Fi también debe proporcionar acceso a Internet para descargar los mosaicos del mapa.

### El dispositivo se apaga automáticamente

**Descripción**

- X2 se apaga o se reinicia repetidamente poco después de encenderse.
- El registro serie se detiene y el dispositivo deja de responder.

**Solución de problemas**

1. Comprueba la carga de la batería y la conexión de alimentación USB. Si solo se ha apagado la pantalla, pulsa brevemente **Power** para comprobar si X2 sigue funcionando. El apagado de la pantalla por inactividad no es lo mismo que apagar el dispositivo.
2. Si X2 solo muestra la pantalla de carga, suelta Power y mantenlo pulsado durante aproximadamente **5 segundos** para iniciar Meshtastic. Evita interrumpir la alimentación mientras se guardan los ajustes o se escribe el firmware.
3. Si el dispositivo sigue sin responder, sigue las instrucciones de [Reinicio forzado](/es/x2_get_started_for_meshtastic/#reinicio-forzado). Si después se reinicia repetidamente, captura el registro serie de arranque para ayudar a identificar la causa.
4. Si el problema persiste con una fuente de alimentación estable, realiza una instalación limpia de firmware compatible con X2. Sigue [Instalación manual del firmware](/es/x2_get_started_for_meshtastic/#instalación-manual-del-firmware) para realizar el procedimiento de instalación de la imagen de fábrica con borrado completo.

:::caution Instalación limpia
Un borrado completo elimina los ajustes, canales, claves y datos guardados. Guarda todo lo que necesites antes de continuar. Después de reinstalar, configura de nuevo la región LoRa y los canales.
:::

### Restablecimiento de fábrica

Un restablecimiento de fábrica restaura la configuración predeterminada. Guarda los ajustes y la información de los canales que quieras conservar antes de restablecer.

<Tabs groupId="x2-faq-reset-method">
<TabItem value="mui" label="Configurar en MUI">

1. Abre **Settings → Configuration Reset**.
2. Selecciona **Factory Reset** y, después, selecciona **OK** con las teclas de dirección y Confirm.
3. Espera a que X2 se reinicie con la configuración predeterminada.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/FactoryResetMUI.png" alt="MUI Configuration Reset menu with Factory Reset and its confirmation dialog" width={900} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
<TabItem value="phone" label="Configurar en el teléfono">

Conéctate a X2 en la aplicación Meshtastic, abre los ajustes del dispositivo y selecciona **Factory Reset**. Confirma el restablecimiento y espera a que X2 se reinicie.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Factory.png" alt="Meshtastic phone app Factory Reset button" width={400} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
</Tabs>

Vuelve a conectarte a X2 después del reinicio y establece la **región LoRa** y los **canales** correctos antes de usar la malla.

### Fallo de mensajes directos

<span id="direct-messages-fail"></span>

Primero comprueba que ambos nodos usen ajustes LoRa compatibles y estén dentro del alcance, directamente o a través de la malla. Prueba a enviar un mensaje por un canal compartido. Si los mensajes de canal funcionan pero los mensajes directos fallan, comprueba la información y las claves de los nodos almacenadas como se indica a continuación.

#### Restablecimiento de NodeDB

NodeDB almacena información sobre los nodos descubiertos en la malla. Una entrada desactualizada, como una guardada antes de que el otro nodo cambiara sus claves, puede impedir la mensajería directa. Al restablecer NodeDB se borra la base de datos local de nodos para que el dispositivo pueda volver a descubrirlos.

<Tabs groupId="x2-faq-reset-method">
<TabItem value="mui" label="Configurar en MUI">

Abre **Settings → Configuration Reset**, selecciona **NodeDB Reset** y selecciona **OK**. Usa las teclas de dirección y Confirm en X2. El dispositivo se reiniciará.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/NodedbL2.png" alt="MUI Configuration Reset menu with NodeDB Reset and its confirmation dialog" width={900} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
<TabItem value="phone" label="Configurar en el teléfono">

Conecta la aplicación Meshtastic al nodo cuya base de datos deseas restablecer. Abre **Settings → Device → Device Config → Reset NodeDB** y confirma. Los nombres de los menús pueden variar entre versiones de la aplicación.

<div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDB3.png" alt="Meshtastic app Settings with Device selected" width={300} style={{maxWidth: '100%', height: 'auto', alignSelf: 'flex-start'}} loading="lazy" />
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDB4.png" alt="Reset NodeDB button in the Meshtastic app Device Config page" width={300} style={{maxWidth: '100%', height: 'auto', alignSelf: 'flex-start'}} loading="lazy" />
</div>

</TabItem>
</Tabs>

Espera a que la lista de nodos vuelva a llenarse y, a continuación, intercambia la información de usuario antes de volver a intentar enviar el mensaje directo.

#### Intercambiar información de usuario

Los nodos difunden periódicamente su información de usuario, incluida la **clave pública** necesaria para los mensajes directos cifrados. Si falta la información de un nodo o está desactualizada, abre su entrada en la aplicación del teléfono y selecciona **Exchange User Info**. Espera a que termine el intercambio; repítelo desde el otro nodo si es necesario.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/USERINFO.png" alt="Meshtastic app node menu with Exchange User Info" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

Vuelve a intentar enviar el mensaje directo y comprueba su estado de entrega. Que un mensaje aparezca en la conversación del remitente no confirma por sí solo su recepción.

#### Regenerar la clave privada

Si los mensajes directos siguen fallando después de actualizar la información del nodo, puedes regenerar el par de claves del nodo afectado desde la configuración **Security** de la aplicación del teléfono. Usa **Regenerate Private Key**, guarda el cambio y reinicia el dispositivo cuando se te indique.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/RenerateKey.png" alt="Meshtastic phone app Security settings for regenerating the private key" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

:::note Después de regenerar las claves
La clave pública del nodo cambia, por lo que los demás nodos deben obtener su nueva información. Si es necesario, elimina la entrada desactualizada de la lista del otro nodo y vuelve a intercambiar la información de usuario. Mantén la **clave privada confidencial**; solo se comparte la **clave pública** con otros nodos. Consulta la [configuración de seguridad de Meshtastic](https://meshtastic.org/docs/configuration/radio/security/).
:::

### Calidad de la señal

- **SNR (relación señal-ruido)** mide la intensidad de la señal recibida en relación con el ruido de fondo. Un valor más alto suele indicar un enlace más claro. LoRa puede recibir señales con una SNR negativa; el límite utilizable depende de la configuración predefinida del módem.
- **RSSI (indicador de intensidad de la señal recibida)** mide la potencia de la señal recibida en dBm. Un valor menos negativo significa una señal más intensa: por ejemplo, **−90 dBm** es más intenso que **−110 dBm**.

Comprueba ambos valores junto con la entrega real de mensajes. Una sola lectura de SNR o RSSI no demuestra que un dispositivo esté defectuoso. Para mejorar el enlace, usa una antena adecuada para la banda de funcionamiento, comprueba su conexión y desplázate a un lugar elevado y despejado, lejos de obstáculos e interferencias.

### ¿Por qué los mensajes llegan solo en una dirección?

Si recibes con regularidad mensajes de otro nodo, pero tus respuestas rara vez le llegan, es posible que tengas un **enlace asimétrico**. Por ejemplo, un nodo de alta potencia puede alcanzarte aunque tu respuesta sea demasiado débil para que él la reciba. La interferencia cerca de ese nodo también puede enmascarar tu respuesta. Un solo mensaje perdido no indica por sí solo un fallo de hardware.

1. Comprueba que ambas radios usen la misma región, la misma configuración predefinida del módem y la misma ranura de frecuencia. Para una prueba de canal, haz coincidir el nombre y la clave del canal.
2. En un área abierta y a corta distancia, envía por turnos unos cuantos mensajes numerados por ese canal. Comprueba qué números llegaron realmente a cada extremo. Un acuse de recibo de difusión puede significar simplemente que otro nodo retransmitió el mensaje.
3. Repite la prueba a la distancia original. Si solo una dirección se vuelve poco fiable, eleva las antenas o aleja el nodo receptor de los transmisores cercanos e inténtalo de nuevo.

### El ordenador no encuentra X2 o no puede conectarse a su puerto serie

1. Usa un cable USB de **datos** y comprueba la lista de puertos del ordenador antes y después de conectar X2. Una pantalla de carga por sí sola no confirma una conexión de datos USB.
2. Vuelve a comprobar el puerto después de reconectar X2, cambiar de conector USB o entrar en modo de descarga. En macOS, el sufijo de `/dev/cu.usbmodem...` puede cambiar.
3. Cierra otras herramientas de flasheo, monitores serie o conexiones del navegador que estén usando el puerto. En Linux, comprueba también los [permisos de acceso USB](/es/x2_get_started_for_meshtastic/#acceso-USB-en-Linux).
4. Si el dispositivo no aparece en la lista de puertos, prueba otro cable de datos o conéctalo directamente al ordenador para comprobar la conexión USB.
5. Para instalar el firmware, [entra en modo de descarga manualmente](/es/x2_get_started_for_meshtastic/#entrar-en-modo-de-descarga-manualmente). Para el cliente web, ejecuta Meshtastic normalmente.

Si una herramienta de flasheo muestra **No serial data received**, no ha establecido comunicación con el gestor de arranque. El mensaje por sí solo no identifica un problema de capacidad de la memoria flash ni un dispositivo defectuoso.

### Acceso USB en Linux

Compara los puertos serie antes y después de conectar X2:

```bash
ls /dev/ttyACM* /dev/ttyUSB* 2>/dev/null
```

Si se deniega el acceso, comprueba los permisos del puerto detectado (sustituye `/dev/ttyACM0` según sea necesario):

```bash
ls -l /dev/ttyACM0
```

En Ubuntu/Debian, si el puerto pertenece a `dialout`, añade tu usuario a ese grupo:

```bash
sudo usermod -aG dialout "$USER"
```

Cierra sesión y vuelve a iniciarla; después, inténtalo de nuevo. Cierra otras aplicaciones que estén usando el puerto. Vuelve a comprobar el nombre del puerto después de entrar en modo de descarga.

### GNSS no muestra una posición

- Activa GNSS mediante [Configurar GPS](/es/x2_get_started_for_meshtastic/#configurar-GPS).
- Sal al exterior, a un lugar con una vista despejada del cielo, y espera a que se obtenga una posición. La primera fijación después de un largo periodo de inactividad puede tardar más que las siguientes.
- Comprueba el estado de los satélites y de la ubicación en X2 antes de esperar que su posición aparezca en el mapa.
- Si la posición permanece fija mientras te desplazas, comprueba el ajuste **Fixed Position** de la aplicación del teléfono y el intervalo de actualización de GNSS. Consulta la [configuración de posición de Meshtastic](https://meshtastic.org/docs/configuration/radio/position/).

### El mapa sin conexión está en blanco

1. Comprueba el formato **MBR/FAT32** de la tarjeta y la estructura de carpetas `/maps/<style>/<zoom>/<x>/<y>.png`.
2. Selecciona en MUI el mismo estilo que copiaste en la tarjeta.
3. Comprueba que las teselas descargadas cubran la ubicación y el nivel de zoom que estás viendo. Si solo está instalado el paquete inicial oficial, aleja el mapa hasta el nivel **6 o inferior**.
4. Para tu ubicación actual, espera a que GNSS obtenga una posición. Si no se detecta la tarjeta, apaga X2 y desconecta el USB antes de volver a insertarla.

Consulta [Uso del mapa](/es/x2_get_started_for_meshtastic/#uso-del-mapa) para conocer los pasos de preparación.

### Instalación manual del firmware

Usa [esptool](https://docs.espressif.com/projects/esptool/en/latest/esp32s3/) para flashear el archivo **`.factory.bin`** de X2 en **`0x0`**. Esta imagen combinada contiene el gestor de arranque, la tabla de particiones y la aplicación. Un archivo `.bin` que solo contenga la aplicación no es adecuado para este procedimiento.

:::caution Borrado completo
El siguiente comando de flasheo borra toda la memoria flash interna, incluidos los ajustes, los canales y los datos guardados. Haz una copia de seguridad de todo lo que necesites antes de continuar.
:::

1. Descarga el [firmware de fábrica 2.8.1.05731bd de X2](https://files.seeedstudio.com/wiki/MeshPagerX2/firmware-seeed_meshpager_x2-2.8.1.05731bd.factory.bin). Cambia el nombre del archivo descargado de **`firmware-seeed_meshpager_x2-2.8.1.05731bd.factory.bin`** a **`x2.factory.bin`** y colócalo en una carpeta de tu ordenador.
2. Instala [Python 3.10 o posterior](https://www.python.org/downloads/).
3. Conecta X2 al ordenador mediante un cable USB de datos. Cierra el flasheador web, el cliente web y cualquier monitor serie que pueda estar usando el puerto.
4. Abre una terminal en la carpeta que contiene `x2.factory.bin` y sigue los comandos correspondientes a tu sistema. Envía primero el **reinicio a 1200 bps** y después usa esptool con **`--before usb-reset`**.

El paso de 1200 bps activa un reinicio; esptool realiza la escritura del firmware. **1200 bps no es la velocidad de transferencia del firmware.** El puerto USB puede desaparecer y volver a aparecer con otro nombre después del reinicio, así que vuelve a enumerar los puertos antes de flashear.

<Tabs groupId="x2-manual-flash-os">
<TabItem value="windows" label="Windows">

En **PowerShell**, instala esptool y enumera los puertos serie:

```powershell
py -3 -m venv .venv
.\.venv\Scripts\python.exe -m pip install --upgrade "esptool>=5,<6"
.\.venv\Scripts\python.exe -m serial.tools.list_ports
```

Sustituye `COM5` por el puerto actual de X2 y envía el **reinicio a 1200 bps**:

```powershell
.\.venv\Scripts\python.exe -c "import serial,time; s=serial.Serial('COM5',1200,timeout=0.2); s.dtr=True; time.sleep(0.5); s.dtr=False; s.close(); time.sleep(2)"
.\.venv\Scripts\python.exe -m serial.tools.list_ports
```

Vuelve a comprobar el puerto. Sustituye `COM5` a continuación por el puerto que usa ahora X2 y, después, flashea:

```powershell
.\.venv\Scripts\python.exe -m esptool --chip esp32s3 --port COM5 --baud 460800 --before usb-reset write-flash --erase-all 0x0 x2.factory.bin
```

</TabItem>
<TabItem value="linux-macos" label="Linux / macOS">

Instala esptool y enumera los puertos serie:

```bash
python3 -m venv .venv
./.venv/bin/python -m pip install --upgrade "esptool>=5,<6"
./.venv/bin/python -m serial.tools.list_ports
```

En Ubuntu/Debian, instala `python3-venv` con `sudo apt install python3-venv` si el primer comando indica que falta.

Sustituye `/dev/ttyACM0` por el puerto actual de X2. En macOS, usa el puerto `/dev/cu.usbmodem...` correspondiente. Envía el **reinicio a 1200 bps** y vuelve a enumerar los puertos:

```bash
./.venv/bin/python -c "import serial,time; s=serial.Serial('/dev/ttyACM0',1200,timeout=0.2); s.dtr=True; time.sleep(0.5); s.dtr=False; s.close(); time.sleep(2)"
./.venv/bin/python -m serial.tools.list_ports
```

Sustituye `/dev/ttyACM0` a continuación por el puerto que usa ahora X2 y, después, flashea:

```bash
./.venv/bin/python -m esptool --chip esp32s3 --port /dev/ttyACM0 --baud 460800 --before usb-reset write-flash --erase-all 0x0 x2.factory.bin
```

Si Linux informa de un error de permisos, sigue las instrucciones de [Acceso USB en Linux](/es/x2_get_started_for_meshtastic/#acceso-USB-en-Linux).

</TabItem>
</Tabs>

Mantén el USB conectado hasta que esptool indique **`Hash of data verified`** y termine. Reinicia X2 con los botones de encendido y retorno sueltos y, a continuación, vuelve a configurar la región y los canales LoRa.

Si esptool indica **No serial data received**, comprueba si otra aplicación está usando el puerto, repite el reinicio a 1200 bps y selecciona el puerto recién enumerado. Reducir la velocidad de transferencia por sí solo no pone X2 en modo de descarga.

Si el reinicio por software no está disponible, [entra en el modo de descarga manualmente](/es/x2_get_started_for_meshtastic/#entrar-en-el-modo-de-descarga-manualmente) y vuelve a comprobar el puerto. El comportamiento de reinicio necesario puede depender del firmware instalado y de la revisión del hardware.

Si se establece una conexión pero la escritura falla repetidamente, vuelve a ejecutar el comando de escritura con `--baud 115200`.

### ¿Por qué aparece desplazada mi posición en otros nodos?

Este es el comportamiento esperado, no un fallo del GPS ni del hardware. Cada canal tiene un ajuste **Position precision**, cuyo valor predeterminado es **13 bits**. Esto redondea cada posición que transmites a una cuadrícula de ~±2,9 km (un ajuste de privacidad predeterminado para canales compartidos), mientras que tu propio dispositivo muestra su posición con precisión completa a través de Bluetooth. Por eso, tu posición parece precisa en tu dispositivo, pero otros nodos la ven desplazada.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-off.png" alt="Precise location off, slider at ±2.9 km" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

Para enviar la posición con precisión completa, actívala en **cada** dispositivo:

1. Abre **Channels** en la aplicación Meshtastic y pulsa tu canal.
2. Activa **Precise location** (establece la precisión en 32 = completa).
3. Repite el proceso en cada dispositivo: el ajuste se aplica en el emisor.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-on.jpg" alt="Precise location on (full precision)" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

Alternativa mediante CLI: `meshtastic --ch-set module_settings.position_precision 32 --ch-index 0`

**Nota (firmware 2.8+):** los canales públicos (sin clave, con la clave predeterminada o con una clave de un solo byte) están limitados a 15 bits (~729 m). Usa un **canal privado con una clave aleatoria** para obtener precisión completa.

## Soporte técnico y debate sobre productos

<p style={{textAlign: 'center'}}>
  <a href="https://www.facebook.com/groups/1755190828846458" target="_blank" rel="noopener noreferrer">
    <img
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BannerQRCode_FBNew.jpg"
      alt="Join the Seeed Studio Meshtastic community on Facebook"
      style={{width: '90%', maxWidth: '800px', height: 'auto'}}
      loading="lazy"
    />
  </a>
</p>

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum" aria-label="Seeed Studio technical forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email" aria-label="Contact Seeed Studio support"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord" aria-label="Seeed Studio Discord community"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion" aria-label="Seeed Studio Wiki discussion"></a>
</div>
