---
description: 1台の reCamera Pro でマルチカメラ対応の Frigate NVR セキュリティシステム全体を運用。ホスト側の AI 演算は不要で、オープンボキャブラリーによるカスタムラベル検索、カメラ間連携、ワンクリックでの証拠映像のエクスポートに対応します。
title: reCamera Pro と Frigate Link によるマルチカメラセキュリティ
keywords:
  - エッジ AI
  - reCamera
  - Frigate
  - NVR
  - Frigate Link
image: https://files.seeedstudio.com/wiki/reCamera/recamera_banner.webp
slug: /recamera_pro_frigate_link
sidebar_position: 6
last_update:
  date: 12/28/2026
  author: Rick
createdAt: 2026-12-15T00:00:00.000Z
updatedAt: '2026-12-15'
url: https://wiki.seeedstudio.com/ja/recamera_pro_frigate_link/
---

# reCamera Pro と Frigate Link によるマルチカメラセキュリティ

従来のオープンソースのセキュリティ構成では、すべてのカメラの RTSP 映像ストリームが Frigate NVR ホストに集約され、ホストが各ストリームをデコードして CPU、ディスクリート GPU、または Coral TPU で物体検出を実行します。カメラの台数が増えると、通常は次の3つの問題が生じます：

- **ホストの演算負荷とハードウェアコストが高い。** カメラが増えるほど、リアルタイム推論の処理量も増えます。一般的なミニ PC、NAS、Raspberry Pi では、複数の YOLO 検出パイプラインを同時に実行するのが難しい場合があります。
- **検出クラスが固定モデルに制限される。** Frigate の組み込みモデルは通常、`person` や `car` などの固定された COCO クラスに対応しています。ヘルメット、火災、作業服などの特定の対象を認識するには、通常、別のモデルを学習させてデプロイする必要があります。
- **カメラ間の連携と証拠収集が煩雑。** メインカメラが異常を検知した後も、廊下や倉庫などの関連カメラから同じ時間帯の映像を探し、録画を1つずつエクスポートする必要があります。

Seeed Studio reCamera Pro のオンデバイス NPU（RV1126B）と App Center v2 を活用する軽量なブリッジアプリ、**Frigate Link**（`frigate-link`）を紹介します。reCamera Pro は自身の映像ストリームに対してローカルで AI 検出を実行します。Frigate Link は検出結果を Frigate に転送し、設定済みの他の RTSP カメラで連携イベントを発生させることで、同期録画とマルチカメラのエクスポートを実現します。

主な特長：

- **ホスト側の AI 推論が不要（`detection_fps = 0.0`）。** 物体検出は reCamera Pro のエッジ NPU で実行されます。Frigate ホストでは検出を無効にし（`detect.enabled: false`）、映像の転送と録画の保持のみを処理します。
- **複数の検出ソースを購読。** Frigate Link は reCamera Pro のローカル Result Hub v2 に接続します。組み込みの RKNN 検出モデル（`yolox_s` など）に加え、Open Vocabulary Detection、Fall Detection、PPE Detection、物体検出、音響検出などの App Center アプリにも対応しています。
- **1台のカメラをトリガーに複数のカメラが連動し、証拠をワンクリックで取得。** reCamera Pro のメインチャンネルがアラートを発すると、Frigate はエッジ側で描画された検出ボックス付きのスナップショットを保存し、一般的な RTSP カメラ（Hikvision、Dahua など）で連携イベントを発生させて、同じ時間帯の録画を保持できます。イベント終了後、関連する録画はマルチカメラのエクスポートケースに自動的にまとめられます。
- **オフライン時の再試行に対応した軽量な動作。** `frigate-link` は Python 標準ライブラリで実装されており、CPU 上で検出結果を受信し、連携リクエストを送信します。LAN 内の HTTP（`:5000`）と JWT 認証付き HTTPS（`:8971`）に対応し、オフライン時の再試行キュー（RetrySpool）を内蔵しているほか、設定変更を即時に適用します。

