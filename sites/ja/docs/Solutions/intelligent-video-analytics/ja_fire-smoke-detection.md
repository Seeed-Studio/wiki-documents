---
description: reComputer RK3576、RK3588、Jetson Orin（J40 / J30）上で既存の RTSP IP カメラにリアルタイムの火災・煙検出を追加するか、reCamera Pro / reCamera 2002 で単独運用します。ハードウェアの選定、時間的デバウンス、MQTT インターフェース、デプロイ手順、実測性能を解説します。
title: 'エッジ AI による火災・煙検出：選定、インターフェース、デプロイ、実測データ'
sidebar_label: エッジ AI による火災・煙検出
keywords:
  - 火災検出
  - 煙検出
  - エッジ AI
  - RTSP
  - MQTT
  - YOLO11
  - 時間的デバウンス
  - reComputer
  - RK3576
  - RK3588
  - Jetson Orin NX
  - Jetson Orin Nano
  - reCamera Pro
  - reCamera 2002
image: https://files.seeedstudio.com/ReferenceDesign/landpage_asset/fire_smoke_detection/fire_smoke_detection_cover-01de30ce.webp
slug: /solutions/fire-smoke-detection
sidebar_position: 5
last_update:
  date: 12/24/2026
  author: seeed-solutions-hub
createdAt: '2026-12-24'
updatedAt: '2026-12-24'
url: https://wiki.seeedstudio.com/ja/solutions/fire-smoke-detection/
generated_from: sensecraft-solutions@fire_smoke_detection
---

:::caution[利用前の注意 — 認証を受けていない補助的な警報の適用範囲]
**視覚による補助的な警報のみを提供します。** このリファレンスデザインは、人命安全装置や認証済みの火災報知システム**ではなく**、UL、EN、GB の認証を受けた物理的な煙・熱感知器、スプリンクラー制御盤、または法令で義務付けられた防火設備の**代わりにはなりません**。

視覚による火災・煙検出では、炎や煙の大きさ、カメラとの距離、遮蔽物、照明、風による拡散、蒸気や霧、強い逆光やヘッドライトのまぶしさなどにより、**検出漏れ（偽陰性）**と**誤報（偽陽性）**の両方が発生する可能性があります。認証済みの物理的な火災報知器は必ず設置したままにし、MQTT アラートを運用上の通知ワークフローに接続する前に、実際に使用するカメラの映像でしきい値（`conf_threshold`、`min_hits`、`window_size`）を検証してください。
:::

## このソリューションでできること

既存の RTSP IP カメラをエッジ AI ボックスに接続するか、単独で動作する reCamera AI カメラに直接デプロイすることで、LAN 内で初期段階の**煙（`smoke`）**と**火災（`fire`）**をローカルに検出します。入力フレームは YOLO11n 検出器とスライディングウィンドウ方式の時間的デバウンス処理（`window_size=8` フレーム内で `min_hits=5` フレームの陽性検出、保持時間は `cooldown_s=5.0`）を通過し、夜間のまぶしさによる単一フレームの誤検出を抑制します。その後、構造化された `fire_smoke.alert/1` JSON アラートを MQTT 経由で送信するとともに、HTTP ポート `8082` で二言語（`zh`/`en`）対応の SenseCraft Web Monitor を表示します。

コンテナリリース `0.1.0-ippfix`（およびカメラランタイム `vision-generic` `0.1.1` / `vision-edge` `0.1.0`）では、2 つのデプロイ方法をサポートしています：

- **IP カメラ + エッジ AI ボックス（`ip_camera_box`）**：`reComputer RK3576`、`reComputer RK3588`、`reComputer J40`（Jetson Orin NX）、または `reComputer J30`（Jetson Orin Nano 8GB）上で Docker Compose（`fire-smoke-vision` + ローカルの `eclipse-mosquitto:2.0`）を実行します。
  - **内蔵デモ動画へのフォールバック**：デプロイ時に `RTSP_URL` を空のままにすると、同梱のデモ動画（`fire_smoke_alert.mp4` と `normal_scene.mp4`）が自動的にループ再生され、実際のカメラを接続する前にオーバーレイ、デバウンス、MQTT アラートを確認できます。
  - **ライブ RTSP モード**：デプロイフォームにカメラの `RTSP_URL` を入力するか、実行時に Web Monitor から更新すると（`POST /api/rtsp`、`./data:/app/data` を介して `./data/rtsp_source.json` に保存され、コンテナの再起動後も維持）、パイプラインがカメラのライブ監視に切り替わります。
