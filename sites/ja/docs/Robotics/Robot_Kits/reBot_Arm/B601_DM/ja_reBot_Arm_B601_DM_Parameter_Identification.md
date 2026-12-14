---
description: MuJoCo、Pinocchio、MotorBridge を使用して、reBot Arm B601-DM の静的・動的パラメータの2段階同定、実機の重力補償、100 Hz の測地線および MoveL 軌道のフィードフォワード制御を実施します。
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png
title: reBot-DM パラメータ同定と動力学制御
keywords:
  - reBot Arm
  - B601-DM
  - パラメータ同定
  - 静的パラメータ同定
  - 動的パラメータ同定
  - 重力補償
  - 測地線計画
  - MuJoCo
  - Pinocchio
slug: /rebot_arm_b601_dm_parameter_identification
sku: 100065783, 100095532, 100063143, 100045679, 100040187
last_update:
  date: 2026-12-12
translation:
  skip: [zh-CN]
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import '/src/css/rebot-wiki-style.css';

<div align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png" alt="reBot Arm B601-DM" />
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

このチュートリアルでは、統合リポジトリ `reBot-Parameter-Identification` を使用し、**reBot Arm B601-DM** の**静的重力パラメータ同定**と**物理的整合性を満たす動的パラメータ同定**から、**実機の重力補償**、**100 Hz の測地線 / MoveL 直線軌道フィードフォワード制御**まで、エンジニアリングワークフロー全体を解説します。

<GitHubStarButton
  owner="pioneer-yolo-12"
  repo="reBot-Parameter-Identification"
  ariaLabel="Star reBot-Parameter-Identification on GitHub"
/>

このガイドのすべてのコマンドは `--model dm` を明示的に指定し、リポジトリのルートディレクトリから実行します。

## 2段階同定の構成

ワークフロー全体は、順に実施する2つの段階で構成されています：

- **第1段階（静的重力同定）**：MuJoCo による静的姿勢のサンプリング → 安全性フィルタリングと経路計画 → シミュレーション再生による確認 → 実機での双方向データ収集 → 静的重力基底パラメータの同定 → （任意）静的データのみを用いた重力補償の簡易確認。
- **第2段階（動的同定と制御）**：複数区間の滑らかな励振軌道の生成 → 実機でのストリーミング軌道データ収集 → 物理的整合性を満たす2段階の SDP 動的同定（第1段階の重力パラメータを自動読み込み） → 実機の重力補償 / ゼロフォースドラッグテスト → 100 Hz の対話型測地線および MoveL 直線フィードフォワード制御。

:::note なぜ「静的同定を先に、動的同定を後に」行う2段階構成を採用するのか？
1. **外挿によるドリフトを伴わない作業空間全体の網羅**：動的励振軌道は安全性とトルクの制限を受けるため、深く折りたたんだ姿勢、遠くまで伸ばした姿勢、エンドエフェクタが垂直な姿勢などの境界姿勢を網羅することはほとんどありません。動的軌道だけから重力を同時に同定すると、未収集の姿勢への外挿時に `0.2~0.3 Nm` のドリフトが生じることがよくあります。静的な双方向サンプリングは作業空間をより広く網羅し、全域で正確な重力モデルを得られます。
2. **動力学の分離と物理的実現可能性の保証**：静的測定には速度項や加速度項がほとんど含まれず、双方向の測定値を対にして平均することで、方向に依存する静止摩擦を低減できます。同定した静的重力モデルを固定することで、第2段階では慣性、コリオリ力・遠心力の影響、および非負の摩擦のみに集中できます。6つのリンクすべての 4×4 疑似慣性行列に半正定値錐制約を課すことで、CAD の慣性事前情報に依存せず、同定された質量行列 `M_id(q)` があらゆる姿勢で必ず正定値となることが数学的に保証されます。
:::

## 環境とハードウェアの準備

### 前提条件

