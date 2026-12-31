# 10.2 Vision-Guided Reverse Parking

URL: https://wiki.seeedstudio.com/jetson_mobile_robot_vision_guided_reverse_parking/

> Experiment code and configurations: [GitHub repository](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

[M10 Capstone Projects](/jetson_mobile_robot_m_integrated_projects_overview/) · [Source code](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main/projects/visual_parking)

In [Lesson 2.4](/jetson_mobile_robot_multi_camera_bev_stitching/) we stitched four fisheye images into a bird's-eye view (BEV). Mark a bay on the floor with tape. How can the robot find the entrance, straighten up and reverse into it?

 ![A supervised reversing maneuver beside the BEV display from another run](https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M10-Integrated-Projects/08-visual-parking.gif)

*Figure 10.2-1. Watch the wheels and tape at left, then the bay outline and path at right. These are separate supervised runs. The BEV recording is sped up.*

## Learning Objectives and Prerequisites

- Distinguish the visible tape segments from the estimated outline.
- Explain how selecting the entry edge determines the final heading and path.
- Tell a temporary pause from a resumed maneuver or a stopped run in the event log.

Start here if you have completed the M2 surround-view exercise. See the [differential drive SDK](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/README_EN.md) for wheel control. Section 3 runs on a computer without a robot.

## 1. Find the Entrance

 ![The bay outline and the current heading in the parking display](https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M10-Integrated-Projects/10.2_Vision_Based_Parking/align.jpg)

*Figure 10.2-2. The robot is in the center. The bay is diagonally behind it and the rear of the robot is still pointing away from the entrance.*

Look at the pieces of tape that are actually visible. The chassis and stitching seams can split one long edge into several short segments. The [bay observation code](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/visual_parking/tools/bay_observation.py) projects these segments onto the ground, groups them by bay and estimates the inside width and depth.

The outline of a nearly square bay gives little indication of the intended entrance. Once you choose an entry edge, the other three become the left, right and rear boundaries. Before starting, the controller checks where those boundaries were measured. A complete rectangle on the screen can still include an edge that needs another observation.

## 2. Why Stop While Reversing?

 ![The robot aligning and reversing along the remaining route](https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M10-Integrated-Projects/10.2_Vision_Based_Parking/reverse.jpg)

*Figure 10.2-3. As the rear of the robot approaches the opening, the body hides more of the markings.*

The recorded run has four segments. The robot turns, backs toward the opening, straightens and reverses along the bay. The relative positions of the robot and bay determine the length of each segment.

Wheel feedback tells us how far the base has traveled. The camera shows the gap between the body and the tape. These observations need a common timestamp. If we apply the latest wheel position to an older image, the robot may already have moved since that exposure. The [ground scene code](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/visual_parking/tools/ground_scene.py) aligns the observations.

## 3. Offline Exercise: Compare Two Stops

Use Python 3.10 and start at the root of the [course repository](https://github.com/Seeed-Projects/mobile-robot-full-stack-course).

```bash
cd projects/visual_parking
python3.10 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python scripts/replay.py
```

**Part A computes a preview.** Compare the [BEV frame](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/visual_parking/dashboard/replay/slot.jpg) with the [saved corners](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/visual_parking/dashboard/replay/slot.json). The planner uses a width of 0.647 m and an assumed depth of 0.78 m. The output says `ready` because it found a route. It also says `scene_clearance = unverified`. Clearance remains unknown and the exercise sends no velocity commands.

**Part B reads a different field run.** Open the [event log](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/visual_parking/examples/supervised-stop.json), find both occurrences of `paused` and compare the events immediately after them.

| Time | Action | What happened next |
| --- | --- | --- |
| 14:41:35 | Initial turn | The base positioned itself for reversing. |
| 14:41:43 | Reverse approach | The rear moved toward the opening. |
| 14:41:47 | Alignment | The base straightened. |
| 14:41:55 | First pause | Three fresh frames taken at rest confirmed the boundaries. The robot replanned and resumed reversing. |
| 14:42:18 | Second pause | A blind zone obscured the tape. The final wheel-only segment lacked field calibration, so the base stayed stopped. |
| 14:42:42 | Control released | The run ended without a verified final position. |

 ![Parking display during the final stop](https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M10-Integrated-Projects/10.2_Vision_Based_Parking/stop.jpg)

*Figure 10.2-4. The display still shows an outline even though the body now hides some of the tape.*

Fresh images resolved the first pause. At the second pause the cameras could no longer see the area in question, and wheel rotation alone could not establish the remaining distance. The log ends with `stopped` and `verified = False`. Check all four corners of the physical robot against the tape before judging the result.

## 4. Observe the Maneuver on Hardware

1. Follow the [integration guide](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/visual_parking/README.md#j501-integration) to check all four cameras, calibration, chassis ownership and feedback from both wheels. With the base stationary, compare the orientation of the BEV with the vehicle.
2. Measure the inside of the bay and the full robot footprint. Include protruding arms and brackets. The example dimensions are for the exercise.
3. Choose **视觉泊车 · 现场监护** (supervised visual parking), select the entrance and inspect the proposed route. Check the selected physical bay and the area the front of the chassis will sweep through.
4. Proceed only when the operator can stop the robot, the route is clear and all checks pass. Stop and inspect any loss of boundary evidence, wheel feedback or live video.
5. Once stationary, inspect all four corners from outside the vehicle. Save the last frame and compare the physical result with the [controller log](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/visual_parking/tools/parking_drive.py).

## 5. Troubleshooting

| Symptom | What to check |
| --- | --- |
| Tape is visible but the outline is unstable | Look for stitching seams and blind zones. Compare corner positions across consecutive frames. |
| The entry edge is selected but the run cannot start | Check missing edges, width and depth evidence, control ownership and wheel feedback. |
| A preview remains on screen after a stop | Compare the latest image and event log for a pending observation, a blind zone or a released lease. |

[Previous · 10.1 Mobile Manipulation](/jetson_mobile_robot_mobile_manipulation_so101/) · [Back to M10](/jetson_mobile_robot_m_integrated_projects_overview/)

---

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
