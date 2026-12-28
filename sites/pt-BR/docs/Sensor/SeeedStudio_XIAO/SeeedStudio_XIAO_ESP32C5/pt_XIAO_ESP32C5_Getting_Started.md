---
title: Primeiros passos com o Seeed Studio XIAO ESP32-C5
description: "Placa Espressif ESP32-C5 RISC-V de 32 bits (240 MHz, 8 MB de PSRAM, 8 MB de Flash) com Wi-Fi 6 de banda dupla de 2,4/5 GHz e BLE 5, com medição da tensão da bateria no GPIO6 (habilitada via GPIO26)."
keywords:
  - xiao
  - esp32c5
image: https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/Seeed-Studio-XIAO-ESP32C5_1.webp
slug: /xiao_esp32c5_getting_started
last_update:
  date: 12/01/2026
  author: Zeller
  sidebar_position: 0
createdAt: '2025-12-15'
updatedAt: '2026-12-01'
url: https://wiki.seeedstudio.com/pt-br/xiao_esp32c5_getting_started/
---
## Introdução

<div class="table-center">
 <table>
  <tr>
   <th>Seeed Studio XIAO ESP32-C5</th>
  </tr>
  <tr>
   <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/Seeed-Studio-XIAO-ESP32C5_Start.jpg" style={{width:400, height:'auto'}}/></div></td>
  </tr>
  <tr>
   <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-ESP32C5-p-6609.html
        " target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
    </a>
   </div></td>
  </tr>
 </table>
</div>

### Especificações

<table>
    <thead>
        <tr>
            <th>Item</th>
            <th>Seeed Studio XIAO ESP32-C5</th>
            <th>Seeed Studio XIAO ESP32-S3</th>
            <th>Seeed Studio XIAO ESP32-C3</th>
            <th>Seeed Studio XIAO ESP32-C6</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <th>Processador</th>
            <td>ESP32-C5 RISC-V de 32 bits a 240 MHz</td>
            <td>ESP32R8N8 Xtensa LX7 de 32 bits e dois núcleos a 240 MHz</td>
            <td>ESP32-C3 RISC-V de 32 bits a 160 MHz</td>
            <td>ESP32-C6 RISC-V de 32 bits a 160 MHz</td>
        </tr>
        <tr>
            <th>Conectividade sem fio</th>
            <td>**Wi-Fi 6 de banda dupla de 2,4 GHz e 5 GHz** e Bluetooth 5 (LE)</td>
            <td>Wi-Fi de 2,4 GHz e Bluetooth 5 (LE)</td>
            <td>Wi-Fi de 2,4 GHz e Bluetooth 5 (LE)</td>
            <td> Wi-Fi 6 de 2,4 GHz, Bluetooth 5 (LE)</td>
        </tr>
        <tr>
            <th>Memória</th>
            <td>8 MB de PSRAM e 8 MB de memória flash</td>
            <td>8 MB de PSRAM e 8 MB de memória flash</td>
            <td>400 KB de SRAM, 4 MB de memória flash</td>
            <td>512 KB de SRAM, 4 MB de memória flash</td>
        </tr>
        <tr>
            <th>Interfaces</th>
            <td>I2C / UART / SPI</td>
            <td>I2C / UART / SPI</td>
            <td>I2C / UART / SPI</td>
            <td>I2C / UART / SPI</td>
        </tr>
        <tr>
            <th>Pinos PWM/analógicos</th>
            <td>11 / 5</td>
            <td>11 / 9</td>
            <td>11 / 4</td>
            <td>11 / 7</td>
        </tr>
        <tr>
            <th>Botões integrados</th>
            <td>Botão de reinicialização / inicialização</td>
            <td>Botão de reinicialização / inicialização</td>
            <td>Botão de reinicialização / inicialização</td>
            <td>Botão de reinicialização / botão de inicialização</td>
        </tr>
        <tr>
            <th>LEDs integrados</th>
            <td>LED de carregamento / usuário</td>
            <td>LED de carregamento / usuário</td>
            <td>LED de carregamento</td>
            <td>LED de carregamento / usuário</td>
        </tr>
        <tr>
            <th>Chip de carregamento da bateria</th>
            <td>SGM40567</td>
            <td>SGM40567</td>
            <td>ETA4054S2F</td>
            <td>SGM40567</td>
        </tr>
    </tbody>
