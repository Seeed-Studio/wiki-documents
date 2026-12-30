---
description: "Placa de pantalla ePaper XIAO EE04 con XIAO ESP32-S3 Plus, compatible con paneles ePaper FPC de 24 y 50 pines, con carga de batería Li-Po y 3 botones de usuario."
title: Primeros pasos con EE04
keywords:
  - papel electrónico
image: https://files.seeedstudio.com/wiki/Epaper/EE04/EE04_2.webp
slug: /epaper_ee04
sidebar_position: 3
sku: 104990861,100075670,100064541,E25102101
type: gettingstarted
last_update:
  date: 12/30/2026
  author: Nemo
createdAt: '2025-09-25'
updatedAt: '2026-12-30'
url: https://wiki.seeedstudio.com/es/epaper_ee04/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Steppers from '@site/src/components/utils/Stepper';

# Primeros pasos con la placa de pantalla ePaper XIAO - EE04

<div class="table-center">
<table align="center">
    <tr>
        <th>Placa de pantalla ePaper XIAO EE04</th>
    </tr>
    <tr>
    <td><div align="center"><img width ={300} src="https://files.seeedstudio.com/wiki/Epaper/EE04/EE04_2.jpg" alt="XIAO ePaper Display Board EE04"/></div>
    <div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-ePaper-Display-Board-EE04-p-6560.html" target="_blank">
                <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
        </a>
    </div></td>
    </tr>
 </table>
</div>

## Introducción

Equipada con **XIAO ESP32-S3** Plus, la placa de pantalla EE04 admite pantallas ePaper de **24 pines** y **50 pines**. Cuenta con un conector de batería JST de 2,0 mm con interruptor de alimentación, un circuito integrado de carga y un botón de reinicio y tres botones de usuario. Es adecuada para proyectos ePaper de bajo consumo, como señalización digital, etiquetas electrónicas y paneles informativos portátiles.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/EE04_1.jpg" alt="XIAO ePaper Display Board EE04 with 24-pin and 50-pin ePaper connectors" style={{width:800, height:'auto'}}/></div>

### Características

- **Equipada con XIAO ESP32-S3 Plus:** Funciona inmediatamente al conectarse a una pantalla ePaper compatible.
- **Compatibilidad versátil con pantallas:** Compatible con una amplia gama de pantallas ePaper, admite interfaces de 24 y 50 pines con cambio sencillo mediante puentes.
- **Conector BAT con interruptor:** Facilita la conexión de la batería e integra un interruptor que permite gestionar la alimentación de forma eficiente y ahorrar energía.
- **Botones fáciles de usar:** Incluye 1 botón de reinicio y 3 botones programables por el usuario, lo que ofrece flexibilidad para acelerar los proyectos y personalizar las funciones.
- **Diseño de bajo consumo**: Adecuado para aplicaciones ePaper alimentadas por batería, con una autonomía habitual de 3 meses con una carga completa y la configuración predeterminada.

### Especificaciones de la placa de pantalla ePaper XIAO EE04

<div class="table-center">

| Parámetro | Descripción |
|-----------|-------------|
| Procesador | XIAO ESP32-S3 Plus |
| Conector ePaper | FPC de 24 pines y 0,5 mm<br />FPC de 50 pines y 0,5 mm |
| Conector de batería | JST de 2,0 mm |
| Interruptor | Encendido/apagado de la batería |
| Alimentación | - Batería de litio de 3,7 V<br />- USB tipo C |
| Botón | - 1 botón de reinicio<br />- 3 botones de usuario |

</div>

### Guía de selección de placas ePaper para EE04

<div class="table-center">

