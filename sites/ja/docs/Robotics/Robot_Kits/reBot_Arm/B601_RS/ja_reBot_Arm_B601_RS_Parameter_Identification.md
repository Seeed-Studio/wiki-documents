---
description: MuJoCo、Pinocchio、MotorBridge を使用した、reBot Arm B601-RS の静的・動的パラメータの2段階同定、実機での重力補償、100 Hz の測地線軌道および MoveL 軌道のフィードフォワード制御、物理的に実現可能な URDF のエクスポート。
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp
title: reBot-RS パラメータ同定と動力学制御
keywords:
  - reBot Arm
  - B601-RS
  - パラメータ同定
  - 静的パラメータ同定
  - 動的パラメータ同定
  - 重力補償
  - 測地線計画
  - URDF エクスポート
  - MuJoCo
  - Pinocchio
slug: /rebot_arm_b601_rs_parameter_identification
sku: 100019336
last_update:
  date: 2026-12-20
translation:
  skip: [zh-CN]
createdAt: '2026-12-12'
url: https://wiki.seeedstudio.com/ja/rebot_arm_b601_rs_parameter_identification/
updatedAt: '2026-12-20'
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import '/src/css/rebot-wiki-style.css';

<div align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp" alt="reBot Arm B601-RS" />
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

このチュートリアルでは、`Parameter-Identification` リポジトリを使用した **reBot Arm B601-RS** のエンジニアリングワークフロー全体を説明します。**静的重力パラメータ同定**と**CAD を使用しない物理的整合性を備えた2段階の動的パラメータ同定**から、**実機での重力補償**、**100 Hz の測地線軌道 / MoveL 直線軌道のフィードフォワード制御**、**物理的に実現可能な URDF のエクスポート**までを扱います。

<GitHubStarButton
  owner="hopcan"
  repo="Parameter-Identification"
  ariaLabel="Star Parameter-Identification on GitHub"
/>

このガイドのすべてのコマンドには `--model rs` を明示的に指定し、**リポジトリのルートディレクトリ**（`Static-Parameter-Identification/` と `Dynamic-Parameter-Identification/` の親ディレクトリ）から実行します。

## 動作環境と作業空間の安全

:::danger 半径55 cm の半球内には何も置かないでください — コンピュータを絶対に置かないでください
パラメータ同定と励振軌道の収集中、ロボットアームは**広い作業空間内を連続的に動きます**。電源を入れる前に、実際の環境が次の要件を満たしていることを確認してください：
- **作業空間の確保（収集範囲に合わせること）**：デフォルトでは、ロボットのベースを中心とする**半径55 cm（0.55 m）の半球内**に障害物がない状態を維持し（デフォルトの `--max-reach 0.55` に対応）、ベースを作業台にボルトまたはクランプでしっかり固定してください。CLI フラグ（`--max-reach`、`--max-z`、`--qmin` / `--qmax` など）でサンプリング範囲や軌道範囲を変更する場合は、**実際に設定した収集範囲以上の安全空間を確保してください**。
- **コンピュータを範囲外に置く**：**ノートパソコン、モニター、電源装置、その他の壊れやすい機器を、半径55 cm（またはカスタム収集範囲）の半球内に絶対に置かないでください。**連続動作中に、**モーターの熱保護、通信障害、その他の異常**によってアームが予期せず無効化されて落下し、近くのコンピュータを押しつぶして損傷させたり、けがを引き起こしたりするおそれがあります。
- **作業者の安全な位置**：ホストコンピュータを安全区域の外に置き、ケーブルに張力がかからないよう整理して配線し、必要に応じて直ちに電源を切れるよう作業者が待機してください。
:::

:::warning 構造部品を変更した場合は URDF を置き換えてください
リポジトリに組み込まれている URDF および MuJoCo モデルは、**改造されていない公式のロボットアーム**に対応しています。**構造部品を交換または追加した場合（カメラの取り付けやグリッパーの交換など）**は、同定を実行する前に、両方のサブプロジェクトの URDF（および対応する MuJoCo の `.xml` モデル）を実際のロボットに合うものに置き換える必要があります（対応している場合は `--urdf` を指定することもできます）：
- `Static-Parameter-Identification/reBot-B601-RS_fixend/urdf/ReBot_Arm_RS_sim.urdf`
- `Dynamic-Parameter-Identification/reBot-B601-RS_fixend/urdf/ReBot_Arm_RS_sim.urdf`

実機と一致しない URDF を使用すると、運動学、衝突判定、回帰行列に誤差が生じ、パラメータ同定の精度が低下します。
:::

