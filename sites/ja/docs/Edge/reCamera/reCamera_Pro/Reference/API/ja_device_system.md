---
description: デバイスとシステムの基本的な API を紹介します。
title: デバイスとシステム
keywords:
  - エッジ AI
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_device-and-system
sku: 10003420
sidebar_position: 5
last_update:
  date: 12/28/2026
  author: Sizhao zhou
createdAt: '2026-07-15'
updatedAt: '2026-09-21'
url: https://wiki.seeedstudio.com/ja/recamera_pro_api_device-and-system/
---

# デバイスとシステム

## エンドポイントの概要

| メソッド | パス | 用途 |
|---|---|---|
| GET | `/system/device-info` | デバイスのシリアル番号、ファームウェアバージョン、センサーおよびベースボードのモデルを取得 |
| GET | `/system/resource-info` | CPU、NPU、メモリ、ストレージの使用状況を取得 |
| GET | `/system/time` | システム時刻、タイムゾーン、NTP 設定を取得 |
| PUT | `/system/time` | システム時刻を設定 |
| GET | `/system/battery` | バッテリーの状態を取得 |
| GET | `/system/check` | 初回ログインかどうかを確認 |
| GET | `/system/ssh` | SSH の実行状態を照会 |
| POST | `/system/ssh` | SSH を開始または停止 |
| GET | `/system/secure` | HTTPS の状態を照会 |
| POST | `/system/secure` | HTTPS を有効または無効にする |
| GET | `/system/adb` | ADB の状態を照会 |
| POST | `/system/adb` | ADB を有効または無効にする |
| POST | `/system/firmware-upgrade` | ファームウェアの更新を開始（ローカルアップロードまたはネットワークダウンロード） |
| GET | `/system/firmware-download-progress` | ネットワーク経由のファームウェアダウンロードの進捗を照会 |
| POST | `/system/firmware-download-cancel` | 進行中のファームウェアダウンロードをキャンセル |
| GET | `/system/update-status` | ファームウェアの更新が成功したかどうかを照会 |
| POST | `/system/recovery` | リカバリーモードで再起動（OTA アップグレード専用） |
| GET | `/api/v1/device/serial-port` | シリアルポートの設定を取得（直接パス、CGI なし） |
| POST | `/api/v1/device/serial-port` | シリアルポートを設定（直接パス、CGI なし） |
| GET | `/config/export` | デバイス設定をエクスポート |
| POST | `/config/upload` | デバイス設定をインポート |
| POST | `/system/reboot` | デバイスを再起動 |
| POST | `/system/factory-reset` | 工場出荷時の設定に復元 |

## デバイス情報の取得

