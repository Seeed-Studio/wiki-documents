---
description: XIAO ePaper Display Board EE02（ESP32-S3）の入門ガイド — 13.3インチおよび7.09インチのSpectra™ 6カラー電子ペーパーディスプレイに対応
title: EE02 入門ガイド
keywords:
  - 電子インク
  - ドライバーボード
  - 13.3インチ
  - 7.09インチ
  - 高解像度
  - ESP32
  - SenseCraft Seeedash
image: https://files.seeedstudio.com/wiki/Epaper/EE02/ee02head.webp
sidebar_position: 1
slug: /getting_started_with_ee02
sku: 100067144
last_update:
  date: 12/30/2026
  author: Clair
createdAt: '2025-12-19'
updatedAt: '2026-12-22'
url: https://wiki.seeedstudio.com/ja/getting_started_with_ee02/
---

# XIAO ePaper Display Board - EE02 入門ガイド

<div class="table-center">
<table align="center">
    <tr>
        <th>XIAO ePaper Display Board EE02</th>
        <th>13.3インチ spectra™ 6 電子インクディスプレイ</th>
        <th>7.09インチ Spectra™ 6 電子インクディスプレイ</th>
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
    <td><div align="center"><img width ={300} src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/02_panel.png"/></div>
    <div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/7-09-spectratm-6-E-Ink-p-7073.html" target="_blank">
                <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
        </a>
    </div></td>
    </tr>
 </table>
</div>

## はじめに

**XIAO ePaper Display Board EE02**は、**13.3インチおよび7.09インチのSpectra™ 6の6色**電子ペーパーディスプレイ専用に設計された、高性能な電子ペーパースクリーン用ドライバーボードです。**XIAO ESP32-S3 Plus**を搭載し、Wi-FiとBluetooth接続に対応しています。また、**SenseCraft Seeedashファームウェアが書き込み済み**で、コーディング不要のAIを活用したドラッグ＆ドロップによるUI設計が可能です。リアルタイムダッシュボード、デジタルサイネージ、スマートホームのコントロールパネルなど、ワイヤレスディスプレイ用途に最適です。

小型スクリーン向けに設計された姉妹製品のEE04と同様に、EE02は大型電子ペーパーディスプレイをIoTプロジェクトに組み込みたい開発者に、シームレスな体験を提供します。駆動プロセスを簡素化し、SenseCraft Seeedashプラットフォームに対応することで、コンテンツを簡単に管理できます。