まず [reBot Arm B601-DM クイックスタート](/ja/rebot_b601_dm_getting_started) を完了し、配線、電源、モーター通信、関節のゼロ点校正を確認してください。

| 項目 | 要件 |
| --- | --- |
| ロボットアーム | reBot Arm B601-DM（モーターモデル `4340P` / `4310`） |
| オペレーティングシステム | Ubuntu 22.04（ROS 2 Humble）または Ubuntu 24.04（ROS 2 Jazzy） |
| 関節の動作範囲 | `joint2` と `joint3` は負の範囲 `[-3.8, 0]` rad です。RS モデルの正の制限値と混同しないでください |
| Python | 3.10 以降（Conda / Miniforge を推奨） |
| 通信 | `serial`（Linux では通常 `/dev/ttyACM0`、ボーレート `921600`）と `pcan`（デフォルトチャネル `can0`）に対応 |
| 設定ファイル | `config/rebotDM.yaml`（収集）、`config/rebotDM_gravity.yaml`（重力補償）、`config/rebotDM_traj.yaml`（軌道制御） |

Linux でシリアル通信を使用する前に、実際のシリアルデバイス名を確認し（通常は `/dev/ttyACM0`、権限が必要な場合は `sudo chmod 666 /dev/ttyACM*` を実行）、`--channel` で明示的に指定してください。PCAN の場合は、`can0` と対応するドライバーが設定されていることを確認してください。

:::warning 操作前の安全確認
ロボットのベースをしっかりと固定し、作業空間を片付け、経験豊富な操作者が常にロボットを監視してください。関節のゼロ位置、関節の方向、関節の順序（`joint1` から `joint6`）、DM モーターモデル（`4340P` / `4310`）が YAML 設定と一致していることを確認してください。シミュレーションの衝突チェックは実機の確認に代わるものではなく、ケーブルやモデル化されていない障害物は考慮されません。
:::

### リポジトリのクローンと依存関係のインストール

統合リポジトリをクローンし、そのルートディレクトリに移動します：

```bash
git clone https://github.com/pioneer-yolo-12/reBot-Parameter-Identification.git
cd reBot-Parameter-Identification
```

Linux では、いずれかのインストール方法を選択してください：

<Tabs>
<TabItem value="conda" label="Linux / Conda（推奨）" default>

```bash
conda create -n rebot_id python=3.10 -y
conda activate rebot_id
conda install -c conda-forge pinocchio -y
pip install scipy mujoco pyyaml matplotlib motorbridge
```

</TabItem>
<TabItem value="pip" label="Linux（pip）">

```bash
pip install numpy scipy mujoco pyyaml pin matplotlib motorbridge
```

</TabItem>
</Tabs>

シミュレーションとオフライン同定のみを実行する場合は、`motorbridge` を省略できます。`matplotlib` は任意です（インストールされていない場合、グラフ描画は自動的にスキップされます）。主要な Python 依存パッケージと参考バージョンは次のとおりです：

| パッケージ | インポート名 | 参考バージョン | 用途 / 段階 | 必要性 |
| --- | --- | --- | --- | --- |
| `numpy` | `numpy` | `2.2.6` | 数値計算と行列の求解（全段階） | 必須 |
| `scipy` | `scipy` | — | 信号フィルタリング、軌道最適化、動力学の求解（第2段階） | 必須 |
| `mujoco` | `mujoco` | `3.13.0` | MuJoCo シミュレーションのサンプリング、安全性チェック、再生、オフラインプレビュー | 必須 |
| `PyYAML` | `yaml` | `6.0.3` | `config/*.yaml` からのモーター設定と制限値設定の読み込み | 必須 |
| `pinocchio` | `pinocchio` | `4.1.0` | URDF 回帰行列、重力モデリング、測地線計画 | 必須 |
| `motorbridge` | `motorbridge` | `0.5.5` | DM モーターの通信と制御 | 実機のみ（シミュレーションでは任意） |
| `matplotlib` | `matplotlib` | `3.10.9` | トルクのフィッティング曲線と残差曲線の描画 | 任意（未インストール時は自動的にスキップ） |

