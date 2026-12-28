---
description: このページでは、ベースアドレス、プロトコル、認証方法など、API の概要を説明します。まずこのページを参照して、全体像を把握してください。
title: はじめに
keywords:
  - エッジ AI
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_introduction
sku: 10003420
sidebar_position: 1
last_update:
  date: 12/25/2026
  author: Sizhao zhou
createdAt: '2026-07-15'
updatedAt: '2026-09-21'
url: https://wiki.seeedstudio.com/ja/recamera_pro_api_introduction/
---

# はじめに

reCamera RV1126B は、デバイス情報の取得、システムパラメータの設定、ネットワークの管理、音声と映像の制御、AI 推論の実行、ファイルの管理、ファームウェアの更新を行うための HTTP ベースの Web API を提供します。

## 基本情報

| 項目 | 説明 |
|---|---|
| デバイス IP | デフォルトは `192.168.42.1`。実際のアドレスはネットワークによって異なります |
| プロトコル | HTTP または HTTPS |
| ベースパス | `/cgi-bin/entry.cgi` |
| コンテンツタイプ | `application/json` |
| 認証 | Cookie を介した JWT トークン |

## URL の構造

すべての CGI API エンドポイントは、次の構造に従います：

```text
http://<DEVICE_IP>/cgi-bin/entry.cgi/<api_category>/<resource>/<sub_resource>
```

例えば、デバイス情報を取得するには：

```text
http://192.168.42.1/cgi-bin/entry.cgi/system/device-info
```

シリアルポート、ファイル、ストレージリレーの API など、一部のエンドポイントは CGI ベースパスを経由せず、直接アクセスします：

```text
http://<DEVICE_IP>/api/v1/device/serial-port
http://<DEVICE_IP>/api/v1/file?path=/mnt/sdcard/test.mp4
http://<DEVICE_IP>/storage/relay/<relay_uuid>
```

## ドキュメントの概要

| ドキュメント | 内容 |
|---|---|
| クイックスタート | ログインして初めての API 呼び出しを行うまでの手順 |
| 認証 | ログインの流れ、トークンの使用方法、パスワードの変更 |
| 共通規約 | レスポンス形式、フィールドの命名、エラーコード |
| API リファレンス | 機能別に整理されたエンドポイントの詳細な説明 |
| エラーコード | エラーコードのリファレンス |
| よくある質問 | よくある質問とその回答 |

## 質問と回答

### CGI ベースパスが必要なエンドポイントはどれですか？

ほとんどのエンドポイントは `http://<DEVICE_IP>/cgi-bin/entry.cgi/<api_category>/<resource>` を使用します。シリアルポート（`/api/v1/device/serial-port`）、基本ファイル（`/api/v1/file`）、ストレージリレー（`/storage/relay/...`）のエンドポイントは、CGI プレフィックスのない直接パスです。認証不要と明記されていない限り、これらすべてにトークン Cookie が必要です。

### API を呼び出したことがない場合は、どこから始めればよいですか？

[初めての API 呼び出し](/ja/recamera_pro_api_quick_start/)に従ってログインし、最初のリクエストを送信してから、[認証](/ja/recamera_pro_api_authentication)と[共通規約](/ja/recamera_pro_api_common_conventions)をお読みください。

### サポート用にログをエクスポートする方法

API 呼び出しが失敗し、原因を特定できない場合は、デバイスのログを収集してテクニカルサポートに送信してください：

1. デバイスで SSH が有効になっていることを確認し（Web UI の接続設定、または `{"bRunning": true}` を指定した `POST /system/ssh`）、デバイス上でログをアーカイブします：

```bash
ssh root@<DEVICE_IP> "tar -czf /tmp/recamera-pro-logs.tar.gz /var/log"
```

2. アーカイブをコンピューターに取得します：

```bash
scp root@<DEVICE_IP>:/tmp/recamera-pro-logs.tar.gz .
```

3. ファームウェアのバージョンとデバイスのモデルを記録します：

```bash
curl -s -H "Cookie: token=<JWT_TOKEN>" http://<DEVICE_IP>/cgi-bin/entry.cgi/system/device-info
```

ログのアーカイブ、問題の説明（実行した操作／発生した事象／期待した結果）、ハードウェアのモデルとファームウェアのバージョンを **techsupport@seeed.io** に送信してください。ログを収集するその他の方法については、[サポート用のログ収集](/ja/recamera_pro_collect_logs/)を参照してください。

## テクニカルサポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数の連絡手段をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
