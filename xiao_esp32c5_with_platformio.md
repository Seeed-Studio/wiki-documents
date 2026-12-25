# Platform IO with Seeed Studio XIAO ESP32-C5

URL: https://wiki.seeedstudio.com/xiao_esp32c5_with_platformio/

![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/pio_started.png)

## [PlatformIO](https://platformio.org/) Introduce

PlatformIO stands as a powerful and highly extensible development ecosystem designed for embedded systems. It seamlessly integrates support for a vast array of development boards and microcontrollers, offering unparalleled flexibility. What sets PlatformIO apart is its remarkable scalability: even if your specific board isn't natively supported, its architecture allows for straightforward custom board definitions.

Crucially, PlatformIO bridges the gap for developers familiar with Arduino, enabling the compilation and deployment of Arduino-style code by simply including the relevant libraries.

 [**Learn More 🖱️**](https://platformio.org/)

## Use PlatformIO For XIAO ESP32-C5

Next, we will conduct development for the XIAO ESP32-C5 based on PlatformIO, helping you explore the PlatformIO development workflow.

### Hardware Preparation

You need to prepare a **XIAO ESP32-C5** in advance.

| Seeed Studio XIAO ESP32-C5 |
| --- |
| ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/Seeed-Studio-XIAO-ESP32C5_Start.jpg) |
| [**Get One Now 🖱️**](https://www.seeedstudio.com/Seeed-Studio-XIAO-ESP32C5-p-6609.html) |

### Download VS Code

Download according to the system you are using [VS Code](https://code.visualstudio.com/download)

 ![](https://files.seeedstudio.com/wiki/EEZStudio/pio_VSCode_1.png)

### Install the PlatformIO

Open VSCode, click on Extensions, then search for PlatformIO and select to install. After the installation is complete, restart VSCode.

 ![](https://files.seeedstudio.com/wiki/EEZStudio/pio_VScode_2.png)

### Install the platform-seeedboards platform package

The Seeed Studio XIAO series boards use a custom PlatformIO platform, so you need to install the corresponding platform package manually.

- Run the following command for a fresh installation:

```bash
pio pkg install -g -p "https://github.com/Seeed-Studio/platform-seeedboards.git"
```

 ![](https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_new_1.png)

- If you have previously used Seeed Studio XIAO series boards in PlatformIO, run the command below to update:

```bash
# for Windows
pio pkg update -g -p "https://github.com/Seeed-Studio/platform-seeedboards.git"

# for macOS/Linux
pio pkg uninstall -g -p "SeeedStudio" && pio pkg install -g -p "SeeedStudio=https://github.com/Seeed-Studio/platform-seeedboards.git" --force
```

> **TIP**:
> If you want to use an existing PlatformIO project, replace the content of **platformio.ini** as follows:
>
> ```ini
> [env:seeed-xiao-esp32-c5]
> platform = https://github.com/Seeed-Studio/platform-seeedboards.git
> framework = arduino
> board = seeed-xiao-esp32-c5
> monitor_speed = 115200
> ```

### New Project

- Open the PIO Home interface and select `New Project`

 ![](https://files.seeedstudio.com/wiki/EEZStudio/pio_new_project_1.png)

- Name: Name your project name
- Board: Select **Seeed Studio XIAO ESP32-C5**
- Framework: Select Ardunio
- Location: The path of the engineering files can be set as a custom path or the default path can be selected.
- Click **Finish** and wait for the creation to be completed. Then, open the project file in the workspace.

 ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/pio_1.png)

### LED Blink Example

In this LED Blink example, we will guide you through compiling and uploading files using PlatformIO.

**Step 1.** Copy the sample code

```cpp
#include <Arduino.h>

void setup()
{
  // put your setup code here, to run once:
  pinMode(LED_BUILTIN, OUTPUT);
  Serial.begin(115200);
}

void loop()
{
  // put your main code here, to run repeatedly:
  digitalWrite(LED_BUILTIN, LOW);
  Serial.print("LED ON \n");
  delay(1000);
  digitalWrite(LED_BUILTIN, HIGH);
  Serial.print("LED OFF \n");
  delay(1000);
}
```

**Step 2.** Build the project

Click the ***√*** icon in the status bar at the bottom of VS Code to Build.

 ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/pio_2.png)

If the build is successful, it will be displayed as shown in the figure.

 ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/pio_3.png)

**Step 3.** Upload

Click the **→** icon in the status bar at the bottom of VS Code to upload.

 ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/pio_3_1.png)

**Step 4.** Check the Program Effect

Open the Serial Monitor as shown in the figure below. It will print the LED on/off status at 1-second intervals.

 ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/pio_4.png)

