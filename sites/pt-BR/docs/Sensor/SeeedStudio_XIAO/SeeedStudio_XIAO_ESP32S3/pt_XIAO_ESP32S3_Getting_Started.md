---
description: "Série Wi-Fi/BLE 5.0 com Espressif ESP32-S3R8 Xtensa LX7 de dois núcleos (240 MHz, 8 MB de PSRAM OPI, 8/16 MB de Flash); Sense adiciona câmera OV5640, microfone PDM e microSD, Plus adiciona 9 GPIOs."
title: Primeiros passos com a série Seeed Studio XIAO ESP32-S3
keywords:
  - esp32s3
  - xiao
image: https://files.seeedstudio.com/wiki/seeed_logo/logo_2023.png
slug: /xiao_esp32s3_getting_started
sku: 113991114, 113991115, 114010001, 102010634, 102010635, 102010671
type: gettingstarted
last_update:
  date: 11/24/2026
  author: Luki
createdAt: '2023-03-22'
updatedAt: '2026-11-27'
url: https://wiki.seeedstudio.com/pt-br/xiao_esp32s3_getting_started/
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

# Introdução ao uso da Série Seeed Studio XIAO ESP32-S3

<table align="center">
 <tr>
  <th>Seeed Studio XIAO ESP32-S3</th>
  <th>Seeed Studio XIAO ESP32-S3 Sense</th>
  <th>Seeed Studio XIAO ESP32-S3 Plus</th>
 </tr>
 <tr>
  <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/xiaoesp32s3.jpg" style={{width:250, height:'auto'}}/></div></td>
  <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/xiaoesp32s3sense.jpg" style={{width:250, height:'auto'}}/></div></td>
  <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/xiaoesp32s3plus.png" style={{width:250, height:'auto'}}/></div></td>
 </tr>
 <tr>
  <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
   <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-ESP32S3-p-5627.html" target="_blank">
   <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
   </a>
  </div></td>
  <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
   <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-ESP32S3-Sense-p-5639.html" target="_blank">
   <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
   </a>
  </div></td>
  <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
   <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-ESP32S3-Plus-p-6361.html" target="_blank">
   <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
   </a>
  </div></td>
 </tr>
</table>

## Introdução

A Série Seeed Studio XIAO é composta por placas de desenvolvimento diminutas, que compartilham uma estrutura de hardware semelhante, com tamanho literalmente do tamanho de um polegar. O codinome "XIAO" aqui representa metade de sua característica, "Tiny" (minúsculo), e a outra metade será "Puissant" (poderoso).

Seeed Studio XIAO ESP32-S3 Sense integra sensor de câmera, microfone digital e suporte a cartão SD. Combinando poder de computação de ML embarcado e capacidade de fotografia, esta placa de desenvolvimento pode ser uma ótima ferramenta para você começar com IA inteligente de voz e visão.

:::tip
A **câmera OV2640** foi descontinuada, e a XIAO ESP32-S3 Sense subsequente passou a usar o modelo de câmera **OV3660**. Devido à falta de estoque da OV3660, a câmera da XIAO ESP32-S3 Sense agora foi atualizada para a **câmera OV5640** — um módulo de resolução mais alta. A OV5640 enviada com a placa de expansão Sense é uma versão de **foco fixo**; apenas o **módulo OV5640 longo avulso (vendido separadamente, com dissipador de calor)** oferece suporte a foco automático (AF). Durante essa transição de módulo de câmera, as placas podem ser enviadas com OV5640 ou OV3660 — o código de exemplo do Wiki foi adaptado para suportar ambas, portanto qualquer módulo funciona sem afetar o uso.
:::

### Especificações
<table>
  <tr>
    <th>Produto</th>
    <td><a href="https://www.seeedstudio.com/XIAO-ESP32S3-p-5627.html">XIAO ESP32-S3</a></td>
    <td><a href="https://www.seeedstudio.com/XIAO-ESP32S3-Sense-p-5639.html">XIAO ESP32-S3 Sense</a></td>
    <td><a href="https://www.seeedstudio.com/Seeed-Studio-XIAO-ESP32S3-Plus-p-6361.html">XIAO ESP32-S3 Plus</a></td>
  </tr>
  <tr>
    <th>Processador</th>
    <td colspan="3">ESP32-S3R8<br/>Processador Xtensa LX7 dual-core, 32 bits, que opera a até 240 MHz</td>
  </tr>
  <tr>
    <th>Wireless</th>
    <td colspan="3">Subsistema Wi-Fi completo de 2,4GHz<br/>Bluetooth Low Energy 5.0 / Bluetooth Mesh</td>
  </tr>
  <tr>
    <th>Sensores integrados</th>
    <td>/</td>
    <td>1x sensor de câmera OV5640 (foco fixo)<br/>1x microfone digital</td>
    <td>/</td>
  </tr>
  <tr>
    <th>Memória</th>
    <td>8MB PSRAM &amp; 8MB Flash integrados</td>
    <td>8MB PSRAM &amp; 8MB Flash integrados<br/>Slot de cartão SD onboard, com suporte a 32GB FAT</td>
    <td>8MB PSRAM &amp; 16MB Flash integrados</td>
  </tr>
  <tr>
    <th>Interface</th>
    <td>1x UART<br/>1x IIC<br/>1x SPI<br/>11x GPIO(PWM)<br/>9x ADC<br/>1x LED de usuário<br/>1x LED de carga<br/>1x botão de reset<br/>1x botão de boot</td>
    <td>1x UART<br/>1x IIC<br/>1x IIS<br/>1x SPI<br/>11x GPIOs (PWM)<br/>9x ADC<br/>1x LED de usuário<br/>1x LED de carga<br/>1x conector B2B (com 2 GPIOs adicionais)<br/>1x botão de reset<br/>1x botão de boot</td>
    <td>2x UART<br/>1x IIC<br/>1x IIS<br/>2x SPI<br/>18x GPIOs (PWM)<br/>9x ADC<br/>1x LED de usuário<br/>1x LED de carga<br/>1x conector B2B<br/>1x botão de reset<br/>1x botão de boot</td>
  </tr>
  <tr>
    <th>Dimensões</th>
    <td>21 x 17,8mm</td>
    <td>21 x 17,8 x 15mm (com placa de expansão)</td>
    <td>21 x 17,8mm</td>
  </tr>
  <tr>
    <th>Alimentação (típ.)</th>
    <td colspan="3">Tensão de entrada (Type-C): 5V<br/>Tensão de entrada (BAT): 3,7V</td>
  </tr>
  <tr>
    <th rowspan="4">Consumo de energia</th>
    <td>Tensão de operação do circuito:<br/>- Type-C: 5V@19mA<br/>- BAT: 3,8V@22mA</td>
    <td>Tensão de operação do circuito:<br/>`- Type-C: 5V@38.3mA`<br/>`- BAT: 3.8V@43.2mA (with expansion board)`</td>
    <td>Tensão de operação do circuito:<br/>- Type-C: 5V@28mA<br/>- BAT: 3,8V@35mA</td>
  </tr>
  <tr>
    <td>/</td>
    <td>Aplicação Web de webcam:<br/>- Type-C:<br/>-- Consumo médio de energia: 5V/~140mA<br/>-- Pico de consumo de energia (captura de imagem): 5V/~347mA<br/>- Bateria:<br/>-- Consumo médio de energia: 3,8V/~155mA<br/>-- Pico de consumo de energia (captura de imagem): 3,8V/~366mA</td>
    <td>/</td>
  </tr>
  <tr>
    <td>/</td>
    <td>Gravação de microfone &amp; escrita em cartão SD:<br/>- Type-C:<br/>-- Consumo médio de energia: 5V/54,58mA<br/>-- Pico de consumo de energia: 5V/86,7mA<br/>- Bateria:<br/>-- Consumo médio de energia: 3,8V/64,5mA<br/>-- Pico de consumo de energia: 3,8V/109,3mA</td>
    <td>/</td>
  </tr>
  <tr>
    <td>50mA (rápido) / 3,8mA (trickle)</td>
    <td>/</td>
    <td>Corrente de carga:<br/>100mA (rápido) / 0,9mA (trickle)</td>
  </tr>
  <tr>
    <th>Modo de baixo consumo de energia (típ.)<br/>(Alimentação: 3,8V)</th>
    <td>Modo modem-sleep: 27mA<br/>Modo light-sleep: 2mA<br/>Modo deep sleep: 14μA</td>
    <td>Modo modem-sleep: 44mA<br/>Modo light-sleep: 5mA<br/>Modo deep sleep: 3mA</td>
    <td>Modo modem-sleep: 3,8V/31,6 mA<br/>Modo light-sleep: 3,8V/2,45 mA<br/>Modo deep sleep: 3,8V/33,51 μA</td>
  </tr>
  <tr>
    <th>Consumo de energia com Wi-Fi ativado (típ.)</th>
    <td>Modo ativo: 100 mA</td>
    <td>Modo ativo: 110 mA (com placa de expansão)</td>
    <td>Modo ativo: 81 mA</td>
  </tr>
  <tr>
    <th>Consumo de energia com BLE ativado (típ.)</th>
    <td>Modo ativo: 85 mA</td>
    <td>Modo ativo: 102 mA (com placa de expansão)</td>
    <td>Modo ativo: 101 mA</td>
  </tr>
  <tr>
    <th>Temperatura de trabalho</th>
    <td colspan="3">-20°C ~ 65°C</td>
  </tr>
