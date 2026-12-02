---
description: XIAO ESP32S3 & Wio-SX1262 Kit を使用した Meshtastic
title: XIAO ESP32-S3 & Wio-SX1262 Kit を使い始める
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


[Meshtastic®](https://meshtastic.org/) は、手頃な価格の低消費電力デバイスで動作するように構築された、オープンソースのオフグリッド型分散メッシュネットワークです。Seeed Studio は、ホビーユーザーから産業ユーザーまで、すぐに使える Meshtastic デバイスを幅広く提供しています。XIAO ESP32S3 & Wio-SX1262 Kit は、Meshtastic の開発者やメイカー向けの柔軟なソリューションです。
<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Wio-SX1262-with-XIAO-ESP32S3-p-5982.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 </font></span></strong>
    </a>
</div>
## ファームウェアの書き込み

:::note
**2024年10月24日**より前に XIAO ESP32S3 & Wio-SX1262 Kit を購入した場合は、この手順に従ってデバイスにファームウェアを書き込んでください。このキットは OTA（無線）アップデートに対応していません。Meshtastic Web Flasher またはシリアル書き込みでファームウェアを更新してください。
:::

**ステップ 1**：まず、ブラウザを開いて https://flasher.meshtastic.org/# にアクセスします。Chrome または Edge ブラウザが必要です。

**ステップ 2**：適切な USB ケーブルを使用してデバイスを PC に接続します。電源を切り、USB ケーブルを接続する間、**BOOT ボタンを押し続ける**必要がある場合があります。

**ステップ 3**：以下の手順に従って書き込みを行います。デバイスに「**Seeed Xiao ESP32-S3**」、ファームウェアに**最新版**を選択し、「**Flash**」をクリックします。以前のファームウェアを上書きする場合は、忘れずに「**Full Erase and Install**」にチェックを入れてください。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/flashfirmware1.gif" style={{width:700, height:'auto'}}/></div>

## ソフトウェアの概要

Meshtastic は、Android アプリ、Apple アプリ、ウェブクライアントなど、複数のプラットフォーム向けソフトウェアを提供しています。また、開発者向けに Python CLI、Linux ネイティブ版、連携方法も提供しています。

詳しくは、[Meshtastic の公式サイト](https://meshtastic.org/docs/software/)を参照してください。

- [Android アプリ](https://meshtastic.org/docs/category/android-app/)：Android アプリは F-Droid リポジトリと Google Play Store から入手できます。Android スマートフォンから Bluetooth、Wi-Fi（同じネットワーク上にある場合）、または USB On-The-Go（OTG）を介して Meshtastic デバイスに接続できます。
- [Apple アプリ](https://meshtastic.org/docs/category/apple-apps/)：App Store から入手できます。iOS 向け Meshtastic アプリは、標準で Apple Maps のオフライン利用に対応しています。
- [ウェブクライアント](https://meshtastic.org/docs/software/web-client/)：Meshtastic Web は、ブラウザ上で直接動作する Meshtastic クライアントです。
- [Python CLI](https://meshtastic.org/docs/software/python/cli/)：Python の pip パッケージは、ネットワーク経由で送信されたパケットを JSON 形式で表示し、Meshtastic デバイスのシリアルデバッグ情報を確認できる「meshtastic」コマンドライン実行ファイルをインストールします。
- [Linux ネイティブ版](https://meshtastic.org/docs/software/linux-native/)：Portduino フレームワークにより、デバイスソフトウェアを Linux マシン上でネイティブに実行することもできます。
- [Meshtastic 連携](https://meshtastic.org/docs/software/integrations/)：Meshtastic のエコシステムは拡張性が高く、多くの既存のソフトウェア製品やプロジェクトと簡単に連携できます。

## デバイスの接続

Meshtastic を使用する前に、まずデバイスを接続する必要があります。接続方法は2つあります。1つ目は拡張ボードを使用する方法で、対応する情報がディスプレイに表示されます。その情報に従って、対応するプラットフォームで設定を行います。2つ目は XIAO と Wio-SX1262 モジュールを接続し、シリアルポートツールを使用してノード ID とパスワードを取得する方法です。

### バッテリーへの接続

XIAO ESP32S3 には電源管理チップが内蔵されており、バッテリーを使用して XIAO ESP32S3 に単独で電力を供給したり、XIAO ESP32S3 の USB ポートを通じてバッテリーを充電したりできます。

XIAO にバッテリーを接続する場合は、`protection circuit` を備えた適切な充電式 `3.7V lithium` バッテリーの購入をお勧めします。バッテリーをはんだ付けする際は、プラス端子とマイナス端子を間違えないように注意してください。電源のマイナス端子は USB ポートに近い側、プラス端子は USB ポートから遠い側です。



<div class="table-center">
<iframe width="730" height="420" src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/Xiao%20Esp32S3%20Battery%20Connection.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>


### 拡張ボードへの接続

ファームウェアを書き込み、Meshtastic アプリをダウンロードした後は、拡張ボードを使用すると接続しやすくなり、Grove センサーやモジュールを簡単に追加するなど、用途を広げることができます。

**ステップ 1**：接続するデバイスの電源が入っており、検出可能な状態であることを確認します。スマートフォンで Meshtastic アプリを開きます。

**ステップ 2**：Meshtastic アプリの右下にある「+」アイコンをタップすると、近くの接続可能なデバイスのスキャンが始まります。OLED ディスプレイに表示されている対応するデバイス ID を選択します。

**ステップ 3**：正しいデバイスを選択したら、OLED ディスプレイに表示されているコードを入力します。ボタンを押すと表示が切り替わります。

**ボタンの機能：**

- 1回押すと画面が切り替わります。
- 2回押すとブロードキャストします。
- 3回押すと GPS モードが切り替わります。

**ステップ 4**：LoRa の地域を設定すると、デバイスが再起動します。

**ステップ 5**：再起動が完了すると、Meshtastic アプリと OLED ディスプレイでデバイスの状態を確認できます。

<div class="video-container">
<iframe class="youtube-video-r" src="https://www.youtube.com/embed/dzqx32lBJso" title="Configuring Wio-SX1262 with XIAO ESP32S3 kit as Meshtastic device" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### シリアルポートツール

お好みのシリアルポートデバッグツールを選択します。ここでは Mac の Comtool を例に説明します。**シリアル**接続を選択し、**対応するポート**を選んで、ボーレートを **115200** に設定し、**RTS と DTR** を有効にします。接続を開くと、接続データを確認できます。
「**nodenum**」を検索して、対応するノード ID を確認します。デフォルトの**パスワードは 123456** です。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/11.png" style={{width:700, height:'auto'}}/></div>

:::tip
nodenum の下4桁は、Meshtastic アプリで検出されるデバイス番号 ID です。例えば、「nodenum 0x9e20d02c」は Meshtastic では「Meshtastic_d02c」と表示されます。
:::


### SX-1262 への接続

SX-1262 は B2B インターフェースを介して Xiao ESP32-S3 に接続できます。SX-1262 は SPI を使用して Xiao ESP32-S3 と通信します。

次の図は、XIAO ESP32S3 と Wio-SX1262 間の B2B ピン配置を示しています。

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/img/ESP32-S3B2B%E5%BA%A7%E5%AD%90%E5%BC%95%E8%84%9A%E5%9B%BE.png" style={{width:700, height:'auto'}} alt="B2B pin mapping between XIAO ESP32S3 and Wio-SX1262"/>
</div>
:::warning
対応する SX-1262 はキットでのみ購入できます。
:::
## Wio Tracker T1000-E との通信

**ステップ 1**。[Wiki](https://wiki.seeedstudio.com/ja/sensecap_t1000_e/#使い始める-1)に従って Wio Tracker T1000-E を接続します。

**ステップ 2**。以下の設定が Meshtastic 用 XIAO ESP32S3 の設定と同じであることを確認します。

1. デバイスの起動と設定

- 両方のデバイスの電源が入っており、正常に動作していることを確認します。
- デバイスの無線通信機能（Bluetooth、LoRa など）を有効にします。関連する設定を確認し、誤って無効化または制限されていないことを確認してください。

2. 距離と信号強度

- 2台のデバイス間の距離が離れすぎないようにしてください。初期テストでは、2 dBi IPEX アンテナを使用した Meshtastic 用 XIAO ESP32S3 の通信距離は 2.5 km 以上でした。一般的に、より開けた環境では 20 km 以上に達することがあります。

3. ネットワーク設定

- デバイスのネットワークモードまたはチャンネル設定が同じであることを確認します。Meshtastic アプリを使用して「lora region」と「Modem preset」を簡単に同じ設定にできます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/12.png" style={{width:350, height:'auto'}}/></div>

**ステップ 3**。Wio Tracker T1000-E と通信する

接続が完了すると、Meshtastic ネットワークを通じてメッセージの送受信を開始できます。メッセージはテキスト形式で送信でき、デバイスやアプリの機能によっては追加機能も利用できます。また、ネットワークの動作を監視し、現在接続されて稼働中のデバイスを確認することもできます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/3.gif" style={{width:350, height:'auto'}}/></div>

<div class="video-container">
<iframe class="youtube-video-r" src="https://www.youtube.com/embed/vJN_4A8s4z0" title="Configuring Wio-SX1262 with XIAO ESP32S3 kit as Meshtastic device" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

## センサーの接続

Meshtastic アプリケーションでは、Wio-SX1262 with XIAO esp32s3 kit は幅広いセンサーに対応しています。XIAO 拡張ボードと組み合わせることで、多数の Grove センサーを使用できます。詳しくは[こちら](https://github.com/meshtastic/firmware/blob/3f1c86f9535279fd17eaaab6e10a06f09915b7e4/src/detect/ScanI2C.h#L10)を確認してください。さらに、GNSS アドオンモジュールと組み合わせることで、GPS 機能を備えた Meshtastic 最小のモジュールになります。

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

**ステップ 1**：XIAO 拡張ボードの Grove DHT20 センサーを接続します。

**ステップ 2**：Meshtastic アプリで Module Configuration → Telemetry を開き、Environment Metrics を有効にします。Grove DHT20（AHT20 互換、I²C アドレス 0x38）は起動時に自動的に検出されます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/13.PNG" style={{width:350, height:'auto'}}/></div>

### GNSS センサー

<div class="table-center">
  <table align="center">
    <tr>
      <th>XIAO 用 L76K GNSS モジュール</th>
    </tr>
    <tr>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO-Expansion-Board/GPS_Module/L76K/1-L76K-GNSS-Module-for-Seeed-Studio-XIAO-45font.jpg" style={{width:250, height:'auto'}}/></div></td>
    </tr>
    <tr>
      <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/L76K-GNSS-Module-for-Seeed-Studio-XIAO-p-5864.html" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
        </a>
      </div></td>
    </tr>
  </table>
</div>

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
| [ディスプレイ](https://meshtastic.org/docs/configuration/radio/display/) | ディスプレイの設定項目は、画面の点灯時間、自動切り替え間隔、常に北を指す設定、GPS 形式です。 |
| [LoRa](https://meshtastic.org/docs/configuration/radio/lora/) | LoRa の設定項目は、地域、モデムプリセット、最大ホップ数、送信電力、帯域幅、拡散率、符号化率、周波数オフセット、送信の無効化、受信無視リストです。 |
| [ネットワーク](https://meshtastic.org/docs/configuration/radio/network/) | ネットワークの設定項目は、WiFi の有効化、WiFi SSID、WiFi PSK、WiFi モード、NTP サーバーです。 |
| [位置情報](https://meshtastic.org/docs/configuration/radio/position/) | 位置情報の設定項目は、GPS の有効化、GPS 更新間隔、GPS 測位試行時間、固定位置、スマートブロードキャスト、ブロードキャスト間隔、位置情報パケットフラグです。 |
| [電源](https://meshtastic.org/docs/configuration/radio/power/) | 電源の設定項目は、充電電流、省電力、電源喪失後のシャットダウン、ADC 倍率の上書き、Bluetooth 待機間隔、ライトスリープ間隔、最小ウェイク間隔です。 |
| [ユーザー](https://meshtastic.org/docs/configuration/radio/user/) | ユーザーの設定項目は、長い名前、短い名前、ライセンスの有無です。 |

### モジュール設定

モジュールはファームウェアに含まれており、メッシュやデバイスの機能を拡張できます。

| 名前 | 説明 |
| ---- | ---- |
| [アンビエント照明](https://meshtastic.org/docs/configuration/module/ambient-lighting/) | NCP5623 I2C RGB LED の明るさを調整します。 |
| [音声](https://meshtastic.org/docs/configuration/module/audio/) | 特定のデバイスで Codec2 音声通信のサポートを有効にします。 |
| [定型メッセージ](https://meshtastic.org/docs/configuration/module/canned-message/) | ロータリーエンコーダーなどの入力デバイスを使って、デバイスから直接送信する定型メッセージを複数設定します。 |
| [検出センサー](https://meshtastic.org/docs/configuration/module/detection-sensor/) | GPIO ピンを設定して指定した高／低の状態を監視し、テキストアラートを送信します。 |
| [外部通知](https://meshtastic.org/docs/configuration/module/external-notification/) | デバイスに接続した回路（LED、ブザーなど）を使って、メッセージの受信を通知できます。 |
| [MQTT](https://meshtastic.org/docs/configuration/module/mqtt/) | パケットを MQTT サーバーに転送します。これにより、ローカルメッシュのユーザーはインターネット経由で別のメッシュのユーザーと通信できます。 |
| [隣接ノード情報](https://meshtastic.org/docs/configuration/module/neighbor-info/)| 0 ホップの隣接ノードに関する情報をメッシュに送信します。 |
| [Paxcounter](https://meshtastic.org/docs/configuration/module/paxcounter/) | ノードの近くを通過する BLE および WiFi デバイスの数をカウントします。 |
| [通信距離テスト](https://meshtastic.org/docs/configuration/module/range-test/) | GPS 位置情報を含むメッセージを一定間隔で送信し、デバイス間の通信可能距離をテストします。送信機として設定したデバイスと受信機として設定したデバイスがそれぞれ少なくとも 1 台必要です。受信機は受信したすべてのメッセージを CSV に記録します。 |
| [リモートハードウェア](https://meshtastic.org/docs/configuration/module/remote-hardware/) | メッシュ経由で GPIO の状態をリモートで設定・読み取りします。 |
| [シリアルモジュール](https://meshtastic.org/docs/configuration/module/serial/) | シリアルポート経由で文字列を送信することで、メッシュ上にメッセージを送信します。 |
| [保存と転送](https://meshtastic.org/docs/configuration/module/store-and-forward-module/) | メッセージをデバイスに保存し、切断されたクライアントがメッシュに再参加した後に配信します。 |
| [テレメトリー](https://meshtastic.org/docs/configuration/module/telemetry/) | センサーをデバイスに接続し、測定値を一定間隔でメッシュに送信します。 |
| [経路追跡](https://meshtastic.org/docs/configuration/module/traceroute/) | 特定の宛先にメッセージを中継する際に使用されるノードを追跡します。 |
## リソース
- **[PDF]**[Xiao ESP32-S3 対応 SX1262 の回路図](https://files.seeedstudio.com/products/SenseCAP/Wio_SX1262/Schematic_Diagram_Wio-SX1262_for_XIAO.pdf)
- **[PDF]**[Wio-SX1262 モジュールのデータシート](https://files.seeedstudio.com/products/SenseCAP/Wio_SX1262/Wio-SX1262_Module_Datasheet.pdf)
- **[RAR]**[XlAO 用 Wio-SX1262 の 3D ファイル](https://files.seeedstudio.com/products/SenseCAP/Wio_SX1262/Wio-SX1262_for_XIAO_3D_file.rar)
- **[PDF]** [Seeed Studio XIAO ESP32S3 の回路図](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_SCH_v1.2.pdf)
- [XIAO ESP32S3 キットの Kicad ライブラリ](https://github.com/Seeed-Studio/OPL_Kicad_Library/tree/master/Seeed%20Studio%20Wio%20SX1262%20for%20XIAO%20ESP32S3)
- **[STEP]** [Seeed Studio XIAO ESP32S3 の 3D モデル](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/seeed-studio-xiao-esp32s3-3d_model.zip)
- **[ZIP]** [Seeed Studio XIAO ESP32S3 の Eagle ライブラリ](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_v1.1_SCH&PCB_230327.zip)
- **[DXF]** [Seeed Studio XIAO ESP32S3 の DXF 寸法図](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_v1.1_Dimensioning.dxf)
- **[LBR]** [Seeed Studio XIAO ESP32S3 の Eagle フットプリント](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/Seeed-Studio-XIAO-ESP32S3-footprint-eagle.lbr)
- **[ZIP]** [Seeed Studio XIAO ESP32S3 の工場出荷時ファームウェア](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO-ESP32S3-firmware-20240814.zip)
- **[XLSX]** [Seeed Studio XIAO ESP32S3 のピン配置表](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_Sense_Pinout.xlsx)
- 🔗 **[Kicad]** [Seeed Studio XIAO ESP32S3 のフットプリント](https://github.com/Seeed-Studio/OPL_Kicad_Library/tree/master/Seeed%20Studio%20XIAO%20Series%20Library)
- [ケースの 3D ファイル](https://www.thingiverse.com/thing:6888371)
## コースリソース

<div align="middle"><img width="400" src="https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/cover.jpg" /></div>

- **[電子書籍]** [XIAO：小さなボードの大きな力、Arduino と TinyML をマスターする](https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/)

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
