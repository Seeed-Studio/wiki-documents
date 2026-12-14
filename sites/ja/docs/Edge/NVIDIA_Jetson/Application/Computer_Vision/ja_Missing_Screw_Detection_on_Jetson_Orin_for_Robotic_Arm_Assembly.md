---
title: Jetson Orin によるロボットアーム組み立て時のネジ欠落検出
description: "1台の PoE カメラと NVIDIA Jetson Orin NX が、姿勢推定、フル解像度の切り出し、複数フレームの投票を用いてロボットアームの52か所のネジ位置を検査する方法を紹介します。"
keywords:
  - NVIDIA Jetson Orin NX
  - ネジ欠落検出
  - 産業用外観検査
  - TensorRT
  - YOLOv8-Pose
  - reComputer Industrial J4012
tags:
  - Computer Vision
  - Industrial
  - TensorRT
  - Jetson
  - reComputer
slug: /jetson/industrial-screw-inspection
draft: false
image: https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/assembly-inspection-cover.gif
last_update:
  date: 12/09/2026
  author: zibo
createdAt: '2026-12-08'
updatedAt: '2026-12-08'
url: https://wiki.seeedstudio.com/ja/jetson/industrial-screw-inspection/
---

# Jetson Orin によるロボットアーム組み立て時のネジ欠落検出

<img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/assembly-inspection-cover.gif" alt="Animated inspection screen showing the live SO-ARM, a magnified screw position, and a prompt to tilt the arm for a clearer view." width={960} height={494} style={{display: 'block', maxWidth: '100%', height: 'auto'}} />


## はじめに

白い SO-ARM ロボットアームを組み立て作業台から出荷する前に、片面26本ずつ、計52本の小さなネジを確認する必要があります。明るい作業灯の下では白いプラスチックの反射が生じ、何十台も検査した後ではネジの欠落を見落としやすくなります。複数のカメラを備えた大型検査装置は少量生産用の作業台には場所を取りすぎるため、既存のテーブルに1台の PoE カメラと **NVIDIA Jetson Orin NX を搭載した reComputer Industrial J4012** を追加しました。

作業者はアームをテーブルに置き、システムに片面を検査させた後、裏返してもう片面を検査するだけです。Jetson 上の **AI 支援外観検査**パイプラインが各ネジ穴を自動的に検出し、複数のフレームにわたってフル解像度で検査します。参照データの再生では、最初の穴が約1秒で確認されます。

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/operator-workflow-wide.webp">
    <picture>
      <source media="(max-width: 600px)" srcSet="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/operator-workflow-mobile.webp" />
      <img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/operator-workflow-wide.webp" alt="Three views of the SO-ARM inspection: place the arm on the bench, check the first side with a screw close-up, then turn it over. The final panel shows 52/52." width={960} style={{display: 'block', maxWidth: '100%', height: 'auto'}} />
    </picture>
  </a>
</figure>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Industrial-J4012-p-5684.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
  </a>
</div>

## 前提条件

