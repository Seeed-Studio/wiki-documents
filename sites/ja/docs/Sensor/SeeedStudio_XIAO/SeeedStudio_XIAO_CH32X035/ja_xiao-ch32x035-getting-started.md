---
description: Seeed Studio XIAO CH32X035 入門ガイド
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
---

# Seeed Studio XIAO CH32X035 入門ガイド

<div style={{textAlign: 'center'}}>
  <img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product.png" alt="Seeed Studio XIAO CH32X035" style={{width:280, maxWidth:'100%', height:'auto'}}/>
</div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" aria-disabled="true" target="_blank">
  <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
  </a>
</div><br></br>

## はじめに

Seeed Studio XIAO CH32X035 は、WCH CH32X035G8U6 マイクロコントローラを従来の XIAO フォームファクタに搭載したコンパクトな RISC-V 開発ボードです。このマイクロコントローラは、最大 48 MHz で動作する 32 ビット QingKe V4C コア、ネイティブのフルスピード USB、12 ビット ADC、PWM 出力に対応したハードウェアタイマーを備えています。また、アドレス指定可能な RGB LED とバッテリー電圧検出回路を搭載しており、スペースが限られたセンサー、USB 周辺機器、バッテリー駆動の用途に適しています。

### 特長

- **コンパクトな XIAO フォームファクタ。** 従来の XIAO レイアウトにより、センサーや拡張ボード向けの一般的なインターフェースがボードの端に配置されています。
- **ネイティブ USB 対応の RISC-V。** CH32X035G8U6 は、QingKe V4C RISC-V コアとネイティブのフルスピード USB デバイス対応を組み合わせています。
- **オンボード周辺機器。** アドレス指定可能な RGB LED とバッテリー電圧検出回路により、状態表示とバッテリー監視が可能です。

### 仕様

<div class="xiao-specifications">

| 製品 | XIAO CH32X035 |
|---------|-----------|
| **プロセッサ** | WCH CH32X035G8U6<br/>48 MHz QingKe V4C RISC-V コア |
| **RAM** | 20 KB SRAM |
| **フラッシュメモリ** | 62 KB |
| **LED** | 緑色ユーザー LED x 1<br/>アドレス指定可能な RGB LED x 1 |
| **インターフェース** | GPIO x 18<br/>ADC 入力 x 10<br/>PWM x 17<br/>UART x 1（デフォルト）<br/>I²C x 1<br/>SPI x 1<br/>USB Type-C x 1 |
| **ボタン** | RESET ボタン x 1<br/>BOOT ボタン x 1 |
| **ソフトウェア互換性** | Arduino IDE、PlatformIO（Arduino フレームワーク） |

</div>

## ハードウェア概要

### 表面

<div style={{textAlign:'center'}}>{/* Front board overview */}</div>

### 裏面

<div style={{textAlign:'center'}}>{/* Back board overview */}</div>

## ピンマップ

<div style={{textAlign:'center'}}>{/* Pinout diagram */}</div>

<div class="xiao-pin-map">
  <table>
    <tr><th align="center">XIAO ピン</th><th align="center">機能</th><th align="center">チップピン</th><th align="center">代替機能</th><th align="center">説明</th><th align="center">Arduino 名</th></tr>
    <tr><td align="center">5V</td><td align="center">VBUS</td><td align="center"></td><td align="center"></td><td align="center">USB VBUS 電源</td><td align="center"></td></tr>
    <tr><td align="center">GND</td><td align="center">GND</td><td align="center"></td><td align="center"></td><td align="center">電源グランド</td><td align="center"></td></tr>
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

以下のものが必要です：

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

- **ステップ 3.** WCH 開発ボードのパッケージインデックスを追加します。

    **File > Preferences > Additional boards manager URLs** に次の URL を追加し、**OK** をクリックします：

    ```text
    https://raw.githubusercontent.com/openwch/arduino_core_ch32/dev-index/package_ch32v_dev_index.json
    ```

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-01-arduino-board-index.png" alt="WCH development index in Additional Boards Manager URLs" style={{width:1000, maxWidth:'100%', height:'auto'}}/></div>

- **ステップ 4.** WCH コアをインストールし、XIAO ボードのサポートを追加します。

    **Tools > Board > Boards Manager...** を開き、**CH32** を検索して、WCH の **CH32 MCU EVT Boards** のバージョン **1.0.8-dev.1** をインストールします。

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-02-arduino-wch-board-package.png" alt="CH32 MCU EVT Boards version 1.0.8-dev.1 installed in Arduino IDE" style={{width:560, maxWidth:'100%', height:'auto'}}/></div>

:::note

