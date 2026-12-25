---
description: "XIAO CH32X035（WCH CH32X035G8U6 RISC-V）引脚复用指南，涵盖 18 个数字 I/O、17 个 PWM 输出、10 个 ADC 通道、硬件 UART、I2C 和 SPI。"
title: Seeed Studio XIAO CH32X035 引脚复用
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
url: https://wiki.seeedstudio.com/cn/xiao_ch32x035_pin_multiplexing/
updatedAt: '2026-12-15'
---

# Seeed Studio XIAO CH32X035 引脚复用

<div style={{textAlign: 'center'}}>
  <img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-hero.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:600, maxWidth:'100%', height:'auto'}}/>
</div>

Seeed Studio XIAO CH32X035 提供数字和模拟引脚、板载 LED，以及硬件 UART、I²C 和 SPI 接口。本指南通过实际示例演示如何使用这些接口。

## 硬件概述

### XIAO CH32X035 正面

<div style={{textAlign:'center'}}><a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-front.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-front.png" alt="XIAO CH32X035 front pinout" loading="lazy" style={{width:1000,maxWidth:'100%',height:'auto'}}/></a></div>

### XIAO CH32X035 背面

<div style={{textAlign:'center'}}><a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-back.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-back.png" alt="XIAO CH32X035 back pinout" loading="lazy" style={{width:1000,maxWidth:'100%',height:'auto'}}/></a></div>

## 数字功能

Seeed Studio XIAO CH32X035 的 D0 至 D10 引脚提供数字输入/输出功能。这些示例使用 D0 使 Grove LED 闪烁，并使用 D1 读取 XIAO 扩展底板上的用户按钮状态。

### 硬件准备

<div class="table-center">
  <table align="center">
    <tr><th>Seeed Studio XIAO CH32X035</th><th>XIAO Grove 底板</th><th>Grove LED</th></tr>
    <tr><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:'auto', height:180, maxWidth:'100%', objectFit:'contain'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Grove-Shield-for-Seeeduino-XIAO/img/xiao_-Preview-25.png" alt="Grove Base for XIAO" style={{width:250, height:'auto'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comseeedfile2018-09bazaar939479_1040300054.jpg" alt="Grove LED" style={{width:250, height:'auto'}}/></div></td></tr>
    <tr><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-Shield-for-Seeeduino-XIAO-p-4621.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-Red-LED.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong></a></div></td></tr>
  </table>
</div>

- 将 Seeed Studio XIAO CH32X035 安装到 XIAO Grove 底板上。
- 将 Grove LED 连接到 **A0/D0**。

<div style={{textAlign:'center'}}>{/* Image: grove-led-wiring.png. Grove LED connected to the A0/D0 Grove socket. */}</div>

### 软件实现

使用以下程序使连接到 D0 的 Grove LED 闪烁。

**步骤 1.** 将程序复制到 Arduino IDE 中。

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