The LED will blink at the same 1-second interval.

 ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/upload_2.gif)

### 5 GHz Wi-Fi Connection Example

XIAO ESP-C5 supports 2.4 GHz & 5 GHz dual-band Wi-Fi 6. This example will demonstrate the effect of connecting to a 5 GHz Wi-Fi network.

Copy the following code into your PlatformIO project.

<details>
<summary>WiFi Connect Reference Code</summary>

```cpp
#include <Arduino.h>
#include <WiFi.h>

// ----------------------------------------------------------------
// Modify your WiFi SSID and Password here
// ----------------------------------------------------------------
const char* ssid     = "YOUR_WIFI_SSID";      // e.g., "MyHomeWiFi"
const char* password = "YOUR_WIFI_PASSWORD";  // e.g., "12345678"

void setup() {
  // Initialize serial communication at 115200 baud
  Serial.begin(115200);
  delay(5000); // Wait for serial to stabilize

  Serial.println("\nStarting ESP32 WiFi Connection Demo...");

  // 1. Set WiFi mode to Station (connect to a router as a client)
  WiFi.mode(WIFI_STA);

  // 2. Start connection
  Serial.printf("Connecting to SSID: %s ", ssid);
  WiFi.begin(ssid, password);

  // 3. Wait for connection to be established
  // This loop waits until the status becomes WL_CONNECTED
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }

  // ----------------------------------------------------------------
  // Connection successful, print detailed information
  // ----------------------------------------------------------------
  Serial.println("\n\n---------------------------------------");
  Serial.println("WiFi Connected Successfully!");
  Serial.println("---------------------------------------");

  // Print IP Address
  Serial.print("IPv4 Address:   ");
  Serial.println(WiFi.localIP());

  // Print Signal Strength (RSSI)
  // Unit is dBm, usually between -30 (Excellent) and -90 (Unusable)
  long rssi = WiFi.RSSI();
  Serial.print("Signal (RSSI):  ");
  Serial.print(rssi);
  Serial.println(" dBm");

  // Simple signal quality check based on RSSI value
  Serial.print("Signal Quality: ");
  if(rssi > -50) Serial.println("Excellent");
  else if(rssi > -60) Serial.println("Good");
  else if(rssi > -70) Serial.println("Fair");
  else if(rssi > -80) Serial.println("Weak");
  else Serial.println("Unstable/Very Poor");

  // Print MAC Address (Hardware ID)
  Serial.print("MAC Address:    ");
  Serial.println(WiFi.macAddress());

  // Print Gateway IP
  Serial.print("Gateway IP:     ");
  Serial.println(WiFi.gatewayIP());

  Serial.println("---------------------------------------");
}

void loop() {
  // In the main loop, we can periodically check the connection status
  // If the connection is lost, attempt to reconnect

  if (WiFi.status() != WL_CONNECTED) {
    Serial.println("WiFi Connection Lost! Reconnecting...");
    WiFi.disconnect();
    WiFi.reconnect();
    delay(5000); // Wait a bit before checking again to avoid spamming
  }

  // Your other application logic goes here
  // ...

  delay(10000); // Loop every 10 seconds
}
```

</details>

Build and Upload the code

Once the XIAO ESP32-C5 is connected to WiFi, the Serial Monitor will print information such as the signal strength of the connected WiFi network.
 It can also be clearly seen that the XIAO ESP32-C5 has a strong capability of connecting to 5 GHz Wi-Fi networks.

 ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/pio_5_1.png)

 ![](https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/pio_6.png)

Following the two examples above, you should have mastered the basic development operations of PlatformIO. We look forward to seeing you create more interesting projects with the XIAO ESP32-C5!

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
