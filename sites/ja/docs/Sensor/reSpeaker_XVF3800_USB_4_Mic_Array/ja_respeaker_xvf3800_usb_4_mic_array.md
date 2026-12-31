---
description: reSpeaker XVF3800 USB 4マイクアレイの使用を開始しましょう。音声収集機能を備え、USBまたはI2Cを介したクロスプラットフォーム対応の高性能音声インターフェースモジュールです。
title: reSpeaker XVF3800 USBマイクアレイ入門
keywords:
  - reSpeaker
image: https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker-xvf3800-4-mic-array.webp
slug: /respeaker_xvf3800_introduction
sku: 101991441,114993701
last_update:
  date: 11/16/2026
  author: Kasun Thushara
createdAt: '2025-08-20'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/ja/respeaker_xvf3800_introduction/
---

# reSpeaker XVF3800入門

## 概要

reSpeaker XVF3800 USB 4マイクアレイは、XMOS XVF3800を搭載したプロフェッショナル向けの円形4マイクアレイです。AEC、AGC、DoA、ビームフォーミング、VAD、ノイズ抑制、残響除去、360°の音声収集（最大5m）、2つの動作モードを備え、高度な音声アプリケーションに対応します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/banner-new.jpg" alt="pir" width={800} height="auto" /></p>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/ReSpeaker-XVF3800-USB-Mic-Array-p-6488.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
    </a>
</div>

## 特長

- **チップのアップグレード**：XVF3000からXVF3800へ

- **4マイクアレイ**：4つの高性能マイクを円形に配置し、最大5メートルの距離で360°の遠距離音声収集に対応

- **高度な音声処理**：XVF3800により、AEC、マルチビームフォーミング、残響除去、DoA検出、動的ノイズ抑制、60dBのAGC範囲を実現

- **固有のデバイスシリアル番号**：内蔵のシリアル番号により、複数デバイスの導入と高度なデバイス管理が可能

- **2つの動作モード**：PCにすぐに接続できるUSBプラグアンドプレイモードと、組み込みシステムに統合するためのINT-Device（I2S）モードを搭載。対応するファームウェアに切り替えることで、USBまたはI2Cコマンドから設定可能

- **オープンソースとの互換性**：USBホスト（Windows、macOS、Raspberry Pi OS）およびI2Sホスト（XIAO シリーズ、ESP32、Arduino）で動作

- **視覚的なフィードバック**：プログラム可能なRGB LEDとステータスインジケーターで、デバイスの状態と音声の検出状況を表示

- **同等以上の音質**：従来モデルと比較して同等以上の音質

- **オンボードスピーカーアンプ**：JSTコネクタを介した5W 4Ωスピーカーの駆動に対応し、3.5mm AUXヘッドホン出力を搭載

:::note
3.5mmオーディオジャックとJSTスピーカーの両方を接続した場合、音声は3.5mmオーディオジャックからのみ出力され、JSTスピーカーは自動的にミュートされます。
:::

## ハードウェア概要

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/no-xiao-xvf.jpg" alt="pir" width={900} height="auto" /></p>

### 主な構成要素

| **構成要素 / 機能**       | **説明**                                                                                      |
| ----------------------------- | ---------------------------------------------------------------------------------------------------- |
| **メインオーディオプロセッサ**      | **XMOS XVF3800**。AEC、ビームフォーミング、ノイズ抑制などの音声処理を担当します。       |
| **マイクアレイ**          | 円形に配置された**4つのPDM MEMSマイク**で、**360°の遠距離音声収集（5m）**に対応します。 |
| **オーディオコーデック**               | **TLV320AIC3104**。音声の変換と出力を担当します。                                              |
| **アンプ**               | **LM48511**、クラスDアンプ                                              |
| **RGB LED**                  | 視覚的なフィードバック（ステータスや音声の検出状況など）に使用する、個別にアドレス指定可能な**12個のWS2812** RGB LED。 |
| **ミュートボタン**               | 押すとマイク入力の**ミュートと解除**を切り替えます。                                                       |
| **ミュートインジケーターLED**        | 点灯して（通常は赤色）、音声がミュートされていることを示します。                                               |
| **リセットボタン**              | ボードまたはシステムをハードウェアリセットします。                                                                 |
| **USB Type-Cポート**           | **電源とデータ**の両方に使用します（USB Audio Class 2.0準拠）。                                    |
| **3.5mm AUXヘッドホンジャック**  | ヘッドホンまたはアクティブスピーカー用の音声出力です。                                                      |
| **スピーカーコネクタ**         | **JSTスピーカーインターフェース**。**5Wのアンプ付きスピーカー**に対応します。                                       |
| **デバッグパッド**                | **XTAG4**またはその他のプログラマーによるデバッグ用接続部です。                                                     |
| **I2C・I2Sヘッダー**         | 外部デバイスとの**I2CおよびI2S通信**用に引き出されたヘッダーです。                             |
| **未使用IOパッド（XIAO）**     | XIAOモジュールに接続された追加のI/Oはんだパッドです。                                                 |
| **I2S・I2C通信**   | これらのプロトコルを使用して、Raspberry PiやPCなどの外部ホストへの接続に対応します。             |
| **USB・INT-Deviceモード**    | プラグアンドプレイのUSBモードと、I2S経由の内部INTデバイスモードの2つで動作します。                          |
| **固有のシリアル番号**      | 識別と複数デバイスの管理に使用する**デバイスシリアル番号**を内蔵しています。                               |
| **オープンソースとの互換性** | **Arduino、Raspberry Pi、PC/Mac**で動作し、**XIAO シリーズ**と互換性があります。                   |
| **高度な音声機能**   | AEC、ビームフォーミング、残響除去、**DoA検出**、DNNベースのノイズ抑制、60dBのAGC。         |
| **視覚的なフィードバック**           | **RGB LEDのパターン**と**ステータスインジケーター**で、デバイスの状態と音声の検出状況を表示します。            |
| **音質**             | **従来のXVF3000ベースの設計**と同等以上です。                                         |

