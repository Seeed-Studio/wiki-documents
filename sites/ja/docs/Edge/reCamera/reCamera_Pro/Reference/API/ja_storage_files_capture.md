---
description: reCamera Pro のストレージスロット管理、リレー機構と基本ファイル API によるファイルアクセス、および手動 HTTP キャプチャ（写真・動画）エンドポイントのリファレンス。
title: ストレージ、ファイル、キャプチャ
keywords:
  - エッジ AI
  - reCamera Pro
  - API
  - ストレージ
  - キャプチャ
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_storage-files-capture
sku: 10003420
sidebar_position: 7
last_update:
  date: 12/28/2026
  author: Rick
createdAt: '2026-12-25'
updatedAt: '2026-12-25'
url: https://wiki.seeedstudio.com/ja/recamera_pro_api_storage-files-capture/
---

# ストレージ、ファイル、キャプチャ

このページでは、関連する3つのエンドポイントグループについて説明します：

- **ストレージ API** — ストレージスロット（SD カード / 内部パーティション）の選択と設定、スロットの状態の照会、およびフォーマット、空き容量の確保、取り出し、ファイルの削除、リレーなどのストレージ操作を行います。
- **ファイル API** — 一時リレーディレクトリを通じて録画ファイルの一覧表示とダウンロードを行うか、基本ファイル API を通じて個々のファイルを取得・削除します。
- **HTTP キャプチャ** — ルールベースの録画システムとは独立して、動画クリップや写真を手動で撮影します。

特に記載がない限り、エンドポイントは CGI ベースパス `http://<DEVICE_IP>/cgi-bin/entry.cgi` を使用し、トークン Cookie が必要です（[認証](/ja/recamera_pro_api_authentication/)を参照）。

## エンドポイントの概要

| メソッド | パス | 用途 |
|---|---|---|
| GET | `/record/storage/config` | 対象ストレージスロットの設定を照会 |
| POST | `/record/storage/config` | 有効にするストレージスロットを選択・設定 |
| GET | `/record/storage/status` | すべてのストレージスロットの状態を照会 |
| POST | `/record/storage/control` | ストレージ操作（フォーマット、空き容量の確保、取り出し、ファイルの削除、設定、リレー）を実行 |
| GET | `/storage/relay/<relay_uuid>` | リレーディレクトリ内のファイルを一覧表示（直接パス、Nginx の自動インデックス） |
| GET | `/storage/relay/<relay_uuid>/<file_path>` | リレー経由でファイルをダウンロード（直接パス） |
| GET | `/api/v1/file?path=...` | 単一ファイルを取得（直接パス） |
| DELETE | `/api/v1/file?path=...` | 単一ファイルを削除（直接パス） |
| GET | `/record/capture/status` | 手動キャプチャの状態を照会 |
| POST | `/record/capture/start` | 手動キャプチャを開始（MP4 / JPG / RAW） |
| POST | `/record/capture/stop` | 実行中の動画キャプチャを停止 |

## ストレージ設定

### 設定の照会

```text
GET /record/storage/config
```

レスポンス：

```json
{
  "dSelectSlotToEnable": {
    "sByDevPath": "/dev/sda1",
    "sByUUID": "550e8400-e29b-41d4-a716-446655440000"
  }
}
```

### 設定の変更

```text
POST /record/storage/config
Content-Type: application/json
```

リクエスト本文（GET レスポンスと同じ構造）。現在有効なスロットを無効にするには、`dSelectSlotToEnable` を `null` に設定します。

| フィールド | 説明 |
|---|---|
| `sByDevPath` | 有効にするスロットのデバイスパスフィルター。空文字列の場合はこのフィルターを適用しません |
| `sByUUID` | 有効にするスロットの UUID フィルター。空文字列の場合はこのフィルターを適用しません |

