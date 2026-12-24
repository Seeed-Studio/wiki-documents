---
description: Experimentos de hardware para XIAO Console for CAN
title: Experimentos de hardware
keywords:
  - xiao console for can
  - esp32c5
  - can fd
  - servo
  - damiao dm4310
  - uart
  - iic
  - Wi-Fi de 5 GHz
image: https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/XIAO-Console-for-CAN.webp
slug: /xiao_console_for_can_hardware_experiments
sku: 100065298
sidebar_position: 2
last_update:
  date: 12/17/2026
  author: Zeller
createdAt: '2026-12-16'
updatedAt: '2026-12-16'
url: https://wiki.seeedstudio.com/es/xiao_console_for_can_hardware_experiments/
---


<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/XIAO-Console-for-CAN.jpg" style={{width:600, height:'auto'}}/></div>

<div className="get_one_now_container" style={{textAlign: 'center'}}>
  <a className="get_one_now_item" href="https://www.seeedstudio.com/XIAO-Console-for-CAN-p-7085.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color="#FFFFFF" size="4">Consigue uno ahora 🖱️</font></span></strong>
  </a>
</div>

## Descripción general

La **XIAO Console for CAN** ofrece una amplia gama de funciones integradas e interfaces para periféricos destinadas al control de motores, la comunicación entre dispositivos y la visualización de datos. La pantalla táctil de 2,8 pulgadas, la rueda de desplazamiento y los botones permiten el control local, mientras que la conexión Wi-Fi de doble banda permite el funcionamiento inalámbrico. Dos **canales CAN FD configurables de forma independiente**, un puerto Grove PWM y las interfaces UART e IIC conectan la consola a motores, sensores y pantallas.

Los siguientes cinco experimentos abarcan el posicionamiento de un servo mediante PWM, el intercambio de mensajes por UART, las lecturas del sensor de gas SGP30 mediante IIC y el control de velocidad del DM4310 mediante CAN. El último experimento amplía el ejemplo del motor CAN con una interfaz web a través de Wi-Fi de 5 GHz.

:::tip
1. Conecta una fuente de alimentación de **24 – 48 V CC** al puerto **Power**.
2. USB-C solo alimenta el XIAO ESP32-C5 y permite flashear el firmware. No puede alimentar la pantalla ni el expansor de E/S PCA9535.
:::

Los cinco sketches utilizan **GFX Library for Arduino**. Para instalarla una sola vez, haz clic en **Library Manager** en la barra lateral del IDE de Arduino, busca **GFX Library for Arduino** y haz clic en **Install**.

## Controlar un servo mediante PWM

La modulación por ancho de pulso (PWM) es una técnica para generar un tren de pulsos de ancho variable en un pin GPIO digital. El pin cambia rápidamente entre niveles alto y bajo a una frecuencia fija. Al variar el ciclo de trabajo (el porcentaje de cada ciclo durante el cual la señal permanece en nivel alto), PWM cambia la tensión media de salida. Para los periféricos que responden a este valor medio, el efecto equivale a variar una señal analógica. PWM se utiliza ampliamente para controlar con precisión el ángulo de los servos y regular suavemente la intensidad de los LED.

En este experimento, la XIAO Console for CAN emite una señal PWM de 50 Hz a través del puerto Grove, enviando un pulso cada 20 ms. Al arrastrar el control deslizante de la pantalla táctil, cambia el ancho del pulso para ajustar el ángulo del servo de 0° a 180°.

<div className="table-center">
  <table align="center">
    <tr>
      <th style={{width:'33%'}}>XIAO Console for CAN</th>
      <th style={{width:'33%'}}>Adaptador CA/CC de 24 V y 15 A, 3 en 1 (incluye enchufes CN, US y EU)</th>
      <th style={{width:'33%'}}>Grove - Servo</th>
    </tr>
    <tr>
      <td style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/XIAO-Console-for-CAN.jpg" alt="XIAO Console for CAN" style={{width:400, maxWidth:'100%', height:'auto'}} /></td>
      <td style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/cdn-cgi/image/format=auto%2Cwidth=750%2Cquality=75/media/catalog/product/2/0/20260602-145932.jpg" alt="AC/DC Adapter 24V 15A 3-in-1(CN, US, EU Plugs Included)" style={{width:400, maxWidth:'100%', height:'auto'}} /></td>
      <td style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comseeedimg2016-06rjmxymiq9lqxkkxxwg6udxfm.jpg" alt="Grove - Servo" style={{width:400, maxWidth:'100%', height:'auto'}} /></td>
    </tr>
    <tr>
      <td><div className="get_one_now_container" style={{textAlign:'center'}}>
        <a className="get_one_now_item" href="https://www.seeedstudio.com/XIAO-Console-for-CAN-p-7085.html" target="_blank" rel="noopener noreferrer">
          <strong style={{color:'#FFFFFF'}}>Consigue uno ahora 🖱️</strong>
        </a>
      </div></td>
      <td><div className="get_one_now_container" style={{textAlign:'center'}}>
        <a className="get_one_now_item" href="https://www.seeedstudio.com/AC-DC-Power-Adapter-IEC-60320-C14-XT30-Female-24V-4-5A-1200mm-L190-W92-5-H36mm-p-6764.html" target="_blank" rel="noopener noreferrer">
          <strong style={{color:'#FFFFFF'}}>Consigue uno ahora 🖱️</strong>
        </a>
      </div></td>
      <td><div className="get_one_now_container" style={{textAlign:'center'}}>
        <a className="get_one_now_item" href="https://www.seeedstudio.com/Grove-Servo.html" target="_blank" rel="noopener noreferrer">
          <strong style={{color:'#FFFFFF'}}>Consigue uno ahora 🖱️</strong>
        </a>
      </div></td>
    </tr>
  </table>
</div>

**Preparación del software**

1. Conecta **PWM** del puerto Grove (D0, GPIO1) al cable de señal del servo.
2. Carga el siguiente sketch para mostrar el control deslizante del servo. Al iniciarse, el servo se mueve a 0°. Arrastra el control deslizante para ajustar el ángulo de 0° a 180°.

<details>
<summary>control_a_servo_with_pwm.ino</summary>

```cpp
/**
 * @brief Control a servo with a 50 Hz PWM signal.
 *
 * The servo moves to 0 degrees at startup. Drag the touchscreen slider
 * to set the angle from 0 to 180 degrees.
 */

// XIAO Console for CAN V1.01 | XIAO ESP32-C5 | Arduino-ESP32 3.3.11
// Install "GFX Library for Arduino". No button, encoder or touch library is used.
// Use external DC power at the Power port. The servo moves to zero on startup.
// Check the servo's pulse limits before attaching a mechanical load.
#include <Arduino.h>
#include <Wire.h>
#include <Arduino_GFX_Library.h>

Arduino_ESP32SPI spi(D2, D3, D8, D10, -1);
Arduino_ST7789 lcd(&spi, -1, 3, true, 240, 320);
constexpr int W = 320, H = 240, LEFT_X = 28, RIGHT_X = 291, TRACK_Y = 163;
constexpr uint8_t PCA = 0x21, SERVO_PIN = D0;
constexpr uint32_t MIN_US = 500, MAX_US = 2500; // Calibrate for the attached 180-degree servo.
constexpr uint32_t PERIOD_US = 20000, TOP = (1u << 14) - 1;
constexpr uint16_t rgb(unsigned c) {
  return ((c >> 8) & 0xf800) | ((c >> 5) & 0x07e0) | ((c >> 3) & 31);
}
constexpr uint16_t BG = 0xffff, INK = rgb(0x19271F), MUTED = rgb(0x536357);
constexpr uint16_t GREEN = rgb(0x8FC31F), RAIL = rgb(0xE4EED0);
uint8_t touchAddress;
int rawW = 240, rawH = 320;
int target = 0, displayed = -1;
bool dragging = false;
// Rotation 3: portrait touch panels have their long axis on raw Y.
constexpr bool FLIP_X = true, FLIP_Y = false;

// Reuse one strip for all drawing to avoid a full-screen framebuffer.
Arduino_Canvas strip(W, 88, nullptr);

bool writeIO(uint8_t reg, uint8_t value) {
  Wire.beginTransmission(PCA);
  Wire.write(reg);
  Wire.write(value);
  return Wire.endTransmission() == 0;
}

bool readTouch(uint16_t reg, uint8_t *dst, size_t len) {
  Wire.beginTransmission(touchAddress);
  Wire.write(uint8_t(reg >> 8));
  Wire.write(uint8_t(reg));
  if (Wire.endTransmission(false) || Wire.requestFrom(touchAddress, len) != len) return false;
  for (size_t i = 0; i < len; ++i) dst[i] = Wire.read();
  return true;
}

bool panelStart() {
  // P00 resets the LCD, P01 resets the GT911, and P05 enables the backlight.
  // Preload these three outputs low. Leave the other port 0 pins as inputs.
  if (!writeIO(2, 0xdc) || !writeIO(6, 0xdc)) return false;
  pinMode(D1, OUTPUT);
  digitalWrite(D1, LOW); // Choose GT911 address 0x5D during reset.
  delay(25);
  if (!writeIO(2, 0xdf)) return false;
  delay(60);
  pinMode(D1, INPUT);
  delay(100);
  if (!lcd.begin(40000000)) return false;
  lcd.fillScreen(BG);
  return writeIO(2, 0xff);
}

bool findTouch() {
  // Read the native resolution instead of assuming a particular GT911 configuration.
  for (uint8_t addr : {0x5D, 0x14}) {
    touchAddress = addr;
    uint8_t b[4];
    if (!readTouch(0x8048, b, 4)) continue;
    int w = b[0] | (b[1] << 8), h = b[2] | (b[3] << 8);
    if (w < 100 || h < 100 || w > 4096 || h > 4096) continue;
    rawW = w; rawH = h;
    Serial.printf("GT911 0x%02X: %d x %d\n", addr, w, h);
    return true;
  }
  return false;
}

void setAngle(int angle) {
  // At 50 Hz the pulse width, rather than the duty percentage, selects position.
  target = constrain(angle, 0, 180);
  uint32_t us = MIN_US + ((MAX_US - MIN_US) * target + 90) / 180;
  ledcWrite(SERVO_PIN, (us * TOP + PERIOD_US / 2) / PERIOD_US);
}

void pollTouch() {
  uint8_t b[6];
  if (!readTouch(0x814E, b, sizeof(b)) || !(b[0] & 0x80)) return;
  // Clear the ready flag for every report, including release and multiple touches.
  Wire.beginTransmission(touchAddress);
  Wire.write(uint8_t(0x81)); Wire.write(uint8_t(0x4E)); Wire.write(uint8_t(0));
  if (Wire.endTransmission() || (b[0] & 15) != 1) { dragging = false; return; }
  int u = b[2] | (b[3] << 8), v = b[4] | (b[5] << 8);
  if (u >= rawW || v >= rawH) return;
  bool portrait = rawH > rawW;
  int x = (portrait ? v : u) * (W - 1) / ((portrait ? rawH : rawW) - 1);
  int y = (portrait ? u : v) * (H - 1) / ((portrait ? rawW : rawH) - 1);
  if (FLIP_X) x = W - 1 - x;
  if (FLIP_Y) y = H - 1 - y;
  // Start on the track. Keep following the finger if it drifts vertically.
  if (!dragging && abs(y - TRACK_Y) > 34) return;
  dragging = true;
  int dx = constrain(x, LEFT_X, RIGHT_X) - LEFT_X;
  int span = RIGHT_X - LEFT_X;
  int angle = (dx * 180 + span / 2) / span;
  if (angle != target) setAngle(angle);
}

// Alpha blend a foreground color over the white background in RGB565.
uint16_t shade(uint16_t fg, int a) {
  int r = 31 - ((31 - (fg >> 11)) * a + 127) / 255;
  int g = 63 - ((63 - ((fg >> 5) & 63)) * a + 127) / 255;
  int b = 31 - ((31 - (fg & 31)) * a + 127) / 255;
  return (r << 11) | (g << 5) | b;
}

// Built-in 5x7 font. Draw the degree ring separately for consistent spacing.
void drawFixed() {
  lcd.fillRect(0, 0, W, 40, BG);
  lcd.setTextSize(3);
  lcd.setTextColor(MUTED, BG);
  lcd.setCursor(62, 11);
  lcd.print("Servo Angle");
  lcd.setTextSize(3);
  lcd.setCursor(17, 204);  lcd.print("0");
  lcd.setCursor(139, 204); lcd.print("90");
  lcd.setCursor(249, 204); lcd.print("180");
  for (int x : {39, 179, 307}) {
    lcd.drawCircle(x, 207, 4, MUTED);
    lcd.drawCircle(x, 207, 3, MUTED);
  }
}

void drawAngle(int angle) {
  uint16_t *pixels = strip.getFramebuffer();
  strip.fillScreen(BG);
  strip.setTextWrap(false);
  strip.setTextColor(INK, BG);
  strip.setTextSize(12);
  int count = angle < 10 ? 1 : (angle < 100 ? 2 : 3);
  int left = (W - (count * 72 + 16)) / 2;
  strip.setCursor(left, 2);
  strip.print(angle);
  int degreeX = left + count * 72 + 4;
  strip.fillCircle(degreeX, 14, 12, INK);
  strip.fillCircle(degreeX, 14, 6, BG);
  lcd.draw16bitRGBBitmap(0, 43, pixels, W, 88);

  // Draw the filled rail and a large thumb in one SPI transfer.
  int cx = LEFT_X + (angle * (RIGHT_X-LEFT_X) + 90) / 180;
  strip.fillScreen(BG);
  for (int y = -23; y <= 23; ++y) {
    for (int i = 0; i < W; ++i) {
      int dx = i - constrain(i, LEFT_X, RIGHT_X);
      int d = dx*dx + y*y;
      uint16_t col = d <= 64 ? (i <= cx ? GREEN : RAIL) : BG;
      int r2 = (i-cx)*(i-cx) + y*y;
      if (r2 < 484) col = shade(GREEN, constrain((484-r2)*6, 0, 255));
      if (r2 < 121) col = shade(GREEN, constrain((r2-100)*12, 0, 255));
      pixels[(y+23)*W+i] = col;
    }
  }
  lcd.draw16bitRGBBitmap(0, TRACK_Y-23, pixels, W, 47);
}

void setup() {
  Serial.begin(115200);
  Wire.begin(23, 24, 400000);
  while (!panelStart()) {
    Serial.println("Check external power and PCA9535 at 0x21");
    delay(1000);
  }
  if (!strip.begin() || !ledcAttach(SERVO_PIN, 50, 14)) {
    lcd.setTextColor(INK); lcd.setTextSize(3); lcd.setCursor(20, 100);
    lcd.print("Setup error");
    while (true) delay(1000);
  }
  setAngle(0); // Command zero immediately after PWM startup.
  drawFixed();
  drawAngle(0);
  displayed = 0;
  while (!findTouch()) {
    lcd.fillRect(0, 0, W, 40, BG);
    lcd.setTextSize(3);
    lcd.setTextColor(INK, BG);
    lcd.setCursor(8, 10);
    lcd.print("Touch unavailable");
    delay(1000);
  }
  drawFixed();
}

void loop() {
  pollTouch();
  // Only redraw changed fields. The servo PWM continues in hardware.
  if (displayed != target) {
    drawAngle(target);
    displayed = target;
  }
  delay(5);
}
```

