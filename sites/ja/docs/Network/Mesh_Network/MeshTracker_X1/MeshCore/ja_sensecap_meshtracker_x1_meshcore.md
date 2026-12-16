---
description: SenseCAP MeshTracker X1 for Meshcore の入門ガイド。デバイスの取り付け、ファームウェアの書き込み、デバイスの接続について説明します。
title: MeshCore 入門
keywords:
  - トラッカー
  - Meshtastic
  - デュアルバンド GNSS
image: https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/0/100093876._._.png
slug: /sensecap_meshtracker_x1_meshcore
sku: 100087698
sidebar_position: 3
last_update:
  date: 10/30/2026
  author: Advent Jiang
createdAt: '2026-02-28'
updatedAt: '2026-11-20'
url: https://wiki.seeedstudio.com/ja/sensecap_meshtracker_x1_meshcore/
---

<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/cdn-cgi/image/format=auto%2Cwidth=640%2Cquality=75/media/catalog/product/1/-/1-1100019795-sensecap-meshtracker-x1-for-meshcore.jpeg" alt="pir" width={900} height="auto" /></p>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/SenseCAP-MeshTracker-X1-for-Meshcore-p-7047.html?qid=fxlglhxr_1797387019462&c_event_medium=search%3A%3Aquick_search" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 </font></span></strong>
    </a>
</div>

## ファームウェアの書き込み

<Tabs>
<TabItem value="111" label="ウェブフラッシャーを使用">

USB ケーブルでデバイスをコンピューターに接続します。

:::warning
データ転送中は USB ケーブルを接続したままにしてください。接続を切るとデバイスが損傷するおそれがあります。
:::

