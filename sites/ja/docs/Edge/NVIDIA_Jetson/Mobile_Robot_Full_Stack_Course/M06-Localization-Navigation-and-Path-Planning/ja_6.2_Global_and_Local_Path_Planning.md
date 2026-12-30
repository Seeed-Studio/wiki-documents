---
title: "モバイルロボット向け Jetson の大域および局所経路計画アルゴリズム"
description: "移動ロボットのフルスタックコース：6.2 グローバルおよびローカル経路計画アルゴリズム"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_global_local_path_planning
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 実験コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 6.2 グローバルおよびローカル経路計画アルゴリズム

[前へ：Nav2 のセットアップ](/ja/jetson_mobile_robot_nav_setup_configuration) | [次へ：LiDAR 障害物](/ja/jetson_mobile_robot_dynamic_obstacle_avoidance_pedestrian_prediction)

グローバル計画は、既知の地図上で通過する経路を選択します。ローカル制御は、現在の状態、参照経路、周辺の観測情報を使って、実行可能な速度を繰り返し選択します。このレッスンでは、複数の部屋がある地図と地図にない障害物を使い、両者を個別に検証します。

## 目標と実験の枠組み

Dijkstra/A*/Theta*、DWA/DWB/MPPI/RPP、コストマップの調整、再現可能な評価を理解します。先に 6.1 を完了してください。準備済みの授業 1 コマでは、グローバル計画の比較を 1 回、ローカル障害物回避の課題を 1 つ実施します。パラメータを繰り返し変更する検証は、発展課題です。

| 実施方法 | 目的 | 座標 |
| --- | --- | --- |
| 実測地図 + AMCL | コース全体のワークフロー | ゴールはおよそ `(9,5.7,0)` |
| 明示的に指定した構築済みフィクスチャ | 固定地図でのアルゴリズムの記録を再現 | `(-4.5,-3)` → `(4.5,2.7)` |

パート B では、意図的にフィクスチャを使用します。これは地図作成や再自己位置推定の受け入れ確認に代わるものではありません。

## パート A. 原理と実装

### 6.2.1 経路、予測、実行軌跡

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/planning_loop.png" alt="Global and local navigation loop" /></div>

*図 6.2-1：経路は空間上の道筋を表し、コントローラは短期的な動きを予測して速度指令を繰り返し実行します。*

経路は通常、次のような列です：

```math
\mathcal P=\{(x_0,y_0,\theta_0),\ldots,(x_N,y_N,\theta_N)\}.
```

経路には自動的に時間が割り当てられるわけではありません。制御では有限の予測区間における速度列を求め、最初のステップを実行してから再び観測します。

このコースのグローバルコストマップには静的レイヤーと膨張レイヤーがあり、ローカルコストマップには現在の障害物情報も入力されます。他のシステムでは観測情報でグローバルマップを更新する場合もあります。この分離は実験用の設定です。

### 6.2.2 Dijkstra

通行可能なセルを、辺のコストが非負のグラフとして表します。隣接ノードを緩和します：

```math
g_{new}(v)=\min\{g(v),g(u)+c(u,v)\}.
```

累積コストが最小のノードから展開すると、標準的な前提の下ではグラフ上のコストが最小の経路が得られますが、無関係な領域も探索する可能性があります。コストには幾何学的な距離と占有に対するペナルティを組み合わせることができます：

```math
c(u,v)=\ell(u,v)+\lambda_c C(v).
```

コストモデルを変更すると最適化問題も変わります。「最短」は必ずしも幾何学的な長さが最小であることを意味しません。

### 6.2.3 A*

```math
f(n)=g(n)+h(n),\qquad h(n)=\sqrt{(x_n-x_g)^2+(y_n-y_g)^2}.
```

許容的なヒューリスティックを適切な探索条件と組み合わせると、最適性が保たれます。一貫性は不要な再展開を避けるのに役立ちます。ヒューリスティックの単位とスケールは辺のモデルに合わせる必要があります。

Nav2 Navfn はポテンシャルの伝播と経路抽出を使用します。`use_astar` は伝播戦略を変更します。抽出方法の違いにより、A* と Dijkstra の経路長がわずかに異なる場合があります。これは、独立した教材用の優先度付きキューによる実装と同一ではありません。

### 6.2.4 Theta*

後続ノードから現在のノードの親まで、衝突のない見通しがある場合は、次を試します：

```math
g(s')\leftarrow g(parent(s))+\|parent(s)-s'\|.
```

