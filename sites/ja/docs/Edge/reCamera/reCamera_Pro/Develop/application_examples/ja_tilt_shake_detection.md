---
description: この記事では、reCamera Pro に搭載されたジャイロスコープ ICM-42670-P を使用して角速度データを収集し、デバイスの傾きと揺れを検出して、検出時にスピーカーから音声警告を再生する方法を説明します。
title: 傾きと揺れの検出
keywords:
  - reCamera
  - reCamera Pro
  - IMU
  - ジャイロスコープ
  - ICM-42670-P
  - 傾き検出
  - 揺れ検出
  - ALSA
  - aplay
image: https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_PRO_IMU_Detect/reCamera_PRO-IMU-Detect.gif
slug: /recamera_pro_imu_tilt_shake_detection
sku: 10003420
sidebar_position: 1
last_update:
  date: 12/28/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/ja/recamera_pro_imu_tilt_shake_detection/
createdAt: '2026-07-16'
updatedAt: '2026-12-03'
---

# reCamera Pro 搭載 IMU を使用した傾きと揺れの検出

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_PRO_IMU_Detect/reCamera_PRO-IMU-Detect.gif" /></div>

## はじめに

この記事では、reCamera Pro に搭載された6軸慣性計測ユニット（IMU）である ICM-42670-P ジャイロスコープを使用して、デバイスの傾きと揺れを検出する方法を説明します。デバイスが傾いたり揺れたりすると、システムは搭載スピーカーからそれぞれに対応する音声警告を再生します。このチュートリアルでは、Linux IIO ドライバーを介してジャイロスコープの生データを読み取り、ALSA オーディオドライバーを使用して警告音を再生し、最終的に検出と警告を行うプログラムを完成させる方法を学びます。

## ハードウェアの準備
- reCamera Pro 1台

<div align="center">
<table align="center">
 <tr>
  <th>reCamera Pro</th>
 </tr>
 <tr>
  <td><div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/g/a/gallery_img_1_1.png" style={{width:300, height:'auto'}}/></div></td>
 </tr>
 <tr>
  <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
   <a class="get_one_now_item" href="https://www.seeedstudio.com/reCamera-Pro-2GB.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ購入 🖱️</font></span></strong>
   </a>
  </div></td>
 </tr>
</table>
</div>



## 実装の仕組み

搭載ジャイロスコープ（ICM-42670-P）から角速度の生データを収集し、デバイスが傾いたか、または揺れたかを判定します。現在の実装では単純なしきい値による判定を使用しており、実際の要件に応じて後から最適化できます。

### 揺れの検出

いずれかの軸の角速度データの絶対値が、あらかじめ設定したしきい値を超えると、揺れと判定します。

### 傾きの検出

いずれかの軸の角速度データの絶対値が、あらかじめ設定したしきい値を超えると、傾きと判定します。

## 搭載ジャイロスコープのデータ取得

reCamera Pro の Linux 環境では IIO（産業用 I/O）ドライバーを使用しています。このドライバーは sysfs インターフェースを通じてセンサーデータと設定を公開し、ユーザー空間のアプリケーションからアクセスできるようにします。センサーデータのパスは次のとおりです：

```
/sys/bus/iio/devices/iio:device1
```

ジャイロスコープの生データファイルは、下の画像に示すように、このディレクトリ内に公開されています：

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_PRO_IMU_Detect/reCamera_PRO_imu_dir.png" /></div>

ジャイロスコープの生データを取得するには、対応するファイルを読み取るだけです。例えば、ジャイロスコープの X 軸データを取得するには、`in_anglvel_x_raw` ファイルを読み取ります：

```bash
cat /sys/bus/iio/devices/iio:device1/in_anglvel_x_raw
```

実行結果を以下に示します：

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_PRO_IMU_Detect/reCamera_PRO_imu_data.png" /></div>

## 搭載スピーカーの使用

