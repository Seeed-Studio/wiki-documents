# Seeed Studio XIAO nRF54L15 Sense Zigbee

URL: https://wiki.seeedstudio.com/xiao_nrf54l15_zigbee/

This tutorial guides you through implementing [Zigbee](https://en.wikipedia.org/wiki/Zigbee) applications on the Seeed Studio **XIAO nRF54L15** development board, this board combines **Wi-Fi**, **Bluetooth Low Energy (BLE)**, and **Zigbee** connectivity, making it perfect for **IoT applications**. The examples in this guide use the NCS to bring Zigbee functionality to life.

> **NOTE: Prerequisite: nRFConnect SDK Usage**:
> If you haven't prepared your NCS, refer to the **[Getting Started Guide](https://wiki.seeedstudio.com/xiao_nrf54l15_sense_getting_started/#nrfconnect-sdk-usage)**.
>
> If you are concerned that the nRF Connect SDK has not been downloaded completely or has issues, you can verify the integrity and correctness of the downloaded nRF Connect SDK in the following way. Select **Manage west workspace**, then select **West Update**, as shown below.
>
> ![](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Zigbee/26.png)
> ![](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Zigbee/27.png)

## Table of Contents

- Zigbee Overview

    - Zigbee Data Model
    - Zigbee Network Architecture

          - Network Topologies
- Started with NCS Zigbee

## Zigbee Overview

Zigbee is a **low-power**, **low-bandwidth** wireless communication protocol based on the IEEE 802.15.4 standard. It is tailored for IoT scenarios such as **home automation**, **smart cities**, and **industrial control**, offering robust mesh networking capabilities for reliable communication in dynamic environments.

- We will provide a brief explanation of Zigbee-related content. If you want to directly refer to the application examples, you can also skip ahead.

    - Started with NCS Zigbee

### Zigbee Data Model

Zigbee communication relies on the **Zigbee Cluster Library (ZCL)**, which defines how devices organize their functionality and interact. Key components include:

1. **Device Types** Zigbee devices (e.g., switches, sensors, lights) are pre-defined with specific behaviors, grouped into functional **Clusters**.
2. **Clusters** Clusters are logical groupings of:

    - **Attributes**: Represent device states, like brightness or temperature.
    - **Commands**: Trigger actions, such as turning a light on or setting brightness to 50%.

  Examples:

    - **On/Off Cluster**: Controls binary states like power.
    - **Level Control Cluster**: Adjusts intensity or brightness.
    - **Temperature Measurement Cluster**: Sends temperature readings.
    - **Scenes Cluster**: Saves and recalls preset configurations.
3. **Attributes & Commands** Attributes store device data (e.g., state, configuration), while commands initiate actions.

 ![](https://files.seeedstudio.com/wiki/xiaoc6_zigbee/datamodel.png)

### Zigbee Network Architecture

A Zigbee network consists of three primary node types:

1. **Zigbee Coordinator (ZC)**

    - Serves as the central hub of the network.
    - Handles network creation, device authentication, and address allocation.
    - Responsible for initializing and managing the network.
    - Each Zigbee network can have only **one Coordinator**.
2. **Zigbee Router (ZR)**

    - Extends the network range by relaying messages between devices.
    - Supports additional devices joining the network.
    - Typically mains-powered to ensure constant operation and reliable message relaying.
    - Battery-powered Routers are possible but less common due to higher energy demands.

> **TIP**: Of course, routers are not necessary. When the distance is short, routers can be omitted. For example, our next demo does not use a router.

1. **Zigbee End Device (ZED)**

    - Lightweight and power-efficient devices that communicate with a parent node (either a Coordinator or Router).
    - Do not route messages to other devices.
    - Optimized for battery operation and typically enter sleep modes to conserve energy.

> **NOTE**:
> - **Addressing and Routing**:
>
>     - Zigbee uses a 16-bit addressing scheme. Devices communicate through a mix of direct and indirect addressing.
>     - Routing decisions are made by Routers using algorithms like AODV (Ad hoc On-demand Distance Vector).
> - **Power Management**:
>
>     - Zigbee End Devices are optimized for low power consumption. They often operate in sleep mode and only wake when needed.
>     - Routers and the Coordinator are generally mains-powered for consistent availability.

#### Network Topologies

Zigbee supports three primary network topologies, depending on the application requirements and environment:

#### 1. Mesh Topology

- A single Coordinator and multiple Routers form a self-healing, robust network.
- Devices can dynamically reroute messages if a communication path is disrupted, ensuring high reliability.
- Ideal for large-scale networks requiring wide coverage and redundancy.

   ![](https://mermaid.ink/svg/pako:eNptkcEOgjAQRH9lsydI5CDcuIo_oJ5MLxu6AlG6pLYmxvjvVlFSgj3NtG9nmvaBtWjGEgGgsTS0cKiUgXFtRKzuDDmxSRKZNIUsy2An3rFdJ8koYJ2m_0YjNp_YPGK_OR9ua3TFt67mEBs0jGYWHeOjLqbYYsHlMff3bKrMZ5XLGxZzvJjhoRlX2LPtqdPhPR_vYYWu5Z4VlkFqsmeFyjwDR97J_m5qLJ31vEIrvml_xg-aHFcdhQ_psTzR5Rp2BzJHkZ9_vgDkroUg)
- **Key Features**:

    - Dynamic rerouting ensures high reliability.
    - Supports large networks with scalable coverage.
    - Self-healing mechanisms increase fault tolerance.

#### 2. Tree Topology

- The Coordinator acts as the root of a hierarchical structure, with Routers forming branches.
- Each branch can have multiple End Devices or additional Routers, creating a tree-like structure.
- Communication depends on hierarchical paths, which introduces potential single points of failure.

   ![](https://mermaid.ink/svg/pako:eNqF0MEKwjAMBuBXCTmt4A5OT7s6X0A9SS9hjW7omlFbQcR3tzqVFQV7yl--_IdcsRbDWCIA7B31DWwqbWF4CxFnWkteXJaNglKQ5zmsJHh20ywbBpgq9Wt1ZIuPLUb21fN0S2sqPrc1x9o4wxCS6p-8SPh3e5HyWcJn__g84XOlcIIdu45aE093fSxr9A13rLGMoyF30KjtLToKXtYXW2PpXeAJOgn7BssdHU8xhd6Q56qlePzu89uT3Yq88-0OO1R_gA)
- **Key Features**:

    - Works well for structured environments.
    - Easier to set up and manage than a mesh network.
    - Vulnerable to branch failure, which can disconnect entire sub-networks.

#### 3. Star Topology

- All devices communicate directly with the Coordinator.
- Simple to deploy, but the Coordinator is a single point of failure.
- Best suited for small networks where devices are located close to the Coordinator.

   ![](https://mermaid.ink/svg/pako:eNqNkMEKwjAMhl8l5LTCdth269X5BHqSXsIat6JtR20FGXt3K0Nx4MGc_i_kCyEz9l4zSgSAIdA0wrFTDtbaeR-0cRR9KIovEAKqqoK90x3fTc91UeQMK0AtxK8NW6XZKM0_SrtRWiGwRMvBktH5_vm1QGEc2bJCmaOmcFGo3JLnKEV_eLgeZQyJSww-DSPKM11vmdKkKXJnKH_AfroTuZP3b16etDldgQ)
- **Key Features**:

    - Easy to set up and manage.
    - Limited scalability due to range and device capacity constraints.
    - Reliance on the Coordinator for all communication reduces fault tolerance.

> **TIP**: Our next demo is also this type of topology

## Started with NCS Zigbee

### Hardware Preparation

You need to prepare 3 XIAO nRF54L15 boards.

| Seeed Studio XIAO nRF54L15 Sense |
| --- |
| ![](https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/3/-/3-114993697-xiao-nrf54l15-sense_pre-soldered_.jpg) |
| [**Get One Now 🖱️**](https://www.seeedstudio.com/Seeed-Studio-XIAO-nRF54L15-Sense-Pre-Soldered-p-6500.html) |

**connect the devices in the way shown in the figure**

 ![](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Zigbee/12.png)

### Software Preparation

**Step 1.** Install the Zigbee R23 plugin

- Click **NCS** plugin icon -> **Create a new application** and select the mode as **Browse nRF Connect SDK Add-on Index**.

 ![](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Zigbee/1.png)

- Search for **R23**, go to **Zigbee R23 nRF Connect** -> **V1.2.1**

 ![](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Zigbee/2.png)

 ![](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Zigbee/3.png)

- Select the latest version -> Select the workspace directory and create it

 ![](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Zigbee/4.5.png)

> **NOTE**: Wait for the Zigbee plugin to be installed completely, and the NCS version will be switched to v2.9.2 automatically. Since the plugin is quite large (over 4 GB), the download process will take a long time. Please keep the network connection stable and do not interrupt the process halfway.

- A pop-up prompt will appear upon completion of the creation.

 ![](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Zigbee/6.png)

**Step 2.** Code Preparation

 ![](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Zigbee/8.png)

- Refer to the official Seeed Studio repository to obtain examples.

 [**Download the Libraries**](https://github.com/StarSphere-1024/XIAO_nRF54L15_Zigbee_Examples)

- Alternatively, if you have a Git environment set up, you can directly pull the code into the file directory you specified just now.

```Linux
git clone https://github.com/StarSphere-1024/XIAO_nRF54L15_Zigbee_Examples
```

 ![](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Zigbee/7.png)

After obtaining the sample code, let's have a brief understanding of it:

1.The boards directory contains board-level configuration files, which are used to adapt to hardware differences between different development boards (such as pins and peripherals):

- The .overlay files inside are "Device Tree Overlay files", which are used to modify the default hardware configurations of the chip/development board;
- For example, xiao_nrf54l15_nrf54l15_cpuapp.overlay is a configuration specifically written for XIAO nRF54L15 (e.g., mapping the D3 pin to the LED control pin in the code);

 ![](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Zigbee/10.5.png)

- Other files (e.g., nrf54l15dk_xxx.overlay) are intended for Nordic's official development kits (DKs), so you don't need to concern yourself with them—only focus on the files prefixed with xiao_xxx.

1. The include directory is where header files are stored:

- zb_dimmable_light.h is the functional header file for Zigbee dimmable lights, which defines the Zigbee protocol-related functions and parameters for the light node (e.g., brightness control, status reporting).

1. The src directory is where core code is stored:

- main.c is the entry file of the entire project, containing the program startup logic, Zigbee network initialization, and LED control logic (e.g., controlling the level of the D3 pin after receiving a switch command).

1. Files in the root directory These are project build and configuration files (standard files of the NCS/Zephyr framework):

- CMakeLists.txt: A CMake build script that defines which files the project needs to compile and which libraries it depends on;
- Kconfig.sysbuild: Configures the project's compilation options (e.g., whether to enable Zigbee functionality, debug logs);
- prj.conf: The core configuration file of the project, which sets chip parameters and Zephyr system parameters (e.g., enabling GPIO functionality, Zigbee protocol stack);
- sample.yaml: An NCS sample configuration file that describes basic information about the project (e.g., supported development boards, function descriptions).

### Compile and Flash the Code

This guide shows you how to add an existing application (taking light_switch as an example) to your VS Code environment, and compile and flash it to your target hardware (taking xiao_nrf54l15 as an example).

**Step 1.** Add the application to the workspace

- Locate the APPLICATIONS panel: In the sidebar, find the panel named "APPLICATIONS".
- Add an existing application: Click the "+" (Add an existing application) icon in the upper right corner of the panel, as indicated by the red box in the figure below.
- Select the application folder: In the pop-up file browser window, navigate to the folder where your project is located (e.g., D:...\workspace). From the list, select the application folder you want to flash—light_switch in this example—and then click the "Open" button.

 ![](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Zigbee/14.6.png)

**Step 2.** Create and Configure Compilation Options

- Add a build configuration: In the "APPLICATIONS" panel, you will see the newly added light_switch project. Click on "+ Add build configuration" below it.
- Configure compilation parameters: In the opened "Add Build Configuration" page, make the following settings: SDK and Toolchain: Your installed nRF Connect SDK and toolchain will usually be selected automatically—please verify that the version is correct. (If the plugin you downloaded earlier is intact, V2.9 will be selected here automatically.)
- Board target: This is the most critical step. You need to select the hardware on which the code will run. Click "Browse" or search directly in the input box. As shown in the figure, the target board you need to select is xiao_nrf54l15/nrf54l15/cpuapp. You can check "Custom" to quickly filter or find boards that are not officially supported.
- Other configurations: Unless there are special requirements, leave other settings such as Kconfig fragments and Devicetree overlays as default for now.

 ![](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Zigbee/15.png)

> **NOTE**: It is recommended to first check **"Custom"** to quickly filter or find boards that are not officially supported, and then locate the target board you need to select: **xiao_nrf54l15/nrf54l15/cpuapp**. If you search directly, the troubleshooting process may take too long, and the target board might not be found.

> **NOTE**:
> - Update the board-level files. If your files have not been updated for a long time, it is also recommended that you update them before use.
>
> ![](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Zigbee/11.png)

For the detailed tutorial, you can refer to the link below. **[Getting Started Guide](https://wiki.seeedstudio.com/xiao_nrf54l15_sense_getting_started/#nrfconnect-sdk-usage)**.

**Step 3.** Compilation and Flashing

- Connect the hardware: Ensure that your target hardware (e.g., XIAO nRF54L15 development board) is properly connected to your computer via a data cable.
- Open the terminal: In the WELCOME panel of the **NRF CONNECT extension**, locate and click on the "Open terminal" option (marked by the red box in the figure).

 ![](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Zigbee/21.png)

- Navigate to the project directory: In the terminal, use the cd command to enter your project folder.

```Linux
cd D:\code\nrf54115_zigbee\workspace\light_switch\.lbuild
west flash
```

- Please replace this path with your own actual project path.
- Monitor the flashing process: The terminal will output detailed logs, including the compilation progress, connection to the debugger (e.g., CMSIS-DAP), flash erasure, and data writing processes.

 ![](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Zigbee/17.png)

- Similarly, flash the remaining two code projects following the same steps.
- If you are concerned about whether the code has been flashed successfully, there are the method to verify it:

    - Connect to the development board via a serial port and observe the serial port output (this method not only verifies the flashing result but also allows you to view the program running logs intuitively, making the verification logic clearer).

### Connect to Zigbee

**Step 1.** Connect to Zigbee

1. Power on and start the XIAO development board with the **Coordinator program** loaded.
2. Observe the logs in the serial port assistant, and wait for the coordinator to complete Zigbee stack initialization and network parameter configuration until serial port information is output.
3. Keep the coordinator powered on to maintain the network continuously, which provides a foundation for subsequent devices to join the network.

**Step 2.** Network Joining Configuration for Light Bulb End

1. After the powered-on coordinator network is ready, power on and start the XIAO development board with the Light Bulb program loaded.
2. The light bulb end automatically starts network scanning to find available Zigbee coordinator networks.
3. Check the serial port logs to confirm that the light bulb end has successfully joined the coordinator network. Reference for core logs:

 ![](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Zigbee/22.png)

**Step 3.** Network Joining and Device Discovery for Light Switch End

1. After confirming the light bulb end has successfully joined the network, power on and start the XIAO development board with the Light Switch program loaded (trigger a factory reset via the onboard button as needed to ensure network rescanning). 2.The light switch end automatically scans and joins the same coordinator network. Reference for core logs:

 ![](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Zigbee/23.png)

1. Check the serial port logs of the light bulb end to confirm the command is received and executed, and the LED completes the on/off action. Reference for core logs:

 ![](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Zigbee/243.png)

 ![](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Zigbee/25.png)

### Zigbee Network Reset Procedure

**Step 1.** Network Reset for Coordinator

Press the onboard button of the network coordinator to complete the Zigbee network reset.

**Step 2.** Reset and Rejoin of Light Control Devices (Light Switch/Light Bulb)

1. Press and hold the onboard button of the light control device (light switch/light bulb);
2. Press the reset button of the device;
3. Release the onboard button. The device will complete the reset and automatically join the new Zigbee network.

> **NOTE**:
> > **Important:** On the earlier hardware revision, the onboard USB-to-serial UART may need to be disabled for BAT-only cold start because its signals can back-power the unpowered SAMD11. V1.2 adds hardware signal isolation and does not require this UART workaround solely for that historical issue. This affects the onboard USB-to-serial/debug UART only, not the side `D6/TX` and `D7/RX` user UART pins. See the [Battery Powered Board section in Getting Started](https://wiki.seeedstudio.com/xiao_nrf54l15_sense_getting_started/#battery-voltage-detection) for the version-specific configuration.

## Result

If everything goes well, you will see the following results.

 ![](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Zigbee/result.gif)

### FQA

1.Do NOT use an overly long directory as the installation root directory. Otherwise, when compiling examples on Windows, you will frequently encounter compilation errors caused by excessively long directory names.

 ![](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Zigbee/4.png)

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
