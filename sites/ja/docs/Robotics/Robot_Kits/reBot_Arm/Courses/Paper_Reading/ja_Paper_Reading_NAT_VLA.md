---
description: "NAT VLA、因果的な行動トークン化、ストリーミングデコード、リアルタイムチャンク化、LeRobot との統合を詳しく解説します。"
title: "NAT VLA：行動チャンク全体の準備が整う前に動き出す"
hide_title: true
keywords: ["論文の詳細解説", "NAT VLA", "行動トークン化", "ストリーミング推論", "リアルタイムチャンク化", "LeRobot"]
image: https://raw.githubusercontent.com/Seeed-Projects/reBot-DevArm/main/media/v1.0.png
slug: /robotics/paper_reading_nat_vla
displayed_sidebar: PaperReadingSidebar
translation:
  skip: [zh-CN]
sku: 100019336,100065783,100095532,100063143,100045679,100040187,114993666,114993667,114993668,101090144
last_update:
  date: 2026-12-01
  author: LiuJunJie
createdAt: '2026-12-01'
updatedAt: '2026-12-01'
url: https://wiki.seeedstudio.com/ja/robotics/paper_reading_nat_vla/
---

import '/src/css/paper-reading-style.css';

export const toc = [
  { value: '前提知識：行動ステップと行動トークン', id: 'action-steps-and-tokens', level: 2 },
  { value: '概要と読み方のガイド', id: 'abstract-and-reading-guide', level: 2 },
  { value: '中核となる手法：因果的な行動トークナイザー', id: 'causal-action-tokenizer', level: 2 },
  { value: '32 ステップが 14 トークンになる仕組み', id: 'token-timeline', level: 3 },
  { value: 'トークナイザーと VLA が学習すること', id: 'training', level: 2 },
  { value: 'リアルタイムチャンク化：連続するチャンクの接続', id: 'real-time-chunking', level: 2 },
  { value: '実験：成功率、レイテンシー、チャンク間の遷移', id: 'experiments', level: 2 },
  { value: '学習対象外のロボット形態への転移', id: 'held-out-embodiments', level: 3 },
  { value: '共通の条件下での NAT VLA と FAST+ VLA', id: 'nat-vla-and-fast-vla', level: 3 },
  { value: '19 ms が測定するものとフローマッチングの効果', id: 'latency-and-flow-matching', level: 3 },
  { value: 'LeRobot との統合：LIBERO とロボットの設定', id: 'lerobot-integration', level: 2 },
  { value: '要点と限界', id: 'takeaways', level: 2 },
];

<div className="paper-reading-page">

<section className="paper-reading-intro" aria-labelledby="paper-reading-nat_vla-title">
  <span className="paper-reading-eyebrow">SEEED STUDIO · 論文の詳細解説</span>
  <h1 id="paper-reading-nat_vla-title">NAT VLA：行動チャンク全体の準備が整う前に動き出す</h1>
  <p className="paper-reading-lead">NAT：因果的なニューラル行動トークナイザーをさまざまなロボット形態へ拡張する</p>
  <ul className="paper-reading-badges" aria-label="Topics">
    <li><a href="#因果的な行動トークナイザー">因果的なトークン化</a></li>
    <li><a href="#トークンのタイムライン">ストリーミングデコード</a></li>
    <li><a href="#リアルタイムチャンク化">リアルタイムチャンク化</a></li>
  </ul>
  <a className="paper-reading-source-link" href="https://arxiv.org/html/2611.28873v1" target="_blank" rel="noopener noreferrer">
    <span className="paper-reading-source-tag">arXiv</span><span>論文を読む</span><span className="paper-reading-source-arrow" aria-hidden="true">↗</span>
  </a>
</section>

<aside className="paper-reading-key-commands" aria-label="Integration and key settings">

<a className="paper-reading-hf-link" href="https://huggingface.co/docs/lerobot/main/en/nat_vla" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/huggingface-logo.svg" alt="" width="24" height="24" /> Hugging Face · LeRobot NAT VLA ドキュメント ↗</a>

**LeRobot の主な設定**

- `--policy.type=nat_vla` は、デフォルトで `ahad-j/nat-vla-450m` から初期化します。
- `--policy.setup` と `--policy.control_mode` は、ロボットの構成とデータ内の制御方式を指定します。
- デフォルトのトークナイザーは `chunk_size=32` です。`n_action_steps` には、予測ごとに消費するステップ数を設定します。
- デフォルトのトークナイザーを使用したトークンプレフィックス RTC は、最大 7 行動次元と、8、16、24 ステップのプレフィックス長をサポートします。同期設定のルールについては、統合のセクションを参照してください。

