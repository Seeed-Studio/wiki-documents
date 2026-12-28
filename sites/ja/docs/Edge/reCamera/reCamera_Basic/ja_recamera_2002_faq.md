---
description: reCamera 2002 シリーズに関するよくある質問 — 工場出荷時設定へのリセット、ファームウェアのアップグレード、USB NCM ドライバー、Wi-Fi、静的 IP、Node-RED、モデル変換、SDK、レンズ交換、PoE 電源、アクセサリー、RTSP、カメラ検出の問題。
title: reCamera 2002 シリーズのよくある質問
sidebar_label: よくある質問
keywords:
  - エッジ
  - reCamera
  - reCamera 2002
  - よくある質問
  - 質疑応答
image: https://files.seeedstudio.com/wiki/reCamera/recamera_banner.webp
slug: /recamera_basic_qa
sku: 102991897,102991896,102991894,102991895,101991223,102991898,101991224,102991899
sidebar_position: 7
last_update:
  date: 12/18/2026
  author: Rick
createdAt: '2026-12-18'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/ja/recamera_basic_qa/
---

# reCamera 2002 シリーズのよくある質問

reCamera 2002 シリーズに関するよくある質問です。お探しの質問が見つからない場合は、このページの末尾にある[ログの収集とサポートへのお問い合わせ](#ログの収集とサポートへのお問い合わせ)をご覧ください。

## 1. デバイスをリセットするにはどうすればよいですか？

工場出荷時設定へのリセット手順をご覧ください：https://wiki.seeedstudio.com/ja/recamera_getting_started/#factory-reset

## 2. ファームウェアをアップグレードするにはどうすればよいですか？

こちらをご覧ください：https://wiki.seeedstudio.com/ja/recamera_os_version_control/

## 3. NCM ドライバーが認識されない場合はどうすればよいですか？

まず、ファームウェアが最新バージョンにアップグレードされていることを確認してください。それでも動作しない場合は、こちらを参照してください：https://wiki.seeedstudio.com/ja/recamera_network_connection/#usb-net-setup

## 4. Wi-Fi に接続できないのはなぜですか？

まず、購入した reCamera のバージョンが Wi-Fi に対応していることを確認してください。例えば、「2002w」は Wi-Fi 対応版で、「w」は Wi-Fi を表します。通常の 2002 と HQ PoE 版には Wi-Fi 機能がありません。それでも Wi-Fi に接続できない場合は、スクリーンショットを添付して、テクニカルサポートのメールアドレス **techsupport@seeed.io** までお問い合わせください。

## 5. 静的 IP を設定するにはどうすればよいですか？

こちらをご覧ください：https://wiki.seeedstudio.com/ja/configure_static_ip_on_recamera/

## 6. Node-RED がクラッシュした場合はどうすればよいですか？

デバイスのリセットをお試しください：https://wiki.seeedstudio.com/ja/recamera_getting_started/#factory-reset

リセットしても改善しない場合は、Node-RED のフローが複雑すぎないか確認してください。デバイスの性能には限りがあるため、ワークフローが複雑すぎると Node-RED がクラッシュすることがあります。

## 7. モデルを変換するにはどうすればよいですか？

こちらをご覧ください：https://wiki.seeedstudio.com/ja/recamera_model_export_online/

## 8. SDK はどこで入手できますか？

こちらのリポジトリにあります：https://github.com/Seeed-Studio/reCamera-OS

## 9. 3D ファイル / CAD ファイルはどこにありますか？

すべてこちらのリポジトリにあります：https://github.com/xr686/OSHW-reCamera-Series

## 10. レンズを交換できますか？

レンズ交換に対応しているのは reCamera HQ PoE 版のみです。レンズには標準の M12 マウントを使用しています。

## 11. PoE の電源仕様は何ですか？

48V、0.12A です。

## 12. アクセサリーを個別に購入できますか？

はい。現在、reCamera シリーズのすべてのアクセサリーはこちらでご確認いただけます：https://wiki.seeedstudio.com/ja/recamera/

## 13. RTSP を使用するにはどうすればよいですか？

Node-RED で RTSP ノードを使用し、コンピューターに VLC media player をダウンロードします。RTSP アドレスとユーザー名、パスワードを入力すると、RTSP のライブストリームを視聴できます。

## 14. カメラノードに「Not Found Camera Device」と表示される

reCamera 2002 シリーズはモジュール設計を採用しており、3 枚の PCB はすべて BTB（基板間）コネクターで接続されています。デバイスに外部からの衝撃や激しい振動が加わると、BTB コネクターが緩むことがあります。前面のレンズカバーを取り外して BTB コネクターが緩んでいないか確認し、緩んでいる場合はしっかりと押し込んでください。それでも問題が解決しない場合は、アフターサービスまでお問い合わせください。

## ログの収集とサポートへのお問い合わせ

上記の回答で問題が解決しない場合は、デバイスのログを収集し、テクニカルサポートチームに送信してください。

SSH でデバイスにログインします（`<device-ip>` を reCamera の IP アドレスに置き換えてください。デフォルトのパスワードは `recamera` です）：

```bash
# Pack the available system logs into one archive
ssh recamera@<device-ip> "dmesg > /tmp/dmesg.log; logread > /tmp/logread.log 2>/dev/null; tar -czf /tmp/recamera-2002-logs.tar.gz -C /var/log . /tmp/dmesg.log /tmp/logread.log 2>/dev/null"

# Pull the archive back to your computer
scp recamera@<device-ip>:/tmp/recamera-2002-logs.tar.gz .
```

:::note
ログの正確な保存場所は reCamera OS のバージョンによって異なります。上記のコマンドは、一般的なログソースである `dmesg`、`logread`（利用可能な場合）、`/var/log` をまとめ、存在しないものはスキップします。
:::

ログのアーカイブを、以下の情報とともに **techsupport@seeed.io** までメールでお送りください：

- 問題の説明：実行した操作、実際に起きたこと、期待していた動作。
- ハードウェアモデル（例：reCamera 2002w / HQ PoE）とファームウェア（reCamera OS）のバージョン。
