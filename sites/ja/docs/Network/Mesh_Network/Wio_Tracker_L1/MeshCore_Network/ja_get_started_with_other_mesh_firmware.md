---
description: Web USB またはドラッグ＆ドロップで Wio Tracker L1 Pro に MeshCore ファームウェアを書き込む方法と、LoRa 地域、GPS、メッセージ送信のためのアプリ設定を説明します。
title: MeshCore を使い始める
keywords:
  - Meshcore
image: https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/wio-tracker-l1.webp
slug: /get_started_with_other_mesh_firmware
sku: 114993648,114993649,114993653,114993654
sidebar_position: 3
last_update:
  date: 12/15/2026
  author: Advent Jiang
createdAt: '2026-02-28'
updatedAt: '2026-12-15'
url: https://wiki.seeedstudio.com/ja/get_started_with_other_mesh_firmware/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/1-100030144-wio-tracekr-l1-pro-meshcore.jpg" alt="pir" width={800} height="auto" /></p>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Wio-Tracker-L1-Pro-for-Meshcore-p-6717.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
    </a>
</div>

<br></br>

## ファームウェアの書き込み

### 方法1：Web フラッシャーを使用

USB ケーブルでデバイスをコンピューターに接続します。ケーブルがデータ転送に対応していることを確認してください。

:::warning
データ転送中は USB ケーブルを接続したままにしてください。接続を解除すると、デバイスが損傷するおそれがあります。
:::