```text
GET /system/device-info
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

| フィールド | 説明 |
|---|---|
| `sSerialNumber` | デバイスのシリアル番号 |
| `sFirmwareVersion` | ファームウェアバージョン |
| `sSensorModel` | センサーボードのモデル |
| `sBasePlateModel` | ベースボードのモデル |

## システムリソースの状態を取得

```text
GET /system/resource-info
```

レスポンス：

```json
{
  "iCpuUsage": 12,
  "iNpuUsage": 69,
  "sMem": {
    "iMemTotal": 1.94,
    "iMemUsage": 33,
    "iMemUsed": 0.65
  },
  "sStorage": {
    "iStorageTotal": 11.29,
    "iStorageUsage": 37,
    "iStorageUsed": 4.22
  }
}
```

| フィールド | 説明 |
|---|---|
| `iCpuUsage` | CPU 使用率 |
| `iNpuUsage` | NPU 使用率 |
| `sMem.iMemTotal` | メモリの総容量 |
| `sMem.iMemUsed` | メモリの使用量 |
| `sMem.iMemUsage` | メモリ使用率 |
| `sStorage.iStorageTotal` | ストレージの総容量 |
| `sStorage.iStorageUsed` | ストレージの使用量 |
| `sStorage.iStorageUsage` | ストレージ使用率 |

## システム時刻

### システム時刻の取得

```text
GET /system/time
```

レスポンス：

```json
{
  "sMethod": "ntp",
  "dNtpConfig": {
    "sAddress": "pool.ntp.org",
    "sPort": "123",
    "status": 0
  },
  "iTimestamp": 1784083074,
  "sTimezone": "Asia/Shanghai",
  "sTz": "UTC+8"
}
```

| フィールド | 説明 |
|---|---|
| `sMethod` | 時刻の取得元。`ntp` または `manual` |
| `dNtpConfig.sAddress` | NTP サーバーのアドレス |
| `dNtpConfig.sPort` | NTP ポート |
| `dNtpConfig.status` | NTP の状態。`0` は成功を意味する |
| `iTimestamp` | 秒単位の Unix タイムスタンプ |
| `sTimezone` | タイムゾーンの都市 |
| `sTz` | タイムゾーン。例：`UTC+8` |

### システム時刻の設定

```text
PUT /system/time
```

NTP モードのリクエストボディ：

```json
{
  "sMethod": "ntp",
  "dNtpConfig": {
    "sAddress": "pool.ntp.org",
    "sPort": "123"
  },
  "sTimezone": "Asia/Shanghai",
  "sTz": "UTC+8"
}
```

手動モードのリクエストボディ：

```json
{
  "sMethod": "manual",
  "iTimestamp": 1784083074,
  "sTimezone": "Asia/Shanghai",
  "sTz": "UTC+8"
}
```

レスポンス：

```json
{
  "iTimestamp": 1784083074,
  "sTimezone": "Asia/Shanghai",
  "sTz": "UTC+8"
}
```

## バッテリーの状態

```text
GET /system/battery
```

レスポンス：

```json
{
  "isAttached": true,
  "displaySteps": 0,
  "totalSteps": 5,
  "isCharging": false
}
```

| フィールド | 説明 |
|---|---|
| `isAttached` | バッテリーが接続されているかどうか |
| `displaySteps` | 現在のバッテリー残量の段階 |
| `totalSteps` | バッテリー残量の総段階数 |
| `isCharging` | バッテリーが充電中かどうか |

## 初回ログインの確認

```text
GET /system/check
```

レスポンス：

```json
{
  "bFirst": false
}
```

`bFirst=true` は、デバイスが初回ログインの手順中であり、デフォルトのパスワードを変更する必要があることを示します。

## SSH

### SSH の状態を照会

```text
GET /system/ssh
```

レスポンス：

```json
{
  "bRunning": true
}
```

### SSH の開始または停止

```text
POST /system/ssh
```

リクエストボディ：

```json
{
  "bRunning": true
}
```

| フィールド | 説明 |
|---|---|
| `bRunning` | SSH を開始するには `true`、停止するには `false` |

## HTTPS

### HTTPS の状態を照会

```text
GET /system/secure
```

レスポンス：

```json
{
  "sEnable": true
}
```

### HTTPS の有効化または無効化

```text
POST /system/secure
```

リクエストボディ：

```json
{
  "sEnable": true
}
```

レスポンス：

```json
{
  "code": 0,
  "message": "Settings applied successfully"
}
```

HTTPS を有効にした後は、以降のアクセスに `https://<DEVICE_IP>` を使用してください。

## ADB

### ADB の状態を照会

```text
GET /system/adb
```

レスポンス：

```json
{
  "bEnable": true
}
```

### ADB の有効化または無効化

```text
POST /system/adb
```

リクエストボディ：

```json
{
  "bEnable": true
}
```

レスポンス：

```json
{
  "code": 0,
  "message": "Settings applied successfully"
}
```

## シリアルポートの設定

シリアルポートのエンドポイントは CGI のベースパスを**経由しません**。直接アクセスしますが、Cookie ヘッダーには引き続き JWT トークンが必要です。

### シリアルポート設定の取得

```text
GET /api/v1/device/serial-port
Cookie: token=<JWT_TOKEN>
```

レスポンス：

```json
{
  "iBaudrate": 115200,
  "sParity": "N",
  "iStopbits": 1,
  "iBytesize": 8
}
```