<div style={{margin: '1.25rem auto 1.5rem', maxWidth: '820px', textAlign: 'center'}}>
  <svg
    viewBox="0 0 820 340"
    role="img"
    aria-label="reBot Arm parameter identification workspace safety diagram showing a 55 cm radius clear hemisphere and safe computer placement outside the zone"
    style={{width: '100%', height: 'auto', borderRadius: '10px', border: '1px solid var(--ifm-color-emphasis-300)', background: 'var(--ifm-background-surface-color, #ffffff)'}}
  >
    <defs>
      <radialGradient id="rsDangerDomeEn" cx="50%" cy="100%" r="100%">
        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#ef4444" stopOpacity="0.06" />
      </radialGradient>
      <radialGradient id="rsDangerCircleEn" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.20" />
        <stop offset="100%" stopColor="#ef4444" stopOpacity="0.06" />
      </radialGradient>
      <marker id="rsArrowRedEn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626" />
      </marker>
    </defs>

    {/* Left: Side View */}
    <text x="230" y="28" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">側面図（半径55 cm の安全半球）</text>

    {/* Danger Hemisphere */}
    <path d="M 55 255 A 145 145 0 0 1 345 255 Z" fill="url(#rsDangerDomeEn)" stroke="#dc2626" strokeWidth="2" strokeDasharray="6 4" />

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
    <text x="200" y="95" textAnchor="middle" fontSize="11" fontWeight="600" fill="#dc2626">旋回・突然の落下による危険区域</text>
    <text x="200" y="111" textAnchor="middle" fontSize="10.5" fill="#dc2626">ノートパソコン、モニター、障害物を置かない</text>

    {/* Radius Callout */}
    <line x1="200" y1="255" x2="303" y2="153" stroke="#dc2626" strokeWidth="1.8" markerEnd="url(#rsArrowRedEn)" />
    <rect x="242" y="191" width="76" height="20" rx="4" fill="var(--ifm-background-surface-color, #ffffff)" opacity="0.9" />
    <text x="280" y="205" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#dc2626">半径 = 55 cm</text>

    {/* Safe Zone & Laptop */}
    <rect x="368" y="182" width="118" height="72" rx="6" fill="#10b981" fillOpacity="0.10" stroke="#16a34a" strokeWidth="1.5" strokeDasharray="5 3" />
    <rect x="394" y="205" width="54" height="34" rx="3" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
    <rect x="399" y="210" width="44" height="24" rx="1.5" fill="#38bdf8" fillOpacity="0.75" />
    <rect x="386" y="241" width="70" height="6" rx="2" fill="#475569" />
    <text x="427" y="174" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#15803d">安全区域（&gt; 55 cm）</text>
    <text x="427" y="274" textAnchor="middle" fontSize="11" fill="#15803d">PC を区域外に置く</text>

    {/* Cable */}
    <path d="M 222 250 Q 305 268 386 245" fill="none" stroke="#64748b" strokeWidth="1.6" strokeDasharray="3 3" />

    {/* Divider */}
    <line x1="515" y1="25" x2="515" y2="315" stroke="var(--ifm-color-emphasis-300, #cbd5e1)" strokeWidth="1.2" strokeDasharray="4 4" />

    {/* Right: Top View */}
    <text x="668" y="28" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">上面図（作業台の空き領域）</text>
    <circle cx="650" cy="170" r="95" fill="url(#rsDangerCircleEn)" stroke="#dc2626" strokeWidth="2" strokeDasharray="6 4" />
    <circle cx="650" cy="170" r="15" fill="#334155" />
    <text x="650" y="173.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff">ベース</text>
    <line x1="650" y1="170" x2="742" y2="170" stroke="#dc2626" strokeWidth="1.8" markerEnd="url(#rsArrowRedEn)" />
    <text x="698" y="162" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">55 cm</text>
    <text x="650" y="116" textAnchor="middle" fontSize="11" fontWeight="600" fill="#dc2626">何も置かない</text>

    {/* Top View Safe PC */}
    <rect x="756" y="146" width="48" height="48" rx="5" fill="#10b981" fillOpacity="0.14" stroke="#16a34a" strokeWidth="1.5" />
    <text x="780" y="168" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#15803d">PC</text>
    <text x="780" y="183" textAnchor="middle" fontSize="9.5" fill="#15803d">安全区域</text>

    {/* Footer Caption */}
    <text x="410" y="324" textAnchor="middle" fontSize="11.5" fill="var(--ifm-color-emphasis-700, #475569)">
      同定中は、半径55 cm の半球内にノートパソコン、モニター、障害物を一切置かないでください。
    </text>
  </svg>
</div>

## 2段階同定の構成

このリポジトリは、両方のサブプロジェクト（`Static-Parameter-Identification/` と `Dynamic-Parameter-Identification/`）を単一のルートにまとめ、順に進める2つの段階で構成されています：

- **第1段階（静的重力同定）**：MuJoCo による静的姿勢のサンプリング → 安全性のフィルタリングと経路計画 → シミュレーション再生による確認 → 実機での双方向データ収集 → 静的重力基底パラメータの同定（**実機の結果は動力学サブプロジェクトに自動同期**）→ （任意）静的パラメータのみを用いた重力補償の簡易確認。
- **第2段階（動的同定、制御、URDF エクスポート）**：複数区間の滑らかな励振軌道の生成 → 実機でのストリーミングによる軌道データ収集 → CAD を使用しない物理的整合性を備えた2段階の SDP 動的同定（第1段階の重力パラメータを自動読み込み）→ 実機での重力補償 / ゼロフォースドラッグテスト → 100 Hz の対話型測地線軌道および MoveL 直線軌道のフィードフォワード制御 → Pinocchio による閉ループ検証を伴う、物理的に実現可能な URDF のエクスポート。

