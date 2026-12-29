---
description: 学習済みの音声モデルをデプロイし、reCamera Pro で音声イベントトリガーを設定して、写真の撮影や録画を自動的に行います。
title: 音をトリガーに撮影する
keywords:
  - reCamera
  - reCamera Pro
  - 音声トリガー
  - 音響ラボ
  - 録画
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_sound_trigger
sku: 10003420
sidebar_position: 2
sidebar_label: '音をトリガーに撮影または録画する'
last_update:
  date: 12/28/2026
  author: sizhaozhou
url: https://wiki.seeedstudio.com/ja/recamera_pro_sound_trigger/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# 音をトリガーに撮影する

音声モデルを学習させたら（[音声モデルの学習](/ja/recamera_pro_acoustic_lab_usage/)を参照）、モデルをデプロイして音声イベントトリガーを設定することで、特定の音が検出されたときに写真の撮影や録画を自動的に行えます。

## モデルをデプロイする

1. Acoustic Lab の画面下部にある **Deploy** オプションを探します。
2. **MODELS** リストで学習済みモデルを選択し、デプロイします。

<div align="left"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Acoustic_Lab_Usage/reCamera-PRO_Voice_Model_Deploy.png" /></div>

## 音声イベントトリガーを設定する

1. Web UI のメイン画面に戻り、**Record Settings** → **Recording Configuration** を選択します。
2. **Sound Event Trigger** オプションを探し、**Configure** をクリックします。
3. 録画のトリガーにする音のカテゴリを選択します。
4. **Confirm** をクリックして適用します。

<div align="left"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Acoustic_Lab_Usage/reCamera-PRO_Voice_Choice_Trigger.png" /></div>

### 設定項目

| 設定項目 | 説明 |
|---|---|
| 音声カテゴリフィルター | 録画のトリガーにする音のカテゴリ |
| 連続活動時間 | 必要な連続活動の持続時間（ミリ秒） |
| 信頼度範囲 | 音声認識の信頼度しきい値 |

{/* TODO(verify): confirm default confidence threshold and whether continuous activity window is required or optional */}

## 代表的な使用例

- 異常音の検出（ガラスの破損音、警報音、機械の故障音）
- 音声コマンドによるトリガー（例：「助けて」、「止まれ」）
- 設備の状態を示す音の認識
- 環境モニタリング

## 関連ページ

- [音声モデルの学習](/ja/recamera_pro_acoustic_lab_usage/)
- [イベント録画の設定](/ja/recamera_pro_record_settings/)
- [録画とストレージの確認](/ja/recamera_pro_storage/)

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のコミュニケーション窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
