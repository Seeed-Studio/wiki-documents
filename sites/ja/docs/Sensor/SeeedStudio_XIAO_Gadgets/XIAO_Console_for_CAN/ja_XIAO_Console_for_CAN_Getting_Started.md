---
description: XIAO Console for CAN 入門ガイド
title: XIAO Console for CAN 入門ガイド
keywords:
  - xiao console for can
  - esp32c5
  - arduino
  - can fd
  - タッチスクリーン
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
url: https://wiki.seeedstudio.com/ja/xiao_console_for_can_getting_started/
---


<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/XIAO-Console-for-CAN.jpg" style={{width:600, height:'auto'}}/></div>

<div className="get_one_now_container" style={{textAlign: 'center'}}>
  <a className="get_one_now_item" href="https://www.seeedstudio.com/XIAO-Console-for-CAN-p-7085.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color="#FFFFFF" size="4">今すぐ入手 🖱️</font></span></strong>
  </a>
</div>

## 概要

XIAO Console for CAN は、ロボット工学や産業オートメーションにおける CAN ベースの制御と監視向けに設計された、Controller Area Network（CAN）対応の携帯型開発プラットフォームです。Seeed Studio XIAO ESP32-C5 を中心に構成され、個別に設定可能な2つの CAN FD チャンネル、2.8インチのタッチスクリーン、スクロールホイール、物理ボタンを備えています。2つのチャンネルはそれぞれ別の CAN ネットワークとの通信に対応し、ディスプレイと物理操作部は、動作パラメータの調整やデバイスからのフィードバックの監視を行うためのローカルインターフェースを提供します。主な用途には、ロボットアームの制御、モータードライブのデバッグ、産業機器の監視などがあります。

## 特長

- **デュアル CAN FD チャンネル**：2つの独立した CAN ネットワークに接続し、各チャンネルの 120 Ω 終端抵抗をオンまたはオフに切り替えられます。
- **各チャンネルに2種類のコネクタ**：CAN 信号には GH コネクタを、電源と CAN 信号の両方には XT30（2+2）コネクタを使用できます。
- **2.8インチ IPS タッチスクリーン**：リアルタイムの測定値を表示し、静電容量式タッチパネルで操作項目を選択できます。
- **物理操作部**：ホイールでメニューをスクロールし、押して項目を選択するか、Enter ボタンと Back ボタンを使用できます。
- **周辺機器の拡張**：拡張ヘッダーを介して IIC センサーや UART デバイスを接続したり、Grove ポートを介して PWM 周辺機器を駆動したりできます。

## 仕様

| 項目 | 仕様 |
| --- | --- |
| 製品 | XIAO Console for CAN |
| メインコントローラー | Seeed Studio XIAO ESP32-C5 |
| ディスプレイ | 2.8インチ IPS LCD、240 × 320 ピクセル、RGB565、ST7789V コントローラー、SPI |
| タッチパネル | GT911 静電容量式タッチコントローラー、IIC |
| 絶縁 | 	絶縁型 XT30 電源入力、非絶縁型 CAN チャンネル |
| CAN | 2つの CAN FD チャンネル、それぞれに TCAN3403-Q1 トランシーバーと切り替え可能な 120 Ω 終端抵抗を搭載 |
| CAN コネクタ | 各チャンネルに2ピン GH 1.25 mm コネクタ1個と XT30（2+2）コネクタ1個 |
| 操作部 | プッシュスイッチ付きスクロールホイール、Enter、Back、RST、Boot |
| LED インジケーター | 電源（緑）、CAN FD1 および CAN FD2（黄）、エラー（赤） |
| 拡張 | UART および IIC 用の 2 × 4 ヘッダー、Grove PWM ポート |
| 電源 | XIAO のプログラミング用 USB-C、24～48 V DC 入力用 XT30 |

## ハードウェア概要

### 前面

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/Front.png" style={{width:800, height:'auto'}}/></div>

### 背面

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/Back.png" style={{width:800, height:'auto'}}/></div>

## **ピンマップ**

