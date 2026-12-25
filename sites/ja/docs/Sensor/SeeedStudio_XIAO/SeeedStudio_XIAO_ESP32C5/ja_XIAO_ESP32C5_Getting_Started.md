---
title: Seeed Studio XIAO ESP32-C5 入門
description: "Espressif ESP32-C5 32ビット RISC-V（240 MHz、8 MB PSRAM、8 MB Flash）を搭載した、2.4/5 GHz デュアルバンド Wi-Fi 6 および BLE 5 対応ボード。GPIO6 でバッテリー電圧を検出できます（GPIO26 で有効化）。"
keywords:
  - xiao
  - esp32c5
image: https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/Seeed-Studio-XIAO-ESP32C5_1.webp
slug: /xiao_esp32c5_getting_started
last_update:
  date: 12/01/2026
  author: Zeller
  sidebar_position: 0
createdAt: '2025-12-15'
updatedAt: '2026-12-01'
url: https://wiki.seeedstudio.com/ja/xiao_esp32c5_getting_started/
---
## はじめに

<div class="table-center">
 <table>
  <tr>
   <th>Seeed Studio XIAO ESP32-C5</th>
  </tr>
  <tr>
   <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/Seeed-Studio-XIAO-ESP32C5_Start.jpg" style={{width:400, height:'auto'}}/></div></td>
  </tr>
  <tr>
   <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-ESP32C5-p-6609.html
        " target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
    </a>
   </div></td>
  </tr>
 </table>
</div>

### 仕様

<table>
    <thead>
        <tr>
            <th>項目</th>
            <th>Seeed Studio XIAO ESP32-C5</th>
            <th>Seeed Studio XIAO ESP32-S3</th>
            <th>Seeed Studio XIAO ESP32-C3</th>
            <th>Seeed Studio XIAO ESP32-C6</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <th>プロセッサ</th>
            <td>ESP32-C5 RISC-V 32ビット @240 MHz</td>
            <td>ESP32R8N8 32ビット Xtensa LX7 デュアルコア @240 MHz</td>
            <td>ESP32-C3 32ビット RISC-V @160 MHz</td>
            <td>ESP32-C6 32ビット RISC-V @160 MHz</td>
        </tr>
        <tr>
            <th>無線接続</th>
            <td>**2.4 GHz & 5 GHz デュアルバンド Wi-Fi 6** および Bluetooth 5 (LE)</td>
            <td>2.4 GHz Wi-Fi および Bluetooth 5 (LE)</td>
            <td>2.4 GHz Wi-Fi および Bluetooth 5 (LE)</td>
            <td> 2.4 GHz Wi-Fi 6、Bluetooth 5 (LE)</td>
        </tr>
        <tr>
            <th>メモリ</th>
            <td>8 MB PSRAM & 8 MB フラッシュ</td>
            <td>8 MB PSRAM & 8 MB フラッシュ</td>
            <td>400 KB SRAM、4 MB フラッシュ</td>
            <td>512KB SRAM、4MB フラッシュ</td>
        </tr>
        <tr>
            <th>インターフェース</th>
            <td>I2C / UART / SPI</td>
            <td>I2C / UART / SPI</td>
            <td>I2C / UART / SPI</td>
            <td>I2C / UART / SPI</td>
        </tr>
        <tr>
            <th>PWM/アナログピン</th>
            <td>11 / 5</td>
            <td>11 / 9</td>
            <td>11 / 4</td>
            <td>11 / 7</td>
        </tr>
        <tr>
            <th>オンボードボタン</th>
            <td>リセット / ブートボタン</td>
            <td>リセット / ブートボタン</td>
            <td>リセット / ブートボタン</td>
            <td>リセットボタン / ブートボタン</td>
        </tr>
        <tr>
            <th>オンボード LED</th>
            <td>充電 / ユーザー LED</td>
            <td>充電 / ユーザー LED</td>
            <td>充電 LED</td>
            <td>充電 / ユーザー LED</td>
        </tr>
        <tr>
            <th>バッテリー充電チップ</th>
            <td>SGM40567</td>
            <td>SGM40567</td>
            <td>ETA4054S2F</td>
            <td>SGM40567</td>
        </tr>
    </tbody>