</details>

- **Demostración**

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/pwm.gif" style={{width:600, height:'auto'}}/></div>

## Comunicación con un dispositivo UART

Un receptor/transmisor asíncrono universal (UART) es una interfaz de hardware que convierte bytes en un flujo de bits en serie y reconstruye los bits entrantes en bytes. El transmisor envía datos desde su pin TX al pin RX del receptor sin un reloj compartido. Ambos dispositivos utilizan la misma velocidad en baudios y el mismo formato de trama para que el receptor pueda identificar cada bit de inicio, muestrear los bits de datos y comprobar el bit de parada. UART se utiliza habitualmente para la depuración, el registro de datos y la comunicación con módulos GPS.

En este experimento, cada toque en la pantalla táctil de XIAO Console for CAN envía `Hello` a XIAO Debug Mate a 9600 baudios. Abre la ventana RX en UART Monitor para leer el mensaje.

<table align="center">
  <tr>
    <th>XIAO Console for CAN</th>
    <th>Adaptador CA/CC de 24 V y 15 A, 3 en 1 (incluye enchufes CN, US y EU)</th>
    <th>XIAO Debug Mate</th>
    <th>Grove - Cable puente macho de 4 pines a Grove</th>
  </tr>
  <tr>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/XIAO-Console-for-CAN.jpg" alt="XIAO Console for CAN" style={{width:500, height:'auto'}} /></div></td>
    <td><div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/cdn-cgi/image/format=auto%2Cwidth=750%2Cquality=75/media/catalog/product/2/0/20260602-145932.jpg" alt="AC/DC Adapter 24V 15A 3-in-1(CN, US, EU Plugs Included)" style={{width:500, height:'auto'}} /></div></td>
    <td><div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/cdn-cgi/image/format=auto%2Cwidth=3840%2Cquality=75/media/catalog/product/1/-/1-xiao-debugger.jpg" alt="XIAO Debug Mate" style={{width:500, height:'auto'}} /></div></td>
    <td><div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/cdn-cgi/image/format=auto%2Cwidth=3840%2Cquality=75/media/catalog/product/h/t/httpsstatics3.seeedstudio.comimagesproductmalejumper.jpg" alt="Grove - 4 pin Male Jumper to Grove" style={{width:500, height:'auto'}} /></div></td>
  </tr>
  <tr>
    <td><div class="get_one_now_container" style={{textAlign:'center'}}>
      <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-Console-for-CAN-p-7085.html" target="_blank" rel="noopener noreferrer">
        <strong><span><font color={"#FFFFFF"} size={"4"}>Consigue uno ahora 🖱️</font></span></strong>
      </a>
    </div></td>
    <td><div class="get_one_now_container" style={{textAlign:'center'}}>
      <a class="get_one_now_item" href="https://www.seeedstudio.com/AC-DC-Power-Adapter-IEC-60320-C14-XT30-Female-24V-4-5A-1200mm-L190-W92-5-H36mm-p-6764.html" target="_blank" rel="noopener noreferrer">
        <strong><span><font color={"#FFFFFF"} size={"4"}>Consigue uno ahora 🖱️</font></span></strong>
      </a>
    </div></td>
    <td><div class="get_one_now_container" style={{textAlign:'center'}}>
      <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-Debug-Mate-p-6588.html" target="_blank" rel="noopener noreferrer">
        <strong><span><font color={"#FFFFFF"} size={"4"}>Consigue uno ahora 🖱️</font></span></strong>
      </a>
    </div></td>
    <td><div class="get_one_now_container" style={{textAlign:'center'}}>
      <a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-4-pin-Male-Jumper-to-Grove-4-pin-Conversion-Cable-5-PCs-per-Pack.html" target="_blank" rel="noopener noreferrer">
        <strong><span><font color={"#FFFFFF"} size={"4"}>Consigue uno ahora 🖱️</font></span></strong>
      </a>
    </div></td>
  </tr>
</table>


**Preparación del software**

