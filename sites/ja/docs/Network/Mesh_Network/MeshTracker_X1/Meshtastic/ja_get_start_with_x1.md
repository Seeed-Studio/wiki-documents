---
description: Meshtastic 向け SenseCAP MeshTracker X1 の入門ガイドです。このチュートリアルでは、デバイスのセットアップガイドと FAQ を紹介します
title: Meshtastic 入門
keywords:
  - トラッカー
  - Meshtastic
image: https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/0/100093876._._.png
slug: /x1_get_started_for_meshtastic
sku: 100087698
sidebar_position: 1
last_update:
  date: 11/26/2026
  author: Advent Jiang
createdAt: '2026-07-13'
updatedAt: '2026-11-26'
url: https://wiki.seeedstudio.com/ja/x1_get_started_for_meshtastic/
---
import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

:::danger 注意
デバイスが以下の状態にあるときは、手動で再起動したり電源を切ったりしないでください。デバイスが動作しなくなるおそれがあります。
1. メッセージの送信処理が完了していないとき
2. 設定中
:::


## はじめに

### クイックビュー

<div className="table-center">
  <video width="730" height="500" autoPlay muted playsInline controls>
    <source
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/x1-open-box.mp4"
      type="video/mp4"
    />
    お使いのブラウザは動画タグに対応していません。
  </video>
</div>


### デバイスの電源を入れる

ボタンを1回押すと、デバイスの電源が入ります。上昇するメロディーが鳴り、緑色の 🟢 LED が約1秒間点灯します。

:::tip
ボタンを押してもデバイスが反応しない場合は、まず充電してください。急速充電器は使用しないでください。
::: 

### デバイスの電源を切る

ボタンを5秒以上長押しします。ブザーが3回鳴った後、デバイスの電源が切れます。

### アプリで接続する

`Meshtastic` アプリをダウンロードします：