:::note
reSpeaker XVF3800には、XIAOを搭載していないモデルと、XIAO ESP32S3をオンボード搭載したモデルの2種類があります。XIAO非搭載モデルは、標準のUSBファームウェアで動作します。XIAO搭載モデルを使用するには、**INT-Device（I2S）モード**用にビルドされたファームウェアを書き込む必要があります。詳しいセットアップ手順については、[公式Wikiガイド](/ja/respeaker_xvf3800_xiao_getting_started)を参照してください。
:::

### XIAO ESP32S3のサポート

- 複数の出力オプションを備えたステレオI2S入出力、XVF3800のパラメーターを設定・管理するためのI2Cインターフェース。
- IOピンを介したXIAOのリセット
- インターフェースとはんだパッド

### ピン配置

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/pinout.jpg" alt="pir" width={900} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/gpio_sk.png" alt="pir" width={600} height="auto" /></p>

### GPIOの概要

reSpeaker XVF3800には、外部制御用に3つの入力ピン（GPI）と5つの出力ピン（GPO）が引き出されています。これらを使用して、ボタンの状態を読み取ったり、ミュートLED、アンプ、LEDなどのハードウェアを制御したりできます。

| **ピン名** | **方向** | **機能**                                         |
|--------------|---------------|------------------------------------------------------|
| X1D09        | 入力（RO）    | ミュートボタンの状態（離すとハイ）              |
| X1D13        | 入力（RO）    | フローティング                                             |
| X1D34        | 入力（RO）    | フローティング                                             |
| X0D11        | 出力（RW）   | フローティング                                             |
| X0D30        | 出力（RW）   | ミュートLEDとマイクのミュート制御（ハイ＝ミュート）            |
| X0D31        | 出力（RW）   | アンプの有効化（ロー＝有効）                     |
| X0D33        | 出力（RW）   | WS2812 LEDの電源制御（ハイ＝オン）                 |
| X0D39        | 出力（RW）   | フローティング                                             |

## はじめに

### ハードウェアの準備

- USB Type-Cケーブル  
- ホストコンピューターまたはRaspberry Pi

### ソフトウェアの準備

### 開封後すぐの使用

:::note

最適な集音性能と音声アルゴリズムの正常な動作を確保するため、デバイス背面のマイクポート（マイク入力口／集音孔）が音源の方向を向いていることを確認してください。マイクポートは、Seeed Studioのロゴが印刷されている側にあります。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mic-outlet.png" alt="pir" width={800} height="auto"/></p>
:::

#### DOA（到来方向）

LEDアレイが入力音声の方向を追従する様子を確認できます。

<div class="video-container">
  <iframe width="800" height="400"
          src="https://www.youtube.com/embed/nYxsTq_2bw4"
          title="reSpeaker XVF3800 Plug & Play: Boot Light Show and DOA Demo"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen>
  </iframe>
</div>

#### ミュートボタン

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mute.jpg" alt="pir" width={600} height="auto"/></p>

reSpeakerの**ミュートボタン**は、マイクアレイによる**音声収集を一時的に無効にする**ために使用します。
ミュートボタンを押すとどうなりますか？

- **マイクがミュートされ**、外部の音声は収集・処理されなくなります。
- **赤色のLEDが点灯**し、**ミュートモードが有効**であることを示します。
- つまり、reSpeakerはコンピューターやホストデバイスに**音声入力を一切送信しません**。

**Audacityで試してみましょう**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mute.gif" alt="pir" width={600} height="auto"/></p>

#### リセットボタン

リセット（RST）ボタンはXVF3800をハードウェアリセットします。押すとチップが再起動し、電源を入れ直した場合と同様に、システムが最初から再初期化されます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/reset.gif" alt="pir" width={600} height="auto"/></p>

#### スピーカーの接続

reSpeaker XVF3800には、2つの音声出力インターフェースがあります。

- **JSTスピーカーコネクタ：** パッシブスピーカーの接続用。
- **3.5mm音声出力：** ヘッドホンまたはアクティブスピーカーの接続用。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/audio.gif" alt="pir" width={600} height="auto"/></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/speaker.jpg" alt="pir" width={600} height="auto"/></p>

**筐体を使用したスピーカーの接続**

筐体付きの reSpeaker XVF3800 では、筐体を開けずにアクティブスピーカーまたは有線ヘッドホンを接続できる 3.5mm オーディオ出力の使用を推奨します。

