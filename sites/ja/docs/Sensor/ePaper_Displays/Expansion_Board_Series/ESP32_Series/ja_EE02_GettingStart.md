---
description: EE02 13.3インチ電子ペーパードライバーボード入門
title: EE02 入門
keywords:
  - 電子ペーパー
  - ドライバーボード
  - 13.3インチ
  - ESP32
  - SenseCraft Seeedash
image: https://files.seeedstudio.com/wiki/Epaper/EE02/ee02head.webp
sidebar_position: 1
slug: /getting_started_with_ee02
sku: 100067144
last_update:
  date: 09/10/2026
  author: Luki
createdAt: '2025-12-19'
updatedAt: '2026-09-10'
url: https://wiki.seeedstudio.com/ja/getting_started_with_ee02/
---

# XIAO ePaper Display Board - EE02 入門

<div class="table-center">
<table align="center">
    <tr>
        <th>XIAO ePaper Display Board EE02</th>
        <th>13.3インチ spectra™ 6 電子ペーパーディスプレイ</th>
    </tr>
    <tr>
    <td><div align="center"><img width ={300} src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/2/-/2-xiao-epaper-display-board-ee02.jpg"/></div>
    <div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-ePaper-Display-Board-ESP32-S3-EE02-p-6639.html" target="_blank">
                <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
        </a>
    </div></td>
    <td><div align="center"><img width ={300} src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/-/1-100088646-13.3-elnk-spectra-6-color-display.jpg"/></div>
    <div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/13-3inch-Six-Color-eInk-ePaper-Display-with-1200x1600-Pixels-p-6569.html" target="_blank">
                <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
        </a>
    </div></td>
    </tr>
 </table>
</div>

## はじめに

**XIAO ePaper Display Board EE02** は、**13.3インチ Spectra™ 6 6色**電子ペーパーディスプレイ専用に設計された高性能な電子ペーパースクリーンドライバーボードです。**XIAO ESP32-S3 Plus** を搭載し、Wi-Fi と Bluetooth 接続に対応しています。また、**SenseCraft Seeedash ファームウェアが書き込み済み**のため、コードを書くことなく、AI を活用したドラッグ＆ドロップによる UI 設計が可能です。リアルタイムダッシュボード、デジタルサイネージ、スマートホームのコントロールパネルなど、ワイヤレスディスプレイ用途に最適です。

小型スクリーン向けに設計された姉妹製品の EE04 と同様に、EE02 は大型電子ペーパーディスプレイを IoT プロジェクトに組み込みたい開発者に、シームレスな体験を提供します。駆動プロセスを簡素化し、SenseCraft Seeedash プラットフォームに対応することで、コンテンツを簡単に管理できます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/1.jpg" style={{width:800, height:'auto'}}/></div>

### 特長

- **XIAO ESP32-S3 Plus を内蔵：** 対応する電子ペーパーディスプレイに接続するだけですぐに動作します。
- **13.3インチ Spectra™ 6 電子ペーパー専用：** 13.3インチ Spectra™ 6 ディスプレイ専用に設計されており、迅速なセットアップと安定した動作を実現します。
- **スイッチ付き BAT コネクタ：** バッテリーを簡単に接続でき、スイッチを内蔵することで効率的な電源管理と省電力を実現します。
- **使いやすいボタン：** リセットボタン1個とユーザーがプログラム可能なボタン3個を備え、プロジェクトの開発促進や機能のカスタマイズに柔軟に対応します。
- **SenseCraft Seeedash ファームウェアを書き込み済み：** AI を活用したノーコード UI 設計プラットフォーム、SenseCraft Seeedash を接続するだけですぐに使い始められます。豊富なテンプレートから選択するか、ドラッグ＆ドロップで UI を構築し、必要に応じて AI の支援も利用できます。数回のクリックで電子ペーパーディスプレイに反映できます。

### 仕様

| 項目 | 説明 |
| :--- | :--- |
| **コントローラー** | XIAO ESP32-S3 Plus |
| **電子ペーパーコネクタ** | FPC 60ピン、0.5mm ピッチ |
| **対応画面サイズ** | 13.3インチ電子ペーパーディスプレイ |
| **接続方式** | Wi-Fi 802.11 b/g/n、Bluetooth 5.0 (LE) |
| **電源** | USB Type-C 経由で 5V / 3.7V リチウムバッテリー（JST 2.0mm） |
| **バッテリーコネクタ** | JST 2.0mm 2ピン |
| **動作電圧** | 3.3V |
| **インターフェース** | USB Type-C、電子ペーパー用 FPC コネクタ |
| **寸法** | 80mm x 43mm x 7mm |
| **動作温度** | -20°C～70°C |
| **スイッチ** | バッテリー電源のオン／オフ |
| **ボタン** | リセットボタン1個 <br/> ユーザーボタン3個 |

### 用途

