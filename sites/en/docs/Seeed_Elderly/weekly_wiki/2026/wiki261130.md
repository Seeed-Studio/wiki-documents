---
description: Weekly Wiki
title: Weekly Wiki
keywords:
  - weekly wiki
image: https://files.seeedstudio.com/wiki/IndexWiki/logo_image.jpg
last_update:
  date: 11/30/2026
  author: Frank
createdAt: '2022-12-20'
updatedAt: '2026-11-30'
---
<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/IndexWiki/logo.png" /></div>

## Greetings

This is Frank in Seeed Studio and welcome to the Seeed Studio weekly wiki! Each Monday, I will introduce you our latest wiki, including the ones related to our new products, the interesting projects published by Seeed Studio, and the tutorials, introductions, etc... You name it.

✨ For each week, when a collaborator contributes a project or fixes something important, we put the stars at the end of title of "Weekly Wiki" for more people be able to see their efforts👍.

Today is November 30th, and a brand new week has begun! Check out what Seeed Studio did last week!

## Latest Wiki Launched

### [reBot-RS Multi-Backend Visual Grasping](https://wiki.seeedstudio.com/rebot_arm_b601_rs_python_visual_grasping/)

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rs_python_visual_grasping/obb.gif" alt="reBot Arm B601-RS filtered OBB grasping demo" width={800} height="auto" /></p>

<div style={{ textAlign: "justify" }}>

This tutorial demonstrates tabletop object grasping with the reBot Arm B601-RS, an Orbbec Gemini 336 depth camera, and YOLOE segmentation. It covers grasp preview, hand-eye calibration, and filtered OBB grasp execution, with optional AnyGrasp and GraspNet-Baseline backends for point-cloud grasp estimation.

</div>

### [reBot Arm T701 HT ROS 2 SDK](https://wiki.seeedstudio.com/rebot_t701_ht_ros2/)

<p style={{textAlign: 'center'}}><img src="https://raw.githubusercontent.com/Welt-liu/T701_ROS2_SDK/main/assets/docs/rviz_overview.png" alt="T701 HT ROS 2 SDK model and coordinate frames in RViz2" width={800} height="auto" /></p>

<div style={{ textAlign: "justify" }}>

This guide introduces the T701 HT ROS 2 SDK on Ubuntu 22.04 and ROS 2 Humble, starting with RViz2 and kinematic simulation before connecting the physical robot. It explains joint and trajectory control, gripper operation, and how to use ROS 2 topics, services, and actions from custom nodes.

</div>

### [reBot-DM Holoscan5 Gravity Compensation](https://wiki.seeedstudio.com/rebot_b601_dm_holoscan_gravity_compensation/)

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png" alt="reBot Arm B601-DM" width={800} height="auto" /></p>

<div style={{ textAlign: "justify" }}>

This guide uses NVIDIA Holoscan 5 and Pinocchio to demonstrate gravity compensation on the reBot Arm B601-DM. It explains the joint-feedback and torque-control loop, with optional fake-motor testing and Nsight Systems profiling to examine control-loop timing.

</div>

### [Use the Skill to Develop reCamera 2002 Applications](https://wiki.seeedstudio.com/recamera_2002_development_cpp_skill/)

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reCamera/2002_skill_result.png" alt="People counting result in the reCamera live page" width={800} height="auto" /></p>

<div style={{ textAlign: "justify" }}>

Two new guides show how AI coding agents can help develop applications for reCamera. The reCamera 2002 C++ skill covers model preparation, cross-compilation, and deployment through a people-counting example, while the reCamera Pro Python SDK skill guides users through frame capture, RKNN model conversion, and App Center packaging.

