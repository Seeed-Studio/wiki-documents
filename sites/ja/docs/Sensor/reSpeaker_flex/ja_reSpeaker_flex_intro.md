---
description: reSpeaker Flex は XMOS XVF3800 を搭載した高性能なモジュール式音声システムです。交換可能な円形および直線型の4マイクアレイにより、360°全方向または指向性のある正確な音声収録が可能で、ロボットやスマートデバイスに最適です。
title: reSpeaker Flex 入門ガイド
keywords:
  - reSpeaker flex
  - xvf3800
image: https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Circular-4withXIAOESP32S3.jpg
slug: /respeaker_flex_introduction
sku: 100005504,100099135,100070894,100026178
last_update:
  date: 03/26/2026
  author: Kasun Thushara
createdAt: '2026-03-26'
updatedAt: '2026-11-03'
url: https://wiki.seeedstudio.com/ja/respeaker_flex_introduction/
---
# reSpeaker Flex 入門ガイド

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/flex-banner.jpg" alt="pir" width={800} height="auto" /></p>

reSpeaker Flex は、XMOS XVF3800 プロセッサを中心に構成された、ロボットやインテリジェントな対話端末向けの分離型モジュール式音声処理システムです。従来の一体型マイクアレイとは異なり、Flex ではコア処理ボードとマイクアレイボードが分離され、柔軟な FPC リボンケーブルで接続されています。これにより、処理回路を別の場所に配置しながら、製品筐体内の任意の位置にアレイを組み込めます。
このシステムは、交換可能な2種類のマイクアレイ構成に対応しています。360°全方向の音声を収録する**円形4マイクアレイ**と、背面からの音を抑制しながら前方の音を指向性を持って収録する**直線型4マイクアレイ**です。どちらのボードも標準化された24ピン FPC インターフェースを介して同じコアボードに接続でき、システムは USB（UAC 2.0 プラグアンドプレイ）または組み込み用途向けの I2S モードで動作します。オプションの XIAO ESP32S3 モジュールをコアボードにはんだ付けすることで、無線接続と制御機能を追加できます。

### 円形マイクシリーズ

<table align="center">
  <tr>
    <th>reSpeaker Flex XVF3800 Circular </th>
    <th>reSpeaker Flex XVF3800 Circular（XIAO ESP32S3 搭載）</th>

  </tr>
  <tr>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Circular-4.jpg" style={{width:500, height:'auto'}}/></div></td>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Circular-4withXIAOESP32S3.jpg" style={{width:500, height:'auto'}}/></div></td>

  </tr>
  <tr>
    <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
      <a class="get_one_now_item" href="https://www.seeedstudio.com/reSpeaker-Flex-XVF3800-Circular-4-p-6737.html" target="_blank">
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

### 直線型マイクシリーズ

<table align="center">
  <tr>
    <th>reSpeaker Flex XVF3800 Linear</th>
    <th>reSpeaker Flex XVF3800 Linear（XIAO ESP32S3 搭載）</th>

  </tr>
  <tr>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Linear-4.jpg" style={{width:500, height:'auto'}}/></div></td>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Linear-4withXIAOESP32S3.jpg" style={{width:500, height:'auto'}}/></div></td>

  </tr>
  <tr>
    <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
      <a class="get_one_now_item" href="https://www.seeedstudio.com/reSpeaker-Flex-XVF3800-Linear-4-p-6738.html" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
      </a>
    </div></td>
    <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
      <a class="get_one_now_item" href="https://www.seeedstudio.com/reSpeaker-Flex-XVF3800-Linear-4-with-XIAO-ESP32S3-p-6736.html" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
      </a>
    </div></td>
        <td><div class="get_one_now_container" style={{textAlign: 'center'}}>

    </div></td>
  </tr>
</table>

## 特長

- **分離型モジュール設計**：コアボードとマイクアレイボードは物理的に分離され、FPC リボンケーブルで接続されているため、製品筐体内に柔軟に配置できます

- **選べるマイク構成**：同じコアボードを使用して、円形4マイクアレイ（360°集音、間隔44mm）と直線型4マイクアレイ（前方180°の指向性、間隔33mm）を交換できます

- **XMOS XVF3800 音声処理**：AEC、AGC、DoA、マルチチャネルビームフォーミング、VAD、ノイズ抑制、残響除去を一通り搭載

