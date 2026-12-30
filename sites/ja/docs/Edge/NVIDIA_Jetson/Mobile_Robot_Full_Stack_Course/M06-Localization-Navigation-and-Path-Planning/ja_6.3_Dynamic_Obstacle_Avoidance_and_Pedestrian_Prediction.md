---
title: "NVIDIA Jetson の動的障害物回避と歩行者予測"
description: "移動ロボットフルスタックコース：6.3 動的障害物回避と歩行者予測"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_dynamic_obstacle_avoidance_pedestrian_prediction
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 実験コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 6.3 動的障害物回避と歩行者予測

[前へ：経路計画](/ja/jetson_mobile_robot_global_local_path_planning) | [次へ：マルチロボットシステム](/ja/jetson_mobile_robot_multi_robot_collaboration_formation_navigation)

地図は取得時の環境を表します。新たに現れるコーン、カート、歩行者にはリアルタイムのセンシングが必要です。このレッスンでは LiDAR による幾何学的検出を実装し、追跡と予測に必要な追加の対応付け、動き補償、不確実性について説明します。

地面分離、クラスタリング、ボックス生成、ローカルコストマップへの統合、コーン回避は実行可能です。永続的な ID、歩行者予測、予測を考慮した制御は拡張課題であり、実験は完了していません。

## 目標と準備

点群の座標変換、ROI／ボクセルフィルタリング、RANSAC、ユークリッドクラスタリング、コストマップへの統合、可視化を理解します。基本的なカルマンフィルタ／等速予測と VO／ORCA の概念を導出します。前提条件は M3 のセンシング／時刻同期、M6.1 の自己位置推定、M6.2 の制御です。視覚情報の融合には [M4.2](/ja/jetson_mobile_robot_multi_object_tracking) も使用します。

準備済みの授業1コマでは、検出と1回の閉ループ迂回に重点を置きます。追跡／予測は導出と今後の課題です。

## パート A. 幾何学的な障害物検出

### 6.3.1 検出と追跡の違い

| 段階 | 出力 | 状態 |
| --- | --- | --- |
| 検出 | 現在のクラスタ／中心／サイズ／タイムスタンプ | 実装済み |
| 追跡 | 永続的な ID、速度、共分散 | 拡張設計 |
| 予測 | 将来の位置分布 | 理論／拡張 |
| 予測を用いた計画 | 時間依存の衝突コスト／制約 | インターフェース未実装 |

クラスタは壁、人、棚、コーンの一部である可能性があります。1つのボックスだけでは、意味的なクラスや動きは特定できません。`C15` のようなラベルはフレーム内でのみ有効です。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/lidar_detection.png" alt="LiDAR processing pipeline" /></div>

*図 6.3-1：投影されたスキャンは SLAM／AMCL／クリアリングに使用され、地面以外の点は障害物をマークし、クラスタリングは物体候補を抽出します。*

### 6.3.2 座標変換と ROI

取得時刻におけるセンサー点を座標変換します：

```math
\mathbf p_B(t)=R_{BL}(t)\mathbf p_L(t)+\mathbf t_{BL}(t).
```

誤ったタイムスタンプを使用せず、有効な TF を待ちます。NaN／Inf、ロボット自身の近傍からの反射、および ROI 外の点を除去します。ROI は水平距離が約 0.35～10 m、高さが −0.15～1.5 m です。処理範囲はセンサーの物理的な限界ではありません。

### 6.3.3 ボクセルによる点数削減

```math
\mathbf v_i=\lfloor\mathbf p_i/l\rfloor,\qquad
\overline{\mathbf p}_{v}=\frac{1}{N_v}\sum_{i\in v}\mathbf p_i.
```

基本設定では 0.06 m のボクセルを使用します。小さくすると詳細が保持されますが、処理量が増えます。大きくすると小さな物体が結合されたり消えたりする可能性があります。対象物のサイズと反射点の密度に応じて選択してください。