:::note
- `sByDevPath` と `sByUUID` の両方を空にすることはできません。内部パーティション（ストレージ状態で `bInternal=true`）の場合、システムパーティションの更新後に UUID が変わる可能性があるため、デバイスパスによるフィルタリングを推奨します。リムーバブルストレージの場合は、UUID によるフィルタリングを推奨します。
- 現在存在しないスロットも設定できます。一致するデバイスが挿入されると、バックエンドが自動的に初期化します。
- これは**非同期の設定**操作です。成功は設定が検証され、保存されたことのみを意味します。スロットが実際に有効になっているかどうかは、ストレージ状態の `bEnabled` で判断します。`/record/storage/status` をポーリングして切り替えを追跡してください（通常は30秒以内）。切り替えに失敗しても自動的にはロールバックされません。
- スロットを有効にしてもデバイスはフォーマットされません。スロットが未フォーマットの場合や、サポートされていないファイルシステムを使用している場合は、先にフォーマット操作を実行してください（ユーザーの確認が必要です）。
:::

## ストレージ状態

```text
GET /record/storage/status
```

レスポンス（抜粋。`lSlots` 内にスロットごとに1つのエントリ）：

```json
{
  "lSlots": [
    {
      "sDevPath": "/dev/sda1",
      "sMountPath": "/mnt/sda1",
      "bRemovable": true,
      "bInternal": false,
      "sLabel": "MyDrive",
      "sUUID": "550e8400-e29b-41d4-a716-446655440000",
      "sType": "ext4",
      "bSelected": true,
      "bEnabled": true,
      "bDirty": false,
      "bSyncing": false,
      "bWriting": false,
      "bRotating": false,
      "eState": 8,
      "sState": "READY",
      "iStatsSizeBytes": 1000000000,
      "iStatsFreeBytes": 500000000,
      "iQuotaMinimumRecommendBytes": 200000000,
      "iQuotaPreservedBytes": 0,
      "iQuotaUsedBytes": 10000000,
      "iQuotaLimitBytes": 100000000,
      "bQuotaRotate": true
    }
  ],
  "sDataDirPath": "DCIM/100RECAM"
}
```

| フィールド | 説明 |
|---|---|
| `sDevPath` | パーティション / ボリュームのデバイスパス（制御操作では `sSlotDevPath` として使用） |
| `sMountPath` | マウントパス。常に空ではありませんが、`eState < MOUNTED` の間はマウントポイントが存在しない場合があります |
| `bRemovable` | メディアをリーダー / ドライブから取り外せるかどうか |
| `bInternal` | 内部パーティションかどうか |
| `sLabel` / `sUUID` / `sType` | ボリュームラベル、UUID、ファイルシステムの種類（取得できない場合や未フォーマットの場合は `null`） |
| `bSelected` | スロットが有効化対象として選択されているかどうか（`bSelected=true` かつ `bEnabled=false` の場合は有効化処理中） |
| `bEnabled` | スロットが有効かどうか |
| `bDirty` | ファイルシステムのダーティフラグ（`null` = 未確認）。コンピューターでの修復 / フォーマットを推奨します |
| `bSyncing` | インデックスの同期処理中（例：別の方法でファイルが削除された後） |
| `bWriting` | 書き込みタスクの実行中（動画の録画、画像の書き込み） |
| `bRotating` | 空き容量の確保（ローテーション）処理中 |
| `eState` / `sState` | スロット状態の列挙値 / 文字列。下表を参照 |
| `iStatsSizeBytes` / `iStatsFreeBytes` | パーティションの合計 / 空きバイト数（`eState < MOUNTED` の間は不正確） |
| `iQuotaMinimumRecommendBytes` | 推奨される最小クォータ。これより小さい値では機能が低下する可能性があります |
| `iQuotaPreservedBytes` | システム用に予約された容量。`size - preserved` を超えるクォータは完全には使用できない場合があります |
| `iQuotaUsedBytes` | クォータ内の使用済みバイト数（`eState < CONFIGURED` の間は `null`） |
| `iQuotaLimitBytes` | 設定されたクォータの上限（バイト単位）。`0` = 無制限 |
| `bQuotaRotate` | 循環上書き（容量がいっぱいになると最も古いファイルを削除）が有効かどうか |
| `sDataDirPath` | マウントパスに対する録画データディレクトリのパス（例：`/mnt/sda1/DCIM/100RECAM`）。スロットの有効化時にこのディレクトリが上書きまたは削除される可能性があることをユーザーに警告してください |

スロットの状態（`eState` / `sState`）：