:::tip
EE02と7.09インチパネルを組み合わせた、すぐに使えるキットをお探しですか？**[7.09インチ高解像度カラー電子ペーパーDIYキット入門ガイド](https://wiki.seeedstudio.com/ja/getting_started_with_7inch09_high_resolution_color_epaper_diy_kit/)**をご覧ください。
:::

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/1.jpg" style={{width:800, height:'auto'}}/></div>

### 特長

- **XIAO ESP32-S3 Plus内蔵：** 対応する電子ペーパーディスプレイに接続すると、すぐに動作します。
- **13.3インチおよび7.09インチSpectra™ 6電子インク専用サポート：** 同じ60ピンFPCコネクタで13.3インチ（1200×1600）と7.09インチ（1200×1600、282 PPI）の両方のSpectra™ 6ディスプレイに対応し、迅速なセットアップと安定した動作を実現します。
- **スイッチ付きBATコネクタ：** バッテリーを簡単に接続でき、スイッチを内蔵することで効率的な電源管理と省エネルギーを実現します。
- **使いやすいボタン：** リセットボタン1個とユーザーがプログラム可能なボタン3個を備え、プロジェクトの迅速な開発と機能のカスタマイズに柔軟に対応します。
- **SenseCraft Seeedashファームウェア書き込み済み：** 接続するだけで、AIを活用したノーコードUI設計プラットフォームのSenseCraft Seeedashをすぐに使い始められます。豊富なテンプレートから選択するか、ドラッグ＆ドロップでUIを作成し（必要に応じてAI支援も利用可能）、数回のクリックで電子ペーパーディスプレイに反映できます。

### 仕様

| 項目 | 説明 |
| :--- | :--- |
| **コントローラー** | XIAO ESP32-S3 Plus |
| **電子ペーパーコネクタ** | FPC 60ピン、0.5mmピッチ |
| **対応画面サイズ** | 13.3インチ / 7.09インチ Spectra™ 6 電子インクディスプレイ |
| **ディスプレイ解像度** | 1200 × 1600（13.3インチおよび7.09インチ） |
| **接続方式** | Wi-Fi 802.11 b/g/n、Bluetooth 5.0（LE） |
| **電源** | USB Type-C経由で5V / 3.7Vリチウムバッテリー（JST 2.0mm） |
| **バッテリーコネクタ** | JST 2.0mm 2ピン |
| **動作電圧** | 3.3V |
| **インターフェース** | USB Type-C、電子ペーパー用FPCコネクタ |
| **寸法** | 80mm x 43mm x 7mm |
| **動作温度** | -20°C～70°C |
| **スイッチ** | バッテリー電源のオン/オフ |
| **ボタン** | リセットボタン1個 <br/> ユーザーボタン3個 |

### 用途

- **リアルタイムダッシュボード**：天気、株価、交通情報、ホームオートメーションデータをリアルタイムで表示します。
- **セキュリティアラート**：セキュリティシステムの状態や警告メッセージを低消費電力で表示します。
- **デジタルフォトフレーム**：穏やかな画面更新と超低消費電力を実現する電子ペーパーフォトフレームです。
- **公共交通機関の到着案内板**：駅や停留所でバスや電車の到着情報を表示します。
- **デジタルサイネージ**：レストランのメニュー、会議室の案内板、小売店の値札に使用します。
- **スマートホーム**：天気、カレンダー、ホームオートメーションの状態を表示する情報ダッシュボードです。
- **産業用HMI**：機械や倉庫管理の状態を低消費電力で表示します。
- **教育**：電子書籍リーダーや教室の情報掲示板に使用します。
- **オフィス**：デスクの名札や掲示板に使用します。

## ハードウェア概要

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/overview.png" style={{width:800, height:'auto'}}/></div>

- **USB Type-C**：電源供給とファームウェアの書き込みに使用します。
- **FPCコネクタ**：13.3インチまたは7.09インチの電子インクディスプレイを接続します。
- **リセットボタン**：ボードをリセットします。
- **ボタン**：「ページを更新」、「前のページに切り替え」、「次のページに切り替え」の各操作に使用します。
- **スイッチ**：バッテリー電源のオン/オフを切り替えます。
- **ブートボタン**：ブートローダーモードに入るために使用します。
- **LEDインジケーター**：点滅はバッテリーが接続されていないことを示します。緑色の点灯はバッテリーの充電中を示します。
- **JSTコネクタ**：バッテリーを接続するための2ピンJST 2.0mmコネクタです。

## SenseCraft Seeedash 入門ガイド

このセクションでは、EE02をSenseCraft Seeedashプラットフォームに接続し、画面のコンテンツをワイヤレスで簡単に更新する方法を説明します。

### 前提条件

始める前に、以下を用意してください：

- SenseCraft Seeedashプラットフォーム用のSeeed Studioアカウント（お持ちでない場合は[こちらから登録](https://sensecraft.seeed.cc/hmi)してください）
- 2.4GHzのWi-Fiネットワーク（5GHzには対応していません）

### 機器の取り付け

**ステップ1. スクリーンとボードを接続する**
13.3インチまたは7.09インチの電子インクスクリーンのFPCケーブルを、EE02ドライバーボードのコネクタに慎重に接続します。ロック機構がしっかり固定されていることを確認してください。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/1.gif" style={{width:800, height:'auto'}}/></div>

**ステップ2. 電源を入れる**
USB Type-Cケーブルを使用して、EE02ボードを電源（コンピューターまたはUSBアダプター）に接続します。電源を入れると、画面が更新され、ウェルカム画像が表示されます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/4.JPG" style={{width:300,height:'auto'}}/></div>

**ステップ3. ネットワーク設定モードに入る**
ウェルカム画像の表示後、画面が自動的に更新され、ネットワーク設定画面が表示されます。これは、デバイスがWi-Fiに接続できる状態になったことを示します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/5.JPG" style={{width:300,height:'auto'}}/></div>

### ネットワーク設定

**ステップ4. 携帯電話でWi-Fiを設定する**
携帯電話で画面に表示されたQRコードをスキャンします（または表示されたホットスポットに接続します）。携帯電話の案内に従って、使用するWi-FiのSSIDとパスワードを入力し、EE02をインターネットに接続します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/Step_4.png" style={{width:600,height:'auto'}}/></div>

**ステップ5. ペアリングコードを取得する**
ネットワーク設定が完了すると、画面が再び更新され、固有の**ペアリングコード**（またはデバイスID）が表示されます。このコードは次のステップで必要になります。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/7.jpg" style={{width:300,height:'auto'}}/></div>

### プラットフォームへの紐付けと更新

**ステップ6. SenseCraft Seeedashでデバイスを紐付ける**
[SenseCraft Seeedashプラットフォーム](https://sensecraft.seeed.cc/hmi/device)にアクセスし、アカウントにログインします。デバイス管理セクションに移動し、"New Device"を選択します。電子インクスクリーンに表示されたペアリングコードを入力して、デバイスをアカウントに紐付けます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/9.png" style={{width:800, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/8.png" style={{width:500, height:'auto'}}/></div>

**ステップ7. 新しい画面を作成して送信する**
SenseCraft Seeedashプラットフォームのエディターを使用して、新しい画面を作成します（画像のアップロードやダッシュボードの設計など）。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/10.png" style={{width:800, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/11.png" style={{width:500, height:'auto'}}/></div>

**ステップ8. 画像を適用する**
完了したら、右上の"Apply"ボタンをクリックし、画像を送信するデバイスを選択します。EE02がデータを受信し、新しいコンテンツで画面を更新します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/12.png" style={{width:800, height:'auto'}}/></div>

**ステップ 9. 画面に表示する**

最後に、EE02 がデータを受信し、新しいコンテンツで画面を更新します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/13.png" style={{width:300, height:'auto'}}/></div>

## Arduino を使い始める

:::note
このセクションでは、**13.3 インチ Spectra™ 6** ディスプレイを例として使用します。**7.09 インチ Spectra™ 6** ディスプレイの場合は、EE02 → 7.09-inch ePaper Displays の下にある対応する 7.09 インチのサンプルを選択してください。それ以外の手順はすべて同じです。
:::

### Seeed GFX2 ライブラリをインストールする

:::tip
このライブラリは TFT ライブラリと同じ機能を持ちますが、互換性は**ありません**。TFT ライブラリやその他の類似したディスプレイライブラリをインストールしている場合は、先にアンインストールしてください。
:::

GitHub から Seeed GFX2 ライブラリをダウンロードしてインストールします。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/14.png" style={{width:800, height:'auto'}}/></div>

<div align="center">
<a href="https://github.com/Seeed-Studio/Seeed_GFX2" target="_blank">
<p style={{textAlign: 'center'}}><button type="button" className="download" style={{backgroundColor: '#00A418', borderRadius: '8px', border: 'none', color: '#fff', padding: '12px 24px', textAlign: 'center', textDecoration: 'none', display: 'inline-block', fontSize: '16px', margin: '4px 2px', cursor: 'pointer'}}>ここをクリックしてダウンロード</button></p>
</a>
</div>

ライブラリをダウンロードしたら、**Sketch** -> **Include Library** -> **Add .ZIP Library** に進み、ダウンロードしたライブラリを選択します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/15.png" style={{width:500, height:'auto'}}/></div>

### プログラムを設定して書き込む

画像に示すように、次のメニューからサンプルを開きます：
File → Examples → Seeed_GFX2 → ePaper Displays → Expansion Board Series → ESP32 Series → EE02 → 13.3-inch ePaper Displays → 13_3_inch_Spectra6_HelloWorld


<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/16.png" style={{width:800, height:'auto'}}/></div>

その後、**Tools** -> **Board** -> **XIAO ESP32S3 Plus** を選択し、**Tools** -> **Port** でボードが接続されているポートを選択します。 

PSRAM を有効にする必要があることに注意してください。
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/17.png" style={{width:400, height:'auto'}}/></div>

次に、**Upload** をクリックしてコードをアップロードします。
これで電子ペーパー画面に結果が表示されます。以下は HelloWorld サンプルの実行結果です。
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/18.png" style={{width:500, height:'auto'}}/></div>

## トラブルシューティング

**Q1: 電源を入れても画面が更新されません。**
*   FPC ケーブルが正しく挿入され、ロックされているか確認してください。
*   USB Type-C ケーブルから十分な電力が供給されていることを確認してください。
*   リセットボタンを押してボードを再起動してください。
*   Arduino IDE の Tools メニューで PSRAM が有効になっていることを確認してください。

**Q2: Wi-Fi の設定に失敗します。**
*   Wi-Fi ネットワークが 2.4GHz であることを確認してください（5GHz はサポートされていません）。
*   Wi-Fi のパスワードが正しく入力されているか確認してください。
*   電波を十分に受信できるよう、ルーターに近づいてください。

**Q3: 画面の表示がぼやけているか、残像が表示されます。**
*   画面が長時間更新されていない場合や、電源が不安定な場合に発生することがあります。Seeedash プラットフォームから画面を再度更新してみてください。

**Q4: 動作中に高周波音が聞こえます。**
*   これは正常です。電子ペーパーの電源回路から、画面の更新中に高周波音が発生することがあります。製品の性能や寿命には影響しません。

**Q5: SenseCraft Seeedash でデバイスを紐付けできない、またはペアリングに失敗します。**
*   ペアリングコードが正しく入力されているか再確認してください（大文字と小文字は区別されます）。
*   EE02 の電源が入っており、Wi-Fi に接続されていることを確認してください（画面の状態を確認してください）。
*   セットアップ中は、スマートフォンと EE02 が同じ 2.4GHz Wi-Fi ネットワークに接続されていることを確認してください。
*   デバイスがオフラインと表示される場合は、リセットボタンを押してから再度ペアリングを試してください。

**Q6: 画面を損傷しないように FPC ケーブルを安全に接続するにはどうすればよいですか？**
*   まずケーブルの接点をコネクタに合わせ、FPC ケーブルを**コネクタにまっすぐ挿入**してください。斜めに挿入しないでください。ケーブルがしっかり固定されていても、斜めに挿入すると使用中に画面が静電破壊され、正常に更新・表示できなくなるおそれがあります。
*   挿入後、ケーブルを確実に固定するため、コネクタのロック機構が完全に閉じていることを確認してください。

## リソース
- **[PDF]** [13.3 E6 eInk ディスプレイモジュールのデータシート](https://files.seeedstudio.com/wiki/Other_Display/1330-E6-epaper/13.3_E6_eInk_Display_module_Datasheet.pdf)
- **[PDF]** [Seeed Studio XIAO ePaper Display EE02 回路図](https://files.seeedstudio.com/wiki/Epaper/EE02/XIAO_ePaper_Display_Board_EE02_V1.11_261116.pdf.pdf)
- **[ZIP]** [Seeed Studio XIAO ePaper Display EE02 基板実装・回路図](https://files.seeedstudio.com/wiki/Epaper/EE02/XIAO_ePaper_Display_Board_EE02_V1.11_SCH&PCB_261116.zip)
- **[Wiki]** [7.09 インチ高解像度カラー電子ペーパー DIY キット入門](https://wiki.seeedstudio.com/ja/getting_started_with_7inch09_high_resolution_color_epaper_diy_kit/)

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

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
