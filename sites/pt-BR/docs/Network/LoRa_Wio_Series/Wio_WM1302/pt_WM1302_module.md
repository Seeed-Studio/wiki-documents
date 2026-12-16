---
description: Primeiros passos com o módulo de gateway LoRaWAN® WM1302.
title: Módulo de gateway LoRaWAN® WM1302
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
url: https://wiki.seeedstudio.com/pt-br/WM1302_module/
---

<!-- ![](https://files.seeedstudio.com/wiki/WM1302_module/WM1302_3.jpeg) -->
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/WM1302_module/WM1302_3.jpeg" alt="pir" width={600} height="auto" /></p>

<!-- <p style="text-align:center"><a href="https://www.seeedstudio.com/WM1302-LoRaWAN-Gateway-Module-SPI-EU868-p-4889.html" target="_blank"><img src="https://files.seeedstudio.com/wiki/Seeed-WiKi/docs/images/get_one_now.png" border=0 /></a></p>  -->
[<p><img src="https://files.seeedstudio.com/wiki/common/Get_One_Now_Banner.png" alt="pir" width={600} height="auto" /></p>](https://www.seeedstudio.com/WM1302-LoRaWAN-Gateway-Module-SPI-EU868-p-4889.html)
> LoRaWAN® é uma marca usada sob licença da LoRa Alliance®.
A marca LoRa® é uma marca comercial da Semtech Corporation ou de suas subsidiárias.

:::note
Lançamos recentemente a série Wio-E5, baseada no módulo Wio-E5.

Clique [aqui](https://www.seeedstudio.com/lora-c-755.html?product_list_stock=3) para conhecer os novos membros da família LoRa-E5, desde o [módulo Wio-E5](https://wiki.seeedstudio.com/pt-br/LoRa-E5_STM32WLE5JC_Module/) e o [módulo Grove](https://wiki.seeedstudio.com/pt-br/Grove_LoRa_E5_New_Version/) até as [miniplacas de desenvolvimento](https://wiki.seeedstudio.com/pt-br/LoRa_E5_mini/) e o [kit de desenvolvimento](https://wiki.seeedstudio.com/pt-br/LoRa_E5_Dev_Board/).

Para saber mais sobre como criar um nó final LoRaWAN® com o STM32Cube MCU Package para a série STM32WL (SDK), conectar-se à rede LoRaWAN® e enviar dados a ela, consulte as páginas wiki das [miniplacas de desenvolvimento](https://wiki.seeedstudio.com/pt-br/LoRa_E5_mini/) e do [kit de desenvolvimento](https://wiki.seeedstudio.com/pt-br/LoRa_E5_Dev_Board/).
:::

:::note
O módulo WM1302 oferece duas versões com interfaces distintas. A versão `SPI` é atualmente a escolha mais comum. Se preferir a versão `USB`, as modificações de hardware exigem alguns ajustes no firmware oficial original para que o módulo funcione corretamente. Para mais detalhes, consulte a seção de **perguntas frequentes**.
:::

O módulo WM1302 é uma nova geração de módulos de gateway LoRaWAN® no formato mini-PCIe. Baseado no chip de banda base LoRaWAN® Semtech® SX1302, o WM1302 amplia o potencial de transmissão sem fio de longo alcance para produtos de gateway. Ele oferece maior sensibilidade, menor consumo de energia e menor temperatura de operação do que os chips LoRa® SX1301 e SX1308 anteriores.

O módulo de gateway LoRaWAN® WM1302 possui versões SPI e USB nas faixas de frequência US915 e EU868, oferecendo uma ampla variedade de planos de frequência LoRaWAN®, incluindo EU868, US915, AS923, AS920, AU915, KR920 e IN865.

O módulo WM1302 possui certificações CE, FCC e Telec, que ajudam a simplificar o processo de desenvolvimento e certificação de dispositivos de gateway LoRaWAN®.

O WM1302 foi projetado para aplicações M2M e IoT e pode ser amplamente utilizado em cenários compatíveis com gateways LPWAN. É uma excelente opção para reduzir significativamente as dificuldades técnicas e o tempo necessário para desenvolver dispositivos de gateway LoRa®, incluindo gateways LoRaWAN®, pontos de acesso e outros.

## Características

- **Equipado com o chip de banda base LoRa® Semtech® SX1302**, com consumo de energia extremamente baixo e alto desempenho.
- **Formato mini-PCIe com conector de borda padrão de 52 pinos**, fácil de integrar a diversos dispositivos de gateway.
- **Temperatura de operação ultrabaixa**, sem necessidade de dissipação adicional de calor, reduzindo o tamanho do gateway LoRaWAN®.
- **Alta sensibilidade** de até -139 dBm @SF12 com o front-end TX/RX SX1250; potência TX de até 26 dBm @3.3V.
- **Certificado pela CE, FCC e TELEC**. Simplifica o processo de certificação do produto final.

## Visão geral do hardware

### Diagrama

<!-- ![](https://files.seeedstudio.com/wiki/WM1302_module/diagram.jpg) -->
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/WM1302_module/diagram.jpg" alt="pir" width={600} height="auto" /></p>

### Pinagem

<!-- ![](https://files.seeedstudio.com/wiki/WM1302_module/WM1302_1.png) -->
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/WM1302_module/WM1302_1.png" alt="pir" width={600} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/WM1302_module/WM1302_2.jpeg" alt="pir" width={600} height="auto" /></p>

<br />

#### Mapeamento de pinos do Raspberry Pi

<table class="tg">
<thead>
<tr>
<th class="tg-4onr">Nº do pino de 40 pinos (BOARD#)</th><th class="tg-ev79">GPIO do Raspberry Pi (BCM#)</th><th class="tg-ev79">Pinagem do WM1302 Pi HAT</th>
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
  <td class="tg-f42p">SX1302_RESET<br />Versão SPI: ativa em nível ALTO<br />Versão USB: ativa em nível BAIXO</td>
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


## Especificações

<table class="tg">
<thead>
<tr><th class="tg-4onr">Região</th><th class="tg-ev79">EU868</th><th class="tg-ev79">US915</th></tr>
</thead>
<tbody>
  <tr>
    <td class="tg-4onr">Frequência</td>
    <td class="tg-f42p">863-870MHz</td>
    <td class="tg-f42p">902-928MHz</td>
  </tr>
  <tr>
    <td class="tg-4onr">Sensibilidade</td>
    <td class="tg-f42p">-125dBm @125K/SF7<br />-139dBm @125K/SF12</td>
    <td class="tg-f42p">-125dBm @125K/SF7<br />-139dBm @125K/SF12</td>
  </tr>
  <tr>
    <td class="tg-4onr">Potência TX</td>
    <td class="tg-f42p">26 dBm (com alimentação de 3.3V)</td>
    <td class="tg-f42p">25 dBm (com alimentação de 3.3V)</td>
  </tr>
  <tr>
    <td class="tg-4onr">LEDs</td>
    <td class="tg-f42p" colspan="2">Alimentação: verde Configuração: vermelho TX: verde RX: azul</td>
  </tr>
  <tr>
    <td class="tg-4onr">Formato</td>
    <td class="tg-f42p" colspan="2">Mini PCIe, conector de borda de 52 pinos</td>
  </tr>
  <tr>
    <td class="tg-4onr">Consumo de energia (versão SPI)</td>
    <td class="tg-f42p" colspan="2">Em espera: 7,5 mA<br />Potência máxima de TX: 415 mA<br />RX: 40 mA</td>
  </tr>
  <tr>
    <td class="tg-4onr">Consumo de energia (versão USB)</td>
    <td class="tg-f42p" colspan="2">Em espera: 20 mA<br />Potência máxima de TX: 425 mA<br />RX: 53 mA</td>
  </tr>
  <tr>
    <td class="tg-4onr">LBT (escutar antes de transmitir)</td>
    <td class="tg-f42p" colspan="2">Compatível</td>
  </tr>
  <tr>
    <td class="tg-4onr">Conector de antena</td>
    <td class="tg-f42p" colspan="2">U.FL</td>
  </tr>
  <tr>
    <td class="tg-4onr">Temperatura de operação</td>
    <td class="tg-f42p" colspan="2">-40°C a 85°C</td>
  </tr>
  <tr>
    <td class="tg-4onr">Dimensões</td>
    <td class="tg-f42p" colspan="2">30 mm (largura) × 50,95 mm (comprimento)</td>
  </tr>
  <tr>
    <td class="tg-4onr">Certificação</td>
    <td class="tg-f42p" colspan="2">CE</td>
  </tr>
</tbody>
</table>

## Aplicação

- Desenvolvimento de dispositivos de gateway LPWAN

- Desenvolvimento de qualquer aplicação de comunicação sem fio de longa distância

- Aprendizado e pesquisa de aplicações LoRa® e LoRaWAN®

## Dimensões

<!-- ![](https://files.seeedstudio.com/wiki/WM1302_module/WM1302_4.jpeg) -->
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/WM1302_module/WM1302_4.jpeg" alt="pir" width={600} height="auto" /></p>

## Primeiros passos

### Diferença entre as versões SPI e USB

Na versão SPI do módulo de gateway LoRaWAN® WM1302, os chips Semtech SX1302 e SX126x são conectados ao Raspberry Pi pelo mesmo barramento SPI, com pinos de seleção de chip (CS) diferentes.

Na versão USB do módulo de gateway LoRaWAN® WM1302, os chips Semtech SX1302 e SX126x são conectados a um MCU STM32L4, e esse MCU programado de fábrica funciona como um dispositivo USB, servindo de ponte entre o Raspberry Pi e o SX1302/SX126x.

### Início rápido com o WM1302

#### Hardware necessário

- Módulo de gateway LoRaWAN® WM1302

- Placas Raspberry Pi com conector GPIO de 40 pinos (por exemplo, Raspberry Pi 4B ou Raspberry 3B+)

- WM1302 Pi Hat para Raspberry Pi

- Adaptador de energia para Raspberry Pi

- Uma antena LoRa®

- Um cartão SD de 8 GB ou mais e um leitor de cartões

- Um cabo USB tipo C, se estiver usando a versão USB do módulo de gateway LoRaWAN® WM1302

#### Software necessário

- [Imagem mais recente do Raspberry Pi OS](https://www.raspberrypi.org/software/operating-systems/): recomenda-se o Raspberry Pi OS Lite

- [Balena Etcher](https://www.balena.io/etcher/): para gravar a imagem do Raspberry Pi OS no cartão SD

- [putty](https://www.putty.org/): para conectar-se ao Raspberry Pi via SSH no Windows

<br />

<!-- Código -->

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
<TabItem value="WM1302 SPI Version" label="Versão SPI do WM1302">

#### Etapa 1. Montar o WM1302 Raspberry Pi Hat e instalar o módulo WM1302

Primeiro, desligue o Raspberry Pi, insira o módulo WM1302 no Pi Hat conforme a imagem a seguir e fixe-o com parafusos.

<!-- ![](https://files.seeedstudio.com/products/114992549/WM1302_Wiki1.jpg) -->
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/products/114992549/WM1302_Wiki1.jpg" alt="pir" width={600} height="auto" /></p>


#### Etapa 2. Habilitar as interfaces I2C e SPI do Raspbian

O módulo WM1302 se comunica com o Raspberry Pi pelas interfaces SPI e I2C. Porém, essas duas interfaces não são habilitadas por padrão no Raspbian, portanto, é necessário habilitá-las antes de usar o WM1302. Aqui, apresentamos uma maneira de habilitar as interfaces SPI e I2C pela linha de comando.

Primeiro, acesse o Raspberry Pi via SSH ou usando um monitor (não use o console serial, pois o módulo GPS no Pi Hat utiliza os pinos UART de hardware do Pi). Em seguida, digite `sudo raspi-config` na linha de comando para abrir a ferramenta de configuração de software do Raspberry Pi:

```shell
sudo raspi-config
```

<!-- ![](https://files.seeedstudio.com/products/114992549/WM1302_Wiki3.png) -->
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/products/114992549/WM1302_Wiki3.png" alt="pir" width={600} height="auto" /></p>

1. Selecione `Interface Options`

2. Selecione `SPI` e, em seguida, selecione `Yes` para habilitá-la

3. Selecione `I2C` e, em seguida, selecione `Yes` para habilitá-la

4. Selecione `Serial Port`, depois selecione `No` para "Would you like a login shell..." e `Yes` para "Would you like the serial port hardware..."

5. Depois disso, reinicie o Raspberry Pi para garantir que essas configurações funcionem.

#### Etapa 3. Obter e compilar o código-fonte do SX1302

Agora, vamos instalar o `git` e baixar o `sx1302_hal` (biblioteca e programas para o gateway LoRa SX1302) do GitHub:

```shell
sudo apt update
sudo apt install -y git
cd ~
git clone https://github.com/Lora-net/sx1302_hal
```

Acesse a pasta `sx1302_hal` e compile tudo:

```shell
cd ~/sx1302_hal
make
```

#### Etapa 4. Executar o encaminhador de pacotes Semtech SX1302

Copie `reset_lgw.sh` para a pasta `packet_forwarder` e modifique o `reset pin` do SX1302 e do SX1261 no script `reset_lgw.sh` com o editor de texto `nano`:

```shell
cp tools/reset_lgw.sh packet_forwarder/
cd packet_forwarder
nano tools/reset_lgw.sh
```

Você verá o `reset pin` padrão conforme mostrado a seguir:

```shell
# GPIO mapping has to be adapted with HW
#

SX1302_RESET_PIN=23     # SX1302 reset
SX1302_POWER_EN_PIN=18  # SX1302 power enable
SX1261_RESET_PIN=22     # SX1261 reset (LBT / Spectral Scan)
AD5338R_RESET_PIN=13    # AD5338R reset (full-duplex CN490 reference design)
```

Aqui usamos o comando `cat /sys/kernel/debug/gpio`, que é uma interface de depuração fornecida pelo sistema de arquivos `debugfs` do kernel. Ele é usado principalmente para monitorar o estado em tempo real de todos os pinos GPIO do Raspberry Pi.

O `gpiochip0` é o que realmente nos interessa: o módulo WM1302 se conecta ao Raspberry Pi pelo conector de 40 pinos do Pi HAT, e tudo isso é gerenciado por esse controlador.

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

Se o sistema não montar o debugfs automaticamente, primeiro será necessário montá-lo manualmente:

```shell
sudo mount -t debugfs none /sys/kernel/debug
```

Com base nessas informações, podemos identificar a relação entre os pinos GPIO `gpio-588, gpio-589, gpio-576` e seus respectivos índices de pinagem física `(GPIO17), (GPIO18), (GPIO5)`.

:::note
Consulte a tabela **Mapeamento de pinagem do Raspberry Pi** para obter o mapeamento completo dos pinos GPIO.
:::

Modifique `SX1302_RESET_PIN`, `SX1302_POWER_EN_PIN` e `SX1261_RESET_PIN` com base nas informações de GPIO obtidas, conforme mostrado a seguir:

```shell
# GPIO mapping has to be adapted with HW
#

SX1302_RESET_PIN=588     # SX1302 reset
SX1302_POWER_EN_PIN=589  # SX1302 power enable
SX1261_RESET_PIN=576      # SX1261 reset (LBT / Spectral Scan)
AD5338R_RESET_PIN=13    # AD5338R reset (full-duplex CN490 reference design)
```

Salve essas alterações pressionando `CTRL + x`, seguido de `y` e `Enter` para fechar o editor de texto.

<br />

Você também pode consultar o script completo abaixo:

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

Escolha o `server_address` do servidor de rede LoRaWAN de sua preferência e o EUI do gateway `gateway_ID` no arquivo `global_conf.json.sx1250.xxxxx` correspondente ao módulo que você está usando e altere `up/down port` para `1700`. Em seguida, execute o código abaixo para iniciar o concentrador:


```shell
cd ~/sx1302_hal/packet_forwarder

# Please select one of the following comands based on your module
# for WM1302 LoRaWAN Gateway Module (SPI) - EU868
./lora_pkt_fwd -c global_conf.json.sx1250.EU868

# for WM1302 LoRaWAN Gateway Module (SPI) - US915
./lora_pkt_fwd -c global_conf.json.sx1250.US915
```

</TabItem>
<TabItem value="WM1302 USB Version" label="Versão USB do WM1302">

#### Etapa 1. Montar o Raspberry Pi Hat do WM1302 e instalar o módulo WM1302

Primeiro, desligue o Raspberry Pi, insira o módulo WM1302 no Pi Hat conforme a imagem abaixo e fixe-o com parafusos. Conecte sua porta USB-C a uma das portas USB do Raspberry Pi usando um cabo USB-C.

<!-- ![](https://files.seeedstudio.com/products/114992549/WM1302_Wiki2.jpg) -->
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/products/114992549/WM1302_Wiki2.jpg" alt="pir" width={600} height="auto" /></p>

#### Etapa 2. Habilitar as interfaces I2C e SPI do Raspbian

O módulo WM1302 se comunica com o Raspberry Pi por SPI e I2C. No entanto, essas duas interfaces não são habilitadas por padrão no Raspbian, portanto, é necessário habilitá-las antes de usar o WM1302. Aqui, apresentamos uma maneira de habilitar as interfaces SPI e I2C pela linha de comando.

Primeiro, acesse o Raspberry Pi via SSH ou usando um monitor (não use o console serial, pois o módulo GPS no Pi Hat utiliza os pinos UART de hardware do Pi). Em seguida, digite `sudo raspi-config` na linha de comando para abrir a ferramenta de configuração de software do Raspberry Pi:


```shell
sudo raspi-config
```

<!-- ![](https://files.seeedstudio.com/products/114992549/WM1302_Wiki3.png) -->
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/products/114992549/WM1302_Wiki3.png" alt="pir" width={600} height="auto" /></p>

1. Selecione `Interface Options`

2. Selecione `SPI` e depois `Yes` para habilitá-la

3. Selecione `I2C` e depois `Yes` para habilitá-la

4. Selecione `Serial Port`, depois selecione `No` para "Would you like a login shell..." e `Yes` para "Would you like the serial port hardware..."

5. Depois disso, reinicie o Raspberry Pi para garantir que essas configurações entrem em vigor.

#### Etapa 3. Obter e compilar o código-fonte do SX1302

Agora vamos instalar o `git` e baixar o `sx1302_hal` (biblioteca e programas para o gateway LoRa SX1302) do GitHub:

```shell
sudo apt update
sudo apt install -y git
cd ~
git clone https://github.com/Lora-net/sx1302_hal
```

Acesse a pasta `sx1302_hal` e compile tudo:

```shell
cd ~/sx1302_hal
make
```

#### Etapa 4. Executar o encaminhador de pacotes Semtech SX1302

Para identificar a porta USB específica, siga as etapas abaixo:

```shell
lsusb
```

No meu caso, o ID de `Product` do módulo WM1302 é `8047`

```shell
pi@raspberrypi:~/sx1302_hal/packet_forwarder $ lsusb
Bus 001 Device 001: ID 1d6b:0002 Linux Foundation 2.0 root hub
Bus 001 Device 002: ID 2109:3431 VIA Labs, Inc. Hub
Bus 001 Device 003: ID 2886:8047 Seeed Technology Co., Ltd. WM1302 USB Port  
Bus 002 Device 001: ID 1d6b:0003 Linux Foundation 3.0 root hub
```

Em seguida, identifique o dispositivo USB com o `Product ID` `8047`. 

```shell
sudo dmesg | grep 8047
sudo modprobe cdc_acm
```

No meu caso, o número da porta USB é `1-1.3`.

```shell
pi@raspberrypi:~/sx1302_hal/packet_forwarder $ sudo dmesg | grep 8047
[  215.459617] usb 1-1.3: New USB device found, idVendor=2886, idProduct=8047, bcdDevice= 2.00
```

Agora podemos identificar a porta do dispositivo usando:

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

Portanto, no meu caso, o dispositivo USB é `ttyACM0`. A configuração padrão do dispositivo USB em `global_conf.json.sx1250.xxxxx.USB` é `ttyACM0`, então não precisamos fazer nenhuma alteração aqui.

Se o seu dispositivo usar outra porta USB, podemos usar o comando `sed` `sed -i 's/search_string/replacement_string/g' filename` para modificar o arquivo de configuração `global_conf.json.sx1250.xxxxx.USB` da região correspondente.

<br />

Escolha o `server_address` do servidor de rede LoRaWAN de sua preferência e o EUI do gateway `gateway_ID` no arquivo `global_conf.json.sx1250.xxxxx` correspondente ao módulo que você está usando e altere `up/down port` para `1700`. Em seguida, execute o código abaixo para iniciar o concentrador:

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

Agora, o encaminhador de pacotes pode ser executado corretamente. Para encaminhar dados ao nosso servidor de rede LoRaWAN (por exemplo, TTN ou ChripStack), ainda precisamos fazer algumas configurações no servidor.

Para isso, primeiro precisamos registrar o gateway Raspberry Pi que acabamos de montar no nosso servidor de rede LoRa. Usando o [TTN](https://www.thethingsindustries.com/docs/getting-started/) como exemplo, acesse o [console do TTN](https://eu1.cloud.thethings.network/console), clique no botão `Gateways` no painel à esquerda e depois em `Register gateway`. Preencha `Gateway EUI`, `Gateway Server address` e `Frequency plan` e mantenha as configurações padrão das demais opções.

- **EUI do gateway:** Um identificador exclusivo de 64 bits para o seu gateway.

- **Endereço do servidor do gateway:**  A URL do cluster no qual o servidor de rede está implantado (`eu1.cloud.thethings.network`, por exemplo). 

- **Plano de frequência:**  Configure o plano de frequência correspondente à sua região. `Europe 863-870 MHz (SF9 for RX2-recommended)` para a Europa e `United States 902-928 MHz, FSB 2` para os EUA.

<!-- 
![](https://files.seeedstudio.com/products/114992549/WM1302_Wiki4.png) -->
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/products/114992549/WM1302_Wiki4.png" alt="pir" width={600} height="auto" /></p>

<br />

Após registrar o gateway, pressione `CTRL + c` para interromper o `lora_pkt_fwd`. Em seguida, edite e verifique o arquivo de configuração `global_conf.json.sx1250.xxxx` para garantir que as entradas `"gateway_ID"` e `"server_address"` correspondam exatamente às configurações no LNS.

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

Reinicie o `lora_pkt_fwd` usando o comando `./lora_pkt_fwd -c global_conf.json.sx1250.xxxxx`. Você deverá ver que seu gateway Raspberry Pi está conectado ao TTN.

## Perguntas frequentes

<details>
<summary>Por que meus dispositivos não conseguem ingressar no servidor de rede mesmo quando todas as configurações estão corretas?</summary>

<br />

Observamos que determinados módulos (versão USB do WM1302-US915) podem não transmitir corretamente pacotes de dados de downlink devido a diferenças de hardware. Para corrigir esse problema, altere o valor da macro `TX_JIT_DELAY` (você pode encontrá-la em `/sx1302_hal/packet_forwarder/src/jitqueue.c`) de 40000 para 120000 e recompile o sx1302_hal. 


</details>

<details>
<summary>Qual é o endereço I2C do sensor de temperatura no módulo WM1302?</summary>

<br />

O sensor de temperatura no módulo WM1302 é o `STTS751-0DP3F`. Como o pino **Addr/Therm** do sensor está aterrado, o sensor está configurado para usar o endereço de escravo específico (existem dois modelos do STTS751, cada um com um endereço de escravo padrão diferente). O endereço de escravo de 7 bits do STTS751-0DP3F é `0x39`, e os endereços completos correspondentes de leitura e gravação são `0x73` e `0x72`, respectivamente.


</details>

## Fontes

- [Folha de dados do Semtech SX1302](https://semtech.my.salesforce.com/sfc/p/#E0000000JelG/a/2R000000Hkyg/U8CIV3e9yI9T_aILFMxuzLNs_6_0Io1WIaksrNYyCMQ)

## Certificados

- [Certificado CE do WM1302 (USB)](https://files.seeedstudio.com/products/114992549/SHEA587_EU_Cert.pdf)
- [Certificado CE do WM1302 (SPI)](https://files.seeedstudio.com/products/114992549/SHEA588_EU_Cert.pdf)

## Suporte técnico e discussão sobre produtos

Envie qualquer problema técnico ao nosso [fórum](http://forum.seeedstudio.com/).

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diferentes formas de suporte e garantir que sua experiência com nossos produtos seja a melhor possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
