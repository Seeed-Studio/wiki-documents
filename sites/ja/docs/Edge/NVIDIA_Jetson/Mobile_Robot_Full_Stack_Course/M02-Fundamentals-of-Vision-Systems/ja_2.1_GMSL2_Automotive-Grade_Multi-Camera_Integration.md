---
title: "Jetson の GMSL2 車載グレードマルチカメラ統合"
description: "移動ロボットのフルスタック講座：2.1 GMSL2：車載グレードのマルチカメラ統合"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_gmsl_automotive_grade_multi_camera
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 実験用コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 2.1 GMSL2：車載グレードのマルチカメラ統合

## GMSL2 とは？

GMSL2（Gigabit Multimedia Serial Link 2）は、Analog Devices（旧 Maxim Integrated）の高速シリアライザ／デシリアライザ（SerDes）技術で、車載用途やその他の高い信頼性が求められる環境で映像、音声、制御データを伝送するために設計されています。1本の同軸ケーブルまたはシールド付きツイストペア（STP）で最大 6 Gbps の順方向データを伝送すると同時に、逆方向の制御チャネルも提供し、HD 映像ストリーム、I²C 設定、GPIO 信号、さらには電力供給（PoC）を1本のケーブルにまとめます。第1世代の GMSL と比べ、GMSL2 は帯域幅、伝送距離、EMC 耐性、機能安全性が大幅に向上しており、HDCP コンテンツ保護にも対応しています。車載サラウンドビューカメラ、ADAS センサー、ドメインコントローラーのディスプレイ、産業用ロボットビジョンなど、リアルタイム性と信頼性に厳しい要件がある用途で広く使用されています。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/DEq5bdwPZoVFk9x68Bpc55Hknlf.png" alt="Mini-Fakra 4-in-1 cable" /></div>

## GMSL と CSI の比較

GMSL と CSI（MIPI CSI-2）は、競合する排他的な技術ではありません。異なる層に位置し、しばしば組み合わせて使用される2つのインターフェース技術です。CSI-2 は MIPI Alliance が定義したカメラ用シリアルインターフェースプロトコルです。センサーからプロセッサーへ画像データを転送する形式を規定し、携帯電話、組み込みシステム、車載 SoC における基板上の短距離接続に広く使用されています。物理層には D-PHY または C-PHY を使用し、一般的な伝送距離は数センチメートル程度です。一方、GMSL は Analog Devices の完全な SerDes（シリアライザ／デシリアライザ）ソリューションで、車載用途のような長距離かつ干渉の多い環境向けに設計されており、1本の同軸ケーブルまたは STP で映像、制御信号、さらには電力を15メートルにわたって伝送できます。一般的な車載カメラリンクでは両者を組み合わせて使用します。イメージセンサーが CSI-2 信号を GMSL シリアライザに出力し、シリアライザが長いケーブルを介して伝送します。その後、GMSL デシリアライザが信号を CSI-2 に復元し、ドメインコントローラーの SoC に入力します。CSI-2 は「チップ間で画像データをどのように転送するか」というプロトコルの問題を解決し、GMSL は「長距離でどのように確実に伝送するか」という物理リンクの問題を解決します。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/DDeLbmDJqoh3IpxrMptcQEo4nNh.png" alt="CSI vs GMSL" /></div>

## ハードウェア一覧

