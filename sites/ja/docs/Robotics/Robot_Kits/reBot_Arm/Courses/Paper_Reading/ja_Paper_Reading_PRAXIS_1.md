---
description: "Praxis-1、動画とアクションの同時ノイズ除去、複数のロボットにわたる学習、閉ループ実行、LeRobot との統合を詳しく解説します。"
title: "Praxis-1：動画モデルがロボットのアクションを生成する仕組み"
hide_title: true
keywords: ["技術レポートの詳細解説", "Praxis-1", "世界アクションモデル", "動画の事前学習", "フローマッチング", "LeRobot"]
image: https://raw.githubusercontent.com/Seeed-Projects/reBot-DevArm/main/media/v1.0.png
slug: /robotics/paper_reading_praxis_1
displayed_sidebar: PaperReadingSidebar
translation:
  skip: [zh-CN]
sku: 100019336,100065783,100095532,100063143,100045679,100040187,114993666,114993667,114993668,101090144
last_update:
  date: 2026-12-01
  author: LiuJunJie
createdAt: '2026-12-01'
updatedAt: '2026-12-01'
url: https://wiki.seeedstudio.com/ja/robotics/paper_reading_praxis_1/
---

import '/src/css/paper-reading-style.css';

export const toc = [
  { value: '前提知識：動画予測を制御ループに組み込む仕組み', id: 'video-and-actions', level: 2 },
  { value: 'レポートの概要と読み方', id: 'reading-guide', level: 2 },
  { value: '中核となる手法：動画とアクションの同時ノイズ除去', id: 'architecture', level: 2 },
  { value: '動画バックボーンが履歴を利用する仕組み', id: 'video-history', level: 3 },
  { value: 'アクションエキスパートが予測動画の特徴を読み取る仕組み', id: 'action-expert', level: 3 },
  { value: '汎用動画から対象ロボットまでの4つの学習段階', id: 'training', level: 2 },
  { value: '閉ループ実行とチャンクのタイミング', id: 'inference', level: 2 },
  { value: '実験：成功率、転移、誤差の原因', id: 'experiments', level: 2 },
  { value: '3つの評価設定', id: 'evaluation-settings', level: 3 },
  { value: '実際の未来が与えられた場合、アクション誤差はどの程度残るか', id: 'oracle-video', level: 3 },
  { value: 'LeRobot との統合と再現の範囲', id: 'lerobot-integration', level: 2 },
  { value: '要点と限界', id: 'takeaways', level: 2 },
];

<div className="paper-reading-page">

<section className="paper-reading-intro" aria-labelledby="paper-reading-praxis-1-title">
  <span className="paper-reading-eyebrow">SEEED STUDIO · 技術レポートの詳細解説</span>
  <h1 id="paper-reading-praxis-1-title">Praxis-1：動画モデルがロボットのアクションを生成する仕組み</h1>
  <p className="paper-reading-lead">Praxis-1：動画の事前学習からロボット制御まで</p>
  <ul className="paper-reading-badges" aria-label="Topics">
    <li><a href="#アーキテクチャ">動画とアクションの同時予測</a></li>
    <li><a href="#学習">異なる身体構造にわたる学習</a></li>
    <li><a href="#推論">閉ループ実行</a></li>
  </ul>
  <a className="paper-reading-source-link" href="https://runway.com/research/praxis-1-video-pretraining-to-robot-control" target="_blank" rel="noopener noreferrer">
    <span className="paper-reading-source-tag">Runway</span><span>技術レポートを読む</span><span className="paper-reading-source-arrow" aria-hidden="true">↗</span>
  </a>
</section>

<aside className="paper-reading-key-commands" aria-label="Integration and key settings">

<a className="paper-reading-hf-link" href="https://huggingface.co/docs/lerobot/main/en/praxis" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/huggingface-logo.svg" alt="" width="24" height="24" /> Hugging Face · LeRobot Praxis-1 ドキュメント ↗</a>

**LeRobot の主な設定**

