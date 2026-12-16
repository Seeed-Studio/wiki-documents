---
description: "reComputer J501 での pi0.5 推論を紹介します。上流の Orin リファレンスでは FlashRT INT8 のフレームキャッシュにより約 12 Hz、JetPack 7.2 でのローカル測定では BF16 で 5.80 Hz を達成し、PKU の最適化パイプラインとも比較します。"
title: reComputer J501 で FlashRT を使用して pi0.5 を高速化
keywords:
  - reComputer J501
  - Jetson AGX Orin
  - JetPack 7.2
  - FlashRT
  - pi0.5
  - Jetson-Pi
  - フィジカル AI
image: https://files.seeedstudio.com/wiki/other/faster-pi-0.5-cover.png
slug: /accelerate_pi05_flashrt_recomputer_j501
last_update:
  date: 12/14/2026
  author: Dayu
createdAt: '2026-12-12'
updatedAt: '2026-12-12'
---

# reComputer J501 で FlashRT を使用して π0.5 を高速化

![FlashRT を使用した reComputer J501 での pi0.5 の高速化](https://files.seeedstudio.com/wiki/other/faster-pi-0.5-cover.png)

ロボット上で視覚・言語・行動モデルを実行する場合、推論の遅延が実用上の制約となります。新しい行動チャンクは、シーンの状況が変わらないうちに届く必要があるためです。このガイドでは、北京大学の **Jetson-Pi プロジェクト**を参考に、**FlashRT** を推論エンジンとして使用し、**JetPack 7.2 を搭載した reComputer J501 に π0.5 をデプロイ**します。

ここで紹介する最もスループットの高い構成は、**フレーム間のプレフィックスキャッシュを使用する FlashRT INT8 で、上流の AGX Orin リファレンスでは毎秒約 12 回のモデル呼び出し**を達成しています。PKU が公開した Orin の結果と比較すると、**374.5 ms の最適化パイプラインの約 4.49 倍**、または**より新しい 271.1 ms の時間キャッシュ／GEMM 調整済みの結果の約 3.25 倍**のスループットです。これらの比率は別々に報告された結果を比較したものであり、キャッシュを使用する構成では呼び出しを 1 回おきに視覚情報を再利用します。

このガイドでは、相互に補完する 2 つの方法を紹介します。**上流のリファレンスによる `cache_frames=2` の INT8 で約 12 Hz**、および **AGX Orin 64GB / JetPack 7.2 でローカル測定した `cache_frames=1` の BF16 で 5.80 Hz** です。後者は修復済みのタスク重みを使用し、呼び出しごとに視覚プレフィックスを更新して、**P50 で 172.39 ms** を達成しています。過去にローカルで実行したフレーム間再利用なしの INT8 では、**P50 で 126.8 ms**、すなわち **7.89 Hz** を達成しました。12 Hz モードはこの JetPack 7.2 環境ではまだ再現されていません。172.39 ms は、引用した最速の構成ではなく、検証済みの BF16 動作条件を示しています。

デプロイ対象は、**Jetson AGX Orin 32GB または 64GB** モジュールを搭載できる **reComputer J501 Classic、Robotics、Mini の各製品群**です。ロボットに適した筐体とインターフェースを選択してください。以下の測定結果は 64GB デバイスを対象としており、32GB モデルで同等の性能やメモリ容量への適合性を保証するものではありません。

<div class="table-center">
  <table class="table-nobg">
    <thead>
      <tr class="table-trnobg">
        <th class="table-trnobg">reComputer Classic J501</th>
        <th class="table-trnobg">reComputer Robotics J501</th>
        <th class="table-trnobg">reComputer Mini J501</th>
      </tr>
    </thead>
    <tbody>
      <tr class="table-trnobg">
        <td class="table-trnobg"><img alt="reComputer Classic J501" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/100006184-gallery_img_1.jpg" style={{width:260, height:'auto'}} /></td>
        <td class="table-trnobg"><img alt="reComputer Robotics J501" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/hardware_overview.png.jpg" style={{width:260, height:'auto'}} /></td>
        <td class="table-trnobg"><img alt="reComputer Mini J501" src="https://files.seeedstudio.com/wiki/recomputer_mini_j501_wifi_module_installation/reComputer-Mini-J501_WiFi_installation_picture_08.png" style={{width:260, height:'auto'}} /></td>
      </tr>
      <tr class="table-trnobg">
        <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Classic-J5012-p-6881.html" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={'4'}>購入する 🖱️</font></span></strong></a></div></td>
        <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Robotics-J5012-with-GMSL-extension-board-p-6682.html" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={'4'}>購入する 🖱️</font></span></strong></a></div></td>
        <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Mini-J5012-with-GMSL-Extension-p-6878.html" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={'4'}>購入する 🖱️</font></span></strong></a></div></td>
      </tr>
    </tbody>
  </table>
</div>

ソース、デプロイスクリプト、サンプル入力、ベンチマーク記録は [Jetson-pi0.5_faster](https://github.com/jjjadand/Jetson-pi0.5_faster) で入手できます。ロボットを接続せずにモデル単体の推論を再現し、その後、オプションの reBot アダプターを使用して実機にデプロイできます。

## Jetson-Pi から FlashRT パイプラインへ

現在 **EagleVLA** にリダイレクトされる [Jetson-Pi](https://github.com/PKU-SEC-Lab/Jetson-Pi) と、その [EagleVLA-Edge ランタイム](https://github.com/PKU-SEC-Lab/EagleVLA-Edge) は、機体上での VLA 推論と、グラフの再利用、GPU 常駐の中間バッファー、行動エキスパートの最適化の有用性を実証しています。これらは本取り組みのリファレンスプロジェクトと、公開済みの性能比較の基準を提供します。

測定した実装では、**SM87 向けの FlashRT ネイティブ PyTorch/CUDA フロントエンド**を使用し、変換済みの safetensors チェックポイントを直接読み込みます。EagleVLA-Edge は FlashRT 経由で呼び出せる GGUF プロバイダーも提供していますが、ここでのベンチマークではネイティブフロントエンドを使用します。非同期の EagleVLA 制御アルゴリズムは、このデプロイの同期的な行動チャンクループには含まれません。

**BF16 方式 — ローカル測定で 5.80 Hz。** 各呼び出しで現在の画像を処理し、視覚プレフィックスを更新します。

![視覚情報を毎回エンコードする FlashRT BF16 の技術方式：ローカル測定で P50 172.39 ms、5.80 Hz](https://files.seeedstudio.com/wiki/other/technical-route-5.8hz.png)

**INT8 フレームキャッシュ方式 — 上流リファレンスで約 12 Hz。** 完全な呼び出しと、直前の視覚プレフィックスを再利用する呼び出しを交互に実行します。このスループットは JetPack 7.2 上でローカルには再現されていません。

![フレーム間で視覚プレフィックスを再利用する FlashRT INT8 の技術方式：上流リファレンスで約 12 Hz](https://files.seeedstudio.com/wiki/other/technical-route-12hz.png)

2 つの RGB 視点と自然言語の指示がモデルへの入力となります。SigLIP が前方と手首の画像をエンコードし、PaliGemma が視覚・言語プレフィックスを構築した後、行動エキスパートが 10 ステップのフローマッチングを実行して行動チャンクを予測します。実演した Orange Rack タスクでは、各チャンクに 6 つのアーム関節と 1 つのグリッパーに対する 10 個の行動が含まれます。

FlashRT は、専用の CUDA カーネル、融合演算、永続的な GPU バッファー、**CUDA Graph の再生**によってオーバーヘッドを削減します。視覚・言語プレフィックスは 10 ステップのノイズ除去中に再利用されます。2 つの方式はモデル呼び出し間の処理が異なります。**`cache_frames=1` の BF16** は毎回現在の画像からプレフィックスを再計算する一方、**`cache_frames=2` の INT8** は完全な推論呼び出しと、直前のプレフィックスを使用するデコーダー呼び出しを交互に実行します。どちらも**視覚層 27 層**、**`vision_pool_factor=1`**、**ノイズ除去 10 ステップ**を維持します。キャッシュ方式は視覚エンコードの深さを減らすのではなく、実行頻度を減らします。

AGX Orin は Ampere **SM87** アーキテクチャを使用し、ネイティブの FP8 Tensor Core を搭載していません。FlashRT はこのアーキテクチャで **BF16 と INT8** の方式を提供します。修復済みチェックポイントは元のモデルとの照合が行われているため、付属のタスクアダプターでは BF16 がデフォルトです。INT8 は、約 12 Hz のキャッシュモードを含め、このガイドで紹介するより高スループットの動作条件を提供します。以前の INT8 テストでは当時のタスク重みを使用し、行動に大きな偏差が見られました。修復済み重みを使用した同等の INT8 検証はまだ行われていません。

チェックポイントの変換も同様に重要です。付属のコンバーターは、アテンション出力射影の LoRA マージを修正します。元の 2 段階の演算ではアテンションヘッド間で合計するため、`W[n] + A[n] @ sum_m(B[m])` が必要です。ヘッドごとの `A[n] @ B[n]` マージでは、ヘッド間の寄与が失われます。影響を受けた 36 個の射影を修復した結果、記録された入力とシードにおいて、変換後の HF FP32 と元の JAX FP32 の行動の最大差は **0.001602°** に減少しました。FlashRT BF16 と元の JAX BF16 の差は、記録された 3 つのノイズシードでそれぞれ最大 **0.299° / 0.406° / 0.615°** でした。これらの確認は、それらの入力における変換の一貫性を示すものであり、タスクの成功率を示すものではありません。

## J501 を準備して推論を実行する

まず、[お使いの reComputer に適した JetPack イメージ](/ja/flash/jetpack_to_selected_product/)を用意します。テストしたデバイスの環境は次のとおりです。

| コンポーネント | 検証済みの構成 |
| --- | --- |
| モジュール | Jetson AGX Orin 64GB、SM87 |
| JetPack / Jetson Linux | 7.2-b187 / L4T 39.2.0 |
| OS / Python | Ubuntu 24.04.4 / Python 3.12.3 |
| システムの CUDA ツールキット | 13.2.78 |
| PyTorch | 2.8.0、CUDA 12.9 でビルド |
| FlashRT | リビジョン `66df522c`、および公開済みのローカルパッチ |
| CUTLASS | 4.4.2 |
| 電力モード / CPU ガバナー | MAXN / schedutil |

システムの CUDA ツールキットと PyTorch の CUDA バージョンは、意図的に別々に記載しています。動作環境では、システムの CUDA 13 ツールキットとともに、PyTorch 用の CUDA 12 ランタイムライブラリを提供します。リポジトリの環境スクリプトがそれらのライブラリパスを設定します。これらのパスを設定せずに Python バイナリを呼び出すと、`libcudart.so.12` が見つからないというエラーが発生する場合があります。

リソースをクローンし、バージョンを固定したソースツリーを準備します。

```bash
git clone --recurse-submodules https://github.com/jjjadand/Jetson-pi0.5_faster.git
cd Jetson-pi0.5_faster
bash scripts/prepare_source.sh
```

Python 3.12 と JetPack CUDA ツールキットがインストールされた aarch64 システムで、環境を準備します。

```bash
sudo apt-get update
sudo apt-get install -y python3-venv python3-dev build-essential cmake git curl
python3 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip setuptools wheel
python -m pip install -r environment/torch-requirement.txt
python -m pip install -r environment/runtime-requirements.txt
source scripts/env.sh

python -c 'import torch; print(torch.__version__, torch.version.cuda); print(torch.cuda.get_device_properties(0))'
bash scripts/build_orin.sh
```

PyTorch の要件は、SHA-256 がテスト済みのインストールと一致する公開 aarch64 wheel を正確に指定しています。ビルドスクリプトは **`GPU_ARCH=87`** を選択し、CUTLASS 4.4.2 を使用して、アクティブな Python インタープリターで BF16 アテンションカーネルをビルドします。また、PaliGemma トークナイザーをアップストリームのホストからダウンロードします。既存のデバイスとランタイムは検証済みですが、この記事のためにすべての依存関係をクリーンインストールし直してはいません。パッケージ一覧とビルドの詳細については、リポジトリの[環境に関する注記](https://github.com/jjjadand/Jetson-pi0.5_faster/blob/main/docs/environment.md)を参照してください。

`model.safetensors`、`config.json`、および対応する `norm_stats.json` を含む、FlashRT 互換の π0.5 チェックポイントディレクトリを用意します。リポジトリには、修正済みの OpenPI LoRA 変換スクリプトと Orange Rack のメタデータが含まれています。**約 13 GB のタスク固有の重みファイルと元の学習データセットは GitHub に含まれていない**ため、このタスクの結果を正確に再現するには、それらのタスク用の重みが必要です。[モデル準備ガイド](https://github.com/jjjadand/Jetson-pi0.5_faster/blob/main/docs/models.md)には、それらのハッシュと、独自の互換チェックポイントを変換する方法が記載されています。EagleVLA の GGUF ファイルを、このネイティブ safetensors フロントエンドに直接渡すことはできません。

チェックポイントの準備ができたら、動作条件を選択します。以下のコマンドは、保存済み画像を使用して **5.80 Hz の BF16 経路**を再現します。**約 12 Hz の INT8／キャッシュ経路**では、性能セクションにある別のコマンドを使用し、精度を明示的に上書きして `--cache-frames 2` を指定します。保存済み画像のベンチマークを次のように開始します。

```bash
source .venv/bin/activate
source scripts/env.sh
export CHECKPOINT=/absolute/path/to/your/pi05_checkpoint
bash scripts/run_benchmark.sh
```

このコマンドは、付属の前方画像と手首画像を使用し、モデルを 8 回ウォームアップしてから 15 回の呼び出しを計測し、個々のレイテンシーを `results/local-benchmark.json` に保存します。カメラや CAN デバイスには接続しません。ベンチマークでは、**`chunk_size=10`**、**10 回のノイズ除去ステップ**、**BF16**、**CUDA Graph**、**`cache_frames=1`** を明示的に設定します。保持されている変換メタデータには 50 アクションのデフォルト値が含まれているため、この設定は重要です。別のモデルでは、結果を比較する前に、そのモデルのプロンプト／状態の規約とアクションホライズンも一致させてください。

![Orange Rack タスク用に保存された実際の前方カメラと手首カメラの入力画像](https://files.seeedstudio.com/wiki/other/camera-inputs.png)

## 性能と最高スループットの構成

以下の動作条件では、**2 つのカメラ視点、全 27 の視覚層、プーリング係数 1、10 回のノイズ除去ステップ**を維持しています。数値精度と、呼び出しごとに視覚プレフィックスを更新するかどうかが異なります。

| 動作条件 | レイテンシー | モデル呼び出しのスループット | 根拠 |
| --- | --- | --- | --- |
| **INT8 + フレーム間のプレフィックス再利用、`cache_frames=2`** | **フル時約 127 ms／キャッシュ時約 39 ms** | **約 12 Hz** | 引用した構成の中で最高のスループット。FlashRT アップストリームの Orin 参考値であり、ローカルの JetPack 7.2 で再測定したものではない |
| INT8、呼び出しごとにプレフィックスを更新、`cache_frames=1` | P50 124 ms | 約 8 Hz | FlashRT アップストリームの Orin 参考値 |
| INT8、呼び出しごとにプレフィックスを更新、`cache_frames=1` | **P50 126.8 ms／P95 136.5 ms** | **7.89 Hz**、P50 の逆数 | 2026 年 11 月 9 日のローカル過去記録。当時のチェックポイント、ランダム画像、ウォームアップ 8 回／計測対象の呼び出し 15 回 |
| BF16、呼び出しごとにプレフィックスを更新、`cache_frames=1` | **P50 172.39 ms／P95 172.85 ms** | **5.80 Hz**、P50 の逆数 | 修復済みタスク用重みを使用した 2026 年 12 月 14 日のローカル再測定 |

**最速モードの仕組み。** INT8 W8A8 は、Orin の SM87 Tensor Core で対応する行列演算を高速化します。`cache_frames=2` では、ある呼び出しで視覚言語プレフィックスを計算し、次の呼び出しではアクションデコーダーを実行しながらそのプレフィックスを再利用します。これによりエンコーダーの処理を削減できますが、2 回目の予測では直前のフル呼び出しの視覚情報を使用します。毎秒 12 回、新たにエンコードされたカメラ観測を得られるわけではありません。

特定のリビジョンに固定された [FlashRT Orin デプロイガイド](https://github.com/flashrt-project/FlashRT/blob/66df522cf0fb04a47972f4420e22651f592689c5/docs/deployment_orin.md)では、**12.2 Hz** と報告されています。丸められたフル時／キャッシュ時の計測値からは `2 × 1000 / (127 + 39) ≈ 12.05 Hz` となるため、この記事では **約 12 Hz** を使用します。39 ms はキャッシュを使用した呼び出しの値であり、新しい画像を使った完全な推論の値ではありません。このアップストリームガイドでは、テスト環境として JetPack 6.x／CUDA 12.6 が挙げられています。キャッシュを使用した結果は、ここでのローカル JetPack 7.2 環境では再現されていません。

**最高スループットモードの評価。** 上記の手順でリソースリポジトリをビルドした後、ロボットを接続せずにアップストリームのスタンドアロンベンチマークを実行します。`CHECKPOINT` に互換モデルを設定し、`scripts/env.sh` の BF16 デフォルト値を明示的に上書きします。

```bash
source .venv/bin/activate
source scripts/env.sh
export CHECKPOINT=/absolute/path/to/your/pi05_checkpoint

export FVK_PI05_RTX_FORCE_BF16=0
export FVK_PI05_RTX_FORCE_INT8=1
export FVK_PI05_RTX_INT8_ENCODER_ONLY=0
export FVK_PI05_RTX_INT8_DECODER_ONLY=0

python work/FlashRT/examples/orin/bench_pi05.py \
  --checkpoint "$CHECKPOINT" \
  --num-views 2 --pool 1 --layers 27 --steps 10 \
  --cache-frames 2 --warmup 8 --reps 100
```

CUDA Graph はデフォルトで有効です。このアップストリームスクリプトは合成画像とフロントエンドのデフォルトのアクションチャンクサイズを使用します。これは、`chunk_size=10` を明示的に設定する保存済み画像用ドライバーとは別のベンチマークです。結果を解釈する前に、出力されたアクションの形状を確認し、チェックポイントが想定するホライズンに合わせてください。呼び出しごとにプレフィックスを更新する対応する INT8 実行には、`--cache-frames 1` を使用します。リポジトリの BF16 デフォルト値を復元するには、`source scripts/env.sh` を再度実行します。

フル呼び出しとキャッシュ呼び出しを交互に行う場合、全体のスループットは **計測対象の呼び出し回数を合計経過時間で割って**求めます。アップストリームスクリプトは P50 の逆数による周波数を出力しますが、2 種類のモードが混在するこのレイテンシー分布では、全体のスループットを示す信頼できる指標ではありません。また、記録されたアダプターでは、推論のたびに `set_prompt()` を呼び出すとプレフィックスキャッシュのカウンターがリセットされるため、`cache_frames` の設定だけを変更しても、スタンドアロンで得られるキャッシュの効果がロボットのループで自動的に再現されるわけではありません。

**精度とタスクの検証。** 当時の Orange Rack の重みを使用した過去の INT8 テストでは、参照モデルに対するアクションの最大差は約 **26.9°～39.6°** でした。修復済みチェックポイントでは、同等の INT8 一致性チェックは行われていません。アップストリームのキャッシュ経路におけるコサインスコア 0.991 は、そのテストシーケンスに適用されるものであり、このタスクの正確性を保証するものではありません。BF16 は引き続き、このタスクで数値的に検証されたデプロイ経路です。INT8 とフレーム間の再利用は、実機で実行する前に、対応する参照アクションと代表的なシーンを用いて評価すべき性能重視の構成です。

**FlashRT の 3 つの動作条件すべてにおけるスループット。** 以下の比較には、キャッシュを使用した INT8 の参考値、キャッシュを使用しない過去の INT8 測定値、最新の BF16 再測定値に加え、PKU の単純なパイプラインと最適化済みパイプラインを含めています。単一モードの測定では Hz は P50 レイテンシーの逆数であり、キャッシュを交互に使用するモードでは報告された全体のモデル呼び出し頻度です。

![キャッシュを使用した INT8 の約 12 Hz、過去の INT8 の 7.89 Hz、測定された BF16 の 5.80 Hz、および PKU の最適化済みベースラインを含む Orin のポリシースループット比較](https://files.seeedstudio.com/wiki/other/latency-comparison.png)

| Orin の実装 | 計測の基準 | モデル呼び出し回数／秒 | データソース |
| --- | --- | ---: | --- |
| 単純な π0.5 | P50 1420.8 ms | 0.70 | PKU EagleVLA-Edge の公開参考値 |
| グラフ再利用、GPU バッファー／KV、ループ展開 | P50 374.5 ms | 2.67 | PKU の表における以前の最適化段階 |
| 時間キャッシュと GEMM の追加チューニング | P50 271.1 ms | 3.69 | 更新された PKU の結果、2026 年 12 月 14 日に確認 |
| FlashRT BF16、プレフィックスを更新、修復済みタスク用重み | P50 172.39 ms | **5.80** | 2026 年 12 月 14 日のローカル再測定 |
| FlashRT INT8、プレフィックスを更新、当時の重み | P50 126.8 ms | **7.89** | 2026 年 11 月 9 日のローカル過去測定 |
| **FlashRT INT8、フル呼び出しとキャッシュ呼び出しを交互に実行** | **約 127／39 ms、呼び出しあたりの平均は約 83 ms** | **約 12** | **FlashRT アップストリームの Orin 参考値。ローカルの JetPack 7.2 で再測定したものではない** |

**PKU の最適化済みパイプラインとの比較。** 約 12 Hz のキャッシュを使用した INT8 は、PKU の **374.5 ms** のグラフ／バッファー／KV／ループ展開を用いた実装の P50 の逆数による頻度の **4.49 倍**、より新しい **271.1 ms** の時間キャッシュ／GEMM をチューニングした実装の **3.25 倍**です。**17.05 倍**という比率は、PKU の **1420.8 ms の単純な実装**にのみ当てはまります。これは、Physical Intelligence の公式 OpenPI Orin ベンチマークに対して測定された高速化率ではありません。

| PKU Orin ベースライン | ベースラインの頻度、P50 の逆数 | ローカル BF16 5.80 Hz／ベースライン | アップストリームのキャッシュ使用 INT8 約 12 Hz／ベースライン |
| --- | ---: | ---: | ---: |
| 単純な実装、1420.8 ms | 0.70 Hz | 8.24 倍 | **17.05 倍** |
| 最適化済みパイプライン、374.5 ms | 2.67 Hz | 2.17 倍 | **4.49 倍** |
| 時間キャッシュ／GEMM の追加チューニング、271.1 ms | 3.69 Hz | 1.57 倍 | **3.25 倍** |

比率の計算には、丸める前のベースラインの頻度と、キャッシュモードの 12 Hz を使用しています。チェックポイント、アクションホライズン、ランタイムのバージョン、システム構成、電力条件は、各ソース間で統一されていません。特に、**83 ms は異なる 2 種類の呼び出しにわたる平均時間であり、新しいフレームを使用した場合の P50 レイテンシーではありません**。外部ベースラインの値は、[PKU ランタイムの性能表](https://github.com/PKU-SEC-Lab/EagleVLA-Edge#performance-on-rtx-4090-jetson-orin-and-thor)から引用しています。

**計測プロファイルの読み方。** 以下の左側のパネルには、ローカルで実際に測定した 15 個の BF16 サンプルが含まれています。右側のパネルは、FlashRT が公開した丸め済みの計測値を使用して、フル呼び出しとキャッシュ呼び出しのサイクルを示しています。**2 回の予測で 127 ms + 39 ms = 166 ms** となり、サイクルを繰り返した場合は **約 12 Hz** に相当します。これは計測時間の模式図であり、ローカルで測定した INT8 のトレースではありません。プロットできるローカルのキャッシュモードのサンプル系列や P95 はまだありません。

![タイミングプロファイル：5.80 Hz のローカル BF16 実測サンプル15件と、約12 Hz を示すアップストリームの INT8 フル／キャッシュ済みサイクル](https://files.seeedstudio.com/wiki/other/latency-samples.png)

ローカル BF16 テストは、修復済みの Orange Rack チェックポイントと上記の保存済み入力ペアを使用して、**2026年12月14日**に実施しました。初期化とウォームアップの後、返されたアクションの実体化を含むモデル推論の実経過時間を測定しました。

| 測定項目 | ローカル BF16、毎回新しいプレフィックス | アップストリーム INT8、プレフィックスを交互に再利用 |
| --- | --- | --- |
| 呼び出しごとのレイテンシ | **P50 172.39 ms / P95 172.85 ms** | **フル約127 ms / キャッシュ済み約39 ms**、ローカルの P50/P95 はなし |
| レート | **5.80 Hz**、ローカル P50 の逆数 | **約12 Hz**、モデル呼び出し全体 |
| 視覚プレフィックスの更新 | 毎回 | 1回おき、毎秒12回の呼び出しで毎秒約6回更新 |
| 測定記録 | ウォームアップ8回 / 測定15回、最小172.20 ms | アップストリームの概要、ローカルのキャッシュ済みタイミング系列はなし |
| 出力ホライズン | 明示的に **10 × 7 アクション** | アップストリームのフロントエンドのデフォルト、比較前に形状を確認 |

[BF16 の生サンプル](https://github.com/jjjadand/Jetson-pi0.5_faster/blob/main/results/bf16_20261214.json)と[以前の BF16 結果](https://github.com/jjjadand/Jetson-pi0.5_faster/blob/main/results/fixed_benchmark_20261114.json)は、リソースリポジトリに保存されています。以前の修復済み重みを使用した実行では P50 が192.42 ms でしたが、最新の172.39 ms との差を単一の最適化によるものとは特定していません。

カメラ撮影、CAN 通信、アクション実行、モデルの起動は、これらのモデルのタイミング測定には含まれていません。**5.80 Hz も約12 Hz も、モーターのコマンドレートやカメラの FPS ではありません。** モデルを1回呼び出すたびに、コントローラーが時間をかけて実行するアクションチャンクが生成されます。キャッシュを使用する方式では、さらに1回おきの呼び出しで前回の視覚プレフィックスを再利用します。過去のロボット実行では、チャンクの実行設定が20 Hz であったにもかかわらず、20.04秒間に292アクション、約14.57 Hz で送信されました。これらの記録では、アクションあたりのエネルギーやタスクの成功は測定されておらず、ローカルの15サンプルではまれに発生するテールレイテンシの特性を把握できません。

## ポリシーをロボットに接続する

付属の Orange Rack アダプターは、**BF16 で毎回新しいプレフィックスを使用する方式**による reBot B601-RS との統合を示しています。約12 Hz の INT8 キャッシュ済みベンチマークは別の動作条件です。記録されたロボットループでは、反復ごとに `set_prompt()` でキャッシュをリセットするため、このベンチマークのレートは実機ループで確認された結果ではありません。フロントカメラと手首カメラのリアルタイム RGB フレームはモデルの入力サイズに前処理されます。コントローラーは実際の関節角度を読み取り、チャンクを予測し、学習時の規約に従ってデコードして、CAN 経由で MIT モーター SDK により目標値を送信します。

このチェックポイントでは、モデルの最初の6つの出力は**推論時に取得した実際のエンコーダー姿勢**を基準とするコマンド空間の差分であり、グリッパーの出力は絶対値です。チャンク内のすべてのアクションは、同じ固定された姿勢を基準として使用します。各差分を更新済みの関節姿勢に加算すると、意図しない動きが累積します。ポリシーはタスクのみを記述したテキストプロンプトで学習されているため、デプロイ時に学習中には存在しなかった状態トークンを追加しません。

オプションのロボット用依存関係をインストールし、カメラと CAN の設定を確認したら、リポジトリの読み取り専用の事前チェックを使用します。

```bash
python -m pip install motorbridge==0.5.6 PyYAML
export CHECKPOINT=/path/to/hf_orange_rack_640_fresh_20261102_lora_headfix_20261114
export REBOT_CONFIG="$PWD/robot/rebot_control/config/rebotarm_rs.yaml"
export FRONT_DEVICE=/dev/video0
export WRIST_DEVICE=/dev/video2
bash scripts/run_preflight.sh
```

事前チェックでは、モーターを有効にしたり動作目標を送信したりせずに、カメラとエンコーダーを読み取り、最初に予測されたチャンクを確認して診断結果を保存します。完全版のアダプターには、起動時のチェックと明示的な動作確認が引き続き備わっています。記録された統計的なアクション範囲はタスク固有のものであり、軌道の衝突チェックに代わるものではありません。また、最初のチャンクがチェックに合格しても、タスクの成功が保証されるわけではありません。推論から実機での実行に移る前に、[ロボット統合に関する注意事項](https://github.com/jjjadand/Jetson-pi0.5_faster/blob/main/docs/robot-integration.md)に従ってください。

このプロジェクトは、[Physical Intelligence の OpenPI](https://github.com/Physical-Intelligence/openpi)、[PKU Jetson-Pi / EagleVLA](https://github.com/PKU-SEC-Lab/EagleVLA)、[EagleVLA-Edge](https://github.com/PKU-SEC-Lab/EagleVLA-Edge)、[FlashRT](https://github.com/flashrt-project/FlashRT)を基盤としています。[リソースリポジトリ](https://github.com/jjjadand/Jetson-pi0.5_faster)には、デプロイされたソースのリビジョン、ローカルでの変更、変換の検証結果、タイミング記録が保存されており、結果の各部分を個別に確認できます。

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。ご質問、ディスカッション、問題の報告にご利用いただける複数のサポート窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
