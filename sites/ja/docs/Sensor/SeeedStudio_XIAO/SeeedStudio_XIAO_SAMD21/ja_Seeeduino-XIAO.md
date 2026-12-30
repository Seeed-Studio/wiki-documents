---
description: "Microchip ATSAMD21G18A Arm Cortex-M0+（48 MHz、256 KB フラッシュ、32 KB SRAM）を搭載し、11本のアナログ／デジタルピンとD0のDACを備えたボード。Plusモデルは30本のGPIOとリチウムイオン電池用PMICを搭載。"
title: Seeed Studio XIAO SAMD21 シリーズ入門
keywords:
  - xiao
image: https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/get_sarted.webp
slug: /Seeeduino-XIAO
sku: 110010004, 102010388, 102010328
last_update:
  date: 12/30/2026
  author: shuxu hu
createdAt: '2023-01-16'
updatedAt: '2026-11-27'
url: https://wiki.seeedstudio.com/ja/Seeeduino-XIAO/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

# Seeed Studio XIAO SAMD21 シリーズ入門

<div class="table-center">
 <table align="center">
  <tr>
   <th>Seeed Studio XIAO SAMD21</th>
   <th>Seeed Studio XIAO SAMD21 Plus</th>
  </tr>
  <tr>
   <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/xiao-samd21-pre.jpg" style={{width:300, height:'auto'}}/></div></td>
   <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/xiao-samd21-plus-pre.jpg" style={{width:300, height:'auto'}}/></div></td>
  </tr>
  <tr>
   <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeeduino-XIAO-Arduino-Microcontroller-SAMD21-Cortex-M0-p-4426.html" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
    </a>
   </div></td>
   <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-SAMD21-Plus-p-6933.html" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
    </a>
   </div></td>
  </tr>
 </table>
</div>

## 概要

