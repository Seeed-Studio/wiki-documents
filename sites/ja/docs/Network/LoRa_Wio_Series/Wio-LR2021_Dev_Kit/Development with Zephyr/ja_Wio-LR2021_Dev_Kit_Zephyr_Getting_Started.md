---
description: Wio-LR2021 Dev Kit 用の Zephyr ワークスペースをセットアップし、SDK をインストールして、最初のサンプルをビルド、書き込み、実行します。
title: Wio-LR2021 Dev Kit で Zephyr を使って開発する
keywords:
  - Wio-LR2021
  - Zephyr
  - ESP32-S3
  - LR2021
  - west
  - ツールチェーン
  - LoRaWAN
image: https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/1-100038329-Wio-LR2021-Dev-Kit.webp
slug: /wio_lr2021_dev_kit_zephyr_getting_started
sku: 100038329
type: project
sidebar_position: 1
toc_max_heading_level: 4
last_update:
  date: 11/26/2026
  author: David Du
createdAt: '2026-11-26'
updatedAt: '2026-11-26'
url: https://wiki.seeedstudio.com/ja/wio_lr2021_dev_kit_zephyr_getting_started
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Wio-LR2021 Dev Kit で Zephyr を使って開発する

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/Zephyr_color-13.png" style={{width:400, height:'auto'}}/>
</div>

## はじめに

Wio-LR2021 Dev Kit は、**ESP32-S3** と **Semtech LR2021** サブ GHz トランシーバーを組み合わせています。このボード用の Zephyr リポジトリは、ツリー外の `BOARD` 定義、カメラとオーディオ用の HAT の `SHIELD`、およびビルド、書き込み、検証が可能な複数のサンプルアプリケーションを、通常の west ワークスペースとしてまとめています。

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/DavidDu-Seeed/wio-lr2021-dev-kit-zephyr" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}>GitHub からダウンロード</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-0.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

<br />

Zephyr の経験は必要ありませんが、C、コマンドライン、はんだ付け不要の開発キットに慣れていることが望まれます。このページでは、空のフォルダーからボードの起動までを説明します。サンプルについては、以下の2つの関連ページで説明しています。

- [Zephyr 周辺機器サンプル](/ja/wio_lr2021_dev_kit_zephyr_peripheral_samples)：ボードのセルフテスト、OLED と LVGL、Grove センサー、カメラビューアー。
- [Zephyr 無線サンプル](/ja/wio_lr2021_dev_kit_zephyr_radio_samples)：LR2021 の移植テスト、FLRC リンクテスト、LoRaWAN アップリンク。

:::note
ここで使用するのはすべて標準のアップストリーム Zephyr です。ベンダーによるフォークや非公開の SDK はありません。ボードサポートは通常のツリー外ボードであり、サンプルは通常の Zephyr アプリケーションです。
:::

## 準備

| 項目 | 備考 |
| --- | --- |
| Wio-LR2021 Dev Kit | LR2021 トランシーバーを搭載した ESP32-S3 メインボード |
| USB-C データケーブル | 給電だけでなくデータ通信に対応している必要があります |
| サブ GHz アンテナ | `SUB-1G` コネクターにねじ込みます。無線サンプルを実行する前に取り付けてください |
| Media Hat（オプション） | メディアサンプルにのみ必要です |
| Grove SHT40（オプション） | Grove サンプルにのみ必要です |
| LoRaWAN ゲートウェイ（オプション） | アップリンクサンプルにのみ必要です |

ソフトウェア側では、**Git**、**CMake**、**Ninja**、**dtc**、**Python 3.10 以降**、および約 5 GB のディスク容量が必要です。macOS、Linux、WSL2 に対応しています。ビルドには POSIX シェルを前提とするホストツールを使用するため、Windows ネイティブ環境には対応していません。

:::caution
LR2021 はアンテナを接続せずに送信すると損傷するおそれがあります。無線サンプルを書き込むか実行する前に、サブ GHz アンテナを `SUB-1G` コネクターにねじ込み、最初のテストではボードをゲートウェイのアンテナから離してください。このチュートリアルでは `LR-2.4G` コネクターを使用しませんが、2.4 GHz チャネルを使用するアプリケーションを実行する前には、対応するアンテナが接続されていることも確認してください。
:::

