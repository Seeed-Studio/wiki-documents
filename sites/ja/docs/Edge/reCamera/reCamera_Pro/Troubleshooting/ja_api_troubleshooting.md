---
description: ログインエラー、トークンの有効期限切れ、ネットワークの変更、HTTPS 証明書、API パスの問題など、reCamera Pro Web API でよく発生する障害を診断して解決します。
title: API 呼び出しのトラブルシューティング
keywords:
  - エッジ AI
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_faq
sku: 10003420
sidebar_position: 3
last_update:
  date: 12/25/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/ja/recamera_pro_api_faq/
createdAt: '2026-07-15'
updatedAt: '2026-12-03'
---

# API 呼び出しのトラブルシューティング

## ログイン

### ログイン時に iStatus=-1 が返される場合はどうすればよいですか？

パスワードが正しくありません。ユーザー名とパスワードが正しいことを確認してください。デフォルトのユーザー名は `admin` です。

### ログイン時に iStatus=-3 が返される場合はどうすればよいですか？

ログインの失敗が繰り返されたため、IP アドレスに基づくロックアウトが発生しました。ロックアウトが解除されるまで `sWaittime` 秒待ってから、再試行してください。

### ログインは成功するものの、その後の API 呼び出しで 401 が返される場合はどうすればよいですか？

トークンがないか、有効期限が切れています。リクエストヘッダーに `Cookie: token=<JWT_TOKEN>` が含まれていること、およびトークンの有効期間である 24 時間を超えていないことを確認してください。有効期限が切れている場合は、再度ログインしてください。

### トークンの有効期間はどのくらいですか？

トークンの有効期間はデフォルトで 24 時間です（`Max-Age=86400`）。有効期限が切れたら、再度ログインして新しいトークンを取得してください。

## ネットワーク

### ネットワーク設定を変更した後、デバイスにアクセスできなくなった場合はどうすればよいですか？

IP アドレス、ゲートウェイ、または Wi-Fi パラメーターを変更すると、デバイスのアドレスが変わる場合があります。新しいアドレスでデバイスにアクセスするか、ネットワークに直接接続して復旧してください。

### /network/wlan と /network/wifi の違いは何ですか？

`/network/wlan` は無線 IPv4 の設定（アドレス、ゲートウェイ、マスク、DNS）に使用します。`/network/wifi` は現在の Wi-Fi 接続情報の取得、接続、切断に使用します。

### Wi-Fi に接続する際、sSsid には何を指定すればよいですか？

`sSsid` は Wi-Fi ネットワークの一意の識別子です。まず `/network/wifi-list` を呼び出し、リスト内の `sBssid` の値を使用して接続してください。

## HTTPS

### HTTPS でアクセスすると、ブラウザーに信頼されていない証明書の警告が表示される場合はどうすればよいですか？

デバイスは自己署名証明書を使用しています。ローカルでのテストでは、警告を無視して続行できます。本番環境に導入する場合は、信頼された証明書をインストールしてください。

### HTTPS を有効にした後、HTTP でデバイスにアクセスできない場合はどうすればよいですか？

HTTPS を有効にした後は、以降のすべてのアクセスに `https://<DEVICE_IP>` を使用してください。

## API パス

### /api/v1/ で始まるパスと /cgi-bin/ で始まるパスがあるのはなぜですか？

ほとんどのエンドポイントには CGI ベースパス `/cgi-bin/entry.cgi` が必要です。シリアルポート（`/api/v1/device/serial-port`）、基本ファイル（`/api/v1/file`）、ストレージリレー（`/storage/relay/...`）のエンドポイントは、CGI レイヤーを経由しない直接パスです。

### エンドポイントから 404 が返されるのはなぜですか？

現在のファームウェアバージョンにそのエンドポイントが実装されていないか、パスが正しく構成されていない可能性があります。パスに `/cgi-bin/entry.cgi` が必要かどうかを確認し、ファームウェアのバージョンを確認してください。

## ストレージとキャプチャ

### /storage/relay/... の URL が機能しなくなったのはなぜですか？

リレーディレクトリは一時的なもので、一定時間操作がないと有効期限が切れます（デフォルトは 300 秒）。`POST /record/storage/control` で再度 `RELAY` をリクエストしてタイムアウトを更新し、`dRelayStatus` の `iRelayTimeoutRemain` を確認してください。スロットは `CONFIGURED` 以上の状態である必要があります。

### キャプチャの開始は成功したものの、ファイルが見つからない場合は何を確認すればよいですか？

キャプチャは非同期で実行されます。`GET /record/capture/status` を定期的に呼び出し、`dLastCapture.sStatus`（`PENDING` → `WRITING` → `COMPLETED`）を確認してください。`sOutput` が `/mnt` 以下の絶対パスであり、ストレージスロットが `READY` 状態であることを確認してください。

### ファームウェアの更新でコード 10003 が返される場合はどうすればよいですか？

ファームウェアのダウンロードがすでに進行中です。`GET /system/firmware-download-progress` で確認し、完了するまで待つか、`POST /system/firmware-download-cancel` でキャンセルしてください。

## ログのエクスポート

### サポート用にログをエクスポートする方法

上記の手順で問題が解決しない場合は、デバイスのログを収集してテクニカルサポートに送信してください：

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

ログアーカイブ、問題の説明（実行した操作／発生した事象／期待した結果）、ハードウェアモデル、ファームウェアバージョンを **techsupport@seeed.io** に送信してください。Web UI のシステムログのダウンロードを含む、その他のログ収集方法については、[サポート用ログの収集](/ja/recamera_pro_collect_logs/)を参照してください。

レスポンスステータスコードの全一覧については、[API エラーコード](/ja/recamera_pro_api_error_codes/)を参照してください。API の一般的な使用方法については、[API の概要](/ja/recamera_pro_api_introduction/)から始めてください。

## テクニカルサポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のコミュニケーション窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
