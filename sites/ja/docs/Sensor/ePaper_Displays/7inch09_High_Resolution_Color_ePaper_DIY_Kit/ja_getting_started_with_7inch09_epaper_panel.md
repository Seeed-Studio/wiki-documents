---
description: 7.09インチ高解像度カラーePaper DIYキットの入門ガイド。EE02（XIAO ESP32-S3 Plus）ドライバーボードと、解像度1200×1600、282 PPIの7.09インチSpectra™ 6 6色ePaperディスプレイを搭載。
title: 7.09インチ高解像度カラーePaper DIYキット入門
keywords:
  - E-ink
  - ePaper
  - Spectra 6
  - 7.09インチ
  - EE02
  - ESP32-S3
  - DIYキット
  - SenseCraft Seeedash
image: https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/1.webp
sidebar_position: 1
slug: /getting_started_with_7inch09_high_resolution_color_epaper_diy_kit
last_update:
  date: 12/18/2026
  author: Clair
createdAt: '2026-11-10'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/ja/getting_started_with_7inch09_high_resolution_color_epaper_diy_kit/
---

# 7.09インチ高解像度カラーePaper DIYキット入門

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/1.webp" style={{width:600, height:'auto'}}/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-ePaper-DIY-Kit-7-09inch-Color-ePaper-Display-p-7074.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong></a>
</div>

## はじめに

**7.09インチ高解像度カラーePaper DIYキット**は、**XIAO ePaper Display Board EE02（ESP32-S3 Plus）**と、解像度1200×1600、282 PPIの**7.09インチSpectra™ 6 6色ePaperディスプレイ**を中心に構成された、すぐに使えるePaper開発キットです。パネルは**60ピンFPCコネクタ**でドライバーボードに接続されています。キットは3Dプリント製ケース、3000mAhバッテリー、アンテナ、USB-Cケーブルを組み込んだ状態で提供され、**SenseCraft Seeedashファームウェアが書き込み済み**のため、開封後すぐにコードを書かずにカスタムUIの設計と展開を始められます。
スマートホームのダッシュボード、デジタルフォトフレーム、天気表示、デスク用情報パネル、IoTステータス画面など、さまざまな用途に対応する、設定が簡単で自由にカスタマイズできる高解像度・低消費電力のカラーePaperソリューションです。

### 同梱品

<div class="table-center">
<table align="center">
    <tr>
        <th>XIAO ePaper Display Board EE02</th>
        <th>7.09インチSpectra™ 6 6色ePaperディスプレイ</th>
    </tr>
    <tr>
    <td><div align="center"><img width ={300} src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/2/-/2-xiao-epaper-display-board-ee02.jpg"/></div>
    <div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-ePaper-Display-Board-ESP32-S3-EE02-p-6639.html" target="_blank">
                <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
        </a>
    </div>
    </td>
    <td><div align="center"><img width ={300} src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/02_panel.png"/></div>
    <div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/7-09-spectratm-6-E-Ink-p-7073.html" target="_blank">
                <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
        </a>
    </div>
    </td>
    </tr>
 </table>
</div>

### 特長

- **7.09インチSpectra™ 6 6色ディスプレイ：** 解像度1200×1600、282 PPIで、黒、白、赤、黄、青、緑に対応し、高解像度ePaperパネルで鮮やかなカラー表示を実現します。
- **XIAO ESP32-S3 Plus（EE02）搭載：** 高い処理能力に加え、Wi-Fi 802.11 b/g/nとBluetooth 5.0（LE）接続、16MBフラッシュメモリ、8MBオクタルPSRAMを備えています。
- **SenseCraft Seeedashファームウェア書き込み済み：** すぐに使用でき、接続するだけでUIの設計を開始できます。ファームウェアの書き込みは不要です。
- **スイッチ付きバッテリー駆動：** 電源スイッチ付きの3000mAhリチウムポリマーバッテリーを内蔵し、持ち運び可能な低消費電力動作を実現します。
- **柔軟な取り付け方法：** 背面の吊り下げ構造と横向き・縦向きの取り付け部を備え、さまざまな空間や表示ニーズに合わせて柔軟に設置できます。

### 仕様

