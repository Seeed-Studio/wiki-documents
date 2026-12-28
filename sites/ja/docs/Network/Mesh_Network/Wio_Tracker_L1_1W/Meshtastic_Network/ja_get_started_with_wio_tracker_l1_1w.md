---
description: Wio Tracker L1 Pro (1W) と Wio Tracker L1 1W Dev Kit の電源、Bluetooth ペアリング、LoRa 設定、周辺機器の接続を含むセットアップ方法を説明します。
title: Wio Tracker L1 1W 入門
keywords:
  - Meshtastic
image: https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-in-use.jpg
slug: /get_started_with_wio_tracker_l1_1w
sidebar_position: 3
last_update:
  date: 12/05/2026
  author: Seeed Studio
createdAt: '2026-08-03'
updatedAt: '2026-12-05'
url: https://wiki.seeedstudio.com/ja/get_started_with_wio_tracker_l1_1w/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

このガイドでは、**Wio Tracker L1 Pro (1W)**（SKU **100069265**）と **Wio Tracker L1 1W Dev Kit**（SKU **100098816**）について説明します。モデルの違い、仕様、電源要件、ピン割り当てについては、[Wio Tracker L1 1W の紹介](/ja/wio_tracker_l1_1w_intro/)を参照してください。

:::tip
動画と一部のスクリーンショットでは、インターフェースの参考として従来の L1 Pro または他の Meshtastic デバイスを使用しています。ファームウェアの選択、充電、ハードウェアの接続については、従来の L1 の動画ではなく、1W 向けの記載手順に従ってください。メニュー名はファームウェアやアプリのバージョンによって異なる場合があります。
:::

