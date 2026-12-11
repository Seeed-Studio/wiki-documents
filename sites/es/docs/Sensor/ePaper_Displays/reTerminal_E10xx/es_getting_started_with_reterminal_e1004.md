---
description: reTerminal E1004 es una pantalla ePaper a todo color de código abierto de 13,3 pulgadas, basada en ESP32-S3, con tecnología E Ink® Spectra™ 6 y compatibilidad con SenseCraft Seeedash.
title: Primeros pasos con reTerminal E1004
sidebar_position: 5
keywords:
  - reTerminal E1004
  - Pantalla ePaper
  - ESP32-S3
  - SenseCraft Seeedash
  - E Ink Spectra 6
  - Panel de control para el hogar inteligente
image: https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1004/mainpic2.jpeg
slug: /getting_started_with_reterminal_e1004
sku: 100064156
last_update:
  date: 09/10/2026
  author: Luki
createdAt: '2026-01-29'
updatedAt: '2026-09-10'
url: https://wiki.seeedstudio.com/es/getting_started_with_reterminal_e1004/
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Primeros pasos con reTerminal E1004

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1004/mainpic2.jpeg" style={{width:800, height:'auto'}}/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/reTerminal-E1004-p-6692.html" target="_blank" rel="noopener noreferrer">
            <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
    </a>
</div>

