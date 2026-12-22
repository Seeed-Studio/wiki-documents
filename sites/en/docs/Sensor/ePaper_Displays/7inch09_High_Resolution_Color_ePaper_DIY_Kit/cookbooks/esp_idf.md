---
description: Native ESP-IDF cookbook for the 7.09" High-Resolution Color ePaper DIY Kit — drive the GDEB0709E01 Spectra 6 panel directly from the ESP32-S3 (XIAO ESP32-S3 Plus on EE02) with the esp_lcd SPI master, PSRAM frame buffer, and the full power/refresh register sequence.
title: ESP-IDF Cookbook
keywords:
  - ePaper display
  - ESP-IDF
  - EE02
  - GDEB0709E01
  - Spectra 6
  - XIAO ESP32-S3 Plus
  - esp_lcd
image: https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/1.webp
sidebar_position: 2
slug: /7inch09_epaper_kit_with_esp_idf
last_update:
  date: 12/22/2026
  author: Clair
createdAt: '2026-12-22'
updatedAt: '2026-12-22'
url: https://wiki.seeedstudio.com/7inch09_epaper_kit_with_esp_idf/
---

# ESP-IDF Cookbook: 7.09" High-Resolution Color ePaper DIY Kit

:::note Looking for Arduino or PlatformIO instead?
This cookbook is **specific to native ESP-IDF** (FreeRTOS + `esp_lcd`, no Arduino layer). If you would rather use the **Arduino IDE**, see the [Arduino section of the getting-started guide](/getting_started_with_7inch09_high_resolution_color_epaper_diy_kit). For the **PlatformIO + Arduino framework** workflow that covers the whole EE0x family, see the [PlatformIO Cookbook](/ee04_with_platformio).
:::

The 7.09" DIY Kit pairs the **EE02 driver board** (XIAO ESP32-S3 Plus) with a **Good Display GDEB0709E01** panel — a 1200×1600 Spectra™ 6 six-color ePaper with a **dual-COG architecture**: two controller chips (NT61522 + EK73601), each driving half the rows, addressed through two chip-selects on the same 4-wire SPI bus. Because the Seeed_GFX2 library targets the Arduino framework, going native ESP-IDF means talking to the panel directly over the `spi_master` driver — which is exactly what this cookbook walks through, using the same register sequence that ships inside the library's hardware-verified driver.

What you will build: an IDF project that powers the panel, fills a 4bpp frame buffer in Octal PSRAM, pushes a six-color test pattern, and triggers a full refresh (~27 s at 25°C).

## Hardware Preparation

<div class="table-center">
<table align="center">
    <tr>
        <th>XIAO ePaper DIY Kit 7.09" Color ePaper Display</th>
        <th>7.09" Spectra™ 6 E-Ink (panel only)</th>
    </tr>
    <tr>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/1.webp" style={{width:300, height:'auto'}}/></div>
    <div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-ePaper-DIY-Kit-7-09inch-Color-ePaper-Display-p-7074.html" target="_blank">
                <strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong>
        </a>
    </div></td>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/02_panel.png" style={{width:300, height:'auto'}}/></div>
    <div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/7-09-spectratm-6-E-Ink-p-7073.html" target="_blank">
                <strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong>
        </a>
    </div></td>
    </tr>
 </table>
</div>

- A computer with **ESP-IDF v5.x** installed ([setup guide](https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/get-started/))
- USB-C data cable

### Pin Mapping

The EE02 wires the panel to the XIAO ESP32-S3 Plus as follows (raw GPIO numbers, verified against the EE02 V1.11 schematic and the Seeed_GFX2 board configs):

| Signal | GPIO | Note |
| :--- | :--- | :--- |
| CS1 (primary COG) | GPIO44 | Row split: primary controller |
| CS2 (secondary COG) | GPIO41 | Row split: secondary controller |
| DC (data/command) | GPIO10 | High = data |
| RST (panel reset) | GPIO38 | Active low |
| EN (panel power) | GPIO43 | High = powered |
| BUSY | GPIO4 | Ready = **high** (external pull-up) |
| MOSI | GPIO9 | XIAO D10 |
| SCLK | GPIO7 | XIAO D8 |
| MISO | — | Not wired (write-only bus) |

:::caution
GPIO43/44 are the default UART TX/RX pins of the ESP32-S3. With the panel using them for EN and CS1, serial logs over UART0 are unavailable when the panel is connected — the code below redirects console output to the **USB-Serial-JTAG** port (which is the same USB-C connector used for flashing). The kit ships this way; nothing extra to buy.
:::

### Panel Key Facts

