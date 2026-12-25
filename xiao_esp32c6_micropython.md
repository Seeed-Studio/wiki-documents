# Micropython for XIAO ESP32C6

URL: https://wiki.seeedstudio.com/xiao_esp32c6_micropython/

MicroPython is a lean and efficient implementation of the Python 3 programming language that includes a small subset of the Python standard library and is optimised to run on microcontrollers and in constrained environments.

In this page, we will guide on how to use the the XIAO ESP32C6 capability using the simple and easy syntax from micropython.

## Hardware Preparation

I am using Seeed Studio XIAO ESP32C6 board here.

| Seeed Studio XIAO ESP32C6 |
| --- |
| ![](https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/-/1-113991254-seeedxiao-esp32c6-45font_1.jpg) |
| [**Get One Now 🖱️**](https://www.seeedstudio.com/Seeed-Studio-XIAO-ESP32C6-p-5884.html) |

## Software Preparation

In this guide I will be using **windows 10** alongside with Thonny IDE and esptool. In order to use esptool make sure to install Python 3 environment on your windows OS. Before getting started make sure to download the firmware and Install Thonny

| Thonny IDE | Firmware and Sample Code |
| --- | --- |
| [**Download ⏬**](https://thonny.org/) | [**Download ⏬**](https://files.seeedstudio.com/wiki/wiki-ranger/Contributions/ESP32C6-MicroPy/XIAO_ESP32C6_Micropython.zip) |

### 👍 Greatly Thanks

 **The firmware designed for XIAO ESP32C6 board, using in this wiki is made by our friend: Zhishuo Song, whom we are really greatful for.**

## Getting Started

The firmware is designed only for XIAO ESP32C6 MicroPython programming. We will first flash the firmware and then use the example on it.

### Step 1. Flashing the firmware

Locate the usb to serial port address by opening the device manager

![pir](https://files.seeedstudio.com/wiki/wiki-ranger/Contributions/S3-MicroPy/device_manager.jpg)

Extract the downloaded zip file and navigate to the folder.

![pir](https://files.seeedstudio.com/wiki/esp32c6_micropython/image-20241022205037972.png)

click On the path box then type "CMD" and press enter

![pir](https://files.seeedstudio.com/wiki/esp32c6_micropython/image-20241022205105289.png)

You will be directed to cmd terminal.

![pir](https://files.seeedstudio.com/wiki/esp32c6_micropython/image-20241022204711119.png)

Install esptool using pip command (make sure python 3 is already installed)

```bash
pip install esptool
```

![pir](https://files.seeedstudio.com/wiki/wiki-ranger/Contributions/S3-MicroPy/esptool_install.jpg)

> **CAUTION: Put the board into Bootloader mode**:
> Before flashing, you **must** put the XIAO ESP32C6 into bootloader (download) mode. To do this:
>
> 1. Press and **hold** the **BOOT** button.
> 2. While holding BOOT, press and release the **RESET** button.
> 3. Release the **BOOT** button.
>
> If the board is not in bootloader mode, flashing will fail with a **"Write timeout"** error and may brick the module.

Erase the flash memory on the XIAO ESP32C6 using this command

```bash
esptool --port COMXX --chip esp32c6 erase-flash
```

Now proceed to install the micropython firmware using this command

```bash
esptool --port COMXX --baud 460800 --before default-reset --after hard-reset --chip esp32c6 write-flash --flash-mode dio --flash-size detect --flash-freq 80m 0x0 ESP32C6_MicroPython.bin
```

> **TIP**: Change the COMXX with the port COM number on your PC. If flashing fails with a timeout error, try lowering the baud rate to `115200`.

![pir](https://files.seeedstudio.com/wiki/esp32c6_micropython/image-20241022205457866.png)

### Step 2. Upload the example code

Now we will upload the example code to XIAO ESP32C6 internal flash memory.

For this part I am using thonny IDE first I configure the port

![pir](https://files.seeedstudio.com/wiki/esp32c6_micropython/image-20241022205437800.png)

run `blinker.py` example program

![pir](https://files.seeedstudio.com/wiki/esp32c6_micropython/image-20241022220104960.png)

## NTP get now time from wifi

### step1: Open `wifi_Ntp.py` file on Thonny

![pir](https://files.seeedstudio.com/wiki/esp32c6_micropython/image-20241022220645986.png)

### step2: change you wifi router ssid and password on line 8

![pir](https://files.seeedstudio.com/wiki/esp32c6_micropython/image-20241022220714175.png)

### step3: run code

When running the program, you can see in the shell window that the XIAO is connected to the specified wifi and get the NTP network time.

![pir](https://files.seeedstudio.com/wiki/esp32c6_micropython/image-20241022220808948.png)

## Troubleshooting

- **"Write timeout" or serial exception error**: Make sure the board is in **bootloader mode** before flashing. Hold the **BOOT** button, press and release **RESET**, then release **BOOT**. You should also try lowering the baud rate (e.g., use `--baud 115200` instead of `460800`).
- **Command not found (`esptool.py`)**: Use `esptool` (without `.py`) when installed via `pip install esptool`. On some systems, you may need to use `python -m esptool` instead.
- **Bricked module**: If the module appears bricked, try entering bootloader mode and erasing the flash with `esptool --port COMXX --chip esp32c6 erase-flash`, then re-flash the firmware.

## ✨ Contributor Project

- This project is supported by the Seeed Studio [Contributor Project](https://github.com/orgs/Seeed-Studio/projects/6/views/1?pane=issue&itemId=30957479).
- Thanks [Hendra and shariltumin efforts](https://github.com/orgs/Seeed-Studio/projects/6/views/1?filterQuery=c6&pane=issue&itemId=59874459&issue=Seeed-Studio%7Cwiki-documents%7C1117) and your work will be [exhibited](https://wiki.seeedstudio.com/contributors/).

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
