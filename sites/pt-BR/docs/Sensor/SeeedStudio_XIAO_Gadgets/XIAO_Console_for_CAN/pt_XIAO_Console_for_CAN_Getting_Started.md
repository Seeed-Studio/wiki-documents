---
description: Primeiros passos com o XIAO Console for CAN
title: Primeiros passos com o XIAO Console for CAN
keywords:
  - xiao console for can
  - esp32c5
  - arduino
  - can fd
  - tela sensível ao toque
  - pca9535
image: https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/XIAO-Console-for-CAN.webp
sku: 100065298
sidebar_position: 1
slug: /xiao_console_for_can_getting_started
type: getting started
last_update:
  date: 12/17/2026
  author: Zeller
createdAt: '2026-12-15'
updatedAt: '2026-12-17'
url: https://wiki.seeedstudio.com/pt-br/xiao_console_for_can_getting_started/
---


<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/XIAO-Console-for-CAN.jpg" style={{width:600, height:'auto'}}/></div>

<div className="get_one_now_container" style={{textAlign: 'center'}}>
  <a className="get_one_now_item" href="https://www.seeedstudio.com/XIAO-Console-for-CAN-p-7085.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color="#FFFFFF" size="4">Adquira agora 🖱️</font></span></strong>
  </a>
</div>

## Visão geral

O XIAO Console for CAN é uma plataforma portátil de desenvolvimento baseada na rede de área de controladores (CAN), projetada para controle e monitoramento via CAN em robótica e automação industrial. Desenvolvido em torno do Seeed Studio XIAO ESP32-C5, ele conta com dois canais CAN FD configuráveis independentemente, uma tela sensível ao toque de 2,8 polegadas, uma roda de rolagem e botões físicos. Os dois canais permitem a comunicação com redes CAN separadas, enquanto a tela e os controles físicos fornecem uma interface local para ajustar parâmetros operacionais e monitorar o retorno dos dispositivos. Os casos de uso típicos incluem controle de braços robóticos, depuração de acionamentos de motores e monitoramento de equipamentos industriais.

## Recursos

- **Dois canais CAN FD**: Conecte-se a duas redes CAN independentes e ative ou desative a terminação de 120 Ω de cada canal.
- **Duas opções de conector por canal**: Use o conector GH para sinais CAN ou o conector XT30 (2+2) para alimentação e sinais CAN.
- **Tela IPS sensível ao toque de 2,8 polegadas**: Exiba medições em tempo real e selecione controles usando o painel de toque capacitivo.
- **Controles físicos**: Navegue pelos menus com a roda, pressione-a para selecionar um item ou use os botões Enter e Back.
- **Expansão de periféricos**: Conecte sensores IIC e dispositivos UART pelo conector de expansão ou acione um periférico PWM pela porta Grove.

## Especificações

| Item | Especificação |
| --- | --- |
| Produto | XIAO Console for CAN |
| Controlador principal | Seeed Studio XIAO ESP32-C5 |
| Tela | LCD IPS de 2,8 polegadas, 240 × 320 pixels, RGB565, controlador ST7789V, SPI |
| Painel de toque | Controlador de toque capacitivo GT911, IIC |
| Isolamento | 	Entrada de alimentação XT30 isolada, canais CAN não isolados |
| CAN | Dois canais CAN FD, cada um com um transceptor TCAN3403-Q1 e terminação de 120 Ω comutável |
| Conectores CAN | Um conector GH de 2 pinos e 1,25 mm e um conector XT30 (2+2) por canal |
| Controles | Roda de rolagem com botão de pressão, Enter, Back, RST e Boot |
| Indicadores LED | Alimentação (verde), CAN FD1 e CAN FD2 (amarelo), erro (vermelho) |
| Expansão | Conector 2 × 4 para UART e IIC, porta Grove PWM |
| Alimentação | USB-C para programar o XIAO, XT30 para entrada de 24 – 48 V CC |

## Visão geral do hardware

### Frente

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/Front.png" style={{width:800, height:'auto'}}/></div>

### Parte traseira

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/Back.png" style={{width:800, height:'auto'}}/></div>

## **Mapa de pinos**

