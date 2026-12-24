---
description: MeshCore 向け SenseCAP Card Tracker T1000-E の入門ガイド。デバイスの取り付け、ファームウェアの書き込み、デバイスの接続について説明します。
title: MeshCore 入門
keywords:
  - トラッカー
image: https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/DeviceSelection.webp
slug: /sensecap_t1000_e_meshcore
sku: 114993369
sidebar_position: 3
last_update:
  date: 12/15/2026
  author: Advent Jiang
createdAt: '2026-02-28'
updatedAt: '2026-12-15'
url: https://wiki.seeedstudio.com/ja/sensecap_t1000_e_meshcore/
---

## ファームウェアの書き込み

### 方法1：ウェブフラッシャーを使用

USB ケーブルでデバイスをコンピューターに接続します。

:::warning
データ転送中は USB ケーブルを接続したままにしてください。接続を解除すると、デバイスが損傷するおそれがあります。
:::

[MeshCore ウェブフラッシャー](https://meshcore.io/flasher)にアクセスします。

`Community Firmware` グループで `Seeed Studio SenseCAP T1000-E` を選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/DeviceSelection.png" alt="pir" width={800} height="auto" /></p>

`Companion Bluetooth` を選択します。Bluetooth コンパニオンファームウェアを書き込んだデバイスは、アプリに接続できます。別のファームウェアを書き込む場合は、[こちら](https://docs.meshcore.io/)をクリックしてチュートリアルを参照してください。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/BluetoothCompanion.png" alt="pir" width={800} height="auto" /></p>

#### フラッシュの消去

`Enter DFU Mode` をクリックし、「nRF xxx」または「TinyUSB」という名前のシリアルポートを選択します。次に `Erase Flash` をクリックし、シリアルポートを選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/SerialSelection.png" alt="pir" width={800} height="auto" /></p>

`Erase Flash` をクリックしても反応がない場合は、再度 `Enter DFU` をクリックしてから `Erase Flash` をクリックし、DFU モードに正常に入ったことを確認してください。

「Flashing erase firmware:100%」と表示されたら、デバイスの消去は正常に完了しています。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/FlashEraseSuccess.png" alt="pir" width={800} height="auto" /></p>

#### ファームウェアの書き込み

`Enter DFU Mode` をクリックし、「nRF xxx」または「TinyUSB」という名前のシリアルポートを選択します。次に `Flash` をクリックし、シリアルポートを選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/SerialSelection.png" alt="pir" width={800} height="auto" /></p>

`Flash` をクリックしても反応がない場合は、再度 `Enter DFU` をクリックしてから `Flash` をクリックし、DFU モードに正常に入ったことを確認してください。

進行状況バーがいっぱいになると、書き込みは完了です。その後、デバイスは自動的に再起動します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/FlashProgress.png" alt="pir" width={800} height="auto" /></p>

### 方法2：ドラッグ＆ドロップ

USB ケーブルでデバイスをコンピューターに接続します。

:::warning
データ転送中は USB ケーブルを接続したままにしてください。接続を解除すると、デバイスが損傷するおそれがあります。
:::

[MeshCore ウェブフラッシャー](https://meshcore.io/flasher)にアクセスします。

`Community Firmware` グループで `Seeed Studio SenseCAP T1000-E` を選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/DeviceSelection.png" alt="pir" width={800} height="auto" /></p>

`Companion Bluetooth` を選択します。Bluetooth コンパニオンファームウェアを書き込んだデバイスは、アプリに接続できます。別のファームウェアを書き込む場合は、[こちら](https://docs.meshcore.io/)をクリックしてチュートリアルを参照してください。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/BluetoothCompanion.png" alt="pir" width={800} height="auto" /></p>

#### フラッシュの消去

UF2 ファイルをダウンロードします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/EraseUF2.png" alt="pir" width={800} height="auto" /></p>

手動で DFU モードに入ります。デバイスのボタンを押し続けながら、充電ケーブルを**素早く**2回接続すると、緑色の LED が点灯します。

:::warning
DFU モードに正常に入るには、この操作を素早く行う必要があります。複数回試す必要がある場合があります。
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/dfu-mode2.gif" alt="pir" width={600} height="auto" /></p>

10～15秒後に `T1000-E` という名前のディスクが表示されます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/T1000-EDriver.png" alt="pir" width={800} height="auto" /></p>

ダウンロードした UF2 ファイルを、表示されたディスクにドラッグします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/EraseDrag.png" alt="pir" width={800} height="auto" /></p>

ファームウェアの書き込みが正常に完了すると、ディスクは表示されなくなります。この時点ではデバイスにファームウェアがないため、デバイスは自動的に再起動`NOT`しません。

#### ファームウェアの書き込み

最新のファームウェアバージョンを選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/VersionSelection.png" alt="pir" width={800} height="auto" /></p>

UF2 ファイルをダウンロードします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/FirmwareUF2.png" alt="pir" width={800} height="auto" /></p>

手動で DFU モードに入ります。デバイスのボタンを押し続けながら、充電ケーブルを**素早く**2回接続すると、緑色の LED が点灯します。

:::warning
DFU モードに正常に入るには、この操作を素早く行う必要があります。複数回試す必要がある場合があります。
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/dfu-mode2.gif" alt="pir" width={600} height="auto" /></p>

10～15秒後に `T1000-E` という名前のディスクが表示されます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/T1000-EDriver.png" alt="pir" width={800} height="auto" /></p>

ダウンロードした UF2 ファイルを、表示されたディスクにドラッグします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/FirmwareDr.png" alt="pir" width={800} height="auto" /></p>

ファームウェアの書き込みが正常に完了すると、ディスクは表示されなくなります。デバイスは自動的に再起動します。

## 設定

### デバイスの電源を入れる

ボタンを押して電源を入れます。LED が点灯し、上昇音が鳴ります。

### デバイスの電源を切る

ボタンを3秒間押して電源を切ります。LED が消灯し、下降音が鳴ります。

:::tip
ボタンを押してもデバイスが反応しない場合は、まず充電してください。急速充電器は使用しないでください。
:::

### アプリの入手

Google Store または Apple Store からダウンロードします。または、[こちら](https://meshcore.io/#download)をクリックして MeshCore アプリを入手します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/MeshcoreAPP.png" alt="pir" width={300} height="auto" /></p>

### アプリ経由で接続

`Connect` をクリックし、対象のデバイスを選択します。デフォルトのデバイス ID は `Meshcore-MAC Address` です。MAC アドレスはデバイスの背面で確認できます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/DeviceConnectAn.png" alt="pir" width={600} height="auto" /></p>

デフォルトの PIN コード `123456` を入力し、`Pair` をクリックしてデバイスを接続します。

:::tip
接続に失敗した場合は、スマートフォンの Bluetooth リストを開き、デバイスを `forget` または `Unpair` してください。その後、再接続を試してください。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/Unpair.jpg" alt="pir" width={300} height="auto" /></p>
:::

### ウェブインターフェース経由で接続（BLE）

1. [MeshCore ウェブアプリ](https://app.meshcore.nz/)を開き、**Settings** アイコンをクリックします。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue1.png" alt="pir" width={600} height="auto" /></p>

2. **BLE** タブを選択し、**Scan Now** をクリックします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue2.png" alt="pir" width={600} height="auto" /></p>

3. システムの Bluetooth ポップアップでデバイス（例：Meshcore-xxxxxx）を選択し、**Pair** をクリックします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue3.png" alt="pir" width={600} height="auto" /></p>

4. 入力を求められたら、デフォルトの Bluetooth パスキー `123456` を入力し、**OK** をクリックします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue4.png" alt="pir" width={600} height="auto" /></p>

5. ステータスが接続済みに変わり、MeshCore インターフェースにノードが表示されるまで待ちます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue5.png" alt="pir" width={600} height="auto" /></p>

### LoRa の設定

メッシュ経由で通信を開始するには、地域を設定する必要があります。この設定はデバイスが使用する周波数帯域を制御するため、所在地に応じて設定してください。


<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/SetRegion.png" alt="pir" width={600} height="auto" /></p>

その後、デバイスを再起動してください。再起動しないと設定は反映されません。

**地域リスト**

|**地域コード**|**説明**|**周波数範囲（MHz）**|**デューティサイクル（%）**|**出力制限（dBm）**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|未設定|該当なし|該当なし|該当なし|
|US|米国|902.0 - 928.0|100|30|
|EU_868|欧州連合 868 MHz|869.4 - 869.65|10|27|

デバイスで LoRa の地域を設定したら、必要に応じて[LoRa パラメーター](https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md#5-general)の設定に進むことができます。

### GPS の設定

GPS を使用する場合は、有効に設定してください。

アプリの `Position Settings` で GPS を有効にできます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/GPSConfig.png" alt="pir" width={300} height="auto" /></p>

### ボタン

|ボタン操作|説明|
|--|--|
|3秒間押す|電源のオン／オフ|
|2回押す|アドバタイズをブロードキャスト|
|3回押す|ブザーの切り替え|
|4回押す|GPS の切り替え|

## メッセージの送信

対応デバイスを2台お持ちで、近くにMeshCoreユーザーがあまりいない場合は、両方にBLE Companionファームウェアを書き込むことで、近くの友人や家族とデバイスを使って通信できます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/MeshcoreFramework.png" alt="pir" width={900} height="auto" /></p>

### アドバタイズ

MeshCoreでは、名前、位置、公開暗号鍵を手動でブロードキャストできます。このデータには、なりすましを防ぐための署名も付けられます。アドバタイズボタンをクリックすると、そのデータがLoRa経由でブロードキャストされます。MeshCoreではこれをアドバタイズと呼びます。アドバタイズには「ゼロホップ」と「フラッド」の2つの方法があります。

- **ゼロホップ**では、アドバタイズが受信可能なすべての相手にブロードキャストされ、それで終了します。
- **フラッド**では、ブロードキャストされたアドバタイズが、それを受信したすべてのリピーターによって中継されます。

アプリからアドバタイズを送信できます。また、デバイスのアドバタイズページから直接送信することもできます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/Advert.png" alt="pir" width={300} height="auto" /></p>

### 公開メッセージ

LoRaを設定すると、プライマリチャネルでメッセージを送信できます。同じ周波数帯を使用している近くのすべての人が受信できます。


### プライベートメッセージ

2台のデバイスは、互いのアドバタイズを両方が受信した場合にのみ接続を確立します。

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## よくある質問

### デバイスを再起動する方法

 ボタンを長押ししたまま、充電ケーブルを接続します。

### 相手のアドバタイズは受信できるのに、相手が自分のアドバタイズを受信できないのはなぜですか？

別のノードのアドバタイズは定期的に受信できるのに、相手が自分のアドバタイズをほとんど受信できない場合、**非対称リンク**の可能性があります。送信電力の差や、一方の受信機付近の干渉により、一方向の信頼性が低下することがあります。アドバタイズが 1 回届かなかっただけでは、ハードウェアの故障を示すものではありません。

1. 両方の無線機で、周波数、帯域幅、拡散率、符号化率を一致させます。
2. 開けた場所で近距離から、**ゼロホップアドバタイズ**を交互に送信します。両端で新しいアドバタイズが届いたか確認します。フラッドアドバタイズはリピーター経由で届くことがあるため、直接リンクの確認には使えません。
3. 元の距離で繰り返します。一方の無線機だけがアドバタイズを受信できない場合は、アンテナを高くするか、その無線機を干渉源から離して再試行してください。

## トラブルシューティング

### ファームウェア更新の失敗 / OTAリカバリー

ファームウェアの更新後にSenseCAP Card Tracker T1000-Eが応答しなくなり、緑色のLEDが点灯したままの場合、デバイスはDFUモードで停止しています。以下をお試しください。

1. 強制的に再起動してDFUモードを終了します。ボタンを長押ししたまま、充電ケーブルを接続します。
2. 再起動後、デバイスが正常に起動するか確認します。起動しない場合は、手動でDFUモードに入ります。デバイスのボタンを長押ししたまま、充電ケーブルを**素早く**2回接続します。数回試す必要がある場合があります。`T1000-E`という名前のディスクが表示されたら、[ファームウェアの書き込み](#ファームウェアの書き込み)ガイドに従って、適切なアプリケーションファームウェアを再インストールします。
3. それでもデバイスを復旧できず、DFUシリアルポートが利用可能な場合は、[デバイスが起動不能になった場合](#デバイスが起動不能になった場合)に従ってブートローダーを再書き込みし、アプリケーションファームウェアを再インストールします。

デバイスがDFUモードに入らない場合や、コンピューターに認識されない場合は、テクニカルサポートにお問い合わせください。

### デバイスの電源が入らない

- デバイスを1～2時間充電します

- 充電ケーブルを交換します

 - それでも解決しない場合は、デバイスのボタンを長押ししたまま充電ケーブルを接続し、PCにディスクが表示されるか確認します。表示された場合は、[こちらをクリック](https://wiki.seeedstudio.com/ja/sensecap_t1000_e_meshcore/#ブートローダーを書き込む)してブートローダーを再インストールします。

### デバイスが起動ループから抜け出せない

**症状：**

デバイスが繰り返し再起動し、シリアルポートの接続と切断が繰り返されます。

**解決方法：**

- ステップ1：手動でDFUモードに入ります。デバイスのボタンを長押ししたまま、充電ケーブルを**素早く**2回接続すると、緑色のLEDが点灯したままになります。

:::note
DFUモードに正常に入るには、この操作を素早く行う必要があります。複数回試す必要がある場合があります。
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/dfu-mode2.gif" alt="pir" width={600} height="auto" /></p>

- ステップ2：フラッシュを消去します

- ステップ3：ファームウェアを書き込みます

### デバイスが起動不能になった場合

#### 症状

デバイスが応答せず、LEDも点灯せず、アプリとペアリングできません。

再起動後にデバイスが応答しなくなり、LEDが点灯せず、コンピューターでシリアルポートが検出されない場合は、MeshCore v1.18.0の既知の問題が原因である可能性があります。連絡先リストが容量を超え、`Overwrite Oldest`が有効になっていると、デバイスが起動しなくなります。この問題は[v1.19.0](https://github.com/meshcore-dev/MeshCore/pull/3782)で修正されています。デバイスを復旧するには、まず手動でDFUモードに入ります。ボタンを長押ししたまま充電ケーブルを素早く2回接続し、緑色のLEDが点灯したままになるまでボタンを押し続けます。

**方法1：ファームウェアを更新する**

[MeshCore Web Flasher](https://flasher.meshcore.io/)で`Seeed Studio SenseCAP T1000-E`を選択し、`Companion Bluetooth`ファームウェアをv1.19.0以降に更新します。既存のデータを可能な限り保持するため、`Erase Flash`は実行しないでください。

**方法2：消去して再書き込みする**

それでもデバイスが起動しない場合は、再度手動でDFUモードに入り、Web Flasherで`Erase Flash`をクリックします。消去が完了したら、再びDFUモードに入り、`Companion Bluetooth`ファームウェア（v1.19.0以降）をインストールします。

:::warning
フラッシュを消去すると、デバイスの識別情報、連絡先、設定が削除される場合があります。
:::

それでもデバイスを復旧できない場合や、別の原因で問題が発生した場合は、以下の説明に従ってブートローダーを再書き込みしてください。

**1) デバイスがまだDFUモードに入れる場合は、ブートローダーの書き込みを試してください**。

#### ブートローダーを書き込む

- [ブートローダーのダウンロード](https://files.seeedstudio.com/wiki/SenseCAP/lorahub/t1000_e_bootloader-0.9.1-5-g488711a_s140_7.3.0.zip)

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/flash%20bootloader.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

:::danger note
ブートローダーを書き込む際は、ケーブルが安定して接続されていることを確認し、書き込み中は**絶対に**取り外さないでください。
:::

**ステップ1：Adafruit-nrfutilのインストール**

Windowsユーザーは、「Win」キーと「r」キーを押し、表示されたウィンドウに「cmd」と入力して「Enter」を押します。これでコマンドラインを開くことができます。 

Macユーザーは、「Command」キーと「Space」キーを押してSpotlightを開きます。次に「termial」と入力し、「Return」を押します。これでコマンドラインを開くことができます。 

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

「Python xxx」と「pip xxx」が表示されるはずです。表示されない場合は、Pythonのインストールを再度お試しください。

<Tabs>
<TabItem value="pypi" label="PyPIからインストール">

こちらが推奨される方法です。

<Tabs>
<TabItem value="windows" label="Windows">

```
python -m pip install --user adafruit-nrfutil
adafruit-nrfutil version
```

`adafruit-nrfutil`が認識されない場合は、インストールパスを確認します。

```
python -m pip show adafruit-nrfutil
```

これがインストール先です。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/location.png" alt="pir" width={600} height="auto" /></p>

パスを手動で追加する必要がある場合があります。前のステップで表示されたインストール先をコピーし、以下のように追加します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/AddPath.png" alt="pir" width={1000} height="auto" /></p>

</TabItem>

<TabItem value="macos" label="macOS">

```
python3 -m pip install --user adafruit-nrfutil
adafruit-nrfutil version
```

`adafruit-nrfutil`が認識されない場合は、Pythonのユーザースクリプトディレクトリ（ホームディレクトリ内の`bin`）をPATHに追加します。

</TabItem>

<TabItem value="linux" label="Linux">

pipxを使って`adafruit-nrfutil`をインストールします。

```
sudo apt install pipx
pipx install adafruit-nrfutil
pipx ensurepath
```

Fedoraでは、aptの代わりに`sudo dnf install pipx`を使用します。ターミナルを開き直し、確認します。

```
adafruit-nrfutil version
```

</TabItem>
</Tabs>

</TabItem>

<TabItem value="sou" label="ソースからインストール">

PyPIを使ったインストールに問題がある場合や、ツールを変更したい場合は、この方法を使用します。まず、このリポジトリをクローンし、そのフォルダーに移動します。

```
git clone https://github.com/adafruit/Adafruit_nRF52_nrfutil.git
cd Adafruit_nRF52_nrfutil
```

注：以下のコマンドでは`python3`を使用していますが、Windows版のPython 3.xでは引き続きpython.exeという名前が使用されるため、Windowsでは`python`に変更する必要がある場合があります。

ホームディレクトリのユーザー領域にインストールするには、次のようにします。

```
pip3 install -r requirements.txt
python3 setup.py install
```

`pip3 install`の実行時に権限エラーが発生する場合は、`pip3`が古いか、システムディレクトリにインストールするよう設定されています。その場合は、`--user`フラグを使用します。

```
pip3 install --user -r requirements.txt
python3 setup.py install
```

システムディレクトリにインストールする場合は、次のようにします（通常は推奨されません）。

```
sudo pip3 install -r requirements.txt
sudo python3 setup.py install
```

ユーティリティの自己完結型実行バイナリを生成するには（WindowsおよびmacOS）、次のコマンドを実行します。

```
pip3 install pyinstaller
cd Adafruit_nRF52_nrfutil
pip3 install -r requirements.txt
cd Adafruit_nRF52_nrfutil\nordicsemi
pyinstaller __main__.py --onefile --clean --name adafruit-nrfutil
```

.exeファイルは`Adafruit_nRF52_nrfutil\nordicsemi\dist\adafruit-nrfutil`にあります（Windowsでは拡張子が`.exe`になります）。
必要に応じて、%PATH%内のディレクトリなど、別の場所にコピーまたは移動してください。

</TabItem>
</Tabs>

**ステップ2：ポート番号を確認する**

デバイスをPCに接続し、ポート番号を確認します。

Windowsユーザーの場合の例：
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Port.png" alt="pir" width={400} height="auto" /></p>

Macユーザーの場合の例：
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/usb-port.png" alt="pir" width={600} height="auto" /></p>

**ステップ3：ブートローダーを書き込む**

ターミナルまたはコマンドプロンプトで、ダウンロードしたブートローダーのzipパッケージがあるディレクトリに移動し、デバイスに対応する正しいポートに置き換えて、次のコマンドを実行します。

- **Windowsの場合**：

```
adafruit-nrfutil --verbose dfu serial --package t1000_e_bootloader-0.9.1-5-g488711a_s140_7.3.0.zip -p COMxx -b 115200 --singlebank --touch 1200
```
COMXX をお使いの COM ポート番号に変更してください。例えば、デバイスが COM6 に接続されている場合は、コマンドを次のように変更します：

`adafruit-nrfutil --verbose dfu serial --package t1000_e_bootloader-0.9.1-5-g488711a_s140_7.3.0.zip -p **COM6** -b 115200 --singlebank --touch 1200`

 このコマンドを入力すると、ポート番号が変わるデバイスもあります。インストールに失敗した場合は、ポート番号をもう一度確認してください。

- **その他の場合**：

```
adafruit-nrfutil --verbose dfu serial --package t1000_e_bootloader-0.9.1-5-g488711a_s140_7.3.0.zip -p /dev/cu.usbmodemXXXX -b 115200 --singlebank --touch 1200
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/flash-success.png" alt="pir" width={800} height="auto" /></p>

上記の手順が完了したら、[こちらをクリック](https://wiki.seeedstudio.com/ja/sensecap_t1000_e_meshcore/#ファームウェアの書き込み)してアプリケーションファームウェアを書き込んでください。

**2) デバイスが DFU モードに入れないが、シリアルポートは検出される場合**。

- シリアルポートツールを開きます。

- ボーレートを `1200` に設定します。

- デバイスを接続します。
   接続すると、ランプが短く点滅します。ランプが点灯したままになるまで繰り返してください。点灯したままになれば、デバイスは DFU モードに戻れます。その後、[ブートローダー](https://wiki.seeedstudio.com/ja/sensecap_t1000_e_meshcore/#ブートローダーを書き込む) -> [フラッシュの消去](https://wiki.seeedstudio.com/ja/sensecap_t1000_e_meshcore/#フラッシュ消去) -> [ファームウェアの書き込み](https://wiki.seeedstudio.com/ja/sensecap_t1000_e_meshcore/#ファームウェアを書き込む)の順に実行します。

**3) デバイスが DFU モードに入れず、シリアルポートも表示されない場合**

- デバイスのボタンを長押ししながら、充電ケーブルを接続します。PC にディスクが表示されたら、シリアルポートが表示される場合があります。

- それでも解決しない場合は、充電ケーブルを外し、バッテリーが完全に放電するまで数日間デバイスを放置してください。その後、充電ケーブルを接続し、再度ペアリングを試してください。

**4) 上記のいずれの手順でも解決しない場合は、テクニカルサポートにお問い合わせください：support@sensecapmx.com**

### ファームウェアの書き込みに失敗した場合

- **シリアルポートでデータを受信できない**

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/no-dfu-device.png" alt="pir" width={500} height="auto" /></p>

 デバイスが DFU モードになっているか確認してください。DFU モードでは緑色のランプが点灯したままになります。

- **シリアルポートを開けない**

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/wrong-port.png" alt="pir" width={500} height="auto" /></p>

 ポートが正しいか確認するか、別のポートを試してください。

 ### デバイスが自動的にオフになる

 #### 症状

 - デバイスの電源を入れると、しばらくして自動的に電源が切れるか、再起動します。 
 - シリアルポートのログがしばらく出力された後、停止します。

 これは、メッセージの送信処理が完了していないときや設定中などに、デバイスを手動で強制的に再起動または電源オフにしたことが原因である可能性があります。

 #### トラブルシューティング

[フラッシュ消去](https://wiki.seeedstudio.com/ja/sensecap_t1000_e_meshcore/#フラッシュ消去)を実行してください。 

 ### 工場出荷時設定へのリセット
デフォルト設定に戻したい場合は、工場出荷時設定へのリセットを実行できます。リセットには 2 つの方法があります。

- デバイスの[フラッシュを消去](https://wiki.seeedstudio.com/ja/sensecap_t1000_e_meshcore/#フラッシュ消去)します。その後、最新のファームウェアを再度書き込みます。

- アプリの `Factory Reset` ボタンをクリックします。デバイスが工場出荷時の設定で自動的に再起動します。 
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/Reset.png" alt="pir" width={400} height="auto" /></p>

### 信号品質

  - **SNR** は通信リンクの品質を示します。正常なデバイスは通常 -7 dB を超える値で動作します。SNR が -10 dB 未満のデバイスは、性能が低いことを示します。

  - **RSSI** はデバイスとその周囲の環境の両方によって決まります。正常なデバイスは通常 -110 dBm を超える値で動作します。RSSI が -115 dBm 未満のデバイスは、性能が低いと見なされます。 

      最良の信号状態を得るために、干渉が少なく、障害物のない開けた場所でデバイスを使用してください。

### ノードがメッセージを受信できないのはなぜですか？

一方向の通信結果だけでは、ハードウェアの故障とは断定できません。以下を確認してください：

- **同じ設定**：両方のデバイスで同じ LoRa 地域と無線設定を使用していることを確認します。
- **双方向**：プライベートメッセージには、各デバイスが相手のアドバタイズを受信する必要があります。各デバイスからアドバタイズを送信してください。
- **Ping**：**Ping** が利用可能な場合、Ping が成功すれば双方向の通信を確認できます。

### ポゴピンの定義

  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/PogoPin4.png" alt="pir" width={900} height="auto" /></p>

## リソース

- [SenseCAP T1000 Tracker データシート](https://files.seeedstudio.com/products/SenseCAP/SenseCAP_Tracker_T1000_Datasheet.pdf)
- [Meshtastic 向け T1000-E の消費電力テストとバッテリー寿命の計算](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/T1000-E%20for%20Meshtastic%20Consumption%20Test%20and%20Battery%20Life%20Calculation.xlsx)
- [UN38.3](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/UN38.3.zip)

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