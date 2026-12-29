---
description: reCamera Pro を Frigate に接続する
title: reCamera Pro を Frigate に接続する
keywords:
  - エッジ AI
  - reCamera
  - Frigate
image: https://files.seeedstudio.com/wiki/reCamera/recamera_banner.webp
slug: /recamera_pro_frigate
sidebar_position: 5
last_update:
  date: 12/28/2026
  author: yylin
createdAt: 2026-10-22T00:00:00.000Z
updatedAt: '2026-10-23'
url: https://wiki.seeedstudio.com/ja/recamera_pro_frigate/
---

# reCamera Pro を Frigate に統合する

Frigate は、標準の RTSP 映像ストリームを取得し、物体検出、録画、アラートを行うことができるオープンソースの NVR・映像解析プラットフォームです。reCamera Pro はウェブ UI から直接 RTSP ストリームを配信できるため、Frigate との統合は、reCamera Pro で RTSP ストリーミングを有効にし、そのストリームを Frigate にカメラとして追加するという 2 つの手順だけで完了します。

:::tip
このガイドは **reCamera Pro** を対象としています。reCamera 2002 シリーズは接続方法が異なります。reCamera 2002 の接続ドキュメントを参照してください。
:::

統合は次の 2 つの手順で行います：

1. reCamera Pro のウェブ UI で RTSP ストリームを有効にします。
2. Frigate のウェブ UI で、その RTSP ストリームをカメラとして追加します。

## 前提条件

- 電源が入り、LAN に接続され、IP アドレスが分かっている reCamera Pro デバイス（このガイドでは `192.168.3.207` を例として使用します）。
- デバイスのウェブ UI のログイン情報（デフォルトのユーザー名は `admin`、パスワードはデバイスに設定したものです。このガイドでは `recamera.1` を使用します）。
- 同じ LAN 上に Frigate がインストールされ（Docker でのデプロイでも構いません）、そのウェブ UI にアクセスできるホスト。
- ストリームの確認に使用する、`ffprobe` / `ffplay` または VLC がインストールされたコンピューター（任意）。

## reCamera Pro で RTSP ストリーミングを有効にする

1. ブラウザーで reCamera Pro のウェブ UI（例：`https://192.168.42.1/`）を開き、デバイスのユーザー名とパスワードでログインします。
2. 左側のナビゲーションから **Live View** を開きます。
3. 右側の設定パネルで **Stream Settings** タブを選択します。
4. **Streaming Settings** スイッチをオンにします。パネルにストリーミングプロトコル（**RTSP**）、**Stream URL**、**Authentication** の認証情報が表示されます。デフォルトのままにするか調整してから、**Apply Settings** をクリックします。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/pro_stream_settings.png" alt="reCamera Pro Development Skill workflow" /></div>

5. パネルに表示される **Stream URL** をコピーします。これは Frigate が取得するアドレスです。デフォルト設定では次のようになります：

```
rtsp://admin:admin@<device-ip>:554/main
```

:::note
Stream Settings パネルの RTSP ユーザー名とパスワードは、ウェブ UI のログイン情報とは別です。このガイドでは、ウェブ UI に `admin` / `recamera.1`、RTSP ストリームに `admin` / `admin` を使用します。ここで RTSP の認証情報を変更した場合は、Frigate で新しい値を使用してください。
:::

reCamera Pro は 2 つのストリームを提供します：

| ストリーム | URL | デフォルト形式 |
| --- | --- | --- |
| メイン | `rtsp://<user>:<password>@<device-ip>:554/main` | 3840x2160（4K）、30fps、H.264、G.711A 音声 |
| サブ | `rtsp://<user>:<password>@<device-ip>:554/sub` | 640x480、H.265 |

Frigate ではメインストリームを選択し、検出と録画の両方に使用します。Frigate を設定する前に、コンピューターから確認してください：

```bash
# Inspect codec / resolution / frame rate
ffprobe -rtsp_transport tcp "rtsp://admin:admin@192.168.3.207:554/main"

# Play it directly
ffplay  -rtsp_transport tcp "rtsp://admin:admin@192.168.3.207:554/main"
```

`h264`、`3840x2160`、30fps の映像ストリームと、`pcm_alaw` 音声トラックが表示されます。

## Frigate の UI でカメラを追加する