- JetPack 6.2.1 を搭載した **[reComputer Industrial](https://www.seeedstudio.com/reComputer-Industrial-J4012-p-5684.html)**（この事例で使用したバージョン）
- PoE 対応産業用カメラ1台
- 検査画面をリアルタイムで表示するための HDMI モニター

## ハードウェアの接続
:::note
reComputer Industrial の `LAN1` は、1本の Ethernet ケーブルで PoE 給電と映像伝送に標準対応し、`LAN2` はローカルネットワークに接続します。
:::

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/hardware-connections.webp"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/hardware-connections.webp" alt="SO-ARM inspection bench showing the camera’s PoE jack and the reComputer Industrial J4012 connections for LAN1 with PoE, HDMI display output and DC power input." width={960} style={{maxWidth: '100%', height: 'auto'}} /></a>
</figure>

## 技術アーキテクチャ

<figure style={{margin: '1.25rem 0', overflowX: 'auto'}}>
  <a style={{display: 'block', minWidth: 740}} href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/screw-inspection-architecture-v3.svg"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/screw-inspection-architecture-v3.svg" alt="The PoE camera feeds a live preview and a Jetson Orin NX inspection path. YOLO locates holes, full-resolution crops are checked and classified, and votes across frames update the operator display." width={1040} height={310} style={{display: 'block', width: '100%', minWidth: 740, height: 'auto'}} /></a>
</figure>

1台の PoE カメラが、Jetson Orin 上のライブプレビューと検査パイプラインの両方に映像を供給します。パイプラインは各ネジ穴の位置を特定し、複数のフレームにわたって画像を検査して、ライブ映像とともに結果を表示します。

### 1. フレームの取得とライブプレビュー

ローカルのフレームサービスが PoE カメラの H.265 RTSP ストリーム（約20 fps）を一度だけデコードし、各フレームにシーケンス番号を付けます。プレビュー経路は縮小映像を送信するため、穴のマーカーがアームの動きに即座に追従します。検証経路は穴を切り出す必要があるとき、シーケンス ID を使って対応する非圧縮の **1440 × 2560** 縦向きフレームを取得します。

### 2. 部品ごとの局所グループによる穴の位置特定

**YOLOv8n-Pose** は**片面あたり9つの小さな局所穴グループ**（1つのボックスに1～5個の穴）を検出し、各ネジに固定 ID を割り当てます。グリッパーが回転すると、その穴はリンクやベースに影響を与えずに一緒に移動します。また、長いリンクは端部プレートを囲む小さなボックスに分割されるため、予測される穴の中心位置の精度が保たれます。傾きや遮蔽によってグループが見えなくなった場合、Jetson は参照画像を使って局所的な代替処理を素早く実行します。

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/local-hole-groups.png"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/local-hole-groups.png" alt="Nine boxes labeled G1 through G9 group the marked hole centers on the gripper, link ends, brackets, and base of the SO-ARM." width={640} style={{maxWidth: '100%', height: 'auto'}} /></a>
</figure>

### 3. 元の解像度での切り出しと品質チェック

Jetson は各穴の中心を **1440 × 2560** の縦向きフレームに対応付け、近くの穴を使って範囲を制限しながら、穴の縁を囲むように切り出しサイズを決定します。露出と鮮明さを確認した後、使用可能な切り出し画像を分類用に **96 × 96** ピクセルにリサイズします。

配線や反射によって穴が見えない場合（左側の `L20` など）、システムは推測しません。近くの穴から領域を推定して**破線のガイドボックス**内に示し、作業者がアームを回して穴をはっきり見えるようにするまで、手動確認を無効にします。

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/review-l20-en.png"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/review-l20-en.png" alt="The screen flags L20 as unclear. A yellow dashed box below a servo wire marks the estimated area, and a prompt asks the operator to turn the hole toward the camera." width={760} style={{maxWidth: '100%', height: 'auto'}} /></a>
</figure>

### 4. 穴ごとのネジの分類

片面の使用可能な `96 × 96` の切り出し画像（最大26穴）をすべて1つのバッチにまとめ、TensorRT 上の軽量な **MobileNetV3-Small** 分類器で処理します。

一部の穴は深いくぼみの中やサーボの配線のすぐ隣にあるため、すべての位置に共通する1つのルールだけでは不十分です。Jetson 上でのローカル学習中、モデルは共通の*取り付け済みか欠落か*の判定と、判定が難しい位置に対する穴ごとの小さな調整を組み合わせます。エクスポート時には両方を1つの層に統合するため、推論時に追加のコストは発生しません。信頼度が低い場合や角度が悪い場合は、推測せずに要確認のままにします。

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/missing-r22.webp"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/missing-r22.webp" alt="The screen flags R22 as possibly missing a screw. A line connects its position on the arm to a close-up of the empty pocket beside two screw heads." width={760} style={{maxWidth: '100%', height: 'auto'}} /></a>
</figure>

### 5. 複数フレームによる確認と作業者へのフィードバック

各穴について、**5秒以内の最大5つの異なる元フレーム**の投票履歴を随時更新します（同じ露光画像を再利用しても投票は追加されません）。少なくとも1票が全体の位置特定処理によるものであれば、4票目の一致で穴の状態が確定します。反対の票が1つでもある場合は未確定のままです。

確定した緑色のマーカーは検査中のアームに固定されるため、軽い手の震えで黄色に戻ることはありません。最初の26穴が確定したら、作業者はアームを裏返します。検査装置は最初の面の結果を保持し、2面目の26穴がすべて確定すると **52/52** と表示します。アームを取り除くと、校正済みの空の作業台チェックが実行され、セッションがクリアされます。

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/both-sides-confirmed.webp"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/both-sides-confirmed.webp" alt="A green check beside the live arm view reads “52 holes confirmed.” The screen asks the operator to remove the arm to start the next check." width={760} style={{maxWidth: '100%', height: 'auto'}} /></a>
</figure>

## Jetson TensorRT の最適化とベンチマーク

**reComputer Industrial J4012（Jetson Orin NX 16 GB、40 W）** で、位置特定と26穴の分類を5秒の投票時間枠に収まる速度で実行するため、検査装置は両方のニューラルネットワークを GPU 上で実行します。

1. 姿勢推定エンジンを Python ラッパーではなく **TensorRT 10 FP32** で直接実行します。
2. 最大26個の穴の切り出し画像を1つのバッチにまとめて **TensorRT FP32** の MobileNetV3 で処理し、明るさのチェックは画像全体ではなく各穴の小さな切り出し画像内でのみ実行します。
3. 穴グループが見つからない場合や遮られている場合にのみ SIFT による位置補正を実行し、特徴点のマッチングを GPU 上で行います。
4. 本番ホストでは使用していないデバッグサービスを停止し、フレームのデコードと画面のストリーミングに CPU コアを確保します。

:::tip 複数フレームのパイプラインで CPU のボトルネックを回避する
バッチベンチマークでは、最適化されたパイプラインが26個の穴の切り出し画像を分類する時間の中央値は **17.2 ms** で、ベースラインの **143.2 ms** から短縮されました。別途実施した一致性チェックでは、現場で保存された5,256個の切り出し画像において、分類結果の変化はありませんでした。
:::

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/jetson-trt-performance.svg"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/jetson-trt-performance.svg" alt="Median batch classification time rises from 2.7 ms for one hole to 17.2 ms for 26. A full pass takes 0.25–0.28 s. In replay, the first confirmation takes about 1 s and none of 36 missing-screw checks falsely passes." width={920} style={{maxWidth: '100%', height: 'auto'}} /></a>
</figure>

| 指標 | reComputer Industrial J4012 での測定値（40 W、FP32） | 備考 |
| --- | --- | --- |
| 26穴のバッチ分類（中央値） | **17.2 ms** | TensorRT GPU の単一バッチ（約0.66 ms/穴） |
| 検証全体の1回の実行（中央値） | **0.25～0.28秒** | 位置特定、元解像度での切り出し、品質検査、分類 |
| 最初の穴の確認 | **約1.0秒** | 5フレームのウィンドウ内で4フレームが一致。参照リプレイで測定 |
| ネジ欠落のリプレイ検査 | **誤った合格判定 0 / 36** | この36回のリプレイ検査では、欠落したネジが合格と判定されることはありませんでした。実運用での受け入れには、別途物理的な確認が必要です。 |


## Jetson での構築と応用

ソースコード、学習スクリプト、カメラ用ライザーの CAD スクリプトは、[zibochen6/soarm-hole-localization](https://github.com/zibochen6/soarm-hole-localization) で公開されています。ワークフローを再現するには、独自の参照画像とモデルの重みを用意してください。ステーションのランチャーには、[リポジトリのマニフェスト](https://github.com/zibochen6/soarm-hole-localization/blob/main/station/runtime-assets.json)に記載された実行時アセットを備えた Jetson も必要です。同じワークフローを、PCBA の部品やワイヤーハーネスのラッチなど、治具を使わない他の検査にも応用できます。

**ステップ1. リポジトリをクローンして RTSP ストリームを確認する**

```bash
git clone https://github.com/zibochen6/soarm-hole-localization.git
cd soarm-hole-localization
export RTSP_URL="rtsp://<camera-ip>/<stream-path>"
./start-inspection.sh preview
```

この構成では、縦向きの検査画面に回転する前にストリームが `2560 × 1440` でデコードされることと、最小の対象が元画像で少なくとも48～96ピクセルの大きさであることを確認してください。

**ステップ2. キーポイントを対応付け、TensorRT ポーズ推定エンジンをコンパイルする**

部品グループとキーポイントのスロットに合わせて `schema.json` を更新し、`YOLOv8n-Pose` のチェックポイント（`best.pt`）を学習させ、その SHA-256 を `selection.json` に記録して、対象の Jetson 上で動的 FP32 エンジンをビルドします。

```bash
SOARM_TRT_PRECISION=fp32 python3 lowlatency/build_engine.py
```

このスクリプトは、`DirectTRTPose` が必要とする JSON メタデータヘッダーを含む `lowlatency/engine/pose-fp32.engine` を出力します。

**ステップ3. 穴ごとの切り出し画像を取得し、統合分類器を学習させる**

シフト勤務時の照明下で、ネジが取り付けられた状態と欠落した状態の画像を収集します。`model.onnx` と `model.json` を含むベースライン分類器のディレクトリを用意し、Jetson GPU で `96×96` の MobileNetV3-Small 残差モデルを学習させます。

```bash
./start-inspection.sh sample-web --split train --placement train-01 --all-installed
./start-inspection.sh sample-web --split train --placement train-01 --hole R20:missing
python3 src/train_binary_collection.py /path/to/dataset --baseline /path/to/baseline-model --head per_hole_residual --delta-l2 0.001
```

このスクリプトは交差検証を実行し、`PerHoleResidualHead` を1つの線形層に統合して、`model.onnx` を SHA-256 チェックサムとともにエクスポートします。

**ステップ4. 準備済みの検査ステーションを起動する**

```bash
./station/start.sh
```

上記のコマンドは、ポート18781でデフォルトのステーションを起動します。Jetson で `http://127.0.0.1:18781/` を開いてください。ここで紹介する52穴の支援付きワークフローでは、`station/start-desktop-18848.sh` はコンテナがすでに実行中の場合はブラウザー UI を開き、停止中の場合は正常に起動します。実行中の検査セッションは再起動しません。

## リソース

- [SOARM ネジ検査のソースコード](https://github.com/zibochen6/soarm-hole-localization)
- [reComputer Industrial 入門ガイド](/ja/reComputer_Industrial_Getting_Started)
- [reComputer Industrial J40/J30 ハードウェアインターフェースの使用方法](/ja/reComputer_Industrial_J40_J30_Hardware_Interfaces_Usage)
- [Industrial での産業用ビジョン監視](/ja/industrial_vision_monitoring_on_industrial)
- [Jetson で TensorRT を使用して YOLOv8 をデプロイする](/ja/YOLOv8-TRT-Jetson)

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数の連絡手段をご用意しています。

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum" aria-label="Seeed Studio Forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email" aria-label="Contact Seeed Studio"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord" aria-label="Seeed Studio Discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion" aria-label="Wiki discussion on GitHub"></a>
</div>
