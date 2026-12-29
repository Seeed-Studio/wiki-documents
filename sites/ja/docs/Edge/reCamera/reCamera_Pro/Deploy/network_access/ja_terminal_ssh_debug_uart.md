---
description: WebUI ターミナル、SSH、または DEBUG UART シリアルコンソールを通じて reCamera Pro のコマンドラインにアクセスし、それぞれの使い分けを学びます。
title: ターミナル、SSH、デバッグ UART
keywords:
  - reCamera
  - reCamera Pro
  - ターミナル
  - SSH
  - UART
  - デバッグ
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_terminal
sku: 10003420
sidebar_position: 2
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/ja/recamera_pro_terminal/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# ターミナル、SSH、デバッグ UART

reCamera Pro にはコマンドラインにアクセスする方法が3つあり、それぞれ異なる状況で役立ちます。

| 方法 | ネットワークが必要 | 使用する場面 |
| --- | --- | --- |
| WebUI ターミナルコンソール | はい | 追加ツールを使わず、ブラウザから簡単に確認する場合 |
| SSH | はい | スクリプトの実行、ファイル転送、長時間の開発作業 |
| DEBUG UART シリアルコンソール | いいえ | デバイスが起動しない場合、ネットワーク設定に誤りがある場合、または起動ログが必要な場合 |

## WebUI ターミナルコンソール

ターミナルコンソールを使用すると、追加の SSH ツールを使わずに、Web UI から reCamera Pro のシステムターミナルに直接ログインできます。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_2dvKqObUbo.png" />

次のデフォルトアカウントでログインします。

```bash
Username: root
Password: recamera
```

同じ Web UI ページには、ログのリアルタイム確認、フィルタリング、ダウンロードができるシステムログ画面もあります。[ログの収集](/ja/recamera_pro_qa/#サポート用のログを収集)を参照してください。

## SSH

デバイスにネットワーク経由で接続できる場合、SSH は開発に最も便利なアクセス方法です。ファイル転送（`scp`）、ポートフォワーディング、長時間のセッションに対応しています。同じネットワーク上のコンピューターから接続します（USB 仮想 Ethernet のデフォルトアドレスは `192.168.42.1`）。

```bash
ssh root@192.168.42.1
```

{/* TODO(verify): confirm the SSH default credentials on stock Buildroot firmware (whether root login uses the same password as the WebUI terminal console) and whether SSH is enabled out of the box */}

## DEBUG UART シリアルコンソール

DEBUG UART はデバッグ専用です。ネットワーク設定なしで動作し、起動時の出力を表示するため、デバイスが起動しない場合や IP アドレスが不明な場合の復旧手段となります。

デバッグ用シリアルポートのボーレートは **1500000** で、ハードウェアインターフェースの規格は MX1.25 です。ピンの配列を以下に示します。

![DEBUG_UART_PIN](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/DEBUG_UART_PIN.jpg)

### DEBUG UART を接続する

1. USB-シリアル変換器を用意します。変換器の TX をデバイスの RX ピンに接続し、変換器の RX をデバイスの TX ピンに接続します。GND も忘れずに接続してください。
2. デバイスの電源を入れると、変換器を通じてデバイスのデバッグ情報が表示されます。

![DEBUG_UART_SHOW](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/DEBUG_UART_SHOW.png)

:::note
シリアルツールのボーレートを 1500000 に設定してください。ボーレートが一致しないと、出力が文字化けします。
:::

{/* TODO(verify): confirm the DEBUG UART console login account on stock firmware and whether it accepts the same root credentials as the WebUI terminal */}

## 関連ページ

- [UART の使用方法](/ja/recamera_pro_uart_usage/) — 拡張インターフェース上の2つ目のシリアルポート。WebUI のトリガーや AI 推論結果の出力に使用します
- [ログの収集](/ja/recamera_pro_qa/#サポート用のログを収集) — トラブルシューティングやサポートのためにログを収集します

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数の連絡手段をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