### 6.3.4 制約付き地面 RANSAC

```math
\mathbf n^T\mathbf p+d=0,\quad\|\mathbf n\|=1,\qquad
|\mathbf n^T\mathbf p_i+d|\lt \tau.
```

一直線上にない3点をサンプリングし、候補平面を当てはめてインライアを数えます。このコースでは、法線を鉛直方向から 15° 以内、地面の高さをキャリブレーション済みの基準平面付近に制約し、インライアの許容誤差を 0.04 m とします。低い位置の候補点を使うことで、テーブル面が選択される可能性を減らします。

インライア率 $w$ で独立にサンプリングする場合、理想的な反復回数の推定値は次のとおりです：

```math
N\ge\frac{\log(1-p)}{\log(1-w^3)}.
```

実装では最大45個の制約付き候補を使用しますが、この成功確率を動的に保証するものではありません。地面からの反射点が少ない場合は `ground_fitted=false` を明示的に報告し、キャリブレーション済みの水平面を代替として使用します。平坦な地面という仮定は、斜面、階段、穴には適用できません。

### 6.3.5 ユークリッドクラスタとボックス

指定半径内の点を接続します：

```math
\|\mathbf p_i-\mathbf p_j\|_2\le r_c.
```

KD 木による半径検索と連結領域の拡張によってクラスタを生成します。基本設定の許容距離は 0.18 m で、検出ボックスには5点以上が必要です。次を計算します：

```math
\mathbf c=(\mathbf p_{max}+\mathbf p_{min})/2,\qquad
\mathbf s=\mathbf p_{max}-\mathbf p_{min}.
```

ボックスは `base_footprint` の軸に沿うため、`map` で表示すると回転して見える場合があります。つながった壁は結合され、遮蔽や疎なレーザー光線によって物体が分割される場合があります。最小クラスタサイズはボックスにのみ影響します。採用された地面以外の点はすべて、引き続き障害物のマーキングに使用されます。

[アルゴリズム](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/j501_navigation/lidar_algorithms.py)と [ROS ノード](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/j501_navigation/perception.py)を参照してください。

### 6.3.6 制御インターフェース

| トピック | 内容 | 利用先 |
| --- | --- | --- |
| `/livox/lidar` | 生の `PointCloud2` | MID-360-FOV 近似の入力 |
| `/scan` | 高さ 0.12～0.42 m のスライス | SLAM、AMCL、クリアリング |
| `/perception/ground` | 地面の点群 | フィッティングの確認 |
| `/perception/obstacles` | 地面以外の点群 | ローカル障害物のマーキング |
| `/perception/boxes` | すべてのクラスタマーカー | 生データの可視化 |
| `/perception/detections` | JSON 形式の形状／点数／処理時間 | 記録と調整 |
| `/lab/algorithm_markers` | 簡略化されたボックス／ラベル | 授業用表示、制御入力ではない |

3D モードでは、点群は `marking=true, clearing=false` でマーキングし、スキャンは `clearing=true, marking=false` でクリアリングした後、インフレーションを行います。コントローラーは RViz のボックスではなく、コストマップを使用します。

投影では各光線の最近傍点を取得し、空のビンには Inf を使用します。実際の非反復型 Livox スキャンでクリアリング規則を再利用する前に、未走査の方向と、観測したものの反射がなかった方向を区別する必要があります。遮蔽、高さの違い、遅延によって障害物の痕跡が残る場合があります。

## パート B. 実行可能な検出と回避

既存の点群 bag から検出を再計算するには、[bag 実習のセクション 0 と 5](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md)に従います。A では `replay.launch.py mode:=perception lidar:=3d` を実行し、B では `BAG` に実際のディレクトリを設定して、生入力の許可リストに含まれるトピックを再生します。検出設定は `perception_params:=/absolute/path/lidar_perception.yaml` で別途指定します。その後の観測結果は bag の内容に固定されるため、回避は以下のライブ実験で検証してください。

