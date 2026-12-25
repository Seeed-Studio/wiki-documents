# How to reflash the bootloader with factory firmware

URL: https://wiki.seeedstudio.com/reflash_the_bootloader/

You can simply connect the board to a PC via **USB Type-C** and reflash the bootloader with factory firmware by using **ESP RF Test Tool**.

- **Step 1.** Hold on the **BOOT BUTTON** and connect XIAO ESP32C3 to the PC to enter **bootloader mode**
- **Step 2.** After it is connected, release the BOOT BUTTON
- **Step 3.** Visit [this page](https://www.espressif.com/en/support/download/other-tools) and download **ESP RF Test Tool and Test Guide**

 ![](https://files.seeedstudio.com/wiki/XIAO_WiFi/esp-flash-tool-download.png)

- **Step 4.** Extract the **.zip**, navigate to `ESP_RF_Test_EN\ESP_RF_Test_EN\EspRFTestTool_v2.8_Manual` and open **EspRFTestTool_v2.8_Manual.exe**

 ![](https://files.seeedstudio.com/wiki/XIAO_WiFi/esp-flash-tool-open.png)

- **Step 5.** Select **ESP32C3** as the ChipType, your COM port, **115200** as the BaudRate and click **open**

 ![](https://files.seeedstudio.com/wiki/XIAO_WiFi/esp-flash-2.png)

You will see the following output

 ![](https://files.seeedstudio.com/wiki/XIAO_WiFi/esp-flash-5.png)

- **Step 6.** Select **Flash** and click **Select Bin**

 ![](https://files.seeedstudio.com/wiki/XIAO_WiFi/esp-flash-6.jpg)

- **Step 7.** Download the [factory firmware of XIAO ESP32C3](https://files.seeedstudio.com/wiki/XIAO_WiFi/Resources/ESP32-C3_RFTest_108_2b9b157_20211014.bin) and select it.
- **Step 8.** Finally click **Load Bin**

 ![](https://files.seeedstudio.com/wiki/XIAO_WiFi/esp-flash-8.png)

You will see the following output when flashing is successful

 ![](https://files.seeedstudio.com/wiki/XIAO_WiFi/esp-flash-9.png)
