---
description: このガイドでは、Wio Tracker L2 Pro に EasySkyMesh ファームウェアを書き込み、低消費電力の MeshCore ネットワークや IoT アプリケーション向けに省電力機能を設定する方法を説明します。
title: 省電力
keywords:
  - MeshCore
  - EasySkyMesh
  - Wio Tracker L2 Pro
  - 省電力
  - 低消費電力
  - LoRa メッシュ
  - IoT ファームウェア
image: https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/L2Pro/Easyskymesh/Easyskymesh.png
slug: /easyskymesh_wio_tracker_l2_pro
sku: 100029766
sidebar_position: 1
last_update:
  date: 12/29/2026
  author: Michelle Huang
createdAt: 2026-12-29T00:00:00.000Z
updatedAt: '2026-12-29'
url: https://wiki.seeedstudio.com/ja/easyskymesh_wio_tracker_l2_pro/
---

# Wio Tracker L2 Pro 向け EasySkyMesh IoT ファームウェア

[EasySkyMesh](https://github.com/IoTThinks/EasySkyMesh) は、[MeshCore](https://meshcore.io/) に電源管理とセンサーデータの報告機能を追加します。Wio Tracker L2 Pro では、スマートフォンやコンピューターと無線機を使用したり、リピーターとしてパケットを中継したり、共有チャットルームをホストしたりできます。

![タッチスクリーンとアンテナを備えた Wio Tracker L2 Pro のハードウェア](https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/L2Pro/Easyskymesh/Easyskymesh.png)

## ファームウェアの書き込み

### ハードウェアの準備

- LoRa アンテナを接続した [Wio Tracker L2 Pro](https://wiki.seeedstudio.com/ja/meshtastic_wio_tracker_l2_intro/)
- USB Type-C データケーブル
- デスクトップ版 Chrome または Edge を実行できるコンピューター

書き込む前に、現在の設定をエクスポートしてください。Meshtastic から切り替えると、既存のファームウェアは置き換えられます。[Meshtastic に戻す](https://wiki.seeedstudio.com/ja/get_started_with_meshtastic_wio_tracker_l2/)予定がある場合は、設定のコピーを保管してください。

### EasySkyMesh ファームウェアの選択とビルド

1. [EasySkyMesh Build & Flash](https://easyskymesh.com/) を開きます。
2. **Release** を **PowerSaving-v18** に設定します。すべてのターゲットを表示するには、**Built only** と **In progress** のチェックを外します。
3. **Target** に `Wio_Tracker_L2` と入力します。必要に応じて **wio-tracker-l2** を展開します。
4. 表から目的の行を選び、その行の **Build** をクリックします。ビルドが完了するまで待ちます。

| 目的 | ターゲット |
| --- | --- |
| Bluetooth Low Energy でスマートフォンを接続する | `Wio_Tracker_L2_companion_radio_ble` |
| USB でコンピューターを接続する | `Wio_Tracker_L2_companion_radio_usb` |
| ノード間でパケットを中継する | `Wio_Tracker_L2_repeater` |
| グループチャットをホストする | `Wio_Tracker_L2_room_server` |

![EasySkyMesh で PowerSaving-v18 の下に表示された 4 つの Wio Tracker L2 ターゲット](https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/L2Pro/Easyskymesh/l2-targets.png)

### USB 経由での書き込み

1. L2 Pro をコンピューターに接続します。デバイスを使用しているシリアルモニターをすべて閉じます。
2. 完了したビルドの **Flash** をクリックします。初めてインストールする場合や、別のファームウェア系統から切り替える場合は、新規インストールのオプションを選択します。同じ役割の互換性のある更新を行う場合は、アップグレードのオプションを選択し、**Erase device** のチェックを外したままにします。
3. ブラウザーの選択画面で L2 Pro のシリアルポートを選び、**Connect** をクリックします。書き込みツールに成功と表示されるまで、ケーブルを接続したままにします。
4. デバイスが自動的に再起動しない場合は、手動で再起動します。

#### 別の方法：MeshCore Web Flasher

ESP32-S3 ビルドをダウンロードした場合は、[MeshCore Web Flasher](https://meshcore.io/flasher) を開き、**Custom Firmware** を選択します。

![MeshCore Web Flasher のデバイス一覧にある Custom Firmware の項目](https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/L2Pro/Easyskymesh/Choose_Custom_Firmware_MeshCore_EasySkyMesh.png)

新規インストールの場合は `freshInstall-merged.bin` で終わる L2 ファイルを、互換性のあるアップグレードの場合は `upgrade.bin` で終わるファイルを選択します。**Flash** をクリックする前に、ファイル名に記載されたボードと役割を確認します。USB シリアルポートを選択し、完了するまで待ちます。

### インストールの確認

コンパニオンの場合は、[MeshCore アプリ](https://app.meshcore.nz/)を開き、選択した接続方式で接続します。リピーターまたはルームサーバーの場合は、デバイスのコンソールを開いて `powersaving` を実行し、ファームウェアが応答することを確認します。

送信する前に、お住まいの地域で許可されている無線プリセットを選択します。別の MeshCore ノードでも同じプリセットを使用します。BLE または USB コンパニオンの場合は、テストメッセージを送信し、もう一方のノードが受信することを確認します。

## 省電力

PowerSaving を新規インストールすると、省電力はデフォルトで有効になります。アップグレードでは以前の設定が保持される場合があります。変更する前に現在の状態を確認してください。

### コンパニオンファームウェア

コンパニオンで PowerSaving CLI を使用できる場合は、次のコマンドでバランスの取れた受信プロファイルを選択します。

```text
set radio.rxps balanced
```

現場でこの設定を使用する前に、画面がアイドル状態のときにメッセージを受信できるかテストしてください。

### リピーターおよびルームサーバーのファームウェア

ノードの管理コンソールを開きます。リモートで管理する場合は、まず管理者としてサインインします。

![MeshCore リピーターの管理コンソールを開く](https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/L2Pro/Easyskymesh/EasySkyMesh_Powersaving_On.png)

次のコマンドを実行して、現在の状態を確認します。

```text
powersaving
```

省電力が無効になっている場合は、有効にしてから再度確認します。

```text
powersaving on
powersaving
```

応答で省電力が有効と表示されることを確認します。再起動後にもう一度確認し、ノードが引き続きパケットを中継するか、ルームを提供することを確認します。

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

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion"></a>
</div>