インストール後に環境を確認します：

```bash
python -c "import numpy, scipy, mujoco, yaml, pinocchio, matplotlib, motorbridge; print('All dependencies OK')"
```

## 第1段階：静的パラメータ同定

この段階では、静止姿勢での関節角度とトルクを収集し、DM アームの重力基底パラメータとトルクオフセットを同定します。これらは第2段階で自動的に読み込まれます。

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>MuJoCo で静的姿勢を生成</h4>
    <p className="rebot-step-label">第1段階 · ステップ1</p>

    ラテン超方格サンプリングで静的姿勢を生成し、安定後の関節位置 `q`、速度 `dq`、トルク `tau` を記録します：

    ```bash
    python src/robot_arm_joint_generator.py --model dm --poses 120 --qmin "-1.4,-3.08,-3.08,-1.81,-1.51,-2" --qmax "1.4,-0.06,-0.06,1.51,1.51,2" --hw-config config/rebotDM.yaml --headless
    ```

    | フラグ | 意味 |
    | --- | --- |
    | `--poses 120` | 安全性フィルタリング後の目標姿勢数（実機での収集では、10個の重力基底パラメータをフルランクで推定するため、デフォルトで最大100姿勢を均等に選択） |
    | `--qmin`, `--qmax` | `joint1` から `joint6` までのサンプリング範囲の上下限（ラジアン） |
    | `--hw-config` | サンプリング範囲と `config/rebotDM.yaml` の `posmin` / `posmax` の共通範囲を使用 |
    | `--headless` | ビューアーウィンドウを開かずにバックグラウンドでサンプリングを実行 |

    組み込みの安全性チェックはデフォルトで有効です。関節マージンによる範囲の縮小（`--joint-margin`、デフォルト `0.06 rad`）、エンドエフェクタの高さの上下限（`--min-z` のデフォルト `0.085 m`、`--max-z` のデフォルト `0.65 m`）、全リンクとテーブルの間隔（`0.04 m`）、最大水平到達距離（`--max-reach`、デフォルト `0.55 m`）、ベースの円筒形進入禁止領域、隣接しないリンク間の自己衝突チェック（`--collision-dist`、デフォルト `0.005 m`）、双方向の事前オフセット安全性検証（`q ± 0.10 rad`）が含まれます。

    出力：`results/static/sim_dm/dm_static_records.{csv,npz}`。

    :::tip 衝突や作業空間の制限に応じたサンプリング姿勢の調整
    - **エンドエフェクタまたはリンクがテーブルに近すぎる場合**：`--min-z` を大きくし（デフォルト `0.085 m`、例：`0.12 ~ 0.15`）、`joint2` と `joint3` の `--qmin` / `--qmax` の範囲を狭めます。
    - **到達範囲が広すぎる場合や周囲の障害物に近い場合**：`--max-reach` を小さくする（デフォルト `0.55 m`）、`--max-z` を低くする（デフォルト `0.65 m`）、または `joint1` のヨー角範囲を狭めます。
    - **自己衝突が発生する場合や関節の制限値に近い場合**：`--collision-dist` の条件を厳しくし（デフォルト `0.005 m`）、`--joint-margin` を大きくします（デフォルト `0.06 rad`）。
    - **第1段階の各ステップで設定を統一**：`--min-z`、`--max-z`、`--max-reach` を変更した場合は、必ずステップ2の `export_hardware_joints.py` にも同じ制約を指定し、ステップ3の再生で再確認してください。
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>安全な実機用計画をエクスポート</h4>
    <p className="rebot-step-label">ステージ 1 · ステップ 2</p>

    関節の制限、直交座標系の動作範囲、自己衝突を再確認し、安全な実行順序を計画します：

    ```bash
    python src/export_hardware_joints.py --model dm
    ```

    ファイルは `results/static/hardware_dm/` に出力されます。`dm_hw_static_plan.csv`（順序付けされた6関節の目標値）、`dm_hw_static_waypoints.csv`、`dm_hw_static_trajectory.csv`、`dm_hw_static_report.txt` が含まれます。再生前に安全性レポートを確認してください。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>MuJoCo での再生による計画の確認</h4>
    <p className="rebot-step-label">ステージ 1 · ステップ 3</p>

    MuJoCo で双方向アプローチのシーケンスを8倍速で再生し、遷移と事前オフセット動作を確認します：

    ```bash
    python src/play_hw_static_plan.py --model dm --speed 8
    ```

    :::caution 実機での実行前に遷移範囲を確認
    `--speed 8` はシミュレーションの再生速度のみを調整し、実ロボットの速度は変更しません。DM は収集中にポイントツーポイントの `POS_VEL` 動作を使用し、隣接する姿勢間の角度差が大きくなる場合があります。実機で実行する前に、必ずシミュレーションの再生と実際のクリアランスの両方を確認してください。
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">4</span>
  <div className="rebot-step-content">
    <h4>実ロボットによる双方向データ収集</h4>
    <p className="rebot-step-label">ステージ 1 · ステップ 4</p>

    スクリプトは最大100個の姿勢を均等に選択し、各姿勢に両方向からアプローチして、それぞれの方向で安定した後に50フレームを記録します（ドライバーはモーターを有効にする前に、DM の `POS_VEL` パラメーターを RAM に自動的に書き込み、読み戻して検証します）。接続方法に合ったコマンドを選択してください：

    <Tabs>
    <TabItem value="serial" label="USB シリアル（デフォルト）" default>

    ```bash
    python src/rebot_arm_collect_data.py --model dm --transport serial --channel /dev/ttyACM0 --baudrate 921600
    ```

    </TabItem>
    <TabItem value="pcan" label="PCAN">

    ```bash
    python src/rebot_arm_collect_data.py --model dm --transport pcan --channel can0
    ```

    </TabItem>
    </Tabs>

    主なオプション：`--channel`、`--baudrate`（デフォルトは `921600`）、`--max-poses`（デフォルトは `100`、`0` ですべての姿勢）、`--plan`、`--out`。

    収集されたデータは `results/static/hardware_dm/dm_joint_angles.csv` に保存されます。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">5</span>
  <div className="rebot-step-content">
    <h4>静的重力パラメーターの同定</h4>
    <p className="rebot-step-label">ステージ 1 · ステップ 5</p>

    双方向のペア平均を計算し、デフォルトの `robust_wls` ソルバー（関節ごとに MAD でスケーリングしたロバスト重み付き最小二乗法）を使用して重力の基底パラメーターをフィッティングします：

    ```bash
    # Real-robot identification (outputs to results/static/id_dm/real/)
    python src/identify_static.py --model dm

    # Optional: compare solvers or validate with simulation data
    python src/identify_static.py --model dm --method ols
    python src/identify_static.py --model dm --method huber
    python src/identify_static.py --model dm --sim
    ```

    `results/static/id_dm/real/dm_static_robust_wls.npz` とトルクのフィッティング・残差プロット（`*.png`）が出力されます。ターミナルの出力で有効ランク、全体の RMSE、関節ごとの RMSE を確認してください。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">6</span>
  <div className="rebot-step-content">
    <h4>純静的重力補償の簡易確認（任意）</h4>
    <p className="rebot-step-label">ステージ 1 · ステップ 6</p>

    ステージ 2 に進む前に静的重力モデルをテストするには：

    <Tabs>
    <TabItem value="serial" label="USB シリアル（デフォルト）" default>

    ```bash
    python src/rebot_arm_id_gravity_compensation.py --model dm --transport serial --channel /dev/ttyACM0 --baudrate 921600
    ```

    </TabItem>
    <TabItem value="pcan" label="PCAN">

    ```bash
    python src/rebot_arm_id_gravity_compensation.py --model dm --transport pcan --channel can0
    ```

    </TabItem>
    </Tabs>

    デフォルトでは `results/static/id_dm/real/dm_static_robust_wls.npz` を読み込みます。主なオプションフラグ：

    | フラグ | 用途 |
    | --- | --- |
    | `--method {robust_wls,ols,huber}` | 対応するステップ 5 のソルバーで生成された `.npz` を選択 |
    | `--sim` | シミュレーションの同定結果（`results/static/id_dm/sim/`）を読み込み |
    | `--npz` | 同定結果の `.npz` ファイルパスを明示的に指定 |
    | `--config` | カスタムの重力モード YAML 設定ファイルを指定 |
    | `--urdf` | カスタムのロボット URDF パスを指定 |
    | `--no-bias` | 同定された静的トルクバイアスの適用を無効化 |

  </div>
