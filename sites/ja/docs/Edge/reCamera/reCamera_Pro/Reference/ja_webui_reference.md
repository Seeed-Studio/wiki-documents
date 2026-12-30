---
description: reCamera Pro 内蔵 Web UI の項目別索引です。各ページの主な設定と詳細ガイドの参照先を紹介します。
title: Web UI リファレンス
keywords:
  - reCamera
  - reCamera Pro
  - Web UI
  - ライブプレビュー
  - AI 推論
  - 録画設定
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_webui_reference
sku: 10003420
sidebar_position: 2
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/ja/recamera_pro_webui_reference/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# Web UI リファレンス

reCamera Pro には Web UI が内蔵されています。デバイスをネットワークに接続し、ブラウザでその IP アドレスを開いてログインします（デフォルトの認証情報：`root` / `recamera`。運用前に変更してください。[ネットワーク、時刻、アクセス](/ja/recamera_pro_device_info/)を参照）。

このページは項目別の索引です。各 Web UI モジュールで設定できる主な項目を一覧にし、それらを使用する場面と方法を説明する作業ガイドへのリンクを掲載しています。

## モジュール一覧

| Web UI モジュール | 機能 | 詳細ガイド |
| --- | --- | --- |
| Live Preview | リアルタイム映像、写真撮影、動画録画、メイン／サブストリームの切り替え | [プレビュー、撮影、録画](/ja/recamera_pro_live_preview/) |
| Basic / Display Settings | 解像度、エンコード、FPS、GOP、ビットレート、反転／回転、昼夜切り替え、画質調整 | [画質と低照度](/ja/recamera_pro_image_quality/) |
| OSD Settings | チャンネル名、日付／時刻、シリアル番号の重ね合わせ表示 | [OSD とプライバシーマスク](/ja/recamera_pro_osd_masks/) |
| Image Masking | 機密領域のプライバシーマスク | [OSD とプライバシーマスク](/ja/recamera_pro_osd_masks/) |
| Streaming Settings | サードパーティ製プラットフォームや NVR 向けの RTSP ストリーミング | [RTSP による動画配信](/ja/recamera_pro_rtsp/) |
| AI Inference | モデルの管理、アップロード、設定、推論制御、監視、出力 | [検出の設定](/ja/recamera_pro_ai_inference/) |
| Record Settings | トリガールール（AI／スケジュール／GPIO／シリアル／HTTPS／ループ／音声）、ストレージ、ファイルプレビュー | [イベント録画の設定](/ja/recamera_pro_record_settings/) |
| Device Info | システム情報、時刻、ネットワーク（WiFi）、接続設定（SSH／HTTP／ボーレート）、ファームウェア、設定のエクスポート／インポート | [ネットワーク、時刻、アクセス](/ja/recamera_pro_device_info/) |
| Terminal | リアルタイムのシステムログとブラウザのターミナルコンソール | [ターミナル、SSH、デバッグ UART](/ja/recamera_pro_terminal/) |

## Live Preview

ページの左側にはリアルタイム映像のプレビューが表示され、右側には設定パネルが表示されます。

- **Start/Stop Playback** — 現在のカメラ映像をブラウザで再生します
- **Main Stream / Sub-Stream** — メインストリームは高画質プレビュー、保存、AI 分析に使用し、サブストリームは低帯域幅での視聴や複数チャンネルの表示に使用します
- **Take Photo / Record Video** — 現在の映像から静止画または動画クリップを撮影します
- **Volume / Connection status** — 再生音量と現在の接続状態を示します。デバイスが切断された場合やストリームに異常がある場合は、エラーが表示されます

## Basic Settings（動画エンコード）

メインストリームとサブストリームを個別に設定します。**Save Video Settings** をクリックして適用し、**Reset** をクリックして元に戻します。

| パラメータ | 説明 |
| --- | --- |
| Resolution | 動画の出力解像度。例：1920×1080（1080P） |
| Encoding Format | 動画コーデック。例：H.264 |
| Frame Rate (FPS) | 動画のフレームレート。例：30 FPS |
| GOP | キーフレーム間隔 |
| Bitrate Control Mode | 例：VBR（可変ビットレート） |
| Max Bitrate | 最大ビットレート（Kbps） |
| Bitrate Quality | エンコード品質レベル |

ここでは音声の収録と保存を有効または無効にできます（**Audio Settings** / **Audio Storage Settings**）。

## Display Settings

| グループ | パラメータ |
| --- | --- |
| Orientation | Flip、Rotate（例：0°）、Video Standard（例：PAL 50Hz） |
| Day/Night | Switch Mode（例：自動）、Switch Threshold Sensitivity、Switch Hysteresis Time |
| 画質調整 | Brightness、Contrast、Saturation、Sharpness、Hue、Exposure Mode、Gain Mode（プロファイルベース） |

## OSD Settings

映像に重ねて表示される情報です。座標は相対位置で、直接ドラッグして変更することもできます。

