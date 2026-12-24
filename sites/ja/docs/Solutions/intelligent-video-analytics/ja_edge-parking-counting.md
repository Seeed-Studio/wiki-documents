---
description: 既存のゲートカメラで駐車場への入出庫をカウントし、空き台数をリアルタイムに配信 — Jetson および RK ホストのハードウェア、導入、インターフェース、実測データ
title: 駐車場の入出庫車両カウント — 選定、導入、実測データ
sidebar_label: 駐車場の車両カウント
keywords:
  - 駐車場の車両カウント
  - 入出庫カウント
  - 駐車場の空き台数
  - 駐車場案内表示板
  - ライン通過カウンター
  - Jetson Orin Nano
  - RK3588
  - RK3576
  - YOLOX
  - MQTT
image: https://files.seeedstudio.com/wiki/reference-design/edge_parking_counting/panel-counting-2-totals-20261222-b42343b1.jpg
slug: /solutions/edge-parking-counting
sidebar_position: 21
last_update:
  date: 12/24/2026
  author: seeed-solutions-hub
createdAt: '2026-10-09'
updatedAt: '2026-12-24'
url: https://wiki.seeedstudio.com/ja/solutions/edge-parking-counting/
generated_from: sensecraft-solutions@76f6c0f
---

:::caution[使用前の注意]
1 セットにつきカメラ 1 台を使用し、出入口 1 か所をカバーします。映像上に引いたラインを車両が通過することでカウントするため、隠れている車両やラインを通過しない車両はカウントされません。
:::

## このソリューションでできること

各車線にループセンサーを埋設したり、ゲートにカウンターを取り付けたりすることなく、空き台数を把握できます。導入後、ブラウザーで映像上にカウントラインをドラッグして配置すると、ラインを通過する車両が入庫または出庫としてカウントされます。場内台数と空き台数は MQTT ブローカーにリアルタイムで配信され、空き台数表示板や駐車場システムに利用できます。商業施設やオフィスの駐車場のほか、キャンパスや工場のゲートにも適しています。

