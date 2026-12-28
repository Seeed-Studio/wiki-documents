---
description: Wio Tracker L1 シリーズを使い始める
title: Meshtastic を使い始める
keywords:
  - Meshtastic
image: https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/wio-tracker-l1.webp
slug: /get_started_with_meshtastic_wio_tracker_l1
sku: 114993648,114993649,114993653,114993654
sidebar_position: 2
last_update:
  date: 11/26/2026
  author: Advent Jiang
createdAt: '2025-06-17'
updatedAt: '2026-11-26'
url: https://wiki.seeedstudio.com/ja/get_started_with_meshtastic_wio_tracker_l1/
---

import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

:::tip
Wio Tracker L1 シリーズは同じハードウェア構成を採用しています。動画ガイドは L1 Pro 向けですが、L1 シリーズの他のすべての製品にも適用できます。
:::

## 動画チュートリアル

### パート 1 開封

L1、L1 Lite、L1 E-Ink モデルを初めて使用する場合は、USB 電源に接続した後、電源スイッチを上に上げて電源を入れます。

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/Wi_YmE76YcY?si=Ad-pUhle5X9QppPR" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### パート 2 ファームウェアの書き込み

:::caution note
ファームウェアの更新には `don't use NRF-OTA`。デバイスが完全に動作しなくなるおそれがあります。
:::

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/hcjai4J1894?si=S_jaEfXVThWXscVJ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### パート 3 デバイスの使用方法

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/Q97w2ompPtI?si=yLbAgE4cBbT6NbHS" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

#### 4 方向ジョイスティック

