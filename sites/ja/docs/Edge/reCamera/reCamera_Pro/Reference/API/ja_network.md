---
description: ネットワークの基本的な API を紹介します。
title: ネットワーク
keywords:
  - エッジ AI
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_network
sku: 10003420
sidebar_position: 6
last_update:
  date: 12/25/2026
  author: Sizhao zhou
createdAt: '2026-07-15'
updatedAt: '2026-09-21'
url: https://wiki.seeedstudio.com/ja/recamera_pro_api_network/
---

# ネットワーク

## エンドポイントの概要

| メソッド | パス | 用途 |
|---|---|---|
| GET | `/network/lan` | 有線ネットワーク設定を取得 |
| PUT | `/network/lan` | 有線ネットワーク設定を変更 |
| GET | `/network/wlan` | 無線 IPv4 設定を取得 |
| PUT | `/network/wlan` | 無線 IPv4 設定を変更 |
| GET | `/network/wifi` | 現在の Wi-Fi 接続情報を取得 |
| GET | `/network/wifi-status` | Wi-Fi の電源状態を照会 |
| POST | `/network/wifi-status?power=on/off` | Wi-Fi の電源を切り替え |
| GET | `/network/wifi-list` | 近くの Wi-Fi ネットワークをスキャン |
| POST | `/network/wifi` | Wi-Fi に接続 |
| DELETE | `/network/wifi` | Wi-Fi を切断または登録解除 |
| POST | `/network/wifi-internet` | Wi-Fi 経由でインターネットに到達できるか確認 |
| GET | `/web/setting` | HTTP API 設定を照会 |
| POST | `/web/setting` | HTTP API 設定を変更 |
| GET | `/ftp/setting` | FTP サービス設定を照会 |
| POST | `/ftp/setting` | FTP サービス設定を変更 |

## LAN と WLAN の設定

### 設定の取得

```text
GET /network/lan
GET /network/wlan
```

レスポンス：

```json
{
  "dIpv4": {
    "sV4Address": "192.168.7.200",
    "sV4Gateway": "192.168.6.2",
    "sV4Method": "static",
    "sV4Netmask": "255.255.254.0"
  },
  "dLink": {
    "bEnableMethod": true,
    "iPower": 1,
    "sAddress": "40:FD:F3:25:1A:8E",
    "sDNS1": "202.96.134.133",
    "sDNS2": "223.5.5.5",
    "sInterface": "wlan0",
    "sNicSpeed": "100baseT/Full"
  }
}
```

| フィールド | 説明 |
|---|---|
| `dIpv4.sV4Address` | IPv4 アドレス |
| `dIpv4.sV4Gateway` | IPv4 ゲートウェイ |
| `dIpv4.sV4Method` | IP アドレスの割り当て方法。`dhcp` または `static`（手動） |
| `dIpv4.sV4Netmask` | IPv4 サブネットマスク |
| `dLink.sDNS1` / `dLink.sDNS2` | DNS サーバー |
| `dLink.sAddress` | MAC アドレス |
| `dLink.sInterface` | ネットワークインターフェース名。例：`eth0` または `wlan0` |
| `dLink.iPower` | インターフェースの電源状態 |
| `dLink.sNicSpeed` | リンク速度。例：`100baseT/Full` |
| `dLink.bEnableMethod` | 手動設定が有効かどうか |

### 設定の変更

```text
PUT /network/lan
PUT /network/wlan
```

これらのエンドポイントでは POST も使用できます。

リクエスト本文：

```json
{
  "dIpv4": {
    "sV4Address": "192.168.1.123",
    "sV4Gateway": "192.168.1.1",
    "sV4Method": "dhcp",
    "sV4Netmask": "255.255.255.0"
  },
  "dLink": {
    "sDNS1": "8.8.8.8",
    "sDNS2": "8.8.4.4",
    "bEnableMethod": true
  }
}
```

レスポンス：

```json
{
  "code": 0,
  "message": "SUCCESS TO SET IP",
  "sExpectedIp": "192.168.8.123",
  "sDnsPending": true
}
```

| フィールド | 説明 |
|---|---|
| `sExpectedIp` | DHCP への切り替え時に想定される IP アドレス。手動（静的）設定では含まれません |
| `sDnsPending` | `true` は DNS がまだ割り当てられていないことを示します。しばらく待ってから再度照会してください |

## 現在の Wi-Fi 情報

```text
GET /network/wifi
```

レスポンスの構造は LAN/WLAN 設定と同じです。

## Wi-Fi の電源

### Wi-Fi の電源状態を照会

```text
GET /network/wifi-status
```

レスポンス：

```json
{
  "iPower": 1,
  "iId": 1,
  "sType": "wifi"
}
```

| フィールド | 説明 |
|---|---|
| `iPower` | Wi-Fi の電源状態。`1` はオン、`0` はオフ |
| `iId` | インターフェース ID |
| `sType` | インターフェースの種類 |

### Wi-Fi の電源を切り替え

```text
POST /network/wifi-status?power=on
POST /network/wifi-status?power=off
```

| パラメーター | 値 | 説明 |
|---|---|---|
| `power` | `on`, `off` | Wi-Fi の電源をオンまたはオフにする |

## Wi-Fi のスキャンと接続

### Wi-Fi リストをスキャン

```text
GET /network/wifi-list
```

レスポンス：

```json
[
  {
    "sBssid": "58:b4:bb:93:b8:e3",
    "sSsid": "SEEED-MKT",
    "iFrequency": 5180,
    "iRssi": -44,
    "sFlags": "[WPA-PSK-CCMP][WPA2-PSK-CCMP][ESS]",
    "sConnected": true,
    "sReserved": true
  }
]
```

