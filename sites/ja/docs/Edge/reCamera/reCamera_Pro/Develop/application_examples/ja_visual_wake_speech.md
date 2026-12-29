---
description: reCamera Pro に、視線をトリガーとするオンデバイスのバイリンガルストリーミング音声認識システムを導入し、ターミナル、ウェブ、RTSP で状態を確認する方法を学びます。
title: 視覚ウェイクとオフライン音声認識
keywords:
  - reCamera Pro
  - RV1126B
  - RKNN
  - 視覚ウェイク
  - 音声認識
  - Zipformer
  - エッジ AI
image: https://files.seeedstudio.com/wiki/reCamera-Pro/Application/recamera_pro_visual_wake_stt/gpt_images.png
slug: /recamera_pro_visual_wake_stt
sku: 10003420
sidebar_position: 2
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/ja/recamera_pro_visual_wake_stt/
createdAt: '2026-08-24'
updatedAt: '2026-12-03'
---

# reCamera Pro で視覚ウェイクとオフライン音声認識システムを構築する

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/recamera_pro_visual_wake_stt/gpt_images.png" /></div>

## はじめに

このプロジェクトは、reCamera Pro（RV1126B）向けに、すべてデバイス上で動作する自然な対話フローを実装します。カメラが顔を検出し、頭部の姿勢を推定します。人がカメラを継続して見つめた場合にのみ、アプリケーションはマイクを有効にしてストリーミング音声認識を開始します。その後、繰り返しトリガーされるのを防ぐため、短いクールダウン期間に入ります。

音声アシスタント、展示用キオスク、プライバシーを重視したエッジ音声入力端末に適しています。画像処理、姿勢評価、音声特徴量の抽出、Zipformer の推論はローカルで実行されます。ウェブダッシュボードには、クラウドサービス、Node.js プロセス、CDN、外部フォントは必要ありません。

