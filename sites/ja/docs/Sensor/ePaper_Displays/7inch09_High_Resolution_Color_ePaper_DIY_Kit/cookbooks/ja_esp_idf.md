---
description: 7.09インチ高解像度カラー電子ペーパーDIYキット向けのネイティブESP-IDF cookbookです。spi_masterドライバ、PSRAMフレームバッファ、および電源制御とリフレッシュの完全なレジスタシーケンスを使用して、ESP32-S3（EE02上のXIAO ESP32-S3 Plus）からGDEB0709E01 Spectra 6パネルを直接駆動します。
title: ESP-IDF Cookbook
keywords:
  - 電子ペーパーディスプレイ
  - ESP-IDF
  - EE02
  - GDEB0709E01
  - Spectra 6
  - XIAO ESP32-S3 Plus
  - spi_master
image: https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/1.webp
sidebar_position: 2
slug: /7inch09_epaper_kit_with_esp_idf
last_update:
  date: 12/23/2026
  author: Clair
createdAt: '2026-12-22'
updatedAt: '2026-12-23'
url: https://wiki.seeedstudio.com/ja/7inch09_epaper_kit_with_esp_idf/
---

# ESP-IDF Cookbook：7.09インチ高解像度カラー電子ペーパーDIYキット

:::tip ESPHomeをお探しですか？
このページは**7.09インチキット専用のESP-IDF操作マニュアル**で、このハードウェア固有の内容に焦点を当てています。インストールや書き込みなどのESP-IDFの基本については、Espressifの[公式入門ガイド](https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/get-started/)を参照してください。  
**ESPHome**（Cドライバコードの代わりにYAMLで設定し、Home Assistantとすぐに連携可能）をご希望ですか？**[ESPHomeを使う](/ja/EE04_with_esphome_advanced)**を参照してください。
:::

## ESP-IDFの紹介

ESP-IDF（Espressif IoT Development Framework）は、ESP32シリーズのチップ向けのEspressif公式開発フレームワークです。Arduinoよりも低いレベルで動作し、互換レイヤーを介さずにFreeRTOSタスク、`spi_master`ドライバ、電源管理、およびESP32-S3のすべての周辺機能に直接アクセスできます。正確なタイミング、小さなバイナリ、または製品レベルのハードウェア制御が必要なプロジェクトでは、ESP-IDFがネイティブな選択肢です。このcookbookでは、Seeed_GFX2の実機検証済みArduinoドライバと同じレジスタシーケンスを使用し、SPIマスタードライバを直接操作してパネルを駆動します。

## 作成するもの

7.09インチDIYキットは、**EE02ドライバボード**（XIAO ESP32-S3 Plus）と**Good Display GDEB0709E01**パネルを組み合わせたものです。このパネルは1200×1600のSpectra™ 6、6色電子ペーパーで、**デュアルCOG構成**を採用しています。2つのコントローラチップ（NT61522 + EK73601）がそれぞれ半分の行を駆動し、同じ4線式SPIバス上の2つのチップセレクトで指定されます。ESP-IDFでは、この処理全体を制御できます。Octal PSRAM内の4bppフレームバッファ、レジスタレベルでの直接初期化、リフレッシュ間の電源遮断が可能です。

このcookbookの2つのサンプルでは、ネイティブESP-IDFでキットを使ってできることを紹介します。

1. **表示テスト** — キット名を大きな文字で描画し、小さなビットマップフォントを使って6色の色見本を1行に表示してから、全画面リフレッシュを実行します（25°Cで約27秒）。両方のCOGが担当する領域と6色すべてを確認できます。
2. **キーによるページ切り替え** — 前面パネルのキー（GPIO2/3/5のKEY1/KEY2/KEY3。サンプルではKEY2とKEY3を割り当て）を読み取り、番号付きページを切り替えます。実際のアプリケーションでディスプレイとオンボード周辺機器を組み合わせる方法を示します。

## ハードウェアの準備

- **ESP-IDF v5.x**がインストールされたコンピュータ（[セットアップガイド](https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/get-started/)）
- USB-Cデータケーブル

### ピン割り当て

EE02では、パネルがXIAO ESP32-S3 Plusに次のように接続されています（GPIO番号をそのまま記載。EE02 V1.11の回路図とSeeed_GFX2のボード設定で確認済み）。

