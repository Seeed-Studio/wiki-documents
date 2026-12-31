# mmWave Kit And Grove Connect To ESPHome

URL: https://wiki.seeedstudio.com/mmWave_Kit_And_Grove_Connect_To_ESPHome/

## Introduction

mmWave Human Detection Sensor Kit powered by Seeed Studio XIAO ESP32C3, it supports Wi-Fi/BLE connectivity and offers precise human detection via mmWave sensors. Seamlessly connect grove modules for added features. Achieve easy setup for Home Assistant within 1-2 minutes, coupled with convenient wireless Over-The-Air (OTA) updates. Enable extensive versatility with replaceable mmWave sensors. Ideal for customize smart home automation, detect intrusions, and monitor the well-being of the elderly.

## Hardware Preparation

I am using Raspberry Pi 4B as server to run HomeAssistant, using mmWave Human Detection Sensor Kit as the hardware here, along with multiple Grove Sensors.

| mmWave Human Detection Sensor Kit | Raspberry Pi 4B |
| --- | --- |
| ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/mmwavekit.png) | ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/pi.png) |
| [**Get One Now 🖱️**](https://www.seeedstudio.com/mmWave-Human-Detection-Sensor-Kit-p-5773.html) | [**Get One Now🖱️**](https://www.seeedstudio.com/Raspberry-Pi-4-Computer-Model-B-4GB-p-4077.html) |

**Grove Sensors**

- [Grove - Temperature and Humidity Sensor (DHT20)](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-V2-0-DHT20-p-4967.html)
- [Grove - Light Sensor (LS06-S)](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
- [Grove - Flame Sensor](https://www.seeedstudio.com/Grove-Flame-Sensor.html)

## Software Preparation

### Install Home Assistant

Make sure you already have Home Assistant up and running. There are multiple wiki introducing how to flash Home Assistant into the [products](https://wiki.seeedstudio.com/home_assistant_topic/#-devices-for-home-assistant-) here. I'm using Raspberry Pi 4B so I can [directly use the official one to flash the OS into the Raspberry Pi 4B](https://www.home-assistant.io/installation/raspberrypi).

### Install ESPHome on Home Assistant

ESPHome is available as a **Home Assistant Add-On** and can simply be installed via the add-on store.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/101.png)

- **Step 1.** Click **INSTALL**

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/102.png)

- **Step 2.** Enable all the options and click **START**

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/103.png)

You will see the following window if ESPHome is successfully loaded

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/104.png)

## Geting started

### mmWave kit connect to ESPHome

#### Step 1: Hardware connection

Connect the mmwave kit to the HomeAssistant via Type-C cable, you can refer the picture below.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/kit.png)

#### Step 2: Software setup

##### a. Setup mmwave kit

1. Open ESPHome page and click the **NEW DEVICE** button on the lower right corner.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/1.png)

1. And then, click **CONTINUE**.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/2.png)

1. Give it a name you want, click **NEXT**.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/3.png)

1. Select your device type, click **ESP32-C3**.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/4.png)

1. You can find the key later in the configuration file, so here just click **SKIP**.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/5.png)

1. We need to edit the configuration file here, click **EDIT**.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/6.png)

1. The code below is for your reference. You can copy them to your configuration file. After finishing the code, click **INSTALL** button on the upper right corner.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/7.png)

> **TIP**:
> 1. api and ota part have default key or password you needn't to change it.
> 2. wifi part you need to change your own ssid and password.
> 3. [click here to see code](https://github.com/limengdu/mmwave-kit-external-components/blob/mmwave-kit-factory-bin/example/mr24hpc1.yaml)

1. And then will be a pop-up window, click on the third entry.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/8.png)

1. Click as below.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/9.png)

1. Now the mmwave kit already setup and you will see this page, click the **CLOSE** button on the lower right corner.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/10.png)

##### b. Add mmwave kit data to overview

1. Go to the **Settings** page and click **Devcies & services**.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/11.png)

1. Click **ESPHome** in the Configured zone.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/12.png)

> **TIP**: If you found ESPHome not in the Configured zone, but in Discovered zone upper. You can follow step15 to step18 in this [link](https://wiki.seeedstudio.com/XIAO-ESP32C3-for-ESPHome-Support/).

1. Click the **devices**. I have 2 devices here, probably in your situation just get 1 device.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/13.png)

1. Click the **mmWave Kit Plus Grove**.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/14.png)

1. Click **ADD TO DASHBOARD** to add those information to the dashboard. And you can scroll down this page to add more information you want.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/15.png)

1. Continue to click **ADD TO DASHBOARD**.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/16.png)

