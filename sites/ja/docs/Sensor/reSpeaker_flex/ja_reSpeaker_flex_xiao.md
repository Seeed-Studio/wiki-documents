---
description: reSpeaker Flex は XMOS XVF3800 を搭載した高性能なモジュール式音声システムです。交換可能な円形および直線型の4マイクアレイにより、360°全方向または指向性のある高精度な集音が可能で、ロボットやスマートデバイスに最適です。
title: XIAO ESP32S3 搭載 reSpeaker Flex 入門
keywords:
  - reSpeaker flex
  - xvf3800
  - ESP32S3
image: https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Linear-4withXIAOESP32S3.jpg
slug: /respeaker_flex_xiao_introduction
sku: 100005504,100099135,100070894,100026178
last_update:
  date: 04/8/2026
  author: Kasun Thushara
createdAt: '2026-04-08'
updatedAt: '2026-07-23'
url: https://wiki.seeedstudio.com/ja/respeaker_flex_xiao_introduction/
---

# XIAO ESP32S3 搭載 reSpeaker Flex

## 概要

reSpeaker Flex ESP32 版は、コアボードにあらかじめはんだ付けされた XIAO ESP32S3 モジュールを搭載し、無線制御とエッジ処理のための Wi-Fi および Bluetooth 接続機能を備えています。XMOS XVF3800 音声プロセッサを搭載し、マイクアレイボードを柔軟な24ピン FPC ケーブルでコアボードに接続するモジュール式アーキテクチャを採用しているため、デバイスの筐体内に柔軟に配置できます。円形と直線型の両方の4マイクアレイに対応し、360°全方向集音または前方指向性集音が可能です。システムは USB（UAC 2.0）または I2S で動作し、内蔵 ESP32S3 により IoT 接続、ローカル制御、組み込みアプリケーションとの容易な統合を実現します。


<table align="center">
  <tr>
    <th>XIAO ESP32S3 搭載 reSpeaker Flex XVF3800 Linear </th>
    <th>XIAO ESP32S3 搭載 reSpeaker Flex XVF3800 Circular</th>

  </tr>
  <tr>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Linear-4withXIAOESP32S3.jpg" style={{width:500, height:'auto'}}/></div></td>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Circular-4withXIAOESP32S3.jpg" style={{width:500, height:'auto'}}/></div></td>

  </tr>
  <tr>
    <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
      <a class="get_one_now_item" href="https://www.seeedstudio.com/reSpeaker-Flex-XVF3800-Linear-4-with-XIAO-ESP32S3-p-6736.html" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
      </a>
    </div></td>
    <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
      <a class="get_one_now_item" href="https://www.seeedstudio.com/reSpeaker-Flex-XVF3800-Circular-4-with-XIAO-ESP32S3-p-6739.html" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
      </a>
    </div></td>
        <td><div class="get_one_now_container" style={{textAlign: 'center'}}>

    </div></td>
  </tr>
</table>

## 特長 

- **分離型モジュール設計**：コアボードとマイクアレイボードが物理的に分離され、FPC リボンケーブルで接続されているため、製品の筐体内に柔軟に配置できます

- **選べるマイク構成**：同じコアボードで、円形4マイクアレイ（360°集音、間隔44mm）と直線型4マイクアレイ（前方180°の指向性、間隔33mm）を交換して使用できます

- **XMOS XVF3800 音声処理**：AEC、AGC、DoA、マルチチャネルビームフォーミング、VAD、ノイズ抑制、残響除去を一通り搭載

- **2つの動作モード**：USB UAC 2.0 による PC や SBC とのプラグアンドプレイ接続と、組み込み機器に直接統合できる I2S モード

- **2種類の USB 接続**：USB-C ポートと PH2.0 ロック付きポートの両方が UAC 2.0 音声と DFU ファームウェアアップグレードに対応

- **オンボードスピーカーアンプ**：JST コネクタを介して10W、4Ωのスピーカーを駆動でき、3.5mm AUX ヘッドホン出力も搭載

- **XIAO ESP32S3 対応**：あらかじめはんだ付けされたモジュールにより Wi-Fi/Bluetooth が追加され、I2S および I2C バスが XVF3800 に直接接続されているため、無線制御と音声転送が可能

- **柔軟なファームウェア**：2種類の USB ファームウェア（2チャネルと6チャネル）、I2S ファームウェア、dfu-util による DFU アップグレード、電源の再投入後も保持される設定に対応

- **Python SDK**：Python を使用して録音形式、音量、アルゴリズムのパラメータ、チャネルルーティングを調整可能


## 主な構成部品 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/main.jpg" alt="pir" width={800} height="auto" /></p>


### コアボード