### 6.3.7 起動と自己位置の再推定

まず [6.1](/ja/jetson_mobile_robot_nav_setup_configuration) を完了してください。既存の EKF 地図があるマシンのターミナル A で実行します：

```bash
# Run from your course repository root / 在课程仓库根目录执行
./docs/M06-Localization-Navigation-and-Path-Planning/modules/build.sh
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_navigation.sh \
  map:="$PWD/build/m06_maps/ekf/office.yaml" algorithm_view:=true
```

新しくクローンした環境には、生成済みの `build/` 内の地図は含まれません。6.1 で作成した地図を保存した後、デフォルトのヘルパーを使用してください。

まず C で記録を開始して入力を確認し、その後 B で自己位置の再推定、障害物の追加／移動、ナビゲーションを行います：

```bash
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/record_bag.sh sim "$PWD/build/m06_sessions/lidar_avoidance_01/bag"
```

生の点群、TF、スキャン、ボックス、検出結果の JSON、コストマップを保存します。パラメーターを比較するには、[共通実習](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md)で `replay.launch.py mode:=perception` とその生入力の許可リストを使用し、古いスキャン／検出結果を除外します。ライブ回避の後、動作を停止して結果をエクスポートし、bag を閉じてから `ros2 bag info` で確認します。

ターミナル B：

```bash
# Run from your course repository root / 在课程仓库根目录执行
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
ros2 run j501_navigation relocalize --pose 0 0 0
```

成功するまで待ちます。起動時に認識処理とアルゴリズムビューはすでに開始されるため、重複して起動しないでください。

### 6.3.8 出力の確認

```bash
ros2 topic info /perception/obstacles --verbose
ros2 topic echo /perception/detections --once
ros2 topic hz /perception/obstacles
```

連続的な周波数測定は Ctrl+C で停止します。処理はシミュレーション時間で約 5 Hz に制限されています。実際のレート／遅延を測定してください。`processing_ms` はノードの処理時間であり、センシングから制御までのエンドツーエンドの遅延ではありません。

互換性のあるドライバーが独立して動作している場合に限り、検出器のみを起動します：

```bash
ros2 run j501_navigation lidar_perception --ros-args \
  --params-file docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/config/lidar_perception.yaml
```

トピック／フレームのパラメーターを一致させてください。変換されていない Livox の `CustomMsg` はサポートされていません。

### 6.3.9 新しいコーンを避けて走行する

```bash
ros2 run j501_navigation navigate --planner astar --controller MPPI \
  --goal 9 5.7 0 --output build/m06_results/lidar_avoidance.json
```

地図作成時にはコーンを除外し、ナビゲーション時に元に戻します。「地図にない」ことは、動いていることを意味しません。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/arrival_cone.png" alt="Actual Gazebo cone" /></div>

*図 6.3-2：可視表面と衝突形状によって、実際のレーザー反射が生成されます。*

因果関係をたどります：反射点 → 地面以外の点 → ボックス → ローカルコスト／インフレーション → 速度／経路の変化。グローバル地図には、引き続き以前の空き領域が反映されています。

### 6.3.10 アルゴリズムビューの読み取りとエクスポート

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/algorithm_view.png" alt="Navigation and actual cluster detections" /></div>

*図6.3-3：記録されたシミュレーション出力。推定軌跡全体、局所的な迂回経路、および3Dボックス投影を伴うタイムスタンプ付きクラスタフレーム。*

- 緑の破線：初期のグローバル参照経路。実行中の `/plan` は変化する場合があります。
- 青：AMCL/EKFによる自己位置推定の軌跡。シミュレータの真値ではありません。
- オレンジ：選択したフレームの地面以外の点。
- 色付きボックス：コンパクトな幾何学的候補。意味クラスや追跡IDはありません。