| 信号 | GPIO | 備考 |
| :--- | :--- | :--- |
| CS1（プライマリCOG） | GPIO44 | 行分割：プライマリコントローラ |
| CS2（セカンダリCOG） | GPIO41 | 行分割：セカンダリコントローラ |
| DC（データ/コマンド） | GPIO10 | ハイ = データ |
| RST（パネルリセット） | GPIO38 | アクティブロー |
| EN（パネル電源） | GPIO43 | ハイ = 電源オン |
| BUSY | GPIO4 | 準備完了 = **ハイ**（外部プルアップ） |
| MOSI | GPIO9 | XIAO D10 |
| SCLK | GPIO7 | XIAO D8 |
| MISO | — | 未接続（書き込み専用バス） |

:::caution
GPIO43/44はESP32-S3のデフォルトのUART TX/RXピンです。パネルがこれらをENとCS1に使用するため、パネル接続時はUART0経由のシリアルログを利用できません。以下のコードでは、コンソール出力を**USB-Serial-JTAG**ポート（書き込みに使用するものと同じUSB-Cコネクタ）にリダイレクトします。キットはこの構成で出荷されるため、追加購入は不要です。
:::

### パネルの主な仕様

- **解像度**：1200×1600、4bppパック形式（1ニブル = 1ピクセル）→ **960 KBのフレームバッファ**。内部SRAMには収まらないため、フレームバッファは**Octal PSRAM**（XIAO ESP32-S3 Plusでは8 MB）に配置する必要があります。
- **6色**はパネルのニブル値として次のように符号化されます：黒 `0x0`、白 `0x1`、黄 `0x2`、赤 `0x3`、青 `0x5`、緑 `0x6`。
- **波形はCOGのOTPに格納**：ホストからLUTをダウンロードする必要はありません。`CCSET (0xE0) = 0x01`でOTP波形グループを選択し、データを送信するたびに再ブロードキャストする必要があります。
- **全画面リフレッシュは25°Cで約27秒**（0°Cに近づくと遅くなります）。PON/DRF/POFの後にBUSYがアサートされます。60秒以上のタイムアウトを設定してポーリングし、リフレッシュ中は絶対に電源を切らないでください。途中で切ると画面が中間状態で固定されます。
- **レジスタ値**：以下のシーケンスは、Seeed_GFX2の`Driver_GDEB0709E01`に含まれる実機検証済みの設定です（姉妹パネルの13.3インチT133A01から引き継がれ、Seeedのハードウェアで検証済み）。Good Displayのメーカーサンプルでは4つのレジスタ（0x74、0x50、0x06/0x05、0xA5）が異なります。これらの値はメーカーの5 Vキャリアボードでのみ検証されているため、ポンプ電源レールを測定した後も表示できない場合に備え、文書化された最初の代替値を覚えておいてください。

## プロジェクトの作成

```bash
idf.py create-project epaper_709_idf
cd epaper_709_idf
idf.py set-target esp32s3
```

### sdkconfig

以下の内容を`sdkconfig.defaults`に記述し、`idf.py set-target esp32s3`を実行するか、`sdkconfig`を削除して再ビルドすることで、デフォルト設定を有効にします。現在のESP-IDF v5.xリリースでは、Octal 120 MHzは`CONFIG_IDF_EXPERIMENTAL_FEATURES`に依存し、これがない場合は通知なしにフォールバックするため、PSRAMには80 MHzを使用します。

```
CONFIG_IDF_TARGET="esp32s3"
CONFIG_SPIRAM=y
CONFIG_SPIRAM_MODE_OCT=y
CONFIG_SPIRAM_SPEED_80M=y
CONFIG_ESP_CONSOLE_USB_SERIAL_JTAG=y
CONFIG_ESPTOOLPY_FLASHSIZE_16MB=y
```

:::tip
1200×1600のフレームバッファを収めるには、Octal PSRAMを有効にする必要があります。`heap_caps_malloc(..., MALLOC_CAP_SPIRAM)`がNULLを返す場合は、`idf.py menuconfig`を実行し、**Component config → ESP PSRAM → Support for external, SPI-connected RAM**（Octalモード + 80 MHz）と**Serial flasher config → Flash size = 16MB**を確認してください。
:::

### プロジェクト構成

```
epaper_709_idf/
├── CMakeLists.txt
├── main/
│   ├── CMakeLists.txt          # build script
│   ├── main.c                  # app entry + frame buffer painting
│   ├── epaper_709inch_display.h # panel driver (this cookbook)
│   └── epaper_709inch_display.c
```

`main/CMakeLists.txt`：

```cmake
idf_component_register(SRCS "main.c" "epaper_709inch_display.c"
                       INCLUDE_DIRS ".")
```

## パネルドライバ

`main/epaper_709inch_display.h`を作成します。

<details>

<summary>epaper_709inch_display.h — ピン定義とAPI</summary>

