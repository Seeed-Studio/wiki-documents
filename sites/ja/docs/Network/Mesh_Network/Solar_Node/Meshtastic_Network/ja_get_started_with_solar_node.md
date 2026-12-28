---
description: Meshtastic と LoRa 向け SenseCAP Solar Node の入門ガイド
title: Meshtastic 入門
keywords:
  - Meshtastic
  - ソーラー
image: https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/solar-node.webp
slug: /get_started_with_meshtastic_solar_node
sku: 114993633,114993643
sidebar_position: 2
last_update:
  date: 11/26/2026
  author: Advent Jiang
createdAt: '2025-05-13'
updatedAt: '2026-11-26'
url: https://wiki.seeedstudio.com/ja/get_started_with_meshtastic_solar_node/
---

:::danger note
デバイスが以下のいずれかの状態にある場合は、手動で再起動したり電源を切ったりしないでください。デバイスが使用不能になるおそれがあります。
1. メッセージの送信処理が完了していない場合
2. 設定中の場合
:::
## はじめに

本格的に設置する前に、まずノードのテストと設定を行ってください。

### ファームウェアの書き込み

:::caution note
ファームウェアの更新に `NRF-OTA` を使用しないでください。デバイスが完全に応答しなくなるおそれがあります。
ファームウェアを書き込む前に、必ずフラッシュ消去を実行してください。
:::

