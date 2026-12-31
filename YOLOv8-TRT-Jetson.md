# Deploy YOLOv8 on NVIDIA Jetson using TensorRT

URL: https://wiki.seeedstudio.com/YOLOv8-TRT-Jetson/

This wiki guide explains how to deploy a YOLOv8 model into NVIDIA Jetson Platform and perform inference using TensorRT. Here we use TensorRT to maximize the inference performance on the Jetson platform.

Different computer vision tasks will be introduced here such as:

- Object Detection
- Image Segmentation
- Image Classification
- Pose Estimation
- Object Tracking

 ![reComputer J4012 with camera running YOLOv8 TensorRT deployment](https://files.seeedstudio.com/wiki/YOLOV8-TRT/8.gif)

## Prerequisites

- Ubuntu Host PC (native or VM using VMware Workstation Player)
- [reComputer Jetson](https://www.seeedstudio.com/reComputer-J4012-p-5586.html) or any other NVIDIA Jetson device running JetPack 5.1.1 or higher

> **NOTE**: This wiki has been tested and verified on a [reComputer J4012](https://www.seeedstudio.com/reComputer-J4012-p-5586.html) and reComputer Industrial J4012[[https://www.seeedstudio.com/reComputer-Industrial-J4012-p-5684.html](https://www.seeedstudio.com/reComputer-Industrial-J4012-p-5684.html)] powered by NVIDIA Jetson orin NX 16GB module

## Flash JetPack to Jetson

Now you need to make sure that the Jetson device is flashed with a [JetPack](https://developer.nvidia.com/embedded/jetpack) system. You can either use NVIDIA SDK Manager or command-line to flash JetPack to the device.

For Seeed Jetson-powered devices flashing guides, please refer to the below links:

- [reComputer J1010 | J101](https://wiki.seeedstudio.com/reComputer_J1010_J101_Flash_Jetpack)
- [reComputer J2021 | J202](https://wiki.seeedstudio.com/reComputer_J2021_J202_Flash_Jetpack)
- [reComputer J1020 | A206](https://wiki.seeedstudio.com/reComputer_J1020_A206_Flash_JetPack)
- [reComputer J4012 | J401](https://wiki.seeedstudio.com/reComputer_J4012_Flash_Jetpack)
- [A203 Carrier Board](https://wiki.seeedstudio.com/reComputer_A203_Flash_System)
- [A205 Carrier Board](https://wiki.seeedstudio.com/reComputer_A205_Flash_System)
- [Jetson Xavier AGX H01 Kit](https://wiki.seeedstudio.com/Jetson_Xavier_AGX_H01_Driver_Installation)
- [Jetson AGX Orin 32GB H01 Kit](https://wiki.seeedstudio.com/Jetson_AGX_Orin_32GB_H01_Flash_Jetpack)

> **NOTE**: Make sure to Flash JetPack version 5.1.1 because that is the version we have verified for this wiki

## Deploy YOLOV8 to Jetson in One Line of Code

After you flash the Jetson device with JetPack, you can simply run the below commands to run YOLOv8 models. This will first download and install the necessary packages, dependencies, setup the environment and download pretrained models from YOLOv8 to perform object detection, Image segmentation, pose estimation and image classifications tasks!

```sh
wget files.seeedstudio.com/YOLOv8-Jetson.py && python YOLOv8-Jetson.py
```

> **NOTE**: The source code for the above script can be found [here](https://github.com/yuyoujiang/Run-YOLOv8-in-One-Line-on-Jetson)

## Use Pre-trained models

The fastest way to get started with YOLOv8 is to use pre-trained models provided by YOLOv8. However, these are PyTorch models and therefore will only utilize the CPU when inferencing on the Jetson. If you want the best performance of these models on the Jetson while running on the GPU, you can export the PyTorch models to TensorRT by following this section of the wiki.

**[Tab: Object Detection]**

YOLOv8 offers 5 pre-trained PyTorch model weights for object detection, trained on COCO dataset at input image size 640x640. You can find them below

| Model | size<br>(pixels) | mAPval<br>50-95 | Speed<br>CPU ONNX<br>(ms) | Speed<br>A100 TensorRT<br>(ms) | params<br>(M) | FLOPs<br>(B) |
| --- | --- | --- | --- | --- | --- | --- |
| [YOLOv8n](https://github.com/ultralytics/assets/releases/download/v0.0.0/yolov8n.pt) | 640 | 37.3 | 80.4 | 0.99 | 3.2 | 8.7 |
| [YOLOv8s](https://github.com/ultralytics/assets/releases/download/v0.0.0/yolov8s.pt) | 640 | 44.9 | 128.4 | 1.20 | 11.2 | 28.6 |
| [YOLOv8m](https://github.com/ultralytics/assets/releases/download/v0.0.0/yolov8m.pt) | 640 | 50.2 | 234.7 | 1.83 | 25.9 | 78.9 |
| [YOLOv8l](https://github.com/ultralytics/assets/releases/download/v0.0.0/yolov8l.pt) | 640 | 52.9 | 375.2 | 2.39 | 43.7 | 165.2 |
| [YOLOv8x](https://github.com/ultralytics/assets/releases/download/v0.0.0/yolov8x.pt) | 640 | 53.9 | 479.1 | 3.53 | 68.2 | 257.8 |

Reference: [https://docs.ultralytics.com/tasks/detect](https://docs.ultralytics.com/tasks/detect)

You can choose and download your desired model from the above table and execute the below command to run inference on an image

```sh
yolo detect predict model=yolov8n.pt source='https://ultralytics.com/images/bus.jpg' show=True
```

Here for model, you can change to either yolov8s.pt, yolov8m.pt, yolov8l.pt, yolov8x.pt and it will download the relavant pre-trained model

You can also connect a webcam and execute the below command

```sh
yolo detect predict model=yolov8n.pt source='0' show=True
```

> **NOTE**: If you face any errors when executing the above commands, try adding "device=0" at the end of the command

![Terminal commands installing Ultralytics YOLOv8 for pre-trained model usage](https://files.seeedstudio.com/wiki/YOLOV8-TRT/2.gif)

> **NOTE**: The above is run on a reComputer J4012/ reComputer Industrial J4012 and uses YOLOv8s model trained with 640x640 input and uses TensorRT FP16 precision.

**[Tab: Image Classification]**

YOLOv8 offers 5 pre-trained PyTorch model weights for image classification, trained on ImageNet at input image size 224x224. You can find them below

| Model | size<br>(pixels) | acc<br>top1 | acc<br>top5 | Speed<br>CPU ONNX<br>(ms) | Speed<br>A100 TensorRT<br>(ms) | params<br>(M) | FLOPs<br>(B) at 640 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| YOLOv8n-cls | 224 | 66.6 | 87.0 | 12.9 | 0.31 | 2.7 | 4.3 |
| YOLOv8s-cls | 224 | 72.3 | 91.1 | 23.4 | 0.35 | 6.4 | 13.5 |
| YOLOv8m-cls | 224 | 76.4 | 93.2 | 85.4 | 0.62 | 17.0 | 42.7 |
| YOLOv8l-cls | 224 | 78.0 | 94.1 | 163.0 | 0.87 | 37.5 | 99.7 |
| YOLOv8x-cls | 224 | 78.4 | 94.3 | 232.0 | 1.01 | 57.4 | 154.8 |

Reference: [https://docs.ultralytics.com/tasks/classify](https://docs.ultralytics.com/tasks/classify)

You can choose your desired model and execute the below command to run inference on an image

```sh
yolo classify predict model=yolov8n-cls.pt source='https://ultralytics.com/images/bus.jpg' show=True
```

Here for model, you can change to either yolov8s-cls.pt, yolov8m-cls.pt, yolov8l-cls.pt, yolov8x-cls.pt and it will download the relavant pre-trained model

You can also connect a webcam and execute the below command

```sh
yolo classify predict model=yolov8n-cls.pt source='0' show=True
```

> **NOTE**: If you face any errors when executing the above commands, try adding "device=0" at the end of the command

(update with 224 inference)

![Terminal output downloading yolov8n.pt pre-trained model](https://files.seeedstudio.com/wiki/YOLOV8-TRT/5.gif)

> **NOTE**: The above is run on a reComputer J4012/ reComputer Industrial J4012 and uses YOLOv8s-cls model trained with 224x224 input and uses TensorRT FP16 precision. Also, make sure to pass the argument **imgsz=224** inside the inference command with TensorRT exports because the inference engine accepts 640 image size by default when using TensorRT models.

**[Tab: Image Segmentation]**

YOLOv8 offers 5 pre-trained PyTorch model weights for image segmentation, trained on COCO dataset at input image size 640x640. You can find them below

| Model | size<br>(pixels) | mAPbox<br>50-95 | mAPmask<br>50-95 | Speed<br>CPU ONNX<br>(ms) | Speed<br>A100 TensorRT<br>(ms) | params<br>(M) | FLOPs<br>(B) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [YOLOv8n-seg](https://github.com/ultralytics/assets/releases/download/v0.0.0/yolov8n-seg.pt) | 640 | 36.7 | 30.5 | 96.1 | 1.21 | 3.4 | 12.6 |
| [YOLOv8s-seg](https://github.com/ultralytics/assets/releases/download/v0.0.0/yolov8s-seg.pt) | 640 | 44.6 | 36.8 | 155.7 | 1.47 | 11.8 | 42.6 |
| [YOLOv8m-seg](https://github.com/ultralytics/assets/releases/download/v0.0.0/yolov8m-seg.pt) | 640 | 49.9 | 40.8 | 317.0 | 2.18 | 27.3 | 110.2 |
| [YOLOv8l-seg](https://github.com/ultralytics/assets/releases/download/v0.0.0/yolov8l-seg.pt) | 640 | 52.3 | 42.6 | 572.4 | 2.79 | 46.0 | 220.5 |
| [YOLOv8x-seg](https://github.com/ultralytics/assets/releases/download/v0.0.0/yolov8x-seg.pt) | 640 | 53.4 | 43.4 | 712.1 | 4.02 | 71.8 | 344.1 |

Reference: [https://docs.ultralytics.com/tasks/segment](https://docs.ultralytics.com/tasks/segment)

You can choose your desired model and execute the below command to run inference on an image

```sh
yolo segment predict model=yolov8n-seg.pt source='https://ultralytics.com/images/bus.jpg' show=True
```

Here for model, you can change to either yolov8s-seg.pt, yolov8m-seg.pt, yolov8l-seg.pt, yolov8x-seg.pt and it will download the relavant pre-trained model

You can also connect a webcam and execute the below command

```sh
yolo segment predict model=yolov8n-seg.pt source='0' show=True
```

> **NOTE**: If you face any errors when executing the above commands, try adding "device=0" at the end of the command

![Command line running YOLOv8 pre-trained model on sample image](https://files.seeedstudio.com/wiki/YOLOV8-TRT/3.gif)

> **NOTE**: The above is run on a reComputer J4012/ reComputer Industrial J4012 and uses YOLOv8s-seg model trained with 640x640 input and uses TensorRT FP16 precision.

**[Tab: Pose Estimation]**

YOLOv8 offers 6 pre-trained PyTorch model weights for pose estimation, trained on COCO keypoints dataset at input image size 640x640. You can find them below

| Model | size<br>(pixels) | mAPpose<br>50-95 | mAPpose<br>50 | Speed<br>CPU ONNX<br>(ms) | Speed<br>A100 TensorRT<br>(ms) | params<br>(M) | FLOPs<br>(B) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [YOLOv8n-pose](https://github.com/ultralytics/assets/releases/download/v0.0.0/yolov8n-pose.pt) | 640 | 50.4 | 80.1 | 131.8 | 1.18 | 3.3 | 9.2 |
| [YOLOv8s-pose](https://github.com/ultralytics/assets/releases/download/v0.0.0/yolov8s-pose.pt) | 640 | 60.0 | 86.2 | 233.2 | 1.42 | 11.6 | 30.2 |
| [YOLOv8m-pose](https://github.com/ultralytics/assets/releases/download/v0.0.0/yolov8m-pose.pt) | 640 | 65.0 | 88.8 | 456.3 | 2.00 | 26.4 | 81.0 |
| [YOLOv8l-pose](https://github.com/ultralytics/assets/releases/download/v0.0.0/yolov8l-pose.pt) | 640 | 67.6 | 90.0 | 784.5 | 2.59 | 44.4 | 168.6 |
| [YOLOv8x-pose](https://github.com/ultralytics/assets/releases/download/v0.0.0/yolov8x-pose.pt) | 640 | 69.2 | 90.2 | 1607.1 | 3.73 | 69.4 | 263.2 |
| [YOLOv8x-pose-p6](https://github.com/ultralytics/assets/releases/download/v0.0.0/yolov8x-pose-p6.pt) | 1280 | 71.6 | 91.2 | 4088.7 | 10.04 | 99.1 | 1066.4 |

Reference: [https://docs.ultralytics.com/tasks/pose](https://docs.ultralytics.com/tasks/pose)

You can choose your desired model and execute the below command to run inference on an image

```sh
yolo pose predict model=yolov8n-pose.pt source='https://ultralytics.com/images/bus.jpg'
```

Here for model, you can change to either yolov8s-pose.pt, yolov8m-pose.pt, yolov8l-pose.pt, yolov8x-pose.pt, yolov8x-pose-p6 and it will download the relavant pre-trained model

You can also connect a webcam and execute the below command

```sh
yolo pose predict model=yolov8n-pose.pt source='0'
```

> **NOTE**: If you face any errors when executing the above commands, try adding "device=0" at the end of the command

![Console output of YOLOv8 pre-trained model inference](https://files.seeedstudio.com/wiki/YOLOV8-TRT/4.gif)

**[Tab: Object Tracking]**

Object tracking is a task that involves identifying the location and class of objects, then assigning a unique ID to that detection in video streams.

Basically the output of object tracking is the same as object detection with an added object ID.

Reference: [https://docs.ultralytics.com/modes/track](https://docs.ultralytics.com/modes/track)

You can choose your desired model based on object detection/ image segmentation and execute the below command to run inference on an video

```sh
yolo track model=yolov8n.pt source="https://youtu.be/Zgi9g1ksQHc"
```

Here for model, you can change to either yolov8n.pt, yolov8s.pt, yolov8m.pt, yolov8l.pt, yolov8x.pt, yolov8n-seg.pt, yolov8s-seg.pt, yolov8m-seg.pt, yolov8l-seg.pt, yolov8x-seg.pt, and it will download the relavant pre-trained model

You can also connect a webcam and execute the below command

```sh
yolo track model=yolov8n.pt source="0"
```

> **NOTE**: If you face any errors when executing the above commands, try adding "device=0" at the end of the command

![Sample detection result with bounding boxes from YOLOv8](https://files.seeedstudio.com/wiki/YOLOV8-TRT/6.gif)
![Annotated sample image from YOLOv8 pre-trained model inference](https://files.seeedstudio.com/wiki/YOLOV8-TRT/7.gif)

---

## Use TensorRT to Improve Inference Speed

As we mentioned before, if you want to improve the inference speed on the Jetson running YOLOv8 models, you first need to convert the original PyTorch models to TensorRT models.

Follow the steps below to convert YOLOv8 PyTorch models to TensorRT models.

> **NOTE**: This works for all four computer vision tasks that we have mentioned before

- **Step 1.** Execute the export command by specifying the model path

```sh
yolo export model=<path_to_pt_file> format=engine device=0
```

For example:

```sh
yolo export model=yolov8n.pt format=engine device=0
```

> **NOTE**: If you, encouter an error about cmake, you can ignore it. Please be patient until the TensorRT export is finished. It might take a few minutes

After the TensorRT model file (.engine) is created, you will see the output as follows

 ![Terminal benchmark showing TensorRT inference speed improvement](https://files.seeedstudio.com/wiki/YOLOV8-TRT/1.jpg)

- **Step 2.** If you want to pass additional arguments, you can do so by following the below table

| Key | Value | Description |
| --- | --- | --- |
| imgsz | 640 | Image size as scalar or (h, w) list, i.e. (640, 480) |
| half | False | FP16 quantization |
| dynamic | False | Dynamic axes |
| simplify | False | Simplify model |
| workspace | 4 | Workspace size (GB) |

For example, if you want to convert your PyTorch model into a TensorRT model in FP16 quantization, execute as

```sh
yolo export model=yolov8n.pt format=engine half=True device=0
```

Once the model is exported successfully, you can directly replace this model with **model=** argument inside **predict** command of **yolo** when running all 4 tasks of detection, classification, segmentation, pose estimation.

For example, with object detection:

```sh
yolo detect predict model=yolov8n.engine source='0' show=True
```

## Bring Your Own AI Model

### Data Collection and Labelling

If you have a specific AI application and want to bring your own AI model that is suitable for your application, you can collect your own dataset, label them and then train using YOLOv8.

If you do not want to collect data by yourself, you can also choose public datasets which are readily available. You can download a number of publically available datasets such as the [COCO dataset](https://cocodataset.org), [Pascal VOC dataset](http://host.robots.ox.ac.uk/pascal/VOC) and much more. [Roboflow Universe](https://universe.roboflow.com) is a recommended platform which provides a wide-range of datasets and it has [90,000+ datasets with 66+ million images](https://blog.roboflow.com/computer-vision-datasets-and-apis) available for building computer vision models. Also, you can simply search open-source datasets on Google and choose from a variety of datasets available.

If you have your own dataset and want to annotate the images, we recommend you to use the annotation tool provided by [Roboflow](https://roboflow.com). Please follow [this part of the wiki](https://wiki.seeedstudio.com/YOLOv5-Object-Detection-Jetson/#annotate-dataset-using-roboflow) to learn more about it. You can also follow [this guide](https://docs.roboflow.com/annotate/use-roboflow-annotate) from Roboflow about annotation.

### Training

Here we have 3 methods to train a model.

1. First way would be to use [Ultralytics HUB](https://ultralytics.com/hub). You can easily integrate Roboflow into Ultralytics HUB so that all your Roboflow projects will be readily available for training. Here it offers a Google Colab notebook to easily start the training process and also view the training progress in real-time.
2. Second way would be to use a Google Colab workspace created by us to make the training process easier. Here we use Roboflow API to download the dataset from Roboflow project.
3. Third way would be to use a local PC for the training process. Here you need to make sure you have a powerful enough GPU and also need to manually download the dataset.

**[Tab: Ultralytics HUB + Roboflow + Google Colab]**

Here we use Ultralytics HUB to load the Roboflow project and then train on Google Colab.

- **Step 1.** Visit [this URL](https://hub.ultralytics.com/signup) and sign up for an Ultralytics account
- **Step 2.** Once you sign in with the newly created account, you will be greeted with the following dashboard

![Dataset folder tree for custom YOLOv8 training](https://files.seeedstudio.com/wiki/YOLOV8-TRT/2.jpg)

- **Step 3.** Visit [this URL](https://app.roboflow.com/login) and sign up for a Roboflow account
- **Step 4.** Once you sign in with the newly created account, you will be greeted with the following dashboard

![Terminal command launching YOLOv8 training on custom dataset](https://files.seeedstudio.com/wiki/YOLOV8-TRT/11.jpg)

- **Step 5.** Create a new workspace and create a new project under the workspace by following [this wiki guide](https://wiki.seeedstudio.com/YOLOv5-Object-Detection-Jetson/#annotate-dataset-using-roboflow) we have prepared. You can also [check here](https://blog.roboflow.com/getting-started-with-roboflow) to learn more from official Roboflow documentation.
- **Step 6.** Once you have a couple of projects inside your workspace, it will look like below

![Training progress bar with epoch and batch metrics](https://files.seeedstudio.com/wiki/YOLOV8-TRT/12.jpg)

- **Step 7.** Go to **Settings** and click **Roboflow API**

![Terminal log of YOLOv8 training iterations and losses](https://files.seeedstudio.com/wiki/YOLOV8-TRT/13.jpg)

- **Step 8.** Click the **copy** button to copy the **Private API Key**

![Validation metrics output after YOLOv8 training](https://files.seeedstudio.com/wiki/YOLOV8-TRT/14.jpg)

- **Step 9.** Come back to Ultralytics HUB dashboard, click on **Integrations**, paste the API Key we copied before into the empty column and click **Add**

![Training loss and mAP curves for YOLOv8 model](https://files.seeedstudio.com/wiki/YOLOV8-TRT/15.jpg)

- **Step 10** If you see your workspace name listed, that means the integration is successful

![Confusion matrix for trained YOLOv8 detector](https://files.seeedstudio.com/wiki/YOLOV8-TRT/16.jpg)

- **Step 11** Navigate to **Datasets** and you will see all your Roboflow projects here

![Precision-recall curve for trained YOLOv8 model](https://files.seeedstudio.com/wiki/YOLOV8-TRT/17.jpg)

- **Step 12** Click on a project to check more about the dataset. Here I have selected a dataset which can detect healthy and damaged apples

![Detection examples on validation images after training](https://files.seeedstudio.com/wiki/YOLOV8-TRT/18.jpg)

- **Step 13** Click **Train Model**

![Terminal command exporting trained YOLOv8 model to TensorRT](https://files.seeedstudio.com/wiki/YOLOV8-TRT/19.jpg)

- **Step 14** Select the **Architecture**, set a **Model name (optional)** and then click **Continue**. Here we have selected YOLOv8s as the model architecture

![TensorRT engine conversion log for YOLOv8 model](https://files.seeedstudio.com/wiki/YOLOV8-TRT/22.jpg)

- **Step 15** Under **Advanced options**, configure the settings as to your preference, copy and past the Colab code (this will be pasted late into Colab workspace) and then click **Open Google Colab**

![Benchmark output comparing trained model inference speeds](https://files.seeedstudio.com/wiki/YOLOV8-TRT/24.jpg)

- **Step 16** Sign in to your Google account if you have not already signed in

![Dataset YAML file defining classes for YOLOv8 training](https://files.seeedstudio.com/wiki/YOLOV8-TRT/25.jpg)

- **Step 17** Navigate to `Runtime > Change runtime type`

![Image annotation interface with bounding boxes for training](https://files.seeedstudio.com/wiki/YOLOV8-TRT/26.jpg)

- **Step 18** Select **GPU** under **Hardware accelerator**, the highest available under **GPU type** and click **Save**

![Dataset split summary for train and validation images](https://files.seeedstudio.com/wiki/YOLOV8-TRT/27.jpg)

- **Step 19** Click **Connect**

![Terminal command verifying GPU and CUDA for training](https://files.seeedstudio.com/wiki/YOLOV8-TRT/28.jpg)

- **Step 20** Click on **RAM, Disk** button to check the hardware resource usage

![Results directory containing best weights and metrics](https://files.seeedstudio.com/wiki/YOLOV8-TRT/31.jpg)

- **Step 21** Click on the **Play** button to run the first code cell

![best.pt trained model file in project folder](https://files.seeedstudio.com/wiki/YOLOV8-TRT/29.jpg)

- **Step 22** Paste the code cell we copied from Ultralytics HUB before under the **Start** section and run it to start training

![Terminal command testing inference with trained model](https://files.seeedstudio.com/wiki/YOLOV8-TRT/30.jpg)

- **Step 23** Now if you go back to Ultralytics HUB, you will see the message **Connected**. Click **Done**

![Annotated output image from trained YOLOv8 model](https://files.seeedstudio.com/wiki/YOLOV8-TRT/32.jpg)

- **Step 24** Here you will see **Box Loss, Class Loss and Object Loss** in real-time as the model is training on Google Colab

![Video frame with detections from trained YOLOv8 model](https://files.seeedstudio.com/wiki/YOLOV8-TRT/33.jpg)

- **Step 25** After the training is finished, you will see the following output on Google Colab

![Performance table comparing pre-trained and trained models](https://files.seeedstudio.com/wiki/YOLOV8-TRT/34.jpg)

- **Step 26** Now go back to Ultralytics HUB, go to **Preview** tab and upload a test image to check how the trained model is performing

![YOLOv8 training terminal output for step 35](https://files.seeedstudio.com/wiki/YOLOV8-TRT/35.jpg)

- **Step 26** Finally go to **Deploy** tab and download the trained model in the format you prefer to inference with YOLOv8. Here we have chosen PyTorch.

![YOLOv8 training terminal output for step 36](https://files.seeedstudio.com/wiki/YOLOV8-TRT/36.png)

Now you can use this downloaded model with the tasks that we have explained in this wiki before. You just need to replace the model file with your model.

For example:

```text
yolo detect predict model=<your_model.pt> source='0' show=True
```

**[Tab: Roboflow + Google Colab]**

Here we use a Google Colaboratory environment to perform training on the cloud. Furthermore, we use Roboflow api within Colab to easily download our dataset.

- **Step 1.** Click [here](https://colab.research.google.com/gist/lakshanthad/9fbe33058cb7cab49ac8fc345143d849/yolov5-training-for-jetson.ipynb) to open an already prepared Google Colab workspace and go through the steps mentioned in the workspace

![YOLOv8 training progress chart for step 39](https://files.seeedstudio.com/wiki/YOLOV8-TRT/39.jpg)

After the training is done, you will see an output as follows:

![YOLOv8 training progress chart for step 40](https://files.seeedstudio.com/wiki/YOLOV8-TRT/40.jpg)

- **Step 2.** Under Files tab, if you navigate to `runs/train/exp/weights`, you will see a file called **best.pt**. This is the generated model from training. Download this file and copy to your Jetson device because this is the model we are going to use later for inferencing on the Jetson device.

![YOLOv8 training progress chart for step 41](https://files.seeedstudio.com/wiki/YOLOV8-TRT/41.jpg)

Now you can use this downloaded model with the tasks that we have explained in this wiki before. You just need to replace the model file with your model.

For example:

```text
yolo detect predict model=<your_model.pt> source='0' show=True
```

**[Tab: Roboflow + Local PC]**

Here you can use a PC with a Linux OS for training. We have used an Ubuntu 20.04 PC for this wiki.

- **Step 1.** Install pip if you do not have pip in your system

```sh
sudo apt install python3-pip -y
```

- **Step 2.** Install Ultralytics along with dependencies

```sh
pip install ultralytics
```

- **Step 3.** On Roboflow, inside your project, go to **Versions**, select **Export Dataset**, select **Format** as **YOLOv8**, choose **download zip to computer** and click **Continue**

![YOLOv8 training progress chart for step 42](https://files.seeedstudio.com/wiki/YOLOV8-TRT/42.jpg)

- **Step 4.** Extract the downloaded zip file
- **Step 5.** Execute the following to start training. Here you need to replace **path_to_yaml** with the .yaml file location which is inside the extracted zip file before

```sh
yolo train data=<path_to_yaml> model=yolov8s.pt epochs=100 imgsz=640 batch=-1
```

> **NOTE**: Here the image size is set to 640x640. We use batch-size as -1 because that will automatically determine the best batch size. You can also change epoch according to your preference. Here you can change the pre-trained model to any detect, segment, classify, pose model.

After the training is done, you will see an output as follows:

![YOLOv8 training progress chart for step 43](https://files.seeedstudio.com/wiki/YOLOV8-TRT/43.png)

- **Step 6.** Under **runs/detect/train/weights**, you will see a file called **best.pt**. This is the generated model from training. Download this file and copy to your Jetson device because this is the model we are going to use later for inferencing on the Jetson device.

![YOLOv8 training progress chart for step 44](https://files.seeedstudio.com/wiki/YOLOV8-TRT/44.png)

Now you can use this downloaded model with the tasks that we have explained in this wiki before. You just need to replace the model file with your model.

For example:

```text
yolo detect predict model=<your_model.pt> source='0' show=True
```

---

## Performance Benchmarks

### Preparation

We have done performance benchmarks for all computer vision tasks supported by YOLOv8 running on reComputer J4012/ reComputer Industrial J4012 powered by NVIDIA Jetson Orin NX 16GB module.

Included in the samples directory is a command-line wrapper tool called [trtexec](https://docs.nvidia.com/deeplearning/tensorrt/developer-guide/index.html#trtexec). trtexec is a tool to use TensorRT without having to develop your own application. The trtexec tool has three main purposes:

- Benchmarking networks on random or user-provided input data.
- Generating serialized engines from models.
- Generating a serialized timing cache from the builder.

Here we can use trtexec tool to quickly benchmark the models with different parameter. But first of all, you need to have an onnx model and we can genrate this onnx model by using ultralytics yolov8.

- **Step 1.** Build ONNX using:

```sh
yolo mode=export model=yolov8s.pt format=onnx
```

- **Step 2.** Build engine file using trtexec as follows:

```sh
cd /usr/src/tensorrt/bin
./trtexec --onnx=<path_to_onnx_file> --saveEngine=<path_to_save_engine_file>
```

For example:

```sh
./trtexec --onnx=/home/nvidia/yolov8s.onnx --saveEngine=/home/nvidia/yolov8s.engine
```

This will output performance results as follows along with a generated .engine file. By default it will convert ONNX to an TensorRT optimized file in FP32 precision and you can see the output as follows

 ![Preparation screenshot for YOLOv8 TensorRT deployment](https://files.seeedstudio.com/wiki/YOLOV8-TRT/46.jpg)

If you want **FP16** precision which offers better performance than **FP32**, you can execute the above command as follows

```sh
./trtexec --onnx=/home/nvidia/yolov8s.onnx --fp16 --saveEngine=/home/nvidia/yolov8s.engine
```

However, if you want **INT8** precision which offers better performance than **FP16**, you can execute the above command as follows

```sh
./trtexec --onnx=/home/nvidia/yolov8s.onnx --int8 --saveEngine=/home/nvidia/yolov8s.engine
```

### Results

Below we summarize the results that we get from all the four computer vision tasks running on reComputer J4012/ reComputer Industrial J4012.

 ![TensorRT inference results for YOLOv8 deployment](https://files.seeedstudio.com/wiki/YOLOV8-TRT/45.png)

## Bonus Demo: Exercise Detector and Counter with YOLOv8

We have built a pose estimation demo application for exercise detection and counting with YOLOv8 using YOLOv8-Pose model. You can check the project [here](https://github.com/yuyoujiang/Exercise-Counter-with-YOLOv8-on-NVIDIA-Jetson) to learn more about this demo and deploy on your own Jetson device!

 ![Exercise detector and counter demo output using YOLOv8](https://files.seeedstudio.com/wiki/YOLOV8-TRT/9.gif)

## Manual Set Up of YOLOv8 for NVIDIA Jetson

If the one-line script we mentioned before has some errors, you can go through the below steps one-by-one to prepare the Jetson device with YOLOv8.

### Install Ultralytics Package

- **Step 1.** Access the terminal of Jetson device, install pip and upgrade it

```sh
sudo apt update
sudo apt install -y python3-pip -y
pip3 install --upgrade pip
```

- **Step 2.** Install Ultralytics package

```sh
pip3 install ultralytics
```

- **Step 3.** Upgrade numpy version to latest

```sh
pip3 install numpy -U
```

- **Step 4.** Reboot the device

```sh
sudo reboot
```

### Uninstall Torch and Torchvision

The above ultralytics installation will install Torch and Torchvision. However, these 2 packages installed via pip are not compatible to run on Jetson platform wwhich is based on **ARM aarch64 architecture**. Therefore we need to manually install pre-built PyTorch pip wheel and compile/ install Torchvision from source.

```sh
pip3 uninstall torch torchvision
```

### Install PyTorch and Torchvision

Visit [this page](https://forums.developer.nvidia.com/t/pytorch-for-jetson) to access all the PyTorch and Torchvision links.

Here are some of the versions supported by JetPack 5.0 and above.

**PyTorch v2.0.0**

Supported by JetPack 5.1 (L4T R35.2.1) / JetPack 5.1.1 (L4T R35.3.1) with Python 3.8

**file_name:** torch-2.0.0+nv23.05-cp38-cp38-linux_aarch64.whl **URL:** [https://nvidia.box.com/shared/static/i8pukc49h3lhak4kkn67tg9j4goqm0m7.whl](https://nvidia.box.com/shared/static/i8pukc49h3lhak4kkn67tg9j4goqm0m7.whl)

**PyTorch v1.13.0**

Supported by JetPack 5.0 (L4T R34.1) / JetPack 5.0.2 (L4T R35.1) / JetPack 5.1 (L4T R35.2.1) / JetPack 5.1.1 (L4T R35.3.1) with Python 3.8

**file_name:** torch-1.13.0a0+d0d6b1f2.nv22.10-cp38-cp38-linux_aarch64.whl **URL:** [https://developer.download.nvidia.com/compute/redist/jp/v502/pytorch/torch-1.13.0a0+d0d6b1f2.nv22.10-cp38-cp38-linux_aarch64.whl](https://developer.download.nvidia.com/compute/redist/jp/v502/pytorch/torch-1.13.0a0+d0d6b1f2.nv22.10-cp38-cp38-linux_aarch64.whl)

- **Step 1.** Install torch according to your JetPack version in the following format pip3

```sh
wget <URL> -O <file_name>
pip3 install <file_name>
```

For example, here we are running **JP5.1.1** and therefore we choose **PyTorch v2.0.0**

```sh
sudo apt-get install -y libopenblas-base libopenmpi-dev
wget https://nvidia.box.com/shared/static/i8pukc49h3lhak4kkn67tg9j4goqm0m7.whl -O torch-2.0.0+nv23.05-cp38-cp38-linux_aarch64.whl
pip3 install torch-2.0.0+nv23.05-cp38-cp38-linux_aarch64.whl
```

- **Step 2.** Install torchvision depending on the version of PyTorch that you have installed. For example, we chose PyTorch v2.0.0, which means, we need to choose Torchvision v0.15.2

```sh
sudo apt install -y libjpeg-dev zlib1g-dev
git clone https://github.com/pytorch/vision torchvision
cd torchvision
git checkout v0.15.2
python3 setup.py install --user
```

Here is a list of the corresponding torchvision version that you need to install according to the PyTorch version:

- PyTorch v2.0.0 - torchvision v0.15
- PyTorch v1.13.0 - torchvision v0.14

If you want a more detailed list, please check [this link](https://github.com/pytorch/vision).

### Install ONNX and Downgrade Numpy

This is only needed if you want to convert the PyTorch models to TensorRT

- **Step 1.** Install ONNX which is a requirement

```sh
pip3 install onnx
```

- **Step 2.** Downgrade to lower version of Numpy to fix an error

```sh
pip3 install numpy==1.20.3
```

## Resources

- [YOLOv8 documentation](https://docs.ultralytics.com)
- [Roboflow documentation](https://docs.roboflow.com)
- [TensorRT documentation](https://docs.nvidia.com/deeplearning/tensorrt/developer-guide/index.html)

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
