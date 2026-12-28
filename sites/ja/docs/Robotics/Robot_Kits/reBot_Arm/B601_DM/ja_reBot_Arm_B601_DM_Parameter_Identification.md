---
description: MuJoCo、Pinocchio、MotorBridge を使用した reBot Arm B601-DM の2段階の静的・動的パラメータ同定、実機での重力補償、100 Hz の測地線および MoveL 軌道フィードフォワード制御、物理的に実現可能な URDF のエクスポート。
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
  - URDF エクスポート
  - MuJoCo
  - Pinocchio
slug: /rebot_arm_b601_dm_parameter_identification
sku: 100065783, 100095532, 100063143, 100045679, 100040187
last_update:
  date: 2026-12-20
translation:
  skip: [zh-CN]
createdAt: '2026-12-12'
url: https://wiki.seeedstudio.com/ja/rebot_arm_b601_dm_parameter_identification/
updatedAt: '2026-12-20'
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

このチュートリアルでは、`Parameter-Identification` リポジトリを使用した **reBot Arm B601-DM** のエンジニアリングワークフロー全体を説明します。**静的重力パラメータ同定**と**CAD を使用しない2段階の物理的に整合した動的パラメータ同定**から、**実機での重力補償**、**100 Hz の測地線 / MoveL 直線軌道フィードフォワード制御**、**物理的に実現可能な URDF のエクスポート**までを扱います。

<GitHubStarButton
  owner="hopcan"
  repo="Parameter-Identification"
  ariaLabel="Star Parameter-Identification on GitHub"
/>

このガイドのすべてのコマンドは `--model dm` を明示的に指定し、**リポジトリのルートディレクトリ**（`Static-Parameter-Identification/` と `Dynamic-Parameter-Identification/` の親ディレクトリ）から実行します。

## 動作環境と作業空間の安全

:::danger 半径55 cmの半球内には何も置かないでください — コンピュータを絶対に置かないでください
パラメータ同定と励振軌道の収集中、ロボットアームは**広い作業空間内を連続的に動きます**。電源を入れる前に、実際の環境が次の要件を満たしていることを確認してください：
- **作業空間の確保（収集範囲に合わせること）**：デフォルトでは、ロボットのベースを中心とする**半径55 cm（0.55 m）の半球内**に障害物を一切置かず（デフォルトの `--max-reach 0.55` に対応）、ベースを作業台にボルトまたはクランプでしっかりと固定してください。CLI フラグ（`--max-reach`、`--max-z`、`--qmin` / `--qmax` など）でサンプリング範囲や軌道の境界を変更する場合は、**実際に設定した収集範囲以上の安全空間を確保してください**。
- **コンピュータは領域の外に置く**：**ノートパソコン、モニター、電源装置、その他の壊れやすい機器を、半径55 cm（またはカスタム収集範囲）の半球内に絶対に置かないでください。**連続動作中に、**モーターの熱保護、通信障害、その他の異常**によってアームが予期せず無効化されて落下し、近くのコンピュータを押しつぶして損傷させたり、けがを引き起こしたりするおそれがあります。
- **安全な操作者の位置**：ホストコンピュータを安全領域の外に置き、ケーブルに張力がかからないよう整理して配線し、必要に応じて直ちに電源を切れるよう操作者が待機してください。
:::

:::warning 構造部品を変更した場合は URDF を置き換えてください
リポジトリに組み込まれている URDF および MuJoCo モデルは、**改造されていない公式のロボットアーム**に対応しています。**構造部品を交換または追加した場合（カメラの取り付けやグリッパーの交換など）**は、同定を実行する前に、両方のサブプロジェクトの URDF（および対応する MuJoCo の `.xml` モデル）を実際のロボットに合うものに置き換える必要があります（対応している場合は `--urdf` を指定することもできます）：
- `Static-Parameter-Identification/reBot-B601_DM_fixend/urdf/reBot-DevArm_fixend.urdf`
- `Dynamic-Parameter-Identification/reBot-B601_DM_fixend/urdf/reBot-DevArm_fixend.urdf`

一致しない URDF を使用すると、運動学、衝突チェック、回帰行列に誤差が生じ、パラメータ同定の精度が低下します。
:::