**Related guide:** [Use the Skill to Develop reCamera Pro Python Apps](https://wiki.seeedstudio.com/recamera_pro_python_sdk_skill/).

</div>

### [Edge AI Voice Satellite: KWS & MultiNet NLU with reSpeaker XVF3800 44mm](https://wiki.seeedstudio.com/respeaker_44mm_wakeword/)

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/jarvis.jpg" alt="JARVIS voice satellite demo with reSpeaker XVF3800 44mm" width={700} height="auto" /></p>

<div style={{ textAlign: "justify" }}>

This project turns the reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus into a voice satellite, using on-device wake-word and command recognition with ESP-SR and a PC-based Python application for the browser interface and spoken responses. A companion tutorial demonstrates how to add an SSD1306 OLED over software I2C without using the shared XVF3800 I2C bus.

**Related guide:** [I2C OLED Display for reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus](https://wiki.seeedstudio.com/respeaker_44mm_xiao_i2c_display/).

</div>

### [Get Started with Reticulous](https://wiki.seeedstudio.com/reticulum_l2_pro_reticulous/)

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/reticulumdescription.png" alt="Reticulous web interface on Wio Tracker L2 Pro" width={800} height="auto" /></p>

<div style={{ textAlign: "justify" }}>

This guide introduces the Reticulum networking stack through Reticulous on Wio Tracker L2 Pro. It walks through firmware installation, configuration, messaging, and connecting to other Reticulum devices.

</div>

### [Zephyr Development with ZephCore — Wio Tracker L1 Pro](https://wiki.seeedstudio.com/zephcore_getting_started_l1/)

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/zephcore/Zephcorephoto.png" alt="ZephCore project for Zephyr-based MeshCore development" width={800} height="auto" /></p>

<div style={{ textAlign: "justify" }}>

These guides introduce ZephCore, a community port of MeshCore built on Zephyr RTOS, and explain how to flash available firmware, configure mesh roles, and build firmware for supported boards. They provide device-specific entry points for four Seeed Studio mesh devices.

**Related device guides:** [SenseCAP MeshTracker X1](https://wiki.seeedstudio.com/zephcore_getting_started_x1/) · [SenseCAP T1000-E](https://wiki.seeedstudio.com/zephcore_getting_started_t1000e/) · [SenseCAP Solar Node P1 Pro](https://wiki.seeedstudio.com/zephcore_getting_started_p1/).

</div>

### [NFC for Seeed Studio XIAO nRF54L15 Series](https://wiki.seeedstudio.com/xiao_nrf54l15_nfc/)

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/NFC/10.gif" alt="NFC demonstration with XIAO nRF54L15" width={800} height="auto" /></p>

<div style={{ textAlign: "justify" }}>

This tutorial shows how to use the NFC tag peripheral on XIAO nRF54L15 and nRF54L15 Sense with an external antenna and the nRF Connect SDK. It covers a read-only Type 2 text tag and a writable Type 4 NDEF tag that can be read or updated with a compatible NFC reader.

</div>

### [XIAO ESP32C6 with Visual Studio](https://wiki.seeedstudio.com/xiao_esp32c6_with_visual_studio/)

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32C6/img/xiao-esp32-c6-f10-result.png" alt="Visual Studio debugging a Wi-Fi signal threshold on XIAO ESP32C6" width={800} height="auto" /></p>

<div style={{ textAlign: "justify" }}>

This walkthrough uses Visual Studio and the Visual Micro extension to build and upload an Arduino Wi-Fi scanning sketch to XIAO ESP32C6. It demonstrates setting hardware breakpoints and stepping through a signal-strength comparison using the board's built-in USB JTAG interface.

</div>

## Existing Wiki Updated

### [Use ZED X-Series GMSL Cameras with reComputer Robotics](https://wiki.seeedstudio.com/zed_x_gmsl_cameras_on_recomputer_robotics/)

<div style={{ textAlign: "justify" }}>

The guide now includes detailed ZED X-series GMSL2 camera setup for Robotics J501 and J401, alongside the existing J50 Mini workflow. The new sections cover device-specific BSP flashing or supported driver installation, camera connection, and validation; J601 driver resources are still being prepared.

</div>

### [Jetson Accessories Selection Guide](https://wiki.seeedstudio.com/jetson/accessories-selection-guide/)

<div style={{ textAlign: "justify" }}>

The interactive accessories guide has been expanded with new accessory categories and product entries, along with a dedicated details dialog. Users can filter the catalog, compare two accessories side by side, and inspect specifications and available purchase links.

</div>

### [SO-ARM Bimanual Training and Application Guides](https://wiki.seeedstudio.com/lerobot_double_arm_so_arm_training/)

<div style={{ textAlign: "justify" }}>

Several SO-ARM tutorials have been substantially revised, including bimanual calibration and ACT training, dataset editing, servo debugging, and wired or dual-wireless micro-ROS teleoperation. The GR00T N1.5 guide clarifies training and Jetson AGX Thor deployment, while the Isaac Sim 6.1 tutorial expands setup, dataset inspection, replay, and ACT validation guidance.

**Related updated guides:** [SO-ARM Dataset Tool](https://wiki.seeedstudio.com/lerobot_dataset_tool/) · [SO-Arm with XIAO Wireless Teleoperation](https://wiki.seeedstudio.com/soarm101_xiao_microros_wireless_teleoperation/) · [SO-Arm Debugging Tool](https://wiki.seeedstudio.com/lerobot_steering_gear_debugging_tool/) · [SO-ARM with Isaac GR00T N1.5](https://wiki.seeedstudio.com/fine_tune_gr00t_n1.5_for_lerobot_so_arm_and_deploy_on_jetson_thor/) · [SO-ARM101 Isaac Sim DLI Simulation and Data Collection](https://wiki.seeedstudio.com/soarm101_isaac_sim_dli/).

</div>

### [Getting Started with Seeed Studio XIAO nRF54L15(Sense)](https://wiki.seeedstudio.com/xiao_nrf54l15_sense_getting_started/)

<div style={{ textAlign: "justify" }}>

The getting-started guide now distinguishes the V1.2 hardware revision from earlier boards, documenting rear-pad changes, power-supply behavior, and the revised battery-only startup guidance. Related low-power and Zigbee instructions have also been updated to account for the hardware differences.

</div>

### [Getting Started with Seeed Studio XIAO ESP32C6](https://wiki.seeedstudio.com/xiao_esp32c6_getting_started/)

<div style={{ textAlign: "justify" }}>

XIAO Wiki guides now include links to board-specific interactive pinout diagrams. The new Explore the Interactive Pinout buttons provide a convenient way to inspect pin assignments while following getting-started, pin-multiplexing, and programming tutorials.

</div>

## The Efforts of Contributor

<!-- ### [Building a Voice-Interactive Chatbot with Local LLMs, STT, and TTS](https://wiki.seeedstudio.com/local_chatbot_recomputer/)

This project brings the dream of a **fully voice-interactive AI assistant** to life — running entirely **on local hardware**, without reliance on cloud services.  
By combining **Speech-to-Text (STT)**, **Text-to-Speech (TTS)**, and **Local Large Language Models (LLMs)** using **Ollama**, the system enables natural, private, and real-time conversations between humans and machines. The entire setup runs inside Docker containers and can be deployed on **NVIDIA Jetson devices**, **edge computers**, or any Linux-based system with GPU acceleration. -->

- Check on [GitHub](https://github.com/orgs/Seeed-Studio/projects/6) for more information.
- We will be really appreciate if you can [share your ideas](https://github.com/orgs/Seeed-Studio/projects/6?pane=issue&itemId=35179519) with us!

## Past Weekly wiki

<details>
<summary>Click here</summary>

<!-- - [weekly wiki on 2024.1.08th](/Seeed_Elderly/weekly_wiki/2024/wiki240108)
- [weekly wiki on 2024.1.15th](/Seeed_Elderly/weekly_wiki/2024/wiki240115)
- [weekly wiki on 2024.1.22nd](/Seeed_Elderly/weekly_wiki/2024/wiki240122)
- [weekly wiki on 2024.1.29th](/Seeed_Elderly/weekly_wiki/2024/wiki240129)
- [weekly wiki on 2024.2.19th](/Seeed_Elderly/weekly_wiki/2024/wiki240219)
- [weekly wiki on 2024.2.26th](/Seeed_Elderly/weekly_wiki/2024/wiki240226)
- [weekly wiki on 2024.3.04th](/Seeed_Elderly/weekly_wiki/2024/wiki240304)
- [weekly wiki on 2024.3.11th](/Seeed_Elderly/weekly_wiki/2024/wiki240311)
- [weekly wiki on 2024.3.18th](/Seeed_Elderly/weekly_wiki/2024/wiki240318)
- [weekly wiki on 2024.3.25th](/Seeed_Elderly/weekly_wiki/2024/wiki240325)
- [weekly wiki on 2024.4.01st](/Seeed_Elderly/weekly_wiki/2024/wiki240401)
- [weekly wiki on 2024.4.08th](/Seeed_Elderly/weekly_wiki/2024/wiki240408)
- [weekly wiki on 2024.4.15th](/Seeed_Elderly/weekly_wiki/2024/wiki240415)
- [weekly wiki on 2024.4.22nd](/Seeed_Elderly/weekly_wiki/2024/wiki240422)
- [weekly wiki on 2024.4.29th](/Seeed_Elderly/weekly_wiki/2024/wiki240429)
- [weekly wiki on 2024.5.06th](/Seeed_Elderly/weekly_wiki/2024/wiki240506)
- [weekly wiki on 2024.5.13th](/Seeed_Elderly/weekly_wiki/2024/wiki240513)
- [weekly wiki on 2024.5.20th](/Seeed_Elderly/weekly_wiki/2024/wiki240520)
- [weekly wiki on 2024.5.27th](/Seeed_Elderly/weekly_wiki/2024/wiki240527)
- [weekly wiki on 2024.6.03rd](/Seeed_Elderly/weekly_wiki/2024/wiki240603)
- [weekly wiki on 2024.6.10th](/Seeed_Elderly/weekly_wiki/2024/wiki240610)
- [weekly wiki on 2024.6.17th](/Seeed_Elderly/weekly_wiki/2024/wiki240617)
- [weekly wiki on 2024.6.24th](/Seeed_Elderly/weekly_wiki/2024/wiki240624)
- [weekly wiki on 2024.7.01st](/Seeed_Elderly/weekly_wiki/2024/wiki240701)
- [weekly wiki on 2024.7.08th](/Seeed_Elderly/weekly_wiki/2024/wiki240708)
- [weekly wiki on 2024.7.16th](/Seeed_Elderly/weekly_wiki/2024/wiki240716)
- [weekly wiki on 2024.7.22nd](/Seeed_Elderly/weekly_wiki/2024/wiki240722)
- [weekly wiki on 2024.7.29th](/Seeed_Elderly/weekly_wiki/2024/wiki240729)
- [weekly wiki on 2024.8.05th](/Seeed_Elderly/weekly_wiki/2024/wiki240805)
- [weekly wiki on 2024.8.12th](/Seeed_Elderly/weekly_wiki/2024/wiki240812)
- [weekly wiki on 2024.8.19th](/Seeed_Elderly/weekly_wiki/2024/wiki240819)
- [weekly wiki on 2024.8.26th](/Seeed_Elderly/weekly_wiki/2024/wiki240826)
- [weekly wiki on 2024.9.02nd](/Seeed_Elderly/weekly_wiki/2024/wiki240902)
- [weekly wiki on 2024.9.09th](/Seeed_Elderly/weekly_wiki/2024/wiki240909)
- [weekly wiki on 2024.9.16th](/Seeed_Elderly/weekly_wiki/2024/wiki240918)
- [weekly wiki on 2024.9.23rd](/Seeed_Elderly/weekly_wiki/2024/wiki240923)
- [weekly wiki on 2024.9.30th](/Seeed_Elderly/weekly_wiki/2024/wiki240930)
- [weekly wiki on 2024.10.07th](/Seeed_Elderly/weekly_wiki/2024/wiki241007)
- [weekly wiki on 2024.10.14th](/Seeed_Elderly/weekly_wiki/2024/wiki241014)
- [weekly wiki on 2024.10.21th](/Seeed_Elderly/weekly_wiki/2024/wiki241021)
- [weekly wiki on 2024.10.28th](/Seeed_Elderly/weekly_wiki/2024/wiki241028)
- [weekly wiki on 2024.11.04th](/Seeed_Elderly/weekly_wiki/2024/wiki241104)
- [weekly wiki on 2024.11.11th](/Seeed_Elderly/weekly_wiki/2024/wiki241111)
- [weekly wiki on 2024.11.18th](/Seeed_Elderly/weekly_wiki/2024/wiki241118)
- [weekly wiki on 2024.11.25th](/Seeed_Elderly/weekly_wiki/2024/wiki241125)
- [weekly wiki on 2024.12.02nd](/Seeed_Elderly/weekly_wiki/2024/wiki241202)
- [weekly wiki on 2024.12.09th](/Seeed_Elderly/weekly_wiki/2024/wiki241209)
- [weekly wiki on 2024.12.16th](/Seeed_Elderly/weekly_wiki/2024/wiki241216)
- [weekly wiki on 2024.12.23rd](/Seeed_Elderly/weekly_wiki/2024/wiki241223)
- [weekly wiki on 2024.12.30th](/Seeed_Elderly/weekly_wiki/2024/wiki241230) -->
- [weekly wiki on 2025.1.06th](/Seeed_Elderly/weekly_wiki/2025/wiki250106)
- [weekly wiki on 2025.1.13th](/Seeed_Elderly/weekly_wiki/2025/wiki250113)
- [weekly wiki on 2025.1.20th](/Seeed_Elderly/weekly_wiki/2025/wiki250120)
- [weekly wiki on 2025.1.27th](/Seeed_Elderly/weekly_wiki/2025/wiki250127)
- [weekly wiki on 2025.2.10th](/Seeed_Elderly/weekly_wiki/2025/wiki250210)
- [weekly wiki on 2025.2.17th](/Seeed_Elderly/weekly_wiki/2025/wiki250217)
- [weekly wiki on 2025.2.24th](/Seeed_Elderly/weekly_wiki/2025/wiki250224)
- [weekly wiki on 2025.3.03rd](/Seeed_Elderly/weekly_wiki/2025/wiki250303)
- [weekly wiki on 2025.3.10th](/Seeed_Elderly/weekly_wiki/2025/wiki250310)
- [weekly wiki on 2025.3.17th](/Seeed_Elderly/weekly_wiki/2025/wiki250317)
- [weekly wiki on 2025.3.24th](/Seeed_Elderly/weekly_wiki/2025/wiki250324)
- [weekly wiki on 2025.3.31st](/Seeed_Elderly/weekly_wiki/2025/wiki250331)
- [weekly wiki on 2025.4.07th](/Seeed_Elderly/weekly_wiki/2025/wiki250407)
- [weekly wiki on 2025.4.14th](/Seeed_Elderly/weekly_wiki/2025/wiki250414)
- [weekly wiki on 2025.4.21st](/Seeed_Elderly/weekly_wiki/2025/wiki250421)
- [weekly wiki on 2025.4.28th](/Seeed_Elderly/weekly_wiki/2025/wiki250428)
- [weekly wiki on 2025.5.05th](/Seeed_Elderly/weekly_wiki/2025/wiki250505)
- [weekly wiki on 2025.5.12th](/Seeed_Elderly/weekly_wiki/2025/wiki250512)
- [weekly wiki on 2025.5.19th](/Seeed_Elderly/weekly_wiki/2025/wiki250519)
- [weekly wiki on 2025.5.26th](/Seeed_Elderly/weekly_wiki/2025/wiki250526)
- [weekly wiki on 2025.6.02nd](/Seeed_Elderly/weekly_wiki/2025/wiki250602)
- [weekly wiki on 2025.6.09th](/Seeed_Elderly/weekly_wiki/2025/wiki250609)
- [weekly wiki on 2025.6.16th](/Seeed_Elderly/weekly_wiki/2025/wiki250616)
- [weekly wiki on 2025.6.23rd](/Seeed_Elderly/weekly_wiki/2025/wiki250623)
- [weekly wiki on 2025.6.30th](/Seeed_Elderly/weekly_wiki/2025/wiki250630)
- [weekly wiki on 2025.7.07th](/Seeed_Elderly/weekly_wiki/2025/wiki250707)
- [weekly wiki on 2025.7.14th](/Seeed_Elderly/weekly_wiki/2025/wiki250714)
- [weekly wiki on 2025.7.21st](/Seeed_Elderly/weekly_wiki/2025/wiki250721)
- [weekly wiki on 2025.7.28th](/Seeed_Elderly/weekly_wiki/2025/wiki250728)
- [weekly wiki on 2025.8.04th](/Seeed_Elderly/weekly_wiki/2025/wiki250804)
- [weekly wiki on 2025.8.11th](/Seeed_Elderly/weekly_wiki/2025/wiki250811)
- [weekly wiki on 2025.8.18th](/Seeed_Elderly/weekly_wiki/2025/wiki250818)
- [weekly wiki on 2025.8.25th](/Seeed_Elderly/weekly_wiki/2025/wiki250825)
- [weekly wiki on 2025.9.01st](/Seeed_Elderly/weekly_wiki/2025/wiki250901)
- [weekly wiki on 2025.9.08th](/Seeed_Elderly/weekly_wiki/2025/wiki250908)
- [weekly wiki on 2025.9.15th](/Seeed_Elderly/weekly_wiki/2025/wiki250915)
- [weekly wiki on 2025.9.22nd](/Seeed_Elderly/weekly_wiki/2025/wiki250922)
- [weekly wiki on 2025.9.29th](/Seeed_Elderly/weekly_wiki/2025/wiki250929)
- [weekly wiki on 2025.10.13th](/Seeed_Elderly/weekly_wiki/2025/wiki251013)
- [weekly wiki on 2025.10.20th](/Seeed_Elderly/weekly_wiki/2025/wiki251020)
- [weekly wiki on 2025.10.27th](/Seeed_Elderly/weekly_wiki/2025/wiki251027)
- [weekly wiki on 2025.11.03rd](/Seeed_Elderly/weekly_wiki/2025/wiki251103)
- [weekly wiki on 2025.11.10th](/Seeed_Elderly/weekly_wiki/2025/wiki251110)
- [weekly wiki on 2025.11.17th](/Seeed_Elderly/weekly_wiki/2025/wiki251117)
- [weekly wiki on 2025.11.24th](/Seeed_Elderly/weekly_wiki/2025/wiki251124)
- [weekly wiki on 2025.12.01st](/Seeed_Elderly/weekly_wiki/2025/wiki251201)
- [weekly wiki on 2025.12.08th](/Seeed_Elderly/weekly_wiki/2025/wiki251208)
- [weekly wiki on 2025.12.15th](/Seeed_Elderly/weekly_wiki/2025/wiki251215)
- [weekly wiki on 2025.12.22nd](/Seeed_Elderly/weekly_wiki/2025/wiki251222)
- [weekly wiki on 2025.12.29th](/Seeed_Elderly/weekly_wiki/2025/wiki251229)
- [weekly wiki on 2026.1.05th](/Seeed_Elderly/weekly_wiki/2026/wiki260105)
- [weekly wiki on 2026.1.12th](/Seeed_Elderly/weekly_wiki/2026/wiki260112)
- [weekly wiki on 2026.1.19th](/Seeed_Elderly/weekly_wiki/2026/wiki260119)
- [weekly wiki on 2026.1.26th](/Seeed_Elderly/weekly_wiki/2026/wiki260126)
- [weekly wiki on 2026.2.02nd](/Seeed_Elderly/weekly_wiki/2026/wiki260202)
- [weekly wiki on 2026.2.09th](/Seeed_Elderly/weekly_wiki/2026/wiki260209)
- [weekly wiki on 2026.3.02nd](/Seeed_Elderly/weekly_wiki/2026/wiki260302)
- [weekly wiki on 2026.3.09th](/Seeed_Elderly/weekly_wiki/2026/wiki260309)
- [weekly wiki on 2026.3.16th](/Seeed_Elderly/weekly_wiki/2026/wiki260316)
- [weekly wiki on 2026.3.23rd](/Seeed_Elderly/weekly_wiki/2026/wiki260323)
- [weekly wiki on 2026.3.30th](/Seeed_Elderly/weekly_wiki/2026/wiki260330)
- [weekly wiki on 2026.4.06th](/Seeed_Elderly/weekly_wiki/2026/wiki260406)
- [weekly wiki on 2026.4.13th](/Seeed_Elderly/weekly_wiki/2026/wiki260413)
- [weekly wiki on 2026.4.20th](/Seeed_Elderly/weekly_wiki/2026/wiki260420)
- [weekly wiki on 2026.4.27th](/Seeed_Elderly/weekly_wiki/2026/wiki260427)
- [weekly wiki on 2026.5.11th](/Seeed_Elderly/weekly_wiki/2026/wiki260511)
- [weekly wiki on 2026.5.18th](/Seeed_Elderly/weekly_wiki/2026/wiki260518)
- [weekly wiki on 2026.5.25th](/Seeed_Elderly/weekly_wiki/2026/wiki260525)
- [weekly wiki on 2026.6.01st](/Seeed_Elderly/weekly_wiki/2026/wiki260601)
- [weekly wiki on 2026.6.08th](/Seeed_Elderly/weekly_wiki/2026/wiki260608)
- [weekly wiki on 2026.6.15th](/Seeed_Elderly/weekly_wiki/2026/wiki260615)
- [weekly wiki on 2026.6.22nd](/Seeed_Elderly/weekly_wiki/2026/wiki260622)
- [weekly wiki on 2026.6.29th](/Seeed_Elderly/weekly_wiki/2026/wiki260629)
- [weekly wiki on 2026.7.06th](/Seeed_Elderly/weekly_wiki/2026/wiki260706)
- [weekly wiki on 2026.7.13th](/Seeed_Elderly/weekly_wiki/2026/wiki260713)
- [weekly wiki on 2026.7.20th](/Seeed_Elderly/weekly_wiki/2026/wiki260720)
- [weekly wiki on 2026.7.27th](/Seeed_Elderly/weekly_wiki/2026/wiki260727)
- [weekly wiki on 2026.8.03rd](/Seeed_Elderly/weekly_wiki/2026/wiki260803)
- [weekly wiki on 2026.8.10th](/Seeed_Elderly/weekly_wiki/2026/wiki260810)
- [weekly wiki on 2026.8.17th](/Seeed_Elderly/weekly_wiki/2026/wiki260817)
- [weekly wiki on 2026.8.24th](/Seeed_Elderly/weekly_wiki/2026/wiki260824)
- [weekly wiki on 2026.8.31st](/Seeed_Elderly/weekly_wiki/2026/wiki260831)
- [weekly wiki on 2026.9.07th](/Seeed_Elderly/weekly_wiki/2026/wiki260907)
- [weekly wiki on 2026.9.14th](/Seeed_Elderly/weekly_wiki/2026/wiki260914)
- [weekly wiki on 2026.9.21st](/Seeed_Elderly/weekly_wiki/2026/wiki260921)
- [weekly wiki on 2026.9.28th](/Seeed_Elderly/weekly_wiki/2026/wiki260928)
- [weekly wiki on 2026.10.12th](/Seeed_Elderly/weekly_wiki/2026/wiki261012)
- [weekly wiki on 2026.10.19th](/Seeed_Elderly/weekly_wiki/2026/wiki261019)
- [weekly wiki on 2026.10.26th](/Seeed_Elderly/weekly_wiki/2026/wiki261026)
- [weekly wiki on 2026.11.02nd](/Seeed_Elderly/weekly_wiki/2026/wiki261102)
- [weekly wiki on 2026.11.09th](/Seeed_Elderly/weekly_wiki/2026/wiki261109)
- [weekly wiki on 2026.11.16th](/Seeed_Elderly/weekly_wiki/2026/wiki261116)
- [weekly wiki on 2026.11.23rd](/Seeed_Elderly/weekly_wiki/2026/wiki261123)

</details>
