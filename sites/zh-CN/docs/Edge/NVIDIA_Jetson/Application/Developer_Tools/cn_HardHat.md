---
description: 安全帽检测 - 使用 Edge Impulse 在 NVIDIA Jetson 上进行数据标注、AI 模型训练和 AI 模型部署
title: 使用 Edge Impulse 在 Jetson 上进行安全帽检测
tags:
  - 数据标注
  - AI 模型训练
  - AI 模型部署
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /HardHat
sku: 110061402,110061483
last_update:
  date: 01/04/2023
  author: Bill
createdAt: '2025-05-30'
updatedAt: '2026-01-07'
url: https://wiki.seeedstudio.com/cn/HardHat/
---

# 基于 Edge Impulse 的安全帽检测

<iframe width={560} height={315} src="https://www.youtube.com/embed/e5pZdJhoeqM" title="YouTube video player" frameBorder={0} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />

## 介绍

在工业或建筑工地等工作环境中，安全帽是必需的，对于保护人们的头部免受坠落物体、与其他物体碰撞、碎片、雨水和电击造成的伤害至关重要。它提高了安全性，但有时人们在个人和工业层面都低估了其重要性。因此，基于视频的监控来检测安全帽可以成为这一安全问题的优化解决方案。

因此，感谢 Louis Moreau 和 Mihajlo Raljic，我们提供了这个基础项目，我们将训练一个嵌入式机器学习模型来检测安全帽并将其部署到 **Jetson Nano**。**Jetson NX** 和 **Jetson AGX** 都受支持。

<div align="center"><img width="auto" src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonedge.png" alt="Jetson Edge Impulse 入门封面图" /></div>

## 入门指南

Edge Impulse 使开发者能够通过嵌入式机器学习创建下一代智能设备解决方案。边缘机器学习将使今天由于成本、带宽或功耗限制而被丢弃的 99% 传感器数据得到有价值的利用。在这里，我们将应用 Edge Impulse 来训练嵌入式机器学习模型。

### 硬件

**所需硬件**

在这个项目中，所需的设备如下所示：