| 値 | 状態 | 意味 |
|---:|---|---|
| `-1` | `ERROR` | エラー |
| `1` | `NOT_FORMATTED_OR_FORMAT_UNSUPPORTED` | 未フォーマットまたはサポートされていないファイルシステム |
| `2` | `FORMATTING` | フォーマット処理中 |
| `3` | `NOT_MOUNTED` | フォーマット済みだが未マウント |
| `4` | `FILESYSTEM_CHECKING` | ファイルシステムのチェック中 |
| `5` | `MOUNTED` | マウント済み |
| `6` | `CONFIGURED` | 設定済み（この状態からクォータ設定が有効） |
| `7` | `INDEXING` | ファイルのインデックス作成中 |
| `8` | `READY` | 使用可能 |
| `9` | `SATURATED` | クォータまたは物理容量を使い切った状態。新たな書き込みは不可 |

:::note
- ストレージ状態は動的に変化するため、定期的にポーリングしてください。
- 同時に有効にできるスロットは1つだけです。新しいスロットを有効にすると、以前のスロットは自動的に無効になります。
- クォータ上限とローテーションの設定はスロットごとに保存され、`CONFIGURED` 以上の状態でのみ有効になります。
- 有効なスロットの録画データディレクトリ内のファイルを直接変更することは避けてください（特に一括変更）。削除にはストレージ制御 API を使用してください。
- 現在のファームウェアでは、カーネルの制限により、exFAT の SD カードは未フォーマット / 非対応として報告されます。フォーマットすると FAT32（vFAT）に変換されます。
:::

## ストレージ制御

```text
POST /record/storage/control
Content-Type: application/json
```

リクエスト本文：

```json
{
  "sTask": "SYNC",
  "sAction": "FREE_UP",
  "sSlotDevPath": "/dev/sda1",
  "dSlotConfig": {
    "iQuotaLimitBytes": 1073741824,
    "bQuotaRotate": true
  },
  "lFilesOrDirectoriesToRemove": [
    "DCIM/20251016/event.mp4"
  ]
}
```

| フィールド | 説明 |
|---|---|
| `sTask` | 任意のタスクモード：`SYNC`（デフォルト）、`ASYNC_SUBMIT`、`ASYNC_STATUS`、`ASYNC_CANCEL` |
| `sAction` | 操作：`FORMAT`、`FREE_UP`、`EJECT`、`REMOVE_FILES_OR_DIRECTORIES`、`CONFIG`、`RELAY`、`RELAY_STATUS`、`UNRELAY` |
| `sSlotDevPath` | 対象スロットのデバイスパス（すべての操作で必須） |
| `sTaskUID` | `ASYNC_STATUS` / `ASYNC_CANCEL` 用の任意のフィルター |
| `dSlotConfig` | 同期 `CONFIG` でのみ必須：クォータ上限（バイト単位、`-1` = 無制限）とローテーションの切り替え |
| `lFilesOrDirectoriesToRemove` | `SYNC` / `ASYNC_SUBMIT` を使用する `REMOVE_FILES_OR_DIRECTORIES` でのみ必須：削除するファイル / ディレクトリの相対パス |

タスクモードのルール：

- `ASYNC_*` モードは `FORMAT`、`FREE_UP`、`EJECT`、`REMOVE_FILES_OR_DIRECTORIES` でのみサポートされます。
- `CONFIG`、`RELAY`、`RELAY_STATUS`、`UNRELAY` は同期処理のみです。
- `RELAY` にはスロットの状態が `CONFIGURED` 以上であることが必要です。
- 非同期タスクは全体で一度に1つだけ実行されます。キューには最大6つの待機中タスクが入り、`{sAction, sSlotDevPath}` ごとに完了済みタスクが3つ保持されます。
- `FORMAT` と `EJECT` はキューでの待機中にのみキャンセルできます。`FREE_UP` と `REMOVE_FILES_OR_DIRECTORIES` は実行中にもキャンセルできます。キャンセルが受け付けられると、まず `CANCEL_REQUESTED` が報告され、最終的な `CANCELED` 状態は後続の `ASYNC_STATUS` 照会で表示されます。

