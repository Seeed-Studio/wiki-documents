# Wio Terminal Battery Chassis

URL: https://wiki.seeedstudio.com/Wio-Terminal-Battery-Chassis/

![](https://files.seeedstudio.com/wiki/Wio-Terminal-Battery-Chassis/img/45.png)

> **NOTE**:
> 1. This version of Wio Terminal battery chassis cannot turn off the power completely (no influence on usage).
> 2. The charge current will up to 1.5A, which may reduce battery life or cause other issues. We are optimizing the design of the new version (the estimated release date is unavailable yet), and we recommend the new version if you are a beginner. *Please contact us ([techsupport@seeed.cc](mailto:techsupport@seeed.cc)) for tech support or exchange if you meet any problem during the usage of this version. *Please do NOT let the pins touch other objects when the power is on.

The Wio Terminal Battery Chassis is a must-have extension board for [Wio-Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) Dev Board as it provides an external power source for Wio Terminal to enhance its portability and compactness. It has **a 650mAH rechargeable lithium polymer battery, 4 Grove Analog/Digital Ports, 1 Grove I2C Port, and 1 Grove UART Port, as well as the ABS enclosure for aesthetic and protection.** There is also the same Raspberry Pi 40-pin compatible GPIO at the back of the Wio Terminal Battery Chassis for more add-ons!

With [Wio-Terminal Dev Board](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) + Wio Terminal Battery Chassis, you are able to build the most powerful and compact IoT projects with no ease. With the extended Grove Ports, you can enjoy the plug and play features of the [Grove Ecosystem](https://www.seeedstudio.com/category/Grove-c-1003.html)!

 [**Get One Now 🖱️**](https://www.seeedstudio.com/Wio-Terminal-Chassis-Battery-650mAh-p-4756.html)

## Feature

- Built-in 650mAh Rechargeable Lithium Polymer Battery
- USB Type-C Charging
- Overcurrent protection
- Hiccup mode/Hiccup Protection
- 4 x Grove Analog/Digital Port
- 1 x Grove I2C Port
- 1 x Grove UART Port
- Magnets are hidden inside the enclosure so that it can be stuck on the Whiteboard!

## Specification

- The Wio Terminal Battery Chassis is either powered by USB Type-C interface or the internal battery. The maximum input current of USB Type-C is 2A, and the input voltage range is **4.75V ~ 5.25V.**
- The built-in battery is a rechargeable lithium-polymer battery, with a capacity of 650mAh. The battery output voltage is 3.7V, with a battery charging voltage of 4.2V. The battery can only be charged through the USB Type-C interface, and cannot be charged through the female connector or Grove interface.
- The Wio Terminal Battery Chassis standby current is less than 300uA.
- The Wio Terminal Battery Chassis has overcurrent protection when it is powered through the USB Type-C interface, and the current threshold of the overcurrent protection is 2.5A.
- When the Wio Terminal Battery Chassis is short-circuited in battery-powered mode, it will enter hiccup mode. After the short-circuit is removed, it will automatically return to normal power-supply mode.

## Hardware Overview

 ![](https://files.seeedstudio.com/wiki/Wio-Terminal-Battery-Chassis/img/WT-battery-front.jpg)

## Precautions

- The Wio Terminal Battery Chassis cannot output 3.3V voltage by itself, it can only output 5V voltage. To output 3.3V it must be used with Wio Terminal.
- When the Wio Terminal Battery Chassis is switched from battery charging mode to battery power mode, there will be a 1.2s voltage drop time.
- By default, the Wio Terminal Battery Chassis is powered by the battery when it is not connected to the USB Type-C. After plugs in the USB Type-C, it automatically switches to the USB Type-C for power supply.
- When the Wio Terminal Battery Chassis is plugged into the USB Type-C, it will supply power to both the battery and the RPI_5V pin on the connector. At this time, the battery will not supply power. If the lithium battery is not fully charged, it will stop charges after charging to 100%.

## FAQ

Charging Current:

 ![](https://files.seeedstudio.com/wiki/Wio-Terminal-Battery-Chassis/img/sch.png)

- This resistor is changed to **680kΩ/1%** to limit the charging current to **450mA**.

## Schematic Online Viewer

## Resources

- **[ZIP]** [Wio Terminal Battery Chassis Schematics Design File](https://files.seeedstudio.com/wiki/Wio-Terminal-Battery-Chassis/res/Wio%20Terminal%20Chassis%20-%20Battery_SCH.zip)

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