大きな壁のグループを含むすべての生クラスタを表示するには、`LiDAR detected boxes` を有効にします。表示フィルタリングは衝突判定用の観測データを変更しません。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/algorithm_view_rviz.png" alt="Actual RViz view" /></div>

*図6.3-4：ナビゲーション終了後も軌跡は残ります。*

ターミナルAを実行したまま、エクスポートします：

```bash
ros2 service call /algorithm_view/save std_srvs/srv/Trigger '{}'
```

出力：`build/m06_results/algorithm_view.png` と `.json`。付属の記録をオフラインで再描画します：

```bash
/usr/bin/python3 docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/j501_navigation/plot_algorithm_view.py \
  docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/algorithm_view/snapshot.json \
  --output build/m06_results/replot.png
```

[スナップショット](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/algorithm_view/snapshot.json)と[ナビゲーション結果](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/algorithm_view/navigation.json)を参照してください。走行全体の軌跡に1フレームを重ねたものは、累積検出マップではありません。

### 6.3.11 オプション：移動物体の観測

同じワールドを実行中に、環境設定を読み込んだ別のターミナルで実行します：

```bash
ros2 run j501_navigation obstacle --name crossing_box \
  --x 4.0 --y 1.0 --size 0.35 0.35 --crossing --duration 20
```

サービスで指定する位置は、最初のスキャンを基準とするSLAM座標系ではなく、Gazeboのワールド座標を使用します。配置を目視で確認してください。この制限付きツールは姿勢を離散的に更新するもので、歩行者の動力学を再現するものではありません。その後、モデルは最終姿勢のまま残ります：

```bash
ros2 run j501_navigation obstacle --name crossing_box --remove
```

ロボットを同時に動かすテストの前に、検出、消去、残存物を確認してください。ツールが動作することは、すべての動的回避シナリオの受け入れを意味しません。停止、停滞、失敗を記録してください。

## パートC：追跡と予測の拡張

### 6.3.12 自己運動補償

旋回中、静止した壁はロボット座標系では移動して見えます。対応付けや速度推定の前に、観測データを取得時刻における連続的なオドメトリ座標系に変換します：

```math
\mathbf p_{O,k}=R_{OB}(t_k)\mathbf p_{B,k}+\mathbf t_{OB}(t_k).
```

AMCLのマップ補正は不連続に変化することがあります。連続的なローカル追跡を行い、その後マップ座標系に変換することで、補正を物体の動きと誤認することを防げます。

### 6.3.13 等速度カルマンモデル

```math
\mathbf x=[p_x,p_y,v_x,v_y]^T,\quad
F=\begin{bmatrix}1&0&\Delta t&0\\0&1&0&\Delta t\\0&0&1&0\\0&0&0&1\end{bmatrix},\quad
H=\begin{bmatrix}1&0&0&0\\0&1&0&0\end{bmatrix}.
```

```math
\hat{\mathbf x}_k^-=F\hat{\mathbf x}_{k-1},\quad P_k^-=FP_{k-1}F^T+Q,
```

```math
K_k=P_k^-H^T(HP_k^-H^T+R)^{-1},\quad
\hat{\mathbf x}_k=\hat{\mathbf x}_k^-+K_k(\mathbf z_k-H\hat{\mathbf x}_k^-).
```

まず対応付けを行います。距離またはマハラノビス距離によるゲーティングと一対一の割り当てに加え、追跡の確定、未検出時の保持期間、削除が必要です。フレーム内だけのクラスタ番号では不十分です。

### 6.3.14 2秒先の予測

```math
\hat{\mathbf p}(t+\tau)=\hat{\mathbf p}(t)+\hat{\mathbf v}(t)\tau,\quad\tau=2\ s,
```

```math
P(t+\tau)=F(\tau)P(t)F(\tau)^T+Q(\tau).
```

