---
description: Primeros pasos con SenseCAP Card Tracker T1000-E para Meshcore. Guía para la instalación del dispositivo, el flasheo del firmware y la conexión del dispositivo.
title: Primeros pasos con MeshCore
keywords:
  - Rastreador
image: https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/DeviceSelection.webp
slug: /sensecap_t1000_e_meshcore
sku: 114993369
sidebar_position: 3
last_update:
  date: 12/15/2026
  author: Advent Jiang
createdAt: '2026-02-28'
updatedAt: '2026-12-15'
url: https://wiki.seeedstudio.com/es/sensecap_t1000_e_meshcore/
---

## Flasheo del firmware

### Método 1: mediante la herramienta de flasheo web

Conecta el dispositivo al ordenador con un cable USB. 

:::warning
Mantén el cable USB conectado durante la transmisión de datos; de lo contrario, el dispositivo podría dañarse.
:::

Accede a la [herramienta de flasheo web de MeshCore](https://meshcore.io/flasher). 

Selecciona `Seeed Studio SenseCAP T1000-E` en el grupo `Community Firmware`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/DeviceSelection.png" alt="pir" width={800} height="auto" /></p>

Selecciona `Companion Bluetooth`. Los dispositivos flasheados con el firmware complementario Bluetooth pueden conectarse a la aplicación. Si deseas flashear otro firmware, [haz clic aquí](https://docs.meshcore.io/) para consultar el tutorial.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/BluetoothCompanion.png" alt="pir" width={800} height="auto" /></p>

#### Borrar la memoria flash

Haz clic en `Enter DFU Mode` y selecciona el puerto serie llamado "nRF xxx" o "TinyUSB". Después, haz clic en `Erase Flash` y selecciona el puerto serie.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/SerialSelection.png" alt="pir" width={800} height="auto" /></p>

Si has hecho clic en `Erase Flash` pero no hay respuesta, vuelve a hacer clic en `Enter DFU` y después en `Erase Flash` para asegurarte de haber entrado correctamente en el modo DFU.

Si ves "Flashing erase firmware:100%", el dispositivo se ha borrado correctamente.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/FlashEraseSuccess.png" alt="pir" width={800} height="auto" /></p>

#### Flashear el firmware

Haz clic en `Enter DFU Mode` y selecciona el puerto serie llamado "nRF xxx" o "TinyUSB". Después, haz clic en `Flash` y selecciona el puerto serie.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/SerialSelection.png" alt="pir" width={800} height="auto" /></p>

Si has hecho clic en `Flash` pero no hay respuesta, vuelve a hacer clic en `Enter DFU` y después en `Flash` para asegurarte de haber entrado correctamente en el modo DFU.

Cuando la barra de progreso se llene por completo, el flasheo habrá finalizado. Después, el dispositivo se reiniciará automáticamente.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/FlashProgress.png" alt="pir" width={800} height="auto" /></p>

### Método 2: arrastrar y soltar

Conecta el dispositivo al ordenador con un cable USB.

:::warning
Mantén el cable USB conectado durante la transmisión de datos; de lo contrario, el dispositivo podría dañarse.
:::

Accede a la [herramienta de flasheo web de MeshCore](https://meshcore.io/flasher). 

Selecciona `Seeed Studio SenseCAP T1000-E` en el grupo `Community Firmware`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/DeviceSelection.png" alt="pir" width={800} height="auto" /></p>

Selecciona `Companion Bluetooth`. Los dispositivos flasheados con el firmware complementario Bluetooth pueden conectarse a la aplicación. Si deseas flashear otro firmware, [haz clic aquí](https://docs.meshcore.io/) para consultar el tutorial.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/BluetoothCompanion.png" alt="pir" width={800} height="auto" /></p>

#### Borrar la memoria flash

Descarga el archivo UF2.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/EraseUF2.png" alt="pir" width={800} height="auto" /></p>

Entra manualmente en el modo DFU: mantén pulsado el botón del dispositivo y, a continuación, conecta el cable de carga dos veces **rápidamente**; el LED verde permanecerá encendido.

:::warning
Para entrar correctamente en el modo DFU, debes realizar esta operación rápidamente. Es posible que tengas que intentarlo varias veces.
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/dfu-mode2.gif" alt="pir" width={600} height="auto" /></p>

Después de 10 a 15 s aparecerá una unidad llamada `T1000-E`. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/T1000-EDriver.png" alt="pir" width={800} height="auto" /></p>

Arrastra el archivo UF2 descargado a la unidad que aparece.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/EraseDrag.png" alt="pir" width={800} height="auto" /></p>

La unidad desaparecerá cuando el firmware se haya flasheado correctamente. En este punto, el dispositivo no tiene firmware, por lo que `NOT` se reiniciará automáticamente.

#### Flashear el firmware

Selecciona la versión más reciente del firmware.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/VersionSelection.png" alt="pir" width={800} height="auto" /></p>

Descarga el archivo UF2.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/FirmwareUF2.png" alt="pir" width={800} height="auto" /></p>

Intenta entrar manualmente en el modo DFU: mantén pulsado el botón del dispositivo y, a continuación, conecta el cable de carga dos veces **rápidamente**; el LED verde permanecerá encendido.

:::warning
Para entrar correctamente en el modo DFU, debes realizar esta operación rápidamente. Es posible que tengas que intentarlo varias veces.
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/dfu-mode2.gif" alt="pir" width={600} height="auto" /></p>

Después de 10 a 15 s aparecerá una unidad llamada `T1000-E`. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/T1000-EDriver.png" alt="pir" width={800} height="auto" /></p>

Arrastra el archivo UF2 descargado a la unidad que aparece.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/FirmwareDr.png" alt="pir" width={800} height="auto" /></p>

La unidad desaparecerá cuando el firmware se haya flasheado correctamente. El dispositivo se reiniciará automáticamente.

## Configuración

### Encender el dispositivo

Pulsa el botón para encenderlo. El LED se encenderá y sonará una melodía ascendente.

### Apagar el dispositivo

Pulsa el botón durante 3 s para apagarlo. El LED se apagará y sonará una melodía descendente.

:::tip
Si el dispositivo no responde al pulsar el botón, cárgalo primero. No utilices un cargador de carga rápida.
:::

### Obtener la aplicación

Descárgala desde Google Store o Apple Store. También puedes [hacer clic aquí](https://meshcore.io/#download) para obtener la aplicación MeshCore.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/MeshcoreAPP.png" alt="pir" width={300} height="auto" /></p>

### Conectar mediante la aplicación

Haz clic en `Connect` y selecciona el dispositivo deseado. El identificador predeterminado del dispositivo es `Meshcore-MAC Address`. La dirección MAC se encuentra en la parte posterior del dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/DeviceConnectAn.png" alt="pir" width={600} height="auto" /></p>

Introduce el código PIN predeterminado `123456` y haz clic en `Pair` para conectar el dispositivo.

:::tip
Si la conexión falla, abre la lista de dispositivos Bluetooth de tu teléfono y selecciona `forget` o `Unpair` para el dispositivo. Después, intenta conectarlo de nuevo.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/Unpair.jpg" alt="pir" width={300} height="auto" /></p>
:::

### Conectar mediante la interfaz web（BLE）

1. Abre la [aplicación web de MeshCore](https://app.meshcore.nz/) y haz clic en el icono **Settings**.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue1.png" alt="pir" width={600} height="auto" /></p>

2. Selecciona la pestaña **BLE** y haz clic en **Scan Now**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue2.png" alt="pir" width={600} height="auto" /></p>

3. En la ventana emergente de Bluetooth del sistema, selecciona tu dispositivo (por ejemplo, Meshcore-xxxxxx) y haz clic en **Pair**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue3.png" alt="pir" width={600} height="auto" /></p>

4. Cuando se te solicite, introduce la clave Bluetooth predeterminada `123456` y haz clic en **OK**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue4.png" alt="pir" width={600} height="auto" /></p>

5. Espera hasta que el estado indique que está conectado y tu nodo aparezca en la interfaz de MeshCore.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue5.png" alt="pir" width={600} height="auto" /></p>

### Configurar LoRa

Para empezar a comunicarte a través de la red de malla, debes establecer tu región. Este ajuste controla el rango de frecuencias que utiliza tu dispositivo y debe configurarse según tu ubicación regional.


<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/SetRegion.png" alt="pir" width={600} height="auto" /></p>

Después, reinicia el dispositivo; de lo contrario, la configuración no surtirá efecto.

**Lista de regiones**

|**Código de región**|**Descripción**|**Rango de frecuencias (MHz)**|**Ciclo de trabajo (%)**|**Límite de potencia (dBm)**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|Sin establecer|No aplicable|No aplicable|No aplicable|
|US|Estados Unidos|902.0 - 928.0|100|30|
|EU_868|Unión Europea 868 MHz|869.4 - 869.65|10|27|

Ahora que has establecido la región LoRa en tu dispositivo, puedes continuar configurando cualquier [parámetro LoRa](https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md#5-general) según tus necesidades.

### Configurar GPS

Si deseas utilizar GPS, actívalo. 

Puedes acceder a `Position Settings` en la aplicación para activar el GPS. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/GPSConfig.png" alt="pir" width={300} height="auto" /></p>

### Botón

|Acción del botón|Descripción|
|--|--|
|Pulsar durante 3 s|Encender/apagar|
|Pulsar dos veces|Difundir anuncio|
|Pulsar tres veces|Activar/desactivar el zumbador|
|Pulsar cuatro veces|Activar/desactivar el GPS|

## Transmisión de mensajes

Si tienes dos dispositivos compatibles y no hay muchos usuarios de MeshCore cerca de ti, flashea ambos con el firmware BLE Companion para poder comunicarte con tus amigos y familiares cercanos.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/MeshcoreFramework.png" alt="pir" width={900} height="auto" /></p>

### Anuncio

MeshCore te permite difundir manualmente tu nombre, posición y clave pública de cifrado, que también está firmada para evitar la suplantación. Al hacer clic en el botón de anuncio, estos datos se difunden a través de LoRa. MeshCore llama a esto un anuncio. Hay dos formas de anunciarse: «sin saltos» y «por inundación».

- **Sin saltos** significa que tu anuncio se difunde a cualquiera que pueda recibirlo, y eso es todo.
- **Por inundación** significa que se difunde y luego lo retransmiten todos los repetidores que lo reciben.

Puedes enviar un anuncio desde la aplicación. También puedes enviarlo directamente desde la página de anuncios del dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/Advert.png" alt="pir" width={300} height="auto" /></p>

### Mensaje público

Después de configurar LoRa, puedes enviar mensajes en el canal principal. Todas las personas cercanas que utilicen la misma banda de frecuencia los recibirán.


### Mensaje privado

Los dos dispositivos solo establecen una conexión cuando ambos han recibido el anuncio del otro.

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Preguntas frecuentes

### Cómo reiniciar el dispositivo

 Mantén pulsado el botón y conecta el cable de carga.

## Solución de problemas

### Fallo de actualización del firmware / Recuperación OTA

Si tu SenseCAP Card Tracker T1000-E deja de responder después de una actualización de firmware y el LED verde permanece encendido de forma fija, el dispositivo está bloqueado en modo DFU. Prueba lo siguiente:

1. Fuerza un reinicio para salir del modo DFU: mantén pulsado el botón y conecta el cable de carga.
2. Después del reinicio, comprueba si el dispositivo arranca normalmente. Si no es así, entra en modo DFU manualmente: mantén pulsado el botón del dispositivo y conecta el cable de carga dos veces **rápidamente**; es posible que necesites varios intentos. Cuando aparezca una unidad llamada `T1000-E`, sigue la guía de [Flasheo del firmware](#flasheo-del-firmware) para reinstalar el firmware de aplicación adecuado.
3. Si aún no puedes recuperar el dispositivo y hay un puerto serie DFU disponible, sigue las instrucciones de [Dispositivo bloqueado](#dispositivo-bloqueado) para volver a flashear el gestor de arranque y, después, reinstala el firmware de aplicación.

Si el dispositivo no puede entrar en modo DFU o tu ordenador no lo detecta, ponte en contacto con el soporte técnico.

### El dispositivo no se enciende

- Carga el dispositivo durante 1~2 horas

- Cambia el cable de carga

 - Si sigue sin funcionar, mantén pulsado el botón del dispositivo y conecta el cable de carga; comprueba si aparece una unidad en tu PC. Si es así, [haz clic aquí](https://wiki.seeedstudio.com/es/sensecap_t1000_e_meshcore/#flashear-el-gestor-de-arranque) para reinstalar el gestor de arranque.

### Dispositivo bloqueado en un bucle de arranque

**Descripción:**

El dispositivo se reinicia repetidamente y el puerto serie se conecta y desconecta de forma continua.

**Solución:**

- Paso 1: Intenta entrar en modo DFU manualmente: mantén pulsado el botón del dispositivo y conecta el cable de carga dos veces **rápidamente**; el LED verde permanecerá encendido de forma fija.

:::note
Para entrar correctamente en modo DFU, debes realizar esta operación rápidamente. Es posible que necesites varios intentos.
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/dfu-mode2.gif" alt="pir" width={600} height="auto" /></p>

- Paso 2: Borrar la memoria flash

- Paso 3: Flashear el firmware

### Dispositivo bloqueado

#### Descripción

El dispositivo no responde, el LED no se enciende y no se puede emparejar con la aplicación.

**1) Si el dispositivo aún puede entrar en modo DFU, intenta flashear el gestor de arranque**.

#### Flashear el gestor de arranque

- [Descarga del gestor de arranque](https://files.seeedstudio.com/wiki/SenseCAP/lorahub/t1000_e_bootloader-0.9.1-5-g488711a_s140_7.3.0.zip)

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/flash%20bootloader.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

:::danger note
Al flashear el gestor de arranque, asegúrate de que la conexión del cable sea estable y **NO** lo desconectes durante el proceso.
:::

**Paso 1: Instalación de Adafruit-nrfutil**

Si usas Windows, pulsa las teclas "Win" y "r", escribe "cmd" en la ventana emergente y pulsa "Enter". Esto abrirá la línea de comandos. 

Si usas Mac, pulsa las teclas "Command" y "Space" para abrir Spotlight. Después, escribe "termial" y pulsa "Return". Esto abrirá la línea de comandos. 

**Requisitos previos**

- [Python3](https://www.python.org/downloads/)
- [pip3](https://pip.pypa.io/en/stable/installation/)

Comprueba en la línea de comandos si Python y pip se han instalado correctamente.

```
python --version
```

```
python -m pip --version
```

Deberían aparecer "Python xxx" y "pip xxx". Si no aparecen, intenta instalar Python de nuevo.

<Tabs>
<TabItem value="pypi" label="Instalación desde PyPI">

Este es el método recomendado.

<Tabs>
<TabItem value="windows" label="Windows">

```
python -m pip install --user adafruit-nrfutil
adafruit-nrfutil version
```

Si no se reconoce `adafruit-nrfutil`, comprueba la ruta de instalación:

```
python -m pip show adafruit-nrfutil
```

Esta es la ubicación de instalación:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/location.png" alt="pir" width={600} height="auto" /></p>

Es posible que debas añadir la ruta manualmente. Copia la ubicación de instalación mostrada en el paso anterior. Después, añádela como se indica a continuación:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/AddPath.png" alt="pir" width={1000} height="auto" /></p>

</TabItem>

<TabItem value="macos" label="macOS">

```
python3 -m pip install --user adafruit-nrfutil
adafruit-nrfutil version
```

Si no se reconoce `adafruit-nrfutil`, añade el directorio de scripts de usuario de Python (`bin` dentro de tu directorio personal) a tu PATH.

</TabItem>

<TabItem value="linux" label="Linux">

Instala `adafruit-nrfutil` con pipx:

```
sudo apt install pipx
pipx install adafruit-nrfutil
pipx ensurepath
```

En Fedora, usa `sudo dnf install pipx` en lugar de apt. Vuelve a abrir la terminal y comprueba la instalación:

```
adafruit-nrfutil version
```

</TabItem>
</Tabs>

</TabItem>

<TabItem value="sou" label="Instalación desde el código fuente">

Usa este método si tienes problemas para instalar desde PyPi o quieres modificar la herramienta. Primero clona este repositorio y entra en su carpeta.

```
git clone https://github.com/adafruit/Adafruit_nRF52_nrfutil.git
cd Adafruit_nRF52_nrfutil
```

Nota: los siguientes comandos usan `python3`; sin embargo, si usas Windows, es posible que debas cambiarlo por `python`, ya que la instalación de Python 3.x en Windows sigue usando el nombre python.exe

Para instalar en el espacio de usuario de tu directorio personal:

```
pip3 install -r requirements.txt
python3 setup.py install
```

Si recibes errores de permisos al ejecutar `pip3 install`, tu versión de `pip3` es antigua o está configurada para intentar instalar en los directorios del sistema. En ese caso, usa la opción `--user`:

```
pip3 install --user -r requirements.txt
python3 setup.py install
```

Si quieres instalar en los directorios del sistema (generalmente no recomendado):

```
sudo pip3 install -r requirements.txt
sudo python3 setup.py install
```

Para generar un archivo binario ejecutable autónomo de la utilidad (Windows y macOS), ejecuta estos comandos:

```
pip3 install pyinstaller
cd Adafruit_nRF52_nrfutil
pip3 install -r requirements.txt
cd Adafruit_nRF52_nrfutil\nordicsemi
pyinstaller __main__.py --onefile --clean --name adafruit-nrfutil
```

Encontrarás el archivo .exe en `Adafruit_nRF52_nrfutil\nordicsemi\dist\adafruit-nrfutil` (con `.exe` si usas Windows).
Cópialo o muévelo a otra ubicación que te resulte cómoda, como un directorio incluido en tu %PATH%.

</TabItem>
</Tabs>

**Paso 2: Comprueba el número de puerto**

Conecta el dispositivo a tu PC y comprueba el número de puerto.

Por ejemplo, para usuarios de Windows:
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Port.png" alt="pir" width={400} height="auto" /></p>

Por ejemplo, para usuarios de Mac:
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/usb-port.png" alt="pir" width={600} height="auto" /></p>

**Paso 3: Flashear el gestor de arranque**

En la terminal o el símbolo del sistema, ve al directorio donde descargaste el paquete ZIP del gestor de arranque y ejecuta el siguiente comando, sustituyendo el puerto por el correspondiente a tu dispositivo:

- **Para Windows**:

```
adafruit-nrfutil --verbose dfu serial --package t1000_e_bootloader-0.9.1-5-g488711a_s140_7.3.0.zip -p COMxx -b 115200 --singlebank --touch 1200
```
Sustituye COMXX por tu número de puerto COM. Por ejemplo, si tu dispositivo está en com6, cambia el comando de la siguiente manera:

`adafruit-nrfutil --verbose dfu serial --package t1000_e_bootloader-0.9.1-5-g488711a_s140_7.3.0.zip -p **COM6** -b 115200 --singlebank --touch 1200`

 Algunos dispositivos cambian su número de puerto después de introducir este comando. Por tanto, si la instalación falla, comprueba de nuevo el número de puerto.

- **Para otros sistemas**:

```
adafruit-nrfutil --verbose dfu serial --package t1000_e_bootloader-0.9.1-5-g488711a_s140_7.3.0.zip -p /dev/cu.usbmodemXXXX -b 115200 --singlebank --touch 1200
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/flash-success.png" alt="pir" width={800} height="auto" /></p>

Cuando hayas completado los pasos anteriores, [haz clic aquí](https://wiki.seeedstudio.com/es/sensecap_t1000_e_meshcore/#flasheo-del-firmware) para flashear el firmware de aplicación.

**2) El dispositivo no puede entrar en modo DFU, pero se puede detectar el puerto serie**.

- Abre una herramienta de puerto serie

- Establece la velocidad en baudios en `1200`.

- Conecta el dispositivo.
   La luz parpadeará brevemente al conectarlo. Sigue intentándolo hasta que la luz permanezca encendida, lo que significa que el dispositivo puede volver al modo DFU; después, flashea el [cargador de arranque](https://wiki.seeedstudio.com/es/sensecap_t1000_e_meshcore/#flashear-el-cargador-de-arranque)-> [Borra la memoria flash](https://wiki.seeedstudio.com/es/sensecap_t1000_e_meshcore/#borrar-flash) -> [flashea el firmware](https://wiki.seeedstudio.com/es/sensecap_t1000_e_meshcore/#flashear-firmware)

**3) El dispositivo no puede entrar en modo DFU y no se muestra ningún puerto serie**

- Mantén pulsado el botón del dispositivo y conecta el cable de carga. Cuando aparezca una unidad en tu PC, es posible que veas el puerto serie.

- Si sigue sin funcionar, desconecta el cable de carga y deja el dispositivo unos días hasta que la batería se agote por completo; después, conecta el cable de carga e intenta emparejarlo de nuevo.

**4) Si ninguno de los pasos anteriores funciona, contacta con el soporte técnico: support@sensecapmx.com**

### Falló el flasheo del firmware

- **No se recibieron datos en el puerto serie**

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/no-dfu-device.png" alt="pir" width={500} height="auto" /></p>

 Comprueba si el dispositivo está en modo DFU; la luz verde permanecerá encendida cuando esté en ese modo.

- **No se puede abrir el puerto serie**

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/wrong-port.png" alt="pir" width={500} height="auto" /></p>

 Comprueba si el puerto es correcto o prueba con otro.

 ### El dispositivo se apaga automáticamente

 #### Descripción

 - Después de encenderse, el dispositivo se apaga o reinicia automáticamente al cabo de un tiempo. 
 - El registro del puerto serie funcionó durante un tiempo y luego se detuvo.

 Esto puede deberse a que el dispositivo se haya reiniciado o apagado manualmente y de forma forzada mientras se encontraba en alguno de los siguientes estados: sin haber terminado el proceso de transmisión de mensajes, durante la configuración......

 #### Solución de problemas

Realiza un [borrado de la memoria flash](https://wiki.seeedstudio.com/es/sensecap_t1000_e_meshcore/#borrar-flash). 

 ### Restablecimiento de fábrica
Si deseas restaurar la configuración predeterminada, puedes realizar un restablecimiento de fábrica. Hay dos métodos para hacerlo.

- [Borra la memoria flash](https://wiki.seeedstudio.com/es/sensecap_t1000_e_meshcore/#borrar-flash) del dispositivo. Después, vuelve a flashear el firmware más reciente.

- Haz clic en el botón `Factory Reset` de la aplicación. El dispositivo se reiniciará automáticamente con la configuración de fábrica. 
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/Reset.png" alt="pir" width={400} height="auto" /></p>

### Calidad de la señal

  - **SNR** refleja la calidad del enlace de comunicación. Un dispositivo normal suele funcionar por encima de -7 dB. Un dispositivo con una SNR inferior a -10 dB presenta un rendimiento deficiente.

  - **RSSI** está determinado conjuntamente por el dispositivo y su entorno. Un dispositivo normal suele funcionar por encima de -110 dBm. Se considera que un dispositivo con un RSSI inferior a -115 dBm tiene un rendimiento deficiente. 

      Para obtener la mejor señal, utiliza el dispositivo en una zona abierta, sin obstáculos y con interferencias mínimas.

### ¿Por qué un nodo no puede recibir mis mensajes?

Un resultado en una sola dirección no demuestra por sí solo un fallo de hardware. Comprueba lo siguiente:

- **Misma configuración**: ambos dispositivos utilizan la misma región LoRa y la misma configuración de radio.
- **Ambas direcciones**: los mensajes privados requieren que cada dispositivo reciba el anuncio del otro. Envía un anuncio desde cada dispositivo.
- **Ping**: si **Ping** está disponible, un ping satisfactorio confirma la comunicación de ida y vuelta.

### Definición de los pines de contacto

  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/PogoPin4.png" alt="pir" width={900} height="auto" /></p>

## Recursos

- [Hoja de datos del SenseCAP T1000 Tracker](https://files.seeedstudio.com/products/SenseCAP/SenseCAP_Tracker_T1000_Datasheet.pdf)
- [Prueba de consumo y cálculo de la duración de la batería del T1000-E para Meshtastic](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/T1000-E%20for%20Meshtastic%20Consumption%20Test%20and%20Battery%20Life%20Calculation.xlsx)
- [UN38.3](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/UN38.3.zip)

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