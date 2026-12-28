---
description: このチュートリアルでは、reBot Arm B601-DM ロボットアームで Pinocchio と MeshCat を使用して運動学解析と可視化を行う方法を紹介します。
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png
title: B601-DM と Pinocchio
keywords:
  - Pinocchio
  - MeshCat
  - ロボットアーム
  - ロボット
  - LeRobot
  - 運動学
slug: /rebot_arm_b601_dm_pinocchio_meshcat
sku: 100065783, 100095532, 100063143, 100045679, 100040187
last_update:
  date: 2026-06-30
  author: LiuJunjie
translation:
  skip: [zh-CN]
createdAt: '2026-03-24'
updatedAt: '2026-10-29'
url: https://wiki.seeedstudio.com/ja/rebot_arm_b601_dm_pinocchio_meshcat/
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';

# reBot Arm B601-DM Pinocchio & MeshCat

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png" alt="reBot Arm B601-DM" />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-B601-DM-Bundle.html" target="_blank" rel="noopener noreferrer">
    <span>今すぐ入手</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

<p align="center">
    <a href="./LICENSE">
        <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT" />
    </a>
    <img src="https://img.shields.io/badge/Python-3.10+-blue.svg" alt="Python Version" />
    <img src="https://img.shields.io/badge/Platform-Linux%20%7C%20Ubuntu-orange.svg" alt="Platform" />
    <img src="https://img.shields.io/badge/Framework-Pinocchio-yellow.svg" alt="Pinocchio" />
</p>

<p align="center">
  <strong>6自由度ロボットアーム · 複数モーター対応 · 運動学ソルバー · 軌道計画 · 完全オープンソース</strong>
</p>

:::tip
このサンプルコードは、単一モーターの制御、順運動学・逆運動学による制御とテスト、アームのゼロ位置設定とモーター角度の読み取り、MeshCat 可視化システムなど、ロボットアームのモーターや姿勢の制御に使用できます。
:::

<div align="center">
  <a href="https://github.com/stack-of-tasks/pinocchio">Pinocchio</a> は、ロボットの動力学解析と最適化のためのオープンソースライブラリです。効率的な順運動学・逆運動学、動力学計算、軌道計画の機能を提供します。
</div>

<div align="center">
  <a href="https://github.com/rdeits/meshcat">MeshCat</a> は、ロボットの状態や動作軌道をリアルタイムで表示できるウェブベースの3D可視化ツールです。
</div>

このプロジェクトは、Pinocchio の強力な計算機能と MeshCat の直感的な可視化を組み合わせ、reBot Arm B601-DM 向けの包括的な運動学解析・デバッグツールを提供します。

<GitHubStarButton owner="Seeed-Projects" repo="reBotArm_control_py" />

---

## プロジェクトの特徴

1. **包括的な運動学解析**
   順運動学（FK）と逆運動学（IK）の計算に対応し、ロボットアームのエンドエフェクターの姿勢をリアルタイムで求めることができます。

2. **リアルタイム3D可視化**
   ブラウザー上の MeshCat を通じてロボットアームの状態と動作軌道をリアルタイムで表示し、追加のソフトウェアは不要です。

3. **軌道計画と追従**
   SE(3) 測地線軌道計画を実装し、CLIK（閉ループ逆運動学）による追従制御に対応しています。

4. **重力補償制御**
   Pinocchio の動力学モデルに基づいて関節の重力トルクを計算し、ロボットアームが「浮いている」ような状態を実現します。

5. **オープンソースと拡張性**
   すべてのコードがオープンソースであり、ユーザーは必要に応じて制御アルゴリズムや可視化効果をカスタマイズできます。

## 仕様

