---
description: reCamera Pro を Home Assistant と連携させ、MQTT を使用して特定の音を検出したときにメッセージとカメラのスナップショットを送信します。
title: 'Home Assistant：音をきっかけにした写真アラート'
keywords:
  - reCamera
  - reCamera Pro
  - Home Assistant
  - MQTT
  - 音声検出
  - エッジ AI
image: https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_HA_Voice_Capture/reCamera-PRO_Voice_Capture.gif
slug: /recamera_pro_ha_sound_alert
sku: 10003420
sidebar_position: 4
sidebar_label: 'Home Assistant：音をきっかけにした写真アラート'
last_update:
  date: 12/28/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/ja/recamera_pro_ha_sound_alert/
createdAt: '2026-07-28'
updatedAt: '2026-12-03'
---

# reCamera Pro と Home Assistant の連携：音をきっかけにした写真アラート

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png" /></div>

## はじめに

この Wiki では、reCamera Pro を Home Assistant（HA）と連携させ、特定の音を検出したときにカスタムメッセージと現在のカメラスナップショットを Home Assistant のダッシュボードに自動送信する方法を説明します。MQTT プロトコルを使用した双方向通信により、reCamera Pro が指定された音（「助けて」など）をしきい値を超える信頼度で検出すると、アラートメッセージと現在の画像を HA に自動送信します。
<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_HA_Voice_Capture/reCamera-PRO_Voice_Capture.gif" /></div>

## ハードウェアの準備

- Home Assistant を実行するホスト（Docker、HA OS、venv でのデプロイに対応）
- reCamera Pro デバイス

<table align="center">
 <tr>
  <th>reCamera Pro</th>
 </tr>
 <tr>
  <td><div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/g/a/gallery_img_1_1.png" style={{width:300, height:'auto'}}/></div></td>
 </tr>
 <tr>
  <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
   <a class="get_one_now_item" href="https://www.seeedstudio.com/reCamera-Pro-2GB.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ購入 🖱️</font></span></strong>
   </a>
  </div></td>
 </tr>
</table>

## HA への reCamera アドオンのインストール

reCamera Pro からのメッセージと画像を HA に表示するため、Home Assistant に reCamera アドオンを追加します。インストール方法は、自動インストールスクリプト（推奨）と手動インストールの 2 種類です。

### 方法 1：自動インストールスクリプト（推奨）

