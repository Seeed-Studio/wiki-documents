---
description: GPIO ピン、シリアルコマンド、または HTTPS リクエストを使用して、外部デバイスから reCamera Pro の写真撮影や動画録画をトリガーします。
title: 外部デバイスから撮影をトリガーする
keywords:
  - reCamera
  - reCamera Pro
  - GPIO
  - UART
  - シリアルトリガー
  - HTTPS トリガー
  - 外部トリガー
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_uart_usage
sku: 10003420
sidebar_position: 3
sidebar_label: '外部デバイスから録画をトリガーする'
last_update:
  date: 12/28/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/ja/recamera_pro_uart_usage/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# 外部デバイスから撮影をトリガーする

reCamera Pro には、システムデバッグ用の **DEBUG UART** と、Web UI からのトリガーおよび AI 推論データの受信用に拡張ポートに設けられた **UART インターフェース**の 2 つのシリアルポートがあります。GPIO および HTTPS トリガーと組み合わせることで、カメラを外部コントローラー、センサー、自動化システムと連携できます。

![ハードウェアベースボードのインターフェース図](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/base_board_pin.png)
![拡張ポートの回路図](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/EXT_GPIO.jpg)

## DEBUG UART の接続

デバッグ用シリアルポートのボーレートは **1500000**、ハードウェアインターフェースは **MX1.25** です。

![DEBUG_UART_PIN](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/DEBUG_UART_PIN.jpg)

1. USB-シリアル変換器を用意します。
2. 変換器とデバイスの間で、TX→RX、RX→TX、GND→GND を接続します。
3. デバイスの電源を入れると、変換器を通じてデバッグ情報を確認できます。

![DEBUG_UART_SHOW](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/DEBUG_UART_SHOW.png)

{/* TODO(verify): デバッグ UART のボーレートが設定可能か、1500000 に固定されているかを確認する */}

## 拡張 UART を使用したトリガー

### 拡張ポートの接続

1. **10 ピン MX1.25 ケーブル**を用意し、拡張インターフェースに接続します。
2. 上の拡張ポート図に従い、USB-TTL 変換器に TX→RX、RX→TX、GND→GND を接続します。

### ボーレートの設定

**Device Info** → **Connection Settings** で、シリアルポートのボーレートを設定します。

![UART 接続設定](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/UART_CONNECT_CONFIG.png)

### シリアルポートトリガー

1. **Recording Settings** → **Recording Configuration** → **Serial Port Trigger** で、**Configure** をクリックしてトリガーコマンドを設定します。

![UART トリガー設定](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/UART_TRIGGER_CONFIG.png)

2. シリアルポートツールを開き、正しいシリアルポートを選択して、トリガーコマンドを送信します。

![UART コマンド送信](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/UART_SEND_COMMAND.png)

3. **Recording Settings** → **File Preview** で、撮影した写真または動画を確認します。

![UART ファイルプレビュー](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/DEBUG_UART_FILE_SHOW.png)

:::note
トリガーコマンドは **ASCII 形式**でのみ送信できます。16 進数での送信および中国語の文字には対応していません。
:::

### AI 推論結果の受信

1. **AI Inference** → **Output Method** で、**Serial Port** を選択します。

![UART AI 出力設定](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/UART_AI_OUTPUT_CONFIG.png)

2. シリアルポートツールを開いて、推論結果を確認します。

![UART AI 出力](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/UART_AI_OUTPUT.png)

{/* TODO(verify): 推論結果の正確なシリアルデータ形式と、リアルタイム監視ログのフィールドに一致するかどうかを文書化する */}

## GPIO トリガー

GPIO トリガーは **Recording Settings** → **Recording Configuration** → **GPIO Trigger** で設定します。

| 設定項目 | 説明 |
|---|---|
| GPIO ピン名 | GPIO ピンを選択 |
| ピンの状態 | ピンのデフォルト状態（フローティングなど） |
| トリガー信号 | トリガーレベル（ハイレベルなど） |
| デバウンス時間 | ミリ秒単位のデバウンス時間 |

外部センサー、ボタン、ドア用マグネットセンサー、PIR センサー、リレーとの連携に適しています。

{/* TODO(verify): 拡張ポートで使用可能な GPIO ピンとその電圧レベルを文書化する */}

## HTTPS トリガー

HTTPS トリガーは **Recording Settings** → **Recording Configuration** → **HTTPS Trigger** で設定します。このページには、外部システムから呼び出せる HTTPS トリガーアドレスが表示されます。

サードパーティのプラットフォーム、警報システム、自動化スクリプトとの連携に適しています。

{/* TODO(verify): HTTPS トリガーの正確な URL 形式、HTTP メソッド、リクエスト本文のスキーマを文書化する */}

## 関連ページ

- [イベント録画の設定](/ja/recamera_pro_record_settings/)
- [HTTP/UART で検出結果を送信する](/ja/recamera_pro_http_uart/)
- [GPIO ピンガイド](/ja/recamera_pro_gpio_guide/)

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
