---
description: XIAO ESP32-C3 Bus Servo Adapter と Wi-Fi UDP 経由の micro-ROS を使用して、SO-ARM101 フォロワー向けの低遅延ワイヤレス ROS 2 遠隔操作リンクを構築します。
title: XIAO による SO-101 のワイヤレス遠隔操作
keywords:
  - Seeed SO-101
  - LeRobot SO-101
  - SO-ARM101
  - XIAO ESP32-C3
  - micro-ROS
  - ROS 2
  - LeRobot
  - 遠隔操作
  - ロボティクス
image: https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp
slug: /soarm101_xiao_microros_wireless_teleoperation
last_update:
  date: 09/20/2026
  author: linao681
createdAt: '2026-07-24'
updatedAt: '2026-11-24'
url: https://wiki.seeedstudio.com/ja/soarm101_xiao_microros_wireless_teleoperation/
---

import '/src/css/rebot-wiki-style.css';
import '/src/css/soarm101-pinocchio-style.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# XIAO ESP32-C3 と micro-ROS による SO-ARM101 の有線・無線遠隔操作

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp" width={800} height={600} style={{height: 'auto'}} alt="SO-ARM100 and SO-ARM101 robotic arm kits" />
</div>

<div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem 1rem', margin: '1.1rem 0 1.35rem'}}>

<div className="rebot-buy-button-group" style={{margin: 0}}>
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/SO-101-Assembled-Kit-Pro-p-6691.html" target="_blank" rel="noopener noreferrer">
    <span>SO-ARM101 キットを入手</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

<div className="rebot-buy-button-group" style={{margin: 0}}>
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/Bus-Servo-Driver-Board-for-XIAO-p-6413.html" target="_blank" rel="noopener noreferrer">
    <span>XIAO サーボアダプターを入手</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

</div>

