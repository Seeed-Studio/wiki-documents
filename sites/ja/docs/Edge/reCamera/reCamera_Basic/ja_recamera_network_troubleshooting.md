---
description: reCamera の USB NCM ドライバーのインストールとネットワーク接続のトラブルシューティング
title: reCamera のネットワークと USB NCM ドライバーのトラブルシューティング
sidebar_label: ネットワークのトラブルシューティング
keywords:
  - エッジ
  - reCamera
  - ネットワーク
  - ネットワークのトラブルシューティング
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /recamera_network_connection
sidebar_position: 6
last_update:
  date: 12/18/2026
  author: Parker Hu
createdAt: '2024-09-30'
updatedAt: '2025-09-25'
url: https://wiki.seeedstudio.com/ja/recamera_network_connection/
---

# reCamera のネットワークと USB NCM ドライバーのトラブルシューティング

reCamera のネットワーク設定中に USB 接続されたデバイスが reCamera を認識しない場合や、ネットワーク設定後に接続できない場合は、この記事を参照してください。

Windows システムへのドライバーのインストール、Linux システムでのネットワークカードの確認、Mac システムでのネットワークの優先順位の設定など、コンピューターのネットワーク環境を変更・設定する必要があります。

## 作業環境の設定

### USB ネットワークの設定

USB ネットワークを使用するため、システムでは UsbNcm と DHCP がデフォルトで有効になっています。
UsbNcm は Linux、macOS、および最新の Windows システムではドライバーのインストールが不要です。`ssh recamera@192.168.42.1`、`passwd = recamera` を使用して、reCamera のターミナルに直接ログインできます。

- [Windows](#jump1)
- [Linux](#jump2)
- [MacOS](#jump3)

### <span id="jump1"> Windows </span>

画像に示すように、Ncm ドライバーがコンピューターに正しくインストールされていることを確認してください。Device Manager -> Network adapters で確認できます。

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/002.png" /></div>

コンピューターにこのドライバーがない場合は、以下の手順に従って Ncm をインストールしてください。

#### Windows 用 NCM のインストール

**ステップ1**:
`win+x` を押し、`Device Manager` を選択します。
`other devices` で認識されていないデバイスを見つけ、`Update driver` を選択します。
<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/003.png" /></div>

**ステップ2**:
`Browse my computer for drivers` を選択します。

<br />

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/004.png" /></div>

**ステップ3:**:
`Let me pick from a list of available drivers on my computer` を選択します。  

<br />

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/005.png" /></div>

**ステップ4:**:
`Network adapters` を選択し、`next` をクリックします。

<br />

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/014.png" /></div>

**ステップ5**:`Microsoft` -> `UsbNcm Host Device` を選択し、Next をクリックします。

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/006.png" /></div>

**ステップ6**:警告が表示されたら、`Yes` を選択します。

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/007.png" /></div>

**ステップ7**:ターミナルウィンドウに ping 192.168.42.1 と入力します。
<br />
以下の出力は、reCamera に正常に接続されたことを示しています。

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/008.png" /></div>

### <span id="jump2"> Linux </span>

追加の設定は不要です。USB ケーブルを接続するだけです。`ifconfig` と入力すると、usb1 ネットワークアダプターが表示されます。例：192.168.42.89。デバイスの IP アドレスは 192.168.42.1 です。

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/009.png" /></div>

### <span id="jump3"> MacOS </span>

System Settings -> Network で USB ネットワークアダプターを確認します。デバイスの IP アドレスは 192.168.42.1 です。

## コンピューターのネットワークエラー

### Windows

reCamera の USB ネットワークを使用した後、Windows 10 コンピューターでネットワークにアクセスできなくなった場合は、以下の手順を実行してください。
`win+x` を押し、Control Panel をクリックします。All Control Panel Items -> Network Connections を選択します。
<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/010.png" /></div>

UsbNcm Host Device を右クリックします。`Properties` -> `TCP/IPv4` -> `Properties` -> `Advanced` を選択 -> `Automatic metric` のチェックを外す -> `Interface metric` 欄に `255` を入力 -> `ok` をクリックします。
<br />

これでネットワークが復旧します。
<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/011.png" /></div>

### Mac

コンピューターで MacOS を使用している場合は、UsbNcm ネットワークカードの優先順位を最後に設定するだけです。

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/012.png" /></div>

具体的な設定手順は次のとおりです。

**ステップ1**: `System Settings` を選択します。

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/015.png" /></div>

**ステップ2**: この順序が表示されます。これから変更します。

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/016.png" /></div>

**ステップ3**: 一番下までドラッグし、クリックします。

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/017.png" /></div>

**ステップ4**: `Set Service Order` を選択します。

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/018.png" /></div>

**ステップ5**: NCM を Wi-Fi の下にドラッグし、`ok` をクリックします。

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/019.png" /></div>

**ステップ6**: 最後に、図のような設定が表示されます。

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/020.png" /></div>

## リソース

[reCamera OS](https://github.com/Seeed-Studio/reCamera-OS)

[reCamera シリーズ](https://github.com/Seeed-Studio/OSHW-reCamera-Series)

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のコミュニケーション窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