| Producto | Placa de pantalla ePaper EE04 | [Placa de expansión ePaper](https://wiki.seeedstudio.com/es/XIAO-eInk-Expansion-Board/) | [Placa controladora ePaper](https://wiki.seeedstudio.com/es/xiao_eink_expansion_board_v2/) |
|---------|---------------------------|---------------|-----------------|
| Procesador | XIAO ESP32-S3 Plus | XIAO Serie | XIAO Serie |
| Pantallas ePaper compatibles | ePaper de 24 pines<br />ePaper de 50 pines | ePaper de 24 pines | ePaper de 24 pines |
| Conector ePaper | FPC de 24 pines, 0,5 mm<br />FPC de 50 pines, 0,5 mm | FPC de 24 pines y 0,5 mm | FPC de 24 pines y 0,5 mm |
| Conector de batería | JST de 2,0 mm | / | JST de 2,0 mm |
| Interruptor | Encendido/apagado de la batería | / | Encendido/apagado de la batería |
| Botón | 1 botón de reinicio<br />3 botones de usuario | / | / |
| Puerto de E/S de expansión | / | conexión de otros controladores | conexión de sensores adicionales |

</div>

### Aplicaciones

- **Panel de control del hogar inteligente**: Muestra información en tiempo real, como actualizaciones meteorológicas, eventos del calendario y notificaciones de diversos dispositivos del hogar inteligente.
- **Monitorización energética**: Muestra datos de consumo de energía de contadores inteligentes, lo que ayuda a los propietarios a supervisar y gestionar su consumo de forma más eficiente.
- **Alertas de seguridad**: Muestra alertas y notificaciones sobre eventos de seguridad, como la detección de movimiento o la activación de sensores de puertas y ventanas.
- **Pantalla de termostato inteligente**: Muestra los niveles de temperatura y humedad, así como los ajustes de control del termostato inteligente.
- **Marco de fotos digital**: Crea un marco de fotos digital con WiFi que pueda mostrar imágenes de la red del hogar inteligente.

## Precauciones de hardware

:::danger Lee esto antes de escribir firmware o conectar la placa de pantalla ePaper XIAO EE04
1. **Nivel lógico y alimentación del panel**: Los GPIO del XIAO ESP32-S3 Plus utilizan lógica de 3,3 V. La línea de alimentación de 3,3 V del panel se conmuta mediante `PWR_EN` (**GPIO43**, activo en nivel alto, resistencia desplegable de 100K). Seeed_GFX2 pone GPIO43 en nivel alto en `display.begin()`; los programas que usan SPI directamente deben poner GPIO43 en nivel alto antes de comunicarse con el panel.
2. **Opción de placa Arduino requerida**: selecciona **Tools > Board > XIAO ESP32S3 Plus** y **Tools > PSRAM > OPI PSRAM** (opción FQBN `PSRAM=opi`). Compilar sin OPI PSRAM produce una pantalla en blanco.
3. **Botones de usuario**: KEY0 = GPIO2, KEY1 = GPIO3, KEY2 = GPIO5. Todos son activos en nivel bajo y cuentan con una resistencia de elevación externa de 10K y un condensador antirrebote de 100 nF; configúralos como `INPUT_PULLUP` y pon las pulsaciones en cola mientras se actualiza el panel.
4. **ADC de batería**: lee `A0` (**GPIO1**) solo mientras `ADC_EN` (**A5 / GPIO6**) esté en nivel alto; GPIO6 controla un interruptor de carga TPS22916 conectado a un divisor de 10K/10K (relación 2,0). En el ADC de 12 bits utiliza `(adcValue / 4095.0) * 3.3 * 2.0`.
5. **Puente**: coloca el puente en el lado correspondiente al conector del panel (24 o 50 pines). Una configuración incorrecta puede dejar la pantalla en blanco o dañar el panel.
6. **Bus SPI1 integrado reservado**: la memoria flash SPI integrada U5 (ZB25VQ32DSJG) y el chip de fuentes U6 (GT30L32S4W) comparten el bus SPI1 en GPIO11 (`SPI1_CLK`), GPIO12 (`SPI1_MISO`), GPIO13 (`SPI1_MOSI`), GPIO39 (`SPI1_CS0`, chip de fuentes) y GPIO40 (`SPI1_CS1`, memoria flash). No reutilices estos pines. No asignes GPIO40/GPIO41 a I2C: los pines de control del SY6974B (SY_SCL/SY_SDA/SY_INT) no están conectados a ningún GPIO de XIAO en el esquema (V1.2 y V1.4).
7. **Tiempo de actualización en color**: un panel Spectra 6 de 7,3 pulgadas tarda entre 30 y 40 s por actualización (se han medido unos 36,5 s). Esto es normal y no indica un bloqueo.
:::

```text title="AI Prompt: Board context for XIAO ePaper Display Board EE04"
You are helping me develop firmware for Seeed Studio XIAO ePaper Display Board EE04.
Key hardware facts:
- MCU / FQBN: XIAO ESP32-S3 Plus; esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi
- Logic level: 3.3 V; panel power enable GPIO43 (PWR_EN) is active high
- Battery ADC: drive GPIO6 (ADC_EN) HIGH, read GPIO1 (A0); formula (adcValue / 4095.0) * 3.3 * 2.0
- User buttons KEY0/KEY1/KEY2 = GPIO2/GPIO3/GPIO5, active low (INPUT_PULLUP)
- Jumper cap must match the 24-pin or 50-pin panel; required library: Seeed_GFX2 1.0.0
Reference doc: https://wiki.seeedstudio.com/epaper_ee04.md
Follow these constraints in all wiring advice and code.
Compile with arduino-cli before giving me the final code.
```

## Descripción general del hardware

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/hardwareoview.png" alt="XIAO ePaper Display Board EE04 hardware overview and pinout" style={{width:900, height:'auto'}}/></div>

<div class="table-center">

| Etiqueta del pin | GPIO | Funciones | Notas |
| :--- | :--- | :--- | :--- |
| A0 / D0 | GPIO1 | ADC de batería (BAT_ADC) | Leer solo mientras ADC_EN (GPIO6) esté en nivel alto; divisor de 10K/10K, relación 2,0 |
| D1 / A1 | GPIO2 | Botón de usuario KEY0 | Activo en nivel bajo, resistencia de elevación de 10K |
| D2 / A2 | GPIO3 | Botón de usuario KEY1 | Activo en nivel bajo, resistencia de elevación de 10K |
| D3 | GPIO4 | Panel ocupado (EDP_BUSY) | Señal de panel ocupado |
| D4 / A4 | GPIO5 | Botón de usuario KEY2 | Activo en nivel bajo, resistencia de elevación de 10K |
| D5 / A5 | GPIO6 | Habilitación del ADC de batería (ADC_EN) | Activo en nivel alto; controla el interruptor de carga U17 TPS22916 |
| D6 | GPIO43 | Habilitación de alimentación del panel (PWR_EN) | Activo en nivel alto, resistencia desplegable de 100K; controla la línea de alimentación de 3,3 V del panel |
| D7 | GPIO44 | Selección de chip SPI del panel (SPI0_CS) | |
| D8 | GPIO7 | Reloj SPI del panel (SPI0_CLK) | |
| D9 | GPIO8 | No conectado al panel | Sin MISO en EE04 |
| D10 | GPIO9 | Salida de datos SPI del panel (SPI0_MOSI) | |
| D11 | GPIO38 | Reinicio del panel (EDP_RES) | |
| D12 | GPIO39 | Selección del chip de fuentes integrado (SPI1_CS0) | SPI1 integrado reservado; no reutilizar |
| D13 | GPIO40 | Selección de la memoria flash SPI integrada (SPI1_CS1) | SPI1 integrado reservado; no reutilizar |
| D16 | GPIO10 | Datos/comandos del panel (EDP_DC) | |
| D17 | GPIO13 | MOSI SPI1 integrado (SPI1_MOSI) | Compartido por la memoria flash U5 y el chip de fuentes U6; no reutilizar |
| D18 | GPIO12 | MISO SPI1 integrado (SPI1_MISO) | Compartido por la memoria flash U5 y el chip de fuentes U6; no reutilizar |
| D19 | GPIO11 | Reloj SPI1 integrado (SPI1_CLK) | Compartido por la memoria flash U5 y el chip de fuentes U6; no reutilizar |
| EN | EN | Botón de reinicio (SW2) | Conectado al pin EN de XIAO |

</div>

:::tip

Esta versión de la placa de pantalla ePaper XIAO (ESP32-S3) - EE04 no admite la función NFC.

:::

### Pantallas ePaper compatibles con EE04

#### Conector de 24 pines para EE04

- [ePaper de 1,54 pulgadas - Monocromo 200x200](https://www.seeedstudio.com/1-54-Monochrome-ePaper-Display-with-200x200-Pixels-p-5776.html)
- [ePaper de 2,13 pulgadas - Monocromo 122x250](https://www.seeedstudio.com/2-13-Monochrome-ePaper-Display-with-122x250-Pixels-p-5778.html)
- [ePaper de 2,13 pulgadas - Cuatro colores 122x250](https://www.seeedstudio.com/2-13-Quadruple-Color-ePaper-Display-with-122x250-Pixels-p-5779.html)
- [ePaper de 2,9 pulgadas - Monocromo 296x128](https://www.seeedstudio.com/2-9-Monochrome-ePaper-Display-with-296x128-Pixels-p-5782.html)
- [ePaper de 2,9 pulgadas - Monocromo flexible 296x128](https://www.seeedstudio.com/2-9-Flexible-Monochrome-ePaper-Display-with-296x128-Pixels-p-5780.html)
- [ePaper de 2,9 pulgadas - Cuatro colores 128x296](https://www.seeedstudio.com/2-9-Quadruple-Color-ePaper-Display-with-128x296-Pixels-p-5783.html)
- [ePaper de 4,2 pulgadas - Monocromo 400x300](https://www.seeedstudio.com/4-2-Monochrome-ePaper-Display-with-400x300-Pixels-p-5784.html)
- [ePaper de 4,26 pulgadas - Monocromo 800x480](https://www.seeedstudio.com/4-26-Monochrome-SPI-ePaper-Display-p-6398.html)
- [ePaper de 5,83 pulgadas - Monocromo 648x480](https://www.seeedstudio.com/5-83-Monochrome-ePaper-Display-with-648x480-Pixels-p-5785.html)
- [ePaper de 7,5 pulgadas - Monocromo 800x480](https://www.seeedstudio.com/7-5-Monochrome-ePaper-Display-with-800x480-Pixels-p-5788.html)
- [ePaper de 7,5 pulgadas - Tricolor 800x480](https://www.seeedstudio.com/7-5-3-Color-SPI-ePaper-Display-p-6399.html)

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/37.png" alt="XIAO ePaper Display Board EE04 24-pin FPC connector and jumper position" style={{width:800, height:'auto'}}/></div>

:::tip
Al utilizar la XIAO ePaper Display Board, asegúrate de configurar el puente según el tipo de pantalla ePaper:

- Para pantallas ePaper de 24 pines → coloca el puente en 24 pines

⚠️ Una configuración incorrecta del puente puede impedir que la pantalla ePaper muestre contenido o hacer que lo muestre de forma anómala. Comprueba siempre la posición del puente antes de encender el dispositivo.

:::

#### Conector de 50 pines para EE04

- [ePaper Spectra6 de 7,3 pulgadas](https://www.seeedstudio.com/7-3inch-Six-Color-eInk-ePaper-Display-with-800x480-Pixels-p-6567.html)

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/36.png" alt="XIAO ePaper Display Board EE04 50-pin FPC connector and jumper position" style={{width:800, height:'auto'}}/></div>
:::tip
Al utilizar la XIAO ePaper Display Board, asegúrate de configurar el puente según el tipo de pantalla ePaper:
- Para pantallas ePaper de 50 pines → coloca el puente en 50 pines

⚠️ Una configuración incorrecta del puente puede impedir que la pantalla ePaper muestre contenido o hacer que lo muestre de forma anómala. Comprueba siempre la posición del puente antes de encender el dispositivo.

:::

### Botones de la XIAO ePaper Display Board EE04

La EE04 está equipada con 1 botón de reinicio y 3 botones programables por el usuario, lo que ofrece flexibilidad para la interacción y la personalización del proyecto.

<div class="table-center">

| Botón | Etiqueta del pin | GPIO | Función | Notas |
| :--- | :--- | :--- | :--- | :--- |
| KEY0 | D1 / A1 | GPIO2 | Botón de usuario (programable) | Activo en nivel bajo, resistencia pull-up de 10K, antirrebote de 100 nF |
| KEY1 | D2 / A2 | GPIO3 | Botón de usuario (programable) | Activo en nivel bajo, resistencia pull-up de 10K, antirrebote de 100 nF |
| KEY2 | D4 / A4 | GPIO5 | Botón de usuario (programable) | Activo en nivel bajo, resistencia pull-up de 10K, antirrebote de 100 nF |
| RESET | EN | EN | Botón de reinicio (SW2) | Conectado al pin EN del XIAO |

</div>

:::note
Los botones de usuario son programables y pueden configurarse para diversas funciones, como cambiar de página, seleccionar modos o activar acciones específicas en tu proyecto ePaper.
:::

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/39.jpg" alt="XIAO ePaper Display Board EE04 user buttons and reset button" style={{width:700, height:'auto'}}/></div>

### Selección del puente para EE04

La EE04 admite pantallas ePaper de 24 y 50 pines. Utiliza el puente para seleccionar la configuración de pines correcta para tu pantalla:

- **Modo de 24 pines**: coloca el puente en el lado de 24 pines
- **Modo de 50 pines**: coloca el puente en el lado de 50 pines

:::caution
Asegúrate de que el puente esté colocado correctamente según el número de pines de tu pantalla ePaper. Una colocación incorrecta puede causar problemas de visualización o dañar la pantalla.
:::

### Conector de batería de la EE04

La placa cuenta con un conector de batería JST de 2,0 mm con interruptor de alimentación, que permite alimentar el dispositivo con una batería de litio de 3,7 V para aplicaciones portátiles. El circuito integrado de carga permite cargar la batería mediante USB Type-C.

:::note
El cargador integrado es el SY6974B (U12). Tanto en los esquemas V1.2 como en los V1.4, sus señales de control (SY_SCL/SY_SDA/SY_INT, conectadas a +3,3 V mediante las resistencias pull-up R113/R137/R61) no están conectadas a ningún GPIO del XIAO, y GPIO40 está conectado a la memoria flash SPI integrada (SPI1_CS1), por lo que no debes reutilizar GPIO40 ni GPIO41 para I2C.
:::

Cuando el dispositivo funciona con batería, los siguientes fenómenos son comportamientos normales inherentes al propio firmware de SenseCraft Seeedash.

- El dispositivo entrará automáticamente en modo de bajo consumo entre actualizaciones
- La duración de la batería depende de la frecuencia de actualización (normalmente 3 meses con una carga completa y la configuración predeterminada)
- El dispositivo mostrará un icono de batería baja en la esquina superior derecha cuando el nivel de batería sea inferior al 20 %

## Primeros pasos con SenseCraft Seeedash

Esta sección te guiará para conectar tu EE04 a la plataforma SenseCraft Seeedash, lo que te permitirá actualizar fácilmente el contenido de la pantalla de forma inalámbrica.

:::note
**¿Qué pantalla utiliza esta guía?** A diferencia de las placas para un solo panel, la EE04 admite varios paneles ePaper (consulta la sección **Pantallas ePaper compatibles** anterior). Esta guía utiliza como ejemplo la **pantalla ePaper monocroma de 7,5 pulgadas (800 x 480)** en todos los pasos; todas las capturas de pantalla siguientes se tomaron con este panel. Si tienes una pantalla diferente, simplemente selecciona el modelo de tu panel al flashear el firmware en el paso 2; los pasos restantes son exactamente iguales.
:::

:::caution
**¿No aparece la pantalla de bienvenida al encenderla por primera vez? Es normal.** Como la EE04 admite varios paneles ePaper, el firmware de fábrica no viene preinstalado para ninguna pantalla específica. Cuando conectes una pantalla y enciendas una placa nueva, lo más probable es que la pantalla permanezca en blanco; esto **no** significa que la placa o la pantalla estén averiadas. Primero debes flashear el firmware de SenseCraft Seeedash correspondiente a tu modelo de pantalla (paso 2 a continuación); las interfaces de bienvenida y configuración de red aparecerán después del flasheo.
:::
### Instalación del equipo para EE04

**Paso 1. Conecta la pantalla y la placa**
Conecta con cuidado el cable FPC de tu pantalla ePaper al conector de la placa controladora EE04. Asegúrate de que el mecanismo de bloqueo esté bien cerrado.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/Connect.gif" alt="Connecting the ePaper FPC cable to the XIAO ePaper Display Board EE04" style={{width:800, height:'auto'}}/></div>

**Paso 2. Flashea el firmware HMI para tu pantalla**

Mantén la placa EE04 conectada a tu ordenador con un cable USB Type-C de **datos** (el mismo cable se utiliza para la alimentación y el flasheo) y, a continuación:

1. Visita la [plataforma SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) e inicia sesión en tu cuenta.
2. Abre **Tools** → **Firmware Flasher** en el menú de la izquierda.
3. En la lista de dispositivos, selecciona **XIAO EE04 DIY Kit**.
4. Selecciona la opción de firmware que corresponda al modelo de pantalla conectado a tu placa. **En esta guía utilizamos la pantalla monocroma de 7,5 pulgadas y 800 x 480**; selecciona aquí tu propio panel si es diferente.
5. Haz clic en **Flash**, elige el puerto serie de tu placa en la ventana emergente y espera a que finalice el flasheo.

:::tip
Si no aparece ningún puerto serie, pulsa el botón **RESET** de la placa y vuelve a intentarlo. Asegúrate también de que tu cable USB-C admita la transferencia de datos y no solo la carga.
:::

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/HMI_7.png" alt="Selecting XIAO EE04 DIY Kit in the SenseCraft Seeedash Firmware Flasher" style={{width:800,height:'auto'}}/></div>

**Paso 3. Entra en el modo de configuración de red**
Una vez completado el flasheo del firmware, la placa se reinicia automáticamente. La pantalla muestra primero la imagen de bienvenida y después se actualiza para mostrar la interfaz de configuración de red. Esto indica que el dispositivo está listo para conectarse a la red Wi-Fi.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/HMI_1.png" alt="EE04 network configuration screen" style={{width:300,height:'auto'}}/></div>


### Configuración de red para EE04

**Paso 4. Configura la red Wi-Fi mediante un teléfono móvil**
Utiliza tu teléfono móvil para escanear el código QR que aparece en la pantalla. Sigue las indicaciones del teléfono para introducir el SSID y la contraseña de tu red Wi-Fi local y conectar la EE04 a Internet.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/Step_4.png" alt="Scanning the QR code to configure Wi-Fi" style={{width:600,height:'auto'}}/></div>

**Paso 5. Obtén el código de vinculación**
Una vez configurada la red correctamente, la pantalla se actualizará de nuevo y mostrará un **código de vinculación** único. Necesitarás este código para el siguiente paso.
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/HMI_2.png" alt="EE04 pair code screen" style={{width:300,height:'auto'}}/></div>

### Vinculación con la plataforma y actualización de la EE04

**Paso 6. Vincula el dispositivo en SenseCraft Seeedash**
Accede a la [plataforma SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi/device). Inicia sesión en tu cuenta. Ve a la sección de gestión de dispositivos y selecciona "New Device". Introduce el código de vinculación que aparece en tu pantalla de tinta electrónica.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/9.png" alt="Adding a new device on SenseCraft Seeedash" style={{width:800, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/8.png" alt="Entering the pair code on SenseCraft Seeedash" style={{width:500, height:'auto'}}/></div>

**Paso 7. Crea y envía una nueva interfaz**     
En la plataforma SenseCraft Seeedash, selecciona la plantilla adecuada para la pantalla de 7,5 pulgadas para crear una nueva interfaz o subir una imagen.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/10.png" alt="Creating a new UI on SenseCraft Seeedash" style={{width:800, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/HMI_5.png" alt="Selecting the 7.5-inch screen template on SenseCraft Seeedash" style={{width:500, height:'auto'}}/></div>

**Paso 8. Aplica tus imágenes**
Cuando hayas terminado, haz clic en el botón "Apply" y selecciona tu dispositivo EE04.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/HMI_6.png" alt="Applying the image to the EE04 device" style={{width:800, height:'auto'}}/></div>

**Paso 9. Visualiza el contenido en la pantalla**
Por último, la EE04 recibirá los datos y actualizará la pantalla de 7,5 pulgadas con tu nuevo contenido.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/HMI_4.png" alt="EE04 displaying the new image" style={{width:300, height:'auto'}}/></div>


## Primeros pasos con Arduino

### Instala la biblioteca Seeed_GFX2 para EE04

<Tabs>
<TabItem value="gui" label="Arduino IDE" default>

:::tip
Esta biblioteca tiene la misma función que la biblioteca TFT y **no** es compatible con ella. Si has instalado la biblioteca TFT u otras bibliotecas de pantalla similares, desinstálalas primero.
:::

**Paso 1.** Descarga la biblioteca Seeed_GFX2 desde GitHub.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/14.png" alt="Downloading Seeed_GFX2 from GitHub" style={{width:800, height:'auto'}}/></div>

<div align="center">
<a href="https://github.com/Seeed-Studio/Seeed_GFX2" target="_blank">
<p style={{textAlign: 'center'}}><button type="button" className="download" style={{backgroundColor: '#00A418', borderRadius: '8px', border: 'none', color: '#fff', padding: '12px 24px', textAlign: 'center', textDecoration: 'none', display: 'inline-block', fontSize: '16px', margin: '4px 2px', cursor: 'pointer'}}>Haz clic aquí para descargar</button></p>
</a>
</div>

**Paso 2.** Ve a **Sketch > Include Library > Add .ZIP Library** y selecciona la biblioteca descargada.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/15.png" alt="Arduino IDE Add .ZIP Library dialog" style={{width:500, height:'auto'}}/></div>

</TabItem>
<TabItem value="cli" label="CLI">

**Paso 1.** Instala el paquete de placas ESP32 (compilación verificada con `esp32:esp32` 3.3.10):

```bash
arduino-cli config init
arduino-cli config add board_manager.additional_urls https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
arduino-cli core update-index
arduino-cli core install esp32:esp32
```

**Paso 2.** Instala Seeed_GFX2 desde GitHub. No está en el índice del gestor de bibliotecas de Arduino; el repositorio tiene la etiqueta de versión `v1.0.0`. Las instalaciones con `--git-url` están deshabilitadas de forma predeterminada en `arduino-cli`, así que habilítalas primero:

```bash
arduino-cli config set library.enable_unsafe_install true
arduino-cli lib install --git-url https://github.com/Seeed-Studio/Seeed_GFX2.git#v1.0.0
```

</TabItem>
</Tabs>

### Configurar y cargar el ejemplo HelloWorld de EE04

<Tabs>
<TabItem value="gui" label="Arduino IDE" default>

**Paso 1.** Abre el ejemplo mediante este menú:
File → Examples → Seeed_GFX2 → ePaper Displays → Expansion Board Series → ESP32 Series → XIAO ePaper Display Board - EE04 → 7.5-inch ePaper - Monochrome 800x480 → 7_5_inch_Monochrome_HelloWorld

:::note
Esta guía utiliza como ejemplo la **pantalla ePaper monocromática de 7,5 pulgadas (800 x 480)**. Si tienes una pantalla diferente, abre la carpeta de ejemplos correspondiente al modelo de tu panel en `EE04`.
:::

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/GFX2_EE04_demo_1.png" alt="Seeed_GFX2 EE04 examples in the Arduino IDE Examples menu" style={{width:800, height:'auto'}}/></div>

**Paso 2.** Selecciona la placa en **Tools > Board > XIAO ESP32S3 Plus** y tu puerto serie en **Tools > Port**.

**Paso 3.** Habilita PSRAM en **Tools > PSRAM > OPI PSRAM**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/17.png" alt="Selecting OPI PSRAM in the Arduino IDE Tools menu" style={{width:400, height:'auto'}}/></div>

**Paso 4.** Haz clic en **Upload**.

</TabItem>
<TabItem value="cli" label="CLI">

**Paso 1.** Abre una terminal en la carpeta del ejemplo dentro de la biblioteca Seeed_GFX2 y compila el programa:

```bash
arduino-cli compile --fqbn "esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi" .
```

**Paso 2.** Carga el programa en la placa:

```bash
arduino-cli upload -p <PORT> --fqbn "esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi" .
```

**Paso 3.** Abre el monitor serie a 115200 baudios:

```bash
arduino-cli monitor -p <PORT> -c baudrate=115200
```

:::note
`PSRAM=opi` en el FQBN equivale a seleccionar **Tools > PSRAM > OPI PSRAM** en Arduino IDE.
:::

</TabItem>
</Tabs>

Ahora verás el resultado en la pantalla ePaper. A continuación se muestra el resultado del ejemplo HelloWorld.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/GFX2_EE04_demo.png" alt="HelloWorld example output on the 7.5-inch ePaper display" style={{width:300, height:'auto'}}/></div>

## Descripción general del software

### Botones de usuario en XIAO ePaper Display Board(ESP32-S3) - EE04

Esta sección muestra cómo leer los estados de los botones y responder a sus pulsaciones mediante Arduino.
Todos los botones son activos en nivel bajo, lo que significa que se leen como BAJO al pulsarlos y ALTO al soltarlos.
Ejemplo básico de lectura de botones
Este ejemplo muestra cómo detectar pulsaciones de botones e imprimir mensajes en el monitor serie.

```cpp
/*
 * Board     : Seeed Studio XIAO ePaper Display Board EE04
 * FQBN      : esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi
 * Libraries : Arduino ESP32 core only
 * Baud      : 115200
 */
// reTerminal E Series - Button Test
// Based on hardware schematic

// Define button pins according to schematic
const int BUTTON_KEY0 = 2;   // KEY0 - GPIO2
const int BUTTON_KEY1 = 3;   // KEY1 - GPIO3
const int BUTTON_KEY2 = 5;   // KEY2 - GPIO5

// Button state variables
bool lastKey0State = HIGH;
bool lastKey1State = HIGH;
bool lastKey2State = HIGH;

void setup() {
  // Initialize serial communication
  Serial.begin(115200);
  while (!Serial) {
    delay(10); // Wait for serial port to connect
  }

  Serial.println("=================================");
  Serial.println("Press any button to see output");
  Serial.println();

  // Configure button pins as inputs
  // Hardware already has pull-up resistors, so use INPUT mode
  pinMode(BUTTON_KEY0, INPUT_PULLUP);
  pinMode(BUTTON_KEY1, INPUT_PULLUP);
  pinMode(BUTTON_KEY2, INPUT_PULLUP);

  // Read initial states
  lastKey0State = digitalRead(BUTTON_KEY0);
  lastKey1State = digitalRead(BUTTON_KEY1);
  lastKey2State = digitalRead(BUTTON_KEY2);

  Serial.println("Setup complete. Ready to detect button presses...");
}

void loop() {
  // Read current button states
  bool key0State = digitalRead(BUTTON_KEY0);
  bool key1State = digitalRead(BUTTON_KEY1);
  bool key2State = digitalRead(BUTTON_KEY2);

  // Check KEY1
  if (key0State != lastKey0State) {
    if (key0State == LOW) {
      Serial.println("KEY0 (GPIO2) pressed!");
    } else {
      Serial.println("KEY0 (GPIO2) released!");
    }
    lastKey0State = key0State;
    delay(50); // Debounce delay
  }

  // Check KEY2
  if (key1State != lastKey1State) {
    if (key1State == LOW) {
      Serial.println("KEY1 (GPIO3) pressed!");
    } else {
      Serial.println("KEY1 (GPIO3) released!");
    }
    lastKey1State = key1State;
    delay(50); // Debounce delay
  }

  // Check KEY3
  if (key2State != lastKey2State) {
    if (key2State == LOW) {
      Serial.println("KEY2 (GPIO5) pressed!");
    } else {
      Serial.println("KEY2 (GPIO5) released!");
    }
    lastKey2State = key2State;
    delay(50); // Debounce delay
  }

  delay(10); // Small delay to prevent excessive CPU usage
}
```

#### Resultado esperado

```text title="Expected serial output"
=================================
Press any button to see output

Setup complete. Ready to detect button presses...
KEY0 (GPIO2) pressed!
KEY0 (GPIO2) released!
KEY1 (GPIO3) pressed!
KEY1 (GPIO3) released!
KEY2 (GPIO5) pressed!
KEY2 (GPIO5) released!
```

```text title="AI Prompt: Adapt this demo"
You are helping me modify Arduino firmware for Seeed Studio XIAO ePaper Display Board EE04.
Board facts:
- FQBN: esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi
- Key constraints: user buttons KEY0/KEY1/KEY2 = GPIO2/GPIO3/GPIO5, active low (INPUT_PULLUP); panel power enable GPIO43 is active high
- Serial baud rate: 115200
Start from "### User Buttons on XIAO ePaper Display Board(ESP32-S3) - EE04" on https://wiki.seeedstudio.com/epaper_ee04.md
My change: [describe what you want to build]
Compile with arduino-cli before giving me the final code.
```

### Uso de la batería en XIAO ePaper Display Board(ESP32-S3) - EE04

Cuando funciona con batería:

- El dispositivo entrará automáticamente en modo de bajo consumo entre actualizaciones

- La duración de la batería depende de la frecuencia de actualización (normalmente 3 meses con una carga completa y la configuración predeterminada)

- El dispositivo mostrará un icono de batería baja en la esquina superior derecha cuando el nivel de batería sea inferior al 20 %

:::tip
Si quieres escribir tu propio código para leer el voltaje de la batería, añadir un retardo de 10 ms antes de la función analogRead() mejorará la precisión.
:::


<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/ee04battery.jpg" alt="XIAO ePaper Display Board EE04 battery connector and power switch" style={{width:700, height:'auto'}}/></div>

```cpp
/*
 * Board     : Seeed Studio XIAO ePaper Display Board EE04
 * FQBN      : esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi
 * Libraries : Arduino ESP32 core only
 * Baud      : 115200
 */
#define VOLTAGE_PIN A0 //GPIO1
#define ADC_ENABLE_PIN A5 //GPIO6

void setup() {
  Serial.begin(115200);
  delay(10);

  pinMode(VOLTAGE_PIN, INPUT);
  pinMode(ADC_ENABLE_PIN, OUTPUT);
  digitalWrite(ADC_ENABLE_PIN , HIGH);
}


void loop() {
  analogReadResolution(12); 
  int adcValue = analogRead(VOLTAGE_PIN);
  // A0/GPIO1 sees VBAT through a 10K/10K divider (ratio 2.0);
  // 12-bit ADC full scale is 3.3 V: (adcValue / 4095.0) * 3.3 * 2.0
  float voltage = (adcValue / 4095.0) * 3.3 * 2.0;
  Serial.print("ADC Value: ");
  Serial.print(adcValue);
  Serial.print(" Voltage: ");
  Serial.print(voltage, 3);
  Serial.println(" V");
  delay(10);
}
```

#### Resultado esperado

```text title="Expected serial output"
ADC Value: 2048 Voltage: 3.301 V
ADC Value: 2050 Voltage: 3.304 V
```

Los valores impresos siguen la fórmula `(adcValue / 4095.0) * 3.3 * 2.0` y cambian según el voltaje de la batería.

```text title="AI Prompt: Adapt this demo"
You are helping me modify Arduino firmware for Seeed Studio XIAO ePaper Display Board EE04.
Board facts:
- FQBN: esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi
- Key constraints: battery ADC on A0/GPIO1 with enable A5/GPIO6 HIGH while sampling; formula (adcValue / 4095.0) * 3.3 * 2.0
- Serial baud rate: 115200
Start from "### User Battery on XIAO ePaper Display Board(ESP32-S3) - EE04" on https://wiki.seeedstudio.com/epaper_ee04.md
My change: [describe what you want to build]
Compile with arduino-cli before giving me the final code.
```

## Solución de problemas

### P1: ¿Por qué la pantalla está en blanco en una XIAO ePaper Display Board EE04 nueva?

La EE04 es compatible con muchos paneles, por lo que el firmware de fábrica no viene preinstalado para una pantalla específica. Cuando conectes una pantalla y enciendas una placa nueva, lo más probable es que la pantalla permanezca en blanco; esto no significa que la placa o la pantalla estén averiadas.

- Primero, flashea el firmware de SenseCraft Seeedash que corresponda a tu modelo de pantalla: abre **Tools > Firmware Flasher** en la plataforma SenseCraft Seeedash, selecciona **XIAO EE04 DIY Kit** y elige la opción correspondiente a tu panel.
- Comprueba que el puente corresponda al conector del panel (de 24 o 50 pines).

### P2: ¿Por qué falla la carga del sketch en Arduino IDE?

La causa más común es una selección incorrecta de la placa o del puerto, o un cable inadecuado.

- Selecciona **Tools > Board > XIAO ESP32S3 Plus** y el puerto correcto en **Tools > Port**.
- Utiliza un cable USB-C que admita transferencia de datos, no uno que solo sirva para cargar.
- Pulsa el botón **RESET** de la placa y vuelve a intentarlo.
- Activa **Tools > PSRAM > OPI PSRAM** antes de cargar el sketch.

### P3: ¿Por qué el panel sigue en blanco después de cargar un ejemplo de Seeed_GFX2?

- Comprueba que el cable FPC esté insertado en la orientación correcta y fijado en el conector.
- Verifica que el puente corresponda al conector del panel (de 24 o 50 pines); una configuración incorrecta del puente puede dejar la pantalla en blanco o dañar el panel.
- Abre el ejemplo de Seeed_GFX2 que corresponda exactamente a tu modelo de panel en `XIAO ePaper Display Board - EE04`.
- Activa **Tools > PSRAM > OPI PSRAM**.
- Para sketches personalizados que utilicen SPI directamente sin Seeed_GFX2, establece GPIO43 (PWR_EN) en nivel alto antes de comunicarte con el panel; Seeed_GFX2 lo hace por ti.

### P4: ¿Por qué parece incorrecta la lectura del voltaje de la batería?

- Utiliza la fórmula de 12 bits `(adcValue / 4095.0) * 3.3 * 2.0`; A0/GPIO1 mide la batería a través de un divisor de 10K/10K (relación 2.0).
- Establece A5/GPIO6 (ADC_EN) en nivel alto durante el muestreo; esto activa el interruptor de carga TPS22916 que alimenta el divisor.

### P5: ¿Por qué un panel Spectra 6 de 7,3 pulgadas tarda entre 30 y 40 s en actualizarse?

Esto es normal en los paneles a color Spectra 6 (se han medido unos 36,5 s por actualización); no se trata de un bloqueo. Ten en cuenta este tiempo al configurar los tiempos de espera y diseñar la interfaz de usuario.

```text title="AI Prompt: Debug XIAO ePaper Display Board EE04 issues"
You are helping me troubleshoot Seeed Studio XIAO ePaper Display Board EE04.
Board facts:
- FQBN: esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi
- Key constraints: OPI PSRAM must be enabled; jumper cap must match the 24-pin or 50-pin panel; panel power enable GPIO43 is active high
Reference doc: https://wiki.seeedstudio.com/epaper_ee04.md
What I ran: [command or sketch name]
What happened: [paste the full serial log here]
Identify the likely cause and give a minimal fix to test.
```

## Recursos

- **[PDF]** [Esquema de Seeed Studio XIAO ePaper Display EE04](https://files.seeedstudio.com/wiki/Epaper/EE04/XIAO_ePaper_Display_Board_EE04_SCH_V1.2.pdf)
- **[PDF]** [Archivo 3D de Grabcad de Seeed Studio XIAO ePaper Display EE04](https://grabcad.com/library/xiao-epaper-display-board-esp32-s3-ee04-1)
- **[ZIP]** [Esquema y PCB de Seeed Studio XIAO ePaper Display EE04](https://files.seeedstudio.com/wiki/Epaper/EE04/XIAO_ePaper_Display_Board_EE04_V1.2_SCH&PCB.zip)
- **[PDF]** [Esquema V1.4 de Seeed Studio XIAO ePaper Display EE04](https://files.seeedstudio.com/wiki/Epaper/EE04/XIAO%20ePaper%20Display%20Board%20EN04_V1.4.pdf) (placa portadora V1.4 compartida por EE04 y EN04; el esquema lleva el título EN04)
- **[ZIP]** [Esquema y PCB V1.4 de Seeed Studio XIAO ePaper Display EE04](https://files.seeedstudio.com/wiki/Epaper/EE04/XIAO%20ePaper%20Display%20Board%20EN04_V1.4.zip) (placa portadora V1.4 compartida por EE04 y EN04)
- **[GitHub]** [Biblioteca Seeed_GFX2](https://github.com/Seeed-Studio/Seeed_GFX2)



## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintos tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para adaptarnos a diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