</table>

### Recursos

- **CPU potente:** ESP32-C5, processador RISC-V de 32 bits e núcleo único que opera a até 240 MHz
- **Subsistema Wi-Fi completo:** Subsistema Wi-Fi 6 de banda dupla (2,4 GHz e 5 GHz) compatível com IEEE 802.11 a/b/g/n/ac/ax, com suporte aos modos estação, SoftAP, operação simultânea SoftAP+estação e modo promíscuo (monitor).
- **Subsistema Bluetooth LE:** Compatível com recursos do Bluetooth 5 e Bluetooth mesh
- **Melhor desempenho de RF:** Antena de RF externa incluída.
- **Chip de carregamento da bateria:** Compatível com o gerenciamento de carga e descarga de baterias de lítio.
- **Ampla variedade de recursos no chip:** 384 KB de SRAM e 320 KB de ROM no chip
- **Tamanho ultracompacto:** Do tamanho de um polegar (21x17,8 mm), com o formato clássico da série XIAO para dispositivos vestíveis e projetos pequenos
- **Recursos de segurança confiáveis**: Aceleradores criptográficos de hardware compatíveis com AES-128/256, funções de hash da família SHA, HMAC, um periférico dedicado de assinatura digital e inicialização segura (V2).
- **Ampla variedade de interfaces**: 1×I2C, 1×SPI, 2×UART, até 11×GPIO (compatíveis com PWM), 5×canais ADC e uma interface JTAG com ilhas de contato (no verso).
- Componentes em um único lado, projeto para montagem em superfície

## Visão geral do hardware

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=c5" target="_blank" rel="noopener noreferrer">Explore a pinagem interativa</a>
</div>

### Frente

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/XIAO_ESP32-C5_front_pinout.png" style={{width:1000, height:'auto'}}/></div>

### Verso

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/XIAO_ESP32-C5_back_pinout.png" style={{width:1000, height:'auto'}}/></div>

## Mapa de pinos

| Pino XIAO              | Função     | Pino do chip | Funções alternativas     | Descrição                    |
| :--------------------: | :-------: | :-------: | :----------------------: | :-------------------------- |
| 5V                     | VBUS       |           |                          | Entrada/saída de alimentação |
| GND                    |            |           |                          |                              |
| 3V3                    | 3V3_OUT    |           |                          | Saída de alimentação         |
| D0                     | Analógico  | GPIO1     | LP_UART_DSRN, LP_GPIO1   | GPIO, ADC                    |
| D1                     |            | GPIO0     | LP_UART_DTRN, LP_GPIO0   | GPIO                         |
| D2                     |            | GPIO25    |                          | GPIO                         |
| D3                     |            | GPIO7     | SDIO_DATA1               | GPIO                         |
| D4                     | SDA        | GPIO23    |                          | GPIO, dados I2C              |
| D5                     | SCL        | GPIO24    |                          | GPIO, clock I2C              |
| D6                     | TX         | GPIO11    |                          | GPIO, transmissão UART       |
| D7                     | RX         | GPIO12    |                          | GPIO, recepção UART          |
| D8                     | SCK        | GPIO8     |                          | GPIO, clock SPI              |
| D9                     | MISO       | GPIO9     |                          | GPIO, dados SPI              |
| D10                    | MOSI       | GPIO10    |                          | GPIO, dados SPI              |
| MTDO                   |            | GPIO5     | LP_UART_TXD, LP_GPIO5    | JTAG                         |
| MTDI                   |            | GPIO3     | LP_I2C_SCL, LP_GPIO3     | JTAG, ADC                    |
| MTCK                   |            | GPIO4     | LP_UART_RXD, LP_GPIO4    | JTAG, ADC                    |
| MTMS                   |            | GPIO2     | LP_I2C_SDA, LP_GPIO2     | JTAG, ADC                    |
| ADC_BAT                |            | GPIO6    |                          | Lê o valor da tensão BAT     |
| ADC_CRL                |            | GPIO26    |                          | Controla (ativa/desativa) o circuito de medição para economizar energia.   |
| Reinicialização        |            | CHIP_EN   |                          | EN                           |
| Inicialização          |            | GPIO28    |                          | Entrar no modo de inicialização |
| U.FL-R-SMT1            |            | LNA_IN    |                          | Antena UFL                   |
| CHARGE_LED             |            | VCC_3V3   |                          | LED de carregamento_vermelho |
| USER_LED               |            | GPIO27    |                          | Luz do usuário_amarela       |
## Primeiros passos

