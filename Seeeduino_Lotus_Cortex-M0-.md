# Seeeduino Lotus Cortex-M0+

URL: https://wiki.seeedstudio.com/Seeeduino_Lotus_Cortex-M0-/

![enter image description here](https://files.seeedstudio.com/wiki/Seeeduino_Lotus_Cortex-M0-/img/main.jpg)

Seeeduino Lotus Cortex-M0+ is an ATMEGA SAM D21 Microcontroller development board. The Atmel® | SMART™ SAM D21 is a series of low-power microcontrollers using the 32-bit ARM® Cortex®-M0+ processor with 256KB Flash and 32KB of SRAM. you can consider the Seeeduino Lotus Cortex-M0+ as a combination of Seeeduino and Base Shield.

Seeeduino Lotus Cortex-M0+ has 14 digital input/outputs (10 of which support PWM) and 6 analog input/outputs, 3 Serial Communication Interface, a micro USB connector, a JST2.0 Li-Po connector, an ICSP header, 12 Grove connectors, a reset button.

Seeeduino Lotus Cortex-M0+ is an upgraded version of [Seeeduino Lotus V1.1](https://www.seeedstudio.com/Seeeduino-Lotus-V1-1-ATMega328-Board-with-Grove-Interface-p-2917.html), it replaces a more powerful chip, optimizes the circuit layout, and the power supply is more stable. Because this chip supports direct USB level output, there is no need to use a serial port to USB chip, like CP2102N. Therefore, one more hardware serial port is available to the user.

Seeeduino Lotus has 14 digital input/outputs (6 of which can output PWM) and 7 analog input/outputs, a micro USB connection, an ICSP header, 12 Grove connections, a reset button.

[![enter image description here](https://files.seeedstudio.com/wiki/Seeed-WiKi/docs/images/300px-Get_One_Now_Banner-ragular.png)](https://www.seeedstudio.com/Seeeduino-Lotus-Cortex-M0-p-2896.html)

## Version

---

| Revision | Descriptions | Release | How to buy |
| --- | --- | --- | --- |
| v1.0 | Initial public release (beta) | Jul 22, 2014 | [![enter image description here](https://files.seeedstudio.com/wiki/Seeed-WiKi/docs/images/get_one_now_small.png)](https://www.seeedstudio.com/Seeeduino-Lotus-ATMega328-Board-with-Grove-Interface-p-1942.html) |
| v1.1 | Replace CH340 with CP2102N to enable the compatibilty with MAC | Dec 22,2016 | [![enter image description here](https://files.seeedstudio.com/wiki/Seeed-WiKi/docs/images/get_one_now_small.png)](https://www.seeedstudio.com/Seeeduino-Lotus-V1.1-ATMega328-Board-with-Grove-Interface-p-2917.html) |
| Seeeduino Lotus Cortex-M0+ | Change the Atmega328 microcontroller chip into SAM D21 / Optimized circuit design, power supply is more stable | October.29, 2018 | [![enter image description here](https://files.seeedstudio.com/wiki/Seeed-WiKi/docs/images/get_one_now_small.png)](https://www.seeedstudio.com/Seeeduino-Lotus-Cortex-M0-p-2896.html) |

### Upgrade Instructions

Compared with Seeeduino Lotus V1.1, the Seeeduino Lotus Cortex-M0+ mainly upgrades in hardware. Please check the figure below.

| Item | Seeeduino Lotus V1.1 | Seeeduino Lotus Cortex-M0+ |
| --- | --- | --- |
| MCU | Atmega328 | SAM D21 |
| UART | 1 | 2 |
| Li-po battery support | NOT | YES |
| PWM PIN | 6 | 10 |

 ![](https://files.seeedstudio.com/wiki/Seeeduino_Lotus_Cortex-M0-/img/block/area_chart.jpg) **Figure 1**. *Comparison chart*

## Application Ideas

- DIY
- IoT and Smart Home
- Robot
- Education

## Feature

- Fully compatible with Arduino UNO
- ARM® Cortex®-M0+ 32bit 48MHz microcontroller(SAMD21)
- 12 on-board Grove connectors
- 14 Digital I/O Pins (10 PWM outputs)
- 6 Analog Inputs
- Support Power Path Management
- Support micro-usb or Li-Po battery powered
- 2A maximum charging current
- Suitable for low power design

## Specification

| Item | Value |
| --- | --- |
| Microcontroller | SAM D21 |
| Power Input | Micro-USB / JST2.0 |
| Operating Voltage | USB:5V / Lipo:3.5V~4.2V |
| Digital I/O Pins | 14 |
| PWM Channels | 10 |
| Analog Input Channels | 6 |
| DC Current per I/O Pin | 40 mA |
| IO Input Voltage | 3.3V |
| SRAM | 32 KB |
| Flash Memory | 256KB |
| Maximum CPU frequency | 48 MHz |

## Pinout

[![](https://files.seeedstudio.com/wiki/Seeeduino_Lotus_Cortex-M0-/img/Pin_out.jpg)](https://files.seeedstudio.com/wiki/Seeeduino_Lotus_Cortex-M0-/img/Pin_out.jpg)

**Figure 2**. *Pinout, you can ckick the image to view the original file*

## Hardware Overview

The images below show an overview of Seeeduino Lotus hardware features. The pin-out and alternate functions of various pins of Seeeduino Lotus are shown in the pin-out diagram. This could be used as a quick reference.

 ![](https://files.seeedstudio.com/wiki/Seeeduino_Lotus_Cortex-M0-/img/block/overview.jpg) **Figure 3**. *Hardware Overview*

- **Grove Digital**
   There are 6 grove digital connectors, let's take **D3** for instance:

> GND: System GND
>  VCC: Output 3.3V VCC
>  D3: Connect to digital pin 3
>  D2: Connect to digital pin 2

You can find the silkscreen on the back of the board.

 ![](https://files.seeedstudio.com/wiki/Seeeduino_Lotus_Cortex-M0-/img/block/4.jpg) **Figure 4**. *Grove Digital Connectors*

- **Grove Analog**
   There are three analog Grove connectors, the input voltage range from 0~3.3V. If you need more than 3 analog input, you can use the analog pin in the header zone.

 ![](https://files.seeedstudio.com/wiki/Seeeduino_Lotus_Cortex-M0-/img/block/5.jpg) **Figure 5**. *Grove Analog Connectors*

- **Grove UART**
   We provide 3 hardware UART Port, one Grove UART, TX-RX pins in the header, and Multiplexed function pin **SCK** **SDO** in the SWD port. However the Multiplexed pin is not supported by the firmware now. So actually, only two hardware UART are available now. **Serial** corresponds to Grove UART, and **Serial1** corresponds to RX-TX in the header zone.

 ![](https://files.seeedstudio.com/wiki/Seeeduino_Lotus_Cortex-M0-/img/block/3.jpg) **Figure 6**. *Grove Hardware UART*

- **Female Header**
   The Seeeduino Lotus Cortex-M0+ female header is fully compatible with Arduino UNO. It is worth mentioning that, in the DIGITAL part, all pins with a **~** in front support PWM output. Which means **D3,D4,D5,D6,D8,D9,D10,D11,D12,D13**, ten in total.

 ![](https://files.seeedstudio.com/wiki/Seeeduino_Lotus_Cortex-M0-/img/block/2.jpg) **Figure 7**. *Female Header*

- **Li-Po Header**
   You can use both USB and Li-Po battery supply for Seeeduino Lotus Cortex-M0+. Also, you can use this board to charge your Li-Po battery. When you power the board with USB and plug the Li-Po battery at the same time, the Li-Po battery will be charged, and the **CHR** LED will flash. After the battery is fully charged, the **CHR** LED will stop flashing.

 ![](https://files.seeedstudio.com/wiki/Seeeduino_Lotus_Cortex-M0-/img/block/7.jpg) **Figure 8**. *JST2.0 Li-Po Header*

## Getting Started

### Hardware

First of all, you need to:

- **Get a Micro-USB cable** You need a Micro-USB cable first; the data cable of an Android Phone will do fine. If you can't find one, you can buy one [here](https://www.seeedstudio.com/depot/Micro-USB-Cable-48cm-p-1475.html?cPath=98_100).
- **Connect the board** Connect the Arduino board to your computer using the USB cable. The green power LED (labelled **PWR**) should go on.

### Software

- **Step 1. You need to Install an Arduino Software.**

[![enter image description here](https://files.seeedstudio.com/wiki/Seeeduino_Stalker_V3_1/images/Download_IDE.png)](https://www.arduino.cc/en/Main/Software)

**Launch the Arduino application**

Double-click the Arduino application (arduino.exe) you have previously downloaded.

> **NOTE**: If the Arduino Software loads in a different language, you can change it in the preferences dialog. See the [Arduino Software (IDE) page](https://www.arduino.cc/en/Guide/Environment#languages) for details.

- **Step 2. Open the Blink example**
   Open the LED blink example sketch: **File > Examples >01.Basics > Blink**.

 ![](https://files.seeedstudio.com/wiki/Seeeduino_GPRS/img/select_blink.png) **Figure 9**. *Blink Path*

- **Step 3. Add the Seeed Board**
   Please follow the [Seeed Board Intallation Guide](https://wiki.seeedstudio.com/Seeed_Arduino_Boards/) to add the Seeeduino samd into your Arduino IDE.

 ![](https://files.seeedstudio.com/wiki/Seeeduino_Lotus_Cortex-M0-/img/board2.png) **Figure 10**. *The key word is Lotus M0*

- **Step 4. Select your board and port**
   You'll need to select the entry in the **Tools > Board** menu that corresponds to your Arduino. Selecting a **Seeeduino Zero**.

 ![](https://files.seeedstudio.com/wiki/Seeeduino_Lotus_Cortex-M0-/img/board1.png) **Figure 11**. *Choose the right board*

Select the serial device of the Arduino board from the Tools | Serial Port menu. This is likely to be COM3 or higher (**COM1** and **COM2** are usually reserved for hardware serial ports). To find out, you can disconnect your Arduino board and re-open the menu; the entry that disappears should be the Arduino board. Reconnect the board and select that serial port.

 ![](https://files.seeedstudio.com/wiki/Seeeduino_Lotus_Cortex-M0-/img/port.png) **Figure 12**. *Choose the right port*

- **Step 5.Upload the program**
   Now, simply click the "Upload" button in the environment. Wait a few seconds and if the upload is successful, the message "Done uploading." will appear in the status bar.

 ![](https://files.seeedstudio.com/wiki/Seeeduino_GPRS/img/upload_image.png) **Figure 13**. *Upload the code*

A few seconds after the upload finishes, you should see the pin 13 (L) LED on the board start to blink (in orange). If it does, congratulations! You've gotten Arduino up-and-running. If you have problems, please see the troubleshooting suggestions.

## Schematic Online Viewer

## Resources

- **[ZIP]** [Seeeduino Lotus Cortex-M0+ Eagle file](https://files.seeedstudio.com/wiki/Seeeduino_Lotus_Cortex-M0-/res/Seeeduino_Lotus_Cortex-M0%2B.zip)
- **[PDF]** [SAM D21 DATASHEET](https://files.seeedstudio.com/wiki/Seeeduino_Lotus_Cortex-M0-/res/SAM_D21.pdf)

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