| フィールド | 説明 |
|---|---|
| `iBaudrate` | ボーレート。選択肢：`9600`、`19200`、`38400`、`57600`、`115200`、`230400`、`460800`、`500000`、`576000`、`921600` |
| `sParity` | パリティ。例：`N`（なし） |
| `iStopbits` | ストップビット |
| `iBytesize` | データビット |

### シリアルポートの設定

```text
POST /api/v1/device/serial-port
Cookie: token=<JWT_TOKEN>
Content-Type: application/json
```

リクエストボディ：

```json
{
  "iBaudrate": 115200,
  "sParity": "N",
  "iStopbits": 1,
  "iBytesize": 8
}
```

:::note
設定時（POST）にサポートされるボーレートは `115200`、`500000`、`1000000`、`1500000` です。
:::

## ファームウェア管理

### ネットワーク経由のファームウェア更新

ステップ 1 — ネットワーク経由でファームウェアの確認とダウンロードをリクエストします：

```text
POST /system/firmware-upgrade?upload-type=network
Content-Type: application/json
```

リクエストボディ：

```json
{
  "sReleaseURL": "http://github.com"
}
```

レスポンス：

```json
{
  "code": 0,
  "iUpdateAvailable": true,
  "sCurrentVersion": "V1.0.0",
  "sLatestVersion": "V1.1.0",
  "sConfirmToken": "xxxxxxxxxx",
  "sUpdating": true
}
```

| フィールド | 説明 |
|---|---|
| `iUpdateAvailable` | 更新が利用可能かどうか |
| `sCurrentVersion` | 現在のファームウェアバージョン |
| `sLatestVersion` | 最新のファームウェアバージョン |
| `sConfirmToken` | 次のステップで使用する有効期間の短い確認トークン |
| `sUpdating` | 更新が進行中かどうか |

ステップ 2 — トークンを使用してリモート更新を確定します：

```text
POST /system/firmware-upgrade?upload-type=network
Content-Type: application/json
```

リクエストボディ：

```json
{
  "sConfirmToken": "xxxxxxxxxx"
}
```

レスポンス：

```json
{
  "code": 0,
  "message": "success"
}
```

ダウンロードがすでに進行中の場合、デバイスはエラーコード `10003` を返します。

### ダウンロードの進捗

```text
GET /system/firmware-download-progress
```

レスポンス：

```json
{
  "iCurrent": 589431.0,
  "iPercent": 1,
  "sStatus": "downloading",
  "iTotal": 49219701.0
}
```

| フィールド | 説明 |
|---|---|
| `iCurrent` | これまでにダウンロードしたバイト数 |
| `iPercent` | ダウンロードの進捗率 |
| `sStatus` | `downloading` または `idle` |
| `iTotal` | ダウンロードする総バイト数 |

### ダウンロードのキャンセル

```text
POST /system/firmware-download-cancel
```

レスポンス：

```json
{
  "code": 0,
  "message": "Download cancelled"
}
```

### 更新結果

```text
GET /system/update-status
```

レスポンス：

```json
{
  "sStatus": "success",
  "sCurrentVersion": "V1.0.5"
}
```

| フィールド | 説明 |
|---|---|
| `sStatus` | アップグレードが成功したかどうか |
| `sCurrentVersion` | 更新後の現在のファームウェアバージョン |

### ローカルファームウェアのアップロード（再開可能）

ローカルアップロードでは `upload-type=resumable` を使用し、3 段階のチャンク分割手順で行います。

ステップ 1 — アップロードセッションを作成します：

```text
POST /system/firmware-upgrade?upload-type=resumable
Content-Type: text/plain
Content-Length: 0
```

レスポンスには `File-Id` ヘッダーが含まれます。例：`File-Id: 123`。

ステップ 2 — ファームウェアの内容をチャンク単位でアップロードします（ファイル全体を送信するまで範囲を進めながら繰り返します）：

```text
POST /system/firmware-upgrade?id=123
Content-Type: text/plain
Content-Range: bytes 0-524288

<firmware binary chunk>
```

ステップ 3 — ファイル ID とファームウェアファイル全体の MD5 チェックサムを指定して、アップロードを完了します：

```text
POST /system/firmware-upgrade?start=123&md5sum=b3312af49a5d59a2533c973695a2267a
Content-Type: text/plain
```