- **2種類の動作モード**：PC や SBC とのプラグアンドプレイに対応する USB UAC 2.0 と、組み込み機器に直接統合できる I2S モード

- **2種類の USB 接続**：USB-C ポートとロック付き PH2.0 ポートの両方が UAC 2.0 音声と DFU ファームウェアアップグレードに対応

- **XIAO ESP32S3 対応（オプション）**：はんだ付けするモジュールで Wi-Fi/Bluetooth を追加でき、I2S および I2C バスが XVF3800 に直接接続され、無線制御と音声転送が可能

- **柔軟なファームウェア**：2種類の USB ファームウェア（2チャネルと6チャネル）、I2S ファームウェア、dfu-util による DFU アップグレード、電源再投入後も保持される設定に対応

- **Python SDK**：Python を使用して録音形式、音量、アルゴリズムのパラメータ、チャネルルーティングを調整可能

- **オンボードスピーカーアンプ**：JST コネクタを介して10W・4Ωのスピーカーを駆動でき、3.5mm AUX ヘッドホン出力も搭載

:::note
3.5mm オーディオジャックとスピーカーを同時に接続した場合、音声は3.5mm オーディオジャックからのみ出力されます
:::

## 主な構成部品

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/main_noxiao.jpg" alt="pir" width={800} height="auto" /></p>

### コアボード

| 構成部品 / 機能 | 説明 |
|--------------------|------------|
| **メイン音声プロセッサ** | XMOS XVF3800（ファームウェア v3.2.1）。AEC、ビームフォーミング、DoA、ノイズ抑制を含むすべての音声 DSP を処理 |
| **オーディオコーデック** | TLV320AIC3104。音声変換と DAC 出力を処理 |
| **アンプ** |TPA3139D2  、D級アンプ |
| **FPC マイクアレイインターフェース** | ロックラッチ付き24ピン FPC コネクタ。2本の GPIO ラインを備え、最大8マイクのアレイに対応 |
| **USB-C ポート** | UAC 2.0 音声、DFU ファームウェアアップグレード、電源供給 |
| **PH2.0 ポート** | ロックラッチ付きコネクタ。USB-C ポートと同じ UAC 2.0 音声および DFU に対応 |
| **3.5 mm AUX ジャック** | オンボード DAC から駆動される側面向きのヘッドホン出力 |
| **スピーカー用 JST コネクタ** | 4Ωで最大10Wのスピーカーを駆動する垂直実装コネクタ。スピーカーを直接配線するためのはんだパッドも用意 |
| **外部電源端子** | システム全体に12Vを供給し、10Wのスピーカー負荷に対応（P1 優先） |
| **RST ボタン** | XVF3800 のハードウェアリセット |
| **SafeMode（起動）ボタン** | 電源投入時に押し続けると、ファームウェア復旧用のセーフモードに入ります |
| **PWR LED** | 緑色の電源投入インジケータ |
| **デバッグパッド** | XMOS XTAG4 用の予備パッド（工場出荷時は未はんだ付け） |
| **XMOS 3800 IO ヘッダー** | I2C、I2S、5V/GND、スピーカーピン、および残りの XVF3800 IO 用に引き出されたピンヘッダー／パッド |
| **取り付け穴** | M3 取り付け穴 × 4 |
| **XIAO ESP32S3** | ホストデバイスとして使用する場合、XIAO ESP32S3 のはんだ付けに対応 |
| **XIAO ESP32S3 GPIO** | 残りの GPIO を IO および周辺機器の拡張に使用可能 |

### 円形アレイボード

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/flex_doa.jpg" alt="pir" width={800} height="auto" /></p>

| 構成部品 / 機能 | 説明 |
|--------------------|------------|
| **マイク** | 44 mm 間隔で円形に配置された4個の PDM MEMS マイク |
| **集音パターン** | 360°全方向の音声収録 |
| **インターフェース** | コアボードに接続する FPC コネクタ |
| **取り付け** | 筐体やケースに固定するための M3 取り付け穴 × 3 |

### 直線型アレイボード

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/flex_linear.jpg" alt="pir" width={800} height="auto" /></p>

| 構成部品 / 機能 | 説明 |
|--------------------|------------|
| **マイク** | 33 mm 間隔で直線状に配置された4個の PDM MEMS マイク |
| **インターフェース** | FPC コネクタ。ケーブルは側面または背面から引き回し可能 |
| **取り付け** | M3 取り付け穴 × 2 |




