---
description: "全面介绍 Seeed Studio Grove 模块化 4 针生态系统，涵盖 I2C、UART、数字和模拟引脚定义标准、3.3 V/5 V 兼容性、基础扩展板以及 400 多种模块。"
title: Grove 生态系统介绍
keywords:
  - Grove
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /Grove_System
last_update:
  date: 04/02/2026
  author: Matthew
createdAt: '2023-03-13'
updatedAt: '2026-04-02'
url: https://wiki.seeedstudio.com/cn/Grove_System/
---
<!-- ![](https://media-cdn.seeedstudio.com/media/wysiwyg/grove9b5a_.jpeg) -->

<div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/wysiwyg/grove9b5a_.jpeg" style={{width:1000, height:'auto'}}/></div>

## 目录

- [**什么是 Grove 生态系统？**](#jump1)
- [**Grove 生态系统中有什么？**](#jump2)
  - [**Grove 传感器**](#jump3)
  - [**Grove 网络模块**](#jump4)
  - [**Grove 配件**](#jump5)
  - [**支持 Grove 接口的开发板**](#jump6)
  - [**包含 Grove 模块和课程的套件**](#jump7)
  - [**共创计划 - Grove 模块**](#jump8)
  - [**Grove 线缆**](#jump9)
- [**Grove 项目**](#jump10)
- [**关于 Grove 生态系统的更多知识**](#jump11)
- [**Grove 资源**](#jump12)
- [**技术支持与产品讨论**](#jump13)

## <span id="jump1"> 什么是 Grove 生态系统？ </span>

Grove 是一个模块化、标准化连接器的原型系统。与使用跳线或焊接的系统相比，Grove 采用模块化积木式的方式，使真实电子电路的搭建变得简单。Grove 系统由一个基座单元和带有标准化连接器的各种模块组成。这些最初被称为“stems”和“twigs”，但这些名称已经逐步废弃。

基座单元通常是一个微处理器，可以轻松连接来自 Grove 模块的任何输入或输出。每个 Grove 模块通常只负责一个功能，例如一个简单的按钮，或更复杂的心率传感器。你并不一定需要基座单元才能连接其他 Grove 模块，你可以使用一根线缆（Grove 转 Pin Header 转接线）从树莓派或 Arduino 的引脚连接到 Grove 接口。

<!-- <div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/grove.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Grow Your Idea</font></span></strong>
    </a>
</div> -->

## <span id="jump2"> Grove 生态系统中有什么？ </span>

Grove 生态系统为原型制作和搭建电子系统提供了一种方便、易用的方法。其模块化特性、标准化连接器以及种类繁多的模块，使得无论是初学者还是有经验的创客，都可以快速组装并试验真实的电子电路。

### <span id="jump3"> Grove 传感器 </span>

Grove 生态系统提供了种类丰富的传感器，可以轻松集成到你的电子项目中。这些传感器针对特定功能设计，能够提供多种类型的输入数据。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/GroveSystem/images/grove_cover.png" style={{width:1000, height:'auto'}}/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="/cn/Grove_Sensor_Intro/" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📖 Wiki 平台</font></span></strong></a>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/grove" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ 购买</font></span></strong></a>
</div>

### <span id="jump4"> Grove 网络模块</span>

Grove 系统还包含网络模块，使你的项目具备通信和连接能力。这些模块可以让你的电子设备连接到不同的网络，例如 Wi-Fi、Bluetooth、LoRa、NFC 或其他标准协议。

借助 Grove 网络模块，你可以轻松为项目添加无线功能，实现数据传输、远程控制，或与其他设备以及互联网进行交互。

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="/cn/Grove_network_module_intro" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📖 Wiki 平台</font></span></strong></a>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/catalogsearch/result/?bazaar4_retailer-products%5BrefinementList%5D%5Bnetwork%5D%5B0%5D=Wi-Fi&bazaar4_retailer-products%5BrefinementList%5D%5Bnetwork%5D%5B1%5D=Bluetooth&bazaar4_retailer-products%5BrefinementList%5D%5Bnetwork%5D%5B2%5D=LoRa%2FLoRaWan&bazaar4_retailer-products%5BrefinementList%5D%5Bnetwork%5D%5B3%5D=Ethernet&q=Grove" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ 购买</font></span></strong></a>
</div>

### <span id="jump5"> Grove 配件 </span>

除了传感器和网络模块之外，Grove 生态系统还提供了多种配件，用来补充和增强你的电子项目。这些配件包括 LCD 显示屏、LED 点阵、电机驱动、继电器模块等组件。

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="/cn/Grove_Accessories_Intro" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📖 Wiki 平台</font></span></strong></a>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/catalogsearch/result/?bazaar4_retailer-products%5BrefinementList%5D%5Bproduct_category%5D%5B0%5D=Accessories&q=Grove" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ 购买</font></span></strong></a>
</div>

<!-- - [Grove Sensor](/cn/Grove_Sensor_Intro)
- [Grove Network Module](/cn/Grove_network_module_intro)
- [Grove Accessories](/cn/Grove_Accessories_Intro) -->

<!-- ## Grove Selection Guides

- [Seeed Accelerometer Selection Guide](https://wiki.seeedstudio.com/cn/Sensor_accelerometer/)
- [Seeed Barometer Selection Guide](https://wiki.seeedstudio.com/cn/Barometer-Selection-Guide/)
- [Seeed Biomedicine Selection Guide](https://wiki.seeedstudio.com/cn/Sensor_biomedicine/)
- [Seeed Distance Selection Guide](https://wiki.seeedstudio.com/cn/Sensor_distance/)
- [Seeed Gas Sensor Selection Guide](https://wiki.seeedstudio.com/cn/Seeed_Gas_Sensor_Selection_Guide/)
- [Seeed Light Sensor Selection Guide](https://wiki.seeedstudio.com/cn/Sensor_light/)
- [Seeed Relay Selection Guide](https://wiki.seeedstudio.com/cn/Seeed_Relay_Page/)
- [Seeed Sound Selection Guide](https://wiki.seeedstudio.com/cn/Sensor_sound/)
 -->

### <span id="jump6"> 支持 Grove 接口的开发板 </span>

Grove 接口被设计为可兼容多种开发板和微控制器。

#### 由 Seeed Studio 发布

<div class="table-center">
 <table class="table-nobg">
    <tr class="table-trnobg">
      <th class="table-trnobg">Seeed Studio XIAO Expansion board</th>
      <th class="table-trnobg">Grove Base Shield for Arduino</th>
      <th class="table-trnobg">BitMaker Expansion for Micro:bit</th>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/7fcf1504b9ae121117c384508995ea87/z/h/zheng1.jpg" style={{width:300, height:'auto'}}/></div></td>
      <td class="table-trnobg"><div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/7fcf1504b9ae121117c384508995ea87/h/t/httpsstatics3.seeedstudio.comseeedimg2016-09ojyc6a5jtrgslqwc5j7gw9ti.jpg" style={{width:300, height:'auto'}}/></div></td>
      <td class="table-trnobg"><div sawakentyle={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/7fcf1504b9ae121117c384508995ea87/1/1/114992653_front-05.jpg" style={{width:300, height:'auto'}}/></div></td>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}>📚 了解更多</font></span></strong></a></div></td>
      <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Base-Shield-V2.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}>📚 了解更多</font></span></strong></a></div></td>
      <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/CH-BitMaker-V2-p-5330.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}>📚 了解更多</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

:::tip
想要了解更多支持 Grove 接口的知名开发板，例如 Raspberry Pi、Pi Zero 或 Seeed Studio 推出的其他开发板，你可以查看[此处（扩展板和套件）](https://www.seeedstudio.com/catalogsearch/result/?bazaar4_retailer-products%5BrefinementList%5D%5Bproduct_category%5D%5B0%5D=Extension%2Fhats%2Fexpansion&q=Grove)。
:::

#### 由 Arduino 发布

<div class="table-center">
 <table class="table-nobg">
    <tr class="table-trnobg">
      <th class="table-trnobg">Arduino MKR Connector Carrier</th>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div style={{textAlign:'center'}}><img src="https://store.arduino.cc/cdn/shop/products/ASX00007_03.front_3c2038d5-8a94-4e18-bd9f-37dfe223be5f_643x483.jpg?v=1649769023" style={{width:300, height:'auto'}}/></div></td>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://store.arduino.cc/products/arduino-mkr-connector-carrier-grove-compatible?queryID=undefined" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 了解更多</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

#### 由 Adafruit 发布

<div class="table-center">
 <table class="table-nobg">
    <tr class="table-trnobg">
      <th class="table-trnobg">Grove Shield FeatherWing for Particle Mesh and all Feathers</th>
      <th class="table-trnobg">Grove to STEMMA QT / Qwiic / JST SH Cable</th>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div style={{textAlign:'center'}}><img src="https://cdn-shop.adafruit.com/970x728/4309-00.jpg" style={{width:300, height:'auto'}}/></div></td>
   <td class="table-trnobg"><div style={{textAlign:'center'}}><img src="https://cdn-shop.adafruit.com/970x728/4528-07.jpg" style={{width:300, height:'auto'}}/></div></td>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.adafruit.com/product/4309" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 了解更多</font></span></strong></a></div></td>
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.adafruit.com/product/4528" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 了解更多</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

#### 由 DIGI 发布

<div class="table-center">
 <table class="table-nobg">
    <tr class="table-trnobg">
      <th class="table-trnobg">Grove 接口开发板 - XBee，通孔插座</th>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div style={{textAlign:'center'}}><img src="https://www.digi.com/products/models/76000956/product-images/xbee-th-grove-connector-dev-board" style={{width:300, height:'auto'}}/></div></td>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.digi.com/products/models/76000956" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 了解更多</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

<!-- <div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="/cn/Grove_Accessories_Intro" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📖 Wiki Platform</font></span></strong>
    </a>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/grove.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ Purchase</font></span></strong>
    </a>
</div> -->

### <span id="jump7"> 套件附带 Grove 模块和课程 </span>

#### 基于 Arduino 开发板

Grove Beginner Kit for Arduino 是最适合初学者的 Arduino 入门套件之一。它包含一块兼容 Arduino 的开发板，以及 10 个额外的 Arduino 传感器，采用一体式 PCB 设计。所有模块都通过 PCB 上的焊盘孔连接到 Seeeduino，因此连接时不需要 Grove 线缆。当然，你也可以将模块取下，通过 Grove 线缆来连接这些模块。使用这个 Grove Beginner Kit For Arduino，你可以构建任何你想要的 Arduino 项目！

<div class="table-center">
 <table class="table-nobg">
    <tr class="table-trnobg">
      <th class="table-trnobg">Grove Beginner Kit For Arduino</th>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Grove-Beginner-Kit-For-Arduino/img/Parts.jpg" style={{width:400, height:'auto'}}/></div></td>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="/cn/Grove-Beginner-Kit-For-Arduino" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 了解更多</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

:::tip
关于 Arduino 的更多套件，请点击[这里](https://www.seeedstudio.com/catalogsearch/result/?bazaar4_retailer-products%5BrefinementList%5D%5Bseries%5D%5B0%5D=Arduino&q=Arduino%20kits)。
:::

#### 基于 Raspberry Pi 开发板

在 Seeed，我们为你设计了 8 个教程，帮助你开始使用一些基础的 Grove 模块和 Raspberry Pi 4 开发板进行创作。本部分提供了关于如何将模块组合起来并应用于实际场景的指南。

<div class="table-center">
 <table class="table-nobg">
    <tr class="table-trnobg">
      <th class="table-trnobg">Grove Base Kit for Raspberry Pi</th>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Grove_Beginner_Kit_for_RaspberryPi/img/groveSystem.png" style={{width:400, height:'auto'}}/></div></td>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="/cn/Grove_Base_Kit_for_Raspberry_Pi" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 了解更多</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

:::tip
关于 Raspberry Pi 的更多套件，请查看[这里](https://www.seeedstudio.com/catalogsearch/result/?bazaar4_retailer-products%5BrefinementList%5D%5Bseries%5D%5B0%5D=Raspberry%20Pi&q=Raspberry%20Pi%20kits)。
:::

#### 基于 SeeedStudio XIAO 开发板

《XIAO: Big Power, Small Board》的主要读者包括希望探索并最大化小型硬件平台潜力的电子和机器学习领域的爱好者、学生、教育工作者以及专业人士。通常，这些读者可能是电子爱好者、DIY 项目创作者、电子教育者，甚至是初级嵌入式系统开发者。随着他们职业的发展，他们可能在为电子设计工程师、物联网开发者或机器学习硬件集成人员等职位做准备。

<div class="table-center">
 <table class="table-nobg">
    <tr class="table-trnobg">
      <th class="table-trnobg">XIAO: Big Power, Small Board</th>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div style={{textAlign:'center'}}><img src="https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/cover.jpg" style={{width:400, height:'auto'}}/></div></td>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="/cn/XIAO-Kit-Courses" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 了解更多</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

:::tip
关于 Seeed Studio XIAO 系列的更多套件，请查看[这里](https://www.seeedstudio.com/catalogsearch/result/?bazaar4_retailer-products%5BrefinementList%5D%5Bseries%5D%5B0%5D=XIAO&q=XIAO%20kits)。
:::

#### 基于 Wio Terminal 开发板

此套件内附 Wio Terminal 和配套课程。本书专门为教育工作者设计，便于他们在课堂或工作坊中引入 Wio Terminal，向学习者展示 TinyML 的强大能力。它提供了教授 ML 基础时必须涵盖的基本知识，同时通过实践练习让这些概念更接地气。

<div class="table-center">
 <table class="table-nobg">
    <tr class="table-trnobg">
      <th class="table-trnobg">Applications Kit ML101 with Prof. Vijay Course</th>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/HarvardKit/hardvarddetection2.png" style={{width:400, height:'auto'}}/></div></td>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="/cn/Wio-Terminal-TinyML-Kit-Course" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 了解更多</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

:::tip
关于 Wio Terminal 的更多套件，请查看[这里](https://www.seeedstudio.com/catalogsearch/result/?q=Wio+Terminal+kits)。
:::

### <span id="jump8"> 共创计划 - Grove 模块  </span>

Seeed Studio Fusion 推出了 Grove 传感器联合品牌活动，帮助工程师将他们的 Grove 设计变成真正的产品。参与者可以让自己的设计在 Seeed Studio Bazaar（产品购买页面）上生产并销售。

<div style={{textAlign:'center'}}><img src="https://www.seeedstudio.com/blog/wp-content/uploads/2023/03/project_2.png" style={{width:500, height:'auto'}}/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://docs.google.com/forms/d/e/1FAIpQLSe3A7_rIbn2OLO4JyJd_poGZodItCaRy6M6-3FtdqL3xG1Usg/viewform" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ 立即申请</font></span></strong></a>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/co-create.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 📚 更多信息</font></span></strong></a>
</div>

### <span id="jump9"> Grove 线缆 </span>

<!-- ![fusion activity](https://www.seeedstudio.com/blog/wp-content/uploads/2022/07/Grove%E6%B4%BB%E5%8A%A81200x.png) -->

#### 普通 Grove 线缆

目前有 5 种类型的 Grove 线缆可用于你的项目，长度分别为 5cm、20cm、30cm、40cm 和 50cm，如下所示。

| 5cm | 20 cm | 30 cm | 40 cm | 50 cm |
|-----|-------|-------|-------|-------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/cable_5.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/cable_20.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/cable_30.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/cable_40.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/cable_50.jpg)|
|[立即获取](https://www.seeedstudio.com/Grove-Universal-4-Pin-Buckled-5cm-Cable-5-PCs-Pack.html)|[立即获取](https://www.seeedstudio.com/Grove-Universal-4-Pin-20cm-Unbuckled-Cable-5-PCs-Pack-p-749.html)|[立即获取](https://www.seeedstudio.com/Grove-Universal-4-Pin-Buckled-30cm-Cable-5-PCs-Pack.html)|[立即获取](https://www.seeedstudio.com/Grove-Universal-4-Pin-Buckled-40cm-Cable-5-PCs-Pack.html)|[立即获取](https://www.seeedstudio.com/Grove-Universal-4-Pin-Buckled-50cm-Cable-5-PCs-Pack.html)|

#### Grove - 分线电缆

使用这根电缆可以将两个 I2C Grove 模块连接到一个 I2C Stem 接口。此电缆兼容所有 I2C Grove 模块。当你需要将多个 I2C 设备连接到 Grove 系统时，它会非常有用。

<!-- [![// image](https://files.seeedstudio.com/wiki/GroveSystem/images/cable_branch.jpg)](https://www.seeedstudio.com/depot/grove-branch-cable-5pcs-pack-p-847.html?cPath=98_106_57) -->

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/GroveSystem/images/cable_branch.jpg" style={{width:300, height:'auto'}}/></div>

:::tip
你可以在 [Bazaar 购买页面](https://www.seeedstudio.com/Grove-Branch-Cable-5PCs-pack.html)查看它。我们已经为这一功能推出了 [Grove - I2C Hub (6 Port)](https://www.seeedstudio.com/Grove-I2C-Hub-6-Port-p-4349.html)。
:::

<!-- 
Sample applications include:

* Connecting or daisy chaining two or more I2C devices. Multiple branch cables can be used to extend I2C busses.
* Connecting two devices that need to work at the same time. For example, a LED and a Relay could be connected to a Grove Shield using a single Grove Branch Cable. It would then be possible to turn both the LED and the Relay off or on simultaneously since the two devices would be controlled by a single digital pin. -->

#### Grove - 舵机分线电缆

Grove 舵机分线电缆用于在一个项目中连接一个或两个舵机，电源和地在各个连接器之间共享，而每个舵机都有独立的 PWM 信号连接到 Arduino 具有 PWM 功能的引脚。电缆上的四针带钥匙连接器通常连接到 Grove Shield 的数字插座，导线颜色（黄色或白色）表示舵机输入所对应的数字引脚。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/GroveSystem/images/cable_servo.jpg" style={{width:300, height:'auto'}}/></div>

:::tip
你可以在 [Bazaar 购买页面](https://www.seeedstudio.com/Grove-Branch-Cable-for-Servo-5PCs-pack.html)查看它。
:::

#### Grove & Qwiic/STEMMA QT 接口到公/母跳线电缆

这根电缆可以帮助你通过单根线缆，将多个 Grove、Qwiic 和 STEMMA QT 模块连接到你的开发板。

你可以将一个 Grove 模块和一个 Qwiic 模块或 STEMMA QT 模块连接到 [Seeeduino Lotus](https://www.seeedstudio.com/Seeeduino-V4-2-p-2517.html) 或 [Arduino UNO](https://www.seeedstudio.com/Arduino-Uno-Rev3-p-2995.html)。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/products/114992154/qwiic.png" style={{width:300, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/products/114992154/stemma.png" style={{width:300, height:'auto'}}/></div>

:::tip
你可以在 [Bazaar 购买页面](https://www.seeedstudio.com/Grove-Qwiic-STEMMA-QT-Interface-to-Male-Female-Jumper-Cables-p-4467.html)查看它。
:::

#### Grove - 4 针母头跳线转 Grove 4 针转换电缆（每包 5 根）

4 针母头跳线转 Grove 4 针转换电缆是根据客户希望将 Grove 模块直接用于 Arduino 的需求推出的。这根电缆上的母头跳线兼容 2.54 间距的排针。使用这根电缆，你可以轻松将 Seeed 的所有 Grove 模块连接到任何 2.54mm 间距的连接器。

<div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comimagesproductgrove4p254.jpg" style={{width:300, height:'auto'}}/></div>

:::tip
你可以在 [Bazaar 购买页面](https://www.seeedstudio.com/Grove-4-pin-Female-Jumper-to-Grove-4-pin-Conversion-Cable-5-PCs-per-PAck.html)查看它。
:::

#### Grove - 4 针公头跳线转 Grove 4 针转换电缆（每包 5 根）

Grove 是一种具有专用接口的便捷即插即用系统，但这并不意味着它不能用于面包板这样的开放生态系统。这根电缆上的公头跳线兼容 2.54 间距的排针。使用这根电缆，你可以轻松将 Seeed 的所有 Grove 模块连接到任何 2.54mm 间距的连接器。

<div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comimagesproductmalejumper.jpg" style={{width:300, height:'auto'}}/></div>

:::tip
你可以在 [Bazaar 购买页面](https://www.seeedstudio.com/Grove-4-pin-Male-Jumper-to-Grove-4-pin-Conversion-Cable-5-PCs-per-Pack.html)查看它。
:::

#### Grove 母座 - DIP-4P-2.0mm-90 度

这是一款 4 针、2.0mm 间距、90 度版本的 DIP Grove 母座，一包 10 个，适合进行导线转接，并让你的电路板连接到元器件。

<div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comimagesproductuni4901s.jpg" style={{width:300, height:'auto'}}/></div>

:::tip
你可以在 [Bazaar 购买页面](https://www.seeedstudio.com/Grove-Universal-4-pin-connector-90-10-PCs.html)查看它。
:::

#### Grove 母座 - DIP-4P-2.0mm-10 个装

这是一款 4 针、2.0mm 间距的 DIP Grove 母座，一包 10 个，适合进行导线转接，并让你的电路板连接到元器件。

<div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comimagesproductuni4s.jpg" style={{width:300, height:'auto'}}/></div>

:::tip
你可以在 [Bazaar 购买页面](https://www.seeedstudio.com/Grove-Universal-4-pin-connector.html)查看它。
:::

## ✨ 贡献者项目

- 本页面由 [Seeed Studio 贡献者项目](https://github.com/orgs/Seeed-Studio/projects/6) 更新。
- 非常感谢 [Elizabeth 的付出](https://github.com/orgs/Seeed-Studio/projects/6?pane=issue&itemId=33931997)，感谢你的贡献，你的成果将作为我们感激之情的象征被展示出来！

## <span id="jump10"> Grove 项目 </span>

这里列出了一些使用 Grove 制作的项目，供你参考。更多项目请参考 [Recipe](https://community.seeedstudio.com/discover.html?t=Grove) 或 [Instructables](https://www.instructables.com/howto/Grove/)。

|自动浇水|物联网罐子通知器|魔镜|
|------------------|--------------------------|-----------------------|
|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/project_images/planting.png)|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/project_images/notifier.png)|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/project_images/Magic_mirror.png)|
|[立即制作！](https://www.instructables.com/id/Automated-Watering-of-Potted-Plants-with-Intel-Edi/)|[立即制作！](https://www.instructables.com/id/IoT-Jar-Chandelier-Physical-Gmail-Twitter-Facebook/)|[立即制作！](https://www.instructables.com/id/Magic-Mirror-Mini-Android-Powered/)|

| 疯狂毛毛虫|语音控制红外遥控器| 植物浇水装置 |
|------------------|--------------------------|-----------------------|
|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/project_images/Crazy_Caterpiller.png)|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/project_images/Learnable_IR_Remote.png)|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/project_images/6.jpg)|
|[立即制作！](https://www.instructables.com/id/Crazy-Caterpillar-an-Arduino-Robot/)|[立即制作！](https://www.instructables.com/id/Make-a-Voice-Control-IR-Remote-Controller-by-Ardui/)|[立即制作！](https://www.instructables.com/id/DIY-an-Automatic-Plant-Watering-Device/)|

| Wi-Fi 音箱 | DIY 玩具小车 |温控 USB 风扇|
|------------------|--------------------------|-----------------------|
|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/project_images/7.jpg)|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/project_images/8.jpg)|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/project_images/Temperature_controlled_fan.png)|
|[立即制作！](https://www.instructables.com/id/DIY-a-Wi-Fi-Speaker/)|[立即制作！](https://www.instructables.com/id/Make-a-mini-toy-car-with-Arduino/)|[立即制作！](https://www.instructables.com/id/Temperature-controlled-USB-fan-MilCandy/)|

| Pokemon Go 安全徽章 |LED 黏土摆件| 生活质量计 |
|------------------|--------------------------|-----------------------|
|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/project_images/10.jpg)|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/project_images/LED_Clay_Ornament.png)|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/project_images/12.jpg)|
|[立即制作！](https://www.instructables.com/id/5-Minutes-to-DIY-Your-Own-Pokemon-Go-SAFETY-BADGE/)|[立即制作！](https://www.instructables.com/id/LED-Clay-Ornament/)|[立即制作！](https://www.instructables.com/id/Quality-of-Life-Meter-Mk2-Smarter-and-Connected/)|

|Grove 极简温度计|更人性化的湿度传感器| PI 游戏盒 |
|------------------|--------------------------|-----------------------|
|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/project_images/Grove_Minimal_Thermometer.png)|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/project_images/More_Humane_Moisture_Sensor.png)|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/project_images/15.jpg)|
|[立即制作！](https://www.instructables.com/id/Grove-Minimal-Thermometer/)|[立即制作！](https://www.instructables.com/id/More-Humane-Moisture-sensor/)|[立即制作！](https://www.instructables.com/id/DIY-a-Raspberry-Game-2048/)|

## <span id="jump11"> 关于 Grove 生态系统的更多知识 </span>

以下信息由 Seeed Studio 提供，可能已过时。如果有需要，我们欢迎社区进行更新以刷新这里的内容！

关于如何贡献的更多信息，请点击<strong><a href="/cn/Contributor"><span><font color={'8DC215'} size={"4"}>这里！</font></span></a></strong>

### Grove 模块的接口

你可能注意到 Grove 线缆有 4 种不同的颜色。

- **引脚 1** - 黄色（例如 I2C Grove 接口上的 SCL）
- **引脚 2** - 白色（例如 I2C Grove 接口上的 SDA）
- **引脚 3** - 红色 - 所有 Grove 接口上的 VCC
- **引脚 4** - 黑色 - 所有 Grove 接口上的 GND

Grove 模块的接口主要有 4 种类型。

#### Grove 数字接口

一个数字 Grove 接口由进入 Grove 插头的标准四条线组成。两条信号线通常被称为 D0 和 D1。大多数模块只使用 D0，但有些（如 LED Bar Grove 显示模块）会同时使用两条信号线。通常底板单元的第一个接口称为 D0，第二个称为 D1，它们的连线方式是 D0/D1，然后是 D1/D2，依此类推。

Grove 数字模块的示例有：**开关模块**、**风扇模块**和 **LED 模块**。在图 8 中，你可以看到 LED Grove 模块原理图上的 Grove 接口长什么样。它们可以从非常简单到非常复杂不等。

|引脚|功能  | 说明   |
|--------|------|-----|
|pin1 | Dn   | 主数字输入/输出 |
|pin2   | Dn+1 | 次数字输入/输出|
|pin3   | VCC  | Grove 模块供电，5V/3.3V|
|pin4 | GND  | 地 |

#### Grove 模拟接口

一个 Grove 模拟接口由进入 Grove 插头的标准四条线组成。两条信号线通常被称为 A0 和 A1。大多数模块只使用 A0。通常底板单元的第一个接口称为 A0，第二个称为 A1，它们的连线方式是 A0/A1，然后是 A1/A2，依此类推。

|引脚|功能  | 说明   |
|--------|------|-----|
|pin1 | An | 主模拟输入 |
|pin2   | An+1| 次模拟输入|
|pin3   | VCC  | Grove 模块供电，5V/3.3V|
|pin4 | GND  | 地 |

#### Grove UART

Grove UART 模块是 Grove 数字模块的一种特化版本。它使用引脚 1 和引脚 2 来进行串行输入和发送。Grove UART 插头是从底板单元的角度来标注的。换句话说，引脚 1 是 RX 线（底板单元用它来接收数据，因此是输入），而引脚 2 是 TX 线（底板单元用它向 Grove 模块发送数据）。

|引脚|功能  | 说明   |
|--------|------|-----|
|pin1 | RX | 串行接收 |
|pin2   | TX| 串行发送|
|pin3   | VCC  | Grove 模块供电，5V/3.3V|
|pin4 | GND  | 地 |

#### Grove I2C

长期关注这个博客的读者都知道，我们最喜欢的器件是 I2C 传感器。市面上有许多类型的 I2C Grove 传感器可供选择。大部分是 5V/3.3V 器件，但也有少数只支持 3.3V 或 5.0V。你需要查看其规格说明。

Grove I2C 接口的布局是标准的。引脚 1 是 SCL 信号，引脚 2 是 SDA 信号。电源和地与其他接口相同。这是 Grove 数字接口的另一种特化版本。实际上，控制器（如 ESP8266、Raspberry Pi 和 Arduino）上的 I2C 总线往往就是使用数字 I/O 引脚来实现 I2C 总线的。Raspberry Pi 和 Arduino 上的这些引脚具有 I2C 总线的硬件支持，因此是特殊的。

|引脚|功能  | 说明   |
|--------|------|-----|
|pin1 | SCL | I2C 时钟 |
|pin2   | SDA| I2C 数据|
|pin3   | VCC  | Grove 模块供电，5V/3.3V|
|pin4 | GND  | 地 |

### Grove 的尺寸

目前有 5 种尺寸的 Grove 板可供选择。

| 1X1 | 1X2 | 1X3 | 2X2 | 2X3 |
|---|-----|------|-----|----|
|20x20mm|20x40mm|20x60mm|40x40mm|40x60mm|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/size1x1.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/size1x2.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/size1x3.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/size2x2.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/size2x3.jpg)|

下面是具体尺寸。

- Grove 20X20 DIP：

![](https://files.seeedstudio.com/wiki/GroveSystem/images/20_20dip.png)

- Grove 20X20 SMD 水平：

![](https://files.seeedstudio.com/wiki/GroveSystem/images/20_20smd_horizontal.png)

- Grove 20X20 SMD 垂直：

![](https://files.seeedstudio.com/wiki/GroveSystem/images/20_20smd_vertical.png)

- Grove 20X40 DIP：

![](https://files.seeedstudio.com/wiki/GroveSystem/images/40_40dip.png)

- Grove 20X40 SMD 水平：

![](https://files.seeedstudio.com/wiki/GroveSystem/images/40_40smd_horizontal.png)

- Grove 20X40 SMD 垂直：

![](https://files.seeedstudio.com/wiki/GroveSystem/images/40_40smd_vertical.png)

关于详细的机械图纸，请参考 [Grove 机械图纸](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove_Mechnical_Drawing.zip)。

<!-- 
## 选择你的 Grove

想为你的项目选择一些 Grove 模块吗？这里有一些推荐，更多产品请参考 [Bazaar](https://www.seeedstudio.com/) 或 [Bazaar-Grove](https://www.seeedstudio.com/catalogsearch/result/?q=Grove)。

### Grove 基础输入和输出

| Grove - LED| Grove - Rotary Angle Sensor |Grove - Button(P)|
|-----------|--------------------------|----------------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Red_LED/img/45d_small.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Rotary_Angle_Sensor/img/101020017.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove_Button/image/Button_p_s.png)|
| [More Details](https://www.seeedstudio.com/Grove-Red-LED.html) | [More Details](https://www.seeedstudio.com/Grove-Rotary-Angle-Sensor.html) | [More Details](https://www.seeedstudio.com/Grove-Button-P.html) |

| Grove - Micro Switch| Grove - Encoder | Grove - I2C Touch Sensor |
|-----------|--------------------------|----------------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Switch-P/img/small.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/basic_5.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove-I2C_Touch_Sensor/img/45d_small.jpg)|
| [More Details](https://www.seeedstudio.com/Grove-Micro-Switch.html) | [More Details](https://www.seeedstudio.com/Grove-Encoder-p-1352.html) | [More Details](https://www.seeedstudio.com/Grove-I2C-Touch-Sensor-p-840.html) |

### Grove 显示类

| OLED Display 0.96" (SSD1315) | OLED Display 1.12" V2 | Triple Color E-Ink Display 2.13" |
|-----------|--------------------------|----------------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/Grove-OLED-Display-0.96-SSD1315-/img/Grove-OLED-Displey-0.96-SSD1315-thumbnail.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove_OLED_1.12/images/45d_small.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Triple_Color_E-Ink_Display_2.13/img/thumbnail.jpg)|
| [More Details](https://www.seeedstudio.com/Grove-OLED-Display-0-96-SSD1315-p-4294.html) | [More Details](https://www.seeedstudio.com/Grove-OLED-Display-1-12-V2.html) | [More Details](https://www.seeedstudio.com/Grove-Triple-Color-E-Ink-Display-2-13-p-2889.html) |

|Tripple Color E-Ink Diaplay 1.54"|0.54 Red Dual Alphanumeric Display|4 Digit Display|
|-----------|--------------------------|----------------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Triple_Color_E-Ink_Display_1.54/img/thumbnail.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove-0.54-Red-Dual-Alphanumeric-Display/img/front-s.png)|![enter image description here](https://files.seeedstudio.com/wiki/Grove-4-Digit_Display/img/Thumbnail.png)|
| [More Details](https://www.seeedstudio.com/Grove-LCD-RGB-Backlight-p-1643.html) | [More Details](https://www.seeedstudio.com/Grove-4-Digit-Display-p-1198.html) | [More Details](https://www.seeedstudio.com/Grove-LED-Bar-v2.0-p-2474.html) |

### Grove 运动检测类

|Single Axis Analog Accelerometer| Digital Accelerometer(±400g) | 3-Axis Digital Gyro |
|--------------------------|---------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Single-Axis-Analog-Accelerometer-100g-ADXL1001/img/Grove---Single-Axis-Analog-Accelerometer-100g-ADXL1001-thumbnail.png)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/motion_2.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/motion_3.jpg)|
|[More Details](https://www.seeedstudio.com/Grove-Single-Axis-Analog-Accelerometer-100g-ADXL1001-p-4035.html)|[More Details](https://www.seeedstudio.com/Grove-3-Axis-Digital-Accelerometer%28%C2%B1400g%29-p-1897.html)|[More Details](https://www.seeedstudio.com/Grove-3-Axis-Digital-Gyro-p-750.html)|

| 3-Axis Digital Compass | 3-Axis Digital Compass V2 | 3-Axis Analog Accelerometer |
|--------------------------|---------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/motion_4.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove-3-Axis_Digitial_Compass_v2.0/img/45d_small.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/motion_6.JPG)|
|[More Details](https://www.seeedstudio.com/Grove-3-Axis-Digital-Compass-p-759.html)|[More Details](https://www.seeedstudio.com/Grove-3-Axis-Digital-Compass-V2.html)|[More Details](https://www.seeedstudio.com/Grove-3-Axis-Analog-Accelerometer-p-1086.html)|

| 三轴数字加速度计(±16g) | 六轴加速度计和电子罗盘 v2.0 | 六轴加速度计和陀螺仪 |
|--------------------------|---------------------------|-----------------------|
|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/images/motion_7.jpg)|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/images/motion_8.jpg)|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/images/motion_9.jpg)|
|[更多详情](https://www.seeedstudio.com/Grove-3-Axis-Digital-Accelerometer(%C2%B116g)-p-1156.html)|[更多详情](https://www.seeedstudio.com/Grove-6-Axis-Accelerometer%26Compass-v2.0-p-2476.html)|[更多详情](https://www.seeedstudio.com/Grove-6-Axis-Accelerometer%26Gyroscope-p-2606.html)|

### Grove 通信系列

| Uart Wifi V2 | 433MHz 简易 RF 链路套件 | 125KHz RFID 读卡器 |
|--------------------------|---------------------------|-----------------------|
|![在此输入图片描述](https://files.seeedstudio.com/wiki/Grove-Uart_Wifi/img/V2/thumbnail.jpg)|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/images/comu_2.jpg)|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/images/comu_5.jpg)|
|[更多详情](https://www.seeedstudio.com/Grove-UART-WiFi-V2-ESP8285.html)|[更多详情](https://www.seeedstudio.com/Grove-433MHz-Simple-RF-link-kit-p-1062.html)|[更多详情](https://www.seeedstudio.com/Grove-125KHz-RFID-Reader-p-1008.html)|

|BLE|BLE（双模） |BLE Shield|
|--------------------------|---------------------------|-----------------------|
|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/images/comu_6.jpg)|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/images/comu_7.jpg)|![在此输入图片描述](https://files.seeedstudio.com/wiki/Seeed_BLE_Shield/img/small.png)|
|[更多详情](https://www.seeedstudio.com/Grove-BLE-p-1929.html)|[更多详情](https://www.seeedstudio.com/Grove-BLE-(dual-model)-p-2407.html)|[更多详情](https://www.seeedstudio.com/Seeed-Blueseeed-Shield-HM11.html)|

|NFC 天线| Grove - NFC | Grove - NFC 标签 |
|--------------------------|---------------------------|-----------------------|
|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/images/comu_7.jpg)|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/images/comu_8.jpg)|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/images/comu_9.jpg)|
|[更多详情](https://www.seeedstudio.com/NFC-Antenna-p-1805.html)|[更多详情](https://www.seeedstudio.com/Grove-NFC-p-1804.html)|[更多详情](https://www.seeedstudio.com/Grove-NFC-Tag-p-1866.html)|

### Grove 环境系列

|CO2&温度&湿度传感器|多通道气体传感器 v2|温度&湿度&气压传感器|
|--------------------------|---------------------------|-----------------------|
|![在此输入图片描述](https://files.seeedstudio.com/wiki/Grove-CO2-Temperature-Humidity-Sensor-SCD30/img/thumbnial.png)|![在此输入图片描述](https://files.seeedstudio.com/wiki/Grove-Multichannel_Gas_Sensor/img/Grove-Multichannel_Gas_Sensor_V2_101020820/IMG/V2.png)|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/images/env_3.jpg)|
|[更多详情](https://www.seeedstudio.com/Grove-CO2-Temperature-Humidity-Sensor-SCD30-p-2911.html)|[更多详情](https://www.seeedstudio.com/Grove-Multichannel-Gas-Sensor-v2-p-4569.html)|[更多详情](https://www.seeedstudio.com/Grove-BME280-Environmental-Sensor-Temperature-Humidity-Barometer.html)|

|圆形压力传感器|空气质量传感器 v1.3| 气体传感器(O2) |
|--------------------------|---------------------------|-----------------------|
|![在此输入图片描述](https://files.seeedstudio.com/wiki/Grove-Round_Force_Sensor_FSR402/img/thumbnail.jpg)|![在此输入图片描述](https://files.seeedstudio.com/wiki/Grove_Air_Quality_Sensor_v1.3/img/Grove_Air_Quality_Sensor_small.jpg)|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/images/env_6.jpg)|
|[更多详情](https://www.seeedstudio.com/Grove-Round-Force-Sensor-FSR402.html)|[更多详情](https://www.seeedstudio.com/Grove-Air-Quality-Sensor-v1-3-Arduino-Compatible.html)|[更多详情](https://www.seeedstudio.com/Grove-Gas-Sensor(O2)-p-1541.html)|

| 粉尘传感器 | 湿度传感器 |集成压力传感器套件|
|--------------------------|---------------------------|-----------------------|
|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/images/env_7.jpg)|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/images/env_8.jpg)|![在此输入图片描述](https://files.seeedstudio.com/wiki/Grove-Integrated-Pressure-Sensor-Kit-MPX5700AP/img/Grove-Integrated-Pressure-Sensor-Kit-MPX5700AP-thumbnail.jpg)|
|[更多详情](https://www.seeedstudio.com/Grove-Dust-Sensor-p-1050.html)|[更多详情](https://www.seeedstudio.com/Grove-Moisture-Sensor-p-955.html)|[更多详情](https://www.seeedstudio.com/Grove-Integrated-Pressure-Sensor-Kit-MPX5700AP-p-4295.html)|

### Grove 机器人系列

| I2C Mini 电机驱动 | I2C 电机驱动 | Grove - 舵机 |
|--------------------------|---------------------------|-----------------------|
|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/images/robot_1.jpg)|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/images/robot_2.jpg)|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/images/robot_3.jpg)|
|[更多详情](https://www.seeedstudio.com/Grove%C2%A0-%C2%A0I2C%C2%A0Mini%C2%A0Motor%C2%A0Driver-p-2508.html)|[更多详情](https://www.seeedstudio.com/Grove-I2C-Motor-Driver-p-907.html)|[更多详情](https://www.seeedstudio.com/Grove-Servo-p-1241.html)|

|循迹传感器 v1.1| 超声波测距仪 | 80cm 红外接近传感器 |
|--------------------------|---------------------------|-----------------------|
|![在此输入图片描述](https://files.seeedstudio.com/wiki/Grove_Line_Finder/img/line_finder_s.jpg)|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/images/robot_5.jpg)|![在此输入图片描述](https://files.seeedstudio.com/wiki/GroveSystem/images/robot_6.jpg)|
|[更多详情](https://www.seeedstudio.com/Grove-Line-Finder-v1-1.html)|[更多详情](https://www.seeedstudio.com/Grove-Ultrasonic-Ranger-p-960.html)|[更多详情](https://www.seeedstudio.com/Grove-80cm-Infrared-Proximity-Sensor-p-788.html)| -->

## <span id="jump12"> Grove 资源 </span>

【**ZIP**】[Grove 机械图纸](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove_Mechnical_Drawing.zip)

【**ZIP**】[Grove 20X20 DIP 尺寸](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove-20x20-Plug-vertical.zip)

【**ZIP**】[Grove 20X40 DIP 尺寸](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove-20x40-Plug-vertical.zip)

【**ZIP**】[Grove 20X20 立式 SMD 尺寸](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove-20x20-SMD-vertical.zip)

【**ZIP**】[Grove 20X40 立式 SMD 尺寸](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove-20x40-SMD-vertical.zip)

【**ZIP**】[Grove 20X20 卧式 SMD 尺寸](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove20x20-SMD-horizontal.zip)

【**ZIP**】[Grove 20X40 卧式 SMD 尺寸](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove-20x40-SMD-horizontal.zip)

## <span id="jump13"> 技术支持与产品讨论 </span>

感谢您选择我们的产品！我们将为您提供多种支持，确保您在使用我们产品的过程中尽可能顺畅。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
