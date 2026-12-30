---
title: "Jetson Mobile Robot M10 Integrated Capstone Projects"
description: "Jetson mobile robot M10 capstone projects provide GitHub code and settings for camera-based banana detection, fence-aware navigation, and gripper-limited pick-and-place tasks."
keywords:
  - reComputer
  - Jetson
  - Robotics
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_m_integrated_projects_overview
last_update:
  date: 12/24/2026
  author: Youjiang
---

> Experiment code and configurations: [GitHub repository](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# M10 Capstone Projects

> The camera can see a toy banana beyond the fence long before the gripper can reach it.

## Project Overview

The camera can see a toy banana beyond the fence long before the gripper can reach it. In the parking bay, the opposite happens. The closer the robot gets, the more of the tape disappears under the chassis.

In the first project you decide how far the base should move before an arm takes over. In the second you decide when there is too little visual evidence to keep reversing.

| [10.1 Mobile Manipulation](/jetson_mobile_robot_mobile_manipulation_so101) | [10.2 Vision-Guided Reverse Parking](/jetson_mobile_robot_vision_guided_reverse_parking) |
| :---: | :---: |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M10-Integrated-Projects/10.1_Mobile_Manipulation/approach.gif" alt="The base approaches the fence before the arm reaches out" /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M10-Integrated-Projects/08-visual-parking.gif" alt="Supervised reversing and a BEV replay from a separate run" /> |
| [Grasping code and example](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main/projects/mobile_manipulation) | [Parking code and example](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main/projects/visual_parking) |

## How to Study This Module

Choose either project. Start with 10.1 after [9.1 Pick and place](/jetson_mobile_robot_so101_pick_and_place), or 10.2 if you have stitched a four-camera surround view. Both offline exercises run on a computer with Python 3.10.

| Lab | On your computer | On the robot |
| --- | --- | --- |
| 10.1 | Change a target position and see when an arm can reach it | J501, differential drive, Gemini 2 and two SO-101 arms |
| 10.2 | Preview a path from bay corners and investigate a stop | J501, differential drive with wheel feedback and four calibrated fisheye cameras |

Both projects use the existing chassis service. Parking also requires a BEV service. Complete the offline exercise before connecting hardware. Run one project at a time with an operator present.

---

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
