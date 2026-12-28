---
description: "XIAO CH32X035（WCH CH32X035G8U6 RISC-V）のピン多重化ガイド。18本のデジタル入出力、17本のPWM出力、10チャンネルのADC、ハードウェアUART、I2C、SPIについて説明します。"
title: Seeed Studio XIAO CH32X035のピン多重化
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
url: https://wiki.seeedstudio.com/ja/xiao_ch32x035_pin_multiplexing/
updatedAt: '2026-12-15'
---

# Seeed Studio XIAO CH32X035 のピン多重化

<div style={{textAlign: 'center'}}>
  <img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-hero.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:600, maxWidth:'100%', height:'auto'}}/>
</div>

Seeed Studio XIAO CH32X035 は、デジタルおよびアナログピン、オンボード LED、ハードウェア UART、I²C、SPI インターフェースを備えています。このガイドでは、実践的な例を通してこれらのインターフェースの使い方を説明します。

## ハードウェアの概要

### XIAO CH32X035 の表面

<div style={{textAlign:'center'}}><a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-front.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-front.png" alt="XIAO CH32X035 front pinout" loading="lazy" style={{width:1000,maxWidth:'100%',height:'auto'}}/></a></div>

### XIAO CH32X035 の裏面

<div style={{textAlign:'center'}}><a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-back.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-back.png" alt="XIAO CH32X035 back pinout" loading="lazy" style={{width:1000,maxWidth:'100%',height:'auto'}}/></a></div>

## デジタル

Seeed Studio XIAO CH32X035 は、D0 から D10 までのデジタル入出力を備えています。これらの例では、D0 を使って Grove LED を点滅させ、D1 を使って Expansion Base for XIAO の USER ボタンの状態を読み取ります。

### ハードウェアの準備

<div class="table-center">
  <table align="center">
    <tr><th>Seeed Studio XIAO CH32X035</th><th>Grove Base for XIAO</th><th>Grove LED</th></tr>
    <tr><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:'auto', height:180, maxWidth:'100%', objectFit:'contain'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Grove-Shield-for-Seeeduino-XIAO/img/xiao_-Preview-25.png" alt="Grove Base for XIAO" style={{width:250, height:'auto'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comseeedfile2018-09bazaar939479_1040300054.jpg" alt="Grove LED" style={{width:250, height:'auto'}}/></div></td></tr>
    <tr><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-Shield-for-Seeeduino-XIAO-p-4621.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-Red-LED.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong></a></div></td></tr>
  </table>
</div>

- Seeed Studio XIAO CH32X035 を Grove Base for XIAO に取り付けます。
- Grove LED を **A0/D0** に接続します。

<div style={{textAlign:'center'}}>{/* Image: grove-led-wiring.png. Grove LED connected to the A0/D0 Grove socket. */}</div>

### ソフトウェアの実装

次のスケッチを使って、D0 に接続した Grove LED を点滅させます。

**ステップ 1.** スケッチを Arduino IDE にコピーします。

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