- `--policy.path=runwayml/praxis-1-droid-lerobot` は、変換済みの単腕 DROID チェックポイントを選択します。デフォルトのサンプラーは、2回のオイラーステップ、フローシフト 12.5、動画 CFG 4、1つのコンテキストチャンクを使用します。
- DROID ポリシーは、外部カメラ、手首カメラ、およびフランジの姿勢とグリッパーを表す7つの値を読み取ります。1つの完全なチャンクには、15 Hz で24個のコマンドが含まれます。
- YAM には別途、双腕用のチェックポイントがあります。ベース重みには、ロボット固有の統計情報、新たに初期化されたヘッド、ファインチューニングが必要です。

</aside>

よく似た2つの白いマグカップがテーブルの上にあります。ロボットアームは小さい方を持ち上げ、トレイの上に逆さまに置かなければなりません。予測動画ですでにグリッパーが大きい方のマグカップに近づいている場合、アクションエキスパートは誤った動作を正確に実行してしまう可能性があります。**予測された場面が指示、現在の観測、ロボットの能力と一致している場合、動画予測は制御に役立ちます。**

この記事は、Runway の2026年11月の技術レポートに基づいています。実験結果はレポートの手順に従い、統合の詳細は2026年12月1日に確認した LeRobot の main に基づいています。

## 前提知識：動画予測を制御ループに組み込む仕組み {#video-and-actions}

世界アクションモデル（WAM）は、ロボットの制御を学習しながら、場面がどのように変化するかを予測することを学びます。Praxis-1 では、画像、指示、現在の姿勢が両方の出力の条件となります。動画ブランチは今後のフレームの圧縮表現を予測し、アクションブランチは同じ時間区間におけるロボットの姿勢とグリッパーへのコマンドを予測します。

15 Hz では1つのコマンドが約67ミリ秒に相当し、24個のコマンドは1.6秒に相当します。チャンクを予測することで、ロボットが実行する短い軌道が得られます。動作中に撮影されたカメラフレームは、次の呼び出しへの入力になります。レポートの第5節では、これらの予測がどのように閉ループを形成するかを説明しています。

## レポートの概要と読み方 {#reading-guide}

**レポートの概要。** Runway は汎用動画モデルを出発点とし、観測履歴から身体を持つ主体の映像を予測できるように適応させた後、アクションエキスパートとロボット固有のインターフェースを追加します。レポートでは、シミュレーション、実機、および異なる身体構造にわたって動画とアクションの学習を評価しています。オフライン実験では、モデルの未来動画を実際の未来フレームに置き換え、アクション誤差がどの程度変化するかを調べています。

**読み方のポイント。** 第2節では、アクションエキスパートが読み取れる特徴を説明します。第3〜5節では、学習時と実行時にその履歴がどこから得られるかを示します。第6、8、10節では、タスクの成功、転移、誤差の原因に関するそれぞれ異なる問いを扱います。

## 中核となる手法：動画とアクションの同時ノイズ除去 {#architecture}

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/praxis-1/fig-01-architecture.png" alt="The video backbone supplies features to its video decoder and to eight cross-attention layers in the action expert" width="1500" height="909" loading="lazy" />
  <figcaption><strong>動画バックボーンとアクションエキスパート。</strong> Runway の技術レポートの図1のスクリーンショットです。点線の接続は8つのクロスアテンション層に入力を供給します。これらは順方向の情報の流れを示していますが、学習時にはアクション損失の勾配もこれらの接続を通じてバックボーンを更新できます。</figcaption>
</figure>

### 動画バックボーンが履歴を利用する仕組み {#video-history}

固定された Wan2.2 VAE がカメラ画像を動画の潜在表現にエンコードします。固定された Qwen3.5-2B エンコーダーが指示を表現します。拡散トランスフォーマーの条件エンコーダーがこれらの入力を処理し、その速度デコーダーが現在のノイズを加えた動画チャンクをどのように更新するかを予測します。バックボーンには約269億個のパラメーターがあり、エキスパート混合のルーティングによってトークンごとに約28億個が有効になります。有効なパラメーター数は計算量を表します。チェックポイントの読み込みには、依然としてバックボーン全体が必要です。

