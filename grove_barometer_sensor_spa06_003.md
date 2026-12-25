# Grove - Barometer Sensor (SPA06-003)

URL: https://wiki.seeedstudio.com/grove_barometer_sensor_spa06_003/

![](https://files.seeedstudio.com/wiki/Grove-Barometer_Sensor-SPA06-003/img/SPA06-003.jpg)
 [**Get One Now 🖱️**](https://www.seeedstudio.com/Grove-Temperature-and-Barometer-Sensor-SPA06-003-p-6441.html)

## Description

**Grove - Temperature and Barometer Sensor(SPA06-003)** is a high-precision and a low-current environmental sensor measures the temperature and barometer. It supports both I2C and SPI communication and we provide the SPA06-003 Arduino library.

> **NOTE**: As the sensor is quite sensitive to the environmental conditions, **please DO NOT touch it with your fingers**.

## Feature

- **Wide measurement range:** Pressure measurements range from 300hPa - 1100hPa and temperature measurements range from -40℃ - +85℃.
- **High accuracy:** The absolute accuracy of ±0.3 hPa for pressure measurement and ±1 ℃ accuracy for temperature measurement.
- **Long standby time**: Using the FIFO allows the host processor to stay in sleep mode for longer periods between readouts, reducing overall system power consumption and achieving a standby current as low as 0.5 μA.
- **Grove Interface:** Features a [Grove 4-pin connector, ensuring a "Plug and Play"](https://wiki.seeedstudio.com/Grove_System/) experience to connect with mainstream hardware platforms like Arduino, Raspberry Pi, Micro:bit and many more.

> **TIP**: More details about Grove modules please refer to [Grove System](https://wiki.seeedstudio.com/Grove_System/).

## Specification

| Parameter | Description |
| --- | --- |
| Supply Voltage | 3.3V |
| Interface | I2C and SPI |
| I2C address | 0x77 (default)<br>0x76 |
| Barometric Pressure Measure | Barometric Pressure Measure |
| Range | 300~1100 hPa |
| Absolute Accuracy | ±0.3 hPa |
| Temperature Measurement | Temperature Measurement |
| Range | -40℃ to +85℃ |
| Accuracy | ±1℃ |
| Dimensions | 40mm x 20mm x 6.5mm |

### **BMP280 vs. BME280 vs. DPS310 vs. SPA06-003**

| ITEM | Grove-BMP280 | Grove-BME280 | Grove-DPS310 | Grove-SPA06-003 |
| --- | --- | --- | --- | --- |
| Pressure Range | 300 ~ 1100 hPa | 300 ~ 1100 hPa | 300 ~ 1200 hPa | 300 ~ 1100 hPa |
| Temperature Range | -40 ~ 85 ℃ | -40 ~ 85 ℃ | -40 ~ 85 °C | -40 ~ 85 °C |
| Pressure Precision | - | - | ± 0.002 hPa (or ±0.02 m) | - |
| Pressure Accuracy (Absolute) | ± 1 hPa (or ±8 m) | ± 1 hPa (or ±8 m) | ± 1 hPa (or ±8 m) | ± 0.3 hPa |
| Pressure Accuracy (Relative) | ± 0.12 hPa | ± 0.12 hPa | ± 0.06 hPa (or ±0.5 m) | ± 0.03 hPa (or ±0.25 m) |
| Pressure Resolution | 0.18 Pa | 0.18 Pa | 0.06 Pa | 0.06 Pa |
| Humidity | - | 0 ~ 100% | - | - |
| Communication | I2C/SPI | I2C/SPI | I2C/SPI | I2C/SPI |
| Price | $9.8 | $18.7 | $7.5 | $4.5 |

### **Part List**

| Item | Quantity |
| --- | --- |
| Grove Temperature and Barometer Sensor (SPA06-003) | ×1 |
| Grove - 20cm Cable | ×1 |

## Application

- Weather Station and Weather Sensing
- Measure Temperature, Pressure, and Altitude

## Getting Started

### Indication diagram

 ![](https://files.seeedstudio.com/wiki/Grove-Barometer_Sensor-SPA06-003/img/Grove-Barometer_Sensor-SPA06-003-Components.png)

- **SPI soldering pads**.
- **Interface bus selection pads** , to select I 2 C bus, connect the two pads by soldering (this is connected by default); to select SPI bus, cut the two pads with a sharp knife or a soldering iron.
- **Slave board address selection pads**, to select slave board address to avoid address collision.

> **TIP**:
> - If you have selected I2C bus, the default address for slave board is 0x77(right-two pads are connected). If you want to use the address 0x76, connect only left two (disconnect right two) by soldering.
> - You can disconnect pads with just a sharp knife.
> - If you have selected SPI bus, the default address for slave board is 0x77(right-two pads are connected). If you want to use the address 0x76, disconnect all three pads.

### Hardware

**Prepare the below stuffs:**

- *Play with Arduino*

| Seeeduino V4.2 | Base Shield | Grove-Barometer Sensor SPA06-003 |
| --- | --- | --- |
| ![pir](https://files.seeedstudio.com/wiki/wiki_english/docs/images/seeeduino_v4.2.jpg) | ![pir](https://files.seeedstudio.com/wiki/wiki_english/docs/images/base_shield.jpg) | ![pir](https://files.seeedstudio.com/wiki/Grove-Barometer_Sensor-SPA06-003/img/small.jpg) |
| [Get One Now](https://www.seeedstudio.com/Seeeduino-V4.2-p-2517.html) | [Get One Now](https://www.seeedstudio.com/Base-Shield-V2-p-1378.html) | [Get One Now](https://www.seeedstudio.com/Grove-Temperature-and-Barometer-Sensor-SPA06-003-p-6441.html) |

- *Play with XIAO Series*

| Seeed Studio Grove Base for XIAO | XIAO ESP32-S3 | Grove-Barometer Sensor SPA06-003 |
| --- | --- | --- |
| ![](https://files.seeedstudio.com/wiki/Grove-Shield-for-Seeeduino-XIAO/img/xiao_-Thumbnail-27.png) | ![](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/xiaoesp32s3.jpg) | ![](https://files.seeedstudio.com/wiki/Grove-Barometer_Sensor-SPA06-003/img/small.jpg) |
| [Get One Now](https://www.seeedstudio.com/Grove-Shield-for-Seeeduino-XIAO-p-4621.html) | [Get One Now](https://www.seeedstudio.com/XIAO-ESP32S3-p-5627.html) | [Get One Now](https://www.seeedstudio.com/Grove-Temperature-and-Barometer-Sensor-SPA06-003-p-6441.html) |

### Software

**Step 1.** Launch the Arduino application.

 ![](https://files.seeedstudio.com/wiki/seeed_logo/arduino.jpg)
 [**Download Arduino IDE**](https://www.arduino.cc/en/software)

**Step 2.** Select your development board model and add it to the Arduino IDE.

- If you want to use **Seeed Studio XIAO SAMD21** for the later routines, please refer to **[this tutorial](https://wiki.seeedstudio.com/Seeeduino-XIAO/#software)** to finish adding.
- If you want to use **Seeed Studio XIAO RP2040** for the later routines, please refer to **[this tutorial](https://wiki.seeedstudio.com/XIAO-RP2040-with-Arduino/#software-setup)** to finish adding.
- If you want to use **Seeed Studio XIAO RP2350** for the later routines, please refer to **[this tutorial](https://wiki.seeedstudio.com/xiao_rp2350_arduino/#setting-up-the-software)** to finish adding.
- If you want to use **Seeed Studio XIAO nRF52840** for the later routines, please refer to **[this tutorial](https://wiki.seeedstudio.com/XIAO_BLE/#software-setup)** to finish adding.
- If you want to use **Seeed Studio XIAO ESP32C3** for the later routines, please refer to **[this tutorial](https://wiki.seeedstudio.com/XIAO_ESP32C3_Getting_Started#software-setup)** to finish adding.
- If you want to use **Seeed Studio XIAO ESP32C6** for the later routines, please refer to **[this tutorial](https://wiki.seeedstudio.com/xiao_esp32c6_getting_started/#software-preparation)** to finish adding.
- If you want to use **Seeed Studio XIAO ESP32S3** for the later routines, please refer to **[this tutorial](https://wiki.seeedstudio.com/xiao_esp32s3_getting_started#software-preparation)** to finish adding.
- If you want to use **Seeed Studio XIAO RA4M1** for the later routines, please refer to **[this tutorial](https://wiki.seeedstudio.com/getting_started_xiao_ra4m1/#software-preparation)** to finish adding.
- If you want to use **Seeed Studio XIAO MG24** for the later routines, please refer to **[this tutorial](https://wiki.seeedstudio.com/xiao_mg24_getting_started/#software-preparation)** to finish adding.

**Step 3.** Download the library from Github, and refer [How to install library](https://wiki.seeedstudio.com/How_to_install_Arduino_Library) to install library for Arduino.

 [**Download the Library**](https://github.com/Seeed-Studio/Seeed_Arduino_SPA06)

#### Use I2C Bus

**Step 1.** Connect your Grove with controller

- *Connect Grove with Arduino*

 ![](https://files.seeedstudio.com/wiki/Grove-Barometer_Sensor-SPA06-003/img/grove_with_arduino.png)

- *Connect Grove and XIAO*

 ![](https://files.seeedstudio.com/wiki/Grove-Barometer_Sensor-SPA06-003/img/grove_with_esp32.png)

Two different combinations, but using the same code.

> **TIP**: Do not touch or shake or let this product in vibration when it works. This will cause interference and will affect the accuracy of data collected.

This connection table applies to all boards with I2C support.

| Boards | Grove-Barometer_Sensor-SPA06-003 |
| --- | --- |
| 3.3V | VCC |
| GND | GND |
| SDA | SDA |
| SCL | SCL |

**Step 2.** Create a new Arduino sketch and paste the codes below to it or open the code directly by the path:File -> Example ->Seeed Arduino SPA06>Example1_BasicRead

**Step 3.** Upload the code. If you do not know how to upload the code, please check [how to upload code](https://wiki.seeedstudio.com/Upload_Code/).

**Step 4.** Open the serial monitor to receive the sensor's data including temperature, barometric pressure value, and altitude.

> **SUCCESS**: The outcome will display on the **Serial Port** as following if everything goes well.

 ![](https://files.seeedstudio.com/wiki/Grove-Barometer_Sensor-SPA06-003/img/outcome.png)

**Here is the code:**

```cpp
/*
 * Author: Kennan / Kenneract
 * GitHub: https://github.com/Kenneract/SPL07-003-Arduino-Library
 * Created: Mar.15.2025
 * Updated: Apr.14.2025, V1.0.0
 * Purpose: Example usage for the SPL07-003 sensor library. Connects
 *          to the sensor, configures the measurement and oversampling
 *          rate, sets the SPL07-003 to continuous sampling mode, then
 *          prints pressure/temperature measurements to the serial monitor.
 */

#include <Wire.h>
#include "SPL07-003.h"

// Define SPL07-006 I2C address
#define SPL07_ADDR SPL07_ADDR_DEF // Default I2C address (SDO=high)
// #define SPL07_ADDR SPL07_ADDR_ALT // Alternate I2C address (SDO=low)

// Create SPL07-003 sensor instance
SPL07_003 spl;

//HardwareSerial SerialOut(PA10, PA9); //for STM32F103C8Tx

// Runs at startup
void setup() {

  // Begin Serial
  Serial.begin(115200);

  // Configure & start I2C
  //Wire.setSDA(PB7); //for STM32F103C8Tx
  //Wire.setSCL(PB6); //for STM32F103C8Tx
  Wire.begin();

  // Connect to SPL07-003
  if (spl.begin(SPL07_ADDR) == false) {
    Serial.println("Error initializing SPL07-003 :(");
    while (1) {}
  }//if
  Serial.println("Connected to SPL07-003! :)");

  // Set pressure & temperature sampling settings
  spl.setPressureConfig(SPL07_4HZ, SPL07_32SAMPLES);
  spl.setTemperatureConfig(SPL07_4HZ, SPL07_1SAMPLE);

  // Set SPL07-003 to continuous measurements
  spl.setMode(SPL07_CONT_PRES_TEMP);

}//setup()

// Runs continuously
void loop() {

  // Wait for available reading
  if (spl.pressureAvailable() || spl.temperatureAvailable()) {
    // Read latest values
    double pres = spl.readPressure();
    double temp = spl.readTemperature();
    double altitude = spl.calcAltitude();
    // Print to serial
    Serial.print("Pres: ");
    Serial.print(pres, 3);
    Serial.print(" Pa, Temp: ");
    Serial.print(temp, 3);
    Serial.print(" C, Altitude: ");
    Serial.print(altitude, 3);
    Serial.println(" m");
  }//if

}//loop()
```

#### Use SPI Bus

**Step 1.** Connect Grove Barometer Sensor SPA06-003 with your controller

 ![](https://files.seeedstudio.com/wiki/Grove-Barometer_Sensor-SPA06-003/img/connect_grove_with_xiao.png)

> **TIP**:
> - To select SPI bus, please use a sharp knife or a soldering iron to cut the two pads in the Interface Bus Configuration Area.
> - Do not touch or shake or let this product in vibration when it works. This will cause interference and will affect the accuracy of data collected.

**Step 2.** Create a new Arduino sketch and paste the codes below to it or open the code directly by the path:File -> Example ->Seeed Arduino SPA06>Example3_SPIRead

**Step 3.** Upload the code. If you do not know how to upload the code, please check [how to upload code](https://wiki.seeedstudio.com/Upload_Code/).

**Step 4.** Open the serial monitor to receive the sensor's data including temperature, barometric pressure value, and altitude.

> **SUCCESS**: The outcome will display on the **Serial Port** as following if everything goes well.

 ![](https://files.seeedstudio.com/wiki/Grove-Barometer_Sensor-SPA06-003/img/spi_outcome.png)

**Here is the code:**

```cpp
#include <SPI.h>
#include "SPL07-003.h"

// Define SPL07-006 I2C address
#define SPL07_ADDR SPL07_ADDR_DEF // Default I2C address (SDO=high)
// #define SPL07_ADDR SPL07_ADDR_ALT // Alternate I2C address (SDO=low)
#define SS 1 //Define your own SPI pins

// Create SPL07-003 sensor instance
SPL07_003 spl;

//HardwareSerial SerialOut(PA10, PA9); //for STM32F103C8Tx

// Runs at startup
void setup() {

  // Begin Serial
  Serial.begin(115200);

  // Configure & start SPI
  SPI.begin();

  // Connect to SPL07-003
  if (spl.begin(SS,&SPI) == false) {
    Serial.println("Error initializing SPL07-003 :(");
    while (1) {}
  }//if
  Serial.println("Connected to SPL07-003! :)");

  // Set pressure & temperature sampling settings
  spl.setPressureConfig(SPL07_4HZ, SPL07_32SAMPLES);
  spl.setTemperatureConfig(SPL07_4HZ, SPL07_1SAMPLE);

  // Set SPL07-003 to continuous measurements
  spl.setMode(SPL07_CONT_PRES_TEMP);

}//setup()

// Runs continuously
void loop() {

  // Wait for available reading
  if (spl.pressureAvailable() || spl.temperatureAvailable()) {
    // Read latest values
    double pres = spl.readPressure();
    double temp = spl.readTemperature();
    double altitude = spl.calcAltitude();
    // Print to serial
    Serial.print("Pres: ");
    Serial.print(pres, 3);
    Serial.print(" Pa, Temp: ");
    Serial.print(temp, 3);
    Serial.print(" C, Altitude: ");
    Serial.print(altitude, 3);
    Serial.println(" m");
  }//if

}//loop()
```

#### Fuction

The following functions are used in the example code above.

```cpp
spl.begin(SPL07_ADDR) / spl.begin(SS,&SPI)
```

Initializes the SPL07-003 sensor. It returns false if the sensor is not found on the bus.

```cpp
spl.setPressureConfig(SPL07_4HZ, SPL07_32SAMPLES)
```

Configures the pressure sensor with:

- 4 Hz output data rate
- 32 samples averaging for noise reduction

Higher sample count improves accuracy but increases response time.

```cpp
spl.setTemperatureConfig(SPL07_4HZ, SPL07_1SAMPLE)
```

Configures the temperature sensor with:

- 4 Hz update rate
- 1 sample averaging (faster response, less smoothing)

```cpp
spl.setMode(SPL07_CONT_PRES_TEMP)
```

Sets the SPL07-003 to continuous pressure and temperature measurement mode, so it updates data automatically without manual triggering.

```cpp
spl.pressureAvailable(), spl.temperatureAvailable()
```

Checks if a new pressure or temperature measurement is available from the sensor. These return true when fresh data is ready to read.

```cpp
spl.readPressure()
```

Reads the latest pressure value from the sensor in Pascals (Pa).

```cpp
spl.readTemperature()
```

Reads the current temperature in degrees Celsius (°C).

```cpp
spl.calcAltitude()
```

Estimates altitude (in meters) based on the current pressure reading using the standard atmosphere model. Useful in applications like barometric altitude estimation for drones or weather stations.

## Resources

- **[KiCAD]** [Grove-Barometer Sensor SPA06-003 SCH&PCB](https://files.seeedstudio.com/wiki/Grove-Barometer_Sensor-SPA06-003/res/SCH&PCB.zip)
- **[Datasheet]** [SPA06-003 Datasheet](https://files.seeedstudio.com/wiki/Grove-Barometer_Sensor-SPA06-003/res/Datasheet.PDF)
- **[References]** [I 2 C how-to for Arduino](https://www.arduino.cc/en/Reference/Wire)

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
