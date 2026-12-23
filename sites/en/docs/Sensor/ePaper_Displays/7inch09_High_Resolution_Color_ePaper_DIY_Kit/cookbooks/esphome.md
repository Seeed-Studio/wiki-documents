---
description: ESPHome / Home Assistant cookbook for the 7.09" High-Resolution Color ePaper DIY Kit — flash ESPHome on the EE02 (XIAO ESP32-S3 Plus), drive the 7.09" Spectra 6 panel with the mainline epaper_spi Seeed-reTerminal-E1004 model, and build dashboards with buttons, HA data, and multi-page layouts.
title: ESPHome Cookbook
keywords:
  - ePaper display
  - ESPHome
  - Home Assistant
  - EE02
  - GDEB0709E01
  - Spectra 6
  - 7.09 inch
  - XIAO ESP32-S3 Plus
image: https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/1.webp
sidebar_position: 2
slug: /7inch09_kit_with_esphome
last_update:
  date: 12/23/2026
  author: Clair
createdAt: '2026-12-23'
updatedAt: '2026-12-23'
url: https://wiki.seeedstudio.com/7inch09_kit_with_esphome/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# ESPHome Cookbook: 7.09" High-Resolution Color ePaper DIY Kit

:::tip Read the main ESPHome guide first
This page is the **7.09" DIY Kit-specific ESPHome cookbook**. The shared boilerplate — picking a flashing path, the generic YAML skeleton, connecting to Home Assistant — lives in **[Work with ESPHome](/epaper_work_with_esphome)**. Skim that first if you're new to ESPHome on Seeed ePaper.

:::note Looking for other workflows?
For the no-code path see the [getting-started guide (SenseCraft Seeedash)](/getting_started_with_7inch09_high_resolution_color_epaper_diy_kit). For Arduino IDE, see the Arduino section of the same guide.
:::

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-ePaper-DIY-Kit-7-09inch-Color-ePaper-Display-p-7074.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong></a>
</div>

## Introduction

