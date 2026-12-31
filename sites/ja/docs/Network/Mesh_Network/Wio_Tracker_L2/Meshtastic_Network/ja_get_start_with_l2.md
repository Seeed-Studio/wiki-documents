---
description: Wio Tracker L2 シリーズの入門ガイド。デバイスの取り付け、ファームウェアの書き込み、デバイスの接続について説明します。
title: Meshtastic 入門
keywords:
  - Meshtastic
image: https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/L2First.png
slug: /get_started_with_meshtastic_wio_tracker_l2
sku: 100029766
sidebar_position: 1
last_update:
  date: 11/26/2026
  author: Advent Jiang
createdAt: '2025-06-17'
updatedAt: '2026-12-09'
url: https://wiki.seeedstudio.com/ja/get_started_with_meshtastic_wio_tracker_l2/
---

import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';


:::danger 注意
デバイスが以下の状態にあるときは、手動で再起動したり電源を切ったりしないでください。デバイスが動作しなくなるおそれがあります。

1. メッセージの送信処理が完了していないとき
2. 設定中
:::

## ファームウェアの書き込み


[Meshtastic Web Flasher](https://flasher.meshtastic.org/)にアクセスします。

Wio Tracker の `Wio Tracker L2 Pro` および `Wio Tracker L2` にファームウェアを書き込むには、対象デバイスとして `Seeed Wio Tracker L2` を選択し、最新のファームウェアを選んでから `Flash` をクリックします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/Flash.png" alt="pir" width={800} height="auto" /></p>

デバイスの電源を入れ、`Enter DFU Mode` をクリックします。`Tracker L2` という名前のシリアルポートが表示されるので、クリックして接続します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/StartFlash.png" alt="pir" width={800} height="auto" /></p>

**Flash** をクリックして開始します。**Full Erase and Install** を選択すると、デバイスに保存された設定とチャンネルも消去されます。

更新に失敗して L2 が応答しなくなった場合は、[USB 復旧手順](#ファームウェアの書き込み後に画面が黒いままになる)に従ってください。

## はじめに


### UI の切り替え


<Tabs>

<TabItem value="1" label="MUI から BaseUI へ">
設定ページを開く **->** `Reboot/Shutdown` を選択 **->** Bluetooth アイコンを長押し **->** `OK` をクリック

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/MUIToBaseUI.png" alt="pir" width={900} height="auto" /></p>

:::tip
Bluetooth アイコンを`long-press`すると、BaseUI への切り替えポップアップが表示されます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/LongPress.gif" alt="pir" width={250} height="auto" /></p>

Bluetooth アイコンをクリックするだけでは、Bluetooth モードに入ります。その場合は、画面に表示された Bluetooth アイコンを長押しすると、デバイスが自動的に再起動して MUI に戻ります。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/GoBackMUI.gif" alt="pir" width={250} height="auto" /></p>

:::

</TabItem>

<TabItem value="2" label="BaseUI から MUI へ">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BasetoMui.png" alt="pir" width={900} height="auto" /></p>

</TabItem>
</Tabs>

### スマートフォンとの接続

**ステップ1. ノード ID を確認する**

デバイスのステッカーに記載された MAC アドレスを確認します。ノード ID は MAC アドレスの下4桁に基づいています。末尾の桁から `-2` してください。例えば、デバイスの下4桁が 29CA の場合、実際のノード ID は 29c8 になります。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/MACAddress.png" alt="pir" width={300} height="auto" /></p>

**ステップ2. Bluetooth 接続モードに入る**

<Tabs>

<TabItem value="3" label="MUI">

`Setting` ページを開き、`Reboot/Shutdown` をクリックしてから、`Bluetooth icon` をクリックします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BluetoothModeMUI.png" alt="pir" width={800} height="auto" /></p>

:::tip

MUI を使用している場合は、スマートフォンとペアリングする前に、まず Bluetooth ペアリングモードに切り替えてください。切り替えないと、スマートフォンがデバイスを認識できません。
:::

デバイスが Bluetooth モードで再起動します。Bluetooth ペアリングコードが画面に表示されます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BluetoothParingMode1.png" alt="pir" width={500} height="auto" /></p>

</TabItem>

<TabItem value="4" label="BaseUI">

デバイスは常に Bluetooth ペアリングモードになっているため、特別な操作は必要ありません。

</TabItem>
</Tabs>

**ステップ2. Meshtastic アプリをダウンロードする**

[こちら](https://meshtastic.org/downloads/)から Meshtastic アプリをダウンロードします。

**ステップ3. デバイスとペアリングする**

<Tabs>

<TabItem value="5" label="IOS">

- Bluetooth パネルで対象のデバイスを選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connect-radio.png" alt="pir" width={300} height="auto" /></p>

- 画面に表示されたコードを入力し、`Pair` をクリックしてデバイスに接続します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/pair1.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="6" label="Android">

- Bluetooth パネルで対象のデバイスを選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndroidX1Connection.png" alt="pir" width={300} height="auto" /></p>

- 画面に表示されたコードを入力し、`OK` をクリックしてデバイスに接続します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/CodePairingPhone.png" alt="pir" width={300} height="auto" /></p>


</TabItem>
</Tabs>

### LoRa の設定

メッシュネットワークでの通信を開始するには、地域を設定する必要があります。この設定によってデバイスが使用する周波数帯域が決まるため、使用する地域に合わせて設定してください。

**地域一覧**

|**地域コード**|**説明**|**周波数帯域（MHz）**|**デューティサイクル（%）**|**出力制限（dBm）**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|未設定|該当なし|該当なし|該当なし|
|US|米国|902.0 - 928.0|100|30|
|EU_868|欧州連合 868MHz|869.4 - 869.65|10|27|

より詳しい一覧については、[国別の LoRa 地域](https://meshtastic.org/docs/configuration/region-by-country/)を参照してください。

:::info
**EU_868** では、直近1時間を対象に毎分計算される、1時間あたり10%のデューティサイクル制限を守る必要があります。制限に達すると、再び送信が許可されるまでデバイスは送信を停止します。
:::

<Tabs>

<TabItem value="7" label="MUI で設定">

`Setting` ページを開き、`LeoR Region` をクリックすると、デバイスが自動的に再起動します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/LoRaSetting.png" alt="pir" width={900} height="auto" /></p>

</TabItem>

<TabItem value="8" label="BaseUI で設定">

`LoRa Info` ページを開き、`Region` をクリックして地域を選択し、`OK` をクリックします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BaseUILoRa.png" alt="pir" width={900} height="auto" /></p>

</TabItem>

<TabItem value="9" label="スマートフォンで設定">

<Tabs>
<TabItem value="ios" label="IOS アプリ">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/set-region.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android アプリ">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndridLorasetting.jpg" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

</TabItem>

</Tabs>

デバイスの LoRa 地域を設定したら、必要に応じて[LoRa の各種設定](https://meshtastic.org/docs/configuration/radio/lora/)を行うことができます。

### 地図の使い方

<Tabs>

<TabItem value="10" label="オフライン地図">

**ステップ1. GPS を有効にする**

位置情報を取得するには、GPS を有効にする必要があります。デバイス上で直接、`long pressing the position icon` によって設定できます。 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/GPSEnableMUI.png" alt="pir" width={900} height="auto" /></p>

スマートフォンのアプリから設定することもできます。

**ステップ2. SD カードを準備する**

SD カードをフォーマットし、地図をインストールする必要があります。SD カードの詳しい使用方法は、[こちら](/ja/l2_sd_card)をクリックしてご覧ください。

**ステップ3. SD カードを取り付ける**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/SDCardPlugin.gif" alt="pir" width={450} height="auto" /></p>

**ステップ4. 地図を表示する**

地図が読み込まれるまで待ちます。Wi-Fi への接続と位置情報の取得が完了すると、デバイスにオフライン地図が表示されます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/OfflineMapL2.png" alt="pir" width={450} height="auto" /></p>

</TabItem>

<TabItem value="11" label="オンライン地図">

**ステップ1. GPS を有効にする**

位置情報を取得するには、GPS を有効にする必要があります。デバイス上で直接、`long pressing the position icon` によって設定できます。 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/GPSEnableMUI.png" alt="pir" width={900} height="auto" /></p>

スマートフォンのアプリから設定することもできます。

**ステップ2. Wi-Fi を設定して有効にする**

Wi-Fi の名前とパスワードを設定します。デバイス上で直接操作できます。 

:::tip

接続する Wi-Fi は 2.4GHz である必要があります。このデバイスでは 5GHz の Wi-Fi は使用できません。

:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiSetting.png" alt="pir" width={450} height="auto" /></p>

Wi-Fi の IP アドレスが空欄で、Wi-Fi アイコンが灰色の場合、Wi-Fi は無効です。Wi-Fi の IP アドレスが表示され、Wi-Fi アイコンが白色の場合、Wi-Fi は有効です。 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiStatus.png" alt="pir" width={900} height="auto" /></p>

`Wifi` アイコンを長押しして状態を切り替えます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiSwitchMUI.png" alt="pir" width={450} height="auto" /></p>



**ステップ3. 地図を表示する**

地図が読み込まれるまで待ちます。Wi-Fi への接続と位置情報の取得が完了すると、デバイスにオンライン地図が表示されます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/OfflineMapL2.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>


## 高度な使い方

### ウェブサイト経由で接続する

ウェブサイト上でメッセージを送信し、他のノードと通信したい場合は、デバイスを [Meshtastic ウェブサイト](https://client.meshtastic.org/messages/broadcast/0)に接続できます。

  **ステップ 1**：BaseUI に切り替えます

  **ステップ 2**：ウェブサイトを開きます

[こちらをクリック](https://client.meshtastic.org/messages/broadcast/0)してウェブサイトにアクセスします。
 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshtasticWeb.png" alt="pir" width={1000} height="auto" /></p>

  **ステップ 3**：新しいデバイスを追加します

    "+ New Connection" をクリックします。

  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteAddNewConnection.png" alt="pir" width={600} height="auto" /></p>

    シリアル接続を選択します。デバイスマネージャーを開き、デバイスが接続されているポートを確認します。ポップアップウィンドウでそのポートを選択します。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteSerialConnection.png" alt="pir" width={1000} height="auto" /></p>

    デバイスがリストに表示されます。クリックして接続します。接続に成功すると、ウェブサイト上でデバイスの状態を直接確認できます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteConnectionSuccess.png" alt="pir" width={300} height="auto" /></p>

### GPS の設定

更新間隔とブロードキャスト間隔を調整することで、より新しい位置情報を取得できます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS.png" alt="pir" width={500} height="auto" /></p>

iOS では、`Accurate Location` をオンにしてください。オフの場合、測位にずれが生じることがあります。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/IOSAccurateLocation.jpg" alt="pir" width={200} height="auto" /></p>


### センサーの接続

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/SensorConnection.png" alt="pir" width={500} height="auto" /></p>

Grove インターフェースを介してデバイスにセンサーを追加できます。以下のセンサーは、デバイスの Grove インターフェースとの互換性が確認されています。

<table>
  <tr>
    <th colspan="2">センサーの種類</th>
    <th colspan="1">センサーのモデル</th>
  </tr>
  <tr>
    <td rowspan="4">環境センサー</td>
    <td>気圧</td>
    <td>BMP085</td>
  </tr>
  <tr>
    <td>温度</td>
    <td>[MCP9808](https://www.seeedstudio.com/Grove-I2C-High-Accuracy-Temperature-Sensor-MCP9808.html) 、PCT2075</td>
  </tr>
  <tr>
    <td>温度・湿度</td>
    <td>[SHT31](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-SHT31.html)/SHTC3/[SHT4X](https://www.seeedstudio.com/Grove-Temp-Humi-Sensor-SHT40-p-5384.html)、AHT10</td>
  </tr>
  <tr>
    <td>温度・湿度・気圧</td>
    <td>[BME280](https://www.seeedstudio.com/Grove-BME280-Environmental-Sensor-Temperature-Humidity-Barometer.html)</td>
  </tr>
  <tr>
    <td rowspan="2">その他</td>
    <td>心拍数・SpO₂</td>
    <td>[MAX30102](https://www.seeedstudio.com/MAXREFDES117-HEART-RATE-AND-PULSE-OXIMETRY-MONITOR-p-2762.html)</td>
  </tr>
  <tr>
    <td>I2C キーボード</td>
    <td>CardKB</td>
  </tr>
</table>

<Tabs>

<TabItem value="ios" label="iOS">

- センサーデータを取得するには、テレメトリーを有効にします。OLED 画面にセンサーデータを表示する場合は、`on screen` を有効にします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/TelemetryIOS.png" alt="pir" width={900} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android アプリ">

- センサーデータを取得するには、テレメトリーを有効にします。OLED 画面にセンサーデータを表示する場合は、`on screen` を有効にします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/TelemetryL2.png" alt="pir" width={900} height="auto" /></p>

</TabItem>
</Tabs>

例えば、Grove BME280 環境センサー（温度、湿度、気圧）を Grove インターフェースに接続すると、測定値をデバイスのタッチスクリーンに直接表示できます：

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BME280.png" alt="BME280 display effect" width={600} height="auto" /></p>

### その他の機能

<Tabs>

<TabItem value="12" label="MUI">

<Tabs>

<TabItem value="13" label="メニューバー">
| 操作方法 | 動作 |
|---|---|
| ホームアイコンを長押し | 再同期します |
| ノードリストアイコンを長押し | ノードフィルターページを開きます |
| 設定アイコンを長押し | 画面がオフになります |

</TabItem>


<TabItem value="15" label="ホームページ">

| 操作方法 | 動作 |
|---|---|
| メッセージアイコンをクリック| メッセージページに移動します |
| ノードアイコンをクリック | ノードページに移動します |
| 時計アイコンをクリック| 現在時刻と稼働時間を切り替えます |
| LoRa アイコンを長押し| LoRa 送信のオン・オフを切り替えます|
| 通知アイコンを長押し| 通知の有効・無効を切り替えます|
| 通知アイコンをクリック| サウンド・バナー・サウンドとバナーを切り替えます|
| GPS アイコンを長押し| GPS のオン・オフを切り替えます|
| WiFi アイコンを長押し| WiFi のオン・オフを切り替えます|
| MQTT アイコンを長押し| MQTT のオン・オフを切り替えます|
| QR コードアイコンをクリック| デバイスの QR コードを表示します |

</TabItem>

<TabItem value="16" label="ノードページ">
| 操作方法 | 動作 |
|---|---|
| ノードをクリック| 詳細情報を表示します|
| ノードを長押し| プライベートチャットを開きます|
| ノードの位置を表示| 地図上にノードの位置を表示します|

</TabItem>

<TabItem value="17" label="チャンネルページ">
チャンネルを長押しすると、通知の有効・無効を切り替えられます。チャンネルを選択してクリックすると、チャットウィンドウが開きます。

</TabItem>

<TabItem value="18" label="メッセージページ">
チャットを長押しすると削除できます。チャットを選択してクリックすると、チャットウィンドウが開きます。

</TabItem>

<TabItem value="19" label="設定ページ">

| 操作方法 | 動作 |
|---|---|
| User Short Name | デバイスの短縮名を変更します|
| User Long Name | デバイスの正式名を変更します|
| Screen Pin | デバイス起動時のパスワードを設定します |
| Configuration Pin | 設定変更時のパスワードを設定します |
| Region | LoRa の地域を設定します|
| Modem Preset| LoRa のプリセットを設定します |
| Channel | チャンネルを編集します|
| Device Role | 役割を設定します |
| WiFi | WiFi の SSID とパスワードを設定します |
| Screen Timeout| 画面のタイムアウトを設定します|
| Screen Brightness| 画面の明るさを設定します|
| Theme| 暗い背景と明るい背景のテーマを切り替えます |
| Screen Calibration | 画面を調整します|
| Language| 表示言語を切り替えます|
| Factory Reset | 設定を初期値に戻します |
| NodeDB Reset | ノードデータを消去します |
| Clear Chat History | チャット履歴を消去します |
| Reboot（緑色のアイコン） | デバイスを再起動します |
| Turn Off（赤色のアイコン） | デバイスの電源を切ります |

</TabItem>

<TabItem value="20" label="ツール">
| 操作方法 | 動作 |
|---|---|
| Mesh Detector| 検出されたアクティブなノードを表示します |
| Signal Scanner| 選択したノードの RSSI と SNR を表示します |
| Trace Route| 選択したノードへの経路を表示します |
| Statistic | パケットのデコード情報を表示します |
| Packet Log | デバイスログを表示します|

</TabItem>
</Tabs>

</TabItem>

<TabItem value="13" label="BaseUI">

<Tabs>

<TabItem value="21" label="ホーム">
| 操作方法 | 動作 |
|---|---|
| "Sleep Screen" を選択 | ディスプレイを一時的にオフにします。ユーザーボタンを押すと復帰します |
| "Send Position" を選択 | メッシュ上のノードにデバイスの位置を手動で通知します（検出が速くなります） |

</TabItem>

<TabItem value="23" label="ノード">

"Node Action" に移動します

| 操作方法 | 動作 |
|---|---|
| "Favorite" を選択 | 選択したノードをお気に入りに登録します|
| "Trace Route" を選択 | 選択したノードへの経路を追跡します |

</TabItem>

<TabItem value="24" label="位置">
| 操作方法 | 動作 |
|---|---|
| "GPS Toggle" を選択 | GPS のオン・オフを切り替えます|
| "GPS Format" を選択 | PS の形式を切り替えます|
| "Compass Headings" を選択 | "N" の方位を動的、固定、凍結の間で切り替えます |
| "Compass Calibrate" を選択 | 30 秒間のコンパス調整を開始します |
</TabItem>

<TabItem value="25" label="LoRa">
| 操作方法 | 動作 |
|---|---|
| "LoRa Region" を選択 | LoRa の地域を選択します |
| "Device Role" を選択 | デバイスの役割を切り替えます |
| "Radio Preset" を選択 | 利用可能なプリセットから選択します|

</TabItem>

<TabItem value="26" label="システム">
| 操作方法 | 動作 |
|---|---|
| "Notifications" を選択 | ビープ音の有効・無効を切り替えます|
| "Bluetooth Toggle" を選択 | Bluetooth の有効・無効を切り替えます|
| "Reboot/Shutdown" を選択 | デバイスを手動で再起動するか、電源を切ります|

</TabItem>

</Tabs>

</TabItem>
</Tabs>

## よくある質問

### デバイスを BLE でスマートフォンとペアリングできない

- MUI を使用している場合は、スマートフォンとペアリングする前に Bluetooth ペアリングモードに切り替えてください。切り替えないと、スマートフォンがデバイスを認識できません。`Setting` ページに移動し、`Reboot/Shutdown` をクリックしてから、`Bluetooth icon` をクリックします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BluetoothModeMUI.png" alt="pir" width={800} height="auto" /></p>

- BaseUI を使用している場合、WiFi を設定して有効にすると、スマートフォンのアプリとはネットワーク経由でのみ接続できます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Network%20Connection.png" style={{width:350, height:'auto'}}/></div> 

### デバイスを WiFi に接続できない

- `2.4g Wifi` に接続していることを確認してください。デバイスは 5G WiFi に接続できません。通常、スマートフォンのテザリングは設定で 2.4 GHz に変更できます。まずスマートフォンのテザリングで試すことができます。

- WiFi 名と WiFi パスワードを設定してから、WiFi を有効にしてください。

WiFi の IP アドレスが空欄で、WiFi アイコンが灰色の場合、WiFi は無効です。WiFi の IP アドレスが表示され、WiFi アイコンが白色の場合、WiFi は有効です。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiStatus.png" alt="pir" width={900} height="auto" /></p>

### デバイスの電源が自動的に切れる

**症状**

- デバイスの電源を入れると、しばらくして自動的に電源が切れるか、再起動します。
- シリアルポートのログがしばらく出力された後、停止しました。

 これは、メッセージの送信処理が完了していないときや設定中など、デバイスが処理中の状態で手動で強制的に再起動したり、電源を切ったりしたことが原因である可能性があります。

**トラブルシューティング**

フラッシュを消去してから、最新のファームウェアを再書き込みする必要があります。

### 工場出荷時設定へのリセット

デフォルト設定に戻すには、工場出荷時設定へのリセットを実行します。リセットには2つの方法があります。

<Tabs>

<TabItem value="7" label="MUI で設定">

`Setting` ページに移動し、`Configure Reset` をクリックして `Factory Reset` を選択し、`OK` をクリックします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/FactoryResetMUI.png" alt="pir" width={900} height="auto" /></p>

デバイスがデフォルト設定で再起動します。

</TabItem>

<TabItem value="9" label="スマートフォンで設定">

アプリの `Factory Reset` ボタンをクリックします。デバイスが工場出荷時の設定で自動的に再起動します。
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Factory.png" alt="pir" width={400} height="auto" /></p>

</TabItem>

</Tabs>

### ダイレクトメッセージの送信失敗

#### NodeDB のリセット

NodeDB は、現在のメッシュネットワークで検出されたノードの情報を保存するローカルデータベースです。特定のノードと通信できない場合、NodeDB にそのノードの古い情報が保存されている可能性があります。情報を更新する必要があります。

<Tabs>

<TabItem value="7" label="MUI で設定">

`Setting` ページに移動し、`Configure Reset` をクリックして `NodedB Reset` を選択し、`OK` をクリックします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/NodedbL2.png" alt="pir" width={900} height="auto" /></p>

デバイスが再起動します。

</TabItem>

<TabItem value="9" label="スマートフォンで設定">

アプリを開き、対象のデバイスに接続します。**Settings**->**Device**->**Device Config**->**Reset NodeDB** に移動します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDB3.png" alt="Device entry in Settings" width={300} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDB4.png" alt="Reset NodeDB button in Device Config" width={300} height="auto" /></p>

</TabItem>
</Tabs>


#### ユーザー情報の交換

各ノードは定期的に自身のノード情報を送信し、メッシュ内の他のノードがそのノードを「検出」して「認識」できるようにします。2つのノードが互いに通信するには、ノード情報を交換する必要があります。リスト内の別のノードとプライベートメッセージを送受信できない場合は、アプリで手動で情報交換を促すことができます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/USERINFO.png" alt="Device entry in Settings" width={300} height="auto" /></p>

#### 秘密鍵の再生成

各ノードは公開鍵と秘密鍵のペアを持っています。暗号化されたプライベートメッセージを交換する際、送信者は受信者の公開鍵でメッセージを暗号化し、その受信者の秘密鍵でのみ復号できます。そのため、2つのノードは互いの公開鍵を知ることで、プライベートに通信できます。あるノードでプライベートメッセージの送信が繰り返し失敗する場合は、そのノードの秘密鍵を再生成してみてください。再生成後、他のデバイスのノードリストからそのノードを削除し、再接続して新しい公開鍵を取得できるようにします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/RenerateKey.png" alt="Device entry in Settings" width={600} height="auto" /></p>

設定を有効にするため、問題のあるデバイスを再起動します。

:::note
鍵の再生成後、他のデバイスはそのノードに再接続する必要があります。そのため、他のデバイスのノードリストからそのノードを削除することをお勧めします。
:::

### 信号品質

- **SNR** は通信リンクの品質を示します。正常なデバイスは通常、-7 dB を上回る値で動作します。SNR が -10 dB を下回るデバイスは、性能が低いことを示します。

- **RSSI** はデバイスとその周囲の環境の両方によって決まります。正常なデバイスは通常、-110 dBm を上回る値で動作します。RSSI が -115 dBm を下回るデバイスは、性能が低いと見なされます。

      最良の信号状態を得るには、干渉が少なく、障害物のない開けた場所でデバイスを使用してください。

### メッセージが一方向にしか届かないのはなぜですか？

別のノードからのメッセージは定期的に受信できるのに、返信がほとんど届かない場合は、**非対称リンク**が発生している可能性があります。例えば、高出力のノードからの信号は届いても、返信の信号が弱すぎて相手に受信されないことがあります。そのノードの近くにある干渉源によって、返信がかき消されることもあります。メッセージが1回届かなかっただけでは、ハードウェアの故障とは判断できません。

1. 両方の無線機で地域、モデムプリセット、周波数スロットが同じであることを確認します。チャンネルをテストする場合は、チャンネル名と鍵も一致させます。
2. 開けた場所で近距離に配置し、そのチャンネルで番号付きのメッセージを交互に数通送信します。各端末に実際に届いた番号を確認します。ブロードキャストの確認応答は、別のノードがメッセージを中継したことを示しているだけの場合があります。
3. 元の距離で同じテストを繰り返します。一方向だけが不安定になる場合は、アンテナを高くするか、受信側のノードを近くの送信機から離して再試行します。

### バッテリーマッピング

```bash
#define OCV_ARRAY 4180, 4040, 3864, 3800, 3745, 3710, 3687, 3663, 3623, 3482, 3300 
```

### 他のノードで自分の位置がずれて表示されるのはなぜですか？

これは想定された動作であり、GPS やハードウェアの故障ではありません。各チャンネルには **Position precision** 設定があり、デフォルトは **13 ビット**です。この設定では、ブロードキャストする位置が約 ±2.9 km のグリッドに丸められます（共有チャンネルのプライバシー保護のためのデフォルト設定）。一方、自分のデバイスには Bluetooth 経由で完全な精度の測位結果が表示されるため、自分の位置は正確に見えますが、他のノードにはずれて表示されます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-off.png" alt="Precise location off, slider at ±2.9 km" width={300} height="auto" /></p>

完全な精度で送信するには、**すべての**デバイスでこの設定を有効にします。

1. Meshtastic アプリで **Channels** を開き、使用するチャンネルをタップします。
2. **Precise location** をオンにします（精度が 32、つまり完全な精度に設定されます）。
3. 各デバイスで繰り返します。この設定は送信側で有効になります。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-on.jpg" alt="Precise location on (full precision)" width={300} height="auto" /></p>

CLI を使用する場合：`meshtastic --ch-set module_settings.position_precision 32 --ch-index 0`

**注（ファームウェア 2.8 以降）：** パブリックチャンネル（鍵なし、デフォルト鍵、または1バイトの鍵）は15ビット（約729 m）に制限されます。完全な精度を使用するには、**ランダムな鍵を持つプライベートチャンネル**を使用してください。

### ファームウェアの書き込み後も画面が黒いままになる

書き込みツールが完了したかエラーを報告した後も画面が黒いままの場合は、**RST** を1回押します（右側の microSD スロットの下にあります）。Meshtastic が起動すれば、復旧は完了です。

**再書き込みの前に L2 Pro のディスプレイをテストする**

画面が黒いままの場合は、**Wio Tracker L2 Pro** のカラー LCD 向けの試験的なテストを試してください。このテストはディスプレイをリセットし、バックライトを点灯します。テストは RAM 上で実行され、ファームウェアと設定は変更されません。

1. [L2-Pro-Screen-Test-v1.0.zip](https://files.seeedstudio.com/wiki/Display_Recovery/L2-Pro-Screen-Test-v1.0.zip) をダウンロードして解凍します。デスクトップ版の Chrome または Edge で `L2-Screen-Test.html` を開きます。他の書き込みツールやシリアルモニターをすべて閉じ、他の ESP ボードを取り外します。
2. L2 Pro の電源を **OFF** にし、USB データケーブルでコンピューターに接続します。**U/B** を押したまま電源を **ON** にし、2秒待ってから **U/B** を離します。ダウンロードモードでは画面が黒いのは正常です。
3. モデルを確認し、**Run screen test** をクリックして、トラッカーの USB シリアルポートを選択し、**Connect** をクリックします。ポートが表示されない場合は、別のデータケーブルまたは USB ポートを試し、手順2を繰り返します。それでもポートが表示されない場合は、**U/B** を離して **RST** を1回押し、接続の問題を [Seeed サポート](mailto:techsupport@seeed.io)に報告してください。この場合、ディスプレイテストは実行されていません。
4. テストが終了するまでトラッカーを確認し、**Save log** をクリックします。

**LCD には何が表示されますか？**

<p style={{textAlign: 'center'}}><a href="https://files.seeedstudio.com/wiki/Display_Recovery/L2-Pro-Screen-Test-Guide.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/Display_Recovery/L2-Pro-Screen-Test-Guide.png" alt="L2 Pro LCD test. White, red, green and blue screens lead to eight vertical bars. A dark screen, a faint glow without an image or incomplete bars are abnormal during the test." width={920} height="auto" /></a></p>

- **正常。** 白、赤、緑、青がそれぞれ約2秒間、画面全体に表示されます。その後、**RST** を押すまで8本の縦棒が表示されます。右端の棒は仕様上、黒色です。
- **異常。** テスト中に画面が完全に暗いままになる、画像が表示されずにかすかに光る、1色のまま停止する、または棒が不完全もしくは歪んで表示されます。画面が黒いままでも、ブラウザーに `Test finished` と表示されることがあります。

**インストール済みのファームウェアに戻る**

**U/B** を離し、**RST** を1回押します。通常の起動画面とメニューが表示されれば、ここで終了できます。画面が黒いまま、または再び黒くなる場合は、保存したログを [Seeed サポート](mailto:techsupport@seeed.io)に送信してください。カラーバーが表示されたか、かすかに光っただけか、まったく光らなかったかを伝えてください。

**デバイスがまだ起動しない場合は Meshtastic を再インストールする**

L2 がまだ起動しない場合は、USB ダウンロードモードを使用してファームウェアを再インストールします。

1. 電源スイッチを **OFF** にスライドします。USB-C データケーブルで L2 をコンピューターに直接接続します。
2. **U/B**（電源スイッチのすぐ下にあるボタン）を長押しします。押したままスイッチを **ON** にスライドします。約2秒待ってから **U/B** を離します。

   <p style={{textAlign: 'center'}}>
     <a href="https://files.seeedstudio.com/l2-pro-games/L2_USB_Recovery.gif">
       <img src="https://files.seeedstudio.com/l2-pro-games/L2_USB_Recovery.gif" alt="Holding the U/B button while sliding the Wio Tracker L2 power switch to ON, then releasing U/B." width={270} height={480} loading="lazy" />
     </a>
   </p>

3. ダウンロードモードでは画面は黒いままです。デスクトップ版の Chrome または Edge で [Meshtastic Web Flasher](https://flasher.meshtastic.org/) を開き、**Seeed Wio Tracker L2** を選択してファームウェアのバージョンを選び、**Flash** をクリックします。選択を求められたら、L2 の USB シリアルポートを選択します。ポートが表示されない場合は、別の USB データケーブルまたは USB ポートを試し、手順 1 と 2 を繰り返してください。
4. 書き込みツールにインストール完了と表示されるまで、USB ケーブルを接続したままにします。**U/B** を離した状態で **RST** を一度押し、Meshtastic を起動します。

書き込みが成功した後も L2 の画面が黒いままの場合は、まず L2 の工場出荷時のファームウェアまたは Meshtastic `2.8.2 beta` を試してから、必要なバージョンを書き込んでください。

### トラッカーの座標がゼロと表示される、または GPS で測位できないのはなぜですか？

Meshtastic アプリで[位置設定](https://meshtastic.org/docs/configuration/radio/position/)を開きます。内蔵受信機を使用するには、**GPS Mode** を **Enabled** に設定し、**Fixed Position** をオフにします。変更を保存し、空が開けた場所でトラッカーを最大 15 分間動かさずに置いてください。座標がゼロのままの場合は、以下のテストを試してください。

**屋外 GPS テストを実行する**

この一時的なテストは、**カラー LCD を搭載した Wio Tracker L2 および L2 Pro** の RAM 上で実行されます。インストール済みのファームウェアと設定はそのまま維持されます。L2 Pro は事前に充電してください。L2 ボードには、充電済みの対応バッテリーを接続してください。

1. [L2-GPS-Outdoor-v1.1.zip](https://files.seeedstudio.com/l2-pro-games/L2-GPS-Outdoor-v1.1.zip) をダウンロードして展開し、デスクトップ版の Chrome または Edge で `L2-GPS-Outdoor.html` を開きます。他のシリアルツールは閉じてください。
2. トラッカーの電源を**オフ**にし、USB データケーブルを接続します。**U/B** を押したまま電源を**オン**にし、2 秒待ってから **U/B** を離します。
3. ページ上でモデルを確認し、**Load into RAM** をクリックしてトラッカーの USB ポートを選択します。トラッカーに **READY** と表示されるまで待ちます。電源スイッチを**オン**のままにして、USB を取り外します。
4. 屋外で **U/B** を一度押して離します。**LIVE** が表示され、タイマーが動き始めることを確認します。空がよく見える場所で、**RESULT** が表示されるまでトラッカーを最大 15 分間動かさずに置いてください。

<div style={{display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "1rem", marginBottom: "1rem"}}>
  <figure style={{flex: "1 1 270px", maxWidth: "340px", margin: 0, textAlign: "center"}}>
    <a href="https://files.seeedstudio.com/l2-pro-games/L2-GPS-Ready.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/l2-pro-games/L2-GPS-Ready.png" alt="READY screen prompting you to press U/B to start the test" style={{width: "100%", height: "auto", borderRadius: "6px"}} /></a>
    <figcaption><strong>READY</strong> · U/B の操作待ち</figcaption>
  </figure>
  <figure style={{flex: "1 1 270px", maxWidth: "340px", margin: 0, textAlign: "center"}}>
    <a href="https://files.seeedstudio.com/l2-pro-games/L2-GPS-Live.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/l2-pro-games/L2-GPS-Live.png" alt="LIVE screen at eight seconds with valid GPS messages and no fix yet" style={{width: "100%", height: "auto", borderRadius: "6px"}} /></a>
    <figcaption><strong>LIVE</strong> · タイマーが動作中、測位を試行中</figcaption>
  </figure>
</div>

タイマーが進んでいれば、テストは実行中です。`RX` と `NMEA` のカウントが増えていれば、トラッカーがバイトデータを受信し、有効なメッセージを読み取っていることを示します。この時点では、まだ測位を試行している場合があります。

**READY のままですか？** テストはまだ実行画面に進んでいません。**U/B** を完全に離してから、約半秒間押してください。変化がない場合は、テストを再読み込みし、USB を接続した状態で **U/B** を押してみてください。USB を取り外したときにトラッカーが再起動する場合は、バッテリーを確認してテストを再読み込みしてください。

**トラッカーで結果を確認する**

<div style={{display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "1rem", marginBottom: "1rem"}}>
  <figure style={{flex: "1 1 270px", maxWidth: "340px", margin: 0, textAlign: "center"}}>
    <a href="https://files.seeedstudio.com/l2-pro-games/L2-GPS-Fix.jpg" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/l2-pro-games/L2-GPS-Fix.jpg" alt="Photo of the L2 showing GPS FIX at 54 seconds, with a first fix at 44 seconds" style={{width: "100%", height: "auto", borderRadius: "6px"}} /></a>
    <figcaption><strong>GPS FIX</strong> · 実際のテスト写真</figcaption>
  </figure>
  <figure style={{flex: "1 1 270px", maxWidth: "340px", margin: 0, textAlign: "center"}}>
    <a href="https://files.seeedstudio.com/l2-pro-games/L2-GPS-No-Fix.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/l2-pro-games/L2-GPS-No-Fix.png" alt="Simulated NO FIX screen after 15 minutes with four satellites in view and none used" style={{width: "100%", height: "auto", borderRadius: "6px"}} /></a>
    <figcaption><strong>NO FIX</strong> · 15 分経過後の例</figcaption>
  </figure>
</div>

写真は、**44 秒**で初回測位（`TTFF`）し、**54 秒**で測位が確認されたことを示しています。受信機は最大 19 基の衛星を捕捉し（`MAX SV`）、最大 5 基を使用しました（`MAX U`）。これらの数値は条件によって異なります。**NO FIX** が一度表示されただけでは、ハードウェアの故障とは判断できません。

| 画面表示 | 意味と対処方法 |
| --- | --- |
| **GPS FIX** | 受信機が約 10 秒間測位を維持しました。再起動後も Meshtastic の座標がゼロと表示される場合は、位置設定を再確認してください。 |
| **BRIEF FIX** | 受信機は測位しましたが、10 秒間の測位を確認できませんでした。トラッカーを動かさずに置いて再試行してください。 |
| **NO FIX** | 15 分以内に有効な位置情報を取得できませんでした。建物や木から離れた場所で再試行してください。 |
| **NO UART DATA** | 受信機からバイトデータを受信しませんでした。`RX` のカウントを含む画面の写真を保存してください。 |
| **NO VALID NMEA**、**NMEA ONLY** または **DATA LOST** | テストが有効な GPS メッセージを読み取れなかったか、位置ステータスが不足していたか、データストリームが途切れました。問題を報告する際は、`NMEA` と `BAD` のカウントを含めてください。 |
| **POWER ERROR** または **UART ERROR** | テストが GPS の電源制御を確認できなかったか、シリアルポートエラーが発生しました。表示されたメッセージを正確に記録してください。 |

**再起動する前に写真を撮ってください。** ブラウザーのログにはセットアップの情報のみが記録されます。**U/B** を押すとテストを繰り返せます。通常のファームウェアに戻るには、**U/B** を離して **RST** を一度押します。問題が解決しない場合は、写真と Meshtastic のファームウェアバージョンを [Seeed サポート](mailto:techsupport@seeed.io)に送ってください。画面が **READY** のままだった場合は、USB 接続時にボタンが動作したかどうかもお知らせください。

## リソース

- [消費電力の計算](https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/wio-tracker-l2%20power%20consumption%20.xlsx)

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
