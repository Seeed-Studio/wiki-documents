---
description: "Placa con Microchip ATSAMD21G18A Arm Cortex-M0+ (48 MHz, 256 KB de memoria Flash, 32 KB de SRAM), 11 pines analógicos/digitales, DAC en D0 y variante Plus con 30 GPIO y PMIC para baterías de iones de litio."
title: Primeros pasos con Seeed Studio XIAO SAMD21 Serie
keywords:
  - xiao
image: https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/get_sarted.webp
slug: /Seeeduino-XIAO
sku: 110010004, 102010388, 102010328
last_update:
  date: 12/30/2026
  author: shuxu hu
createdAt: '2023-01-16'
updatedAt: '2026-11-27'
url: https://wiki.seeedstudio.com/es/Seeeduino-XIAO/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

# Primeros pasos con Seeed Studio XIAO SAMD21 Serie

<div class="table-center">
 <table align="center">
  <tr>
   <th>Seeed Studio XIAO SAMD21</th>
   <th>Seeed Studio XIAO SAMD21 Plus</th>
  </tr>
  <tr>
   <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/xiao-samd21-pre.jpg" style={{width:300, height:'auto'}}/></div></td>
   <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/xiao-samd21-plus-pre.jpg" style={{width:300, height:'auto'}}/></div></td>
  </tr>
  <tr>
   <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeeduino-XIAO-Arduino-Microcontroller-SAMD21-Cortex-M0-p-4426.html" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
    </a>
   </div></td>
   <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-SAMD21-Plus-p-6933.html" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
    </a>
   </div></td>
  </tr>
 </table>
</div>

## Descripción general

