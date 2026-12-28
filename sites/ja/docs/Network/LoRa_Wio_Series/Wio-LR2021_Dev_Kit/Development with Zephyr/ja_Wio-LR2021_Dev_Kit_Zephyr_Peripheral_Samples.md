---
description: Wio-LR2021 Dev Kit の Zephyr で動作するボードのセルフテスト、LVGL を使用した SH1106 OLED、Grove SHT40、GC2145 カメラのサンプル。
title: Wio-LR2021 Dev Kit の周辺機器サンプル
keywords:
  - Wio-LR2021
  - Zephyr
  - OLED
  - SH1106
  - LVGL
  - Grove
  - SHT40
  - GC2145
  - カメラ
image: https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/1-100038329-Wio-LR2021-Dev-Kit.webp
slug: /wio_lr2021_dev_kit_zephyr_peripheral_samples
sku: 100038329
type: project
sidebar_position: 2
toc_max_heading_level: 4
last_update:
  date: 11/26/2026
  author: David Du
createdAt: '2026-11-26'
updatedAt: '2026-11-26'
url: https://wiki.seeedstudio.com/ja/wio_lr2021_dev_kit_zephyr_peripheral_samples/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Wio-LR2021 Dev Kit の Zephyr 周辺機器サンプル

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/1-100038329-Wio-LR2021-Dev-Kit.webp" style={{width:600, height:'auto'}}/>
</div>

## はじめに

ワークスペースには、キットの無線以外のハードウェアを動作させるサンプルがいくつか含まれています。具体的には、**ボードのセルフテスト**、**OLED ディスプレイテスト**、**Grove コネクタ**、**カメラテスト**です。各サンプルは独立した Zephyr アプリケーションなので、それぞれ個別にコードを読み、変更し、書き込むことができます。

すべてのサンプルは、ビルド、書き込み、コンソールの確認という同じ手順で実行します。ビルドコマンドは各サンプルに記載しています。各フラグについては、[Zephyr での開発](/ja/wio_lr2021_dev_kit_zephyr_getting_started)を参照してください。

:::tip
サンプルは以下の順序で実行してください。セルフテストでは、他の3つのアプリケーションが使用する I2C と SPI の配線を確認します。
:::

## 1. ボードのセルフテスト

これは新しいボードで最初に実行するアプリケーションです。`buses`、`GPIO expander`、`OLED`、`LED`、両方の `buttons`、`LR2021 transceiver` を確認し、各テストケースの判定結果を出力します。

```bash
cd .../wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_test
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_test -- -DBOARD_ROOT=../
west flash -d build_test
```

ボタンのテストを除き、実行はすべて自動です。ボタンのテストでは、**USER**、**BOOT** の順に押すよう求められます。テスト全体を再実行するには、リセットボタンを押してください。

:::note
このページのコンソール出力例では、行が画面に収まるように Zephyr のプレフィックス（`[00:00:00.320,000] <inf> board_test:`）を省き、メッセージ本文のみを表示しています。
:::

すべての周辺機器が正常に動作していれば、コンソールに次のログが表示されます。

```bash title="Serial Output"
--- I2C0 bus, PCA9535 expander and SH1106 OLED ---
[PASS] I2C0 controller is ready
I2C scan found 2 device(s)
  0x21
  0x3d
[PASS] PCA9535 registers can be written and read back
--- User LED (PCA9535 P06, active low) ---
[PASS] LED reads back as on
...
--- USER (GPIO46) and BOOT (GPIO0) buttons ---
Press and hold the USER button (waiting up to 5000 ms)...
USER button press detected, release it now
--- SPI2 bus and LR2021 transceiver ---
LR2021 firmware version: 1.24
[PASS] Two consecutive GetVersion reads return the same version
================ TEST SUMMARY ================
  25 checks, 0 failed
```

すべてのチェックは1つのヘルパーを通して行われるため、カウンターとログ形式の一貫性が保たれます。

