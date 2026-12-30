---
description: reCamera Pro を Wi-Fi ネットワークに接続し、LAN IP アドレスを確認して、USB による直接接続から完全なワイヤレス管理に切り替えます。
title: Wi-Fi 経由でデバイスにアクセスする
keywords:
  - reCamera
  - reCamera Pro
  - Wi-Fi
  - ワイヤレスアクセス
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_wifi_access
sku: 10003420
sidebar_position: 3
sidebar_label: 'Wi-Fi 経由で接続'
last_update:
  date: 12/28/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/ja/recamera_pro_wifi_access/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# Wi-Fi 経由でデバイスにアクセスする

初期状態では、USB Type-C ケーブルを介して `192.168.42.1` から reCamera Pro にアクセスします。デバイスをインターネットに接続したり、ローカルネットワーク上の任意の場所から管理したりするには、Wi-Fi に接続して LAN IP アドレスに切り替えます。

## 1. Wi-Fi ネットワークに接続する

1. Web UI にログインします（まだログインしていない場合は、[クイックスタート](/ja/recamera_pro_getting_started/)を参照してください）。
2. 左側のナビゲーションバーで **Device Info** をクリックします。
3. **Network Settings** を開きます。reCamera Pro には Wi-Fi モジュールが内蔵されています。Wi-Fi がオフの場合は有効にすると、システムが近くのネットワークをスキャンします。
4. Wi-Fi の SSID を選択し、パスワードを入力して接続します。

![ワイヤレスネットワークの設定手順図](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/en_wifi_setting.png)

## 2. デバイスの LAN IP アドレスを確認する

接続後、接続済みネットワークの情報アイコン（右側の感嘆符）をクリックすると、割り当てられた IP アドレスや MAC アドレスなどの詳細なネットワーク情報を確認できます。

![Wi-Fi の詳細を表示する手順図](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/wifi_details.png)

![Device Info のネットワーク詳細](https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_vq4u1biblp.png)

## 3. ワイヤレスアクセスに切り替えて確認する

1. **同じローカルネットワーク**に接続されたコンピューターでブラウザーを開き、先ほど確認した LAN IP アドレス（例：`http://192.168.4.200`）にアクセスします。
2. 管理者パスワードでログインすると、USB 経由で使用していたものと同じ Web UI が表示されます。
3. **Real-time Preview** を開き、**Start** をクリックして、Wi-Fi 経由でも映像がストリーミングされることを確認します。

:::tip USB ケーブルを抜いて完全なワイヤレス運用にする
LAN IP アドレス経由で Web UI が動作することを確認したら、**USB Type-C ケーブルを抜いて**も問題ありません。USB 接続はデータの転送にのみ使用され、デバイスは独自の電源で動作し続けます。
:::

:::note 電源は引き続き必要です
USB ケーブルを抜いても電源は**供給されなくなるわけではありません**。reCamera Pro を動作させ続けるには、12 V DC 電源（または別の適切な電源）に接続したままにする必要があります。

{/* TODO(verify): USB ケーブルを抜いたときに対応する電源オプション（DC バレル端子のみか、Type-C 経由の PD も含むか）を確認し、ここに明記する。 */}
:::

## 注意事項

- コンピューターとデバイスが異なるネットワーク上にある場合（クライアントを分離する 2.4 GHz と 5 GHz の SSID やゲストネットワークなど）、LAN IP アドレスにアクセスできないことがあります。両方を同じネットワークに接続してください。
- デバイスの再接続時に Wi-Fi アドレスが変わることがあります。常設する場合は、ルーターでデバイスの MAC アドレスに固定アドレスを予約し、[ネットワーク、時刻、アクセス制御](/ja/recamera_pro_device_info/)で残りのネットワーク設定を完了してください。
- この手順で接続に失敗した場合は、[症状別のトラブルシューティング](/ja/recamera_pro_qa/#症状別のトラブルシューティング)を参照してください。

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
