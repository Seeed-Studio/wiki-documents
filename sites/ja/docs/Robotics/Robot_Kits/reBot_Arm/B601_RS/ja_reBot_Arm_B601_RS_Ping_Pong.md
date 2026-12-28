---
title: reBot-RS 卓球
sidebar_label: reBot-RS 卓球
description: MuJoCo シミュレーション、オプションの Isaac Lab トレーニング、実機を使用して、reBot Arm B601-RS でボールのバランス保持、バウンド、ロブの返球を実行します。
slug: /rebot_arm_b601_rs_ping_pong
image: https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/banner.png
keywords:
  - reBot Arm B601-RS
  - 卓球
  - RealSense D435i
  - MuJoCo
  - Isaac Lab
  - PPO
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import '/src/css/rebot-wiki-style.css';

<div className="text--center">
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/banner.png" width={800} alt="reBot Arm B601-RS ping-pong project" />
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

MuJoCo と reBot Arm B601-RS で、ボールのバランス保持、バウンド、ロブの返球を実行します。実機には、3D プリントしたパドルと Intel RealSense D435i を使用します。

:::tip コーディングエージェントガイド

プロジェクトをローカルにクローンし、Codex、Claude Code、Cursor などのコーディングエージェントでフォルダーを開いて、[`AGENTS.md`](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/AGENTS.md) に従ってプロジェクトを再現するよう依頼します。

```bash
git clone https://github.com/Yakamoz-27/rebot-b601-pingpong.git
```

:::

<GitHubStarButton owner="Yakamoz-27" repo="rebot-b601-pingpong" fallbackCount={14} />

## デモ

### ブラウザーシミュレーション

パドルの上にある円をクリックすると、ボールが落下します。もう一度クリックするとボールを置き直せます。また、画面をドラッグすると視点を回転できます。

<div className="video-container" style={{height: 'clamp(380px, 64vh, 580px)', paddingBottom: 0}}>
  <iframe
    src="https://welt-liu.github.io/rebot-b601-pingpong/?lang=en"
    title="Interactive reBot-RS ball-bouncing simulation"
    loading="lazy"
    allowFullScreen
  />
</div>

<div className="text--center margin-bottom--md">
  <a className="rebot-simulation-launch" href="https://welt-liu.github.io/rebot-b601-pingpong/?lang=en" target="_blank" rel="noopener noreferrer">シミュレーションを新しいタブで開く <span aria-hidden="true">↗</span></a>
</div>

<Tabs defaultValue="balance">

<TabItem value="balance" label="ボールのバランス保持">

<p className="text--center">
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/balance_real.png" width={760} loading="lazy" alt="Real-robot ball-balancing logs showing ball displacement and paddle tilt over time" />
</p>

ボールをパドル上の任意の位置に置くか、パドルの 10～30 cm 上から落とします。アームがパドルを傾け、ボールを転がして中央に戻します。[ボールのバランス保持ガイド](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/demo1_ball_balance.md)

</TabItem>

<TabItem value="bounce" label="ボールのバウンド">

<p className="text--center">
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/demo_bounce_mujoco.gif" width={760} loading="lazy" alt="The robot repeatedly bounces a ping-pong ball in MuJoCo" />
</p>

アームがボールをパドルの約 20 cm 上まで弾ませます。ボールをパドルに置くか、パドルの 10～45 cm 上から落として開始します。[ボールのバウンドと再トレーニングのガイド](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/demo2_ball_bounce.md)

</TabItem>

<TabItem value="rally" label="ロブの返球（開発中）">

<p className="text--center">
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/demo_return_mujoco.gif" width={760} loading="lazy" alt="The robot returns a lob in MuJoCo at half speed" />
</p>

アームの正面 1.0～1.4 m の位置からボールを山なりに投げます。アームが上向きにスイングして返球します。使用環境に合わせてカメラをキャリブレーションし、返球ポリシーをトレーニングしてください。[ロブの返球ガイド](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/demo3_table_tennis.md)

</TabItem>

</Tabs>

## 前提条件

| 用途 | 要件 |
| --- | --- |
| MuJoCo シミュレーション | Linux と Python 3.10 または 3.11。専用 GPU は必須ではありません。 |
| Isaac Lab トレーニング | NVIDIA RTX GPU、Isaac Sim 6.2、Isaac Lab 3.0 |
| 実機へのデプロイ | MuJoCo の Python 環境、reBot Arm B601-RS、USB-CAN アダプター、プリントしたパドル、D435i |

