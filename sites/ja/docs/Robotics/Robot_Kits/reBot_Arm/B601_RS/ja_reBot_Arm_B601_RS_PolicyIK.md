---
title: PolicyIK を使用した reBot-RS の逆運動学
description: MuJoCo で reBot Arm B601-RS の2つの IK コントローラーを比較し、アームをキャリブレーションして、重力補償を伴う姿勢制御と軌道制御を実行し、PPO ポリシーを学習・評価します。
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-policyik-cover.png
keywords:
  - reBot Arm
  - B601-RS
  - PolicyIK
  - MuJoCo
  - 逆運動学
slug: /rebot_arm_b601_rs_policyik
sku: 100019336
last_update:
  date: 2026-12-22
  author: LiJie
translation:
  skip: [zh-CN]
---

import '/src/css/rebot-wiki-style.css';
import PolicyIKTabs from '@site/src/components/robotics/RebotGraspingTabs';
import TabItem from '@theme/TabItem';
import tabStyles from '@site/src/components/robotics/rebot-grasping-demo.module.css';

<div>
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-policyik-cover.png" alt="The B601-RS reaches the target along the red path in MuJoCo. The left panel pairs the target coordinates with the six joint angles from PolicyIK." width={2400} height={1200} style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true" />
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-B601-RS-Disassembly-Kit-Version-with-Power-Supply-Bundle.html" target="_blank" rel="noopener noreferrer">
    <span>今すぐ入手</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7" />
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4" />
    </svg>
  </a>
</div>

<p className="text--center">
  <img src="https://img.shields.io/badge/PolicyIK-v0.1.0-E43824.svg" alt="PolicyIK v0.1.0" title="PolicyIK simulation and training v0.1.0" />{' '}
  <img src="https://img.shields.io/badge/MuJoCo-3.8.1-teal.svg" alt="MuJoCo 3.8.1" />{' '}
  <img src="https://img.shields.io/badge/Python-3.12%20%2F%203.10-blue.svg" alt="Python 3.12 for simulation and training, Python 3.10 for the hardware SDK" title="Python 3.12 for simulation and training, Python 3.10 for the hardware SDK" />{' '}
  <img src="https://img.shields.io/badge/SDK-v0.6.0-brightgreen.svg" alt="Hardware SDK v0.6.0" />{' '}
  <img src="https://img.shields.io/badge/Platform-Linux%20x86--64-orange.svg" alt="Linux x86-64" />
</p>

<p className="text--center"><strong>MuJoCo シミュレーション · RRT-Connect · 6D PolicyIK · MIT 制御 · 自動キャリブレーション</strong></p>

