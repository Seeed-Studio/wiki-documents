---
description: Frigate NVR を用いて既設 RTSP IP カメラにローカル銃器検知を追加。Jetson（J30 / J40 / J50）、Hailo-8（reComputer R2000 / R21）、RK3588、RK3576 向けのハードウェア選定、RTSP コーデック要件、インターフェース、実測データ。
title: 'Frigate NVR によるエッジ AI 銃器検知：選定・インターフェース・実測データ'
sidebar_label: 'エッジ AI 銃器検知（Frigate）'
keywords:
  - 銃器検知
  - 武器検知
  - Frigate NVR
  - エッジAI
  - RTSP
  - Uniview RTSP
  - MQTT
  - reComputer
  - Jetson Orin Nano
  - Jetson Orin NX
  - AGX Orin
  - Hailo-8
  - RK3588
  - RK3576
image: https://files.seeedstudio.com/ReferenceDesign/landpage_asset/gun_detection_frigate/gun_detection_frigate_cover-7ecde134.webp
slug: /solutions/gun-detection-frigate
aliases:
  - /solutions/gun_detection_frigate
sidebar_position: 4
last_update:
  date: 12/23/2026
  author: seeed-solutions-hub
createdAt: '2026-12-23'
updatedAt: '2026-12-23'
url: https://wiki.seeedstudio.com/ja/solutions/gun-detection-frigate/
generated_from: sensecraft-solutions@gun_detection_frigate
---

:::caution[ご利用にあたって]
補助的なアラート機能であり、認証された防犯機器や保安検査装置の代替にはなりません。検出性能は映像内の銃器の大きさ、遮蔽、照明、カメラ角度に依存するため、実運用フローに接続する前に自社カメラの映像で検証してください。
:::

## このソリューションでできること

既設の RTSP IP カメラを、Frigate NVR を実行するエッジ AI ホスト 1 台に接続します。ホストはローカルでフレームを解析し、検出時にバウンディングボックスとスコアを付与して録画クリップとスナップショットを保存し、MQTT で通知します。映像処理と保存はすべて構内ネットワークのホスト上で完結します。

ループ再生のデモ動画（`handgun.mp4` を含む 2 ストリーム）が同梱されているため、実カメラを接続する前にブラウザ上で検出表示・イベント再生・MQTT 通知を検証できます。

既定構成で追跡するクラスは **`gun` のみ**です（既定しきい値：Jetson `0.3`、Hailo `0.25`）。Hailo の YOLO11s モデルは `person` も出力できるため、必要に応じて `config/config.yml` で有効化できます。