### 同期レスポンス（RELAY / RELAY_STATUS）

```json
{
  "dRelayStatus": {
    "iRelayTimeoutRemain": 25,
    "iRelayTimeout": 300,
    "sRelayDirectory": "550e8400-e29b-41d4-a716-446655440000"
  }
}
```

| フィールド | 説明 |
|---|---|
| `iRelayTimeoutRemain` | リレーの有効期限までの残り秒数 |
| `iRelayTimeout` | リレーのタイムアウト時間の合計（秒単位、デフォルトは300） |
| `sRelayDirectory` | リレーディレクトリ名（ファイル URL で使用する `<relay_uuid>`） |

### 非同期送信レスポンス

```json
{
  "sUID": "0-12345678901234567890",
  "iCreatedTimestamp": 1776353445000,
  "iUpdatedTimestamp": 1776353445000,
  "sAction": "FREE_UP",
  "sDevPath": "/dev/sda1",
  "sStatus": "QUEUED",
  "bDone": false,
  "bCancelable": true,
  "iProgressPercent": 0,
  "dResult": {}
}
```

`sStatus` の値：`QUEUED`、`RUNNING`、`SUCCEEDED`、`FAILED`、`CANCEL_REQUESTED`、`CANCELED`。終了状態（`SUCCEEDED`、`FAILED`、`CANCELED`）では `bDone=true` です。

### 非同期状態レスポンス

`ASYNC_STATUS` は、上記と同じフィールドに加えて以下のフィールドを持つタスクオブジェクトの配列 `lTasks` を返します：

| フィールド | 説明 |
|---|---|
| `dResult` | 操作固有の詳細。例：ファイル操作の場合は `sFileOpsType`（`FREE_UP`/`REMOVE`）、`iRequestedCount`、`iProcessedCount`、`iSuccessCount`、`iFailedCount`、`iCode`、`sMessage` |
| `iQueuePosition` | `0` = 実行中、`1..N` = キューで待機中、`null` = 完了 |

一致するタスクがない場合、`lTasks` は省略され、レスポンスは `{ "code": 0 }` のみになることがあります。`ASYNC_CANCEL` も同様に `lCancelledTasks` を返します。

## リレー経由のファイルアクセス

リレー機構は、有効なストレージスロットの一時ディレクトリ（シンボリックリンク）を Nginx 経由で公開します。これらのパスは CGI を**経由せず**、レスポンスは Nginx の規則に従います（`code`/`message` ではなく HTTP ステータスコードを確認してください）。

1. ストレージ制御を通じて `RELAY` をリクエストします。UUID は `dRelayStatus.sRelayDirectory` で返されます（ストレージステータスの `RelayStatus` でも確認できます）。
2. `/storage/relay/<relay_uuid>` 以下のファイルにアクセスします。
3. リレーは操作がない状態が続くとタイムアウトします（デフォルトは 300 秒。残り時間と合計時間は `dRelayStatus` で報告されます）。`RELAY` を再度リクエストするとタイムアウトが更新され、`UNRELAY` で明示的に閉じられます。

### ファイル一覧の取得

```text
GET /storage/relay/<relay_uuid>
GET /storage/relay/<relay_uuid>/<subdirectory>
```

レスポンス（Nginx の自動インデックス JSON）：

```json
[
  {
    "name": "2025-10-16",
    "type": "directory",
    "mtime": "Tue, 02 Dec 2025 03:31:20 GMT"
  },
  {
    "name": "2025-10-16 11-23-21 12345.mp4",
    "type": "file",
    "mtime": "Tue, 02 Dec 2025 03:31:20 GMT"
  }
]
```

`type` は `directory`、`file`、`other` のいずれかです（Nginx の自動インデックスモジュールのドキュメントを参照）。

### ファイルのダウンロード

```text
GET /storage/relay/<relay_uuid>/<file_path>
```

レスポンスは `Content-Type: video/mp4`（画像の場合は `image/jpeg`）のバイナリファイルストリームです。ステータスは `200`、範囲リクエストの場合は `206` です。`Range: bytes=0-1023` を送信すると、動画の先頭部分のみを取得できます（サムネイルに便利です）。詳細は `ngx_http_mp4_module` のドキュメントを参照してください。

