# LCD 8*2 Characters- Blue back light

URL: https://wiki.seeedstudio.com/LCD_8-2_Characters-Blue_back_light/

![](http://bz.seeedstudio.com/depot/images/product/lcd821n.jpg)

[![](https://files.seeedstudio.com/wiki/Seeed-WiKi/docs/images/300px-Get_One_Now_Banner-ragular.png)](https://www.seeedstudio.com/lcd-82-characters-blue-back-light-p-120.html?cPath=163_164)

## Schematic

---

![](https://files.seeedstudio.com/wiki/LCD_8-2_Characters-Blue_back_light/img/LCD-bbl-block.JPG)

## Specification

---

### Absolute Maximum Ratings

| Item | Symbol | Min | Max | Unit |
| --- | --- | --- | --- | --- |
| Supply Voltage (Logic) | V DD -V SS | -0.3 | 7.0 | V |
| Supply Voltage (LCD) | V DD -V O | -0.3 | 13.0 | V |
| Input Voltage | V I | -0.3 | VDD+0.3 | V |
| Operating Temp | T opr | 0 | 50 | ℃ |
| Storage Temp. | T stg | -10 | 60 | ℃ |

### Mechanical Data

| Item | Nominal Dimensions | Unit |
| --- | --- | --- |
| Module Size(W×H×T) | 58.0×32.0×9.5 | mm |
| Viewing Area(W×H) | 36.0×15.0 | mm |
| Character Size(W×H) | 2.45×5.0 | mm |
| Dot Size(W×H) | 0.45×0.5 | mm |
| Weight |  | g |

### Electrical Chatacteristics

(V DD =5V±0.25V)

| Item | Symbol | Test Condition | Min | Typ | Max | Unit |
| --- | --- | --- | --- | --- | --- | --- |
| Input High Voltage | V IH | - | 2.2 | - | V DD | V |
| Input Low Voltage | V IL | - | -0.3 | - | 0.6 | V |
| Output High Voltage | V OH | I OH =0.3mA | 2.4 | - | - | V |
| Output Low Voltage | V OL | I OL =1.2mA | 0 | - | 0.4 | V |
| Supply Current | I DD | V DD =5.0V | - | 1.2 | 3.0 | mA |
| LCD Driving Voltage | V DD - V O | Ta=25℃ | - | 5.0 | - | V |

### LED Backlight Specifications (Ta=25℃)

| Item | Symbol | Typ | Max | Unit |
| --- | --- | --- | --- | --- |
| Forward Voltage | V f | 4.05 | 4.25 | V |
| Forward Current | I f | 60 | - | mA |
| Emission Wave Length | λ p | 568 | - | nm |

## Pin definition and Rating

---

| Pin | Symbol | Level | Function |
| --- | --- | --- | --- |
| 1 | V SS | - | GND(0V) |
| 2 | V DD | - | Supply Voltage for Logic (+5V) |
| 3 | V O | - | LCD Driving Voltage |
| 4 | RS | H/L | H :Data L :Instruction Code |
| 5 | R/W | H/L | H :Read L :Write |
| 6 | E | H,H->L | Enable Signal |
| 7 | DB0 | H/L | Data Bus Line |
| 8 | DB1 | H/L |  |
| 9 | DB2 | H/L |  |
| 10 | DB3 | H/L |  |
| 11 | DB4 | H/L |  |
| 12 | DB5 | H/L |  |
| 13 | DB6 | H/L |  |
| 14 | DB7 | H/L |  |
| 15 | LEDA | - | LED Backlight Power Supply |
| 16 | LEDK | - |  |

## Mechanic Dimensions

![](https://files.seeedstudio.com/wiki/LCD_8-2_Characters-Blue_back_light/img/LCD-bbl-dimen.JPG)

## Resources

- [Demo code for Arduino](https://www.seeedstudio.com/depot/images/product/LCD0820.pde)
- [Datasheet](https://www.seeedstudio.com/depot/datasheet/LMB0820-info.pdf)

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
