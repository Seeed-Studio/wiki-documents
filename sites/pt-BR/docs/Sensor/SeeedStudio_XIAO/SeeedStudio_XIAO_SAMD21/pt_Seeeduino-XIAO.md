---
description: "Placa com Microchip ATSAMD21G18A Arm Cortex-M0+ (48 MHz, 256 KB de Flash, 32 KB de SRAM), 11 pinos analógicos/digitais, DAC em D0 e variante Plus com 30 GPIOs e PMIC para bateria de íons de lítio."
title: Primeiros passos com a série Seeed Studio XIAO SAMD21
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
url: https://wiki.seeedstudio.com/pt-br/Seeeduino-XIAO/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

# Primeiros passos com a série Seeed Studio XIAO SAMD21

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
    <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
    </a>
   </div></td>
   <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-SAMD21-Plus-p-6933.html" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
    </a>
   </div></td>
  </tr>
 </table>
</div>

## Visão geral

A Seeed Studio XIAO SAMD21, anteriormente chamada Seeeduino XIAO, foi o primeiro lançamento da [família Seeed Studio XIAO, uma série de poderosas placas de desenvolvimento do tamanho de um polegar compatíveis com Arduino](https://www.seeedstudio.com/xiao-series-page). Ela conta com o poderoso ATSAMD21G18A-MU, um microcontrolador de baixo consumo. Essa pequena placa oferece bom desempenho de processamento e consome pouca energia. Seu tamanho reduzido permite o uso em dispositivos vestíveis e projetos pequenos.

A Seeed Studio XIAO SAMD21 possui 14 pinos que, por meio de multiplexação, podem ser usados para 11 interfaces digitais, 11 interfaces analógicas, 10 interfaces PWM (d1-d10), 1 pino de saída DAC D0, 1 interface de contatos SWD, 1 interface I2C, 1 interface SPI, 1 interface UART, indicador de comunicação serial (T/R) e luz intermitente (L). As cores dos LEDs (alimentação, L, RX, TX) são verde, amarelo, azul e azul. Além disso, a Seeed Studio XIAO SAMD21 possui uma interface Type-C que pode fornecer energia e carregar código. Há dois botões de reinicialização que podem ser conectados em curto para reiniciar a placa.

Equipada com o processador Microchip SAMD21G18A ARM Cortex-M0+ de 32 bits, a XIAO SAMD21 Plus oferece mais flexibilidade e capacidade de expansão à pequena e versátil XIAO SAMD21. Mantendo todos os recursos avançados, incluindo compatibilidade com Arduino, MicroPython e PlatformIO, a variante Plus apresenta contatos laterais e disposição de contatos na parte traseira redesenhados, oferecendo 16 GPIOs adicionais, gerenciamento integrado de bateria de íons de lítio, botões dedicados de reinicialização e inicialização e um LED RGB WS2812 programável integrado. Ela é ideal para projetos avançados de IoT, dispositivos vestíveis alimentados por bateria, aplicações embarcadas e projetos de SoM prontos para produção.

## Documentação

Há dois documentos sobre o uso da **Seeed Studio XIAO SAMD21**, cada um com foco em áreas diferentes. Consulte a tabela abaixo:

|[**Documentação da Seeed**](https://wiki.seeedstudio.com/pt-br/Seeeduino-XIAO/)|[**Documentação de Nanase**](https://wiki.seeedstudio.com/pt-br/Seeeduino-XIAO-by-Nanase/)|
|---|---|
|Diagrama de pinagem|Interface|
|Primeiros passos com a Seeed Studio XIAO SAMD21|Seeed Studio XIAO SAMD21 com cartão MicroSD (SPI)|
|Uso de GPIO da Seeed Studio XIAO SAMD21|Seeed Studio XIAO SAMD21 com GPS (UART)|
|Recursos da Seeed Studio XIAO SAMD21|IOBUS de ciclo único|

<!-- ### CircuitPython na Seeed Studio XIAO SAMD21

- Comece com [**CircuitPython na Seeed Studio XIAO SAMD21 **](https://wiki.seeedstudio.com/pt-br/Seeeduino-XIAO-CircuitPython). -->

## Recursos

- MCU poderoso: processador Microchip ATSAMD21G18A Arm® Cortex®-M0+ de 48 MHz, com 256 KB de Flash, 32 KB de SRAM e suporte nativo a USB.
- E/S expandida: a XIAO SAMD21 Plus mantém o layout padrão XIAO de 14 pinos e adiciona 16 GPIOs por meio de contatos laterais SMD de 1,27 mm na parte traseira, com suporte a PWM, DAC, I2C, UART, SPI, I2S e SWD.
- Gerenciamento integrado de energia: oferece suporte à conexão direta de bateria de íons de lítio, carregamento integrado, proteção contra corrente reversa e indicação do estado de carga.
- Desenvolvimento flexível: compatível com Arduino IDE, PlatformIO, CircuitPython e TinyGo.
- Compacta e pronta para o ecossistema: mantém o formato XIAO de 21 × 17,8 mm, compatível com protoboard, e adota o layout traseiro padronizado XIAO Plus para placas de expansão e projetos personalizados de placas portadoras.

## Especificações

<!-- | Nome do produto | Seeed Studio XIAO SAMD21 |
|-------------|-------------------------|
| **Chipset** | [Microchip SAMD21G18](https://www.microchip.com/en-us/product/atsamd21g18 ) |
| **Processador** | Processador ARM Cortex-M0+ operando a até 48 MHz |
| **RAM** | 32 KB de SRAM |
| **Flash** | 256 KB de Flash |
| **Interface** | Pino GPIO x14<br/>Pino digital x11<br/>Pino analógico x11<br/>DAC x1<br/>I2C x1<br/>UART x1<br/>SPI x1 |
| **Integrado** | LED do usuário x1<br/>LED de alimentação x1<br/>LEDs de status para comunicação serial (indicadores TX/RX) x2 |
| **Conectividade sem fio** | / |
| **Alimentação** | Tensão de entrada (Type-C): 5 V<br/>Tensão de entrada (BAT): 5 V |
| **Saída máxima** | 5 V@500 mA<br/>3,3 V@200 mA |
| **Compatibilidade de software** | Arduino, PlatformIO, MicroPython, CircuitPython, Zephyr<br/>[Mostra da série XIAO - Wiki da Seeed Studio](https://wiki.seeedstudio.com/pt-br/xiao_topic_page/ ) |
| **Temperatura de operação** | -40 a 85 °C |
| **Dimensões** | 21×17,8 mm |
| **Variantes** | [Seeed Studio XIAO SAMD21 (pré-soldada) - Seeed Studio](https://www.seeedstudio.com/Seeeduino-XIAO-Pre-Soldered-p-4747.html  )<br/>[Seeed Studio XIAO SAMD21 - Microcontrolador Arduino - SAMD21 Cortex M0+ (3 unidades） - Seeed Studio](https://www.seeedstudio.com/Seeeduino-XIAO-3Pcs-p-4546.html  ) | -->

<table>
  <tbody>
    <tr>
      <th>Nome do produto</th>
      <td>Seeed Studio XIAO SAMD21</td>
      <td>Seeed Studio XIAO SAMD21 Plus</td>
    </tr>
    <tr>
      <th>Chipset</th>
      <td colspan="2">
        <a href="https://www.microchip.com/en-us/product/atsamd21g18">
          Microchip SAMD21G18
        </a>
      </td>
    </tr>
    <tr>
      <th>Processador</th>
      <td colspan="2">Processador Arm® Cortex®-M0+ operando a até 48 MHz</td>
    </tr>
    <tr>
      <th>RAM</th>
      <td colspan="2">32 KB de SRAM</td>
    </tr>
    <tr>
      <th>Flash</th>
      <td colspan="2">256 KB de Flash</td>
    </tr>
    <tr>
      <th>Interface</th>
      <td>
        Pino GPIO ×14<br />
        Pino digital ×11<br />
        Pino analógico ×11<br />
        DAC ×1<br />
        I2C ×1<br />
        UART ×1<br />
        SPI ×1
      </td>
      <td>
        Pino GPIO ×30<br />
        Pino digital ×27<br />
        Pino analógico ×11<br />
        DAC ×1<br />
        I2C ×2<br />
        UART ×1<br />
        SPI ×1<br />
        I2S ×1
      </td>
    </tr>
    <tr>
      <th>Integrado</th>
      <td>
        LED do usuário ×1<br />
        LED de alimentação ×1<br />
        LED de status TX/RX ×2
      </td>
      <td>
        LED do usuário ×1<br />
        Botão de reinicialização ×1<br />
        Botão de inicialização ×1
      </td>
    </tr>
    <tr>
      <th>Gerenciamento de bateria</th>
      <td>Nenhum</td>
      <td>PMIC integrado</td>
    </tr>
    <tr>
      <th>Alimentação</th>
      <td>
        Tensão de entrada (Type-C): 5 V<br />
        Entrada BAT: não suportada
      </td>
      <td>
        Tensão de entrada (Type-C): 5 V<br />
        Entrada BAT: bateria de íons de lítio/LiPo de célula única de 3,7 V
      </td>
    </tr>
    <tr>
      <th>Proteção contra corrente reversa de BAT para 3V3</th>
      <td>Não</td>
      <td>Sim</td>
    </tr>
    <tr>
      <th>Temperatura de operação</th>
      <td colspan="2">-40 °C a 85 °C</td>
    </tr>
    <tr>
      <th>Dimensões</th>
      <td colspan="2">21 × 17,8 mm</td>
    </tr>
    <tr>
      <th>Compatibilidade de software</th>
      <td colspan="2">
        Arduino, PlatformIO, MicroPython, CircuitPython, Zephyr e outros
      </td>
    </tr>
  </tbody>
</table>

## **Visão geral do hardware**

<Tabs>
<TabItem value="XIAO SAMD21" label="XIAO SAMD21" default>

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=samd21" target="_blank" rel="noopener noreferrer">Explore a pinagem interativa</a>
</div>

### Parte frontal da XIAO SAMD21

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO_SAMD21_front_pinout.png" style={{width:1000, height:'auto'}}/></div>

### Parte traseira da XIAO SAMD21

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO_SAMD21_back_pinout.png" style={{width:1000, height:'auto'}}/></div>

</TabItem>

<TabItem value="XIAO SAMD21 Plus" label="XIAO SAMD21 Plus">

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=samd21plus" target="_blank" rel="noopener noreferrer">Explore a pinagem interativa</a>
</div>

### Parte frontal da XIAO SAMD21 Plus

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO-SAMD21-Plus-Front.png" style={{width:1000, height:'auto'}}/></div>

### Parte traseira da XIAO SAMD21 Plus

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO-SAMD21-Plus-Back.png" style={{width:1000, height:'auto'}}/></div>

</TabItem>
</Tabs>

:::caution
Para pinos de E/S de uso geral:
A tensão de operação do MCU é de 3,3 V. Uma tensão de entrada superior a 3,3 V conectada aos pinos de E/S de uso geral pode danificar o chip.

Para pinos de alimentação:
O circuito conversor CC-CC integrado, capaz de converter a tensão de 5 V em 3,3 V, permite alimentar o dispositivo com uma fonte de 5 V por meio de VIN-PIN e 5V-PIN.

É fundamental entender que os contatos VIN e GND na parte traseira do XIAO SAMD21 não foram projetados para conectar uma bateria diretamente, especialmente uma bateria de lítio recarregável (LiPo/Li-Ion). A placa não possui os circuitos essenciais de gerenciamento de bateria necessários para uma operação segura. Esses contatos são apenas um ponto alternativo de entrada de alimentação que contorna o diodo de proteção integrado da placa. Se você quiser alimentar seu projeto com uma bateria, deverá usar um módulo externo dedicado de gerenciamento de bateria que forneça carregamento e proteção e, em seguida, conectar a saída regulada desse módulo ao pino 5V do XIAO.

Tenha cuidado durante o uso e não levante a tampa de blindagem.
:::

## Mapa de pinos

<!-- | Pino XIAO        | Função      | Pino do chip  |   Descrição      |
| :-------:      | :-----:        | :----------:         |       :---:     |
|5V              |VBUS             |                                      | Entrada/saída de alimentação     |
| GND           |                 |                                      |                          |
| 3V3           |   3V3_OUT              |                                |    Saída de alimentação           |
|D0             |  Analógico         |   PA02                                |     GPIO, ADC            |
| D1            |   Analógico        |   PA04                                |        GPIO, ADC         |
| D2            |     Analógico      | PA10                                  |    GPIO, ADC             |
| D3            |    Analógico       |  PA11                                 |     GPIO, ADC            |
| D4            |  Analógico,SDA   	| PA08		                              | GPIO, dados I2C, ADC        |
| D5            |  Analógico,SCL     |	PA09	                                |	GPIO, clock I2C, ADC       |
| D6            | Analógico,TX       |  	PB08	                               |	GPIO, transmissão UART, ADC |  
| D7            |Analógico,RX	      |  PB09	                                |   	GPIO, recepção UART, ADC |
|D8             | Analógico,SPI_SCK  | 	PA07	                              |	GPIO, clock SPI, ADC   |
|D9             | Analógico,SPI_MISO |  	PA05                                |		GPIO, dados SPI, ADC  |
|D10            | Analógico,SPI_MOSI |  PA06	                                | 	GPIO, dados SPI         |
|Reset          |                 |  RES	                                |	RESET                  |
|TX_LED         |                 |   PA19	                              |	TX_LED                 |
|RX_LED         |                 | PA18	                                |	RX_LED                 |
|Power_LED     |          |        VBUS	                                |       	CHG-LED_Red      |
|USER_LED       |                 |   PA17	                              |	Luz do usuário_amarela      | -->

| Pino XIAO    | Função           | XIAO SAMD21   | XIAO SAMD21 Plus | Descrição                                                |
| :---------- | :----------------- | :------------ | :---------------- | :--------------------------------------------------------- |
| 5V          | VBUS               | VBUS          | VBUS              | Entrada/saída de alimentação USB de 5 V                                 |
| GND         | GND                | GND           | GND               | Terra                                                     |
| 3V3         | 3V3_OUT            | 3V3_OUT       | 3V3_OUT           | Saída de alimentação de 3,3 V                                         |
| D0          | A0 / DAC           | PA02          | PA02              | GPIO, ADC AIN0, saída DAC; sem PWM por hardware                |
| D1          | A1                 | PA04          | PA04              | GPIO, ADC AIN4                                             |
| D2          | A2                 | PA10          | PA10              | GPIO, ADC AIN18                                            |
| D3          | A3                 | PA11          | PA11              | GPIO, ADC AIN19                                            |
| D4          | SDA0               | PA08          | PA08              | GPIO, ADC AIN16, dados I2C                                  |
| D5          | SCL0               | PA09          | PA09              | GPIO, ADC AIN17, clock I2C                                 |
| D6          | TX                 | PB08          | PB08              | GPIO, ADC AIN2, transmissão UART                              |
| D7          | RX                 | PB09          | PB09              | GPIO, ADC AIN3, recepção UART                               |
| D8          | SCK                | PA07          | PA07              | GPIO, ADC AIN7, clock SPI                                  |
| D9          | MISO               | PA05          | PA05              | GPIO, ADC AIN5, entrada de dados SPI                             |
| D10         | MOSI               | PA06          | PA06              | GPIO, ADC AIN6, saída de dados SPI                            |
| D11         | TX_LED             | PA19          | -                 | LED TX interno no XIAO SAMD21; não definido no Plus        |
| D12         | GPIO               | PA18 (RX_LED) | PA28              | GPIO de expansão do Plus                                        |
| D13         | SCL1               | PA17 (USER_LED) | PA17            | GPIO de expansão e clock I2C1 do Plus                         |
| D14         | SDA1               | -             | PA16              | GPIO de expansão e dados I2C1 do Plus                          |
| D15         | GPIO               | -             | PA15              | GPIO de expansão do Plus                                        |
| D16         | GPIO               | -             | PA14              | GPIO de expansão do Plus                                        |
| D17         | GPIO               | -             | PA13              | GPIO de expansão do Plus                                        |
| D18         | GPIO               | -             | PA12              | GPIO de expansão do Plus                                        |
| D19         | I2S_SD             | -             | PA19              | GPIO de expansão e dados I2S do Plus                           |
| D20         | I2S_SCK            | -             | PA20              | GPIO de expansão e clock I2S do Plus                          |
| D21         | I2S_WS             | -             | PA21              | GPIO de expansão e seleção de palavra I2S do Plus                    |
| D22         | GPIO               | -             | PB10              | GPIO de expansão do Plus                                        |
| D23         | GPIO               | -             | PB11              | GPIO de expansão do Plus                                        |
| D24         | GPIO               | -             | PB23              | GPIO de expansão do Plus                                        |
| D25         | GPIO               | -             | PA23              | GPIO de expansão do Plus                                        |
| D26         | GPIO               | -             | PB2               | GPIO de expansão do Plus                                        |
| D27         | GPIO               | -             | PA18              | GPIO de expansão do Plus                                        |
| VBAT_EN     | Habilitação da bateria     | -             | PB2               | Controle de alimentação da bateria no Plus                              |
| AIN11_VBAT  | Leitura de tensão       | -             | PB3               | Leitura da tensão da bateria no Plus                           |
| Reset       | RESETN             | RESETN        | RESETN            | Entrada de reinicialização ativa em nível baixo, pino 40 do encapsulamento                     |
| TX_LED      | LED                | PA19          | -                 | Indicador TX da placa original, ativo em nível baixo                    |
| RX_LED      | LED                | PA18          | -                 | Indicador RX da placa original, ativo em nível baixo                    |
| USER_LED    | LED                | PA17          | -                 | LED do usuário da placa original, ativo em nível baixo                        |
| POWER_LED   | Indicador de alimentação    | 3V3           | -                 | LED verde de alimentação da placa original; não é um GPIO do MCU            |
| RGB_LED     | Dados WS2812B       | -             | PA27              | Dados do LED RGB endereçável do Plus                              |
| USER_BUTTON | Botão             | -             | PB22              | Botão do usuário do Plus, ativo em nível baixo                               |
| VBAT_EN     | Habilitação do ADC da bateria | -             | PB02              | Habilita a medição da tensão da bateria                        |
| AIN11_VBAT  | ADC da bateria        | -             | PB03 / AIN11      | Tensão da bateria por meio de um divisor de 1/2                      |
| CHARGE_LED  | Indicador de carregamento | -             | -                 | LED de carregamento do Plus controlado por hardware; não é um GPIO do MCU     |
| SWDIO       | Depuração SWD          | PA31          | PA31              | Dados de depuração serial por fio                                     |
| SWCLK       | Depuração SWD          | PA30          | PA30              | Clock de depuração serial por fio                                    |

## Entrar no modo de bootloader

### Para XIAO SAMD21

Às vezes, a porta do Seeed Studio XIAO SAMD21 pode desaparecer quando o processo de programação do usuário falha. Podemos resolver esse problema com o seguinte procedimento:

- Conecte o Seeed Studio XIAO SAMD21 ao computador.
- Use uma pinça ou fios curtos para colocar os pinos RST do diagrama em curto duas vezes.
- O LED laranja pisca e permanece aceso.

Nesse ponto, o chip entra no modo de bootloader e a porta de gravação aparece novamente. O chip SAMD21 tem duas partições: uma para o bootloader e outra para o programa do usuário. Um código de bootloader é gravado na memória do sistema do produto na fábrica. Podemos alternar entre os modos seguindo as etapas acima.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO-reset.gif" alt="pir" width={600} height="auto" /></p>

### Para XIAO SAMD21 Plus

Conecte o XIAO SAMD21 Plus ao computador. Pressione o botão Reset duas vezes consecutivas para entrar no modo de bootloader.

### Reinicialização

Se quiser reinicializar a Seeed Studio XIAO SAMD21, siga estas etapas:

- Conecte a Seeed Studio XIAO SAMD21 ao computador.
- Use uma pinça ou fios curtos para colocar os pinos RST em curto **apenas uma vez**
- O LED laranja pisca e permanece aceso.

Observação: O comportamento do LED integrado é inverso ao de um Arduino. Na Seeed Studio XIAO SAMD21, o pino deve ser colocado em nível baixo, enquanto em outros microcontroladores ele deve ser colocado em nível alto.  

### Interrupção

Todos os pinos da Seeed Studio XIAO SAMD21 suportam interrupções, mas dois pinos não podem ser usados ao mesmo tempo: os pinos 5 e 7. Para mais detalhes sobre interrupções, consulte [aqui](https://github.com/Seeed-Studio/ArduinoCore-samd/blob/master/variants/XIAO_m0/variant.cpp).

## Primeiros passos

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
    <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
    </a>
   </div></td>
   <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-SAMD21-Plus-p-6933.html" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
    </a>
   </div></td>
  </tr>
 </table>
</div>

**Materiais necessários**

- Seeed Studio XIAO SAMD21 x1
- Computador x1
- Cabo USB tipo C x1

:::tip

Alguns cabos USB só fornecem energia e não podem transferir dados. Se você não tiver um cabo USB ou não souber se o seu cabo USB pode transmitir dados, confira o [cabo USB tipo C da Seeed com suporte a USB 3.1](https://www.seeedstudio.com/USB-Type-C-to-A-Cable-1Meter-p-4085.html).
:::

- Etapa 1. Prepare uma Seeed Studio XIAO SAMD21 e um cabo tipo C.

- Etapa 2. Conecte a Seeed Studio XIAO SAMD21 ao computador. O LED amarelo de alimentação deverá acender.

### Software

:::note

Se esta for a primeira vez que você usa o Arduino, recomendamos consultar [Primeiros passos com Arduino](https://wiki.seeedstudio.com/pt-br/Getting_Started_with_Arduino)
:::

- **Etapa 1. Instale o software Arduino.**

<div class="download_arduino_container" style={{textAlign: 'center'}}>
    <a class="download_arduino_item" href="https://www.arduino.cc/en/software"><strong><span><font color={'FFFFFF'} size={"4"}>Baixar a Arduino IDE</font></span></strong></a>
</div>

**Inicie o aplicativo Arduino**

Clique duas vezes no aplicativo Arduino (arduino.exe) que você baixou anteriormente.

:::note

Se o software Arduino carregar em outro idioma, você poderá alterá-lo na janela de preferências. Consulte a [página do software Arduino (IDE)](https://www.arduino.cc/en/Guide/Environment#languages) para obter detalhes.
:::

- **Etapa 2. Abra o exemplo Blink**  

Abra o sketch de exemplo para piscar o LED: **File > Examples >01.Basics > Blink**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino_GPRS/img/select_blink.png" alt="pir" width={600} height="auto" /></p>

- **Etapa 3. Adicione a Seeeduino à Arduino IDE**

Clique em **File > Preference** e preencha Additional Boards Manager URLs com a URL abaixo:

```url
https://files.seeedstudio.com/arduino/package_seeeduino_boards_index.json
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Wio-Terminal/img/Boardurl.png" alt="pir" width={600} height="auto" /></p>

Clique em **Tools-> Board-> Boards Manager...** e digite a palavra-chave "**Seeed Studio XIAO SAMD21**" no campo de pesquisa. O pacote **Seeed SAMD Boards** aparecerá. Instale-o.

<!-- ![](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO-board.png) -->
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO-board.png" alt="pir" width={600} height="auto" /></p>

#### Piscar o LED da XIAO SAMD21

- **Etapa 4. Selecione sua placa e porta**

Após instalar a placa, clique em **Tools-> Board**, encontre **Seeed Studio XIAO** e selecione-a. Agora você já configurou a placa Seeed Studio XIAO SAMD21 para a Arduino IDE.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino_GPRS/img/1.jpg" alt="pir" width={600} height="auto" /></p>

Selecione o dispositivo serial da placa Arduino no menu Tools | Serial Port. Provavelmente será COM3 ou superior (**COM1** e **COM2** geralmente são reservadas para portas seriais de hardware). Para descobrir, desconecte a placa Arduino e abra o menu novamente; a entrada que desaparecer deverá ser a placa Arduino. Reconecte a placa e selecione essa porta serial.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino_GPRS/img/2.jpg" alt="pir" width={600} height="auto" /></p>

- **Etapa 5. Envie o programa**  

Agora, basta clicar no botão **Upload** no ambiente. Aguarde alguns segundos e, se o envio for bem-sucedido, a mensagem "Done uploading." aparecerá na barra de status.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino_GPRS/img/upload_image.png" alt="pir" width={800} height="auto" /></p>

 Alguns segundos após o término do envio, você deverá ver o LED do pino 13 (L) na placa começar a piscar em laranja. Se isso acontecer, parabéns! Você colocou o Arduino em funcionamento. Se tiver problemas, consulte as sugestões de solução de problemas.

:::note
O tamanho máximo da memória flash é de 8 KB. Para mais informações, consulte a folha de dados do ATSAMD21G18A-MU na seção de recursos.
:::

#### Piscar o LED da XIAO SAMD21 Plus

Na XIAO SAMD21 Plus, o pino L (LED) foi removido. Ele foi substituído pelo RGB_LED, controlado pelo pino PA27.

‑ Altere a placa de destino para XIAO M0 Plus.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/gst_1.png" alt="pir" width={800} height="auto" /></p>

- Instale a biblioteca Adafruit_NeoPixel e atualize-a para a versão mais recente.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/gst_2.png" alt="pir" width={800} height="auto" /></p>

‑ Substitua o código pelo trecho abaixo. O pino de dados do RGB_LED é PA27 (PIN_NEOPIXEL). O pino de controle de alimentação é D11 — adicione '#define NEOPIXEL_POWER 11' ao seu sketch.

:::caution

Os LEDs RGB podem causar fadiga ou lesões oculares se operados com brilho excessivo; recomenda-se proteção ocular adequada.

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

‑ Clique em Upload para gravar o programa. Após a conclusão, o LED RGB acenderá.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/gst_3.gif" alt="pir" width={600} height="auto" /></p>

:::note
O tamanho máximo da memória flash é de 8 KB. Para mais informações, consulte a folha de dados do ATSAMD21G18A-MU na seção de recursos.
:::

## Multiplexação de pinos

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=samd21" target="_blank" rel="noopener noreferrer">Explore a pinagem interativa da XIAO SAMD21</a>
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=samd21plus" target="_blank" rel="noopener noreferrer">Explore a pinagem interativa da XIAO SAMD21 Plus</a>
</div>

Não precisamos configurar os pinos manualmente; ao usá-los, você pode chamar uma função diretamente.

### Entrada e saída digitais

- Use o pino 6 como pino digital:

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

### Leitura analógica

- Use o pino 6 como pino analógico:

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

### Serial

- Use o pino 6 como pino TX da UART (o pino RX da UART é o pino 7):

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

- Use o pino 5 como pino SCL do IIC (o pino SDA do IIC é o pino 4):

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

- Use o pino 8 como pino SCK do SPI (o pino MISO do SPI é o pino 9 e o pino MOSI do SPI é o pino 10):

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

Para mostrar como usar o QTouch, disponibilizamos um projeto de exemplo: [Como fazer um piano de frutas com a função Q-Touch do Seeed Studio XIAO SAMD21](https://www.seeedstudio.com/blog/2020/07/20/how-to-make-a-fruit-piano-on-seeeduino-xiaos-q-touch-function-m/).

### Entrada e saída analógicas

Embora também tenha "saídas analógicas" baseadas em PWM, o SAMD21 oferece uma saída analógica real na forma de um conversor digital-analógico (DAC). Esse módulo pode produzir uma tensão analógica entre 0 e 3,3 V. Ele pode ser usado para produzir áudio com som mais natural ou como uma espécie de "potenciômetro digital" para controlar dispositivos analógicos.

O DAC está disponível apenas no pino A0 do Arduino e é controlado usando analogWrite(A0, `<value>`). O DAC pode ser configurado com resolução de até 10 bits (certifique-se de chamar [**analogWriteResolution(10)**](https://www.arduino.cc/reference/en/language/functions/zero-due-mkr-family/analogwriteresolution/) na configuração), o que significa que valores entre 0 e 1023 definirão a tensão em algum ponto entre 0 e 3,3 V.

Além do DAC, os canais ADC do SAMD21 também se destacam em relação aos do ATmega328: eles oferecem resolução de até 12 bits. Isso significa que os valores de entrada analógica podem variar de 0 a 4095, representando uma tensão entre 0 e 3,3 V. Para usar os ADCs no modo de 12 bits, certifique-se de chamar [**analogReadResolution(12)**](https://www.arduino.cc/reference/en/language/functions/zero-due-mkr-family/analogreadresolution/) na configuração.

**Plotagem serial do DAC**

Aqui está um exemplo que demonstra tanto o DAC quanto o ADC. Para preparar o experimento, conecte A0 a A1 -- aplicaremos uma tensão analógica em A0 e a leremos com A1. É o circuito mais simples que já incluímos em um tutorial:

<div align="center"><img width="{600}" src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/AO_A1.jpg" /></div>

:::note
O Seeed Studio XIAO SAMD21 usando a [**placa de expansão Seeed Studio XIAO SAMD21**](https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html)
:::

Este sketch produz uma onda senoidal na saída A0, com valores que variam de 0 a 3,3 V. Em seguida, usa A1 para ler essa saída no ADC e convertê-la em uma tensão entre 0 e 3,3 V.

Você pode, é claro, abrir o monitor serial para visualizar o fluxo de valores de tensão. Mas, se for difícil visualizar a onda senoidal por meio de texto, experimente o novo Serial Plotter do Arduino, acessando Tools > Serial Plotter.  

<div align="center"><img width="{600}" src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/Serial%20poltting.png" /></div>

<div align="center"><img width="{600}" src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO_DAC_wave.gif" /></div>

Agradecemos a [Aleksei Tertychnyi](https://github.com/WeSpeakEnglish) pelo envio do código; todas as funcionalidades relacionadas foram desenvolvidas e contribuídas por ele.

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

## Uso da bateria

:::note

Observe que somente o XIAO SAMD21 Plus possui um conector de bateria BAT na parte traseira.

:::

O XIAO SAMD21 Plus pode usar uma bateria de lítio de 3,7 V como fonte de alimentação. Consulte o diagrama a seguir para saber como fazer a conexão.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/battery.png" style={{width:800, height:'auto'}}/></div>
<br/>

:::caution

Tenha cuidado para não causar curto-circuito entre os terminais positivo e negativo e danificar a bateria e o equipamento durante a soldagem. Se a bateria estiver carregada, nunca a solde à placa, pois isso pode danificar o circuito. Um curto-circuito com o circuito energizado representa um risco significativo; recomenda-se usar um adaptador.

:::

### Exemplo de leitura da tensão da bateria

De acordo com o esquema, o **SGM40567-4.2XG/TR** carrega uma bateria de lítio de célula única com uma corrente de aproximadamente **200 mA**. O **Charge_LED** pisca durante o carregamento.<br/>

A medição da tensão da bateria é controlada pela chave de carga **TPS22916CNYFPR** por meio de **PB2/VBAT_EN**, reduzindo o consumo de energia em espera. A tensão da bateria é dividida por dois e medida pelo pino ADC **PB3/AIN11_VBAT**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/battery_read.png" style={{width:800, height:'auto'}}/></div>
<br/>

A tensão da bateria é medida usando um circuito divisor de tensão com resistores. A tensão lida pelo ADC é metade da tensão real da bateria, portanto o software deve multiplicar a medição do ADC por 2 para obter a tensão real da bateria.

No núcleo do Arduino, PB02 e PB03 são mapeados para os números de pino 31 e 32, respectivamente. Defina-os da seguinte forma:

```cpp
// VBAT_EN on PB02
#define PIN_VBAT_EN  (31u)

// AIN11_VBAT on PB03
#define PIN_VBAT_ADC (32u)
```

<details>

<summary>Exemplo de leitura da bateria</summary>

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

Para aplicações de baixo consumo, desative **BAT_EN** após a conclusão da medição da tensão da bateria para reduzir o consumo de energia em repouso causado pelos resistores do divisor de tensão.

:::

- O **Charge_LED** pisca enquanto a bateria está carregando.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-RP2040/res/rp2040_plus_detection.gif" style={{width:400, height:'auto'}}/></div>
<br/>

- Resultado da medição da tensão da bateria: a tensão medida de uma bateria de íons de lítio pode ser diferente do valor nominal impresso na bateria. Consulte sempre o valor medido real.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/battery_read_1.png" style={{width:800, height:'auto'}}/></div>
<br/>

## Aplicações de exemplo

- [Como usar o Seeed Studio XIAO SAMD21 para acessar seu Raspberry PI](https://wiki.seeedstudio.com/pt-br/How-to-use-Seeeduino-XIAO-to-log-in-to-your-Raspberry-PI)

- [Interface de comunicação SPI](https://wiki.seeedstudio.com/pt-br/XIAO-SPI-Communication-Interface)

- [Como recuperar um XIAO inoperante usando um Raspberry Pi](https://forum.seeedstudio.com/t/how-to-unbrick-a-dead-xiao-using-raspberry-pi-guide-openocd/253990). Agradecemos a John_Doe por compartilhar.

## Recursos

### XIAO SAMD21

**Projeto de hardware**
- **📄[Folha de dados]** [Folha de dados do Atmel SAMD21G18](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/ATSAMD21G18A-MU-Datasheet.pdf)
- **📄[Esquema]** [Esquema do XIAO SAMD21](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/Seeeduino-XIAO-v1.0-SCH-191112.pdf)
- **🗃️[Arquivos de projeto da PCB]** 
  - [Projeto KiCad do XIAO SAMD21](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/XIAO_SAMD21_v2.1_SCH&PCB_20260304.zip)  
  - [Projeto Eagle do XIAO SAMD21](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/Seeeduino-XIAO-v1.0.zip)
- **🗃️[Bibliotecas de projeto da PCB]** 
  - [Footprints da série XIAO](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip )
  - [Símbolos esquemáticos da série XIAO](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip )
- **📄[Planilha de pinagem]** [Planilha de pinagem do XIAO SAMD21](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/XIAO-SAMD21-pinout_sheet.xlsx )

**Projeto mecânico**
- **📄[Dimensões 2D]** [Dimensões do XIAO em DXF](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/102010328_Seeeduino_XIAO_Dimension.rar )
- **📄[Modelo 3D]** [Modelo 3D do XIAO SAMD21](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/seeeduino-xiao-samd21-3d-model.zip )

**Software e ferramentas**
- **📄[Firmware de fábrica]** [Firmware de fábrica do XIAO SAMD21](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/102010328_Seeeduino_XIAO_final_firmware.zip )

### XIAO SAMD21 Plus

**Projeto de hardware**
- **📄[Folha de dados]** [Folha de dados do Atmel SAMD21G18](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/ATSAMD21G18A-MU-Datasheet.pdf)
- **📄[Esquemático]** [Esquemático do XIAO SAMD21 Plus](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/202004620_XIAO-SAMD21Plus_260422.pdf)
- **🗃️[Arquivos de projeto da PCB]** 
  - [Projeto KiCad do XIAO SAMD21 Plus](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/202004620_XIAO-SAMD21-Plus_V1.0_SCH&PCB_20260422.zip)  
  - [Projeto Eagle do XIAO SAMD21 Plus](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/Seeeduino-XIAO-v1.0.zip)
- **🗃️[Bibliotecas de projeto da PCB]** 
  - [Footprints da série XIAO](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip )
  - [Símbolos SCH da série XIAO](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip )
- **📄[Planilha de pinagem]** [Planilha de pinagem do XIAO SAMD21 Plus](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/XIAO-SAMD21-PLUS-pinout_sheet.xlsx )

**Projeto mecânico**
- **📄[Dimensões 2D]** [Dimensões do XIAO em DXF](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/102010328_Seeeduino_XIAO_Dimension.rar )

<JetsonLeadQuote
  buttonText="Request Quote of Customization"
  imageSrc="https://files.seeedstudio.com/wiki/JetsonLeadQuote-Component/Seeed_Studio_XIAO.jpg"
  imageAlt="Request Quote for XIAO"
  triggerValue={typeof window !== 'undefined' ? window.location.href : ''}
/>

## Recursos do curso

<div align="middle"><img width="400" src="https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/cover.jpg" /></div>

- **[Livro digital]** [XIAO: Grande potência, pequena placa — Dominando Arduino e TinyML](https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/)

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes formas de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