:::tip デフォルトの送信電力
両方の 1W モデルのデフォルト送信電力は `30 dBm`（1 W）です。表示されるバッテリー残量が約 30% になると、低バッテリー保護により出力が `22 dBm` に低下します。[バッテリー残量低下時の送信電力の自動低減](#バッテリー残量低下時の送信電力の自動低減)を参照してください。
:::

1 W という定格はハードウェアの送信能力を示すものであり、最大電力での送信を要求するものではありません。正しい地域を設定し、使用場所とアンテナの設置条件で許可されている送信電力を設定してください。

## ハードウェア概要

1W ハードウェアには、専用の Wio-SX1262-1W LoRa モジュールが使用されています。

<p style={{textAlign: 'center'}}>
  <a href="https://files.seeedstudio.com/wiki/1W/download.png" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/wiki/1W/download.png" alt="Wio Tracker L1 1W development board front and back with labels for the display, buttons, switches, LEDs, USB-C, Grove, solar, battery, LoRa antenna, and GNSS antenna connectors" width={1000} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  </a>
</p>

Pro と Dev Kit のシステムブロック図については、[ハードウェア概要](/ja/wio_tracker_l1_1w_intro/#ハードウェアの概要)を参照してください。

| コンポーネント | 仕様 |
| --- | --- |
| MCU | Nordic nRF52840 |
| LoRa モジュール | Wio-SX1262-1W |
| GNSS モジュール | Quectel L76KB |
| 外部フラッシュ | P25Q16SH、16 Mbit（2 MB） |
| バッテリー | Pro：2300 mAh バッテリー内蔵、Dev Kit：バッテリーは付属しません |
| バッテリーコネクタ | 2 ピン、2.5 mm ピッチ（J2、XH-2A-WT） |
| 充電コントローラ | BQ25616、ハードウェア充電有効化スイッチ（SW3）付き |
| Grove コネクタ | 4 ピン、2.0 mm ピッチ、スイッチ制御式 5 V 電源付き、昇圧出力は最大 200 mA |
| ディスプレイインターフェース | I2C 信号を備えた FPC コネクタ |
| 操作部 | 電源スイッチ、充電有効化スイッチ、リセットボタン、メニューボタン、押し込み操作付き 4 方向ジョイスティック |

## 動画チュートリアル

### パート 1 開封

メイン電源スイッチを `ON` にして、Pro または Dev Kit の電源を入れます。Dev Kit にバッテリーが取り付けられていない場合は、先に外部電源に接続してください。

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/Wi_YmE76YcY?si=Ad-pUhle5X9QppPR" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### パート 2 ファームウェアの書き込み

:::caution 注意
ファームウェアの更新に NRF-OTA を使用しないでください。[ファームウェアの書き込み](#ファームウェアの書き込み)で説明する、デバイス専用の UF2 手順を使用してください。
:::

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/hcjai4J1894?si=S_jaEfXVThWXscVJ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### パート 3 デバイスの使い方

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/Q97w2ompPtI?si=yLbAgE4cBbT6NbHS" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

#### メニューバー

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/Menu.jpeg" alt="Menu reference screenshot" width={600} height="auto" /></p>

#### ブザー

メニューバーからブザーのオンとオフを切り替えることができます。

- ブザーをオンにする：`Settings` -> `Notification` -> `Buzzer Action` -> `All enabled`。
- ブザーをオフにする：`Settings` -> `Notification` -> `Buzzer Action` -> `Disable`。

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

:::danger
送信する前に、必ず使用する周波数帯に対応した LoRa アンテナを接続してください。アンテナは少なくとも 1 W の RF 入力電力に対応している必要があります。
:::

:::danger 注意
ファームウェアまたはブートローダーの書き込み中は電源を切断しないでください。デバイスを再起動する前に、設定変更の保存が完了するまで待ってください。
:::

### ファームウェアの書き込み

1. USB データケーブルで L1 1W をコンピューターに接続します。デスクトップ版の Chrome または Edge で [Meshtastic Web Flasher](https://flasher.meshtastic.org/) を開きます。
2. **Select Target Device** をクリックし、`L1` を検索します。下図で枠に囲まれた **Seeed Wio Tracker L1 Pro 1W** を選択します。標準の L1 と L1 E-Ink の項目では異なるファームウェアが使用されます。

   <img src="https://files.seeedstudio.com/wiki/1W/l1-1w-web-flasher-target.png" alt="Three L1 search results with the Seeed Wio Tracker L1 Pro 1W card outlined in red" width={1024} height={694} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

3. **Firmware** で、1W ビルドを含むリリースを選択します。スクリーンショットには、1W 用 UF2 を提供する **2.8.3.65961e2 Alpha** が表示されています。**Flash** をクリックし、リリースノートを確認して、表示された場合は **Continue** をクリックします。

   <img src="https://files.seeedstudio.com/wiki/1W/l1-1w-web-flasher-firmware.png" alt="Web Flasher with Seeed Wio Tracker L1 Pro 1W and an example Alpha release selected beside the Flash button" width={1315} height={446} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

4. **Flash Seeed Wio Tracker L1 Pro 1W** で **Enter DFU Mode** をクリックし、デバイスの USB シリアルポートを選択して **Connect** をクリックします。デバイスの **Reset** ボタンを素早く 2 回押して DFU モードに入ることもできます。コンピューターにリムーバブルドライブが表示されます。ドライブ名はブートローダーによって異なります。

   <img src="https://files.seeedstudio.com/wiki/1W/l1-1w-web-flasher-dfu.png" alt="L1 Pro 1W flash dialog showing Enter DFU Mode, the removable drive example, and Download UF2" width={1035} height={782} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

5. **Download UF2** をクリックします。ファームウェアのファイル名は `firmware-seeed_wio_tracker_L1_Pro_1W-` で始まり、`.uf2` で終わります。ファイルをリムーバブルドライブにコピーします。コピー中は USB 接続を維持してください。デバイスが再起動するとドライブは表示されなくなります。Meshtastic が起動したら、アプリで再接続してファームウェアのバージョンを確認します。

**Download UF2** で 404 エラーが返される場合は、**Firmware** に戻り、上記の例のように 1W ファイルを含むリリースを選択してください。ドライブが表示されない場合は、[手動で DFU モードに入る](#DFUに入れない-DFUモードに手動で入る)を参照してください。

### デバイスの電源を入れる

:::caution Dev Kit の電源要件
バッテリーなしで 1 W 動作させる場合は、少なくとも `2 A` を供給できる安定した `5 V` 電源を Wio Tracker L1 1W Dev Kit に接続してください。Pro には 2300 mAh のバッテリーが内蔵されています。どちらのモデルでも、USB 電源を使用する場合や充電する場合は、安定した `5 V` 電源を使用してください。
:::

電源スイッチを上に動かして、デバイスの電源を入れます。

:::tip
バッテリー駆動のデバイスが起動しない場合は、メイン電源スイッチを確認し、充電を有効にしてバッテリーを充電してください。バッテリーのない Dev Kit の場合は、外部電源と USB ケーブルを確認してください。安定化された 5 V USB 電源を使用し、USB 入力にそれより高い電圧を直接印加しないでください。
:::

<div id="activate-battery-charging-on-wio-tracker-l1-1w-lite" />

### Wio Tracker L1 1W Dev Kit のバッテリー充電を有効にする

Dev Kit には標準でバッテリーが付属していません。対応するバッテリーを取り付けた場合は、バッテリー充電機能を手動で有効にする必要があります。

1. 2 ピン、2.5 mm ピッチのバッテリーコネクタを使用して、対応する単セルの充電式リチウムイオンバッテリーを取り付けます。コネクタの極性が正しいことを確認してください。充電回路は充電電圧 4.2 V に設定されています。
2. 以下に示すように、`CHARGE` スイッチを `ON` の位置に動かします。
3. ボードを USB 電源に接続してバッテリーを充電します。

`CHARGE` スイッチが `OFF` の位置にある場合、USB 入力とソーラー入力のどちらでもバッテリー充電は無効になります。このスイッチは BQ25616 の充電有効化ピンを制御するもので、メイン電源スイッチとは別です。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/L1_1W/23431412.png" alt="Set the Wio Tracker L1 1W Dev Kit CHARGE switch to ON" width={400} height="auto" /></p>

### アプリ経由で接続する

<Tabs>

<TabItem value="ios" label="iOS アプリ">

- Bluetooth パネルで対象のデバイスを選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/device_select123.jpeg" alt="Select the target device in the iOS app" width={300} height="auto" /></p>

- デバイスに設定されたペアリング PIN を入力し、`OK` をクリックします。付属のファームウェアが固定 PIN を使用している場合は `123456` の可能性があります。それ以外の場合は、デバイスのディスプレイに表示される PIN を使用してください。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/pairing_code123.png" alt="Enter the pairing code in the iOS app" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android アプリ">

- `+` をクリックし、対象のデバイスを選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/an-choose-new.png" alt="Select the target device in the Android app" width={600} height="auto" /></p>

- デバイスに設定されたペアリング PIN を入力し、`OK` をクリックします。付属のファームウェアが固定 PIN を使用している場合は `123456` の可能性があります。それ以外の場合は、デバイスのディスプレイに表示される PIN を使用してください。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/an-click-ok-new.png" alt="Enter the pairing code in the Android app" width={300} height="auto" /></p>

</TabItem>
</Tabs>

### LoRa の設定

メッシュネットワークでの通信を開始するには、地域を設定する必要があります。この設定はデバイスが使用する周波数帯域を制御するため、使用する地域に合わせて設定してください。

<Tabs>
<TabItem value="ios" label="iOS アプリ">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/configure_LoRa123.png" alt="Configure the LoRa region in the iOS app" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android アプリ">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/an-region-new.png" alt="Configure the LoRa region in the Android app" width={600} height="auto" /></p>

</TabItem>
</Tabs>

**地域一覧**

|**地域コード**|**説明**|**周波数帯域（MHz）**|**デューティサイクル（%）**|**出力制限（dBm）**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|未設定|該当なし|該当なし|該当なし|
|US|米国|902.0 - 928.0|100|30|
|EU_868|欧州連合 868MHz|869.4 - 869.65|10|27|

より包括的な一覧については、[国別 LoRa 地域](https://meshtastic.org/docs/configuration/region-by-country/)を参照してください。

:::info
**EU_868** では、直近1時間を対象に毎分計算される、1時間あたり10%のデューティサイクル制限を遵守する必要があります。制限に達すると、再び送信が許可されるまでデバイスは送信を停止します。
:::

デバイスの LoRa 地域を設定したら、必要に応じて[LoRa の各種設定](https://meshtastic.org/docs/configuration/radio/lora/)を行うことができます。

## 詳細設定

### ウェブサイト経由で接続

ウェブサイトでテキストメッセージを送信し、他のノードと通信する場合は、デバイスを[Meshtastic ウェブサイト](https://client.meshtastic.org/messages/broadcast/0)に接続できます。

  ステップ 1：ウェブサイトを開く

ウェブサイトにアクセスするには、[こちらをクリック](https://client.meshtastic.org/messages/broadcast/0)してください。
 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshtasticWeb.png" alt="MeshtasticWeb reference screenshot" width={1000} height="auto" /></p>

  ステップ 2：新しいデバイスを追加する

    "+ New Connection" をクリックします。

  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteAddNewConnection.png" alt="WebsiteAddNewConnection reference screenshot" width={600} height="auto" /></p>

    接続方法は2つあります。お好みの方法を選択してください。

 方法 1：Bluetooth 経由

    Bluetooth 接続を選択します。ポップアップウィンドウでデバイス ID を選択します。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshWebBluetooth.png" alt="MeshWebBluetooth reference screenshot" width={1000} height="auto" /></p>

 方法 2：シリアル接続

    シリアル接続を選択します。デバイスマネージャーを開き、デバイスが接続されているポートを確認します。ポップアップウィンドウでそのポートを選択します。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteSerialConnection.png" alt="WebsiteSerialConnection reference screenshot" width={1000} height="auto" /></p>

    デバイスが一覧に表示されます。クリックして接続します。接続に成功すると、ウェブサイト上でデバイスの状態を直接確認できます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteConnectionSuccess.png" alt="WebsiteConnectionSuccess reference screenshot" width={300} height="auto" /></p>

### GPS の設定

GPS を有効にしてください。更新間隔とブロードキャスト間隔を調整することで、より新しい位置情報を取得できます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS.png" alt="MeshGPS reference screenshot" width={500} height="auto" /></p>

iOS では、`Accurate Location` をオンにしてください。そうしないと、測位にずれが生じる場合があります。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/IOSAccurateLocation.jpg" alt="IOSAccurateLocation reference screenshot" width={200} height="auto" /></p>

### センサーの接続

Grove コネクタは、最大昇圧出力 200 mA のスイッチ制御式 5 V 電源を供給します。電源電圧と信号レベルがこのインターフェースに対応するモジュールを使用してください。センサーチップの名称だけでは電気的な互換性は判断できません。ボードへの接続については、[ハードウェアインターフェースとピン一覧](/ja/wio_tracker_l1_1w_intro/#ピン一覧)を参照してください。

1. 周辺機器を接続する前に、デバイスの電源を切り、外部電源を取り外します。
2. モジュールの電源電圧、信号レベル、ピン配列、必要電流を確認します。Grove の総負荷を 200 mA 以内に抑えてください。
3. モジュールを接続してから、デバイスの電源を入れます。インストール済みのファームウェアで Grove 電源が有効になっており、接続した周辺機器に対応している必要があります。
4. 環境センサーの場合は、環境テレメトリーを有効にし、アプリに測定値が表示されることを確認します。CardKB キーボードの場合は、対応する入力設定を有効にします。

以下の周辺機器には、Meshtastic にドライバーが実装されています。ただし、1W デバイスでの動作は、使用するモジュール、配線、Grove 電源、インストール済みのファームウェアによって異なります。組み合わせごとにハードウェアの検証が必要です。

| 測定項目または入力 | 周辺機器 | 設定要件 |
| --- | --- | --- |
| 気圧 | BMP085 | 対応モジュールと環境テレメトリーのサポート |
| 温度 | [MCP9808](https://www.seeedstudio.com/Grove-I2C-High-Accuracy-Temperature-Sensor-MCP9808.html), PCT2075 | 対応モジュールと環境テレメトリーのサポート |
| 温度と湿度 | [SHT31](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-SHT31.html), SHTC3, [SHT4X](https://www.seeedstudio.com/Grove-Temp-Humi-Sensor-SHT40-p-5384.html), AHT10 | 対応モジュールと環境テレメトリーのサポート |
| 温度、湿度、気圧 | [BME280](https://www.seeedstudio.com/Grove-BME280-Environmental-Sensor-Temperature-Humidity-Barometer.html) | 対応モジュールと環境テレメトリーのサポート |
| 心拍数と SpO₂ | [MAX30102](https://www.seeedstudio.com/MAXREFDES117-HEART-RATE-AND-PULSE-OXIMETRY-MONITOR-p-2762.html) | 健康テレメトリーを有効にしたカスタムビルドが必要です。標準のアップストリームビルドには含まれていません |
| キーボード入力 | CardKB | CardKB 入力のサポートが必要です。起動時に検出されるよう、電源を入れる前に接続してください |

<Tabs>

<TabItem value="ios" label="iOS">

- 対応する環境センサーの環境テレメトリーを有効にします。測定値を OLED に表示するには、`On Screen` を有効にします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/TelemetryIOS.png" alt="TelemetryIOS reference screenshot" width={900} height="auto" /></p>

</TabItem>

<TabItem value="Android" label="Android">

- 対応する環境センサーの環境テレメトリーを有効にします。測定値を OLED に表示するには、`On Screen` を有効にします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/TelemetryAndroid.png" alt="TelemetryAndroid reference screenshot" width={900} height="auto" /></p>

</TabItem>
</Tabs>

有効なセンサー測定値があり、`On Screen` が有効になっている場合、OLED に環境テレメトリーのページを表示できます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Telemetryscreen.jpg" alt="Telemetryscreen reference screenshot" width={800} height="auto" /></p>

### 画面の接続

デバイスに付属のディスプレイを使用してください。交換する場合は、30接点 FPC のピン配列、電源電圧、ディスプレイコントローラーがボードとインストール済みのファームウェアに適合するものを選んでください。注文前に交換品の仕様を確認してください。コネクタが一致するだけでは互換性は判断できません。

ディスプレイを接続または取り外す前に、デバイスの電源を切り、外部電源を取り外してください。ケーブルの接点の向きを確認し、FPC を無理に押し込まずに挿入して、コネクタを固定してから電源を入れます。OLED の I2C 信号については、[ディスプレイインターフェースとピン一覧](/ja/wio_tracker_l1_1w_intro/#ピン一覧)を参照してください。

### 着信音の設定

`Settings` -> `Ringtone Config` に移動し、外部通知に使用する RTTTL 着信音文字列を入力します。

<Tabs>
<TabItem value="ios" label="iOS アプリ">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/T1000E20260410.png" alt="T1000E20260410 reference screenshot" width={500} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android アプリ">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/ringtonex1.png" alt="ringtonex1 reference screenshot" width={900} height="auto" /></p>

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

### SX1262 の送信電力設定の制限

:::caution ファームウェア開発時の要件
Wio Tracker L1 1W のファームウェアを開発する際は、**SX1262 チップの送信電力を `14 dBm` に設定しないでください**。この設定により、内部の電力増幅器（PA）が飽和したり、供給電圧が低下したりする可能性があります。
:::

この制限は SX1262 チップの電力設定に適用されます。以下で説明する `30 dBm` や `22 dBm` など、1W デバイス全体の RF 出力電力とは区別してください。

### バッテリー残量低下時の送信電力の自動低減

表示されるバッテリー残量が約 **30%**（バッテリー電圧約 **3.512 V**）に達すると、デバイスは RF 送信電力を **30 dBm から 22 dBm** に自動的に低減します。

これはバッテリー残量低下時の保護措置です。送信時の電流需要を抑え、MCU の供給電圧が再起動を引き起こすほど低下するのを防ぎます。

### 放電中にバッテリー残量の表示が急変する

バッテリーの放電中に、表示される残量の割合が一時的に急変することがあります。テストでは、表示値とログ記録にのみ影響があり、ユーザーが確認できるその他の異常な動作は観察されませんでした。

バッテリー残量の表示は **1～2 分**以内に自然に正常に戻ります。表示が安定してから、再度バッテリー残量を確認してください。

### Delete All Chats を選択するとデバイスがフリーズする

**Delete All Chats** によって発生するフリーズは、**Meshtastic 2.7** の既知の不具合です。**Meshtastic 2.8** で修正されています。

バージョン 2.7 でこの問題が発生した場合は、[ファームウェアの書き込み](#ファームウェアの書き込み)の手順に従って、**1W 対応の Meshtastic 2.8 ファームウェアビルド**に更新してください。

<div id="linux-recover-the-bootloader-via-serial-dfu" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}} />

### デバイスが動作不能になった場合のブートローダーの復旧 {#device-bricked--bootloader-installation}

ファームウェアの更新後にデバイスが応答しなくなった場合は、[Wio Tracker L1 の公式復旧ガイド](https://wiki.seeedstudio.com/ja/get_started_with_meshtastic_wio_tracker_l1/#デバイスが動作不能-ブートローダーのインストール)で、`adafruit-nrfutil` を使用して USB シリアルポート経由（シリアル DFU）でブートローダーを復元する方法を説明しています。以下の手順に従い、タブでお使いのオペレーティングシステムを選択してください。続行する前に、パッケージの互換性に関する注意事項を確認してください。

:::danger USB を接続したままにする
書き込み中は USB データケーブルを接続したままにし、シリアルポート番号が変わっても電源を**絶対に**切らないでください。
:::

**ステップ 1：ブートローダーパッケージを準備する**

- Python 3 がインストールされた Windows、macOS、または Linux のコンピューターと、正常に動作することが確認済みの USB データケーブルを使用してください。充電専用ケーブルは使用しないでください。
- [公式 L1 ガイドにリンクされているブートローダーの ZIP ファイル](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip)をダウンロードします。
- **ZIP ファイルを展開しないでください。** `adafruit-nrfutil` が直接読み込みます。アプリケーションの UF2 ファイルで代用することはできません。

:::caution 1W デバイス用のパッケージを確認する
公式ダウンロードは **Wio Tracker L1 / L1 Pro** 向けに公開されており、リンク先のページでは **1W** モデルとの互換性が明示的に確認されていません。1W デバイスに書き込む前に、[Seeed Studio サポート](https://www.seeedstudio.com/contacts)に互換性を確認してください。Seeed が別の 1W 用ブートローダー ZIP ファイルを提供した場合は、以下のコマンドでそのファイル名を使用してください。
:::

**ステップ 2：adafruit-nrfutil をインストールする**

<Tabs groupId="l1-1w-bootloader-os">
<TabItem value="windows" label="Windows">

Python 3 と pip が使用可能であることを確認します：

```text
python --version
python -m pip --version
```

pip がない場合は、まず `python -m ensurepip --upgrade` を実行します。次に、ツールをインストールして確認します：

```text
python -m pip install --user adafruit-nrfutil
adafruit-nrfutil version
```

</TabItem>

<TabItem value="macos" label="macOS">

```bash
python3 --version
python3 -m pip install --user adafruit-nrfutil
adafruit-nrfutil version
```

pip がない場合は、まず `python3 -m ensurepip --upgrade` を実行します。

</TabItem>

<TabItem value="linux" label="Linux">

Ubuntu/Debian では、システムの Python 環境を変更しないように pipx を使用します：

```bash
sudo apt update
sudo apt install pipx
pipx install adafruit-nrfutil
pipx ensurepath
```

Fedora では、2 つの `apt` コマンドの代わりに `sudo dnf install pipx` を使用します。ターミナルを開き直し、インストールを確認します：

```bash
adafruit-nrfutil version
```

</TabItem>
</Tabs>

`adafruit-nrfutil --version` **ではなく**、`adafruit-nrfutil version` を使用してください。公式ガイドでは、バージョン `0.5.3.post16` でテストしたと報告されています。

**ステップ 3：シリアルポートを特定する**

デバイスを接続し、そのポートを使用しているシリアルモニター、ブラウザーの書き込みツール、その他のプログラムを閉じます。デバイスの接続前後で使用可能なポートを比較して、該当するポートを特定します。以下の名前は例です。

<Tabs groupId="l1-1w-bootloader-os">
<TabItem value="windows" label="Windows">

**Device Manager → Ports (COM & LPT)** を開き、デバイスを探します。例：

```text
USB Serial Device (COM43)
```

</TabItem>

<TabItem value="macos" label="macOS">

```bash
ls /dev/cu.*
```

デバイスは通常 `/dev/cu.usbmodemXXXX` として表示されます。コンピューターに実際に表示されたポートを使用してください。

</TabItem>

<TabItem value="linux" label="Linux">

```bash
ls /dev/ttyACM* /dev/ttyUSB* 2>/dev/null
```

デバイスの接続前後で一覧を比較します。通常は `/dev/ttyACM0` として表示されますが、コンピューターに実際に表示されたポートを使用してください。その権限を確認します：

```bash
ls -l /dev/ttyACM0
```

Ubuntu/Debian でアクセスが拒否され、ポートが `dialout` に属している場合は、ユーザーをそのグループに追加します：

```bash
sudo usermod -aG dialout "$USER"
```

変更を有効にするには、ログアウトしてから再度ログインします。他のディストリビューションでは、シリアルアクセスに別のグループを使用する場合があります。`ls -l` の出力を確認し、お使いのディストリビューションの手順に従ってください。権限を回避するために書き込みツールを root として実行しないでください。

</TabItem>
</Tabs>

**ステップ 4：ブートローダーの更新を開始する**

ダウンロードした ZIP ファイルがあるフォルダーでターミナルを開くか、`--package` にそのフルパスを指定します。ステップ 1 でパッケージの互換性を確認した後、現在のシリアルポートを指定してコマンドを実行します：

`Reset` を 2 回押してすでに DFU モードに入っている場合は、このコマンドをスキップし、現在の DFU ポートでステップ 5 のコマンドを **`--touch 1200` なしで**使用してください。

<Tabs groupId="l1-1w-bootloader-os">
<TabItem value="windows" label="Windows">

```text
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p COM43 -b 115200 --singlebank --touch 1200
```

</TabItem>

<TabItem value="macos" label="macOS">

```bash
adafruit-nrfutil --verbose dfu serial \
  --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" \
  -p /dev/cu.usbmodemXXXX -b 115200 --singlebank --touch 1200
```

</TabItem>

<TabItem value="linux" label="Linux">

```bash
adafruit-nrfutil --verbose dfu serial \
  --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" \
  -p /dev/ttyACM0 -b 115200 --singlebank --touch 1200
```

</TabItem>
</Tabs>

**ステップ 5：シリアルポートの変更に対処する**

ステップ 4 がすでに `Device programmed.` と表示されて完了している場合は、再度書き込まずにステップ 6 に進みます。

`--touch 1200` は、ポートを 1200 ボーで開閉することで DFU モードへの移行を要求します。デバイスが別のポートで再接続され、最初のコマンドが `FileNotFoundError: could not open port ...` と表示して停止する場合があります。このエラーだけでは、ブートローダーの書き込みが成功したことには**なりません**。

USB を接続したままにし、再試行する前に新しい DFU ポートを特定します。そのポートで **`--touch 1200` なしで**更新を実行します：

<Tabs groupId="l1-1w-bootloader-os">
<TabItem value="windows" label="Windows">

**Device Manager → Ports (COM & LPT)** を更新します。例えば、ポートが `COM43` から `COM45` に変わった場合は、次のように再試行します：

```text
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p COM45 -b 115200 --singlebank
```

</TabItem>

<TabItem value="macos" label="macOS">

ポートを再度一覧表示します：

```bash
ls /dev/cu.*
```

以下の `/dev/cu.usbmodemXXXX` を現在の DFU ポートに置き換えます：

```bash
adafruit-nrfutil --verbose dfu serial \
  --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" \
  -p /dev/cu.usbmodemXXXX -b 115200 --singlebank
```

</TabItem>

<TabItem value="linux" label="Linux">

ポートを再度一覧表示します：

```bash
ls /dev/ttyACM* /dev/ttyUSB* 2>/dev/null
```

例えば、現在の DFU ポートが `/dev/ttyACM1` の場合は、そのポートを指定し、**`--touch 1200` を省略して**再試行します：

```bash
adafruit-nrfutil --verbose dfu serial \
  --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" \
  -p /dev/ttyACM1 -b 115200 --singlebank
```

`/dev/ttyACM1` を実際の DFU ポートに置き換えてください。番号はあくまで例です。

</TabItem>
</Tabs>

DFU ポートが表示されない場合は、[手動で DFU モードに入る](#DFUに入れない-手動でDFUモードに入る)方法を試してください。

**ステップ 6：成功を確認する**

ツールが正常に終了し、次のように表示されるまで待ちます：

```text
Device programmed.
```

その後、UF2 ドライブが表示されます。名前はブートローダーのビルドによって異なります。公式ガイドの Windows の例では `XIAO-BOOT` と表示されています。ドライブ名や `INFO_UF2.TXT` の内容だけでは、更新が成功したことを証明できません。

**ステップ 7：アプリケーションファームウェアを再インストールする**

ブートローダーを復旧しても、Meshtastic は再インストール**されません**。[ファームウェアの書き込み](#ファームウェアの書き込み)に従い、標準の L1 アプリケーションイメージではなく、**Wio Tracker L1 1W** 用のアプリケーションファームウェアをインストールしてください。

**トラブルシューティング**

- `Command not found`：Python のユーザースクリプトディレクトリが PATH に含まれていることを確認してください（Windows では `Scripts`、macOS ではユーザーの `bin` ディレクトリ）。Linux では、`pipx ensurepath` の実行後にターミナルを開き直してください。
- `Permission denied` または `Port busy`：デバイスのシリアルポートを使用しているプログラムをすべて閉じてください。Linux では、手順 3 のポート権限も確認してください。
- `--touch 1200` の実行後にポートが消える：手順 5 に従ってください。古いポートにコマンドを繰り返し送信しないでください。
- 正常に動作することが確認済みのケーブルと電源を使用して手動リセットしても DFU シリアルポートが表示されない：この方法には、正常に動作するシリアル DFU ブートローダーが必要です。ボード固有の復旧方法または SWD プログラミングの手順については、Seeed Studio にお問い合わせください。シリアル DFU では、消去されたブートローダーを復元できません。

### DFU に入れない場合と手動での DFU モードへの移行

USB データケーブルでデバイスを PC に接続し、`Reset` を 2 回押します。リムーバブル DFU ドライブが表示されるか確認してください。ドライブ名と LED の表示は、インストールされているブートローダーによって異なります。ドライブが表示されない場合は、別のデータケーブルまたは USB ポートを試し、電源を確認してください。充電専用ケーブルではファームウェアを転送できません。

ブートローダーを復旧するには、DFU シリアルポートを特定し、[デバイスの動作不能とブートローダーの復旧](#デバイスの動作不能とブートローダーのインストール)の手順 5 で、お使いのオペレーティングシステムに対応する手順を実行してください。デバイスはすでに DFU モードになっているため、**`--touch 1200` は使用しないでください**。

### DFU モードの終了

`Reset` ボタンを 1 回押すと、DFU モードを終了します。

### プライマリチャネルで通信できない

デバイスが近くのノードと通信できない、またはメッセージを送信できない場合は、まず LoRa の地域設定とモデムプリセットが周囲のノードと一致していることを確認してください。また、デフォルトの **PSK** が変更されていないか確認してください。プライマリチャネルの PSK が異なると、同じチャネル上の他のノードと通信できません。

この問題を確認する最も簡単な方法は、モバイルアプリを使用することです。アプリを開いて対象のデバイスに接続し、`Settings` -> `Channels` に移動します。プライマリチャネルを選択し、**PSK** の値を確認してください。周囲のノードと異なる場合は、同じ PSK に変更してチャネル設定を保存します。

<Tabs>
<TabItem value="ios" label="iOS アプリ">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/communicate_problems_ios.png" alt="Check primary channel PSK in the iOS app" width={500} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android アプリ">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/communicate_problem_and.png" alt="Check primary channel PSK in the Android app" width={900} height="auto" /></p>

</TabItem>
</Tabs>

**解決方法**

どの設定が変更されたかわからない場合は、[工場出荷時設定へのリセット](#工場出荷時設定へのリセット)ガイドに従ってデバイスをデフォルト設定に戻してください。PSK のみが変更された場合は、`AQ==` に戻してください。

### 予期しないシャットダウンまたは再起動

#### 説明

- デバイスの電源を入れると、しばらくして自動的に電源が切れるか再起動します。
- シリアルポートのログがしばらく出力された後、停止します。

考えられる原因には、バッテリー残量の低下、不安定な外部電源、USB ケーブルの不具合、または 1W ハードウェアに対応していないファームウェアがあります。通常使用中の再起動によってデバイスが恒久的に損傷したと決めつけないでください。

#### トラブルシューティング

1. 充電を有効にしてバッテリーを充電するか、Dev Kit の 5 V 電源を確認します。
2. 正常に動作することが確認済みの USB データケーブルと USB ポートを試します。
3. インストールされているファームウェアが 1W ボード用であることを確認します。
4. 問題が解決しない場合は、[ファームウェアの書き込み](#ファームウェアの書き込み)に従って、互換性のあるファームウェアを再インストールします。消去や工場出荷時設定へのリセットを行う前に、設定をバックアップしてください。

### 工場出荷時設定へのリセット

工場出荷時設定へのリセットを行うと、デバイスの構成がデフォルトに戻ります。続行する前に、地域、チャネル設定、その他のカスタム設定を記録してください。

- まず、接続したアプリの `Factory Reset` 操作を使用してください。アプリが接続できない場合は、互換性のある 1W ファームウェア向けに文書化されている場合に限り、消去またはリセットの手順を使用し、その後[ファームウェアの書き込み](#ファームウェアの書き込み)に従ってください。

- アプリの `Factory Reset` ボタンをクリックします。デバイスは工場出荷時の構成で自動的に再起動します。
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Factory.png" alt="Factory reference screenshot" width={400} height="auto" /></p>

### ダイレクトメッセージの送受信に失敗する

#### NodeDB のリセット

NodeDB は、現在のメッシュネットワークで検出されたノードの情報を保存するローカルデータベースです。特定のノードと通信できない場合、NodeDB にそのノードの古い情報が保存されている可能性があります。情報を更新する必要があります。

アプリを開き、対象のデバイスに接続します。**Settings**->**Device**->**Device Config**->**Reset NodeDB** に移動します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDBmerge.png" alt="Device settings and Reset NodeDB button in the app" width={600} height="auto" /></p>

#### ユーザー情報の交換

各ノードは定期的に自身のノード情報を送信し、メッシュ内の他のノードがそのノードを「検出」し「認識」できるようにします。2 つのノードが互いに通信するには、ノード情報を交換する必要があります。リスト内の別のノードとプライベートメッセージを送受信できない場合は、アプリで手動で情報交換を促すことができます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/USERINFO.png" alt="Device entry in Settings" width={300} height="auto" /></p>

#### 秘密鍵の再生成

暗号化されたダイレクトメッセージでは、ノード間で公開鍵を交換します。秘密鍵は各デバイスに保持し、決して共有しないでください。まず接続状態を確認し、ノード情報を更新してください。鍵を変更すると他のノードが新しい公開鍵を取得する必要があるため、対象ノードの鍵は鍵の不一致が疑われる場合にのみ再生成してください。[Meshtastic のセキュリティ設定](https://meshtastic.org/docs/configuration/radio/security/)を参照してください。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/RenerateKey.png" alt="Device entry in Settings" width={600} height="auto" /></p>

変更を保存し、アプリから指示された場合は再起動してください。

:::note
鍵を再生成した後、他のデバイスで対象ノードのエントリを更新し、ノード情報を再度交換してください。古いエントリが残っている場合は、そのエントリを削除するか NodeDB をリセットしてから再試行してください。
:::

### 信号品質

- **SNR** は、受信信号レベルとノイズレベルを比較した値です。LoRa は SNR が負の信号も受信できます。使用可能な範囲は、モデムプリセットと拡散率によって異なります。

- **RSSI** は受信信号強度を示します。一般に、負の値が小さいほど受信信号は強くなりますが、RSSI だけでは通信の信頼性を判断できません。

単一のしきい値で合否を判断するのではなく、同じモデムプリセットを使用してパケットの到達状況、SNR、RSSI を比較してください。受信状態を改善するには、適切に整合したアンテナを、障害物や干渉源から離れた開けた場所で使用してください。

### 他のノードには自分の 1 W 無線が聞こえるのに、こちらには聞こえないのはなぜですか？

低出力のノードは、その返信が弱すぎてこちらの無線機が復号できない場合でも、こちらの 1 W 送信を受信できることがあります。これは**非対称リンク**です。送信電力を上げると送信側の到達距離は延びますが、受信機の感度は向上しません。受信機付近の干渉によって返信がマスクされることもあります。

1. 両方の無線機が同じ地域、モデムプリセット、周波数スロットを使用していることを確認します。チャネルテストでは、チャネル名とキーを一致させてください。
2. 開けた場所で近距離から、そのチャネル上で番号付きメッセージを交互に数通送信します。両端で実際に届いた番号を確認します。ブロードキャストの確認応答は、別のノードがメッセージを中継しただけである可能性があります。
3. 元の距離で繰り返します。一方向だけが不安定になる場合は、アンテナを高くするか、受信側ノードを近くの送信機から離して再試行してください。

### 対応アンテナ

動作周波数に適合し、少なくとも 1 W の RF 入力電力に対応する LoRa アンテナを使用してください。

### 他のノードで自分の位置がずれて表示されるのはなぜですか？

Bluetooth で Wio Tracker L1 1W に接続すると、Meshtastic アプリにはデバイスの最大精度の GPS 測位結果が表示されます。他のノードには、デバイスがチャネル上でブロードキャストする位置が表示されます。デフォルトでは、チャネルの **Position precision** は 13 ビット（約 ±2.9 km）に設定されているため、共有された位置が実際の位置から離れて表示されることがあります。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-off.png" alt="Precise location turned off with the precision slider set to ±2.9 km" width={300} height="auto" /></p>

最大精度の位置を共有するには：

1. Meshtastic アプリで **Channels** を開き、位置の共有に使用するチャネルを選択します。
2. **Precise location** をオンにして、位置精度を **32 ビット**に設定します。
3. 最大精度で位置を共有したい各デバイスで、この操作を繰り返します。各送信デバイスが自身のブロードキャストの精度を制御します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-on.jpg" alt="Precise location turned on for full-precision position sharing" width={300} height="auto" /></p>

CLI で同じ設定を適用するには、設定するチャネルのインデックスを使用します。チャネル 0 の場合は、次を実行します：

```shell
meshtastic --ch-set module_settings.position_precision 32 --ch-index 0
```

:::note
ファームウェア 2.8 以降では、公開チャネル（鍵なし、デフォルトの鍵、または 1 バイトの鍵）の位置精度は 15 ビット（約 729 m）に制限されます。最大精度で共有するには、ランダムな鍵を使用するプライベートチャネルを使用してください。
:::

## リソース

- [Wio Tracker L1 1W のモデル比較と仕様](/ja/wio_tracker_l1_1w_intro/)
- [Wio Tracker L1 1W のピン一覧](/ja/wio_tracker_l1_1w_intro/#ピン一覧)
- [Meshtastic の環境テレメトリ設定](https://meshtastic.org/docs/configuration/module/telemetry/)
- [Meshtastic の LoRa 設定](https://meshtastic.org/docs/configuration/radio/lora/)
- [Seeed Studio テクニカルサポート](https://www.seeedstudio.com/contacts)

## テクニカルサポートと製品に関するディスカッション

<p style={{textAlign: 'center'}}>
  <a href="https://www.facebook.com/groups/1755190828846458" target="_blank" rel="noopener noreferrer">
    <img
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BannerQRCode_FBNew.jpg"
      alt="Join the Seeed Studio Meshtastic community on Facebook"
      style={{width: '90%', maxWidth: '800px', height: 'auto'}}
    />
  </a>
</p>

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum" aria-label="Seeed Studio forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email" aria-label="Contact Seeed Studio support"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord" aria-label="Join the Seeed Studio Discord community"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion" aria-label="Seeed Studio Wiki GitHub discussion"></a>
</div>