```cpp
#pragma once
#include <stdint.h>
#include <stdbool.h>
#include <stddef.h>
#include "esp_err.h"

#define PANEL_WIDTH   1200
#define PANEL_HEIGHT  1600
#define PANEL_CS1     44   // primary COG
#define PANEL_CS2     41   // secondary COG
#define PANEL_DC      10
#define PANEL_RST     38
#define PANEL_EN      43
#define PANEL_BUSY    4    // ready = high
#define PANEL_MOSI    9
#define PANEL_SCLK    7

// Front-panel keys (active low, external pull-ups)
#define KEY1_GPIO     2    // refresh current page
#define KEY2_GPIO     3    // next page
#define KEY3_GPIO     5    // previous page

#define SPI_WRITE_HZ  (10 * 1000 * 1000)

// Panel nibble codes
enum {
    EPD_BLACK  = 0x0,
    EPD_WHITE  = 0x1,
    EPD_YELLOW = 0x2,
    EPD_RED    = 0x3,
    EPD_BLUE   = 0x5,
    EPD_GREEN  = 0x6,
};

esp_err_t epd_init(void);
esp_err_t epd_push_frame(const uint8_t *frame4bpp, size_t len); // len = 960000
esp_err_t epd_refresh(void);        // PON -> DRF -> POF, blocks ~27 s
void      epd_power_off(void);
void      epd_deep_sleep(void);
```

</details>

`main/epaper_709inch_display.c`を作成します。これはSeeed_GFX2の実機検証済み`Driver_GDEB0709E01`のレジスタシーケンスを再現したものです。

<details>

<summary>epaper_709inch_display.c — パネルドライバ</summary>

