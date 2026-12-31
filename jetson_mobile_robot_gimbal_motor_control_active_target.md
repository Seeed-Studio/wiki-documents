# 8.1 Gimbal Motor Control and Active Target Tracking

URL: https://wiki.seeedstudio.com/jetson_mobile_robot_gimbal_motor_control_active_target/

> Experiment code and configurations: [GitHub repository](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

[English](/jetson_mobile_robot_gimbal_motor_control_active_target/)

In mobile robots, cameras are usually used for environment perception, object detection, and autonomous navigation. A fixed camera, however, can only observe the environment in one particular direction. Once the target leaves the camera's field of view, the robot may lose the ability to perceive it.

 ![A dual-axis motorized gimbal carrying a camera](https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/01-gimbal-hardware.png)

By adding a motorized gimbal, a robot can actively adjust the camera's viewing direction based on what it perceives, and thereby track a target in real time. Combining visual perception with motion control this way is one of the central applications of active vision.

## Learning Objectives and Prerequisites

- Explain the difference between passive and active vision, and the role of the gimbal in each.
- Describe the pan and tilt axes of a dual-axis gimbal, and explain why position feedback matters.
- Express the tracking error using the offset between the detection-box center and the image center.
- Explain what P, I, and D each contribute, and why starting with P alone is reasonable.
- Describe how the deadband, filtering, system latency, and speed limits affect tracking behavior.

This chapter covers concepts and control principles before the lab, and does not require the mapping and navigation content of M6. The lab runs terminal commands and Python programs on a Jetson, so basic Linux command-line experience is expected.

## 8.1.1 From Passive to Active Vision

**Passive vision** means the robot acquires environmental information through a fixed camera. **Active vision** allows the robot to adjust the position, pose, or viewing direction of the camera based on perception results, so that it obtains more useful information.

 ![Field of view in passive and active vision](https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/02-passive-vs-active.png)

The difference is not merely whether the camera can turn. In passive vision the field of view is a fixed cone, and a target outside that cone is simply not observed. Active vision makes that cone movable, which adds a controllable degree of freedom to the system: where to look.

## 8.1.2 Structure and Working Principle of a Gimbal

A gimbal is a mechanical actuator that adjusts the spatial pose of a device. It is widely used in robots, drones, security cameras, and photographic equipment. Mobile robots typically use a **pan-tilt gimbal**, which controls the horizontal and vertical viewing directions of the camera through two independent rotation axes.

 ![Mechanical structure of a dual-axis gimbal](https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/03-dual-axis-gimbal.png)

- Pan / Yaw: horizontal rotation
- Tilt / Pitch: vertical rotation
- Camera: visual sensor
- Motor: drive actuator
- Encoder: position feedback

Use bus servos with position feedback to build the dual-axis gimbal, which keeps hardware control simple. The gimbal needs to know where it is currently pointing before it can take the next step from that angle. Without position feedback, the controller can only estimate the angle by timing, and the accumulated error shows up directly as a pointing offset.

## 8.1.3 Target Localization in Image Coordinates

Use OpenCV or an object-detection model to obtain the target's bounding box, then compute the center of the target.

 ![Detection boxes and confidence scores](https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/04-yolo-detection.png)

*Image source: [YOLO live demo](https://labs.itsyall.com/demos/yolo).*

Given a detection box (x 1, y 1, x 2, y 2) (x_1,y_1,x_2,y_2) (x 1, y 1, x 2, y 2), the target center is:

 u = x 1 + x 2 2, v = y 1 + y 2 2. u=\frac{x_1+x_2}{2},\quad v=\frac{y_1+y_2}{2}. u = 2 x 1 + x 2, v = 2 y 1 + y 2.

With the image center at (c x, c y) (c_x,c_y) (c x, c y), the tracking error is:

 e x = u − c x, e y = v − c y. e_x=u-c_x,\quad e_y=v-c_y. e x = u − c x, e y = v − c y. ![Offset between the image center and the target center](https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/05-tracking-error.png)

Computing the offset between the target center and the image center tells the gimbal which way to turn and how far. The basic goal of active target tracking is to keep adjusting the gimbal pose until that offset approaches zero.

**Think about it:** What does the sign of the error tell you? If e x > 0 e_x>0 e x > 0, on which side of the image center is the target, and which way should the pan axis turn?

## 8.1.4 PID-Based Active Target Tracking

In practice the target keeps moving, so the gimbal cannot adjust once and stop. It must repeatedly acquire an image, compute the error, and update its motion. This process forms a typical **closed-loop control system**.

 ![PID-based active tracking loop](https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/06-pid-loop.png)

### PID Control Basics

PID (Proportional-Integral-Derivative) is a classic feedback control algorithm built from three terms: proportional, integral, and derivative. Its basic form is:

 U (t) = K p e (t) ⏟ Proportional + K i ∫ 0 t e (τ) d τ ⏟ Integral + K d d e (t) d t ⏟ Derivative. U(t)=\underbrace{K_p e(t)}_{\text{Proportional}}+\underbrace{K_i\int_0^t e(\tau)\,\mathrm{d}\tau}_{\text{Integral}}+\underbrace{K_d\frac{\mathrm{d}e(t)}{\mathrm{d}t}}_{\text{Derivative}}. U (t) = Proportional K p e (t) + Integral K i ∫ 0 t e (τ) d τ + Derivative K d d t d e (t).

In a gimbal tracking system, the yaw axis and the pitch axis can each have an independent controller. The three terms can be understood as follows:

| Term | Role | Intuition |
| --- | --- | --- |
| P: proportional | Produce a control output from the current error | The farther off the target, the faster the turn |
| I: integral | Accumulate past error to remove steady-state offset | If it stays off target, keep correcting |
| D: derivative | Adjust the output according to how the error is changing | Slow down as the target is approached |

 ![System response under different damping](https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/07-pid-response.png)

*Image source: [PID Controller Explained](https://electrical-world.com/posts/pid-controller-explained-loop-tunning-and-formulas).*

If the proportional gain is too small, the gimbal responds slowly to target motion. If it is too large, visual processing latency and motor latency can cause overshoot or sustained oscillation. Reasonable control parameters let the gimbal acquire the target quickly while keeping motion stable and smooth.

For a simple tracking task, start with P control and introduce I and D gradually as the observed behavior requires. A full PID controller is not necessary from the beginning.

## 8.1.5 Engineering Issues in Active Vision

In theory, continuously computing the visual error and driving the motor is enough to track a target. Real robot applications must also handle detection noise, system latency, motor limits, and target loss.

1. **Deadband**

  Detection results come from an estimation model, so they carry a certain amount of error. Even when the target is stationary, the center of the detection box may keep shifting. If the gimbal reacts to every pixel of change, it will jitter continuously in small increments.

  A tolerance range around the image center, the deadband, solves this. When the error falls below the threshold, the gimbal stops adjusting, which removes unnecessary motor motion.
2. **Filtering the detection result**

  To reduce the effect of detection noise on motor control, smooth the target center with a low-pass filter. A simple choice is an exponential moving average:

   e ^ t = α e t + (1 − α) e ^ t − 1. \hat e_t=\alpha e_t+(1-\alpha)\hat e_{t-1}. e ^ t = α e t + (1 − α) e ^ t − 1.

  Here α \alpha α is the filter coefficient, greater than 0 and no greater than 1.

   ![Visual error before and after filtering](https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/08-filter-compare.png)

  Filtering improves smoothness, but stronger filtering also adds latency. The response speed and stability must be balanced.
3. **System latency and control frequency**

  The response speed of an active vision system depends not only on the motor but also on image capture, AI inference, data transfer, and command dispatch. When visual processing is slow, the target position reaching the controller may already be outdated, and the gimbal lags behind. Typically the visual control loop and the low-level motor control loop run at different rates.

## 8.1.6 Practice: Active Target Tracking with a Dual-Axis Gimbal on Jetson

This lab takes RGB images as input, uses YOLO26 to detect a banana, and drives a dual-axis gimbal from the offset between the banana center and the image center, so that the camera actively tracks the target.

### Lab Objectives

1. Control the pan and tilt angles of the gimbal.
2. Detect a banana with YOLO26 and show the detection box and confidence in the preview.
3. Adjust the gimbal direction from the image error and observe the tracking behavior.
4. Understand how the deadband, filtering, and nonlinear proportional control affect motion smoothness.

### Equipment

- reComputer Robotics J5012
- Orbbec Gemini 335Lg USB depth camera
- WHEELTEC C06 dual-axis servo gimbal with a 12 V external power supply
- One banana as the tracking target

Note: these devices can be replaced with other models.

### Working Principle

After YOLO26 detects the banana, the target center and the image center are:

```text
target center: (u, v)
image center:  (cx, cy)
```

The horizontal and vertical image errors are:

```text
horizontal error: ex = u - cx
vertical error:   ey = v - cy
```

The program drives the pan axis from `ex` and the tilt axis from `ey`, so the banana moves toward the center of the frame.

To reduce oscillation, the reference program applies the following measures:

1. **Target position filtering**: exponential moving average on the detection center, reducing the effect of box jitter.
2. **Center deadband**: stop adjusting an axis when its error is below 30 pixels.
3. **Nonlinear proportional control**: move quickly for large errors and slow down near the target.
4. **Speed limit**: the default maximum command speed is 45°/s.
5. **Target-loss protection**: when the banana is not detected, hold the last known target position.

The default integral gain `Ki` and derivative gain `Kd` are both 0, so this is **nonlinear P control**, not a full PID controller.

### Procedure

**Step 1.** Connect the camera and the gimbal control board to the Jetson over USB, and connect the 12 V external power supply to the control board.

**Step 2.** Briefly press the **User** button on the control board to switch to serial control mode.

Confirm the device nodes:

```bash
ls /dev/video*
ls /dev/ttyACM* /dev/ttyUSB* 2>/dev/null
```

 ![Confirming video and serial device nodes](https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/09-device-nodes.png)

> Follow the gimbal manual of the camera you actually use to complete this configuration.

**Step 3.** Move the gimbal to its initial position.

Enter the lab directory and set pan to 40° and tilt to 120°:

```bash
cd ~/active-gimbal-lab
python3 gimbal_move.py 40 120
```

**Step 4.** Test banana detection.

Run this on the graphical desktop or in a terminal that supports X11 forwarding:

```bash
python3 active_gimbal_tracking.py --confidence 0.25
```

Put the banana into the camera view. On a successful detection the frame shows a bounding box, and the program stays in preview mode without controlling the gimbal. Press `q` or `Esc` to exit.

 ![Banana detection in preview mode](https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/10-preview-detection.png)

**Step 5.** Start active tracking.

Run this in a terminal on the Jetson:

```bash
python3 active_gimbal_tracking.py \
  --actuate \
  --port /dev/ttyACM0 \
  --confidence 0.25
```

Move the banana slowly and observe whether the gimbal keeps it near the center of the frame. Press `q`, `Esc`, or `Ctrl+C` in the terminal to stop the program.

 ![Active tracking in operation](https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/11-tracking-run.gif)

**Step 6.** Adjust the parameters.

If the gimbal oscillates, lower the gain and the maximum speed:

```bash
python3 active_gimbal_tracking.py \
  --actuate \
  --port /dev/ttyACM0 \
  --confidence 0.25 \
  --kp 0.18 \
  --max-speed 25
```

## 8.1.7 Summary

This chapter introduced the basic concepts of active vision, the mechanical structure of a dual-axis gimbal, the motor control method, and visual-feedback-based target tracking. With this loop closed, the robot no longer only receives visual information passively; it can actively redirect its own viewing direction based on what it perceives.

Tracking a target with a gimbal alone still has limits. When the target keeps moving, the gimbal may reach its mechanical rotation limit; when the target's distance changes, the gimbal cannot adjust the distance between the robot and the target.

The next chapter, 8.2 Gimbal-Chassis Coordination and Visual Servoing, therefore introduces a mobile chassis, so that the robot can not only look at the target but also move toward it. That upgrades the capability from target tracking to target following.

---

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
