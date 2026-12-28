---
description: 适用于 7.09 英寸高分辨率彩色电子纸 DIY 套件的原生 ESP-IDF cookbook——使用 spi_master 驱动、PSRAM 帧缓冲区以及完整的电源和刷新寄存器序列，通过 ESP32-S3（EE02 上的 XIAO ESP32-S3 Plus）直接驱动 GDEB0709E01 Spectra 6 屏幕。
title: ESP-IDF Cookbook
keywords:
  - 电子纸显示屏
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
url: https://wiki.seeedstudio.com/cn/7inch09_epaper_kit_with_esp_idf/
---

# ESP-IDF Cookbook：7.09 英寸高分辨率彩色电子纸 DIY 套件

:::tip 想使用 ESPHome？
本页面是**专为 7.09 英寸套件编写的 ESP-IDF 操作手册**，重点介绍该硬件的特有内容——安装和烧录等 ESP-IDF 基础知识请参阅 Espressif 的[官方入门指南](https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/get-started/)。  
更喜欢 **ESPHome**（使用 YAML 配置而非 C 驱动代码，开箱即用地集成 Home Assistant）？请参阅**[使用 ESPHome](/cn/EE04_with_esphome_advanced)**。
:::

## ESP-IDF 简介

ESP-IDF（Espressif 物联网开发框架）是 Espressif 为 ESP32 系列芯片提供的官方开发框架。它位于 Arduino 的底层：无需兼容层，可直接访问 FreeRTOS 任务、`spi_master` 驱动、电源管理以及 ESP32-S3 提供的所有外设。对于需要精确时序、较小二进制文件或生产级硬件控制的项目，ESP-IDF 是原生开发方案——本 cookbook 使用它通过底层 SPI 主机驱动来驱动屏幕，寄存器序列与 Seeed_GFX2 经过硬件验证的 Arduino 驱动相同。

## 你将构建的项目

7.09 英寸 DIY 套件将 **EE02 驱动板**（XIAO ESP32-S3 Plus）与 **Good Display GDEB0709E01** 屏幕配合使用——这是一块 1200×1600 的 Spectra™ 6 六色电子纸屏幕，采用**双 COG 架构**：两个控制器芯片（NT61522 + EK73601）各驱动一半的行，通过同一条四线 SPI 总线上的两个片选信号分别寻址。在 ESP-IDF 中，你可以完全控制整个流程：在八线 PSRAM 中使用 4bpp 帧缓冲区、直接进行寄存器级初始化，并在两次刷新之间关闭电源。

本 cookbook 中的两个示例展示了该套件在原生 ESP-IDF 上的功能：

1. **显示测试**——以大号字体绘制套件名称，并使用小型点阵字体绘制一行六色色块，然后触发全屏刷新（25°C 时约 27 秒）。用于确认两个 COG 驱动区域和全部六种颜色均正常工作。
2. **使用按键翻页**——读取前面板按键（GPIO2/3/5 上的 KEY1/KEY2/KEY3，示例中绑定了 KEY2 和 KEY3），并在带编号的页面之间切换，展示显示屏和板载外设如何在实际应用中协同工作。

## 硬件准备

- 一台已安装 **ESP-IDF v5.x** 的计算机（[安装指南](https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/get-started/)）
- USB-C 数据线

### 引脚映射

EE02 将屏幕连接到 XIAO ESP32-S3 Plus 的方式如下（使用原始 GPIO 编号，已根据 EE02 V1.11 原理图和 Seeed_GFX2 开发板配置验证）：

| 信号 | GPIO | 说明 |
| :--- | :--- | :--- |
| CS1（主 COG） | GPIO44 | 行分区：主控制器 |
| CS2（从 COG） | GPIO41 | 行分区：从控制器 |
| DC（数据/命令） | GPIO10 | 高电平 = 数据 |
| RST（屏幕复位） | GPIO38 | 低电平有效 |
| EN（屏幕电源） | GPIO43 | 高电平 = 已供电 |
| BUSY | GPIO4 | 就绪 = **高电平**（外部上拉） |
| MOSI | GPIO9 | XIAO D10 |
| SCLK | GPIO7 | XIAO D8 |
| MISO | — | 未连接（只写总线） |

:::caution
GPIO43/44 是 ESP32-S3 默认的 UART TX/RX 引脚。由于屏幕将它们用于 EN 和 CS1，连接屏幕后无法通过 UART0 获取串口日志——下方代码将控制台输出重定向到 **USB-Serial-JTAG** 端口（即用于烧录的同一个 USB-C 接口）。套件出厂即采用此配置，无需额外购买任何设备。
:::

### 屏幕关键参数

- **分辨率**：1200×1600，采用 4bpp 打包格式（一个半字节 = 一个像素）→ **960 KB 帧缓冲区**。内部 SRAM 无法容纳，因此帧缓冲区必须存放在**八线 PSRAM** 中（XIAO ESP32-S3 Plus 配备 8 MB）。
- **六种颜色**编码为屏幕使用的半字节值：黑色 `0x0`、白色 `0x1`、黄色 `0x2`、红色 `0x3`、蓝色 `0x5`、绿色 `0x6`。
- **波形存储在 COG 的 OTP 中**：无需从主机下载 LUT。`CCSET (0xE0) = 0x01` 用于选择 OTP 波形组，必须在每次推送数据前重新广播。
- **25°C 时全屏刷新约需 27 秒**（接近 0°C 时更慢）。PON/DRF/POF 后 BUSY 信号会置为有效；轮询时应设置至少 60 秒的超时时间，切勿在刷新过程中断电，否则画面会停留在中间状态。
- **寄存器值**：下方序列是 Seeed_GFX2 的 `Driver_GDEB0709E01` 中提供的、经过硬件验证的配置（沿用自同系列的 13.3 英寸 T133A01 屏幕，并已在 Seeed 硬件上验证）。Good Display 厂商示例中的四个寄存器（0x74、0x50、0x06/0x05、0xA5）有所不同；这些值仅在厂商的 5 V 转接板上经过验证——如果测量电荷泵电源轨后仍无法点亮，请留意文档中记录的首选备用值。

