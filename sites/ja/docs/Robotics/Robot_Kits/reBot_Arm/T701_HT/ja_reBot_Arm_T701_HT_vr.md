---
title: reBot Arm T701 HT の VR 遠隔操作
sidebar_label: VR 遠隔操作
description: USB または WiFi 経由で VR コントローラーを使って reBot Arm T701 HT を操作し、コントローラーデータを確認して、エンドエフェクターの姿勢追従とグリッパー制御を行います。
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
  date: 12/22/2026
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

左右の VR コントローラーを使って対応する T701 HT のアームを操作し、エンドエフェクターの姿勢追従やグリッパー制御を行います。ヘッドセットのブラウザーは WebXR を通じてコントローラーデータを読み取り、WebSocket 経由でコンピューターに送信します。その後、ストリームサーバーが UDP 経由で双腕コントローラーにデータを転送します。

:::note[対応デバイス]

このデモは Quest と Pico 4 の両方のヘッドセットでテストされ、動作が確認されています。どちらも WebXR 対応のヘッドセットブラウザーを使用し、WebXR → WebSocket → UDP の経路で接続します。以下の手順では Quest を例に、USB 接続と WiFi 接続の両方を説明します。

:::

:::warning[Pico のプレイエリアと向きに関する要件]

Pico を使用する場合は、ヘッドセットで設定した VR プレイエリア内に留まり、ヘッドセットの電源を入れたときと同じ方向を向いてください。このエリアの外に立ったり、異なる方向を向いたりすると、関節の対応付けが正しく行われません。遠隔操作を開始する前に、位置と向きの両方を確認してください。

:::

<section className="section-card">

## 環境と接続