## Zephyr ワークスペースの概要

チェックアウトした環境は、Zephyr プロジェクトの *T2 スタートポロジー*を持つ **west ワークスペース**です。マニフェストリポジトリ `wio-lr2021-dev-kit-zephyr/` にはボード定義、シールド、サンプルが格納され、他の各リポジトリの取得元とチェックアウトするリビジョンが記述されています。

```text
wio-lr2021-workspace/             west workspace root
├── wio-lr2021-dev-kit-zephyr/    ★ manifest repository, the one you clone and edit
│   └── west.yml                  pins zephyr v4.4.0, usp_zephyr v1.0.0, usp v1.0.0
├── zephyr/                       ┐
├── usp_zephyr/                   ├ cloned by `west update` from those pins
├── modules/lib/usp/              ┘
└── modules/...                   other imported modules
```

`west init` はそのマニフェストを読み取り、`west update` は固定された各プロジェクトをその隣にクローンまたはチェックアウトします。これらのアップストリームツリーを編集したり、自分のリポジトリにコピーしたりする必要はありません。

| プロジェクト | パス | バージョン | 用途 |
| --- | --- | --- | --- |
| `zephyr` | `zephyr/` | v4.4.0 | RTOS、ドライバー、デバイスツリー、LVGL、ネットワークスタック |
| `usp_zephyr` | `usp_zephyr/` | v1.0.0 | Zephyr 用 Semtech USP：LR2021 ドライバー、LoRa Basics Modem、RAC API、シールド |
| `usp` | `modules/lib/usp/` | v1.0.0 | `usp_zephyr` を通じて使用する LoRa Basics Modem ライブラリ |
| `mcuboot` | `bootloader/mcuboot/` | Zephyr により固定 | ブートローダーのソース。このサンプルでは使用しません |
| Espressif HAL | `modules/hal/` | Zephyr により固定 | SoC サポート、Wi-Fi および Bluetooth のバイナリ |

マニフェストはこのワークスペースに必要なモジュール（`hal_espressif`、`hal_xtensa`、`mcuboot`、`mbedtls`、`tf-psa-crypto`、`tinycrypt`、`lvgl`、`hostap`、`lora-basics-modem`）のみをインポートするため、ツリーは小さく保たれます。他のモジュールが必要な場合は、リポジトリの対応するメタデータとともに `west.yml` に追加できます。

```text
manifest:
  projects:
    - name: zephyr
      url: https://github.com/zephyrproject-rtos/zephyr
      revision: v4.4.0
      import:
        name-allowlist:
          - hal_espressif
          - hal_xtensa
          - mcuboot
          - mbedtls
          - tf-psa-crypto
          - tinycrypt
          - lvgl
          - hostap
          - lora-basics-modem
          ...     <--- Add the modules you need starting with '- '
```

`west update` の実行後、フォルダーは次のようになります。

```text
wio-lr2021-workspace/                  # west workspace root
├── .west/config                       # manifest path, Zephyr base, build options
├── .venv/                             # Python virtual environment (not in git)
├── wio-lr2021-dev-kit-zephyr/         # ★ the manifest repository you edit
│   ├── west.yml                       # workspace manifest
│   ├── boards/
│   │   ├── seeed/wio_lr2021_dev_kit/  # out-of-tree board definition
│   │   │   ├── board.yml
│   │   │   ├── wio_lr2021_dev_kit_procpu.dts
│   │   │   ├── wio_lr2021_dev_kit-pinctrl.dtsi
│   │   │   ├── wio_lr2021_dev_kit_procpu_defconfig
│   │   │   ├── wio_lr2021_dev_kit_appcpu.dts      # second core, peripherals stripped
│   │   │   ├── board.cmake                        # west flash via OpenOCD
│   │   │   └── support/openocd.cfg
│   │   └── shields/seeed_wio_lr2021_dev_kit_media_hat/
│   │       ├── shield.yml
│   │       └── seeed_wio_lr2021_dev_kit_media_hat.overlay
│   ├── wio_lr2021_dev_kit_test/       # board self-test
│   ├── wio_lr2021_dev_kit_display_test/
│   ├── wio_lr2021_dev_kit_grove_test/
│   ├── wio_lr2021_dev_kit_camera_test/
│   ├── wio_lr2021_dev_kit_RF_test/
│   ├── wio_lr2021_dev_kit_flrc_test/
│   └── wio_lr2021_dev_kit_lorawan_uplink/
├── zephyr/                            # Zephyr v4.4.0
├── bootloader/mcuboot/
├── modules/
│   ├── hal/{espressif,xtensa}/
│   ├── crypto/{mbedtls,tf-psa-crypto}/
│   └── lib/{gui/lvgl,hostap,lora-basics-modem,usp}/
└── usp_zephyr/                        # Semtech USP for Zephyr
```