### XIAO ESP32S3 対応

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/xiao_esp32s3.png" alt="pir" width={700} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/header_pinout.jpg" alt="pir" width={800} height="auto" /></p>

reSpeaker Flex コアボードには、Seeed Studio XIAO ESP32S3 モジュールをはんだ付けするための専用フットプリントがあり、XVF3800 の音声処理に加えて Wi-Fi と Bluetooth による接続が可能です。XIAO を含む SKU（-C4-1 および -L4-1）にはこのモジュールが実装済みで、基本 SKU（-C4-0 および -L4-0）ではフットプリントは未実装です。
XIAO を取り付けると、XIAO と XVF3800 の間に次の接続が確立されます：

- **I2S バス** — BCLK、MCLK、LRCLK を共有するデュアルバス（再生と録音）により、双方向の音声ストリーミングに対応
- **I2C バス** — XIAO から XVF3800 の設定パラメータを読み書きするために使用
- **RST ライン** — XIAO は専用 IO ピンを介して XVF3800 のハードウェアリセットを実行可能
- **残りの XIAO IO** — ユーザーによる拡張用に、ラベル付きのピンヘッダー／パッドに引き出されています

### ピンヘッダー

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/pinheader_2.jpg" alt="pir" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/pinheader_1.png" alt="pir" width={600} height="auto" /></p>

### 24ピン FPC ケーブル

FPC マイクアレイインターフェースは、ロックラッチ付きの24ピン、0.5mm ピッチのコネクタです。付属の20cm FPC リボンケーブルは、このコネクタに合うように設計されています。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/24_fpc_cable.png" alt="pir" width={600} height="auto" /></p>

| ピン | 信号名 | 種別 | 機能の説明 | 備考 |
|-----|------------|------|----------------------|-------|
| 1 | MIC_VDD | 電源 | マイク電源 | 3.3V 電源 |
| 2 | MIC_VDD | 電源 | マイク電源 | 電源の安定性を高めるための2本目のピン |
| 3 | GND | GND | 電源リターングラウンド | 電源 GND |
| 4 | MIC_CLK | 出力 | グローバルクロック信号 | 主要信号、2～4 MHz |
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

### ハードウェアの準備

- USB Type-C ケーブル
- ホストコンピューターまたは Raspberry Pi

### ソフトウェアの準備

### 開封後の使用方法

:::note
最適な集音性能と音声アルゴリズムの正常な動作を確保するため、デバイス背面のマイクポート（マイク入力口／集音孔）を音源に向けてください。マイクポートは Seeed Studio のロゴが印刷されている側にあります。 
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/array_mic_inlet.jpg" alt="pir" width={800} height="auto" /></p>
:::

#### リセット

リセット（RST）ボタンを押すと、reSpeaker Flex がハードウェアリセットされます。電源を入れ直した場合と同様に、チップが再起動し、システムが最初から初期化されます。

#### スピーカーの接続

reSpeaker Flex には2つの音声出力インターフェースがあります：

- **JST スピーカーコネクター：** パッシブスピーカーを接続します。
- **3.5mm 音声出力：** ヘッドホンまたはアクティブスピーカーを接続します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/speaker-connection .jpg" alt="pir" width={600} height="auto" /></p>

:::note

**音響エコーキャンセレーション（AEC）の使用方法**

AEC を使用するには、スピーカーを基板上の JST スピーカーコネクターまたは 3.5mm 音声出力に接続することをお勧めします。使用するファームウェアに応じて、USB または I2S 経由で再生音声を reSpeaker Flex に送信してください。

この構成では、reSpeaker Flex が再生音声を AEC の参照信号として使用し、マイクが拾う音響エコーを低減します。**追加の参照信号接続は不要です。**

:::

#### FPC の接続

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/fpc-cable-orientation.png" alt="pir" width={600} height="auto" /></p>

FPC ケーブルを接続する前に、接点側と補強板側を確認してください。ケーブルをマイクコネクターに挿入する際は、露出した接点がコネクター内部の金属接点に向き、補強板側が外側を向くようにしてください。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/fpc-cable-connection.png" alt="pir" width={600} height="auto" /></p>

