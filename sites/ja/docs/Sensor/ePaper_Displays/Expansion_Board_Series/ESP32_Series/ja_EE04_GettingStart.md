---
description: "XIAO ESP32-S3 Plus を搭載した XIAO ePaper Display Board EE04 は、24ピンと50ピンの両方の FPC ePaper パネルに対応し、リチウムポリマー電池の充電機能と3つのユーザーボタンを備えています。"
title: EE04 入門ガイド
keywords:
  - 電子ペーパー
image: https://files.seeedstudio.com/wiki/Epaper/EE04/EE04_2.webp
slug: /epaper_ee04
sidebar_position: 3
sku: 104990861,100075670,100064541,E25102101
type: gettingstarted
last_update:
  date: 12/30/2026
  author: Nemo
createdAt: '2025-09-25'
updatedAt: '2026-12-30'
url: https://wiki.seeedstudio.com/ja/epaper_ee04/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Steppers from '@site/src/components/utils/Stepper';

# XIAO ePaper Display Board - EE04 入門ガイド

<div class="table-center">
<table align="center">
    <tr>
        <th>XIAO ePaper Display Board EE04</th>
    </tr>
    <tr>
    <td><div align="center"><img width ={300} src="https://files.seeedstudio.com/wiki/Epaper/EE04/EE04_2.jpg" alt="XIAO ePaper Display Board EE04"/></div>
    <div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-ePaper-Display-Board-EE04-p-6560.html" target="_blank">
                <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
        </a>
    </div></td>
    </tr>
 </table>
</div>

## はじめに

**XIAO ESP32-S3** Plus を搭載したディスプレイボード EE04 は、**24ピン**と**50ピン**の両方の電子ペーパーディスプレイに対応しています。電源スイッチ付きの JST 2.0 mm バッテリーコネクタと充電 IC を内蔵し、リセットボタン1つとユーザーボタン3つを備えています。デジタルサイネージ、電子ラベル、携帯型情報ボードなど、低消費電力の電子ペーパープロジェクトに適しています。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/EE04_1.jpg" alt="XIAO ePaper Display Board EE04 with 24-pin and 50-pin ePaper connectors" style={{width:800, height:'auto'}}/></div>

### 特長

- **XIAO ESP32-S3 Plus を搭載：** 対応する電子ペーパーディスプレイを接続すれば、すぐに動作します。
- **多様なディスプレイに対応：** 幅広い電子ペーパー画面に対応し、24ピンと50ピンの両インターフェースをジャンパーキャップで簡単に切り替えられます。
- **スイッチ付き BAT コネクタ：** バッテリーを簡単に接続でき、スイッチを内蔵しているため、効率的な電源管理と省電力化が可能です。
- **使いやすいボタン：** リセットボタン1つとユーザーがプログラム可能なボタン3つを備え、プロジェクトの開発を加速し、機能を柔軟にカスタマイズできます。
- **低消費電力設計**：バッテリー駆動の電子ペーパー用途に適しており、デフォルト設定では満充電で通常3か月間動作します。

### XIAO ePaper Display Board EE04 の仕様

<div class="table-center">

| 項目 | 説明 |
|-----------|-------------|
| プロセッサ | XIAO ESP32-S3 Plus |
| 電子ペーパーコネクタ | FPC 24ピン 0.5mm<br />FPC 50ピン 0.5mm |
| バッテリーコネクタ | JST 2.0mm |
| スイッチ | バッテリー電源オン／オフ |
| 電源 | - 3.7V リチウム電池<br />- USB Type-C |
| ボタン | - リセットボタン1個<br />- ユーザーボタン3個 |

</div>

### EE04 向け電子ペーパーボード選択ガイド

<div class="table-center">