</section>
</div>

## ステージ 2：動的パラメーターの同定

ステージ 1 の完了後、このステージでは複数セグメントの滑らかな励振軌道を生成し、実機の動的データを収集します。また、ステージ 1 の重力モデルを自動的に読み込み、CAD を使用しない物理的に整合した凸最適化（SDP / FISTA）によって、慣性、コリオリ項・遠心力項、非負の摩擦を同定します。

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>複数セグメントの滑らかな励振軌道の生成</h4>
    <p className="rebot-step-label">ステージ 2 · ステップ 1</p>

    $C^2$ 連続な周期フーリエ励振軌道（デフォルト：50 Hz で訓練用6セグメント＋検証用2セグメント、ホーム位置からの開始と復帰は5次関数で平滑化）と、1:1 の MuJoCo シミュレーションベンチマークデータを生成します：

    ```bash
    # With live MuJoCo visualization preview
    python src/dynamic_joint_generator.py --model dm

    # Headless fast generation
    python src/dynamic_joint_generator.py --model dm --headless
    ```

    出力：
    - 実機用軌道：`results/dynamic/generate_traj/dm_{train,val}_traj.{csv,npz}`
    - シミュレーションベンチマーク：`results/dynamic/sim_dm/dm_{train,val}_sim_records.{csv,npz}`

    :::tip 衝突、振幅、速度に応じた励振軌道の調整
    - **リンクがテーブルに近すぎる、または自己衝突のリスクがある場合**：`--min-z`（デフォルトは `0.12 m`）と `--table-z`（デフォルトは `0.04 m`）を大きくするか、`--qmin` / `--qmax` または `--collision-dist`（デフォルトは `0.005 m`）の制約を厳しくするか、別のランダムな `--seed` を試してください。
    - **動作範囲が広すぎる、またはケーブルの張力が大きすぎる場合**：`--amp-scale`（デフォルトは `1.0`、例：`0.7 ~ 0.8`）を小さくするか、`--max-z`（デフォルトは `0.5 m`）を下げるか、`--joint-margin`（デフォルトは `0.06 rad`）を大きくしてください。
    - **動作が速すぎる、または遷移が急すぎる場合**：`--max-vel`（デフォルトは `2.5 rad/s`）と `--max-acc`（デフォルトは `8.0 rad/s²`）を下げ、`--period`（デフォルトは `8.0 s`）、`--transition-duration`（デフォルトは `2.5 s`）、または `--home-transition`（デフォルトは `4.0 s`）を長くしてください。
    - **実機での実行前にプレビューする場合**：パラメーターの調整後、`--headless` を省略して、実機での収集前に MuJoCo で軌道全体を確認してください。
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>実ロボットによる動的軌道データの収集</h4>
    <p className="rebot-step-label">ステージ 2 · ステップ 2</p>

    DM は `POS_VEL` モードで軌道をストリーミングします。訓練用と検証用のデータを `1.0x` で収集する前に、まず `--dry-run` を実行して連続性を確認してください（必要に応じて `--speed 0.5` で低速の試行も行えます）：

    <Tabs>
    <TabItem value="serial" label="USB シリアル（デフォルト）" default>

    ```bash
    # 1. Offline trajectory continuity check
    python src/collect_hardware_dynamic.py --model dm --split train --dry-run

    # 2. Full-speed (1.0x) training and validation collection over serial
    python src/collect_hardware_dynamic.py --model dm --split train --transport serial --channel /dev/ttyACM0 --speed 1.0
    python src/collect_hardware_dynamic.py --model dm --split val --transport serial --channel /dev/ttyACM0 --speed 1.0
    ```

    </TabItem>
    <TabItem value="pcan" label="PCAN">

    ```bash
    # 1. Offline trajectory continuity check
    python src/collect_hardware_dynamic.py --model dm --split train --dry-run

    # 2. Full-speed (1.0x) training and validation collection over PCAN
    python src/collect_hardware_dynamic.py --model dm --split train --transport pcan --channel can0 --speed 1.0
    python src/collect_hardware_dynamic.py --model dm --split val --transport pcan --channel can0 --speed 1.0
    ```

    </TabItem>
    </Tabs>

    出力：`results/dynamic/hardware_dm/dm_{train,val}_real_records.csv`。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>物理的に整合した2段階の動的同定</h4>
    <p className="rebot-step-label">ステージ 2 · ステップ 3</p>

    `--mode real` では、スクリプトがステージ 1 の `results/static/id_dm/real/dm_static_robust_wls.npz` を**自動的に読み込み**（手動でファイルをコピーする必要はありません。必要に応じて `--static-params` で上書きできます）、静的重力を固定して、慣性、コリオリ項、非負の摩擦を同定します：

    ```bash
    # 1. Simulation benchmark verification (validates regressor accuracy, RMSE ~ 1e-5 Nm)
    python -u src/identify_dynamics.py --model dm --mode sim --no-plot

    # 2. Real-robot two-stage identification
    python -u src/identify_dynamics.py --model dm --mode real --vel-mode diff --trim-edges 80 --filter-cutoff 2.5
    ```

    `results/dynamic/ident_dm_<mode>/` 内の出力：
    - `dm_<mode>_identified_params.npz`：2段階の完全なパラメーター一式（組み込みの静的重力＋動的慣性・摩擦）
    - `dm_<mode>_identified_params.csv`：詳細なパラメーター表
    - `dm_<mode>_report.json`：データの励振の十分性、質量行列 `M(q)` の正定値性の確認、訓練・検証精度のレポート
    - `dm_<mode>_val_torque_fit.png`：検証セットにおける全6関節の実測トルクと予測トルクの比較プロット

  </div>
