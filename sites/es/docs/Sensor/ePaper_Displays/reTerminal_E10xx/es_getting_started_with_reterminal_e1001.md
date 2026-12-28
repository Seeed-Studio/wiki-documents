---
description: "Terminal ePaper monocromático reTerminal E1001 de 7,5 pulgadas y 800x480, equipado con ESP32-S3 (8 MB de OPI PSRAM), batería de 2000 mAh, sensor SHT4x, zumbador, micrófono, microSD y compatibilidad con Seeedash/ESPHome/Arduino."
title: Primeros pasos con reTerminal E1001
image: https://files.seeedstudio.com/wiki/reterminal_e10xx/img/132.webp
slug: /getting_started_with_reterminal_e1001
sidebar_position: 2
sku: 100073581
last_update:
  date: 09/10/2026
  author: Luki
createdAt: '2025-07-25'
updatedAt: '2026-12-11'
url: https://wiki.seeedstudio.com/es/getting_started_with_reterminal_e1001/
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Primeros pasos con reTerminal E1001

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/132.jpg" style={{width:800, height:'auto'}}/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/reTerminal-E1001-p-6534.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
    </a>
</div><br />

:::tip Prueba las demostraciones sin configurar un entorno de desarrollo
Si quieres obtener una vista previa rápida de los resultados de los proyectos o probar el firmware de demostración básico antes de configurar un entorno de desarrollo, abre el **[centro de firmware de reTerminal E Serie](https://seeed-projects.github.io/OSHW-reTerminal-Series-E-D/)**. Puedes elegir un dispositivo reTerminal E Serie compatible y flashear el firmware de demostración directamente desde un navegador.

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://seeed-projects.github.io/OSHW-reTerminal-Series-E-D/" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Flasheador de firmware 🖱️</font></span></strong>
    </a>
</div><br />
:::

:::caution Consejos para actualizar el firmware
Te recomendamos **[completar la actualización del firmware de tu producto](#preliminar)** en cuanto lo recibas para disfrutar de la mejor experiencia.
:::

## Introducción

reTerminal E1001 es una pantalla de tinta electrónica monocromática de código abierto de 7,5 pulgadas con una excepcional autonomía de batería de 3 meses. Equipada con ESP32-S3, es compatible de forma nativa con nuestra plataforma de interfaz sin código SenseCraft Seeedash para crear paneles fácilmente, y también es compatible con Home Assistant, el panel de tinta electrónica TRMNL, Arduino y ESP-IDF para desarrollos adicionales. Ya sea para visualizar paneles de hogares inteligentes, pantallas de oficina o proyectos educativos, este dispositivo Seeedash listo para usar ofrece imágenes atractivas y una personalización flexible en un elegante conjunto.

### Características

- **Atractiva pantalla de tinta electrónica lista para usar**
- **Consumo ultrabajo con 3 meses de autonomía**
- **Diseño e implementación de interfaces sin código con SenseCraft Seeedash**
- **Compatible con plataformas de software populares**
- **Personalización flexible de hardware y software**

## Especificaciones

<div class="table-center">
	<table align="center">
		<tr>
			<th align="center">Elemento</th>
			<th align="center">Descripción</th>
		</tr>
		<tr>
			<td align="center"><strong>Nombre del producto</strong></td>
			<td align="center">reTerminal E1001</td>
		</tr>
		<tr>
			<td align="center"><strong>Procesador</strong></td>
			<td align="center">ESP32-S3 con 8 MB de PSRAM</td>
		</tr>
		<tr>
			<td align="center"><strong>Almacenamiento</strong></td>
			<td align="center">32 MB de memoria flash, compatible con tarjetas Micro SD</td>
		</tr>
		<tr>
			<td align="center"><strong>Pantalla</strong></td>
			<td align="center">Monocromática de 7,5"</td>
		</tr>
		<tr>
			<td align="center"><strong>Resolución</strong></td>
			<td align="center">800 x 480 píxeles</td>
		</tr>
		<tr>
			<td align="center"><strong>Tarjeta Micro SD</strong></td>
			<td align="center">Compatible con tarjetas SD de hasta 32 GB, formato FAT32</td>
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
			<td align="center"><strong>Zumbador</strong></td>
			<td align="center">Zumbador para alertas sonoras</td>
		</tr>
		<tr>
			<td align="center"><strong>Batería</strong></td>
			<td align="center">2000 mAh</td>
		</tr>
		<tr>
			<td align="center"><strong>Entrada de alimentación</strong></td>
			<td align="center">USB-C 5 V/1 A</td>
		</tr>
		<tr>
			<td align="center"><strong>Temperatura de funcionamiento</strong></td>
			<td align="center">0-40 °C</td>
		</tr>
		<tr>
			<td align="center"><strong>Dimensiones</strong></td>
			<td align="center">176 mm x 120 mm x 53 mm (con soporte) / 17 mm (sin soporte)</td>
		</tr>
	</table>
</div>

## Descripción general del hardware

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/150.png" style={{width:1000, height:'auto'}}/></div><br />

El hardware de reTerminal E1001 incluye:

1. **Pantalla de tinta electrónica de 7,5 pulgadas**: pantalla monocromática con resolución de 800×480
2. **Botones**: situados en la parte superior del dispositivo para usar la pantalla manualmente
3. **Micrófono**
4. **Ranura para tarjeta MicroSD**: para ampliar el almacenamiento
5. **Interruptor de alimentación**: situado en la parte posterior para encender y apagar el dispositivo
6. **LED de estado**: indicador de usuario (verde)
7. **LED de alimentación**: indicador de carga (rojo)
8. **Puerto USB-C**: para cargar y actualizar el firmware
9. **Puerto de expansión**: conector de expansión de 8 pines que proporciona conexiones VDD, GND, UART, I2C y GPIO
10. **Insertos de montaje del soporte**: tuercas integradas (orificios para tornillos) en la parte inferior trasera del dispositivo para fijar el soporte impreso en 3D

## Primeros pasos

### Preliminar

**Paso 1.** Desembala tu reTerminal E1001 y comprueba que se incluyan todos los componentes:

- Dispositivo reTerminal E1001
- Cable de carga y datos
- Guía de inicio rápido
- Destornillador largo
- Tornillos
- Soporte impreso en 3D

**Paso 2.** (Opcional) Instala el soporte impreso en 3D para colocar el dispositivo en posición vertical:

Localiza el soporte impreso en 3D incluido en el paquete. Coloca el soporte contra la zona de montaje designada en la parte inferior trasera del reTerminal E1001, donde se encuentran las tuercas integradas. Utiliza un destornillador largo para fijar el soporte al dispositivo, apretando los tornillos en las tuercas integradas de la parte posterior del reTerminal E1001. Una vez fijado firmemente, coloca el reTerminal E1001 sobre una superficie plana donde el soporte lo mantenga en posición vertical.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/139.jpg" style={{width:600, height:'auto'}}/></div>

::::note
El soporte proporciona un ángulo de visión fijo y no se puede ajustar. Esta posición fija está diseñada para ofrecer una visibilidad óptima en la mayoría de los escenarios de uso.
::::

**Paso 3.** (Opcional) Inserta una tarjeta microSD si planeas usar el dispositivo como marco de fotos digital o necesitas almacenamiento adicional.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/133.jpg" style={{width:700, height:'auto'}}/></div>

:::note
La pantalla de tinta electrónica reTerminal E Serie solo admite tarjetas MicroSD de hasta 32 GB en formato FAT32.  
La tarjeta SD de 32 GB viene formateada en exFAT de forma predeterminada. Después de formatearla en FAT32, se puede montar correctamente y utilizar para almacenar imágenes.
:::

**Paso 4.** (Opcional) Instala los controladores USB si es necesario:

Según tu sistema operativo, es posible que debas instalar controladores USB para garantizar una comunicación adecuada con tu reTerminal E1001:

<Tabs>
<TabItem value="Windows" label="Windows" default>

- Los sistemas Windows 11 suelen incluir el controlador de forma predeterminada
- Para Windows 10 y versiones anteriores, es posible que debas descargar e instalar el controlador CH341 desde el [sitio web oficial de WCH](https://www.wch-ic.com/downloads/CH341SER_ZIP.html)

</TabItem>

<TabItem value="MacOS" label="MacOS">

Descarga e instala el controlador CH34X desde el [sitio web oficial de WCH](https://www.wch-ic.com/downloads/CH34XSER_MAC_ZIP.html)

</TabItem>

<TabItem value="Linux" label="Linux">

La mayoría de las distribuciones modernas de Linux incluyen los controladores necesarios de forma predeterminada

</TabItem>
</Tabs>

### Encendido

**Paso 1.** Enciende el dispositivo deslizando el interruptor de alimentación a la posición de **ENCENDIDO**. El interruptor de alimentación se encuentra en la parte posterior de la unidad.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/135.gif" style={{width:700, height:'auto'}}/></div>

**Paso 2.** En el primer arranque, el dispositivo mostrará información del producto e instrucciones para configurar la red.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/1.png" style={{width:600, height:'auto'}}/></div><br />

**Paso 3.** El LED verde de usuario se encenderá durante aproximadamente 30 segundos, lo que indica que el dispositivo está encendido y se está inicializando. Tras 30 segundos sin actividad, el dispositivo entrará automáticamente en modo de suspensión para ahorrar energía y el LED se apagará.

:::tip
Por lo tanto, debemos completar los siguientes pasos de configuración de la red durante ese tiempo. Cuando el dispositivo entre en suspensión, no podrás encontrar su punto de acceso. Si esto ocurre, puedes activar el dispositivo pulsando una vez el botón verde de activación.
:::

### Configuración de red

<Tabs>
<TabItem value="Network Setup via PC" label="Configuración de red mediante PC" default>

**Paso 1.** Conéctate al punto de acceso Wi-Fi del dispositivo desde tu teléfono inteligente u ordenador. El nombre del punto de acceso aparecerá en la pantalla (no se requiere contraseña). Las credenciales de red son `reTerminal E1001-{MAC Adress}`.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/5.png" style={{width:400, height:'auto'}}/></div><br />

**Paso 2.** Una vez conectado, tu teléfono debería redirigirte automáticamente a la página de configuración de Wi-Fi. Si no es así, abre un navegador y accede a `192.168.4.1`.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/6.png" style={{width:700, height:'auto'}}/></div><br />

**Paso 3.** Selecciona tu red Wi-Fi local e introduce la contraseña; después, haz clic en "Connect".

:::note
La pantalla de tinta electrónica reTerminal E Serie solo admite redes Wi-Fi de 2,4 GHz, no de 5 GHz ni de otras bandas.
:::

**Paso 4.** Una vez establecida la conexión, el dispositivo emitirá un pitido de confirmación y mostrará una pantalla con un código de emparejamiento.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/136.png" style={{width:600, height:'auto'}}/></div>

### Conexión a la plataforma SenseCraft

**Paso 1.** Visita [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) en tu navegador web y crea una cuenta o inicia sesión.

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://sensecraft.seeed.cc/hmi" target="_blank" rel="noopener noreferrer">
            <strong><span><font color={'FFFFFF'} size={"4"}> SenseCraft Seeedash 🖱️</font></span></strong>
    </a>
</div><br />

**Paso 2.** En la barra lateral izquierda, haz clic en **Device** para acceder a la página del dispositivo y, a continuación, haz clic en el botón **+ New Device** de la esquina superior izquierda.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/200.png" style={{width:600, height:'auto'}}/></div>

**Paso 3.** Asigna un nombre al dispositivo, introduce el código de emparejamiento que aparece en su pantalla y haz clic en **Create**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/8.png" style={{width:600, height:'auto'}}/></div>

**Paso 4.** Una vez emparejado, el dispositivo mostrará un mensaje que te pedirá crear tu primer panel.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/3.png" style={{width:600, height:'auto'}}/></div>

</TabItem>
<TabItem value="Network Setup via SenseCraft Seeedash App" label="Configuración de red mediante la aplicación Seeedash">

La aplicación SenseCraft Seeedash puede añadir tu reTerminal E1001 mediante Bluetooth y configurar su Wi-Fi durante el mismo proceso.

**Paso 1.** Descarga la aplicación desde la [página de la aplicación SenseCraft](https://sensecraft.seeed.cc/hmi/tools/app), o busca **Seeedash** en App Store o Google Play y, a continuación, inicia sesión con tu cuenta de SenseCraft.

**Paso 2.** En la página **Devices**, pulsa **Connect Device** → **Scan device** y selecciona tu reTerminal E1001 de la lista.

**Paso 3.** Cuando aparezca **Connected Successfully**, pulsa **Connect Wi-Fi Network**, selecciona tu red Wi-Fi de 2,4 GHz e introduce la contraseña.

Para consultar la guía completa de vinculación, Wi-Fi y uso diario, consulta [Vinculación y uso de la aplicación](#vinculación-y-uso-de-la-aplicación).

</TabItem>
</Tabs>

### Actualización del firmware

Una vez que el dispositivo se haya añadido correctamente a tu cuenta de SenseCraft, la plataforma comprobará automáticamente la versión del firmware. Si hay una versión más reciente disponible, se te pedirá que actualices.

También puedes comprobar manualmente la versión del firmware en cualquier momento:

**Paso 1.** En la página **Device**, busca tu reTerminal E1001 para ver sus detalles y anota la **versión actual del firmware**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/201.png" style={{width:350, height:'auto'}}/></div>

**Paso 2.** En la barra lateral izquierda, haz clic en **Tools** y abre la pestaña **Firmware Flasher** para ver la **última versión del firmware** disponible para este dispositivo.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/202.png" style={{width:1000, height:'auto'}}/></div>

**Paso 3.** Si la versión actual es anterior a la más reciente, sigue el proceso de tres pasos de la página Firmware Flasher para actualizar:

1. **Selecciona tu dispositivo** — conecta el reTerminal E1001 al ordenador mediante el cable USB-C, asegúrate de que el interruptor de alimentación esté **encendido**, haz clic en **Select** y elige tu dispositivo de la lista.

2. **Selecciona el firmware** — elige el firmware más reciente en el menú desplegable de versiones.

3. **Flashea** — haz clic en **Flash** y espera a que finalice la actualización. Activa **Full Flash** solo si deseas restablecer el dispositivo a su estado de fábrica (se borrarán todos los datos, ajustes y diseños).

:::note

1. Actualizar el firmware garantiza un rendimiento óptimo y acceso a las funciones más recientes.

2. No es posible flashear correctamente el firmware cuando el dispositivo está apagado o en suspensión. Si seleccionas el puerto correcto para tu dispositivo pero no ves el progreso del flasheo del firmware, es posible que debas activar el dispositivo pulsando el botón verde de la parte superior y volver a intentarlo.

3. **Realiza un flasheo estándar** para conservar tu configuración: se mantienen la conexión Wi-Fi, los diseños desplegados y las imágenes. **Realiza un flasheo completo para empezar de cero**: se borran todos los datos, ajustes y diseños (estado de fábrica).

:::

### Vinculación y uso de la aplicación

La **aplicación SenseCraft Seeedash** (v1.4.0) te permite añadir tu reTerminal E1001 mediante Bluetooth, conectarlo a Wi-Fi y gestionar su contenido desde el teléfono. La aplicación es compatible con reTerminal E1001–E1004 y reTerminal Sticky. El dispositivo debe ejecutar el firmware **v2.0.0 o posterior**.

:::note
La aplicación y la plataforma web SenseCraft Seeedash utilizan la misma cuenta de SenseCraft. Los diseños creados en el espacio de trabajo web también aparecen en la aplicación.
:::

:::note
Las capturas de pantalla de la aplicación utilizan reTerminal Sticky y reTerminal E1001 como ejemplos. El proceso de vinculación y la disposición de los ajustes son iguales en los modelos reTerminal E1001–E1004.
:::

#### Antes de empezar

- Descarga e instala la aplicación desde la [página de la aplicación SenseCraft](https://sensecraft.seeed.cc/hmi/tools/app), o busca **Seeedash** en App Store (iOS) o Google Play (Android).
- Inicia sesión con Google, Apple, GitHub o una cuenta de correo electrónico. Acepta el acuerdo de usuario y la política de privacidad.
- Activa Bluetooth en tu teléfono y concede a la aplicación el permiso para usarlo.
- Enciende el reTerminal E1001 y mantenlo cerca. El dispositivo debe ejecutar el firmware v2.0.0 o posterior.
- Ten a mano el nombre y la contraseña de tu red Wi-Fi de 2,4 GHz si deseas conectarte a ella durante la vinculación.

#### Vincula tu reTerminal E1001

**Paso 1.** En la página **Devices**, pulsa **Connect Device** y, a continuación, selecciona **Scan device**. Si aún no se ha añadido ningún dispositivo, la página muestra **No Devices Connected**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_01_connect_device.png" style={{width:300, height:'auto'}}/></div><br />

**Paso 2.** Espera mientras aparece **Searching for devices...** y selecciona tu reTerminal E1001 de la lista. Cada entrada muestra el nombre del dispositivo y su número de serie.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_02_search_devices.png" style={{width:300, height:'auto'}}/></div><br />

**Paso 3.** La aplicación muestra **Connecting to device...** y te pide que compruebes la pantalla del dispositivo.

**Paso 4.** Cuando aparezca **Connected Successfully**, selecciona **Connect Wi-Fi Network** para configurar Wi-Fi ahora o **Skip Wi-Fi setup** para hacerlo más tarde.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_03_connected_successfully.png" style={{width:300, height:'auto'}}/></div><br />

**Paso 5.** Selecciona tu red Wi-Fi de 2,4 GHz de la lista, introduce la contraseña y pulsa **Connect**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_04_wifi_password.png" style={{width:300, height:'auto'}}/></div><br />

**Paso 6.** Una vez conectado, el dispositivo aparece en la página **Devices** y se abre su panel.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_05_device_home_e1001.png" style={{width:300, height:'auto'}}/></div><br />

:::tip
Si seleccionas **Skip Wi-Fi setup**, el dispositivo permanecerá conectado mediante Bluetooth. Algunas funciones en la nube, como el contenido remoto y las actualizaciones de firmware, solo funcionan después de conectar el dispositivo a Wi-Fi.
:::

:::note
Para volver a abrir la ventana de configuración de Bluetooth, activa el dispositivo y mantén pulsadas **las teclas de página arriba y abajo al mismo tiempo**. A continuación, abre **Device Settings > Wi-Fi Settings** en la aplicación.
:::

#### Qué puedes hacer en la aplicación

- **Inicio del dispositivo y lista de reproducción** — consulta lo que muestra el dispositivo, añade fotos o diseños y pulsa **Apply** para enviar la lista de reproducción al dispositivo. Añadir contenido no modifica el dispositivo hasta que lo apliques.
- **Ajustes del dispositivo** — cambia el nombre del dispositivo o la red Wi-Fi, establece el intervalo de actualización, silencia el zumbador, activa el ahorro de batería, actualiza el firmware, comparte el dispositivo o elimínalo de tu cuenta.
- **Uso compartido del dispositivo** — invita a otra cuenta de SenseCraft con un código de seis dígitos.
- **Actualización del firmware** — cuando haya una nueva versión del firmware disponible, sigue las indicaciones de la aplicación. Mantén el dispositivo cerca y conectado mediante Bluetooth durante la actualización.
- **Web y aplicación** — los diseños creados en el espacio de trabajo web también aparecen en la aplicación. Los diseños que utilizan componentes exclusivos de la web están marcados como **Web Only**.

La página **Device Settings** reúne la información del dispositivo, el uso compartido, el ahorro de energía, Wi-Fi y las actualizaciones de firmware:

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_06_device_settings_e1001.png" style={{width:300, height:'auto'}}/></div><br />

#### Más información

Para consultar las guías completas paso a paso, visita la documentación oficial de la aplicación SenseCraft Seeedash:

- [Inicio rápido de la aplicación](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/getting_started/)
- [Lista de dispositivos y compatibilidad](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_list/)
- [Inicio del dispositivo y lista de reproducción](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_home/)
- [Fotos y diseños](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/photos_designs/)
- [Ajustes del dispositivo y Wi-Fi](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_settings/)
- [Uso compartido del dispositivo](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_share/)

## Muestra contenido en tu reTerminal E1001

Una vez emparejado el dispositivo, puedes empezar a usarlo para mostrar lo que quieras. Recomendamos **SenseCraft Seeedash**, una plataforma en la nube sin código que te permite diseñar y desplegar contenido en tu reTerminal E1001 con solo unos clics.

SenseCraft Seeedash tiene su propia wiki con tutoriales completos y documentación de sus funciones. Para consultar guías detalladas (configuración de la cuenta, flasheo del firmware, uso avanzado del editor, despliegue, etc.), visita:

- **[Wiki de SenseCraft Seeedash](https://sensecraft-hmi-docs.seeed.cc/en/)**

Dado que este artículo es una **guía de inicio** del producto, no repetiremos aquí el mismo contenido: a continuación solo se muestra cómo visualizar algo rápidamente en tu reTerminal E1001.

### Inicio — Comienza con una plantilla de la comunidad

La forma más rápida de mostrar algo en la pantalla es empezar con una plantilla prediseñada. En la página **Home** de SenseCraft Seeedash encontrarás una amplia colección de plantillas aportadas por la comunidad que crece continuamente: paneles, relojes, paneles meteorológicos, murales de citas, calendarios, marcos de fotos y mucho más. Explora la galería, elige el diseño que más te guste y desplégalo en tu reTerminal E1001 con un solo clic.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/206.png" style={{width:1000, height:'auto'}}/></div>

### Workspace: gestiona y diseña tu propio contenido

La página **Workspace** es donde gestionas todas las páginas y el contenido que se muestran en el dispositivo vinculado actualmente. Desde aquí puedes:

- Crear y organizar tus propias páginas de diseño desde cero
- Subir imágenes y organizarlas en presentaciones
- Combinar texto, widgets, formas, datos, fuentes RSS, contenido web y mucho más en un único editor de arrastrar y soltar
- Desplegar el diseño final de forma inalámbrica en tu reTerminal E1001

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/205.png" style={{width:1000, height:'auto'}}/></div>

Una vez guardado el diseño, haz clic en **Deploy to Device**, selecciona tu reTerminal E1001 emparejado y el contenido se transmitirá de forma inalámbrica al dispositivo. La pantalla de tinta electrónica se actualizará para mostrar tu diseño y, si has creado varias páginas, podrás usar los botones de navegación izquierdo y derecho del dispositivo para cambiar entre ellas.

Para todo lo demás, incluidas las instrucciones detalladas del editor, los consejos y las notas de la versión, consulta la [wiki de SenseCraft Seeedash](https://sensecraft-hmi-docs.seeed.cc/en/).

## Uso del dispositivo

### Botón de actualización

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/137.jpg" style={{width:700, height:'auto'}}/></div>

El botón de actualización situado en la parte superior del dispositivo cumple varias funciones:

- **Pulsación breve**: Actualiza manualmente la pantalla y comprueba si hay contenido nuevo en la plataforma SenseCraft. El zumbador emitirá un pitido para confirmar la acción. Este botón también se utiliza habitualmente para activar el dispositivo. Puedes usarlo cuando el dispositivo haya entrado en reposo y un comando de actualización del panel no esté disponible de inmediato para el dispositivo.

- **Pulsación prolongada** (función futura): Activará el modo de entrada de voz.

### Botones de navegación

Los botones izquierdo y derecho permiten navegar entre varias páginas si el panel contiene más de una:

- **Botón izquierdo**: Ir a la página anterior

- **Botón derecho**: Ir a la página siguiente

### Restablecimiento de la red

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/138.jpg" style={{width:700, height:'auto'}}/></div>

Si necesitas conectarte a otra red Wi-Fi:

**Paso 1.** Mantén pulsados ambos botones de navegación (izquierdo y derecho) simultáneamente durante 2 segundos.

**Paso 2.** El dispositivo entrará en modo de configuración Wi-Fi y podrás seguir de nuevo los pasos de [Configuración de red](#configuración-de-red) para conectarte a una nueva red.

### Indicadores LED

- **LED rojo**:
  - Apagado: Completamente cargado o sin cargar
  - Siempre encendido: Cargando

- **LED verde**:
  - Encendido durante 30 segundos al arrancar: El dispositivo se está encendiendo

### Funcionamiento con batería

Cuando funciona con batería:

- El dispositivo entrará automáticamente en modo de bajo consumo entre actualizaciones

- La duración de la batería depende de la frecuencia de actualización (normalmente 3 meses con una carga completa y la configuración predeterminada)

- El dispositivo mostrará un icono de batería baja en la esquina superior derecha cuando el nivel de batería sea inferior al 20 %

:::tip
Si quieres escribir tu propio código para leer el voltaje de la batería, añadir un retardo de 10 ms antes de la función analogRead() proporcionará una lectura más precisa.
:::

### Pines de expansión

El reTerminal E1001 cuenta con un conector de expansión de 8 pines (J2) que permite añadir sensores externos, módulos u otro hardware para ampliar las funciones del dispositivo. Este conector de expansión proporciona acceso a varios pines GPIO e interfaces de comunicación del ESP32-S3, lo que lo convierte en un punto de conexión versátil para tus proyectos de bricolaje.

#### Distribución de pines del conector de expansión

El conector de expansión de 8 pines (J2) tiene la siguiente distribución:

:::note
Al mirar el dispositivo desde atrás con el botón superior orientado hacia arriba, los pines del conector de expansión se numeran de abajo hacia arriba, comenzando por el pin 1 en la parte inferior y terminando con el pin 8 en la parte superior.
:::

<div class="table-center">
 <table align="center">
  <tr>
   <th>Pin (de abajo hacia arriba)</th>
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
   <td>ESP_IO46</td>
   <td>GPIO46</td>
   <td>GPIO</td>
   <td>Entrada/salida de propósito general con capacidad de entrada analógica</td>
  </tr>
  <tr>
   <td>4</td>
   <td>ESP_IO2/ADC1_CH4</td>
   <td>GPIO2</td>
   <td>GPIO/ADC</td>
   <td>Entrada/salida de propósito general con capacidad de entrada analógica (canal 4 de ADC1)</td>
  </tr>
  <tr>
   <td>5</td>
   <td>ESP_IO17/TX1</td>
   <td>GPIO17</td>
   <td>GPIO/UART TX</td>
   <td>Señal GPIO o de transmisión UART (TX)</td>
  </tr>
  <tr>
   <td>6</td>
   <td>ESP_IO18/RX1</td>
   <td>GPIO18</td>
   <td>GPIO/UART RX</td>
   <td>Señal GPIO o de recepción UART (RX)</td>
  </tr>
  <tr>
   <td>7</td>
   <td>ESP_IO20/I2C0_SCL</td>
   <td>GPIO20</td>
   <td>GPIO/I2C SCL</td>
   <td>Señal GPIO o de reloj I2C</td>
  </tr>
  <tr>
   <td>8</td>
   <td>ESP_IO19/I2C0_SDA</td>
   <td>GPIO19</td>
   <td>GPIO/I2C SDA</td>
   <td>Señal GPIO o de datos I2C</td>
  </tr>
 </table>
</div>

<!-- ## Colocación del dispositivo -->
<!--

El reTerminal E1001 incluye un soporte impreso en 3D que permite colocar el dispositivo en posición vertical para una visualización óptima:

**Paso 1.** Localiza el soporte impreso en 3D incluido en el paquete.

**Paso 2.** Coloca el soporte contra la zona de montaje designada en la parte inferior trasera del reTerminal E1001, donde se encuentran las tuercas integradas.

**Paso 3.** Utiliza un destornillador largo para fijar el soporte al dispositivo, apretando los tornillos en las tuercas integradas de la parte trasera del reTerminal E1001.

**Paso 4.** Una vez fijado firmemente, coloca el reTerminal E1001 sobre una superficie plana donde el soporte lo mantenga en posición vertical.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/139.jpg" style={{width:600, height:'auto'}}/></div>

:::note
El soporte proporciona un ángulo de visión fijo que no se puede ajustar. Esta posición fija está diseñada para ofrecer una visibilidad óptima en la mayoría de los escenarios de uso.

El soporte permite colocar el dispositivo en escritorios, encimeras o estanterías, por lo que resulta ideal para usarlo como pantalla informativa, panel de control o marco de fotos digital en diversos entornos.
:::

-->

## Solución de problemas

### P1: El dispositivo no se enciende

- Asegúrate de que el interruptor de alimentación esté en la posición de encendido
- Conecta el cable USB-C para cargar el dispositivo
- Comprueba si el LED rojo está siempre encendido (lo que indica que se está cargando)
- Si utilizas la batería, asegúrate de que esté correctamente conectada y cargada

### P2: No se puede conectar a Wi-Fi

- Comprueba que estás introduciendo la contraseña Wi-Fi correcta
- Asegúrate de que tu red Wi-Fi funcione
- Comprueba si tu router Wi-Fi admite redes de 2,4 GHz (las de 5 GHz no son compatibles)
- Prueba a colocar el dispositivo más cerca del router Wi-Fi

### P3: La pantalla no se actualiza

- Pulsa el botón de actualización para iniciar una actualización manualmente
- Comprueba que el dispositivo esté conectado a Wi-Fi (sin icono de desconexión en la esquina)
- Comprueba tu cuenta de SenseCraft para asegurarte de que el panel esté desplegado correctamente
- Si el problema persiste, prueba a reiniciar el dispositivo
- Si el dispositivo sigue sin responder después de reiniciarlo, vuelve a flashear el firmware correspondiente en la plataforma SenseCraft Seeedash y comprueba si el dispositivo puede actualizarse con normalidad

### P4: Se ha perdido la conexión de red

- El dispositivo intentará volver a conectarse automáticamente a las redes conocidas
- Cuando se vuelva a conectar, el icono de desconexión Wi-Fi desaparecerá
- Si no puede volver a conectarse, sigue el procedimiento de restablecimiento de red descrito anteriormente

### P5: No se encuentra el puerto serie (COM) en macOS

Si tu Mac no reconoce el reTerminal a través de USB, sigue esta breve guía para instalar el controlador CH340/CH340K:

**Paso 1. Descarga e instala el controlador**
Descarga el controlador desde la [página oficial de WCH](https://www.wch-ic.com/downloads/CH34XSER_MAC_ZIP.html) y ejecuta `CH34xVCPDriver.pkg`. 
:::tip
Si macOS bloquea la instalación, ve a **System Settings → Privacy & Security**, desplázate hasta encontrar el software de WCH bloqueado y haz clic en **Allow**.
:::
<div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/02_installer_welcome.jpg" style={{ width: '48%', height: 'auto' }} />
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/03_install_success.jpg" style={{ width: '48%', height: 'auto' }} />
</div>

**Paso 2. Activa la extensión del controlador (fundamental)**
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

### P6: El dispositivo no se carga

Si el dispositivo no se carga, prueba a sustituir el cargador por un adaptador de corriente que no sea de la marca Apple.

## Recursos

- [Esquema de reTerminal E1001 (PDF)](https://files.seeedstudio.com/wiki/reterminal_e10xx/res/202004307_reTerminal_E1001_V1_2_SCH_251120.pdf)
- [Hoja de datos de ESP32-S3](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/esp32-s3_datasheet.pdf)
- [Documentación de la plataforma SenseCraft Seeedash](https://wiki.seeedstudio.com/es/sensecraft_hmi_overview)
- [Modelo 3D de la carcasa de reTerminal E1001 (STP)](https://files.seeedstudio.com/wiki/reterminal_e10xx/res/reTerminal_E1001_E1002_3D.stp)
<!-- - [Repositorio de GitHub](/es/getting_started_with_reterminal_e1001) -->

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintas formas de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