<div style={{margin: '1.25rem auto 1.5rem', maxWidth: '820px', textAlign: 'center'}}>
  <svg
    viewBox="0 0 820 340"
    role="img"
    aria-label="reBot Arm parameter identification workspace safety diagram showing a 55 cm radius clear hemisphere and safe computer placement outside the zone"
    style={{width: '100%', height: 'auto', borderRadius: '10px', border: '1px solid var(--ifm-color-emphasis-300)', background: 'var(--ifm-background-surface-color, #ffffff)'}}
  >
    <defs>
      <radialGradient id="dmDangerDomeEn" cx="50%" cy="100%" r="100%">
        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#ef4444" stopOpacity="0.06" />
      </radialGradient>
      <radialGradient id="dmDangerCircleEn" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.20" />
        <stop offset="100%" stopColor="#ef4444" stopOpacity="0.06" />
      </radialGradient>
      <marker id="dmArrowRedEn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626" />
      </marker>
    </defs>

    {/* Left: Side View */}
    <text x="230" y="28" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">側面図（半径55 cmの安全半球）</text>

    {/* Danger Hemisphere */}
    <path d="M 55 255 A 145 145 0 0 1 345 255 Z" fill="url(#dmDangerDomeEn)" stroke="#dc2626" strokeWidth="2" strokeDasharray="6 4" />

    {/* Workbench Line */}
    <line x1="25" y1="255" x2="495" y2="255" stroke="var(--ifm-color-emphasis-500, #64748b)" strokeWidth="2.5" />
    <text x="58" y="274" fontSize="11" fill="var(--ifm-color-emphasis-600, #64748b)">固定された作業台</text>

    {/* Robot Arm Sketch */}
    <rect x="178" y="239" width="44" height="16" rx="3" fill="#334155" />
    <circle cx="200" cy="233" r="8" fill="#0f766e" />
    <line x1="200" y1="233" x2="165" y2="170" stroke="#0f766e" strokeWidth="7" strokeLinecap="round" />
    <circle cx="165" cy="170" r="6" fill="#0d9488" />
    <line x1="165" y1="170" x2="232" y2="142" stroke="#0d9488" strokeWidth="6" strokeLinecap="round" />
    <circle cx="232" cy="142" r="5" fill="#14b8a6" />
    <line x1="232" y1="142" x2="252" y2="155" stroke="#14b8a6" strokeWidth="4" strokeLinecap="round" />

    {/* Motion & Drop Hazard */}
    <path d="M 135 162 Q 200 108 265 162" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="4 3" />
    <text x="200" y="95" textAnchor="middle" fontSize="11" fontWeight="600" fill="#dc2626">旋回・突然の落下による危険領域</text>
    <text x="200" y="111" textAnchor="middle" fontSize="10.5" fill="#dc2626">ノートパソコン、モニター、障害物を置かない</text>

    {/* Radius Callout */}
    <line x1="200" y1="255" x2="303" y2="153" stroke="#dc2626" strokeWidth="1.8" markerEnd="url(#dmArrowRedEn)" />
    <rect x="242" y="191" width="76" height="20" rx="4" fill="var(--ifm-background-surface-color, #ffffff)" opacity="0.9" />
    <text x="280" y="205" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#dc2626">R = 55 cm</text>

    {/* Safe Zone & Laptop */}
    <rect x="368" y="182" width="118" height="72" rx="6" fill="#10b981" fillOpacity="0.10" stroke="#16a34a" strokeWidth="1.5" strokeDasharray="5 3" />
    <rect x="394" y="205" width="54" height="34" rx="3" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
    <rect x="399" y="210" width="44" height="24" rx="1.5" fill="#38bdf8" fillOpacity="0.75" />
    <rect x="386" y="241" width="70" height="6" rx="2" fill="#475569" />
    <text x="427" y="174" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#15803d">安全領域（&gt; 55 cm）</text>
    <text x="427" y="274" textAnchor="middle" fontSize="11" fill="#15803d">PC は領域の外に置く</text>

    {/* Cable */}
    <path d="M 222 250 Q 305 268 386 245" fill="none" stroke="#64748b" strokeWidth="1.6" strokeDasharray="3 3" />

    {/* Divider */}
    <line x1="515" y1="25" x2="515" y2="315" stroke="var(--ifm-color-emphasis-300, #cbd5e1)" strokeWidth="1.2" strokeDasharray="4 4" />

    {/* Right: Top View */}
    <text x="668" y="28" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">上面図（作業台の空き領域）</text>
    <circle cx="650" cy="170" r="95" fill="url(#dmDangerCircleEn)" stroke="#dc2626" strokeWidth="2" strokeDasharray="6 4" />
    <circle cx="650" cy="170" r="15" fill="#334155" />
    <text x="650" y="173.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff">ベース</text>
    <line x1="650" y1="170" x2="742" y2="170" stroke="#dc2626" strokeWidth="1.8" markerEnd="url(#dmArrowRedEn)" />
    <text x="698" y="162" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">55 cm</text>
    <text x="650" y="116" textAnchor="middle" fontSize="11" fontWeight="600" fill="#dc2626">何も置かない</text>

    {/* Top View Safe PC */}
    <rect x="756" y="146" width="48" height="48" rx="5" fill="#10b981" fillOpacity="0.14" stroke="#16a34a" strokeWidth="1.5" />
    <text x="780" y="168" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#15803d">PC</text>
    <text x="780" y="183" textAnchor="middle" fontSize="9.5" fill="#15803d">安全領域</text>

    {/* Footer Caption */}
    <text x="410" y="324" textAnchor="middle" fontSize="11.5" fill="var(--ifm-color-emphasis-700, #475569)">
      同定中は、半径55 cmの半球内にノートパソコン、モニター、障害物を一切置かないでください。
    </text>
  </svg>
</div>

## 2段階の同定アーキテクチャ

このリポジトリは、両方のサブプロジェクト（`Static-Parameter-Identification/` と `Dynamic-Parameter-Identification/`）を単一のルートにまとめ、順に進める2つの段階で構成されています：

- **第1段階（静的重力同定）**：MuJoCo による静的姿勢のサンプリング → 安全性のフィルタリングと経路計画 → シミュレーション再生による確認 → 実機での双方向データ収集 → 静的重力基底パラメータの同定（**実機の結果は動力学サブプロジェクトに自動同期**） → （任意）純粋な静的重力補償の簡易確認。
- **第2段階（動的同定、制御、URDF エクスポート）**：複数区間の滑らかな励振軌道の生成 → 実機でのストリーミング軌道データ収集 → CAD を使用しない2段階の物理的に整合した SDP 動的同定（第1段階の重力パラメータを自動読み込み） → 実機での重力補償 / ゼロフォースドラッグテスト → 100 Hz の対話型測地線および MoveL 直線フィードフォワード制御 → Pinocchio による閉ループ検証を伴う、物理的に実現可能な URDF のエクスポート。

