---
description: この Wiki では、デバイスの IMU データを取得する方法を簡単に紹介します。
title: IMU データの読み取り
keywords:
  - reCamera
  - reCamera Pro
  - IMU
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_imu_usage
sku: 10003420
sidebar_position: 2
last_update:
  date: 12/28/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/ja/recamera_pro_imu_usage/
createdAt: '2026-07-09'
updatedAt: '2026-12-03'
---

# reCamera Pro の IMU の使い方

デバイスに搭載されている IMU は ICM-42670-P で、3 軸加速度センサーと 3 軸ジャイロスコープを統合した 6 軸センサーです。ICM-42670-P のジャイロスコープは ±250 / ±500 / ±1000 / ±2000 dps の測定範囲に対応し、加速度センサーは ±2 / ±4 / ±8 / ±16 g の範囲に対応しています。内部データは 16 ビットの 2 の補数形式で出力されます。

## データパス

reCamera PRO は IMU に標準の IIO ドライバーを使用しているため、IIO インターフェースを介して生データを直接取得できます。
生データファイルはディレクトリ ***/sys/bus/iio/devices/iio:device1/*** にあります。
![IMU_DATA_SAMPLE](https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_PRO_IMU_Detect/reCamera_PRO_imu_dir.png)

## データの読み取り

次のコマンドを実行して、対応する生データを読み取ります。以下の例では、X 軸の加速度データを読み取ります。

``` bash
cat /sys/bus/iio/devices/iio:device1/in_accel_x_raw
```

## Python でデータを取得する

Python を使用すると、IMU データを簡単に取得できます。以下に簡単な例を示します。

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