- **リアルタイムダッシュボード**：天気、株価、交通情報、ホームオートメーションのデータをリアルタイムで表示します。
- **セキュリティ警告**：セキュリティシステムの状態や警告メッセージを低消費電力で表示します。
- **デジタルフォトフレーム**：穏やかな画面更新と超低消費電力を実現する電子ペーパーフォトフレームです。
- **公共交通機関の到着案内板**：駅や停留所でバスや電車の到着情報を表示します。
- **デジタルサイネージ**：レストランのメニュー、会議室の案内板、小売店の値札に使用できます。
- **スマートホーム**：天気、カレンダー、ホームオートメーションの状態を表示する情報ダッシュボードです。
- **産業用 HMI**：機械や倉庫管理の状態を低消費電力で表示します。
- **教育**：電子書籍リーダーや教室の情報掲示板に使用できます。
- **オフィス**：デスクの名札や掲示板に使用できます。

## ハードウェア概要

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/overview.png" style={{width:800, height:'auto'}}/></div>

- **USB Type-C**：電源供給とファームウェアの書き込みに使用します。
- **FPC コネクタ**：13.3インチ電子ペーパーディスプレイを接続します。
- **リセットボタン**：ボードをリセットします。
- **ボタン**：「ページを更新」「前のページに切り替え」「次のページに切り替え」の各操作に使用します。
- **スイッチ**：バッテリー電源のオン／オフを切り替えます。
- **ブートボタン**：ブートローダーモードに入るために使用します。
- **LED インジケーター**：点滅はバッテリーが接続されていないことを示します。緑色の点灯はバッテリーの充電中を示します。
- **JST コネクタ**：バッテリーを接続するための2ピン JST 2.0mm コネクタです。

## SenseCraft Seeedash 入門

このセクションでは、EE02 を SenseCraft Seeedash プラットフォームに接続し、画面のコンテンツをワイヤレスで簡単に更新する方法を説明します。

### 前提条件

始める前に、以下を用意してください。