</table>

### 特長

- **高性能 CPU：** 最大 240 MHz で動作する ESP32-C5、32ビット RISC-V シングルコアプロセッサ
- **充実した Wi-Fi サブシステム：** IEEE 802.11 a/b/g/n/ac/ax に準拠したデュアルバンド Wi-Fi 6 サブシステム（2.4 GHz および 5 GHz）。ステーション、ソフト AP、ソフト AP とステーションの同時動作、およびプロミスキャス（モニター）モードをサポートします。
- **Bluetooth LE サブシステム：** Bluetooth 5 および Bluetooth メッシュの機能をサポート
- **優れた RF 性能：** 外部 RF アンテナを付属。
- **バッテリー充電チップ：** リチウムバッテリーの充放電管理をサポート。
- **豊富なオンチップリソース：** 384 KB のオンチップ SRAM、320 KB の ROM
- **超小型サイズ：** 親指ほどの大きさ（21x17.8mm）の XIAO シリーズの定番フォームファクターで、ウェアラブルデバイスや小規模なプロジェクトに適しています
- **信頼性の高いセキュリティ機能**：AES-128/256、SHA ファミリーのハッシュ、HMAC をサポートする暗号化ハードウェアアクセラレータ、専用のデジタル署名周辺機器、およびセキュアブート（V2）。
- **豊富なインターフェース**：1×I2C、1×SPI、2×UART、最大 11×GPIO（PWM 対応）、5×ADC チャンネル、および JTAG（裏面のパッド）ボンディングパッドインターフェース。
- 片面部品実装、表面実装設計

## ハードウェア概要

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=c5" target="_blank" rel="noopener noreferrer">インタラクティブなピン配置を見る</a>
</div>

### 表面

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/XIAO_ESP32-C5_front_pinout.png" style={{width:1000, height:'auto'}}/></div>

### 裏面

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/XIAO_ESP32-C5_back_pinout.png" style={{width:1000, height:'auto'}}/></div>

## ピンマップ

| XIAO ピン                | 機能   | チップピン  | 代替機能       | 説明                  |
| :--------------------: | :-------: | :-------: | :----------------------: | :-------------------------- |
| 5V                     | VBUS       |           |                          | 電源入力/出力           |
| GND                    |            |           |                          |                              |
| 3V3                    | 3V3_OUT    |           |                          | 電源出力                 |
| D0                     | アナログ     | GPIO1     | LP_UART_DSRN, LP_GPIO1   | GPIO, ADC                    |
| D1                     |            | GPIO0     | LP_UART_DTRN, LP_GPIO0   | GPIO                         |
| D2                     |            | GPIO25    |                          | GPIO                         |
| D3                     |            | GPIO7     | SDIO_DATA1               | GPIO                         |
| D4                     | SDA        | GPIO23    |                          | GPIO、I2C データ               |
| D5                     | SCL        | GPIO24    |                          | GPIO、I2C クロック              |
| D6                     | TX         | GPIO11    |                          | GPIO、UART 送信          |
| D7                     | RX         | GPIO12    |                          | GPIO、UART 受信           |
| D8                     | SCK        | GPIO8     |                          | GPIO、SPI クロック              |
| D9                     | MISO       | GPIO9     |                          | GPIO、SPI データ               |
| D10                    | MOSI       | GPIO10    |                          | GPIO、SPI データ               |
| MTDO                   |            | GPIO5     | LP_UART_TXD, LP_GPIO5    | JTAG                         |
| MTDI                   |            | GPIO3     | LP_I2C_SCL, LP_GPIO3     | JTAG, ADC                    |
| MTCK                   |            | GPIO4     | LP_UART_RXD, LP_GPIO4    | JTAG, ADC                    |
| MTMS                   |            | GPIO2     | LP_I2C_SDA, LP_GPIO2     | JTAG, ADC                    |
| ADC_BAT                |            | GPIO6    |                          | BAT 電圧値を読み取る   |
| ADC_CRL                |            | GPIO26    |                          | 省電力のために測定回路を制御（有効化/無効化）する。   |
| リセット                  |            | CHIP_EN   |                          | EN                           |
| ブート                   |            | GPIO28    |                          | ブートモードに入る              |
| U.FL-R-SMT1            |            | LNA_IN    |                          | UFL アンテナ                  |
| CHARGE_LED             |            | VCC_3V3   |                          | 充電 LED_赤                  |
| USER_LED               |            | GPIO27    |                          | ユーザーライト_黄            |
## はじめに

