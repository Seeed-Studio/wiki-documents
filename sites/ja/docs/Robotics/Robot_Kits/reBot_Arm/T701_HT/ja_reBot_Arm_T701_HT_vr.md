---
title: reBot Arm T701 HT の VR 遠隔操作
sidebar_label: VR 遠隔操作
description: VR コントローラーを使って USB または WiFi 経由で reBot Arm T701 HT を操作し、コントローラーデータの確認、エンドエフェクターの姿勢追従、グリッパーの制御を行います。
keywords:
  - reBot
  - T701 HT
  - VR
  - Quest
  - Pico
  - 双腕遠隔操作
  - WebXR
slug: /rebot_t701_ht_vr
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp
aliases:
  - /rebot_t701_ht_quest
translation:
  skip: [zh-CN]
last_update:
  date: 12/17/2026
  author: liujunjie
createdAt: '2026-11-19'
url: https://wiki.seeedstudio.com/ja/rebot_t701_ht_vr/
updatedAt: '2026-12-17'
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# reBot Arm T701 HT の VR 遠隔操作

<div className="rebot-page">

<div align="center">
  <img
    width={800}
    height={586}
    style={{ height: 'auto', aspectRatio: '800 / 586', objectFit: 'contain', backgroundColor: '#000' }}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp"
    alt="reBot Arm T701 HT bimanual robot"
  />
</div>

<GitHubStarButton
  owner="Seeed-Projects"
  repo="reBot-Arm-T701-SDK"
  fallbackCount={0}
  ariaLabel="Star T701-HT SDK on GitHub"
/>

左右の VR コントローラーを使って、対応する T701 HT のアームを操作します。エンドエフェクターの姿勢追従とグリッパーの制御も可能です。ヘッドセットのブラウザーは WebXR を通じてコントローラーデータを読み取り、WebSocket 経由でコンピューターに送信します。その後、ストリームサーバーが UDP 経由で双腕コントローラーに転送します。

:::note[対応デバイス]

このデモは Quest と Pico 4 の両方のヘッドセットで動作確認済みです。どちらも WebXR 対応のヘッドセットブラウザーを使用し、WebXR → WebSocket → UDP の経路で接続します。以下の手順では Quest を例に、USB 接続と WiFi 接続の両方を説明します。

:::

:::warning[Pico のプレイエリアと向きに関する要件]

Pico を使用する際は、ヘッドセットで設定した VR プレイエリア内にとどまり、ヘッドセットの電源を入れたときと同じ方向を向いてください。エリア外に立ったり、異なる方向を向いたりすると、関節の対応付けが正しく行われません。遠隔操作を始める前に、位置と向きの両方を確認してください。

:::

<section className="section-card">

## 環境と接続