</aside>

ロボットアームがマーカーを箱に入れる必要があるとします。その計画は 32 ステップに及びます。最初の数ステップでグリッパーをマーカーに近づけ、後のステップでグリッパーを閉じて持ち上げます。**モデルがマーカーに近づくための十分な情報をすでに持っているなら、残りの計画を生成している間にアームは動き始められるでしょうか？**

この記事は、Ahad Jawaid、Alexander Swerdlow、Yu Xiang による arXiv の第 1 版に基づいています。実験は論文の手順に従い、統合設定は LeRobot の main ブランチに従っています。

## 前提知識：行動ステップと行動トークン {#action-steps-and-tokens}

1 回の制御更新が 1 行動ステップです。これには、6 つの関節目標値と 1 つのグリッパー目標値など、複数の値を含めることができます。$H$ ステップの系列は $H\times D$ の行動チャンクを形成し、$D$ は行動の次元数です。30 Hz では、32 ステップは約 1.07 秒に相当します。

行動トークナイザーは、その数値軌道を離散トークンに圧縮します。視覚・言語・行動モデル（VLA）は、画像、指示、ロボットの状態からトークンを予測します。デコーダーは数値コマンドを復元します。1 つのトークンが複数のステップに寄与することも、1 つのステップが複数のトークンに依存することもあります。

[FAST / π0-FAST の詳細解説](/ja/robotics/paper_reading_pi0_fast/)で紹介したように、FAST は軌道を周波数領域で圧縮し、通常はトークン系列全体がそろうまでデコードを待ちます。NAT は行動をデコードできる順にトークンを並べるため、ポリシーはチャンクの一部を早期に引き渡せます。

## 概要と読み方のガイド {#abstract-and-reading-guide}

**概要。** 著者らは、複数のソースから集めた約 49,000 時間の動作データを用いて、ロボット間で共有できる行動表現を研究しています。ニューラル行動トークナイザー（NAT）は、トークンのプレフィックスから初期の行動を復元できます。著者らは、学習対象外のロボット形態への転移、NAT を用いて学習した VLA のタスク成功率、最初の実行可能な行動を生成するまでのレイテンシーを評価しています。

**読み方のポイント。** 各実験でどのコンポーネントが学習されるかに注目してください。トークナイザーは数値軌道の表現方法を学習します。VLA は、観測とタスクが与えられたときにどの軌道を生成するかを学習します。学習対象外のロボット形態を用いた比較では、トークナイザーは評価対象のロボットを見ていませんが、下流のポリシーは対象ベンチマークのデモンストレーションを使って学習します。

## 中核となる手法：因果的な行動トークナイザー {#causal-action-tokenizer}

NAT は Neural Action Codec（NAC）を基盤としています。エンコーダーは行動チャンクを連続潜在表現に圧縮します。マルチスケール有限スカラー量子化（MS-FSQ）は、それらの潜在表現を離散コードに変換します。デコーダーは線形出力層を用いて、量子化された潜在表現から軌道を再構成します。

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/nat-vla/fig-01-nat-architecture.png" alt="NAT action encoding, four-stage quantization, and decoding, alongside the causal encoder and decoder stacks" width="2151" height="714" loading="lazy" />
  <figcaption><strong>NAT のアーキテクチャとトークンの順序。</strong> NAT 論文（arXiv:2611.28873v1）の 3 ページにある図 1 から抜粋。挿入図の番号はトークンの出力順を示しています。右側のスタックは因果的なエンコーダーとデコーダーを示しています。</figcaption>
</figure>

FSQ は射影された各チャネルの値を制限し、固定されたレベルのいずれかに丸めます。例えば、3 レベルと 4 レベルのチャネルには、組み合わせとして 12 個のコードがあります。マルチスケール量子化器は、より粗い時間窓から始め、量子化された寄与を対応する位置にブロードキャストします。より細かい段階では残差を符号化し、より局所的な詳細を復元します。

論文では、エンコーダーに左側パディングを施した畳み込みと順方向 LSTM を使用しています。デコーダーの畳み込み、アテンション、正規化は時間方向に制限されているため、潜在表現 $t$ の出力は $t$ までの量子化された潜在表現にのみ依存します。粗いコードは隣接する 2 つの潜在表現で共有できます。最初の潜在表現に必要なすべての段階が到着すると、最初の行動を利用できるようになります。セクション IV の図 1 を参照してください。