| 項目 | 説明 |
| :--- | :--- |
| **MCU** | XIAO ESP32-S3 Plus（EE02ドライバーボードに搭載） |
| **ディスプレイ** | 7.09インチSpectra™ 6 6色ePaper |
| **解像度** | 1200 × 1600（282 PPI） |
| **表示色** | 黒、白、赤、黄、青、緑 |
| **ePaperコネクタ** | FPC 60ピン、0.5mmピッチ |
| **フラッシュメモリ / PSRAM** | 16MBフラッシュメモリ / 8MBオクタルPSRAM |
| **バッテリー** | オン／オフスイッチ付き3000mAh充電式リチウムポリマーバッテリー（JST 2.0mm） |
| **接続方式** | Wi-Fi 802.11 b/g/n、Bluetooth 5.0（LE） |
| **電源** | USB Type-C経由で5V / 3.7Vリチウムポリマーバッテリー |
| **インターフェース** | USB Type-C、ePaper用FPCコネクタ |
| **寸法** | 172mm x 122mm x 15mm |
| **動作温度** | 0°C～50°C |
| **ケース** | 3Dプリント製（PLA）、キットに付属 |

## ハードウェア概要

<div style={{display:'flex', justifyContent:'center', alignItems:'flex-start', flexWrap:'wrap', gap:'16px'}}>
  <img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/03_front.png" style={{width:'46%', height:'auto'}}/>
  <img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/04_back.png" style={{width:'46%', height:'auto'}}/>
  <p style={{width:'100%', textAlign:'center', margin:0}}><strong>正面図（左）&amp; 背面図（右）</strong></p>
</div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/04_back_pins_labeled.png" style={{width:800, height:'auto'}}/><p><strong>背面図（GPIO割り当て付き）</strong></p></div>

- **7.09インチSpectra™ 6 6色ディスプレイ**：解像度1200 × 1600、282 PPIのePaperディスプレイです。黒、白、赤、黄、青、緑に対応し、鮮やかな高解像度カラー表示を実現します。
- **USB Type-Cポート**：電源供給、バッテリー充電、ファームウェアの書き込みに使用します。
- **リセットボタン**：押すとデバイスがリセットされます。
- **KEY1 / KEY2 / KEY3ボタン**：書き込み済みのSenseCraft Seeedashファームウェアでは、KEY1で現在のページを更新し、KEY2で次のページ、KEY3で前のページに切り替えます。独自のファームウェアを書き込むと、これら3つのボタンをユーザーがプログラムできるようになります。
- **バッテリーオン／オフスイッチ**：バッテリー電源の接続を制御します。
- **LEDインジケーター**：バッテリーの状態を示します。緑色の点灯はUSB Type-C経由でバッテリーを充電中であることを示し、LEDが点滅している場合はバッテリーが検出されていません。
- **取り付け構造**：背面の吊り下げ構造と横向き・縦向きの取り付け部を備え、柔軟な設置と取り付けが可能です。

このキットは、7.09インチ6色ePaperディスプレイに物理操作ボタン、USB Type-Cポート、柔軟な取り付け構造を組み合わせ、コンテンツの表示と管理に便利なソリューションを提供します。

### ケース内部

キットは組み立て済みの状態でお届けします。ドライバーボード、バッテリー、FPCコネクタにアクセスする必要がある場合は、以下のようにケースを開けてください。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/05_teardown.png" style={{width:800, height:'auto'}}/></div>

- **ドライバーボード（EE02）**：XIAO ESP32-S3 Plus、60ピンFPCコネクタ、ボタン、USB Type-Cポートを搭載しています。
- **バッテリー**：3000mAhリチウムポリマーバッテリーで、ボード上のJST 2.0mmコネクタに接続されています。極性に注意してください。赤い線が+、黒い線が-です。
- **FPCケーブル**：パネルとボードを接続します。金属接点を正しい向きにし、挿入後はラッチを押し戻して固定してください。

:::tip
パネルのFPCケーブルは壊れやすいため、ケーブルを引っ張ってディスプレイをボードから離さないでください。また、ラッチが完全に閉じる前に電源を入れないでください。画面に何も表示されなくなります。
:::

