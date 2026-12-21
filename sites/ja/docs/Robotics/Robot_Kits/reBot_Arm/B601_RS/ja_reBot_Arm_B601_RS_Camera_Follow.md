---
title: reBot-RS 手首カメラによる手のひら追従
description: 手首に取り付けた深度カメラで手を追従し、つまむジェスチャーで reBot Arm B601-RS のグリッパーを制御します。
slug: /rebot_arm_b601_rs_camera_follow
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp
keywords:
  - reBot Arm
  - B601-RS
  - ハンドトラッキング
  - 深度カメラ
  - ビジュアルサーボ
createdAt: '2026-11-16'
url: https://wiki.seeedstudio.com/ja/rebot_arm_b601_rs_camera_follow/
updatedAt: '2026-11-16'
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';

export const CompactPurchaseLink = ({href, children, ...props}) => (
  <span className="rebot-buy-button-group" style={{margin: '0 auto'}}>
    <span className="rebot-buy-button-glow" aria-hidden="true" />
    <a className="rebot-buy-button" href={href} target="_blank" rel="noopener noreferrer"
      style={{minHeight: '2rem', padding: '0.3rem 0.65rem', gap: '0.3rem', fontSize: '0.875rem'}} {...props}>
      <span>{children}</span>
      <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" fill="none">
        <path className="rebot-buy-button-arrow-line" d="M0 5h7" />
        <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4" />
      </svg>
    </a>
  </span>
)

# reBot-RS 手首カメラによる手のひら追従

<div align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp" alt="reBot Arm B601-RS robotic arm" />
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
  <img src="https://img.shields.io/badge/Python-3.10-blue.svg" alt="Reference environment: Python 3.10" />
  <img src="https://img.shields.io/badge/Platform-Linux-orange.svg" alt="Platform: Linux" />
  <img src="https://img.shields.io/badge/Camera-RGB--D-green.svg" alt="Camera: RGB-D depth camera" />
  <img src="https://img.shields.io/badge/Tracking-MediaPipe-yellow.svg" alt="Hand detection: MediaPipe" />
</p>

<p align="center">
  <strong>手首での深度センシング · 手のひら追従 · ピンチ操作による把持 · ローカルウェブプレビュー</strong>
</p>