Para começar a usar o XIAO ESP32-C5 mais rapidamente, leia as instruções de preparação de hardware e software abaixo para preparar o XIAO.

### Hardware

Você precisa preparar o seguinte:

- 1 x [Seeed Studio XIAO ESP32-C5](https://www.seeedstudio.com/Seeed-Studio-XIAO-ESP32C5-p-6609.html)
- 1 x Computador
- 1 x Cabo USB tipo C

<div class="table-center">
 <table>
  <tr>
   <th>Seeed Studio XIAO ESP32-C5</th>
  </tr>
  <tr>
   <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/3-100010048-Seeed-Studio-XIAO-ESP32C5.jpg" style={{width:400, height:'auto'}}/></div></td>
  </tr>
  <tr>
   <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-ESP32C5-p-6609.html
        " target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
    </a>
   </div></td>
  </tr>
 </table>
</div>

:::tip
Alguns cabos USB só fornecem energia e não podem transferir dados. Se você não tiver um cabo USB ou não souber se o seu cabo USB pode transmitir dados, confira o [cabo USB tipo C da Seeed com suporte a USB 3.1](https://www.seeedstudio.com/USB-3-1-Type-C-to-A-Cable-1-Meter-3-1A-p-4085.html).
:::

### Software

A ferramenta de programação recomendada para o XIAO ESP32-C5 é o Arduino IDE, portanto, você precisa concluir a instalação do Arduino como parte da preparação do software.

:::tip
Se esta for a primeira vez que você usa o Arduino, recomendamos consultar [Primeiros passos com o Arduino](https://wiki.seeedstudio.com/pt-br/Getting_Started_with_Arduino/).
:::

- **Passo 1.** Baixe e instale a versão estável do Arduino IDE de acordo com seu sistema operacional.

  <div class="download_arduino_container" style={{textAlign: 'center'}}>
      <a class="download_arduino_item" href="https://www.arduino.cc/en/software"><strong><span><font color={'FFFFFF'} size={"4"}>Baixar o Arduino IDE</font></span></strong></a>
  </div>
  <br></br>

- **Passo 2.** Abra o aplicativo Arduino.
- **Passo 3.**  Abra BOARDS MANAGER -> Pesquise **esp32** -> Instale a versão 3.3.5 ou superior

 <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/board_2.png" style={{width:800, height:'auto'}}/></div>

### Enviar programa

Vamos usar um programa de iluminação como exemplo abaixo

**Passo 1.** Selecione **XIAO_ESP32C5** e a porta. Se você não souber qual é a porta, desconecte e reconecte o XIAO_ESP3-2C5 para verificá-la.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/select_board.png" style={{width:800, height:'auto'}}/></div>

**Passo 2.** Cole o código no seu sketch

**LED_BUILTIN** corresponde ao **LED L** na placa de desenvolvimento.

```cpp
void setup() {
  // put your setup code here, to run once:
  pinMode(LED_BUILTIN, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  // put your main code here, to run repeatedly:
  digitalWrite(LED_BUILTIN, LOW);
  Serial.print("LED ON \n");
  delay(1000);
  digitalWrite(LED_BUILTIN, HIGH);
  Serial.print("LED OFF \n");
  delay(1000);
}
```

**Passo 3.** Clique e envie

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/upload_1.png" style={{width:800, height:'auto'}}/></div><br/>

Demonstração do efeito:

Após enviar o programa, você verá o indicador L piscando em intervalos de 1 segundo e, ao mesmo tempo, o monitor serial exibirá LED LIGADO e LED DESLIGADO.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/upload_2.gif" style={{width:300, height:'auto'}}/></div>
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/uoload_2.png" style={{width:800, height:'auto'}}/></div>

## Modo de sono profundo

O XIAO ESP32-C5 possui funções de sono profundo e ativação. Este exemplo utiliza um sinal de nível alto no pino **D0** para ativar o dispositivo a partir do sono profundo.<br/>
É importante observar que essa é uma opção configurável, pois o hardware oferece suporte a sinais de nível alto e baixo para atender a diferentes projetos de circuitos.

```cpp
#define WAKEUP_PIN D0 // LP_GPIO1

RTC_DATA_ATTR int bootCount = 0;

void print_wakeup_reason(){
  esp_sleep_wakeup_cause_t wakeup_reason = esp_sleep_get_wakeup_cause();

  switch(wakeup_reason)
  {
    case ESP_SLEEP_WAKEUP_EXT0 : Serial.println("Wakeup caused by external signal using RTC_IO"); break;
    case ESP_SLEEP_WAKEUP_EXT1 : Serial.println("Wakeup caused by external signal using RTC_CNTL"); break;
    case ESP_SLEEP_WAKEUP_TIMER : Serial.println("Wakeup caused by timer"); break;
    case ESP_SLEEP_WAKEUP_TOUCHPAD : Serial.println("Wakeup caused by touchpad"); break;
    case ESP_SLEEP_WAKEUP_ULP : Serial.println("Wakeup caused by ULP program"); break;
    case ESP_SLEEP_WAKEUP_GPIO : Serial.println("Wakeup caused by GPIO"); break;
    default : Serial.printf("Wakeup was not caused by deep sleep: %d\n",wakeup_reason); break;
  }
}

void setup(){
  Serial.begin(115200);
  delay(1000);

  ++bootCount;
  Serial.println("Boot number: " + String(bootCount));
  print_wakeup_reason();

  pinMode(WAKEUP_PIN, INPUT_PULLUP);
  pinMode(LED_BUILTIN, OUTPUT);

  uint64_t mask = 1ULL << WAKEUP_PIN;
  esp_deep_sleep_enable_gpio_wakeup(mask, ESP_GPIO_WAKEUP_GPIO_HIGH);

  digitalWrite(LED_BUILTIN, LOW);
  delay(100);
  digitalWrite(LED_BUILTIN, HIGH);

  delay(2000);  //Delay time depends on the serial port / Give the PC time to stabilize
  Serial.println("Going to sleep now");
  esp_deep_sleep_start();
}

void loop(){}
```

Se você abrir o monitor serial antes que o XIAO entre em sono profundo, poderá ver a mensagem exibida abaixo. Isso significa que o XIAO está **em repouso**. Você também pode visualizá-lo e ativá-lo pressionando o botão. Também é possível observar o estado do **LED L** para verificar se o dispositivo foi ativado. Após a ativação, ele começará a piscar.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/deepsleepmode_1.png" style={{width:800, height:'auto'}}/></div>

:::tip
Após entrar no modo de sono profundo, a porta do XIAO desaparecerá e você precisará ativá-lo para ver o número da porta novamente!
:::

:::caution
O XIAO ESP32-C5 oferece suporte à ativação por GPIO e por temporizador. Para evitar a perda dos recursos de depuração de hardware e o aumento da dificuldade de gravação do firmware durante o desenvolvimento de aplicações de baixo consumo, é altamente recomendável reservar os pinos JTAG (MTMS, MTDI, MTCK, MTDO) para uso dedicado e não utilizá-los como fontes de ativação do modo de sono profundo.
:::

## Uso da bateria

O XIAO ESP32-C5 pode usar uma bateria de lítio de 3,7 V como fonte de alimentação. Consulte o diagrama a seguir para saber como fazer a conexão.

<div align="center"><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/battery_wiring.png" alt="pir" width="800" height="auto"/></div>

:::caution
Durante a soldagem, tome cuidado para não causar curto-circuito entre os terminais positivo e negativo e danificar a bateria e o equipamento.
:::

**Instruções para o uso de baterias:**

1. Use baterias certificadas que atendam às especificações.
2. O XIAO pode ser conectado ao computador por um cabo de dados enquanto usa a bateria. O XIAO possui um chip de proteção de circuito integrado, garantindo a segurança.
3. Quando o XIAO ESP32-C5 é alimentado por uma bateria, o **LED C** acende. Você pode usá-lo para verificar se o gerenciamento de carregamento foi realizado.

:::note

**Limitação da alimentação por bateria da placa de expansão**

Quando o XIAO ESP32-C5 está conectado à [placa de expansão XIAO](https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html), alimentar apenas o conector JST da placa de expansão com uma bateria LiPo de 3,7 V **não fornece alimentação estável ao C5**.

Isso ocorre porque a saída regulada de 3,3 V da placa de expansão se conecta ao pino `3V3_OUT` do C5, que é um pino de saída de alimentação com proteção contra corrente reversa.
:::

### Verificar a tensão da bateria

O XIAO ESP32-C5 é equipado com o chip de carregamento de bateria SGM40567 e o chip de aquisição de tensão da bateria TPS22916CYFPR. Você pode habilitar **BAT_VOLT_PIN_EN** para ativar a função de aquisição de tensão da bateria e ler a tensão por meio de **BAT_VOLT_PIN**.

:::tip
No XIAO ESP32C5, o pino correspondente a BAT_VOLT_PIN é o GPIO6, e o pino correspondente a BAT_VOLT_PIN_EN é o GPIO26.
:::

```cpp
#include <Arduino.h>

void setup() {
  Serial.begin(115200);
  pinMode(BAT_VOLT_PIN, INPUT);         // Configure A0 as ADC input
  pinMode(BAT_VOLT_PIN_EN , OUTPUT);
  digitalWrite(BAT_VOLT_PIN_EN , HIGH);
}

void loop() {
  uint32_t Vbatt = 0;
  for(int i = 0; i < 16; i++) {
    Vbatt += analogReadMilliVolts(BAT_VOLT_PIN ); // Read and accumulate ADC voltage
  }
  float Vbattf = 2 * Vbatt / 16 / 1000.0;     // Adjust for 1:2 divider and convert to volts
  Serial.println(Vbattf, 3);                  // Output voltage to 3 decimal places
  delay(1000);                                // Wait for 1 second
}
```

- **`analogReadMilliVolts(BAT_Voltage_Read)`**

  - Essa função é usada para ler a tensão analógica atual do pino `BAT_VOLT_PIN` e retornar um valor de tensão calibrado em milivolts (mV).
  - Diferentemente da função convencional `analogRead()`, que fornece apenas um valor bruto do ADC, `analogReadMilliVolts()` aplica automaticamente os parâmetros de calibração de fábrica incorporados ao chip. Isso resulta em maior precisão e melhor linearidade na medição de tensão, além de eliminar a necessidade de conversão manual do valor do ADC em tensão.
  - Durante o processo de amostragem da tensão, são realizadas **16 amostragens repetidas** por meio de um laço `for`, e os resultados são acumulados. O objetivo das múltiplas amostragens é reduzir ruídos transitórios e erros discretos, melhorando assim a estabilidade da medição. Por fim, o valor acumulado é dividido pelo número de amostras (16) para obter um valor médio de tensão mais estável e confiável.

<div align="center"><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/battery_print_1.png" alt="pir" width="800" height="auto"/></div>

:::tip
De acordo com a folha de dados, a faixa efetiva de medição do ESP32-C5 abrange de 0 a 3300 mV. Por isso, o circuito integrado de aquisição de tensão da bateria do XIAO ESP32-C5 foi projetado com dois resistores de 100K para divisão de tensão, permitindo a leitura precisa dos valores.
:::

## Recursos

**Projeto de hardware**
- **📄[Folha de dados]** [Folha de dados do Espressif ESP32-C5](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/res/esp32-c5_datasheet_en.pdf )
- **📄[Esquemático]** [Esquemático do XIAO ESP32-C5](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/res/Seeed_Studio_XIAO_ESP32C5.pdf )
- **🗃️[Arquivos de projeto da PCB]** [Projeto KiCad do XIAO ESP32-C5](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/res/Seeed_Studio_XIAO_ESP32C5.zip )
- **🗃️[Bibliotecas de projeto da PCB]** 
  - [Footprints KiCad da série XIAO](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip)
  - [Símbolos esquemáticos KiCad da série XIAO](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip )
- **📄[Diagrama de pinagem]** [Folha de pinagem do XIAO ESP32-C5](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/res/XIAO_ESP32C5_Pinout.xlsx )

**Projeto mecânico**
- **📄[Modelo 3D]** [Modelo 3D do XIAO ESP32-C5](https://grabcad.com/library/seeed-studio-xiao-esp32-c5-1 )

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes formas de suporte e garantir que sua experiência com nossos produtos seja a melhor possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