## アーキテクチャと動作の仕組み

連携フローは3つの段階で構成されます：

1. **映像ストリームと AI の分離。** reCamera Pro と他のカメラは、RTSP ストリームを Frigate の go2rtc に送信します。Frigate ホストでは物体検出を無効にし（`detect.enabled: false`）、録画バッファーと低フレームレートのスナップショット（`fps: 2`）のみを保持します。
2. **複数フレームによるデバウンス確認。** `frigate-link` はローカルの Result Hub v2 から検出結果を購読し、設定に従ってソースとクラスをフィルタリングして、スライディングウィンドウ内の検出を確認します。例えば、信頼度が0.5以上の検出結果が3秒以内に少なくとも3フレームで確認されると、アラートが発生します。
3. **カメラ間連携と証拠のアーカイブ。**
   - アラートが発生すると、Frigate Link はメインカメラの手動イベントを作成し、`draw.boxes` を使ってスナップショットにエッジ側の検出ボックスを描画するとともに、関連する一般カメラの連携イベントを作成します。
   - 対象が消えてから無検出状態のクールダウン時間（`cooldown_sec`）が経過するか、イベントが最大継続時間（`max_event_sec`）に達すると、Frigate Link はすべてのチャンネルのイベントを終了し、ソースマーカー（`sub_label`）付きのイベント概要を書き込みます。
   - 録画セグメントがディスクに書き出されるまで待機した後（`export_post_sec`）、Frigate Link は `POST /api/exports/batch` を呼び出し、複数のカメラの録画を1つの証拠ケースにまとめます。

## 前提条件

### ハードウェア

| デバイス | 説明 |
| --- | --- |
| Seeed Studio reCamera Pro | メインのエッジ AI カメラ（NPU 内蔵の RV1126B） |
| Frigate NVR ホスト | Docker を実行できる任意の Linux ホスト / ミニ PC / NAS（ディスクリート GPU や TPU は不要） |
| 連携する一般カメラ（オプション） | カメラ間の連携録画のデモに使用する、任意の従来型 RTSP ネットワークカメラ（Hikvision、Dahua など） |

### ソフトウェア

- **reCamera Pro ファームウェア：** V1.3.x 以降（App Center v2 と Result Hub v2 に必要）。
- **Frigate NVR：** 0.18.3 以降を推奨（`POST /api/exports/batch` によるマルチカメラの証拠エクスポートと設定の即時更新に必要）。
- **App Center アプリ：** `frigate-link`。

## ステップ1：RTSP ストリーミングとエッジ検出を有効にする

### 1.1 RTSP ストリームの URL を取得してカメラを Frigate に追加する