パッシブスピーカーを接続するには、[筐体を開け](#筐体を損傷せずに開けるにはどうすればよいですか)、スピーカーを基板上の JST スピーカーコネクタに接続します。スピーカーケーブルは、以下に示すように底面カバーの取り付け穴に通すことができます。

<p style={{textAlign: 'center'}}>
  <img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker_xvf3800_speaker_connection.jpg" alt="Passive speaker connection and cable routing with the XVF3800 enclosure" width={600} />
</p>

この方法でケーブルを通すと、デバイスを平らな面に安定して置けなくなる場合があります。

:::note

**音響エコーキャンセレーション（AEC）の使用方法**

AEC を使用するには、スピーカーを基板上の JST スピーカーコネクタまたは 3.5mm オーディオ出力に接続することを推奨します。使用するファームウェアに応じて、USB または I2S 経由で再生音声を XVF3800 に送信します。

この構成では、XVF3800 が再生音声を AEC の参照信号として使用し、マイクが拾う音響エコーを低減します。**追加の参照信号接続は不要です。**

:::

#### セーフモード

セーフモードは reSpeaker XVF3800 の特別な復旧モードで、USB DFU または I2C を介してファームウェアを書き込むことができます。I2C は Raspberry Pi や ESP32 などのデバイスで使用します。以前に I2S ファームウェアを書き込み、USB ファームウェアに戻したい場合は、セーフモードに入り、USB DFU を使用して USB ファームウェアを再書き込みできます。

:::note
reSpeaker XVF3800 の各ファームウェアは、それぞれ異なる更新方法に対応しています：

- **USB ファームウェア**は **USB DFU** のみに対応しており、USB 接続を使用してデバイスを更新できます。ただし、**I2C DFU には対応していません**。

- **I2S ファームウェア**はその逆で、**I2C DFU** に対応しており、I2C インターフェース経由でファームウェアを更新できますが、**USB DFU には対応していません**。

- Factory パーティションに保存されている**セーフモードファームウェア**は、最も柔軟に対応できます。**USB DFU と I2C DFU の両方**に対応しています。

:::

**セーフモードを使用する場合**

- ファームウェアが正常に動作しない場合（USB が検出されない、LED が期待どおりに点灯しないなど）。
- 新しいファームウェアを再書き込みする必要があるものの、現在のファームウェアが応答しない場合。
- 誤ったファームウェアを書き込んでしまい、復旧したい場合。

**セーフモードに入る方法**

- デバイスの電源を完全に切ります。
- ミュートボタンを長押しします。
- ミュートボタンを押したまま、電源を再接続します。
- 赤色 LED が点滅し始めます。これはデバイスがセーフモードに入ったことを示します。
- デバイスは Factory パーティションに保存されたセーフモードファームウェアで動作します。

### ファームウェアの更新

USB および I2S ファームウェアイメージは、公式 GitHub リポジトリで入手できます。用途の要件に応じて適切なファームウェアを選択し、書き込むことができます。詳細とダウンロードについては、[GitHub リンク](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY)を参照してください。

:::note
GitHub からファームウェアファイルをダウンロードする際は、ファイルが破損するため "save as" を**使用しないでください**。リポジトリをクローンするか、"Download as ZIP" を使用してリポジトリ全体（含まれるすべてのファイル）を ZIP ファイルとしてダウンロードしてください。
:::

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
<TabItem value="USB" label="USB">

### USB ファームウェア

USB ファームウェアは、Windows、Linux、macOS などのホストシステム向けです。公式 USB ファームウェアの変更履歴では v2.1.0 が現行リリースとされており、現在のファームウェアディレクトリには次の v2.1.0 イメージが含まれています：

| ファームウェアイメージ | リポジトリに記載された USB プロファイル |
| --- | --- |
| `respeaker_xvf3800_usb_dfu_firmware_v2.1.0.bin` | 標準の v2.1.0 USB イメージ。ファイル名にはサンプルレートやチャンネル数が記載されていません。 |
| `respeaker_xvf3800_usb_dfu_firmware_v2.1.0_16k6ch.bin` | 16 kHz、6 チャンネルの USB イメージ。 |
| `respeaker_xvf3800_usb_dfu_firmware_v2.1.0_48k2ch.bin` | 48 kHz、2 チャンネルの USB イメージ。 |

記載されたプロファイルが用途に合うイメージを選択してください。48 kHz、2 チャンネルの USB キャプチャには、必ず `_48k2ch` イメージを使用してください。汎用の v2.1.0 ファイル名から 48 kHz 対応を推測しないでください。

ファームウェアディレクトリと変更履歴では、これらのバイナリの USB Audio Class ディスクリプタダンプは公開されていません。書き込み後、録音アプリケーションを設定する前に、ホストが報告するフォーマットを確認してください。デバイスディスクリプタによる裏付けなしに、USB のサンプル幅やその他のサンプルレートとチャンネル数の組み合わせを明記しないでください。
</TabItem>

 <TabItem value="I2S" label="I2S / HA">

### I2S ファームウェアと Home Assistant の連携

I2S ファームウェアは、デバイスを **XIAO ESP32S3** などのマイクロコントローラーホストに接続して使用する場合を想定しています。サンプルレートと I2S クロックの役割が ESP32 またはその他の接続デバイスに合う XMOS ファームウェアを選択してください。

| ファームウェア | サンプルレート | XVF3800 の役割 | 接続デバイスに必要な役割 |
| --- | --- | --- | --- |
| [`respeaker_xvf3800_i2s_master_v1.0.9_48k.bin`](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/blob/master/xmos_firmwares/i2s/respeaker_xvf3800_i2s_master_v1.0.9_48k.bin) | 48 kHz | マスター | スレーブ |
| [`respeaker_xvf3800_i2s_slave_v1.0.9_16k.bin`](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/blob/master/xmos_firmwares/i2s/respeaker_xvf3800_i2s_slave_v1.0.9_16k.bin) | 16 kHz | スレーブ | マスター |

XVF3800 が 48 kHz の I2S クロックを供給する必要がある Home Assistant / ESPHome 構成では、**respeaker_xvf3800_i2s_master_v1.0.9_48k.bin** を使用し、ESP32 を I2S スレーブとして設定してください。

「マスター」と「スレーブ」は、音声の送受信方向とは関係なく、どちらが BCLK と WS/LRCLK を供給するかを示します。

これらのイメージは XMOS XVF3800 上で動作します。ESP32 には、別途対応するアプリケーションファームウェアが必要です。

最新のファイルとバージョンごとの変更については、[I2S ファームウェアディレクトリと変更履歴](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/tree/master/xmos_firmwares/i2s)を参照してください。過去のイメージは `old_firmwares` に保存されています。

</TabItem>
</Tabs>

USB ケーブルで reSpeaker XVF3800 を PC に接続します。XMOS のファームウェアを書き込むには、XMOS USB-C ポート（3.5mm ジャックポートの近く）を使用する必要があります。

#### DFU Util のインストール

[`dfu-util`](http://dfu-util.sourceforge.net/) は、USB 経由でデバイスのファームウェアを更新するためのコマンドラインツールです。

<Tabs>
<TabItem value="windows" label="Windows">

- `dfu-util-0.11-binaries.tar.xz` をダウンロードして展開します。例：`D:\dfu-util-0.11-binaries\win64\`  
  [ダウンロードリンク](http://dfu-util.sourceforge.net/)

- `dfu-util.exe` へのパスをシステムの `Path` 変数に追加します：  
  `My Computer > Properties > Advanced > Environment Variables > Path`

- **Command Prompt**（`cmd`）を開き、インストールを確認します：

```bash
dfu-util -V
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/image.png" alt="pir" width={600} height="auto"/></p>

- reSpeaker XVF3800 を接続し、デバイスが検出されることを確認します：

```bash
dfu-util -l
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/image2.png" alt="pir" width={600} height="auto"/></p>

> 次のエラーが表示された場合：  
> `Cannot open DFU device 2886:001a ... (LIBUSB_ERROR_NOT_SUPPORTED)`  
> 以下のドライバーのインストール手順に進んでください。

- [Zadig](https://zadig.akeo.ie/) をインストールします  
  - Zadig を開き、`Options > List All Devices` を選択します  
  - `reSpeaker 3800` または `reSpeaker XVF3800 4-Mic Array` を選択します  
  - **WinUSB** ドライバーをインストールします  
  - デバイスの電源を入れ直します  
  - `dfu-util -l` を再度実行し、検出を確認します。

</TabItem>

 <TabItem value="macos" label="macOS">

- Homebrew で dfu-util をインストールします：

```bash
brew install dfu-util
```

- デバイスが検出されるか確認します：

```bash
dfu-util -l
```

**期待される出力：**

```
dfu-util -l
dfu-util 0.11

Copyright 2005-2009 Weston Schmidt, Harald Welte and OpenMoko Inc.
Copyright 2010-2021 Tormod Volden and Stefan Schmidt
This program is Free Software and has ABSOLUTELY NO WARRANTY
Please report bugs to http://sourceforge.net/p/dfu-util/tickets/

Found DFU: [2886:001a] ver=0202, devnum=3, cfg=1, intf=4, path="2-1.1.4", alt=1, name="reSpeaker DFU Upgrade", serial="101991441000000001"
Found DFU: [2886:001a] ver=0202, devnum=3, cfg=1, intf=4, path="2-1.1.4", alt=0, name="reSpeaker DFU Factory", serial="101991441000000001"

```

</TabItem>

<TabItem value="linux" label="Linux">

- dfu-util をインストールします：

```bash
sudo apt install dfu-util
```

- XVF3800 を接続し、検出を確認します：

```bash
sudo dfu-util -l
```

**期待される出力：**

```bash
pi@raspberrypi:~ $ sudo dfu-util -l
dfu-util 0.9

Copyright 2005-2009 Weston Schmidt, Harald Welte and OpenMoko Inc.
Copyright 2010-2016 Tormod Volden and Stefan Schmidt
This program is Free Software and has ABSOLUTELY NO WARRANTY
Please report bugs to http://sourceforge.net/p/dfu-util/tickets/

Found DFU: [2886:001a] ver=0202, devnum=5, cfg=1, intf=3, path="1-1.1", alt=1, name="reSpeaker DFU Upgrade", serial="101991441000000001"
Found DFU: [2886:001a] ver=0202, devnum=5, cfg=1, intf=3, path="1-1.1", alt=0, name="reSpeaker DFU Factory", serial="101991441000000001"

```

  </TabItem>
</Tabs>

#### ファームウェアの書き込み

GitHub からファームウェアリポジトリ全体をダウンロードします：[`XMOS XVF 3800`](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY)

- 次のコマンドを実行してファームウェアを書き込みます

```bash

dfu-util -R -e -a 1 -D /path/to/dfu_firmware.bin
```

- Linux では sudo を付けて実行します

```bash
sudo dfu-util -R -e -a 1 -D /path/to/dfu_firmware.bin
```

- `-R` オプションにより、書き込み後にボードが自動的に再起動します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/image3.png" alt="pir" width={600} height="auto"/></p>

- `dfu-util -l` コマンドでファームウェアのバージョンを再度確認し、新しいファームウェアが書き込まれたことを確認します

## 録音と再生

<Tabs>
<TabItem value="windows" label="Windows">

### Audacity の設定（Windows）

1. **Audacity** を開きます
2. **Audio Setup > Audio Settings** に移動します

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/windw1.png" alt="pir" width={600} height="auto"/></p>

3. 次のように設定します：
   - **Host**: `Windows WASAPI`
   - **Recording Device**: `reSpeaker 3800`
   - **Channels**: `2 (Stereo)`
   - **Sample Rate**: `16000 Hz`（**Project** と **Default Sample Rate** の両方）
   - **Sample Format**: `24-bit`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/windw2.png" alt="pir" width={600} height="auto"/></p>

1. **OK** をクリックします
2. 準備完了です。録音を開始しましょう！

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/windw3.png" alt="pir" width={600} height="auto"/></p>

</TabItem>

<TabItem value="macos" label="macOS">

### Audacity の設定（macOS）

1. **Audacity** を開きます
2. **Audio Setup** に移動し、**Recording Device** に **reSpeaker 3800** を選択します

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac1.png" alt="pir" width={600} height="auto"/></p>
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac2.png" alt="pir" width={600} height="auto"/></p>

3. **Audio Setting** に移動し、次のように設定します：

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac3.png" alt="pir" width={600} height="auto"/></p>

- **Recording Device**: `reSpeaker 3800`
- **Channels**: `2 (Stereo)`
- **Sample Rate**: `16000 Hz`（**Project** と **Default Sample Rate** の両方）
- **Sample Format**: `24-bit`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac4.png" alt="pir" width={600} height="auto"/></p>

4. **OK** をクリックします
5. 録音の準備ができました！

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac5.png" alt="pir" width={600} height="auto"/></p>

</TabItem>

<TabItem value="linux" label="Raspberry Pi / Linux">

### Raspberry Pi での録音（コマンドライン）

1. **サウンドカード番号を確認します**：

```bash
arecord -l
```

出力例：

```
**** List of CAPTURE Hardware Devices ****
card 4: Array [reSpeaker XVF3800 4-Mic Array], device 0: USB Audio [USB Audio]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
```

 この場合、**カード番号は 4 です**

---

2. **音声を録音します（5 秒間）**：

```bash
arecord -D plughw:4,0 -c 2 -r 16000 -f S16_LE -d 5 output.wav
```

 `4` を実際のサウンドカード番号に置き換えます

---

3. **ALSA で reSpeaker XVF3800 の音量を調整します**

```bash
alsamixer
```

alsamixer で左右の矢印キーを使って目的のサウンドデバイスに移動します。上矢印キーを押して音量を上げます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/alsa.png" alt="pir" width={600} height="auto"/></p>

4. **再生**：

```bash
aplay -D plughw:4,0 output.wav
```

### Raspberry Pi での録音（Audacity）

1. **Pi-Apps をインストールします（未インストールの場合）**

Raspberry Pi でターミナルを開きます。次のコマンドを実行して Pi-Apps をインストールします

```bash
wget -qO- https://raw.githubusercontent.com/Botspot/pi-apps/master/install | bash
```

インストールが完了するまで待ちます。メニューに新しい Pi-Apps アイコンが表示されます。

2. **Pi-Apps を使って Audacity をインストールします**

3. **音声入力と出力を設定します**

- ツールバーの "Audio Setup" をクリックします。
- ドロップダウンメニューから "Audio Settings" を選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/raspberry-audiopy-1.PNG" alt="pir" width={600} height="auto"/></p>

- Audio Settings ウィンドウで：
  - 適切な Recording Device を選択します（例：reSpeaker XVF3800）。
  - 適切な Playback Device を選択します（例：reSpeaker XVF3800）。
  - Raspberry Pi での互換性を最大限に高めるため、Host が ALSA に設定されていることを確認します。
- OK をクリックして設定を適用します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/raspberry-audiopy.PNG" alt="pir" width={600} height="auto"/></p>

4. **音声を録音・再生します**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/raspberry-audiopy-3.PNG" alt="pir" width={600} height="auto"/></p>

</TabItem>
</Tabs>

## パラメータの調整方法

調整機能を使用すると、内蔵オーディオアルゴリズムのパラメータを設定し、XMOS チップと直接通信できます。

パラメータの設定とデバイスとのやり取りには、専用の Python 制御インターフェースが用意されています。

[**Python 制御ディレクトリ**](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/tree/master/python_control)

付属の Python スクリプトを使用すると、次の操作ができます：

- 内蔵オーディオアルゴリズムのパラメータを設定する
- DoA（到来方向）データを取得する
- VAD（音声区間検出）データを取得する
- オンボード LED を制御する
- 音声処理パイプラインを制御する
- XMOS デバイスと直接通信する

**システム要件**

Python 制御インターフェースを使用するには、次の依存関係が必要です：

- Python 3.6 以降
- `pyusb` Python ライブラリ
- `libusb` システムライブラリ

### インストールと依存関係

次のコマンドで必要な Python の依存パッケージをインストールします：

```bash
pip install pyusb
```

オペレーティングシステムによっては、`libusb` パッケージを別途インストールする必要がある場合もあります。

### 使用方法

**基本構文**

```bash
python xvf_host.py [options] command [value(s)...]
```

**コマンドオプション**

| オプション         | 説明                                           |
| -------------- | ----------------------------------------------------- |
| `-l`, `--list` | サポートされているすべてのコマンドを詳細情報とともに一覧表示します |
| `--vid`        | USB ベンダー ID を設定します（デフォルト：`0x2886`）                 |
| `--pid`        | USB 製品 ID を設定します（デフォルト：`0x001A`）                |
| `--values`     | 書き込みコマンドの値を指定します（任意）          |

### 使用例

**使用可能なコマンドの一覧表示**

サポートされているすべてのファームウェアコマンドを表示します。

```bash
python xvf_host.py --list
```

**ファームウェアバージョンの読み取り**

デバイスで現在実行されているファームウェアのバージョンを取得します。

```bash
python xvf_host.py VERSION
```

**出力例**

```text
VERSION: [2, 0, 7]
```

**到来方向（DOA）の読み取り**

検出された音源の方向を取得します。

```bash
python xvf_host.py DOA_VALUE
```

**出力例**

```text
DOA_VALUE: [135]
```

**LED の色の設定**

16 進数の RGB 値を使用して LED の色を設定します。

```bash
python xvf_host.py LED_COLOR --values 0xFF0000
```

**LED の明るさの設定**

LED の明るさをパーセントで調整します。

```bash
python xvf_host.py LED_BRIGHTNESS --values 50
```

**マイクアレイの配置の読み取り**

音響処理アルゴリズムで使用されるマイクの座標を取得します。

```bash
python xvf_host.py AEC_MIC_ARRAY_GEO
```

**出力例**

```text
AEC_MIC_ARRAY_GEO:
[0.033, -0.033, 0.000,
 0.033,  0.033, 0.000,
-0.033,  0.033, 0.000,
-0.033, -0.033, 0.000]
```

## reSpeaker XVF_HOST アプリケーション

`xvf_host` アプリケーションは、USB 経由で reSpeaker XVF3800 と通信するためのホスト側ユーティリティです。XVF3800 の制御パラメータの読み取りや変更、ファームウェアバージョンの確認、GPIO 値の読み取り、到来方向（DoA）などの機能へのアクセスに使用できます。


ホストコントローラーアプリケーションは[こちら](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/tree/master/host_control)にあります

### ホストアプリケーションのファイル

ホストアプリケーションは、リポジトリの `host_control` ディレクトリにあります。

主なプラットフォームのディレクトリは次のとおりです：

```text
host_control/
├── linux_x86_64/
├── mac_arm64/
├── win32/
└── ...
```

各プラットフォームのディレクトリには、ホストアプリケーションとそのアプリケーションに必要なライブラリが含まれています。

例：

**Windows**

```text
host_control/win32/
├── command_map.dll
├── device_usb.dll
└── xvf_host.exe
```

**Linux**

```text
host_control/linux_x86_64/
├── libcommand_map.so
├── libdevice_usb.so
└── xvf_host
```

**macOS**

```text
host_control/mac_arm64/
├── libcommand_map.dylib
├── libdevice_usb.dylib
├── libusb-1.0.0.dylib
└── xvf_host
```

> **重要：** ホストアプリケーションを別のコンピューターにコピーする際は、プラットフォームのディレクトリ全体をまとめてコピーしてください。実行ファイルは同じディレクトリ内のライブラリに依存しています。

<Tabs>
<TabItem value="windows" label="Windows">

**1. XVF3800 を接続する**

reSpeaker XVF3800 を USB で Windows PC に接続します。

**2. コマンドプロンプトまたは PowerShell を開く**

Windows ホストアプリケーションのディレクトリに移動します：

```powershell
cd C:\path\to\reSpeaker_XVF3800_USB_4MIC_ARRAY\host_control\win32
```

**3. ホストアプリケーションを確認する**

次を実行します：

```powershell
xvf_host.exe --help
```

アプリケーションが正常に動作していれば、ヘルプ情報が表示されます。

使用可能なすべての制御コマンドを表示するには：

```powershell
xvf_host.exe --list-commands
```

`--list-commands` オプションは、ホストアプリケーションがサポートするコマンドを表示します。

**4. XVF3800 の接続を確認する**

次を実行します：

```powershell
xvf_host.exe VERSION
```

接続に成功すると、次のような出力が表示されます：

```text
Device (USB)::device_init() -- Found device VID: 10374 PID: 26 interface: 3
VERSION 2 0 10
```

ファームウェアのバージョンは、XVF3800 にインストールされているファームウェアによって異なります。

`VERSION` コマンドを使用すると、`xvf_host.exe` が XVF3800 と通信できることを簡単に確認できます。

**5. GPI 値を読み取る**

```powershell
xvf_host.exe GPI_READ_VALUES
```

**6. GPO 値を読み取る**

```powershell
xvf_host.exe GPO_READ_VALUES
```

**7. 到来方向（DoA）を読み取る**

```powershell
xvf_host.exe AEC_AZIMUTH_VALUES
```

返された方位角の値を使用して、検出された音源の方向を確認できます。

**8. 使用可能なコマンドを一覧表示する**

使用可能なすべての XVF3800 ホストコマンドを表示するには：

```powershell
xvf_host.exe --list-commands
```

その後、対応する任意のコマンドを次のように使用できます：

```powershell
xvf_host.exe <COMMAND>
```

例：

```powershell
xvf_host.exe VERSION
```

</TabItem>

<TabItem value="linux" label="Linux">

**1. XVF3800 を接続する**

reSpeaker XVF3800 を USB で Linux コンピューターに接続します。

**2. Linux ホストアプリケーションのディレクトリに移動する**

x86-64 Linux システムの場合：

```bash
cd ~/reSpeaker_XVF3800_USB_4MIC_ARRAY/host_control/linux_x86_64
```

**3. アプリケーションに実行権限を付与する**

次を実行します：

```bash
chmod +x xvf_host
```

**4. ホストアプリケーションを確認する**

次を実行します：

```bash
./xvf_host --help
```

使用可能なすべての制御コマンドを表示するには：

```bash
./xvf_host --list-commands
```

**5. XVF3800 の接続を確認する**

次を実行します：

```bash
./xvf_host VERSION
```

接続に成功すると、次のような出力が表示されます：

```text
Device (USB)::device_init() -- Found device VID: 10374 PID: 26 interface: 3
VERSION 2 0 10
```

ファームウェアのバージョンは、XVF3800 にインストールされているファームウェアによって異なります。

`VERSION` コマンドを使用すると、`xvf_host` が XVF3800 と通信できることを簡単に確認できます。

**6. USB アクセスが拒否された場合**

Linux の USB 権限によりアプリケーションが USB デバイスにアクセスできない場合は、次のコマンドでアプリケーションをテストできます：

```bash
sudo ./xvf_host VERSION
```

`sudo` を使用するとコマンドが動作し、使用しないと動作しない場合は、Linux の USB デバイス権限または udev ルールに問題がある可能性があります。

**7. GPI 値を読み取る**

```bash
./xvf_host GPI_READ_VALUES
```

**8. GPO 値を読み取る**

```bash
./xvf_host GPO_READ_VALUES
```

**9. 到来方向（DoA）を読み取る**

```bash
./xvf_host AEC_AZIMUTH_VALUES
```

**10. 使用可能なコマンドを一覧表示する**

```bash
./xvf_host --list-commands
```

その後、対応するコマンドを次のように実行できます：

```bash
./xvf_host <COMMAND>
```

例：

```bash
./xvf_host VERSION
```

</TabItem>

<TabItem value="macos" label="macOS">

**1. XVF3800 を接続する**

reSpeaker XVF3800 を USB で Mac に接続します。

**2. macOS ホストアプリケーションのディレクトリに移動する**

Apple Silicon 搭載 Mac の場合：

```bash
cd ~/reSpeaker_XVF3800_USB_4MIC_ARRAY/host_control/mac_arm64
```

**3. アプリケーションに実行権限を付与する**

次を実行します：

```bash
chmod +x xvf_host
```

**4. ホストアプリケーションを確認する**

次を実行します：

```bash
./xvf_host --help
```

使用可能なすべての制御コマンドを表示するには：

```bash
./xvf_host --list-commands
```

**5. XVF3800 の接続を確認する**

次を実行します：

```bash
./xvf_host VERSION
```

接続に成功すると、次のような出力が表示されます：

```text
Device (USB)::device_init() -- Found device VID: 10374 PID: 26 interface: 3
VERSION 2 0 10
```

ファームウェアのバージョンは、XVF3800 にインストールされているファームウェアによって異なります。

**6. GPI 値を読み取る**

```bash
./xvf_host GPI_READ_VALUES
```

**7. GPO 値を読み取る**

```bash
./xvf_host GPO_READ_VALUES
```

**8. 到来方向（DoA）を読み取る**

```bash
./xvf_host AEC_AZIMUTH_VALUES
```

**9. 使用可能なコマンドを一覧表示する**

```bash
./xvf_host --list-commands
```

</TabItem>
</Tabs>

### よく使うコマンド

次のコマンドは、XVF3800 の基本的なテストに役立ちます：

| コマンド              | 説明                        |
| -------------------- | ---------------------------------- |
| `--help`             | ホストアプリケーションのヘルプを表示する      |
| `--list-commands`    | 使用可能な XVF3800 コマンドを表示する |
| `VERSION`            | XVF3800 のファームウェアバージョンを読み取る  |
| `GPI_READ_VALUES`    | GPI 値を読み取る                    |
| `GPO_READ_VALUES`    | GPO 値を読み取る                    |
| `AEC_AZIMUTH_VALUES` | 現在の DoA／方位角の値を読み取る |


その他のコマンドは[こちら](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/tree/master/host_control)で確認できます。


## reSpeaker Console アプリケーション

reSpeaker デバイスを制御・設定するためのデスクトップアプリケーションを用意しています。

このアプリケーションでは、次の操作ができます：

- reSpeaker デバイスへの接続
- 音声設定（ノイズ抑制、ゲイン、AEC、チャンネル構成）の変更
- 到来方向（DoA）と音声活動検出（VAD）の監視
- LED エフェクトの制御
- デバイスパラメーターの調整

### アプリケーションのインストール

最新リリースを次の場所からダウンロードします：

https://github.com/respeaker/respeaker-console/releases

| プラットフォーム | アーキテクチャ  | パッケージ形式         |
| -------- | ------------- | -------------------- |
| Windows  | x64           | `.msi` / `.exe`      |
| macOS    | Apple Silicon | `.dmg` (aarch64)     |
| macOS    | Intel         | `.dmg` (x86_64)      |
| Linux    | x64           | `.deb` / `.AppImage` |

### Windows：USB ドライバーのセットアップ

アプリケーションを初めて使用する前に、**Zadig** を使用して **WinUSB** ドライバーをインストールします。

**ステップ 1：** **Zadig** をダウンロードして実行します。

**ステップ 2：** **Options → List All Devices** を選択します。

**ステップ 3：** デバイス一覧から **reSpeaker 3800** または **reSpeaker XVF3800 4-Mic Array** を選択します。

**ステップ 4：** ドライバーとして **WinUSB** を選択します。

**ステップ 5：** **Install Driver** をクリックします。

**ステップ 6：** デバイスを取り外して再接続します。

**ステップ 7：** 次のコマンドを実行して、デバイスが検出されていることを確認します：

```bash
dfu-util -l
```

:::note
`dfu-util.exe` はアプリケーションに同梱されているため、別途インストールする必要はありません。
:::

### Linux：dfu-util のインストールと USB 権限の設定

**dfu-util** をインストールします：

```bash
sudo apt install dfu-util
```

USB アクセスには **udev** ルールも必要です。

次のファイルを作成します：

```text
/etc/udev/rules.d/99-respeaker.rules
```

次の行を追加します：

```text
SUBSYSTEM=="usb", ATTRS{idVendor}=="2886", MODE="0666", GROUP="plugdev"
```

udev ルールを再読み込みします：

```bash
sudo udevadm control --reload-rules && sudo udevadm trigger
```

最後に、デバイスを取り外して再接続します。

### macOS：dfu-util のインストール

ファームウェア更新機能を使用する前に、**dfu-util** をインストールします。

```bash
brew install dfu-util
```

### アプリケーションの使用方法

アプリケーションをインストールしたら、起動して **reSpeaker Console** を開きます。

サイドバーの各セクションを見ていきましょう。

#### デバイス接続

まず、reSpeaker デバイスを接続します。

1. **Scan Devices** をクリックします。
2. アプリケーションに検出されたすべてのデバイスが一覧表示されます。
3. デバイスを選択します。
4. **Connect** をクリックして接続を確立します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/app/scan.jpg" alt="Device Connection" width={800} height="auto"/></p>
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/app/connect.jpg" alt="Device Connection" width={800} height="auto"/></p>

#### 音声

**Audio** タブでは、音声処理パイプラインの設定と改善ができます。

ここでは次の項目を設定できます：

- 非定常ノイズ抑制
- 定常ノイズ抑制
- 自動ゲイン制御（AGC）
- 音響エコーキャンセル（AEC）
- 出力チャンネル構成
- 左右チャンネルのマッピング

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/app/audio.jpg" alt="Audio Tab" width={800} height="auto"/></p>

#### モニター

**Monitor** タブでは、マイクの処理状況をリアルタイムで可視化できます。

次の項目を監視できます：

- 到来方向（DoA）
- 音声活動検出（VAD）
- ビームのエネルギーレベル

これらの指標を使用して、デバイスが音声を正しく検出していることを確認できます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/app/monitor.jpg" alt="Monitor Tab" width={800} height="auto"/></p>

#### LED

**LEDs** タブでは、LED リングをカスタマイズできます。

使用可能な機能は次のとおりです：

- ブリージングエフェクト
- レインボーエフェクト
- リングエフェクト
- 明るさの調整
- アニメーション速度の制御
- RGB カラーの選択

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/app/led.jpg" alt="LEDs Tab" width={800} height="auto"/></p>

#### パラメーター

**Parameters** タブでは、設定可能なすべてのデバイスパラメーターにアクセスできます。

設定は次のようなカテゴリーに分類されています：

- 音声
- 音響エコーキャンセル（AEC）
- 後処理
- LED / GPIO
- システム

この画面からパラメーターの値を直接更新できます。

各パラメーターには、その用途と推奨値の範囲を理解するための説明が付いています。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/app/parameters.jpg" alt="Parameters Tab" width={800} height="auto"/></p>

## トラブルシューティング

### スピーカー出力の再生音が小さい場合

Linux で **reSpeaker XVF3800** のスピーカー出力音量が小さすぎる場合は、XVF3800 サウンドカードの **ALSA ミキサーレベル**を調整する必要があります。以下の手順に従って出力音量を上げてください。

**ステップ 1：ALSA ミキサーを開く**

1. ターミナルを開きます。
2. 次のコマンドを入力し、**Enter** キーを押します：

   ```bash
   alsamixer
   ```

**ステップ 2：XVF3800 サウンドカードを選択する**

1. **F6** キーを押してサウンドカードの選択メニューを開きます。
2. **上下の矢印キー**を使用して **XVF3800** サウンドカードを選択します。
3. **Enter** キーを押して選択を確定します。

**ステップ 3：PCM-1 の音量を調整する**

1. **左右の矢印キー**を使用して **PCM-1** に移動します。
2. **上矢印キー**を使用して音量を最大 **100%** まで上げます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/alexa.png" alt="pir" width={600} height="auto"/></p>

**ステップ 4：ALSA 設定を保存する**

1. **ESC** キーを押して `alsamixer` を終了します。
2. XVF3800 を取り外す前に、次のコマンドを実行して設定を保存します：

```bash
   sudo alsactl store
   ```

**ステップ 5：追加オプション（PulseAudio の使用）**

ALSA レベルを調整しても音がはっきり聞こえない場合は、**PulseAudio Volume Control** をインストールして、より詳細な音量調整を試してください：

```bash
sudo apt install pavucontrol -y
```

その後、**pavucontrol** を開き、必要に応じて出力音量を 100% 以上に上げることができます。

### USB ドライバーを再インストールした後、reSpeaker で録音と再生ができません

デバイスマネージャーで reSpeaker に関連するすべてのドライバーをアンインストールしてください。これにより問題が解決しました。

### ファームウェアを書き込んだ後、Windows でサウンドデバイスとして使用できませんか？

スタートメニューを開き、デバイスマネージャーと入力します。関連する reSpeaker XVF 3800 デバイスを見つけて右クリックし、デバイスのアンインストールを選択します。その後、デバイスを再起動します（USB を抜き差しします）。Windows が適切なサウンドカードドライバーを再インストールします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker_xvf_3800_dfu.png" alt="pir" width={600} height="auto"/></p>

### ケースを傷つけずに開けるにはどうすればよいですか？

爪を使ってケースの端をそっと持ち上げることができます。カバーは 3 つの固定クリップで留められています。クリップを 1 つ外すと、ケースを比較的簡単に開けられます。クリップやケースを傷つけないよう、慎重に扱ってください。

### reSpeaker XVF3800 がサウンドデバイスとして認識されないのはなぜですか？

reSpeaker XVF3800 ESP32 版には、出荷時に I2S ファームウェアが書き込まれているため、PC に接続しても USB オーディオデバイスとして表示されません。この情報は Bazaar の製品ページと公式ドキュメントに記載されています。

デバイスを **USB オーディオデバイス**として使用するには、USB ファームウェアを書き込み直す必要があります。以下の手順に従ってください。

1. **まずセーフモードに入ります：**
   [セーフモードの手順](https://wiki.seeedstudio.com/ja/respeaker_xvf3800_introduction/#セーフモード)

2. **USB ファームウェアを書き込みます：**
   [ファームウェア更新の手順](https://wiki.seeedstudio.com/ja/respeaker_xvf3800_introduction/#ファームウェアを更新)

### XVF3800 の 6 チャンネルファームウェアで一部のチャンネルが無音になるのはなぜですか？

6 チャンネルファームウェアを書き込んだ後、システムのオーディオミキサーのコントロールで生のマイクチャンネルを有効にする必要がある場合があります。

Linux では、まずオーディオカードの ID を確認します。

```bash
arecord -l
```

例えば、XVF3800 が **カード 1** として表示される場合は、キャプチャチャンネルを有効にして音量を設定します。

```bash
amixer -c 1 cset numid=8 on,on,on,on,on,on
amixer -c 1 cset numid=10 60,60,60,60,60,60
```

必要に応じて音量の値を調整し、設定を保存します。

```bash
sudo alsactl store 1
```

これらの設定を適用すると、6 つのチャンネルすべてでゼロ以外の音声がキャプチャされるはずです。

**Windows：** 一部のチャンネルが無音のままの場合は、**デバイスマネージャー**から XVF3800 のデバイスドライバーをアンインストールし、デバイスを抜き差ししてみてください。これにより、Windows がデバイスとドライバーを再設定します。

## XIAO ESP32S3 で I2C コマンドを使用して reSpeaker XVF3800 USB マイクアレイを制御するには？

詳細な I2C コマンド一覧とコード例を用意しています。[XIAO ESP32S3 で I2C コマンドを使用して reSpeaker XVF3800 USB マイクアレイを制御する](/ja/respeaker_xvf_3800_i2c_list)セクションを参照してください。

## アプリケーションチュートリアル

- [XIAO ESP32S3 + reSpeaker XVF3800 で XiaoZhi AI 音声アシスタントを導入する](/ja/respeaker_xvf_3800_xiaozhi)：`XIAO ESP32S3 + reSpeaker XVF3800` を、スマートハードウェア向けのリアルタイム音声・マルチモーダル AI 対話システムである XiaoZhi AI に接続します（公式のオープンソース ESP32 リファレンス実装と[通信プロトコル](https://github.com/78/xiaozhi-esp32/tree/main/docs)のリポジトリ：[78/xiaozhi-esp32](https://github.com/78/xiaozhi-esp32) | [公式ドキュメント](https://docs.xiaozhi.me/en/)）。

## リソース

- [reSpeaker XVF3800 2D ファイル](https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker_xvf3800_2d_mechanical_drawing.pdf)
- [reSpeaker XVF3800 3D ファイル](https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/3d/respeaker_mic_array_xvf3800_1_with-xiao-0820.stp)
- [reSpeaker XVF3800 3D ケース上部ファイル](https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/3d/1-up.stp)
- [reSpeaker XVF3800 3D ケース下部ファイル](https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/3d/1-down.stp)

## 参考資料

- [XMOS XVF3800 チップのデータシート](https://www.xmos.com/documentation/XM-014888-PC/html/)

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のコミュニケーション窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