- **Resolution**: 1200×1600, 4bpp packed (one nibble = one pixel) → **960 KB frame buffer**. This does not fit in internal SRAM, so the frame buffer must live in **Octal PSRAM** (8 MB on the XIAO ESP32-S3 Plus).
- **Six colors** encode as panel nibbles: black `0x0`, white `0x1`, yellow `0x2`, red `0x3`, blue `0x5`, green `0x6`.
- **Waveforms live in the COG OTP**: no host LUT download. `CCSET (0xE0) = 0x01` selects the OTP waveform group and must be re-broadcast before every data push.
- **Full refresh ≈ 27 s at 25°C** (slower toward 0°C). BUSY asserts after PON/DRF/POF; poll it with a ≥60 s timeout and never power-cut mid-refresh — the frame freezes at an intermediate state otherwise.
- **Register values**: the sequence below is the hardware-verified set shipped in Seeed_GFX2's `Driver_GDEB0709E01` (carried over from the 13.3" T133A01 sibling panel and validated on Seeed hardware). The Good Display vendor example differs in four registers (0x74, 0x50, 0x06/0x05, 0xA5); those values are only verified on the vendor's 5 V carrier board — keep the documented first-fallback values in mind if light-up fails after measuring the pump rails.

## Create the Project

```bash
idf.py create-project epaper_709_idf
cd epaper_709_idf
idf.py set-target esp32s3
```

### sdkconfig

Enable Octal PSRAM and USB-Serial-JTAG console:

```
CONFIG_SPIRAM=y
CONFIG_SPIRAM_MODE_OCT=y
CONFIG_SPIRAM_SPEED_120M=y
CONFIG_ESP_CONSOLE_USB_SERIAL_JTAG=y
CONFIG_ESPTOOLPY_FLASHSIZE_16MB=y
```

:::tip
The 1200×1600 frame buffer plus LVGL/UI allocations only fit if Octal PSRAM is on. If `heap_caps_malloc(..., MALLOC_CAP_SPIRAM)` returns NULL, check `idf.py menuconfig` → Serial flasher config → Flash size = 16MB, and System config → Support for external, SPI-connected RAM.
:::

### Project Structure

```
epaper_709_idf/
├── CMakeLists.txt
├── main/
│   ├── CMakeLists.txt          # REQUIRES esp_lcd driver
│   ├── main.c                  # app entry + frame buffer painting
│   ├── epaper_gdeb0709e01.h    # panel driver (this cookbook)
│   └── epaper_gdeb0709e01.c
```

`main/CMakeLists.txt`:

```cmake
idf_component_register(SRCS "main.c" "epaper_gdeb0709e01.c"
                       INCLUDE_DIRS ".")
```

## The Panel Driver

Create `main/epaper_gdeb0709e01.h`:

```cpp
#pragma once
#include <stdint.h>
#include <stdbool.h>
#include <stddef.h>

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

Create `main/epaper_gdeb0709e01.c`. This mirrors the register sequence of Seeed_GFX2's hardware-verified `Driver_GDEB0709E01`:

```cpp
#include "epaper_gdeb0709e01.h"
#include <string.h>
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"
#include "driver/gpio.h"
#include "driver/spi_master.h"
#include "esp_lcd_panel_io.h"
#include "esp_lcd_panel_ops.h"
#include "esp_lcd_panel_vendor.h"
#include "esp_err.h"
#include "esp_log.h"

static const char *TAG = "epd709";

