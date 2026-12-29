---
title: "M09 Robot Arms: Full-Stack Course for Jetson Mobile Manipulation"
description: "Jetson robot arm module provides GitHub code and configurations for servo-driven grasping, banana pickup, and mobile manipulation tasks in M09."
keywords:
  - reComputer
  - Jetson
  - Robotics
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_m_robot_arms_overview
last_update:
  date: 12/24/2026
  author: Youjiang
sidebar_label: "M9 Robot Arms"
---

> Experiment code and configurations: [GitHub repository](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# M9 Robot Arms

> The fingers close, but the toy banana stays on the straw.

## [9.1 Pick and Place with SO-101](/jetson_mobile_robot_so101_pick_and_place)

The fingers close, but the toy banana stays on the straw. Was the depth reading wrong, or did the gripper stop too high? Compare the color and depth images, then check each position along the pick.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/07-so101-grasp.gif" alt="An SO-101 lifts a toy banana from the straw" /></div>

Try the [offline exercise](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/mobile_manipulation/scripts/arm_only.py) on your computer. Change the target distance and height to find the first pose the arm cannot reach.

Planned topics include hand–eye calibration, MoveIt 2, Pinocchio and GraspNet.

## Further Reading · Learning to Grasp from Demonstrations

In the offline exercise in 9.1, you moved the banana farther away to see whether the gripper could still reach it. Now imagine an operator guiding the arm to pick up the banana from several different positions. How could the robot learn to grasp it from those demonstrations?

[Seeed Studio's hands-on course on reBot Arm and NVIDIA Isaac](https://www.seeedstudio.com/sim-to-real-with-seeed-rebot-and-nvidia-isaac) uses the reBot Arm B601 RS to show how to record teleoperated demonstrations with LeRobot, train a vision-language-action (VLA) model and deploy it on Jetson.

| Question | Where to start in the course |
| --- | --- |
| What should you record during a pick? | Start with 3.1 to see how to match each camera frame with the joint states and operator commands recorded at the same time. |
| How can simulation supplement real-world data? | Read 1.3 and 3.4–3.5 to explore the challenges of transferring skills from simulation to a real robot. Learn how to collect demonstrations in Isaac Sim and vary the appearance of a scene with Cosmos Transfer. |
| How can you tell whether the arm has learned to grasp? | Sections 3.2–3.3 cover training a GR00T 1.7 policy and testing it on the real arm. Chapter 4 shows how to run the model on Jetson with TensorRT. |

After reading 3.1, replay the animation above and find the frame where the fingers start to close. Can you tell how far above the straw the gripper is from that image alone? How would you use the depth image and joint angles from the same instant to check whether the gripper had descended far enough to grasp the banana?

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
