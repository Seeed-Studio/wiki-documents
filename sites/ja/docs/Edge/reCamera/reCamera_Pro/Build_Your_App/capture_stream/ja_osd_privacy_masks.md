---
description: reCamera Pro でチャンネル名、日時、シリアル番号を映像に重ねて表示し（OSD）、プライバシーマスクで機密領域を隠します。
title: OSD オーバーレイとプライバシーマスク
keywords:
  - reCamera
  - reCamera Pro
  - OSD
  - プライバシーマスク
  - 画像マスキング
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_osd_masks
sku: 10003420
sidebar_position: 3
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/ja/recamera_pro_osd_masks/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# OSD オーバーレイとプライバシーマスク

どちらの機能も Web UI のライブビュー画面で設定します。**OSD Settings** は映像にテキストを重ねて表示し、**Image Masking** は機密領域を隠します。

## OSD 設定

**OSD（オンスクリーンディスプレイ）**は、チャンネル名、日時、デバイスのシリアル番号などの情報を映像に重ねて表示します。監視、録画の確認、デバイスの識別に役立ちます。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_bdTuIGi3cp.jpg" />

| 設定項目 | 説明 |
|---|---|
| Font Size | OSD テキストのサイズ |
| Font Color | OSD テキストの色 |
| Color Mode | OSD のカラーモード。色をカスタマイズするオプションもあります |
| Channel Name Overlay | チャンネル名を画面に表示 |
| Channel Name | カスタムチャンネル名。例：Camera 01 |
| Channel Name Coordinates | チャンネル名の画面上の表示位置 |
| Date and Time Overlay | 日時を画面に表示 |
| Date Format | 日付の表示形式 |
| Time Format | 時刻の表示形式。例：24時間形式 |
| Show Weekday | 曜日を表示するかどうか |
| Date and Time Coordinates | 日時の画面上の表示位置 |
| Serial Number Overlay | デバイスのシリアル番号を表示するかどうか |

OSD の位置には相対座標が使用されるため、レイアウト上で許可される任意の場所にテキストを配置できます。また、プレビュー内で**テキストをドラッグ**して好みの位置に移動することもできます。

設定後、**Save Settings** をクリックして OSD の設定を適用します。

## 画像マスキング（プライバシーマスク）

**Image Masking** では、映像内の機密部分を隠すプライバシーマスク領域を設定します。これにより、ライブプレビュー、録画、ストリームにプライベートな情報が表示されなくなります。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_wj02u6saTl.jpg" />

マスクは手動で追加することも、Web UI で自動的に描画することもできます。追加後に設定を保存すると、プレビューにすぐに反映されます。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_NtmxY1TDqE.png" />

主な使用例：

- オフィス内の機密情報をマスクする
- 住宅、部屋番号、画面などのプライベートな領域をマスクする
- 公共スペースや共有スペースにおける映像のプライバシー保護要件を満たす

## 結果を確認する

保存後、映像が出力される次の両方を確認します：

1. **ライブプレビュー** — 現在の解像度で OSD テキストが読み取れ、マスクが対象領域を完全に覆っていることを確認します。
2. **録画とストリーム** — 写真を撮影し、短い録画を行い、RTSP ストリームが有効な場合はそれを視聴して、オーバーレイとマスクがブラウザに表示されるだけでなく、出力映像に焼き込まれていることを確認します。

{/* TODO(verify): confirm whether privacy masks and OSD apply identically to snapshots, event recordings, and RTSP output on production firmware, and whether masks affect AI detection in masked areas */}

## 関連ページ

- [プレビュー、撮影、手動録画](/ja/recamera_pro_live_preview/)
- [画質と低照度](/ja/recamera_pro_image_quality/)
- [検出の設定：クラス、しきい値、レート](/ja/recamera_pro_ai_inference/)

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。ご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
