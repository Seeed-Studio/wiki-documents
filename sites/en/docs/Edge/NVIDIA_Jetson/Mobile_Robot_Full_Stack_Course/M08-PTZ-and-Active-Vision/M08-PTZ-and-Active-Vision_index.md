---
title: "NVIDIA Jetson Mobile Robot M08: PTZ Gimbal and Active Vision"
description: 'Mobile robot full-stack course: M8 Execution Layer: Gimbal and Active Vision'
keywords:
  - reComputer
  - Jetson
  - Robotics
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_m_ptz_and_active_vision_overview
last_update:
  date: 12/10/2026
  author: Youjiang
createdAt: '2026-12-11'
url: https://wiki.seeedstudio.com/jetson_mobile_robot_m_ptz_and_active_vision_overview/
updatedAt: '2026-12-15'
---

> Experiment code and configurations: [GitHub repository](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# M8 Execution Layer: Gimbal and Active Vision

[English](/jetson_mobile_robot_m_ptz_and_active_vision_overview)

> Stop only receiving images; decide where to look.

The perception and decision chapters answer what the environment is and where to go. At the execution layer the robot has to move in order to gain information. This module follows a dual-axis gimbal: first the difference between passive and active vision, then the loop that turns an image error into a motor angle, and finally a camera-and-servo setup on a Jetson that keeps a moving target in view.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/01-gimbal-hardware.png" alt="A dual-axis motorized gimbal" /></div>

*A dual-axis motorized gimbal with a camera module, redirecting the field of view through horizontal and vertical rotation.*

## How to Study This Module

| Chapter | Central question | Outcome |
| --- | --- | --- |
| [8.1 Gimbal Motor Control and Active Target Tracking](/jetson_mobile_robot_gimbal_motor_control_active_target) | How does a detection-box offset become a gimbal angle command? | A record of one banana-tracking run |
| 8.2 Gimbal-Chassis Coordination and Visual Servoing (in progress) | How does the chassis follow a target instead of only turning toward it? | A target-following experiment |

8.1 stands on its own: it needs a Jetson with a USB camera, a servo gimbal with position feedback, and a target that can be detected. 8.2 then adds a mobile chassis, upgrading the capability from target tracking to target following.

## Directory Layout

```text
M08-PTZ-and-Active-Vision/
├── README.md                        # this page
├── README_zh_CN.md
└── 8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/
    ├── README_en_US.md              # chapter text and lab procedure
    ├── README_zh_CN.md
    └── assets/images/               # figures
```

A module-level checksum list will be added once the accompanying code is in the repository.

## Prerequisites and Hardware

Before 8.1, familiarity with camera imaging and detection boxes is helpful (see the relevant chapters of M2 and M4). The chapter does not depend on the mapping and navigation content of M6. The lab assumes basic Linux terminal and Python skills.

| Item | Device used in 8.1 |
| --- | --- |
| Compute | reComputer Robotics J5012 |
| Vision | Orbbec Gemini 335Lg USB depth camera |
| Actuation | WHEELTEC C06 dual-axis servo gimbal + 12 V external power supply |
| Target | One banana (easy to detect and geometrically stable) |

Comparable devices can be substituted, but the device nodes and the gimbal control program then need to be adjusted accordingly.

## Current Status

**8.1 text:** complete in English and Chinese, covering active vision concepts, gimbal structure, image-error computation, PID basics, engineering issues, and the full lab procedure.

**8.2 gimbal-chassis coordination:** in progress. It introduces a mobile chassis and covers visual servoing, distance keeping, and coordination when the gimbal reaches its limit.

**Code:** not yet included in this repository. The lab commands refer to `~/active-gimbal-lab` on the experiment machine, which contains the two entry scripts `gimbal_move.py` and `active_gimbal_tracking.py`. Entry instructions will be added here once the code is organized into the repository.

## See Also

- [8.1 Gimbal Motor Control and Active Target Tracking](/jetson_mobile_robot_gimbal_motor_control_active_target)
- [Course overview](/jetson_mobile_robot_course_overview)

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
