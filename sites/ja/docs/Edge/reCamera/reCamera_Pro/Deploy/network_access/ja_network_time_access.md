---
description: 日常運用時のネットワーク上での reCamera Pro の動作を設定します。システム時刻、SSH/HTTP アクセス、シリアル通信のボーレート、管理者パスワードを設定できます。
title: ネットワーク、時刻、アクセス制御
keywords:
  - reCamera
  - reCamera Pro
  - ネットワーク設定
  - SSH
  - 時刻設定
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_device_info
sku: 10003420
sidebar_position: 1
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/ja/recamera_pro_device_info/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# ネットワーク、時刻、アクセス制御

Web UI の **Device Info** では、設置済みの reCamera Pro のネットワーク上での動作を決める設定を管理します。時刻、利用可能なリモートアクセスサービス、ログインできるユーザーなどを設定できます。初回の Wi-Fi 接続については[Wi-Fi 経由でデバイスにアクセスする](/ja/recamera_pro_wifi_access/)を参照してください。このページでは、デバイスをネットワークに接続した後の**長期運用向けの設定**について説明します。

Device Info には、ハードウェアとソフトウェアのバージョンやリソース使用状況も表示されます。ページ下部の[基本情報](#基本情報)を参照してください。System Settings のその他の項目については、[バックアップと復元](/ja/recamera_pro_backup_restore/)および[ファームウェアの更新と復旧](/ja/recamera_pro_firmware_update/)を参照してください。

## 時刻設定

システム時刻は、録画スケジュール、ファイルのタイムスタンプ、ログの記録に使用されます。**Device Info → Time Settings** で設定します。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_F3jLNlVu0W.png" />

- 再起動するたびに、またデバイスをインターネットに接続されていないネットワークに移した後は、時刻を確認してください。
- スケジュールや録画ディレクトリの時刻がずれている場合は、まず時刻を確認してください。時計のずれが最も一般的な原因です。

{/* TODO(verify): document whether the device syncs time via NTP automatically when connected to the Internet, which NTP servers/regions are used, and how time behaves after reboot without network. */}

## ネットワーク設定（長期運用）

**Device Info → Network Settings** には、Wi-Fi モジュールの状態、接続中のネットワーク、詳細なネットワーク情報が表示されます。IP/MAC の詳細を確認するには、接続中のネットワークの横にある感嘆符をクリックしてください。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_GJspvgAFdl.png" />
<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_vq4u1biblp.png" />

常設する場合：

- ルーターでデバイスの MAC アドレスに固定 IP を割り当てるか（DHCP 予約）、割り当てられたアドレスを資産管理リストに記録してください。
- Web UI と有効なサービスに、許可されたクライアントだけがアクセスできるネットワークセグメントにデバイスを配置してください。

## 接続設定：SSH、HTTP、シリアル

**Device Info → Connection Settings** では、デバイスへの接続方法を設定します。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_ZH9JMcsCen.png" />

| 設定 | 効果 | 運用上の指針 |
| --- | --- | --- |
| SSH リモート接続 | システムへの SSH アクセスを有効または無効にします | 開発や保守のために有効にし、シェルアクセスが不要な本番環境のデバイスでは無効にしてください |
| HTTP 設定 | デバイスの HTTP サービスを設定します | 信頼できるネットワークからのみアクセスできるようにしてください |
| シリアルポートのボーレート | シリアルポートのボーレートを設定します | 接続する外部コントローラーや MCU と一致させる必要があります |

:::caution アクセス設定の変更は直ちに反映されます
SSH を無効にしたり HTTP 設定を変更したりすると、現在のリモートセッションにアクセスできなくなる場合があります。接続設定を変更する間は、代替手段として Web UI（または `192.168.42.1` への USB 直接接続）を利用できる状態にしておいてください。
:::

{/* TODO(verify): confirm exact HTTP settings fields exposed in Connection Settings on current firmware (port, enable switch, TLS) and document them here. */}

## パスワード管理

管理者パスワードは **Device Info → System Settings** で変更します。Web UI へのログインにはユーザー名 `admin` を使用します。新品のデバイスの初期パスワードは `recamera` です（初回ログイン時に新しいパスワードの設定を求められます）。

- **運用開始前にデフォルトパスワードを変更してください**。変更しない場合、デフォルトパスワードを知っている人は誰でも Web UI にアクセスできます。また、[Web ターミナル](/ja/recamera_pro_terminal/)と SSH の root ログイン（デフォルトでは `root` / `recamera`）は、デバイスの認証情報の状態を共有します。
- パスワードの変更は Web UI へのログインに影響します。新しいパスワードの保管場所を記録してください。

{/* TODO(verify): confirm the exact relationship between the Web UI admin password, the root SSH/terminal password, and whether changing one changes the other, on current firmware. */}

## 基本情報

**Device Info → Basic Information** には、ハードウェアとソフトウェアのバージョン、およびリアルタイムのシステムリソース使用状況が表示されます。これらはサポートに問い合わせる際に最初に確認される情報です。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_aWZqM1cZvA.png" />

[ファームウェアを更新する](/ja/recamera_pro_firmware_update/)場合や[サポート用のログを収集する](/ja/recamera_pro_qa/#サポート用のログを収集する)場合は、このページに表示されるファームウェアのバージョンを伝えてください。

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。ご希望やニーズに合わせてご利用いただける複数の連絡窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
