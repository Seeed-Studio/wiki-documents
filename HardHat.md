# Hard Hat Detection Powered by Edge Impulse

URL: https://wiki.seeedstudio.com/HardHat/

## Introduction

In working environments such as industrial or construction sites, a hard hat is required and essential for people protecting their heads from injury due to falling objects, impact with other objects, debris, rain and electric shock. It improves safety but sometimes people underestimate its significance both individually and industrially. Thereby a video-based monitor to detect hard hats can be an optimized solution for this safety problem.

Hence, credit to Louis Moreau and Mihajlo Raljic, we provide this fundamental project that we are going to train an embedded Machine Learning model to detect hard hat and deploy it to the **Jetson Nano**. The **Jetson NX** and the **Jetson AGX** are both supported.

 ![Jetson Edge Impulse getting started cover graphic](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonedge.png)

## Getting started

Edge Impulse enables developers to create the next generation of intelligent device solutions with embedded Machine Learning. Machine Learning at the very edge will enable valuable use of the 99% of sensor data that is discarded today due to cost, bandwidth or power constraints. Here we are going to apply Edge Impulse to train an embedded Machine Learning model.

### Hardware

**Hardware Required**

In this project the required devices are shown as below:

- NVIDIA Jetson Nano or [NVIDIA Xavier NX](https://www.seeedstudio.com/Jetson-SUB-Mini-PC-Blue-p-5212.html) or [NVIDIA Xavier AGX](https://www.seeedstudio.com/Jetson-Xavier-AGX-H01-Kit-p-5283.html)
- PC
- USB-cable camera
- HDMI-display screen

**Hardware Setup**

Both PC and NVIDIA Jetson Nano should be powered on and connected to the internet. The NVIDIA Jetson Nano is recommended to be set up as a PC.

 ![Jetson Nano hardware kit with camera and power connections](https://files.seeedstudio.com/wiki/2.23jetsonedge/Jetsongsa.jpg)

### Software

- [Edge Impusle](https://www.edgeimpulse.com)
- [Ubuntu System](https://www.linux.org/pages/download/) for NVIDIA Jetson Nano

Here we are going to train an embedded Machine Learning model to detect hard hat. There are several ways to contribute it.

### Preparation

Before we start our project, there are some prepration works that need to do first.

- **Step 1**. Open the [Edge Impulse website](https://studio.edgeimpulse.com/login?next=%2Fstudio%2Fselect-project%3Fautoredirect%3D1), and register an account.

 ![Edge Impulse preparation checklist for Jetson Nano](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsongs.png)

- **Step 2**. Click "Create new project" and type the name of the project.

 ![Many sample images or data points prepared for Edge Impulse](https://files.seeedstudio.com/wiki/Alots/Alots2.png)

Here we type "Hard hat detection".

 ![Jetson Nano connected to Edge Impulse CLI terminal](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsongs1.png)

- **Step 3**. We are going to train a embedded ML model to detect Hard Hat, thus at here the option "image" should be selected.

 ![Edge Impulse project creation screen for Jetson Nano](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsongs2.png)

- **Step 4**. Set up the configuration as "Classify multiple objects (object detection)".

 ![Edge Impulse data acquisition configuration](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsongs3.png)

Now we can get started with the project.

 ![Jetson Nano Edge Impulse sample capture setup](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsongs4.png)

## Hard Hat Detection ML Model Training

### ML Model Training based on Input Public Datasets

Edge Impulse has provided several ways to collect data. First we are going to upload the pubilc data to the website and try to develop an enbedded Machine Learning.

- **Step 1**. Select the "Data acauistion" page on the left column and collect data.

 ![Edge Impulse public dataset import screen](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup.png)

- **Step 2**. Chose and download the datasets from the [Flickr-Faces-HQ Dataset Github](https://github.com/NVlabs/ffhq-dataset).

 ![Public dataset selection for Jetson Nano model](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup1.png)

Click "upload data" button on the "Data acquisition" page and upload the downloaded datasets.

 ![Public dataset upload progress in Edge Impulse](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup2.png)

It is optional to upload existing data to the project in the Data Acquisition Format (CBOR, JSON, CSV), as WAV, JPG or PNG files.

 ![Public dataset samples listed in Edge Impulse](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsongs2b.png)

- **Step 3**. Once uploaded, the collected data are is fullfilled with labeled images. Continue by clicking "Impulse desigh" on the left of the page.

 ![Signal processing configuration for public dataset](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup3.png)

- **Step 4**. Chose the suitable the processing image blcok and the image learnning block and save the impulse.

 ![Model architecture settings for public dataset](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup5.png)

- **Step 5**. Click "image" on the left of the page.

 ![Training progress for public dataset model](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup6.png)

Configure as "GRB" and click "Save Parameters", the page will turn to the "Generate features" site automatically.

 ![Public dataset model accuracy and loss curves](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup7a.png)

We then are able to generate the features.

 ![Public dataset model performance metrics](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup8a.png)

- **Step 6**. When the "Job completed" is shown up, click the "Object detection" on the left of the page.

 ![Edge Impulse optimization report for public dataset](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup9.png)

Click "start training" and let Edge Impulse train a model based on the generated features.

 ![Deployment options for public dataset model](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup10.png)

- **Step 7**. Once the "job done" is shown up, click "Model testing" to check how the model works.

 ![Jetson Nano deployment package download](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup11.png)

### ML Model Training based on Custimized PC Camera Datasets

Edge Impulse has provided several ways to collect data. Here we are going to customized our own images and upload them to the website by capturing the pictures through the PC camera.

- **Step 1**. Stay on the "Dashboard" page and then click "LET'S COLLECT SOME DATA".

 ![Edge Impulse custom PC camera dataset setup](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonpc.png)

There are multiply options that we can chose to collect data, here we are using our computer to proceed.

 ![PC camera connected for Edge Impulse data collection](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonpc1.png)

- **Step 2**. After a while, the page will show that it has been connected to the computer. Click "Collecting images?" and then "Give access to the camera".

 ![Capturing custom images with PC camera](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonpc2.png)

- **Step 3**. Click "Capture" to take the picture of yourself or the others. The image data need to be labeled as "Hard Hat" and "Head" in the section. To quickly label the picture, it is highly recommended to finish one category data acquisition before moving on to the next, i.e. it is recommended to finish capturing the pictures of "Hard Hat" and then move on to capturing the pictures of "Head".

 ![Custom PC camera dataset upload summary](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonpc3a.png)

The captured pictures will be stored in the "Data acquistion" automatically. For better performance to the training model, it is highly recommended to collect as much pictures as possible and collect the same amount of the data in differnt catagories.

 ![Labeling custom PC camera images](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonpc4.png)

- **Step 4**. Click "Labeling queue" to label the data by circling the head with a saquare on the picture.

 ![Signal processing for custom PC camera dataset](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonpc5.png)

Use your mouse to drag a box around an object to add a label. Then click Save labels to advance to the next item.

 ![Training custom PC camera dataset model](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonpc6.png)

Set the labels as "Head" and "Hard Hat" and fill the dialog. Please make sure the saquare frames the area of people's head.

 ![Custom PC camera model performance metrics](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonpc7.png)

- **Step 5**. When the data have been labeled, click "Save labels" move to the "Impulse design"

 ![Optimization report for custom PC camera model](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonpc8a.png)

- **Step 6**. Chose the suitable the processing image blcok and the image learnning block and save the impulse.

 ![Deployment screen for custom PC camera model](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup5.png)

- **Step 7**. Click "image" on the left of the page.

 ![Edge Impulse PC camera dataset upload screen for custom dataset](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup6.png)

Configure as "GRB" and click "Save Parameters", the page will turn to the "Generate features" site automatically.

 ![Edge Impulse impulse design page for custom PC camera dataset](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup7a.png)

We then are able to generate the features.

 ![Edge Impulse feature extraction settings for PC camera dataset](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup8a.png)

- **Step 8**. When the "Job completed" is shown up, click the "Object detection" on the left of the page.

 ![Edge Impulse model training page for custom PC camera dataset](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup9.png)

Click "start training" and let Edge Impulse train a model based on the generated features.

 ![Edge Impulse training progress for custom PC camera dataset](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup10.png)

- **Step 9**. Once the "job done" is shown up, click "Model testing" to check how the model works.

 ![Edge Impulse model performance metrics for PC camera dataset](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup11.png)

### ML Model Training based on Custimized NAVDIA Jetson Camera Datasets

Edge Impulse has provided several ways to collect data. Here we are going to customized our own images and upload them to the website by capturing the pictures through the camera connected with the Nivdia Jetson Nano.

- **Step 1**. According to the hardware, set up [NVIDIA Jetson Nano Developer Kit](https://developer.nvidia.com/embedded/learn/get-started-jetson-nano-devkit#write) or [NVIDIA Jetson Nano 2GB Developer Kit](https://developer.nvidia.com/embedded/learn/get-started-jetson-nano-2gb-devkit#write) for the connection of external monitor and keyboard. Connect with Jetson Nano a screen display.

 ![Edge Impulse Jetson camera live preview on Data Acquisition page](https://files.seeedstudio.com/wiki/2.23jetsonedge/Jetsonnano.png)

- **Step 2**. Ensure your Jetson Nano is connected to the internet and set up the device in Edge Impulse.

You can check your network with following commands:

```cpp
ping -c 3 www.google.com
```

If the network is working fine, the result should be like:

```cpp
3 packets transmitted, 3 received, 0% packet loss, time 2003ms
```

The setup starts to be runned with the command below:

```cpp
edge-impulse-linux
```

Then the website will request the Edge Impulse account.

 ![Edge Impulse Jetson camera configuration dialog for dataset](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonnanoa.png)

The contents shown like belowing means the connnection is complete. All the projects we save at the Edge Impulse are selectable.

 ![Edge Impulse Jetson camera sample list after data collection](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonnano1a.png)

We are capturing the photos, so here we need to select our USB-Camera to apply in the website.

 ![Edge Impulse upload dialog for NVIDIA Jetson camera dataset](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonnano2a.png)

Name the device we wanted to connect to the website

 ![Edge Impulse impulse design page for Jetson camera dataset](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonnano3a.png)

It is clearly seen that Device Jetson Nano is now connected to the project.

 ![Edge Impulse model training settings for Jetson camera dataset](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonnano4a.png)

- **Step 3**. Move back to the Edge Impulse page and select the "Devices" column. The connected Jetson Nano is shown as below:

 ![Edge Impulse model training progress for Jetson camera dataset](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonnano5.png)

- **Step 4**. Select the device we connect to the Edge Impulse and move to the "Data acquisation" page. Click "Capture" to take the picture of yourself or the others. The image data need to be labeled as "Hard Hat" and "Head" in the section. To quickly label the picture, it is highly recommended to finish one category data acquisition before moving on to the next, i.e. it is recommended to finish capturing the pictures of "Hard Hat" and then move on to capturing the pictures of "Head".

 ![Edge Impulse PC camera dataset page used for Jetson training](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonpc4.png)

The captured pictures will be stored in the "Data acquistion" automatically. For better performance to the training model, it is highly recommended to collect as much pictures as possible and collect the same amount of the data in differnt catagories.

- **Step 5**. When the data have been done collecting, move to the "Impulse design"
- **Step 6**. Chose the suitable the processing image blcok and the image learnning block and save the impulse.

 ![Edge Impulse Jetson camera dataset upload step 5](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup5.png)

- **Step 7**. Click "image" on the left of the page.

 ![Edge Impulse Jetson camera dataset upload step 6](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup6.png)

Configure as "GRB" and click "Save Parameters", the page will turn to the "Generate features" site automatically.

 ![Edge Impulse Jetson camera dataset upload step 7](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup7a.png)

We then are able to generate the features.

 ![Edge Impulse Jetson camera dataset upload step 8](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup8a.png)

- **Step 8**. When the "Job completed" is shown up, click the "Object detection" on the left of the page.

 ![Edge Impulse Jetson camera dataset upload step 9](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup9.png)

Click "start training" and let Edge Impulse train a model based on the generated features.

 ![Edge Impulse Jetson camera dataset upload step 10](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup10.png)

- **Step 9**. Once the "job done" is shown up, click "Model testing" to check how the model works.

 ![Edge Impulse Jetson camera dataset upload step 11](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup11.png)

It is encouraged to mix the methods we provide above and check the performance of each model to see which one is better.

## Deploy the ML model to the Jetson Nano

Now we are going to deploy the trained ML model into the Jetson Nano and apply the codes to make it ().

### Deploy the ML model through the Edge Impulse Linux CLI

- **Step 1**. According to the hardware, set up [NVIDIA Jetson Nano Developer Kit](https://developer.nvidia.com/embedded/learn/get-started-jetson-nano-devkit#write) or [NVIDIA Jetson Nano 2GB Developer Kit](https://developer.nvidia.com/embedded/learn/get-started-jetson-nano-2gb-devkit#write) for the connection of external monitor and keyboard. Connect with Jetson Nano a screen display.

 ![Edge Impulse deployment page with Linux CLI option for Jetson](https://files.seeedstudio.com/wiki/2.23jetsonedge/Jetsonnano.png)

- **Step 2**. Ensure your Jetson Nano is connected to the internet and set up the device in Edge Impulse.

!!!Note If you already connect Jetson Nano with Edge Impulse in the section "ML Model Training based on Custimized NAVDIA Jetson Camera Datasets". This step can be skipped.

You can check your network with following commands:

```cpp
ping -c 3 www.google.com
```

If the network is working fine, the result should be like:

```cpp
3 packets transmitted, 3 received, 0% packet loss, time 2003ms
```

The setup starts to be runned with the command below:

```cpp
edge-impulse-linux
```

The website will request the Edge Impulse account.

 ![Edge Impulse Linux CLI install command shown on Jetson terminal](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonnanoa.png)

The contents shown like belowing means the connnection is complete. All the projects we save at the Edge Impulse are selectable.

 ![Edge Impulse CLI project download command shown on Jetson terminal](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonnano1a.png)

We are capturing the photos, so here we need to select our USB-Camera to apply in the website.

 ![Edge Impulse Linux CLI build options dialog for Jetson model](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonnano2a.png)

Name the device we wanted to connect to the website

 ![Terminal output installing Edge Impulse CLI on Jetson](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonnano3a.png)

It is clearly seen that Device Jetson Nano is now connected to the project.

 ![Terminal output building Edge Impulse model on Jetson](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonnano4a.png)

- **Step 3**. Download the ML model to the Jetson Nano by following code.

```cpp
edge-impulse-linux-runner
```

 ![Edge Impulse Linux CLI deployment command on Jetson terminal](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsondeploy.png)

The successful connection are shown as blow and the model will be activited automatically.

 ![Terminal running Edge Impulse inference command on Jetson](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsondeploy1.png)

- **Step 4**. Copy the address shown up and open it with a browser.

 ![Terminal output showing Edge Impulse classification results on Jetson](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsondeploy2.png)

The detection will be displayed on the browser.

 ![Terminal commands for deploying an Edge Impulse model via Linux CLI on Jetson](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsondeploy3a.png)

And the data outcome will be shown as below:

 ![CLI output showing successful Edge Impulse model deployment on Jetson](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsondeploy4.png)

### Deploy the ML model through Linux Python SDK

In this project, we are going to apply the model to display the detection of Hard Hat on the screen by showing "No entry" and "Welcome". The Edge Impulse provides a library that makes ML models running and sensor data collection possible on Linux machines using Python. The SDK is an open source and hosted on [GitHub](https://github.com/edgeimpulse/linux-sdk-python). You can also try the [mirror image](https://github.com/Zachay-NAU/Hard-Hat-Detectation) we already set up.

- **Step 1**. Install a latest version of [Python 3](https://www.python.org/downloads/) (>=3.7) for Linux.
- **Step 2**. Install the Linux Python SDK with following command:

```cpp
sudo apt-get install libatlas-base-dev libportaudio2 libportaudiocpp0 portaudio19-dev
```

 ![Linux Python SDK setup commands for Edge Impulse model on Jetson](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonsdk.png)

```cpp
pip3 install edge_impulse_linux
```

 ![Terminal installing Edge Impulse Python SDK package for Jetson deployment](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonsdk1.png)

- **Step 3**. Install the [Edge Impulse for Linux CLI](https://docs.edgeimpulse.com/docs/edge-impulse-for-linux) with following command:

```cpp
sudo apt install python3.7-dev
```

 ![Python code snippet loading an Edge Impulse model via Linux SDK](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonsdk2.png)

```cpp
wget -q -0 - https://cdn.edgeimpulse.com/firmware/linux/jetson.sh | bash
```

 ![Terminal running a Python inference script with Edge Impulse SDK](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonsdk3.png)

- **Step 4**. Download the ML model to the Jetson Nano by the command below:

```cpp
edge-impulse-linux-runner --download modelfile.eim
```

 ![Edge Impulse Linux SDK example output showing model inference results](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonsdk5.png)

If this is the first time for connection between Jetson Nano and Edge Impulse, the website will require your Edge Impulse account information to log in.

 ![Python SDK API example classifying input with an Edge Impulse model](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonsdk4.png)

!!!Note This downloads the file into modelfile.eim, if you want to switch projects, it can be done by adding '--clean'.

- **Step 5**. Run the [hardhat_detectation.py](https://files.seeedstudio.com/wiki/2.23jetsonedge/hardhat_detectation.py) to apply the ML model with the following command. The codes might required an external [file](https://files.seeedstudio.com/wiki/2.23jetsonedge/device_patches.py).

```cpp
python3 hardhat_detectation.py /home/jetson-nano/modelfile.eim
```

 ![Terminal output from Edge Impulse Python SDK inference on Jetson](https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonsdk8.png)

- **Step 6**. The result should look familiar to these:

 ![NVIDIA Jetson inference result output from Edge Impulse Python SDK](https://files.seeedstudio.com/wiki/2.23jetsonedge/nvresult.png)
 ![Detailed Edge Impulse inference results displayed in terminal on Jetson](https://files.seeedstudio.com/wiki/2.23jetsonedge/nvresult1.png)

Or can it be an image, deploy your ML application for the PPE detection pipeline in 5 mins? Stay tuned with us!

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