| XIAO ピン / 信号 | 機能        | チップピン  | 代替機能 | 説明                                                  |
| :---------------: | :-------------: | :-------: | :-----------------: | :----------------------------------------------------------- |
| D0                | Grove PWM       | GPIO1     | RGB_PWM             | バッファー付き PWM 出力                                          |
| D1                | タッチ           | GPIO0     | TP_INT              | GT911 割り込み                                              |
| D2                | SPI             | GPIO25    | SPI_DC              | ST7789V データ/コマンド選択                                  |
| D3                | SPI             | GPIO7     | SPI_CS              | ST7789V チップ選択                                          |
| D4                | IIC             | GPIO23    | SDA                 | タッチパネル、エキスパンダー、ヘッダーで共有されるデータ         |
| D5                | IIC             | GPIO24    | SCL                 | タッチパネル、エキスパンダー、ヘッダーで共有されるクロック        |
| D6                | UART            | GPIO11    | UART_TX             | 拡張ヘッダーへの送信                             |
| D7                | UART            | GPIO12    | UART_RX             | 拡張ヘッダーからの受信                            |
| D8                | SPI             | GPIO8     | SPI_SCK             | LCD クロック                                                    |
| D9                | 割り込み       | GPIO9     | PCA_INT             | PCA9535 割り込み                                            |
| D10               | SPI             | GPIO10    | SPI_MOSI            | LCD データ                                                     |
| MTDO              | CAN FD1         | GPIO5     | CAN FD1 TX          | CAN FD1 送信出力                                      |
| MTDI              | CAN FD1         | GPIO3     | CAN FD1 RX          | CAN FD1 受信入力                                        |
| MTMS              | CAN FD2         | GPIO2     | CAN FD2 TX          | CAN FD2 送信出力                                      |
| MTCK              | CAN FD2         | GPIO4     | CAN FD2 RX          | CAN FD2 受信入力                                        |
| P00               | LCD             |           | EP-RST              | ディスプレイのリセット                                                |
| P01               | タッチ           |           | TP-RST              | タッチコントローラーのリセット                                       |
| P02               | スクロールホイール    |           | CW                  | 時計回りの回転                                           |
| P03               | スクロールホイール    |           | CCW                 | 反時計回りの回転                                    |
| P04               | スクロールホイール    |           | PUSH                | ホイールの押下                                                  |
| P05               | LCD             |           | BLK                 | バックライト制御                                            |
| P06               | ボタン          |           | KEY_ENTER           | Enter（アクティブロー）                                           |
| P07               | ボタン          |           | KEY_BACK            | Back（アクティブロー）                                            |
| P10               | CAN FD1         |           | CAN FD1_STB         | トランシーバーのスタンバイ制御                                  |
| P11               | CAN FD2         |           | CAN FD2_STB         | トランシーバーのスタンバイ制御                                  |
| P12               | LED             |           | CAN FD1_LED         | 黄色の CAN FD1 インジケーター（アクティブロー）                        |
| P13               | LED             |           | CAN FD2_LED         | 黄色の CAN FD2 インジケーター（アクティブロー）                        |
| P14               | LED             |           | ERR_LED             | 赤色のエラーインジケーター（アクティブロー）                             |
| BOOT              | ボタン          | GPIO28    | BOOT                | リセット中に押し続けるとダウンロードモードに入る                     |
| RST               | システム          | CHIP_EN   | EN                  | ESP32-C5 をリセットする                                           |

:::note
**P00～P07** および **P10～P17** と表示されたピンは、**PCA9535 I/O エキスパンダー**に属します。7ビットアドレス **`0x21`** を使用して IIC 経由でアクセスします。例えば、P00 はポート0のビット0、P10 はポート1のビット0です。

このコンソールは、エキスパンダーの割り込みに D9 を、CAN に4本の JTAG ピンを使用します。単体の XIAO ESP32-C5 用に作成されたスケッチを再利用する前に、これらの割り当てを確認してください。
:::

## はじめに

### ハードウェア

1. 24～48 V DC 電源 × 1
2. XIAO Console for CAN × 1
3. USB-C データケーブル × 1