```c title="src/main.c"
static bool check(bool condition, const char *description)
{
	checks_run++;

	if (condition) {
		LOG_INF("  [PASS] %s", description);
	} else {
		checks_failed++;
		LOG_ERR("  [FAIL] %s", description);
	}

	return condition;
}
```

I2C スキャンにドライバーのサポートは必要ありません。長さゼロの書き込みではアドレスバイトのみが転送され、デバイスが応答したかどうかが報告されます。これは SMBus の「クイックコマンド」であり、レジスタにはアクセスしません。

```c title="src/main.c"
static int i2c_probe_addr(uint16_t addr)
{
	return i2c_write(i2c0, NULL, 0, addr);
}
```

:::caution
LR2021 が存在しない場合や SPI バスが停止している場合は、生の `GetVersion` 応答とともに `FAIL` と報告されます。テストでは意図的にバージョンを2回読み取ります。常に `0x00` または `0xFF` が返る場合、無線機が正常なのではなく、バスが短絡またはフローティング状態になっています。
:::

## 2. OLED と LVGL

Wio-LR2021 Dev Kit が使用する OLED は、I2C0 のアドレス `0x3d` に接続された 128x64 の SH1106 パネルです。`ssd1306` ドライバーを使用するため、デバイスツリーのノード名は `ssd1306_128x64` です。また、選択された `zephyr,display` デバイスであるため、ディスプレイアプリケーションは名前を指定せずに検出できます。

```bash
cd .../wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_display_test
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_display -- -DBOARD_ROOT=../
west flash -d build_display
```

アプリケーションは、`device probe`、`blanking`、`six full-frame patterns`、`a LVGL screen`、および **USER** が押されるのを15秒間待つ `visual confirmation` の5つのテストケースを実行します。タイムアウトは失敗ではなく `SKIP` となるため、無人で実行しても完了します。

<div class="table-center">
<iframe width="600" height="350" src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/video/zephyr_oled_test.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

<br />

```bash title="Serial Output"
--- framebuffer patterns ---
[PASS] pattern 3: checkerboard
[PASS] pattern 6: border and cross
--- LVGL ---
[PASS] LVGL width matches the panel
[PASS] label widget created
[PASS] line widget created
--- visual confirmation ---
press the USER button within 15 s to confirm
[PASS] operator confirmed the panel output
```

LVGL のテストケースでは、API の基本的な使い方を簡潔に紹介します。アクティブな画面を取得し、ウィジェットを作成して、LVGL に描画させます。モノクロパネルでは、`CONFIG_LV_COLOR_DEPTH_1` 以外の色設定は必要ありません。

```c title="src/main.c"
screen = lv_screen_active();

label = lv_label_create(screen);
lv_label_set_text(label, "LVGL OK");
lv_obj_set_style_text_color(label, lv_color_white(), 0);

line = lv_line_create(screen);
lv_line_set_points(line, line_points, ARRAY_SIZE(line_points));

/* Run a few refresh cycles so the widgets reach the panel. */
for (int i = 0; i < 5; i++) {
	lv_timer_handler();
	k_msleep(20);
}
```

:::tip
`lv_timer_handler()` は LVGL の内部状態を進めるだけです。これを定期的に呼び出すか、待てない場合は `lv_refr_now(NULL)` を呼び出してください。そうしないと、パネルには前のフレームが表示されたままになります。
:::

## 3. Grove センサー

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/grove_sht40.jpg" style={{width:400, height:'auto'}}/>
</div>

<br />

このサンプルでは **Grove Sensor SHT40** を使用します。Grove コネクタは `GPIO43` と `GPIO44` の **I2C1** です。これらのピンは **UART0** とも共有されているため、ボードのデバイスツリー（DTS）では I2C1 が無効になっており、サンプルではオーバーレイを使って有効にする必要があります。コンソールには USB-JTAG コントローラーを使用するため、UART0 を無効にしても支障はありません。

