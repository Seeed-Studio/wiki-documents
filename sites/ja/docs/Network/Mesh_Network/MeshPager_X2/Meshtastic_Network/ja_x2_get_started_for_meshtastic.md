---
description: 物理ボタン、MUI と Base UI、Bluetooth ペアリング、メッセージング、GNSS、microSD マップを使用して SenseCAP MeshPager X2 シリーズを使い始めます。
title: Meshtastic を使い始める
keywords:
  - MeshPager X2 シリーズ
  - Meshtastic
slug: /x2_get_started_for_meshtastic
sidebar_position: 1
last_update:
  date: 11/26/2026
  author: Advent Jiang
createdAt: '2026-08-28'
updatedAt: '2026-12-07'
url: https://wiki.seeedstudio.com/ja/x2_get_started_for_meshtastic/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

SenseCAP MeshPager X2 シリーズでは、物理ボタンを使って、グラフィカルなページとマップを備えた **MUI** と、情報画面とメニューを備えた **Base UI** の2つの Meshtastic インターフェースを操作します。

仕様、コネクタ、ピン割り当てについては、[SenseCAP MeshPager X2 シリーズの紹介](/ja/meshpager_x2_intro/)を参照してください。

:::caution 電源を入れる前に
使用する周波数帯に適合した LoRa アンテナを接続してください。**4.4 V 充電**に対応した指定の X2 バッテリーを使用してください。最大充電電圧が 4.2 V のセルは使用できません。
:::

## ファームウェアの書き込み

