---
description: 汇总 Reachy Mini 有线版与无线版的常见问题，提供摄像头、麦克风、舵机、SSH 连接、应用安装和 Wi-Fi 网络的自我排查步骤。
title: Reachy Mini 常见问题与自我排查流程
slug: /reachymini_self_check
image: https://files.seeedstudio.com/wiki/robotics/Reachymini/funny/Reachy-mini-wake-up-companion.webp
keywords:
  - reachy mini
  - 常见问题
  - 故障排查
  - troubleshooting
sku: 100090917，100025004
last_update:
  date: 11/27/2026
  author: ZhuYuan
translation:
  skip: [en, ja, es, pt-BR]
createdAt: '2026-11-23'
updatedAt: '2026-11-23'
url: https://wiki.seeedstudio.com/cn/reachymini_self_check/
---
import SelfCheckTabs from '@site/src/components/robotics/RebotGraspingTabs';
import TabItem from '@theme/TabItem';
import styles from '@site/src/components/robotics/rebot-grasping-demo.module.css';

# Reachy Mini 常见问题与自我排查流程

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/funny/Reachy-mini-wake-up-companion.webp"
alt="Reachy Mini 桌面机器人"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

本文汇总 Reachy Mini 使用中的常见问题及排查步骤，适用于有线版和无线版。

## 选择排查类别

点击下方标签，查看对应的排查步骤或使用指南。

<div className={styles.page}>
<SelfCheckTabs defaultValue="camera" queryString="self-check">
<TabItem value="camera" label="1 · 摄像头排障">

## 一、摄像头排障

### 1.使用不了，检查接线正反，正确接线如下：

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini1.webp"
alt="摄像头正确接线方式"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 2.接线正常后仍然不行：

升级机器人固件和app版本到最新版本

app版本在进入应用时会有提示进行更新，机器人固件在进入app后的设置里面可以进行更新

### 3.更新后仍然不行：

**无线版：**

首先需要关掉app应用，防止app程序占用摄像头，而后ssh进入reachymini，再终端上输入reachyminios_check进行自检查看摄像头的日志输出是否正常

**有线版：**

用usb线将reachymini与电脑连接，此时需要关掉app应用，防止app程序占用摄像头，windows设置里面搜索相机看是否有reachymini的画面

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini2.webp"
alt="Windows 相机检查界面"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini3.webp"
alt="摄像头画面检查"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 4.完成以上排查后仍然不行则将1,2,3步骤截图，以及将机器人底部的SN码提供给技术人员进行补发

**涉及的sku:**

摄像头sku：114993030

摄像头线束sku：100093903

</TabItem>

<TabItem value="microphone" label="2 · 麦克风排障">

## 二、麦克风排障:

### 1.首先检查接线，如图所示此种接线是错误的，带有GND的面应该朝下

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini4.webp"
alt="麦克风错误接线示例，GND 面应朝下"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 2.接线正常后仍然不行：

升级机器人固件和app版本到最新版本

app版本在进入应用时会有提示进行更新，机器人固件在进入app后的设置里面可以进行更新

### 3.更新后仍然不行：

**无线版：**

首先需要关掉app应用，防止app程序占用摄像头，而后ssh进入reachymini，再终端上输入reachyminios_check进行自检查看麦克风的日志输出是否正常

**有线版：**

用usb线将reachymini与电脑连接，此时需要关掉app应用，防止app程序占用麦克风，windows设置里面搜索麦克风看是否有reachymini的画面

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini5.webp"
alt="Windows 麦克风设置界面"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini6.webp"
alt="麦克风输入检查"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 4.完成以上排查后仍然不行则将1,2,3步骤截图，以及将机器人底部的SN码提供给技术人员进行补发

**涉及的sku:**

麦克风sku：100018615

</TabItem>

<TabItem value="servo" label="3 · 舵机排障">

## 三、舵机排障：

### 1.首先检查舵机是否安装正确

参考

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini7.webp"
alt="舵机安装参考"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 2.确保舵机安装正确后重新刷写舵机的ID

#### 有线版reachymini:

先安装 Python 3.10 或更新的版本。

##### Windows PowerShell：

```powershell
git clone https://github.com/xiehuangbao888/Reachymini_Servo_Assistant.git
cd Reachymini_Servo_Assistant
python -m pip install -r requirements.txt
python web_tool.py --port 8767
```

##### macOS Terminal（推荐使用虚拟环境，避免系统 Python 的安装限制）：

```bash
git clone https://github.com/xiehuangbao888/Reachymini_Servo_Assistant.git
cd Reachymini_Servo_Assistant
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python web_tool.py --port 8767
```