:::note 結果の自動同期と2段階アーキテクチャの利点
1. **手動コピー不要の自動二重書き込み同期**：`Static-Parameter-Identification` 内で実機の静的同定（`--sim` を指定しない `identify_static.py`）を実行すると、`dm_static_<method>.npz` と `.png` が `Static-Parameter-Identification/results/id_dm/real/` と `Dynamic-Parameter-Identification/result/static_id/id_dm/real/` の両方に書き込まれます。第2段階の `--mode real` はこのディレクトリから直接読み込みます。
2. **外挿によるずれのない作業空間全体の網羅**：動的励振軌道は安全性とトルクの制限を受けるため、深く折りたたんだ姿勢、高く伸ばした姿勢、エンドエフェクタが垂直になる姿勢などの境界姿勢を網羅することはほとんどありません。静的な双方向サンプリングは作業空間をより完全に網羅し、全域で正確な重力モデルを得られます。
3. **分離された動力学と厳密な正定値性**：第1段階の双方向ペア平均化により、静止摩擦のバイアスが低減されます。静的重力モデルを固定することで、第2段階では6個すべての4×4擬似慣性行列に半正定値錐制約を課したうえで、慣性、コリオリ力・遠心力の影響、および非負の摩擦を同定できます（CADの慣性事前情報は不要）。これにより、あらゆる姿勢で質量行列 `M_id(q)` が100%正定値であることが数学的に保証されます。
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
| 設定ファイル | 第1段階：`Static-Parameter-Identification/config/rebotDM*.yaml`、第2段階：`Dynamic-Parameter-Identification/config/rebotDM*.yaml`（収集、重力補償、軌道制御） |

Ubuntu で DM シリアルモードを使用する場合、デバイスは通常 `/dev/ttyACM*`（`/dev/ttyACM0` など）です。`--channel /dev/ttyACM0` を明示的に指定し、シリアルの読み書き権限が付与されていることを確認してください（例えば、ユーザーを `dialout` グループに追加するか、`sudo chmod 666 /dev/ttyACM*` を実行します）。PCAN の場合は、`can0` と対応するドライバーが設定されていることを確認してください。

:::warning 操作前の安全確認
ロボットのベースをしっかりと固定し、作業空間を片付け、経験豊富な操作者が常にロボットを監視してください。関節のゼロ位置、関節の方向、関節の順序（`joint1` から `joint6`）、DM モーターモデル（`4340P` / `4310`）が YAML 設定と一致していることを確認してください。シミュレーションの衝突チェックは実機の点検に代わるものではなく、ケーブルやモデル化されていない障害物は考慮されません。
:::

### リポジトリのクローンと依存関係のインストール

リポジトリをクローンし、そのルートディレクトリに移動します：