reCamera Pro の搭載スピーカーは、標準の Linux ALSA ドライバーを介して制御されます。次のコマンドで現在のサウンドカードデバイスを確認できます：

```bash
aplay -l
```

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_PRO_IMU_Detect/reCamera_PRO_aplay_l.png" /></div>

次のコマンドを使用して音声ファイルを再生します：

```bash
aplay test.wav
```

:::note
`aplay` は ALSA の PCM プレーヤーです。PCM/WAV 形式のデータのみを再生でき、MP3 をデコードすることはできません。次のコマンドを使用して MP3 を WAV 形式に変換できます：

```bash
ffmpeg -i test.mp3 test.wav
```
:::

## 基本的な実装コード

ジャイロスコープの生データを読み取り、音声を再生する方法がわかったので、すべての機能を実装するコードを作成しましょう。

### ジャイロスコープのデータ取得

以下は、ジャイロスコープの X 軸データを収集する方法を示す最小限の関数例です。この関数を拡張して、他の軸のデータも取得できます。

```python
#!/usr/bin/env python3

DEVICE = "/sys/bus/iio/devices/iio:device1"

with open(f"{DEVICE}/in_anglvel_scale", "r") as f:
    scale = float(f.read().strip())

with open(f"{DEVICE}/in_anglvel_x_raw", "r") as f:
    raw = int(f.read().strip())

gyro_x = raw * scale

print(f"Gyroscope X: {gyro_x:.6f} rad/s")
```

### 音声の再生

デバイスの傾きや揺れが検出されたときは、それぞれに対応する音声警告を再生する必要があります。次のコードは、Python を使用して音声を再生する方法を示しています：

```python
#!/usr/bin/env python3

import subprocess

AUDIO = "test.wav"

subprocess.run([
    "aplay",
    AUDIO
])
```

### 完成した実装コード

- デバイスが揺れると、**「警告：デバイスを揺らさないでください」**と再生します。
- デバイスが傾くと、**「警告：機器が転倒しました。事故を防ぐため、直ちに機器の状態を確認してください」**と再生します。

関連するコードは [reCamera_PRO_IMU_Detect](https://drive.google.com/drive/folders/1-3RTc0urrzMJVWGHqnLKwSMuZavLV9O0?usp=drive_link) からダウンロードできます。

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_PRO_IMU_Detect/reCamera_PRO_CODE.png" /></div>

## コードのデプロイ

以下の手順では、コードを reCamera Pro にデプロイして実行する方法を説明します：

1. SSH を介してフォルダー全体を reCamera Pro にアップロードします：

```bash
scp -r ./icm42670_project root@deviceIP:/userdata
```

2. メインプログラムを実行します：

```bash
./main.py
```

:::note
1. プログラムは初回実行時にキャリブレーションを行います。`main.py` を実行する前に、デバイスが安定した状態で置かれていることを確認してください。再キャリブレーションが必要な場合は、次のコマンドを実行します（デフォルトのキャリブレーション時間は3秒です）：

```bash
./main.py --force-calib
```

2. コードの使用方法に関するヘルプを表示します：

```bash
./main.py --help
```
:::

## トラブルシューティング

- **ジャイロスコープのデータを読み取れない**：パス `/sys/bus/iio/devices/iio:device1` が存在し、`in_anglvel_x_raw` ファイルが読み取り可能であることを確認してください。パスが存在しない場合は、IIO ドライバーが読み込まれていない可能性があります。カーネルモジュールを確認してください。
- **音声の再生に失敗する**：音声ファイルが WAV 形式であり、`aplay` コマンドが使用可能であることを確認してください。スピーカーから音が出ない場合は、ALSA の音量設定を確認してください。
- **キャリブレーションに失敗する**：キャリブレーション中はデバイスを水平に置き、動かさないようにしてください。キャリブレーション時間が不足している場合は、`--force-calib` を使用して再キャリブレーションしてください。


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