</section>
</div>

## 実機ロボットでの検証と応用

### 1. 2段階の重力補償 / ゼロフォースドラッグテスト

このテストでは、デフォルトで `results/dynamic/ident_dm_real/dm_real_identified_params.npz` を読み込み、組み込まれた静的重力パラメータと、必要に応じて動的クーロン摩擦補償（`--fc-scale`）を使用します。起動時にはトルクを緩やかに増加させ、トルクに厳格な上限を設けます。

:::warning 重力設定と安全な終了
`config/rebotDM_gravity.yaml` のすべての関節が `MIT` モードに設定され、`kp: 0.0` および `kd: 0.0` になっていることを確認してください。プログラムは終了時にトルクを徐々に下げます。**`Ctrl+C` を押す前に、必ずアームをしっかり支えてください**。
:::

<Tabs>
<TabItem value="serial" label="USB シリアル（デフォルト）" default>

```bash
# 1. Offline compensation torque check
python src/gravity_compensation_test.py --model dm --dry-run

# 2. Real-robot pure gravity hover test
python src/gravity_compensation_test.py --model dm --transport serial --channel /dev/ttyACM0

# 3. Add 30% Coulomb friction compensation (DM has higher friction; start around 0.3)
python src/gravity_compensation_test.py --model dm --transport serial --channel /dev/ttyACM0 --fc-scale 0.3
```