- [iOS アプリ](https://apps.apple.com/us/app/meshtastic/id1586432531)
- [Android アプリ](https://play.google.com/store/apps/details?id=com.geeksville.mesh&referrer=utm_source=downloads-page)

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>

<TabItem value="ios" label="iOS アプリ">

- Bluetooth パネルで対象のデバイスを選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connect-radio.png" alt="pir" width={300} height="auto" /></p>

- コード（デフォルトは `123456`）を入力し、`Pair` をクリックしてデバイスに接続します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/pair1.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android アプリ">

- Bluetooth パネルで対象のデバイスを選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndroidX1Connection.png" alt="pir" width={300} height="auto" /></p>

- コード（デフォルトは `123456`）を入力し、`OK` をクリックしてデバイスに接続します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndroidX1PinCodee.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

### LoRa を設定する

メッシュ通信を開始するには、地域を設定する必要があります。この設定によってデバイスが使用する周波数帯が決まるため、使用する地域に合わせて設定してください。

<Tabs>
<TabItem value="ios" label="iOS アプリ">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/set-region.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android アプリ">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndridLorasetting.jpg" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

**地域一覧**

|**地域コード**|**説明**|**周波数範囲（MHz）**|**デューティサイクル（%）**|**出力制限（dBm）**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|未設定|該当なし|該当なし|該当なし|
|US|米国|902.0 - 928.0|100|30|
|EU_868|欧州連合 868MHz|869.4 - 869.65|10|27|

より包括的な一覧については、[国別の LoRa 地域](https://meshtastic.org/docs/configuration/region-by-country/)を参照してください。

:::info
**EU_868** では、1時間あたりのデューティサイクルを10%以下に制限する必要があり、直近1時間を対象に毎分計算されます。制限に達すると、再び送信が許可されるまでデバイスは送信を停止します。
:::

デバイスの LoRa 地域を設定したら、必要に応じて[LoRa 設定](https://meshtastic.org/docs/configuration/radio/lora/)を行うことができます。

### デバイスの状態

<table>
  <tr>
    <th colspan="2">ランプの状態</th>
    <th colspan="1">デバイスの状態</th>
  </tr>
  <tr>
    <td rowspan="4">🟢緑</td>
    <td>点灯</td>
    <td>デバイスの起動中</td>
  </tr>
  <tr>
    <td>速い点滅 </td>
    <td>通常動作中</td>
  </tr>
  <tr>
    <td>遅い点滅 </td>
    <td>充電中</td>
  </tr>
 <tr>
    <td>点灯</td>
    <td>充電完了</td>
  </tr>
  <tr>
    <td>🔴赤</td>
    <td>点滅</td>
    <td>バッテリー残量低下</td>
  </tr>
    <tr>
    <td>⚪️白</td>
    <td>点灯</td>
    <td>DFU モード／ブートローダーモード</td>
  </tr>
</table>

### ボタン操作

<table>
  <tr>
    <th colspan="1">ボタン操作</th>
    <th colspan="1">デバイスの動作</th>
  </tr>
  <tr>
   <td>1回押す（電源オフ時）</td>
    <td>デバイスの電源が入る</td>
  </tr>
  <tr>
   <td>5秒間長押し</td>
    <td>デバイスの電源が切れる</td>
  </tr>
  <tr>
    <td>2回押す</td>
    <td>ノード ID と位置をブロードキャスト</td>
  </tr>
  <tr>
    <td>3回押す</td>
    <td>GPS のオン／オフを切り替える</td>
  </tr>
  <tr>
    <td>4回押す</td>
    <td>ブザーのオン／オフを一時的に切り替える</td>
  </tr>
</table>

## ファームウェアの書き込み

<Tabs defaultValue="usb">
<TabItem value="usb" label="USB">

### USB 経由で Meshtastic を書き込む

**工場出荷時のファームウェア**

X1 には Meshtastic ファームウェア **v2.7.23** がプリインストールされています（[`firmware-mesh-tracker-x1-2.7.23.2546839.uf2`](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/firmware-mesh-tracker-x1-2.7.23.2546839.uf2)）。工場出荷時のファームウェアに戻す場合は、このバージョンをダウンロードし、Web Flasher または DFU モードで書き込むことができます。

:::note
**X1 向けの v2.7.26 ビルドがないのはなぜですか？**

Meshtastic チームは X1 の発売前に v2.7.26 を安定版としてリリースしたため、このデバイス専用の v2.7.26 ビルドは作成されませんでした。また、公式チームは v2.8 のバグ修正を v2.7 ブランチにバックポートしないことを決定したため、このビルドが後から追加されることもありません。最新の修正を適用するには、代わりに Web Flasher から最新の安定版を書き込んでください。
:::

#### ステップ1：DFU モードに入る

Web Flasher から DFU モードに入ります。何度も失敗する場合は、手動で DFU モードに入ってください。

<Tabs>
<TabItem value="method1" label="Web Flasher 経由">

[Meshtastic Web Flasher](https://flasher.meshtastic.org/) にアクセスします。

デバイスを PC に接続し、デバイスとして `SenseCAP Mesh Tracker X1` を選択して最新のファームウェアを選び、`Flash` をクリックします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/SelectX1111.png" alt="pir" width={800} height="auto" /></p>

`Enter DFU Mode` をクリックすると、`X1 xxx` という名前のシリアルポートが表示されます。クリックして接続します。 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/SerialSelectionX111.png" alt="pir" width={800} height="auto" /></p>

</TabItem>

<TabItem value="method2" label="手動で入る">

手動で DFU モードに入るには、デバイスのボタンを長押ししながら、USB ケーブルでデバイスをコンピューターに**素早く**接続します。白い ⚪️ LED が点灯するまでボタンを押し続けてください。

:::warning
DFU モードに入るには、この操作を素早く行う必要があります。複数回試す必要がある場合があります。
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

X1 が DFU モードになると、白い ⚪️ LED が点灯します。また、コンピューターに `X1` という名前のドライブが表示されます。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/X1DriveMAC.png" alt="pir" width={300} height="auto" /></p>

#### ステップ2：フラッシュの消去

ファームウェアを書き込む前に、必ず消去してください！

`trash` のアイコンをクリックします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/EraseX11.png" alt="pir" width={800} height="auto" /></p>

消去用ファームウェアをダウンロードし、ドライブにコピーします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/FlashFirmwareX11.png" alt="pir" width={800} height="auto" /></p>

この処理には時間がかかる場合があります。ドライブが表示されなくなるまで待ちます。

#### ステップ3：ファームウェアの書き込み

最新のファームウェアを選択し、`UF2` ファイルをダウンロードします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/FlashClick.png" alt="pir" width={800} height="auto" /></p>

UF2 ファイルを DFU ドライブにコピーします。ファイルの転送が完了してデバイスが再起動すると、ファームウェアの書き込みが完了します。

</TabItem>

<TabItem value="ota" label="OTA">

### Bluetooth 経由で Meshtastic を更新する（OTA）

X1 が正常に起動し、ブートローダーが Bluetooth デバイスファームウェア更新（DFU）に対応している場合は、この方法を使用します。工場出荷時の状態に戻す場合や、Bluetooth で接続できないデバイスの場合は、**USB** タブを選択してください。

:::caution
開始する前に X1 を充電してください。[nRF52 OTA 更新](https://meshtastic.org/docs/getting-started/flashing-firmware/nrf52/ota/)が中断された場合、[USB による復旧](#トラブルシューティング)が必要になることがあります。転送中はスマートフォンをスリープさせず、X1 の近くに置いてください。
:::

#### GitHub から X1 の OTA パッケージをダウンロードする

1. [Meshtastic ファームウェアのリリース](https://github.com/meshtastic/firmware/releases)を開き、X1 を含むリリースを選択します。v2.7.26 には X1 向けのビルドがないため、選択しないでください。

2. **Assets** を展開し、必要に応じて **Show all assets** をタップします。`firmware-nrf52840-<version>.zip` をダウンロードします。デバッグファイルとソースコードのアーカイブは選択しないでください。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/meshtastic-assets.png" alt="Expand Assets on the GitHub release page" width={940} height="auto" /></p>

3. ダウンロードしたアーカイブを1回展開します。展開したフォルダーで `seeed_mesh_tracker_X1` を検索し、`-ota.zip` で終わるファイルを探します。例えば、ビルド 2.8.4.518d1da の X1 パッケージは `firmware-seeed_mesh_tracker_X1-2.8.4.518d1da-ota.zip` です。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/meshtastic-zip.png" alt="The underlined ZIP is the firmware download for this example" width={940} height="auto" /></p>

4. **内部の OTA ZIP をそのまま保持します。** パソコンでダウンロードした場合は、その ZIP をスマートフォンにコピーします。アーカイブに対応する X1 OTA ZIP がない場合は、別のリリースを選択してください。外側のアーカイブと USB 用の `.uf2` ファイルは nRF アプリでは使用できません。

#### nRF Device Firmware Update でアップロードする

<Tabs defaultValue="android">
<TabItem value="android" label="Android">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_OTA_APP.png" alt="nRF Device Firmware Update by Nordic Semiconductor in the App Store" width={420} height="auto" /></p>

[Google Play](https://play.google.com/store/apps/details?id=no.nordicsemi.android.dfu) から Nordic Semiconductor の **nRF Device Firmware Update** をインストールします。Bluetooth をオンにし、アプリに近くのデバイスのスキャンを許可します。

1. X1 の Bluetooth 名を控え、Meshtastic アプリから切断します。
2. **nRF Device Firmware Update** を開きます。**File** の下にある **Select** をタップし、先ほど保存した X1 の `-ota.zip` を選択します。
3. **Device** の下にある **Select** をタップし、Bluetooth 名で X1 を選択します。X1 がすでに DFU モードの場合は、その DFU エントリを選択します。
4. **Upload** をタップします。**Uploading** が表示されたら、**Completed** が表示されるまでアプリを開いたままにし、X1 の電源を入れたままにします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_Android_OTA_ING_meshtastic.jpg" alt="Meshtastic X1 firmware uploading at 3 percent" width={320} height="auto" /></p>

5. X1 が再起動するまで待ちます。Meshtastic で再接続し、ファームウェアのバージョンがダウンロードしたリリースと一致することを確認します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_Android_OTA_Finished_meshtastic.jpg" alt="Meshtastic OTA update completed on Android" width={320} height="auto" /></p>

</TabItem>

<TabItem value="ios" label="iOS">

[App Store](https://apps.apple.com/us/app/nrf-device-firmware-update/id1624454660) から Nordic Semiconductor の **nRF Device Firmware Update** をインストールします。Bluetooth をオンにし、アプリに近くのデバイスのスキャンを許可します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_OTA_APP.png" alt="nRF Device Firmware Update by Nordic Semiconductor in the App Store" width={420} height="auto" /></p>

1. X1 の `-ota.zip` を iPhone の **Files** に保存します。この ZIP はそのまま保持してください。
2. X1 の Bluetooth 名を控え、Meshtastic アプリから切断します。
3. **nRF Device Firmware Update** を開きます。**File → Select** をタップし、**Files** 内の X1 OTA ZIP を選択します。
4. **Device → Select** をタップし、Bluetooth 名で X1 を選択します。すでに DFU モードの場合は、その DFU エントリを選択します。
5. **Upload** をタップします。**Completed** が表示されるまで、アプリを開いたままにし、画面がスリープしないようにします。
6. X1 が再起動するまで待ち、Meshtastic で再接続してファームウェアのバージョンを確認します。

</TabItem>
</Tabs>

</TabItem>
</Tabs>

## 応用チュートリアル

### GPS の設定

GPS を有効にしてください。更新間隔とブロードキャスト間隔を調整することで、より新しい位置情報を取得できます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS.png" alt="pir" width={500} height="auto" /></p>

iOS では、`Accurate Location` をオンにしてください。そうしないと、測位にずれが生じる場合があります。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/IOSAccurateLocation.jpg" alt="pir" width={200} height="auto" /></p>


### ウェブサイト経由で接続する

ウェブサイトでテキストメッセージを送信し、他のノードと通信する場合は、デバイスを [Meshtastic ウェブサイト](https://client.meshtastic.org/messages/broadcast/0)に接続できます。 

  ステップ 1：ウェブサイトを開く

    [こちらをクリック](https://client.meshtastic.org/messages/broadcast/0)してウェブサイトにアクセスします。

  ステップ 2：新しいデバイスを追加する 

    "+ New Connection" をクリックします。 

  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteAddNewConnection.png" alt="pir" width={600} height="auto" /></p>

    接続方法は 2 つあります。お好みの方法を選択してください。

<Tabs>

<TabItem value="11" label="Bluetooth">


    Bluetooth を選択します。ポップアップウィンドウでデバイス ID を選択します。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshWebBluetooth.png" alt="pir" width={1000} height="auto" /></p>

</TabItem>

<TabItem value="12" label="シリアル">

    シリアル接続を選択します。デバイスマネージャーを開き、デバイスが接続されているポートを確認します。ポップアップウィンドウでそのポートを選択します。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteSerialConnection.png" alt="pir" width={1000} height="auto" /></p>

</TabItem>
</Tabs>

  デバイスが一覧に表示されます。クリックして接続します。接続に成功すると、ウェブサイト上でデバイスの状態を直接確認できます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/Websitestatus.png" alt="pir" width={300} height="auto" /></p>

### センサーの設定

|センサー|説明|
|-|-|
|気圧|✅|
|6 軸センサー（将来のバージョン）|✅|
|3 軸センサー（将来のバージョン）|✅|

**ブザーと LED の設定**

||種類|出力ピン|
|-|-|-|
|ブザー|PWM ブザー|25|
|LED|RGB|R:03<br/>G:24<br/>B:28|
|振動|-|05|

<Tabs>
<TabItem value="ios" label="iOS アプリ">

`Settings` -> `External Notification` に移動し、`GPIO` を有効にして、`Output Pin GPIO` を設定します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/buzzer-en.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android アプリ">

`Settings` -> `External Notification` に移動し、`GPIO` を有効にして、`Output Pin GPIO` を設定します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/buzzer-an.png" alt="pir" width={500} height="auto" /></p>

</TabItem>
</Tabs>

詳細については、[外部通知の設定](https://meshtastic.org/docs/configuration/module/external-notification/)を参照してください。

:::tip
デバイスの設定を更新すると、デバイスが再起動します。再起動には時間がかかる場合があります。
:::

### 着信音の設定

`Settings` -> `Ringtone Config` に移動し、外部通知に使用する RTTTL 着信音文字列を入力します。

<Tabs>
<TabItem value="ios" label="iOS アプリ">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/T1000E20260410.png" alt="pir" width={500} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android アプリ">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/ringtonex1.png" alt="pir" width={900} height="auto" /></p>

</TabItem>
</Tabs>

<Tabs>
<TabItem value="13" label="ゼルダの伝説：アイテム入手">

```plain
24:d=16,o=5,b=120:g,c6,d6,2g6
```
</TabItem>

<TabItem value="14" label="スーパーマリオのテーマ（短縮版）">

```plain
24:d=4,o=5,b=100:16e6,16e6,32p,8e6,16c6,8e6,8g6,8p,8g
```
</TabItem>

<TabItem value="15" label="マリオのコイン">

```plain
24:d=8,o=6,b=200:b,e7
```
</TabItem>

<TabItem value="16" label="Nokia の着信音">

```plain
24:d=4,o=5,b=180:8e6,8d6,f#,g#,8c#6,8b,d,e,8b,8a,c#,e,2a
```
</TabItem>

<TabItem value="17" label="マリオのパワーアップ">

```plain
powerup:d=16,o=5,b=200:g,a,b,c6,d6,e6,f#6,g6,a6,b6,2c7
```
</TabItem>

<TabItem value="18" label="モールス信号 CQ">

```plain
24:d=16,o=6,b=120:8c,p,c,p,8c,p,c,4p,8c,p,8c,p,c,p,8c,8p
```
</TabItem>

</Tabs>

### ブザーの設定

ブザーはデフォルトで有効になっています。ブザーを無効にする場合は、次のスクリーンショットのように `Alert Message buzzer`、`Alert bell buzzer`、`Use PWM buzzer` を設定します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/buzzer.png" alt="pir" width={200} height="auto" /></p>

### メッセージ通知の設定

メッセージ通知は `External Notification` で設定できます。

<Tabs>

<TabItem value="aaa" label="iOS">

`Setting` -> `External Notification` に移動します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/ExternalNotificationIOS.png" alt="pir" width={300} height="auto" /></p>

`buzzer off + vibra off` に設定できます。 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/IONotificationOff.png" alt="pir" width={600} height="auto" /></p>

または `buzzer on + vibra on` に設定できます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/IOSNotificationOn.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="bbb" label="Android">

`Setting` -> `Module Configuration` -> `External Notification` に移動します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/Module_Notification_Android.png" alt="pir" width={600} height="auto" /></p>

`External notification enabled` を有効にすると、`buzzer only`、`vibra only`、または `buzzer on + vibra on` に設定できます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/NotificationSettingConfig.png" alt="pir" width={900} height="auto" /></p>

`External notification enabled` を無効にすると、`buzzer off + vibra off` に設定できます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/Notificationoff.jpg" alt="pir" width={300} height="auto" /></p>


</TabItem>

</Tabs>

## よくある質問


### デバイス ID の確認方法

<Tabs>
<TabItem value="23" label="デバイスの背面を確認する">
MAC アドレスの `last four digits` がデバイス ID です。

例えば、以下のデバイスのデバイス ID は `A0D4` です。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/MACAd.png" alt="pir" width={800} height="auto" /></p>

</TabItem>

<TabItem value="22" label="シリアルツール経由">
[Meshtastic Web Flasher](https://flasher.meshtastic.org/)にアクセスします。<br/>

 `Open Serial Monitor`をクリックし、デバイスをPCに接続して、シリアルログでキーワード`using nodenum`を確認します。

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/monitor2.png" alt="pir" width={800} height="auto" /></p>

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/UsingNodeName.png" alt="pir" width={800} height="auto" /></p>


</TabItem>
</Tabs>

### デバイスを再起動する方法

ボタンを押し続けたまま充電ケーブルを接続し、すぐにボタンを放します。

### 温度測定の精度

温度データは独立した温度センサーではなく、気圧計から読み取られます。デバイスは動作中に発熱するため、測定温度は実際の温度より高くなります。

### 消費電力

[消費電力表](https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Ffiles.seeedstudio.com%2Fwiki%2FSenseCAP%2FMeshTrackerX1%2FX1_for_Meshtastic_Consumption_Test_and_Battery_Life_Calculation.xlsx&wdOrigin=BROWSELINK)を使用して消費電力を計算できます。このデバイスには高電圧バッテリーが搭載されています。バッテリー残量が少なくなると、放電が速くなります。このデバイスには高電圧バッテリーが搭載されています。バッテリー残量が少なくなると、放電が速くなります。そのため、バッテリー残量が少ないときは、デバイスの電力消費が非常に速くなることがあります。

### メッセージが一方向にしか届かないのはなぜですか？

別のノードからのメッセージは定期的に受信できるのに、返信がほとんど届かない場合は、**非対称リンク**が発生している可能性があります。例えば、高出力のノードからの電波は届いても、返信の電波が弱すぎて相手に受信されないことがあります。また、そのノードの近くにある干渉源によって返信がかき消されることもあります。メッセージを1回受信できなかっただけでは、ハードウェアの故障とは判断できません。

1. 両方の無線機で、地域、モデムプリセット、周波数スロットが同じであることを確認します。チャンネルをテストする場合は、チャンネル名とキーも一致させます。
2. 開けた場所で近距離に設置し、そのチャンネルで番号を付けたメッセージを交互に数件送信します。それぞれの端末で実際に届いた番号を確認します。ブロードキャストの確認応答は、別のノードがメッセージを中継したことを示しているだけの場合があります。
3. 元の距離で再度テストします。一方向だけ通信が不安定になる場合は、アンテナを高くするか、受信側のノードを近くの送信機から離して再試行します。

### 他のノードで自分の位置がずれて表示されるのはなぜですか？

これは想定された動作であり、GPSやハードウェアの故障ではありません。各チャンネルには**Position precision**設定があり、デフォルトは**13ビット**です。この設定では、送信するすべての位置情報が約±2.9 kmのグリッドに丸められます（共有チャンネルのプライバシー保護のためのデフォルト設定）。一方、自分のデバイスにはBluetooth経由で完全な精度の測位結果が表示されるため、自分の位置は正確に見えますが、他のノードにはずれて表示されます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-off.png" alt="Precise location off, slider at ±2.9 km" width={300} height="auto" /></p>

完全な精度で送信するには、**すべての**デバイスで設定を有効にします。

1. Meshtasticアプリで**Channels**を開き、使用するチャンネルをタップします。
2. **Precise location**をオンにします（精度が32、つまり完全な精度に設定されます）。
3. 各デバイスで同じ操作を繰り返します。この設定は送信側で有効になります。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-on.jpg" alt="Precise location on (full precision)" width={300} height="auto" /></p>

CLIを使用する場合：`meshtastic --ch-set module_settings.position_precision 32 --ch-index 0`

**注（ファームウェア2.8以降）：** パブリックチャンネル（キーなし、デフォルトキー、または1バイトのキー）では、精度が15ビット（約729 m）に制限されます。完全な精度を使用するには、**ランダムなキーを持つプライベートチャンネル**を使用してください。

## トラブルシューティング

### ファームウェアの更新失敗 / OTAリカバリー

ファームウェアの更新後にSenseCAP MeshTracker X1が起動しない、応答しない、または白色⚪️ LEDが点灯したままになる場合、デバイスがDFUモードで停止している可能性があります。次の手順を試してください。

1. 強制的に再起動してDFUモードを終了します。USB充電ケーブルを取り外し、デバイスのボタンを押し続けたままUSB充電ケーブルを接続し、すぐにボタンを放します。ボタンを押し続けないでください。ケーブル接続後に3秒以上押し続けると、デバイスは再びDFUモードに入ります。
2. デバイスが正常に起動するか確認します。起動しない場合は、USBデータケーブルでデバイスをコンピューターに接続し、[ステップ1：DFUモードに入る](#ステップ-1-DFUモードに入る)に従ってから、[ステップ2：フラッシュの消去](#ステップ-2-フラッシュの消去)と[ステップ3：ファームウェアの書き込み](#ステップ-3-ファームウェアの書き込み)を実行して、Meshtasticファームウェアを再インストールします。
3. それでもデバイスを復旧できない場合は、[ブートローダーのインストール](#ブートローダーのインストール)に従ってブートローダーを再書き込みし、アプリケーションファームウェアを再インストールします。

ファームウェアの消去中または書き込み中は、強制的に再起動したり、USBケーブルを抜いたりしないでください。デバイスがDFUモードに入らない場合や、コンピューターに認識されない場合は、テクニカルサポートにお問い合わせください。

### デバイスの電源が入らない

- LEDインジケーターとブザーが作動していない場合、デバイスの電源が切れているように見えることがあります。上記の手順を実行する前に、`check the following parameters`を確認することをお勧めします。

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/LEDLightEnable.png" alt="pir" width={600} height="auto" /></p>

- 正常に動作することが確認されているUSBケーブルを使用して、`charge the device`を1～2時間継続し、システムを起動するのに十分な電力をバッテリーに充電します。

- 充電後もデバイスが応答しない場合は、次の手順で`perform a hard reset`を実行します。USBケーブルを抜きます。ボタンを押し続けたままUSBケーブルを接続し、すぐにボタンを放します。 

 - それでも解決しない場合は、USBケーブルをコンピューターに接続します。デバイスのボタンを押し続けたままデバイスをコンピューターに接続し、ボタンを放して、PCにディスクが表示されるか確認します。表示された場合は、ブートローダーを再インストールします。

### デバイスが起動ループから抜け出せない

**症状：**

デバイスが繰り返し再起動し、シリアルポートの接続と切断が繰り返されます。

**解決方法：**

- ステップ1：手動でDFUモードに入ることを試します。デバイスのボタンを押し続け、USBケーブルでデバイスをコンピューターに**素早く**接続し、白色⚪️ LEDが点灯するまでボタンを押し続けます。

:::warning
DFUモードに正常に入るには、この操作を素早く行う必要があります。複数回試す必要がある場合があります。
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

白色LEDが点灯したままになれば、デバイスはDFUモードです。

- ステップ2：[フラッシュの消去](https://wiki.seeedstudio.com/ja/x1_get_started_for_meshtastic/#ステップ-2-フラッシュの消去)

- ステップ3：[ファームウェアの書き込み](https://wiki.seeedstudio.com/ja/x1_get_started_for_meshtastic/#ステップ-3-ファームウェアの書き込み)

### ブートローダーのインストール


- [ブートローダーのダウンロード](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BootloaderX1.zip)

:::danger note
ブートローダーを書き込む際は、ケーブルが安定して接続されていることを確認し、書き込み中は**絶対に**取り外さないでください。
:::

**ステップ1：Adafruit-nrfutilのインストール**

Windowsをお使いの場合は、「Win」キーと「r」キーを押し、表示されたウィンドウに「cmd」と入力して「Enter」を押します。これでコマンドラインを開くことができます。 

Macをお使いの場合は、「Command」キーと「Space」キーを押してSpotlightを開きます。次に「termial」と入力し、「Return」を押します。これでコマンドラインを開くことができます。 

**前提条件**

- [Python3](https://www.python.org/downloads/)
- [pip3](https://pip.pypa.io/en/stable/installation/)

コマンドラインで、Pythonとpipが正常にインストールされているか確認します。

```
python --version
```

```
python -m pip --version
```

「Python xxx」と「pip xxx」が表示されるはずです。表示されない場合は、Pythonを再度インストールしてください。

最新バージョンをインストールするには、次の方法をお勧めします。

```
pip3 install --user adafruit-nrfutil
```

インストールパスを確認します。

```
python -m pip show adafruit-nrfutil
```

インストール先は次のとおりです。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/location.png" alt="pir" width={600} height="auto" /></p>

Windowsをお使いの場合は、パスを手動で追加する必要がある場合があります。前の手順で表示されたインストール先をコピーし、次のように追加します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/AddPath.png" alt="pir" width={1000} height="auto" /></p>

**ステップ2：ポート番号の確認**

デバイスをPCに接続し、ポート番号を確認します。

Windowsをお使いの場合は、デバイスマネージャーを開いて`port`に移動します。デバイスの接続後に新しく表示されたポート番号が、デバイスのポート番号です。

Macの場合の例：
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/usb-port.png" alt="pir" width={600} height="auto" /></p>

Windowsの場合の例：
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Port.png" alt="pir" width={400} height="auto" /></p>

**ステップ3：ブートローダーの書き込み**

ターミナルまたはコマンドプロンプトで、ブートローダーのZIPパッケージをダウンロードしたディレクトリに移動し、デバイスに対応する正しいポートに置き換えて、次のコマンドを実行します。

- **Windowsの場合**：

```
adafruit-nrfutil --verbose dfu serial --package BootloaderX1.zip -p COMxx -b 115200 --singlebank --touch 1200
```

COMXXを使用するCOM番号に変更してください。例えば、デバイスがcom6に接続されている場合は、コマンドを次のように変更します。

`adafruit-nrfutil --verbose dfu serial --package BootloaderX1.zip -p **COM6** -b 115200 --singlebank --touch 1200`

 このコマンドを入力すると、ポート番号が変わるデバイスがあります。インストールに失敗した場合は、ポート番号をもう一度確認してください。

- **その他の場合**：

```
adafruit-nrfutil --verbose dfu serial --package BootloaderX1.zip -p /dev/tty.SLAB_USBtoUART -b 115200 --singlebank --touch 1200
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/flash-success.png" alt="pir" width={800} height="auto" /></p>

上記の手順が完了したら、こちらの[手順](https://wiki.seeedstudio.com/ja/x1_get_started_for_meshtastic/#ファームウェアの書き込み)に従ってアプリケーションファームウェアを書き込むことができます。



**2) デバイスが DFU モードに入れないが、シリアルポートは検出される**。

- シリアルポートツールを開きます

- ボーレートを `1200` に設定します。

- デバイスを接続します。
   接続すると、ランプが短く点滅します。ランプが点灯したままになるまで繰り返してください。点灯したままになれば、デバイスは DFU モードに戻ることができます。その後、[ブートローダーを書き込み](https://wiki.seeedstudio.com/ja/x1_get_started_for_meshtastic/#ブートローダーのインストール) -> [フラッシュを消去](https://wiki.seeedstudio.com/ja/x1_get_started_for_meshtastic/#ステップ-2-フラッシュ消去) -> [ファームウェアを書き込み](https://wiki.seeedstudio.com/ja/x1_get_started_for_meshtastic/#ステップ-3-ファームウェアの書き込み)ます。

**3) デバイスが DFU モードに入れず、シリアルポートも表示されない**

- デバイスのボタンを押したまま充電ケーブルを接続し、すぐにボタンを離します。PC にディスクが表示されると、シリアルポートが表示される場合があります。

- それでも解決しない場合は、充電ケーブルを外し、バッテリーが完全に放電するまで数日間デバイスを放置してください。その後、充電ケーブルを接続し、もう一度ペアリングを試してください。

**4) 上記のいずれの手順でも解決しない場合は、テクニカルサポートにお問い合わせください：support@sensecapmx.com**

 ### デバイスの電源が自動的に切れる

- **現象の説明**

 - デバイスの電源を入れると、しばらくして自動的に電源が切れるか、再起動します。 
 - シリアルポートのログがしばらく出力された後、停止しました。

 これは、メッセージの送信処理が完了していないときや設定中などに、デバイスを手動で強制的に再起動または電源オフにしたことが原因である可能性があります......

- **トラブルシューティング**

 [こちらをクリック](https://wiki.seeedstudio.com/ja/x1_get_started_for_meshtastic/#ステップ-2-フラッシュ消去)して、フラッシュ消去を実行してください。 

 ### 工場出荷時設定へのリセット
デフォルト設定に戻したい場合は、工場出荷時設定へのリセットを実行できます。リセットには2つの方法があります。

- [こちらをクリック](https://wiki.seeedstudio.com/ja/x1_get_started_for_meshtastic/#ステップ-2-フラッシュ消去)してデバイスのフラッシュを消去し、最新のファームウェアを再度書き込みます。

- アプリの `Factory Reset` ボタンをクリックします。デバイスは工場出荷時の設定で自動的に再起動します。 
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Factory.png" alt="pir" width={400} height="auto" /></p>

### ダイレクトメッセージの送信失敗

#### NodeDB のリセット

NodeDB は、現在のメッシュネットワークで検出されたノードの情報を保存するローカルデータベースです。特定のノードと通信できない場合、NodeDB にそのノードの古い情報が保存されている可能性があります。情報を更新する必要があります。

アプリを開き、対象のデバイスに接続します。**Settings**->**Device**->**Device Config**->**Reset NodeDB** の順に進みます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDB3.png" alt="Device entry in Settings" width={300} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDB4.png" alt="Reset NodeDB button in Device Config" width={300} height="auto" /></p>

#### ユーザー情報の交換

各ノードは自身のノード情報を定期的に送信し、メッシュ内の他のノードがそのノードを「検出」して「認識」できるようにします。2つのノードが互いに通信するには、ノード情報を交換する必要があります。リスト内の別のノードとプライベートメッセージを送受信できない場合は、アプリで手動で情報交換を促すことができます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/USERINFO.png" alt="Device entry in Settings" width={300} height="auto" /></p>

#### 秘密鍵の再生成

各ノードは秘密鍵を自身で保持し、共有することはありません。プライベートに通信するために、2つのノードはメッシュを介して互いの公開鍵を交換します。あるノードでプライベートメッセージの送信が繰り返し失敗する場合は、そのノードの秘密鍵を再生成してみてください。これにより鍵ペアが更新されるため、他のノードは新しい公開鍵と再同期する必要があります。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/RenerateKey.png" alt="Device entry in Settings" width={600} height="auto" /></p>

設定を有効にするため、問題のあるデバイスを再起動します。

:::note
鍵の再生成後、他のデバイスはそのノードに再接続する必要があります。そのため、他のデバイスのノードリストからそのノードを削除することをお勧めします。
:::

### 信号品質

  - **SNR** は通信リンクの品質を示します。正常なデバイスは通常、-7 dB を上回る値で動作します。SNR が -10 dB を下回るデバイスは、性能が低いことを示します。

  - **RSSI** はデバイスと周囲の環境の両方によって決まります。正常なデバイスは通常、-110 dBm を上回る値で動作します。RSSI が -115 dBm を下回るデバイスは、性能が低いと見なされます。 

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