- **スマート AI カメラ（`ai_camera`）**：外部のコンピューティングボックスを使わずに、**reCamera Pro**（`vision-generic` `0.1.1` を介した RV1126B NPU）または **reCamera 2002**（`vision-edge` `0.1.0` を介した SG2002 TPU）上で INT8 による火災・煙検出と `temporal_debounce` を直接実行し、同じ `fire_smoke.alert/1` MQTT スキーマで配信します。

- ハードウェアの選定とワンクリックデプロイ：[リファレンスデザインページ](https://www.seeed.cc/solutions/reference-designs/fire_smoke_detection)

<div class="info-section">
    <ul class="info-list">
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
            </div>
            <div class="info-content">
                <h3>オンプレミスでの RTSP 推論</h3>
                <p>既存の屋外、構内、倉庫、ガレージの RTSP カメラに直接接続し、動画をクラウドにアップロードしません。</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div class="info-content">
                <h3>夜間のまぶしさによる誤検出を抑制</h3>
                <p>識別が難しい負例を含む D-Fire で学習し、スライディングウィンドウ方式の時間的デバウンス（デフォルトでは 8 フレーム中 5 回の検出）で判定することで、街灯やヘッドライトによる誤検出を抑制します。</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" /></svg>
            </div>
            <div class="info-content">
                <h3>統一された MQTT アラート仕様</h3>
                <p>サポートされるすべてのプラットフォームで、デバウンス処理済みの警報状態と正規化されたパーセント座標を含む <code>fire_smoke.alert/1</code> JSON ペイロードを 1 Hz でまとめて配信します。</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15.91 11.672a.375.375 0 010 .656l-5.603 3.113a.375.375 0 01-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112z" /></svg>
            </div>
            <div class="info-content">
                <h3>二言語対応の Web Monitor &amp; 内蔵デモ</h3>
                <p>4 つの KPI カードと正規化された検出結果テーブルを備えたライブ表示の SenseCraft Web Monitor（<code>zh</code>/<code>en</code>）を搭載し、<code>RTSP_URL</code> が空の場合は内蔵デモを再生します。</p>
            </div>
        </li>
    </ul>
</div>

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/fire_smoke_detection/architecture-en-1720952b.png" alt="Fire and smoke edge vision detection system architecture" />
</div>

*システム構成：既存の RTSP IP カメラが LAN 経由でエッジ AI ホストに映像を配信し、ホストは SenseCraft Web Monitor（`HTTP 8082`）を提供するとともに、`fire_smoke.alert/1` アラート（`MQTT 1883`）を配信します。*

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/Solution/landpage_asset/fire-smoke-detection/panel-dashboard-alert-en-41163e5c.png" alt="SenseCraft Web Monitor showing active fire and smoke detection bounding boxes and normalized coordinates" />
</div>

*ライブ Web Monitor（英語）：夜間の監視カメラ映像で火災（`0.89`）と煙（`0.79`）を検出し、デバウンス処理済みの警報 KPI と正規化された検出枠の座標を表示しています。*

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/Solution/landpage_asset/fire-smoke-detection/panel-dashboard-normal-en-8eeed970.png" alt="SenseCraft Web Monitor showing normal night streetlamp glare scene with zero false alarms" />
</div>

*ライブ Web Monitor：夜間の街灯のまぶしさがある場面でも、誤検出ゼロで正常状態を維持しています。*

## 必要なハードウェア

### 選択肢 A：IP カメラ + エッジ AI ボックス（`ip_camera_box`）

#### カメラ

標準の RTSP ストリームを提供する固定 IP カメラであれば使用できます（Hikvision、Dahua、Uniview、汎用 ONVIF 対応製品）。OpenCV/FFmpeg との互換性を最大限に高めるため、安定した取り付けブラケットと H.264 ストリームエンコーディングを使用してください。

:::caution[カメラストリームに関するヒント]
- カメラ（Uniview など）のデフォルトが **Ultra 265 / H.265** の場合は、プラットフォームを問わず安定してデコードできるよう、カメラの Web UI で対象ストリームを **H.264** に切り替えてください。
- デプロイ前に、同じ LAN 上の VLC で `rtsp://<user>:<pass>@<ip>:554/...` の正確な URL をテストしてください。
- 遮るもののない車両のヘッドライトや強い夕日のまぶしさにカメラを直接向けないでください。まぶしさの影響が続く場合は、`conf_threshold` と `min_hits` を調整してください。
:::

#### エッジホスト

| | ホスト | アクセラレータ &amp; ランタイム | モデル &amp; 精度 | イメージ（`0.1.0-ippfix`） | 空きディスク容量 | 検証状況 |
|---|---|---|---|---|---|---|
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/3/5/3576_gif_26__3_1.gif" alt="reComputer RK3576" width="110" /> | [reComputer RK3576 シリーズ](https://www.seeedstudio.com/reComputer-RK3576-30-p-6815.html)<br />Rockchip NPU（6 TOPS） | RKNN Lite（ホストの `librknnrt.so` `2.3.2` をバインドマウント） | `fire_smoke_yolo11n.rk3576.rknn`<br />FP16、640×640 | `fire-smoke-vision-rk:0.1.0-ippfix` | ≥ 4 GB | 実機でエンドツーエンドの動作を検証済み（`0.1.0-ippfix`） |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/3/5/3588_26__1.png" alt="reComputer RK3588" width="110" /> | [reComputer RK3588 シリーズ](https://www.seeedstudio.com/reComputer-RK3588-30-p-6817.html)<br />Rockchip NPU | RKNN Lite（ホストの `librknnrt.so` `2.3.2` をバインドマウント） | `fire_smoke_yolo11n.rk3588.rknn`<br />FP16、640×640 | `fire-smoke-vision-rk:0.1.0-ippfix` | ≥ 4 GB | 実機で単一フレームの結果の一致を検証済み |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-114110311-recomputer-super-j3010_1.jpg" alt="reComputer J40 Series" width="110" /> | [reComputer J40 シリーズ](https://www.seeedstudio.com/reComputer-Super-J4012-p-6443.html)<br />Jetson Orin NX（8GB / 16GB） | TensorRT 10.3 + ホストの `libcudart`（JetPack 6.x） | `fire_smoke_yolo11n.onnx` → デバイス上の FP16 `.engine`（640×640） | `fire-smoke-vision-jetson:0.1.0-ippfix` | ≥ 8 GB | 実機でエンドツーエンドの動作を検証済み（`0.1.0-ippfix`） |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-114110311-recomputer-super-j3010-nano-8g.jpg" alt="reComputer J30 Series" width="110" /> | [reComputer J30 シリーズ](https://www.seeedstudio.com/reComputer-Super-J3011-p-6444.html)<br />Jetson Orin Nano 8GB | TensorRT 10.3 + ホストの `libcudart`（JetPack 6.x） | `fire_smoke_yolo11n.onnx` → デバイス上の FP16 `.engine`（640×640） | `fire-smoke-vision-jetson:0.1.0-ippfix` | ≥ 8 GB | Jetson の Compose スタックを共用。JetPack 6.2 の CUDA/TRT/cuDLA パッケージが J40 と同一であることを検証済み（`0.1.0-ippfix` の独立したスループットベンチマークは未実施） |

### オプション B：スマート AI カメラ（`ai_camera`、スタンドアロン）

| | カメラ | アクセラレータ &amp; ランタイム | モデル &amp; 精度 | インターフェース | 検証状況 |
|---|---|---|---|---|---|
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/0/100021896main_4.jpg" alt="reCamera Pro" width="110" /> | [reCamera Pro](https://www.seeedstudio.com/reCamera-Pro-p-5984.html)<br />RV1126B NPU | `vision-generic` `0.1.1`（App Center、HTTPS 443） | `fire_smoke_yolo11n.rv1126b.int8.rknn`（INT8） | ローカル App Center OSD（`https://<camera-ip>/`）、オプションで MQTT（`1883`） | ハードウェアのエンドツーエンド検証を実施中 |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/2/-/2-102991894.jpg" alt="reCamera 2002" width="110" /> | [reCamera 2002](https://www.seeedstudio.com/reCamera-2002-8GB-p-6251.html)<br />SG2002 TPU | `vision-edge` `0.1.0`（SSH 経由の `.deb`） | `fire_smoke_yolo11n_cv181x_int8.cvimodel`（INT8） | ループバックの `/healthz` &amp; `/snapshot.jpg`（`127.0.0.1:8099`）、オプションで MQTT（`1883`） | ハードウェア検証済み（`vision-edge` のデプロイ） |

### プラットフォームの前提条件

- **Docker ホスト（`ip_camera_box`）**：
  - エッジホストに Docker と `docker compose` v2 がインストールされていること。
  - ホストのポート `8082`（Web Monitor）と `1883`（ローカル Mosquitto ブローカー）が空いていること（`network_mode: host` を使用）。デプロイ前に、競合するホストの Mosquitto サービスを停止してください。
  - **reComputer RK3576 / RK3588**：読み取り専用のバインドマウント用に、ホストカーネルの NPU ドライバーと `/usr/lib/librknnrt.so`（`2.3.2`）が必要です（イメージには組み込みません）。RK3588 では、対象の `.rknn` ファイルのみを `./models` に置いてください。
  - **reComputer J40 / J30（Jetson Orin）**：NVIDIA Container Runtime（`runtime: nvidia`）を備えた JetPack 6.x（L4T R36.x）、ホストの CUDA（`libcudla-12-6` の `libcudart.so.12` と `libcudla.so.1` を含む `/usr/local/cuda`）、TensorRT 10.3 共有ライブラリ（`libnvinfer10`：`libnvinfer.so.10`、`libnvinfer_plugin.so.10`、`libnvonnxparser.so.10`）、および Python バインディング（`/usr/lib/python3.10/dist-packages/tensorrt` の `python3-libnvinfer`）が必要です。初回起動時、コンテナはダウンロードした `.onnx` ファイルから Python の `tensorrt.Builder` を使用して `/app/models/fire_smoke_yolo11n.engine`（FP16、約 8.5 MB）を自動的にビルドします。起動を中断せずに**約 3 分**お待ちください（reComputer J40 Orin NX 16GB での実測値は **174 秒**。以降の再起動ではキャッシュされた `.engine` を再利用し、約 12 秒で起動します）。

## 現場へのデプロイ方法

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeed.cc/solutions/reference-designs/fire_smoke_detection" target="_blank">
        <strong>リファレンスデザインページで全製品の選択肢とワンクリックデプロイを確認</strong>
    </a>
</div>

### 固定されたコンテナイメージ（`0.1.0-ippfix`）

| プラットフォーム | イメージ &amp; ダイジェスト |
|---|---|
| Jetson（J40 / J30） | `sensecraft-missionpack.seeed.cn/solution/fire-smoke-vision-jetson:0.1.0-ippfix@sha256:336b5566f13c95781c8b2aec0355173b410cfacb5ad1918face5878d1014c74f` |
| Rockchip（RK3576 / RK3588） | `sensecraft-missionpack.seeed.cn/solution/fire-smoke-vision-rk:0.1.0-ippfix@sha256:8d6aebcd593e11bb9cc3ced304df97c0e5f8fedfe9a6cffbfece066b4235347a` |
| ローカル MQTT ブローカー | `eclipse-mosquitto:2.0` |

### 方法 1：エッジ AI ボックス（`reComputer RK3576 / RK3588 / J40 / J30`）

1. **対象を選択して認証情報を入力**：リファレンスデザインページで **IP Camera + Edge AI Box** を選択し、ボード（`rk3576_remote`、`rk3588_remote`、`jetson_remote`、`j30_remote`、または対応する `*_local` ターゲット）を選んで、SSH ホスト、ユーザー名（デフォルトは `recomputer`。OS イメージで `nvidia` または別のユーザーを使用している場合は変更）、パスワードを入力します。
2. **映像入力経路（`RTSP_URL`）を選択**：
   - **デモモード（初回検証に推奨）**：`rtsp_url` を**空**のままにします。コンテナは同梱のループ再生デモクリップ（`fire_smoke_alert.mp4` と `normal_scene.mp4`）にフォールバックします。
   - **ライブ RTSP カメラモード**：カメラの URL を入力します。例：`rtsp://user:pass@192.168.1.64:554/media/video1`。
   - Web Monitor で行った実行時の変更（`POST /api/rtsp`）は `./data/rtsp_source.json` に書き込まれ、`./data:/app/data` を通じてコンテナの再起動後も保持されます。
3. **起動を待つ**：
   - **reComputer RK3576 / RK3588**：`.rknn` モデルをダウンロードし、約 5 秒で起動します。
   - **reComputer J40 / J30**：`fire_smoke_yolo11n.onnx` を `./models` にダウンロードし、JetPack 6 の CUDA と TensorRT 10.3 をコンテナ内の専用パス（`/usr/local/cuda`、`/host-trt`、`/host-python/tensorrt`、`/host-arch-libs`）に読み取り専用でマウントします。初回起動時に `fire_smoke_yolo11n.engine` をコンパイルして `./models` に保存します（J40 では約 3 分）。以降の再起動ではキャッシュされた `.engine` を再利用します。
4. **Web Monitor を確認**：`http://<host>:8082/?lang=en`（中国語の場合は `?lang=zh`）を開き、ライブ映像のオーバーレイ、KPI カード、検出結果の行を確認します。
5. **MQTT アラートを確認**：ホストまたは LAN 上の別のマシンからポート `1883` でサブスクライブします：
   ```bash
   mosquitto_sub -h <host> -p 1883 -t 'vision/fire-smoke/#' -v
   ```
   `fire_smoke.alert/1` の JSON メッセージが 1 Hz で届き、スライディングウィンドウ内で `min_hits` 回の検出が蓄積されると `alarm.active` が `true` に変わることを確認します。

### 方法 2：スタンドアロンのスマート AI カメラ（`reCamera Pro` / `reCamera 2002`）

- **reCamera Pro**：reCamera Pro の App Center（`https://<camera-ip>/`）に `vision-generic`（`0.1.1`）を事前にインストールし、ステップ 1 でカメラの IP、`admin` パスワード、しきい値・デバウンスパラメータ、および必要に応じて `mqtt_host` を指定して **reCamera Pro** モードを実行します。`https://<camera-ip>/` でライブ OSD を確認します。
- **reCamera 2002**：USB（`192.168.42.1`）または PoE/Ethernet LAN で接続し、SSH（`recamera` ユーザー）経由で **reCamera 2002** モードを実行して、`vision-edge_0.1.0_riscv64.deb` と `fire_smoke_yolo11n_cv181x_int8.cvimodel` をインストールします。SSH 経由でデバイスの稼働状態を確認します：
  ```bash
  curl -fsS http://127.0.0.1:8099/healthz
  ```
  `"status": "ok"`、`"infer_failed": false`、`"frame_stale": false` であることと、`"frames"` が増加していることを確認します。

## 提供されるインターフェース

| インターフェース | プリセット | エンドポイント / トピック | プロトコル / スキーマ | 備考 |
|---|---|---|---|---|
| SenseCraft Web Monitor | `ip_camera_box` | `http://<host>:8082/`（`?lang=en` または `?lang=zh`） | HTTP（`GET` / `POST /api/rtsp`） | ライブ映像のオーバーレイ、4 つの KPI カード、正規化された検出テーブル、実行時の RTSP 切り替え |
| MQTT アラートストリーム | `ip_camera_box` / `ai_camera` | `vision/fire-smoke/<device_id>/<stream_id>`（ポート `1883`） | MQTT JSON（`fire_smoke.alert/1`） | `1 Hz` で配信。ローカル Mosquitto は PoC 用にデフォルトで匿名アクセスを許可するため、本番環境では ACL と TLS を有効にしてください |
| カメラ OSD | `ai_camera`（`reCamera Pro`） | `https://<camera-ip>/` | HTTPS | カメラ上の App Center の状態とバウンディングボックスのオーバーレイ |
| 稼働状態 &amp; スナップショット | `ai_camera`（`reCamera 2002`） | `http://127.0.0.1:8099/healthz`、`/snapshot.jpg` | HTTP（ループバック） | JSON 形式の準備状態（`status`、`frames`、`infer_failed`、`mqtt_connected`）と JPEG スナップショット |

### `fire_smoke.alert/1` MQTT ペイロードの例

```json
{
  "schema": "fire_smoke.alert/1",
  "device_id": "rk-fire-smoke",
  "stream_id": "cam-01",
  "timestamp": 1733480001000,
  "frame_width": 1280,
  "frame_height": 720,
  "alarm": {
    "active": true,
    "fire_count": 1,
    "smoke_count": 1,
    "max_confidence": 0.87,
    "consecutive_hits": 5
  },
  "detections": [
    {
      "slot": 0,
      "label": "fire",
      "class_id": 1,
      "confidence": 0.87,
      "cx_pct": 56.8,
      "cy_pct": 41.7,
      "bbox": { "x": 680, "y": 260, "w": 90, "h": 80 }
    }
  ]
}
```

### データの永続化と設定ファイル（`ip_camera_box`）

リモートデプロイフォルダー（`/home/<user>/fire-smoke-vision/`）内：

| ホストパス | コンテナパス | モード | 用途 |
|---|---|---|---|
| `./config/config.yaml` | `/app/config.yaml` | `ro` | `device_id`、`stream_id`、`conf_threshold`、`nms_threshold`、`publish_hz`、`debouncer`（`window_size`、`min_hits`、`cooldown_s`）、`mqtt` |
| `./config/mosquitto.conf` | `/mosquitto/config/mosquitto.conf` | `ro` | ローカル Mosquitto ブローカーの設定（`listener 1883`、`allow_anonymous true`） |
| `./models` | `/app/models` | `rw`（Jetson） / `ro`（RK） | ダウンロードした `.onnx`/`.rknn` モデルの重みと、Jetson デバイス上でコンパイルされた `.engine` キャッシュ |
| `./data` | `/app/data` | `rw` | コンテナの再起動後も保持される実行時の `rtsp_source.json` |

## パフォーマンスと実測データ

### モデル評価 &amp; プラットフォーム間の一致性（実測）

| 指標 | 値 | 条件 | 出典 |
|---|---|---|---|
| 検証 mAP@50（全体） | **0.786** | D-Fire 検証セット（画像 `1,722` 枚、80 エポック、640×640、YOLO11n） | 本作業で測定 |
| 検証適合率 / 再現率 | **0.807 / 0.706** | D-Fire 検証セット（画像 `1,722` 枚、80 エポック、640×640） | 本作業で測定 |
| プラットフォーム間の単一フレーム一致性（`RK3576` / `RK3588` / `Orin NX`） | **火災 5 件 + 煙 1 件** | 同一の D-Fire 検証フレーム（`smoke` の信頼度 `0.874` / `0.874` / `0.873`） | ハードウェア上で測定 |

### 実行時スループット &amp; 起動遅延（`0.1.0-ippfix`）

`1280×720` の映像入力（`fire_smoke_alert.mp4` デモストリームとローカル RTSP ストリーム）を使用し、SenseCraft Web Monitor をデフォルトのデモ用ループ上限（`--fps 5.0`）で実行、1 Hz の MQTT 配信を有効化し、`640×640` の FP16 推論を行って測定：

| ホスト | ランタイム / イメージ | 推論遅延（`ms`） | 実効ループ FPS | 初回起動 / ウォーム再起動 | 備考 |
|---|---|---|---|---|---|
| reComputer J40 シリーズ（Orin NX 16GB、JetPack 6.2 / R36.4.3） | TensorRT 10.3（`0.1.0-ippfix`） | 平均 **9.9 ms**（中央値 `9.35 ms`、範囲 `8.3–12.4 ms`、n=10） | **約 4.5 fps**（デモ用上限 `5.0 fps`） | コールド起動 **174 秒**（8.5 MB の FP16 `.engine` ビルドを含む） / ウォーム再起動 **12 秒** | エンドツーエンドで検証済み：デモへのフォールバック、`normal_scene` のデバウンス、ライブ RTSP、`./data` の永続化、MQTT |
| reComputer RK3576 シリーズ（Linux `6.1.99`、NPU ドライバー `0.9.8`） | RKNN 2.3.2（`0.1.0-ippfix`） | 平均 **96.0 ms**（中央値 `94.6 ms`、範囲 `68.4–126.7 ms`、n=10） | **約 3.0–3.1 fps** | コールド起動 **5 秒** | エンドツーエンドで検証済み：デモへのフォールバック、`normal_scene` の誤検出 0 件、ライブ RTSP、`./data` の永続化、MQTT（バックグラウンドの音声コンテナと並行して測定） |
| reComputer J30 シリーズ（Orin Nano 8GB、JetPack 6.2 / R36.4.3） | TensorRT 10.3（`0.1.0-ippfix`） | `0.1.0-ippfix` では未測定 | `0.1.0-ippfix` では未測定 | `0.1.0-ippfix` では未測定 | J40 と同一の JetPack 6.2 / TRT 10.3 / `libcudla-12-6` パッケージを検証済み。同じ Jetson Compose スタックを共有 |

### デプロイに影響する主なパラメータ

`config/config.yaml` を編集し、`docker compose restart` を実行して適用します：

- `conf_threshold`（デフォルト `0.35`）：各検出ボックスの最小信頼度スコア。強いまぶしさ、蒸気、オレンジ色のナトリウムランプがある場面では値を上げます（例：`0.45`～`0.55`）。
- `debouncer.window_size`（デフォルト `8`）&amp; `debouncer.min_hits`（デフォルト `5`）：`alarm.active = true` に設定する前に、直近の `window_size` フレーム内で少なくとも `min_hits` フレームの陽性検出が必要です（`1 <= min_hits <= window_size`）。`min_hits` を増やすと一時的な誤警報を減らせますが、発報までの遅延がわずかに増加します。
- `debouncer.cooldown_s`（デフォルト `5.0`）：検出がなくなった後も `alarm.active = true` を維持する秒数です。後続のアラートが頻繁に切り替わるのを防ぎます。
- `device_id` &amp; `stream_id`：MQTT トピック `vision/fire-smoke/<device_id>/<stream_id>` を決定します。デフォルトの `config.yaml` では、Jetson は `device_id: orin-nx-fire-smoke`、RK は `device_id: rk-fire-smoke` を使用します。複数台にデプロイする場合は、ホストごとにカスタマイズしてください。

### 既知の性能低下

- **小さい、または遠くの煙**：広角映像では、非常に小さな発火源や細い煙が `conf_threshold` を下回る場合があります。対象の区画や構内を実用的な画素密度で撮影できるようにカメラを設置してください。
- **蒸気、霧、粉じん、オレンジ色の強い光**：濃い工業用蒸気、寒冷時の車両排気、夕日やヘッドライトの直接光は、煙や炎に似て見えることがあります。現場の映像で検証し、`conf_threshold` / `min_hits` を調整してください。

## トラブルシューティング

| 問題 | 考えられる原因 | 解決策 |
|---|---|---|
| `librknnrt.so` が見つからない、または ABI が一致しない（reComputer RK3576 / RK3588） | ホストの `/usr/lib/librknnrt.so` が存在しない、またはバージョンが異なる | Compose を起動する前に、ホストの工場出荷時 OS のカーネル NPU ドライバーと `/usr/lib/librknnrt.so`（`2.3.2`）が存在することを確認してください。 |
| Web モニター（`:8082`）または MQTT（`:1883`）のバインドに失敗する | ホストのポートがすでに使用されている（`network_mode: host`） | `ss -tulpn \| grep -E '8082\|1883'` で確認し、競合するローカルの Mosquitto サービスを停止するか、ポート `8082` を解放してください。 |
| コンテナが RTSP ストリームを開けない | ファイアウォール、認証情報の誤り、または H.265/Ultra 265 コーデックの問題 | ホストと同じ LAN 上の VLC で URL をテストし、認証情報と特殊文字の URL エンコードを確認して、カメラのサブストリームを **H.264** に切り替えてください。 |
| 中国本土のレート制限付きミラーで `eclipse-mosquitto:2.0` の取得に失敗する | サードパーティーの無料ミラー（`docker.xuanyuan.me` など）が匿名での取得をレート制限している | SenseCraft デプロイツールでデプロイするか（公開イメージを `docker.m.daocloud.io` に自動的に書き換えます）、`/etc/docker/daemon.json` で `https://docker.m.daocloud.io` を先頭に配置してください。 |
| CUDA エラー 999、または `libnvinfer.so.10` / `tensorrt` のインポートエラー（Jetson） | NVIDIA ランタイムまたは JetPack 6 の TensorRT ホストライブラリがない | JetPack 6.x（`dpkg -l libnvinfer10 python3-libnvinfer`）、`runtime: nvidia`、`NVIDIA_VISIBLE_DEVICES=all` を確認してください。 |
| ボード交換または JetPack のアップグレード後に TensorRT の `.engine` のデシリアライズに失敗する | `.engine` プランは Jetson SoC の SM アーキテクチャと TensorRT のバージョンに固有 | `./models/fire_smoke_yolo11n.engine` を削除してコンテナを再起動し、`fire_smoke_yolo11n.onnx` から再構築してください。 |
| Jetson（`reComputer J30` / J40）で `libcudla.so.1` の空ディレクトリエラー / `Is a directory` エラーが発生する | 以前、存在しない `/usr/lib/aarch64-linux-gnu/nvidia/libcudla.so.1` を指す誤設定の Docker バインドマウントにより、ホスト上にどのパッケージにも属さない空ディレクトリが自動作成された（`libcudla.so.1` は実際には `/usr/local/cuda/targets/aarch64-linux/lib/libcudla.so.1` にあり、`libcudla-12-6` によって提供される） | `ls -ld /usr/lib/aarch64-linux-gnu/nvidia/libcudla.so.1` と `dpkg -S /usr/lib/aarch64-linux-gnu/nvidia/libcudla.so.1` で確認してください。どのパッケージにも属さない空ディレクトリであれば、`sudo rmdir /usr/lib/aarch64-linux-gnu/nvidia/libcudla.so.1` で削除し、`0.1.0-ippfix`（`LD_LIBRARY_PATH` の先頭に `/usr/local/cuda/lib64` を配置）を使用していることを確認してください。 |
| ライブ RTSP ではなくデモモードで映像が表示されない | `RTSP_URL` に到達できないストリームが設定されているか、`./data/rtsp_source.json` に状態が保存されている | 同梱のデモクリップをテストするには `RTSP_URL` を空にするか、`./data/rtsp_source.json` と `docker logs` で OpenCV のストリームエラーを確認してください。 |

## データとアセットの出典

- **学習データセット**：`Stevebirth/fire-ulm-dfire`（元は `gaia-solutions-on-demand/DFireDataset`、`CC0-1.0`、サードパーティー画像に関する免責事項あり）。
- **モデルアーキテクチャ**：YOLO11n（`smoke` クラス `0`、`fire` クラス `1`）。Ultralytics YOLO の重みは、商用ライセンスを取得していない限り **AGPL-3.0** が適用されます。商用再配布の前にライセンス条件を確認してください。
- **スクリーンショット**：D-Fire の `Camera0002` 夜間監視映像に対して実際に ONNX/RKNN/TensorRT 推論を実行している SenseCraft Web モニターから取得しました。
