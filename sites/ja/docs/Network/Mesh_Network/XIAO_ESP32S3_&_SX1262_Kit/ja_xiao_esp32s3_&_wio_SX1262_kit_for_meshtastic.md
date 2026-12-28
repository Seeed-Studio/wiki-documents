---
description: XIAO ESP32S3 & Wio-SX1262 Kit を使用した Meshtastic
title: XIAO ESP32-S3 & Wio-SX1262 Kit 入門
image: https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/2.png
slug: /xiao_esp32s3_&_wio_SX1262_kit_for_meshtastic
sidebar_position: 1
last_update:
  date: 12/01/2026
  author: Advent Jiang
createdAt: '2024-10-09'
updatedAt: '2026-09-18'
url: https://wiki.seeedstudio.com/ja/xiao_esp32s3_&_wio_SX1262_kit_for_meshtastic/
---


[Meshtastic®](https://meshtastic.org/) は、手頃な価格の低消費電力デバイスで動作するように構築された、オープンソースのオフグリッド型分散メッシュネットワークです。Seeed Studio は、ホビーユーザーや産業ユーザー向けに、すぐに使える Meshtastic デバイスを幅広く提供しています。XIAO ESP32S3 & Wio-SX1262 Kit は、Meshtastic の開発者やメイカー向けの柔軟なソリューションです。
<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Wio-SX1262-with-XIAO-ESP32S3-p-5982.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 </font></span></strong>
    </a>
</div>

## 概要

![製品画像](https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/xiao_esp32s3_sx1262_kit_hero.jpg)

### 特長

- 多用途マイクロコントローラー：ESP32-S3R8 デュアルコア Xtensa LX7、最大 240 MHz、8 MB フラッシュ + 8 MB PSRAM、Wi-Fi 2.4 GHz + BLE 5.0、Arduino / MicroPython。
- 高性能 LoRa：Semtech SX1262、862～930 MHz、B2B（SPI）経由で接続。
- デュアルワイヤレス：Wi-Fi + BLE + LoRa。
- コンパクト：XIAO フォームファクター、実装面積 21 × 17.8 mm。
- 電源：USB-C 5 V、3.7 V リチウムイオン電池の充電管理機能を搭載。

### 仕様

| 項目 | 値 |
| ---- | ---- |
| MCU | ESP32-S3R8、デュアルコア Xtensa LX7、最大 240 MHz |
| LoRa | Semtech SX1262、862～930 MHz |
| 無線 | Wi-Fi 2.4 GHz + Bluetooth 5.0 |
| インターフェース | ESP32-S3：UART/I2C/SPI/GPIO + B2B、Wio-SX1262：SPI |
| 電源 | Type-C 5 V、BAT 公称 3.7 V リチウムイオン電池（満充電時 4.2 V）、充電電流については [XIAO ESP32-S3 Wiki](https://wiki.seeedstudio.com/ja/xiao_esp32s3_getting_started/) を参照 |
| 動作温度 | -20 °C ～ 65 °C |
| 寸法 | 21 × 17.8 mm（XIAO 実装面積） |

### ピン配置

[インタラクティブなピン配置図](https://www.seeedstudio.com/xiao-series-page/playground/pinout/)、「SX-1262 への接続」の B2B ピン対応表、およびリソース内のピン配置シートを参照してください。

## ファームウェアの書き込み

:::note
**2024 年 10 月 24 日**より前に XIAO ESP32S3 & Wio-SX1262 Kit を購入した場合は、この手順に従ってデバイスにファームウェアを書き込んでください。2024 年 10 月 24 日以降に購入したキットには Meshtastic ファームウェアが書き込み済みで、すぐに使用できます。このキットは OTA（無線経由）アップデートに対応していません。ファームウェアの更新には Meshtastic Web Flasher またはシリアル書き込みを使用してください。
:::

**ステップ 1**：まず、ブラウザを開いて https://flasher.meshtastic.org/# にアクセスします。Chrome または Edge ブラウザが必要です。

**ステップ 2**：適切な USB ケーブルを使用してデバイスを PC に接続します。デバイスが検出されない場合は、USB ケーブルを抜き、**BOOT ボタンを押したまま**、USB ケーブルを再接続します。

**ステップ 3**：以下の手順に従って書き込みを行います。デバイスに「**Seeed Xiao ESP32-S3**」、ファームウェアに**最新版**を選択し、「**Flash**」をクリックします。以前のファームウェアを上書きする場合は、忘れずに「**Full Erase and Install**」にチェックを入れてください。

:::caution
「Full Erase and Install」は、すべてのノード設定（チャンネル、キー、地域）を消去します。設定を保持したい場合は、事前にエクスポートしてください。完全消去はクリーンインストールまたはトラブルシューティングの場合にのみ使用してください。
:::

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/flashfirmware1.gif" style={{width:700, height:'auto'}}/></div>

## ソフトウェアの概要

Meshtastic は、Android アプリ、Apple アプリ、ウェブクライアントなど、複数のプラットフォーム向けソフトウェアを提供しています。また、開発者向けに Python CLI、Linux ネイティブ版、連携方法も提供しています。

詳しくは、[Meshtastic の公式サイト](https://meshtastic.org/docs/software/)を参照してください。

- [Android アプリ](https://meshtastic.org/docs/category/android-app/)：Android アプリは F-Droid リポジトリと Google Play Store から入手できます。Android スマートフォンから Bluetooth、Wi-Fi（同じネットワーク上にある場合）、または USB On-The-Go（OTG）を介して Meshtastic デバイスに接続できます。
- [Apple アプリ](https://meshtastic.org/docs/category/apple-apps/)：App Store から入手できます。iOS 向け Meshtastic アプリは、標準でオフラインの Apple Maps に対応しています。
- [ウェブクライアント](https://meshtastic.org/docs/software/web-client/)：Meshtastic Web は、ブラウザ上で直接動作する Meshtastic クライアントです。
- [Python CLI](https://meshtastic.org/docs/software/python/cli/)：Python の pip パッケージは「meshtastic」コマンドライン実行ファイルをインストールします。ネットワーク経由で送信されたパケットを JSON 形式で表示し、Meshtastic デバイスのシリアルデバッグ情報を確認できます。
- [Linux ネイティブ版](https://meshtastic.org/docs/software/linux-native/)：Portduino フレームワークにより、デバイスソフトウェアを Linux マシン上でネイティブに実行することもできます。
- [Meshtastic 連携](https://meshtastic.org/docs/software/integrations/)：Meshtastic のエコシステムは拡張性が高く、既存のさまざまなソフトウェア製品やプロジェクトと簡単に連携できます。

## デバイスの接続

Meshtastic を使用する前に、まずデバイスを接続する必要があります。接続方法は 2 つあります。1 つ目は拡張ボードを使用する方法で、対応する情報がディスプレイに表示されます。表示された情報に従って、対応するプラットフォームで設定できます。2 つ目は XIAO と Wio-SX1262 モジュールを接続し、シリアルポートツールを使用してノード ID とパスワードを取得する方法です。

### Bluetooth で接続する（拡張ボードなし）

**ステップ 1**：USB またはバッテリーでデバイスに電源を供給します。

**ステップ 2**：Meshtastic アプリを開き、「+」をタップして近くのデバイスをスキャンします。

**ステップ 3**：Meshtastic_xxxx（ノード番号の下 4 桁）という名前のデバイスを選択します。

**ステップ 4**：Bluetooth ペアリング PIN（デフォルトは 123456）を入力します。

**ステップ 5**：LoRa 地域を設定すると、デバイスが再起動してメッシュに参加します。

### LoRa 地域の設定

|**地域コード**|**周波数範囲（MHz）**|**デューティサイクル（%）**|**出力制限（dBm）**|
| :-: | :-: | :-: | :-: |
|US|902.0–928.0|100|30|
|EU_868|869.4–869.65|10|27|

より包括的な一覧については、[国別 LoRa 地域](https://meshtastic.org/docs/configuration/region-by-country/)を参照してください。

:::note
EU_868 では、直近 1 時間のデューティサイクルが 10% に制限されます。上限に達するとデバイスは送信を停止します。
:::

### バッテリーへの接続

XIAO ESP32S3 には電源管理チップが内蔵されており、バッテリーを使用して XIAO ESP32S3 に単独で電源を供給したり、XIAO ESP32S3 の USB ポートを通じてバッテリーを充電したりできます。

XIAO にバッテリーを接続する場合は、`protection circuit` を備えた適切な充電式 `3.7V lithium` バッテリーの購入をお勧めします。バッテリーをはんだ付けする際は、プラス端子とマイナス端子を間違えないように注意してください。電源のマイナス端子は USB ポートに近い側、プラス端子は USB ポートから遠い側です。

:::note
XIAO ESP32-S3 にはバッテリー検出ラインに GPIO がないため、このキットでは Meshtastic がバッテリー電圧や残量を測定できません。USB 接続時は「Plugged in」と表示され、バッテリー使用時の残量は不明または不正確になる場合があります。（nRF52840 キットではバッテリー電圧を読み取れます。）
:::



<div class="table-center">
<iframe width="730" height="420" src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/Xiao%20Esp32S3%20Battery%20Connection.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>


### 拡張ボードへの接続

ファームウェアを書き込み、Meshtastic アプリをダウンロードした後は、拡張ボードを使用すると接続しやすくなり、Grove センサーやモジュールを簡単に追加するなど、用途を広げることができます。

**ステップ 1**：接続するデバイスの電源が入っており、検出可能な状態であることを確認します。スマートフォンで Meshtastic アプリを開きます。

**ステップ 2**：Meshtastic アプリの右下にある「+」アイコンをクリックすると、近くの接続可能なデバイスのスキャンが始まります。OLED ディスプレイに表示されている対応するデバイス ID を選択します。

**ステップ 3**：正しいデバイスを選択したら、OLED ディスプレイに表示されるコードを入力します。ボタンを押すと表示が切り替わります。

**ボタンの機能：**

- 1 回押すと画面が切り替わります。
- 2 回押すとブロードキャストします。
- 3 回押すと GPS モードが切り替わります。

**ステップ 4**：LoRa 地域を設定すると、デバイスが再起動します。

**ステップ 5**：再起動が完了すると、Meshtastic アプリと OLED ディスプレイでデバイスの状態を確認できます。

<div class="video-container">
<iframe class="youtube-video-r" src="https://www.youtube.com/embed/dzqx32lBJso" title="Configuring Wio-SX1262 with XIAO ESP32S3 kit as Meshtastic device" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### シリアルポートツール

お好みのシリアルポートデバッグツールを選択してください。以下の例では macOS 上の Comtool を使用していますが、どのシリアルターミナルでも使用できます。**シリアル**接続を選択し、**対応するポート**を選び、ボーレートを **115200** に設定して、**RTS と DTR** を有効にします。接続を開くと、接続データを確認できます。
「**nodenum**」を検索して、対応するノード ID を確認します。デフォルトの **Bluetooth ペアリング PIN は 123456** です。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/11.png" style={{width:700, height:'auto'}}/></div>

:::tip
ノード番号の下 4 桁は、Meshtastic アプリで検出されるデバイス番号 ID です。例えば、「nodenum 0x9e20d02c」は Meshtastic では「Meshtastic_d02c」と表示されます。
:::


### SX-1262 への接続

SX-1262 は B2B インターフェースを介して XIAO ESP32-S3 に接続できます。SX-1262 は SPI を使用して XIAO ESP32-S3 と通信します。

次の図は、XIAO ESP32S3 と Wio-SX1262 間の B2B ピンの対応関係を示しています。

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/img/ESP32-S3B2B%E5%BA%A7%E5%AD%90%E5%BC%95%E8%84%9A%E5%9B%BE.png" style={{width:700, height:'auto'}} alt="B2B pin mapping between XIAO ESP32S3 and Wio-SX1262"/>
</div>

初めて使用する前に、付属の IPEX FPC LoRa アンテナを Wio-SX1262 の IPEX コネクタに接続してください。アンテナを接続せずに送信しないでください。

:::warning
ESP32-S3 対応の Wio-SX1262 は、このキットでのみ販売されています。別売りの [Wio-SX1262 for XIAO](https://www.seeedstudio.com/Wio-SX1262-for-XIAO-p-6379.html) は nRF52840 のピン構成を使用しており、ESP32-S3 用の Meshtastic/MeshCore ファームウェアとは互換性がありません。
:::
## Wio Tracker T1000-E との通信

**ステップ 1**。[Wiki](https://wiki.seeedstudio.com/ja/sensecap_t1000_e/#はじめに-1) に従って Wio Tracker T1000-E を接続します。

**ステップ 2**。以下の設定が Meshtastic 用 XIAO ESP32S3 の設定と同じであることを確認します。

1. デバイスの起動と設定

- 両方のデバイスの電源が入っており、正常に動作していることを確認します。
- デバイスの無線通信機能（Bluetooth、LoRa など）を有効にしてください。関連する設定を確認し、誤って無効化または制限されていないことを確認します。

2. 距離と信号強度

- 2 台のデバイス間の距離が離れすぎないようにしてください。付属の 2 dBi IPEX アンテナを使用した場合、開けた見通しの良い環境での LoRa の一般的な通信距離は 2～5 km です。実際の通信距離は、環境、アンテナの配置、無線設定によって異なります。

3. ネットワーク設定

- デバイスのネットワークモードまたはチャンネル設定が同じであることを確認します。Meshtastic アプリを使用すると、'lora region' と 'Modem preset' を簡単に同じ設定にできます。
- 同じチャンネル：両方のデバイスで同じチャンネル（デフォルトの LongFast、または同一のチャンネル名と PSK）を使用する必要があります。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/12.png" style={{width:350, height:'auto'}}/></div>

**ステップ 3**。Wio Tracker T1000-E と通信する

接続すると、Meshtastic ネットワークを通じてメッセージの送受信を開始できます。メッセージはテキスト形式で送信でき、デバイスやアプリの機能によっては追加機能も利用できます。また、ネットワークの動作を監視し、現在接続されて稼働中のデバイスを確認することもできます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/3.gif" style={{width:350, height:'auto'}}/></div>

<div class="video-container">
<iframe class="youtube-video-r" src="https://www.youtube.com/embed/vJN_4A8s4z0" title="Configuring Wio-SX1262 with XIAO ESP32S3 kit as Meshtastic device" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

## センサーの接続

Meshtastic アプリケーションでは、Wio-SX1262 with XIAO ESP32S3 キットは幅広いセンサーに対応しています。XIAO 拡張ボードと組み合わせると、多数の Grove センサーを使用できます。詳しくは[こちら](https://github.com/meshtastic/firmware/blob/3f1c86f9535279fd17eaaab6e10a06f09915b7e4/src/detect/ScanI2C.h#L10)をご確認ください。さらに、GNSS アドオンモジュールと組み合わせることで、GPS 機能を備えた最小クラスの Meshtastic モジュールになります。

### 温湿度センサー

<div class="table-center">
  <table align="center">
    <tr>
      <th>DHT20 温湿度センサー</th>
    </tr>
    <tr>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Grove-Temperature-Humidity-Sensor/Tem-humidity-sensor1.jpg" style={{width:250, height:'auto'}}/></div></td>
    </tr>
    <tr>
      <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-V2-0-DHT20-p-4967.html" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
        </a>
      </div></td>
    </tr>
  </table>
</div>

**ステップ 1**：Grove DHT20 センサーを XIAO 拡張ボードに接続します。

**ステップ 2**：Meshtastic アプリで Module Configuration → Telemetry を開き、Environment Metrics を有効にします。Grove DHT20（AHT20 互換、I²C アドレス 0x38）は起動時に自動的に検出されます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/13.PNG" style={{width:350, height:'auto'}}/></div>

### GNSS センサー（L76K）

[XIAO 用 L76K GNSS モジュール](https://www.seeedstudio.com/L76K-GNSS-Module-for-Seeed-Studio-XIAO-p-5864.html)を使用すると、GPS / BeiDou / GLONASS / QZSS による測位が可能になります。

![積み重ね](https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/xiao_esp32s3_sx1262_l76k_stack.jpg)

**ハードウェアの準備**

1. L76K モジュールにメスヘッダーソケットをはんだ付けします（はんだ付け済みでない場合）。
2. 付属のアクティブ GNSS アンテナを L76K の U.FL コネクタに接続します。
3. 1 番ピンと USB の向きを合わせて、L76K を XIAO ESP32-S3 + Wio-SX1262 キットに重ねて接続します。

:::caution
取り付ける向きに十分注意してください。L76K を逆向きに接続しないでください。モジュールまたは XIAO が焼損するおそれがあります。
:::

**GPS を有効にする**

4. Meshtastic アプリまたはウェブクライアントで、Device configuration → Position を開き、GPS Mode = ENABLED に設定します（必要に応じて Update Interval も設定します）。

![位置](https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/meshtastic_webclient_position_gps_enabled.jpg)

**位置を確認する**

5. デバイスを屋外または空がよく見える窓の近くに置き、コールドスタートに約 30 秒待ちます。セラミックアンテナは上向きにしてください。
6. アプリまたはウェブクライアントで報告された位置を確認します（Nodes → ノード → Position、または Map ビュー）。

![ノード](https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/meshtastic_webclient_node_details.jpg)

![ノード一覧](https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/meshtastic_webclient_nodes_list.jpg)

![地図](https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/meshtastic_webclient_map_position.jpg)

:::note
ESP32-S3 キットでは、L76K は UART（RX GPIO44 / TX GPIO43）を使用します。
:::

## 初期設定

:::note
詳細については、[Meshtastic](https://meshtastic.org/docs) を参照してください。
:::

### 無線設定

Meshtastic ファームウェアには複数の設定セクションがあり、メッシュ経由で小さな管理メッセージとして送信できるように分割されています。

| 名前 | 説明 |
| ---- | ---- |
| [Bluetooth](https://meshtastic.org/docs/configuration/radio/bluetooth/) | Bluetooth の設定項目は、有効化、ペアリングモード、固定 PIN です。 |
| [チャンネル](https://meshtastic.org/docs/configuration/radio/channels/) | チャンネルの設定項目は、インデックス、役割、設定です。 |
| [デバイス](https://meshtastic.org/docs/configuration/radio/device/) | デバイスの設定項目は、デバイスの役割、シリアル出力、デバッグログ、工場出荷時設定へのリセットです。 |
| [ディスプレイ](https://meshtastic.org/docs/configuration/radio/display/) | ディスプレイの設定項目は、画面の点灯時間、自動切り替え間隔、常に北を上に表示、GPS 形式です。 |
| [LoRa](https://meshtastic.org/docs/configuration/radio/lora/) | LoRa の設定項目は、地域、モデムプリセット、最大ホップ数、送信電力、帯域幅、拡散率、符号化率、周波数オフセット、送信無効化、受信無視リストです。 |
| [ネットワーク](https://meshtastic.org/docs/configuration/radio/network/) | ネットワークの設定項目は、WiFi の有効化、WiFi SSID、WiFi PSK、WiFi モード、NTP サーバーです。 |
| [位置](https://meshtastic.org/docs/configuration/radio/position/) | 位置の設定項目は、GPS の有効化、GPS 更新間隔、GPS 測位試行時間、固定位置、スマートブロードキャスト、ブロードキャスト間隔、位置パケットフラグです。 |
| [電源](https://meshtastic.org/docs/configuration/radio/power/) | 電源の設定項目は、充電電流、省電力、電源喪失後のシャットダウン、ADC 乗数の上書き、Bluetooth 待機間隔、ライトスリープ間隔、最小起動間隔です。 |
| [ユーザー](https://meshtastic.org/docs/configuration/radio/user/) | ユーザーの設定項目は、長い名前、短い名前、免許の有無です。 |

### モジュール設定

モジュールはファームウェアに含まれており、メッシュやデバイスの機能を拡張できます。

| 名前 | 説明 |
| ---- | ---- |
| [環境照明](https://meshtastic.org/docs/configuration/module/ambient-lighting/) | NCP5623 I2C RGB LED の明るさを調整します。 |
| [音声](https://meshtastic.org/docs/configuration/module/audio/) | 特定のデバイスで Codec2 音声通信のサポートを有効にします。 |
| [定型メッセージ](https://meshtastic.org/docs/configuration/module/canned-message/) | ロータリーエンコーダーなどの入力デバイスを使用して、デバイスから直接送信する定型メッセージを複数設定します。 |
| [検出センサー](https://meshtastic.org/docs/configuration/module/detection-sensor/) | GPIO ピンを設定して指定した高／低の状態を監視し、テキストアラートを送信します。 |
| [外部通知](https://meshtastic.org/docs/configuration/module/external-notification/) | デバイスに接続した回路（LED、ブザーなど）を使用して、メッセージの受信を通知できます。 |
| [MQTT](https://meshtastic.org/docs/configuration/module/mqtt/) | パケットを MQTT サーバーに転送します。これにより、ローカルメッシュのユーザーはインターネット経由で別のメッシュのユーザーと通信できます。 |
| [近隣情報](https://meshtastic.org/docs/configuration/module/neighbor-info/)| 0 ホップの近隣ノードに関する情報をメッシュに送信します。 |
| [Paxcounter](https://meshtastic.org/docs/configuration/module/paxcounter/) | ノードの近くを通過する BLE および WiFi デバイスの数をカウントします。 |
| [通信距離テスト](https://meshtastic.org/docs/configuration/module/range-test/) | GPS 位置情報を含むメッセージを一定間隔で送信し、デバイス間の通信距離をテストします。送信側と受信側にそれぞれ少なくとも 1 台のデバイスを設定する必要があります。受信側は受信したすべてのメッセージを CSV に記録します。 |
| [リモートハードウェア](https://meshtastic.org/docs/configuration/module/remote-hardware/) | メッシュ経由で GPIO の状態をリモートで設定および読み取ります。 |
| [シリアルモジュール](https://meshtastic.org/docs/configuration/module/serial/) | シリアルポート経由で文字列を送信し、メッシュ全体にメッセージを送ります。 |
| [保存と転送](https://meshtastic.org/docs/configuration/module/store-and-forward-module/) | メッセージをデバイスに保存し、切断されたクライアントがメッシュに再接続した後に配信します。 |
| [テレメトリー](https://meshtastic.org/docs/configuration/module/telemetry/) | センサーをデバイスに接続し、測定値を一定間隔でメッシュに送信します。 |
| [経路追跡](https://meshtastic.org/docs/configuration/module/traceroute/) | メッセージを特定の宛先に中継する際に使用されるノードを追跡します。 |
## よくある質問とトラブルシューティング

### デバイスが検出されない、または書き込みモードに入れない場合

ESP32-S3：USBを抜き、BOOTを押したまま再接続します。nRF52840：RSTをダブルクリックしてXIAO-xxx UF2ドライブをマウントします。

### Bluetoothをペアリングできない、またはPINを求められる場合

デフォルトのペアリングPINは123456です。BLEがオンになっていることを確認し、デバイスの登録を解除して再ペアリングします。

### GPSで測位できない、または位置情報が表示されない場合

GNSSアンテナが接続され、モジュールが逆向きに差し込まれていないことを確認します。GPS Mode = ENABLEDに設定し、空が見える屋外に出て、コールドスタートに約30秒待ちます。

### バッテリーに「Plugged in」と表示される、または残量が正しくない場合

USB接続時、アプリには「Plugged in」と表示されます。ESP32-S3にはバッテリー用ADCがないため、バッテリー駆動時の残量は不明または不正確です。nRF52840キットではバッテリー電圧を読み取れます。

### デバイスが送信できない、または他のデバイスに接続できない場合

まずLoRaの地域を設定し、他のデバイスと同じチャンネルとモデムプリセットを使用してください。LoRaアンテナは接続したままにしてください。

### メッセージが一方向にしか届かないのはなぜですか？

別のノードからのメッセージは定期的に受信できるのに、自分の返信が相手にほとんど届かない場合、**非対称リンク**の可能性があります。たとえば、高出力ノードは、こちらの返信が弱すぎて相手が受信できない場合でも、こちらに届くことがあります。そのノード付近の干渉によって返信がマスクされることもあります。メッセージが 1 回届かなかっただけでは、ハードウェアの故障を示すものではありません。

1. 両方の無線機が同じ地域、モデムプリセット、周波数スロットを使用していることを確認します。チャネルテストでは、チャネル名とキーを一致させてください。
2. 開けた場所で近距離から、そのチャネル上で番号付きメッセージを交互に数通送信します。両端で実際に届いた番号を確認します。ブロードキャストの確認応答は、別のノードがメッセージを中継しただけである可能性があります。
3. 元の距離で繰り返します。一方向だけが不安定になる場合は、アンテナを高くするか、受信側ノードを近くの送信機から離して再試行してください。

### 書き込み後に設定やチャンネルが消えた場合

「Full Erase and Install」はすべてのノード設定を消去します。書き込み前にエクスポートし、書き込み後に再インポートしてください。

### ファームウェアを更新するには

ESP32-S3：Web Flasherまたはシリアル接続を使用します（OTA非対応）。nRF52840：UF2のドラッグ＆ドロップまたはWeb Flasherを使用します。起動しないデバイスは、RSTをダブルクリックして新しい.uf2ファイルをドラッグすることで復旧できます。

## リソース
- **[PDF]**[XIAO ESP32-S3対応SX1262の回路図](https://files.seeedstudio.com/products/SenseCAP/Wio_SX1262/Schematic_Diagram_Wio-SX1262_for_XIAO.pdf)
- **[PDF]**[Wio-SX1262モジュールのデータシート](https://files.seeedstudio.com/products/SenseCAP/Wio_SX1262/Wio-SX1262_Module_Datasheet.pdf)
- **[RAR]**[Wio-SX1262 for XIAOの3Dファイル](https://files.seeedstudio.com/products/SenseCAP/Wio_SX1262/Wio-SX1262_for_XIAO_3D_file.rar)
- **[PDF]** [Seeed Studio XIAO ESP32S3の回路図](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_SCH_v1.2.pdf)
- [XIAO ESP32S3キットのKiCadライブラリ](https://github.com/Seeed-Studio/OPL_Kicad_Library/tree/master/Seeed%20Studio%20Wio%20SX1262%20for%20XIAO%20ESP32S3)
- **[STEP]** [Seeed Studio XIAO ESP32S3の3Dモデル](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/seeed-studio-xiao-esp32s3-3d_model.zip)
- **[ZIP]** [Seeed Studio XIAO ESP32S3のEagleライブラリ](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_v1.1_SCH&PCB_230327.zip)
- **[DXF]** [Seeed Studio XIAO ESP32S3の寸法図（DXF）](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_v1.1_Dimensioning.dxf)
- **[LBR]** [Seeed Studio XIAO ESP32S3のEagleフットプリント](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/Seeed-Studio-XIAO-ESP32S3-footprint-eagle.lbr)
- **[ZIP]** [Seeed Studio XIAO ESP32S3の工場出荷時ファームウェア](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO-ESP32S3-firmware-20240814.zip)
- **[XLSX]** [Seeed Studio XIAO ESP32S3のピン配置表](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_Sense_Pinout.xlsx)
- 🔗 **[KiCad]** [Seeed Studio XIAO ESP32S3のフットプリント](https://github.com/Seeed-Studio/OPL_Kicad_Library/tree/master/Seeed%20Studio%20XIAO%20Series%20Library)
- [ケースの3Dファイル](https://www.thingiverse.com/thing:6888371)
## コースリソース

<div align="middle"><img width="400" src="https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/cover.jpg" /></div>

- **[電子書籍]** [XIAO：小さなボードの大きな力、ArduinoとTinyMLをマスターする](https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/)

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
