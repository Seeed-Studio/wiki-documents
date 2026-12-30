---
description: 初めての reCamera Pro API 呼び出しを3ステップで開始します。ログインし、トークンを取得して、API を呼び出します。
title: 初めての API 呼び出し
keywords:
  - reCamera
  - reCamera Pro
  - API
  - クイックスタート
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_quick_start
sku: 10003420
sidebar_position: 1.5
last_update:
  date: 12/28/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/ja/recamera_pro_api_quick_start/
createdAt: '2026-07-15'
updatedAt: '2026-12-03'
---

# クイックスタート

このページでは、ログインから初めての API 呼び出しまでを最初から説明します。

## 前提条件

* デバイスの電源が入っており、ネットワークに接続されていること
* デバイスの IP アドレスがわかっていること（このガイドでは例として `192.168.7.200` を使用します）
* ログイン用のユーザー名とパスワードがわかっていること（デフォルトのユーザー名は `admin` です）

## ステップ 1：デバイスへのアクセスを確認する

ウェブブラウザで次の URL を開きます：

```text
https://192.168.7.200
```

デバイスで自己署名証明書を使用した HTTPS が有効になっている場合、ブラウザに証明書が信頼されていないという警告が表示されます。ローカルでのテストでは、警告を無視して続行できます。

## ステップ 2：ログインしてトークンを取得する

ログインエンドポイントには認証が不要です。デバイスにログインリクエストを送信します：

```text
POST https://192.168.7.200/cgi-bin/entry.cgi/system/login
Content-Type: application/json
```

リクエスト本文：

```json
{
  "sUserName": "admin",
  "sPassword": "your_password"
}
```

:::note
HTTPS が有効な場合、パスワードは送信中に TLS によって保護されます。デバイスは `GET /system/key` を通じて RSA 公開鍵も提供します。この公開鍵は、ログインパスワードとパスワード変更時に送信されるパスワードの暗号化に使用されます。詳細は[認証](https://wiki.seeedstudio.com/ja/recamera_pro_api_authentication)を参照してください。
:::

成功すると、次のレスポンスが返されます：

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
| `iStatus` | `0` = パスワードが正しい、`-1` = パスワードが間違っている、`-3` = 失敗が繰り返されたため一時的にロックされている |
| `iAuth` | `1` = ログイン成功、`0` = ログイン失敗、`2` = パスワードの変更が必要 |
| `sWaittime` | ロック時の待機時間（秒） |
| `iLoginAttempts` | 現在の連続ログイン失敗回数。5回失敗するとログインが制限されます |

レスポンスヘッダーには次の内容も含まれます：

```text
Set-Cookie: token=<JWT_TOKEN>; Max-Age=86400; Path=/
```

この `token` は、以降のすべての API リクエストに使用する認証情報です。

## ステップ 3：トークンを使用して API を呼び出す

デバイス情報を取得します：

```text
GET https://192.168.7.200/cgi-bin/entry.cgi/system/device-info
Cookie: token=<JWT_TOKEN>
```

レスポンス：

```json
{
  "sSerialNumber": "RC1126B-20240101-001",
  "sFirmwareVersion": "V1.0.10",
  "sSensorModel": "SC850SL",
  "sBasePlateModel": "Base Board-V1.0,Expand Board-V1.0"
}
```

リクエストにトークンが含まれていない場合、またはトークンの有効期限が切れている場合、デバイスは次のレスポンスを返します：

```json
{
  "code": 401,
  "message": "Unauthorized: Invalid token or NO token provided"
}
```

## トークンの有効期間

トークンの有効期間はデフォルトで24時間です（`Max-Age=86400`）。有効期限が切れたら、再度ログインして新しいトークンを取得してください。

## 次のステップ

* ログイン、ログアウト、パスワード変更の詳細なリファレンスについては、[認証](https://wiki.seeedstudio.com/ja/recamera_pro_api_authentication)を参照してください
* レスポンス形式とフィールドの命名規則については、[共通規約](https://wiki.seeedstudio.com/ja/recamera_pro_api_common_conventions)を参照してください
* 機能別に整理されたエンドポイントの説明については、[デバイスとシステム](https://wiki.seeedstudio.com/ja/recamera_pro_api_device-and-system)およびその他の API リファレンスページを参照してください

## 質問と回答

### ログインリクエストが iStatus=-3 で失敗した場合はどうすればよいですか？

5回連続で失敗すると、IP アドレスに基づくロックがかかります。`sWaittime` 秒待ってから再試行してください。

### サポート用にログをエクスポートする方法

初めての API 呼び出しが繰り返し失敗する場合は、デバイスのログを収集してテクニカルサポートに送信してください：

1. デバイスで SSH が有効になっていることを確認し（ウェブ UI の接続設定、または `{"bRunning": true}` を指定した `POST /system/ssh`）、デバイス上でログをアーカイブします：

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

ログのアーカイブ、問題の説明（実行した操作／発生した事象／期待した結果）、ハードウェアのモデルとファームウェアのバージョンを **techsupport@seeed.io** に送信してください。その他のログ収集方法については、[サポート用のログ収集](/ja/recamera_pro_qa/#サポート用のログを収集する)を参照してください。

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
