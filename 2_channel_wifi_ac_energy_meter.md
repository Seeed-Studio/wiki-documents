# Getting started with XIAO 2-Channel Wi-Fi AC Energy Meter In Home Assistant

URL: https://wiki.seeedstudio.com/2_channel_wifi_ac_energy_meter/

![](https://files.seeedstudio.com/wiki/XIAO/Gadgets/2_channel_wifi_ac_energy_meter/energy_meter_appearance.jpg)
 [**Get One Now 🖱️**](https://www.seeedstudio.com/XIAO-2-Channel-Wi-Fi-AC-Energy-Meter-Bundle-Kit.html)

## Overview

The **[XIAO 2-Channel Wi-Fi AC Energy Meter](https://www.seeedstudio.com/XIAO-2-Channel-Wi-Fi-AC-Energy-Meter-Bundle-Kit.html)** is a smart device from Seeed Studio designed to detect the electricity usage of AC-powered appliances. Its dual-channel configuration supports independent detect of up to two loads, making it an excellent choice for automating a variety of devices in smart home environments.

This guide provides a detailed walkthrough, including setup, integration, and advanced configuration for users ranging from beginners to smart-home enthusiasts.

### Key Features and Specifications

| Feature | Details |
| --- | --- |
| Input Voltage | AC 100-240V, 50/60Hz |
| Channels | 2 (independent detect for each channel) |
| Connection Type | Wi-Fi |
| Input Terminals | L (Live), N (Neutral), PE (Protective Earthing) |
| Effective Range of Current Detection | 10mA-100A @ 1mΩ (CT Mode) |
| Active Electrical Energy | 1w-7700w @ 1mΩ |

> **WARNING: Safety Warning**: Always disconnect AC power before wiring.

### Physical Layout and Connections

 ![](https://files.seeedstudio.com/wiki/XIAO/Gadgets/2_channel_wifi_ac_energy_meter/energy_meter_wiring.png)

- **L (Live)**: Connect the live wire from the AC power supply.
- **N (Neutral)**: Connect the neutral wire from the AC power supply.
- **PE (Protective Earthing)**: Connect the protective earthing wire from the AC power supply.
- **CT1, CT2 (Current Transformer)**: Clamp the fixture of current transformer onto the live wire, with the arrow pointing from the power end to the load end.

#### Installation of Current Transformer

1. Firstly, open the fixture and place the wire into its circular area.

 ![](https://files.seeedstudio.com/wiki/XIAO/Gadgets/2_channel_wifi_ac_energy_meter/CT_install_step1.jpg)

1. Then fasten the buckle, press it hard and hear a "click", the installation is complete.

 ![](https://files.seeedstudio.com/wiki/XIAO/Gadgets/2_channel_wifi_ac_energy_meter/CT_install_step2.gif)

> **WARNING: Installation of current transformer fixture**:
> When installing the fixture, please ensure that the direction of the current matches the direction indicated by the arrow on the fixture.
>
> ![](https://files.seeedstudio.com/wiki/XIAO/Gadgets/2_channel_wifi_ac_energy_meter/current_flow_direction.jpg)

## Getting Started

### Requirements

1. **Core Components**:

    - [XIAO 2-Channel Wi-Fi AC Energy Meter](https://www.seeedstudio.com/XIAO-2-Channel-Wi-Fi-AC-Energy-Meter-Bundle-Kit.html)
    - [Non-invasive AC Current Transformer](https://www.seeedstudio.com/Non-invasive-AC-Current-Sensor-100A-ma-p-547.html)
    - [Home Assistant Green](https://www.seeedstudio.com/Home-Assistant-Green-p-5792.html)
2. **Network**:

    - Stable Wi-Fi for seamless interaction between hardware and Home Assistant.

### Step 1: Setting Up Home Assistant

1. **Installation**: homeassistant is already pre-installed in [Home Assistant Green](https://www.seeedstudio.com/Home-Assistant-Green-p-5792.html).
2. **Enabling ESPHome Add-on**:

    - Access the Home Assistant dashboard.
    - Navigate to the "Add-ons" section and search for the ESPHome add-on.
    - Click "Install" and then "Start" to enable it.
    - Once installed, configure the add-on to ensure proper communication with the XIAO ESP32C6.

 ![](https://files.seeedstudio.com/wiki/mmwave-for-xiao/mr60/mr60bha2/ha-enabling_ESPHome_Add-on.png)

By gathering the necessary components and setting up Home Assistant with the ESPHome add-on, you'll be ready to proceed with the integration of the XIAO 2-Channel Wi-Fi AC Energy meter.

### Step 2: Preparing the Energy Meter

By default, your device (XIAO ESP32C6) comes pre-flashed with firmware for XIAO 2-Channel Wi-Fi AC Energy Meter. However, there are two scenarios where you may need to update the firmware:

1. **Re-flashing the Firmware**: If the existing firmware is corrupted or you need to start fresh.
2. **Upgrading the Firmware**: If there is a newer version of the firmware with improved functionality.

There are two simple methods for flashing the firmware:

> **CAUTION**: Firefox does not support flashing firmware on ESP devices. Please use Google Chrome or Microsoft Edge instead.

**[Tab: Web Tool]**

You can use this [Web Tool](https://gadgets.seeed.cc/) for an easy and direct method to flash your firmware. Simply follow the on-screen instructions. (Please choose **SeeedStuido-2CH-EM**)

- Click the `CONNECT` button to initiate the connection. The tool will automatically update the firmware.

If something goes wrong, follow the on-screen troubleshooting steps or switch to the `ESPHome Web` method to complete the process.

**[Tab: ESPHome Web]**

For this method, you'll need to download the `bin` firmware file from [here](https://github.com/Seeed-Studio/xiao-esphome-projects/releases) (you'll need to unzip the downloaded file).

1. Connect the sensor kit to your PC.
2. Visit the [ESPHome Web](https://web.esphome.io/) page.
3. Select the firmware file with the `*.factory.bin` suffix.

Watch the following video for a detailed walkthrough of flashing the firmware via ESPHome Web:

With either method, you'll have your firmware updated and ready for integration with Home Assistant.

### Step 3: Network Configuration

1. **Enable Access Point**:

    - Upon powering up for the first time, the module will create a Wi-Fi network (SSID: `SeeedStudio-2CH-EM`).
2. **Access Configuration**:

    - Connect to the network using a phone or PC.
    - Open a browser and navigate to `http://192.168.4.1`.
    - Enter the SSID and password of your home Wi-Fi network.

 ![](https://files.seeedstudio.com/wiki/XIAO/Gadgets/6_channel_wifi_relay/ap_wireless_setting_page.png)

1. **Home Assistant Integration**:

    - Once connected to the home network, the module will be discoverable in Home Assistant under `Settings -> Devices & Services`.

 ![](https://files.seeedstudio.com/wiki/XIAO/Gadgets/6_channel_wifi_relay/ha_new_device_discovered.png)

This way, you can connect the module to your Home Assistant network and let Home Assistant discover it.

### Step 4: Add the module device

1. **Automatic Discovery**:

    - Ensure the **ESPHome** is installed in Home Assistant.
    - Navigate to `Settings -> Devices & Services -> Integrations` and look for the device.

 ![](https://files.seeedstudio.com/wiki/XIAO/Gadgets/2_channel_wifi_ac_energy_meter/ha_add_new_device.png)

1. **Manual Configuration**:

    - If not automatically discovered, manually add the device by specifying its IP address.

After adding the device, you can see a lighting control switch, two channels of current usage, two channels of power consumption, and the total voltage value on the Overview page.

 ![](https://files.seeedstudio.com/wiki/XIAO/Gadgets/2_channel_wifi_ac_energy_meter/ha_overview.png)

By clicking on any row icon, you can view the corresponding values and their recent changes in more detail, which are represented by a line graph.

 ![](https://files.seeedstudio.com/wiki/XIAO/Gadgets/2_channel_wifi_ac_energy_meter/ha_dashboard_detail.png)

## Safety and Maintenance

1. Periodically inspect wiring for wear and tear.
2. Use proper circuit protection devices, such as fuses or breakers.
3. Keep the device away from water and excessive heat.

## FAQs

1. **What happens if the device is disconnected from Wi-Fi?**

    - The module will attempt to reconnect automatically. If it fails, it will enable its fallback access point for reconfiguration.
2. **What should I do if the device suddenly loses power unexpectedly?**

    - When the device suddenly loses power, if you want to remove the fixture of current transformer, please wait until the device restarts and is operating normally before removing it, otherwise it may damage the device.

## Resources

- **GitHub Repository**: Access the ESPHome Firmware at the [Seeed Studio Dual Channel Energy Meter GitHub page](https://github.com/ZhangKeLiang0627/2-Channel_Energy_Meter_based_on_XIAO_ESP32C6)
- **Dual Channel Energy Meter Schematic**: [Seeed_Studio_XIAO_2-Channel_Wi-Fi_AC_Energy_Meter_V1.0.pdf](https://files.seeedstudio.com/wiki/XIAO/Gadgets/2_channel_wifi_ac_energy_meter/resource/Seeed_Studio_XIAO_2-Channel_Wi-Fi_AC_Energy_Meter_V1.0.pdf)

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
