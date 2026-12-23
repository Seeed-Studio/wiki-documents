---
description: reCamera Pro でよくある問題とその解決策を症状別にまとめています。Wi-Fi エラー、映像プレビューの失敗、FP16 モデルによるフリーズ、USB ネットワーク、工場出荷時設定へのリセットを扱います。
title: 症状別のトラブルシューティング
keywords:
  - reCamera
  - reCamera Pro
  - FAQ
  - トラブルシューティング
  - FP16
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_faqs
sku: 10003420
sidebar_position: 1
last_update:
  date: 12/18/2026
  author: Sizhaozhou
url: https://wiki.seeedstudio.com/ja/recamera_pro_faqs/
createdAt: '2026-09-21'
updatedAt: '2026-09-21'
---

# 症状別のトラブルシューティング

このページでは、reCamera Pro でよくある問題を**現れる症状**別にまとめているため、解決策に直接進むことができます。該当する症状がない場合は、[ログを収集](/ja/recamera_pro_collect_logs/)してサポートに共有してください。

| 症状 | セクション |
| --- | --- |
| WebUI に Wi-Fi エラーが繰り返し表示される／プレビューできない | [1. Wi-Fi エラーとプレビューの不具合](#1-wi-fi-エラーとプレビューの不具合) |
| FP16 モデルをアップロードすると WebUI がフリーズする | [2. FP16 モデルのアップロードで WebUI がフリーズする](#2-FP16-モデルのアップロードで-WebUI-がフリーズする) |
| Windows から USB 経由で `192.168.42.1` にアクセスできない | [3. Windows の USB 接続に失敗する](#3-Windows-の-USB-接続に失敗する) |
| macOS から USB 経由で `192.168.42.1` にアクセスできない | [4. macOS の USB 接続に失敗する](#4-macOS-の-USB-接続に失敗する) |
| USB 接続後にインターネットにアクセスできなくなる | [5. USB 接続によりホストコンピューターがインターネットに接続できなくなる](#5-ホストコンピューターが-USB-経由でインターネットに接続できなくなる) |
| デバイスを完全にリセットする必要がある | [6. 工場出荷時設定へのリセット](#6-工場出荷時設定へのリセット) |

---

## 1. Wi-Fi エラーとプレビューの不具合

**症状**：WebUI に Wi-Fi 接続エラーが繰り返し表示され、ライブプレビューを表示できません。

**解決策**：

- デバイスに適切に電力が供給されているか確認してください。電源の不安定さが最も一般的な原因です。
- Type-C インターフェースから給電する場合は、アダプターが **PD プロトコル**に対応していることを確認してください。
- 安定した動作のために、工場出荷時に付属する DC 電源ケーブル（12 V、3 A）を使用してください。
- 電源の問題を解決したら、**Device Info → Network Settings** で Wi-Fi 接続を確認し、緑色の LED が点灯し続けていることを確認してからプレビューを再度開いてください。

## 2. FP16 モデルのアップロードで WebUI がフリーズする

**症状**：ファームウェア **V1.1.1 以前**では、FP16 精度のモデルをアップロードするとメインシステムプロセスがフリーズし、WebUI が応答しなくなります。

:::note 用語
この問題は、**FP16**（16 ビット浮動小数点）モデルの量子化に該当します。一部の古いドキュメントでは「FB16」という略称が使われていましたが、どちらも同じ量子化形式を指します。
:::

**解決策**：利用可能な方法を選んでください。

### 方法 A：工場出荷時設定へのリセット

**デバイス側面のボタンを 15 秒間長押し**して、工場出荷時の設定に戻します。デバイスは初期状態の設定で再起動し、問題のモデルは削除されます。リセット手順の詳細は、[ファームウェアの更新と復旧](/ja/recamera_pro_firmware_update/)を参照してください。

### 方法 B：SSH 経由で設定ファイルを編集する

1. デバイスを USB で接続し、SSH 経由でログインします。
2. `/userdata/config/rkipc.ini` を開いて編集します。
3. `[rc_model.0]` セクションで、`model` フィールドを `yolox_s.rknn` に変更します。
4. 保存してデバイスを再起動します。

{/* TODO(verify): confirm whether this freeze is fixed on firmware versions after V1.1.1, and state the first firmware version where FP16 models can be uploaded without freezing. */}

## 3. Windows の USB 接続に失敗する

**症状**：Type-C ケーブルを接続しても、Windows のブラウザーで `http://192.168.42.1` が開きません。

**解決策**：通常、Windows の仮想ネットワークアダプターが IP アドレスを自動的に取得できていないことが原因です。

1. **Control Panel → Network and Internet → Network and Sharing Center → Change adapter settings** を開きます。
2. `Remote NDIS based Internet Sharing Device` のような名前、または reCamera に関連するアダプターを探します（ケーブルを抜き差しして、消えて再表示されるアダプターを確認してください。それが reCamera Pro のインターフェースです）。
3. 右クリックして **Properties** を選択します。
4. **Internet Protocol Version 4 (TCP/IPv4)** をダブルクリックします。
5. **Obtain an IP address automatically** と **Obtain DNS server address automatically** を選択します。
6. OK をクリックし、`http://192.168.42.1` に再度アクセスします。

<video
  src="https://raw.githubusercontent.com/6zsz6/seeed_wiki_video/main/reCamera-Pro-network_config.mp4"
  controls
  width="100%"
  preload="metadata">
  お使いのブラウザーはこの動画の再生に対応していません。
</video>

## 4. macOS の USB 接続に失敗する

**症状**：reCamera Pro を USB で Mac に接続しても、ブラウザーで `http://192.168.42.1` が開きません。

**解決策**：通常、macOS が reCamera Pro の USB ネットワークサービスに使用可能な IP アドレスを割り当てていないことが原因です。`192.168.42.x` サブネットのアドレスを手動で割り当ててください。

1. データ転送に対応した USB-C ケーブルで reCamera Pro を Mac に接続します。macOS からアクセサリの接続を許可するか尋ねられた場合は、Mac のロックを解除して **Allow** をクリックします。
2. **Apple menu → System Settings → Network** を開きます。古いバージョンの macOS では、**System Preferences → Network** を開きます。
3. ネットワークサービスの一覧で **reCamera Pro** を選択します。名前が異なる場合は、USB ケーブルを抜き差しして、カメラの接続時に表示されるサービスを特定します。
4. 新しいバージョンの macOS では、**Details → TCP/IP** をクリックします。Network ペインに **Configure IPv4** がすでに表示されている場合は、そこで変更します。**Configure IPv4** を **Using DHCP with manual address** に設定し、**IP Address** に `192.168.42.2` を入力します。**OK** または **Apply** をクリックします。
5. ブラウザーで `http://192.168.42.1` を開きます。ブラウザーがリクエストを `https://` に変更して失敗する場合があるため、`http://` プレフィックスを明示的に入力してください。reCamera Pro のシステムログインページが表示されれば、USB 接続が正常に動作しています。

<iframe width="800" height="450" src="https://www.youtube.com/embed/SLIw6Jm-GSo" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

**それでもログインページが開かない場合：**

- **まず到達可能か確認します。** ターミナルで `ping 192.168.42.1` を実行します。ping が成功してもページが開かない場合はブラウザーに問題があり、ping が失敗する場合はネットワーク設定に問題があります。
- **reCamera Pro のネットワークサービスが表示されない場合。** カメラを Mac に直接接続し直し、別の USB ポートまたは正常に動作することが確認済みのデータケーブルを試してください。**Option** を押しながら Apple メニューを開き、**System Information** を選択して、**Hardware → USB** で macOS がカメラを検出しているか確認します。
- **サービスに「Not Connected」または自己割り当て IP（`169.254.x.x`）が表示される場合。** **TCP/IP** ペインで **Renew DHCP Lease** をクリックするか、reCamera Pro のネットワークサービスを無効にしてから再度有効にします。

{/* TODO(verify): add equivalent steps for Linux if the USB connection exposes a network interface on that platform too. */}

## 5. USB 接続によりホストコンピューターがインターネットに接続できなくなる

**症状**：reCamera を USB でコンピューターに接続すると、ホストコンピューターがインターネットにアクセスできなくなります。

これは、OS のルーティングテーブルで USB ネットワークアダプターが優先されるために発生します。解決策については、[ネットワーク接続のトラブルシューティング図](https://wiki.seeedstudio.com/ja/recamera_network_connection/#コンピューターネットワークエラー)を参照してください。

## 6. 工場出荷時設定へのリセット

上記のいずれにも該当せず、デバイスの不具合が続く場合は、工場出荷時の設定に戻してください。

- **ハードウェア**：通知音が聞こえるまで、側面のボタンを**約 15 秒間**長押しします。緑色の LED が点灯し続けるまで待ちます。
- **WebUI**：**Device Info → System Settings → Factory Reset**。

保持される内容と消去される内容については、[ファームウェアの更新と復旧](/ja/recamera_pro_firmware_update/)を参照してください。

## その他の問題

- RTSP、録画、ストレージの問題 → [イベント録画の設定](/ja/recamera_pro_record_settings/)と[録画とストレージの確認](/ja/recamera_pro_storage/)。
- モデルの変換または推論の問題 → [AI 推論の設定](/ja/recamera_pro_ai_inference/)。カスタムモデルについては、[モデルのデプロイ方法の選択](/ja/recamera_pro_model_path/)を参照してください。
- API 呼び出しの失敗 → [API のトラブルシューティング](/ja/recamera_pro_api_faq/)（B4 / T3 のプレースホルダー）。
- その他の問題 → [ログを収集](/ja/recamera_pro_collect_logs/)し、ログパッケージ、問題の説明（実行した操作／発生した事象／期待した結果）、ハードウェアとファームウェアのバージョンを **techsupport@seeed.io** にメールで送信してください。

{/* TODO(verify): cross-reference RTSP/recording/storage and API troubleshooting issues from real support tickets once T3 (api_troubleshooting.md) lands. */}

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。ご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
