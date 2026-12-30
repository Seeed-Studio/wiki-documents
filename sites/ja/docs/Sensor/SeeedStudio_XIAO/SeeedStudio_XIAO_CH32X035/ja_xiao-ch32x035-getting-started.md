---
description: "WCH CH32X035G8U6 QingKe V4C RISC-V（48 MHz、62 KB フラッシュ、20 KB SRAM）を搭載し、18 個の GPIO、10 個の ADC 入力、17 チャンネルの PWM、ネイティブ USB Type-C、TinyUF2、RGB LED を備えたボード。"
title: Seeed Studio XIAO CH32X035 入門ガイド
keywords:
  - XIAO CH32X035
  - CH32X035G8U6
  - Arduino IDE
  - TinyUF2
  - USB ISP
image: https://files.seeedstudio.com/wiki/seeed_logo/logo_2023.png
slug: /xiao-ch32x035-getting-started
last_update:
  date: 12/02/2026
  author: Seraphina
createdAt: '2026-12-10'
url: https://wiki.seeedstudio.com/ja/xiao-ch32x035-getting-started/
updatedAt: '2026-12-16'
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Seeed Studio XIAO CH32X035 入門ガイド

<div style={{textAlign: 'center'}}>
  <img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-hero.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:600, maxWidth:'100%', height:'auto'}}/>
</div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank">
  <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
  </a>
</div><br></br>

## はじめに

Seeed Studio XIAO CH32X035 は、WCH CH32X035G8U6 マイクロコントローラを従来の XIAO フォームファクタに搭載したコンパクトな RISC-V 開発ボードです。このマイクロコントローラは、最大 48 MHz で動作する 32 ビット QingKe V4C コア、ネイティブのフルスピード USB、12 ビット ADC、PWM 出力を備えたハードウェアタイマーを搭載しています。また、アドレス指定可能な RGB LED とバッテリー電圧検出回路を備え、スペースが限られたセンサー、USB 周辺機器、バッテリー駆動の用途に適しています。

### 特長

- **コンパクトな XIAO フォームファクタ。** 従来の XIAO レイアウトにより、センサーや拡張ボード向けの一般的なインターフェースがボードの端に配置されています。
- **ネイティブ USB を備えた RISC-V。** CH32X035G8U6 は、QingKe V4C RISC-V コアとネイティブのフルスピード USB デバイス対応を組み合わせています。
- **オンボード周辺機能。** アドレス指定可能な RGB LED とバッテリー電圧検出回路により、状態表示とバッテリー監視が可能です。

### 仕様

<div class="xiao-specifications">

| 製品 | XIAO CH32X035 |
|---------|-----------|
| **プロセッサ** | WCH CH32X035G8U6<br/>QingKe V4C RISC-V コア、最大 48 MHz |
| **RAM** | 20 KB SRAM |
| **フラッシュ** | 62 KB オンチップフラッシュ（デフォルトの TinyUF2 レイアウトではアプリケーションに 46 KB を使用可能） |
| **LED** | 緑色のユーザー LED × 1<br/>アドレス指定可能な RGB LED × 1 |
| **インターフェース** | GPIO × 18<br/>ADC 入力 × 10<br/>PWM × 17<br/>UART × 1（デフォルト）<br/>I²C × 1<br/>SPI × 1<br/>USB Type-C × 1 |
| **ボタン** | RESET ボタン × 1<br/>BOOT ボタン × 1 |
| **ソフトウェア互換性** | Arduino IDE、PlatformIO（Arduino フレームワーク） |

</div>

## ハードウェア概要

### 表面

<div style={{textAlign:'center'}}><a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-front.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-front.png" alt="XIAO CH32X035 front pinout" loading="lazy" style={{width:1000,maxWidth:'100%',height:'auto'}}/></a></div>

### 裏面

<div style={{textAlign:'center'}}><a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-back.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-back.png" alt="XIAO CH32X035 back pinout" loading="lazy" style={{width:1000,maxWidth:'100%',height:'auto'}}/></a></div>

## ピンマップ