:::tip 動画のサムネイル
事前生成されたサムネイルは `/path/to/video.mp4` → `/path/to/.thumb/video.mp4.thumb.jpg` の対応関係に従います。サムネイルを先にリクエストすると、読み込み時間を大幅に短縮できます。サムネイルが存在しない場合もあるため、必ず動画自体へのフォールバックを実装してください。
:::

## 基本ファイル API

単一ファイルの取得または削除に使用する、パスを直接指定するエンドポイントです。認証には JWT トークンの Cookie を使用します。エラー時は空の本文が返され、詳細は `X-Error` レスポンスヘッダーに含まれます。

### ファイルの取得

```text
GET /api/v1/file?path=/mnt/sdcard/test.mp4
Cookie: token=<JWT_TOKEN>
```

| パラメーター | 型 | 説明 |
|---|---|---|
| `path` | 文字列 | 必須。`/mnt` で始まる絶対パス（セキュリティ上の制限） |

オプションのヘッダー：部分コンテンツを取得するための `Range: bytes=start-end`。

主なレスポンスヘッダー：

- 拡張子から推定される `Content-Type`：`.jpg/.jpeg` → `image/jpeg`、`.png` → `image/png`、`.gif` → `image/gif`、`.mp4` → `video/mp4`、`.json` → `application/json`、`.txt` → `text/plain`、その他 → `application/octet-stream`
- `Accept-Ranges: bytes`、`Content-Length`、`Content-Range`（`206` レスポンスの場合）

### ファイルの削除

```text
DELETE /api/v1/file?path=/mnt/sdcard/test.mp4
Cookie: token=<JWT_TOKEN>
```

成功時は HTTP `204` または `200` を返します。`path` には同じ `/mnt` の制限が適用されます。

:::caution
有効なストレージスロットの録画データディレクトリ内のファイルについては、ストレージインデックスの整合性を保つため、ストレージ制御 API を通じた `REMOVE_FILES_OR_DIRECTORIES` の使用を推奨します。
:::

## HTTP キャプチャ

手動キャプチャのエンドポイントは CGI を経由し、IPC に実装されています。ルールベースの録画システムとは独立して、写真や動画を撮影できます。すべてのキャプチャ操作は**非同期**です。成功レスポンスは、キャプチャイベントが作成されたこと（または停止リクエストが受け付けられたこと）のみを意味します。進行状況はステータスエンドポイントで確認してください。

### キャプチャステータスの照会

```text
GET /record/capture/status
```

レスポンス：

```json
{
  "dLastCapture": {
    "sID": "194e8b2c0000194e8b2c0001",
    "sOutputDirectory": "/mnt/sdcard/DCIM/20260114",
    "sFormat": "MP4",
    "iVideoLengthSeconds": 60,
    "sStatus": "WRITING",
    "iTimestamp": 1736870400000,
    "sFileName": "Capture 20260114 143000 123456.mp4"
  },
  "bReadyToStartNew": true,
  "bStopRequested": false
}
```

| フィールド | 説明 |
|---|---|
| `dLastCapture` | キャプチャ中は実行中のキャプチャ、それ以外は最後に完了したキャプチャ。存在しない場合は `null` |
| `dLastCapture.sID` | 一意のキャプチャイベント ID |
| `dLastCapture.sOutputDirectory` | 出力ディレクトリのパス |
| `dLastCapture.sFormat` | キャプチャ形式：`MP4`、`JPG`、`RAW` |
| `dLastCapture.iVideoLengthSeconds` | 長さが指定された動画キャプチャの場合のみ存在 |
| `dLastCapture.sStatus` | 書き込みイベントのステータス：`PENDING`、`WRITING`、`COMPLETED`、`FAILED`、`INTERRUPTED`、`CANCELED`、`UNKNOWN` |
| `dLastCapture.iTimestamp` | ミリ秒単位の Unix タイムスタンプ |
| `dLastCapture.sFileName` | 生成されたファイル名 |
| `bReadyToStartNew` | 新しいキャプチャを開始できるかどうか（キャプチャ中は `false`） |
| `bStopRequested` | 停止リクエストが保留中かどうか |