- オープンソース実装：[github.com/Seeed-Studio/frigate-on-jetson](https://github.com/Seeed-Studio/frigate-on-jetson)
- 機器選定と導入：[リファレンス設計ページ](https://www.seeed.co.jp/solutions/reference-designs/gun_detection_frigate)

<div class="info-section">
    <ul class="info-list">
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
            </div>
            <div class="info-content">
                <h3>オンプレミス推論・録画保存</h3>
                <p>検出、スナップショット、クリップ保存、MQTT ブローカーをローカルで実行し、映像をクラウドへ送信しません。</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div class="info-content">
                <h3>デモ動画同梱ですぐに検証可能</h3>
                <p>ループ再生デモストリームを標準搭載し、カメラ配線前にダッシュボードと MQTT イベントを確認できます。</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" /></svg>
            </div>
            <div class="info-content">
                <h3>標準 RTSP・MQTT・再配信に対応</h3>
                <p>Hikvision・Dahua・Uniview・汎用 ONVIF RTSP カメラに対応し、MQTT 通知と RTSP 8554 再配信を提供します。</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15.91 11.672a.375.375 0 010 .656l-5.603 3.113a.375.375 0 01-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112z" /></svg>
            </div>
            <div class="info-content">
                <h3>マルチプラットフォーム対応</h3>
                <p>Jetson Orin（J30 / J40 / J50）、Hailo-8（reComputer R2000 / R21）、RK3588、RK3576 に対応します。</p>
            </div>
        </li>
    </ul>
</div>

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/gun_detection_frigate/frigate-live-machinegun-6128286f.png" alt="Frigate ライブ画面の銃器検出ボックスとアラート枠" />
</div>

*デモ画面：同梱デモ動画ストリームを Frigate ライブ画面で再生した表示。*

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/gun_detection_frigate/frigate-explore-2demos-ccdfd312.png" alt="Frigate Explore 画面のスナップショット一覧と信頼度バッジ" />
</div>

*デモ画面：同梱デモ動画から保存されたイベントスナップショットと信頼度スコア。*

## 必要な機器

### カメラ

標準 RTSP ストリームを出力する IP カメラ（Hikvision、Dahua、Uniview、汎用 ONVIF）を利用できます。検出には低解像度のサブストリーム（720p など）、録画にはメインストリームを使用してください。

:::caution[Uniview カメラ：Ultra 265 / H.265 を無効化し H.264 へ切替]
Uniview カメラは既定で **Ultra 265 / H.265** が有効な場合があります。安定したデコード（特に Hailo の CPU デコード）のため、カメラの Web 管理画面で **H.264** に切り替え、事前に VLC で RTSP 再生を確認してください。

主な Uniview RTSP URL:
- カメラ直結：`rtsp://<user>:<pass>@<ip>:554/media/video1`（メイン） / `rtsp://<user>:<pass>@<ip>:554/media/video2`（サブ）
- Uniview NVR 経由：`rtsp://<user>:<pass>@<nvr-ip>:554/unicast/c<ch>/s0/live`（メイン） / `rtsp://<user>:<pass>@<nvr-ip>:554/unicast/c<ch>/s1/live`（サブ）
:::

### ホスト

1 台のエッジホストで Frigate NVR、銃器検出モデル、ローカル MQTT ブローカーを実行します。

| | ホスト | アクセラレータ | 映像デコード | モデル（既定追跡：`gun`） | 空き容量 | 選ぶ目安 |
|---|---|---|---|---|---|---|
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-114110311-recomputer-super-j3010-nano-8g.jpg" alt="reComputer Super J3011" width="110" /> | [reComputer J30 シリーズ（J3011）](https://www.seeedstudio.com/reComputer-Super-J3011-p-6444.html)<br/>Jetson Orin Nano 8GB | Jetson GPU（TensorRT） | NVDEC ハードウェアデコード | YOLOv4-tiny（`yolov4-tiny-288_gun_v3.trt`） | **15 GB 以上** | 入門 GPU 構成、TensorRT 推論 7.0 ms |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-114110311-recomputer-super-j3010_1.jpg" alt="reComputer Super J4012" width="110" /> | [reComputer J40 / J50 シリーズ](https://www.seeedstudio.com/reComputer-Super-J4012-p-6443.html)<br/>Orin NX / AGX Orin | Jetson GPU（TensorRT） | NVDEC ハードウェアデコード | YOLOv4-tiny（`yolov4-tiny-288_gun_v3.trt`） | **15 GB 以上** | カメラ台数が多い現場・拡張余地が必要な場合 |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/i/m/image-_r235.jpeg" alt="reComputer AI Industrial R2135-12" width="110" /> | [reComputer AI Industrial R21 / R2000 + Hailo-8](https://www.seeedstudio.com/reComputer-AI-Industrial-R2135-12-p-6432.html)<br/>ファンレス産業用筐体 | Hailo-8 NPU（HailoRT 4.21.0） | CPU ソフトウェアデコード | YOLO11s（`yolov11s.hef`、`person` も出力） | 4 GB 以上 | 省スペース産業用筐体、サブストリーム 1〜2 台 |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/3/5/3588_26__1.png" alt="reComputer RK3588" width="110" /> | [reComputer RK3588 シリーズ](https://www.seeedstudio.com/reComputer-RK3588-30-p-6817.html)<br/>Rockchip NPU | Rockchip NPU（RKNN） | MPP ハードウェアデコード | RKNN 銃器モデル | 6 GB 以上 | Rockchip ARM64 標準化環境向け |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/3/5/3576_gif_26__3_1.gif" alt="reComputer RK3576" width="110" /> | [reComputer RK3576 シリーズ](https://www.seeedstudio.com/reComputer-RK3576-30-p-6815.html)<br/>Rockchip NPU | Rockchip NPU（RKNN） | MPP ハードウェアデコード | RKNN 銃器モデル | 6 GB 以上 | コスト重視の Rockchip 構成 |

プラットフォーム別の前提条件：

- **Jetson（J30 / J40 / J50）**：JetPack 6 / L4T R36、Docker、NVIDIA Container Toolkit、および **15 GB 以上の空きディスク容量**が必要です（`frigate:0.16.0-beta4-tensorrt-jp6` の展開サイズだけで 12.7 GB）。初回起動時にデバイス上で TensorRT エンジン（`yolov4-tiny-288_gun_v3.trt`、12 MiB）を自動コンパイルするため、**4〜10 分**中断せず待機してください。
- **Hailo-8（reComputer R2000 / R21）**：カーネルドライバと一致する HailoRT **4.21.0** および `/dev/hailo0` の排他利用が必要です。H.264 ハードウェアデコーダがないため CPU デコードとなり、720p サブストリーム 1〜2 台での運用を推奨します。
- **RK3588 / RK3576**：`librknnrt.so`（2.3.2）、`rknn_toolkit_lite2`、`gstreamer1.0-rockchip1` / `/dev/mpp_service` を備えた出荷時 OS イメージが必要です（これらを含まない汎用 Armbian では動作しません）。

## 現場での構築手順

出入口や通路など視界と照明が安定した位置にカメラを設置し、有線ギガビット LAN でホストと同一ネットワークへ接続します。ホスト側でポート `5000`・`1883`・`8554` を空けておきます。

導入フォームでは最大 2 台の RTSP カメラ（＋同梱デモ動画）を設定でき、追加カメラは後から `config/config.yml` に追記して `docker compose restart` で反映します。

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeed.co.jp/solutions/reference-designs/gun_detection_frigate" target="_blank">
        <strong>リファレンス設計ページで機器選定と導入手順を確認する</strong>
    </a>
</div>

1. 各カメラの RTSP URL を VLC で事前確認します（Uniview 機は H.264 へ切替）。
2. リファレンス設計ページから対象ハードウェアのパッケージを導入し、Frigate コンテナ・モデル重み・デモ動画を取得します。
3. Jetson では初回起動時の TensorRT `.trt` エンジン自動ビルド（4〜10 分）が完了するまで待機します。
4. `http://<host>:5000` を開き、デモストリームの検出を確認した上で実カメラの RTSP 映像へ切り替えます。

> Frigate に Node-RED や LLM 補助レビューを組み合わせるワークフローは、[リアルタイムエッジアラート向け AI 銃器検知ソリューション](https://wiki.seeedstudio.com/ja/solutions/frigate-on-jetson-nodered-gun-alerts/) を参照してください。

## 利用できるインターフェース

接続経路は 3 つです：

- **Web ダッシュボード（`HTTP 5000`）**：ライブ映像、Birdseye、スナップショット・MP4 再生付きイベント一覧、状態 API（`/api/version`、`/api/stats`）。
- **警報・VMS・自動化連携（`MQTT 1883`）**：対象（既定 `gun`）がしきい値を超えると `frigate/events` に JSON イベント（`new` / `update` / `end`）を発行します。
- **NVR・映像ウォール再配信（`RTSP 8554`）**：go2rtc 経由でストリームを再配信し、カメラへの重複接続を防ぎます。

| ポート | プロトコル | 用途 |
|---|---|---|
| `5000` | HTTP | Frigate Web UI、イベント再生、`/api/version`、`/api/stats`、`/api/events` |
| `1883` | MQTT | ローカル Mosquitto ブローカー、Frigate 検出イベント（`frigate/events`） |
| `8554` | RTSP | NVR・外部プレーヤー向け RTSP ストリーム再配信 |

下流システムで利用する主な `frigate/events` フィールド：`after.camera`、`after.label`（`"gun"`）、`after.top_score`、`after.box`、`after.has_clip`、`after.has_snapshot`、`after.start_time`。

## 性能と実測データ

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/Seeed-Studio/frigate-on-jetson" target="_blank">
        <strong>GitHub でソースコードとモデルスクリプトを確認する</strong>
    </a>
</div>

### 単一ストリーム検出スループット

| 検出ホスト | ランタイム / イメージ | モデル | 推論速度 | カメラ / 処理 FPS | スキップ FPS | 検出 FPS | 備考 |
|---|---|---|---:|---:|---:|---:|---|
| reComputer J30 シリーズ（Orin Nano 8GB） | TensorRT（`frigate:0.16.0-beta4-tensorrt-jp6`） | `yolov4-tiny-288_gun_v3.trt` | **7.0 ms**（実測） | 5.1 / 5.0 fps（実測） | 0.0 fps（実測） | 24.3 fps（実測） | 初回 TRT ビルド実測 3 分 35 秒、展開イメージ 12.7 GB |
| reComputer R2000 / R21 シリーズ（Hailo-8） | HailoRT 4.21.0（`frigate:0.16.0-standard-arm64`） | `yolov11s.hef` | **25.18 ms**（実測） | 5.1 / 5.1 fps（実測） | 0.0 fps（実測） | 5.2 fps（実測） | CPU ソフトウェア H.264 デコード、約 20 秒で起動完了 |

条件：同梱の `handgun.mp4` デモストリーム（検出レート 5 fps）に対し Frigate `/api/stats` で計測。Jetson J30 は JetPack 6.2 / L4T R36.4.3 + NVDEC ハードウェアデコード、Hailo-8 は HailoRT 4.21.0 + CPU ソフトウェア H.264 デコード。

再現：[Seeed-Studio/frigate-on-jetson](https://github.com/Seeed-Studio/frigate-on-jetson)（同梱 `handgun.mp4` と `/api/stats`）。

### 導入結果に影響する主要パラメータ

ホスト上の `config/config.yml` で設定します（変更後は `docker compose restart`）：

- `objects.track`：既定は `["gun"]`。Hailo YOLO11s 構成で人物も追跡する場合は `"person"` を追加します。
- `objects.filters.gun.min_score` / `threshold`：既定は `0.3`（Jetson）、`0.25`（Hailo）。工具や傘などの誤検知を抑える場合は引き上げます。
- `record.retain.days`・`snapshots.retain.days`：既定は録画 3 日・スナップショット 14 日。カメラ増設時はストレージ容量に合わせて調整してください。

### 既知の劣化

- 広角遠景・遮蔽・モーションブラー・低照度環境では銃器の画素が小さくなり信頼度が大きく低下します。広い駐車場ではなく出入口や通路にカメラを向けてください。
- Hailo-8 ホスト（reComputer R2000 / R21）は H.264 デコードを CPU で実行するため、高解像度メインストリームを直接検出に割り当てるとフレーム欠落の原因になります。`detect` ロールには必ずサブストリームを指定してください。

## データと素材の出典

- Frigate NVR は **MIT ライセンス**です（[blakeblackshear/frigate](https://github.com/blakeblackshear/frigate)）。
- Compose ファイルおよびモデルビルドスクリプト：[Seeed-Studio/frigate-on-jetson](https://github.com/Seeed-Studio/frigate-on-jetson)。
- 検出モデルの重みには個別ライセンスが適用されます。Hailo 構成の YOLO11s ベースモデルなど Ultralytics YOLO モデルは商用ライセンスがない限り **AGPL-3.0** です。商用再配布前に各モデル条件を確認してください。
- 掲載スクリーンショットは、同梱のループ再生デモ動画を Frigate 上で表示したキャプチャです。