FPC ケーブルを接続するには、まず電源を切り離します。マイクコネクターのロックタブを静かに持ち上げ、ケーブルを正しい向きで挿入し、奥までしっかり差し込まれていることを確認してからタブを閉じます。

FPC ケーブルを取り外すには、まず電源を切り離します。マイクコネクターのロックタブを静かに持ち上げます。タブが完全に開いたら、過度な力を加えずにケーブルをまっすぐ慎重に引き抜きます。

:::note

FPC ケーブルやコネクターの損傷を防ぐため、以下の注意事項を守ってください：
- **過度に曲げない**：特にコネクター付近では、FPC ケーブルを急角度に曲げたり、繰り返し折り曲げたり、強く引っ張ったりしないでください。
- **ロックタブを慎重に扱う**：ケーブルを挿入または取り外す前に、必ずロックタブを開いてください。タブが閉じた状態でケーブルを無理に抜き差ししないでください。

:::

#### セーフモード

**セーフモード**は **reSpeaker Flex** の特別な復旧モードで、**USB DFU** または **ESP32** などのデバイス向けの I2C を介してファームウェアを書き込むことができます。

以前に **I2S ファームウェア**を書き込み、**USB ファームウェア**に戻したい場合は、**セーフモード**に入り、**USB DFU** を使用して USB ファームウェアを再書き込みできます。

:::note

- USB ファームウェア
  - USB DFU のみに対応しています。
  - USB 接続を介してデバイスを更新できます。
  - I2C DFU には対応していません。
- I2S ファームウェア
  - I2C DFU に対応しています。
  - I2C インターフェースを介してファームウェアを更新できます。
  - USB DFU には対応していません。
- セーフモードファームウェア
  - ファクトリーパーティションに保存されています。
  - USB DFU と I2C DFU の両方に対応しています。
  - 最も柔軟に使用できる復旧用ファームウェアです。

:::

**次のような場合にセーフモードを使用します**

- ファームウェアが**正常に動作しない**場合（たとえば、**USB が検出されない**場合）。
- **新しいファームウェアを再書き込み**する必要があるものの、現在のファームウェアが**応答しない**場合。
- **誤ったファームウェアを書き込んでしまい**、デバイスを復旧したい場合。

 **セーフモードへの入り方**

- デバイスの**電源を完全に切ります**。
- **Boot ボタンを長押しします**。
- **Boot ボタンを押したまま、電源を再接続します。**
DFU util コマンドラインツールを使用して DFU パーティションを確認します。詳細は以下の**DFU Util のインストール**セクションを参照してください。

### ファームウェアの更新