```cpp
#include "epaper_709inch_display.h"
#include <string.h>
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"
#include "driver/gpio.h"
#include "driver/spi_master.h"
#include "esp_err.h"
#include "esp_log.h"

static const char *TAG = "epd709";

static spi_device_handle_t s_spi;

// ---- low level helpers ------------------------------------------------

static void cs_assert(int gpio, bool active)
{
    gpio_set_level(gpio, active ? 0 : 1); // chip selects are active low
}

static void write_cmd_cs(uint8_t cs1_active, uint8_t cs2_active,
                         uint8_t cmd, const uint8_t *data, size_t len)
{
    cs_assert(PANEL_CS1, cs1_active);
    cs_assert(PANEL_CS2, cs2_active);
    gpio_set_level(PANEL_DC, 0);            // command phase
    spi_transaction_t t = { .length = 8, .tx_buffer = &cmd };
    ESP_ERROR_CHECK(spi_device_polling_transmit(s_spi, &t));
    if (len) {
        gpio_set_level(PANEL_DC, 1);        // data phase
        t.length = len * 8;
        t.tx_buffer = data;
        ESP_ERROR_CHECK(spi_device_transmit(s_spi, &t));
    }
    cs_assert(PANEL_CS1, false);
    cs_assert(PANEL_CS2, false);
}

// Primary COG only
static void w_p(uint8_t cmd, const uint8_t *d, size_t n) { write_cmd_cs(1, 0, cmd, d, n); }
// Secondary COG only
static void w_s(uint8_t cmd, const uint8_t *d, size_t n) { write_cmd_cs(0, 1, cmd, d, n); }
// Both COGs
static void w_b(uint8_t cmd, const uint8_t *d, size_t n) { write_cmd_cs(1, 1, cmd, d, n); }

static void busy_wait(void)
{
    // BUSY is asserted after PON/DRF/POF; ready = HIGH. Full refresh is
    // ~27 s at 25 C, so use a generous timeout. Never power-cut mid-refresh.
    vTaskDelay(pdMS_TO_TICKS(10));
    int waited = 0;
    while (gpio_get_level(PANEL_BUSY) == 0) {
        vTaskDelay(pdMS_TO_TICKS(100));
        waited += 100;
        if (waited > 60000) {
            ESP_LOGE(TAG, "BUSY timeout after %d ms", waited);
            break;
        }
    }
}

// ---- init -------------------------------------------------------------

esp_err_t epd_init(void)
{
    // Panel power enable
    gpio_config_t io_out = {
        .pin_bit_mask = (1ULL << PANEL_EN) | (1ULL << PANEL_RST) |
                        (1ULL << PANEL_DC)  | (1ULL << PANEL_CS1) |
                        (1ULL << PANEL_CS2),
        .mode = GPIO_MODE_OUTPUT,
    };
    ESP_ERROR_CHECK(gpio_config(&io_out));
    gpio_config_t io_in = {
        .pin_bit_mask = 1ULL << PANEL_BUSY,
        .mode = GPIO_MODE_INPUT,
        .pull_up_en = GPIO_PULLUP_ENABLE,   // ready = HIGH per module spec
    };
    ESP_ERROR_CHECK(gpio_config(&io_in));

    gpio_set_level(PANEL_EN, 1);
    vTaskDelay(pdMS_TO_TICKS(10));

    // SPI bus: 4-wire, write-only, mode 0
    spi_bus_config_t buscfg = {
        .mosi_io_num = PANEL_MOSI,
        .miso_io_num = -1,
        .sclk_io_num = PANEL_SCLK,
        .quadwp_io_num = -1,
        .quadhd_io_num = -1,
        .max_transfer_sz = 4096,
    };
    spi_device_interface_config_t devcfg = {
        .clock_speed_hz = SPI_WRITE_HZ,
        .mode = 0,
        .spics_io_num = -1,                 // CS handled manually (dual COG)
        .queue_size = 4,
    };
    ESP_ERROR_CHECK(spi_bus_initialize(SPI2_HOST, &buscfg, SPI_DMA_CH_AUTO));
    ESP_ERROR_CHECK(spi_bus_add_device(SPI2_HOST, &devcfg, &s_spi));

    // Hardware reset (both COGs share the RST line)
    gpio_set_level(PANEL_RST, 0);
    vTaskDelay(pdMS_TO_TICKS(20));
    gpio_set_level(PANEL_RST, 1);
    vTaskDelay(pdMS_TO_TICKS(20));
    busy_wait();

    // Register sequence — Seeed_GFX2 Driver_GDEB0709E01, hardware-verified
    static const uint8_t r74[] = {0x00,0x0C,0x0C,0xD9,0xDD,0xDD,0x15,0x15,0x55}; // BOE panel analog timing
    static const uint8_t rf0[] = {0x49,0x55,0x13,0x5D,0x05,0x10};                // booster soft start
    static const uint8_t psr[] = {0xDF,0x69};                                    // panel setting
    static const uint8_t dcdc[] = {0x44,0x54,0x00};                              // undocumented DC-DC (RA5_DCDC)
    static const uint8_t cdi[]  = {0x37};                                        // VCOM & data interval
    static const uint8_t r60[] = {0x03,0x03};                                    // resolver
    static const uint8_t r86[] = {0x10};                                         // internal temperature sensor
    static const uint8_t pws[] = {0x22};                                         // power saving
    static const uint8_t tres[] = {0x04,0xB0,0x03,0x20};                         // active window 1200x1600
    static const uint8_t pwr[] = {0x0F,0x00,0x28,0x2C,0x28,0x38};                // power setting
    static const uint8_t rb6[] = {0x07};                                         // booster enable
    static const uint8_t btst[] = {0xE0,0x20};                                   // booster soft start 2
    static const uint8_t rb7[] = {0x01};
    static const uint8_t rb0[] = {0x01};
    static const uint8_t rb1[] = {0x02};

    w_p(0x74, r74, sizeof(r74));
    w_b(0xF0, rf0, sizeof(rf0)); vTaskDelay(pdMS_TO_TICKS(10));
    w_b(0x00, psr, sizeof(psr)); vTaskDelay(pdMS_TO_TICKS(10));
    w_p(0xA5, dcdc, sizeof(dcdc)); vTaskDelay(pdMS_TO_TICKS(10));
    w_b(0x50, cdi, sizeof(cdi)); vTaskDelay(pdMS_TO_TICKS(10));
    w_b(0x60, r60, sizeof(r60)); vTaskDelay(pdMS_TO_TICKS(10));
    w_b(0x86, r86, sizeof(r86)); vTaskDelay(pdMS_TO_TICKS(10));
    w_b(0xE3, pws, sizeof(pws)); vTaskDelay(pdMS_TO_TICKS(10));
    w_b(0x61, tres, sizeof(tres)); vTaskDelay(pdMS_TO_TICKS(10));
    w_p(0x01, pwr, sizeof(pwr)); vTaskDelay(pdMS_TO_TICKS(10));
    w_p(0xB6, rb6, sizeof(rb6)); vTaskDelay(pdMS_TO_TICKS(10));
    w_p(0x06, btst, sizeof(btst)); vTaskDelay(pdMS_TO_TICKS(10));
    w_p(0xB7, rb7, sizeof(rb7)); vTaskDelay(pdMS_TO_TICKS(10));
    w_p(0x05, btst, sizeof(btst)); vTaskDelay(pdMS_TO_TICKS(10));
    w_p(0xB0, rb0, sizeof(rb0));
    w_p(0xB1, rb1, sizeof(rb1));

    ESP_LOGI(TAG, "panel init done");
    return ESP_OK;
}

// ---- frame push -------------------------------------------------------

// Map an RGB565-ish nibble to the panel nibble code (same table as the
// vendor example: BLACK=0x00 WHITE=0x11 YELLOW=0x22 RED=0x33 BLUE=0x55
// GREEN=0x66 after conversion).
static inline uint8_t color_to_panel(uint8_t nibble)
{
    switch (nibble & 0x0F) {
        case 0x0: return 0x00; // black
        case 0x1: return 0x01; // white  (panel value 0x11 >> 4 == 0x01)
        case 0x2: return 0x02; // yellow
        case 0x3: return 0x03; // red
        case 0x5: return 0x05; // blue
        case 0x6: return 0x06; // green
        default:  return 0x01;
    }
}

esp_err_t epd_push_frame(const uint8_t *frame4bpp, size_t len)
{
    if (len < (size_t)PANEL_WIDTH * PANEL_HEIGHT / 2) return ESP_ERR_INVALID_ARG;

    // CCSET must be re-broadcast before EVERY data push (OTP group select)
    static const uint8_t ccset = 0x01;
    w_b(0xE0, &ccset, 1);
    busy_wait();

    // 0x10 = start data transfer. The two COGs each own half the rows;
    // for every 1200-px row, COG1 gets bytes [0,300) and COG2 [300,600).
    // The 0x10 command AND all 1600 rows must live inside ONE CS window
    // per COG (matches Seeed_GFX2 beginWrite/writeCommand/writeData/
    // endWrite) — de-asserting CS between command and data breaks the DTM
    // frame and the panel shows garbage.
    const size_t half_bytes  = PANEL_WIDTH / 4;              // 300
    const size_t row_bytes   = PANEL_WIDTH / 2;              // 600
    uint8_t chunk[300];

    for (uint8_t chip = 0; chip < 2; ++chip) {
        cs_assert(PANEL_CS1, chip == 0);
        cs_assert(PANEL_CS2, chip == 1);

        gpio_set_level(PANEL_DC, 0);                         // command phase
        static const uint8_t dtm = 0x10;
        spi_transaction_t t = { .length = 8, .tx_buffer = &dtm };
        ESP_ERROR_CHECK(spi_device_polling_transmit(s_spi, &t));

        gpio_set_level(PANEL_DC, 1);                         // data phase, CS held
        for (uint16_t row = 0; row < PANEL_HEIGHT; ++row) {
            const uint8_t *src = frame4bpp + (size_t)row * row_bytes
                               + (size_t)chip * half_bytes;
            for (size_t i = 0; i < half_bytes; ++i) {
                chunk[i] = (color_to_panel(src[i] >> 4) << 4)
                         |  color_to_panel(src[i]);
            }
            t.length = sizeof(chunk) * 8;
            t.tx_buffer = chunk;
            ESP_ERROR_CHECK(spi_device_transmit(s_spi, &t));
        }

        cs_assert(PANEL_CS1, false);
        cs_assert(PANEL_CS2, false);
    }
    return ESP_OK;
}

// ---- refresh / power --------------------------------------------------

esp_err_t epd_refresh(void)
{
    static const uint8_t drf = 0x01;
    static const uint8_t pof = 0x00;
    w_b(0x04, NULL, 0); busy_wait(); vTaskDelay(pdMS_TO_TICKS(30));  // power on
    w_b(0x12, &drf, 1); busy_wait(); vTaskDelay(pdMS_TO_TICKS(30));  // display refresh
    w_b(0x02, &pof, 1); busy_wait(); vTaskDelay(pdMS_TO_TICKS(30));  // power off
    return ESP_OK;
}

void epd_power_off(void)
{
    static const uint8_t pof = 0x00;
    w_b(0x02, &pof, 1);
    busy_wait();
    gpio_set_level(PANEL_EN, 0);
}

void epd_deep_sleep(void)
{
    // 0x07+0xA5 deep sleep; wake requires a hardware reset (epd_init)
    static const uint8_t sleep_code = 0xA5;
    w_p(0x07, &sleep_code, 1);
    busy_wait();
    gpio_set_level(PANEL_EN, 0);
}
```