| Pino / sinal do XIAO | Função        | Pino do chip  | Funções alternativas | Descrição                                                  |
| :---------------: | :-------------: | :-------: | :-----------------: | :----------------------------------------------------------- |
| D0                | Grove PWM       | GPIO1     | RGB_PWM             | Saída PWM com buffer                                          |
| D1                | Toque           | GPIO0     | TP_INT              | Interrupção do GT911                                              |
| D2                | SPI             | GPIO25    | SPI_DC              | Seleção de dados/comando do ST7789V                                  |
| D3                | SPI             | GPIO7     | SPI_CS              | Seleção do chip ST7789V                                          |
| D4                | IIC             | GPIO23    | SDA                 | Dados compartilhados pelo painel de toque, expansor e conector         |
| D5                | IIC             | GPIO24    | SCL                 | Clock compartilhado pelo painel de toque, expansor e conector        |
| D6                | UART            | GPIO11    | UART_TX             | Transmissão para o conector de expansão                             |
| D7                | UART            | GPIO12    | UART_RX             | Recepção do conector de expansão                            |
| D8                | SPI             | GPIO8     | SPI_SCK             | Clock do LCD                                                    |
| D9                | Interrupção       | GPIO9     | PCA_INT             | Interrupção do PCA9535                                            |
| D10               | SPI             | GPIO10    | SPI_MOSI            | Dados do LCD                                                     |
| MTDO              | CAN FD1         | GPIO5     | CAN FD1 TX          | Saída de transmissão CAN FD1                                      |
| MTDI              | CAN FD1         | GPIO3     | CAN FD1 RX          | Entrada de recepção CAN FD1                                        |
| MTMS              | CAN FD2         | GPIO2     | CAN FD2 TX          | Saída de transmissão CAN FD2                                      |
| MTCK              | CAN FD2         | GPIO4     | CAN FD2 RX          | Entrada de recepção CAN FD2                                        |
| P00               | LCD             |           | EP-RST              | Reinicialização da tela                                                |
| P01               | Toque           |           | TP-RST              | Reinicialização do controlador de toque                                       |
| P02               | Roda de rolagem    |           | CW                  | Rotação no sentido horário                                           |
| P03               | Roda de rolagem    |           | CCW                 | Rotação no sentido anti-horário                                    |
| P04               | Roda de rolagem    |           | PUSH                | Pressionamento da roda                                                  |
| P05               | LCD             |           | BLK                 | Controle da luz de fundo                                            |
| P06               | Botão          |           | KEY_ENTER           | Enter (ativo em nível baixo)                                           |
| P07               | Botão          |           | KEY_BACK            | Back (ativo em nível baixo)                                            |
| P10               | CAN FD1         |           | CAN FD1_STB         | Controle do modo de espera do transceptor                                  |
| P11               | CAN FD2         |           | CAN FD2_STB         | Controle do modo de espera do transceptor                                  |
| P12               | LED             |           | CAN FD1_LED         | Indicador amarelo CAN FD1 (ativo em nível baixo)                        |
| P13               | LED             |           | CAN FD2_LED         | Indicador amarelo CAN FD2 (ativo em nível baixo)                        |
| P14               | LED             |           | ERR_LED             | Indicador vermelho de erro (ativo em nível baixo)                             |
| BOOT              | Botão          | GPIO28    | BOOT                | Mantenha pressionado durante a reinicialização para entrar no modo de download                     |
| RST               | Sistema          | CHIP_EN   | EN                  | Reinicializa o ESP32-C5                                           |

:::note
Os pinos identificados como **P00–P07** e **P10–P17** pertencem ao **expansor de E/S PCA9535**. Acesse-os via IIC usando o endereço de 7 bits **`0x21`**. Por exemplo, P00 é o bit 0 da porta 0, e P10 é o bit 0 da porta 1.

O console usa D9 para a interrupção do expansor e os quatro pinos JTAG para CAN. Verifique essas atribuições antes de reutilizar um sketch escrito para um XIAO ESP32-C5 independente.
:::

## Primeiros passos

### Hardware

1. Fonte de alimentação de 24 – 48 V CC × 1
2. XIAO Console for CAN × 1
3. Cabo de dados USB-C × 1



<div className="table-center">
  <table align="center">
    <tr>
      <th>XIAO Console for CAN</th>
      <th>Adaptador CA/CC 24 V 15 A 3 em 1 (plugues CN, US e EU incluídos)</th>
    </tr>
    <tr>
      <td>
       <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/XIAO-Console-for-CAN.jpg" style={{width:400, height:'auto'}}/></div>
      </td>
      <td><div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/cdn-cgi/image/format=auto%2Cwidth=750%2Cquality=75/media/catalog/product/2/0/20260602-145932.jpg" style={{width:370, height:'auto'}}/></div></td>
    </tr>
    <tr>
      <td>
        <div className="get_one_now_container" style={{textAlign: 'center'}}>
          <a
            className="get_one_now_item"
            href="https://www.seeedstudio.com/XIAO-Console-for-CAN-p-7085.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            <strong>
              <span>
                <font color="#FFFFFF" size="4">
                  Adquira agora 🖱️
                </font>
              </span>
            </strong>
          </a>
        </div>
      </td>
      <td>                <div className="get_one_now_container" style={{textAlign: 'center'}}>
          <a
            className="get_one_now_item"
            href="https://www.seeedstudio.com/AC-DC-Power-Adapter-IEC-60320-C14-XT30-Female-24V-4-5A-1200mm-L190-W92-5-H36mm-p-6764.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            <strong>
              <span>
                <font color="#FFFFFF" size="4">
                  Adquira agora 🖱️
                </font>
              </span>
            </strong>
          </a>
        </div></td>
    </tr>
  </table>
</div>

### Software

1. Baixe e instale o **Arduino IDE** para seu sistema operacional.

   <div class="download_arduino_container" style={{textAlign: 'center'}}>
     <a class="download_arduino_item" href="https://www.arduino.cc/en/software/"><strong><span><font color={'FFFFFF'} size={"4"}>Baixar Arduino IDE</font></span></strong></a>
   </div>

