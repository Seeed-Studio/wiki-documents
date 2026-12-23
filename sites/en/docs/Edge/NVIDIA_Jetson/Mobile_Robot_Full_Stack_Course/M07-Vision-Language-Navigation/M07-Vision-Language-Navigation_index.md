---
title: 'M7 Vision-Language Navigation: From LightNav to a Jetson Demo'
description: 'Mobile robot full-stack course: M7 Vision-Language Navigation: From LightNav to a Jetson Demo'
keywords:
  - reComputer
  - Jetson
  - Robotics
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_vision_language_navigation_overview
last_update:
  date: 12/10/2026
  author: Youjiang
createdAt: '2026-12-11'
url: https://wiki.seeedstudio.com/jetson_mobile_robot_vision_language_navigation_overview/
updatedAt: '2026-12-15'
---

> Experiment code and configurations: [GitHub repository](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# M7 Vision-Language Navigation: From LightNav to a Jetson Demo

> Locate the refrigerator in the room and stop beside it.

Learn how language and camera observations become a local path, then run a real LightNav-0 GPU model with a DM-H65 chassis in MuJoCo on AGX Orin. Follow one task from VLN concepts to algorithm interpretation and a running web demo.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/assets/demo.gif" alt="LightNav refrigerator navigation demo" /></div>

*The chassis observes the room, follows predicted paths, and approaches the refrigerator.*

## Chapters

| Chapter | Main question | Deliverable |
| --- | --- | --- |
| [7.1 Introduction to Vision-Language Navigation](/jetson_mobile_robot_vln_fundamentals) | How do language, observations, actions, and feedback form a navigation task? | Instruction analysis and evaluation criteria |
| [7.2 Understanding LightNav-0](/jetson_mobile_robot_semantic_grounding_learned_vln) | How do SlowFast, APOS/OPOS, and RVQ produce ten waypoints? | An explanation of one prediction |
| [7.3 Running the LightNav Navigation Demo on Jetson](/jetson_mobile_robot_navigation_prediction_closed_loop_control) | How do you start services, open the page, and run an instruction? | A recorded demo session |

Start with concepts, continue with the algorithm, then run the prepared demo. ROS 2, SLAM, and Nav2 are not installation prerequisites for this MuJoCo exercise. The three chapters, lab guide, advanced reading, and code entry are available in English and Chinese. Historical records retain their original language.

## Code and Practice

- **Code:** Begin at [code/README.md](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/code/README.md) for the package layout, fixed versions, checks, and preparation tools.
- **Prepared device:** Follow [7.3](/jetson_mobile_robot_navigation_prediction_closed_loop_control) and [Lab Guide, Route A](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md#route-a-use-an-already-deployed-device), checking current status before reusing services.
- **New device:** Follow [Route B](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md#route-b-prepare-a-new-device) to prepare pinned source, two environments, the model, scene, and external CAD bundle.
- **Your own chassis:** Use the [custom-chassis materials](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/code/examples/custom-chassis/README.md) to inspect components and build an independent preview before backend adaptation.
- **Without hardware:** Watch the demo and analyze [archived real records](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/code/evidence/README.md).
- **More algorithm detail:** Consult [Advanced Reading](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/ADVANCED_READING.md).

## Progress and Experimental Results

**Course materials:** English and Chinese chapters, supporting practice guides, code, and a running-demo recording are organized here.

**Verified implementation:** Existing evidence shows real LightNav GPU inference and continuous chassis motion in simulation. The demo uses simplified differential-drive kinematics, geometric lookahead tracking, and fast collision checks. It records original model paths, limited local repairs, and actual trajectories separately. Physical tire/caster dynamics and braking calibration are outside this demo.

**Refrigerator case:** The supplied video is labeled 3× speed and shows 17 predictions, approach to the appliance, and model STOP. It is a custom task without registered independent success scoring. The video ending is therefore an observation of behavior, not a measured success rate.

**Archived sample:** The earlier doorframe record has five predictions and ends in unsafe-path rejection, with strict success false. It is distinct from both the refrigerator video and a separate eight-prediction refrigerator failure run.

**External materials:** Weights, ARM wheels, and the instructor CAD bundle must be acquired separately. The CAD bundle has no public download URL, so new-device reproduction depends on instructor access. See the [Lab Guide](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md) and [checksums](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/SHA256SUMS.txt).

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