<div class="xiao-pin-map">
  <table>
    <tr><th align="center">XIAO ピン</th><th align="center">機能</th><th align="center">チップピン</th><th align="center">代替機能</th><th align="center">説明</th><th align="center">Arduino 名</th></tr>
    <tr><td align="center">5V</td><td align="center">VBUS</td><td align="center"></td><td align="center"></td><td align="center">USB VBUS 電源</td><td align="center"></td></tr>
    <tr><td align="center">GND</td><td align="center">GND</td><td align="center"></td><td align="center"></td><td align="center">電源グラウンド</td><td align="center"></td></tr>
    <tr><td align="center">3V3</td><td align="center">3V3_OUT</td><td align="center"></td><td align="center"></td><td align="center">オンボードレギュレータからの 3.3 V 出力</td><td align="center"></td></tr>
    <tr><td align="center">D0</td><td align="center">A0</td><td align="center">PA0</td><td align="center">TIM2_CH1</td><td align="center">GPIO、ADC AIN0、PWM</td><td align="center">0</td></tr>
    <tr><td align="center">D1</td><td align="center">A1</td><td align="center">PA1</td><td align="center">TIM2_CH2</td><td align="center">GPIO、ADC AIN1、PWM</td><td align="center">1</td></tr>
    <tr><td align="center">D2</td><td align="center">A2</td><td align="center">PA2</td><td align="center">TIM2_CH3, USART2_TX</td><td align="center">GPIO、ADC AIN2、PWM、UART TX</td><td align="center">2</td></tr>
    <tr><td align="center">D3</td><td align="center">A3</td><td align="center">PA3</td><td align="center">TIM2_CH4, TIM3_CH1, USART2_RX</td><td align="center">GPIO、ADC AIN3、PWM、UART RX</td><td align="center">3</td></tr>
    <tr><td align="center">D4</td><td align="center">SDA</td><td align="center">PC19</td><td align="center">I²C1 SDA, SWCLK, TIM2_CH1, TIM3_CH1</td><td align="center">GPIO、I²C データ、SWD クロック、PWM</td><td align="center">4</td></tr>
    <tr><td align="center">D5</td><td align="center">SCL</td><td align="center">PC18</td><td align="center">I²C1 SCL, SWDIO, TIM3_CH2</td><td align="center">GPIO、I²C クロック、SWD データ、PWM</td><td align="center">5</td></tr>
    <tr><td align="center">D6</td><td align="center">TX</td><td align="center">PB10</td><td align="center">USART1_TX, TIM1_CH2</td><td align="center">GPIO、UART TX、PWM</td><td align="center">6</td></tr>
    <tr><td align="center">D7</td><td align="center">RX</td><td align="center">PB11</td><td align="center">USART1_RX, TIM1_CH3</td><td align="center">GPIO、UART RX、PWM</td><td align="center">7</td></tr>
    <tr><td align="center">D8</td><td align="center">SCK</td><td align="center">PA5</td><td align="center">SPI1_SCK</td><td align="center">GPIO、ADC AIN5、SPI クロック</td><td align="center">8</td></tr>
    <tr><td align="center">D9</td><td align="center">MISO</td><td align="center">PA6</td><td align="center">SPI1_MISO, TIM3_CH1</td><td align="center">GPIO、ADC AIN6、SPI MISO、PWM</td><td align="center">9</td></tr>
    <tr><td align="center">D10</td><td align="center">MOSI</td><td align="center">PA7</td><td align="center">SPI1_MOSI, TIM3_CH2</td><td align="center">GPIO、ADC AIN7、SPI MOSI、PWM</td><td align="center">10</td></tr>
    <tr><td align="center">D11</td><td align="center">A4</td><td align="center">PC3</td><td align="center">TIM1_CH4</td><td align="center">GPIO、ADC AIN13、PWM</td><td align="center">11</td></tr>
    <tr><td align="center">D12</td><td align="center">A5</td><td align="center">PB0</td><td align="center">TIM1_CH2N, USART4_TX</td><td align="center">GPIO、ADC AIN8、PWM、UART TX</td><td align="center">12</td></tr>
    <tr><td align="center">D13</td><td align="center">SS</td><td align="center">PB3</td><td align="center">TIM2_CH3/CH3N, USART3_TX</td><td align="center">GPIO、SPI ソフトウェアチップセレクト、PWM、UART TX</td><td align="center">13</td></tr>
    <tr><td align="center">D14</td><td align="center">TP4</td><td align="center">PB4</td><td align="center">TIM2_CH4, TIM3_CH1, USART3_RX</td><td align="center">GPIO、PWM、UART RX</td><td align="center">14</td></tr>
    <tr><td align="center">D15</td><td align="center">TP11</td><td align="center">PB1</td><td align="center">TIM1_CH3N, USART4_RX</td><td align="center">GPIO、ADC AIN9、PWM、UART RX</td><td align="center">15</td></tr>
    <tr><td align="center">D16</td><td align="center">TP10</td><td align="center">PB6</td><td align="center">TIM1_CH1N</td><td align="center">GPIO、PWM</td><td align="center">16</td></tr>
    <tr><td align="center">D17</td><td align="center">TP9</td><td align="center">PB7</td><td align="center">TIM1_CH2N</td><td align="center">GPIO、PWM</td><td align="center">17</td></tr>
    <tr><td align="center">ユーザー LED</td><td align="center">LED_BUILTIN</td><td align="center">PA4</td><td align="center"></td><td align="center">GPIO、アクティブローの緑色ユーザー LED</td><td align="center">LED_BUILTIN</td></tr>
    <tr><td align="center">RGB LED</td><td align="center">PIN_NEOPIXEL</td><td align="center">PB8</td><td align="center"></td><td align="center">GPIO、オンボード RGB LED データ</td><td align="center">PIN_NEOPIXEL</td></tr>
    <tr><td align="center">RESET</td><td align="center">K1</td><td align="center">PB12</td><td align="center"></td><td align="center">GPIO、アクティブローのボタン入力</td><td align="center">USER_BTN</td></tr>
    <tr><td align="center">バッテリー検出</td><td align="center">A6</td><td align="center">PC0</td><td align="center"></td><td align="center">ADC AIN10、バッテリー電圧検出</td><td align="center">A6</td></tr>
    <tr><td align="center">バッテリー検出有効化</td><td align="center">BAT_EN</td><td align="center">PB9</td><td align="center"></td><td align="center">GPIO、アクティブハイのバッテリー検出有効化</td><td align="center">PB9</td></tr>
  </table>
</div>

## はじめに

### ハードウェアの準備

必要なもの：

- Seeed Studio XIAO CH32X035 × 1
- コンピューター × 1
- USB Type-C ケーブル × 1

<br></br>

:::tip
データ転送に対応した USB Type-C ケーブルを使用してください。
:::

### ソフトウェアの準備

