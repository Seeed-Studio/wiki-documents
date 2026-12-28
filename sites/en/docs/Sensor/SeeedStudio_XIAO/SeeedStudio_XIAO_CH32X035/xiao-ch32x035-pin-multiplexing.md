---
description: "Pin multiplexing guide for XIAO CH32X035 (WCH CH32X035G8U6 RISC-V) covering 18 digital I/Os, 17 PWM outputs, 10 ADC channels, hardware UART, I2C, and SPI."
title: Pin Multiplexing with Seeed Studio XIAO CH32X035
keywords:
  - Seeed Studio XIAO CH32X035
  - Arduino
  - GPIO
  - UART
  - I2C
  - SPI
image: https://files.seeedstudio.com/wiki/seeed_logo/logo_2023.png
slug: /xiao_ch32x035_pin_multiplexing
last_update:
  date: 12/01/2026
  author: Seraphina
createdAt: '2026-12-10'
url: https://wiki.seeedstudio.com/xiao_ch32x035_pin_multiplexing/
updatedAt: '2026-12-15'
---

# Pin Multiplexing with Seeed Studio XIAO CH32X035

<div style={{textAlign: 'center'}}>
  <img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-hero.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:600, maxWidth:'100%', height:'auto'}}/>
</div>

The Seeed Studio XIAO CH32X035 provides digital and analog pins, onboard LEDs, and hardware UART, I²C, and SPI interfaces. This guide demonstrates how to use these interfaces through practical examples.

## Hardware Overview

### XIAO CH32X035 Front

<div style={{textAlign:'center'}}><a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-front.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-front.png" alt="XIAO CH32X035 front pinout" loading="lazy" style={{width:1000,maxWidth:'100%',height:'auto'}}/></a></div>

### XIAO CH32X035 Back

<div style={{textAlign:'center'}}><a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-back.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-back.png" alt="XIAO CH32X035 back pinout" loading="lazy" style={{width:1000,maxWidth:'100%',height:'auto'}}/></a></div>

## Digital

The Seeed Studio XIAO CH32X035 provides digital I/O on D0 through D10. These examples use D0 to blink a Grove LED and D1 to read the Expansion Base for XIAO USER button.

### Hardware Preparation

<div class="table-center">
  <table align="center">
    <tr><th>Seeed Studio XIAO CH32X035</th><th>Grove Base for XIAO</th><th>Grove LED</th></tr>
    <tr><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:'auto', height:180, maxWidth:'100%', objectFit:'contain'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Grove-Shield-for-Seeeduino-XIAO/img/xiao_-Preview-25.png" alt="Grove Base for XIAO" style={{width:250, height:'auto'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comseeedfile2018-09bazaar939479_1040300054.jpg" alt="Grove LED" style={{width:250, height:'auto'}}/></div></td></tr>
    <tr><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-Shield-for-Seeeduino-XIAO-p-4621.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-Red-LED.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong></a></div></td></tr>
  </table>
</div>

- Seat the Seeed Studio XIAO CH32X035 on the Grove Base for XIAO.
- Connect the Grove LED to **A0/D0**.

<div style={{textAlign:'center'}}>{/* Image: grove-led-wiring.png. Grove LED connected to the A0/D0 Grove socket. */}</div>

### Software Implementation

Use the following sketch to blink the Grove LED on D0.

**Step 1.** Copy the sketch into Arduino IDE.

```cpp
void setup() {
  pinMode(D0, OUTPUT);
}

void loop() {
  digitalWrite(D0, HIGH);
  delay(500);
  digitalWrite(D0, LOW);
  delay(500);
}
```