```bash
git clone https://github.com/hopcan/Parameter-Identification.git
cd Parameter-Identification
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

シミュレーションとオフライン同定のみを実行する場合は、`motorbridge` を省略できます。`matplotlib` は任意です（インストールされていない場合、プロットは自動的にスキップされます）。主要な Python 依存パッケージと参考バージョンは次のとおりです：

| パッケージ | インポート名 | 参考バージョン | 用途 / 段階 | 必要性 |
| --- | --- | --- | --- | --- |
| `numpy` | `numpy` | `2.2.6` | 数値計算と行列の求解（全段階） | 必須 |
| `scipy` | `scipy` | — | 信号フィルタリング、軌道最適化、動力学の求解（第2段階） | 必須 |
| `mujoco` | `mujoco` | `3.13.0` | MuJoCo シミュレーションのサンプリング、安全確認、再生、オフラインプレビュー | 必須 |
| `PyYAML` | `yaml` | `6.0.3` | `config/*.yaml` からのモーター設定と制限値設定の読み込み | 必須 |
| `pinocchio` | `pinocchio` | `4.1.0` | URDF 回帰行列、重力モデリング、測地線計画、URDF 検証 | 必須 |
| `motorbridge` | `motorbridge` | `0.5.5` | DM モーターの通信と制御 | 実機のみ（シミュレーションでは任意） |
| `matplotlib` | `matplotlib` | `3.10.9` | トルクのフィッティング曲線と残差曲線のプロット | 任意（未インストール時は自動的にスキップ） |

インストール後に環境を確認します：

```bash
python -c "import numpy, scipy, mujoco, yaml, pinocchio, matplotlib, motorbridge; print('All dependencies OK')"
```

## 第1段階：静的パラメータ同定

リポジトリのルートから `Static-Parameter-Identification/src/` 内のスクリプトを実行し、静止時の関節姿勢とトルクを収集して、重力基底パラメータとオフセットを同定し、結果を第2段階に自動同期します。

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>MuJoCo で静的姿勢を生成</h4>
    <p className="rebot-step-label">第1段階 · ステップ1</p>

    ラテン超方格サンプリングで安全な静的姿勢を生成し、安定後の関節位置 `q`、速度 `dq`、トルク `tau` を記録します（`--model dm` の場合、`Static-Parameter-Identification/config/rebotDM.yaml` から制限値を自動的に読み込みます）：

    ```bash
    python Static-Parameter-Identification/src/robot_arm_joint_generator.py --model dm --poses 100 --headless
    ```

    | フラグ | デフォルト値と意味 |
    | --- | --- |
    | `--poses` | 目標とする安全な姿勢の数（この例では、フルランクの重力基底パラメータ推定のために `100`） |
    | `--qmin`, `--qmax` | 6関節のサンプリング下限値 / 上限値（カンマ区切り、rad。デフォルトは `joint1` が `[-1.4, 1.4]`、残りはモデル / モーターの制限値） |
    | `--hw-config` | モーター制限値の YAML（`config/rebotDM.yaml` を自動読み込み。`--no-hw-config` で無効化） |
    | `--joint-margin` | 関節制限範囲を狭めるマージン（デフォルト `0.06 rad`） |
    | `--min-z`, `--max-z` | エンドエフェクタの高さの下限値 / 上限値（デフォルト `0.12 m` / `0.65 m`、`<= 0` で無制限） |
    | `--max-reach` | 水平方向の最大到達半径（デフォルト `0.55 m`、`<= 0` で無制限） |
    | `--collision-dist` | 隣接しないリンク間の許容最小距離（デフォルト `0.01 m`） |
    | `--headless` | MuJoCo ウィンドウを開かずにバックグラウンドで実行 |

    出力：`Static-Parameter-Identification/results/sim_dm/dm_static_records.{csv,npz}`。

    :::tip 衝突や作業空間の制限に合わせたサンプリング姿勢の調整
    - **エンドエフェクタまたはリンクがテーブルに近すぎる場合**：`--min-z`（デフォルト `0.12 m`、例：`0.15+`）を大きくし、`joint2` と `joint3` の `--qmin` / `--qmax` を厳しくします。
    - **到達範囲が広すぎる、または周囲の障害物に近い場合**：`--max-reach`（デフォルト `0.55 m`）を小さくするか、`--max-z`（デフォルト `0.65 m`）を下げるか、`joint1` のヨー角範囲を狭めます。
    - **自己衝突する、または関節制限値に近い場合**：`--collision-dist`（デフォルト `0.01 m`）と `--joint-margin`（デフォルト `0.06 rad`）を大きくします。
    - **第1段階の各ステップの設定を一致させる**：`--min-z`、`--max-z`、`--max-reach` を変更した場合は、ステップ2の `export_hardware_joints.py` に同じ制約を指定し、ステップ3の再生で再確認してください。
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>安全な実機用プランをエクスポート</h4>
    <p className="rebot-step-label">第1段階 · ステップ2</p>

    関節制限値、直交座標系の動作範囲、自己衝突を再確認し、安全な実行シーケンスを計画します：

    ```bash
    python Static-Parameter-Identification/src/export_hardware_joints.py --model dm
    ```

    主な調整可能フラグ：`--joint-margin`（デフォルト `0.05 rad`）、`--collision-dist`（自己衝突の除外しきい値、デフォルト `0.02 m`、例：`0.025` に引き上げ）、`--min-z` / `--max-z` / `--max-reach`、`--vmax` / `--amax`（デフォルト `0.5 rad/s` / `1.0 rad/s²`）、`--hold`（デフォルト `2.0 s`）、`--sample-dt`（デフォルト `0.01 s`）、`--max-waypoints`（デフォルトはすべて）。

    ファイルは `Static-Parameter-Identification/results/hardware_dm/` にエクスポートされ、`dm_hw_static_plan.csv`、`dm_hw_static_waypoints.csv`、`dm_hw_static_trajectory.csv`、`dm_hw_static_report.txt` が含まれます。再生前に安全レポートを確認してください。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>MuJoCo の再生でプランを確認</h4>
    <p className="rebot-step-label">第1段階 · ステップ3</p>

    MuJoCo で双方向アプローチシーケンスを8倍速で再生し、姿勢間の移動と事前オフセット動作を確認します：

    ```bash
    python Static-Parameter-Identification/src/play_hw_static_plan.py --model dm --speed 8
    ```

    主な調整可能フラグ：`--speed`（デフォルト `4.0`）、`--hold`（デフォルト `1.0 s`）、`--vmax` / `--amax`（デフォルト `0.5 rad/s` / `1.0 rad/s²`）、`--delta`（双方向の事前オフセット角度、デフォルト `0.10 rad`）、`--collision-tol`（デフォルト `0.005 m`）、`--check-only`（可視化せずにオフラインで衝突チェック）。

    :::caution 実機での実行前に姿勢間の移動範囲を確認
    `--speed 8` はシミュレーションの再生速度のみを調整し、実機の速度は変更しません。DM は収集中にポイント間の `POS_VEL` 動作を使用し、隣接する姿勢間の角度差が大きくなる場合があります。実機で実行する前に、必ずシミュレーションの再生と実際の空間的な余裕の両方を確認してください。
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">4</span>
  <div className="rebot-step-content">
    <h4>実機ロボットの双方向データ収集</h4>
    <p className="rebot-step-label">ステージ 1 · ステップ 4</p>

    スクリプトは最大 100 個の姿勢を均等に選択し、各姿勢に両方向から接近して、安定後に記録します。シリアル接続または PCAN 接続に対応するコマンドを選択してください：

    <Tabs>
    <TabItem value="serial" label="USB シリアル（デフォルト）" default>

    ```bash
    python Static-Parameter-Identification/src/rebot_arm_collect_data.py --model dm --transport serial --channel /dev/ttyACM0 --baudrate 921600
    ```

    </TabItem>
    <TabItem value="pcan" label="PCAN">

    ```bash
    python Static-Parameter-Identification/src/rebot_arm_collect_data.py --model dm --transport pcan --channel can0
    ```

    </TabItem>
    </Tabs>

    主なオプション：`--channel`、`--baudrate`（デフォルトは `921600`）、`--max-poses`（デフォルトは `100`、`0` ですべての姿勢）、`--plan`、`--out`。

    収集したデータは `Static-Parameter-Identification/results/hardware_dm/dm_joint_angles.csv` に保存されます。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">5</span>
  <div className="rebot-step-content">
    <h4>静的重力パラメータの同定と自動同期</h4>
    <p className="rebot-step-label">ステージ 1 · ステップ 5</p>

    双方向のペア平均を計算し、デフォルトの `robust_wls` ソルバーを使用して重力の基底パラメータをフィッティングします。実機ロボットでの実行時（`--sim` なし）には、結果が `Dynamic-Parameter-Identification/result/static_id/id_dm/real/` に**自動的に同期**されます：

    ```bash
    # Real-robot identification (auto-syncs to the dynamics sub-project)
    python Static-Parameter-Identification/src/identify_static.py --model dm

    # Optional: compare solvers or validate with simulation data (--sim does not trigger sync)
    python Static-Parameter-Identification/src/identify_static.py --model dm --method ols
    python Static-Parameter-Identification/src/identify_static.py --model dm --method huber
    python Static-Parameter-Identification/src/identify_static.py --model dm --sim
    ```

    主な調整可能フラグ：`--method`（デフォルトは `robust_wls` / `ols` / `huber`）、`--k-coulomb`（デフォルトは `300.0`）、`--joint-weights`（デフォルトは `"1,1,1,1,1,1"`、J4 を重視する場合は例えば `"1,1,1,3,1,1"`）、`--no-offset` / `--no-scale`、`--data-path` / `--results-dir` / `--urdf`。

    実機ロボットの出力は `Static-Parameter-Identification/results/id_dm/real/dm_static_robust_wls.{npz,png}` に保存され、`Dynamic-Parameter-Identification/result/static_id/id_dm/real/` に自動的に複製されます。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">6</span>
  <div className="rebot-step-content">
    <h4>純粋な静的重力補償の簡易確認（任意）</h4>
    <p className="rebot-step-label">ステージ 1 · ステップ 6</p>

    ステージ 2 に進む前に静的重力モデルをテストするには：

    <Tabs>
    <TabItem value="serial" label="USB シリアル（デフォルト）" default>

    ```bash
    python Static-Parameter-Identification/src/rebot_arm_id_gravity_compensation.py --model dm --transport serial --channel /dev/ttyACM0 --baudrate 921600
    ```

    </TabItem>
    <TabItem value="pcan" label="PCAN">

    ```bash
    python Static-Parameter-Identification/src/rebot_arm_id_gravity_compensation.py --model dm --transport pcan --channel can0
    ```

    </TabItem>
    </Tabs>

    デフォルトでは `Static-Parameter-Identification/results/id_dm/real/dm_static_robust_wls.npz` を読み込みます。主なオプションフラグ：

    | フラグ | 用途 |
    | --- | --- |
    | `--method {robust_wls,ols,huber}` | ステップ 5 の対応するソルバーで生成された `.npz` を選択 |
    | `--sim` | シミュレーションの同定結果を読み込み（`Static-Parameter-Identification/results/id_dm/sim/`） |
    | `--npz` | 同定結果の `.npz` ファイルパスを明示的に指定 |
    | `--config` | カスタムの重力モード YAML 設定ファイルを指定 |
    | `--urdf` | カスタムのロボット URDF パスを指定 |
    | `--no-bias` | 同定された静的トルクバイアスの適用を無効化（デフォルトでは有効） |

  </div>
</section>
</div>

## ステージ 2：動的パラメータの同定

リポジトリのルートから `Dynamic-Parameter-Identification/src/` 内のスクリプトを実行し、複数セグメントの励振軌道を生成して動的データを収集します。また、同期されたステージ 1 の重力モデルを自動的に読み込み、CAD を使用しない物理的に整合した凸最適化（SDP / FISTA）を行います。

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>複数セグメントの滑らかな励振軌道を生成</h4>
    <p className="rebot-step-label">ステージ 2 · ステップ 1</p>

    $C^2$ 連続な周期フーリエ励振軌道（デフォルト：50 Hz で訓練用 6 セグメント + 検証用 2 セグメント、ホーム位置からの開始と復帰は 5 次関数で平滑化）と、1:1 の MuJoCo シミュレーションベンチマークデータを生成します：

    ```bash
    # Headless fast generation
    python Dynamic-Parameter-Identification/src/dynamic_joint_generator.py --model dm --headless

    # With live MuJoCo visualization preview
    python Dynamic-Parameter-Identification/src/dynamic_joint_generator.py --model dm
    ```

    出力：
    - 実機用軌道：`Dynamic-Parameter-Identification/result/generate_traj/dm_{train,val}_traj.{csv,npz}`
    - シミュレーションベンチマーク：`Dynamic-Parameter-Identification/result/sim_dm/dm_{train,val}_sim_records.{csv,npz}`

    :::tip 衝突、振幅、速度に応じた励振軌道の調整
    - **リンクがテーブルに近すぎる、または自己衝突のリスクがある場合**：`--min-z`（デフォルトは `0.12 m`）と `--table-z`（デフォルトは `0.04 m`）を大きくするか、`--qmin` / `--qmax` または `--collision-dist`（デフォルトは `0.005 m`）の制約を厳しくするか、別のランダムな `--seed` を試してください。
    - **動作範囲が広すぎる、またはケーブルに張力がかかりすぎる場合**：`--amp-scale`（デフォルトは `1.0`、例えば `0.7 ~ 0.8`）を小さくするか、`--max-z`（デフォルトは `0.5 m`）を下げるか、`--joint-margin`（デフォルトは `0.06 rad`）を大きくしてください。
    - **動作が速すぎる、または遷移が急すぎる場合**：`--max-vel`（デフォルトは `2.5 rad/s`）と `--max-acc`（デフォルトは `8.0 rad/s²`）を下げ、`--period`（デフォルトは `8.0 s`）、`--transition-duration`（デフォルトは `2.5 s`）、または `--home-transition`（デフォルトは `4.0 s`）を長くしてください。
    - **実機で実行する前にプレビューする場合**：パラメータを調整した後、`--headless` を省略して、実機での収集前に MuJoCo で軌道全体を確認してください。
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>実機ロボットの動的軌道データ収集</h4>
    <p className="rebot-step-label">ステージ 2 · ステップ 2</p>

    DM は `POS_VEL` モードで軌道をストリーミングします。訓練用と検証用のデータを `1.0x` で収集する前に、まず `--dry-run` を実行して連続性を確認し、`--speed 0.5` で低速の試運転を行ってください：

    <Tabs>
    <TabItem value="serial" label="USB シリアル（デフォルト）" default>

    ```bash
    # 1. Offline trajectory continuity check
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split train --dry-run

    # 2. Safe dry run at 0.5x speed (optional)
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split train --transport serial --channel /dev/ttyACM0 --speed 0.5

    # 3. Full-speed (1.0x) training and validation collection over serial
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split train --transport serial --channel /dev/ttyACM0 --speed 1.0
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split val --transport serial --channel /dev/ttyACM0 --speed 1.0
    ```

    </TabItem>
    <TabItem value="pcan" label="PCAN">

    ```bash
    # 1. Offline trajectory continuity check
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split train --dry-run

    # 2. Safe dry run at 0.5x speed (optional)
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split train --transport pcan --channel can0 --speed 0.5

    # 3. Full-speed (1.0x) training and validation collection over PCAN
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split train --transport pcan --channel can0 --speed 1.0
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split val --transport pcan --channel can0 --speed 1.0
    ```

    </TabItem>
    </Tabs>

    主な調整可能フラグ：`--split`（デフォルトは `train` / `val`）、`--speed`（デフォルトは `1.0`、試運転には `0.5` を使用）、`--no-return-home`、`--dry-run`。

    出力：`Dynamic-Parameter-Identification/result/hardware_dm/dm_{train,val}_real_records.csv`。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>物理的に整合した 2 段階の動的同定</h4>
    <p className="rebot-step-label">ステージ 2 · ステップ 3</p>

    `--mode real` では、スクリプトが同期された `Dynamic-Parameter-Identification/result/static_id/id_dm/real/dm_static_robust_wls.npz` を**自動的に読み込み**（必要に応じて `--static-params` で上書き可能）、静的重力を固定して、慣性、コリオリ項、非負の摩擦を同定します：

    ```bash
    # 1. Simulation benchmark verification (validates regressor accuracy, RMSE ~ 1e-5 Nm)
    python -u Dynamic-Parameter-Identification/src/identify_dynamics.py --model dm --mode sim --no-plot

    # 2. Real-robot two-stage SDP identification
    python -u Dynamic-Parameter-Identification/src/identify_dynamics.py --model dm --mode real --vel-mode diff --trim-edges 80 --filter-cutoff 2.5
    ```

    主な調整可能フラグ：`--method`（デフォルトは `wls` / `ols`）、`--vel-mode`（実機のデフォルトは `diff` / シミュレーションのデフォルトは `raw` / `fourier`）、`--filter-cutoff` / `--filter-order`（デフォルトの次数は `4`）、`--trim-edges`、`--coulomb-v0`（デフォルトは `0.05 rad/s`）、`--ensure-spd` / `--no-ensure-spd`（`real` モードではデフォルトで有効）、`--include-friction` / `--no-friction` / `--allow-neg-friction`、`--include-bias`、`--check-only`、`--no-plot`、`--output-dir`。

    `Dynamic-Parameter-Identification/result/ident_dm_<mode>/` 内の出力：
    - `dm_<mode>_identified_params.npz`：完全な2段階パラメータ一式（組み込みの静的重力パラメータと動的慣性・摩擦パラメータ）
    - `dm_<mode>_identified_params.csv`：詳細なパラメータ表
    - `dm_<mode>_report.json`：データの励起の十分性、質量行列 `M(q)` の正定値性チェック、学習・検証精度のレポート
    - `dm_<mode>_val_torque_fit.png`：検証セットにおける全6関節の実測トルクと予測トルクの比較グラフ

  </div>
</section>
</div>

## 実機検証、制御、URDF エクスポート

### 1. 2段階重力補償 / ゼロフォースドラッグテスト

このテストでは、デフォルトで `Dynamic-Parameter-Identification/result/ident_dm_real/dm_real_identified_params.npz` を読み込み、組み込みの静的重力パラメータとオプションの動的クーロン摩擦補償（`--fc-scale`）を使用します。また、起動時のトルクの緩やかな立ち上げ、重力スケーリング、ソフトウェアダンピングを適用します。

:::warning 重力設定と安全な終了
`Dynamic-Parameter-Identification/config/rebotDM_gravity.yaml` のすべての関節が `MIT` モードで、`kp: 0.0` および `kd: 0.0` に設定されていることを確認してください。プログラムは終了時にトルクを徐々に下げます。**`Ctrl+C` を押す前に、必ずアームをしっかり支えてください**。
:::

<Tabs>
<TabItem value="serial" label="USB シリアル（デフォルト）" default>

```bash
# 1. Offline compensation torque check
python Dynamic-Parameter-Identification/src/gravity_compensation_test.py --model dm --dry-run

# 2. Real-robot pure gravity hover test
python Dynamic-Parameter-Identification/src/gravity_compensation_test.py --model dm --transport serial --channel /dev/ttyACM0

# 3. Add 30% Coulomb friction compensation (DM has higher friction; start around 0.3)
python Dynamic-Parameter-Identification/src/gravity_compensation_test.py --model dm --transport serial --channel /dev/ttyACM0 --fc-scale 0.3
```

</TabItem>
<TabItem value="pcan" label="PCAN">

```bash
# 1. Offline compensation torque check
python Dynamic-Parameter-Identification/src/gravity_compensation_test.py --model dm --dry-run

# 2. Real-robot pure gravity hover test
python Dynamic-Parameter-Identification/src/gravity_compensation_test.py --model dm --transport pcan --channel can0

# 3. Add 30% Coulomb friction compensation
python Dynamic-Parameter-Identification/src/gravity_compensation_test.py --model dm --transport pcan --channel can0 --fc-scale 0.3
```

</TabItem>
</Tabs>

| フラグ | デフォルト値と用途 |
| --- | --- |
| `--scale` | 重力補償のスケール係数（デフォルトは `1.0`。アームが上方に流れる場合は `0.92 ~ 0.98` を試してください） |
| `--fc-scale` | クーロン摩擦補償の比率（デフォルトは `0.0` で無効。DM では `0.3 ~ 0.5` を試してください） |
| `--fc-v0` | クーロン摩擦の平滑化速度しきい値（デフォルトは `0.10 rad/s`） |
| `--soft-kd` | ソフトウェアダンピング係数（デフォルトは `0.0 Nm·s/rad`） |
| `--ramp-time` | 起動時にトルクを緩やかに立ち上げる時間（デフォルトは `1.0 s`） |
| `--no-bias` | トルクバイアスを強制的に無効化（デフォルトでは `.npz` に従う） |
| `--dry-run` | ハードウェアを使用しないオフラインのトルク検証 |

### 2. 100 Hz インタラクティブ測地線制御と MoveL フィードフォワード制御

同定された正定値の質量行列 `M_id(q)` を使用し、コントローラはリーマン測地線計画（特異点を回避しながら経路の運動エネルギーを最小化）と直交座標系での直線運動（MoveL、$C^2$ 台形速度プロファイルとウォームスタート付き減衰逆運動学による `< 0.1 mm` の直線精度）をサポートします。

:::warning 閉ループ軌道ゲインの確認
実行前に、`Dynamic-Parameter-Identification/config/rebotDM_traj.yaml` のすべての関節に、ゼロ以外の適切な `MIT` の `kp` / `kd` ゲインが設定されていることを確認してください。`rebotDM_gravity.yaml`（`kp=0.0, kd=0.0`）を誤って読み込むと、完全なオープンループで動作するため注意してください。
:::

起動コマンド：

<Tabs>
<TabItem value="serial" label="USB シリアル（デフォルト）" default>

```bash
# DM real-robot 100 Hz interactive control
python Dynamic-Parameter-Identification/src/interactive_geodesic_control.py --model dm --transport serial --channel /dev/ttyACM0

# Offline interactive simulation (opens MuJoCo 3D preview by default; pass --no-viewer to disable)
python Dynamic-Parameter-Identification/src/interactive_geodesic_control.py --model dm --dry-run
```

</TabItem>
<TabItem value="pcan" label="PCAN">

```bash
# DM real-robot 100 Hz interactive control
python Dynamic-Parameter-Identification/src/interactive_geodesic_control.py --model dm --transport pcan --channel can0

# Offline interactive simulation
python Dynamic-Parameter-Identification/src/interactive_geodesic_control.py --model dm --dry-run
```

</TabItem>
</Tabs>

主な起動フラグ：`--duration`（デフォルトは `3.0 s`）、`--dt`（デフォルトは `0.01 s`、すなわち `100 Hz`）、`--knots`（測地線の内部ノット数、デフォルトは `10`）、`--no-ff`（動力学フィードフォワードを無効にして起動し、純粋な PD 制御を使用）、`--dry-run` / `--no-viewer`。

#### インタラクティブ端末コマンド

| コマンド | 説明 | 単位 |
| --- | --- | --- |
| `q1,q2,q3,q4,q5,q6 [duration]` | 関節空間での測地線運動（特異点を回避） | rad、s |
| `xyz x,y,z [duration]` | エンドエフェクタ位置の測地線運動（姿勢は自由） | m、s |
| `pose x,y,z,r,p,y [duration]` | エンドエフェクタの6次元ポーズの測地線運動 | m + rad、s |
| `movel x,y,z [duration]` | 厳密な直線並進（現在の姿勢を維持） | m、s |
| `movel x,y,z,r,p,y [duration]` | 厳密な直線並進 + SLERP 姿勢補間 | m + rad、s |
| `home` または `0` | ホーム位置へ滑らかに戻る | — |
| `pos` | 現在の関節角度、エンドエフェクタのポーズ、最小特異値を表示 | — |
| `ff on` / `ff off` | 動力学フィードフォワードを実行中に切り替え（追従性能の A/B 比較用） | — |
| `q` | 終了 | — |

#### DM 実機テスト手順

DM の `joint2` / `joint3` には負の範囲 `[-3.8, 0]` が設定されていることに注意してください：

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
python Dynamic-Parameter-Identification/src/geodesic_planner.py --model dm --target "0.5,-1.0,-1.0,0.3,-0.3,0.5" --duration 3.0
```

### 3. 物理的に実現可能な URDF のエクスポート

同定後、同定された重力、慣性、摩擦のパラメータを物理的に実現可能な URDF に書き戻し、後続のシミュレーション、計画、制御に使用します：

```bash
# Reads Dynamic-Parameter-Identification/result/ident_dm_real/dm_real_identified_params.npz by default
python Dynamic-Parameter-Identification/src/export_identified_urdf.py --model dm
```

このスクリプトは、元の運動学ツリー、メッシュパス、視覚・衝突ジオメトリ、関節制限を保持し、正定値の擬似慣性錐上で物理的に実現可能なリンク慣性を求めます（観測不能な零空間方向は元の URDF に固定）。また、粘性摩擦 `fv` とクーロン摩擦 `fc` を `<dynamics damping="..." friction="..."/>` に書き込み、エクスポートした URDF を Pinocchio で自動的に再読み込みして、重力、動的トルク、質量行列の正定値性を検証します。

| フラグ | 説明 |
| --- | --- |
| `--params` | 入力する同定済み `.npz` のカスタムパス |
| `--out` | 出力する `.urdf` のカスタムパス |
| `--no-friction-tag` | 同定された摩擦を書き込まず、元の関節の `<dynamics>` タグを保持 |

デフォルトの出力パス：`Dynamic-Parameter-Identification/reBot-B601_DM_fixend/urdf/reBot-DevArm_identified.urdf`。

## 出力ファイルリファレンス

| パス | 段階 | 説明 |
| --- | --- | --- |
| `Static-Parameter-Identification/results/sim_dm/dm_static_records.{csv,npz}` | 第1段階 | MuJoCo の静的サンプリング記録 |
| `Static-Parameter-Identification/results/hardware_dm/dm_hw_static_plan.csv` | 第1段階 | 順序付けされた実機の静的ポーズ計画 |
| `Static-Parameter-Identification/results/hardware_dm/dm_hw_static_report.txt` | 第1段階 | 静的ポーズの安全性チェックレポート |
| `Static-Parameter-Identification/results/hardware_dm/dm_joint_angles.csv` | 第1段階 | 双方向の実機静的データ |
| `Static-Parameter-Identification/results/id_dm/real/dm_static_robust_wls.{npz,png}` | 第1段階 | 静的重力の結果（`Dynamic-Parameter-Identification/result/static_id/id_dm/real/` に自動同期） |
| `Dynamic-Parameter-Identification/result/generate_traj/dm_{train,val}_traj.{csv,npz}` | 第2段階 | 生成された学習・検証用の励起軌道 |
| `Dynamic-Parameter-Identification/result/sim_dm/dm_{train,val}_sim_records.{csv,npz}` | 第2段階 | MuJoCo の動的シミュレーションベンチマーク |
| `Dynamic-Parameter-Identification/result/hardware_dm/dm_{train,val}_real_records.csv` | 第2段階 | 実機の動的な学習・検証記録 |
| `Dynamic-Parameter-Identification/result/ident_dm_real/dm_real_identified_params.{npz,csv}` | 第2段階 | 2段階で同定されたパラメータ一式と表 |
| `Dynamic-Parameter-Identification/result/ident_dm_real/dm_real_report.json` | 第2段階 | 同定精度と対称正定値性の検証レポート |
| `Dynamic-Parameter-Identification/result/ident_dm_real/dm_real_val_torque_fit.png` | 第2段階 | 検証セットの実測トルクと予測トルクの比較グラフ |
| `Dynamic-Parameter-Identification/reBot-B601_DM_fixend/urdf/reBot-DevArm_identified.urdf` | 第2段階 | エクスポートされた物理的に実現可能な URDF |

## トラブルシューティング

### 1. DM 通信障害
`--model dm` を確認し、`--transport` をハードウェアの接続方法に合わせてください。シリアル接続の場合は、デバイスパス（例：`/dev/ttyACM0`）、ポートの権限（`dialout` グループまたは `sudo chmod 666 /dev/ttyACM*`）、ボーレート `921600` を確認してください。PCAN の場合は、ドライバの設定、チャンネル名、CAN の配線を確認してください。

### 2. 関節の符号が誤っている、または制限に達した
DM の `joint2` と `joint3` は `[-3.8, 0]` の範囲で動作しますが、RS は `[0, 3.14]` の範囲で動作します。RS 用の正のテスト目標値を DM で再利用しないでください。

### 3. 設定ファイルの不一致または振動
- `Dynamic-Parameter-Identification/config/rebotDM_gravity.yaml` は重力補償専用です（`kp=0.0, kd=0.0`）。
- `Dynamic-Parameter-Identification/config/rebotDM_traj.yaml` は、ゼロ以外の `kp` / `kd` を使用する軌道追従用です。手首の関節 `J4~J6` は慣性が非常に小さいため、エンコーダーの速度ノイズが増幅されないように `kd` を低く保ってください。

### 4. 極低速時のスティックスリップによる振動
遊星減速機は、極低速（例：`10 s` で `40 cm`）でスティックスリップによる断続的な動きを起こすことがあります。MIT 動作の所要時間は `2.5 ~ 5.0 s` 程度に保ってください。

### 5. 安全インターロックによるコマンドの拒否
`interactive_geodesic_control.py` は、`|qd|max > 3.5 rad/s`、`MoveL` の直線性誤差が `> 15 mm`、または最小特異値が `< 0.01` の場合、コマンドを自動的に拒否します。ステップ距離を短くする、所要時間を長くする、または目標姿勢を調整して再試行してください。
