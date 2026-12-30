---
description: ここから始めましょう。reCamera Pro でやりたいことに合ったガイドを見つけられます。
title: reCamera Pro
keywords:
  - reCamera
  - reCamera Pro
  - エッジ AI
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro
sku: 10003420
last_update:
  date: '2026-12-28'
  author: Seeed Studio
url: https://wiki.seeedstudio.com/ja/recamera_pro/
createdAt: '2026-09-21'
updatedAt: '2026-12-22'
---

# ここから始めましょう

reCamera Pro は、Rockchip RV1126B SoC（クアッドコア Cortex-A53 @ 1.2 GHz、3 TOPS NPU）を搭載した AI カメラです。4K カメラ（SC850SL、4K@30FPS）、6 軸 IMU、マイク入力、1 W スピーカー、16 GB eMMC と SD カードスロット、豊富な拡張インターフェース（GPIO、UART、CAN、MIPI-DSI）を備えています。ライブプレビュー、AI 検出、イベント録画、音声モデルの学習など、デバイスのすべての機能を内蔵 Web UI から操作でき、HTTP API とネイティブ SDK による高度な連携も可能です。

このページは目的別のナビゲーションです。以下からやりたいことを選ぶか、初めての場合は標準の入門手順に従ってください。

<!-- TODO(O1, per migration map): add real preview screenshot as the capability entry image (from Live Preview page assets); verify all statements in this intro against the shipping firmware before release. -->

## 標準の入門手順

reCamera Pro を初めてお使いですか？次の 3 つの手順を順番に進めてください：

1. [クイックスタート：初めての AI 検出を確認する](/ja/recamera_pro_getting_started/) — デバイスの電源を入れ、Web UI にログインして、リアルタイムの検出を確認します。
2. [最初のタスク：検出と録画](/ja/recamera_pro_first_recording/) — 検出をきっかけにイベントを録画し、再生します。
3. [Wi-Fi 経由でデバイスにアクセスする](/ja/recamera_pro_wifi_access/) — 直接接続からローカルネットワーク接続に切り替えます。

## 何をしたいですか？

### 1. はじめに

- [初めての AI 検出を確認する](/ja/recamera_pro_getting_started/)
- [初めてのイベントを検出して録画する](/ja/recamera_pro_first_recording/)
- [Wi-Fi 経由でデバイスにアクセスする](/ja/recamera_pro_wifi_access/)

### 2. アプリを構築する

- [プレビュー、写真撮影、手動録画](/ja/recamera_pro_live_preview/)
- [画質と低照度性能を調整する](/ja/recamera_pro_image_quality/) — 0.3 lux の低照度サンプルを含みます <!-- TODO(O1/B2): link the actual 0.3 lux sample once captured and verified on the image quality page; do not fabricate sample images. -->
- [外部プレーヤーでストリームを視聴する（RTSP）](/ja/recamera_pro_rtsp/)
- [OSD とプライバシーマスクを設定する](/ja/recamera_pro_osd_masks/)
- [検出を設定する：クラス、しきい値、スケジュール](/ja/recamera_pro_ai_inference/)
- [イベント録画を設定する](/ja/recamera_pro_record_settings/)、[録画を探してストレージを管理する](/ja/recamera_pro_storage/)
- [独自の音声モデルを学習させる](/ja/recamera_pro_acoustic_lab_usage/)、[音をきっかけに撮影する](/ja/recamera_pro_sound_trigger/)
- [検出結果を外部に送信する：MQTT](/ja/recamera_pro_mqtt/) · [HTTP / UART](/ja/recamera_pro_http_uart/)
- [外部デバイスから撮影を開始する](/ja/recamera_pro_uart_usage/)
- [Home Assistant で音をきっかけにアラートを発する](/ja/recamera_pro_ha_sound_alert/)
- [初めての API 呼び出しを行う](/ja/recamera_pro_api_quick_start/)

### 3. 独自のモデルを使用する

- [モデルのデプロイ方法を選ぶ](/ja/recamera_pro_model_path/)
- [RKNN モデルをアップロードして設定する](/ja/recamera_pro_rknn_upload/)
- [SenseCraft で ONNX モデルを変換する](/ja/recamera_pro_sensecraft/)
- [RKNN-Toolkit2 でモデルを変換する](/ja/recamera_pro_rknn_model_conversion/)
- [デバイス上でモデルの性能を検証する](/ja/recamera_pro_model_validate/)

