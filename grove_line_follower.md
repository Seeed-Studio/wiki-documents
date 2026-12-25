# Grove-IR Line Follower Sensor V3.0

URL: https://wiki.seeedstudio.com/grove_line_follower/

![](https://files.seeedstudio.com/wiki/Grove_Line_Finder/images/top.jpg)

## Description

It is designed for use with line-follower robots. It has 2 IR LEDs and 2 IR sensitive phototransistors. The sensors on the board that look like eyes are actually IR LEDs and sensitive phototransistors. When the phototransistor detects infrared light reflected from the IR LEDs, it outputs a digital signal that changes from high to low.

## Features

- Fast response time
- High analytic
- Cut-off visible wavelength λp=940nm
- Adjustment potentiometer and indicator LED
- Dual detection

## Specification

| Parameter | Value/Range |
| --- | --- |
| Supply Voltag | 3.3V to 5V |
| Interface | digital |
| Current Consumption | 50mA |
| Operating Temperature Range | -40°C to +85°C |

## Getting Started

### indication diagram

 ![](https://files.seeedstudio.com/wiki/Grove_Line_Finder/img/111111.png)

### Hardware

**Step 1. Prepare the below stuffs:**

- *Play with Arduino*

| Seeeduino V4.2 | Base Shield | Grove - Follower V3.0 |
| --- | --- | --- |
| ![](https://files.seeedstudio.com/wiki/Grove_Light_Sensor/images/gs_1.jpg) | ![](https://files.seeedstudio.com/wiki/Grove_Light_Sensor/images/gs_4.jpg) | ![](https://files.seeedstudio.com/wiki/Grove_Line_Finder/img/line_finder_s.jpg) |
| [Get One Now](https://www.seeedstudio.com/Seeeduino-V4.2-p-2517.html) | [Get One Now](https://www.seeedstudio.com/Base-Shield-V2-p-1378.html) | [Get One Now](https://www.seeedstudio.com/Grove-Line-Finder-v1.1-p-2712.html) |

- *Connect Grove with Arduino*

 ![](https://files.seeedstudio.com/wiki/Grove_Line_Follower/8.png)

- *Play with XIAO ESP32 Series*

| Seeed Studio Grove Base for XIAO | XIAO ESP32-S3 | Grove - Follower V3.0 |
| --- | --- | --- |
| ![](https://files.seeedstudio.com/wiki/Grove-Shield-for-Seeeduino-XIAO/img/xiao_-Thumbnail-27.png) | ![](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/img/xiaoesp32s3.jpg) | ![](https://files.seeedstudio.com/wiki/Grove_Line_Finder/img/line_finder_s.jpg) |
| [Get One Now](https://www.seeedstudio.com/Grove-Shield-for-Seeeduino-XIAO-p-4621.html) | [Get One Now](https://www.seeedstudio.com/XIAO-ESP32S3-p-5627.html) | [Get One Now](https://www.seeedstudio.com/Grove-Line-Finder-v1.1-p-2712.html) |

- *Connect Grove with XIAO ESP32S3*

 ![](https://files.seeedstudio.com/wiki/Grove_Line_Follower/7.png)

Two different combinations, but using the same code.

### Software

- Step 1. Copy the code into Arduino IDE and upload.

```c
#define LEFT 3
#define RIGHT 2

void setup() {
  Serial.begin(9600);
  pinMode(LEFT, INPUT);
  pinMode(RIGHT, INPUT);
}
void loop() {
  int towar_left=digitalRead(LEFT);
  int towar_right=digitalRead(RIGHT);
  Serial.print("line follower : left ");
  Serial.print(towar_left);
  Serial.print("  right ");
  Serial.println(towar_right);
}
```

- Step 2. Open the serial port to view the printed content.

When we place the sensor in the black area, the serial port will print the following content.

 ![](https://files.seeedstudio.com/wiki/Grove_Line_Follower/2.png)

### Demo usage

When we approach the white area, the red light on the sensor board will light up, and when we approach the black area, the red light on the sensor board will turn off.

 ![](https://files.seeedstudio.com/wiki/Grove_Line_Follower/5.gif)

## Resources

- **[SCH]** [Grove IR Line Follower Sensor Reference Information](https://files.seeedstudio.com/wiki/Grove_Line_Follower/SCH.pdf)
- **[Datasheet]** [ITR9909_Datasheet.PDF](https://files.seeedstudio.com/wiki/Grove_Line_Follower/datasheet.pdf)

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