| 構成部品 / 機能 | 説明 |
|--------------------|------------|
| **メイン音声プロセッサ** | XMOS XVF3800（ファームウェア v3.2.1）。AEC、ビームフォーミング、DoA、ノイズ抑制を含むすべての音声 DSP 処理を担当 |
| **オーディオコーデック** | TLV320AIC3104。音声変換と DAC 出力を担当 |
| **FPC マイクアレイインターフェース** | ロックラッチ付き24ピン FPC コネクタ。2本の GPIO ラインを備え、最大8マイクのアレイに対応 |
| **USB-C ポート** | UAC 2.0 音声、DFU ファームウェアアップグレード、電源供給に対応 |
| **PH2.0 ポート** | ロックラッチ付きコネクタ。USB-C ポートと同じ UAC 2.0 音声および DFU に対応 |
| **3.5 mm AUX ジャック** | オンボード DAC から駆動される側面出しのヘッドホン出力 |
| **スピーカー用 JST コネクタ** | 4Ωで最大10Wのスピーカーを駆動する垂直実装コネクタ。スピーカーを直接配線するためのはんだパッドも用意 |
| **外部電源端子** | システム全体に12Vを供給し、10Wのスピーカー負荷に対応（P1 優先） |
| **RST ボタン** | XVF3800 のハードウェアリセット |
| **SafeMode（起動）ボタン** | 電源投入時に押し続けると、ファームウェア復旧用のセーフモードに入ります |
| **PWR LED** | 緑色の電源投入インジケータ |
| **デバッグパッド** | XMOS XTAG4 用の予備パッド（工場出荷時は未はんだ付け） |
| **XMOS 3800 IO ヘッダー** | I2C、I2S、5V/GND、スピーカーピン、および残りの XVF3800 IO 用に引き出されたピンヘッダー/パッド |
| **取り付け穴** | M3 取り付け穴 × 4 |
| **XIAO ESP32S3** | ホストデバイスとして使用する場合、XIAO ESP32S3 のはんだ付けに対応 |
| **XIAO ESP32S3 GPIO** | 残りの GPIO を IO および周辺機器の拡張に使用可能 |

### 円形アレイボード 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/flex_doa.jpg" alt="pir" width={800} height="auto" /></p>

| 構成部品 / 機能 | 説明 |
|--------------------|------------|
| **マイク** | 44 mm 間隔で円形に配置された4個の PDM MEMS マイク |
| **集音パターン** | 360°全方向集音 |
| **インターフェース** | コアボード接続用 FPC コネクタ |
| **取り付け** | 筐体やケースへの取り付け用 M3 取り付け穴 × 3 |




### 直線型アレイボード

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/flex_linear.jpg" alt="pir" width={800} height="auto" /></p>

| 構成部品 / 機能 | 説明 |
|--------------------|------------|
| **マイク** | 33 mm 間隔で直線状に配置された4個の PDM MEMS マイク |
| **集音パターン** | 約180°の前方集音パターンで、後方からの音を抑制 |
| **インターフェース** | FPC コネクタ。ケーブルは側面または背面から配線可能 |
| **取り付け** | M3 取り付け穴 × 2 |


### XIAO ESP32S3 対応 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/xiao_esp32s3.png" alt="pir" width={700} height="auto" /></p>
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/header_pinout.jpg" alt="pir" width={800} height="auto" /></p>


reSpeaker Flex コアボードには、Seeed Studio XIAO ESP32S3 モジュールをはんだ付けするための専用フットプリントがあり、XVF3800 の音声処理パイプラインに加えて Wi-Fi および Bluetooth 接続を利用できます。XIAO を含む SKU（-C4-1 および -L4-1）にはこのモジュールが実装済みで出荷されます。基本 SKU（-C4-0 および -L4-0）ではフットプリントは未実装です。
XIAO を取り付けると、XIAO と XVF3800 の間に次の接続が確立されます：

- **I2S バス** — 双方向の音声ストリーミング用に BCLK、MCLK、LRCLK を共有するデュアルバス（再生と録音）
- **I2C バス** — XIAO から XVF3800 の設定パラメータを読み書きするためのバス
- **RST ライン** — XIAO は専用 IO ピンを介して XVF3800 のハードウェアリセットを実行可能
- **残りの XIAO IO** — ユーザーによる拡張用に、ラベル付きのピンヘッダー/パッドに引き出されています

### USB Type-C ポート

XIAO ESP32S3 搭載 reSpeaker Flex には2つの USB Type-C ポートがあり、それぞれ用途が異なります。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/respeaker_flex_usb_c_ports.png" alt="reSpeaker Flex USB Type-C Ports" width={600} height="auto" /></p>

| USB Type-C ポート | 説明 |
| --- | --- |
| **Flex USB-C ポート** | USB 音声ストリーミング、reSpeaker Flex のファームウェア更新、音声パラメータの設定に使用します。 |
| **ESP32 USB-C ポート** | XIAO ESP32S3 へのプログラムのアップロードとシリアルデバッグに使用します。 |

:::note

