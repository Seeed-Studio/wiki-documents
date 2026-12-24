---
title: reBot-DM 卓球
sidebar_label: reBot-DM 卓球
description: ブラウザまたは MuJoCo で reBot Arm B601-DM を使ってボールを弾ませてみましょう。ラケットの取り付け、カメラのキャリブレーション、実機アームの段階的なテスト方法を学びます。
slug: /rebot_arm_b601_dm_ping_pong
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png
sku: 100065783, 100095532
keywords:
  - reBot Arm B601-DM
  - Scratch 120
  - 卓球
  - RealSense D435i
  - MuJoCo
  - Isaac Lab
translation:
  skip: [zh-CN]
last_update:
  date: 2026-12-23
  author: liujunjie
createdAt: '2026-12-23'
updatedAt: '2026-12-23'
url: https://wiki.seeedstudio.com/ja/rebot_arm_b601_dm_ping_pong/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import '/src/css/rebot-wiki-style.css';

<style>{`
  article .anchor > .hash-link { display: none; }
`}</style>

<div className="text--center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png" width={800} alt="reBot Arm B601-DM" />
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

ブラウザで **reBot Arm B601-DM** がボールを何回弾ませられるか試してみましょう。目標の高さはラケットの上 **17 cm** です。インストールやハードウェアは不要です。