[Meshcore ウェブフラッシャー](https://meshcore.io/flasher)にアクセスします。

`Community Firmware` グループで `Seeed Studio SenseCAP MeshTracker X1` を選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/ScreenShot_2026-08-17_144406_980.png" alt="pir" width={800} height="auto" /></p>

`Companion Bluetooth` を選択します。Bluetooth コンパニオンファームウェアを書き込んだデバイスは、アプリに接続できます。別のファームウェアを書き込む場合は、[こちらをクリック](https://docs.meshcore.io/)してチュートリアルを参照してください。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/X1Selection.png" alt="pir" width={800} height="auto" /></p>

**ステップ1 フラッシュの消去**

`Enter DFU Mode` をクリックし、「nRF xxx」または「TinyUSB」という名前のシリアルポートを選択します。次に `Erase Flash` をクリックし、シリアルポートを選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/X1Selection.png" alt="pir" width={800} height="auto" /></p>

`Erase Flash` をクリックしても反応がない場合は、`Enter DFU` をもう一度クリックしてから `Erase Flash` をクリックし、DFU モードに正常に入ったことを確認してください。

「Flashing erase firmware:100%」と表示されれば、デバイスの消去は正常に完了しています。

<p style={{textAlign: 'center'}}><img src=" https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/FlashEraseSuccess.png" alt="pir" width={800} height="auto" /></p>

**ステップ2 ファームウェアの書き込み**

`Enter DFU Mode` をクリックし、「nRF xxx」または「TinyUSB」という名前のシリアルポートを選択します。次に `Flash` をクリックし、シリアルポートを選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/X1Selection.png" alt="pir" width={800} height="auto" /></p>

`Flash` をクリックしても反応がない場合は、`Enter DFU` をもう一度クリックしてから `Flash` をクリックし、DFU モードに正常に入ったことを確認してください。

進行状況バーが完全に埋まると、書き込みは完了です。その後、デバイスは自動的に再起動します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/FlashProgress.png" alt="pir" width={800} height="auto" /></p>

</TabItem>

<TabItem value="222" label="ドラッグ＆ドロップ">
USB ケーブルでデバイスをコンピューターに接続します。

:::warning
データ転送中は USB ケーブルを接続したままにしてください。接続を切るとデバイスが損傷するおそれがあります。
:::

[Meshcore ウェブフラッシャー](https://meshcore.io/flasher)にアクセスします。

`Community Firmware` グループで `Seeed Studio SenseCAP MeshTracker X1` を選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/ScreenShot_2026-08-17_144406_980.png" alt="pir" width={800} height="auto" /></p>

`Companion Bluetooth` を選択します。Bluetooth コンパニオンファームウェアを書き込んだデバイスは、アプリに接続できます。別のファームウェアを書き込む場合は、[こちらをクリック](https://docs.meshcore.io/)してチュートリアルを参照してください。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/BluetoothCompanion.png" alt="pir" width={800} height="auto" /></p>

**ステップ1 フラッシュの消去**

UF2 ファイルをダウンロードします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/EraseFirmware.png" alt="pir" width={800} height="auto" /></p>

手動で DFU モードに入ります。デバイスのボタンを押し続けながら、USB ケーブルでデバイスをコンピューターに**素早く**接続し、白色の ⚪️ LED が点灯するまでボタンを押し続けます。

:::warning
DFU モードに正常に入るには、この操作を素早く行う必要があります。複数回試す必要がある場合があります。
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

10～15 秒後に `X1` という名前のディスクが表示されます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/X1Driver.png" alt="pir" width={800} height="auto" /></p>

ダウンロードした UF2 ファイルを表示されたディスクにドラッグします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/EraseDragDisk.png" alt="pir" width={800} height="auto" /></p>

ファームウェアの書き込みが正常に完了すると、ディスクが消えます。この時点ではデバイスにファームウェアがないため、デバイスは自動的に再起動`しません`。

**ステップ2 ファームウェアの書き込み**

最新のファームウェアバージョンを選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/VersionSelection.png" alt="pir" width={500} height="auto" /></p>

UF2 ファイルをダウンロードします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/Firmwareuf2.png" alt="pir" width={500} height="auto" /></p>

手動で DFU モードに入ります。デバイスのボタンを押し続けながら、USB ケーブルでデバイスをコンピューターに**素早く**接続し、白色の ⚪️ LED が点灯するまでボタンを押し続けます。

:::warning
DFU モードに正常に入るには、この操作を素早く行う必要があります。複数回試す必要がある場合があります。
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

10～15 秒後に `X1` という名前のディスクが表示されます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/X1Driver.png" alt="pir" width={800} height="auto" /></p>

ダウンロードした UF2 ファイルを表示されたディスクにドラッグします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/UF2FirmwareDrag.png" alt="pir" width={800} height="auto" /></p>

ファームウェアの書き込みが正常に完了すると、ディスクが消えます。この時点ではデバイスにファームウェアがないため、デバイスは自動的に再起動します。

</TabItem>

</Tabs>

## 設定

### デバイスの電源を入れる

ボタンを押して電源を入れます。LED が点灯し、上昇するメロディーが鳴ります。

### デバイスの電源を切る

ボタンを3秒間押して電源を切ります。LED が消灯し、下降するメロディーが鳴ります。

:::tip
ボタンを押してもデバイスが反応しない場合は、まず充電してください。急速充電器は使用しないでください。
:::

### アプリへの接続

Google Store または Apple Store からダウンロードします。または、[こちらをクリック](https://meshcore.io/#download)して Meshcore アプリを入手します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/MeshcoreAPP.png" alt="pir" width={300} height="auto" /></p>

#
`Connect` をクリックし、対象のデバイスを選択します。デフォルトのデバイス ID は `Meshcore-MAC Address` です。MAC アドレスはデバイスの背面で確認できます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/DeviceConnectAn.png" alt="pir" width={600} height="auto" /></p>

デフォルトの PIN コード `123456` を入力し、`Pair` をクリックしてデバイスを接続します。

:::tip
接続に失敗した場合は、スマートフォンの Bluetooth リストを開き、デバイスの `forget` または `Unpair` を実行してください。その後、再接続を試みます。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/Unpair.jpg" alt="pir" width={300} height="auto" /></p>
:::

### LoRa の設定

メッシュ経由で通信を開始するには、地域を設定する必要があります。この設定はデバイスが使用する周波数範囲を制御するため、使用する地域に応じて設定してください。


<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/SetRegion.png" alt="pir" width={600} height="auto" /></p>

その後、デバイスを再起動してください。再起動しないと設定が反映されません。

**地域一覧**

|**地域コード**|**説明**|**周波数範囲（MHz）**|**デューティサイクル（%）**|**出力制限（dBm）**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|未設定|該当なし|該当なし|該当なし|
|US|米国|902.0 - 928.0|100|30|
|EU_868|欧州連合 868 MHz|869.4 - 869.65|10|27|

デバイスの LoRa 地域を設定したら、必要に応じて[LoRa パラメーター](https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md#5-general)の設定に進むことができます。


## 詳細設定

### ウェブインターフェース経由で接続する（BLE）

1. [MeshCore ウェブアプリ](https://app.meshcore.nz/)を開き、**Settings** アイコンをクリックします。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue1.png" alt="pir" width={800} height="auto" /></p>

2. **BLE** タブを選択し、**Scan Now** をクリックします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue2.png" alt="pir" width={800} height="auto" /></p>

3. システムの Bluetooth ポップアップでデバイス（例：Meshcore-xxxxxx）を選択し、**Pair** をクリックします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue3.png" alt="pir" width={800} height="auto" /></p>

4. プロンプトが表示されたら、デフォルトの Bluetooth パスキー `123456` を入力し、**OK** をクリックします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue4.png" alt="pir" width={800} height="auto" /></p>

5. ステータスが接続済みに変わり、MeshCore の画面にノードが表示されるまで待ちます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue5.png" alt="pir" width={800} height="auto" /></p>

### GPS の設定

GPS を使用する場合は、有効に設定してください。 

アプリの `Position Settings` で GPS を有効にできます。 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/GPSConfig.png" alt="pir" width={300} height="auto" /></p>


## メッセージの送信

対応デバイスを2台お持ちで、近くに MeshCore ユーザーがあまりいない場合は、両方に BLE Companion ファームウェアを書き込むことで、近くの友人や家族と通信できます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/MeshCoreFramework.png" alt="pir" width={800} height="auto" /></p>

### アドバタイズ

MeshCore では、名前、位置、公開暗号鍵を手動でブロードキャストできます。これらのデータには、なりすましを防ぐための署名も付けられます。アドバタイズボタンをクリックすると、そのデータが LoRa でブロードキャストされます。MeshCore ではこれをアドバタイズと呼びます。アドバタイズには「ゼロホップ」と「フラッド」の2つの方法があります。

- **ゼロホップ**は、アドバタイズを受信可能なすべての相手にブロードキャストするだけです。
- **フラッド**は、ブロードキャストされたアドバタイズを、受信したすべてのリピーターが中継します。

アプリからアドバタイズを送信できます。また、デバイスのアドバタイズページから直接送信することもできます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/Advert.png" alt="pir" width={300} height="auto" /></p>

### 公開メッセージ

LoRa を設定すると、プライマリチャネルでメッセージを送信できます。同じ周波数帯を使用している近くのすべての人が受信できます。


### プライベートメッセージ

2台のデバイスは、互いのアドバタイズを両方が受信した場合にのみ接続を確立します。

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## FAQ

### ボタンのショートカット

X1 Companion ファームウェア（v1.18.0 以降）は、ボタンの複数回押しによるショートカットに対応しています。各押下は、前の押下から0.5秒以内に行う必要があります。

| ボタン操作 | 機能 |
| --- | --- |
| 2回押し | アドバタイズを送信 |
| 3回押し | 通知モードを切り替え：ブザー＋振動 → ブザーのみ → 振動のみ → サイレント |
| 4回押し | GPS のオン／オフを切り替え |
| 3秒間長押し（充電ケーブル接続時） | 強制リセット／DFU モードに移行 |

:::note
- 3回押すと、新しい通知モードがビープ音や振動で確認できるため、アプリを開かずにモードを切り替えられます。
- ボタンを4回以上押した場合は、常に4回押しとして扱われます。
- 長押し時の動作（再起動と DFU モード）の詳細については、[デバイスの再起動方法](#デバイスの再起動方法)を参照してください。
:::

### アラートと通知の動作

メッセージを受信すると、**アプリの接続状態にかかわらず**デバイスが振動します。受信メッセージのブザー音は**アプリが接続されていない場合**にのみ鳴るため、アプリとデバイスの両方で二重に通知されることはありません。

- 通知モードの変更は自動的に保存され、再起動後も維持されます。
- `Alerts: Silent` に切り替えた後（3回押し）は、確認のビープ音や振動はありません。もう一度3回押して `Alerts: Buzz+Vibe` に戻すと、再びビープ音と振動で確認できます。

### ステータス LED インジケーター

RGB ステータス LED は、デバイスの状態を異なる色で示します：

| LED の表示 | 意味 |
| --- | --- |
| 虹色に変化（約1.2秒） | 電源投入中 |
| 虹色に変化（約0.8秒） | 新しいメッセージを受信 |
| 緑色の短い点滅（4秒ごと） | 正常動作中 — すべて正常、未読メッセージなし |
| 青色の短い点滅 | アプリ接続中 |
| オレンジ色の点滅（4秒ごと） | 未読メッセージあり |
| 赤色の短い点滅 | バッテリー残量低下（3.5 V 未満） |
| オレンジ色の明滅 | 充電中（未読メッセージがない場合） |
| 緑色の弱い点灯 | 充電完了 |

複数の条件が該当する場合の優先順位：**赤（バッテリー残量低下） > オレンジ（未読） > 青（接続中） > 緑（正常動作中）**。充電状態の表示（明滅／緑色の点灯）は未読メッセージがない場合にのみ表示されるため、未読通知が隠れることはありません。

### バッテリーと充電

- アプリに表示されるバッテリー残量は、3.0 V（0%）から4.2 V（100%）まで線形に換算されます。
  - これは MeshCore Companion ファームウェアに適用されます。Meshtastic ファームウェアでは、代わりに[バッテリーマッピング](#バッテリーマッピング)に示す OCV ルックアップテーブルを使用します。
- バッテリー電圧が **3.5 V** を下回ると、ステータス LED が赤く点滅し始めます。赤い点滅を確認したら、デバイスを充電してください。
- 充電中は LED がオレンジ色に明滅し、充電が完了すると緑色に弱く点灯します（未読メッセージがない場合）。

### デバイス ID の確認方法

MAC アドレスの `last four digits` がデバイス ID です。

例えば、以下のデバイスのデバイス ID は `A0D4` です。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/MACAd.png" alt="pir" width={800} height="auto" /></p>


### デバイスの再起動方法

 ボタンを押し続けながら充電ケーブルを接続し、すぐにボタンを離します。

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260818150011.gif" alt="pir" width={300} height="auto" /></p>

 :::note
  ボタンを押し続けながら充電ケーブルを接続し、3秒以上押し続けると、デバイスが強制的に DFU モードに移行します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

   DFU モードを終了するには、ボタンを押し続けながら充電ケーブルを接続し、すぐにボタンを離します。

 :::

### メッセージを受信できないのはなぜですか？

デバイスが接続されているように見えてもメッセージを受信できない場合は、以下の項目を順番に確認してください：

1. **同じチャネル**：両方のデバイスで同じチャネルが選択されていることを確認します（グループチャネルの場合、チャネル名と事前共有鍵が完全に一致している必要があります）。
2. **同じ LoRa 地域／周波数**：両方のデバイスを同じ地域、つまり同じ周波数に設定する必要があります。[LoRa の設定](#LoRaの設定)を参照してください。
3. **通信範囲内**：MeshCore は見通しの良い環境に適した LoRa 通信を使用します。屋外の開けた場所では屋内よりもはるかに遠くまで届きます。壁、建物、地形によって通信範囲は大幅に狭まります。両方のデバイスを開けた場所に移動して、もう一度試してください。
4. **電波状況**：両方のデバイスの信号品質レポートを確認してください。[信号品質](#信号品質)を参照してください。信号が弱い場合は、最寄りのノードとの距離を広げるか、両端の間にリピーターを追加してください。

## トラブルシューティング

### ファームウェア更新の失敗／OTA 復旧

SenseCAP MeshTracker X1 が起動しない、応答しない、またはファームウェア更新後に白色 ⚪️ LED が点灯したままの場合、デバイスが DFU モードのままになっている可能性があります。以下を試してください：

1. 強制的に再起動して DFU モードを終了します。USB 充電ケーブルを取り外し、デバイスのボタンを押し続けながら USB 充電ケーブルを接続し、すぐにボタンを離します。ボタンを押し続けないでください。ケーブル接続後に3秒以上押し続けると、デバイスが再び強制的に DFU モードに移行します。
2. デバイスが正常に起動するか確認します。起動しない場合は、USB データケーブルでデバイスをコンピューターに接続し、[ファームウェアの書き込み](#ファームウェアの書き込み)ガイドに従って DFU モードに移行し、フラッシュを消去して MeshCore ファームウェアを再インストールします。
3. それでもデバイスを復旧できない場合は、[ブートローダーのインストール](#ブートローダーのインストール)に従ってブートローダーを再書き込みし、アプリケーションファームウェアを再インストールします。

ファームウェアの消去中や書き込み中は、強制的に再起動したり USB ケーブルを抜いたりしないでください。デバイスが DFU モードに移行できない場合や、コンピューターに認識されない場合は、テクニカルサポートにお問い合わせください。

### デバイスの電源が入らない

- 正常に動作することが確認済みの USB ケーブルを使用して、`charge the device` を1～2時間継続し、システムを起動するのに十分なバッテリー残量を確保してください。

- 充電後もデバイスが応答しない場合は、次の手順で `perform a hard reset` を実行します。USB ケーブルを抜きます。ボタンを押し続けながら USB ケーブルを接続し、すぐにボタンを離します。これによりシステムが強制的にリセットされます。

 - それでも解決しない場合は、USB ケーブルをコンピューターに接続します。デバイスのボタンを押し続けながらデバイスをコンピューターに接続し、PC にディスクが表示されるか確認します。表示された場合は、ブートローダーを再インストールします。

### デバイスが起動ループから抜け出せない

**症状：**

デバイスが繰り返し再起動し、シリアルポートの接続と切断が繰り返されます。

**解決方法：**

- ステップ1：手動で DFU モードへの移行を試みます。デバイスのボタンを押し続けながら、USB ケーブルでデバイスをコンピューターに**素早く**接続し、白色 ⚪️ LED が点灯するまでボタンを押し続けます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

白色 LED が点灯したままになれば、デバイスは DFU モードです。

:::note
DFU モードに正常に移行するには、この操作を素早く行う必要があります。複数回試す必要がある場合があります。
:::

- ステップ2：フラッシュを消去

- ステップ3：ファームウェアを書き込み

### ブートローダーのインストール


- [ブートローダーのダウンロード](https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/Bootloader.zip)

:::danger note
ブートローダーを書き込む際は、ケーブルが安定して接続されていることを確認し、書き込み中は**絶対に**取り外さないでください。
:::

**ステップ 1：Adafruit-nrfutil のインストール**

Windows ユーザーは、「Win」キーと「r」キーを押し、表示されたウィンドウに「cmd」と入力して「Enter」を押します。これでコマンドラインを開けます。

Mac ユーザーは、「Command」キーと「Space」キーを押して Spotlight を開きます。次に「termial」と入力し、「Return」を押します。これでコマンドラインを開けます。

**前提条件**

- [Python3](https://www.python.org/downloads/)
- [pip3](https://pip.pypa.io/en/stable/installation/)

コマンドラインで、Python と pip が正常にインストールされているか確認します。

```
python --version
```

```
python -m pip --version
```

「Python xxx」と「pip xxx」が表示されるはずです。表示されない場合は、Python を再度インストールしてください。

最新版をインストールするには、次の方法を推奨します：

```
pip3 install --user adafruit-nrfutil
```

インストールパスを確認します：

```
python -m pip show adafruit-nrfutil
```

インストール先は次のとおりです：

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/location.png" alt="pir" width={600} height="auto" /></p>

Windows ユーザーは、パスを手動で追加する必要がある場合があります。前の手順で表示されたインストール先をコピーし、次のように追加します：

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/AddPath.png" alt="pir" width={1000} height="auto" /></p>

**ステップ 2：ポート番号の確認**

デバイスを PC に接続し、ポート番号を確認します。

Windows ユーザーは、デバイスマネージャーを開いて `port` に移動します。デバイスの接続後に新しく表示されたポート番号が、デバイスのポート番号です。

Mac ユーザーの場合の例：
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/usb-port.png" alt="pir" width={600} height="auto" /></p>

Windows ユーザーの場合の例：
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Port.png" alt="pir" width={400} height="auto" /></p>

**ステップ 3：ブートローダーの書き込み**

ターミナルまたはコマンドプロンプトで、ダウンロードしたブートローダーの ZIP パッケージがあるディレクトリに移動し、デバイスの正しいポートに置き換えて次のコマンドを実行します：

- **Windows の場合**：

```
adafruit-nrfutil --verbose dfu serial --package Bootloader.zip -p COMxx -b 115200 --singlebank --touch 1200
```

COMXX をお使いの COM 番号に変更してください。例えば、デバイスが com6 に接続されている場合は、コマンドを次のように変更します：

`adafruit-nrfutil --verbose dfu serial --package Bootloader.zip -p **COM6** -b 115200 --singlebank --touch 1200`

 このコマンドを入力すると、ポート番号が変わるデバイスもあります。インストールに失敗した場合は、ポート番号を再度確認してください。

- **その他の場合**：

```
adafruit-nrfutil --verbose dfu serial --package Bootloader.zip -p /dev/tty.SLAB_USBtoUART -b 115200 --singlebank --touch 1200
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/flash-success.png" alt="pir" width={800} height="auto" /></p>

上記の手順が完了したら、こちらの[手順](https://wiki.seeedstudio.com/ja/sensecap_meshtracker_x1_meshcore/#ファームウェアの書き込み)に従ってアプリケーションファームウェアを書き込むことができます。


**2) デバイスが DFU モードに入れないが、シリアルポートは検出される**。

- シリアルポートツールを開きます

- ボーレートを `1200` に設定します。

- デバイスを接続します。
   接続すると、ランプが短く点滅します。ランプが点灯したままになるまで繰り返してください。点灯したままになれば、デバイスは DFU モードに戻れます。その後、[ブートローダーの書き込み](https://wiki.seeedstudio.com/ja/sensecap_meshtracker_x1_meshcore/#ブートローダーのインストール) -> [フラッシュの消去](https://wiki.seeedstudio.com/ja/sensecap_meshtracker_x1_meshcore/#ファームウェアの書き込み) -> [ファームウェアの書き込み](https://wiki.seeedstudio.com/ja/sensecap_meshtracker_x1_meshcore/#ファームウェアの書き込み)を行います。

**3) デバイスが DFU モードに入れず、シリアルポートも表示されない**

- デバイスのボタンを長押しし、充電ケーブルを接続してから、すぐにボタンを離します。PC にディスクが表示されると、シリアルポートが表示される場合があります。

- それでも解決しない場合は、充電ケーブルを外し、バッテリーが完全に放電するまで数日間デバイスを放置してください。その後、充電ケーブルを接続し、再度ペアリングを試してください。

**4) 上記のいずれの手順でも解決しない場合は、テクニカルサポートにお問い合わせください：support@sensecapmx.com**

 ### デバイスの電源が自動的に切れる

- **現象の説明**

 - デバイスの電源を入れると、しばらくして自動的に電源が切れるか、再起動します。
 - シリアルポートのログがしばらく出力された後、停止しました。

 これは、メッセージの送信処理が完了していないときや設定中などに、デバイスを手動で強制的に再起動または電源オフにしたことが原因である可能性があります。

- **トラブルシューティング**

 [こちらをクリック](https://wiki.seeedstudio.com/ja/sensecap_meshtracker_x1_meshcore/#ファームウェアの書き込み)して、フラッシュの消去を実行してください。


### 信号品質

  - **SNR** は通信リンクの品質を示します。正常なデバイスは通常、-7 dB を超える値で動作します。SNR が -10 dB 未満のデバイスは、性能が低いことを示します。

  - **RSSI** はデバイスとその周囲の環境の両方によって決まります。正常なデバイスは通常、-110 dBm を超える値で動作します。RSSI が -115 dBm 未満のデバイスは、性能が低いと見なされます。

      最良の信号状態を得るため、干渉が少なく、障害物のない開けた場所でデバイスを使用してください。

### バッテリーマッピング

```bash
#define OCV_ARRAY 4290, 4118, 4002, 3889, 3798, 3728, 3677, 3643, 3594, 3500, 3100
```

## テクニカルサポートと製品に関するディスカッション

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