汎用動画の事前学習では、クリップ内のフレームは互いを参照できます。ロボット制御では、アテンションは**チャンク単位の因果的なもの**になります。現在のノイズを加えたチャンクは、自身の内部と、それ以前のクリーンなチャンクにアテンションを向けることができます。ここでクリーンとは、履歴に拡散ノイズが追加されていないことを意味します。学習では、教師強制によって実際の過去の動画を使用します。デフォルトの運用では、前の実行チャンクから得られた実際のフレームを使用します。

### アクションエキスパートが予測動画の特徴を読み取る仕組み {#action-expert}

アクションエキスパートには約3億1400万個のパラメーターと、自己アテンションとクロスアテンションが交互に並ぶ16層があります。8つのクロスアテンション層は、履歴と現在ノイズ除去中のチャンクを含む、動画エンコーダーの異なる深さの特徴を読み取ります。例えば、モデルはカップとグリッパーがどこに現れるかを精緻化しながら、グリッパーをそこへ移動させる数値的な動作も精緻化できます。エキスパートは同時サンプリング中に動画の中間特徴を読み取ります。

学習では、2つのフローマッチング速度損失を同じ重みで組み合わせます。動画とアクションのノイズレベルは独立にサンプリングされます。運用時には、2回のオイラー更新によって両方の予測をノイズから進めます。公開された DROID の設定では、テキスト CFG に動画は4、アクションは1を使用します。ガイダンスは動画の指示への応答を直接強め、アクションが読み取る特徴を通じてアクションにも影響を与えることができます。

## 汎用動画から対象ロボットまでの4つの学習段階 {#training}

| 段階 | 学習の重点 | 次段階に引き継がれるもの |
| --- | --- | --- |
| 汎用動画の事前学習 | 動画やその他の生成タスクから視覚と動きの事前知識を学習 | 初期化された動画バックボーン |
| 身体を持つ主体の動画による中間学習 | 人間とロボットの一人称視点の映像で、履歴からチャンクを予測 | チャンク単位の因果的アテンションと動画予測の学習目標 |
| 動画とアクションの同時中間学習 | アクションエキスパートとロボットごとの入出力射影を追加 | 共有バックボーンとアクションエキスパート。学習タスクの約30%は動画のみ |
| 対象ロボットのファインチューニング | 対象のデモンストレーションを使用して制御方式に合わせる | 報告された DROID の学習手順における動画とアクションの同時学習目標 |

Runway が報告した DROID のファインチューニングでは、約277時間の成功したデモンストレーションと、オプティマイザーによる50,000回の更新を使用しています。RT-1 は中間学習から除外され、その後、著者らは RT-1 のデモンストレーションでファインチューニングを行います。図6は、同じ中間学習の実行から得られたチェックポイントを比較しています。学習を重ねると RT-1 のファインチューニングの結果は改善する傾向がありますが、3番目と4番目の点は、改善が単調ではないことを示しています。

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/praxis-1/fig-06-rt1-training-scale.png" alt="RT-1 success varies across five middle-training checkpoints and rises overall from 56.3 percent to 80 percent" width="735" height="605" loading="lazy" />
  <figcaption><strong>学習計算量と RT-1 への転移。</strong> Runway のレポートの図6のスクリーンショットです。各点では、30,000ステップの RT-1 ファインチューニングと、4つのタスクにわたる864回の評価を使用しています。棒は95%信頼区間を示します。</figcaption>
</figure>

## 閉ループ実行とチャンクのタイミング {#inference}

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/praxis-1/fig-07-inference-chunk.png" alt="Each call starts from real observations, predicts video and actions, and uses new camera feedback for the following call" width="1500" height="450" loading="lazy" />
  <figcaption><strong>デフォルトの実行：一度に1チャンク。</strong> Runway のレポートの図7のスクリーンショットです。青はコンテキストとして利用できる実際のフレームを示します。マゼンタは予測対象の動画とアクションを示します。次の呼び出しの青いブロックは、実行中に撮影されたフレームから得られます。</figcaption>