</TabItem>
<TabItem value="pcan" label="PCAN">

```bash
# 1. Offline compensation torque check
python src/gravity_compensation_test.py --model dm --dry-run

# 2. Real-robot pure gravity hover test
python src/gravity_compensation_test.py --model dm --transport pcan --channel can0

# 3. Add 30% Coulomb friction compensation
python src/gravity_compensation_test.py --model dm --transport pcan --channel can0 --fc-scale 0.3
```

</TabItem>
</Tabs>

### 2. 100 Hz インタラクティブ測地線制御と MoveL フィードフォワード制御

同定された正定値質量行列 `M_id(q)` を使用し、コントローラはリーマン測地線計画（特異点を回避しながら経路の運動エネルギーを最小化）と直交座標系での直線運動（MoveL、$C^2$ 台形速度プロファイル + ウォームスタート付き減衰逆運動学、直線性誤差 `< 0.1 mm`）をサポートします。

:::warning 閉ループ軌道ゲインの確認
実行前に、`config/rebotDM_traj.yaml` のすべての関節に適切なゼロ以外の `MIT` `kp` / `kd` ゲインが設定されていることを確認してください。`rebotDM_gravity.yaml`（`kp=0.0, kd=0.0`）を誤って読み込むと、完全な開ループで動作するため注意してください。
:::

