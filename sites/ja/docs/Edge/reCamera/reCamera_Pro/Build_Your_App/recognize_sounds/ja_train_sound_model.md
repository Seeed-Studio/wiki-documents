---
description: 音声サンプルを収集し、reCamera Pro または SenseCraft でカスタム音声分類モデルを学習させ、音をトリガーとするイベントに使用できるようデプロイします。
title: 音声モデルの学習
keywords:
  - reCamera
  - reCamera Pro
  - Acoustic Lab
  - 音声モデル
  - 学習
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_acoustic_lab_usage
sku: 10003420
sidebar_position: 1
sidebar_label: 'Acoustic Lab で初めての音声モデルを学習'
last_update:
  date: 12/28/2026
  author: sizhaozhou
url: https://wiki.seeedstudio.com/ja/recamera_pro_acoustic_lab_usage/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# 音声モデルの学習

reCamera Pro には、**Acoustic Lab** というローカル音声学習プラットフォームが搭載されています。環境音のサンプルを収集し、カスタム音声モデルを学習させ、音をトリガーとするイベントに使用できるようデプロイできます。これらはすべてインターネット接続なしでデバイス上で実行できます。

## Acoustic Lab へのアクセス

1. Web UI で **Record Settings** をクリックします。
2. **Recording Configuration** をクリックします。
3. **Sound Event Trigger** ボタンの下にある **Open Acoustic Lab** をクリックします。

<div align="left"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Acoustic_Lab_Usage/reCamera-PRO_Acoustic_Lab_Enter.png" /></div>

## インターフェースの概要

Acoustic Lab のメイン画面には、次の項目があります：

1. **リアルタイム音声スペクトログラム** — 現在の音声の周波数スペクトル
2. **リアルタイム信頼度ランキング** — 現在の音の信頼度ランキング
3. **マイク設定** — 入力ソースとチャンネル数
4. **音声サンプリング周波数** — 低いほど応答が速くなり、より多くのリソースを使用
5. **信頼度ランキングの表示精度** — 数値の精度
6. **ステータス情報** — アルゴリズムの実行時間とワークスペース内の音声モデル数

<div align="left"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Acoustic_Lab_Usage/reCamera-PRO_AcousticsLab_Introuce.png" /></div>

## ローカル学習

### 1. 音声の取得

1. **Workspace** をクリックし、次に **New workspace** をクリックします。名前を付けて **Create** をクリックします。
2. **Dataset** エリアで、まず背景ノイズを収集します（推奨：20 秒）。**Background Noise** → **Record** をクリックします。ドロップダウンでマイクの入力ソースを選択できます。デフォルトはデバイスの音声です。

<div align="left"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Acoustic_Lab_Usage/reCamera-PRO_Background_Noise_Start.png" /></div>

3. 録音後、**Stop** をクリックし、次に **Slice** をクリックして背景ノイズを 1 秒ごとの区間に分割します：
   - (1) 先頭からトリミング
   - (2) 末尾からトリミング
   - (3) サンプルを分割
   - (4) 分割されたサンプルの表示エリア

<div align="left"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Acoustic_Lab_Usage/reCamera-PRO_Background_Noise_Slice.png" /></div>

4. **Add category** をクリックして音のカテゴリを追加し、名前を付けます。
5. **Record** をクリックして音声サンプルを録音します（推奨：10 秒）。同じ方法で分割します。

<div align="left"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Acoustic_Lab_Usage/reCamera-PRO_Voice_Slice.png" /></div>

### 2. 学習の開始

1. **Hyperparameter** をクリックして学習パラメータを確認します（特別な要件がない限り、デフォルト値を維持してください）。
2. **Train model** をクリックして開始します。

<div align="left"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Acoustic_Lab_Usage/reCamera-PRO_Train_Model.png" /></div>

## SenseCraft での学習

[SenseCraft モデル学習](https://sensecraft.seeed.cc/ai/training)プラットフォームにアクセスし、**Audio Classification Detection** をクリックします。

### 1. 音声入力ソースの選択

複数の入力ソースを利用できます。デフォルトはコンピューターの音声です。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Acoustic_Lab_Usage/reCamera-PRO_Voice_SenseCraft_Source.png" /></div>

:::warning
SenseCraft はまだデバイスの音声入力に対応していないため、デプロイ後のモデルの認識精度に影響する可能性があります。以下の [SenseCraft モデルの精度](#SenseCraft-モデルの精度)を参照してください。
:::

### 2. 背景ノイズの収集

環境の背景ノイズを少なくとも 20 秒間収集します。**Collect Training Data** をクリックします。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Acoustic_Lab_Usage/reCamera-Pro_Voice_Noice_Capture.png" /></div>

### 3. 音声サンプルの収集

各音声区間の長さを設定します（デフォルト：2 秒）。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Acoustic_Lab_Usage/reCamera-Pro_Sample_Set_data.png" /></div>

### 4. 学習

**Train Model** をクリックします。

## モデルのデプロイ

1. Acoustic Lab の下部にある **Deploy** オプションを探します。**MODELS** リストで学習済みモデルを選択し、デプロイします。

<div align="left"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Acoustic_Lab_Usage/reCamera-PRO_Voice_Model_Deploy.png" /></div>

2. Web UI のメイン画面に戻り、**Record Settings** → **Sound Event Trigger** → **Configuration** を選択します。
3. 学習済みの音のカテゴリを選択し、**Confirm** をクリックします。

<div align="left"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Acoustic_Lab_Usage/reCamera-PRO_Voice_Choice_Trigger.png" /></div>

## トラブルシューティング

### デプロイリストに学習済みモデルが見つからない
- 学習が完了し、モデルファイルが生成されたことを確認します。
- 学習時に使用したものと同じワークスペースにいることを確認します。
- Acoustic Lab のページを更新します。

### 音声トリガーの感度が低い、または誤作動する
- 背景ノイズを少なくとも 20 秒間再収集します。
- ハイパーパラメータで信頼度のしきい値を調整します。
- マイクの入力ソースとチャンネル設定を確認します。

### デプロイ後に SenseCraft モデルの精度が低下する {#sensecraft-model-accuracy}

SenseCraft での学習時の音声特徴量は、デバイス上での推論時とは異なります。最適化するには：

1. SenseCraft でデプロイする際に、データセットを含めるオプションを選択します。
2. デバイス上でワークスペースを開きます。実際の検出結果に基づき、デバイスのマイクで 5 秒以上録音した音声を追加します：
   - **A.** 対象外の音を誤認識する場合 → その音を背景ノイズとして録音し、分割したサンプルを追加します。
   - **B.** 対象の音を誤認識する場合 → その音を対象カテゴリに録音し、分割したサンプルを追加します。
3. デバイス上で再学習し、新しいモデルに切り替えます。

{/* TODO(verify): ローカル学習が複数カテゴリのモデルに対応しているか、およびモデルごとのカテゴリの最大数を確認 */}

## 関連ページ

- [音をトリガーにした撮影](/ja/recamera_pro_sound_trigger/)
- [イベント録画の設定](/ja/recamera_pro_record_settings/)

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数の連絡手段をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
