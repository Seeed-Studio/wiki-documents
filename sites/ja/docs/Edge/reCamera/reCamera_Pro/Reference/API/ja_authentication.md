---
description: API を使用してデバイスにログインする方法を紹介します。
title: 認証
keywords:
  - エッジ AI
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_authentication
sku: 10003420
sidebar_position: 2
last_update:
  date: 12/25/2026
  author: Sizhao zhou
createdAt: '2026-07-15'
updatedAt: '2026-09-21'
url: https://wiki.seeedstudio.com/ja/recamera_pro_api_authentication/
---

# 認証

reCamera は JWT トークン認証を使用します。ログインに成功すると、デバイスは `Set-Cookie` レスポンスヘッダーを通じてトークンを返します。以降のリクエストにはこのトークンを含める必要があります。

## エンドポイントの概要

| メソッド | パス | 用途 | ログインが必要 |
|---|---|---|---|
| GET | `/system/key` | RSA 公開鍵を取得する（ログインパスワードの暗号化とパスワード変更に使用） | いいえ |
| POST | `/system/login` | ログインしてトークンを取得する | いいえ |
| POST | `/system/logout` | ログアウトして現在のセッションを無効にする | はい |
| GET | `/system/check` | 初回ログインかどうかを確認する | いいえ |
| PUT | `/system/password` | 管理者パスワードを変更する | はい |

## ログイン

### リクエスト

```text
POST /cgi-bin/entry.cgi/system/login
Content-Type: application/json
```

リクエスト本文：

```json
{
  "sUserName": "admin",
  "sPassword": "your_password"
}
```

| フィールド | 説明 |
|---|---|
| `sUserName` | ログインユーザー名。デフォルトは `admin` |
| `sPassword` | ログインパスワード |

:::note
`/system/key` が返す RSA 公開鍵は、ログインパスワードとパスワード変更時に送信するパスワードの暗号化に使用されます。通信中の認証情報も TLS で保護されるよう、可能な限り HTTPS を使用してください。
:::

### レスポンス

```json
{
  "iStatus": 0,
  "iAuth": 1,
  "sWaittime": 0,
  "iLoginAttempts": 1
}
```

| フィールド | 説明 |
|---|---|
| `iStatus` | `0` = パスワードが正しい、`-1` = パスワードが間違っている、`-3` = 一時的にロックされている |
| `iAuth` | `1` = ログイン成功、`0` = ログイン失敗、`2` = パスワード変更が必要 |
| `sWaittime` | ロック時の待機時間（秒） |
| `iLoginAttempts` | 現在の連続ログイン失敗回数。5 回失敗するとログインが制限される |

### トークンの取得

ログインに成功すると、レスポンスヘッダーに `Set-Cookie` が含まれます：

```text
Set-Cookie: token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXUyJ9...; Max-Age=86400; Path=/
```

トークンの有効期間は `Max-Age` で決まり、デフォルトは 86400 秒（24 時間）です。

### トークンの使用

認証が必要なすべてのリクエストでは、Cookie ヘッダーにトークンを含める必要があります：

```text
Cookie: token=<JWT_TOKEN>
```

例えば、デバイス情報を取得するには：

```text
GET /cgi-bin/entry.cgi/system/device-info
Cookie: token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXUyJ9...
```

トークンがない場合や有効期限が切れている場合、デバイスは次を返します：

```json
{
  "code": 401,
  "message": "Unauthorized: Invalid token or NO token provided"
}
```

### ログインのロックアウト

デバイスは IP アドレスに基づいてログイン失敗回数を制限します。パスワードを繰り返し間違えると、`iLoginAttempts` が増加します。上限（5 回）に達すると、デバイスは `iStatus=-3` と `sWaittime` の値を返します。再試行するには、ロックアウトが解除されるまで待つ必要があります。

## ログアウト

```text
POST /cgi-bin/entry.cgi/system/logout
Cookie: token=<JWT_TOKEN>
```

レスポンス：

```json
{
  "code": 0,
  "message": "success"
}
```

`code=0` は成功を意味し、それ以外の値は失敗を示します。ログアウト後は現在のトークンを使用せず、再度ログインして新しいトークンを取得してください。

## 初回ログインの確認

```text
GET /cgi-bin/entry.cgi/system/check
```

レスポンス：

```json
{
  "bFirst": false
}
```

`bFirst=true` は、デバイスが初回ログインの手順中であり、デフォルトのパスワードを変更する必要があることを示します。

## パスワードの変更

パスワードを変更するには、まず RSA 公開鍵を取得し、古いパスワードと新しいパスワードを暗号化してから送信する必要があります。

### 公開鍵の取得

```text
GET /cgi-bin/entry.cgi/system/key
```

レスポンス：

```json
{
  "sPublicKey": "-----BEGIN RSA PUBLIC KEY-----\nMIIBCgKCAQEA...\n-----END RSA PUBLIC KEY-----"
}
```

| フィールド | 説明 |
|---|---|
| `sPublicKey` | RSA 公開鍵。パスワード変更時のパスワード暗号化に使用 |

### パスワードの暗号化

パスワードの SHA256 ハッシュを 16 進数文字列として計算し、RSA PKCS1v15 パディングを使用して公開鍵で暗号化した後、結果を Base64 エンコードします。

### 変更の送信

```text
PUT /cgi-bin/entry.cgi/system/password
Content-Type: application/json
```

リクエスト本文：

```json
{
  "sUserName": "admin",
  "sOldPassword": "<encrypted_old_password>",
  "sNewPassword": "<encrypted_new_password>"
}
```

| フィールド | 説明 |
|---|---|
| `sUserName` | ユーザー名 |
| `sOldPassword` | 暗号化された古いパスワード |
| `sNewPassword` | 暗号化された新しいパスワード |

成功時のレスポンス：

```json
{
  "code": 0,
  "message": "success"
}
```

エラーコード：

| コード | 説明 |
|---:|---|
| `10001` | 新しいパスワードが脆弱すぎる |
| `10002` | トークンの有効期限が切れているため、再度ログインする |

パスワードを変更すると、現在のトークンが無効になる場合があります。再度ログインして新しいトークンを取得してください。

## よくある質問

### ログイン時に iStatus=-3 が返された場合はどうすればよいですか？

ログインに繰り返し失敗したため、IP アドレスに基づくロックアウトが発動しました（失敗 5 回）。`sWaittime` 秒待ってから、正しいパスワードで再試行してください。

### 明示的にログアウトする必要がありますか？

共有クライアントや一時的なクライアントでは、使用後に `POST /system/logout` を呼び出してセッショントークンを無効にしてください。トークンは `Max-Age`（デフォルトでは 24 時間）が経過すると自動的に失効します。

### サポート用にログをエクスポートする方法

認証の問題が解決しない場合は、デバイスのログを収集してテクニカルサポートに送信してください：

1. デバイスで SSH が有効になっていることを確認し（Web UI の接続設定、または `{"bRunning": true}` を指定した `POST /system/ssh`）、デバイス上でログをまとめます：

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

ログのアーカイブ、問題の説明（実行した操作／発生した事象／期待した結果）、ハードウェアのモデルとファームウェアのバージョンを **techsupport@seeed.io** に送信してください。その他のログ収集方法については、[サポート用ログの収集](/ja/recamera_pro_collect_logs/)を参照してください。

## テクニカルサポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>