公式のボードサポートは現在審査中のため、WCH コアをインストールした後、ボードを選択する前に、Windows で XIAO Arduino サポートパッケージを展開し、`install.ps1` を実行する必要があります。このスクリプトは、XIAO CH32X035 のボード設定と UF2 アップロードのサポートを WCH コアに追加します。

{/* XIAO Arduino サポートパッケージのダウンロード */}

:::

## Arduino IDE で最初のプログラムをアップロードする {#run-your-first-blink-program}

この例では、オンボードの緑色 LED を点滅させます。

### ステップ 1. Blink デモを開く

XIAO CH32X035 のボードサポートを追加したら、Arduino IDE を開き、**File > Examples > 01.Basics > Blink** を選択して、組み込みの Blink サンプルを開きます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-04-arduino-open-blink-example.png" alt="Opening Blink from File > Examples > 01.Basics in Arduino IDE" style={{width:1000, maxWidth:'100%', height:'auto'}}/></div>

**Seeed Studio XIAO CH32X035** を選択し、**Tools** メニューで次の設定を確認します：

- **フラッシュレイアウト：** `16K Bootloader (app at 0x4000)`
- **アップロード方法：** `UF2`

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-03-arduino-xiao-tools-settings.png" alt="Seeed Studio XIAO CH32X035 selected with the 16K Bootloader flash layout and UF2 upload method" style={{width:1000, maxWidth:'100%', height:'auto'}}/></div>

### ステップ 2. R でアップロードモードに入る {#upload-with-r-button}

1. ボードから USB-C ケーブルを取り外します。
2. **R（RESET）** を押したまま USB-C データケーブルを再接続します。コンピューターに `XIAO035BOOT` ドライブが表示されたら、**R** を離します。
3. ファイルマネージャーに `XIAO035BOOT` が表示されたら、Arduino IDE で **Upload** をクリックします。

:::tip[R ボタンの使い方]

**スケッチをアップロードする**

1. **電源投入時にアップロードモードに入る。** USB-C を取り外し、**R** を押したまま USB-C を再接続します。`XIAO035BOOT` が表示されたら **R** を離します。

   {/* 画像：USB-C の接続中に R を押し続け、ファイルマネージャーに XIAO035BOOT を表示する。 */}

2. **Blink の実行中にアップロードモードに入る。** XIAO Arduino サポートパッケージを使用してこのセクションの Blink デモをアップロードして実行した後、**R** を約 2 秒間押し続けます。`XIAO035BOOT` が表示されたら **R** を離します。

   {/* 画像：Blink の実行中に R を約 2 秒間押し続け、ファイルマネージャーに XIAO035BOOT を表示する。 */}

ドライブが表示されたら、Arduino IDE で **Upload** をクリックします。

**現在のスケッチを再起動する。** 実行中のスケッチがソフトウェアリセットに対応している場合は、**R** を短く押して離すと再起動します。