このプロジェクトには、学習済みの **Scratch 120** モデルが含まれています。[実機アームを使用する](#実機アーム)前に、[MuJoCo でモデルをローカル実行](#ローカルシミュレーション)して環境を確認してください。

<GitHubStarButton owner="Yakamoz-27" repo="rebot-b601-pingpong" fallbackCount={14} />

## ブラウザで卓球を試す {#experience}

**DM Bounce** を選択し、**Drop** をクリックします。ボールはラケットの中心から約 25 cm 上の位置から落下します。

リング内をクリックして落下地点を選択します。ドラッグすると視点を回転でき、スペースキーを押すと中心に落下させ、`R` を押すとリセットできます。

<div className="video-container" style={{height: 'clamp(380px, 64vh, 580px)', paddingBottom: 0}}>
  <iframe
    src="https://welt-liu.github.io/rebot-b601-pingpong/?lang=en"
    title="Interactive reBot-DM Scratch 120 ping-pong experience"
    loading="lazy"
    allowFullScreen
  />
</div>

<div className="text--center margin-bottom--md">
  <a className="rebot-simulation-launch" href="https://welt-liu.github.io/rebot-b601-pingpong/?lang=en" target="_blank" rel="noopener noreferrer">新しいタブで試す <span aria-hidden="true">↗</span></a>
</div>

## 1. シミュレーションでボールを弾ませる {#simulation}

### バウンドの高さとラケットの中心からの距離を確認する

タブを切り替えて、MuJoCo の例におけるバウンドの高さとラケットの中心からの距離を確認します。

<Tabs defaultValue="bounce">

<TabItem value="bounce" label="Scratch 120 のバウンド">

<figure className="text--center" style={{margin: '1rem 0'}}>
  <svg role="img" aria-label="One MuJoCo trial with 36 consecutive hits in 12 s and an average bounce height of 16.8 cm." width="100%" viewBox="0 0 720 294" style={{maxWidth: 800}} fontSize="21" fontFamily="inherit" fill="#193449">
    <rect width="720" height="294" rx="14" fill="#f0f6fa" />
    <text x="22" y="34" fontWeight="bold">最高到達点の高さ（cm）</text>
    <text x="695" y="34" textAnchor="end" fill="#007064">目標 17 cm</text>
    <path d="M58 62H684M58 218H684" stroke="#aec3cd"/>
    <path d="M58 140.0H684" stroke="#007064" strokeWidth="2" strokeDasharray="8 6"/>
    <g textAnchor="end"><text x="45" y="69">21</text><text x="45" y="147.0" fill="#007064">17</text><text x="45" y="225">13</text></g>
    <polyline points="75.4,109.5 92.8,117.6 110.2,125.9 127.6,120.7 144.9,135.2 162.3,163.8 179.7,146.8 197.1,134.0 214.5,100.7 231.9,137.8 249.3,165.3 266.7,175.3 284.1,185.2 301.4,184.8 318.8,131.6 336.2,160.6 353.6,171.6 371.0,121.2 388.4,122.0 405.8,112.9 423.2,118.5 440.6,138.4 457.9,143.4 475.3,144.4 492.7,154.6 510.1,112.3 527.5,118.4 544.9,136.5 562.3,163.2 579.7,169.6 597.1,156.3 614.4,154.5 631.8,154.2 649.2,164.2 666.6,154.9 684.0,174.0" fill="none" stroke="#265e9d" strokeWidth="4" strokeLinejoin="round" />
    <g textAnchor="middle"><text x="75.4" y="248">1</text><text x="197.1" y="248">8</text><text x="318.8" y="248">15</text><text x="440.6" y="248">22</text><text x="562.3" y="248">29</text><text x="684.0" y="248">36</text><text x="364" y="277">打球回数</text></g>
  </svg>
  <figcaption>MuJoCo での 1 回の試行では、12 秒間に 36 回連続で打球し、平均バウンド高さは 16.8 cm でした。</figcaption>
</figure>

</TabItem>

<TabItem value="balance" label="バランス保持（シミュレーションのみ）">

<figure className="text--center" style={{margin: '1rem 0'}}>
  <svg role="img" aria-label="DM balancing in MuJoCo, sampled every 0.1 s. The dashed line marks 1 cm from the paddle center." width="100%" viewBox="0 0 720 294" style={{maxWidth: 800}} fontSize="21" fontFamily="inherit" fill="#193449">
    <rect width="720" height="294" rx="14" fill="#f0f6fa" />
    <text x="22" y="34" fontWeight="bold">中心からの距離（mm）</text>
    <text x="695" y="34" textAnchor="end" fill="#007064">中心からの許容距離 10 mm</text>
    <path d="M58 62H684M58 218H684" stroke="#aec3cd"/>
    <path d="M58 173.4H684" stroke="#007064" strokeWidth="2" strokeDasharray="8 6"/>
    <g textAnchor="end"><text x="45" y="69">35</text><text x="45" y="180.4" fill="#007064">10</text><text x="45" y="225">0</text></g>
    <polyline points="58.0,83.5 65.8,93.8 73.7,95.0 81.5,94.1 89.3,99.3 97.1,118.1 104.9,139.9 112.8,160.5 120.6,184.5 128.4,203.8 136.2,213.8 144.1,207.5 151.9,207.9 159.7,208.2 167.6,209.3 175.4,198.2 183.2,198.5 191.0,201.3 198.8,199.6 206.7,197.6 214.5,187.3 222.3,188.4 230.2,194.5 238.0,191.1 245.8,191.8 253.6,190.3 261.5,189.4 269.3,191.8 277.1,194.6 284.9,196.7 292.8,198.2 300.6,196.8 308.4,200.4 316.2,200.6 324.1,198.8 331.9,200.0 339.7,198.4 347.5,197.6 355.3,202.9 363.2,208.0 371.0,205.7 378.8,210.5 386.7,202.5 394.5,203.4 402.3,201.6 410.1,203.4 417.9,207.3 425.8,213.1 433.6,211.0 441.4,213.0 449.2,209.9 457.1,214.9 464.9,211.4 472.7,212.9 480.6,208.4 488.4,207.5 496.2,213.5 504.0,211.3 511.8,207.3 519.7,212.2 527.5,212.2 535.3,213.8 543.2,214.3 551.0,216.5 558.8,212.2 566.6,212.9 574.4,212.1 582.3,214.8 590.1,210.0 597.9,217.4 605.8,212.0 613.6,213.4 621.4,216.8 629.2,213.3 637.1,211.7 644.9,212.8 652.7,214.7 660.5,215.7 668.4,211.2 676.2,209.5 684.0,212.9" fill="none" stroke="#265e9d" strokeWidth="4" strokeLinejoin="round" />
    <g textAnchor="middle"><text x="58.0" y="248">0</text><text x="214.5" y="248">2</text><text x="371.0" y="248">4</text><text x="527.5" y="248">6</text><text x="684.0" y="248">8</text><text x="364" y="277">時間（秒）</text></g>
  </svg>
  <figcaption>MuJoCo での DM のバランス保持を 0.1 秒ごとにサンプリングした結果です。破線はラケットの中心から 1 cm の位置を示します。</figcaption>
</figure>

</TabItem>

</Tabs>

### MuJoCo をローカルで実行する {#local-simulation}

Python 3.11、Git、OpenMP 対応の G++ コンパイラを備えた Linux コンピュータを使用します。アームは接続しないでください。印刷は省略でき、専用 GPU も不要です。コマンドを順番に実行します。

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>Python 環境をセットアップする</h4>

新しい Linux ターミナルを開きます。プロジェクトの環境名には `.venv` を使用します。Conda は任意です。

すでにプロジェクトがある場合は、その親フォルダから開始し、最初の行をスキップします。

```bash
git clone https://github.com/Yakamoz-27/rebot-b601-pingpong.git
cd rebot-b601-pingpong
python3.11 -m venv .venv
```

新しいターミナルを開くたびに、シミュレーションの場合も含め、プロジェクトフォルダから両方の行を実行します。

```bash
source .venv/bin/activate
export REBOT_ARM=dm
```

依存関係をインストールしてチェックを実行します。各ファイルの横とテストの最後に `OK` が表示されることを確認します。

```bash
.venv/bin/python -m pip install numpy pyyaml "mujoco>=3.6,<4" opencv-python
(cd deploy/policies/scratch120_20261220 && sha256sum -c SHA256SUMS)
python -B tests/test_dm_scratch120.py -v
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>バウンドまたはバランス保持をシミュレーションする</h4>

<Tabs defaultValue="bounce">

<TabItem value="bounce" label="Scratch 120 のバウンド">

シミュレーション環境を確認します。初回の実行には少し時間がかかる場合があります。

```bash
export OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1
python -B tools/dm_scratch/test_holdout.py
```

`Ran 3 tests` と `OK` が表示されたら、1 回の試行をシミュレーションします。

```bash
OUT="logs/dm/review_$(date +%Y%m%d_%H%M%S)"
ACTOR=deploy/policies/scratch120_20261220/scratch.npz
python -B tools/dm_scratch/holdout.py --seed 809173 --balls 1 --jobs 1 \
  --target-cm 17 --policies "scratch=$ACTOR" --output "$OUT/one"
```

このテストにはアニメーションウィンドウがありません。継続時間（`seconds`）、連続打球回数（`streak`）、平均バウンド高さ（`apex_cm`）を表示します。

```bash
python - "$OUT/one/summary.csv" <<'PY'
import csv, sys
with open(sys.argv[1]) as f:
    row = next(csv.DictReader(f))
print("seconds:", row["seconds"], "streak:", row["streak"], "apex_cm:", round(float(row["apex_cm"]), 1))
PY
```

この例では、**12 秒間に 36 回連続で打球し、平均バウンド高さは 16.8 cm** でした。結果はバージョンによって多少異なる場合があります。詳細は `$OUT/one/` 内の `episodes.csv` と `hits.csv` を参照してください。

</TabItem>

<TabItem value="balance" label="バランス保持（シミュレーションのみ）">

3 回の試行を実行し、ボールがラケットの中心から 1 cm 以内に収まるか確認します。シミュレーションを表示するには `--viewer` を追加します。

```bash
python real/balance_ball.py --backend mujoco --yes --episodes 3
```

</TabItem>

</Tabs>

  </div>
</section>

</div>

`mujoco/mujoco.h` が見つからないというエラーが表示された場合は、`source .venv/bin/activate` を実行し、上記のコマンドで MuJoCo を再インストールしてください。他の Python 環境では、ファイルが異なる場所に配置される場合があります。

### シミュレーションでバウンドモデルを学習・テストする（任意）

新しいモデルの学習には、CUDA 対応の NVIDIA GPU が必要です。付属の Scratch 120 モデルを使用する場合は、[実機アーム](#実機アーム)に進んでください。

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>学習環境を準備する</h4>

以下の3つの環境を準備します。プロジェクトのルートから、`M`、`P`、`C` にそれぞれの Python パスを設定します。

| 環境 | 依存関係 |
| --- | --- |
| M · シミュレーションとプロット | [ローカルシミュレーション環境](#ローカルシミュレーション)と Matplotlib |
| P · 学習と評価 | Python 3.12、Isaac Lab 3.0.0、ovphysx 0.6.4.72118723、PyTorch 2.11.0、NumPy 2.2.6、Numba 0.68.1 |
| C · 初期変換 | Python 3.12、isaacsim-asset-isolated と isaacsim-robot-schema 6.2.0.0、urdf-usd-converter 0.3.2 |

```bash
export REBOT_ARM=dm OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1
S=tools/dm_scratch
M="$PWD/.venv/bin/python"
export PYTHONPATH="$PWD:$PWD/tools/dm_identify:$PWD/source:$PWD/tools:$PWD/$S:$PWD/real"
P="$PWD/.venv-isaac/bin/python"
C="$PWD/.venv-import/bin/python"
export NUMBA_CACHE_DIR="$PWD/logs/dm/numba_ppo"
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>DM モデルを変換する</h4>

これは `logs/dm/isaac_dm` が存在しない場合にのみ実行してください。検証に失敗した場合は、モデルとメッシュのファイルを確認してください。

```bash
"$C" -B tools/dm_identify/dm_usd.py
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h4>ポリシーを学習してエクスポートする</h4>

シミュレーションカメラと学習ソフトウェアをテストします。両方のテストに合格したら、学習を開始します。

```bash
NUMBA_CACHE_DIR="$PWD/logs/dm/numba_test" "$P" -B "$S/test_camera.py"
"$P" -B "$S/test_learner.py"
```

```bash
RUN="logs/dm/train_$(date +%Y%m%d_%H%M%S)"
"$P" -Bu "$S/train.py" --envs 1024 --updates 144 --rollout 24 --save-every 12 \
  --seed 636127 --target-cm 17 --output "$RUN"
```

学習後、`$RUN/u0120/` に更新120の `scratch.pt` と `scratch.npz` があることを確認します。元のモデルファイルは変更しないでください。

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">

<h4>両方のシミュレーターでテストする</h4>

MuJoCo と Isaac Lab の各シミュレーターで64球をテストします。

```bash
"$M" -B "$S/screen.py" "$RUN"
"$M" -B "$S/final_check.py" "$RUN" --isaac-python "$P" --balls 64 --jobs 5
"$M" -B "$S/report.py" "$RUN"
```

`$RUN/comparison.csv` を開きます。試行が成功するには、動作時間が12秒間続き、少なくとも20回連続で有効な打球が必要です。元の Scratch 120 の結果は、MuJoCo で62/64、Isaac Lab で30/64でした。シミュレーション後、新しいポリシーのハードウェア検証はシャドーモードで開始してください。

  </div>
</section>

</div>

## 2. 実機のアームでボールを弾ませる {#real-arm}

### ハードウェアと安全要件を確認する

[MuJoCo でボールを弾ませるシミュレーション](#ローカルシミュレーション)を行った後、同じコンピューターと Python 環境を使用します。B601-DM、USB–CAN アダプター、固定マウント付きの RealSense D435i カメラ、白いパドル、白いピンポン球、および以下の印刷済みマーカーを準備します。

:::caution 実機のアームを使用する前にこれらの要件を確認してください

- **ハードウェアの非常停止装置と独立した支持具**が必要です。支持具は、電源が切れた場合にアームを受け止められるものを用意してください。
- キャリブレーションには、6つすべての関節角度をストリーミングする**ハンドガイドプログラム**が必要です。このプロジェクトには含まれていません。まだ用意できていない場合は、ひとまず[シミュレーション](#シミュレーション)を使用してください。

:::

:::warning 動作させる前に毎回確認してください

- ベースを固定し、独立した支持具がアームを受け止められることを確認してください。プログラムの終了後もアームが落下する可能性があります。
- 戻り経路を含め、アームとパドルの動作経路全体から障害物を取り除いてください。ハードウェアの非常停止装置に手を添えておいてください。
- アームのターミナルが見える状態にしてください。操作者は周囲を確認し、毎回自分で `yes` と入力する必要があります。最初の6つの関節（J1～J6）のみを使用してください。速度、角度、通信に関するすべての保護機能を有効にしておいてください。
- アームが予期せず動いた場合、関節の動作が遅れた場合、またはコンピューターとアームの通信が途絶えた場合は、直ちにテストを中止し、現場の緊急時手順に従ってください。危険な場合はハードウェアの非常停止装置を使用してください。
:::

### マーカーを印刷してパドルを取り付ける

**マーカーを印刷します。** [ArUco パドルマーカー（A4 PDF）をダウンロード](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-dm-ping-pong/dm-marker-a4.pdf)します。ページに合わせる設定をオフにして、倍率100%で印刷します。スケールが10 cmであることを確認してください。

**パドルを3Dプリントします。** まず適合確認用サンプルを印刷し、グリッパーマウントの間に収まることを確認します。対応する白いパドルをすでにお持ちの場合は、表を読み飛ばしてください。

:::warning パドルを取り付ける前にアームを支え、電源を切ってください

パドルは2つのグリッパーマウントをつなぎます。取り付け後はグリッパーを閉じたままにしてください。グリッパーを操作する関節7（J7）には、絶対にコマンドを送らないでください。開閉、原点復帰、ゼロ点設定も含まれます。

:::

<figure className="text--center" style={{margin: '1rem 0'}}>
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/3e8fae0a099bfdd11ecf1d7748b6795ad97cfb68/hardware/out/paddle_preview.png" width={800} loading="lazy" alt="Paddle fitted between two gray mounts with four sets of fasteners in red" />
  <figcaption>2つの灰色のマウントの間にパドルを取り付けます。赤い部分は、4組のネジ、ナット、ワッシャーの取り付け位置を示しています。</figcaption>
</figure>

| プレビュー | 印刷ファイル | 用途 |
| --- | --- | --- |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/paddle_tcp.png" width={168} style={{minWidth: 86}} loading="lazy" alt="One-piece paddle with ribs and mounting block" /> | [パドル STL](https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/main/hardware/out/paddle_tcp.stl) · [A1 用スライス済み 3MF](https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/main/hardware/out/paddle_tcp_A1_PLA.3mf) | 150 mm のパドルを1つ、打球面を下にして白い PLA で印刷します。Scratch 120 のために打球面は白いままにしてください。<br /><mark><strong>M2.5 × 12 mm の六角穴付きボルト4本と、対応するナットおよび平ワッシャーを使用してください。</strong></mark> |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/soft_gripper_base_DM.png" width={168} style={{minWidth: 86}} loading="lazy" alt="Gripper mount with triangular reinforcement" /> | [グリッパーマウント STL](https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/main/hardware/out/soft_gripper_base_DM.stl) | グリッパーマウントを2つ使用します。必要に応じて交換用を PETG で印刷してください。 |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/fit_sample.png" width={168} style={{minWidth: 86}} loading="lazy" alt="Sample of the paddle mounting block" /> | [適合確認用サンプル STL](https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/main/hardware/out/fit_sample.stl) | パドル全体を印刷する前に、2つのマウントの間に収まることを確認します。 |

### カメラとアームを配置する

アームのベースを平らなテーブルにクランプで固定します。D435i を側面に取り付け、レンズがほぼ水平になるようにします。両方の赤外線映像にパドルとボールの軌道全体が収まるようにしてください。照明を一定に保ち、スタンドとケーブルをアームの可動範囲外に置いてください。

<figure className="text--center" style={{margin: '1rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-dm-ping-pong/dm-bounce-scene.webp" width={770} loading="lazy" alt="The D435i on the left faces the white ball above the level paddle on the B601-DM" />
  <figcaption>シミュレーター内の配置例。カメラは側面から、ボールの最高点からパドルまでの全軌道を捉えられるようにしてください。</figcaption>
</figure>

### MotorBridge をインストールして関節のフィードバックを確認する

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>モーターデータを読み取るためにコンピューターを設定する</h4>

ハードウェアは接続しないままにしてください。Rust（参照バージョン 1.89.0）、Cargo、GNU patch、tar、binutils をインストールします。

ローカルシミュレーション用に作成した Python 環境（`.venv`）に MotorBridge をインストールします。

<div className="margin-bottom--md">
  <a className="rebot-simulation-launch" href="#local-simulation">ローカルシミュレーションの設定を見る <span aria-hidden="true">↑</span></a>
</div>

`external` の下にフォルダーがすでに存在する場合は、まずそのバージョンを確認してください。

```bash
mkdir -p external
git clone https://github.com/Seeed-Projects/reBotArm_control_py.git external/reBotArm_control_py &&
  git -C external/reBotArm_control_py checkout --detach 131dcf2c252802be54903e3f14c3222e16ce4125
git clone --branch v0.5.0 --depth 1 https://github.com/motorbridge/motorbridge.git external/motorbridge
.venv/bin/python -m pip install pyrealsense2 zstandard "motorbridge==0.5.0"
bash tools/build_dm_pair.sh --check
```

すべての確認に合格したら、MotorBridge をビルドします。

```bash
bash tools/build_dm_pair.sh
```

インストールを検証します。`MOTORBRIDGE_LIB=` で始まる各コマンドをすべてコピーしてください。`~/.bashrc` には記述しないでください。

```bash
MOTORBRIDGE_LIB="$PWD/.local/dm_pair/libmotor_abi.so" \
  .venv/bin/python -B - <<'PY'
import os
from motorbridge import __version__, abi_version
from motorbridge.abi import get_abi
lib = get_abi().lib
assert __version__ == abi_version() == '0.5.0'
assert os.path.samefile(lib._name, os.environ['MOTORBRIDGE_LIB'])
for name in ('rebot_dm_state_age', 'rebot_dm_serial_counts',
             'rebot_dm_frame_pair', 'rebot_dm_frame_pair_v2'):
    assert hasattr(lib, name), name
print('ABI OK', lib._name)
PY
```

`ABI OK` と `.local/dm_pair/libmotor_abi.so` へのパスが表示されたら、シミュレーション通信テストを実行します。

```bash
MOTORBRIDGE_LIB="$PWD/.local/dm_pair/libmotor_abi.so" \
  .venv/bin/python -B tests/test_dm_link_pty.py -v
```

両方のテストに合格してからハードウェアを接続してください。`skipped` と表示された場合は、前の手順のパスを確認してください。

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>ケーブルを接続して関節の読み取り値を確認する</h4>

電源を切った状態で、以下の図のように信号ケーブルと電源ケーブルを接続します。電源を入れる前に、ベースと配線を確認してください。USB–CAN アダプターのシリアルポートを使用している他のプログラムをすべて終了し、Linux がポートを認識していることを確認します。

<figure className="text--center" style={{margin: '1rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-dm/02-2-follower-wiring-overview-dm-en.webp" width={800} loading="lazy" alt="B601-DM base with a power and signal splitter and a USB–CAN adapter connected to the computer." />
  <figcaption>ベースから分岐器を経由して USB–CAN と電源に至る両方の配線を確認します。このデモには Linux ホストを使用してください。</figcaption>
</figure>

```bash
ls -l /dev/ttyACM0
```

`/dev/ttyACM0` が `real/config/rebotarm_dm_arm_only.yaml` の `channel` と一致し、使用中のアカウントに読み書きの権限があることを確認します。ポートが見つからない場合は、以下のトラブルシューティングを参照してください。

アームを折りたたんだ開始姿勢（ゼロ位置）で支えます。このコマンドは関節角度を表示するだけで、モーターはオフのままです。

```bash
MOTORBRIDGE_LIB="$PWD/.local/dm_pair/libmotor_abi.so" \
  .venv/bin/python real/read_joints.py
```

1. 6 つの読み取り値の単位は度です。上腕を手でゆっくり持ち上げます。2 番目の読み取り値（J2）が正になるはずです。前腕を持ち上げ、3 番目の読み取り値（J3）も正になることを確認します。
2. **読み取り値が逆方向に変化する場合や `nan` が表示される場合は停止してください。次の手順に進まないでください。**
3. アームを折りたたんでゼロ位置に戻します。6 つの角度がすべてゼロから約 8.6° 以内であることを確認します。`ZERO POSE OK` が表示されたら、**Ctrl+C** を押して終了します。

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h4>パドルをゆっくり所定の位置に移動する</h4>

**確認後、アームが動きます。** 周囲に障害物がないことを確認し、非常停止装置に手を添えてください。プロンプトで `yes` と入力すると、アームがゆっくり伸び、パドルの面を上向きにしてほぼ水平に保持します。中心はベースの前方約 40 cm、高さ約 35 cm になるはずです。これが*バウンド位置*で、ターミナルには `工作位` と表示されます。

```bash
MOTORBRIDGE_LIB="$PWD/.local/dm_pair/libmotor_abi.so" \
  .venv/bin/python real/goto_pose.py --backend real --target bounce
```

動きがシミュレーションと異なる場合は、直ちに停止してください。問題がなければ、戻る経路を確認して **Enter** を押し、アームを折りたたんで戻します。続行する前に、アームが停止し、モーターがオフになっていることを確認してください。

  </div>
</section>

</div>

### カメラをキャリブレーションしてパドルを水平にする

:::caution 手順 2 にはハンドガイドプログラムが必要です

キャプチャ中にアームのシリアルポートを使用できるのは、ハンドガイドプログラムのみです。**プログラムがない場合は、手順 1 のプレビュー後に作業を中止してください。**
:::

<details className="rebot-demo-details">
<summary>セットアップを支援する開発者向け — 関節の読み取り値の送信</summary>

同じマシン上で同じユーザーとして、Linux の抽象 Unix データグラムソケットを使用します。`f"\0dm_probe_{os.getuid()}"` に `b"ready"` を一度送信し、その後、各フィードバックサンプルを以下の形式で送信します。

```python
payload = struct.pack("<d6d?", time.perf_counter(), *q_rad, status == "LOCKED")
```

サンプリングの瞬間に `time.perf_counter()` を使用します。`q_rad` には、モーターのソフトウェア開発キット（SDK）から取得した生の角度を、J1 から J6 の順にラジアン単位で送信します。上腕または前腕を持ち上げると、J2 または J3 の SDK 読み取り値は負になります。先ほどの `read_joints.py` の表示では符号が反転するため、正の値が表示されます。データを送信する際は生の符号を維持し、水平調整のオフセットを含めないでください。

フィードバックの間隔が 50 ms を超える場合、状態が `LOCKED` から変わった場合、またはキャプチャ中にいずれかの関節角度が 0.003 rad を超えて変化した場合、受信側はサンプルを拒否します。

</details>

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>マーカーを取り付け、カメラで認識できることを確認する</h4>

[パドルマーカー（A4 PDF）をダウンロード](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-dm-ping-pong/dm-marker-a4.pdf)し、倍率 100% で印刷します。以下の図は測定の参考としてのみ使用してください。

1. 印刷された目盛りの長さが 10 cm であることを確認します。白い余白を残し、角の印に沿って切り取ります。
2. 左側の黒い縁の外側から右側の黒い縁の外側までを測定します。幅をミリメートル単位で記録します。通常は **37.5 mm** です。
3. アームを支え、電源を切り離した状態で、白いパドルに紙を平らにテープで貼り付けます。カメラとベースを固定し、そのまま動かさないでください。

<figure className="text--center" style={{margin: '1rem 0'}}>
  <svg role="img" aria-label="ArUco DICT_4X4_50 ID 1. Measure between the outer edges of the black border, excluding the white margin." width="100%" viewBox="0 0 720 310" style={{maxWidth: 800}} fontSize="21" fontFamily="inherit" fill="#193449">
    <rect width="720" height="310" rx="14" fill="#f0f6fa" />
    <rect x="24" y="18" width="224" height="224" fill="white"/>
    <path fill="black" d="M52 46h168v168H52z"/>
    <path fill="white" d="M80 102h112v28H80zM80 130h28v56H80zM164 130h28v28H164zM136 158h28v28H136z"/>
    <path d="M52 224v45m168-45v45M52 260H220" stroke="#007e70" strokeWidth="3"/>
    <text x="136" y="291" textAnchor="middle" fill="#007e70" fontWeight="bold">37.5 mm</text>
    <text x="282" y="55" fontWeight="bold">DICT_4X4_50 · ID 1</text>
    <text x="282" y="94">黒い正方形のみを測定</text>
    <path d="M282 125H682" stroke="#b3c9d4"/>
    <text x="282" y="175" fontWeight="bold" fill="#007e70">スペースキー</text>
    <text x="390" y="175">12 以上の位置を記録</text>
    <text x="282" y="222" fontWeight="bold" fill="#007e70">V</text>
    <text x="390" y="222">5 以上の新しい姿勢で検証</text>
    <text x="282" y="269" fontWeight="bold" fill="#007e70">q</text>
    <text x="390" y="269">キャプチャのみを停止</text>
  </svg>
  <figcaption>緑の線で示された幅を測定します。白い余白は紙に残し、測定には含めないでください。</figcaption>
</figure>

プロジェクトフォルダーでカメラ用のターミナルを開き、[MuJoCo をローカルで実行する](#ローカルシミュレーション)の説明に従って環境を設定します。プロンプトが表示されたら D435i のシリアル番号を入力します。`ID 1` と表示されたマーカーが 1 つあることを確認します。`q` を押してプレビューを閉じ、ターミナルは開いたままにします。

```bash
read -r -p 'D435i serial: ' SERIAL
bash tools/dm_aruco.sh preview --serial "$SERIAL"
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>キャリブレーション用と検証用の姿勢を別々に記録する</h4>

`--side-mm` の後の `37.5` を、測定した黒い正方形の幅にミリメートル単位で置き換えます。

```bash
bash tools/dm_aruco.sh collect --serial "$SERIAL" --id 1 --side-mm 37.5
```

1. `采集就绪` の後に表示されるフォルダーのフルパスを控えます。支持状態、非常停止装置、周囲の状況を確認し、現場の手順に従って別のターミナルでハンドガイドプログラムを起動します。
2. ハンドガイドプログラムの指示に従ってパドルを動かします。`LOCKED` が表示され、カメラウィンドウ内のマーカーを囲む緑の枠が安定するまで待ちます。**Space** を一度押し、`SAVED` が表示されるまでパドルを静止させます。
3. パドルの位置と傾きを変えます。`fit` が **12** 以上になるまで繰り返します。
4. Space の代わりに `V` を使用し、少なくとも **5** つの新しい姿勢で繰り返します。`check` が **5** 以上になったことを確認します。両方のセットに、左右両方の赤外線画像でマーカーを読み取れる姿勢を含める必要があります。
5. カメラウィンドウで **q** を押すと、記録のみが終了します。ハンドガイドプログラムは、そのプログラムのターミナルで終了してください。マーカーを取り外す前に、アームが支えられ、電源がオフになっていることを確認します。

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h4>キャリブレーション誤差、ボールの追跡、ボールの座標を確認する</h4>

カメラ用のターミナルでプロンプトが表示されたら、前の手順で控えたキャプチャフォルダーのパスを貼り付けます。

```bash
read -r -p 'Session directory: ' SESSION
bash tools/dm_aruco.sh joint "$SESSION"
```

`stereo_report.json` を開き、`joint` → `check` にあるキャリブレーション誤差を確認します。

<details>
<summary>誤差の値はどのように読み取りますか？</summary>

`ir_raw_rms_px` の 2 つの値は、左右の赤外線画像におけるマーカーの角の二乗平均平方根誤差をピクセル単位で示します。`center_median_mm` と `center_max_mm` は、マーカーの中心位置の誤差の中央値と最大値をミリメートル単位で示します。

</details>

**ボールの追跡を確認します。** 両方の確認中、アームを支え、電源をオフにしておきます。

```bash
python -B tools/dm_drop_check.py "$SESSION"
```

1. ボールと手を画面の外に移動します。プレビューで Space を押します。
2. `READY` が表示されるまで待ち、白いボールをリングに合わせます。`AWAY` が表示されたらボールをカメラから遠ざけ、`CLOSER` が表示されたら近づけます。リングが緑色になり、`OK - DROP` と表示されたらボールを離します。
3. 落下中、マーカーがボールを追跡し続けることを確認します。早めに終了するには `q` を押すか、30 秒待ちます。

**ボールの座標を検証します。** ボールの中心を別途測定できるように、バウンド領域に台を置きます。

```bash
python -B tools/dm_static_ball.py "$SESSION"
```

1. 何も載せていない台を画面内に置きます。ボールと手を画面の外に移動し、画像ウィンドウで `B` を押して背景を記録します。台を動かすたびにこの手順を繰り返します。
2. ボールを台に置き、手を離して Space を押します。`球心中位数 XYZ mm` の後に表示される X、Y、Z の値を記録します。
3. 各値を、アームのベースを基準にミリメートル単位で測定した値と比較します。`q` を押して終了し、台とボールを取り除きます。

**座標が表示されない場合、追跡が頻繁に途切れる場合、または誤差が許容範囲かどうか判断できない場合は、ここで中止してください。** 装置に詳しい人と一緒にレポートと測定値を確認してください。

**キャリブレーションを保存します。** セッションフォルダー、カメラのシリアル番号、取り付け位置、測定値を確認してから、SHA-256 チェックサムを計算します。

```bash
sha256sum "$SESSION/joint_candidate.json"
```

出力の先頭64文字を別途記録します。

以下のファイルを手動で保存する前に、同じ名前の既存ファイルをバックアップし、`config` の外に移動してください。

- このセッションの `joint_candidate.json` を変更せずに、プロジェクトの `config` フォルダーに `dm_aruco_joint.json` としてコピーします。
- 同じフォルダーに `dm_aruco_joint.sha256` という名前のプレーンテキストファイルを作成します。個別に確認した64文字だけを入力し、ファイル名は含めないでください。

キャリブレーションファイルは変更せず、チェックサムを自動更新しないでください。カメラまたはアームのベースを移動した場合は、キャリブレーションをやり直してください。

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">

<h4>白いボールを使ってパドルを水平にする</h4>

**アームが再び伸びます。** アームをゼロ位置に折りたたんだ状態から始めます。支持部を確認し、周囲を片付け、非常停止装置に手を添えてください。確認後、パドルの動きが止まるまで待ち、画面の指示に従います。

```bash
MOTORBRIDGE_LIB="$PWD/.local/dm_pair/libmotor_abi.so" \
  .venv/bin/python real/goto_pose.py --backend real --target bounce --level-check
```

<figure className="text--center" style={{margin: '1rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/level-paddle-en.png" width={800} loading="lazy" alt="Looking toward the paddle from behind the base, use w, s, a and d for forward, back, left and right." />
  <figcaption>オレンジ色のボールは移動方向を示しています。白いボールを使い、転がる方向に対応するキーを押してください。</figcaption>
</figure>

1. ベースの後ろから見て、白いボールが中心からどの方向に転がるか確認します。
2. 手を離した状態で、アームのターミナルをクリックします。ボールが前に転がる場合は `w`、後ろは `s`、左は `a`、右は `d` を押します。キーを押すたびに、その側が0.2°上がります。
3. ボールが動かなくなったら取り除き、戻り経路を片付けます。アームのターミナルで `q` を押して保存します。アームはゼロ位置に折りたたまれようとします。停止してモーターがオフになるまで待ってから続行してください。

```bash
python tools/apply_level_check.py
```

タイムスタンプと J4 および J6 のオフセットを確認します。正しければ `yes` と入力します。`written:` と `logs/bounce/camera_to_base.json` へのパスが表示されることを確認します。

  </div>
</section>

</div>

### シャドー、単一ボール、連続テストを実行する

ターミナル A と B を開きます。それぞれのターミナルで、プロジェクトフォルダーから両方の行を実行します。

```bash
source .venv/bin/activate
export REBOT_ARM=dm
```

各段階で、アームより先にカメラを起動します。

1. **ターミナル A（カメラ）** — 最初の3秒間は手やボールを視野に入れないでください。プレビューに `no ball` が表示され、フレーム数が増加し、ドロップフレーム数（`相机丢帧`）がゼロであることを確認します。カメラは動作させたままにします。
2. **ターミナル B（アーム）** — 古いモデルが選択されないよう、各アームコマンドの末尾に `scratch120` を付けたままにします。

:::warning シャドーモードでもアームは伸びます

1. 各段階はアームをゼロ位置に折りたたんだ状態から始めます。支持部を確認し、両方の経路を片付け、非常停止装置に手を添えてください。最初の確認後、アームはバウンド位置までゆっくり移動します（速度設定は0.3 rad/s、毎秒約17°）。
2. パドルが伸びた後、さらに3秒間はパドルに何も載せず、手を視野に入れないでください。再度確認する前に、モードと水平調整オフセットを確認します。
3. ターミナル B に `[WAIT]` が表示されている間は待機してください。**`[READY]`** が表示されるのを待ってから、ボールを1個落とします。常に体と手をアームの可動範囲外に保ってください。

**通常停止する場合は、先にアームを停止し、次にカメラを停止します。** ターミナル B で `q` を押し、折りたたまれたゼロ位置への復帰を要求します。アームが停止してモーターがオフになったら、カメラのプレビューで `q` を押します。各段階の後にログを確認してください。

記録されたバウンド位置への復帰動作の一例では、コンピューターが6つすべての関節の読み取り値を受信できなくなりました。原因はまだ不明です。プログラム終了後もアームが落下する可能性があります。危険な場合は、ハードウェアの非常停止装置を使用してください。`q` キーだけでは安全を確保できません。
:::

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>ボールの追跡を確認する（シャドー）</h4>

**ターミナル A・カメラ**

```bash
bash tools/dm_ball.sh shadow camera
```

**ターミナル B・アーム**

確認後、アームはパドルを伸ばし、バウンド位置で静止させます。

```bash
bash tools/dm_ball.sh shadow arm scratch120
```

ターミナル B に `[READY]` が表示されたら、パドルの中心に向けてボールを1個真下に落とします。目視した結果を、ターミナル B の `估计反弹`（バウンド回数）および `平均顶点`（平均バウンド高さ）と比較します。

上記の順序で両方のプログラムを停止します。大きな不一致や頻繁な追跡の途切れがある場合は原因を調べてください。操作者が読み取り値と目視結果の一致を確認してから、単一ボールテストに進んでください。

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>ボール1個で能動的なバウンドをテストする（試行）</h4>

**ターミナル A・カメラ**

```bash
bash tools/dm_ball.sh trial camera
```

**ターミナル B・アーム**

2回目の確認後、アームが素早く打つことがあります。ターミナル B に `[READY]` が表示されるのを待ち、ボールを1個だけ落とします。

```bash
bash tools/dm_ball.sh trial arm scratch120
```

通常の試行後、パドルは伸びたバウンド位置に戻ります。**モーターはまだ動作中です。近づかず、次のボールを落とさないでください。** ターミナル B で `q` を押し、折りたたまれたゼロ位置への復帰を要求します。アームが停止してモーターがオフになったら、カメラのプレビューで `q` を押します。続行する前に、追跡、打球、復帰動作を確認してください。

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h4>ボールを1個ずつ使って試行を繰り返す（連続）</h4>

**ターミナル A・カメラ**

```bash
bash tools/dm_ball.sh continuous camera
```

**ターミナル B・アーム**

2回目の確認後、アームが素早く打つことがあります。**連続モードにはボール数や時間の制限がありません。操作者がターミナル B で `q` を押してセッションを終了します。** 常に非常停止装置に手を添えてください。セッションは短くし、関節3（J3）の発熱に注意してください。

```bash
bash tools/dm_ball.sh continuous arm scratch120
```

ターミナル B に `[READY]` が表示されるのを待ってから、最初のボールを落とします。通常の打ち損じの後、アームはモーターが動作したままバウンド位置に戻ります。次の試行の `[READY]` を待ってから、次のボールを落とします。先にアームを停止してください。アームが停止してモーターがオフになったら、カメラを停止します。

  </div>
</section>

</div>

### トラブルシューティング

| 症状 | 最初に確認すること |
| --- | --- |
| `/dev/ttyACM0` が見つからない、または開けない | アダプターとケーブルを確認します。`echo "$REBOT_ARM"` を実行し、`dm` が表示されるか確認します。デバイス名を `channel` と照合し、読み書き権限を確認して、ポートを使用している他のプログラムを終了します。 |
| プレビューに `ID 1` が表示されない | 上記の PDF を使用します。黒い縁が欠けていないこと、白い余白があること、反射がないこと、視野内にマーカーが1つだけあることを確認します。 |
| スペースキーを押しても読み取り値が保存されない | 緑色の枠が安定し、`LOCKED` が表示されるまで待ちます。表示されない場合は、手動ガイドプログラムが関節角度を送信しているか確認します。 |
| カメラプログラムが起動しない | カメラのシリアル番号、キャリブレーションファイル、SHA-256 チェックサムを確認します。カメラ設定が異なる場合は中止し、デバイスとそのキャリブレーション記録を確認します。すべてのチェックを有効のままにしてください。 |
| ターミナル B が `[WAIT]` のままになる | ボールを落とさないでください。`启动区仍有目标` が表示された場合は、何も載っていないパドルで誤検出がないか確認します。`未稳定` の場合はテストを中止し、報告された関節の誤差と速度を確認します。 |
| カメラが頻繁にボールを見失う | テストを中止します。照明と障害物を確認し、`logs/camera/white_*/` 内のステレオ録画を確認します。 |
| 関節の読み取り値が突然途絶える | ボールの投入をやめ、現場の緊急手順に従ってください。アームが落下したり、戻らなかったりする可能性があります。復帰には、通信の回復、チェックの成功、操作者による `HOME` の確認が必要です。トラブルシューティングのため、`logs/bounce/` 内の `*_live.bin` と `*_servo.npz` を保管してください。 |

### プロジェクトファイルを確認する

コーディングアシスタントを使用する場合は、最初に [AGENTS.md](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/AGENTS.md) を読み込ませてください。

| パス | 内容 |
| --- | --- |
| `assets/b601_dm/` | DM アームとパドルのモデル |
| `deploy/policies/scratch120_20261220/` | 学習済みバウンドモデルとファイルチェック |
| `tools/dm_scratch/` | バウンドプログラムの学習と比較のためのツール |
| `tools/dm_ball.sh` | カメラ、アーム、オフラインレポートのコマンド |
| `real/deploy_bounce.py` | ボールの位置と速度に基づいてパドルを動かす |

このコミュニティプロジェクトは Yakamoz-27 によって保守されています。コードには Apache-2.0、印刷用ファイルには CERN-OHL-W-2.0 が適用されます。