:::note 結果の自動同期と2段階アーキテクチャの利点
1. **手動コピー不要の自動二重書き込み同期**：`Static-Parameter-Identification` 内で実機の静的同定（`--sim` を指定しない `identify_static.py`）を実行すると、`rs_static_<method>.npz` と `.png` が `Static-Parameter-Identification/results/id_rs/real/` と `Dynamic-Parameter-Identification/result/static_id/id_rs/real/` の両方に書き込まれます。ステージ2の `--mode real` は、このディレクトリから直接読み込みます。
2. **外挿によるドリフトのない作業空間全体のカバー**：動的励振軌道は安全性とトルクの制限を受けるため、深く折りたたんだ姿勢、高く伸ばした姿勢、エンドエフェクタが垂直になる姿勢などの境界姿勢をカバーすることはほとんどありません。静的な双方向サンプリングは作業空間をより完全にカバーし、全域で正確な重力モデルを得られます。
3. **分離された動力学と厳密な正定値性**：ステージ1で双方向のペアを平均化することで、静止摩擦によるバイアスを低減します。静的重力モデルを固定することで、ステージ2では6つすべての4×4擬似慣性行列に半正定値錐制約を課し、慣性、コリオリ力・遠心力の影響、および非負の摩擦を同定できます（CADの慣性事前情報は不要）。これにより、あらゆる構成において質量行列 `M_id(q)` が100%正定値であることが数学的に保証されます。
:::

## 環境とハードウェアの準備

### 前提条件

まず [reBot Arm B601-RS クイックスタート](/ja/rebot_b601_rs_getting_started) を完了し、配線、電源、CAN通信、および関節のゼロ点校正を確認してください。

| 項目 | 要件 |
| --- | --- |
| ロボットアーム | reBot Arm B601-RS（モーターモデル `rs-06` / `rs-00`） |
| オペレーティングシステム | Ubuntu 22.04（ROS 2 Humble）または Ubuntu 24.04（ROS 2 Jazzy） |
| 関節の動作範囲 | `joint2` と `joint3` は正の範囲 `[0, 3.14]` rad です。DMモデルの負の制限値と混同しないでください |
| Python | 3.10以降（Conda / Miniforge を推奨） |
| 通信 | `pcan` のみをサポートし、デフォルトのチャネルは `can0` です（PEAK PCAN ドライバーとCANインターフェースが設定されていることを確認してください） |
| 設定ファイル | ステージ1：`Static-Parameter-Identification/config/rebotRS*.yaml`、ステージ2：`Dynamic-Parameter-Identification/config/rebotRS*.yaml`（収集、重力補償、軌道制御） |

:::warning 操作前の安全確認
ロボットのベースをしっかりと固定し、作業空間を片付け、経験豊富なオペレーターが常にロボットを監視してください。関節のゼロ位置、関節の方向、関節の順序（`joint1` から `joint6`）、およびモーターモデルがYAML設定と一致していることを確認してください。シミュレーションによる衝突チェックは実機の点検に代わるものではなく、ケーブルやモデル化されていない障害物は考慮されません。
:::

### リポジトリのクローンと依存関係のインストール

リポジトリをクローンし、そのルートディレクトリに移動します：

```bash
git clone https://github.com/hopcan/Parameter-Identification.git
cd Parameter-Identification
```

Linuxでは、いずれかのインストール方法を選択してください：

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

シミュレーションとオフライン同定のみを実行する場合は、`motorbridge` を省略できます。`matplotlib` は任意です（インストールされていない場合、プロットは自動的にスキップされます）。主要なPython依存パッケージと参照バージョンは次のとおりです：

| パッケージ | インポート名 | 参照バージョン | 用途 / ステージ | 要件 |
| --- | --- | --- | --- | --- |
| `numpy` | `numpy` | `2.2.6` | 数値計算と行列の求解（全ステージ） | 必須 |
| `scipy` | `scipy` | — | 信号フィルタリング、軌道最適化、動力学の求解（ステージ2） | 必須 |
| `mujoco` | `mujoco` | `3.13.0` | MuJoCoシミュレーションのサンプリング、安全確認、再生、オフラインプレビュー | 必須 |
| `PyYAML` | `yaml` | `6.0.3` | `config/*.yaml` からのモーター設定と制限値設定の読み込み | 必須 |
| `pinocchio` | `pinocchio` | `4.1.0` | URDF回帰行列、重力モデリング、測地線計画、URDF検証 | 必須 |
| `motorbridge` | `motorbridge` | `0.5.5` | RSモーターの通信と制御 | 実機のみ（シミュレーションでは任意） |
| `matplotlib` | `matplotlib` | `3.10.9` | トルクのフィッティング曲線と残差曲線のプロット | 任意（存在しない場合は自動的にスキップ） |

インストール後に環境を確認します：

```bash
python -c "import numpy, scipy, mujoco, yaml, pinocchio, matplotlib, motorbridge; print('All dependencies OK')"
```

## ステージ1：静的パラメーターの同定

