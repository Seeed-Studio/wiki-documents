# Getting Started with XIAO 1.14'' IPS Display (nRF52840)

URL: https://wiki.seeedstudio.com/getting_started_1.14_inch_display_nrf52840/

| XIAO 1.14'' IPS Display (nRF52840) |
| --- |
| ![](https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/NEW114_nRF52840Plus_display_hardware_hero.jpg) |
| [**Get One Now 🖱️**](https://www.seeedstudio.com/1-14-Inch-Display-Powered-by-XIAO-nRF52840-Plus-p-6994.html) |

## Introduction

The 1.14'' IPS Display is an expansion board designed for the XIAO series, powered by the XIAO nRF52840 Plus. It features a 135×240 IPS color LCD, onboard PDM microphone, 6-axis IMU (LSM6DS3-compatible), Grove I2C connector, three user buttons, and battery power management with percentage display — all integrated into a compact form factor.

This combination makes it an ideal platform for wearable devices, compact sensor nodes, portable instruments, and IoT prototyping where space is at a premium.

| Specification | Detail |
| --- | --- |
| Product Positioning | Sensing & Expansion |
| Core Controller | Seeed Studio XIAO nRF52840 Plus |
| Processor | Nordic nRF52840, ARM® Cortex®-M4 32-bit processor with FPU, 64 MHz |
| Memory | 256 KB RAM + 1 MB internal Flash + 2 MB onboard Flash |
| Wireless Connectivity | BLE 5.4 |
| Display Type | 1.14" IPS TFT LCD |
| Resolution | 135 × 240 |
| Display Driver | ST7789 |
| Display Interface | SPI |
| Touch Input | No |
| 6-Axis IMU | Yes |
| PDM Digital Microphone | Yes |
| MicroSD Card Slot | No |
| Grove I2C Connector | Yes |
| User Buttons | 3 |
| Battery Connector | 2-pin JST 2.0 Connector for 3.7 V LiPo |
| Battery Monitoring | Battery status detection supported; battery voltage can also be monitored for battery-level estimation. |
| Expansion Interfaces | 1x I2S Interface, 1x SWD Interface, 3x User Button Interface |
| Board Size | 26 × 48 × 10.6 mm |
| Best For | Portable sensor displays, Grove devices, physical controllers |

> **NOTE**: This display board is designed for the **XIAO nRF52840 Plus**. If you are using the XIAO ESP32-S3 Plus version, please refer to the XIAO 1.14'' IPS Display (ESP32-S3) guide instead.

## Hardware Overview

Before we start, refer to the following image to understand the physical layout of the 1.14'' IPS Display.

 ![](https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/114_nRF52840Plus_display_hardware_overview.png)

### Pin Map

The 1.14'' IPS Display breaks out all XIAO nRF52840 Plus pins. The table below lists every pin, its net name on the display board, its function, and how it is connected to onboard peripherals.

| XIAO Pin | Net Name | Function Description | Hardware Connection Notes |
| --- | --- | --- | --- |
| D0 | PDM_CLK | PDM digital microphone clock | Internally connected to PDM Mic |
| D1 | MIC_DATA | PDM digital microphone data | Internally connected to PDM Mic |
| D2 | LCD_CS | Screen chip select signal | Internally connected to LCD driver IC |
| D3 | LCD_DC | Screen data/command switch | Internally connected to LCD driver IC |
| D4 | SDA | I2C data bus | Bus sharing: internally connected to IMU; externally exposed to Grove I2C connector |
| D5 | SCL | I2C clock bus | Bus sharing: internally connected to IMU; externally exposed to Grove I2C connector |
| D6 | BTN_A | Physical button A (left) | Internally connected to front-left microswitch with external 1 KΩ pull-up. Externally exposed as U1 test pad |
| D7 | BTN_B | Physical button B (right) | Internally connected to front-right microswitch with external 1 KΩ pull-up. Externally exposed as U2 test pad |
| D8 | SCK | Hardware SPI clock | Internally connected to LCD driver IC |
| D9 | NC | Floating (reserved) | No physical connection |
| D10 | MOSI | Hardware SPI data output | Internally connected to LCD driver IC |
| D11 | I2S_SD | Audio data output | Externally exposed to bottom expansion pad |
| D12 | I2S_SCK | Audio bit clock | Externally exposed to bottom expansion pad |
| D13 | I2S_WS | Audio word select | Externally exposed to bottom expansion pad |
| D14 | IMU_INT | IMU motion hardware interrupt | Internally connected to 6-axis IMU for asynchronous wake-up |
| D15 | NC | Reserved test point | Bare copper test pad reserved on PCB |
| D16 | NC | Floating (reserved) | No physical connection |
| D17 | LCD_RST | Screen soft reset | Internally connected to LCD driver IC |
| D18 | LCD_BL | Screen backlight control | Internally connected to backlight driver circuit |
| D19 | BTN_C | Physical button C (side) | Internally connected to side microswitch with external 1 KΩ pull-up. Externally exposed as U3 test pad |

## Getting Started

This guide uploads a minimal **"Hello, XIAO"** sketch to the display board: the screen turns on its backlight, fills black, and prints **"Hello,"** and **"XIAO"** as two centered lines of large green text. It is the fastest way to confirm the screen and your development environment are working before diving into the individual peripheral demos.

### Software Preparation

You will need the following tools and libraries:

- **Arduino IDE** (version 1.8 or later)

 [**Download Arduino IDE**](https://www.arduino.cc/en/software)

- **Seeed nRF52 Boards (1.1.13)** — add the following URL to **File > Preferences > Additional Boards Manager URLs**:

```text
https://files.seeedstudio.com/arduino/package_seeeduino_boards_index.json
```

Then go to **Tools > Board > Boards Manager**, search for **Seeed nRF52** and install version **1.1.13**.

- **Seeed_GFX2 (Manual Installation)** — this library is not available in the Library Manager and must be installed manually:

 [**Download Seeed_GFX2**](https://github.com/Seeed-Studio/Seeed_GFX2/archive/refs/tags/v1.0.0.zip)

**Step 1.** Click the button above to download `Seeed_GFX2` v1.0.0 as a ZIP file (pinned to a release tag so the tutorial stays reproducible). Alternatively, clone the repository from [Seeed-Studio/Seeed_GFX2](https://github.com/Seeed-Studio/Seeed_GFX2).

**Step 2.** In the Arduino IDE, go to **Sketch > Include Library > Add .ZIP Library...** and select the downloaded ZIP. The IDE reads `library.properties` and installs it into the correct `Seeed_GFX2` folder automatically — you do not need to rename the extracted folder. (To install manually instead, unzip the archive and rename the extracted folder to `Seeed_GFX2` before placing it in `Documents/Arduino/libraries/`.)

**Step 3.** Restart the Arduino IDE so the new library is detected.

> **TIP**:
> - **Seeed_GFX2** is Seeed Studio's graphics library built on a layered `Board` + `Panel Config` architecture. Each demo initializes the display with a single `display.begin<Board_..., Config_...>()` call — the **Board** template owns the pin map (CS/DC/SCK/MOSI/RST/BL), and the **Panel Config** bakes in the 135×240 resolution, color order (BGR), and orientation. No `driver.h` or manual pin setup is needed.
> - On this board the sketch uses `Board_XIAO_1inch14_LCD<38, 37>` (RST=38, BL=37) with `Config_Seeed_1inch14_LCD_ST7789`.
> - The **Adafruit TinyUSB** library used by the sketch is bundled with the **Seeed nRF52 Boards** package, so it needs no separate installation.

### Download the Code

The example sketch is available on GitHub:

 [**Download the Code**](https://github.com/Seeed-Projects/Display-Gadgets/tree/main/code_GFX2/getting_started_code/xiao_nrf52840_114_hello)

Navigate to `code_GFX2/getting_started_code/xiao_nrf52840_114_hello/` and open `xiao_nrf52840_114_hello.ino` in the Arduino IDE. **Download the complete folder** rather than copying the `.ino` source from the GitHub web view.

### Upload the Sketch

**Step 1.** Connect the XIAO nRF52840 Plus to your computer via the USB-C port.

**Step 2.** In Arduino IDE, select the board: **Tools > Board > Seeed nRF52 Boards > Seeed XIAO nRF52840 Plus**.

**Step 3.** Select the correct **Port** under **Tools > Port**.

**Step 4.** Click the **Upload** button (→). The sketch will compile and upload to the board.

> **NOTE**: If you encounter upload issues, double-click the reset button to enter bootloader mode. The USR LED will breathe in red and a **NRF52BOOT** drive will appear on your computer, indicating the board is in bootloader mode.

### Expected Output

After uploading, the screen lights up with a black background and shows two centered lines of large green text — **"Hello,"** on the first line and **"XIAO"** on the second. The greeting stays on screen without redrawing.

 ![](https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/114_nRF52840Plus_display_hello.gif)

If the display fails to initialize, the sketch prints the library error message to the serial monitor at **115200** baud. Open **Tools > Serial Monitor** and set the baud rate to 115200 to read it.

## What's Next

The display board packs several onboard peripherals. The [Function](/function_1.14_inch_display_nrf52840/) page provides a standalone demo for each one:

| Peripheral | Demo |
| --- | --- |
| Screen | [GraphicTest](/function_1.14_inch_display_nrf52840/#screen-display--graphictest) — ten graphics primitives with timing benchmarks |
| IMU | [Electronic Quicksand + Raise to Wake](/function_1.14_inch_display_nrf52840/#imu) — 6-axis motion effects and wake-on-motion |
| Microphone & Speaker | [Voice Bar + Flash Recorder](/function_1.14_inch_display_nrf52840/#microphone--speaker) — live PDM level meter and recording with I2S playback |
| Grove I2C | [SHT31 Temperature & Humidity](/function_1.14_inch_display_nrf52840/#grove-i2c) — read a Grove SHT31 sensor |
| Buttons | [User Buttons](/function_1.14_inch_display_nrf52840/#user-buttons) — read presses and debounce with interrupts |
| Battery | [Battery Status](/function_1.14_inch_display_nrf52840/#battery-status) — measure voltage and convert to a percentage |

## FAQ

### What if the upload fails or the board is not detected?

Double-click the reset button on the XIAO nRF52840 Plus. The USR LED will breathe in red and a drive named **NRF52BOOT** will appear on your computer. Drag the compiled `.uf2` file onto the **NRF52BOOT** drive. The board will program itself and reset automatically.

### [About Factory Firmware-DashBoard]

#### Can I hot-plug I2C devices while the dashboard is running?

No — we strongly recommend **against hot-plugging** devices on the I2C interface while the dashboard is running. Always power off the board before connecting or disconnecting anything on the Grove I2C connector or the SDA/SCL breakout pads. Hot-plugging can hang the I2C bus.

## Resources

- **🗃️[PCB Design Files]** [XIAO 1.14'' IPS Display (nRF52840) KiCad Project](https://files.seeedstudio.com/wiki/Display_Gadgets/resources/kicad/XIAO%201.14%27%27%20IPS%20Display%20%28nRF52840%29%20KiCad%20Project.zip)
- **📄[Schematic]** [XIAO 1.14'' IPS Display (nRF52840) Schematic](https://files.seeedstudio.com/wiki/Display_Gadgets/resources/schematic/XIAO%201.14%27%27%20IPS%20Display%20%28nRF52840%29%20Schematic.pdf)
- **📦[3D Model]** [XIAO 1.14'' IPS Display (STEP)](https://files.seeedstudio.com/wiki/Display_Gadgets/resources/3d-model/XIAO%201.14%27%27%20IPS%20Display.step)
- **🖨️[3D Printed Enclosure]** [XIAO 1.14'' IPS Display Enclosure (by gokul)](https://www.printables.com/model/1843003-enclosure-for-xiao-114-ips-display-esp32nrf52840)
- **📄[Datasheet]** [1.14 Inch Display Datasheet](https://files.seeedstudio.com/wiki/Display_Gadgets/resources/datasheet/1.14%20Inch%20Display%20Datasheet.pdf)
- **💾[Factory Firmware]** [XIAO 1.14'' IPS Display (nRF52840) Factory Firmware](https://files.seeedstudio.com/wiki/Display_Gadgets/resources/firmware/XIAO%201.14%27%27%20IPS%20Display%20%28nRF52840%29%20Factory%20Firmware.uf2)

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
