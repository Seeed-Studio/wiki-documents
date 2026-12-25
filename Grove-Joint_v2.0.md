# Grove - Joint v2.0

URL: https://wiki.seeedstudio.com/Grove-Joint_v2.0/

![](https://files.seeedstudio.com/wiki/Grove-Joint_v2.0/img/Grove-Joint.jpg)

Grove - Joint v2.0 shares many similarities with Seeeduino Lotus. It is a mini ATMEGA328 Microcontroller development board. It uses an Atmel ATMEGA328P-MU and CH340. ATMEGA328P-MU is a high performance, low power AVR 8-Bit Microcontroller. CH340 is a USB bus converter chip that can realize a USB to serial interface. Grove - Joint v2.0 has two Grove interfaces included I 2 C port and two digital I/Os. It else support battery powered. You can do some simple applications with it.

## Specifications

- Microcontroller: ATmega328P-MU
- Operating Voltage: 5V
- Digital I/O Pins: 2
- I2C Port: 1
- Analog Input Channels: 2 (multiplex with I 2 C)
- DC Current per I/O Pin: 40 mA
- Flash Memory: 32 KB (ATmega328P-MU)
- RAM: 2 KB (ATmega328P-MU)
- EEPROM: 1 KB (ATmega328P-MU)
- Clock Speed: 12 MHz

## Hardware Overview

Here is block diagram of Grove - Joint module which consists of following parts.

![](https://files.seeedstudio.com/wiki/Grove-Joint_v2.0/img/Grove-Joint_instruction1_.jpg)

- **Battery Interface** - This moudle can battery powered.
- **Light Sensor** - There's a light sensor on the board which is connected to **A0** pin.
- **Status LED** - There're 3 LEDs indicate the status of the board. TX(**D1**), RX(**D0**) and L(**D10**)
- **INPUT Port** - The INPUT Port is a Grove I 2 C interface as well as two analog channels(**A4** & **A5**).
- **OUTPUT Port** - The OUTPUT Port is a Grove Interface too including two digital I/Os (**D3** & **D5**).
- **Button** - The button is connected to **D2** , It can be used as a switch as well.
- **Micro USB Port** - It can be used for power supply and download the code.
- **Power LED** - The LED+ connect to VCC and LED- connect to **D6**, you can turn **D6** HIGH to turn off this led to save power.
- **CHRG LED** - The LED+ connect to VCC and LED- connect to **A3**, you can turn **A3** HIGH to turn off this led to save power.

## Application Ideas

- Battery Powered Toys
- Mini Applications
- Wearable electronics
- Baby monitor

## Getting Started

Now, Let's begin to use the mini Arduino board .

### Driver Install

Grove - Joint v2.0 uses CH340 to download. It needs a driver to be installed.

##### Windows/Linux

Totally compatible with serial application program in computer endpoint Windows operation system

- 1. Plug it to computer's USB Port.
- 1. Wait till you find it in Device Manager.
- 1. If you do not find the port, please download the Driver from [Here](http://www.wch.cn/downloads.php?name=pro&proid=5)

![](https://files.seeedstudio.com/wiki/Grove-Joint_v2.0/img/CH340_Driver.jpg)

##### Mac OS

Download the driver from here: [http://www.wch.cn/download/CH341SER_MAC_ZIP.html](http://www.wch.cn/download/CH341SER_MAC_ZIP.html)

On Mac OS Yosemite:

- 1. Download and install the CH340/CH341 driver package
- 1. Open Terminal program (located in /Applications/Utilities/)
- 1. Type command: `sudo nvram boot-args="debug=0x146 kext-dev-mode=1"`
- 1. Enter your password for sudo
- 1. Restart your computer

The driver is not signed in Yosemite, so you need to bypass the signed driver check.

If you want restore your Mac’s setting, you can exit developer mode by redefining the boot-arg to your previous settings, or clear your boot-args as follows: `sudo nvram -d boot-args`

To see what the current boot-args are, if any, type: `sudo nvram boot-args`

### Preparations

Now we are making a demo for Grove - Joint v2.0 which require following modules.

- [Grove Rotary Angle Sensor](https://www.seeedstudio.com/depot/Grove-Rotary-Angle-Sensor-p-770.html)
- [Digital RGB LED Flexi-Strip](https://www.seeedstudio.com/depot/Digital-RGB-LED-FlexiStrip-60-LED-1-Meter-p-1666.html)

Grove - Joint is compatible with Arduino. If this is your first time using Arduino, Please put hand on Getting_Started_with_Seeeduino to start your Arduino journey.

### Hardware Installation

Grove - Joint got two Grove sockets for connecting two modules above : They are:

- Grove Rotary Angle Sensor - connect to Grove Input port
- Digital RGB LED Flexi-StripGrove - connect to Grove Output port

As shown below:

![](https://files.seeedstudio.com/wiki/Grove-Joint_v2.0/img/Grove-Joint_demo_.jpg)

### Software Work

Connect Grove - Joint to computer use a micro USB cable, if the status LED not blink , press the button .

Click [here](https://files.seeedstudio.com/wiki/Grove-Joint_v2.0/res/Grove-Joint_demo.rar) to download testing code and decompress it to any folders(e.g. Drive D or desktop）

Launch Arduino IDE and click File>Preferences and add absolute location for downloaded testing code at Sketchbook location.

![](https://files.seeedstudio.com/wiki/Grove-Joint_v2.0/img/Grove-Joint-Demo1.jpg)

After configurations, please restart Arduino, click File>Sketchbook and choose Grove- Joint demo after which testing code will show up.

![](https://files.seeedstudio.com/wiki/Grove-Joint_v2.0/img/Grove-Joint-Demo2.jpg)

Click Tools>Board to choose Arduino Fio and select respective serial port.

### Review Results

After upload completed, you can rotate the angle sensor then you'll find the RBG LED is lighted one by one.

### Get Voltage of Battery

The Battery+ is connected to A2. You can read this pin to get the voltage of battery.

Upload the below code to get voltage of the battery.

```text
// Grove - Joint get Battery

const int pinBattery = A2;

int getAnalogData(int pin)
{
    long sum = 0;
    for(int i=0; i<32; i++)
    {
        sum+=analogRead(pin);
    }
    return (sum>>5);
}
void setup()
{
    Serial.begin(9600);
    Serial.println("Grove - Joint V2 test - Battery");
}

void loop()
{
    int value = getAnalogData(pinBattery);

    float voltage = value/1023.0*5.0;
    Serial.print(voltage, 2);
    Serial.println(" V");
    delay(1000);
}
```

**Note** that when you insert Grove Joint to a PC, the battery was charged, so maybe the voltage you read is not right.

## Schematic Online Viewer

## Resources

- [Schematic in Eagle](https://files.seeedstudio.com/wiki/Grove-Joint_v2.0/res/Grove-Joint_v2.0_PCB.rar)
- [Schematic in PDF](https://files.seeedstudio.com/wiki/Grove-Joint_v2.0/res/Grove-Joint_v2.0_SCH.rar)

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