- reComputer Robotics J501 / reComputer mini J501 + GMSL 拡張ボード
- [SG3S-ISX031C-GMSL2F](https://www.seeedstudio.com/SG3S-ISX031C-GMSL2F-p-6245.html) / SG8S-AR0820 GMSL2 カメラ
- [Fakra 4-in-1 ケーブル](https://www.seeedstudio.com/Mini-fakra-Coaxial-Cable-4-in-1-0-5m-Female-to-Female-p-6484.html)

| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/T5LFbUbVqoARCHxZR37cPey6nOe.png" alt="J501 expansion board" /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/XZtGbkTWqorbaNxgzfucztxlnWc.png" alt="Sensing 3G camera" /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/Hi4Pb2fbFo3SHWxPypecQuNonse.png" alt="Fakra 4-in-1 cable" /> |
|---|---|---|
| reComputer mini J501 + GMSL 拡張ボード | Sensing 3G GMSL カメラ | Fakra 4-in-1 ケーブル |

## 使用ガイド

### ハードウェアの接続

下図の接続方法に従って、お使いの GMSL カメラを J501 キャリアボードに接続します。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/KvirbW6J4okHZixybbgcW0Z5nnh.png" alt="Hardware connection" /></div>

### デバイスツリーの選択

以下の手順に従ってデバイスツリーを選択します。

> 注：この章で使用するリファレンスハードウェアは、Seeed reComputer J501 mini と Sensing [SG3S-ISX031C-GMSL2F](https://www.seeedstudio.com/SG3S-ISX031C-GMSL2F-p-6245.html) カメラです。実際には、お使いのハードウェアの組み合わせに合ったデバイスツリーを選択してください。設定の詳細については、[GMSL 設定の選択](https://wiki.seeedstudio.com/cn/recomputer_j501_mini_getting_started/#%E6%89%A9%E5%B1%95%E7%AB%AF%E5%8F%A3---gmsl)を参照してください。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/NK0DbLglwo77zjxFjCbcyr3vn3b.png" alt="Device tree configuration" /></div>

正しいデバイスツリーファイルを選択した場合、デバイスの再起動後に接続されたカメラが表示されます：

```bash
ls /dev/video*
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/Sw07bMFXOoGLkBx5qmZc6aBYnBg.png" alt="Video device list" /></div>

### マルチカメラの同期

これは、4台の GMSL カメラを有効にするために使用する J501 キャリアボードのデバイスツリー設定です。起動時に4台のカメラの CSI/V4L2 リンクを作成し、MAX96712 デシリアライザの FSYNC 入力と4つの MAX96717 シリアライザの MFP7 FSYNC 出力を設定します。これにより、同じ同期クロックが GMSL リンクを通じて4台のカメラの FSIN／トリガーピンに伝送され、4つのセンサーがハードウェアレベルで共通のタイミングで露光できるようになります。

#### メディアコントローラーのトポロジーの確認

```bash
media-ctl -d /dev/media0 -p
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/P7A5bCip2ogMpjxrVWNcmw3onub.png" alt="media-ctl topology" /></div>

この手順では、センサー、シリアライザ、デシリアライザ、CSI、V4L2 の各ノードが接続されていることを確認します。

#### カメラが使用中かどうかの確認

```bash
fuser /dev/video0 /dev/video1 /dev/video2 /dev/video3
```

何も出力されなければ、カメラは現在使用されていません。

#### シリアライザ／デシリアライザのフォーマット設定

```bash
sudo media-ctl -d /dev/media0 --set-v4l2 '"ser_0_ch_0":1[fmt:YUYV8_1X16/1920x1536]'
sudo media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_0":0[fmt:YUYV8_1X16/1920x1536]'

sudo media-ctl -d /dev/media0 --set-v4l2 '"ser_1_ch_1":1[fmt:YUYV8_1X16/1920x1536]'
sudo media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_1":0[fmt:YUYV8_1X16/1920x1536]'

sudo media-ctl -d /dev/media0 --set-v4l2 '"ser_2_ch_2":1[fmt:YUYV8_1X16/1920x1536]'
sudo media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_2":0[fmt:YUYV8_1X16/1920x1536]'

sudo media-ctl -d /dev/media0 --set-v4l2 '"ser_3_ch_3":1[fmt:YUYV8_1X16/1920x1536]'
sudo media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_3":0[fmt:YUYV8_1X16/1920x1536]'
```

> 注：実際に接続しているカメラに合わせて解像度を設定してください。以下の表に、J501 キャリアボードが対応する GMSL カメラのモデルと、それぞれの解像度を示します。

| GMSL カメラモデル | 解像度（YUYV8_1X16） | sensor_mode |
|---|---|---|
| SG3S-ISX031C-GMSL2F (Sensing 3G) | 1920×1536 | 0 |
| J501 キャリアボード対応の 2MP GMSL モデル | 1920×1080 | 1 |
| SG8S-AR0820-GMSL2F | 3840×2160 | 2 |

#### V4L2 ノードのフォーマットとセンサーモードの設定

```bash
for i in 0 1 2 3; do
  sudo v4l2-ctl -d /dev/video${i} \
    --set-fmt-video=width=1920,height=1536,pixelformat=YUYV \
    -c sensor_mode=0
done
```

> `sensor_mode` パラメーターは、GMSL カメラのモデルと解像度の違いを表します：
>
> - sensor_mode=0 -------> YUYV8_1X16/1920x1536
> - sensor_mode=1 -------> YUYV8_1X16/1920x1080
> - sensor_mode=2 -------> YUYV8_1X16/3840x2160

設定が反映されたかどうかを確認します：

```bash
for i in 0 1 2 3; do
  echo "===== /dev/video${i} ====="
  v4l2-ctl -d /dev/video${i} --get-fmt-video --get-parm
done
```

期待される出力：

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/YB3vbry1joFt6Ix1VfmchRzenzc.png" alt="Format parameter output" /></div>

#### すべてのカメラの同期起動

以下のスクリプトを J501 にコピーして実行します：

```bash
#同时启动多个相机
bash gmsl4_start.sh preview
```

> 注：お使いの GMSL カメラが Sensing [SG3S-ISX031C-GMSL2F](https://www.seeedstudio.com/SG3S-ISX031C-GMSL2F-p-6245.html) ではない場合は、スクリプトの解像度パラメーター `WIDTH, HEIGHT, FPS = 1920, 1536, 30` を実際の解像度に合わせて変更してください。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/BeIUbjExDoZ6VkxZLxxc933un9o.gif" alt="Four-channel synchronized preview" /></div>

##### コードの実行

> **注**：`<Jetson IP>` をお使いの Jetson の実際の IP アドレスに置き換えてください。Jetson で `hostname -I` を実行して確認し、固定アドレスを使い回さないでください。

このスクリプトは、このリポジトリの `code/2.1_gmsl2/gmsl4_start.sh` に含まれています（Feishu 2.1 の添付ファイルから取得、約 16 KB）。`preview / stream / verify / stop / status` の 5 つのモードに対応しています。

1. このリポジトリから Jetson にスクリプトをコピーします（リモートアドレス `<Jetson IP>`、ユーザー `seeed`）：

   ```bash
   scp docs/M02-Fundamentals-of-Vision-Systems/code/2.1_gmsl2/gmsl4_start.sh seeed@<Jetson IP>:~/
   ```

2. 実行権限を付与します：

   ```bash
   ssh seeed@<Jetson IP> 'chmod +x ~/gmsl4_start.sh'
   ```

3. 4 台のカメラのプレビューを開始します：

   ```bash
   ssh seeed@<Jetson IP> 'bash ~/gmsl4_start.sh preview'
   ```

このスクリプトは、デフォルトで SG3S-ISX031C-GMSL2F の 1920×1536@30 に設定されており（スクリプト内で `WIDTH, HEIGHT, FPS = 1920, 1536, 30` を設定）、`sensor_mode=0` があらかじめ設定されています。別のモデルを使用する場合は、まずスクリプト内の `WIDTH, HEIGHT, FPS` をそのモデルの実際の解像度に変更してから（上記のモデル一覧を参照）、実行してください。

`preview` モードには、Jetson に接続されたディスプレイ（ローカル X11）が必要です。ディスプレイがない場合は、`bash gmsl4_start.sh verify` を実行してヘッドレスで自己診断を行ってください。

---

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