起動コマンド：

<Tabs>
<TabItem value="serial" label="USB シリアル（デフォルト）" default>

```bash
# DM real-robot 100 Hz interactive control
python src/interactive_geodesic_control.py --model dm --transport serial --channel /dev/ttyACM0

# Offline interactive simulation (opens MuJoCo 3D preview by default; pass --no-viewer to disable)
python src/interactive_geodesic_control.py --model dm --dry-run
```

</TabItem>
<TabItem value="pcan" label="PCAN">

```bash
# DM real-robot 100 Hz interactive control
python src/interactive_geodesic_control.py --model dm --transport pcan --channel can0

# Offline interactive simulation
python src/interactive_geodesic_control.py --model dm --dry-run
```

</TabItem>
</Tabs>

#### インタラクティブ端末コマンド

| コマンド | 説明 | 単位 |
| --- | --- | --- |
| `q1,q2,q3,q4,q5,q6 [duration]` | 関節空間での測地線運動（特異点を回避） | rad, s |
| `xyz x,y,z [duration]` | エンドエフェクタ位置の測地線運動（姿勢は自由） | m, s |
| `pose x,y,z,r,p,y [duration]` | エンドエフェクタの6次元姿勢の測地線運動 | m + rad, s |
| `movel x,y,z [duration]` | 厳密な直線移動（現在の姿勢を維持） | m, s |
| `movel x,y,z,r,p,y [duration]` | 厳密な直線移動 + SLERP による姿勢補間 | m + rad, s |
| `home` または `0` | ホーム位置へ滑らかに復帰 | — |
| `pos` | 現在の関節角度、エンドエフェクタの姿勢、最小特異値を表示 | — |
| `ff on` / `ff off` | 動力学フィードフォワードを実行中に切り替え（追従性能の A/B 比較用） | — |
| `q` | 終了 | — |

#### DM 実機ロボットのテスト手順

DM の `joint2` / `joint3` は負の範囲 `[-3.8, 0]` を使用することに注意してください：

