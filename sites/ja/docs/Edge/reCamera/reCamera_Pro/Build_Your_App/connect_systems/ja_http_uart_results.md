---
description: reCamera Pro から HTTP または UART シリアルポートを介して AI 検出結果を外部システムに送信します。
title: HTTP または UART で検出結果を送信する
keywords:
  - reCamera
  - reCamera Pro
  - HTTP
  - UART
  - AI 推論
  - 検出結果の出力
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_http_uart
sku: 10003420
sidebar_position: 2
last_update:
  date: 12/28/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/ja/recamera_pro_http_uart/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# HTTP または UART で検出結果を送信する

[MQTT](/ja/recamera_pro_mqtt/) に加え、reCamera Pro は HTTP および UART を介して AI 推論結果を外部システムに出力できます。

## HTTP 出力

Web UI で **AI Inference** → **Inference Output Configuration** に移動し、出力方法として **HTTP** を選択します。

{/* TODO(verify): HTTP 出力の設定項目（送信先 URL、メソッド、ヘッダー、ペイロード形式）を文書化し、reCamera Pro が推論結果の JSON を含む POST リクエストを送信するか確認する */}

HTTP 出力は、REST API、Webhook、カスタムバックエンドサービス、または HTTP リクエストを受け付けるサードパーティープラットフォームとの連携に適しています。

## UART 出力

UART 出力は、拡張インターフェースのシリアルポートを介して推論結果を送信します。シリアルプロトコルで通信する外部コントローラー、MCU、産業機器との連携に役立ちます。

### UART 出力を設定する

1. **AI Inference** → **Output Method** で、**Serial Port** を選択します。

![UART AI 出力の設定](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/UART_AI_OUTPUT_CONFIG.png)

2. シリアルポートツールを開き、推論結果を受信します。

![UART AI 出力結果](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/UART_AI_OUTPUT.png)

### 出力形式

UART 出力には、リアルタイム推論監視ログと同じフィールド（タイムスタンプ、タスクの種類、クラス ID、クラス名、スコア、バウンディングボックス、検出数）が含まれます。

{/* TODO(verify): UART 出力のボーレート（Device Info → Connection Settings で設定）、データ形式（JSON 行形式か、プレーンテキストか）、および検出数が 0 より大きい場合にのみ出力されるのか、すべてのフレームで出力されるのかを確認する */}

:::note
シリアルポートによるトリガーのコマンド（[外部デバイスからキャプチャをトリガーする](/ja/recamera_pro_uart_usage/)を参照）は、ASCII 形式でのみ送信できます。HEX 形式での送信および中国語の文字には対応していません。
:::

## 関連ページ

- [検出を設定する](/ja/recamera_pro_ai_inference/)
- [MQTT で検出結果を送信する](/ja/recamera_pro_mqtt/)
- [外部デバイスからキャプチャをトリガーする](/ja/recamera_pro_uart_usage/)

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
