---
description: El reComputer R1100 es una puerta de enlace y controlador IoT con capacidades de IA, basado en Raspberry Pi CM4. Con 2 GB de RAM, 8 GB de eMMC, Ethernet dual, USB, RS485, RS232, DI/DO y conectividad inalámbrica (4G, LoRa®, Wi-Fi/BLE), es ideal para la automatización industrial y la computación en el borde.
title: Primeros pasos con reComputer R1100
keywords:
  - Raspberry pi
  - Controlador de borde
  - reComputer R1100
image: https://files.seeedstudio.com/wiki/R1100/recomputer2.jpg
slug: /recomputer_r1100_intro
sku: 113991334,113991374,113991375
last_update:
  date: 2/25/2024
  author: Kasun Thushara
createdAt: '2025-02-27'
updatedAt: '2026-05-21'
url: https://wiki.seeedstudio.com/es/recomputer_r1100_intro/
---

import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

## Descripción general

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/reComputer-R1125-1.jpg" style={{width:800, height:'auto'}}/></div>

El reComputer R1100, basado en Raspberry Pi CM4, es una versátil puerta de enlace IoT de borde con capacidades de IA. Cuenta con una amplia gama de interfaces industriales, que incluyen **2x Ethernet, 2x USB, 2x RS485, 2x RS232, 2x DI y 2x DO**, además de opciones flexibles de conectividad inalámbrica como **4G, LoRa® y Wi-Fi/BLE**. Estas características lo convierten en una opción ideal para diversas aplicaciones industriales.
La reComputer R1100 Serie se utiliza ampliamente en aplicaciones IoT, como la **adquisición de datos y supervisión de procesos, el control de automatización y robótica, la fabricación inteligente y las comunicaciones y redes industriales**. Su tamaño compacto, flexibilidad, bajo coste y capacidad de programación ofrecen un sólido soporte para la **automatización, los sistemas IoT y mucho más**.

:::note
Opciones de personalización disponibles: branding del logotipo, embalaje y flasheo de firmware.
:::

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-R1124-10-p-6257.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong></a>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/fusion_branding_firmware.html?utm_source=wiki&utm_medium=button" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}>Personaliza ahora ➜</font></span></strong></a>
</div>

## Características

**Diseñado para sistemas de automatización e IoT**  

- Compatible con los protocolos **BACnet, Modbus RTU, Modbus TCP/IP y KNX**  
- Compatible con **Node-RED, CODESYS, Balena y más**  
- **Indicadores LED en ambos lados** para comprobar rápidamente el estado  
- **Carcasa metálica resistente**, compatible con el **montaje en carril DIN y en pared**  
- Compatible con **Yocto y Buildroot** para un sistema operativo personalizado  

**Alto rendimiento**  

- Basado en **Raspberry Pi CM4**  
- **Broadcom BCM2711**, SoC **Cortex-A72 (ARM v8) de 64 bits y cuatro núcleos a 1,5 GHz**  
- Hasta **8 GB de RAM** y **32 GB de almacenamiento eMMC**  

**Amplias capacidades inalámbricas**  

- **Wi-Fi y BLE integrados en el chip**  
- **Mini-PCIe 1**: Compatible con **LTE, USB LoRa® 
- **Mini-PCIe 2**: Compatible con **SPI LoRa®, USB LoRa®

**Interfaces completas**  

- **2x RS485 (aislados), 2x RS232 (aislados), 2x puertos DI aislados, 2x puertos DO aislados**  
- **1x Ethernet 10M/100M/1000M** (compatible con **PoE**)  
- **1x Ethernet 10M/100M**  
- **1x HDMI 2.0**  
- **2x USB 2.0 tipo A**  
- **1x USB 2.0 tipo C** (consola USB para actualizaciones del sistema operativo)  
- **1x ranura para tarjeta MicroSD**  
- **1x ranura para tarjeta Nano SIM (interna)**  

**Seguridad y fiabilidad**  

- **Temporizador de vigilancia por hardware**  
- **Supercondensador SAI opcional**  
- **Carcasa metálica con paneles laterales de PC**  
- **Normas de compatibilidad electromagnética (EMC)**:  
  - **ESD**: EN61000-4-2, nivel 3  
  - **EFT**: EN61000-4-4, nivel 2  
  - **Protección contra sobretensiones**: EN61000-4-5, nivel 2  
- **Vida útil de producción**: El **reComputer R1100** seguirá en producción **al menos hasta diciembre de 2030**  

## Especificaciones