| 製品 | ePaper Display Board EE04 | [ePaper Breakout](https://wiki.seeedstudio.com/ja/XIAO-eInk-Expansion-Board/) | [ePaper Driver Board](https://wiki.seeedstudio.com/ja/xiao_eink_expansion_board_v2/) |
|---------|---------------------------|---------------|-----------------|
| プロセッサ | XIAO ESP32-S3 Plus | XIAO シリーズ | XIAO シリーズ |
| 対応電子ペーパーディスプレイ | 24ピン電子ペーパー<br />50ピン電子ペーパー | 24ピン電子ペーパー | 24ピン電子ペーパー |
| 電子ペーパーコネクタ | FPC 24ピン、0.5mm<br />FPC 50ピン、0.5mm | FPC 24ピン 0.5mm | FPC 24ピン 0.5mm |
| バッテリーコネクタ | JST 2.0mm | / | JST 2.0mm |
| スイッチ | バッテリー電源オン／オフ | / | バッテリー電源オン／オフ |
| ボタン | リセットボタン1個<br />ユーザーボタン3個 | / | / |
| 拡張 IO ポート | / | 他のコントローラを接続 | 追加のセンサーを接続 |

</div>

### 用途

- **スマートホームダッシュボード**：天気情報、カレンダーの予定、各種スマートホームデバイスからの通知など、リアルタイムの情報を表示します。
- **エネルギー監視**：スマートメーターのエネルギー消費データを表示し、家庭のエネルギー使用量をより効率的に把握・管理できます。
- **セキュリティ警告**：動体検知やドア・窓センサーの作動など、セキュリティイベントに関する警告や通知を表示します。
- **スマートサーモスタットディスプレイ**：温度や湿度のほか、スマートサーモスタットの制御設定を表示します。
- **デジタルフォトフレーム**：スマートホームネットワークから画像を表示できる、WiFi 対応のデジタルフォトフレームを作成します。

## ハードウェアに関する注意事項

:::danger XIAO ePaper Display Board EE04 のファームウェア書き込みや配線の前にお読みください
1. **ロジックレベルとパネル電源**：XIAO ESP32-S3 Plus の GPIO は 3.3 V ロジックです。パネルの 3.3 V 電源ラインは `PWR_EN`（**GPIO43**、アクティブハイ、100K プルダウン）で切り替えられます。Seeed_GFX2 は `display.begin()` で GPIO43 をハイにします。生の SPI を使用するスケッチでは、パネルと通信する前に GPIO43 を自分でハイに設定する必要があります。
2. **必須の Arduino ボードオプション**：**Tools > Board > XIAO ESP32S3 Plus** と **Tools > PSRAM > OPI PSRAM**（FQBN オプション `PSRAM=opi`）を選択してください。OPI PSRAM なしでビルドすると、画面に何も表示されません。
3. **ユーザーボタン**：KEY0 = GPIO2、KEY1 = GPIO3、KEY2 = GPIO5。すべてアクティブローで、外付けの 10K プルアップ抵抗と 100 nF のチャタリング防止用コンデンサを備えています。`INPUT_PULLUP` として設定し、パネルの更新中はボタン押下をキューに入れてください。
4. **バッテリー ADC**：`ADC_EN`（**A5 / GPIO6**）がハイの間のみ `A0`（**GPIO1**）を読み取ってください。GPIO6 は TPS22916 ロードスイッチを駆動し、10K/10K の分圧回路（比率 2.0）に接続します。12ビット ADC では `(adcValue / 4095.0) * 3.3 * 2.0` を使用してください。
5. **ジャンパーキャップ**：パネルコネクタ（24ピンまたは50ピン）に対応する側にジャンパーを取り付けてください。設定を誤ると、画面に何も表示されなかったり、パネルが損傷したりするおそれがあります。
6. **オンボード SPI1 バスの予約**：オンボード SPI フラッシュ U5（ZB25VQ32DSJG）とフォントチップ U6（GT30L32S4W）は、GPIO11（`SPI1_CLK`）、GPIO12（`SPI1_MISO`）、GPIO13（`SPI1_MOSI`）、GPIO39（`SPI1_CS0`、フォントチップ）、GPIO40（`SPI1_CS1`、フラッシュ）の SPI1 バスを共有しています。これらのピンを他の用途に使用しないでください。GPIO40/GPIO41 を I2C に割り当てないでください。回路図（V1.2 および V1.4）では、SY6974B の制御ピン（SY_SCL/SY_SDA/SY_INT）は XIAO のどの GPIO にも接続されていません。
7. **カラー表示の更新時間**：7.3インチ Spectra 6 パネルの更新には1回あたり約30～40秒かかります（実測約36.5秒）。これは正常であり、フリーズではありません。
:::

```text title="AI Prompt: Board context for XIAO ePaper Display Board EE04"
You are helping me develop firmware for Seeed Studio XIAO ePaper Display Board EE04.
Key hardware facts:
- MCU / FQBN: XIAO ESP32-S3 Plus; esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi
- Logic level: 3.3 V; panel power enable GPIO43 (PWR_EN) is active high
- Battery ADC: drive GPIO6 (ADC_EN) HIGH, read GPIO1 (A0); formula (adcValue / 4095.0) * 3.3 * 2.0
- User buttons KEY0/KEY1/KEY2 = GPIO2/GPIO3/GPIO5, active low (INPUT_PULLUP)
- Jumper cap must match the 24-pin or 50-pin panel; required library: Seeed_GFX2 1.0.0
Reference doc: https://wiki.seeedstudio.com/epaper_ee04.md
Follow these constraints in all wiring advice and code.
Compile with arduino-cli before giving me the final code.
```

## ハードウェア概要

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/hardwareoview.png" alt="XIAO ePaper Display Board EE04 hardware overview and pinout" style={{width:900, height:'auto'}}/></div>

<div class="table-center">

| ピンラベル | GPIO | 機能 | 備考 |
| :--- | :--- | :--- | :--- |
| A0 / D0 | GPIO1 | バッテリー ADC（BAT_ADC） | ADC_EN（GPIO6）がハイの間のみ読み取り可能。分圧抵抗 10K/10K、比率 2.0 |
| D1 / A1 | GPIO2 | ユーザーボタン KEY0 | アクティブロー、10K プルアップ |
| D2 / A2 | GPIO3 | ユーザーボタン KEY1 | アクティブロー、10K プルアップ |
| D3 | GPIO4 | パネルビジー（EDP_BUSY） | パネルのビジー信号 |
| D4 / A4 | GPIO5 | ユーザーボタン KEY2 | アクティブロー、10K プルアップ |
| D5 / A5 | GPIO6 | バッテリー ADC 有効化（ADC_EN） | アクティブハイ。U17 TPS22916 ロードスイッチを駆動 |
| D6 | GPIO43 | パネル電源有効化（PWR_EN） | アクティブハイ、100K プルダウン。パネルの 3.3 V 電源ラインを駆動 |
| D7 | GPIO44 | パネル SPI チップセレクト（SPI0_CS） | |
| D8 | GPIO7 | パネル SPI クロック（SPI0_CLK） | |
| D9 | GPIO8 | パネルには未接続 | EE04 に MISO なし |
| D10 | GPIO9 | パネル SPI データ出力（SPI0_MOSI） | |
| D11 | GPIO38 | パネルリセット（EDP_RES） | |
| D12 | GPIO39 | オンボードフォントチップセレクト（SPI1_CS0） | オンボード SPI1 用に予約済み。他の用途に使用しないこと |
| D13 | GPIO40 | オンボード SPI フラッシュセレクト（SPI1_CS1） | オンボード SPI1 用に予約済み。他の用途に使用しないこと |
| D16 | GPIO10 | パネルデータ／コマンド（EDP_DC） | |
| D17 | GPIO13 | オンボード SPI1 MOSI（SPI1_MOSI） | U5 フラッシュと U6 フォントチップで共有。他の用途に使用しないこと |
| D18 | GPIO12 | オンボード SPI1 MISO（SPI1_MISO） | U5 フラッシュと U6 フォントチップで共有。他の用途に使用しないこと |
| D19 | GPIO11 | オンボード SPI1 クロック（SPI1_CLK） | U5 フラッシュと U6 フォントチップで共有。他の用途に使用しないこと |
| EN | EN | リセットボタン（SW2） | XIAO の EN ピンに接続 |

</div>

:::tip

このバージョンの XIAO ePaper Display Board(ESP32-S3) - EE04 は NFC 機能に対応していません。

:::

### EE04 対応電子ペーパーディスプレイ

#### EE04 用24ピンコネクタ

- [1.54インチ電子ペーパー - モノクロ 200x200](https://www.seeedstudio.com/1-54-Monochrome-ePaper-Display-with-200x200-Pixels-p-5776.html)
- [2.13インチ電子ペーパー - モノクロ 122x250](https://www.seeedstudio.com/2-13-Monochrome-ePaper-Display-with-122x250-Pixels-p-5778.html)
- [2.13インチ電子ペーパー - 4色 122x250](https://www.seeedstudio.com/2-13-Quadruple-Color-ePaper-Display-with-122x250-Pixels-p-5779.html)
- [2.9インチ電子ペーパー - モノクロ 296x128](https://www.seeedstudio.com/2-9-Monochrome-ePaper-Display-with-296x128-Pixels-p-5782.html)
- [2.9インチ電子ペーパー - フレキシブルモノクロ 296x128](https://www.seeedstudio.com/2-9-Flexible-Monochrome-ePaper-Display-with-296x128-Pixels-p-5780.html)
- [2.9インチ電子ペーパー - 4色 128x296](https://www.seeedstudio.com/2-9-Quadruple-Color-ePaper-Display-with-128x296-Pixels-p-5783.html)
- [4.2インチ電子ペーパー - モノクロ 400x300](https://www.seeedstudio.com/4-2-Monochrome-ePaper-Display-with-400x300-Pixels-p-5784.html)
- [4.26インチ電子ペーパー - モノクロ 800x480](https://www.seeedstudio.com/4-26-Monochrome-SPI-ePaper-Display-p-6398.html)
- [5.83インチ電子ペーパー - モノクロ 648x480](https://www.seeedstudio.com/5-83-Monochrome-ePaper-Display-with-648x480-Pixels-p-5785.html)
- [7.5インチ ePaper - モノクロ 800x480](https://www.seeedstudio.com/7-5-Monochrome-ePaper-Display-with-800x480-Pixels-p-5788.html)
- [7.5インチ ePaper - 3色 800x480](https://www.seeedstudio.com/7-5-3-Color-SPI-ePaper-Display-p-6399.html)

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/37.png" alt="XIAO ePaper Display Board EE04 24-pin FPC connector and jumper position" style={{width:800, height:'auto'}}/></div>

:::tip
XIAO ePaper Display Board を使用する際は、ePaper ディスプレイの種類に応じてジャンパーを設定してください：

- 24ピン ePaper ディスプレイの場合 → ジャンパーを24ピンに設定

⚠️ ジャンパーの設定を誤ると、ePaper に何も表示されなかったり、表示が異常になったりする場合があります。電源を入れる前に、必ずジャンパーの位置を再確認してください。

:::

#### EE04 の50ピンコネクタ

- [7.3インチ Spectra6 ePaper](https://www.seeedstudio.com/7-3inch-Six-Color-eInk-ePaper-Display-with-800x480-Pixels-p-6567.html)

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/36.png" alt="XIAO ePaper Display Board EE04 50-pin FPC connector and jumper position" style={{width:800, height:'auto'}}/></div>
:::tip
XIAO ePaper Display Board を使用する際は、ePaper ディスプレイの種類に応じてジャンパーを設定してください：
- 50ピン ePaper ディスプレイの場合 → ジャンパーを50ピンに設定

⚠️ ジャンパーの設定を誤ると、ePaper に何も表示されなかったり、表示が異常になったりする場合があります。電源を入れる前に、必ずジャンパーの位置を再確認してください。

:::

### XIAO ePaper Display Board EE04 のボタン

EE04 にはリセットボタンが1つと、ユーザーがプログラム可能なボタンが3つ搭載されており、ユーザー操作やプロジェクトのカスタマイズに柔軟に対応できます。

<div class="table-center">

| ボタン | ピンラベル | GPIO | 機能 | 備考 |
| :--- | :--- | :--- | :--- | :--- |
| KEY0 | D1 / A1 | GPIO2 | ユーザーボタン（プログラム可能） | アクティブロー、10K プルアップ、100 nF デバウンス |
| KEY1 | D2 / A2 | GPIO3 | ユーザーボタン（プログラム可能） | アクティブロー、10K プルアップ、100 nF デバウンス |
| KEY2 | D4 / A4 | GPIO5 | ユーザーボタン（プログラム可能） | アクティブロー、10K プルアップ、100 nF デバウンス |
| RESET | EN | EN | リセットボタン（SW2） | XIAO の EN ピンに接続 |

</div>

:::note
ユーザーボタンはプログラム可能で、ePaper プロジェクトでのページ切り替え、モード選択、特定の操作の実行など、さまざまな機能に設定できます。
:::

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/39.jpg" alt="XIAO ePaper Display Board EE04 user buttons and reset button" style={{width:700, height:'auto'}}/></div>

### EE04 のジャンパーキャップの選択

EE04 は24ピンと50ピンの両方の ePaper ディスプレイに対応しています。ジャンパーキャップを使用して、ディスプレイに適したピン構成を選択してください：

- **24ピンモード**：ジャンパーキャップを24ピン側に取り付けます
- **50ピンモード**：ジャンパーキャップを50ピン側に取り付けます

:::caution
ePaper ディスプレイのピン数に応じて、ジャンパーキャップが正しい位置に取り付けられていることを確認してください。取り付け位置を誤ると、表示に問題が生じたり、画面が損傷したりする場合があります。
:::

### EE04 のバッテリーコネクタ

このボードには電源スイッチ付きの JST 2.0mm バッテリーコネクタが搭載されており、3.7V リチウムバッテリーでデバイスに給電して持ち運び用途に使用できます。内蔵の充電 IC により、USB Type-C 経由でバッテリーを充電できます。

:::note
オンボード充電器は SY6974B（U12）です。V1.2 と V1.4 の両方の回路図において、その制御信号（SY_SCL/SY_SDA/SY_INT、R113/R137/R61 を介して +3.3 V にプルアップ）は XIAO の GPIO に接続されていません。また、GPIO40 はオンボード SPI フラッシュ（SPI1_CS1）に接続されているため、GPIO40 または GPIO41 を I2C に流用しないでください。
:::

デバイスをバッテリーで駆動している場合、以下は SenseCraft Seeedash ファームウェア自体に固有の正常な動作です。

- デバイスは画面の更新間に自動的に低消費電力モードに入ります
- バッテリー寿命は更新頻度によって異なります（デフォルト設定では満充電で通常3か月）
- バッテリー残量が20%未満になると、画面の右上隅にバッテリー残量低下アイコンが表示されます

## SenseCraft Seeedash の使用開始

このセクションでは、EE04 を SenseCraft Seeedash プラットフォームに接続し、画面の内容をワイヤレスで簡単に更新する方法を説明します。

:::note
**このガイドではどの画面を使用しますか？** 単一のパネルに対応するボードとは異なり、EE04 は複数の ePaper パネルに対応しています（上記の**対応 ePaper** セクションを参照）。このガイドでは一貫して **7.5インチモノクロ ePaper（800 x 480）** を例として使用しており、以下のスクリーンショットはすべてこのパネルで撮影しています。別の画面をお持ちの場合は、ステップ2でファームウェアを書き込む際にお使いのパネルモデルを選択してください。残りの手順はまったく同じです。
:::

:::caution
**初回起動時にウェルカム画面が表示されませんか？ これは正常です。** EE04 は複数の ePaper パネルに対応しているため、工場出荷時には特定の画面用のファームウェアが書き込まれていません。新品のボードに画面を接続して電源を入れても、画面には何も表示されない可能性が高いですが、これはボードや画面の故障を意味するものでは**ありません**。まず、お使いの画面モデルに対応する SenseCraft Seeedash ファームウェアを書き込む必要があります（以下のステップ2）。書き込み後にウェルカム画面とネットワーク設定画面が表示されます。
:::
### EE04 の機器の取り付け

**ステップ1. 画面とボードを接続する**
ePaper 画面の FPC ケーブルを EE04 ドライバーボードのコネクタに慎重に接続します。ロック機構がしっかり固定されていることを確認してください。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/Connect.gif" alt="Connecting the ePaper FPC cable to the XIAO ePaper Display Board EE04" style={{width:800, height:'auto'}}/></div>

**ステップ2. 画面用の HMI ファームウェアを書き込む**

EE04 ボードを USB Type-C **データ**ケーブルでコンピューターに接続したままにし（給電と書き込みには同じケーブルを使用します）、次の操作を行います：

1. [SenseCraft Seeedash プラットフォーム](https://sensecraft.seeed.cc/hmi)にアクセスし、アカウントにサインインします。
2. 左側のメニューから **Tools** → **Firmware Flasher** を開きます。
3. デバイス一覧で **XIAO EE04 DIY Kit** を選択します。
4. ボードに接続した画面モデルに対応するファームウェアを選択します。**このガイドでは 7.5" Monochrome Display 800 x 480 を使用します**。異なるパネルをお使いの場合は、ここで該当するパネルを選択してください。
5. **Flash** をクリックし、ポップアップウィンドウでボードのシリアルポートを選択して、書き込みが完了するまで待ちます。

:::tip
シリアルポートが表示されない場合は、ボードの **RESET** ボタンを押して再試行してください。また、USB-C ケーブルが充電専用ではなく、データ転送に対応していることも確認してください。
:::

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/HMI_7.png" alt="Selecting XIAO EE04 DIY Kit in the SenseCraft Seeedash Firmware Flasher" style={{width:800,height:'auto'}}/></div>

**ステップ3. ネットワーク設定モードに入る**
ファームウェアの書き込みが完了すると、ボードは自動的に再起動します。画面にはまずウェルカム画像が表示され、その後更新されてネットワーク設定画面が表示されます。これは、デバイスを Wi-Fi に接続する準備ができたことを示します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/HMI_1.png" alt="EE04 network configuration screen" style={{width:300,height:'auto'}}/></div>


### EE04 のネットワーク設定

**ステップ4. 携帯電話で Wi-Fi を設定する**
携帯電話を使用して、画面に表示された QR コードをスキャンします。携帯電話の案内に従ってローカル Wi-Fi の SSID とパスワードを入力し、EE04 をインターネットに接続します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/Step_4.png" alt="Scanning the QR code to configure Wi-Fi" style={{width:600,height:'auto'}}/></div>

**ステップ5. ペアコードを取得する**
ネットワーク設定が完了すると、画面が再び更新され、固有の**ペアコード**が表示されます。このコードは次のステップで必要になります。
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/HMI_2.png" alt="EE04 pair code screen" style={{width:300,height:'auto'}}/></div>

### EE04 のプラットフォームへの紐付けと更新

**ステップ6. SenseCraft Seeedash でデバイスを紐付ける**
[SenseCraft Seeedash プラットフォーム](https://sensecraft.seeed.cc/hmi/device)にアクセスし、アカウントにログインします。デバイス管理セクションに移動し、"New Device" を選択します。E-ink 画面に表示されたペアコードを入力します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/9.png" alt="Adding a new device on SenseCraft Seeedash" style={{width:800, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/8.png" alt="Entering the pair code on SenseCraft Seeedash" style={{width:500, height:'auto'}}/></div>

**ステップ7. 新しい画面を作成して配信する**     
SenseCraft Seeedash プラットフォームで、7.5インチ画面に適したテンプレートを選択して新しい画面を作成するか、画像をアップロードします。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/10.png" alt="Creating a new UI on SenseCraft Seeedash" style={{width:800, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/HMI_5.png" alt="Selecting the 7.5-inch screen template on SenseCraft Seeedash" style={{width:500, height:'auto'}}/></div>

**ステップ8. 画像を適用する**
完了したら、"Apply" ボタンをクリックし、EE04 デバイスを選択します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/HMI_6.png" alt="Applying the image to the EE04 device" style={{width:800, height:'auto'}}/></div>

**ステップ9. 画面に表示する**
最後に、EE04 がデータを受信し、7.5インチ画面を更新して新しいコンテンツを表示します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/HMI_4.png" alt="EE04 displaying the new image" style={{width:300, height:'auto'}}/></div>


## Arduino の使用開始

### EE04 用の Seeed_GFX2 ライブラリをインストールする

<Tabs>
<TabItem value="gui" label="Arduino IDE" default>

:::tip
このライブラリは TFT ライブラリと同じ機能を持ち、互換性は**ありません**。TFT ライブラリやその他の類似するディスプレイライブラリをインストールしている場合は、先にアンインストールしてください。
:::

**ステップ 1.** GitHub から Seeed_GFX2 ライブラリをダウンロードします。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/14.png" alt="Downloading Seeed_GFX2 from GitHub" style={{width:800, height:'auto'}}/></div>

<div align="center">
<a href="https://github.com/Seeed-Studio/Seeed_GFX2" target="_blank">
<p style={{textAlign: 'center'}}><button type="button" className="download" style={{backgroundColor: '#00A418', borderRadius: '8px', border: 'none', color: '#fff', padding: '12px 24px', textAlign: 'center', textDecoration: 'none', display: 'inline-block', fontSize: '16px', margin: '4px 2px', cursor: 'pointer'}}>こちらをクリックしてダウンロード</button></p>
</a>
</div>

**ステップ 2.** **Sketch > Include Library > Add .ZIP Library** を選択し、ダウンロードしたライブラリを指定します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/15.png" alt="Arduino IDE Add .ZIP Library dialog" style={{width:500, height:'auto'}}/></div>

</TabItem>
<TabItem value="cli" label="CLI">

**ステップ 1.** ESP32 ボードパッケージをインストールします（`esp32:esp32` 3.3.10 でコンパイルを確認済み）：

```bash
arduino-cli config init
arduino-cli config add board_manager.additional_urls https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
arduino-cli core update-index
arduino-cli core install esp32:esp32
```

**ステップ 2.** GitHub から Seeed_GFX2 をインストールします。このライブラリは Arduino Library Manager のインデックスには登録されていません。リポジトリにはリリースタグ `v1.0.0` があります。`arduino-cli` では `--git-url` によるインストールがデフォルトで無効になっているため、先に有効にします：

```bash
arduino-cli config set library.enable_unsafe_install true
arduino-cli lib install --git-url https://github.com/Seeed-Studio/Seeed_GFX2.git#v1.0.0
```

</TabItem>
</Tabs>

### EE04 HelloWorld サンプルの設定と書き込み

<Tabs>
<TabItem value="gui" label="Arduino IDE" default>

**ステップ 1.** 次のメニューからサンプルを開きます：
File → Examples → Seeed_GFX2 → ePaper Displays → Expansion Board Series → ESP32 Series → XIAO ePaper Display Board - EE04 → 7.5-inch ePaper - Monochrome 800x480 → 7_5_inch_Monochrome_HelloWorld

:::note
このガイドでは、**7.5 インチモノクロ電子ペーパー（800 x 480）**を例として使用します。別の画面をお使いの場合は、`EE04` 内にある、お使いのパネルモデルに対応するサンプルフォルダーを開いてください。
:::

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/GFX2_EE04_demo_1.png" alt="Seeed_GFX2 EE04 examples in the Arduino IDE Examples menu" style={{width:800, height:'auto'}}/></div>

**ステップ 2.** **Tools > Board > XIAO ESP32S3 Plus** でボードを選択し、**Tools > Port** でシリアルポートを選択します。

**ステップ 3.** **Tools > PSRAM > OPI PSRAM** で PSRAM を有効にします。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/17.png" alt="Selecting OPI PSRAM in the Arduino IDE Tools menu" style={{width:400, height:'auto'}}/></div>

**ステップ 4.** **Upload** をクリックします。

</TabItem>
<TabItem value="cli" label="CLI">

**ステップ 1.** Seeed_GFX2 ライブラリ内のサンプルフォルダーでターミナルを開き、スケッチをコンパイルします：

```bash
arduino-cli compile --fqbn "esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi" .
```

**ステップ 2.** スケッチをボードに書き込みます：

```bash
arduino-cli upload -p <PORT> --fqbn "esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi" .
```

**ステップ 3.** シリアルモニターを 115200 ボーで開きます：

```bash
arduino-cli monitor -p <PORT> -c baudrate=115200
```

:::note
FQBN の `PSRAM=opi` は、Arduino IDE で **Tools > PSRAM > OPI PSRAM** を選択することと同じです。
:::

</TabItem>
</Tabs>

電子ペーパー画面に結果が表示されます。以下は HelloWorld サンプルの実行結果です。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/GFX2_EE04_demo.png" alt="HelloWorld example output on the 7.5-inch ePaper display" style={{width:300, height:'auto'}}/></div>

## ソフトウェアの概要

### XIAO ePaper Display Board(ESP32-S3) - EE04 のユーザーボタン

このセクションでは、Arduino を使用してボタンの状態を読み取り、ボタンの押下に応答する方法を説明します。
すべてのボタンはアクティブローで、押すとロー、離すとハイとして読み取られます。
基本的なボタン読み取りのサンプル
このサンプルでは、ボタンの押下を検出し、シリアルモニターにメッセージを表示する方法を説明します。

```cpp
/*
 * Board     : Seeed Studio XIAO ePaper Display Board EE04
 * FQBN      : esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi
 * Libraries : Arduino ESP32 core only
 * Baud      : 115200
 */
// reTerminal E Series - Button Test
// Based on hardware schematic

// Define button pins according to schematic
const int BUTTON_KEY0 = 2;   // KEY0 - GPIO2
const int BUTTON_KEY1 = 3;   // KEY1 - GPIO3
const int BUTTON_KEY2 = 5;   // KEY2 - GPIO5

// Button state variables
bool lastKey0State = HIGH;
bool lastKey1State = HIGH;
bool lastKey2State = HIGH;

void setup() {
  // Initialize serial communication
  Serial.begin(115200);
  while (!Serial) {
    delay(10); // Wait for serial port to connect
  }

  Serial.println("=================================");
  Serial.println("Press any button to see output");
  Serial.println();

  // Configure button pins as inputs
  // Hardware already has pull-up resistors, so use INPUT mode
  pinMode(BUTTON_KEY0, INPUT_PULLUP);
  pinMode(BUTTON_KEY1, INPUT_PULLUP);
  pinMode(BUTTON_KEY2, INPUT_PULLUP);

  // Read initial states
  lastKey0State = digitalRead(BUTTON_KEY0);
  lastKey1State = digitalRead(BUTTON_KEY1);
  lastKey2State = digitalRead(BUTTON_KEY2);

  Serial.println("Setup complete. Ready to detect button presses...");
}

void loop() {
  // Read current button states
  bool key0State = digitalRead(BUTTON_KEY0);
  bool key1State = digitalRead(BUTTON_KEY1);
  bool key2State = digitalRead(BUTTON_KEY2);

  // Check KEY1
  if (key0State != lastKey0State) {
    if (key0State == LOW) {
      Serial.println("KEY0 (GPIO2) pressed!");
    } else {
      Serial.println("KEY0 (GPIO2) released!");
    }
    lastKey0State = key0State;
    delay(50); // Debounce delay
  }

  // Check KEY2
  if (key1State != lastKey1State) {
    if (key1State == LOW) {
      Serial.println("KEY1 (GPIO3) pressed!");
    } else {
      Serial.println("KEY1 (GPIO3) released!");
    }
    lastKey1State = key1State;
    delay(50); // Debounce delay
  }

  // Check KEY3
  if (key2State != lastKey2State) {
    if (key2State == LOW) {
      Serial.println("KEY2 (GPIO5) pressed!");
    } else {
      Serial.println("KEY2 (GPIO5) released!");
    }
    lastKey2State = key2State;
    delay(50); // Debounce delay
  }

  delay(10); // Small delay to prevent excessive CPU usage
}
```

#### 期待される出力

```text title="Expected serial output"
=================================
Press any button to see output

Setup complete. Ready to detect button presses...
KEY0 (GPIO2) pressed!
KEY0 (GPIO2) released!
KEY1 (GPIO3) pressed!
KEY1 (GPIO3) released!
KEY2 (GPIO5) pressed!
KEY2 (GPIO5) released!
```

```text title="AI Prompt: Adapt this demo"
You are helping me modify Arduino firmware for Seeed Studio XIAO ePaper Display Board EE04.
Board facts:
- FQBN: esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi
- Key constraints: user buttons KEY0/KEY1/KEY2 = GPIO2/GPIO3/GPIO5, active low (INPUT_PULLUP); panel power enable GPIO43 is active high
- Serial baud rate: 115200
Start from "### User Buttons on XIAO ePaper Display Board(ESP32-S3) - EE04" on https://wiki.seeedstudio.com/epaper_ee04.md
My change: [describe what you want to build]
Compile with arduino-cli before giving me the final code.
```

### XIAO ePaper Display Board(ESP32-S3) - EE04 のバッテリー

バッテリー電源で動作している場合：

- デバイスは画面の更新間に自動的に低消費電力モードに入ります

- バッテリーの持続時間は更新頻度によって異なります（デフォルト設定では満充電で通常 3 か月）

- バッテリー残量が 20% 未満になると、画面の右上隅にバッテリー残量低下アイコンが表示されます

:::tip
バッテリー電圧を読み取るコードを自分で作成する場合は、analogRead() 関数の前に 10 ミリ秒の遅延を追加すると、より正確に測定できます。
:::


<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/ee04battery.jpg" alt="XIAO ePaper Display Board EE04 battery connector and power switch" style={{width:700, height:'auto'}}/></div>

```cpp
/*
 * Board     : Seeed Studio XIAO ePaper Display Board EE04
 * FQBN      : esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi
 * Libraries : Arduino ESP32 core only
 * Baud      : 115200
 */
#define VOLTAGE_PIN A0 //GPIO1
#define ADC_ENABLE_PIN A5 //GPIO6

void setup() {
  Serial.begin(115200);
  delay(10);

  pinMode(VOLTAGE_PIN, INPUT);
  pinMode(ADC_ENABLE_PIN, OUTPUT);
  digitalWrite(ADC_ENABLE_PIN , HIGH);
}


void loop() {
  analogReadResolution(12); 
  int adcValue = analogRead(VOLTAGE_PIN);
  // A0/GPIO1 sees VBAT through a 10K/10K divider (ratio 2.0);
  // 12-bit ADC full scale is 3.3 V: (adcValue / 4095.0) * 3.3 * 2.0
  float voltage = (adcValue / 4095.0) * 3.3 * 2.0;
  Serial.print("ADC Value: ");
  Serial.print(adcValue);
  Serial.print(" Voltage: ");
  Serial.print(voltage, 3);
  Serial.println(" V");
  delay(10);
}
```

#### 期待される出力

```text title="Expected serial output"
ADC Value: 2048 Voltage: 3.301 V
ADC Value: 2050 Voltage: 3.304 V
```

表示される値は `(adcValue / 4095.0) * 3.3 * 2.0` に従い、バッテリー電圧に応じて変化します。

```text title="AI Prompt: Adapt this demo"
You are helping me modify Arduino firmware for Seeed Studio XIAO ePaper Display Board EE04.
Board facts:
- FQBN: esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi
- Key constraints: battery ADC on A0/GPIO1 with enable A5/GPIO6 HIGH while sampling; formula (adcValue / 4095.0) * 3.3 * 2.0
- Serial baud rate: 115200
Start from "### User Battery on XIAO ePaper Display Board(ESP32-S3) - EE04" on https://wiki.seeedstudio.com/epaper_ee04.md
My change: [describe what you want to build]
Compile with arduino-cli before giving me the final code.
```

## トラブルシューティング

### Q1：新品の XIAO ePaper Display Board EE04 で画面が表示されないのはなぜですか？

EE04 は多くのパネルに対応しているため、工場出荷時には特定の画面用のファームウェアが書き込まれていません。新品のボードに画面を接続して電源を入れても、画面は表示されない可能性が高いですが、ボードや画面の故障を意味するものではありません。

- まず、画面のモデルに合った SenseCraft Seeedash ファームウェアを書き込んでください。SenseCraft Seeedash プラットフォームで **Tools > Firmware Flasher** を開き、**XIAO EE04 DIY Kit** を選択して、お使いのパネルに対応する項目を選びます。
- ジャンパーキャップがパネルのコネクタ（24 ピンまたは 50 ピン）に合っていることを確認してください。

### Q2：Arduino IDE でスケッチのアップロードに失敗するのはなぜですか？

最も一般的な原因は、ボード、ポート、またはケーブルの設定が正しくないことです。

- **Tools > Board > XIAO ESP32S3 Plus** を選択し、**Tools > Port** で正しいポートを選択してください。
- 充電専用ではなく、データ転送に対応した USB-C ケーブルを使用してください。
- ボードの **RESET** ボタンを押して、もう一度お試しください。
- アップロードする前に **Tools > PSRAM > OPI PSRAM** を有効にしてください。

### Q3：Seeed_GFX2 のサンプルをアップロードしてもパネルに何も表示されないのはなぜですか？

- FPC ケーブルが正しい向きで挿入され、コネクタに固定されていることを確認してください。
- ジャンパーキャップがパネルのコネクタ（24 ピンまたは 50 ピン）に合っていることを確認してください。ジャンパーの設定が間違っていると、画面が表示されなかったり、パネルが損傷したりする可能性があります。
- `XIAO ePaper Display Board - EE04` の下にある、お使いのパネルのモデルに正確に一致する Seeed_GFX2 のサンプルを開いてください。
- **Tools > PSRAM > OPI PSRAM** を有効にしてください。
- Seeed_GFX2 を使用しない独自の生 SPI スケッチでは、パネルと通信する前に GPIO43（PWR_EN）をハイにしてください。Seeed_GFX2 では自動的に行われます。

### Q4：バッテリー電圧の読み取り値がおかしいのはなぜですか？

- 12 ビット用の式 `(adcValue / 4095.0) * 3.3 * 2.0` を使用してください。A0/GPIO1 は 10K/10K の分圧回路（比率 2.0）を介してバッテリー電圧を読み取ります。
- サンプリング中は A5/GPIO6（ADC_EN）をハイにしてください。これにより、分圧回路に電力を供給する TPS22916 ロードスイッチが有効になります。

### Q5：7.3 インチの Spectra 6 パネルの更新に 30～40 秒かかるのはなぜですか？

これは Spectra 6 カラーパネルでは正常な動作であり（実測で更新あたり約 36.5 秒）、フリーズではありません。タイムアウトや UI の設計では、この時間を考慮してください。

```text title="AI Prompt: Debug XIAO ePaper Display Board EE04 issues"
You are helping me troubleshoot Seeed Studio XIAO ePaper Display Board EE04.
Board facts:
- FQBN: esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi
- Key constraints: OPI PSRAM must be enabled; jumper cap must match the 24-pin or 50-pin panel; panel power enable GPIO43 is active high
Reference doc: https://wiki.seeedstudio.com/epaper_ee04.md
What I ran: [command or sketch name]
What happened: [paste the full serial log here]
Identify the likely cause and give a minimal fix to test.
```

## リソース

- **[PDF]** [Seeed Studio XIAO ePaper Display EE04 回路図](https://files.seeedstudio.com/wiki/Epaper/EE04/XIAO_ePaper_Display_Board_EE04_SCH_V1.2.pdf)
- **[PDF]** [Seeed Studio XIAO ePaper Display EE04 Grabcad 3D ファイル](https://grabcad.com/library/xiao-epaper-display-board-esp32-s3-ee04-1)
- **[ZIP]** [Seeed Studio XIAO ePaper Display EE04 回路図・PCB](https://files.seeedstudio.com/wiki/Epaper/EE04/XIAO_ePaper_Display_Board_EE04_V1.2_SCH&PCB.zip)
- **[PDF]** [Seeed Studio XIAO ePaper Display EE04 回路図 V1.4](https://files.seeedstudio.com/wiki/Epaper/EE04/XIAO%20ePaper%20Display%20Board%20EN04_V1.4.pdf)（EE04/EN04 共通の V1.4 キャリアボード。回路図のタイトルは EN04 です）
- **[ZIP]** [Seeed Studio XIAO ePaper Display EE04 回路図・PCB V1.4](https://files.seeedstudio.com/wiki/Epaper/EE04/XIAO%20ePaper%20Display%20Board%20EN04_V1.4.zip)（EE04/EN04 共通の V1.4 キャリアボード）
- **[GitHub]** [Seeed_GFX2 ライブラリ](https://github.com/Seeed-Studio/Seeed_GFX2)



## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品をできるだけスムーズにご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