2. Em **Boards Manager**, instale **esp32 by Espressif Systems** versão **3.3.5** ou posterior.
3. Selecione **Tools > Board > esp32 > XIAO_ESP32C5** e escolha o console em **Tools > Port**.

:::tip

Para obter mais informações sobre como usar o XIAO ESP32-C5, consulte [Primeiros passos com o Seeed Studio XIAO ESP32-C5](https://wiki.seeedstudio.com/pt-br/xiao_esp32c5_getting_started/)

:::

### Conecte a fonte de alimentação

:::caution

- Desligue a fonte de alimentação antes de conectar ou desconectar cabos para evitar ferimentos ou danos ao equipamento.
- Conecte **24 – 48 V CC** somente à porta XT30 identificada como **Power**. As portas XT30 (2+2) são destinadas a dispositivos CAN.
- O expansor de E/S PCA9535 e o display exigem alimentação CC externa. A conexão USB-C sozinha não consegue alimentar esses componentes.
- **Passagem de alimentação:** Ambos os conectores XT30 (2+2) fornecem a mesma tensão da entrada **Power**, sem regulação de tensão. Certifique-se de que todos os dispositivos conectados sejam compatíveis com a tensão de entrada para evitar danos ao equipamento.

:::

**Diagrama de ligação**

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/Power.png" style={{width:800, height:'auto'}}/></div>

### Carregue um teste dos botões e do display

O sketch lê Enter, Back e a roda por meio do PCA9535 e BOOT diretamente no GPIO28. Pressionar RST reinicia o sketch.

1. Crie um novo sketch no Arduino IDE e cole o código abaixo.
2. Em **Library Manager**, instale **GFX Library for Arduino**.
3. Clique em **Upload**.

:::caution
O carregamento de um sketch personalizado substituirá o firmware de fábrica.
O firmware de fábrica é proprietário e não está disponível publicamente
para download. Certifique-se de compreender essa limitação antes de
carregar um sketch.
:::

<details>

<summary>button_and_display_test.ino</summary>

```cpp
/**
 * @brief Test the display, buttons, and scroll wheel on the XIAO Console for CAN.
 *
 * After the display test, press a button or turn the wheel to see
 * the corresponding input change on the screen.
 */

// XIAO ESP32-C5 / Console for CAN V1.01. Serial monitor: 115200 baud.
// The LCD and PCA9535 require the console 3.3 V rail (TP4).
#include <Wire.h>
#include <Arduino_GFX_Library.h>

// SPI pins in constructor order: DC, CS, SCK, MOSI. The display has no MISO connection.
Arduino_ESP32SPI bus(D2,D3,D8,D10,-1);
// U12 controls reset (-1). Rotation 3 gives a 320 x 240 landscape view, 180 degrees from rotation 1.
Arduino_ST7789 lcd(&bus,-1,3,true,240,320);
// PCA9535 address straps A2:A1:A0 = 001. Wire expects the 7-bit address.
constexpr uint8_t U12=0x21; // R60, R63, R65 fitted
constexpr uint16_t paper=0xffff, ink=0x10e5, teal=0x03ef, pale=0xeefc;
struct Key {
  const char *label;
  uint8_t bit;
  // raw tracks the latest sample, down is debounced, and dirty requests a tile redraw.
  bool raw, down, dirty;
  // Last raw transition, press time, press count and highlight deadline. Times are in ms.
  uint32_t change, start, count, flash;
};
// Input indices are independent of screen positions. BOOT uses GPIO28 directly.
// Other bit numbers refer to U12 port 0. CW and CCW are independent active-low contacts.
Key keys[]={{"BOOT",28},{"ENTER",6},{"BACK",7},{"CCW",3},{"PUSH",4},{"CW",2}};
bool ready, spiStarted;
// -1 waits for initialization, 0-4 show solid colors, 5 shows the grid, 6 draws the UI, 7 tracks changes.
int stage=-1;
uint32_t nextStage, retry, report;
uint8_t port0;

bool regWrite(uint8_t reg,uint8_t val){
  Wire.beginTransmission(U12);
  Wire.write(reg);
  Wire.write(val);
  return Wire.endTransmission()==0;
}
// Select input register 0, then issue a repeated START to sample all five contacts together.
bool readKeys(){
  Wire.beginTransmission(U12);
  Wire.write(uint8_t(0));
  if(Wire.endTransmission(false) || Wire.requestFrom(U12,size_t(1))!=1) return false;
  port0=Wire.read();
  return true;
}
bool initPanel(){
  // P00 LCD reset, P05 backlight. Leave touch reset and all contacts as inputs.
  // Preload output register 2 before enabling outputs in register 6 (0 = output).
  // 0xDE holds P00 low for reset and P05 low to keep the backlight off.
  if(!readKeys() || !regWrite(2,0xde) || !regWrite(6,0xde)) return false;
  delay(20);
  // Release LCD reset after 20 ms and allow 130 ms for the controller to start.
  if(!regWrite(2,0xdf)) return false;
  delay(130);
  if(!spiStarted) {
    if(!lcd.begin(20000000)) return false;
    spiStarted=true;
  } else {
    // LCD lost power while USB kept the MCU running.
    if(!lcd.begin(20000000)) return false;
  }
  lcd.fillScreen(paper);
  // Turn on the backlight only after clearing the display.
  if(!regWrite(2,0xff)) return false;
  stage=0;
  nextStage=millis();
  Serial.println("U12 OK. LCD test: RED GREEN BLUE BLACK WHITE GRID");
  return true;
}
void label(int x,int y,const char *s,uint16_t color,int size=2){
  lcd.setTextColor(color);
  lcd.setTextSize(size);
  lcd.setCursor(x,y);
  lcd.print(s);
}
// Redraw one tile at a time to limit SPI traffic between input samples.
void tile(int i){
  Key &k=keys[i];
  // Physical order: wheel, ENTER, BACK, hardware reset, BOOT.
  // Keep key indices stable for debounce and the ENTER shortcut.
  const int columns[]={264,102,156};
  bool wheel=i>=3;
  int x=wheel?8:columns[i], y=wheel?72+40*(i-3):72;
  int w=wheel?88:48, h=wheel?36:116;
  bool lit=k.down || (k.flash && int32_t(k.flash-millis())>0);
  lcd.fillRoundRect(x,y,w,h,7,lit?teal:pale);
  uint16_t fg=lit?paper:ink;
  char n[12];
  snprintf(n,sizeof(n),"%lu",k.count);
  int len=strlen(n);
  if(wheel){
    label(x+6,y+14,k.label,fg,1);
    int size=len<=3?2:1;
    if(len>7) snprintf(n,sizeof(n),"999999+");
    label(x+w-6-6*size*strlen(n),y+(size==2?10:14),n,lit?paper:teal,size);
  } else {
    int size=len<=3?2:1;
    if(len>7) snprintf(n,sizeof(n),"999999+");
    label(x+24-3*size*strlen(n),y+37,n,lit?paper:teal,size);
    label(x+24-3*strlen(k.down?"DOWN":"UP"),y+83,k.down?"DOWN":"UP",fg,1);
  }
  k.dirty=false;
}
// Show red, green, blue, black and white for 650 ms each, then the grid for 1.2 s.
void drawStage(){
  const uint16_t colors[]={0xf800,0x07e0,0x001f,0,paper};
  if(stage<5) lcd.fillScreen(colors[stage]);
  else if(stage==5){
    // Check edge clipping with the border and aspect ratio with the circle.
    for(int x=0;x<320;x+=20) lcd.drawFastVLine(x,0,240,0xbdf7);
    for(int y=0;y<240;y+=20) lcd.drawFastHLine(0,y,320,0xbdf7);
    lcd.drawRect(0,0,320,240,ink);
    lcd.drawCircle(160,120,80,teal);
  } else {
    lcd.fillScreen(paper);
    label(8,12,"INPUT TEST",ink);
    label(252,16,"XIAO / CAN",teal,1);
    lcd.drawFastHLine(8,39,304,0xbdf7);
    const char *heads[]={"WHEEL","ENTER","BACK","RST","BOOT"};
    const int centers[]={52,126,180,234,288};
    for(int i=0;i<5;i++) label(centers[i]-3*strlen(heads[i]),54,heads[i],ink,1);
    // EN resets the MCU directly. It has no readable press counter.
    lcd.fillRoundRect(210,72,48,116,7,0xef7d);
    label(228,113,"EN",ink,1);
    label(219,155,"RESET",ink,1);
    lcd.drawFastHLine(8,204,304,0xbdf7);
    label(8,218,"Hold ENTER 2s to repeat LCD test",ink,1);
    for(int i=0;i<6;i++) tile(i);
  }
  nextStage=millis()+(stage==5?1200:650);
  stage++;
}
void sample(int i,bool active,uint32_t now){
  Key &k=keys[i];
  // Restart the debounce timer on every raw transition.
  if(k.raw!=active){ k.raw=active; k.change=now; }
  // Allow 4 ms for short wheel pulses and 12 ms for push buttons, including wheel press.
  if(k.down!=active && now-k.change>=(i==3||i==5?4U:12U)){
    k.dirty=true;
    k.down=active;
    if(active){
      k.start=now;
      // Keep short taps visible for 130 ms. Count only the transition into the pressed state.
      k.flash=now+130;
      Serial.printf("%s DOWN #%lu\n",k.label,++k.count);
    } else Serial.printf("%s UP %lu ms\n",k.label,now-k.start);
  }
  if(k.flash && int32_t(now-k.flash)>=0){ k.flash=0; k.dirty=true; }
}
void setup(){
  Serial.begin(115200);
  pinMode(28,INPUT_PULLUP);
  // XIAO ESP32-C5: D4 = GPIO23 (SDA), D5 = GPIO24 (SCL). Use 100 kHz IIC.
  Wire.begin(SDA,SCL,100000);
  Wire.setTimeOut(20);
}
void loop(){
  uint32_t now=millis();
  // Poll BOOT even when the console rail is off or U12 is unavailable.
  sample(0,!digitalRead(28),now);
  // Retry initialization once per second. A lost connection gets a first retry after 500 ms.
  if(!ready){
    if(int32_t(now-retry)>=0){
      ready=initPanel();
      if(!ready) Serial.println("Check U12 0x21 / TP4 3V3 / LCD init");
      retry=millis()+1000;
    }
    delay(1);
    return;
  }
  if(!readKeys()){
    Serial.println("Lost U12");
    ready=false;
    retry=now+500;
    return;
  }
  for(int i=1;i<6;i++) sample(i,!bitRead(port0,keys[i].bit),now);
  // Holding ENTER for 2 s on the input page replays the LCD test once per press.
  // Keep all counters intact and rearm the shortcut on release.
  static bool repeated=false;
  if(!keys[1].down) repeated=false;
  if(stage==7 && keys[1].down && !repeated && now-keys[1].start>=2000){
    repeated=true;
    stage=0;
    nextStage=now;
  }
  if(stage<7){
    if(int32_t(now-nextStage)>=0) drawStage();
  } else {
    for(int i=0;i<6;i++) if(keys[i].dirty){ tile(i); break; }
  }
  if(now-report>=2000){
    Serial.printf("U12 OK P0=%02X\n",port0);
    report=now;
  }
  delay(1);
}
```

</details>

- **Demonstração**

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/gst_demo_1.gif" style={{width:800, height:'auto'}}/></div>


## Conecte um barramento CAN

O CAN clássico suporta uma carga útil máxima de 8 bytes, com uma taxa de bits nominal de até 1 Mbit/s. O CAN FD amplia o protocolo para superar essas limitações: ele mantém uma fase de arbitragem compatível com o CAN clássico, ao mesmo tempo que permite cargas úteis maiores e velocidades de transmissão mais altas na fase de dados. A taxa de bits alcançável na fase de dados do CAN FD depende do controlador, do transceptor, da precisão do clock, do comprimento do cabo, do número de nós e da topologia da rede. As taxas típicas da fase de dados são 2 Mbit/s, 5 Mbit/s ou mais.

:::tip

Para obter mais informações sobre a comunicação CAN e CAN FD, consulte [Uso do CAN FD no XIAO STM32C5](https://wiki.seeedstudio.com/pt-br/xiao_stm32c5_canfd_usage/).

:::


O XIAO Console for CAN oferece dois canais CAN FD independentes, cada um equipado com um conector GH1.25 e um conector XT30 (2+2). O conector GH1.25 é adequado para dispositivos que exigem apenas comunicação CAN, enquanto o conector XT30 (2+2) oferece alimentação e comunicação CAN. Ambos os canais CAN têm resistores de terminação de 120 Ω habilitados por padrão.

Ambos os canais CAN FD usam transceptores [TCAN3403DRBRQ1](https://files.seeedstudio.com/wiki/XIAO_STM32C5/res/tcan3403-q1.pdf). Antes da comunicação, o pino STB correspondente deve ser colocado em nível baixo por software para habilitar a operação normal.

- CAN FD1: TX e RX são mapeados para MTDO (GPIO5) e MTDI (GPIO3) no XIAO ESP32-C5, respectivamente.
- CAN FD2: TX e RX são mapeados para MTMS (GPIO2) e MTCK (GPIO4) no XIAO ESP32-C5, respectivamente.

Os pinos STB de CAN FD1 e CAN FD2 estão conectados a P10 e P11 do expansor de E/S PCA9535, respectivamente. Os dois LEDs de status CAN estão conectados a P12 e P13 e podem ser controlados por software para indicar a atividade de comunicação em cada canal.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/canfd.png" style={{width:800, height:'auto'}}/></div>
<br/>
O exemplo a seguir demonstra como conectar os dois canais CAN FD usando seus conectores GH1.25, ajustar a taxa de bits CAN FD pela tela sensível ao toque e verificar a comunicação entre os dois canais.

<details>

<summary>canfd_bus.ino</summary>

```cpp
/**
 * @brief Send CAN FD frames from CAN FD1 to CAN FD2 and monitor frame loss.
 *
 * Tap the screen or press the wheel to change the data bit rate.
 * Press Enter to change the frame rate or Back to reset the statistics.
 */

// XIAO Console for CAN V1.01 | Arduino-ESP32 3.3.11 | GFX Library for Arduino
// Dedicated two-node bench bus only: GH H1-H2, L1-L2, both 120 ohm switches ON.
// External DC at the Power port. Disconnect other nodes. Starts transmitting on boot.
// Tap anywhere or press the wheel: data bitrate. Enter: frame rate. Back: reset stats.
#include <Arduino.h>
#include <Wire.h>
#include <Arduino_GFX_Library.h>
#include "esp_twai.h"
#include "esp_twai_onchip.h"

Arduino_ESP32SPI spi(D2, D3, D8, D10, -1);
Arduino_ST7789 lcd(&spi, -1, 3, true, 240, 320);
constexpr uint8_t IO = 0x21;
constexpr uint32_t ID = 0x123, NOMINAL = 500000;
constexpr uint8_t speeds[] = {2, 1, 4};  // Mbit/s, BRS
constexpr uint16_t rates[] = {100, 200, 10, 50};
constexpr uint16_t WHITE_ = 0xffff, AQUA = 0x37df, GREEN_ = 0x57d3, RED_ = 0xfb68;
uint8_t touchAddr;


bool putReg(uint8_t reg, uint8_t val) {
  Wire.beginTransmission(IO);
  Wire.write(reg);
  Wire.write(val);
  return Wire.endTransmission() == 0;
}

int readByteAt(uint8_t dev, uint16_t reg) {
  Wire.beginTransmission(dev);
  if (dev != IO) Wire.write(uint8_t(reg >> 8));
  Wire.write(uint8_t(reg));
  if (Wire.endTransmission(false) || Wire.requestFrom(dev, size_t(1)) != 1) return -1;
  return Wire.read();
}

bool initPanel() {
  // PCA9535 P00 LCD reset, P01 GT911 reset, P05 backlight.
  // Keep both transceivers in standby until the controllers are ready.
  if (!putReg(3, 0xff) || !putReg(7, 0xfc) ||
      !putReg(2, 0xdc) || !putReg(6, 0xdc)) return false;
  pinMode(D1, OUTPUT);
  digitalWrite(D1, LOW);  // select GT911 address 0x5D
  delay(25);
  if (!putReg(2, 0xdf)) return false;
  delay(60);
  pinMode(D1, INPUT);
  delay(90);
  touchAddr = 0;
  for (uint8_t a : {0x5D, 0x14}) {
    if (readByteAt(a, 0x8140) > 0) { touchAddr = a; break; }
  }
  if (!lcd.begin(20000000)) return false;
  lcd.fillScreen(0);
  lcd.setTextWrap(false);
  return putReg(2, 0xff);
}

bool tap() {
  static bool down = false;
  if (!touchAddr) return false;
  int status = readByteAt(touchAddr, 0x814e);
  if (status < 0 || !(status & 0x80)) return false;
  Wire.beginTransmission(touchAddr);
  Wire.write(uint8_t(0x81)); Wire.write(uint8_t(0x4e)); Wire.write(uint8_t(0));
  if (Wire.endTransmission()) return false;
  bool pressed = (status & 15) != 0;
  bool edge = pressed && !down;
  down = pressed;
  return edge;
}

// All driver buffers live until TX completion. Only one frame is outstanding.
twai_node_handle_t txNode, rxNode;
twai_frame_t frame = {};
uint8_t payload[4];
portMUX_TYPE mux = portMUX_INITIALIZER_UNLOCKED;
volatile uint32_t rxSeq;
volatile bool txDone, txAck;
volatile uint8_t requestedSpeed, requestedRate;
volatile uint32_t revision;
struct Sample {
  uint32_t sent, ack, received, lastTx, lastRx;
  uint16_t txFps, rxFps;
  uint8_t speed, rate;
  bool fault;
};
Sample snapshot;

bool IRAM_ATTR onTx(twai_node_handle_t, const twai_tx_done_event_data_t *evt, void *) {
  portENTER_CRITICAL_ISR(&mux);
  txAck = evt->is_tx_success;
  txDone = true;
  portEXIT_CRITICAL_ISR(&mux);
  return false;
}

bool IRAM_ATTR onRx(twai_node_handle_t node, const twai_rx_done_event_data_t *, void *) {
  uint8_t buf[64];
  twai_frame_t in = {};
  in.buffer = buf;
  in.buffer_len = sizeof(buf);
  if (twai_node_receive_from_isr(node, &in) == ESP_OK && in.header.id == ID &&
      !in.header.ide && in.header.fdf && in.header.brs && in.header.dlc == 4) {
    uint32_t value = (uint32_t(buf[0]) << 24) | (uint32_t(buf[1]) << 16) |
                     (uint32_t(buf[2]) << 8) | buf[3];
    portENTER_CRITICAL_ISR(&mux);
    rxSeq = value;
    portEXIT_CRITICAL_ISR(&mux);
  }
  return false;
}

bool openNode(bool sender, uint8_t mbps) {
  twai_onchip_node_config_t cfg = {};
  cfg.io_cfg.tx = sender ? GPIO_NUM_5 : GPIO_NUM_2;
  cfg.io_cfg.rx = sender ? GPIO_NUM_3 : GPIO_NUM_4;
  cfg.io_cfg.quanta_clk_out = cfg.io_cfg.bus_off_indicator = GPIO_NUM_NC;
  cfg.bit_timing.bitrate = NOMINAL;
  cfg.data_timing.bitrate = mbps * 1000000UL;
  cfg.fail_retry_cnt = 0;
  cfg.tx_queue_depth = 4;
  twai_node_handle_t &node = sender ? txNode : rxNode;
  twai_event_callbacks_t cb = {};
  if (sender) cb.on_tx_done = onTx;
  else cb.on_rx_done = onRx;
  esp_err_t e = twai_new_node_onchip(&cfg, &node);
  if (e == ESP_OK) e = twai_node_register_event_callbacks(node, &cb, nullptr);
  if (e == ESP_OK) e = twai_node_enable(node);
  if (e != ESP_OK) Serial.printf("CAN%d: %s\n", sender ? 1 : 2, esp_err_to_name(e));
  return e == ESP_OK;
}

bool closeNode(twai_node_handle_t &node) {
  if (!node) return true;
  twai_node_disable(node);
  if (twai_node_delete(node) != ESP_OK) return false;
  node = nullptr;
  return true;
}

void canTask(void *) {
  frame.header.id = ID;
  frame.header.fdf = 1;
  frame.header.brs = 1;
  frame.header.dlc = 4;
  frame.buffer = payload;
  frame.buffer_len = sizeof(payload);
  uint32_t seq = 0, active = UINT32_MAX, start = 0, prevAck = 0, prevRx = 0;
  bool restart = true;
  Sample s = {};
  TickType_t next = xTaskGetTickCount();
  for (;;) {
    portENTER_CRITICAL(&mux);
    uint32_t rev = revision;
    uint8_t speed = requestedSpeed, rate = requestedRate;
    portEXIT_CRITICAL(&mux);
    if (active != rev) {
      restart |= speed != s.speed;
      active = rev;
      s = {};
      s.speed = speed;
      s.rate = rate;
      prevAck = prevRx = 0;
      start = millis();
      next = xTaskGetTickCount();
    }
    if (restart) {
      bool ready = closeNode(txNode) && closeNode(rxNode) &&
                   openNode(false, speeds[speed]) && openNode(true, speeds[speed]);
      s.fault = !ready;
      if (!ready) {
        portENTER_CRITICAL(&mux);
        snapshot = s;
        portEXIT_CRITICAL(&mux);
        delay(500);
        continue;
      }
      restart = false;
      next = xTaskGetTickCount();
    }

    ++seq;
    for (int i = 0; i < 4; ++i) payload[i] = seq >> (24 - 8*i);
    portENTER_CRITICAL(&mux);
    txDone = txAck = false;
    rxSeq = seq - 1;
    portEXIT_CRITICAL(&mux);
    ++s.sent;
    s.lastTx = seq;
    bool queued = twai_node_transmit(txNode, &frame, 0) == ESP_OK;
    bool matched = false, ack = false, done = false;
    uint32_t begin = millis();
    while (queued) {
      delay(1);
      portENTER_CRITICAL(&mux);
      matched = rxSeq == seq;
      ack = txAck;
      done = txDone;
      portEXIT_CRITICAL(&mux);
      if ((done && (matched || !ack)) || millis() - begin >= 4) break;
    }
    if (ack) ++s.ack;
    if (matched) { ++s.received; s.lastRx = seq; }
    // Tear down before reusing the TX buffer if the driver did not finish.
    restart = !queued || !done;
    s.fault = !ack;
    uint32_t elapsed = millis() - start;
    if (elapsed >= 1000) {
      s.txFps = ((s.ack - prevAck) * 1000UL + elapsed/2) / elapsed;
      s.rxFps = ((s.received - prevRx) * 1000UL + elapsed/2) / elapsed;
      prevAck = s.ack; prevRx = s.received; start += elapsed;
    }
    portENTER_CRITICAL(&mux);
    snapshot = s;
    portEXIT_CRITICAL(&mux);
    TickType_t period = pdMS_TO_TICKS(1000 / rates[rate]);
    if (xTaskGetTickCount() - next >= period) next = xTaskGetTickCount();
    vTaskDelayUntil(&next, period);
  }
}

// Fixed-width fields keep the live dashboard steady without clearing the LCD.
void label(int x, int y, int scale, uint16_t color, const char *text) {
  lcd.setTextSize(scale);
  lcd.setTextColor(color, 0);
  lcd.setCursor(x, y);
  lcd.print(text);
}

void drawDashboard() {
  Sample s;
  portENTER_CRITICAL(&mux);
  s = snapshot;
  portEXIT_CRITICAL(&mux);
  char str[48];
  snprintf(str, sizeof(str), "500K / %uM", speeds[s.speed]);
  label(8, 5, 4, AQUA, str);
  label(242, 12, 2, WHITE_, touchAddr ? " TAP " : "WHEEL");
  lcd.drawFastHLine(8, 41, 304, 0x2945);
  for (int i = 0; i < 2; ++i) {
    int y = 51 + i * 40;
    uint16_t c = i ? GREEN_ : AQUA;
    label(8, y + 4, 3, c, i ? "RX2" : "TX1");
    uint32_t v = i ? s.lastRx : s.lastTx;
    if (i ? s.received != 0 : s.sent != 0)
      snprintf(str, sizeof(str), "%02X %02X %02X %02X", unsigned(v >> 24),
               unsigned(v >> 16 & 255), unsigned(v >> 8 & 255), unsigned(v & 255));
    else strcpy(str, "-- -- -- --");
    label(74, y, 3, WHITE_, str);
  }
  lcd.drawFastHLine(8, 123, 304, 0x2945);
  label(8, 131, 2, AQUA, "TX/s");
  label(99, 131, 2, GREEN_, "RX/s");
  label(194, 131, 2, WHITE_, "LOSS");
  snprintf(str, sizeof(str), "%3u", s.txFps);
  label(6, 153, 4, WHITE_, str);
  snprintf(str, sizeof(str), "%3u", s.rxFps);
  label(98, 153, 4, WHITE_, str);
  float loss = s.sent ? 100.0f * (s.sent - s.received) / s.sent : 0;
  snprintf(str, sizeof(str), "%5.1f%%", loss);
  label(194, 157, 3, loss > 0 ? RED_ : GREEN_, str);
  snprintf(str, sizeof(str), "ENTER %3u/s", rates[s.rate]);
  label(8, 207, 2, WHITE_, str);
  label(170, 207, 2, s.fault ? RED_ : GREEN_,
        s.fault ? "CHECK BUS  " : (s.sent ? "CAN FD OK  " : "STARTING   "));
  static uint32_t lastLog;
  if (millis() - lastLog >= 1000) {
    lastLog = millis();
    Serial.printf("500k/%uM target=%u/s attempts=%lu ACK=%lu RX=%lu TX=%u/s RX=%u/s loss=%.2f%%\n",
                  speeds[s.speed], rates[s.rate], s.sent, s.ack, s.received,
                  s.txFps, s.rxFps, loss);
  }
}

void setup() {
  Serial.begin(115200);
  Wire.begin(23, 24, 400000);
  while (!initPanel()) {
    Serial.println("Check external DC power and PCA9535 at 0x21");
    delay(1000);
  }
  // Pull P10 and P11 low for normal transceiver operation.
  if (!putReg(3, 0xfc) ||
      xTaskCreate(canTask, "canfd", 5120, nullptr, 3, nullptr) != pdPASS) {
    label(8, 90, 3, RED_, "CAN START ERROR");
    while (true) delay(1000);
  }
}

void loop() {
  static uint32_t lastChange, lastDraw;
  static uint8_t previous;
  int port = readByteAt(IO, 0);
  uint8_t keys = port < 0 ? 0 : (~port & 0xd0);
  uint8_t edge = keys & ~previous;
  previous = keys;
  bool touched = tap();
  if ((touched || edge) && millis() - lastChange >= 240) {
    lastChange = millis();
    portENTER_CRITICAL(&mux);
    if (touched || (edge & 0x10)) requestedSpeed = (requestedSpeed + 1) % 3;
    else if (edge & 0x40) requestedRate = (requestedRate + 1) % 4;
    // Back clears the current measurement window without changing settings.
    ++revision;
    portEXIT_CRITICAL(&mux);
  }
  if (millis() - lastDraw >= 150) {
    lastDraw = millis();
    drawDashboard();
  }
  delay(10);
}
```

</details>

- **Demonstração**

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/gst_demo_2.gif" style={{width:800, height:'auto'}}/></div>
<br/>

## Firmware de fábrica

O XIAO Console for CAN vem com firmware proprietário pré-instalado, projetado para uso com o reBot Arm. Nem o binário do firmware nem seu código-fonte estão disponíveis publicamente.
Este vídeo demonstra como simular a compensação de gravidade no reBot Arm usando o firmware de fábrica.

<div class="table-center">
<iframe width="800" height="600" src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/CAN_BUS.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

:::note

Este vídeo demonstra apenas um dos recursos disponíveis no firmware de fábrica e não aborda todas as suas funcionalidades.

:::

## Perguntas frequentes

1. **Por que a tela permanece desligada quando alimento o console via USB-C?**

- A conexão USB-C, por si só, não alimenta a tela nem o expansor de E/S PCA9535. Conecte uma fonte de alimentação de 24 a 48 V CC à porta XT30 identificada como Power.

## Recursos

**Projeto de hardware**
- **📄[Folha de dados]** [Folha de dados do Espressif ESP32-C5](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/res/esp32-c5_datasheet_en.pdf)
- **📄[Esquemático]** [Esquemático do XIAO ESP32-C5](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/res/Seeed_Studio_XIAO_ESP32C5.pdf )
- **📄[Folha de dados]** [TCAN3403DRBRQ1](https://files.seeedstudio.com/wiki/XIAO_STM32C5/res/tcan3403-q1.pdf)
- **📄[Folha de dados]** [PCA9535](https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/res/pca9535.pdf)
- **📄[Folha de dados]** [LCD IPS de 2,8 polegadas ZJY28008-DCT](https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/res/ZJY28008-DCT_2.8-inch_IPS_LCD.pdf)
- **📄[Esquemático]** [Esquemático do XIAO Console for CAN](https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/res/XIAO_Console_for_CAN_V1.01.pdf)
- **📄[Referência da API]** [Driver TWAI do ESP32-C5 e exemplos](https://docs.espressif.com/projects/esp-idf/en/stable/esp32c5/api-reference/peripherals/twai.html)
- **🗃️[Arquivos de projeto da PCB]**
  - [Projeto do XIAO Console for CAN](https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/res/XIAO_Console_for_CAN_V1.01_SCH&PCB_261203_01.zip)
- **🗃️[Bibliotecas de projeto da PCB]**
  - [Footprints KiCad da série XIAO](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip)
  - [Símbolos esquemáticos KiCad da série XIAO](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip)
- **Mecânica**
  - **📄[Modelo 3D]** [Modelo 3D do XIAO Console for CAN](https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/res/XIAO_Console_for_CAN.stp)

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