### 32 ステップが 14 トークンになる仕組み {#token-timeline}

論文の VLA で使用されるトークナイザー **Universal NAT** は、グループごとの 32 ステップを、それぞれ 8 ステップの 4 つの潜在表現で表します。最も粗い段階では、2 つの潜在表現ごとに 1 トークンを使用します。残りの 3 段階では、それぞれ潜在表現ごとに 1 トークンを使用します。そのため、2 番目と 4 番目の潜在表現は、すでに到着した粗いトークンを再利用できます。

<figure className="paper-reading-figure">

| 新たに生成されたトークン | 追加で利用可能なステップ | それまでのトークン数 |
| --- | --- | --- |
| 1–4 | ステップ 1–8 | 4 |
| 5–7 | ステップ 9–16 | 7 |
| 8–11 | ステップ 17–24 | 11 |
| 12–14 | ステップ 25–32 | 14 |

  <figcaption>論文のセクション IV-B と付録 B に基づく説明用のタイムライン。数値は最大 7 次元の 1 つの行動グループに適用されます。</figcaption>
</figure>

4 トークンが利用可能になると、デコーダーはステップ 1–8 を返せます。後続のトークンを追加すると、最初の 8 ステップを変更せずに、追加のステップが利用可能になります。最初のトークンが到着した時点では、デコーダーは最初の潜在表現を構成する残りの段階をまだ待っています。

さまざまなロボット形態に対応するため、行動次元は最大 7 次元のグループに分割されます。データセットでアームが定義されている場合、論文ではアームごとにグループ化でき、ゼロパディングされた次元は再構成損失からマスクされます。14 次元の双腕ロボットでは、各グループが 14 トークンを生成し、デコードされた 2 つのグループを組み合わせて 32 の双腕ステップを作ります。LeRobot のデフォルトのトークナイザーでは、複数グループの行動はチャンク全体として到着します。ストリーミングは単一グループで利用できます。関節の順序、単位、制御モードは引き続き一致させる必要があります。

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/nat-vla/fig-02-action-dimensions.png" alt="A 17-dimensional action splits into three groups of up to seven dimensions, with zero padding in the last group" width="928" height="486" loading="lazy" />
  <figcaption><strong>異なる行動次元数に 1 つのトークナイザーを使用。</strong> NAT 論文の 4 ページにある図 2 から抜粋。17 チャネルは 7、7、3 のグループに分割されます。最後のグループはパディングによって 7 にそろえられます。</figcaption>
</figure>

## トークナイザーと VLA が学習すること {#training}

| 段階 | 学習信号 | 学習する内容 |
| --- | --- | --- |
| NAT トークナイザーの学習 | 正規化された行動チャンクの平均二乗再構成誤差 | 離散コードから数値軌道を復元する |
| NAT VLA のロボット事前学習 | NAT を固定し、LFM2-VL-450M を基盤として行動トークンを予測 | 画像、言語、ロボットの状態から行動表現を生成する |
| 対象へのファインチューニング | 対象ロボットとタスクのデモンストレーションを用いて VLA の学習を継続 | 対象の制御インターフェースに生成を適応させる |

トークナイザーのコーパスは、実機ロボット、シミュレーション、手持ちグリッパー、人間の手による 156 のデータセットに及びます。Universal NAT は、その動作データのうち約 49,000 時間分で学習されます。VLA は、SO-100/101、双腕 YAM、DROID を含む、7 種類のロボットによる約 1,843 時間の別の事前学習データを使用します。付録 A、B、F を参照してください。

LeRobot では、プロセッサがカメラ画像、タスク、名前付きのロボット設定、ビン分割された状態、制御モードをモデル入力に変換します。推論時には、VLA がアクショントークンを一つずつ生成し、固定された NAT デコーダが正規化されたアクションを復元し、後処理プロセッサが制御単位に戻します。学習時には、トークン化されたデモンストレーションのアクションが目標シーケンスとなります。

## リアルタイムチャンク化：連続するチャンクの接続 {#real-time-chunking}

ストリーミングは、**チャンク内**で最初のアクションを待つ時間を短縮します。リアルタイムチャンク化（RTC）は、**チャンクの境界**でも役立ちます。現在の計画が16ステップを実行するとします。ステップ9の直前に、古いチャンクのステップ9～16が実行されようとしている間に、新しいカメラ観測から推論を開始できます。