</details>

## 例1：ディスプレイテスト

最小限の初回表示デモです。小さな組み込みの5×7ビットマップフォントを使い、キット名を大きな文字で表示し、6色のインク見本を一列に描画します。フォントアセットもLVGLも不要です。1回の更新で両方のCOGと6色すべてのインクをテストします。

`main/main.c`を作成します：

<details>

<summary>main.c — 完全なサンプル</summary>

```cpp
#include <string.h>
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"
#include "esp_heap_caps.h"
#include "esp_log.h"
#include "epaper_709inch_display.h"

static const char *TAG = "app";

// ---- tiny 5x7 bitmap font (uppercase + digits) --------------------------
// Each byte: bit 4 = leftmost column, 7 rows.
typedef struct { char c; uint8_t rows[7]; } glyph_t;
static const glyph_t s_font[] = {
    {'A',{0x0E,0x11,0x11,0x1F,0x11,0x11,0x11}},
    {'B',{0x1E,0x11,0x11,0x1E,0x11,0x11,0x1E}},
    {'C',{0x0E,0x11,0x10,0x10,0x10,0x11,0x0E}},
    {'D',{0x1C,0x12,0x11,0x11,0x11,0x12,0x1C}},
    {'E',{0x1F,0x10,0x10,0x1E,0x10,0x10,0x1F}},
    {'F',{0x1F,0x10,0x10,0x1E,0x10,0x10,0x10}},
    {'G',{0x0E,0x11,0x10,0x13,0x11,0x11,0x0E}},
    {'H',{0x11,0x11,0x11,0x1F,0x11,0x11,0x11}},
    {'M',{0x11,0x1B,0x15,0x15,0x11,0x11,0x11}},
    {'N',{0x11,0x19,0x15,0x13,0x11,0x11,0x11}},
    {'P',{0x1E,0x11,0x11,0x1E,0x10,0x10,0x10}},
    {'V',{0x11,0x11,0x11,0x11,0x11,0x0A,0x04}},
    {'X',{0x11,0x11,0x0A,0x04,0x0A,0x11,0x11}},
    {'I',{0x0E,0x04,0x04,0x04,0x04,0x04,0x0E}},
    {'K',{0x11,0x12,0x14,0x18,0x14,0x12,0x11}},
    {'L',{0x10,0x10,0x10,0x10,0x10,0x10,0x1F}},
    {'O',{0x0E,0x11,0x11,0x11,0x11,0x11,0x0E}},
    {'R',{0x1E,0x11,0x11,0x1E,0x14,0x12,0x11}},
    {'S',{0x0F,0x10,0x10,0x0E,0x01,0x01,0x1E}},
    {'T',{0x1F,0x04,0x04,0x04,0x04,0x04,0x04}},
    {'U',{0x11,0x11,0x11,0x11,0x11,0x11,0x0E}},
    {'W',{0x11,0x11,0x11,0x15,0x15,0x15,0x0A}},
    {'Y',{0x11,0x11,0x0A,0x04,0x04,0x04,0x04}},
    {'0',{0x0E,0x11,0x13,0x15,0x19,0x11,0x0E}},
    {'1',{0x04,0x0C,0x04,0x04,0x04,0x04,0x0E}},
    {'2',{0x0E,0x11,0x01,0x06,0x08,0x10,0x1F}},
    {'3',{0x1F,0x02,0x04,0x02,0x01,0x11,0x0E}},
    {'6',{0x06,0x08,0x10,0x1E,0x11,0x11,0x0E}},
    {'7',{0x1F,0x01,0x02,0x04,0x08,0x08,0x08}},
    {'9',{0x0E,0x11,0x11,0x0F,0x01,0x02,0x0C}},
    {'-',{0x00,0x00,0x00,0x0E,0x00,0x00,0x00}},
    {'=',{0x00,0x00,0x1F,0x00,0x1F,0x00,0x00}},
    {'.',{0x00,0x00,0x00,0x00,0x00,0x0C,0x0C}},
    {'\"',{0x0A,0x0A,0x00,0x00,0x00,0x00,0x00}},
};

// ---- drawing helpers (4bpp frame, one nibble per pixel) -----------------

static void put_pixel(uint8_t *f, int x, int y, uint8_t color)
{
    uint8_t *b = &f[(size_t)y * (PANEL_WIDTH / 2) + x / 2];
    if (x & 1) *b = (*b & 0xF0) | (color & 0x0F);          // odd  = low nibble
    else       *b = (*b & 0x0F) | ((color & 0x0F) << 4);   // even = high nibble
}

static void fill_rect(uint8_t *f, int x0, int y0, int w, int h, uint8_t color)
{
    for (int y = y0; y < y0 + h; ++y)
        for (int x = x0; x < x0 + w; ++x)
            put_pixel(f, x, y, color);
}

static void draw_str(uint8_t *f, int x, int y, const char *s,
                     int scale, uint8_t color)
{
    for (; *s; ++s, x += 6 * scale) {
        const glyph_t *g = NULL;
        for (size_t i = 0; i < sizeof(s_font) / sizeof(s_font[0]); ++i)
            if (s_font[i].c == *s) { g = &s_font[i]; break; }
        if (!g) continue;
        for (int row = 0; row < 7; ++row)
            for (int col = 0; col < 5; ++col)
                if (g->rows[row] & (0x10 >> col))
                    fill_rect(f, x + col * scale, y + row * scale,
                              scale, scale, color);
    }
}

static void draw_str_centered(uint8_t *f, int y, const char *s,
                              int scale, uint8_t color)
{
    int w = (int)strlen(s) * 6 * scale - scale;
    draw_str(f, (PANEL_WIDTH - w) / 2, y, s, scale, color);
}

void app_main(void)
{
    const size_t frame_len = (size_t)PANEL_WIDTH * PANEL_HEIGHT / 2;
    // 1200x1600 / 2 = 960000 bytes — must come from Octal PSRAM
    uint8_t *frame = heap_caps_malloc(frame_len, MALLOC_CAP_SPIRAM | MALLOC_CAP_8BIT);
    if (!frame) {
        ESP_LOGE(TAG, "PSRAM alloc failed — check sdkconfig");
        return;
    }

    ESP_ERROR_CHECK(epd_init());

    // White background (nibble 0x1 = white)
    memset(frame, 0x11, frame_len);

    draw_str_centered(frame, 400, "7.09\" SPECTRA 6", 6, EPD_BLACK);
    draw_str_centered(frame, 520, "COLOR EPAPER DIY KIT", 4, EPD_RED);
    draw_str_centered(frame, 620, "ESP-IDF DEMO", 3, EPD_BLACK);

    // Six ink swatches with 2 px black frames (so WHITE shows on white bg)
    static const uint8_t inks[6] = {EPD_BLACK, EPD_WHITE, EPD_RED,
                                    EPD_YELLOW, EPD_BLUE, EPD_GREEN};
    const int sw = 170, gap = 24;
    const int sx = (PANEL_WIDTH - (6 * sw + 5 * gap)) / 2;
    for (int i = 0; i < 6; ++i) {
        const int x = sx + i * (sw + gap);
        fill_rect(frame, x - 2, 900, sw + 4, sw + 4, EPD_BLACK);
        fill_rect(frame, x, 902, sw, sw, inks[i]);
    }

    ESP_LOGI(TAG, "pushing frame (%.1f MB from PSRAM)...", frame_len / 1024.0 / 1024.0);
    ESP_ERROR_CHECK(epd_push_frame(frame, frame_len));

    ESP_LOGI(TAG, "refreshing (~27 s at 25 C)...");
    ESP_ERROR_CHECK(epd_refresh());
    ESP_LOGI(TAG, "done");

    epd_deep_sleep();
    free(frame);
}
```

