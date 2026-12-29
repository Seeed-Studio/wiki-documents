---
description: MeshCore 向け SenseCAP MeshTracker X1 の入門ガイド。デバイスの取り付け、ファームウェアの書き込み、デバイスの接続について説明します。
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
updatedAt: '2026-12-16'
url: https://wiki.seeedstudio.com/ja/sensecap_meshtracker_x1_meshcore/
---

<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/cdn-cgi/image/format=auto%2Cwidth=640%2Cquality=75/media/catalog/product/1/-/1-1100019795-sensecap-meshtracker-x1-for-meshcore.jpeg" alt="pir" width={900} height="auto" /></p>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/SenseCAP-MeshTracker-X1-for-Meshcore-p-7047.html?qid=fxlglhxr_1797387019462&c_event_medium=search%3A%3Aquick_search" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 </font></span></strong>
    </a>
</div>

## ファームウェアの書き込み

<Tabs defaultValue="usb">
<TabItem value="usb" label="USB">

<Tabs>
<TabItem value="111" label="ウェブフラッシャー経由">

USB ケーブルでデバイスをコンピューターに接続します。

:::warning
データ転送中は USB ケーブルを接続したままにしてください。接続を解除すると、デバイスが損傷するおそれがあります。
:::

[Meshcore Web Flasher](https://meshcore.io/flasher) にアクセスします。

`Community Firmware` グループで `Seeed Studio SenseCAP MeshTracker X1` を選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/ScreenShot_2026-08-17_144406_980.png" alt="pir" width={800} height="auto" /></p>

`Companion Bluetooth` を選択します。Bluetooth コンパニオンファームウェアを書き込んだデバイスは、アプリに接続できます。別のファームウェアを書き込む場合は、[こちら](https://docs.meshcore.io/)をクリックしてチュートリアルを参照してください。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/X1Selection.png" alt="pir" width={800} height="auto" /></p>

**ステップ1 フラッシュの消去**

`Enter DFU Mode` をクリックし、「nRF xxx」または「TinyUSB」という名前のシリアルポートを選択します。次に `Erase Flash` をクリックし、シリアルポートを選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/X1Selection.png" alt="pir" width={800} height="auto" /></p>

`Erase Flash` をクリックしても反応がない場合は、`Enter DFU` をもう一度クリックしてから `Erase Flash` をクリックし、DFU モードに正常に入ったことを確認します。

「Flashing erase firmware:100%」と表示されたら、デバイスの消去は正常に完了しています。

<p style={{textAlign: 'center'}}><img src=" https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/FlashEraseSuccess.png" alt="pir" width={800} height="auto" /></p>

**ステップ2 ファームウェアの書き込み**

`Enter DFU Mode` をクリックし、「nRF xxx」または「TinyUSB」という名前のシリアルポートを選択します。次に `Flash` をクリックし、シリアルポートを選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/X1Selection.png" alt="pir" width={800} height="auto" /></p>

`Flash` をクリックしても反応がない場合は、`Enter DFU` をもう一度クリックしてから `Flash` をクリックし、DFU モードに正常に入ったことを確認します。

進行状況バーが完全に埋まると、書き込みは完了です。その後、デバイスは自動的に再起動します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/FlashProgress.png" alt="pir" width={800} height="auto" /></p>

</TabItem>

<TabItem value="222" label="ドラッグ＆ドロップ">
USB ケーブルでデバイスをコンピューターに接続します。

:::warning
データ転送中は USB ケーブルを接続したままにしてください。接続を解除すると、デバイスが損傷するおそれがあります。
:::

[Meshcore Web Flasher](https://meshcore.io/flasher) にアクセスします。

`Community Firmware` グループで `Seeed Studio SenseCAP MeshTracker X1` を選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/ScreenShot_2026-08-17_144406_980.png" alt="pir" width={800} height="auto" /></p>

`Companion Bluetooth` を選択します。Bluetooth コンパニオンファームウェアを書き込んだデバイスは、アプリに接続できます。別のファームウェアを書き込む場合は、[こちら](https://docs.meshcore.io/)をクリックしてチュートリアルを参照してください。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/BluetoothCompanion.png" alt="pir" width={800} height="auto" /></p>

**ステップ1 フラッシュの消去**

UF2 ファイルをダウンロードします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/EraseFirmware.png" alt="pir" width={800} height="auto" /></p>

手動で DFU モードに入ります。デバイスのボタンを長押しし、USB ケーブルでデバイスをコンピューターに**素早く**接続します。白い ⚪️ LED が点灯するまでボタンを押し続けます。

:::warning
DFU モードに正常に入るには、この操作を素早く行う必要があります。複数回試す必要がある場合があります。
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

10～15 秒後に `X1` という名前のディスクが表示されます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/X1Driver.png" alt="pir" width={800} height="auto" /></p>

ダウンロードした UF2 ファイルを、表示されたディスクにドラッグします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/EraseDragDisk.png" alt="pir" width={800} height="auto" /></p>

ファームウェアの書き込みが正常に完了すると、ディスクは表示されなくなります。この時点ではデバイスにファームウェアがないため、自動的には再起動しません（`NOT`）。

**ステップ2 ファームウェアの書き込み**

最新のファームウェアバージョンを選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/VersionSelection.png" alt="pir" width={500} height="auto" /></p>

UF2 ファイルをダウンロードします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/Firmwareuf2.png" alt="pir" width={500} height="auto" /></p>

手動で DFU モードに入ります。デバイスのボタンを長押しし、USB ケーブルでデバイスをコンピューターに**素早く**接続します。白い ⚪️ LED が点灯するまでボタンを押し続けます。

:::warning
DFU モードに正常に入るには、この操作を素早く行う必要があります。複数回試す必要がある場合があります。
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

10～15 秒後に `X1` という名前のディスクが表示されます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/X1Driver.png" alt="pir" width={800} height="auto" /></p>

ダウンロードした UF2 ファイルを、表示されたディスクにドラッグします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/UF2FirmwareDrag.png" alt="pir" width={800} height="auto" /></p>

ファームウェアの書き込みが正常に完了すると、ディスクは表示されなくなります。この時点ではデバイスにファームウェアがないため、デバイスは自動的に再起動します。

</TabItem>
</Tabs>

</TabItem>

<TabItem value="ota" label="OTA">

**nRF Device Firmware Update** を使用して、MeshCore の **Companion Bluetooth** ファームウェアを無線でインストールします。充電済みで Bluetooth から検出できる X1 を用意してください。

1. [MeshCore のリリースページ](https://github.com/meshcore-dev/MeshCore/releases)を開き、**Companion** のリリースを選択します。**Assets** を展開し、必要に応じて **Show all assets** を選択します。

   <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/meshcore-assets.png" alt="Expand Assets on the GitHub release page" width={940} height="auto" /></p>

2. X1 の Bluetooth パッケージをスマートフォンに保存します。`MeshTracker_X1_companion_radio_ble-` の後にビルド番号と `.zip` が続くファイルを探します。例：`MeshTracker_X1_companion_radio_ble-v1.17.1-d929643.zip`。**ZIP ファイルは展開しないでください。** USB、リピーター、ルームサーバーのビルドは選択しないでください。

   <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/meshcore-zip.png" alt="The underlined ZIP is the firmware download for this example" width={940} height="auto" /></p>

3. X1 の Bluetooth 名を控え、コンパニオンアプリから切断します。以下のスマートフォンに対応する手順に従ってください。

<Tabs defaultValue="android">
<TabItem value="android" label="Android">

[Google Play](https://play.google.com/store/apps/details?id=no.nordicsemi.android.dfu) から Nordic Semiconductor の **nRF Device Firmware Update** をインストールします。Bluetooth をオンにし、アプリによる近くのデバイスのスキャンを許可します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_OTA_APP.png" alt="nRF Device Firmware Update by Nordic Semiconductor in the App Store" width={420} height="auto" /></p>

1. **nRF Device Firmware Update** を開きます。**File** の横にある **Select** をタップし、MeshCore の Bluetooth ZIP ファイルを選択します。
2. **Device** の横にある **Select** をタップし、現在の Bluetooth 名で X1 を選択します。
3. **Upload** をタップします。X1 が DFU モードに入り、アップロードが始まるまでアプリを開いたままにします。**Completed** と表示されるまでスマートフォンを近くに置いてください。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_Android_MeshCore.jpg" alt="Android showing Completed for the MeshCore Bluetooth ZIP" width={320} height="auto" /></p>

</TabItem>

<TabItem value="ios" label="iOS">

[App Store](https://apps.apple.com/us/app/nrf-device-firmware-update/id1624454660) から Nordic Semiconductor の **nRF Device Firmware Update** をインストールします。Bluetooth をオンにし、アプリによる近くのデバイスのスキャンを許可します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_OTA_APP.png" alt="nRF Device Firmware Update by Nordic Semiconductor in the App Store" width={420} height="auto" /></p>

iPhone では、**X1 が DFU モードに入り、ファームウェアのアップロードが始まる前に** Bluetooth のペアリングを更新します。

1. **nRF Device Firmware Update** を開きます。**File → Select** をタップし、MeshCore Bluetooth の ZIP ファイルを選択します。**Device → Select** をタップし、`MeshCore-2` などの現在の名前で X1 を選択します。
2. **Upload** をタップします。**Bootloader enabled** の横に緑色のチェックマークが表示され、**Initializing DFU…** というメッセージが表示されるまで待ちます。この時点で iOS のアプリスイッチャーを開き、**nRF Device Firmware Update** のカードを上にスワイプしてアプリを強制終了します。X1 の電源は入れたままにします。

   <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_IOS_Enter_DFU_then_clear_the_app.png" alt="Bootloader enabled and Initializing DFU before closing the iOS app" width={320} height="auto" /></p>

:::warning
**Uploading firmware…** または転送率がすでに表示されている場合は、転送が完了するまで待ちます。転送中はアプリを強制終了したり、デバイスの登録を解除したり、X1 の電源を切ったりしないでください。
:::

3. **Settings → Bluetooth** を開きます。X1 の横にある情報ボタン **ⓘ** をタップし、**Forget This Device** を選択してから **Forget Device** で確定します。これにより保存されたペアリングが消去され、iOS がブートローダーに接続できるようになります。

   <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_OTA_IOS_Forget_Device.png" alt="Forget This Device and confirm Forget Device for MTX1_DFU" width={320} height="auto" /></p>

4. **nRF Device Firmware Update** を再度開きます。必要に応じて同じ ZIP ファイルを再選択します。**Device → Select** をタップし、**`X1DFU`** を選択します。例の X1 は **`MTX1_DFU`** と表示されています。お使いのトラッカーの DFU エントリを選択してください。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_OTA_ING.png" alt="Firmware uploading to MTX1_DFU on iPhone" width={320} height="auto" /></p>

5. もう一度 **Upload** をタップします。**DFU initialized**、続いて **Uploading firmware…** が表示されるまで待ちます。**Completed** が表示されるまで、スマートフォンをスリープさせず、アプリを開いたままにします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_OTA_IOS_Succeed.png" alt="All four progress indicators checked on iPhone" width={320} height="auto" /></p>

</TabItem>
</Tabs>

**更新の確認**

**Completed** が表示されたら、X1 が再起動するまで待ちます。MeshCore を開いてトラッカーに再接続し、求められた場合は再度ペアリングして、ファームウェアのバージョンを確認します。X1 が再起動しない場合は、[ファームウェア更新の失敗 / OTA 復旧](#トラブルシューティング)に従ってください。

</TabItem>
</Tabs>

## 設定

### デバイスの電源を入れる

ボタンを押して電源を入れます。LED が点灯し、上昇音のメロディーが鳴ります。

### デバイスの電源を切る

ボタンを3秒間押して電源を切ります。LED が消灯し、下降音のメロディーが鳴ります。

:::tip
ボタンを押してもデバイスが反応しない場合は、まず充電してください。急速充電器は使用しないでください。
:::

### アプリへの接続

Google Store または Apple Store からダウンロードします。または、[こちらをクリック](https://meshcore.io/#download)して Meshcore アプリを入手します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/MeshcoreAPP.png" alt="pir" width={300} height="auto" /></p>

#
`Connect` をクリックし、対象のデバイスを選択します。デフォルトのデバイス ID は `Meshcore-MAC Address` です。MAC アドレスはデバイスの背面で確認できます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/DeviceConnectAn.png" alt="pir" width={600} height="auto" /></p>

デフォルトの PIN コード `123456` を入力し、`Pair` をクリックしてデバイスに接続します。

:::tip
接続に失敗した場合は、スマートフォンの Bluetooth デバイス一覧を開き、デバイスを `forget` または `Unpair` してください。その後、再接続を試みます。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/Unpair.jpg" alt="pir" width={300} height="auto" /></p>
:::

### LoRa の設定

メッシュ通信を開始するには、地域を設定する必要があります。この設定によってデバイスが使用する周波数帯域が決まるため、使用する地域に合わせて設定してください。


<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/SetRegion.png" alt="pir" width={600} height="auto" /></p>

その後、デバイスを再起動してください。再起動しないと設定は反映されません。

**地域一覧**

|**地域コード**|**説明**|**周波数範囲（MHz）**|**デューティサイクル（%）**|**出力制限（dBm）**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|未設定|該当なし|該当なし|該当なし|
|US|米国|902.0 - 928.0|100|30|
|EU_868|欧州連合 868 MHz|869.4 - 869.65|10|27|

デバイスの LoRa 地域を設定したら、必要に応じて[LoRa パラメーター](https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md#5-general)を設定できます。


## 詳細設定

### ウェブインターフェース経由で接続する（BLE）

1. [MeshCore ウェブアプリ](https://app.meshcore.nz/)を開き、**Settings** アイコンをクリックします。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue1.png" alt="pir" width={800} height="auto" /></p>

2. **BLE** タブを選択し、**Scan Now** をクリックします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue2.png" alt="pir" width={800} height="auto" /></p>

3. システムの Bluetooth ポップアップでデバイス（例：Meshcore-xxxxxx）を選択し、**Pair** をクリックします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue3.png" alt="pir" width={800} height="auto" /></p>

4. 求められたら、デフォルトの Bluetooth パスキー `123456` を入力し、**OK** をクリックします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue4.png" alt="pir" width={800} height="auto" /></p>

5. ステータスが接続済みに変わり、MeshCore の画面にノードが表示されるまで待ちます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue5.png" alt="pir" width={800} height="auto" /></p>

### GPS の設定

GPS を使用する場合は、有効に設定してください。 

アプリの `Position Settings` で GPS を有効にできます。 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/GPSConfig.png" alt="pir" width={300} height="auto" /></p>


## メッセージの送信

対応デバイスを2台持っていて、近くに MeshCore ユーザーがあまりいない場合は、両方に BLE Companion ファームウェアを書き込むことで、近くの友人や家族とデバイスを使って通信できます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/MeshCoreFramework.png" alt="pir" width={800} height="auto" /></p>

### アドバート

MeshCore では、名前、位置、公開暗号鍵を手動でブロードキャストできます。これらのデータには、なりすましを防ぐための署名も付けられます。アドバートボタンをクリックすると、そのデータが LoRa でブロードキャストされます。MeshCore ではこれをアドバートと呼びます。アドバートには「ゼロホップ」と「フラッド」の2つの方法があります。

- **ゼロホップ**では、アドバートが受信可能なすべての相手にブロードキャストされ、それで終了します。
- **フラッド**では、アドバートがブロードキャストされた後、それを受信したすべてのリピーターによって中継されます。

アプリからアドバートを送信できます。また、デバイスのアドバート画面から直接送信することもできます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/Advert.png" alt="pir" width={300} height="auto" /></p>

### 公開メッセージ

LoRa を設定すると、プライマリチャネルでメッセージを送信できます。同じ周波数帯を使用している近くのすべての人が受信できます。


### プライベートメッセージ

2台のデバイスは、互いのアドバートを両方が受信した場合にのみ接続を確立します。

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## よくある質問

### ボタンのショートカット

X1 Companion ファームウェア（v1.18.0 以降）は、ボタンの複数回押しによるショートカットに対応しています。各クリックは前のクリックから0.5秒以内に行う必要があります。

| ボタン操作 | 機能 |
| --- | --- |
| 2回押し | アドバートを送信 |
| 3回押し | 通知モードを切り替え：ブザー＋振動 → ブザーのみ → 振動のみ → サイレント |
| 4回押し | GPS のオン / オフを切り替え |
| 3秒間長押し（充電ケーブル接続時） | 強制リセット / DFU モードに移行 |

:::note
- 3回押すと、新しい通知モードがビープ音や振動で確認できるため、アプリを開かずにモードを切り替えられます。
- ボタンを4回以上押した場合は、常に4回押しとして扱われます。
- 長押し時の動作（再起動と DFU モード）の詳細については、[デバイスの再起動方法](#デバイスの再起動方法)を参照してください。
:::

### アラートと通知の動作

メッセージが届くと、**アプリの接続状態にかかわらず**デバイスが振動します。着信メッセージのブザーメロディーは**アプリが接続されていない場合**にのみ鳴るため、アプリとデバイスの両方から重複して通知されることはありません。

- 通知モードの変更は自動的に保存され、再起動後も維持されます。
- `Alerts: Silent` に切り替えると（3回押し）、確認のビープ音や振動はありません。もう一度3回押して `Alerts: Buzz+Vibe` に戻すと、再びビープ音と振動で確認できます。

### ステータス LED インジケーター

RGB ステータス LED は、異なる色でデバイスの状態を示します：

| LED の表示 | 意味 |
| --- | --- |
| 虹色に変化（約1.2秒） | 電源投入中 |
| 虹色に変化（約0.8秒） | 新しいメッセージを受信 |
| 緑色の短い点滅（4秒ごと） | 正常な動作表示 — すべて正常、未読メッセージなし |
| 青色の短い点滅 | アプリ接続中 |
| オレンジ色の点滅（4秒ごと） | 未読メッセージあり |
| 赤色の短い点滅 | バッテリー残量低下（3.5 V 未満） |
| オレンジ色の明滅 | 充電中（未読メッセージがない場合） |
| 暗い緑色の点灯 | 充電完了 |

複数の条件が該当する場合の優先順位：**赤（バッテリー残量低下）> オレンジ（未読）> 青（接続済み）> 緑（ハートビート）**。充電表示（緑の明滅／点灯）は未読メッセージがない場合にのみ表示されるため、未読通知が隠れることはありません。

### バッテリーと充電

- アプリに表示されるバッテリー残量は、3.0 V（0%）から4.2 V（100%）まで線形に換算されます。
  - これは MeshCore Companion ファームウェアに適用されます。Meshtastic ファームウェアでは、代わりに[バッテリー残量の換算](#バッテリー残量の換算)に示す OCV ルックアップテーブルを使用します。
- バッテリー電圧が **3.5 V** を下回ると、ステータス LED が赤く点滅し始めます。赤い点滅を確認したら、デバイスを充電してください。
- 充電中は LED がオレンジ色に明滅し、満充電になると緑色に暗く点灯します（未読メッセージがない場合）。

### デバイス ID の確認方法

MAC アドレスの`last four digits`がデバイス ID です。

例えば、以下のデバイスの ID は `A0D4` です。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/MACAd.png" alt="pir" width={800} height="auto" /></p>


### デバイスの再起動方法

 ボタンを長押ししながら充電ケーブルを接続し、すぐにボタンを離します。

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260818150011.gif" alt="pir" width={300} height="auto" /></p>

 :::note
  ボタンを長押ししながら充電ケーブルを接続し、3秒以上押し続けると、デバイスは強制的に DFU モードに入ります。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

   DFU モードを終了するには、ボタンを長押ししながら充電ケーブルを接続し、すぐにボタンを離します。

 :::

### デバイスが起動不能に見える場合

再起動後にデバイスが応答しなくなり、LED が点灯せず、コンピューターでもシリアルポートが検出されない場合は、MeshCore v1.18.0 の既知の問題が原因である可能性があります。連絡先リストが容量を超え、`Overwrite Oldest` が有効になっていると、デバイスが起動しません。この問題は [v1.19.0](https://github.com/meshcore-dev/MeshCore/pull/3782) で修正されています。デバイスを復旧するには、まず手動で DFU モードに入ります。ボタンを長押ししながら USB ケーブルでデバイスをコンピューターに接続し、白色 LED が点灯し続けるまでボタンを押し続けます。

**方法1：ファームウェアを更新する**

[MeshCore Web Flasher](https://flasher.meshcore.io/) で `Seeed Studio SenseCAP MeshTracker X1` を選択し、`Companion Bluetooth` ファームウェアを v1.19.0 以降に更新します。既存のデータを可能な限り保持するため、`Erase Flash` は実行しないでください。

**方法2：消去して再書き込みする**

それでもデバイスが起動しない場合は、再度手動で DFU モードに入り、Web Flasher で `Erase Flash` をクリックします。消去が完了したら、再び DFU モードに入り、`Companion Bluetooth` ファームウェア（v1.19.0 以降）をインストールします。

:::warning
フラッシュを消去すると、デバイスの識別情報、連絡先、設定が削除される場合があります。
:::

それでもデバイスを復旧できない場合は、[テクニカルサポート](#テクニカルサポートと製品に関するディスカッション)にお問い合わせください。

### メッセージを受信できないのはなぜですか？

デバイスが接続されているように見えるのにメッセージを受信できない場合は、以下を順番に確認してください。

1. **同じチャンネル**：両方のデバイスで同じチャンネルが選択されていることを確認します（グループチャンネルの場合、チャンネル名と事前共有鍵が完全に一致している必要があります）。
2. **同じ LoRa 地域／周波数**：両方のデバイスを同じ地域に設定し、同じ周波数を使用する必要があります。[LoRa の設定](#LoRa-の設定)を参照してください。
3. **通信範囲内**：MeshCore は見通しの良い環境に適した LoRa 通信を使用します。屋外の開けた場所では屋内よりもはるかに遠くまで届きますが、壁、建物、地形によって通信範囲は大幅に狭まります。両方のデバイスを開けた場所に移動して、もう一度お試しください。
4. **電波状況**：両方のデバイスで信号品質レポートを確認してください。[信号品質](#信号品質)を参照してください。信号が弱い場合は、ノード同士を近づけるか、間にリピーターを追加してください。

### 相手が私のアドバタイズを受信できないのに、私は相手のアドバタイズを受信できるのはなぜですか？

別のノードのアドバタイズを定期的に受信できるのに、相手がこちらのアドバタイズをほとんど受信できない場合は、**非対称リンク**が発生している可能性があります。送信電力の違いや一方の受信機付近の干渉により、片方向の通信の信頼性が低下することがあります。アドバタイズを一度受信できなかっただけでは、ハードウェアの故障とは判断できません。

1. 両方の無線機の周波数、帯域幅、拡散率、符号化率を一致させます。
2. 開けた場所で近距離に置き、交互に**ゼロホップのアドバタイズ**を送信します。それぞれの側で新しいアドバタイズを確認します。フラッドアドバタイズはリピーターを経由するため、直接リンクの確認には使用できません。
3. 元の距離で繰り返します。一方の無線機だけがアドバタイズを受信できない場合は、アンテナを高くするか、その無線機を干渉源から離して再度お試しください。

## トラブルシューティング

### ファームウェア更新の失敗／OTA 復旧

ファームウェア更新後に SenseCAP MeshTracker X1 が起動しない、応答しない、または白色 ⚪️ LED が点灯し続ける場合、デバイスが DFU モードのままになっている可能性があります。以下をお試しください。

1. 強制的に再起動して DFU モードを終了します。USB 充電ケーブルを取り外し、デバイスのボタンを長押ししながら USB 充電ケーブルを接続し、すぐにボタンを離します。ボタンを押し続けないでください。ケーブル接続後に3秒以上押し続けると、デバイスは再び強制的に DFU モードに入ります。
2. デバイスが正常に起動するか確認します。起動しない場合は、USB データケーブルでデバイスをコンピューターに接続し、[ファームウェアの書き込み](#ファームウェアの書き込み)ガイドに従って DFU モードに入り、フラッシュを消去して MeshCore ファームウェアを再インストールします。
3. それでもデバイスを復旧できない場合は、[ブートローダーのインストール](#ブートローダーのインストール)に従ってブートローダーを再書き込みし、アプリケーションファームウェアを再インストールします。

ファームウェアの消去中や書き込み中は、強制的に再起動したり、USB ケーブルを抜いたりしないでください。デバイスが DFU モードに入らない場合やコンピューターに検出されない場合は、テクニカルサポートにお問い合わせください。

### デバイスの電源が入らない

- 正常に動作することが確認済みの USB ケーブルを使用して`charge the device`を1～2時間続け、システムを起動するのに十分なバッテリー残量を確保します。

- 充電後もデバイスが応答しない場合は、次の手順で`perform a hard reset`を実行します。USB ケーブルを抜きます。ボタンを長押ししながら USB ケーブルを接続し、すぐにボタンを離します。これによりシステムが強制的にリセットされます。

 - それでも解決しない場合は、USB ケーブルをコンピューターに接続します。デバイスのボタンを押しながらデバイスをコンピューターに接続し、PC にディスクが表示されるか確認します。表示された場合は、ブートローダーを再インストールします。

### デバイスが起動ループから抜け出せない

**説明：**

デバイスが繰り返し再起動し、シリアルポートの接続と切断が繰り返されます。

**解決方法：**

- ステップ1：手動で DFU モードに入ります。デバイスのボタンを長押ししながら、USB ケーブルでデバイスをコンピューターに**素早く**接続し、白色 ⚪️ LED が点灯するまでボタンを押し続けます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

白色 LED が点灯し続けていれば、デバイスは DFU モードです。

:::note
DFU モードに入るには、この操作を素早く行う必要があります。複数回試す必要がある場合があります。
:::

- ステップ2：フラッシュを消去する

- ステップ3：ファームウェアを書き込む

### ブートローダーのインストール


- [ブートローダーのダウンロード](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BootloaderX1.zip)

:::danger note
ブートローダーを書き込む際は、ケーブルが安定して接続されていることを確認し、書き込み中は**絶対に**取り外さないでください。
:::

**ステップ1：Adafruit-nrfutil のインストール**

Windows をお使いの場合は、"Win" キーと "r" キーを押し、表示されたウィンドウに "cmd" と入力して "Enter" を押します。これでコマンドラインを開けます。 

Mac をお使いの場合は、"Command" キーと "Space" キーを押して Spotlight を開きます。次に "termial" と入力し、"Return" を押します。これでコマンドラインを開けます。 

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

すると "Python xxx" と "pip xxx" が表示されます。表示されない場合は、Python を再度インストールしてください。

最新版をインストールするには、次の方法を推奨します。

```
pip3 install --user adafruit-nrfutil
```

インストールパスを確認します。

```
python -m pip show adafruit-nrfutil
```

これがインストール先です。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/location.png" alt="pir" width={600} height="auto" /></p>

Windows をお使いの場合は、パスを手動で追加する必要がある場合があります。前の手順で表示されたインストール先をコピーし、次のように追加します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/AddPath.png" alt="pir" width={1000} height="auto" /></p>

**ステップ2：ポート番号を確認する**

デバイスを PC に接続し、ポート番号を確認します。

Windows をお使いの場合は、デバイスマネージャーを開いて `port` に移動します。デバイスの接続後に新しく表示されたポート番号が、デバイスのポート番号です。

Mac の場合の例：
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/usb-port.png" alt="pir" width={600} height="auto" /></p>

Windows の場合の例：
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Port.png" alt="pir" width={400} height="auto" /></p>

**ステップ3：ブートローダーを書き込む**

ターミナルまたはコマンドプロンプトで、ダウンロードしたブートローダーの ZIP パッケージがあるディレクトリに移動し、デバイスの正しいポートに置き換えて次のコマンドを実行します。

- **Windows の場合**：

```
adafruit-nrfutil --verbose dfu serial --package BootloaderX1.zip -p COMxx -b 115200 --singlebank --touch 1200
```

COMXX をお使いの COM 番号に変更してください。例えば、デバイスが com6 に接続されている場合は、コマンドを次のように変更します：

`adafruit-nrfutil --verbose dfu serial --package BootloaderX1.zip -p **COM6** -b 115200 --singlebank --touch 1200`

 このコマンドを入力すると、ポート番号が変わるデバイスもあります。インストールに失敗した場合は、ポート番号をもう一度確認してください。

- **その他の場合**：

```
adafruit-nrfutil --verbose dfu serial --package BootloaderX1.zip -p /dev/tty.SLAB_USBtoUART -b 115200 --singlebank --touch 1200
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/flash-success.png" alt="pir" width={800} height="auto" /></p>

上記の手順が完了したら、こちらの[手順](https://wiki.seeedstudio.com/ja/sensecap_meshtracker_x1_meshcore/#ファームウェアの書き込み)に従ってアプリケーションファームウェアを書き込むことができます。


**2) デバイスが DFU モードに入れないが、シリアルポートは検出される**。

- シリアルポートツールを開きます

- ボーレートを `1200` に設定します。

- デバイスを接続します。
   接続するとライトが短く点滅します。ライトが点灯したままになるまで繰り返してください。点灯したままになれば、デバイスが DFU モードに戻れることを意味します。その後、[ブートローダーを書き込み](https://wiki.seeedstudio.com/ja/sensecap_meshtracker_x1_meshcore/#ブートローダーのインストール) -> [フラッシュを消去](https://wiki.seeedstudio.com/ja/sensecap_meshtracker_x1_meshcore/#ファームウェアの書き込み) -> [ファームウェアを書き込み](https://wiki.seeedstudio.com/ja/sensecap_meshtracker_x1_meshcore/#ファームウェアの書き込み)ます。

**3) デバイスが DFU モードに入れず、シリアルポートも表示されない**

- デバイスのボタンを押したまま充電ケーブルを接続し、すぐにボタンを放します。PC にディスクが表示されると、シリアルポートが表示される場合があります。

- それでも解決しない場合は、充電ケーブルを外し、バッテリーが完全に放電するまで数日間デバイスを放置してから、充電ケーブルを接続して再度ペアリングを試してください。

**4) 上記のいずれの手順でも解決しない場合は、テクニカルサポートにお問い合わせください：support@sensecapmx.com**

 ### デバイスの電源が自動的に切れる

- **現象の説明**

 - デバイスの電源を入れると、しばらくして自動的に電源が切れるか、再起動します。 
 - シリアルポートのログがしばらく出力された後、停止しました。

 これは、メッセージの送信処理が完了していない、設定中であるなどの状態で、デバイスを手動で強制的に再起動または電源オフにしたことが原因である可能性があります......

- **トラブルシューティング**

 [こちらをクリック](https://wiki.seeedstudio.com/ja/sensecap_meshtracker_x1_meshcore/#ファームウェアの書き込み)して、フラッシュを消去してください。 


### 信号品質

  - **SNR** は通信リンクの品質を示します。正常なデバイスは通常、-7 dB を上回る値で動作します。SNR が -10 dB を下回るデバイスは、性能が低いことを示します。

  - **RSSI** はデバイスとその周囲の環境の両方によって決まります。正常なデバイスは通常、-110 dBm を上回る値で動作します。RSSI が -115 dBm を下回るデバイスは、性能が低いと見なされます。 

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