| **Parámetro**          | **Descripción** |
|------------------------|----------------|
| **Especificaciones de hardware** | |
| **Serie de productos** | R11xx-10, R11xx-00 |
| **CPU** | Raspberry Pi CM4, Cortex-A72 de cuatro núcleos a 1,5 GHz |
| **Sistema operativo** | Raspbian, Debian, Yocto, Buildroot |
| **RAM** | 1 GB / 2 GB / 4 GB / 8 GB |
| **Almacenamiento eMMC** | 8 GB / 16 GB / 32 GB |
| **Especificaciones del sistema** | |
| **Entrada de alimentación** | 9 V~36 V CC, bloque de terminales de 2 pines |
| **PoE (como dispositivo alimentado)** | PoE* de 12,95 W según la norma IEEE 802.3af |
| **Protección contra sobretensión** | 40 V |
| **Consumo de energía** | En reposo: 2,88 W; a plena carga: 5,52 W |
| **Interruptor de alimentación** | No |
| **Interruptor de reinicio** | Sí |
| **Interfaz** | |
| **Ethernet** | 1x 10/100/1000 Mbps (compatible con PoE*), 1x 10/100 Mbps IEEE 802.3/802.3u |
| **USB** | 2x USB-A 2.0 de host, 1x USB-C 2.0 (para flashear el sistema operativo) |
| **RS485** | 2x RS485 (aislados) |
| **RS232** | 2x RS232 (aislados) |
| **DI (entrada digital)** | 2x puertos DI aislados, tensión de entrada: 5~24 V CC |
| **DO (salida digital)** | 2x puertos DO aislados, tensión de salida: &lt;60 V CC |
| **Tarjeta SIM** | 1x ranura para tarjeta Nano SIM (interna) |
| **Tarjeta SD** | 1x ranura para tarjeta MicroSD |
| **SSD** | 1x ranura para SSD M.2 NVMe (2280, clave M) |
| **Indicadores LED** | 12x indicadores LED |
| **Zumbador** | 1 |
| **Botón de reinicio** | 1 |
| **HDMI** | 1x HDMI 2.0 |
| **Comunicación inalámbrica** | |
| **Wi-Fi 2,4/5,0 GHz** | Wi-Fi integrado en el chip* |
| **BLE 5.0** | BLE integrado en el chip* |
| **LoRa®** | USB LoRa®*/ SPI LoRa®* |
| **Conectividad celular 4G** | 4G LTE* |
| **Normas** | |
| **Cumplimiento de EMC** | ESD: EN61000-4-2, nivel 3; EFT: EN61000-4-4, nivel 2; sobretensión: EN61000-4-5, nivel 2 |
| **Certificación** | CE, FCC, TELEC, RoHS, REACH |
| **Condiciones ambientales** | |
| **Grado de protección** | IP40 |
| **Temperatura de funcionamiento** | -30 ~ 70 °C |
| **Humedad de funcionamiento** | 10 ~ 95 % HR |
| **Temperatura de almacenamiento** | -40 ~ 80 °C |
| **Otras características** | |
| **SAI de supercondensador** | Módulo SAI SuperCAP LTC3350* |
| **Temporizador de vigilancia por hardware** | 1 ~ 255 s |
| **RTC** | RTC de alta precisión |
| **Seguridad** | |
| **Chip de cifrado** | TPM 2.0*, ATECC608A |
| **Sistema de refrigeración** | Sin ventilador |
| **Garantía** | 2 años |
| **Vida útil de producción** | Hasta diciembre de 2030 |
| **Nota** | Las opciones marcadas con * requieren una compra adicional según la lista de accesorios. |
| **Estado de componentes e interfaces** | |
| **Reservado** | Destinado a uso o ampliación futuros. |
| **Opcional** | Componentes no esenciales que los usuarios pueden incluir o excluir. |
| **Ocupado** | Actualmente en uso y esencial para el funcionamiento del producto. |
| **Incluido** | Componentes esenciales suministrados con el paquete estándar. |

**Nota**: Las opciones marcadas con `*` requieren una compra adicional según la lista de accesorios.

## Dimensiones mecánicas  

| **Parámetro** | **Descripción** |
|--------------|----------------|
| **Dimensiones (ancho x alto x profundidad)** | 130 mm x 93 mm x 49,6 mm |
| **Carcasa** | Carcasa de aleación de aluminio 6061 con paneles laterales de PC transparente |
| **Montaje** | Carril DIN / pared |
| **Peso (neto)** | 560 g |

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/dimensions.PNG" style={{width:800, height:'auto'}}/></div>

## Descripción general del hardware

### Descripción general del sistema

#### Descripción general de las interfaces

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/interface.PNG" style={{width:800, height:'auto'}}/></div>

#### Descripción general de la placa base

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/mainboard.PNG" style={{width:800, height:'auto'}}/></div>

#### Diagrama de alimentación

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/power.PNG" style={{width:800, height:'auto'}}/></div>

El reComputer R1100 ofrece dos opciones de alimentación: un terminal de CC y un puerto PoE. De forma predeterminada, se alimenta a través del terminal de CC mediante el adaptador de corriente oficial para la región (SKU: 110061505/110061506). Como alternativa, hay disponible una fuente de alimentación PoE opcional (módulo PoE, SKU: 110991925). Esta flexibilidad permite una integración sencilla con distintas fuentes de alimentación para satisfacer diversas necesidades de aplicación.

**Terminal de alimentación de 2 pines**

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/power_terminal.PNG" style={{width:400, height:'auto'}}/></div>

El reComputer R1100 funciona con una tensión de alimentación de CC de entre 9 y 36 V, conectada mediante un bloque de terminales de alimentación de 2 pines. Para la puesta a tierra, el cable de tierra puede fijarse de forma segura al tornillo situado en la esquina superior izquierda del terminal de alimentación.

**PoE**

Con el módulo PoE instalado, el puerto ETH0 del reComputer R1100 admite alimentación PoE, lo que ofrece una forma cómoda y eficiente de alimentar el dispositivo a través de Ethernet. Esta opción simplifica la instalación y reduce el cableado, por lo que resulta ideal para aplicaciones con fuentes de alimentación limitadas o ubicaciones sin tomas de corriente fácilmente accesibles.

- **Entrada PoE**: 44~57 V (valor típico: 48 V)
- **Salida PoE**: 12 V, 1,1 A máx.

