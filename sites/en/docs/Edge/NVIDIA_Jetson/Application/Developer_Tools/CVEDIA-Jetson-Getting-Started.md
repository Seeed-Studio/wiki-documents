---
description: "CVEDIA-RT is a modular, cross-platform AI inference engine for NVIDIA Jetson, providing high and low-level interfaces to build decision support systems."
title: "Getting Started with CVEDIA-RT on NVIDIA Jetson Devices"
tags:
  - AI model deploy
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /CVEDIA-Jetson-Getting-Started
sku: 110110144,110110146,110110184,110110185,110110186,110110187
last_update:
  date: 03/10/2023
  author: Lakshantha
createdAt: '2023-03-10'
updatedAt: '2026-01-07'
url: https://wiki.seeedstudio.com/CVEDIA-Jetson-Getting-Started/
---

# Getting Started with CVEDIA-RT on NVIDIA® Jetson Devices

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/CVEDIA/thumb.gif" style={{width:1000, height:'auto'}} alt="NVIDIA Jetson device thumbnail for CVEDIA-RT getting started" /></div>

[CVEDIA-RT](https://www.cvedia.com/cvedia-rt) is a modular, cross-platform AI inference engine that provides the solid foundations for building decision support systems. It's designed from the ground-up with developers and integrators in mind, providing both high and low-level interfaces.

This wiki will walkthrough how you can easily install CVEDIA-RT on the NVIDIA Jetson platform and start building exciting applications.

## Hardware Supported

CVEDIA-RT is supported by the following platforms:

- Windows
- Linux 
- NVIDIA Jetson
- Ambarella

However, in this wiki we will only focus on how to deploy CVEDIA-RT on the NVIDIA Jetson platform.

## Prerequisites

- NVIDIA Jetson device running NVIDIA JetPack with all SDK components installed and connected to the internet

  - We have tested this wiki with [reComputer J4012](https://www.seeedstudio.com/reComputer-J4012-p-5586.html) running [JetPack 5.1](https://developer.nvidia.com/embedded/jetpack-sdk-51)
- Host PC with Windows, Linux or Mac and connected to the internet
 
## Download CVEDIA-RT Installer for NVIDIA Jetson

**Step 1:** Visit [this page](https://rt.cvedia.com/) and click **Sign in** 

<div align="center"><img width={500} src="https://files.seeedstudio.com/wiki/CVEDIA/10.png" alt="CVEDIA-RT installer download screen for NVIDIA Jetson, step 10" /></div>

**Step 2:** Sign up for a new CVEDIA account or sign in with your Google account

<div align="center"><img width={300} src="https://files.seeedstudio.com/wiki/CVEDIA/14.png" alt="CVEDIA-RT installer download screen for NVIDIA Jetson, step 14" /></div>

**Step 3:** Click **Download** under **NVIDIA Jetson**

<div align="center"><img width={500} src="https://files.seeedstudio.com/wiki/CVEDIA/12.jpg" alt="CVEDIA-RT installer download screen for NVIDIA Jetson, step 12" /></div>

**Step 4:** Click **Docker(Recommended)** to download tar.gz file which includes the CVEDIA-RT installer 

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/CVEDIA/13.png" alt="CVEDIA-RT installer download screen for NVIDIA Jetson, step 13" /></div>

## Install CVEDIA-RT on NVIDIA Jetson

**Step 1:** Move the file that you downloaded before to a new folder on the Jetson device and extract it by executing

```sh
tar -xzvf <filename.tar.gz>
```

**Step 2:** Inside the extracted folder on the Jetson device, run the installer script

```sh
sudo ./install.sh
```

Respond to the prompts in the installer script according to your needs

## Run CVEDIA-RT on NVIDIA Jetson

Run the application

```sh
./run.sh
```

Now you will see CVEDIA-RT application opened as follows and it already comes pre-loaded with many different applications out-of-the-box such as:

- Crowd estimation
- Drone detection
- Fall detection
- Lane occupancy
- Vehicle type counter
- Package detection and more! 

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/CVEDIA/15.png" alt="CVEDIA-RT running on NVIDIA Jetson, step 15" /></div>

If you want to run CVEDIA-RT locally without an internet connection, run as follows

```sh
./run.sh -U
```

However, you need to run a specific application at least once with internet so that the necessary files and models are downloaded

## Explore the pre-loaded applications 

Now we will explore a couple of application which comes out-of-the-box and how you can configure them

**Step 1:**  Click on **intelligent-transportation-systems** and click the run button next to the **lane-occupancy** solution

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/CVEDIA/2.jpg" alt="CVEDIA-RT pre-loaded application screenshot, step 2" /></div>

Now it will download the necessary files such as the model file, config file, example video file and start the demo. Here you will see zones drawn according to the lanes and each zone indicating how many vehicles are inside that particular zone. 

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/CVEDIA/lane-GIF.gif" alt="Lane detection GIF from CVEDIA-RT pre-loaded applications" /></div>

**Step 2:** Change settings according to your preference inside the application such as turning ON/OFF bounding boxes and labels, changing zones, zone colors and more

<div align="center"><img width={350} src="https://files.seeedstudio.com/wiki/CVEDIA/3.jpg" alt="CVEDIA-RT pre-loaded application screenshot, step 3" /></div>

**Step 3:** STOP or PAUSE the demo using the two icons next to **lane-occupancy**

<div align="center"><img width={300} src="https://files.seeedstudio.com/wiki/CVEDIA/4.jpg" alt="CVEDIA-RT pre-loaded application screenshot, step 4" /></div>

**Step 4:** Click the gear icon next to **lane-occupancy**, click **Edit Source** to change the video stream according to your preference

<div align="center"><img width={550} src="https://files.seeedstudio.com/wiki/CVEDIA/5.jpg" alt="CVEDIA-RT pre-loaded application screenshot, step 5" /></div>

Here you have multiple options to choose from

<div align="center"><img width={400} src="https://files.seeedstudio.com/wiki/CVEDIA/6.jpg" alt="CVEDIA-RT pre-loaded application screenshot, step 6" /></div>

**Step 5:** Once you select your desired video source, you can click **Save Instance** to run the application with the video source you have selected

<div align="center"><img width={350} src="https://files.seeedstudio.com/wiki/CVEDIA/7.jpg" alt="CVEDIA-RT pre-loaded application screenshot, step 7" /></div>

**Note:** Make sure to stop the application and run again for the changes to take into effect

**Step 6:** Similarly, you can navigate to another solution such as **people_walking** under **crowd-estimation** and click the play button to run the solution

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/CVEDIA/Crowd-GIF-small.gif" alt="Crowd counting GIF from CVEDIA-RT pre-loaded applications" /></div>

Here you can configure further settings and change the video stream just like the previous solution mentioned

<div align="center"><img width={180} src="https://files.seeedstudio.com/wiki/CVEDIA/9.jpg" alt="CVEDIA-RT pre-loaded application screenshot, step 9" /></div>

## Learn more

CVEDIA-RT offers very detailed and comprehensive documentation. So it is highly recommended to check them [here](http://docs.cvedia.com).

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a> 
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a> 
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>