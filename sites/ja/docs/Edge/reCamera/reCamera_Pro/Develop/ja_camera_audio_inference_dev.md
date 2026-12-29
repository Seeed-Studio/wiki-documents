---
description: 独自の reCamera Pro アプリケーションで、カメラキャプチャ、音声の録音と再生、RKNN 推論、RTSP ストリーミングのパイプラインを開発します。
title: カメラ、音声、推論の開発
keywords:
  - reCamera
  - reCamera Pro
  - RV1126B
  - GStreamer
  - RKNN
  - ALSA
  - RTSP
  - エッジ AI
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_media_dev
sku: 10003420
sidebar_position: 4
sidebar_label: 'カメラ、音声、推論の活用'
last_update:
  date: '2026-12-28'
  author: yylin
url: https://wiki.seeedstudio.com/ja/recamera_pro_media_dev/
createdAt: '2026-09-21'
updatedAt: '2026-12-22'
---

# カメラ、音声、推論の開発

このページでは、ネイティブ reCamera Pro アプリケーションの構成要素である、GStreamer によるカメラキャプチャ、ALSA による音声の録音と再生、RKNN 推論、RTSP 動画出力について説明します。ここに記載された情報はすべて、デバイス上で動作するプロジェクトに基づいています。例の大半は、[視覚による起動とオフライン音声認識](/ja/recamera_pro_visual_wake_stt/)アプリケーションから引用しています。

環境のセットアップとデプロイについては、[SDK と最小限のアプリケーション](/ja/recamera_pro_sdk_setup/)を参照してください。

## 参考パイプライン

完全なオンデバイス AI アプリケーションでは、以下の段階を連結します。これは Visual Wake プロジェクトの実際のパイプラインです：

```text
GStreamer camera
  -> SCRFD face detection (RKNN)
  -> IoU tracking + PFLD 98-point landmarks (RKNN)
  -> OpenCV solvePnP head-pose estimation
  -> EMA smoothing, hysteresis, and continuous-look timer
  -> visual-wake event
  -> bilingual streaming Zipformer STT (RKNN)
```

独自のアプリケーションにおける重要なポイントは、カメラフレームが GStreamer を通過し、各フレームまたはその縮小コピーが一つ以上の RKNN モデルに入力され、アプリケーションのロジックがモデルの出力を利用することです。音声の録音はアプリケーションのロジックが要求した場合にのみ開始され、アプリは継続的に録音しません。

## カメラキャプチャ

- カメラデバイス：`/dev/video13`、GStreamer（`v4l2src`）で読み取り
- デフォルトのキャプチャ形式：`1920x1080`、最大 30 fps。実際の処理速度は推論時間によって異なります
- 動作するプロジェクトで使用されるファームウェアの GStreamer 要素：`appsrc`、`videoconvert`、`jpegenc`、`rtpjpegpay`

アプリケーションで GStreamer パイプラインを通じてフレームをキャプチャし、モデルが必要とする前処理を正確に実行してください。

:::warning
NV12 形式のカメラデータを RGB または BGR モデルに直接入力しないでください。パイプラインまたはアプリケーションで、モデルが必要とする NV12 から RGB/BGR への変換と正規化を実行する必要があります。色の順序や正規化が一致しないと、色や推論結果が正しくなりません。
:::

## 音声の録音と再生

### マイク入力

ファームウェアは、アプリケーション専用の PCM オーディオデバイスを提供します：

- デバイス名：`ai_asr` — 16 kHz、S16_LE、4 チャンネル。通常はチャンネル 0 を選択します
- `ai_asr` を使用すると、`hw:0,0` を占有するベンダーのプロセスとの競合を回避できます

音声入力経路を確認するため、デバイス上で直接テスト用の音声を録音します：

```bash
arecord -D ai_asr -f S16_LE -r 16000 -c 4 -d 5 /tmp/test.wav
```

### スピーカー出力

オンボードスピーカーは、標準の Linux ALSA インターフェースを通じて駆動されます。次のコマンドで WAV ファイルを再生します：

```bash
aplay test.wav
```

