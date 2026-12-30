---
description: 本指南介绍如何安装 Reticulous，以便使用 Seeed Studio L2 Pro 连接到 Reticulum 网状网络。
title: Reticulous 入门指南
keywords:
  - reticulum
  - L2 Pro
  - reticulous
  - 网状网络
  - 网络协议栈
  - LoRa 网状网络
  - 传输方式无关
image: https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/reticulum-nodes.png
slug: /reticulum_l2_pro_reticulous
sku: 100029766
sidebar_position: 1
last_update:
  date: 11/27/2026
  author: Michelle Huang
createdAt: '2026-11-27'
updatedAt: '2026-11-27'
url: https://wiki.seeedstudio.com/cn/reticulum_l2_pro_reticulous/
---

# 在 L2 Pro 上使用 Reticulous 运行 Reticulum

## 什么是 Reticulum？

[Reticulum](https://reticulum.network/) 是一个与传输方式无关的网状_网络协议栈_：借助 Reticulum，节点可以通过 LoRa、Wi-Fi、蓝牙 BLE 以及任何其他可用的无线电方式（FM、AM、UHF 等）互连。

L2 Pro 和运行 Reticulum 的笔记本电脑可以直接相互发送消息。每台设备都是一个 Reticulum 节点。传输节点是可选的，它是一种同时为其他节点转发流量的 Reticulum 节点。

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/reticulum-nodes.png" alt="An L2 Pro and a laptop communicate directly. An optional transport node forwards traffic to another Reticulum node." style={{width:900, height:'auto'}}/>
</div>

Reticulum 也不同于以往仅使用 LoRa 的网状网络方案，因为它是一个完整的_网络协议栈_，而不仅仅是消息传递协议。可以在 Reticulum 本身_之上_不受限制地构建和使用协议及应用程序。Reticulum 确实为网状网络、通信以及_后互联网_组网带来了一种全新的[理念](https://reticulum.network/manual/zen.html)。

Reticulum 网络协议栈（RNS）拥有无数可能性，目前才刚刚开始得到探索。它的[文档](https://reticulum.network/manual/index.html)内容详尽，是希望深入了解并基于它进行开发的用户的入门之处。 

任何想要探索 Reticulum 的人都可以使用运行任意操作系统的计算机。一个不错的起点是使用包管理器（apt、pip、pipx）轻松安装基础的 _reticulum_ 软件包，以及基于终端的配套应用 _nomadnet_ 或图形程序 _sideband_。有些人可能更喜欢更现代、更集成的 Reticulum 连接方式，例如 [ratspeak](https://ratspeak.org/) 或 [meshchatX](https://meshchatx.com/)。许多此类应用程序可让手机和计算机通过本地 Wi-Fi 或互联网等方式连接到 Reticulum 网络。

## Reticulous

[Reticulous](https://reticulous.net/) 是一种简单、集成的 Reticulum 连接方式，几乎不需要任何预备技术知识。

Reticulous 是一套面向 ESP32 系列微控制器的完全集成套件，运行完整的 Reticulum 协议栈、图形化操作系统（包括网页界面）以及众多易用的应用程序，可通过 LoRa、蓝牙和 Wi-Fi 发送消息、浏览 nomadnet 页面、拨打语音电话、参加语音会议等。

Reticulous 主要由荷兰互联网先驱 Rop Gonggrijp 开发。它经过精心设计，完全使用大语言模型编程。

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/1_reticulous-website.png" style={{width:900, height:'auto'}}/>
</div>

### 在 L2 Pro 上安装 Reticulous


1. 使用支持 _WebSerial_ 的浏览器，例如基于 Chrome 的浏览器或高于 v.151 的 Firefox 版本。较早版本的 Firefox 需要安装 [WebSerial 扩展](https://addons.mozilla.org/en-US/firefox/addon/webserial-for-firefox/)。

2. 在浏览器中访问 [Reticulous 网站](https://reticulous.net)，点击 _"flashing"_ 和 [open flashmon](https://reticulous.net/flashmon/) 链接，或者直接访问 Reticulous 烧录应用程序 [flashmon](https://reticulous.net/flashmon/)。

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/2_reticulous-flashing.png" style={{width:600, height:'auto'}}/>
</div>

在 Flashmon 中，打开 _"Settings"_（齿轮图标），并将 _"Build"_ 设置为 _"dev"_。L2 Pro 可能尚无可用的稳定版本。

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/flashmon-settings-dev.png" alt="Flashmon Settings with Build set to dev" style={{width:300, height:'auto'}}/>
</div>

请始终使用最新的 Reticulous _dev_ 开发版本。它支持引入了破坏性变更的 Reticulum 1.6.2。较旧的 Reticulous 版本可能暂时无法连接到更广泛的 Reticulum 网络。

3. 确保设备已通过 USB 连接。根据浏览器和操作系统的不同，你可能需要通过不同方式授权浏览器_访问串口_。 

对于基于 Linux 的操作系统用户，必须通过执行以下命令将用户添加到 _dialout_ 组：

```
sudo adduser [name-of-your-user] dialout
``` 

提示：如果烧录失败，请检查 L2 Pro 是否处于 DFU 模式（屏幕应为黑色），并尝试使用 Firefox 进行对比。我们在换用串口驱动支持更完善的计算机后，成功使用 Edge 烧录了 L2 Pro。

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/2_L2-usb-connect.jpg" style={{width:600, height:'auto'}}/>
</div>

4. 必须将设备置于 DFU 模式才能进行烧录。按住位于设备右侧中部的_用户_（"U/B"）按钮，同时打开设备；如果设备已经开机，则按住该按钮的同时按下_复位_按钮。屏幕将变黑，此时设备已进入 DFU 模式，可以进行烧录。

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/3_reticulous-flashing-detecting.png" style={{width:600, height:'auto'}}/>
</div>

5. Reticulous Flashmon 应会检测到正确的设备型号并显示一个对话框。点击 _"Flash Reticulous to seeed-l2pro"_。

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/4_reticulous-flashing-in-progress.png" style={{width:600, height:'auto'}}/>
</div>

6. 等待烧录完成，设备随后将重新启动。


### 配置 Reticulous

烧录成功后，可以通过多种方式配置 Reticulous：

#### 通过屏幕上的初始设置应用

设备屏幕将提示你配置基本参数：连接 Wi-Fi 网络、为设备设置主密码以及输入一些 LoRa 参数。

#### 通过网页界面

Reticulous 的一个实用功能是其网页界面。用户可以通过网页浏览器控制 Reticulous 的所有功能，相比设备自带屏幕，操作更方便，显示空间也更大。它还可用于远程操作（例如安装在屋顶或阳台外壳中的 Xiao 等嵌入式设备），以及操作甚至没有屏幕或界面的设备（例如 Xiao）。

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/5_reticulous-webui-LXMF.png" style={{width:900, height:'auto'}}/>
</div>

启动后的前 10 分钟内，Reticulous 会创建一个名称以 _"reticulous"_ 开头的 Wi-Fi 网络。连接该网络，然后在网页浏览器中打开 https://reticulous.local（浏览器可能会提示证书问题，这是正常现象，继续连接即可）。

在这里，你将看到与设备本身相同的初始设置选项：主密码、Wi-Fi 配置、LoRa 参数等。 


#### 接口

Reticulum 中的一个关键概念是_接口_。由于 Reticulum 与传输方式无关，因此它可以通过任何可用方式连接。每个_接口_代表一种连接方式。正确配置后，Reticulum 将根据目标位置，通过所有接口无缝路由信息。当某个接口不可用时，流量将继续通过其余接口传输。

可以在 "settings" / "reticulum mesh" / "interfaces" 菜单中配置接口，接口有多种不同类型：

- _TCP_：一种通过互联网连接到 Reticulum 的接口。如果你想连接到更广泛的 Reticulum 网络，这是一个不错的起点。可在 [RNS 配方目录](https://directory.rns.recipes/)中查找用作 TCP 接口的地址。

- _auto_："auto" 接口使用可用的连接方式（Wi-Fi、蓝牙 BLE），自动连接到范围内已启用 "auto" 接口的其他设备。这是在本地网络中连接两台设备的最简单方式。

- _LoRa_：配置 LoRa 的共享设置，例如基础频率、带宽和扩频因子（SF），可使多台设备通过远距离连接在一起。这些设置必须根据当地法规、频率占用情况和具体需求，在本地达成共识。

- _Bluetooth_：启用后，设备可以连接到其他已启用蓝牙接口的设备。与 Wi-Fi 或 LoRa 相比，它的限制较多，但在某些情况下可能有用（例如，基于 nRF52 的设备没有蓝牙连接……）

- _rnode_：一种特殊类型的接口，可将支持 LoRa 的设备连接到不支持 LoRa 的另一台设备，为其提供 LoRa 功能（某种程度上类似于“LoRa 调制解调器”）。Reticulous 支持此功能，因此你的 L2 Pro 设备可以通过 USB 线缆或蓝牙连接，为笔记本电脑或手机提供 _rnode_ 接口，使其能够通过 LoRa 连接到 Reticulum。你可以使用 rnode 接口为设备（笔记本电脑、手机）提供连接，同时使用 Reticulous 的所有其他功能。 


### 使用 Reticulous

#### 通过网页界面

配置好 Wi-Fi 网络后，你可以返回 Wi-Fi 配置界面（进入 _"settings"_ 菜单，然后进入 _"wifi"_ 子菜单），查看 L2 Pro 的 IP 地址，并在连接到同一网络的计算机上的网页浏览器中输入该 IP 地址，以访问网页界面。

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/5_reticulous-touchscreenUI-wifi-settings.png" style={{width:300, height:'auto'}}/>
</div>

输入_主密码_后，你就可以在浏览器的窗口化环境中访问 Reticulous 的所有功能。

#### 在设备上使用触摸屏

Reticulous 提供类似手机的界面，其中包含一系列专用应用，用于在 Reticulum 网络上使用不同的协议。点击任意应用即可使用，并可随时按下 _user_ 按钮（位于设备右侧中部）返回_应用抽屉_。以下是几个应用示例：


<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/5_reticulous-touchscreenUI-main-menu.png" style={{width:300, height:'auto'}}/>
</div>


##### LXMF

LXMF（轻量级可扩展消息格式）是用于通过 Reticulum 发送加密消息的协议。输入对方的 LXMF 地址，或等待其目标地址在 LXMF 应用的 _"on the mesh"_ 部分中被通告并显示，然后即可开始聊天！

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/5_reticulous-touchscreenUI-LXMF.png" style={{width:300, height:'auto'}}/>
</div>


##### Nomadnet

Reticulum 上的一些节点是 Nomadnet 节点，它们使用 _Micron_ 标记语言提供非常简单的文本页面。使用 Nomadnet 应用手动输入此类页面的_目标地址_（例如，Reticulum 的作者 Mark Qvist 在 Aleph Rngit 页面上发布其主要源代码，该页面的目标地址为 "a8d24177d946de4f1f0a0fe1af9a1338"），或者等待一些目标地址作为_通告_出现在 Nomadnet 应用的 _on the mesh_ 部分中。

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/6_reticulous-webui-Nomadnet.png" alt="Nomad Browser displaying a chat room in the Reticulous web UI" style={{width:900, height:'auto'}} />
</div>

##### RRC

RRC 即 Reticulum 中继聊天，是一种类似于互联网早期 IRC 协议的协议，支持在聊天室中进行群聊。 

添加已知_中心节点_的目标地址（例如，广受欢迎的 _rnscommunity_ 中心节点的目标地址为 "28c7c1a68c735693aa8e6b8193ed44b2"），或等待某个中心节点的通告出现在应用的 _on the mesh_ 部分中，然后连接到该节点并选择一个聊天室加入，或创建自己的聊天室。


##### 可能性无限！

探索 Reticulous 套件中的许多其他应用，进一步了解 Reticulum 及其无限可能，加入拥有数千名用户的社区，与朋友发起本地公开聚会，见证后互联网网络的诞生！你或许还想为 Reticulum 开发自己的协议和应用……但这超出了本教程的范围。


### 连接到其他设备

要在本地连接到其他设备，或构建网状网络（无论其是否连接到 Reticulum 网络的其他部分），你需要确保以下事项：

1. 原版 Reticulum 软件非常精简且资源占用极低，可以在任何使用年限不足 20 年的计算机上运行。可以使用任何旧笔记本电脑、旧 Raspberry Pi 或其他单板计算机作为节点。任何手机也都可以。任何其他基于微控制器的设备，例如另一台 L2 Pro 或 Xiao，也都可以成为理想的 Reticulum 节点……

2. 在另一台设备上安装 Reticulum（如果是基于 ESP32 的设备，则安装 Reticulous）；

3. 在加入更大范围的 Reticulum 网络之前，先尝试在本地连接两台设备。在两台设备上启用 _"auto"_ 接口并打开 Wi-Fi 或蓝牙，或者在两台设备上使用相同的 LoRa 参数。你也可以通过互联的 Wi-Fi 网络连接设备，或在每台设备上使用 TCP 接口连接互联网。

4. 等待两台设备相互_通告_各自的_目标地址_，待另一台设备的目标地址出现在 "on the mesh" 列表中后，在其中一台设备的 LXMF 应用中点击该地址，即可开始聊天；

提示：Reticulum 网络栈依靠节点对其_目标地址_的_通告_进行路由，也依靠节点向其邻居发送_路径请求_，尝试查找通往特定目标地址的_路径_。要连接到另一台运行 Reticulum 的设备，请确保两台设备都已向各自的邻居_通告_其目标地址。通常，Reticulous 启动时会自动执行此操作，此后每 30 分钟执行一次。

## 技术支持与产品讨论

<p style={{textAlign: 'center'}}>
  <a href="https://www.facebook.com/groups/1755190828846458" target="_blank">
    <img 
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BannerQRCode_FBNew.jpg" 
      border="0" 
      style={{width: '90%', maxWidth: '800px', height: 'auto'}} 
    />
  </a>
</p>

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>