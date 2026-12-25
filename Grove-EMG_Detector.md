# Grove - EMG Detector

URL: https://wiki.seeedstudio.com/Grove-EMG_Detector/

![](https://files.seeedstudio.com/wiki/Grove-EMG_Detector/img/Emg_product.jpg)

EMG detector is a bridge connects human body and electrical, the sensor gathers small muscle signal then process with 2th amplify and filter, the output signal can be recognized by Arduino. You can add this signal into your control system.

> **NOTE**: The sensor cannot be used for medical purposes.

In standby mode, the output voltage is 1.5V. When detect muscle active, the output signal rise up, the maximum voltage is 3.3V. You can use this sensor in 3.3V or 5V system.

[![](https://files.seeedstudio.com/wiki/common/Get_One_Now_Banner.png)](https://www.seeedstudio.com/Grove-EMG-Detector-p-1737.html)

## Features

- Grove Compatible
- 3.5mm Connector
- 6 Disposable Surface Electrodes
- Power supply voltage: 3.3V-5V
- 1000mm Cable Leads
- No additional power supply

> **TIP**: More details about Grove modules please refer to [Grove System](https://wiki.seeedstudio.com/Grove_System/)

## Platforms Supported

| Arduino | Raspberry Pi |  |  |  |
| --- | --- | --- | --- | --- |
| ![](https://files.seeedstudio.com/wiki/wiki_english/docs/images/arduino_logo.jpg) | ![](https://files.seeedstudio.com/wiki/wiki_english/docs/images/raspberry_pi_logo_n.jpg) | ![](https://files.seeedstudio.com/wiki/wiki_english/docs/images/bbg_logo_n.jpg) | ![](https://files.seeedstudio.com/wiki/wiki_english/docs/images/wio_logo_n.jpg) | ![](https://files.seeedstudio.com/wiki/wiki_english/docs/images/linkit_logo_n.jpg) |

> **CAUTION**: The platforms mentioned above as supported is/are an indication of the module's software or theoritical compatibility. We only provide software library or code examples for Arduino platform in most cases. It is not possible to provide software library / demo code for all possible MCU platforms. Hence, users have to write their own software library.

## Hardware Overview

 ![](https://files.seeedstudio.com/wiki/Grove-EMG_Detector/img/Grove_EMG_detector.jpg)

- J2: grove interface, connect to analog I/O;
- J1: EMG Disposable Surface Electrodes connector.
- U1: INA331IDGKT, difference amplifier.
- U2, U3: OPA333, Zero drift amplifier.

## Demonstration

This demonstration will show you how to use Grove - LCD RGB Backlight, we need a Seeeduino V3.0, a Grove - LED Bar and Grove - Base Shield.

### Hardware Installation

Plug Grove - Base Shield to Seeeduino, then connect Grove - LED Bar to D8, connect Grove - EMG Sensor to A0.

Finally, tack the three electrodes to your muscle, and keep a distance between each electrodes.

 ![](https://files.seeedstudio.com/wiki/Grove-EMG_Detector/img/Emg_connect.jpg)

> **TIP**:
> The part list of this product has been updated recently. You may receive connecting wires of two specifications, their functions are completely identical, only the colors are different,the corresponding relationship is shown in the diagram below.
>
> ![](https://files.seeedstudio.com/wiki/Grove-EMG_Detector/img/newline.png)

### Download Code and Upload

You can download the demo code in github, click [here](https://github.com/Seeed-Studio/Grove_EMG_detector_demo_code/), then extract it to anywhere.

Then upload the code to Seeeduino, if you have any problem about code uploading, please refer to Getting Started With Seeeduino

 ![](https://files.seeedstudio.com/wiki/Grove-EMG_Detector/img/Emg_ide.png)

### Move

When finish downloading demo code, it'll take about 5s to initialize, you should keep static when initializing.

You can see that when initializing, the Led Bar will go form level 10 to level 0. When Led Bar All off, you can move now.

When you are moving, you can find that the level of Led Bar will change.

 ![](https://files.seeedstudio.com/wiki/Grove-EMG_Detector/img/Grove_emg_demo_2.gif)

## Resources

- [Grove-EMG Sensor v1.1 Eagle File](https://files.seeedstudio.com/wiki/Grove-EMG_Detector/res/202000023+PCBA-Grove+EMG+Detector+v1.1.zip)
- [Demo Code](https://github.com/Seeed-Studio/Grove_EMG_detector_demo_code)

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