| フィールド | 説明 |
|---|---|
| `sBssid` | Wi-Fi の BSSID。接続時の一意の識別子として使用 |
| `sSsid` | Wi-Fi ネットワーク名 |
| `iFrequency` | 周波数チャネル |
| `iRssi` | 信号強度 |
| `sFlags` | セキュリティの種類 |
| `sConnected` | 現在接続されているかどうか |
| `sReserved` | パスワードが保存されているかどうか |

### Wi-Fi に接続

```text
POST /network/wifi
```

リクエスト本文：

```json
{
  "sSsid": "58:b4:bb:93:b8:e3",
  "sPassword": "your_wifi_password"
}
```

| フィールド | 説明 |
|---|---|
| `sSsid` | Wi-Fi の一意の識別子。`/network/wifi-list` の `sBssid` の値を使用 |
| `sPassword` | Wi-Fi のパスワード |

レスポンス：

```json
{
  "code": 0,
  "message": ""
}
```

### Wi-Fi を切断または登録解除

```text
DELETE /network/wifi?disconnect=<ssid>
DELETE /network/wifi?Ignore=<ssid>
```

| パラメーター | 説明 |
|---|---|
| `disconnect` | 指定した Wi-Fi から切断 |
| `Ignore` | 指定した Wi-Fi の登録を解除 |

レスポンス：

```json
{
  "code": 0,
  "message": "",
  "status": 0
}
```

| `status` | 説明 |
|---:|---|
| `0` | 成功 |
| `-1` | タイムアウト |
| `-2` | パスワードが間違っている |

## Wi-Fi のインターネット接続

現在の Wi-Fi 接続を通じてデバイスがインターネットに到達できるか確認します：

```text
POST /network/wifi-internet
```

レスポンス：

```json
{
  "code": 0,
  "iAgeSec": 0,
  "sDetail": "223.5.5.5:53",
  "sState": "reachable"
}
```

| フィールド | 説明 |
|---|---|
| `iAgeSec` | 接続確認結果の取得からの経過時間（秒） |
| `sDetail` | 確認の詳細。例：確認に使用した DNS サーバー |
| `sState` | 接続状態。例：`reachable` |

## HTTP API 設定

### 設定の照会

```text
GET /web/setting
```

レスポンス：

```json
{
  "sEnable": true,
  "sApiKey": "M8RZVF3hXrVDk*%2%LlN*^7nuCRHPiIT"
}
```

| フィールド | 説明 |
|---|---|
| `sEnable` | HTTP API が有効かどうか |
| `sApiKey` | API キー |

### 設定の変更

```text
POST /web/setting
```

リクエスト本文：

```json
{
  "sEnable": true,
  "sApiKey": "your_api_key"
}
```

## FTP サービス設定

### 設定の照会

```text
GET /ftp/setting
```

レスポンス：

```json
{
  "sEnable": false,
  "sFtpPassword": "Seeed123.",
  "sFtpPort": "21",
  "sFtpUser": "ftpuser"
}
```

| フィールド | 説明 |
|---|---|
| `sEnable` | FTP サービスが有効かどうか |
| `sFtpPort` | FTP ポート |
| `sFtpUser` | FTP ユーザー名 |
| `sFtpPassword` | FTP パスワード |

### 設定の変更

```text
POST /ftp/setting
```

リクエスト本文：

```json
{
  "sEnable": true,
  "sFtpPort": "21",
  "sFtpUser": "ftpuser",
  "sFtpPassword": "StrongPassword123!"
}
```


## マルチキャスト

```text
GET /network/muticast
```

:::note
このエンドポイントはデバイスの API 一覧に記載されています。現在のファームウェアが対応していない場合、デバイスは 404 または API が見つからないことを示すレスポンスを返すことがあります。
:::

エラーコード：

| コード | 説明 |
|---:|---|
| `10001` | FTP パスワードが脆弱すぎる |
| `10004` | FTP ポートが範囲外 |
| `10005` | FTP ポートがすでに使用されている |

## よくある質問

### ネットワーク設定を変更した後、デバイスに接続できなくなった場合はどうすればよいですか？

IP アドレスが変更された可能性があります。DHCP に切り替える場合は、レスポンスの `sExpectedIp` を確認し、`sDnsPending` が解除されるまで待ってから、新しいアドレスで `GET /network/lan` または `GET /network/wifi` を照会してください。デバイスを見失った場合は、直接ネットワーク接続するか、デフォルトの AP アドレス `192.168.42.1` を使用して復旧してください。

### Wi-Fi には接続できるもののインターネットにアクセスできない場合、どのように確認すればよいですか？

`POST /network/wifi-internet` を呼び出し、`sState` を確認してください。`reachable` でない場合は、上流のルーター、DNS 設定（`dLink.sDNS1` / `sDNS2`）、信号強度（`/network/wifi-list` の `iRssi`）を確認してください。

### サポート用にログをエクスポートする方法

ネットワークの問題が解決しない場合は、デバイスのログを収集してテクニカルサポートに送信してください：

1. SSH が有効になっていることを確認し（Web UI の接続設定、または `{"bRunning": true}` を指定した `POST /system/ssh`）、デバイス上でログをアーカイブします：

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

ログのアーカイブ、問題の説明（実行した操作／発生した事象／期待した結果）、ハードウェアのモデルとファームウェアのバージョンを **techsupport@seeed.io** に送信してください。ログを収集するその他の方法については、[サポート用ログの収集](/ja/recamera_pro_collect_logs/)を参照してください。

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