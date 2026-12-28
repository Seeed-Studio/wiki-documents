---
description: reSpeaker XVF3800 + XIAO ESP32-S3 で Muse Gadget を構築します。XMOS I2S ファームウェアを書き込み、ESP-IDF v6.0.3 で公式の Muse Gadget SDK をビルドし、BLE でペアリングして、プッシュトゥトークの音声メモを Muse VM に送信します。
title: reSpeaker XVF3800 で Muse Gadget を構築
keywords:
  - reSpeaker
  - reSpeaker XVF3800
  - XIAO ESP32-S3
  - Muse
  - 音声アシスタント
  - プッシュトゥトーク
  - BLE
  - ESP-IDF
  - TTS
image: https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker-xvf3800-4-mic-array-with-xiao-esp32s3.webp
slug: /respeaker_xvf3800_muse_gadget
last_update:
  date: 12/14/2026
  author: Kasun Thushara
createdAt: '2026-11-09'
updatedAt: '2026-12-14'
url: https://wiki.seeedstudio.com/ja/respeaker_xvf3800_muse_gadget/
---

## はじめに

<div class="video-container">
  <iframe width="800" height="400"
          src="https://www.youtube.com/embed/WEcYu1k428E"
          title="Muse Gadget on reSpeaker XVF3800"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen>
  </iframe>
</div>

このプロジェクトでは、**reSpeaker XVF3800** 4マイクアレイと **XIAO ESP32-S3** を **Muse Gadget** にします。ガジェットは BLE で Muse スマートフォンアプリとペアリングし、Wi-Fi ネットワークに接続して、クラウド上の Muse VM との暗号化された Noise セッションを維持します。

- ボタンを**長押し**：音声メモを録音します。Muse が文字起こしし、Muse アプリで返信します。
- **タップ**（約0.3秒以内に離す）：ファームウェアを `CONFIG_MUSE_REALTIME_VOICE` 付きでビルドした場合に限り、リアルタイム音声通話を開始します。
- もう一度**タップ**：通話を終了します。

データの流れの概要は次のとおりです：

```text
XIAO ESP32-S3 ──BLE──> Muse app (pairing)
      │
      └──Wi-Fi──> encrypted Noise session ──> Muse VM
                        │
                        ├── /link-control : device.health, voice.configure, …
                        └── /chat/stream  : voice note → transcript → reply
```

