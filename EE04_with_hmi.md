# Work with SenseCraft Seeedash

URL: https://wiki.seeedstudio.com/EE04_with_hmi/

[SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) is Seeed Studio's no-code interface design platform for ePaper display devices. You can design dashboards, image galleries, calendars, RSS pages, web content pages, and other always-on information screens in a browser, then deploy them to a compatible device over Wi-Fi.

This Wiki is an ePaper Display application guide. It explains the shortest path from a Seeed ePaper device to a working SenseCraft Seeedash page, and uses one ePaper display board plus one ePaper screen as an example hardware setup.

 ![](https://files.seeedstudio.com/wiki/Epaper/EE04/hmi61.png)
 [**Open SenseCraft Seeedash**](https://sensecraft.seeed.cc/hmi)

## When to Use This Guide

Use this guide when you want to use SenseCraft Seeedash with a compatible Seeed ePaper product and quickly complete the following workflow:

1. Confirm or flash the SenseCraft Seeedash firmware.
2. Connect the device to Wi-Fi.
3. Add the device to your SenseCraft Seeedash workspace.
4. Deploy your first page to the ePaper display.

For the full platform manual, including account settings, editor details, templates, data widgets, and release notes, see the [official SenseCraft Seeedash documentation](https://sensecraft-hmi-docs.seeed.cc/en/overview/).

## Before You Start

Prepare the following items before using SenseCraft Seeedash:

- A compatible Seeed ePaper display device.
- A SenseCraft account. You can create one from the [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) login page.
- A 2.4 GHz Wi-Fi network.
- A USB-C data cable if your device needs firmware flashing.
- A computer running a browser that supports serial-port flashing from the SenseCraft Seeedash web tool.

> **TIP**: Different ePaper products use different Seeedash firmware builds. Always select the firmware that matches your exact device and screen size.

## Official SenseCraft Seeedash Documentation

SenseCraft Seeedash has a dedicated documentation site. Use this Wiki for the ePaper Display quick-start flow, and use the official documentation for complete platform instructions.

| Topic | Use this when you need to | Link |
| --- | --- | --- |
| Overview | Understand what SenseCraft Seeedash is and what it can do. | [Open Overview](https://sensecraft-hmi-docs.seeed.cc/en/overview/) |
| Supported Hardware | Check the current device and screen compatibility list. | [Open Supported Hardware](https://sensecraft-hmi-docs.seeed.cc/en/supported_hardware/) |
| Getting Started | Follow the official account, firmware, connection, and deployment flow. | [Open Getting Started](https://sensecraft-hmi-docs.seeed.cc/en/guides/getting_started/) |
| Workspace and Canvas | Learn the editor layout, widgets, data sources, and page-building flow. | [Open Workspace Guide](https://sensecraft-hmi-docs.seeed.cc/en/guides/workspace/) |
| AI Generation | Generate images or page layouts with text prompts. | [Open AI Generation](https://sensecraft-hmi-docs.seeed.cc/en/guides/ai_gen/) |
| Release Notes | Check the latest platform and firmware updates. | [Open Release Notes](https://sensecraft-hmi-docs.seeed.cc/en/release_note/) |

## Example Hardware Setup

The steps below use the **XIAO ePaper Display Board (ESP32-S3) - EE04** with the **7.3" Spectra 6 ePaper display** as an example. Other compatible Seeed ePaper devices follow the same platform flow, but the firmware build, screen size, and hardware assembly may be different.

| XIAO ePaper Display Board (ESP32-S3) - EE04 | 7.3" Spectra 6 ePaper Display |
| --- | --- |
| ![](https://files.seeedstudio.com/wiki/Epaper/EE04/EE04_2.jpg) | ![](https://files.seeedstudio.com/wiki/Epaper/EE04/60hmi.jpg) |
| [**Get One Now**](https://www.seeedstudio.com/XIAO-ePaper-Display-Board-EE04-p-6560.html) | [**Get One Now**](https://www.seeedstudio.com/7-3inch-Six-Color-eInk-ePaper-Display-with-800x480-Pixels-p-6567.html) |

> **NOTE**: This example is not a compatibility list. For the current supported hardware and firmware matrix, always refer to the [SenseCraft Seeedash Supported Hardware page](https://sensecraft-hmi-docs.seeed.cc/en/supported_hardware/).

## Step 1: Confirm or Flash Seeedash Firmware

The first step is to make sure your ePaper device is running SenseCraft Seeedash firmware.

**[Tab: reTerminal E Series]**

The reTerminal E Series is designed to work with SenseCraft Seeedash out of the box. Power on the device and continue to Step 2: Connect the Device to Wi-Fi.

If you previously flashed another firmware, open the [SenseCraft Seeedash device page](https://sensecraft.seeed.cc/hmi/device), choose your device model, and follow the on-screen firmware instructions.

> **TIP**: Use **Full Flash** only when you want to clear stored Wi-Fi information, pairing data, and existing device content.

**[Tab: ePaper Display Board + Screen]**

For a display board plus separate ePaper screen, flash the Seeedash firmware that matches your board and panel.

**Step 1.** Sign in to [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi), then open **Tools** from the top menu.

![](https://files.seeedstudio.com/wiki/reterminal_e10xx/img/256.png)

**Step 2.** Select the firmware entry that matches your display. In this example, select the **7.3" Full-Color Display 800 x 480** entry.

![](https://files.seeedstudio.com/wiki/Epaper/EE04/HMI/hmi92.png)

**Step 3.** Select the latest available firmware version for your hardware.

![](https://files.seeedstudio.com/wiki/Epaper/EE04/HMI/hmi5.png)

**Step 4.** Connect the board to your computer with a USB-C data cable, then click **Flash**.

After clicking **Flash**, the browser will show a serial-port selection window. Choose the port that belongs to your device.

> **TIP**: If no port appears, press the **RESET** button on the board and try again. Also confirm that your USB-C cable supports data transfer.

![](https://files.seeedstudio.com/wiki/Epaper/EE04/HMI/hmi65.png)

**Step 5.** Wait for the ePaper display to refresh and show the setup QR code.

![](https://files.seeedstudio.com/wiki/Epaper/EE04/HMI/hmi67.png)

## Step 2: Connect the Device to Wi-Fi

After the device is running Seeedash firmware, connect it to your local Wi-Fi network.

**Step 1.** Connect your phone or computer to the Wi-Fi access point shown on the ePaper screen. This temporary access point does not require a password.

The access point name depends on the device type. For an ePaper Display Board with a separate screen, the name may appear as `ePaper DIY Kit-xxxx`. For a reTerminal E Series device, the name may appear as `reTerminal E100x-xxxx`. In both cases, `xxxx` usually represents the last four characters of the MAC address.

| ePaper Display Board + Screen | reTerminal E Series |
| --- | --- |
| ![](https://files.seeedstudio.com/wiki/Epaper/EE04/HMI/hmi31.png) | ![](https://files.seeedstudio.com/wiki/reterminal_e10xx/img/5.png) |
| AP name example: `ePaper DIY Kit-xxxx` | AP name example: `reTerminal E100x-xxxx` |

**Step 2.** Scan the QR code on the ePaper screen. If the configuration page does not open automatically, open a browser and visit `192.168.4.1`.

 ![](https://files.seeedstudio.com/wiki/Epaper/EE04/HMI/hmi32.png)

**Step 3.** Select your local Wi-Fi network, enter the password, and click **Connect**.

> **TIP**: Use a 2.4 GHz Wi-Fi network. Many ESP32-S3-based devices do not connect to 5 GHz Wi-Fi networks.

**Step 4.** Wait until the device joins the network and shows a pair code.

 ![](https://files.seeedstudio.com/wiki/Epaper/EE04/HMI/hmi13.jpg)

## Step 3: Add the Device to SenseCraft Seeedash

After Wi-Fi setup, add the device to your SenseCraft Seeedash workspace.

**Step 1.** Open the **Device** page and click **Add Device**.

 ![](https://files.seeedstudio.com/wiki/reterminal_e10xx/img/255.png)

**Step 2.** Enter a device name and the pair code shown on the ePaper screen, then click **Create**.

 ![](https://files.seeedstudio.com/wiki/reterminal_e10xx/img/251.png)

**Step 3.** Confirm that the device appears in your Panel.

## Step 4: Deploy Your First Page

Once the device is paired, you can deploy content from SenseCraft Seeedash to the ePaper screen.

The fastest way to start is to use an existing template or one of the built-in creation tools. For the detailed editor flow, follow the [official Getting Started guide](https://sensecraft-hmi-docs.seeed.cc/en/guides/getting_started/).

| Feature | What it is for | Official guide |
| --- | --- | --- |
| Canvas | Build a page from text, images, widgets, shapes, and data sources. | [Open guide](https://sensecraft-hmi-docs.seeed.cc/en/guides/workspace/) |
| AI Generation | Create images or layouts from text prompts. | [Open guide](https://sensecraft-hmi-docs.seeed.cc/en/guides/ai_gen/) |
| Gallery | Display uploaded images or slideshow-style content. | [Open docs](https://sensecraft-hmi-docs.seeed.cc/en/overview/) |
| RSS | Show headlines or article content from an RSS feed. | [Open docs](https://sensecraft-hmi-docs.seeed.cc/en/overview/) |
| Web Content | Render a web page or web-based information panel on the ePaper display. | [Open docs](https://sensecraft-hmi-docs.seeed.cc/en/overview/) |

The example below shows a SenseCraft Seeedash page deployed to a 7.3" ePaper display.

 ![SenseCraft Seeedash page on a 7.3 inch ePaper display](https://files.seeedstudio.com/wiki/Epaper/EE04/HMI/hmi42.png)

*Example result on a 7.3" ePaper display*

## Troubleshooting

### Q1: Why does my computer not detect the device during flashing?

This usually means the browser cannot access the serial port, the cable only supports charging, or the board has not entered the right USB state.

- Use a USB-C cable that supports data transfer.
- Connect the device directly to the computer instead of through a USB hub.
- Press the **RESET** button and open the port selection window again.
- Try a Chromium-based browser if your current browser does not support web serial flashing.

### Q2: Why does the device fail to connect to Wi-Fi?

The most common cause is using an unsupported Wi-Fi band or entering the wrong password.

- Use a 2.4 GHz Wi-Fi network.
- Re-enter the Wi-Fi password carefully.
- Move the device closer to the router during setup.
- If the device was previously configured, use **Full Flash** only when you want to clear saved network settings and start again.

### Q3: Why does the screen not show the expected setup QR code after flashing?

The firmware may not match the connected screen, or the screen may not be connected correctly.

- Recheck the device model, screen size, and firmware entry on the SenseCraft Seeedash Tools page.
- Power off the board before reconnecting the ePaper flex cable.
- Confirm that the flex cable direction and connector type match your hardware.
- Flash the matching firmware again and wait for the ePaper refresh to finish.

### Q4: Why does the deployed page look different from the editor preview?

Different ePaper panels have different resolution, color capability, grayscale behavior, and refresh characteristics.

- Build the page with the same resolution as the target screen.
- Avoid very small text if the screen resolution is low.
- Use high-contrast colors for monochrome or grayscale screens.
- Check the official documentation for editor and deployment details.

## Resources

- [SenseCraft Seeedash Platform](https://sensecraft.seeed.cc/hmi)
- [SenseCraft Seeedash Official Documentation](https://sensecraft-hmi-docs.seeed.cc/en/overview/)
- [SenseCraft Seeedash Supported Hardware](https://sensecraft-hmi-docs.seeed.cc/en/supported_hardware/)
- [SenseCraft Seeedash Getting Started](https://sensecraft-hmi-docs.seeed.cc/en/guides/getting_started/)
- [SenseCraft Seeedash Release Notes](https://sensecraft-hmi-docs.seeed.cc/en/release_note/)

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