### 4. 独自のアプリを開発する

- [開発方法を選ぶ](/ja/recamera_pro_dev_path/)
- [最小限の SDK アプリケーションを構築する](/ja/recamera_pro_sdk_setup/)
- [ターミナル、SSH、デバッグ UART](/ja/recamera_pro_terminal/)
- [Skill（Python SDK）を使用する](/ja/recamera_pro_python_sdk_skill/)
- [カメラ / 音声 / 推論パイプライン](/ja/recamera_pro_media_dev/)
- 周辺機器：[IMU データ](/ja/recamera_pro_imu_usage/) · [MIPI-DSI ディスプレイ](/ja/recamera_pro_mipi_dsi_screen_usage/) · [スピーカーと音量](/ja/recamera_pro_speaker_usage/) · [GPIO ピン](/ja/recamera_pro_gpio_guide/)
- 使用例：[傾きと揺れの検出](/ja/recamera_pro_imu_tilt_shake_detection/) · [視覚による起動と音声認識](/ja/recamera_pro_visual_wake_stt/)
- [実験的な Debian 13 イメージ](/ja/recamera_pro_debian/)

### 5. デプロイと保守

- [デプロイ前のチェックリスト](/ja/recamera_pro_deploy_checklist/)
- [ネットワーク、時刻、アクセス制御](/ja/recamera_pro_device_info/)
- [設定のバックアップと復元](/ja/recamera_pro_backup_restore/)
- [ファームウェアの更新と復旧](/ja/recamera_pro_firmware_update/)

### 6. リファレンス

- [ハードウェア仕様とインターフェース図](/ja/recamera_pro_hardware_specifications/)
- [Web UI の項目とボタンの索引](/ja/recamera_pro_webui_reference/)
- [モデルの互換性と出力形式](/ja/recamera_pro_model_compatibility/)
- [ダウンロードとリリースノート](/ja/recamera_pro_downloads/)
- [API リファレンス](/ja/recamera_pro_api_introduction/)

### 7. トラブルシューティング

- [症状別のトラブルシューティング](/ja/recamera_pro_qa/#症状別のトラブルシューティング)
- [サポート用のログを収集する](/ja/recamera_pro_qa/#サポート用のログを収集する)
- [API 呼び出しのトラブルシューティング](/ja/recamera_pro_qa/#API-呼び出しのトラブルシューティング)

## 機能の概要

<!-- TODO(O1, per migration map "capability status"): build the capability status matrix from the shipping firmware — for each capability (AI detection, event recording, sound training/Acoustic Lab, RTSP streaming, MQTT/HTTP/UART output, external trigger, API), state availability and any known limitations. Sources: Ai_Inference §Feature Overview, Acoustic Lab §Introduction, Live Preview real preview image. Do not invent firmware facts; verify version by version. -->

- **AI ビジョン** — デバイス上で物体や人物を検出し、クラス、しきい値、スケジュールを設定できます。
- **音の検知** — Acoustic Lab でカスタム音声モデルを学習できます。音をきっかけに撮影やアラートを実行できます。
- **録画** — 手動録画とイベントベースの録画に加え、ストレージを管理できます。
- **ストリーミング** — Web UI でのライブプレビューと、外部プレーヤーへの RTSP 出力に対応しています。
- **連携** — HTTP API、MQTT/HTTP/UART による結果出力、GPIO/UART による外部トリガー、Home Assistant の使用例を提供します。
- **開発** — ネイティブ SDK、AI コーディングエージェントのワークフロー、実験的な Debian 13 を利用できます。

## 次のステップ

- 初めてお使いですか？上記の[標準の入門手順](#標準の入門手順)から始めましょう。
- 独自のモデルを使用しますか？[独自のモデルを使用する](/ja/recamera_pro_model_path/)をご覧ください。
- コードを記述しますか？[独自のアプリを開発する](/ja/recamera_pro_dev_path/)をご覧ください。
- 問題が発生しましたか？[トラブルシューティング](/ja/recamera_pro_qa/)をご覧ください。
