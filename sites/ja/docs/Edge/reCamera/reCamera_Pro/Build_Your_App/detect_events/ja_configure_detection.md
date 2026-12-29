---
description: reCamera Pro で実行する AI モデルを選択し、検出クラス、信頼度と IOU のしきい値、推論頻度を設定して、リアルタイムの出力を監視します。
title: '検出の設定：クラス、しきい値、頻度'
keywords:
  - reCamera
  - reCamera Pro
  - AI 推論
  - 検出
  - 信頼度
  - IOU
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_ai_inference
sku: 10003420
sidebar_position: 1
sidebar_label: '検出クラスと信頼度の設定'
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/ja/recamera_pro_ai_inference/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# 検出の設定：クラス、しきい値、頻度

reCamera Pro の Web UI には、AI 推論管理ページが組み込まれています。コマンドラインを使わずに、モデルの管理、アップロード、変換、推論パラメータの設定、推論結果のリアルタイム監視を行えます。

ログイン後、左側のメニューで **AI Inference** をクリックします。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_YJH8NuV7ED.png" />

## 機能の概要

AI 推論ページには次のモジュールがあります：

- **Model Management** — モデルファイルの表示、設定、削除、アップロード
- **SenseCraft Model Conversion** — ONNX モデルを RKNN に変換
- **Inference Configuration** — 実行するモデルの選択、推論の有効化・無効化、推論頻度の設定
- **Real-time Inference Monitoring** — 実行中のモデルの出力を表示
- **Inference Output Configuration** — HTTP、MQTT、UART を介して結果を外部システムに送信

## モデル管理

モデル管理エリアには、デバイスに組み込まれたモデルやアップロードされたモデルが一覧表示されます。主な項目は次のとおりです：

| 項目 | 説明 |
|---|---|
| Model File | デバイス上のファイル名 |
| Model Name | 表示名 |
| Framework | 実行時フレームワーク（例：RKNN） |
| Algorithm | アルゴリズムの種類（例：YOLO、nanodet） |
| Type | タスクの種類（例：検出） |
| Version | モデルのバージョン |
| Size | ファイルサイズ |
| Operations | 設定または削除 |

reCamera Pro は、組み込みの検出モデルとユーザーがアップロードしたカスタムモデルに対応しています。物体検出では、人物検出、ヘルメット検出、建設現場の安全管理、車両検出などのモデルを選択できます。

### モデルのアップロード

**Upload Model** をクリックして、ローカルのモデルファイルをアップロードします。アップロードウィンドウでは、ドラッグ＆ドロップまたは手動選択に対応しています。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_NzrWUUba84.png" />

現在、このページでは RKNN モデルファイルのアップロードに対応しています。アップロード後、モデルはモデル管理に表示され、名前、カテゴリ、後処理パラメータを設定できます。

### モデルの設定

各モデルには、基本情報、検出カテゴリ、後処理パラメータを設定するための **Configure** ページがあります。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_fakpGBUpzn.png" />

| 設定項目 | 説明 |
|---|---|
| Model Name | 表示名 |
| Framework | 実行時フレームワーク（例：RKNN） |
| Version | モデルのバージョン |
| Type | タスクの種類（例：物体検出） |
| Algorithm | アルゴリズム（例：YOLOv5） |
| Author | 作成者情報 |
| Description | モデルの説明 |
| Detection Categories | モデルが出力するカテゴリの名前 |
| Post-processing Configuration | IOU、信頼度、max_obj |

検出カテゴリは手動で追加するか、TXT ファイルから一括でインポートできます。カテゴリを設定すると、推論結果は設定したカテゴリ名を使って表示・出力されます。

**後処理パラメータ**は、検出結果のフィルタリング方法を制御します：

| パラメータ | 説明 |
|---|---|
| IOU | バウンディングボックスの非最大抑制に使用する共通部分と和集合の比率のしきい値 |
| Confidence | 物体検出の信頼度のしきい値 |
| max_obj | フレームごとに出力される物体の最大数 |

信頼度を低くすると検出数が増えますが、誤検出も増えます。IOU を高くすると重複するボックスが減ります。使用する場面に合わせて調整してください。

{/* TODO(verify): document recommended confidence/IOU ranges for common scenarios, and confirm max_obj upper limit on production firmware */}

**Save** をクリックして適用します。

## 推論の設定

推論設定エリアでは、AI 推論の実行状態と使用するモデルを制御します。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_PaSSqyKuWi.png" />

| パラメータ | 説明 |
|---|---|
| Inference Enable | AI 推論の有効化または無効化 |
| Running Model | 実行するモデルの選択 |
| Inference Frequency (FPS) | 1 秒あたりに推論を実行するフレーム数 |
| Inference Status | 推論タスクが現在実行中かどうか |
| Real-time Inference FPS | 実際の推論フレームレート |

モデルを選択し、スライダーで推論頻度を設定してから、**Save Configuration** をクリックします。右側には現在の状態（例：**Running**）と実際の FPS が表示されます。

{/* TODO(verify): confirm maximum supported inference frequency and behavior when FPS exceeds model throughput */}

## リアルタイム推論監視

このページには推論出力のリアルタイムログが表示され、バウンディングボックスの座標、クラス ID、信頼度スコア、タイムスタンプのデバッグに役立ちます。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_VulyBOkn3D.png" />

| 項目 | 説明 |
|---|---|
| timestamp | 推論結果のタイムスタンプ |
| task_type | 現在のタスクの種類 |
| class_id | 検出されたクラスの ID |
| class_name | 検出されたクラスの名前 |
| score | 検出の信頼度 |
| bbox | バウンディングボックスの座標 |
| detection_count | 現在のフレームで検出された物体の数 |

監視エリアでは、ログの無効化、一時停止、消去ができます。

## 検出と録画・出力の連携

検出を設定すると、推論結果を次の用途に使用できます：

- **録画の開始** — [イベント録画の設定](/ja/recamera_pro_record_settings/)（AI 推論トリガー）を参照
- **MQTT による結果の送信** — [MQTT による検出結果の送信](/ja/recamera_pro_mqtt/)を参照
- **HTTP または UART による結果の送信** — [HTTP/UART による検出結果の送信](/ja/recamera_pro_http_uart/)を参照

## 関連ページ

- [RKNN モデルのアップロードと設定](/ja/recamera_pro_rknn_upload/)
- [SenseCraft による ONNX から RKNN への変換](/ja/recamera_pro_sensecraft/)
- [画質と低照度](/ja/recamera_pro_image_quality/)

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
