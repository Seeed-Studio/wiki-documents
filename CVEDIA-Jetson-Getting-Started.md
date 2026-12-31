# Getting Started with CVEDIA-RT on NVIDIA® Jetson Devices

URL: https://wiki.seeedstudio.com/CVEDIA-Jetson-Getting-Started/

![NVIDIA Jetson device thumbnail for CVEDIA-RT getting started](https://files.seeedstudio.com/wiki/CVEDIA/thumb.gif)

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

 ![CVEDIA-RT installer download screen for NVIDIA Jetson, step 10](https://files.seeedstudio.com/wiki/CVEDIA/10.png)

**Step 2:** Sign up for a new CVEDIA account or sign in with your Google account

 ![CVEDIA-RT installer download screen for NVIDIA Jetson, step 14](https://files.seeedstudio.com/wiki/CVEDIA/14.png)

**Step 3:** Click **Download** under **NVIDIA Jetson**

 ![CVEDIA-RT installer download screen for NVIDIA Jetson, step 12](https://files.seeedstudio.com/wiki/CVEDIA/12.jpg)

**Step 4:** Click **Docker(Recommended)** to download tar.gz file which includes the CVEDIA-RT installer

 ![CVEDIA-RT installer download screen for NVIDIA Jetson, step 13](https://files.seeedstudio.com/wiki/CVEDIA/13.png)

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

 ![CVEDIA-RT running on NVIDIA Jetson, step 15](https://files.seeedstudio.com/wiki/CVEDIA/15.png)

If you want to run CVEDIA-RT locally without an internet connection, run as follows

```sh
./run.sh -U
```

However, you need to run a specific application at least once with internet so that the necessary files and models are downloaded

## Explore the pre-loaded applications

Now we will explore a couple of application which comes out-of-the-box and how you can configure them

**Step 1:** Click on **intelligent-transportation-systems** and click the run button next to the **lane-occupancy** solution

 ![CVEDIA-RT pre-loaded application screenshot, step 2](https://files.seeedstudio.com/wiki/CVEDIA/2.jpg)

Now it will download the necessary files such as the model file, config file, example video file and start the demo. Here you will see zones drawn according to the lanes and each zone indicating how many vehicles are inside that particular zone.

 ![Lane detection GIF from CVEDIA-RT pre-loaded applications](https://files.seeedstudio.com/wiki/CVEDIA/lane-GIF.gif)

**Step 2:** Change settings according to your preference inside the application such as turning ON/OFF bounding boxes and labels, changing zones, zone colors and more

 ![CVEDIA-RT pre-loaded application screenshot, step 3](https://files.seeedstudio.com/wiki/CVEDIA/3.jpg)

**Step 3:** STOP or PAUSE the demo using the two icons next to **lane-occupancy**

 ![CVEDIA-RT pre-loaded application screenshot, step 4](https://files.seeedstudio.com/wiki/CVEDIA/4.jpg)

**Step 4:** Click the gear icon next to **lane-occupancy**, click **Edit Source** to change the video stream according to your preference

 ![CVEDIA-RT pre-loaded application screenshot, step 5](https://files.seeedstudio.com/wiki/CVEDIA/5.jpg)

Here you have multiple options to choose from

 ![CVEDIA-RT pre-loaded application screenshot, step 6](https://files.seeedstudio.com/wiki/CVEDIA/6.jpg)

**Step 5:** Once you select your desired video source, you can click **Save Instance** to run the application with the video source you have selected

 ![CVEDIA-RT pre-loaded application screenshot, step 7](https://files.seeedstudio.com/wiki/CVEDIA/7.jpg)

**Note:** Make sure to stop the application and run again for the changes to take into effect

**Step 6:** Similarly, you can navigate to another solution such as **people_walking** under **crowd-estimation** and click the play button to run the solution

 ![Crowd counting GIF from CVEDIA-RT pre-loaded applications](https://files.seeedstudio.com/wiki/CVEDIA/Crowd-GIF-small.gif)

Here you can configure further settings and change the video stream just like the previous solution mentioned

 ![CVEDIA-RT pre-loaded application screenshot, step 9](https://files.seeedstudio.com/wiki/CVEDIA/9.jpg)

## Learn more

CVEDIA-RT offers very detailed and comprehensive documentation. So it is highly recommended to check them [here](http://docs.cvedia.com).

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
