---
description: reTerminal E1003 es una pantalla ePaper monocromática de código abierto de 10,3 pulgadas con 16 niveles de escala de grises y una alta resolución de 1404×1872 píxeles, compatible con la interacción táctil en el firmware Seeedash v1.1.2.
title: Primeros pasos con reTerminal E1003
image: https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1003/1.webp
slug: /getting_started_with_reterminal_e1003
sidebar_position: 4
sku: 100090602
last_update:
  date: 09/10/2026
  author: Luki
createdAt: '2026-03-18'
updatedAt: '2026-09-10'
url: https://wiki.seeedstudio.com/es/getting_started_with_reterminal_e1003/
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Primeros pasos con reTerminal E1003

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1003/1.jpg" style={{width:800, height:'auto'}}/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/reTerminal-E1003-p-6731.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
    </a>
</div>

:::tip Prueba demostraciones sin configurar un entorno de desarrollo
Si quieres obtener una vista previa rápida de los resultados del proyecto o probar el firmware de demostración básico antes de configurar un entorno de desarrollo, abre el **[Centro de firmware de reTerminal E Serie](https://seeed-projects.github.io/OSHW-reTerminal-Series-E-D/)**. Puedes elegir un dispositivo reTerminal E Serie compatible y flashear el firmware de demostración directamente desde un navegador.

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://seeed-projects.github.io/OSHW-reTerminal-Series-E-D/" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Flasheador de firmware 🖱️</font></span></strong>
    </a>
</div><br />
:::

## Introducción

reTerminal E1003 es una pantalla ePaper monocromática de código abierto de 10,3 pulgadas con soporte táctil, 16 niveles de escala de grises y una alta resolución de 1404×1872 píxeles, con una autonomía de hasta 6 meses (con una actualización al día). Equipada con ESP32-S3, es compatible de forma nativa con nuestra plataforma de interfaz sin código [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) para crear paneles fácilmente. Ya sea para visualizar y controlar paneles de hogares inteligentes, mostrar información en oficinas o desarrollar proyectos educativos, este dispositivo táctil listo para usar ofrece imágenes impresionantes y una personalización flexible para satisfacer todas tus necesidades.

:::tip
La interacción táctil de reTerminal E1003 es compatible a partir de la versión v1.1.2 del firmware de [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi). La aplicación SenseCraft Seeedash requiere la versión v2.0.0 o posterior del firmware; recomendamos actualizar a la versión más reciente para obtener la mejor experiencia.
Está previsto publicar en el futuro bibliotecas de código abierto compatibles con la función táctil, lo que proporcionará mayor flexibilidad para personalizar los paneles. Pronto compartiremos más novedades.

reTerminal E1003 es compatible con [ESPHome](/es/reterminal_e10xx_with_esphome) y Home Assistant. Comienza con el [cookbook de la pantalla](/es/reterminal_e10xx_with_esphome) y continúa con [E/S, batería, función táctil y bajo consumo](/es/reterminal_e10xx_with_esphome_advanced) y [RTC, tarjeta SD y micrófono](/es/reterminal_e10xx_with_esphome_rtc_sd_microphone). El controlador de pantalla del E1003 requiere ESPHome **2026.7.0 o posterior**.
:::

### Características

- Actualización completa en 3 segundos para paneles ePaper con mayor capacidad de respuesta
- Crea interfaces interactivas fácilmente con [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) y soporte táctil
- Imágenes nítidas con escala de grises de 16 niveles y pantalla ePaper de alta resolución
- Hasta 6 meses de autonomía (con una actualización al día)
- Personalización flexible de hardware y software


## Especificaciones

<div class="table-center">
	<table align="center">
		<tr>
			<th align="center">Elemento</th>
			<th align="center">Descripción</th>
		</tr>
		<tr>
			<td align="center"><strong>Nombre del producto</strong></td>
			<td align="center">reTerminal E1003</td>
		</tr>
		<tr>
			<td align="center"><strong>Procesador</strong></td>
			<td align="center">ESP32-S3 con 8 MB de PSRAM</td>
		</tr>
		<tr>
			<td align="center"><strong>Almacenamiento</strong></td>
			<td align="center">32 MB de memoria flash; admite una tarjeta microSD</td>
		</tr>
		<tr>
			<td align="center"><strong>Pantalla</strong></td>
			<td align="center">10,3" monocromática / escala de grises de 16 niveles</td>
		</tr>
		<tr>
			<td align="center"><strong>Resolución</strong></td>
			<td align="center">1404 x 1872 píxeles</td>
		</tr>
		<tr>
			<td align="center"><strong>Tarjeta microSD</strong></td>
			<td align="center">Admite tarjetas microSD de hasta 64 GB (FAT32)</td>
		</tr>
		<tr>
			<td align="center"><strong>Conectividad inalámbrica</strong></td>
			<td align="center">Wi-Fi 802.11 b/g/n de 2,4 GHz, Bluetooth 5.0</td>
		</tr>
		<tr>
			<td align="center"><strong>Sensores</strong></td>
			<td align="center">Sensores de temperatura y humedad</td>
		</tr>
		<tr>
			<td align="center"><strong>Micrófono</strong></td>
			<td align="center">Reservado para aplicaciones de interacción por voz</td>
		</tr>
		<tr>
			<td align="center"><strong>Audio</strong></td>
			<td align="center">Zumbador para alertas sonoras</td>
		</tr>
		<tr>
			<td align="center"><strong>Batería</strong></td>
			<td align="center">3000mAh</td>
		</tr>
		<tr>
			<td align="center"><strong>Entrada de alimentación</strong></td>
			<td align="center">USB-C 5V/1A</td>
		</tr>
		<tr>
			<td align="center"><strong>Temperatura de funcionamiento</strong></td>
			<td align="center">0-40°C</td>
		</tr>
		<tr>
			<td align="center"><strong>Dimensiones</strong></td>
			<td align="center">224mm x 187mm x 18.6mm</td>
		</tr>
	</table>
</div>


## Aplicaciones

- **Paneles de domótica:** Muestra datos del hogar inteligente en tiempo real, como la temperatura, la humedad y la calidad del aire, mediante Home Assistant.
- **Marco de fotos electrónico monocromático de bajo consumo:** Con [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) o la aplicación, puedes cargar fácilmente una serie de fotos de tu álbum de forma remota. Gracias a su gran pantalla de tinta electrónica monocromática de alta resolución, muestra imágenes con un consumo ultrabajo, para que ya no tengas que preocuparte por la autonomía de la batería.
- **Pantallas para oficinas inteligentes:** Muestra la disponibilidad de salas de reuniones, los horarios de oficina o indicaciones de orientación en pantallas ePaper de bajo consumo siempre encendidas.
- **Pantallas de información comercial y pública:** Carteles ePaper de bajo consumo para menús, horarios o indicadores de ocupación con una larga autonomía.


## Descripción general del hardware

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/208.png" style={{width:1000, height:'auto'}}/></div>

1. **Pantalla ePaper de 10,3 pulgadas:** Panel monocromático táctil con escala de grises de 16 niveles y resolución de 1404×1872
2. **Botones:** Situados en la parte superior del dispositivo: el **botón verde** actualiza la pantalla manualmente; los **dos botones blancos** permiten avanzar y retroceder entre páginas
3. **Micrófono:** Micrófono digital PDM integrado para aplicaciones de interacción por voz
4. **Ranura para tarjeta microSD / tarjeta TF:** Para ampliar el almacenamiento (FAT32, hasta 64 GB)
5. **Interruptor de alimentación:** Para encender o apagar el dispositivo.
6. **LED rojo de alimentación:** Indica el estado de carga de la batería.
7. **LED verde de estado:** Indica el estado operativo o del sistema actual.
8. **Puerto USB-C de datos y carga:** Para cargar el dispositivo y transmitir datos.
9. **Puerto de expansión:** Conector de pines que proporciona conexiones VDD, GND, I2C y GPIO para sensores, módulos o periféricos externos.
10. **Orificios para tornillos de montaje del soporte:** Orificios roscados en la parte posterior del dispositivo para fijar el soporte.

## Primeros pasos

El reTerminal E1003 viene con firmware preinstalado compatible con **[SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi)**, una plataforma sin código que permite diseñar e implementar paneles personalizados fácilmente.

### Preparativos

**Paso 1.** Desembala tu reTerminal E1003 y comprueba que se incluyen todos los componentes:

- Pantalla ePaper reTerminal E1003
- Cable USB tipo C
- Guía de inicio rápido
- Destornillador
- Tornillos
- Soporte impreso en 3D

**Paso 2.** (Opcional) Instala el soporte impreso en 3D para colocar el dispositivo en posición vertical:

Localiza el soporte impreso en 3D incluido en el paquete. Colócalo contra la zona de montaje designada en la parte posterior del reTerminal E1003, donde se encuentran las tuercas integradas. Utiliza un destornillador para fijar el soporte al dispositivo apretando los tornillos en las tuercas integradas de la parte posterior del reTerminal E1003. Una vez fijado firmemente, coloca el reTerminal E1003 sobre una superficie plana donde el soporte lo mantenga en posición vertical.

:::note
El soporte proporciona un ángulo de visión fijo que no se puede ajustar. Esta posición fija está diseñada para ofrecer una visibilidad óptima en la mayoría de los escenarios de uso.
:::

**Paso 3.** (Opcional) Inserta una tarjeta microSD si planeas utilizar el dispositivo como marco de fotos digital o necesitas almacenamiento adicional.

:::note
El reTerminal E1003 admite tarjetas microSD de hasta **64 GB** en formato FAT32.  
Las tarjetas de más de 32 GB suelen estar formateadas en exFAT de forma predeterminada. Después de formatearlas en FAT32, se pueden montar y utilizar para almacenar imágenes.
:::

**Paso 4.** (Opcional) Instala los controladores USB si es necesario:

Según tu sistema operativo, es posible que debas instalar controladores USB para garantizar una comunicación adecuada con tu reTerminal E1003:

<Tabs>
<TabItem value="Windows" label="Windows" default>

- Los sistemas Windows 11 suelen incluir el controlador de forma predeterminada
- Para Windows 10 y versiones anteriores, es posible que debas descargar e instalar el controlador CH341 desde el [sitio web oficial de WCH](https://www.wch-ic.com/downloads/CH341SER_ZIP.html)

</TabItem>

<TabItem value="MacOS" label="MacOS">

Si utilizas un Mac y no has instalado manualmente el controlador CH34X anteriormente, sigue los pasos que se indican a continuación para completar la instalación:

**Paso 1. Descarga e instala el controlador**
Descarga el controlador desde la [página oficial de WCH](https://www.wch-ic.com/downloads/CH34XSER_MAC_ZIP.html) y ejecuta `CH34xVCPDriver.pkg`. 
:::tip
Si macOS bloquea la instalación, ve a **System Settings → Privacy & Security**, desplázate hasta encontrar el software de WCH bloqueado y haz clic en **Allow**.
:::
<div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/02_installer_welcome.jpg" style={{ width: '48%', height: 'auto' }} />
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/03_install_success.jpg" style={{ width: '48%', height: 'auto' }} />
</div>

**Paso 2. Habilita la extensión del controlador (crítico)**
Abre la aplicación **CH34xVCPDriver** desde Launchpad, haz clic en **Install** y, después, ve a **System Settings → General → Login Items & Extensions → Driver Extensions**. Activa **CH34xVCPDriver Extensions** en **ON** (azul).
<div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/04_driver_extension_toggle1.jpg" style={{ width: '48%', height: 'auto' }} />
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/04_driver_extension_toggle2.jpg" style={{ width: '48%', height: 'auto' }} />
</div>

**Paso 3. Conectar y verificar**
Asegúrate de que el **interruptor de alimentación del dispositivo esté encendido** y utiliza un **cable USB-C de datos** (no uno solo de carga). Abre Terminal y ejecuta:
```bash
ls /dev/tty.wch*
# Expected output: /dev/tty.wchusbserialxxx
```
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/06_check%20installation.jpg" style={{width:500, height:'auto'}}/></div>

Si ves la ruta del dispositivo en la salida, el controlador está instalado correctamente y tu reTerminal está listo para usar.

</TabItem>

<TabItem value="Linux" label="Linux">

Ubuntu 22.04 y las versiones posteriores incluyen los controladores necesarios de forma predeterminada.
En distribuciones anteriores, si no se reconoce el dispositivo, es posible que debas cargar el controlador manualmente.


</TabItem>
</Tabs>

### Encendido

**Paso 1.** Enciende el dispositivo deslizando el interruptor de alimentación a la posición de **encendido**. El interruptor se encuentra en la parte posterior de la unidad.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/235.gif" style={{width:700, height:'auto'}}/></div>

**Paso 2.** En el primer arranque, el dispositivo mostrará información del producto e instrucciones para configurar la red.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/229.png" style={{width:600, height:'auto'}}/></div><br />

**Paso 3.** El LED de estado verde se enciende durante aproximadamente 3 segundos y luego se apaga, lo que indica que el dispositivo está encendido y se está inicializando. Si no se realiza ninguna acción en 30 segundos, el dispositivo entra automáticamente en modo de suspensión para ahorrar energía.

:::tip
Por lo tanto, debemos completar los siguientes pasos de configuración de la red durante ese tiempo. Cuando el dispositivo entre en suspensión, no podrás encontrar su punto de acceso. Si esto ocurre, puedes reactivar el dispositivo pulsando el botón **Refresh** en la parte superior de la unidad.
:::

### Configuración de red

<Tabs>
<TabItem value="Network Setup via PC" label="Configuración de red mediante PC" default>

**Paso 1.** Conéctate al punto de acceso Wi-Fi del dispositivo desde tu teléfono inteligente u ordenador. El nombre del punto de acceso aparecerá en la pantalla (no se requiere contraseña). Las credenciales de red son `reTerminal E1003-{MAC Address}`.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/228.png" style={{width:400, height:'auto'}}/></div><br />

**Paso 2.** Una vez conectado, tu teléfono debería redirigirte automáticamente a la página de configuración de Wi-Fi. Si no lo hace, puedes escanear con tu teléfono el código QR que aparece en la pantalla del reTerminal E1003, o abrir un navegador manualmente y acceder a `192.168.4.1`.

Si introduces una contraseña incorrecta, simplemente vuelve a introducirla y envíala de nuevo.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/222.png" style={{width:700, height:'auto'}}/></div><br />

**Paso 3.** Selecciona tu red Wi-Fi local e introduce la contraseña; después, haz clic en "Connect".

:::note
La pantalla de tinta electrónica reTerminal E Serie solo admite redes Wi-Fi de 2,4 GHz, no de 5 GHz ni de otras bandas.
:::

**Paso 4.** Una vez establecida la conexión, el dispositivo emitirá un pitido de confirmación y mostrará una pantalla con un código de emparejamiento.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/230.png" style={{width:600, height:'auto'}}/></div>

### Conexión a la plataforma SenseCraft

**Paso 1.** Visita [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) en tu navegador web y crea una cuenta o inicia sesión.



**Paso 2.** En la barra lateral izquierda, haz clic en **Device** para acceder a la página de dispositivos y, después, haz clic en el botón **+ New Device** de la esquina superior izquierda.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/225.png" style={{width:600, height:'auto'}}/></div>

**Paso 3.** Asigna un nombre a tu dispositivo, introduce el código de emparejamiento que aparece en su pantalla y haz clic en **Create**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/8.png" style={{width:600, height:'auto'}}/></div>

**Paso 4.** Una vez emparejado, el dispositivo mostrará un mensaje que te pedirá crear tu primer panel.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/231.png" style={{width:600, height:'auto'}}/></div>

</TabItem>
<TabItem value="Network Setup via SenseCraft Seeedash App" label="Configuración de red mediante la aplicación Seeedash">

La aplicación SenseCraft Seeedash puede añadir tu reTerminal E1003 mediante Bluetooth y configurar su Wi-Fi durante el mismo proceso.

**Paso 1.** Descarga la aplicación desde la [página de la aplicación SenseCraft](https://sensecraft.seeed.cc/hmi/tools/app), o busca **Seeedash** en App Store o Google Play; después, inicia sesión con tu cuenta de SenseCraft.

**Paso 2.** En la página **Devices**, pulsa **Connect Device** → **Scan device** y selecciona tu reTerminal E1003 de la lista.

**Paso 3.** Cuando aparezca **Connected Successfully**, pulsa **Connect Wi-Fi Network**, selecciona tu red Wi-Fi de 2,4 GHz e introduce la contraseña.

Para consultar la guía completa de vinculación, Wi-Fi y uso diario, consulta [Vinculación y uso de la aplicación](#vinculación-y-uso-de-la-aplicación).

</TabItem>
</Tabs>

### Actualización del firmware

Una vez que el dispositivo se haya añadido correctamente a tu cuenta de SenseCraft, la plataforma comprobará automáticamente la versión del firmware. Si hay una versión más reciente disponible, se te pedirá que actualices.

También puedes comprobar la versión del firmware manualmente en cualquier momento:

**Paso 1.** En la página **Device**, busca tu reTerminal E1003 para ver sus detalles y anota la **versión actual del firmware**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/227.png" style={{width:350, height:'auto'}}/></div>

**Paso 2.** En la barra lateral izquierda, haz clic en **Tools** y abre la pestaña **Firmware Flasher** para ver la **última versión del firmware** disponible para este dispositivo.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/202.png" style={{width:1000, height:'auto'}}/></div>

**Paso 3.** Si la versión actual es anterior a la más reciente, sigue el proceso de 3 pasos de la página Firmware Flasher para actualizar:

1. **Selecciona tu dispositivo**: conecta el reTerminal E1003 a tu ordenador mediante el cable USB-C, asegúrate de que el interruptor de alimentación esté **encendido**, haz clic en **Select** y elige tu dispositivo de la lista.

2. **Selecciona el firmware**: elige el firmware más reciente en el menú desplegable de versiones.

3. **Flashea**: haz clic en **Flash** y espera a que finalice la actualización. Activa **Full Flash** solo si deseas restablecer el dispositivo a su estado de fábrica (se borrarán todos los datos, ajustes y diseños).

:::note

1. Actualizar el firmware garantiza un rendimiento óptimo y acceso a las funciones más recientes. La interacción táctil del reTerminal E1003 requiere el firmware **v1.1.2 o posterior**. La aplicación SenseCraft Seeedash requiere el firmware **v2.0.0 o posterior**; recomendamos actualizar al firmware más reciente para obtener la mejor experiencia.

2. No es posible flashear correctamente el firmware cuando el dispositivo está apagado o en suspensión. Si seleccionas el puerto correcto para tu dispositivo pero nunca ves el progreso del flasheo del firmware, es posible que debas reactivar el dispositivo pulsando el botón **Refresh** en la parte superior de la unidad y volver a intentarlo.

3. **Realiza un flasheo estándar** para conservar tu configuración: se mantienen la red Wi-Fi, los diseños implementados y las imágenes. **Realiza un flasheo completo para empezar de cero**: se borran todos los datos, ajustes y diseños (estado de fábrica).

:::

### Vinculación y uso de la aplicación

La **aplicación SenseCraft Seeedash** (v1.4.0) te permite añadir tu reTerminal E1003 mediante Bluetooth, conectarlo a Wi-Fi y gestionar su contenido desde tu teléfono. La aplicación es compatible con reTerminal E1001–E1004 y reTerminal Sticky. El dispositivo debe ejecutar el firmware **v2.0.0 o posterior**.

:::note
La aplicación y la plataforma web SenseCraft Seeedash utilizan la misma cuenta de SenseCraft. Los diseños creados en el espacio de trabajo web también aparecen en la aplicación.
:::

:::note
Las capturas de pantalla de la aplicación utilizan reTerminal Sticky y reTerminal E1001 como ejemplos. El proceso de vinculación y la disposición de los ajustes son iguales en todos los modelos reTerminal E1001–E1004.
:::

#### Antes de empezar

- Descarga e instala la aplicación desde la [página de la aplicación SenseCraft](https://sensecraft.seeed.cc/hmi/tools/app), o busca **Seeedash** en App Store (iOS) o Google Play (Android).
- Inicia sesión con Google, Apple, GitHub o una cuenta de correo electrónico. Acepta el acuerdo de usuario y la política de privacidad.
- Activa Bluetooth en tu teléfono y concede a la aplicación permiso para usarlo.
- Enciende el reTerminal E1003 y mantenlo cerca. El dispositivo debe ejecutar el firmware v2.0.0 o posterior.
- Ten a mano el nombre y la contraseña de tu red Wi-Fi de 2,4 GHz si deseas conectarte a ella durante la vinculación.

#### Vincula tu reTerminal E1003

**Paso 1.** En la página **Devices**, pulsa **Connect Device** y, después, selecciona **Scan device**. Si aún no se ha añadido ningún dispositivo, la página muestra **No Devices Connected**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_01_connect_device.png" style={{width:300, height:'auto'}}/></div><br />

**Paso 2.** Espera mientras aparece **Searching for devices...** y selecciona tu reTerminal E1003 de la lista. Cada entrada muestra el nombre y el número de serie del dispositivo.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_02_search_devices.png" style={{width:300, height:'auto'}}/></div><br />

**Paso 3.** La aplicación muestra **Connecting to device...** y te pide que compruebes la pantalla del dispositivo.

**Paso 4.** Cuando aparezca **Connected Successfully**, selecciona **Connect Wi-Fi Network** para configurar la conexión Wi-Fi ahora, o **Skip Wi-Fi setup** para hacerlo más tarde.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_03_connected_successfully.png" style={{width:300, height:'auto'}}/></div><br />

**Paso 5.** Selecciona tu red Wi-Fi de 2,4 GHz en la lista, introduce la contraseña y pulsa **Connect**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_04_wifi_password.png" style={{width:300, height:'auto'}}/></div><br />

**Paso 6.** Una vez conectado, el dispositivo aparece en la página **Devices** y se abre su panel.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_05_device_home_e1001.png" style={{width:300, height:'auto'}}/></div><br />

:::tip
Si eliges **Skip Wi-Fi setup**, el dispositivo permanecerá conectado por Bluetooth. Algunas funciones en la nube, como el contenido remoto y las actualizaciones de firmware, solo funcionan después de conectar el dispositivo a una red Wi-Fi.
:::

:::note
Para volver a abrir la ventana de configuración por Bluetooth, activa el dispositivo y mantén pulsadas **las teclas de página arriba y abajo al mismo tiempo**. Después, abre **Device Settings > Wi-Fi Settings** en la aplicación.
:::

#### Qué puedes hacer en la aplicación

- **Inicio del dispositivo y lista de reproducción** — consulta lo que muestra el dispositivo, añade fotos o diseños y pulsa **Apply** para enviar la lista de reproducción al dispositivo. Añadir contenido no modifica el dispositivo hasta que lo apliques.
- **Configuración del dispositivo** — cambia el nombre del dispositivo o la red Wi-Fi, establece el intervalo de actualización, silencia el zumbador, activa el ahorro de batería, actualiza el firmware, comparte el dispositivo o elimínalo de tu cuenta.
- **Compartir dispositivo** — invita a otra cuenta de SenseCraft con un código de seis dígitos.
- **Actualización de firmware** — cuando haya una nueva versión de firmware disponible, sigue las indicaciones de la aplicación. Mantén el dispositivo cerca y conectado por Bluetooth durante la actualización.
- **Web y aplicación** — los diseños creados en el espacio de trabajo web también aparecen en la aplicación. Los diseños que utilizan componentes exclusivos de la web están marcados como **Web Only**.

La página **Device Settings** reúne la información del dispositivo, las opciones para compartirlo, el ahorro de energía, la conexión Wi-Fi y las actualizaciones de firmware:

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_06_device_settings_e1001.png" style={{width:300, height:'auto'}}/></div><br />

#### Más información

Para consultar las guías completas paso a paso, visita la documentación oficial de la aplicación SenseCraft Seeedash:

- [Inicio rápido de la aplicación](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/getting_started/)
- [Lista de dispositivos y compatibilidad](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_list/)
- [Inicio del dispositivo y lista de reproducción](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_home/)
- [Fotos y diseños](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/photos_designs/)
- [Configuración del dispositivo y Wi-Fi](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_settings/)
- [Compartir dispositivo](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_share/)

## Mostrar contenido en tu reTerminal E1003

Una vez vinculado el dispositivo, puedes empezar a usarlo para mostrar lo que quieras. Recomendamos **[SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi)**, una plataforma en la nube sin código que te permite diseñar y desplegar contenido en tu reTerminal E1003 con solo unos clics.

[SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) tiene su propia wiki con tutoriales completos y documentación de sus funciones. Para consultar guías detalladas sobre la configuración de la cuenta, el flasheo de firmware, el uso avanzado del editor, el despliegue y otros temas, visita:

- **[Wiki de SenseCraft Seeedash](https://sensecraft-hmi-docs.seeed.cc/en/)**

Como este artículo es una **guía de inicio** del producto, no repetiremos aquí el mismo contenido; a continuación solo se muestra cómo visualizar algo rápidamente en tu reTerminal E1003.

### Inicio — Comienza con una plantilla de la comunidad

La forma más rápida de mostrar algo en tu pantalla es comenzar con una plantilla prediseñada. En la página **Home** de [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) encontrarás una amplia colección de plantillas aportadas por la comunidad que crece continuamente: paneles, relojes, paneles meteorológicos, murales de citas, calendarios, marcos de fotos y mucho más. Explora la galería, elige el diseño que más te guste y despliégalo en tu reTerminal E1003 con un clic.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/206.png" style={{width:1000, height:'auto'}}/></div>

### Espacio de trabajo — Gestiona y diseña tu propio contenido

En la página **Workspace** puedes gestionar todas las páginas y el contenido que se muestran en el dispositivo vinculado actualmente. Desde aquí puedes:

- Crear y organizar tus propias páginas de diseño desde cero
- Subir imágenes y organizarlas en presentaciones
- Combinar texto, widgets, formas, datos, fuentes RSS, contenido web y mucho más en un único editor de arrastrar y soltar
- Desplegar el diseño final de forma inalámbrica en tu reTerminal E1003

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/226.png" style={{width:1000, height:'auto'}}/></div>

Una vez guardado el diseño, haz clic en **Deploy to Device** y selecciona tu reTerminal E1003 vinculado; el contenido se transmitirá de forma inalámbrica al dispositivo. La pantalla de tinta electrónica se actualizará para mostrar tu diseño. La interacción táctil requiere la versión de firmware **v1.1.2 o posterior**. La aplicación SenseCraft Seeedash requiere la versión de firmware **v2.0.0 o posterior**; actualiza a la versión más reciente para disfrutar de la mejor experiencia.

Para todo lo demás, como instrucciones detalladas del editor, consejos y notas de la versión, consulta la [wiki de SenseCraft Seeedash](https://sensecraft-hmi-docs.seeed.cc/en/).

## Controles manuales del dispositivo

### Botón de actualización

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/233.png" style={{width:700, height:'auto'}}/></div>

El botón de actualización situado en la parte superior del dispositivo (verde) tiene varias funciones:

- **Pulsación breve**: actualiza manualmente la pantalla y comprueba si hay contenido nuevo en la plataforma SenseCraft. El zumbador emitirá un pitido para confirmar la acción. Este botón también se utiliza habitualmente para activar el dispositivo cuando ha entrado en reposo y no es posible actualizar el panel de inmediato.

- **Pulsación prolongada** (función futura): activará el modo de entrada de voz.

### Botones de navegación

Los dos botones blancos de página situados en la parte superior del dispositivo permiten navegar entre varias páginas si el panel contiene más de una:

- **Botón izquierdo**: ir a la página anterior

- **Botón derecho**: ir a la página siguiente

### Restablecimiento de red

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/234.png" style={{width:700, height:'auto'}}/></div>

Si necesitas conectarte a otra red Wi-Fi:

**Paso 1.** Mantén pulsados ambos botones de navegación (izquierdo y derecho) simultáneamente durante 2 segundos.

**Paso 2.** El dispositivo entrará en el modo de configuración Wi-Fi y podrás seguir de nuevo los pasos de [configuración de red](#configuración-de-red) para conectarte a una nueva red.

### Indicadores LED

- **Todos los LED apagados:**
  - No hay ningún cable USB conectado

- **LED rojo:**
  - Permanece encendido cuando el cable USB está conectado y la batería se está cargando

- **LED verde:**
  - Se enciende durante aproximadamente 3 segundos cada vez que se enciende el dispositivo y luego se apaga
  - Permanece encendido cuando el cable USB está conectado y la batería está completamente cargada


### Funcionamiento con batería

Cuando funciona con batería:

- El dispositivo entra automáticamente en modo de bajo consumo entre actualizaciones

- La duración de la batería depende de la frecuencia de actualización (normalmente, 6 meses con una carga completa y una actualización al día)

- El dispositivo muestra un icono de batería baja en la esquina superior derecha cuando el nivel de batería es inferior al 20 %

:::tip
Si quieres escribir tu propio código para leer el voltaje de la batería, obtendrás una medición más precisa si añades un retardo de 10 ms antes de la función analogRead().
:::

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/232.png" style={{width:300, height:'auto'}}/></div>


### Pines de expansión

El reTerminal E1003 cuenta con un conector de expansión de 6 pines (J2) que ofrece opciones de conectividad para añadir sensores externos, módulos u otro hardware y ampliar las funciones del dispositivo. Este conector de expansión proporciona acceso a varios pines GPIO e interfaces de comunicación del ESP32-S3, lo que lo convierte en un punto de conexión versátil para tus proyectos de bricolaje.

#### Distribución de pines del conector de expansión

El conector de expansión de 6 pines (J2) tiene la siguiente distribución:

<div class="table-center">
	<table align="center">
		<tr>
			<th>Pin (de arriba abajo)</th>
			<th>Etiqueta</th>
			<th>Pin del ESP32-S3</th>
			<th>Función</th>
			<th>Descripción</th>
		</tr>
		<tr>
			<td>1</td>
			<td>HEADER_3V3</td>
			<td>-</td>
			<td>Alimentación</td>
			<td>Alimentación de 3,3 V para dispositivos externos</td>
		</tr>
		<tr>
			<td>2</td>
			<td>GND</td>
			<td>-</td>
			<td>Tierra</td>
			<td>Referencia de tierra común</td>
		</tr>
		<tr>
			<td>3</td>
			<td>ESP_IO47</td>
			<td>GPIO47</td>
			<td>GPIO/ADC</td>
			<td>Entrada/salida de propósito general con capacidad de entrada analógica</td>
		</tr>
		<tr>
			<td>4</td>
			<td>ESP_IO6/ADC1_CH</td>
			<td>GPIO6</td>
			<td>GPIO/ADC</td>
			<td>Entrada/salida de propósito general con capacidad de entrada analógica</td>
		</tr>
		<tr>
			<td>5</td>
			<td>ESP_IO20/I2C0_SCL</td>
			<td>GPIO20</td>
			<td>GPIO/I2C SCL</td>
			<td>GPIO o señal de reloj I2C</td>
		</tr>
		<tr>
			<td>6</td>
			<td>ESP_IO19/I2C0_SDA</td>
			<td>GPIO19</td>
			<td>GPIO/I2C SDA</td>
			<td>GPIO o señal de datos I2C</td>
		</tr>
	</table>
</div>

## Solución de problemas

### P1: El dispositivo no se enciende

- Asegúrate de que el interruptor de alimentación esté en la posición de encendido
- Conecta el cable USB-C para cargar el dispositivo
- Comprueba si el LED rojo permanece encendido (lo que indica que se está cargando)
- Si utilizas la batería, asegúrate de que esté correctamente conectada y cargada

### P2: No se puede conectar a la red Wi-Fi

- Comprueba que estás introduciendo la contraseña Wi-Fi correcta
- Asegúrate de que tu red Wi-Fi funciona
- Comprueba si tu router Wi-Fi admite redes de 2,4 GHz (las de 5 GHz no son compatibles)
- Prueba a colocar el dispositivo más cerca del router Wi-Fi

### P3: La pantalla no se actualiza

- Pulsa el botón de actualización para iniciar una actualización manualmente
- Comprueba que el dispositivo esté conectado a Wi-Fi (sin el icono de desconexión en la esquina)
- Comprueba tu cuenta de SenseCraft para asegurarte de que el panel esté desplegado correctamente
- Si el problema persiste, intenta reiniciar el dispositivo
- Si el dispositivo sigue sin responder después de reiniciarlo, vuelve a flashear el firmware correspondiente en la plataforma [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) y comprueba si se restablece la actualización normal

### P4: Se perdió la conexión de red

- El dispositivo intentará volver a conectarse automáticamente a las redes conocidas
- Cuando se vuelva a conectar, desaparecerá el icono de desconexión de Wi-Fi
- Si no puede volver a conectarse, sigue el procedimiento de restablecimiento de red descrito anteriormente

### P5: No se encuentra el puerto serie (COM) en macOS

Si tu Mac no reconoce el reTerminal a través de USB, sigue esta guía breve para instalar el controlador CH340/CH340K:

**Paso 1. Descarga e instala el controlador**
Descarga el controlador desde la [página oficial de WCH](https://www.wch-ic.com/downloads/CH34XSER_MAC_ZIP.html) y ejecuta `CH34xVCPDriver.pkg`. 
:::tip
Si macOS bloquea la instalación, ve a **System Settings → Privacy & Security**, desplázate hasta encontrar el software de WCH bloqueado y haz clic en **Allow**.
:::
<div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/02_installer_welcome.jpg" style={{ width: '48%', height: 'auto' }} />
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/03_install_success.jpg" style={{ width: '48%', height: 'auto' }} />
</div>

**Paso 2. Activa la extensión del controlador (crítico)**
Abre la aplicación **CH34xVCPDriver** desde Launchpad, haz clic en **Install** y luego ve a **System Settings → General → Login Items & Extensions → Driver Extensions**. Activa **CH34xVCPDriver Extensions** en **ON** (azul).
<div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/04_driver_extension_toggle1.jpg" style={{ width: '48%', height: 'auto' }} />
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/04_driver_extension_toggle2.jpg" style={{ width: '48%', height: 'auto' }} />
</div>

**Paso 3. Conecta y verifica**
Asegúrate de que el **interruptor de alimentación del dispositivo esté encendido** y utiliza un **cable USB-C de datos** (no uno solo de carga). Abre Terminal y ejecuta:
```bash
ls /dev/tty.wch*
# Expected output: /dev/tty.wchusbserialxxx
```
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/06_check%20installation.jpg" style={{width:500, height:'auto'}}/></div>

Si ves la ruta del dispositivo en la salida, el controlador está instalado correctamente y tu reTerminal está listo para usar.

## Recursos

- [Esquema del reTerminal E1003 (PDF)](https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1003/202004522_reTerminal_E1003_V1.0_SCH_251231.pdf)
- [Modelo 3D de la carcasa del reTerminal E1003 (STP)](https://files.seeedstudio.com/wiki/reterminal_e10xx/res/reTerminal_E1003_3D.stp)

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diferentes tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