1. Finally you can see these information in the dashboard by click **overview** botton on the upper left corner.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/17.png)

### Grove connect to ESPHome

#### Light sensor(LS06-S)

##### Step 1: Hardware connection

Connect [light sensor](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html) to mmwave kit via Grove cable, you can refer the picture below.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/light.png)

##### Step 2: Software setup

###### a. Setup light sensor

1. Add these code to your configuration file at corresponding position you can refer to the image below.

```text
  - platform: adc
    pin: GPIO2
    name: "Light Sensor"
    update_interval: 1s
```

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/18.png)

1. And then click the **INSTALL** button on the upper left corner. If going well you will see this image.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/21.png)

> **TIP**: If you meet error, you can clean build files as below.

1. Probably you will meet a error like this.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/error.png)

1. You can Click **Clean Build Files** to clean some files.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/clean.png)

1. After cleaning, click **CLOSE** and try to **INSTALL** again.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/cleandone.png)

###### b. Add light sensor to dashboard

1. Click **Overview** on the upper left corner and the click **"three points"** and **Edit dashboard** on the upper right corner.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/22.png)

1. Click **ADD CARD** on the lower right corner.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/23.png)

1. Click **BY ENTITY**, select the **Light Sensor** entry and then click **CONTINUE**.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/29.png)

1. Select **PICK DIFFERENT CARD**.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/30.png)

1. Select **Gauge**.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/31.png)

1. Set the Minimum as 0 and Maximum as 1, click **SAVE**.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/32.png)

1. Finally you will see the light sensor in your dashboard.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/33.png)

#### Temperature and humidity sensor(DHT20)

##### Step 1: Hardware connection

Connect [temperature and humidity sensor](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-V2-0-DHT20-p-4967.html) to mmwave kit via Grove cable, you can refer the picture below.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/DHT20.png)

##### Step 2: Software setup

###### a. Setup Temperature and humidity sensor

1. Add these code to your configuration file at corresponding position you can refer to the image below.

```text
i2c:
  sda: GPIO6
  scl: GPIO7
  scan: True
  id: bus_0x38
```

```text
sensor:
  - platform: aht10
    temperature:
      name: "Living Room Temperature"
    humidity:
      name: "Living Room Humidity"
    update_interval: 60s
```

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/19.png)
 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/20.png)

1. And then click the **INSTALL** button on the upper left corner. If going well you will see this image.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/28.png)

> **TIP**: If you meet error, you can jump to here for your reference.

###### b. Add Temperature and humidity sensor to dashboard

1. Click **Overview** on the upper left corner and the click **"three points"** and **Edit dashboard** on the upper right corner.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/22.png)

1. Click **ADD CARD** on the lower right corner.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/23.png)

1. Click **BY ENTITY**, select **Humidiy** and **Temperature** entry and then click **CONTINUE**.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/24.png)

1. Click **ADD TO DASHBOARD**.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/25.png)

1. Finally you will see the Temperature and Humidity data in your dashboard.

 ![](https://files.seeedstudio.com/wiki/mmwave_kit_plus_grove/26.png)

#### Flame sensor

##### Step 1: Hardware Connection

Use Grove cable connect [flame sensor](https://www.seeedstudio.com/Grove-Flame-Sensor.html) to mmWave kit analog port. You can refer the video below.

##### Step 2: Software Setup

###### a. Setup flame sensor

Add the code below to your configuration file and **INSTALL** to mmWave kit.

```text
binary_sensor:
  - platform: gpio
    pin:
      number: GPIO3
      inverted: true
    name: "Flame Detecctor"
    device_class: smoke
```

###### b. Add flame sensor to dashboard

You can refer light sensor or temperature and humidity sensor above.

#### Other sensors with Yaml files

Supported by [Seeed Studio Contributor Program](https://github.com/orgs/Seeed-Studio/projects/12/views/1), thanks Mohammed and there are more supported sensors below:

[ATH20 sensor](https://files.seeedstudio.com/wiki/wiki-ranger/Contributions/mmWave-kit-sensor-add-grove/AHT20.yaml) [SHT35 sensor](https://files.seeedstudio.com/wiki/wiki-ranger/Contributions/mmWave-kit-sensor-add-grove/SHT35.yaml) [SHT40 sensor](https://files.seeedstudio.com/wiki/wiki-ranger/Contributions/mmWave-kit-sensor-add-grove/SHT40.yaml) [Vibration Sensor](https://files.seeedstudio.com/wiki/wiki-ranger/Contributions/mmWave-kit-sensor-add-grove/Vibration%20Sensor.yaml)

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
