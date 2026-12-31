# XIAO RP2040 with PlatformIO

URL: https://wiki.seeedstudio.com/xiao_rp2040_with_platform_io/

![](https://files.seeedstudio.com/wiki/XIAO-RP2040/img/rp2040_with_platformio.jpg)

## PlatformIO Introduce

PlatformIO is a development platform that integrates many types of development boards and has good scalability. If the platform does not have the type you need, you can manually add the type of development board yourself. The code you write on Arduino can use it, just add the corresponding library.

In this wiki, we wiil introduce how to install and run the sample code in PlatformIO.

## Use PlatformIO For XIAO RP2040

### Setup 1 . SteDownload VS Code

Download according to the system you are using [VS Code](https://code.visualstudio.com/download)

 ![](https://files.seeedstudio.com/wiki/EEZStudio/pio_VSCode_1.png)

### Setup 2 . Install the PlatformIO extension

Open VSCode, click on Extensions, then search for PlatformIO and select to install. After the installation is complete, restart VSCode.

 ![](https://files.seeedstudio.com/wiki/EEZStudio/pio_VScode_2.png)

### Setup 3 . Install the platform-seeedboards platform package

The Seeed Studio XIAO series boards use a custom PlatformIO platform, so you need to install the corresponding platform package manually.

- Run the following command for a fresh installation:

```bash
pio pkg install -g -p "https://github.com/Seeed-Studio/platform-seeedboards.git"
```

 ![](https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_new_1.png)

- If you have previously used Seeed Studio XIAO series boards in PlatformIO, run the command below to update:

```bash
pio pkg uninstall -g -p "SeeedStudio"
pio pkg install -g -p "SeeedStudio=https://github.com/Seeed-Studio/platform-seeedboards.git" --force
```

> **TIP**:
> Alternatively, you can perform replacements based on existing projects.
>
> ```ini
> [env:seeed_xiao_rp2040]
> platform = https://github.com/Seeed-Studio/platform-seeedboards.git
> board = seeed-xiao-rp2040
> framework = arduino
> ```

### Setup 4 . Create any project in PlatformIO

Open the PlatformIO extension and select Create New Project.

 ![](https://files.seeedstudio.com/wiki/XIAO-RP2040/img/pio_1.png)

### Setup 4 . Compile and Burn

Copy the following program into `main.c` and upload it to the board.

```cpp
#include <Arduino.h>

void setup() {
    pinMode(PIN_LED, OUTPUT);
}

void loop() {
    digitalWrite(PIN_LED, HIGH);
    delay(1000);
    digitalWrite(PIN_LED, LOW);
    delay(1000);
}
```

 ![](https://files.seeedstudio.com/wiki/XIAO-RP2040/img/pio_2.png)

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