</details>

期待される結果：約30秒後、画面にキット名が2種類の文字サイズで表示され、6色のインク見本が一列に並びます。見本が画面の反対側に表示される場合は、2つのCOGが入れ替わっています。まずCS1/CS2の配線を確認してください。BUSYがアサートされている間は電源を入れ直さないでください。

### ビルドと書き込み

```bash
idf.py build
idf.py flash monitor   # console comes out of USB-Serial-JTAG on the same USB-C cable
```

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/11_idf_example1_display_test.jpg" style={{width:400, height:'auto'}}/></div>

## 例2：前面キーによるページ切り替え

キットのEE02ボード上端には、KEY1（GPIO2）、KEY2（GPIO3）、KEY3（GPIO5）の3つのキーがあります。いずれもアクティブローで、外部プルアップされています。この例では番号付きのページを描画し、キット標準のファームウェアと同様に、KEY2（次へ）とKEY3（前へ）で3ページを切り替えます。ページを切り替えるたびに約27秒の全画面更新が行われます。電子ペーパーはアニメーションではなく、更新頻度の低い用途に適しているため、この例では更新中の入力を受け付けません。

描画コードは例1と同じです（フォントテーブル、`put_pixel`、`fill_rect`、`draw_str`、`draw_str_centered`）。これらをそのまま残し、ファイルの先頭に`#include "driver/gpio.h"`を追加します。キー処理とページ制御のコードで`app_main`を置き換えます：