旋回、加速、遮蔽によって等速度の仮定は成り立たなくなります。不確実性を拡大するか、予測を失効させてください。可視化と経路計画への統合には、それぞれ別途受け入れ評価が必要です。標準の障害物レイヤーは、将来位置の点を示すトピックを自動的には使用しません。

```mermaid
flowchart LR
  D[Clusters] --> T[Transform to odom at acquisition time]
  T --> A[Association and track lifecycle]
  A --> K[Kalman state and covariance]
  K --> P[Two-second position distribution]
  P --> V[Visualization and offline evaluation]
  P --> C[Pending time-dependent planning interface]
```

### 6.3.15 VOとORCA

$\mathbf p=\mathbf p_o-\mathbf p_r$ をロボットに対する障害物の相対位置とし、合成半径を $R$ とします。ロボットの候補速度 $\mathbf v_r$ と障害物の速度 $\mathbf v_o$ を同じ座標系で表します。予測時間範囲 $T>0$ に対して：

```math
\mathrm{VO}_{T}=
\left\{
\mathbf{v}_{r}\in\mathbb{R}^{2}
\;\middle|\;
\exists t\in(0,T],\quad
\left\lVert\mathbf{p}-(\mathbf{v}_{r}-\mathbf{v}_{o})t\right\rVert_{2}\lt R
\right\}.
```

VOは衝突につながる候補速度を除外します。ORCAは相互協調を前提として回避のための補正を分担し、許容速度の半平面を構築します。歩行者が協調するとは限らず、差動駆動ロボットは任意の平面速度を瞬時に実行できません。加速度、追跡、運動学も引き続き重要です。

ここにはVO/ORCAコントローラは統合されていません。これは理論であり、パラメータの切り替えではありません。

## パートD：評価と未実施のハードウェア検証

| 症状 | 調査項目 |
| --- | --- |
| 床が障害物としてマークされる | 外部パラメータの高さ、地面モデル、`ground_fitted` |
| ボックスはないが減速する | ボックス生成に必要な点が不足している可能性。地面以外の点群を確認 |
| 巨大なクラスタボックス | 接続された壁や棚、および許容距離 |
| 移動物体の残像 | 消去用レイ、遮蔽、高さ、遅延 |
| ボックスが飛び跳ねる | TFの時刻、自己位置推定の補正、クラスタに属する点の変化 |
| エクスポートにデータがない | 経路、移動、および近くのコンパクトな物体の検出が必要 |

検出器のパラメータ、タイムスタンプ付きJSONフレーム、可視化結果、ローカルコストマップの証拠、およびタスクの結果を提出してください。ボクセルサイズ、クラスタリング半径、地面のしきい値をそれぞれ個別に変更します。誤検出・未検出、クラスタの結合・分割、および処理時間を記録してください。

追跡拡張では、IDの連続性、速度、遮蔽時の挙動、2秒先の誤差を個別に評価します。真値は独立した評価にのみ使用します。ラベル、対応付け、統計が定義されていなければ、対応付けられた検出フレーム数はシーン全体の精度を示しません。

ハードウェアの外部パラメータ、点の形式、地形サンプル、スループット・遅延、カートや歩行者の横断、写真、動画は未検証です。追跡、予測、予測制御には、それぞれ独自の実装と受け入れ評価が必要です。

## 参考資料

- [PCLユークリッドクラスタリング](https://pointclouds.org/documentation/tutorials/cluster_extraction.html)
- [PCL平面セグメンテーション](https://pointclouds.org/documentation/tutorials/planar_segmentation.html)
- [Nav2障害物レイヤー](https://docs.nav2.org/rolling/configuration_and_development/configuration_guide/core_servers/costmap_2d/costmap_plugins/obstacle/)：オンラインページはRollingを対象としています。パラメータ名と型については、このリポジトリのHumble用設定とソースを参照してください。
- [ORCA](https://gamma-web.iacs.umd.edu/ORCA/)
- [検出器の設定](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/config/lidar_perception.yaml)

---

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
