# Connecting XIAO ESP32-C5 to Home Assistant

URL: https://wiki.seeedstudio.com/xiao_esp32c5_homeassistant/

This wiki tutorial will demonstrate how to connect the Seeed Studio XIAO ESP32-C5 to Home Assistant, as well as how to control devices or transmit data after connecting Grove modules to the XIAO ESP32-C5. So, let's get started!

## Introduction to [Home Assistant](https://www.home-assistant.io/)

Home Assistant is a powerful open-source home automation platform that allows you to control and monitor your smart home devices from a single, unified interface. It acts as the central hub for your smart home, enabling you to automate routines, monitor sensors, and create a more intelligent living space.

 ![](https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/204.png)
 [**Learn More 🖱️**](https://www.home-assistant.io/)

## [ESPHome](https://esphome.io/) Integration

ESPHome is an open-source firmware creation tool specifically designed for ESP8266 / ESP32 devices. It allows you to create custom firmware using simple YAML configuration files, which can then be flashed to your device.

 ![](https://files.seeedstudio.com/wiki/wiki-ranger/Contributions/C3-ESPHome-full_function/2.png)

 [**Learn More 🖱️**](https://esphome.io/)

## Method 1: Using ESPHome

This example will connect to Home Assistant via ESPHome.

### Hardware Preparation

You need to prepare the items listed in the table.

| Seeed Studio XIAO ESP32-C5 | Seeed Studio Grove Base for XIAO | Grove - Red LED |
| --- | --- | --- |
| ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/Seeed-Studio-XIAO-ESP32C5_Start.jpg) | ![](https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/x/i/xiao_-preview-25.png) | ![](https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comseeedfile2018-09bazaar939479_1040300054.jpg) |
| [**Get One Now 🖱️**](https://www.seeedstudio.com/Seeed-Studio-XIAO-ESP32C5-p-6609.html) | [**Get One Now🖱️**](https://www.seeedstudio.com/Grove-Shield-for-Seeeduino-XIAO-p-4621.html) | [**Check More 🖱️**](https://www.seeedstudio.com/Grove-Red-LED.html) |

### Install The Firmware

If you have not set up Home Assistant, you can click this link and follow the official Home Assistant tutorial to complete the setup. [Home Assistant Installation](https://www.home-assistant.io/installation/)

**Step 1.** Install ESPhome

If you have already installed ESPHome, you can skip this step.

- Go to **Settings** -> **Add-ons**

 ![](https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/01.png)

- **ADD-ON STORE** -> **Search ESPHome**

 ![](https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/02.png)
 ![](https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/03.png)

- Start ESPhome

 ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/esphome_1.png)

> **TIP**: Make sure that the version of ESPHome you have installed is **greater than or equal to 25.11.5**; otherwise, it may not support the XIAO ESP32-C5.

**Step 2.** Add new device

Go to ESPHome, and click on the **Add New Device** button at the bottom right.

 ![](https://files.seeedstudio.com/wiki/xiao_w5500_poe/add_new_device1.png)

Add a new device and name it **XIAO ESP32-C5**.

 ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/esphome_2.png)

 ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/esphome_3.png)
![](https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/3.png)

**Step 3.** Install firwmare

<details>
<summary>Reference YAML File Configuration</summary>

> **TIP**: You need to modify the parameters to match those of your device, such as the API key, SSID, password, and so on. In addition, the XIAO ESP32-C5 supports dual-band WiFi (2.4 GHz & 5 GHz), which means you can connect it to the 5 GHz router in your home.

```yaml
esphome:
  name: xiao-esp32-c5
  friendly_name: XIAO ESP32-C5

esp32:
  board: esp32-c5-devkitc-1
  variant: esp32c5
  framework:
    type: esp-idf

# Enable logging
logger:

# Enable Home Assistant API
api:
  encryption:
    key:

ota:
  - platform: esphome
    password:

wifi:
  ssid: !secret wifi_ssid
  password: !secret wifi_password

  # Enable fallback hotspot (captive portal) in case wifi connection fails
  ap:
    ssid: "Xiao-Esp32-C5 Fallback Hotspot"
    password:

captive_portal:
  # Example configuration entry
output:
  - platform: gpio
    pin: GPIO1
    id: led_gpio_output
    inverted: false

switch:
  - platform: output
    name: "LED Switch"
    output: led_gpio_output
    id: dev_board_led
```

</details>

 ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/esphome_4.png)

Click **INSTALL** to install the code to the device and you will see the following image.

 ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/esphome_5.png)

**[Tab: Install through browser]**

> **TIP**: If your Home Assistant Host (Raspberry PI/Green/Yellow etc.) is far away from you, we recommend using this method. You can install it with the computer you have on hand.

First, you need to click **Manual download** to download the compiled firmware.

![](https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/62.png)

