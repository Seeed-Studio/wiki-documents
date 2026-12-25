# Getting Started with XIAO ePaper Display Board - EE03

URL: https://wiki.seeedstudio.com/getting_started_with_ee03/

| XIAO ePaper Display Board EE03 | 10.3" Monochrome ePaper Display |
| --- | --- |
| ![](https://files.seeedstudio.com/wiki/Epaper/EE03/01.jpg)<br>[**Get One Now 🖱️**](https://www.seeedstudio.com/XIAO-ePaper-Display-Board-ESP32-S3-EE03-p-6638.html) | ![](https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/2/-/2-100071485-10.3-monochrome-epaper-display.jpg)<br>[**Get One Now 🖱️**](https://www.seeedstudio.com/10-3inch-Monochrome-eInk-ePaper-Display-with-1404x1872-Pixels-p-6568.html?qid=BB9L37_r6uwit7x_1772441061474) |

## Introduction

Powered by **XIAO ESP32-S3 Plus**, the ePaper driver board EE03 supports **10.3 Monochrome ePaper Display**. It features a JST 2.0 mm battery connector with power switch, built-in charging IC, and comes with one reset and three user buttons. Well-suited for low-power ePaper projects such as digital photo frames and information boards.

 ![](https://files.seeedstudio.com/wiki/Epaper/EE03/1.jpg)

### Features

- **Built in XIAO ESP32-S3 Plus:** Works immediately when connected to a compatible ePaper display.
- **Dedicated 10.3" Monochrome ePaper Display Support:** Specifically designed for 10.3" high-speed refresh epaper display, ensuring quick setup and stable operation.
- **High-Speed Refresh Enabled:** Integrated T-CON timing control ensures precise high-speed driving, while the onboard SHT40 provides real-time temperature sensing for waveform compensation.
- **BAT Connector with Switch:** Provides simple battery connection and integrates a switch, enabling efficient power management and energy savings.
- **User-Friendly Buttons:** Features 1 reset button and 3 user-programmable buttons, providing flexibility for project acceleration and customizable functions.
- **SenseCraft Seeedash Firmware Pre-Flashed:** Simply plug in and start right away with SenseCraft Seeedash, our AI-powered no-code UI design platform. Choose from rich templates or drag-and-drop UI building (with optional AI assistance), and deploy to the ePaper display in just a few clicks.

### Specification

| Parameter | Description |
| --- | --- |
| **Processor** | XIAO ESP32-S3 Plus |
| **ePaper Connector** | FPC 40 Pin 0.5mm |
| **Battery Connector** | JST 2.0mm |
| **Switch** | Battery Power ON/OFF |
| **Power Supply** | - 3.7V Li-Battery<br>- USB Type-C |
| **Button** | - 1x Reset button<br>- 3x User button |

### Application

- **Digital E-Book Readers:** Deliver a paper-like monochrome reading experience with 16-level grayscale and fast refresh for smoother page turns and more responsive updates.
- **Real-Time Dashboard:** Display live information such as weather updates, calendar schedules, key notifications, and data widgets like energy usage, sensor status, or KPIs.
- **Security Alerts:** Display alerts and notifications about security events, such as motion detection or door/window sensor activation.
- **Public Transit Arrival Board:** Show real-time bus/train arrival times, route status, and service alerts at a glance for daily commuting.

## Hardware Overview

 ![](https://files.seeedstudio.com/wiki/Epaper/EE03/2.png)

- **USB Type-C**: For power supply and firmware flashing.
- **FPC Connector**: To connect the ePaper display.
- **Reset Button**: To reset the board.
- **User Buttons**: Programmable buttons for user interaction.
- **Power Switch**: Control the power of battery on/off.
- **Boot Button**: Used for entering bootloader mode.
- **LED Indicators**: Status indicators for power and charging.
- **JST Connector**: 2 pins JST 2.0mm connector to connect battery.

## Getting Started with SenseCraft Seeedash

This section will guide you through connecting your EE03 to the SenseCraft Seeedash platform, allowing you to easily update the screen content wirelessly.

### Equipment Installation

**Step 1. Connect the Screen and Board** Carefully connect the FPC cable of your ePaper screen to the connector on the EE03 driver board. Ensure the locking mechanism is secure.

 ![](https://files.seeedstudio.com/wiki/Epaper/EE03/01.gif)

**Step 2. Power On** Connect the EE03 board to a power source (computer or USB adapter) using a USB Type-C cable. Upon powering up, the screen will refresh and display a welcome image.

 ![](https://files.seeedstudio.com/wiki/Epaper/EE03/EE03_HMI_7.jpg)

**Step 3. Enter Network Configuration Mode** After the welcome image, the screen will automatically refresh to show the Network Configuration interface. This indicates the device is ready to connect to Wi-Fi.

 ![](https://files.seeedstudio.com/wiki/Epaper/EE03/EE03_HMI_3.png)

### Network Configuration

**Step 4. Configure Wi-Fi via Mobile Phone** Use your mobile phone to scan the QR code displayed on the screen. Follow the prompts on your phone to enter your local Wi-Fi SSID and password to connect the EE03 to the internet.

 ![](https://files.seeedstudio.com/wiki/Epaper/EE02/Step_4.png)

**Step 5. Obtain Pair Code** Once the network configuration is successful, the screen will refresh again and display a unique **Pair Code**. You will need this code for the next step.

 ![](https://files.seeedstudio.com/wiki/Epaper/EE03/EE03_HMI_2.png)

### Platform Binding & Update

**Step 6. Bind Device on SenseCraft Seeedash** Go to the [SenseCraft Seeedash Platform](https://sensecraft.seeed.cc/hmi/device). Log in to your account. Navigate to the device management section and select "New Device". Enter the Pair Code displayed on your E-ink screen.

 ![](https://files.seeedstudio.com/wiki/Epaper/EE02/9.png)
 ![](https://files.seeedstudio.com/wiki/Epaper/EE02/8.png)

**Step 7. Create and Push New Interface**
 On the SenseCraft Seeedash platform, select the template suitable for the 10.3-inch screen to create a new interface or upload an image.

 ![](https://files.seeedstudio.com/wiki/Epaper/EE02/10.png)
 ![](https://files.seeedstudio.com/wiki/Epaper/EE03/5.png)

**Step 8. Apply your images** Once finished, click the "Apply" button and select your EE03 device.

 ![](https://files.seeedstudio.com/wiki/Epaper/EE03/6.png)

**Step 9. Display on the screen** Finally the EE03 will receive the data and refresh the 10.3-inch screen with your new content.

 ![](https://files.seeedstudio.com/wiki/Epaper/EE03/EE03_HMI_7.png)

## Getting Started with Arduino

### Install Seeed GFX2 Library

> **TIP**: This library has the same function as the TFT library and is **not** compatible with it. If you have installed the TFT library or other similar display libraries, please uninstall them first.

Download and install the Seeed GFX2 library from GitHub.

 ![](https://files.seeedstudio.com/wiki/Epaper/EE02/14.png)

After downloading the library, go to **Sketch** -> **Include Library** -> **Add .ZIP Library** and select the downloaded library.

 ![](https://files.seeedstudio.com/wiki/Epaper/EE02/15.png)

### Configure and burn the program

As shown in the image, navigate to the example through this menu: File → Examples → Seeed_GFX2 → ePaper Displays → Expansion Board Series → ESP32 Series → EE03 → 10.3 Monochrome ePaper Display → 10_3_inch_Monochrome_HelloWorld

 ![](https://files.seeedstudio.com/wiki/Epaper/EE03/8.png)

After that, go to **Tools** -> **Board** -> **XIAO ESP32S3 Plus** and **Tools** -> **Port** -> **Select the port your board is connected to**.

Note that PSRAM must be enabled.

 ![](https://files.seeedstudio.com/wiki/Epaper/EE02/17.png)

Then click **Upload** to upload the code. Now you will see the feedback in your epaper screen! Following is the result of the HelloWorld example.

 ![](https://files.seeedstudio.com/wiki/Epaper/EE03/7.png)

## Troubleshooting

**Q1: The screen does not refresh after powering on.**

- Check if the FPC cable is correctly inserted and locked.
- Ensure the USB Type-C cable provides sufficient power.
- Press the Reset button to restart the board.
- For Arduino users: make sure PSRAM is enabled in **Tools** → **PSRAM** → **OPI PSRAM**.

**Q2: Wi-Fi configuration fails.**

- Ensure your Wi-Fi network is 2.4GHz.
- Check if the Wi-Fi password was entered correctly.

**Q3: The screen display is blurry or has ghosting.**

- This can happen if the screen hasn't been refreshed for a long time or if the power supply is unstable. Try refreshing the screen again via the Seeedash platform.

**Q4: The screen makes a high-frequency buzzing sound during refresh.**

- This is normal for ePaper displays. The high-voltage driving circuit produces an audible sound during the refresh cycle, especially with larger screens. It does not indicate a hardware fault and will stop once refresh is complete.

**Q5: SenseCraft Seeedash device binding fails.**

- Double-check that the Pair Code is entered correctly (case-sensitive).
- Make sure your phone and the device are on the same 2.4GHz Wi-Fi network during device binding.
- If the device shows as offline, press the Reset button and try binding the device again.

## Resources

- **[PDF]** [Seeed Studio XIAO ePaper Display EE03 Schematic](https://files.seeedstudio.com/wiki/Epaper/EE03/XIAO_ePaper_Display_Board_EE03_V1.0_SCH_251217.pdf)
- **[ZIP]** [Seeed Studio XIAO ePaper Display EE03 PCBA&SCH](https://files.seeedstudio.com/wiki/Epaper/EE03/XIAO_ePaper_Display_Board_EE03_V1.0_SCH_&_PCB_251217.zip)

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