このチュートリアルでは、[reBot RS Camera Follow](https://github.com/Yang-Ci/reBot_RS_Camera-Follow) の実行方法を説明します。手首に取り付けた深度カメラがカラー画像と深度画像を取得し、プログラムが手のひらを検出してアームの追従コマンドを計算します。また、親指と人差し指をつまむことでグリッパーを制御し、ローカルウェブページでカメラ映像、関節の状態、ロボットモデルを確認できます。

このプロジェクトでは、手のランドマークと位置合わせされた深度データを組み合わせて、手のひらの三次元位置を推定します。目標位置をフィルタリングし、座標を変換して、ロボットの運動学を用いて関節コマンドを計算します。ウェブページではデータのプレビューと制御プロセスの管理を行います。関節値にはフィードバック、コマンド、モデルによる推定値が使用される場合があります。ページ上のデータソースラベルを確認してください。

<GitHubStarButton
  owner="Yang-Ci"
  repo="reBot_RS_Camera-Follow"
  ariaLabel="Star reBot_RS_Camera-Follow on GitHub"
/>

:::warning 実機の安全性
初期化時にはモーターが有効になり、アームが HOME 位置に移動します。終了時にもアームはゼロ位置に戻ります。動作範囲全体から障害物を取り除き、アームを固定し、電源、CAN、HOME 位置までの経路を確認して、ハードウェアの非常停止装置を使用できるようにしてください。初回実行時やハードウェアの変更後は、低速かつ狭い範囲で動作を開始してください。ソフトウェアによる保護やウェブ表示は、衝突検出やハードウェアの非常停止装置の代わりにはなりません。
:::

## システム構成とアプローチ

### システム構成

<p align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/camera_follow/system-architecture-en-dark.png" alt="System architecture: a wrist camera sends frames to a Linux host, which controls the arm over CAN and receives joint feedback; a local web page displays status." />
</p>

手首のカメラはカラーフレームと深度フレームをホストに送信します。ホストは CAN 経由でアームを制御し、関節のフィードバックを受信します。ローカルウェブページではコントローラーを管理し、プレビューと状態を表示します。

ビジョンスレッドはカメラのフレームを取得して手を検出します。サーボスレッドは最新の目標位置を読み取り、ロボットモデルとカメラの姿勢を使用して関節コマンドを計算します。ウェブページはローカルサービスを通じてコントローラーを起動・管理し、状態を受信します。CAN には直接接続しません。表示される値は実際のフィードバック、コマンド、または推定値の場合があります。データソースラベルを確認してください。

### 手のひら追従とグリッパー制御

<p align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/camera_follow/following-workflow-en-dark.png" alt="Palm following detects the 3D palm, generates a target, and moves the arm. Pinch control detects fingertips, calculates pinch distance, and commands the gripper." />
</p>

手のひら追従では、手のひらの三次元位置を検出し、追従目標を計算してアームを動かします。グリッパー制御では、指先の位置とつまむ指の間隔を使用して開度コマンドを生成します。

カメラは手首に取り付けられているため、コントローラーはカメラ座標をロボット座標に変換する必要があります。手のひらを短時間見失った場合、プログラムは一定時間、位置を外挿することがあります。見失った時間が長くなると、位置を保持します。手が再び検出されると、動作が再開される場合があります。ピンチ操作による制御は追従機能と手の検出結果を共有します。また、ウェブページからグリッパーを現在の位置に保持することもできます。

## 前提条件

- 設定済みの reBot Arm B601-RS、その電源、および動作する CAN インターフェース。まず [reBot-RS クイックスタート](https://wiki.seeedstudio.com/ja/rebot_b601_rs_getting_started/)を参照してください。
- Linux コンピューター。参照環境では Python 3.10 を使用します。このプロジェクトにはカメラ SDK、Pinocchio、motorbridge が必要です。システムライブラリとデバイスの権限はマシンによって異なります。
- 手首に取り付ける深度カメラと互換性のあるマウント。ウェブページでは Gemini 2、Gemini 305、Gemini 336、RealSense D435i を選択できます。以下のカメラ姿勢の要件を参照してください。

## カメラの選択

手のひらが通常、手首のカメラから 7～50 cm の距離にある場合は、Gemini 305 を選択してください。Gemini 335Lg は比較用にのみ掲載しています。追従インターフェースでは選択できません。

| パラメーター | [<u>Gemini 2</u>](https://www.seeedstudio.com/Orbbec-Gemini-2-3D-Camera-p-6464.html) | [<u>Gemini 335Lg</u>](https://www.seeedstudio.com/Orbbec-Gemini-335LG-3D-Camera-p-6541.html) | [<u>Gemini 336</u>](https://www.seeedstudio.com/Orbbec-Gemini-336-3D-Camera-3D-p-6662.html) | [<u>Gemini 305</u>](https://www.seeedstudio.com/Orbbec-Gemini-305-p-7053.html) | [<u>RealSense D435i</u>](https://www.seeedstudio.com/Intel-RealSense-Depth-Camera-D435i-p-4423.html) |
| --- | --- | --- | --- | --- | --- |
| **購入** | <CompactPurchaseLink href="https://www.seeedstudio.com/Orbbec-Gemini-2-3D-Camera-p-6464.html" aria-label="Buy Gemini 2 from Seeed Studio">今すぐ購入</CompactPurchaseLink> | <CompactPurchaseLink href="https://www.seeedstudio.com/Orbbec-Gemini-335LG-3D-Camera-p-6541.html" aria-label="Buy Gemini 335Lg from Seeed Studio">今すぐ購入</CompactPurchaseLink> | <CompactPurchaseLink href="https://www.seeedstudio.com/Orbbec-Gemini-336-3D-Camera-3D-p-6662.html" aria-label="Buy Gemini 336 from Seeed Studio">今すぐ購入</CompactPurchaseLink> | <CompactPurchaseLink href="https://www.seeedstudio.com/Orbbec-Gemini-305-p-7053.html" aria-label="Buy Gemini 305 from Seeed Studio">今すぐ購入</CompactPurchaseLink> | <CompactPurchaseLink href="https://www.seeedstudio.com/Intel-RealSense-Depth-Camera-D435i-p-4423.html" aria-label="Buy RealSense D435i from Seeed Studio">今すぐ購入</CompactPurchaseLink> |
| **最適な用途** | 一般的なロボットビジョンと SLAM | 産業用ロボット、AMR、長距離ケーブル配線 | 屋外ロボットと厳しい照明条件 | 手首への取り付けと近距離での把持 | 移動ロボットと視覚慣性 SLAM |
| **深度測定技術** | アクティブ赤外線ステレオ | アクティブおよびパッシブステレオ | アクティブおよびパッシブステレオ | パッシブステレオ | アクティブ赤外線ステレオ |
| **推奨範囲** | 0.2～5 m | 0.25～6 m | 0.26～3 m | 7～50 cm | 0.3～3 m |
| **動作範囲** | 0.15～10 m | 0.17～20 m 以上 | 0.10～20 m 以上 | 4～100 cm 以上 | 約 0.2～10 m |
| **深度解像度** | 1280 × 800、30 fps | 1280 × 800、30 fps<br />848 × 480、60 fps | 1280 × 800、30 fps | 1280 × 800、30 fps<br />848 × 480、60 fps | 1280 × 720、30 fps<br />848 × 480、90 fps |
| **カラー解像度** | 1920 × 1080、30 fps | 1280 × 800、60 fps | 1920 × 1080、30 fps | 1280 × 800、60 fps | 1920 × 1080、30 fps |
| **カラーシャッター** | ローリング | グローバル | ローリング | グローバル | ローリング |
| **IMU** | あり | あり | あり | なし | あり |
| **接続** | USB 3.0 Type-C | GMSL2（FAKRA-Z）または USB | USB 3.0 Type-C | USB 3.0/2.0 Type-C | USB 3.1 Gen 1 Type-C |
| **保護等級** | IP5X | IP65 | IP5X | IP54 | IP 等級なし |
| **寸法** | 90 × 25 × 30 mm | 124 × 29 × 36 mm | 90 × 25 × 30.7 mm | 42 × 42 × 23 mm | 90 × 25 × 25 mm |
| **重量** | 98 g | 164 g | 99 g | 68 g | 75 g |
| **主な利点** | 一般的な三次元センシングに適した広い深度範囲 | 最大 15 m の確実な GMSL2 接続と産業用保護性能 | 赤外線透過フィルターにより、まぶしさ、影、強い日光の下でも深度測定値が安定 | 近距離向けに最適化されたコンパクトな設計 | 広い視野角、グローバルシャッター式深度センサー、動作追跡用の内蔵 IMU |

Gemini 335Lg、336、305 の IP 等級を満たすには、対応する保護等級のケーブルを接続して固定してください。

## カメラマウントの選択

Gemini 2、D435i、Gemini 336 は V1 水平マウントを使用し、各モデルに個別のカメラ URDF が用意されています。図は共通マウントの STL モデルを三方向から示したものです。図中のラベルは中国語です：

<p align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/camera_follow/gemini2-level-mount.png" alt="Perspective, top, and side views of the mount shared by Gemini 2, Gemini 336, and D435i" />
</p>

図には、モデルのバウンディングボックスが X 95.8 × Y 51.0 × Z 25.1 mm と記載されています。STEP ファイルと STL ファイルは[共通マウントのディレクトリ](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/tree/main/models/wrist_camera/gemini2-gemini336-d435i)からダウンロードできます。

Gemini 305 には、以下に STL モデルのプレビューを示す、別の中央配置型水平マウントを使用します。このマウントは D405 にも適合します。以下のプログラムで選択できるカメラは、プロジェクトの対応状況によって異なります。

<p align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/camera_follow/gemini305-level-mount.png" alt="Perspective, top, and side views of the mount shared by Gemini 305 and D405" />
</p>

図中のラベルは中国語で、モデルのバウンディングボックスは X 46.0 × Y 73.4 × Z 24.7 mm と記載されています。[マウントの STL モデル](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/models/wrist_camera/meshes/Gemini305_D405_Mount.stl)と[モデルに関する注記](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/models/wrist_camera/README.md)を参照してください。Gemini 305 のカメラ筐体は URDF モデルで近似されています。

光学中心と取り付け位置はカメラごとに異なります。これらの姿勢は公称 CAD アセンブリに基づいています。使用前に、取り付け状態、視野、URDF が実機の構成と一致していることを確認し、低速で動作方向を検証してください。

## プロジェクトと依存関係のインストール

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>プロジェクトを取得して環境を作成する</h4>
    <p className="rebot-step-label">ステップ 1</p>

Linux のターミナルで以下を実行します。

```bash
git clone https://github.com/Yang-Ci/reBot_RS_Camera-Follow.git
cd reBot_RS_Camera-Follow
python3.10 -m venv .venv-arm
.venv-arm/bin/python -m pip install -r requirements.txt
```

使用するカメラの SDK をインストールして動作を確認します。D435i の場合は、この環境に RealSense の Python バインディングもインストールします。

```bash
.venv-arm/bin/python -m pip install 'pyrealsense2>=2.54'
```

プロジェクトの [requirements-d435i.txt](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/requirements-d435i.txt) には、D435i を画像処理のみに使用するための依存関係が定義されています。実機の制御には、主要な依存関係も必要です。インストールに失敗した場合は、Python のバージョン、システムライブラリ、デバイスの権限、カメラ SDK を確認してください。
  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>同梱リソースを確認する</h4>
    <p className="rebot-step-label">ステップ 2</p>

ロボットコントローラー、RS URDF、ウェブモデル、ブラウザー用の手検出リソースは、このリポジトリに含まれています。他のプロジェクトをクローンしたり、リソースのパスを設定したりする必要はありません。プロジェクトのルートからファイルを確認します。

```bash
ls vendor/rebot_control
ls assets/robot/description/urdf/ReBot_Arm_RS.urdf
ls web/lib/mediapipe
```

これらのコマンドで、対応するディレクトリまたはファイルが表示されるはずです。Python の依存関係とカメラ SDK は別途インストールする必要があります。入手元については、[同梱リソースに関する注記](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/assets/README.md)を参照してください。
  </div>
</section>
</div>

## カメラの姿勢を確認する

Gemini 2、D435i、Gemini 305、Gemini 336 は、デフォルトでそれぞれの URDF ファイルに記載された公称 CAD カメラ姿勢を使用します。ハンドアイキャリブレーションファイルは必要ありません。Gemini 2、D435i、Gemini 336 は、それぞれに対応する V1 水平モデルを使用します。D435i は、現在のカラー画像または赤外線画像に応じて光学フレームを選択します。Gemini 305 は中央配置型水平マウントモデルを使用します。

使用前に、実際のカメラとマウントが選択した URDF と一致していることを確認し、低速で動作方向を確認してください。公称 CAD 姿勢は実測結果ではありません。詳細は[手首モデルに関する注記](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/models/wrist_camera/README.md)を参照してください。

## カメラのプレビューを確認する

プロジェクトのルートからウェブサービスを起動します。

```bash
python3 web/server.py
```

同じコンピューターで [http://127.0.0.1:8765](http://127.0.0.1:8765) を開きます。サービスはローカルマシンでのみ接続を受け付けます。現在のウェブインターフェースは中国語です。**Real Robot Control**（真机控制）を選択し、接続したカメラを選んで **Open Camera**（打开摄像头）をクリックし、アームを接続する前に画像を確認してください。Gemini のプレビューに表示される深度の小画面は、深度データが利用可能かどうかの確認に役立ちますが、測定装置や安全装置ではありません。

**Computer Camera Simulation**（电脑摄像头模拟）を使用するには、モードを切り替え、**Enable Camera**（开启摄像头）をクリックして、ブラウザーからのアクセスを許可します。このモードはウェブモデルのみを動かします。実際のアームの制御、手のひらの深度推定、エンドエフェクターの逆運動学計算は行いません。

アームを接続せずに Gemini 336 の画像処理を実行するには、次のようにします。

```bash
.venv-arm/bin/python palm_follow_grasp.py --camera gemini336 --no-arm
```

画像が表示されない場合は、カメラの接続、デバイスの権限、SDK、および他のプログラムがカメラを使用していないかを確認してください。ウェブモデルが表示されない場合は、リポジトリの `assets/` と `web/lib/` のリソースが揃っていることを確認してください。

## 実機ロボットの追従を開始する

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>機器と作業空間を確認する</h4>
    <p className="rebot-step-label">ステップ 1</p>

CAN を使用している他のプログラムを終了し、カメラの姿勢、関節のゼロ位置、HOME、作業空間、ハードウェアの非常停止装置を確認します。現在の姿勢から HOME まで、および HOME からゼロ位置に戻るまでの経路に障害物がないことを確認してください。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>カメラと低速プリセットを選択する</h4>
    <p className="rebot-step-label">ステップ 2</p>

ウェブページでカメラを選択します。初回実行時は、**Low-Speed Validation**（低速验证）と **Keep Gripper Position**（保持当前位置）を使用してください。低速プリセットでは、追従ゲインと水平ゲインの両方が 1.5 に設定され、エンドエフェクターの速度が 0.10 m/s に制限されます。これらの設定は今回の実行にのみ適用され、設定ファイルには書き込まれません。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>実機ロボットを初期化する</h4>
    <p className="rebot-step-label">ステップ 3</p>

**Initialize Real Robot**（初始化真机）をクリックします。プログラムがカメラの制御を引き継ぎ、アームを有効にして HOME に移動します。実際の動きを監視してください。HOME に到達すると、アームは開始コマンドを待機します。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">4</span>
  <div className="rebot-step-content">
    <h4>手のひらへの追従を開始する</h4>
    <p className="rebot-step-label">ステップ 4</p>

`R` を押すか、**Start Following**（开始跟随）をクリックするか、開いた手のひらを 3 秒間かざして開始します。手をゆっくり動かし、実際の動作方向と範囲を確認してください。**Pinch Control**（捏合控制）を選択した場合は、追従が有効な間、親指と人差し指をつまむ動作でグリッパーを制御できます。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">5</span>
  <div className="rebot-step-content">
    <h4>一時停止して終了する</h4>
    <p className="rebot-step-label">ステップ 5</p>

スペースキーを押すと一時停止します。**Exit and Return to Zero**（退出并回零）をクリックするか、`Q` / `Esc` を押すと、追従を停止し、ゼロ位置に戻ってモーターを無効にするようプログラムに要求します。初期化中の終了要求は、初期化の完了後に処理されます。緊急時はハードウェアの非常停止装置を使用してください。

  </div>
</section>
</div>

手のひらを短時間見失った場合、プログラムは限られた時間だけ動きを外挿することがあります。見失った状態が長く続くと、その位置を保持します。手が再び検出されると、動作が自動的に再開される場合があります。フィードバック保護またはテーブルトップ保護のロックによってシステムが一時停止した後は、`R` を押すか、再開操作を手動でクリックしてください。ウェブモデルとグリッパーの表示には指令値や推定値が表示される場合があり、実際の位置を示す安全上の根拠として使用してはいけません。操作と保護機能の詳細は[ウェブガイド](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/web/README.md)を参照してください。

## 設定とトラブルシューティング

| 症状 | 確認事項 |
| --- | --- |
| カメラのプレビューは動作するが、初期化に失敗する | 選択したカメラモデル、URDF、CAN、HOME、関節のゼロ位置、ページのエラーメッセージを確認してください。 |
| 追従方向または位置が正しくない | 直ちに一時停止し、実際のカメラの向き、カメラからアームへの座標変換、URDF、関節のゼロ位置を確認してください。速度を上げて問題をごまかさないでください。 |
| 手または深度が検出されない | 照明、手が視野内にあるかどうか、深度画像、デバイスの接続を確認し、遮蔽を避けてください。 |
| アームが応答しない、または保護機能によって一時停止する | 他のプログラムが CAN を使用していないか、デバイスのフィードバック、ページのメッセージを確認してください。フィードバック保護を回避しないでください。 |

`config/follow.yaml` では、追従距離、ゲイン、速度、作業空間のパラメーターを制御します。カスタム設定を指定せずに Gemini 336 を選択した場合は、`config/follow_gemini336.yaml` も適用されます。`config/grasp.yaml` は、つまむジェスチャーをグリッパーに対応付けます。コマンドラインオプションは次のコマンドで確認できます。

```bash
.venv-arm/bin/python palm_follow_grasp.py --help
```

:::warning
`--no-arm` は画像処理のみを行うオプションです。`--no-gripper` と `--no-follow` では、アームへの接続は行われます。設定やハードウェアを変更した後は、構成を再確認し、低速で検証してください。
:::

## リソース

- [プロジェクトリポジトリと最新の README](https://github.com/Yang-Ci/reBot_RS_Camera-Follow)
- [ウェブ操作とデータの入手元](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/web/README.md)
- [キャリブレーション、制御、診断のマニュアル](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/docs/技术手册.md)
- [同梱リソースとその入手元](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/assets/README.md)
