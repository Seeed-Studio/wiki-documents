---
title: Seeed Studio XIAO nRF54L15(Sense)
description: "Placa Nordic nRF54L15 (Arm Cortex-M33 de 128 MHz + coprocesador RISC-V, 1,5 MB de NVM, 256 KB de RAM) con BLE 6.0, Matter, Thread, Zigbee y NFC; Sense añade una IMU de 6 ejes y un micrófono PDM."
image: https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/1-101991422-XIAO-nRF54L15-Sense.webp
slug: /xiao_nrf54l15_sense_getting_started
sku: 101991421, 101991422, 114993696, 114993697, 100039813
keywords:
  - XIAO
  - nRF54L15
last_update:
  date: 11/13/2026
  author: Jason
sidebar_position: 0
createdAt: '2025-07-28'
updatedAt: '2026-11-27'
url: https://wiki.seeedstudio.com/es/xiao_nrf54l15_sense_getting_started/
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Steppers from '@site/src/components/utils/Stepper';
import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/1-101991422-XIAO-nRF54L15-Sense.jpg" style={{width:600, height:'auto'}}/></div>

# Primeros pasos con Seeed Studio XIAO nRF54L15(Sense)

<div class="table-center">
 <table align="center">
  <tr>
   <th>Seeed Studio XIAO nRF54L15</th>
   <th>Seeed Studio XIAO nRF54L15 Sense</th>
  </tr>
  <tr>
   <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/2-101991421-XIAO-nRF54L14.jpg" style={{width:300, height:'auto'}}/></div></td>
   <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/2-101991422-XIAO-nRF54L15-Sense.jpg" style={{width:300, height:'auto'}}/></div></td>
  </tr>
  <tr>
   <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-nRF54L15-p-6493.html" target="_blank">
    <strong><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></strong>
    </a>
   </div></td>
   <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-nRF54L15-Sense-p-6494.html" target="_blank">
    <strong><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></strong>
    </a>
   </div></td>
  </tr>
 </table>
</div>

## Introducción

La **Seeed Studio XIAO nRF54L15** es una placa de desarrollo compacta y de alto rendimiento que incorpora el avanzado chip Nordic nRF54L15. Este SoC de nueva generación integra una radio multiprotocolo de 2,4 GHz y consumo ultrabajo con un MCU que contiene un **procesador Arm® Cortex®-M33 de 128 MHz** y un **coprocesador RISC-V de 128 MHz**. Ofrece memoria escalable de hasta **1,5 MB de NVM y 256 KB de RAM**, y un diseño interno de consumo ultrabajo que prolonga considerablemente la duración de la batería. Su potente radio admite **Bluetooth® 6.0 (incluido el sondeo de canal), Matter, Thread, Zigbee** y modos propietarios de 2,4 GHz de alto rendimiento de hasta **4 Mbps**. La placa incluye un completo conjunto de periféricos, un **coprocesador RISC-V de 128 MHz** integrado y funciones de seguridad avanzadas, como el aislamiento **TrustZone®** y la protección del motor criptográfico. Con **gestión integrada de baterías de iones de litio**, la XIAO nRF54L15 es ideal para soluciones IoT compactas, seguras y energéticamente eficientes, como dispositivos inteligentes portátiles, sensores industriales e interfaces HMI avanzadas.


### Especificaciones

<table align="center">
  <tr>
      <th>Elemento</th>
      <th>XIAO nRF54L15</th>
      <th>XIAO nRF54L15 Sense</th>
  </tr>
  <tr>
      <th>MCU</th>
      <td align="center">Arm Cortex-M33 de 128 MHz<br/>Coprocesador RISC-V FLPR de 128 MHz</td>
      <td align="center">Arm Cortex-M33 de 128 MHz<br/>Coprocesador RISC-V FLPR de 128 MHz</td>
  </tr>
  <tr>
      <th>Conectividad inalámbrica</th>
      <td align="center">
        Bluetooth LE 6.0（incluye sondeo de canal）<br/>
        NFC<br/>
        Thread<br/>
        Zigbee<br/>
        Matter<br/>
        Amazon Sidewalk<br/>
        Protocolos propietarios de 2,4 GHz<br/>
      </td>
      <td align="center">
        Bluetooth LE 6.0（incluye sondeo de canal）<br/>
        NFC<br/>
        Thread<br/>
        Zigbee<br/>
        Matter<br/>
        Amazon Sidewalk<br/>
        Protocolos propietarios de 2,4 GHz<br/>
      </td>
  </tr>
  <tr>
      <th>Memoria</th>
      <td align="center">NVM de 1,5 MB + RAM de 256 KB</td>
      <td align="center">NVM de 1,5 MB + RAM de 256 KB</td>
  </tr>
  <tr>
      <th>Sensor integrado</th>
      <td align="center">No disponible</td>
      <td align="center">IMU de 6 grados de libertad (LSM6DS3TR-C)<br/>Micrófono (MSM261DGT006)</td>
  </tr>
  <tr>
      <th>Potencia de transmisión</th>
      <td align="center">+8 dBm</td>
      <td align="center">+8 dBm</td>
  </tr>
  <tr>
      <th>Sensibilidad de recepción</th>
      <td align="center">-96 dBm</td>
      <td align="center">-96 dBm</td>
  </tr>
  <tr>
      <th>Periféricos destacados</th>
      <td align="center">ADC de 14 bits, RTC global</td>
      <td align="center">ADC de 14 bits, RTC global</td>
  </tr>
  <tr>
      <th>Alimentación</th>
      <td align="center">
        Alimentación mediante interfaz USB tipo C<br/>
        El PMIC interno admite alimentación mediante batería de litio<br/>
        Admite la captación de energía de la batería de litio
      </td>
      <td align="center">
        Alimentación mediante interfaz USB tipo C<br/>
        El PMIC interno admite alimentación mediante batería de litio<br/>
        Admite la captación de energía de la batería de litio
      </td>
  </tr>
  <tr>
      <th>Temperatura de funcionamiento</th>
      <td align="center">De -40 a 105 °C</td>
      <td align="center">De -40 a 105 °C</td>
  </tr>
  <tr>
      <th>Rango de tensión de alimentación</th>
      <td align="center">De 3,7 a 5 V</td>
      <td align="center">De 3,7 a 5 V</td>
  </tr>
  <tr>
      <th>ESB y protocolos propietarios de 2,4 GHz</th>
      <td align="center">Hasta 4 Mbps</td>
      <td align="center">Hasta 4 Mbps</td>
  </tr>
  <tr>
      <th>Detectores de manipulación</th>
      <td align="center">SÍ</td>
      <td align="center">SÍ</td>
  </tr>
  <tr>
      <th>Sondeo de canal Bluetooth</th>
      <td align="center">SÍ</td>
      <td align="center">SÍ</td>
  </tr>
</table>

### Características

- **CPU potente**: procesador Arm® Cortex®-M33 de 128 MHz compatible con instrucciones DSP y operaciones de punto flotante FPU, arquitectura RISC de 32 bits y coprocesador RISC-V de 128 MHz integrado.
- **Consumo ultrabajo**: diseñado para ofrecer un consumo ultrabajo excepcional, prolonga considerablemente la duración de la batería e incluye gestión avanzada de energía.
- **Transmisión inalámbrica multimodo**: el transceptor inalámbrico multiprotocolo de 2,4 GHz integrado admite Bluetooth Low Energy (incluido el sondeo de canal), 802.15.4-2020, Matter, Thread, Zigbee y modos propietarios de 2,4 GHz (hasta 4 Mbps).
- **Seguridad robusta**: funciones de seguridad avanzadas que incluyen aislamiento TrustZone®, detección de manipulación y protección contra fugas de canal en el motor de cifrado.
- **Abundantes recursos integrados en el chip**: las configuraciones de memoria escalables de hasta 1,5 MB de NVM y 256 KB de RAM proporcionan un amplio espacio de almacenamiento.
- **Amplia variedad de interfaces**: completo conjunto de periféricos que incluye el nuevo RTC global (disponible en modo de sistema apagado), ADC de 14 bits e interfaces serie de alta velocidad. Gestión integrada de baterías de litio.

## Descripción general del hardware

<Tabs>
<TabItem  value="XIAO nRF54L15" label="XIAO nRF54L15" default>

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=nrf54l15" target="_blank" rel="noopener noreferrer">Explora la distribución interactiva de pines</a>
</div>

### XIAO nRF54L15 V1.2 (actual)

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15_Pinout_Back_20261112.png" alt="XIAO nRF54L15 V1.2 back pinout" style={{width:1000, height:'auto'}}/></div>

Identifica la V1.2 por la serigrafía <code>v1.2</code> impresa en la parte posterior de la PCB; no te guíes por la fecha de compra. Los conectores laterales no han cambiado entre revisiones. En la parte posterior, las almohadillas <strong>3V3</strong>, <strong>RST2</strong>, <strong>SWCLK2</strong> y <strong>SWDIO2</strong> han cambiado de posición, por lo que los útiles, los pines de resorte y los diseños de alimentación mediante almohadillas posteriores deben comprobarse con la imagen correspondiente a cada versión. Una imagen específica de la distribución frontal de pines de la V1.2 está pendiente de aprobación; las etiquetas de los conectores laterales que aparecen a continuación se aplican a ambas revisiones.