### キャプチャの開始

```text
POST /record/capture/start
Content-Type: application/json
```

リクエスト本文：

```json
{
  "sOutput": "/mnt/sdcard/DCIM/20260114",
  "sFormat": "MP4",
  "iVideoLengthSeconds": 60
}
```

| フィールド | 説明 |
|---|---|
| `sOutput` | 必須。`/mnt` 以下の空でない絶対パス。ディレクトリまたは完全なファイルパス |
| `sFormat` | `MP4`（動画）、`JPG`（画像）、`RAW`（画像） |
| `iVideoLengthSeconds` | オプションの動画の長さ（秒単位）。連続録画する場合は省略（手動で停止） |

レスポンス：

```json
{
  "dCapture": {
    "sID": "194e8b2c0000194e8b2c0001",
    "sOutputDirectory": "/mnt/sdcard/DCIM/20260114",
    "sFormat": "MP4",
    "iVideoLengthSeconds": 60,
    "sStatus": "PENDING",
    "iTimestamp": 1736870400000,
    "sFileName": "Capture 20260114 143000 123456.mp4"
  }
}
```

出力パスの規則：

- `sOutput` がディレクトリの場合、ファイル名は `Capture YYYY-MM-DD HH.MM.SS XXXX.XXX` の形式で自動的に付けられます。存在しないディレクトリは作成され、既存のファイルは上書きされます。
- `sOutput` がキャプチャ形式に一致する拡張子（`MP4` の場合は `.mp4` など）で終わる場合、ファイルパスとして扱われます。必要に応じて親ディレクトリが作成され、既存のファイルは上書きされます。それ以外の場合、パスはディレクトリとして扱われます。
- ルール録画のデータディレクトリ内にキャプチャを保存することは強く非推奨です。
- `iVideoLengthSeconds` を設定すると、指定した長さで録画が自動的に停止します（次の I フレームを待つ時間も録画時間に含まれます）。長さが非常に短い場合、映像のない動画が生成されることがあります。

### キャプチャの停止

```text
POST /record/capture/stop
```

- 動画（`MP4`）のキャプチャにのみ有効です。長さが制限されたキャプチャも途中で終了できます。
- 実行中のキャプチャがあり、保留中の停止リクエストがない場合にのみ成功します。
- 非同期：キャプチャが終了状態になるまで `/record/capture/status` をポーリングしてください。

## よくある質問

### リレー URL が 404 を返す、または動作しなくなるのはなぜですか？

リレーディレクトリは一時的なもので、操作がない状態が続くと期限切れになります（デフォルトは 300 秒）。`/record/storage/control` を通じて `RELAY` を再度リクエストして更新し、`dRelayStatus` の `iRelayTimeoutRemain` を確認してください。また、スロットの状態が `CONFIGURED` 以上であることも確認してください。

### キャプチャの開始は成功したのにファイルが表示されません。何を確認すればよいですか？

キャプチャは非同期です。`GET /record/capture/status` をポーリングし、`dLastCapture.sStatus`（`PENDING` → `WRITING` → `COMPLETED`）を確認してください。`sOutput` が `/mnt` 以下の絶対パスであり、ストレージスロットが `READY` で空き容量があることを確認してください。`iVideoLengthSeconds` の値が非常に短い場合、映像のない動画が生成されることがあります。

### /api/v1/file が空のエラー本文を返すのはなぜですか？

基本ファイル API は Nginx によって提供されます。エラー時は本文が空になり、詳細は `X-Error` レスポンスヘッダーに含まれます。HTTP ステータスコードとそのヘッダーを確認してください。`path` は `/mnt` で始まる絶対パスである必要があります。

### サポート用ログのエクスポート方法

ストレージまたはキャプチャの操作が繰り返し失敗する場合は、デバイスのログを収集してテクニカルサポートに送信してください：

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

ログのアーカイブ、問題の説明（実行した操作／発生した事象／期待した結果）、ハードウェアのモデルとファームウェアのバージョンを **techsupport@seeed.io** に送信してください。その他のログ収集方法については、[サポート用ログの収集](/ja/recamera_pro_qa/#サポート用ログの収集)を参照してください。

## テクニカルサポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