[Meshtastic Web Flasher](https://flasher.meshtastic.org/) にアクセスします。対象デバイスとして `Seeed SenseCAP Solar Node` を選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/select-solar.png" alt="pir" width={800} height="auto" /></p>

#### フラッシュ消去

`trash` アイコンをクリックします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/FlashEraseIcon.png" alt="pir" width={800} height="auto" /></p>

消去用ファームウェアをダウンロードしてコピーします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/EraseUF2.png" alt="pir" width={800} height="auto" /></p>

`Enter DFU Mode` をクリックし、`XIAO-xxx` という名前のシリアルポートを選択して接続すると、`XIAO-xxx` という名前のドライブが表示されます。消去用ファームウェアをドライブにコピーします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/52840-connect.png" alt="pir" width={800} height="auto" /></p>

この処理には時間がかかる場合があります。"XIAO-XXX" ドライブが消えるまでお待ちください。

#### アプリケーションファームウェアの書き込み

使用するファームウェアのバージョンを選択します。`flash` をクリックします。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/3-steps.png" alt="pir" width={800} height="auto" /></p>

UF2 ファイルをダウンロードし、DFU モードに入ります。UF2 ファイルを DFU ドライブにドラッグします。ファイルがコピーされ、デバイスが再起動すると、ファームウェアの書き込みが完了します。

### バッテリーと GPS モジュールの取り付け（オプション）

:::tip
バッテリーを取り付ける、または交換する場合は、`button-top` 18650（3.6 V）バッテリーを使用してください。
<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/image-battery.png" alt="pir" width={500} height="auto" /></p>
P1-Pro バージョンにはバッテリーと GPS モジュールが内蔵されています。P1 バージョンでは、必要に応じてバッテリーと GPS モジュールを手動で取り付ける必要があります。
:::



- ステップ 1：すべてのネジとカバーを取り外します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/screws.png" alt="pir" width={800} height="auto" /></p>

- ステップ 2：バッテリーと GPS モジュールを取り付けます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/install-bat-gps.png" alt="pir" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/gps_install.png" alt="pir" width={800} height="auto" /></p>

- ステップ 3：筐体を組み立てます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/screws.png" alt="pir" width={800} height="auto" /></p>

:::caution note
デバイスの防水性能を維持するため、筐体が正しく取り付けられ、ネジがしっかりと締められていることを確認してください。
:::

### デバイスの電源を入れる

初めて使用する前に、USB ケーブルを接続してデバイスを有効化する必要があります。以下の動画のように、青色の Mesh ランプが点滅すれば、デバイスの電源が正常に入っています。

<div class="table-center">
<iframe width="700" height="250" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/solarnodeturnon.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

:::tip
ボタンを押してもデバイスが反応しない場合は、まず充電してください。急速充電器は使用しないでください。
:::

### アプリ経由で接続

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>

<TabItem value="ios" label="iOS アプリ">

- Bluetooth パネルで対象デバイスを選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/device_select123.jpeg" alt="pir" width={300} height="auto" /></p>

- コード（デフォルトは `123456`）を入力し、`OK` をクリックしてデバイスに接続します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/pairing_code123.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android アプリ">

- `+` をクリックし、対象デバイスを選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/an-choose.png" alt="pir" width={600} height="auto" /></p>

- コード（デフォルトは `123456`）を入力し、`OK` をクリックしてデバイスに接続します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/click-ok.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>


### ウェブサイト経由で接続

ウェブクライアントでテキストメッセージを送信し、他のノードと通信する場合は、デバイスを [Meshtastic Web Client](https://client.meshtastic.org/messages/broadcast/0) に接続できます。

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

### LoRa の設定

メッシュネットワークで通信を開始するには、地域を設定する必要があります。この設定によってデバイスが使用する周波数帯域が決まるため、使用する地域に合わせて設定してください。

<Tabs>
<TabItem value="ios" label="iOS アプリ">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/configure_LoRa123.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android アプリ">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/an-region.png" alt="pir" width={300} height="auto" /></p>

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
**EU_868** では、直近 1 時間を対象に毎分計算される、1 時間あたり 10% のデューティサイクル制限を遵守する必要があります。制限に達すると、再び送信が許可されるまでデバイスの送信が停止します。
:::

デバイスの LoRa 地域を設定したら、必要に応じて [LoRa 設定](https://meshtastic.org/docs/configuration/radio/lora/)を続けて行うことができます。

### GPS の設定

GPS を有効にしてください。更新間隔とブロードキャスト間隔を調整することで、より新しい位置情報を取得できます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS.png" alt="pir" width={500} height="auto" /></p>

iOS では `Accurate Location` をオンにしてください。オンにしないと、測位が不正確になる場合があります。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/IOSAccurateLocation.jpg" alt="pir" width={200} height="auto" /></p>

### ボタン

|ボタン操作|説明|
|--|--|
|PWR を 3 秒間押す|電源を入れる|
|PWR を 2 回押す|ノード情報・位置情報を更新する|
|PWR を 3 回押す|GPS のオン・オフを切り替える|
|PWR を 5 秒間押す|電源を切る|
|RST を 2 回押す|手動で DFU モードに入る|

## 設置

:::danger note
デバイスは屋外で長期間使用されるため、パネルを水平に設置しないでください。水がたまるのを防ぐため、傾けて設置することを推奨します。また、すべてのネジがしっかりと締められ、カバーが正しく取り付けられていることを確認してください。防水性能を高めるため、追加のシーリング処理もご検討ください。
:::

- **部品一覧**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/part-list.png" alt="pir" width={800} height="auto" /></p>



### 設置手順

- ステップ 1：ワッシャーとネジを使用して、部品 1 をデバイスの底面に取り付けます。

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Universal-Joint.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

- ステップ 2：ユニバーサルジョイント（部品 2）とブラケット（部品 3）をネジで接続します。

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/joint.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

- ステップ 3：RF ケーブル（部品 4）とアンテナ（部品 5）を接続します。

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connect-antenna.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

- ステップ 4：フープリングを適切な位置に取り付けます。

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/hoop-ring.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

- ステップ 5：ユニバーサルジョイントブラケットを接続します。

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connector.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

- ステップ 6：ネジを緩め、ユニバーサルジョイントを適切な位置に調整してから、ネジを締めます。

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/screws.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

- ステップ 7：アンテナをデバイスに接続します。

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connect-antenna2.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

### インストール手順の全体ガイド

- 動画を見ながら、設置から初期化までの全手順を完了できます。

<div class="video-container">
<iframe width="730" height="500" src="https://www.youtube.com/embed/smQe7G0Bbsk?si=kcB8BdoxiwpZqB4g" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### Solar Node にセンサーを追加する（オプション）

- この動画に従ってセンサーを取り付けることができます。

<div class="video-container">
<iframe width="730" height="500" src="https://www.youtube.com/embed/AUFAdRgOCK8?si=9P-X1B7g8unZvVqb" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

- 以下のセンサーは、デバイスの Grove インターフェースとの互換性が確認されています。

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
    <td>[MCP9808](https://www.seeedstudio.com/Grove-I2C-High-Accuracy-Temperature-Sensor-MCP9808.html)、PCT2075</td>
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

### アンテナのアップグレード（オプション）

- この動画を見ながら、アンテナをグラスファイバー製のものに交換できます。

より高利得のアンテナが必要な場合は、[860-930MHz 3dBi グラスファイバー](https://www.seeedstudio.com/LoRa-Fiberglass-Antenna-Kit-with-base-860-930MHz-3dBi-360mm-p-5315.html)アンテナと[902-928MHz 5.8dBi グラスファイバー](https://www.seeedstudio.com/RF-Explorer-LoRa-Fiberglass-Antenna-Kit-902-930MHz-5-8dBi-800mm-p-5275.html)アンテナをお勧めします。

<div class="video-container">
<iframe width="730" height="500" src="https://www.youtube.com/embed/uCUq7VrNkzc?si=9uiAAZY45B-Sg-wD" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

## よくある質問

### 起動ループ

- 原因

通常、ファームウェアの書き込み失敗が原因です。ファームウェアを書き込む際は、接続を安定させてください。

- 対処方法

[こちらをクリック](https://wiki.seeedstudio.com/ja/get_started_with_meshtastic_solar_node/#ファームウェアの書き込み)して、ファームウェアを再度書き込んでください。

### デバイスが動作不能になった場合

#### 症状

デバイスが応答せず、LED が点灯せず、アプリとペアリングできません。

**1) デバイスがまだ DFU モードに入れる場合は、ブートローダーの書き込みを試してください**。

#### ブートローダーの書き込み

- [ブートローダーのダウンロード](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/xiao_nrf52840_ble_bootloader.zip)

:::danger note
ブートローダーを書き込む際は、ケーブルが安定して接続されていることを確認し、書き込み中は**絶対に**取り外さないでください。
:::

**ステップ 1：Adafruit-nrfutil のインストール**

Windows をお使いの場合は、"Win" キーと "R" キーを押し、表示されたウィンドウに "cmd" と入力して "Enter" キーを押します。コマンドラインが開きます。

Mac をお使いの場合は、"Command" キーと "Space" キーを押して Spotlight を開きます。次に "terminal" と入力して "Return" キーを押します。コマンドラインが開きます。

Linux をお使いの場合は、ターミナルを開き、以下の **Linux** タブを参照して pipx でツールをインストールします。

**前提条件**

- [Python3](https://www.python.org/downloads/)
- [pip3](https://pip.pypa.io/en/stable/installation/)


コマンドラインで Python と pip が正常にインストールされているか確認します。Linux では、これらの確認に `python` の代わりに `python3` を使用します。

```
python --version
```

```
python -m pip --version
```

すると "Python xxx" と "pip xxx" が表示されます。表示されない場合は、Python を再度インストールしてください。

<Tabs>
<TabItem value="pypi" label="PyPI からインストール">

Windows と macOS では、以下のコマンドで最新版をインストールします。Linux をお使いの場合は、**Linux** タブを参照してください。

```
pip3 install --user adafruit-nrfutil
```


インストールパスを確認します：

```
python -m pip show adafruit-nrfutil
```

これがインストール先です：

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/location.png" alt="pir" width={600} height="auto" /></p>

Windows をお使いの場合は、パスを手動で追加する必要がある場合があります。前の手順で表示されたインストール先をコピーし、以下のように追加します：

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/AddPath.png" alt="pir" width={1000} height="auto" /></p>


</TabItem>

<TabItem value="sou" label="ソースからインストール">

PyPI でのインストールに問題がある場合や、ツールを変更したい場合は、この方法を使用します。まず、このリポジトリをクローンし、そのフォルダーに移動します。

```
git clone https://github.com/adafruit/Adafruit_nRF52_nrfutil.git
cd Adafruit_nRF52_nrfutil
```

注：以下のコマンドでは `python3` を使用していますが、Windows では Python 3.x のインストール時にも `python.exe` という名前が使用されるため、`python` に変更する必要がある場合があります。

ホームディレクトリのユーザー領域にインストールするには：

```
pip3 install -r requirements.txt
python3 setup.py install
```

`pip3 install` の実行時に権限エラーが発生する場合は、`pip3` が古いか、システムディレクトリにインストールするよう設定されています。その場合は `--user` フラグを使用します：

```
pip3 install -r --user requirements.txt
python3 setup.py install
```

システムディレクトリにインストールする場合（通常は推奨されません）：

```
sudo pip3 install -r requirements.txt
sudo python3 setup.py install
```

ユーティリティの自己完結型実行バイナリを生成するには（Windows および MacOS）、以下のコマンドを実行します：

```
pip3 install pyinstaller
cd Adafruit_nRF52_nrfutil
pip3 install -r requirements.txt
cd Adafruit_nRF52_nrfutil\nordicsemi
pyinstaller __main__.py --onefile --clean --name adafruit-nrfutil
```

実行ファイルは `Adafruit_nRF52_nrfutil\nordicsemi\dist\adafruit-nrfutil` にあります（Windows の場合は `.exe` が付きます）。
必要に応じて、`%PATH%` 内のディレクトリなど、別の場所にコピーまたは移動してください。

</TabItem>

<TabItem value="linux" label="Linux">

Ubuntu/Debian では、pipx を使用して `adafruit-nrfutil` をインストールします。これにより、ツールがシステムの Python 環境から分離され、`externally-managed-environment` エラーを回避できます：

```bash
sudo apt update
sudo apt install pipx
pipx install adafruit-nrfutil
pipx ensurepath
```

Fedora では、apt の代わりに `sudo dnf install pipx` を使用します。ターミナルを開き直し、次のコマンドで確認します：

```bash
adafruit-nrfutil version
```

`adafruit-nrfutil --version` ではなく、`adafruit-nrfutil version` を使用してください。コマンドが見つからない場合は、`pipx ensurepath` が完了したことを確認し、ターミナルを開き直してください。

</TabItem>
</Tabs>

**ステップ 2：ポート番号の確認**

デバイスを PC に接続し、ポート番号を確認します。

Windows の場合の例：
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Port.png" alt="pir" width={400} height="auto" /></p>

Mac の場合の例：
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/usb-port.png" alt="pir" width={600} height="auto" /></p>

**Linux をお使いの場合：**

Solar Node P1 / P1-Pro を USB データケーブルで接続します。接続前後の以下の出力を比較して、シリアルポートを特定します：

```bash
ls /dev/ttyACM*
```

デバイスは通常 `/dev/ttyACM0` として表示されます。何も表示されない場合は、`ls /dev/ttyUSB*` も試してください。手動で DFU モードに入るには、デバイスの `RST` ボタンを素早く2回押してから、ポートを再確認します。書き込みには現在の DFU ポートを使用してください。

`/dev/ttyACM0` を実際のポートに置き換えて、ポートの権限を確認します：

```bash
ls -l /dev/ttyACM0
```

Ubuntu/Debian では、シリアルポートは通常 `dialout` グループに属しています。`Permission denied` が表示され、ポートが `dialout` に属している場合は、ユーザーをそのグループに追加します：

```bash
sudo usermod -aG dialout "$USER"
```

変更を有効にするには、ログアウトしてから再度ログインしてください。他のディストリビューションでは、`ls -l` で表示されるシリアルアクセス用グループを使用し、ディストリビューションの手順に従ってください。

**ステップ3：ブートローダーを書き込む**

ターミナルまたはコマンドプロンプトで、ブートローダーの ZIP パッケージをダウンロードしたディレクトリに移動し、ポートをデバイスに対応する正しいものに置き換えて、次のコマンドを実行します：

`xiao_nrf52840_ble_bootloader.zip` は ZIP ファイルのままにし、展開しないでください。デバイスに接続しているシリアルモニターやブラウザーの書き込みツールをすべて閉じます。`RST` を素早く2回押してデバイスがすでに DFU モードになっている場合は、`--touch 1200` を省略し、現在の DFU ポートを使用してください。

- **Windows の場合**：

```
adafruit-nrfutil --verbose dfu serial --package xiao_nrf52840_ble_bootloader.zip -p COMXX -b 115200 --singlebank --touch 1200
```
COMXX をお使いの COM ポート番号に変更してください。例えば、デバイスが COM6 に接続されている場合は、コマンドを次のように変更します：

`adafruit-nrfutil --verbose dfu serial --package xiao_nrf52840_ble_bootloader.zip -p COM6 -b 115200 --singlebank --touch 1200`

このコマンドの実行後にシリアルポートが変わった場合は、以下のステップ4に従ってください。


- **macOS の場合**：

```
adafruit-nrfutil --verbose dfu serial --package xiao_nrf52840_ble_bootloader.zip -p /dev/tty.SLAB_USBtoUART -b 115200 --singlebank --touch 1200
```

- **Linux の場合**：

ステップ2で手動で DFU モードに入った場合は、`--touch 1200` を付けずにこのコマンドを実行します。`/dev/ttyACM0` を現在の DFU ポートに置き換えてください：

```bash
adafruit-nrfutil --verbose dfu serial --package xiao_nrf52840_ble_bootloader.zip -p /dev/ttyACM0 -b 115200 --singlebank
```

デバイスがまだアプリケーションファームウェアを実行しており、シリアルポートがある場合は、`--touch 1200` を追加して DFU モードへの移行を要求できます。応答しない場合は、`RST` を素早く2回押し、DFU ポートを再確認してから、`--touch 1200` を付けずにコマンドを実行してください。

**ステップ4：シリアルポートの変更に対処する**

`--touch 1200` は、シリアルポートを1200ボーで開閉することで DFU モードへの移行を要求します。その後、オペレーティングシステムが別のポートを割り当てる場合があります。出力に `Touched serial port` と表示された後、ポートが見つからないというエラーが表示された場合は、新しい DFU ポートが現れたか確認してください。このエラーだけでは、書き込みの成功は確認できず、デバイスが損傷したことも意味しません。

USB ケーブルは接続したままにしてください。Linux では `ls /dev/ttyACM*` を再度実行します（該当する場合は `ls /dev/ttyUSB*`）。Windows ではデバイスマネージャーを更新し、macOS では `ls /dev/cu.*` で確認します。新しい DFU ポートを使用し、**`--touch 1200` を省略して**再試行してください。例えば、新しい Linux ポートが `/dev/ttyACM1` の場合：

```bash
adafruit-nrfutil --verbose dfu serial --package xiao_nrf52840_ble_bootloader.zip -p /dev/ttyACM1 -b 115200 --singlebank
```

実際のポート名を使用してください。ポートを開けない場合は、ステップ2の説明に従って権限を確認し、他のアプリケーションが使用していないことを確認してください。DFU ポートが表示されない場合は、`RST` を素早く2回押し、再試行する前にもう一度確認してください。

**ステップ5：結果を確認し、アプリケーションファームウェアを再インストールする**

転送が完了し、ツールに次のメッセージが表示されるまで待ちます：

```text
Device programmed.
```

このメッセージは、ブートローダーの転送が正常に完了したことを示します。転送中はケーブルを接続したままにしてください。ポートの変更や USB ドライブの表示だけでは、書き込みの成功は確認できません。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/BootloaderSolar.png" alt="pir" width={800} height="auto" /></p>

ブートローダーを書き込んでも、Meshtastic アプリケーションファームウェアは再インストールされません。転送が成功したら、デバイスを使用する前に[ファームウェアの書き込み](https://wiki.seeedstudio.com/ja/get_started_with_meshtastic_solar_node/#ファームウェアの書き込み)に従ってインストールしてください。

### デバイスが応答しない、または USB で認識されない

Solar Node P1-Pro が突然応答しなくなり、緑色の LED だけが点灯して USB で認識されない場合は、次の手順を試してください：

1. USB ケーブルを取り外し、ソーラーパネルに日光が当たらないようにします。
2. ショートに注意しながら、背面カバーとバッテリーを慎重に取り外します。
3. バッテリーを取り外したまま、しばらく放置します。
4. バッテリーを再び取り付け、デバイスが起動して USB で認識されるか確認します。

問題が解決しない場合は、テクニカルサポートにお問い合わせください。

### プライマリチャネルで通信できない

デバイスが近くのノードと通信できない、またはメッセージを送信できない場合は、まず LoRa の地域設定とモデムプリセットが周囲のノードと一致しているか確認してください。また、デフォルトの **PSK** が変更されていないかも確認してください。プライマリチャネルの PSK が異なると、そのチャネル上の他のノードと通信できません。

この問題を確認する最も簡単な方法は、モバイルアプリを使用することです。アプリを開いて対象のデバイスに接続し、`Settings` -> `Channels` に移動します。プライマリチャネルを選択し、**PSK** の値を確認します。周囲のノードと異なる場合は、同じ PSK に変更してチャネル設定を保存してください。

<Tabs>
<TabItem value="ios" label="iOS アプリ">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/communicate_problems_ios.png" alt="Check primary channel PSK in the iOS app" width={500} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android アプリ">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/communicate_problem_and.png" alt="Check primary channel PSK in the Android app" width={900} height="auto" /></p>

</TabItem>
</Tabs>

**解決方法**

どの設定が変更されたかわからない場合は、[工場出荷時設定へのリセット](https://wiki.seeedstudio.com/ja/get_started_with_meshtastic_solar_node/#工場出荷時設定へのリセット)ガイドに従って、デバイスをデフォルト設定に戻してください。PSK のみが変更された場合は、`AQ==` に戻してください。

 ### デバイスの電源が自動的に切れる

 #### 説明

 - デバイスの電源を入れると、しばらくして自動的に電源が切れるか、再起動します。
 - シリアルポートのログがしばらく出力された後、停止しました。

 これは、メッセージの送信処理が完了していない状態や設定中に、デバイスを手動で強制的に再起動または電源オフにしたことが原因である可能性があります。

 #### トラブルシューティング

[こちらをクリック](https://wiki.seeedstudio.com/ja/get_started_with_meshtastic_solar_node/#フラッシュ消去)してフラッシュを消去し、最新のファームウェアを再度書き込んでください。


### 工場出荷時設定へのリセット

デフォルト設定に戻したい場合は、工場出荷時設定へのリセットを実行できます。リセットには2つの方法があります。

- [こちらをクリック](https://wiki.seeedstudio.com/ja/get_started_with_meshtastic_solar_node/#フラッシュ消去)してフラッシュを消去し、最新のファームウェアを再度書き込んでください。

- アプリの `Factory Reset` ボタンをクリックします。デバイスは工場出荷時の設定で自動的に再起動します。
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Factory.png" alt="pir" width={400} height="auto" /></p>

### ダイレクトメッセージの送信失敗

#### NodeDB のリセット

NodeDB は、現在のメッシュネットワークで検出されたノードの情報を保存するローカルデータベースです。特定のノードと通信できない場合、NodeDB にそのノードの古い情報が保存されている可能性があります。情報を更新する必要があります。

NodeDB には次のような情報が保存されます：

- **ノード ID**
- **ユーザー名**
- **位置情報**
- **信号情報（SNR）**
- **最終確認時刻**

アプリを開いて対象のデバイスに接続します。**Settings**->**Device**->**Device Config**->**Reset NodeDB** に移動します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/sending_failed123.png" alt="Device settings and Reset NodeDB button in the app" width={600} height="auto" /></p>

#### ユーザー情報の交換

各ノードは定期的に自身のノード情報を送信し、メッシュ内の他のノードがそれを「検出」して「認識」できるようにします。2つのノードが互いに通信するには、ノード情報を交換する必要があります。リスト内の別のノードとプライベートメッセージを送受信できない場合は、アプリで手動で情報交換を促すことができます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/USERINFO.png" alt="Device entry in Settings" width={300} height="auto" /></p>

#### 秘密鍵の再生成

各ノードは公開鍵と秘密鍵のペアを持っています。暗号化されたプライベートメッセージを交換する際、送信者は受信者の公開鍵でメッセージを暗号化し、その受信者の秘密鍵だけが復号できます。そのため、2つのノードは互いの公開鍵を知ることで、プライベートに通信できるようになります。あるノードでプライベートメッセージの送信が繰り返し失敗する場合は、そのノードの秘密鍵を再生成してみてください。再生成後は、他のデバイスのノードリストからそのノードを削除し、再接続して新しい公開鍵を取得できるようにしてください。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/RenerateKey.png" alt="Device entry in Settings" width={600} height="auto" /></p>

設定を有効にするため、問題のあるデバイスを再起動してください。

:::note
鍵の再生成後、他のデバイスはそのノードに再接続する必要があります。そのため、他のデバイスのノードリストからそのノードを削除することをお勧めします。
:::

:::tip
次のオプションの違いに注意してください：

- **Reset NodeDB**：ノードデータベースのみを消去します。
- **工場出荷時リセット**：デバイスを工場出荷時の設定に戻し、追加の設定データを削除します。
:::

### 消費電力

消費電力は主に、データ送信頻度や GPS 更新頻度などの要因によって異なります。
以下の数値は参考値であり、実際の消費電力は使用状況によって異なる場合があります。

- **シャットダウンスリープモードの消費電力**

|説明|消費電流|
|---|---|
|GPS_LED 動作電流|1.02 mA|
|電源投入済み、未有効化|56.195 μA|
|電源投入済み、有効化済み|611 μA|

**例：**

|バッテリー容量 |バッテリー寿命|
|---|---|
|3350|136.8|
|12000|490.2|

- **アクティブモードの消費電力**

|モード|電流|
|---|---|
|静止電流|10.65 mA|
|EU868 送信電流|157.74 mA|
|US915 送信電流|205.22 mA|
|GPS 動作電流|50 mA|
|GPS_LED 動作電流|1.02 mA|

### 信号品質

- **SNR** は通信リンクの品質を示します。正常なデバイスは通常、-7 dB を上回る値で動作します。SNR が -10 dB を下回るデバイスは、性能が低いことを示します。

- **RSSI** はデバイスと周囲の環境の両方によって決まります。正常なデバイスは通常、-110 dBm を上回る値で動作します。RSSI が -115 dBm を下回るデバイスは、性能が低いと見なされます。

      最良の信号性能を得るには、干渉が少なく、障害物のない開けた場所でデバイスを使用してください。

### P1 がメッセージを受信しないのはなぜですか？

#### 1. アンテナが外れていた

アンテナがないと、P1 はほとんど信号を受信できません。送信時には、開放されたアンテナポートによって送信電力の大部分が無線機側に反射されます。この状態で送信を繰り返すと、送信回路が損傷する可能性があります。

**アンテナを再接続する前に P1 の電源を切ってください。** 使用する LoRa 帯域に適合したアンテナを使用し、P1 の電源を入れて、近くのノードからメッセージを送信してください。

#### 2. 近くに高出力の送信機がある

強い信号によって P1 の受信機が過負荷になり、別の無線機が送信している間、LoRa メッセージを受信できなくなることがあります。極端な場合、結合した RF エネルギーによって受信機が損傷する可能性があります。

**近くの送信機を停止した状態でテストしてください。** 受信が回復した場合は、アンテナ間の距離を広げ、ケーブルを別々に配線してください。

### メッセージが一方向にしか届かないのはなぜですか？

別のノードからのメッセージは定期的に受信できるのに、自分の返信が相手にほとんど届かない場合、**非対称リンク**の可能性があります。たとえば、高出力ノードは、こちらの返信が弱すぎて相手が受信できない場合でも、こちらに届くことがあります。そのノード付近の干渉によって返信がマスクされることもあります。メッセージが 1 回届かなかっただけでは、ハードウェアの故障を示すものではありません。

1. 両方の無線機が同じ地域、モデムプリセット、周波数スロットを使用していることを確認します。チャネルテストでは、チャネル名とキーを一致させてください。
2. 開けた場所で近距離から、そのチャネル上で番号付きメッセージを交互に数通送信します。両端で実際に届いた番号を確認します。ブロードキャストの確認応答は、別のノードがメッセージを中継しただけである可能性があります。
3. 元の距離で繰り返します。一方向だけが不安定になる場合は、アンテナを高くするか、受信側ノードを近くの送信機から離して再試行してください。

### Solar Node は何個のパケットを送信・中継しましたか？

Solar Node の **Local Stats** を確認してください。`numPacketsTx` カウンターは、ノードが最後に再起動してから送信したパケット数を示します。`numTxRelay` カウンターは、そのうち他のノードのために転送したパケット数を示します。**合計には中継分がすでに含まれています。**

**USB 経由でカウンターを読み取る**

[Meshtastic Python CLI](https://meshtastic.org/docs/software/python/cli/installation/) をインストールし、Solar Node を USB データケーブルで接続して、そのシリアルポートを使用しているアプリをすべて閉じます。無線機が 1 台だけ接続されている場合は、次のコマンドを実行します。

```shell
meshtastic --dest '^local' --request-telemetry local_stats
```

`^local` を囲む引用符はそのままにしてください。これは接続された無線機を選択します。複数の無線機のポートを特定するには、1 台ずつ接続して、どのポートが表示されるか確認します。macOS では `ls -1 /dev/cu.usbmodem*`、Linux では `ls /dev/ttyACM*`、Windows では **Device Manager → Ports (COM & LPT)** を使用します。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <a href="https://files.seeedstudio.com/1W/01-usb-ports.png" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/1W/01-usb-ports.png" alt="macOS terminal showing Meshtastic CLI 2.7.7, the P1-Pro on usbmodem1201 and the X2 on usbmodem1301" width={2140} height={594} style={{width: '100%', maxWidth: '1000px', height: 'auto'}} loading="lazy" />
  </a>
  <figcaption>この macOS の例では、P1-Pro は <code>usbmodem1201</code>、X2 は <code>usbmodem1301</code> を使用しています。スクリーンショットをクリックすると拡大できます。</figcaption>
</figure>

複数の無線機が接続されている場合は、`--port` を使用して Solar Node を選択します。`/dev/cu.usbmodem1201` を、Windows の `COM6` など、該当するポートに置き換えてください。

```shell
meshtastic --port /dev/cu.usbmodem1201 --dest '^local' --request-telemetry local_stats
```

**結果を読み取る**

`Telemetry received` に続く `localStats` を探します。テストでは、Meshtastic CLI `2.7.7` は値がゼロのカウンターを省略しました。問い合わせがタイムアウトした場合は、値を記録する前に再試行してください。

| USB 経由で問い合わせた無線機 | 送信合計（`numPacketsTx`） | 中継数（`numTxRelay`） |
| --- | ---: | ---: |
| Solar Node P1-Pro | 5 | 0（フィールド省略） |
| MeshPager X2 | 18 | 1 |

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <a href="https://files.seeedstudio.com/1W/02-p1-pro-and-x2-local-stats.png" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/1W/02-p1-pro-and-x2-local-stats.png" alt="The P1-Pro transmitted 5 packets and relayed none. The X2 transmitted 18 packets, including 1 relay." width={2140} height={1962} style={{width: '100%', maxWidth: '1000px', height: 'auto'}} loading="lazy" />
  </a>
  <figcaption>P1-Pro（上）と X2（下）のローカル統計。<code>numTxRelay</code> は X2 にのみ表示されています。</figcaption>
</figure>

X2 は送信した 18 個のパケットのうち 1 個を中継したため、自身が生成したパケットは `18 − 1 = 17` 個です。キャンセルされた中継（`numTxRelayCanceled`）は、どちらの合計にも含まれません。

Solar Node をテストするには、共有チャネルで X2 からメッセージを送信する前後にカウンターを読み取ります。`numTxRelay` が増加していれば、その間に Solar Node が通信を転送したことになります。

1 時間の中継数を数えるには、1 時間の間隔を空けて `numTxRelay` を 2 回読み取り、2 回目の値から 1 回目の値を引きます。`uptimeSeconds` が約 3,600 秒増加していることを確認してください。ノードが再起動した場合は、新たに開始時の値を読み取ってください。

<details>
<summary>2 台目の無線機を使用して Solar Node をリモートで確認する</summary>

Solar Node と通信できる 2 台目の Meshtastic 無線機を接続します。`!abcd1234` を Solar Node の完全なノード ID に置き換えてください。両方の無線機が接続されている場合は、`--port` を使用して 2 台目の無線機を選択します。

```shell
meshtastic --dest '!abcd1234' --request-telemetry local_stats
```

P1-Pro は LoRa 経由で X2 に応答する前に、5 回の送信を記録していました。その後 USB 経由で読み取ると、送信数は 6 回になり、中継数はゼロのままでした。P1-Pro が応答を自ら生成したため、`numPacketsTx` のみが増加しました。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <a href="https://files.seeedstudio.com/1W/03-p1-pro-remote-and-usb.png" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/1W/03-p1-pro-remote-and-usb.png" alt="The remote query showed 5 transmissions on the P1-Pro. The subsequent USB query showed 6. Both recorded zero relays." width={2140} height={2138} style={{width: '100%', maxWidth: '1000px', height: 'auto'}} loading="lazy" />
  </a>
  <figcaption>上のパネルは X2 が受信した応答を示しています。下のパネルは、応答を送信した後の P1-Pro のカウンターを示しています。</figcaption>
</figure>

</details>

### 充電電流

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/solar_node_diagram.png" alt="pir" width={800} height="auto" /></p>

Xiao nRF-52840 Plus の最大充電電流は 200 mA です。CN3165 充電管理チップは 0.99 A に対応しています。したがって、最大充電電流は 1 A です。

### 他のノードで自分の位置がずれて表示されるのはなぜですか？

これは想定された動作であり、GPS やハードウェアの故障ではありません。各チャネルには **Position precision** 設定があり、デフォルトは **13 ビット**です。これにより、ブロードキャストする位置はすべて約 ±2.9 km のグリッドに丸められます（共有チャネルのプライバシー保護のためのデフォルト設定）。一方、自分のデバイスには Bluetooth 経由で最高精度の測位結果が表示されるため、自分の位置は正確に見えますが、他のノードにはずれて表示されます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-off.png" alt="Precise location off, slider at ±2.9 km" width={300} height="auto" /></p>

最高精度で送信するには、**すべての**デバイスでこの設定を有効にします：

1. Meshtastic アプリで **Channels** を開き、使用するチャネルをタップします。
2. **Precise location** をオンにします（精度が 32、つまり最高精度に設定されます）。
3. 各デバイスで繰り返します。この設定は送信側で有効になります。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-on.jpg" alt="Precise location on (full precision)" width={300} height="auto" /></p>

CLI を使用する場合：`meshtastic --ch-set module_settings.position_precision 32 --ch-index 0`

**注（ファームウェア 2.8 以降）：** パブリックチャネル（キーなし、デフォルトキー、または 1 バイトキー）は 15 ビット（約 729 m）に制限されます。最高精度を使用するには、**ランダムキーを使用したプライベートチャネル**を使用してください。

## リソース
- [Solar Node バッテリー寿命計算表](https://files.seeedstudio.com/products/SenseCAP/Wio-Tracker/Solar%20Node%20Consumption%20Test%20and%20Battery%20Life%20Calculation.xlsx)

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