### XIAO nRF54L15 Revisión anterior del hardware

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15_front_pinout.png" alt="XIAO nRF54L15 earlier hardware revision front pinout" style={{width:1000, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15_back_pinout.png" alt="XIAO nRF54L15 earlier hardware revision back pinout" style={{width:1000, height:'auto'}}/></div>

</TabItem>
<TabItem value="XIAO nRF54L15 Sense" label="XIAO nRF54L15 Sense">

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=nrf54l15sense" target="_blank" rel="noopener noreferrer">Explora la distribución interactiva de pines</a>
</div>

### XIAO nRF54L15 Sense V1.2 (actual)

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15_Pinout_Back_20261112.png" alt="XIAO nRF54L15 Sense V1.2 back pinout" style={{width:1000, height:'auto'}}/></div>

Identifica la V1.2 por la serigrafía <code>v1.2</code> impresa en la parte posterior de la PCB; no te guíes por la fecha de compra. Los conectores laterales no han cambiado entre revisiones. En la parte posterior, las almohadillas <strong>3V3</strong>, <strong>RST2</strong>, <strong>SWCLK2</strong> y <strong>SWDIO2</strong> han cambiado de posición, por lo que los útiles, los pines de resorte y los diseños de alimentación mediante almohadillas posteriores deben comprobarse con la imagen correspondiente a cada versión. Una imagen específica de la distribución frontal de pines de la V1.2 está pendiente de aprobación; las etiquetas de los conectores laterales que aparecen a continuación se aplican a ambas revisiones.

### XIAO nRF54L15 Sense Revisión anterior del hardware

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15_Sense_front_pinout.png" alt="XIAO nRF54L15 Sense earlier hardware revision front pinout" style={{width:1000, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15_Sense_back_pinout.png" alt="XIAO nRF54L15 Sense earlier hardware revision back pinout" style={{width:1000, height:'auto'}}/></div>

</TabItem>
</Tabs>

## Mapa de pines

| Pin XIAO                | Función   | Pin del chip   | Descripción                  |
| :--------------------: | :-------: | :-------:| :-------------------------- |
| 5V                     | VBUS       |                               | Entrada/salida de alimentación           |
| GND                    |            |                               |                              |
| 3V3                    | 3V3_OUT    |                              | Salida de alimentación                 |
| D0                     | Analógico     | P1.04                        | GPIO, ADC                    |
| D1                     | Analógico     | P1.05                        | GPIO, ADC                    |
| D2                     | Analógico     | P1.06                         | GPIO, ADC                    |
| D3                     | Analógico     | P1.07                         | GPIO, ADC                    |
| D4                     | SDA-0      | P1.10                         | GPIO, datos I2C               |
| D5                     | SCL-0      | P1.11                         | GPIO, reloj I2C              |
| D6                     | TX         | P2.08                         | GPIO, transmisión UART          |
| D7                     | RX         | P2.07                         | GPIO, recepción UART           |
| D8                     | SPI_SCK    | P2.01                         | GPIO, reloj SPI              |
| D9                     | SPI_MISO   | P2.04                         | GPIO, datos SPI               |
| D10                    | SPI_MOSI   | P2.02                         | GPIO, datos SPI               |
| D11                    | SCL-1      | P0.03                         | GPIO, I2C                    |
| D12                    | SDA-1      | P0.04                         | GPIO,I2C                     |
| D13                    | GPIO       | P2.10                         | GPIO                         |
| D14                    | GPIO       | P2.09                         | GPIO                         |
| D15                    | GPIO       | P2.06                         | GPIO                         |
| nRF54L15_SWCLK         |            | SWDCLK                        | JTAG                         |
| nRF54L15_SWD-IO        |            | SWDIO                         | JTAG                         |
| nRF54L15_RST           |            | RST                           | JTAG                         |
| SAMD11_SWCLK           |            | PA30                          | JTAG                         |
| SAMD11_SWDIO           |            | PA31                          | JTAG                         |
| SAMD11_RST             |            | RST2                          | JTAG                         |
| NFC1                   |            | P1.02                         | NRF                          |
| NFC2                   |            | P1.03                         | NRF                          |
| Reinicio                  |            | nRF54_RESET                    | EN                           |
| BOTÓN DE USUARIO               |            | P0.00                         | Botón de usuario                     |
| Selección de puerto del conmutador RF  |            | P2.05                         | Conmutar la antena integrada       |
| Alimentación del conmutador RF        |            | P2.03                         | Alimentación                        |
| AIN7_VBAT              |            | P1.14                         | Leer el valor de tensión de BAT   |
| CHARGE_LED             |            | charge_LED                    | CHG-LED_Rojo                  |
| USER_LED               |            | P2.00                         | Luz de usuario                   |


## Uso de nRFConnect SDK

El nRF Connect SDK (NCS) es un kit de desarrollo de software extensible y unificado de Nordic Semiconductor, diseñado específicamente para crear aplicaciones inalámbricas de bajo consumo para dispositivos inalámbricos basados en las series Nordic nRF52, nRF53, nRF54, nRF70 y nRF91.

NCS ofrece un amplio ecosistema de aplicaciones de ejemplo listas para usar, pilas de protocolos, bibliotecas y controladores de hardware diseñados para simplificar el proceso de desarrollo y acelerar la comercialización. Su naturaleza modular y configurable ofrece a los desarrolladores la flexibilidad de crear software optimizado en tamaño para dispositivos con memoria limitada, así como funciones avanzadas para aplicaciones más complejas. NCS es un proyecto de código abierto alojado en GitHub y ofrece una excelente compatibilidad con entornos de desarrollo integrados como Visual Studio Code.

### Uso de nRF Connect SDK en VSCode

<details>

<summary>Conocimientos previos para instalar nRF Connect SDK</summary>

Este documento detalla cómo instalar el entorno de desarrollo de nRF Connect SDK en un equipo con Windows 11. A continuación se presenta una descripción general de las herramientas que deben instalarse.