**步骤 2.** 按住 **R** 的同时连接 USB-C 电源，或在运行支持此功能的程序时按住 **R** 约 2 秒。出现 **XIAO035BOOT** 后，点击 Arduino IDE 中的 **Upload**。参见[使用 R 进入上传模式](/cn/xiao-ch32x035-getting-started#使用-R-按钮上传)。

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

外接 LED 亮起约 500 毫秒，然后熄灭约 500 毫秒。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/pin-multiplexing/pm-01-grove-led-blink.gif" alt="Grove LED blinking" style={{width:480, height:'auto'}}/></div>

<!-- ### 硬件准备

<div class="table-center">
  <table align="center">
    <tr><th>Seeed Studio XIAO CH32X035</th><th>Seeed Studio XIAO 扩展底板</th></tr>
    <tr><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:'auto', height:180, maxWidth:'100%', objectFit:'contain'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO-Expansion-Board/Update_pic/zheng1.jpg" alt="Seeed Studio Expansion Base for XIAO" style={{width:250, height:'auto'}}/></div></td></tr>
    <tr><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong></a></div></td></tr>
  </table>
</div>

将 Seeed Studio XIAO CH32X035 安装到 Seeed Studio XIAO 扩展底板上。其低电平有效的**用户**按钮连接到 D1。

<div style={{textAlign:'center'}}>{/* Image: expansion-user-button.png. XIAO mounted on the Expansion Base for XIAO with the USER button and XIAO green LED labeled. */}</div>

### 软件实现

使用以下程序读取底板上连接到 D1 的用户按钮状态。

**步骤 1.** 将程序复制到 Arduino IDE 中。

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

**步骤 2.** 按住 **R** 的同时连接 USB-C 电源，或在运行支持此功能的程序时按住 **R** 约 2 秒。出现 **XIAO035BOOT** 后，点击 Arduino IDE 中的 **Upload**。参见[使用 R 进入上传模式](/cn/xiao-ch32x035-getting-started#使用-R-按钮上传)。

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

按住 XIAO 扩展底板上的**用户**按钮，点亮 XIAO 的绿色用户 LED。松开按钮后，LED 熄灭。

<div style={{textAlign:'center'}}>{/* Image: expansion-user-button-result.png. Green user LED lit while the Expansion Base for XIAO USER button is held. */}</div> -->

## 将数字引脚用作 PWM

Seeed Studio XIAO 扩展底板在 D3 上连接了一个蜂鸣器。按下其用户按钮即可播放提示音。

### 硬件准备

<div class="table-center">
  <table align="center">
    <tr><th>Seeed Studio XIAO CH32X035</th><th>Seeed Studio XIAO 扩展底板</th></tr>
    <tr><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:'auto', height:180, maxWidth:'100%', objectFit:'contain'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO-Expansion-Board/Update_pic/zheng1.jpg" alt="Seeed Studio Expansion Base for XIAO" style={{width:250, height:'auto'}}/></div></td></tr>
    <tr><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong></a></div></td></tr>
  </table>
</div>

将 Seeed Studio XIAO CH32X035 安装到 Seeed Studio XIAO 扩展底板上。**用户**按钮使用 D1，无源蜂鸣器使用 D3。

<div style={{textAlign:'center'}}>{/* Image: expansion-buzzer-location.png. Expansion Base for XIAO USER button and onboard buzzer locations. */}</div>

### 软件实现

**步骤 1.** 将程序复制到 Arduino IDE 中。

<details>
<summary>Arduino 程序</summary>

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

**步骤 2.** 按住 **R** 的同时连接 USB-C 以接通电源，或者在运行支持此功能的程序时按住 **R** 约 2 秒。出现 **XIAO035BOOT** 后，在 Arduino IDE 中点击 **Upload**。参见[使用 R 进入上传模式](/cn/xiao-ch32x035-getting-started#使用-R-按钮上传)。

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

反复按下并松开 **USER**。按住按钮时蜂鸣器发声，松开时停止。

<div style={{textAlign:'center'}}>{/* Image: expansion-buzzer-result.gif. Show the USER button being pressed and released. */}</div>

## 模拟信号

Seeed Studio XIAO CH32X035 提供 A0 至 A3 引脚用于外部模拟输入。此示例读取 A0 并将 12 位 ADC 值输出到串口监视器。

### 硬件准备

<div class="table-center">
  <table align="center">
    <tr><th>Seeed Studio XIAO CH32X035</th><th>Grove Base for XIAO</th><th>Grove 旋转角度传感器</th></tr>
    <tr><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:'auto', height:180, maxWidth:'100%', objectFit:'contain'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Grove-Shield-for-Seeeduino-XIAO/img/xiao_-Preview-25.png" alt="Grove Base for XIAO" style={{width:250, height:'auto'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Grove-Rotary_Angle_Sensor/img/rotary.jpg" alt="Grove Rotary Angle Sensor" style={{width:250, height:'auto'}}/></div></td></tr>
    <tr><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-Shield-for-Seeeduino-XIAO-p-4621.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-Rotary-Angle-Sensor.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong></a></div></td></tr>
  </table>
</div>

- 将 Seeed Studio XIAO CH32X035 安装到 Grove Base for XIAO 上。
- 将旋转角度传感器连接到 **A0/D0**。

<div style={{textAlign:'center'}}>{/* Image: rotary-a0-wiring.png. Rotary angle sensor plugged into the A0/D0 Grove socket. */}</div>

### 软件实现

**步骤 1.** 将程序复制到 Arduino IDE 中。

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

**步骤 2.** 按住 **R** 的同时连接 USB-C 以接通电源，或者在运行支持此功能的程序时按住 **R** 约 2 秒。出现 **XIAO035BOOT** 后，在 Arduino IDE 中点击 **Upload**。参见[使用 R 进入上传模式](/cn/xiao-ch32x035-getting-started#使用-R-按钮上传)。

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

**接下来，**打开串口监视器并将波特率设为 **115200**。

转动旋钮，观察 12 位原始读数的变化。转动旋钮时，读数范围为 **0–4095**。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/pin-multiplexing/pm-02-analog-input-result.png" alt="Analog input bench test" style={{width:600, height:'auto'}}/></div>

## UART

使用 `Serial` 在 USB 串口监视器中查看输出。`Serial1` 使用 **D6/TX** 和 **D7/RX** 上的 USART1。

### 硬件准备

使用具有 **3.3 V 逻辑电平**的 USB 转 UART 适配器。

<div class="table-center">
  <table align="center">
    <tr><th>USB 转 UART 适配器</th><th>Seeed Studio XIAO CH32X035</th></tr>
    <tr><td>GND</td><td>GND</td></tr>
    <tr><td>TX</td><td>D7/RX</td></tr>
    <tr><td>RX</td><td>D6/TX</td></tr>
    <tr><td>VCC</td><td>保持未连接。通过 USB-C 为 XIAO 供电。</td></tr>
  </table>
</div>

<div style={{textAlign:'center'}}>{/* Image: uart-receive-connections.png. Center a pin-to-pin diagram showing adapter TX to D7/RX, adapter RX to D6/TX, and GND to GND. */}</div>

<div style={{textAlign:'center'}}>{/* Image: uart-receive-wiring.png. Adapter TX to D7/RX, adapter RX to D6/TX, and GND to GND, with VCC disconnected and the XIAO powered over USB-C. */}</div>

### 软件实现

**步骤 1.** 将程序复制到 Arduino IDE 中。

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

**步骤 2.** 按住 **R** 的同时连接 USB-C 以接通电源，或者在运行支持此功能的程序时按住 **R** 约 2 秒。出现 **XIAO035BOOT** 后，在 Arduino IDE 中点击 **Upload**。参见[使用 R 进入上传模式](/cn/xiao-ch32x035-getting-started#使用-R-按钮上传)。

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

**步骤 3.** 首先通过 USB-C 为 XIAO 供电，然后将 USB 转 UART 适配器插入计算机。

**步骤 4.** 打开 Arduino 串口监视器并将波特率设为 **115200**，然后从 USB 转 UART 适配器发送一条消息。

Arduino 串口监视器会显示从 USB 转 UART 适配器发送的消息。

:::warning

启用 USB CDC 后，当程序运行并调用 `Serial.begin(...)` 时，XIAO 会显示为 USB 串口（在 Windows 上为 COM 端口）。在 Arduino IDE 中选择该端口，即可在 **Serial Monitor** 中查看输出。

**请注意：USB 串口不能用作上传端口。**要上传程序，请按照 [R 按钮上传步骤](/cn/xiao-ch32x035-getting-started#使用-R-按钮上传)操作。

:::

<div style={{textAlign:'center'}}>{/* Image: uart-receive-result.png. Adapter terminal sending CH32 hello and XIAO Serial Monitor showing the received line. */}</div>

## I²C

默认 I²C 总线使用 D4 作为 SDA，D5 作为 SCL。Expansion Base for XIAO 上的 OLED 和 RTC 使用这条共享总线。

### 硬件准备

<div class="table-center">
  <table align="center">
    <tr><th>Seeed Studio XIAO CH32X035</th><th>Seeed Studio Expansion Base for XIAO</th></tr>
    <tr><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:'auto', height:180, maxWidth:'100%', objectFit:'contain'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO-Expansion-Board/Update_pic/zheng1.jpg" alt="Seeed Studio Expansion Base for XIAO" style={{width:250, height:'auto'}}/></div></td></tr>
    <tr><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong></a></div></td></tr>
  </table>
</div>

将 Seeed Studio XIAO CH32X035 安装到 Seeed Studio Expansion Base for XIAO 上。OLED 和 PCF8563 共用同一条 I²C 总线。

<div style={{textAlign:'center'}}>{/* Image: expansion-rtc-wiring.png. Center a photo of the Seeed Studio XIAO CH32X035 mounted on the expansion base. */}</div>

### 软件实现

#### 在 OLED 上显示文本

**步骤 1.** 在 Arduino IDE 中打开 **Library Manager**，并安装以下各库的最新版本。

- **U8g2**

<div style={{textAlign:'center'}}>{/* Image: arduino-library-manager-u8g2.png. Show the U8g2 entry in Arduino IDE Library Manager. */}</div>

也可以通过以下链接下载最新版本的 ZIP 文件。在 Arduino IDE 中选择 **Sketch > Include Library > Add .ZIP Library...**，然后选择下载的 ZIP 文件。

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/olikraus/u8g2/tags" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> 下载代码</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

**步骤 2.** 将示例程序复制到 Arduino IDE 中。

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

**步骤 3.** 按住 **R** 的同时连接 USB-C 以接通电源，或在运行支持此功能的示例程序时按住 **R** 约 2 秒。出现 **XIAO035BOOT** 后，在 Arduino IDE 中点击 **Upload**。参见[使用 R 进入上传模式](/cn/xiao-ch32x035-getting-started#使用-R-按钮上传)。

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

屏幕以正确的方向在一行中显示 `CH32 hello world`。

<div style={{textAlign:'center'}}>{/* Image: expansion-oled-result.png. OLED showing CH32 hello world in the correct orientation. */}</div>

#### 在 OLED 上显示 RTC 时间

**步骤 1.** 在 Arduino IDE 的 **Library Manager** 中安装最新版 **U8g2**，然后使用 **Sketch > Include Library > Add .ZIP Library...** 从下方的 ZIP 文件安装 **PCF8563**。

你也可以按照 [Arduino 库安装指南](https://wiki.seeedstudio.com/cn/How_to_install_Arduino_Library/)从 ZIP 文件安装 U8g2。

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/olikraus/u8g2/tags" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> 下载 U8g2</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/Bill2462/PCF8563-Arduino-Library/archive/a8873df0cb853346aff47680160c9805399bc6e4.zip" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> 下载 PCF8563</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

**步骤 2.** 将示例程序复制到 Arduino IDE 中。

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

**步骤 3.** 按住 **R** 的同时连接 USB-C 以接通电源，或在运行支持此功能的示例程序时按住 **R** 约 2 秒。出现 **XIAO035BOOT** 后，在 Arduino IDE 中点击 **Upload**。参见[使用 R 进入上传模式](/cn/xiao-ch32x035-getting-started#使用-R-按钮上传)。

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

- **第一行：** `CH32 hello world`。
- **第二行：** RTC 时间从 `12:00:00` 开始，每秒递增一次。

:::note 起始时间
要更改起始时间，请编辑 `setHour()`、`setMinut()` 和 `setSecond()`。示例程序会在每次启动时设置起始时间。
:::

<div style={{textAlign:'center'}}>{/* Image: expansion-rtc-result.png. OLED retaining CH32 hello world with HH:MM:SS underneath. */}</div>

## SPI

XIAO 扩展底板的 microSD 卡槽使用 XIAO SPI 总线，并使用 D2 作为片选引脚。

### 硬件准备

<div class="table-center">
  <table align="center">
    <tr><th>Seeed Studio XIAO CH32X035</th><th>Seeed Studio XIAO 扩展底板</th></tr>
    <tr><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:'auto', height:180, maxWidth:'100%', objectFit:'contain'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO-Expansion-Board/Update_pic/zheng1.jpg" alt="Seeed Studio Expansion Base for XIAO" style={{width:250, height:'auto'}}/></div></td></tr>
    <tr><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong></a></div></td></tr>
  </table>
</div>

- 将 Seeed Studio XIAO CH32X035 安装到 Seeed Studio XIAO 扩展底板上。
- 插入一张 FAT16 或 FAT32 格式的 microSD 卡。本示例使用 **8 GB FAT32** 卡进行了测试。
- 卡槽使用 **D2/CS**、**D8/SCK**、**D9/MISO** 和 **D10/MOSI**。

<div style={{textAlign:'center'}}>{/* Image: expansion-microsd-slot.png. Back of the Expansion Base for XIAO with the microSD slot and insertion orientation visible. */}</div>

### 软件实现

**步骤 1.** 在 Arduino IDE 的 **Library Manager** 中，安装 Bill Greiman 开发的最新版 **SdFat** 和 **U8g2**。

<div style={{textAlign:'center'}}>{/* Image: arduino-library-manager-sdfat.png. Show the SdFat entry by Bill Greiman. */}</div>

<div style={{textAlign:'center'}}>{/* Image: arduino-library-manager-u8g2.png. Show the U8g2 entry. */}</div>

你也可以下载下方的 ZIP 文件，然后在 Arduino IDE 中使用 **Sketch > Include Library > Add .ZIP Library...** 安装。

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/greiman/SdFat/releases/latest" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> 下载 SdFat</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/olikraus/u8g2/tags" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> 下载 U8g2</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

**步骤 2.** 将程序复制到 Arduino IDE 中。

<details>
<summary>Arduino 程序</summary>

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

**步骤 3.** 按住 **R** 的同时连接 USB-C 电源，或在支持此功能的程序运行时按住 **R** 约 2 秒。出现 **XIAO035BOOT** 后，点击 Arduino IDE 中的 **Upload**。请参阅[使用 R 进入上传模式](/cn/xiao-ch32x035-getting-started#使用-R-按钮上传)。

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

**接下来，**以 **115200** 波特率打开串口监视器。

- **OLED：**microSD 读写、CH32-01.TXT 和通过。
- **串口监视器：**microSD 读写：通过。
- **如果文件已存在：**程序会显示文件已存在，并保留现有文件。

<div style={{textAlign:'center'}}>{/* Image: expansion-microsd-result.png. OLED showing microSD R/W, CH32-01.TXT, and PASS. */}</div>

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供各种支持，确保您顺利使用我们的产品。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
