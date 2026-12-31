# Arduino Cookbook: XIAO 7.5" ePaper Panel

URL: https://wiki.seeedstudio.com/xiao_075inch_epaper_panel_arduino/

![](https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/203.png)
 [**Get One Now 🖱️**](https://www.seeedstudio.com/XIAO-7-5-ePaper-Panel-p-6416.html)

> **TIP: Read the main Arduino guide first**: This page is the **XIAO 7.5" Panel-specific cookbook**. The shared boilerplate — Arduino IDE setup, ESP32 board package, installing `Seeed_GFX`, generating `driver.h` from the Configuration Tool — lives in **[Work with Arduino](/epaper_work_with_arduino/)**. Skim that first if you're new to Arduino on Seeed ePaper; this page focuses on what's different for the XIAO ESP32-C3-based panel.

## Overview

The XIAO 7.5" ePaper Panel can be programmed using the Arduino IDE, making it accessible for makers and developers familiar with the Arduino ecosystem. This guide will walk you through setting up the Arduino development environment and getting started with basic examples.

The ePaper Panel features:

- 7.5" monochrome ePaper display with 800x480 resolution
- XIAO ESP32-C3 microcontroller for wireless connectivity
- Built-in 2000mAh battery for portable use
- USB Type-C interface for programming and power
- Compact design with integrated stand

Through Arduino programming, you can:

- Display text and graphics
- Create custom user interfaces
- Show real-time data and sensor readings
- Build interactive applications
- Implement low-power applications leveraging ePaper's zero power retention

This guide covers the initial setup process and provides example code to help you start developing your own Arduino applications for the ePaper Panel.

## Getting Started

### Step 1. Download Arduino IDE

First, if you don't have Arduino IDE yet, please go to [Arduino IDE](https://www.arduino.cc/en/software) and download the latest version.

> **TIP**: If this is your first time using Arduino, we highly recommend you to refer to [Getting Started with Arduino](https://wiki.seeedstudio.com/Getting_Started_with_Arduino/).

### Step 2. Install ESP32 Board Support

Go to **File** -> **Preferences** and add the following URL to **Additional Boards Manager URLs**, [click here to see detail steps.](http://localhost:3000/XIAO_ESP32C3_Getting_Started/#software-setup)

```text
https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
```

### Step 3. Install Seeed GFX Library

> **TIP**: This library has same function as TFT library and no compatible with it. If you have installed TFT library or other similary display libraries, please uninstall it first.

Download and install the Seeed GFX library from GitHub.

 ![](https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/fix1.jpg)

Scroll down and open this link.

 ![](https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/fix2.jpg)

Select your device type and it will generate some code. Copy those code and we will use them later.

> **TIP**:
> If you make the wrong choice, the screen will display nothing.
>
> So please make sure your devices or components type.

 ![](https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/fix6.jpg)

After downloading the library, go to **Sketch** -> **Include Library** -> **Add .ZIP Library** and select the downloaded library.

 ![](https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/51.png)

There are 4 basic examples, open a basic example you like:

1. Bitmap: Display a bitmap image.
2. Clock: Display a clock.
3. Clock_digital: Display a digital clock.
4. Shape: Display different sizes of words and shape randomly.

 ![](https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/fix5.jpg)

### Step 4. Upload the Code

Create a **new "driver.h" file** and paste those code into it. The code should be like:

```cpp
#define BOARD_SCREEN_COMBO 502 // 7.5 inch monochrome ePaper Screen （UC8179）
#define USE_XIAO_EPAPER_DRIVER_BOARD
```

After that, go to **Tools** -> **Board** -> **XIAO ESP32C3** and **Tools** -> **Port** -> **Select the port your board is connected to**. Then click **Upload** to upload the code.

 ![](https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/fix7.jpg)

Now you will see the feedback in your epaper screen! Following are the results of Bitmap and Clock examples.

 ![](https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/56.png)
 ![](https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/57.png)

## Resources

- **[STP]**: [3D Model enclosure](https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/3D_model.zip)
- **[PDF]**: [ePaper Driver Board SCH PDF](https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/ePaper_Driver_Board.pdf)

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