Open this website where we will upload the firmware to the XIAO ESP32-C5.
 [ESPHome dashboard_install](https://web.esphome.io/?dashboard_install)

![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/esphome_4.png)

Go back to ESPHome to download the firmware.

![](https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/64.png)

Select Factory format.

![](https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/65.png)

Use USB cable to **connect the device to your computer** and click **CONNECT**.
 [ESPHome dashboard_install](https://web.esphome.io/?dashboard_install)

![](https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/66.png)

Select usbmodemxxx(Windows is COMxxx) and click connect.

![](https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/67.png)

Click **INSTALL** and select the firmware you just downloaded.

![](https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/69.png)

**[Tab: Install through host]**

> **TIP**: If your Home Assistant Host (Raspberry PI/Green/Yellow etc.) is nearby, we recommend using this method as it is simpler.

Before you install the code to the device, you need to use USB cable to **connect this device to your Raspberry Pi or HA Green(Yellow) etc** which is running Home Assistant.

Click the options following the image to install the code to the device.

![](https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/6.png)
![](https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/7.png)

Wait a moment and you will see the feedback like the following image. It means the code is running successfully.

![](https://files.seeedstudio.com/wiki/xiao_w5500_poe/add_new_device6.png)

**[Tab: Install through Wi-Fi]**

> **TIP**: This is the simplest way, but on the premise that when installing the program for the first time, you should first upload the program to the ePaper Panel using the method on the left. After that, you can upload it via wifi. Also, make sure your YAML configuration includes properly configured `ota` and `api` sections with valid encryption keys for this method to work.

In this way, you don't need to connect the XIAO ESP32-C5 to anything, just make sure it is online.

Click the option and then the firmware will be installed to ePaper penal automatically.

![](https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/72.png)

Wait a moment and you will see the feedback like the following image. If it fails, it may be due to a weak signal. Please move the device closer to your router.

![](https://files.seeedstudio.com/wiki/xiao_w5500_poe/add_new_device7.png)

**Step 4.** Add Device

- Navigate to **Settings** → **Devices & services**

   ![](https://files.seeedstudio.com/wiki/xiao_w5500_poe/buletooth_1.png)
- ESPHome Device -> Add.

   ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/esphome_6.png)
- If you have opted to add a secret key, you need to enter it, which can be found in the YAML file you created.

   ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/esphome_7.png)
- The following screen will be displayed after a successful addition.

   ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/esphome_8.png)

### Display on the Dashboard

**Step 1.** Open Overview -> Click Edit in the upper right corner

 ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/esphome_9.png)

**Step 2.** Create a section and name it **LED Control** -> Add the Card

 ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/esphome_10.png)

**Step 3.** Add by entity -> Search **XIAO ESP32-C5** -> Continue

 ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/esphome_11.png)

**Step 4.** Select **Add to dashboard** in the pop-up window -> Click **Done** in the upper right corner to complete the addition.

 ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/esphome_12.png)

- The effects are as follows:

   ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/esphome_13.png)
   ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/esphome_effect_1.gif)

## Method 2: [Seeed Home Assistant Discovery](https://github.com/limengdu/Seeed-Homeassistant-Discovery)

- **Seeed HA Discovery** is a complete solution for easily connecting ESP32/nRF52840 devices to Home Assistant, provided by [Seeed Studio](https://www.seeedstudio.com/).
- With just a few lines of code in Arduino IDE or PlatformIO for your XIAO series development boards, you can connect to Home Assistant via WiFi or BLE.
- Here we will use an example of reading a greenhouse temperature and humidity sensor to show you how to use Seeed Home Assistant Discovery to connect the XIAO ESP32-C5 to Home Assistant.

### Hardware Preparation

| Seeed Studio XIAO ESP32-C5 | Seeed Studio Grove Base for XIAO | Grove - Temperature & Humidity Sensor (DHT11) |
| --- | --- | --- |
| ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/Seeed-Studio-XIAO-ESP32C5_Start.jpg) | ![](https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/x/i/xiao_-preview-25.png) | ![](https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/g/r/grove-temperature-humidity-sensor-dht11-preview.png) |
| [**Get One Now 🖱️**](https://www.seeedstudio.com/Seeed-Studio-XIAO-ESP32C5-p-6609.html) | [**Get One Now🖱️**](https://www.seeedstudio.com/Grove-Shield-for-Seeeduino-XIAO-p-4621.html) | [**Check More 🖱️**](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html) |

### Install HACS Instagram

Before adding the **Seeed Home Assistant Discovery** integration, you need to install **HACS** first.

Installation Steps:

1. Settings -> Devices & services -> Add integration -> Search **HACS**

 ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/hacs_1.png)

1. Select all options -> Submit

 ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/hacs_2.png)

1. Click on the hyperlink and copy the activation code within it.
2. Enter the activation code mentioned earlier
3. Return to HomeAssistant -> Developer tools -> Reboot system

 ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/hacs_3.png)

1. The left navigation bar shows HACS

 ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/hacs_4.png)

### Install Integration

- One-Click Installation via HACS (Recommended)

1. Open HACS -> Integrations:
2. Click the **⋮** icon in the upper right corner -> **Custom repositories**
3. Enter `https://github.com/limengdu/Seeed-Homeassistant-Discovery`, elect category **Integration**
4. Click Add, then search for **Seeed HA Discovery** and install
5. Restart Home Assistant