リポジトリのルートから `Static-Parameter-Identification/src/` 内のスクリプトを実行し、静止状態の関節姿勢とトルクを収集して、重力の基底パラメーターとオフセットを同定し、結果をステージ2に自動同期します。

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>MuJoCoで静的姿勢を生成</h4>
    <p className="rebot-step-label">ステージ1 · ステップ1</p>

    ラテン超方格サンプリングによって安全な静的姿勢を生成し、安定後の関節位置 `q`、速度 `dq`、トルク `tau` を記録します（`--model rs` の場合、`Static-Parameter-Identification/config/rebotRS.yaml` から制限値を自動的に読み込みます）：

    ```bash
    python Static-Parameter-Identification/src/robot_arm_joint_generator.py --model rs --poses 100 --headless
    ```

    | フラグ | デフォルト値と意味 |
    | --- | --- |
    | `--poses` | 目標とする安全な姿勢の数（この例では、フルランクの重力基底パラメーター推定のために `100`） |
    | `--qmin`, `--qmax` | 6関節のサンプリング下限値と上限値（カンマ区切り、単位はrad。デフォルトは `joint1` が `[-1.4, 1.4]`、残りはモデルとモーターの制限値） |
    | `--hw-config` | モーター制限値のYAML（`config/rebotRS.yaml` を自動読み込み。`--no-hw-config` で無効化） |
    | `--joint-margin` | 関節制限範囲を狭めるマージン（デフォルト `0.06 rad`） |
    | `--min-z`, `--max-z` | エンドエフェクタの高さの下限値と上限値（デフォルト `0.12 m` / `0.65 m`、`<= 0` で無制限） |
    | `--max-reach` | 水平方向の最大到達半径（デフォルト `0.55 m`、`<= 0` で無制限） |
    | `--collision-dist` | 隣接しないリンク間で許容される最小距離（デフォルト `0.01 m`） |
    | `--headless` | MuJoCoウィンドウを開かずにバックグラウンドで実行 |

    出力：`Static-Parameter-Identification/results/sim_rs/rs_static_records.{csv,npz}`。

    :::tip 衝突や作業空間の制限に応じたサンプリング姿勢の調整
    - **エンドエフェクタまたはリンクがテーブルに近すぎる場合**：`--min-z`（デフォルト `0.12 m`、例：`0.15+`）を大きくし、`joint2` と `joint3` の `--qmin` / `--qmax` の範囲を狭めます。
    - **到達範囲が広すぎる場合や周囲の障害物に近い場合**：`--max-reach`（デフォルト `0.55 m`）を小さくするか、`--max-z`（デフォルト `0.65 m`）を下げるか、`joint1` のヨー角の範囲を狭めます。
    - **自己衝突が発生する場合や関節制限に近い場合**：`--collision-dist`（デフォルト `0.01 m`）と `--joint-margin`（デフォルト `0.06 rad`）を大きくします。
    - **ステージ1の各ステップで一貫性を保つ**：`--min-z`、`--max-z`、または `--max-reach` を変更した場合は、ステップ2の `export_hardware_joints.py` に同じ制約を渡し、ステップ3の再生で再確認してください。
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>安全な実機用計画をエクスポート</h4>
    <p className="rebot-step-label">ステージ1 · ステップ2</p>

    関節制限、直交座標系の動作範囲、自己衝突を再確認し、安全な実行シーケンスを計画します：

    ```bash
    python Static-Parameter-Identification/src/export_hardware_joints.py --model rs
    ```

    主な調整可能フラグ：`--joint-margin`（デフォルト `0.05 rad`）、`--collision-dist`（自己衝突の除外しきい値、デフォルト `0.02 m`、例：`0.025` に引き上げ）、`--min-z` / `--max-z` / `--max-reach`、`--vmax` / `--amax`（デフォルト `0.5 rad/s` / `1.0 rad/s²`）、`--hold`（デフォルト `2.0 s`）、`--sample-dt`（デフォルト `0.01 s`）、`--max-waypoints`（デフォルトはすべて）。

    ファイルは `Static-Parameter-Identification/results/hardware_rs/` にエクスポートされ、`rs_hw_static_plan.csv`、`rs_hw_static_waypoints.csv`、`rs_hw_static_trajectory.csv`、`rs_hw_static_report.txt` が含まれます。再生前に安全レポートを確認してください。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>MuJoCoの再生で計画を確認</h4>
    <p className="rebot-step-label">ステージ1 · ステップ3</p>

    MuJoCoで双方向の接近シーケンスを8倍速で再生し、姿勢間の遷移と事前オフセット動作を確認します：

    ```bash
    python Static-Parameter-Identification/src/play_hw_static_plan.py --model rs --speed 8
    ```

    主な調整可能フラグ：`--speed`（デフォルト `4.0`）、`--hold`（デフォルト `1.0 s`）、`--vmax` / `--amax`（デフォルト `0.5 rad/s` / `1.0 rad/s²`）、`--delta`（双方向の事前オフセット角度、デフォルト `0.10 rad`）、`--collision-tol`（デフォルト `0.005 m`）、`--check-only`（可視化せずにオフラインで衝突をチェック）。

    :::caution 実機での実行前に遷移範囲を確認
    `--speed 8` はシミュレーションの再生速度のみを調整し、実機の速度は変更しません。計画内の隣接する姿勢間で角度が大きく変化する場合があります。実機で実行する前に、必ずシミュレーションの再生と実際のクリアランスの両方を確認してください。
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">4</span>
  <div className="rebot-step-content">
    <h4>実機ロボットでの双方向データ収集</h4>
    <p className="rebot-step-label">ステージ1 · ステップ4</p>

    RSアームを接続し、双方向のデータ収集を実行します。スクリプトは最大100個の姿勢を均等に選択し、各姿勢に両方向から接近して、安定後に記録します。RSはPCANのみをサポートし（デフォルトは `can0`）、MITモードでの衝撃を避けるため、姿勢間で5次多項式補間を自動的に使用します：

    ```bash
    python Static-Parameter-Identification/src/rebot_arm_collect_data.py --model rs --channel can0
    ```

    主なオプション：`--channel`（デフォルトは `can0`）、`--max-poses`（デフォルトは `100`、`0` ですべての姿勢）、`--vmax`（RS の補間速度の最大値、デフォルトは `0.4 rad/s`）、`--plan`、`--out`。

    収集したデータは `Static-Parameter-Identification/results/hardware_rs/rs_joint_angles.csv` に保存されます。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">5</span>
  <div className="rebot-step-content">
    <h4>静的重力同定と自動同期</h4>
    <p className="rebot-step-label">ステージ 1 · ステップ 5</p>

    双方向のペア平均化を行い、デフォルトの `robust_wls` ソルバーを使用して重力の基底パラメータをフィッティングします。実機での実行時（`--sim` なし）は、結果が `Dynamic-Parameter-Identification/result/static_id/id_rs/real/` に**自動的に同期**されます：

    ```bash
    # Real-robot identification (auto-syncs to the dynamics sub-project)
    python Static-Parameter-Identification/src/identify_static.py --model rs

    # Optional: compare solvers or validate with simulation data (--sim does not trigger sync)
    python Static-Parameter-Identification/src/identify_static.py --model rs --method ols
    python Static-Parameter-Identification/src/identify_static.py --model rs --method huber
    python Static-Parameter-Identification/src/identify_static.py --model rs --sim
    ```

    主な調整可能フラグ：`--method`（デフォルトは `robust_wls` / `ols` / `huber`）、`--k-coulomb`（デフォルトは `300.0`）、`--joint-weights`（デフォルトは `"1,1,1,1,1,1"`、J4 を重視する場合は `"1,1,1,3,1,1"` など）、`--no-offset` / `--no-scale`、`--data-path` / `--results-dir` / `--urdf`。

    実機の出力は `Static-Parameter-Identification/results/id_rs/real/rs_static_robust_wls.{npz,png}` に保存され、`Dynamic-Parameter-Identification/result/static_id/id_rs/real/` に自動的に複製されます。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">6</span>
  <div className="rebot-step-content">
    <h4>純静的重力補償の簡易確認（任意）</h4>
    <p className="rebot-step-label">ステージ 1 · ステップ 6</p>

    ステージ 2 に進む前に静的重力モデルをテストするには：

    ```bash
    python Static-Parameter-Identification/src/rebot_arm_id_gravity_compensation.py --model rs --channel can0
    ```

    デフォルトでは `Static-Parameter-Identification/results/id_rs/real/rs_static_robust_wls.npz` を読み込みます。主なオプションフラグ：

    | フラグ | 用途 |
    | --- | --- |
    | `--method {robust_wls,ols,huber}` | ステップ 5 の対応するソルバーで生成された `.npz` を選択 |
    | `--sim` | シミュレーションの同定結果を読み込む（`Static-Parameter-Identification/results/id_rs/sim/`） |
    | `--npz` | 同定結果の `.npz` ファイルパスを明示的に指定 |
    | `--config` | カスタムの重力モード YAML 設定ファイルを指定 |
    | `--urdf` | カスタムのロボット URDF パスを指定 |
    | `--no-bias` | 同定された静的トルクバイアスの適用を無効化（デフォルトでは有効） |

  </div>