- 導入パッケージ（Docker Compose と設定）：[github.com/suharvest/sensecraft-solutions](https://github.com/suharvest/sensecraft-solutions/tree/main/solutions/parking-entry-exit-counting)
- 選定と導入：[リファレンスデザインページ](https://www.seeed.cc/solutions/reference-designs/parking-entry-exit-counting)

<div class="info-section">
    <ul class="info-list">
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
            </div>
            <div class="info-content">
                <h3>映像は現場内に保持</h3>
                <p>映像はゲート脇のホストで解析され、外部に送信されるのはカウント数だけです。</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div class="info-content">
                <h3>ライン通過時にカウント</h3>
                <p>reComputer J30 シリーズでは、41 件の通過すべてが正しい方向でカウントされました。「性能と実測データ」を参照してください。</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" /></svg>
            </div>
            <div class="info-content">
                <h3>既存のカメラを活用</h3>
                <p>ゲートに設置済みの RTSP ネットワークカメラを直接接続できます。ループセンサーの設置やゲートの改修は不要です。</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15.91 11.672a.375.375 0 010 .656l-5.603 3.113a.375.375 0 01-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112z" /></svg>
            </div>
            <div class="info-content">
                <h3>車種別の入出庫</h3>
                <p>各通過記録には、方向と車種（乗用車、オートバイ、バス、トラック）が含まれます。</p>
            </div>
        </li>
    </ul>
</div>

### 実機での表示

カウント用ホストのブラウザーで表示するカウントラインエディター（`/counting/editor`、既定は英語で EN/ZH の言語切り替えあり）とライブプレビューです。黄色の線がカウントラインで、各車両には追跡 ID と信頼度が表示され、右側のパネルには場内台数、空き台数、本日の合計が表示されます。

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/wiki/reference-design/edge_parking_counting/panel-counting-1-crossing-20261222-4b2c7038.jpg" alt="Entry/exit counting: minivan #114 crossing the line inbound; 5/120 inside, 115 free, 7 in and 2 out today"/>
</div>

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/wiki/reference-design/edge_parking_counting/panel-counting-2-totals-20261222-b42343b1.jpg" alt="Later in the same clip: red car #174 heading out; 7/120 inside, 113 free, 11 in and 4 out today"/>
</div>

両方のスクリーンショットの入力は公開されている駐車場の映像（Pixabay 動画 29947、Pixabay コンテンツライセンス）であり、顧客の現場の映像ではありません。

## 必要なハードウェア

2 種類の導入プリセットを利用できます：

- **IP カメラ + エッジコンピューティングボックス（`ip_camera_box`）**：既存の出入口の RTSP カメラをそのまま使用し、カウント用ホスト 1 台と MQTT ブローカー（既存のブローカーまたは Mosquitto）を追加します。
- **スマート AI カメラ（`ai_camera`）**：外部のコンピューティングホストを使わず、**reCamera Pro**（`vision-generic` 0.1.1、RV1126B NPU）または **reCamera 2002**（`vision-edge` 0.2.0、SG2002 TPU）上で車両のライン通過カウントを直接実行し、同じ `parking.crossing/1` および `parking.occupancy/1` MQTT トピックを配信します（`reCamera Pro` と `reCamera 2002` でのハードウェアのエンドツーエンド検証は未実施です）。

**① ゲートカメラ（`ip_camera_box`）**：H.264 または H.265 の RTSP ストリームに対応した既存のネットワークカメラを車線に向けて固定します（推奨キーフレーム/GOP 間隔は 2 秒以下）。

**② カウント用ホスト（`ip_camera_box`）**：以下から 1 台を選択します。カメラ 1 台につきホスト 1 台が必要です。

| | カウント用ホスト | 実測速度 | 選択の目安 |
|---|---|---:|---|
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-114110311-recomputer-super-j3010-nano-8g.jpg" alt="reComputer Super J3011" width="110" /> | [reComputer Super J3011](https://www.seeedstudio.com/reComputer-Super-J3011-p-6444.html)<br/>Jetson Orin Nano、JetPack 6.2 | 30 fps | 車両が通常の速度で通過する場合 |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-114110311-recomputer-super-j3010_1.jpg" alt="reComputer Super J4012" width="110" /> | [reComputer Super J4012](https://www.seeedstudio.com/reComputer-Super-J4012-p-6443.html)<br/>Jetson Orin NX、JetPack 6.2 | J30 と同じパッケージ | ホストで他のモデルも実行する場合 |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/3/5/3576_gif_26__3_1.gif" alt="reComputer RK3576" width="110" /> | [reComputer RK3576 シリーズ](https://www.seeedstudio.com/reComputer-RK3576-30-p-6815.html)<br/>オンボード NPU | 30 fps | 通常速度の車両を対象とし、コストを優先する場合 |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/3/5/3588_26__1.png" alt="reComputer RK3588" width="110" /> | [reComputer RK3588 シリーズ](https://www.seeedstudio.com/reComputer-RK3588-30-p-6817.html)<br/>オンボード NPU | 約 3 fps | 車両が減速または停止する遮断機付きゲートの場合 |

J30 と RK3576 の速度は 640×360、30 fps の入力で測定し、RK3588 は 1280×720、5 fps の入力で測定しました。

カウント用ホスト、カメラ、MQTT ブローカーは同じ LAN に接続するか、相互に通信できる必要があります。初回導入時にアプリ（約 0.5～0.7 GB）とモデルをダウンロードします。その後はオフラインで動作します。

## 現場への導入

### 1. カメラを設置する

:::tip[車両がラインを完全に通過する必要があります]
車両が映像の片側から入り、反対側へ出るように、カメラを車線に向けて固定します。RK3588 ホストで確実にカウントするには、車両がライン付近で約 1 秒以上映り続ける必要があるため、遮断機付きのゲートに適しています。
:::

### 2. ソフトウェアをインストールする：3 つの手順

デバイスごとの手順はリファレンスデザインページに記載されています。ここでは概要を説明します。

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeed.cc/solutions/reference-designs/parking-entry-exit-counting" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}>構成を選んで導入する 🖱️</font></span></strong>
    </a>
</div><br />

1. **カウント用ホストを導入する**：カメラの RTSP アドレス（推奨 GOP / キーフレーム間隔は 2 秒以下）、MQTT ブローカー、駐車スペースの総数を入力します。導入時にボードのランタイムライブラリが確認され、カーネルに `nf_tables` がない RK3576 / RK3588 Debian 12 ボードでは、`sudo` が利用可能な場合に Docker が自動的に `iptables-legacy` に切り替えられます。
2. **カウントラインを引く**：`http://<device-ip>:8080/counting/editor` を開き（既定は英語で EN/ZH の切り替えあり）、車線を横切るようにラインをドラッグし、どちら側を「IN」とするか選択して、**Save** をクリックし（`data/app-options.override.json` に保存されます）、**Vehicles inside now** を設定します。
3. **確認する**：車両が通過した後、`/counting/editor` の入庫または出庫カウントが 1 増え、`.../crossing` と `.../occupancy` の組が MQTT 経由で届くことを確認します。

### 3. 実際のカメラやブローカーを使わないベンチテスト（任意）

- **一時的な匿名 MQTT ブローカー**：

```bash
printf 'listener 1883 0.0.0.0\nallow_anonymous true\n' > /tmp/mosquitto.conf
docker run -d --rm --name mosquitto -p 1883:1883 \
  -v /tmp/mosquitto.conf:/mosquitto/config/mosquitto.conf:ro eclipse-mosquitto:2
```

- **MP4 動画からのローカル RTSP テストストリーム**：LAN 上のホストでローカル RTSP サーバー（ポート `8554` で待ち受ける MediaMTX など）を起動し、起動時に `open_timeout_s = 8.0 s` に達しないよう、短いキーフレーム間隔で動画をループ再生します：

```bash
ffmpeg -re -stream_loop -1 -i <video.mp4> \
  -c:v libx264 -preset veryfast -g 15 -bf 0 -an \
  -f rtsp -rtsp_transport tcp rtsp://<host-ip>:8554/gate
```

### トラブルシューティング

- **`/healthz` で `HTTP 503` が発生する、またはコンテナログに `add timed out after 8.0s` が表示される**：RTSP への接続と H.264/H.265 コーデックの一致を確認し、カメラまたはテストストリームのキーフレーム/GOP 間隔が 2 秒以下であることを確認します（ベンチテスト用の MP4 動画は `-g 15 -bf 0` で再エンコードします）。
- **RK3576 / RK3588 で `iptables: Failed to initialize nft` が表示される**：従来の iptables に切り替えます（`sudo update-alternatives --set iptables /usr/sbin/iptables-legacy && sudo update-alternatives --set ip6tables /usr/sbin/ip6tables-legacy && sudo systemctl restart docker`）。
- **`8080` または `8099` でポートが競合する**：手順 1 で **Counter service port**（`http_port`）または **Status port**（`health_port`、Jetson、RK3588、RK3576 で対応）を変更します。
- **`data/` へのアクセス時に `Permission denied` が表示される**：コンテナは `root` として実行され、`data/`（`state_dir`）を `0700` に設定します。`data/app-options.override.json` の確認や導入ディレクトリの削除には `sudo` を使用してください。
- **ブラウザーのコンソールで `/preview.jpg` に対する `HTTP 429` が表示される**：1 秒以内に再読み込みした場合の正常なレート制限（ストリームごとに毎秒 1 フレーム）です。次のスナップショットは正常に読み込まれます。

## インターフェース

カウントデータは MQTT でブローカーに送信され、設定とステータスには HTTP を使用します。

- **空き台数表示板 / 駐車場システム**：駐車場のステータストピックを購読して空き台数を読み取り、ゼロになったら「満車」に切り替えます。
- **交通統計**：通過トピックを購読し、方向と車種ごとにカウントします。
- **複数の出入口**：出入口ごとに一式を配置し、上位システムでサイト ID ごとに合算します。

| トピック / ポート | 内容 |
|---|---|
| MQTT `<site>/parking/<entrance>/crossing` | 通過ごとに1件：方向（入場 / 出場）、車種、信頼度、通過後の場内車両数と空き台数 |
| MQTT `<site>/parking/<entrance>/occupancy` | 場内車両数、総駐車台数、空き台数、当日の入場数と出場数。通過のたびに送信 |
| HTTP `8080`（設定可能）`/counting/editor` | 2言語対応のカウントラインエディター（初期設定は英語で、英語 / 中国語の切り替えが可能）：ラインの描画 / 保存、入場 / 出場の入れ替え、場内車両数の設定、リアルタイムカウント |
| HTTP `8080`（設定可能）`/preview` | 従来の読み取り専用ブラウザープレビューページ（画像、バウンディングボックス、カウント数） |
| HTTP `8099`（`health_port` で設定可能）`/healthz` | サービスの準備状態、デコードバックエンド、処理速度 |

## 性能と測定データ

### カウント数と処理速度

| デバイス | 入力 | 処理速度 | カウント結果 |
|---|---|---|---|
| reComputer J30 シリーズ（Orin Nano） | 640×360、30 fps | 29.98 fps、フレームごとの解析時間の中央値 3.6 ms（実測） | 41回の通過をすべてカウントし、方向もすべて正確（実測） |
| reComputer RK3576 シリーズ | 640×360、30 fps | 30.0 fps、コンテナーの CPU 使用率 14.9%、メモリー 95 MiB（実測） | 通過イベント19件：入場9件、出場10件（実測） |
| reComputer RK3588 シリーズ | 1280×720、5 fps | 3.0 fps、フレームごとの解析時間の中央値 17.8 ms（実測） | 通過イベント107件（実測） |

すべての入力には、灰色の背景上を1台の車両画像が往復する合成テスト動画を使用しています。RK3588 の処理速度は約3 fps で、入力の5 fps を下回るため、車両はライン付近に約1秒以上とどまる必要があります。

再現方法：`sensecraft-solutions/solutions/parking-entry-exit-counting`（デプロイパッケージ）と合成動画 `count-synthetic-120s.mp4` を使用します。

### モデルとランタイム

| デバイス | 車両検出 | ランタイム |
|---|---|---|
| reComputer J30 / J40 シリーズ | YOLOX、416×416、FP16 | TensorRT、NVDEC ハードウェアデコード |
| reComputer RK3588 / RK3576 シリーズ | YOLOX、416×416、INT8（w8a8） | RKNN、MPP ハードウェアデコード |
| reCamera Pro（`ai_camera` プリセット） | YOLOv8n（`yolo8n_rawhead_int8.rknn`） | `vision-generic` 0.1.1、RV1126B NPU |
| reCamera 2002（`ai_camera` プリセット） | YOLO11n（`yolo11n_detection_cv181x_int8.cvimodel`） | `vision-edge` 0.2.0、SG2002 TPU |

カウントに影響するパラメーター（デプロイパッケージの `config/counting*.json`）：

- `counting.line` / `in_side`：ラインの位置と、どちら側を「入場」としてカウントするかを指定します。デプロイ後にプレビューページで変更できます。
- `counting.min_track_frames`：車両がカウントされるには、少なくとも連続する3フレームで追跡される必要があります。そのため、フレームレートが低い場合は、より長く画面内にとどまる必要があります。
- `counting.capacity`：総駐車台数。空き台数 = 総駐車台数 − 場内車両数。

### 既知の性能低下

- **車間距離の不足と並走による遮蔽**：車間距離が1 m 未満の場合や、2台の車両が並んで同時に通過する場合、バウンディングボックスが結合したり、車両が互いに隠れたりして、カウント漏れや方向ベクトルの反転が発生することがあります。物理的な車線分離帯の設置を推奨します。
- **歩行者や自転車による干渉**：モデルは自動車を対象に学習されています。歩行者が密集して横断する場合や、オートバイが車のすぐ横を通過する場合、追跡 ID が分断されることがあります。
- **速度と追跡フレーム数**：カウントラインの通過には、少なくとも3フレームの追跡が必要です。ゲートの車線では推奨速度を15 km/h 以下に設定してください。高速で通過するとカウント漏れが発生することがあります。

## データと素材の出典

- プレビューのスクリーンショットには、公開されている駐車場の映像（Pixabay 動画 29947、Pixabay コンテンツライセンス）を使用しています。
- ベンチマーク表には合成テスト動画（`count-synthetic-120s.mp4`）を使用しています。車両の切り抜き画像の元の出典は確認中です。
- 検出モデル YOLOX のコード：Apache-2.0。