各アプリケーションフォルダーは同じ構成です。`CMakeLists.txt`、`prj.conf`、`README.md`、`src/` があり、デバイスツリーノードを追加する必要がある場合は、オプションの `boards/wio_lr2021_dev_kit_esp32s3_procpu.overlay` も含まれます。

### ビルドの構成

Zephyr のビルドは、4つの独立したレイヤーを統合して構成されます。どのレイヤーが何を担当するかを知っておくと、後で時間を節約できます。

| レイヤー | 配置場所 | 提供するもの |
| --- | --- | --- |
| ボード | `wio-lr2021-dev-kit-zephyr/boards/seeed/wio_lr2021_dev_kit/` | ピン、バス、レギュレーター、エイリアス、コンソール、フラッシュレイアウト |
| シールド | `wio-lr2021-dev-kit-zephyr/boards/shields/seeed_wio_lr2021_dev_kit_media_hat/` | カメラ、オーディオ、シールドの電源ライン |
| アプリケーションのデバイスツリー | `<app>/boards/*.overlay` | `i2c1` など、このサンプルだけが必要とするノード |
| アプリケーション設定 | `<app>/prj.conf` と `<app>/Kconfig` | コンパイルに含めるドライバーとライブラリ |

見落としやすい点が2つあります。

- このボードは**ツリー外**にあります（デバイスツリーはまだ Zephyr のメインラインにマージされていません）。そのため、すべてのビルドで `-DBOARD_ROOT=../` が必要です（アプリケーションフォルダーからの相対パスで、`wio-lr2021-dev-kit-zephyr/` を指します）。これがないと、CMake はボードが存在しないと報告します。
- ボードターゲットには2つの修飾子があります。ハードウェアにアクセスする場合は `wio_lr2021_dev_kit/esp32s3/procpu` を使用してください。`appcpu` には周辺機器がなく、2つ目のコア専用です。

## 環境のセットアップ

### ビルドの前提条件をインストールする

<Tabs>
<TabItem value="macos" label="macOS" default>

```bash
brew install cmake ninja dtc gperf python3 git
```

</TabItem>
<TabItem value="ubuntu" label="Ubuntu 22.04 以降">

```bash
sudo apt update
sudo apt install --no-install-recommends git cmake ninja-build gperf \
  device-tree-compiler python3-dev python3-venv python3-pip wget xz-utils
```

</TabItem>
<TabItem value="windows" label="Windows">

Ubuntu 24.04 を使用する WSL2 をインストールし、WSL シェル内で Ubuntu 向けの手順に従ってください。Zephyr は Windows ネイティブ環境でのビルドに対応していません。

</TabItem>
</Tabs>

### ワークスペースをクローンして初期化する

```bash
mkdir wio-lr2021-workspace
cd wio-lr2021-workspace
git clone github.com/DavidDu-Seeed/wio-lr2021-dev-kit-zephyr
```