**ステップ 2.** **R** を押しながら USB-C を接続して電源を入れるか、この機能に対応したスケッチの実行中に **R** を約 2 秒間押し続けます。**XIAO035BOOT** が表示されたら、Arduino IDE で **Upload** をクリックします。[R でアップロードモードに入る](/ja/xiao-ch32x035-getting-started#R-ボタンでアップロード)を参照してください。

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

外部 LED が約 500 ミリ秒間点灯し、約 500 ミリ秒間消灯します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/pin-multiplexing/pm-01-grove-led-blink.gif" alt="Grove LED blinking" style={{width:480, height:'auto'}}/></div>

<!-- ### ハードウェアの準備

<div class="table-center">
  <table align="center">
    <tr><th>Seeed Studio XIAO CH32X035</th><th>Seeed Studio Expansion Base for XIAO</th></tr>
    <tr><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:'auto', height:180, maxWidth:'100%', objectFit:'contain'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO-Expansion-Board/Update_pic/zheng1.jpg" alt="Seeed Studio Expansion Base for XIAO" style={{width:250, height:'auto'}}/></div></td></tr>
    <tr><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong></a></div></td></tr>
  </table>
</div>

Seeed Studio XIAO CH32X035 を Seeed Studio Expansion Base for XIAO に取り付けます。アクティブローの **USER** ボタンは D1 に接続されています。

<div style={{textAlign:'center'}}>{/* Image: expansion-user-button.png. XIAO mounted on the Expansion Base for XIAO with the USER button and XIAO green LED labeled. */}</div>

### ソフトウェアの実装

次のスケッチを使って、ベースの D1 に接続された USER ボタンの状態を読み取ります。

**ステップ 1.** スケッチを Arduino IDE にコピーします。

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

**ステップ 2.** **R** を押しながら USB-C を接続して電源を入れるか、この機能に対応したスケッチの実行中に **R** を約 2 秒間押し続けます。**XIAO035BOOT** が表示されたら、Arduino IDE で **Upload** をクリックします。[R でアップロードモードに入る](/ja/xiao-ch32x035-getting-started#R-ボタンでアップロード)を参照してください。

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

Expansion Base for XIAO の **USER** ボタンを押し続けると、XIAO の緑色のユーザー LED が点灯します。ボタンを離すと LED が消灯します。

<div style={{textAlign:'center'}}>{/* Image: expansion-user-button-result.png. Green user LED lit while the Expansion Base for XIAO USER button is held. */}</div> -->

## デジタルピンを PWM として使用

Seeed Studio Expansion Base for XIAO には、D3 に接続されたブザーがあります。USER ボタンを押すと音が鳴ります。

### ハードウェアの準備

<div class="table-center">
  <table align="center">
    <tr><th>Seeed Studio XIAO CH32X035</th><th>Seeed Studio Expansion Base for XIAO</th></tr>
    <tr><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:'auto', height:180, maxWidth:'100%', objectFit:'contain'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO-Expansion-Board/Update_pic/zheng1.jpg" alt="Seeed Studio Expansion Base for XIAO" style={{width:250, height:'auto'}}/></div></td></tr>
    <tr><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong></a></div></td></tr>
  </table>
</div>

Seeed Studio XIAO CH32X035 を Seeed Studio Expansion Base for XIAO に取り付けます。**USER** ボタンは D1 を、パッシブブザーは D3 を使用します。

<div style={{textAlign:'center'}}>{/* Image: expansion-buzzer-location.png. Expansion Base for XIAO USER button and onboard buzzer locations. */}</div>

### ソフトウェアの実装

**ステップ 1.** スケッチを Arduino IDE にコピーします。

<details>
<summary>Arduino スケッチ</summary>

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

**ステップ 2.** **R** を押しながら USB-C を接続して電源を入れるか、この機能に対応したスケッチの実行中に **R** を約 2 秒間押し続けます。**XIAO035BOOT** が表示されたら、Arduino IDE で **Upload** をクリックします。[R でアップロードモードに入る](/ja/xiao-ch32x035-getting-started#r-ボタンでアップロード)を参照してください。

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

**USER** を繰り返し押して離します。ボタンを押している間はブザーが鳴り、離すと止まります。

<div style={{textAlign:'center'}}>{/* Image: expansion-buzzer-result.gif. Show the USER button being pressed and released. */}</div>

## アナログ

Seeed Studio XIAO CH32X035 は、外部アナログ入力用に A0 から A3 を備えています。この例では A0 を読み取り、12 ビットの ADC 値をシリアルモニターに出力します。

### ハードウェアの準備

<div class="table-center">
  <table align="center">
    <tr><th>Seeed Studio XIAO CH32X035</th><th>Grove Base for XIAO</th><th>Grove Rotary Angle Sensor</th></tr>
    <tr><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:'auto', height:180, maxWidth:'100%', objectFit:'contain'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Grove-Shield-for-Seeeduino-XIAO/img/xiao_-Preview-25.png" alt="Grove Base for XIAO" style={{width:250, height:'auto'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Grove-Rotary_Angle_Sensor/img/rotary.jpg" alt="Grove Rotary Angle Sensor" style={{width:250, height:'auto'}}/></div></td></tr>
    <tr><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-Shield-for-Seeeduino-XIAO-p-4621.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-Rotary-Angle-Sensor.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong></a></div></td></tr>
  </table>
</div>

- Seeed Studio XIAO CH32X035 を Grove Base for XIAO に取り付けます。
- 回転角度センサーを **A0/D0** に接続します。

<div style={{textAlign:'center'}}>{/* Image: rotary-a0-wiring.png. Rotary angle sensor plugged into the A0/D0 Grove socket. */}</div>

### ソフトウェアの実装

**ステップ 1.** スケッチを Arduino IDE にコピーします。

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

**ステップ 2.** **R** を押しながら USB-C を接続して電源を入れるか、この機能に対応したスケッチの実行中に **R** を約 2 秒間押し続けます。**XIAO035BOOT** が表示されたら、Arduino IDE で **Upload** をクリックします。[R でアップロードモードに入る](/ja/xiao-ch32x035-getting-started#r-ボタンでアップロード)を参照してください。

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

**次に、**シリアルモニターを **115200** で開きます。

ノブを回し、12 ビットの生の読み取り値が変化することを確認します。ノブを回すと、読み取り値は **0～4095** の範囲で変化します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/pin-multiplexing/pm-02-analog-input-result.png" alt="Analog input bench test" style={{width:600, height:'auto'}}/></div>

## UART

`Serial` を使用して、USB シリアルモニターで出力を確認します。`Serial1` は **D6/TX** と **D7/RX** の USART1 を使用します。

### ハードウェアの準備

**3.3 V ロジック**の USB-UART アダプターを使用します。

<div class="table-center">
  <table align="center">
    <tr><th>USB-UART アダプター</th><th>Seeed Studio XIAO CH32X035</th></tr>
    <tr><td>GND</td><td>GND</td></tr>
    <tr><td>TX</td><td>D7/RX</td></tr>
    <tr><td>RX</td><td>D6/TX</td></tr>
    <tr><td>VCC</td><td>接続しないでください。XIAO には USB-C 経由で電源を供給します。</td></tr>
  </table>
</div>

<div style={{textAlign:'center'}}>{/* Image: uart-receive-connections.png. Center a pin-to-pin diagram showing adapter TX to D7/RX, adapter RX to D6/TX, and GND to GND. */}</div>

<div style={{textAlign:'center'}}>{/* Image: uart-receive-wiring.png. Adapter TX to D7/RX, adapter RX to D6/TX, and GND to GND, with VCC disconnected and the XIAO powered over USB-C. */}</div>

### ソフトウェアの実装

**ステップ 1.** スケッチを Arduino IDE にコピーします。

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

**ステップ 2.** **R** を押しながら USB-C を接続して電源を入れるか、この機能に対応したスケッチの実行中に **R** を約 2 秒間押し続けます。**XIAO035BOOT** が表示されたら、Arduino IDE で **Upload** をクリックします。[R でアップロードモードに入る](/ja/xiao-ch32x035-getting-started#r-ボタンでアップロード)を参照してください。

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

**ステップ 3.** まず USB-C 経由で XIAO に電源を供給し、次に USB-UART アダプターをコンピューターに接続します。

**ステップ 4.** Arduino のシリアルモニターを **115200** で開き、USB-UART アダプターからメッセージを送信します。

Arduino のシリアルモニターに、USB-UART アダプターから送信されたメッセージが表示されます。

:::warning

USB CDC が有効な場合、スケッチが実行されて `Serial.begin(...)` が呼び出されると、XIAO は USB シリアルポート（Windows では COM ポート）として表示されます。**Serial Monitor** で出力を確認するには、Arduino IDE でそのポートを選択します。

**注意：USB シリアルポートはアップロードポートとして使用できません。** スケッチをアップロードするには、[R ボタンを使ったアップロード手順](/ja/xiao-ch32x035-getting-started#r-ボタンでアップロード)に従ってください。

:::

<div style={{textAlign:'center'}}>{/* Image: uart-receive-result.png. Adapter terminal sending CH32 hello and XIAO Serial Monitor showing the received line. */}</div>

## I²C

デフォルトの I²C バスは、SDA に D4、SCL に D5 を使用します。Expansion Base for XIAO の OLED と RTC は、この共有バスを使用します。

### ハードウェアの準備

<div class="table-center">
  <table align="center">
    <tr><th>Seeed Studio XIAO CH32X035</th><th>Seeed Studio Expansion Base for XIAO</th></tr>
    <tr><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:'auto', height:180, maxWidth:'100%', objectFit:'contain'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO-Expansion-Board/Update_pic/zheng1.jpg" alt="Seeed Studio Expansion Base for XIAO" style={{width:250, height:'auto'}}/></div></td></tr>
    <tr><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong></a></div></td></tr>
  </table>
</div>

Seeed Studio XIAO CH32X035 を Seeed Studio Expansion Base for XIAO に取り付けます。OLED と PCF8563 は同じ I²C バスを共有します。

<div style={{textAlign:'center'}}>{/* Image: expansion-rtc-wiring.png. Center a photo of the Seeed Studio XIAO CH32X035 mounted on the expansion base. */}</div>

### ソフトウェアの実装

#### OLED にテキストを表示する

**ステップ 1.** Arduino IDE で **Library Manager** を開き、以下の各ライブラリの最新版をインストールします。

- **U8g2**

<div style={{textAlign:'center'}}>{/* Image: arduino-library-manager-u8g2.png. Show the U8g2 entry in Arduino IDE Library Manager. */}</div>

以下のリンクから最新リリースの ZIP をダウンロードすることもできます。Arduino IDE で **Sketch > Include Library > Add .ZIP Library...** を選択し、ダウンロードした ZIP を選びます。

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/olikraus/u8g2/tags" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> コードをダウンロード</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

**ステップ 2.** スケッチを Arduino IDE にコピーします。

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

**ステップ 3.** **R** を押しながら USB-C を接続して電源を入れるか、この機能に対応したスケッチの実行中に **R** を約 2 秒間押し続けます。**XIAO035BOOT** が表示されたら、Arduino IDE で **Upload** をクリックします。[R でアップロードモードに入る](/ja/xiao-ch32x035-getting-started#R-ボタンでアップロード)を参照してください。

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

画面に `CH32 hello world` が正しい向きで 1 行に表示されます。

<div style={{textAlign:'center'}}>{/* Image: expansion-oled-result.png. OLED showing CH32 hello world in the correct orientation. */}</div>

#### OLED に RTC の時刻を表示する

**ステップ 1.** Arduino IDE の **Library Manager** で最新の **U8g2** をインストールし、**Sketch > Include Library > Add .ZIP Library...** を使用して、以下の ZIP から **PCF8563** をインストールします。

[Arduino ライブラリのインストールガイド](https://wiki.seeedstudio.com/ja/How_to_install_Arduino_Library/)に従って、ZIP から U8g2 をインストールすることもできます。

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/olikraus/u8g2/tags" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> U8g2 をダウンロード</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/Bill2462/PCF8563-Arduino-Library/archive/a8873df0cb853346aff47680160c9805399bc6e4.zip" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> PCF8563 をダウンロード</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

**ステップ 2.** スケッチを Arduino IDE にコピーします。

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

**ステップ 3.** **R** を押しながら USB-C を接続して電源を入れるか、この機能に対応したスケッチの実行中に **R** を約 2 秒間押し続けます。**XIAO035BOOT** が表示されたら、Arduino IDE で **Upload** をクリックします。[R でアップロードモードに入る](/ja/xiao-ch32x035-getting-started#R-ボタンでアップロード)を参照してください。

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

- **1 行目：** `CH32 hello world`。
- **2 行目：** RTC の時刻は `12:00:00` から始まり、1 秒ごとに進みます。

:::note 開始時刻
開始時刻を変更するには、`setHour()`、`setMinut()`、`setSecond()` を編集します。スケッチは起動するたびに開始時刻を設定します。
:::

<div style={{textAlign:'center'}}>{/* Image: expansion-rtc-result.png. OLED retaining CH32 hello world with HH:MM:SS underneath. */}</div>

## SPI

Expansion Base for XIAO の microSD スロットは、XIAO の SPI バスを使用し、D2 をチップセレクトとして使用します。

### ハードウェアの準備

<div class="table-center">
  <table align="center">
    <tr><th>Seeed Studio XIAO CH32X035</th><th>Seeed Studio Expansion Base for XIAO</th></tr>
    <tr><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:'auto', height:180, maxWidth:'100%', objectFit:'contain'}}/></div></td><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO-Expansion-Board/Update_pic/zheng1.jpg" alt="Seeed Studio Expansion Base for XIAO" style={{width:250, height:'auto'}}/></div></td></tr>
    <tr><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong></a></div></td><td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong></a></div></td></tr>
  </table>
</div>

- Seeed Studio XIAO CH32X035 を Seeed Studio Expansion Base for XIAO に取り付けます。
- FAT16 または FAT32 の microSD カードを挿入します。この例は **8 GB の FAT32** カードでテストされています。
- スロットは **D2/CS**、**D8/SCK**、**D9/MISO**、**D10/MOSI** を使用します。

<div style={{textAlign:'center'}}>{/* Image: expansion-microsd-slot.png. Back of the Expansion Base for XIAO with the microSD slot and insertion orientation visible. */}</div>

### ソフトウェアの実装

**ステップ 1.** Arduino IDE の **Library Manager** で、Bill Greiman による最新の **SdFat** と **U8g2** をインストールします。

<div style={{textAlign:'center'}}>{/* Image: arduino-library-manager-sdfat.png. Show the SdFat entry by Bill Greiman. */}</div>

<div style={{textAlign:'center'}}>{/* Image: arduino-library-manager-u8g2.png. Show the U8g2 entry. */}</div>

以下の ZIP ファイルをダウンロードし、Arduino IDE の **Sketch > Include Library > Add .ZIP Library...** を使用してインストールすることもできます。

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/greiman/SdFat/releases/latest" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> SdFat をダウンロード</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/olikraus/u8g2/tags" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> U8g2 をダウンロード</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

**ステップ 2.** スケッチを Arduino IDE にコピーします。

<details>
<summary>Arduino スケッチ</summary>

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

**ステップ 3.** **R** を押しながら USB-C を接続して電源を入れるか、この機能に対応したスケッチの実行中に **R** を約 2 秒間押し続けます。**XIAO035BOOT** が表示されたら、Arduino IDE で **Upload** をクリックします。[R ボタンで書き込みモードに入る](/ja/xiao-ch32x035-getting-started#R-ボタンで書き込み)を参照してください。

<div style={{textAlign:'center'}}>{/* Image: xiao-ch32x035-uf2-upload.gif. Show R held during power-on, the XIAO035BOOT drive appearing, and the Arduino IDE Upload button. */}</div>

**次に、**シリアルモニターを **115200** で開きます。

- **OLED：** microSD の読み書き、CH32-01.TXT、および成功。
- **シリアルモニター：** microSD の読み書き：成功。
- **ファイルが存在する場合：** スケッチはファイルが存在することを表示し、既存のファイルを保持します。

<div style={{textAlign:'center'}}>{/* Image: expansion-microsd-result.png. OLED showing microSD R/W, CH32-01.TXT, and PASS. */}</div>

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけスムーズにご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
