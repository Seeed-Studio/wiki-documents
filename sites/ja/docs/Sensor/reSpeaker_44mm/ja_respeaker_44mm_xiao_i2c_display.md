---
description: reSpeaker XVF3800 44mm 上の XIAO ESP32-S3 Plus から、空いている D13 と D3 のパッドで U8g2 のソフトウェア I2C を使用して 128x64 SSD1306 OLED を駆動し、D4/D5 の XVF3800 バスには干渉しません。
title: XIAO ESP32-S3 Plus 搭載 reSpeaker XVF3800 44mm 用 I2C OLED ディスプレイ
keywords:
  - reSpeaker 44mm
  - XIAO ESP32-S3 Plus
  - I2C ディスプレイ
  - SSD1306
  - U8g2
  - xvf3800
image: https://files.seeedstudio.com/wiki/reSpeaker_44mm/respeaker_44mm_case.png
slug: /respeaker_44mm_xiao_i2c_display
sku: 100066841,100065276
last_update:
  date: 11/25/2026
  author: Kasun Thushara
createdAt: '2026-11-25'
updatedAt: '2026-11-25'
url: https://wiki.seeedstudio.com/ja/respeaker_44mm_xiao_i2c_display/
---
# XIAO ESP32-S3 Plus 搭載 reSpeaker XVF3800 44mm 用 I2C OLED ディスプレイ

このスケッチは、XIAO ESP32-S3 Plus から 128×64 SSD1306 OLED を駆動し、**こんにちは！**と表示します。ディスプレイは空いている **D13** と **D3** のパッドに接続され、U8g2 はソフトウェア（ビットバンギング）I2C ドライバーで通信するため、XIAO が D4/D5 で XVF3800 と共有する I2C バスには一切干渉しません。より大規模なオーディオスケッチにステータス出力を追加する前に、ディスプレイの配線と U8g2 ライブラリの確認に使用してください。

<div class="video-container">
  <iframe width="800" height="400"
          src="https://www.youtube.com/embed/HLTmz5p59SM"
          title="reSpeaker XVF3800 44mm XIAO I2C OLED Display"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen>
  </iframe>
</div>

{/* TODO: replace the href="#" value with the Seeed Studio product page URL once it is published. */}

<p style={{textAlign: 'center'}}>
  <img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/respeaker_44mm_pcb_xiao.png" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={300} height="auto" />
</p>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="#" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
    </a>
</div>

## 前提条件

- ESP32 ボードパッケージがインストールされた Arduino IDE。[ソフトウェアの準備](https://wiki.seeedstudio.com/ja/respeaker_44mm_xiao_getting_started/#ソフトウェアの準備)を参照してください。
- **Sketch > Include Library > Manage Libraries** からインストールした oliver による **U8g2** ライブラリ。
- 128×64 SSD1306 I2C OLED モジュール。デフォルトのアドレスは `0x3C` です。
- 3V3、GND、SDA、SCL 用のジャンパーワイヤー 4 本。
- ボードとして **XIAO_ESP32S3_Plus** を選択し、ポート番号を選択する必要があります。

:::note
このスケッチは XVF3800 と通信しないため、どのファームウェアイメージでも動作します。I2S イメージでも問題ありません。D4/D5 は XVF3800 への I2C バスに、D12 はその割り込みに使用されるため、ディスプレイには代わりに空いている D13/D3 パッドを使用します。
:::

## 配線

| OLED ピン | XIAO パッド | ESP32-S3 GPIO |
|----------|----------|---------------|
| `VCC` | `3V3` | — |
| `GND` | `GND` | — |
| `SDA` | `D13` | GPIO40 |
| `SCL` | `D3` | GPIO4 |

ジャンパーワイヤーは短くしてください。ソフトウェア I2C ドライバーは CPU から信号線を切り替えるため、ワイヤーが長い、または接続が緩いと、画面が表示されなかったり表示が乱れたりする原因になります。



## Arduino スケッチ

```c
#include <U8g2lib.h>

#define SDA_PIN D13
#define SCL_PIN D3

U8G2_SSD1306_128X64_NONAME_F_SW_I2C u8g2(
  U8G2_R0,
  SCL_PIN,
  SDA_PIN,
  U8X8_PIN_NONE
);

void setup() {
  u8g2.setI2CAddress(0x3C << 1);
  u8g2.begin();

  u8g2.clearBuffer();
  u8g2.setFont(u8g2_font_ncenB14_tr);
  u8g2.drawStr(10, 30, "HELLO!");
  u8g2.sendBuffer();
}

void loop() {
}
```

## 期待される出力

OLED が点灯し、パネルの上半分に **こんにちは！**と表示されます：

```text
HELLO!
```




## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。ご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
