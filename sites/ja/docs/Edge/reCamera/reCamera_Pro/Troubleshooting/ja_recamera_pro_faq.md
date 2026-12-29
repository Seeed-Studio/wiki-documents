---
description: reCamera Pro に関するよくある質問 — システムの再起動、ファームウェアの更新、USB NCM ドライバー、Wi-Fi、SDK のダウンロード、レンズ交換、固定 IP の設定、モデル変換、3D/CAD ファイル、RTSP ストリーミング。
title: reCamera Pro よくある質問
sidebar_label: 質問と回答
keywords:
  - reCamera
  - reCamera Pro
  - FAQ
  - 質問と回答
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_qa
aliases:
  - /recamera_pro_faqs
  - /recamera_pro_collect_logs
  - /recamera_pro_api_faq
sku: 10003420
sidebar_position: 1
last_update:
  date: 12/28/2026
  author: Rick
createdAt: '2026-12-18'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/ja/recamera_pro_qa/
---

# reCamera Pro よくある質問

reCamera Pro に関するよくある質問です。お探しの質問がない場合は、このページの末尾にある[ログの収集とサポートへの問い合わせ](#ログの収集とサポートへの問い合わせ)をご覧ください。

## よくある質問

### 1. デバイスをリセットするにはどうすればよいですか？

https://wiki.seeedstudio.com/ja/recamera_pro_firmware_update/#システムの再起動 をご覧ください。

### 2. ファームウェアをアップグレードするにはどうすればよいですか？

https://wiki.seeedstudio.com/ja/recamera_pro_firmware_update/#ファームウェアの更新 をご覧ください。

### 3. NCM ドライバーが認識されない場合はどうすればよいですか？

まず、ファームウェアが最新バージョンにアップグレードされていることを確認してください。それでも動作しない場合は、https://wiki.seeedstudio.com/ja/recamera_network_connection/#USB-ネットワークの設定 を参照してください。

### 4. Wi-Fi に接続できないのはなぜですか？

ファームウェアが最新バージョンかどうかを確認してください。それでも問題が解決しない場合は、アフターサービスにお問い合わせください。

### 5. SDK はどこで入手できますか？

SDK のリンクはこちらです：https://wiki.seeedstudio.com/ja/recamera_pro_bsp_download/

### 6. レンズを交換できますか？

はい。reCamera Pro はレンズ交換式です。前面のレンズパネルは磁石で固定されています。前面カバーを取り外し、レンズを回して交換してください。

### 7. 固定 IP を設定するにはどうすればよいですか？

<details>
<summary>解決方法を表示</summary>

1. ブラウザーを開き、アドレスバーにカメラの現在の IP アドレスを入力します。（IP アドレスがわからない場合は、カメラを USB ケーブルでコンピューターに接続し、`192.168.42.1` を入力します。）Enter キーを押してログインします。ユーザー名は `admin`、パスワードは初回ログイン時に設定したものです。
2. **Device Info** → **Network Settings** → **Wired Network Settings** に移動します。
3. **IP Assignment** を探し、**Automatic** から **Manual** に変更します。
4. 以下の 3 つの項目を入力します：
   - **IP address**：ルーターと同じサブネット内にある、他のデバイスが使用していないアドレス。例えば、ルーターが `192.168.1.1` の場合は `192.168.1.200` を使用します（最初の 3 つの区切りをルーターと同じにし、最後の区切りには 200 のようなあまり使われない値を選びます）。
   - **Subnet mask**：`255.255.255.0`
   - **Gateway**：ルーターのアドレス（例：`192.168.1.1`）。
5. DNS は自動設定のままにします。手動で入力する場合は、プライマリ DNS に `223.5.5.5`、セカンダリ DNS に `8.8.8.8` を使用します。
6. **Save** をクリックします。その後、設定した新しい IP アドレスを使ってブラウザーからカメラにアクセスします。ページが開けば設定は成功です。

:::warning
⚠️ 注意点：IP アドレスの最初の 3 つの区切りはルーターと一致している必要があります。一致しない場合、カメラにアクセスできなくなります。その場合も慌てず、カメラを USB ケーブルでコンピューターに接続し、`192.168.42.1` にアクセスして設定を元に戻してください。
:::

</details>

### 8. モデルを変換するにはどうすればよいですか？

https://wiki.seeedstudio.com/ja/recamera_pro_sensecraft/ をご覧ください。

### 9. 3D ファイル / CAD ファイルはどこにありますか？

関連ファイルは現在整理中です。

### 10. RTSP を使用するにはどうすればよいですか？

WebUI で映像・表示設定の領域を探し、**Streaming Settings** を開きます。必要なストリーミングプロトコル（RTSP など）を選択し、ストリームアドレスとアカウントのユーザー名、パスワードを設定します。設定後、VLC メディアプレーヤーで映像ストリームを受信できます。

## 症状別のトラブルシューティング

このページでは、reCamera Pro でよくある問題を**発生している症状**別にまとめているため、解決方法に直接進むことができます。該当するものがない場合は、[ログを収集](#サポート用のログを収集)してサポートに共有してください。

| 症状 | セクション |
| --- | --- |
| WebUI に Wi-Fi エラーが繰り返し表示される / プレビューできない | [1. Wi-Fi エラーとプレビューの表示不可](#1-Wi-Fi-エラーとプレビューの表示不可) |
| FP16 モデルをアップロードすると WebUI がフリーズする | [2. FP16 モデルのアップロードで WebUI がフリーズする](#2-FP16-モデルのアップロードで-WebUI-がフリーズする) |
| Windows で USB 経由で `192.168.42.1` にアクセスできない | [3. Windows の USB 接続に失敗する](#3-Windows-の-USB-接続に失敗する) |
| macOS で USB 経由で `192.168.42.1` にアクセスできない | [4. macOS の USB 接続に失敗する](#4-macOS-の-USB-接続に失敗する) |
| USB 接続後にインターネットにアクセスできなくなる | [5. USB 接続によりホストコンピューターがインターネットに接続できなくなる](#5-ホストコンピューターが-USB-経由でインターネットに接続できなくなる) |
| デバイスを完全にリセットする必要がある | [6. 工場出荷時の設定にリセット](#6-工場出荷時の設定にリセット) |

### 1. Wi-Fi エラーとプレビューの表示不可

**症状**：WebUI に Wi-Fi 接続エラーが繰り返し表示され、ライブプレビューを表示できません。

**解決方法**：

- デバイスに適切に電力が供給されているか確認してください。電源の不安定さが最も一般的な原因です。
- Type-C インターフェースから給電する場合は、アダプターが **PD プロトコル**に対応していることを確認してください。
- 安定して動作させるため、付属の DC 電源ケーブル（12 V、3 A）を使用してください。
- 電源の問題を解決したら、**Device Info → Network Settings** で Wi-Fi 接続を確認し、緑色の LED が点灯していることを確認してからプレビューを開き直してください。

### 2. FP16 モデルのアップロードで WebUI がフリーズする

**症状**：ファームウェア **V1.1.1 以前**では、FP16 精度のモデルをアップロードすると、メインのシステムプロセスがフリーズし、WebUI が応答しなくなります。

:::note 用語
この問題は **FP16**（16 ビット浮動小数点）モデルの量子化に該当します。一部の古いドキュメントでは「FB16」という略称が使われていましたが、どちらも同じ量子化形式を指します。
:::

**解決方法** — 利用可能な方法を選んでください：

<details>
<summary>解決方法を表示</summary>

#### 方法 A：工場出荷時の設定にリセット

**デバイス側面のボタンを 15 秒間長押し**して、工場出荷時の設定に戻します。デバイスは初期設定で再起動し、問題のモデルは削除されます。リセット手順の詳細は、[ファームウェアの更新と復旧](/ja/recamera_pro_firmware_update/)をご覧ください。

#### 方法 B：SSH 経由で設定ファイルを編集

1. デバイスを USB で接続し、SSH でログインします。
2. `/userdata/config/rkipc.ini` を編集用に開きます。
3. `[rc_model.0]` セクションで、`model` フィールドを `yolox_s.rknn` に変更します。
4. 保存してデバイスを再起動します。

{/* TODO(verify): confirm whether this freeze is fixed on firmware versions after V1.1.1, and state the first firmware version where FP16 models can be uploaded without freezing. */}

</details>

### 3. Windows の USB 接続に失敗する

**症状**：Type-C ケーブルを接続した後、Windows のブラウザーで `http://192.168.42.1` が開きません。

**解決方法**：通常、Windows の仮想ネットワークアダプターが IP アドレスを自動的に取得できていないことが原因です。

<details>
<summary>解決方法を表示</summary>

1. **Control Panel → Network and Internet → Network and Sharing Center → Change adapter settings** を開きます。
2. `Remote NDIS based Internet Sharing Device` のような名前、または reCamera に関連するアダプターを探します（ケーブルを抜き差しして、消えて再表示されるアダプターを確認します。それが reCamera Pro のインターフェースです）。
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

</details>

### 4. macOS の USB 接続に失敗する

**症状**：reCamera Pro を USB で Mac に接続した後、ブラウザーで `http://192.168.42.1` が開きません。

**解決方法**：通常、macOS が reCamera Pro の USB ネットワークサービスに使用可能な IP アドレスを割り当てていないことが原因です。`192.168.42.x` サブネットのアドレスを手動で割り当ててください。

<details>
<summary>解決方法を表示</summary>

1. データ転送に対応した USB-C ケーブルで reCamera Pro を Mac に接続します。macOS でアクセサリの接続を許可するか尋ねられた場合は、Mac のロックを解除して **Allow** をクリックします。
2. **Apple menu → System Settings → Network** を開きます。古いバージョンの macOS では、**System Preferences → Network** を開きます。
3. ネットワークサービスの一覧で **reCamera Pro** を選択します。名前が異なる場合は、USB ケーブルを抜き差しして、カメラの接続時に表示されるサービスを特定します。
4. 新しいバージョンの macOS では、**Details → TCP/IP** をクリックします。ネットワーク画面に **Configure IPv4** がすでに表示されている場合は、そこで変更します。**Configure IPv4** を **Using DHCP with manual address** に設定し、**IP Address** に `192.168.42.2` を入力します。**OK** または **Apply** をクリックします。
5. ブラウザーで `http://192.168.42.1` を開きます。ブラウザーがリクエストを `https://` に変更して接続に失敗する場合があるため、`http://` を明示的に入力してください。reCamera Pro システムのログインページが表示されれば、USB 接続は正常に動作しています。

<iframe width="800" height="450" src="https://www.youtube.com/embed/SLIw6Jm-GSo" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

**それでもログインページが開かない場合：**

- **まず到達可能か確認します。** ターミナルで `ping 192.168.42.1` を実行します。ping が成功してもページが開かない場合はブラウザーに問題があります。ping が失敗する場合はネットワーク設定に問題があります。
- **reCamera Pro のネットワークサービスが表示されない場合。** カメラを Mac に直接接続し直し、別の USB ポートまたは動作確認済みのデータケーブルを試してください。**Option** キーを押しながら Apple メニューを開き、**System Information** を選択して、**Hardware → USB** で macOS がカメラを検出しているか確認します。
- **サービスに「Not Connected」または自己割り当て IP（`169.254.x.x`）が表示される場合。** **TCP/IP** 画面で **Renew DHCP Lease** をクリックするか、reCamera Pro のネットワークサービスを無効にしてから再度有効にします。

{/* TODO(verify): add equivalent steps for Linux if the USB connection exposes a network interface on that platform too. */}

</details>

### 5. USB 接続によりホストコンピューターがインターネットに接続できなくなる

**症状**：reCamera を USB でコンピューターに接続した後、ホストコンピューターがインターネットにアクセスできなくなります。

これは、OS のルーティングテーブルで USB ネットワークアダプターが優先されるために発生します。解決方法については、[ネットワーク接続のトラブルシューティング図](https://wiki.seeedstudio.com/ja/recamera_network_connection/#コンピューターのネットワークエラー)をご覧ください。

### 6. 工場出荷時の設定にリセット

上記のいずれにも該当せず、デバイスが引き続き正常に動作しない場合は、工場出荷時の設定に戻してください：

- **ハードウェア**：側面のボタンを、通知音が聞こえるまで**約15秒間**長押しします。緑色のLEDが点灯し続けるまで待ちます。
- **WebUI**：**Device Info → System Settings → Factory Reset**。

保持される内容と消去される内容については、[ファームウェアの更新と復旧](/ja/recamera_pro_firmware_update/)を参照してください。

### その他の問題

- RTSP、録画、ストレージの問題 → [イベント録画の設定](/ja/recamera_pro_record_settings/)および[録画とストレージの確認](/ja/recamera_pro_storage/)。
- モデルの変換または推論の問題 → [AI推論の設定](/ja/recamera_pro_ai_inference/)。カスタムモデルについては、[モデルのデプロイ方法を選択する](/ja/recamera_pro_model_path/)を参照してください。
- API呼び出しの失敗 → [APIのトラブルシューティング](#API呼び出しのトラブルシューティング)（B4 / T3のプレースホルダー）。
- その他の問題 → [ログを収集](#サポート用のログを収集)し、ログパッケージ、問題の説明（実行した操作 / 発生した事象 / 期待した結果）、ハードウェアとファームウェアのバージョンを **techsupport@seeed.io** にメールで送信してください。

{/* TODO(verify): 実際のサポートチケットに基づき、T3（api_troubleshooting.md）が追加されたら、RTSP、録画、ストレージ、およびAPIのトラブルシューティングに関する問題を相互参照する。 */}

## API呼び出しのトラブルシューティング

### ログイン

#### ログインでiStatus=-1が返された場合はどうすればよいですか？

パスワードが正しくありません。ユーザー名とパスワードが正しいことを確認してください。デフォルトのユーザー名は `admin` です。

#### ログインでiStatus=-3が返された場合はどうすればよいですか？

ログインの失敗が繰り返されたため、IPアドレスに基づくロックアウトが発動しました。ロックアウトが解除されるまで `sWaittime` 秒待ってから、再試行してください。

#### ログインは成功するのに、その後のAPIで401が返される場合はどうすればよいですか？

トークンがないか、有効期限が切れています。リクエストヘッダーに `Cookie: token=<JWT_TOKEN>` が含まれていることと、トークンの有効期間である24時間を超えていないことを確認してください。期限切れの場合は、再度ログインしてください。

#### トークンの有効期間はどのくらいですか？

トークンのデフォルトの有効期間は24時間です（`Max-Age=86400`）。期限が切れたら、再度ログインして新しいトークンを取得してください。

### ネットワーク

#### ネットワーク設定を変更した後、デバイスにアクセスできなくなった場合はどうすればよいですか？

IPアドレス、ゲートウェイ、またはWi-Fiのパラメーターを変更すると、デバイスのアドレスが変わる場合があります。新しいアドレスでデバイスにアクセスするか、ネットワークに直接接続して復旧してください。

#### /network/wlanと/network/wifiの違いは何ですか？

`/network/wlan` は無線IPv4の設定（アドレス、ゲートウェイ、マスク、DNS）に使用します。`/network/wifi` は現在のWi-Fi接続情報の確認、接続、切断に使用します。

#### Wi-Fiに接続する際、sSsidには何を指定すればよいですか？

`sSsid` はWi-Fiネットワークの一意の識別子です。まず `/network/wifi-list` を呼び出し、リスト内の `sBssid` の値を使用して接続してください。

### HTTPS

#### HTTPSでアクセスすると、ブラウザーに信頼されていない証明書の警告が表示される場合はどうすればよいですか？

デバイスは自己署名証明書を使用しています。ローカルでのテストでは、警告を無視して続行できます。本番環境にデプロイする場合は、信頼された証明書をインストールしてください。

#### HTTPSを有効にした後、HTTPでデバイスにアクセスできない場合はどうすればよいですか？

HTTPSを有効にした後は、以降のすべてのアクセスに `https://<DEVICE_IP>` を使用してください。

### APIパス

#### /api/v1/で始まるパスと/cgi-bin/で始まるパスがあるのはなぜですか？

ほとんどのエンドポイントにはCGIのベースパス `/cgi-bin/entry.cgi` が必要です。シリアルポート（`/api/v1/device/serial-port`）、基本ファイル（`/api/v1/file`）、ストレージリレー（`/storage/relay/...`）のエンドポイントは、CGIレイヤーを経由しない直接パスです。

#### エンドポイントが404を返すのはなぜですか？

現在のファームウェアバージョンにそのエンドポイントが実装されていないか、パスの構成が正しくない可能性があります。パスに `/cgi-bin/entry.cgi` が必要かどうかを確認し、ファームウェアのバージョンを確認してください。

### ストレージとキャプチャ

#### /storage/relay/...のURLが使えなくなったのはなぜですか？

リレーディレクトリは一時的なもので、一定時間操作がないと期限切れになります（デフォルトは300秒）。`POST /record/storage/control` で再度 `RELAY` をリクエストしてタイムアウトを更新し、`dRelayStatus` の `iRelayTimeoutRemain` を確認してください。スロットは `CONFIGURED` 以上の状態である必要があります。

#### キャプチャの開始は成功したのにファイルがない場合、何を確認すればよいですか？

キャプチャは非同期で実行されます。`GET /record/capture/status` を定期的に呼び出し、`dLastCapture.sStatus`（`PENDING` → `WRITING` → `COMPLETED`）を確認してください。`sOutput` が `/mnt` 以下の絶対パスであり、ストレージスロットが `READY` であることを確認してください。

#### ファームウェアの更新でコード10003が返された場合はどうすればよいですか？

ファームウェアのダウンロードがすでに進行中です。`GET /system/firmware-download-progress` を確認して完了を待つか、`POST /system/firmware-download-cancel` でキャンセルしてください。

### ログのエクスポート

#### サポート用にログをエクスポートする方法

上記の手順で問題が解決しない場合は、デバイスのログを収集してテクニカルサポートに送信してください。

1. デバイスでSSHが有効になっていることを確認し（Web UIの接続設定、または `{"bRunning": true}` を指定した `POST /system/ssh`）、デバイス上でログをアーカイブします。

```bash
ssh root@<DEVICE_IP> "tar -czf /tmp/recamera-pro-logs.tar.gz /var/log"
```

2. アーカイブをコンピューターに取得します。

```bash
scp root@<DEVICE_IP>:/tmp/recamera-pro-logs.tar.gz .
```

3. ファームウェアのバージョンとデバイスのモデルを記録します。

```bash
curl -s -H "Cookie: token=<JWT_TOKEN>" http://<DEVICE_IP>/cgi-bin/entry.cgi/system/device-info
```

ログアーカイブ、問題の説明（実行した操作 / 発生した事象 / 期待した結果）、ハードウェアモデルとファームウェアのバージョンを **techsupport@seeed.io** に送信してください。Web UIのSystem Logからのダウンロードを含む、その他のログ収集方法については、[サポート用のログを収集](#サポート用のログを収集)を参照してください。

レスポンスのステータスコードの全一覧については、[APIエラーコード](/ja/recamera_pro_api_error_codes/)を参照してください。APIの一般的な使用方法については、[APIの概要](/ja/recamera_pro_api_introduction/)から始めてください。

## サポート用のログを収集

[症状別のトラブルシューティング](#症状別のトラブルシューティング)で問題が解決しない場合は、次のステップとしてログとデバイス情報を収集します。サポートからは次の情報を求められます。

1. **ファームウェアのバージョンと基本的なデバイス情報** — デバイスで実行されているもの。
2. **システムログ** — 問題が発生したときのデバイスの動作。
3. **再現手順** — 問題を確実に発生させる方法。

{/* TODO(verify): 現在のファームウェアでデバイスまたはWebUIにワンクリックの「サポートバンドルのエクスポート」機能があるか確認し、利用可能な場合はここに記載する。 */}

### 1. ファームウェアのバージョンと基本的なデバイス情報

左側のナビゲーションバーで **Device Info** を開きます。

- **Basic Information** — ハードウェアとソフトウェアのバージョン情報、およびシステムリソースの使用状況。
- **System Settings** — 現在のファームウェアバージョン。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_aWZqM1cZvA.png" />

次の情報を記録し、サポートへの問い合わせに含めてください。

| 項目 | 確認場所 |
| --- | --- |
| ファームウェアのバージョン | Device Info → System Settings |
| ハードウェアモデル / SKU | Basic Information |
| ソフトウェアのバージョン | Basic Information |
| システムリソースの使用状況（CPU、メモリ、ストレージ） | Basic Information |

### 2. システムログ

左側のナビゲーションバーで **Terminal** を開き、**System Log** の領域に切り替えます。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/20260708190224_6_2.png" />

ここでは次の操作ができます。

- システムログの出力をリアルタイムで表示する。
- ログレベルまたはキーワードでログを絞り込む。
- 現在の表示を消去する。
- **ログファイルをダウンロードする** — サポートにはこのファイルが必要です。

#### ログに記録する内容

- システムログのストリーミング中に問題を再現します。
- 関連するエントリがバッファーに残っているように、問題が発生した**直後**にログをダウンロードします。
- 問題が断続的に発生する場合は、発生するたびにログをダウンロードし、各イベントのタイムスタンプを記録します。

### 3. ターミナルコンソール（任意、上級ユーザー向け）

Terminal内の **Terminal console** を使用すると、別途SSHツールを使わずに、Web UIからreCamera Proのシステムシェルに直接ログインできます。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_2dvKqObUbo.png" />

ターミナルコンソールのデフォルトの認証情報：

```
Username: root
Password: recamera
```

:::caution
ターミナルコンソールではシステムへの完全なアクセスが可能です。内容を理解しているコマンドのみを実行し、サポートから指示がない限りシステムファイルを変更しないでください。

{/* TODO(verify): 現在のファームウェアでもターミナルのデフォルトパスワードが `recamera` であるか、またWebUIの管理者パスワードを変更するとターミナルのrootパスワードも変更されるかを確認する。 */}
:::

Connection Settingsで[SSHを有効にしている](/ja/recamera_pro_device_info/)場合は、SSH経由で接続してログを収集することもできます。これはWebUI自体が応答しない場合に便利です。

### 4. 再現手順

サポートから問題の発生方法を尋ねられます。次の内容を書き留めてください。

- 問題が発生したときに行っていた操作（モデルのアップロード、録画の開始、Wi-Fiへの接続など）。
- 期待した結果と実際に発生した事象。
- 問題が再現可能か、断続的に発生するか、一度だけ発生したか。
- ファームウェアのバージョンと最近の変更（モデルのアップロード、設定のインポート、ファームウェアの更新）。

### サポートへの送信

サポートへの問い合わせには、次の情報をすべて含めてください。

| 項目 | 取得元 |
| --- | --- |
| ファームウェアのバージョン | ステップ1 |
| 基本的なデバイス情報のスクリーンショット | ステップ1 |
| ダウンロードしたシステムログファイル | ステップ2 |
| 再現手順 | ステップ4 |

チケットを作成する際にこれらを添付してください。最初に提供する情報が充実しているほど、解決が早くなります。

## ログの収集とサポートへの問い合わせ

上記のいずれの回答でも問題が解決しない場合は、デバイスからログを収集し、テクニカルサポートチームにお問い合わせください。

推奨される方法はWebUIを使用することです。**Terminal** → **System Log** を開き、問題が発生した直後にログファイルをダウンロードしてください。ファームウェアのバージョンやデバイス情報の確認場所を含む詳しい手順については、[サポート用のログを収集](#サポート用のログを収集)を参照してください。

SSH経由でログを収集することもできます（`<device-ip>` をデバイスのIPアドレスに置き換えてください。Connection SettingsでSSHを有効にする必要があります）。

```bash
# Pack device logs (falls back to /var/log + dmesg if /userdata/log is absent)
ssh root@<device-ip> 'tar czf /tmp/recamera-pro-logs.tar.gz /var/log /userdata/log 2>/dev/null; dmesg > /tmp/recamera-pro-dmesg.log'

# Pull the archives back to your computer
scp root@<device-ip>:/tmp/recamera-pro-logs.tar.gz .
scp root@<device-ip>:/tmp/recamera-pro-dmesg.log .
```

ログアーカイブを、以下の情報とともに **techsupport@seeed.io** へメールでお送りください：

- 問題の説明：実行した操作、発生した事象、期待していた動作。
- ハードウェアのモデルとファームウェアのバージョン。

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