[Home Assistant](https://www.home-assistant.io/) is a powerful open-source home automation platform that allows you to control and monitor your smart home devices from a single, unified interface. Combined with [ESPHome](https://esphome.io/), the 7.09" High-Resolution Color ePaper DIY Kit becomes a high-resolution, six-color always-on dashboard: weather, calendars, sensor data, or any entity Home Assistant can see.

### Why the 7.09" Kit with Home Assistant?

1. **High resolution & six colors**: 1200×1600 at 282 PPI with Spectra™ 6 ink (black / white / red / yellow / blue / green) — sharp, readable, and colorful in any lighting condition including direct sunlight.

2. **Energy efficiency**: The ePaper only consumes power while refreshing, ideal for wall-mounted dashboards that show persistent information.

3. **Ready-made hardware**: The kit ships pre-assembled (enclosure, 3000mAh battery, antenna), so the only "DIY" part is the firmware — exactly what this cookbook covers.

### Display Model Note: Why `Seeed-reTerminal-E1004`?

:::important
ESPHome's mainline `epaper_spi` platform does not yet ship a dedicated model for the 7.09" panel (Good Display **GDEB0709E01**). However, the GDEB0709E01 is a same-architecture derivative of the 13.3" panel's **T133A01** controller family: identical dual-COG (dual chip-select) architecture, identical 1200×1600 resolution, and a register sequence verified byte-for-byte on Seeed hardware. ESPHome therefore drives the 7.09" panel correctly through the **`Seeed-reTerminal-E1004`** model — the only thing you must do is override the pins to match the EE02 driver board.

This has been verified working on the kit. When ESPHome adds a dedicated model in the future, migrating is just removing the pin overrides.
:::

## Pin Mapping (EE02)

The EE02 driver board wires the panel to the XIAO ESP32-S3 Plus as follows:

| Signal | GPIO | Note |
| :--- | :--- | :--- |
| SPI CLK | GPIO7 | XIAO D8 |
| SPI MOSI | GPIO9 | XIAO D10 (write-only, no MISO) |
| CS (primary COG) | GPIO44 | Dual-controller chip select 1 |
| CS1 (secondary COG) | GPIO41 | Dual-controller chip select 2 |
| DC | GPIO10 | Data/command |
| RST | GPIO38 | Panel reset |
| BUSY | GPIO4 | Ready = HIGH, hence `inverted: true` |
| Power enable | GPIO43 | Panel power rail |
| KEY1 / KEY2 / KEY3 | GPIO2 / GPIO3 / GPIO5 | Active low, external pull-ups |

:::caution
GPIO43/44 are the ESP32-S3's default UART TX/RX pins. Because the panel uses them for power-enable and CS, serial logging over UART0 is unavailable — the configurations below route logs to the built-in **USB-Serial-JTAG** port (`hardware_uart: USB_SERIAL_JTAG`), which shares the same USB-C connector used for flashing. No extra hardware needed.
:::

## Getting Started

### Materials Required

<div class="table-center">
  <table align="center">
    <tr>
      <th>7.09" High-Resolution Color ePaper DIY Kit</th>
      <th>Home Assistant Green</th>
    </tr>
    <tr>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/1.webp" style={{width:250, height:'auto'}}/></div></td>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/visionai-v2-ha/ha.png" style={{width:210, height:'auto'}}/></div></td>
    </tr>
    <tr>
      <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-ePaper-DIY-Kit-7-09inch-Color-ePaper-Display-p-7074.html" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong>
        </a>
      </div></td>
      <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/Home-Assistant-Green-p-5792.html" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong>
        </a>
      </div></td>
    </tr>
  </table>
</div>

We recommend using Home Assistant Green as the Home Assistant host for this tutorial, or you can use any Home Assistant host with a Supervisor. If you are new to Home Assistant, see the [installation guides](https://www.home-assistant.io/installation/) on the official website.

:::tip
The kit ships with SenseCraft Seeedash firmware. Flashing an ESPHome configuration **overwrites** it. If you want to go back to Seeedash later, re-flash the Seeedash firmware from the platform.
:::

### Step 1. Install ESPHome

Go to **Settings** -> **Add-ons** -> **ADD-ON STORE**, search **ESPHome**, click **INSTALL** and **START**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/01.png" style={{width:800, height:'auto'}}/></div>

:::tip
If you can't find ESPHome in the add-on store, make sure you're using a Home Assistant installation that supports add-ons (like Home Assistant OS or supervised installations). For other installation types, you can run the ESPHome Device Builder independently using Docker. See the [official ESPHome documentation](https://esphome.io/guides/getting_started_hassio) for more details.
:::

### Step 2. Add a new device

Go to ESPHome and click on **NEW DEVICE**. Give the device a name you like and select **ESP32-S3** for chip type, then click on **SKIP**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/06.png" style={{width:800, height:'auto'}}/></div>

After you create a new device, click **EDIT**.

### Step 3. Install firmware

This is a very basic example and will show "Hello World!" on the display. Replace the whole YAML with the configuration below (fill in your Wi-Fi credentials and API keys).

```yaml
esphome:
  name: epaper-709
  friendly_name: "7.09 Spectra 6"

esp32:
  board: seeed_xiao_esp32s3
  framework:
    type: esp-idf

# 7.09" frame buffer is ~960KB — Octal PSRAM is REQUIRED
psram:
  mode: octal
  speed: 80MHz

# GPIO43 is the panel power pin, so logs go over USB-Serial-JTAG
logger:
  hardware_uart: USB_SERIAL_JTAG

api:
  encryption:
    key: !secret api_encryption_key

ota:
  - platform: esphome
    password: !secret ota_password

wifi:
  ssid: !secret wifi_ssid
  password: !secret wifi_password
  ap:
    ssid: "epaper-709 Fallback"
    password: "ChangeMe123"

captive_portal:

font:
  - file: "gfonts://Inter@700"
    id: font1
    size: 48

spi:
  clk_pin: GPIO7
  mosi_pin: GPIO9

display:
  - platform: epaper_spi
    id: epd
    model: Seeed-reTerminal-E1004     # same dual-CS 1200x1600 family as the 7.09" panel
    cs_pin: GPIO44                    # primary COG
    cs1_pin: GPIO41                   # secondary COG
    dc_pin: GPIO10
    reset_pin: GPIO38
    busy_pin:
      number: GPIO4
      inverted: true                  # panel ready = HIGH, driver assumes idle = LOW
    enable_pin: GPIO43                # panel power enable
    rotation: 90°                     # native portrait 1200x1600 -> landscape 1600x1200
    update_interval: never            # full refresh ~27s; trigger via button/API instead
    lambda: |-
      it.fill(Color(255, 255, 255));  // ALWAYS fill first: buffer default is not white
      it.print(100, 100, id(font1), Color(0, 0, 0), "Hello World!");
```

:::note Requirements
- **ESPHome 2025.11.1 or later** is needed for the `epaper_spi` platform and the `Seeed-reTerminal-E1004` model.
- **Octal PSRAM is mandatory** — the 1200×1600 four-bit frame buffer (~960 KB) does not fit in internal SRAM.
- **Always `it.fill()` first.** The frame buffer is cleared to black by default, not white.
:::

Click **INSTALL** to install the code to the device. As with all Seeed ePaper kits you can install **through browser** (download firmware, then upload via [web.esphome.io](https://web.esphome.io) with a USB cable), **through host** (device plugged into the Home Assistant host), or **through Wi-Fi** (after the first USB flash). The full step-by-step for each path with screenshots lives in the [shared guide](/epaper_work_with_esphome#install-firmware).

The first boot takes a couple of minutes; the panel refresh itself takes **~27 seconds** with an audible buzz during the booster init phase — both are normal. When it finishes you will see "Hello World!" on the display.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/15_result.webp" style={{width:400, height:'auto'}}/></div>

## Basic usages

### 1. Display shapes and six colors

The Spectra™ 6 panel natively renders black, white, red, yellow, blue, and green. ESPHome quantifies any `Color` you draw to the nearest of the six inks.

```yaml
font:
  - file: "gfonts://Inter@700"
    id: font1
    size: 48

spi:
  clk_pin: GPIO7
  mosi_pin: GPIO9

display:
  - platform: epaper_spi
    id: epd
    model: Seeed-reTerminal-E1004
    cs_pin: GPIO44
    cs1_pin: GPIO41
    dc_pin: GPIO10
    reset_pin: GPIO38
    busy_pin:
      number: GPIO4
      inverted: true
    enable_pin: GPIO43
    rotation: 90°
    update_interval: never
    lambda: |-
      const auto BLACK  = Color(0, 0, 0);
      const auto WHITE  = Color(255, 255, 255);
      const auto RED    = Color(255, 0, 0);
      const auto YELLOW = Color(255, 255, 0);
      const auto BLUE   = Color(0, 0, 255);
      const auto GREEN  = Color(0, 255, 0);

      it.fill(WHITE);   // ALWAYS fill first

      // Title
      it.printf(800, 30, id(font1), BLACK, TextAlign::TOP_CENTER, "7.09\" Spectra 6");
      it.line(40, 130, 1560, 130, BLACK);

      // Six color swatches (each 220x160) — a first-light check for all six inks
      it.filled_rectangle( 60, 180, 220, 160, BLACK);
      it.filled_rectangle(310, 180, 220, 160, WHITE);
      it.filled_rectangle(560, 180, 220, 160, RED);
      it.filled_rectangle(810, 180, 220, 160, YELLOW);
      it.filled_rectangle(1060, 180, 220, 160, BLUE);
      it.filled_rectangle(1310, 180, 220, 160, GREEN);
      it.rectangle(310, 180, 220, 160, BLACK); // outline the white swatch
```

With `rotation: 90°` the drawable area is **1600×1200** (landscape); without it, 1200×1600 portrait. All coordinates below assume landscape.

### 2. Buttons: refresh and page switching

The kit's three rear buttons (KEY1/KEY2/KEY3 = GPIO2/3/5) are perfect triggers for a display that refreshes in ~27 s: instead of a periodic `update_interval`, you update on demand.

```yaml
esphome:
  name: epaper-709
  friendly_name: "7.09 Spectra 6"
  on_boot:
    priority: -100
    then:
      - wait_until:
          condition: wifi.connected
          timeout: 30s
      - delay: 1s
      - component.update: epd    # paint once after boot

# ... psram / logger / api / ota / wifi / captive_portal same as Step 3 ...

spi:
  clk_pin: GPIO7
  mosi_pin: GPIO9

binary_sensor:
  - platform: gpio
    id: key1
    name: "KEY1 Refresh"
    pin: { number: GPIO2, mode: { input: true, pullup: true }, inverted: true }
    filters:
      - delayed_on: 20ms
    on_press:
      then:
        - component.update: epd

  - platform: gpio
    id: key2
    name: "KEY2 Next Page"
    pin: { number: GPIO3, mode: { input: true, pullup: true }, inverted: true }
    filters:
      - delayed_on: 20ms
    on_press:
      then:
        - display.page.show_next: epd
        - component.update: epd

  - platform: gpio
    id: key3
    name: "KEY3 Prev Page"
    pin: { number: GPIO5, mode: { input: true, pullup: true }, inverted: true }
    filters:
      - delayed_on: 20ms
    on_press:
      then:
        - display.page.show_previous: epd
        - component.update: epd

font:
  - file: "gfonts://Inter@700"
    id: font_small
    size: 28
  - file: "gfonts://Noto Sans SC@500"
    id: font_medium
    size: 40

display:
  - platform: epaper_spi
    id: epd
    model: Seeed-reTerminal-E1004
    cs_pin: GPIO44
    cs1_pin: GPIO41
    dc_pin: GPIO10
    reset_pin: GPIO38
    busy_pin:
      number: GPIO4
      inverted: true
    enable_pin: GPIO43
    rotation: 90°
    update_interval: never
    pages:
      - id: page_clock
        lambda: |-
          it.fill(Color(255, 255, 255));
          it.printf(800, 400, id(font_medium), Color(0, 0, 0),
                    TextAlign::CENTER, "Page 1: clock / dashboard");
      - id: page_swatch
        lambda: |-
          it.fill(Color(255, 255, 255));
          it.filled_rectangle(560, 400, 220, 160, Color(255, 0, 0));
          it.printf(800, 620, id(font_small), Color(0, 0, 0),
                    TextAlign::CENTER, "Page 2: your second page");
```

KEY1 forces a refresh of the current page, KEY2/KEY3 flip pages — matching the Seeedash firmware behavior the kit ships with.

### 3. Display information from Home Assistant

Once the device is online it appears in Home Assistant under **Settings -> Devices & Services**. Any entity can then be pulled onto the screen.

```yaml
# Get info from HA, as string format
text_sensor:
  - platform: homeassistant
    entity_id: weather.forecast_home
    id: myWeather
    internal: true
  - platform: homeassistant
    entity_id: weather.forecast_home
    id: myTemperature
    attribute: "temperature"
    internal: true

# Get info from HA, as float format
sensor:
  - platform: homeassistant
    entity_id: weather.forecast_home
    id: myPressure
    attribute: "pressure"
    internal: true
  - platform: wifi_signal
    id: wifi_rssi
    name: "WiFi RSSI"
    update_interval: 60s

time:
  - platform: homeassistant
    id: esphome_time

# ... fonts / spi / display same as above, lambda example:
#    lambda: |-
#      it.fill(Color(255, 255, 255));
#      it.printf(100, 100, id(font1), Color(0, 0, 0), "%s", id(myWeather).state.c_str());
#      it.printf(100, 200, id(font1), Color(0, 0, 0), "%s C", id(myTemperature).state.c_str());
#      it.printf(100, 300, id(font1), Color(0, 0, 0), "%.1f hPa", id(myPressure).state);
#      auto now = id(esphome_time).now();
#      if (now.is_valid()) {
#        it.strftime(100, 400, id(font1), Color(0, 0, 255), "%Y-%m-%d %H:%M:%S", now);
#      }
#      it.printf(100, 500, id(font1), Color(255, 0, 0), "WiFi RSSI: %.0f dBm", id(wifi_rssi).state);
```

:::tip
If your Home Assistant has no weather entity yet, install the **Open-Meteo** integration from the integration store — it provides `weather.forecast_home` out of the box.
:::

### 4. Display images

```yaml
image:
  - file: /config/esphome/image/photo.jpg   # png or jpg
    id: myImage
    type: BINARY
    resize: 1600x1200                        # match the rotated panel size
    invert_alpha: true

spi:
  clk_pin: GPIO7
  mosi_pin: GPIO9

display:
  - platform: epaper_spi
    id: epd
    model: Seeed-reTerminal-E1004
    cs_pin: GPIO44
    cs1_pin: GPIO41
    dc_pin: GPIO10
    reset_pin: GPIO38
    busy_pin:
      number: GPIO4
      inverted: true
    enable_pin: GPIO43
    rotation: 90°
    update_interval: never
    lambda: |-
      it.fill(Color(255, 255, 255));
      it.image(0, 0, id(myImage));
```

:::caution
`type: BINARY` renders black/white only. For six-color images, `type: RGB565` (or `RGB`) lets the driver quantize to the Spectra 6 palette — test with your content to see which looks better.
:::

## Demo: Dashboard with clock, weather and Wi-Fi status

Putting it together: a complete, hardware-verified configuration for the kit — six-color swatches, clock, Wi-Fi signal, and page footer. KEY1 refreshes, KEY2/KEY3 switch pages.

<details>

<summary>Click here to preview the full code</summary>

```yaml
# =============================================================================
# 7.09" Spectra 6 Color ePaper DIY Kit — ESPHome dashboard
# Hardware: XIAO ePaper driver board EE02 (XIAO ESP32-S3 Plus)
#           + 7.09" Spectra 6 panel (Good Display GDEB0709E01, 1200x1600)
# Requires: ESPHome >= 2025.11.1 (epaper_spi platform)
# =============================================================================
substitutions:
  device_name: epaper-709
  friendly_name: "7.09 Spectra 6 Demo"

esphome:
  name: ${device_name}
  friendly_name: ${friendly_name}
  on_boot:
    priority: -100
    then:
      - wait_until:
          condition: wifi.connected
          timeout: 30s
      - delay: 1s
      - component.update: epd

esp32:
  board: seeed_xiao_esp32s3
  framework:
    type: esp-idf

psram:
  mode: octal
  speed: 80MHz

logger:
  hardware_uart: USB_SERIAL_JTAG   # GPIO43 is the panel power pin

api:
  encryption:
    key: !secret api_encryption_key

ota:
  - platform: esphome
    password: !secret ota_password

wifi:
  ssid: !secret wifi_ssid
  password: !secret wifi_password
  ap:
    ssid: "${device_name} Fallback"
    password: "ChangeMe123"

captive_portal:

spi:
  clk_pin: GPIO7
  mosi_pin: GPIO9

font:
  - file: "gfonts://Noto Sans SC@700"
    id: font_large
    size: 72
  - file: "gfonts://Noto Sans SC@500"
    id: font_medium
    size: 40
  - file: "gfonts://Noto Sans SC@400"
    id: font_small
    size: 28

binary_sensor:
  - platform: gpio
    id: key1
    name: "KEY1 Refresh"
    pin: { number: GPIO2, mode: { input: true, pullup: true }, inverted: true }
    filters:
      - delayed_on: 20ms
    on_press:
      then:
        - component.update: epd

  - platform: gpio
    id: key2
    name: "KEY2 Next Page"
    pin: { number: GPIO3, mode: { input: true, pullup: true }, inverted: true }
    filters:
      - delayed_on: 20ms
    on_press:
      then:
        - display.page.show_next: epd
        - component.update: epd

  - platform: gpio
    id: key3
    name: "KEY3 Prev Page"
    pin: { number: GPIO5, mode: { input: true, pullup: true }, inverted: true }
    filters:
      - delayed_on: 20ms
    on_press:
      then:
        - display.page.show_previous: epd
        - component.update: epd

sensor:
  - platform: wifi_signal
    id: wifi_rssi
    name: "WiFi RSSI"
    update_interval: 60s

time:
  - platform: homeassistant
    id: esphome_time

display:
  - platform: epaper_spi
    id: epd
    model: Seeed-reTerminal-E1004     # 1200x1600 dual-CS 6-color, same family as this panel
    cs_pin: GPIO44
    cs1_pin: GPIO41
    dc_pin: GPIO10
    reset_pin: GPIO38
    busy_pin:
      number: GPIO4
      inverted: true
    enable_pin: GPIO43
    rotation: 90°
    update_interval: never            # full refresh ~27s, trigger via KEY1 / API
    lambda: |-
      const auto BLACK  = Color(0, 0, 0);
      const auto WHITE  = Color(255, 255, 255);
      const auto RED    = Color(255, 0, 0);
      const auto YELLOW = Color(255, 255, 0);
      const auto BLUE   = Color(0, 0, 255);
      const auto GREEN  = Color(0, 255, 0);

      it.fill(WHITE);   // must fill first: buffer default is not white

      // Title
      it.printf(800, 30, id(font_large), BLACK, TextAlign::TOP_CENTER,
                "7.09\" Spectra 6");
      it.line(40, 130, 1560, 130, BLACK);

      // Six color swatches (each 220x160)
      it.filled_rectangle( 60, 180, 220, 160, BLACK);
      it.filled_rectangle(310, 180, 220, 160, WHITE);
      it.filled_rectangle(560, 180, 220, 160, RED);
      it.filled_rectangle(810, 180, 220, 160, YELLOW);
      it.filled_rectangle(1060, 180, 220, 160, BLUE);
      it.filled_rectangle(1310, 180, 220, 160, GREEN);
      it.rectangle(310, 180, 220, 160, BLACK);

      // Info block
      it.printf(60, 400, id(font_medium), BLACK, "EE02 + ESPHome (epaper_spi)");
      it.printf(60, 460, id(font_small), BLACK, "Model: Seeed-reTerminal-E1004 (GDEB0709E01)");
      it.printf(60, 510, id(font_small), BLACK, "1600x1200 landscape, 6 colors, full refresh ~27s");

      // Clock + Wi-Fi
      auto now = id(esphome_time).now();
      if (now.is_valid()) {
        it.strftime(60, 620, id(font_medium), BLUE, "%Y-%m-%d %H:%M:%S", now);
      }
      it.printf(60, 700, id(font_small), RED, "WiFi RSSI: %.0f dBm", id(wifi_rssi).state);

      // Footer
      it.line(40, 1140, 1560, 1140, BLACK);
      it.printf(800, 1155, id(font_small), BLACK, TextAlign::TOP_CENTER,
                "KEY1=Refresh  KEY2/KEY3=Pages");
```

</details>

The screen shows the title bar, all six inks as swatches, the running clock and Wi-Fi signal:

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/15_result.webp" style={{width:400, height:'auto'}}/></div>

## FAQ

### Q1: The screen shows nothing after the first flash

- Double-check `psram:` is present — without Octal PSRAM the ~960 KB frame buffer allocation fails and nothing renders.
- Make sure `it.fill(...)` is the first drawing call; the buffer is black by default.
- Verify BUSY is configured `inverted: true` (panel ready = HIGH) and `enable_pin: GPIO43` is set — without the power-enable pin the panel never powers up.

### Q2: The refresh takes forever / buzzes

That is expected. A full Spectra 6 refresh takes **~27 s at 25°C** (slower near 0°C), and the booster circuit audibly buzzes during init. Never power-cut the panel mid-refresh — the frame freezes at an intermediate state. This is why the examples use `update_interval: never` with button/API triggers instead of periodic updates below 30 s.

### Q3: Where did the serial log go?

GPIO43/44 are the ESP32-S3's default UART pins and are used by the panel (power enable + CS). Logs therefore come out of the **USB-Serial-JTAG** port — the same USB-C connector, no extra hardware. In ESPHome this is `logger: hardware_uart: USB_SERIAL_JTAG`.

### Q4: Can I upload a new program when the device is offline?

Use the USB path (browser install via [web.esphome.io](https://web.esphome.io) or ESPHome Device Builder "Plug into this computer"). If the device was in deep sleep, press and hold **Boot** next to the USB-C port, tap **Reset**, release Boot, then replug the cable.

## Reference & Resources

- [ESPHome epaper_spi component](https://esphome.io/components/display/epaper_spi)
- [ESPHome display basics](https://esphome.io/components/display/)
- [Seeed_GFX2 repository](https://github.com/Seeed-Studio/Seeed_GFX2) — the hardware-verified register source behind this panel's support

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