ドライブが表示されない場合は、[XIAO035BOOT が見つからない場合は？](#xiao035boot-not-found)を参照してください。

:::

### ステップ 3. Blink が実行されていることを確認する

アップロード後、緑色のユーザー LED が 1 秒間点灯し、1 秒間消灯する動作を繰り返します。LED は `PA4` に接続されており、アクティブローです。

{/* 画像または GIF：アップロード後にオンボードの緑色ユーザー LED が点滅する様子。 */}

## UF2 ファイルを手動でアップロードする {#upload-uf2-manually}

**16K Bootloader (app at 0x4000)** レイアウトで XIAO CH32X035 向けにビルドされたアプリケーションの `.uf2` ファイルがある場合は、**R** を押したまま USB を再接続して `XIAO035BOOT` ドライブを開きます。ファイルをドライブにコピーし、コピーが完了するまで待ちます。ボードが自動的に再起動しない場合は、**R を押さずに** USB を取り外して再接続します。アプリケーションが実行されることを確認します。

## RGB LED を使ってみる

- 以下の ZIP ファイルをダウンロードします

📄 **[ZIP]** <a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-onboard-rgb.zip" download>オンボード RGB サンプル</a>

**ステップ 1.** ZIP ファイルを展開し、Arduino IDE で `OnboardRGB.ino` を開きます。このサンプルには WS2812 ドライバーが含まれており、上記でインストールしたボードサポートを使用します。

**ステップ 2.** <a href="#upload-with-r-button">R でアップロードモードに入る</a>の手順に従って、スケッチをアップロードします。

RGB LED は赤、緑、青、白へと徐々に色を変えます。別の緑色ユーザー LED は点滅を続けます。

<div style={{textAlign:'center'}}>{/* RGB デモの結果 */}</div>

## バッテリーと電源管理

この Arduino サンプルは、オンボード ADC でバッテリー電圧を測定し、Arduino IDE のシリアルモニターに 1 秒ごとに測定値を表示します。

- **ステップ 1.** XIAO CH32X035、USB-C データケーブル、バッテリーを用意します。

- **ステップ 2.** <a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XiaoCh32x035_BatteryVoltage.zip" download="XiaoCh32x035_BatteryVoltage.zip">Arduino バッテリー電圧サンプルの ZIP ファイル</a>をダウンロードして展開し、Arduino IDE で `XiaoCh32x035_BatteryVoltage.ino` を開きます。`.ino` ファイルと `.h` ファイルが同じスケッチフォルダー内に残るように、展開したフォルダー構造を維持してください。

  Arduino IDE で **Tools > USB support (if available) > USB CDC Serial (default)** を選択し、[R でアップロードモードに入る](#upload-with-r-button)の手順に従います。

<details>
<summary>XiaoCh32x035_BatteryVoltage.ino</summary>

```cpp
/*
 * 14-bat-voltage v2.1.0: battery voltage readout (F&P item 13)
 *
 * Chain: VBAT -> U6 GLF72101 load switch (EN = PB9, active high)
 *        -> R9/R10 10K+10K divider (1/2) -> PC0 = ADC1_IN10
 *        Battery voltage = PC0 voltage * 2.0  (schematic note, BSP BAT_DIV_FACTOR)
 * Board has NO battery connector: inject/measure the battery source at VBAT
 * against GND; see sample README for the wiring table.
 *
 * v2 adopts the verified 09-adc-scan ADC pattern:
 *  - direct SPL single-shot conversions instead of core analogRead()
 *    (on X035 the core never writes ADC_CTLR3, so the clock divider stays
 *    at its illegal reset encoding and the calibration block is compiled
 *    out - see 09-adc-scan spec appendix)
 *  - fADC = 48MHz/16 = 3MHz, matching the DS Table 3-25 error-spec
 *    conditions (offset/DNL/INL quoted at fADC=3MHz); also raises the RAIN
 *    limit for the divider's 5K source impedance (DS Table 3-24)
 *  - dummy conversion after each channel switch (Cs precharge) + a
 *    discarded VREFINT conversion to park Cs at ~1.2V between windows
 *    (WCH-official crosstalk mitigations)
 *  - v2.0: VREF_MV was the DMM-measured board LDO output (per-board
 *    constant). v2.1 replaces it with VREFINT self-calibration (same
 *    engine as 09-adc-scan v3): each round measures the internal
 *    reference (channel 15, DS Table 3-5: 1.16/1.2/1.24V, +-3.3%;
 *    directly selectable, no enable bit; slow sampling 11 cycles,
 *    dummy first + 16x averaged) and derives the actual ADC reference
 *
 *        K = 1200 * 4095 / raw_vrefint   (REF+ = VDDA, no VREF pin)
 *
 *    The 3V3 rail comes from VBUS via DCDC and drifts with port / load /
 *    temperature - a frozen DMM constant goes stale, K re-derives every
 *    round and tracks the rail. VDD is printed each line for DMM
 *    cross-check. Residual error: VREFINT tolerance (+-3.3% spec, the
 *    two chips measured so far were +0.5% / +3.2%) propagates 1:1 as a
 *    percentage + ADC INL/offset ~0.3% (gain error cancels ratiometric).
 *
 * Gating: the divider is switched by BAT_EN to keep its ~VBAT/20K (~210uA
 * @4.2V) leakage off the battery between measurements. Each 1s cycle opens
 * the switch for ~2ms only (enable -> 1ms settle -> dummy + 16 averaged
 * conversions -> disable).
 *
 * Console: USB CDC Serial at 115200 baud.
 */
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

- **ステップ 4.** USB-C データケーブルを再接続します。Arduino IDE の **Tools > Port** でボードのシリアルポートを選択し、**Tools > Serial Monitor** を開いて **115200 baud** を選択します。スケッチは次の形式で毎秒 1 行を出力します。

```text
BAT: <mV>mV(raw=<count>,div=2,VDD=<mV>mV)
```

- `BAT` はバッテリー電圧をミリボルト単位で示します。
- `raw` は ADC の生のカウント値です。
- `div` は電圧変換の倍率です。分圧回路によってバッテリー電圧が半分になるため、スケッチは読み取り値を 2 倍します。
- `VDD` は内部基準電圧から推定した ADC の基準電圧をミリボルト単位で示します。

{/* 画像：バッテリーの配線と、USB-C 経由で Arduino IDE のシリアルモニターに表示された電圧の読み取り値。 */}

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

**ステップ 2.** `setup()` 内に次の行を追加します：

```cpp
pinMode(resetButton, INPUT_PULLUP);
```

**ステップ 3.** `loop()` 内に次の行を追加します：

```cpp
checkResetButton();
```

**スケッチに長い待機時間がある場合：** 以下のヘルパーを `setup()` の前に追加し、`delay(500);` のような呼び出しを `waitWithReset(500);` に置き換えることで、短いボタン押下を見逃さないようにします。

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

この例では、上記の手順を Blink に追加します。3 回の素早い点滅により、スケッチが再起動したことを確認できます。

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

[R でアップロードモードに入る](#upload-with-r-button)の手順に従います。緑色の LED がゆっくり点滅したら、USB を接続したまま **R** を短く押します。LED が素早く 3 回点滅した後、再びゆっくり点滅すれば、スケッチは再起動しています。
*/}

{/* 画像または GIF：緑色の LED がゆっくり点滅 → R を短く押す → 素早く 3 回点滅 → ゆっくりした点滅に戻る。 */}

## オンボードの TinyUF2 ブートローダーを復元する {#restore-tinyuf2}

<div style={{textAlign:'center'}}>{/* BOOT ボタンと ISP 復旧ツール */}</div>

TinyUF2 が存在しない場合や復元が必要な場合は、この復旧手順を使用します。復旧キットは既存のアプリケーションを上書きする場合があります。

**ステップ 1.** <a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-bootloader-recovery.zip" download="xiao-ch32x035-bootloader-recovery.zip">XIAO CH32X035 ブートローダー復旧キット</a>をダウンロードして展開し、Windows で `flash.bat` を実行します。ツールの USB 接続に関する指示に従います。

**ステップ 2.** USB を取り外し、**B (BOOT)** を押したまま USB を再接続します。1～2 秒後に **B (BOOT)** を離します。ボードが WCH USB ISP モードに入り、復旧ツールが `tinyuf2.bin` を書き込みます。

**ステップ 3.** ツールに書き込みと検証の成功が表示されたら、USB を取り外し、<a href="#upload-with-r-button">R でアップロードモードに入る</a>の手順に従って `XIAO035BOOT` を確認します。

## トラブルシューティング

### Q1：XIAO035BOOT が見つからない場合はどうすればよいですか？ {#xiao035boot-not-found}

ファイルマネージャーに `XIAO035BOOT` が表示されない場合は、USB ケーブルがデータ転送に対応していることを確認し、R を押したまま USB をコンピューターの別のポートに再接続します（[R でアップロードモードに入る](#upload-with-r-button)を参照）。それでもドライブが表示されない場合は、[オンボードの TinyUF2 ブートローダーを復元する](#restore-tinyuf2)を参照してください。

### Q2：Windows で TinyUF2 復旧ツールがデバイスを開けない場合はどうすればよいですか？

Windows が WCH USB ISP デバイスを検出しているにもかかわらず、`flash.bat` がデバイスを開けない場合は、[Zadig](https://zadig.akeo.ie/) を使用してそのデバイスに WinUSB ドライバーをインストールします。

1. [オンボードの TinyUF2 ブートローダーを復元する](#restore-tinyuf2)に従い、**B (BOOT)** を押したまま USB を接続して WCH USB ISP モードに入ります。
2. Zadig で **Options > List All Devices** を選択します。USB ID が `1A86:55E0` の WCH USB ISP デバイスを選択します。その ID が表示されない場合は、ボードが ISP モードに入っていることを確認します。
3. 対象のドライバーとして **WinUSB** を選択し、**Install Driver** または **Replace Driver** をクリックします。
4. `flash.bat` を再度実行します。書き込みと検証が成功したら、[R でアップロードモードに入る](#upload-with-r-button)の手順に従い、ファイルマネージャーに `XIAO035BOOT` が表示されることを確認します。

## リソース

**ハードウェア設計**

- **📄[データシート]** [CH32X035DS0](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/CH32X035DS0.PDF)
- **📄[回路図]** [XIAO CH32X035 回路図](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XIAO_CH32X035_V1.00_SCH_261202.pdf)
- **🗃️[PCB 設計ファイル]**
  - [XIAO CH32X035 KiCad プロジェクト](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XIAO_CH32X035_V1.00_SCH%26PCB_261202.zip)

<!-- - **[GitHub]** [WCH CH32X035 SDK とリファレンス例](https://github.com/openwch/ch32x035)
- **[GitHub]** [WCH Arduino コア](https://github.com/openwch/arduino_core_ch32) -->

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