[Meshcore Web フラッシャー](https://meshcore.io/flasher)にアクセスします。

`Community Firmware` グループで `Seeed Studio Wio Tracker L1 Pro` を選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/L1ProMeshcoreSelection.png" alt="pir" width={800} height="auto" /></p>

`Companion Bluetooth` を選択します。Bluetooth コンパニオンファームウェアを書き込んだデバイスは、アプリに接続できます。別のファームウェアを書き込む場合は、[こちらをクリック](https://docs.meshcore.io/)してチュートリアルを参照してください。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/BluetoothCompanion.png" alt="pir" width={800} height="auto" /></p>

#### フラッシュの消去

`Enter DFU Mode` をクリックし、「L1 Pro」または「TinyUSB serial」という名前のシリアルポートを選択します。次に `Erase Flash` をクリックし、シリアルポートを選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/FlashEraseSe.png" alt="pir" width={800} height="auto" /></p>

`Erase Flash` をクリックしても反応がない場合は、`Enter DFU` をもう一度クリックしてから `Erase Flash` をクリックし、DFU モードに正常に入ったことを確認してください。

「Flashing erase firmware:100%」と表示されれば、デバイスの消去は正常に完了しています。

<p style={{textAlign: 'center'}}><img src=" https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/FlashEraseSuccess.png" alt="pir" width={800} height="auto" /></p>

#### ファームウェアの書き込み

`Enter DFU Mode` をクリックし、「L1 Pro」または「TinyUSB」という名前のシリアルポートを選択します。次に `Flash` をクリックし、シリアルポートを選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/FlashEraseSe.png" alt="pir" width={800} height="auto" /></p>

`Flash` をクリックしても反応がない場合は、`Enter DFU` をもう一度クリックしてから `Flash` をクリックし、DFU モードに正常に入ったことを確認してください。

進行状況バーが完全に埋まると、書き込みは完了です。その後、デバイスは自動的に再起動します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/FlashProgress.png" alt="pir" width={800} height="auto" /></p>

### 方法2：ドラッグ＆ドロップ

USB ケーブルでデバイスをコンピューターに接続します。ケーブルがデータ転送に対応していることを確認してください。

:::warning
データ転送中は USB ケーブルを接続したままにしてください。接続を解除すると、デバイスが損傷するおそれがあります。
:::

[Meshcore Web フラッシャー](https://meshcore.io/flasher)にアクセスします。

`Community Firmware` グループで `Seeed Studio Wio Tracker L1 Pro` を選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/L1ProMeshcoreSelection.png" alt="pir" width={800} height="auto" /></p>

`Companion Bluetooth` を選択します。Bluetooth コンパニオンファームウェアを書き込んだデバイスは、アプリに接続できます。別のファームウェアを書き込む場合は、[こちらをクリック](https://docs.meshcore.io/)してチュートリアルを参照してください。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/BluetoothCompanion.png" alt="pir" width={800} height="auto" /></p>

#### フラッシュの消去

UF2 ファイルをダウンロードします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/EraseUF2.png" alt="pir" width={800} height="auto" /></p>

RST ボタンをダブルクリックして、手動で DFU モードに入ります。10～15 秒後に `TRACKER L1` という名前のディスクが表示されます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/ManualDFU.png" alt="pir" width={800} height="auto" /></p>

ダウンロードした UF2 ファイルを、表示されたディスクにドラッグします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/DragDrop.png" alt="pir" width={800} height="auto" /></p>

ファームウェアの書き込みが正常に完了すると、ディスクは表示されなくなります。この時点ではデバイスにファームウェアがないため、デバイスは自動的には再起動しません（`NOT`）。

#### ファームウェアの書き込み

最新のファームウェアバージョンを選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/VersionSelection.png" alt="pir" width={800} height="auto" /></p>

UF2 ファイルをダウンロードします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/CompanionUF2Download.png" alt="pir" width={800} height="auto" /></p>

RST ボタンをダブルクリックして、手動で DFU モードに入ります。10～15 秒後に `TRACKER L1` という名前のディスクが表示されます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/ManualDFU.png" alt="pir" width={800} height="auto" /></p>

ダウンロードした UF2 ファイルを、表示されたディスクにドラッグします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/L1FlashDragDrop.png" alt="pir" width={800} height="auto" /></p>

ファームウェアの書き込みが正常に完了すると、ディスクは表示されなくなります。この時点ではデバイスにファームウェアがないため、デバイスは自動的には再起動しません。

## 設定

### デバイスの電源を入れる

電源スイッチを上に動かして電源を入れます。

:::tip
ボタンを押してもデバイスが反応しない場合は、まず充電してください。急速充電器は使用しないでください。
:::

### アプリの入手

Google Store または Apple Store からダウンロードします。または、[こちらをクリック](https://meshcore.io/#download)して Meshcore アプリを入手します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/MeshcoreAPP.png" alt="pir" width={300} height="auto" /></p>

### アプリ経由で接続

`Connect` をクリックし、対象のデバイスを選択します。デフォルトのデバイス ID は `Meshcore-MAC Address` です。MAC アドレスはデバイス底面のラベルで確認できます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/DeviceConnectAn.png" alt="pir" width={600} height="auto" /></p>

デバイスの画面に表示された PIN コードを入力し、`Pair` をクリックしてデバイスに接続します。

:::tip
接続に失敗した場合は、スマートフォンの Bluetooth デバイス一覧を開き、デバイスを `forget` または `Unpair` してください。その後、再接続を試みてください。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/Unpair.jpg" alt="pir" width={300} height="auto" /></p>
:::

### Web インターフェース経由で接続（BLE）

1. [MeshCore Web アプリ](https://app.meshcore.nz/)を開き、**Settings** アイコンをクリックします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/meshcorewebblue1.png" alt="pir" width={600} height="auto" /></p>

2. **BLE** タブを選択し、**Scan Now** をクリックします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/meshcorewebblue2.png" alt="pir" width={600} height="auto" /></p>

3. システムの Bluetooth ポップアップでデバイス（例：MeshCore-xxxxxx）を選択し、**Pair** をクリックします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/meshcorewebblue3.png" alt="pir" width={600} height="auto" /></p>

4. 入力を求められたら、デバイスの画面に表示された Bluetooth パスキーを入力し、**OK** をクリックします。このパスキーは `123456` ではありません。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/meshcorewebblue4.png" alt="pir" width={600} height="auto" /></p>

5. ステータスが接続済みに変わり、MeshCore インターフェースにノードが表示されるまで待ちます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/meshcorewebblue5.png" alt="pir" width={600} height="auto" /></p>

### LoRa の設定

メッシュ通信を開始するには、地域を設定する必要があります。この設定によってデバイスが使用する周波数範囲が決まるため、使用する地域に合わせて設定してください。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/SetRegion.png" alt="pir" width={600} height="auto" /></p>

その後、デバイスを再起動してください。再起動しないと設定は反映されません。

**地域一覧**

|**地域コード**|**説明**|**周波数範囲（MHz）**|**デューティサイクル（%）**|**出力制限（dBm）**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|未設定|該当なし|該当なし|該当なし|
|US|米国|902.0 - 928.0|100|30|
|EU_868|欧州連合 868 MHz|869.4 - 869.65|10|27|

デバイスの LoRa 地域を設定したら、必要に応じて[LoRa パラメーター](https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md#5-general)を設定できます。

### GPS の設定

GPS を使用する場合は、有効に設定してください。

アプリの `Position Settings` で GPS を有効にできます。または、デバイスの GPS ページを開き、4 方向ジョイスティックを押して GPS のオンとオフを切り替えることもできます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/GPSSetting.png" alt="pir" width={500} height="auto" /></p>

### ブザーの設定

User ボタンを3回押すと、ブザーのオンとオフを切り替えられます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/User.png" alt="pir" width={500} height="auto" /></p>

### センサーの設定

Wio Tracker L1 には MeshCore ファームウェア `1.12` がプリインストールされています。内蔵 Grove コネクタを介した Grove センサーのサポートはファームウェア `1.13` で追加されました。最新リリースは `1.16` です。

:::note
Grove センサーにはファームウェア `1.13` 以降が必要です。デバイスが工場出荷時の `1.12` のままの場合は、[方法1：Web Flasher を使用](#方法1-Web-Flasher-を使用)に従って最新バージョンを選択してください。
:::

`1.13` 以降では、L1 の内蔵 Grove コネクタを介して、温度、湿度、空気質などの環境センサーを、はんだ付けや追加のハードウェアなしで簡単に接続できます。対応する Grove センサーをコネクタに接続すると、自動的に認識されます。

## メッセージの送信

対応デバイスを2台お持ちで、近くに MeshCore ユーザーがあまりいない場合は、両方に BLE Companion ファームウェアを書き込むことで、近くの友人や家族とデバイスを使って通信できます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/Frame.png" alt="pir" width={900} height="auto" /></p>

### アドバタイズ

MeshCore では、名前、位置、公開暗号鍵を手動でブロードキャストできます。これらのデータには、なりすましを防ぐための署名も付けられます。アドバタイズボタンをクリックすると、そのデータが LoRa でブロードキャストされます。MeshCore ではこれをアドバタイズと呼びます。アドバタイズには「ゼロホップ」と「フラッド」の2つの方法があります。

- **ゼロホップ**では、アドバタイズが受信可能なすべての相手にブロードキャストされ、それ以上は中継されません。
- **フラッド**では、アドバタイズがブロードキャストされた後、受信したすべてのリピーターによって中継されます。

アプリからアドバタイズを送信できます。また、デバイスのアドバタイズ画面から直接送信することもできます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/Advert.png" alt="pir" width={500} height="auto" /></p>

### 公開メッセージ

LoRa を設定すると、プライマリチャネルでメッセージを送信できます。同じ周波数帯を使用している近くのすべての人が受信できます。

### プライベートメッセージ

2台のデバイスは、互いのアドバタイズを両方が受信した場合にのみ接続を確立します。

## よくある質問

### 読み込み画面から進まない

再起動後にデバイスが `Loading...` 画面のままでアプリに接続できない場合、MeshCore v1.18.0 の既知の問題が原因である可能性があります。連絡先リストが容量を超え、`Overwrite Oldest` が有効になっていると、デバイスが起動しません。この問題は [v1.19.0](https://github.com/meshcore-dev/MeshCore/pull/3782) で修正されています。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/l1_meshcore_stuck_loading.jpg" alt="Wio Tracker L1 Pro stuck on the Loading screen" width={300} height="auto" /></p>

**方法1：ファームウェアを更新する**

USB データケーブルでデバイスをコンピューターに接続し、`RST` ボタンを2回押して DFU モードに入ります。[MeshCore Web Flasher](https://flasher.meshcore.io/) で `Seeed Studio Wio Tracker L1 Pro` を選択し、`Companion Bluetooth` ファームウェアを v1.19.0 以降に更新します。既存のデータを可能な限り保持するため、`Erase Flash` は実行しないでください。

**方法2：消去して再書き込みする**

デバイスが引き続き `Loading...` 画面から進まない場合は、再度 DFU モードに入り、Web Flasher で `Erase Flash` をクリックします。消去が完了したら、再度 DFU モードに入り、`Companion Bluetooth` ファームウェア（v1.19.0 以降）をインストールします。

:::warning
フラッシュを消去すると、デバイスの識別情報、連絡先、設定が削除される場合があります。
:::

それでもデバイスを復旧できない場合は、[テクニカルサポート](#テクニカルサポート-製品に関するディスカッション)にお問い合わせください。

### ファームウェア更新の失敗 / OTA 復旧

ファームウェアの更新後に Wio Tracker L1 が応答しなくなった場合は、次の手順をお試しください。

1. USB データケーブルでデバイスをコンピューターに接続し、Reset ボタンを2回押して[手動で DFU モードに入ります](#DFU-に入れない-手動で-DFU-モードに入る)。
2. UF2 ドライブが表示されたら、[ファームウェアの書き込み](#ファームウェアの書き込み)ガイドに従って、適切なアプリケーションファームウェアを再インストールします。
3. それでもデバイスを復旧できず、DFU シリアルポートが利用可能な場合は、[デバイスの動作不能とブートローダーの復旧](#デバイスの動作不能-ブートローダーのインストール)に従い、その後アプリケーションファームウェアを再インストールします。

デバイスが DFU モードに入れない場合や、コンピューターに認識されない場合は、テクニカルサポートにお問い合わせください。

### デバイスの動作不能とブートローダーの復旧 {#device-bricked--bootloader-installation}

**説明：**

デバイスが応答せず、LED も点灯せず、アプリとペアリングできない状態です。独自のファームウェアを書き込んだ後にデバイスが完全に動作しなくなった場合は、ブートローダーの再インストールもお試しください。

ブートローダーは、`adafruit-nrfutil` を使用して USB シリアルポート（Serial DFU）経由で復元します。

:::danger note
書き込み中はケーブルの接続を安定させ、シリアルポート番号が変わった場合でも**絶対に**取り外さないでください。
:::

**ステップ1：準備**

- Wio Tracker L1 シリーズのデバイス（L1 / L1 Pro）
- 正常に動作することが確認済みの USB データケーブル（充電専用ケーブルは不可）
- Python 3 と pip がインストールされた Windows、macOS、または Linux の PC
- ブートローダーパッケージ：[ここをクリックしてブートローダーをダウンロード](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip) — ZIP は展開しないでください。`adafruit-nrfutil` はそのまま使用します

**ステップ2：adafruit-nrfutil のインストール**

<Tabs>
<TabItem value="windows" label="Windows">

Python 3 と pip が使用可能であることを確認します（pip がない場合は、先に `python -m ensurepip --upgrade` を実行してください）。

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

pip がない場合は、先に `python3 -m ensurepip --upgrade` を実行してください。

</TabItem>

<TabItem value="linux" label="Linux">

pipx を使用して `adafruit-nrfutil` をインストールします。

```
sudo apt install pipx
pipx install adafruit-nrfutil
pipx ensurepath
```

Fedora では、apt の代わりに `sudo dnf install pipx` を使用します。ターミナルを開き直してから確認します。

```
adafruit-nrfutil version
```

</TabItem>
</Tabs>

:::note
バージョンは必ず `adafruit-nrfutil version` で確認してください。`adafruit-nrfutil --version` は使用しないでください。
:::

**ステップ3：シリアルポートの確認**

デバイスのシリアルポートを控えてください。以下の例は PC によって異なります。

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

デバイスは通常 `/dev/ttyACM0` として表示されます。何も表示されない場合は、`ls /dev/ttyUSB*` も試してください。

</TabItem>
</Tabs>

**ステップ4：ブートローダーの書き込み**

ポートをステップ3で確認したものに置き換えてください。

<Tabs>
<TabItem value="windows" label="Windows">

```
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p COM43 -b 115200 --singlebank --touch 1200
```

ZIP がターミナルの現在のフォルダーにない場合は、`--package` にフルパスを指定します。例：`"C:\path\to\wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip"`。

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

**ステップ5：シリアルポートの変更への対応**

`--touch 1200` はデバイスを DFU モードで再起動するため、通常はシリアルポートが変わり、最初のコマンドが次のようなトレースバックを表示して停止する場合があります。

```
Touched serial port COM43
...
FileNotFoundError: could not open port 'COM43'
```

これは失敗ではありません。デバイスはすでに新しいポートで DFU モードに入っています。例えば、テストした Windows PC では `COM43` から `COM45` に変わりました。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/03_dfu_com_port.png" alt="DFU serial port after re-enumeration in Windows Device Manager" width={600} height="auto" /></p>

**USB ケーブルは接続したままにしてください。** 新しいポートを確認し（**Device Manager → Ports (COM & LPT)** を更新するか、`ls /dev/cu.*` / `ls /dev/ttyACM*` を再実行します）、`--touch 1200` を付けずに新しいポートで再度書き込みます。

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

```
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p /dev/ttyACM0 -b 115200 --singlebank
```

</TabItem>
</Tabs>

**ステップ 6：結果を確認する**

出力の末尾に `Device programmed.` と表示されれば、書き込みは成功です：

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/04_flash_success.png" alt="adafruit-nrfutil output ending with Device programmed" width={600} height="auto" /></p>

その後、PC に UF2 ドライブが表示されます（スクリーンショットはテストに使用した Windows PC のものです）。ボリュームラベルはブートローダーのビルドによって異なり、テストしたデバイスでは `XIAO-BOOT` と表示されました。これは成功・失敗の判定基準ではないため、ドライブ名や `INFO_UF2.TXT` で結果を判断しないでください：

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/05_uf2_drive.png" alt="UF2 drive appears after bootloader flashing" width={600} height="auto" /></p>

**ステップ 7：アプリケーションファームウェアを再インストールする**

:::warning
ブートローダーを復元しても、アプリケーションファームウェアは再インストールされません。再度書き込むまで、デバイスには動作するファームウェアがありません。
:::

上記の手順を完了したら、[ファームウェアの書き込み](https://wiki.seeedstudio.com/ja/get_started_with_other_mesh_firmware/#ファームウェアの書き込み)に従って、アプリケーションファームウェアを書き込んでください。

**トラブルシューティング**

- インストール後に `adafruit-nrfutil` が認識されない場合：Python のユーザースクリプトディレクトリを PATH に追加してください（Windows では `Scripts`、macOS ではホームディレクトリ内の `bin`）。Linux では、`pipx ensurepath` の実行後にターミナルを開き直してください。
- ポートが使用中、またはアクセスが拒否される場合：シリアルモニター、ウェブ書き込みツールのタブ、Arduino IDE など、ポートを使用しているものを閉じてください。
- `Touched serial port ...` の後に `FileNotFoundError: could not open port ...` が表示される場合：デバイスは新しいポートで DFU モードに入りました。ステップ 5 に従ってください。
- DFU モードに入れない場合：[DFU に入れない場合と手動で DFU モードに入る方法](https://wiki.seeedstudio.com/ja/get_started_with_other_mesh_firmware/#DFUに入れない場合と手動でDFUモードに入る方法)を参照してください。

**手動での DFU 復旧**

`--touch 1200` でデバイスを DFU モードにできない場合（ファームウェアがまったく応答しない場合など）は、手動で切り替えます。デバイスを接続し、`Reset` を 2 回押して（黄色の LED が点灯したままになります）、ステップ 3 と同様に DFU シリアルポートを確認します。その後、そのポートに対してステップ 5 のコマンドを `--touch 1200` なしで実行します。成功時の表示はステップ 6 と同じです。

### DFU に入れない場合と手動で DFU モードに入る方法

デバイスを PC に接続し、`Reset` ボタンを 2 回押します。黄色の LED が点灯したままになり、PC に DFU シリアルポートが表示されます。

このモードでブートローダーを書き込むには、[デバイスが動作不能になった場合とブートローダーの復旧](https://wiki.seeedstudio.com/ja/get_started_with_other_mesh_firmware/#デバイスが動作不能になった場合とブートローダーのインストール)に従ってください。ただし、デバイスはすでに DFU モードになっているため、`--touch 1200` は省略してください。

### DFU モードを終了する

DFU モードを終了するには、`Reset` ボタンを 1 回押します。

### デバイスの電源が自動的に切れる

#### 症状

- デバイスの電源を入れると、しばらくして自動的に電源が切れるか、再起動します。
- シリアルポートのログがしばらく出力された後、停止します。

 これは、メッセージの送信処理が完了していないときや設定中などに、デバイスを手動で強制的に再起動したり、電源を切ったりしたことが原因である可能性があります。

#### 対処方法

ファームウェアを[フラッシュ消去](https://wiki.seeedstudio.com/ja/get_started_with_other_mesh_firmware/#フラッシュ消去-1)します。

### 工場出荷時設定へのリセット

デフォルト設定に戻すには、工場出荷時設定へのリセットを実行します。リセットには 2 つの方法があります。

- ファームウェアを[フラッシュ消去](https://wiki.seeedstudio.com/ja/get_started_with_other_mesh_firmware/#フラッシュ消去-1)します。

- アプリの `Factory Reset` ボタンをクリックします。デバイスは工場出荷時の設定で自動的に再起動します。
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/FactoryReset.jpg" alt="pir" width={400} height="auto" /></p>

### 信号品質

- **SNR** は通信リンクの品質を示します。正常なデバイスは通常、-7 dB を超える値で動作します。SNR が -10 dB 未満の場合は、性能が低いことを示します。

- **RSSI** はデバイスとその周囲の環境の両方によって決まります。正常なデバイスは通常、-110 dBm を超える値で動作します。RSSI が -115 dBm 未満の場合は、性能が低いと見なされます。

    最良の信号状態を得るには、干渉が少なく、障害物のない開けた場所でデバイスを使用してください。

### ノードがメッセージを受信できないのはなぜですか？

別のノードのアドバタイズは定期的に受信できるのに、相手が自分のアドバタイズをほとんど受信できない場合、**非対称リンク**の可能性があります。送信電力の差や、一方の受信機付近の干渉により、一方向の信頼性が低下することがあります。アドバタイズが 1 回届かなかっただけでは、ハードウェアの故障を示すものではありません。

1. 両方の無線機で、周波数、帯域幅、拡散率、符号化率を一致させます。
2. 開けた場所で近距離から、**ゼロホップアドバタイズ**を交互に送信します。両端で新しいアドバタイズが届いたか確認します。フラッドアドバタイズはリピーター経由で届くことがあるため、直接リンクの確認には使えません。
3. 元の距離で繰り返します。一方の無線機だけがアドバタイズを受信できない場合は、アンテナを高くするか、その無線機を干渉源から離して再試行してください。
4. プライベートメッセージを試す前に、両方の無線機が互いのアドバタイズを受信したことを確認します。**Ping** が利用できる場合、応答があれば往復通信を確認できます。

### 対応アンテナ

L1 Pro の交換用アンテナが必要な場合は、[こちら](https://www.seeedstudio.com/LoRa-Antenna-Kit-for-reTerminal-DM-p-5714.html)から入手できます。

## リソース

- [ブートローダー（シリアル DFU パッケージ）](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip)
- [(V1) 3D プリント用参考ファイル](https://www.printables.com/model/1355571-wio-tracker-l1-pro-for-meshtastic-enclosure-casing)
- [(V2 新型 4 方向ジョイスティック) 3D プリント用参考ファイル](https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1pro%203D%20Enclosure.zip)
- [L1 エンクロージャー設計チャレンジ](https://www.hackster.io/contests/SeeedMeshtasticDeviceDesign2025/hardware_applications#challengeNav)
- [外形ファイル](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Wio%20Tracker%20L1%20outline.dxf)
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