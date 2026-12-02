---
description: "Seeed SO-101 サーボデバッグツールを使用して、サーボの検出、IDの変更、ニュートラル位置の設定、状態の読み取りを行います。"
title: "Seeed SO-101 サーボデバッグツール"
keywords: ["Seeed SO-101","lerobot SO-101 サーボデバッグ","Lerobot","SO-ARM","ロボティクス","サーボ","キャリブレーション"]
image: https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp
slug: /lerobot_steering_gear_debugging_tool
last_update:
  date: 6/29/2026
  author: ZhangJiaQuan
url: https://wiki.seeedstudio.com/ja/lerobot_steering_gear_debugging_tool/
createdAt: '2026-06-29'
updatedAt: '2026-11-24'
---

import '/src/css/rebot-wiki-style.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Seeed SO-101 サーボデバッグツール

<div align="center">
  <img
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp"
    width={800}
    height={600}
    style={{height: 'auto'}}
    alt="SO-ARM100 and SO-ARM101 robotic arm kits"
  />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/SO-101-Assembled-Kit-Pro-p-6691.html" target="_blank" rel="noopener noreferrer">
    <span>SO-ARM101 キットを入手</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

<p align="center"><strong>対応プラットフォーム</strong> · Windows / Ubuntu / macOS</p>

## はじめに

ステアリングギアデバッグツール（Seeed_RoboController）は、LeRobotのSO-ARMロボットアーム向けのグラフィカルなデバッグツールです。このツールを使用すると、サーボの状態の迅速な検出、サーボIDの再キャリブレーション、ニュートラル値の書き込み、個々のサーボの制御、ロボットアームのキャリブレーションファイルの管理が可能になり、リーダーアームとフォロワーアームの組み立て、デバッグ、保守が容易になります。

## 1. インストール

<div className="rebot-step-flow">

<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">

<h4>リポジトリをクローンする</h4>

<p className="rebot-step-label">ステップ 1</p>

```bash
git clone https://github.com/Seeed-Projects/Seeed_RoboController.git
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">

<h4>依存関係をインストールする</h4>

<p className="rebot-step-label">ステップ 2</p>

既存のLeRobot仮想環境に依存関係をインストールします。単独でインストールする場合は、システムのPythonに影響を与えないよう、新しい仮想環境を作成してください。

```bash
pip install -r requirements.txt
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">

<h4>環境を確認する</h4>

<p className="rebot-step-label">ステップ 3</p>

```bash
python setup.py
```

[OK] 環境チェックに合格しましたと表示されれば、プロジェクトを実行する準備が整っています。

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">

<h4>ツールを起動する</h4>

<p className="rebot-step-label">ステップ 4</p>

<Tabs defaultValue="interactive">
<TabItem value="interactive" label="対話形式でポートを選択">

起動後、画面でシリアルポートを選択します。

```bash
python -m src.gui.factory_calibration_tool
```

</TabItem>
<TabItem value="manual" label="ポートを手動で指定">

ポートが使用中の場合は、手動で指定できます。以下のコマンドでは、Linuxのデバイスパスを例として使用しています。

```bash
python -m src.gui.factory_calibration_tool --port1 /dev/ttyUSB0 --port2 /dev/ttyUSB1
```

</TabItem>
</Tabs>

</div>
</section>

</div>

## 2. はじめに（リーダーアームとフォロワーアームに適用）

まずサーボの検出状態を確認します。配線とシリアルポートを確認した後もサーボIDの重複が疑われる場合にのみ、次の2つのステップに進んでください。

<div className="rebot-step-flow">

<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">

### サーボが正常かどうかを確認する {#1-check-whether-the-servos-are-normal}

<p className="rebot-step-label">ステップ 1</p>

シリアルポート選択画面でポートを選択します。ツールがサーボ1～6を認識すれば、検出チェックは合格です。

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/debug_tool.webp" />
</div>

サーボが表示されない場合は、配線を確認してからツールを閉じ、再度開いてください。それでも表示されない場合は、サーボIDの重複を確認してください。例えば、サーボのキャリブレーションコマンドを誤って実行すると、サーボIDが変更されることがあります。

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/02.png" />
</div>

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">

