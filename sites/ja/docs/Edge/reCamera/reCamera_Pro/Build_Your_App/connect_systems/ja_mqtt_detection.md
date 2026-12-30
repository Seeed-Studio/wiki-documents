---
description: reCamera Pro から MQTT ブローカーに AI 検出結果を送信し、ダッシュボード、自動化プラットフォーム、カスタムアプリケーションと連携します。
title: MQTT で検出結果を送信する
keywords:
  - reCamera
  - reCamera Pro
  - MQTT
  - AI 推論
  - 検出出力
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_mqtt
sku: 10003420
sidebar_position: 1
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/ja/recamera_pro_mqtt/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# MQTT で検出結果を送信する

reCamera Pro は、MQTT を介して AI 推論結果を外部システムに出力できます。これは、ダッシュボード（Home Assistant、Node-RED など）、自動化プラットフォーム、検出イベントを購読するカスタムアプリケーションとの連携に役立ちます。

## MQTT 出力を設定する

1. Web UI で **AI Inference** → **Inference Output Configuration** に移動します。
2. 出力テンプレート、タスクの種類、出力方法として **MQTT** を選択します。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_WaXFL9Pz9G.png" />

{/* TODO(verify): document MQTT broker configuration fields (broker address, port, topic, username/password, TLS), and confirm whether the Web UI exposes these or if they require SSH/API configuration */}

## 出力形式

MQTT メッセージのペイロードには通常、次の項目が含まれます：

| フィールド | 説明 |
|---|---|
| timestamp | 推論結果のタイムスタンプ |
| task_type | 現在のタスクの種類 |
| class_id | 検出されたクラスの ID |
| class_name | 検出されたクラスの名前 |
| score | 検出の信頼度 |
| bbox | バウンディングボックスの座標 |
| detection_count | 現在のフレームで検出されたオブジェクトの数 |

{/* TODO(verify): confirm exact MQTT payload JSON schema and topic naming convention on production firmware */}

## 関連ページ

- [検出を設定する](/ja/recamera_pro_ai_inference/)
- [HTTP/UART で検出結果を送信する](/ja/recamera_pro_http_uart/)
- [Home Assistant の音声検知による写真アラート](/ja/recamera_pro_ha_sound_alert/)

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