公式 GitHub リポジトリでは3種類のファームウェアを提供しています。用途に応じて適切なファームウェアを選択し、書き込むことができます。詳細とダウンロードについては、GitHub の[リンク](https://github.com/respeaker/reSpeaker_Flex)を参照してください。

:::note
リポジトリ全体をダウンロードする必要があります。
:::

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
<TabItem value="USB" label="USB">

USB ファームウェアは、USB ハードウェアインターフェースを介して通信する際に、**Windows、Linux、macOS** などのホスト OS で使用するように設計されています。
ファームウェアファイルはこのリンクから確認できます。

| ファームウェア                         | チャンネル数 | 備考                                                   |
|----------------------------------|----------|---------------------------------------------------------|
| respeaker_flex_ua-io16-6ch-cir.bin | 6チャンネル | 16 kHz、円形マイクアレイを使用した6チャンネル             |
| respeaker_flex_ua-io16-6ch-lin.bin | 6チャンネル | 16 kHz、直線型マイクアレイを使用した6チャンネル               |
| respeaker_flex_ua-io16-cir.bin     | 2チャンネル | 16 kHz、円形マイクアレイを使用した2チャンネル出力          |
| respeaker_flex_ua-io16-lin.bin     | 2チャンネル | 16 kHz、直線型マイクアレイを使用した2チャンネル出力            |
| respeaker_flex_ua-io48-cir.bin     | 2チャンネル | 48 kHz、円形マイクアレイを使用した2チャンネル出力          |
| respeaker_flex_ua-io48-lin.bin     | 2チャンネル | 48 kHz、直線型マイクアレイを使用した2チャンネル出力            |

USB ケーブルで reSpeaker Flex を PC に接続します。XMOS のファームウェアを書き込むには、XMOS USB-C ポート（RST ボタンの近く）を使用する必要があります。

</TabItem>

 <TabItem value="I2S" label="I2S">

I2S ファームウェアは、デバイスを XIAO ESP32S3 などのマイクロコントローラーホストに接続して使用することを想定しています。この構成では、音声データは I2S プロトコルを使用して送信されます。ファームウェアファイル **respeaker_xvf3800_i2s_dfu_firmware_v1.0.x.bin** はここから入手できます。このファームウェアは、サンプリングレート 16 kHz、ビット深度 32 ビットの2チャンネル音声に対応しています。

| ファームウェア                                      | チャンネル数 | 備考                                                     |
|-----------------------------------------------|----------|-----------------------------------------------------------|
| respeaker_flex_inthost-lr16-cir-i2c.bin      | 2チャンネル | 16 kHz、ステレオ出力、円形マイクアレイ   |
| respeaker_flex_inthost-lr16-lin-i2c.bin      | 2チャンネル | 16 kHz、ステレオ出力、直線型マイクアレイ|
| respeaker_flex_inthost-lr48-cir-i2c.bin      | 2チャンネル | 48 kHz、ステレオ出力、円形マイクアレイ|
| respeaker_flex_inthost-lr48-lin-i2c.bin      | 2チャンネル | 48 kHz、ステレオ出力、直線型マイクアレイ|

USB ケーブルで reSpeaker Flex を PC に接続します。XMOS のファームウェアを書き込むには、XMOS USB-C ポート（RST ボタンの近く）を使用する必要があります。

</TabItem>
</Tabs>

### DFU Util のインストール

`dfu-util` は、USB 経由でデバイスのファームウェアを更新するためのコマンドラインツールです。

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

- reSpeaker Flex を接続し、デバイスが検出されることを確認します：

```bash
dfu-util -l
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/image2.png" alt="pir" width={600} height="auto"/></p>

> 次のエラーが表示された場合：  
> `Cannot open DFU device 2886:001a ... (LIBUSB_ERROR_NOT_SUPPORTED)`  
> 以下のドライバーのインストール手順に進んでください。

- [Zadig](https://zadig.akeo.ie/) をインストールします  
  - Zadig を開き、`Options > List All Devices` を選択します  
  - `reSpeaker XVF3800 Flex` を選択します  
  - **WinUSB** ドライバーをインストールします  
  - デバイスの電源を入れ直します  
  - `dfu-util -l` を再度実行し、検出されたことを確認します。

</TabItem>

 <TabItem value="macos" label="macOS">

- Homebrew で dfu-util をインストールします：

```bash
brew install dfu-util
```

- デバイスが検出されているか確認します：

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

- XVF3800 を接続し、検出されているか確認します：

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

### ファームウェアの書き込み

GitHub の reSpeaker Flex XVF 3800 からファームウェアリポジトリ全体をダウンロードします

- 次のコマンドを実行してファームウェアを書き込みます

  - dfu-util -R -e -a 1 -D /path/to/dfu_firmware.bin

- Linux では sudo を付けて実行します

  - sudo dfu-util -R -e -a 1 -D /path/to/dfu_firmware.bin

## USB ファームウェアでの録音と再生

<Tabs>
<TabItem value="windows" label="Windows">

### Audacity の設定（Windows）

1. **Audacity** を開きます
2. **Audio Setup > Audio Settings** に移動します

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/audacity_setting.png" alt="pir" width={600} height="auto" /></p>

3. 次のように設定します：
   - **Host**：`Windows WASAPI`
   - **Recording Device**：`reSpeaker XVF3800 Flex`
   - **Channels**：`2 (Stereo)`
   - **Sample Rate**：`16000 Hz`（**Project** と **Default Sample Rate** の両方）
   - **Sample Format**：`16-bit`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/audacity_setting_2.png" alt="pir" width={600} height="auto" /></p>

1. **OK** をクリックします
2. 準備完了です。録音を開始しましょう！

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/windw3.png" alt="pir" width={600} height="auto"/></p>

</TabItem>

<TabItem value="macos" label="macOS">

### Audacity の設定（macOS）

1. **Audacity** を開きます
2. **Audio Setup** に移動し、**Recording Device** に **reSpeaker 3800 Flex** を選択します

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac1.png" alt="pir" width={600} height="auto"/></p>
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac2.png" alt="pir" width={600} height="auto"/></p>

3. **Audio Setting** に移動し、次のように設定します：

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac3.png" alt="pir" width={600} height="auto"/></p>

- **Recording Device**：`reSpeaker 3800 Flex`
- **Channels**：`2 (Stereo)`
- **Sample Rate**：`16000 Hz`（**Project** と **Default Sample Rate** の両方）
- **Sample Format**：`16-bit`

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

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/arecord.png" alt="pir" width={600} height="auto"/></p>

 この場合、**カード番号は 3 です**

---

2. **音声を録音します（5 秒間）**：

```bash
arecord -D plughw:3,0 -c 2 -r 16000 -f S16_LE -d 5 output.wav
```

 `3` を実際のサウンドカード番号に置き換えます

---

3. **ALSA で reSpeaker XVF3800 の音量を調整します**

```bash
alsamixer
```

alsamixer で左右の矢印キーを使って目的のサウンドデバイスに移動します。上矢印キーを使って音量を上げます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/alsa.png" alt="pir" width={600} height="auto"/></p>

4. **再生**：

```bash
aplay -D plughw:3,0 output.wav
```

### Raspberry Pi での録音（Audacity）

1. **Pi-Apps をインストールします（未インストールの場合）**

Raspberry Pi でターミナルを開きます。次のコマンドを実行して Pi-Apps をインストールします

```bash
wget -qO- https://raw.githubusercontent.com/Botspot/pi-apps/master/install | bash
```

インストールが完了するまで待ちます。メニューに新しい Pi-Apps アイコンが表示されます。

2. **Pi-Apps 経由で Audacity をインストールします**

3. **音声入力と出力を設定します**

- ツールバーの "Audio Setup" をクリックします。
- ドロップダウンメニューから "Audio Settings" を選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/raspberry-audiopy-1.PNG" alt="pir" width={600} height="auto"/></p>

- Audio Settings ウィンドウで：
  - 適切な Recording Device を選択します（例：reSpeaker XVF3800 Flex）。
  - 適切な Playback Device を選択します（例：reSpeaker XVF3800 Flex）。
  - Raspberry Pi での互換性を最大限に高めるため、Host が ALSA に設定されていることを確認します。
- OK をクリックして設定を適用します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/raspberry-audiopy.PNG" alt="pir" width={600} height="auto"/></p>

4. **音声を録音して再生します**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/raspberry-audiopy-3.PNG" alt="pir" width={600} height="auto"/></p>

</TabItem>
</Tabs>

## パラメーターの調整方法

調整機能を使用すると、内蔵オーディオアルゴリズムのパラメーターを設定し、XMOS チップと直接通信できます。

パラメーターの設定とデバイスとのやり取りのために、専用の Python 制御インターフェースが用意されています。


[**Python 制御ディレクトリ**](https://github.com/respeaker/reSpeaker_Flex/tree/main/python_control)

提供されている Python スクリプトを使用すると、次の操作ができます：

* 内蔵オーディオアルゴリズムのパラメーターを設定する
* DoA（到来方向）データを取得する
* VAD（音声活動検出）データを取得する
* オンボード LED を制御する
* 音声処理パイプラインを制御する
* XMOS デバイスと直接通信する

**システム要件**

Python 制御インターフェースを使用するには、次の依存関係が必要です：

* Python 3.6 以降
* `pyusb` Python ライブラリ
* `libusb` システムライブラリ


### インストールと依存関係

次のコマンドで必要な Python の依存ライブラリをインストールします：

```bash
pip install pyusb
```

オペレーティングシステムによっては、`libusb` パッケージを別途インストールする必要がある場合もあります。

---

### 使用方法

**基本構文**

```bash
python xvf_host.py [options] command [value(s)...]
```

---

**コマンドオプション**

| オプション         | 説明                                           |
| -------------- | ----------------------------------------------------- |
| `-l`, `--list` | サポートされているすべてのコマンドを詳細情報とともに一覧表示します |
| `--vid`        | USB ベンダー ID を設定します（デフォルト：`0x2886`）                 |
| `--pid`        | USB 製品 ID を設定します（デフォルト：`0x001A`）                |
| `--values`     | 書き込みコマンドの値を指定します（任意）          |

---

### 使用例

**1. 使用可能なすべてのコマンドを一覧表示する**

```bash
python xvf_host.py --list
```

サポートされているすべてのコマンドとその説明を表示します。

---

**2. ファームウェアのバージョン情報を読み取る**

```bash
python xvf_host.py VERSION
```

デバイスから現在のファームウェアのバージョン情報を読み取り、表示します。

---

**3. DOA（到来方向）の値を読み取る**

```bash
python xvf_host.py DOA_VALUE
```

マイクアレイが検出した現在の到来方向（DOA）の値を取得します。

## トラブルシューティング

### スピーカー出力の再生音が小さすぎる場合

Linux で **reSpeaker Flex** のスピーカー出力音量が小さすぎる場合は、XVF3800 サウンドカードの **ALSA ミキサーレベル**を調整する必要がある場合があります。以下の手順に従って出力音量を上げてください。

**ステップ 1：ALSA ミキサーを開く**

1. ターミナルを開きます。
2. 次のコマンドを入力し、**Enter** を押します：

   ```bash
   alsamixer
   ```

**ステップ 2：XVF3800 Flex サウンドカードを選択する**

1. **F6** を押してサウンドカード選択メニューを開きます。
2. **上下の矢印キー**を使って **XVF3800 Flex** サウンドカードを選択します。
3. **Enter** を押して選択を確定します。

**ステップ 3：PCM-1 の音量を調整する**

1. **左右の矢印キー**を使って **PCM-1** に移動します。
2. **上矢印キー**を使って音量レベルを **100%** まで上げます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/alexa.png" alt="pir" width={600} height="auto"/></p>

**ステップ 4：ALSA の設定を保存する**

1. **ESC** を押して `alsamixer` を終了します。
2. reSpeaker Flex を取り外す前に、次のコマンドを実行して設定を保存します：

```bash
   sudo alsactl store
   ```

**ステップ 5：追加オプション（PulseAudio を使用）**

ALSA のレベルを調整しても音がはっきり聞こえない場合は、**PulseAudio Volume Control** をインストールして、より詳細な音量調整をお試しください：

```bash
sudo apt install pavucontrol -y
```

その後、**pavucontrol** を開き、必要に応じて出力音量を 100% 以上に上げることができます。

### ファームウェアの書き込み後、Windows でサウンドデバイスとして使用できない場合

スタートメニューを開き、Device manager と入力します。該当する reSpeaker Flex デバイスを見つけて右クリックし、Uninstall devices を選択します。その後、デバイスを再起動すると（USB を抜き差しすると）、Windows が適切なサウンドカードドライバーを再インストールします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker_xvf_3800_dfu.png" alt="pir" width={600} height="auto"/></p>

### reSpeaker Flex を USB で PC に接続したまま、12V で給電できますか？

はい。reSpeaker Flex は、12V DC 電源入力と USB-C による PC 接続の同時使用に対応しています。12V 入力でデバイスに給電し、USB-C は USB オーディオ（UAC）と制御インターフェースを提供します。

12V 入力端子に 12V/2A 電源を接続し、USB-C ケーブルで PC に接続して、この構成をテストしました。reSpeaker Flex に接続したモノラル密閉型スピーカー（4Ω、5W）で音楽を再生できました。

### 端子から 12V を供給し、USB をデータ専用（UAC + 制御）で使用する場合でも、列挙には USB VBUS（5V）が必要ですか？

 いいえ。reSpeaker Flex に 12V 入力端子から給電する場合、列挙に USB VBUS（5V）は必要ありません。デバイスに 12V で給電しながら、UAC オーディオと制御のために USB で PC に接続できます。

## リソース

- [reSpeaker Flex XVF3800 円形 2D ファイル](https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeaker_xvf3800_flex_circular_2d.dxf)
- [reSpeaker Flex XVF3800 直線型 2D ファイル](https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeaker_xvf3800_flex_linear_2d.dxf)
- [reSpeaker Flex XVF3800 コアボード 2D ファイル](https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeaker_xvf3800_flex_Separate_2d.dxf)
- [reSpeaker Flex XVF3800 円形 3D ファイル](https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeaker_xvf3800_flex_circular_260210.step)
- [reSpeaker Flex XVF3800 直線型 3D ファイル](https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeaker_xvf3800_flex_linear.step)
- [reSpeaker Flex XVF3800 コアボード 3D ファイル](https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeaker_xvf3800_flex_Separate.step)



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
