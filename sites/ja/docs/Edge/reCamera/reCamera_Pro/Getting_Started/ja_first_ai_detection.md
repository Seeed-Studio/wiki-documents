---
description: reCamera Pro の電源を入れ、Web UI にログインしてライブプレビューを開始し、最初の AI 検出結果を確認します。開封から AI カメラの動作確認までの最短手順です。
title: 'クイックスタート：最初の AI 検出を確認する'
keywords:
  - reCamera
  - reCamera Pro
  - エッジ AI
  - クイックスタート
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_getting_started
sku: 10003420
sidebar_position: 1
last_update:
  date: 12/28/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/ja/recamera_pro_getting_started/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# クイックスタート：最初の AI 検出を確認する

このガイドでは、reCamera Pro の開封から AI 検出結果を含むライブ映像のプレビューまでを、約 10 分で行います：

1. [ハードウェアを接続する](#1-ハードウェアを接続する)
2. [Web UI にログインする](#2-Web-UI-にログインする)
3. [ライブプレビューを開始する](#3-ライブプレビューを開始する)
4. [AI 検出が動作していることを確認する](#4-AI-検出が動作していることを確認する)

{/* TODO(verify): add a "detection success" screenshot showing the live preview with a bounding box overlaid on a person, and confirm which model ships preloaded on current firmware and which firmware versions this first-login flow applies to. */}

## ガイド動画

始める前に、このクイックスタート動画でセットアップ全体の流れを確認してください：

<iframe width="800" height="450" src="https://www.youtube.com/embed/cQpdKcCFZys" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

## 1. ハードウェアを接続する

始める前に、次のものを用意してください：

- **電源**：DC 電源ケーブル（仕様：最低 **12 V、1 A**。付属の電源は 12 V、3 A）。
- **データケーブル**：コンピューターとの初回の直接接続に使用する、**データ転送**に対応した USB Type-C ケーブル（充電専用ケーブルは不可）。

接続手順：

1. 12 V DC 電源ケーブルをデバイスの電源端子に接続します。USB Type-C ケーブルの一端を reCamera Pro に、もう一端をコンピューターに接続します（下図は Windows ホストの例です）。
2. ステータスインジケーターを確認します。**緑色の LED が点灯**すると、デバイスの起動は完了です。

![システムステータスランプとケーブル接続図](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/en_hardware_line.png)

### ステータスインジケーターの見方

緑色の LED はシステムの状態を示し、赤色の LED は電源インジケーターです。

| 緑色 LED の状態 | 意味 |
| --- | --- |
| ゆっくり明滅 | デバイスの電源投入中 |
| 点灯 | デバイスは正常に動作中 |
| 消灯 | 異常状態 — コアプロセスが動作していない |
| 100 ms 間隔で点滅 | OTA アップデート中 |
| 短い点滅 | ファイルシステムが正常に終了されていない SD カードを検出 |

## 2. Web UI にログインする

reCamera Pro には Web UI が内蔵されているため、クライアントソフトウェアをインストールする必要はありません。USB ケーブルを接続すると、コンピューターからデフォルトアドレスでデバイスに直接アクセスできます。

:::note
ログインする前に、USB Type-C ケーブルが正しく接続され、緑色の LED が点灯していることを確認してください。
:::

1. コンピューターでブラウザーを開きます（Chrome または Edge を推奨）。
2. デフォルトの IP アドレス `http://192.168.42.1` にアクセスします。
3. **初回ログイン**：初期パスワードは `recamera` です。新しいパスワードの設定を求められるので、入力してから、ユーザー名 `admin` と新しいパスワードでログインします。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/img_v3_0213c_17e852c5-c73f-4a05-8ede-e02e2c7be6dg.png" />

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_a6gnjmMqnt.png" />

4. ログイン後、メイン画面が表示されます（デフォルトでは **Real-time Preview** ページ）。

![Web ログインとメイン画面の図](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/web_login.png)

:::tip Windows で 192.168.42.1 にアクセスできませんか？
ページが読み込まれない場合、通常は Windows の仮想ネットワークアダプターが IP アドレスを自動取得できていません。アダプターの修正手順については、[症状別のトラブルシューティング](/ja/recamera_pro_qa/#症状別のトラブルシューティング)を参照してください。
:::

:::info 無線接続を使用しますか？
USB 接続が必要なのは初回セットアップ時のみです。代わりにローカルネットワーク経由でデバイスを管理するには、[Wi-Fi 経由でデバイスにアクセスする](/ja/recamera_pro_wifi_access/)の手順に従ってください。
:::

## 3. ライブプレビューを開始する

**Real-time Preview** ページで **Start** をクリックして再生を開始します。ブラウザーにカメラのライブ映像が表示されます。この映像を使ってカメラの向きやレンズを調整し、画質を確認してください。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/2026-07-08 181849.png" />

プレビューページでは、写真の撮影、手動録画、メインストリームとサブストリームの切り替えもできます。詳細：[プレビュー、撮影、手動録画](/ja/recamera_pro_live_preview/)。

## 4. AI 検出が動作していることを確認する

ライブプレビューだけでは、映像経路が動作していることしか確認できません。**AI 検出**の動作を確認するには、推論タスクを実行して出力を確認します：

1. 左側のナビゲーションバーで **AI Inference** を開きます。
2. **Inference Configuration** で **Inference Enable** がオンになっていることを確認し、実行するモデルを選択して（デバイスには検出モデルがプリロードされています）、**Save Configuration** をクリックします。
3. **Inference Status** が **Running** と表示され、リアルタイム FPS がゼロ以外であることを確認します。
4. **Real-time Inference Monitoring** 領域を確認します。対象が視野内に現れると、`class_name`、`score`、`bbox`、`detection_count` の各フィールドを含むログとして検出結果が順次表示されます。

**確認方法**：カメラの前に立つか、スマートフォンに人物の画像を表示してカメラに向けます。1～2 秒以内に、`class_name: person` のような項目と信頼度を示す `score` が表示され、プレビュー上にバウンディングボックスが描画されます。結果が表示されれば、最初の AI 検出の確認は完了です。

推論設定の詳細（モデルの選択、検出カテゴリ、信頼度と IOU のしきい値、推論頻度、監視コントロール）については、[AI 推論設定ページ](/ja/recamera_pro_ai_inference/)を参照してください。

{/* TODO(verify): confirm the exact preloaded model name shown in Running Model on current shipping firmware, and capture a screenshot of Real-time Inference Monitoring with a person detection. */}

## 次のステップ

- [最初のタスク：検出と録画](/ja/recamera_pro_first_recording/) — 検出をイベント録画に変換し、再生します。
- [Wi-Fi 経由でデバイスにアクセスする](/ja/recamera_pro_wifi_access/) — USB ケーブルを取り外し、デバイスを無線で管理します。
- [導入前チェックリスト](/ja/recamera_pro_deploy_checklist/) — デバイスを現場に設置する前に確認します。

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