Seeed Studio XIAO SAMD21, anteriormente llamada Seeeduino XIAO, es el primer modelo de la [familia Seeed Studio XIAO, una serie de potentes placas de desarrollo del tamaño de un pulgar compatibles con Arduino](https://www.seeedstudio.com/xiao-series-page). Incorpora el potente ATSAMD21G18A-MU, un microcontrolador de bajo consumo. Esta pequeña placa ofrece un buen rendimiento de procesamiento con un consumo reducido. Su diminuto tamaño permite utilizarla en dispositivos portátiles y proyectos pequeños.

Seeed Studio XIAO SAMD21 tiene 14 pines que, mediante multiplexación, pueden utilizarse para 11 interfaces digitales, 11 interfaces analógicas, 10 interfaces PWM (d1-d10), 1 pin de salida DAC D0, 1 interfaz de contactos SWD, 1 interfaz I2C, 1 interfaz SPI, 1 interfaz UART, un indicador de comunicación serie (T/R) y una luz intermitente (L). Los colores de los LED (alimentación, L, RX, TX) son verde, amarillo, azul y azul. Además, Seeed Studio XIAO SAMD21 tiene una interfaz Type-C que permite suministrar alimentación y cargar código. Hay dos contactos de reinicio que se pueden cortocircuitar para reiniciar la placa.

Equipada con el procesador Microchip SAMD21G18A ARM Cortex-M0+ de 32 bits, XIAO SAMD21 Plus aporta mayor flexibilidad y capacidad de expansión a la pequeña y versátil XIAO SAMD21. Además de conservar todas sus potentes funciones, incluida la compatibilidad con Arduino, MicroPython y PlatformIO, la variante Plus cuenta con contactos almenados y una disposición de contactos traseros rediseñados, que ofrecen 16 GPIO adicionales, gestión integrada de baterías de iones de litio, botones dedicados de reinicio y arranque, y un LED RGB WS2812 programable integrado. Es ideal para proyectos avanzados de IoT, dispositivos portátiles alimentados por batería, aplicaciones integradas y diseños SoM listos para producción.

## Documentación

Hay dos documentos sobre el uso de **Seeed Studio XIAO SAMD21** que se centran en distintas áreas; consulta la siguiente tabla como referencia:

|[**Documentación de Seeed**](https://wiki.seeedstudio.com/es/Seeeduino-XIAO/)|[**Documentación de Nanase**](https://wiki.seeedstudio.com/es/Seeeduino-XIAO-by-Nanase/)|
|---|---|
|Diagrama de pines|Interfaz|
|Primeros pasos con Seeed Studio XIAO SAMD21|Seeed Studio XIAO SAMD21 con tarjeta MicroSD (SPI)|
|Uso de GPIO de Seeed Studio XIAO SAMD21|Seeed Studio XIAO SAMD21 con GPS (UART)|
|Recursos de Seeed Studio XIAO SAMD21|IOBUS de un solo ciclo|

<!-- ### CircuitPython en Seeed Studio XIAO SAMD21

- Primeros pasos con [**CircuitPython en Seeed Studio XIAO SAMD21 **](https://wiki.seeedstudio.com/es/Seeeduino-XIAO-CircuitPython). -->

## Características

- Potente MCU: procesador Microchip ATSAMD21G18A Arm® Cortex®-M0+ a 48 MHz, con 256 KB de memoria Flash, 32 KB de SRAM y compatibilidad nativa con USB.
- E/S ampliada: XIAO SAMD21 Plus conserva la disposición estándar de 14 pines de XIAO y añade 16 GPIO mediante contactos almenados SMD traseros de 1,27 mm, con compatibilidad con PWM, DAC, I2C, UART, SPI, I2S y SWD.
- Gestión de energía integrada: admite la conexión directa de una batería de iones de litio, carga integrada, protección contra corriente inversa e indicación del estado de carga.
- Desarrollo flexible: compatible con Arduino IDE, PlatformIO, CircuitPython y TinyGo.
- Compacta y preparada para el ecosistema: conserva el formato XIAO de 21 × 17,8 mm compatible con protoboard y adopta la disposición trasera estandarizada de XIAO Plus para placas de expansión y diseños de placas portadoras personalizados.

## Especificaciones

<!-- | Nombre del producto | Seeed Studio XIAO SAMD21 |
|-------------|-------------------------|
| **Conjunto de chips** | [Microchip SAMD21G18](https://www.microchip.com/en-us/product/atsamd21g18 ) |
| **Procesador** | Procesador ARM Cortex-M0+ que funciona hasta a 48 MHz |
| **RAM** | 32 KB de SRAM |
| **Flash** | 256 KB de memoria Flash |
| **Interfaz** | Pin GPIO x14<br/>Pin digital x11<br/>Pin analógico x11<br/>DAC x1<br/>I2C x1<br/>UART x1<br/>SPI x1 |
| **Integrado en la placa** | LED de usuario x1<br/>LED de alimentación x1<br/>LED de estado para comunicación serie (indicadores TX/RX) x2 |
| **Conectividad inalámbrica** | / |
| **Alimentación** | Tensión de entrada (Type-C): 5 V<br/>Tensión de entrada (BAT): 5 V |
| **Salida máxima** | 5 V a 500 mA<br/>3,3 V a 200 mA |
| **Compatibilidad de software** | Arduino, PlatformIO, MicroPython, CircuitPython, Zephyr<br/>[Exposición de XIAO Serie - Wiki de Seeed Studio](https://wiki.seeedstudio.com/es/xiao_topic_page/ ) |
| **Temperatura de funcionamiento** | De -40 a 85 °C |
| **Dimensiones** | 21×17,8 mm |
| **Variantes** | [Seeed Studio XIAO SAMD21 (presoldada) - Seeed Studio](https://www.seeedstudio.com/Seeeduino-XIAO-Pre-Soldered-p-4747.html  )<br/>[Seeed Studio XIAO SAMD21 - Microcontrolador Arduino - SAMD21 Cortex M0+ (3 unidades） - Seeed Studio](https://www.seeedstudio.com/Seeeduino-XIAO-3Pcs-p-4546.html  ) | -->

<table>
  <tbody>
    <tr>
      <th>Nombre del producto</th>
      <td>Seeed Studio XIAO SAMD21</td>
      <td>Seeed Studio XIAO SAMD21 Plus</td>
    </tr>
    <tr>
      <th>Conjunto de chips</th>
      <td colspan="2">
        <a href="https://www.microchip.com/en-us/product/atsamd21g18">
          Microchip SAMD21G18
        </a>
      </td>
    </tr>
    <tr>
      <th>Procesador</th>
      <td colspan="2">Procesador Arm® Cortex®-M0+ que funciona hasta a 48 MHz</td>
    </tr>
    <tr>
      <th>RAM</th>
      <td colspan="2">32 KB de SRAM</td>
    </tr>
    <tr>
      <th>Flash</th>
      <td colspan="2">256 KB de memoria Flash</td>
    </tr>
    <tr>
      <th>Interfaz</th>
      <td>
        Pin GPIO ×14<br />
        Pin digital ×11<br />
        Pin analógico ×11<br />
        DAC ×1<br />
        I2C ×1<br />
        UART ×1<br />
        SPI ×1
      </td>
      <td>
        Pin GPIO ×30<br />
        Pin digital ×27<br />
        Pin analógico ×11<br />
        DAC ×1<br />
        I2C ×2<br />
        UART ×1<br />
        SPI ×1<br />
        I2S ×1
      </td>
    </tr>
    <tr>
      <th>Integrado en la placa</th>
      <td>
        LED de usuario ×1<br />
        LED de alimentación ×1<br />
        LED de estado TX/RX ×2
      </td>
      <td>
        LED de usuario ×1<br />
        Botón de reinicio ×1<br />
        Botón de arranque ×1
      </td>
    </tr>
    <tr>
      <th>Gestión de batería</th>
      <td>Ninguna</td>
      <td>PMIC integrado</td>
    </tr>
    <tr>
      <th>Alimentación</th>
      <td>
        Tensión de entrada (Type-C): 5 V<br />
        Entrada BAT: no compatible
      </td>
      <td>
        Tensión de entrada (Type-C): 5 V<br />
        Entrada BAT: batería de iones de litio/LiPo de una celda de 3,7 V
      </td>
    </tr>
    <tr>
      <th>Protección contra corriente inversa de BAT a 3V3</th>
      <td>No</td>
      <td>Sí</td>
    </tr>
    <tr>
      <th>Temperatura de funcionamiento</th>
      <td colspan="2">De -40 °C a 85 °C</td>
    </tr>
    <tr>
      <th>Dimensiones</th>
      <td colspan="2">21 × 17,8 mm</td>
    </tr>
    <tr>
      <th>Compatibilidad de software</th>
      <td colspan="2">
        Arduino, PlatformIO, MicroPython, CircuitPython, Zephyr y más
      </td>
    </tr>
  </tbody>
</table>

## **Descripción general del hardware**

<Tabs>
<TabItem value="XIAO SAMD21" label="XIAO SAMD21" default>

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=samd21" target="_blank" rel="noopener noreferrer">Explora el diagrama de pines interactivo</a>
</div>

### Parte frontal de XIAO SAMD21

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO_SAMD21_front_pinout.png" style={{width:1000, height:'auto'}}/></div>

### Parte trasera de XIAO SAMD21

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO_SAMD21_back_pinout.png" style={{width:1000, height:'auto'}}/></div>

</TabItem>

<TabItem value="XIAO SAMD21 Plus" label="XIAO SAMD21 Plus">

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=samd21plus" target="_blank" rel="noopener noreferrer">Explora el diagrama de pines interactivo</a>
</div>

### Parte frontal de XIAO SAMD21 Plus

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO-SAMD21-Plus-Front.png" style={{width:1000, height:'auto'}}/></div>

### Parte trasera de XIAO SAMD21 Plus

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO-SAMD21-Plus-Back.png" style={{width:1000, height:'auto'}}/></div>

</TabItem>
</Tabs>

:::caution
Para los pines de E/S de uso general:
La tensión de funcionamiento de la MCU es de 3,3 V. Una tensión de entrada superior a 3,3 V conectada a los pines de E/S de uso general puede dañar el chip.

Para los pines de alimentación:
El circuito convertidor CC-CC integrado, capaz de convertir una tensión de 5 V en 3,3 V, permite alimentar el dispositivo con una fuente de 5 V a través de VIN-PIN y 5V-PIN.

Es fundamental comprender que las almohadillas VIN y GND de la parte posterior del XIAO SAMD21 no están diseñadas para conectar directamente una batería, especialmente una batería de litio recargable (LiPo/Li-Ion). La placa carece de los circuitos de gestión de batería esenciales para un funcionamiento seguro. Estas almohadillas son simplemente un punto de entrada de alimentación alternativo que omite el diodo de protección integrado de la placa. Si deseas alimentar tu proyecto con una batería, debes utilizar un módulo externo específico de gestión de batería que proporcione carga y protección, y conectar la salida regulada de ese módulo al pin de 5 V del XIAO.

Ten cuidado durante el uso y no levantes la cubierta de blindaje.
:::

## Mapa de pines

<!-- | Pin XIAO        | Función      | Pin del chip  |   Descripción      |
| :-------:      | :-----:        | :----------:         |       :---:     |
|5V              |VBUS             |                                      | Entrada/salida de alimentación     |
| GND           |                 |                                      |                          |
| 3V3           |   3V3_OUT              |                                |    Salida de alimentación           |
|D0             |  Analógico         |   PA02                                |     GPIO, ADC            |
| D1            |   Analógico        |   PA04                                |        GPIO, ADC         |
| D2            |     Analógico      | PA10                                  |    GPIO, ADC             |
| D3            |    Analógico       |  PA11                                 |     GPIO, ADC            |
| D4            |  Analógico,SDA   	| PA08		                              | GPIO, datos I2C, ADC        |
| D5            |  Analógico,SCL     |	PA09	                                |	GPIO, reloj I2C, ADC       |
| D6            | Analógico,TX       |  	PB08	                               |	GPIO, transmisión UART, ADC |  
| D7            |Analógico,RX	      |  PB09	                                |   	GPIO, recepción UART, ADC |
|D8             | Analógico,SPI_SCK  | 	PA07	                              |	GPIO, reloj SPI, ADC   |
|D9             | Analógico,SPI_MISO |  	PA05                                |		GPIO, datos SPI, ADC  |
|D10            | Analógico,SPI_MOSI |  PA06	                                | 	GPIO, datos SPI         |
|Reset          |                 |  RES	                                |	RESET                  |
|TX_LED         |                 |   PA19	                              |	TX_LED                 |
|RX_LED         |                 | PA18	                                |	RX_LED                 |
|Power_LED     |          |        VBUS	                                |       	CHG-LED_Red      |
|USER_LED       |                 |   PA17	                              |	User Light_Yellow      | -->

| Pin XIAO    | Función           | XIAO SAMD21   | XIAO SAMD21 Plus | Descripción                                                |
| :---------- | :----------------- | :------------ | :---------------- | :--------------------------------------------------------- |
| 5V          | VBUS               | VBUS          | VBUS              | Entrada/salida de alimentación USB de 5 V                                 |
| GND         | GND                | GND           | GND               | Tierra                                                     |
| 3V3         | 3V3_OUT            | 3V3_OUT       | 3V3_OUT           | Salida de alimentación de 3,3 V                                         |
| D0          | A0 / DAC           | PA02          | PA02              | GPIO, ADC AIN0, salida DAC; sin PWM por hardware                |
| D1          | A1                 | PA04          | PA04              | GPIO, ADC AIN4                                             |
| D2          | A2                 | PA10          | PA10              | GPIO, ADC AIN18                                            |
| D3          | A3                 | PA11          | PA11              | GPIO, ADC AIN19                                            |
| D4          | SDA0               | PA08          | PA08              | GPIO, ADC AIN16, datos I2C                                  |
| D5          | SCL0               | PA09          | PA09              | GPIO, ADC AIN17, reloj I2C                                 |
| D6          | TX                 | PB08          | PB08              | GPIO, ADC AIN2, transmisión UART                              |
| D7          | RX                 | PB09          | PB09              | GPIO, ADC AIN3, recepción UART                               |
| D8          | SCK                | PA07          | PA07              | GPIO, ADC AIN7, reloj SPI                                  |
| D9          | MISO               | PA05          | PA05              | GPIO, ADC AIN5, entrada de datos SPI                             |
| D10         | MOSI               | PA06          | PA06              | GPIO, ADC AIN6, salida de datos SPI                            |
| D11         | TX_LED             | PA19          | -                 | LED TX interno en XIAO SAMD21; no definido en Plus        |
| D12         | GPIO               | PA18 (RX_LED) | PA28              | GPIO de expansión de Plus                                        |
| D13         | SCL1               | PA17 (USER_LED) | PA17            | GPIO de expansión y reloj I2C1 de Plus                         |
| D14         | SDA1               | -             | PA16              | GPIO de expansión y datos I2C1 de Plus                          |
| D15         | GPIO               | -             | PA15              | GPIO de expansión de Plus                                        |
| D16         | GPIO               | -             | PA14              | GPIO de expansión de Plus                                        |
| D17         | GPIO               | -             | PA13              | GPIO de expansión de Plus                                        |
| D18         | GPIO               | -             | PA12              | GPIO de expansión de Plus                                        |
| D19         | I2S_SD             | -             | PA19              | GPIO de expansión y datos I2S de Plus                           |
| D20         | I2S_SCK            | -             | PA20              | GPIO de expansión y reloj I2S de Plus                          |
| D21         | I2S_WS             | -             | PA21              | GPIO de expansión y selección de palabra I2S de Plus                    |
| D22         | GPIO               | -             | PB10              | GPIO de expansión de Plus                                        |
| D23         | GPIO               | -             | PB11              | GPIO de expansión de Plus                                        |
| D24         | GPIO               | -             | PB23              | GPIO de expansión de Plus                                        |
| D25         | GPIO               | -             | PA23              | GPIO de expansión de Plus                                        |
| D26         | GPIO               | -             | PB2               | GPIO de expansión de Plus                                        |
| D27         | GPIO               | -             | PA18              | GPIO de expansión de Plus                                        |
| VBAT_EN     | Habilitación de batería     | -             | PB2               | Control de alimentación de batería en Plus                              |
| AIN11_VBAT  | Lectura de voltaje       | -             | PB3               | Lectura del voltaje de la batería en Plus                           |
| Reset       | RESETN             | RESETN        | RESETN            | Entrada de reinicio activa en nivel bajo, pin 40 del encapsulado                     |
| TX_LED      | LED                | PA19          | -                 | Indicador TX de la placa original, activo en nivel bajo                    |
| RX_LED      | LED                | PA18          | -                 | Indicador RX de la placa original, activo en nivel bajo                    |
| USER_LED    | LED                | PA17          | -                 | LED de usuario de la placa original, activo en nivel bajo                        |
| POWER_LED   | Indicador de alimentación    | 3V3           | -                 | LED verde de alimentación de la placa original; no es un GPIO del MCU            |
| RGB_LED     | Datos WS2812B       | -             | PA27              | Datos del LED RGB direccionable de Plus                              |
| USER_BUTTON | Botón             | -             | PB22              | Botón de usuario de Plus, activo en nivel bajo                               |
| VBAT_EN     | Habilitación del ADC de batería | -             | PB02              | Habilita la medición del voltaje de la batería                        |
| AIN11_VBAT  | ADC de batería        | -             | PB03 / AIN11      | Voltaje de la batería a través de un divisor de 1/2                      |
| CHARGE_LED  | Indicador de carga | -             | -                 | LED de carga de Plus controlado por hardware; no es un GPIO del MCU     |
| SWDIO       | Depuración SWD          | PA31          | PA31              | Datos de depuración por cable serie                                     |
| SWCLK       | Depuración SWD          | PA30          | PA30              | Reloj de depuración por cable serie                                    |

## Entrar en modo de cargador de arranque

### Para XIAO SAMD21

A veces, el puerto del Seeed Studio XIAO SAMD21 puede desaparecer cuando falla el proceso de programación del usuario. Podemos resolver este problema mediante la siguiente operación:

- Conecta el Seeed Studio XIAO SAMD21 a tu ordenador.
- Utiliza unas pinzas o cables cortos para cortocircuitar dos veces los pines RST del diagrama.
- Los LED naranjas parpadean y se encienden.

En este punto, el chip entra en modo de cargador de arranque y el puerto de grabación vuelve a aparecer. El chip SAMD21 tiene dos particiones: una para el cargador de arranque y otra para el programa del usuario. El producto sale de fábrica con el código del cargador de arranque grabado en la memoria del sistema. Podemos cambiar de modo siguiendo los pasos anteriores.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO-reset.gif" alt="pir" width={600} height="auto" /></p>

### Para XIAO SAMD21 Plus

Conecta el XIAO SAMD21 Plus a tu ordenador. Pulsa el botón de reinicio dos veces consecutivas para entrar en modo de cargador de arranque.

### Reinicio

Si deseas reiniciar la Seeed Studio XIAO SAMD21, sigue estos pasos:

- Conecta la Seeed Studio XIAO SAMD21 a tu ordenador.
- Usa unas pinzas o cables cortos para cortocircuitar los pines RST **una sola vez**
- El LED naranja parpadea y se enciende.

Ten en cuenta que el comportamiento del LED integrado es inverso al de un Arduino. En la Seeed Studio XIAO SAMD21, el pin debe ponerse en nivel bajo, mientras que en otros microcontroladores debe ponerse en nivel alto.  

### Interrupción

Todos los pines de la Seeed Studio XIAO SAMD21 admiten interrupciones, pero hay dos pines que no se pueden usar al mismo tiempo: el pin 5 y el pin 7. Para obtener más información sobre las interrupciones, consulta [aquí](https://github.com/Seeed-Studio/ArduinoCore-samd/blob/master/variants/XIAO_m0/variant.cpp).

## Primeros pasos

### Hardware

<div class="table-center">
 <table align="center">
  <tr>
   <th>Seeed Studio XIAO SAMD21</th>
   <th>Seeed Studio XIAO SAMD21 Plus</th>
  </tr>
  <tr>
   <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/xiao-samd21-pre.jpg" style={{width:300, height:'auto'}}/></div></td>
   <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/xiao-samd21-plus-pre.jpg" style={{width:300, height:'auto'}}/></div></td>
  </tr>
  <tr>
   <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeeduino-XIAO-Arduino-Microcontroller-SAMD21-Cortex-M0-p-4426.html" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
    </a>
   </div></td>
   <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-SAMD21-Plus-p-6933.html" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
    </a>
   </div></td>
  </tr>
 </table>
</div>

**Materiales necesarios**

- Seeed Studio XIAO SAMD21 x1
- Ordenador x1
- Cable USB tipo C x1

:::tip

Algunos cables USB solo pueden suministrar energía y no pueden transferir datos. Si no tienes un cable USB o no sabes si tu cable USB puede transmitir datos, puedes consultar el [cable USB tipo C de Seeed compatible con USB 3.1](https://www.seeedstudio.com/USB-Type-C-to-A-Cable-1Meter-p-4085.html).
:::

- Paso 1. Prepara una Seeed Studio XIAO SAMD21 y un cable tipo C.

- Paso 2. Conecta la Seeed Studio XIAO SAMD21 a tu ordenador. El LED amarillo de alimentación debería encenderse.

### Software

:::note

Si es la primera vez que usas Arduino, te recomendamos encarecidamente que consultes [Primeros pasos con Arduino](https://wiki.seeedstudio.com/es/Getting_Started_with_Arduino)
:::

- **Paso 1. Debes instalar el software de Arduino.**

<div class="download_arduino_container" style={{textAlign: 'center'}}>
    <a class="download_arduino_item" href="https://www.arduino.cc/en/software"><strong><span><font color={'FFFFFF'} size={"4"}>Descargar Arduino IDE</font></span></strong></a>
</div>

**Inicia la aplicación Arduino**

Haz doble clic en la aplicación Arduino (arduino.exe) que descargaste previamente.

:::note

Si el software de Arduino se carga en otro idioma, puedes cambiarlo en el cuadro de diálogo de preferencias. Consulta la [página del software de Arduino (IDE)](https://www.arduino.cc/en/Guide/Environment#languages) para obtener más información.
:::

- **Paso 2. Abre el ejemplo Blink**  

Abre el sketch de ejemplo de parpadeo del LED: **File > Examples >01.Basics > Blink**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino_GPRS/img/select_blink.png" alt="pir" width={600} height="auto" /></p>

- **Paso 3. Añade Seeeduino a tu Arduino IDE**

Haz clic en **File > Preference** e introduce la siguiente URL en Additional Boards Manager URLs:

```url
https://files.seeedstudio.com/arduino/package_seeeduino_boards_index.json
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Wio-Terminal/img/Boardurl.png" alt="pir" width={600} height="auto" /></p>

Haz clic en **Tools-> Board-> Boards Manager...** y escribe la palabra clave "**Seeed Studio XIAO SAMD21**" en el campo de búsqueda. Aparecerá **Seeed SAMD Boards**. Instálalo.

<!-- ![](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO-board.png) -->
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO-board.png" alt="pir" width={600} height="auto" /></p>

#### Parpadeo de XIAO SAMD21

- **Paso 4. Selecciona tu placa y puerto**

Después de instalar la placa, haz clic en **Tools-> Board**, busca **Seeed Studio XIAO** y selecciónala. Ahora ya has configurado la placa Seeed Studio XIAO SAMD21 para Arduino IDE.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino_GPRS/img/1.jpg" alt="pir" width={600} height="auto" /></p>

Selecciona el dispositivo serie de la placa Arduino en el menú Tools | Serial Port. Es probable que sea COM3 o superior (**COM1** y **COM2** suelen estar reservados para puertos serie de hardware). Para averiguarlo, puedes desconectar la placa Arduino y volver a abrir el menú; la entrada que desaparezca debería corresponder a la placa Arduino. Vuelve a conectar la placa y selecciona ese puerto serie.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino_GPRS/img/2.jpg" alt="pir" width={600} height="auto" /></p>

- **Paso 5. Sube el programa**  

Ahora, simplemente haz clic en el botón **Upload** del entorno. Espera unos segundos y, si la carga se realiza correctamente, aparecerá el mensaje "Done uploading." en la barra de estado.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino_GPRS/img/upload_image.png" alt="pir" width={800} height="auto" /></p>

 Unos segundos después de que termine la carga, deberías ver que el LED del pin 13 (L) de la placa comienza a parpadear en naranja. Si es así, ¡enhorabuena! Has puesto Arduino en funcionamiento. Si tienes problemas, consulta las sugerencias de solución de problemas.

:::note
El tamaño máximo de la memoria flash es de 8 KB. Para obtener más información, consulta la hoja de datos del ATSAMD21G18A-MU en la sección de recursos.
:::

#### Parpadeo de XIAO SAMD21 Plus

En la XIAO SAMD21 Plus, se ha eliminado el pin L (LED). Se ha sustituido por RGB_LED, que se controla mediante el pin PA27.

‑ Cambia la placa de destino a XIAO M0 Plus.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/gst_1.png" alt="pir" width={800} height="auto" /></p>

- Instala la biblioteca Adafruit_NeoPixel y actualízala a la versión más reciente.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/gst_2.png" alt="pir" width={800} height="auto" /></p>

‑ Sustituye el código por el siguiente fragmento. El pin de datos de RGB_LED es PA27 (PIN_NEOPIXEL). El pin de control de alimentación es D11; añade '#define NEOPIXEL_POWER 11' a tu sketch.

:::caution

Los LED RGB pueden causar fatiga o lesiones oculares si funcionan con un brillo excesivo; se recomienda usar protección ocular adecuada.

:::

```cpp
#include <Adafruit_NeoPixel.h>
#define NEOPIXEL_POWER 11

#define NUMPIXELS 1

Adafruit_NeoPixel pixels(NUMPIXELS, PIN_NEOPIXEL, NEO_GRB + NEO_KHZ800);

void setup() {
  pixels.begin();

  pinMode(NEOPIXEL_POWER, OUTPUT);
  digitalWrite(NEOPIXEL_POWER, HIGH);

// Set overall brightness (0~255)
// Recommended eye-friendly range: 10~50
  pixels.setBrightness(50);
}


void loop() {

  pixels.clear();
  pixels.setPixelColor(0, pixels.Color(15, 25, 205));
  pixels.show();
  delay(400);


  pixels.clear();
  pixels.setPixelColor(0, pixels.Color(103, 25, 205));
  pixels.show();
  delay(400);


  pixels.clear();
  pixels.setPixelColor(0, pixels.Color(233, 242, 205));
  pixels.show();
  delay(400);


  pixels.clear();
  pixels.setPixelColor(0, pixels.Color(233, 23, 23));
  pixels.show();
  delay(400);


  pixels.clear();
  pixels.setPixelColor(0, pixels.Color(12, 66, 101));
  pixels.show();
  delay(400);


  pixels.clear();
  pixels.show();
  delay(500);
}
```

‑ Haz clic en Upload para cargar el programa. Una vez completada la carga, el LED RGB se encenderá.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/gst_3.gif" alt="pir" width={600} height="auto" /></p>

:::note
El tamaño máximo de la memoria flash es de 8 KB. Para obtener más información, consulta la hoja de datos del ATSAMD21G18A-MU en la sección de recursos.
:::

## Multiplexación de pines

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=samd21" target="_blank" rel="noopener noreferrer">Explora el diagrama interactivo de pines de XIAO SAMD21</a>
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=samd21plus" target="_blank" rel="noopener noreferrer">Explora el diagrama interactivo de pines de XIAO SAMD21 Plus</a>
</div>

No necesitamos configurar los pines nosotros mismos; al usarlos, puedes llamar directamente a una función.

### Entrada y salida digitales

- Usa el pin 6 como pin digital:

```c
const int buttonPin = 6;     // the number of the pushbutton pin
const int ledPin =  13;      // the number of the LED pin

int buttonState = 0;         // variable for reading the pushbutton status

void setup() {
  // initialize the LED pin as an output:
  pinMode(ledPin, OUTPUT);
  // initialize the pushbutton pin as an input:
  pinMode(buttonPin, INPUT);
}

void loop() {
  // read the state of the pushbutton value:
  buttonState = digitalRead(buttonPin);

  // check if the pushbutton is pressed. If it is, the buttonState is HIGH:
  if (buttonState == HIGH) {
    // turn LED on:
    digitalWrite(ledPin, HIGH);
  } else {
    // turn LED off:
    digitalWrite(ledPin, LOW);
  }
}
```

### Lectura analógica

- Usa el pin 6 como pin analógico:

```c


void setup() {
  // declare the ledPin as an OUTPUT:
  pinMode(ledPin, OUTPUT);
}

void loop() {
  // read the value from the sensor:
  sensorValue = analogRead(sensorPin);
  // turn the ledPin on
  digitalWrite(ledPin, HIGH);
  // stop the program for <sensorValue> milliseconds:
  delay(sensorValue);
  // turn the ledPin off:
  digitalWrite(ledPin, LOW);
  // stop the program for for <sensorValue> milliseconds:
  delay(sensorValue);
}
```

### Comunicación serie

- Usa el pin 6 como pin TX de UART (el pin RX de UART es el pin 7):

```c

void setup() {
    Serial1.begin(115200);
    while (!Serial);
}

void loop() {
    Serial1.println("Hello,World");
    delay(1000);
}
```

### I2C

- Usa el pin 5 como pin SCL de IIC (el pin SDA de IIC es el pin 4):

```c
// Wire Master Writer
// by Nicholas Zambetti <http://www.zambetti.com>

// Demonstrates use of the Wire library
// Writes data to an I2C/TWI slave device
// Refer to the "Wire Slave Receiver" example for use with this

// Created 29 March 2006

// This example code is in the public domain.


#include <Wire.h>

void setup()
{
  Wire.begin(); // join i2c bus (address optional for master)
}

byte x = 0;

void loop()
{
  Wire.beginTransmission(4); // transmit to device #4
  Wire.write("x is ");        // sends five bytes
  Wire.write(x);              // sends one byte  
  Wire.endTransmission();    // stop transmitting
  x++;
  delay(500);
}
```

### SPI

- Usa el pin 8 como pin SCK de SPI (el pin MISO de SPI es el pin 9 y el pin MOSI de SPI es el pin 10):

```c
#include <SPI.h>
const int CS = 7;
void setup (void) {
   digitalWrite(CS, HIGH); // disable Slave Select
   SPI.begin ();
   SPI.setClockDivider(SPI_CLOCK_DIV8);//divide the clock by 8
}

void loop (void) {
   char c;
   digitalWrite(CS, LOW); // enable Slave Select
   // send test string
   for (const char * p = "Hello, world!\r" ; c = *p; p++) {
      SPI.transfer (c);
   }
   digitalWrite(CS, HIGH); // disable Slave Select
   delay(2000);
}
```

### QTouch

Para aprender a usar QTouch, ofrecemos un proyecto de ejemplo: [Cómo hacer un piano de frutas con la función Q-Touch de Seeed Studio XIAO SAMD21](https://www.seeedstudio.com/blog/2020/07/20/how-to-make-a-fruit-piano-on-seeeduino-xiaos-q-touch-function-m/).

### Entrada y salida analógicas

Aunque también dispone de «salidas analógicas» basadas en PWM, el SAMD21 cuenta con una verdadera salida analógica en forma de convertidor digital-analógico (DAC). Este módulo puede producir una tensión analógica de entre 0 y 3,3 V. Puede utilizarse para producir audio con un sonido más natural o como una especie de «potenciómetro digital» para controlar dispositivos analógicos.

El DAC solo está disponible en el pin A0 de Arduino y se controla mediante analogWrite(A0, `<value>`). El DAC puede configurarse con una resolución de hasta 10 bits (asegúrate de llamar a [**analogWriteResolution(10)**](https://www.arduino.cc/reference/en/language/functions/zero-due-mkr-family/analogwriteresolution/) en la configuración), lo que significa que los valores entre 0 y 1023 establecerán la tensión entre 0 y 3,3 V.

Además del DAC, los canales ADC del SAMD21 también se distinguen de los del ATmega328: cuentan con una resolución de hasta 12 bits. Esto significa que los valores de entrada analógica pueden oscilar entre 0 y 4095, lo que representa una tensión de entre 0 y 3,3 V. Para usar los ADC en modo de 12 bits, asegúrate de llamar a [**analogReadResolution(12)**](https://www.arduino.cc/reference/en/language/functions/zero-due-mkr-family/analogreadresolution/) en la configuración.

**Representación gráfica del DAC por puerto serie**

Este ejemplo muestra tanto el DAC como el ADC. Para preparar el experimento, conecta A0 a A1: aplicaremos una tensión analógica a A0 y luego la leeremos con A1. Es el circuito más sencillo que hemos incluido en un tutorial:

<div align="center"><img width="{600}" src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/AO_A1.jpg" /></div>

:::note
El Seeed Studio XIAO SAMD21 utiliza la [**placa de expansión Seeed Studio XIAO SAMD21**](https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html)
:::

Este programa produce una onda sinusoidal en A0, con valores de entre 0 y 3,3 V. Después utiliza A1 para leer esa salida mediante su ADC y convertirla en una tensión de entre 0 y 3,3 V.

Por supuesto, puedes abrir el monitor serie para ver el flujo de valores de tensión. Pero si resulta difícil visualizar la onda sinusoidal mediante texto, prueba el nuevo trazador serie de Arduino, accediendo a Tools > Serial Plotter.  

<div align="center"><img width="{600}" src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/Serial%20poltting.png" /></div>

<div align="center"><img width="{600}" src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO_DAC_wave.gif" /></div>

Gracias a [Aleksei Tertychnyi](https://github.com/WeSpeakEnglish) por enviar el código; él desarrolló y aportó todas las funcionalidades relacionadas.

```cpp
#define DAC_PIN A0 // Make code a bit more legible
float x = 0; // Value to take the sin of
float increment = 0.02;  // Value to increment x by each time
// Frequency of sine wave is about 1.37 Hz

void setup() 
{
  analogWriteResolution(10); // Set analog out resolution to max, 10-bits
  analogReadResolution(12); // Set analog input resolution to max, 12-bits

  Serial.begin(9600);
}

void loop() 
{
  // Generate a voltage value between 0 and 1023. 
  // Let's scale a sin wave between those values:
  // Offset by 511.5, then multiply sin by 511.5.
  int dacVoltage = (int)(511.5 + 511.5 * sin(x));
  x += increment; // Increase value of x

  // Generate a voltage between 0 and 3.3V.
  // 0= 0V, 1023=3.3V, 512=1.65V, etc.
  analogWrite(DAC_PIN, dacVoltage);

  // Now read A1 (connected to A0), and convert that
  // 12-bit ADC value to a voltage between 0 and 3.3.
  float voltage = analogRead(A1) * 3.3 / 4096.0;
  Serial.println(voltage); // Print the voltage.
  delay(1); // Delay 1ms
}
```

**Resultado**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/THonny_DAC.jpg" alt="pir" width={600} height="auto" /></p>

## Uso de la batería

:::note

Ten en cuenta que solo el XIAO SAMD21 Plus cuenta con un conector de batería BAT en la parte posterior.

:::

El XIAO SAMD21 Plus puede utilizar una batería de litio de 3,7 V como fuente de alimentación. Puedes consultar el siguiente diagrama para conocer el método de conexión.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/battery.png" style={{width:800, height:'auto'}}/></div>
<br/>

:::caution

Al soldar, ten cuidado de no cortocircuitar los terminales positivo y negativo y quemar la batería y el equipo. Si la batería tiene carga, nunca la sueldes a la placa, ya que podrías quemar el circuito. Un cortocircuito con el circuito encendido supone un riesgo considerable; se recomienda utilizar un adaptador.

:::

### Ejemplo de lectura de la tensión de la batería

Según el esquema, el **SGM40567-4.2XG/TR** permite cargar una batería de litio de una celda con una corriente de carga de aproximadamente **200 mA**. El **Charge_LED** parpadea durante la carga.<br/>

La medición de la tensión de la batería se controla mediante el interruptor de carga **TPS22916CNYFPR** a través de **PB2/VBAT_EN**, lo que reduce el consumo de energía en espera. La tensión de la batería se divide entre dos y se mide a través del pin ADC **PB3/AIN11_VBAT**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/battery_read.png" style={{width:800, height:'auto'}}/></div>
<br/>

La tensión de la batería se mide mediante un circuito divisor de tensión con resistencias. La tensión leída por el ADC es la mitad de la tensión real de la batería, por lo que el software debe multiplicar la medición del ADC por 2 para obtener la tensión real de la batería.

En el núcleo de Arduino, PB02 y PB03 están asignados a los números de pin 31 y 32, respectivamente. Defínelos de la siguiente manera:

```cpp
// VBAT_EN on PB02
#define PIN_VBAT_EN  (31u)

// AIN11_VBAT on PB03
#define PIN_VBAT_ADC (32u)
```

<details>

<summary>Ejemplo de lectura de la batería</summary>

```c
constexpr float ADC_VREF = 3.3f;
constexpr float ADC_MAX = 4095.0f;
constexpr float DIVIDER_RATIO = 2.0f;  // R5 = R6 = 10 kΩ

float readBatteryVoltage() {
  digitalWrite(PIN_VBAT_EN, HIGH);
  delay(10);

  analogRead(PIN_VBAT_ADC);  // Discard a stale reading

  uint32_t sum = 0;
  constexpr int samples = 16;

  for (int i = 0; i < samples; i++) {
    sum += analogRead(PIN_VBAT_ADC);
    delay(2);
  }

  digitalWrite(PIN_VBAT_EN, LOW);

  float adcRaw = sum / static_cast<float>(samples);
  float adcVoltage = adcRaw * ADC_VREF / ADC_MAX;

  return adcVoltage * DIVIDER_RATIO;
}

void setup() {
  Serial.begin(115200);

  pinMode(PIN_VBAT_EN, OUTPUT);
  digitalWrite(PIN_VBAT_EN, LOW);

  analogReadResolution(12);  // SAMD21 ADC: 0–4095
}

void loop() {
  float batteryVoltage = readBatteryVoltage();

  Serial.print("Battery: ");
  Serial.print(batteryVoltage, 3);
  Serial.println(" V");

  delay(1000);
}
```

</details>
<br/>
:::note

Para aplicaciones de bajo consumo, desactiva **BAT_EN** una vez completada la medición de la tensión de la batería para reducir el consumo de energía en reposo causado por las resistencias del divisor de tensión.

:::

- El **Charge_LED** parpadea mientras se carga la batería.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-RP2040/res/rp2040_plus_detection.gif" style={{width:400, height:'auto'}}/></div>
<br/>

- Resultado de la medición de la tensión de la batería: la tensión medida de una batería de iones de litio puede diferir del valor nominal impreso en ella. Toma siempre como referencia el valor medido real.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/battery_read_1.png" style={{width:800, height:'auto'}}/></div>
<br/>

## Aplicaciones de ejemplo

- [Cómo usar Seeed Studio XIAO SAMD21 para iniciar sesión en tu Raspberry Pi](https://wiki.seeedstudio.com/es/How-to-use-Seeeduino-XIAO-to-log-in-to-your-Raspberry-PI)

- [Interfaz de comunicación SPI](https://wiki.seeedstudio.com/es/XIAO-SPI-Communication-Interface)

- [Cómo recuperar un XIAO inutilizado mediante Raspberry Pi](https://forum.seeedstudio.com/t/how-to-unbrick-a-dead-xiao-using-raspberry-pi-guide-openocd/253990). Gracias a John_Doe por compartirlo.

## Recursos

### XIAO SAMD21

**Diseño de hardware**
- **📄[Hoja de datos]** [Hoja de datos de Atmel SAMD21G18](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/ATSAMD21G18A-MU-Datasheet.pdf)
- **📄[Esquema]** [Esquema de XIAO SAMD21](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/Seeeduino-XIAO-v1.0-SCH-191112.pdf)
- **🗃️[Archivos de diseño de PCB]** 
  - [Proyecto KiCad de XIAO SAMD21](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/XIAO_SAMD21_v2.1_SCH&PCB_20260304.zip)  
  - [Proyecto Eagle de XIAO SAMD21](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/Seeeduino-XIAO-v1.0.zip)
- **🗃️[Bibliotecas de diseño de PCB]** 
  - [Huellas de XIAO Serie](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip )
  - [Símbolos SCH de XIAO Serie](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip )
- **📄[Hoja de distribución de pines]** [Hoja de distribución de pines de XIAO SAMD21](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/XIAO-SAMD21-pinout_sheet.xlsx )

**Diseño mecánico**
- **📄[Dimensiones 2D]** [Dimensiones de XIAO en DXF](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/102010328_Seeeduino_XIAO_Dimension.rar )
- **📄[Modelo 3D]** [Modelo 3D de XIAO SAMD21](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/seeeduino-xiao-samd21-3d-model.zip )

**Software y herramientas**
- **📄[Firmware de fábrica]** [Firmware de fábrica de XIAO SAMD21](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/102010328_Seeeduino_XIAO_final_firmware.zip )

### XIAO SAMD21 Plus

**Diseño de hardware**
- **📄[Hoja de datos]** [Hoja de datos de Atmel SAMD21G18](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/ATSAMD21G18A-MU-Datasheet.pdf)
- **📄[Esquema]** [Esquema de XIAO SAMD21 Plus](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/202004620_XIAO-SAMD21Plus_260422.pdf)
- **🗃️[Archivos de diseño de PCB]** 
  - [Proyecto KiCad de XIAO SAMD21 Plus](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/202004620_XIAO-SAMD21-Plus_V1.0_SCH&PCB_20260422.zip)  
  - [Proyecto Eagle de XIAO SAMD21 Plus](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/Seeeduino-XIAO-v1.0.zip)
- **🗃️[Bibliotecas de diseño de PCB]** 
  - [Huellas de XIAO Serie](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip )
  - [Símbolos SCH de XIAO Serie](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip )
- **📄[Hoja de distribución de pines]** [Hoja de distribución de pines de XIAO SAMD21 Plus](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/XIAO-SAMD21-PLUS-pinout_sheet.xlsx )

**Diseño mecánico**
- **📄[Dimensiones 2D]** [Dimensiones de XIAO en DXF](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/102010328_Seeeduino_XIAO_Dimension.rar )

<JetsonLeadQuote
  buttonText="Request Quote of Customization"
  imageSrc="https://files.seeedstudio.com/wiki/JetsonLeadQuote-Component/Seeed_Studio_XIAO.jpg"
  imageAlt="Request Quote for XIAO"
  triggerValue={typeof window !== 'undefined' ? window.location.href : ''}
/>

## Recursos del curso

<div align="middle"><img width="400" src="https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/cover.jpg" /></div>

- **[Libro electrónico]** [XIAO: Gran potencia, placa pequeña: domina Arduino y TinyML](https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/)

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintas opciones de soporte y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
