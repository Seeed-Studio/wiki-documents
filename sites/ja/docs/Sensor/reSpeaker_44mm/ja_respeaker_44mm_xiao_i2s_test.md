---
description: 440 Hz のテストトーンを送信し、受信したマイクサンプルを確認することで、XIAO ESP32-S3 Plus と reSpeaker XVF3800 44mm アレイ間の全二重 I2S 通信を検証します。
title: XIAO ESP32-S3 Plus を使用した reSpeaker XVF3800 44mm の I2S テスト
keywords:
  - reSpeaker 44mm
  - XIAO ESP32-S3 Plus
  - I2S テスト
  - xvf3800
  - arduino audio tools
image: https://files.seeedstudio.com/wiki/reSpeaker_44mm/respeaker_44mm_board_overview.jpg
slug: /respeaker_44mm_xiao_i2s_test
sku: 100066841,100065276
last_update:
  date: 11/04/2026
  author: Kasun Thushara
createdAt: '2026-11-04'
updatedAt: '2026-11-12'
url: https://wiki.seeedstudio.com/ja/respeaker_44mm_xiao_i2s_test/
---
# XIAO ESP32-S3 Plus を使用した reSpeaker XVF3800 44mm の I2S テスト

このスケッチは、XIAO ESP32-S3 Plus と 44 mm アレイ上の XVF3800 間の I2S 接続を検証します。440 Hz の矩形波を生成して I2S 送信ラインに書き込み、同時にマイクアレイから返されるステレオフレームを読み取ります。受信したサンプルのうち `0` でも `-1` でもないものを有効としてカウントし、返された有効なサンプルの数に基づいて合格または不合格を報告します。

<p style={{textAlign: 'center'}}>
  <img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/respeaker_44mm_pcb_xiao.png" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={300} height="auto" />
</p>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/reSpeaker-XMOS-XVF3800-4-Mics-Array-44mm-With-XIAO-ESP32S3-Plus-p-7088.html" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
    </a>
</div>

## 前提条件