:::tip Prueba demostraciones sin configurar un entorno de desarrollo
Si quieres obtener una vista previa rápida de los resultados de los proyectos o probar el firmware de demostración básico antes de configurar un entorno de desarrollo, abre el **[Centro de firmware de reTerminal E Serie](https://seeed-projects.github.io/OSHW-reTerminal-Series-E-D/)**. Puedes elegir un dispositivo reTerminal E Serie compatible y flashear el firmware de demostración directamente desde un navegador.

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://seeed-projects.github.io/OSHW-reTerminal-Series-E-D/" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Flasheador de firmware 🖱️</font></span></strong>
    </a>
</div><br />
:::

## Introducción

reTerminal E1004 es una pantalla ePaper a todo color de código abierto de 13,3 pulgadas con una autonomía de batería de hasta 6 meses. Basada en ESP32-S3, es compatible de forma nativa con nuestra plataforma de interfaz sin código SenseCraft Seeedash para crear paneles de control fácilmente, y también admite Home Assistant mediante [ESPHome](/es/reterminal_e10xx_with_esphome), Arduino y ESP-IDF para desarrollos adicionales. Gracias a la pantalla ePaper a todo color E Ink® Spectra™ 6, es perfecta para marcos digitales y paneles de control con visualizaciones a color. El controlador de pantalla del E1004 requiere ESPHome **2026.7.0 o posterior**.

### Características

- Pantalla ePaper a color E Ink® Spectra™ 6 de alta resolución, atractiva y lista para usar
- Diseño e implementación de interfaces sin código con SenseCraft Seeedash
- Presentaciones de imágenes con sincronización de datos en tiempo real y batería con autonomía de meses
- Se adapta a las necesidades de decoración y visualización en diferentes escenarios

## Especificaciones

<div class="table-center">
	<table align="center">
		<tr>
			<th align="center">Elemento</th>
			<th align="center">Descripción</th>
		</tr>
		<tr>
			<td align="center"><strong>Nombre del producto</strong></td>
			<td align="center">reTerminal E1004</td>
		</tr>
		<tr>
			<td align="center"><strong>Procesador</strong></td>
			<td align="center">ESP32-S3 con 8 MB de PSRAM</td>
		</tr>
		<tr>
			<td align="center"><strong>Almacenamiento</strong></td>
			<td align="center">32 MB de memoria flash, compatible con tarjetas Micro SD (hasta 32 GB, incluye una de 16 GB)</td>
		</tr>
		<tr>
			<td align="center"><strong>Pantalla</strong></td>
			<td align="center">ePaper Spectra™ 6 a todo color de 13,3 pulgadas</td>
		</tr>
		<tr>
			<td align="center"><strong>Resolución</strong></td>
			<td align="center">1200 x 1600 píxeles</td>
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
			<td align="center"><strong>Audio</strong></td>
			<td align="center">Zumbador (alerta sonora)</td>
		</tr>
		<tr>
			<td align="center"><strong>Batería</strong></td>
			<td align="center">5000mAh</td>
		</tr>
		<tr>
			<td align="center"><strong>Entrada de alimentación</strong></td>
			<td align="center">USB-C 5V / 1A</td>
		</tr>
		<tr>
			<td align="center"><strong>Temperatura de funcionamiento</strong></td>
			<td align="center">0-40°C</td>
		</tr>
		<tr>
			<td align="center"><strong>Dimensiones</strong></td>
			<td align="center">376mm x 311mm x 40mm</td>
		</tr>
	</table>
</div>

## Aplicaciones

- **Marco de fotos electrónico de bajo consumo:** Muestra fotos familiares u obras de arte de alta resolución con una calidad similar al papel, sin preocuparte por cargarlo a diario.
- **Tablero de información familiar:** Consulta calendarios, notificaciones, el tiempo y noticias en un formato elegante y siempre visible.
- **Panel de control de domótica:** Visualiza datos del hogar inteligente en tiempo real (temperatura, humedad y calidad del aire) mediante Home Assistant.
- **Pantalla inteligente para oficinas:** Muestra horarios de salas de reuniones, disponibilidad o indicaciones.
- **Señalización comercial y pública:** Menús, horarios o indicadores de ocupación de bajo consumo energético.
- **Educación y creación de prototipos:** Una plataforma ideal para aprender sobre IoT, sistemas integrados y diseño de interfaces.

## Descripción general del hardware

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/209.png" style={{width:1000, height:'auto'}}/></div>

1. **Pantalla ePaper:** Área de visualización ePaper a todo color E Ink® Spectra™ 6 de 13,3 pulgadas.
2. **Botones táctiles:** Botones táctiles capacitivos en el marco frontal para actualizar la pantalla y navegar entre páginas (anterior / siguiente).
3. **Botones de página anterior / siguiente / actualización:** Botones físicos en la parte posterior para cambiar de página y actualizar manualmente la pantalla ePaper.
4. **LED rojo de carga:** Indica el estado de carga de la batería.
5. **Puerto USB-C de datos y carga:** Para cargar el dispositivo y transmitir datos.
6. **Interruptor de alimentación:** Para encender o apagar el dispositivo.
7. **LED verde de estado:** Indica el estado operativo o del sistema actual.
8. **Botón de reinicio:** Para reiniciar el dispositivo.
9. **Botón de arranque:** Se utiliza para entrar en el modo de arranque / descarga de firmware.
10. **Puerto de expansión:** Conector de 2 × 4 pines que proporciona conexiones VDD, GND, UART, I2C, GPIO y ADC para sensores, módulos o periféricos externos.
11. **Insertos de montaje del soporte:** Insertos roscados en la parte posterior para fijar el dispositivo a su soporte.

## Primeros pasos

El reTerminal E1004 viene con firmware preinstalado compatible con **SenseCraft Seeedash**, una plataforma sin código que permite diseñar e implementar paneles de control personalizados fácilmente.

### Preparativos

**Paso 1.** Desembala tu reTerminal E1004 y comprueba que se incluyen todos los componentes:

- Dispositivo reTerminal E1004
- Cable USB-C
- Guía de inicio rápido
- Destornillador
- Tornillos
- Soporte metálico (admite orientación vertical y horizontal)

**Paso 2.** (Opcional) Coloca el soporte metálico para situar el dispositivo en orientación vertical u horizontal:

Localiza el soporte metálico incluido en el paquete. El soporte utiliza los insertos roscados de la parte posterior del reTerminal E1004: puedes montarlo verticalmente para la orientación vertical o girarlo 90° y montarlo en el otro conjunto de insertos para la orientación horizontal. Utiliza el destornillador y los tornillos incluidos para fijar el soporte. Una vez instalado, coloca el reTerminal E1004 sobre una superficie plana; el soporte lo mantendrá en la orientación elegida.

<div class="table-center">
<iframe width="600" height="380" src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/213.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

**Paso 3.** (Opcional) Sustituye o retira la tarjeta microSD.

El reTerminal E1004 viene con una tarjeta microSD de 16 GB preinstalada, por lo que en la mayoría de los casos no necesitas insertar una. Si quieres cambiarla por otra tarjeta o extraerla, consulta el siguiente vídeo.

<div class="table-center">
<iframe width="600" height="380" src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/214.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

:::note
La pantalla ePaper reTerminal E Serie solo admite tarjetas MicroSD de hasta 32 GB en formato FAT32.  
La tarjeta SD de 32 GB viene formateada en exFAT de forma predeterminada. Después de formatearla en FAT32, se puede montar y utilizar para almacenar imágenes.
:::

**Paso 4.** (Opcional) Instala los controladores USB si es necesario:

Según tu sistema operativo, es posible que debas instalar controladores USB para garantizar una comunicación adecuada con tu reTerminal E1004:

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

**Paso 1.** Enciende el dispositivo deslizando el interruptor de alimentación a la posición de **encendido**. El interruptor se encuentra en la parte posterior de la unidad.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/215.gif" style={{width:600, height:'auto'}}/></div>

**Paso 2.** En el primer arranque, el dispositivo mostrará información del producto e instrucciones para configurar la red.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/212.png" style={{width:400, height:'auto'}}/></div><br />

**Paso 3.** El LED verde de usuario se encenderá durante aproximadamente 3 segundos, lo que indica que el dispositivo está encendido y se está inicializando. Tras 30 segundos sin actividad, el dispositivo entrará automáticamente en modo de suspensión para ahorrar energía y el LED se apagará.

:::tip
Por lo tanto, debemos completar los siguientes pasos de configuración de red durante ese tiempo. Cuando el dispositivo entre en suspensión, no podrás encontrar su punto de acceso. Si esto ocurre, puedes activarlo pulsando el botón táctil **Actualizar** del marco frontal o el botón físico **Actualizar** de la parte posterior de la unidad.
:::

### Configuración de red

<Tabs>
<TabItem value="Network Setup via PC" label="Configuración de red mediante PC" default>

**Paso 1.** Conéctate al punto de acceso Wi-Fi del dispositivo desde tu teléfono inteligente u ordenador. El nombre del punto de acceso aparecerá en la pantalla (no se requiere contraseña). Las credenciales de red son `reTerminal E1004-{MAC Address}`.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/5.png" style={{width:400, height:'auto'}}/></div><br />

**Paso 2.** Una vez conectado, tu teléfono debería redirigirte automáticamente a la página de configuración de Wi-Fi. Si no es así, abre un navegador y accede a `192.168.4.1`.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/6.png" style={{width:700, height:'auto'}}/></div><br />

**Paso 3.** Selecciona tu red Wi-Fi local e introduce la contraseña; después, haz clic en "Connect".

:::note
La pantalla de tinta electrónica reTerminal E Serie solo admite redes Wi-Fi de 2,4 GHz, no de 5 GHz ni de otras bandas.
:::

**Paso 4.** Una vez establecida la conexión, el dispositivo emitirá un pitido de confirmación y mostrará una pantalla con un código de vinculación.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/213.png" style={{width:400, height:'auto'}}/></div>

### Conexión a la plataforma SenseCraft

**Paso 1.** Visita [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) en tu navegador web y crea una cuenta o inicia sesión.

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://sensecraft.seeed.cc/hmi" target="_blank" rel="noopener noreferrer">
            <strong><span><font color={'FFFFFF'} size={"4"}> SenseCraft Seeedash 🖱️</font></span></strong>
    </a>
</div><br />


**Paso 2.** En la barra lateral izquierda, haz clic en **Device** para acceder a la página de dispositivos y, después, haz clic en el botón **+ New Device** de la esquina superior izquierda.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/200.png" style={{width:600, height:'auto'}}/></div>

**Paso 3.** Asigna un nombre a tu dispositivo, introduce el código de vinculación que aparece en su pantalla y haz clic en **Create**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1004/12.jpg" style={{width:1000, height:'auto'}}/></div>

**Paso 4.** Una vez vinculado, el dispositivo mostrará un mensaje que te pedirá crear tu primer panel.

</TabItem>
<TabItem value="Network Setup via SenseCraft Seeedash App" label="Configuración de red mediante la aplicación Seeedash">

La aplicación SenseCraft Seeedash puede añadir tu reTerminal E1004 mediante Bluetooth y configurar su Wi-Fi durante el mismo proceso.

**Paso 1.** Descarga la aplicación desde la [página de la aplicación SenseCraft](https://sensecraft.seeed.cc/hmi/tools/app), o busca **Seeedash** en App Store o Google Play; después, inicia sesión con tu cuenta de SenseCraft.

**Paso 2.** En la página **Devices**, pulsa **Connect Device** → **Scan device** y selecciona tu reTerminal E1004 de la lista.

**Paso 3.** Cuando aparezca **Connected Successfully**, pulsa **Connect Wi-Fi Network**, selecciona tu red Wi-Fi de 2,4 GHz e introduce la contraseña.

Para consultar la guía completa de vinculación, Wi-Fi y uso diario, consulta [Vinculación y uso de la aplicación](#vinculación-y-uso-de-la-aplicación).

</TabItem>
</Tabs>

### Actualización del firmware

Una vez que el dispositivo se haya añadido correctamente a tu cuenta de SenseCraft, la plataforma comprobará automáticamente la versión del firmware. Si hay una versión más reciente disponible, se te pedirá que actualices.

También puedes comprobar la versión del firmware manualmente en cualquier momento:

**Paso 1.** En la página **Device**, busca tu reTerminal E1004 para ver sus detalles y anota la **versión actual del firmware**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/201.png" style={{width:350, height:'auto'}}/></div>

**Paso 2.** En la barra lateral izquierda, haz clic en **Tools** y abre la pestaña **Firmware Flasher** para ver la **última versión del firmware** disponible para este dispositivo.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/202.png" style={{width:1000, height:'auto'}}/></div>

**Paso 3.** Si la versión actual es anterior a la más reciente, sigue el proceso de tres pasos de la página Firmware Flasher para actualizar:

1. **Selecciona tu dispositivo** — conecta el reTerminal E1004 a tu ordenador mediante el cable USB-C, asegúrate de que el interruptor de alimentación esté **encendido** y, después, haz clic en **Select** y elige tu dispositivo de la lista.

2. **Selecciona el firmware** — elige el firmware más reciente en el menú desplegable de versiones.

3. **Flashea** — haz clic en **Flash** y espera a que termine la actualización. Activa **Full Flash** solo si deseas restablecer el dispositivo a su estado de fábrica (se borrarán todos los datos, ajustes y diseños).

:::note

1. Actualizar el firmware garantiza un rendimiento óptimo y acceso a las funciones más recientes.

2. No es posible flashear correctamente el firmware cuando el dispositivo está apagado o en reposo. Si seleccionas el puerto correcto para tu dispositivo pero no ves el progreso del flasheo, es posible que debas activar el dispositivo pulsando el botón **Refresh** de la unidad y volver a intentarlo.

3. **Realiza un flasheo estándar** para conservar tu configuración: se mantienen la conexión Wi-Fi, los diseños implementados y las imágenes. **Realiza un flasheo completo para empezar de cero**: se borran todos los datos, ajustes y diseños (estado de fábrica).

:::

### Vinculación y uso de la aplicación

La **aplicación SenseCraft Seeedash** (v1.4.0) te permite añadir tu reTerminal E1004 mediante Bluetooth, conectarlo a Wi-Fi y gestionar su contenido desde tu teléfono. La aplicación es compatible con reTerminal E1001–E1004 y reTerminal Sticky. El dispositivo debe ejecutar el firmware **v2.0.0 o posterior**.

:::note
La aplicación y la plataforma web SenseCraft Seeedash utilizan la misma cuenta de SenseCraft. Los diseños creados en el espacio de trabajo web también aparecen en la aplicación.
:::

:::note
Las capturas de pantalla de la aplicación utilizan reTerminal Sticky y reTerminal E1001 como ejemplos. El proceso de vinculación y la disposición de los ajustes son iguales en los modelos reTerminal E1001–E1004.
:::

#### Antes de empezar

- Descarga e instala la aplicación desde la [página de la aplicación SenseCraft](https://sensecraft.seeed.cc/hmi/tools/app), o busca **Seeedash** en App Store (iOS) o Google Play (Android).
- Inicia sesión con Google, Apple, GitHub o una cuenta de correo electrónico. Acepta el acuerdo de usuario y la política de privacidad.
- Activa Bluetooth en tu teléfono y concede a la aplicación permiso para usarlo.
- Enciende el reTerminal E1004 y mantenlo cerca. El dispositivo debe ejecutar el firmware v2.0.0 o posterior.
- Ten a mano el nombre y la contraseña de tu red Wi-Fi de 2,4 GHz si deseas conectarte a ella durante la vinculación.

#### Vincula tu reTerminal E1004

**Paso 1.** En la página **Devices**, pulsa **Connect Device** y, después, selecciona **Scan device**. Si aún no se ha añadido ningún dispositivo, la página muestra **No Devices Connected**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_01_connect_device.png" style={{width:300, height:'auto'}}/></div><br />

**Paso 2.** Espera mientras aparece **Searching for devices...** y selecciona tu reTerminal E1004 de la lista. Cada entrada muestra el nombre del dispositivo y su número de serie.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_02_search_devices.png" style={{width:300, height:'auto'}}/></div><br />

**Paso 3.** La aplicación muestra **Connecting to device...** y te pide que compruebes la pantalla del dispositivo.

**Paso 4.** Cuando aparezca **Connected Successfully**, selecciona **Connect Wi-Fi Network** para configurar Wi-Fi ahora, o **Skip Wi-Fi setup** para hacerlo más tarde.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_03_connected_successfully.png" style={{width:300, height:'auto'}}/></div><br />

**Paso 5.** Selecciona tu red Wi-Fi de 2,4 GHz de la lista, introduce la contraseña y pulsa **Connect**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_04_wifi_password.png" style={{width:300, height:'auto'}}/></div><br />

**Paso 6.** Una vez conectado, el dispositivo aparece en la página **Devices** y se abre su panel.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_05_device_home_e1001.png" style={{width:300, height:'auto'}}/></div><br />

:::tip
Si seleccionas **Skip Wi-Fi setup**, el dispositivo permanecerá conectado mediante Bluetooth. Algunas funciones en la nube, como el contenido remoto y las actualizaciones de firmware, solo funcionan después de conectar el dispositivo a Wi-Fi.
:::

:::note
Para volver a abrir la ventana de configuración mediante Bluetooth, activa el dispositivo y mantén pulsadas **las teclas de página arriba y abajo al mismo tiempo**. Después, abre **Device Settings > Wi-Fi Settings** en la aplicación.
:::

#### Qué puedes hacer en la aplicación

- **Inicio del dispositivo y lista de reproducción** — consulta lo que muestra el dispositivo, añade fotos o diseños y pulsa **Apply** para enviar la lista de reproducción al dispositivo. Añadir contenido no modifica el dispositivo hasta que lo apliques.
- **Ajustes del dispositivo** — cambia el nombre del dispositivo o la red Wi-Fi, establece el intervalo de actualización, silencia el zumbador, activa el ahorro de batería, actualiza el firmware, comparte el dispositivo o elimínalo de tu cuenta.
- **Compartir dispositivo** — invita a otra cuenta de SenseCraft con un código de seis dígitos.
- **Actualización del firmware** — cuando haya una nueva versión del firmware disponible, sigue las indicaciones de la aplicación. Mantén el dispositivo cerca y conectado mediante Bluetooth durante la actualización.
- **Web y aplicación** — los diseños creados en el espacio de trabajo web también aparecen en la aplicación. Los diseños que utilizan componentes exclusivos de la web están marcados como **Web Only**.

La página **Device Settings** reúne la información del dispositivo, las opciones para compartirlo, el ahorro de energía, Wi-Fi y las actualizaciones de firmware:

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_06_device_settings_e1001.png" style={{width:300, height:'auto'}}/></div><br />

#### Más información

Para consultar las guías completas paso a paso, visita la documentación oficial de la aplicación SenseCraft Seeedash:

- [Inicio rápido de la aplicación](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/getting_started/)
- [Lista de dispositivos y compatibilidad](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_list/)
- [Inicio del dispositivo y lista de reproducción](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_home/)
- [Fotos y diseños](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/photos_designs/)
- [Ajustes del dispositivo y Wi-Fi](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_settings/)
- [Compartir dispositivo](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_share/)

## Muestra contenido en tu reTerminal E1004

Una vez vinculado el dispositivo, puedes empezar a usarlo para mostrar lo que quieras. Recomendamos **SenseCraft Seeedash**, una plataforma en la nube sin código que te permite diseñar y desplegar contenido en tu reTerminal E1004 con solo unos clics.

SenseCraft Seeedash tiene su propia wiki con tutoriales completos y documentación de sus funciones. Para consultar guías detalladas sobre la configuración de la cuenta, el flasheo del firmware, el uso avanzado del editor, el despliegue y otros temas, visita:

- **[Wiki de SenseCraft Seeedash](https://sensecraft-hmi-docs.seeed.cc/en/)**

Como este artículo es una **guía de inicio** del producto, no repetiremos aquí el mismo contenido: a continuación solo se muestra cómo visualizar algo rápidamente en tu reTerminal E1004.

### Inicio: comienza con una plantilla de la comunidad

La forma más rápida de mostrar algo en la pantalla es comenzar con una plantilla prediseñada. En la página **Home** de SenseCraft Seeedash encontrarás una amplia colección de plantillas aportadas por la comunidad que crece continuamente: paneles, relojes, paneles meteorológicos, murales de citas, calendarios, marcos de fotos y mucho más. Explora la galería, elige el diseño que más te guste y despliégalo en tu reTerminal E1004 con un solo clic.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/206.png" style={{width:1000, height:'auto'}}/></div>

### Espacio de trabajo: gestiona y diseña tu propio contenido

En la página **Workspace** puedes gestionar todas las páginas y el contenido que se muestran en el dispositivo vinculado actualmente. Desde aquí puedes:

- Crear y organizar tus propias páginas de diseño desde cero
- Subir imágenes y organizarlas en presentaciones
- Combinar texto, widgets, formas, datos, fuentes RSS, contenido web y mucho más en un único editor de arrastrar y soltar
- Desplegar el diseño final de forma inalámbrica en tu reTerminal E1004

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/205.png" style={{width:1000, height:'auto'}}/></div>

Una vez guardado el diseño, haz clic en **Deploy to Device**, selecciona tu reTerminal E1004 vinculado y el contenido se transmitirá de forma inalámbrica al dispositivo. La pantalla de papel electrónico se actualizará para mostrar tu diseño.

:::note
Debido a la naturaleza de la tecnología E Ink, la actualización de la pantalla puede tardar unos segundos en mostrar la imagen completa y eliminar cualquier imagen residual.
:::

Para todo lo demás, como instrucciones detalladas del editor, consejos y notas de la versión, consulta la [wiki de SenseCraft Seeedash](https://sensecraft-hmi-docs.seeed.cc/en/).

## Uso del dispositivo

### Botón de actualización

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/216.jpg" style={{width:700, height:'auto'}}/></div>

El botón de actualización se encuentra en el extremo izquierdo de la parte frontal inferior del dispositivo o en la parte posterior, en la posición indicada en la imagen anterior. Cumple varias funciones:

- **Una pulsación**: actualiza manualmente la pantalla y comprueba si hay contenido nuevo en la plataforma SenseCraft. El zumbador emitirá un pitido para confirmar la acción. Este botón también se utiliza habitualmente para activar el dispositivo. Puedes usarlo para activar un dispositivo que haya entrado en reposo y para el que normalmente no esté disponible de inmediato un comando de actualización del panel.


### Botones de navegación

Los botones izquierdo y derecho te permiten navegar entre varias páginas si tu panel contiene más de una:

- **Botón izquierdo**: ir a la página anterior

- **Botón derecho**: ir a la página siguiente

### Restablecimiento de la red

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/217.jpg" style={{width:700, height:'auto'}}/></div>

Si necesitas conectarte a otra red Wi-Fi:

**Paso 1.** Mantén pulsados simultáneamente ambos botones de navegación (izquierdo y derecho) durante 2 segundos.

**Paso 2.** El dispositivo entrará en modo de configuración Wi-Fi y podrás seguir de nuevo los pasos de [configuración de red](#configuración-de-red) para conectarte a una nueva red.

### Indicadores LED

- **LED rojo**:
  - Apagado: carga completa o sin cargar
  - Encendido permanentemente: cargando

- **LED verde**:
  - Encendido durante 3 segundos al arrancar: el dispositivo se está encendiendo

### Funcionamiento con batería

Cuando funciona con batería:

- El dispositivo entra automáticamente en modo de bajo consumo entre actualizaciones

- La duración de la batería depende de la frecuencia de actualización (hasta 6 meses en modo de bajo consumo con un intervalo de actualización de 6 horas)

- El dispositivo muestra un icono de batería baja en la esquina superior derecha cuando el nivel de batería es inferior al 20 %

:::tip
Si quieres escribir tu propio código para leer el voltaje de la batería, será más preciso añadir un retardo de 10 ms antes de la función analogRead().
:::

### Pines de expansión

El reTerminal E1004 cuenta con un conector de expansión de 8 pines (J2) que ofrece opciones de conectividad para añadir sensores externos, módulos u otro hardware y ampliar las funciones del dispositivo. Este conector de expansión expone varios pines GPIO e interfaces de comunicación del ESP32-S3, lo que lo convierte en un punto de conexión versátil para tus proyectos de bricolaje.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/217.png" style={{width:700, height:'auto'}}/></div>

#### Distribución de pines del conector de expansión

El conector de expansión (J2) es un conector de 2×4 (número de pieza **ST-FH-254-0148-2×4P**) que proporciona 8 pines dispuestos en dos columnas. La notación de posición de los pines que aparece a continuación utiliza `Lx` para la columna izquierda y `Rx` para la columna derecha (numerados de arriba abajo, como se muestra en la imagen anterior):

<div class="table-center">
	<table align="center">
		<tr>
			<th>Pin</th>
			<th>Etiqueta</th>
			<th>Pin del ESP32-S3</th>
			<th>Tipo</th>
			<th>Descripción</th>
		</tr>
		<tr>
			<td>L1</td>
			<td>I2C2_SCL</td>
			<td>GPIO40</td>
			<td>GPIO / I2C SCL</td>
			<td>Señal de reloj GPIO o I2C</td>
		</tr>
		<tr>
			<td>L2</td>
			<td>I2C1_SDA</td>
			<td>GPIO39</td>
			<td>GPIO / I2C SDA</td>
			<td>Señal de datos GPIO o I2C</td>
		</tr>
		<tr>
			<td>L3</td>
			<td>GND</td>
			<td>-</td>
			<td>Tierra</td>
			<td>Referencia de tierra común</td>
		</tr>
		<tr>
			<td>L4</td>
			<td>3V3</td>
			<td>-</td>
			<td>Alimentación</td>
			<td>Alimentación de 3,3 V para dispositivos externos</td>
		</tr>
		<tr>
			<td>R1</td>
			<td>RX1</td>
			<td>GPIO42</td>
			<td>GPIO / UART RX</td>
			<td>Señal GPIO o de recepción UART (RX)</td>
		</tr>
		<tr>
			<td>R2</td>
			<td>TX1</td>
			<td>GPIO41</td>
			<td>GPIO / UART TX</td>
			<td>Señal GPIO o de transmisión UART (TX)</td>
		</tr>
		<tr>
			<td>R3</td>
			<td>ADC</td>
			<td>GPIO6</td>
			<td>GPIO / ADC</td>
			<td>Entrada/salida de propósito general con capacidad de entrada analógica</td>
		</tr>
		<tr>
			<td>R4</td>
			<td>GND</td>
			<td>-</td>
			<td>Tierra</td>
			<td>Referencia de tierra común</td>
		</tr>
	</table>
</div>

## Solución de problemas

### P1: El dispositivo no se enciende

- Asegúrate de que el interruptor de alimentación esté en la posición de encendido
- Conecta el cable USB-C para cargar el dispositivo
- Comprueba si el LED rojo está encendido permanentemente (lo que indica que se está cargando)
- Si utilizas la batería, asegúrate de que esté correctamente conectada y cargada

### P2: No se puede conectar a la red Wi-Fi

- Comprueba que estés introduciendo la contraseña Wi-Fi correcta
- Asegúrate de que tu red Wi-Fi funcione
- Comprueba si tu router Wi-Fi admite redes de 2,4 GHz (no se admiten redes de 5 GHz)
- Prueba a colocar el dispositivo más cerca del router Wi-Fi

### P3: La pantalla no se actualiza

- Pulsa el botón de actualización para iniciar una actualización manualmente
- Comprueba que el dispositivo esté conectado a la red Wi-Fi (sin icono de desconexión en la esquina)
- Comprueba tu cuenta de SenseCraft para asegurarte de que el panel se haya desplegado correctamente
- Si el problema persiste, prueba a reiniciar el dispositivo
- Si el dispositivo sigue sin responder después de reiniciarlo, vuelve a flashear el firmware correspondiente en la plataforma SenseCraft Seeedash y comprueba si el dispositivo puede actualizarse con normalidad

### P4: Se ha perdido la conexión de red

- El dispositivo intentará volver a conectarse automáticamente a las redes conocidas
- Cuando se restablezca la conexión, desaparecerá el icono de desconexión Wi-Fi
- Si no puede volver a conectarse, sigue el procedimiento de restablecimiento de red anterior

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

## Recursos

- [Esquema de reTerminal E1004 (PDF)](https://files.seeedstudio.com/wiki/reterminal_e10xx/res/202004523_reTerminal%20E1004_V1.0_SCH_260105.pdf)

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
