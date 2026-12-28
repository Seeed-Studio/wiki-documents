---
description: "Complete overview of the Seeed Studio Grove modular 4-pin ecosystem covering I2C, UART, Digital, and Analog pinout standards, 3.3 V/5 V compatibility, base shields, and 400+ modules."
title: Grove Ecosystem Introduction
keywords:
  - Grove
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /Grove_System
last_update:
  date: 04/02/2026
  author: Matthew
createdAt: '2023-03-13'
updatedAt: '2026-04-02'
url: https://wiki.seeedstudio.com/Grove_System/
---
<!-- ![](https://media-cdn.seeedstudio.com/media/wysiwyg/grove9b5a_.jpeg) -->

<div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/wysiwyg/grove9b5a_.jpeg" style={{width:1000, height:'auto'}}/></div>

## Table of Contents

- [**What is the Grove Ecosystem?**](#jump1)
- [**What is in the Grove Ecosystem?**](#jump2)
  - [**Grove Sensors**](#jump3)
  - [**Grove Network Modules**](#jump4)
  - [**Grove Accessories**](#jump5)
  - [**Boards supported by the Grove interface**](#jump6)
  - [**Kits with Grove Modules and Courses**](#jump7)
  - [**Co-Create Program - Grove Modules**](#jump8)
  - [**Grove Cables**](#jump9)
- [**Grove Projects**](#jump10)
- [**More Knowledge about Grove Ecosystm**](#jump11)
- [**Resourcesfor Grove**](#jump12)
- [**Tech Support & Product Discussion**](#jump13)

## <span id="jump1"> What is the Grove Ecosystem? </span>

Grove is a modular, standardized connector prototyping system. Compared to systems using jumpers or solder, Grove's modular building-block approach makes assembling real electronics easy. The Grove system consists of a base unit and various modules with standardized connectors.  These were originally called "stems" and "twigs", but the names have been phased out.

The Base unit, generally a microprocessor, allows for easy connection of any input or output from the Grove modules. Each Grove module typically addresses a single function, such as a simple button or a more complex heart rate sensor. You don't need a Base unit to connect to others Grove modules. You can use a cable (Grove to Pin Header Converter) to run from the pins on the Raspberry Pi or Arduino to the Grove connectors.

<!-- <div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/grove.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Grow Your Idea</font></span></strong>
    </a>
</div> -->

## <span id="jump2"> What is in the Grove Ecosystem? </span>

The Grove ecosystem provides a convenient and user-friendly approach to prototyping and building electronic systems. Its modular nature, standardized connectors, and wide range of modules make it easy for both beginners and experienced makers to assemble and experiment with real electronics quickly.

### <span id="jump3"> Grove Sensors </span>

The Grove ecosystem offers a wide range of sensors that can be easily integrated into your electronics projects. These sensors are designed to address specific functions and can provide various types of input data.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/GroveSystem/images/grove_cover.png" style={{width:1000, height:'auto'}}/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="/Grove_Sensor_Intro/" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📖 Wiki Platform</font></span></strong></a>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/grove" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ Purchase</font></span></strong></a>
</div>

### <span id="jump4"> Grove Network Modules</span>

The Grove system also includes network modules that enable communication and connectivity in your projects. These modules allow you to connect your electronics to different networks, such as Wi-Fi, Bluetooth, LoRa, NFC, or other Standard Protocol.

With Grove network modules, you can easily add wireless capabilities to your projects, enabling data transmission, remote control, or interaction with other devices and the internet.

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="/Grove_network_module_intro" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📖 Wiki Platform</font></span></strong></a>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/catalogsearch/result/?bazaar4_retailer-products%5BrefinementList%5D%5Bnetwork%5D%5B0%5D=Wi-Fi&bazaar4_retailer-products%5BrefinementList%5D%5Bnetwork%5D%5B1%5D=Bluetooth&bazaar4_retailer-products%5BrefinementList%5D%5Bnetwork%5D%5B2%5D=LoRa%2FLoRaWan&bazaar4_retailer-products%5BrefinementList%5D%5Bnetwork%5D%5B3%5D=Ethernet&q=Grove" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ Purchase</font></span></strong></a>
</div>

### <span id="jump5"> Grove Accessories </span>

In addition to sensors and network modules, the Grove ecosystem offers a variety of accessories that complement and enhance your electronics projects. These accessories include components such as LCD displays, LED matrices, motor drivers, relay modules, and more.

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="/Grove_Accessories_Intro" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📖 Wiki Platform</font></span></strong></a>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/catalogsearch/result/?bazaar4_retailer-products%5BrefinementList%5D%5Bproduct_category%5D%5B0%5D=Accessories&q=Grove" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ Purchase</font></span></strong></a>
</div>

<!-- - [Grove Sensor](/Grove_Sensor_Intro)
- [Grove Network Module](/Grove_network_module_intro)
- [Grove Accessories](/Grove_Accessories_Intro) -->

<!-- ## Grove Selection Guides

- [Seeed Accelerometer Selection Guide](https://wiki.seeedstudio.com/Sensor_accelerometer/)
- [Seeed Barometer Selection Guide](https://wiki.seeedstudio.com/Barometer-Selection-Guide/)
- [Seeed Biomedicine Selection Guide](https://wiki.seeedstudio.com/Sensor_biomedicine/)
- [Seeed Distance Selection Guide](https://wiki.seeedstudio.com/Sensor_distance/)
- [Seeed Gas Sensor Selection Guide](https://wiki.seeedstudio.com/Seeed_Gas_Sensor_Selection_Guide/)
- [Seeed Light Sensor Selection Guide](https://wiki.seeedstudio.com/Sensor_light/)
- [Seeed Relay Selection Guide](https://wiki.seeedstudio.com/Seeed_Relay_Page/)
- [Seeed Sound Selection Guide](https://wiki.seeedstudio.com/Sensor_sound/)
 -->

### <span id="jump6"> The Boards supported by the Grove interface </span>

The Grove interface is designed to be compatible with a wide range of development boards and microcontrollers.

#### Published by Seeed Studio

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
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Learn More</font></span></strong></a></div></td>
      <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Base-Shield-V2.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Learn More</font></span></strong></a></div></td>
      <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/CH-BitMaker-V2-p-5330.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Learn More</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

:::tip
For more acknowledged boards supporting Grove interfaces, like Raspberry Pi, Pi Zero, or other boards, launched by Seeed Studio, you can check [here(extensions and kits)](https://www.seeedstudio.com/catalogsearch/result/?bazaar4_retailer-products%5BrefinementList%5D%5Bproduct_category%5D%5B0%5D=Extension%2Fhats%2Fexpansion&q=Grove).
:::

#### Published by Arduino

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
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://store.arduino.cc/products/arduino-mkr-connector-carrier-grove-compatible?queryID=undefined" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Learn More</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

#### Published by Adafruit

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
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.adafruit.com/product/4309" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Learn More</font></span></strong></a></div></td>
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.adafruit.com/product/4528" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Learn More</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

#### Published by DIGI

<div class="table-center">
 <table class="table-nobg">
    <tr class="table-trnobg">
      <th class="table-trnobg">Grove Connector Development Board - XBee, through-hole sockets</th>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div style={{textAlign:'center'}}><img src="https://www.digi.com/products/models/76000956/product-images/xbee-th-grove-connector-dev-board" style={{width:300, height:'auto'}}/></div></td>
  </tr>
    <tr class="table-trnobg"></tr>
  <tr class="table-trnobg">
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.digi.com/products/models/76000956" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Learn More</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

<!-- <div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="/Grove_Accessories_Intro" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📖 Wiki Platform</font></span></strong>
    </a>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/grove.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ Purchase</font></span></strong>
    </a>
</div> -->

### <span id="jump7"> The Kits come with the Grove Modules and Courses </span>

#### Arduino Board-based

Grove Beginner Kit for Arduino is one of the best Arduino Beginner Kit for beginners. It includes one Arduino compatible Board with 10 additional Arduino sensors and an all-in-one-piece PCB design. All the modules have been connected to the Seeeduino through the PCB stamp holes so Grove cables are not needed for connection. However, you can also take the modules out and use Grove cables to connect the modules. You can build any Arduino project you like with this Grove Beginner Kit For Arduino!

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
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="/Grove-Beginner-Kit-For-Arduino" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Learn More</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

:::tip
For more kits about Arduino, please click [here](https://www.seeedstudio.com/catalogsearch/result/?bazaar4_retailer-products%5BrefinementList%5D%5Bseries%5D%5B0%5D=Arduino&q=Arduino%20kits).
:::

#### Raspberry Pi Board-based

In Seeed, we designed 8 tutorials for you to start tinkering with some basic Grove modules and the Raspberry Pi 4 board. This section provides guides on how modules can be combined and applied in real-life applications.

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
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="/Grove_Base_Kit_for_Raspberry_Pi" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Learn More</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

:::tip
For more kits about Raspberry Pi, please check [here](https://www.seeedstudio.com/catalogsearch/result/?bazaar4_retailer-products%5BrefinementList%5D%5Bseries%5D%5B0%5D=Raspberry%20Pi&q=Raspberry%20Pi%20kits).
:::

#### SeeedStudio XIAO Board-based

The primary audience for “XIAO: Big Power, Small Board” encompasses hobbyists, students, educators, and professionals in electronics and machine learning who wish to explore and maximize the potential of compact hardware platforms. Typically, these readers may hold positions as electronics enthusiasts, DIY project creators, electronics educators, or even junior embedded system developers. As they advance in their careers, they might be preparing for roles such as electronics design engineers, IoT developers, or machine learning hardware integrators.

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
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="/XIAO-Kit-Courses" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Learn More</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

:::tip
For more kits about Seeed Studio XIAO Series, please check [here](https://www.seeedstudio.com/catalogsearch/result/?bazaar4_retailer-products%5BrefinementList%5D%5Bseries%5D%5B0%5D=XIAO&q=XIAO%20kits).
:::

#### Wio Terminal Board-based

This kit comes with Wio Terminal and a course in the box. This book is designed specifically for educators to be able to adopt the Wio Terminal into the classroom or workshops to show learners the power of TinyML. It provides the basic underpinnings that one would have to cover to teach the very basics of ML while keeping the concepts grounded in hands-on exercises.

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
   <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="/Wio-Terminal-TinyML-Kit-Course" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}>📚 Learn More</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

:::tip
For more kits about Wio Terminal, please check [here](https://www.seeedstudio.com/catalogsearch/result/?q=Wio+Terminal+kits).
:::

### <span id="jump8"> Co-Create Program - Grove Modules  </span>

Seeed Studio Fusion has launched a Grove Sensor Co-brand Campaign to help engineers turn their Grove designs into real products. Participants can have their designs manufactured and sold on Seeed Studio Bazaar (Product purchase page).

<div style={{textAlign:'center'}}><img src="https://www.seeedstudio.com/blog/wp-content/uploads/2023/03/project_2.png" style={{width:500, height:'auto'}}/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://docs.google.com/forms/d/e/1FAIpQLSe3A7_rIbn2OLO4JyJd_poGZodItCaRy6M6-3FtdqL3xG1Usg/viewform" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ Apply Now</font></span></strong></a>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/co-create.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 📚 More Information</font></span></strong></a>
</div>

### <span id="jump9"> Grove Cables </span>

<!-- ![fusion activity](https://www.seeedstudio.com/blog/wp-content/uploads/2022/07/Grove%E6%B4%BB%E5%8A%A81200x.png) -->

#### Normal Grove Cable

There are 5 types of Grove cables available for your projects and the lengths are 5cm, 20cm, 30cm, 40cm and 50 cm, shown below.

| 5cm | 20 cm | 30 cm | 40 cm | 50 cm |
|-----|-------|-------|-------|-------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/cable_5.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/cable_20.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/cable_30.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/cable_40.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/cable_50.jpg)|
|[Get One Now](https://www.seeedstudio.com/Grove-Universal-4-Pin-Buckled-5cm-Cable-5-PCs-Pack.html)|[Get One Now](https://www.seeedstudio.com/Grove-Universal-4-Pin-20cm-Unbuckled-Cable-5-PCs-Pack-p-749.html)|[Get One Now](https://www.seeedstudio.com/Grove-Universal-4-Pin-Buckled-30cm-Cable-5-PCs-Pack.html)|[Get One Now](https://www.seeedstudio.com/Grove-Universal-4-Pin-Buckled-40cm-Cable-5-PCs-Pack.html)|[Get One Now](https://www.seeedstudio.com/Grove-Universal-4-Pin-Buckled-50cm-Cable-5-PCs-Pack.html)|

#### Grove - Branch Cable

Use this cable to connect two I2C Grove modules to one I2C Stem connector. This cable is compatible to all I2C Grove modules. It will be very useful when you need to connect more than one I2C device to your Grove System.

<!-- [![// image](https://files.seeedstudio.com/wiki/GroveSystem/images/cable_branch.jpg)](https://www.seeedstudio.com/depot/grove-branch-cable-5pcs-pack-p-847.html?cPath=98_106_57) -->

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/GroveSystem/images/cable_branch.jpg" style={{width:300, height:'auto'}}/></div>

:::tip
You can check it out on the [Bazaar Purchase Page](https://www.seeedstudio.com/Grove-Branch-Cable-5PCs-pack.html). We have launched [Grove - I2C Hub (6 Port)](https://www.seeedstudio.com/Grove-I2C-Hub-6-Port-p-4349.html) for this function.
:::

<!-- 
Sample applications include:

* Connecting or daisy chaining two or more I2C devices. Multiple branch cables can be used to extend I2C busses.
* Connecting two devices that need to work at the same time. For example, a LED and a Relay could be connected to a Grove Shield using a single Grove Branch Cable. It would then be possible to turn both the LED and the Relay off or on simultaneously since the two devices would be controlled by a single digital pin. -->

#### Grove - Branch Cable for Servo

Grove Branch Cable for Servos is used to connect one or two servos to a project, with power and ground shared between the connectors and individual PWM signals for each servo connected to the Arduino's PWM-capable pins. The cable's four-pin keyed connector is typically connected to a Grove Shield digital socket, and the wire color (yellow or white) indicates the corresponding digital pin for the servo input.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/GroveSystem/images/cable_servo.jpg" style={{width:300, height:'auto'}}/></div>

:::tip
You can check it out on the [Bazaar Purchase Page](https://www.seeedstudio.com/Grove-Branch-Cable-for-Servo-5PCs-pack.html).
:::

#### Grove & Qwiic/STEMMA QT Interface to Male/Female Jumper Cables

This cable helps you to connect multiple Grove, Qwiic, and STEMMA QT modules to your development boards using a single cable.

You can connect one Grove Module and one Qwiic Module or STEMMA QT Module to [Seeeduino Lotus](https://www.seeedstudio.com/Seeeduino-V4-2-p-2517.html) or [Arduino UNO](https://www.seeedstudio.com/Arduino-Uno-Rev3-p-2995.html).

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/products/114992154/qwiic.png" style={{width:300, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/products/114992154/stemma.png" style={{width:300, height:'auto'}}/></div>

:::tip
You can check it out on the [Bazaar Purchase Page](https://www.seeedstudio.com/Grove-Qwiic-STEMMA-QT-Interface-to-Male-Female-Jumper-Cables-p-4467.html).
:::

#### Grove - 4 pin Female Jumper to Grove 4 pin Conversion Cable (5 PCs per PAck)

4 pin Female Jumper to Grove 4 pin Conversion Cable is being made available based on requests from customers to use Grove modules directly with Arduino. The female jumper on this cable is compatible with 2.54 pitch pin headers. With this cable, you can easily connect all of Seeed’s Grove modules to any 2.54mm pitch connector.

<div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comimagesproductgrove4p254.jpg" style={{width:300, height:'auto'}}/></div>

:::tip
You can check it out on the [Bazaar Purchase Page](https://www.seeedstudio.com/Grove-4-pin-Female-Jumper-to-Grove-4-pin-Conversion-Cable-5-PCs-per-PAck.html).
:::

#### Grove - 4 pin Male Jumper to Grove 4 pin Conversion Cable (5 PCs per Pack)

Grove is a convenient plug-and-play system with specialized interface, but that doesn't mean it couldn't be used in open ecosystem like breadboard. The male jumper on this cable is compatible with 2.54 pitch pin headers. With this cable, you can easily connect all of Seeed’s Grove modules to any 2.54mm pitch connector.

<div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comimagesproductmalejumper.jpg" style={{width:300, height:'auto'}}/></div>

:::tip
You can check it out on the [Bazaar Purchase Page](https://www.seeedstudio.com/Grove-4-pin-Male-Jumper-to-Grove-4-pin-Conversion-Cable-5-PCs-per-Pack.html).
:::

#### Grove Female Header - DIP-4P-2.0mm-90-Degree

This is a 4-pin, 2.0mm pitch, 90-Degree version, DIP Grove Female Header pack with 10pcs, which is suitable to perform wire transfers and get your board to connect to components.

<div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comimagesproductuni4901s.jpg" style={{width:300, height:'auto'}}/></div>

:::tip
You can check it out on the [Bazaar Purchase Page](https://www.seeedstudio.com/Grove-Universal-4-pin-connector-90-10-PCs.html).
:::

#### Grove Female Header - DIP-4P-2.0mm-10 Pcs

This is a 4-pin, 2.0mm pitch, DIP Grove Female Header pack with 10pcs, which is suitable to perform wire transfers and get your board to connect to components.

<div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comimagesproductuni4s.jpg" style={{width:300, height:'auto'}}/></div>

:::tip
You can check it on the [Bazaar Purchase Page](https://www.seeedstudio.com/Grove-Universal-4-pin-connector.html).
:::

## ✨ Contributor Project

- This page is updated by the [Seeed Studio Contributor Project](https://github.com/orgs/Seeed-Studio/projects/6).
- Much thanks to [Elizabeth's efforts](https://github.com/orgs/Seeed-Studio/projects/6?pane=issue&itemId=33931997) for your contribution and your work will be exhibited as a token of our appreciation!

## <span id="jump10"> Grove Projects </span>

Here are some project made with Grove for your reference. For more projects please refer to [Recipe](https://community.seeedstudio.com/discover.html?t=Grove) or [Instructables](https://www.instructables.com/howto/Grove/).

|Automated Watering|IoT Jar Notifier|Magic Mirror|
|------------------|--------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/planting.png)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/notifier.png)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/Magic_mirror.png)|
|[MAKE IT NOW!](https://www.instructables.com/id/Automated-Watering-of-Potted-Plants-with-Intel-Edi/)|[MAKE IT NOW!](https://www.instructables.com/id/IoT-Jar-Chandelier-Physical-Gmail-Twitter-Facebook/)|[MAKE IT NOW!](https://www.instructables.com/id/Magic-Mirror-Mini-Android-Powered/)|

| Crazy Caterpillar|Voice-Control IR Remote Controller| Plant Watering Device |
|------------------|--------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/Crazy_Caterpiller.png)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/Learnable_IR_Remote.png)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/6.jpg)|
|[MAKE IT NOW!](https://www.instructables.com/id/Crazy-Caterpillar-an-Arduino-Robot/)|[MAKE IT NOW!](https://www.instructables.com/id/Make-a-Voice-Control-IR-Remote-Controller-by-Ardui/)|[MAKE IT NOW!](https://www.instructables.com/id/DIY-an-Automatic-Plant-Watering-Device/)|

| Wi-Fi Speaker | DIY a toy car |Temperature-controlled USB Fan|
|------------------|--------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/7.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/8.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/Temperature_controlled_fan.png)|
|[MAKE IT NOW!](https://www.instructables.com/id/DIY-a-Wi-Fi-Speaker/)|[MAKE IT NOW!](https://www.instructables.com/id/Make-a-mini-toy-car-with-Arduino/)|[MAKE IT NOW!](https://www.instructables.com/id/Temperature-controlled-USB-fan-MilCandy/)|

| Pokemon Go SAFETY BADGE |LED Clay Ornament| Quality of Life Meter |
|------------------|--------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/10.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/LED_Clay_Ornament.png)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/12.jpg)|
|[MAKE IT NOW!](https://www.instructables.com/id/5-Minutes-to-DIY-Your-Own-Pokemon-Go-SAFETY-BADGE/)|[MAKE IT NOW!](https://www.instructables.com/id/LED-Clay-Ornament/)|[MAKE IT NOW!](https://www.instructables.com/id/Quality-of-Life-Meter-Mk2-Smarter-and-Connected/)|

|Grove Minimal Thermometer|More Humane Moisture Sensor| PI Game Box |
|------------------|--------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/Grove_Minimal_Thermometer.png)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/More_Humane_Moisture_Sensor.png)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/project_images/15.jpg)|
|[MAKE IT NOW!](https://www.instructables.com/id/Grove-Minimal-Thermometer/)|[MAKE IT NOW!](https://www.instructables.com/id/More-Humane-Moisture-sensor/)|[MAKE IT NOW!](https://www.instructables.com/id/DIY-a-Raspberry-Game-2048/)|

## <span id="jump11"> More Knowledge about Grove Ecosystm </span>

The following information is presented by the Seeed Studio and may be outdated. We welcome updates from the community to renew the content here if needed!

For more information on how to contribute please click <strong><a href="/Contributor"><span><font color={'8DC215'} size={"4"}>here!</font></span></a></strong>

### Interface of Grove modules

You may notice that Grove cables come in 4 different colours.

- **Pin 1** - Yellow (for example, SCL on I2C Grove Connectors)
- **Pin 2** - White (for example, SDA on I2C Grove Connectors)
- **Pin 3** - Red - VCC on all Grove Connectors
- **Pin 4** - Black - GND on all Grove Connectors

There're mainly 4 type of Interface of Grove modules.

#### Grove Digital

A digital Grove connector consists of the standard four lines coming into the Grove plug.   The two signal lines are generically called D0 and D1.  Most modules only use D0, but some do (like the LED Bar Grove display) use both.   Often base units will have the first connector called D0 and the second called D1 and they will be wired D0/D1 and then D1/D2, etc.

Examples of Grove Digital modules are:   **Switch Modules**, the **Fan Module**, and the **LED Module**.  In Figure 8, you can see what the Grove connector looks like on the schematic for the LED Grove module.   They can range from simple to very complex.

|pin|Function  | Note   |
|--------|------|-----|
|pin1 | Dn   | Primary Digital Input/Output |
|pin2   | Dn+1 | Secondary Digital Input/Output|
|pin3   | VCC  | Power for Grove Module, 5V/3.3V|
|pin4 | GND  | Ground |

#### Grove Analog

A Grove Analog connector consists of the standard four lines coming into the Grove plug.   The two signal lines are generically called A0 and A1.  Most modules only use A0.   Often base units will have the first connector called A0 and the second called A1 and they will be wired A0/A1 and then A1/A2, etc.

|pin|Function  | Note   |
|--------|------|-----|
|pin1 | An | Primary Analog Input |
|pin2   | An+1| Secondary Analog Input|
|pin3   | VCC  | Power for Grove Module, 5V/3.3V|
|pin4 | GND  | Ground |

#### Grove UART

The Grove UART module is a specialized version of a Grove Digital Module.  It uses both Pin 1 and Pin 2 for the serial input and transmit.  The Grove UART plug is labeled from the base unit point of view.   In other words, Pin 1 is the RX line (which the base unit uses to receive data, so it is an input) where Pin 2 is the TX line (which the base unit uses to transmit data to the Grove module).

|pin|Function  | Note   |
|--------|------|-----|
|pin1 | RX | Serial Receive |
|pin2   | TX| Serial Transmit|
|pin3   | VCC  | Power for Grove Module, 5V/3.3V|
|pin4 | GND  | Ground |

#### Grove I2C

Those long term readers of this blog know that our favourite devices are I2C sensors.   There are many types of I2C Grove sensors available.   Most are 5V/3.3V devices, but there are a few that are only 3.3V or 5.0V.  You need to check the specifications.

The Grove I2C connector has the standard layout.   Pin 1 is the SCL signal and Pin 2 is the SDA signal.   Power and Ground are the same as the other connectors.  This is another special version of the Grove Digital Connector.  In fact, often the I2C bus on a controller (like the ESP8266, Raspberry Pi and the Arduino) just uses Digital I/O pins to implement the I2C bus.  The pins on the Raspberry Pi and Arduino are special with hardware support for the I2C bus.

|pin|Function  | Note   |
|--------|------|-----|
|pin1 | SCL | I2C Clock |
|pin2   | SDA| I2C Data|
|pin3   | VCC  | Power for Grove Module, 5V/3.3V|
|pin4 | GND  | Ground |

### Size of Grove

There are 5 sizes of Grove boards available.

| 1X1 | 1X2 | 1X3 | 2X2 | 2X3 |
|---|-----|------|-----|----|
|20x20mm|20x40mm|20x60mm|40x40mm|40x60mm|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/size1x1.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/size1x2.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/size1x3.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/size2x2.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/size2x3.jpg)|

Here are the dimensions.

- Grove 20X20 DIP:

![](https://files.seeedstudio.com/wiki/GroveSystem/images/20_20dip.png)

- Grove 20X20 SMD Horizontal:

![](https://files.seeedstudio.com/wiki/GroveSystem/images/20_20smd_horizontal.png)

- Grove 20X20 SMD Vertical:

![](https://files.seeedstudio.com/wiki/GroveSystem/images/20_20smd_vertical.png)

- Grove 20X40 DIP:

![](https://files.seeedstudio.com/wiki/GroveSystem/images/40_40dip.png)

- Grove 20X40 SMD Horizontal:

![](https://files.seeedstudio.com/wiki/GroveSystem/images/40_40smd_horizontal.png)

- Grove 20X40 SMD Vertical:

![](https://files.seeedstudio.com/wiki/GroveSystem/images/40_40smd_vertical.png)

For the detail mechnical drawing, please refer to [Grove Mechnical Drawing](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove_Mechnical_Drawing.zip).

<!-- 
## Choose your Grove

Want some Grove modules for your project? Here are some recommendations, more products please refer to [Bazaar](https://www.seeedstudio.com/) or [Bazaar-Grove](https://www.seeedstudio.com/catalogsearch/result/?q=Grove).

### Grove Basic Input and Output

| Grove - LED| Grove - Rotary Angle Sensor |Grove - Button(P)|
|-----------|--------------------------|----------------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Red_LED/img/45d_small.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Rotary_Angle_Sensor/img/101020017.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove_Button/image/Button_p_s.png)|
| [More Details](https://www.seeedstudio.com/Grove-Red-LED.html) | [More Details](https://www.seeedstudio.com/Grove-Rotary-Angle-Sensor.html) | [More Details](https://www.seeedstudio.com/Grove-Button-P.html) |

| Grove - Micro Switch| Grove - Encoder | Grove - I2C Touch Sensor |
|-----------|--------------------------|----------------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Switch-P/img/small.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/basic_5.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove-I2C_Touch_Sensor/img/45d_small.jpg)|
| [More Details](https://www.seeedstudio.com/Grove-Micro-Switch.html) | [More Details](https://www.seeedstudio.com/Grove-Encoder-p-1352.html) | [More Details](https://www.seeedstudio.com/Grove-I2C-Touch-Sensor-p-840.html) |

### Grove for Display

| OLED Display 0.96" (SSD1315) | OLED Display 1.12" V2 | Triple Color E-Ink Display 2.13" |
|-----------|--------------------------|----------------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/Grove-OLED-Display-0.96-SSD1315-/img/Grove-OLED-Displey-0.96-SSD1315-thumbnail.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove_OLED_1.12/images/45d_small.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Triple_Color_E-Ink_Display_2.13/img/thumbnail.jpg)|
| [More Details](https://www.seeedstudio.com/Grove-OLED-Display-0-96-SSD1315-p-4294.html) | [More Details](https://www.seeedstudio.com/Grove-OLED-Display-1-12-V2.html) | [More Details](https://www.seeedstudio.com/Grove-Triple-Color-E-Ink-Display-2-13-p-2889.html) |

|Tripple Color E-Ink Diaplay 1.54"|0.54 Red Dual Alphanumeric Display|4 Digit Display|
|-----------|--------------------------|----------------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Triple_Color_E-Ink_Display_1.54/img/thumbnail.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove-0.54-Red-Dual-Alphanumeric-Display/img/front-s.png)|![enter image description here](https://files.seeedstudio.com/wiki/Grove-4-Digit_Display/img/Thumbnail.png)|
| [More Details](https://www.seeedstudio.com/Grove-LCD-RGB-Backlight-p-1643.html) | [More Details](https://www.seeedstudio.com/Grove-4-Digit-Display-p-1198.html) | [More Details](https://www.seeedstudio.com/Grove-LED-Bar-v2.0-p-2474.html) |

### Grove for Motion Detect

|Single Axis Analog Accelerometer| Digital Accelerometer(±400g) | 3-Axis Digital Gyro |
|--------------------------|---------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Single-Axis-Analog-Accelerometer-100g-ADXL1001/img/Grove---Single-Axis-Analog-Accelerometer-100g-ADXL1001-thumbnail.png)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/motion_2.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/motion_3.jpg)|
|[More Details](https://www.seeedstudio.com/Grove-Single-Axis-Analog-Accelerometer-100g-ADXL1001-p-4035.html)|[More Details](https://www.seeedstudio.com/Grove-3-Axis-Digital-Accelerometer%28%C2%B1400g%29-p-1897.html)|[More Details](https://www.seeedstudio.com/Grove-3-Axis-Digital-Gyro-p-750.html)|

| 3-Axis Digital Compass | 3-Axis Digital Compass V2 | 3-Axis Analog Accelerometer |
|--------------------------|---------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/motion_4.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove-3-Axis_Digitial_Compass_v2.0/img/45d_small.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/motion_6.JPG)|
|[More Details](https://www.seeedstudio.com/Grove-3-Axis-Digital-Compass-p-759.html)|[More Details](https://www.seeedstudio.com/Grove-3-Axis-Digital-Compass-V2.html)|[More Details](https://www.seeedstudio.com/Grove-3-Axis-Analog-Accelerometer-p-1086.html)|

| 3-Axis Digital Acc(±16g) | 6-Axis Acc&Compass v2.0 | 6-Axis Acc&Gyroscope |
|--------------------------|---------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/motion_7.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/motion_8.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/motion_9.jpg)|
|[More Details](https://www.seeedstudio.com/Grove-3-Axis-Digital-Accelerometer(%C2%B116g)-p-1156.html)|[More Details](https://www.seeedstudio.com/Grove-6-Axis-Accelerometer%26Compass-v2.0-p-2476.html)|[More Details](https://www.seeedstudio.com/Grove-6-Axis-Accelerometer%26Gyroscope-p-2606.html)|

### Grove for Communication

| Uart Wifi V2 | 433MHz Simple RF link kit | 125KHz RFID Reader |
|--------------------------|---------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Uart_Wifi/img/V2/thumbnail.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/comu_2.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/comu_5.jpg)|
|[More Details](https://www.seeedstudio.com/Grove-UART-WiFi-V2-ESP8285.html)|[More Details](https://www.seeedstudio.com/Grove-433MHz-Simple-RF-link-kit-p-1062.html)|[More Details](https://www.seeedstudio.com/Grove-125KHz-RFID-Reader-p-1008.html)|

|BLE|BLE (dual model) |BLE Shield|
|--------------------------|---------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/comu_6.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/comu_7.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Seeed_BLE_Shield/img/small.png)|
|[More Details](https://www.seeedstudio.com/Grove-BLE-p-1929.html)|[More Details](https://www.seeedstudio.com/Grove-BLE-(dual-model)-p-2407.html)|[More Details](https://www.seeedstudio.com/Seeed-Blueseeed-Shield-HM11.html)|

|NFC Antenna| Grove - NFC | Grove - NFC Tag |
|--------------------------|---------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/comu_7.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/comu_8.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/comu_9.jpg)|
|[More Details](https://www.seeedstudio.com/NFC-Antenna-p-1805.html)|[More Details](https://www.seeedstudio.com/Grove-NFC-p-1804.html)|[More Details](https://www.seeedstudio.com/Grove-NFC-Tag-p-1866.html)|

### Grove for Environment

|CO2&Tem&Humi Sensor|Multichannel Gas Sensor v2|Temp&Humi&Barometer Sensor|
|--------------------------|---------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/Grove-CO2-Temperature-Humidity-Sensor-SCD30/img/thumbnial.png)|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Multichannel_Gas_Sensor/img/Grove-Multichannel_Gas_Sensor_V2_101020820/IMG/V2.png)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/env_3.jpg)|
|[More Details](https://www.seeedstudio.com/Grove-CO2-Temperature-Humidity-Sensor-SCD30-p-2911.html)|[More Details](https://www.seeedstudio.com/Grove-Multichannel-Gas-Sensor-v2-p-4569.html)|[More Details](https://www.seeedstudio.com/Grove-BME280-Environmental-Sensor-Temperature-Humidity-Barometer.html)|

|Round Force Sensor|Air Quality Sensor v1.3| Gas Sensor(O2) |
|--------------------------|---------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Round_Force_Sensor_FSR402/img/thumbnail.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove_Air_Quality_Sensor_v1.3/img/Grove_Air_Quality_Sensor_small.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/env_6.jpg)|
|[More Details](https://www.seeedstudio.com/Grove-Round-Force-Sensor-FSR402.html)|[More Details](https://www.seeedstudio.com/Grove-Air-Quality-Sensor-v1-3-Arduino-Compatible.html)|[More Details](https://www.seeedstudio.com/Grove-Gas-Sensor(O2)-p-1541.html)|

| Dust Sensor | Moisture Sensor |Integrated Pressure Sensor Kit|
|--------------------------|---------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/env_7.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/env_8.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/Grove-Integrated-Pressure-Sensor-Kit-MPX5700AP/img/Grove-Integrated-Pressure-Sensor-Kit-MPX5700AP-thumbnail.jpg)|
|[More Details](https://www.seeedstudio.com/Grove-Dust-Sensor-p-1050.html)|[More Details](https://www.seeedstudio.com/Grove-Moisture-Sensor-p-955.html)|[More Details](https://www.seeedstudio.com/Grove-Integrated-Pressure-Sensor-Kit-MPX5700AP-p-4295.html)|

### Grove for Robot

| I2C Mini Motor Driver | I2C Motor Driver | Grove - Servo |
|--------------------------|---------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/robot_1.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/robot_2.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/robot_3.jpg)|
|[More Details](https://www.seeedstudio.com/Grove%C2%A0-%C2%A0I2C%C2%A0Mini%C2%A0Motor%C2%A0Driver-p-2508.html)|[More Details](https://www.seeedstudio.com/Grove-I2C-Motor-Driver-p-907.html)|[More Details](https://www.seeedstudio.com/Grove-Servo-p-1241.html)|

|Line Finder v1.1| Ultrasonic Ranger | 80cm Infrared Proximity Sensor |
|--------------------------|---------------------------|-----------------------|
|![enter image description here](https://files.seeedstudio.com/wiki/Grove_Line_Finder/img/line_finder_s.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/robot_5.jpg)|![enter image description here](https://files.seeedstudio.com/wiki/GroveSystem/images/robot_6.jpg)|
|[More Details](https://www.seeedstudio.com/Grove-Line-Finder-v1-1.html)|[More Details](https://www.seeedstudio.com/Grove-Ultrasonic-Ranger-p-960.html)|[More Details](https://www.seeedstudio.com/Grove-80cm-Infrared-Proximity-Sensor-p-788.html)| -->

## <span id="jump12"> Resource for Grove </span>

【**ZIP**】[Grove Mechnical Drawing](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove_Mechnical_Drawing.zip)

【**ZIP**】[Dimension of Grove 20X20 DIP](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove-20x20-Plug-vertical.zip)

【**ZIP**】[Dimension of Grove 20X40 DIP](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove-20x40-Plug-vertical.zip)

【**ZIP**】[Dimension of Grove 20X20 SMD Vertical](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove-20x20-SMD-vertical.zip)

【**ZIP**】[Dimension of Grove 20X40 SMD Vertical](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove-20x40-SMD-vertical.zip)

【**ZIP**】[Dimension of Grove 20X20 SMD Horizontal](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove20x20-SMD-horizontal.zip)

【**ZIP**】[Dimension of Grove 20X40 SMD Horizontal](https://files.seeedstudio.com/wiki/GroveSystem/res/Grove-20x40-SMD-horizontal.zip)

## <span id="jump13"> Tech Support & Product Discussion </span>

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
