---
description: Chapter 2 of the Seeed Physical AI Beginner's Course — get to know the reBot Arm open-source project, the difference between the DM and RS versions, and its open-source hardware and software.
title: Chapter 2 - Hardware and the Open-Source Project
hide_title: true
keywords:
  - reBot
  - B601-DM
  - B601-RS
  - Robotic Arm
  - Open Source
  - Course
image: https://raw.githubusercontent.com/Seeed-Projects/reBot-DevArm/main/media/v1.0.png
slug: /robotics/rebot_physical_ai_course_chapter_2
displayed_sidebar: RebotCourseSidebar
translation:
  skip: [zh-CN]
last_update:
  date: 2026-09-17
  author: ZhuYaoHui
createdAt: '2026-09-17'
updatedAt: '2026-10-09'
url: https://wiki.seeedstudio.com/robotics/rebot_physical_ai_course_chapter_2/
---

import '/src/css/rebot-wiki-style.css';

<div className="rebot-page rebot-course">

<section className="doc-hero doc-hero--single">
  <div>
    <span className="eyebrow">Stage 1 · Chapter 2</span>
    <h1>Getting to Know reBot Arm Hardware and the Open-Source Project</h1>
    <p>Explore the reBot Arm B601, compare the DM and RS versions, and find the open-source resources for building and developing with the arm.</p>
    <div className="hero-actions">
      <a href="#overview">Chapter overview</a>
      <a href="#open-source">Open source</a>
    </div>
  </div>
</section>

<a id="overview"></a>

<a id="what-is-rebot-arm"></a>

## 2.1 What Is reBot Arm

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-2/ch2-01.png" alt="reBot Arm" />
</div>

The reBot Arm B601 is a fully open-source robotic arm released by Seeed Studio, from structural hardware to software. It is an open-source desktop robotic arm for robotics education, algorithm development, and embodied intelligence research. It adopts a modular mechanical structure, provides approximately 750 mm reach and 6+1 degrees of freedom, connects to a computer via USB-CAN, and can be used for experiments such as robotic arm control, robot vision, imitation learning, and VLA.

reBot Arm is not just robotic arm hardware; it also provides complete development materials from low-level control to high-level AI applications. From this open-source project, you can learn from scratch:

- Robotic arm design and assembly (DM product detail video);
- Robotic arm calibration and joint control;
- Forward kinematics, inverse kinematics, and trajectory planning;
- Pinocchio dynamics analysis and MeshCat visualization;
- Leader–Follower master-slave teleoperation;
- LeRobot data collection, training, and evaluation; Hugging Face web page recording;
- RGB-D visual recognition and autonomous grasping;
- Isaac Sim;
- ROS2 integration and secondary development;
- Adaptation of robot policy models such as ACT and GR00T.

Its main goal is to allow users to learn and validate robotic arm and embodied intelligence algorithms using relatively low-cost, open, and modifiable hardware.

<a id="two-versions"></a>

## 2.2 Why Design Two Versions: DM and RS

The reBot Arm B601 offers two versions:

- **B601-DM**
- **B601-RS**

Both versions use a similar mechanical structure and upper-layer software system, but use different types of joint motors.

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-2/ch2-02.png" alt="DM and RS comparison" />
</div>

<a id="parameter-comparison"></a>

## 2.3 Parameter Comparison Between reBot Arm DM and reBot Arm RS

| Product                | reBot Arm DM                                                                     | reBot Arm RS                                                                     |
| ---------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| **SKU**                | 100065783                                                                        | 100019336                                                                        |
| **Degrees of Freedom** | 6+1                                                                              | 6+1                                                                              |
| **Rated Payload**      | **1.5 kg**                                                                       | **2.5 kg**                                                                       |
| **Maximum Payload**    | **2.5 kg**                                                                       | **5 kg**                                                                         |
| **Repeatability**      | **0.2 mm**                                                                       | **0.1 mm**                                                                       |
| **Reach**              | 767 mm                                                                           | 754.7 mm                                                                         |
| **Communication**      | CAN Bus via USB-CAN Adapter                                                      | CAN Bus via USB-CAN Adapter                                                      |
| **Power Supply**       | 24V DC, 15A                                                                      | 48V DC, 12.5A                                                                    |
| **Actuator Type**      | Damiao DM Planetary Gear Joint Actuators    | RoboStride Quasi-Direct-Drive Joint Actuators  |

[Buy a B601 bundle](/robotics/rebot_physical_ai_course_chapter_3/#stage-2) · [See joint actuator models and purchase links](/robotics/rebot_physical_ai_course_chapter_3/#joint-actuators)

<a id="open-source"></a>

## 2.4 Open-Source Hardware and Open-Source Software

Both the hardware and software materials of reBot Arm are open to the public.

GitHub repository: [reBot-DevArm on GitHub](https://github.com/Seeed-Projects/reBot-DevArm/)

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-2/ch2-03.png" alt="Open-source hardware and software" />
</div>

</div>