1. その8つのアクションを新しいチャンクの先頭に配置し、最後のアクションを繰り返して残りを埋め、先頭の4トークンをエンコードします。
2. それらのトークンを固定し、新しい観測から残りのトークンを生成します。この8つのアクションの実行は、引き続き古いチャンクが担当します。
3. プレフィックスの後のアクションに切り替えます。ロボットはすでにそれらのステップを実行しているため、プレフィックスは生成の条件として機能します。LeRobot の同期モードでは、この予測は重複する8ステップと新しい16ステップを含む24ステップを対象とします。

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/nat-vla/fig-03-token-prefix-rtc.png" alt="Gray marks steps already executed, magenta marks the frozen token prefix, and teal marks tokens generated from the new observation" width="1055" height="291" loading="lazy" />
  <figcaption><strong>固定プレフィックスによる2つのチャンクの接続。</strong> NAT 論文の4ページにある図3から切り抜いたものです。マゼンタは古いチャンクからまだ実行されていないアクションを示します。青緑は新しい観測から生成された後続部分を示します。</figcaption>
</figure>

量子化は非可逆であるため、プレフィックスは重複するアクションを近似的に再構成します。論文では、正規化されたアクションの絶対変化量の平均を用いて連続性を測定しています。付録の表 XVII では、RTC によりファインチューニング済みポリシーのチャンク間の変化量が **0.126** から **0.065** に低下し、同じチャンク内の隣接ステップ間では **0.031** でした。成功率は引き続きタスクで測定する必要があります。図3と付録 F を参照してください。

## 実験：成功率、レイテンシ、チャンク間の遷移 {#experiments}

### 学習対象外のロボット形態への転移 {#held-out-embodiments}

表 I では、評価用ロボットをトークナイザーの学習対象から除外し、ベンチマークのデモンストレーションで下流ポリシーを学習します。4つのベンチマークにおける平均は、NAT が **47.0%**、FAST が **43.4%** です。LIBERO-Long と RoboCasa では NAT が、Meta-World では FAST が、RoboMimic では OAT が上回っています。この比較では、グループあたり28トークンの標準 NAT を使用しています。VLA の実験では14トークンの Universal NAT を使用しています。

表 II では、人間の手の動きだけを使って NAT トークナイザーを学習すると、LIBERO-Long の成功率が **77.9%** から **74.4%** に変化します。どちらの場合も、下流ポリシーは LIBERO のデモンストレーションで学習します。これは、トークナイザーが手の動きだけから転移可能なアクション構造をどの程度学習できるかを測定するものです。

### 共通の手順による NAT VLA と FAST+ VLA の比較 {#nat-vla-and-fast-vla}

表 V では、共通のバックボーンとして LFM2-VL-450M を使用しています。アクショントークンを介して実行した場合、4つのシミュレーションベンチマークにおける平均成功率は **NAT が61.4%**、**FAST+ が37.4%** です。ベース VLM から NAT を直接ファインチューニングした場合は **54.9%** であるため、この手順ではロボットの事前学習によって **6.5ポイント**向上します。

表 VII では、Trossen AI Solo アームを使い、タオルをたたむ、はかりの電源を入れる、マーカーを容器に入れる、ブドウを皿に載せるというタスクを比較しています。各タスク10回の試行で、NAT の平均は **55%**、FAST+ は **35%** です。ブドウのタスクでは、NAT が **20%**、FAST+ が **70%** です。オフラインでのアクション誤差が小さくても、グリッパーが物体に手を伸ばす際に重大なずれが生じることがあります。

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/nat-vla/fig-06-real-robot-tasks.png" alt="Start and goal views for towel folding, turning on a scale, placing a marker in a bin, and placing grapes on a plate" width="1071" height="499" loading="lazy" />
  <figcaption><strong>Trossen AI Solo の実機評価。</strong> NAT 論文の6ページにある図6から切り抜いたものです。各ペアはタスクの開始時の場面と目標状態を示しています。</figcaption>
</figure>

### 19 ms が測定するものとフローマッチングの効果 {#latency-and-flow-matching}

| 表 VI の推論経路 | 最初のアクションが利用可能になるまで | チャンク全体が利用可能になるまで |
| --- | --- | --- |
| NAT トークン | 19.0 ms | 39.5 ms |
| FAST+ トークン | 97.5 ms | 97.5 ms |
| 実験的な NAT VLA フローマッチングエキスパート | 42.0 ms | 42.0 ms |