このチュートリアルのハードウェアは [Seeed Studio](https://www.seeedstudio.com/) から提供されています。

<table>
  <thead>
    <tr>
      <th>項目</th>
      <th>仕様</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>ロボットアームのモデル</td>
      <td>reBot Arm B601-DM</td>
    </tr>
    <tr>
      <td>自由度</td>
      <td>6自由度 + グリッパー</td>
    </tr>
    <tr>
      <td>モーターのモデル</td>
      <td>Damiao DM4340 / DM4310</td>
    </tr>
    <tr>
      <td>通信方式</td>
      <td>USB-CAN アダプター経由の CAN バス</td>
    </tr>
    <tr>
      <td>動作電圧</td>
      <td>直流24V</td>
    </tr>
    <tr>
      <td>制御方式</td>
      <td>PC</td>
    </tr>
    <tr>
      <td>推奨動作温度範囲</td>
      <td>0°C ~ 40°C</td>
    </tr>
  </tbody>
</table>

## 部品表（BOM）

| 部品 | 数量 | 同梱 |
| -- | -- | -- |
| reBot Arm B601-DM ロボットアーム | 1 | ✅ |
| USB2CAN シリアルブリッジ | 1 | ✅ |
| 電源アダプター（24V） | 1 | ✅ |
| USB-C ケーブル | 1 | ✅ |
| グリッパー | 1 | ✅ |

## 環境要件

:::caution 前提条件 — 先にアームのクイックスタートを完了してください
このチュートリアルに進む前に、以下の内容を含む **[reBot Arm B601-DM クイックスタート](/ja/rebot_b601_dm_getting_started)** を最初から最後まで**必ず**完了してください。

- ハードウェアの開梱、配線、電源投入時のチェックリスト
- シリアル / CAN デバイスの権限設定（`sudo chmod 666 /dev/ttyACM0` または `/dev/can0`）
- すべての関節のゼロ点校正（`2_zero_and_read.py`）と、MIT / POS_VEL モードでアームを制御できることの確認

このチュートリアルは、アームがバス上ですでに応答し、関節のゼロ点が設定され、操作者が関連する安全上の制限を理解していることを前提としています。クイックスタートを省略すると、モーターの設定不良、関節の停止、アームの落下につながる可能性があります。
:::

| 項目 | 要件 |
| ------ | ------------- |
| **Python** | 3.10+ |
| **オペレーティングシステム** | Ubuntu（Ubuntu 24.04 LTS を推奨） |
| **通信インターフェース** | USB2CAN シリアルブリッジまたは CAN インターフェース |

---

## インストール手順

<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>uv をインストールする（未インストールの場合）</h4>
<p className="rebot-step-label">ステップ 1</p>

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

インストール後、次のコマンドを実行して `uv` が使用可能であることを確認します。

```bash
uv --version
```

インストールが成功すると、次のような出力が表示されます（バージョンとプラットフォームは異なる場合があります）。

```text
uv 0.11.31 (x86_64-unknown-linux-gnu)
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4>環境を同期する（すべての依存関係をインストール）</h4>
<p className="rebot-step-label">ステップ 2</p>

```bash
git clone https://github.com/Seeed-Projects/reBotArm_control_py.git
cd reBotArm_control_py
uv sync
```

:::tip
`uv sync` は仮想環境が存在しない場合に自動的に作成し、`pyproject.toml` と `uv.lock` に従ってすべての依存関係をインストールします。
:::

</div>
</section>
</div>

## MIT / POS_VEL コントローラーのパラメーター調整 {#tune-controller-params}

このセクションでは、**MIT モード**と **POS_VEL モード**におけるアームの各関節のコントローラーパラメーターの**変更方法**と、変更を反映する方法を説明します。

:::tip このセクションでは「どこを / どのように変更するか」のみを扱い、「どの値を使用するか」は扱いません
適切なパラメーターは、**実機での調整**によってのみ得られます。このセクションでは、パラメーターの保存場所、各フィールドの制御内容、変更の反映方法と確認方法のみを扱います。具体的な調整方法（試行錯誤法、ジーグラー・ニコルス法など）については、一般的なモーター制御の参考資料を参照してください。
:::

### 設定ファイルの場所

| ハードウェアのバージョン | モーター設定ファイル | 切り替え設定 |
| --- | --- | --- |
| **reBot Arm B601-DM**（このドキュメント） | `config/rebotarm_dm.yaml` | `config/rebotarm.yaml` で `hardware_yaml: "rebotarm_dm.yaml"` を設定 |
| **reBot Arm B601-RS** | `config/rebotarm_rs.yaml` | `config/rebotarm.yaml` で `hardware_yaml: "rebotarm_rs.yaml"` を設定 |

:::caution `rebotarm.yaml` を直接編集しないでください
このファイルには `hardware_yaml: ...` の1行のみが含まれ、すべてのモーターパラメーターは `rebotarm_dm.yaml` / `rebotarm_rs.yaml` に保存されています。
:::

### 設定ファイルの構造

各関節にはそれぞれのエントリーがあり、**制御モード**ごとにグループ化されています。

```yaml
joints:
  - name: joint1
    motor_id: 0x01
    feedback_id: 0x11
    model: "4340P"
    vendor: "damiao"
    MIT:
      kp: 120.0
      kd: 8.0
    POS_VEL:
      vel_kp: 0.0125
      vel_ki: 0.004
      pos_kp: 150.0
      pos_ki: 0.5
      vlim: 5.0
  # ... joint2 ~ joint6 follow the same structure ...
```

探し方：

- **関節名で探す**：関節を変更するには、`- name: jointX` ブロックを探します。
- **モードで探す**：その関節の下にある `MIT:` には MIT モードのパラメーター、`POS_VEL:` には POS_VEL モードのパラメーターが格納されています。
- **現在のモードによって送信される設定が決まります**：スクリプトは `mode mit` / `mode posvel` でモードを切り替え、モーターは対応するサブブロックのパラメーターを受け取ります。

### MIT モードのフィールドの意味

| フィールド | 役割 |
| --- | --- |
| `kp` | 位置ループの比例ゲイン：目標位置への追従における「剛性」です。 |
| `kd` | 速度ループの減衰ゲイン：位置誤差によって生じる振動を抑制します。 |

### POS_VEL モードのフィールドの意味

| フィールド | 役割 |
| --- | --- |
| `vel_kp` | 速度ループの比例ゲイン。 |
| `vel_ki` | 速度ループの積分ゲイン。 |
| `pos_kp` | 位置ループの比例ゲイン。 |
| `pos_ki` | 位置ループの積分ゲイン（一部のメーカーの設定にのみ存在）。 |
| `vlim` | 速度制限。最大動作速度を制限します。 |

:::warning フィールドの定義はメーカーによって異なります
Damiao（DM）と Robostride（RS）のモーターではプロトコル層の単位が異なるため、**同じフィールド名でもメーカー間で比較することはできません**。RS の `vel_kp` の変更と DM の `vel_kp` の変更は意味が異なります。各 YAML をそれぞれのフィールド順序に従って解釈し、設定ファイル間で値を比較しないでください。
:::

:::caution 調整前にテスト範囲を限定してください
複数の関節で `kp` / `kd` を大きく変更すると、いずれかの関節の方向や符号が誤っている場合、直ちに振動、過電流、または可動限界への衝突が発生する可能性があります。調整前にアームの作業空間を片付け、**一度に1つの関節と1つのモードを、小さな変更幅で**テストするよう計画してください。
:::

### 編集手順

1. **実行中のスクリプトをすべて停止します**。モーターが有効な状態で YAML を編集すると、変更はすぐには反映されず、一貫しない動作が発生しやすくなります。
2. **対応する YAML ファイルを編集します**：

   ```bash
   # Example for DM
   vim config/rebotarm_dm.yaml
   ```

   - 調整が必要な関節（例：`joint1`）のみを変更し、関係のない関節は変更しないでください。
   - 1つの関節内では、調整が必要なモード（MIT または POS_VEL）のみを変更し、理由なくもう一方のモードのフィールドを変更しないでください。
3. **YAML のインデントを維持する**：各レベルは半角スペース2つとし、キーと値を `:` で区切ります。インデントが間違っていると `yaml.safe_load` による解析が失敗し、すべてのパラメータがデフォルト値に戻ります。
4. **保存後にスクリプトを再起動する**。YAML はスクリプトの起動時に一度だけ読み込まれるため、**実行中の編集はすぐには反映されません**。
5. **単一関節での検証**：`3_mit_control.py`（MIT）または `4_pos_vel_control.py`（POS_VEL）のようなスクリプトを使用し、アーム全体のテストを行う前に、**単一関節を小さく動かして**変更を検証してください。

### 変更が反映されたことの確認

- **実行時の確認**：`3_mit_control.py` または `4_pos_vel_control.py` でモーターを有効にし、`state` を確認します。パラメータが変わっていないように見える場合や、モーターが以前とまったく同じように動作する場合は、YAML の編集が正しくないか、デフォルト値で上書きされています。
- **YAML の自己チェック**：Python で直接解析し、1つの関節のフィールドを表示して、値が先ほど記述した内容と一致することを確認します。

  ```bash
  uv run python -c "import yaml; print(yaml.safe_load(open('config/rebotarm_dm.yaml'))['joints'][0])"
  ```

- **すばやいロールバック**：`git checkout config/rebotarm_dm.yaml` でリポジトリのデフォルト値に戻せます。

---

## デバッグツールの紹介

:::tip 権限の設定
ハードウェア制御のサンプルを実行する前に、デバイスの権限を設定する必要があります。

```bash
# Set serial device permissions (Damiao USB2CAN)
sudo chmod 666 /dev/ttyACM0

# Or set CAN device permissions (e.g., can0)
sudo chmod 666 /dev/can0
```

:::
<details className="rebot-demo-details">
<summary>デバッグツール（例外が発生した場合のみ使用）</summary>

**単一モーター制御コンソール（`0x01damiao_test.py`）**

motorbridge SDK を使用して単一モーターを直接テストします。

**実行方法**：

```bash
uv run python example/0x01damiao_test.py
```

**対話型コマンド**：

| コマンド | 説明 |
| ------ | ------ |
| `enable` / `disable` | モーターの有効化／無効化 |
| `set_zero` | ゼロ位置の設定 |
| `state` | 状態の表示 |
| `ping` | モーターに ping を送信して応答を取得 |
| `clear_error` | モーターエラーのクリア |
| `mode <mit/posvel/vel>` | 制御モードの切り替え |
| `mit <pos> [vel] [kp] [kd]` | MIT モードのコマンド |
| `posvel <pos> [vlim]` | POS_VEL モードのコマンド |
| `vel <velocity>` | 速度のみのモードのコマンド |
| `read_param <id> [type]` | モーターパラメータの読み取り |
| `write_param <id> <value> [type]` | モーターパラメータの書き込み |
| `loop` | ループ制御モードに移行 |
| `q` / `quit` | 終了 |

---

**ゼロ点校正と角度監視（`2_zero_and_read.py`）**

すべての関節のゼロ点を自動的に設定し、関節角度をリアルタイムで表示します。

**実行方法**：

```bash
uv run python example/2_zero_and_read.py

# Example Output
-0.12  +0.23  -6.42  +41.74  -0.45  -0.01  -0.01
```

---
</details>

<div className="rebot-step-flow">
<section className="rebot-step-item rebot-step-item--optional">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4>MIT 制御モード（reBot DM の代替モード、必要に応じて参照 — POS_VEL を推奨）</h4>
<p className="rebot-step-label">デモ 3 · 3_mit_control.py</p>

:::warning 任意 — MIT は DM の代替モードです
**reBot Arm B601-DM** では、一般に POS_VEL（位置・速度）がより適切な関節制御モードです。Damiao モータープロトコルは、速度制限を内蔵した位置・速度ハイブリッド制御を標準でサポートしています。MIT モードでは通常、`kp` / `kd` をより慎重に調整する必要があります。

このサンプルはチュートリアルの完了に必須ではありません。MIT モードのデバッグが特に必要な場合を除き、**このサンプルをスキップ**して、以下の POS_VEL のサンプルを使用してください。計画された経路に沿ってエンドエフェクタを滑らかに動かすことが目的の場合は、[滑らかな軌道の IK 制御（`8_arm_traj_control.py`）](#デモ8-軌道-制御)に直接進んでください。
:::

すべての関節の目標角度を入力して、MIT 制御モードでモーターを制御します。このモードは通常、力制御、インピーダンス制御、または高い動的応答が必要な場面で使用されます。

:::danger 実行前の注意 — このサンプルには滑らかな軌道計画がありません
このサンプルは目標関節角度をモーターに直接送信し、**経路や速度の計画を行いません**。目標値を大きく変更すると、突然高速で動作し、過電流保護が作動する可能性があります。

- 低レベルの MIT 関節制御を検証する必要がある場合にのみ実行してください。まず1つの関節を5～10度だけ動かし、応答と方向を確認してから変更量を徐々に増やしてください。
- 完全な滑らかな軌道が必要な場合は、このサンプルをスキップして[滑らかな軌道の IK 制御（`8_arm_traj_control.py`）](#デモ8-軌道-制御)に進んでください。
- 実行前にアームの作業範囲から障害物を取り除き、すぐに電源を切れるようにしてください。
:::

<details className="rebot-demo-details">
<summary>実行手順を展開（任意）</summary>

**実行方法**：

```bash
uv run python example/3_mit_control.py
> 30 0 0 0 0 0 0 # Control motor 1 to rotate 30 degrees
> state
  pos (deg): ['+29.99', '+0.00', '-45.00', '+0.00', '+0.00', '+0.00']
> q # Exit system
```

</details>

</div>
</section>

<section className="rebot-step-item rebot-step-item--optional">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">
<h4>位置・速度制御モード</h4>
<p className="rebot-step-label">デモ 4 · 4_pos_vel_control.py</p>

すべての関節の目標角度を入力して、POS_VEL（位置・速度）ハイブリッドモードでモーターを制御します。Damiao の内蔵速度制限により目標値の変更による影響を軽減できますが、このサンプル自体は完全な滑らかな軌道計画を提供しません。

:::danger 任意 — 速度制限は完全な軌道計画ではありません
POS_VEL は DM の推奨関節制御モードですが、このサンプルは関節位置の目標値を直接更新し、途中の経路を計画しません。目標値を大きく変更すると、突然の動作、衝突、過電流が発生する可能性があります。

- このサンプルはチュートリアルの完了に必須ではありません。エンドエフェクタの滑らかな動作のみが必要な場合は、**このサンプルをスキップ**して[滑らかな軌道の IK 制御（`8_arm_traj_control.py`）](#デモ8-軌道-制御)に直接進んでください。
- POS_VEL 関節制御を検証する際は、まず1つの関節を5～10度だけ動かし、その後、目標値の変更量を徐々に増やしてください。
- 実行前にアームの作業範囲から障害物を取り除き、すぐに電源を切れるようにしてください。
:::

<details className="rebot-demo-details">
<summary>実行手順を展開（任意）</summary>

**実行方法**：

```bash
uv run python example/4_pos_vel_control.py
> 30 0 0 0 0 0 0 # Control motor 1 to rotate 30 degrees
> state
  pos (deg): ['+29.99', '+0.00', '-45.00', '+0.00', '+0.00', '+0.00']
> q # Exit system
```

</details>

</div>
</section>
</div>

---

## 運動学テスト

<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">5</span>
<div className="rebot-step-content">
<h4>順運動学テスト</h4>
<p className="rebot-step-label">デモ 5 · 5_fk_test.py</p>

関節角度に基づいてエンドエフェクタの位置と姿勢を計算します。

**入力**：6つの関節角度（度）

**出力**：

- エンドエフェクタの位置（X、Y、Z）— 単位：メートル
- 回転行列（3×3）
- オイラー角（ロール／ピッチ／ヨー）— 単位：度

**例**：

```bash
uv run python example/5_fk_test.py
> 0 0 0 0 0 0
====================================================
  Result / Result
====================================================
  Joint angles (deg): [0. 0. 0. 0. 0. 0.]
  End-effector position (m):
    X = +0.260306
    Y = +0.000000
    Z = +0.191701
  Rotation matrix (R_world^end):
    [+1.000000  +0.000000  -0.000007]
    [+0.000000  +1.000000  +0.000100]
    [+0.000007  -0.000100  +1.000000]
  Euler XYZ (roll, pitch, yaw) [deg]:
    roll   = -0.0057
    pitch  = -0.0004
    yaw    = +0.0000
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">6</span>
<div className="rebot-step-content">
<h4>逆運動学テスト</h4>
<p className="rebot-step-label">デモ 6 · 6_ik_test.py</p>

エンドエフェクタの目標位置と姿勢に基づいて関節角度を求めます。

**入力形式**：

- 位置のみ：`<x> <y> <z>`（メートル）
- 位置＋姿勢：`<x> <y> <z> <roll> <pitch> <yaw>`（度）

**例**：

```bash
uv run python example/6_ik_test.py

# Usage A
> 0.28 0 0.3  # Position only
====================================================
  Result / Result
====================================================
  Target position : [+0.2800, +0.0000, +0.3000] m
  Converged : Yes
  Iterations: 2000
  Position error: 5.62e-17 m
  Joint angles (deg) [first 6 control joints]:
    joint1     =  -0.0003 deg  (-0.0000 rad)
    joint2     = -22.9687 deg  (-0.4009 rad)
    joint3     = -24.2191 deg  (-0.4227 rad)
    joint4     =  +1.2508 deg  (+0.0218 rad)
    joint5     =  -0.0003 deg  (-0.0000 rad)
    joint6     =  +0.0057 deg  (+0.0001 rad)

# Usage B
> 0.28 0 0.3 0 1 0       # Position + Orientation
====================================================
  Result / Result
====================================================
  Target position   : [+0.2800, +0.0000, +0.3000] m
  Target orientation : [+0.00, +1.00, +0.00] deg
  Converged  : Yes
  Iterations: 2000
  Position error: 6.28e-17 m
  Joint angles (deg) [first 6 control joints]:
    joint1     =  -0.0003 deg  (-0.0000 rad)
    joint2     = -23.3968 deg  (-0.4084 rad)
    joint3     = -25.3018 deg  (-0.4416 rad)
    joint4     =  +2.9054 deg  (+0.0507 rad)
    joint5     =  -0.0003 deg  (-0.0000 rad)
    joint6     =  +0.0057 deg  (+0.0001 rad)
```

</div>
</section>

<section className="rebot-step-item rebot-step-item--optional">
<span className="rebot-step-number">7</span>
<div className="rebot-step-content">
<h4>MIT モードでの逆運動学制御</h4>
<p className="rebot-step-label">デモ 7 · 7_arm_ik_control.py</p>

MIT モードで逆運動学（IK）を使用し、ロボットアームのエンドエフェクタの移動先となる3D座標（X、Y、Z）と姿勢（オイラー角）を指定します。

**入力形式**：

- 位置のみ：`<x> <y> <z>`（メートル）
- 位置 + 姿勢：`<x> <y> <z> <roll> <pitch> <yaw>`（度）
- `state` を入力：各関節の現在の実際の角度をラジアンで表示します。
- `end_state` を入力：エンドエフェクタの現在の空間内の実座標（m）とオイラー角（rad）を表示します。

:::danger 任意 — この例には滑らかな軌道計画がありません
この例では、IK の解を関節の目標値として直接送信し、**経路や速度の計画は行いません**。目標姿勢を大きく変更すると、突然高速で動作し、過電流保護が作動する可能性があります。

- この例はチュートリアルの完了に必須ではありません。ほとんどの場合、**この例をスキップ**し、最小ジャークによる加減速計画を含む次のセクション、[滑らかな軌道による IK 制御（`8_arm_traj_control.py`）](#デモ8-軌道-制御)を使用してください。
- 軌道計画なしの IK 制御を比較またはデバッグする必要がある場合にのみ実行してください。最初の目標は、エンドエフェクタの現在位置から 5～10 cm 以内に設定してください。
- 実行前に、目標姿勢に到達可能であることを確認し、作業空間から人や障害物を遠ざけ、直ちに電源を切れるようにしてください。
:::

<details className="rebot-demo-details">
<summary>実行手順を展開（任意）</summary>

**実行方法**：

```bash
uv run python example/7_arm_ik_control.py

#Usage A
> 0.3 0.0 0.4 # Position only (orientation defaults to 0), move the arm end-effector to 0.3 meters forward and 0.4 meters above.

#Usage B
> 0.3 0.0 0.4 0.0 0.0 0.5 # Control both position and orientation: move to the specified position while rotating the wrist yaw angle by 0.5 radians.

> ctrl + c # Return to zero position and exit system
```

</details>

</div>
</section>

<section className="rebot-step-item rebot-step-item--recommended">
<span className="rebot-step-number">8</span>
<div className="rebot-step-content">
<h4 id="demo8-traj-control">滑らかな軌道による逆運動学制御</h4>
<p className="rebot-step-label">デモ 8 · 8_arm_traj_control.py</p>

MIT モードで逆運動学（IK）を使用し、目標時間内に等速または滑らかに加減速する動作軌道を自動的に計画して、関節の激しい振動を防ぎます。

**入力形式**：

- 位置のみ：`<x> <y> <z>`（メートル）
- 位置 + 姿勢：`<x> <y> <z> <roll> <pitch> <yaw>`（度）
- 位置 + 姿勢 + 時間（デフォルト 2.0）：`<x> <y> <z> <roll> <pitch> <yaw> <time>`（度）
- `state` を入力：各関節の現在の実際の角度をラジアンで表示します。
- `end_state` を入力：エンドエフェクタの現在の空間内の実座標（m）とオイラー角（rad）を表示します。

**実行方法**：

```bash
uv run python example/8_arm_traj_control.py

#Usage A
> 0.3 0.0 0.4 # Position only, orientation defaults to 0, default movement time is 2.0 seconds

#Usage B
> 0.3 0.0 0.4 0.0 0.0 0.5 # Control both position and orientation: move to the specified position while rotating the wrist yaw angle by 0.5 radians, default movement time is 2.0 seconds

#Usage C
> 0.3 0.0 0.4 0.0 0.0 0.0 5.0 # Move the arm to the specific position and specify 5.0 seconds to slowly move there. (Note: If entering time, the preceding orientation parameters 0 0 0 cannot be omitted)

> ctrl + c # Return to zero position and exit system
```

:::tip 姿勢のずれが見られる場合は？
**読み取ったエンドエフェクタの姿勢**が**指令した目標姿勢**と異なり、**姿勢自体には到達可能**（作業空間外でも特異点でもない）な場合、MIT / POS_VEL コントローラのパラメータに問題がある可能性があります。その場合は、前述の [MIT / POS_VEL コントローラパラメータの調整](#コントローラパラメータの調整)セクションを参照し、「単一関節、モードごと、少しずつ」の方法で `kp` / `kd` などを手動で調整してください。調整後、この例に戻って検証してください。
:::

</div>
</section>
</div>

---

## 重力補償テスト

<div className="rebot-step-flow">
<section className="rebot-step-item rebot-step-item--caution">
<span className="rebot-step-number">9</span>
<div className="rebot-step-content">
<h4>重力補償制御 — 基本版</h4>
<p className="rebot-step-label">デモ 9 · 9_gravity_compensation.py</p>

Pinocchio の動力学モデルを使用して、関節にかかる重力を補償します。

**制御則**：

```
tau = g(q)          — Gravity feedforward
pos = current motor position   — Joint position follows current position
kp = 2,  kd = 1     — Unified stiffness/damping for all joints
```

**期待される動作**：

- アームが任意の姿勢で「浮いた」状態を保てる
- 手を離しても自重で落下しない
- 手動で任意の位置に移動できる

:::caution 通常終了時は安全に原点へ復帰します
`Ctrl+C` でスクリプトを通常停止すると、まず重力補償制御を停止し、高い剛性ゲインと重力フィードフォワードによって現在の姿勢を保持します。その後、最小ジャーク軌道に沿ってアームをゼロ位置に戻し、原点復帰が完了してから接続を切断し、モーターを無効にします。

自動原点復帰には、プログラムの正常な実行、通信、電源が必要です。アームの作業空間に人や障害物を近づけず、原点復帰中にアームを支えられるようにしてください。通信障害、予期しない電源喪失、強制終了によって保護シーケンスが完了しない場合があります。異常な動作が発生した場合は、直ちに電源を切ってください。
:::

**実行方法**：

```bash
uv run python example/9_gravity_compensation.py
```

**出力**：

- 各関節の目標トルクをリアルタイム表示（N·m）
- `Ctrl+C` を押して停止し、接続を切断

:::tip 個々の関節の補償を調整する
構造上の摩擦や組み立ての違いにより、一部の関節の補償が不足または過剰になる場合は、コード内の `tau_g` 配列の対応する要素に追加の倍率を適用できます：

```python
tau_g[x] *= y  # x is the joint motor id, y is the compensation factor, usually starting from 1
# This compensation is generally only used for joints 2 and 3
```

例えば、`tau_g[2] *= 1.2` は関節 2 の重力補償トルクを 20% 増加させることを意味します。一度に過度な変更を加えないよう、実際の浮遊状態を確認しながら項目ごとに調整することを推奨します。
:::

</div>
</section>

<section className="rebot-step-item rebot-step-item--caution">
<span className="rebot-step-number">10</span>
<div className="rebot-step-content">
<h4>重力補償制御 — エンドエフェクタ速度ロック版</h4>
<p className="rebot-step-label">デモ 10 · 10_gravity_compensation_lock.py</p>

基本的な重力補償に、エンドエフェクタの速度検出と関節角度のロック機構を追加します。

**制御則**：

```
tau = g(q) + integral_term    — Gravity feedforward + integral term
pos = q_target                 — Target joint angle (locked or updated)
kp = 8.0,  kd = 1.0           — Enhanced stiffness/damping
```

**ロックの仕組み**：

- エンドエフェクタの並進速度が `||v_ee|| < 0.04 m/s`、角速度が `||w_ee|| < 0.08 rad/s` の場合：
  - 目標関節角度 `q_target` はロックされたまま
  - ロボットアームは現在の位置でロックされる
- エンドエフェクタの速度がしきい値を超えた場合：
  - `q_target` が現在の関節角度に更新される
  - 手で押して位置を変更できる

**期待される動作**：

- ロボットアームは現在の位置でロックされ、目標角度を変更するには力が必要
- 基本版より安定しており、姿勢の維持が必要な場面に適している

:::caution 通常終了時は安全に原点へ復帰します
`Ctrl+C` でスクリプトを通常停止すると、まず重力補償制御を停止し、高い剛性ゲインと重力フィードフォワードによって現在の姿勢を保持します。その後、最小ジャーク軌道に沿ってアームをゼロ位置に戻し、原点復帰が完了してから接続を切断し、モーターを無効にします。

自動原点復帰には、プログラムの正常な実行、通信、電源が必要です。アームの作業空間に人や障害物を近づけず、原点復帰中にアームを支えられるようにしてください。通信障害、予期しない電源喪失、強制終了によって保護シーケンスが完了しない場合があります。異常な動作が発生した場合は、直ちに電源を切ってください。
:::

**実行方法**：

```bash
uv run python example/10_gravity_compensation_lock.py
```

**出力**：

- ロック状態（ロック中 / 更新）のリアルタイム表示
- エンドエフェクタの並進速度、角速度
- 各関節の重力補償トルク（N·m）
- `Ctrl+C` を押して停止し、接続を切断

:::tip 個々の関節の補償を調整する
構造上の摩擦や組み立ての違いにより、一部の関節の補償が不足または過剰になる場合は、コード内の `tau_g` 配列の対応する要素に追加の倍率を適用できます：

```python
tau_g[x] *= y  # x is the joint motor id, y is the compensation factor, usually starting from 1
# This compensation is generally only used for joints 2 and 3
```

例えば、`tau_g[2] *= 1.2` は関節 2 の重力補償トルクを 20% 増加させることを意味します。一度に過度な変更を加えないよう、実際の浮遊状態を確認しながら項目ごとに調整することを推奨します。
:::

**安全テストの設定**：
スクリプトの先頭にある `ENABLED_JOINTS` リストを変更して、指定した関節のみを有効にし、安全テストを行うことができます：

```python
ENABLED_JOINTS = ["joint1"]  # Enable only joint1
```

</div>
</section>
</div>

---

## 手動操作による減衰とばね復帰

`reBotArm_control_py` リポジトリのルートから、一度に1つのデモを実行してください。デフォルトのシリアルポートは `/dev/ttyACM0` です。`/dev/ttyACM1` を使用する場合は、コマンドに `--channel /dev/ttyACM1` を追加してください。

デモ 11 と 12 には、標準の空のグリッパーを装着した B601-DM 用の参照フィッティング結果が `urdf/DM/identified/` に含まれています。別途ダウンロードする必要はありません。`--dry-run` で選択したモデルと設定をオフラインで確認し、次に `--preflight` で読み取り専用のハードウェアチェックを行ってください。参照フィッティング結果は1台のアームから得られたものです。使用前に、お使いのアームのゼロ位置、グリッパー、負荷を確認してください。

お使いのアーム用のフィッティング結果を使用するには、`dm_real_identified_params.npz` と、それに対応する `ReBot_Arm_DM_fixed_gripper.urdf` を `calibration/dm/` に配置してください。どちらのデモも、同梱のフィッティング結果よりこの組を優先します。`--params FILE` で NPZ を明示的に選択することもできます。ローカルの組が不完全な場合や検証に失敗した場合、プログラムはモーターに接続する前に終了します。

:::caution 開始前に
ゼロ位置をキャリブレーションし、シリアルポートを使用している他のプログラムを終了して、グリッパーを空にしてください。手動操作とゼロ位置への復帰の経路を確保してください。アームの重量を支える独立した支持具を設置したままにしてください。**パネルに `OFF` と表示されていても、6つのモーターはすべて有効です。通常の可動範囲内では、`OFF` のときは重力補償のみが有効です。**
:::

どちらのデモも、デフォルトで調整パネルが開きます。右上の **中文** をクリックすると中国語に切り替わります。スクリプトを実行しているターミナルにコマンドを入力し、Enter キーを押すこともできます。デモ 11 とデモ 12 の手動操作モードでは `--no-ui` を指定できます。隔離された試験台ではパネルが必要です。

<div className="rebot-step-flow">
<section className="rebot-step-item rebot-step-item--caution">
<span className="rebot-step-number">11</span>
<div className="rebot-step-content">
<h4>減衰の無効時と有効時の手動操作を比較する</h4>
<p className="rebot-step-label">デモ 11 · 11_dm_hand_guided_damping.py</p>

```bash
.venv/bin/python example/11_dm_hand_guided_damping.py
```

1. **減衰は無効（`OFF`）の状態で開始します。** ハンドルを支え、`手动拖动已就绪`（手動操作の準備完了）が表示されるまで待ちます。短い距離をゆっくり押してから、開始位置に戻して静止させます。
2. **`on` と入力するか、Enable damping をクリックします。** `ON` が表示されたら、同じ速度と方向で動作を繰り返します。抵抗を比較してください。停止してから、少し速く繰り返します。抵抗が大きく感じられるはずです。
3. **静止させてから、`off` と入力するか、Disable damping をクリックします。** 動作を繰り返します。停止するたびに `on` と `off` を切り替えて、ハンドルの感触を比較できます。
4. [ゼロ位置に戻して終了する](#ゼロ位置に戻して終了する)に従ってください。デモ 12 を開始する前に、6つのモーターがすべて無効になっていることを確認してください。

関節が制限を超えたときに減衰が `ON` だった場合、すべての関節が範囲内に戻ると自動的に再開します。制限範囲外にある間に `off` と入力すると、自動復帰を取り消せます。

</div>
</section>
<section className="rebot-step-item rebot-step-item--caution">
<span className="rebot-step-number">12</span>
<div className="rebot-step-content">
<h4>インピーダンスモードを選択して基準姿勢を設定する</h4>
<p className="rebot-step-label">デモ 12 · 12_dm_cartesian_impedance.py</p>

**デフォルトモードには隔離された試験治具が必要です。アームを手で動かさないでください。** 各関節には剛性 3.0 N·m/rad、減衰 0.10 N·m·s/rad、追加トルク制限 5.0 N·m が適用されます。重力補償は別途適用されます。エンドエフェクタには、比率 0.6 の質量ベースの減衰が適用されます。6つの関節すべてでベース Kd はゼロです。

試験台の設定をオフラインで確認します。ローカルのフィッティング結果がない場合、ターミナルに `DM 内置参考辨识参数`（同梱の DM 基準フィッティング結果）が表示されるはずです。

```bash
.venv/bin/python example/12_dm_cartesian_impedance.py --dry-run
```

**隔離された試験台の起動。** 独立した落下防止装置と非常停止装置の準備ができていることを確認します。作業エリアと復帰経路を確保します。次のコマンドを実行し、プロンプトで `BENCH` と入力します。それ以外の入力では起動がキャンセルされます。

```bash
.venv/bin/python example/12_dm_cartesian_impedance.py
```

`隔离台架已就绪`（隔離された試験台の準備完了）が表示されるまで待ちます。インピーダンスは `OFF` の状態で開始します。治具が静止したら、`on` と入力して基準姿勢を記録します。アームの移動には治具のみを使用してください。全員が作業エリアの外にいるようにし、静止した状態で `off` と入力してインピーダンスを無効にします。

**手動操作。** 次のコマンドを別途実行します。このモードのデフォルト値は、関節剛性が 2.5 N·m/rad、関節減衰が 0.08 N·m·s/rad です。追加トルク制限の初期値は 0.80 N·m で、1.50 N·m を超えることはできません。以下の手順は手動操作にのみ適用されます。

```bash
.venv/bin/python example/12_dm_cartesian_impedance.py --hand-guided
```

1. **インピーダンスは無効（`OFF`）の状態で開始します。** ハンドルを支え、`手动拖动已就绪`（手動操作の準備完了）が表示されるまで待ちます。関節の制限範囲内で、すべての方向に動かす余裕のある位置を選びます。向きを設定して静止させます。
2. **`on` と入力するか、Enable impedance をクリックします。** 現在のハンドルの位置と向きが基準姿勢になります。短い距離をゆっくり押して静止させ、引き戻す力を感じてください。徐々に力を緩め、ハンドルが基準位置に向かって動く様子を確認します。
3. **静止させてから、`off` と入力するか、Disable impedance をクリックします。** ばねの引き戻す力が停止します。新しい姿勢に移動して静止させ、再び `on` と入力すると基準姿勢が再設定されます。

デフォルトでは、アームはエンドエフェクタのインピーダンスと6つの関節すべてのばねを使用します。エンドエフェクタのインピーダンスのみを試すには、起動時に `--no-joint-impedance` を追加します。関節が制限を超えると、ばねは無効のままになります。アームを範囲内に戻して静止させてから、再び `on` と入力してください。

</div>
</section>
</div>

### ゼロ位置に戻して終了する

アームが停止するまで待ち、復帰経路を確保します。`q` と入力して Enter キーを押すか、**Home and exit** をクリックします。**パネルを閉じた場合も、ゼロ位置への復帰が要求されます。** `启动暂停`（起動一時停止）が表示された場合は、アームを動かさずに支え、上記の手順で終了してください。

:::warning 復帰のタイムアウトによりモーターが直ちに無効になる場合があります
フィードバックの異常や復帰のタイムアウトにより、モーターが直ちに無効になる場合があります。アームがゼロ位置に到達したことと、ターミナルに `已从新反馈确认六轴失能`（最新のフィードバックで6つのモーターすべての無効化を確認）が表示されていることを、それぞれ確認してください。どちらかの結果が不明な場合は、支持具を設置したまま、今回の実行に対応する `logs/dm_cartesian_*.feedback.txt` を確認してください。
:::

---

## シミュレーション環境

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/meshcat_DM.png" alt="MeshCat simulation of the reBot Arm B601-DM" />
</div>

:::tip MeshCat ウェブビューアのアドレス
シミュレーションを開始すると、ターミナルに実際のアクセス URL が表示されます。デフォルトは `http://127.0.0.1:7000/static/` です。ポートが使用中の場合、MeshCat は自動的に次のポートを試すため、ターミナルに表示された URL を使用してください。
:::

<div className="rebot-step-flow">
<section className="rebot-step-item rebot-step-item--simulation">
<span className="rebot-step-number">S1</span>
<div className="rebot-step-content">
<h4>順運動学シミュレーション</h4>
<p className="rebot-step-label">シミュレーションデモ 1 · sim/fk_sim.py</p>

対話型の順運動学シミュレーションです。MeshCat で関節角度を入力してロボットアームの姿勢を可視化します。

**実行方法**：

```bash
uv run python example/sim/fk_sim.py
```

**対話型コマンド**：

- 6つの関節角度（度）をスペース区切りで入力
- 例：`0 0 0 0 0 0`
- 例：`45 -30 15 -60 90 -180`
- `q`/`quit`/`exit`：終了

**機能**：

- エンドエフェクタの位置と向きをリアルタイム表示
- 連続入力に対応し、さまざまな姿勢をテスト可能
- 整形された姿勢情報を出力

</div>
</section>

<section className="rebot-step-item rebot-step-item--simulation">
<span className="rebot-step-number">S2</span>
<div className="rebot-step-content">
<h4>逆運動学シミュレーション</h4>
<p className="rebot-step-label">シミュレーションデモ 2 · sim/ik_sim.py</p>

対話型の逆運動学シミュレーションです。目標姿勢から関節角度を自動的に求めて可視化します。

**実行方法**：

```bash
uv run python example/sim/ik_sim.py
```

**入力形式**：

- 位置のみ：`x y z`（メートル）
- 位置と向き：`x y z roll pitch yaw`（ラジアン）

**例**：

```bash
> 0.25 0.0 0.25              # Position only
> 0.25 0.0 0.25 0 0 0        # Position+Orientation
```

**機能**：

- 逆運動学の収束を自動判定
- 反復回数と誤差を表示
- ロボットの姿勢をリアルタイム更新

</div>
</section>

<section className="rebot-step-item rebot-step-item--simulation">
<span className="rebot-step-number">S3</span>
<div className="rebot-step-content">
<h4>軌道計画シミュレーション</h4>
<p className="rebot-step-label">シミュレーションデモ 3 · sim/traj_sim.py</p>

SE(3) の測地線に基づく軌道計画シミュレーションです。CLIK による追従と MeshCat でのアニメーション再生を含みます。

**実行方法**：

```bash
uv run python example/sim/traj_sim.py
```

**対話型コマンド**：

- 入力：`x y z [roll pitch yaw]`（メートル／ラジアン）
- Enter キーを押すとデフォルト設定を使用
- `q`：終了

**機能**：

- 現在位置から目標位置までの軌道を計画
- 最小ジャーク軌道プロファイルを使用
- 軌道の統計情報をリアルタイム表示
- MeshCat で軌道全体のアニメーションを再生
- 基準経路（灰色）と実際の経路（緑色）を表示

</div>
</section>

<section className="rebot-step-item rebot-step-item--simulation">
<span className="rebot-step-number">S4</span>
<div className="rebot-step-content">
<h4>可視化ツール</h4>
<p className="rebot-step-label">シミュレーションデモ 4 · viz_test.py</p>

MeshCat による可視化と逆運動学を使用して、シミュレーションされたロボットアームがハートを徐々に描き、その上に「LOVE」と書きます。

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/DM_MeshCat_LOVE.png" alt="Heart and LOVE drawing result of viz_test.py" />
</div>

**主な機能**：

- URDF モデルを読み込み、ロボットアームの動きを表示
- 逆運動学を点ごとに解き、ハートと文字の経路に沿って移動
- 灰色の線は理想的な経路を示し、赤色の線はシミュレーションされたエンドエフェクタの軌道を順次表示
- 文字の各画の間ではペンを上げて移動するため、接続線は描画されない
- 描画完了後に最大位置誤差を出力

**実行コマンド**：

プロジェクトのルートディレクトリから実行します：

```bash
uv run python viz_test.py
```

**手順**：

1. ターミナルに表示された MeshCat の URL をブラウザで開きます。
2. ターミナルに戻り、Enter キーを押してハートと LOVE の描画を開始します。
3. 描画が完了したら、ブラウザ内でドラッグしてさまざまな角度から結果を確認します。
4. もう一度 Enter キーを押してプログラムを終了します。

赤色の軌道はシミュレーションモデルの順運動学によって計算されたものであり、実機の測定値を表すものではありません。

</div>
</section>
</div>

---

## よくある質問

- **`Permission denied` エラーが発生する**
  `sudo chmod 666 /dev/ttyACM0` または `sudo chmod 666 /dev/can0` を実行して、デバイスの権限を設定したことを確認してください。

- **逆運動学の求解に失敗する、または結果が異常である**
  目標姿勢がロボットアームの作業空間内にあるか確認し、関節の可動範囲の設定が正しいことを確認してください。

- **重力補償の効果が十分でない**
  構造上の誤差や加工精度が原因である可能性があります。このプロジェクトの重力補償は URDF と Pinocchio に依存しています。URDF を実測したパラメータに合わせて修正してみてください（この作業は AI に依頼できます）。

---

## お問い合わせ

- **技術サポート**: [問題を報告](https://github.com/Seeed-Projects/reBotArm_control_py/issues)
- **プロジェクトリポジトリ**: [GitHub](https://github.com/Seeed-Projects/reBotArm_control_py)
- **フォーラム**: [Seeed Studio フォーラム](https://forum.seeedstudio.com/)

---

## 参考資料

- [Pinocchio 公式ドキュメント](https://stack-of-tasks.github.io/pinocchio/)
- [MeshCat 公式ドキュメント](https://github.com/rdeits/meshcat)
- [motorbridge SDK](https://github.com/motorbridge/motorbridge)

---

<div align="center">
  <strong>このプロジェクトが役に立ったら、ぜひスターを付けてください！</strong>
</div>