</section>
</div>

## ステージ 2：動的パラメータ同定

リポジトリのルートから `Dynamic-Parameter-Identification/src/` 内のスクリプトを実行し、複数セグメントの励振軌道を生成して動的データを収集します。また、同期されたステージ 1 の重力モデルを自動的に読み込み、CAD を使用しない物理的に整合した凸最適化（SDP / FISTA）を行います。

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>複数セグメントの滑らかな励振軌道の生成</h4>
    <p className="rebot-step-label">ステージ 2 · ステップ 1</p>

    $C^2$ 連続な周期フーリエ励振軌道（デフォルト：50 Hz で学習用 6 セグメントと検証用 2 セグメント、ホーム位置からの開始と復帰に 5 次の平滑化を適用）と、1:1 の MuJoCo シミュレーションベンチマークデータを生成します：

    ```bash
    # Headless fast generation
    python Dynamic-Parameter-Identification/src/dynamic_joint_generator.py --model rs --headless

    # With live MuJoCo visualization preview
    python Dynamic-Parameter-Identification/src/dynamic_joint_generator.py --model rs
    ```

    出力：
    - 実機用軌道：`Dynamic-Parameter-Identification/result/generate_traj/rs_{train,val}_traj.{csv,npz}`
    - シミュレーションベンチマーク：`Dynamic-Parameter-Identification/result/sim_rs/rs_{train,val}_sim_records.{csv,npz}`

    :::tip 衝突、振幅、速度に応じた励振軌道の調整
    - **リンクがテーブルに近すぎる場合や自己衝突のリスクがある場合**：`--min-z`（デフォルトは `0.12 m`）と `--table-z`（デフォルトは `0.04 m`）を大きくするか、`--qmin` / `--qmax` または `--collision-dist`（デフォルトは `0.005 m`）の制約を厳しくするか、別の乱数 `--seed` を試してください。
    - **動作範囲が広すぎる場合やケーブルに張力がかかりすぎる場合**：`--amp-scale`（デフォルトは `1.0`、例：`0.7 ~ 0.8`）を小さくするか、`--max-z`（デフォルトは `0.5 m`）を下げるか、`--joint-margin`（デフォルトは `0.06 rad`）を大きくしてください。
    - **動作が速すぎる場合や遷移が急すぎる場合**：`--max-vel`（デフォルトは `2.5 rad/s`）と `--max-acc`（デフォルトは `8.0 rad/s²`）を下げ、`--period`（デフォルトは `8.0 s`）、`--transition-duration`（デフォルトは `2.5 s`）、または `--home-transition`（デフォルトは `4.0 s`）を長くしてください。
    - **実機で実行する前のプレビュー**：パラメータを調整した後、`--headless` を省略して、実機でデータを収集する前に MuJoCo で軌道全体を確認してください。
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>実機ロボットの動的軌道データ収集</h4>
    <p className="rebot-step-label">ステージ 2 · ステップ 2</p>

    RS は `MIT` モードで PCAN（`can0`）経由で軌道をストリーミングし、大きな変化には 5 次の平滑化を自動的に適用します。初回実行時は、`--dry-run` → `--speed 0.5` → `--speed 1.0` の順に進めてください：

    ```bash
    # 1. Offline trajectory continuity check
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model rs --split train --dry-run

    # 2. Safe dry run at 0.5x speed
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model rs --split train --channel can0 --speed 0.5

    # 3. Full-speed (1.0x) training and validation collection
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model rs --split train --channel can0 --speed 1.0
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model rs --split val --channel can0 --speed 1.0
    ```

    主な調整可能フラグ：`--split`（デフォルトは `train` / `val`）、`--speed`（デフォルトは `1.0`、試運転には `0.5` を使用）、`--send-vel-ff`（RS の MIT モードで目標速度のフィードフォワードを送信、デフォルトでは無効）、`--no-return-home`、`--dry-run`。

    出力：`Dynamic-Parameter-Identification/result/hardware_rs/rs_{train,val}_real_records.csv`。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>物理的に整合した 2 段階の動的同定</h4>
    <p className="rebot-step-label">ステージ 2 · ステップ 3</p>

    `--mode real` では、スクリプトが同期された `Dynamic-Parameter-Identification/result/static_id/id_rs/real/rs_static_robust_wls.npz` を**自動的に読み込み**（必要に応じて `--static-params` で上書き可能）、静的重力を固定して、慣性、コリオリ項、非負の摩擦を同定します：

    ```bash
    # 1. Simulation benchmark verification (validates regressor accuracy, RMSE ~ 1e-5 Nm)
    python -u Dynamic-Parameter-Identification/src/identify_dynamics.py --model rs --mode sim --no-plot

    # 2. Real-robot two-stage SDP identification
    python -u Dynamic-Parameter-Identification/src/identify_dynamics.py --model rs --mode real --vel-mode diff --trim-edges 100 --filter-cutoff 2.5
    ```

    主な調整可能フラグ：`--method`（デフォルトは `wls` / `ols`）、`--vel-mode`（実機のデフォルトは `diff` / シミュレーションのデフォルトは `raw` / `fourier`）、`--filter-cutoff` / `--filter-order`（デフォルトの次数は `4`）、`--trim-edges`、`--coulomb-v0`（デフォルトは `0.05 rad/s`）、`--ensure-spd` / `--no-ensure-spd`（`real` モードではデフォルトで有効）、`--include-friction` / `--no-friction` / `--allow-neg-friction`、`--include-bias`、`--check-only`、`--no-plot`、`--output-dir`。

    `Dynamic-Parameter-Identification/result/ident_rs_<mode>/` 内の出力：
    - `rs_<mode>_identified_params.npz`：2 段階のパラメータ一式（埋め込まれた静的重力 + 動的慣性・摩擦）
    - `rs_<mode>_identified_params.csv`：詳細なパラメータ表
    - `rs_<mode>_report.json`：データの励振の十分性、質量行列 `M(q)` の正定値性チェック、学習・検証の精度レポート
    - `rs_<mode>_val_torque_fit.png`：検証セットにおける全 6 関節の実測トルクと予測トルクの比較グラフ

  </div>