[install.py スクリプト](https://drive.google.com/file/d/1nFBHJNkOUPqcAAUCYw43IhGhDWIYNhUX/view?usp=drive_link)をダウンロードして実行し、HA の設定ディレクトリを入力すると、インストール全体が自動的に完了します。

```bash
# Download install.py (includes all files, no additional downloads needed)
python3 install.py

# Or specify the configuration directory directly (non-interactive)
python3 install.py /home/zsz/HA/config
```

スクリプトは次の処理を自動的に実行します：
1. 連携コードを `custom_components/recamera_chat/` にコピー
2. フロントエンドファイルを `www/recamera_chat/` にコピー
3. `recamera_chat` と `panel_custom` の設定を `configuration.yaml` に追加（元のファイルは自動的にバックアップ）
4. すべてのファイルが所定の場所にあることを確認

:::tip
このスクリプトは Linux / Windows / macOS に対応し、Docker、HA OS、venv を含むすべてのデプロイ方法で動作します。
:::

インストール後は、[ステップ 4：Home Assistant の再起動](#ステップ-4-Home-Assistant-の再起動)に進んでください。

### 方法 2：手動インストール

#### ステップ 1：デプロイパッケージのダウンロード

デプロイパッケージ [recamera_chat.zip](https://drive.google.com/file/d/1UgukqGPetQhh_klJBN13dTUfxcCZCAMY/view?usp=drive_link) をダウンロードして展開します。展開後のディレクトリ構造は次のとおりです：

```
recamera_chat/
└── custom_components/
    └── recamera_chat/
        └── __init__.py
        └── const.py
        └── manifest.json
        └── services.yaml
└── www/
    └── recamera_chat/
        └── panel.js
        └── panel.html
└── configuration_snippet.yaml
```

#### ステップ 2：ファイルを HA の設定ディレクトリにコピー

`custom_components` フォルダーと `www` フォルダーを Home Assistant の設定ディレクトリにコピーします。

:::note
HA の設定ディレクトリの場所は、インストール方法によって異なります：
- **HA OS**：Samba または SSH を使用して `/config` にアクセス
- **Docker**：マウントされた設定ディレクトリ（例：`/home/zsz/HA/config`）
- **venv**：HA のインストールディレクトリ
:::

:::danger
`www/` と `custom_components/` は**同じ階層のディレクトリ**であり、どちらも設定のルートディレクトリ直下に配置する必要があります。`www/` を `custom_components/` の中に配置しないでください。配置するとサイドバーが表示されません。
:::

**Docker でのデプロイ例：**

```bash
# Assuming the HA configuration directory is /home/zsz/HA/config
cd /home/zsz/HA/config

# Copy the integration files
cp -r recamera_chat/custom_components/recamera_chat custom_components/

# Copy the frontend files
cp -r recamera_chat/www/recamera_chat www/
```

コピー後のディレクトリ構造：

```
/config/
└── custom_components/
    └── recamera_chat/
        └── __init__.py
        └── const.py
        └── manifest.json
        └── services.yaml
└── www/
    └── recamera_chat/
        └── panel.js
        └── panel.html
        └── images/          # Images are automatically saved here
└── configuration.yaml
```

#### ステップ 3：configuration.yaml の編集

HA の `configuration.yaml` に次の設定を追加します：

```yaml
# ===== reCamera Chat (MQTT Bidirectional Chat) =====
recamera_chat:
  broker: 127.0.0.1       # MQTT broker address (127.0.0.1 if HA and broker are on the same host)
  port: 1883              # MQTT broker port
  # username: youruser    # Uncomment and fill in if authentication is required
  # password: yourpass
  topic_in: recamera/chat/to_ha       # reCamera publishes to this topic -> HA receives
  topic_out: recamera/chat/to_camera  # HA panel sends -> reCamera subscribes to this topic
  message_field: ""       # Leave empty = auto-extract message/text/payload/msg/content
  max_history: 200        # Maximum number of message history entries

panel_custom:
  - name: recamera-chat
    sidebar_title: reCamera
    sidebar_icon: mdi:camera
    url_path: recamera-chat
    module_url: /local/recamera_chat/panel.js?v=13
    require_admin: false
```

:::warning
`module_url` のバージョン番号（例：`?v=13`）は、`panel.js` ファイルのバージョン番号と一致している必要があります。一致しない場合、ブラウザーが古いキャッシュを読み込み、パネルが表示されないことがあります。
:::

#### ステップ 4：Home Assistant の再起動

設定を適用するために HA を再起動します：

- ウェブインターフェース：Settings -> System -> 電源アイコン（右上） -> Restart
- コマンドライン（Docker）：`docker restart homeassistant`

#### ステップ 5：デプロイの確認

1. 再起動が完了すると、HA のサイドバーに **reCamera** タブ（カメラアイコン付き）が表示されます。
2. タブをクリックするとチャット画面が表示され、右上に **Connected** のステータスが表示されます。
3. 入力欄にテキストを入力し、Enter キーを押すか、**Send** ボタンをクリックします。
4. `recamera/chat/to_camera` を購読している reCamera 側でメッセージを受信します。

:::warning
再起動後にサイドバーに reCamera タブが表示されない場合は、次の順序で問題を確認してください：
1. `www/recamera_chat/panel.js` が設定ルートの `www/` ディレクトリ内にあることを確認します（`custom_components/www/` 内ではありません）
2. `configuration.yaml` に `panel_custom` の設定ブロックが含まれていることを確認します
3. `panel.js` の `?v=13` のバージョン番号が、`configuration.yaml` の `module_url` のバージョン番号と一致することを確認します
4. Ctrl+F5 を押してブラウザーを強制的に再読み込みし、キャッシュをクリアします
:::

## reCamera Pro の設定

この例ではカメラで写真を撮影する必要があるため、まず reCamera Pro のメインプロセスを停止してカメラリソースを解放する必要があります。次のコマンドを実行します：

```bash
pkill -x rkipc
```

メインプロセスを停止したら、Python プログラムをダウンロードします：[reCamera プログラム](https://drive.google.com/file/d/1hQZNFvYzIFAPasy6_DWrxtMavjDmzrV_/view?usp=drive_link)

### プログラムの設定パラメーターの変更

プログラムをダウンロードしたら、正しく動作するように次のパラメーターを変更する必要があります：

```python
# ===================== MQTT Configuration =====================

MQTT_HOST = "192.168.6.215"         # MQTT Broker Address
MQTT_PORT = 1883                    # MQTT Broker Port
TARGET_SOUND = "help"               # Name of the sound to detect
CONFIDENCE_THRESHOLD = 94.0         # Trigger threshold, unit: percentage
MQTT_MESSAGE = "Someone is calling for help!!"  # Message to send when triggered
```

- **MQTT_HOST**：MQTT ブローカーのアドレス。HA ホストの IP アドレスを入力します
- **MQTT_PORT**：MQTT ブローカーのポート。1883 を入力します
- **TARGET_SOUND**：検出する音の名前。`"help"` を入力します
- **CONFIDENCE_THRESHOLD**：トリガーのしきい値。単位はパーセントで、`94.0` を入力します。信頼度がこの値を超えた場合にのみ、メッセージと画像が送信されます。
- **MQTT_MESSAGE**：トリガー時に送信するメッセージ。HA パネルに表示したい内容を入力できます。

### コードを reCamera Pro にアップロードして実行

1. 次のコマンドを使用して、変更したコードを reCamera Pro にアップロードします：

```bash
scp voice_capture.py root@<device_IP>:/userdata
```

2. 次のコマンドを実行してコードを実行します：

```bash
python3 ./voice_capture.py
```

## 期待される結果

1. 音声検出プログラムを起動すると、reCamera Pro が周囲の音を継続的に監視します。
2. 指定された音（「助けて」など）をしきい値を超える信頼度で検出すると、現在の場面を自動的に撮影します。
3. MQTT を介してカスタムアラートメッセージと画像を Home Assistant に送信します。
4. HA のサイドバーにある reCamera パネルに、受信したメッセージと画像が表示されます。

## トラブルシューティング

| 問題 | 考えられる原因 | 解決方法 |
| --- | --- | --- |
| HA のサイドバーに reCamera タブが表示されない | ファイルパスが正しくない、または設定が適用されていない | `www/recamera_chat/panel.js` のパスと `configuration.yaml` の設定を確認する |
| パネルに "Disconnected" と表示される | MQTT 接続に失敗した | MQTT ブローカーのアドレスとポートが正しいか確認する |
| 音声検出が反応しない | マイクが接続されていない、または権限が不足している | USB マイクが接続されていることを確認し、reCamera Pro のオーディオデバイスを確認する |
| 画像が表示されない | カメラリソースが使用中 | `pkill -x rkipc` を実行してカメラを解放したことを確認する |

## リソース

- [reCamera Pro 製品ページ](https://www.seeedstudio.com/reCamera-Pro-2GB.html)
- [Home Assistant 公式ドキュメント](https://www.home-assistant.io/)
- [reCamera チャットデプロイパッケージ](https://drive.google.com/file/d/1UgukqGPetQhh_klJBN13dTUfxcCZCAMY/view?usp=drive_link)
- [reCamera 音声検出プログラム](https://drive.google.com/file/d/1hQZNFvYzIFAPasy6_DWrxtMavjDmzrV_/view?usp=drive_link)
- [自動インストールスクリプト](https://drive.google.com/file/d/1nFBHJNkOUPqcAAUCYw43IhGhDWIYNhUX/view?usp=drive_link)

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなレベルのサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>