ワークスペースのルートには、クローン、モジュール、仮想環境のみを配置します。`west` 自体が Python 環境内にあるため、次にその環境を作成します：

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install --upgrade pip west
```

次に、マニフェストを使ってワークスペースの残りを取得します：

```bash
west init -l wio-lr2021-dev-kit-zephyr
west update
pip install -r zephyr/scripts/requirements.txt
```

`west init -l wio-lr2021-dev-kit-zephyr` は、クローンをその親に既に存在するワークスペースのマニフェストリポジトリとして登録するため、この手順では URL は不要です。続いて `west update` が Zephyr v4.4.0、Semtech モジュール、およびインポートされたすべてのモジュールをクローンします。初回実行には 5～10 分かかることがあります。

:::tip
新しいシェルを開くたびに `.venv/bin/west` を使用するか、`.venv` を再度有効にしてください。Espressif のビルドシステムは `PATH` 内で `esptool` を探すため、環境が無効な場合は `esptool>=5.0.2 not found in PATH` と表示して停止します。
:::

### Zephyr SDK をインストールする

SDK には Xtensa クロスコンパイラとホストツールが含まれています。ESP32-S3 ツールチェーンのみをインストールすると、ダウンロードサイズを数ギガバイトではなく数百メガバイトに抑えられます：

```bash
west sdk install -t xtensa-espressif_esp32s3_zephyr-elf
```

SDK は `~/zephyr-sdk-<version>` にインストールされます。これは Zephyr がデフォルトで検索する場所です。別の場所にインストールする場合は、パスをエクスポートするか、ビルドのたびに指定してください：

```bash
export ZEPHYR_SDK_INSTALL_DIR=/opt/zephyr-sdk-1.0.1
```

### Espressif の Wi-Fi バイナリを取得する

カメラのサンプルは Wi-Fi アクセスポイントを動作させます。Espressif は Wi-Fi ファームウェアをビルド済みライブラリとして提供しています：

```bash
west blobs fetch hal_espressif
```

:::note
ほかのサンプルにはこのバイナリは不要です。一度取得すれば、ワークスペース全体で使用できます。
:::

### ワークスペースを確認する

```bash
west topdir
west list
```

`west topdir` はワークスペースのルートを表示し、`west list` はすべてのプロジェクトとそのリビジョンを表示します。

## ビルド、書き込み、出力の確認

すべてのサンプルは同じ方法でビルドして書き込みます。この例では、アプリケーションの `wio_lr2021_dev_kit_test` ディレクトリからボードのセルフテストをビルドします：

```bash
cd wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_test
west build -p always -d build_test -b wio_lr2021_dev_kit/esp32s3/procpu -- -DBOARD_ROOT=../
west flash
```

| フラグ | 指定する理由 |
| --- | --- |
| `-p always` | 最初にビルドフォルダを消去し、設定変更後に古いデバイスツリーが残らないようにします |
| `-d build_test` | サンプルごとにビルドフォルダを分けます。指定しない場合はすべて `./build` に出力されます |
| `-DBOARD_ROOT=../` | ツリー外のボードの場所を、アプリケーションフォルダからの相対パスで CMake に指定します |
| `-b wio_lr2021_dev_kit/esp32s3/procpu` | ボードとメインコアを選択します |

:::note
Semtech の `usp_zephyr` モジュールには LR2021 用の独自のデバイスツリーが含まれていますが、このワークスペースではそのレイヤーを意図的に無効にしています。理由は次の節で説明します。
:::

`west flash` は ESP32-S3 の USB-JTAG インターフェース経由で Espressif OpenOCD を使用するため、ボタン操作は不要です。コンソールにも同じ USB ケーブルを使用します。ポートを **115200 ボー、データビット 8、パリティなし、ストップビット 1** で開いてください。

```bash
# macOS
screen /dev/tty.usbmodem* 115200
# Linux
picocom -b 115200 /dev/ttyACM0
```

セルフテストは各チェックの結果を 1 行ずつ表示し、最後に概要を表示します。正常なボードでは次のように表示されます：

```console
*** Booting Zephyr OS build v4.4.0 ***
[00:00:00.320,000] <inf> board_test: Wio-LR2021 Dev Kit board test
[00:00:00.321,000] <inf> board_test: --- I2C0 bus, PCA9535 expander and SH1106 OLED ---
[00:00:00.322,000] <inf> board_test:   [PASS] I2C0 controller is ready
[00:00:00.331,000] <inf> board_test:   I2C scan found 2 device(s)
[00:00:00.332,000] <inf> board_test:     0x3d
[00:00:00.332,000] <inf> board_test:   [PASS] SH1106 OLED answers
...
[00:00:05.481,000] <inf> board_test: --- SPI2 bus and LR2021 transceiver ---
[00:00:05.492,000] <inf> board_test:   [PASS] GetVersion command completed
[00:00:05.492,000] <inf> board_test:   LR2021 firmware version: 1.24
[00:00:05.495,000] <inf> board_test: ================ TEST SUMMARY ================
[00:00:05.496,000] <inf> board_test:   I2C0 bus     : PASS
[00:00:05.496,000] <inf> board_test:   User LED     : PASS
[00:00:05.497,000] <inf> board_test:   Buttons      : PASS
[00:00:05.497,000] <inf> board_test:   SPI2 bus     : PASS
[00:00:05.498,000] <inf> board_test:   25 checks, 0 failed
```

:::caution
ログが `Booting Zephyr` の後で止まる場合、ファームウェアは動作していますが、コンソールポートが間違っています。ポートを使用できるプログラムは一度に 1 つだけなので、まずほかのシリアルターミナルを閉じてください。
:::

### Semtech シールドを無効にする理由

`usp_zephyr` モジュールは Semtech のアップストリーム統合であり、LR2021 用の独自のデバイスツリーが含まれています。`semtech_wio_lr2021` シールドは XIAO SPI コネクタ上に `lora@0` ノードを配置し、`zephyr,lorawan-transceiver` の chosen ノードを設定します。この定義は、トランシーバーが専用のリセット、ビジー、割り込みピンを備えて `spi2` 上に配置され、ボードのデバイスツリー自体がノードを定義するこのボードには適合しません。

そのため、このワークスペースでは、アップストリームにはない次の 2 つのローカル変更によって、モジュールのボードおよびシールドレイヤーを無効にしています：

| 変更 | ファイル | 効果 |
| --- | --- | --- |
| `board_root` をコメントアウト | `usp_zephyr/zephyr/module.yml` | Zephyr がモジュール内のボードやシールドをスキャンしなくなります |
| `boards/` を `boards.bak/` に名前変更 | `usp_zephyr/` | シールドと XIAO nRF54L15 ボードはビルド対象から外れますが、引き続き参照できます |

`dts_root: .` は意図的に有効のままにしています。シールドの DTS ファイルだけが除外され、モジュールはボードのデバイスツリーに必要なバインディング（`semtech,lr2021`、`semtech,lr20xx-dios`）を引き続き提供します。

次の 2 点に注意してください：

- ボードターゲットのみを指定してください。シールドは登録されなくなっているため、`-DSHIELD=semtech_wio_lr2021` を追加すると、設定ステップが `Invalid SHIELD; see above.` と表示して停止します。
- `usp_zephyr/samples/usp/` 内のサンプルは、そのシールドを使用する `xiao_nrf54l15` 向けに作成されているため、README のコマンドはここでは使用できません。代わりに `wio-lr2021-dev-kit-zephyr/` 内のアプリケーションを使用します。これらには独自のデバイスツリーオーバーレイが含まれています。

:::caution
モジュールを再取得またはリセットすると（`west update`、または `usp_zephyr` 内での新たな `git checkout`）、両方のファイルが元に戻るため、リセットした場合は 2 つの変更を再度適用してください。
:::

## アプリケーションの概要

| アプリケーション | 検証内容 | 追加のビルド引数 |
| --- | --- | --- |
| `wio_lr2021_dev_kit_test` | ボードの初期動作確認：I2C、エキスパンダー、OLED、LED、ボタン、LR2021 のバージョン | なし |
| `wio_lr2021_dev_kit_display_test` | SH1106 フレームバッファー、6 種類のテストパターン、LVGL ウィジェット | なし |
| `wio_lr2021_dev_kit_grove_test` | Grove 電源ライン、I2C1 スキャン、SHT40 サンプリング | なし |
| `wio_lr2021_dev_kit_camera_test` | GC2145 キャプチャ、Wi-Fi アクセスポイント、ブラウザービューアー | `-DSHIELD=seeed_wio_lr2021_dev_kit_media_hat` |
| `wio_lr2021_dev_kit_RF_test` | LR2021 の SPI、IRQ、タイマー、送信および受信経路 | なし |
| `wio_lr2021_dev_kit_flrc_test` | 2 台のボード間の FLRC リンク、PER および BER モード | 受信側には `-DEXTRA_CONF_FILE=rx.conf` |
| `wio_lr2021_dev_kit_lorawan_uplink` | OTAA 参加と LoRa Basics Modem を介した定期的なアップリンク | `boards/user_keys.overlay.local` 内の認証情報 |

この順序で実行してください。各サンプルはボードを既知の状態に保ち、無線サンプルはバスと IRQ の経路がセルフテストで検証済みであることを前提としています。

## トラブルシューティング

**Q1: CMake がボードを見つけられない**

通常の原因は、`-DBOARD_ROOT` の指定漏れまたは指定場所の誤りです。このパスは**アプリケーションフォルダ**からの相対パスである必要があります。そのため、`wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_test` からの `../` は、`boards/` を含む `wio-lr2021-dev-kit-zephyr/` を指します。別のディレクトリからビルドを実行したり、引数を省略したりすると、`Board "wio_lr2021_dev_kit" not found` が表示されます。

**Q2: ビルドが「esptool>=5.0.2 not found in PATH」と表示して停止する**

ビルド前に仮想環境を有効にしてください：

```bash
source .venv/bin/activate
```

このチェックは Espressif SoC の CMake コード内で実行されるため、`esptool` が `PATH` にない場合は `.venv/bin/west` を直接呼び出すだけでは不十分です。

**Q3: 「west update」が Git エラーで停止する**

Semtech のプロジェクトは Git サブモジュールを使用しています。取得途中のプロジェクトを削除して再試行してください：

```bash
rm -rf usp_zephyr modules/lib/usp
west update
```

ネットワークのタイムアウトが原因の場合は、`west update --narrow -o=--depth=1` で再試行し、浅いクローンを取得してください。

**Q4: 「west flash」がデバッガーを開けない**

USB ケーブルがデータ通信に対応していることを確認し、ボードを手動でダウンロードモードにします。**BOOT** を押したまま **RESET** を押して離し、**BOOT** を離してから、`west flash` を再実行してください。Linux でポートに root しか書き込めない場合は、ESP32-S3 USB-JTAG デバイス用の udev ルールを追加してください。

**Q5: コンソールに何も表示されない、または文字化けする**

次の 3 点を確認してください。ポートが macOS では `/dev/tty.usbmodem*`、Linux では `/dev/ttyACM*` に一致していること、ターミナルが 115200 ボーおよび 8N1 に設定されていること、ほかのプログラムがポートを使用していないことです。書き込み直後のボードは自動的に再起動するため、`west flash` の後にターミナルを再度開いてください。

**Q6: Zephyr がツールチェーンを検出できなかったと報告する**

SDK が Zephyr の想定する場所にありません。`west sdk list` を実行してインストール済みの SDK を確認し、場所を明示的に指定してください：

```bash
west build ... -- -DBOARD_ROOT=../ -DZEPHYR_SDK_INSTALL_DIR=/path/to/zephyr-sdk-1.0.1
```

## リソース

- 🔗 [Wio-LR2021 Dev Kit 用 Zephyr ワークスペース](https://github.com/DavidDu-Seeed/wio-lr2021-dev-kit-zephyr)
- 🔗 [Zephyr Project ドキュメント](https://docs.zephyrproject.org/latest/)
- 🔗 [Zephyr SDK リリース](https://github.com/zephyrproject-rtos/sdk-ng/releases)
- 🔗 [Zephyr 用 Semtech USP](https://github.com/Lora-net/usp_zephyr) 



## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。ご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