ソースコードと今後のリリースは、[recamera_pro_face_stt GitHub リポジトリ](https://github.com/yyling0101-a11y/recamera_pro_face_stt)で公開されます。このディレクトリがプッシュされると、リポジトリにプロジェクト全体が格納されます。

## 機能とパイプライン

```text
GStreamer camera
  -> SCRFD face detection (RKNN)
  -> IoU tracking + PFLD 98-point landmarks (RKNN)
  -> OpenCV solvePnP head-pose estimation
  -> EMA smoothing, hysteresis, and continuous-look timer
  -> visual-wake event
  -> bilingual streaming Zipformer STT (RKNN)
```

デフォルトの状態は `IDLE`、`FACE_DETECTED`、`ATTENTION_PENDING`、`LISTENING`、`COOLDOWN` です。ヨー角の絶対値が 18° 以下、ピッチ角の絶対値が 13° 以下の場合に、カメラを見ていると判定されます。その姿勢を 700 ミリ秒間維持すると、`LISTENING` がトリガーされます。音声の取得はリスニング状態でのみ開始されるため、アプリケーションが常時録音することはありません。

## ハードウェア要件

- reCamera Pro（RV1126B、aarch64）1 台
- USB 仮想イーサネットまたは LAN を介してデバイスに接続できるコンピューター
- 動作する reCamera Pro SDK
- ファームウェアの GStreamer 要素：`appsrc`、`videoconvert`、`jpegenc`、`rtpjpegpay`
- ファームウェアが提供する `ai_asr` PCM オーディオデバイス

:::note
デフォルトの音声入力は `ai_asr` です。16 kHz、S16_LE、4 チャンネルで、チャンネル 0 が選択されます。これにより、`hw:0,0` を使用するベンダープロセスとの競合を回避します。
:::

## プロジェクトの取得

プロジェクトの公開後、開発ホスト上でクローンします：

```bash
git clone https://github.com/yyling0101-a11y/recamera_pro_face_stt.git
cd recamera_pro_face_stt
```

リポジトリには、画像認識モデル、Zipformer モデル、ウェブダッシュボード、クロスビルドスクリプトが含まれています。異なるバージョンの RKNN Runtime をむやみに混在させないでください。このプロジェクトは **RKNN 2.3.2** を使用し、`rv1126b` を対象としています。

## ビルドとデプロイ

### 1. reCamera Pro SDK を設定する

ビルドスクリプトは、デフォルトで `/home/yylin/recamera_pro/recamera-pro-sdk` にある SDK を探します。別の場所にある場合は、次の変数を設定してください：

```bash
export RECAMERA_PRO_SDK=/absolute/path/to/recamera-pro-sdk
```

`scripts/build_recamera.sh` は `librknnrt.so` も検証します。SDK またはランタイムが別の場所にある場合は、チェックサム検証の手順を維持したまま、スクリプト内の `qualified_rknnrt` を検証済みの RKNN 2.3.2 ランタイムに更新してください。

### 2. クロスコンパイルする

プロジェクトのルートから次を実行します：

```bash
bash scripts/build_recamera.sh
```

スクリプトは SDK を検証し、ビルド環境を読み込んで、`build-recamera/deploy/` を作成します：

```text
deploy/
├── visual_wake_app
├── models/
│   ├── scrfd_500m_640_fp16.rknn
│   ├── pfld_98_112_fp16.rknn
│   └── stt/                         # encoder, decoder, joiner, and vocabulary
└── web/dashboard.html
```

### 3. デプロイ用バンドルをデバイスにコピーする

デプロイ用ディレクトリの**内容**を、reCamera Pro 上の 1 つのディレクトリにコピーします。デバイスのアドレスが `192.168.42.1` の場合：

```bash
scp -r build-recamera/deploy/* root@192.168.42.1:/userdata/visual-wake/
ssh root@192.168.42.1
cd /userdata/visual-wake
chmod +x visual_wake_app
```

:::tip
`models/` と `web/` ディレクトリは、示されている相対パスのままにしてください。アプリケーションは、これらのデフォルトの相対パスを使用してアセットを読み込みます。
:::

## アプリケーションの実行

デプロイ先のディレクトリからアプリケーションを実行します：

```bash
./visual_wake_app
```

通常の動作中は、対応が必要なイベントがターミナルに表示されます：

```text
VISUAL_WAKE track=1
STT_RESULT 打开灯
```

### 起動オプション

次のコマンドを使用すると、デバイス上の実行ファイルがサポートするすべてのオプションを確認できます：

```bash
./visual_wake_app --help
```

オプションは組み合わせて使用できます。例えば、次のコマンドは画像処理パイプラインのみを検証し、ネットワークサービスを無効にします：

```bash
./visual_wake_app --no-stt --no-rtsp --no-web --debug
```

#### カメラと視覚ウェイク

| オプション | デフォルト | 説明 |
| --- | --- | --- |
| `--detector FILE` | `models/scrfd_500m_640_fp16.rknn` | SCRFD 顔検出 RKNN モデルへのパス。 |
| `--landmark FILE` | `models/pfld_98_112_fp16.rknn` | PFLD の 98 ランドマーク RKNN モデルへのパス。 |
| `--camera DEVICE` | `/dev/video13` | GStreamer が読み取るカメラデバイス。 |
| `--width N` | `1920` | 要求するカメラキャプチャの幅。 |
| `--height N` | `1080` | 要求するカメラキャプチャの高さ。 |
| `--fps N` | `30` | 要求するカメラのフレームレート。処理レートは推論時間に依存します。 |
| `--attention-dropout-ms N` | `250` | 注視開始後に姿勢が一時的に無効になった場合の猶予期間（ミリ秒）。`0` に設定すると無効になります。 |
| `--no-stt` | STT 有効 | 音声認識を開始せず、視覚ウェイクの状態機械のみをテストします。 |

#### 音声認識と発話終了判定

| オプション | デフォルト | 説明 |
| --- | --- | --- |
| `--stt-encoder FILE` | `models/stt/encoder-epoch-99-avg-1-rv1126b.rknn` | Zipformer エンコーダーモデルのパス。 |
| `--stt-decoder FILE` | `models/stt/decoder-epoch-99-avg-1-rv1126b.rknn` | Zipformer デコーダーモデルのパス。 |
| `--stt-joiner FILE` | `models/stt/joiner-epoch-99-avg-1-rv1126b.rknn` | Zipformer ジョイナーモデルのパス。 |
| `--stt-vocab FILE` | `models/stt/vocab.txt` | 語彙ファイルのパス。選択したモデルセットと一致する必要があります。 |
| `--audio-device NAME` | `ai_asr` | ALSA/`arecord` のオーディオデバイス名。 |
| `--audio-channels N` | `4` | 入力 PCM のチャンネル総数。 |
| `--audio-channel N` | `0` | 使用するチャンネル。`-1` に設定すると、すべてのチャンネルの平均を取ります。 |
| `--stt-chunk-ms N` | `160` | STT に渡す各音声チャンクの長さ（ミリ秒）。 |
| `--speech-rms-threshold F` | `0.006` | 発話開始を検出する RMS しきい値。騒音の大きい部屋では値を上げてください。 |
| `--stt-min-speech-ms N` | `160` | 認識セッションで受け付ける最短発話時間（ミリ秒）。 |
| `--stt-end-silence-ms N` | `2500` | 発話開始後、認識を終了するまでの無音時間（ミリ秒）。 |
| `--stt-start-timeout-ms N` | `4000` | 視覚ウェイク後に発話が始まらない場合のタイムアウト時間（ミリ秒）。 |
| `--stt-max-ms N` | `30000` | 1 回のリスニング／認識セッションの最大時間（ミリ秒）。 |

#### RTSP、ウェブ、ターミナル表示

| オプション | デフォルト | 説明 |
| --- | --- | --- |
| `--no-rtsp` | RTSP 有効 | 顔の枠、ランドマーク、姿勢を注釈表示する RTSP ストリームを無効にします。 |
| `--rtsp-port PORT` | `8554` | RTSP サーバーのポート。 |
| `--rtsp-mount PATH` | `/visual-wake` | RTSP のマウントパス。例えば、`/demo` を指定すると `rtsp://DEVICE_IP:8554/demo` になります。 |
| `--rtsp-width N` | `960` | RTSP 出力の幅。 |
| `--rtsp-height N` | `540` | RTSP 出力の高さ。 |
| `--rtsp-fps N` | `15` | 宣言する RTSP 出力のフレームレート。実際のレートは推論スループットに依存します。 |
| `--no-web` | ウェブサービス有効 | HTTP および WebSocket ダッシュボードを無効にします。 |
| `--web-port PORT` | `8080` | ウェブダッシュボードとヘルスチェック用エンドポイントのポート。 |
| `--web-page PATH` | `web/dashboard.html` | カスタムダッシュボードページへのパス。 |
| `--dashboard` | オフ | ローカルの対話型ターミナルにダッシュボードを表示します。`--debug` とは併用できません。 |
| `--debug` | オフ | 起動、フレームごとの姿勢、音声レベル、RTSP、テンソル仕様、STT パフォーマンスのログを出力します。`--dashboard` とは併用できません。 |

## システムを監視する 2 つの方法

### ターミナルダッシュボード

対話型ターミナルで `--dashboard` を使用します：

```bash
./visual_wake_app --dashboard
```

ターミナルは少なくとも 80×18 文字の大きさが必要です。左側のペインには STT の状態、途中のテキスト、最終結果が表示され、右側のペインには顔の数、カメラを向いているかどうか、姿勢角度、RTSP クライアントの状態、画像処理の遅延が表示されます。`Ctrl-C` を押すと通常のターミナルに戻ります。`--dashboard` は `--debug` と併用できません。

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/recamera_pro_visual_wake_stt/dashboard.png" /></div>

### ウェブダッシュボード

デフォルトでは、アプリケーションはすべてのネットワークインターフェースで HTTP/WebSocket サービスを開始します。コンピューターまたはスマートフォンから次のアドレスを開きます：

```text
http://DEVICE_IP:8080/
```

例えば、USB 仮想ネットワーク接続の場合：

```text
http://192.168.42.1:8080/
```

ページは `ws://DEVICE_IP:8080/ws` に自動的に接続し、接続が中断された場合は再接続します。認識途中と最終の文字起こし、視覚状態、顔の数、ヨー／ピッチ／ロール、RTSP の状態、遅延グラフが表示されます。ヘルスチェック用エンドポイントは `http://DEVICE_IP:8080/health` です。別のポートを使用するには `--web-port 8081` を、カスタムページを使用するには `--web-page PATH` を指定します。

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/recamera_pro_visual_wake_stt/web.png" /></div>

## 注釈付き映像ストリームの表示

アプリケーションはデフォルトで RTSP サーバーを起動します：

```text
rtsp://DEVICE_IP:8554/visual-wake
```

ホストコンピューターで次を使用します：

```bash
ffplay -rtsp_transport tcp rtsp://192.168.42.1:8554/visual-wake
```

オーバーレイには、顔の枠、98 個すべてのランドマーク、生のヨー／ピッチ、`facing=YES/NO`、現在の状態が表示されます。緑は姿勢が判定開始のしきい値内にあること、オレンジは姿勢が有効だがしきい値の範囲外にあること、赤は姿勢が無効であることを示します。

## 調整

カメラの設置位置、レンズの特性、室内の騒音は使用感に影響します。次の順序で調整してください：

1. `--debug` を使用してカメラに向かっているときのヨー／ピッチを確認し、判定開始のしきい値を調整します。
2. 一時的な遮蔽に対応するために `--attention-dropout-ms` を調整します。猶予期間を無効にするには `0` を使用します。
3. 使用環境で音声の RMS を確認し、`--speech-rms-threshold` を調整します。
4. `--stt-end-silence-ms`、`--stt-start-timeout-ms`、`--stt-max-ms` を使用して、応答性と長いコマンドへの対応のバランスを調整します。

コントローラーはEMA平滑化と開始・終了時のヒステリシスを使用します。無効な姿勢が1回検出されてもリスニングは開始されず、動作中の注視タイマーも直ちにはクリアされません。一方、顔の追跡が失われると状態は直ちにリセットされます。

## トラブルシューティング

| 問題 | 考えられる原因 | 解決方法 |
| --- | --- | --- |
| ビルド時にOpenCVまたはRKNNが見つからない | SDK環境がないか、ランタイムに互換性がない | `RECAMERA_PRO_SDK`を確認し、SDKの`env.sh`を読み込んで、RKNN 2.3.2を使用してください。 |
| モデルファイルが見つからない | デプロイ時にディレクトリ構成が維持されていない | 実行ディレクトリに`models/`と`web/dashboard.html`が存在することを確認してください。 |
| 視覚による起動が実行されない | カメラが正しくない、しきい値が厳しい、または顔が小さい | `--debug`とRTSPオーバーレイを使用して、`/dev/video13`、ランドマーク、ヨー角とピッチ角を確認してください。 |
| STTで音声エラーが報告される | `ai_asr`が利用できないか、形式が異なる | デバイス上で`arecord -D ai_asr -f S16_LE -r 16000 -c 4 -d 5 /tmp/test.wav`を実行してテストしてください。 |
| ウェブページにアクセスできない | ポートに接続できないか、ウェブ配信が無効になっている | `--no-web`を使用せず、`http://DEVICE_IP:8080/health`への接続をテストしてください。 |
| RTSPを再生できない | ネットワーク、ポート、またはGStreamerプラグインの問題 | TCP再生を使用し、ファームウェアに必要なGStreamer要素があることを確認してください。 |

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなレベルのサポートを提供しています。お客様のご希望やニーズに合わせて、複数の連絡手段をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