- アレイで **I2S ファームウェア**が動作している必要があります。まだ USB イメージを使用している場合は、[ファームウェアの更新](https://wiki.seeedstudio.com/ja/respeaker_44mm_introduction/#ファームウェアの更新)を参照してください。
- ESP32 ボードパッケージと **Arduino Audio Tools** ライブラリがインストールされた Arduino IDE。[ソフトウェアの準備](https://wiki.seeedstudio.com/ja/respeaker_44mm_xiao_getting_started/#ソフトウェアの準備)を参照してください。
- ボードとして **XIAO_ESP32S3_Plus** を選択し、ポート番号を選択する必要があります。
- USB-C データケーブル（充電専用ではないもの）。



## 動作の仕組み

1. スケッチは、48 kHz、ステレオ、32 ビットの全二重 I2S ストリーム（`RXTX_MODE`）を設定します。
2. 32,000 フレームのそれぞれについて、32 ビットの位相アキュムレータから 440 Hz の矩形波を計算し、同じサンプルを両方のチャンネルに書き込んでから、ステレオフレームを 1 つ読み取ります。
3. 受信したサンプルが `0` または `-1` でない場合、`nonZero` を増やします。データを目視で確認できるように、最初の 100 フレームが表示されます。
4. 実行後、`nonZero` を `frameCount`（64,000 サンプル中 32,000）と比較します。しきい値を下回る場合は、`I2S RX FAIL!` を報告する前にテストをもう一度実行します。

## Arduino スケッチ

```c
#include "AudioTools.h"

const int sampleRate = 48000;
const int frequency = 440;
const int32_t amplitude = 500;

const int frameCount = 32000;  // 32000 stereo frames

AudioInfo info(sampleRate, 2, 32);
I2SStream i2s;
I2SConfig cfg;

uint32_t phase = 0;
const uint32_t phaseStep =
    (uint64_t)frequency * 0x100000000ULL / sampleRate;

// Generate TX frames and check RX samples simultaneously
void runI2STest(int &nonZero) {

  nonZero = 0;
  bool truncated = false;

  int32_t txFrame[2];
  int32_t rxFrame[2];

  phase = 0;

  for (int i = 0; i < frameCount; i++) {

    // Generate 440 Hz square wave
    phase += phaseStep;

    int32_t sample =
        (phase & 0x80000000UL) ? -amplitude : amplitude;

    // Same signal on left and right channels
    txFrame[0] = sample;
    txFrame[1] = sample;

    // Write one stereo frame (2 x 32-bit)
    i2s.write((uint8_t *)txFrame, sizeof(txFrame));

    // Read one stereo frame (2 x 32-bit)
    size_t n = i2s.readBytes(
        (uint8_t *)rxFrame,
        sizeof(rxFrame)
    );

    if (n == sizeof(rxFrame)) {

      for (int ch = 0; ch < 2; ch++) {

        if (rxFrame[ch] != 0 && rxFrame[ch] != -1) {
          nonZero++;
        }
      }

      // Print first 100 stereo frames
      if (i < 100) {
        Serial.printf(
            "L: %ld  R: %ld\n",
            (long)rxFrame[0],
            (long)rxFrame[1]
        );
      }
      else if (!truncated) {
        Serial.println("... (truncated)");
        truncated = true;
      }
    }
  }

  Serial.println();
}

void setup() {

  Serial.begin(115200);
  while (!Serial);

  AudioLogger::instance().begin(
      Serial,
      AudioLogger::Info
  );

  cfg = i2s.defaultConfig(RXTX_MODE);
  cfg.copyFrom(info);

  cfg.pin_bck = 8;
  cfg.pin_ws = 7;

  cfg.pin_data = 44;     // TX
  cfg.pin_data_rx = 43;  // RX

  // XVF3800 is the I2S master
  cfg.is_master = false;

  i2s.begin(cfg);

  Serial.println("I2S full-duplex test started");
  Serial.println("Sample rate: 48000 Hz");
  Serial.println("Channels: 2");
  Serial.println("Bit depth: 32-bit");
}

void loop() {

  int nonZero = 0;

  Serial.println("First I2S RX test:");

  runI2STest(nonZero);

  Serial.printf(
      "Valid samples: %d / %d\n",
      nonZero,
      frameCount * 2
  );

  if (nonZero > frameCount) {

    Serial.println("I2S RX PASS!");

  } else {

    Serial.println(
        "Valid samples below threshold. Trying again..."
    );

    nonZero = 0;

    runI2STest(nonZero);

    Serial.printf(
        "Valid samples: %d / %d\n",
        nonZero,
        frameCount * 2
    );

    if (nonZero > frameCount) {
      Serial.println("I2S RX PASS!");
    } else {
      Serial.println("I2S RX FAIL!");
    }
  }

  Serial.println("Test complete");

  while (true);
}
```

## 期待される出力

シリアルモニターを **115200 ボー**で開きます。接続が正常な場合、次のように表示されます。

```text
I2S full-duplex test started
Sample rate: 48000 Hz
Channels: 2
Bit depth: 32-bit
First I2S RX test:
L: -500  R: -500
L: -500  R: -500
L: 500  R: 500
... (truncated)
Valid samples: 63500 / 64000
I2S RX PASS!
Test complete
```

最初のフレームの具体的な値は、マイクが拾う音によって異なります。重要なのは `I2S RX PASS!` の行です。

## トラブルシューティング

### `I2S RX FAIL!`

- アレイで **I2S** ファームウェアが動作していることを確認してください。USB イメージでは I2S データは出力されません。
- ボードパッケージが `XIAO_ESP32S3_Plus` であり、他のスケッチによって I2S ピンが再定義されていないことを確認してください。
- スケッチが上の表に対応する GPIO 8 / 7 / 44 / 43 を使用していることを確認してください。

### 受信したサンプルがすべて `0` または `-1` である

マイクストリームが XIAO に届いていません。I2S ファームウェアを再書き込みし、ボードの電源を入れ直してください。アレイがミュートされている場合、処理済みチャンネルが無音になることがあります。ミュートボタンを一度押してください。

### シリアルモニターに何も表示されない

ボードが再認識された後、`Tools > Port` で正しいポートを選択してください。

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数の連絡手段をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