```c title="boards/wio_lr2021_dev_kit_esp32s3_procpu.overlay"
/ {
	aliases {
		grove-sensor = &grove_sht40;
	};
};

&i2c1 {
	status = "okay";
	clock-frequency = <I2C_BITRATE_STANDARD>;
	pinctrl-0 = <&i2c1_default>;
	pinctrl-names = "default";

	grove_sht40: sht40@44 {
		compatible = "sensirion,sht4x";
		reg = <0x44>;
		repeatability = <2>;
		power-domains = <&grove_power_enable>;
	};
};

&uart0 {
	status = "disabled";
};

&pinctrl {
	i2c1_default: i2c1_default {
		group1 {
			pinmux = <I2C1_SDA_GPIO43>, <I2C1_SCL_GPIO44>;
			bias-pull-up;
			drive-open-drain;
			output-high;
		};
	};
};
```

`grove-sensor` エイリアスにより、アプリケーションは固定の名前でセンサーを検索できます。コネクタには **PCA9535** の出力 `P04` から電力が供給されます。これは `grove_power_enable` レギュレーターとしてモデル化され、電源ドメインとしてセンサーに関連付けられています。レギュレーターコアはドライバーがバスにアクセスする前に電源ラインをオンにするため、アプリケーションが GPIO を直接操作する必要はありません。

```bash
cd .../wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_grove_test
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_grove -- -DBOARD_ROOT=../
west flash -d build_grove
```

セルフテストに合格すると、アプリケーションは2秒ごとに測定します。また、**USER** を押すと、直ちに追加の測定を行います。

```bash title="Serial Output"
--- Grove power rail (PCA9535 P04) ---
[PASS] Grove power rail is enabled
I2C1 scan found 1 device(s)
  0x44
[PASS] CRC-checked sample fetch completed
Temperature: 24.531250 C
Humidity:    41.187500 %RH
Sampling every 2000 ms, press the USER button for an immediate sample
Periodic sample: temperature=24.531250 C, humidity=41.187500 %RH
```

<br />

:::caution
割り込みコンテキストから SHT40 にアクセスしないでください。サンプルのボタンハンドラーは遅延可能なワークアイテムをスケジュールするだけで、接点のチャタリングも除去します。すでに処理待ちの押下は二重にスケジュールされません。
:::

## 4. カメラビューアー

カメラテストのサンプルには、**Media Hat**、シールド、Wi-Fi のバイナリが必要です。`GC2145` から QVGA RGB565 フレームをキャプチャし、Wi-Fi アクセスポイント上で小規模な HTTP サーバーを実行することで、同じネットワーク上の任意のブラウザーからストリームを視聴できます。

```c 
/* you will need the espressif hal blob for this sample */
west blobs fetch hal_espressif  
```

```bash
cd .../wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_camera_test
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_camera -- -DBOARD_ROOT=../ -DSHIELD=seeed_wio_lr2021_dev_kit_media_hat
west flash -d build_camera
```

アプリケーションはまず5つのケースからなるセルフテストを実行し、合格した場合にのみビューアーを起動します。その後、コンソールにアクセスポイントの詳細が表示されます。

1. コンピューターを Wi-Fi ネットワーク **Wio-LR2021-CAM** に接続します。パスワードは **12345678** です。
2. ブラウザーで `http://192.168.4.1` を開きます。
3. ページを開いたままにします。前のフレームが描画されると、すぐに新しいフレームが取得されます。

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/camera_test.png" style={{width:1000, height:'auto'}}/>
</div>

<br />

```console
Wio-LR2021 Dev Kit camera test
--- device ---
  [PASS] GC2145 camera device is ready
  sensor: gc2145@3c
  negotiated RGB565 320x240, pitch 640, size 153600
  3 frames in 250 ms (12 fps), 0 truncated frame(s), 0 byte(s) lost
  15 checks, 0 failed
AP enabled: SSID "Wio-LR2021-CAM", browse to http://192.168.4.1
```