</section>
</div>

## 実機ロボットでの検証、制御、URDF エクスポート

### 1. 2 段階の重力補償 / ゼロフォースドラッグテスト

このテストでは、デフォルトで `Dynamic-Parameter-Identification/result/ident_rs_real/rs_real_identified_params.npz` を読み込み、埋め込まれた静的重力パラメータを使用して、起動時のトルクの緩やかな立ち上げ、重力スケーリング、ソフトウェア減衰、および任意のクーロン摩擦補償を行います。

:::warning 重力設定と安全な終了
`Dynamic-Parameter-Identification/config/rebotRS_gravity.yaml` のすべての関節が `MIT` モードに設定されていることを確認してください（起動時に検証されます。RS には低ゲインの `MIT` 設定が付属しており、`kp` / `kd`、`--scale`、または `--soft-kd` で調整して、好みのドラッグ感に合わせることができます）。プログラムは終了時にトルクを滑らかに下げます。**`Ctrl+C` を押す前に、必ずアームをしっかり支えてください**。
:::

```bash
# 1. Offline compensation torque check
python Dynamic-Parameter-Identification/src/gravity_compensation_test.py --model rs --dry-run

# 2. Real-robot gravity compensation & zero-force drag test
python Dynamic-Parameter-Identification/src/gravity_compensation_test.py --model rs --channel can0
```