これによりグリッド方向の制約が緩和され、任意の角度の経路を扱えますが、連続空間における厳密な最短経路は保証されません。見通しの確認では、端点だけでなく、線分上のセルや通過できない角も確認する必要があります。

[教材用の実装](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/j501_navigation/grid_search.py)には、3 種類すべての探索、膨張処理、斜め方向の角の確認が含まれています。実際のナビゲーションでは、Nav2 標準の C++ プラグインを使用します。

### 6.2.5 Hybrid A* の拡張

旋回半径に制約のある車両では、状態 `(x,y,theta)` と、次のような運動学的に実行可能な展開が必要になる場合があります：

```math
\dot x=v\cos\theta,\quad\dot y=v\sin\theta,\quad\dot\theta=\frac{v}{L}\tan\delta.
```

ここでの Hybrid A* は Smac の拡張演習であり、検証済みの 3 つのプランナーには含まれません。差動駆動および全方向移動の車体には、それぞれ適切な運動モデルが必要です。

### 6.2.6 DWA と Nav2 DWB

現在の速度を中心とする概念的な動的ウィンドウは次のとおりです：

```math
V_d=[v_k-a_v\Delta t,v_k+a_v\Delta t]\times
[\omega_k-a_\omega\Delta t,\omega_k+a_\omega\Delta t].
```

これを速度と停止の制約と交差させ、候補をシミュレーションし、衝突するものを除外して評価します：

```math
x_{k+1}=x_k+v\cos\theta_k\Delta t,\quad
y_{k+1}=y_k+v\sin\theta_k\Delta t,\quad
\theta_{k+1}=\theta_k+\omega\Delta t,\qquad J=\sum_jw_jJ_j.
```

DWB は軌道生成と評価器をモジュール化しています。到達可能性や制動の正確な挙動は設定されたコンポーネントに依存します。すべての DWB 設定で同じ動的ウィンドウの特性が保証されるわけではありません。

このコースでは、`ObstacleFootprint` と、初期の向きを合わせるための Rotation Shim を使用します。完了条件の不一致を避けるため、DWB と汎用ゴールチェッカーの両方で位置許容誤差を 0.18 m に設定します。

### 6.2.7 MPPI

制御列に摂動を加え、各サンプルをシミュレーションし、コストを計算して、重み付きの更新を行います：

```math
\tilde w_i=\exp[-(S_i-S_{min})/\lambda],\qquad
u_k^{new}=u_k+\frac{\sum_i\tilde w_i\epsilon_k^{(i)}}{\sum_i\tilde w_i}.
```

これは基本的な考え方を示したものです。完全な MPPI には、サンプリング分布や制御コストの詳細、制約が含まれます。最初の制御を実行し、予測区間を前方に進めます。

基準設定では、約 0.0667 秒のステップを 80 回、予測区間を約 5.33 秒、サンプル数を 1,000、反復回数を 2 回とします。予測区間を長くしたりサンプル数を増やしたりすると計算量が増え、回避に役立つ場合がありますが、局所最小値は解消されません。モデルのステップとコントローラの周波数を一致させてください。

### 6.2.8 RPP と TEB

Pure Pursuit はロボット座標系の前方注視点を使用します：

```math
\kappa=2y_L/L_d^2,\qquad\omega=v\kappa.
```

RPP は曲率、障害物コスト、衝突予測を使って速度を調整します。横方向の迂回路を探す代わりに停止する場合があり、待機するか、グローバル経路を更新する必要があります。

TEB は、滑らかさ、障害物、時間、運動学に関する目的に基づき、経路上の姿勢と時間間隔を同時に最適化します。これは理論および移植版の検証演習にとどまり、ここでは検証済みの Nav2 TEB 移植版は提供されていません。

### 6.2.9 膨張

内接領域の外側における減衰の例は次のとおりです：

```math
C(d)\approx252\exp[-k(d-r_{inscribed})],\quad
r_{inscribed}\lt d\le r_{inflation}.
```

致命的・内接・未知のセルにはそれぞれ別の規則があります。`inflation_radius` は影響範囲を設定します。`cost_scaling_factor` を大きくするとコストの減衰が速くなり、障害物から自動的に遠ざかるわけではありません。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/planning_principles.png" alt="Inflation and sampled local motion illustrations" /></div>

*図 6.2-2：数式に基づく説明図であり、コントローラの測定結果ではありません。サンプル曲線では、フットプリントの実行可能性に関する完全な確認を省略しています。*

## パート B. 実行可能な比較

### 6.2.10 フィクスチャの起動

