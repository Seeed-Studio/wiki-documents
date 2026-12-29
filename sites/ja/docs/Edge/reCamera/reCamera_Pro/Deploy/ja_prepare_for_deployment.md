---
description: reCamera Pro の導入前チェックリスト — デバイスを現場に設置する前に、電源、ネットワーク、時刻、ストレージ、AI モデル、再起動時の動作を確認します。
title: 導入前チェックリスト
keywords:
  - reCamera
  - reCamera Pro
  - 導入
  - チェックリスト
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_deploy_checklist
sku: 10003420
sidebar_position: 1
sidebar_label: 'デバイスの導入準備'
last_update:
  date: 12/28/2026
  author: Rick
url: https://wiki.seeedstudio.com/ja/recamera_pro_deploy_checklist/
createdAt: '2026-09-21'
updatedAt: '2026-12-10'
---

# 導入前チェックリスト

このチェックリストは、**reCamera Pro を最終的な設置場所に取り付ける前に、作業台で**実施してください。各項目には具体的な合格基準があります。合格しない項目がある場合は、まずリンク先のガイドを参照して修正するか、ログを収集してサポートにお問い合わせください。6 項目すべてに合格したデバイスは、無人環境に設置できます。

| # | 確認項目 | 合格基準 |
| --- | --- | --- |
| 1 | 電源 | 最終的に使用する電源でデバイスが起動し、LED が緑色に点灯する |
| 2 | ネットワーク | 監視用コンピューターから LAN アドレスで Web UI にアクセスできる |
| 3 | 時刻 | デバイスの時計が実際の時刻と一致し、再起動後も維持される |
| 4 | ストレージ | 必要な保存期間に見合う録画用ストレージが確保され、容量不足時の動作が設定されている |
| 5 | AI モデル | 適切なモデルが動作し、実環境の対象を検出する |
| 6 | 再起動 | デバイスが自動的に復帰し、設定と検出機能が維持される |

{/* TODO(verify): validate each check below on a real device in the field-installation orientation, and add measured pass/fail thresholds (e.g. minimum supply voltage, Wi-Fi signal level, retention days per GB) once tested. */}

## 1. 電源

- 付属の 12 V DC 電源（12 V、最低 1 A。付属電源は 12 V、3 A）または同等に安定した電源を、作業台の USB ケーブルではなく、**最終的に使用する**配線で接続してください。
- **合格**：起動後に LED が緑色に点灯し、プレビューと推論を一通り実行している間、デバイスが稼働し続けること。[クイックスタート](/ja/recamera_pro_getting_started/)のハードウェアのセクションを参照してください。

## 2. ネットワーク

- デバイスを本番環境の Wi-Fi／ネットワークに接続し、ルーターでデバイスの MAC アドレスに固定アドレスを予約するか、割り当てられたアドレスを記録します。その後、監視に使用するコンピューターから Web UI を開けることを確認します。
- アクセス設定を適切に行います。SSH は必要な場合にのみ有効にし、HTTP 設定を確認して、初期パスワードを変更します。
- **合格**：USB ケーブルを抜いた後も、LAN アドレスで Web UI にアクセスできること。[Wi-Fi 経由でデバイスにアクセスする](/ja/recamera_pro_wifi_access/)および[ネットワーク、時刻、アクセス制御](/ja/recamera_pro_device_info/)を参照してください。

## 3. 時刻

- 録画スケジュールとファイルのタイムスタンプには、正確な時計が必要です。**Device Info → Time Settings** でシステム時刻と時刻ソースを設定します。
- **合格**：表示時刻が実際の時刻と一致し、録画ファイルのタイムスタンプが正しい日付のディレクトリに保存されること。再起動後も同様であることを確認します。

## 4. ストレージ

- 実際に録画先として使用するストレージを挿入して確認し、**Recording Settings → Storage Management** でディスク使用量を確認し、使用可能なストレージ容量／割り当て量を設定して、容量不足時の動作（最も古いデータを上書きするか、停止するか）を決めます。
- **合格**：割り当て量と容量不足時の動作が設定され、テスト録画が **File Preview** に表示されること。[録画とストレージを確認する](/ja/recamera_pro_storage/)を参照してください。

## 5. AI モデル

- 本番環境で使用するモデル（プリロード済みまたは独自のモデル）を読み込み、検出カテゴリとしきい値を設定して推論を有効にします。その後、照明、角度、距離を含め、**実際の設置位置で実際の対象**を検出できることを確認します。
- **合格**：リアルタイム推論モニタリングに、対象の正しい `class_name`／`score` が許容可能な FPS で表示されること。[AI 推論の設定](/ja/recamera_pro_ai_inference/)を参照してください。カスタムモデルについては、[モデルのデプロイ方法を選択する](/ja/recamera_pro_model_path/)を参照してください。

## 6. 再起動

- 最終テストとして、**Device Info → System Settings** からデバイスを再起動するか、電源を入れ直します。
- **合格**：デバイスが自動的に起動して LED が緑色に点灯し、時刻、ネットワーク、パスワード、録画ルール、実行中のモデルが維持され、手動操作なしで検出を再開すること。

## 箱を閉じる前に

- [設定をバックアップ](/ja/recamera_pro_backup_restore/)し、エクスポートしたファイルを安全に保管してください。これが最も迅速な復旧方法です。
- **Device Info → System Settings** に表示されるファームウェアのバージョンを資産リストに記録し、[ファームウェアの更新と復旧](/ja/recamera_pro_firmware_update/)ガイドをすぐに参照できるようにしておきます。
- デバイスの LAN アドレス、管理者アカウントの運用方針、設置場所を運用ドキュメントに記録します。

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。ご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