<details>

<summary>main.c — キー処理とページ制御</summary>

```cpp
#include "driver/gpio.h"   // add at the top of main.c

// Keys are active low with external pull-ups
static bool key_pressed(int gpio)
{
    return gpio_get_level(gpio) == 0;
}

static void draw_page(uint8_t *f, int page)
{
    memset(f, 0x11, (size_t)PANEL_WIDTH * PANEL_HEIGHT / 2);  // white bg

    static const char *titles[] = {"PAGE ONE", "PAGE TWO", "PAGE THREE"};
    char num[7] = "PAGE 0";
    num[5] = '1' + page;               // '0' sits at num[5]; keep num[6] = '\0'

    draw_str_centered(f, 500, titles[page], 6, EPD_BLACK);
    draw_str_centered(f, 650, num, 4, EPD_RED);
    draw_str_centered(f, 800, "KEY2 = NEXT - KEY3 = PREV", 3, EPD_BLUE);
}

void app_main(void)
{
    // Key GPIOs: internal pull-ups enabled here, plus external pull-ups on the board
    const gpio_num_t keys[] = {KEY1_GPIO, KEY2_GPIO, KEY3_GPIO};
    for (int i = 0; i < 3; ++i) {
        gpio_reset_pin(keys[i]);
        gpio_set_direction(keys[i], GPIO_MODE_INPUT);
        gpio_set_pull_mode(keys[i], GPIO_PULLUP_ONLY);
    }

    const size_t frame_len = (size_t)PANEL_WIDTH * PANEL_HEIGHT / 2;
    uint8_t *frame = heap_caps_malloc(frame_len, MALLOC_CAP_SPIRAM | MALLOC_CAP_8BIT);
    if (!frame) {
        ESP_LOGE(TAG, "PSRAM alloc failed — check sdkconfig");
        return;
    }
    ESP_ERROR_CHECK(epd_init());

    int page = 0;
    draw_page(frame, page);
    ESP_ERROR_CHECK(epd_push_frame(frame, frame_len));
    ESP_ERROR_CHECK(epd_refresh());

    while (true) {
        bool next = key_pressed(KEY2_GPIO);
        bool prev = key_pressed(KEY3_GPIO);
        if (!next && !prev) { vTaskDelay(pdMS_TO_TICKS(50)); continue; }

        page = (page + (next ? 1 : -1) + 3) % 3;
        ESP_LOGI(TAG, "flipping to page %d", page + 1);

        draw_page(frame, page);
        ESP_ERROR_CHECK(epd_push_frame(frame, frame_len));
        ESP_ERROR_CHECK(epd_refresh());   // blocks ~27 s; input ignored

        // Debounce: wait for the key to be released before re-reading
        while (key_pressed(KEY2_GPIO) || key_pressed(KEY3_GPIO))
            vTaskDelay(pdMS_TO_TICKS(50));
    }
}
```