| 機材 | 仕様 | 用途 | 備考 |
| --- | --- | --- | --- |
| ロボットアーム | reBot Arm B601-RS | 標準のグリッパーの指先を取り外し、卓球用パドルを取り付けます。 | |
| メインカメラ | Intel RealSense D435i、90 fps グローバルシャッター方式ステレオ赤外線カメラ | ボールを追跡します。キャリブレーションにはカラー画像を使用します。 | |
| 上方カメラ | USB カメラ。参考構成では 5 MP、30 fps のカメラを使用します。 | キャリブレーションとボール追跡の設定時にパドルを撮影します。 | 代替構成<br />[720p USB カメラ](https://www.seeedstudio.com/Camera-Module-OV9732-1MP-100-USB2-0-USB2-0-L38-W38-H16-05mm-p-6982.html) + [第三者視点カメラマウント](https://www.seeedstudio.com/Robot-Arm-Camera-Mount-for-LeRobot-SO-10-reBot-B601-p-7003.html)<span style={{display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem'}}><img src="https://media-cdn.seeedstudio.com/cdn-cgi/image/format%3Dauto%2Cwidth%3D828%2Cquality%3D75/media/catalog/product/1/0/100079619-gallery_img_1_1.png" width={96} height={72} loading="lazy" alt="Seeed Studio 720p USB camera" /><img src="https://media-cdn.seeedstudio.com/cdn-cgi/image/format%3Dauto%2Cwidth%3D828%2Cquality%3D75/media/catalog/product/t/h/third_person_camera_mount.png" width={96} height={72} loading="lazy" alt="Seeed Studio third-person camera mount" /></span> |
| 手首カメラ（オプション） | 720p、30 fps の USB カメラ | ボールのバランス保持用にパドルの横に取り付けます。 | |
| 卓球ボール | オレンジ色 | デモとカメラの外部パラメーターのキャリブレーションに使用します。 | |
| 照明 | 白色 LED 照明と、赤外線照明用のハロゲンランプまたは自然光 | ランプがカメラの視野に入らないようにします。 | |
| キャリブレーションボード（必要に応じて） | [A4 ChArUco ボード](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/calibration/charuco_A4.pdf) | 上方カメラの内部パラメーターをキャリブレーションするため、用紙に倍率 100% で印刷します。 | |

### プリント用ファイル

直径 150 mm の一体型パドルを、面を下にして白色 PLA でプリントします。2 つのグリッパー TCP ベースの間に取り付けます。[プリント設定と組み立て手順](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/README.md)

<figure className="text--center">
  <a href="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/hardware/out/paddle_preview.png">
    <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/hardware/out/paddle_preview.png" width={800} loading="lazy" alt="Paddle assembly and cross-sections showing the two stock TCP bases and four sets of fasteners" />
  </a>
  <figcaption>灰色は標準の TCP ベースを示します。赤色は締結部品を示します。</figcaption>
</figure>

<Tabs defaultValue="balance">

<TabItem value="balance" label="ボールのバランス保持">

| プレビュー | プリント用ファイル | 用途 |
| --- | --- | --- |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/paddle_tcp.png" width={168} loading="lazy" alt="One-piece paddle with ribs and mounting block" /> | [パドル STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_tcp.stl) · [Bambu Lab A1 3MF](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_tcp_A1_PLA.3mf) | **必須。** パドルの面は白色にしてください。<br /><mark><strong>標準の組み立てには、M2.5 × 12 の六角穴付きボルト 4 本と、それに合うナットおよび平ワッシャーを使用します。</strong></mark><br />タッピングねじを使用する場合は、ねじに合わせて下穴を調整し、試しにプリントした部品で接合強度を確認してください。 |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/soft_gripper_base_DM.png" width={168} loading="lazy" alt="TCP base with triangular reinforcement" /> | [TCP ベース STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/soft_gripper_base_DM.stl) | **必須。** アーム 1 台につき 2 個プリントします。PETG を推奨します。 |

</TabItem>

<TabItem value="bounce" label="ボールのバウンド">

| プレビュー | プリント用ファイル | 用途 |
| --- | --- | --- |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/paddle_tcp.png" width={168} loading="lazy" alt="One-piece paddle with ribs and mounting block" /> | [パドル STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_tcp.stl) · [Bambu Lab A1 3MF](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_tcp_A1_PLA.3mf) | **必須。**<br /><mark><strong>標準の組み立てには、M2.5 × 12 の六角穴付きボルト 4 本と、それに合うナットおよび平ワッシャーを使用します。</strong></mark><br />タッピングねじを使用する場合は、ねじに合わせて下穴を調整し、試しにプリントした部品で接合強度を確認してください。 |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/soft_gripper_base_DM.png" width={168} loading="lazy" alt="TCP base with triangular reinforcement" /> | [TCP ベース STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/soft_gripper_base_DM.stl) | **必須。** アーム 1 台につき 2 個プリントします。PETG を推奨します。 |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/face_sheet_D149_T0.8.png" width={168} loading="lazy" alt="Black circular paddle face sheet, 149 mm in diameter" /> | [表面シート STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/face_sheet_D149_T0.8.stl) | **推奨。** ボールとのコントラストを高めるため、マットブラックの PLA で厚さ 0.8 mm にプリントします。 |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/ball_probe_tcp.png" width={168} loading="lazy" alt="Calibration probe with a ball cup" /> | [キャリブレーションプローブ STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/ball_probe_tcp.stl) | **オプション。** キャリブレーション用ボールを保持します。ボールをパドルの中央にテープで固定することもできます。 |

</TabItem>

<TabItem value="rally" label="ロブの返球（開発中）">

| プレビュー | 印刷ファイル | 用途 |
| --- | --- | --- |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/paddle_tcp.png" width={168} loading="lazy" alt="One-piece paddle with ribs and mounting block" /> | [パドル STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_tcp.stl) · [Bambu Lab A1 3MF](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_tcp_A1_PLA.3mf) | **必須。**<br /><mark><strong>標準的な組み立てには、M2.5 × 12 の六角穴付きボルト4本と、それに合うナットおよび平ワッシャーを使用します。</strong></mark><br />タッピングねじを使用する場合は、ねじに合わせて下穴を調整し、試し刷りで接合部の強度を確認してください。 |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/soft_gripper_base_DM.png" width={168} loading="lazy" alt="TCP base with triangular reinforcement" /> | [TCP ベース STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/soft_gripper_base_DM.stl) | **必須。** アーム1台につき2個印刷します。PETG を推奨します。 |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/face_sheet_D149_T0.8.png" width={168} loading="lazy" alt="Black circular paddle face sheet, 149 mm in diameter" /> | [フェイスシート STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/face_sheet_D149_T0.8.stl) | **推奨。** ボールとのコントラストを高めるため、マットブラックの PLA で厚さ 0.8 mm に印刷します。 |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/ball_probe_tcp.png" width={168} loading="lazy" alt="Calibration probe with a ball cup" /> | [キャリブレーションプローブ STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/ball_probe_tcp.stl) | **任意。** キャリブレーション用ボールを保持します。ボールをパドルの中央にテープで固定することもできます。 |

</TabItem>

</Tabs>

<details className="rebot-demo-details">
<summary>試し刷りと代替モデル</summary>

| プレビュー | 印刷ファイル | 用途 |
| --- | --- | --- |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/fit_sample.png" width={168} loading="lazy" alt="Sample of the paddle mounting block" /> | [はめ合い確認用サンプル STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/fit_sample.stl) | パドル全体を印刷する前に、パドルと2つの TCP ベースのはめ合いを確認します。 |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/paddle_fwd.png" width={168} loading="lazy" alt="Alternative paddle with a forward-facing playing surface" /> | [前向きパドル STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_fwd.stl) | フラットショット用の代替設計です。 |

</details>

## 1. MuJoCo でデモをテストする

:::tip 動作確認済みの依存関係のバージョン
最新の依存関係で動作しない場合は、履歴全体をクローンし、動作確認済みのコミットをチェックアウトしてください。`reBotArm_control_py` には `131dcf2`、`ReBot_Arm_DigitalTwin_RS` には `f1b95a6` を使用します。
:::

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h3>Python 環境をセットアップする</h3>

仮想環境には Python 3.10 または 3.11 を使用します。

```bash
git clone https://github.com/Yakamoz-27/rebot-b601-pingpong.git
cd rebot-b601-pingpong
mkdir -p external
git clone --depth 1 https://github.com/Seeed-Projects/reBotArm_control_py.git external/reBotArm_control_py
git clone --depth 1 https://github.com/Yang-Ci/ReBot_Arm_DigitalTwin_RS.git external/ReBot_Arm_DigitalTwin_RS
python3 -m venv .venv
source .venv/bin/activate
pip install numpy pyyaml mujoco opencv-python
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h3>デモを実行する</h3>

<Tabs defaultValue="balance">

<TabItem value="balance" label="ボールのバランス保持">

最初のコマンドはボールをランダムな位置に配置します。2つ目のコマンドはボールを 20 cm の高さから落下させます。ターミナルには、各エピソードでボールが安定したかどうかが表示されます。

```bash
python real/balance_ball.py --backend mujoco --yes --episodes 3
python real/balance_ball.py --backend mujoco --yes --episodes 3 --sim-drop-height 0.2
```

</TabItem>

<TabItem value="bounce" label="ボールのバウンド">

デフォルトでは、シミュレーションは5個のボールをそれぞれ最大30秒間実行します。ターミナルには各ボールの継続時間、打球回数、最高到達点が表示されます。

```bash
python real/deploy_bounce.py --backend mujoco --policy deploy/policies/bounce_v10_it7996.npz --yes
```

</TabItem>

<TabItem value="rally" label="ロブの返球（開発中）">

外部パラメータのサンプルは D435i の視野をシミュレートします。コピーコマンドは既存のキャリブレーションファイルを保持します。`skipped (path outside the hit zone)` は、予測軌道が打球ゾーンを外れることを意味します。

```bash
mkdir -p logs/calib
cp -n config/calib_example/cams_to_base.json logs/calib/
python real/deploy_return.py --backend mujoco --policy deploy/policies/return_lob_v4_explore_it4500.npz --yes
```

:::caution カメラキャリブレーションのサンプル
サンプルをコピーした場合は、実際のカメラをキャリブレーションする前に、コピーした `logs/calib/cams_to_base.json` を削除してください。実機のセットアップには実測した外部パラメータを使用します。
:::

シミュレーションを録画するには、`imageio` と `imageio-ffmpeg` をインストールし、`--video logs/return.mp4` を追加します。

</TabItem>

</Tabs>

任意のシミュレーションコマンドに `--viewer` を追加すると、MuJoCo が開きます。実行ログは `logs/` に保存されます。

  </div>
</section>

</div>

## 2. ロボットとカメラをセットアップする

:::warning 実機ロボットの安全対策
バウンドとロブの返球中、関節速度は 6 rad/s に達することがあります。動作の前には毎回、アームの可動範囲全体から障害物を取り除き、アームを固定し、グリッパーをロックして、物理的な非常停止装置に手が届くことを確認してください。すべての関節が折りたたんだゼロ姿勢から 0.15 rad 以内の状態で開始します。パドルを取り付けた状態では J7 をロックしたままにしてください。**Ctrl+C** を押せるフォアグラウンドのターミナルでアームを実行し、指示が表示されたら各動作を確認してください。関節制限、動作ゾーン、ウォッチドッグは有効にしたままにします。バウンドの実行時間は短くし、J3 の温度を監視してください。
:::

### 設置環境を整える

アームベースの中心を原点とします。前方はプレーヤーの方向です。高さはテーブル面から測定します。

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/scene-layout-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/scene-layout-en.png" width="100%" loading="lazy" alt="3D, top and right-side views. The D435i left infrared lens sits 530 mm forward, 770 mm right and 510 mm high. The reference overhead lens sits 540 mm forward, 40 mm right and 1280 mm high." />
</a>

**代替の俯瞰カメラ。** 基準のセットアップでは、5 MP レンズをテーブル面から **1280 mm** の高さに配置します。720p USB カメラには、[**592 mm** の高さにある上部取り付けプレート](https://files.seeedstudio.com/Bazaar/product_pdf/100006505.pdf#page=3)を使用します。レンズの高さはカメラの取り付け方によって異なります。

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/top-camera-height-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/top-camera-height-en.png" width="100%" loading="lazy" alt="Both setups share the same tabletop. The upper plate of the third-person camera mount is 688 mm below the reference lens." />
</a>

**592 mm のプレートはバウンドの高さの範囲内にあります。** カメラとスタンドをアーム、パドル、ボールの軌道から離してください。パドルとすべてのキャリブレーションポイントが見えるように、カメラを横から下向きに傾けます。カメラを変更した後は、内部パラメータと外部パラメータの両方を再キャリブレーションしてください。

<details>
<summary>基準座標、ロブの軌道、ステレオ深度</summary>

<p className="text--center">
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/scene_layout.png" width={800} loading="lazy" alt="Positions of the robot arm, D435i, overhead camera, and operator" />
</p>

| 対象 | ロボットベース座標系での位置（m） | 向き |
| --- | --- | --- |
| パドルの中心（バランス保持とバウンド） | (0.44, 0.00, 0.36) | 水平、面を上向き |
| パドルの中心（ロブ返球の待機姿勢） | (0.45, 0.10, 0.35) | 操作者側に約30°傾斜 |
| D435i 左赤外線カメラ | (0.53, −0.77, 0.51) | アームの右前方、横向き、+y 方向にほぼ水平、パドルから約 0.79 m |
| 基準の俯瞰レンズ | (0.54, −0.04, 1.28) | パドルを見下ろす向き |
| 代替の上部プレート | z = 0.592 | 全体をカバーできるよう水平位置を調整 |
| 操作者（ロブの返球） | x 1.0–1.4, y −0.3–0.4 | ロボットの前方 |

<p className="text--center">
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/stereo_principle.png" width={800} loading="lazy" alt="Stereo depth measurements have greater error along the viewing axis than in the image plane" />
</p>

</details>

バウンドでは、D435i をパドルから約 0.6～1.0 m 離し、ほぼ水平に見えるように配置します。パドルの下 5 cm から上 70 cm までの空間を視野に収め、障害物を置かないようにし、赤外線ストリームを 90 fps で実行して、キャリブレーションを確認します。ロブ返球の制御方策はカメラの配置により敏感です。[カメラのセットアップ、照明、背景](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/02_scene_and_cameras.md)

### 実機ロボットの依存関係をインストールし、CAN を起動する

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>パッケージをインストールする</h4>

```bash
source .venv/bin/activate
pip install matplotlib pillow imageio imageio-ffmpeg pyrealsense2 "motorbridge>=0.4.9"
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>CAN を有効にして確認する</h4>

起動時または USB-CAN の再接続時には、毎回 `can0` を起動します。デモを実行する前に、インターフェースを使用している他のプロセスを停止してください。

```bash
sudo ip link set can0 up type can bitrate 1000000 restart-ms 100
```

インターフェースが起動しており、ビットレートが 1,000,000 bit/s であることを確認します。

```bash
ip -details link show can0
```

  </div>
</section>

</div>

### カメラの視野を確認し、キャリブレーションしてパドルを水平にする

バランス保持の場合は、[環境を整えた](#環境を整える)後、手順 1 のみを実施します。バウンドとロブの打ち返しには、上方カメラと 4 つすべての手順が必要です。

**動作を承認する前に**、作業エリアを片付け、非常停止ボタンに手を添えてください。`[type yes]` プロンプトが表示されたら、自分で `yes` と入力して **Enter** を押します。

手順 2 と 3 では `5MP USB Camera` を探します。別のモデルを使用する場合は、`/sys/class/video4linux/*/name` でデバイス番号を確認し、以下の `N` を `/dev/videoN` の番号に置き換えてください。

```bash
export REBOT_TOP_CAMERA=N
```

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>カメラの視野を確認する</h4>

アームをゼロ位置に折りたたみ、パドルに何も載せていない状態から始めます。アーム用ターミナルで次を実行します。

```bash
python real/goto_pose.py --backend real
```

`yes` と入力すると、バウンド姿勢までゆっくり移動します。**まだ Enter を再度押さないでください。** アームが静止している間に、別のターミナルで次を実行します。

```bash
python tools/view_check.py
```

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/check-view-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/check-view-en.png" width="100%" loading="lazy" alt="The arm unfolds from zero and holds the empty paddle still. The D435i should see the full 50 cm column above the paddle." />
</a>

`logs/camera/view_check.png` を開きます。0～50 cm の範囲全体が見え、その背後に明るい点がないことを確認します。周囲を片付けてから、**アーム用ターミナルで Enter** を押し、アームをゼロ位置に折りたたみます。

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>カメラの外部パラメータをキャリブレーションする</h4>

アームを折りたたみ、モーターを停止した状態で、オレンジ色のボールをパドルの中央にテープで固定します。ハロゲンランプを消し、室内の白色照明を使用します。パドルに合ったコマンドを選択してください。

<Tabs defaultValue="no-face-sheet">

<TabItem value="no-face-sheet" label="表面シートなし">

```bash
python real/calibrate_cams.py
```

</TabItem>

<TabItem value="black-face-sheet" label="0.8 mm の黒い表面シート">

```bash
python real/calibrate_cams.py --face-layer-mm 0.8
```

</TabItem>

</Tabs>

1. ボールがしっかり固定されていることを確認します。`yes` と入力して、アームをバウンド姿勢に移動します。
2. **上段**の各画像でボールを 1 回ずつクリックします。両方に `ONE ball - ok` と表示されたら、**画像ウィンドウで Enter** を押します。アームは直ちに約 20 のキャリブレーション点を巡る動作を開始します。承認前に終了するには `q` を押します。

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/calibrate-ball-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/calibrate-ball-en.png" width="100%" loading="lazy" alt="Tape the ball in place before startup. Once the arm is in position, click the ball in the upper left D435i image and the upper right overhead image." />
</a>

2 台のカメラによる位置推定誤差の中央値が 5 mm 未満、最大値が 10 mm 未満の場合にのみ続行してください。[カメラのキャリブレーションガイド](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/03_calibration.md)

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h4>ボール追跡用のサンプルを記録する</h4>

キャリブレーション後、アームが折りたたまれ、モーターが停止するまで待ちます。ボールとテープを取り外します。照明やカメラの位置が変わった場合は、再度記録してください。

```bash
python real/goto_pose.py --backend real --record 25
```

`yes` と入力し、アームがパドルを水平にするまで待ちます。アーム用ターミナルに表示される 3 つの指示に従います。

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/record-ball-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/record-ball-en.png" width="100%" loading="lazy" alt="Leave the paddle empty for the first Enter press. Keep the ball still at the center for the next two presses. Wait two seconds after recording starts before lifting the ball." />
</a>

1. **最初のプロンプト。** パドルに何も載せず、両方のカメラの視野から離れて **Enter** を押します。
2. **2 回目と 3 回目のプロンプト。** ボールを中央に置き、手を離します。ボールが静止したら **Enter** を押します。そのままにして、次のプロンプトでもう一度 **Enter** を押します。
3. `【开始】`（開始）と表示されたら、**2 秒待ってから**ボールを持ち上げます。中央の約 30 cm 上から落とし、数回バウンドした後にキャッチします。25 秒間に少なくとも 5 回落とすことを目指します。

再試行のプロンプトで `y` と入力して **Enter** を押すと、再度記録できます。終了するには、ボールを取り除いて周囲を片付け、何も入力せずに **Enter** を押します。アームはゼロ位置に折りたたまれます。

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">

<h4>パドルの水平を微調整する</h4>

ベースの後ろに立ち、パドルに向かいます。前方はベースから離れる方向です。

```bash
python real/goto_pose.py --backend real --target bounce --level-check
```

1. `yes` と入力し、自動水平調整が終わるまで待ちます。**アーム用ターミナル**をクリックしてから、ボールを中央にそっと置きます。
2. ボールが転がる方向に対応する矢印キーを押します（1 回につき 1°）。0.2° ずつ調整するには、小文字の `w`（前）、`s`（後ろ）、`a`（左）、`d`（右）を使用します。**調整中は Enter を押さないでください。**

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/level-paddle-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/level-paddle-en.png" width="100%" loading="lazy" alt="Looking down from behind the base, press w for forward, s for back, a for left or d for right. Each key raises the edge the ball rolls toward." />
</a>

ボールが静止するようになったら、ボールを取り除いて周囲を片付けます。**q** または **Enter** を押して結果を保存します。アームは直ちに折りたたまれます。次のコマンドを実行する前に、停止するまで待ってください。

```bash
python tools/apply_level_check.py
```

変更前と変更後の J4 および J6 のオフセットを確認します。正しければ、`write it?` で `yes` と入力して保存します。

  </div>
</section>

</div>

## 3. 実機ロボットのデモを実行する

2 つのターミナルを使用します。アームコントローラーより先にカメラを起動します。カメラの起動後 3 秒間は、パドルに何も載せず、手を視野に入れないでください。シャドーモードでは、アームは準備姿勢までゆっくり移動し、その位置を保持します。

<Tabs defaultValue="balance">

<TabItem value="balance" label="ボールのバランス保持">

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h3>カメラを起動する</h3>

```bash
python tools/d435_ball_tracker.py --udp 127.0.0.1:9870
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h3>ボールのバランス保持を開始する</h3>

```bash
python real/balance_ball.py --backend real
```

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/balance-start-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/balance-start-en.png" width="100%" loading="lazy" alt="Keep the white paddle empty until you confirm start balancing. Then place the ball on it or drop it from 10–30 cm above the center." />
</a>

1. 白いパドルに何も載せず、キャッチ姿勢への移動を求められたら `yes` と入力します。`--ball-source wrist` を使用する場合も、D435i がパドルを検出するまで待ちます。
2. `calibration` では、パドルに何も載せずに `yes` と入力します。J4 と J6 がそれぞれ 3° 回転して戻り、その後アームがパドルを水平にします。
3. `start balancing?` で `yes` と入力してから、ボールをパドルに載せるか、中央の 10～30 cm 上から落とします。

[実機ロボットでのバランス保持手順](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/demo1_ball_balance.md)

  </div>
</section>

</div>

</TabItem>

<TabItem value="bounce" label="ボールのバウンド">

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h3>カメラを起動する</h3>

```bash
python tools/ball_stream.py --show
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h3>シャドーモードを実行する</h3>

```bash
python real/deploy_bounce.py --backend real --policy deploy/policies/bounce_v10_it7996.npz --no-wrist --mode shadow
```

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/bounce-start-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/bounce-start-en.png" width="100%" loading="lazy" alt="Bounce shadow mode. Keep the paddle empty for 3 seconds. At ball 1, release the ball 15–30 cm above the center." />
</a>

1. 安全を確認したら、`yes` と入力してバウンド姿勢に移動します。`EMPTY` では、3秒間、ラケットの上に何も置かず、手が視野に入らないようにします。
2. `SHADOW mode` では、アームが静止したままであることを確認し、`yes` と入力します。`ball 1` を待ってから、ラケットの中心の15～30 cm上からボールを落とします。報告された打球回数と最高到達高度を、実際に見た結果と比較します。

確認に合格したら、`--mode shadow` を削除します。初めて実機で実行する場合は、`--max-s 60 --episodes 3` を使用します。[実機でのバウンドとログ](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/demo2_ball_bounce.md)

  </div>
</section>

</div>

</TabItem>

<TabItem value="rally" label="ロブの返球（開発中）">

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h3>シミュレーションとファントム実行を検証する</h3>

測定したカメラの外部パラメータを使用して MuJoCo を再実行し、プロジェクトガイドに従って仮想ボールをテストします。`--phantom` の実行中はアームが動きます。各段階の後にログを確認してください。`WARNING` が報告された場合は、テストを中止して関節のログを確認します。[ロブ返球の検証段階](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/demo3_table_tennis.md)

```bash
python tools/check_return_log.py
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h3>カメラを起動する</h3>

```bash
python tools/ball_stream.py --show --volume return
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h3>シャドーモードを実行する</h3>

```bash
python real/deploy_return.py --backend real --policy deploy/policies/return_lob_v4_explore_it4500.npz --mode shadow
```

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/rally-shadow-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/rally-shadow-en.png" width="100%" loading="lazy" alt="Lob return shadow mode. The empty paddle tilts 30 degrees toward the player. At ball 1, lob the ball from 1.0–1.4 m in front of the base." />
</a>

1. 安全を確認したら、`yes` と入力して待機姿勢に移動します。`EMPTY` では、3秒間、ラケットの上に何も置かず、手が視野に入らないようにします。
2. `SHADOW` で `yes` と入力します。`ball 1` を待ってから、アームの前方1.0～1.4 mの位置からラケットに向けてボールを軽く山なりに投げます。アームは静止したままです。

シャドー実行後、ログを再度確認します。

  </div>
</section>

</div>

</TabItem>

</Tabs>

バウンドとロブ返球では、`ball_stream.py` の状態を確認します。ボールが視野内にある場合、ほとんどのフレームでボールがちょうど1個検出されるはずです。処理時間は11 ms未満、露光から送信までは約10～20 msが目安です。追跡中にボールを頻繁に見失う場合は、照明、ボールの記録、キャリブレーションを確認します。電源が切れた後、カメラを移動した後、またはラケットを交換した後は、関連するゼロオフセット、カメラの外部パラメータ、水平調整を確認します。[トラブルシューティング](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/troubleshooting.md)

## リソース

| リソース | 内容 |
| --- | --- |
| [プロジェクトの README](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/README.md) | プロジェクトの概要、リポジトリ構造、デプロイ |
| [ハードウェアと組み立て](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/01_hardware.md) | アーム、カメラ、CAN、ラケットの組み立て、グリッパーの固定、質量特性 |
| [ビジョンとフィルタリング](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/04_vision_and_ekf.md) | 赤外線ステレオ追跡、三角測量、遅延、フィルタリング |
| [学習済みポリシー](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/deploy/policies/README.md) | バウンドと返球のモデルおよびファイル形式 |
| [PPO ノート](https://github.com/Yakamoz-27/rebot-b601-pingpong/tree/main/docs/ppo_notes) | 方策勾配、アドバンテージ推定、PPO の導出（中国語） |
| [コーディングエージェント向け実機デプロイノート](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/AGENTS.md) | 実機アームのデプロイ手順と操作ルール |

### リポジトリ構造

| パス | 内容 |
| --- | --- |
| `source/rebot_lab/` | `spec.py` のパラメータ、学習タスク、報酬、ビジョン |
| `scripts/` | Isaac Lab の学習エントリーポイント `train.py` |
| `real/` | ドライバー、デプロイスクリプト、カメラのキャリブレーション |
| `tools/`, `tools_docs/` | カメラストリーミング、キャリブレーション、ポリシーのエクスポート、ドキュメント用メディアツール |
| `assets/b601_rs/` | 学習用 URDF とメッシュ |
| `deploy/policies/` | 学習済みポリシーとチェックポイント |
| `hardware/` | CAD スクリプト、モデル、印刷用ファイル |
| `config/calib_example/` | ロブ返球シミュレーション用のカメラ外部パラメータの例 |
| `docs/` | プロジェクトのドキュメント、画像、PPO ノート |
| `external/` | ステップ1でクローンした外部依存関係 |

`spec.py` でロボットまたはラケットの形状を変更した後は、`python3 tools/make_urdf.py --task bounce` を使用してバウンド用 URDF を再生成します。ロブ返球の場合は、同じスクリプトを `--task return`、続いて `--task return_v4` を指定して実行します。URDF を再構築した後、影響を受けるポリシーを再学習します。

これは Yakamoz-27 によるコミュニティプロジェクトです。コードには [Apache-2.0](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/LICENSE) が適用されます。印刷用ファイルには [CERN-OHL-W-2.0](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/LICENSE) が適用されます。アームのメッシュとグリッパーベースのモデルは [reBot-DevArm](https://github.com/Seeed-Projects/reBot-DevArm) に由来します。[クレジットとライセンス](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/NOTICE)

## 付録：Isaac Lab でポリシーを学習する（任意）

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h3>Isaac Lab をセットアップする</h3>

バウンドの高さを変更する場合やロブ返球ポリシーを学習する場合は、別の Python 3.12 環境を使用します。

```bash
conda create -n env_isaaclab3 python=3.12 -y
conda activate env_isaaclab3
pip install --upgrade pip
pip install "isaacsim[all,extscache]==6.2.0.0" --extra-index-url https://pypi.nvidia.com
pip install -U torch==2.11.0 torchvision==0.26.0 --index-url https://download.pytorch.org/whl/cu130
git clone --branch v3.0.0 --depth 1 https://github.com/isaac-sim/IsaacLab.git ~/IsaacLab3
cd ~/IsaacLab3 && ./isaaclab.sh -i 'rl[rsl-rl],visualizer[kit]' && cd -
```

`il.sh` はデフォルトで `~/miniforge3/envs/env_isaaclab3` と `~/IsaacLab3` を使用します。必要に応じて `ISAACLAB_ENV` と `ISAACLAB_DIR` で上書きしてください。初回起動時にはシェーダーがコンパイルされます。

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h3>ポリシーを学習する</h3>

```bash
OMNI_KIT_ACCEPT_EULA=YES bash il.sh scripts/train.py --task Rebot-B601-Bounce-v10 --max_iterations 2000
```

学習コマンドに `env.rewards.apex_event.params.target=0.30` などの Hydra オーバーライドを追加します。`Rebot-B601-Return-v4` タスクは `logs/calib/cams_to_base.json` を読み込むため、学習前に[カメラをキャリブレーション](#カメラの視野を確認しキャリブレーションしてラケットを水平にする)してください。デプロイスクリプトが正しい安全ゾーンを選択できるように、エクスポートする返球ポリシーのファイル名に `v4` を含めます。[学習環境、報酬、PPO 設定](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/05_training.md)

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h3>ポリシーをエクスポートする</h3>

`RUN_DIR` を学習実行ディレクトリに置き換えて、ONNX ファイルと NPZ ファイルをエクスポートします。

```bash
python tools/export_actor.py logs/rsl_rl/rebot_b601_bounce/RUN_DIR/model_1999.pt deploy/policies/my_bounce_v10
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">

<h3>MuJoCo でテストする</h3>

チュートリアルのステップ1で使用した Python 環境に戻します。

```bash
python real/deploy_bounce.py --backend mujoco --policy deploy/policies/my_bounce_v10.npz --yes
```

  </div>
</section>

</div>