### サーボのワイヤーハーネスを取り外す {#2-remove-the-servo-wire-harnesses}

<p className="rebot-step-label">ステップ 2</p>

まず、サーボ6とサーボ5の間の接続用ワイヤーハーネスを取り外します。

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/03.webp" />
</div>

次に、サーボ5とサーボ4の間の接続用ワイヤーハーネスを取り外します。

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/04.webp" />
</div>

サーボ4とサーボ3の間の接続用ワイヤーハーネスを取り外します。

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/05.webp" />
</div>

サーボ3とサーボ2の間の接続用ワイヤーハーネスを取り外します。

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/06.webp" />
</div>

サーボ2とサーボ1の間の接続用ワイヤーハーネスを取り外します。

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/07.webp" />
</div>

サーボ1と制御ボードの間の接続用ワイヤーハーネスを取り外します。

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/08.webp" />
</div>

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">

### サーボIDを再キャリブレーションする {#3-recalibrate-servo-ids}

<p className="rebot-step-label">ステップ 3</p>

:::caution サーボIDは一度に1つずつ書き込む
IDを書き込む際は、シリアルバスにサーボを1つだけ接続してください。例えば、ID 4を6に変更すると、そのバス上のID 4を持つすべてのサーボが変更されます。
:::

図のようにサーボ6をドライバーボードに直接接続します。他のサーボにも同じ方法を使用し、アームを分解する必要はありません。

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/09.webp" />
</div>

接続したサーボがサーボ6であるにもかかわらず、ツールにID 4しか表示されない場合は、そのサーボのIDを6に戻します。

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/10.png" />
</div>

画面でID 4を選択し、6に変更します。残りのサーボも1つずつ確認して修正します。

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/11.png" />
</div>

IDを修正した後、サーボのハーネスを1つずつ再接続します。

</div>
</section>

</div>

### サーボにニュートラル値を書き込む {#4-write-the-neutral-value-to-the-servo}

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/12.jpg" />
</div>

1. **Serial Port Neutral Test**をクリックし、アームの位置を上の画像と比較します。おおむね一致していれば、ニュートラル値は正しい状態です。
2. 一致しない場合は、アームをニュートラル位置に移動し、**Serial Port Neutral Calibration**をクリックして現在の位置をサーボのニュートラル値として保存します。
3. **Serial Port Disable Motors**をクリックする前にアームを支えてください。サーボの保持トルクが失われます。

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/13.png" />
</div>

### 単一サーボの制御 {#5-single-servo-control}

画面には、デフォルトで各サーボがニュートラル位置に表示されます。

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/14.png" />
</div>

#### サーボの位置を調整する

1. 選択したサーボのトルクを有効にするか、すべてのサーボのトルクを有効にする操作を使用します。
2. 選択したサーボのスライダーをゆっくり動かし、対応する関節の動きを確認します。

:::caution 機械的な可動範囲に注意
アームの構造によって関節の可動範囲は制限されています。スライダーをゆっくり動かし、0や最大値に設定しないでください。トルクを無効にする前にアームを支えてください。
:::

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/21.png" />
</div>

個々のサーボのニュートラル位置をキャリブレーションしたり、保存されたニュートラル位置、最小位置、最大位置を消去したりすることもできます。

#### サーボの状態フィールド

<div className="wiki-responsive-table" role="group" aria-label="Field, Meaning" tabIndex={0}>

| フィールド | 意味 |
| --- | --- |
| `Pos` | 位置 |
| `V` | 電圧 |
| `T` | 温度 |
| `Spd` | 速度 |
| `Load` | トルク |
| `Cur` | 電流 |
| `Mov` | 動作状態 |
| `Model` | モデルと権限 |
| `Status` | 正常、過電流、または過負荷 |

</div>

### 高度なツール {#6-advanced-tools}

<div className="wiki-responsive-table" role="group" aria-label="Tool, Purpose" tabIndex={0}>

| ツール | 用途 |
| --- | --- |
| レジスタの読み書き | 指定したレジスタアドレスのデータを読み書きします。 |
| ボーレートの変更 | サーボのシリアル通信速度を調整します。 |
| 工場出荷時設定の復元 | サーボを工場出荷時の設定にリセットします。 |

</div>

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/16.png" />
</div>
