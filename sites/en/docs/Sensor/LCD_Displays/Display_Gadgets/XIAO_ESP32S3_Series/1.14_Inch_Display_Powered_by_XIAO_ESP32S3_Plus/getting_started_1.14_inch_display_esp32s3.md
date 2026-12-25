---
description: "XIAO 1.14-inch 135x240 IPS LCD expansion board powered by XIAO ESP32-S3 Plus with PDM microphone, 6-axis IMU, Grove I2C port, user buttons, and Li-Po battery management."
title: Getting Started with XIAO 1.14'' IPS Display (ESP32-S3)
keywords:
  - XIAO
  - ESP32-S3
  - Display
  - LCD
  - 1.14
image: https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/logo_esp32s3.webp
slug: /getting_started_1.14_inch_display_esp32s3
sku: 100086099
sidebar_label: Getting Started
sidebar_position: 1
type: gettingstarted
last_update:
  date: 09/07/2026
  author: FaiyuetCik
createdAt: '2026-08-11'
updatedAt: '2026-09-16'
url: https://wiki.seeedstudio.com/getting_started_1.14_inch_display_esp32s3/
---

# Getting Started with XIAO 1.14'' IPS Display (ESP32-S3)

<div class="table-center">
  <table align="center">
    <tr><th>XIAO 1.14'' IPS Display (ESP32-S3)</th></tr>
    <tr><td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/114_ESP32S3Plus_display_hardware_hero.jpg" style={{width:600, height:'auto'}}/></div></td></tr>
    <tr><td><div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/1-14-Inch-Display-Powered-by-XIAO-ESP32-S3-Plus-p-6991.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong>
        </a>
    </div></td></tr>
  </table>
</div>

## Introduction

The 1.14'' IPS Display is an expansion board designed for the XIAO series, powered by the XIAO ESP32-S3 Plus. It features a 135×240 IPS color LCD, onboard PDM microphone, 6-axis IMU, Grove I2C connector, three user buttons, and battery voltage measurement — all integrated into a compact form factor.

This combination makes it an ideal platform for wearable devices, compact sensor nodes, portable instruments, and IoT prototyping where space is at a premium. With the ESP32-S3's dual-core processor, Wi-Fi, and Bluetooth capabilities, it extends the display into a wireless-connected device.

<div class="table-center">
  <table align="center">
    <tr><th>Specification</th><th>Detail</th></tr>
    <tr><td>Product Positioning</td><td>Sensing & Expansion</td></tr>
    <tr><td>Core Controller</td><td>Seeed Studio XIAO ESP32-S3 Plus</td></tr>
    <tr><td>Processor</td><td>ESP32-S3R8, Dual-Core, up to 240 MHz</td></tr>
    <tr><td>Memory</td><td>8 MB PSRAM + 16 MB Flash</td></tr>
    <tr><td>Wireless Connectivity</td><td>2.4 GHz Wi-Fi + BLE 5.0</td></tr>
    <tr><td>Display Type</td><td>1.14" IPS TFT LCD</td></tr>
    <tr><td>Resolution</td><td>135 × 240</td></tr>
    <tr><td>Display Driver</td><td>ST7789</td></tr>
    <tr><td>Display Interface</td><td>SPI</td></tr>
    <tr><td>Touch Input</td><td>No</td></tr>
    <tr><td>6-Axis IMU</td><td>Yes</td></tr>
    <tr><td>PDM Digital Microphone</td><td>Yes</td></tr>
    <tr><td>MicroSD Card Slot</td><td>No</td></tr>
    <tr><td>Grove I2C Connector</td><td>Yes</td></tr>
    <tr><td>User Buttons</td><td>3</td></tr>
    <tr><td>Battery Connector</td><td>2-pin JST, 3.7 V LiPo</td></tr>
    <tr><td>Battery Monitoring</td><td>Battery voltage monitoring via D16 ADC; battery level can be estimated from the measured voltage. Battery status detection is not supported.</td></tr>
    <tr><td>Expansion Interfaces</td><td>1x I2S Interface, 1x JTAG Interface, 3x User Button Interface</td></tr>
    <tr><td>Board Size</td><td>26 × 48 × 10.6 mm</td></tr>
    <tr><td>Best For</td><td>Sensor dashboards, Grove projects, physical controllers</td></tr>
  </table>
