---
description: Introducción a Wio Tracker L1 Pro (1W) y Wio Tracker L1 1W Dev Kit, incluidas las diferencias entre modelos, especificaciones, carga, conectores y asignaciones de pines.
title: Introducción a Wio Tracker L1 1W
keywords:
  - Wio Tracker L1 1W
  - Wio Tracker L1 Pro (1W)
  - Wio Tracker L1 1W Dev Kit
  - Meshtastic
  - nRF52840
image: https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-hero.jpg
slug: /wio_tracker_l1_1w_intro
sidebar_position: 1.1
last_update:
  date: 11/04/2026
  author: Seeed Studio
createdAt: '2026-10-09'
updatedAt: '2026-11-04'
url: https://wiki.seeedstudio.com/es/wio_tracker_l1_1w_intro/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-hero.jpg" alt="Wio Tracker L1 Pro (1W) with its enclosure, display, controls, and LoRa antenna" width={600} style={{maxWidth: '100%', height: 'auto'}} /></p>

Wio Tracker L1 1W es un nodo [Meshtastic](https://meshtastic.org/) basado en el Nordic nRF52840, un módulo LoRa Wio-SX1262-1W y un receptor GNSS L76KB. Combina mensajería y uso compartido de ubicación sin conexión a la red con una capacidad de transmisión de hasta 1 W, controles locales y una interfaz Grove para periféricos compatibles.

Para instalar el firmware, emparejar mediante Bluetooth y configurar LoRa, consulta [Primeros pasos con Wio Tracker L1 1W](./Meshtastic_Network/get_started_with_wio_tracker_l1_1w.md).

## Modelos L1 1W

:::tip
La serie incluye **Wio Tracker L1 Pro (1W)**, el dispositivo completo con carcasa y una **batería integrada de 2300 mAh**, y **Wio Tracker L1 1W Dev Kit**, el kit de desarrollo suministrado sin batería. Esta guía utiliza **Pro** y **Dev Kit** para distinguir los dos modelos.
:::

<Tabs groupId="l1-1w-model-overview">
<TabItem value="pro" label="Pro (1W)" default>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-overview.jpg" alt="Wio Tracker L1 Pro 1W product overview" width={800} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</TabItem>
<TabItem value="dev-kit" label="Kit de desarrollo de 1 W">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-overview.jpg" alt="Wio Tracker L1 1W Dev Kit product overview" width={800} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</TabItem>
</Tabs>

### Comparación de versiones {#model-comparison}

| Elemento | Wio Tracker L1 Pro (1W) | Wio Tracker L1 1W Dev Kit |
| --- | --- | --- |
| SKU | 100069265 | 100098816 |
| Formato | Dispositivo completo con carcasa | Kit de placa de desarrollo |
| Hardware LoRa | Wio-SX1262-1W | Wio-SX1262-1W |
| Capacidad de transmisión | Hasta 1 W (30 dBm) | Hasta 1 W (30 dBm) |
| Procesador | nRF52840 | nRF52840 |
| GNSS | L76KB | L76KB |
| Batería incluida | Batería integrada de 2300 mAh | No incluye batería |
| Alimentación USB | Fuente regulada de 5 V | Fuente regulada de 5 V capaz de suministrar al menos 2 A para funcionar a 1 W sin batería |
| Funcionamiento con batería | Utiliza la batería incluida | Requiere una batería compatible capaz de suministrar entre 2,5 y 5 A para alimentar el dispositivo |
| Uso habitual | Mensajería portátil y uso compartido de ubicación | Instalaciones personalizadas y nodos con alimentación externa |

La potencia nominal de 1 W describe la capacidad de salida de RF. La salida real depende de la configuración del firmware, la fuente de alimentación y los requisitos regionales; no garantiza una distancia de comunicación determinada.

## Descripción general

### Características

- **Radio LoRa de 1 W:** El módulo dedicado Wio-SX1262-1W proporciona una salida de RF de hasta 30 dBm. Configura la región de funcionamiento y la potencia de transmisión según tu ubicación y la instalación de la antena.

- **Posicionamiento integrado:** El receptor GNSS L76KB proporciona información de posición para compartir la ubicación y cuenta con una conexión independiente para la antena GNSS.

- **Funcionamiento con batería o alimentación externa:** Elige el Pro con una batería integrada de 2300 mAh o el Dev Kit para utilizarlo con una fuente externa o una batería compatible.

- **Entradas de carga USB-C y solar:** El circuito de carga BQ25616 acepta alimentación de la entrada USB o solar. Un interruptor de hardware independiente activa o desactiva la carga de la batería.

- **Controles locales y sonido:** Un joystick de cuatro direcciones con función de pulsación, un botón de menú, un botón de reinicio y un zumbador controlado por PWM permiten interactuar con el dispositivo.

- **Ampliación de periféricos:** El conector Grove proporciona dos líneas de señal y una alimentación nominal de 5 V para accesorios compatibles. Una interfaz OLED I2C y señales SWD permiten la integración de pantallas y el desarrollo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-sx1262-1w-module-banner.jpg" alt="Wio-SX1262-1W LoRa module overview" width={800} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

### Especificaciones {#specifications}

Los detalles del circuito que se indican a continuación describen el hardware v1.2. Comprueba la revisión marcada en tu placa al consultar las referencias de conectores y pines.

<table>
  <thead>
    <tr>
      <th scope="col">Elemento</th>
      <th scope="col">Especificación</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Procesador</td>
      <td>Nordic nRF52840<br />Arm Cortex-M4 con FPU, hasta 64 MHz</td>
    </tr>
    <tr>
      <td>Memoria integrada</td>
      <td>1 MB de memoria flash interna y 256 KB de RAM</td>
    </tr>
    <tr>
      <td>Memoria flash externa</td>
      <td>P25Q16SH-UXH-IR, 16 Mbit (2 MB), QSPI</td>
    </tr>
    <tr>
      <td rowSpan={2}>Conectividad inalámbrica</td>
      <td>LoRa: módulo Wio-SX1262-1W, interfaz SPI, capacidad de transmisión de hasta 1 W (30 dBm)</td>
    </tr>
    <tr>
      <td>Bluetooth LE a través del nRF52840</td>
    </tr>
    <tr>
      <td>GNSS</td>
      <td>Quectel L76KB, interfaz UART</td>
    </tr>
    <tr>
      <td rowSpan={3}>Interfaz</td>
      <td>OLED: interfaz FPC de 30 contactos con señales I2C</td>
    </tr>
    <tr>
      <td>Grove: conector de 4 pines y paso de 2,0 mm, dos líneas de señal y una alimentación nominal de 5 V<br />Salida máxima del circuito elevador: 200 mA</td>
    </tr>
    <tr>
      <td>SWD: señales SWDIO, SWCLK, reinicio, referencia de 3,3 V y tierra</td>
    </tr>
    <tr>
      <td>Zumbador</td>
      <td>Zumbador controlado por PWM</td>
    </tr>
    <tr>
      <td>Controles de usuario</td>
      <td>Interruptor de alimentación, interruptor de activación de carga, botón de menú, botón de reinicio y joystick de cuatro direcciones con función de pulsación</td>
    </tr>
    <tr>
      <td>Batería</td>
      <td>Pro: batería integrada de 2300 mAh<br />Dev Kit: no incluye batería; requiere una batería compatible capaz de suministrar entre 2,5 y 5 A para funcionar con batería</td>
    </tr>
    <tr>
      <td rowSpan={3}>Entrada de alimentación</td>
      <td>USB tipo C: 5 V<br />Utiliza una fuente capaz de suministrar al menos 2 A para que el Dev Kit funcione a 1 W sin batería</td>
    </tr>
    <tr>
      <td>Conector solar: J1, A2001WF-02A, 2 pines</td>
    </tr>
    <tr>
      <td>Conector de batería: J2, XH-2A-WT, 2 pines, paso de 2,5 mm</td>
    </tr>
    <tr>
      <td rowSpan={4}>Carga</td>
      <td>Cargador de batería: BQ25616</td>
    </tr>
    <tr>
      <td>Tensión de regulación de carga: 4,2 V</td>
    </tr>
    <tr>
      <td>Corriente de carga programada: aproximadamente 1,2 A, establecida por la resistencia ICHG de 560 Ω</td>
    </tr>
    <tr>
      <td>Límite programado de corriente de entrada del cargador: aproximadamente 2 A, establecido por la resistencia ILIM de 240 Ω</td>
    </tr>
    <tr>
      <td rowSpan={2}>Interruptores de alimentación</td>
      <td>Interruptor de activación de carga: SW3 controla el pin CE del cargador</td>
    </tr>
    <tr>
      <td>Interruptor principal de alimentación: SW1 controla la alimentación de los circuitos del dispositivo</td>
    </tr>
  </tbody>
</table>

#### Alimentación y carga

La corriente de carga es un ajuste del circuito, no la capacidad de la batería ni una corriente constante durante todo el ciclo de carga. La autonomía depende de la actividad de transmisión, el uso de GNSS, la configuración de la pantalla, los periféricos y el firmware instalado.

#### Uso del Dev Kit con una batería

1. Desconecta la alimentación externa y apaga el dispositivo antes de conectar una batería.
2. Utiliza una batería recargable de iones de litio de una sola celda, compatible con una carga de 4,2 V y adecuada para la corriente de carga configurada. Para funcionar con batería, esta debe ser capaz de suministrar entre 2,5 y 5 A. Comprueba el conector de 2,5 mm y la polaridad: el pin 1 de J2 es el positivo de la batería y el pin 2 es tierra.
3. Coloca el interruptor `CHARGE` en `ON`.
4. Conecta una fuente USB regulada de 5 V para cargar la batería.

El interruptor `CHARGE` es independiente del interruptor principal de alimentación. Cuando la carga está desactivada, ni la entrada USB ni la entrada solar cargan la batería. Para el uso con energía solar, selecciona un panel cuya tensión y polaridad cumplan los requisitos de entrada del hardware de 1 W.

Consulta [Activar la carga de la batería en el Dev Kit](./Meshtastic_Network/get_started_with_wio_tracker_l1_1w.md#activate-battery-charging-on-wio-tracker-l1-1w-dev-kit) para ver la ilustración del interruptor.

### Descripción general del hardware

**Placa de desarrollo: parte frontal y posterior**

<Tabs groupId="l1-1w-board-photos">
<TabItem value="front" label="Parte frontal" default>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-front.jpg" alt="Dev Kit front view with OLED display and controls" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</TabItem>
<TabItem value="back" label="Parte posterior">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-back.jpg" alt="Dev Kit back view with LoRa and GNSS modules" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</TabItem>
<TabItem value="dimensions" label="Dimensiones">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-dimensions.jpg" alt="Dev Kit board dimensions" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</TabItem>
</Tabs>

<details>
<summary>Vistas adicionales de la placa</summary>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-front-angle.jpg" alt="Dev Kit front at an angle, showing the display and connectors" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-back-angle.jpg" alt="Dev Kit back at an angle, showing modules and connectors" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</details>

**Etiquetas de conectores y controles**

<p style={{textAlign: 'center'}}>
  <a href="https://files.seeedstudio.com/wiki/1W/download.png" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/wiki/1W/download.png" alt="Wio Tracker L1 1W development board front and back, showing the OLED display, reset and menu buttons, joystick, power and charging switches, status LEDs, USB-C, Grove, solar, battery, LoRa antenna, and GNSS antenna connectors" width={1000} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  </a>
</p>

#### Controles y conectores

| Componente | Función |
| --- | --- |
| Interruptor de alimentación principal, SW1 | Enciende o apaga los circuitos del dispositivo |
| Interruptor de habilitación de carga, SW3 | Habilita o deshabilita la carga de la batería |
| Joystick, SW2 | Entradas arriba, abajo, izquierda, derecha y pulsación para la navegación |
| Botón de menú, K1 | Entrada de menú; su acción está definida por el firmware |
| Botón de reinicio, K2 | Reinicia el MCU; el bootloader instalado determina la acción para entrar en DFU |
| USB-C, USB1 | Alimentación y datos USB para actualizaciones de firmware |
| Conector de batería, J2 | Conexión de la batería |
| Conector solar, J1 | Conexión de entrada solar |
| Conector Grove, J3 | Señales de periféricos, 5 V y tierra |
| Conector OLED, J7 | Conexión FPC de la pantalla |

**Diagramas del sistema y de alimentación**

Selecciona tu modelo para ver su diagrama de bloques del sistema. Haz clic en un diagrama para abrir la imagen a tamaño completo.

<Tabs groupId="l1-1w-hardware-model">

<TabItem value="pro" label="Pro (1W)" default>

<p style={{textAlign: 'center'}}>
  <a href="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-system-block-diagram.png" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-system-block-diagram.png" alt="Wio Tracker L1 Pro 1W system block diagram showing power management, nRF52840, LoRa, GNSS, OLED, Grove, controls, and the Pro assembly without SW3" width={1000} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  </a>
</p>

</TabItem>

<TabItem value="dev-kit" label="Kit de desarrollo de 1W">

<p style={{textAlign: 'center'}}>
  <a href="https://files.seeedstudio.com/wiki/1W/1280X1280%20%281%29.PNG" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/wiki/1W/1280X1280%20%281%29.PNG" alt="Wio Tracker L1 1W development board system block diagram showing power management, nRF52840, LoRa, GNSS, OLED, Grove, controls, and the SW3 charging switch" width={1000} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  </a>
</p>

</TabItem>
</Tabs>

:::note Referencia de cableado
Algunas etiquetas GPIO de estos diagramas del sistema difieren de las asignaciones de pines del esquema v1.2 que se indican a continuación. Utiliza la [Lista de pines](#lista-de-pines) para el cableado GPIO y la tabla de [Especificaciones](#especificaciones) para los valores eléctricos nominales. El diagrama Pro muestra un montaje sin SW3; el diagrama del kit de desarrollo incluye el interruptor de carga.
:::

**Diagrama de bloques de alimentación del kit de desarrollo**

<p style={{textAlign: 'center'}}>
  <a href="https://files.seeedstudio.com/wiki/1W/power-block.svg" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/wiki/1W/power-block.svg" alt="Wio Tracker L1 1W v1.2 power diagram: USB-C and solar inputs feed the BQ25616 charger, with 4.2 V battery charging at approximately 1.2 A, a main power switch, 3.3 V supplies, and a switched 5 V Grove boost rated at 200 mA maximum" width={900} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  </a>
</p>

#### Antenas

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-whip-antenna.jpg" alt="Wio Tracker L1 Pro 1W whip antenna" width={800} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

Conecta una antena LoRa adecuada para la banda de funcionamiento antes de transmitir. Para funcionar a 1 W, la antena debe admitir una potencia de entrada de RF de al menos 1 W. No confundas las conexiones de las antenas GNSS y LoRa.

La recepción GNSS funciona mejor al aire libre, con una vista despejada del cielo. El alcance de LoRa depende de la ubicación de la antena, el terreno, los obstáculos, las interferencias y la configuración del módem.

<details>
<summary>Referencia de prueba de alcance en exteriores</summary>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-range-test.jpg" alt="Wio Tracker L1 Pro 1W outdoor range test map" width={800} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

El resultado ilustrado es una referencia de prueba; la distancia de comunicación varía según la instalación y las condiciones de funcionamiento.

</details>

#### Pantalla y expansión Grove

El dispositivo proporciona una interfaz OLED I2C. Utiliza una pantalla con la distribución de pines FPC correcta y un controlador compatible con el firmware instalado; la forma del conector por sí sola no garantiza la compatibilidad. Apaga el dispositivo antes de conectar o desconectar la pantalla.

El conector Grove suministra aproximadamente 5 V mediante un circuito elevador conmutado. Comprueba los requisitos de tensión, corriente y señal del periférico y mantén su carga dentro de la capacidad nominal de alimentación disponible. Habilita la compatibilidad correspondiente con el periférico o la telemetría en el firmware. Consulta [Conexión de sensores](./Meshtastic_Network/get_started_with_wio_tracker_l1_1w.md#sensor-connection) para obtener instrucciones de configuración.

## Lista de pines

Estas asignaciones se aplican a la PCB Wio Tracker L1 Pro (1W) v1.2. Los nombres como `P0.30` son identificadores GPIO del nRF52840, no números de pines del conector.

### Radio, GNSS y periféricos

| Función | Señal del esquema | GPIO del nRF52840 |
| --- | --- | --- |
| Reloj SPI de LoRa | `LoRa_SCK` | P0.30 |
| Salida de datos SPI de LoRa | `LoRa_MOSI` | P0.29 |
| Entrada de datos SPI de LoRa | `LoRa_MISO` | P0.02 |
| Selección de chip LoRa | `LoRa_CS` | P1.15 |
| Interrupción de LoRa | `LoRa_DIO1` | P0.07 |
| Estado ocupado de LoRa | `LoRa_BUSY` | P1.10 |
| Reinicio de LoRa | `LoRa_RST` | P1.07 |
| Habilitación de alimentación de LoRa | `Lora_PWR_EN` | P0.14 |
| Entrada del detector de LoRa | `LoRa_VDET` | P0.31 |
| Recepción UART de GNSS | `nRF_GNSS_RX` | P0.26 |
| Transmisión UART de GNSS | `nRF_GNSS_TX` | P0.27 |
| Activación de GNSS | `nRF_GNSS_WAKEUP` | P1.09 |
| Control de reinicio de GNSS | `nRF_GNSS_RESET` | P1.06 |
| Reloj I2C de OLED | `OLED_I2C_SCL` | P0.05 |
| Datos I2C de OLED | `OLED_I2C_SDA` | P0.06 |
| Señal 0 de Grove | `Grove_D0` | P1.11 |
| Señal 1 de Grove | `Grove_D1` | P1.14 |
| Habilitación del elevador de Grove | `Boost EN` | P0.13 |
| Zumbador | `BUZ_PWM` | P1.00 |
| Tensión de la batería | `BAT_ADC` | P0.03 |
| Habilitación de medición de la batería | `BAT_ADC_CTR` | P0.04 |
| Entrada de estado de carga | `nRF_Sig_Charge_State` | P1.13 |
| LED de malla | `Mesh_LED` | P1.01 |

### Botones y memoria flash externa

| Función | GPIO del nRF52840 |
| --- | --- |
| Botón de menú | P0.08 |
| Reinicio | P0.18 |
| Joystick izquierda / abajo | P0.11 / P0.12 |
| Joystick arriba / derecha / pulsación | P1.04 / P1.03 / P1.05 |
| Reloj QSPI / selección de chip | P0.20 / P0.25 |
| QSPI IO0 / IO1 | P0.19 / P0.23 |
| QSPI IO2 / IO3 | P0.21 / P0.22 |

## Compatibilidad del firmware

Utiliza firmware suministrado explícitamente para el hardware Wio Tracker L1 1W. El diseño de 1W utiliza un módulo de radio dedicado y una línea de alimentación LoRa controlada por software, por lo que la selección del firmware debe corresponder a la placa y no solo al nombre de la familia de productos L1.

La [guía de introducción](./Meshtastic_Network/get_started_with_wio_tracker_l1_1w.md) explica la instalación del firmware y la configuración de Bluetooth. Sus [instrucciones de recuperación del bootloader](./Meshtastic_Network/get_started_with_wio_tracker_l1_1w.md#device-bricked--bootloader-installation) siguen el procedimiento oficial de L1, con pestañas para Windows, macOS y Linux que cubren la instalación de herramientas, la detección del puerto serie y el flasheo. Lee la nota de compatibilidad del paquete antes de flashear un dispositivo de 1W.

## Documento

- [Calculadora de consumo de energía y duración de la batería de Wio Tracker L1 1W (.xlsx)](https://files.seeedstudio.com/wiki/1W/Wio_Tracker_L1_1W_Battery_Life_Hours.xlsx)

Descarga la hoja de cálculo y edita las celdas azules para calcular la duración estimada de la batería en horas.

## Recursos

<details>
<summary>Referencia del módulo Wio-SX1262-1W</summary>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-sx1262-1w-module-poster.jpg" alt="Wio-SX1262-1W module product poster" width={450} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</details>

- [Primeros pasos con Wio Tracker L1 1W](./Meshtastic_Network/get_started_with_wio_tracker_l1_1w.md)
- [Configuración de LoRa en Meshtastic](https://meshtastic.org/docs/configuration/radio/lora/)
- [Región LoRa por país](https://meshtastic.org/docs/configuration/region-by-country/)
- [Foro técnico de Seeed Studio](https://forum.seeedstudio.com/)

## Soporte técnico y debate sobre productos

<p style={{textAlign: 'center'}}>
  <a href="https://www.facebook.com/groups/1755190828846458" target="_blank" rel="noopener noreferrer">
    <img
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BannerQRCode_FBNew.jpg"
      alt="Join the Seeed Studio Meshtastic community on Facebook"
      style={{width: '90%', maxWidth: '800px', height: 'auto'}}
    />
  </a>
</p>

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum" aria-label="Seeed Studio forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email" aria-label="Contact Seeed Studio support"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord" aria-label="Join the Seeed Studio Discord community"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion" aria-label="Seeed Studio Wiki GitHub discussion"></a>
</div>
