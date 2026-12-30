---
description: reCamera Pro で、AI 検出、定期タイマー、GPIO、シリアルポート、HTTPS、ループ、または音声イベントをトリガーとする録画を設定します。
title: イベント録画の設定
keywords:
  - reCamera
  - reCamera Pro
  - 録画
  - イベントトリガー
  - GPIO
  - AI トリガー
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_record_settings
sku: 10003420
sidebar_position: 2
sidebar_label: '選択したエリアまたはスケジュールでイベントを録画'
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/ja/recamera_pro_record_settings/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# イベント録画の設定

reCamera Pro は、ルールをトリガーとする動画録画に対応しています。Web UI の左側のメニューで **Recording Settings** をクリックし、**Recording Configuration** をクリックします。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_gejZVIuI5B.png" />

このページには、次の4つのモジュールがあります：

- **Recording Configuration** — トリガールール、動画形式、録画スケジュール
- **Storage Management** — デバイスのストレージ容量
- **File Preview** — 録画された動画ファイル
- **Schedule Management** — 録画ルールの有効時間帯

## 録画形式

| パラメーター | 説明 |
|---|---|
| 録画形式 | MP4（動画）、JPG 画像データ、または RAW オリジナル画像データ |

MP4 を選択した場合、各録画の長さは1分間に固定されます。

## トリガー方式

録画設定ページでは、各トリガー方式に **Configure** ボタンと **Apply** ボタンがあります。**Configure** をクリックしてパラメーターを設定し、**Apply** をクリックして有効にします。上部のステータスには、現在有効なトリガー方式が表示されます。例："Current: Sound Event Trigger"。

### AI 推論トリガー

AI モデルの認識結果が設定した条件に一致すると、自動的に録画を開始します。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_TmHQB024iW.png" />

| 設定項目 | 説明 |
|---|---|
| 推論タスク | 録画を開始する AI 推論タスクを選択 |
| 信頼度範囲 | AI 認識結果の信頼度のしきい値範囲 |
| カテゴリーフィルター | 録画を開始する対象カテゴリー（例：人物、車両、ヘルメット） |
| トリガーエリア | トリガー対象となる画面上の多角形領域。デフォルトはフレーム全体 |

{/* TODO(verify): confirm whether multiple trigger methods can be active simultaneously or are mutually exclusive */}

### 定期トリガー

一定の時間間隔で録画を開始します。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_uzhd2b91Fx.png" />

| 設定項目 | 説明 |
|---|---|
| トリガー間隔 | 時間間隔（秒） |

:::note
**Scheduled Trigger** は一定の間隔で録画を開始します。**Schedule Management**（後述）は、各トリガーの実行が許可される*時間帯*を制御します。これらは独立した機能です。
:::

### GPIO トリガー

外部ハードウェア信号によって録画を開始します。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_tLth7eTsfP.png" />

| 設定項目 | 説明 |
|---|---|
| GPIO ピン名 | GPIO ピンを選択 |
| ピンの状態 | ピンのデフォルト状態（例：フローティング） |
| トリガー信号 | トリガーレベル（例：ハイレベル） |
| デバウンス時間 | デバウンス時間（ミリ秒） |

外部センサー、ボタン、ドアマグネット、PIR センサー、リレーとの連携に適しています。

### シリアルトリガー

シリアルコマンドによって録画を開始します。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_RS8p10rmUL.png" />

| 設定項目 | 説明 |
|---|---|
| シリアルポート名 | 待ち受けるシリアルポート（例：ttyS4） |
| トリガーコマンド | 録画を開始するシリアルコマンド |

外部コントローラー、MCU、産業機器との連携に適しています。

### HTTPS トリガー

ネットワークリクエストによって録画を開始します。ページには、外部システムから呼び出せる HTTPS トリガーアドレスが表示されます。

サードパーティーのプラットフォーム、アラームシステム、自動化スクリプトとの連携に適しています。

{/* TODO(verify): document the exact HTTPS trigger URL format, authentication method, and request body schema */}

### ループトリガー

終日監視や継続的なデータ収集のために、連続または周期的に録画します。

### 音声イベントトリガー

音声モデルが認識した音声イベントに基づいて録画を開始します。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_7a3c7kZ2np.png" />

| 設定項目 | 説明 |
|---|---|
| 音声カテゴリーフィルター | 録画を開始する音声カテゴリー |
| 連続活動時間 | 必要な連続活動時間（ミリ秒） |
| 信頼度範囲 | 音声認識の信頼度のしきい値 |

カスタム音声モデルの学習については、[音声モデルの学習](/ja/recamera_pro_acoustic_lab_usage/)を参照してください。

## スケジュール管理

週間タイムテーブル（日×時間のグリッド）を使用して、録画ルールの有効時間帯を設定します。セルをクリックまたはドラッグして時間帯を選択します。

| ショートカット | 説明 |
|---|---|
| 平日（午前9時～午後6時） | 日中の勤務時間 |
| 夜間（午後6時～午前6時） | 夜間の録画 |
| 終日（24時間） | 終日の録画 |
| クリア | 選択した時間帯をクリア |

## 関連ページ

- [録画とストレージの確認](/ja/recamera_pro_storage/)
- [音声モデルの学習](/ja/recamera_pro_acoustic_lab_usage/)
- [音声による撮影のトリガー](/ja/recamera_pro_sound_trigger/)
- [外部デバイスからの撮影のトリガー](/ja/recamera_pro_uart_usage/)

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