- NVIDIA Jetson Nano 或 [NVIDIA Xavier NX](https://www.seeedstudio.com/Jetson-SUB-Mini-PC-Blue-p-5212.html) 或 [NVIDIA Xavier AGX](https://www.seeedstudio.com/Jetson-Xavier-AGX-H01-Kit-p-5283.html)
- PC
- USB 摄像头
- HDMI 显示屏

**硬件设置**

PC 和 NVIDIA Jetson Nano 都应该通电并连接到互联网。建议将 NVIDIA Jetson Nano 设置为 PC。

<div align="center"><img width={650} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/Jetsongsa.jpg" alt="带摄像头和电源连接的 Jetson Nano 硬件套件" /></div>

### 软件

- [Edge Impusle](https://www.edgeimpulse.com)
- 适用于 NVIDIA Jetson Nano 的 [Ubuntu 系统](https://www.linux.org/pages/download/)

在这里，我们将训练一个嵌入式机器学习模型来检测安全帽。有几种方法可以实现这一点。

### 准备工作

在开始我们的项目之前，需要先完成一些准备工作。

- **步骤 1**. 打开 [Edge Impulse 网站](https://studio.edgeimpulse.com/login?next=%2Fstudio%2Fselect-project%3Fautoredirect%3D1)，并注册一个账户。

<div align="center"><img width={300} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsongs.png" alt="Jetson Nano 的 Edge Impulse 准备清单" /></div>

- **步骤 2**. 点击"Create new project"并输入项目名称。

<div align="center"><img width={300} src="https://files.seeedstudio.com/wiki/Alots/Alots2.png" alt="为 Edge Impulse 准备的大量示例图像或数据点" /></div>

在这里我们输入"Hard hat detection"。

<div align="center"><img width={500} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsongs1.png" alt="已连接到 Edge Impulse CLI 终端的 Jetson Nano" /></div>

- **步骤 3**. 我们将训练一个嵌入式机器学习模型来检测安全帽，因此在这里应该选择"image"选项。

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsongs2.png" alt="Jetson Nano 的 Edge Impulse 项目创建界面" /></div>

- **步骤 4**. 将配置设置为"Classify multiple objects (object detection)"。

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsongs3.png" alt="Edge Impulse 数据采集配置" /></div>

现在我们可以开始项目了。

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsongs4.png" alt="Jetson Nano Edge Impulse 样本采集设置" /></div>

## 安全帽检测机器学习模型训练

### 基于输入公共数据集的机器学习模型训练

Edge Impulse 提供了多种收集数据的方式。首先我们将把公共数据上传到网站并尝试开发一个嵌入式机器学习模型。

- **步骤 1**. 在左侧栏选择"Data acauistion"页面并收集数据。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup.png" alt="Edge Impulse 公共数据集导入界面" /></div>

- **步骤 2**. 从 [Flickr-Faces-HQ Dataset Github](https://github.com/NVlabs/ffhq-dataset) 选择并下载数据集。

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup1.png" alt="为 Jetson Nano 模型选择公共数据集" /></div>

在"Data acquisition"页面点击"upload data"按钮并上传下载的数据集。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup2.png" alt="Edge Impulse 中公共数据集的上传进度" /></div>

可以选择将现有数据以数据采集格式（CBOR、JSON、CSV）或 WAV、JPG 或 PNG 文件的形式上传到项目中。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsongs2b.png" alt="Edge Impulse 中列出的公共数据集样本" /></div>

- **步骤 3**. 上传完成后，收集的数据将填充标记的图像。点击页面左侧的"Impulse desigh"继续。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup3.png" alt="公共数据集的信号处理配置" /></div>

- **步骤 4**. 选择合适的图像处理块和图像学习块并保存脉冲。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup5.png" alt="公共数据集的模型架构设置" /></div>

- **步骤 5**. 点击页面左侧的"image"。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup6.png" alt="公开数据集模型的训练进度" /></div>

配置为"GRB"并点击"Save Parameters"，页面将自动跳转到"Generate features"站点。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup7a.png" alt="公共数据集模型的准确率与损失曲线" /></div>

然后我们就能够生成特征。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup8a.png" alt="公共数据集模型的性能指标" /></div>

- **步骤 6**. 当显示"Job completed"时，点击页面左侧的"Object detection"。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup9.png" alt="公共数据集的 Edge Impulse 优化报告" /></div>

点击"start training"让 Edge Impulse 基于生成的特征训练模型。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup10.png" alt="公共数据集模型的部署选项" /></div>

- **步骤 7**. 一旦显示"job done"，点击"Model testing"检查模型的工作效果。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup11.png" alt="Jetson Nano 部署包下载" /></div>

### 基于自定义 PC 摄像头数据集的机器学习模型训练

Edge Impulse 提供了多种收集数据的方式。这里我们将自定义自己的图像，并通过 PC 摄像头拍摄图片将它们上传到网站。

- **步骤 1**. 停留在"Dashboard"页面，然后点击"LET'S COLLECT SOME DATA"。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonpc.png" alt="Edge Impulse 自定义 PC 摄像头数据集设置" /></div>

有多个选项可以选择来收集数据，这里我们使用计算机来进行。

<div align="center"><img width={500} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonpc1.png" alt="已连接用于 Edge Impulse 数据采集的 PC 摄像头" /></div>

- **步骤 2**. 稍等片刻，页面将显示已连接到计算机。点击"Collecting images?"然后"Give access to the camera"。

<div align="center"><img width={300} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonpc2.png" alt="使用 PC 摄像头采集自定义图像" /></div>

- **步骤 3**. 点击"Capture"拍摄自己或他人的照片。图像数据需要在该部分标记为"Hard Hat"和"Head"。为了快速标记图片，强烈建议在进行下一个类别之前完成一个类别的数据采集，即建议先完成"Hard Hat"图片的拍摄，然后再进行"Head"图片的拍摄。

<div align="center"><img width={300} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonpc3a.png" alt="自定义 PC 摄像头数据集上传摘要" /></div>

拍摄的图片将自动存储在"Data acquistion"中。为了训练模型的更好性能，强烈建议收集尽可能多的图片，并在不同类别中收集相同数量的数据。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonpc4.png" alt="标注自定义 PC 摄像头图像" /></div>

- **步骤 4**. 点击"Labeling queue"通过在图片上用方框圈出头部来标记数据。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonpc5.png" alt="自定义 PC 摄像头数据集的信号处理" /></div>

使用鼠标在对象周围拖拽一个框来添加标签。然后点击 Save labels 进入下一项。

<div align="center"><img width={300} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonpc6.png" alt="训练自定义 PC 相机数据集模型" /></div>

将标签设置为"Head"和"Hard Hat"并填写对话框。请确保方框框住人头部区域。

<div align="center"><img width={300} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonpc7.png" alt="自定义 PC 摄像头模型性能指标" /></div>

- **步骤 5**. 当数据已被标记后，点击"Save labels"移动到"Impulse design"

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonpc8a.png" alt="自定义 PC 摄像头模型的优化报告" /></div>

- **步骤 6**. 选择合适的图像处理块和图像学习块并保存脉冲。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup5.png" alt="自定义 PC 摄像头模型的部署界面" /></div>

- **步骤 7**. 点击页面左侧的"image"。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup6.png" alt="用于自定义数据集的 Edge Impulse PC 摄像头数据集上传界面" /></div>

配置为"GRB"并点击"保存参数"，页面将自动跳转到"生成特征"站点。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup7a.png" alt="用于自定义 PC 摄像头数据集的 Edge Impulse impulse 设计页面" /></div>

然后我们就能够生成特征了。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup8a.png" alt="PC 摄像头数据集的 Edge Impulse 特征提取设置" /></div>

- **步骤 8**. 当显示"作业完成"时，点击页面左侧的"目标检测"。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup9.png" alt="自定义 PC 摄像头数据集的 Edge Impulse 模型训练页面" /></div>

点击"开始训练"，让Edge Impulse基于生成的特征训练模型。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup10.png" alt="自定义 PC 摄像头数据集的 Edge Impulse 训练进度" /></div>

- **步骤 9**. 一旦显示"作业完成"，点击"模型测试"来检查模型的工作效果。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup11.png" alt="PC 摄像头数据集的 Edge Impulse 模型性能指标" /></div>

### 基于定制化NVIDIA Jetson相机数据集的机器学习模型训练

Edge Impulse提供了多种数据收集方式。这里我们将定制自己的图像，并通过连接到Nvidia Jetson Nano的相机拍摄图片，将它们上传到网站。

- **步骤 1**. 根据硬件，设置[NVIDIA Jetson Nano开发者套件](https://developer.nvidia.com/embedded/learn/get-started-jetson-nano-devkit#write)或[NVIDIA Jetson Nano 2GB开发者套件](https://developer.nvidia.com/embedded/learn/get-started-jetson-nano-2gb-devkit#write)以连接外部显示器和键盘。为Jetson Nano连接屏幕显示器。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/Jetsonnano.png" alt="Edge Impulse 数据采集页面上的 Jetson 摄像头实时预览" /></div>

- **步骤 2**. 确保您的Jetson Nano已连接到互联网，并在Edge Impulse中设置设备。

您可以使用以下命令检查网络：

```cpp
ping -c 3 www.google.com
```
如果网络运行正常，结果应该是这样的：

```cpp
3 packets transmitted, 3 received, 0% packet loss, time 2003ms
```

使用以下命令开始运行设置：

```cpp
edge-impulse-linux
```

然后网站将请求 Edge Impulse 账户。

<div align="center"><img width={500} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonnanoa.png" alt="用于数据集的 Edge Impulse Jetson 摄像头配置对话框" /></div>

显示如下内容意味着连接已完成。我们在 Edge Impulse 中保存的所有项目都是可选择的。

<div align="center"><img width={500} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonnano1a.png" alt="数据采集后的 Edge Impulse Jetson 摄像头样本列表" /></div>

我们正在拍摄照片，所以这里我们需要选择我们的 USB 摄像头来应用到网站中。

<div align="center"><img width={500} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonnano2a.png" alt="用于 NVIDIA Jetson 摄像头数据集的 Edge Impulse 上传对话框" /></div>

为我们想要连接到网站的设备命名

<div align="center"><img width={500} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonnano3a.png" alt="用于 Jetson 摄像头数据集的 Edge Impulse impulse 设计页面" /></div>

可以清楚地看到设备 Jetson Nano 现在已连接到项目。

<div align="center"><img width={500} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonnano4a.png" alt="Jetson 摄像头数据集的 Edge Impulse 模型训练设置" /></div>

- **步骤 3**. 返回到 Edge Impulse 页面并选择"Devices"列。连接的 Jetson Nano 显示如下：

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonnano5.png" alt="Jetson 摄像头数据集的 Edge Impulse 模型训练进度" /></div>

- **步骤 4**. 选择我们连接到 Edge Impulse 的设备并移动到"Data acquisation"页面。点击"Capture"来拍摄您自己或其他人的照片。图像数据需要在该部分中标记为"Hard Hat"和"Head"。为了快速标记图片，强烈建议在移动到下一个类别之前完成一个类别的数据采集，即建议先完成"Hard Hat"图片的拍摄，然后再移动到"Head"图片的拍摄。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonpc4.png" alt="用于 Jetson 训练的 Edge Impulse PC 摄像头数据集页面" /></div>

拍摄的图片将自动存储在"Data acquistion"中。为了训练模型获得更好的性能，强烈建议收集尽可能多的图片，并在不同类别中收集相同数量的数据。

- **步骤 5**. 当数据收集完成后，移动到"Impulse design"

- **步骤 6**. 选择合适的处理图像块和图像学习块并保存脉冲。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup5.png" alt="Edge Impulse Jetson 摄像头数据集上传步骤 5" /></div>

- **步骤 7**. 点击页面左侧的"image"。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup6.png" alt="Edge Impulse Jetson 摄像头数据集上传步骤 6" /></div>

配置为"GRB"并点击"Save Parameters"，页面将自动转到"Generate features"站点。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup7a.png" alt="Edge Impulse Jetson 摄像头数据集上传步骤 7" /></div>

然后我们就能够生成特征。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup8a.png" alt="Edge Impulse Jetson 摄像头数据集上传步骤 8" /></div>

- **步骤 8**. 当显示"Job completed"时，点击页面左侧的"Object detection"。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup9.png" alt="Edge Impulse Jetson 摄像头数据集上传步骤 9" /></div>

点击"start training"并让 Edge Impulse 基于生成的特征训练模型。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup10.png" alt="Edge Impulse Jetson 摄像头数据集上传步骤 10" /></div>

- **步骤 9**. 一旦显示"job done"，点击"Model testing"来检查模型的工作情况。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonup11.png" alt="Edge Impulse Jetson 摄像头数据集上传步骤 11" /></div>

建议混合使用我们上面提供的方法并检查每个模型的性能，看看哪一个更好。

## 将 ML 模型部署到 Jetson Nano

现在我们将把训练好的 ML 模型部署到 Jetson Nano 中，并应用代码使其运行。

### 通过 Edge Impulse Linux CLI 部署 ML 模型

- **步骤 1**. 根据硬件，设置 [NVIDIA Jetson Nano Developer Kit](https://developer.nvidia.com/embedded/learn/get-started-jetson-nano-devkit#write) 或 [NVIDIA Jetson Nano 2GB Developer Kit](https://developer.nvidia.com/embedded/learn/get-started-jetson-nano-2gb-devkit#write) 以连接外部显示器和键盘。为 Jetson Nano 连接屏幕显示器。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/Jetsonnano.png" alt="带有适用于 Jetson 的 Linux CLI 选项的 Edge Impulse 部署页面" /></div>

- **步骤 2**. 确保您的 Jetson Nano 已连接到互联网，并在 Edge Impulse 中设置设备。

!!!Note 如果您已经在"基于自定义 NVIDIA Jetson 相机数据集的 ML 模型训练"部分中将 Jetson Nano 与 Edge Impulse 连接，则可以跳过此步骤。

您可以使用以下命令检查网络连接：

```cpp
ping -c 3 www.google.com
```
如果网络运行正常，结果应该是这样的：

```cpp
3 packets transmitted, 3 received, 0% packet loss, time 2003ms
```

使用以下命令开始运行设置：

```cpp
edge-impulse-linux
```

网站将请求 Edge Impulse 账户。

<div align="center"><img width={500} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonnanoa.png" alt="Jetson 终端上显示的 Edge Impulse Linux CLI 安装命令" /></div>

显示如下内容意味着连接已完成。我们在 Edge Impulse 中保存的所有项目都是可选择的。

<div align="center"><img width={500} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonnano1a.png" alt="Jetson 终端上显示的 Edge Impulse CLI 项目下载命令" /></div>

我们正在拍摄照片，所以这里我们需要选择我们的 USB 摄像头来应用到网站中。

<div align="center"><img width={500} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonnano2a.png" alt="用于 Jetson 模型的 Edge Impulse Linux CLI 构建选项对话框" /></div>

为我们想要连接到网站的设备命名

<div align="center"><img width={500} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonnano3a.png" alt="在 Jetson 上安装 Edge Impulse CLI 的终端输出" /></div>

可以清楚地看到设备 Jetson Nano 现在已连接到项目。

<div align="center"><img width={500} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonnano4a.png" alt="在 Jetson 上构建 Edge Impulse 模型的终端输出" /></div>

- **步骤 3**. 通过以下代码将 ML 模型下载到 Jetson Nano。

```cpp
edge-impulse-linux-runner
```

<div align="center"><img width={500} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsondeploy.png" alt="Jetson 终端上的 Edge Impulse Linux CLI 部署命令" /></div>

成功连接如下所示，模型将自动激活。

<div align="center"><img width={500} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsondeploy1.png" alt="在 Jetson 上运行 Edge Impulse 推理命令的终端" /></div>

- **步骤 4**. 复制显示的地址并用浏览器打开。

<div align="center"><img width={500} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsondeploy2.png" alt="显示 Jetson 上 Edge Impulse 分类结果的终端输出" /></div>

检测结果将在浏览器中显示。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsondeploy3a.png" alt="通过 Linux CLI 在 Jetson 上部署 Edge Impulse 模型的终端命令" /></div>

数据输出结果如下所示：

<div align="center"><img width={500} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsondeploy4.png" alt="CLI 输出显示 Edge Impulse 模型已成功部署到 Jetson" /></div>

### 通过 Linux Python SDK 部署 ML 模型

在这个项目中，我们将应用模型通过显示"禁止进入"和"欢迎"来在屏幕上显示安全帽检测结果。Edge Impulse 提供了一个库，使得在 Linux 机器上使用 Python 运行 ML 模型和传感器数据收集成为可能。该 SDK 是开源的，托管在 [GitHub](https://github.com/edgeimpulse/linux-sdk-python) 上。您也可以尝试我们已经设置好的[镜像](https://github.com/Zachay-NAU/Hard-Hat-Detectation)。

- **步骤 1**. 为 Linux 安装最新版本的 [Python 3](https://www.python.org/downloads/)（>=3.7）。

- **步骤 2**. 使用以下命令安装 Linux Python SDK：

```cpp
sudo apt-get install libatlas-base-dev libportaudio2 libportaudiocpp0 portaudio19-dev
```

<div align="center"><img width={500} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonsdk.png" alt="在 Jetson 上设置 Edge Impulse 模型的 Linux Python SDK 命令" /></div>

```cpp
pip3 install edge_impulse_linux
```

<div align="center"><img width={500} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonsdk1.png" alt="终端正在安装用于 Jetson 部署的 Edge Impulse Python SDK 软件包" /></div>

- **步骤 3**. 使用以下命令安装 [Edge Impulse for Linux CLI](https://docs.edgeimpulse.com/docs/edge-impulse-for-linux)：

```cpp
sudo apt install python3.7-dev
```

<div align="center"><img width={500} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonsdk2.png" alt="通过 Linux SDK 加载 Edge Impulse 模型的 Python 代码片段" /></div>

```cpp
wget -q -0 - https://cdn.edgeimpulse.com/firmware/linux/jetson.sh | bash
```

<div align="center"><img width={500} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonsdk3.png" alt="使用 Edge Impulse SDK 运行 Python 推理脚本的终端" /></div>

- **步骤 4**. 通过以下命令将 ML 模型下载到 Jetson Nano：

```cpp
edge-impulse-linux-runner --download modelfile.eim
```

<div align="center"><img width={500} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonsdk5.png" alt="显示模型推理结果的 Edge Impulse Linux SDK 示例输出" /></div>

如果这是 Jetson Nano 和 Edge Impulse 之间的首次连接，网站将要求您的 Edge Impulse 账户信息来登录。

<div align="center"><img width={500} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonsdk4.png" alt="使用 Edge Impulse 模型对输入进行分类的 Python SDK API 示例" /></div>

!!!Note 这会将文件下载到 modelfile.eim 中，如果您想切换项目，可以通过添加 '--clean' 来完成。

- **步骤 5**. 运行 [hardhat_detectation.py](https://files.seeedstudio.com/wiki/2.23jetsonedge/hardhat_detectation.py) 以使用以下命令应用 ML 模型。代码可能需要一个外部[文件](https://files.seeedstudio.com/wiki/2.23jetsonedge/device_patches.py)。

```cpp
python3 hardhat_detectation.py /home/jetson-nano/modelfile.eim
```

<div align="center"><img width={500} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/jetsonsdk8.png" alt="Jetson 上 Edge Impulse Python SDK 推理的终端输出" /></div>

- **步骤 6**. 结果应该看起来与这些相似：

<div align="center"><img width={500} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/nvresult.png" alt="Edge Impulse Python SDK 输出的 NVIDIA Jetson 推理结果" /></div>

<div align="center"><img width={500} src="https://files.seeedstudio.com/wiki/2.23jetsonedge/nvresult1.png" alt="在 Jetson 终端中显示的详细 Edge Impulse 推理结果" /></div>

或者它可以是一个图像，在5分钟内为PPE检测管道部署您的ML应用程序？请继续关注我们！

## 技术支持与产品讨论

感谢您选择我们的产品！我们在这里为您提供不同的支持，以确保您使用我们产品的体验尽可能顺畅。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a> 
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a> 
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>

