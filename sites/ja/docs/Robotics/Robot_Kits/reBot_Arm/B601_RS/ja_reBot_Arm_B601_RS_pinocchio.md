---
description: このチュートリアルでは、reBot Arm B601-RS ロボットアームで Pinocchio と MeshCat を使用して運動学の解析と可視化を行う方法を紹介します。
title: B601-RS と Pinocchio
keywords:
  - Pinocchio
  - MeshCat
  - ロボットアーム
  - ロボット
  - LeRobot
  - 運動学
  - Robostride
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp
slug: /rebot_arm_b601_rs_pinocchio_meshcat
sku: 100019336
last_update:
  date: 2026-07-22
  author: LiJie
translation:
  skip: [zh-CN]
createdAt: '2026-06-11'
updatedAt: '2026-10-21'
url: https://wiki.seeedstudio.com/ja/rebot_arm_b601_rs_pinocchio_meshcat/
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';

# reBot Arm B601-RS Pinocchio & MeshCat

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp" alt="reBot Arm B601-RS" />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-B601-RS-Disassembly-Kit-Version-with-Power-Supply-Bundle.html" target="_blank" rel="noopener noreferrer">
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

<p align="center">
  <a href="https://github.com/stack-of-tasks/pinocchio">Pinocchio</a> は、ロボットの動力学解析と最適化のためのオープンソースライブラリです。効率的な順運動学・逆運動学、動力学計算、軌道計画を提供します。
</p>

<p align="center">
  <a href="https://github.com/rdeits/meshcat">MeshCat</a> は、ロボットの状態や動作軌道をリアルタイムで表示できるウェブベースの3D可視化ツールです。
</p>

このプロジェクトは、Pinocchio の強力な計算機能と MeshCat の直感的な可視化を組み合わせ、reBot Arm B601-RS 向けの運動学解析・デバッグツール一式を提供します。

<GitHubStarButton owner="Seeed-Projects" repo="reBotArm_control_py" />

---

## プロジェクトの特徴

1. **包括的な運動学解析**
   順運動学（FK）と逆運動学（IK）の計算に対応し、ロボットアームのエンドエフェクターの位置・姿勢をリアルタイムで求められます。

2. **リアルタイム3D可視化**
   追加のソフトウェアを使用せずに、MeshCat を通じてブラウザー上にロボットアームの状態と動作軌道をリアルタイムで表示します。

3. **軌道計画と追従**
   SE(3) 測地線軌道計画を実装し、CLIK（閉ループ逆運動学）による追従制御に対応します。

4. **重力補償制御**
   Pinocchio の動力学モデルに基づいて関節の重力トルクを計算し、ロボットアームが「浮いている」ような効果を実現します。基本版とエンドエフェクター速度ロック版の両方に対応します。

5. **マルチモードモーター制御**
   MIT、POS_VEL、VEL の制御モードに対応し、Damiao と Robostride の両方のモータープロトコルと互換性があります。

6. **オープンソースと拡張性**
   すべてのコードはオープンソースであり、必要に応じて制御アルゴリズムや可視化効果をカスタマイズできます。

## 仕様

