---
description: このページでは、レスポンス形式、フィールドの命名規則、URLの連結方法など、すべてのインターフェースに適用される共通ルールを説明します。最初にこのページを読むことをお勧めします。そうすることで、後から個別のインターフェースを確認する際に、このページを頻繁に参照する必要がなくなります。
title: 共通規則
keywords:
  - エッジAI
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_common_conventions
sku: 10003420
sidebar_position: 3
last_update:
  date: 12/28/2026
  author: Sizhao zhou
createdAt: '2026-07-15'
updatedAt: '2026-09-21'
url: https://wiki.seeedstudio.com/ja/recamera_pro_api_common_conventions/
---

# 共通規則

## レスポンス形式

### 読み取りエンドポイント

読み取りエンドポイント（GET）は通常、`code` フィールドを含まず、業務データオブジェクトを直接返します。例：

```json
{
  "sSerialNumber": "RC1126B-20240101-001",
  "sFirmwareVersion": "V1.0.10"
}
```

### 操作エンドポイント

操作エンドポイント（POST、PUT、DELETE）は、`code` と `message` を含むオブジェクトを返します：

```json
{
  "code": 0,
  "message": "success"
}
```

`code=0` は成功を意味します。`code` がゼロ以外の場合はエラーを示し、`message` に説明が記載されます。

### Nginxが処理するエンドポイント

ファイルおよびストレージ中継エンドポイント（`/api/v1/file`、`/storage/relay/...`）は、内部的にNginxによって処理されます。これらは `code`/`message` の規則や型を示すフィールドの命名規則に**従いません**。これらのエンドポイントでは、代わりにHTTPステータスコードを確認してください。エラーレスポンスの本文は空で、詳細は `X-Error` レスポンスヘッダーに記載されます。

### エラーレスポンス

リクエストが失敗すると、デバイスは次を返します：

```json
{
  "code": 401,
  "message": "Unauthorized: Invalid token or NO token provided"
}
```

## フィールドの命名

JSONフィールド名にはキャメルケースを使用します。先頭の文字はデータ型を示します：

| 接頭辞 | 型 | 例 |
|---|---|---|
| `i` | 整数 | `iCpuUsage` |
| `f` | 浮動小数点数 | `fTemperature` |
| `s` | 文字列 | `sSerialNumber` |
| `b` | 真偽値 | `bRunning` |
| `l` | リスト | `lDetection` |
| `d` | オブジェクト | `dIpv4` |

## URLの構築

### CGIエンドポイント

ほとんどのエンドポイントにはCGIベースパスが必要です：

```text
http://<DEVICE_IP>/cgi-bin/entry.cgi/<API_PATH>
```

### 直接パスのエンドポイント

一部のエンドポイントはCGIレイヤーを経由せず、直接アクセスします：

```text
http://<DEVICE_IP>/api/v1/device/serial-port
http://<DEVICE_IP>/api/v1/file?path=/mnt/sdcard/test.mp4
http://<DEVICE_IP>/storage/relay/<relay_uuid>
```

## 認証

一部の例外（`/system/key`、`/system/login`、`/system/check`）を除き、すべてのエンドポイントではリクエストヘッダーにトークンが必要です：

```text
Cookie: token=<JWT_TOKEN>
```

トークンの取得方法については、[認証](https://wiki.seeedstudio.com/ja/recamera_pro_api_authentication)を参照してください。

## エラーコード

エラーコードは機能モジュールごとに分類されています：

| 接頭辞 | モジュール |
|---|---|
| `100xx` | デバイスとシステム |
| `200xx` | ライブビュー |
| `300xx` | 録画 |
| `400xx` | AI推論 |
| `500xx` | ターミナルとログ |

主なエラーコード：

| コード | 説明 |
|---:|---|
| `10001` | パスワードが脆弱すぎます |
| `10002` | トークンの有効期限が切れています |
| `10003` | ファームウェアのダウンロードがすでに進行中です |
| `10004` | ポート番号が範囲外です |
| `10005` | ポート番号はすでに使用されています |

一覧については、[エラーコード](https://wiki.seeedstudio.com/ja/recamera_pro_api_error_codes)を参照してください。

## 質問と回答

### ファイルエンドポイントがcodeフィールドを返さないのはなぜですか？

ファイルおよびストレージ中継エンドポイントはNginxによって処理され、`code`/`message` の規則の代わりにHTTPステータスコードを使用します。エラーの詳細については、HTTPステータスと `X-Error` レスポンスヘッダーを確認してください。

### フィールド名の先頭の文字は何を意味しますか？

値の型を示します：`i` は整数、`f` は浮動小数点数、`s` は文字列、`b` は真偽値、`l` はリスト、`d` はオブジェクト（辞書）です。フィールド名にはキャメルケースを使用します。例：`iCpuUsage`、`sSerialNumber`、`dIpv4`。

### サポート用にログをエクスポートする方法

APIが予期しない動作をする場合は、デバイスのログを収集してテクニカルサポートに送信してください：

1. デバイスでSSHが有効になっていることを確認し（Web UIの接続設定、または `{"bRunning": true}` を指定した `POST /system/ssh`）、デバイス上でログをアーカイブします：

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

ログアーカイブ、問題の説明（実行した操作／発生した事象／期待した結果）、ハードウェアのモデルとファームウェアのバージョンを **techsupport@seeed.io** に送信してください。ログを収集するその他の方法については、[サポート用のログ収集](/ja/recamera_pro_qa/#サポート用のログを収集)を参照してください。

## テクニカルサポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけスムーズにご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