XIAO は **I2S マスター**です。XVF3800 は **I2S スレーブ 16 kHz** ファームウェアを実行し、12個の LED リングとアンプを制御します。`seeed-respeaker-xvf3800` ポートは**公式リポジトリに取り込まれています**。PR [#592](https://github.com/facebookincubator/muse-gadget-sdk/pull/592)（リング、通話ボタン、ミュート、音量、I2S オーディオ）と PR [#612](https://github.com/facebookincubator/muse-gadget-sdk/pull/612)（TCP MSS とアイドルセッションの生存確認）はマージ済みのため、**フォークは不要です**。



<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/front-xiao.jpg" alt="reSpeaker XVF3800 with XIAO ESP32-S3" width={600} height="auto" /></p>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/ReSpeaker-XVF3800-4-Mic-Array-With-XIAO-ESP32S3-p-6489.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
    </a>
</div>

## 特長

- **4マイクによる遠距離音声収録** — XVF3800 が AEC、AGC、ビームフォーミング、残響除去、DoA、ノイズ抑制を処理します。
- **プッシュトゥトークの音声メモ** — XIAO の BOOT ボタンを押したまま話し、離します。
- **ステータスリング** — XVF3800 の12個の WS2812 LED が、アドバタイズ中、接続中、接続済み、エラーの状態を表示します。
- **ハードウェアミュート** — XVF3800 のミュートボタンは `X0D30` を介して I2C で読み取られます。ミュート中または読み取り不能な音声は、Muse に届く前に破棄されます。
- **音量調整** — 0～100% を −36 dB から +9 dB まで dB 単位で均等に割り当てます。0% では DAC がミュートされます。
- **暗号化セッション** — セットアップには BLE を使用し、その後 Wi-Fi 経由で Noise セッションを確立します。
- **Muse アプリでのテキスト返信** — 公式の標準ビルドでは返信がテキストで表示されます。音声による返信はファームウェアに追加できるオプションです（[オプション：音声による返信](#オプション-音声による返信-TTS)を参照）。
- **オプションのリアルタイム通話** — `CONFIG_MUSE_REALTIME_VOICE` を組み込むと、短くタップして半二重通話を開始または終了できます。

## 必要なもの

| 項目 | 備考 |
|---|---|
| **reSpeaker XVF3800 4-Mic Array with XIAO ESP32-S3** | **XIAO ESP32-S3 がはんだ付け済み**で、8 MB フラッシュと 8 MB オクタル PSRAM を搭載した製品を使用してください。XIAO が付属しないバージョンはサポートされていません。 |
| **USB-C データケーブル** | XIAO はネイティブ USB Serial/JTAG（`303a:1001`）を提供します。 |
| **JST 5 W スピーカー**（または 3.5 mm ヘッドホン） | XVF3800 のアンプが JST コネクタを駆動します。 |
| **2.4 GHz Wi-Fi** | 5 GHz 専用ネットワークは使用できません。 |
| **Muse アプリを搭載したスマートフォン** | Muse アカウントにサインインした Android または iPhone。 |
| **コンピューター** | 空き USB ポートのある Windows、macOS、または Linux。 |
| **Muse SDK トークン** | `mgst_` で始まる48文字のトークン。 |
| **オプション：AssemblyAI または Groq のキー** | オプションの音声返信（TTS）ビルドでのみ使用します。 |
| **オプション：Grove Button** | 外付けのプッシュトゥトークボタン。[オプションの外付け通話ボタン](#オプションの外付け通話ボタン-Grove-Button)を参照してください。 |

## ハードウェアの準備

### アンテナ

XIAO には基板アンテナが搭載されています。キットに外部アンテナが含まれている場合は取り付けてください。基板を金属から離し、2.4 GHz のアクセスポイントを使用してください。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/antenna.PNG" alt="XIAO antenna connection" width={600} height="auto" /></p>

### マイクの向き

マイクの集音口（Seeed Studio のロゴがある側）を部屋または話者に向けてください。66 mm のアレイを遮らないようにしてください。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mic-outlet.png" alt="Microphone inlet on the reSpeaker XVF3800" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/xiao-xvf.jpg" alt="reSpeaker XVF3800 with the XIAO ESP32-S3 fitted" width={600} height="auto" /></p>

### ピン配置

XIAO は I2S マスターです。XVF3800 は 16 kHz の I2S スレーブファームウェアを実行し、LED、ミュートボタン、アンプの制御を維持します。

| 信号 | XIAO GPIO |
|---|---|
| I2S BCLK | 8 |
| I2S WS / LRCLK | 7 |
| I2S データ出力（ESP32 → XVF3800） | 44 |
| I2S データ入力（XVF3800 → ESP32） | 43 |
| I2C SDA | 5 |
| I2C SCL | 6 |
| XMOS I2C アドレス | `0x2C` |
| AIC3104 コーデックアドレス | `0x18` |
| BOOT ボタン | 0（アクティブロー、内部プルアップ） |

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/pinout.jpg" alt="XIAO ESP32-S3 pinout on the reSpeaker XVF3800" width={900} height="auto" /></p>

### オプションの外付け通話ボタン（Grove Button）

XIAO の BOOT ボタンの代わりに、プッシュトゥトーク用の [Grove Button](https://www.seeedstudio.com/Grove-Button.html) を追加できます。

| Grove Button | XIAO | GPIO |
|---|---|---|
| GND | GND | — |
| VCC | **D3** | 4（ハイに駆動） |
| SIG | **D0** | 1（入力、アクティブハイ） |
| NC | — | — |

標準のオーバーレイでは、XIAO の BOOT ボタンが GPIO0 でアクティブローとして有効になっています。Grove Button を使用するには、`devices/sdkconfig.seeed-respeaker-xvf3800` の BOOT に関する2行をコメントアウトし、**ビルド用**の `sdkconfig` に次のオプションを追加してから、再ビルドします：

```ini
CONFIG_HOMEHUB_BUTTON_GPIO=1
CONFIG_HOMEHUB_BUTTON_ACTIVE_HIGH=y
CONFIG_HOMEHUB_BUTTON_POWER_GPIO=4
CONFIG_HOMEHUB_BUTTON_LABEL="TALK"
```

ファームウェアは GPIO4 をハイに駆動してモジュールに電力を供給し、GPIO1 をプルダウンして読み取ります。値を変更すれば、他の空き GPIO も使用できます。

## ソフトウェアの準備

### 1. Muse アプリをインストールする

**Muse from Meta**（開発元：**Meta Platforms, Inc.**）をインストールします：

- **iPhone / iPad：** [App Store の Muse from Meta](https://apps.apple.com/us/app/muse-from-meta/id6760173601)（iOS/iPadOS 18.0 以降）。
- **Android：** Google Play で **Muse from Meta** を検索するか、公式ダウンロードページの [muse.ai/join](https://muse.ai/join) を使用します。

Muse アカウントでサインインします。ウェブでも Muse を使用する場合でも、BLE ペアリングにはスマートフォンアプリが必要です。Muse は米国とカナダで提供を開始しました。お住まいの地域でアプリを利用できない場合、スマートフォンでのペアリングは利用できません。

### 2. SDK トークンを作成する

1. [gadgets.muse.ai/settings/sdk-tokens](https://gadgets.muse.ai/settings/sdk-tokens) を開き、サインインします。
2. 新しい **SDK トークン**を作成します。
3. トークンをコピーします。トークンは `mgst_` で始まる48文字です。

> **重要：** SDK トークンは秘密情報として扱ってください。ファームウェアイメージに埋め込まれるため、コミットしたり、イシューに貼り付けたり、トークンを含むビルドディレクトリを共有したりしないでください。漏えいした場合は、同じページで無効化して再発行してください。

トークンは**ビルドディレクトリに生成された `sdkconfig`**（Git の追跡対象外）に設定し、追跡対象のオーバーレイファイルには絶対に設定しないでください。

### 3. アプリで開発者モードを有効にする

Muse アプリで次の操作を行います：

1. **Settings → Devices** を開きます。
2. **Developer mode** を有効にします。
3. **Allow community devices** が有効になっていることを確認します。

コミュニティデバイスのペアリングでは、メーカーによる認証の代わりにガジェットのボタンを明示的に押す必要があるため、信頼できるネットワークでガジェットをセットアップしてください。

### 4. ビルドツールをインストールする

必要なもの：

- **Git**
- **Python 3**
- `esp32s3` ターゲットを含む **ESP-IDF v6.0.3**
- **dfu-util**（XVF3800 の XMOS ファームウェアを更新する場合のみ）

ESP-IDF v6.0.3 をインストールします：

```sh
git clone -b v6.0.3 --recursive https://github.com/espressif/esp-idf.git
cd esp-idf
./install.sh esp32s3      # Windows: install.bat esp32s3
. ./export.sh             # Windows: export.bat
```

> **注：** ESP-IDF v6.0.3 が必要です。v6.0.2 でも `CONFIG_MBEDTLS_CERTIFICATE_BUNDLE_CROSS_SIGNED_VERIFY=n` を指定すればコンパイルできますが、これは本番環境向けの設定ではありません。

Windows では、`tools/board.sh` は bash スクリプトです。ESP-IDF の `export.sh` を読み込んだ後に **Git Bash** から実行するか、**ESP-IDF PowerShell** のショートカットから以下の `idf.py` コマンドを使用してください。

### 5. dfu-util をインストールする

XMOS ファームウェアの更新用に `dfu-util` をインストールします：

- **Windows：** `dfu-util` のバイナリをダウンロードし、`dfu-util.exe` を `PATH` に追加します。`dfu-util -l` でデバイスを開けない場合は、**Zadig** を使用して **WinUSB** をインストールします。
- **macOS：** `brew install dfu-util`
- **Linux：** `sudo apt install dfu-util` を実行し、ベンダーの udev ルールを追加します：

  ```sh
  SUBSYSTEM=="usb", ATTRS{idVendor}=="2886", MODE="0666", GROUP="plugdev"
  ```

## XVF3800 ファームウェアの更新

XIAO は I2S マスターであるため、XVF3800 では **I2S スレーブ、16 kHz** のイメージを実行する必要があります。デフォルトの USB オーディオイメージ、48 kHz イメージ、I2S マスターイメージは、このファームウェアでは動作しません。

Seeed のベースラインイメージを使用します：

```text
xmos_firmwares/i2s/respeaker_xvf3800_i2s_slave_v1.0.9_16k.bin
```

入手元：[reSpeaker_XVF3800_USB_4MIC_ARRAY](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY)。同じメジャーバージョンの新しい 16 kHz I2S スレーブイメージも動作する場合があります。標準の2チャンネル出力ルーティングを維持してください。

### セーフモードに入る

I2S イメージは USB オーディオを提供しないため、DFU はセーフモードから実行します：

1. reSpeaker の電源を完全に切ります。
2. **Mute** ボタンを押し続けます。
3. Mute を押したまま電源を再接続します。
4. 赤色 LED が点滅すると、セーフモードが有効です。

USB-C ケーブルは XIAO のポートではなく、**XMOS の USB-C ポート**（3.5 mm ジャックの近く）に接続します。

### イメージを書き込む

```sh
dfu-util -R -e -a 1 -D respeaker_xvf3800_i2s_slave_v1.0.9_16k.bin
```

イメージに I2C DFU が必要な場合は、[ベンダーの DFU ガイド](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/blob/master/xmos_firmwares/dfu_guide.md)に従ってください。

### 確認

Muse ファームウェアは起動時にバージョンをログに記録します：

```text
link.xvf3800: XVF3800 firmware 1.0.9; 16 kHz I2S slave, ESP32 is master
```

ベンダーの制御ツールで `xvf_host VERSION` を実行することもできます。

> **注：** XIAO に書き込んでも、XMOS ファームウェアは更新**されません**。ESP32 はメジャーバージョンが同じで、バージョン 1.0.9 以上のイメージを受け付けますが、`VERSION` だけではイメージの系統、チャンネルルーティング、出力設定を確認できません。

### ファームウェアの概要

| 部品 | ファームウェア | 備考 |
|---|---|---|
| XMOS XVF3800 | `respeaker_xvf3800_i2s_slave_v1.0.9_16k.bin` | 16 kHz I2S スレーブ。同じメジャーバージョンの新しい 16 kHz I2S スレーブイメージも動作する可能性があります |
| XIAO ESP32-S3 | アップストリームの `main`、2026 年 12 月以降 | #592 と #612 を含みます |
| オプションの TTS | PR #593 / フォークのビルド | アップストリームにはマージされていません。これがない場合、応答はテキストのみです |

## ファームウェアをビルドする

### 1. リポジトリをクローンする

```sh
git clone https://github.com/facebookincubator/muse-gadget-sdk.git
cd muse-gadget-sdk/esp32
```

### 2. XVF3800 プロファイルをビルドする

```sh
tools/board.sh seeed-respeaker-xvf3800 build
```

bash シェルのない Windows では、`esp32/` から `idf.py` を直接使用します：

```sh
idf.py -B build-seeed-respeaker-xvf3800 -DIDF_TARGET=esp32s3 -DSDKCONFIG=build-seeed-respeaker-xvf3800/sdkconfig -DSDKCONFIG_DEFAULTS="sdkconfig.defaults;devices/sdkconfig.seeed-respeaker-xvf3800" build
```

### 3. SDK トークンを追加する

```sh
idf.py -B build-seeed-respeaker-xvf3800 menuconfig
```

**ESP32 Device SDK → Muse Gadgets SDK token** に移動し、`mgst_…` トークンを貼り付けて保存し、終了します。再ビルドします：

```sh
tools/board.sh seeed-respeaker-xvf3800 build
```

> **ヒント：** `build-seeed-respeaker-xvf3800/sdkconfig` を直接編集し、`CONFIG_GADGET_SDK_TOKEN="mgst_…"` を設定することもできます。このファイルは Git の追跡対象外です。追跡対象の `devices/sdkconfig.seeed-respeaker-xvf3800` にはトークンを記載しないでください。

生成された `build-*/sdkconfig` はオーバーレイより優先されます。`devices/sdkconfig.seeed-respeaker-xvf3800` を変更した後は、生成された `sdkconfig` を更新または削除してください。

イメージは次の場所に書き込まれます：

```text
esp32/build-seeed-respeaker-xvf3800/muse-gadget.bin
```

## 書き込みとモニタリング

まず XIAO のポートを確認します。Windows では `COM` ポート、macOS では `/dev/cu.usbmodem*`、Linux では `/dev/ttyACM*` です。

```sh
tools/board.sh seeed-respeaker-xvf3800 flash COM8
```

または、`idf.py` を使用します：

```sh
idf.py -B build-seeed-respeaker-xvf3800 -DIDF_TARGET=esp32s3 -DSDKCONFIG=build-seeed-respeaker-xvf3800/sdkconfig -DSDKCONFIG_DEFAULTS="sdkconfig.defaults;devices/sdkconfig.seeed-respeaker-xvf3800" -p COM8 flash
```

`COM8` を XIAO のポートに置き換えます。書き込み時に接続できない場合は、**BOOT** を押したまま **RESET** を押し、**BOOT** を離してから再試行してください。ポートを使用中のシリアルモニターはすべて閉じてください。

> **注：** 再書き込みしても、ペアリング情報と Wi-Fi 認証情報は NVS に保持されます。`idf.py erase-flash` を実行すると消去されます。

モニターを開きます：

```sh
tools/board.sh seeed-respeaker-xvf3800 monitor COM8
```

または：

```sh
idf.py -B build-seeed-respeaker-xvf3800 -p COM8 monitor
```

モニターを終了するには `Ctrl+]` を押します。

## ペアリングとテスト

1. reSpeaker の電源を入れます。リングが**オレンジ色**でゆっくり明滅し、XIAO が BLE アドバタイズ中であることを示します。
2. Muse アプリで **Settings → Devices** を開き、**Add device** をタップします。
3. **`MuseGadget-xvf3800-XXXXXX`** を選択します。
4. アプリに求められたら、**XIAO の BOOT ボタンを押して**ペアリングを確定します。
5. **2.4 GHz** の Wi-Fi ネットワークを選択し、パスワードを入力します。
6. Wi-Fi とセッションの接続中はリングが**青色**になり、接続されると数秒間**緑色**になってから消灯します。

> **注：** XIAO の銀色のラベルを手前に向け、USB-C を上にしたとき、BOOT は USB-C の右側にある **B** と記された小さなボタンです。**R** は ESP32 をリセットします。

デバイスが表示されない場合：

- **Allow community devices** がオンになっていることを確認します。
- スマートフォンの Bluetooth がオンで、ガジェットの電源が入っていることを確認します。
- シリアルログに `advertising as MuseGadget-xvf3800-XXXXXX` があるか確認します。
- BOOT を 5 秒間押し続けて古いペアリング情報と Wi-Fi 情報を消去し、再試行します。

### アプリ側の設定

- **音量：** Muse アプリのガジェットの音量コントロールを使用します（または Muse に設定を依頼します）。0% でミュート、100% で最大音量になります。
- **応答：** 標準ビルドではアプリにテキストで表示されます。
- **開発者モード：** テスト中はオンのままにできます。

## ガジェットの使用

### 音声メモを送信する

1. XIAO の BOOT ボタンを少なくとも約 0.5 秒間**押し続けます**。
2. 話します。
3. **離す**と送信されます。

タップ（約 0.3 秒未満で離す）ではメモは送信されません。Link のみのビルドでは無視され、`CONFIG_MUSE_REALTIME_VOICE` を有効にしたビルドでは代わりに通話が開始されます。話し終わるまで押し続けてください。

想定されるログの流れ：

```text
link.voice: recorded 4.4s
muse_chat_session: voice note: 4.42s, 188834 byte request
muse_chat_session: chat/stream ack: user message 036f9b79-...
muse_chat_session: timing (ms after release): sent +3 ack +1175 text +12780 done +13721
```

応答テキストは Muse アプリに表示されます。標準ビルドでは応答中にスピーカーから音は出ません。`link.voice: reply: … of speech` は音声ではなく、読み上げのペースに合わせた無音をカウントします。

### オプションのライブ通話

標準の Link のみのビルドにはライブ音声通話は含まれません。`CONFIG_MUSE_REALTIME_VOICE` を有効にしてビルドした場合：

- タップ（約 0.3 秒以内に離す）で通話を開始します。
- もう一度タップすると通話を終了します。
- この移植版では検証済みの AEC 再生参照経路が確認されていないため、通話は半二重です。

### ミュート、リセット、音量

| 操作部 | 動作 |
|---|---|
| **Mute**（reSpeaker 上） | マイクをミュートします。ミュート中も BOOT はセットアップ用として機能します。 |
| **BOOT を 5 秒間長押し** | ペアリング情報と Wi-Fi 情報を消去します。 |
| **音量 0～100%** | Muse アプリで設定します。0% で DAC がミュートされます。 |
| **BOOT** | 押し続けて録音し、離すと送信します。 |
| **Grove ボタン**（オプション） | ボタンのオプションを設定すると BOOT と同じ動作をします。 |

### ステータスを確認する

**リング：**

| リング | 意味 |
|---|---|
| オレンジ色、ゆっくり明滅 | BLE アドバタイズ中、セットアップ待ち |
| 青色、ゆっくり明滅 | Wi-Fi または Muse セッションの接続中 |
| 緑色（数秒間） | 接続済み |
| 消灯 | 接続済みで待機中 |
| 黄色、点滅 | 接続切断または VM 切り替え中 |
| 赤色、点滅 | エラー |

**アプリ：** **Settings → Devices** にデバイスがオンラインと表示され、チャットに応答が表示されます。

**シリアル：** 正常な起動と接続は次のように表示されます：

```text
link.main: Muse Gadget starting
link.xvf3800: XVF3800 firmware 1.0.9; 16 kHz I2S slave, ESP32 is master
link.led: LED status ready: XVF3800 12-LED ring (I2C 0x2c)
link.voice: ready
link.ble: advertising as MuseGadget-xvf3800-XXXXXX
link.heartbeat: hb t=... setup=done wifi=up ws=up
```

ハートビートの `wifi=up ws=up` は、Wi-Fi 接続と Muse セッションの両方が確立されていることを意味します。

### 制限事項

- 1 台の実機で、ペアリングと Wi-Fi 接続、リングのステータス色、長押し録音、タップによる通話開始と終了を検証しました。
- 録音中のミュート、音量の全範囲、長時間待機後の再接続は再確認していません。
- AEC は保証されていないため、通話は半二重のままです。
- 標準ビルドでは応答を音声で読み上げません。スピーカーは通話とオプションの TTS パッチで使用されます。
- ドライバーは左の I2S スロットから取り込みます。ファームウェア 1.0.7 以降では、両方のスロットに ASR ビーム 0 が出力されます。
- ドライバーは XMOS のリセット、出力経路の書き換え、XMOS 設定の保存を行いません。

## オプション：音声による応答（TTS）

アップストリームの `main` ファームウェアは応答を音声で読み上げ**ません**。Muse のテキストはアプリに表示され、スピーカーは読み上げのペースに合わせて無音を再生します。音声による応答はオプションのパッチで、[PR #593](https://github.com/facebookincubator/muse-gadget-sdk/pull/593) でアップストリームに提案されています。この PR は未完了で、現在 `main` と競合しているため、標準ガイドの一部ではなく、個人用ビルドの追加機能として扱ってください。

TTS パッチを適用したファームウェア（例えば、`main` にパッチを追加したフォーク）をビルドする場合は、**ビルド用**の `sdkconfig` で TTS オプションを設定します：

```ini
CONFIG_MUSE_TTS_ENABLE=y
CONFIG_MUSE_TTS_URL="https://tts.us.assemblyai.com/v1/openai/audio/speech"
CONFIG_MUSE_TTS_MODEL="assemblyai-tts-en"
CONFIG_MUSE_TTS_VOICE="alloy"
CONFIG_MUSE_TTS_RESPONSE_FORMAT="mp3"
CONFIG_MUSE_TTS_MAX_CHARS=800
CONFIG_MUSE_TTS_TIMEOUT_MS=15000
CONFIG_MUSE_TTS_API_KEY="YOUR_ASSEMBLYAI_KEY"
```

Groq を使用する場合（Orpheus、入力は 200 文字まで）：

```ini
CONFIG_MUSE_TTS_URL="https://api.groq.com/openai/v1/audio/speech"
CONFIG_MUSE_TTS_MODEL="canopylabs/orpheus-v1-english"
CONFIG_MUSE_TTS_VOICE="hannah"
CONFIG_MUSE_TTS_RESPONSE_FORMAT="wav"
CONFIG_MUSE_TTS_MAX_CHARS=200
CONFIG_MUSE_TTS_API_KEY="gsk_..."
```

> **注：**
> - スマートフォンアプリには TTS プロバイダーの設定はありません。TTS はすべてファームウェア側で処理されます。
> - AssemblyAI のキーは 32 文字で、`gsk_` では始まりません。
> - TTS キーは Git の追跡対象外であるビルド用 `sdkconfig` に保存されます。コミットしないでください。
> - `CONFIG_MUSE_TTS_*` オプションは標準の `main` には存在せず、オプションのパッチによって追加されます。

## トラブルシューティング

| 症状 | 確認事項 |
|---|---|
| **COM ポートがない** | USB **データ**ケーブルを使用し、BOOT を押したまま RESET を押して BOOT を離します。デバイスマネージャー / `lsusb` を確認します。 |
| **ESP-IDF でビルドに失敗する** | **v6.0.3** を使用します。ヘッダーが見つからないというエラーは、通常 IDF のバージョンが間違っていることを意味します。 |
| **リングが消灯したまま** | GPIO5/6 の I2C と、ログの `LED status ready: XVF3800 12-LED ring` を確認します。 |
| **ペアリングできない** | **Allow community devices** をオンにし、2.4 GHz Wi-Fi とビルド内の有効な SDK トークンを確認して、BOOT を押して確定します。 |
| **`send failed (8235 bytes)` でメモの送信に失敗する** | PR #612 を含む `main` に更新します（`CONFIG_LWIP_TCP_MSS=1200`）。 |
| **`disconnect: server went quiet`** | スマートフォンのホットスポットまたは通信事業者の NAT によって通信が切断されました。#612 のプローブは応答処理の前に再接続しますが、アップロード中に切断されると、その処理は失敗する可能性があります。再試行してください。 |
| **`/voice/realtime` が 404 を返す** | お使いの Muse VM / アカウントではライブ通話が有効になっていません。これはサーバー側の問題であり、ファームウェアの不具合ではありません。 |
| **応答の音声が出ない** | 標準ビルドでは想定どおりの動作です。応答はテキストで表示されます。スピーカーは通話とオプションの TTS パッチで使用されます。 |
| **まったく音が出ない** | JST スピーカーをしっかり接続し、アンプ（`X0D31` がローでオン）、音量、ログの `XVF3800 firmware 1.0.9` を確認します。 |
| **TTS の音声が出ない**（TTS ビルドのみ） | ログの `TTS: N chars`、API キー、ネットワークから TTS ホストに到達できるかを確認します。 |
| **マイクの音声が入らない** | XVF3800 で 1.0.9 の I2S スレーブイメージが動作していることを確認します。取り込みには左スロットを使用します。ファームウェア 1.0.7 以降では両方に ASR ビーム 0 が出力されます。それでも音声が入らない場合は、`voice_board_xvf3800.c` でもう一方のスロット（`s_raw[2 * i + 1]`）を試してください。 |
| **音量が 0 のまま** | Muse アプリで設定します。NVS に 0 が保存されていると、再起動後も DAC はミュートされたままになります。 |
| **ボタンが検出されない** | オーバーレイは GPIO0 の XIAO BOOT をアクティブローで使用します。アクティブハイのモジュールでは `CONFIG_HOMEHUB_BUTTON_ACTIVE_HIGH` を設定し、GPIO から電源を供給する場合は `CONFIG_HOMEHUB_BUTTON_POWER_GPIO` も設定します。 |

## セキュリティに関する注意事項

- SDK トークンはファームウェアイメージに埋め込まれています。漏洩した場合は、[gadgets.muse.ai/settings/sdk-tokens](https://gadgets.muse.ai/settings/sdk-tokens) で無効化し、新しいトークンに置き換えてください。トークンを含むビルドディレクトリは絶対に共有しないでください。
- `build-*/sdkconfig` や TTS API キーをコミットしないでください。
- コミュニティペアリングにはメーカーによる認証がなく、能動的な中間者攻撃を防ぐことはできません。信頼できるネットワークでペアリングしてください。
- セキュアブートとフラッシュ暗号化は**無効**のままなので、ボードに自由にファームウェアを書き直せます。eFuse に書き込む意図がない限り、これらを有効にしないでください。
- NVS 暗号化（`CONFIG_HOMEHUB_NVS_ENCRYPTION`）の使用を推奨します。キーは eFuse の HMAC キーから自動的に導出されます。認証情報を保存する前に使用するかどうかを決めてください。
- セキュアブートを使用していない場合は、`CONFIG_HOMEHUB_PAIRING_EFUSE_AUTH` を有効にしないでください。

## リソース

- **Muse Gadget SDK（アップストリーム）：** [facebookincubator/muse-gadget-sdk](https://github.com/facebookincubator/muse-gadget-sdk)
- **XVF3800 デバイスガイド（アップストリーム）：** [seeed-respeaker-xvf3800.md](https://github.com/facebookincubator/muse-gadget-sdk/blob/main/esp32/devices/seeed-respeaker-xvf3800.md)
- **PR #592 — XVF3800 移植：** [pull/592](https://github.com/facebookincubator/muse-gadget-sdk/pull/592)
- **PR #612 — MSS と生存確認の修正：** [pull/612](https://github.com/facebookincubator/muse-gadget-sdk/pull/612)
- **PR #593 — オプションの TTS：** [pull/593](https://github.com/facebookincubator/muse-gadget-sdk/pull/593)
- **reSpeaker XVF3800 + XIAO 入門ガイド：** [wiki.seeedstudio.com/respeaker_xvf3800_xiao_getting_started](https://wiki.seeedstudio.com/ja/respeaker_xvf3800_xiao_getting_started/)
- **XMOS ファームウェアと DFU ガイド：** [reSpeaker_XVF3800_USB_4MIC_ARRAY](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY)
- **I2S 再生と録音：** [wiki.seeedstudio.com/respeaker_xvf3800_xiao_i2s](https://wiki.seeedstudio.com/ja/respeaker_xvf3800_xiao_i2s/)
- **I2C 制御リスト：** [wiki.seeedstudio.com/respeaker_xvf_3800_i2c_list](https://wiki.seeedstudio.com/ja/respeaker_xvf_3800_i2c_list/)
- **AssemblyAI TTS API：** [AssemblyAI HTTP TTS リファレンス](https://www.assemblyai.com/docs/tts/api-reference/http-api/create-speech-openai)
- **Groq 音声合成：** [Groq TTS ドキュメント](https://console.groq.com/docs/text-to-speech)
- **Muse SDK トークン：** [gadgets.muse.ai/settings/sdk-tokens](https://gadgets.muse.ai/settings/sdk-tokens)
- **Muse Gadgets Discord：** [discord.gg/3bhjCkZdd6](https://discord.gg/3bhjCkZdd6)

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
