# Pin Multiplexing with Seeed Studio XIAO CH32X035

URL: https://wiki.seeedstudio.com/xiao_ch32x035_pin_multiplexing/

![Seeed Studio XIAO CH32X035](https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-hero.jpg)

The Seeed Studio XIAO CH32X035 provides digital and analog pins, onboard LEDs, and hardware UART, I²C, and SPI interfaces. This guide demonstrates how to use these interfaces through practical examples.

## Hardware Overview

### XIAO CH32X035 Front

 [![XIAO CH32X035 front pinout](https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-front.png)](https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-front.png)

### XIAO CH32X035 Back

 [![XIAO CH32X035 back pinout](https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-back.png)](https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-back.png)

## Digital

The Seeed Studio XIAO CH32X035 provides digital I/O on D0 through D10. These examples use D0 to blink a Grove LED and D1 to read the Expansion Base for XIAO USER button.

### Hardware Preparation

| Seeed Studio XIAO CH32X035 | Grove Base for XIAO | Grove LED |
| --- | --- | --- |
| ![Seeed Studio XIAO CH32X035](https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg) | ![Grove Base for XIAO](https://files.seeedstudio.com/wiki/Grove-Shield-for-Seeeduino-XIAO/img/xiao_-Preview-25.png) | ![Grove LED](https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comseeedfile2018-09bazaar939479_1040300054.jpg) |
| [**Get One Now 🖱️**](https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html) | [**Get One Now 🖱️**](https://www.seeedstudio.com/Grove-Shield-for-Seeeduino-XIAO-p-4621.html) | [**Get One Now 🖱️**](https://www.seeedstudio.com/Grove-Red-LED.html) |

- Seat the Seeed Studio XIAO CH32X035 on the Grove Base for XIAO.
- Connect the Grove LED to **A0/D0**.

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

**Step 2.** Hold **R** while connecting USB-C to power on, or hold **R** for about 2 seconds while a sketch that supports this feature is running. When **XIAO035BOOT** appears, click **Upload** in Arduino IDE. See [Enter upload mode with R](/xiao-ch32x035-getting-started/#upload-with-r-button).

The external LED lights for about 500 ms and turns off for about 500 ms.

 ![Grove LED blinking](https://files.seeedstudio.com/wiki/XIAO-CH32X035/pin-multiplexing/pm-01-grove-led-blink.gif)

## Digital as PWM

The Seeed Studio Expansion Base for XIAO has a buzzer on D3. Press its USER button to play a tone.

### Hardware Preparation

| Seeed Studio XIAO CH32X035 | Seeed Studio Expansion Base for XIAO |
| --- | --- |
| ![Seeed Studio XIAO CH32X035](https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg) | ![Seeed Studio Expansion Base for XIAO](https://files.seeedstudio.com/wiki/Seeeduino-XIAO-Expansion-Board/Update_pic/zheng1.jpg) |
| [**Get One Now 🖱️**](https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html) | [**Get One Now 🖱️**](https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html) |

Mount the Seeed Studio XIAO CH32X035 on the Seeed Studio Expansion Base for XIAO. The **USER** button uses D1 and the passive buzzer uses D3.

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

**Step 2.** Hold **R** while connecting USB-C to power on, or hold **R** for about 2 seconds while a sketch that supports this feature is running. When **XIAO035BOOT** appears, click **Upload** in Arduino IDE. See [Enter upload mode with R](/xiao-ch32x035-getting-started/#upload-with-r-button).

Repeatedly press and release **USER**. The buzzer sounds while you hold the button and stops when you release it.

## Analog

The Seeed Studio XIAO CH32X035 provides A0 through A3 for external analog input. The example reads A0 and prints the 12-bit ADC value to the Serial Monitor.

### Hardware Preparation

| Seeed Studio XIAO CH32X035 | Grove Base for XIAO | Grove Rotary Angle Sensor |
| --- | --- | --- |
| ![Seeed Studio XIAO CH32X035](https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg) | ![Grove Base for XIAO](https://files.seeedstudio.com/wiki/Grove-Shield-for-Seeeduino-XIAO/img/xiao_-Preview-25.png) | ![Grove Rotary Angle Sensor](https://files.seeedstudio.com/wiki/Grove-Rotary_Angle_Sensor/img/rotary.jpg) |
| [**Get One Now 🖱️**](https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html) | [**Get One Now 🖱️**](https://www.seeedstudio.com/Grove-Shield-for-Seeeduino-XIAO-p-4621.html) | [**Get One Now 🖱️**](https://www.seeedstudio.com/Grove-Rotary-Angle-Sensor.html) |

- Mount the Seeed Studio XIAO CH32X035 on the Grove Base for XIAO.
- Connect the rotary angle sensor to **A0/D0**.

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

**Step 2.** Hold **R** while connecting USB-C to power on, or hold **R** for about 2 seconds while a sketch that supports this feature is running. When **XIAO035BOOT** appears, click **Upload** in Arduino IDE. See [Enter upload mode with R](/xiao-ch32x035-getting-started/#upload-with-r-button).

**Next,** open Serial Monitor at **115200**.

Turn the knob and watch the 12-bit raw readings change. The readings span **0–4095** as you turn the knob.

 ![Analog input bench test](https://files.seeedstudio.com/wiki/XIAO-CH32X035/pin-multiplexing/pm-02-analog-input-result.png)

## UART

Use `Serial` to view output in the USB Serial Monitor. `Serial1` uses USART1 on **D6/TX** and **D7/RX**.

### Hardware Preparation

Use a USB-to-UART adapter with **3.3 V logic**.

| USB-to-UART adapter | Seeed Studio XIAO CH32X035 |
| --- | --- |
| GND | GND |
| TX | D7/RX |
| RX | D6/TX |
| VCC | Leave unconnected. Power the XIAO via USB-C. |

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

**Step 2.** Hold **R** while connecting USB-C to power on, or hold **R** for about 2 seconds while a sketch that supports this feature is running. When **XIAO035BOOT** appears, click **Upload** in Arduino IDE. See [Enter upload mode with R](/xiao-ch32x035-getting-started/#upload-with-r-button).

**Step 3.** Power the XIAO via USB-C first, then plug the USB-to-UART adapter into your computer.

**Step 4.** Open the Arduino Serial Monitor at **115200** and send a message from the USB-to-UART adapter.

The Arduino Serial Monitor displays the message sent from the USB-to-UART adapter.

> **WARNING**:
> With USB CDC enabled, the XIAO appears as a USB serial port (a COM port on Windows) when the sketch runs and calls `Serial.begin(...)`. Select that port in Arduino IDE to view the output in **Serial Monitor**.
>
> **Please note: The USB serial port cannot be used as the upload port.** To upload a sketch, follow the [R button upload steps](/xiao-ch32x035-getting-started/#upload-with-r-button).

## I²C

The default I²C bus uses D4 for SDA and D5 for SCL. The Expansion Base for XIAO OLED and RTC use this shared bus.

### Hardware Preparation

| Seeed Studio XIAO CH32X035 | Seeed Studio Expansion Base for XIAO |
| --- | --- |
| ![Seeed Studio XIAO CH32X035](https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg) | ![Seeed Studio Expansion Base for XIAO](https://files.seeedstudio.com/wiki/Seeeduino-XIAO-Expansion-Board/Update_pic/zheng1.jpg) |
| [**Get One Now 🖱️**](https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html) | [**Get One Now 🖱️**](https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html) |

Mount the Seeed Studio XIAO CH32X035 on the Seeed Studio Expansion Base for XIAO. The OLED and PCF8563 share the same I²C bus.

### Software Implementation

#### Display text on the OLED

**Step 1.** In Arduino IDE, open **Library Manager** and install the latest version of each library below.

- **U8g2**

You can also download the ZIP for the latest release from the links below. In Arduino IDE, select **Sketch > Include Library > Add .ZIP Library...** and choose the downloaded ZIP.

 [**Download the Code**](https://github.com/olikraus/u8g2/tags)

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

**Step 3.** Hold **R** while connecting USB-C to power on, or hold **R** for about 2 seconds while a sketch that supports this feature is running. When **XIAO035BOOT** appears, click **Upload** in Arduino IDE. See [Enter upload mode with R](/xiao-ch32x035-getting-started/#upload-with-r-button).

The screen displays `CH32 hello world` on one line with the correct orientation.

 ![OLED displaying CH32 hello world on one line](https://files.seeedstudio.com/wiki/XIAO-CH32X035/pin-multiplexing/pm-03-oled-hello-world.jpg)

#### Display RTC time on the OLED

**Step 1.** Install the latest **U8g2** in Arduino IDE's **Library Manager**, then install **PCF8563** from the ZIP below using **Sketch > Include Library > Add .ZIP Library...**.

You can also install U8g2 from its ZIP using the [Arduino library installation guide](https://wiki.seeedstudio.com/How_to_install_Arduino_Library/).

 [**Download U8g2**](https://github.com/olikraus/u8g2/tags)
 [**Download PCF8563**](https://github.com/Bill2462/PCF8563-Arduino-Library/archive/a8873df0cb853346aff47680160c9805399bc6e4.zip)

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

**Step 3.** Hold **R** while connecting USB-C to power on, or hold **R** for about 2 seconds while a sketch that supports this feature is running. When **XIAO035BOOT** appears, click **Upload** in Arduino IDE. See [Enter upload mode with R](/xiao-ch32x035-getting-started/#upload-with-r-button).

- **First line:** `CH32 hello world`.
- **Second line:** The RTC time starts at `12:00:00` and advances once per second.

 ![OLED showing CH32 hello world and the RTC time](https://files.seeedstudio.com/wiki/XIAO-CH32X035/pin-multiplexing/pm-04-oled-rtc-time.jpg)

> **NOTE: Starting time**: To change the starting time, edit `setHour()`, `setMinut()`, and `setSecond()`. The sketch sets the starting time on every boot.

## SPI

The Expansion Base for XIAO microSD slot uses the XIAO SPI bus and D2 as its chip select.

### Hardware Preparation

| Seeed Studio XIAO CH32X035 | Seeed Studio Expansion Base for XIAO |
| --- | --- |
| ![Seeed Studio XIAO CH32X035](https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg) | ![Seeed Studio Expansion Base for XIAO](https://files.seeedstudio.com/wiki/Seeeduino-XIAO-Expansion-Board/Update_pic/zheng1.jpg) |
| [**Get One Now 🖱️**](https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html) | [**Get One Now 🖱️**](https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html) |

- Mount the Seeed Studio XIAO CH32X035 on the Seeed Studio Expansion Base for XIAO.
- Insert a FAT16 or FAT32 microSD card. This example was tested with an **8 GB FAT32** card.
- The slot uses **D2/CS**, **D8/SCK**, **D9/MISO**, and **D10/MOSI**.

### Software Implementation

**Step 1.** In Arduino IDE's **Library Manager**, install the latest **SdFat** by Bill Greiman and **U8g2**.

You can also download the ZIP files below and install them using **Sketch > Include Library > Add .ZIP Library...** in Arduino IDE.

 [**Download SdFat**](https://github.com/greiman/SdFat/releases/latest)
 [**Download U8g2**](https://github.com/olikraus/u8g2/tags)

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

**Step 3.** Hold **R** while connecting USB-C to power on, or hold **R** for about 2 seconds while a sketch that supports this feature is running. When **XIAO035BOOT** appears, click **Upload** in Arduino IDE. See [Enter upload mode with R](/xiao-ch32x035-getting-started/#upload-with-r-button).

**Next,** open Serial Monitor at **115200**.

- **OLED:** microSD R/W, CH32-01.TXT, and PASS.
- **Serial Monitor:** microSD read/write: PASS.
- **If the file exists:** The sketch displays File exists and preserves the existing file.

 ![Successful microSD read/write test showing PASS](https://files.seeedstudio.com/wiki/XIAO-CH32X035/pin-multiplexing/pm-05-microsd-result.jpg)

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
