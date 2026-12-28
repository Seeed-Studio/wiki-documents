---
description: 初めての reCamera Pro API 呼び出しを3ステップで始めましょう。ログインし、トークンを取得して、API を呼び出します。
title: 初めての API 呼び出し
keywords:
  - reCamera
  - reCamera Pro
  - API
  - クイックスタート
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_quick_start
sku: 10003420
sidebar_position: 14
last_update:
  date: 09/21/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/ja/recamera_pro_api_quick_start/
createdAt: '2026-07-15'
updatedAt: '2026-09-21'
---

# クイックスタート

このページでは、ログインから初めての API 呼び出しまでを最初から説明します。

## 前提条件

* デバイスの電源が入っており、ネットワークに接続されていること
* デバイスの IP アドレスがわかっていること（このガイドでは例として `192.168.7.200` を使用します）
* ログイン用のユーザー名とパスワードがわかっていること（デフォルトのユーザー名は `admin` です）

## ステップ1：デバイスへのアクセスを確認する

ウェブブラウザで次の URL を開きます：

```text
https://192.168.7.200
```

デバイスで自己署名証明書を使用した HTTPS が有効になっている場合、ブラウザに証明書が信頼されていないという警告が表示されます。ローカルでのテストでは、警告を無視して続行できます。

## ステップ2：ログインしてトークンを取得する

ログインエンドポイントには認証は必要ありません。デバイスにログインリクエストを送信します：

```text
POST https://192.168.7.200/cgi-bin/entry.cgi/system/login
Content-Type: application/json
```

リクエストボディ：

```json
{
  "sUserName": "admin",
  "sPassword": "your_password"
}
```

:::note
ログインパスワードは平文で送信されます。HTTPS が有効な場合、パスワードは送信中に TLS によって保護されます。
:::

成功した場合、レスポンスは次のようになります：

```json
{
  "iStatus": 0,
  "iAuth": 1,
  "sWaittime": 0
}
```

| フィールド | 説明 |
|---|---|
| `iStatus` | `0` = パスワードが正しい、`-1` = パスワードが間違っている、`-3` = 繰り返し失敗したため一時的にロックされている |
| `iAuth` | `1` = ログイン成功、`0` = ログイン失敗、`2` = パスワードの変更が必要 |
| `sWaittime` | ロック時の待機時間（秒） |

レスポンスヘッダーには次の内容も含まれます：

```text
Set-Cookie: token=<JWT_TOKEN>; Max-Age=86400; Path=/
```

この `token` は、以降のすべての API リクエストに使用する認証情報です。

## ステップ3：トークンを使用して API を呼び出す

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

* ログインとパスワード変更の詳細については、[認証](https://wiki.seeedstudio.com/ja/recamera_pro_api_authentication)を参照してください
* レスポンス形式とフィールドの命名規則については、[共通規約](https://wiki.seeedstudio.com/ja/recamera_pro_api_common_conventions)を参照してください
* 機能別のエンドポイントの説明については、[API リファレンス](https://wiki.seeedstudio.com/ja/recamera_pro_api_reference)を参照してください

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