</div>

:::note
This display board is designed for the **XIAO ESP32-S3 Plus**. If you are using the XIAO nRF52840 Plus version, please refer to the [XIAO 1.14'' IPS Display (nRF52840)](/getting_started_1.14_inch_display_nrf52840) guide instead.
:::

:::note
The ESP32-S3 Plus uses D16 for voltage measurement. The voltage demo does not display battery percentage, and no charging-status signal is connected to an ESP32-S3 GPIO.
:::

## Hardware Overview

Before we start, refer to the following image to understand the physical layout of the 1.14'' IPS Display.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/114_ESP32S3Plus_display_hardware_overviewNEW.png" style={{width:1000, height:'auto'}}/></div>

### Pin Map

The 1.14'' IPS Display breaks out all XIAO ESP32-S3 Plus pins. The table below lists every pin, its net name on the display board, its function, and how it is connected to onboard peripherals.

<div class="table-center">
  <table align="center">
    <tr><th>XIAO Pin</th><th>Net Name</th><th>Function Description</th><th>Hardware Connection Notes</th></tr>
    <tr><td>D0</td><td>PDM_CLK</td><td>PDM digital microphone clock</td><td>Internally connected to PDM Mic</td></tr>
    <tr><td>D1</td><td>MIC_DATA</td><td>PDM digital microphone data</td><td>Internally connected to PDM Mic</td></tr>
    <tr><td>D2</td><td>LCD_CS</td><td>Screen chip select signal</td><td>Internally connected to LCD driver IC</td></tr>
    <tr><td>D3</td><td>LCD_DC</td><td>Screen data/command switch</td><td>Internally connected to LCD driver IC</td></tr>
    <tr><td>D4</td><td>SDA</td><td>I2C data bus</td><td>Bus sharing: internally connected to IMU; externally exposed to Grove I2C connector</td></tr>
    <tr><td>D5</td><td>SCL</td><td>I2C clock bus</td><td>Bus sharing: internally connected to IMU; externally exposed to Grove I2C connector</td></tr>
    <tr><td>D6</td><td>BTN_A</td><td>Physical button A (left)</td><td>Internally connected to front-left microswitch with external 1 KΩ pull-up. Externally exposed as U1 test pad</td></tr>
    <tr><td>D7</td><td>BTN_B</td><td>Physical button B (right)</td><td>Internally connected to front-right microswitch with external 1 KΩ pull-up. Externally exposed as U2 test pad</td></tr>
    <tr><td>D8</td><td>SCK</td><td>Hardware SPI clock</td><td>Internally connected to LCD driver IC</td></tr>
    <tr><td>D9</td><td>NC</td><td>Floating (reserved)</td><td>No physical connection</td></tr>
    <tr><td>D10</td><td>MOSI</td><td>Hardware SPI data output</td><td>Internally connected to LCD driver IC</td></tr>
    <tr><td>D11</td><td>I2S_SD</td><td>Audio data output</td><td>Externally exposed to bottom expansion pad</td></tr>
    <tr><td>D12</td><td>I2S_SCK</td><td>Audio bit clock</td><td>Externally exposed to bottom expansion pad</td></tr>
    <tr><td>D13</td><td>I2S_WS</td><td>Audio word select</td><td>Externally exposed to bottom expansion pad</td></tr>
    <tr><td>D14</td><td>IMU_INT</td><td>IMU motion hardware interrupt</td><td>Internally connected to 6-axis IMU for asynchronous wake-up</td></tr>
    <tr><td>D15</td><td>NC</td><td>Reserved (test point)</td><td>Connected to test point TP15 on PCB, no functional peripheral</td></tr>
    <tr><td>D16</td><td>BAT_ADC</td><td>Battery voltage detection</td><td>Internally connected to voltage divider circuit (316K / 160K). <strong>Do not use externally</strong></td></tr>
    <tr><td>D17</td><td>LCD_RST</td><td>Screen soft reset</td><td>Internally connected to LCD driver IC</td></tr>
    <tr><td>D18</td><td>LCD_BL</td><td>Screen backlight control</td><td>Internally connected to backlight driver circuit</td></tr>
    <tr><td>D19</td><td>BTN_C</td><td>Physical button C (side)</td><td>Internally connected to side microswitch with external 1 KΩ pull-up. Externally exposed as U3 test pad</td></tr>
  </table>