`aplay` は ALSA の PCM プレーヤーです。PCM/WAV データのみを再生でき、MP3 をデコードすることはできません。必要に応じて先に変換してください：

```bash
ffmpeg -i test.mp3 test.wav
```

音量調整とデバイスの一覧表示（`aplay -l`、`amixer`）については、[音声の再生と音量調整](/ja/recamera_pro_speaker_usage/)を参照してください。

{/* TODO(verify): document how the vendor audio service coexists with user applications — which processes hold hw:0,0, how to release audio/camera resources safely, and how to restore vendor services after stopping them */}

## RKNN 推論

- ネイティブ C/C++ アプリケーションには **RKNN Runtime C API** を使用します。このワークフローでは `rknn-toolkit-lite2` は使用しません
- ツールキットとランタイムのバージョン：**RKNN-Toolkit2 2.3.2 / RKNN Runtime 2.3.2**、ターゲットは `rv1126b`
- ボードと互換性のある RKNN Runtime にリンクし、デバイスにインストール済みのランタイムを使用してください。アプリケーションでランタイムを置き換えないでください
- モデルの変換が成功しても、正しい推論が保証されるわけではありません。RKNN の数値出力を変換元の ONNX モデルと比較し、前処理を明示的に行ってください

ONNX からのモデル変換（キャリブレーション画像を使用した FP16 および INT8 量子化を含む）については、[スキルの使用（Python SDK）](/ja/recamera_pro_python_sdk_skill/)と、この Wiki のモデルデプロイに関するセクションを参照してください。

## RTSP 動画出力

アプリケーションは、遠隔監視用に注釈付きの動画ストリームを RTSP で配信できます。Visual Wake プロジェクトでは、次のデフォルト設定で RTSP サーバーを実行します：

| 項目 | デフォルト |
| --- | --- |
| ポート | `8554` |
| マウントパス | `/visual-wake` |
| 出力解像度 | `960x540` |
| 宣言されたフレームレート | 15 fps（実際のレートは推論スループットによって異なります） |

ホストコンピューターから TCP トランスポートを使用してストリームを再生します：

```bash
ffplay -rtsp_transport tcp rtsp://192.168.42.1:8554/visual-wake
```

標準ファームウェアも、WebUI で設定されたパイプライン用に独自の RTSP ストリームを提供します。独自アプリの構築セクションにある RTSP のドキュメントを参照してください。

{/* TODO(verify): document whether a user application's RTSP server can run at the same time as the stock firmware's RTSP service, and which ports each uses by default */}

## 監視とデバッグの補助機能

動作するアプリケーションは、複数のチャネルを通じて状態を公開します。プロジェクトに適したものを採用してください：

- **ターミナルイベント** — 対応に役立つイベント（例：`VISUAL_WAKE track=1`、`STT_RESULT ...`）を標準出力に表示
- **デバッグログ** — `--debug` フラグを使用して、起動、フレームごとの姿勢、音声レベル、RTSP、推論性能のログを出力
- **Web ダッシュボード** — クラウドに依存しない HTTP/WebSocket サービス（デフォルトポートは `8080`、ヘルスチェック用エンドポイントは `/health`）
- **ターミナルダッシュボード** — ターミナル内の対話型ビュー（最小 80×18 文字）

## 簡易トラブルシューティング

| 問題 | 考えられる原因 | 対処法 |
| --- | --- | --- |
| カメラフレームが取得できない | 動画デバイスが間違っている | `/dev/video13` が存在し、別のプロセスに占有されていないことを確認する |
| 色が正しくない、または検出精度が低い | NV12 から RGB/BGR への変換または正規化の不一致 | モデルの要件を再確認し、前処理を明示的に行う |
| 音声の録音に失敗する | `ai_asr` が利用できない、または形式が異なる | 上記の `arecord` テストコマンドをデバイス上で実行する |
| RTSP を再生できない | ネットワーク、ポート、または GStreamer プラグインの問題 | TCP 再生を使用し、必要なファームウェアの GStreamer 要素を確認する |

デバイス全体に関する問題については、[トラブルシューティング](/ja/recamera_pro_qa/#症状別のトラブルシューティング)を参照してください。

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数の連絡窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
