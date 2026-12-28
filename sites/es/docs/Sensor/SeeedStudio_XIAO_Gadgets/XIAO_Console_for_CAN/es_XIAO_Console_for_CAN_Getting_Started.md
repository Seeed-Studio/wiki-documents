---
description: Primeros pasos con XIAO Console for CAN
title: Primeros pasos con XIAO Console for CAN
keywords:
  - xiao console for can
  - esp32c5
  - arduino
  - can fd
  - pantalla táctil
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
url: https://wiki.seeedstudio.com/es/xiao_console_for_can_getting_started/
---


<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/XIAO-Console-for-CAN.jpg" style={{width:600, height:'auto'}}/></div>

<div className="get_one_now_container" style={{textAlign: 'center'}}>
  <a className="get_one_now_item" href="https://www.seeedstudio.com/XIAO-Console-for-CAN-p-7085.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color="#FFFFFF" size="4">Consigue uno ahora 🖱️</font></span></strong>
  </a>
</div>

## Descripción general

XIAO Console for CAN es una plataforma de desarrollo portátil basada en la red de área de controladores (CAN), diseñada para el control y la supervisión mediante CAN en robótica y automatización industrial. Basada en Seeed Studio XIAO ESP32-C5, cuenta con dos canales CAN FD configurables de forma independiente, una pantalla táctil de 2,8 pulgadas, una rueda de desplazamiento y botones físicos. Los dos canales permiten la comunicación con redes CAN independientes, mientras que la pantalla y los controles físicos proporcionan una interfaz local para ajustar los parámetros de funcionamiento y supervisar la información del dispositivo. Entre sus aplicaciones habituales se incluyen el control de brazos robóticos, la depuración de accionamientos de motores y la supervisión de equipos industriales.

## Características

- **Dos canales CAN FD**: Conecta dos redes CAN independientes y activa o desactiva la terminación de 120 Ω de cada canal.
- **Dos opciones de conector por canal**: Utiliza el conector GH para las señales CAN o el conector XT30 (2+2) para la alimentación y las señales CAN.
- **Pantalla táctil IPS de 2,8 pulgadas**: Muestra mediciones en tiempo real y selecciona controles mediante el panel táctil capacitivo.
- **Controles físicos**: Desplázate por los menús con la rueda, presiónala para seleccionar un elemento o utiliza los botones Enter y Back.
- **Expansión de periféricos**: Conecta sensores IIC y dispositivos UART mediante el conector de expansión o controla un periférico PWM mediante el puerto Grove.

## Especificaciones

| Elemento | Especificación |
| --- | --- |
| Producto | XIAO Console for CAN |
| Controlador principal | Seeed Studio XIAO ESP32-C5 |
| Pantalla | LCD IPS de 2,8 pulgadas, 240 × 320 píxeles, RGB565, controlador ST7789V, SPI |
| Panel táctil | Controlador táctil capacitivo GT911, IIC |
| Aislamiento | 	Entrada de alimentación XT30 aislada, canales CAN no aislados |
| CAN | Dos canales CAN FD, cada uno con un transceptor TCAN3403-Q1 y terminación de 120 Ω conmutable |
| Conectores CAN | Un conector GH de 2 pines y 1,25 mm y un conector XT30 (2+2) por canal |
| Controles | Rueda de desplazamiento con pulsador, Enter, Back, RST y Boot |
| Indicadores LED | Alimentación (verde), CAN FD1 y CAN FD2 (amarillos), error (rojo) |
| Expansión | Conector de 2 × 4 para UART e IIC, puerto Grove PWM |
| Alimentación | USB-C para programar el XIAO, XT30 para entrada de 24 – 48 V CC |

## Descripción general del hardware

### Parte frontal

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/Front.png" style={{width:800, height:'auto'}}/></div>

### Parte posterior

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/Back.png" style={{width:800, height:'auto'}}/></div>

## **Mapa de pines**