- Instalar VS Studio Code

  [Visual Studio Code - Edición de código redefinida](https://code.visualstudio.com/ )

- nRF Command Line Tools
- nRF Connect for Desktop
- Git

- Ninja

```cpp
ninja --version
```

- CMake

```cpp
cmake --version
```

- Zephyr SDK

```cpp
west --version
```

- nRF Connect SDK
- Complemento nRF Connect para VSCode

***Si ya lo has instalado en tu equipo, puedes comprobar el número de versión de tu herramienta mediante el siguiente comando***

</details>

<Steppers>

<!-- #### Instalación de SEGGER J-Link v8.18
Descarga el instalador para tu plataforma desde https://www.segger.com/downloads/jlink/#J-LinkSoftwareAndDocumentationPack. Ejecuta el instalador; cuando aparezca la ventana “Select Optional Components” durante la instalación, asegúrate de marcar “Install legacy USB driver for J-Link”, un componente necesario para algunos kits de desarrollo compatibles.
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/jlink2.png" style={{width:600, height:'auto'}}/></div>
#### Instalar los comandos nrfutil y nrfutil device.

- 2.1. Descarga un archivo binario compatible con tu sistema operativo desde https://www.nordicsemi.com/Products/Development-tools/nRF-Util/Download?lang=en#infotabs y guárdalo en tu unidad de disco (por ejemplo, en Windows). En Windows, guárdalo como C:\nordic_tools\nrfutil.exe. 
Si utilizas macOS o Linux, guárdalo en un directorio que se haya añadido al PATH de tu sistema (por ejemplo, /usr/bin/) y puedes omitir el paso 2.2.

- 2.2. (Windows) Actualiza el PATH de tu sistema para incluir la ubicación donde se almacena nrfutil. Abre “Edit account environment variables” y añade la ruta donde se almacenan los archivos binarios de nrfutil (C:\nordic_tools\). 

- 2.3. Los archivos binarios de nrfutil que acabas de descargar no contienen ningún comando preinstalado. En este paso, actualizaremos el núcleo de nrfutil y descargaremos los comandos de dispositivo.

- 2.3.1 Para asegurarte de tener la versión más reciente de nrfutil, ejecuta el siguiente comando en una terminal (símbolo del sistema o PowerShell). No importa qué terminal utilices, ya que nrfutil se configuró globalmente en el paso 2.2.
```cpp
nrfutil self-upgrade
```

- 2.3.2 Instalación del comando nrfutil device 
Debemos grabar el archivo binario en el kit de desarrollo mediante el comando device.
En la terminal activa, escribe: nrfutil install device 
Deberías ver la siguiente salida:
```cpp
[00:00:02] ###### 100% [Install packages] Install packages
```
-->

#### Configurar la placa y compilar el archivo de grabación con VSCode

Abre VS Code y busca nRF Connect for VS Code Extension Pack en el centro de complementos. Este paquete instalará automáticamente otros complementos de VS Code necesarios para nRF Connect.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Learn8.png" style={{width:600, height:'auto'}}/></div>
<br />
La extensión nRF Connect for VS Code permite a los desarrolladores utilizar el popular entorno de desarrollo integrado Visual Studio Code (VS Code IDE) para desarrollar, compilar, depurar e implementar aplicaciones integradas basadas en nRF Connect SDK de Nordic. La extensión incluye herramientas de desarrollo útiles, como una interfaz de compilador, un enlazador, un sistema de compilación completo, un depurador compatible con RTOS, integración directa con nRF Connect SDK, un editor de visualización del árbol de dispositivos y una terminal serie integrada.

El paquete de extensiones nRF Connect para VS Code incluye los siguientes componentes:

- nRF Connect for VS Code: La extensión principal contiene la interfaz entre el sistema de compilación y nRF Connect SDK, así como una interfaz para gestionar la versión de nRF Connect SDK y la cadena de herramientas.
- nRF DeviceTree: Proporciona compatibilidad con el lenguaje de árbol de dispositivos y un editor de visualización del árbol de dispositivos.
- nRF Kconfig: Proporciona compatibilidad con el lenguaje Kconfig.
- nRF Terminal: Terminales serie y RTT.
- Microsoft C/C++: Añade compatibilidad con el lenguaje C/C++, incluidas las funciones de IntelliSense.
- CMake: Compatibilidad con el lenguaje CMake.
- GNU Linker Mapping Files: Compatibilidad con archivos de asignación del enlazador.
Podemos descargar cualquier versión de nRF Connect SDK y su cadena de herramientas mediante la extensión. La documentación completa de nRF Connect for VS Code está disponible en https://docs.nordicsemi.com/bundle/nrf-connect-vscode/page/index.html.

#### Instalación de la cadena de herramientas

La cadena de herramientas es un conjunto de herramientas que funcionan conjuntamente para compilar aplicaciones de nRF Connect SDK, incluidos el ensamblador, el compilador, el enlazador y los componentes de CMake.
La primera vez que abras nRF Connect for VS Code, se te pedirá que instales la cadena de herramientas. Esto suele ocurrir si la extensión no detecta ninguna cadena de herramientas instalada en tu equipo.
Haz clic en Install Toolchain y aparecerá una lista de versiones de la cadena de herramientas que puedes descargar e instalar en tu equipo. Selecciona la versión de la cadena de herramientas que coincida con la versión de nRF Connect SDK que planeas utilizar. Siempre recomendamos utilizar la versión etiquetada más reciente de nRF Connect SDK.

De forma predeterminada, nRF Connect for VS Code solo muestra la pestaña Released (es decir, la versión estable) de la cadena de herramientas. Si estás evaluando una función nueva y deseas utilizar la pestaña Preview u otro tipo de pestaña (por ejemplo, Customer Sampling -cs), haz clic en "Show all toolchain versions" como se muestra a continuación:

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/toolchain2.png" style={{width:800, height:'auto'}}/></div>

:::note
**La versión de la cadena de herramientas utilizada aquí es la 3.0.1 o superior**
:::

#### Instalación de nRF Connect SDK

En la extensión nRF Connect para VS Code, haz clic en Manage SDK. Desde el menú Manage SDK, podemos instalar o desinstalar la versión de nRF Connect SDK. Como es la primera vez que utilizamos la extensión, la interfaz solo mostrará dos opciones.

Al hacer clic en Install SDK, se mostrarán todas las versiones disponibles de nRF Connect SDK que se pueden descargar e instalar localmente. Selecciona la versión de nRF Connect SDK necesaria para el desarrollo de tu proyecto.
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/install_sdk.png" style={{width:800, height:'auto'}}/></div>

Si has abierto la carpeta del SDK en VS Code, verás Manage west workspace en lugar de la opción de menú Manage SDK. Para resolver este problema, abre otra ventana o carpeta en VS Code.

:::note
**La versión de nRF Connect SDK utilizada aquí es la 3.0.1 o superior**
:::

:::tip
Si no ves ninguna de estas opciones, asegúrate de tener instalada la versión más reciente del paquete de extensiones nRF Connect for VS Code.
Es importante señalar que nRF Connect SDK es independiente del IDE, lo que significa que puedes elegir cualquier IDE o no utilizar ninguno. nRF Connect SDK está disponible mediante la línea de comandos https://www.nordicsemi.com/Products/Development-tools/nRF-Util (nrfutil). La interfaz de línea de comandos (CLI) de nrfutil descargará e instalará nRF Connect. Sin embargo, recomendamos encarecidamente utilizar nuestra extensión nRF Connect for VS Code con VS Code, ya que integra una práctica interfaz gráfica de usuario (GUI) y una eficiente interfaz de línea de comandos (CLI), además de incluir varias funciones que simplificarán considerablemente el desarrollo de firmware. Configurar otros IDE para trabajar con nRF Connect SDK requiere pasos manuales adicionales que quedan fuera del alcance de este curso.
:::

#### Creación de programas de usuario

En este ejercicio escribiremos una aplicación sencilla basada en el ejemplo blinky para controlar el parpadeo de los LED de una placa de desarrollo. Lo mismo se aplica a todas las placas de desarrollo compatibles de Nordic Semiconductor (series nRF54, nRF53, nRF52, nRF70 o nRF91). El objetivo es asegurarse de que todas las herramientas necesarias para compilar y grabar el ejemplo estén configuradas correctamente. ¡Nos centraremos en aprender a crear una aplicación, compilarla y grabarla en una placa de desarrollo con un chip Nordic mediante la plantilla “Copy Example”!

- En VS Code, haz clic en el icono de la extensión nRF Connect. En la vista Welcome, haz clic en Create New Application.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/create_project1.png" style={{width:800, height:'auto'}}/></div>

- Escribe blinky en la barra de búsqueda y selecciona el segundo ejemplo Blinky (ruta zephyr/samples/basic/blinky), como se muestra a continuación.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/create_project2.png" style={{width:800, height:'auto'}}/></div>

El ejemplo Blinky hará que el LED1 de la placa de desarrollo parpadee continuamente.
Nuestra primera aplicación se basará en el ejemplo Blinky. El ejemplo Blinky procede del módulo Zephyr de nRF Connect SDK, por lo que verás el nombre zephyr en la ruta del ejemplo: zephyr\samples\basic\blinky.

#### Añadir la placa XIAO nRF54L15

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/Seeed-Studio/platform-seeedboards/tree/main/zephyr/nrf" target="_blank" rel="noopener noreferrer">
    <strong><font color={'FFFFFF'} size={"4"}> Descargar las bibliotecas</font></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-0.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

Para empezar, **clona el repositorio desde el enlace de GitHub**`git clone https://github.com/Seeed-Studio/platform-seeedboards.git` en la carpeta local que prefieras. Una vez clonado, accede al directorio `platform-seeedboards/zephyr/`. **Recuerda la ruta de esta carpeta `zephyr`**;

Para configurar tu placa para nRF Connect en VS Code, sigue estos pasos:

- Abre VS Code y ve a Settings.

- Escribe nRF Connect en el cuadro de búsqueda.

- Busca la opción Board Roots y haz clic en Edit in settings.json.

- Añade la ruta `zephyr` del archivo descargado de la placa XIAO nRF54L15 al arreglo boardRoots.

<!-- <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/config1.jpg" style={{width:600, height:'auto'}}/></div> -->

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/add_board1.png" style={{width:800, height:'auto'}}/></div>

- En la vista de la aplicación, haz clic en Add Build Configuration debajo del nombre de la aplicación.

- Selecciona el modelo de XIAO nRF54L15 en Board target y el archivo prj.config predeterminado en Base configuration files. Por último, haz clic en `Generate and Build` para compilar el archivo.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/add_board2.png" style={{width:800, height:'auto'}}/></div>

#### Descargar el complemento de grabación

<Tabs>
<TabItem  value="window" label="Windows" default>

**Complementos adicionales:**

En Windows, usaremos el gestor de paquetes Chocolatey para instalar OpenOCD.

**1.Abre PowerShell (ejecutar como administrador):**

- En la barra de búsqueda de Windows, escribe "PowerShell".
- Haz clic derecho en "Windows PowerShell" y selecciona "Run as administrator".

**2.Comprueba la directiva de ejecución de PowerShell:**

- Escribe `Get-ExecutionPolicy` y pulsa Intro.
- Escribe `Get-ExecutionPolicy -List` y pulsa Intro.

**3.Instala Chocolatey:**

- Pega y ejecuta el siguiente comando:

```cpp
Set-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))
```

Este comando omite la directiva de ejecución para la sesión actual de PowerShell e instala Chocolatey. Después de la instalación, cierra y vuelve a abrir la ventana de PowerShell (de nuevo como administrador).

**4.Instala OpenOCD:**

- En la nueva ventana de PowerShell (como administrador), escribe:

```cpp
choco install openocd
```

**5.Verifica la instalación de OpenOCD:**

- Escribe `Get-Command openocd` y pulsa Intro.

- Si la instalación se ha realizado correctamente, este comando mostrará la ruta a openocd.exe.

</TabItem>

<TabItem value="mac" label="Mac OS" default>

**Complementos adicionales:**

En macOS, usaremos el gestor de paquetes Homebrew para instalar las herramientas necesarias.

**1.Instala Homebrew (si aún no está instalado):**

- Abre Terminal.app.

- Ejecuta el siguiente comando:

```cpp
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

- Sigue las instrucciones en pantalla; es posible que debas introducir la contraseña de usuario de macOS. Después de la instalación, ejecuta los comandos indicados por la terminal para añadir Homebrew a la variable de entorno PATH `(e.g., eval "$(/opt/homebrew/bin/brew shellenv)")`. Luego cierra y vuelve a abrir la terminal.

**2.Instala Ccache:**

En la terminal, escribe:

```cpp
brew install ccache
```

**3.Instala OpenOCD:**

En la terminal, escribe:

```cpp
brew install openocd
```

**4.Verifica la instalación de OpenOCD::**

- Escribe `which openocd` y pulsa Intro.

- Si la instalación se ha realizado correctamente, este comando mostrará la ruta al ejecutable `openocd`.

</TabItem>

</Tabs>

#### Grabar el programa con West Flash

- Abre la terminal de nRF

- Introduce el comando `west flash`. Para grabar tu dispositivo, simplemente introduce el comando west flash. La ruta resaltada en rojo indica la ubicación del archivo .elf compilado. Puedes usar esta misma ruta para encontrar el archivo .hex correspondiente, adecuado para programar con un depurador J-Link.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/west_flash_1.png" style={{width:800, height:'auto'}}/></div>

:::tip
Si se produce un error de west flash, significa que hay un conflicto con el complemento CMake de VS Code y debes eliminarlo.
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/error.jpg" style={{width:800, height:'auto'}}/></div>
:::

Cuando el programa se haya grabado correctamente en la Seeed Studio XIAO nRF54L15 Sense, verás que el indicador de usuario de la placa parpadea continuamente en verde. Si observas el mismo resultado, ¡lo has conseguido!🎊

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/light3.gif" style={{width:400, height:'auto'}}/></div>

#### Explicación del programa Blinky

```cpp
/*
 * Copyright (c) 2016 Intel Corporation
 *
 * SPDX-License-Identifier: Apache-2.0
 */

#include <stdio.h>
#include <zephyr/kernel.h>
#include <zephyr/drivers/gpio.h>

/* 1000 msec = 1 sec */
#define SLEEP_TIME_MS   1000

/* The devicetree node identifier for the "led0" alias. */
#define LED0_NODE DT_ALIAS(led0)

/*
 * A build error on this line means your board is unsupported.
 * See the sample documentation for information on how to fix this.
 */
static const struct gpio_dt_spec led = GPIO_DT_SPEC_GET(LED0_NODE, gpios);

int main(void)
{
int ret;
bool led_state = true;

if (!gpio_is_ready_dt(&led)) {
  return 0;
}

ret = gpio_pin_configure_dt(&led, GPIO_OUTPUT_ACTIVE);
if (ret < 0) {
  return 0;
}

while (1) {
  ret = gpio_pin_toggle_dt(&led);
  if (ret < 0) {
    return 0;
  }

  led_state = !led_state;
  printf("LED state: %s\n", led_state ? "ON" : "OFF");
  k_msleep(SLEEP_TIME_MS);
}
return 0;
}
```

**Definición del dispositivo LED**:

- `#define LED0_NODE DT_ALIAS(led0)`: Obtiene el identificador del nodo del árbol de dispositivos para el alias "led0", lo que permite hacer referencia al LED independientemente del hardware.
- `static const struct gpio_dt_spec led = GPIO_DT_SPEC_GET(LED0_NODE, gpios)`: Crea una estructura de especificación GPIO (`led`) mediante el nodo del árbol de dispositivos, que contiene los detalles de hardware (pin y puerto) del LED. Un error de compilación aquí indica que el hardware no es compatible.

**Inicialización de la función main()**：

- **Configuración de variables**:
  - `int ret`: Almacena los valores devueltos por las funciones para comprobar si las operaciones se realizaron correctamente.
  - `bool led_state = true`: Registra el estado del LED (inicializado como "ENCENDIDO").

- **Comprobación de disponibilidad de GPIO**:
  - `if (!gpio_is_ready_dt(&led)) { return 0; }`: Comprueba si el hardware GPIO del LED está listo (por ejemplo, si el controlador está cargado). Sale si no está listo.

- **Configuración de GPIO**:
  - `ret = gpio_pin_configure_dt(&led, GPIO_OUTPUT_ACTIVE)`: Configura el pin GPIO del LED como una salida activa en nivel alto.
  - Sale en caso de fallo (`ret < 0`) para evitar operaciones no válidas.

**Bucle principal**:
Se ejecuta en un bucle infinito `while (1)` para alternar periódicamente el LED:

- **Alternar el estado del LED**:
  - `ret = gpio_pin_toggle_dt(&led)`: Invierte la salida GPIO del LED (ENCENDIDO ↔ APAGADO). Sale en caso de fallo.

- **Actualizar el seguimiento del estado**:
  - `led_state = !led_state`: Sincroniza el indicador de estado del software con el estado del hardware.

- **Registro y retardo**:
  - `printf("LED state: %s\n", led_state ? "ON" : "OFF")`: Imprime el estado actual del LED mediante la salida serie.
  - `k_msleep(SLEEP_TIME_MS)`: Hace una pausa de 1000 ms (1 segundo) mediante la función de retardo del RTOS de Zephyr, controlando la frecuencia de parpadeo.

#### Análisis detallado del funcionamiento interno de nRF Connect SDK

Si deseas comprender mejor los principios internos de nRF Connect SDK, puedes consultar los siguientes cursos:

- [**Fundamentos de nRF Connect SDK**](https://academy.nordicsemi.com/courses/nrf-connect-sdk-fundamentals/)

- [**nRF Connect SDK intermedio**](https://academy.nordicsemi.com/courses/nrf-connect-sdk-intermediate/)

- [**nRF Connect para VS Code**](https://docs.nordicsemi.com/bundle/nrf-connect-vscode/page/index.html)

</Steppers>

## Restaurar la configuración de fábrica

Para las placas XIAO nRF54L15, se proporciona un script de restablecimiento de fábrica para recuperar la placa de un estado incorrecto (por ejemplo, cuando no se puede cargar un programa debido a la protección contra escritura de la NVM interna). Este script realizará un borrado completo de la memoria flash y grabará un firmware de fábrica.
<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/Seeed-Studio/platform-seeedboards/tree/main/scripts/factory_reset" target="_blank" rel="noopener noreferrer">
    <strong><font color={'FFFFFF'} size={"4"}> Restablecimiento de fábrica</font></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div><br />

**Ubicación**
Los scripts se encuentran en el directorio scripts/factory_reset/.
**Uso**
El script creará y gestionará automáticamente un entorno virtual local de Python para instalar las herramientas necesarias, por lo que puede ejecutarse directamente.

### Windows

- Para Windows: Accede al directorio scripts/factory_reset y ejecuta:

```cpp
.\factory_reset.bat
```

### Linux-MacOS
- Para Linux y macOS: Accede al directorio scripts/factory_reset y ejecuta:

```cpp
bash factory_reset.sh
```

## Modo de conmutación inalámbrica

Este ejemplo muestra cómo controlar el conmutador de RF del Seeed Studio XIAO nRF54L15 para alternar entre la antena integrada 

:::
El siguiente ejemplo funciona tanto en PlatformIO como en nRF Connect SDK. Se puede utilizar directamente en PlatformIO, mientras que el SDK requiere añadir archivos manualmente. Consulta este [enlace](https://wiki.seeedstudio.com/es/xiao_nrf54l15_sense_getting_started/#placa-alimentada-por-batería)
:::

<div style={{textAlign:'center'}}>
    <img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/IN_antenna.png" alt="XIAO nRF54L15 BLE Advertising Power Consumption" style={{width:400, height:'auto', border:'1px solid #ccc', borderRadius:5, boxShadow:'2px 2px 8px rgba(0,0,0,0.2)'}}/>
    <p style={{fontSize:'0.9em', color:'#555', marginTop:10}}><em>Antena externa</em></p>
</div>

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/Seeed-Studio/platform-seeedboards/tree/main/examples/seeed-xiao-nrf54l15/zephyr-rfsw" target="_blank" rel="noopener noreferrer">
    <strong><font color={'FFFFFF'} size={"4"}> Descargar las bibliotecas</font></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-0.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

- Antena cerámica y antena externa.

- Pulsa el botón de usuario (SW0) para alternar entre la antena cerámica y la externa.

- El LED de usuario indica la antena seleccionada actualmente (LED encendido para la externa, LED apagado para la cerámica).

- La antena predeterminada al iniciar se puede configurar mediante prj.conf.

```cpp
/*
 * Copyright (c) 2024 Seeed Technology Co.,Ltd
 *
 * SPDX-License-Identifier: Apache-2.0
 */

#include <zephyr/kernel.h>
#include <zephyr/device.h>
#include <zephyr/drivers/gpio.h>
#include <zephyr/logging/log.h>
#include <zephyr/devicetree.h>

LOG_MODULE_REGISTER(app, CONFIG_LOG_DEFAULT_LEVEL);

/* Devicetree node identifiers */
#define RFSW_REGULATOR_NODE DT_NODELABEL(rfsw_ctl)
#define SW0_NODE            DT_ALIAS(sw0)
#define LED0_NODE           DT_ALIAS(led0)

/* State variables */
static uint8_t onoff_flag = 0;
#ifdef CONFIG_DEFAULT_ANTENNA_EXTERNAL
static bool is_external_antenna = true;
#else
static bool is_external_antenna = false;
#endif

/* GPIO device specs */
/* Manually build gpio_dt_spec for rfsw_ctl */
static const struct gpio_dt_spec rfsw_gpio = {
	.port = DEVICE_DT_GET(DT_GPIO_CTLR(RFSW_REGULATOR_NODE, enable_gpios)),
	.pin = DT_GPIO_PIN(RFSW_REGULATOR_NODE, enable_gpios),
	.dt_flags = DT_GPIO_FLAGS(RFSW_REGULATOR_NODE, enable_gpios),
};
static const struct gpio_dt_spec button = GPIO_DT_SPEC_GET(SW0_NODE, gpios);
static const struct gpio_dt_spec led = GPIO_DT_SPEC_GET(LED0_NODE, gpios);

/* Button callback data */
static struct gpio_callback button_cb_data;

/* Forward declarations */
void button_pressed(const struct device *dev, struct gpio_callback *cb, uint32_t pins);
void update_antenna_switch(void);

/* Function to update antenna switch and LED */
void update_antenna_switch(void)
{
    int ret;
    is_external_antenna = !is_external_antenna;

    if (is_external_antenna) {
        /* Switch to external antenna */
        LOG_INF("Switching to External Antenna");

        // To get a physical high level (Inactive state), we need to set the logic to '0'
        ret = gpio_pin_set_dt(&rfsw_gpio, 0); 
        if (ret < 0) {
            LOG_ERR("Error setting rfsw-ctl to physical HIGH: %d\n", ret);
        }

        // Turn on the LED (set 0 for on)
        ret = gpio_pin_set_dt(&led, 0); 
        if (ret < 0) {
            LOG_ERR("Error turning on LED: %d\n", ret);
        }

    } else {
        /* Switch back to ceramic antenna */
        LOG_INF("Switching to Ceramic Antenna");

        // To get a physical low level (Active state), we need to set the logic to '1'
        ret = gpio_pin_set_dt(&rfsw_gpio, 1); 
        if (ret < 0) {
            LOG_ERR("Error setting rfsw-ctl to physical LOW: %d\n", ret);
        }

        // Turn off the LED (set 1 for off)
        ret = gpio_pin_set_dt(&led, 1);
        if (ret < 0) {
            LOG_ERR("Error turning off LED: %d\n", ret);
        }
    }
}

/* Button pressed callback function */
void button_pressed(const struct device *dev, struct gpio_callback *cb,
                    uint32_t pins)
{
    update_antenna_switch();
}

int main(void)
{
    int ret;

    /* Check if GPIO devices are ready */
    if (!gpio_is_ready_dt(&rfsw_gpio)) {
        LOG_ERR("RF switch control GPIO not ready\n");
        return -1;
    }
    if (!gpio_is_ready_dt(&button)) {
        LOG_ERR("Button GPIO not ready\n");
        return -1;
    }
    if (!gpio_is_ready_dt(&led)) {
        LOG_ERR("LED GPIO not ready\n");
        return -1;
    }

    /* Configure GPIO pins */
    ret = gpio_pin_configure_dt(&rfsw_gpio, GPIO_OUTPUT);
    if (ret < 0) {
        LOG_ERR("Error configuring rfsw-ctl: %d\n", ret);
        return ret;
    }

    /* Configure LED as output, default off */
    ret = gpio_pin_configure_dt(&led, GPIO_OUTPUT_ACTIVE);
    if (ret < 0) {
        LOG_ERR("Error configuring LED: %d\n", ret);
        return ret;
    }

    /* Set initial LED state based on antenna selection */
    if (is_external_antenna) {
        // External antenna
        LOG_INF("Initial state: External Antenna");
        ret = gpio_pin_set_dt(&rfsw_gpio, 0);
        if (ret < 0) {
            LOG_ERR("Error setting rfsw-ctl to physical HIGH: %d\n", ret);
        }
        ret = gpio_pin_set_dt(&led, 0);  // Turn on LED
        if (ret < 0) {
            LOG_ERR("Error turning on LED: %d\n", ret);
        }
    } else {
        // Ceramic antenna
        LOG_INF("Initial state: Ceramic Antenna");
        ret = gpio_pin_set_dt(&rfsw_gpio, 1);
        if (ret < 0) {
            LOG_ERR("Error setting rfsw-ctl to physical LOW: %d\n", ret);
        }
        ret = gpio_pin_set_dt(&led, 1);  // Turn off LED
        if (ret < 0) {
            LOG_ERR("Error turning off LED: %d\n", ret);
        }
    }

    /* Configure button as input */
    ret = gpio_pin_configure_dt(&button, GPIO_INPUT);
    if (ret < 0) {
        LOG_ERR("Error configuring button: %d\n", ret);
        return ret;
    }

    /* Configure button interrupt */
    ret = gpio_pin_interrupt_configure_dt(&button, GPIO_INT_EDGE_TO_ACTIVE);
    if (ret < 0) {
        LOG_ERR("Error configuring button interrupt: %d\n", ret);
        return ret;
    }

    /* Initialize button callback */
    gpio_init_callback(&button_cb_data, button_pressed, BIT(button.pin));
    gpio_add_callback(button.port, &button_cb_data);

    LOG_INF("Antenna switch example started. Press SW0 to switch.\n");
    return 0;
}
```

:::tip
Si deseas alternar entre la antena externa y la interna, debes modificar el archivo zephyr/prj.conf.,
Descomenta # CONFIG_DEFAULT_ANTENNA_EXTERNAL=y para habilitar la antena externa. Si utilizas la antena interna, comenta la línea.
:::

```cpp
CONFIG_GPIO=y
CONFIG_SERIAL=y
CONFIG_LOG=y
CONFIG_CONSOLE=y
CONFIG_UART_CONSOLE=y
CONFIG_SHELL_BACKEND_SERIAL=y
CONFIG_SHELL_BACKEND_DUMMY=n
CONFIG_PM_DEVICE=y
CONFIG_NRFX_POWER=y
CONFIG_POWEROFF=y

CONFIG_BT=y
CONFIG_BT_PERIPHERAL=y
CONFIG_BT_DEVICE_NAME="zephyr-ble"

# Enable this option to default to external antenna
# CONFIG_DEFAULT_ANTENNA_EXTERNAL=y
```



## Acceder a los pines J-Link para grabar un programa

Si deseas utilizar JLink para programar, puedes seguir los pasos que se indican a continuación. Sin embargo, te recomendamos utilizar el puerto serie integrado en la placa Seeed Stduio XIAO nRF54L15 para programar, ya que será mucho más cómodo.

**Hardware necesario**

- [Seeed Studio XIAO nRF54L15](https://www.seeedstudio.com/Seeed-XIAO-BLE-Sense-nRF52840-p-5253.html)
- [Jlink](https://www.segger.com/downloads/jlink/)

:::tip
Debes descargar la versión más reciente de J-Link para contar con compatibilidad con la placa del modelo nRF54L15.
:::

**Software necesario**

Es necesario descargar el software [Segger](https://www.segger.com/downloads/jlink/) desde el sitio web.

- **Paso 1.** Utiliza Jlink para conectar los siguientes pines:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/j_link.png" alt="pir" width={250} height="auto" /></p>

- **Paso 2.** Inicia J-Flash y busca nRF54L15_M33 para crear un proyecto nuevo:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/j_link4.jpg" alt="pir" width={700} height="auto" /></p>

- **Paso 3.** Haz clic en "Target" y luego selecciona "Connect".

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/j_link3.jpg" alt="pir" width={700} height="auto" /></p>

- **Paso 4.** Arrastra el archivo bin o [hex](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/zephyr.hex) al software. Luego pulsa F4 y F5 en ese orden. La reprogramación habrá finalizado.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/j_link2.jpg" alt="pir" width={700} height="auto" /></p>

## Placa alimentada por batería

El XIAO nRF54L15 tiene un chip de gestión de energía integrado que permite alimentarlo de forma independiente mediante una batería o cargar la batería a través de su puerto USB.

Si deseas conectar una batería al XIAO, te recomendamos adquirir una batería de litio recargable de 3,7 V de calidad. Al soldar la batería, ten cuidado de distinguir entre los terminales positivo y negativo.

<div style={{textAlign:'center'}}>
    <img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/battery_connect.jpg" alt="XIAO nRF54L15 BLE Advertising Power Consumption" style={{width:500, height:'auto', border:'1px solid #ccc', borderRadius:5, boxShadow:'2px 2px 8px rgba(0,0,0,0.2)'}}/>
    <p style={{fontSize:'0.9em', color:'#555', marginTop:10}}><em>Esquema de conexión de la batería</em></p>
</div>

**Instrucciones para el uso de baterías:**

1. Utiliza baterías homologadas que cumplan las especificaciones.
2. Puedes conectar XIAO al ordenador mediante un cable de datos mientras utilizas la batería. XIAO incorpora un chip de protección de circuitos que garantiza la seguridad.
3. El XIAO nRF54L15 no tendrá ningún LED encendido cuando funcione con batería (a menos que hayas escrito un programa específico). No determines si el XIAO nRF54L15 está funcionando por el estado del LED; compruébalo según el comportamiento de tu programa.

También hemos incorporado un indicador luminoso rojo que informa al usuario del estado actual de carga de la batería.

<!-- 1. Cuando el XIAO nRF54L15 no está conectado a la batería, la luz roja se enciende al conectar el cable Type-C y se apaga después de 30 segundos.
2. La luz roja parpadea cuando la batería está conectada y se conecta el cable Type-C para cargarla.
3. Cuando la batería se carga por completo mediante Type-C, la luz roja se apaga. -->

:::caution
Al soldar, ten cuidado de no cortocircuitar los terminales positivo y negativo ni quemar la batería y el equipo.
:::

### Guía de alimentación

La siguiente tabla resume qué entradas de alimentación mantienen activo el coprocesador SAMD11 de depuración/UART integrado en la revisión anterior del hardware y en la V1.2.

| Fuente de alimentación | SAMD11 de la revisión anterior | SAMD11 de la V1.2 | Indicaciones |
| --- | --- | --- | --- |
| USB-C de 5 V | Alimentado | Alimentado | Utilízalo para programar, usar el puerto serie USB y cargar una batería conectada. |
| Pin lateral <code>5V</code> / <code>VBUS</code> | Sin alimentación activa | Alimentado | Acepta una entrada regulada de 5 V. En la V1.2, esta vía también alimenta el cargador, por lo que se puede cargar una batería conectada. |
| Contactos traseros <code>BAT</code> | Sin alimentación activa | Sin alimentación activa | Conecta una batería recargable de Li-ion/LiPo de una celda y 3,7 V con la polaridad correcta. Utiliza esta entrada para el funcionamiento autónomo con batería y la medición de bajo consumo. |

- En la V1.2, cuando la placa se alimenta únicamente a través de los contactos BAT, el pin lateral <code>5V</code> / <code>VBUS</code> no proporciona una salida utilizable de 5 V.
- En la revisión anterior del hardware, cuando la placa se alimenta únicamente con una batería, el pin lateral de 5 V puede mostrar una tensión cercana a la de la batería, pero no es una salida estable de 5 V.
- Para realizar mediciones de bajo consumo en la V1.2, alimenta la placa a través de los contactos traseros BAT con una fuente nominal de 3,7 V y desconecta USB-C, el pin lateral 5V/VBUS y cualquier otra conexión externa en la vía de carga de la batería.

La corriente de carga configurada en el esquema de la V1.2 es de 200 mA; la corriente de carga real depende del estado de carga.

### Detección de la tensión de la batería
:::tip

En la V1.2, el UM3204H integrado aísla las señales entre el nRF54L15 y el SAMD11, eliminando la vía de alimentación inversa por UART que aborda la solución alternativa descrita a continuación. El firmware de la V1.2 utilizado con batería no necesita desactivar UART únicamente por este antiguo problema de arranque en frío. Cuando la placa se alimenta solo a través de BAT, el SAMD11 integrado no recibe alimentación activa; utiliza un depurador SWD externo compatible con RTT si necesitas registros.

:::

<strong>Revisión anterior del hardware: solución alternativa histórica para UART</strong>

Si una placa de la revisión anterior arranca mediante USB-C, pero no arranca después de desconectar completamente la alimentación y volver a conectar solo la batería, comprueba si el firmware habilita la UART integrada de conversión USB a serie. En el hardware anterior, las señales UART del nRF54L15 y del SAMD11 están conectadas directamente. Cuando solo se alimenta mediante BAT, el SAMD11 sin alimentación puede recibir alimentación inversa a través de esas señales e interferir con el arranque en frío. Esto afecta únicamente a la UART integrada de conversión USB a serie y depuración, no a los pines laterales UART de usuario <code>D6/TX</code> y <code>D7/RX</code>.

Para conservar los registros durante la depuración en banco mediante USB y, al mismo tiempo, generar una compilación para batería destinada al hardware anterior, gestiona dos configuraciones de compilación:

<strong>Escenario A: depuración en banco mediante USB (revisión anterior del hardware)</strong>

Crea un archivo llamado <code>prj_uart.conf</code> en el directorio de tu proyecto para habilitar temporalmente UART durante la depuración.

```ini
# Enable UART for USB debugging (earlier hardware revision)
CONFIG_SERIAL=y
CONFIG_UART_CONSOLE=y
```

Compila con la configuración superpuesta:

```bash
west build -p always -d build_uart -b xiao_nrf54l15/nrf54l15/cpuapp . -DOVERLAY_CONFIG="prj_uart.conf"
```

<strong>Escenario B: uso con batería (revisión anterior del hardware)</strong>

Modifica el archivo principal <code>prj.conf</code> para desactivar UART en la compilación para batería.

```ini
CONFIG_SERIAL=n
CONFIG_UART_CONSOLE=n

# Optional: view logs through an SWD debugger with RTT support
CONFIG_USE_SEGGER_RTT=y
CONFIG_RTT_CONSOLE=y
CONFIG_LOG=y
CONFIG_LOG_BACKEND_RTT=y
```

Compila normalmente sin la configuración superpuesta:

```bash
west build -p always -d build_batt -b xiao_nrf54l15/nrf54l15/cpuapp .
```

:::caution
<code>CONFIG_SERIAL=n</code> también desactiva otros periféricos UART utilizados por la aplicación. Aplica esta configuración únicamente a la compilación para uso con batería de la revisión anterior del hardware. No es necesaria en la V1.2 solo para solucionar el antiguo problema de alimentación inversa del SAMD11.
:::

El XIAO nRF54L15 integra una función de detección de la tensión de la batería que permite gestionar eficientemente las mediciones de alimentación mediante el interruptor de carga TPS22916CYFPR. Esta guía se centrará en analizar la implementación de software de la detección de la batería **(especialmente el código de main.c)** y te mostrará cómo implementar y utilizar fácilmente esta función en un entorno PlatformIO, evitando la complejidad del Zephyr NCS SDK.

<div style={{textAlign:'center'}}>
    <img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/battery_A.png" alt="XIAO nRF54L15 BLE Advertising Power Consumption" style={{width:600, height:'auto', border:'1px solid #ccc', borderRadius:5, boxShadow:'2px 2px 8px rgba(0,0,0,0.2)'}}/>
    <p style={{fontSize:'0.9em', color:'#555', marginTop:10}}><em>Esquema de detección de la batería</em></p>
</div>

Función del chip TPS22916CYFPR:

- Es un interruptor de alimentación inteligente que controla la conexión y desconexión de la tensión de la batería según sea necesario. Cuando es necesario medir la tensión de la batería, se activa y conecta la batería al circuito divisor de tensión; cuando no es necesario medirla, se desactiva y la desconecta.

- ¿Para qué sirve esta función?
Mediante este mecanismo de conmutación bajo demanda, el chip reduce considerablemente el consumo de corriente innecesario y prolonga eficazmente la vida útil de la batería. En combinación con el circuito divisor de tensión posterior y el ADC (convertidor analógico-digital) del nRF54L15, el XIAO nRF54L15 puede supervisar con precisión la carga restante de la batería, lo que permite optimizar considerablemente la autonomía de aplicaciones de bajo consumo alimentadas por batería, como los dispositivos IoT.

:::note
El siguiente código de ejemplo está diseñado para PlatformIO, pero también es compatible con nRF Connect SDK.

Uso de XIAO nRF54L15 en PlatformIO
Si deseas utilizar XIAO nRF54L15 en PlatformIO, consulta este tutorial para configurarlo: [Configuración de XIAO nRF54L15 en PlatformIO](https://wiki.seeedstudio.com/es/xiao_nrf54l15_with_platform_io/).

:::
<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/Seeed-Studio/platform-seeedboards/tree/main/examples/seeed-xiao-nrf54l15/zephyr-battery" target="_blank" rel="noopener noreferrer">
    <strong><font color={'FFFFFF'} size={"4"}> Descargar la biblioteca</font></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div><br />

### Añadir una configuración superpuesta y modificar el archivo conf

Si deseas utilizar esta rutina de batería en nRF Connect SDK, debes añadir app.overlay y modificar el archivo prj.conf.

- Crea un archivo llamado `app.overlay` en el directorio del proyecto. Después, pega el siguiente código en él y, por último, pulsa Ctrl + S para guardarlo.

  - El archivo de configuración superpuesta amplía la capa de descripción del hardware y personaliza las conexiones físicas del hardware mediante el árbol de dispositivos. No modifica la lógica del código, sino que declara los detalles reales del hardware para garantizar que el controlador pueda inicializar correctamente el dispositivo físico.
<br />
  <details>

  <summary>Código de app.overlay</summary>

  ```cpp
  / {
  /*
    * @brief Device Tree Overlay for XIAO nRF54L15
    *
    * This file customizes the base board device tree to configure
    * peripherals for a specific application, including:
    * - User-defined ADC channels
    * - PWM-controlled LED
    * - Buttons and a relay
    * - E-paper display (UC8179) via SPI
    * - OLED display (SSD1306) via I2C
    *
    * To switch between the two displays, simply uncomment one and comment
    * out the other in the "chosen" node below.
    */

  /************************************************************
    * Aliases for easy access to devices in application code
    ************************************************************/
  aliases {
    pwm-led = &pwm0_led0;
    sw1 = &xiao_button0;
    relay0 = &xiao_relay0;
  };

  /************************************************************
    * Display selection (choose one if multiple)
    ************************************************************/
  chosen {
    zephyr,display = &uc8179_7inch5_epaper_gdew075t7;
    zephyr,display = &ssd1306_128x64;
  };

  /************************************************************
    * PWM LED, Button, and Relay configuration
    ************************************************************/
  pwm_leds {
    compatible = "pwm-leds";
    pwm0_led0: my_pwm_led {
      // PWM channel 0 on PWM instance 20
      // PWM_MSEC(20) sets a period of 20ms
      pwms = <&pwm20 0 PWM_MSEC(20) PWM_POLARITY_NORMAL>;
      status = "okay";
    };
  };

  buttons {
    compatible = "gpio-keys";
    xiao_button0: button_0 {
      // Connect to the XIAO nRF54L15 pin D1
      // GPIO_PULL_UP ensures the pin is high when the button is not pressed
      // GPIO_ACTIVE_LOW means the button press drives the pin low
      gpios = <&xiao_d 1 (GPIO_PULL_UP | GPIO_ACTIVE_LOW)>;
      zephyr,code = <INPUT_KEY_0>;
    };
  };

  relay {
    compatible = "gpio-leds";
    xiao_relay0: relay_0 {
      // Connect to the XIAO nRF54L15 pin D0
      gpios = <&xiao_d 0 GPIO_ACTIVE_HIGH>;
    };
  };

  /************************************************************
    * Local nodes that don't modify existing ones
    ************************************************************/
  zephyr,user {
    io-channels = <&adc 0>, <&adc 1>, <&adc 2>, <&adc 3>,
            <&adc 4>, <&adc 5>, <&adc 6>, <&adc 7>;
  };

  // MIPI-DBI SPI interface for the E-paper display
  mipi_dbi_xiao_epaper {
    compatible = "zephyr,mipi-dbi-spi";
    spi-dev = <&xiao_spi>;
    // D3 pin for Data/Command control
    dc-gpios = <&xiao_d 3 GPIO_ACTIVE_HIGH>;
    // D0 pin for Reset
    reset-gpios = <&xiao_d 0 GPIO_ACTIVE_LOW>;
    write-only;
    #address-cells = <1>;
    #size-cells = <0>;

    uc8179_7inch5_epaper_gdew075t7: uc8179@0 {
      compatible = "gooddisplay,gdew075t7", "ultrachip,uc8179";
      // Max SPI frequency for the display
      mipi-max-frequency = <4000000>;
      reg = <0>;
      width = <800>;
      height = <480>;
      // D2 pin for Busy signal from the display
      busy-gpios = <&xiao_d 2 GPIO_ACTIVE_LOW>;
      softstart = [17 17 17 17];
      full {
        pwr = [07 07 3f 3f];
        cdi = <07>;
        tcon = <0x22>;
      };
    };
  };
  };

  /************************************************************
  * Device fragments (modifying nodes from the base board DTS)
  ************************************************************/
  // PWM instance 20
  &pwm20 {
  status = "okay";
  pinctrl-0 = <&pwm20_default>;
  pinctrl-1 = <&pwm20_sleep>;
  pinctrl-names = "default", "sleep";
  };

  // GPIO pin control
  &pinctrl {
  pwm20_default: pwm20_default {
    group1 {
      // Configure PWM channel 0 on P1.04 pin (Pin D0)
      psels = <NRF_PSEL(PWM_OUT0, 1, 4)>;
    };
  };

  pwm20_sleep: pwm20_sleep {
    group1 {
      psels = <NRF_PSEL(PWM_OUT0, 1, 4)>;
      low-power-enable;
    };
  };
  };

  // PDM instance 20 for DMIC
  dmic_dev: &pdm20 {
  status = "okay";
  };

  // Power configuration
  &pdm_imu_pwr {
  /delete-property/ regulator-boot-on;
  };

  // UART instance 20
  &uart20 {
  current-speed = <921600>;
  };

  // SPI peripheral
  &xiao_spi {
  status = "okay";
  // D1 pin for Chip Select
  cs-gpios = <&xiao_d 1 GPIO_ACTIVE_LOW>;
  };

  // I2C peripheral
  &xiao_i2c {
  status = "okay";
  zephyr,concat-buf-size = <2048>;

  ssd1306_128x64: ssd1306@3c {
    compatible = "solomon,ssd1306fb";
    reg = <0x3c>;
    width = <128>;
    height = <64>;
    segment-offset = <0>;
    page-offset = <0>;
    display-offset = <0>;
    multiplex-ratio = <63>;
    segment-remap;
    com-invdir;
    prechargep = <0x22>;
  };
  };
  ```

  </details>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/add_overlay1.png" style={{width:800, height:'auto'}}/></div>

- Añade el siguiente contenido al archivo prj.conf

  - prj.conf es el archivo de configuración principal del proyecto Zephyr. El sistema Kconfig lo gestiona para seleccionar las funciones de software durante la compilación. Determina qué controladores (como ADC, pantalla y Bluetooth), middleware (como LVGL) y servicios del sistema (como registro y gestión de memoria) se incluyen en el firmware, y establece sus parámetros de comportamiento (como el nivel de registro y el tamaño del montón). Por último, pulsa Ctrl + S para guardar.
<br />
  <details>

  <summary>Código de prj.conf</summary>

    ```python
    # =========================================================
    # Basic system configuration
    # =========================================================
    CONFIG_GPIO=y
    CONFIG_I2C=y
    CONFIG_ADC=y
    CONFIG_ADC_ASYNC=y
    CONFIG_PWM=y
    CONFIG_SENSOR=y
    CONFIG_INPUT=y

    # =========================================================
    # Power management
    # =========================================================
    CONFIG_PM_DEVICE=y
    CONFIG_NRFX_POWER=y
    CONFIG_POWEROFF=y
    CONFIG_HWINFO=y
    CONFIG_CRC=y

    # =========================================================
    # Serial port and console configuration
    # =========================================================
    CONFIG_SERIAL=y
    CONFIG_CONSOLE=y
    CONFIG_STDOUT_CONSOLE=y
    CONFIG_UART_CONSOLE=y
    CONFIG_UART_ASYNC_API=y
    CONFIG_UART_INTERRUPT_DRIVEN=y
    CONFIG_UART_NRFX_UARTE_ENHANCED_RX=y
    CONFIG_CBPRINTF_FP_SUPPORT=y

    # =========================================================
    # Log and Debugging
    # =========================================================
    CONFIG_LOG=y
    CONFIG_LOG_PRINTK=y
    CONFIG_LOG_MODE_IMMEDIATE=y
    CONFIG_LOG_DEFAULT_LEVEL=3
    CONFIG_PWM_LOG_LEVEL_DBG=y
    CONFIG_PRINTK=y

    # =========================================================
    #  Memory and Stack
    # =========================================================
    CONFIG_MAIN_STACK_SIZE=4096
    CONFIG_HEAP_MEM_POOL_SIZE=16384
    CONFIG_NEWLIB_LIBC=y
    CONFIG_NEWLIB_LIBC_FLOAT_PRINTF=y

    # =========================================================
    # Bluetooth configuration
    # =========================================================
    CONFIG_BT=y
    CONFIG_BT_PERIPHERAL=y
    CONFIG_BT_DEVICE_NAME="zephyr-ble"

    # =========================================================
    # Audio configuration
    # =========================================================
    CONFIG_AUDIO=y
    CONFIG_AUDIO_DMIC=y

    # =========================================================
    # Display and Graphics
    # =========================================================
    CONFIG_DISPLAY=y
    CONFIG_MIPI_DBI_SPI=y
    CONFIG_SSD1306=y
    CONFIG_CHARACTER_FRAMEBUFFER=y

    # LVGL Graphics Library
    CONFIG_LVGL=y
    CONFIG_LV_Z_MEM_POOL_SIZE=49152
    CONFIG_LV_Z_SHELL=y
    CONFIG_LV_USE_MONKEY=y
    CONFIG_LV_USE_LABEL=y
    CONFIG_LV_COLOR_DEPTH_1=y
    CONFIG_LV_FONT_MONTSERRAT_12=y
    CONFIG_LV_FONT_MONTSERRAT_14=y
    CONFIG_LV_FONT_MONTSERRAT_16=y
    CONFIG_LV_FONT_MONTSERRAT_18=y
    CONFIG_LV_FONT_MONTSERRAT_24=y
    CONFIG_LV_USE_FONT_COMPRESSED=y

    # =========================================================
    # Shell configuration
    # =========================================================
    CONFIG_SHELL=y
    CONFIG_SHELL_BACKEND_DUMMY=y
    ```

  </details>

  <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/add_prj1.png" style={{width:800, height:'auto'}}/></div>

### Código principal

```cpp
#include <inttypes.h>
#include <stddef.h>
#include <stdint.h>
#include <zephyr/device.h>
#include <zephyr/devicetree.h>
#include <zephyr/drivers/regulator.h>
#include <zephyr/drivers/adc.h>
#include <zephyr/kernel.h>


#if !DT_NODE_EXISTS(DT_PATH(zephyr_user)) || \
 !DT_NODE_HAS_PROP(DT_PATH(zephyr_user), io_channels)
#error "No suitable devicetree overlay specified"
#endif

#define DT_SPEC_AND_COMMA(node_id, prop, idx) \
 ADC_DT_SPEC_GET_BY_IDX(node_id, idx),

/* Data of ADC io-channels specified in devicetree. */
static const struct adc_dt_spec adc_channels[] = {
 DT_FOREACH_PROP_ELEM(DT_PATH(zephyr_user), io_channels,
       DT_SPEC_AND_COMMA)};

static const struct device *const vbat_reg = DEVICE_DT_GET(DT_NODELABEL(vbat_pwr));

int main(void)
{
 int err;
 uint16_t buf;
 int32_t val_mv;
 struct adc_sequence sequence = {
  .buffer = &buf,
  /* buffer size in bytes, not number of samples */
  .buffer_size = sizeof(buf),
 };

 regulator_enable(vbat_reg);
 k_sleep(K_MSEC(100));

 /* Configure channels individually prior to sampling. */
 if (!adc_is_ready_dt(&adc_channels[7]))
 {
  printf("ADC controller device %s not ready\n", adc_channels[7].dev->name);
  return 0;
 }

 err = adc_channel_setup_dt(&adc_channels[7]);
 if (err < 0)
 {
  printf("Could not setup channel #7 (%d)\n", err);
  return 0;
 }

 (void)adc_sequence_init_dt(&adc_channels[7], &sequence);

 err = adc_read_dt(&adc_channels[7], &sequence);
 if (err < 0)
 {
  printf("Could not read (%d)\n", err);
  return 0;
 }

 /*
  * If using differential mode, the 16 bit value
  * in the ADC sample buffer should be a signed 2's
  * complement value.
  */
 if (adc_channels[7].channel_cfg.differential)
 {
  val_mv = (int32_t)((int16_t)buf);
 }
 else
 {
  val_mv = (int32_t)buf;
 }
 err = adc_raw_to_millivolts_dt(&adc_channels[7],
           &val_mv);
 /* conversion to mV may not be supported, skip if not */
 if (err < 0)
 {
  printf(" value in mV not available\n");
 }
 else
 {
  printf("bat vol = %" PRId32 " mV\n", val_mv * 2);
 }

 regulator_disable(vbat_reg);
 return 0;
}
```

## Preguntas frecuentes sobre las revisiones de hardware

<p><strong>P1: ¿Cómo identifico la V1.2?</strong></p>
<p>Busca la serigrafía <code>v1.2</code> impresa en la parte posterior de la PCB. No determines la versión a partir de la fecha de compra.</p>



<p><strong>P2: ¿Qué cambió en la V1.2?</strong></p>
<p>La V1.2 añade aislamiento a las señales UART entre nRF54L15 y SAMD11, rediseña la conmutación de alimentación USB/VBUS/BAT, añade los condensadores de adaptación NFC C21/C26, ajusta los circuitos de indicación de carga y medición de batería, y cambia de lugar las almohadillas posteriores <code>3V3</code>, <code>RST2</code>, <code>SWCLK2</code> y <code>SWDIO2</code>.</p>



<p><strong>P3: ¿Por qué una placa anterior puede fallar al arrancar en frío con batería cuando UART está habilitado?</strong></p>
<p>En el hardware anterior, las señales UART del conversor USB a serie integrado están conectadas directamente, y un SAMD11 sin alimentación puede recibir alimentación inversa a través de ellas durante el arranque en frío solo con BAT. Consulta la solución alternativa para la revisión de hardware anterior indicada arriba. Esto solo afecta a la UART integrada de conversión USB a serie y depuración, no a los pines UART de usuario laterales <code>D6/TX</code> y <code>D7/RX</code>.</p>



<p><strong>P4: ¿Cómo debo alimentar la V1.2 para realizar mediciones de bajo consumo?</strong></p>
<p>Alimenta la placa a través de las almohadillas BAT posteriores con una fuente nominal de 3,7 V y desconecta USB-C y el pin lateral 5V/VBUS. En la variante Sense, registra si la IMU y el micrófono están habilitados.</p>



<p><strong>P5: ¿Puedo reutilizar una distribución de pines o una aplicación anterior?</strong></p>
<p>Las definiciones de las señales de los conectores laterales no han cambiado, por lo que las aplicaciones anteriores que los utilizan suelen seguir siendo compatibles. Las sondas posteriores, los dispositivos de prueba, las almohadillas de depuración y la ruta de alimentación deben comprobarse con el diagrama de la revisión correspondiente.</p>



<p><strong>P6: ¿Puede el pin lateral 5V/VBUS alimentar y cargar una placa V1.2?</strong></p>
<p>Sí, el pin acepta una entrada regulada de 5 V. En la V1.2, el cargador también se alimenta desde VBUS, por lo que se puede cargar una batería conectada. No es una salida de 5 V cuando se utiliza solo la batería.</p>

## Recursos

### Seeed Studio XIAO nRF54L15

**Diseño de hardware**
- **📄[Hoja de datos]** [Hoja de datos de Nordic nRF54L15](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Nordic_nRF54L15_Datasheet_v1.0.pdf )
- **📄[Esquema]** [Esquema de XIAO nRF54L15 (V1.2)](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/res/202004629_XIAO_nRF54L15_V1.2_SCH_260605.pdf.pdf )
- 📄 [Esquema] [Esquema de XIAO nRF54L15 (V0.9, anterior)](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/nRF54L15_Schematic.pdf)
- **🗃️[Archivos de diseño de PCB]** [Proyecto KiCad de XIAO nRF54L15](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/res/202004629_XIAO_nRF54L15_V1.2_SCH_&PCB_260605.zip )
- **🗃️[Bibliotecas de diseño de PCB]** 
  - [Huellas de KiCad de XIAO Serie](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip )
  - [Símbolos esquemáticos de KiCad de XIAO Serie](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip )
- **📄[Diagrama de pines]** [Hoja de distribución de pines de XIAO nRF54L15](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15datasheet.xlsx )

**Diseño mecánico**
- **🗃️[Dimensiones 2D]** [Dimensiones de XIAO nRF54L15 en DXF](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/nRF54L15(Sense)_DXF.zip )

### Seeed Studio XIAO nRF54L15 Sense

**Diseño de hardware**
- **📄[Hoja de datos]** [Hoja de datos de Nordic nRF54L15](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Nordic_nRF54L15_Datasheet_v1.0.pdf )
- **📄[Esquema]** [Esquema de XIAO nRF54L15 Sense (V1.2)](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/res/202004618_XIAO_nRF54L15_Sense_V1.2_SCH_260605.pdf.pdf )
- 📄 [Esquema] [Esquema de XIAO nRF54L15 Sense (V0.9, anterior)](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/nRF54L15_Sense_Schematic.pdf)
- **🗃️[Archivos de diseño de PCB]** 
  - [Proyecto KiCad de XIAO nRF54L15 Sense](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/res/202004618_XIAO%20nRF54L15_Sense_V1.2_SCH_&_PCB_260605.zip )
  - [Proyecto Flux.ai de XIAO nRF54L15 Sense](https://www.flux.ai/seeedstudio/seeed-studio-xiao-nrf54l15-sense )
- **🗃️[Bibliotecas de diseño de PCB]** 
  - [Huellas de KiCad de XIAO Serie](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip )
  - [Símbolos SCH de KiCad para XIAO Serie](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip )
- **🗃️[Diagrama de pines]** [Hoja de distribución de pines de XIAO nRF54L15 Sense](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15datasheet.xlsx )

**Mecánica**
- **📄[Dimensiones 2D]** [Dimensiones de XIAO nRF54L15 Sense en DXF](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/nRF54L15(Sense)_DXF.zip )
- **🗃️[Dimensiones 3D]** [Dimensiones 3D de XIAO nRF54L15 Sense](https://grabcad.com/library/seeed-studio-xiao-nrf54l15-sense-1 )

<JetsonLeadQuote
  buttonText="Request Quote of Customization"
  imageSrc="https://files.seeedstudio.com/wiki/JetsonLeadQuote-Component/Seeed_Studio_XIAO.jpg"
  imageAlt="Request Quote for XIAO"
  triggerValue={typeof window !== 'undefined' ? window.location.href : ''}
/>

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
