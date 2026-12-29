---
description: Chapter 6 of the Seeed Physical AI Beginner's Course — assemble the reBot Arm, assemble the power supply, wire the arm, and power it on for the first time.
title: Chapter 6 - Assembly, Power Supply, and First Power-On
hide_title: true
keywords:
  - reBot
  - Robotic Arm
  - Assembly
  - Power Supply
  - Wiring
  - Course
image: https://raw.githubusercontent.com/Seeed-Projects/reBot-DevArm/main/media/v1.0.png
slug: /robotics/rebot_physical_ai_course_chapter_6
displayed_sidebar: RebotCourseSidebar
translation:
  skip: [zh-CN]
last_update:
  date: 2026-09-17
  author: ZhuYaoHui
createdAt: '2026-09-17'
updatedAt: '2026-10-09'
url: https://wiki.seeedstudio.com/robotics/rebot_physical_ai_course_chapter_6/
---

import '/src/css/rebot-wiki-style.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<div className="rebot-page rebot-course">

<section className="doc-hero doc-hero--single">
  <div>
    <span className="eyebrow">Stage 2 · Chapter 6</span>
    <h1>Assembly, Power Supply, and First Power-On</h1>
    <p>Follow the assembly and wiring instructions for your B601 version and check the power requirements before the first power-on.</p>
    <div className="hero-actions">
      <a href="#overview">Chapter overview</a>
      <a href="#wiring">Wiring</a>
    </div>
  </div>
</section>

<a id="overview"></a>

<a id="assembly"></a>

## 6.1 Robotic Arm Assembly

<Tabs groupId="rebot-course-arm-version">
<TabItem value="dm" label="B601-DM">

<div className="video-container">
  <iframe src="https://www.youtube.com/embed/rfTQoFCfnMc" title="reBot DM Robotic Arm Assembly" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</TabItem>

<TabItem value="rs" label="B601-RS">

<div className="video-container">
  <iframe src="https://www.youtube.com/embed/Bv60NPO0TRo" title="reBot RS Robotic Arm Assembly" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</TabItem>
</Tabs>

<a id="power-supply-assembly"></a>

## 6.2 Power Supply Assembly

<Tabs groupId="rebot-course-arm-version">
<TabItem value="dm" label="B601-DM">

<div className="video-container">
  <iframe src="https://www.youtube.com/embed/DHFA2UfQzUo" title="reBot DM Power Supply Assembly" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</TabItem>

<TabItem value="rs" label="B601-RS">

<div className="video-container">
  <iframe src="https://www.youtube.com/embed/5GitUWT9gx0" title="reBot RS Power Supply Assembly" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</TabItem>
</Tabs>

<a id="wiring"></a>

<a id="rebot-dm-wiring"></a>
<a id="rebot-rs-wiring"></a>

## 6.3 Robotic Arm Wiring

<Tabs groupId="rebot-course-arm-version">
<TabItem value="dm" label="B601-DM">


<div className="video-container">
  <iframe src="https://www.youtube.com/embed/vVxCOfu5ZCE" title="reBot DM Robotic Arm Wiring" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

**1. Connect the robotic arm to the adapter board.**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-01.jpg" alt="Connect the robotic arm to the adapter board" />
</div>

**2. Power supply connection: XT60 to XT30 cable.**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-02.jpg" alt="Power supply connection: XT60 to XT30 cable" />
</div>

**3. Connect the XT60 to XT30 cable to the adapter board.**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-03.jpg" alt="Connect the XT60 to XT30 cable to the adapter board" />
</div>

**4. Connect USB2CAN to GH1.25 2-pin.**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-04.jpg" alt="Connect USB2CAN to GH1.25 2-pin" />
</div>

**5. Connect the other end of the GH1.25 2-pin cable to the adapter board.**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-05.jpg" alt="Connect the other end of the GH1.25 2-pin cable to the adapter board" />
</div>

**6. Connect USB2CAN to the computer via a Type-C data cable.**

:::warning
Motor 1 and motor 2 must be connected to each other.
:::

</TabItem>

<TabItem value="rs" label="B601-RS">


<div className="video-container">
  <iframe src="https://www.youtube.com/embed/llSa6qn3yrY" title="reBot RS Robotic Arm Wiring" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

**1. Connect the robotic arm to the adapter board.**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-06.jpg" alt="Connect the robotic arm to the adapter board" />
</div>

**2. Power supply connection: XT60 to XT30 cable.**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-07.jpg" alt="Power supply connection: XT60 to XT30 cable" />
</div>

**3. Connect the XT60 to XT30 cable to the adapter board.**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-08.jpg" alt="Connect the XT60 to XT30 cable to the adapter board" />
</div>

**4. Connect CANable to GH1.25 2-pin cable.**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-09.jpg" alt="Connect CANable to GH1.25 2-pin cable" />
</div>

**5. Connect the other end of the GH1.25 2-pin cable to the adapter board.**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-10.jpg" alt="Connect the other end of the GH1.25 2-pin cable to the adapter board" />
</div>

**6. Connect CANable to the computer.**

:::warning
Motor 1 and motor 2 must be connected to each other.
:::

</TabItem>
</Tabs>

<a id="power-requirements"></a>

## 6.4 Robotic Arm Power Supply Requirements

The power supply requirement for reBot DM is 24V, and the power supply requirement for reBot RS is 48V.

Below are our recommended power supply usage instructions:

:::danger Set the voltage selector correctly!
If your household voltage is 220V, please set the DIP switch on the side of the power supply to 230V. If your household voltage is 110V, please set the DIP switch on your power supply to 115V.
:::

<div className="course-comparison">

<div className="image-frame">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-11.png" alt="Power supply DIP switch 220V" />
  <p>220 V input · 230 V setting</p>
</div>

<div className="image-frame">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-12.png" alt="Power supply DIP switch 110V" />
  <p>110 V input · 115 V setting</p>
</div>

</div>

<a id="power"></a>

## 6.5 Robotic Arm Power-On

For the reBot DM robotic arm, the lights of all joints will light up and turn red, at which point the robotic arm is in a disabled state.

The reBot RS robotic arm is no different from when it is powered off, and can only be determined through communication with the motor.

</div>