:::note コミュニティからの寄稿
このチュートリアルは [@linao681](https://github.com/linao681) によるコミュニティからの寄稿です。このプロジェクトを Seeed Studio コミュニティと共有していただき、ありがとうございます！
:::

## はじめに

このチュートリアルでは、SO-ARM101 リーダーから SO-ARM101 フォロワーを制御するための、サポートされている2つの方法を説明します。

| モード | リーダーの接続 | フォロワーの接続 |
| --- | --- | --- |
| 有線リーダー | 標準の USB バスサーボドライバーボードを介してコンピューターに接続します。 | XIAO を Wi-Fi 経由で接続します。 |
| 無線リーダー | XIAO を Wi-Fi 経由で接続します。 | XIAO を Wi-Fi 経由で接続します。 |

どちらのモードでも、フォロワーは Wi-Fi UDP 経由の micro-ROS を通じて ROS 2 と通信します。無線リーダーの XIAO はリーダーの6つのアクチュエーターの位置を読み取り、読み取り専用の状態を配信します。リーダーアームに位置コマンドを書き込むことはありません。

この実装には次の機能があります。

- `/joint_states` でのフォロワーの全6関節からのフィードバック
- `/joint_command` でのフォロワーの全6関節へのコマンド
- LeRobot のリーダーからフォロワーへの関節マッピング
- 予期しない位置の急変を防ぐ起動時のハンドシェイク
- キャリブレーション、関節制限、コマンドステップ、バスの健全性のチェック
- シーケンスチェック、フィードバックのウォッチドッグ、最後のコマンドを安全に保持する動作、セッションの復旧
- コンピューターの現在の Wi-Fi アドレスを使用した実行時のエージェント検出。ホットスポットのアドレスが変わっても再書き込みは不要
- 無線リーダーが使用できない場合の診断と操作に使える有線リーダーへの切り替え
- 自動事前チェックと1つのコマンドによる遠隔操作の起動

完全なソースコードは [soarm101-drone-teleop リポジトリ](https://github.com/linao681/soarm101-drone-teleop)で公開されています。

:::note

このプロジェクトは、将来ドローンに搭載した SO-ARM101 のデモを行うために、地上でテストされたプロトタイプとして開発されました。このガイドでは、ロボットアームの通信と遠隔操作リンクのみを扱います。飛行認証を受けた制御システムや安全システムは提供しません。

:::

### 推奨セットアップ手順

<div className="rebot-page rebot-step-flow soarm-learning-path">

<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4><a href="#step-1-clone-the-project">プロジェクトをクローンする</a></h4>
<p>コードとファームウェアプロジェクトを入手します。</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4><a href="#step-2-calibrate-both-arms">両方のアームをキャリブレーションする</a></h4>
<p>使用する実機のアームをキャリブレーションします。</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4><a href="#step-3-configure-wi-fi-and-agent-discovery">Wi-Fi とエージェント検出を設定する</a></h4>
<p>コンピューターと XIAO を同じ LAN に接続します。</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">
<h4><a href="#step-4-build-and-flash-the-xiaos">ファームウェアをビルドして書き込む</a></h4>
<p>テストを行い、適切な XIAO ファームウェアを書き込みます。</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">5</span>
<div className="rebot-step-content">
<h4><a href="#step-5-start-the-micro-ros-agent-and-preflight">エージェントを起動して事前チェックを実行する</a></h4>
<p>選択したモードの ROS 2 フィードバックを確認します。</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">6</span>
<div className="rebot-step-content">
<h4><a href="#step-6-run-wired-or-dual-wireless-teleoperation">遠隔操作を開始する</a></h4>
<p>選択したリーダーモードを起動し、動作を確認します。</p>
</div>
</section>

</div>

## システム構成

```text
SO-ARM101 leader
  ├─ wireless: leader XIAO ── Wi-Fi / micro-ROS ──┐
  └─ wired: USB bus-servo driver ────────────────┤
                                                  ▼
Ubuntu 22.04 PC
  ├─ LeRobot reads the leader
  ├─ ROS 2 Humble bridge publishes /joint_command
  └─ micro-ROS Agent, UDP port 8888
              │
              │  2.4 GHz Wi-Fi LAN
              ▼
follower XIAO ESP32-C3 Bus Servo Adapter
  ├─ micro-ROS publishes /joint_states
  └─ 1 Mbps UART Sync Read/Write
              │
              ▼
SO-ARM101 follower, 6 × STS3215
```

PC と XIAO は同じローカルネットワークに接続する必要があります。デモには、スマートフォンのホットスポットまたは専用の 2.4 GHz アクセスポイントを使用できます。

## ハードウェア

| 項目 | 数量または要件 | 用途 |
| --- | --- | --- |
| SO-ARM101 リーダーとフォロワー | 各1台 | 入力用アームと制御対象のアーム。 |
| 標準 USB バスサーボドライバーボード | 1枚 | キャリブレーションと有線リーダーの接続。 |
| XIAO ESP32-C3 Bus Servo Adapter | 1枚、無線リーダーモードではさらに1枚 | フォロワーに必要です。無線リーダー用に1枚追加します。 |
| アーム用電源 | アームの定格に合ったものを2台 | リーダーとフォロワーに個別に電力を供給します。 |
| コンピューター | Ubuntu 22.04 を搭載したものを1台 | ROS 2 と micro-ROS Agent を実行します。 |
| Wi-Fi ネットワーク | 2.4 GHz のものを1つ | コンピューターと XIAO を同じ LAN に接続します。 |
| USB ケーブル | 必要に応じて | キャリブレーション、書き込み、シリアルモニタリング。 |

このリファレンスファームウェアは、モデル番号 `777` の STS3215 サーボを6個使用する標準の 5 V SO-ARM101 フォロワーでテストされています。

:::danger

- サーボケーブルを交換する前に、サーボの電源を切断してください。
- お使いの SO-ARM101 のバージョンに指定された電圧を使用してください。5 V のアームに 12 V の電源を接続しないでください。
- USB からはサーボに十分な電力を供給できません。
- 最初のテストは、緊急時に電源を確実に切断できる安定した作業台で行ってください。
- ドローンの近くでテストする場合は、プロペラを取り外してください。

:::

## ソフトウェア要件

テスト済みのホスト構成は次のとおりです。

| 項目 | テスト済みの構成 |
| --- | --- |
| オペレーティングシステム | Ubuntu 22.04 |
| ROS 2 | Humble |
| ロボティクスフレームワーク | Feetech 対応の LeRobot |
| micro-ROS 通信 | micro-ROS Agent |
| Python | 3.12 |
| ファームウェアツール | PlatformIO |

micro-ROS Agent と PlatformIO がまだ利用できない場合は、インストールしてください。

```bash
sudo snap install micro-ros-agent
python3 -m pip install --user platformio
```

続行する前に、[SO-ARM100/101 LeRobot ガイド](https://wiki.seeedstudio.com/ja/lerobot_so100m_new/)に従って LeRobot をインストールし、サーボ ID を設定してください。

<div className="rebot-step-flow">

<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">

## プロジェクトをクローンする {#step-1-clone-the-project}

<p className="rebot-step-label">ステップ 1</p>

```bash
git clone https://github.com/linao681/soarm101-drone-teleop.git
cd soarm101-drone-teleop
```

主なプロジェクトのパスは次のとおりです。

| パス | 用途 |
| --- | --- |
| `firmware/xiao_soarm/` | 無線フォロワーのファームウェア |
| `firmware/xiao_soarm_leader/` | 無線リーダーのファームウェア |
| `tools/wireless_teleoperate.py` | ROS 2 と LeRobot の遠隔操作ブリッジ |
| `tools/soarm_agent_discovery.py` | 両方の XIAO のエージェント検出 |
| `start_soarm_demo.sh` | ネットワーク、エージェント、ハードウェア、トピックの事前チェック |
| `cali/` | リーダーとフォロワーのキャリブレーションファイル |

リポジトリには、無線フォロワーと無線リーダー用の個別の PlatformIO ファームウェアプロジェクトが含まれています。これらのプロジェクトには必要な ESP32-C3 micro-ROS ライブラリが含まれているため、通常は micro-ROS をクロスコンパイルする必要はありません。

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">

## 両方のアームをキャリブレーションする {#step-2-calibrate-both-arms}

<p className="rebot-step-label">ステップ 2</p>

まず、標準の USB バスサーボドライバーを使用してフォロワーをキャリブレーションします。`/dev/ttyACM0` を正しいポートに置き換えてください。

```bash
lerobot-calibrate \
  --robot.type=so101_follower \
  --robot.port=/dev/ttyACM0 \
  --robot.id=follower_recal \
  --robot.calibration_dir="$PWD/cali"
```

次に、リーダーを接続してキャリブレーションします。

```bash
lerobot-calibrate \
  --teleop.type=so101_leader \
  --teleop.port=/dev/ttyACM0 \
  --teleop.id=leader_recal \
  --teleop.calibration_dir="$PWD/cali"
```

これにより、次のファイルが作成されます。

```text
cali/follower_recal.json
cali/leader_recal.json
```

:::warning

キャリブレーション値は個々の実機アームに固有です。リポジトリに例として含まれるキャリブレーション値を使って、別のフォロワーを制御しないでください。

:::

### フォロワーのキャリブレーション値をファームウェアにコピーする

フォロワーの XIAO は、トルクを有効にする前にサーボの EEPROM を検証します。次のファイルを開きます：

```text
firmware/xiao_soarm/src/servo_bus.cpp
```

これらの3つの配列を、お使いの `cali/follower_recal.json` の値に置き換えます：

```cpp
constexpr int16_t kHomingOffsets[kJointCount] = {
    /* homing_offset for joints 1 to 6 */
};
constexpr int16_t kRangeMin[kJointCount] = {
    /* range_min for joints 1 to 6 */
};
constexpr int16_t kRangeMax[kJointCount] = {
    /* range_max for joints 1 to 6 */
};
```

必要な順序は次のとおりです：

```text
shoulder_pan, shoulder_lift, elbow_flex,
wrist_flex, wrist_roll, gripper
```

次のコマンドは、3つの配列を正しい順序で出力します：

```bash
python3 - <<'PY'
import json

joints = [
    "shoulder_pan", "shoulder_lift", "elbow_flex",
    "wrist_flex", "wrist_roll", "gripper",
]
with open("cali/follower_recal.json", encoding="utf-8") as calibration_file:
    calibration = json.load(calibration_file)

for key in ("homing_offset", "range_min", "range_max"):
    print(key, [calibration[joint][key] for joint in joints])
PY
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">

## Wi-Fi とエージェントの検出を設定する {#step-3-configure-wi-fi-and-agent-discovery}

<p className="rebot-step-label">ステップ 3</p>

Ubuntu コンピューターと、使用するモードで必要な XIAO を同じ 2.4 GHz Wi-Fi ネットワークに接続します。有線リーダーモードではフォロワーの XIAO のみを使用し、無線リーダーモードでは両方の XIAO を使用します。XIAO のファームウェアには SSID とパスワードのみが保存されます。ランチャーと検出サービスは、実行時にコンピューターの現在のエージェントアドレスを通知します。公開ファームウェアファイルにコンピューターの IP アドレスを直接書き込まないでください。

```bash
ip -4 address
```

フォロワーのファームウェアディレクトリに移動し、非公開の設定ファイルを作成します：

```bash
cd firmware/xiao_soarm
cp src/wifi_config.example.h src/wifi_config.h
```

無線リーダーモードの場合は、`firmware/xiao_soarm_leader` でも同じ手順を繰り返します。

`src/wifi_config.h` を編集します：

```cpp
#pragma once

const char* WIFI_SSID = "YOUR_2G4_WIFI_SSID";
const char* WIFI_PASS = "YOUR_WIFI_PASSWORD";
```

リーダーのファームウェアでは、`firmware/xiao_soarm_leader/src/wifi_config.example.h` にある対応する `#define WIFI_SSID` と `#define WIFI_PASS` のプレースホルダーを使用します。

`wifi_config.h` は Git によって無視されるため、公開リポジトリにコミットしないでください。現在のランチャーはエージェント検出を使用してコンピューターの現在の Wi-Fi アドレスを通知するため、通常、ホットスポットの IP アドレスが変わっても、どちらの XIAO も再書き込みする必要はありません。

:::tip

ESP32-C3 は 2.4 GHz Wi-Fi を使用します。スマートフォンのホットスポットが両方の周波数帯に対応している場合は、互換モードまたは 2.4 GHz モードを選択してください。

:::

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">

## ファームウェアをビルドして書き込む {#step-4-build-and-flash-the-xiaos}

<p className="rebot-step-label">ステップ 4</p>

一度に1台の XIAO を USB でコンピューターに接続します。アップロードする前に、ネイティブテストと ESP32-C3 のビルドを実行します：

```bash
(cd firmware/xiao_soarm && \
  pio test -e native && \
  pio run -e seeed_xiao_esp32c3)
(cd firmware/xiao_soarm_leader && \
  pio test -e native && \
  pio run -e seeed_xiao_esp32c3)
```

テストとビルドが成功したら、選択したファームウェアをアップロードします：

```bash
cd firmware/xiao_soarm
pio run -e seeed_xiao_esp32c3 --target upload
pio device monitor -b 115200
```

無線リーダーモードの場合は、代わりに `firmware/xiao_soarm_leader` からアップロードとモニターのコマンドを実行します。

フォロワーアームに外部電源から給電します。正常に起動すると、次のようなメッセージが表示されます：

```text
Servo Ping mask: 0x3f (expected 0x3f)
Servo calibration match: YES
IP: 192.168.x.x  RSSI: -xx
Waiting for micro-ROS Agent...
```

`0x3f` は、6つすべてのサーボ ID が応答したことを意味します。キャリブレーションが一致しない場合、ファームウェアは状態を報告しますが、動作コマンドは拒否します。

書き込み後、USB ケーブルはシリアルモニタリングにのみ必要です。対応するアームの外部サーボ電源は接続したままにしてください。リーダーのファームウェアはトルクを無効にし、位置と状態のみを配信します。位置コマンドを実行するのはフォロワーのファームウェアです。

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">5</span>
<div className="rebot-step-content">

## エージェントを起動して事前チェックを実行する {#step-5-start-the-micro-ros-agent-and-preflight}

<p className="rebot-step-label">ステップ 5</p>

プロジェクトのルートから、Wi-Fi 名と LeRobot が使用する Python 実行ファイルを設定します。次に、使用するリーダーモードの事前チェックを実行します。

```bash
export SOARM_WIFI_SSID="YOUR_2G4_WIFI_SSID"
export SOARM_PYTHON="$(command -v python)"
```

```bash
source /opt/ros/humble/setup.bash
./start_soarm_demo.sh --leader wireless --check
```

この例では無線リーダーモードをチェックします。有線リーダーの場合は、`--leader wireless` を `--leader wired` に置き換えます。有線の事前チェックではリーダーの USB チェックをスキップし、起動時に実行します。

ランチャーはエージェントと検出サービスを起動し、必要な ROS 2 トピックをチェックします。XIAO がエージェントを検出すると、シリアルモニターに次のように表示されます：

```text
micro-ROS ready
```

ROS 2 インターフェースは次のとおりです：

| トピック | メッセージ型 | 方向 | 公称レート |
|---|---|---|---|
| `/joint_states` | `sensor_msgs/msg/JointState` | フォロワーから PC | 20 Hz |
| `/joint_command` | `sensor_msgs/msg/JointState` | PC からフォロワー | 最大 30 Hz |

エージェントの実行中に、別のターミナルでフィードバックを確認します。事前チェックによってエージェントが起動された場合、事前チェックの終了時にエージェントも停止します。その場合は、遠隔操作を開始してからこの確認を実行してください。

```bash
source /opt/ros/humble/setup.bash
ros2 topic echo /joint_states --once
ros2 topic hz /joint_states
```

現在姿勢の起動時ハンドシェイクが完了する前に、任意の関節値を送信しないでください。

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">6</span>
<div className="rebot-step-content">

## 遠隔操作を開始する {#step-6-run-wired-or-dual-wireless-teleoperation}

<p className="rebot-step-label">ステップ 6</p>

事前チェックに合格したら、リーダーの接続方法に応じた起動コマンドを選択します。どちらの方法でも無線フォロワーを使用します。

<Tabs defaultValue="wired">

<TabItem value="wired" label="有線リーダー">

リーダーを標準の USB バスサーボドライバー経由で接続し、安定したシリアルパスを確認します。

```bash
ls -l /dev/serial/by-id/
```

`YOUR_USB_ADAPTER` を実際のデバイス名に置き換え、有線リーダーモードを開始します。

```bash
export SOARM_LEADER_PORT="/dev/serial/by-id/YOUR_USB_ADAPTER"
./start_soarm_demo.sh --leader wired
```

</TabItem>
<TabItem value="wireless" label="無線リーダー">

リーダーに外部電源から給電し、その XIAO が設定済みの Wi-Fi ネットワークに接続されていることを確認してから、両方を無線で接続するモードを開始します。

```bash
./start_soarm_demo.sh --leader wireless
```

</TabItem>
</Tabs>

ブリッジはフォロワーの初期姿勢を読み取り、トルクを有効にする前に同じ姿勢を繰り返し配信します。その後、相対マッピングを使用するため、フォロワーは現在の位置から動き始め、選択したリーダーの動きに追従します。無線セッションが復旧した場合、ブリッジはリーダーの現在の姿勢に向けて徐々に移行してから、通常のコマンドを再開します。停止するには `Ctrl+C` を押します。フォロワーは最後に指令された位置を保持します。

:::warning

ブリッジを停止したり、コマンドが途絶えたりしても、トルクは解除されません。フォロワーは最後に指令された位置を保持します。緊急停止するにはサーボ電源を切断してください。

:::

</div>
</section>

</div>

## 安全機構

リファレンス実装には、デモの動作をより予測しやすくするためのチェックがいくつか含まれています：

| チェック | 条件または動作 |
| --- | --- |
| サーボの識別情報 | 6つすべての ID とモデル番号が一致する必要があります。 |
| EEPROM キャリブレーション | 原点オフセットと制限値が、ファームウェアに組み込まれたフォロワーのキャリブレーション値と一致する必要があります。 |
| 現在姿勢のハンドシェイク | 最初のコマンドは、測定された姿勢から `0.05 rad` 以内である必要があります。 |
| 関節のソフトリミット | 各コマンドはキャリブレーション済みの範囲内に収まる必要があります。 |
| コマンドごとのステップ制限 | 動作有効化後、1つのコマンドで目標値を `0.25 rad` を超えて変更することはできません。 |
| フィードバックのウォッチドッグ | フォロワーのフィードバックが `0.5 s` より古い場合、PC ブリッジは配信を停止します。 |
| Wi-Fi の復旧 | Wi-Fi が10秒以内に復旧しない場合、XIAO は再起動します。 |

これらのソフトウェアチェックは物理的な緊急停止を補完するものであり、その代わりにはなりません。

## トラブルシューティング

<div className="rebot-page soarm-guide">

<details className="rebot-demo-details" id="the-xiao-stays-at-waiting-for-micro-ros-agent">
<summary>XIAO が <code>Waiting for micro-ROS Agent</code> のままになる</summary>

- コンピューターと XIAO が同じ LAN に接続されていることを確認します。
- ランチャーが現在の Wi-Fi IPv4 アドレスを報告し、エージェント検出を開始していることを確認します。
- エージェントが UDP ポート `8888` を使用していることを確認します。
- ホットスポットでクライアント分離が有効になっていないか確認します。
- ファイアウォールが有効な場合は、UDP ポート `8888` を許可します。

</details>

<details className="rebot-demo-details" id="servo_mask-is-not-0x3f">
<summary><code>servo_mask</code> が <code>0x3f</code> ではない</summary>

1つ以上のサーボが応答していません：

- 電源を切断し、3線式バスケーブルを点検します。
- 各サーボに1から6までの一意の ID が設定されていることを確認します。
- 電源の電圧と定格電流を確認します。
- サーボバスのボーレートを設定済みの 1 Mbps に維持します。

</details>

<details className="rebot-demo-details" id="the-firmware-reports-calib0">
<summary>ファームウェアが <code>calib:0</code> を報告する</summary>

サーボの EEPROM が `servo_bus.cpp` に組み込まれた値と一致していません。フォロワーを USB ドライバーボード経由で再接続し、再キャリブレーションして、ファームウェアの3つの配列を更新し、XIAO に再度書き込んでください。

</details>

<details className="rebot-demo-details" id="wi-fi-disconnects-during-motion">
<summary>動作中に Wi-Fi が切断される</summary>

- アクセスポイントを近づけます。
- 外部アンテナをサーボの電源線や金属部品から離して配置します。
- デモには専用の 2.4 GHz ネットワークを使用します。
- シリアル診断出力の RSSI 値を確認します。
- サーボの電源を切った状態と結果を比較し、電源や電磁干渉の可能性を確認します。

</details>

<details className="rebot-demo-details" id="the-wireless-leader-is-not-ready">
<summary>ワイヤレスリーダーの準備ができていない</summary>

- リーダー側の XIAO が `/leader/raw_state` と `/leader/status` の両方をパブリッシュしていることを確認します。
- リーダー側のサーボ 6 個すべてが応答し、トルクが無効になっていることを確認します。
- `cali/leader_recal.json` が実際のリーダーと一致していることを確認します。
- 一時的な代替手段として `./start_soarm_demo.sh --leader wired` を使用します。

</details>

<details className="rebot-demo-details" id="a-joint-direction-or-range-is-incorrect">
<summary>関節の方向または可動範囲が正しくない</summary>

両方のアームを再キャリブレーションし、両方の JSON ファイルで関節の順序を確認します。また、`servo_bus.cpp` のフォロワー配列が、現在 XIAO に接続されている実際のフォロワーから取得されたものであることを確認します。

</details>

</div>

## 検証範囲

このプロジェクトは、リファレンス構成で動作確認され、以下の結果が得られました。

- フォロワー側のサーボ 6 個すべてが検出されました（`servo_mask=0x3f`）。
- `/joint_states` が約 20 Hz でパブリッシュされました。
- リーダーブリッジが 30 Hz でコマンドをパブリッシュしました。
- スマートフォンのホットスポット経由で、6 つの関節すべてが連動しました。
- 書き込み後にアームの外部電源を接続すると、XIAO は USB データケーブルなしで動作を継続しました。

現在のランチャーは、両側をワイヤレスで接続する方式と、有線の代替方式の両方に対応しています。2026-09-20 に実施されたワイヤレス耐久テストのリファレンス実行は、783 秒（約 13 分）続きました。この実行では、コマンドのタイムアウト、コマンドの拒否、リーダーの復旧はいずれも 0 回でした。フィードバックは平均 19.87 Hz、コマンド確認応答の遅延は P50 で 66.0 ms、観測された最小 RSSI は -65 dBm でした。これらの数値は 1 回のリファレンス実行の結果であり、すべての Wi-Fi 環境での動作を保証するものではありません。

## 参考資料

- [プロジェクトのソースコード](https://github.com/linao681/soarm101-drone-teleop)
- [LeRobot で SO-ARM100 と SO-ARM101 を使い始める](https://wiki.seeedstudio.com/ja/lerobot_so100m_new/)
- [XIAO Bus Servo Adapter 入門](https://wiki.seeedstudio.com/ja/xiao_bus_servo_adapter/)
- [micro-ROS](https://micro.ros.org/)
- [ROS 2 Humble](https://docs.ros.org/en/humble/)
- [LeRobot](https://github.com/huggingface/lerobot)

この寄稿は、独自に開発された統合について説明するものです。LeRobot、ROS 2、micro-ROS、PlatformIO、およびサーボライブラリには、それぞれのライセンスが適用されます。