**[Rebot-PolicyIK](https://github.com/LAN-GER/Rebot-PolicyIK)** は、6軸の reBot B601-RS および B601-DM アーム向けに逆運動学と MIT 制御を提供します。RRT-Connect、C2 スプライン、または直線的なデカルト空間移動による大域的な経路計画時に、経路全体の衝突を確認します。グリッパーが目標に近づくと、コントローラーは 6D PolicyIK PPO ポリシーによる補正を継続的に組み合わせ、エンドエフェクターの姿勢を微調整します（実測誤差 `< 1 mm / 1°`）。このシステムは同定された動力学モデルに単一の URDF を使用し、フィードフォワード制御によってコギングトルクと静止摩擦を補償します。また、1台のコンピューターで自動キャリブレーションとチューニングを行うためのツールも含まれています。これらの機能により、実機アームの安全で正確かつ滑らかな動作を実現します。

リポジトリには学習済みの B601-RS の重みが含まれています。**どちらの手順も単独で選択できます。** アームをお持ちの場合は、**ハードウェア**を選択すると、シミュレーションの実行やポリシーの学習を行わずに開始できます。

<div className={tabStyles.page}>
<PolicyIKTabs defaultValue="simulation" queryString="mode">
<TabItem value="simulation" label="シミュレーションと学習（任意）">

**必要なのはコンピューターだけです。** Python 3.12 をセットアップして XYZ シミュレーションを実行し、IK コントローラーを比較するか、直接[学習と評価](#RS-学習)に進みます。追加の Python 3.10 SDK 環境が必要なのは、ペイロードのシミュレーションのみです。

## MuJoCo で3つの目標に到達する

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-xyz.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-xyz.gif" alt="B601-RS reaching three XYZ targets in MuJoCo and returning home, with the tool path in white" width={1000} height={560} style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

赤い円は目標を示します。白い線はツール中心点（TCP）の軌跡です。左側に表示されるリアルタイム座標の単位は**ミリメートル**です。ターミナルには**メートル**単位で値を入力するため、480 mm は `0.48` になります。

`sim_xyz` ではグリッパーが自由に回転します。ハードウェアの例10では、同じ XYZ 入力に対して現在の向きを維持するため、到達可能な作業空間が変わる場合があります。

<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>シミュレーション環境をセットアップする</h4>
<p className="rebot-step-label">ステップ1</p>

Git と [uv](https://docs.astral.sh/uv/getting-started/installation/) を備えた Linux x86-64 デスクトップを使用します。すでにプロジェクトがある場合は、そのルートディレクトリを開き、`uv sync` から始めます。以降のコマンドはすべてそのディレクトリから実行します。

```bash
git clone https://github.com/LAN-GER/Rebot-PolicyIK.git
cd Rebot-PolicyIK
uv sync --frozen --python 3.12
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4>RS モデルを起動する</h4>
<p className="rebot-step-label">ステップ2</p>

[config/rebotarm.yaml](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/config/rebotarm.yaml) のモデル選択設定を確認します。シミュレーション、学習、ハードウェアの各例はこの設定を共有します。変更後はプログラムを再起動してください。以下のコマンドでは、対応している場合に RS を明示的に指定します。

```yaml
hardware_yaml: rebotarm_rs.yaml
```

```bash
.venv/bin/python -m rebot_policyik.sim_xyz --config rebotarm_rs.yaml
```

ビューアーにアームが表示され、ターミナルに `Simulation ready` と初期 TCP 座標が出力されることを確認します。RS プロファイルを明示的に選択しても、プロジェクト全体のモデル選択は変更されません。

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4>目標を1つずつ入力してホーム位置に戻る</h4>
<p className="rebot-step-label">ステップ3</p>

ビューアーを起動したターミナルに戻ります。各行にはベース座標系における絶対 X、Y、Z 座標を指定します。Enter キーを押し、`Reached, holding` が表示されるのを待ってから次の行を送信します。最後に `q` を入力し、プログラムが終了する前に `Homed` が表示されることを確認します。

```text
0.48 -0.04 0.38
0.32 0.30 0.56
0.38 -0.28 0.24
q
```

</div>
</section>
</div>

## Pinocchio と PolicyIK をリアルタイムで比較する

両方のコントローラーに同じ目標を送信します。グリッパーの経路を比較し、位置誤差がどのように変化するかを確認します。左側は Pinocchio による位置のみの IK を実行します。右側は RRT-Connect による経路計画と PolicyIK による微調整を使用します。どちらも RS モデルを使用します。

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-compare.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-compare.gif" alt="Two RS arms reaching identical targets, with TCP error in white for Pinocchio and red for PolicyIK" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

リポジトリのルートからコマンドを実行します。デフォルトで RS が選択されている場合は、`./compare-ik.sh --interactive` を実行することもできます。

```bash
./compare-ik.sh --interactive --config rebotarm_rs.yaml
```

これらの目標を1つずつ入力します。両方のアームが各移動を完了するのを待ち、終了するには `q` を入力します。グラフは TCP 誤差を対数スケールで表示します。白は Pinocchio、赤は PolicyIK を表します。誤差は新しい目標ごとにリセットされます。

```text
0.32 0.30 0.56
0.38 -0.28 0.24
```

| ベース座標系の目標（m） | Pinocchio の最終誤差 | PolicyIK の最終誤差 |
| --- | ---: | ---: |
| `0.32 0.30 0.56` | 0.053 mm | 0.013 mm |
| `0.38 -0.28 0.24` | 0.050 mm | 0.014 mm |

この表は、上記の2つのシミュレーション移動の結果を示しています。ウィンドウを表示せずに再現して結果を保存するには、ヘッドレスモードで同じシーケンスを渡します。レポートごとに新しいファイル名を指定してください。

```bash
mkdir -p runs
./compare-ik.sh --config rebotarm_rs.yaml --headless --controller hybrid \
  --goal 0.32 0.30 0.56 --goal 0.38 -0.28 0.24 \
  --output runs/rs-ik-comparison.json
```

:::tip Python で Pinocchio をインポートできない場合

比較は Python 3.12 で実行されます。Pinocchio が別の互換性のある Python 3.12 環境にインストールされている場合は、その環境を有効にし、以下の2行を実行してから比較を再試行してください。`PINOCCHIO_SITE` には `pinocchio/` を含むディレクトリを設定します。ハードウェア SDK の Python 3.10 バイナリには互換性がありません。

```bash
export PINOCCHIO_SITE="$(python -c 'import pathlib, pinocchio; print(pathlib.Path(pinocchio.__file__).resolve().parent.parent)')"
test -d "$PINOCCHIO_SITE/pinocchio"
```

:::

## MuJoCo で100 g のペイロードを用いた姿勢制御をシミュレーションする

この実験では、CAN 接続やモーターを使用せずに、例10の制御ロジックをローカルで実行します。元の Python 3.12 環境を維持したまま、Python 3.10 を使用して SDK を別途インストールします。

```bash
python3.10 -m venv .venv-hardware
.venv-hardware/bin/python -m pip install -e ./rebot_policyik_sdk
```

ペイロードのシミュレーションでは、プロジェクトに同梱された同定済み URDF を使用します。SDK と MuJoCo シミュレーションは [Pinocchio 動力学モデル](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/rebot_policyik_sdk/dynamics.py)を共有します。同定ツールをインストールしなくても、このシミュレーションを実行できます。以下のコマンドは、モーターに接続せずにバージョンを表示します。

```bash
.venv/bin/python -m rebot_policyik.train --version
.venv-hardware/bin/python examples/10_policyIK_pose.py --version
```

### MuJoCo で2つの微調整タイミングを比較する

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-pose.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-pose.gif" alt="MuJoCo replay of example 10 with the B601-RS keeping the gripper orientation fixed under a simulated 100 g payload" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

動作中は常にグリッパーを監視してください。グリッパーの姿勢が維持されていても、TCP は曲線を描いて移動することがあります。

付属のキャリブレーション済みモデルを使用して、初期姿勢を維持したままホーム位置から `0.30 0.30 0.30` に移動します。100 g のペイロードはシミュレーション上のアームにのみ適用されます。

```bash
.venv-hardware/bin/python -m rebot_policyik.sim_pose \
  --config rebotarm_rs.yaml --xyz 0.30 0.30 0.30 --payload-kg 0.1
```

このコマンドは2つの JSON レコードを出力します。1回目の実行では、経路の終点に達するまで補正を行いません。2回目の実行では、減速中の補正を許可します（`pose_blend=true`）。GIF は2回目の実行を示しています。これらの結果はこのシミュレーションによるものです。実機の性能はキャリブレーションとペイロードによって異なります。

| 補正 | 到達時間 | 位置誤差 | 姿勢誤差 |
| --- | ---: | ---: | ---: |
| 経路終了後 | 3.920 s | 0.217 mm | 0.042° |
| 減速中 | 3.772 s | 0.215 mm | 0.041° |

段階モードでは、経路上の動作が停止してから補正を適用します。ブレンドモードでは、再始動を減らすために減速中から補正を開始できます。JSON レコードの `arrival_s`、`position_mm`、`rotation_deg`、`blend_updates`、`reference_restarts` を比較して、タイミングが精度とコマンドの連続性にどのように影響するかを確認してください。

このプロジェクトでは、[姿勢制御の比較](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/development-notes.en.md#pose-control-comparison)で[24回のベンチマーク実行結果](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/pose-comparison.csv)も提供しています。`arm=rs` で絞り込むと、従来のコントローラー、段階的 PPO、ブレンド PPO を使用し、0、50、100、150 g の負荷で行った12回の実行結果を確認できます。同じ負荷で `staged_ppo` と `blended_ppo` を比較すると、ブレンドの効果を切り分けられます。上の表は別のローカル実行の結果です。

## PPO ポリシーの学習と評価 {#rs-training}

ローカルでの学習と評価には Python 3.12 環境を使用します。これらのコマンドはモーターに接続しません。実行ごとに新しい出力ディレクトリを選択してください。付属の重みでベースラインを確立し、同じタスクと許容誤差で新しいポリシーをテストします。

| タスク | 再開用チェックポイント | コントローラーの重み |
| --- | --- | --- |
| 6D 姿勢（例10） | `models/rs/b601_rs_pose_ppo.pth` | `models/rs/b601_rs_pose.pt` |
| XYZ 位置 | `models/rs/b601_rs_ppo.zip` | `models/rs/b601_rs.pt` |

### 6D 姿勢ポリシー

RS チェックポイントから学習を再開し、20回更新します。`Before PPO` と `After PPO` の成功タスク数、平均位置誤差、平均姿勢誤差を比較してください。

```bash
.venv/bin/python -m rebot_policyik.train_pose --arm rs \
  --resume models/rs/b601_rs_pose_ppo.pth --updates 20 --out runs/pose-rs-next
```

出力ディレクトリには、追加学習用の `pose_ppo.pth`、エクスポートされた TorchScript モデル `b601_rs_pose.pt`、および学習前後の評価指標を含む `metrics.json` が保存されます。

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-six.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-six.gif" alt="Local evaluation of 1,024 RS pose tasks with white dots meeting both the 1 mm and 1° tolerances" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

各点は1つのタスクを表します。横軸は位置誤差、縦軸は姿勢誤差を示します。白い点は 1 mm と 1° の両方の許容誤差を満たしています。付属の重みでは、ステップ48で **1,024件中977件**のタスクが合格しました。この[ローカル 6D 評価](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/development-notes.en.md#6d-pose-refinement)では完全な接触ダイナミクスを考慮していないため、実機の成功率を予測することはできません。

### 4つの並列環境で XYZ ポリシーの学習を再開する

```bash
.venv/bin/python -m rebot_policyik.train --config rebotarm_rs.yaml \
  --resume models/rs/b601_rs_ppo.zip --parallel --envs 4 --render \
  --steps 16384 --out runs/rs-next
```

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-train.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-train.gif" alt="Four parallel RS simulations with independent targets and TCP position errors" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

各パネルはサンプリング環境を表し、それぞれの目標が赤色で示されています。`--render` オプションを指定すると、4つすべてが1つのウィンドウに表示されます。ヘッドレスマシンでは省略してください。最初から学習するには、`--resume` とそのチェックポイントパスを省略します。学習が終了したら、`runs/rs-next/policy.zip` を確認してください。

### 新しいポリシーを評価し、1つのエピソードを再生する

まず、新しく生成された `policy.zip` を評価します。許容誤差 `0.001` m は 1 mm に相当します。エピソードごとの終盤の誤差と衝突を確認するには、`--details` を追加します。

```bash
.venv/bin/python -m rebot_policyik.evaluate runs/rs-next/policy.zip \
  --config rebotarm_rs.yaml --episodes 32 --tolerance 0.001
```

学習後のこのローカル実行では、**32/32** エピソードが合格し、衝突は **0** 件でした。ご自身の実行では、ターミナルで `Success`、`Collisions`、`Mean tail error` を確認してください。

付属の XYZ チェックポイントに戻し、シード `10005` を使用して README の4秒間のシミュレーションを再生します。

```bash
.venv/bin/python -m rebot_policyik.evaluate models/rs/b601_rs_ppo.zip \
  --config rebotarm_rs.yaml --episodes 1 --seed 10005 --details --render
```

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-eval.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-eval.gif" alt="RS episode with seed 10005 and a logarithmic plot of TCP position error" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

白い軌跡は TCP の経路を示します。赤い曲線は位置誤差を対数スケールで示します。0.001 mm 未満の値は、グラフの下限である最下線上に表示されます。

</TabItem>
<TabItem value="hardware" label="ハードウェア">

ハードウェア SDK をインストールし、アーム用の URDF に置き換えたら、[例13でトルクリップルをキャリブレーション](#rs-リップル)し、続いて[例14で MIT ゲインを調整](#rs-自動調整)します。キャリブレーションと調整が完了したら、[例9](#rs-重力)を実行し、続いて例10～12を実行します。

:::danger モーターを有効にする前に作業領域を片付ける

[B601-RS クイックスタート](/ja/rebot_b601_rs_getting_started/)に従ってアームを組み立てて配線し、モーターパラメーターを書き込んでゼロ点を設定します。ベースを固定し、動作経路と復帰経路を片付け、コンピューターとケーブルをアームの可動範囲外に置き、非常電源遮断装置に手が届くようにしてください。モデルは人やモデル化されていない障害物を検出できません。

アニメーションは動作をシミュレーションしたものです。キャリブレーションと動作コマンドは実際のアームを駆動します。別の例に切り替える前に、現在のプログラムを終了し、モーターが無効になっていることを確認してください。

:::

## ハードウェア環境をセットアップする

SocketCAN、Git、`venv` を備えた Python 3.10 が利用できる Linux x86-64 ホストを使用します。すでにリポジトリがある場合は、そのルートディレクトリを開き、仮想環境のコマンドから始めてください。以降のコマンドはすべてそこで実行します。

```bash
git clone https://github.com/LAN-GER/Rebot-PolicyIK.git
cd Rebot-PolicyIK
python3.10 -m venv .venv-hardware
.venv-hardware/bin/python -m pip install -e ./rebot_policyik_sdk
```

SDK を `pip` でインストールすると、Pinocchio（[`pin` パッケージ](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/rebot_policyik_sdk/pyproject.toml)）もインストールされます。SDK はアーム用に同定された URDF を読み込み、Pinocchio を使用して動作中の重力補償と逆動力学フィードフォワード（RNEA）を計算します。同定ツールは URDF の生成時にのみ必要です。

## 動力学制御用の URDF に置き換える

[reBot-RS パラメーター同定と動力学制御](/ja/rebot_arm_b601_rs_parameter_identification/)を使用して、アーム用の URDF をエクスポートします。コントローラーを停止し、ファイルマネージャーとテキストエディターを使用します。

<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>エクスポートした URDF を探す</h4>
<p className="rebot-step-label">ステップ1</p>

`Parameter-Identification` → `Dynamic-Parameter-Identification` → `reBot-B601-RS_fixend` → `urdf` を開き、`ReBot_Arm_RS_identified.urdf` を探します。

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4>古いファイルを置き換える</h4>
<p className="rebot-step-label">ステップ2</p>

`Rebot-PolicyIK/config/rs_calibration/` を開きます。古い `.urdf` をバックアップとしてデスクトップに移動し、新しいファイルをコピーします。このフォルダーには **URDF を1つだけ**残してください。

```text
config/
├── rebotarm.yaml
├── rebotarm_rs.yaml
└── rs_calibration/
    ├── README.md
    └── ReBot_Arm_RS_identified.urdf
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4>RS モデルを選択する</h4>
<p className="rebot-step-label">ステップ3</p>

`config/rebotarm.yaml` を開き、該当行が `hardware_yaml: rebotarm_rs.yaml` になっていることを確認します。変更した場合は **Ctrl + S** を押します。

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">
<h4>キャリブレーションフォルダーと CAN インターフェースを設定する</h4>
<p className="rebot-step-label">ステップ4</p>

`config/rebotarm_rs.yaml` を開きます。次の2つの設定を探し、他の項目は変更しないでください。

- `calibration_dir: rs_calibration` — フォルダー名のみを使用します。`urdf` の設定は変更しないでください。
- `channel: can0` — 使用する CAN インターフェースに合わせます。例えば、`can1` の場合は `channel: can1` を使用します。

**Ctrl + S** を押して変更を保存します。[例 13](#rs-リップル)に進む前に、CAN のビットレートが 1 Mbit/s であることを確認してください。

</div>
</section>
</div>

## 例 13 · トルクリップルのキャリブレーション {#rs-ripple}

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-ripple.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-ripple.gif" alt="MuJoCo simulation of example 13 with J1 sweeping between −30° and +30°. White and red traces show torque residuals in each direction." width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

この加速表示された MuJoCo シミュレーションは、J1 が両方向に 1 回ずつ動く様子を示しています。グラフは、重力分を差し引いたトルクを関節角度に対してプロットしたものです。白は往路、赤は復路を示します。キャリブレーション処理では、両方向のデータを使用して周期的なリップルをフィッティングします。

例 13 では、各関節を両方向にゆっくり動かし、複数の高調波をフィッティングして、`<torque_ripple>` 係数を現在の同定済み URDF に書き込みます。開始前に、基準姿勢と各関節の全可動範囲に障害物がないことを確認してください。

```bash
.venv-hardware/bin/python examples/13_ripple_calibrate.py --config rebotarm_rs.yaml --joints 1 2 3 4 5 6
```

動作中、`RipplePhaseGuard` が補償の位相を監視します。アームを交換した場合は再キャリブレーションしてください。

## 例 14 · MIT ゲインの自動調整 {#rs-autotune}

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-autotune.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-autotune.gif" alt="MuJoCo simulation of example 14 with J2 repeating the same motion under two MIT gain settings. White and red traces compare joint tracking errors." width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

この MuJoCo シミュレーションは、調整中の比較の一例を示しています。J2 は 45° を中心に ±12° の往復動作を繰り返します。白と赤の曲線は、それぞれゲイン設定 A と B の追従誤差を示します。グラフ下の値は、各実行の二乗平均平方根（RMS）誤差を示します。表示されているゲインはシミュレーション専用です。調整スクリプトは、使用するアームからのフィードバックに基づいて実機用のゲインを選択します。

:::warning 自動調整ではアームが動き、設定が更新されます

作業領域から障害物を取り除き、電源遮断装置に手が届くようにしてください。プログラムは同定済み URDF から初期ゲインを推定し、閉ループ制御でアームを動かして各関節の `kp`、`kd`、`friction_scale` を調整します。

:::

```bash
.venv-hardware/bin/python examples/14_mit_autotune.py --config rebotarm_rs.yaml
```

調整後、プログラムは元の YAML をバックアップし、結果を保存します。ターミナルには設定ファイルとその `.bak` バックアップのパスが表示されます。新しいパラメーターを読み込むには、コントローラーを再起動してください。

## 例 9 · 重力補償による手動ガイド {#rs-gravity}

[例 9](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/examples/9_gravity_compensation.py) は、独立した MIT セッションを開始します。6 軸すべてのエンコーダー角度 `q` を読み取り、同定済みモデルから重力フィードフォワードトルク `g(q)` を計算します。フィードバックと重力の更新は 100 Hz で実行されます。RS はデフォルトで 250 Hz で MIT コマンドを送信します。

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-gravity.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-gravity.gif" alt="Six gravity feedforward torques from example 9 evaluated along a simulated joint sequence" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

このアニメーションは、シミュレーションされた関節の動きを使ってガイド動作を示しています。各赤いバーは、その姿勢に対して SDK が計算した重力トルクの符号と大きさを示します。このアニメーションは、操作者が加えた力を測定するものではありません。

:::warning 開始前に無負荷のアームを支えてください

補償精度はモデルと実際の負荷に依存します。起動中およびガイド中はアームを支え、挟まれるおそれのある箇所に近づかないでください。例 9 では、測定された姿勢からホーム位置まで、速度を 45°/s に制限して 5 次曲線に沿って直接戻ります。経路全体を確認し、復帰動作を監視してください。

:::

```bash
.venv-hardware/bin/python examples/9_gravity_compensation.py --config rebotarm_rs.yaml
```

現在の姿勢で制御を引き継いだ後、コントローラーはデフォルトで 0.5 秒かけて保持ゲインから `gravity_compensation` の柔軟なゲインに移行します。その後、関節の目標値は測定角度に追従します。

| コマンド | 動作 |
| --- | --- |
| `tau` | J1～J6 の重力フィードフォワードトルクを N·m 単位で表示します。 |
| `hold` | 各関節の MIT 保持ゲインを復元し、現在位置を保持します。 |
| `guide` | 柔軟な手動ガイドを再開します。 |
| `q` | アームが停止し、復帰経路に障害物がないことを確認してからホーム復帰を開始します。 |

フィードバックが有効で保持が安全な場合、コントローラーは現在の姿勢を保持して異常を報告します。問題を解決した後、`guide` でガイドを再開するか、`q` でホーム復帰を再試行してください。フィードバックの更新停止が続く場合、ドライブに異常がある場合、または安全に保持できない場合は、無効化要求が発生することがあります。アームが落下するおそれがあります。

## 例 10 · 姿勢制御と直線移動 {#rs-first-move}

ツール中心点（TCP）には `gripper_end` 座標系を使用します。XYZ 座標は**メートル**単位で入力します。アニメーションでは変位を**ミリメートル**単位で表示します。

<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>姿勢制御を開始する</h4>
<p className="rebot-step-label">ステップ 1</p>

例 10 を開始する前に、作業領域とホーム復帰経路から障害物を取り除いてください。このコマンドは移動中の各関節の速度を 15°/s に制限します。ホーム復帰には別途 45°/s の制限が適用されます。

```bash
.venv-hardware/bin/python examples/10_policyIK_pose.py \
  --config rebotarm_rs.yaml --max-joint-speed-deg-s 15 --details
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4>Z 軸に沿って 5 mm 上昇し、ホーム位置に戻る</h4>
<p className="rebot-step-label">ステップ 2</p>

`end_state` を入力して現在の姿勢を読み取ります。上方に十分な空間があり、目標位置に到達できることを確認したら、X と Y は変更せず、測定された Z に `0.005` を加えます。例えば、最初の 3 つの測定値が `0.300 0.300 0.300` の場合は、`lin 0.300 0.300 0.305` と入力します。目標値は実際の測定値から計算してください。

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-lin.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-lin.gif" alt="Slow-motion MuJoCo replay of a linear lift in hardware example 10, with a white trace of the simulated vertical TCP displacement" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

MuJoCo アニメーションは `lin` による移動を示しています。赤い線は指示された 5 mm の上昇を示し、白い軌跡は TCP の垂直方向の変位を示します。

コントローラーが `已到位，保持位置 / Holding` と表示して到達を確認したら、再度 `end_state` を入力して Z の変化とグリッパーの向きを確認します。復帰経路から障害物を取り除き、`q` を入力して `Homed and disabled` が表示されるまで待ちます。

</div>
</section>
</div>

### 姿勢、直線移動、終了のコマンド

| コンソール入力 | 動作または結果 |
| --- | --- |
| `state` | J1～J6 の関節角度をラジアン単位で読み取ります。 |
| `end_state` | XYZ をメートル単位で、ロール、ピッチ、ヨーをラジアン単位で読み取ります。 |
| `x y z` | 現在の向きを維持したまま、ベース座標系の絶対座標に移動します。 |
| `x y z roll pitch yaw` | 位置と向きの両方を指定します。 |
| `lin x y z` | 衝突チェック済みの直交座標系の直線に沿って移動します。3 つの姿勢角を追加できます。 |
| `q` | ホーム位置への復帰を計画し、停止後にモーターを無効化します。このコマンドは動作を開始します。 |

:::warning ホーム復帰が妨げられた場合

コンソールに `Holding torque` と表示されている場合、モーターはまだトルクを加えています。人を近づけず、経路に障害物がなくなってから `q` で再試行してください。落下を防ぐため、`disable` はアームが確実に支えられ、復旧プロンプトでこの選択肢が明示的に提示された場合にのみ使用してください。

:::

RS のホーム目標は 6 軸すべてで 0° であり、停止時の許容誤差は各関節 ±2° です。目標が拒否された場合やタイムアウトした場合は、理由を読み、コントローラーが保持状態にあることを確認してから、到達可能な目標を入力してください。

### 速度制限、微調整、診断

例 10 では、デフォルトで各目標に 60 秒が割り当てられます。各関節の速度制限は、経路上では 40°/s、微調整中は 5°/s、ホーム復帰時は 45°/s です。目標から 6 mm 以内では、コントローラーは速度と持続的な追従誤差に基づき、6D PPO 補正を減速に組み込むかどうかを判断します。アームが目標に直接到達した場合、微調整は省略されます。

| 起動オプション | 効果 |
| --- | --- |
| デフォルト | アームが保持状態にあることを報告します。測定された姿勢を確認するには `end_state` を入力します。 |
| `--max-joint-speed-deg-s` | 経路上の制限を `0 < v ≤ 90` の範囲で度毎秒単位で設定します。微調整には、その制限値と 5°/s のうち低い方が使用されます。 |
| `--timeout` | 各目標のタイムアウトを秒単位で設定します。 |
| `--details` | 経過時間、両方の誤差、PPO 評価、組み込まれた更新を 1 行に表示します。 |
| `--verbose` | プロファイル、各関節の追従誤差、制御引き継ぎ時の速度とトルクの変化を確認します。 |
| `--no-pose-blend` | 6D PPO ポリシーを維持しながら、経路の終点まで微調整を延期します。 |

[プロジェクトのハードウェアログ](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/development-notes.en.md)では、例 10 で初期姿勢を維持したまま `0.3 0.4 0.4` m に移動しました。以下の `--details` 出力は、48 回のポリシー評価のうち 11 回が減速中の補正に寄与したことを示しています。位置誤差は、エンコーダーの読み取り値を用いた順運動学から算出されています。

```text
已到位，保持位置 / Holding · 6.81 s · 误差 0.30 mm / 0.02° · PPO 48（融合 11）
```

<details>
<summary>グリッパーの姿勢を自由にした移動（オプション）</summary>

タスクで TCP の位置のみを制約する場合は、例 10 を終了し、原点復帰とモーターの無効化を待ってから、[位置のみを指定する例](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/examples/policyik_xyz.py)を開始します。この例では実機のアームが有効になります。ベース座標系の XYZ 目標を一度に 1 つ入力し、`q` で原点に戻って終了します。

```bash
.venv-hardware/bin/python examples/policyik_xyz.py --config rebotarm_rs.yaml --details
```

</details>

## 例 11 · X 軸と Z 軸に沿ったスイープ {#rs-sweep}

コントローラーはまずグリッパーを中心に移動し、関節の位置、速度、加速度が連続する C2 スプラインに沿って動作します。MuJoCo のアニメーションは、参照経路を速度を上げて表示しています。

:::warning 軌道全体が自動的に実行されます

例 11 と 12 ではモーターが有効になります。スイープと復帰の経路全体に人や障害物が入らないようにしてください。中心、振幅、軸、速度を変更するたびに、周囲の空間を再確認してください。

:::

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-sweep.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-sweep.gif" alt="Example 11 reference path with one X sweep and one Z sweep around the RS center point" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

赤いリングは `0.3 0 0.5` m の中心を示しています。X 軸は 300 mm を中心に両側へ約 100 mm スイープし、続いて Z 軸が 500 mm の上下に移動します。

このコマンドは X 軸と Z 軸に沿ってそれぞれ 1 回スイープします。`--log-csv` オプションは、関節の参照データと測定データを 100 Hz で記録します。`--axes` には、ほかに `y`、`roll`、`pitch`、`yaw` を指定できます。

```bash
.venv-hardware/bin/python examples/11_tcp_6axis_sweep.py --config rebotarm_rs.yaml \
  --max-joint-speed-deg-s 15 --axes x z --repeats-per-axis 1 \
  --log-csv runs/rs-sweep.csv
```

スイープ後、アームは自動的に原点に戻ります。次の例を開始する前に、原点復帰が完了するまで待ち、モーターが無効になっていることを確認してください。

## 例 12 · 固定された TCP を中心に姿勢を変更する {#rs-pivot}

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-pivot.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-pivot.gif" alt="Example 12 cone, pitch, yaw and roll splines rotating the gripper around a fixed TCP" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

デフォルトの `pivot` モードでは、TCP を `0.3 0 0.3` m に維持しながら、手首が円錐、ピッチ、ヨー、ロールの軌道をたどります。赤いリング内の白い点と XYZ の表示値に注目してください。ツール先端が固定されていても、手首と肘の周囲には空間が必要です。

軌道全体が自動的に実行されます。開始前に、手首と肘のスイープ範囲および原点復帰経路を空けてください。デフォルトの経路速度制限は 45°/s です。変更するには `--max-joint-speed-deg-s` を使用します。

```bash
.venv-hardware/bin/python examples/12_tcp_point_orbit.py --config rebotarm_rs.yaml
```

`--mode circle` では、TCP が YZ 平面と XY 平面で円を描きます。`--mode both` オプションは、ピボットと円のシーケンスを順に実行します。終了すると、アームは自動的に原点に戻ります。作業領域を離れる前にモーターの状態を確認してください。

## RS の MIT 制御と低速動作

RS は 1 Mbit/s の CAN バス上で固定の **250 Hz** 周期で MIT コマンドを送信し、経路のフィードバックを **100 Hz** で処理します。フィードバックが最新の場合、コントローラーは次のフィードバック更新を処理する前にコマンドを送信します。`full_dynamic_ripple` モードでは、コントローラーは Pinocchio が計算した剛体トルクに摩擦補償を加え、トルクリップル補償を測定されたローター角度に同期させます。

| `config/rebotarm_rs.yaml` のフィールド | 用途 |
| --- | --- |
| `joints[].kp`, `joints[].kd` | 保持と追従のための関節ごとの位置ゲインと減衰ゲイン。 |
| `friction_scale` | 低速移動時と反転時の摩擦フィードフォワードを調整します。 |
| `ki_scale` | 外側ループの積分補正を調整します。 |
| `ripple_scale` | キャリブレーション済みのトルクリップル補償を調整します。 |
| `gravity_compensation` | 例 9 のコンプライアンスゲイン、遷移時間、トルクのスケーリングを設定します。 |

これらの設定の根拠となる測定値については、[ハードウェア最適化ノート](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/development-notes.en.md#technical-roadmap-and-hardware-optimization)を参照してください。

</TabItem>
</PolicyIKTabs>
</div>

<details>
<summary>プロジェクト構成とリソース</summary>

このガイドは、トレーニングとシミュレーションの **0.1.0** およびハードウェア SDK の **0.6.0** に対応する [Rebot-PolicyIK README](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/README.en.md) の RS セクションに沿っています。RS のツール座標系は `gripper_end` です。6D ポリシーは位置と姿勢の両方を補正します。XYZ ポリシーは位置のみを追従します。それぞれに専用の重みがあります。

| パス | RS コンポーネント |
| --- | --- |
| [config/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/config) | モデルセレクター `rebotarm.yaml`、`rebotarm_rs.yaml` の RS 設定、`rs_calibration/` の同定済み URDF。 |
| [examples/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/examples) | 例 9～14 と、`policyik_xyz.py` の姿勢を自由にした XYZ 制御。 |
| [rebot_policyik_sdk/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/rebot_policyik_sdk) | `controller.py` の MIT スケジューリング、`motion.py` と `motion_planner.py` の計画、`policy.py` と `pose_io.py` のポリシー推論。[`dynamics.py`](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/rebot_policyik_sdk/dynamics.py) は重力補償と RNEA フィードフォワードに Pinocchio を使用します。 |
| [rs_bus.py](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/rebot_policyik_sdk/rs_bus.py) と [rs_tracking.py](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/rebot_policyik_sdk/rs_tracking.py) | SocketCAN フィードバックのチェック、摩擦とリップルの補償、位相保護。`mit_autotune.py` は 2 段階のチューニングを実装します。 |
| [rebot_policyik/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/rebot_policyik) | `sim_xyz.py`、`sim_pose.py`、`compare.py`、`live_compare.py`、およびトレーニングと評価のスクリプト。 |
| [models/rs/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/models/rs) | RS の URDF、MuJoCo メッシュ、衝突ジオメトリ、事前学習済みの重み。 |
| [docs/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/docs) | 開発ノート、`pose-comparison.csv` の姿勢ベンチマーク、[Pinocchio への切り替え前後のシミュレーション結果](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/pinocchio-comparison.csv)、README のアニメーション。 |
| [tests/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/tests) と [tools/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/tools) | 回帰テストと RS 衝突モデルビルダー `build_sdk_collision.py`。 |

[開発ノートと結果](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/development-notes.en.md) · [モデルのソースとライセンス](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/models/THIRD_PARTY_MODELS.md) · [Seeed の重力補償リファレンス](https://github.com/Seeed-Projects/reBotArm_control_py/blob/131dcf2c252802be54903e3f14c3222e16ce4125/reBotArm_control_py/controllers/gravity_compensation.py)

</details>
