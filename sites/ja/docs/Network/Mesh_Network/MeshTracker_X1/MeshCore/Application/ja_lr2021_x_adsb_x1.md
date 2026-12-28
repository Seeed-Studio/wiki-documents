---
description: このガイドでは、MeshTracker X1 で 1090 MHz の ADS-B 放送を受信し、MTools BLE で航空機のレポートを表示する方法を説明します。
title: SenseCAP MeshTracker X1 による ADS-B 航空機追跡
sidebar_label: ADS-B
keywords:
  - ADS-B
  - LR2021
  - MeshTracker X1
  - MeshCore
  - MTools BLE
  - TapTap
  - 1090 MHz
image: https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/ADS-FIrst.png
slug: /lr2021_x_adsb_x1
sku: 100093876,100019795
sidebar_position: 2
last_update:
  date: 11/13/2026
  author: Michelle Huang
createdAt: 2026-12-17T00:00:00.000Z
updatedAt: '2026-12-17'
url: https://wiki.seeedstudio.com/ja/lr2021_x_adsb_x1/
---

SenseCAP MeshTracker X1 は Semtech LR2021 無線チップを使用しています。ADS-B に対応した TapTap ビルドを使用すると、1 台の X1 で近くの航空機からの 1090 MHz 放送を受信し、Bluetooth 経由でスマートフォンにレポートを送信できます。

:::caution
この構成は受信と学習の目的にのみ使用してください。現地の規制に従い、航空用周波数では絶対に送信しないでください。レポートは遅延したり、不完全だったりする場合があります。この表示を航行や衝突回避に使用しないでください。X1 が ADS-B モードの間は、別の通信手段を用意してください。
:::

## ハードウェアとアプリ

- [SenseCAP MeshTracker X1](https://www.seeedstudio.com/SenseCAP-MeshTracker-X1-for-Meshcore-p-7047.html)
- X1 の設定とテスト後のメッシュ通信の確認に使用する [MeshCore アプリ](https://meshcore.co.uk/)
- 航空機の一覧、レーダー、詳細の表示に使用する [MTools BLE](https://taptap.mtoolstec.com/)
- 空がよく見える安全な場所

## TapTap ファームウェアのインストール

### MTools Flasher を使用した USB 接続

**ステップ 1. X1 ビルドを選択する**

[MTools Firmware Flasher](https://mtoolstec.com/flasher/) を開き、**nRF52840** -> **MeshTracker X1 TapTapFW** を選択します。

![MeshTracker X1 TapTapFW が選択され、リリースノートに ADS-B 対応が記載された MTools Flasher](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/flash1.png)

**ステップ 2. ブートローダーに接続する**

1. X1 をコンピューターに接続します。**Enter DFU Mode** をクリックし、求められたら X1 のシリアルポートを選択します。
2. X1 がブートローダーで再起動するまで待ちます。元のシリアルポートが一時的に消える場合があります。新しいポートが表示されたら、**Connect** をクリックし、X1 のブートローダーポートを選択してブラウザーで確定します。
3. 接続状態を確認します。 

![X1 の接続前に表示される Connect と Enter DFU Mode の操作項目を備えたデバイス接続パネル](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/flash2.png)

**ステップ 3. 書き込みを行い、再起動を待つ**

**Flash Firmware** を 1 回クリックします。転送が完了するまで、ブラウザーのタブを開いたままにし、ケーブルを接続したままにしてください。

![ブートローダーへの接続前の Flash Firmware ボタン](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/flash3.png)

X1 が再起動するまで待ってから接続を解除します。ログに `Flash failed` と表示された場合は、選択したターゲットとブートローダーポートを確認してから再試行してください。

## ADS-B の使い方

### X1 を ADS-B モードに切り替える

X1 の電源を入れたままにします。屋外の空がよく見える安全な場所に移動します。スマートフォンを Bluetooth の通信範囲内に置いてください。**前面のボタンを素早く 4 回押して離します。** モード切り替え音を確認してください。さらに 4 回押すと、X1 は MeshCore モードに戻ります。

### MTools BLE で航空機のレポートを表示する

1. **MTools BLE**->**Tool**->**ADS-B** を開き、付近のデバイスへのアクセスを許可して、使用する X1 を選択します。

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/ADS-B-MTOOL.png" width="290" loading="lazy" alt="MTools BLE radar in North up mode with aircraft markers" />
</div>

2. **NMEA stream confirmed** と表示されていることを確認します。画面に **Waiting for aircraft** と表示されている場合は、受信機を動作させたままにします。データを受信していないときは緑色のランプが点滅します。X1 を空が開けた場所に持って行ってください。

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/normal_scanning_status.gif" width="290" loading="lazy" alt="MTools BLE radar in North up mode with aircraft markers" />
</div>

データを受信すると、青色のランプが点滅します。

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/scanned_statis_must_open_sky.gif" width="290" loading="lazy" alt="MTools BLE radar in North up mode with aircraft markers" />
</div>

**Active** と各航空機の **Report** の経過時間を確認します。キャッシュには古い項目が残る場合があります。これらの例は、確認された 3 つのクライアント画面からのものです。
<div align="center">
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/ADS_B_Airplane.png" width="290" loading="lazy" alt="MTools BLE aircraft list showing four active targets" />
</div>


### レーダーで航空機を表示する

**Radar** をタップします。北を上に固定するには **North up** を、進行方向に合わせて表示するには **Heading up** を選択します。航空機をタップして強調表示し、**Details** を開きます。

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/Radar_ADS_B.png" width="290" loading="lazy" alt="MTools BLE radar in North up mode with aircraft markers" />
</div>


## MeshCore に戻る

MTools BLE の接続を解除します。X1 が ADS-B モードのまま、ボタンをもう一度 4 回押して MeshCore に戻します。

## 技術サポートと製品に関するディスカッション

<p style={{textAlign: 'center'}}>
  <a href="https://www.facebook.com/groups/1755190828846458" target="_blank">
    <img 
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BannerQRCode_FBNew.jpg" 
      border="0" 
      style={{width: '90%', maxWidth: '800px', height: 'auto'}} 
    />
  </a>
</p>

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>