1. Con ambos dispositivos apagados, conecta el cable adaptador Grove al puerto **Grove** del Debug Mate. En la consola, conecta el cable **RX** a **D6/TX**, **TX** a **D7/RX** y **GND** a **GND**.
2. En el Debug Mate, abre [UART Monitor](https://wiki.seeedstudio.com/es/xiao_debug_mate_serial/), selecciona **Grove** como fuente y configura los parámetros serie en **9600 baudios, 8N1**.
3. Utiliza **Library Manager** en la barra lateral de Arduino IDE para instalar **GFX Library for Arduino** si es necesario. Carga el programa en la consola. Toca la pantalla táctil para enviar `Hello`.

<details>
<summary>communicate_with_a_uart_device.ino</summary>

```cpp
/**
 * @brief Send a UART message to the XIAO Debug Mate.
 *
 * Each tap sends "Hello" at 9600 baud (8N1) followed by CR and LF.
 * The touchscreen shows the message and the transmission count.
 */

#include <Arduino.h>
#include <Wire.h>
#include <Arduino_GFX_Library.h>

// LCD SPI pins: DC, CS, SCK, MOSI. The display does not use MISO.
Arduino_ESP32SPI spi(D2, D3, D8, D10, -1);
// Rotation 3 gives a 320 x 240 landscape view. The PCA9535 controls reset.
Arduino_ST7789 lcd(&spi, -1, 3, true, 240, 320);
constexpr uint8_t PCA = 0x21;
constexpr uint16_t BG = 0xffff;
uint8_t touchAddress;

// Write one register on the PCA9535 I/O expander at address 0x21.
bool writeIO(uint8_t reg, uint8_t value) {
  Wire.beginTransmission(PCA);
  Wire.write(reg);
  Wire.write(value);
  return Wire.endTransmission() == 0;
}

// Send the GT911 register address high byte first, then read using a repeated start.
bool readTouch(uint16_t reg, uint8_t *dst, size_t len) {
  Wire.beginTransmission(touchAddress);
  Wire.write(uint8_t(reg >> 8));
  Wire.write(uint8_t(reg));
  if (Wire.endTransmission(false) || Wire.requestFrom(touchAddress, len) != len) return false;
  for (size_t i = 0; i < len; ++i) dst[i] = Wire.read();
  return true;
}

bool panelStart() {
  // P00 resets the LCD, P01 resets the GT911, and P05 enables the backlight.
  // Preload these three outputs low. Leave the other port 0 pins as inputs.
  if (!writeIO(2, 0xdc) || !writeIO(6, 0xdc)) return false;
  pinMode(D1, OUTPUT);
  digitalWrite(D1, LOW); // Choose GT911 address 0x5D during reset.
  delay(25);
  // Release both reset lines while keeping the backlight off.
  if (!writeIO(2, 0xdf)) return false;
  delay(60);
  pinMode(D1, INPUT);
  delay(100);
  if (!lcd.begin(40000000)) return false;
  lcd.fillScreen(BG);
  // Turn on the backlight after clearing the display.
  return writeIO(2, 0xff);
}

// Redraw only the result area so the title and touch prompt stay visible.
void showResult(const char *text) {
  lcd.fillRect(0, 88, 320, 65, BG);
  lcd.setCursor(160 - 9 * strlen(text), 110);
  lcd.print(text);
}

void initScreen(const char *title) {
  // The PCA9535 and GT911 share SDA (GPIO23) and SCL (GPIO24) at 400 kHz.
  Wire.begin(23, 24, 400000);
  while (!panelStart()) delay(500);
  lcd.setTextSize(3);
  lcd.setTextColor(0x1924);
  lcd.setCursor(160 - 9 * strlen(title), 30);
  lcd.print(title);
  uint8_t id;
  // Probe the GT911 product ID register at both possible IIC addresses.
  touchAddress = 0x5D;
  if (!readTouch(0x8140, &id, 1)) {
    touchAddress = 0x14;
    if (!readTouch(0x8140, &id, 1)) {
      showResult("Touch error");
      while (true) delay(500);
    }
  }
  lcd.setCursor(52, 187);
  lcd.print("Tap anywhere");
}

// Acknowledge each GT911 report and trigger only on the initial touch.
bool tapped() {
  static bool down = false;
  delay(15);
  uint8_t status;
  // Bit 7 indicates a fresh report. The low four bits give the touch count.
  if (!readTouch(0x814E, &status, 1) || !(status & 0x80)) return false;
  Wire.beginTransmission(touchAddress);
  Wire.write(uint8_t(0x81));
  Wire.write(uint8_t(0x4E));
  Wire.write(uint8_t(0));
  if (Wire.endTransmission()) return false;
  bool pressed = (status & 15) != 0;
  // A held finger should send only one message. Wait for release before the next tap.
  bool edge = pressed && !down;
  down = pressed;
  return edge;
}

void setup() {
  initScreen("UART 9600");
  // Transmit on D6 (GPIO11) at 9600 baud, 8N1. No RX wire is needed.
  Serial1.begin(9600, SERIAL_8N1, -1, 11);
  showResult("Sent: 0");
}

void loop() {
  if (!tapped()) return;
  // Count complete messages written to the UART.
  static unsigned long sent = 0;
  if (Serial1.println("Hello") != 7) {  // Five letters plus CR and LF
    showResult("TX error");
    return;
  }
  char count[20];
  snprintf(count, sizeof(count), "Sent: %lu", ++sent);
  showResult(count);
  lcd.setCursor(79, 62);
  lcd.print("TX: Hello");
}
```

</details>

- **Demostración**

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/uart.gif" style={{width:600, height:'auto'}}/></div>

Cada toque envía `Hello` una vez. La consola muestra `TX: Hello` e incrementa el contador de envíos. Comprueba la ventana RX del Debug Mate para confirmar la recepción.

## Lectura de un sensor de gas SGP30 mediante IIC

El circuito interintegrado (IIC) es un protocolo serie síncrono que permite a varios dispositivos compartir una línea de reloj (SCL) y una línea de datos (SDA). El controlador selecciona un dispositivo por su dirección y envía un comando. Para leer un sensor, el controlador espera a que termine la medición antes de leer el resultado. IIC se utiliza ampliamente en la monitorización ambiental y el registro de datos.

En este experimento, XIAO Console for CAN lee el [Grove SGP30](https://wiki.seeedstudio.com/es/Grove-VOC_and_eCO2_Gas_Sensor-SGP30/) una vez por segundo mediante IIC. La pantalla táctil muestra el dióxido de carbono equivalente estimado (eCO2) en partes por millón (ppm) y los compuestos orgánicos volátiles totales (TVOC) en partes por mil millones (ppb).

<table align="center">
  <tr>
    <th>XIAO Console for CAN</th>
    <th>Adaptador CA/CC de 24 V y 15 A, 3 en 1 (incluye enchufes CN, US y EU)</th>
    <th>Grove - Sensor de gases VOC y eCO2 - SGP30</th>
    <th>Grove - Cable puente macho de 4 pines a Grove</th>
  </tr>
  <tr>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/XIAO-Console-for-CAN.jpg" alt="XIAO Console for CAN" style={{width:500, height:'auto'}} /></div></td>
    <td><div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/cdn-cgi/image/format=auto%2Cwidth=750%2Cquality=75/media/catalog/product/2/0/20260602-145932.jpg" alt="AC/DC Adapter 24V 15A 3-in-1(CN, US, EU Plugs Included)" style={{width:500, height:'auto'}} /></div></td>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Grove-VOC_and_eCO2_Gas_Sensor-SGP30/img/IMG_0012a.jpg" alt="Grove - VOC and eCO2 Gas Sensor - SGP30" style={{width:500, height:'auto'}} /></div></td>
    <td><div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/cdn-cgi/image/format=auto%2Cwidth=3840%2Cquality=75/media/catalog/product/h/t/httpsstatics3.seeedstudio.comimagesproductmalejumper.jpg" alt="Grove - 4 pin Male Jumper to Grove" style={{width:500, height:'auto'}} /></div></td>
  </tr>
  <tr>
    <td><div class="get_one_now_container" style={{textAlign:'center'}}>
      <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-Console-for-CAN-p-7085.html" target="_blank" rel="noopener noreferrer">
        <strong><span><font color={"#FFFFFF"} size={"4"}>Consigue uno ahora 🖱️</font></span></strong>
      </a>
    </div></td>
    <td><div class="get_one_now_container" style={{textAlign:'center'}}>
      <a class="get_one_now_item" href="https://www.seeedstudio.com/AC-DC-Power-Adapter-IEC-60320-C14-XT30-Female-24V-4-5A-1200mm-L190-W92-5-H36mm-p-6764.html" target="_blank" rel="noopener noreferrer">
        <strong><span><font color={"#FFFFFF"} size={"4"}>Consigue uno ahora 🖱️</font></span></strong>
      </a>
    </div></td>
    <td><div class="get_one_now_container" style={{textAlign:'center'}}>
      <a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-VOC-and-eCO2-Gas-Sensor-for-Arduino-SGP30.html" target="_blank" rel="noopener noreferrer">
        <strong><span><font color={"#FFFFFF"} size={"4"}>Consigue uno ahora 🖱️</font></span></strong>
      </a>
    </div></td>
    <td><div class="get_one_now_container" style={{textAlign:'center'}}>
      <a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-4-pin-Male-Jumper-to-Grove-4-pin-Conversion-Cable-5-PCs-per-Pack.html" target="_blank" rel="noopener noreferrer">
        <strong><span><font color={"#FFFFFF"} size={"4"}>Consigue uno ahora 🖱️</font></span></strong>
      </a>
    </div></td>
  </tr>
</table>

**Preparación del software**

1. Con la alimentación desconectada, utiliza el cable puente Grove para conectar **SDA** a **D4/GPIO23** y **SCL** a **D5/GPIO24** en el conector de expansión. Conecta **VCC** a una fuente regulada de **5,0 V** y **GND** a la tierra común. Utiliza el conector de expansión para IIC. El puerto Grove integrado es para PWM.
2. Utiliza **Library Manager** en la barra lateral del IDE de Arduino para instalar **GFX Library for Arduino** si es necesario. Carga el sketch siguiente. Utiliza **Wire** para comunicarse con el SGP30 en la dirección `0x58` y a una velocidad de reloj de **100 kHz**.
3. Alimenta la consola a través del puerto **Power**. Espera a que termine la cuenta regresiva de inicialización de **15 segundos**. Las lecturas aparecen automáticamente en la pantalla táctil.

<details>
<summary>read_an_sgp30_gas_sensor_over_iic.ino</summary>

```cpp
/**
 * @brief Read eCO2 and TVOC from a Grove SGP30 gas sensor over IIC.
 *
 * The console displays one reading per second after initialization.
 * eCO2 is an estimate in ppm. TVOC is reported in ppb.
 */

// Install GFX Library for Arduino. Connect SDA to D4 and SCL to D5.
// The SGP30, PCA9535 and GT911 share the same hardware IIC bus.
#include <Arduino.h>
#include <Wire.h>
#include <Arduino_GFX_Library.h>

Arduino_ESP32SPI spi(D2, D3, D8, D10, -1);
Arduino_ST7789 lcd(&spi, -1, 3, true, 240, 320);
constexpr int W = 320;
constexpr uint8_t PCA = 0x21, SGP30 = 0x58;
constexpr uint16_t BG = 0xffff, INK = 0x1924, GREEN = 0x8e03, PALE = 0xe7b9;
constexpr uint16_t INIT_IAQ = 0x2003, MEASURE_IAQ = 0x2008;
uint32_t started, nextSample;
bool initialized = false;

bool writeIO(uint8_t reg, uint8_t value) {
  Wire.beginTransmission(PCA);
  Wire.write(reg);
  Wire.write(value);
  return Wire.endTransmission() == 0;
}

bool panelStart() {
  // P00 resets the LCD, P01 resets the GT911, and P05 enables the backlight.
  // Preload these three outputs low. Leave the other port 0 pins as inputs.
  if (!writeIO(2, 0xdc) || !writeIO(6, 0xdc)) return false;
  pinMode(D1, OUTPUT);
  digitalWrite(D1, LOW); // Choose GT911 address 0x5D during reset.
  delay(25);
  if (!writeIO(2, 0xdf)) return false;
  delay(60);
  pinMode(D1, INPUT);
  delay(100);
  if (!lcd.begin(40000000)) return false;
  lcd.fillScreen(BG);
  return writeIO(2, 0xff);
}

void centerText(const char *text, int y, int scale) {
  lcd.setTextColor(INK);
  lcd.setTextSize(scale);
  lcd.setCursor((W - int(strlen(text))*6*scale)/2, y);
  lcd.print(text);
}

bool command(uint16_t code) {
  Wire.beginTransmission(SGP30);
  Wire.write(uint8_t(code >> 8));
  Wire.write(uint8_t(code));
  return Wire.endTransmission() == 0;
}

// Each big-endian word is followed by its own Sensirion CRC-8.
uint8_t crc8(const uint8_t *data) {
  uint8_t crc = 0xff;
  for (int i = 0; i < 2; ++i) {
    crc ^= data[i];
    for (int bit = 0; bit < 8; ++bit)
      crc = (crc & 0x80) ? (crc << 1) ^ 0x31 : crc << 1;
  }
  return crc;
}

bool readAir(uint16_t &eco2, uint16_t &tvoc) {
  if (!command(MEASURE_IAQ)) return false;
  delay(15); // Allow at least 12 ms for conversion.
  uint8_t b[6];
  if (Wire.requestFrom(SGP30, sizeof(b)) != sizeof(b)) return false;
  for (uint8_t &v : b) v = Wire.read();
  if (crc8(b) != b[2] || crc8(b + 3) != b[5]) return false;
  eco2 = (uint16_t(b[0]) << 8) | b[1];
  tvoc = (uint16_t(b[3]) << 8) | b[4];
  return true;
}

void readings(const char *status, int eco2, int tvoc) {
  int values[] = {eco2, tvoc};
  for (int i = 0; i < 2; ++i) {
    int y = 65 + i * 78;
    lcd.fillRect(104, y, 196, 42, PALE);
    char text[8] = "--";
    if (values[i] >= 0) snprintf(text, sizeof(text), "%d", values[i]);
    lcd.setTextSize(5);
    lcd.setTextColor(INK);
    lcd.setCursor(298 - 30 * strlen(text), y + 2);
    lcd.print(text);
  }
  lcd.fillRect(0, 202, W, 38, BG);
  centerText(status, 211, 2);
}

void setup() {
  Wire.begin(23, 24, 100000); // Shared IIC bus at 100 kHz.
  while (!panelStart()) delay(500);
  lcd.setTextWrap(false);
  centerText("IIC  /  SGP30", 10, 3);
  for (int i = 0; i < 2; ++i) {
    int y = 48 + i * 78;
    lcd.fillRoundRect(9, y, 302, 70, 12, PALE);
    lcd.fillRoundRect(14, y + 11, 6, 48, 3, GREEN);
    lcd.setTextSize(3);
    lcd.setCursor(26, y + 10);
    lcd.print(i ? "TVOC" : "eCO2");
    lcd.setTextSize(2);
    lcd.setCursor(27, y + 42);
    lcd.print(i ? "ppb" : "ppm");
  }
  nextSample = millis();
}

void loop() {
  static uint8_t consecutiveErrors = 0;
  constexpr uint8_t maxErrors = 3;
  uint32_t now = millis();
  if (int32_t(now - nextSample) < 0) { delay(5); return; }
  if (!initialized) {
    initialized = command(INIT_IAQ);
    started = millis();
    nextSample = started + 1000;
    readings(initialized ? "Initializing: 15 s" : "Check SGP30 at 0x58", -1, -1);
    return;
  }
  // Keep sampling during startup, but hide the fixed initialization values.
  nextSample += 1000;
  uint16_t eco2, tvoc;
  if (!readAir(eco2, tvoc)) {
    // Retry at the regular 1 Hz interval without restarting on a transient error.
    if (++consecutiveErrors >= maxErrors) {
      initialized = false;
      consecutiveErrors = 0;
      readings("Reinitializing SGP30", -1, -1);
    } else {
      readings("Read error - retrying", -1, -1);
    }
    return;
  }
  consecutiveErrors = 0;
  uint32_t elapsed = now - started;
  if (elapsed < 15000) {
    char status[28];
    snprintf(status, sizeof(status), "Initializing: %u s", unsigned(15 - elapsed / 1000));
    readings(status, -1, -1);
  } else {
    readings("SGP30  /  0x58  /  1 Hz", eco2, tvoc);
  }
}
```

</details>

- **Demostración**

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/iic.gif" style={{width:600, height:'auto'}}/></div>

La pantalla táctil actualiza **eCO2** y **TVOC** una vez por segundo. Si fallan tres lecturas consecutivas, la consola reinicia la inicialización del sensor. Si aparece `Check SGP30 at 0x58`, comprueba la alimentación del sensor y las conexiones SDA y SCL.

## Controlar el DM4310 mediante CAN FD

La red de área de controlador (CAN) es un protocolo de comunicación serie que permite a varios dispositivos intercambiar mensajes a través de un par de cables compartido, CAN_H y CAN_L. Cada mensaje lleva un identificador que los receptores utilizan para filtrar las tramas entrantes. Si dos dispositivos comienzan a transmitir al mismo tiempo, la trama de mayor prioridad continúa mientras el otro dispositivo espera a que el bus quede libre. CAN se utiliza ampliamente en redes de vehículos, automatización industrial y control de motores robóticos.

En este experimento, utilizarás el control deslizante de la pantalla táctil de XIAO Console for CAN para controlar la velocidad y la dirección del DM4310. La consola envía comandos de velocidad mediante CAN FD a una tasa de datos de 2 Mbit/s y muestra la velocidad medida y la pérdida de retroalimentación CAN.

<div className="table-center">
  <table align="center">
    <tr>
      <th style={{width:'33%'}}>XIAO Console for CAN</th>
      <th style={{width:'33%'}}>Adaptador CA/CC de 24 V y 15 A, 3 en 1 (incluye enchufes CN, US y EU)</th>
      <th style={{width:'33%'}}>Damiao DM-J4310-2EC V1.1 (24 V)</th>
    </tr>
    <tr>
      <td style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/XIAO-Console-for-CAN.jpg" alt="XIAO Console for CAN" style={{width:400, maxWidth:'100%', height:'auto'}} /></td>
      <td style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/cdn-cgi/image/format=auto%2Cwidth=750%2Cquality=75/media/catalog/product/2/0/20260602-145932.jpg" alt="AC/DC Adapter 24V 15A 3-in-1(CN, US, EU Plugs Included)" style={{width:400, maxWidth:'100%', height:'auto'}} /></td>
      <td style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/robotics/Actuator/damiao/damiao.png" alt="Damiao DM-J4310-2EC V1.1 (24 V)" style={{width:400, maxWidth:'100%', height:'auto'}} /></td>
    </tr>
    <tr>
      <td><div className="get_one_now_container" style={{textAlign:'center'}}>
        <a className="get_one_now_item" href="https://www.seeedstudio.com/XIAO-Console-for-CAN-p-7085.html" target="_blank" rel="noopener noreferrer">
          <strong style={{color:'#FFFFFF'}}>Consigue uno ahora 🖱️</strong>
        </a>
      </div></td>
      <td><div className="get_one_now_container" style={{textAlign:'center'}}>
        <a className="get_one_now_item" href="https://www.seeedstudio.com/AC-DC-Power-Adapter-IEC-60320-C14-XT30-Female-24V-4-5A-1200mm-L190-W92-5-H36mm-p-6764.html" target="_blank" rel="noopener noreferrer">
          <strong style={{color:'#FFFFFF'}}>Consigue uno ahora 🖱️</strong>
        </a>
      </div></td>
      <td><div className="get_one_now_container" style={{textAlign:'center'}}>
        <a className="get_one_now_item" href="https://www.seeedstudio.com/Damiao-4310-Actuator-Motor-p-6823.html" target="_blank" rel="noopener noreferrer">
          <strong style={{color:'#FFFFFF'}}>Consigue uno ahora 🖱️</strong>
        </a>
      </div></td>
    </tr>
  </table>
</div>

:::caution
Utiliza **24 V CC** para este motor. Sujeta el motor sin carga, mantén el eje despejado y deja el interruptor de alimentación al alcance.
:::

**Preparación del software**

1. Utiliza un DM4310 compatible con CAN FD. En la herramienta de configuración del motor, selecciona **modo de velocidad (3)**. Configura el **ID de CAN** en `0x01`, el **ID maestro** en `0x11` y la **velocidad de transmisión CAN** en `2M`. Configura **VMAX** en **30 rad/s** y el **tiempo de espera de CAN** en **100 ms**. El firmware utiliza 1 Mbit/s para el arbitraje y 2 Mbit/s para la fase de datos.
2. Desconecta la alimentación. Comprueba la polaridad y, a continuación, conecta el motor a **CAN FD1** con un cable **XT30 (2+2)**.
3. Utiliza el **Library Manager** de la barra lateral del IDE de Arduino para instalar **GFX Library for Arduino** si es necesario. Carga el sketch siguiente. Este habilita el transceptor CAN FD1, envía comandos de velocidad mediante el ID `0x201` (`0x200 + CAN ID`) y lee la información de retorno del ID maestro `0x11`.
4. Pulsa **Enable** en la pantalla táctil. Arrastra el control deslizante entre **−10 y +10 rad/s** en incrementos de 1 rad/s; los valores negativos invierten el sentido de giro.
5. Ajusta el control deslizante a **0 rad/s** o pulsa **Stop** para establecer la velocidad en cero. El motor permanece habilitado con una velocidad objetivo de 0 rad/s. Pulsa **Disable** para apagar el controlador.

:::tip

Para obtener instrucciones sobre cómo configurar los motores Damiao, consulta [Introducción a los motores Damiao 43 Serie](https://wiki.seeedstudio.com/es/damiao_series/).

:::

<details>
<summary>control_dm4310_over_can.ino</summary>

```cpp
/**
 * @brief Control the speed and direction of a DM4310 motor over CAN.
 *
 * Enable the motor and drag the touchscreen slider from -10 to +10 rad/s.
 * Stop requests zero speed. Disable turns off the drive.
 */

#define WEB_DEMO 0
// XIAO Console for CAN V1.01 | DM-J4310-2EC (24 V) | Arduino-ESP32 3.3.11
// Install GFX Library for Arduino. Configure velocity mode (3), CAN ID 0x01,
// Master ID 0x11, CAN FD 2 Mbit/s, VMAX 30 rad/s and a 100 ms motor-side CAN watchdog first.
// Use a secured, unloaded motor and a physical power disconnect. No auto-enable.
// No settings are written to the motor. Zero speed still applies holding torque.
#include <Arduino.h>
#include <Wire.h>
#include <Arduino_GFX_Library.h>
#include <esp_twai.h>
#include <esp_twai_onchip.h>
#include <esp_system.h>
Arduino_ESP32SPI spi(D2, D3, D8, D10, -1);
Arduino_ST7789 lcd(&spi, -1, 3, true, 240, 320);
constexpr int W=320, H=240, LIMIT=10;
constexpr uint8_t PCA=0x21;
constexpr uint16_t BG=0xffff, INK=0x1924, GREEN=0x8e03, PALE=0xe7b9, RED=0xb184;
constexpr uint32_t MOTOR_ID = 0x01, MASTER_ID = 0x11;
constexpr uint32_t CMD_ID = 0x200 + MOTOR_ID; // Velocity mode: 0x201
constexpr uint32_t FB_ID = MASTER_ID;
constexpr float VMAX=30.0f;
uint8_t touchAddress;
int rawW=240, rawH=320;
constexpr bool FLIP_X=true, FLIP_Y=false; // ST7789 landscape rotation 3
Arduino_Canvas strip(W, 64, nullptr);
bool writeIO(uint8_t reg, uint8_t value) {
  Wire.beginTransmission(PCA);
  Wire.write(reg);
  Wire.write(value);
  return Wire.endTransmission() == 0;
}

bool readTouch(uint16_t reg, uint8_t *dst, size_t len) {
  Wire.beginTransmission(touchAddress);
  Wire.write(uint8_t(reg >> 8));
  Wire.write(uint8_t(reg));
  if (Wire.endTransmission(false) || Wire.requestFrom(touchAddress, len) != len) return false;
  for (size_t i = 0; i < len; ++i) dst[i] = Wire.read();
  return true;
}

bool panelStart() {
  // P00 resets the LCD, P01 resets the GT911, and P05 enables the backlight.
  // Preload these three outputs low. Leave the other port 0 pins as inputs.
  if (!writeIO(2, 0xdc) || !writeIO(6, 0xdc)) return false;
  pinMode(D1, OUTPUT);
  digitalWrite(D1, LOW); // Choose GT911 address 0x5D during reset.
  delay(25);
  if (!writeIO(2, 0xdf)) return false;
  delay(60);
  pinMode(D1, INPUT);
  delay(100);
  if (!lcd.begin(40000000)) return false;
  lcd.fillScreen(BG);
  return writeIO(2, 0xff);
}

bool findTouch() {
  // Read the native resolution instead of assuming a particular GT911 configuration.
  for (uint8_t addr : {0x5D, 0x14}) {
    touchAddress = addr;
    uint8_t b[4];
    if (!readTouch(0x8048, b, 4)) continue;
    int w = b[0] | (b[1] << 8), h = b[2] | (b[3] << 8);
    if (w < 100 || h < 100 || w > 4096 || h > 4096) continue;
    rawW = w; rawH = h;
    return true;
  }
  return false;
}


// One control owner at a time. A new epoch invalidates stale browser commands.
enum Phase { IDLE, ARMING, ACTIVE, STOPPING, FAULT };
struct Motor {
  int phase = IDLE;
  int target = 0;
  float actual = 0;
  bool fresh = false;
  uint32_t owner = 0, epoch = 1, heartbeat = 0;
  uint32_t requests = 0, missed = 0;
  const char *message = "DISABLED";
};
Motor motor;
portMUX_TYPE guard = portMUX_INITIALIZER_UNLOCKED;
volatile uint32_t screenTick;
volatile bool stationPresent;
bool canReady = false, apReady = false;
char addressText[20] = "";
constexpr uint32_t LOCAL = 1;


// Caller holds guard. Stop always wins, including a stop from the other interface.
void stopLocked(const char *reason) {
  motor.target = 0;
  motor.owner = 0;
  motor.phase = STOPPING;
  motor.message = reason;
  ++motor.epoch;
}

bool control(int action, int speed, uint32_t owner, uint32_t epoch) {
  // 0: disable, 1: enable, 2: speed, 3: remote heartbeat, 4: stop at zero.
  bool ok = false;
  uint32_t now = millis();
  portENTER_CRITICAL(&guard);
  if (canReady && action == 0) {
    if (motor.phase != STOPPING) stopLocked("DISABLED");
    ok = true;
  } else if (canReady && action == 4 && motor.phase == ACTIVE) {
    motor.target = 0;
    if (motor.owner != owner) stopLocked("DISABLED");
    ok = true;
  } else if (canReady && (owner == LOCAL || (epoch == motor.epoch && stationPresent))) {
    if (action == 1 && (motor.phase == IDLE || motor.phase == FAULT)) {
      uint32_t newEpoch = motor.epoch + 1;
      motor = Motor{};
      motor.phase = ARMING;
      motor.message = "STARTING";
      motor.owner = owner;
      motor.heartbeat = now;
      motor.epoch = newEpoch;
      ok = true;
    } else if (motor.owner == owner && motor.phase == ACTIVE &&
               action == 2 && abs(speed) <= LIMIT) {
      motor.target = speed;
      ok = true;
    } else if (motor.owner == owner && action == 3) {
      motor.heartbeat = now;
      ok = true;
    }
  }
  portEXIT_CRITICAL(&guard);
  return ok;
}

twai_node_handle_t node;
QueueHandle_t replies;
twai_frame_t tx = {};
uint8_t bytesOut[8];
volatile bool pending = false;

// Only accept matching CAN FD feedback from the configured motor.
bool IRAM_ATTR receiveFrame(twai_node_handle_t h, const twai_rx_done_event_data_t *, void *) {
  uint8_t data[64];
  twai_frame_t f = {};
  f.buffer = data;
  f.buffer_len = sizeof(data);
  BaseType_t wake = pdFALSE;
  if (twai_node_receive_from_isr(h, &f) == ESP_OK && f.header.id == FB_ID &&
      !f.header.ide && !f.header.rtr && f.header.fdf && f.header.dlc == 8 &&
      (data[0] & 0x0F) == MOTOR_ID) xQueueOverwriteFromISR(replies, data, &wake);
  return wake == pdTRUE;
}

bool IRAM_ATTR sentFrame(twai_node_handle_t, const twai_tx_done_event_data_t *, void *) {
  pending = false;
  return false;
}

bool initCAN() {
  replies = xQueueCreate(1, 8);
  if (!replies) return false;
  twai_onchip_node_config_t cfg = {};
  cfg.io_cfg.tx = GPIO_NUM_5;
  cfg.io_cfg.rx = GPIO_NUM_3;
  cfg.io_cfg.quanta_clk_out = cfg.io_cfg.bus_off_indicator = GPIO_NUM_NC;
  cfg.bit_timing.bitrate = 1000000;  // Arbitration phase
  cfg.data_timing.bitrate = 2000000; // Data phase (2 Mbit/s)
  cfg.fail_retry_cnt = 0;
  cfg.tx_queue_depth = 2;
  twai_event_callbacks_t cb = {};
  cb.on_rx_done = receiveFrame;
  cb.on_tx_done = sentFrame;
  // P10 low enables CAN FD1. P11 high keeps CAN FD2 in standby.
  return twai_new_node_onchip(&cfg, &node) == ESP_OK &&
         twai_node_register_event_callbacks(node, &cb, nullptr) == ESP_OK &&
         twai_node_enable(node) == ESP_OK && writeIO(3, 0xfe) && writeIO(7, 0xfc);
}

// The driver borrows the frame until on_tx_done. Never queue stale speeds.
bool sendDM(uint8_t special, float speed) {
  if (pending) return false;
  tx.header.id = CMD_ID;
  tx.header.fdf = 1;
  tx.header.brs = 1;
  tx.buffer = bytesOut;
  tx.header.dlc = tx.buffer_len = special ? 8 : 4;
  if (special) {
    memset(bytesOut, 0xff, 7);
    bytesOut[7] = special;
  } else {
    memcpy(bytesOut, &speed, 4); // IEEE 754 little-endian rad/s
  }
  pending = true;
  if (twai_node_transmit(node, &tx, 0) == ESP_OK) return true;
  pending = false;
  return false;
}

// A dedicated task keeps the 20 ms CAN schedule independent of HTTP and SPI.
// Loss is the percentage of active requests without a matching feedback frame
// in their 20 ms window. It is not a measurement of Wi-Fi packet loss.
void motorTask(void *) {
  TickType_t next = xTaskGetTickCount();
  int misses = 0, stopStep = 0;
  bool expecting = false, enabling = false, disabled = false;
  for (;;) {
    uint8_t d[8];
    bool got = xQueueReceive(replies, d, 0) == pdTRUE;
    int state = got ? d[0] >> 4 : -1;
    portENTER_CRITICAL(&guard);
    if (expecting && (motor.phase == ARMING || motor.phase == ACTIVE)) {
      motor.requests++;
      if (got) {
        misses = 0;
        int raw = (int(d[3]) << 4) | (d[4] >> 4);
        motor.actual = (raw * (2 * VMAX) / 4095.0f) - VMAX;
        motor.fresh = true;
        if (state == 1) {
          motor.phase = ACTIVE;
          motor.message = "ENABLED";
        } else stopLocked("MOTOR FAULT");
      } else {
        ++motor.missed;
        motor.fresh = false;
        if (++misses >= 4) stopLocked("NO FEEDBACK");
      }
    }
    if (motor.phase == ARMING || motor.phase == ACTIVE) {
      uint32_t now = millis();
      if (now - screenTick > 500) stopLocked("UI TIMEOUT");
      else if (motor.owner != LOCAL && (!stationPresent || now - motor.heartbeat > 800))
        stopLocked("LINK LOST");
    }
    if (motor.phase == STOPPING && stopStep >= 2 && state == 0) disabled = true;
    if (motor.phase == STOPPING && stopStep >= 5) {
      motor.fresh = false;
      if (!disabled) motor.message = "NO CONFIRM";
      motor.phase = disabled && !strcmp(motor.message, "DISABLED") ? IDLE : FAULT;
    }
    int phase = motor.phase;
    int speed = motor.target;
    portEXIT_CRITICAL(&guard);

    expecting = phase == ARMING || phase == ACTIVE;
    if (phase != STOPPING) { stopStep = 0; disabled = false; }
    if (!expecting) { misses = 0; enabling = false; }
    if (expecting || phase == STOPPING) {
      uint8_t code = 0;
      if (phase == ARMING && !enabling) { code = 0xfc; enabling = true; }
      if (phase == STOPPING && stopStep++ >= 1) code = 0xfd;
      // A direction change must pass through a zero-speed command.
      static int last = 0;
      if (phase != ACTIVE || speed * last < 0) speed = 0;
      if (sendDM(code, speed)) last = speed;
      else if (expecting) {
        portENTER_CRITICAL(&guard);
        stopLocked("CAN ERROR");
        portEXIT_CRITICAL(&guard);
      }
    }
    vTaskDelayUntil(&next, pdMS_TO_TICKS(20));
  }
}

// A single landscape page. Render small strips to keep RAM and SPI traffic low.
void caption(int x, int y, int scale, uint16_t color, const char *s) {
  strip.setCursor(x, y);
  strip.setTextSize(scale);
  strip.setTextColor(color);
  strip.print(s);
}
void flushStrip(int y, int h) {
  lcd.draw16bitRGBBitmap(0, y, strip.getFramebuffer(), W, h);
  strip.fillScreen(BG);
}

void page() {
  static int prevPhase=-1, prevTarget=99;
  static bool prevLink=false;
  portENTER_CRITICAL(&guard);
  Motor m = motor;
  bool linked = stationPresent;
  portEXIT_CRITICAL(&guard);
  char buf[40];
  bool first = prevPhase < 0;
  strip.fillScreen(BG);
  if (first || linked != prevLink) {
    caption(8, 4, 3, INK, "DM4310");
    caption(8, 38, 2, INK, "Velocity control");

    flushStrip(0,60);
    prevLink=linked;
  }
  float loss = m.requests ? 100.0f*m.missed/m.requests : 0;
  snprintf(buf,sizeof(buf),"CAN1 2M   LOSS %5.1f%%", loss);
  caption(8, 2, 2, INK, buf);
  snprintf(buf,sizeof(buf),"%+d",m.target);
  caption(8, 25, 4, INK, buf);
  caption(87,35,2,INK,"rad/s");
  if (m.fresh) snprintf(buf,sizeof(buf),"FB %+.1f",m.actual);
  else strcpy(buf,"FB --");
  caption(177, 34, 2, INK, buf);
  flushStrip(60,60);
  if (prevTarget!=m.target || prevPhase!=m.phase) {
    int thumb=160+13*m.target;
    strip.fillRoundRect(24, 12, 272, 12, 6, PALE);
    strip.fillRect(min(160,thumb), 12, abs(thumb-160), 12, GREEN);
    strip.fillCircle(thumb,18,16,m.phase==ACTIVE?GREEN:0x94b2);
    strip.fillCircle(thumb,18,7,BG);
    caption(10,39,2,INK,"-10");
    caption(282,39,2,INK,"+10");
    caption(160-6*int(strlen(m.message)),39,2,m.phase==FAULT?RED:INK,m.message);
    flushStrip(120,57);
    bool running=m.phase==ACTIVE || m.phase==ARMING;
    strip.fillRoundRect(6, 4, 176, 54, 12, running?RED:GREEN);
    strip.fillRoundRect(188, 4, 126, 54, 12, INK);
    caption(running?31:40,20,3,running?BG:INK,running?"DISABLE":"ENABLE");
    caption(215,20,3,BG,"STOP");
    flushStrip(177,63);
    prevTarget=m.target; prevPhase=m.phase;
  }
}

void pollTouch() {
  static bool down=false, sliding=false;
  static uint32_t lastGood;
  uint8_t b[6];
  if (!readTouch(0x814E,b,sizeof(b))) {
    if (millis()-lastGood > 250) {
      down=sliding=false;
      portENTER_CRITICAL(&guard);
      if (motor.phase==ACTIVE || motor.phase==ARMING) stopLocked("TOUCH ERROR");
      portEXIT_CRITICAL(&guard);
    }
    return;
  }
  lastGood=millis();
  if (!(b[0]&0x80)) return;
  Wire.beginTransmission(touchAddress);
  Wire.write(uint8_t(0x81)); Wire.write(uint8_t(0x4e)); Wire.write(uint8_t(0));
  if (Wire.endTransmission()) return;
  if ((b[0]&15)!=1) { down=(b[0]&15)!=0; sliding=false; return; }
  int u=b[2]|(b[3]<<8), v=b[4]|(b[5]<<8);
  if (u>=rawW || v>=rawH) return;
  bool portrait=rawH>rawW;
  int x=(portrait?v:u)*319/((portrait?rawH:rawW)-1);
  int y=(portrait?u:v)*239/((portrait?rawW:rawH)-1);
  if (FLIP_X) x=319-x;
  if (FLIP_Y) y=239-y;
  if (!down) {
    down=true;
    sliding=(y>=116 && y<=164);
    if (y>=181 && x>=188) control(4,0,LOCAL,0);
    else if (y>=181 && x<=181) {
      portENTER_CRITICAL(&guard);
      bool enable=motor.phase==IDLE || motor.phase==FAULT;
      uint32_t epoch=motor.epoch;
      portEXIT_CRITICAL(&guard);
      control(enable?1:0,0,LOCAL,epoch);
    }
  }
  if (sliding) control(2, constrain(int(lroundf((x-160)/13.0f)),-LIMIT,LIMIT),LOCAL,0);
}

void setup() {
  Wire.begin(23,24,400000);
  while (!panelStart()) delay(500);
  if (!strip.begin() || !findTouch() || !initCAN()) {
    lcd.setTextSize(3); lcd.setTextColor(RED); lcd.setCursor(12,90);
    lcd.print("Check touch/CAN");
    while (true) delay(500);
  }
  strip.setTextWrap(false);
  motor.epoch = esp_random() & 0x3fffffff;
  screenTick=millis();
  canReady=true;
  if (xTaskCreate(motorTask,"CAN1",5120,nullptr,4,nullptr)!=pdPASS) {
    canReady=false;
    lcd.setTextSize(3);lcd.setTextColor(RED);lcd.print("Task error");
    while (true) delay(500);
  }

  page();
}

void loop() {
  static uint32_t drawTime;
  screenTick=millis();
  pollTouch();
  if (millis()-drawTime>=80) {
    drawTime=millis();
    page();
  }
  delay(8);
}
```

</details>

- **Demostración**

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/canfd_dm.gif" style={{width:600, height:'auto'}}/></div>

El motor debería cambiar de velocidad y dirección al mover el control deslizante. Compara la velocidad objetivo con la velocidad medida (**FB**) y supervisa la pérdida de retroalimentación CAN (**LOSS**). Desconecta la alimentación si se interrumpe la retroalimentación o la consola informa de un fallo.

## Controla el DM4310 mediante Wi-Fi de 5 GHz

Wi-Fi es una tecnología de redes inalámbricas que utiliza ondas de radio para intercambiar datos en una red local. En la banda de 5 GHz, un punto de acceso selecciona un canal de radio y anuncia el nombre de su red (SSID). Un teléfono o una computadora pueden conectarse a la red y comunicarse con un servidor web local sin conexión a Internet. Entre sus aplicaciones habituales se incluyen la configuración inalámbrica de dispositivos, el control remoto y la supervisión en tiempo real.

En este experimento, XIAO Console for CAN aloja una página de control mediante Wi-Fi de 5 GHz. Puedes ajustar la velocidad del motor DM4310 con el control deslizante de la pantalla táctil o desde un navegador. La consola envía comandos mediante CAN FD y muestra la velocidad medida y la pérdida de retroalimentación CAN en ambas interfaces.

<div className="table-center">
  <table align="center">
    <tr>
      <th style={{width:'33%'}}>XIAO Console for CAN</th>
      <th style={{width:'33%'}}>Adaptador CA/CC de 24 V y 15 A, 3 en 1 (incluye enchufes CN, US y EU)</th>
      <th style={{width:'33%'}}>Damiao DM-J4310-2EC V1.1 (24 V)</th>
    </tr>
    <tr>
      <td style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/XIAO-Console-for-CAN.jpg" alt="XIAO Console for CAN" style={{width:400, maxWidth:'100%', height:'auto'}} /></td>
      <td style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/cdn-cgi/image/format=auto%2Cwidth=750%2Cquality=75/media/catalog/product/2/0/20260602-145932.jpg" alt="AC/DC Adapter 24V 15A 3-in-1(CN, US, EU Plugs Included)" style={{width:400, maxWidth:'100%', height:'auto'}} /></td>
      <td style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/robotics/Actuator/damiao/damiao.png" alt="Damiao DM-J4310-2EC V1.1 (24 V)" style={{width:400, maxWidth:'100%', height:'auto'}} /></td>
    </tr>
    <tr>
      <td><div className="get_one_now_container" style={{textAlign:'center'}}>
        <a className="get_one_now_item" href="https://www.seeedstudio.com/XIAO-Console-for-CAN-p-7085.html" target="_blank" rel="noopener noreferrer">
          <strong style={{color:'#FFFFFF'}}>Consigue uno ahora 🖱️</strong>
        </a>
      </div></td>
      <td><div className="get_one_now_container" style={{textAlign:'center'}}>
        <a className="get_one_now_item" href="https://www.seeedstudio.com/AC-DC-Power-Adapter-IEC-60320-C14-XT30-Female-24V-4-5A-1200mm-L190-W92-5-H36mm-p-6764.html" target="_blank" rel="noopener noreferrer">
          <strong style={{color:'#FFFFFF'}}>Consigue uno ahora 🖱️</strong>
        </a>
      </div></td>
      <td><div className="get_one_now_container" style={{textAlign:'center'}}>
        <a className="get_one_now_item" href="https://www.seeedstudio.com/Damiao-4310-Actuator-Motor-p-6823.html" target="_blank" rel="noopener noreferrer">
          <strong style={{color:'#FFFFFF'}}>Consigue uno ahora 🖱️</strong>
        </a>
      </div></td>
    </tr>
  </table>
</div>

:::caution
Utiliza **24 V CC** para este motor. Sujeta el motor sin carga, mantén el eje despejado y deja el interruptor de alimentación al alcance.
:::

**Preparación del software**

1. Sigue los pasos 1 y 2 del [experimento CAN FD](#controla-el-dm4310-mediante-can-fd) para configurar y conectar el motor con **ID CAN** `0x01`, **ID maestro** `0x11` y una velocidad de datos CAN FD de **2 Mbit/s** (selecciona `2M`). Sujeta el motor sin carga y deja el interruptor de alimentación al alcance.
2. Utiliza **Library Manager** en la barra lateral de Arduino IDE para instalar **GFX Library for Arduino** si es necesario. Carga el sketch de Wi-Fi que aparece a continuación. Conecta un dispositivo a **XIAO Console for CAN** con la contraseña **12345678**. Mantén la conexión aunque el dispositivo indique que no tiene acceso a Internet.
3. Abre en un navegador la dirección IP que aparece en la consola mediante HTTP, por ejemplo `http://192.168.4.1/`.
4. Pulsa **Enable** en la pantalla táctil o en el navegador. Arrastra cualquiera de los controles deslizantes para ajustar la velocidad de **-10 a +10 rad/s** en incrementos de **1 rad/s**. Los valores negativos invierten el sentido de giro.
5. Ambos controles deslizantes muestran la velocidad objetivo más reciente. Pulsa **Stop** en cualquiera de las interfaces para solicitar una velocidad cero o **Disable** para desactivar el accionamiento.

:::caution
Utiliza el punto de acceso de demostración únicamente en una zona de pruebas aislada. Una vez que actives el motor o cambies su velocidad en el navegador, mantén la página abierta y visible. La consola solicita una parada y desactiva el accionamiento si se agota el tiempo de espera de la señal de actividad del navegador, incluso después de un ajuste en la pantalla táctil. Mantén accesible el dispositivo físico de desconexión de la alimentación.
:::

<details>
<summary>control_dm4310_over_5_ghz_wi-fi.ino</summary>

```cpp
/**
 * @brief Control a DM4310 motor from the touchscreen or a 5 GHz Wi-Fi web page.
 *
 * Both sliders share a target speed from -10 to +10 rad/s in 1 rad/s steps.
 * Either interface can enable, stop, or disable the motor.
 */

#define WEB_DEMO 1
#include <WiFi.h>
#include <WebServer.h>
#include <esp_wifi.h>
// XIAO Console for CAN V1.01 | DM-J4310-2EC (24 V) | Arduino-ESP32 3.3.11
// Install GFX Library for Arduino. Configure velocity mode (3), CAN ID 0x01,
// Master ID 0x11, CAN FD 2M, VMAX 30 rad/s and a 100 ms motor-side CAN watchdog first.
// Use a secured, unloaded motor and a physical power disconnect. No auto-enable.
// No settings are written to the motor. Zero speed still applies holding torque.
#include <Arduino.h>
#include <Wire.h>
#include <Arduino_GFX_Library.h>
#include <esp_twai.h>
#include <esp_twai_onchip.h>
#include <esp_system.h>
Arduino_ESP32SPI spi(D2, D3, D8, D10, -1);
Arduino_ST7789 lcd(&spi, -1, 3, true, 240, 320);
constexpr int W=320, H=240, LIMIT=10;
constexpr uint8_t PCA=0x21;
constexpr uint16_t BG=0xffff, INK=0x1924, GREEN=0x8e03, PALE=0xe7b9, RED=0xb184;
constexpr uint32_t MOTOR_ID = 0x01, MASTER_ID = 0x11;
constexpr uint32_t CMD_ID = 0x200 + MOTOR_ID; // Velocity mode: 0x201
constexpr uint32_t FB_ID = MASTER_ID;
constexpr float VMAX=30.0f;
uint8_t touchAddress;
int rawW=240, rawH=320;
constexpr bool FLIP_X=true, FLIP_Y=false; // ST7789 landscape rotation 3
Arduino_Canvas strip(W, 64, nullptr);
bool writeIO(uint8_t reg, uint8_t value) {
  Wire.beginTransmission(PCA);
  Wire.write(reg);
  Wire.write(value);
  return Wire.endTransmission() == 0;
}

bool readTouch(uint16_t reg, uint8_t *dst, size_t len) {
  Wire.beginTransmission(touchAddress);
  Wire.write(uint8_t(reg >> 8));
  Wire.write(uint8_t(reg));
  if (Wire.endTransmission(false) || Wire.requestFrom(touchAddress, len) != len) return false;
  for (size_t i = 0; i < len; ++i) dst[i] = Wire.read();
  return true;
}

bool panelStart() {
  // P00 resets the LCD, P01 resets the GT911, and P05 enables the backlight.
  // Preload these three outputs low. Leave the other port 0 pins as inputs.
  if (!writeIO(2, 0xdc) || !writeIO(6, 0xdc)) return false;
  pinMode(D1, OUTPUT);
  digitalWrite(D1, LOW); // Choose GT911 address 0x5D during reset.
  delay(25);
  if (!writeIO(2, 0xdf)) return false;
  delay(60);
  pinMode(D1, INPUT);
  delay(100);
  if (!lcd.begin(40000000)) return false;
  lcd.fillScreen(BG);
  return writeIO(2, 0xff);
}

bool findTouch() {
  // Read the native resolution instead of assuming a particular GT911 configuration.
  for (uint8_t addr : {0x5D, 0x14}) {
    touchAddress = addr;
    uint8_t b[4];
    if (!readTouch(0x8048, b, 4)) continue;
    int w = b[0] | (b[1] << 8), h = b[2] | (b[3] << 8);
    if (w < 100 || h < 100 || w > 4096 || h > 4096) continue;
    rawW = w; rawH = h;
    return true;
  }
  return false;
}


// Both sliders share one target. The browser ID only tracks the watchdog.
enum Phase { IDLE, ARMING, ACTIVE, STOPPING, FAULT };
struct Motor {
  int phase = IDLE;
  int target = 0;
  float actual = 0;
  bool fresh = false;
  uint32_t watchdogClient = 0, epoch = 1, heartbeat = 0;
  uint32_t requests = 0, missed = 0;
  const char *message = "DISABLED";
};
Motor motor;
portMUX_TYPE guard = portMUX_INITIALIZER_UNLOCKED;
volatile uint32_t screenTick;
volatile bool stationPresent;
bool canReady = false, apReady = false;
char addressText[20] = "";
constexpr uint32_t LOCAL = 1;


// Caller holds guard. Stop always wins, including a stop from the other interface.
void stopLocked(const char *reason) {
  motor.target = 0;
  motor.watchdogClient = 0;
  motor.phase = STOPPING;
  motor.message = reason;
  ++motor.epoch;
}

bool control(int action, int speed, uint32_t source, uint32_t epoch) {
  // Stop and disable take priority even if a slider request is in flight.
  bool ok = false;
  portENTER_CRITICAL(&guard);
  if (canReady && action == 0) {
    if (motor.phase != STOPPING) stopLocked("DISABLED");
    ok = true;
  } else if (canReady && action == 4) {
    motor.target = 0;
    ++motor.epoch; // Discard pre-stop slider events on both interfaces.
    ok = true;
  } else if (canReady && epoch == motor.epoch && (source == LOCAL || stationPresent)) {
    if (action == 1 && (motor.phase == IDLE || motor.phase == FAULT)) {
      uint32_t newEpoch = motor.epoch + 1;
      motor = Motor{};
      motor.phase = ARMING;
      motor.message = "STARTING";
      motor.epoch = newEpoch;
      ok = true;
    } else if (action == 2 && motor.phase == ACTIVE && abs(speed) <= LIMIT) {
      motor.target = speed;
      ok = true;
    } else if (action == 3 && source == motor.watchdogClient) {
      ok = true;
    }
    // Local adjustments never cancel a running browser watchdog.
    if (ok && source != LOCAL) {
      motor.watchdogClient = source;
      motor.heartbeat = millis();
    }
  }
  portEXIT_CRITICAL(&guard);
  return ok;
}

twai_node_handle_t node;
QueueHandle_t replies;
twai_frame_t tx = {};
uint8_t bytesOut[8];
volatile bool pending = false;

// Only accept matching CAN FD feedback from the configured motor.
bool IRAM_ATTR receiveFrame(twai_node_handle_t h, const twai_rx_done_event_data_t *, void *) {
  uint8_t data[64];
  twai_frame_t f = {};
  f.buffer = data;
  f.buffer_len = sizeof(data);
  BaseType_t wake = pdFALSE;
  if (twai_node_receive_from_isr(h, &f) == ESP_OK && f.header.id == FB_ID &&
      !f.header.ide && !f.header.rtr && f.header.fdf && f.header.dlc == 8 &&
      (data[0] & 0x0F) == MOTOR_ID) xQueueOverwriteFromISR(replies, data, &wake);
  return wake == pdTRUE;
}

bool IRAM_ATTR sentFrame(twai_node_handle_t, const twai_tx_done_event_data_t *, void *) {
  pending = false;
  return false;
}

bool initCAN() {
  replies = xQueueCreate(1, 8);
  if (!replies) return false;
  twai_onchip_node_config_t cfg = {};
  cfg.io_cfg.tx = GPIO_NUM_5;
  cfg.io_cfg.rx = GPIO_NUM_3;
  cfg.io_cfg.quanta_clk_out = cfg.io_cfg.bus_off_indicator = GPIO_NUM_NC;
  cfg.bit_timing.bitrate = 1000000;  // Arbitration phase
  cfg.data_timing.bitrate = 2000000; // Data phase (2M)
  cfg.fail_retry_cnt = 0;
  cfg.tx_queue_depth = 2;
  twai_event_callbacks_t cb = {};
  cb.on_rx_done = receiveFrame;
  cb.on_tx_done = sentFrame;
  // P10 low enables CAN FD1. P11 high keeps CAN FD2 in standby.
  return twai_new_node_onchip(&cfg, &node) == ESP_OK &&
         twai_node_register_event_callbacks(node, &cb, nullptr) == ESP_OK &&
         twai_node_enable(node) == ESP_OK && writeIO(3, 0xfe) && writeIO(7, 0xfc);
}

// The driver borrows the frame until on_tx_done. Never queue stale speeds.
bool sendDM(uint8_t special, float speed) {
  if (pending) return false;
  tx.header.id = CMD_ID;
  tx.header.fdf = 1;
  tx.header.brs = 1;
  tx.buffer = bytesOut;
  tx.header.dlc = tx.buffer_len = special ? 8 : 4;
  if (special) {
    memset(bytesOut, 0xff, 7);
    bytesOut[7] = special;
  } else {
    memcpy(bytesOut, &speed, 4); // IEEE 754 little-endian rad/s
  }
  pending = true;
  if (twai_node_transmit(node, &tx, 0) == ESP_OK) return true;
  pending = false;
  return false;
}

// A dedicated task keeps the 20 ms CAN schedule independent of HTTP and SPI.
// Loss is the percentage of active requests without a matching feedback frame
// in their 20 ms window. It is not a measurement of Wi-Fi packet loss.
void motorTask(void *) {
  TickType_t next = xTaskGetTickCount();
  int misses = 0, stopStep = 0;
  bool expecting = false, enabling = false, disabled = false;
  for (;;) {
    uint8_t d[8];
    bool got = xQueueReceive(replies, d, 0) == pdTRUE;
    int state = got ? d[0] >> 4 : -1;
    portENTER_CRITICAL(&guard);
    if (expecting && (motor.phase == ARMING || motor.phase == ACTIVE)) {
      motor.requests++;
      if (got) {
        misses = 0;
        int raw = (int(d[3]) << 4) | (d[4] >> 4);
        motor.actual = (raw * (2 * VMAX) / 4095.0f) - VMAX;
        motor.fresh = true;
        if (state == 1) {
          motor.phase = ACTIVE;
          motor.message = "ENABLED";
        } else stopLocked("MOTOR FAULT");
      } else {
        ++motor.missed;
        motor.fresh = false;
        if (++misses >= 4) stopLocked("NO FEEDBACK");
      }
    }
    if (motor.phase == ARMING || motor.phase == ACTIVE) {
      uint32_t now = millis();
      if (now - screenTick > 500) stopLocked("UI TIMEOUT");
      else if (motor.watchdogClient != 0 && (!stationPresent || now - motor.heartbeat > 800))
        stopLocked("LINK LOST");
    }
    if (motor.phase == STOPPING && stopStep >= 2 && state == 0) disabled = true;
    if (motor.phase == STOPPING && stopStep >= 5) {
      motor.fresh = false;
      if (!disabled) motor.message = "NO CONFIRM";
      motor.phase = disabled && !strcmp(motor.message, "DISABLED") ? IDLE : FAULT;
    }
    int phase = motor.phase;
    int speed = motor.target;
    portEXIT_CRITICAL(&guard);

    expecting = phase == ARMING || phase == ACTIVE;
    if (phase != STOPPING) { stopStep = 0; disabled = false; }
    if (!expecting) { misses = 0; enabling = false; }
    if (expecting || phase == STOPPING) {
      uint8_t code = 0;
      if (phase == ARMING && !enabling) { code = 0xfc; enabling = true; }
      if (phase == STOPPING && stopStep++ >= 1) code = 0xfd;
      // A direction change must pass through a zero-speed command.
      static int last = 0;
      if (phase != ACTIVE || speed * last < 0) speed = 0;
      if (sendDM(code, speed)) last = speed;
      else if (expecting) {
        portENTER_CRITICAL(&guard);
        stopLocked("CAN ERROR");
        portEXIT_CRITICAL(&guard);
      }
    }
    vTaskDelayUntil(&next, pdMS_TO_TICKS(20));
  }
}

// A single landscape page. Render small strips to keep RAM and SPI traffic low.
void caption(int x, int y, int scale, uint16_t color, const char *s) {
  strip.setCursor(x, y);
  strip.setTextSize(scale);
  strip.setTextColor(color);
  strip.print(s);
}
void flushStrip(int y, int h) {
  lcd.draw16bitRGBBitmap(0, y, strip.getFramebuffer(), W, h);
  strip.fillScreen(BG);
}

void page() {
  static int prevPhase=-1, prevTarget=99;
  static bool prevLink=false;
  portENTER_CRITICAL(&guard);
  Motor m = motor;
  bool linked = stationPresent;
  portEXIT_CRITICAL(&guard);
  char buf[40];
  bool first = prevPhase < 0;
  strip.fillScreen(BG);
  if (first || linked != prevLink) {
#if WEB_DEMO
    caption(8, 2, 2, INK, "XIAO Console for CAN");
    caption(8, 22, 2, INK, "Key: 12345678");
    if (!apReady) strcpy(buf,"5 GHz AP ERROR");
    else if (linked) snprintf(buf,sizeof(buf),"IP: %s",addressText);
    else strcpy(buf,"5 GHz  |  Waiting...");
    caption(8, 42, 2, apReady ? INK : RED, buf);
#else
    caption(8, 4, 3, INK, "DM4310");
    caption(8, 38, 2, INK, "Velocity control");
#endif
    flushStrip(0,60);
    prevLink=linked;
  }
  float loss = m.requests ? 100.0f*m.missed/m.requests : 0;
  snprintf(buf,sizeof(buf),"CAN1 2M   LOSS %5.1f%%", loss);
  caption(8, 2, 2, INK, buf);
  snprintf(buf,sizeof(buf),"%+d",m.target);
  caption(8, 25, 4, INK, buf);
  caption(87,35,2,INK,"rad/s");
  if (m.fresh) snprintf(buf,sizeof(buf),"FB %+.1f",m.actual);
  else strcpy(buf,"FB --");
  caption(177, 34, 2, INK, buf);
  flushStrip(60,60);
  if (prevTarget!=m.target || prevPhase!=m.phase) {
    int thumb=160+13*m.target;
    strip.fillRoundRect(24, 12, 272, 12, 6, PALE);
    strip.fillRect(min(160,thumb), 12, abs(thumb-160), 12, GREEN);
    strip.fillCircle(thumb,18,16,m.phase==ACTIVE?GREEN:0x94b2);
    strip.fillCircle(thumb,18,7,BG);
    caption(10,39,2,INK,"-10");
    caption(282,39,2,INK,"+10");
    caption(160-6*int(strlen(m.message)),39,2,m.phase==FAULT?RED:INK,m.message);
    flushStrip(120,57);
    bool running=m.phase==ACTIVE || m.phase==ARMING;
    strip.fillRoundRect(6, 4, 176, 54, 12, running?RED:GREEN);
    strip.fillRoundRect(188, 4, 126, 54, 12, INK);
    caption(running?31:40,20,3,running?BG:INK,running?"DISABLE":"ENABLE");
    caption(215,20,3,BG,"STOP");
    flushStrip(177,63);
    prevTarget=m.target; prevPhase=m.phase;
  }
}

void pollTouch() {
  static bool down=false, sliding=false;
  static uint32_t dragEpoch;
  static int lastStep;
  static uint32_t lastGood;
  uint8_t b[6];
  if (!readTouch(0x814E,b,sizeof(b))) {
    if (millis()-lastGood > 250) {
      down=sliding=false;
      portENTER_CRITICAL(&guard);
      if (motor.phase==ACTIVE || motor.phase==ARMING) stopLocked("TOUCH ERROR");
      portEXIT_CRITICAL(&guard);
    }
    return;
  }
  lastGood=millis();
  if (!(b[0]&0x80)) return;
  Wire.beginTransmission(touchAddress);
  Wire.write(uint8_t(0x81)); Wire.write(uint8_t(0x4e)); Wire.write(uint8_t(0));
  if (Wire.endTransmission()) return;
  if ((b[0]&15)!=1) { down=(b[0]&15)!=0; sliding=false; return; }
  int u=b[2]|(b[3]<<8), v=b[4]|(b[5]<<8);
  if (u>=rawW || v>=rawH) return;
  bool portrait=rawH>rawW;
  int x=(portrait?v:u)*319/((portrait?rawH:rawW)-1);
  int y=(portrait?u:v)*239/((portrait?rawW:rawH)-1);
  if (FLIP_X) x=319-x;
  if (FLIP_Y) y=239-y;
  if (!down) {
    down=true;
    portENTER_CRITICAL(&guard);
    sliding=(y>=116 && y<=164 && motor.phase==ACTIVE);
    dragEpoch=motor.epoch;
    portEXIT_CRITICAL(&guard);
    lastStep=LIMIT+1;
    if (y>=181 && x>=188) control(4,0,LOCAL,0);
    else if (y>=181 && x<=181) {
      portENTER_CRITICAL(&guard);
      bool enable=motor.phase==IDLE || motor.phase==FAULT;
      uint32_t epoch=motor.epoch;
      portEXIT_CRITICAL(&guard);
      control(enable?1:0,0,LOCAL,epoch);
    }
  }
  if (sliding) {
    int step=constrain(int(lroundf((x-160)/13.0f)),-LIMIT,LIMIT);
    if (step!=lastStep) sliding=control(2,step,LOCAL,dragEpoch);
    lastStep=step;
  }
}

// A self-contained local page. No router, external scripts or internet required.
// The demo password is public. Operate only on an isolated bench network.
WebServer server(80);
const char SSID[] = "XIAO Console for CAN";
const char KEY[] = "12345678";
static const char html[] PROGMEM = R"PAGE(<!doctype html>
<html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>DM4310 | XIAO Console for CAN</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#fff;color:#19271f;font:600 17px system-ui}
main{margin:auto;max-width:520px;padding:5vh 6%}header,section,footer{display:flex;justify-content:space-between;align-items:center;gap:10px}
header{padding-bottom:20px;border-bottom:1px solid #dce6dc}small{color:#48614f}h1{font-size:28px;margin:0}
#state{color:#476522;text-align:right}article{text-align:center;margin:30px 0}
output{font-size:clamp(54px,14vw,84px);letter-spacing:-3px}input{width:100%;accent-color:#8fc31f;height:54px;touch-action:none}
section{font-size:15px}aside{background:#f1f6eb;margin:26px 0;padding:18px;border-radius:18px;line-height:2}
button{font:700 20px system-ui;flex:1;border:none;background:#8fc31f;color:#172619;min-height:64px;border-radius:16px}
button.on{color:white;background:#b52832}#stop{color:white;background:#19271f}button:disabled{opacity:.45}
</style>
<main><header><div><small>XIAO Console for CAN</small><h1>DM4310</h1></div><span id="state">Connecting</span></header>
<article><output id="value">0</output> rad/s</article>
<input type="range" aria-label="Speed in radians per second" min="-10" max="10" step="1" value="0" id="slider" disabled>
<section><span>-10</span><span>0</span><span>+10</span></section>
<aside><section>Motor speed <b id="actual">--</b></section>
<section>CAN FD1 <b>2 Mbit/s</b></section>
<section>Feedback loss <b id="loss">--</b></section></aside>
<footer><button id="arm" disabled>Enable</button><button id="stop">Stop</button></footer>
<p><small>Stop requests zero speed. Disable releases the motor.</small></p></main>
<script>
const el=id=>document.getElementById(id), range=el('slider'), arm=el('arm');
const client=crypto.getRandomValues(new Uint32Array(1))[0] % 1000000000 + 2;
let epoch=0, active=false, watching=false, pending=null;
let priority=null, flight=null;
function queue(action,v=0){
  if(action===0 || action===4){
    // Disable supersedes Stop. Neither can be replaced by a slider event.
    if(priority && (priority.action===0 || action===4))return;
    priority={action,v:0,e:epoch};
    pending=null;
    range.disabled=true;range.value=0;el('value').textContent=0;
    // Ignore any late response, even if abort races with a completed fetch.
    if(flight){flight.abort();flight=null}
  }else{
    if(priority)return;
    pending={action,v,e:epoch};
  }
  update();
}
// A stop invalidates a drag already in progress. Release before restarting.
let dragEpoch=null;
range.onpointerdown=()=>{dragEpoch=epoch};
window.addEventListener('pointerup',()=>{dragEpoch=null});
window.addEventListener('pointercancel',()=>{dragEpoch=null});
range.oninput=()=>{if(!range.disabled && (dragEpoch===null || dragEpoch===epoch)){el('value').textContent=range.value;queue(2,+range.value)}};
arm.onclick=()=>{arm.disabled=true;queue(active?0:1)};
el('stop').onclick=()=>queue(4);
async function update(){
  if(flight || (document.hidden && !priority))return;
  const q=priority || pending || {action:watching?3:5,v:0,e:epoch};
  pending=null;
  const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),500);
  flight=abort;
  try{
    const r=await fetch('/api',{method:'POST',headers:{'X-Console':'1'},
      body:new URLSearchParams({id:client,e:q.e,a:q.action,v:q.v}),signal:abort.signal,
      keepalive:q===priority});
    if(!r.ok)throw Error();
    const s=await r.json();
    if(flight!==abort)return;
    if(q===priority){
      // A successful HTTP response alone does not confirm command acceptance.
      if(!s.accepted)throw Error('Command not accepted');
      priority=null;
    }
    if(epoch!==s.e && pending?.action===2) pending=null;
    epoch=s.e;active=s.p===1||s.p===2;watching=s.watching;
    el('state').textContent=s.state;
    el('actual').textContent=s.fb===null?'--':s.fb.toFixed(1)+' rad/s';
    el('loss').textContent=s.loss===null?'--':s.loss.toFixed(1)+'%';
    arm.textContent=active?'Disable':'Enable';arm.classList.toggle('on',active);
    arm.disabled=s.p===3||pending!==null;
    range.disabled=s.p!==2||pending?.action===4||pending?.action===0;
    if(!pending){range.value=s.speed;el('value').textContent=s.speed}
  }catch(error){
    if(flight!==abort)return;
    // Drop stale speed/enable requests, but retry safety commands on the next tick.
    pending=null;arm.disabled=range.disabled=true;
    el('state').textContent='Link lost';el('actual').textContent='--';
  }finally{
    clearTimeout(timer);
    if(flight===abort){
      flight=null;
      if(pending)setTimeout(update,20);
    }
  }
}
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){
    pending=null;
    if(watching && priority?.action!==0)queue(0);
    else if(priority)update();
  }else update();
});
setInterval(update,150);update();
</script></html>)PAGE";

// Reject cross-origin form posts. Both sliders update the same target.
void api() {
  if (server.header("X-Console")!="1" || !server.hasArg("a") ||
      !server.hasArg("id") || !server.hasArg("e") || !server.hasArg("v")) {
    server.send(400); return;
  }
  uint32_t id = server.arg("id").toInt();
  uint32_t epoch = server.arg("e").toInt();
  int a = server.arg("a").toInt(), v = server.arg("v").toInt();
  if (id<2 || id>1000000001 || a<0 || a>5 || v < -LIMIT || v>LIMIT ||
      String(a)!=server.arg("a") || String(v)!=server.arg("v")) {
    server.send(400); return;
  }
  // A stream of speed updates may keep the browser busy for longer than
  // the heartbeat interval. Each accepted update also proves the link is live.
  const bool accepted = a == 5 || control(a,v,id,epoch);
  portENTER_CRITICAL(&guard);
  Motor m=motor;
  portEXIT_CRITICAL(&guard);
  char fb[24]="null", loss[24]="null", json[280];
  if (m.fresh) snprintf(fb,sizeof(fb),"%.2f",m.actual);
  if (m.requests) snprintf(loss,sizeof(loss),"%.2f",100.0*m.missed/m.requests);
  snprintf(json,sizeof(json),
    R"JSON({"accepted":%s,"e":%lu,"p":%d,"watching":%s,"state":"%s","speed":%d,"fb":%s,"loss":%s})JSON",
    accepted?"true":"false",(unsigned long)m.epoch,m.phase,m.watchdogClient==id?"true":"false",m.message,m.target,fb,loss);
  server.sendHeader("Cache-Control","no-store");
  server.send(200,"application/json",json);
}

void webTask(void *) {
  for (;;) {
    server.handleClient();
    delay(2);
  }
}

void startAP() {
  WiFi.persistent(false);
  if (!WiFi.mode(WIFI_AP) || !WiFi.setBandMode(WIFI_BAND_MODE_5G_ONLY) ||
      !WiFi.softAP(SSID,KEY,36,0,1)) return;
  delay(200);
  uint8_t channel=0;
  wifi_second_chan_t secondary;
  if (esp_wifi_get_channel(&channel,&secondary)!=ESP_OK || channel!=36) {
    WiFi.softAPdisconnect(true);
    return;
  }
  WiFi.softAPIP().toString().toCharArray(addressText,sizeof(addressText));
  const char *headers[]={"X-Console"};
  server.collectHeaders(headers,1);
  server.on("/",HTTP_GET,[](){server.send_P(200,"text/html",html);});
  server.on("/api",HTTP_POST,api);
  server.begin();
  apReady=xTaskCreate(webTask,"HTTP",8192,nullptr,2,nullptr)==pdPASS;
}

void setup() {
  Wire.begin(23,24,400000);
  while (!panelStart()) delay(500);
  if (!strip.begin() || !findTouch() || !initCAN()) {
    lcd.setTextSize(3); lcd.setTextColor(RED); lcd.setCursor(12,90);
    lcd.print("Check touch/CAN");
    while (true) delay(500);
  }
  strip.setTextWrap(false);
  motor.epoch = esp_random() & 0x3fffffff;
  screenTick=millis();
  canReady=true;
  if (xTaskCreate(motorTask,"CAN1",5120,nullptr,4,nullptr)!=pdPASS) {
    canReady=false;
    lcd.setTextSize(3);lcd.setTextColor(RED);lcd.print("Task error");
    while (true) delay(500);
  }
#if WEB_DEMO
  startAP();
#endif
  page();
}

void loop() {
  static uint32_t drawTime;
  screenTick=millis();
  pollTouch();
  if (millis()-drawTime>=80) {
    drawTime=millis();
#if WEB_DEMO
    stationPresent=apReady && WiFi.softAPgetStationNum()>0;
#endif
    page();
  }
  delay(8);
}
```

</details>

- **Demostración**

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/canfd_5g.gif" style={{width:600, height:'auto'}}/></div>

La consola y el navegador muestran la velocidad objetivo, la velocidad medida y la pérdida de respuesta CAN. La pérdida es el porcentaje de solicitudes de control que no reciben la respuesta correspondiente del motor en un plazo de 20 ms.

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintos tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