レスポンス：

```json
{
  "code": 0,
  "message": "success"
}
```

## リカバリー（OTA 専用）

```text
POST /system/recovery
```

デバイスをリカバリーモードで再起動します。このエンドポイントは OTA アップグレードの手順専用で、レスポンスボディを返しません。通常の動作中には呼び出さないでください。

## 設定管理

### 設定のエクスポート

```text
GET /config/export
```

レスポンス：

```json
{
  "size": 35116544,
  "url": "/download/config.tar"
}
```

| フィールド | 説明 |
|---|---|
| `size` | 設定ファイルのサイズ |
| `url` | ダウンロードパス。先頭にデバイスの IP アドレスを付けると完全な URL になる |

ダウンロード URL：

```text
http://<DEVICE_IP>/download/config.tar
```

### 設定のインポート

```text
POST /config/upload
```

設定をインポートすると、現在のデバイス設定が上書きされます。まず現在の設定をバックアップとしてエクスポートしてください。

## 再起動

```text
POST /system/reboot
```

レスポンス：

```json
{
  "code": 0,
  "message": "success"
}
```

デバイスが再起動し、現在の接続が切断されます。続行する前に、デバイスが再びオンラインになるまで待ってください。

## 工場出荷時設定へのリセット

工場出荷時設定へのリセットには、2段階の確認が必要です。

第1段階：

```text
POST /system/factory-reset
```

レスポンス：

```json
{
  "code": 0,
  "sConfirmToken": "adfagghvshf"
}
```

第2段階：有効期間内に確認トークンを送信します。

```text
POST /system/factory-reset
```

リクエスト本文：

```json
{
  "sConfirmToken": "adfagghvshf"
}
```

レスポンス：

```json
{
  "code": 0,
  "message": "success"
}
```

工場出荷時設定へのリセットを行うと、デバイスのすべての設定が消去されます。続行する前に、バックアップがあることを確認してください。

## よくある質問

### ファームウェアの更新でコード 10003 が返された場合はどうすればよいですか？

ファームウェアのダウンロードがすでに進行中です。`GET /system/firmware-download-progress` で確認し、完了するまで待つか、`POST /system/firmware-download-cancel` でキャンセルしてから新しい更新を開始してください。

### ファームウェアの更新が成功したことを確認するにはどうすればよいですか？

デバイスの再起動後、`GET /system/update-status` を呼び出し、`sStatus` と `sCurrentVersion` を確認します。`GET /system/device-info` の `sFirmwareVersion` と比較することもできます。

### /cgi-bin/entry.cgi の下で /api/v1/device/serial-port が 404 を返すのはなぜですか？

シリアルポートのエンドポイントは直接パスであり、先頭に `/cgi-bin/entry.cgi` を付けてはいけません。Token クッキーを使用して `http://<DEVICE_IP>/api/v1/device/serial-port` を呼び出してください。

### サポート用にログをエクスポートする方法

システム操作が予期せず失敗した場合は、デバイスのログを収集してテクニカルサポートに送信してください。

1. SSH が有効になっていることを確認し（`POST /system/ssh` に `{"bRunning": true}` を指定するか、Web UI から有効化）、デバイス上でログをアーカイブします。

```bash
ssh root@<DEVICE_IP> "tar -czf /tmp/recamera-pro-logs.tar.gz /var/log"
```

2. アーカイブをコンピューターに取得します。

```bash
scp root@<DEVICE_IP>:/tmp/recamera-pro-logs.tar.gz .
```

3. ファームウェアのバージョンとデバイスのモデルを記録します。

```bash
curl -s -H "Cookie: token=<JWT_TOKEN>" http://<DEVICE_IP>/cgi-bin/entry.cgi/system/device-info
```

ログのアーカイブ、問題の説明（実行した操作／発生した事象／期待した結果）、ハードウェアのモデルとファームウェアのバージョンを **techsupport@seeed.io** に送信してください。ログを収集するその他の方法については、[サポート用のログ収集](/ja/recamera_pro_qa/#サポート用のログ収集)を参照してください。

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