XIAO ESP32-C5 をすぐに使い始められるよう、以下のハードウェアとソフトウェアの準備を確認し、XIAO を準備してください。

### ハードウェア

以下のものを用意してください：

- 1 x [Seeed Studio XIAO ESP32-C5](https://www.seeedstudio.com/Seeed-Studio-XIAO-ESP32C5-p-6609.html)
- 1 x コンピューター
- 1 x USB Type-C ケーブル

<div class="table-center">
 <table>
  <tr>
   <th>Seeed Studio XIAO ESP32-C5</th>
  </tr>
  <tr>
   <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/3-100010048-Seeed-Studio-XIAO-ESP32C5.jpg" style={{width:400, height:'auto'}}/></div></td>
  </tr>
  <tr>
   <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-ESP32C5-p-6609.html
        " target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
    </a>
   </div></td>
  </tr>
 </table>
</div>

:::tip
USB ケーブルの中には、電源供給のみが可能で、データを転送できないものがあります。USB ケーブルをお持ちでない場合や、お使いの USB ケーブルがデータ転送に対応しているか分からない場合は、[USB 3.1 対応 Seeed USB Type-C ケーブル](https://www.seeedstudio.com/USB-3-1-Type-C-to-A-Cable-1-Meter-3-1A-p-4085.html)をご確認ください。
:::

### ソフトウェア

XIAO ESP32-C5 の推奨プログラミングツールは Arduino IDE です。そのため、ソフトウェアの準備として Arduino のインストールを完了する必要があります。

:::tip
Arduino を初めて使用する場合は、[Arduino 入門](https://wiki.seeedstudio.com/ja/Getting_Started_with_Arduino/)を参照することを強くお勧めします。
:::

- **ステップ 1.** お使いのオペレーティングシステムに合わせて、Arduino IDE の安定版をダウンロードしてインストールします。

  <div class="download_arduino_container" style={{textAlign: 'center'}}>
      <a class="download_arduino_item" href="https://www.arduino.cc/en/software"><strong><span><font color={'FFFFFF'} size={"4"}>Arduino IDE をダウンロード</font></span></strong></a>
  </div>
  <br></br>

- **ステップ 2.** Arduino アプリケーションを起動します。
- **ステップ 3.**  BOARDS MANAGER を開く -> **esp32** を検索 -> バージョン 3.3.5 以降をインストール

 <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/board_2.png" style={{width:800, height:'auto'}}/></div>

### プログラムの書き込み

以下では、点灯プログラムを例に説明します。

**ステップ 1.** **XIAO_ESP32C5** とポートを選択します。ポートがわからない場合は、XIAO_ESP3-2C5 を抜き差しして確認できます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/select_board.png" style={{width:800, height:'auto'}}/></div>

**ステップ 2.** スケッチにコードを貼り付けます。

**LED_BUILTIN** は開発ボード上の **L LED** に対応します。

```cpp
void setup() {
  // put your setup code here, to run once:
  pinMode(LED_BUILTIN, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  // put your main code here, to run repeatedly:
  digitalWrite(LED_BUILTIN, LOW);
  Serial.print("LED ON \n");
  delay(1000);
  digitalWrite(LED_BUILTIN, HIGH);
  Serial.print("LED OFF \n");
  delay(1000);
}
```

**ステップ 3.** クリックして書き込みます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/upload_1.png" style={{width:800, height:'auto'}}/></div><br/>

動作例：

プログラムを書き込むと、L インジケーターが 1 秒間隔で点滅し、同時にシリアルモニターに LED の点灯と消灯が表示されます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/upload_2.gif" style={{width:300, height:'auto'}}/></div>
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/uoload_2.png" style={{width:800, height:'auto'}}/></div>

## ディープスリープモード

XIAO ESP32-C5 はディープスリープ機能とウェイクアップ機能を備えています。この例では、ピン **D0** のハイレベルトリガーを使用して、デバイスをディープスリープから復帰させます。<br/>
ハードウェアはさまざまな回路設計に対応するため、ハイレベルとローレベルの両方のトリガーをサポートしており、この設定は変更可能です。

```cpp
#define WAKEUP_PIN D0 // LP_GPIO1

RTC_DATA_ATTR int bootCount = 0;

void print_wakeup_reason(){
  esp_sleep_wakeup_cause_t wakeup_reason = esp_sleep_get_wakeup_cause();

  switch(wakeup_reason)
  {
    case ESP_SLEEP_WAKEUP_EXT0 : Serial.println("Wakeup caused by external signal using RTC_IO"); break;
    case ESP_SLEEP_WAKEUP_EXT1 : Serial.println("Wakeup caused by external signal using RTC_CNTL"); break;
    case ESP_SLEEP_WAKEUP_TIMER : Serial.println("Wakeup caused by timer"); break;
    case ESP_SLEEP_WAKEUP_TOUCHPAD : Serial.println("Wakeup caused by touchpad"); break;
    case ESP_SLEEP_WAKEUP_ULP : Serial.println("Wakeup caused by ULP program"); break;
    case ESP_SLEEP_WAKEUP_GPIO : Serial.println("Wakeup caused by GPIO"); break;
    default : Serial.printf("Wakeup was not caused by deep sleep: %d\n",wakeup_reason); break;
  }
}

void setup(){
  Serial.begin(115200);
  delay(1000);

  ++bootCount;
  Serial.println("Boot number: " + String(bootCount));
  print_wakeup_reason();

  pinMode(WAKEUP_PIN, INPUT_PULLUP);
  pinMode(LED_BUILTIN, OUTPUT);

  uint64_t mask = 1ULL << WAKEUP_PIN;
  esp_deep_sleep_enable_gpio_wakeup(mask, ESP_GPIO_WAKEUP_GPIO_HIGH);

  digitalWrite(LED_BUILTIN, LOW);
  delay(100);
  digitalWrite(LED_BUILTIN, HIGH);

  delay(2000);  //Delay time depends on the serial port / Give the PC time to stabilize
  Serial.println("Going to sleep now");
  esp_deep_sleep_start();
}

void loop(){}
```

XIAO がディープスリープに入る前に素早くシリアルモニターを開くと、以下のようなメッセージが表示されます。これは XIAO が**スリープ中**であることを意味します。その後、ボタンを押して復帰させ、状態を確認できます。また、**L LED** の点灯状態を観察することで、デバイスが復帰したかどうかを確認できます。復帰すると、LED が点滅します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/deepsleepmode_1.png" style={{width:800, height:'auto'}}/></div>

:::tip
ディープスリープモードに入ると XIAO のポートが表示されなくなります。ポート番号を再び確認するには、XIAO を復帰させる必要があります。
:::

:::caution
XIAO ESP32-C5 は GPIO ウェイクアップとタイマーウェイクアップをサポートしています。低消費電力開発時にハードウェアデバッグ機能が失われたり、ファームウェアの書き込みが困難になったりすることを防ぐため、JTAG（MTMS、MTDI、MTCK、MTDO）ピンは専用用途に確保し、ディープスリープモードのウェイクアップソースとして使用しないことを強く推奨します。
:::

## バッテリーの使用

XIAO ESP32-C5 は、3.7V リチウムバッテリーを電源入力として使用できます。配線方法については、以下の図を参照してください。

<div align="center"><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/battery_wiring.png" alt="pir" width="800" height="auto"/></div>

:::caution
はんだ付けの際は、プラス端子とマイナス端子をショートさせてバッテリーや機器を焼損しないように注意してください。
:::

**バッテリー使用上の注意：**

1. 仕様を満たす適切なバッテリーを使用してください。
2. バッテリー使用中でも、XIAO をデータケーブルでコンピューターに接続できます。XIAO には回路保護チップが内蔵されているため、安全に使用できます。
3. XIAO ESP32-C5 にバッテリーから電力を供給すると、**C LED** が点灯します。これを充電管理が行われているかどうかの判断に利用できます。

:::note

**拡張ボードのバッテリー給電に関する制限**

XIAO ESP32-C5 を [XIAO 拡張ボード](https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html)に接続した場合、拡張ボードの JST コネクターにのみ 3.7 V LiPo バッテリーから電力を供給しても、**C5 に安定した電力を供給することはできません**。

これは、拡張ボードの安定化された 3.3 V 出力が、逆電流保護機能を備えた電源出力ピンである C5 の `3V3_OUT` ピンに接続されているためです。
:::

### バッテリー電圧の確認

XIAO ESP32-C5 には、SGM40567 バッテリー充電チップと TPS22916CYFPR バッテリー電圧取得チップが搭載されています。**BAT_VOLT_PIN_EN** を有効にしてバッテリー電圧取得機能を起動し、**BAT_VOLT_PIN** を通じてバッテリー電圧を読み取ることができます。

:::tip
XIAO ESP32C5 では、BAT_VOLT_PIN に対応するピンは GPIO6、BAT_VOLT_PIN_EN に対応するピンは GPIO26 です。
:::

```cpp
#include <Arduino.h>

void setup() {
  Serial.begin(115200);
  pinMode(BAT_VOLT_PIN, INPUT);         // Configure A0 as ADC input
  pinMode(BAT_VOLT_PIN_EN , OUTPUT);
  digitalWrite(BAT_VOLT_PIN_EN , HIGH);
}

void loop() {
  uint32_t Vbatt = 0;
  for(int i = 0; i < 16; i++) {
    Vbatt += analogReadMilliVolts(BAT_VOLT_PIN ); // Read and accumulate ADC voltage
  }
  float Vbattf = 2 * Vbatt / 16 / 1000.0;     // Adjust for 1:2 divider and convert to volts
  Serial.println(Vbattf, 3);                  // Output voltage to 3 decimal places
  delay(1000);                                // Wait for 1 second
}
```

- **`analogReadMilliVolts(BAT_Voltage_Read)`**

  - この関数は、`BAT_VOLT_PIN` ピンから現在のアナログ電圧を読み取り、校正済みの電圧値をミリボルト（mV）単位で返します。
  - 生の ADC 値のみを返す従来の `analogRead()` とは異なり、`analogReadMilliVolts()` はチップに組み込まれた工場出荷時の校正パラメーターを自動的に適用します。これにより、電圧測定の精度と直線性が向上し、ADC 値を手動で電圧に変換する必要がなくなります。
  - 電圧のサンプリングでは、`for` ループを使用して**16 回の繰り返しサンプリング**を行い、結果を累積します。複数回サンプリングする目的は、過渡的なノイズやばらつきによる誤差を抑え、測定の安定性を向上させることです。最後に、累積値をサンプル数（16）で割ることで、より滑らかで信頼性の高い平均電圧値を得ます。

<div align="center"><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/battery_print_1.png" alt="pir" width="800" height="auto"/></div>

:::tip
データシートによると、ESP32-C5 の有効測定範囲は 0～3300 mV です。そのため、XIAO ESP32-C5 の内蔵バッテリー電圧取得回路は、2 つの 100K 抵抗で分圧するように設計されており、値を正確に読み取ることができます。
:::

## リソース

**ハードウェア設計**
- **📄[データシート]** [Espressif ESP32-C5 データシート](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/res/esp32-c5_datasheet_en.pdf )
- **📄[回路図]** [XIAO ESP32-C5 回路図](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/res/Seeed_Studio_XIAO_ESP32C5.pdf )
- **🗃️[PCB 設計ファイル]** [XIAO ESP32-C5 KiCad プロジェクト](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/res/Seeed_Studio_XIAO_ESP32C5.zip )
- **🗃️[PCB 設計ライブラリ]** 
  - [XIAO シリーズ KiCad フットプリント](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip)
  - [XIAO シリーズ KiCad 回路図シンボル](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip )
- **📄[ピン配置図]** [XIAO ESP32-C5 ピン配置シート](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/res/XIAO_ESP32C5_Pinout.xlsx )

**機械設計**
- **📄[3D モデル]** [XIAO ESP32-C5 3D モデル](https://grabcad.com/library/seeed-studio-xiao-esp32-c5-1 )

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品をできるだけスムーズにご利用いただけるよう、さまざまなサポートを提供しています。ご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
