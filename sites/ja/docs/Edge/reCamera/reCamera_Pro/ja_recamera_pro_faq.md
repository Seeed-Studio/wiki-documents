---
description: reCamera Pro に関するよくある質問 — システムの再起動、ファームウェアの更新、USB NCM ドライバー、Wi-Fi、SDK のダウンロード、レンズ交換、固定 IP の設定、モデル変換、3D/CAD ファイル、RTSP ストリーミング。
title: reCamera Pro よくある質問
sidebar_label: よくある質問
keywords:
  - reCamera
  - reCamera Pro
  - FAQ
  - 質疑応答
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_qa
sku: 10003420
sidebar_position: 8
last_update:
  date: 12/18/2026
  author: Rick
createdAt: '2026-12-18'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/ja/recamera_pro_qa/
---

# reCamera Pro よくある質問

reCamera Pro に関するよくある質問です。お探しの質問がない場合は、このページの末尾にある[ログの収集とサポートへの問い合わせ](#ログの収集とサポートへの問い合わせ)をご覧ください。

## 1. デバイスをリセットするにはどうすればよいですか？

https://wiki.seeedstudio.com/ja/recamera_pro_firmware_update/#restart-the-system をご覧ください。

## 2. ファームウェアをアップグレードするにはどうすればよいですか？

https://wiki.seeedstudio.com/ja/recamera_pro_firmware_update/#update-the-firmware をご覧ください。

## 3. NCM ドライバーが認識されない場合はどうすればよいですか？

まず、ファームウェアが最新バージョンにアップグレードされていることを確認してください。それでも動作しない場合は、https://wiki.seeedstudio.com/ja/recamera_network_connection/#usb-net-setup を参照してください。

## 4. Wi-Fi に接続できないのはなぜですか？

ファームウェアのバージョンが最新かどうかを確認してください。それでも問題が解決しない場合は、アフターサービスにお問い合わせください。

## 5. SDK はどこで入手できますか？

SDK のリンクはこちらです：https://wiki.seeedstudio.com/ja/recamera_pro_bsp_download/

## 6. レンズを交換できますか？

はい。reCamera Pro はレンズ交換式です。前面のレンズパネルは磁石で固定されています。前面カバーを取り外し、レンズを回して交換してください。

## 7. 固定 IP を設定するにはどうすればよいですか？

1. ブラウザーを開き、アドレスバーにカメラの現在の IP アドレスを入力します。（IP アドレスがわからない場合は、カメラを USB ケーブルでコンピューターに接続し、`192.168.42.1` と入力します。）Enter キーを押してログインします。ユーザー名は `admin`、パスワードは初回ログイン時に設定したものです。
2. **Device Info** → **Network Settings** → **Wired Network Settings** に移動します。
3. **IP Assignment** を探し、**Automatic** から **Manual** に変更します。
4. 以下の 3 つの項目を入力します：
   - **IP address**：ルーターと同じサブネット内にあり、他のデバイスが使用していないアドレス。例えば、ルーターが `192.168.1.1` の場合は、`192.168.1.200` を使用します（最初の 3 つの部分をルーターと同じにし、最後の部分には 200 のようなあまり使われない値を選びます）。
   - **Subnet mask**：`255.255.255.0`
   - **Gateway**：ルーターのアドレス。例：`192.168.1.1`。
5. DNS は自動のままにします。手動で入力する場合は、プライマリ DNS に `223.5.5.5`、セカンダリ DNS に `8.8.8.8` を使用します。
6. **Save** をクリックします。その後、設定した新しい IP を使ってブラウザーからカメラにアクセスします。ページが開けば、設定は成功です。

:::warning
⚠️ 注意点：IP の最初の 3 つの部分はルーターと一致している必要があります。一致しない場合、カメラにアクセスできなくなります。その場合も慌てず、カメラを USB ケーブルでコンピューターに接続し、`192.168.42.1` にアクセスして設定を元に戻してください。
:::

## 8. モデルを変換するにはどうすればよいですか？

https://wiki.seeedstudio.com/ja/recamera_pro_sensecraft/ をご覧ください。

## 9. 3D ファイル / CAD ファイルはどこにありますか？

関連ファイルは現在整理中です。

## 10. RTSP を使用するにはどうすればよいですか？

WebUI で映像・表示設定の領域を探し、**Streaming Settings** を開きます。必要なストリーミングプロトコル（RTSP など）を選択し、ストリームアドレスとアカウントのユーザー名およびパスワードを設定します。設定後、VLC media player を使用して映像ストリームを受信できます。

## ログの収集とサポートへの問い合わせ

上記の回答で問題が解決しない場合は、デバイスからログを収集し、テクニカルサポートチームにお問い合わせください。

WebUI を使用する方法を推奨します。**Terminal** → **System Log** を開き、問題が発生した直後にログファイルをダウンロードしてください。ファームウェアのバージョンやデバイス情報の確認場所を含む詳しい手順は、[サポート用ログの収集](/ja/recamera_pro_collect_logs/)をご覧ください。

SSH 経由でログを収集することもできます（`<device-ip>` をデバイスの IP アドレスに置き換えてください。Connection Settings で SSH を有効にする必要があります）：

```bash
# Pack device logs (falls back to /var/log + dmesg if /userdata/log is absent)
ssh root@<device-ip> 'tar czf /tmp/recamera-pro-logs.tar.gz /var/log /userdata/log 2>/dev/null; dmesg > /tmp/recamera-pro-dmesg.log'

# Pull the archives back to your computer
scp root@<device-ip>:/tmp/recamera-pro-logs.tar.gz .
scp root@<device-ip>:/tmp/recamera-pro-dmesg.log .
```

ログのアーカイブを、以下の情報とともに **techsupport@seeed.io** 宛てにメールで送信してください：

- 問題の説明：実行した操作、発生した事象、期待していた結果。
- ハードウェアのモデルとファームウェアのバージョン。