<div className="table-center">
  <table align="center">
    <tr>
      <th>XIAO Console for CAN</th>
      <th>AC/DC アダプター 24V 15A 3-in-1（中国、米国、EU 用プラグ付属）</th>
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
                  今すぐ入手 🖱️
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
                  今すぐ入手 🖱️
                </font>
              </span>
            </strong>
          </a>
        </div></td>
    </tr>
  </table>
</div>

### ソフトウェア

1. お使いのオペレーティングシステムに対応する **Arduino IDE** をダウンロードしてインストールします。

   <div class="download_arduino_container" style={{textAlign: 'center'}}>
     <a class="download_arduino_item" href="https://www.arduino.cc/en/software/"><strong><span><font color={'FFFFFF'} size={"4"}>Arduino IDE をダウンロード</font></span></strong></a>
   </div>

2. **Boards Manager** で、**esp32 by Espressif Systems** のバージョン **3.3.5** 以降をインストールします。
3. **Tools > Board > esp32 > XIAO_ESP32C5** を選択し、**Tools > Port** でコンソールを選択します。

:::tip

XIAO ESP32-C5 の使用方法について詳しくは、[Seeed Studio XIAO ESP32-C5 入門ガイド](https://wiki.seeedstudio.com/ja/xiao_esp32c5_getting_started/)を参照してください。

:::

### 電源を接続する

:::caution

- けがや機器の損傷を防ぐため、ケーブルの接続や取り外しの前に電源を切ってください。
- **24～48 V DC** は、**Power** と表示された XT30 ポートにのみ接続してください。XT30（2+2）ポートは CAN デバイス用です。
- PCA9535 I/O エキスパンダーとディスプレイには外部 DC 電源が必要です。USB-C だけではこれらのコンポーネントに電力を供給できません。
- **電源パススルー：** 両方の XT30（2+2）コネクタには、電圧調整されずに **Power** 入力と同じ電圧が供給されます。機器の損傷を防ぐため、接続するすべてのデバイスが入力電圧に対応していることを確認してください。

:::

**配線図**

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/Power.png" style={{width:800, height:'auto'}}/></div>

### ボタンとディスプレイのテストをアップロードする

このスケッチは、決定、戻る、ホイールの状態を PCA9535 経由で読み取り、BOOT の状態を GPIO28 から直接読み取ります。RST を押すとスケッチが再起動します。

1. Arduino IDE で新しいスケッチを作成し、以下のコードを貼り付けます。
2. **Library Manager** で **GFX Library for Arduino** をインストールします。
3. **Upload** をクリックします。

:::caution
カスタムスケッチをアップロードすると、工場出荷時のファームウェアが上書きされます。
工場出荷時のファームウェアは独自仕様であり、一般には
ダウンロード公開されていません。この制限を十分に理解したうえで、
スケッチをアップロードしてください。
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

- **デモ**

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/gst_demo_1.gif" style={{width:800, height:'auto'}}/></div>


## CAN バスを接続する

クラシック CAN は最大 8 バイトのペイロードに対応し、公称ビットレートは最大 1 Mbit/s です。CAN FD はこれらの制限を克服するためにプロトコルを拡張したもので、クラシック CAN と互換性のある調停フェーズを維持しながら、データフェーズでより大きなペイロードと高速な伝送を可能にします。CAN FD のデータフェーズで実現できるビットレートは、コントローラー、トランシーバー、クロック精度、ケーブル長、ノード数、ネットワークトポロジーによって異なります。一般的なデータフェーズの速度は 2 Mbit/s、5 Mbit/s、またはそれ以上です。

:::tip

CAN および CAN FD 通信について詳しくは、[XIAO STM32C5 CAN FD の使用方法](https://wiki.seeedstudio.com/ja/xiao_stm32c5_canfd_usage/)を参照してください。

:::


XIAO Console for CAN は、2つの独立した CAN FD チャンネルを備えており、それぞれに GH1.25 コネクタと XT30（2+2）コネクタが搭載されています。GH1.25 コネクタは CAN 通信のみを必要とするデバイスに適しており、XT30（2+2）コネクタは電源供給と CAN 通信の両方に対応しています。両方の CAN チャンネルでは、120 Ω の終端抵抗がデフォルトで有効になっています。

両方の CAN FD チャンネルには、[TCAN3403DRBRQ1](https://files.seeedstudio.com/wiki/XIAO_STM32C5/res/tcan3403-q1.pdf) トランシーバーが使用されています。通信前に、対応する STB ピンをソフトウェアでローに設定し、通常動作を有効にする必要があります。

- CAN FD1：送信と受信は、それぞれ XIAO ESP32-C5 の MTDO（GPIO5）と MTDI（GPIO3）に割り当てられています。
- CAN FD2：送信と受信は、それぞれ XIAO ESP32-C5 の MTMS（GPIO2）と MTCK（GPIO4）に割り当てられています。

CAN FD1 と CAN FD2 の STB ピンは、それぞれ PCA9535 I/O エキスパンダーの P10 と P11 に接続されています。2つの CAN ステータス LED は P12 と P13 に接続されており、ソフトウェアで制御して各チャンネルの通信状態を表示できます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/canfd.png" style={{width:800, height:'auto'}}/></div>
<br/>
次の例では、GH1.25 コネクタを使用して2つの CAN FD チャンネルを接続し、タッチスクリーンで CAN FD のビットレートを調整して、両チャンネル間の通信を確認する方法を示します。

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

- **デモ**

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/gst_demo_2.gif" style={{width:800, height:'auto'}}/></div>
<br/>

## 工場出荷時のファームウェア

XIAO Console for CAN には、reBot Arm での使用を目的とした独自のファームウェアがプリインストールされています。ファームウェアのバイナリおよびソースコードは公開されていません。
この動画では、工場出荷時のファームウェアを使用して reBot Arm の重力補償をシミュレーションする方法を紹介します。

<div class="table-center">
<iframe width="800" height="600" src="https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/img/CAN_BUS.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

:::note

この動画では、工場出荷時のファームウェアで利用できる機能の一つのみを紹介しており、すべての機能を網羅しているわけではありません。

:::

## よくある質問

1. **USB-C でコンソールに給電しても画面が表示されないのはなぜですか？**

- USB-C だけではディスプレイや PCA9535 I/O エキスパンダーに給電されません。Power と表示された XT30 ポートに 24～48 V の DC 電源を接続してください。

## リソース

**ハードウェア設計**
- **📄[データシート]** [Espressif ESP32-C5 データシート](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/res/esp32-c5_datasheet_en.pdf)
- **📄[回路図]** [XIAO ESP32-C5 回路図](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/res/Seeed_Studio_XIAO_ESP32C5.pdf )
- **📄[データシート]** [TCAN3403DRBRQ1](https://files.seeedstudio.com/wiki/XIAO_STM32C5/res/tcan3403-q1.pdf)
- **📄[データシート]** [PCA9535](https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/res/pca9535.pdf)
- **📄[データシート]** [ZJY28008-DCT 2.8 インチ IPS LCD](https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/res/ZJY28008-DCT_2.8-inch_IPS_LCD.pdf)
- **📄[回路図]** [XIAO Console for CAN 回路図](https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/res/XIAO_Console_for_CAN_V1.01.pdf)
- **📄[API リファレンス]** [ESP32-C5 TWAI ドライバーとサンプル](https://docs.espressif.com/projects/esp-idf/en/stable/esp32c5/api-reference/peripherals/twai.html)
- **🗃️[PCB 設計ファイル]**
  - [XIAO Console for CAN プロジェクト](https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/res/XIAO_Console_for_CAN_V1.01_SCH&PCB_261203_01.zip)
- **🗃️[PCB 設計ライブラリ]**
  - [XIAO シリーズ KiCad フットプリント](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip)
  - [XIAO シリーズ KiCad 回路図シンボル](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip)
- **機械設計**
  - **📄[3D モデル]** [XIAO Console for CAN 3D モデル](https://files.seeedstudio.com/wiki/XIAO_Console_for_CAN/res/XIAO_Console_for_CAN.stp)

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