**Step 2.** Hold **R** while connecting USB-C to power on, or hold **R** for about 2 seconds while a sketch that supports this feature is running. When **XIAO035BOOT** appears, click **Upload** in Arduino IDE. See [Enter upload mode with R](/xiao-ch32x035-getting-started#upload-with-r-button).

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

The external LED lights for about 500 ms and turns off for about 500 ms.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/pin-multiplexing/pm-01-grove-led-blink.gif" alt="Grove LED blinking" style={{width:480, height:'auto'}}/></div>

<!-- ### Hardware Preparation

<div class="table-center">
  <table align="center">
    <tr><th>Seeed Studio XIAO CH32X035</th><th>Seeed Studio Expansion Base for XIAO</th></tr>
    <tr><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:'auto', height:180, maxWidth:'100%', objectFit:'contain'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO-Expansion-Board/Update_pic/zheng1.jpg" alt="Seeed Studio Expansion Base for XIAO" style={{width:250, height:'auto'}}/></div></td></tr>
    <tr><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong></a></div></td></tr>
  </table>
</div>

Seat the Seeed Studio XIAO CH32X035 on the Seeed Studio Expansion Base for XIAO. Its active-low **USER** button connects to D1.

<div style={{textAlign:'center'}}>{/* Image: expansion-user-button.png. XIAO mounted on the Expansion Base for XIAO with the USER button and XIAO green LED labeled. */}</div>

### Software Implementation

Use the following sketch to read the base's USER button on D1.

**Step 1.** Copy the sketch into Arduino IDE.

```cpp
constexpr unsigned long debounceMs = 25;

bool lastReading;
bool stableReading;
unsigned long lastChange;

void setup() {
  pinMode(D1, INPUT_PULLUP);
  pinMode(LED_BUILTIN, OUTPUT);
  lastReading = digitalRead(D1);
  stableReading = lastReading;
  digitalWrite(LED_BUILTIN, stableReading);
  Serial.begin(115200);
}

void loop() {
  const bool reading = digitalRead(D1);
  const unsigned long now = millis();
  if (reading != lastReading) {
    lastReading = reading;
    lastChange = now;
  }
  if (reading != stableReading && now - lastChange >= debounceMs) {
    stableReading = reading;
    digitalWrite(LED_BUILTIN, stableReading);
    Serial.println(stableReading == LOW ? "Pressed" : "Released");
  }
}
```

**Step 2.** Hold **R** while connecting USB-C to power on, or hold **R** for about 2 seconds while a sketch that supports this feature is running. When **XIAO035BOOT** appears, click **Upload** in Arduino IDE. See [Enter upload mode with R](/xiao-ch32x035-getting-started#upload-with-r-button).

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

Hold the Expansion Base for XIAO **USER** button to light the XIAO green user LED. Release it to turn the LED off.

<div style={{textAlign:'center'}}>{/* Image: expansion-user-button-result.png. Green user LED lit while the Expansion Base for XIAO USER button is held. */}</div> -->

## Digital as PWM

The Seeed Studio Expansion Base for XIAO has a buzzer on D3. Press its USER button to play a tone.

### Hardware Preparation

<div class="table-center">
  <table align="center">
    <tr><th>Seeed Studio XIAO CH32X035</th><th>Seeed Studio Expansion Base for XIAO</th></tr>
    <tr><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:'auto', height:180, maxWidth:'100%', objectFit:'contain'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO-Expansion-Board/Update_pic/zheng1.jpg" alt="Seeed Studio Expansion Base for XIAO" style={{width:250, height:'auto'}}/></div></td></tr>
    <tr><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong></a></div></td></tr>
  </table>
</div>

Mount the Seeed Studio XIAO CH32X035 on the Seeed Studio Expansion Base for XIAO. The **USER** button uses D1 and the passive buzzer uses D3.

<div style={{textAlign:'center'}}>{/* Image: expansion-buzzer-location.png. Expansion Base for XIAO USER button and onboard buzzer locations. */}</div>

### Software Implementation

**Step 1.** Copy the sketch into Arduino IDE.

<details>
<summary>Arduino sketch</summary>

```cpp
constexpr unsigned int buzzerHz = 2700;
constexpr unsigned long debounceMs = 25;

bool lastReading;
bool stableReading;
unsigned long lastChange;

void setup() {
  pinMode(D1, INPUT_PULLUP);
  pinMode(D3, OUTPUT);
  digitalWrite(D3, LOW);
  lastReading = digitalRead(D1);
  stableReading = lastReading;
  if (stableReading == LOW) {
    tone(D3, buzzerHz);
  }
  Serial.begin(115200);
}

void loop() {
  const bool reading = digitalRead(D1);
  const unsigned long now = millis();
  if (reading != lastReading) {
    lastReading = reading;
    lastChange = now;
  }
  if (reading != stableReading && now - lastChange >= debounceMs) {
    stableReading = reading;
    if (stableReading == LOW) {
      tone(D3, buzzerHz);
    } else {
      noTone(D3);
      pinMode(D3, OUTPUT);
      digitalWrite(D3, LOW);
    }
    Serial.println(stableReading == LOW ? "Pressed" : "Released");
  }
}
```

</details>

**Step 2.** Hold **R** while connecting USB-C to power on, or hold **R** for about 2 seconds while a sketch that supports this feature is running. When **XIAO035BOOT** appears, click **Upload** in Arduino IDE. See [Enter upload mode with R](/xiao-ch32x035-getting-started#upload-with-r-button).

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

Repeatedly press and release **USER**. The buzzer sounds while you hold the button and stops when you release it.

<div style={{textAlign:'center'}}>{/* Image: expansion-buzzer-result.gif. Show the USER button being pressed and released. */}</div>

## Analog

The Seeed Studio XIAO CH32X035 provides A0 through A3 for external analog input. The example reads A0 and prints the 12-bit ADC value to the Serial Monitor.

### Hardware Preparation

<div class="table-center">
  <table align="center">
    <tr><th>Seeed Studio XIAO CH32X035</th><th>Grove Base for XIAO</th><th>Grove Rotary Angle Sensor</th></tr>
    <tr><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:'auto', height:180, maxWidth:'100%', objectFit:'contain'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Grove-Shield-for-Seeeduino-XIAO/img/xiao_-Preview-25.png" alt="Grove Base for XIAO" style={{width:250, height:'auto'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Grove-Rotary_Angle_Sensor/img/rotary.jpg" alt="Grove Rotary Angle Sensor" style={{width:250, height:'auto'}}/></div></td></tr>
    <tr><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-Shield-for-Seeeduino-XIAO-p-4621.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-Rotary-Angle-Sensor.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong></a></div></td></tr>
  </table>
</div>

- Mount the Seeed Studio XIAO CH32X035 on the Grove Base for XIAO.
- Connect the rotary angle sensor to **A0/D0**.

<div style={{textAlign:'center'}}>{/* Image: rotary-a0-wiring.png. Rotary angle sensor plugged into the A0/D0 Grove socket. */}</div>

### Software Implementation

**Step 1.** Copy the sketch into Arduino IDE.

```cpp
void setup() {
  Serial.begin(115200);
  analogReadResolution(12);
}

void loop() {
  Serial.print("A0: ");
  Serial.println(analogRead(A0));
  delay(250);
}
```

**Step 2.** Hold **R** while connecting USB-C to power on, or hold **R** for about 2 seconds while a sketch that supports this feature is running. When **XIAO035BOOT** appears, click **Upload** in Arduino IDE. See [Enter upload mode with R](/xiao-ch32x035-getting-started#upload-with-r-button).

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

**Next,** open Serial Monitor at **115200**.

Turn the knob and watch the 12-bit raw readings change. The readings span **0–4095** as you turn the knob.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/pin-multiplexing/pm-02-analog-input-result.png" alt="Analog input bench test" style={{width:600, height:'auto'}}/></div>

## UART

Use `Serial` to view output in the USB Serial Monitor. `Serial1` uses USART1 on **D6/TX** and **D7/RX**.

### Hardware Preparation

Use a USB-to-UART adapter with **3.3 V logic**.

<div class="table-center">
  <table align="center">
    <tr><th>USB-to-UART adapter</th><th>Seeed Studio XIAO CH32X035</th></tr>
    <tr><td>GND</td><td>GND</td></tr>
    <tr><td>TX</td><td>D7/RX</td></tr>
    <tr><td>RX</td><td>D6/TX</td></tr>
    <tr><td>VCC</td><td>Leave unconnected. Power the XIAO via USB-C.</td></tr>
  </table>
</div>

<div style={{textAlign:'center'}}>{/* Image: uart-receive-connections.png. Center a pin-to-pin diagram showing adapter TX to D7/RX, adapter RX to D6/TX, and GND to GND. */}</div>

<div style={{textAlign:'center'}}>{/* Image: uart-receive-wiring.png. Adapter TX to D7/RX, adapter RX to D6/TX, and GND to GND, with VCC disconnected and the XIAO powered over USB-C. */}</div>

### Software Implementation

**Step 1.** Copy the sketch into Arduino IDE.

```cpp
constexpr unsigned long baudRate = 115200;
constexpr unsigned long lineIdleMs = 100;

unsigned long lastByteAt;
bool lineHasData = false;

void setup() {
  Serial.begin(baudRate);   // USB CDC to the Arduino Serial Monitor.
  Serial1.begin(baudRate);  // Hardware USART1: D6/TX and D7/RX.
}

void loop() {
  const int received = Serial1.read();
  if (received >= 0) {
    if (received == '\r' || received == '\n') {
      if (lineHasData) {
        Serial.println();
        lineHasData = false;
      }
    } else {
      Serial.write(static_cast<uint8_t>(received));
      lastByteAt = millis();
      lineHasData = true;
    }
  } else if (lineHasData && millis() - lastByteAt >= lineIdleMs) {
    Serial.println();
    lineHasData = false;
  }
}
```

**Step 2.** Hold **R** while connecting USB-C to power on, or hold **R** for about 2 seconds while a sketch that supports this feature is running. When **XIAO035BOOT** appears, click **Upload** in Arduino IDE. See [Enter upload mode with R](/xiao-ch32x035-getting-started#upload-with-r-button).

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

**Step 3.** Power the XIAO via USB-C first, then plug the USB-to-UART adapter into your computer.

**Step 4.** Open the Arduino Serial Monitor at **115200** and send a message from the USB-to-UART adapter.

The Arduino Serial Monitor displays the message sent from the USB-to-UART adapter.

:::warning

With USB CDC enabled, the XIAO appears as a USB serial port (a COM port on Windows) when the sketch runs and calls `Serial.begin(...)`. Select that port in Arduino IDE to view the output in **Serial Monitor**.

**Please note: The USB serial port cannot be used as the upload port.** To upload a sketch, follow the [R button upload steps](/xiao-ch32x035-getting-started#upload-with-r-button).

:::

<div style={{textAlign:'center'}}>{/* Image: uart-receive-result.png. Adapter terminal sending CH32 hello and XIAO Serial Monitor showing the received line. */}</div>

## I²C

The default I²C bus uses D4 for SDA and D5 for SCL. The Expansion Base for XIAO OLED and RTC use this shared bus.

### Hardware Preparation

<div class="table-center">
  <table align="center">
    <tr><th>Seeed Studio XIAO CH32X035</th><th>Seeed Studio Expansion Base for XIAO</th></tr>
    <tr><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:'auto', height:180, maxWidth:'100%', objectFit:'contain'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO-Expansion-Board/Update_pic/zheng1.jpg" alt="Seeed Studio Expansion Base for XIAO" style={{width:250, height:'auto'}}/></div></td></tr>
    <tr><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong></a></div></td></tr>
  </table>
</div>

Mount the Seeed Studio XIAO CH32X035 on the Seeed Studio Expansion Base for XIAO. The OLED and PCF8563 share the same I²C bus.

<div style={{textAlign:'center'}}>{/* Image: expansion-rtc-wiring.png. Center a photo of the Seeed Studio XIAO CH32X035 mounted on the expansion base. */}</div>

### Software Implementation

#### Display text on the OLED

**Step 1.** In Arduino IDE, open **Library Manager** and install the latest version of each library below.

- **U8g2**

<div style={{textAlign:'center'}}>{/* Image: arduino-library-manager-u8g2.png. Show the U8g2 entry in Arduino IDE Library Manager. */}</div>

You can also download the ZIP for the latest release from the links below. In Arduino IDE, select **Sketch > Include Library > Add .ZIP Library...** and choose the downloaded ZIP.

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/olikraus/u8g2/tags" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> Download the Code</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

**Step 2.** Copy the sketch into Arduino IDE.

```cpp
#include <Wire.h>
#include <U8x8lib.h>

U8X8_SSD1306_128X64_NONAME_HW_I2C display(U8X8_PIN_NONE);

void setup() {
  display.begin();
  display.setFlipMode(1);
  display.setFont(u8x8_font_chroma48medium8_r);
  display.drawString(0, 0, "CH32 hello world");
}

void loop() {}
```

**Step 3.** Hold **R** while connecting USB-C to power on, or hold **R** for about 2 seconds while a sketch that supports this feature is running. When **XIAO035BOOT** appears, click **Upload** in Arduino IDE. See [Enter upload mode with R](/xiao-ch32x035-getting-started#upload-with-r-button).

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

The screen displays `CH32 hello world` on one line with the correct orientation.

<div style={{textAlign:'center'}}>{/* Image: expansion-oled-result.png. OLED showing CH32 hello world in the correct orientation. */}</div>

#### Display RTC time on the OLED

**Step 1.** Install the latest **U8g2** in Arduino IDE's **Library Manager**, then install **PCF8563** from the ZIP below using **Sketch > Include Library > Add .ZIP Library...**.

You can also install U8g2 from its ZIP using the [Arduino library installation guide](https://wiki.seeedstudio.com/How_to_install_Arduino_Library/).

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/olikraus/u8g2/tags" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> Download U8g2</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/Bill2462/PCF8563-Arduino-Library/archive/a8873df0cb853346aff47680160c9805399bc6e4.zip" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> Download PCF8563</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

**Step 2.** Copy the sketch into Arduino IDE.

```cpp
#include <Wire.h>
#include <PCF8563.h>
#include <U8x8lib.h>

PCF8563 rtc;
U8X8_SSD1306_128X64_NONAME_HW_I2C display(U8X8_PIN_NONE);

void setup() {
  display.begin();
  display.setFlipMode(1);
  display.setFont(u8x8_font_chroma48medium8_r);
  display.drawString(0, 0, "CH32 hello world");

  rtc.init();
  rtc.stopClock();
  rtc.setHour(12);
  rtc.setMinut(0);
  rtc.setSecond(0);
  rtc.startClock();
}

void loop() {
  const Time time = rtc.getTime();
  char line[9];
  snprintf(line, sizeof(line), "%02u:%02u:%02u",
           static_cast<unsigned>(time.hour),
           static_cast<unsigned>(time.minute),
           static_cast<unsigned>(time.second));
  display.drawString(0, 2, line);
  delay(250);
}
```

**Step 3.** Hold **R** while connecting USB-C to power on, or hold **R** for about 2 seconds while a sketch that supports this feature is running. When **XIAO035BOOT** appears, click **Upload** in Arduino IDE. See [Enter upload mode with R](/xiao-ch32x035-getting-started#upload-with-r-button).

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

- **First line:** `CH32 hello world`.
- **Second line:** The RTC time starts at `12:00:00` and advances once per second.

:::note Starting time
To change the starting time, edit `setHour()`, `setMinut()`, and `setSecond()`. The sketch sets the starting time on every boot.
:::

<div style={{textAlign:'center'}}>{/* Image: expansion-rtc-result.png. OLED retaining CH32 hello world with HH:MM:SS underneath. */}</div>

## SPI

The Expansion Base for XIAO microSD slot uses the XIAO SPI bus and D2 as its chip select.

### Hardware Preparation

<div class="table-center">
  <table align="center">
    <tr><th>Seeed Studio XIAO CH32X035</th><th>Seeed Studio Expansion Base for XIAO</th></tr>
    <tr><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:'auto', height:180, maxWidth:'100%', objectFit:'contain'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO-Expansion-Board/Update_pic/zheng1.jpg" alt="Seeed Studio Expansion Base for XIAO" style={{width:250, height:'auto'}}/></div></td></tr>
    <tr><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong></a></div></td></tr>
  </table>
</div>

- Mount the Seeed Studio XIAO CH32X035 on the Seeed Studio Expansion Base for XIAO.
- Insert a FAT16 or FAT32 microSD card. This example was tested with an **8 GB FAT32** card.
- The slot uses **D2/CS**, **D8/SCK**, **D9/MISO**, and **D10/MOSI**.

<div style={{textAlign:'center'}}>{/* Image: expansion-microsd-slot.png. Back of the Expansion Base for XIAO with the microSD slot and insertion orientation visible. */}</div>

### Software Implementation

**Step 1.** In Arduino IDE's **Library Manager**, install the latest **SdFat** by Bill Greiman and **U8g2**.

<div style={{textAlign:'center'}}>{/* Image: arduino-library-manager-sdfat.png. Show the SdFat entry by Bill Greiman. */}</div>

<div style={{textAlign:'center'}}>{/* Image: arduino-library-manager-u8g2.png. Show the U8g2 entry. */}</div>

You can also download the ZIP files below and install them using **Sketch > Include Library > Add .ZIP Library...** in Arduino IDE.

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/greiman/SdFat/releases/latest" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> Download SdFat</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/olikraus/u8g2/tags" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> Download U8g2</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

**Step 2.** Copy the sketch into Arduino IDE.

<details>
<summary>Arduino sketch</summary>

```cpp
#include <SPI.h>
#include <SdFat.h>
#include <Wire.h>
#include <U8x8lib.h>

constexpr auto chipSelect = D2;
constexpr char filename[] = "CH32-01.TXT";
constexpr char payload[] = "CH32 microSD read/write";
SdFat32 SD;
U8X8_SSD1306_128X64_NONAME_HW_I2C display(U8X8_PIN_NONE);
const char* result;

const char* testCard() {
  if (!SD.begin(SdSpiConfig(chipSelect, SHARED_SPI, SD_SCK_MHZ(4)))) {
    return "Card init failed";
  }
  if (SD.exists(filename)) {
    return "File exists";
  }

  File32 output = SD.open(filename, O_WRONLY | O_CREAT | O_EXCL);
  if (!output) {
    return "Open failed";
  }
  const size_t written = output.print(payload);
  if (!output.close() || written != sizeof(payload) - 1) {
    return "Write failed";
  }

  File32 input = SD.open(filename, O_RDONLY);
  if (!input) {
    return "Read open failed";
  }
  bool matches = input.size() == sizeof(payload) - 1;
  for (size_t i = 0; matches && i < sizeof(payload) - 1; ++i) {
    matches = input.read() == payload[i];
  }
  input.close();
  return matches ? "PASS" : "Readback failed";
}

void setup() {
  Serial.begin(115200);
  display.begin();
  display.setFlipMode(1);
  display.setFont(u8x8_font_chroma48medium8_r);
  display.drawString(0, 0, "microSD R/W");
  display.drawString(0, 2, filename);
  result = testCard();
  display.drawString(0, 4, result);
}

void loop() {
  Serial.print("microSD read/write: ");
  Serial.println(result);
  Serial.print("File: ");
  Serial.println(filename);
  delay(1000);
}
```

</details>

**Step 3.** Hold **R** while connecting USB-C to power on, or hold **R** for about 2 seconds while a sketch that supports this feature is running. When **XIAO035BOOT** appears, click **Upload** in Arduino IDE. See [Enter upload mode with R](/xiao-ch32x035-getting-started#upload-with-r-button).

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

**Next,** open Serial Monitor at **115200**.

- **OLED:** microSD R/W, CH32-01.TXT, and PASS.
- **Serial Monitor:** microSD read/write: PASS.
- **If the file exists:** The sketch displays File exists and preserves the existing file.

<div style={{textAlign:'center'}}>{/* Image: expansion-microsd-result.png. OLED showing microSD R/W, CH32-01.TXT, and PASS. */}</div>

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