[クイックスタート](https://wiki.seeedstudio.com/ja/rebot_t701_ht_getting_started/#SDKをインストール)に従って SDK をインストールし、関節とグリッパーのフィードバックを確認して、ゼロ位置を検証します。左アームを CAN1 に、右アームを CAN2 に接続します。

VR ヘッドセットと両方のコントローラーを用意します。USB モードでは USB データケーブルも必要です。WiFi モードでは、ヘッドセットとコンピューターを同じ LAN に接続する必要があります。

以下のコマンドは SDK のルートディレクトリから実行します。新しいターミナルを開くたびに、そのディレクトリに移動して `t701-ht` 環境を有効にしてください。

```bash
conda activate t701-ht
```

</section>

<section className="section-card">

## ストリーミングの開始

最初のターミナルで、ストリーム UI を起動します：

```bash
python Quest_controller_stream/quest_stream_tui.py
```

上下キーで項目を選択し、左右キーで調整します。`E` でアドレスやポートを編集し、Enter キーでボタンを実行します。初期設定は WiFi / 8080 で、UI は設定を保存します。モードを切り替えるときは、まず **Stop Server** を選択し、該当するタブに示されたモードとポートを設定します。

<Tabs defaultValue="usb" groupId="t701-vr-connection">
<TabItem value="usb" label="USB（有線）">

#### 接続と設定

ヘッドセットで開発者モードを有効にし、USB データケーブルで SDK を実行しているコンピューターに接続して、ヘッドセットで USB デバッグを許可します。別のターミナルで接続を確認します：

```bash
adb devices
```

デバイスのステータスが `device` と表示される必要があります。`unauthorized` と表示される場合は、ヘッドセットで許可を確認してください。Ubuntu で `adb` がインストールされていない場合は、`sudo apt install adb` でインストールします。

ストリーム UI を次のように設定します：

| 設定 | 値 |
| --- | --- |
| Mode | USB |
| Force HTTPS | False |
| HTTP Host / Port | 0.0.0.0 / 8080 |
| WS Host / Port | 0.0.0.0 / 8765 |
| UDP IP / Port | 127.0.0.1 / 5005 |
| Verify Port | 5005 |

#### 起動とページを開く

**Start Server** を選択します。プログラムは `adb reverse` を使用して、ヘッドセットのポート 8080 と 8765 をコンピューターに転送します。ヘッドセットのブラウザーで次の URL を開きます：

```text
http://localhost:8080/index.html?ws=ws://localhost:8765
```

ページの WebSocket 入力欄に `ws://localhost:8765` を設定します。USB モードは **HTTP / WS** を使用し、HTTPS 証明書は不要です。ここでは `localhost` が USB 転送を通じてコンピューターに接続します。

#### コマンドラインからの起動（任意）

ストリーム UI を使用しない場合は、SDK のルートディレクトリから次のコマンドを実行します。UI から起動したサーバーと同時に実行しないでください：

```bash
python Quest_controller_stream/start_stream_server.py --http-host 0.0.0.0 --http-port 8080 --ws-host 0.0.0.0 --ws-port 8765 --udp-ip 127.0.0.1 --udp-port 5005 --adb auto
```

</TabItem>
<TabItem value="wifi" label="WiFi（無線）">

#### 接続と設定

ヘッドセットと SDK を実行しているコンピューターを同じ LAN に接続します。このモードでは USB ケーブル、ADB、USB デバッグの許可は不要です。

コンピューターで LAN の IP アドレスを調べ、OpenSSL を確認します：

```bash
hostname -I
openssl version
```

Docker や VPN アダプターのアドレスではなく、その LAN 上のコンピューターの実際の IP アドレスを使用してください。Ubuntu で OpenSSL がインストールされていない場合は、`sudo apt install openssl` でインストールします。

ストリーム UI を次のように設定します：

| 設定 | 値 |
| --- | --- |
| Mode | WiFi |
| Force HTTPS | True |
| HTTP Host / Port | 0.0.0.0 / 8080 |
| WS Host / Port | 0.0.0.0 / 8765 |
| UDP IP / Port | 127.0.0.1 / 5005 |
| Verify Port | 5005 |
| Cert File | .certs/quest-controller.crt |
| Key File | .certs/quest-controller.key |

#### 起動とページを開く

**Start Server** を選択します。WiFi モードは **HTTPS / WSS** を使用します。証明書と秘密鍵がない場合、プログラムは OpenSSL を使用して自己署名証明書を生成します。

UI に表示された WiFi の URL がコンピューターの実際の LAN IP アドレスを使用していることを確認し、ヘッドセットのブラウザーで開きます。例えば、コンピューターの IP アドレスが `192.168.1.100` の場合：

```text
https://192.168.1.100:8080/index.html?ws=wss://192.168.1.100:8765
```

例の IP アドレスをコンピューターの実際の IP アドレスに置き換えてください。初回アクセス時は、ブラウザーで自己署名証明書の警告に対応し、ページを再読み込みします。WebSocket 入力欄には `localhost` や `ws://` ではなく、`wss://ACTUAL_COMPUTER_IP:8765` を設定します。

HTTP Host と WS Host の値である `0.0.0.0` は待ち受けアドレスであり、ヘッドセットで開くアドレスではありません。ストリームサーバーと双腕コントローラーを同じコンピューターで実行する場合、UDP の送信先は `127.0.0.1:5005` のままです。

#### コマンドラインからの起動（任意）

ストリーム UI を使用しない場合は、SDK のルートディレクトリから次のコマンドを実行します。UI から起動したサーバーと同時に実行しないでください。`--adb never` は ADB 転送を無効にし、HTTPS / WSS を自動的に有効にします。

```bash
python Quest_controller_stream/start_stream_server.py --http-host 0.0.0.0 --http-port 8080 --ws-host 0.0.0.0 --ws-port 8765 --udp-ip 127.0.0.1 --udp-port 5005 --adb never
```

</TabItem>
</Tabs>

選択したモードで接続したら、ヘッドセットのページで **Start XR Stream** を選択します。次のステータス値を確認します：

| ページのステータス | 期待される値 |
| --- | --- |
| WebSocket | Connected |
| XR | Running |
| 両方のコントローラー | Tracking |

ページは保存された WebSocket 設定を復元します。モードを切り替えた後は、入力欄のプロトコル、IP アドレス、ポートが選択したタブと一致していることを確認し、設定を保存します。

</section>

<section className="section-card">

## コントローラーデータの確認

コンピューターのストリーム UI で **Start Verify** を選択します。両方のコントローラーを動かし、パケット数が増加し、姿勢とボタンのデータが操作に応じて変化することを確認します。

次に **Stop Verify** を選択します。サーバー、選択した USB または WiFi 接続、ヘッドセットの XR ストリームは実行したままにします。検証機能と双腕コントローラーは同じ UDP ポート 5005 を使用するため、同時に受信できません。

| ターミナルのキー | 機能 |
| --- | --- |
| `1` / `2` / `3` / `4` | Controls、Left Hand、Right Hand、Logs を開きます。 |
| `Tab` | ページを切り替えます。 |
| `Q` | ストリームサーバーを停止し、UI を終了します。 |

</section>

<section className="section-card">

## 双腕制御の開始

:::warning[開始前に動作範囲を確保してください]

検証機能と、UDP ポート 5005 を使用するその他の受信プログラムを停止します。両方のコントローラーが有効なデータを送信すると、アーム選択の確認なしに、左アーム、右アームの順に動きます。開始前にロボットを固定し、搭載物を取り外して、動作経路と復帰経路に障害物がないことを確認してください。ロボットのそばで監視し、挟まれるおそれのある箇所に近づかないでください。

:::

2 つ目のターミナルで、SDK のルートディレクトリから実行します：

```bash
conda activate t701-ht
cd scripts
python t701_ht_vr_dual_cartesian_qp_control.py
```

両方のアームが開始姿勢に到達し、ターミナルに `开始控制`（制御開始）と表示されるまで待ちます。

| 入力 | ロボットの動作 |
| --- | --- |
| 左右いずれかのコントローラーの **Squeeze** を押し続ける | 対応するアームがコントローラーの姿勢に追従します。 |
| **Squeeze** を離す | 現在の位置を保持します。 |
| Squeeze を押しながら **Trigger** を操作する | 対応するグリッパーを開閉します。 |
| プログラム内で A と表示されるプライマリボタンを押す | そのアームを今回の実行時の初期関節角度に滑らかに戻します。 |
| 制御用ターミナルで `Ctrl+C` を押す | MIT モードでアームをゼロ位置に戻し、モーターを停止します。終了処理が完了するまで待ってください。 |

コントローラーの終了後、ストリーム UI で `Q` を押してサーバーを停止し、終了します。

</section>

<section className="section-card">

## トラブルシューティング

| 症状 | 確認事項と対処方法 |
| --- | --- |
| USB のページが開かない | USB デバッグが許可されていること、`adb devices` でデバイスのステータスが `device` であること、ストリームサーバーが実行中であることを確認します。`http://localhost:8080` を使用します。 |
| WiFi のページが開かない | ヘッドセットとコンピューターが同じ LAN に接続されていることを確認します。`https://ACTUAL_COMPUTER_IP:8080` を使用し、証明書の警告に対応して、コンピューターがポート 8080 と 8765 への接続を許可していることを確認します。 |
| WebSocket が Connecting と Reconnecting を繰り返す | USB では Force HTTPS を無効にして `ws://localhost:8765` を使用し、WiFi では `wss://ACTUAL_COMPUTER_IP:8765` を使用します。ページが別のモードの設定を復元していないか確認します。 |
| UDP ポート 5005 にバインドできない | 検証機能、`udp_receiver_test.py`、またはそのポートを使用している別の受信プログラムを停止します。 |
| 10 秒以内に両方のコントローラーから有効なデータを受信できない | プログラムはアームを初期化する前に終了します。両方のコントローラーのトラッキングを確認し、Start XR Stream を選択して、WebSocket 接続と UDP の送信先が `127.0.0.1:5005` であることを確認します。 |
| 片方のアームが追従しなくなる | コントローラーからの更新が 250 ミリ秒を超えて途絶えると、プログラムはその側の追従を停止し、アームに位置を保持するよう指示します。Squeeze を離し、トラッキングが回復するのを待ってから再び押し続けてください。 |
| 設定をリセットすると接続モードが変わる | Reset Defaults または保存済み設定の削除により、WiFi / 8080 に戻ります。選択したタブのモードとポートを再設定してください。モードを切り替えてもポートは自動的にリセットされません。 |

</section>

<section className="section-card">

## デスクトップ UI（オプション）

デスクトップ UI は `Quest_controller_stream/quest_stream_ui.py` です。オプションの依存パッケージ `PyQt5` が必要で、別の設定ファイル `.quest_stream_ui.json` を使用します。USB と WiFi のプロトコルおよびアドレスには同じ要件が適用されます。デスクトップ UI で個別に設定してください。

</section>

</div>