[クイックスタート](https://wiki.seeedstudio.com/ja/rebot_t701_ht_getting_started/#SDKをインストール)に従って SDK をインストールし、関節とグリッパーのフィードバックを確認して、ゼロ位置を検証します。左アームを CAN1 に、右アームを CAN2 に接続します。

VR ヘッドセットと両方のコントローラーを用意します。USB モードでは USB データケーブルも必要です。WiFi モードでは、ヘッドセットとコンピューターを同じ LAN に接続する必要があります。

以下のコマンドを SDK のルートディレクトリから実行します。新しいターミナルを開くたびに、そのディレクトリに移動して `t701-ht` 環境を有効にします。

```bash
conda activate t701-ht
```

### 接続を確認する

USB または WiFi を選択し、ストリーム UI を起動する前に、そのモードの確認を完了してください。

<Tabs defaultValue="usb" groupId="t701-vr-connection">
<TabItem value="usb" label="USB（有線）">

Ubuntu では、必要に応じて `sudo apt install adb` で ADB をインストールします。ヘッドセットで開発者モードと USB デバッグを有効にし、USB データケーブルでコンピューターに接続してから、次のコマンドを実行します。

```bash
adb devices
```

ステータスが `unauthorized` の場合は、ヘッドセットで USB デバッグを許可し、`adb devices` を再実行します。ステータスが `device` になったら続行します。

</TabItem>
<TabItem value="wifi" label="WiFi（無線）">

ヘッドセットとコンピューターを同じ LAN に接続します。WiFi モードでは USB ケーブルや ADB は必要ありません。

Ubuntu では、必要に応じて `sudo apt install openssl` で OpenSSL をインストールします。次に、コンピューターの LAN IP アドレスと OpenSSL のバージョンを確認します。

```bash
hostname -I
openssl version
```

ヘッドセットと共有している LAN 上のコンピューターの IP アドレスを控えます。Docker や VPN インターフェースなどの仮想アダプターのアドレスは無視してください。

</TabItem>
</Tabs>

</section>

<section className="section-card">

## ストリーミングを開始する

同じターミナルでストリーム UI を起動します。

```bash
python Quest_controller_stream/quest_stream_tui.py
```

上下キーで項目を選択し、左右キーで調整します。`E` でアドレスやポートを編集し、Enter キーでボタンを実行します。初期設定は WiFi / 8080 で、UI は設定を保存します。モードを切り替える場合は、まず **Stop Server** を選択し、該当するタブに示されたモードとポートを設定します。

<Tabs defaultValue="usb" groupId="t701-vr-connection">
<TabItem value="usb" label="USB（有線）">

#### ストリーム設定

| 設定 | 値 |
| --- | --- |
| モード | USB |
| HTTPS を強制 | 偽 |
| HTTP ホスト / ポート | 0.0.0.0 / 8080 |
| WS ホスト / ポート | 0.0.0.0 / 8765 |
| UDP IP / ポート | 127.0.0.1 / 5005 |
| 検証ポート | 5005 |

#### 起動してページを開く

**Start Server** を選択します。プログラムは `adb reverse` を使用して、ヘッドセットのポート 8080 と 8765 をコンピューターに転送します。ヘッドセットのブラウザーで次の URL を開きます：

```text
http://localhost:8080/index.html?ws=ws://localhost:8765
```

ページの WebSocket 入力欄に `ws://localhost:8765` を設定します。USB モードは **HTTP / WS** を使用し、HTTPS 証明書は必要ありません。ここでは `localhost` が USB 転送を通じてコンピューターに接続します。

#### コマンドラインからの起動（任意）

ストリーム UI を使用しない場合は、SDK のルートディレクトリから次のコマンドを実行します。UI から起動したサーバーと同時に実行しないでください：

```bash
python Quest_controller_stream/start_stream_server.py --http-host 0.0.0.0 --http-port 8080 --ws-host 0.0.0.0 --ws-port 8765 --udp-ip 127.0.0.1 --udp-port 5005 --adb auto
```

</TabItem>
<TabItem value="wifi" label="WiFi（無線）">

#### ストリーム設定

| 設定 | 値 |
| --- | --- |
| モード | WiFi |
| HTTPS を強制 | 真 |
| HTTP ホスト / ポート | 0.0.0.0 / 8080 |
| WS ホスト / ポート | 0.0.0.0 / 8765 |
| UDP IP / ポート | 127.0.0.1 / 5005 |
| 検証ポート | 5005 |
| 証明書ファイル | .certs/quest-controller.crt |
| 鍵ファイル | .certs/quest-controller.key |

#### 起動してページを開く

**Start Server** を選択します。WiFi モードは **HTTPS / WSS** を使用します。証明書と秘密鍵がない場合、プログラムは OpenSSL で自己署名証明書を生成します。

UI に表示された WiFi の URL をヘッドセットのブラウザーで開き、コンピューターの実際の LAN IP が使用されていることを確認します。例えば、コンピューターの IP が `192.168.1.100` の場合：

```text
https://192.168.1.100:8080/index.html?ws=wss://192.168.1.100:8765
```

例の IP をコンピューターの実際の IP に置き換えます。初回アクセス時は、ブラウザーで自己署名証明書の警告に対応し、ページを再読み込みします。WebSocket 入力欄には `localhost` や `ws://` ではなく、`wss://ACTUAL_COMPUTER_IP:8765` を設定します。

HTTP ホストと WS ホストの値 `0.0.0.0` は待ち受けアドレスであり、ヘッドセットで開くアドレスではありません。ストリームサーバーと双腕コントローラーを同じコンピューターで実行する場合、UDP の送信先は `127.0.0.1:5005` のままです。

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
| WebSocket | 接続済み |
| XR | 実行中 |
| 両方のコントローラー | 追跡中 |

ページは保存された WebSocket 設定を復元します。モードを切り替えた後は、入力欄のプロトコル、IP、ポートが選択したタブと一致していることを確認し、設定を保存します。

</section>

<section className="section-card">

## コントローラーデータを確認する

コンピューターのストリーム UI で **Start Verify** を選択します。両方のコントローラーを動かし、パケット数が増加し、姿勢とボタンのデータが操作に応じて変化することを確認します。

次に **Stop Verify** を選択します。サーバー、選択した USB または WiFi 接続、およびヘッドセットの XR ストリームは実行したままにします。検証機能と双腕コントローラーは同じ UDP ポート 5005 を使用するため、同時に受信できません。

| ターミナルのキー | 機能 |
| --- | --- |
| `1` / `2` / `3` / `4` | Controls、Left Hand、Right Hand、Logs を開きます。 |
| `Tab` | ページを切り替えます。 |
| `Q` | ストリームサーバーを停止し、UI を終了します。 |

</section>

<section className="section-card">

## 双腕制御を開始する

:::warning[開始前に動作範囲を確保する]

検証機能と、UDP 5005 を使用するその他の受信プログラムを停止します。**両側の追跡が有効でなくても、また Squeeze を押していなくても、最初のコントローラーパケットがデコードされるとすぐに初期化が始まる場合があります。** 通常の起動時は左アームが先に動き、次に右アームが動きます。J7 モーターの初期目標値は左が `+π/2` rad、右が `−π/2` rad です。

起動前にロボットを固定し、搭載物を取り外して、動作経路と復帰経路を確保してください。セットアップが途中で失敗した場合でも、終了処理によって初期化済みのアームに原点復帰コマンドが送信されることがあります。ロボットのそばで監視し、挟まれるおそれのある箇所に近づかないでください。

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
| プライマリボタンを押す（Quest コントローラーの左は X、右は A。ターミナルではどちらも A と表示） | そのアームを今回の実行時の初期関節角度に滑らかに戻します。 |
| 制御ターミナルで `Ctrl+C` を押す | MIT モードで関節と接続されたグリッパーをゼロ位置に戻すことを試み、その後ブレーキを要求します。原点復帰中にもう一度 `Ctrl+C` を押すと、復帰を中断してブレーキを要求します。 |

VR の原点復帰では、フィードバックが届き続けているものの関節やグリッパーがゼロ位置に到達できない場合、固定のタイムアウトはありません。各アームの原点復帰結果と実際の位置を確認してください。コントローラーの終了後、ストリーミング画面で `Q` を押してサーバーを停止し、終了します。

</section>

<section className="section-card">

## トラブルシューティング

| 症状 | 確認事項と対処 |
| --- | --- |
| USB のページが開かない | USB デバッグの許可、`adb devices` でのデバイスステータスが `device` であること、ストリームサーバーが実行中であることを確認します。`http://localhost:8080` を使用します。 |
| WiFi のページが開かない | ヘッドセットとコンピューターが同じ LAN に接続されていることを確認します。`https://ACTUAL_COMPUTER_IP:8080` を使用し、証明書の警告に対応して、コンピューターがポート 8080 と 8765 への接続を許可していることを確認します。 |
| WebSocket が接続中と再接続中を繰り返す | USB では HTTPS の強制を無効にして `ws://localhost:8765` を使用し、WiFi では `wss://ACTUAL_COMPUTER_IP:8765` を使用します。ページが別のモードの設定を復元していないか確認します。 |
| UDP 5005 にバインドできない | 検証機能、`udp_receiver_test.py`、またはそのポートを使用している別の受信プログラムを停止します。 |
| 10 秒以内にデコード可能なコントローラーパケットが届かない | プログラムはアームの初期化前に終了します。Start XR Stream、WebSocket 接続、UDP 送信先 `127.0.0.1:5005` を確認します。起動前に、両方のコントローラーが追跡中と表示されていることも確認します。 |
| 片方のアームが追従しなくなる | 追跡中、最新のパケットが 250 ms より古い場合や姿勢が無効な場合、プログラムは位置の保持を要求します。直ちに Squeeze を離してください。押し続けると、追跡の回復時に動作が自動的に再開する場合があります。 |
| 設定のリセット後に接続モードが変わる | Reset Defaults または保存済み設定の削除により、WiFi / 8080 に戻ります。選択したタブのモードとポートを再設定してください。モードを切り替えてもポートは自動的にリセットされません。 |

</section>

<section className="section-card">

## デスクトップ UI（オプション）

デスクトップ UI（`Quest_controller_stream/quest_stream_ui.py`）は、`requirements.txt` に含まれる `PyQt5` を使用し、独自の `.quest_stream_ui.json` を保存します。デスクトップ UI で、同じ USB または WiFi のプロトコルとアドレスを別途設定してください。

</section>

</div>