| 設定項目 | 説明 |
| --- | --- |
| Font Size / Font Color / Color Mode | OSD テキストの外観。色をカスタマイズするオプションもあります |
| Channel Name Overlay / Name / Coordinates | 例：「カメラ 01」を画面上に配置します |
| Date and Time Overlay / Date Format / Time Format / Show Weekday / Coordinates | 時刻の重ね合わせ表示オプション |
| Serial Number Overlay | デバイスのシリアル番号を表示または非表示にします |

## Image Masking

プライバシーマスクを手動または自動で描画し、プレビュー、録画、ストリーム内の機密領域（オフィス、住宅、部屋番号、画面）を隠します。マスクは保存後すぐに有効になります。

## Streaming Settings

ストリーム（メイン／サブ）ごとに設定します：

| パラメータ | 説明 |
| --- | --- |
| Stream Setting Switch | 現在のストリームの配信を有効または無効にします |
| Streaming Protocol | 例：RTSP |
| Authentication Type | 例：認証なし |
| Apply Settings | 設定を保存して適用します |

設定後、サードパーティ製クライアント、プラットフォーム、NVR はストリームアドレスから映像を取得できます。

## AI Inference

| サブモジュール | 主な項目 |
| --- | --- |
| Model Management | Model File、Model Name、Framework（例：RKNN）、Algorithm（例：YOLO、nanodet）、Type（例：検出）、Version、Size、Operations（Configure / Delete） |
| Upload Model | ドラッグ＆ドロップまたはファイル選択。RKNN モデルファイル |
| SenseCraft Model Conversion | **View SenseCraft Models** からアクセスします。ONNX を RKNN に変換します（量子化データセットは任意） |
| Model Configuration | Model Name、Framework、Version、Type、Algorithm、Author、Description、Detection Categories（手動または TXT インポート）、Post-processing（IOU、Confidence、max_obj） |
| Inference Configuration | Inference Enable、Running Model、Inference Frequency（FPS）、Inference Status、Real-time Inference FPS |
| Real-time Monitoring | ログ項目：タイムスタンプ、タスク種別、クラス ID、クラス名、スコア、バウンディングボックス、検出数。無効化、一時停止、消去の操作 |
| Inference Output | 出力テンプレート、タスク種別、出力方法：HTTP、MQTT、UART |

項目の詳細とワークフロー：[検出の設定](/ja/recamera_pro_ai_inference/)。出力の連携：[HTTP/UART](/ja/recamera_pro_http_uart/)、[MQTT](/ja/recamera_pro_mqtt/)。

## Record Settings

| サブモジュール | 主な項目 |
| --- | --- |
| Recording Configuration | 録画形式、トリガールール、スケジュール |
| Trigger Methods | AI Inference Trigger（カテゴリ、信頼度の範囲、トリガー領域）、Scheduled Trigger（間隔）、GPIO Trigger（ピン、状態、信号、チャタリング除去）、Serial Trigger（ポート、コマンド）、HTTPS Trigger（トリガー URL）、Loop Trigger（連続）、Sound Event Trigger（Sound Lab モデルと音声カテゴリ） |
| Schedule Management | 録画ルールの有効期間 |
| Storage Management | デバイスのストレージ容量の表示と管理 |
| File Preview | 録画された動画ファイルの閲覧 |

手順：[イベント録画の設定](/ja/recamera_pro_record_settings/)と[録画ファイルとストレージの確認](/ja/recamera_pro_storage/)。

## Device Info

| サブモジュール | 主な項目 |
| --- | --- |
| Basic Information | ハードウェア／ソフトウェアのバージョン、システムリソースの使用状況 |
| Time Settings | システム時刻 |
| Network Settings | WiFi の状態、接続先ネットワークごとの詳細情報 |
| Connection Settings | SSH リモート接続の有効化、HTTP 設定、シリアルポートのボーレート |
| System Settings | ファームウェアのバージョンと更新、再起動、パスワード変更、工場出荷時設定へのリセット |
| Export/Import Configuration | エクスポートでは設定ファイル（tar）をダウンロードし、インポートではファイルを読み込んで再起動後に適用します |

詳細：[ネットワーク、時刻、アクセス](/ja/recamera_pro_device_info/)、[ファームウェアの更新と復旧](/ja/recamera_pro_firmware_update/)、[バックアップと復元](/ja/recamera_pro_backup_restore/)。

## Terminal

- **System Log** — リアルタイムの動作ログ。レベルやキーワードによるフィルタリング、消去、分析やサポート用のログファイルのダウンロードができます
- **Terminal console** — SSH ツールを使わずにブラウザからデバイスのシェルにログインします（デフォルトは `root` / `recamera`）

詳細：[ターミナル、SSH、デバッグ UART](/ja/recamera_pro_terminal/)。サポート用のログ収集：[ログの収集](/ja/recamera_pro_qa/#サポート用のログを収集)。

<!-- TODO(verify): 現在のリリースに照らして、Web UI のデフォルトのログイン認証情報と出荷時ファームウェアのデフォルト設定を確認する。出荷時ファームウェアの UI における正確なモジュール名を確認する。 -->


## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。ご希望やニーズに合わせて、複数の連絡手段をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