reSpeaker Flex を USB オーディオデバイスとして使用するには、**Flex USB-C ポート**に接続し、reSpeaker Flex で [USB ファームウェア](https://wiki.seeedstudio.com/ja/respeaker_flex_introduction/#ファームウェアを更新)が動作していることを確認してください。

:::

### ピンヘッダー 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/pinheader_2.jpg" alt="pir" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/pinheader_1.png" alt="pir" width={600} height="auto" /></p>


### 24ピン FPC ケーブル 

FPC マイクアレイインターフェースは、ロックラッチ付きの24ピン、0.5mm ピッチのコネクタです。箱に同梱されている20cm の FPC リボンケーブルは、このコネクタに適合するように設計されています。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/24_fpc_cable.png" alt="pir" width={600} height="auto" /></p>

| ピン | 信号名 | 種類 | 機能の説明 | 備考 |
|-----|------------|------|----------------------|-------|
| 1 | MIC_VDD | 電源 | マイク電源 | 3.3V 電源 |
| 2 | MIC_VDD | 電源 | マイク電源 | 電源の安定性を高めるための2本目のピン |
| 3 | GND | GND | 電源リターングラウンド | 電源 GND |
| 4 | MIC_CLK | 出力 | 共通クロック信号 | コア信号、2～4 MHz |
| 5 | GND | GND | クロックシールド用グラウンド | クロック専用グラウンド |
| 6 | MIC_D1 | 入力 | データライン1 | CH1 マイク |
| 7 | GND | GND | D1 分離用グラウンド | |
| 8 | MIC_D2 | 入力 | データライン2 | CH2 マイク |
| 9 | GND | GND | D2 分離用グラウンド | |
| 10 | MIC_D3 | 入力 | データライン3 | CH3 マイク |
| 11 | GND | GND | D3 分離用グラウンド | |
| 12 | MIC_D4 | 入力 | データライン4 | CH4 マイク |
| 13 | GND | GND | D4 分離用グラウンド | |
| 14 | MIC_D5 | 入力 | データライン5 | CH5 マイク |
| 15 | GND | GND | D5 分離用グラウンド | |
| 16 | MIC_D6 | 入力 | データライン6 | CH6 マイク |
| 17 | GND | GND | D6 分離用グラウンド | |
| 18 | MIC_D7 | 入力 | データライン7 | CH7 マイク |
| 19 | GND | GND | D7 分離用グラウンド | |
| 20 | MIC_D8 | 入力 | データライン8 | CH8 マイク |
| 21 | GND | GND | D8 分離用グラウンド | |
| 22 | GPIO_1 | 入出力 | 汎用入出力 | 拡張機能 |
| 23 | GPIO_2 | 入出力 | 汎用入出力 | 拡張機能 |
| 24 | GND | GND | GPIO シールド用グラウンド | GPIO ノイズを吸収 |

## はじめに

:::note
最適な集音性能とオーディオアルゴリズムの正常な動作を確保するため、デバイス背面のマイクポート（マイク入力口／集音孔）を音源に向けてください。マイクポートは、Seeed Studio のロゴが印刷されている側にあります。 
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/array_mic_inlet.jpg" alt="pir" width={800} height="auto" /></p>
:::

### ハードウェアの準備 

- USB Type-c ケーブル 
- ホストコンピューターまたは Raspberry Pi 


### I2S ファームウェアの書き込み 

reSpeaker Flex を XIAO ESP32S3 と使用するには、reSpeaker Flex のファームウェアが `I2S` バージョンであることを確認してください。最新の `I2S` ファームウェアを書き込むには、ファームウェアの書き込みに関する[セクション](https://wiki.seeedstudio.com/ja/respeaker_flex_introduction/#ファームウェアの更新)を参照してください。


:::note
通常、XIAO ESP32S3 を搭載した reSpeaker Flex には、I2S バージョンに設定されたファームウェアが工場出荷時に書き込まれています。
:::

## ソフトウェアの準備

### Arduino IDE のインストール

お使いのオペレーティングシステムに合わせて、Arduino IDE の安定版をダウンロードしてインストールします。

 <div className="download_arduino_container" style={{ textAlign: 'center' }}>
  <a
    className="download_arduino_item"
    href="https://www.arduino.cc/en/software"
    target="_blank"
    rel="noopener noreferrer"
    style={{ textDecoration: 'none', color: '#FFFFFF', fontSize: '1.25rem' }}
  >
    <strong>Arduino IDE をダウンロード</strong>
  </a>
</div>

<br />

#### Arduino-ESP32 のインストール

ボードマネージャーを使用してインストールを開始するには、次の手順に従います。

- 公式の Arduino IDE バージョン 1.8 以降をインストールします。最新版は [arduino.cc](https://www.arduino.cc/en/Main/Software) のウェブサイトから入手できます。

- Arduino を起動し、`Settings` ウィンドウを開きます。

- 上記のリリースリンクのいずれかを Additional Board Manager URLs フィールドに入力します。複数の URL を追加する場合は、カンマで区切ります。

```
https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/respeaker/preference.png" alt="pir" width={800} height="auto" /></p>

- サイドバーから `Boards Manager` を開き、`ESP32` を検索して `INSTALL` をクリックします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/respeaker/install-board.png" alt="pir" width={800} height="auto" /></p>

- Arduino IDE を再起動します。

### 必要なライブラリ 

:::note
提供されているサンプルを実行するには、[Arduino Audio Tools ライブラリ](https://github.com/pschatzmann/arduino-audio-tools)をインストールしてください。
:::

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>