前のシミュレーションを停止します。ターミナル A：

```bash
# Run from your course repository root / 在课程仓库根目录执行
./docs/M06-Localization-Navigation-and-Path-Planning/modules/build.sh
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_navigation.sh \
  demo_map:=true lidar:=2d odometry_source:=wheel
```

これにより、構築済みの地図と初期値を与えた自己位置推定が明示的に読み込まれます。ターミナル B：

```bash
# Run from your course repository root / 在课程仓库根目录执行
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/office_map.png" alt="Fixture and goals" /></div>

*図 6.2-3：約 12.4 × 10.4 m、セルサイズ 0.05 m。オレンジ色の注記は地図にない実験用障害物を示しており、フィクスチャの占有セルではありません。*

計画や移動の前に、C で同じワークスペースを読み込み、この試行の記録を開始します：

```bash
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/record_bag.sh sim "$PWD/build/m06_sessions/planning_mppi_01/bag"
```

[bag 実習](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md)を使って、地図、初期姿勢、実行時設定、経路の JSON を保存します。シーンの再起動やコントローラの変更のたびに、古い bag を閉じて新しいディレクトリを使用してください。単独で動作する `grid_plan` には ROS のデータソースがないため、空の bag は不要です。オフラインの制御出力だけでは、実際のフィードバックループが成功したことにはなりません。

### 6.2.11 標準のグローバルプランナー

```bash
ros2 run j501_navigation global_plan --planner astar \
  --start -4.5 -3 0 --goal 4.5 2.7 0 --output build/m06_results/astar.json
ros2 run j501_navigation global_plan --planner dijkstra \
  --start -4.5 -3 0 --goal 4.5 2.7 0 --output build/m06_results/dijkstra.json
ros2 run j501_navigation global_plan --planner theta_star \
  --start -4.5 -3 0 --goal 4.5 2.7 0 --output build/m06_results/theta_star.json
ros2 run j501_navigation benchmark --trials 3
```

`ComputePathToPose` は車体を移動させません。`/plan`、点、長さ、サーバーが報告する所要時間を確認してください。シミュレーションクロックによる計測時間は CPU のベンチマークではありません。

| プランナー | Humble での実装 |
| --- | --- |
| A* | `nav2_navfn_planner/NavfnPlanner`, `use_astar=true` |
| Dijkstra | 同じプラグイン、`use_astar=false` |
| Theta* | `nav2_theta_star_planner/ThetaStarPlanner` |

[過去の記録](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/nav2_global_planners.json)では、それぞれ3回の試行で、経路長は順に約12.709 m、12.584 m、12.373 mでした。これらはアルゴリズムの普遍的な優劣を示すものではありません。

### 6.2.12 スタンドアロンの学習用探索

ビルドして環境を読み込んだ後は、ROSノードやGazeboを実行する必要はありません：

```bash
ros2 run j501_navigation grid_plan --algorithm astar --output build/m06_results/grid_astar.json
ros2 run j501_navigation grid_plan --algorithm dijkstra --output build/m06_results/grid_dijkstra.json
ros2 run j501_navigation grid_plan --algorithm theta_star --output build/m06_results/grid_theta.json
```

座標からセルへの変換、インフレーション、隣接セルの生成、可視性、優先度付きキュー、経路抽出を学習します。コストと抽出方法はネイティブプラグインとは異なるため、結果は別々に比較してください。

### 6.2.13 統合ナビゲーション

```bash
ros2 run j501_navigation navigate --planner astar --controller MPPI \
  --goal 4.5 2.7 0 --output build/m06_results/fixture_navigation.json
```

`NavigateToPose`はアルゴリズムを選択し、ツリーを実行します。同じ初期配置に戻した後、DWBとRPPでそれぞれ独立して繰り返します。プラグインの読み込みだけではタスクの成功は確認できません。DWBでは角で停滞した事例が記録されています。

実測マップでは、代わりに6.1の自己位置再推定の手順と、そのマップの`(9,5.7)`付近のゴールを使用してください。

### 6.2.14 独立した局所回避

テスト環境を初期姿勢で再起動します。直線の参照経路を保存し、マップにない箱を追加します：

```bash
ros2 run j501_navigation global_plan --planner astar \
  --goal -2 -3 0 --output build/m06_results/local_path.json
ros2 run j501_navigation obstacle
ros2 run j501_navigation local_follow --controller MPPI \
  --path build/m06_results/local_path.json \
  --obstacle -3.3 -3.15 0.35 0.35 --timeout 90 \
  --output build/m06_results/local_mppi.json