</figure>

1. 現在の姿勢、タスク、実際のカメラ映像のコンテキストを使って、新しい動画とアクションチャンクを予測します。
2. デフォルトモードでは、カメラフレームの収集を続けながらチャンク全体を実行します。
3. 実行中に取得したフレームでコンテキストを更新します。コンテキストウィンドウの最初のチャンクには実際のコマンドが21個含まれ、後続のチャンクには24個含まれます。

第5節では、H100を1基使用した場合のDROIDサーバーの1回の呼び出しあたりの処理時間の中央値を、デフォルトモードで**522 ms**、ネイティブRTCとストリーミングの最適化を使用した場合で**124 ms**と報告しています。これらはサーバー側の処理時間です。ロボットは15 Hzでコマンドを処理します。RTCは現在のチャンクの残りのアクションと新しい予測を並行して実行し、ブロック間の待機時間を短縮します。YAMの袋詰めタスクでは、成功までの時間の中央値が**15.2秒**から**9.1秒**に短縮される一方、成功回数は**28/30**から**24/30**に変化します。実行モードを選ぶ際には、両方の結果が重要です。

## 実験：成功、転移、誤差の原因 {#experiments}

### 3つの評価設定 {#evaluation-settings}

| 評価 | Runwayが報告した結果 | 結果の見方 |
| --- | --- | --- |
| RoboLab-120シミュレーション | DROIDでのファインチューニングは555/1,200、46.2%と報告 | レポートの評価時点のデータを使用し、120の卓上タスクをそれぞれ10回試行 |
| Franka FR3実機 | Praxis-1は88/100、FLUX 3 Actionは80/100 | 同じ装置を使用し、単一物体を扱う10タスクをそれぞれ10回試行 |
| SimplerEnvでのRT-1 | Praxis-1は80.0%、公表済みのRT-1は52.4% | Praxis-1をRT-1でファインチューニングし、視覚的マッチンググリッドで評価 |

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/praxis-1/fig-10-real-robot-results.png" alt="Per-task hardware success for Praxis-1 and FLUX 3 Action on ten Franka tasks" width="735" height="552" loading="lazy" />
  <figcaption><strong>Franka実機での比較。</strong> Runwayのレポートの図10のスクリーンショット。各タスクの試行回数は10回のため、1つのタスクにおける60%と70%の差は、成功したエピソード1回分に相当します。</figcaption>
</figure>

レポートでは、コミュニティの約1,070時間分の学習データでファインチューニングした後のSO-101実機の結果も示しています。5つの関節オフセットとグリッパーコマンドを出力します。RunwayのネイティブリポジトリにはSO-101のチェックポイントが用意されています。この関節空間の規約はLeRobot Praxis DROIDの直交座標インターフェースとは異なるため、チェックポイントと実行クライアントをロボットに合わせる必要があります。

### 真の未来が与えられた場合、アクション誤差はどの程度残るか？ {#oracle-video}

著者らは、評価用に取り分けた32個のDROIDウィンドウで、予測されたエンドエフェクターの位置誤差を測定しています。実運用条件では、モデルは自身の動画とアクションをサンプリングします。オラクル条件では、サンプラーのノイズレベルに合わせた実際の未来の動画を読み込み、アクションをサンプリングします。図15では、平均位置誤差が**5.71 cm**から**1.14 cm**に低下しています。このオフライン設定では、未来の動画の品質がアクション予測に大きく影響します。

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/praxis-1/fig-15-oracle-action-error.png" alt="Mean position error is 1.14 centimeters using the true future, compared with 5.71 centimeters from the model's predicted future" width="930" height="637" loading="lazy" />
  <figcaption><strong>実際の未来と予測された未来の比較。</strong> Runwayのレポートの図15のスクリーンショット。エラーバーは標準誤差1つ分を示します。実際の未来はオフライン比較のためにのみ提供されます。閉ループ実行では、カメラを使ってすでに発生した事象を観測します。</figcaption>