| Pin / señal de XIAO | Función | Pin del chip | Funciones alternativas | Descripción |
| :---------------: | :-------------: | :-------: | :-----------------: | :----------------------------------------------------------- |
| D0                | Grove PWM       | GPIO1     | RGB_PWM             | Salida PWM con búfer |
| D1                | Táctil          | GPIO0     | TP_INT              | Interrupción del GT911 |
| D2                | SPI             | GPIO25    | SPI_DC              | Selección de datos/comandos del ST7789V |
| D3                | SPI             | GPIO7     | SPI_CS              | Selección del chip ST7789V |
| D4                | IIC             | GPIO23    | SDA                 | Datos compartidos por el panel táctil, el expansor y el conector |
| D5                | IIC             | GPIO24    | SCL                 | Reloj compartido por el panel táctil, el expansor y el conector |
| D6                | UART            | GPIO11    | UART_TX             | Transmisión al conector de expansión |
| D7                | UART            | GPIO12    | UART_RX             | Recepción desde el conector de expansión |
| D8                | SPI             | GPIO8     | SPI_SCK             | Reloj de la pantalla LCD |
| D9                | Interrupción    | GPIO9     | PCA_INT             | Interrupción del PCA9535 |
| D10               | SPI             | GPIO10    | SPI_MOSI            | Datos de la pantalla LCD |
| MTDO              | CAN FD1         | GPIO5     | CAN FD1 TX          | Salida de transmisión CAN FD1 |
| MTDI              | CAN FD1         | GPIO3     | CAN FD1 RX          | Entrada de recepción CAN FD1 |
| MTMS              | CAN FD2         | GPIO2     | CAN FD2 TX          | Salida de transmisión CAN FD2 |
| MTCK              | CAN FD2         | GPIO4     | CAN FD2 RX          | Entrada de recepción CAN FD2 |
| P00               | LCD             |           | EP-RST              | Reinicio de la pantalla |
| P01               | Táctil          |           | TP-RST              | Reinicio del controlador táctil |
| P02               | Rueda de desplazamiento |   | CW                  | Giro en sentido horario |
| P03               | Rueda de desplazamiento |   | CCW                 | Giro en sentido antihorario |
| P04               | Rueda de desplazamiento |   | PUSH                | Pulsación de la rueda |
| P05               | LCD             |           | BLK                 | Control de retroiluminación |
| P06               | Botón           |           | KEY_ENTER           | Enter (activo en nivel bajo) |
| P07               | Botón           |           | KEY_BACK            | Back (activo en nivel bajo) |
| P10               | CAN FD1         |           | CAN FD1_STB         | Control del modo de espera del transceptor |
| P11               | CAN FD2         |           | CAN FD2_STB         | Control del modo de espera del transceptor |
| P12               | LED             |           | CAN FD1_LED         | Indicador amarillo de CAN FD1 (activo en nivel bajo) |
| P13               | LED             |           | CAN FD2_LED         | Indicador amarillo de CAN FD2 (activo en nivel bajo) |
| P14               | LED             |           | ERR_LED             | Indicador rojo de error (activo en nivel bajo) |
| BOOT              | Botón           | GPIO28    | BOOT                | Mantener pulsado durante el reinicio para entrar en modo de descarga |
| RST               | Sistema         | CHIP_EN   | EN                  | Reiniciar el ESP32-C5 |

:::note
Los pines etiquetados como **P00–P07** y **P10–P17** pertenecen al **expansor de E/S PCA9535**. Accede a ellos mediante IIC utilizando la dirección de 7 bits **`0x21`**. Por ejemplo, P00 es el bit 0 del puerto 0 y P10 es el bit 0 del puerto 1.

La consola utiliza D9 para la interrupción del expansor y los cuatro pines JTAG para CAN. Comprueba estas asignaciones antes de reutilizar un sketch escrito para un XIAO ESP32-C5 independiente.
:::

## Primeros pasos

### Hardware

1. Fuente de alimentación de 24 – 48 V CC × 1
2. XIAO Console for CAN × 1
3. Cable de datos USB-C × 1



