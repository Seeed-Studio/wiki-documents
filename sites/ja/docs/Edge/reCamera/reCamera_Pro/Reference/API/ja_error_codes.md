---
description: API が返すエラーコードを紹介します。
title: エラーコード
keywords:
  - エッジ AI
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_error_codes
sku: 10003420
sidebar_position: 4
last_update:
  date: 12/28/2026
  author: Sizhao zhou
createdAt: '2026-07-15'
updatedAt: '2026-09-21'
url: https://wiki.seeedstudio.com/ja/recamera_pro_api_error_codes/
---

# エラーコード

## エラーコードの区分

エラーコードは機能モジュールごとに区分されています：

| プレフィックス | モジュール |
|---|---|
| `100xx` | デバイスとシステム |
| `200xx` | ライブビュー |
| `300xx` | 録画 |
| `400xx` | AI 推論 |
| `500xx` | ターミナルとログ |

## デバイスとシステム（100xx）

| コード | 説明 |
|---:|---|
| `10001` | パスワードが脆弱すぎます |
| `10002` | トークンの有効期限が切れています |
| `10003` | ファームウェアのダウンロードが既に進行中です |
| `10004` | ポート番号が範囲外です |
| `10005` | ポート番号は既に使用されています |

## HTTP ステータスコード

| HTTP ステータス | 説明 |
|---:|---|
| `200` | リクエストが成功しました |
| `401` | 認証されていないか、トークンが無効です |
| `404` | エンドポイントが見つかりません |
| `405` | メソッドは許可されていません |
| `500` | サーバー内部エラー |

## 認証エラー

リクエストにトークンが含まれていない場合、またはトークンの有効期限が切れている場合、デバイスは次の内容を返します：

```json
{
  "code": 401,
  "message": "Unauthorized: Invalid token or NO token provided"
}
```

対処方法：再度ログインして新しいトークンを取得し、以降のリクエストに `Cookie: token=<JWT_TOKEN>` を含めてください。

## Nginx が処理するエンドポイント

ファイルおよびストレージのリレーエンドポイント（`/api/v1/file`、`/storage/relay/...`）は内部的に Nginx によって処理され、上記の業務エラーコードは使用しません。これらのエンドポイントでは HTTP ステータスコードを確認してください。エラーレスポンスの本文は空で、詳細は `X-Error` レスポンスヘッダーに含まれます。

## 質問と回答

### エンドポイントがここに記載されていないコードを返した場合はどうすればよいですか？

バックエンドモジュールは、それぞれの区分内にモジュール固有の追加コードを定義する場合があります（例：ライブビューの `200xx`）。`message` フィールドで説明を確認し、ファームウェアが最新であることを確認してください。新しいエンドポイントやコードはファームウェアのリリースに伴って追加されます。

### サポート用にログをエクスポートする方法

原因のわからないエラーが繰り返し発生する場合は、デバイスのログを収集してテクニカルサポートに送信してください：

1. デバイスで SSH が有効になっていることを確認し（Web UI の接続設定、または `{"bRunning": true}` を指定した `POST /system/ssh`）、デバイス上でログをアーカイブします：

```bash
ssh root@<DEVICE_IP> "tar -czf /tmp/recamera-pro-logs.tar.gz /var/log"
```

2. アーカイブをコンピューターに転送します：

```bash
scp root@<DEVICE_IP>:/tmp/recamera-pro-logs.tar.gz .
```

3. ファームウェアのバージョンとデバイスのモデルを記録します：

```bash
curl -s -H "Cookie: token=<JWT_TOKEN>" http://<DEVICE_IP>/cgi-bin/entry.cgi/system/device-info
```

ログのアーカイブ、問題の説明（何をしたか、何が起きたか、何を期待していたか。リクエストと正確なエラーコード／メッセージを含む）、ハードウェアのモデルとファームウェアのバージョンを **techsupport@seeed.io** に送信してください。ログを収集するその他の方法については、[サポート用のログ収集](/ja/recamera_pro_qa/#サポート用のログ収集)を参照してください。

## テクニカルサポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけスムーズにご利用いただけるよう、さまざまなサポートを提供しています。お客様のさまざまなご希望やニーズに対応するため、複数の連絡手段をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