static spi_device_handle_t s_spi;
static esp_lcd_panel_io_handle_t s_io;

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

    // esp_lcd panel IO provides the DC-line framing for the bulk data push
    esp_lcd_panel_io_spi_config_t io_config = {
        .cs_gpio_num = -1,
        .dc_gpio_num = PANEL_DC,
        .spi_mode = 0,
        .pclk_hz = SPI_WRITE_HZ,
        .trans_queue_depth = 4,
        .on_color_trans_done = NULL,
        .user_ctx = NULL,
        .lcd_cmd_bits = 8,
        .lcd_param_bits = 8,
    };
    ESP_ERROR_CHECK(esp_lcd_new_panel_io_spi((esp_lcd_spi_bus_handle_t)SPI2_HOST,
                                             &io_config, &s_io));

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
    const size_t half_bytes  = PANEL_WIDTH / 4;              // 300
    const size_t row_bytes   = PANEL_WIDTH / 2;              // 600
    uint8_t chunk[300];
    for (uint8_t chip = 0; chip < 2; ++chip) {
        write_cmd_cs(chip == 0, chip == 1, 0x10, NULL, 0);
        for (uint16_t row = 0; row < PANEL_HEIGHT; ++row) {
            const uint8_t *src = frame4bpp + (size_t)row * row_bytes
                               + (size_t)chip * half_bytes;
            for (size_t i = 0; i < half_bytes; ++i) {
                chunk[i] = (color_to_panel(src[i] >> 4) << 4)
                         |  color_to_panel(src[i]);
            }
            // stream one row with DC high
            gpio_set_level(PANEL_DC, 1);
            spi_transaction_t t = { .length = sizeof(chunk) * 8, .tx_buffer = chunk };
            ESP_ERROR_CHECK(spi_device_transmit(s_spi, &t));
        }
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

## Application: Six-Color Test Frame

Create `main/main.c`:

```cpp
#include <string.h>
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"
#include "esp_heap_caps.h"
#include "esp_log.h"
#include "epaper_gdeb0709e01.h"

static const char *TAG = "app";

void app_main(void)
{
    // 1200x1600 / 2 = 960000 bytes — must come from Octal PSRAM
    uint8_t *frame = heap_caps_malloc(
        (size_t)PANEL_WIDTH * PANEL_HEIGHT / 2,
        MALLOC_CAP_SPIRAM | MALLOC_CAP_8BIT);
    if (!frame) {
        ESP_LOGE(TAG, "PSRAM alloc failed — check sdkconfig");
        return;
    }

    ESP_ERROR_CHECK(epd_init());

    // Paint six horizontal bands, one per Spectra 6 ink
    const uint8_t bands[6] = {EPD_BLACK, EPD_WHITE, EPD_RED,
                              EPD_YELLOW, EPD_BLUE, EPD_GREEN};
    for (int y = 0; y < PANEL_HEIGHT; ++y) {
        uint8_t ink = bands[y / (PANEL_HEIGHT / 6)];
        uint8_t packed = (uint8_t)((ink << 4) | ink);
        memset(frame + (size_t)y * (PANEL_WIDTH / 2), packed, PANEL_WIDTH / 2);
    }

    ESP_LOGI(TAG, "pushing frame (%.1f MB from PSRAM)...", 960000 / 1024.0 / 1024.0);
    ESP_ERROR_CHECK(epd_push_frame(frame, (size_t)PANEL_WIDTH * PANEL_HEIGHT / 2));

    ESP_LOGI(TAG, "refreshing (~27 s at 25 C)...");
    ESP_ERROR_CHECK(epd_refresh());
    ESP_LOGI(TAG, "done");

    epd_deep_sleep();
    free(frame);
}
```

### Build and Flash

```bash
idf.py build
idf.py flash monitor   # console comes out of USB-Serial-JTAG on the same USB-C cable
```

Expected result: the screen shows six full-width bands in black, white, red, yellow, blue, and green — the same first-light check the Arduino HelloWorld example performs, confirming both COG halves are aligned and all six inks are functional. The refresh itself takes about half a minute; do not power-cycle while BUSY is asserted.

## Notes for Real Applications

- **Partial refresh is not available** on this panel via OTP waveforms; every `epd_refresh()` is a full ~27 s update. Design your UI for low update frequency (dashboards, photo frames, status panels) rather than animation.
- **Power budget**: call `epd_power_off()` (0x02 + EN low) after the refresh completes; panel draw between refreshes is then negligible, and the kit's 3000 mAh battery lasts weeks on scheduled updates.
- **Deep sleep**: `epd_deep_sleep()` puts the COGs in 0x07+0xA5 sleep — waking requires a hardware reset, i.e. a full `epd_init()`. For battery projects, also put the ESP32-S3 itself into deep sleep between updates and let a timer wake it.
- **Buttons**: KEY1/KEY2/KEY3 on the back of the kit map to GPIO2/GPIO3/GPIO5 (active low, external pull-ups). Reading them is plain `gpio_get_level()` — no library needed.
- **LVGL integration**: register a `ulFrameBuffer`-style callback that paints into the 4bpp frame with LVGL's Canvas (set `LV_COLOR_DEPTH` to match your nibble packing), then call `epd_push_frame()` on `lv_obj_invalidate` completion. Reuse the [PlatformIO Cookbook](/ee04_with_platformio) dashboard patterns — the UI layer is framework-agnostic.

:::caution
The vendor fallback register values mentioned above (0x74 `C0 1E 1E CE CE CE 15 15 55`, 0x50 `F7`, 0x06/0x05 `E8 28`, adding 0xA5) apply only if the panel fails to light up on the kit hardware after measuring the pump rails (VGH/VGL/VDDP/VDDN/VCOM). Do not mix them into a working configuration.
:::

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.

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