1. Frigate のウェブ UI を開いてログインします。カメラがまだ設定されていない場合、ダッシュボードに "No Cameras Configured" と表示されます。**Add Camera** をクリックしてウィザードを開きます。**Settings → Global configuration → Camera management** から **Add New Camera** をクリックして開くこともできます。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_no_camera.png" alt="reCamera Pro Development Skill workflow" /></div>

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_camera_management.png" alt="reCamera Pro Development Skill workflow" /></div>

2. "Add Camera" ウィザードでカメラ名とデバイスの IP アドレスを入力します。**Stream Detection Method** で **Manual selection** を選択し、**Camera Brand** を **Other** に設定してから、reCamera Pro のメインストリーム URL（RTSP 認証情報を含む）を **Custom Stream URL** に貼り付けます。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_add_camera_rtsp.png" alt="reCamera Pro Development Skill workflow" /></div>

3. **Continue** をクリックします。Frigate がアドレスに接続してストリームをテストします。成功すると、フレームとともに解像度、フレームレート、コーデック、音声（3840x2160、30 FPS、h264、pcm_alaw）が表示されます。確認して、もう一度 **Continue** をクリックします。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_stream_test_ok.png" alt="reCamera Pro Development Skill workflow" /></div>

4. ストリーム設定ページで、このストリームに必要な役割を有効にします。**detect**（物体検出）と **record**（録画）をオンにします。**audio** はオフのままにします（下記の注を参照）。次に **Next** をクリックします。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_stream_roles.png" alt="reCamera Pro Development Skill workflow" /></div>

5. 最後の手順では、保存前にストリームを検証します。推定帯域幅（4K メインストリームの場合、1 時間あたり約 3.4 GB）と、確認して先に進んでよい 2 つの注意事項が表示されます：
   - *録画で音声をサポートするには AAC 音声コーデックが必要です*：Pro のメインストリームには G.711A（`pcm_alaw`）音声が含まれていますが、Frigate はこれを録画に保存できません。**audio** の役割はオフになっているため、録画に音声が含まれないだけで、その他への影響はありません。
   - *3840x2160 の解像度ではリソース使用量が増加する可能性があります*：これは 4K ストリームでは想定どおりです。検出は縮小された 1280x720 のフレームで実行され（下記参照）、ハードウェアアクセラレーションによるデコードでホストの負荷が抑えられます。

   ステータスが **Connected** になったら、**Save New Camera** をクリックします。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_stream_validate.png" alt="reCamera Pro Development Skill workflow" /></div>

6. 保存後、カメラ管理リストにカメラが表示され、状態が **On** になります。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_camera_saved.png" alt="reCamera Pro Development Skill workflow" /></div>

7. ダッシュボードに戻ると、reCamera Pro のライブ映像が表示されます。Frigate はこのストリームで物体検出と録画を実行します。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_live_view.png" alt="reCamera Pro Development Skill workflow" /></div>

### 任意：検出パラメーターを調整する

**Settings → Camera configuration → `<camera name>` → Object detection** で、検出の解像度とフレームレートを調整できます。Pro は 4K で出力しますが、検出にフル解像度は必要ありません。デフォルトの 1280x720、5 fps のままにすると、ホストの CPU / GPU 使用率を低く抑えながら、ほとんどの場面で安定した検出が得られます。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_camera_detect_settings.png" alt="reCamera Pro Development Skill workflow" /></div>

:::tip
ホストで 4K のデコード処理が困難な場合は、reCamera Pro のウェブ UI（Live View → Basic Settings）でメインストリームの解像度を下げるか、メインストリームを **record** 用に維持しながら、サブストリーム（`rtsp://<user>:<password>@<device-ip>:554/sub`）を **detect** 専用の 2 つ目の入力として追加してください。
:::

上記の UI 操作は、`config.yaml` に以下の内容を書き込むことと同じです。設定ファイルに慣れているユーザーは、直接編集することもできます：

```yaml
go2rtc:
  streams:
    recamera_pro:
      - rtsp://admin:admin@192.168.3.207:554/main

cameras:
  recamera_pro:
    enabled: true
    ffmpeg:
      inputs:
        - path: rtsp://admin:admin@192.168.3.207:554/main
          roles:
            - detect
            - record
    detect:
      width: 1280
      height: 720
```

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。ご希望やニーズに合わせて、複数のコミュニケーション窓口をご用意しています。

<div class="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" class="button_forum"></a>
  <a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