- SenseCraft Seeedash プラットフォーム用の Seeed Studio アカウント（お持ちでない場合は[こちらから登録](https://sensecraft.seeed.cc/hmi)）
- 2.4GHz Wi-Fi ネットワーク（5GHz には対応していません）

### 機器の設置

**ステップ1. スクリーンとボードを接続する**
13.3インチ電子ペーパースクリーンの FPC ケーブルを EE02 ドライバーボードのコネクタに慎重に接続します。ロック機構がしっかり固定されていることを確認してください。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/1.gif" style={{width:800, height:'auto'}}/></div>

**ステップ2. 電源を入れる**
USB Type-C ケーブルを使用して、EE02 ボードを電源（コンピューターまたは USB アダプター）に接続します。電源を入れると、画面が更新され、ウェルカム画像が表示されます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/4.JPG" style={{width:300,height:'auto'}}/></div>

**ステップ3. ネットワーク設定モードに入る**
ウェルカム画像の表示後、画面が自動的に更新され、ネットワーク設定画面が表示されます。これは、デバイスを Wi-Fi に接続する準備ができたことを示します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/5.JPG" style={{width:300,height:'auto'}}/></div>

### ネットワーク設定

**ステップ4. 携帯電話で Wi-Fi を設定する**
携帯電話で画面に表示された QR コードをスキャンします（または、表示されたホットスポットに接続します）。携帯電話の案内に従って、ローカル Wi-Fi の SSID とパスワードを入力し、EE02 をインターネットに接続します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/Step_4.png" style={{width:600,height:'auto'}}/></div>

**ステップ5. ペアリングコードを取得する**
ネットワーク設定が完了すると、画面が再び更新され、固有の**ペアリングコード**（またはデバイス ID）が表示されます。このコードは次のステップで必要です。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/7.jpg" style={{width:300,height:'auto'}}/></div>

### プラットフォームへの紐付けと更新

**ステップ6. SenseCraft Seeedash でデバイスを紐付ける**
[SenseCraft Seeedash プラットフォーム](https://sensecraft.seeed.cc/hmi/device)にアクセスし、アカウントにログインします。デバイス管理セクションに移動し、"New Device" を選択します。電子ペーパースクリーンに表示されたペアリングコードを入力して、デバイスをアカウントに紐付けます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/9.png" style={{width:800, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/8.png" style={{width:500, height:'auto'}}/></div>

**ステップ7. 新しい画面を作成して送信する**
SenseCraft Seeedash プラットフォームのエディターを使用して、新しい画面を作成します（画像のアップロードやダッシュボードの設計など）。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/10.png" style={{width:800, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/11.png" style={{width:500, height:'auto'}}/></div>

**ステップ8. 画像を適用する**
作成が完了したら、右上の "Apply" ボタンをクリックし、画像の送信先デバイスを選択します。EE02 がデータを受信し、13.3インチスクリーンを新しいコンテンツに更新します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/12.png" style={{width:800, height:'auto'}}/></div>

**ステップ9. スクリーンに表示する**

最後に、EE02 がデータを受信し、13.3インチスクリーンを新しいコンテンツに更新します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/13.png" style={{width:300, height:'auto'}}/></div>

## Arduino 入門

### Seeed GFX2 ライブラリのインストール

:::tip
このライブラリは TFT ライブラリと同じ機能を持ちますが、互換性は**ありません**。TFT ライブラリやその他の類似するディスプレイライブラリをインストールしている場合は、先にアンインストールしてください。
:::

GitHub から Seeed GFX2 ライブラリをダウンロードしてインストールします。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/14.png" style={{width:800, height:'auto'}}/></div>

<div align="center">
<a href="https://github.com/Seeed-Studio/Seeed_GFX2" target="_blank">
<p style={{textAlign: 'center'}}><button type="button" className="download" style={{backgroundColor: '#00A418', borderRadius: '8px', border: 'none', color: '#fff', padding: '12px 24px', textAlign: 'center', textDecoration: 'none', display: 'inline-block', fontSize: '16px', margin: '4px 2px', cursor: 'pointer'}}>こちらをクリックしてダウンロード</button></p>
</a>
</div>

ライブラリをダウンロードしたら、**Sketch** -> **Include Library** -> **Add .ZIP Library** に進み、ダウンロードしたライブラリを選択します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/15.png" style={{width:500, height:'auto'}}/></div>

### プログラムの設定と書き込み

画像のように、次のメニューからサンプルを開きます：
File → Examples → Seeed_GFX2 → ePaper Displays → Expansion Board Series → ESP32 Series → EE02 → 13.3-inch ePaper Displays → 13_3_inch_Spectra6_HelloWorld


<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/16.png" style={{width:800, height:'auto'}}/></div>

次に、**Tools** -> **Board** -> **XIAO ESP32S3 Plus** を選択し、**Tools** -> **Port** でボードが接続されているポートを選択します。 

PSRAM を有効にする必要があることに注意してください。
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/17.png" style={{width:400, height:'auto'}}/></div>

次に **Upload** をクリックしてコードをアップロードします。
これで電子ペーパーディスプレイに結果が表示されます。以下は HelloWorld サンプルの実行結果です。
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/18.png" style={{width:500, height:'auto'}}/></div>

## トラブルシューティング

**Q1：電源を入れても画面が更新されません。**
*   FPC ケーブルが正しく挿入され、ロックされているか確認してください。
*   USB Type-C ケーブルから十分な電力が供給されていることを確認してください。
*   リセットボタンを押してボードを再起動してください。
*   Arduino IDE の Tools メニューで PSRAM が有効になっていることを確認してください。

**Q2：Wi-Fi の設定に失敗します。**
*   Wi-Fi ネットワークが 2.4GHz であることを確認してください（5GHz には対応していません）。
*   Wi-Fi のパスワードが正しく入力されているか確認してください。
*   ルーターに近づき、電波が十分に強いことを確認してください。

**Q3：画面の表示がぼやける、または残像が発生します。**
*   画面が長時間更新されていない場合や、電源供給が不安定な場合に発生することがあります。Seeedash プラットフォームから画面を再度更新してみてください。

**Q4：動作中に高周波音が聞こえます。**
*   これは正常です。電子ペーパーの電源回路から、画面の更新中に高周波音が発生することがあります。製品の性能や寿命には影響しません。

**Q5：SenseCraft Seeedash でデバイスを紐付けできない、またはペアリングに失敗します。**
*   ペアリングコードが正しく入力されているか再確認してください（大文字と小文字は区別されます）。
*   EE02 の電源が入っており、Wi-Fi に接続されていることを確認してください（画面の状態を確認してください）。
*   セットアップ中は、スマートフォンと EE02 が同じ 2.4GHz Wi-Fi ネットワークに接続されていることを確認してください。
*   デバイスがオフラインと表示される場合は、リセットボタンを押してから再度ペアリングを試してください。

## リソース
- **[PDF]** [13.3 E6 eInk ディスプレイモジュールのデータシート](https://files.seeedstudio.com/wiki/Other_Display/1330-E6-epaper/13.3_E6_eInk_Display_module_Datasheet.pdf)
- **[PDF]** [Seeed Studio XIAO ePaper Display EE02 回路図](https://files.seeedstudio.com/wiki/Epaper/EE02/202000224_XIAO_ePaper_Display_Board_EE02_V1.pdf)
- **[ZIP]** [Seeed Studio XIAO ePaper Display EE02 基板アセンブリ・回路図](https://files.seeedstudio.com/wiki/Epaper/EE02/XIAO_ePaper_Display_Board_EE02_V1.0_final_SCH_and_PCB_251202.zip)

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="table-center">
  <div class="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" class="button_forum"></a> 
  <a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
  </div>

  <div class="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a> 
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
  </div>
</div>
