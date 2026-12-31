---
description: reSpeaker XVF3800 USB 4-Mic Array は、AEC、ビームフォーミング、ノイズ抑制、360°音声収集に対応したプロ仕様の円形マイクアレイです。XIAO ESP32S3 と組み合わせることで、スマートデバイス、ロボット、IoT アプリケーション向けの高度な音声制御を実現します。シームレスな統合とデュアルモードの柔軟性をご活用ください。
title: XIAO ESP32S3 搭載 reSpeaker XVF3800 USB マイクアレイ入門
keywords:
  - reSpeaker
  - XIAO
  - ESP32S3
image: https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker-xvf3800-4-mic-array-with-xiao-esp32s3.webp
slug: /respeaker_xvf3800_xiao_getting_started
sku: 114993700
last_update:
  date: 8/20/2025
  author: Kasun Thushara
createdAt: '2025-07-16'
updatedAt: '2026-11-26'
url: https://wiki.seeedstudio.com/ja/respeaker_xvf3800_xiao_getting_started/
---

# XIAO ESP32S3 搭載 reSpeaker XVF3800 USB 4 マイクアレイ

## 概要

**reSpeaker XVF3800 USB 4-Mic Array** は、XMOS XVF3800 をベースにしたプロ仕様の円形 4 マイクアレイです。AEC、AGC、DoA、ビームフォーミング、VAD、ノイズ抑制、残響除去、360°音声収集（最大 5 メートル）に対応しています。また、2 つの動作モードをサポートしており、高度な音声アプリケーションに最適です。XIAO ESP32S3 と組み合わせることで、reSpeaker XVF3800 USB の制御がさらに強力になり、無限の可能性が広がります。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker-banner.jpg" alt="pir" width={800} height="auto" /></p>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/ReSpeaker-XVF3800-4-Mic-Array-With-XIAO-ESP32S3-p-6489.html" target="_blank">
      <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
    </a>
</div>

## 特長

- **チップのアップグレード**：XVF3000 から XVF3800 へ

- **4 マイクアレイ**：円形に配置された 4 つの高性能マイクにより、最大 5 メートルの距離で 360°の遠距離音声収集が可能

- **高度な音声処理**：XVF3800 により、AEC、マルチビームフォーミング、残響除去、DoA 検出、動的ノイズ抑制、60dB の AGC 範囲を実現

- **固有のデバイスシリアル番号**：内蔵 SN により、複数デバイスの導入と高度なデバイス管理が可能

- **2 つの動作モード**：PC にすぐに接続できる USB プラグアンドプレイモードと、組み込みシステムに統合するための INT-Device（I2S）モードを搭載。対応するファームウェアに切り替えることで、USB または I2C コマンドから設定可能

- **オープンソースとの互換性**：USB ホスト（Windows、macOS、Raspberry Pi OS）および I2S ホスト（XIAO シリーズ、ESP32、Arduino）で動作します。

- **視覚的なフィードバック**：プログラム可能な RGB LED とステータスインジケーターで、デバイスの状態と音声アクティビティを表示

- **同等以上の音質**：従来モデルと比較

## はじめに（I2S と USB のファームウェア）

XIAO ESP32S3 搭載 reSpeaker XVF3800 USB 4 マイクアレイは、デフォルトで **I2S ファームウェア**を使用します。I2S モードでは、**USB デバイス**として検出**されません**。

対応するファームウェアをインストールすることで、I2S モードと USB モードを切り替えられます。セーフモードを使用してデバイスを USB デバイスとして接続し、ファームウェアを書き込んで更新またはモードの切り替えを行います。

:::note

最適な集音性能と音声アルゴリズムの正常な動作を確保するため、デバイス背面のマイクポート（マイク入力口／集音孔）が音源の方向を向いていることを確認してください。マイクポートは Seeed Studio のロゴが印刷されている側にあります。 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mic-outlet.png" alt="pir" width={800} height="auto"/></p>
:::

### I2S ファームウェアの書き込み

