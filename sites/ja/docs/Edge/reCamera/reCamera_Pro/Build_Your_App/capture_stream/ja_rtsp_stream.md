---
description: reCamera ProでRTSP出力を有効にし、VLCなどの外部プレーヤーで映像を視聴したり、NVRや映像管理システムと連携したりできます。
title: 外部プレーヤーでストリームを視聴する（RTSP）
keywords:
  - reCamera
  - reCamera Pro
  - RTSP
  - ストリーミング
  - VLC
  - NVR
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_rtsp
sku: 10003420
sidebar_position: 4
sidebar_label: '外部プレーヤーでRTSPストリームを視聴する'
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/ja/recamera_pro_rtsp/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# 外部プレーヤーでストリームを視聴する（RTSP）

Web UIの**Streaming Settings**ページでは、reCamera Proの映像ストリームの出力方法を設定できます。これにより、サードパーティ製プレーヤー（VLC、ffplayなど）で映像を視聴したり、カメラをNVR、映像管理システム、独自のアプリケーションと連携したりできます。

## 1. デバイスでストリーミングを有効にする

1. Web UIにログインし、ライブビューのページを開きます。
2. 右側の**Streaming Settings**を開きます。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_ZrIYeGVxqa.png" />

3. 以下の項目を設定します：

| パラメーター | 説明 |
|---|---|
| Stream Setting Switch | 現在のストリームのストリーミングを有効または無効にします |
| Main Stream / Sub-Stream | 設定するストリームを選択します |
| Streaming Protocol | RTSPなどのストリーミングプロトコル |
| Authentication Type | ストリームへのアクセスに必要な認証（認証なしなど） |

4. **Apply Settings**をクリックして保存します。

メインストリームとサブストリームは個別に設定されるため、例えば、高画質のメインストリームを録画装置に送信し、低ビットレートのサブストリームを遠隔地の視聴者に送信できます。

## 2. ストリームアドレスを取得する

{/* TODO(verify): document exactly where the RTSP URL (including port and stream path) is shown in the Web UI, and the default port/path for main stream and sub-stream */}

ストリームアドレスはデバイスのIPアドレスに基づきます：`rtsp://<reCamera_IP>:<port>/<stream path>`。設定を適用した後、Streaming Settingsページで各ストリームの正確なアドレスを確認してください。

## 3. 外部プレーヤーで再生する

**VLC**：Media → Open Network Stream → RTSPアドレスを貼り付け → Play。

**ffplay**（FFmpegに付属）：

```bash
ffplay rtsp://<reCamera_IP>:<port>/<stream path>
```

「認証なし」以外の認証方式を有効にした場合は、プレーヤーから求められる認証情報を入力してください。
{/* TODO(verify): confirm how credentials are passed in the RTSP URL / player dialog for each supported authentication type */}

**NVR / VMS**：同じアドレスを使用してカメラをRTSPデバイスとして追加します。NVRで多数のチャンネルを管理する場合は、サブストリームを選択してください。

## トラブルシューティング

- **プレーヤーに映像が表示されない** — 再生するストリームのStream Setting Switchがオンになっていること、およびプレーヤーがデバイスと同じネットワーク上にあることを確認してください。
- **Wi-Fi経由の再生が途切れる** — サブストリームに切り替えるか、[Basic Settings](/ja/recamera_pro_image_quality/)でメインストリームのビットレートを下げてください。
- **ブラウザーのプレビューではストリームが動作するが、外部では動作しない** — Authentication Typeとネットワークのアクセス制御を確認してください（[ネットワーク、時刻、アクセス制御](/ja/recamera_pro_device_info/)を参照）。

## 関連ページ

- [画質と低照度](/ja/recamera_pro_image_quality/)（ストリームごとのエンコードパラメーター）
- [イベント録画を設定する](/ja/recamera_pro_record_settings/)

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。ご希望やニーズに合わせて、複数のコミュニケーション窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