現在、L1 E-Ink の `latest Alpha firmware` は 4 方向ジョイスティックに対応しています。ジョイスティックを使用するには、[こちらをクリック](https://wiki.seeedstudio.com/ja/get_started_with_meshtastic_wio_tracker_l1/#パート-2-ファームウェアの書き込み)してファームウェアを更新してください。 

#### メニューバー

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/Menu.jpeg" alt="pir" width={600} height="auto" /></p>
メニューバーに対応しているのはファームウェア 2.7 のみです。メニューバーを使用するには、[ファームウェア書き込みチュートリアル](https://wiki.seeedstudio.com/ja/get_started_with_meshtastic_wio_tracker_l1/#パート-2-ファームウェアの書き込み)に従ってファームウェアを更新してください。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/version.png" alt="pir" width={600} height="auto" /></p>

#### ブザー

ブザーをオンまたはオフにするには、まず `update the firmware` を実行してバージョン `2.7` に更新してください。メニューバーがあるのはファームウェアのバージョン 2.7 のみです。

- ブザーをオンにする
Setting（歯車の形をしたアイコン） -> Notification -> Buzzer Action -> Disable
- ブザーをオフにする
Setting（歯車の形をしたアイコン） -> Notification -> Buzzer Action -> All enabled

<div class="table-center">
<iframe width="350" height="450" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/buzzer%20_turnonturnoff.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

### パート 4 スマートフォンへの接続

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/OFtUwN3z0tI?si=9zr3j-hLuoj0-CXi" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### パート 5 さまざまな状態

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/eZa8kfUD2e4?si=3Fe_30obcercIXXO" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

## はじめに

:::danger note
デバイスが以下の状態にあるときは、手動で再起動したり電源を切ったりしないでください。デバイスが動作しなくなるおそれがあります。

1. メッセージの送信処理が完了していない
2. 設定中
:::

### ファームウェアの書き込み

:::caution note
ファームウェアの更新には `don't use NRF-OTA`。デバイスが完全に動作しなくなるおそれがあります。
:::

**1W** モデルの場合は、[Wio Tracker L1 1W の書き込み手順](/ja/get_started_with_wio_tracker_l1_1w/#ファームウェアの書き込み)に従って専用のファームウェアを選択してください。

[Meshtastic Web Flasher](https://flasher.meshtastic.org/) にアクセスします。

L1、L1 Lite、L1 Pro の場合は、対象デバイスとして `Seeed Wio Tracker L1` を選択し、最新のファームウェアを選んでから `Flash` をクリックします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/select-wio-tracker.png" alt="pir" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/flash-wio-tracker.png" alt="pir" width={800} height="auto" /></p>

L1 E-Ink の場合は、対象デバイスとして `Seeed Wio Tracker L1 E-Ink` を選択し、最新のファームウェアを選んでから `Flash` をクリックします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/img/E-Ink%20Flash%201.png" alt="pir" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src=" https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/img/E-Ink%20Flash%202.png" alt="pir" width={800} height="auto" /></p>

デバイスの電源を入れ、`Enter DFU Mode` をクリックします。`Tracker L1` という名前のシリアルポートが表示されるので、クリックして接続すると、`Tracker L1` という名前のドライブが表示されます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/52840-connect.png" alt="pir" width={800} height="auto" /></p>

UF2 ファイルを DFU ドライブにドラッグします。ファイルがダウンロードされ、デバイスが再起動すると、ファームウェアが書き込まれます。

### デバイスの電源を入れる

USB ケーブルを接続してデバイスを有効にします。電源スイッチを上に上げて電源を入れます。

:::tip
ボタンを押してもデバイスが反応しない場合は、まず充電してください。急速充電器は使用しないでください。
:::

### アプリ経由で接続する

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>

<TabItem value="ios" label="iOS アプリ">

- Bluetooth パネルで対象デバイスを選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/device_select123.jpeg" alt="pir" width={300} height="auto" /></p>

- ディスプレイに表示されたコードを入力し、`OK` をクリックしてデバイスに接続します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/pairing_code123.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android アプリ">

- `+` をクリックして対象デバイスを選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/an-choose-new.png" alt="pir" width={600} height="auto" /></p>

- コード（デフォルトのコードは `123456`）を入力し、`OK` をクリックしてデバイスに接続します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/an-click-ok-new.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

### LoRa を設定する

メッシュネットワークで通信を開始するには、地域を設定する必要があります。この設定はデバイスが使用する周波数帯を制御するため、使用する地域に合わせて設定してください。

<Tabs>
<TabItem value="ios" label="iOS アプリ">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/configure_LoRa123.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android アプリ">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/an-region-new.png" alt="pir" width={300} height="auto" /></p>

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
**EU_868** では、直近 1 時間を対象に毎分計算される、1 時間あたり 10% のデューティサイクル制限を遵守する必要があります。制限に達すると、再び送信が許可されるまでデバイスは送信を停止します。
:::

デバイスの LoRa 地域を設定したら、必要に応じて[LoRa 設定](https://meshtastic.org/docs/configuration/radio/lora/)を続けて行うことができます。

## 詳細設定

### ウェブサイト経由で接続する

ウェブサイトでテキストメッセージを送信し、他のノードと通信するには、デバイスを [Meshtastic ウェブサイト](https://client.meshtastic.org/messages/broadcast/0)に接続します。

  ステップ 1：ウェブサイトを開く

[こちらをクリック](https://client.meshtastic.org/messages/broadcast/0)してウェブサイトにアクセスします。
 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshtasticWeb.png" alt="pir" width={1000} height="auto" /></p>

  ステップ 2：新しいデバイスを追加する

    "+ New Connection" をクリックします。 

  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteAddNewConnection.png" alt="pir" width={600} height="auto" /></p>

    接続方法は 2 つあります。お好みの方法を選択してください。

 方法 1：Bluetooth 経由

    Bluetooth 接続を選択します。ポップアップウィンドウでデバイス ID を選択します。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshWebBluetooth.png" alt="pir" width={1000} height="auto" /></p>

 方法 2：シリアル接続

    シリアル接続を選択します。デバイスマネージャーを開き、デバイスが接続されているポートを確認します。ポップアップウィンドウでそのポートを選択します。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteSerialConnection.png" alt="pir" width={1000} height="auto" /></p>

    デバイスが一覧に表示されます。クリックして接続します。接続に成功すると、ウェブサイト上でデバイスの状態を直接確認できます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteConnectionSuccess.png" alt="pir" width={300} height="auto" /></p>

### GPS の設定

GPS を有効にしてください。更新間隔とブロードキャスト間隔を調整することで、より最新の位置情報を取得できます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS.png" alt="pir" width={500} height="auto" /></p>

iOS では、`Accurate Location` をオンにしてください。そうしないと、測位にずれが生じる場合があります。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/IOSAccurateLocation.jpg" alt="pir" width={200} height="auto" /></p>

### センサーの接続

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/SensorConnection.jpg" alt="pir" width={700} height="auto" /></p>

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

<TabItem value="ios" label="IOS">

- センサーデータを取得するには、Telemetry を有効にします。OLED 画面にセンサーデータを表示する場合は、`on screen` を有効にします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/temp_sensor123.png" alt="pir" width={900} height="auto" /></p>

</TabItem>

<TabItem value="Android" label="Android">

- センサーデータを取得するには、Telemetry を有効にします。OLED 画面にセンサーデータを表示する場合は、`on screen` を有効にします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/TelemetryAndroid.png" alt="pir" width={900} height="auto" /></p>

</TabItem>
</Tabs>

`on screen` を有効にすると、OLED にセンサーデータが表示されます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Telemetryscreen.jpg" alt="pir" width={800} height="auto" /></p>

### 画面の接続

- E-Ink 画面
  互換性のある E-Ink 画面は[こちら](https://www.seeedstudio.com/2-13-Monochrome-ePaper-Display-with-122x250-Pixels-p-5778.html)から入手できます。

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/E-Ink_Screen_Connection.jpg" alt="pir" width={300} height="auto" /></p>

- OLED 画面
互換性のある OLED 画面は[こちら](https://www.seeedstudio.com/1-3inch-OLED-128-64-White-FPC-p-6614.html)から入手できます。現在の OLED ドライバーは SSD1306 です。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/OLED_Screen_Connection.jpg" alt="pir" width={300} height="auto" /></p>

### 仮想キーボード

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/virtual_keyboard.png" alt="pir" width={600} height="auto" /></p>
ファームウェアのバージョン 2.7 で仮想キーボードがサポートされました！デバイス上で直接メッセージを入力し、他のデバイスと通信できます。[ファームウェア書き込みチュートリアル](https://wiki.seeedstudio.com/ja/get_started_with_meshtastic_wio_tracker_l1/#パート-2-ファームウェアの書き込み)に従ってファームウェアを更新してください。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/version.png" alt="pir" width={600} height="auto" /></p>

### 着信音の設定

`Settings` -> `Ringtone Config` に移動し、外部通知に使用する RTTTL 着信音文字列を入力します。

<Tabs>
<TabItem value="ios" label="iOS アプリ">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/configure_ringtone123.png" alt="pir" width={500} height="auto" /></p>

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

## よくある質問

### ファームウェア更新の失敗 / OTA 復旧

NRF-OTA ファームウェア更新後に Wio Tracker L1 が応答しなくなった場合は、以下をお試しください。

1. USB データケーブルでデバイスをコンピューターに接続し、Reset ボタンを 2 回押して[手動で DFU モードに入ります](#DFU-に入れない-DFU-モードに手動で入る)。
2. UF2 ドライブが表示されたら、[ファームウェアの書き込み](#ファームウェアの書き込み)ガイドに従って、適切なアプリケーションファームウェアを再インストールします。
3. それでもデバイスを復旧できず、DFU シリアルポートが利用可能な場合は、[デバイスの起動不能とブートローダーの復旧](#デバイスの起動不能-ブートローダーのインストール)に従い、その後アプリケーションファームウェアを再インストールします。

デバイスが DFU モードに入れない場合や、コンピューターに認識されない場合は、テクニカルサポートにお問い合わせください。

### デバイスの起動不能とブートローダーの復旧 {#device-bricked--bootloader-installation}

**説明：**

デバイスが応答せず、LED も点灯せず、アプリとペアリングできない状態です。独自のファームウェアを書き込んだ後にデバイスが完全に動作しなくなった場合は、ブートローダーの再インストールもお試しください。

ブートローダーは、`adafruit-nrfutil` を使用して USB シリアルポート（シリアル DFU）経由で復元します。

:::danger note
書き込み中はケーブルの接続を安定させ、シリアルポート番号が変わった場合でも、ケーブルを**絶対に**抜かないでください。
:::

**ステップ 1：準備**

- Wio Tracker L1 シリーズのデバイス（L1 / L1 Pro）
- 正常に動作することが確認済みの USB データケーブル（充電専用ケーブルは不可）
- Python 3 と pip がインストールされた Windows、macOS、または Linux の PC
- ブートローダーパッケージ：[こちらからブートローダーをダウンロード](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip) — ZIP は展開しないでください。`adafruit-nrfutil` がそのまま使用します

**ステップ 2：adafruit-nrfutil のインストール**

<Tabs>
<TabItem value="windows" label="Windows">

Python 3 と pip が使用可能であることを確認します（pip がない場合は、まず `python -m ensurepip --upgrade` を実行します）。

```
python --version
python -m pip --version
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/00_python_pip_check.png" alt="Check Python and pip on Windows" width={600} height="auto" /></p>

次にインストールして確認します（このガイドでテストしたバージョンは `0.5.3.post16` です）。

```
python -m pip install --user adafruit-nrfutil
adafruit-nrfutil version
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/01_nrfutil_version.png" alt="adafruit-nrfutil version output on Windows" width={600} height="auto" /></p>

</TabItem>

<TabItem value="macos" label="macOS">

```
python3 --version
python3 -m pip install --user adafruit-nrfutil
adafruit-nrfutil version
```

pip がない場合は、まず `python3 -m ensurepip --upgrade` を実行します。

</TabItem>

<TabItem value="linux" label="Linux">

Ubuntu/Debian では、pipx を使用して `adafruit-nrfutil` をインストールします。これにより、ツールがシステムの Python 環境から分離され、`externally-managed-environment` エラーを回避できます。

```bash
sudo apt update
sudo apt install pipx
pipx install adafruit-nrfutil
pipx ensurepath
```

Fedora では、apt の代わりに `sudo dnf install pipx` を使用します。ターミナルを開き直し、次のように確認します。

```
adafruit-nrfutil version
```

</TabItem>
</Tabs>

:::note
バージョンは必ず `adafruit-nrfutil version` で確認してください。`adafruit-nrfutil --version` は使用しないでください。
:::

**ステップ 3：シリアルポートの確認**

デバイスのシリアルポートを確認します。以下の例は PC によって異なります。

<Tabs>
<TabItem value="windows" label="Windows">

**Device Manager → Ports (COM & LPT)** を開きます。例：

```
USB Serial Device (COM43)
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/02_normal_com_port.png" alt="Wio Tracker L1 serial port in Windows Device Manager" width={600} height="auto" /></p>

</TabItem>

<TabItem value="macos" label="macOS">

```
ls /dev/cu.*
```

デバイスは `/dev/cu.usbmodemXXXX` として表示されます。

</TabItem>

<TabItem value="linux" label="Linux">

```
ls /dev/ttyACM*
```

デバイスは通常 `/dev/ttyACM0` として表示されます。何も表示されない場合は、`ls /dev/ttyUSB*` も試してください。デバイスの接続前後の結果を比較して、ポートを特定します。DFU モードに入るとポート番号が変わる場合があるため、再度確認してください。

`/dev/ttyACM0` を実際のポートに置き換えて、ポートの権限を確認します：

```bash
ls -l /dev/ttyACM0
```

Ubuntu/Debian では、シリアルポートは通常 `dialout` グループに属します。`Permission denied` が表示され、ポートが `dialout` に属している場合は、ユーザーをそのグループに追加します：

```bash
sudo usermod -aG dialout "$USER"
```

変更を有効にするには、ログアウトしてから再度ログインしてください。他のディストリビューションでは、`ls -l` で表示されるシリアルアクセス用グループを使用し、そのディストリビューションの手順に従ってください。

</TabItem>
</Tabs>

**ステップ 4：ブートローダーを書き込む**

ポートをステップ 3 で確認したものに置き換えます：

デバイスに接続しているシリアルモニターやブラウザーの書き込みツールをすべて閉じます。`Reset` を2回押してすでに DFU モードに入っている場合は、現在の DFU ポートを使用し、以下のコマンドから `--touch 1200` を省略してください。

<Tabs>
<TabItem value="windows" label="Windows">

```
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p COM43 -b 115200 --singlebank --touch 1200
```

ZIP ファイルがターミナルの現在のフォルダーにない場合は、`--package` にフルパスを指定します。例：`"C:\path\to\wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip"`。

</TabItem>

<TabItem value="macos" label="macOS">

```
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p /dev/cu.usbmodemXXXX -b 115200 --singlebank --touch 1200
```

</TabItem>

<TabItem value="linux" label="Linux">

```
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p /dev/ttyACM0 -b 115200 --singlebank --touch 1200
```

</TabItem>
</Tabs>

**ステップ 5：シリアルポートの変更に対応する**

`--touch 1200` は、シリアルポートを 1200 ボーで開閉することで DFU モードへの移行を要求します。その後、オペレーティングシステムが別のポートを割り当てる場合があり、最初のコマンドが次のようなトレースバックを表示して停止することがあります：

```
Touched serial port COM43
...
FileNotFoundError: could not open port 'COM43'
```

再試行する前に、新しい DFU ポートが表示されたか確認してください。このエラーだけでは、デバイスが DFU モードに入ったことや、ブートローダーの書き込みが成功したことは確認できません。テストした Windows PC では、ポートが `COM43` から `COM45` に変わりました：

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/03_dfu_com_port.png" alt="DFU serial port after re-enumeration in Windows Device Manager" width={600} height="auto" /></p>

**USB ケーブルは接続したままにしてください。** 新しいポートを確認し（**Device Manager → Ports (COM & LPT)** を更新するか、`ls /dev/cu.*` / `ls /dev/ttyACM*` を再実行します）、新しいポートで `--touch 1200` を付けずに再度書き込みます：

<Tabs>
<TabItem value="windows" label="Windows">

```
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p COM45 -b 115200 --singlebank
```

</TabItem>

<TabItem value="macos" label="macOS">

```
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p /dev/cu.usbmodemXXXX -b 115200 --singlebank
```

</TabItem>

<TabItem value="linux" label="Linux">

例えば、新しい DFU ポートが `/dev/ttyACM1` の場合は、次のコマンドを使用します。実際のポートに置き換えてください：

```
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p /dev/ttyACM1 -b 115200 --singlebank
```

</TabItem>
</Tabs>

**ステップ 6：結果を確認する**

出力の末尾に `Device programmed.` と表示されれば、書き込みは成功です：

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/04_flash_success.png" alt="adafruit-nrfutil output ending with Device programmed" width={600} height="auto" /></p>

その後、PC に UF2 ドライブが表示されます（スクリーンショットはテストした Windows PC のものです）。ボリュームラベルはブートローダーのビルドによって異なり、テストしたデバイスでは `XIAO-BOOT` と表示されました。これは成功・失敗の判定基準ではないため、ドライブ名や `INFO_UF2.TXT` で結果を判断しないでください：

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/05_uf2_drive.png" alt="UF2 drive appears after bootloader flashing" width={600} height="auto" /></p>

**ステップ 7：アプリケーションファームウェアを再インストールする**

:::warning
ブートローダーを復元しても、アプリケーションファームウェアは再インストールされません。再度書き込むまで、デバイスには動作するファームウェアがありません。
:::

上記の手順を完了したら、[ファームウェアの書き込み](https://wiki.seeedstudio.com/ja/get_started_with_meshtastic_wio_tracker_l1/#ファームウェアの書き込み)に従ってアプリケーションファームウェアを書き込んでください。

**トラブルシューティング**

- インストール後に `adafruit-nrfutil` が認識されない：Python のユーザースクリプトディレクトリを PATH に追加します（Windows では `Scripts`、macOS ではホームディレクトリ内の `bin`）。Linux では、`pipx ensurepath` の実行後にターミナルを開き直してください。
- ポートが使用中 / アクセスが拒否される：シリアルモニター、ウェブ書き込みツールのタブ、Arduino IDE など、ポートを使用しているものを閉じます。Linux では、ステップ 3 の説明に従ってシリアルポートの権限とグループへの所属も確認してください。
- `Touched serial port ...` の後に `FileNotFoundError: could not open port ...` が表示される：新しい DFU ポートが表示されたか確認し、ステップ 5 に従ってください。DFU ポートが表示されない場合は、以下の手動 DFU 復旧を試してください。
- DFU モードに入れない：[DFU モードに入れない場合と手動での DFU モードへの移行](https://wiki.seeedstudio.com/ja/get_started_with_meshtastic_wio_tracker_l1/#DFUに入れない場合とDFUモードへの手動移行)を参照してください。

**手動 DFU 復旧**

`--touch 1200` でデバイスを DFU モードにできない場合（ファームウェアがまったく応答しない場合など）は、手動で移行します。デバイスを接続し、`Reset` を2回押して（黄色の LED が点灯したままになります）、ステップ 3 と同様に DFU シリアルポートを確認し、そのポートでステップ 5 のコマンドを `--touch 1200` なしで実行します。成功時の表示はステップ 6 と同じです。

### DFU モードに入れない場合と手動での DFU モードへの移行

デバイスを PC に接続し、`Reset` ボタンを2回押します。黄色の LED が点灯したままになり、PC に DFU シリアルポートが表示されます。

このモードでブートローダーを書き込むには、[デバイスの故障とブートローダーの復旧](https://wiki.seeedstudio.com/ja/get_started_with_meshtastic_wio_tracker_l1/#デバイスの故障とブートローダーのインストール)に従ってください。ただし、デバイスはすでに DFU モードにあるため、`--touch 1200` は省略します。

### DFU モードの終了

`Reset` ボタンを1回押すと、DFU モードを終了します。

### プライマリチャネルで通信できない

デバイスが近くのノードと通信できない、またはメッセージを送信できない場合は、まず LoRa の地域設定とモデムプリセットが周囲のノードと一致しているか確認してください。また、デフォルトの **PSK** が変更されていないかも確認してください。プライマリチャネルの PSK が異なると、そのチャネル上の他のノードと通信できません。

この問題を確認する最も簡単な方法は、モバイルアプリを使用することです。アプリを開いて対象のデバイスに接続し、`Settings` -> `Channels` に移動します。プライマリチャネルを選択して **PSK** の値を確認します。周囲のノードと異なる場合は、同じ PSK に変更してチャネル設定を保存してください。

<Tabs>
<TabItem value="ios" label="iOS アプリ">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/communicate_problems_ios.png" alt="Check primary channel PSK in the iOS app" width={500} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android アプリ">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/communicate_problem_and.png" alt="Check primary channel PSK in the Android app" width={900} height="auto" /></p>

</TabItem>
</Tabs>

**解決方法**

どの設定が変更されたかわからない場合は、[工場出荷時設定へのリセット](https://wiki.seeedstudio.com/ja/get_started_with_meshtastic_wio_tracker_l1/#工場出荷時設定へのリセット)ガイドに従ってデバイスをデフォルト設定に戻してください。PSK のみが変更された場合は、`AQ==` に戻してください。

### デバイスの電源が自動的に切れる

#### 説明

- デバイスの電源を入れると、しばらくして自動的に電源が切れるか再起動します。
- シリアルポートのログがしばらく出力された後、停止します。

 これは、メッセージの送信処理が完了していないときや設定中などに、デバイスを手動で強制的に再起動または電源オフにしたことが原因である可能性があります。

#### トラブルシューティング

[こちらをクリック](https://wiki.seeedstudio.com/ja/get_started_with_meshtastic_wio_tracker_l1/#パート2-ファームウェアの書き込み)して動画をご覧ください。フラッシュを消去してから、最新のファームウェアを再度書き込む必要があります。

### 工場出荷時設定へのリセット

デフォルト設定に戻したい場合は、工場出荷時設定へのリセットを実行できます。リセットには2つの方法があります。

- [こちらをクリック](https://wiki.seeedstudio.com/ja/get_started_with_meshtastic_wio_tracker_l1/#パート2-ファームウェアの書き込み)して動画をご覧ください。フラッシュを消去してから、最新のファームウェアを再度書き込む必要があります。

- アプリの `Factory Reset` ボタンをクリックします。デバイスは工場出荷時の設定で自動的に再起動します。
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Factory.png" alt="pir" width={400} height="auto" /></p>

### ダイレクトメッセージの送信失敗

#### NodeDB のリセット

NodeDB は、現在のメッシュネットワークで検出されたノードの情報を保存するローカルデータベースです。特定のノードと通信できない場合、NodeDB にそのノードの古い情報が保存されている可能性があります。情報を更新する必要があります。

アプリを開いて対象のデバイスに接続します。**Settings**->**Device**->**Device Config**->**Reset NodeDB** に移動します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/sending_failed123.png" alt="Device settings and Reset NodeDB button in the app" width={600} height="auto" /></p>

#### ユーザー情報の交換

各ノードは自身のノード情報を定期的に送信し、メッシュ内の他のノードがそのノードを「確認」し、「認識」できるようにします。2つのノードが互いに通信するには、ノード情報を交換する必要があります。リスト内の別のノードとプライベートメッセージを送受信できない場合は、アプリで手動で情報交換を促すことができます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/USERINFO.png" alt="Device entry in Settings" width={300} height="auto" /></p>

#### 秘密鍵の再生成

各ノードは公開鍵と秘密鍵のペアを持っています。暗号化されたプライベートメッセージを交換する際、送信者は受信者の公開鍵でメッセージを暗号化し、その受信者の秘密鍵だけが復号できます。そのため、2つのノードは互いの公開鍵を知ることで、プライベートに通信できます。あるノードでプライベートメッセージの送信が繰り返し失敗する場合は、そのノードの秘密鍵を再生成してください。再生成後は、他のデバイスのノードリストからそのノードを削除し、再接続して新しい公開鍵を取得できるようにしてください。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/RenerateKey.png" alt="Device entry in Settings" width={600} height="auto" /></p>

設定を有効にするため、問題のあるデバイスを再起動してください。

:::note
鍵の再生成後、他のデバイスはそのノードに再接続する必要があります。そのため、他のデバイスのノードリストからそのノードを削除することをお勧めします。
:::

### 信号品質

- **SNR** は通信リンクの品質を示します。正常なデバイスは通常、-7 dB を超える値で動作します。SNR が -10 dB 未満のデバイスは、性能が低いことを示します。

- **RSSI** はデバイスとその周囲の環境の両方によって決まります。正常なデバイスは通常、-110 dBm を超える値で動作します。RSSI が -115 dBm 未満のデバイスは、性能が低いと見なされます。

      最良の信号状態を得るため、干渉が少なく、障害物のない開けた場所でデバイスを使用してください。

### メッセージが一方向にしか届かないのはなぜですか？

別のノードからのメッセージは定期的に受信できるのに、自分の返信が相手にほとんど届かない場合、**非対称リンク**の可能性があります。たとえば、高出力ノードは、こちらの返信が弱すぎて相手が受信できない場合でも、こちらに届くことがあります。そのノード付近の干渉によって返信がマスクされることもあります。メッセージが 1 回届かなかっただけでは、ハードウェアの故障を示すものではありません。

1. 両方の無線機が同じ地域、モデムプリセット、周波数スロットを使用していることを確認します。チャネルテストでは、チャネル名とキーを一致させてください。
2. 開けた場所で近距離から、そのチャネル上で番号付きメッセージを交互に数通送信します。両端で実際に届いた番号を確認します。ブロードキャストの確認応答は、別のノードがメッセージを中継しただけである可能性があります。
3. 元の距離で繰り返します。一方向だけが不安定になる場合は、アンテナを高くするか、受信側ノードを近くの送信機から離して再試行してください。

### 対応アンテナ

L1 Pro の交換用アンテナが必要な場合は、[こちらをクリック](https://www.seeedstudio.com/LoRa-Antenna-Kit-for-reTerminal-DM-p-5714.html)して入手してください。

### 他のノードで自分の位置がずれて表示されるのはなぜですか？

これは想定された動作であり、GPS やハードウェアの故障ではありません。各チャンネルには **Position precision** 設定があり、初期値は **13 ビット**です。この設定では、送信するすべての位置情報が約 ±2.9 km のグリッドに丸められます（共有チャンネルのプライバシー保護のための初期設定）。一方、自分のデバイスには Bluetooth 経由で最高精度の測位結果が表示されるため、自分の位置は正確に見えますが、他のノードにはずれて表示されます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-off.png" alt="Precise location off, slider at ±2.9 km" width={300} height="auto" /></p>

最高精度で送信するには、**すべての**デバイスで有効にしてください：

1. Meshtastic アプリで **Channels** を開き、使用するチャンネルをタップします。
2. **Precise location** をオンにします（精度が 32、つまり最高精度に設定されます）。
3. 各デバイスで繰り返します。この設定は送信側で有効になります。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-on.jpg" alt="Precise location on (full precision)" width={300} height="auto" /></p>

CLI を使用する場合：`meshtastic --ch-set module_settings.position_precision 32 --ch-index 0`

**注（ファームウェア 2.8 以降）：** パブリックチャンネル（鍵なし、デフォルト鍵、または 1 バイトの鍵）は 15 ビット（約 729 m）に制限されます。最高精度を使用するには、**ランダムな鍵を持つプライベートチャンネル**を使用してください。

## リソース

- [ブートローダー（シリアル DFU パッケージ）](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip)
- [(V1) 3D プリント用参考ファイル](https://www.printables.com/model/1355571-wio-tracker-l1-pro-for-meshtastic-enclosure-casing)
- [(V2 新型4方向ジョイスティック) 3D プリント用参考ファイル](https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1pro%203D%20Enclosure.zip)
- [L1 筐体設計チャレンジ](https://www.hackster.io/contests/SeeedMeshtasticDeviceDesign2025/hardware_applications#challengeNav)
- [外形図ファイル](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Wio%20Tracker%20L1%20outline.dxf)
- [TELEC 認証](https://files.seeedstudio.com/Seeed_Certificate/documents_certificate/WioL1series-TELEC.pdf)
- [FCC 認証](https://files.seeedstudio.com/products/SenseCAP/Wio-Tracker/Wio%20Tracker%20L1%20FCC%20Certification.pdf)
- [CE 認証](http://files.seeedstudio.com/products/SenseCAP/Wio-Tracker/Wio%20Tracker%20L1%20CE%20Certification.pdf)
- [消費電力テストとバッテリー寿命の計算](http://files.seeedstudio.com/products/SenseCAP/Wio-Tracker/Wio%20Tracker%20L1%20Power%20Consumption%20Test%20and%20Battery%20Life%20Calculation.xlsx)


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