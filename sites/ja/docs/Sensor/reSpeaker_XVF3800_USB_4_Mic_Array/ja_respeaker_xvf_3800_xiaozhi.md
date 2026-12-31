---
description: ESP32S3 + reSpeaker を使用してクラウド AI 音声アシスタント Xiaozhi を構築
title: ESP32S3 + reSpeaker を使用してクラウド AI 音声アシスタント Xiaozhi をデプロイ
keywords:
  - reSpeaker_XVF3800_USB_4_Mic_Array
  - reSpeaker
  - XIAO
  - ESP32S3
image: https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/front-xiao.webp
slug: /respeaker_xvf_3800_xiaozhi
sku: 114993702,114993700
last_update:
  date: 1/29/2026
  author: Mingxi
createdAt: '2026-01-28'
updatedAt: '2026-02-06'
url: https://wiki.seeedstudio.com/ja/respeaker_xvf_3800_xiaozhi/
---


> 目標：ESP32S3 を reSpeaker XVF3800 と連携させ、クラウドの大規模モデルを活用して Xiaozhi アシスタントを動作させます。
> - チュートリアルのサンプルソース：[https://github.com/Seeed-Projects/Xiaozhi_Esp32S3_reSpeaker](https://github.com/Seeed-Projects/Xiaozhi_Esp32S3_reSpeaker)
> - XiaoZhi AI 公式アップストリームリポジトリ：[https://github.com/78/xiaozhi-esp32](https://github.com/78/xiaozhi-esp32)（公式ドキュメント：[https://docs.xiaozhi.me/en/](https://docs.xiaozhi.me/en/)）
> - Seeed-Projects：[https://github.com/Seeed-Projects](https://github.com/Seeed-Projects)

reSpeaker XVF3800 は、XMOS XVF3800 チップを搭載したプロ仕様の円形4マイクアレイです。デュアルモード、360°の遠距離集音（最大5 m）、音響エコーキャンセレーション（AEC）、自動ゲイン制御（AGC）、到来方向検出（DoA）、残響除去、ビームフォーミング、ノイズ抑制などの機能により、騒がしい環境でも確実に音声を集音できます。優れた集音能力とノイズ除去能力により、Xiaozhi の「耳」が大幅に向上します。

![reSpeaker バナー](https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker-banner.jpg)

---

## パート1：reSpeaker ハードウェアのファームウェア準備

このセクションでは、reSpeaker XVF3800 ハードウェア自体を対象とします。デフォルトの USB ファームウェアは I2S 出力に対応していないため、XIAO ESP32S3 などのホストと使用するには、専用の I2S ファームウェアを書き込む必要があります。

> 注：I2S ファームウェアは I2C DFU を使用します（USB DFU ではありません）。デバイスにすでに I2S ファームウェアが搭載されていて動作に異常がある場合は、まず「セーフモード」に入り、USB DFU を使用してファームウェアを復旧または切り替えてください。セーフモードは USB DFU と I2C DFU の両方に対応しています。
> 公式の参考資料：
> - [reSpeaker XVF3800 入門ガイド](https://wiki.seeedstudio.com/ja/respeaker_xvf3800_xiao_getting_started/)
> - [reSpeaker XVF3800 ファームウェアリポジトリ](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/tree/master/xmos_firmwares)
> - [reSpeaker コードリポジトリ](https://github.com/respeaker)

### 1.1 準備

#### ハードウェア

- reSpeaker XVF3800 USB 4-Mic Array
- USB Type-C データケーブル（電源・データ通信用）
- コンピューター：Windows / macOS / Linux
- XIAO ESP32S3 と組み合わせる場合は、I2S / I2C / 電源接続が正しくはんだ付けされていることを確認してください

#### ソフトウェア（dfu-util のインストール）

Windows：

1. `dfu-util` のバイナリをダウンロードして展開します（例：`D:\dfu-util-0.11-binaries\win64\`）。
2. `dfu-util.exe` を含むディレクトリを PATH に追加します。
3. `dfu-util -V` で確認します。
4. `dfu-util -l` が `LIBUSB_ERROR_NOT_SUPPORTED` を返す場合は、Zadig を使用してデバイスドライバーを WinUSB に置き換えます。

macOS（Homebrew）：

```bash
brew install dfu-util
dfu-util -l
```

Linux（Debian / Ubuntu / Raspberry Pi OS）：

```bash
sudo apt update
sudo apt install dfu-util
sudo dfu-util -l
```

#### I2S ファームウェアのダウンロード

- ファームウェアリポジトリにアクセスします：https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/tree/master/xmos_firmwares
- 名前が `i2s` で始まる `.bin` ファイルをダウンロードします（例：`respeaker_xvf3800_i2s_dfu_firmware_v1.0.x.bin`）。

### 1.2 接続して DFU モードに入る

#### 接続に関する注意

- コンピューターに接続する際は、3.5 mm ヘッドホンジャックの近くにある USB-C ポート（XMOS 側）を使用してください。XIAO 側のポートは使用しないでください。

#### セーフモードに入る（推奨）

現在のファームウェアが I2S で USB に切り替えたい場合、ファームウェアが破損している場合、または誤ったファームウェアを書き込んだ場合に使用します。

1. 電源を完全に切ります。
2. 基板上の「Mute」ボタンを押し続けます。
3. ボタンを押したまま、電源を再接続します。
4. 赤色 LED が点滅し始めたらボタンを離します。これでデバイスはセーフモードになります。

### 1.3 dfu-util を使用して I2S ファームウェアを書き込む

#### デバイスが認識されていることを確認する

```bash
# Linux / Raspberry Pi OS
sudo dfu-util -l
# macOS / Windows
dfu-util -l
```

出力に `Found DFU: [2886:001a] ... alt=1, name="reSpeaker DFU Upgrade"` が含まれていることを確認します。

#### 書き込みコマンド

```bash
# Linux / Raspberry Pi OS (replace path)
sudo dfu-util -R -e -a 1 -D /path/to/respeaker_xvf3800_i2s_dfu_firmware_v1.0.x.bin
# macOS / Windows (no sudo)
dfu-util -R -e -a 1 -D /path/to/respeaker_xvf3800_i2s_dfu_firmware_v1.0.x.bin
```

パラメーター：`-R`（リセット／再起動）、`-e`（消去）、`-a 1`（アップグレード用の代替設定に書き込み）、`-D`（ファームウェアファイル）。

### 1.4 検証とトラブルシューティング

#### ファームウェアの検証

書き込み後、デバイスは自動的に再起動し、I2S ファームウェアが有効になります。ESP32S3 を I2S ホストとしてデバイスから音声データを読み取ることで確認できます。

#### よくある質問

- Q：`dfu-util -l` でデバイスが表示されない場合は？
  - USB ケーブルとポートを確認してください（XMOS 側のコネクターを使用する必要があります）。
  - デバイスで現在 I2S ファームウェアが動作している場合は、書き込み前にセーフモードに入ってください。
  - Windows ユーザーは、Zadig で WinUSB ドライバーが設定されていることを確認してください。
- Q：書き込み中にエラーが発生した場合は？
  - 別の USB ケーブルまたはホストポートを試し、セーフモードで再試行してください。
- Q：書き込み後に音声が出ない場合は？
  - I2S ホストの設定（サンプルレート、チャンネル）がファームウェアの設定と一致していることを確認してください。

---

## パート2：Xiaozhi ソフトウェアの適応に伴う変更

このセクションでは、Xiaozhi プロジェクトを reSpeaker XVF3800 に対応させるためのコード変更について説明します。

:::tip リポジトリとファームウェアの選択
XiaoZhi AI は、スマートハードウェア向けのリアルタイム音声・マルチモーダル AI 対話システムです。ハードウェア構成、XMOS I2S ファームウェアモード、ESP-IDF のバージョンに合ったリポジトリまたはファームウェアを選択してください：

- **Seeed のサンプルリポジトリ**：
  - チュートリアルのスナップショット [`Seeed-Projects/Xiaozhi_Esp32S3_reSpeaker`](https://github.com/Seeed-Projects/Xiaozhi_Esp32S3_reSpeaker)：以下のパート2とパート3に記載された `XIAO ESP32S3 Sense` の手動適応手順と `menuconfig` オプションに対応します（`XIAO ESP32S3 + reSpeaker XVF3800`、16 kHz I2S モード、`partitions/v1/8m.csv`）。
  - v2.4.x 適応フォーク [`Seeed-Projects/reSpeaker_xiaozhi_2.4`](https://github.com/Seeed-Projects/reSpeaker_xiaozhi_2.4)：Seeed による XiaoZhi `v2.4.2` の適応ブランチです（`main/boards/respeaker-xvf3800`、ヘッドレスの `XIAO ESP32S3 + reSpeaker XVF3800`、`ESP-IDF v6.0.x` 上の 16 kHz I2S マスター）。
- **公式 XiaoZhi AI アップストリームリポジトリ [`78/xiaozhi-esp32`](https://github.com/78/xiaozhi-esp32)**（公式のオープンソース ESP32 ハードウェアリファレンス実装および[通信プロトコルリポジトリ](https://github.com/78/xiaozhi-esp32/tree/main/docs)、ボードディレクトリ：[`main/boards/seeed/xiao-esp32s3-respeaker-xvf3800`](https://github.com/78/xiaozhi-esp32/tree/main/main/boards/seeed/xiao-esp32s3-respeaker-xvf3800)）：`reSpeaker XVF3800 USB 4-Mic Array` または `reSpeaker Flex Circular` を組み合わせた `XIAO ESP32-S3` 向けのヘッドレスボードターゲット（`v2.6.1+`、`ESP-IDF v6.0.1+`、`ESP-IDF 6.1` でビルドテスト済み、`partitions/v2/8m.csv`）を含み、`16 kHz` I2S マスター（XMOS 16 kHz スレーブファームウェア用）と `48 kHz` 外部クロック I2S スレーブ（XMOS 48 kHz マスターファームウェア用）のプロファイルを提供します。ビルド済みファームウェアパッケージは [GitHub Releases](https://github.com/78/xiaozhi-esp32/releases/latest) で公開されており、書き込み、プロビジョニング、開発のガイドは[公式ドキュメント](https://docs.xiaozhi.me/en/)で参照できます。XMOS I2S のクロック役割の一致と現在の検証状況については、ボードの `README` を確認してください（48 kHz Flex Circular の集音・ウェイク・クラウド対話は検証済みですが、16 kHz ホストマスタープロファイル、実機スピーカーでの再生、AEC はアップストリームではまだ実機検証されていません）。

`reSpeaker_xiaozhi_2.4` またはアップストリームの `78/xiaozhi-esp32` を使用する場合は、該当するボードディレクトリの `README` に従ってビルドまたは書き込みを行い、以下のパート2とパート3を飛ばして **パート4：ネットワーク設定とアクティベーション**に進んでください。
:::

### 2.1 変更の概要

主な変更点：

1. I2C マスターを一元管理し、競合を回避するための共有 I2C バスラッパーを追加しました。
2. 起動時のハードウェア検出を追加しました。アプリケーションの起動前に I2C 経由で XVF3800 を検出します。
3. ボードレベルの設定を分離しました。移植を容易にするため、ピンとアドレスに `config.h` のマクロを使用します。
4. ビルドを更新しました。新しい BSP ソースファイルをビルドに含めます。

### 2.2 主なコード変更箇所

A. 新規：共有 I2C バス

- ファイル：`main/shared_i2c_bus.h` / `main/shared_i2c_bus.c`
- 目的：内部プルアップがデフォルトで有効になっている ESP-IDF I2C マスター API を使用する `shared_i2c_master_bus_get()` を提供します。

B. 新規：reSpeaker オーディオハードウェアの初期化

- ファイル：`main/audio_bsp.c`
- 関数：`audio_hardware_init()`
- 処理：共有 I2C バスを取得し、`i2c_master_probe()` を呼び出して `XVF3800_I2C_ADDR`（0x2C）を検出し、検出ログを出力します。

C. 変更：起動順序

- ファイル：`main/main.cc`
- 変更内容：`Application::GetInstance().Start()` の前に `audio_hardware_init()` を呼び出します。

D. 変更：ビルドとボード設定

- `CMakeLists.txt`：`audio_bsp.c` と `shared_i2c_bus.c` をビルドソースに追加します。
- `boards/xiao-esp32s3-sense/config.h`：
  - `I2C_SDA_PIN`（5）、`I2C_SCL_PIN`（6）を追加します。
  - `XVF3800_I2C_ADDR`（0x2C）を追加します。
  - I2S のピンとビット幅の設定を完成させます。

---

## パート3：ビルド、書き込み、デプロイ

このセクションでは、適応済みファームウェアをコンパイルし、ESP32S3 に書き込む手順を説明します。

### 3.1 ハードウェア接続の確認

ESP32S3 と reSpeaker XVF3800 の間の接続を確認します：

- I2S オーディオラインが正しく接続されていること。
- I2C 制御ラインが接続されていること：ESP32S3 の GPIO5（SDA）/ GPIO6（SCL）を XVF3800 に接続します。

### 3.2 ビルドターゲットの選択

```bash
idf.py set-target esp32s3
```

### 3.3 Menuconfig

```bash
idf.py menuconfig
```

必要な設定変更：

1. ボードを選択します：`Xiaozhi Assistant -> Board Type -> Seeed Studio XIAO ESP32S3 Sense`。
2. ピンの競合を回避します：I2S が GPIO43/44 を使用する場合は、コンソール出力を USB に切り替えます：
   `Component config -> ESP System Settings -> Channel for console output -> USB Serial/JTAG`。
3. フラッシュ設定：
   `Serial flasher config -> Flash size -> 8 MB` および
   `Partition Table -> Custom partition CSV file -> partitions/v1/8m.csv`。

### 3.4 ビルドと書き込み

```bash
idf.py build
idf.py flash
```

### 3.5 ログの監視と検証

```bash
idf.py monitor
```

---

## パート4：ネットワーク設定とアクティベーション

書き込み後、AI 会話機能を使用するには、デバイスのネットワーク設定とクラウドへの紐付けが必要です。

### 4.1 デバイスのホットスポットに接続する

1. スマートフォンで `Xiaozhi-XXXXXX` という名前の Wi-Fi SSID を探します。
2. ブラウザーを開き、`http://192.168.4.1` にアクセスします。

### 4.2 Wi-Fi を設定する

1. キャプティブポータルでネットワークのスキャンが完了するまで約5秒待ちます。
2. 2.4 GHz の Wi-Fi を選択します（iPhone のホットスポットの場合は「Max Compatibility」を有効にします）。
3. パスワードを入力し、「Connect」をクリックします。
4. 「Login successful」と表示された後、デバイスは約3秒で再起動します。
  ![Wi-Fi の設定](https://files.seeedstudio.com/wiki/ReSpeaker-Xiaozhi/wifilist.png)

### 4.3 デバイスを管理バックエンドに追加する

1. デバイス ID を取得します。デバイスがオンラインになったら、「Hello Xiaozhi」と話しかけて起動し、6 桁の認証コードを聞き取ります。
2. https://xiaozhi.me にアクセスし、アカウントを登録するかサインインします。
3. "Agents" またはデバイス管理セクションで "Add device" を選択し、6 桁のデバイス ID を入力して送信します。
  ![ログイン成功-2](https://files.seeedstudio.com/wiki/ReSpeaker-Xiaozhi/workbench.png)
  ![会話履歴](https://files.seeedstudio.com/wiki/ReSpeaker-Xiaozhi/history_talk.png)


完了すると、reSpeaker–Xiaozhi デバイスを使用できるようになります。
設定で出力言語をお好みの言語に変更することも忘れないでください！
![言語](https://files.seeedstudio.com/wiki/ReSpeaker-Xiaozhi/xiaozhi_language.png)


## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます！製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>