ファームウェアがすでにインストールされている場合は、[使い始める](/ja/x2_get_started_for_meshtastic/#使い始める)に進んでください。X2 のシリアルポートが表示されない場合や、書き込みツールが接続できない場合は、[手動でダウンロードモードに入ってください](/ja/x2_get_started_for_meshtastic/#手動でダウンロードモードに入る)。

1. USB データケーブルで X2 をコンピューターに接続します。デスクトップ版の Chrome または Edge で [Meshtastic Web Flasher](https://flasher.meshtastic.org/) を開きます。
2. **Select Target Device** をクリックし、`MeshPager` を検索して、**Supported Devices** の下にある **Seeed MeshPager X2** を選択します。

   <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/X2_flasher1.png" alt="Supported Devices list with the Seeed MeshPager X2 card outlined in red" width={2578} height={1552} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

3. **Firmware** で、X2 に対応するリリースを選択します。**Flash** をクリックし、リリースノートを確認して、表示された場合は **Continue** をクリックします。スクリーンショットには例としてナイトリービルドが表示されています。

   <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/X2_flasher2.png" alt="Web Flasher with Seeed MeshPager X2 selected and the firmware version selector visible" width={3488} height={1614} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

4. 通常のファームウェア更新では、**Full Erase and Install** のチェックを外したまま **Update** をクリックします。完全消去を行うと、設定とチャンネルが削除されます。クリーンインストールが必要な場合は、先にバックアップしてください。

   <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/meshpager-x2-web-flasher-update.png" alt="MeshPager X2 flash dialog with Full Erase and Install unchecked and the Update button below it" width={1036} height={883} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

5. ブラウザーのポート選択画面で、X2 の接続時に表示されたポートを選択し、**Connect** をクリックします。以下の macOS の例では、**USB JTAG/serial debug unit** と表示されています。

   <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/X2_flasher3.png" alt="Browser serial port chooser with the USB JTAG/serial debug unit outlined in red" width={3520} height={1624} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

6. 書き込みツールに完了が表示されるまでケーブルを接続したままにし、Meshtastic が起動するまで待ちます。スクリーンショットには、完全消去とインストール中のファイルシステムの書き込みが表示されています。

   <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/X2_flasher4.png" alt="Web Flasher showing the filesystem write at 100% during a full erase and install" width={3614} height={1788} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

ダウンロードしたリリースについては、[Espressif のブラウザーツールで X2 イメージを書き込む](/ja/x2_get_started_for_meshtastic/#esptool-js-でリリースを書き込む)ことができます。コマンドラインでの手順については、[esptool を使用した手動ファームウェアインストール](/ja/x2_get_started_for_meshtastic/#手動ファームウェアインストール)を参照してください。

:::caution X2 用ファームウェアのみを使用
**Seeed MeshPager X2**（`seeed_meshpager_x2`）用のファームウェアを使用し、イメージに付属する手順に従ってください。完全消去は必要な場合にのみ有効にし、先に設定をバックアップしてください。
:::

### 手動でダウンロードモードに入る

1. USB を接続していない状態で、**電源**ボタン（X2 の右側）と**戻る**ボタン（方向パッドの右側）を同時に押し続けます。
2. 両方のボタンを押したまま、USB-C データケーブルで X2 をコンピューターに接続します。
3. 両方のボタンを**さらに1秒間**押し続けます。
4. 両方のボタンを離します。ケーブルは接続したままにします。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/meshpager-x2-download-mode.webp" alt="Holding the side Power button and front Return button while connecting USB-C, then releasing both buttons after one second" width={800} height={520} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

書き込みツールのポート一覧を再度開き、X2 のシリアルポートを選択します。ポート名が変わっている場合があります。

## 使い始める

### 電源を入れて操作する

1. バッテリーを充電するため、安定化された **5 V USB 電源**を USB-C ポートに接続します。
2. **電源**キーを使って X2 を起動します。充電専用画面を終了するには、電源キーをいったん離してから、約**5秒間**押し続けます。
3. Base UI または MUI が読み込まれるまで待ちます。

USB を接続した状態でシャットダウンすると、X2 が充電専用画面に戻る場合があります。

#### 強制再起動

X2 を強制的に再起動するには、**電源キーを押すと同時に、給電されている USB-C（Type-C）ケーブルを接続します**。

### ボタン操作

| キー | Base UI | MUI |
| --- | --- | --- |
| 上 / 下 | メニュー項目、ノード、メッセージスレッドを閲覧します。ホーム画面からメッセージ作成画面を開きます。 | ナビゲーションアイコンや操作項目を選択状態にします。 |
| 左 / 右 | 情報画面を切り替えるか、キーボードのキー間を移動します。 | 右キーで選択中のページを開きます。ページ内では、タブの切り替え、スライダーの調整、キーボードのキー間の移動を行います。 |
| 決定（左のオレンジ色のキー） | 画面のメニューを開くか、項目を選択します。 | 選択中の項目を実行します。 |
| 決定を長押し | 対応している場合、選択中の操作項目の長押し操作を実行します。 | 対応している場合、選択中の操作項目の長押し操作を実行します。 |
| 戻る | 入力をキャンセルするか、メニューを閉じます。 | キーボード、リスト、ダイアログを閉じるか、1つ前の階層に戻ります。 |
| 電源 | 短押し：画面の消灯 / 復帰。約4秒間長押し：シャットダウン。 | 短押し：画面の消灯 / 復帰。約4秒間長押し：シャットダウン。 |

このガイドで**選択**とは、方向キーで項目を選択状態にして**決定**を押すことを意味します。**決定**は画面下の左側にある、横線が付いたオレンジ色のキーです。**左 / 右**は方向パッドのキーを指します。

### UI の切り替え

以下から切り替え方向を選んでください。再書き込みは不要です。

<div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', margin: '1.5rem 0'}}>
  <figure style={{textAlign: 'center', margin: 0, width: '280px', maxWidth: '100%'}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-142916.png" alt="Close-up of MeshPager X2 Base UI showing battery, node, satellite, and channel-utilization information" width={1276} height={1010} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>Base UI</strong> — 情報画面とメニュー。</figcaption>
  </figure>
  <figure style={{textAlign: 'center', margin: 0, width: '280px', maxWidth: '100%'}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-142835.png" alt="Close-up of MeshPager X2 MUI showing the Home page and navigation icons along the left edge" width={1546} height={1172} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>MUI</strong> — グラフィカルなページとマップ。</figcaption>
  </figure>
</div>

<Tabs groupId="x2-ui-switch">
<TabItem value="base-to-mui" label="Base UI から MUI へ">

1. 左 / 右キーで **System** に移動し、決定を押します。
2. **Reboot/Shutdown → Switch to MUI → Yes** を選択します。
3. X2 が再起動して MUI が表示されるまで待ちます。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <video controls playsInline muted preload="none" poster="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-to-mui-poster.jpg" width={360} height={640} style={{maxWidth: '100%', height: 'auto'}} aria-label="MeshPager X2 demonstration: select Switch to MUI in Base UI and confirm the restart">
    <source src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-to-mui.mp4" type="video/mp4" />
    <a href="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-to-mui.mp4">Base UI から MUI への切り替えデモをダウンロードします。</a>
  </video>
  <figcaption>Base UI から MUI への切り替え。動画は再起動中に終了します。</figcaption>
</figure>

</TabItem>
<TabItem value="mui-to-base" label="MUI から Base UI へ">

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem', margin: '1.5rem 0'}}>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-bluetooth-menu-portrait.jpg" alt="X2 MUI Settings and Tools screen with red outlines around the Settings icon and Reboot / Shutdown menu entry" width={900} height={1100} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>1. メニューを開きます。</strong> ナビゲーションバーで Settings を選択状態にし、右キーを押して開きます。Reboot / Shutdown を選択し、決定を押します。</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-bluetooth-select-portrait.jpg" alt="X2 reboot menu with red outlines around the Bluetooth icon and left orange Confirm key used to switch to Base UI" width={900} height={1100} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>2. 決定を長押しして UI を切り替えます。</strong> 左 / 右キーで Bluetooth アイコンを選択状態にします。<strong>Reboot into BaseUI?</strong> ダイアログが表示されるまで<strong>決定（左のオレンジ色のキー）を長押し</strong>し、キーを離します。</figcaption>
  </figure>
</div>

**3. 再起動を確定します。** **OK** を選択し、X2 が再起動して Base UI が表示されるまで待ちます。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <video controls playsInline muted preload="none" poster="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-to-base-poster.jpg" width={360} height={640} style={{maxWidth: '100%', height: 'auto'}} aria-label="MeshPager X2 demonstration: hold Confirm on the MUI Bluetooth icon and confirm the switch to Base UI">
    <source src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-to-base.mp4" type="video/mp4" />
    <a href="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-to-base.mp4">MUI から Base UI への切り替えデモをダウンロードします。</a>
  </video>
  <figcaption>MUI から Base UI への切り替え。動画は再起動中に終了します。</figcaption>
</figure>

</TabItem>
</Tabs>

### スマートフォンへの接続

**ステップ 1. X2 で Bluetooth を有効にします。**

<Tabs groupId="x2-ui-mode">
<TabItem value="base" label="Base UI">

MUI から切り替えると Bluetooth が有効になります。手動で有効にするには、**System** を開き、Confirm を押して **Bluetooth Toggle** を選択します。再起動を求められた場合は再起動してください。Wi-Fi によって Bluetooth のペアリングが妨げられる場合は、先に Wi-Fi を無効にしてください。

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', maxWidth: 640, margin: '1.5rem auto'}}>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-ui-home.png" alt="X2 Base UI Home screen with BT off and the example node name outlined in red" width={900} height={1200} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>1. Bluetooth の状態を確認します。</strong> <code>BT off</code> は Bluetooth が無効であることを示します。ここに表示されているノード名は例です。アプリでご自身の X2 を探してください。</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-ui-bluetooth-toggle.png" alt="X2 Base UI System Action menu with Bluetooth Toggle and the left orange Confirm key outlined in red" width={900} height={1200} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>2. Bluetooth を有効にします。</strong> System 画面で Confirm を押し、Bluetooth Toggle を選択して、再起動を求められた場合は指示に従います。</figcaption>
  </figure>
</div>

</TabItem>
<TabItem value="mui" label="MUI">

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem', margin: '1.5rem 0'}}>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-bluetooth-menu-portrait.jpg" alt="X2 MUI Settings and Tools screen with red outlines around the Settings icon and Reboot / Shutdown menu entry" width={900} height={1100} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>1. メニューを開きます。</strong> Settings に入り、Reboot / Shutdown を選択して Confirm を押します。</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-bluetooth-select-portrait.jpg" alt="X2 reboot menu with red outlines around the Bluetooth icon and left orange Confirm key" width={900} height={1100} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>2. Bluetooth 接続モードに入ります。</strong> 左右キーで Bluetooth アイコンを選択し、Confirm（左側のオレンジ色のキー）を短く押します。</figcaption>
  </figure>
</div>

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-145102.png" alt="MeshPager X2 MUI Bluetooth connection screen showing the Bluetooth icon, Programming mode label, and a six-digit pairing PIN" width={480} height={341} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  <figcaption><strong>3. ペアリング PIN が表示されるまで待ちます。</strong> Bluetooth 接続画面に Programming mode と 6 桁の PIN が表示されます。</figcaption>
</figure>

:::caution MUI に戻る
設定後、**Confirm** を押して MUI に戻ります。
:::

</TabItem>
</Tabs>

**ステップ 2. Meshtastic アプリをダウンロードします**

**iOS** または **Android** 用の Meshtastic アプリは[こちら](https://meshtastic.org/downloads/)からダウンロードできます。

**ステップ 3. デバイスとペアリングします**

スマートフォンで Bluetooth を有効にし、Meshtastic アプリを開いて、要求された Bluetooth または付近のデバイスへの権限を許可します。以下のスクリーンショットはアプリの操作手順を示しています。リストからご自身の X2 のデバイス名を選択してください。

<Tabs groupId="x2-phone-os">
<TabItem value="ios" label="iOS">

1. Meshtastic アプリで **Bluetooth** パネルを開き、**Available Radios** からご自身の X2 を選択します。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connect-radio.png" alt="Meshtastic iOS app Bluetooth panel with an example radio highlighted under Available Radios" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

2. X2 の画面に表示されたコードを入力し、**Pair** をタップして接続します。固定 PIN を設定している場合は、その PIN を使用してください。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/pair1.png" alt="iOS Bluetooth pairing request showing the PIN entry field and Pair button" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
<TabItem value="android" label="Android">

1. Meshtastic アプリで **Connection** パネルを開き、**BLE** を選択して、デバイスリストからご自身の X2 を選択します。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndroidX1Connection.png" alt="Meshtastic Android app Connection panel with BLE selected and nearby radios listed" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

2. X2 の画面に表示されたコードを入力し、**OK** をタップして接続します。固定 PIN を設定している場合は、その PIN を使用してください。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/CodePairingPhone.png" alt="Android Bluetooth pairing request with a PIN entry field and the OK button highlighted" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
</Tabs>

設定を変更する前に、デバイスの設定が読み込まれるまで待ちます。

### LoRa の設定

メッシュで通信する前に、**地域**を設定してください。この設定はデバイスが使用する周波数範囲を制御するため、所在地、X2 の **863～928 MHz** 無線ハードウェア、およびアンテナに適合している必要があります。

**地域一覧**

| **地域コード** | **説明** | **周波数範囲（MHz）** | **デューティサイクル（%）** | **出力制限（dBm）** |
| :---: | :---: | :---: | :---: | :---: |
| UNSET | 未設定 | 該当なし | 該当なし | 該当なし |
| US | 米国 | 902.0 - 928.0 | 100 | 30 |
| EU_868 | 欧州連合 868MHz | 869.4 - 869.65 | 10 | 27 |

より包括的な一覧については、[国別の LoRa 地域](https://meshtastic.org/docs/configuration/region-by-country/)を参照してください。上記の出力制限は Meshtastic の地域別制限です。X2 の実際の送信出力は、ハードウェアとファームウェアにも依存します。

:::info EU_868 のデューティサイクル
EU_868 には**デューティサイクルの 10% 制限**があり、直近 1 時間を対象に毎分計算されます。デバイスがこの制限に達すると、再び送信が許可されるまで送信を停止します。
:::

<Tabs groupId="x2-lora-method">
<TabItem value="base" label="Base UI">

1. 左右キーで **LoRa** に移動し、Confirm を押します。
2. **LoRa Region** を選択し、地域を選んで、表示される確認画面に従います。

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', maxWidth: 640, margin: '1.5rem auto'}}>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-ui-lora-region.png" alt="X2 Base UI LoRa Actions menu with LoRa Region and the Confirm key outlined in red" width={900} height={1200} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>地域設定を開きます。</strong> LoRa Region を選択し、次の画面で所在地に合った地域を選びます。</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-ui-lora-info.png" alt="X2 Base UI LoRa Info screen showing the example US region, LongTurbo preset, frequency, and a BLE identifier" width={900} height={1200} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>現在の設定を確認します。</strong> LoRa Info には地域、モデムプリセット、周波数が表示されます。この例では US / LongTurbo を使用しています。所在地とグループに適した設定を使用してください。</figcaption>
  </figure>
</div>

LoRa Info の 4 文字の **BLE** ラベルはデバイス識別子であり、Bluetooth のペアリング PIN ではありません。ペアリング時には、X2 のペアリング画面に表示される PIN または設定済みの固定 PIN を使用してください。

</TabItem>
<TabItem value="mui" label="MUI">

1. **Settings → Region** を開きます。
2. 地域を選び、**OK** を選択します。再起動を求められた場合は再起動してください。

</TabItem>
<TabItem value="phone" label="スマートフォンで設定">

Meshtastic アプリを X2 に接続し、設定が読み込まれるまで待ちます。お使いのスマートフォンに対応する手順を選択してください。

<Tabs groupId="x2-phone-os">
<TabItem value="ios" label="iOS">

1. アプリの接続ページに **Set LoRa Region** が表示されている場合は、それをタップします。表示されていない場合は、**Settings** のデバイス設定から **LoRa** を開きます。
2. 所在地に合わせて **Region** を設定し、設定を保存します。
3. X2 が再起動した場合は再接続し、地域が **UNSET** でなくなっていることを確認します。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/set-region.png" alt="Meshtastic iOS app LoRa configuration and region selection" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
<TabItem value="android" label="Android">

1. アプリのメニューから **Radio Configuration → LoRa** を開きます。
2. **Region** を選択し、設定を保存します。
3. X2 が再起動した場合は再接続し、選択した地域を確認します。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndridLorasetting.jpg" alt="Meshtastic Android app LoRa settings with the region selector" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
</Tabs>

スクリーンショットはスマートフォンアプリでの操作手順を示しています。接続済みの X2 を選択してください。メニュー名はアプリのバージョンによって異なる場合があります。

</TabItem>
</Tabs>

他のノードと通信するには、**モデムプリセット、周波数スロット、チャンネル名、事前共有キー**を一致させてください。これらの設定はスマートフォンアプリで構成するか、グループのチャンネル設定をインポートできます。

送信電力とデューティサイクルの設定は、現地の規制に準拠する必要があります。詳しくは[Meshtastic LoRa 設定](https://meshtastic.org/docs/configuration/radio/lora/)を参照してください。

### 地図の使い方

<span id="microsd-and-offline-maps"></span>
<span id="wi-fi"></span>

地図の表示には MUI を使用します。現在地を表示するには、GPS を有効にして屋外で測位が完了するまで待ちます。[GPS の設定](/ja/x2_get_started_for_meshtastic/#GPSの設定)を参照してください。

<Tabs groupId="x2-map-mode">
<TabItem value="offline" label="オフライン地図">

オフライン地図には **MUI** と microSD カードが必要です。

**ステップ 1. カードを準備します。**

1. フォーマットするとカードの内容が消去されるため、事前にバックアップしてください。カードを **MBR パーティション方式と FAT32** で準備します。
2. [Meshtastic UI 地図スターターキット](https://github.com/meshtastic/device-ui/tree/master/maps)から、`osm.zip` や `atlas.zip` などのスタイル ZIP ファイルをダウンロードします。
3. アーカイブ内のフォルダー構造を維持したまま、カードのルートに展開します。展開したファイルを別の `maps` フォルダーで囲まず、展開後のパスを確認してください。

```text
microSD root/
└── maps/
    └── <style>/
        └── <zoom>/
            └── <x>/
                └── <y>.png
```

例えば、`osm` という名前のスタイルは `/maps/osm/` に配置します。`/maps/maps/osm/` のようにフォルダー階層を余分に追加しないでください。

4. コピーが完了したら、カードを安全に取り出します。

:::tip 広域地図から始める
公式スターターキットのアーカイブには、**ズームレベル 1～6** の世界全域のタイルが含まれています。レベル 6 以下に縮小して、地図が読み込まれることを確認してください。街路レベルの詳細を表示するには、対象地域をカバーする、より高いズームレベルのタイルをダウンロードしてください。スターターキットだけでは、そのような詳細は含まれていません。[地図のダウンロード手順](https://github.com/meshtastic/device-ui/tree/master/maps#downloading-tiles)を参照してください。
:::

**ステップ 2. カードを挿入して地図を開きます。**

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-142948.png" alt="MeshPager X2 microSD card slot with the outer cover removed" width={600} height={242} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  <figcaption>X2 の microSD カードスロット。</figcaption>
</figure>

1. カードを挿入または取り出す前に、X2 をシャットダウンして USB を取り外します。
2. microSD カードを奥まで挿入し、X2 を起動して MUI に入ります。
3. 現在地を表示するには、GNSS を有効にして屋外で測位が完了するまで待ちます。
4. **Map** を開き、タイルに対応するスタイルを選択します。

ダウンロード済みのタイルは、Wi-Fi や携帯電話回線がなくても使用できます。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-151638.png" alt="MeshPager X2 MUI Locations Map showing street tiles, location markers, zoom buttons, and navigation controls" width={600} height={455} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  <figcaption>位置マーカー、ズーム、ナビゲーション操作を備えた MUI の地図。</figcaption>
</figure>

**ステップ 3. ボタンで操作します。**

| 地図の状態 | 操作 |
| --- | --- |
| 閲覧 | 方向キーで地図を移動します。 |
| 操作メニューを開く | 決定キーを押します。 |
| ズームまたは位置調整 | 上下キーで操作項目を選択し、決定キーを押します。 |
| 地図に戻る | 戻るキーを押します。 |
| ナビゲーションバーに戻る | もう一度戻るキーを押します。 |

</TabItem>
<TabItem value="online" label="オンライン地図">

**ステップ 1. GPS を有効にします。**

**Home** を開き、**位置情報/GPS コントロール**を選択して、GNSS が無効な場合は決定キーを長押しして有効にします。再起動を求められた場合は再起動し、屋外で測位が完了するまで待ちます。

**ステップ 2. Wi-Fi を設定して有効にします。**

MUI で **Settings → Wi-Fi** を開き、Wi-Fi ネットワーク名（**WiFi SSID**）とパスワード（**WiFi pre-shared Key**）を入力して、**OK** を選択します。どちらもデバイス上で直接設定できます。

:::tip
**2.4 GHz** の Wi-Fi ネットワークに接続してください。**5 GHz** の Wi-Fi には対応していません。
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiSetting.png" alt="MUI Wi-Fi settings with the network name, password, and OK button highlighted" width={450} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

**Home** では、灰色の Wi-Fi アイコンと **0.0.0.0** が表示されている場合は無効状態です。白い Wi-Fi アイコンと割り当てられた IP アドレスが表示されている場合は接続状態です。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiStatus.png" alt="MUI Home screen comparing disabled Wi-Fi with 0.0.0.0 and connected Wi-Fi with an assigned IP address" width={900} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

**Wi-Fi アイコン**を長押しすると、Wi-Fi のオンとオフを切り替えられます。X2 では、方向キーでアイコンを選択し、**決定キー（左側のオレンジ色のキー）を長押し**します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiSwitchMUI.png" alt="MUI Home screen with the Wi-Fi icon highlighted for a long press to change its state" width={450} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

Bluetooth 接続モードでは Wi-Fi が無効になります。必要に応じて、MUI に戻った後に再度有効にしてください。オンライン地図を使用するには、Wi-Fi ネットワークがインターネットに接続されている必要があります。

**ステップ 3. 地図を表示します。**

**Map** を開き、地図タイルが読み込まれるまで待ちます。新しいエリアを読み込む間は、Wi-Fi をインターネットに接続したままにしてください。

</TabItem>
</Tabs>

### メッセージの送受信

<Tabs groupId="x2-ui-mode">
<TabItem value="base" label="基本 UI">

**メッセージを作成する**

1. 左右キーを使って **Home** 情報画面に移動します。
2. 上または下キーを押してメッセージ作成画面を開きます。
3. **[Select Destination]** を選択し、チャンネルまたはノードを選びます。
4. 定型メッセージを選択して送信するか、**[-- Free Text --]** を選択してキーボードを開きます。
5. 方向キーと決定キーを使って文字を入力します。削除するにはキーボードのバックスペースキーを使います。
6. キーボードの **Enter** キーを選択して送信します。**Return** で入力をキャンセルします。

**Messages** 画面からも作成画面を開けます。決定キーを押し、**Message Action** メニューで **New Preset Msg** を選択します。定型文を選択するか自由文を入力する前に、宛先を確認してください。

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', maxWidth: 640, margin: '1.5rem auto'}}>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-ui-new-preset-message.png" alt="X2 Base UI Message Action menu with New Preset Msg and the Confirm key outlined in red" width={900} height={1200} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>メッセージ作成画面を開きます。</strong> Messages で決定キーを押し、New Preset Msg を選択します。宛先と定型メッセージを選ぶか、Free Text を選択してキーボードを開きます。</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-ui-keyboard.png" alt="X2 Base UI free-text keyboard with the character keys and ENTER outlined in red, addressed to the example LongTurbo channel" width={900} height={1200} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>入力して送信します。</strong> <code>To:</code> の横にある宛先を確認し、方向キーと決定キーで入力してから、ENTER を選択して送信します。LongTurbo は宛先の例です。</figcaption>
  </figure>
</div>

作成画面を使用できない場合は、スマートフォンアプリで **Canned Message** モジュールを有効にし、画面上のキーボードに対応したファームウェアを使用してください。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-151656.png" alt="MeshPager X2 Base UI showing the Message sent to LongFast confirmation" width={480} height={390} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  <figcaption>基本 UI：LongFast チャンネルにメッセージを送信しました。</figcaption>
</figure>

**メッセージを読む**

左右キーでメッセージ画面に移動し、上下キーでスレッドを閲覧し、決定キーで会話の操作メニューを開きます。

</TabItem>
<TabItem value="mui" label="MUI">

**ノード一覧からダイレクトメッセージを開始する**

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem', margin: '1.5rem 0'}}>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-node-select.png" alt="X2 node list with red outlines around the Nodes icon, selected node 9028, direction Right, and the left orange Confirm key" width={940} height={1270} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>1. ノードを選択します。</strong> ナビゲーションバーで Nodes を選択し、右キーを押して一覧を開きます。上下キーでノードを選択し、会話が開くまで決定キー（左側のオレンジ色のキー）を長押しします。</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-open-keyboard.png" alt="X2 conversation with red outlines around recipient Meshtastic 9028, the keyboard icon, and the orange Confirm key" width={925} height={1215} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>2. キーボードを開きます。</strong> 上部に表示される宛先の名前を確認します。テキスト入力欄にフォーカスを移し、右キーを押してキーボードアイコンを選択してから、決定キーを押して開きます。</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-type-send.png" alt="X2 on-screen keyboard with red outlines around the typed letter w, the keyboard, and the lower-right submit checkmark" width={825} height={1085} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>3. 入力して送信します。</strong> 方向キーで文字を選択し、決定キーを押して入力します。右下のチェックマークを選択し、決定キーを押して送信します。</figcaption>
  </figure>
</div>

<figure style={{maxWidth: 320, margin: '1.5rem auto', textAlign: 'center'}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-message-sent.png" alt="X2 conversation after submission, with red outlines around recipient Meshtastic 9028 and the outgoing message w" width={770} height={1065} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>4. 送信メッセージを確認します。</strong> キーボードが閉じ、送信メッセージが会話に表示されます。この例では、Meshtastic 9028 に <code>w</code> を送信しています。</figcaption>
</figure>

チャンネルで会話するには、**Channels** を開いてチャンネルを選択します。既存の会話に戻るには、**Messages** を開いてチャットを選択します。

**戻るキー**を押すと、送信せずにキーボードが閉じます。もう一度押すと、チャット一覧に戻ります。

<h4 id="mute-and-unmute-a-channel">チャンネルのミュートとミュート解除</h4>

1. ナビゲーションバーで **Channels** を選択し、**右キー**を押してチャンネル一覧を開きます。上下キーを使って、この例の **LongTurbo** など、設定済みのチャンネルを選択します。
2. ベルのアイコンが**斜線付きのオレンジ色のベル**に変わるまで、**決定キーを長押し**し（左側のオレンジ色のキー）、キーを離します。これでチャンネルの通知がミュートされます。
3. 同じチャンネルのミュートを解除するには、**白いベル**に戻るまで**決定キーをもう一度長押し**し、キーを離します。

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', margin: '1.5rem 0'}}>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-channel-select.png" alt="X2 Group Channels page with red outlines around the Channels icon, selected LongTurbo channel, and left orange Confirm key" width={1080} height={1680} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>1. チャンネルを選択します。</strong> 左側のオレンジ色の決定キーを長押しして、ミュート状態を切り替えます。</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-channel-muted.png" alt="Selected LongTurbo channel with an orange crossed-out bell outlined in red after holding Confirm" width={1080} height={1680} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>2. ミュート中。</strong> 斜線付きのオレンジ色のベルは、チャンネルの通知がミュートされていることを示します。</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-channel-unmuted.png" alt="Selected LongTurbo channel with a white bell outlined in red after holding Confirm again" width={1080} height={1680} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>3. ミュート解除。</strong> 決定キーをもう一度長押しすると、白いベルに戻り、チャンネルの通知が有効になります。</figcaption>
  </figure>
</div>

</TabItem>
</Tabs>

ダイレクトメッセージを送信するには、まずデバイス間でノード情報と公開鍵を交換する必要があります。

## 高度な使い方

<span id="advanced-tutorial"></span>

### esptool-js でリリースを書き込む

Espressif のブラウザツールを使用すると、Meshtastic のリリースから各イメージを選択し、フラッシュアドレスを指定できます。以下の例では、**Seeed MeshPager X2** と **Meshtastic 2.8.3.65961e2 Alpha** を使用します。

1. [このリリースの ESP32-S3 ファームウェア ZIP](https://github.com/meshtastic/firmware/releases/download/v2.8.3.65961e2/firmware-esp32s3-2.8.3.65961e2.zip) をダウンロードして展開します。3 つのイメージはすべて同じ ZIP のものを使用してください。
2. X2 を使用している書き込みツールやシリアルモニターをすべて閉じます。USB を抜いた状態で、**電源キー**と**戻るキー**を同時に押しながら、USB データケーブルを接続します。1 秒後に両方のキーを離します。[ボタン操作の実演を見る](/ja/x2_get_started_for_meshtastic/#ダウンロードモードに手動で入る)。
3. デスクトップ版の Chrome または Edge で [Espressif の esptool-js](https://espressif.github.io/esptool-js/) を開きます。**Connect** をクリックして X2 のシリアルポートを選択し、ページに **ESP32-S3** と表示されることを確認します。
4. 1 行目で `.factory.bin` を選択します。**Add File** を 2 回クリックし、以下のように 3 行を入力します。

   | フラッシュアドレス | ファイル |
   | --- | --- |
   | `0x0000` | `firmware-seeed_meshpager_x2-2.8.3.65961e2.factory.bin` |
   | `0x650000` | `mt-esp32s3-ota.bin` |
   | `0xC90000` | `littlefs-seeed_meshpager_x2-2.8.3.65961e2.bin` |

   別のリリースを使用する場合は、その ZIP 内の X2 の `.mt.json` ファイルとインストールスクリプトを確認してください。スクリプトにはファクトリーイメージのアドレスが記載されています。マニフェストには、`part` の下に OTA とファイルシステムのアドレス、`files` の下に対応するファイル名が記載されています。

5. **Flash Mode**、**Flash Frequency**、**Flash Size** は **keep** のままにします。以下のように、**Erase all** はチェックしないでください。LittleFS イメージを書き込むとデバイスのファイルシステムが置き換えられるため、必要な設定やチャンネルをバックアップしてください。**Erase all** は、書き込み前にフラッシュ全体を消去する場合にのみ選択してください。

   <figure style={{textAlign: 'center', margin: '1rem 0'}}>
     <a href="https://files.seeedstudio.com/wiki/MeshPagerX2/20261207-153606.jpg" target="_blank" rel="noopener noreferrer">
       <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/20261207-153606.jpg" alt="ESP Tool connected to an ESP32-S3 with the factory, OTA, and LittleFS images at 0x0000, 0x650000, and 0xC90000. Erase all is unchecked." width={2542} height={1690} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
     </a>
     <figcaption>この画面では、ブラウザによってファクトリーイメージと LittleFS のファイル名が省略表示されています。これらのファイルを選択する際は、上の表に記載された完全な名前を使用してください。</figcaption>
   </figure>

6. **Program** をクリックし、3 つすべての書き込みが正常に完了するまで USB を接続したままにします。**Disconnect** をクリックします。Meshtastic が起動したら、デバイス情報または起動ログでファームウェアのバージョンを確認します。この例では `2.8.3.65961e2` と表示されます。

**書き込み後も画面が黒いままの場合**は、シリアルログを確認してください。`waiting for download` は、ESP32-S3 がまだ ROM ダウンロードモードにあることを意味します。インストールしたファームウェアを起動するには、シリアルモニターの接続を解除し、USB を抜いて、**戻るキー**を押していない状態にします。**電源キー**を押しながら USB を再接続し、その後キーを離します。充電画面が表示された場合は、**電源キー**をもう一度約 5 秒間長押しします。それでもデバイスが起動しない場合は、再度書き込む前に、書き込みログと起動ログの先頭部分を保存してください。

### ウェブサイト経由で接続する

<span id="connect-via-web-client"></span>

[Meshtastic Web Client](https://client.meshtastic.org/) を使用すると、ブラウザからメッセージの閲覧、テキストの送信、ノードの設定ができます。デスクトップ版の **Chrome または Edge** と、選択した接続方法に対応するファームウェアを使用してください。ブラウザの対応状況は異なります。[Web Client の互換性ガイド](https://meshtastic.org/docs/software/web-client/)を参照してください。

**ステップ 1. Web Client を開きます。**

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshtasticWeb.png" alt="Meshtastic Web Client landing page" width={1000} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

**ステップ 2. 接続を追加します。** **New Connection** を選択します。スクリーンショットはクライアントの操作手順を示しており、デバイス名とポート番号は例です。接続時には、ご自身の X2 を選択してください。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteAddNewConnection.png" alt="New Connection button in the Meshtastic Web Client" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

**ステップ 3. 接続方法を選択します。**

<Tabs groupId="x2-web-connection">
<TabItem value="bluetooth" label="Bluetooth">

1. X2 で Bluetooth を有効にします。MUI で、[スマートフォンとの接続](/ja/x2_get_started_for_meshtastic/#スマートフォンとの接続)に記載されている Bluetooth 接続モードに入ります。
2. ブラウザから接続できるように、スマートフォンアプリと X2 の接続を解除します。
3. Web Client で **Bluetooth** を選択し、ブラウザのデバイス選択画面で X2 を選択します。求められた場合はペアリングを完了します。
4. ノード設定が読み込まれるまで待ち、チャンネルまたは会話を開きます。

</TabItem>
<TabItem value="serial" label="USB シリアル">

1. Meshtastic を実行した状態で X2 を起動し、USB **データ**ケーブルで接続します。ファームウェアのダウンロードモードは書き込み用であり、Web Client の使用には適していません。
2. Web Flasher、シリアルモニター、および X2 のシリアルポートを使用しているその他のアプリケーションを閉じます。
3. Web Client で **Serial** を選択し、求められた場合は **New device** を選択して、ブラウザのデバイス選択画面で X2 の USB ポートを選択します。
4. ノード設定が読み込まれるまで待ち、チャンネルまたは会話を開きます。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteSerialConnection.png" alt="Meshtastic Web Client serial connection and browser serial-port picker" width={1000} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

USB デバイスは **USB JTAG/serial debug unit** と表示される場合があります。X2 を再接続した場合や USB ポートを変更した場合は、現在のポートを再度選択してください。

</TabItem>
</Tabs>

**ステップ 4. 接続を確認します。** まだ接続されていない場合は、追加したデバイスを選択して接続します。クライアントにノードの状態が表示され、設定が読み込まれます。メッセージ画面を開き、チャンネルまたはノードとの会話を選択します。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteConnectionSuccess.png" alt="Example node shown as connected in the Meshtastic Web Client" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

### GPS の設定

<span id="gnss-positioning"></span>

X2 を空がよく見える屋外で使用し、衛星測位が完了するまで待ちます。

<Tabs groupId="x2-ui-mode">
<TabItem value="base" label="Base UI">

左右キーで **Position** に移動し、確認キーを押して **On/Off Toggle → Enabled** を選択します。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-151648.png" alt="MeshPager X2 Base UI Position screen showing satellite count, latitude, longitude, and altitude" width={480} height={407} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  <figcaption>Base UI の位置情報画面。</figcaption>
</figure>

</TabItem>
<TabItem value="mui" label="MUI">

**Home** を開き、**位置情報/GPS コントロール**を選択状態にします。GNSS が無効な場合は、確認キーを長押しして有効にします。再起動を求められた場合は再起動します。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-151629.png" alt="MeshPager X2 MUI Home page with the location control selected and coordinates, satellite count, and altitude displayed" width={480} height={385} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  <figcaption>ホームページの MUI 位置情報ステータス。</figcaption>
</figure>

</TabItem>
</Tabs>

**スマートフォンでの設定**

Meshtastic アプリを X2 に接続し、デバイスの無線設定で **Position** を開いて、以下の設定を調整します。変更を保存し、デバイスが再起動した場合は再接続します。

| 設定 | 制御する内容 |
| --- | --- |
| GPS Mode | X2 の GNSS 受信機を有効または無効にします。 |
| GPS Update Interval | デバイスが新しい GNSS 位置情報を取得する間隔です。 |
| Position Broadcast Interval | デバイスがメッシュ上で位置情報をブロードキャストする間隔です。 |
| Smart Position | 設定されたしきい値に従い、移動に基づく位置情報のブロードキャストを許可します。 |
| Fixed Position | 固定位置を使用します。デバイスの移動に合わせて位置情報を更新する場合は無効にします。 |

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS.png" alt="Meshtastic phone app Position settings for GPS updates and position broadcasts" width={500} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

間隔を短くすると更新頻度が高くなりますが、消費電力やメッシュの通信量が増加します。デバイスの移動頻度に適した間隔を選択してください。[Meshtastic の位置情報設定](https://meshtastic.org/docs/configuration/radio/position/)を参照してください。

**iOS の位置情報のアクセス許可**

Meshtastic アプリで**スマートフォンの位置情報**を使用する場合や、ノードと共有する場合は、iOS の設定で Meshtastic に位置情報へのアクセスを許可し、**Precise Location** を有効にします。この権限はスマートフォンから提供される位置情報を制御します。X2 の内蔵 GNSS 受信機は独立して測位します。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/IOSAccurateLocation.jpg" alt="iOS location permission settings with Precise Location enabled for Meshtastic" width={250} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

### センサー接続

X2 には、環境測定、コンパスの方位、動作検出用のセンサーが内蔵されています。使用する機能に応じて設定してください。

| センサー | 機能 | 設定 |
| --- | --- | --- |
| SPA06-003 気圧センサー | 気圧とセンサー温度の測定。 | スマートフォンアプリの **Telemetry → Environment**。 |
| BMM350 磁力計 | コンパスの方位。 | Base UI の **Position → Compass** と **Compass Calibrate**。 |
| 6 軸 IMU | 加速度と角速度の測定。 | 対応するファームウェア機能で使用されます。環境テレメトリーページには 6 軸の生データは表示されません。 |

**環境テレメトリーを有効にする**

<Tabs groupId="x2-phone-os">
<TabItem value="ios" label="iOS">

1. X2 に接続し、**Settings → Module Configuration → Telemetry** を開きます。
2. **Environment Metrics Enabled** を有効にし、**Environment Metrics** の間隔を設定します。
3. 対応する環境測定値を Base UI に表示する場合は **Show on device screen** を有効にし、設定を保存します。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/TelemetryIOS.png" alt="Meshtastic iOS app Telemetry settings for environmental measurements and on-screen display" width={900} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
<TabItem value="android" label="Android">

1. X2 に接続し、**Module Configuration → Telemetry** を開きます。
2. **Environment metrics module enabled** を有効にし、更新間隔を設定します。
3. 対応する環境測定値を Base UI に表示するには、**Environment metrics on-screen enabled** を有効にし、設定を保存します。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/TelemetryL2.png" alt="Meshtastic Android app Telemetry settings with environment metrics and on-screen display options" width={900} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
</Tabs>

スクリーンショットにはノードと測定値の例が表示されています。X2 の環境テレメトリーには、検出されたセンサーとインストール済みのファームウェアが対応する測定値が表示されます。コンパスのキャリブレーションを有効にしたり、加速度計やジャイロスコープの生データを送信したりすることはありません。コンパスの操作には、[その他の機能](/ja/x2_get_started_for_meshtastic/#その他の機能)の **Position** タブを使用してください。

### その他の機能

<span id="sensors-display-and-audio"></span>

方向キーでコントロールを選択状態にします。**確認キーを押す**と選択でき、**確認キーを長押し**すると長押し操作を実行できます。**戻るキー**を押すと、ダイアログを閉じるか前の画面に戻ります。使用できるメニューは、インストール済みのファームウェアと有効なモジュールによって異なります。

<Tabs groupId="x2-other-ui">
<TabItem value="mui" label="MUI">

<Tabs groupId="x2-mui-function-page">
<TabItem value="menu" label="メニューバー">

| X2 の操作 | 効果 |
| --- | --- |
| **Home** で確認キーを長押し | MUI をノードの設定とデータに再同期します。 |
| **Nodes** で確認キーを長押し | ノードフィルターを開きます。 |
| **Settings** で確認キーを長押し | 画面をロックします。電源キーで画面を復帰させ、設定されている場合は画面の PIN を入力します。 |

</TabItem>
<TabItem value="home" label="ホームページ">

| 選択中のコントロール | X2 の操作 | 効果 |
| --- | --- | --- |
| メッセージアイコン | 確認キーを押す | メッセージ一覧を開きます。 |
| ノードアイコン | 確認キーを押す | オンラインノードの一覧を開きます。 |
| 時計 | 確認キーを押す | 日時と稼働時間を切り替えます。 |
| LoRa アイコン | 確認キーを長押し | LoRa 送信を有効または無効にします。 |
| 通知アイコン | 確認キーを長押し | 通知を有効または無効にします。 |
| 通知アイコン | 確認キーを押す | 音、バナー、音とバナーを順に切り替えます。 |
| GPS アイコン | 確認キーを長押し | GNSS を有効または無効にします。再起動を求められた場合は再起動します。 |
| Wi-Fi アイコン | 確認キーを長押し | Wi-Fi を有効または無効にします。認証情報がない場合は Wi-Fi 設定を開きます。 |
| MQTT アイコン | 確認キーを長押し | MQTT モジュールを有効または無効にします。再起動を求められた場合は再起動します。 |
| QR コードアイコン | 確認キーを押す | デバイスの QR コードを表示します。 |

MQTT を使用する前に、スマートフォンアプリで MQTT サーバーと関連するチャンネルのアップリンク/ダウンリンク設定を行ってください。ホームのショートカットではモジュールのオンとオフを切り替えます。設定については [Meshtastic の MQTT 設定](https://meshtastic.org/docs/configuration/module/mqtt/)を参照してください。

</TabItem>
<TabItem value="node" label="ノードページ">

| X2 の操作 | 効果 |
| --- | --- |
| ノードを選択状態にして確認キーを押す | その詳細を開きます。 |
| ノードを選択状態にして確認キーを長押し | そのダイレクトメッセージの会話を開きます。 |
| ノードの位置情報コントロールを選択 | 位置データが利用可能な場合、報告された位置を地図上に表示します。 |

X2 のキーボード操作の図解については、[メッセージの送受信](/ja/x2_get_started_for_meshtastic/#メッセージの送受信)を参照してください。

</TabItem>
<TabItem value="channel" label="チャンネルページ">

チャンネルを選択して確認キーを押すと、その会話が開きます。チャンネル上で確認キーを長押しすると、通知のミュートと解除を切り替えられます。ベルは**白いベル**と**斜線付きのオレンジ色のベル**の間で切り替わります。[チャンネルのミュートと解除](/ja/x2_get_started_for_meshtastic/#チャンネルのミュートと解除)を参照してください。

</TabItem>
<TabItem value="message" label="メッセージページ">

会話を選択して確認キーを押すと、その会話が開きます。会話を削除するには、その会話上で**確認キーを長押し**して**削除**ボタンを表示し、そのボタンを選択します。これにより、ローカルの会話履歴が削除されます。

</TabItem>
<TabItem value="settings" label="設定ページ">

ナビゲーションバーから **Settings** を開き、設定項目を選択状態にして確認キーを押します。ダイアログを閉じる前に、変更を保存または確定します。

| 設定 | 効果 |
| --- | --- |
| User Short Name / User Long Name | ノードの表示名を変更します。 |
| Lock: Screen / Settings | 画面と設定の PIN ロックを設定します。 |
| Region | LoRa の地域を選択します。 |
| Modem Preset | 無線モデムのプリセットを選択します。 |
| Channel | チャンネル設定を編集します。 |
| Device Role | ノードの役割を選択します。 |
| Wi-Fi | ネットワーク名とパスワードを設定します。 |
| Screen Timeout | 画面が点灯したままになる時間を設定します。 |
| Screen Brightness | バックライトを調整します。 |
| Theme | ライトとダークの外観を切り替えます。 |
| Language | 表示言語を変更します。 |
| Configuration Reset → Factory Reset | 設定を初期状態に戻します。 |
| Configuration Reset → NodeDB Reset | 保存されたノード情報を消去します。 |
| Configuration Reset → Clear Chat History | ローカルのチャット履歴を消去します。 |
| Reboot / Shutdown → 緑色の再起動アイコン | X2 を再起動します。 |
| Reboot / Shutdown → 赤色の電源アイコン | X2 をシャットダウンします。USB が接続されている場合は、充電画面に戻ることがあります。 |

リセット手順とスクリーンショットについては、[工場出荷時設定へのリセット](/ja/x2_get_started_for_meshtastic/#工場出荷時設定へのリセット)と[NodeDB のリセット](/ja/x2_get_started_for_meshtastic/#NodeDB-リセット)を参照してください。

</TabItem>
<TabItem value="tools" label="ツール">

**Settings & Tools** を開き、**Tools** に切り替えます。ツールを選択して Confirm を押します。ツールが対象を求めたら、ノードを選択します。

| ツール | 機能 |
| --- | --- |
| Mesh Detector | 最近検出されたノードを表示します。 |
| Signal Scanner | RSSI や SNR など、受信信号の情報を確認します。 |
| Trace Route | 選択したノードへの経路を要求し、応答を表示します。 |
| Statistic | パケットとデコードの統計情報を表示します。 |
| Packet Log | メッシュのパケット通信を確認します。 |

経路や信号の結果を得るには、対象ノードからの通信が必要です。応答を待ち、接続を評価する際は[信号品質](/ja/x2_get_started_for_meshtastic/#信号品質)を確認してください。

</TabItem>
</Tabs>

</TabItem>
<TabItem value="base" label="ベース UI">

左右キーで情報画面に移動し、Confirm を押して操作メニューを開きます。次に上下キーと Confirm を使って項目を選択します。

<Tabs groupId="x2-base-function-page">
<TabItem value="home" label="ホーム">

| 操作 | 効果 |
| --- | --- |
| Sleep Screen / Toggle Backlight | ファームウェアに応じて、ディスプレイをオフにするか、バックライトを切り替えます。Power を使って X2 を復帰させます。 |
| Send Position | GNSS が有効で、有効な位置情報が得られている場合に、現在位置をブロードキャストします。 |
| Send Node Info | ノード情報を通知します。この項目は GNSS が無効な場合に表示されます。 |

</TabItem>
<TabItem value="node" label="ノード">

選択したノードの **Node Action** メニューを開きます。

| 操作 | 効果 |
| --- | --- |
| Favorite / Unfavorite | ノードをお気に入りに追加するか、お気に入りから削除します。 |
| Trace Route | 選択したノードへの経路を要求します。 |
| Mute Notifications / Unmute Notifications | そのノードの通知設定を変更します。 |

</TabItem>
<TabItem value="position" label="位置">

| 操作 | 効果 |
| --- | --- |
| On/Off Toggle | GNSS を有効または無効にします。 |
| Format | 座標の表示形式を選択します。 |
| Smart Position | 移動に基づくブロードキャストを設定します。 |
| Update Interval | GNSS の更新間隔を設定します。 |
| Broadcast Interval | 位置情報のブロードキャスト間隔を設定します。 |
| Compass | **Dynamic**、**Fixed Ring**、または **Freeze Heading** を選択します。 |
| Compass Calibrate | **30 秒間**のコンパス校正を開始します。 |

校正するには、**Compass Calibrate** を選択し、画面の指示に従って X2 をさまざまな向きに回転させます。磁石や大きな金属物から離し、カウントダウンが終了するまで待ちます。校正項目を使用するには、ファームウェアが対応センサーを検出する必要があります。

</TabItem>
<TabItem value="lora" label="LoRa">

| 操作 | 効果 |
| --- | --- |
| LoRa Region | 使用する地域を選択します。 |
| Device Role | ノードの役割を選択します。 |
| Radio Preset | モデムのプリセットを選択します。 |
| Frequency Slot | 選択した地域とプリセットに対応する周波数スロットを選択します。 |
| Transmit Enabled | 無線送信を有効または無効にします。 |

プリセットと周波数スロットを変更する際は、通信したいノードと設定を合わせてください。

</TabItem>
<TabItem value="system" label="システム">

| 操作 | 効果 |
| --- | --- |
| Notifications | 通知音とシステム音を設定します。 |
| Display Options | ファームウェアで利用可能なディスプレイ設定を調整します。 |
| Bluetooth Toggle | Bluetooth を有効または無効にします。 |
| WiFi Toggle | Wi-Fi を有効または無効にします。事前にネットワーク認証情報を設定してください。 |
| Reboot/Shutdown | 再起動、シャットダウン、または UI の切り替えを行います。 |

</TabItem>
</Tabs>

</TabItem>
</Tabs>

マイクとスピーカーは、将来の音声メッセージ機能の更新に備えたハードウェアです。通知音は上記の操作で設定できます。

## よくある質問

### デバイスを BLE でスマートフォンとペアリングできない

<span id="x2-is-not-listed-in-the-phone-app"></span>

- **MUI の場合**、スマートフォンアプリで X2 を検索する前に、Bluetooth ペアリングモードに入ります。**Settings → Reboot / Shutdown** を開き、**Bluetooth アイコン**を選択して、**Confirm を短押し**します。ペアリング画面が表示されるまで待ち、X2 に表示された PIN を使用します。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BluetoothModeMUI.png" alt="MUI Settings, Reboot / Shutdown menu, and Bluetooth pairing mode" width={800} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

X2 では、方向キーで操作項目を選択し、**Confirm** を押して決定します。X2 のボタンの図については、[スマートフォンとの接続](/ja/x2_get_started_for_meshtastic/#スマートフォン接続)を参照してください。

- **Base UI の場合**、Wi-Fi を有効にすると Bluetooth は無効になります。Wi-Fi を引き続き使用するには、スマートフォンを同じネットワークに接続し、Meshtastic アプリで **Network** を選択して、X2 の IP アドレスを使用します。代わりに BLE でペアリングするには、Wi-Fi を無効にし、X2 で **System → Bluetooth Toggle** を有効にします。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Network%20Connection.png" alt="Meshtastic phone app Network connection settings" width={350} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

- スマートフォンで Bluetooth を有効にし、アプリに **Bluetooth / Nearby Devices** の権限を付与します。すでに X2 に接続されている他のスマートフォンやブラウザを切断してから、再度スキャンします。
- それでもペアリングできない場合は、スマートフォンの Bluetooth 設定で以前の X2 のペアリングを削除し、Meshtastic アプリから再接続します。現在画面に表示されている PIN、または設定済みの固定 PIN を入力します。

### デバイスを Wi-Fi に接続できない

<span id="wi-fi-does-not-connect-or-turns-off"></span>

1. **2.4 GHz Wi-Fi** ネットワークを使用します。X2 は 5 GHz Wi-Fi に対応していません。接続をテストするには、2.4 GHz に設定したスマートフォンのホットスポットを試してください。
2. Wi-Fi 名とパスワードの大文字・小文字を含めて確認し、保存後に Wi-Fi を有効にします。[地図の使い方](/ja/x2_get_started_for_meshtastic/#地図の使い方)の **Online Map** タブに従ってください。
3. MUI のホーム画面で Wi-Fi アイコンと IP アドレスを確認します。アイコンが灰色で IP 欄が空の場合、Wi-Fi が無効か、接続されていません。アイコンが白色で IP アドレスが表示されている場合は、接続されています。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiStatus.png" alt="MUI Home page showing Wi-Fi icon and IP address before and after connecting" width={900} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

Bluetooth 接続モードに入ると Wi-Fi は無効になります。MUI に戻った後、オンライン地図が必要な場合は Wi-Fi を再度有効にしてください。地図タイルをダウンロードするには、Wi-Fi ネットワークがインターネットに接続されている必要もあります。

### デバイスの電源が自動的に切れる

**症状**

- X2 の電源を入れて間もなく電源が切れるか、再起動を繰り返します。
- シリアルログの出力が停止し、デバイスが応答しなくなります。

**トラブルシューティング**

1. バッテリーの充電状態と USB 電源の接続を確認します。画面だけが暗くなった場合は、**Power** を短押しして X2 が動作しているか確認します。画面のタイムアウトはシャットダウンとは異なります。
2. X2 に充電画面しか表示されない場合は、Power をいったん離し、約 **5 秒間**長押しして Meshtastic を起動します。設定の保存中やファームウェアの書き込み中は、電源を切らないでください。
3. デバイスが応答しないままの場合は、[強制再起動](/ja/x2_get_started_for_meshtastic/#強制再起動)の手順に従ってください。その後も再起動を繰り返す場合は、原因の特定に役立てるため、起動時のシリアルログを取得してください。
4. 電源が安定していても問題が続く場合は、対応する X2 ファームウェアをクリーンインストールします。全消去して工場出荷時イメージを書き込む手順については、[ファームウェアの手動インストール](/ja/x2_get_started_for_meshtastic/#ファームウェアの手動インストール)を参照してください。

:::caution クリーンインストール
全消去すると、設定、チャンネル、キー、保存データが削除されます。続行する前に必要なものを保存してください。再インストール後は、LoRa の地域とチャンネルを再設定してください。
:::

### 工場出荷時設定へのリセット

工場出荷時設定へのリセットを行うと、設定が初期状態に戻ります。リセットする前に、保持したい設定とチャンネル情報を保存してください。

<Tabs groupId="x2-faq-reset-method">
<TabItem value="mui" label="MUI で設定">

1. **Settings → Configuration Reset** を開きます。
2. **Factory Reset** を選択し、方向キーと Confirm を使って **OK** を選択します。
3. X2 が初期設定で再起動するまで待ちます。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/FactoryResetMUI.png" alt="MUI Configuration Reset menu with Factory Reset and its confirmation dialog" width={900} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
<TabItem value="phone" label="スマートフォンで設定">

Meshtastic アプリで X2 に接続し、デバイス設定を開いて **Factory Reset** を選択します。リセットを確定し、X2 が再起動するまで待ちます。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Factory.png" alt="Meshtastic phone app Factory Reset button" width={400} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
</Tabs>

再起動後に X2 に再接続し、メッシュを使用する前に正しい **LoRa の地域**と**チャンネル**を設定してください。

### ダイレクトメッセージの送信に失敗する

<span id="direct-messages-fail"></span>

まず、両方のノードで互換性のある LoRa 設定が使用されており、直接またはメッシュ経由で通信範囲内にあることを確認します。共有チャンネルでメッセージを送信してみてください。チャンネルメッセージは送信できるのにダイレクトメッセージが失敗する場合は、以下の保存されたノード情報とキーを確認してください。

#### NodeDB のリセット

NodeDB には、メッシュ上で検出されたノードの情報が保存されます。相手ノードがキーを変更する前に保存されたものなど、古いエントリがあると、ダイレクトメッセージを送信できない場合があります。NodeDB をリセットするとローカルのノードデータベースが消去され、デバイスがノードを再検出できるようになります。

<Tabs groupId="x2-faq-reset-method">
<TabItem value="mui" label="MUI で設定">

**Settings → Configuration Reset** を開き、**NodeDB Reset** を選択してから **OK** を選択します。X2 の方向キーと Confirm を使用します。デバイスが再起動します。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/NodedbL2.png" alt="MUI Configuration Reset menu with NodeDB Reset and its confirmation dialog" width={900} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
<TabItem value="phone" label="スマートフォンで設定">

データベースをリセットするノードに Meshtastic アプリを接続します。**Settings → Device → Device Config → Reset NodeDB** を開き、確認します。メニュー名はアプリのバージョンによって異なる場合があります。

<div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDB3.png" alt="Meshtastic app Settings with Device selected" width={300} style={{maxWidth: '100%', height: 'auto', alignSelf: 'flex-start'}} loading="lazy" />
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDB4.png" alt="Reset NodeDB button in the Meshtastic app Device Config page" width={300} style={{maxWidth: '100%', height: 'auto', alignSelf: 'flex-start'}} loading="lazy" />
</div>

</TabItem>
</Tabs>

ノードリストが再び表示されるまで待ち、ユーザー情報を交換してからダイレクトメッセージを再送してください。

#### ユーザー情報の交換

ノードは、暗号化されたダイレクトメッセージに必要な**公開鍵**を含むユーザー情報を定期的にブロードキャストします。ノードの情報がない場合や古い場合は、スマートフォンアプリでそのノードの項目を開き、**Exchange User Info** を選択します。交換が完了するまで待ち、必要に応じてもう一方のノードからも同じ操作を行います。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/USERINFO.png" alt="Meshtastic app node menu with Exchange User Info" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

ダイレクトメッセージを再送し、配信状況を確認します。送信者の会話画面にメッセージが表示されただけでは、受信されたことにはなりません。

#### 秘密鍵の再生成

ノード情報を更新してもダイレクトメッセージの送信に失敗する場合は、スマートフォンアプリの **Security** 設定から、該当するノードの鍵ペアを再生成できます。**Regenerate Private Key** を使用して変更を保存し、指示に従ってデバイスを再起動します。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/RenerateKey.png" alt="Meshtastic phone app Security settings for regenerating the private key" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

:::note 鍵の再生成後
ノードの公開鍵が変わるため、他のノードは新しい情報を取得する必要があります。必要に応じて他のノードのリストから古い項目を削除し、ユーザー情報を再度交換してください。**秘密鍵は機密として保管**し、他のノードとは**公開鍵**のみを共有します。[Meshtastic のセキュリティ設定](https://meshtastic.org/docs/configuration/radio/security/)を参照してください。
:::

### 信号品質

- **SNR（信号対雑音比）**は、背景雑音に対する受信信号の強さを示します。一般に、値が高いほど通信状態が良好です。LoRa は SNR が負の信号も受信できますが、使用可能な限界はモデムのプリセットによって異なります。
- **RSSI（受信信号強度指標）**は、受信信号の電力を dBm で示します。負の値が小さいほど信号は強くなります。例えば、**−90 dBm** は **−110 dBm** より強い信号です。

両方の値を実際のメッセージ配信状況と併せて確認してください。SNR または RSSI の単一の測定値だけでは、デバイスの故障を判断できません。通信状態を改善するには、使用周波数帯に適合したアンテナを使用し、接続を確認して、障害物や干渉源から離れた高く開けた場所に移動してください。

### メッセージが一方向にしか届かないのはなぜですか？

別のノードからのメッセージは定期的に受信できるのに、自分の返信が相手にほとんど届かない場合、**非対称リンク**の可能性があります。たとえば、高出力ノードは、こちらの返信が弱すぎて相手が受信できない場合でも、こちらに届くことがあります。そのノード付近の干渉によって返信がマスクされることもあります。メッセージが 1 回届かなかっただけでは、ハードウェアの故障を示すものではありません。

1. 両方の無線機が同じ地域、モデムプリセット、周波数スロットを使用していることを確認します。チャネルテストでは、チャネル名とキーを一致させてください。
2. 開けた場所で近距離から、そのチャネル上で番号付きメッセージを交互に数通送信します。両端で実際に届いた番号を確認します。ブロードキャストの確認応答は、別のノードがメッセージを中継しただけである可能性があります。
3. 元の距離で繰り返します。一方向だけが不安定になる場合は、アンテナを高くするか、受信側ノードを近くの送信機から離して再試行してください。

### コンピューターが X2 を検出できない、またはシリアルポートに接続できない

1. USB **データ**ケーブルを使用し、X2 の接続前後でコンピューターのポートリストを確認します。充電画面が表示されるだけでは、USB データ接続は確認できません。
2. X2 を再接続した後、USB ポートを変更した後、またはダウンロードモードに入った後に、ポートを再確認します。macOS では、`/dev/cu.usbmodem...` の末尾が変わる場合があります。
3. そのポートを使用している他の書き込みツール、シリアルモニター、ブラウザー接続を閉じます。Linux では、[USB アクセス権限](/ja/x2_get_started_for_meshtastic/#Linux-USB-アクセス)も確認してください。
4. デバイスがポートリストに表示されない場合は、別のデータケーブルを試すか、コンピューターに直接接続して USB 接続を確認します。
5. ファームウェアをインストールする場合は、[手動でダウンロードモードに入ります](/ja/x2_get_started_for_meshtastic/#手動でダウンロードモードに入る)。Web Client を使用する場合は、Meshtastic を通常どおり実行します。

書き込みツールに **No serial data received** と表示された場合、ブートローダーとの通信が確立されていません。このメッセージだけでは、フラッシュ容量の問題やデバイスの故障を特定できません。

### Linux USB アクセス

X2 の接続前後でシリアルポートを比較します：

```bash
ls /dev/ttyACM* /dev/ttyUSB* 2>/dev/null
```

アクセスが拒否された場合は、検出されたポートの権限を確認します（必要に応じて `/dev/ttyACM0` を置き換えてください）：

```bash
ls -l /dev/ttyACM0
```

Ubuntu/Debian でポートが `dialout` に属している場合は、ユーザーをそのグループに追加します：

```bash
sudo usermod -aG dialout "$USER"
```

ログアウトして再度ログインし、もう一度試します。ポートを使用している他のアプリケーションを閉じてください。ダウンロードモードに入った後、ポート名を再確認します。

### GNSS に位置が表示されない

- [GPS の設定](/ja/x2_get_started_for_meshtastic/#GPSの設定)を使用して GNSS を有効にします。
- 空がよく見える屋外に移動し、測位が完了するまで待ちます。長期間使用していなかった後の初回測位は、2 回目以降より時間がかかる場合があります。
- 地図に位置が表示される前に、X2 の衛星と位置の状態を確認します。
- 移動しても位置が変わらない場合は、スマートフォンアプリの **Fixed Position** 設定と GNSS の更新間隔を確認します。[Meshtastic の位置設定](https://meshtastic.org/docs/configuration/radio/position/)を参照してください。

### オフライン地図が表示されない

1. カードの **MBR/FAT32** 形式と `/maps/<style>/<zoom>/<x>/<y>.png` のフォルダー構造を確認します。
2. MUI で、カードにコピーしたスタイルと同じスタイルを選択します。
3. ダウンロードしたタイルが、表示中の場所とズームレベルをカバーしていることを確認します。公式スターターキットのみをインストールしている場合は、ズームレベルを **6 以下**にしてください。
4. 現在地を表示するには、GNSS の測位が完了するまで待ちます。カードが検出されない場合は、X2 をシャットダウンして USB を取り外してから、カードを挿し直してください。

準備手順については、[地図の使用方法](/ja/x2_get_started_for_meshtastic/#地図の使用方法)を参照してください。

### ファームウェアの手動インストール

[esptool](https://docs.espressif.com/projects/esptool/en/latest/esp32s3/) を使用して、X2 の **`.factory.bin`** を **`0x0`** に書き込みます。この統合イメージには、ブートローダー、パーティションテーブル、アプリケーションが含まれています。アプリケーションのみの `.bin` は、この手順には適していません。

:::caution 全消去
以下の書き込みコマンドは、設定、チャンネル、保存データを含む内部フラッシュのすべてを消去します。続行する前に、必要なデータをバックアップしてください。
:::

1. [X2 ファクトリーファームウェア 2.8.1.05731bd](https://files.seeedstudio.com/wiki/MeshPagerX2/firmware-seeed_meshpager_x2-2.8.1.05731bd.factory.bin) をダウンロードします。ダウンロードしたファイルの名前を **`firmware-seeed_meshpager_x2-2.8.1.05731bd.factory.bin`** から **`x2.factory.bin`** に変更し、コンピューター上のフォルダーに配置します。
2. [Python 3.10 以降](https://www.python.org/downloads/)をインストールします。
3. USB データケーブルを使用して X2 をコンピューターに接続します。ポートを使用している可能性のある Web Flasher、Web Client、シリアルモニターをすべて閉じます。
4. `x2.factory.bin` があるフォルダーでターミナルを開き、お使いのシステム用のコマンドに従います。まず **1200 bps リセット**を送信し、次に **`--before usb-reset`** を指定して esptool を使用します。

1200 bps の手順はリセットを実行し、esptool がファームウェアを書き込みます。**1200 bps はファームウェアの転送速度ではありません。** リセット後に USB ポートが消え、別の名前で再表示される場合があるため、書き込み前にポートを再度一覧表示してください。

<Tabs groupId="x2-manual-flash-os">
<TabItem value="windows" label="Windows">

**PowerShell** で esptool をインストールし、シリアルポートを一覧表示します：

```powershell
py -3 -m venv .venv
.\.venv\Scripts\python.exe -m pip install --upgrade "esptool>=5,<6"
.\.venv\Scripts\python.exe -m serial.tools.list_ports
```

`COM5` を X2 の現在のポートに置き換え、**1200 bps リセット**を送信します：

```powershell
.\.venv\Scripts\python.exe -c "import serial,time; s=serial.Serial('COM5',1200,timeout=0.2); s.dtr=True; time.sleep(0.5); s.dtr=False; s.close(); time.sleep(2)"
.\.venv\Scripts\python.exe -m serial.tools.list_ports
```

ポートを再確認します。以下の `COM5` を X2 が現在使用しているポートに置き換え、書き込みます：

```powershell
.\.venv\Scripts\python.exe -m esptool --chip esp32s3 --port COM5 --baud 460800 --before usb-reset write-flash --erase-all 0x0 x2.factory.bin
```

</TabItem>
<TabItem value="linux-macos" label="Linux / macOS">

esptool をインストールし、シリアルポートを一覧表示します：

```bash
python3 -m venv .venv
./.venv/bin/python -m pip install --upgrade "esptool>=5,<6"
./.venv/bin/python -m serial.tools.list_ports
```

Ubuntu/Debian で、最初のコマンドで `python3-venv` がないと報告された場合は、`sudo apt install python3-venv` でインストールします。

`/dev/ttyACM0` を X2 の現在のポートに置き換えます。macOS では、対応する `/dev/cu.usbmodem...` ポートを使用します。**1200 bps リセット**を送信し、ポートを再度一覧表示します：

```bash
./.venv/bin/python -c "import serial,time; s=serial.Serial('/dev/ttyACM0',1200,timeout=0.2); s.dtr=True; time.sleep(0.5); s.dtr=False; s.close(); time.sleep(2)"
./.venv/bin/python -m serial.tools.list_ports
```

以下の `/dev/ttyACM0` を X2 が現在使用しているポートに置き換え、書き込みます：

```bash
./.venv/bin/python -m esptool --chip esp32s3 --port /dev/ttyACM0 --baud 460800 --before usb-reset write-flash --erase-all 0x0 x2.factory.bin
```

Linux で権限エラーが報告された場合は、[Linux USB アクセス](/ja/x2_get_started_for_meshtastic/#Linux-USB-アクセス)に従ってください。

</TabItem>
</Tabs>

esptool に **`Hash of data verified`** と表示され、処理が完了するまで USB を接続したままにしてください。Power と Return の両方を離した状態で X2 を再起動し、LoRa の地域とチャンネルを再設定します。

esptool に **No serial data received** と表示された場合は、別のアプリケーションがポートを使用していないか確認し、1200 bps でのリセットを再度実行して、新たに認識されたポートを選択してください。転送速度を下げるだけでは、X2 はダウンロードモードになりません。

ソフトウェアリセットを使用できない場合は、[手動でダウンロードモードに入り](/ja/x2_get_started_for_meshtastic/#手動でダウンロードモードに入る)、ポートを再確認してください。必要なリセット操作は、インストールされているファームウェアとハードウェアのリビジョンによって異なる場合があります。

接続は確立されるものの書き込みが繰り返し失敗する場合は、`--baud 115200` を指定して書き込みコマンドを再実行してください。

### 他のノードで自分の位置がずれて表示されるのはなぜですか？

これは想定された動作であり、GPS やハードウェアの故障ではありません。各チャンネルには **Position precision** 設定があり、デフォルトは **13 ビット**です。この設定では、ブロードキャストするすべての位置が約 ±2.9 km のグリッドに丸められます（共有チャンネルのプライバシー保護のためのデフォルト設定）。一方、自分のデバイスには Bluetooth 経由で完全な精度の測位結果が表示されるため、自分の位置は正確に見えますが、他のノードにはずれて表示されます。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-off.png" alt="Precise location off, slider at ±2.9 km" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

完全な精度で送信するには、**すべての**デバイスでこの設定を有効にします：

1. Meshtastic アプリで **Channels** を開き、対象のチャンネルをタップします。
2. **Precise location** をオンにします（精度が 32、つまり完全な精度に設定されます）。
3. 各デバイスで繰り返します。この設定は送信側で有効になります。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-on.jpg" alt="Precise location on (full precision)" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

CLI を使用する場合：`meshtastic --ch-set module_settings.position_precision 32 --ch-index 0`

**注（ファームウェア 2.8 以降）：**公開チャンネル（キーなし、デフォルトキー、または 1 バイトのキー）は 15 ビット（約 729 m）に制限されます。完全な精度を使用するには、**ランダムキーを使用したプライベートチャンネル**を使用してください。

## 技術サポートと製品に関するディスカッション

<p style={{textAlign: 'center'}}>
  <a href="https://www.facebook.com/groups/1755190828846458" target="_blank" rel="noopener noreferrer">
    <img
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BannerQRCode_FBNew.jpg"
      alt="Join the Seeed Studio Meshtastic community on Facebook"
      style={{width: '90%', maxWidth: '800px', height: 'auto'}}
      loading="lazy"
    />
  </a>
</p>

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum" aria-label="Seeed Studio technical forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email" aria-label="Contact Seeed Studio support"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord" aria-label="Seeed Studio Discord community"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion" aria-label="Seeed Studio Wiki discussion"></a>
</div>