<div className="table-center">
  <table align="center">
    <tr>
      <th>XIAO Console for CAN</th>
      <th>Adaptador CA/CC de 24 V y 15 A, 3 en 1 (incluye enchufes CN, US y EU)</th>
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
                  Consigue uno ahora 🖱️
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
                  Consigue uno ahora 🖱️
                </font>
              </span>
            </strong>
          </a>
        </div></td>
    </tr>
  </table>
</div>

### Software

1. Descarga e instala **Arduino IDE** para tu sistema operativo.

   <div class="download_arduino_container" style={{textAlign: 'center'}}>
     <a class="download_arduino_item" href="https://www.arduino.cc/en/software/"><strong><span><font color={'FFFFFF'} size={"4"}>Descargar Arduino IDE</font></span></strong></a>
   </div>

2. En **Boards Manager**, instala **esp32 by Espressif Systems** versión **3.3.5** o posterior.
3. Selecciona **Tools > Board > esp32 > XIAO_ESP32C5** y elige la consola en **Tools > Port**.

:::tip

Para obtener más información sobre el uso de XIAO ESP32-C5, consulta [Primeros pasos con Seeed Studio XIAO ESP32-C5](https://wiki.seeedstudio.com/es/xiao_esp32c5_getting_started/)

:::

### Conectar la fuente de alimentación

:::caution

- Apaga la fuente de alimentación antes de conectar o desconectar cables para evitar lesiones o daños en el equipo.
- Conecta **24 – 48 V CC** únicamente al puerto XT30 etiquetado como **Power**. Los puertos XT30 (2+2) son para dispositivos CAN.
- El expansor de E/S PCA9535 y la pantalla requieren alimentación externa de CC. USB-C por sí solo no puede alimentar estos componentes.
- **Paso directo de alimentación:** Ambos conectores XT30 (2+2) suministran la misma tensión que la entrada **Power**, sin regulación de tensión. Asegúrate de que todos los dispositivos conectados sean compatibles con la tensión de entrada para evitar daños en el equipo.

:::

**Diagrama de cableado**

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/Power.png" style={{width:800, height:'auto'}}/></div>

### Cargar una prueba de botones y pantalla

El sketch lee Enter, Back y la rueda a través del PCA9535, y BOOT directamente en GPIO28. Al pulsar RST se reinicia el sketch.

1. Crea un nuevo sketch en Arduino IDE y pega el código siguiente.
2. En **Library Manager**, instala **GFX Library for Arduino**.
3. Haz clic en **Upload**.

:::caution
Al cargar un sketch personalizado se sobrescribirá el firmware de fábrica.
El firmware de fábrica es propietario y no está disponible públicamente
para su descarga. Asegúrate de comprender esta limitación antes de
cargar un sketch.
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

- **Demostración**

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/gst_demo_1.gif" style={{width:800, height:'auto'}}/></div>


## Conectar un bus CAN

CAN clásico admite una carga útil máxima de 8 bytes, con una velocidad de bits nominal de hasta 1 Mbit/s. CAN FD amplía el protocolo para superar estas limitaciones: mantiene una fase de arbitraje compatible con CAN clásico, a la vez que permite cargas útiles mayores y velocidades de transmisión más rápidas en la fase de datos. La velocidad de bits alcanzable en la fase de datos de CAN FD depende del controlador, el transceptor, la precisión del reloj, la longitud del cable, el número de nodos y la topología de la red. Las velocidades típicas de la fase de datos son de 2 Mbit/s, 5 Mbit/s o superiores.

:::tip

Para obtener más información sobre la comunicación CAN y CAN FD, consulta [Uso de CAN FD en XIAO STM32C5](https://wiki.seeedstudio.com/es/xiao_stm32c5_canfd_usage/).

:::


La XIAO Console for CAN proporciona dos canales CAN FD independientes, cada uno equipado con un conector GH1.25 y un conector XT30 (2+2). El conector GH1.25 es adecuado para dispositivos que solo requieren comunicación CAN, mientras que el conector XT30 (2+2) admite tanto la alimentación como la comunicación CAN. Ambos canales CAN tienen resistencias de terminación de 120 Ω habilitadas de forma predeterminada.

Ambos canales CAN FD utilizan transceptores [TCAN3403DRBRQ1](https://files.seeedstudio.com/wiki/XIAO_STM32C5/res/tcan3403-q1.pdf). Antes de iniciar la comunicación, el pin STB correspondiente debe ponerse en nivel bajo mediante software para habilitar el funcionamiento normal.

- CAN FD1: TX y RX están asignados a MTDO (GPIO5) y MTDI (GPIO3) en la XIAO ESP32-C5, respectivamente.
- CAN FD2: TX y RX están asignados a MTMS (GPIO2) y MTCK (GPIO4) en la XIAO ESP32-C5, respectivamente.

Los pines STB de CAN FD1 y CAN FD2 están conectados a P10 y P11 del expansor de E/S PCA9535, respectivamente. Los dos LED de estado CAN están conectados a P12 y P13 y pueden controlarse mediante software para indicar la actividad de comunicación en cada canal.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/canfd.png" style={{width:800, height:'auto'}}/></div>
<br/>
El siguiente ejemplo muestra cómo conectar los dos canales CAN FD mediante sus conectores GH1.25, ajustar la velocidad de bits de CAN FD a través de la pantalla táctil y verificar la comunicación entre ambos canales.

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

- **Demostración**

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/gst_demo_2.gif" style={{width:800, height:'auto'}}/></div>
<br/>

## Firmware de fábrica

La XIAO Console for CAN viene con firmware propietario preinstalado, diseñado para su uso con el reBot Arm. Ni el archivo binario del firmware ni su código fuente están disponibles públicamente.
Este vídeo muestra cómo simular la compensación de gravedad en el reBot Arm utilizando el firmware de fábrica.

<div class="table-center">
<iframe width="800" height="600" src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/CAN_BUS.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

:::note

Este vídeo muestra solo una de las funciones disponibles en el firmware de fábrica y no abarca todas sus funcionalidades.

:::

## Preguntas frecuentes

1. **¿Por qué permanece apagada la pantalla cuando alimento la consola mediante USB-C?**

- USB-C por sí solo no alimenta la pantalla ni el expansor de E/S PCA9535. Conecta una fuente de alimentación de 24 – 48 V CC al puerto XT30 etiquetado como Power.

## Recursos

**Diseño de hardware**
- **📄[Hoja de datos]** [Hoja de datos de Espressif ESP32-C5](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/res/esp32-c5_datasheet_en.pdf)
- **📄[Esquema]** [Esquema de XIAO ESP32-C5](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/res/Seeed_Studio_XIAO_ESP32C5.pdf )
- **📄[Hoja de datos]** [TCAN3403DRBRQ1](https://files.seeedstudio.com/wiki/XIAO_STM32C5/res/tcan3403-q1.pdf)
- **📄[Hoja de datos]** [PCA9535](https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/res/pca9535.pdf)
- **📄[Hoja de datos]** [LCD IPS ZJY28008-DCT de 2,8 pulgadas](https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/res/ZJY28008-DCT_2.8-inch_IPS_LCD.pdf)
- **📄[Esquema]** [Esquema de XIAO Console for CAN](https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/res/XIAO_Console_for_CAN_V1.01.pdf)
- **📄[Referencia de la API]** [Controlador TWAI y ejemplos para ESP32-C5](https://docs.espressif.com/projects/esp-idf/en/stable/esp32c5/api-reference/peripherals/twai.html)
- **🗃️[Archivos de diseño de PCB]**
  - [Proyecto de XIAO Console for CAN](https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/res/XIAO_Console_for_CAN_V1.01_SCH&PCB_261203_01.zip)
- **🗃️[Bibliotecas de diseño de PCB]**
  - [Huellas de KiCad de XIAO Serie](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip)
  - [Símbolos esquemáticos de KiCad de XIAO Serie](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip)
- **Mecánica**
  - **📄[Modelo 3D]** [Modelo 3D de XIAO Console for CAN](https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/res/XIAO_Console_for_CAN.stp)

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diferentes tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