| フラグ | デフォルト値と用途 |
| --- | --- |
| `--scale` | 重力補償のスケール係数（デフォルトは `1.0`、アームが上方に流れる場合は `0.92 ~ 0.98` を試してください） |
| `--fc-scale` | クーロン摩擦補償の比率（デフォルトは `0.0`、無効） |
| `--fc-v0` | クーロン摩擦の平滑化速度しきい値（デフォルトは `0.10 rad/s`） |
| `--soft-kd` | ソフトウェア減衰係数（デフォルトは `0.0 Nm·s/rad`） |
| `--ramp-time` | 起動時にトルクを緩やかに立ち上げる時間（デフォルトは `1.0 s`） |
| `--no-bias` | トルクバイアスを強制的に無効化（デフォルトでは `.npz` に従う） |
| `--dry-run` | 実機を使用しないオフラインでのトルク検証 |

### 2. 100 Hz インタラクティブ測地線制御と MoveL フィードフォワード制御

同定された正定値質量行列 `M_id(q)` を使用して、コントローラはリーマン測地線計画（特異点を回避しながら経路の運動エネルギーを最小化）と直交座標系での直線運動（MoveL、$C^2$ 台形速度プロファイル + ウォームスタート付き減衰逆運動学、直線性 `< 0.1 mm`）をサポートします。

:::warning 閉ループ軌道ゲインの確認
実行前に、`Dynamic-Parameter-Identification/config/rebotRS_traj.yaml` のすべての関節に適切な非ゼロの `MIT` `kp` / `kd` ゲインが設定されていることを確認してください。`*_gravity.yaml` を誤って読み込むと、ほぼ開ループで動作するため注意してください。
:::

起動コマンド：

```bash
# RS real-robot 100 Hz interactive control (gravity + inertia/Coriolis feedforward enabled by default)
python Dynamic-Parameter-Identification/src/interactive_geodesic_control.py --model rs --channel can0

# Offline interactive simulation (opens MuJoCo 3D preview by default; pass --no-viewer to disable)
python Dynamic-Parameter-Identification/src/interactive_geodesic_control.py --model rs --dry-run
```

主な起動フラグ：`--duration`（デフォルト `3.0 s`）、`--dt`（デフォルト `0.01 s`、すなわち `100 Hz`）、`--knots`（測地線の内部ノット数、デフォルト `10`）、`--no-ff`（動力学フィードフォワードを無効にして純粋な PD 制御で開始）、`--dry-run` / `--no-viewer`。

#### インタラクティブ端末コマンド

| コマンド | 説明 | 単位 |
| --- | --- | --- |
| `q1,q2,q3,q4,q5,q6 [duration]` | 関節空間での測地線運動（特異点を回避） | rad、s |
| `xyz x,y,z [duration]` | エンドエフェクタ位置の測地線運動（姿勢は自由） | m、s |
| `pose x,y,z,r,p,y [duration]` | エンドエフェクタの6次元位置・姿勢の測地線運動 | m + rad、s |
| `movel x,y,z [duration]` | 厳密な直線並進（現在の姿勢を維持） | m、s |
| `movel x,y,z,r,p,y [duration]` | 厳密な直線並進 + SLERP 姿勢補間 | m + rad、s |
| `home` または `0` | ホーム位置へ滑らかに復帰 | — |
| `pos` | 現在の関節角度、エンドエフェクタの位置・姿勢、最小特異値を表示 | — |
| `ff on` / `ff off` | 動力学フィードフォワードを実行中に切り替え（追従性能の A/B 比較用） | — |
| `q` | 終了 | — |

#### RS 実機ロボットのテスト手順

RS の `joint2` / `joint3` は正の範囲 `[0, 3.14]` を使用することに注意してください：

```text
# 1. Gentle lift test
0.0,0.5,0.5,0.0,0.0,0.0 3.0

# 2. End-effector vertically downward ready pose (RS satisfies q4 = q2 - q3 - 1.57)
0.0,1.2,1.2,-1.57,0.0,0.0 3.0

# 3. Linear side-to-side translation keeping end-effector vertical (0, 1.57, 0)
movel 0.22,-0.22,0.16,0,1.57,0 3.0
movel 0.22,0.22,0.16,0,1.57,0 3.5

# 4. Smooth return to home
home
```

#### スタンドアロンのオフライン測地線プランナー

```bash
python Dynamic-Parameter-Identification/src/geodesic_planner.py --model rs --target "0.5,1.0,1.0,0.3,0.3,0.5" --duration 3.0
```

### 3. 物理的に実現可能な URDF のエクスポート

同定後、同定された重力、慣性、摩擦のパラメータを物理的に実現可能な URDF に書き出し、後続のシミュレーション、計画、制御に使用します：