## SenseCraft Seeedash入門

このセクションでは、7.09インチ高解像度カラーePaper DIYキットをSenseCraft Seeedashプラットフォームに接続し、画面の内容をワイヤレスで簡単に更新する方法を説明します。

### 準備

始める前に、以下を用意してください。

- SenseCraft Seeedashプラットフォーム用のSeeed Studioアカウント（お持ちでない場合は[こちらから登録](https://sensecraft.seeed.cc/hmi)）
- 2.4GHz Wi-Fiネットワーク（5GHzには対応していません）

### 機器の設置

**ステップ1. USBケーブルを接続する**
USB Type-Cケーブルを使用して、キットをコンピューターまたはUSB電源アダプターに接続します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/06_usb_power.gif" style={{width:400, height:'auto'}}/></div>

**ステップ2. バッテリースイッチをオンにする**
バッテリースイッチをオンの位置にして、キットの電源を入れます。電源インジケーターLEDが緑色に点灯し、画面が更新されてウェルカム画像が表示されます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/07_power_on.webp" style={{width:300,height:'auto'}}/></div>

**ステップ3. ネットワーク設定モードに入る**
ウェルカム画像の表示後、画面が自動的に更新され、ネットワーク設定画面が表示されます。これは、デバイスがWi-Fiに接続できる状態になったことを示します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/08_net_config.webp" style={{width:300,height:'auto'}}/></div>

### ネットワーク設定

**ステップ4. 携帯電話でWi-Fiを設定する**
携帯電話で画面に表示されたQRコードをスキャンします（または、表示されたホットスポットに接続します）。携帯電話の案内に従ってローカルWi-FiのSSIDとパスワードを入力し、キットをインターネットに接続します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/Step_4.png" style={{width:600,height:'auto'}}/></div>

**ステップ5. ペアリングコードを取得する**
ネットワーク設定が完了すると、画面が再び更新され、一意の**ペアリングコード**（またはデバイスID）が表示されます。このコードは次のステップで必要です。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/10_pairing_code.png" style={{width:400,height:'auto'}}/></div>

### プラットフォームへの紐付けと更新

**ステップ6. SenseCraft Seeedashでデバイスを紐付ける**
[SenseCraft Seeedashプラットフォーム](https://sensecraft.seeed.cc/hmi/device)にアクセスし、アカウントにログインします。デバイス管理セクションに移動し、"New Device"を選択します。E-ink画面に表示されたペアリングコードを入力して、デバイスをアカウントに紐付けます。
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/9.png" style={{width:800, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/8.png" style={{width:500, height:'auto'}}/></div>

**ステップ 7. 新しいインターフェースを作成して送信する**
SenseCraft Seeedash プラットフォームで、エディターを使用して新しいインターフェースを作成します（画像のアップロードやダッシュボードのデザインなど）。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/10.png" style={{width:800, height:'auto'}}/></div>
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/13_editor.png" style={{width:500, height:'auto'}}/></div>

**ステップ 8. 画像を適用する**
完了したら、右上の「Apply」ボタンをクリックし、画像を受信するデバイスを選択します。キットがデータを受信し、7.09 インチ画面を新しいコンテンツで更新します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/14_apply.png" style={{width:800, height:'auto'}}/></div>

**ステップ 9. デバイスで確認する**
更新が完了したら、**KEY1** を押して現在のページを強制的に更新します。インターフェースに複数のページがある場合は、**KEY2** で次のページに、**KEY3** で前のページに切り替えます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/15_result.webp" style={{width:300, height:'auto'}}/></div>

## Arduino 入門

:::tip
キットには SenseCraft Seeedash ファームウェアが書き込まれた状態で出荷されます。Arduino スケッチを書き込むと、ファームウェアは**上書きされます**。後で Seeedash に戻す場合は、再びデザインを始める前に、プラットフォームから Seeedash ファームウェアを書き込み直してください。
:::

### Seeed GFX2 ライブラリをインストールする

:::tip
このライブラリは TFT ライブラリと同じ機能を持ちますが、互換性は**ありません**。TFT ライブラリやその他の類似したディスプレイライブラリをインストールしている場合は、先にアンインストールしてください。
:::

GitHub から Seeed GFX2 ライブラリをダウンロードしてインストールします。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/14.png"  style={{width:800, height:'auto'}}/></div>

<div align="center">
<a href="https://github.com/Seeed-Studio/Seeed_GFX2" target="_blank">
<p style={{textAlign: 'center'}}><button type="button" className="download" style={{backgroundColor: '#00A418', borderRadius: '8px', border: 'none', color: '#fff', padding: '12px 24px', textAlign: 'center', textDecoration: 'none', display: 'inline-block', fontSize: '16px', margin: '4px 2px', cursor: 'pointer'}}>こちらをクリックしてダウンロード</button></p>
</a>
</div>

GitHub ページで **Code → Download ZIP** をクリックします。次に、Arduino IDE で **Sketch** -> **Include Library** -> **Add .ZIP Library** を選択し、ダウンロードした ZIP ファイルを選択します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/15.png" style={{width:500, height:'auto'}}/></div>

### プログラムを設定して書き込む

画像に示すように、次のメニューからサンプルを開きます：
File → Examples → Seeed_GFX2 → ePaper Displays → Expansion Board Series → ESP32 Series → XIAO ePaper Display Board - EE02 → 7.09-inch ePaper Displays → 7_09_inch_Spectra6_HelloWorld

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/18_example_menu.png" style={{width:1000, height:'auto'}}/></div>

その後、**Tools** -> **Board** -> **XIAO ESP32S3 Plus** を選択し、**Tools** -> **Port** でボードが接続されているポートを選択します。

PSRAM を有効にする必要があることに注意してください。
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/17.png" style={{width:400, height:'auto'}}/></div>

次に、**Upload** をクリックしてコードを書き込みます。
これで電子ペーパー画面に結果が表示されます。以下は HelloWorld サンプルの実行結果です。
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/20_helloworld.jpg" style={{width:400, height:'auto'}}/></div>

## トラブルシューティング

**Q1：電源を入れても画面が更新されません。**
*   バッテリースイッチが**オン**になっているか確認してください。
*   USB Type-C ケーブルから十分な電力が供給されているか、またはバッテリーが十分に充電されているか確認してください。
*   リセットボタンを押してボードを再起動し、しばらく待ってください。
*   Arduino IDE の Tools メニューで PSRAM が有効になっていることを確認してください。

**Q2：Wi-Fi の設定に失敗します。**
*   Wi-Fi ネットワークが 2.4GHz であることを確認してください（5GHz はサポートされていません）。
*   Wi-Fi のパスワードが正しく入力されているか確認してください。
*   ルーターに近づき、電波が十分に強いことを確認してください。

**Q3：画面の表示がぼやける、または残像が表示されます。**
*   画面が長時間更新されていない場合や、電源が不安定な場合に発生することがあります。Seeedash プラットフォームから画面を再度更新してみてください。

**Q4：SenseCraft Seeedash でデバイスを紐付けできない、またはペアリングに失敗します。**
*   ペアリングコードが正しく入力されているか再確認してください（大文字と小文字は区別されます）。
*   キットの電源が入っており、Wi-Fi に接続されていることを確認してください（画面の状態を確認してください）。
*   セットアップ中は、スマートフォンとキットが同じ 2.4GHz Wi-Fi ネットワークに接続されていることを確認してください。
*   デバイスがオフラインと表示される場合は、リセットボタンを押してから再度ペアリングを試してください。

## リソース
- **[PDF]** [Seeed Studio XIAO ePaper Display EE02 回路図](https://files.seeedstudio.com/wiki/Epaper/EE02/XIAO_ePaper_Display_Board_EE02_V1.11_261116.pdf.pdf)
- **[ZIP]** [Seeed Studio XIAO ePaper Display EE02 PCBA・回路図](https://files.seeedstudio.com/wiki/Epaper/EE02/XIAO_ePaper_Display_Board_EE02_V1.11_SCH&PCB_261116.zip)
- **[STP]** [筐体の 3D モデル](https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/res/XIAO_ePaper_Diy_Kit_EE02_for_7.09%27%27_Spectra_6_E-Ink_asm.stp)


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