ros2 run j501_navigation obstacle --remove
```

`FollowPath`は、グローバルな再計画を行わずに固定の参照経路を使用します。`--obstacle`は独立した評価にのみ形状情報を提供し、センシングと制御にはLiDARを使用します。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/planning_results.png" alt="Native global paths and a separate MPPI local task" /></div>

*図6.2-4：異なるタスクであり、コントローラーの速度比較ではありません。*

[局所制御の記録](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/local_mppi_obstacle.json)では、実際の経路長が約2.596 m、サンプリングされた最小クリアランスが0.148 mで成功しました。局所障害物コストの最大値は99で、グローバル側の地点ではゼロでした。これは開始地点の部屋での箱を使ったタスクであり、到着地点のコーンを使ったタスクとは異なります。

## パートC：調整と評価

### 6.2.15 1つの要因を変更する

[元のパラメーター](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/config/nav2_params.yaml)を編集してから再起動します。`/tmp`に起動時に生成されるパラメーターファイルは永続的な設定ではありません。

| 要因 | 観察項目 | トレードオフ |
| --- | --- | --- |
| フットプリント／パディング | 通路や角を通過できるか | 小さすぎると衝突を見逃し、大きすぎると経路が塞がれる |
| DWBの速度／ホライズン | 停止、旋回、振動 | 長く、速くしても必ずしも走行性能が向上するわけではない |
| MPPIのホライズン／サンプル数 | 迂回の成功とサイクル時間 | 計算量が増加する |
| 経路への追従重み | 障害物周辺での経路からの逸脱 | 重みが大きすぎると、塞がれた経路の近くで制御が行き詰まることがある |
| インフレーション半径／減衰 | クリアランスと経路の形状 | 選択される通路が変わることがある |
| ゴール許容誤差 | 完了時の挙動 | 不一致により旋回やタイムアウトが発生することがある |

### 6.2.16 評価指標

```math
L=\sum_i\|\mathbf p_i-\mathbf p_{i-1}\|,\qquad
S=\sum_i|\mathrm{wrap}(\psi_{i+1}-\psi_i)|.
```

共通の距離間隔で再サンプリングした後、角度の滑らかさを比較します。クリアランスにはフットプリント全体のポリゴンを使用します：

```math
d_{min}=\min_{k,j}\mathrm{dist}(\mathcal F(x_k,y_k,\theta_k),\mathcal O_j).
```

完了の有無、所要時間、位置／ヨー角の誤差、リカバリー、サイクル時間も報告します。離散的な接触の検出がゼロでも、連続的に衝突がなかったことの証明にはなりません。

### 6.2.17 失敗も結果である

- [MPPIの対称的な障害物による停滞](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/failures/mppi_initial_symmetric.json)：局所最小値／ホライズン／サンプリング。
- [DWBの許容誤差の不一致](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/failures/dwb_tolerance_timeout.json)：到着判定の不整合。
- [コーン手前の角でのDWBの停滞](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/failures/dwb_arrival_cone_stagnation.json)：コーンに到達する前の失敗であり、コーンの検出失敗を示すものではありません。

事例を1つ選び、検証できないアルゴリズムの評価ではなく、発生のきっかけ、観察結果、仮説、1つの要因を変えるテストを記録してください。

### 6.2.18 提出物と実機での未実施項目

同一シーンでのグローバル経路のJSON記録3件、局所制御タスク1件、パラメーター設定、コストマップと軌跡の画像を提出してください。実機のフットプリントと制動の校正、狭い通路でのテスト、動的障害物、最終設定、動画は未実施です。測定していない実機の結果を記入しないでください。

## 参考資料

- [Navfn](https://github.com/ros-navigation/navigation2/tree/humble/nav2_navfn_planner)
- [Theta*](https://github.com/ros-navigation/navigation2/tree/humble/nav2_theta_star_planner)
- [DWB](https://github.com/ros-navigation/navigation2/tree/humble/nav2_dwb_controller)
- [MPPI](https://github.com/ros-navigation/navigation2/tree/humble/nav2_mppi_controller)
- [RPP](https://github.com/ros-navigation/navigation2/tree/humble/nav2_regulated_pure_pursuit_controller)
- [Nav2の調整](https://docs.nav2.org/rolling/configuration_and_development/tuning_guide/)：パラメーターの正確な情報源として、実際のHumbleの設定を使用してください。

---

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。ご希望やニーズに合わせて、複数のコミュニケーション窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