```bash
# Reads Dynamic-Parameter-Identification/result/ident_rs_real/rs_real_identified_params.npz by default
python Dynamic-Parameter-Identification/src/export_identified_urdf.py --model rs
```

このスクリプトは、元の運動学ツリー、メッシュパス、表示・衝突ジオメトリ、関節制限を保持し、正定値の擬似慣性錐上で物理的に実現可能なリンク慣性を求めます（観測不能な零空間方向は元の URDF に固定）。また、粘性摩擦 `fv` とクーロン摩擦 `fc` を `<dynamics damping="..." friction="..."/>` に書き込み、エクスポートした URDF を Pinocchio で自動的に再読み込みして、重力、動力学トルク、質量行列の正定値性を検証します。

| フラグ | 説明 |
| --- | --- |
| `--params` | 入力する同定済み `.npz` のカスタムパス |
| `--out` | 出力する `.urdf` のカスタムパス |
| `--no-friction-tag` | 同定された摩擦を書き込まず、元の関節の `<dynamics>` タグを保持 |

デフォルトの出力パス：`Dynamic-Parameter-Identification/reBot-B601-RS_fixend/urdf/ReBot_Arm_RS_identified.urdf`。

## 出力ファイル一覧

| パス | 段階 | 説明 |
| --- | --- | --- |
| `Static-Parameter-Identification/results/sim_rs/rs_static_records.{csv,npz}` | 第1段階 | MuJoCo 静的サンプリング記録 |
| `Static-Parameter-Identification/results/hardware_rs/rs_hw_static_plan.csv` | 第1段階 | 順序付けされた実機の静的姿勢計画 |
| `Static-Parameter-Identification/results/hardware_rs/rs_hw_static_report.txt` | 第1段階 | 静的姿勢の安全性チェックレポート |
| `Static-Parameter-Identification/results/hardware_rs/rs_joint_angles.csv` | 第1段階 | 実機ロボットの双方向静的データ |
| `Static-Parameter-Identification/results/id_rs/real/rs_static_robust_wls.{npz,png}` | 第1段階 | 静的重力の結果（`Dynamic-Parameter-Identification/result/static_id/id_rs/real/` に自動同期） |
| `Dynamic-Parameter-Identification/result/generate_traj/rs_{train,val}_traj.{csv,npz}` | 第2段階 | 生成された学習用・検証用の励振軌道 |
| `Dynamic-Parameter-Identification/result/sim_rs/rs_{train,val}_sim_records.{csv,npz}` | 第2段階 | MuJoCo 動的シミュレーションのベンチマーク |
| `Dynamic-Parameter-Identification/result/hardware_rs/rs_{train,val}_real_records.csv` | 第2段階 | 実機ロボットの動的な学習用・検証用記録 |
| `Dynamic-Parameter-Identification/result/ident_rs_real/rs_real_identified_params.{npz,csv}` | 第2段階 | 2段階で同定されたパラメータの一式と表 |
| `Dynamic-Parameter-Identification/result/ident_rs_real/rs_real_report.json` | 第2段階 | 同定精度と対称正定値性の検証レポート |
| `Dynamic-Parameter-Identification/result/ident_rs_real/rs_real_val_torque_fit.png` | 第2段階 | 検証セットの実測トルクと予測トルクの比較グラフ |
| `Dynamic-Parameter-Identification/reBot-B601-RS_fixend/urdf/ReBot_Arm_RS_identified.urdf` | 第2段階 | エクスポートされた物理的に実現可能な URDF |

## トラブルシューティング

### 1. RS の通信障害
`--model rs` と `--channel can0` を確認し（RS は `pcan` のみをサポート）、PEAK PCAN ドライバ、CAN インターフェースの状態、電源、配線を確認してください。RS は DM のシリアル通信をサポートしていません。

### 2. 関節の符号が誤っている、または制限に達した
RS の `joint2` と `joint3` は `[0, 3.14]` の範囲で動作しますが、DM は `[-3.8, 0]` の範囲で動作します。DM 用の負のテスト目標値を RS で再使用しないでください。

### 3. 設定ファイルの不一致または振動
- `Dynamic-Parameter-Identification/config/rebotRS_gravity.yaml` は重力補償専用です（`MIT` 低ゲインモード）。
- `Dynamic-Parameter-Identification/config/rebotRS_traj.yaml` は、非ゼロの `kp` / `kd` を使用した軌道追従用です。手首の関節 `J4~J6` は慣性が非常に小さいため、エンコーダの速度ノイズの増幅を避けるよう `kd` を `0.3 ~ 1.0` 程度に保ってください。

### 4. 極低速時のスティックスリップによる振動
遊星減速機は、極低速（例：`10 s` で `40 cm`）ではスティックスリップによる断続的な動きを生じることがあります。MIT の動作時間は `2.5 ~ 5.0 s` 程度に保ってください。

### 5. 安全インターロックによるコマンドの拒否
`interactive_geodesic_control.py` は、`|qd|max > 3.5 rad/s`、`MoveL` の直線性誤差が `> 15 mm`、または最小特異値が `< 0.01` の場合、コマンドを自動的に拒否します。移動距離を短くする、動作時間を長くする、または目標位置・姿勢を調整して再試行してください。
