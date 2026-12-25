# Overview

URL: https://wiki.seeedstudio.com/Wio-Terminal-IO-Overview/

This repo introduce how to use the Grove IOs on the Wio Terminal. This allows you to enjoy the plug and play functionality of the Grove Ecosystem as well as using the 40 pin Raspberry pi compatible GPIO!

## Hardware Schematics

### Wio Terminal RPI Pinout

 ![](https://files.seeedstudio.com/wiki/Wio-Terminal/img/WioT-Pinout.jpg)

Wio Terminal has 40 pin GPIO breaking out from the SAMD51, which has the same breakout as the Raspberry Pi!

To use them, simply use the defined pin names as above! Some pins are multifunctional so can be referenced by different ways.

#### *For more information, please check `variant.h` for more information*

### Wio Terminal Grove Port Pinout

 ![](https://files.seeedstudio.com/wiki/Wio-Terminal/img/Xnip2020-03-03_12-28-29.jpg)

As you can see, There are two Grove Ports available on Wio Terminal. One is the default **I2C Port** and other one is **configurable Digital/Analog Pin**, it can also be used for PWM outputs. Both Grove ports can be used as Digital.

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