:::note
El módulo PoE incluido cumple la norma IEEE 802.3af y proporciona una potencia de salida máxima de 12,95 W. Sin embargo, para periféricos de alto consumo, como SSD o módulos 4G, la alimentación PoE puede no ser suficiente. En esos casos, se recomienda utilizar el terminal de CC para garantizar un funcionamiento estable y fiable del dispositivo.
:::

**Consumo de energía**

La siguiente tabla muestra los valores de consumo de energía del reComputer R1100 obtenidos en pruebas realizadas en el laboratorio de Seeed Studio. Ten en cuenta que estos valores son solo de referencia, ya que las variaciones en los métodos de prueba y las condiciones ambientales pueden afectar a los resultados.  

| **Estado**   | **Tensión** | **Corriente** | **Consumo de energía** | **Descripción** |
|-------------|------------|------------|----------------------|----------------|
| **Apagado** | 24 V | 51 mA | 1,224 W | Prueba de consumo de energía estático en estado de apagado y desconexión. |
| **En reposo** | 24 V | 120 mA | 2,88 W | Mide la corriente de entrada al suministrar 24 V sin ejecutar ningún programa de prueba. |
| **A plena carga** | 24 V | 230 mA | 5,52 W | La CPU funciona a plena carga mediante el comando `"stress -c 4"`, sin dispositivos externos conectados. |

 **Encendido y apagado**  
El reComputer R1100 no incluye un botón de encendido de forma predeterminada. El sistema se enciende automáticamente al conectarse a una fuente de alimentación.  

- Para apagarlo, utiliza la opción de apagado del sistema operativo y espera a que finalice el proceso antes de desconectar la alimentación.  
- Para reiniciar el sistema, simplemente vuelve a conectar la fuente de alimentación.  

Esto garantiza un funcionamiento seguro y evita posibles pérdidas de datos o problemas del sistema.

#### Diagrama de bloques

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/power_terminal.PNG" style={{width:400, height:'auto'}}/></div>

#### Diagrama IIC

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/IIC.PNG" style={{width:600, height:'auto'}}/></div>

## Descripción de las interfaces

| **Interfaz** | **Descripción** |
|--------------|----------------|
| **Ethernet** | 1 × 10/100/1000 Mbps (compatible con PoE*) , 1 × 10/100 Mbps (IEEE 802.3/802.3u) |
| **USB** | 2 × USB-A 2.0 (anfitrión) , 1 × USB-C 2.0 (para flashear el sistema operativo) |
| **RS485** | 2 × RS485 (aislados) |
| **RS232** | 2 × RS232 (aislados) |
| **DI (entrada digital)** | 2 × puertos DI aislados , tensión de entrada: 5~24 V CC |
| **DO (salida digital)** | 2 × puertos DO aislados ,  tensión de salida: < 60 V CC |
| **HDMI** | 1 × HDMI 2.0 |
| **Ranura para tarjeta SD** | Compatible con tarjetas MicroSD |
| **Ranura para tarjeta SIM** | Compatible con tarjetas Nano SIM |
| **Ranura M.2** | Compatible con SSD M.2 NVMe |
| **Indicadores LED** | 12 × indicadores LED |
| **Zumbador** | 1 |
| **Botón de reinicio** | 1 |  

### Estado de los indicadores LED

El ordenador R1100 cuenta con 12 LED para indicar el estado del sistema. Sus funciones específicas se describen en la siguiente tabla.

A continuación se muestra la tabla de **estado de los indicadores LED** en un formato estructurado:  

| **Indicador LED** | **Color** | **Estado** | **Descripción** |
|------------------|---------|-----------|----------------|
| **PWR** | Verde | Encendido | El dispositivo está conectado a la alimentación. |
| | | Apagado | El dispositivo no está conectado a la alimentación. |
| **ACT** | Verde | Parpadeando | Indica el acceso a eMMC en Linux. Si se produce un error durante el arranque, parpadea con un patrón de error (consulta la documentación de Raspberry Pi). |
| **USER** | Verde/Rojo/Azul | Definido por el usuario | El usuario puede programarlo. |
| **4G** | Verde | Encendido | La conexión de acceso telefónico se ha establecido correctamente y funciona con normalidad. |
| | | Apagado | La señal 4G no está conectada o el dispositivo no está encendido. |
| **DI1** | Verde | Encendido/Parpadeando | Señal de entrada detectada. |
| | | Apagado | No hay alimentación ni transmisión de datos. |
| **DI2** | Verde | Encendido/Parpadeando | Señal de entrada detectada. |
| | | Apagado | No hay alimentación ni transmisión de datos. |
| **DO1** | Verde | Encendido/Parpadeando | Señal de salida detectada. |
| | | Apagado | No hay alimentación ni transmisión de datos. |
| **DO2** | Verde | Encendido/Parpadeando | Señal de salida detectada. |
| | | Apagado | No hay alimentación ni transmisión de datos. |
| **COM1 (canal RS485 1)** | Verde | Encendido/Parpadeando | Recibiendo o enviando datos. |
| | | Apagado | No hay transferencia de datos en el canal RS485 1. |
| **COM2 (canal RS485 2)** | Verde | Encendido/Parpadeando | Recibiendo o enviando datos. |
| | | Apagado | No hay transferencia de datos en el canal RS485 2. |
| **COM3 (canal RS232 1)** | Verde | Encendido/Parpadeando | Recibiendo o enviando datos. |
| | | Apagado | No hay transferencia de datos en el canal RS232 1. |
| **COM4 (canal RS232 2)** | Verde | Encendido/Parpadeando | Recibiendo o enviando datos. |
| | | Apagado | No hay transferencia de datos en el canal RS232 2. |