</table>

### Recursos

- **Placa MCU poderosa**: Incorpora o chip processador ESP32S3 de 32 bits, dual-core, Xtensa operando até 240 MHz, com múltiplas portas de desenvolvimento, compatível com Arduino / MicroPython
- **Funcionalidade avançada** (para Sense): Sensor de câmera **OV5640 destacável (foco fixo) com resolução de 2592x1944** (também compatível com o sensor de câmera OV3660 para 2048x1536 e o sensor de câmera OV2640 para 1600x1200), integrando microfone digital adicional
- **Projeto de alimentação elaborado**: Capacidade de gerenciamento de carga de bateria de lítio, oferecendo 4 modos de consumo de energia que permitem modo deep sleep com consumo tão baixo quanto 14μA
- **Ótima memória para mais possibilidades**: Oferece 8MB de PSRAM e 8MB de FLASH (16MB na versão **Plus**), com suporte a slot de cartão SD para memória externa FAT de 32GB (apenas para XIAO ESP32-S3)
- **Desempenho RF excepcional**: Suporta comunicação sem fio dupla 2,4GHz Wi-Fi e BLE, suportando comunicação remota de 100m+ quando conectado com antena U.FL
- **Design compacto do tamanho de um polegar**: 21 x 17,8mm, adotando o formato clássico do XIAO, adequado para projetos com espaço limitado, como dispositivos vestíveis

<table align="center">
 <tr>
     <th>Item</th>
     <th style={{width:300, height:'auto'}}>Câmera OV5640</th>
        <th style={{width:300, height:'auto'}}>Câmera OV3660</th>
        <th style={{width:300, height:'auto'}}>Câmera OV2640</th>
 </tr>
    <tr>
        <th>Consumo MÁX de energia em (640*480)</th>
        <td align="center">Modo ativo: <strong>~ TBD</strong></td>
        <td align="center">Modo ativo: <strong>~ 0,6A</strong></td>
        <td align="center">Modo ativo: <strong>~ 0,65A</strong></td>
    </tr>
    <tr>
        <th>Consumo MÉDIO de energia em (640*480)</th>
        <td align="center">Modo ativo: <strong>~ TBD</strong></td>
        <td align="center">Modo ativo: <strong>~ 0,12A</strong></td>
        <td align="center">Modo ativo: <strong>~ 0,24A</strong></td>
    </tr>
    <tr>
        <th>Consumo MÍN de energia em (640*480)</th>
        <td align="center">Modo ativo: <strong>~ TBD</strong></td>
        <td align="center">Modo ativo: <strong>~ 0,12A</strong></td>
        <td align="center">Modo ativo: <strong>~ 0,15A</strong></td>
    </tr>
</table>

## Visão geral de hardware

Antes de começar qualquer coisa, é essencial conhecer alguns parâmetros básicos do produto. A tabela a seguir fornece informações sobre as características da Seeed Studio XIAO ESP32-S3.

<Tabs>
<TabItem value="ESP32S3" label="XIAO ESP32-S3" default>

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=s3" target="_blank" rel="noopener noreferrer">Explore o pinout interativo</a>
</div>

### XIAO ESP32-S3 - Frente

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/XIAO_ESP32-S3_front_pinout.png" style={{width:1000, height:'auto'}}/></div>

### XIAO ESP32-S3 - Verso

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/XIAO_ESP32-S3_back_pinout.png" style={{width:1000, height:'auto'}}/></div>

**Mapa de pinos**

| Pino XIAO                | Função           | Pino do chip | Funções alternativas | Descrição                            |
| :---------------------: | :-------------: | :-------: | :----------------: | :---------------------------------- |
| 5V                      | VBUS             |           |                    | Entrada/Saída de energia            |
| GND                     |                  |           |                    |                                      |
| 3V3                     | 3V3_OUT          |           |                    | Saída de energia                     |
| D0                      | Analógico        | GPIO1     | TOUCH1             | GPIO, ADC                            |
| D1                      | Analógico        | GPIO2     | TOUCH2             | GPIO, ADC                            |
| D2                      | Analógico        | GPIO3     | TOUCH3             | GPIO, ADC                            |
| D3                      | Analógico        | GPIO4     | TOUCH4             | GPIO, ADC                            |
| D4                      | Analógico, SDA   | GPIO5     | TOUCH5             | GPIO, dados I2C, ADC                 |
| D5                      | Analógico, SCL   | GPIO6     | TOUCH6             | GPIO, clock I2C, ADC                 |
| D6                      | TX               | GPIO43    |                    | GPIO, transmissão UART               |
| D7                      | RX               | GPIO44    |                    | GPIO, recepção UART                  |
| D8                      | Analógico, SCK   | GPIO7     | TOUCH7             | GPIO, clock SPI, ADC                 |
| D9                      | Analógico, MISO  | GPIO8     | TOUCH8             | GPIO, dados SPI, ADC                 |
| D10                     | Analógico, MOSI  | GPIO9     | TOUCH9             | GPIO, dados SPI, ADC                 |
| D11                     | Analógico        | GPIO42    | TOUCH12            | GPIO, ADC                            |
| D12                     | Analógico        | GPIO41    | TOUCH13            | GPIO, ADC                            |
| MTDO                    |                  | GPIO40    |                    | JTAG                                 |
| MTDI                    |                  | GPIO41    |                    | JTAG, ADC                            |
| MTCK                    |                  | GPIO39    |                    | JTAG, ADC                            |
| MTMS                    |                  | GPIO42    |                    | JTAG, ADC                            |
| Reset                   |                  | CHIP_PU   |                    |                                      |
| Boot                    |                  | GPIO0     |                    | Entrar no modo de boot               |
| U.FL-R-SMT1             |                  | LNA_IN    |                    | Antena UFL                           |
| CHARGE_LED              |                  |           |                    | CHG-LED                              |
| USER_LED                |                  | GPIO21    |                    | Luz do usuário                       |