計測には RTX 4090、バッチサイズ1、CUDA Graphs を使用しています。NAT の最初の8ステップは4トークンから得られ、チャンク全体には14トークンを使用します。ロボットのエンドツーエンドの応答時間は、カメラ撮影、転送、制御ループにも依存します。

実験的なフローエキスパートにより、NAT VLA の平均はトークン経路の **61.4%** に対して **73.6%** に向上します。2つの LIBERO の信頼区間は重なっていますが、他のタスクでは差が大きくなっています。フローの実験では中間学習を追加し、学習手順も変更しているため、この比較は2つの学習・推論経路を対象としています。LeRobot が公開している `nat_vla` ポリシーでは、トークン経路を利用できます。セクション V と LeRobot の実装を参照してください。

## LeRobot との統合：LIBERO とロボットの設定 {#lerobot-integration}

これらのコマンドは LeRobot の main ブランチに準拠しています。LeRobot のソースをチェックアウトした環境に追加の依存関係をインストールし、公式の LIBERO サンプルを使ってデータの読み込み、ファインチューニング、評価を確認します。

```bash
pip install -e ".[nat_vla,training,libero]"

lerobot-train \
  --policy.type=nat_vla \
  --policy.setup="single franka robotic arm in libero" \
  --policy.control_mode="delta end-effector pose" \
  --policy.repo_id="${HF_USER}/nat_vla_libero" \
  --policy.push_to_hub=false \
  --dataset.repo_id=lerobot/libero \
  --batch_size=64 \
  --steps=50000 \
  --output_dir=outputs/nat_vla_libero

lerobot-eval \
  --policy.path=outputs/nat_vla_libero/checkpoints/last/pretrained_model \
  --env.type=libero \
  --env.task=libero_spatial
```

まず `HF_USER` に Hub のユーザー名を設定します。24 GB の GPU では、公式ガイドは `--batch_size=16 --accelerator.gradient_accumulation.steps=4 --steps=200000` を使用しています。4つのマイクロバッチを累積することで、実効バッチサイズを64に保ちます。`--steps` はマイクロバッチを数えるため、ステップ数は増加します。この例では1つのスイートを評価します。論文の合同実験では、4つの異なるベンチマークを使用しています。

| 統合時の項目 | 確認事項 |
| --- | --- |
| 正規化 | アクションには `min` と `max` が必要です。状態にはデフォルトで `q01` と `q99` を使用します。統計値をデータセットとチェックポイントに合わせてください。 |
| 初期化と読み込み | `--policy.type=nat_vla` はベースモデルから開始します。`--policy.path` は保存済みのポリシーとそのプロセッサを読み込みます。 |
| ロボットの設定 | カメラキー、状態フィールド、アクションの順序、単位を一致させます。データとハードウェアを表すように `setup` と `control_mode` を設定します。 |
| 同期 RTC | デフォルトのトークナイザーでは、`n_action_steps=16` と `rtc_steps=8` は `rtc_steps <= n_action_steps <= chunk_size - rtc_steps` を満たします。アクションは最大7次元です。 |
| 非同期またはリモート RTC | 実行時には、推論の遅延を補うために残りのアクションから有効なプレフィックスを使用します。実行ホライズンはそのプレフィックスを収容できる必要があります。RTC のデプロイガイドを参照してください。 |

実機へのデプロイには、対象ロボットでファインチューニングしたチェックポイントを使用してください。公式サンプルでは SO-100 を使用しています。reBot または SO101 では、カメラキー、データセットのアクションの意味、ドライバーが一致していることを確認してください。ベースモデルのモデルカードには、重みのライセンスとして LFM Open License v1.0 が記載されています。LeRobot との統合には Apache 2.0 が適用されます。

## 要点と限界 {#takeaways}

NAT は、プレフィックスを時間軸に沿ってデコードできるようにアクショントークンを配置します。最初のアクションまでの時間は、ストリーミングの効果を測る指標です。チャンク間の変化の大きさは、連続性に対する RTC の効果を測ります。タスクの成功率は、ポリシーが意図した動作を実際に達成するかどうかを測ります。

デフォルトのチェックポイントは、各グループを固定のホライズンとトークン数で表現します。ストリーミングとトークンプレフィックス RTC は、アクションの次元をどのようにグループ化するかに依存します。精密な接触を伴うタスクは、引き続き精度とフィードバック頻度の影響を受けやすいものです。対象ロボットで評価し、レイテンシ、チャンク間の遷移、タスクの成功率をそれぞれ報告してください。

</div>