启动后自动打开浏览器，输入地址为 [http://127.0.0.1:8767](http://127.0.0.1:8767)。

#### 无线版reachymini：

##### 1．电脑和机器人连接同一个 Wi-Fi，在 Windows PowerShell 执行：

```powershell
ssh pollen@reachymini的ip地址
```

输入密码root

##### 2. 登录reachymini的树莓派后，首次安装项目：

```bash
git clone https://github.com/xiehuangbao888/Reachymini_Servo_Assistant.git
cd Reachymini_Servo_Assistant

python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
```

##### 3．停止占用舵机串口的服务，再启动工具，否则无法扫描到舵机：

先托稳机器人头部，退出其他舵机调试程序，然后执行：

```bash
sudo systemctl stop reachy-mini-daemon.service

.venv/bin/python web_tool.py --no-browser --port 8767
```

##### 4. 在 Windows 上另开一个 PowerShell 窗口，执行，输入密码后终端会没有输出是正常的

```powershell
ssh -N -o ExitOnForwardFailure=yes -L 127.0.0.1:8767:127.0.0.1:8767 pollen@reachy的ip
```

**在 Windows 浏览器打开：**

http://localhost:8767

或

http://127.0.0.1:8767

##### 5.结束后终端输入

调试结束后，在运行工具的机器人终端按 `Ctrl+C` 停止工具，再执行：

```bash
sudo systemctl start reachy-mini-daemon.service
```

串口选择 /dev/ttyAMA3。

波特率选择 1,000,000

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini8.webp"
alt="舵机调试助手界面"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

</TabItem>

<TabItem value="ssh" label="4 · SSH 连接">

## 四、如何进行ssh连接到机器人内部：

### 1.用户名：pollen

密码：root

### 2.查询ip

reachymini的app上可以查询ip（以192.168开头）

### 3.reachymini和电脑应该连接在同一个wifi下，对于会使用ssh的直接在终端上ssh pollen@ip即可

对于不会使用ssh的可以下载https://www.xterminal.cn/

下载后，跳过注册，在右上角

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini9.webp"
alt="XTerminal 新建 SSH 连接入口"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

如图所示，点击保存后，按下连接，即可进入到reachymini的内部终端

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini10.webp"
alt="XTerminal SSH 连接配置"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 4.开启虚拟网卡会导致ssh无法连接

</TabItem>

<TabItem value="download" label="5 · 应用下载">

## 五、reachymini应用下载的链接

### 1.电脑版

最新版本选择相应的windows/macos/Linux进行安装:https://pollen-robotics.com/reachy-mini/download/

过往版本：https://github.com/pollen-robotics/reachy-mini-desktop-app/releases

### 2.手机版

（仅支持Wireless版本）

目前支持苹果系统和安卓系统

可分别在App Store和Google Play中进行下载https://pollen-robotics.com/reachy-mini/download/

手机版使用教程https://pollen-robotics.com/reachy-mini/blog/software-stack/

</TabItem>

<TabItem value="assembly" label="6 · 安装视频">

## 六、安装视频

**视频**

https://pollen-robotics.com/reachy-mini/getting-started/

**图文**

https://huggingface.co/spaces/pollen-robotics/Reachy_Mini_BETA_Assembly_Guide

</TabItem>

<TabItem value="wifi" label="7 · Wi-Fi 与热点">

## 七、无线版本的reachymini的wifi连接不上，reachymini的热点连接不上

### 1.如若连接校园网等公共网络、需要验证的网络是无法连接成功的，如若没有稳定的wifi，可以考虑使用个人手机热点进行连接

### 2.使用蓝牙进行连接，按下如图的按钮后重置网络信息

提示输入PIN码时

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini11.webp"
alt="蓝牙连接 PIN 码提示"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

点击此处进行重置网络

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini12.webp"
alt="重置 Reachy Mini 网络信息"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

而后机器人断电重启，app也需要同步重新打开

### 3.如若机器人连接上了wifi但是卡在最后一步进不去，使用蓝牙连接获取ip

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini13.webp"
alt="通过蓝牙获取机器人 IP 地址"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

此时获取到ip后可以回到主页进行ip登陆

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini14.webp"
alt="在主页通过 IP 地址连接机器人"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 4.重启机器人和app多尝试几次

</TabItem>

<TabItem value="usb" label="8 · USB 用途">

## 八、reachymini的usb作用

对于无线版reachymini：usb口可以扩展加入usb音箱等usb设备，无线版无法通过usb进行连接

有线版reachymini：usb口是reachymini和电脑连接的工具

</TabItem>

<TabItem value="tutorials" label="9 · 教程案例">

## 九、教程案例：

### 1.接入豆包等国产大模型，Home Assistant 集成，Reachy Mini 语音控制机械臂，Reachy Mini × XIAO 屏幕体感控制等开发教程可以参考seeed的wiki页面https://wiki.seeedstudio.com/cn/reachymini_getting_started/

### 2.huggingface官方教程：https://huggingface.co/docs/reachy_mini/index

</TabItem>

<TabItem value="huggingface" label="10 · Hugging Face 与更新">

## 十、huggingface登陆不进去，一做表情就会断连，无法在应用商店进行下载应用，更新不了app

需要科学上网，有线版本的reachymini只需要在电脑上进行科学上网，对于无线版的reachymini需要在reachymini内部科学上网

可以使用AI进行配置科学上网，将以下指令交给AI:

推荐使用codex，我需要配置reachymini内部的科学上网使得我可以使用reachymini的app应用，给我远程进入reachymini内部配置一下，用户名：pollen，密码：root，ip是(这个需要自我先进行查询)

</TabItem>

</SelfCheckTabs>
</div>