</TabItem>
<TabItem value="ESP32S3Sense" label="XIAO ESP32-S3 Sense">

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=s3sense" target="_blank" rel="noopener noreferrer">Explore the Interactive Pinout</a>
</div>

### Frente do XIAO ESP32-S3 Sense

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/XIAO_ESP32-S3_Sense_front_pinout.png" style={{width:1000, height:'auto'}}/></div>

### Verso do XIAO ESP32-S3 Sense

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/XIAO_ESP32-S3_Sense_back_pinout.png" style={{width:1000, height:'auto'}}/></div>

**Mapa de pinos**

| Pino XIAO                | Função           | Pino do chip | Funções alternativas | Descrição                            |
| :---------------------: | :-------------: | :-------: | :----------------: | :---------------------------------- |
| 5V                      | VBUS             |           |                    | Entrada/Saída de energia            |
| GND                     |                  |           |                    |                                      |
| 3V3                     | 3V3_OUT          |           |                    | Saída de energia                     |
| D0                      | Analógico        | GPIO1     | TOUCH1             | GPIO, ADC                            |
| D1                      | Analógico        | GPIO2     | TOUCH2             | GPIO, ADC                            |
| D2                      | Analógico        | GPIO3     | TOUCH3             | GPIO, ADC                            |
| D3                      | Analógico        | GPIO4     | TOUCH4             | GPIO, ADC                            |
| D4                      | Analógico, SDA   | GPIO5     | TOUCH5             | GPIO, dados I2C, ADC                 |
| D5                      | Analógico, SCL   | GPIO6     | TOUCH6             | GPIO, clock I2C, ADC                 |
| D6                      | TX               | GPIO43    |                    | GPIO, transmissão UART               |
| D7                      | RX               | GPIO44    |                    | GPIO, recepção UART                  |
| D8                      | Analógico, SCK   | GPIO7     | TOUCH7             | GPIO, clock SPI, ADC                 |
| D9                      | Analógico, MISO  | GPIO8     | TOUCH8             | GPIO, dados SPI, ADC                 |
| D10                     | Analógico, MOSI  | GPIO9     | TOUCH9             | GPIO, dados SPI, ADC                 |
| D11                     | Analógico        | GPIO42    | TOUCH12            | GPIO, ADC                            |
| D12                     | Analógico        | GPIO41    | TOUCH13            | GPIO, ADC                            |
| MTDO                    |                  | GPIO40    |                    | JTAG                                 |
| MTDI                    |                  | GPIO41    |                    | JTAG, ADC                            |
| MTCK                    |                  | GPIO39    |                    | JTAG, ADC                            |
| MTMS                    |                  | GPIO42    |                    | JTAG, ADC                            |
| Reset                   |                  | CHIP_PU   |                    |                                      |
| Boot                    |                  | GPIO0     |                    | Entrar no modo de boot               |
| U.FL-R-SMT1             |                  | LNA_IN    |                    | Antena UFL                           |
| CHARGE_LED              |                  |           |                    | CHG-LED                              |
| USER_LED                |                  | GPIO21    |                    | Luz do usuário                       |
| Digital microphone_CLK  |                  | GPIO42    |                    | Pino de clock PDM para MIC           |
| Digital microphone_DATA |                  | GPIO41    |                    | Pino de dados PDM para MIC           |
| Onboard SD Card__CS     |                  | GPIO21     |                    | Pino de seleção de chip do cartão SD |
| Onboard SD Card_SCK     |                  | GPIO7     |                    | Pino de clock do cartão SD           |
| Onboard SD Card_MISO    |                  | GPIO8     |                    | Pino de entrada de dados do cartão SD|
| Onboard SD Card Slot_MOSI|                 | GPIO9     |                    | Pino de saída de dados do cartão SD  |

**Câmera**

| Pino do chip | Descrição                            |
| :-------: | :---------------------------------- |
| GPIO10    | Pino de clock relacionado à câmera  |
| GPIO11    | Pino de dados de vídeo da câmera (Y8)|
| GPIO12    | Pino de dados de vídeo da câmera (Y7)|
| GPIO13    | Pino de clock de pixel da câmera    |
| GPIO14    | Pino de dados de vídeo da câmera (Y6)|
| GPIO15    | Pino de dados de vídeo da câmera (Y2)|
| GPIO16    | Pino de dados de vídeo da câmera (Y5)|
| GPIO17    | Pino de dados de vídeo da câmera (Y3)|
| GPIO18    | Pino de dados de vídeo da câmera (Y4)|
| GPIO40    | Pino de dados I2C para a câmera     |
| GPIO39    | Pino de clock I2C para a câmera     |
| GPIO38    | Pino de sincronização vertical da câmera |
| GPIO47    | Pino de sincronização horizontal da câmera |
| GPIO48    | Pino de dados de vídeo da câmera (Y9)|

</TabItem>
<TabItem value="ESP32S3Plus" label="XIAO ESP32-S3 Plus">

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=s3plus" target="_blank" rel="noopener noreferrer">Explore the Interactive Pinout</a>
</div>

### Frente do XIAO ESP32-S3 Plus

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/XIAO_ESP32-S3_Plus_front_pinout.png" style={{width:1000, height:'auto'}}/></div>

### Verso do XIAO ESP32-S3 Plus

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/XIAO_ESP32-S3_Plus_back_pinout.png" style={{width:1000, height:'auto'}}/></div>

**Mapa de pinos**

| Pino XIAO                | Função           | Pino do chip | Funções alternativas | Descrição                            |
| :---------------------: | :-------------: | :-------: | :----------------: | :---------------------------------- |
| 5V                      | VBUS             |           |                    | Entrada/Saída de energia            |
| GND                     |                  |           |                    |                                      |
| 3V3                     | 3V3_OUT          |           |                    | Saída de energia                     |
| D0                      | Analógico        | GPIO1     |                    | GPIO, ADC                            |
| D1                      | Analógico        | GPIO2     |                    | GPIO, ADC                            |
| D2                      | Analógico        | GPIO3     |                    | GPIO, ADC                            |
| D3                      | Analógico        | GPIO4     |                    | GPIO, ADC                            |
| D4                      | Analógico, SDA   | GPIO5     |                    | GPIO, dados I2C, ADC                 |
| D5                      | Analógico, SCL   | GPIO6     |                    | GPIO, clock I2C, ADC                 |
| D6                      | TX               | GPIO43    |                    | GPIO, transmissão UART               |
| D7                      | RX               | GPIO44    |                    | GPIO, recepção UART                  |
| D8                      | Analógico, SCK   | GPIO7     |                    | GPIO, clock SPI, ADC                 |
| D9                      | Analógico, MISO  | GPIO8     |                    | GPIO, dados SPI, ADC                 |
| D10                     | Analógico, MOSI  | GPIO9     |                    | GPIO, dados SPI, ADC                 |
| D11                     |                  | GPIO38    |                    | GPIO, ADC                            |
| D12                     |                  | GPIO39    |                    | GPIO, ADC                            |
| D13                     |                  | GPIO40    |                    |                                      |
| D14                     |                  | GPIO41    |                    |                                      |
| D15                     |                  | GPIO42    |                    |                                      |
| D16                     |                  | GPIO10    |                    |                                      |
| D17                     |                  | GPIO13    |                    |                                      |
| D18                     |                  | GPIO12    |                    |                                      |
| D19                     |                  | GPIO11    |                    |                                      |
| MTDO                    |                  | GPIO40    |                    | JTAG                                 |
| MTDI                    |                  | GPIO41    |                    | JTAG, ADC                            |
| MTCK                    |                  | GPIO39    |                    | JTAG, ADC                            |
| MTMS                    |                  | GPIO42    |                    | JTAG, ADC                            |
| Reset                   |                  | CHIP_PU   |                    |                                      |
| Boot                    |                  | GPIO0     |                    | Entrar no modo de boot               |
| ADC_BAT                 |                  | GPIO10    |                    | Ler o valor de tensão da bateria     |
| U.FL-R-SMT1             |                  | LNA_IN    |                    | Antena UFL                           |
| CHARGE_LED              |                  | VCC_3V3   |                    | CHG-LED                              |
| USER_LED                |                  | GPIO21    |                    | Luz do usuário                       |