### Install Arduino Library

#### Install the WiFi Dependency Library

- For Arduino IDE

1. Download the `arduino/SeeedHADiscovery` folder

 [**Download the Library**](https://github.com/limengdu/Seeed-Homeassistant-Discovery)

1. Copy to `C:\Users\yourname\Documents\Arduino\libraries\`
2. ArduinoJson (by Benoit Blanchon)

 ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/S_HA_5.png)

1. WebSockets (by Markus Sattler)

 ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/S_HA_6.png)

- For PlatformIO

```ini
lib_deps =
    bblanchon/ArduinoJson@^7.0.0
    links2004/WebSockets@^2.4.0
```

#### Install the BLE Dependency Library

- For Arduino IDE

1. Download the `arduino/SeeedHADiscoveryBLE` folder
2. Copy to `C:\Users\yourname\Documents\Arduino\libraries\`

 [**Download the Library**](https://github.com/limengdu/Seeed-Homeassistant-Discovery)

1. NimBLE-Arduino

 ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/S_HA_7.png)

- For PlatformIO

```ini
lib_deps =
    h2zero/NimBLE-Arduino@^1.4.0
```

### Write Arduino Program

Choose the corresponding version according to your actual needs.

**[Tab: WiFi Version Code]**

```cpp
#include <SeeedHADiscovery.h>

const char* WIFI_SSID = "Your WiFi Name";
const char* WIFI_PASSWORD = "Your WiFi Password";

SeeedHADiscovery ha;
SeeedHASensor* tempSensor;
SeeedHASensor* humiditySensor;

void setup() {
    Serial.begin(115200);
    ha.setDeviceInfo("Living Room Sensor", "ESP32-C5", "1.0.0");
    ha.enableDebug(true);

    if (!ha.begin(WIFI_SSID, WIFI_PASSWORD)) {
        Serial.println("WiFi connection failed!");
        while (1) delay(1000);
    }

    tempSensor = ha.addSensor("temperature", "Temperature", "temperature", "°C");
    tempSensor->setPrecision(1);

    humiditySensor = ha.addSensor("humidity", "Humidity", "humidity", "%");
    humiditySensor->setPrecision(0);
}

void loop() {
    ha.handle();

    static unsigned long lastUpdate = 0;
    if (millis() - lastUpdate > 5000) {
        lastUpdate = millis();
        tempSensor->setValue(25.5);
        humiditySensor->setValue(55);
    }
}
```

After uploading the code, open the serial monitor. Once the WiFi connection is successful, the corresponding IP address will be printed.

![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/S_HA_8.png)

> **TIP**:
> XIAO ESP-C5 supports dual-band WiFi (2.4 GHz & 5 GHz).
>  If you find manual network configuration too cumbersome, you can also use the firmware flashing webpage we launched.: [Web Firmware Flasher](https://limengdu.github.io/Seeed-Homeassistant-Discovery/flasher/)

**[Tab: BLE Version Code]**

```cpp
#include <SeeedHADiscoveryBLE.h>

SeeedHADiscoveryBLE ble;
SeeedBLESensor* tempSensor;
SeeedBLESensor* humiditySensor;
SeeedBLESensor* batterySensor;

void setup() {
    Serial.begin(115200);
    ble.enableDebug(true);

    if (!ble.begin("XIAO Temperature Sensor")) {
        Serial.println("BLE initialization failed!");
        while (1) delay(1000);
    }

    // Use BTHome standard sensor types
    tempSensor = ble.addTemperature();
    humiditySensor = ble.addHumidity();
    batterySensor = ble.addBattery();
}

void loop() {
    // Set sensor values
    tempSensor->setValue(25.5f);      // Temperature 25.5°C
    humiditySensor->setValue(55.0f);  // Humidity 55%
    batterySensor->setValue(100.0f);    // Battery 100%

    // Send BLE broadcast
    ble.advertise();

    // Wait 10 seconds (BLE is suitable for low frequency updates)
    delay(10000);
}
```

After uploading the code, open the serial monitor, and the Bluetooth information of the XIAO ESP32-C5 will be output.

![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/S_HA_9.png)

### Add Device in Home Assistant

**[Tab: WiFi Device]**

It Will be automatically discovered! Or add manually:

1. Go to **Settings** -> **Devices & Services**
2. Click **Add Integration**
3. Search for **Seeed HA Discovery**
4. Enter the IP address of the ESP32

![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/S_HA_10.png)

**[Tab: BLE Device]**

It uses BTHome protocol, will be automatically discovered by Home Assistant!

1. Make sure HA has a Bluetooth adapter or ESP32 Bluetooth proxy
2. Device will automatically appear in Settings -> Devices & Services -> BTHome

![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/S_HA_11.png)

## Effect Demonstration

 ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/S_HA_12.png)

Congratulations! By now, you should have mastered two methods to connect the **XIAO ESP32-C5** to **Home Assistant**. We look forward to seeing your amazing projects and welcome you to share them with us!

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