以前はSeeeduino XIAOと呼ばれていたSeeed Studio XIAO SAMD21は、[Arduinoと互換性のある高性能な親指サイズの開発ボードシリーズ、Seeed Studio XIAOファミリー](https://www.seeedstudio.com/xiao-series-page)の第一弾です。高性能かつ低消費電力のマイクロコントローラーATSAMD21G18A-MUを搭載しています。この小さなボードは、優れた処理性能を備えながら消費電力を抑えています。小型に設計されており、ウェアラブルデバイスや小規模なプロジェクトに使用できます。

Seeed Studio XIAO SAMD21には14本のピンがあり、ピンの多重化により、11個のデジタルインターフェース、11個のアナログインターフェース、10個のPWMインターフェース（d1～d10）、1本のDAC出力ピンD0、1個のSWDパッドインターフェース、1個のI2Cインターフェース、1個のSPIインターフェース、1個のUARTインターフェース、シリアル通信インジケーター（T/R）、点滅用LED（L）として使用できます。LED（電源、L、RX、TX）の色はそれぞれ緑、黄、青、青です。また、Seeed Studio XIAO SAMD21には、電源供給とコードの書き込みに使用できるType-Cインターフェースがあります。2つのリセットボタンがあり、これらを短絡させることでボードをリセットできます。

MicrochipのSAMD21G18A ARM Cortex-M0+ 32ビットプロセッサーを搭載したXIAO SAMD21 Plusは、小型で多用途なXIAO SAMD21の柔軟性と拡張性をさらに高めています。Arduino、MicroPython、PlatformIOとの互換性を含むすべての強力な機能を維持しながら、Plusモデルではキャスタレーションと裏面パッドのレイアウトを再設計し、16本の追加GPIO、統合されたリチウムイオン電池管理、専用のリセットボタンとブートボタン、オンボードのプログラム可能なWS2812 RGB LEDを備えています。高度なIoTプロジェクト、電池駆動のウェアラブル、組み込みアプリケーション、製品化に対応したSoM設計に最適です。

## ドキュメント

**Seeed Studio XIAO SAMD21**の使い方について、異なる分野に焦点を当てた2つのドキュメントがあります。以下の表を参照してください：

|[**Seeedによるドキュメント**](https://wiki.seeedstudio.com/ja/Seeeduino-XIAO/)|[**Nanaseによるドキュメント**](https://wiki.seeedstudio.com/ja/Seeeduino-XIAO-by-Nanase/)|
|---|---|
|ピン配置図|インターフェース|
|Seeed Studio XIAO SAMD21入門|Seeed Studio XIAO SAMD21とMicroSDカード（SPI）|
|Seeed Studio XIAO SAMD21のGPIOの使い方|Seeed Studio XIAO SAMD21とGPS（UART）|
|Seeed Studio XIAO SAMD21のリソース|シングルサイクルIOBUS|

<!-- ### Seeed Studio XIAO SAMD21でのCircuitPython

- [**Seeed Studio XIAO SAMD21でのCircuitPython **](https://wiki.seeedstudio.com/ja/Seeeduino-XIAO-CircuitPython)を始めましょう。 -->

## 特長

- 高性能MCU：48 MHzで動作するMicrochip ATSAMD21G18A Arm® Cortex®-M0+プロセッサーを搭載し、256 KBのフラッシュ、32 KBのSRAM、ネイティブUSBに対応しています。
- 拡張されたI/O：XIAO SAMD21 Plusは標準の14ピンXIAOレイアウトを維持し、裏面の1.27 mm SMDキャスタレーションを通じて16本のGPIOを追加しています。PWM、DAC、I2C、UART、SPI、I2S、SWDに対応しています。
- 統合電源管理：リチウムイオン電池の直接接続、オンボード充電、逆流保護、充電状態の表示に対応しています。
- 柔軟な開発：Arduino IDE、PlatformIO、CircuitPython、TinyGoに対応しています。
- コンパクトでエコシステムに対応：ブレッドボードで使いやすい21 × 17.8 mmのXIAOフォームファクターを維持しながら、拡張ボードやカスタムキャリア設計向けに標準化されたXIAO Plusの裏面レイアウトを採用しています。

## 仕様

<!-- | 製品名 | Seeed Studio XIAO SAMD21 |
|-------------|-------------------------|
| **チップセット** | [Microchip SAMD21G18](https://www.microchip.com/en-us/product/atsamd21g18 ) |
| **プロセッサー** | 最大48 MHzで動作するARM Cortex-M0+プロセッサー |
| **RAM** | 32KB SRAM |
| **フラッシュ** | 256KB フラッシュ |
| **インターフェース** | GPIOピン x14<br/>デジタルピン x11<br/>アナログピン x11<br/>DAC x1<br/>I2C x1<br/>UART x1<br/>SPI x1 |
| **オンボード** | ユーザーLED x1<br/>電源LED x1<br/>シリアル通信用ステータスLED（TX/RXインジケーター） x2 |
| **無線接続** | / |
| **電源** | 入力電圧（Type-C）：5V<br/>入力電圧（BAT）：5V |
| **最大出力** | 5V@500mA<br/>3.3V@200mA |
| **ソフトウェア互換性** | Arduino、PlatformIO、MicroPython、CircuitPython、Zephyr<br/>[XIAO シリーズの紹介 - Seeed Studio Wiki](https://wiki.seeedstudio.com/ja/xiao_topic_page/ ) |
| **動作温度** | -40～85°C |
| **寸法** | 21×17.8mm |
| **バリエーション** | [Seeed Studio XIAO SAMD21（はんだ付け済み） - Seeed Studio](https://www.seeedstudio.com/Seeeduino-XIAO-Pre-Soldered-p-4747.html  )<br/>[Seeed Studio XIAO SAMD21 - Arduinoマイクロコントローラー - SAMD21 Cortex M0+（3個） - Seeed Studio](https://www.seeedstudio.com/Seeeduino-XIAO-3Pcs-p-4546.html  ) | -->

<table>
  <tbody>
    <tr>
      <th>製品名</th>
      <td>Seeed Studio XIAO SAMD21</td>
      <td>Seeed Studio XIAO SAMD21 Plus</td>
    </tr>
    <tr>
      <th>チップセット</th>
      <td colspan="2">
        <a href="https://www.microchip.com/en-us/product/atsamd21g18">
          Microchip SAMD21G18
        </a>
      </td>
    </tr>
    <tr>
      <th>プロセッサー</th>
      <td colspan="2">最大48 MHzで動作するArm® Cortex®-M0+プロセッサー</td>
    </tr>
    <tr>
      <th>RAM</th>
      <td colspan="2">32 KB SRAM</td>
    </tr>
    <tr>
      <th>フラッシュ</th>
      <td colspan="2">256 KB フラッシュ</td>
    </tr>
    <tr>
      <th>インターフェース</th>
      <td>
        GPIOピン ×14<br />
        デジタルピン ×11<br />
        アナログピン ×11<br />
        DAC ×1<br />
        I2C ×1<br />
        UART ×1<br />
        SPI ×1
      </td>
      <td>
        GPIOピン ×30<br />
        デジタルピン ×27<br />
        アナログピン ×11<br />
        DAC ×1<br />
        I2C ×2<br />
        UART ×1<br />
        SPI ×1<br />
        I2S ×1
      </td>
    </tr>
    <tr>
      <th>オンボード</th>
      <td>
        ユーザーLED ×1<br />
        電源LED ×1<br />
        TX/RXステータスLED ×2
      </td>
      <td>
        ユーザーLED ×1<br />
        リセットボタン ×1<br />
        ブートボタン ×1
      </td>
    </tr>
    <tr>
      <th>電池管理</th>
      <td>なし</td>
      <td>オンボードPMIC</td>
    </tr>
    <tr>
      <th>電源</th>
      <td>
        入力電圧（Type-C）：5 V<br />
        BAT入力：非対応
      </td>
      <td>
        入力電圧（Type-C）：5 V<br />
        BAT入力：3.7 V単セルリチウムイオン／リチウムポリマー電池
      </td>
    </tr>
    <tr>
      <th>BATから3V3への逆流保護</th>
      <td>なし</td>
      <td>あり</td>
    </tr>
    <tr>
      <th>動作温度</th>
      <td colspan="2">-40°C～85°C</td>
    </tr>
    <tr>
      <th>寸法</th>
      <td colspan="2">21 × 17.8 mm</td>
    </tr>
    <tr>
      <th>ソフトウェア互換性</th>
      <td colspan="2">
        Arduino、PlatformIO、MicroPython、CircuitPython、Zephyrなど
      </td>
    </tr>
  </tbody>
</table>

## **ハードウェア概要**

<Tabs>
<TabItem value="XIAO SAMD21" label="XIAO SAMD21" default>

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=samd21" target="_blank" rel="noopener noreferrer">インタラクティブなピン配置を見る</a>
</div>

### XIAO SAMD21 表面

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO_SAMD21_front_pinout.png" style={{width:1000, height:'auto'}}/></div>

### XIAO SAMD21 裏面

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO_SAMD21_back_pinout.png" style={{width:1000, height:'auto'}}/></div>

</TabItem>

<TabItem value="XIAO SAMD21 Plus" label="XIAO SAMD21 Plus">

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=samd21plus" target="_blank" rel="noopener noreferrer">インタラクティブなピン配置を見る</a>
</div>

### XIAO SAMD21 Plus 表面

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO-SAMD21-Plus-Front.png" style={{width:1000, height:'auto'}}/></div>

### XIAO SAMD21 Plus 裏面

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO-SAMD21-Plus-Back.png" style={{width:1000, height:'auto'}}/></div>

</TabItem>
</Tabs>

:::caution
汎用I/Oピンについて：
MCUの動作電圧は3.3Vです。汎用I/Oピンに入力する電圧が3.3Vを超えると、チップが損傷するおそれがあります。

電源ピンについて：
内蔵のDC-DCコンバーター回路が5Vを3.3Vに変換するため、VINピンと5Vピンを介して5V電源からデバイスに給電できます。

XIAO SAMD21 の背面にある VIN および GND パッドは、バッテリー、特に充電式リチウムバッテリー（LiPo/Li-Ion）を直接接続するために設計されていないことを理解することが重要です。このボードには、安全な動作に不可欠なバッテリー管理回路が搭載されていません。これらのパッドは、ボード内蔵の保護ダイオードをバイパスする別の電源入力端子にすぎません。プロジェクトにバッテリーから給電する場合は、充電機能と保護機能を備えた専用の外部バッテリー管理モジュールを使用し、その安定化出力を XIAO の 5V ピンに接続してください。

使用時は注意し、シールドカバーを持ち上げないでください。
:::

## ピンマップ

<!-- | XIAO ピン        | 機能      | チップピン  |   説明      |
| :-------:      | :-----:        | :----------:         |       :---:     |
|5V              |VBUS             |                                      | 電源入力/出力     |
| GND           |                 |                                      |                          |
| 3V3           |   3V3_OUT              |                                |    電源出力           |
|D0             |  アナログ         |   PA02                                |     GPIO, ADC            |
| D1            |   アナログ        |   PA04                                |        GPIO, ADC         |
| D2            |     アナログ      | PA10                                  |    GPIO, ADC             |
| D3            |    アナログ       |  PA11                                 |     GPIO, ADC            |
| D4            |  アナログ,SDA   	| PA08		                              | GPIO, I2C データ, ADC        |
| D5            |  アナログ,SCL     |	PA09	                                |	GPIO, I2C クロック, ADC       |
| D6            | アナログ,TX       |  	PB08	                               |	GPIO, UART 送信, ADC |  
| D7            |アナログ,RX	      |  PB09	                                |   	GPIO, UART 受信, ADC |
|D8             | アナログ,SPI_SCK  | 	PA07	                              |	GPIO, SPI クロック, ADC   |
|D9             | アナログ,SPI_MISO |  	PA05                                |		GPIO, SPI データ, ADC  |
|D10            | アナログ,SPI_MOSI |  PA06	                                | 	GPIO, SPI データ         |
|リセット          |                 |  RES	                                |	リセット                  |
|TX_LED         |                 |   PA19	                              |	TX_LED                 |
|RX_LED         |                 | PA18	                                |	RX_LED                 |
|Power_LED     |          |        VBUS	                                |       	充電 LED_赤      |
|USER_LED       |                 |   PA17	                              |	ユーザーライト_黄      | -->

| XIAO ピン    | 機能           | XIAO SAMD21   | XIAO SAMD21 Plus | 説明                                                |
| :---------- | :----------------- | :------------ | :---------------- | :--------------------------------------------------------- |
| 5V          | VBUS               | VBUS          | VBUS              | USB 5 V 電源入力/出力                                 |
| GND         | GND                | GND           | GND               | グランド                                                     |
| 3V3         | 3V3_OUT            | 3V3_OUT       | 3V3_OUT           | 3.3 V 電源出力                                         |
| D0          | A0 / DAC           | PA02          | PA02              | GPIO、ADC AIN0、DAC 出力；ハードウェア PWM なし                |
| D1          | A1                 | PA04          | PA04              | GPIO、ADC AIN4                                             |
| D2          | A2                 | PA10          | PA10              | GPIO、ADC AIN18                                            |
| D3          | A3                 | PA11          | PA11              | GPIO、ADC AIN19                                            |
| D4          | SDA0               | PA08          | PA08              | GPIO、ADC AIN16、I2C データ                                  |
| D5          | SCL0               | PA09          | PA09              | GPIO、ADC AIN17、I2C クロック                                 |
| D6          | TX                 | PB08          | PB08              | GPIO、ADC AIN2、UART 送信                              |
| D7          | RX                 | PB09          | PB09              | GPIO、ADC AIN3、UART 受信                               |
| D8          | SCK                | PA07          | PA07              | GPIO、ADC AIN7、SPI クロック                                  |
| D9          | MISO               | PA05          | PA05              | GPIO、ADC AIN5、SPI データ入力                             |
| D10         | MOSI               | PA06          | PA06              | GPIO、ADC AIN6、SPI データ出力                            |
| D11         | TX_LED             | PA19          | -                 | XIAO SAMD21 の内蔵 TX LED；Plus では未定義        |
| D12         | GPIO               | PA18 (RX_LED) | PA28              | Plus の拡張 GPIO                                        |
| D13         | SCL1               | PA17 (USER_LED) | PA17            | Plus の拡張 GPIO および I2C1 クロック                         |
| D14         | SDA1               | -             | PA16              | Plus の拡張 GPIO および I2C1 データ                          |
| D15         | GPIO               | -             | PA15              | Plus の拡張 GPIO                                        |
| D16         | GPIO               | -             | PA14              | Plus の拡張 GPIO                                        |
| D17         | GPIO               | -             | PA13              | Plus の拡張 GPIO                                        |
| D18         | GPIO               | -             | PA12              | Plus の拡張 GPIO                                        |
| D19         | I2S_SD             | -             | PA19              | Plus の拡張 GPIO および I2S データ                           |
| D20         | I2S_SCK            | -             | PA20              | Plus の拡張 GPIO および I2S クロック                          |
| D21         | I2S_WS             | -             | PA21              | Plus の拡張 GPIO および I2S ワード選択                    |
| D22         | GPIO               | -             | PB10              | Plus の拡張 GPIO                                        |
| D23         | GPIO               | -             | PB11              | Plus の拡張 GPIO                                        |
| D24         | GPIO               | -             | PB23              | Plus の拡張 GPIO                                        |
| D25         | GPIO               | -             | PA23              | Plus の拡張 GPIO                                        |
| D26         | GPIO               | -             | PB2               | Plus の拡張 GPIO                                        |
| D27         | GPIO               | -             | PA18              | Plus の拡張 GPIO                                        |
| VBAT_EN     | バッテリー有効化     | -             | PB2               | Plus のバッテリー電源制御                              |
| AIN11_VBAT  | 電圧読み取り       | -             | PB3               | Plus のバッテリー電圧を読み取り                           |
| リセット       | RESETN             | RESETN        | RESETN            | アクティブローのリセット入力、パッケージピン 40                     |
| TX_LED      | LED                | PA19          | -                 | オリジナルボードの TX インジケーター、アクティブロー                    |
| RX_LED      | LED                | PA18          | -                 | オリジナルボードの RX インジケーター、アクティブロー                    |
| USER_LED    | LED                | PA17          | -                 | オリジナルボードのユーザー LED、アクティブロー                        |
| POWER_LED   | 電源インジケーター    | 3V3           | -                 | オリジナルボードの緑色電源 LED；MCU の GPIO ではない            |
| RGB_LED     | WS2812B データ       | -             | PA27              | Plus のアドレス指定可能な RGB LED データ                              |
| USER_BUTTON | ボタン             | -             | PB22              | Plus のユーザーボタン、アクティブロー                               |
| VBAT_EN     | バッテリー ADC 有効化 | -             | PB02              | バッテリー電圧の測定を有効化                        |
| AIN11_VBAT  | バッテリー ADC        | -             | PB03 / AIN11      | 1/2 分圧回路を通したバッテリー電圧                      |
| CHARGE_LED  | 充電インジケーター | -             | -                 | Plus のハードウェア制御の充電 LED；MCU の GPIO ではない     |
| SWDIO       | SWD デバッグ          | PA31          | PA31              | シリアルワイヤデバッグのデータ                                     |
| SWCLK       | SWD デバッグ          | PA30          | PA30              | シリアルワイヤデバッグのクロック                                    |

## ブートローダーモードに入る

### XIAO SAMD21 の場合

ユーザープログラムの書き込みに失敗すると、Seeed Studio XIAO SAMD21 のポートが表示されなくなることがあります。この問題は、次の操作で解決できます：

- Seeed Studio XIAO SAMD21 をコンピューターに接続します。
- ピンセットまたは短い導線を使って、図の RST ピンを 2 回ショートさせます。
- オレンジ色の LED が点滅してから点灯します。

この時点でチップはブートローダーモードに入り、書き込みポートが再び表示されます。SAMD21 チップには 2 つのパーティションがあり、一方はブートローダー用、もう一方はユーザープログラム用です。製品の出荷時には、システムメモリにブートローダーのコードが書き込まれています。上記の手順を実行することで、モードを切り替えることができます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO-reset.gif" alt="pir" width={600} height="auto" /></p>

### XIAO SAMD21 Plus の場合

XIAO SAMD21 Plus をコンピューターに接続します。リセットボタンを続けて 2 回押すと、ブートローダーモードに入ります。

### リセット

Seeed Studio XIAO SAMD21 をリセットするには、次の手順を実行します：

- Seeed Studio XIAO SAMD21 をコンピューターに接続します。
- ピンセットまたは短い導線を使って、RST ピンを**1回だけ**短絡します。
- オレンジ色の LED が点滅してから点灯します。

注意：内蔵 LED の動作は Arduino とは逆です。Seeed Studio XIAO SAMD21 ではピンをローにする必要がありますが、他のマイクロコントローラーではハイにする必要があります。  

### 割り込み

Seeed Studio XIAO SAMD21 のすべてのピンは割り込みに対応していますが、5 番ピンと 7 番ピンは同時に使用できません。割り込みの詳細については、[こちら](https://github.com/Seeed-Studio/ArduinoCore-samd/blob/master/variants/XIAO_m0/variant.cpp)を参照してください。

## はじめに

### ハードウェア

<div class="table-center">
 <table align="center">
  <tr>
   <th>Seeed Studio XIAO SAMD21</th>
   <th>Seeed Studio XIAO SAMD21 Plus</th>
  </tr>
  <tr>
   <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/xiao-samd21-pre.jpg" style={{width:300, height:'auto'}}/></div></td>
   <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/xiao-samd21-plus-pre.jpg" style={{width:300, height:'auto'}}/></div></td>
  </tr>
  <tr>
   <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeeduino-XIAO-Arduino-Microcontroller-SAMD21-Cortex-M0-p-4426.html" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
    </a>
   </div></td>
   <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-SAMD21-Plus-p-6933.html" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
    </a>
   </div></td>
  </tr>
 </table>
</div>

**必要なもの**

- Seeed Studio XIAO SAMD21 ×1
- コンピューター ×1
- USB Type-C ケーブル ×1

:::tip

USB ケーブルの中には、給電のみ可能でデータを転送できないものがあります。USB ケーブルをお持ちでない場合や、お使いの USB ケーブルがデータ転送に対応しているか不明な場合は、[USB 3.1 対応の Seeed USB Type-C ケーブル](https://www.seeedstudio.com/USB-Type-C-to-A-Cable-1Meter-p-4085.html)をご確認ください。
:::

- ステップ 1. Seeed Studio XIAO SAMD21 と Type-C ケーブルを用意します。

- ステップ 2. Seeed Studio XIAO SAMD21 をコンピューターに接続します。黄色の電源 LED が点灯します。

### ソフトウェア

:::note

Arduino を初めて使用する場合は、[Arduino 入門](https://wiki.seeedstudio.com/ja/Getting_Started_with_Arduino)を参照することを強くお勧めします。
:::

- **ステップ 1. Arduino ソフトウェアをインストールします。**

<div class="download_arduino_container" style={{textAlign: 'center'}}>
    <a class="download_arduino_item" href="https://www.arduino.cc/en/software"><strong><span><font color={'FFFFFF'} size={"4"}>Arduino IDE をダウンロード</font></span></strong></a>
</div>

**Arduino アプリケーションを起動する**

先ほどダウンロードした Arduino アプリケーション（arduino.exe）をダブルクリックします。

:::note

Arduino ソフトウェアが別の言語で表示される場合は、環境設定ダイアログで変更できます。詳細は [Arduino ソフトウェア（IDE）のページ](https://www.arduino.cc/en/Guide/Environment#languages)を参照してください。
:::

- **ステップ 2. Blink のサンプルを開く**  

LED 点滅のサンプルスケッチを開きます：**File > Examples >01.Basics > Blink**。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino_GPRS/img/select_blink.png" alt="pir" width={600} height="auto" /></p>

- **ステップ 3. Arduino IDE に Seeeduino を追加する**

**File > Preference** をクリックし、Additional Boards Manager URLs に以下の URL を入力します：

```url
https://files.seeedstudio.com/arduino/package_seeeduino_boards_index.json
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Wio-Terminal/img/Boardurl.png" alt="pir" width={600} height="auto" /></p>

**Tools-> Board-> Boards Manager...** をクリックし、検索欄にキーワード「**Seeed Studio XIAO SAMD21**」を入力します。**Seeed SAMD Boards** が表示されたら、インストールします。

<!-- ![](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO-board.png) -->
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO-board.png" alt="pir" width={600} height="auto" /></p>

#### XIAO SAMD21 の点滅

- **ステップ 4. ボードとポートを選択する**

ボードをインストールしたら、**Tools-> Board** をクリックし、**Seeed Studio XIAO** を探して選択します。これで Arduino IDE 用の Seeed Studio XIAO SAMD21 ボードの設定が完了しました。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino_GPRS/img/1.jpg" alt="pir" width={600} height="auto" /></p>

Tools | Serial Port メニューから Arduino ボードのシリアルデバイスを選択します。通常は COM3 以上です（**COM1** と **COM2** は通常、ハードウェアのシリアルポート用に予約されています）。確認するには、Arduino ボードを取り外してメニューを開き直します。消えた項目が Arduino ボードです。ボードを再接続し、そのシリアルポートを選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino_GPRS/img/2.jpg" alt="pir" width={600} height="auto" /></p>

- **ステップ 5. プログラムを書き込む**  

開発環境の **Upload** ボタンをクリックします。数秒待ち、書き込みが成功すると、ステータスバーに「Done uploading.」と表示されます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino_GPRS/img/upload_image.png" alt="pir" width={800} height="auto" /></p>

 書き込みが完了して数秒後、ボード上の 13 番ピン（L）の LED がオレンジ色に点滅し始めます。点滅すれば成功です。Arduino を動作させることができました。問題がある場合は、トラブルシューティングの提案を参照してください。

:::note
フラッシュの最大サイズは 8 KB です。詳細については、リソースセクションにある ATSAMD21G18A-MU のデータシートを参照してください。
:::

#### XIAO SAMD21 Plus の点滅

XIAO SAMD21 Plus では、L（LED）ピンが削除されています。代わりに、PA27 ピンで制御される RGB_LED が搭載されています。

‑ 対象ボードを XIAO M0 Plus に変更します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/gst_1.png" alt="pir" width={800} height="auto" /></p>

- Adafruit_NeoPixel ライブラリをインストールし、最新バージョンに更新します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/gst_2.png" alt="pir" width={800} height="auto" /></p>

‑ コードを以下のスニペットに置き換えます。RGB_LED のデータピンは PA27（PIN_NEOPIXEL）です。電源制御ピンは D11 です。スケッチに '#define NEOPIXEL_POWER 11' を追加してください。

:::caution

RGB LED を過度に明るくして使用すると、目の疲れや損傷を引き起こす可能性があります。適切な保護眼鏡の使用をお勧めします。

:::

```cpp
#include <Adafruit_NeoPixel.h>
#define NEOPIXEL_POWER 11

#define NUMPIXELS 1

Adafruit_NeoPixel pixels(NUMPIXELS, PIN_NEOPIXEL, NEO_GRB + NEO_KHZ800);

void setup() {
  pixels.begin();

  pinMode(NEOPIXEL_POWER, OUTPUT);
  digitalWrite(NEOPIXEL_POWER, HIGH);

// Set overall brightness (0~255)
// Recommended eye-friendly range: 10~50
  pixels.setBrightness(50);
}


void loop() {

  pixels.clear();
  pixels.setPixelColor(0, pixels.Color(15, 25, 205));
  pixels.show();
  delay(400);


  pixels.clear();
  pixels.setPixelColor(0, pixels.Color(103, 25, 205));
  pixels.show();
  delay(400);


  pixels.clear();
  pixels.setPixelColor(0, pixels.Color(233, 242, 205));
  pixels.show();
  delay(400);


  pixels.clear();
  pixels.setPixelColor(0, pixels.Color(233, 23, 23));
  pixels.show();
  delay(400);


  pixels.clear();
  pixels.setPixelColor(0, pixels.Color(12, 66, 101));
  pixels.show();
  delay(400);


  pixels.clear();
  pixels.show();
  delay(500);
}
```

‑ Upload をクリックしてプログラムを書き込みます。完了すると、RGB LED が点灯します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/gst_3.gif" alt="pir" width={600} height="auto" /></p>

:::note
フラッシュの最大サイズは 8 KB です。詳細については、リソースセクションにある ATSAMD21G18A-MU のデータシートを参照してください。
:::

## ピンの多重化

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=samd21" target="_blank" rel="noopener noreferrer">XIAO SAMD21 のインタラクティブなピン配置を見る</a>
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=samd21plus" target="_blank" rel="noopener noreferrer">XIAO SAMD21 Plus のインタラクティブなピン配置を見る</a>
</div>

ピンを自分で設定する必要はなく、ピンを使用する際に関数を直接呼び出せます。

### デジタル入出力

- 6 番ピンをデジタルピンとして使用します：

```c
const int buttonPin = 6;     // the number of the pushbutton pin
const int ledPin =  13;      // the number of the LED pin

int buttonState = 0;         // variable for reading the pushbutton status

void setup() {
  // initialize the LED pin as an output:
  pinMode(ledPin, OUTPUT);
  // initialize the pushbutton pin as an input:
  pinMode(buttonPin, INPUT);
}

void loop() {
  // read the state of the pushbutton value:
  buttonState = digitalRead(buttonPin);

  // check if the pushbutton is pressed. If it is, the buttonState is HIGH:
  if (buttonState == HIGH) {
    // turn LED on:
    digitalWrite(ledPin, HIGH);
  } else {
    // turn LED off:
    digitalWrite(ledPin, LOW);
  }
}
```

### アナログ読み取り

- 6 番ピンをアナログピンとして使用します：

```c


void setup() {
  // declare the ledPin as an OUTPUT:
  pinMode(ledPin, OUTPUT);
}

void loop() {
  // read the value from the sensor:
  sensorValue = analogRead(sensorPin);
  // turn the ledPin on
  digitalWrite(ledPin, HIGH);
  // stop the program for <sensorValue> milliseconds:
  delay(sensorValue);
  // turn the ledPin off:
  digitalWrite(ledPin, LOW);
  // stop the program for for <sensorValue> milliseconds:
  delay(sensorValue);
}
```

### シリアル

- ピン 6 を UART の TX ピンとして使用します（UART の RX ピンはピン 7 です）：

```c

void setup() {
    Serial1.begin(115200);
    while (!Serial);
}

void loop() {
    Serial1.println("Hello,World");
    delay(1000);
}
```

### I2C

- ピン 5 を IIC の SCL ピンとして使用します（IIC の SDA ピンはピン 4 です）：

```c
// Wire Master Writer
// by Nicholas Zambetti <http://www.zambetti.com>

// Demonstrates use of the Wire library
// Writes data to an I2C/TWI slave device
// Refer to the "Wire Slave Receiver" example for use with this

// Created 29 March 2006

// This example code is in the public domain.


#include <Wire.h>

void setup()
{
  Wire.begin(); // join i2c bus (address optional for master)
}

byte x = 0;

void loop()
{
  Wire.beginTransmission(4); // transmit to device #4
  Wire.write("x is ");        // sends five bytes
  Wire.write(x);              // sends one byte  
  Wire.endTransmission();    // stop transmitting
  x++;
  delay(500);
}
```

### SPI

- ピン 8 を SPI の SCK ピンとして使用します（SPI の MISO ピンはピン 9、MOSI ピンはピン 10 です）：

```c
#include <SPI.h>
const int CS = 7;
void setup (void) {
   digitalWrite(CS, HIGH); // disable Slave Select
   SPI.begin ();
   SPI.setClockDivider(SPI_CLOCK_DIV8);//divide the clock by 8
}

void loop (void) {
   char c;
   digitalWrite(CS, LOW); // enable Slave Select
   // send test string
   for (const char * p = "Hello, world!\r" ; c = *p; p++) {
      SPI.transfer (c);
   }
   digitalWrite(CS, HIGH); // disable Slave Select
   delay(2000);
}
```

### QTouch

QTouch の使用方法については、サンプルプロジェクトをご用意しています：[Seeed Studio XIAO SAMD21 の Q-Touch 機能でフルーツピアノを作る方法](https://www.seeedstudio.com/blog/2020/07/20/how-to-make-a-fruit-piano-on-seeeduino-xiaos-q-touch-function-m/)。

### アナログ入力と出力

SAMD21 は PWM ベースの「アナログ出力」に加え、デジタル・アナログ変換器（DAC）による真のアナログ出力も備えています。このモジュールは 0～3.3V のアナログ電圧を生成できます。より自然な音声の生成や、アナログデバイスを制御する一種の「デジタルポテンショメータ」として使用できます。

DAC は Arduino のピン A0 でのみ使用でき、analogWrite(A0, `<value>`) で制御します。DAC は最大 10 ビットの分解能に設定できます（セットアップ時に必ず [**analogWriteResolution(10)**](https://www.arduino.cc/reference/en/language/functions/zero-due-mkr-family/analogwriteresolution/) を呼び出してください）。つまり、0～1023 の値で電圧を 0～3.3V の範囲に設定できます。

DAC に加え、SAMD21 の ADC チャンネルも ATmega328 とは異なり、最大 12 ビットの分解能を備えています。つまり、アナログ入力値は 0～4095 の範囲で、0～3.3V の電圧に対応します。ADC を 12 ビットモードで使用するには、セットアップ時に必ず [**analogReadResolution(12)**](https://www.arduino.cc/reference/en/language/functions/zero-due-mkr-family/analogreadresolution/) を呼び出してください。

**DAC のシリアルプロット**

以下は DAC と ADC の両方を示す例です。実験の準備として A0 を A1 に接続します。A0 からアナログ電圧を出力し、A1 で読み取ります。これはチュートリアルで紹介した中で最もシンプルな回路です：

<div align="center"><img width="{600}" src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/AO_A1.jpg" /></div>

:::note
[**Seeed Studio XIAO SAMD21 拡張ボード**](https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html)を使用した Seeed Studio XIAO SAMD21
:::

このスケッチは、A0 に 0～3.3V の範囲の正弦波を出力します。次に A1 を使用してその出力を ADC で読み取り、0～3.3V の電圧に変換します。

もちろん、シリアルモニタを開いて電圧値の連続出力を確認することもできます。ただし、テキストでは正弦波をイメージしにくい場合は、Tools > Serial Plotter を選択して Arduino の新しいシリアルプロッタを確認してください。  

<div align="center"><img width="{600}" src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/Serial%20poltting.png" /></div>

<div align="center"><img width="{600}" src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO_DAC_wave.gif" /></div>

コードを提供してくださった [Aleksei Tertychnyi](https://github.com/WeSpeakEnglish) 氏に感謝します。関連するすべての機能は同氏によって開発、提供されました。

```cpp
#define DAC_PIN A0 // Make code a bit more legible
float x = 0; // Value to take the sin of
float increment = 0.02;  // Value to increment x by each time
// Frequency of sine wave is about 1.37 Hz

void setup() 
{
  analogWriteResolution(10); // Set analog out resolution to max, 10-bits
  analogReadResolution(12); // Set analog input resolution to max, 12-bits

  Serial.begin(9600);
}

void loop() 
{
  // Generate a voltage value between 0 and 1023. 
  // Let's scale a sin wave between those values:
  // Offset by 511.5, then multiply sin by 511.5.
  int dacVoltage = (int)(511.5 + 511.5 * sin(x));
  x += increment; // Increase value of x

  // Generate a voltage between 0 and 3.3V.
  // 0= 0V, 1023=3.3V, 512=1.65V, etc.
  analogWrite(DAC_PIN, dacVoltage);

  // Now read A1 (connected to A0), and convert that
  // 12-bit ADC value to a voltage between 0 and 3.3.
  float voltage = analogRead(A1) * 3.3 / 4096.0;
  Serial.println(voltage); // Print the voltage.
  delay(1); // Delay 1ms
}
```

**結果**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/THonny_DAC.jpg" alt="pir" width={600} height="auto" /></p>

## バッテリーの使用

:::note

背面に BAT バッテリーコネクタを備えているのは XIAO SAMD21 Plus のみですので、ご注意ください。

:::

XIAO SAMD21 Plus は、3.7V リチウムバッテリーを電源入力として使用できます。配線方法については、以下の図を参照してください。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/battery.png" style={{width:800, height:'auto'}}/></div>
<br/>

:::caution

はんだ付けの際は、プラス端子とマイナス端子をショートさせ、バッテリーや機器を焼損しないよう十分に注意してください。バッテリーに電力が残っている場合は、回路基板が焼損するおそれがあるため、絶対に基板にはんだ付けしないでください。通電中のショートは非常に危険なため、アダプターの使用を推奨します。

:::

### バッテリー電圧の読み取り例

回路図によると、**SGM40567-4.2XG/TR** は単セルのリチウムバッテリーを約 **200 mA** の充電電流で充電します。充電中は **Charge_LED** が点滅します。<br/>

バッテリー電圧の測定は、**PB2/VBAT_EN** を介して **TPS22916CNYFPR** ロードスイッチで制御され、待機時の消費電力を低減します。バッテリー電圧は 2 分の 1 に分圧され、**PB3/AIN11_VBAT** ADC ピンで測定されます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/battery_read.png" style={{width:800, height:'auto'}}/></div>
<br/>

バッテリー電圧は抵抗分圧回路を使用して測定されます。ADC が読み取る電圧は実際のバッテリー電圧の半分であるため、実際のバッテリー電圧を得るには、ソフトウェアで ADC の測定値を 2 倍する必要があります。

Arduino コアでは、PB02 と PB03 はそれぞれピン番号 31 と 32 に割り当てられています。以下のように定義します：

```cpp
// VBAT_EN on PB02
#define PIN_VBAT_EN  (31u)

// AIN11_VBAT on PB03
#define PIN_VBAT_ADC (32u)
```

<details>

<summary>バッテリー読み取りの例</summary>

```c
constexpr float ADC_VREF = 3.3f;
constexpr float ADC_MAX = 4095.0f;
constexpr float DIVIDER_RATIO = 2.0f;  // R5 = R6 = 10 kΩ

float readBatteryVoltage() {
  digitalWrite(PIN_VBAT_EN, HIGH);
  delay(10);

  analogRead(PIN_VBAT_ADC);  // Discard a stale reading

  uint32_t sum = 0;
  constexpr int samples = 16;

  for (int i = 0; i < samples; i++) {
    sum += analogRead(PIN_VBAT_ADC);
    delay(2);
  }

  digitalWrite(PIN_VBAT_EN, LOW);

  float adcRaw = sum / static_cast<float>(samples);
  float adcVoltage = adcRaw * ADC_VREF / ADC_MAX;

  return adcVoltage * DIVIDER_RATIO;
}

void setup() {
  Serial.begin(115200);

  pinMode(PIN_VBAT_EN, OUTPUT);
  digitalWrite(PIN_VBAT_EN, LOW);

  analogReadResolution(12);  // SAMD21 ADC: 0–4095
}

void loop() {
  float batteryVoltage = readBatteryVoltage();

  Serial.print("Battery: ");
  Serial.print(batteryVoltage, 3);
  Serial.println(" V");

  delay(1000);
}
```

</details>
<br/>
:::note

低消費電力の用途では、バッテリー電圧の測定が完了した後に **BAT_EN** を無効にして、分圧抵抗による静止時の消費電力を低減してください。

:::

- バッテリーの充電中は **Charge_LED** が点滅します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-RP2040/res/rp2040_plus_detection.gif" style={{width:400, height:'auto'}}/></div>
<br/>

- バッテリー電圧の測定結果：リチウムイオンバッテリーの測定電圧は、バッテリーに印字された公称値と異なる場合があります。必ず実際の測定値を参照してください。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/battery_read_1.png" style={{width:800, height:'auto'}}/></div>
<br/>

## サンプルアプリケーション

- [Seeed Studio XIAO SAMD21 を使用して Raspberry Pi にログインする方法](https://wiki.seeedstudio.com/ja/How-to-use-Seeeduino-XIAO-to-log-in-to-your-Raspberry-PI)

- [SPI 通信インターフェース](https://wiki.seeedstudio.com/ja/XIAO-SPI-Communication-Interface)

- [Raspberry Pi を使用して動作しなくなった XIAO を復旧する方法](https://forum.seeedstudio.com/t/how-to-unbrick-a-dead-xiao-using-raspberry-pi-guide-openocd/253990)。共有してくださった John_Doe 氏に感謝します。

## リソース

### XIAO SAMD21

**ハードウェア設計**
- **📄[データシート]** [Atmel SAMD21G18 データシート](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/ATSAMD21G18A-MU-Datasheet.pdf)
- **📄[回路図]** [XIAO SAMD21 回路図](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/Seeeduino-XIAO-v1.0-SCH-191112.pdf)
- **🗃️[PCB 設計ファイル]** 
  - [XIAO SAMD21 KiCad プロジェクト](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/XIAO_SAMD21_v2.1_SCH&PCB_20260304.zip)  
  - [XIAO SAMD21 Eagle プロジェクト](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/Seeeduino-XIAO-v1.0.zip)
- **🗃️[PCB 設計ライブラリ]** 
  - [XIAO シリーズのフットプリント](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip )
  - [XIAO シリーズの回路図シンボル](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip )
- **📄[ピン配置表]** [XIAO SAMD21 ピン配置表](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/XIAO-SAMD21-pinout_sheet.xlsx )

**機械設計**
- **📄[2D 寸法]** [XIAO 寸法図（DXF）](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/102010328_Seeeduino_XIAO_Dimension.rar )
- **📄[3D モデル]** [XIAO SAMD21 3D モデル](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/seeeduino-xiao-samd21-3d-model.zip )

**ソフトウェアとツール**
- **📄[工場出荷時のファームウェア]** [XIAO SAMD21 工場出荷時のファームウェア](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/102010328_Seeeduino_XIAO_final_firmware.zip )

### XIAO SAMD21 Plus

**ハードウェア設計**
- **📄[データシート]** [Atmel SAMD21G18 データシート](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/ATSAMD21G18A-MU-Datasheet.pdf)
- **📄[回路図]** [XIAO SAMD21 Plus 回路図](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/202004620_XIAO-SAMD21Plus_260422.pdf)
- **🗃️[PCB 設計ファイル]** 
  - [XIAO SAMD21 Plus KiCad プロジェクト](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/202004620_XIAO-SAMD21-Plus_V1.0_SCH&PCB_20260422.zip)  
  - [XIAO SAMD21 Plus Eagle プロジェクト](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/Seeeduino-XIAO-v1.0.zip)
- **🗃️[PCB 設計ライブラリ]** 
  - [XIAO シリーズのフットプリント](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip )
  - [XIAO シリーズの回路図シンボル](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip )
- **📄[ピン配置表]** [XIAO SAMD21 Plus ピン配置表](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/XIAO-SAMD21-PLUS-pinout_sheet.xlsx )

**機械設計**
- **📄[2D 寸法]** [XIAO 寸法図（DXF）](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/102010328_Seeeduino_XIAO_Dimension.rar )

<JetsonLeadQuote
  buttonText="Request Quote of Customization"
  imageSrc="https://files.seeedstudio.com/wiki/JetsonLeadQuote-Component/Seeed_Studio_XIAO.jpg"
  imageAlt="Request Quote for XIAO"
  triggerValue={typeof window !== 'undefined' ? window.location.href : ''}
/>

## コース資料

<div align="middle"><img width="400" src="https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/cover.jpg" /></div>

- **[電子書籍]** [XIAO：小さなボードに大きな力を、Arduino と TinyML をマスターする](https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/)

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます！製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