## 创建项目

```bash
idf.py create-project epaper_709_idf
cd epaper_709_idf
idf.py set-target esp32s3
```

### sdkconfig

将以下内容放入 `sdkconfig.defaults`，然后运行 `idf.py set-target esp32s3`（或删除 `sdkconfig` 并重新构建），使默认配置生效。PSRAM 使用 80 MHz，因为在当前 ESP-IDF v5.x 版本中，八线 120 MHz 模式依赖 `CONFIG_IDF_EXPERIMENTAL_FEATURES`，未启用时会静默回退：

```
CONFIG_IDF_TARGET="esp32s3"
CONFIG_SPIRAM=y
CONFIG_SPIRAM_MODE_OCT=y
CONFIG_SPIRAM_SPEED_80M=y
CONFIG_ESP_CONSOLE_USB_SERIAL_JTAG=y
CONFIG_ESPTOOLPY_FLASHSIZE_16MB=y
```

:::tip
只有启用八线 PSRAM，才能容纳 1200×1600 的帧缓冲区。如果 `heap_caps_malloc(..., MALLOC_CAP_SPIRAM)` 返回 NULL，请运行 `idf.py menuconfig` 并检查 **Component config → ESP PSRAM → Support for external, SPI-connected RAM**（八线模式 + 80 MHz）以及 **Serial flasher config → Flash size = 16MB**。
:::

### 项目结构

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

## 屏幕驱动

创建 `main/epaper_709inch_display.h`：

<details>

<summary>epaper_709inch_display.h — 引脚定义和 API</summary>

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

创建 `main/epaper_709inch_display.c`。它复现了 Seeed_GFX2 中经过硬件验证的 `Driver_GDEB0709E01` 的寄存器序列：

<details>

<summary>epaper_709inch_display.c — 屏幕驱动</summary>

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

## 示例 1：显示测试

一个最简的首次点亮演示：使用内嵌的微型 5×7 点阵字体绘制大号套件名称和一排六色色块，无需字体资源，也无需 LVGL。一次刷新即可测试两个 COG 和全部六种墨水颜色。

创建 `main/main.c`：

<details>

<summary>main.c — 完整示例</summary>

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

预期结果：约 30 秒后，屏幕以两种字号显示套件名称和一排六色色块。如果色块出现在屏幕错误的一半，则两个 COG 接反了，请首先检查 CS1/CS2 接线。BUSY 信号有效时，请勿断电重启。

### 构建和烧录

```bash
idf.py build
idf.py flash monitor   # console comes out of USB-Serial-JTAG on the same USB-C cable
```

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/11_idf_example1_display_test.jpg" style={{width:400, height:'auto'}}/></div>

## 示例 2：使用正面按键翻页

套件的 EE02 板顶部有三个按键：KEY1（GPIO2）、KEY2（GPIO3）和 KEY3（GPIO5），均为低电平有效，并带有外部上拉电阻。本示例绘制带编号的页面，并通过 KEY2（下一页）和 KEY3（上一页）在三个页面之间切换，与套件自带固件的操作一致。每次翻页都需要约 27 秒进行完整刷新——电子纸适合低频更新，不适合动画——因此示例会在刷新期间屏蔽输入。

绘制代码与示例 1 相同（字体表、`put_pixel`、`fill_rect`、`draw_str`、`draw_str_centered`），请保留这些代码，并在文件顶部添加 `#include "driver/gpio.h"`。使用按键处理和页面逻辑替换 `app_main`：


<details>

<summary>main.c — 按键处理和页面逻辑</summary>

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

`epd_refresh()` 同时充当输入门控：在其阻塞约 27 秒期间，程序不会读取按键，因此翻页刷新不会被中途打断。此处未给 KEY1 绑定功能——可以尝试将其绑定到“重绘当前页面”操作，或在电池供电项目中将其绑定到 `epd_deep_sleep()`。

### 构建和烧录

使用与示例 1 相同的命令重新构建和烧录：先运行 `idf.py build`，再运行 `idf.py flash monitor`。观察监视器：每次按键后，刷新开始前都会记录 `flipping to page N`。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/12_idf_example2_page_flip.png" style={{width:400, height:'auto'}}/></div>

## 实际应用注意事项

- 此屏幕通过 OTP 波形**不支持局部刷新**；每次 `epd_refresh()` 都需要约 27 秒进行完整更新。请将界面设计为低频更新用途（如仪表盘、相框、状态面板），而非动画。
- **按键**：套件顶部的 KEY1/KEY2/KEY3 分别对应 GPIO2/GPIO3/GPIO5（低电平有效，外部上拉）。直接使用 `gpio_get_level()` 即可读取，无需额外的库。

## 资源

- **[PDF]** [7.09 英寸 Spectra 6 电子墨水屏模块数据手册](https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/res/709_E6_eInk_Display_module_Datasheet.pdf)
- **[PDF]** [Seeed Studio XIAO ePaper Display EE02 原理图](https://files.seeedstudio.com/wiki/Epaper/EE02/XIAO_ePaper_Display_Board_EE02_V1.11_261116.pdf.pdf)

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您获得尽可能顺畅的产品使用体验。我们提供多种沟通渠道，以满足不同的偏好和需求。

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
