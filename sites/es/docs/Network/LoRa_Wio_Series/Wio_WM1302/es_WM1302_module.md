---
description: Primeros pasos con el módulo de puerta de enlace LoRaWAN® WM1302.
title: Módulo de puerta de enlace LoRaWAN® WM1302
keywords:
  - wio
  - docusaurus
image: https://files.seeedstudio.com/wiki/WM1302_module/WM1302_3.webp
slug: /WM1302_module
sku: 114992549, 114992550, 114992629, 114992628, 113100022, 114992967, 114992969, 114992991, 100021717, 114993268
last_update:
  date: 12/15/2025
  author: David Du
createdAt: '2023-01-30'
updatedAt: '2026-03-03'
url: https://wiki.seeedstudio.com/es/WM1302_module/
---

<!-- ![](https://files.seeedstudio.com/wiki/WM1302_module/WM1302_3.jpeg) -->
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/WM1302_module/WM1302_3.jpeg" alt="pir" width={600} height="auto" /></p>

<!-- <p style="text-align:center"><a href="https://www.seeedstudio.com/WM1302-LoRaWAN-Gateway-Module-SPI-EU868-p-4889.html" target="_blank"><img src="https://files.seeedstudio.com/wiki/Seeed-WiKi/docs/images/get_one_now.png" border=0 /></a></p>  -->
[<p><img src="https://files.seeedstudio.com/wiki/common/Get_One_Now_Banner.png" alt="pir" width={600} height="auto" /></p>](https://www.seeedstudio.com/WM1302-LoRaWAN-Gateway-Module-SPI-EU868-p-4889.html)
> LoRaWAN® es una marca utilizada bajo licencia de LoRa Alliance®.
La marca LoRa® es una marca comercial de Semtech Corporation o sus filiales.

:::note
Recientemente hemos lanzado la Wio-E5 Serie, basada en el módulo Wio-E5.

Haz clic [aquí](https://www.seeedstudio.com/lora-c-755.html?product_list_stock=3) para conocer a los nuevos miembros de la familia LoRa-E5, desde el [módulo Wio-E5](https://wiki.seeedstudio.com/es/LoRa-E5_STM32WLE5JC_Module/) y el [módulo Grove](https://wiki.seeedstudio.com/es/Grove_LoRa_E5_New_Version/) hasta las [miniplacas de desarrollo](https://wiki.seeedstudio.com/es/LoRa_E5_mini/) y el [kit de desarrollo](https://wiki.seeedstudio.com/es/LoRa_E5_Dev_Board/).

Para obtener más información sobre cómo crear un nodo final LoRaWAN® con el paquete MCU STM32Cube para la serie STM32WL (SDK), conectarse a una red LoRaWAN® y enviarle datos, consulta las páginas wiki de las [miniplacas de desarrollo](https://wiki.seeedstudio.com/es/LoRa_E5_mini/) y el [kit de desarrollo](https://wiki.seeedstudio.com/es/LoRa_E5_Dev_Board/).
:::

:::note
El módulo WM1302 ofrece dos versiones con interfaces distintas. La versión `SPI` es actualmente la opción más utilizada. Si prefieres la versión `USB`, las modificaciones de hardware requieren ciertos ajustes en el firmware oficial original para que el módulo funcione correctamente. Para obtener más detalles, consulta la sección de **preguntas frecuentes**.
:::

El módulo WM1302 es una nueva generación de módulos de puerta de enlace LoRaWAN® con formato mini-PCIe. Basado en el chip LoRaWAN® de banda base Semtech® SX1302, el WM1302 aprovecha un mayor potencial de transmisión inalámbrica de largo alcance para productos de puerta de enlace. Ofrece mayor sensibilidad, menor consumo de energía y menor temperatura de funcionamiento que los anteriores chips LoRa® SX1301 y SX1308.

El módulo de puerta de enlace LoRaWAN® WM1302 cuenta con versiones SPI y USB para las bandas de frecuencia US915 y EU868, lo que permite elegir entre una amplia gama de planes de frecuencia LoRaWAN®, incluidos EU868, US915, AS923, AS920, AU915, KR920 e IN865.

El módulo WM1302 cuenta con las certificaciones CE, FCC y Telec, lo que ayuda a simplificar el proceso de desarrollo y certificación de los dispositivos de puerta de enlace LoRaWAN®.

El WM1302 está diseñado para aplicaciones M2M e IoT y puede utilizarse ampliamente en escenarios compatibles con puertas de enlace LPWAN. Es una opción ideal para reducir considerablemente las dificultades técnicas y el tiempo necesarios para desarrollar dispositivos de puerta de enlace LoRa®, incluidas puertas de enlace LoRaWAN®, puntos de acceso, etc.

## Características

- **Equipado con el chip LoRa® de banda base Semtech® SX1302**, con un consumo de energía extremadamente bajo y alto rendimiento.
- **Formato mini-PCIe con conector de borde estándar de 52 pines**, fácil de integrar con diversos dispositivos de puerta de enlace.
- **Temperatura de funcionamiento ultrabaja**, sin necesidad de disipación de calor adicional, lo que reduce el tamaño de la puerta de enlace LoRaWAN®.
- **Alta sensibilidad** de hasta -139 dBm a SF12 con la etapa de entrada TX/RX SX1250; potencia TX de hasta 26 dBm a 3,3 V.
- **Certificado por CE, FCC y TELEC**. Simplifica el proceso de certificación del producto final.

## Descripción general del hardware

### Diagrama

<!-- ![](https://files.seeedstudio.com/wiki/WM1302_module/diagram.jpg) -->
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/WM1302_module/diagram.jpg" alt="pir" width={600} height="auto" /></p>

### Distribución de pines

<!-- ![](https://files.seeedstudio.com/wiki/WM1302_module/WM1302_1.png) -->
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/WM1302_module/WM1302_1.png" alt="pir" width={600} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/WM1302_module/WM1302_2.jpeg" alt="pir" width={600} height="auto" /></p>

<br />

#### Correspondencia de pines de Raspberry Pi

<table class="tg">
<thead>
<tr>
<th class="tg-4onr">N.º de pin de 40 (BOARD#)</th><th class="tg-ev79">GPIO de Raspberry Pi (BCM#)</th><th class="tg-ev79">Distribución de pines del HAT WM1302 para Pi</th>
</tr>
</thead>
<tbody>
<tr>
  <td class="tg-4onr">1</td>
  <td class="tg-f42p">3.3V</td>
  <td class="tg-f42p">NC</td>
</tr>

<tr>
  <td class="tg-4onr">2</td>
  <td class="tg-f42p">5V</td>
  <td class="tg-f42p">5V</td>
</tr>

<tr>
  <td class="tg-4onr">3</td>
  <td class="tg-f42p">GPIO 2</td>
  <td class="tg-f42p">I2C_SDA</td>
</tr>

<tr>
  <td class="tg-4onr">4</td>
  <td class="tg-f42p">5V</td>
  <td class="tg-f42p">5V</td>
</tr>

<tr>
  <td class="tg-4onr">5</td>
  <td class="tg-f42p">GPIO 3</td>
  <td class="tg-f42p">I2C_SCL</td>
</tr>

<tr>
  <td class="tg-4onr">6</td>
  <td class="tg-f42p">GND</td>
  <td class="tg-f42p">GND</td>
</tr>

<tr>
  <td class="tg-4onr">7</td>
  <td class="tg-f42p">GPIO 4</td>
  <td class="tg-f42p">NC</td>
</tr>

<tr>
  <td class="tg-4onr">8</td>
  <td class="tg-f42p">GPIO 14</td>
  <td class="tg-f42p">GPS_RXD</td>
</tr>

<tr>
  <td class="tg-4onr">9</td>
  <td class="tg-f42p">GND</td>
  <td class="tg-f42p">GND</td>
</tr>

<tr>
  <td class="tg-4onr">10</td>
  <td class="tg-f42p">GPIO 15</td>
  <td class="tg-f42p">GPS_TXD</td>
</tr>

<tr>
  <td class="tg-4onr">11</td>
  <td class="tg-f42p">GPIO 17</td>
  <td class="tg-f42p">SX1302_RESET<br />Versión SPI: activa en nivel alto<br />Versión USB: activa en nivel bajo</td>
</tr>

<tr>
  <td class="tg-4onr">12</td>
  <td class="tg-f42p">GPIO 18</td>
  <td class="tg-f42p">SX1262_BUSY</td>
</tr>

<tr>
  <td class="tg-4onr">13</td>
  <td class="tg-f42p">GPIO 27</td>
  <td class="tg-f42p">NC</td>
</tr>

<tr>
  <td class="tg-4onr">14</td>
  <td class="tg-f42p">GND</td>
  <td class="tg-f42p">GND</td>
</tr>

<tr>
  <td class="tg-4onr">15</td>
  <td class="tg-f42p">GPIO 22</td>
  <td class="tg-f42p">NC</td>
</tr>

<tr>
  <td class="tg-4onr">16</td>
  <td class="tg-f42p">GPIO 23</td>
  <td class="tg-f42p">SX1262_DIO1</td>
</tr>

<tr>
  <td class="tg-4onr">17</td>
  <td class="tg-f42p">3.3V</td>
  <td class="tg-f42p">NC</td>
</tr>

<tr>
  <td class="tg-4onr">18</td>
  <td class="tg-f42p">GPIO 24</td>
  <td class="tg-f42p">SX1262_DIO2</td>
</tr>

<tr>
  <td class="tg-4onr">19</td>
  <td class="tg-f42p">GPIO 10</td>
  <td class="tg-f42p">SPI_MOSI</td>
</tr>

<tr>
  <td class="tg-4onr">20</td>
  <td class="tg-f42p">GND</td>
  <td class="tg-f42p">GND</td>
</tr>

<tr>
  <td class="tg-4onr">21</td>
  <td class="tg-f42p">GPIO 9</td>
  <td class="tg-f42p">SPI_MISO</td>
</tr>

<tr>
  <td class="tg-4onr">22</td>
  <td class="tg-f42p">GPIO 25</td>
  <td class="tg-f42p">GPS_RST</td>
</tr>

<tr>
  <td class="tg-4onr">23</td>
  <td class="tg-f42p">GPIO 11</td>
  <td class="tg-f42p">SPI_SCK</td>
</tr>

<tr>
  <td class="tg-4onr">24</td>
  <td class="tg-f42p">GPIO 8</td>
  <td class="tg-f42p">SX1302_CS</td>
</tr>

<tr>
  <td class="tg-4onr">25</td>
  <td class="tg-f42p">GND</td>
  <td class="tg-f42p">GND</td>
</tr>

<tr>
  <td class="tg-4onr">26</td>
  <td class="tg-f42p">GPIO 7</td>
  <td class="tg-f42p">NC</td>
</tr>

<tr>
  <td class="tg-4onr">27</td>
  <td class="tg-f42p">GPIO 0</td>
  <td class="tg-f42p">I2C_SDA(EEPROM)</td>
</tr>

<tr>
  <td class="tg-4onr">28</td>
  <td class="tg-f42p">GPIO 1</td>
  <td class="tg-f42p">I2C_SCL(EEPROM)</td>
</tr>

<tr>
  <td class="tg-4onr">29</td>
  <td class="tg-f42p">GPIO 5</td>
  <td class="tg-f42p">SX1262_RST</td>
</tr>

<tr>
  <td class="tg-4onr">30</td>
  <td class="tg-f42p">GND</td>
  <td class="tg-f42p">GND</td>
</tr>

<tr>
  <td class="tg-4onr">31</td>
  <td class="tg-f42p">GPIO 6</td>
  <td class="tg-f42p">SX1262_CS</td>
</tr>

<tr>
  <td class="tg-4onr">32</td>
  <td class="tg-f42p">GPIO 12</td>
  <td class="tg-f42p">GPS_WAKE_UP</td>
</tr>

<tr>
  <td class="tg-4onr">33</td>
  <td class="tg-f42p">GPIO 13</td>
  <td class="tg-f42p">NC</td>
</tr>

<tr>
  <td class="tg-4onr">34</td>
  <td class="tg-f42p">GND</td>
  <td class="tg-f42p">GND</td>
</tr>

<tr>
  <td class="tg-4onr">35</td>
  <td class="tg-f42p">GPIO 19</td>
  <td class="tg-f42p">NC</td>
</tr>

<tr>
  <td class="tg-4onr">36</td>
  <td class="tg-f42p">GPIO 16</td>
  <td class="tg-f42p">NC</td>
</tr>

<tr>
  <td class="tg-4onr">37</td>
  <td class="tg-f42p">GPIO 26</td>
  <td class="tg-f42p">NC</td>
</tr>

<tr>
  <td class="tg-4onr">38</td>
  <td class="tg-f42p">GPIO 20</td>
  <td class="tg-f42p">NC</td>
</tr>

<tr>
  <td class="tg-4onr">39</td>
  <td class="tg-f42p">GND</td>
  <td class="tg-f42p">GND</td>
</tr>

<tr>
  <td class="tg-4onr">40</td>
  <td class="tg-f42p">GPIO 21</td>
  <td class="tg-f42p">NC</td>
</tr>

</tbody>
</table>


## Especificaciones

<table class="tg">
<thead>
<tr><th class="tg-4onr">Región</th><th class="tg-ev79">EU868</th><th class="tg-ev79">US915</th></tr>
</thead>
<tbody>
  <tr>
    <td class="tg-4onr">Frecuencia</td>
    <td class="tg-f42p">863-870MHz</td>
    <td class="tg-f42p">902-928MHz</td>
  </tr>
  <tr>
    <td class="tg-4onr">Sensibilidad</td>
    <td class="tg-f42p">-125dBm @125K/SF7<br />-139dBm @125K/SF12</td>
    <td class="tg-f42p">-125dBm @125K/SF7<br />-139dBm @125K/SF12</td>
  </tr>
  <tr>
    <td class="tg-4onr">Potencia TX</td>
    <td class="tg-f42p">26 dBm (con alimentación de 3,3 V)</td>
    <td class="tg-f42p">25 dBm (con alimentación de 3,3 V)</td>
  </tr>
  <tr>
    <td class="tg-4onr">LED</td>
    <td class="tg-f42p" colspan="2">Alimentación: verde Configuración: rojo TX: verde RX: azul</td>
  </tr>
  <tr>
    <td class="tg-4onr">Formato</td>
    <td class="tg-f42p" colspan="2">Mini PCIe, conector de borde de 52 pines</td>
  </tr>
  <tr>
    <td class="tg-4onr">Consumo de energía (versión SPI)</td>
    <td class="tg-f42p" colspan="2">En espera: 7.5 mA<br />Potencia máxima de TX: 415 mA<br />RX: 40 mA</td>
  </tr>
  <tr>
    <td class="tg-4onr">Consumo de energía (versión USB)</td>
    <td class="tg-f42p" colspan="2">En espera: 20 mA<br />Potencia máxima de TX: 425 mA<br />RX: 53 mA</td>
  </tr>
  <tr>
    <td class="tg-4onr">LBT (escuchar antes de transmitir)</td>
    <td class="tg-f42p" colspan="2">Compatible</td>
  </tr>
  <tr>
    <td class="tg-4onr">Conector de antena</td>
    <td class="tg-f42p" colspan="2">U.FL</td>
  </tr>
  <tr>
    <td class="tg-4onr">Temperatura de funcionamiento</td>
    <td class="tg-f42p" colspan="2">-40 °C a 85 °C</td>
  </tr>
  <tr>
    <td class="tg-4onr">Dimensiones</td>
    <td class="tg-f42p" colspan="2">30 mm (ancho) × 50.95 mm (largo)</td>
  </tr>
  <tr>
    <td class="tg-4onr">Certificación</td>
    <td class="tg-f42p" colspan="2">CE</td>
  </tr>
</tbody>
</table>

## Aplicaciones

- Desarrollo de dispositivos de puerta de enlace LPWAN

- Desarrollo de aplicaciones de comunicación inalámbrica de larga distancia

- Aprendizaje e investigación de aplicaciones LoRa® y LoRaWAN®

## Dimensiones

<!-- ![](https://files.seeedstudio.com/wiki/WM1302_module/WM1302_4.jpeg) -->
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/WM1302_module/WM1302_4.jpeg" alt="pir" width={600} height="auto" /></p>

## Primeros pasos

### Diferencia entre la versión SPI y la versión USB

En la versión SPI del módulo de puerta de enlace LoRaWAN® WM1302, los chips Semtech SX1302 y SX126x están conectados a Raspberry Pi mediante el mismo bus SPI, con distintos pines de selección de chip (CS).

En la versión USB del módulo de puerta de enlace LoRaWAN® WM1302, los chips Semtech SX1302 y SX126x están conectados a un MCU STM32L4. Este MCU, programado de fábrica, funciona como dispositivo USB y actúa como puente entre Raspberry Pi y SX1302/SX126x.

### Inicio rápido con WM1302

#### Hardware necesario

- Módulo de puerta de enlace LoRaWAN® WM1302

- Placas Raspberry Pi con conector GPIO de 40 pines (por ejemplo, Raspberry Pi 4B o Raspberry 3B+)

- WM1302 Pi Hat para Raspberry Pi

- Adaptador de corriente para Raspberry Pi

- Una antena LoRa®

- Una tarjeta SD de 8 GB o más y un lector de tarjetas

- Un cable USB tipo C si se utiliza la versión USB del módulo de puerta de enlace LoRaWAN® WM1302

#### Software necesario

- [Imagen más reciente de Raspberry Pi OS](https://www.raspberrypi.org/software/operating-systems/): se recomienda Raspberry Pi OS Lite

- [Balena Etcher](https://www.balena.io/etcher/): para grabar la imagen de Raspberry Pi OS en la tarjeta SD

- [putty](https://www.putty.org/): para conectarse a Raspberry Pi mediante SSH en Windows

<br />

<!-- Code -->

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
<TabItem value="WM1302 SPI Version" label="Versión SPI de WM1302">

#### Paso 1. Montar el WM1302 Raspberry Pi Hat e instalar el módulo WM1302

Primero apaga Raspberry Pi, inserta el módulo WM1302 en el Pi Hat como se muestra en la siguiente imagen y fíjalo con tornillos.

<!-- ![](https://files.seeedstudio.com/products/114992549/WM1302_Wiki1.jpg) -->
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/products/114992549/WM1302_Wiki1.jpg" alt="pir" width={600} height="auto" /></p>


#### Paso 2. Habilitar las interfaces I2C y SPI de Raspbian

El módulo WM1302 se comunica con Raspberry Pi mediante las interfaces SPI e I2C. Sin embargo, estas dos interfaces no están habilitadas de forma predeterminada en Raspbian, por lo que es necesario habilitarlas antes de usar WM1302. A continuación, se explica cómo habilitar las interfaces SPI e I2C desde la línea de comandos.

Primero, inicia sesión en Raspberry Pi mediante SSH o usando un monitor (no uses la consola serie, ya que el módulo GPS del Pi Hat ocupa los pines UART de hardware de la Pi). Después, escribe `sudo raspi-config` en la línea de comandos para abrir la herramienta de configuración de software de Raspberry Pi:

```shell
sudo raspi-config
```

<!-- ![](https://files.seeedstudio.com/products/114992549/WM1302_Wiki3.png) -->
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/products/114992549/WM1302_Wiki3.png" alt="pir" width={600} height="auto" /></p>

1. Selecciona `Interface Options`

2. Selecciona `SPI` y después `Yes` para habilitarlo

3. Selecciona `I2C` y después `Yes` para habilitarlo

4. Selecciona `Serial Port`, después selecciona `No` para "Would you like a login shell..." y `Yes` para "Would you like the serial port hardware..."

5. Después, reinicia Raspberry Pi para asegurarte de que estos ajustes surtan efecto.

#### Paso 3. Obtener y compilar el código fuente de SX1302

Ahora instala `git` y descarga `sx1302_hal` (biblioteca y programas para la puerta de enlace LoRa SX1302) desde GitHub:

```shell
sudo apt update
sudo apt install -y git
cd ~
git clone https://github.com/Lora-net/sx1302_hal
```

Accede a la carpeta `sx1302_hal` y compila todo:

```shell
cd ~/sx1302_hal
make
```

#### Paso 4. Ejecutar el reenviador de paquetes Semtech SX1302

Copia `reset_lgw.sh` en la carpeta `packet_forwarder` y modifica el `reset pin` de SX1302 y SX1261 en el script `reset_lgw.sh` con el editor de texto `nano`:

```shell
cp tools/reset_lgw.sh packet_forwarder/
cd packet_forwarder
nano tools/reset_lgw.sh
```

Verás el `reset pin` predeterminado como se muestra a continuación:

```shell
# GPIO mapping has to be adapted with HW
#

SX1302_RESET_PIN=23     # SX1302 reset
SX1302_POWER_EN_PIN=18  # SX1302 power enable
SX1261_RESET_PIN=22     # SX1261 reset (LBT / Spectral Scan)
AD5338R_RESET_PIN=13    # AD5338R reset (full-duplex CN490 reference design)
```

Aquí usamos el comando `cat /sys/kernel/debug/gpio`, que es una interfaz de depuración proporcionada por el sistema de archivos `debugfs` del núcleo. Se utiliza principalmente para supervisar el estado en tiempo real de todos los pines GPIO de Raspberry Pi.

`gpiochip0` es lo que realmente nos interesa: el módulo WM1302 se conecta a Raspberry Pi mediante el conector de 40 pines del Pi HAT, y todo ello está gestionado por este controlador.

```shell
pi@raspberrypi:~/sx1302_hal/packet_forwarder $ cat /sys/kernel/debug/gpio
gpiochip0: GPIOs 571-624, parent: platform/1f000d0000.gpio, pinctrl-rp1:
 gpio-571 (ID_SDA              )
 gpio-572 (ID_SCL              )
 gpio-573 (GPIO2               )
 gpio-574 (GPIO3               )
 gpio-575 (GPIO4               )
 gpio-576 (GPIO5               )
 gpio-577 (GPIO6               )
 gpio-578 (GPIO7               |spi0 CS1            ) out hi ACTIVE LOW
 gpio-579 (GPIO8               |spi0 CS0            ) out hi ACTIVE LOW
 gpio-580 (GPIO9               )
 gpio-581 (GPIO10              )
 gpio-582 (GPIO11              )
 gpio-583 (GPIO12              )
 gpio-584 (GPIO13              )
 gpio-585 (GPIO14              )
 gpio-586 (GPIO15              )
 gpio-587 (GPIO16              )
 gpio-588 (GPIO17              )
 gpio-589 (GPIO18              )
 gpio-590 (GPIO19              )
 gpio-591 (GPIO20              )
 gpio-592 (GPIO21              )
 gpio-593 (GPIO22              )
 gpio-594 (GPIO23              )
 gpio-595 (GPIO24              )
 gpio-596 (GPIO25              )
 gpio-597 (GPIO26              )
 gpio-598 (GPIO27              )
 gpio-599 (PCIE_RP1_WAKE       )
 gpio-600 (FAN_TACH            )
 gpio-601 (HOST_SDA            )
 gpio-602 (HOST_SCL            )
 gpio-603 (ETH_RST_N           |phy-reset           ) out hi ACTIVE LOW
 gpio-604 (-                   )
 gpio-605 (CD0_IO0_MICCLK      |cam0_reg            ) out lo 
 gpio-606 (CD0_IO0_MICDAT0     )
 gpio-607 (RP1_PCIE_CLKREQ_N   )
 gpio-608 (-                   )
 gpio-609 (CD0_SDA             )
 gpio-610 (CD0_SCL             )
 gpio-611 (CD1_SDA             )
 gpio-612 (CD1_SCL             )
 gpio-613 (USB_VBUS_EN         )
 gpio-614 (USB_OC_N            )
 gpio-615 (RP1_STAT_LED        |PWR                 ) out hi ACTIVE LOW
 gpio-616 (FAN_PWM             )
 gpio-617 (CD1_IO0_MICCLK      |cam1_reg            ) out lo 
 gpio-618 (2712_WAKE           )
 gpio-619 (CD1_IO1_MICDAT1     )
 gpio-620 (EN_MAX_USB_CUR      )
 gpio-621 (-                   )
 gpio-622 (-                   )
 gpio-623 (-                   )
 gpio-624 (-                   )
```

Si tu sistema no monta debugfs automáticamente, primero debes montarlo manualmente:

```shell
sudo mount -t debugfs none /sys/kernel/debug
```

A partir de esta información, podemos determinar la relación entre los pines GPIO `gpio-588, gpio-589, gpio-576` y sus correspondientes índices de pines físicos `(GPIO17), (GPIO18), (GPIO5)`.

:::note
Consulta la tabla **Asignación de pines de Raspberry Pi** para ver la asignación completa de los pines GPIO.
:::

Modifica `SX1302_RESET_PIN`, `SX1302_POWER_EN_PIN` y `SX1261_RESET_PIN` según la información GPIO obtenida, como se muestra a continuación:

```shell
# GPIO mapping has to be adapted with HW
#

SX1302_RESET_PIN=588     # SX1302 reset
SX1302_POWER_EN_PIN=589  # SX1302 power enable
SX1261_RESET_PIN=576      # SX1261 reset (LBT / Spectral Scan)
AD5338R_RESET_PIN=13    # AD5338R reset (full-duplex CN490 reference design)
```

Guarda estos cambios pulsando `CTRL + x`, seguido de `y` y `Enter` para cerrar el editor de texto.

<br />

También puedes consultar el script completo a continuación:

<details>
<summary>reset_lgw.sh</summary>

```shell
#!/bin/sh

# This script is intended to be used on SX1302 CoreCell platform, it performs
# the following actions:
#       - export/unpexort GPIO23 and GPIO18 used to reset the SX1302 chip and to enable the LDOs
#       - export/unexport GPIO22 used to reset the optional SX1261 radio used for LBT/Spectral Scan
#
# Usage examples:
#       ./reset_lgw.sh stop
#       ./reset_lgw.sh start

# GPIO mapping has to be adapted with HW
#

SX1302_RESET_PIN=588     # SX1302 reset
SX1302_POWER_EN_PIN=589  # SX1302 power enable
SX1261_RESET_PIN=576     # SX1261 reset (LBT / Spectral Scan)
AD5338R_RESET_PIN=13    # AD5338R reset (full-duplex CN490 reference design)

WAIT_GPIO() {
    sleep 0.1
}

init() {
    # setup GPIOs
    echo "$SX1302_RESET_PIN" > /sys/class/gpio/export; WAIT_GPIO
    echo "$SX1261_RESET_PIN" > /sys/class/gpio/export; WAIT_GPIO
    echo "$SX1302_POWER_EN_PIN" > /sys/class/gpio/export; WAIT_GPIO
    echo "$AD5338R_RESET_PIN" > /sys/class/gpio/export; WAIT_GPIO

    # set GPIOs as output
    echo "out" > /sys/class/gpio/gpio$SX1302_RESET_PIN/direction; WAIT_GPIO
    echo "out" > /sys/class/gpio/gpio$SX1261_RESET_PIN/direction; WAIT_GPIO
    echo "out" > /sys/class/gpio/gpio$SX1302_POWER_EN_PIN/direction; WAIT_GPIO
    echo "out" > /sys/class/gpio/gpio$AD5338R_RESET_PIN/direction; WAIT_GPIO
}

reset() {
    echo "CoreCell reset through GPIO$SX1302_RESET_PIN..."
    echo "SX1261 reset through GPIO$SX1302_RESET_PIN..."
    echo "CoreCell power enable through GPIO$SX1302_POWER_EN_PIN..."
    echo "CoreCell ADC reset through GPIO$AD5338R_RESET_PIN..."

    # write output for SX1302 CoreCell power_enable and reset
    echo "1" > /sys/class/gpio/gpio$SX1302_POWER_EN_PIN/value; WAIT_GPIO

    echo "1" > /sys/class/gpio/gpio$SX1302_RESET_PIN/value; WAIT_GPIO
    echo "0" > /sys/class/gpio/gpio$SX1302_RESET_PIN/value; WAIT_GPIO

    echo "0" > /sys/class/gpio/gpio$SX1261_RESET_PIN/value; WAIT_GPIO
    echo "1" > /sys/class/gpio/gpio$SX1261_RESET_PIN/value; WAIT_GPIO

    echo "0" > /sys/class/gpio/gpio$AD5338R_RESET_PIN/value; WAIT_GPIO
    echo "1" > /sys/class/gpio/gpio$AD5338R_RESET_PIN/value; WAIT_GPIO
}

term() {
    # cleanup all GPIOs
    if [ -d /sys/class/gpio/gpio$SX1302_RESET_PIN ]
    then
        echo "$SX1302_RESET_PIN" > /sys/class/gpio/unexport; WAIT_GPIO
    fi
    if [ -d /sys/class/gpio/gpio$SX1261_RESET_PIN ]
    then
        echo "$SX1261_RESET_PIN" > /sys/class/gpio/unexport; WAIT_GPIO
    fi
    if [ -d /sys/class/gpio/gpio$SX1302_POWER_EN_PIN ]
    then
        echo "$SX1302_POWER_EN_PIN" > /sys/class/gpio/unexport; WAIT_GPIO
    fi
    if [ -d /sys/class/gpio/gpio$AD5338R_RESET_PIN ]
    then
        echo "$AD5338R_RESET_PIN" > /sys/class/gpio/unexport; WAIT_GPIO
    fi
}

case "$1" in
    start)
    term # just in case
    init
    reset
    ;;
    stop)
    reset
    term
    ;;
    *)
    echo "Usage: $0 {start|stop}"
    exit 1
    ;;
esac

exit 0

```
</details>

<br />

Elige tu servidor de red LoRaWAN preferido `server_address` y el EUI de la puerta de enlace `gateway_ID` en el archivo `global_conf.json.sx1250.xxxxx` correspondiente al módulo que utilizas, y cambia el `up/down port` a `1700`. A continuación, ejecuta el siguiente código para iniciar el concentrador:


```shell
cd ~/sx1302_hal/packet_forwarder

# Please select one of the following comands based on your module
# for WM1302 LoRaWAN Gateway Module (SPI) - EU868
./lora_pkt_fwd -c global_conf.json.sx1250.EU868

# for WM1302 LoRaWAN Gateway Module (SPI) - US915
./lora_pkt_fwd -c global_conf.json.sx1250.US915
```

</TabItem>
<TabItem value="WM1302 USB Version" label="Versión USB de WM1302">

#### Paso 1. Montar el HAT WM1302 para Raspberry Pi e instalar el módulo WM1302

Primero apaga la Raspberry Pi, inserta el módulo WM1302 en el HAT como se muestra en la siguiente imagen y fíjalo con tornillos. Conecta su puerto tipo C a uno de los puertos USB de la Raspberry Pi con un cable USB tipo C.

<!-- ![](https://files.seeedstudio.com/products/114992549/WM1302_Wiki2.jpg) -->
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/products/114992549/WM1302_Wiki2.jpg" alt="pir" width={600} height="auto" /></p>

#### Paso 2. Habilitar las interfaces I2C y SPI de Raspbian

El módulo WM1302 se comunica con la Raspberry Pi mediante SPI e I2C. Sin embargo, estas dos interfaces no están habilitadas de forma predeterminada en Raspbian, por lo que es necesario habilitarlas antes de usar WM1302. Aquí explicamos cómo habilitar las interfaces SPI e I2C mediante la línea de comandos.

Primero, inicia sesión en la Raspberry Pi mediante SSH o usando un monitor (no uses la consola serie, ya que el módulo GPS del HAT utiliza los pines UART de hardware de la Pi). Después, escribe `sudo raspi-config` en la línea de comandos para abrir la herramienta de configuración de software de Raspberry Pi:


```shell
sudo raspi-config
```

<!-- ![](https://files.seeedstudio.com/products/114992549/WM1302_Wiki3.png) -->
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/products/114992549/WM1302_Wiki3.png" alt="pir" width={600} height="auto" /></p>

1. Selecciona `Interface Options`

2. Selecciona `SPI` y luego `Yes` para habilitarlo

3. Selecciona `I2C` y luego `Yes` para habilitarlo

4. Selecciona `Serial Port`, luego selecciona `No` para "Would you like a login shell..." y `Yes` para "Would you like the serial port hardware..."

5. Después, reinicia la Raspberry Pi para asegurarte de que estos ajustes surtan efecto.

#### Paso 3. Obtener y compilar el código fuente de SX1302

Ahora instalemos `git` y descarguemos `sx1302_hal` (biblioteca y programas para la puerta de enlace LoRa SX1302) desde GitHub:

```shell
sudo apt update
sudo apt install -y git
cd ~
git clone https://github.com/Lora-net/sx1302_hal
```

Accede a la carpeta `sx1302_hal` y compila todo:

```shell
cd ~/sx1302_hal
make
```

#### Paso 4. Ejecutar el reenviador de paquetes Semtech SX1302

Para identificar el puerto USB específico, sigue estos pasos:

```shell
lsusb
```

En mi caso, el ID de `Product` de nuestro módulo WM1302 es `8047`

```shell
pi@raspberrypi:~/sx1302_hal/packet_forwarder $ lsusb
Bus 001 Device 001: ID 1d6b:0002 Linux Foundation 2.0 root hub
Bus 001 Device 002: ID 2109:3431 VIA Labs, Inc. Hub
Bus 001 Device 003: ID 2886:8047 Seeed Technology Co., Ltd. WM1302 USB Port  
Bus 002 Device 001: ID 1d6b:0003 Linux Foundation 3.0 root hub
```

A continuación, identifica el dispositivo USB con el `Product ID` `8047`. 

```shell
sudo dmesg | grep 8047
sudo modprobe cdc_acm
```

En mi caso, el número de puerto USB es `1-1.3`.

```shell
pi@raspberrypi:~/sx1302_hal/packet_forwarder $ sudo dmesg | grep 8047
[  215.459617] usb 1-1.3: New USB device found, idVendor=2886, idProduct=8047, bcdDevice= 2.00
```

Ahora podemos identificar el puerto del dispositivo mediante:

```shell
sudo dmesg | grep 1-1.3
```

```shell
pi@raspberrypi:~/sx1302_hal/packet_forwarder $ sudo dmesg | grep 1-1.3
[  215.364299] usb 1-1.3: new full-speed USB device number 3 using xhci_hcd
[  215.459617] usb 1-1.3: New USB device found, idVendor=2886, idProduct=8047, bcdDevice= 2.00
[  215.459643] usb 1-1.3: New USB device strings: Mfr=1, Product=2, SerialNumber=3
[  215.459657] usb 1-1.3: Product: WM1302 USB Port  
[  215.459669] usb 1-1.3: Manufacturer: SEEED
[  215.459680] usb 1-1.3: SerialNumber: 4E100336FF7F
[  215.543301] cdc_acm 1-1.3:1.0: ttyACM0: USB ACM device
```

Por tanto, en mi caso, el dispositivo USB es `ttyACM0`. El dispositivo USB predeterminado en `global_conf.json.sx1250.xxxxx.USB` es `ttyACM0`, por lo que no necesitamos hacer nada aquí.

Si tu dispositivo utiliza otro puerto USB, podemos usar el comando `sed` `sed -i 's/search_string/replacement_string/g' filename` para modificar el archivo de configuración `global_conf.json.sx1250.xxxxx.USB` de la región correspondiente.

<br />

Elige tu servidor de red LoRaWAN preferido `server_address` y el EUI de la puerta de enlace `gateway_ID` en el archivo `global_conf.json.sx1250.xxxxx` correspondiente al módulo que utilizas, y cambia el `up/down port` a `1700`. A continuación, ejecuta el siguiente código para iniciar el concentrador:

```shell
cd ~/sx1302_hal/packet_forwarder

# Please select one of the following comands based on your module

# for WM1302 LoRaWAN Gateway Module (USB) - EU868
./lora_pkt_fwd -c global_conf.json.sx1250.EU868.USB

# for WM1302 LoRaWAN Gateway Module (USB) - US915
./lora_pkt_fwd -c global_conf.json.sx1250.US915.USB
```

</TabItem>
</Tabs>

<!-- Code END -->

---

Ahora el reenviador de paquetes puede funcionar correctamente. Para reenviar datos correctamente a nuestro servidor de red LoRaWAN (por ejemplo, TTN o ChirpStack), todavía debemos realizar algunas configuraciones en el servidor.

Para ello, primero debemos registrar la puerta de enlace Raspberry Pi que acabamos de crear en nuestro servidor de red LoRa. Tomando [TTN](https://www.thethingsindustries.com/docs/getting-started/) como ejemplo, inicia sesión en la [consola de TTN](https://eu1.cloud.thethings.network/console), haz clic en el botón `Gateways` del panel izquierdo y luego en `Register gateway`. Completa `Gateway EUI`, `Gateway Server address` y `Frequency plan`, y deja las demás opciones con sus valores predeterminados.

- **EUI de la puerta de enlace:** Un identificador único de 64 bits para tu puerta de enlace.

- **Dirección del servidor de la puerta de enlace:**  La URL del clúster en el que está desplegado el servidor de red (por ejemplo, `eu1.cloud.thethings.network`). 

- **Plan de frecuencias:**  Configura el plan de frecuencias correspondiente a tu región. `Europe 863-870 MHz (SF9 for RX2-recommended)` para Europa y `United States 902-928 MHz, FSB 2` para Estados Unidos.

<!-- 
![](https://files.seeedstudio.com/products/114992549/WM1302_Wiki4.png) -->
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/products/114992549/WM1302_Wiki4.png" alt="pir" width={600} height="auto" /></p>

<br />

Después de registrar correctamente la puerta de enlace, pulsa `CTRL + c` para detener `lora_pkt_fwd` y, a continuación, edita y comprueba el archivo de configuración `global_conf.json.sx1250.xxxx` para asegurarte de que las entradas `"gateway_ID"` y `"server_address"` coincidan exactamente con los ajustes del LNS.

```json
    ...
"gateway_conf": {
    "gateway_ID": "AA555A0000000000",
    /* change with default server address/ports */
    "server_address": "eu1.cloud.thethings.network",
    "serv_port_up": 1700,
    "serv_port_down": 1700,
    ...
```

Reinicia `lora_pkt_fwd` con el comando `./lora_pkt_fwd -c global_conf.json.sx1250.xxxxx` y deberías poder comprobar que tu puerta de enlace Raspberry Pi está conectada a TTN.

## Preguntas frecuentes

<details>
<summary>¿Por qué mis dispositivos no pueden unirse al servidor de red aunque todos los ajustes sean correctos?</summary>

<br />

Hemos observado que algunos módulos (versión USB de WM1302-US915) pueden no transmitir correctamente los paquetes de datos de enlace descendente debido a diferencias de hardware. Para solucionar este problema, cambia el valor de la macro `TX_JIT_DELAY` (puedes encontrarla en `/sx1302_hal/packet_forwarder/src/jitqueue.c`) de 40000 a 120000 y vuelve a compilar sx1302_hal. 


</details>

<details>
<summary>¿Cuál es la dirección I2C del sensor de temperatura del módulo WM1302?</summary>

<br />

El sensor de temperatura del módulo WM1302 es el `STTS751-0DP3F`. Como el pin **Addr/Therm** del sensor está conectado a tierra, el sensor está configurado para usar la dirección esclava específica (hay dos modelos del STTS751, cada uno con una dirección esclava predeterminada diferente). La dirección esclava de 7 bits del STTS751-0DP3F es `0x39`, y las direcciones completas de lectura y escritura correspondientes son `0x73` y `0x72`, respectivamente.


</details>

## Fuentes

- [Hoja de datos de Semtech SX1302](https://semtech.my.salesforce.com/sfc/p/#E0000000JelG/a/2R000000Hkyg/U8CIV3e9yI9T_aILFMxuzLNs_6_0Io1WIaksrNYyCMQ)

## Certificados

- [Certificado CE de WM1302(USB)](https://files.seeedstudio.com/products/114992549/SHEA587_EU_Cert.pdf)
- [Certificado CE de WM1302(SPI)](https://files.seeedstudio.com/products/114992549/SHEA588_EU_Cert.pdf)

## Soporte técnico y debate sobre productos

Publica cualquier problema técnico en nuestro [foro](http://forum.seeedstudio.com/).

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diferentes tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender distintas preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