</div>


## Getting Started

This guide uploads a minimal **"Hello, XIAO"** sketch to the display board: the screen turns on its backlight, fills black, and prints **"Hello,"** and **"XIAO"** as two centered lines of large green text. It is the fastest way to confirm the screen and your development environment are working before diving into the individual peripheral demos.

### Software Preparation

You will need the following tools and libraries:

- **Arduino IDE** (version 1.8 or later)

<div class="download_arduino_container" style={{textAlign: 'center'}}>
    <a class="download_arduino_item" href="https://www.arduino.cc/en/software"><strong><span><font color={'FFFFFF'} size={"4"}>Download Arduino IDE</font></span></strong></a>
</div><br />

- **esp32 Boards by Espressif (3.3.11)** — add the following URL to **File > Preferences > Additional Boards Manager URLs**:

```
https://espressif.github.io/arduino-esp32/package_esp32_index.json
```

Then go to **Tools > Board > Boards Manager**, search for **esp32** and install version **3.3.11**.

- **Seeed_GFX2 (Manual Installation)** — this library is not available in the Library Manager and must be installed manually:

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/Seeed-Studio/Seeed_GFX2/archive/refs/tags/v1.0.0.zip" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}> Download Seeed_GFX2</font></span></strong>
    <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div><br />

**Step 1.** Click the button above to download `Seeed_GFX2` v1.0.0 as a ZIP file (pinned to a release tag so the tutorial stays reproducible). Alternatively, clone the repository from [Seeed-Studio/Seeed_GFX2](https://github.com/Seeed-Studio/Seeed_GFX2).

**Step 2.** In the Arduino IDE, go to **Sketch > Include Library > Add .ZIP Library...** and select the downloaded ZIP. The IDE reads `library.properties` and installs it into the correct `Seeed_GFX2` folder automatically — you do not need to rename the extracted folder. (To install manually instead, unzip the archive and rename the extracted folder to `Seeed_GFX2` before placing it in `Documents/Arduino/libraries/`.)

**Step 3.** Restart the Arduino IDE so the new library is detected.

:::tip
- **Seeed_GFX2** is Seeed Studio's graphics library built on a layered `Board` + `Panel Config` architecture. Each demo initializes the display with a single `display.begin<Board_..., Config_...>()` call — the **Board** template owns the pin map (CS/DC/SCK/MOSI/RST/BL), and the **Panel Config** bakes in the 135×240 resolution, color order, and orientation. No `driver.h` or manual pin setup is needed.
- On this board the sketch uses `Board_XIAO_1inch14_LCD<13, 12>` (RST=13, BL=12) with `Config_Seeed_1inch14_LCD_ST7789`.
:::

### Download the Code

The example sketch is available on GitHub:

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/Seeed-Projects/Display-Gadgets/tree/main/code_GFX2/getting_started_code/xiao_esp32s3_114_hello" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}> Download the Code</font></span></strong>
    <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div><br />

Navigate to `code_GFX2/getting_started_code/xiao_esp32s3_114_hello/` and open `xiao_esp32s3_114_hello.ino` in the Arduino IDE. **Download the complete folder** rather than copying the `.ino` source from the GitHub web view.

### Upload the Sketch

**Step 1.** Connect the XIAO ESP32-S3 Plus to your computer via the USB-C port.

**Step 2.** In Arduino IDE, select the board: **Tools > Board > esp32 > XIAO_ESP32S3_PLUS**.

**Step 3.** Select the correct **Port** under **Tools > Port**.

**Step 4.** Click the **Upload** button (→). The sketch will compile and upload to the board.

### Expected Output

After uploading, the screen lights up with a black background and shows two centered lines of large green text — **"Hello,"** on the first line and **"XIAO"** on the second. The greeting stays on screen without redrawing.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/114_ESP32S3Plus_display_hello.gif" style={{width:500, height:'auto'}}/></div>

If the display fails to initialize, the sketch prints the library error message to the serial monitor at **115200** baud. Open **Tools > Serial Monitor** and set the baud rate to 115200 to read it.

## What's Next

The display board packs several onboard peripherals. The [Function](/function_1.14_inch_display_esp32s3) page provides a standalone demo for each one:

<div class="table-center">
  <table align="center">
    <tr><th>Peripheral</th><th>Demo</th></tr>
    <tr><td>Screen</td><td>[GraphicTest](/function_1.14_inch_display_esp32s3#screen-display--graphictest) — ten graphics primitives with timing benchmarks</td></tr>
    <tr><td>IMU</td><td>[Electronic Quicksand + Raise to Wake](/function_1.14_inch_display_esp32s3#imu) — 6-axis motion effects and wake-on-motion</td></tr>
    <tr><td>Microphone & Speaker</td><td>[Voice Bar + Flash Recorder](/function_1.14_inch_display_esp32s3#microphone--speaker) — live PDM level meter and recording</td></tr>
    <tr><td>Grove I2C</td><td>[SHT31 Temperature & Humidity](/function_1.14_inch_display_esp32s3#grove-i2c) — read a Grove SHT31 sensor</td></tr>
    <tr><td>Buttons</td><td>[User Buttons](/function_1.14_inch_display_esp32s3#user-buttons) — read presses and debounce with interrupts</td></tr>
    <tr><td>Battery</td><td>[Battery Voltage Detection](/function_1.14_inch_display_esp32s3#battery-voltage-detection) — measure the divider voltage</td></tr>
  </table>
</div>

## FAQ

### The board doesn't appear in the Tools > Board menu

Make sure you have added the ESP32 board package to Arduino IDE:

1. Go to **File > Preferences** and paste the URL below into **Additional Boards Manager URLs**:
   ```
   https://espressif.github.io/arduino-esp32/package_esp32_index.json
   ```
2. Go to **Tools > Board > Boards Manager**, search for **esp32**, and install version **3.3.11**.
3. After installation, **Tools > Board > esp32 > XIAO_ESP32S3_PLUS** should appear in the menu.

If the board still doesn't show up, restart Arduino IDE and try again.

### [About Factory Firmware-DashBoard]

#### The I2C scan on the dashboard freezes — what should I do?

Press the **Reset** button on the XIAO ESP32-S3 Plus once to reboot the board. This clears the stuck I2C bus and the dashboard returns to normal.

We strongly recommend **against hot-plugging** devices on the I2C interface. Always power off the board before connecting or disconnecting anything on the Grove I2C connector or the SDA/SCL breakout pads — hot-plugging can hang the I2C bus.

## Resources

- **🗃️[PCB Design Files]** [XIAO 1.14'' IPS Display (ESP32-S3) KiCad Project](https://files.seeedstudio.com/wiki/Display_Gadgets/resources/kicad/XIAO%201.14%27%27%20IPS%20Display%20%28ESP32-S3%29%20KiCad%20Project.zip)
- **📄[Schematic]** [XIAO 1.14'' IPS Display (ESP32-S3) Schematic](https://files.seeedstudio.com/wiki/Display_Gadgets/resources/schematic/XIAO%201.14%27%27%20IPS%20Display%20%28ESP32-S3%29%20Schematic.pdf)
- **📦[3D Model]** [XIAO 1.14'' IPS Display (STEP)](https://files.seeedstudio.com/wiki/Display_Gadgets/resources/3d-model/XIAO%201.14%27%27%20IPS%20Display.step)
- **🖨️[3D Printed Enclosure]** [XIAO 1.14'' IPS Display Enclosure (by gokul)](https://www.printables.com/model/1843003-enclosure-for-xiao-114-ips-display-esp32nrf52840)
- **📄[Datasheet]** [1.14 Inch Display Datasheet](https://files.seeedstudio.com/wiki/Display_Gadgets/resources/datasheet/1.14%20Inch%20Display%20Datasheet.pdf)
- **💾[Factory Firmware]** [XIAO 1.14'' IPS Display (ESP32-S3) Factory Firmware](https://files.seeedstudio.com/wiki/Display_Gadgets/resources/firmware/XIAO%201.14%27%27%20IPS%20Display%20%28ESP32-S3%29%20Factory%20Firmware.zip)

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