### Códigos de estado de ACT

A continuación se muestra una tabla estructurada de los **códigos de estado de ACT**:  

| Parpadeos largos | Parpadeos cortos | Descripción del estado |
|-------------|--------------|--------------------|
| 0 | 3 | Error genérico de arranque |
| 0 | 4 | No se encontró `start*.elf` |
| 0 | 7 | No se encontró la imagen del kernel |
| 0 | 8 | Error de SDRAM |
| 0 | 9 | SDRAM insuficiente |
| 0 | 10 | En estado de detención |
| 2 | 1 | La partición no es FAT |
| 2 | 2 | Error al leer la partición |
| 2 | 3 | La partición extendida no es FAT |
| 2 | 4 | La firma o el hash del archivo no coincide (Pi 4) |
| 4 | 4 | Tipo de placa no compatible |
| 4 | 5 | Error fatal de firmware |
| 4 | 6 | Fallo de alimentación de tipo A |
| 4 | 7 | Fallo de alimentación de tipo B |

**Notas adicionales:**  

- Si el **LED ACT parpadea con un patrón regular de cuatro parpadeos**, indica que falta el código de arranque (`start.elf`).  
- Si el **LED ACT parpadea con un patrón irregular**, el proceso de arranque ha comenzado.  
- Si el **LED ACT no parpadea en absoluto**, es posible que el código de la EEPROM esté dañado. Intenta arrancar sin ningún periférico conectado.  
- Para obtener más información, consulta el **foro de Raspberry Pi**: [¿Tu Pi no arranca? (Publicación destacada sobre problemas de arranque)](https://forums.raspberrypi.com//viewtopic.php?f=28&t=58151).

**Indicador USER**

El reComputer R1100 incluye un indicador **USER**, que se puede personalizar según las necesidades del usuario.  

**Nota:**  
Para obtener información sobre las pruebas del **LED USER**, consulta [esta sección](https://wiki.seeedstudio.com/es/recomputer_r1100_configure_system/#controlar-indicadores-LED).

### Zumbador

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/buzzer.PNG" style={{width:600, height:'auto'}}/></div>

El reComputer R1100 está equipado con un zumbador activo que se puede utilizar para alarmas y notificaciones de eventos.  

Para comprobar el GPIO correspondiente a **Buzzer_EN**, introduce el siguiente comando en la terminal:  

```
cat /sys/kernel/debug/gpio
```

Esto mostrará **gpio587** como el GPIO asignado al zumbador.  

**Nota:**  
Para obtener información sobre las **pruebas del zumbador**, consulta [esta sección](https://wiki.seeedstudio.com/es/recomputer_r1100_configure_system/#control-del-zumbador-mediante-GPIO).

### RS485

La Serie reComputer R1100 cuenta con **dos puertos RS485** con **terminales Phoenix de 6 pines y paso de 3,5 mm**. Cada puerto RS485 está identificado con la serigrafía **"A/B/GND"** para facilitar su identificación.  

**Definiciones de los pines**  
Las asignaciones de los pines del terminal son las siguientes:  

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/rs485.PNG" style={{width:600, height:'auto'}}/></div>

| **ID del pin** | **Nombre del pin**  |  
|-----------|-------------|  
| 1         | RS485-1_A   |  
| 2         | RS485-2_A   |  
| 3         | RS485-1_B   |  
| 4         | RS485-2_B   |  
| 5         | GND         |  
| 6         | GND         |  

Conexión de cables
El diagrama esquemático del cableado RS485 es el siguiente:

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/rs485_connection.PNG" style={{width:600, height:'auto'}}/></div>

:::note
El embalaje del producto incluye resistencias de terminación de 120 ohmios, que se pueden utilizar según sea necesario para la comunicación RS485.
:::

Para obtener información sobre las pruebas de RS485, consulta [esta sección](https://wiki.seeedstudio.com/es/recomputer_r1100_configure_system/#pruebas-de-RS485).

### RS232

La Serie reComputer R1100 cuenta con 2 puertos RS232 con terminales Phoenix de 6 pines y paso de 3,5 mm.
La serigrafía de un puerto RS232 es **TX/RX/GND**.

**Definición de los pines**

Los pines del terminal se definen de la siguiente manera:

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/rs285.PNG" style={{width:600, height:'auto'}}/></div>

A continuación se muestra la tabla de definiciones de los pines RS232:

| **ID del pin** | **Nombre del pin**  |
|-----------|--------------|
| 13        | R232-3_RX    |
| 14        | R232-4_RX    |
| 15        | R232-3_TX    |
| 16        | R232-4_TX    |
| 17        | GND          |
| 18        | GND          |

**Conexión de cables**

El diagrama esquemático del cableado RS232 se muestra a continuación:

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/rs285_connection.PNG" style={{width:600, height:'auto'}}/></div>

:::note
Para obtener instrucciones detalladas sobre las pruebas de RS232, consulta Para obtener información sobre las pruebas de RS485, consulta [esta sección](https://wiki.seeedstudio.com/es/recomputer_r1100_configure_system/#pruebas-de-RS232).

:::

### DI (entrada digital)

La Serie reComputer R1100 incluye 2 puertos DI con terminales Phoenix de 3 pines y paso de 3,5 mm.  
La serigrafía de un puerto DI es **"DI/G_DI"**.  

**Definición de los pines**

Los pines del terminal se definen de la siguiente manera:

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/DI.PNG" style={{width:600, height:'auto'}}/></div>

A continuación se muestra la tabla de **definición de los pines DI (entrada digital)**:  

| **ID del pin** | **Nombre del pin** |
|-----------|------------|
| 7         | DI1        |
| 9         | DI2        |
| 11        | G_DI       |

**Conexión de cables**

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/DI_connect.PNG" style={{width:600, height:'auto'}}/></div>

A continuación se muestra la tabla de **parámetros DI (entrada digital)**:  

| **Parámetro**           | **Descripción**    |
|------------------------|-------------------|
| Tipo de entrada            | PNP               |
| Protección de aislamiento  | 5 kV              |
| DI a G_DI (estado encendido) | 5~30 V CC          |

:::note
Para obtener información sobre las pruebas de DI, consulta [esta sección](https://wiki.seeedstudio.com/es/recomputer_r1100_configure_system/#pruebas-de-DI-entrada-digital).
:::

### DO (salida digital)

Los equipos de la Serie reComputer R1100 incluyen 2 puertos DO con terminales Phoenix de 3 pines y paso de 3,5 mm.  La serigrafía de un puerto DO es **"DO/G_DO".**

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/DO.PNG" style={{width:600, height:'auto'}}/></div>

**Tabla de definición de los pines**

| ID del pin | Nombre del pin |  
|--------|------------|  
| 8      | DO1       |  
| 10     | DO2       |  
| 12     | G_DO      |

 **Conexión de cables**

 El diagrama esquemático del cableado de un puerto DO es el siguiente:

 <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/DO_connect.PNG" style={{width:600, height:'auto'}}/></div>

**Parámetros del puerto DO**

| Parámetro            | Descripción     |  
|----------------------|----------------|  
| Tipo de salida         | Transistor      |  
| Protección de aislamiento | 5 kV           |  
| Nota sobre la salida        | &lt; 60 V CC         |

:::note
Para obtener información sobre las pruebas de DO, consulta [esta sección](https://wiki.seeedstudio.com/es/recomputer_r1100_configure_system/#DO-salida-digital).
:::

### Interruptor de arranque

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/Boot.PNG" style={{width:200, height:'auto'}}/></div>

El interruptor de arranque del reComputer R1100 está conectado al pin nRPI_BOOT del módulo CM4. Este interruptor permite seleccionar la fuente de arranque entre eMMC y USB.  

- **Modo normal:** Coloca el interruptor **alejado** de la etiqueta "BOOT" para arrancar desde eMMC.  
- **Modo de flasheo:** Coloca el interruptor **hacia** la etiqueta "BOOT" para arrancar desde la interfaz USB tipo C y flashear la imagen del sistema.

A continuación se muestra la tabla de posiciones del interruptor de arranque y sus modos correspondientes:  

| **Posición del interruptor** | **Modo**       | **Descripción**      | **nRPI-BOOT** |
|---------------------|---------------|----------------------|---------------|
| Alejado de "BOOT"   | Modo normal    | Arranque desde eMMC       | Bajo           |
| Hacia "BOOT"     | Modo de flasheo     | Arranque desde USB        | Alto          |

### USB

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/usb.PNG" style={{width:200, height:'auto'}}/></div>

El reComputer R1100 cuenta con un puerto USB tipo C y dos puertos USB tipo A. La siguiente tabla describe sus funciones.

Esta es la tabla de los puertos USB y sus funciones:  

| **Tipo**   | **Cantidad** | **Protocolo** | **Función**   | **Descripción** |
|-----------|------------|------------|--------------|---------------|
| Tipo C   | 1          | USB 2.0    | Dispositivo USB   | Se utiliza para depurar el puerto serie, grabar imágenes, etc. |
| Tipo A   | 2          | USB 2.0    | Anfitrión USB     | Permite conectar distintos dispositivos USB, como memorias USB, teclados o ratones. |

### Ranura SD

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/SD.PNG" style={{width:200, height:'auto'}}/></div>

Los equipos de la Serie reComputer R1100 incluyen una ranura para tarjetas micro SD, que permite instalar una tarjeta micro SD para almacenar datos del usuario.

### Ranura SIM (interna)

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/simslot.PNG" style={{width:600, height:'auto'}}/></div>

La Serie reComputer R1100 incluye una ranura interna para tarjetas Nano SIM, diseñada para instalar una tarjeta Nano SIM y habilitar la conectividad 4G. La siguiente tabla muestra las diferencias de tamaño entre las tarjetas SIM estándar, Micro SIM y Nano SIM.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/SIMsizes.PNG" style={{width:400, height:'auto'}}/></div>

:::note
La versión estándar del reComputer R1100 no incluye un módulo 4G integrado. Si se necesita la función 4G, debe adquirirse un módulo 4G adicional por separado. Para obtener más información, consulta [esta sección](https://wiki.seeedstudio.com/es/recomputer_r1100_intro/#interfaces-y-módulos-opcionales).
:::

### Ranura SSD

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/SSD.PNG" style={{width:600, height:'auto'}}/></div>

El reComputer R1100 está equipado con una **ranura para SSD NVMe M.2 2280**, compatible con capacidades de almacenamiento de **128 GB, 256 GB, 512 GB y 1 TB**. Esta ranura permite ampliar el almacenamiento de alta velocidad y mejorar tanto el **rendimiento** como la **capacidad** del sistema.  

**Nota:**  
Las tarjetas SSD tienen dos usos principales:  

1. **Almacenamiento de alta capacidad**: los SSD pueden utilizarse para satisfacer grandes necesidades de almacenamiento.  
2. **Unidad de arranque con imagen del sistema**: algunos SSD pueden utilizarse tanto para almacenamiento de alta capacidad como para arrancar el sistema.  

Sin embargo, no todos los SSD admiten la función de arranque. Si planeas utilizar un SSD como unidad de arranque y no sabes qué modelo comprar, recomendamos el **SSD de 1 TB (SKU112990267)**, ya que se ha probado y verificado su función de arranque. Esto reduce los problemas de compatibilidad y minimiza los costes de prueba y error.

### Ranuras Mini-PCIe del reComputer R1100

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/pci.PNG" style={{width:600, height:'auto'}}/></div>

El reComputer R1100 está equipado con **dos ranuras Mini-PCIe**, compatibles con varios protocolos de comunicación. La siguiente tabla muestra los protocolos compatibles con cada ranura:  

| **Ranura**       | **Protocolos compatibles**   |  
|---------------|--------------------------|  
| **Mini-PCIe 1** | 4G LTE, USB LoRa® |  
| **Mini-PCIe 2** | SPI LoRa®, USB LoRa® |  

Estas ranuras permiten ampliar las opciones de conectividad e integrar **módulos 4G LTE y LoRa® según sea necesario.

Este dispositivo incluye dos **interfaces Mini-PCIe**: **ranura 1** y **ranura 2**.  

- La **ranura Mini-PCIe 1** está conectada a la **ranura para tarjetas SIM** y admite **protocolos USB**, por lo que es adecuada para conectar **módulos 4G LTE y USB LoRa®.  
- La **ranura Mini-PCIe 2** admite **tanto protocolos USB como SPI**, pero **no está conectada** a la ranura para tarjetas SIM. Puede alojar **dispositivos SPI LoRa® y USB LoRa®.  

Estas ranuras ofrecen opciones de expansión flexibles para diversos módulos de comunicación inalámbrica.

### Orificio de reinicio  

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/reset.PNG" style={{width:200, height:'auto'}}/></div>

El reComputer R1100 cuenta con un **minipulsador** situado dentro del orificio de reinicio. Al presionar este botón con un objeto fino, se puede **reiniciar el CM4**.  

- Cuando este pin está en **nivel alto**, indica que el **CM4 ha arrancado**.  
- Cuando este pin se **lleva a nivel bajo**, **reinicia el módulo**.

### Ethernet RJ45  

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/eth.PNG" style={{width:200, height:'auto'}}/></div>

El **reComputer R1100** está equipado con dos puertos Ethernet:  

| Nombre  | Tipo                         | Velocidades              | Compatibilidad con PoE                |
|-------|------------------------------|---------------------|----------------------------|
| ETH0  | Gigabit Ethernet nativo del CM4  | 10/100/1000 Mbit/s  | Compatible (con módulo adicional) |
| ETH1  | Convertido desde USB           | 10/100 Mbit/s       | No compatible             |

El **reComputer R1100** está equipado con dos puertos Ethernet RJ45:  

- **ETH0**: una interfaz **Gigabit Ethernet nativa del CM4** compatible con velocidades de **10/100/1000 Mbit/s**. Se puede ampliar con un **módulo PoE** adicional para habilitar la **alimentación a través de Ethernet (PoE)** y alimentar el dispositivo.  
- **ETH1**: una interfaz **Ethernet convertida desde USB** compatible con velocidades de **10/100 Mbit/s**, pero **no admite PoE**.

**Nota**  
Para obtener más información sobre PoE, consulta [esta sección](https://wiki.seeedstudio.com/es/recomputer_r1100_intro/#poe-alimentación-a-través-de-ethernet).

### HDMI

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/display.PNG" style={{width:200, height:'auto'}}/></div>

El reComputer R1100 cuenta con una interfaz HDMI nativa del CM4, compatible con salida de vídeo de hasta **4K a 60 fps**. Es ideal para aplicaciones que requieren varias pantallas, ya que permite mostrar contenido en pantallas externas de gran tamaño.

### RTC  

El reComputer R1100 incluye un **circuito RTC (reloj en tiempo real)** con una **batería CR2032** preinstalada, que garantiza la precisión de la hora incluso durante un corte de alimentación.  

:::note
Para obtener información sobre las pruebas del RTC, consulta [esta sección](https://wiki.seeedstudio.com/es/recomputer_r1100_intro/#pruebas-del-rtc-reloj-en-tiempo-real).
:::  

### Temporizador de vigilancia  

El reComputer R1100 cuenta con un **circuito de vigilancia de hardware independiente** que reinicia automáticamente el sistema en caso de fallo. Este temporizador de vigilancia se implementa mediante el **RTC** y permite **intervalos de alimentación flexibles de entre 1 y 255 segundos**.  

:::note
Para obtener información sobre las pruebas del temporizador de vigilancia, consulta [esta sección](https://wiki.seeedstudio.com/es/recomputer_r/#temporizador-de-vigilancia).
:::

## Interfaces y módulos opcionales  

El reComputer R1100 admite una **amplia gama de módulos de expansión y accesorios**, lo que permite adaptarlo a diversos casos de uso. Si te interesa personalizar el reComputer R1100, contacta con **odm@seeed.cc** para obtener más información.  

#### Lista de accesorios y módulos opcionales

Esta es la tabla con formato para facilitar su lectura:  

| **Observación**                                     | **Artículo**               | **Nombre del producto**                                      | **SKU**         |
|------------------------------------------------|------------------------|------------------------------------------------------|----------------|
| **Deben utilizarse juntos para la función LoRa® WAN** | Módulo LoRa®           | Módulo de puerta de enlace LoRaWAN con región opcional (SPI) - US915 | 114992969      |
|                                                |                        | Módulo de puerta de enlace LoRaWAN con región opcional (SPI) - EU868 | 114993268      |
|                                                |                        | Módulo de puerta de enlace LoRaWAN con región opcional (USB) - US915 | 114992991      |
|                                                |                        | Módulo de puerta de enlace LoRaWAN con región opcional (USB) - EU868 | 114992628      |
| **Antena LoRa®**                              | Antena LoRa®          | Kit de antena LoRa - 868-915 MHz                        | 110061501      |
| **Este accesorio es necesario para la función Wi-Fi** | Antena Wi-Fi/BLE     | Kit de antena Raspberry Pi Compute Module 4           | 114992364      |
| **Antena 4G con módulo 4G para la función 4G, antena GPS con módulo 4G para la función GPS** | Módulo 4G | Módulo Mini-PCIe LTE Cat 4 EC25-AFXGA - Norteamérica | 113991134      |
|                                                |                        | Módulo Mini-PCIe LTE Cat 4 EC25-EUXGR - EMEA y Tailandia  | 113991135      |
|                                                |                        | Módulo Mini-PCIe LTE Cat 4 EC25-AUXGR - Australia    | 113991174      |
|                                                |                        | Módulo Mini-PCIe LTE Cat 4 EC25-EFA - Tailandia       | 113991214      |
|                                                |                        | Módulo Mini-PCIe LTE Cat 4 EC25-EMGA - Malasia      | 113991234      |
|                                                |                        | Módulo Mini-PCIe LTE Cat 4 EC25-JFA - Japón          | 113991296      |
| **Antena 4G**                                 | Antena 4G            | Kit de antena 4G para módulo 4G                        | 110061502      |
| **Antena GPS**                                | Antena GPS           | Kit de antena GPS para módulo 4G EC25                  | 110061521      |
| **Chip de cifrado**                            | TPM 2.0               | Módulo TPM 2.0 con Infineon SLB9670                | 114993114      |
| **Almacenamiento SSD**                                | Tarjeta SSD              | SSD NVMe M.2 2280 de 1 TB                               | 112990267      |
|                                                |                        | SSD interno NVMe M.2 PCIe Gen3x4 2280 de 512 GB        | 112990247      |
|                                                |                        | SSD interno NVMe M.2 PCIe Gen3x4 2280 de 256 GB        | 112990246      |
|                                                |                        | SSD interno NVMe M.2 PCIe Gen3x4 2280 de 128 GB        | 112990226      |
| **Este módulo debe soldarse a la placa portadora del reComputer R1100** | PoE | Kit de módulo PoE MQ7813T120 para reTerminal DM | 110991925 |
| **UPS**                                        | UPS                   | Módulo UPS SuperCAP LTC3350                         | 110992004      |

La placa base de **reComputer R1100** tiene **dos ranuras Mini-PCIe** con la siguiente compatibilidad:  

- La **ranura Mini-PCIe 1** admite:  
  - **Módulo 4G** (protocolo USB)  
  - **Módulo LoRa®** (protocolo USB)  

- La **ranura Mini-PCIe 2** admite:  
  - **Módulo LoRa®** (protocolos USB y SPI)  

:::note

**Ambas ranuras Mini-PCIe admiten módulos LoRa® que utilizan el protocolo USB. Además, la ranura Mini-PCIe 2 admite módulos LoRa® que utilizan el protocolo SPI. El módulo WM1302 de Seeed Studio se ha probado exhaustivamente y es totalmente compatible con reComputer R1000. Sin embargo, la versión USB requiere el uso de la ranura Mini PCIe diseñada para el módulo 4G, lo que significa que, si deseas utilizar un módulo 4G y un módulo LoraWAN® al mismo tiempo, debes elegir la versión SPI del módulo LoraWAN® WM1302.**

:::

### Wi-Fi/BLE  

El **reComputer R1100-10** incorpora el **CM4** en su **versión con Wi-Fi/BLE integrado**, que ofrece los mismos parámetros de Wi-Fi/BLE que el CM4. Para consultar las especificaciones detalladas, visita el **sitio web oficial de Raspberry Pi**.  

### Módulo 4G

La placa base de **reComputer R1100** cuenta con **dos ranuras Mini-PCIe**; la **ranura Mini-PCIe 1** admite un **módulo 4G mediante el protocolo USB**. Se ha comprobado exhaustivamente la compatibilidad del **módulo 4G Quectel EC25** con reComputer R1100.  

:::note
Si necesitas **funcionalidad 4G**, debes **adquirir el módulo 4G correspondiente y una antena externa**, y seguir las instrucciones de [Montaje de 4G/LoRa® y la antena](https://wiki.seeedstudio.com/es/recomputer_r1100_assembly_guide/).
:::

### Módulo LoRa®  

Ambas **ranuras Mini-PCIe** admiten **módulos LoRa® mediante el protocolo USB**. Además, la **ranura Mini-PCIe 2** admite un **módulo LoRa® que utiliza el protocolo SPI**. Se ha comprobado exhaustivamente la compatibilidad del **módulo WM1302 de Seeed Studio** con reComputer R1100.

:::note
Si necesitas **funcionalidad LoRa®**, debes **adquirir el módulo LoRa® correspondiente y una antena externa**, y seguir las instrucciones de [Montaje de 4G/LoRa® y la antena](https://wiki.seeedstudio.com/es/recomputer_r1100_assembly_guide/).
:::

### PoE (alimentación a través de Ethernet)

El **reComputer R1100 admite el estándar IEEE 802.3af PD (dispositivos alimentados)** mediante la incorporación de un **módulo de alimentación PoE**. El **zócalo PoE viene presoldado en la placa**, pero los usuarios deben **desmontar el dispositivo para instalar el módulo PoE** y disponer de alimentación PoE a través de Ethernet.  

Para obtener instrucciones de desmontaje, consulta la [Guía de desmontaje](https://wiki.seeedstudio.com/es/recomputer_r1100_intro/recomputer_r1100_assembly_guide/#montaje-del-módulo-UPS-y-PoE)  

:::note  

- El **reComputer R1100 admite alimentación PoE, pero el producto estándar no incluye un módulo PoE de forma predeterminada.**  
- **Seeed ofrece servicios de soldadura y montaje de PoE para pedidos de personalización por lotes.**  
- Para probar muestras, los clientes deben **soldar y montar el módulo PoE por su cuenta**. Las instrucciones están disponibles en **"Montaje del módulo PoE"**.  

:::

### SSD (ampliación de almacenamiento)

El **reComputer R1100 admite SSD NVMe 2280** mediante una **ranura PCIe (J62) situada debajo de las dos ranuras Mini-PCIe de la placa**.  

:::note

- La **interfaz PCIe del CM4 es de generación 2.0**, con una **velocidad teórica máxima de 5 Gbps**.  
- Si utilizas un **SSD de generación 3.0 o superior**, es posible que no alcance su velocidad máxima.  
- **Los resultados de las pruebas del reTerminal DM muestran:**  
  - **Velocidad máxima de escritura:** 230 MB/s  
  - **Velocidad máxima de lectura:** 370 MB/s  
- La compatibilidad de los SSD puede variar, por lo que se **recomienda adquirir SSD de la lista de accesorios aprobados**.  

:::

**Casos de uso de SSD:**  

- **Almacenamiento de alta capacidad** – Los SSD pueden utilizarse para ampliar el espacio de almacenamiento.  
- **Unidad de arranque con imagen del sistema** – Algunos SSD pueden almacenar imágenes del sistema y **arrancar directamente desde el SSD**.  

:::note
**¡No todos los SSD admiten la función de arranque!**  
Si necesitas un SSD para arrancar y no sabes cuál comprar, Seeed **recomienda el SSD de 1 TB (SKU: 112990267)**, cuya **función de arranque se ha probado y verificado**, lo que minimiza los riesgos de compatibilidad y los costes de resolución de problemas.  
:::

### Chip de cifrado - TPM 2.0  

El reComputer R1100 admite **OPTIGA™ TPM SLB9670 de Infineon**, que cumple la especificación **TPM 2.0 de Trusted Computing Group (TCG)**.  

**Características principales:**  

- **Chip de cifrado para seguridad**  
- **Interfaz SPI** (conectada al **puerto J13** de la placa)  
- **Proporciona una raíz de confianza** para:
  - **Integridad de la plataforma**
  - **Atestación remota**
  - **Servicios criptográficos**  

:::note  
Para obtener instrucciones de instalación, consulta [Montaje del módulo TPM 2.0](https://wiki.seeedstudio.com/es/recomputer_r1100_intro/recomputer_r1100_assembly_guide/#montaje-del-módulo-TPM-20)  

:::

### Módulo UPS (sistema de alimentación ininterrumpida)

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/UPS.PNG" style={{width:600, height:'auto'}}/></div>

El **módulo UPS** del reComputer R1100 es un sistema de alimentación de respaldo **basado en un supercondensador de 7 F** que funciona **en serie**.  

**Funcionamiento:**  

1. Se sitúa entre la **fuente de alimentación de 5 V CC** y el **CM4**.  
2. Utiliza una **señal GPIO** para notificar a la **CPU** cuando falla la **fuente de alimentación de 5 V**.  
3. La CPU ejecuta un **script de emergencia** antes de que se agote la energía.  
4. El script ejecuta un comando **"$ shutdown"** para apagar el sistema de forma segura.  

**Duración de la alimentación de respaldo:**  
La **autonomía del UPS** depende de la **carga del sistema**. A continuación se muestran los resultados de las pruebas con:  

- **CM4 (4 GB de RAM, 32 GB de eMMC, módulo Wi-Fi).**  

## Recursos adicionales

- [Archivo 3D de reComputer R1100](https://files.seeedstudio.com/R11/reComputer%20R1100_3D.stp)
- [Diseño esquemático y diseño de PCB de reComputer R1100](https://files.seeedstudio.com/R11/reComputer%20R1100_schematic_design_files.zip)
- [Folleto de reComputer R1100](https://files.seeedstudio.com/wiki/reComputer-R1000/reComputer-R1100/reComputer-R1100-flyer.pdf)
- [Manual de usuario](https://files.seeedstudio.com/R11/reComputer%20R1100%20User%20Manual-V1.0.pdf)



## Recursos

<JetsonLeadQuote
  buttonText="Request Quote of Customization"
  imageSrc="https://files.seeedstudio.com/wiki/JetsonLeadQuote-Component/NVIDIA_Jetson.jpg"
  imageAlt="Request Quote for Jetson"
  triggerValue={typeof window !== 'undefined' ? window.location.href : ''}
/>

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintos tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