このチュートリアルのハードウェアは [Seeed Studio](https://www.seeedstudio.com/) が提供しています。

| 項目 | 仕様 |
| ----------- | -------------- |
| ロボットアームモデル | reBot Arm B601-RS グリッパー付き組み立て済みキット |
| 自由度 | 6+1（グリッパー付き） |
| リーチ | 754.7 mm（グリッパー付き） / 587.5 mm（グリッパーなし） |
| 可搬重量 | 定格荷重 2.5 kg / 最大荷重 5 kg |
| 関節可動範囲 | J1: ±150° / J2: 220° ~ 0° / J3: 220° ~ 0° / J4: ±90° / J5: ±90° / J6: ±180° / グリッパー: 345° ~ 0° |
| 繰り返し精度 | 0.1 mm |
| 自重 | 6.7 kg |
| サーボモーター | RobStride 06 × 3 / RobStride 00 × 4 |
| 通信 | CAN バス @ 1 Mbps |
| 動作電圧 | DC 48V |
| 電源 | DC 48V 15A |
| 動作温度 | -20°C ~ 50°C |
| 制御方法 | PC |

### 対応ソフトウェアプラットフォーム

| プラットフォーム | 対応状況 |
| ---------- | --------------- |
| ROS1 | ✅ |
| MoveIt1 | ✅ |
| ROS2 | ✅ |
| MoveIt2 | ✅ |
| Python | ✅ |
| LeRobot | ✅ |
| Isaac Sim | ✅ |
| Pinocchio | ✅ |

### 関節モーターのパラメーター

| 項目 | RobStride 00 | RobStride 06 |
| ----------- | -------------- | -------------- |
| 定格電圧 | 48V | 48V |
| 定格電流 | 4.7 Apk ± 10% | 14.3 Apk ± 10% |
| ピーク電流 | 15.5 Apk ± 10% | 57 Apk ± 10% |
| 定格トルク | 5 N.m | 11 N.m |
| ピークトルク | 14 N.m | 36 N.m |
| 定格速度 | 100 rpm ± 10% | 100 rpm ± 10% |
| 無負荷最高速度 | 315 rpm ± 10% | 480 rpm ± 10% |
| 減速比 | 10 : 1 | 9 : 1 |
| 極対数 | 28 | — |
| モーターインダクタンス | 750 ± 20 μH | 0.165 mH ± 10% |
| 線間抵抗 | 1.5 ± 10% Ω | 0.23 ± 10% Ω |
| 外径 | 57 mm | 82 mm |
| 高さ | 51 ± 1 mm | 49 ± 0.5 mm |
| モーター重量 | 310 g ± 3 g | 621 g |
| エンコーダー分解能 | 14 bit（単回転アブソリュート） | |
| エンコーダー数 | 2 | |
| エンコーダーの種類 | 磁気エンコーダー（単回転） | |
| 制御インターフェース | CAN @ 1 Mbps | |
| デバッグインターフェース | UART @ 921600 bps | |
| 制御モード | MIT モード / 速度モード / 位置モード / トルクモード | |
| 保護機能 | 過熱保護：モーターのサーミスター温度が 145°C を超過<br />低電圧保護：モーター電圧が保護電圧の 12V を下回る | |

## 部品表（BOM）

| 部品 | 数量 | 同梱 |
| ----------- | ---------- | ---------- |
| reBot Arm B601-RS ロボットアーム | 1 | ✅ |
| CANABLE | 1 | ✅ |
| 電源アダプター（DC 48V 15A） | 1 | ✅ |
| USB-C ケーブル | 1 | ✅ |
| グリッパー | 1 | ✅ |

## 環境要件

:::caution 前提条件 — まずアームのクイックスタートを完了してください
このチュートリアルに進む前に、以下を含む **[reBot Arm B601-RS クイックスタート](/ja/rebot_b601_rs_getting_started)** の手順を最初から最後まで**必ず**完了してください。

- ハードウェアの開梱、配線、電源投入時のチェックリスト
- CAN チャネルの起動（`can0` @ 1 Mbps）とデバイス権限の設定（`sudo chmod 666 /dev/can0`）
- すべての関節のゼロ点校正（`2_zero_and_read.py`）と、MIT / POS_VEL モードでアームを制御できることの確認

このチュートリアルは、アームが CAN バス上ですでに応答し、関節のゼロ点校正が完了し、操作者が安全上の制限（**アームの到達可能な作業空間の70%以内**に留めること）を理解していることを前提としています。クイックスタートを省略すると、モーターの設定不良、関節のストール、アームの落下につながる可能性があります。
:::

| 項目 | 要件 |
| ------ | ------------- |
| **Python** | 3.10+ |
| **オペレーティングシステム** | Ubuntu（Ubuntu 24.04 LTS 推奨） |
| **通信インターフェース** | CAN インターフェース（can0） |
| **電源** | DC 48V 15A |

:::caution
ロボットアームでサンプルを実行する際は、アームの到達可能な作業空間の70%以内で動作させる必要があります。この範囲外に長時間留まると、第2関節のモーターがストール保護状態に入り、アームが落下します。
:::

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
`uv sync` は、仮想環境が存在しない場合は自動的に作成し、`pyproject.toml` と `uv.lock` に基づいてすべての依存関係をインストールします。
:::

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4>RS ハードウェア構成に切り替える</h4>
<p className="rebot-step-label">ステップ 3</p>

この Wiki は **reBot Arm B601-RS** を対象としています。サンプルを実行する前に、`config/rebotarm.yaml` のハードウェア構成を DM 版から RS 版に切り替えてください。

```yaml
# Before modification
hardware_yaml: "rebotarm_dm.yaml"

# After modification
hardware_yaml: "rebotarm_rs.yaml"
```

:::caution
この設定を変更しない場合、プログラムは Damiao モータープロトコルを使用して通信するため、RS モーターが認識されないか、正常に動作しません。
:::

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">
<h4>CAN チャネルを設定する</h4>
<p className="rebot-step-label">ステップ 4</p>

:::tip CAN チャネルの設定
実機制御のサンプルを実行してモーターをデバッグする前に、CAN チャネルを設定する必要があります（PCAN-USB の場合、再接続後に再設定が必要です）。

```bash
# PCAN-USB should usually appear directly as can0 or can1
sudo modprobe peak_usb
ip -br link

# If can0 appears, set the bitrate
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000 
sudo ip link set can0 up    # Bring up can0
```

:::

<details className="rebot-demo-details">
<summary>デバッグツール（異常発生時のみ使用）</summary>

**単一モーターコンソール — Robostride RS06（`0x01rs06_test.py`）**

motorbridge SDK を直接使用して Robostride RS06 の単一モーターテストを行います。RS06 モーターは **CAN バス**経由で通信します。

**実行コマンド**：

```bash
uv run python example/0x01rs06_test.py
```

**対話型コマンド**：

| コマンド | 説明 |
| --------- | ------------- |
| `enable` / `disable` | 有効化／無効化 |
| `set_zero` | ソフトウェア上のゼロ位置を設定 |
| `state` | 現在の状態を表示 |
| `ping` | モーターに ping を送信して応答を取得 |
| `clear_error` | モーターのエラーをクリア |
| `mode <mit/posvel/vel>` | 制御モードを切り替え |
| `mit <pos> [vel] [kp] [kd]` | MIT モードのコマンド |
| `posvel <pos> [vlim]` | POS_VEL モードのコマンド |
| `vel <velocity>` | 速度専用モードのコマンド |
| `read_param <id> [type]` | モーターのパラメーターを読み取り |
| `write_param <id> <value> [type]` | モーターのパラメーターを書き込み |
| `loop` | ループ制御モードに移行 |
| `q` / `quit` | 終了 |

**注**：Robostride モーターは CAN インターフェース（デフォルトは `can0`）を使用し、ホスト／フィードバック ID のデフォルトは `0xFD` です。モーターのテスト時には、正常に読み取りと制御を行うため、まずモーターを無効にしてから再度有効にする必要があります。

---

**ゼロ点校正と角度監視（`2_zero_and_read.py`）**

すべての関節のゼロ位置を自動的に設定し、関節角度をリアルタイムで表示します。

**実行コマンド**：

```bash
uv run python example/2_zero_and_read.py

# Example output
-0.12  +0.23  -6.42  +41.74  -0.45  -0.01  -0.01
```

---
</details>

</div>
</section>
</div>

---

## MIT / POS_VEL コントローラーのパラメーター調整 {#tune-controller-params}

このセクションでは、**MIT モード**と**POS_VEL モード**におけるアームの各関節のコントローラーパラメーターの**変更方法**と、変更を反映させる方法を説明します。

:::tip このセクションでは「どこを／どのように変更するか」のみを扱い、「どの値を使用するか」は扱いません
適切なパラメーターは、**実機での調整**によってのみ得られます。このセクションでは、パラメーターの保存場所、各フィールドの制御内容、変更を反映して検証する方法のみを扱います。具体的な調整方法（試行錯誤法、ジーグラー・ニコルス法など）については、モーター制御に関する一般的な資料を参照してください。
:::

### 設定ファイルの場所

| ハードウェアバージョン | モーター設定ファイル | 切り替え設定 |
| --- | --- | --- |
| **reBot Arm B601-RS**（本ドキュメント） | `config/rebotarm_rs.yaml` | `config/rebotarm.yaml` で `hardware_yaml: "rebotarm_rs.yaml"` を設定 |
| **reBot Arm B601-DM** | `config/rebotarm_dm.yaml` | `config/rebotarm.yaml` で `hardware_yaml: "rebotarm_dm.yaml"` を設定 |

:::caution `rebotarm.yaml` を直接編集しないでください
このファイルには `hardware_yaml: ...` の1行のみが含まれています。すべてのモーターパラメーターは `rebotarm_rs.yaml` / `rebotarm_dm.yaml` にあります。
:::

### 設定ファイルの構造

各関節にはそれぞれ設定項目があり、**制御モード**ごとにグループ化されています：

```yaml
joints:
  - name: joint1
    motor_id: 0x01
    feedback_id: 0xFD
    model: "rs-06"
    vendor: "robstride"
    MIT:
      kp: 50.0
      kd: 3.0
    POS_VEL:
      vel_kp: 12.0
      vel_ki: 0.1
      pos_kp: 13.0
      vlim: 10.0
  # ... joint2 ~ joint6 follow the same structure ...
```

探し方：

- **関節名で探す**：関節を変更するには、`- name: jointX` ブロックを探します。
- **モードで探す**：その関節の下にある `MIT:` には MIT モードのパラメーター、`POS_VEL:` には POS_VEL モードのパラメーターが格納されています。
- **現在のモードによって送信される設定が決まります**：スクリプトは `mode mit` / `mode posvel` でモードを切り替えます。モーターには対応するサブブロックのパラメーターが送信されます。

### MIT モードのフィールドの意味

| フィールド | 役割 |
| --- | --- |
| `kp` | 位置ループの比例ゲイン：目標位置への追従の「剛性」を表します。 |
| `kd` | 速度ループの減衰ゲイン：位置誤差による振動を抑制します。 |

### POS_VEL モードのフィールドの意味

| フィールド | 役割 |
| --- | --- |
| `vel_kp` | 速度ループの比例ゲイン。 |
| `vel_ki` | 速度ループの積分ゲイン。 |
| `pos_kp` | 位置ループの比例ゲイン（位置・速度ハイブリッド制御で `vlim` と組み合わせて動作します）。 |
| `vlim` | 速度制限。動作速度の上限を設定します。 |

:::warning フィールドの定義はメーカーによって異なります
Damiao（DM）と Robostride（RS）のモーターではプロトコル層の単位が異なるため、**同じフィールド名でもメーカー間で比較できません**。RS の `vel_kp` の変更と DM の `vel_kp` の変更は意味が異なります。各 YAML はそれぞれのフィールド順序に従って解釈し、設定ファイル間で値を比較しないでください。
:::

:::caution 調整前にテスト範囲を限定してください
複数の関節で `kp` / `kd` を大きく変更すると、いずれかの関節の方向や符号が間違っている場合、直ちに振動、過電流、または機械的なストッパーへの衝突が発生する可能性があります。調整前にアームの作業範囲を片付け、**一度に1つの関節と1つのモードを、小さな変更幅で**テストするよう計画してください。
:::

### 編集手順

1. **実行中のスクリプトをすべて停止します**。モーターが有効な状態で YAML を編集すると、変更はすぐには反映されず、動作の不整合が発生しやすくなります。
2. **対応する YAML ファイルを編集します**：

   ```bash
   # Example for RS
   vim config/rebotarm_rs.yaml
   ```

   - 調整が必要な関節（例：`joint1`）のみを変更し、関係のない関節は変更しないでください。
   - 1つの関節内では、調整が必要なモード（MIT または POS_VEL）のみを変更し、理由なく他のモードのフィールドを変更しないでください。
3. **YAML のインデントを維持します**：各レベルはスペース2つで、キーと値は `:` で区切ります。インデントが間違っていると `yaml.safe_load` による解析が失敗し、すべてのパラメーターがデフォルト値に戻ります。
4. **保存後にスクリプトを再起動します**。YAML はスクリプトの起動時に一度だけ読み込まれるため、**実行中の編集はすぐには反映されません**。
5. **単一関節で検証します**：アーム全体のテストを行う前に、demo3（MIT）/ demo4（POS_VEL）などのスクリプトを使用し、**1つの関節を小さく動かして**変更を検証します。

### 変更が反映されたことの確認

- **実行時の観察**：demo3 / demo4 でモーターを有効にし、`state` を確認します。パラメーターが変わっていないように見える場合や、モーターが以前とまったく同じ動作をする場合は、YAML の編集が正しくないか、デフォルト値で上書きされています。
- **YAML の自己確認**：Python で直接解析し、1つの関節のフィールドを出力して、値が先ほど書き込んだ内容と一致することを確認します：

  ```bash
  uv run python -c "import yaml; print(yaml.safe_load(open('config/rebotarm_rs.yaml'))['joints'][0])"
  ```

- **簡単な復元**：`git checkout config/rebotarm_rs.yaml` でリポジトリのデフォルト設定に戻せます。

---

## 基本制御テスト

<div className="rebot-step-flow">
<section className="rebot-step-item rebot-step-item--optional">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4>MIT モードによる全関節制御</h4>
<p className="rebot-step-label">デモ 3 · 3_mit_control.py</p>

すべての関節で一律に MIT モードを使用し、各サイクルで制御コマンドを同期して送信します。

**入力**：すべての関節角度（度）をスペースで区切って入力します。グリッパーが設定されている場合は、追加でグリッパーの角度が必要です。

:::danger 任意 — この例には滑らかな軌道計画がありません
この例では目標関節角度をモーターに直接送信し、**経路や速度の計画は行いません**。目標値を大きく変更すると、突然高速で動作し、過電流保護が作動する可能性があります。

- この例はチュートリアルの完了に必須ではありません。安全で滑らかなアームの動作が目的の場合は、**この例をスキップ**して、[滑らかな軌道による IK 制御（`8_arm_traj_control.py`）](#demo8-軌道制御)に直接進んでください。
- 低レベルの MIT 関節制御を検証する必要がある場合にのみ実行してください。まず1つの関節を5～10度だけ動かし、応答と方向を確認してから変更幅を徐々に大きくしてください。
- 実行前にアームの作業範囲を片付け、すぐに電源を切れるようにしてください。
:::

<details className="rebot-demo-details">
<summary>実行手順を表示（任意）</summary>

**実行コマンド**：

```bash
uv run python example/3_mit_control.py
> 30 0 0 0 0 0 # Control motor 1 to rotate 30 degrees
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
<h4>POS_VEL モードによる全関節制御（任意）</h4>
<p className="rebot-step-label">デモ 4 · 4_pos_vel_control.py</p>

:::warning 任意 — デフォルトのパラメーターでは滑らかな動作は保証されません
この例では各関節の目標位置を直接更新し、完全な軌道計画は含まれていません。**reBot Arm B601-RS** では、POS_VEL（位置・速度）モードで良好な結果を得るために**別途パラメーターの調整**も必要です。デフォルトのパラメーターでは、適切に調整された MIT モードよりも一般的に動作が滑らかではありません。

この例はチュートリアルの完了に必須ではありません。POS_VEL モードのデバッグが特に必要な場合を除き、**この例をスキップ**して、[滑らかな軌道による IK 制御（`8_arm_traj_control.py`）](#demo8-軌道制御)に直接進んでください。実行する場合は、目標値の変更を小さく抑え、人や機器をアームの作業範囲の外に置いてください。
:::

すべての関節の目標角度を入力し、POS_VEL（位置・速度）ハイブリッドモードでモーターを制御します。適切に調整すると、このモードでは目標角度に到達するまでの速度を制限できます。この例自体には、完全な滑らかな軌道計画は含まれていません。

<details className="rebot-demo-details">
<summary>実行手順を表示（任意）</summary>

**実行コマンド**：

```bash
uv run python example/4_pos_vel_control.py
> 30 0 0 0 0 0 # Control motor 1 to rotate 30 degrees
> state
  pos (deg): ['+29.99', '+0.00', '-45.00', '+0.00', '+0.00', '+0.00']
> q # Exit system
```

</details>

</div>
</section>
</div>

## 運動学テスト

<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">5</span>
<div className="rebot-step-content">
<h4>順運動学テスト</h4>
<p className="rebot-step-label">デモ 5 · 5_fk_test.py</p>

関節角度に基づいてエンドエフェクターの姿勢を計算します。

**入力**：6つの関節角度（度）

**出力**：

- エンドエフェクターの位置（X、Y、Z）— 単位：メートル
- 回転行列（3×3）
- オイラー角（ロール／ピッチ／ヨー）— 単位：度

**例**：

```bash
uv run python example/5_fk_test.py
> 0 0 0 0 0 0
> 45 -30 15 -60 90 180
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">6</span>
<div className="rebot-step-content">
<h4>逆運動学テスト</h4>
<p className="rebot-step-label">デモ 6 · 6_ik_test.py</p>

エンドエフェクタの目標姿勢に基づいて関節角度を求めます。

**入力形式**：

- 位置のみ：`<x> <y> <z>`（メートル）
- 位置 + 姿勢：`<x> <y> <z> <roll> <pitch> <yaw>`（度）

**例**：

```bash
uv run python example/6_ik_test.py
> 0.25 0.0 0.15              # Position only
> 0.25 0.0 0.15 0 0 0        # Position + orientation
```

</div>
</section>

<section className="rebot-step-item rebot-step-item--optional">
<span className="rebot-step-number">7</span>
<div className="rebot-step-content">
<h4>MIT モードでの逆運動学制御（任意）</h4>
<p className="rebot-step-label">デモ 7 · 7_arm_ik_control.py</p>

MIT モードで逆運動学（IK）を使用し、ロボットアームのエンドエフェクタの移動先となる3次元座標（X、Y、Z）と姿勢（オイラー角）を指定します。

**入力形式**：

- 位置のみ：`<x> <y> <z>`（メートル）
- 位置 + 姿勢：`<x> <y> <z> <roll> <pitch> <yaw>`（度）
- `state` を入力：各関節の現在の実際の角度をラジアンで表示します。
- `end_state` を入力：エンドエフェクタの空間内における現在の実際の座標（m）とオイラー角（rad）を表示します。

:::danger 任意 — この例には滑らかな軌道計画がありません
この例では、**経路や速度の計画を行わず**、逆運動学の解を関節の目標値として直接送信します。目標姿勢を大きく変更すると、突然高速で動き、過電流保護が作動する可能性があります。

- この例はチュートリアルの完了に必須ではありません。ほとんどの場合、**この例をスキップ**し、最小ジャークによる加減速計画を含む次のセクション、[滑らかな軌道による逆運動学制御（`8_arm_traj_control.py`）](#デモ8-軌道制御)を使用してください。
- 軌道計画なしの逆運動学制御を比較またはデバッグする必要がある場合にのみ実行してください。最初の目標は、エンドエフェクタの現在位置から5～10 cm以内に設定してください。
- 実行前に、目標姿勢に到達可能であることを確認し、作業空間から人や障害物を遠ざけ、すぐに電源を切れるようにしてください。
:::

<details className="rebot-demo-details">
<summary>実行手順を表示（任意）</summary>

**実行コマンド**：

```bash
uv run python example/7_arm_ik_control.py

#Usage A
> 0.3 0.0 0.4 # Position only (orientation defaults to 0), move the arm end-effector to 0.3 meters forward and 0.4 meters above.

#Usage B
> 0.3 0.0 0.4 0.0 0.0 0.5 # Control both position and orientation: move to the specified position while rotating the wrist yaw angle by 0.5 radians.

> ctrl + c # Exit system
```

</details>

</div>
</section>

<section className="rebot-step-item rebot-step-item--recommended">
<span className="rebot-step-number">8</span>
<div className="rebot-step-content">
<h4 id="demo8-traj-control">滑らかな軌道による逆運動学制御（推奨）</h4>
<p className="rebot-step-label">デモ 8 · 8_arm_traj_control.py</p>

MIT モードで逆運動学（IK）を使用し、目標時間内に等速または滑らかな加減速の動作軌道を自動計画することで、関節の激しい振動を防ぎます。

**入力形式**：

- 位置のみ：`<x> <y> <z>`（メートル）
- 位置 + 姿勢：`<x> <y> <z> <roll> <pitch> <yaw>`（度）
- 位置 + 姿勢 + 時間（デフォルト 2.0）：`<x> <y> <z> <roll> <pitch> <yaw> <time>`（度）
- `state` を入力：各関節の現在の実際の角度をラジアンで表示します。
- `end_state` を入力：エンドエフェクタの空間内における現在の実際の座標（m）とオイラー角（rad）を表示します。

**実行コマンド**：

```bash
uv run python example/8_arm_traj_control.py

#Usage A
> 0.3 0.0 0.4 # Position only, orientation defaults to 0, default movement time is 2.0 seconds

#Usage B
> 0.3 0.0 0.4 0.0 0.0 0.5 # Control both position and orientation: move to the specified position while rotating the wrist yaw angle by 0.5 radians, default movement time is 2.0 seconds

#Usage C
> 0.3 0.0 0.4 0.0 0.0 0.0 5.0 # Move the arm to the specific position and specify 5.0 seconds to slowly move there. (Note: If entering time, the preceding orientation parameters 0 0 0 cannot be omitted)

> ctrl + c # Exit system
```

:::tip 姿勢のずれが見られる場合は？
**読み取ったエンドエフェクタの姿勢**が**指令した目標姿勢**と異なり、**姿勢自体には到達可能**な場合（作業空間外や特異点ではない場合）、MIT / POS_VEL コントローラのパラメータに問題がある可能性があります。その場合は、前述の [MIT / POS_VEL コントローラパラメータの調整](#コントローラパラメータの調整)セクションを参照し、「単一関節、モードごと、少しずつ」の方法で `kp` / `kd` などを手動調整してください。調整後、この例に戻って確認してください。
:::

</div>
</section>
</div>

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

- ロボットアームが任意の姿勢で「浮いた」状態になります
- 手を離しても自重で落下しません
- 手動で任意の位置に動かせます

:::caution 通常終了時は安全に原点復帰します
`Ctrl+C` でスクリプトを通常停止すると、まず重力補償制御を停止し、高いゲインと重力フィードフォワードによって現在の姿勢を保持します。その後、最小ジャーク軌道に沿ってアームをゼロ位置に戻し、原点復帰が完了してから接続を切断し、モーターを無効にします。

自動原点復帰には、プログラムの正常な実行、通信、電源が必要です。アームの作業空間に人や障害物を近づけず、原点復帰中にアームを支えられるようにしてください。通信障害、予期しない電源喪失、強制終了によって保護シーケンスが完了しない場合があります。異常な動作が発生した場合は、直ちに電源を切ってください。
:::

**実行コマンド**：

```bash
uv run python example/9_gravity_compensation.py
```

**出力**：

- 各関節の目標トルクをリアルタイムで表示します（N·m）
- `Ctrl+C` を押すと停止して接続を切断します

:::tip 各関節の補償の調整
構造上の摩擦や組み立ての違いにより、一部の関節の補償が不足または過剰になる場合は、コード内の `tau_g` 配列の対応する要素に追加の倍率を適用できます。

```python
tau_g[x] *= y  # x is the joint motor id, y is the compensation factor, usually starting from 1
# This compensation is generally only used for joints 2 and 3
```

例えば、`tau_g[2] *= 1.2` は関節2の重力補償トルクを20%増加させることを意味します。一度に過度な変更を加えないよう、実際の浮遊状態を確認しながら項目ごとに調整することを推奨します。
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
  - 目標関節角度 `q_target` はロックされたままになります
  - ロボットアームは現在の位置でロックされます
- エンドエフェクタの速度がしきい値を超えた場合：
  - `q_target` が現在の関節角度に更新されます
  - 手で押して位置を変更できます

**期待される動作**：

- ロボットアームは現在の位置でロックされ、目標角度を変更するには力が必要です
- 基本版より安定しており、姿勢の維持が必要な場面に適しています

:::caution 通常終了時は安全に原点復帰します
`Ctrl+C` でスクリプトを通常停止すると、まず重力補償制御を停止し、高いゲインと重力フィードフォワードによって現在の姿勢を保持します。その後、最小ジャーク軌道に沿ってアームをゼロ位置に戻し、原点復帰が完了してから接続を切断し、モーターを無効にします。

自動原点復帰には、プログラムの正常な実行、通信、電源が必要です。アームの作業空間に人や障害物を近づけず、原点復帰中にアームを支えられるようにしてください。通信障害、予期しない電源喪失、強制終了によって保護シーケンスが完了しない場合があります。異常な動作が発生した場合は、直ちに電源を切ってください。
:::

**実行コマンド**：

```bash
uv run python example/10_gravity_compensation_lock.py
```

**出力**：

- ロック状態をリアルタイムで表示します（ロック中 / 更新）
- エンドエフェクタの並進速度、角速度
- 各関節の重力補償トルク（N·m）
- `Ctrl+C` を押すと停止して接続を切断します

:::tip 各関節の補償の調整
構造上の摩擦や組み立ての違いにより、一部の関節の補償が不足または過剰になる場合は、コード内の `tau_g` 配列の対応する要素に追加の倍率を適用できます。

```python
tau_g[x] *= y  # x is the joint motor id, y is the compensation factor, usually starting from 1
# This compensation is generally only used for joints 2 and 3
```

例えば、`tau_g[2] *= 1.2` は関節2の重力補償トルクを20%増加させることを意味します。一度に過度な変更を加えないよう、実際の浮遊状態を確認しながら項目ごとに調整することを推奨します。
:::

**安全テストの設定**：
安全性テストのために指定した関節のみを有効にするには、スクリプトの先頭にある `ENABLED_JOINTS` リストを変更します。

```python
ENABLED_JOINTS = ["joint1"]  # Enable only joint1
```

</div>
</section>
</div>

---

## 手動操作による減衰とばね復帰

デモ 11 では、B601-RS のハンドルを異なる 2 つの速度で押し、減衰が動きに抵抗する感覚を確かめます。デモ 12 では、ハンドルを開始姿勢から少し動かして保持します。動きを止めた後も、その姿勢に向かって引き戻される感覚を確かめられます。

**サンプルを取得します。** アームに接続された Linux コンピューターで、プロジェクトを保存しているディレクトリ内でターミナルを開きます。サンプルを含む SDK ブランチを専用のディレクトリにクローンし、残りのコマンドをそこで実行します。

```bash
git clone --branch codex/cartesian-damping https://github.com/Seeed-Projects/reBotArm_control_py.git reBotArm_control_py_demos
cd reBotArm_control_py_demos
uv sync --locked
```

:::caution アームを有効にする前に
前述の CAN 設定とゼロ点キャリブレーションを完了してください。他のモーター制御プログラムをすべて終了し、グリッパーを空にしてください。手動操作とゼロ点への復帰の両方に必要なスペースを確保してください。ゼロ位置に支持台を用意してください。事前チェックと起動中はアームを支え、各操作の間は常にアームの重さを支えられるようにしてください。
:::

各デモでは、**読み取り専用の事前チェック**を行った後、別の**動作コマンド**を実行します。デフォルトの CAN インターフェースは `can0` です。アームが `can1` に接続されている場合は、両方のコマンドに `--channel can1` を追加してください。事前チェックでは、6 つの関節すべてから約 1 秒間フィードバックを読み取ります。動作を開始する前に、`只读反馈通过`（読み取り専用フィードバックチェックに合格）が表示され、正常に終了するのを待ってください。フィードバックが得られない場合は、電源と CAN インターフェースを確認してください。事前チェックで関節のドリフトが 0.5° を超えると報告された場合は、アームを動かないように支えてチェックを繰り返してください。

<div className="rebot-step-flow">
<section className="rebot-step-item rebot-step-item--caution">
<span className="rebot-step-number">11</span>
<div className="rebot-step-content">
<h4>2 つの速度で抵抗を比較する</h4>
<p className="rebot-step-label">デモ 11 · 11_rs_hand_guided_damping.py</p>

ハンドルを動かないように支え、事前チェックを実行します。

```bash
uv run python example/11_rs_hand_guided_damping.py --preflight
```

事前チェックに合格したら、デモを開始します。

```bash
uv run python example/11_rs_hand_guided_damping.py
```

1. `手动拖动已就绪`（手動操作の準備完了）と `ON` が表示されるのを待ちます。ハンドルをゆっくりと少し押します。いったん止めてから、同じ方向に少し速く動かします。
2. 感じた抵抗を、ターミナルに表示されるエンドエフェクターの速度（m/s）と最大追加減衰トルク（N·m）と比較します。速度が高いほど抵抗が大きく感じられるはずです。アームが静止しているときは、追加減衰トルクがほぼゼロになるはずです。
3. アームを静止させた状態で、実行中のターミナルに `off` と入力して Enter キーを押します。同じ動作を繰り返し、重力補償のみの場合の抵抗を確かめます。動きを止め、`on` と入力して Enter キーを押すと、減衰が再び有効になります。
4. [ゼロ点に戻して終了する](#ゼロ点に戻して終了する)に従います。プログラムが終了するのを待ってから、デモ 12 を開始します。

</div>
</section>
<section className="rebot-step-item rebot-step-item--caution">
<span className="rebot-step-number">12</span>
<div className="rebot-step-content">
<h4>ハンドルが基準姿勢に向かって引き戻される感覚を確かめる</h4>
<p className="rebot-step-label">デモ 12 · 12_rs_cartesian_impedance.py</p>

関節の可動範囲内で、すべての方向に動かせる余裕のある姿勢でハンドルを支えます。事前チェックを実行します。

```bash
uv run python example/12_rs_cartesian_impedance.py --preflight
```

事前チェックに合格したら、その姿勢でハンドルを動かないように支え、デモを開始します。

```bash
uv run python example/12_rs_cartesian_impedance.py
```

1. `已将当前末端位置和姿态设为弹簧参考`（ばねの基準を設定済み）と `手动拖动已就绪`（手動操作の準備完了）が表示されるのを待ちます。ハンドルの位置と向きを確認します。この 2 つが基準姿勢となります。
2. ハンドルを回転させずにゆっくりと少し動かし、そのまま静止させます。開始位置に向かって引っ張られる感覚が続くはずです。ターミナルの `参考偏差` には、基準からの距離がミリメートル単位で、向きの誤差が度単位で表示されます。
3. アームを支えられるようにしながら、押す力を徐々に弱めます。ハンドルが基準に向かって動き、距離の表示値が減少するか確認します。`已达力矩限幅`（トルク制限に到達）が表示されたままの場合は、次回は移動距離を短くしてください。
4. 新しい基準を選ぶには、動きを止め、`off` と入力して Enter キーを押します。ハンドルを支えながら新しい姿勢に移動します。静止させた状態で `on` と入力し、Enter キーを押します。再び軽く押して、新しい基準に向かって引っ張られる感覚を確かめます。

Linux デスクトップでは、動作コマンドに `--ui` を追加すると、姿勢誤差とトルク制限の状態をウィンドウで確認できます。終了後に複数回の復帰を比較するには、`logs/rs_cartesian_impedance_*.csv` に一致する CSV ファイルを開き、`position_error_mm` と `orientation_error_deg` を確認します。

</div>
</section>
</div>

### ゼロ点に戻して終了する

どちらのデモでも、ハンドルを停止させ、復帰経路に障害物がないことを確認します。実行中のターミナルに `q` と入力して Enter キーを押します。6 つの関節すべてがキャリブレーション済みのゼロ位置に戻ります。指示が表示されたら、アームの重さを支えるか、支持台に載せてください。プログラムが徐々にトルクを下げ、モーターを無効にして終了するまで待ちます。手動操作中に `Ctrl+C` を 1 回押しても、ゼロ点への復帰が要求されます。復帰中またはトルクの低減中にもう一度押すと、処理が中断され、モーターの無効化が試みられます。

---

## シミュレーション環境

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/meshcat_RS.png" alt="MeshCat simulation of the reBot Arm B601-RS" />
</div>

:::tip MeshCat ウェブビューアーのアドレス
シミュレーションを開始すると、ターミナルに実際のアクセス URL が表示されます。デフォルトは `http://127.0.0.1:7000/static/` です。ポートが使用中の場合、MeshCat は自動的に次のポートを試すため、ターミナルに表示された URL を使用してください。
:::

<div className="rebot-step-flow">
<section className="rebot-step-item rebot-step-item--simulation">
<span className="rebot-step-number">S1</span>
<div className="rebot-step-content">
<h4>順運動学シミュレーション</h4>
<p className="rebot-step-label">シミュレーションデモ 1 · sim/fk_sim.py</p>

関節角度を入力することで、ロボットアームの姿勢を MeshCat で可視化する対話型の順運動学シミュレーションです。

**実行コマンド**：

```bash
uv run python example/sim/fk_sim.py
```

**対話型コマンド**：

- 6 つの関節角度（度）をスペース区切りで入力
- 例：`0 0 0 0 0 0`
- 例：`45 -30 15 -60 90 -180`
- `q`/`quit`/`exit`：終了

**機能**：

- エンドエフェクターの位置と向きをリアルタイムで表示
- 連続入力に対応し、さまざまな姿勢をテスト
- 整形された姿勢情報を出力

</div>
</section>

<section className="rebot-step-item rebot-step-item--simulation">
<span className="rebot-step-number">S2</span>
<div className="rebot-step-content">
<h4>逆運動学シミュレーション</h4>
<p className="rebot-step-label">シミュレーションデモ 2 · sim/ik_sim.py</p>

目標姿勢に対する関節角度を自動的に求め、可視化する対話型の逆運動学シミュレーションです。

**実行コマンド**：

```bash
uv run python example/sim/ik_sim.py
```

**入力形式**：

- 位置のみ：`x y z`（メートル）
- 位置 + 向き：`x y z roll pitch yaw`（ラジアン）

**例**：

```bash
> 0.25 0.0 0.25              # Position only
> 0.29545 0.0 0.28664 0 0.17453 0  # Position + orientation
```

**機能**：

- IK が収束するかどうかを自動的に判定
- 反復回数と誤差を表示
- ロボットの姿勢をリアルタイムで更新

</div>
</section>

<section className="rebot-step-item rebot-step-item--simulation">
<span className="rebot-step-number">S3</span>
<div className="rebot-step-content">
<h4>軌道計画シミュレーション</h4>
<p className="rebot-step-label">シミュレーションデモ 3 · sim/traj_sim.py</p>

CLIK 追従と MeshCat アニメーション再生を含む、SE(3) 測地線軌道計画シミュレーションです。

**実行コマンド**：

```bash
uv run python example/sim/traj_sim.py
```

**対話型コマンド**：

- 入力：`x y z [roll pitch yaw]`（メートル／ラジアン）
- Enter キーをそのまま押すとデフォルト設定を使用
- `q`：終了

**機能**：

- 現在位置から目標姿勢までの軌道を計画
- 最小ジャーク軌道プロファイルを使用
- 軌道の統計情報をリアルタイムで表示
- MeshCat で軌道全体のアニメーションを再生
- 基準経路（灰色）と実際の経路（緑色）を表示

</div>
</section>

<section className="rebot-step-item rebot-step-item--simulation">
<span className="rebot-step-number">S4</span>
<div className="rebot-step-content">
<h4>可視化ツール</h4>
<p className="rebot-step-label">シミュレーションデモ 4 · viz_test.py</p>

MeshCat による可視化と逆運動学に基づき、シミュレーションされたロボットアームがハートを徐々に描き、その上に「LOVE」と書きます。

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS_MeshCat_LOVE.png" alt="Heart and LOVE drawing result of viz_test.py" />
</div>

**主な機能**：

- URDF モデルを読み込み、ロボットアームの動きを表示
- 逆運動学を点ごとに解き、ハートと文字の経路に沿って移動
- 灰色の線は理想的な経路を示し、赤色の線はシミュレーションされたエンドエフェクターの軌道を順次表示
- 文字の画の間はペンを上げて移動するため、接続線は描画されない
- 描画完了後に最大位置誤差を出力

**実行コマンド**：

プロジェクトのルートディレクトリから実行します：

```bash
uv run python viz_test.py
```

**手順**：

1. ターミナルに表示された MeshCat の URL をブラウザーで開きます。
2. ターミナルに戻り、Enter キーを押してハートと「LOVE」の描画を開始します。
3. 描画が完了したら、ブラウザー内でドラッグしてさまざまな角度から結果を確認します。
4. もう一度 Enter キーを押してプログラムを終了します。

赤い軌跡はシミュレーションモデルの順運動学によって計算されたものであり、実機の測定値を表すものではありません。

</div>
</section>
</div>

---

## よくある質問

- **`Permission denied` エラーが発生する**
  `sudo chmod 666 /dev/ttyACM0`（Damiao）または `sudo chmod 666 /dev/can0`（Robostride）を実行して、デバイスの権限を設定してください。

- **逆運動学の計算に失敗する、または結果が異常である**
  目標姿勢がロボットアームの作業空間内にあるか確認し、関節の可動範囲が正しく設定されていることを確認してください。

- **重力補償の効果が不十分である**
  構造上の誤差や加工精度が原因である可能性があります。このプロジェクトの重力補償は URDF と Pinocchio に依存しています。URDF を実測したパラメータに修正してみてください（この手順は AI に相談できます）。

- **Robostride モーターの状態を読み取れない**
  motorbridge の内部プロトコル設定の問題により、RS モーターは DM モーターのように状態を照会できない場合があります。実際の動作状況に基づいて判断するか、`ping` コマンドを使用してモーターとの通信が正常か確認してください。

- **Damiao と Robostride のモーター設定を切り替える方法**
  設定ファイル `config/rebotarm_dm.yaml`（Damiao）または `config/rebotarm_rs.yaml`（Robostride）を変更し、コード内で対応する設定を読み込んでください。

- **ロボットアームが到達可能な作業空間の 70% を超えた位置で長時間静止すると、第 2 関節のモーターがストール保護状態になります**  
  ロボットアームの電源を入れ直すと、第 2 関節のモーターのストール保護エラーは自動的に解除されます。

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