</TabItem>
</Tabs>

:::caution
- Embora o XIAO ESP32-S3 atribua GPIO41 e GPIO42 aos pinos A11 e A12, devido à natureza do chip ESP32-S3, os pinos A11 e A12 não suportam funcionalidade de ADC. Certifique-se de distingui-los e diferenciá-los.

- O conector B2B do XIAO ESP32-S3 Plus é compatível com a [placa de extensão Wio-SX1262](https://www.seeedstudio.com/Wio-SX1262-with-XIAO-ESP32S3-p-5982.html), mas não com a placa de sensor de câmera Plug-in.
:::

### Pinos de alimentação

- 5V - Esta é a saída de 5 V da porta USB. Você também pode usar este pino como entrada de tensão, mas deve haver algum tipo de diodo (Schottky, de sinal, de potência) entre sua fonte de alimentação externa e este pino, com o ânodo para a bateria e o cátodo para o pino de 5 V.
- 3V3 - Esta é a saída regulada do regulador onboard. Você pode consumir 700 mA
- GND - Terra de alimentação/dados/sinal

### Pinos de configuração (Strapping Pins)

A cada inicialização ou reset, o chip requer alguns parâmetros iniciais de configuração, como em qual modo de boot carregar o chip, tensão da memória flash, etc. Esses parâmetros são passados pelos pinos de configuração (strapping pins). Após o reset, os pinos de configuração passam a operar como pinos de IO regulares.

Os parâmetros controlados pelos pinos de configuração durante o reset do chip são os seguintes:

- **Modo de boot do chip** – GPIO0 e GPIO46
- **Tensão VDD_SPI** – GPIO45
- **Impressão de mensagens da ROM** – GPIO46
- **Fonte de sinal JTAG** – GPIO3

GPIO0, GPIO45 e GPIO46 estão conectados aos resistores internos fracos de pull-up/pull-down do chip durante o reset.
Esses resistores determinam os valores de bit padrão dos pinos de configuração. Além disso, esses resistores determinam os valores de bit se os pinos de configuração estiverem conectados a um circuito externo de alta impedância.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/110.png" style={{width:400, height:'auto'}}/></div>

Para alterar os valores de bit, os pinos de configuração devem ser conectados a resistores externos de pull-down/pull-up. Se o ESP32-S3 for usado como dispositivo por um MCU host, os níveis de tensão dos pinos de configuração também podem ser controlados pelo MCU host.

Todos os pinos de configuração possuem travas (latches). No reset do sistema, as travas amostram os valores de bit de seus respectivos pinos de configuração e os armazenam até que o chip seja desligado ou tenha sua alimentação cortada. Os estados das travas não podem ser alterados de nenhuma outra forma. Isso torna os valores dos pinos de configuração disponíveis durante toda a operação do chip, e os pinos ficam liberados para serem usados como pinos de IO regulares após o reset.

Em relação aos requisitos de temporização para os pinos de configuração, existem parâmetros como tempo de setup e tempo de hold.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/111.png" style={{width:600, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/112.png" style={{width:600, height:'auto'}}/></div>

## Introdução

Para permitir que você comece a usar o XIAO ESP32-S3 mais rapidamente, leia a preparação de hardware e software abaixo para preparar o XIAO.

1. **XIAO ESP32-S3**

O programa de fábrica pré-definido na versão regular é o programa de acendimento por pino de toque. Quando você liga o XIAO, toque em alguns de seus pinos e o indicador laranja de usuário acenderá.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/105.jpg" style={{width:600, height:'auto'}}/></div>

2. **XIAO ESP32-S3 Sense**

O XIAO ESP32-S3 Sense é enviado com o programa de exemplo WebCam pré-instalado. Você pode usar esse programa instalando corretamente a antena no XIAO e ligando-o. Para mais detalhes, você pode ler o Wiki sobre esse programa.

- [Transmissão de vídeo](https://wiki.seeedstudio.com/pt-br/xiao_esp32s3_camera_usage#project-ii-video-streaming)

:::note
A partir de **junho de 2025**, o firmware de fábrica do XIAO ESP32-S3 Sense habilita um Wi‑Fi AP padrão com as seguintes credenciais:

- **SSID:** `XIAO_ESP32S3_Sense`
- **Password:** `seeedstudio`
:::

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/98.png" style={{width:900, height:'auto'}}/></div>

### Preparação de hardware

#### Soldar o header

O XIAO ESP32-S3 é enviado sem headers de pinos por padrão; você precisa preparar seus próprios headers de pinos e soldá-los nos pinos correspondentes do XIAO para que possa conectá-lo à placa de expansão ou ao sensor.

Devido ao tamanho reduzido do XIAO ESP32-S3, tenha cuidado ao soldar os headers: não junte pinos diferentes e não deixe solda encostar no shield ou em outros componentes. Caso contrário, isso pode causar curto-circuito no XIAO ou fazê-lo não funcionar corretamente, e as consequências disso serão de responsabilidade do usuário.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/4.jpg" style={{width:400, height:'auto'}}/></div>

#### Instalação da antena

No canto inferior esquerdo da frente do XIAO ESP32-S3, há um "WiFi/BT Antenna Connector" separado. Para obter um sinal melhor de WiFi/Bluetooth, você precisa pegar a antena dentro da embalagem e instalá-la no conector.

Há um pequeno truque para a instalação da antena: se você simplesmente pressioná-la com força para baixo, verá que é muito difícil de encaixar e seus dedos vão doer! A maneira correta de instalar a antena é colocar primeiro um lado do conector da antena no bloco do conector, depois pressionar um pouco o outro lado, e a antena será instalada.

Para remover a antena é o mesmo caso: não use força bruta para puxar a antena diretamente; faça força levantando de um lado, assim a antena sai com facilidade.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/5.gif" style={{width:500, height:'auto'}}/></div>

#### Instalação das placas de expansão (para Sense)

Se você estiver comprando o XIAO ESP32-S3 Sense, então você também deve incluir uma placa de expansão. Esta placa de expansão possui um sensor de câmera OV5640 de 2592x1944 (foco fixo; também disponível com sensor de câmera OV3660 de 2048x1536 / OV2640 de 1600x1200), slot para cartão SD onboard e microfone digital.

Ao instalar a placa de expansão com o XIAO ESP32-S3 Sense, você pode usar as funções presentes na placa de expansão.

Instalar a placa de expansão é muito simples: você só precisa alinhar o conector na placa de expansão com o conector B2B no XIAO ESP32-S3, pressionar com firmeza e ouvir um "clique"; a instalação estará concluída.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/61.gif" style={{width:500, height:'auto'}}/></div>

Agora temos em estoque uma câmera poderosa totalmente compatível com o XIAO ESP32-S3 Sense, a OV5640 — a **versão com auto-foco (AF) e dissipador de calor**. Se você a adquirir, poderá substituir a câmera para usá-la.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/ov5640.gif" style={{width:500, height:'auto'}}/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/OV5640-Camera-for-XIAO-ESP32S3-Sense-With-Heat-Sink-p-5739.html" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
    </a>
</div>

Se você precisar conhecer as informações detalhadas dos parâmetros do ov5640, pode consultar a tabela a seguir.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/datasheet.png" style={{width:1000, height:'auto'}}/></div>

:::tip
Todos os programas sobre câmeras no Wiki são compatíveis com as câmeras OV5640, OV2640 e OV3660.
:::

##### Removendo a placa de expansão

Se você precisar separar a placa de expansão Sense do XIAO ESP32-S3, use a mesma abordagem de entrada lateral da instalação — mas ao contrário.

**Passo 1.** Segure o XIAO ESP32-S3 firmemente em uma mão e a placa de expansão na outra.

**Passo 2.** Aplique uma leve pressão a partir da **lateral** do par de placas e deslize a placa de expansão para fora do conector B2B. Trabalhe primeiro ao longo de uma borda e depois solte o restante do conector gradualmente.

**Passo 3.** Quando a placa de expansão estiver solta, coloque-a de lado sobre uma superfície plana e protegida contra estática.

<div style={{textAlign:'center'}}>
<iframe style={{width:'80%', aspectRatio:'16/9'}} src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/xiao-s3_exp.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

:::caution Não force as placas na vertical
Nunca puxe a placa de expansão **diretamente para cima** ou **diretamente para baixo**, e não torça ou balance as duas placas como se estivesse abrindo um livro. O XIAO e a placa de expansão são unidos por um **conector B2B (board-to-board)** — forçar na direção vertical pode entortar pinos, rachar a carcaça do conector ou quebrar o soquete B2B no próprio XIAO.

Sempre separe as placas empurrando ou deslizando pela **lateral**, mantendo o movimento paralelo ao conector. Se parecer travado, verifique novamente o ângulo e aplique uma pressão lateral constante em vez de aumentar a força para cima.
:::

#### Instalando o dissipador de calor atualizado

Garanta o resfriamento ideal do seu XIAO ESP32-S3 Sense instalando nosso dissipador de calor atualizado. Este novo design foi desenvolvido para resolver as deficiências de resfriamento observadas nos modelos anteriores, especialmente durante operações intensivas como o uso da câmera. O feedback destacou que o dissipador de calor original não dissipava o calor de forma adequada, levando ao desenvolvimento de uma solução mais eficaz.

<details>
<summary>Clique para ver a comparação de desempenho</summary>

Nossos testes demonstraram os benefícios do dissipador de calor atualizado em relação à configuração original:

| Amostra de teste        | Temperatura máxima na parte traseira |
| --------------------- | ------------------------------------ |
| **Sem dissipador de calor** | 63,6°C                          |
| **Com dissipadores de calor duplos** | 53,5°C (🔻10°C)           |

***Detalhes do teste:***

- **Ambiente**: Sala com ar-condicionado (aproximadamente 27°C)
- **Ferramenta de medição de temperatura**: Termopar OMEGA CL3515R
- **Local de medição**: Almofada térmica traseira do XIAO ESP32-S3
- **Firmware de teste**: WebCamera
- **Fonte de alimentação**: Type-C 5V
- **Duração de operação**: 1 hora

***Resultado principal:***

- O dispositivo equipado com dissipador de calor manteve operação estável por mais de uma hora, atingindo sua temperatura máxima sem degradação de desempenho.
- Durante o teste com o WebCamera no modo SVGA (800x600):
  - O XIAO ESP32-S3 operou sem problemas.
  - A saída de vídeo foi fluida.
  - Houve uma redução significativa de temperatura, garantindo desempenho confiável sem quedas de quadros ou desconexões.

</details>

***Reúna os seguintes itens antes de iniciar a instalação:***

- Dissipador de calor escolhido (simples ou duplo)
- Um ESP32S3 limpo

Certifique-se de que seu dispositivo esteja desligado e desconectado de qualquer fonte de alimentação antes de começar.

:::tip notice

***Observação de compra:*** Ao adquirir o seu XIAO ESP32-S3 Sense, é importante observar que apenas **os modelos equipados com câmera** vêm com um dissipador de calor incluído. Se você tiver uma versão do ESP32S3 que não inclui câmera, será necessário adquirir um dissipador de calor separadamente.

***Dica de instalação:*** Priorize cobrir o Thermal PAD com o dissipador de calor, pois ele fica diretamente acima do chip ESP32S3, a principal fonte de calor. Um alinhamento adequado garante dissipação térmica ideal e, além disso, mantenha os pinos BAT o mais desobstruídos possível.
:::

Agora, vamos iniciar o processo de instalação:

***Passo 1. Prepare o dissipador de calor:***
Comece removendo a capa protetora do dissipador de calor para expor o adesivo térmico. Isso irá preparar o dissipador para uma fixação segura ao chip ESP32S3.

<td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/heat-sink.jpg" style={{width:400, height:'auto'}}/></div></td>
<td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/remove-heat-sink-cover.jpg" style={{width:400, height:'auto'}}/></div></td>

***Passo 2. Monte o dissipador de calor:***

<Tabs>
  <TabItem value="single" label="Dissipador de calor simples" default>

Esta opção menor e compacta é suficiente para uso comum e permite acesso total a todos os pinos GPIO.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/pin-single-heat-sink-install.jpg" style={{width:400, height:'auto'}}/></div>

  </TabItem>
  <TabItem value="dual" label="Dissipadores de calor duplos">

A opção maior oferece refrigeração superior, ideal para tarefas de alto desempenho, mas pode limitar o acesso a alguns pinos GPIO.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/pin-dual-heat-sink-install.png" style={{width:400, height:'auto'}}/></div>

:::note
Se você quiser usar o pino BAT do XIAO ESP32-S3 Plus, neste caso o dissipador de calor duplo não é adequado para ele.
:::

  </TabItem>
</Tabs>

***Passo 3: Inspeção final e teste***

Após a instalação, certifique-se de que tudo esteja bem fixado, sem risco de curto-circuito. Verifique se o dissipador de calor está devidamente alinhado e firmemente preso.

### Preparação de software

A ferramenta de programação recomendada para o XIAO ESP32-S3 é o Arduino IDE, portanto, como parte da preparação de software, você precisará concluir a instalação do Arduino.

:::tip
Se esta for a sua primeira vez usando o Arduino, recomendamos fortemente que consulte [Getting Started with Arduino](https://wiki.seeedstudio.com/pt-br/Getting_Started_with_Arduino/).
:::

- **Passo 1.** Baixe e instale a versão estável do Arduino IDE de acordo com o seu sistema operacional.

<div class="download_arduino_container" style={{textAlign: 'center'}}>
    <a class="download_arduino_item" href="https://www.arduino.cc/en/software"><strong><span><font color={'FFFFFF'} size={"4"}>Download Arduino IDE</font></span></strong></a>
</div>

- **Passo 2.** Inicie o aplicativo Arduino.

- **Passo 3.** Adicione o pacote de placas ESP32 ao seu Arduino IDE.

<Tabs>
<TabItem value='For Windows'>

Navegue até **File > Preferences** e preencha **"Additional Boards Manager URLs"** com a URL abaixo:

```
https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
```

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/6.png" style={{width:800, height:'auto'}}/></div>

Navegue até **Tools > Board > Boards Manager...**, digite a palavra-chave **esp32** na caixa de pesquisa, selecione a versão mais recente de **esp32** e instale-a.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/9.png" style={{width:1000, height:'auto'}}/></div>

- **Passo 4.** Selecione sua placa como mostrado abaixo e, em seguida, selecione sua porta.

Na parte superior do Arduino IDE, você pode selecionar a porta diretamente. Provavelmente será COM3 ou superior (**COM1** e **COM2** geralmente são reservadas para portas seriais de hardware).

</TabItem>
<TabItem value='For Mac OS'>

Navegue até **Arduino IDE > Preferences** e preencha **"Additional Boards Manager URLs"** com a URL abaixo:

```
https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
```

<div class="table-center">
  <table align="center">
    <tr>
        <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/SenseCAP_Indicator_29.png" style={{width:680, height:'auto'}}/></div></td>
        <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/SenseCAP_Indicator_80.png" style={{width:680, height:'auto'}}/></div></td>
    </tr>
  </table>
</div>

Navegue até **Tools > Board > Boards Manager...**, digite a palavra-chave **esp32** na caixa de pesquisa, selecione a versão mais recente de **esp32** e instale-a.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/9.png" style={{width:1000, height:'auto'}}/></div>

- **Passo 4.** Selecione sua placa como mostrado abaixo e, em seguida, selecione sua porta.

Na parte superior do Arduino IDE você pode selecionar diretamente a porta. Provavelmente será aquela com "usbmodem" ou "usbserial" no nome. Se você não tiver certeza, desconecte e conecte novamente para ver qual porta desaparece.

</TabItem>
</Tabs>

<!-- :::tip
We have now submitted a merge request to ESP32 and will be able to search and use XIAO ESP32-S3 in the Arduino IDE when ESP32 releases the next version of the on-board package update.

Until then, you can manually add the XIAO ESP32-S3 on-board package to the Arduino directory to use it.
:::

<div class="github_container" style={{textAlign: 'center'}}><a class="github_item" href="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/XIAO_ESP32S3_Package.zip" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> Download the Package</font></span></strong></a></div>

After you have downloaded the above zip, please unzip it and you will see two files. One is the **XIAO_ESP32S3 folder**, and the other is **boards.txt**.

- **Under Windows PC**

    The default onboard package storage path for ESP32 in Windows is:

    `C:\Users\${UserName}\AppData\Local\Arduino15\packages\esp32\hardware\esp32\2.0.7`

    We need to copy the download **boards.txt** file to the above path, overwriting the original **boards.txt** file in this path.

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/8.png" style={{width:600, height:'auto'}}/></div>

    `C:\Users\${UserName}\AppData\Local\Arduino15\packages\esp32\hardware\esp32\2.0.7\variants`

    Then go to the **variants folder** and copy the **XIAO_ESP32S3 folder** to it.

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/7.png" style={{width:800, height:'auto'}}/></div>

- **Under MacOS PC**

    `~/Library/Arduino15/packages/esp32/hardware/esp32/2.0.7`

    We need to copy the download **boards.txt** file to the above path, overwriting the original **boards.txt** file in this path.

    `~/Library/Arduino15/packages/esp32/hardware/esp32/2.0.7/variants`

    Then go to the **variants folder** and copy the **XIAO_ESP32S3 folder** to it.

- **Step 4.** Close the Arduino IDE and reopen it.-->

<Tabs>
<TabItem value="(Sense)" label="para XIAO ESP32-S3 (Sense)" default>

Em **Tools > Board > esp32**, selecione `XIAO_ESP32S3` para o XIAO ESP32-S3 ou Sense. Esta entrada está disponível em **esp32 by Espressif Systems** versão **2.0.8** ou posterior.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/10.png" style={{width:600, height:'auto'}}/></div>

</TabItem>
<TabItem value="Plus" label="para XIAO ESP32-S3 Plus" default>

Em **Tools > Board > esp32**, selecione `XIAO_ESP32S3_PLUS`. Esta entrada está disponível em **esp32 by Espressif Systems** versão **3.1.2** ou posterior.

</TabItem>
</Tabs>

Com essa preparação, você pode começar a escrever programas para o XIAO ESP32-S3 para compilar e fazer upload.

### Modo BootLoader

Às vezes, usar o programa errado pode fazer com que o XIAO perca sua porta ou não funcione corretamente. Problemas comuns incluem:

- O XIAO está conectado ao computador, mas *nenhum número de porta* é encontrado.
- O XIAO está conectado e um número de porta aparece, mas o *upload do programa falha*.

Quando você encontrar as duas situações acima, pode tentar colocar o XIAO no modo BootLoader, o que pode resolver a maioria dos problemas de dispositivos não reconhecidos e falhas de upload. O método específico é:

- **Passo 1**. Pressione e segure o botão `BOOT` no XIAO ESP32-S3 sem soltá-lo.
- **Passo 2**. Mantenha o botão `BOOT` pressionado e, em seguida, conecte ao computador via cabo de dados. Solte o botão `BOOT` após conectar ao computador.
- **Passo 3**. Faça o upload do programa **File > Examples > 01.Basics > Blink** para verificar o funcionamento do XIAO ESP32-S3.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/15.gif" style={{width:500, height:'auto'}}/></div>

### Reset

Quando o programa estiver em execução anormal, você pode pressionar `Reset` uma vez durante a energização para que o XIAO execute novamente o programa carregado.

Quando você mantiver pressionada a tecla `BOOT` enquanto liga a alimentação e, em seguida, pressionar a tecla `Reset` uma vez, você também poderá entrar no modo BootLoader.

### Execute seu primeiro programa Blink

Até agora, acredito que você já tenha um bom entendimento dos recursos e do hardware do XIAO ESP32-S3. Em seguida, vamos usar o programa Blink mais simples como exemplo e realizar o primeiro piscar para o seu XIAO ESP32-S3!

- **Passo 1.** Inicie o aplicativo Arduino.
- **Passo 2.** Navegue até **File > Examples > 01.Basics > Blink** e abra o programa.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/11.png" style={{width:700, height:'auto'}}/></div>

- **Passo 3.** Siga a seção [Software Preparation](#software-preparation) para selecionar sua placa e porta e, em seguida, faça o upload do sketch.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/12.png" style={{width:1000, height:'auto'}}/></div>

Quando o programa for carregado com sucesso, você verá a seguinte mensagem de saída e poderá observar que o LED laranja no lado direito do XIAO ESP32-S3 está piscando.

<table align="center">
 <tr>
     <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/13.png" style={{width:800, height:'auto'}}/></div></td>
     <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/14.gif" style={{width:400, height:'auto'}}/></div></td>
 </tr>
</table>

Parabéns, você aprendeu como escrever e carregar programas para o XIAO ESP32-S3!

:::note
O LED só apagará quando o pino do LED de usuário no XIAO ESP32-S3 estiver configurado em nível alto, e só acenderá quando o pino estiver configurado em nível baixo.
:::

## Uso da bateria

A série XIAO ESP32-S3 possui um chip de gerenciamento de energia integrado que permite que o XIAO ESP32-S3 seja alimentado de forma independente usando uma bateria ou que a bateria seja carregada pela porta USB do XIAO ESP32-S3.

Se você quiser conectar a bateria ao XIAO, recomendamos que compre uma bateria de lítio recarregável qualificada de 3,7 V. Ao soldar a bateria, tenha cuidado para distinguir entre os terminais positivo e negativo. O terminal negativo da fonte de alimentação deve ser o lado mais próximo da porta USB, e o terminal positivo da fonte de alimentação é o lado mais distante da porta USB.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/16.jpg" style={{width:400, height:'auto'}}/></div>

:::note
Como todos os pinos GPIO do XIAO ESP32-S3 têm suas próprias funções atribuídas, não temos um GPIO configurado para o pino da bateria. Isso significa que não podemos obter a tensão da bateria em nível de software lendo o valor analógico de um dos GPIOs. Se necessário, você pode considerar conectar os terminais positivo e negativo da bateria a dois dos pinos para medir a tensão da bateria.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/17.png" style={{width:800, height:'auto'}}/></div>
:::

:::caution
Quando você usar alimentação por bateria, não haverá tensão no pino de 5V.
:::

Ao mesmo tempo, projetamos uma luz indicadora vermelha para o carregamento da bateria, que, por meio da exibição da luz indicadora, informa ao usuário o estado atual da bateria durante o carregamento.

1. Quando o XIAO ESP32-S3 não está conectado à bateria, a luz vermelha acende quando o cabo Type-C é conectado e apaga após 30 segundos.
2. A luz vermelha pisca quando a bateria está conectada e o cabo Type-C é conectado para carregamento.
3. Ao conectar o Type-C para carregar totalmente a bateria, a luz vermelha apaga.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/104.jpg" style={{width:600, height:'auto'}}/></div>

## UF2 BootLoader

Entendemos que alguns usuários desejam gravar arquivos UF2 diretamente no XIAO, o que permitirá o processo de gravação em lote de programas. Aqui descreveremos esse método.

<Tabs>
<TabItem value="method1" label="Método I" default>

:::note
Este método está atualmente disponível apenas em sistemas Windows.
:::

**Passo 1**: Baixar e extrair o script

Baixe o arquivo zip do script necessário e extraia-o para sua máquina local:

*https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/xiaos3-bin2uf2.zip*

**Passo 2**: Converter arquivos BIN em arquivos UF2

Após compilar e salvar um programa Arduino, você pode exportar o arquivo binário `BIN`. Este arquivo será gerado na pasta do seu projeto Arduino.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/106.png" style={{width:600, height:'auto'}}/></div>

Copie o arquivo `BIN` para o diretório **xiaos3-bin2uf2** que você extraiu anteriormente. Em seguida, execute o script **convert_uf2.bat** para gerar um arquivo UF2, o que exigirá o nome do seu arquivo `bin`.

**Passo 3**: Entrar no modo UF2 BootLoader

Conecte o XIAO ao seu computador e execute o script **boot_uf2.bat**. O XIAO aparecerá no seu computador como uma unidade USB, indicando que entrou com sucesso no modo UF2 BootLoader.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/107.png" style={{width:800, height:'auto'}}/></div>

**Passo 4**: Copiar o arquivo UF2 para o XIAO ESP32-S3

Acesse a unidade USB do XIAO ESP32-S3 e copie para ela o arquivo UF2 convertido. Quando a cópia for concluída, a unidade USB do XIAO desaparecerá automaticamente e o programa começará a ser executado.

:::tip

1. Certifique-se de que seu programa esteja compilado e em execução corretamente; caso contrário, o arquivo UF2 pode não ser executado como esperado.
2. Um arquivo UF2 de exemplo para o Blink é fornecido na pasta **xiaos3-bin2uf2**. Quando carregado, o LED laranja no XIAO ESP32-S3 piscará. Você pode usar esse arquivo UF2 como teste.

:::

**Passo 5**: Reentrar no modo UF2 BootLoader

Se você precisar reentrar no modo UF2 BootLoader para carregar outro arquivo UF2, pressione rapidamente o botão **Reset** seguido do botão **Boot**. Não há necessidade de executar novamente o script boot_uf2.bat.

:::note
Pressione Reset e, em seguida, Boot, rapidamente!
:::

</TabItem>

<TabItem value="method2" label="Método II" >

O projeto é composto pela personalização do bootloader de 2º estágio a partir do IDF e do aplicativo de fábrica UF2 como bootloader de 3º estágio.

**Nota:** como o IDF está em desenvolvimento ativo e muda com muita frequência, ele é incluído como submódulo em lib/esp-idf; execute o script de exportação lá para configurar corretamente seu ambiente.

<div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://github.com/adafruit/tinyuf2/tree/master/ports/espressif" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Saiba mais</font></span></strong></a></div>

</TabItem>
</Tabs>

## Solução de problemas

### P1: O que devo fazer se o upload do programa falhar/o programa rodar de forma anormal/a porta do dispositivo não for encontrada?

Se você encontrar o problema acima, é recomendável que primeiro tente pressionar o botão de reset no XIAO ESP32-S3 para tentar fazer o programa voltar a rodar. Se o problema persistir, verifique novamente seu programa e leia os métodos fornecidos em **[BootLoader Mode](#BootLoader-Mode)** para restaurar o dispositivo.

### P2: Por que meu XIAO apresenta o problema de não ficar nivelado nos cantos arredondados? Isso é um problema de qualidade?

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/corners.png" style={{width:500, height:'auto'}}/></div>

Antes de tudo, deve-se observar que isso não é um problema de qualidade e não afetará o funcionamento normal do XIAO.

O XIAO ESP32-S3 é o mais complexo de todos os XIAO devido à sua alta integração, e a PCB precisa ser montada em conjunto na produção de fábrica. Devido ao alto nível de integração, a conexão da placa de emenda só pode ser colocada nos quatro cantos arredondados, o que levará ao problema de cantos arredondados irregulares mostrados na imagem. Tentaremos melhorar o processo para garantir que esse problema seja resolvido na produção subsequente.

### P3: Como gravar o firmware de fábrica no XIAO ESP32-S3 fornecido na seção de recursos?

O script fornecido na seção de recursos oferece suporte ao Windows. Após baixar o arquivo zip, você encontrará os seguintes arquivos:

<Tabs>
<TabItem value="normal" label="Firmware de fábrica do XIAO ESP32-S3" >

```shell
.
├── boot_app0.bin
├── esp32_flasher.py
├── esptool.exe
├── project_config.json
├── xiao_esp32s3_firmware.bin
├── xiao_esp32s3_firmware.bootloader.bin
├── xiao_esp32s3_firmware.partitions.bin
└── xiao_esp32s3_firmware_win.bat
```

</TabItem>
<TabItem value="sense" label="Firmware de fábrica do XIAO ESP32-S3 Sense" >

```shell
.
├── CameraWebServer.bin
├── boot_app0.bin
├── bootloader.bin
├── esp32_flasher.py
├── esptool.exe
├── partition-table.bin
├── project_config.json
└── xiao_esp32s3_sense_firmware_win.bat
```

</TabItem>
</Tabs>

Para gravar o firmware, simplesmente execute o arquivo `.bat` apropriado. Se o processo de gravação falhar, copie a linha de comando do prompt e execute-a manualmente no terminal onde os arquivos estão localizados.

## Recursos

### Para Seeed Studio XIAO ESP32-S3

**Projeto de hardware**
- **📄[Datasheet]** [Seeed Studio XIAO ESP32-S3 Series Datasheet](https://files.seeedstudio.com/wiki/XIAO/Seeed_Studio_XIAO_ESP32-S3_Series_Datasheet-26.11.3.pdf)
- **📄[Datasheet]** [Espressif ESP32-S3 Datasheet](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/esp32-s3_datasheet.pdf )
- **📄[Schematic]** [XIAO ESP32-S3 Schematic](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/new-res/202003751_XIAO%20ESP32S3_v1.4_SCH_260226.pdf.pdf)
- **🗃️[Arquivos de projeto de PCB]** 
  - [Projeto KiCad do XIAO ESP32-S3](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/new-res/202003751_XIAO%20ESP32S3_v1.4_SCH&PCB_260226.zip)
- **🗃️[Bibliotecas de projeto de PCB]** 
  - [Footprints KiCad da série XIAO](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip )
  - [Símbolos SCH KiCad da série XIAO](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip )
- **📄[Diagrama de pinos]** [XIAO ESP32-S3 Pinout Sheet](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_Sense_Pinout.xlsx )

**Projeto mecânico**
- **📄[Dimensões 2D]** [XIAO ESP32-S3 Dimension in DXF](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_v1.1_Dimensioning.dxf )
- **🗃️[Modelo 3D]** [XIAO ESP32-S3 3D Model](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/seeed-studio-xiao-esp32s3-3d_model.zip )

**Software e ferramentas**
- **🗃️[Firmware de fábrica]** [XIAO ESP32-S3 Factory Firmware](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO-ESP32S3-firmware-20240814.zip )

### Para Seeed Studio XIAO ESP32-S3 Sense

<!-- - **[PDF]** [Seeed Studio XIAO Step By Step Course](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/Seeeduino-XIAO-in-Action-Minitype&Wearable-Projects-Step-by-Step.pdf) -->
**Projeto de hardware**
- **📄[Folha de dados]** [Seeed Studio XIAO ESP32-S3 Series Datasheet](https://files.seeedstudio.com/wiki/XIAO/Seeed_Studio_XIAO_ESP32-S3_Series_Datasheet-26.11.3.pdf)
- **📄[Folha de dados]** [Espressif ESP32-S3 Datasheet](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/esp32-s3_datasheet.pdf )
- **📄[Esquemático]** [XIAO ESP32-S3 Sense Schematic](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/new-res/202003753_XIAO%20ESP32S3%20Sense_V1.51_SCH_260611.pdf)
- **📄[Esquemático]** [XIAO ESP32-S3 ExpBoard Schematic](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_Exp_Board_v1.2_SCH_PDF_260810.pdf)
- **🗃️[Arquivos de projeto de PCB]** 
  - [XIAO ESP32-S3 Sense KiCad Project](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3-Sense_V1.51_SCH&PCB_260611.zip)
- **🗃️[Bibliotecas de projeto de PCB]** 
  - [XIAO Series KiCad Footprints](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip )
  - [XIAO Series KiCad SCH Symbols](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip )
- **📄[Diagrama de pinos]** [XIAO ESP32-S3 Sense Pinout Sheet](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_Sense_Pinout.xlsx )

**Projeto mecânico**
- **📄[Dimensões 2D]** [XIAO ESP32-S3 Sense Dimension in DXF (Top)](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_ExpBoard_v1.0_top.dxf )
- **📄[Dimensões 2D]** [XIAO ESP32-S3 Sense Dimension in DXF (Bottom)](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_ExpBoard_v1.0_bot.dxf )
- **🗃️[Modelo 3D]** [XIAO ESP32-S3 Sense 3D Model](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/seeed-studio-xiao-esp32s3-sense-3d_model.zip )
- **📄[Modelo 3D]** [XIAO ESP32-S3 Sense 3D Printing Purple Enclosure (Top)](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO-ESP32S3-Sense-housing-design(top).stp )
- **📄[Modelo 3D]** [XIAO ESP32-S3 Sense 3D Printing Purple Enclosure (Bottom)](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO-ESP32S3-Sense-housing-design(bottom).stp )

**Software e ferramentas**
- **🗃️[Firmware de fábrica]** [XIAO ESP32-S3 Sense Factory Firmware](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO-ESP32S3-Sense-firmware-20240814.zip )

### Para Seeed Studio XIAO ESP32-S3 Plus

**Projeto de hardware**
- **📄[Folha de dados]** [Seeed Studio XIAO ESP32-S3 Series Datasheet](https://files.seeedstudio.com/wiki/XIAO/Seeed_Studio_XIAO_ESP32-S3_Series_Datasheet-26.11.3.pdf)
- **📄[Folha de dados]** [Espressif ESP32-S3 Datasheet](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/esp32-s3_datasheet.pdf )
- **📄[Esquemático]** [XIAO ESP32-S3 Plus Schematic](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_Plus_V1.1_SCH_260115.pdf )
- **🗃️[Arquivos de projeto de PCB]** 
  - [XIAO ESP32-S3 Plus KiCad Project](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_Plus_V1.1_KiCad_260115.zip )
  - [XIAO Plus Base （with bottom pad lead out） KiCad Project](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_Plus_Base_with_botton_pad_lead_out_V1.0.zip )
  - [XIAO Plus Base （without bottom pad lead out） KiCad Project](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_Plus_Base_without_botton_pad_lead_out_V1.0.zip )
- **🗃️[Bibliotecas de projeto de PCB]** 
  - [XIAO Series KiCad Footprints](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip )
  - [XIAO Series KiCad SCH Symbols](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip )
- **📄[Diagrama de pinos]** [XIAO ESP32-S3 Plus Pinout Sheet](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/Seeed_Studio_XIAO_ESP32S3_Plus_Pinout.xlsx )

**Projeto mecânico**
- **📄[Dimensões 2D]** [XIAO ESP32-S3 Plus Dimension in DXF (Top)](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/TOP.dxf )
- **📄[Dimensões 2D]** [XIAO ESP32-S3 Plus Dimension in DXF (Bottom)](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/BOTTOM.dxf )
- **🔗[Modelo 3D]** [XIAO ESP32-S3 Plus 3D Model](https://grabcad.com/library/seeed-studio-xiao-esp32s3-plus-1/files )

### Para Seeed Studio XIAO ESP32-S3 Sense Camera

**Projeto de hardware**
- **[OV3660]** 
  - **📄[Folha de dados]** [OV3660 Camera Module Specification](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/new-res/OV3660_Camera_Module_Specification.pdf)
  - **📄[Folha de dados]** [OV3660 CMOS Sensor Datasheet](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/OV3660_datasheet.pdf )
- **[OV5640]** 
  - **📄[Folha de dados]** [OV5640 Camera Module Specification](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/new-res/OV5640_Camera_Module_Specification.pdf )
  - **📄[Folha de dados]** [New OV5640 Camera Module Specification](https://files.seeedstudio.com/wiki/xiaos3-sscma/OV5640-8225N-120.pdf)
  - **📄[Folha de dados]** [OV5640 CMOS Sensor Datasheet](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/OV5640_datasheet.pdf )
- **[OV2640]** 
  - **📄[Folha de dados]** [OV2640 CMOS Sensor Datasheet](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/OV2640_datasheet.pdf )

<JetsonLeadQuote
  buttonText="Request Quote of Customization"
  imageSrc="https://files.seeedstudio.com/wiki/JetsonLeadQuote-Component/Seeed_Studio_XIAO.jpg"
  imageAlt="Request Quote for XIAO"
  triggerValue={typeof window !== 'undefined' ? window.location.href : ''}
/>

## Recursos do curso

<div align="middle"><img width="400" src="https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/cover.jpg" /></div>

- **[Ebook]** [XIAO: Big Power, Small Board Mastering Arduino and TinyML](https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/)

### Outros

- **[STP]** [XIAO ESP32-S3 Sense housing design (top)](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO-ESP32S3-Sense-housing-design(top).stp)
- **[STP]** [XIAO ESP32-S3 Sense housing design (bottom)](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO-ESP32S3-Sense-housing-design(bottom).stp)

*O restante do material de código aberto está sendo compilado, então fique ligado!*

## Suporte técnico e discussão sobre o produto

Obrigado por escolher nossos produtos! Estamos aqui para fornecer diferentes tipos de suporte para garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
