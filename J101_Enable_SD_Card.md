# J101 Enable SD Card

URL: https://wiki.seeedstudio.com/J101_Enable_SD_Card/

The method is flashing NVIDIA JetPack OS to the SD card on J101 Carrier Board which is operated on the reComputer J1010. So [Flash JetPack OS into reComputer J1010](https://wiki.seeedstudio.com/reComputer_J1010_J101_Flash_Jetpack/) first is required.

## Driver Configuration

At the beginning, we need to power on the reComputer and go to the desktop like below:

 ![Driver configuration screenshot S enabling SD card support](https://files.seeedstudio.com/wiki/Boot_NVIDIA_System_from_SD_card_for_Jetson101/S.png)

### Step 1 . Clone the repo

Right click and open the Terminal, and then execute the command below to download the relevant code:

```sh
git clone https://github.com/Seeed-Studio/seeed-linux-dtoverlays.git
```

### Step 2. Compile jetson-sdmmc-overlay

Access to the workspace location:

```bash
cd seeed-linux-dtoverlays
```

For J101 Carrier board , We need to change the "compatible" value in this file "overlays\jetsonnano\jetson-sdmmc-overlay.dts".

```bash
sed -i '17s#JETSON_COMPATIBLE#\"nvidia,p3449-0000-b00+p3448-0002-b00\"\, \"nvidia\,jetson-nano\"\, \"nvidia\,tegra210\"#' overlays/jetsonnano/jetson-sdmmc-overlay.dts
```

And then we compile the file we changed to make sure they are correctly modified.

```bash
make overlays/jetsonnano/jetson-sdmmc-overlay.dtbo
```

### Step 3. Make sure the sd card can be recognized

Insert the SD card to the **J101 Carrier board**.

```bash
sudo cp overlays/jetsonnano/jetson-sdmmc-overlay.dtbo /boot/
cd /boot/
sudo /opt/nvidia/jetson-io/config-by-hardware.py -l
```

After executing these command above, we should get the output **similar** (**It may not be exactly the same. Depends on the peripheral and the drivers already installed**) to the following and we know the SD card have been regognized:

```txt
    Header 1 [default]: Jetson 40pin Header
    Available hardware modules:
    1. Adafruit SPH0645LM4H
    2. Adafruit UDA1334A
    3. FE-PI Audio V1 and Z V2
    4. MCP251x CAN Controller
    5. ReSpeaker 4 Mic Array
    6. ReSpeaker 4 Mic Linear Array
    7. reComputer sdmmc
    Header 2: Jetson Nano CSI Connector

    Available hardware modules:
    1. Camera IMX219 Dual
    2. Camera IMX477 Dual
    3. Camera IMX477-A and IMX219-B
    Header 3: Jetson M.2 Key E Slot
    No hardware configurations found!
```

### Step 4. Name our device and Finish driver installation

```bash
sudo /opt/nvidia/jetson-io/config-by-hardware.py -n "reComputer sdmmc"
```

 ![Device naming dialog completing driver installation fix01](https://files.seeedstudio.com/wiki/Boot_NVIDIA_System_from_SD_card_for_Jetson101/fix01.png)

!!!Note You may need to **reboot** to run jtop after completing the installation for the first time.

## More

### Change SD card I/O speed

We provide SD card function on [reComputer J101 carrier board](https://wiki.seeedstudio.com/install_NVIDIA_software_to_Jetson-101), which supports CLK Frequency 48MHz. The CLK here is designed to achieve certificates (such as CE/FCC). If you want to increase CLK by yourself, you can use the instruction below.

 [![GitHub page for SD card I/O speed configuration](https://files.seeedstudio.com/wiki/seeed_logo/github.png)](https://github.com/Seeed-Studio/seeed-linux-dtoverlays/blob/master/overlays/jetsonnano/jetson-sdmmc-overlay.dts)

- **Step 1**. Clone this repository and modify the the code below.

  ```bash
  git clone https://github.com/Seeed-Studio/seeed-linux-dtoverlays
  ```
- **Step 2**. Modify and Compile max-clk-limit value

  ```bash
  cd seeed-linux-dtoverlays
  sed -i '10s#48000000#208000000#' overlays/jetsonnano/jetson-sdmmc-overlay.dts
  make overlays/jetsonnano/jetson-sdmmc-overlay.dtbo
  sudo cp overlays/jetsonnano/jetson-sdmmc-overlay.dtbo /boot/
  sudo /opt/nvidia/jetson-io/config-by-hardware.py -n "reComputer sdmmc"
  ```
- **Step 3**. Reboot

  ```bash
  reboot
  ```

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
