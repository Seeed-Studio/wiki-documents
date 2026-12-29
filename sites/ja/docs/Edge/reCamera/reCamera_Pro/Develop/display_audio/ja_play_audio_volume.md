---
description: このWikiでは、デバイスのスピーカーを使用して音声を再生する方法を簡単に紹介します。
title: 音声の再生と音量の調整
keywords:
  - reCamera
  - reCamera Pro
  - スピーカー
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_speaker_usage
sku: 10003420
sidebar_position: 2
last_update:
  date: 12/28/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/ja/recamera_pro_speaker_usage/
createdAt: '2026-07-09'
updatedAt: '2026-12-03'
---

# reCamera Pro スピーカーの使い方

- スピーカーは8Ω / 1Wモデルで、基板上のNS4150BクラスDオーディオパワーアンプによって駆動されます。
- デバイスにはスピーカー出力インターフェースが備わっています。パワーアンプを個別に設定する必要はなく、Linux ALSAツールを使用して音声再生チャンネルを直接設定できます。

## オーディオデバイスの確認

まず、システムがオーディオデバイスを認識していることを確認します：

``` bash
aplay -l
```

出力例：

```
**** List of PLAYBACK Hardware Devices ****
card 0: rockchiprv1126b [rockchip,rv1126b-acodec], device 0: dailink-multicodecs multicodec-0 []
  Subdevices: 1/1
  Subdevice #0: subdevice #0
```

## 音量の調整

1. 現在のミキサーを確認します：

``` bash
amixer
```

2. 対応している制御項目を確認します：

``` bash
amixer scontrols
```

出力例：

```
Simple mixer control 'Headphone',0
Simple mixer control 'Speaker',0
Simple mixer control 'ACodec ADC',0
Simple mixer control 'ACodec Digital Gain',0
```

3. 音量を設定します：

``` bash
amixer set 'DAC Digital' 50%
```

:::note

- 音量を80%より大きく設定すると、ポップノイズが発生します。
- 過負荷を避けるため、実際の状況に応じて音量を調整してください。

:::

## 音声の再生

まず、再生する音声ファイルをデバイスにコピーします。音声ファイルのパスが `/sdcard/audio.wav3` であると仮定し、次のコマンドで音声を再生します：

``` bash
aplay /sdcard/audio.wav3
```

音声ファイルがMP3形式の場合は、まず以下のコマンドでWAV形式に変換し、上記の方法で再生します：

```bash
ffmpeg -i test.mp3 test.wav
```

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