Seeed Studio Wiki のガイド「[reCamera Pro を Frigate に接続する](https://wiki.seeedstudio.com/ja/recamera_pro_frigate/)」に従って、reCamera Pro で RTSP ストリーミングを有効にし、ストリームを Frigate にカメラとして追加します。

### 1.2 オンデバイス検出アプリを有効にする

用途に必要な検出アプリを有効にします。`frigate-link` は複数のソースを同時に購読でき、ソースごとに個別のトリガールールを設定できます。

- **組み込み AI モデル推論（`builtin`）：** `person` や `car` など、一般的な80種類の COCO クラスを検出します。モデル（`yolox_s.rknn` など）を読み込んだ状態でアプリが実行されていることを確認し、必要に応じて **Inference Configuration** で推論頻度を調整します。

  <div align="center"><img width={400} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/ai-model-inference-card.png" alt="AI Model Inference app card running with yolox_s.rknn" /></div>

  <div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/ai-inference-config.png" alt="Inference Configuration dialog: enable inference, running model and inference FPS" /></div>

- **Open Vocabulary Detection（`open-vocabulary`）：** App Center で Open Vocabulary Detection を起動し、必要に応じて `helmet`、`cup`、`person`、`fire`、`smoking` などのカスタム語彙を入力します。

  アプリがまだインストールされていない場合は、App Center で **App Store** を開き、**Open Vocabulary Detection** を探して **Install** をクリックします：

  <div align="center"><img width={400} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/ov-store-install.png" alt="Open Vocabulary Detection card in the App Store with Install button" /></div>

  要求された権限を確認し、**I reviewed and approve these permissions** にチェックを入れて、**Confirm install** をクリックします：

  <div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/ov-install-permissions.png" alt="Install store app dialog: review and approve permissions before Confirm install" /></div>

  カードに **Installed** と表示されるまで待ち、App Center からアプリを起動します：

  <div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/ov-store-installed.png" alt="App Store showing Open Vocabulary Detection installed" /></div>

  アプリカードの **Application configuration** を開き、**Detection vocabulary** に語彙を入力して（英語名をカンマで区切る）、**Save** をクリックします。実行中のアプリケーションは新しい語彙を即時に再読み込みします：

  <div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/open-vocabulary-config.png" alt="Open Vocabulary Detection configuration: detection vocabulary helmet, cup, fire saved and reloaded live" /></div>

- **AcousticsLab：** 独自の音声サンプルを収集してモデルを学習させます。アプリは認識した音ごとに対応するラベルを生成します。

App Center のストアには、ほかにもアプリがあります。連携方式によって、**イベント型**アプリ（Fall Detection など）、**対象クラス型**アプリ（YOLO 物体検出など）、**属性条件型**アプリ（顧客の顔分析など）の3種類に分類されます。
## ステップ2：Frigate Link をインストールして設定する

### 2.1 アプリをアップロードして起動する

1. reCamera Pro のウェブ UI を開き、**App Center** に移動します。
2. **Upload app** をクリックし、**Upload and install an app** ダイアログで `frigate-link-0.3.10-arm64.tar.gz` パッケージを選択します。アプリ情報と必要な権限を確認し、インストールを確定します。

   <div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/app-upload-dialog.png" alt="Upload and install an app dialog: choose a tar.gz application package" /></div>

3. アプリ一覧で **Frigate Link**（Frigate マルチカメラ連携ブリッジ）を探し、**Start** をクリックします。

   <div align="center"><img width={400} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/frigate-link-start.png" alt="Frigate Link app card in Stopped state with Start button" /></div>

   起動すると、カードに **Running** と表示されます：

   <div align="center"><img width={400} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/frigate-link-running.png" alt="Frigate Link app card running after start" /></div>

4. アプリカードの **Application configuration** をクリックして、設定ウィンドウを開きます。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/app-center-config.png" alt="Frigate Link application configuration window in App Center" /></div>

### 2.2 設定リファレンス

設定ウィンドウは3つのグループに分かれています。**Live** と表示されたパラメーターは保存するとすぐに自動適用され、**Restart** と表示されたパラメーターはアプリの再起動が必要です。

**(1) Frigate VMS 接続**

| パラメーター | 説明 | 推奨値 / 例 | 適用 |
| --- | --- | --- | --- |
| Frigate サーバー URL（`frigate_url`） | Frigate サービスのルートアドレス（HTTP `:5000` または HTTPS `:8971`） | `http://<FRIGATE_HOST>:5000` または `https://<FRIGATE_HOST>:8971` | 即時 |
| Frigate ユーザー名 / パスワード | 認証付き HTTPS `:8971` に接続する場合のみ必要。LAN の `:5000` では空欄のままにする | `admin` / `<password>` | 即時 |
| HTTPS TLS 証明書の検証（`verify_tls`） | TLS 証明書を検証する。`:8971` で自己署名証明書を使用する場合はオフのままにする | `false` | 即時 |
| HTTP リクエストのタイムアウト（秒） | API リクエストのタイムアウト | `5.0` | 即時 |
| オフライン再試行スプールの上限（MiB） | Frigate がオフラインまたは再起動中に使用する再試行キューのローカルディスク最大容量 | `32` | 再起動 |

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/frigate-vms-connection.png" alt="Frigate Link configuration: Frigate VMS Connection group" /></div>

**(2) カメラ連携と証拠記録のエクスポート**

| パラメーター | 説明 | 推奨値 / 例 | 適用 |
| --- | --- | --- | --- |
| Frigate のプライマリカメラ名（`self_camera_name`） | Frigate の `config.yml` におけるこの reCamera Pro のチャンネル名 | `entrance_recam` | 即時 |
| 連携カメラ名（`linked_cameras`） | 録画と証拠記録のエクスポートのために連携する他の Frigate チャンネル名（カンマ区切り、空欄可） | `corridor_ipc` | 即時 |
| イベント前の録画時間（秒）（`pre_capture_sec`） | イベント開始前の録画を何秒分含めるか | `5` | 即時 |
| 複数カメラの証拠記録ケースを自動エクスポート（`auto_export_case`） | イベント終了後、複数カメラの証拠記録ケースを自動的にまとめる | `true` | 即時 |
| イベント後のエクスポート待機時間（秒）（`export_post_sec`） | エクスポートを開始する前に、録画セグメントがディスクに書き込まれるのを待つイベント終了後のバッファー時間 | `6.0` | 即時 |

**(3) Result Hub とトリガールール**

| パラメーター | 説明 | 推奨値 / 例 | 適用 |
| --- | --- | --- | --- |
| Result Hub v2 WebSocket URL | ローカルの Result Hub v2 購読アドレス（デフォルトのままにする） | `ws://127.0.0.1:8125` | 再起動 |
| ソースフィルター（実行中のアプリ）（`source_filter`） | 標準の複数選択チェックボックス：現在実行中の AI アプリ（AI Model Inference、Open Vocabulary Detection など）を自動的に一覧表示します。購読するソースにチェックを入れます。何も選択しない場合は、デフォルトですべてのソースを受信します | AI Model Inference と Open Vocabulary Detection にチェック | 即時 |
| 対象ラベル（`target_labels`） | 上流のクラスと連動するセレクター：チェックしたアプリごとに行を自動表示し、上流モデルが現在サポートするクラスを取得して二段階目の選択を行います（オープンボキャブラリーの場合は `helmet`、`cup`、`person` など、組み込みモデルの場合は COCO の 80 クラス）。`All (*)` にチェックを入れると、そのアプリのすべてのクラスを受け入れます | 例：AI Model Inference では `person`、Open Vocabulary Detection では `helmet`、`cup` | 即時 |
| 最小信頼度スコア（`min_score`） | アラートを発生させるための最小信頼度しきい値 | `0.45` ～ `0.55` | 即時 |
| 確認ヒット数 / スライディングウィンドウ（秒） | デバウンス確認：アラートが正式に発生するには、スライディングウィンドウ内で指定されたフレーム数がヒットする必要があります | 3 フレーム / `3.0` 秒 | 即時 |
| イベント終了前の無検出待機時間（秒） | イベントが自動的に終了するまで、対象が検出されない状態を維持する時間 | `8.0` ～ `10.0` 秒 | 即時 |
| 単一インシデントの最大継続時間（秒） | 静止した対象が長時間とどまる場合の単一イベントの上限時間（イベントが終了しないことを防止） | `60` ～ `90` 秒 | 即時 |

右下の **Save** をクリックして設定を保存します。

### 2.3 連携ルールの例

**対象クラス型アプリ。** 1 つ以上の対象クラスにチェックを入れます。検出結果が選択したクラスに一致すると、ルールに従ってアラートとスナップショットが生成されます。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/rule-target-class.png" alt="Target-class linkage rule: selecting object classes such as person or helmet" /></div>

**イベント型アプリ。** Motion Detection と Fall Detection を例にすると、イベントはアプリ自体が判定します。Frigate Link が選択されたエッジイベントを受信すると、そのイベントを直接トリガーします。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/rule-event.png" alt="Event-type linkage rule: motion and fall edge events" /></div>

**属性条件型アプリ。** 顧客の顔分析を例にすると、年齢層や性別などの属性を組み合わせ、Frigate に送信するイベントラベルを入力できます。1 つの結果が選択したすべての条件を満たすと、アラートとスナップショットが生成されます。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/rule-attribute.png" alt="Attribute-condition linkage rule: combining age and gender attributes with a custom Frigate event label" /></div>

その後、Frigate でカスタムイベントラベルを使って、対応するイベントとスナップショットを検索できます。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/frigate-label-search.png" alt="Searching Frigate events by a custom label" /></div>

## ステップ 3：ラベルによる確認と検索

設定後、人またはカスタム対象（ヘルメットやカップなど）を reCamera Pro のレンズの前に数秒間とどまらせ、Frigate のウェブ UI を開いて連携結果を確認します。

### 3.1 Review：カスタムラベルでアラート録画を絞り込む

Frigate の左側のナビゲーションで **Review** ページを開きます。タイムラインにはアラートが赤色で表示され、プライマリチャンネル `entrance_recam` と連携チャンネル `corridor_ipc` の両方で同じ時間帯のアラートを確認できます。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/review-timeline.png" alt="Frigate Review timeline with red alert markers on primary and linked channels" /></div>

右上の **Filter** をクリックしてラベルフィルターを開きます。

- reCamera Pro で設定したオープンボキャブラリーラベル（`helmet`、`cup`、`fire` など）が初めて正常にトリガーされると、Frigate Link がバックグラウンドでそのラベルを動的に登録し、フィルター一覧に自動的に表示します。
- `helmet` または別のカスタムラベルを選択すると、そのラベルのアラート録画を絞り込めます。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/review-filter.png" alt="Frigate Review label filter with custom open-vocabulary labels" /></div>

### 3.2 Explore：スナップショットと対応する録画を閲覧する

Frigate の左側のナビゲーションで **Explore** ページを開き、ラベル付きスナップショットと対応する録画クリップを確認します。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/explore.png" alt="Frigate Explore page with labeled snapshots" /></div>

ページ上部で **Label**（`helmet`、`person` など）または **Sub Label** を使ってイベントを絞り込みます。

- プライマリチャンネルのイベントには `Helmet (open-vocabulary: Helmet)` のようなラベルが表示され、スナップショットには reCamera Pro が出力した検出ボックスが重ねて表示されます。
- 連携カメラのイベントには `Helmet (open-vocabulary: helmet (linked:entrance_recam))` のようなラベルが表示されます。イベントを開くと、同じ時間帯の録画とスナップショットを確認できます。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/explore-linked-events.png" alt="Explore page showing linked-camera events with sub labels" /></div>

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/linked-event-recording.png" alt="Linked camera event with recording and snapshot from the same period" /></div>

イベントの詳細を展開すると、ソースアプリ、最大信頼度、継続時間、ヒットしたフレーム数、連携チャンネルなどを確認できます。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/event-details.png" alt="Event details: source app, peak confidence, duration, hit frames and linked channels" /></div>

イベントの詳細で **View in History** を選択すると、アラートが発生した録画位置に移動し、その前後の映像を確認できます。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/view-in-history.png" alt="View in History jumps to the alert position in the recording" /></div>

**History** ページでタイムラインをドラッグすると、録画の前後の状況をより詳しく確認できます。この例では、アラートと検出イベントの録画は 30 日間、連続録画は 3 日間保持されます。Frigate は期限切れの録画を自動的に削除します。保持期間は Frigate で設定できます。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/history-timeline.png" alt="Frigate History timeline with alert and continuous recording retention" /></div>

### 3.3 Export：複数カメラの証拠録画をダウンロードする

イベントが終了し、書き込み待機時間（デフォルトでは 6 秒）が経過したら、Frigate の左側のナビゲーションで **Export** ページを開きます。

エクスポートされる各録画の長さは、イベントの継続時間、イベント前の録画時間、イベント後のエクスポート待機時間を合わせて決まります。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/export.png" alt="Frigate Export page listing multi-camera forensic cases" /></div>

自動生成されたケースには、reCamera Pro のプライマリ映像とすべての連携カメラから、同じ時間帯の MP4 録画がまとめられます。例：`Edge helmet @ entrance_recam (20261203-120000Z)`。

ケースのダウンロードボタンをクリックすると、この複数カメラの証拠録画セットをエクスポートできます。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/case-download.png" alt="Downloading a multi-camera forensic Case" /></div>

### 3.4 システムメトリクス：ホストの計算リソース使用状況を確認する

Frigate の **System Metrics** ページを開き、ホストの負荷を確認します。

- ホストの **Detection FPS は 0.0** であり、物体検出がすべてエッジデバイス上で実行されていることを確認できます。
- この例の複数チャンネルの 4K / 1080p 録画シナリオでは、低消費電力ホストの CPU とメモリの使用率は低いままです。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/system-metrics.png" alt="Frigate System Metrics showing Detection FPS 0.0 and low host CPU and memory usage" /></div>

## よくある質問

### Q1：Frigate にスナップショットはありますが、Review のアラートやエクスポート可能な録画がありません。なぜですか？

まず、Frigate でカメラの録画が有効になっていることを確認してください（`record.enabled: true`）。Frigate 0.18 以降では、ReviewSegmentMaintainer がアラートと動画クリップを生成するには、チャンネルの録画が有効になっている必要があります。イベント録画のみを保持する場合は、`record.enabled: true` を維持し、`record.continuous.days` と `record.motion.days` を `0` に設定して、イベント前の 5 秒間の録画設定を維持してください。

### Q2: 新しいオープンボキャブラリーの単語（フォークリフト、喫煙など）を追加した後、Frigate の設定を手動で編集する必要がありますか？

いいえ。

- 新しい単語が初めてトリガーされた後、Explore ページまたは `/api/events?label=<custom-word>` から対応するイベントを検索できます。
- 新しいラベルを Review フィルターに表示するには、Frigate Link の接続に設定権限が必要です。例えば、LAN の `:5000` ポートまたは `:8971` の `admin` アカウントを使用します。`frigate-link` v0.3.10 は新しいラベルをバックグラウンドで登録し、キャッシュします。権限が制限されたアカウントでも、アラートの報告と Explore での検索は引き続き利用できます。

### Q3: Frigate は HTTPS の :8971 で自己署名証明書を使用しています。どのように接続すればよいですか？

`frigate-link` の **Frigate VMS Connection** グループで、次のように設定します。

1. Frigate サーバーの URL を `https://<FRIGATE_HOST>:8971` に設定します。
2. Frigate のユーザー名とパスワードを入力します。クライアントは `/api/login` を呼び出して JWT を取得し、トークンの有効期限が切れた場合や 401 応答を受信した場合に自動的に更新します。
3. Frigate がデフォルトの自己署名証明書を使用している場合は、**Verify HTTPS TLS certificate** をオフにします。

### Q4: Frigate が再起動した場合やネットワークが一時的に切断された場合、アラートとエクスポートジョブはどうなりますか？

503 応答や接続タイムアウトなどの一時的な障害が発生すると、`frigate-link` はオフライン再試行キュー（RetrySpool）を介して、保留中のイベントやエクスポート要求をローカルのアプリデータディレクトリに書き込みます。Frigate が復旧すると、アプリはそれらの要求を再送信します。

### Q5: Frigate Link は reCamera Pro の NPU を占有したり、推論のフレームレートに影響したりしますか？

`frigate-link` はマニフェストで `needs_model: false` と `needs_frames: false` を宣言しています。CPU 上で検出結果と連携要求を処理する軽量な WebSocket/HTTP ブリッジであり、エッジ AI 推論のフレームレートへの影響はごくわずかです。

### Q6: 転倒検出ではなぜ「fall」しか選択できないのですか？転倒の確認には複数フレームが必要ですか？

転倒検出アプリは `person` の結果を使用して身体の位置を特定し、姿勢を分析した後、転倒が確認されると `fall` エッジイベントを発行します。Frigate Link では「Events & other results」に `fall` オプションがあり、一致するエッジイベントを受信すると直接トリガーされます。動体検出の `motion` イベントも同じ流れで処理されます。

### Q7: 顧客の顔分析では、すべての属性を入力する必要がありますか？

必要な条件だけを追加してください。例えば、「年齢範囲が 20～29 歳に等しい」という単一の条件だけでも保存できます。1 つのルール内では、選択したすべての条件を同じ検出結果が満たす必要があります。2 つの条件のいずれかでトリガーしたい場合は、別々のルールを 2 つ作成し、同じ Frigate イベントラベルを設定してください。

### Q8: 自動的にエクスポートされる複数カメラの録画はどのくらいの長さですか？

エクスポート範囲は、アラート開始前の事前録画時間から、アラート終了後のフラッシュバッファーまでです。デフォルトは事前録画が 5 秒、終了後が 6 秒です。イベントがトリガーから終了まで 20 秒続いた場合、すべてのカメラに対して同じ約 31 秒間の範囲が要求されます。実際の長さは、各カメラに保存されている録画セグメントによって異なります。

### Q9: 常時録画、Review イベントの録画、エクスポートファイルの保持ルールは何ですか？

常時録画と Review イベントの録画は、それぞれ Frigate の録画保持設定に従って削除されます。イベントの録画には、アラートまたは検出の期間に加え、設定された事前・事後録画時間が含まれます。エクスポートされたファイルは、Export ページで削除するまで保持されます。

### Q10: 録画の保持日数を短くした後も、古い録画を視聴できるのはなぜですか？

まず、録画が Review イベントと重なっていないか確認してください。そのようなクリップは、イベントの保持期間によって引き続き保護されます。このテストで使用した Frigate 0.18.3-a19e23a では、保持日数を変更した後、バックグラウンドのクリーンアップタスクに新しい設定を反映させるために Frigate を再起動する必要もあります。その後、有効期限が切れた常時録画は、以降のクリーンアップサイクルで削除されます。

### ログをエクスポートしてサポートに問い合わせる

解決できない問題が発生した場合は、reCamera Pro から `frigate-link` のログとアプリデータを収集し、Seeed のテクニカルサポートに送信してください。

<!-- TODO: confirm frigate-link log path -->

```bash
# 1) Pack the frigate-link app data directory and logs on the device
#    (adjust the path if your firmware stores app data elsewhere)
ssh recamera@<device-ip> \
  "tar -czf /tmp/frigate-link-logs.tar.gz -C /userdata/frigate-link logs data"

# 2) Pull the archive back to your computer
scp recamera@<device-ip>:/tmp/frigate-link-logs.tar.gz .
```

アーカイブを次の情報とともにメールで送信してください。

- 問題の説明：実行した操作、発生した事象、期待していた結果
- ハードウェアモデルとファームウェアのバージョン（reCamera Pro のファームウェア、Frigate のバージョン、`frigate-link` のバージョン）

すべての情報を **techsupport@seeed.io** に送信してください。

## リソース

- [Frigate NVR 公式ドキュメント](https://docs.frigate.video/)
- [Seeed Studio Wiki — reCamera 公式ドキュメント](https://wiki.seeedstudio.com/ja/)
- [reCamera Pro を Frigate に接続する](https://wiki.seeedstudio.com/ja/recamera_pro_frigate/)

使用中に問題が発生した場合や、新しい複数カメラ連携の活用例を共有したい場合は、Seeed Studio のコミュニティフォーラムまたは Discord 開発者コミュニティでの議論にぜひご参加ください。

## テクニカルサポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。ご希望やニーズに合わせて、複数の連絡窓口をご用意しています。

<div class="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" class="button_forum"></a>
  <a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