reSpeaker XVF3800 を XIAO ESP32S3 と使用するには、reSpeaker XVF3800 のファームウェアが I2S 版であることを確認し、最新版に更新してください。
こちらの[セクション](https://wiki.seeedstudio.com/ja/respeaker_xvf3800_introduction/#ファームウェアの更新)を参照してください。

:::note
XIAO ESP32S3 と連携させるには、I2S ファームウェアを書き込む必要があります。ただし、I2S ファームウェアは USB DFU をサポートしていません（デバイスは USB デバイスとして検出されません）。USB DFU と I2C DFU の両方をサポートするセーフモードに切り替えてください。詳しくは、こちらの[セクション](https://wiki.seeedstudio.com/ja/respeaker_xvf3800_introduction/#セーフモード)を参照してください。
:::

## ハードウェアの概要

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/xiao-xvf.jpg" alt="pir" width={900} height="auto" /></p>

### 主なコンポーネント

| **コンポーネント／機能**       | **説明**                                                                                      |
| ----------------------------- | ---------------------------------------------------------------------------------------------------- |
| **メイン音声プロセッサ**      | **XMOS XVF3800**。AEC、ビームフォーミング、ノイズ抑制などの音声処理を担当します。       |
| **マイクアレイ**          | 円形に配置された **4 つの PDM MEMS マイク**で、**360°の遠距離音声収集（5m）**に対応します。 |
| **オーディオコーデック**               | **TLV320AIC3104**。音声の変換と出力を担当します。                                              |
| **RGB LED**                  | 視覚的なフィードバック（状態、音声アクティビティなど）用の、個別にアドレス指定可能な **WS2812 RGB LED 12 個**。 |
| **ミュートボタン**               | 押すとマイク入力を**ミュート／ミュート解除**します。                                                       |
| **ミュートインジケーター LED**        | 音声がミュートされていることを示すために点灯します（通常は赤色）。                                               |
| **リセットボタン**              | ボード／システムをハードウェアリセットします。                                                                 |
| **USB Type-C ポート**           | **電源とデータ**の両方に使用します（USB Audio Class 2.0 準拠）。                                    |
| **3.5mm AUX ヘッドホンジャック**  | ヘッドホンまたはアクティブスピーカー用の音声出力。                                                      |
| **スピーカーコネクタ**         | **JST スピーカーインターフェース**。**5W アンプ内蔵スピーカー**に対応します。                                       |
| **デバッグパッド**                | **XTAG4** またはその他のプログラマー用のデバッグ接続端子。                                                     |
| **I2C・I2S ヘッダー**         | 外部デバイスとの **I2C および I2S 通信**用に引き出されたヘッダー。                             |
| **未使用 IO パッド（XIAO）**     | XIAO モジュールに接続された追加の I/O はんだパッド。                                                 |
| **I2S・I2C 通信**   | これらのプロトコルを使用して、Raspberry Pi や PC などの外部ホストへの接続に対応します。             |
| **USB・INT-Device モード**    | プラグアンドプレイの USB モードと、I2S 経由の内部 INT デバイスモードの 2 つで動作します。                          |
| **固有のシリアル番号**      | 識別と複数デバイスの管理に使用する**デバイス SN** を内蔵しています。                               |
| **オープンソースとの互換性** | **Arduino、Raspberry Pi、PC/Mac** で動作し、**XIAO シリーズ**と互換性があります。                   |
| **高度な音声機能**   | AEC、ビームフォーミング、残響除去、**DoA 検出**、DNN ベースのノイズ抑制、60dB AGC。         |
| **視覚的なフィードバック**           | **RGB LED パターン**と**ステータスインジケーター**でデバイスの状態と音声アクティビティを表示します。            |
| **音質**             | **従来の XVF3000 ベースの設計**と同等以上です。                                         |

### XIAO ESP32S3 のサポート

- 複数の出力オプションを備えたステレオ I2S 入出力、XVF3800 のパラメーターを設定・管理するための I2C インターフェース。
- IO ピンによる XIAO のリセット
- インターフェースとはんだパッド

### USB Type-C ポート

XIAO ESP32S3 搭載 reSpeaker XVF3800 には 2 つの USB Type-C ポートがあり、それぞれ用途が異なります。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker_xvf3800_usb_c_ports.png" alt="reSpeaker XVF3800 USB Type-C Ports" width={600} height="auto" /></p>

| USB Type-C ポート | 説明 |
| --- | --- |
| **XVF3800 USB-C ポート** | USB オーディオストリーミング、XVF3800 ファームウェアの更新、音声パラメーターの設定に使用します。 |
| **ESP32 USB-C ポート** | XIAO ESP32S3 へのプログラムのアップロードとシリアルデバッグに使用します。 |

:::note

reSpeaker XVF3800 を USB オーディオデバイスとして使用するには、**XVF3800 USB-C ポート**に接続し、XVF3800 で [USB ファームウェア](https://wiki.seeedstudio.com/ja/respeaker_xvf3800_introduction/#ファームウェアの更新)が動作していることを確認してください。

:::

### ピン配置

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/pinout.jpg" alt="pir" width={900} height="auto" /></p>

### オンボード Wi-Fi アンテナ

XIAO ESP32S3 を使用する場合、外部アンテナは不要です。アンテナスロットを接続するだけで、内蔵 PCB アンテナを使用できます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/antenna.PNG" alt="pir" width={600} height="auto" /></p>

### GPIO の概要

reSpeaker XVF3800 には、外部制御用に 3 つの入力ピン（GPI）と 5 つの出力ピン（GPO）が引き出されています。これらを使用して、ボタンの状態を読み取ったり、ミュート LED、アンプ、LED などのハードウェアを制御したりできます。

| **ピン名** | **方向** | **機能**                                         |
|--------------|---------------|------------------------------------------------------|
| X1D09        | 入力（RO）    | ミュートボタンの状態（離したときにハイ）              |
| X1D13        | 入力（RO）    | フローティング                                             |
| X1D34        | 入力（RO）    | フローティング                                             |
| X0D11        | 出力（RW）   | フローティング                                             |
| X0D30        | 出力（RW）   | ミュート LED とマイクのミュート制御（ハイ = ミュート）            |
| X0D31        | 出力（RW）   | アンプの有効化（ロー = 有効）                     |
| X0D33        | 出力（RW）   | WS2812 LED の電源制御（ハイ = オン）                 |
| X0D39        | 出力（RW）   | フローティング                                             |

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

- 上記のリリースリンクのいずれかを Additional Board Manager URLs 欄に入力します。複数の URL を追加する場合は、カンマで区切ります。

```
https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/respeaker/preference.png" alt="pir" width={800} height="auto" /></p>

- サイドバーから `Boards Manager` を開き、`ESP32` を検索して `INSTALL` をクリックします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/respeaker/install-board.png" alt="pir" width={800} height="auto" /></p>

- Arduino IDE を再起動します。

### 対応ライブラリ 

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