`GET /` は埋め込み HTML ページを返し、`GET /frame` は20バイトのヘッダーに続いて、カメラバッファーから直接取得した生の RGB565 フレームを返します。

| フィールド | サイズ | 意味 |
| --- | --- | --- |
| `magic` | 4バイト | フレームマーカー。古い応答を除外 |
| `width`, `height` | 各2バイト | 320 x 240 |
| `format` | 2バイト | `CAMERA_FRAME_FMT_RGB565` |
| `flags` | 2バイト | 予約済み、ゼロ |
| `seq` | 4バイト | 配信カウンター。欠番はフレームの欠落を示す |
| `len` | 4バイト | ペイロードのバイト数、`width * height * 2` |

サーバーは同時に3つのブラウザーに配信します（`CONFIG_APP_MAX_HTTP_CLIENTS`）。4台目のデバイスでページを開く前に、いずれかのタブを閉じてください。

:::caution
カメラはPSRAMを使い果たします。このサンプルは40 MHzのオクタルPSRAM向けに調整されています。PSRAMのクロックを上げないでください。このツリーではESP32-S3向けの80 MHzタイミングが実装されておらず、フレームパイプラインでバッファーの欠落が発生します。スループットを再測定しない限り、`CONFIG_ESP_SPIRAM_HEAP_SIZE`とDMAディスクリプター数はそのままにしてください。
:::

## トラブルシューティング

**Q1: セルフテストでI2C0バスに`FAIL`が報告される**

`0x21`のエキスパンダーと`0x3d`のOLEDの両方が応答する必要があります。スキャン結果が空の場合は、ボードにGroveコネクターではなくUSB-C経由で電源が供給されていることを確認し、ボードの電源が入った状態でシールドを取り付けていないか確認してください。まず電源を切り、シールドを取り付け直して再試行してください。

**Q2: Groveセンサーが検出されない**

**I2C1**はデフォルトで無効になっているため、オーバーレイなしでビルドするとスキャン結果は空になります。ビルド時に`-DBOARD_ROOT=../`が使用されたこと、およびモジュールがヘッダーではなくGroveポートに接続されていることを確認してください。スキャン結果には`0x44`が表示される必要があります。

**Q3: 「west build」が「SHIELD ... not found」というエラーで失敗する**

シールドは`wio-lr2021-dev-kit-zephyr/boards/shields/`にあるため、`-DBOARD_ROOT=../`を`-DSHIELD=`と一緒に指定した場合にのみ認識されます。両方のフラグは`west build`コマンドの`--`の後に指定してください。

**Q4: Wi-Fiネットワークが表示されない**

アクセスポイントは、セルフテストに合格し、ブロブが存在する場合にのみ起動します。`west blobs fetch hal_espressif`を実行し、`-p always`を指定して再ビルドしてください。`AP enabled: SSID "Wio-LR2021-CAM"`の行が表示されてから無線機能が起動するまで数秒待ち、ネットワークを再度スキャンしてください。

## リソース

- 🔗 [Wio-LR2021 Dev Kit用Zephyrワークスペース](https://github.com/DavidDu-Seeed/wio-lr2021-dev-kit-zephyr)

- 🔗 [ZephyrデバイスドライバーAPI](https://docs.zephyrproject.org/latest/doxygen/html/group__io__interfaces.html)

- 📄 [Wio-LR2021 Dev Kitメインボード回路図](https://files.seeedstudio.com/products/100038329/doc/Wio-LR2021_Dev_Kit_Schematic.pdf)

- 📄 [Wio-LR2021 Dev Kit Media HAT回路図](https://files.seeedstudio.com/products/100038329/doc/Wio-LR2021_Dev_Kit_Media_HAT_Schematic.pdf)

- 🗃️ [ハードウェアコンポーネントのドキュメント](https://files.seeedstudio.com/products/100038329/doc/Hardware_Component_Documentation.zip)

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
