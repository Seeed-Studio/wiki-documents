# Get Started with SenseCAP Indicator

URL: https://wiki.seeedstudio.com/Sensor/SenseCAP/SenseCAP_Indicator/Get_started_with_SenseCAP_Indicator/

## Overview

  [Get One Now 🖱️](https://www.seeedstudio.com/SenseCAP-Indicator-D1-p-5643.html)

SenseCAP Indicator is a 4-inch touch screen driven by ESP32-S3 and RP2040 Dual-MCU and supports Wi-Fi/Bluetooth/LoRa communication.

The device comes two Grove interfaces, which supports ADC and I2C transmission protocols, and two USB Type-C ports with GPIO expantion pins inside, so user can easily expand external accessories via USB port.

SenseCAP Indicator is a fully open source powerful IoT development platform for developers. One-stop ODM Fusion service is also available for customization and quick scale-up.

 ![](https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/SenseCAP_Indicator_1.png)

> **CAUTION: note**: Please do not flash the Meshtastic firmware on indicators that do not support Meshtastic. This may cause hardware damage. If you want to purchase the device for Meshtastic, please buy this [Sensecap Indicator for Meshtastic](https://wiki.seeedstudio.com/sensecap_indicator_meshtastic).

## Features

- **Dual MCUs and Rich GPIOs** Equipped with powerful ESP32S3 and RP2040 dual MCUs and over 400 Grove-compatible GPIOs for flexible expansion options.
- **Real-time Air Quality Monitoring** Built-in tVOC and CO2 sensors, and an external Grove AHT20 TH sensor for more precise temperature and humidity readings.
- **Local LoRa Hub for IoT Connectivity** Integrated Semtech SX1262 LoRa chip (optional) for connecting LoRa devices to popular IoT platforms such as Matter via Wi-Fi, without the need for additional compatible devices.
- **Fully Open Source Platform** Leverage the extensive ESP32 and Raspberry Pi open source ecosystem for infinite application possibilities.
- **Fusion ODM Service Available** Seeed Studio also provides one-stop ODM service for quick customization and scale-up to meet various needs.(please contact [iot@seeed.cc](mailto:iot@seeed.cc))

## Hardware Overview

 ![](https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/SenseCAP_Indicator_2.png)
 ![](https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/SenseCAP_Indicator_3.png)

### System Diagram

 ![](https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/SenseCAP_Indicator_6.png)
 ![](https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/SenseCAP_Indicator_7.png)

### Button Function

- **Short Press:** Turn off /Wake up the screen.
- **Long Press for 3s:** Switch on/Wwitch off the device.
- **Long Press for 10s:** Factory firmware reset.

### Grove

There are two Grove interfaces for connecting Grove modules, providing more possibilities for developers.

 ![](https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/new-grove.png)

Grove is a modular, standardized connector prototyping system and a strong open source hardware ecosystem. Click [**here**](https://www.seeedstudio.com/category/Grove-c-1003.html) to learn more

 ![](https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/SenseCAP_Indicator_4.png)

### LoRa®

The embedded Semtech SX1262 LoRa® module enables you to build the LoRa® application and connect your local LoRa sensors to the Cloud via Wi-Fi. For example, you could build a LoRa hub device to connect your LoRa sensors to your smart home ecosystem to implement Matter over Wi-Fi. In this way, the LoRa devices could be connected to the Matter ecosystem via Wi-Fi, without the need to buy a new Matter-compatible device.

 ![](https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/SenseCAP_Indicator_55.png)

## Specification

| Screen | 3.95 Inch, Capacitive RGB Touch Screen |
| --- | --- |
| **Screen Resolution** | 480 x 480 pixels |
| **Power Supply** | 5V-DC, 1A |
| **Battery** | No battery,only powered by USB port |
| **Processor** | **ESP32-S3:** Xtensa® dual-core 32-bit up to 240 MHz<br>**RP2040:** Dual ARM Cortex-M0+ up to 133MHz |
| **Flash** | **ESP32-S3:** 8MB<br>**RP2040:** 2MB |
| **External Storage** | Support up to 32GB Micro SD Card (not included) |
| **Wi-Fi** | 802.11b/g/n, 2.4GHz |
| **Bluetooth** | Bluetooth 5.0 LE |
| **LoRa(SX1262** ) | LoRa and FSK Modem<br>+21dBm Max Transmitted Power<br>-136dBm@SF12 BW=125KHz RX Sensitivity<br>Up to 5km communication distance |
| **Sensors** (Optional) | **CO2(Sensirion SCD41)**<br>Range: 0-40000ppm<br>Accuracy: 400ppm-5000ppm ±(50ppm+5% of reading)<br>**TVOC (SGP40)**<br>Range: 1-500 VOC Index Points<br>**Grove Temperature and Humidity Sensor(AHT20)** Temperature Range: -40 ~ + 85 ℃/± 0.3 ℃; 0 ~ 100% RH/± 2% RH (25 ℃) |

## Resources

- [**PDF**]: [RP2040 Datasheet](https://datasheets.raspberrypi.com/rp2040/rp2040-datasheet.pdf)
- [**PDF**]: [ESP32-S3 Datasheet](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/esp32-s3_datasheet.pdf)
- [Exterior overall 3D model STP file](https://files.seeedstudio.com/wiki/SenseCAP_Indicator/Indicator_3D.stp)

## Tech Support

**Need help with your SenseCAP Indicator? We're here to assist you!**