```text
# 1. Gentle lift test
0.0,-0.5,-0.5,0.0,0.0,0.0 3.0

# 2. Mid-range deflection test
0.3,-1.0,-1.0,0.3,-0.2,0.2 3.0

# 3. Linear translation (check current coordinates with pos first, then adjust nearby)
pos
movel 0.25,0.10,0.30 3.0

# 4. Smooth return to home
home
```

#### スタンドアロンのオフライン測地線プランナー

```bash
python src/geodesic_planner.py --model dm --target "0.5,-1.0,-1.0,0.3,-0.3,0.5" --duration 3.0
```

## 出力ファイルリファレンス

| パス | 段階 | 説明 |
| --- | --- | --- |
| `results/static/sim_dm/dm_static_records.{csv,npz}` | 第1段階 | MuJoCo 静的サンプリング記録 |
| `results/static/hardware_dm/dm_hw_static_plan.csv` | 第1段階 | 順序付けされた実機の静的姿勢計画 |
| `results/static/hardware_dm/dm_hw_static_report.txt` | 第1段階 | 静的姿勢の安全性チェックレポート |
| `results/static/hardware_dm/dm_joint_angles.csv` | 第1段階 | 実機ロボットの双方向静的データ |
| `results/static/id_dm/real/dm_static_robust_wls.{npz,png}` | 第1段階 | 静的重力の同定結果（第2段階で自動読み込み） |
| `results/dynamic/generate_traj/dm_{train,val}_traj.{csv,npz}` | 第2段階 | 生成された学習用・検証用の励振軌道 |
| `results/dynamic/sim_dm/dm_{train,val}_sim_records.{csv,npz}` | 第2段階 | MuJoCo 動的シミュレーションのベンチマーク |
| `results/dynamic/hardware_dm/dm_{train,val}_real_records.csv` | 第2段階 | 実機ロボットの学習用・検証用動的記録 |
| `results/dynamic/ident_dm_real/dm_real_identified_params.{npz,csv}` | 第2段階 | 2段階で同定されたパラメータのバンドルと表 |
| `results/dynamic/ident_dm_real/dm_real_report.json` | 第2段階 | 同定精度と SPD 検証のレポート |
| `results/dynamic/ident_dm_real/dm_real_val_torque_fit.png` | 第2段階 | 検証セットの実測トルクと予測トルクの比較プロット |

## トラブルシューティング

### 1. DM 通信障害
`--model dm` を確認し、`--transport` をハードウェアの接続方法に合わせてください。シリアル接続の場合は、デバイスパス（例：`/dev/ttyACM0`）、ポートの権限、ボーレート `921600` を確認してください。PCAN の場合は、ドライバの設定、チャネル名、CAN の配線を確認してください。

### 2. 関節の符号が誤っている、または制限に達した
DM の `joint2` と `joint3` は `[-3.8, 0]` の範囲で動作しますが、RS は `[0, 3.14]` の範囲で動作します。RS 用の正のテスト目標値を DM で再利用しないでください。

### 3. 設定ファイルの不一致または振動
- `config/rebotDM_gravity.yaml` は重力補償専用です（`kp=0.0, kd=0.0`）。
- `config/rebotDM_traj.yaml` はゼロ以外の `kp` / `kd` を使用する軌道追従用です。手首の関節 `J4~J6` は慣性が非常に小さいため、エンコーダの速度ノイズが増幅されないよう `kd` を低く保ってください。

### 4. 極低速時のスティックスリップによる振動
遊星減速機は、極低速（例：`10 s` で `40 cm`）でスティックスリップによる断続的な動きを生じることがあります。MIT の動作時間は `2.5 ~ 5.0 s` 程度に保ってください。

### 5. 安全インターロックによるコマンドの拒否
`interactive_geodesic_control.py` は、`|qd|max > 3.5 rad/s`、`MoveL` の直線性誤差が `> 15 mm`、または最小特異値が `< 0.01` の場合、コマンドを自動的に拒否します。移動距離を短くするか、動作時間を長くするか、目標姿勢を調整して再試行してください。