</figure>

位置誤差は、タスクの成功率と併せて解釈する必要があります。記録されたデモンストレーションは、考えられる解決方法の1つです。逆に、予測動画が誤った物体を選択している場合は、滑らかな軌道でも失敗することがあります。

## LeRobotとの統合と再現の範囲 {#lerobot-integration}

LeRobotのソースをチェックアウトした環境に、ポリシーの依存関係をインストールします。公式のDROID評価では80 GBのGPUを使用し、モデルの重みは約54 GBを占めます。PyTorchとCUDAのバージョン、およびアテンションバックエンドを公式ガイドと照らし合わせて確認してください。

```bash
pip install -e ".[praxis,dataset]"
```

| チェックポイント | 対応する用途 | 確認事項 |
| --- | --- | --- |
| `runwayml/praxis-1-droid-lerobot` | 単腕Frankaの推論と単腕ファインチューニングの出発点 | 外部カメラと手首カメラ、DROIDの姿勢規約、15 Hzのタイミング |
| `runwayml/praxis-1-yam-lerobot` | 双腕YAMの推論 | シーンカメラと2台の手首カメラ、アームの順序、双腕の姿勢 |
| `runwayml/praxis-1-base-lerobot` | 新しい単腕装置の出発点 | 統計情報のために`compute_norm_stats.py`を実行し、装置固有のヘッドを初期化するために`init_heads.py`を実行 |

**モデルとコマンドの表現。** LeRobotのDROIDデータには、絶対フランジ目標ごとに位置、オイラー角、グリッパーの7つの値が含まれます。モデルは内部で、相対位置、6D回転表現、グリッパーの10個のアクション値を使用します。変換はプロセッサーとポリシーが処理します。関節と直交座標の両方の列を持つデータセットでファインチューニングする場合は、直交座標の特徴量を状態キーとアクションキーに対応付け、必要に応じてカメラキーの名前を変更する必要があります。文書化されたDROIDの手順では、有効な指示でフィルタリングし、十分に長いエピソードから連続する93フレームをサンプリングします。

**制御の各ティックで観測を渡す。** デフォルトのDROID設定では`n_obs_steps=1`を使用し、ポリシーは直近の25件の観測を内部に保持します。アクションがキューに入っているティックも含め、15 Hzの各ティックで現在の観測を渡して`select_action`を呼び出します。`n_action_steps`を24未満に設定すると、チャンクごとに新しいウィンドウが開始され、コンテキストの動作が変わります。

**シミュレーションと実運用。** 公開されたDROIDポリシーは、LeRobotドキュメントの`droid_guard`比較において、H100で54/56を達成しています。この評価スイートは外部の`praxis-sim`環境を使用し、RoboLab-120とは異なります。ネイティブ評価を実行するには、Runwayのソースをチェックアウトし、シミュレーターの依存関係と元のDROIDの重みを用意します：

```bash
MUJOCO_GL=egl python scripts/run_sim_eval.py \
  --suite droid_guard \
  --checkpoint checkpoints/praxis-1-droid \
  --out outputs/eval/droid_guard
```

LeRobotのメインアダプターはプロセス内推論に対応しており、現在は単腕の学習機能を提供しています。汎用リモートポリシーランナーは、Praxisが必要とする観測履歴に対応していません。レポートに記載されたRTCとストリーミングの最適化は、Runwayのネイティブサーバーに関するものです。

## 要点と限界 {#takeaways}

Praxis-1では、アクションエキスパートが動画モデル内で形成される未来を読み取り、各アクションチャンクの後に実際のフィードバックでコンテキストを更新します。レポートは、汎用的な動画学習から特定のハードウェアへの転移と、動画モデルが誤った対象を選んだ場合に何が起こるかを示しています。オフラインの位置誤差、閉ループでの成功率、サーバー遅延をそれぞれ評価し、特に似た物体、曖昧な指示、進捗の追跡が必要な長いタスクに注意してください。

</div>