</details>

`epd_refresh()`は入力の制御も兼ねています。約27秒間処理がブロックされている間はキー入力が読み取られないため、ページ切り替えが更新の途中で中断されることはありません。ここではKEY1に機能を割り当てていません。「現在のページを再描画する」操作や、バッテリー駆動のプロジェクト向けに`epd_deep_sleep()`を割り当ててみるのもよい練習です。

### ビルドと書き込み

例1と同じコマンドで再ビルドして書き込みます。`idf.py build`を実行し、続けて`idf.py flash monitor`を実行します。モニターを確認してください。キーを押すたびに、更新が始まる前に`flipping to page N`がログに出力されます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/12_idf_example2_page_flip.png" style={{width:400, height:'auto'}}/></div>

## 実際のアプリケーションに関する注意事項

- このパネルでは、OTP波形による**部分更新は利用できません**。`epd_refresh()`を実行するたびに、約27秒の全画面更新が行われます。アニメーションではなく、更新頻度の低い用途（ダッシュボード、フォトフレーム、ステータスパネル）向けにUIを設計してください。
- **ボタン**：キット上端のKEY1/KEY2/KEY3はGPIO2/GPIO3/GPIO5に対応しています（アクティブロー、外部プルアップ）。読み取りには`gpio_get_level()`をそのまま使用でき、ライブラリは不要です。

## リソース

- **[PDF]** [7.09インチ Spectra 6 E-Ink ディスプレイモジュールのデータシート](https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/res/709_E6_eInk_Display_module_Datasheet.pdf)
- **[PDF]** [Seeed Studio XIAO ePaper Display EE02 回路図](https://files.seeedstudio.com/wiki/Epaper/EE02/XIAO_ePaper_Display_Board_EE02_V1.11_261116.pdf.pdf)

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます！製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="table-center">
  <div class="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" class="button_forum"></a> 
  <a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
  </div>

  <div class="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a> 
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
  </div>
</div>