XIAO CH32X035 の推奨プログラミングツールは Arduino IDE です。そのため、ソフトウェアの準備として Arduino のインストールを完了する必要があります。

:::tip
Arduino を初めて使用する場合は、[Arduino 入門ガイド](https://wiki.seeedstudio.com/ja/Getting_Started_with_Arduino/)を参照することを強くお勧めします。
:::

- **ステップ 1.** お使いのオペレーティングシステムに合わせて、Arduino IDE の安定版をダウンロードしてインストールします。

<div class="download_arduino_container" style={{textAlign: 'center'}}>
    <a class="download_arduino_item" href="https://www.arduino.cc/en/software"><strong><span><font color={'FFFFFF'} size={"4"}>Arduino IDE をダウンロード</font></span></strong></a>
</div>

- **ステップ 2.** Arduino アプリケーションを起動します。

- **ステップ 3.** WCH 開発ボードパッケージのインデックスを追加します。

    **File > Preferences > Additional boards manager URLs** に次の URL を追加し、**OK** をクリックします：

    ```text
    https://raw.githubusercontent.com/openwch/arduino_core_ch32/dev-index/package_ch32v_dev_index.json
    ```

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-01-arduino-board-index.png" alt="WCH development index in Additional Boards Manager URLs" style={{width:1000, maxWidth:'100%', height:'auto'}}/></div>

- **ステップ 4.** WCH コアをインストールし、XIAO ボードのサポートを追加します。

    **Tools > Board > Boards Manager...** を開き、**CH32** を検索して、WCH の **CH32 MCU EVT Boards** をインストールします。


:::note

XIAO CH32X035 のサポートは WCH Arduino コアへの組み込みに向けて審査中ですが、このパッケージを使用してボードのサポートを追加できます。

スクリプトを実行する前に、Arduino IDE の **Boards Manager** から WCH の **CH32 MCU EVT Boards** パッケージのバージョン `1.0.8-dev.4` をインストールしてください。コアをインストールしたら、お使いのオペレーティングシステムに応じて以下の手順に従ってください。

<Tabs>
<TabItem value="windows" label="Windows" default>

1. Arduino IDE を終了します。[XIAO CH32X035 Arduino サポートパッケージ](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-arduino-support-v1.1.zip)をダウンロードして展開します。
2. `install.ps1` を含むフォルダーで PowerShell を開き、次のコマンドを実行します。

   ```powershell
   powershell -ExecutionPolicy Bypass -File .\install.ps1
   ```

</TabItem>
<TabItem value="macos" label="macOS">

これらの手順には Apple シリコン搭載の Mac が必要です。このバージョンの WCH ツールチェーンは Intel ベースの Mac に対応していません。

1. Arduino IDE を終了します。
2. ターミナルを開き、以下のブロック全体を実行します。サポートパッケージを `~/Downloads/XIAO-CH32X035` にダウンロードして展開し、インストーラーを実行します。

   ```bash
   dir="$HOME/Downloads/XIAO-CH32X035"
   zip="$dir/xiao-ch32x035-arduino-support-v1.1.zip"
   mkdir -p "$dir" &&
     curl -fLsS 'https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-arduino-support-v1.1.zip' -o "$zip" &&
     unzip -oq "$zip" -d "$dir" &&
     bash "$dir/xiao-ch32x035-arduino-kit/install.sh"
   ```

</TabItem>
</Tabs>

スクリプトが終了したら、Arduino IDE を再度開き、**Tools > Board** から **Seeed Studio XIAO CH32X035** を選択します。

:::

## Arduino IDE で最初のプログラムを書き込む {#run-your-first-blink-program}

この例では、オンボードの緑色 LED を点滅させます。

### ステップ 1. Blink デモを開く

XIAO CH32X035 ボードのサポートを追加したら、Arduino IDE を開き、**File > Examples > 01.Basics > Blink** を選択して、組み込みの Blink サンプルを開きます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-04-arduino-open-blink-example.png" alt="Opening Blink from File > Examples > 01.Basics in Arduino IDE" style={{width:1000, maxWidth:'100%', height:'auto'}}/></div>

**Seeed Studio XIAO CH32X035** を選択し、**Tools** メニューで次の設定を確認します。

- **Flash layout:** `16K Bootloader (app at 0x4000)`
- **Upload method:** `UF2`
- **USB support（利用可能な場合）:** `USB CDC Serial (default)` を選択

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-03-arduino-xiao-tools-settings.png" alt="XIAO CH32X035 selected in Arduino IDE with the 16K bootloader layout, UF2 upload method, and USB CDC Serial" style={{width:1000, maxWidth:'100%', height:'auto'}}/></div>

### ステップ 2. R で書き込みモードに入る {#upload-with-r-button}

1. ボードから USB-C ケーブルを取り外します。
2. **R（RESET）** を押したまま USB-C データケーブルを再接続します。コンピューターに `XIAO035BOOT` ドライブが表示されたら、**R** を離します。
3. ファイルマネージャーに `XIAO035BOOT` が表示されたら、Arduino IDE で **Upload** をクリックします。**書き込む前に、コンピューターに Python 3 がインストールされていることを確認してください。**

   <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-05-arduino-click-upload.png" alt="Upload button in the Arduino IDE toolbar" style={{width:850, maxWidth:'100%', height:'auto'}}/></div>

:::tip

**R** ボタンには、書き込みモードへの移行と現在のスケッチの再起動という 2 つの機能があります。

1. **書き込みモードに入る**
   - **USB-C が接続されていない場合：** **R** を押したまま USB-C ケーブルを接続します。`XIAO035BOOT` が表示されたら **R** を離します。

     <div style={{textAlign:'center'}}><img loading="lazy" src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-06-hold-r-connect-usb-uf2-drive.gif" alt="Hold R while connecting USB-C to open the XIAO035BOOT drive" style={{width:560, maxWidth:'100%', height:'auto'}}/></div>

   - **スケッチの実行中：** **R** を約 2 秒間押し続け、`XIAO035BOOT` が表示されたら離します。実行中のスケッチが、R の長押しによる書き込みモードへの移行に対応している必要があります。

     <div style={{textAlign:'center'}}><img loading="lazy" src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-06-hold-r-2s-uf2-drive.gif" alt="Hold R for about 2 seconds to open the XIAO035BOOT drive" style={{width:560, maxWidth:'100%', height:'auto'}}/></div>

   ドライブが表示されませんか？[XIAO035BOOT が見つからない場合は？](#XIAO035BOOTが見つからない)を参照してください。

2. **現在のスケッチを再起動する**
   - **R** を短く押して離すと、スケッチが再起動します。

:::

### ステップ 3. Blink が動作していることを確認する

書き込み後、緑色のユーザー LED が 1 秒間点灯し、1 秒間消灯する動作を繰り返します。LED は `PA4` に接続されており、アクティブローです。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-07-blink-green-led.gif" alt="The onboard green user LED blinking while the Blink sketch runs" style={{width:480, maxWidth:'100%', height:'auto'}}/></div>

## UF2 ファイルを手動で書き込む {#upload-uf2-manually}

Arduino IDE で Upload をクリックする代わりに、TinyUF2 を使ってスケッチを手動で書き込むこともできます。**16K Bootloader (app at 0x4000)** のフラッシュレイアウトで XIAO CH32X035 向けにビルドされた `.uf2` ファイルを使用してください。

1. [R で書き込みモードに入る](#Rボタンで書き込む)の手順に従って、`XIAO035BOOT` ドライブを開きます。
2. `.uf2` ファイルを `XIAO035BOOT` ドライブにドラッグします。

書き込みが成功すると、ボードは書き込みモードを終了し、新しいスケッチを実行します。例えば、Blink を書き込んだ後は、緑色のユーザー LED が 1 秒間点灯し、1 秒間消灯する動作を繰り返します。

## RGB LED を使ってみる

XIAO CH32X035 には、アドレス指定可能な **WS2812B** RGB LED が 1 個搭載されています。以下の例では、Arduino IDE でこれを制御する方法を示します。

以下の ZIP ファイルをダウンロードしてください。

📄 **[ZIP]** <a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-onboard-rgb.zip" download>オンボード RGB のサンプル</a>

<details>
<summary>OnboardRGB.ino を表示</summary>

```cpp
/*
 * rgb-blink - user LED / WS2812 RGB alternating blink
 *
 *  - User LED (green, PA4, active LOW) and the WS2812B-2020 on PB8 take
 *    turns, one second each: green LED on + RGB off  ->  green LED off +
 *    RGB on, the RGB stepping dim red -> green -> blue. Forever, visible
 *    by just plugging USB.
 *
 *  Console is the core USB CDC (115200): the WS2812 timing line at boot,
 *  then one line per step.
 *
 *  The RGB goes through WS2812_CH32 (src/, timer-triggered DMA into GPIO
 *  BSHR): pulse widths are hardware-exact, nothing is masked while the
 *  frame goes out, so the USB CDC and SysTick keep running. No bit-banging
 *  and no calibration here.
 */
#include <Arduino.h>
#include "WS2812_CH32.h"

#define PHASE_MS       1000     /* each half of the alternation     */
#define RGB_MAX          40     /* dim: 255 on a 2020 is blinding   */

/* RGB on-steps: dim red -> green -> blue, one per RGB half-phase */
static const uint8_t rgb_wheel[3][3] = {
    { RGB_MAX, 0, 0 }, { 0, RGB_MAX, 0 }, { 0, 0, RGB_MAX },
};
static const char *const rgb_names[3] = { "RED", "GREEN", "BLUE" };

static WS2812_CH32 g_strip(PIN_NEOPIXEL, 1);   /* PB8, one WS2812B-2020 */

static uint8_t g_rgb_on;       /* which of the two LEDs is lit now  */
static uint8_t g_rgb_idx;
static uint32_t g_phase_tick;  /* anchored in setup(), after millis() is live */

/* One step: swap which LED is lit, the RGB side advances through the wheel. */
static void led_phase_tick(void)
{
    g_rgb_on ^= 1;
    if (g_rgb_on) {
        digitalWrite(LED_BUILTIN, HIGH);
        g_strip.setPixel(0, rgb_wheel[g_rgb_idx][0], rgb_wheel[g_rgb_idx][1],
                         rgb_wheel[g_rgb_idx][2]);
        Serial.print("RGB: ");
        Serial.println(rgb_names[g_rgb_idx]);
        g_rgb_idx = (uint8_t)((g_rgb_idx + 1) % 3);
    } else {
        digitalWrite(LED_BUILTIN, LOW);
        g_strip.clear();
        Serial.println("RGB: off (user LED)");
    }
    if (!g_strip.show()) {
        Serial.println("WS2812: frame did not complete");
    }
}

void setup()
{
    digitalWrite(LED_BUILTIN, HIGH);  // The green LED is active low.
    pinMode(LED_BUILTIN, OUTPUT);
    bool rgb_ok = g_strip.begin();

    Serial.begin(115200);
    /* The core CDC writer drops output until the host opens the port
     * (DTR). Wait bounded so the banner is not lost. */
    uint32_t t_serial = millis();
    while (!Serial && millis() - t_serial < 2500) {
        delay(10);
    }
    Serial.println();
    Serial.println("rgb-blink: user LED / RGB alternating blink");
    /* What the driver measured and what the LED sees (WS2812B-2020-V6 wants
     * T0H 220-380, T1H 580-1000, bit 650-1850 ns): timer-triggered DMA, the
     * tick picked from the measured timer clock and DMA cost. */
    Serial.print("WS2812: TIM1 clk ");
    Serial.print(g_strip.timClkHz());
    Serial.print(" Hz, DMA ");
    Serial.print(g_strip.dmaCyclesPerWord());
    Serial.print(" cyc/word, ");
    Serial.print(g_strip.ticksPerBit());
    Serial.print(" ticks/bit");
    if (rgb_ok) {
        Serial.print(", tick ");
        Serial.print(g_strip.tickHz());
        Serial.print(" Hz, T0H ");
        Serial.print(g_strip.t0hNs());
        Serial.print(" ns, T1H ");
        Serial.print(g_strip.t1hNs());
        Serial.print(" ns, bit ");
        Serial.print(g_strip.bitNs());
        Serial.println(" ns");
    } else {
        Serial.println(" - begin() failed, no RGB");
    }

    g_rgb_on = 0;
    g_rgb_idx = 0;
    digitalWrite(LED_BUILTIN, LOW);
    g_phase_tick = millis();
}

void loop()
{
    uint32_t now = millis();

    if (now - g_phase_tick < PHASE_MS) {
        return;
    }
    g_phase_tick = now;          /* not +=: never catch up with a frame burst */
    led_phase_tick();
}
```

</details>

**ステップ 1.** ZIP ファイルを展開し、Arduino IDE で `OnboardRGB/OnboardRGB.ino` を開きます。付属の `WS2812_CH32.cpp` と `WS2812_CH32.h` ファイルは、スケッチと同じフォルダーに置いてください。

**ステップ 2.** <a href="#upload-with-r-button">R ボタンでアップロードモードに入る</a>の手順に従って、スケッチをアップロードします。

オンボードの緑色のユーザー LED と RGB LED が、1 秒ずつ交互に点灯します。RGB LED は点灯するたびに、赤、緑、青の順に色が変わります。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-08-onboard-rgb-demo.gif" alt="The onboard green user LED and RGB LED taking turns lighting up" style={{width:480, maxWidth:'100%', height:'auto'}}/></div>

## バッテリーと電源管理

この Arduino のサンプルは、オンボード ADC でバッテリー電圧を測定し、Arduino IDE のシリアルモニターに 1 秒ごとに測定値を表示します。

- **ステップ 1.** XIAO CH32X035、USB-C データケーブル、バッテリーを用意します。

- **ステップ 2.** <a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XiaoCh32x035_BatteryVoltage.zip" download="XiaoCh32x035_BatteryVoltage.zip">Arduino バッテリー電圧サンプルの ZIP ファイル</a>をダウンロードして展開し、Arduino IDE で `XiaoCh32x035_BatteryVoltage.ino` を開きます。`.ino` ファイルと `.h` ファイルが同じスケッチフォルダー内に残るよう、展開したフォルダー構造を維持してください。

  Arduino IDE で **Tools > USB support (if available) > USB CDC Serial (default)** を選択し、[R ボタンでアップロードモードに入る](#R-ボタンでアップロード)の手順に従います。

<details>
<summary>XiaoCh32x035_BatteryVoltage.ino</summary>

```cpp
#include <Arduino.h>
#include "xiao_ch32x035.h"

#define PERIOD_MS      1000
#define ADC_FULL_SCALE 4095
#define ADC_CHANNEL    10   /* PC0 = ADC1_IN10 */
#define VREFINT_TYP_MV 1200
#define AVG_N          16

static uint32_t g_cycle_deadline;
static uint32_t g_hb_t0;
static bool g_hb_on;

static void adc_single_init(void)
{
    RCC_APB2PeriphClockCmd(RCC_APB2Periph_ADC1, ENABLE);
    ADC_CLKConfig(ADC1, ADC_CLK_Div16);   /* 48MHz/16 = 3MHz fADC - aligns
                                              with the DS Table 3-25 error
                                              spec conditions (fADC=3MHz);
                                              CTLR3 reset value is an illegal
                                              divider encoding and must be
                                              programmed (RM 10.3.15) */

    ADC_InitTypeDef init = { 0 };
    init.ADC_Mode = ADC_Mode_Independent;
    init.ADC_ScanConvMode = DISABLE;
    init.ADC_ContinuousConvMode = DISABLE;
    init.ADC_ExternalTrigConv = ADC_ExternalTrigConv_None;
    init.ADC_DataAlign = ADC_DataAlign_Right;
    init.ADC_NbrOfChannel = 1;
    ADC_Init(ADC1, &init);

    ADC_Cmd(ADC1, ENABLE);                /* single wake-up write: ADON was 0
                                             (writing 1 twice would start a
                                             conversion, RM 10.3.3) */
    delay(2);
}

/* One software-triggered conversion on ch at the maximum sample time.
 * Returns the raw result; the caller decides to use or discard it. */
static uint16_t adc_convert(uint8_t ch)
{
    ADC_RegularChannelConfig(ADC1, ch, 1, ADC_SampleTime_11Cycles);
    ADC1->STATR = 0;
    ADC_SoftwareStartConvCmd(ADC1, ENABLE);
    while (!ADC_GetFlagStatus(ADC1, ADC_FLAG_EOC))
        ;
    return ADC1->RDATAR;
}

/* After a channel switch, run one discarded conversion so Cs precharges to
 * the new pin, then take AVG_N real conversions and average them. */
static uint32_t adc_read_ch(uint8_t ch)
{
    (void)adc_convert(ch);                /* dummy: flush Cs onto this pin */
    uint32_t sum = 0;
    for (uint8_t i = 0; i < AVG_N; i++)
        sum += adc_convert(ch);
    return sum / AVG_N;
}

/* A discarded conversion on the internal ~1.2V reference (channel 15,
 * directly selectable on X035 - no enable bit) parks Cs at mid-scale
 * between measurement windows. */
static void adc_vref_flush(void)
{
    (void)adc_convert(ADC_Channel_Vrefint);
}

/* Self-calibration (v2.1): measure the internal reference with the same
 * dummy + average pattern and derive the actual ADC reference K[mV]. */
static uint32_t adc_vref_cal(void)
{
    (void)adc_convert(ADC_Channel_Vrefint);   /* dummy: mux settle */
    uint32_t sum = 0;
    for (uint8_t i = 0; i < AVG_N; i++)
        sum += adc_convert(ADC_Channel_Vrefint);
    return VREFINT_TYP_MV * ADC_FULL_SCALE / (sum / AVG_N);
}

/*
 * One gated measurement window: enable the divider switch, settle, convert
 * (dummy + 16 averaged inside adc_read_ch), disable the switch again.
 * Returns the averaged raw value.
 */
static uint32_t bat_measure_raw(void)
{
    digitalWrite(BAT_EN, HIGH);
    delay(1);                       /* GLF72101 turn-on + node charge through 5K */
    uint32_t raw = adc_read_ch(ADC_CHANNEL);
    digitalWrite(BAT_EN, LOW);
    return raw;
}

/* Battery-side mV from the divider raw count, using the self-calibrated
 * reference K. Local to this sample: xiao_bat_mv() in the BSP uses the
 * nominal 3300mV. */
static uint32_t bat_raw_to_mv(uint32_t raw, uint32_t k_mv)
{
    return (uint32_t)((uint64_t)raw * k_mv * BAT_DIV_FACTOR / ADC_FULL_SCALE);
}

static void blink_user(uint8_t times, uint16_t on_ms, uint16_t off_ms)
{
    while (times--) {
        digitalWrite(LED_USER, LED_USER_ON);
        delay(on_ms);
        digitalWrite(LED_USER, LED_USER_OFF);
        delay(off_ms);
    }
}

/* 1s heartbeat, 50ms on, non-blocking (app-alive marker; the bootloader
 * DFU pattern is a double blink with a long pause, dev-guide #17). */
static void heartbeat_task(void)
{
    uint32_t now = millis();
    if (g_hb_on) {
        if (now - g_hb_t0 >= 50) {
            digitalWrite(LED_USER, LED_USER_OFF);
            g_hb_on = false;
            g_hb_t0 = now;
        }
    } else if (now - g_hb_t0 >= 950) {
        digitalWrite(LED_USER, LED_USER_ON);
        g_hb_on = true;
        g_hb_t0 = now;
    }
}

void setup()
{
    led_user_init();
    blink_user(3, 60, 120);

    /* BAT_EN idle low (divider off) before anything else touches it */
    pinMode(BAT_EN, OUTPUT);
    digitalWrite(BAT_EN, LOW);

    /* PC0 as analog input */
    RCC_APB2PeriphClockCmd(RCC_APB2Periph_GPIOC, ENABLE);
    GPIO_InitTypeDef gpio = { 0 };
    gpio.GPIO_Pin = GPIO_Pin_0;
    gpio.GPIO_Mode = GPIO_Mode_AIN;
    GPIO_Init(GPIOC, &gpio);

    adc_single_init();

    Serial.begin(115200);                 /* USB CDC Serial in Arduino IDE */
    Serial.println();
    Serial.println("14-bat-voltage v2.1: battery voltage via divider (F&P 13)");
    Serial.println("BAT: chain = VBAT -> GLF72101(EN=PB9) -> R9/R10 10K+10K div2 -> PC0 (ADC1_IN10)");
    Serial.println("BAT: no battery connector on board - inject/measure at VBAT vs GND");
    Serial.println("BAT: VREFINT self-cal, K = 1200*4095/raw re-derived each round; mV = raw*K*2/4095");
    Serial.println("BAT: VDD printed per line (DMM cross-check); pass <= +/-50mV vs DMM at VBAT");

    g_cycle_deadline = millis();          /* anchor at end of setup (dev-guide #18) */
    g_hb_t0 = millis();
    g_hb_on = false;
}

void loop()
{
    heartbeat_task();

    if (millis() - g_cycle_deadline < PERIOD_MS)
        return;
    g_cycle_deadline += PERIOD_MS;

    adc_vref_flush();                     /* park Cs at ~1.2V before the window */
    uint32_t k_mv = adc_vref_cal();       /* self-calibrate against VREFINT */
    uint32_t raw = bat_measure_raw();
    uint32_t mv = bat_raw_to_mv(raw, k_mv);

    Serial.print("BAT: ");
    Serial.print(mv);
    Serial.print("mV(raw=");
    Serial.print(raw);
    Serial.print(",div=2,VDD=");
    Serial.print(k_mv);
    Serial.println("mV)");
}
```

</details>

- **ステップ 3.** USB-C データケーブルを取り外します。バッテリーのプラス線を VBAT に、マイナス線を GND に接続します。

- **ステップ 4.** USB-C データケーブルを再接続します。Arduino IDE の **Tools > Port** でボードのシリアルポートを選択し、**Tools > Serial Monitor** を開いて **115200 baud** を選択します。スケッチは次の形式で 1 秒ごとに 1 行出力します。

```text
BAT: <mV>mV(raw=<count>,div=2,VDD=<mV>mV)
```

- `BAT` はミリボルト単位のバッテリー電圧です。
- `raw` は ADC の生のカウント値です。
- `div` は電圧の変換倍率です。分圧回路によってバッテリー電圧が半分になるため、スケッチは測定値を 2 倍します。
- `VDD` はミリボルト単位の ADC 基準電圧で、内部基準電圧から推定されます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-09-battery-voltage-serial-monitor.png" alt="Battery voltage readings in the Arduino IDE Serial Monitor" style={{width:740, maxWidth:'100%', height:'auto'}}/></div>

:::warning

ここで選択した USB CDC シリアルポートはシリアル出力の表示専用であり、UF2 ファイルのアップロードには使用できません。スケッチをアップロードするには、[R ボタンでアップロードモードに入る](#R-ボタンでアップロード)の手順に従ってください。

:::

{/*
## R ボタンによるソフトウェアリセット {#arduino-software-reset}

以下のコードを追加した後、ボードの電源が入っている状態で **R** を短く押すと、実行中のスケッチが再起動します。

### スケッチにソフトウェアリセットを追加する

**ステップ 1.** `setup()` の前に次のコードを追加します：

```cpp
// The R button is connected to PB12 and reads LOW when pressed.
constexpr int resetButton = PB12;

void checkResetButton() {
  if (digitalRead(resetButton) != LOW) {
    return;
  }

  // Confirm the press after 20 ms to debounce the button.
  delay(20);
  if (digitalRead(resetButton) != LOW) {
    return;
  }

  // Wait for release and allow 50 ms for the signal to settle before resetting.
  do {
    while (digitalRead(resetButton) == LOW) {
      delay(5);
    }
    delay(50);
  } while (digitalRead(resetButton) == LOW);

  NVIC_SystemReset();
}
```

**ステップ 2.** `setup()` の中に次の行を追加します：

```cpp
pinMode(resetButton, INPUT_PULLUP);
```

**ステップ 3.** `loop()` の中に次の行を追加します：

```cpp
checkResetButton();
```

**スケッチに長い待機時間がある場合：** 以下のヘルパー関数を `setup()` の前に追加し、`delay(500);` のような呼び出しを `waitWithReset(500);` に置き換えることで、短いボタン押下を見逃さないようにします。

```cpp
void waitWithReset(unsigned long durationMs) {
  const unsigned long start = millis();
  while (millis() - start < durationMs) {
    checkResetButton();
    delay(5);
  }
}
```

### Blink でテストする

この例では、上記の手順を Blink に追加します。3回の素早い点滅により、スケッチが再起動したことを確認できます。

<details>
<summary>Blink スケッチの全体を表示</summary>

```cpp
constexpr int userLed = PA4;

// Reuse 1: The R button is connected to PB12 and reads LOW when pressed.
constexpr int resetButton = PB12;

void checkResetButton() {
  if (digitalRead(resetButton) != LOW) {
    return;
  }

  // Confirm the press after 20 ms to debounce the button.
  delay(20);
  if (digitalRead(resetButton) != LOW) {
    return;
  }

  // Wait for release and allow 50 ms for the signal to settle before resetting.
  do {
    while (digitalRead(resetButton) == LOW) {
      delay(5);
    }
    delay(50);
  } while (digitalRead(resetButton) == LOW);

  NVIC_SystemReset();
}

// Blink uses this instead of delay() to check the button while waiting.
void waitWithReset(unsigned long durationMs) {
  const unsigned long start = millis();
  while (millis() - start < durationMs) {
    checkResetButton();
    delay(5);
  }
}

void setup() {
  pinMode(userLed, OUTPUT);
  pinMode(resetButton, INPUT_PULLUP);  // Reuse 2: Initialize the R button.

  // Flash three times at startup so a restart is easy to spot.
  for (int i = 0; i < 3; ++i) {
    digitalWrite(userLed, LOW);
    delay(60);
    digitalWrite(userLed, HIGH);
    delay(120);
  }
}

void loop() {
  digitalWrite(userLed, LOW);
  waitWithReset(500);  // Reuse 3: Keep checking the R button while waiting.
  digitalWrite(userLed, HIGH);
  waitWithReset(500);
}
```

</details>

[R でアップロードモードに入る](#R-ボタンでアップロード)の手順に従います。緑色の LED がゆっくり点滅したら、USB を接続したまま **R** を短く押します。LED が素早く3回点滅した後、再びゆっくり点滅すれば、スケッチは再起動しています。
*/}


## オンボードの TinyUF2 ブートローダーを復元する {#restore-tinyuf2}

以下のいずれかが発生した場合は、TinyUF2 ブートローダーの復元を試してください：

- ボードが UF2 アップロードモードに入れない。
- R を短く押してもスケッチをリセットできない。
- スケッチの実行中に R を長押ししても UF2 ドライブを開けない。
- TinyUF2 ブートローダーが上書きされた。

:::caution
復元によって現在のアプリケーションが上書きされる場合があります。バックアップを取り、バッテリー、外部電源、その他の WCH ボードを取り外してください。
:::

### ステップ 1. ブートローダーを書き込む

<Tabs>
<TabItem value="windows" label="Windows" default>

1. [XIAO CH32X035 ブートローダー復元キット](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-bootloader-recovery.zip)をダウンロードして展開します。
2. Zadig を使用して WinUSB ドライバーをインストールします。

<details>
<summary>Zadig ドライバーのインストール手順</summary>

1. [Zadig](https://zadig.akeo.ie/) を開き、**Options > List All Devices** を選択します。
2. **B (BOOT)** を押しながら USB-C を再接続します。**USB Module**（`1A86:55E0`）のみを選択します。
3. 現在のドライバーがすでに **WinUSB** の場合は、インストールをスキップします。それ以外の場合は、右側で **WinUSB** を選択し、**Install Driver** または **Replace Driver** をクリックします。

   <div style={{textAlign:'center'}}><img loading="lazy" src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-bootloader-zadig-install-winusb.png" alt="Select USB Module (1A86:55E0) and replace the driver with WinUSB" style={{width:480, maxWidth:'100%', height:'auto'}}/></div>
4. **B** を押しながら USB-C を再度接続します。左側に **WinUSB** と表示されていることを確認し、Zadig を閉じます。

   <div style={{textAlign:'center'}}><img loading="lazy" src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-bootloader-zadig-confirm-winusb.png" alt="Confirm the current driver is WinUSB" style={{width:480, maxWidth:'100%', height:'auto'}}/></div>

USB Module が表示されなくなった場合は、B を使って USB ISP モードに再度入ります。

</details>

3. `flash.bat` をダブルクリックし、管理者権限の確認画面で承認します。
4. 指示が表示されたら、**B (BOOT)** を押しながら USB-C を再接続します。1～2秒後に B を離します。USB ISP がすでに検出されている場合は、書き込みが自動的に開始されます。

</TabItem>
<TabItem value="macos" label="macOS">

追加の USB ドライバーは不要です。ターミナルで以下のコマンドを実行し、復元ツールをダウンロード、展開、起動します。

```bash
dir="$HOME/Downloads/XIAO-CH32X035"
zip="$dir/xiao-ch32x035-bootloader-recovery.zip"
mkdir -p "$dir" &&
  curl -fLsS 'https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-bootloader-recovery.zip' -o "$zip" &&
  unzip -oq "$zip" -d "$dir" &&
  bash "$dir/xiao-ch32x035-bootloader-kit-1.0.2/flash.sh"
```

指示が表示されたら、**B (BOOT)** を押しながら USB-C を再接続します。1～2秒後に B を離します。

</TabItem>
</Tabs>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-bootloader-flashed-successfully.png" alt="Terminal log showing the bootloader flash verification and success message" style={{width:1000, maxWidth:'100%', aspectRatio:'1680 / 480', objectFit:'cover', objectPosition:'bottom'}}/></div>

`Bootloader flashed successfully.` と表示されたら、ステップ 2 に進みます。

### ステップ 2. Blink UF2 をアップロードする

1. USB-C を取り外します。
2. **R (RESET)** を押しながら USB-C を再接続します。`XIAO035BOOT` が表示されたら R を離します。
3. 付属の <a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XIAO-CH32X035-Blink-v2.uf2" download="XIAO-CH32X035-Blink-v2.uf2">XIAO-CH32X035-Blink-v2.uf2</a> ファイルをドライブにドラッグします。

ボードが再起動し、オンボードの緑色のユーザー LED が点滅します。

## トラブルシューティング

### Q1: XIAO035BOOT が見つからない場合はどうすればよいですか？ {#xiao035boot-not-found}

ファイルマネージャーに `XIAO035BOOT` が表示されない場合は、USB ケーブルがデータ転送に対応していることを確認し、R を押しながら USB をコンピューターの別のポートに再接続します（[R でアップロードモードに入る](#R-ボタンでアップロード)を参照）。それでもドライブが表示されない場合は、[オンボードの TinyUF2 ブートローダーを復元する](#TinyUF2-を復元)を参照してください。

## リソース

**ハードウェア設計**

- **📄[データシート]** [CH32X035DS0](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/CH32X035DS0.PDF)
- **📄[回路図]** [XIAO CH32X035 回路図](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XIAO_CH32X035_V1.00_SCH_261202.pdf)
- **🗃️[PCB 設計ファイル]**
  - [XIAO CH32X035 KiCad プロジェクト](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XIAO_CH32X035_V1.00_SCH%26PCB_261202.zip)
- **🗃️[PCB 設計ライブラリ]**
  - [XIAO シリーズ KiCad フットプリント](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip)
  - [XIAO シリーズ KiCad 回路図シンボル](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip)
- **🗃️[3D モデル]** [XIAO CH32X035 3D モデル](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XIAO_CH32X035_3D.zip)

<!-- - **[GitHub]** [WCH CH32X035 SDK とリファレンス例](https://github.com/openwch/ch32x035)
- **[GitHub]** [WCH Arduino コア](https://github.com/openwch/arduino_core_ch32) -->

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数の連絡窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
