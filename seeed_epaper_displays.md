# Seeed ePaper Displays — Product Matrix Overview

URL: https://wiki.seeedstudio.com/seeed_epaper_displays/

## Introduction

ePaper (electronic paper) only consumes power when its content changes, which makes it the ideal display technology for **always-on information panels** — digital signage, smart-home dashboards, electronic shelf labels, meeting-room boards, photo frames, and more.

Seeed Studio offers an end-to-end ePaper portfolio organized around three product lines:

1. **reTerminal E Series** — fully integrated, ready-to-use ePaper terminals (just power them on).
2. **Driver / Expansion Boards** — pair an MCU with universal or large-format ePaper screens to build your own product.
3. **DIY Kits & Bare Panels** — designed for the maker community, optimized for specific platforms such as TRMNL or XIAO.

All three lines share the **same software ecosystem**: SenseCraft Seeedash (no-code), Home Assistant / ESPHome, TRMNL, Arduino / ESP-IDF / PlatformIO, Zephyr, plus visual UI tools like SquareLine Vision, EEZ Studio, and Lopaka. Pick a hardware family, and the rest of the toolchain stays the same.

 ![](https://files.seeedstudio.com/wiki/reterminal_e10xx/img/206.png)

## Choose by Form-Factor

If you are not sure where to start, use this decision matrix:

| I want to… | Recommended product line | Why |
| --- | --- | --- |
| Power on an ePaper dashboard out of the box, no soldering, no extra wiring | [**reTerminal E Series →**](https://wiki.seeedstudio.com/reterminal_e10xx_main_page) | Battery, enclosure, T/H sensor, buzzer, buttons, and Wi-Fi all integrated. Ships with SenseCraft Seeedash firmware. |
| Pair an existing ePaper screen (24-pin, 50-pin, 13.3", 10.3", etc.) with an MCU and battery | [**Driver / Expansion Board Series →**](https://wiki.seeedstudio.com/xiao_epaper_display_board_overview) | Driver boards (EE0x for ESP32-S3, EN0x for nRF52840) provide JST battery connector, charging IC, reset button, and user buttons. |
| Build a TRMNL-compatible dashboard with a maker-friendly DIY kit | [**TRMNL 7.5" (OG) DIY Kit →**](https://wiki.seeedstudio.com/trmnl_7inch5_diy_kit_main_page) | Pre-tuned for the TRMNL platform; supports ESPHome and Arduino too. |
| Plug a 7.5" ePaper panel directly into a Seeed Studio XIAO module | [**XIAO 7.5" ePaper Panel →**](https://wiki.seeedstudio.com/xiao_075inch_epaper_panel) | Bare panel + breakout that mates with any XIAO board; minimal footprint. |

## reTerminal E Series — Integrated ePaper Terminals

Four ESP32-S3 powered terminals, sharing the same enclosure family, software stack, and battery design. Differences are screen size, color vs. monochrome, touch, and battery life.

| reTerminal E1001 | reTerminal E1002 | reTerminal E1003 | reTerminal E1004 |
| --- | --- | --- | --- |
| ![](https://files.seeedstudio.com/wiki/reterminal_e10xx/img/24.jpg) | ![](https://files.seeedstudio.com/wiki/reterminal_e10xx/img/25.jpg) | ![](https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1003/2-reTerminal-E1003-Epaper-Display.jpg) | ![](https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1004/2-reterminal-e1004-epaper-display.jpg) |
| **7.5" Monochrome**<br>4-level grayscale<br>~3-month battery | **7.3" Full Color**<br>E Ink Spectra 6<br>~3-month battery | **10.3" Monochrome**<br>16-level grayscale + Touch<br>~6-month battery | **13.3" Full Color**<br>E Ink Spectra 6<br>~6-month battery |
| [**E1001 Wiki →**](https://wiki.seeedstudio.com/getting_started_with_reterminal_e1001) | [**E1002 Wiki →**](https://wiki.seeedstudio.com/getting_started_with_reterminal_e1002) | [**E1003 Wiki →**](https://wiki.seeedstudio.com/getting_started_with_reterminal_e1003) | [**E1004 Wiki →**](https://wiki.seeedstudio.com/getting_started_with_reterminal_e1004) |

> **TIP**: For a side-by-side specification comparison (resolution, refresh time, partial-refresh support, certifications, MSRP, etc.) and detailed software-support matrix, head to the dedicated **[reTerminal E Series Overview](https://wiki.seeedstudio.com/reterminal_e10xx_main_page)**.

## Driver / Expansion Board Series — BYO Screen

If you already have (or want to source separately) a 24-pin, 50-pin, 10.3", or 13.3" ePaper panel, the driver-board family gives you the carrier electronics — battery management, buttons, charging IC, and the MCU.

### ESP32-S3 driver boards (Wi-Fi / BLE, SenseCraft Seeedash)

| Board | Targeted screens | Highlights | Wiki |
| --- | --- | --- | --- |
| **EE02** | 13.3" Spectra 6 | Dedicated large-format color driver; Wi-Fi + BLE; ideal for digital signage. | [EE02 →](https://wiki.seeedstudio.com/getting_started_with_ee02) |
| **EE03** | 10.3" Monochrome (high-speed refresh) | Built-in T-CON timing; onboard SHT40 for waveform compensation; XIAO ESP32-S3 Plus. | [EE03 →](https://wiki.seeedstudio.com/getting_started_with_ee03) |
| **EE04** | 24-pin / 50-pin universal | Jumper-selectable pin layout; works with most off-the-shelf small ePaper screens. | [EE04 →](https://wiki.seeedstudio.com/epaper_ee04) |
| **EE05** | 24-pin universal (latest) | Refreshed layout of EE04; same XIAO ESP32-S3 base, latest firmware support. | [EE05 →](https://wiki.seeedstudio.com/epaper_ee05) |

### nRF52840 driver boards (BLE / NFC, ultra-low-power)

| Board | Targeted screens | Highlights | Wiki |
| --- | --- | --- | --- |
| **EN04** | 24-pin / 50-pin universal | Bluetooth LE + NFC; XIAO nRF52840 Plus; ideal for ESLs and offline tags. | [EN04 →](https://wiki.seeedstudio.com/epaper_EN04) |
| **EN05** | 24-pin universal (latest) | Refreshed layout of EN04; same nRF52840 base with latest firmware support. | [EN05 →](https://wiki.seeedstudio.com/epaper_en05) |

### Boards designed for XIAO modules

| Board | Description | Wiki |
| --- | --- | --- |
| **XIAO eInk Expansion Board v2** | Plug-and-play expansion board for any XIAO module; supports popular small ePaper screens. | [v2 →](https://wiki.seeedstudio.com/xiao_eink_expansion_board_v2) |
| **XIAO ePaper Breakout Board** | The original breakout board for XIAO + ePaper; well documented with OpenEpaperLink (OEPL) support. | [Breakout →](https://wiki.seeedstudio.com/XIAO-eInk-Expansion-Board) |

> **TIP**: A consolidated **[ePaper Driver Board Overview](https://wiki.seeedstudio.com/xiao_epaper_display_board_overview)** is also available, with feature lists for each board side-by-side.

## DIY Kits & Bare Panels

For makers who prefer assembling everything themselves, three flexible options:

| Product | What is in the box / what it is | Best for | Wiki |
| --- | --- | --- | --- |
| **TRMNL 7.5" (OG) DIY Kit**<br>![](https://files.seeedstudio.com/wiki/XIAO_Gadget/TRMNL_Kit_Pic/head.webp) | 7.5" monochrome ePaper + ESP32 driver board + acrylic stand. Pre-tuned for the TRMNL cloud platform; also runs ESPHome and Arduino. | The fastest path to a TRMNL-style dashboard at the lowest BOM cost. | [TRMNL Kit →](https://wiki.seeedstudio.com/trmnl_7inch5_diy_kit_main_page) |
| **7.09" High-Resolution Color ePaper DIY Kit**<br>![](https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/1.webp) | 7.09" Spectra™ 6 six-color ePaper (1200×1600 @ 282 PPI) + XIAO ePaper Display Board EE02 (ESP32-S3). Pre-assembled with enclosure, 3000mAh battery, and antenna; ships with SenseCraft Seeedash firmware pre-flashed. | High-resolution color dashboards and photo frames with zero coding out of the box. | [7.09" Kit →](https://wiki.seeedstudio.com/getting_started_with_7inch09_high_resolution_color_epaper_diy_kit) |
| **XIAO 7.5" ePaper Panel**<br>![](https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/100.webp) | Bare 7.5" ePaper panel with an FPC connector that mates directly to a XIAO module footprint. | Compact, low-cost projects where you already have a XIAO and want to add a screen. | [XIAO Panel →](https://wiki.seeedstudio.com/xiao_075inch_epaper_panel) |

## Software Ecosystem at a Glance

Every Seeed ePaper product converges into the same software ecosystem. Pick the workflow that matches your skill level — you can mix and match:

| Tool / Platform | Type | What it does | Compatible with |
| --- | --- | --- | --- |
| [**SenseCraft Seeedash**](https://wiki.seeedstudio.com/sensecraft_hmi_overview) | No-code (cloud) | AI Generator, Gallery, Canvas, RSS / Web Content, OTA deployment. The default firmware on reTerminal E Series. | reTerminal E1001 / E1002 / E1003 / E1004 · EE02 · EE03 · EE04 · EE05 |
| [**ESPHome / Home Assistant**](https://wiki.seeedstudio.com/epaper_work_with_esphome) | YAML-based | Native Home Assistant integration; build dashboards declaratively in YAML. | reTerminal E1001 / E1002 / E1004 · EE04 · TRMNL DIY Kit · XIAO 7.5" Panel |
| [**TRMNL**](https://wiki.seeedstudio.com/reterminal_e10xx_trmnl) | Cloud dashboard | Plug-in driven dashboards (calendar, news, weather, finance, custom data). | reTerminal E1001 · E1002 (mono mode) · TRMNL 7.5" DIY Kit · XIAO 7.5" Panel |
| [**Arduino / PlatformIO / ESP-IDF**](https://wiki.seeedstudio.com/reterminal_e10xx_with_arduino) | Code (C/C++) | Full programmatic control: GPIO, sensors, network, custom rendering. | All ESP32-S3 products (E1001–E1004, EE02–EE05, TRMNL Kit, XIAO Panel) |
| [**Zephyr RTOS**](https://wiki.seeedstudio.com/epaper_work_with_zephyr) | RTOS | Upstream Zephyr board workflow with west, device tree, kernel services, drivers, flashing, and debugging. | reTerminal E1001 / E1002 / E1003 |
| [**SquareLine Vision**](https://wiki.seeedstudio.com/reterminal_e10xx_with_squareline_vision) | Visual UI design | Drag-and-drop LVGL UI in the browser, then export ready-to-compile code. | reTerminal E1001 / E1002 |
| [**EEZ Studio**](https://wiki.seeedstudio.com/reterminal_e10xx_with_eezstudio) | Visual UI design | Design HMI screens visually and deploy through Arduino IDE. | reTerminal E1001 / E1002 · EE04 |
| [**Lopaka**](https://wiki.seeedstudio.com/reterminal_e10xx_with_lopaka) | Visual UI design | Web-based drawing tool that exports code for monochrome and color ePaper layouts. | reTerminal E1001 / E1002 |
| [**OpenEPaperLink / OpenDisplay**](https://wiki.seeedstudio.com/EN04_opendisplay) | Open-source firmware (BLE) | BLE-driven open-source ePaper firmware. OpenDisplay targets EN04 out of the box; OEPL Config Builder targets the Breakout Board + XIAO nRF52840 DIY path. | EN04 · XIAO ePaper Breakout Board |

## Application Tutorials Index

Each tutorial below walks through one platform end-to-end:

### Smart-home & dashboard frameworks

- [Work with ESPHome](https://wiki.seeedstudio.com/epaper_work_with_esphome) — main reference: flashing paths, generic YAML skeleton, Home Assistant integration. Per-product cookbooks: [reTerminal E (Basic)](https://wiki.seeedstudio.com/reterminal_e10xx_with_esphome), [reTerminal E (Advanced)](https://wiki.seeedstudio.com/reterminal_e10xx_with_esphome_advanced), [EE04](https://wiki.seeedstudio.com/EE04_with_esphome_advanced), [XIAO 7.5" Panel](https://wiki.seeedstudio.com/xiao_075inch_epaper_panel_esphome), [TRMNL DIY Kit](https://wiki.seeedstudio.com/ogdiy_kit_works_with_esphome).
- [Work with TRMNL](https://wiki.seeedstudio.com/reterminal_e10xx_trmnl) — deploy E-Ink dashboards through the TRMNL cloud platform. One single article now covers reTerminal E1001/E1002, the TRMNL DIY Kit, and the XIAO 7.5" ePaper Panel — pick your hardware in the tabs.

### No-code / visual UI design tools

- [Work with SenseCraft Seeedash](https://wiki.seeedstudio.com/EE04_with_hmi) — Seeed's no-code visual interface platform; covers reTerminal E Series and EE0x driver boards.
- [Work with SquareLine Vision](https://wiki.seeedstudio.com/reterminal_e10xx_with_squareline_vision)
- [Work with EEZ Studio](https://wiki.seeedstudio.com/reterminal_e10xx_with_eezstudio) — combined reTerminal E Series + EE04 LVGL workflow.
- [Work with Lopaka](https://wiki.seeedstudio.com/reterminal_e10xx_with_lopaka)

### Code-based development

- [Work with Arduino](https://wiki.seeedstudio.com/epaper_work_with_arduino) — main reference: IDE setup, `Seeed_GFX` library, `driver.h` generation. Per-product cookbooks: reTerminal E Series — [ePaper Display](https://wiki.seeedstudio.com/reterminal_e10xx_with_arduino) & [Onboard Peripherals](https://wiki.seeedstudio.com/reterminal_e10xx_with_arduino_peripherals), [TRMNL DIY Kit](https://wiki.seeedstudio.com/ogdiy_kit_works_with_arduino), [XIAO 7.5" Panel](https://wiki.seeedstudio.com/xiao_075inch_epaper_panel_arduino).
- [Work with PlatformIO](https://wiki.seeedstudio.com/epaper_work_with_platformio) — main reference: VS Code setup, `platformio.ini` configuration, `Seeed_GFX` setup, and per-product PlatformIO environment selection. Per-product cookbook: [EE04 / EE0x PlatformIO](https://wiki.seeedstudio.com/ee04_with_platformio).
- [Work with Zephyr](https://wiki.seeedstudio.com/epaper_work_with_zephyr) — entry page for Zephyr RTOS support on reTerminal E1001, E1002, and E1003, with official Zephyr board documentation links and board targets.

### Open-source ESL / OEPL

- [Work with OpenEPaperLink / OpenDisplay](https://wiki.seeedstudio.com/EN04_opendisplay) — single article covers the EN04 BLE kit and the ePaper Breakout Board + XIAO nRF52840 DIY path.

## Resources

- [SenseCraft Seeedash Documentation](https://wiki.seeedstudio.com/sensecraft_hmi_overview/)
- [ESP32-S3 Datasheet](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/esp32-s3_datasheet.pdf)
- [XIAO Series Overview](https://wiki.seeedstudio.com/xiao_topic_page/)
- [Seeed Studio ePaper Category Store](https://www.seeedstudio.com/catalogsearch/result/?q=epaper)

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
