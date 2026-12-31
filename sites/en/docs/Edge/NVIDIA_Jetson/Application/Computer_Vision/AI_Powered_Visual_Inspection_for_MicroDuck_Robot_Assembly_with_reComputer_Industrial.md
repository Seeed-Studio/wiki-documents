---
title: Microduck Robot Assembly Visual Inspection on Jetson
sidebar_label: Visual Inspection for Microduck on Jetson
description: See how a reComputer Industrial J4012 with NVIDIA Jetson Orin NX uses two cameras and TensorRT to check a Microduck robot’s light, beak and posture.
keywords:
  - industrial visual inspection
  - robot assembly inspection
  - automated functional testing
  - Microduck robot
  - reComputer Industrial J4012
  - NVIDIA Jetson Orin NX
  - TensorRT pose estimation
  - YOLOv8n-pose
  - dual-camera inspection
tags:
  - Computer Vision
  - Industrial
  - Robotics
  - TensorRT
  - Jetson
  - reComputer
slug: /jetson/microduck-visual-inspection
draft: true
image: https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/MicroDuck-Check-7.5s.gif
last_update:
  date: 12/31/2026
  author: zibo
createdAt: '2026-12-30'
updatedAt: '2026-12-31'
url: https://wiki.seeedstudio.com/jetson/microduck-visual-inspection/
---

# Microduck Robot Assembly Visual Inspection on Jetson

<img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/MicroDuck-Check-7.5s.gif" alt="Microduck goes through the light, beak and posture checks on the inspection dashboard." width={960} height={540} style={{display: 'block', maxWidth: '100%', height: 'auto'}} />

## Introduction

After a Microduck robot is assembled on our factory line, someone has to check that it actually works before it moves on: the front white lamp switches off, on and off again; the beak opens and returns to rest; and the legs stand up and sit back down. Doing that by eye creates familiar problems on a production bench. After dozens of units, subtle issues—a lamp that stays on, a beak that does not fully return, or a half-completed stand—are easy to miss. Different operators also judge “open enough” or “standing steady” differently, and watching every cycle while checking software logs slows down the station and leaves no photos or video behind if a unit is questioned later.

To address that, we added a compact, **AI-assisted visual inspection** setup to the bench using a [reComputer Industrial J4012](https://www.seeedstudio.com/reComputer-Industrial-J4012-p-5684.html) (NVIDIA Jetson Orin NX 16 GB) paired with two cameras. The fanless computer runs everything locally: it powers the side-view PoE camera over LAN1, reads the close-up USB camera, sends each action command to the robot, checks the actual movement with vision and a TensorRT pose model, and saves the snapshots, video and measurements for review.

This wiki shows how we built the station—from the operator flow, why we chose the J4012 and how the cameras are wired, to how each check is measured in [How the Three Checks Work](#how-the-three-checks-work).

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/station.webp">
    <img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/station.webp" alt="Microduck beside the fanless reComputer Industrial J4012, a USB webcam and a PoE camera at the assembly bench." loading="lazy" width={1000} height={563} style={{display: 'block', width: '100%', height: 'auto'}} />
  </a>
</figure>

<div className="get_one_now_container" style={{textAlign: 'center'}}>
  <a className="get_one_now_item" aria-label="Get reComputer Industrial J4012" href="https://www.seeedstudio.com/reComputer-Industrial-J4012-p-5684.html" target="_blank" rel="noopener noreferrer">
    <strong>Get One Now 🖱️</strong>
  </a>
</div>

## What the Operator Does

1. **Head check:** Place Microduck in front of the close-up camera and start the run in a browser. The station automatically cycles the lamp (off → on → off) and beak (closed → open → closed).
2. **Posture check:** When prompted, move the robot behind the divider so its head and feet fit in the side camera, step back, and start the sit → stand → sit check.

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/passed.webp">
    <picture>
      <source media="(max-width: 600px)" srcSet="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/passed-mobile.webp" />
      <img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/passed.webp" alt="The dashboard shows Visual Check Passed, four head snapshots, the side-view recording and three green checks." loading="lazy" width={1000} height={569} style={{display: 'block', width: '100%', height: 'auto'}} />
    </picture>
  </a>
  <figcaption>A passing run with all three checks verified and saved locally.</figcaption>
</figure>

Each run saves the head snapshots, posture video, measurements and command timestamps to a folder on the J4012 for later review. If the camera cannot confirm an action, the station stops instead of guessing—for example, marking **Beak** as **Inconclusive** even after the robot accepts the open command:

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/inconclusive.webp">
    <picture>
      <source media="(max-width: 600px)" srcSet="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/inconclusive-mobile.webp" />
      <img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/inconclusive.webp" alt="The dashboard shows Beak Check Inconclusive and Open command accepted. The operator is asked to keep both edges visible in Cam 1." loading="lazy" width={1000} height={143} style={{display: 'block', width: '100%', height: 'auto'}} />
    </picture>
  </a>
</figure>

A passing result covers these three checks on that run; final shipping decisions remain with the production team.

## Why We Used the reComputer Industrial J4012

One camera could not do both jobs. Close enough to measure the beak, it lost the feet when the robot stood up. Far enough back for the whole body, it saw the lamp as a few pixels.

So we needed two cameras, and the second one sits on the far side of the divider. **LAN1 on the J4012 powers that camera and carries its video over one Ethernet cable**, which saved us a power adapter in the inspection area. The close-up camera plugs into USB, and so does the small XIAO board that provides the Wi-Fi link to the robot.

The computer itself sits at the edge of the bench. It has no fan, and it handles video decoding, the pose model, the dashboard and the saved records without sending images to another machine.

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/bench.webp">
    <picture>
      <source media="(max-width: 600px)" srcSet="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/bench-mobile.webp" />
      <img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/bench.webp" alt="The J4012 and USB-connected XIAO sit above the bench. A divider separates the close-up USB camera from the side-view PoE camera." loading="lazy" width={1000} height={432} style={{display: 'block', width: '100%', height: 'auto'}} />
    </picture>
  </a>
</figure>

## How the Station Is Connected

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/connections.svg">
    <picture>
      <source media="(max-width: 600px)" srcSet="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/connections-mobile.svg" />
      <img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/connections.svg" alt="The USB and PoE cameras feed the J4012. A USB-connected XIAO ESP32-C5 provides the Wi-Fi link for WebRTC commands and replies." loading="lazy" width={1000} height={349} style={{display: 'block', width: '100%', height: 'auto'}} />
    </picture>
  </a>
</figure>

| Component | Connection | What to check during setup |
| --- | --- | --- |
| reComputer Industrial J4012 | DC power, LAN2 for the plant network if needed | Keep the cooling fins clear. |
| Cam 1, USB camera | USB, 1920 × 1080 | Keep the yellow eye ring, the lamp and both orange beak edges in view. |
| Cam 2, PoE camera | LAN1, RTSP video | Fit the feet and the head at full standing height, with some room below the toes. |
| [XIAO ESP32-C5](https://wiki.seeedstudio.com/xiao_esp32c5_getting_started/) | USB | It runs our own Wi-Fi bridge firmware. |
| Microduck | Wi-Fi to the XIAO | Confirm that the robot on the bench is the one shown on the dashboard. |

:::note Camera power
LAN1 supplies 802.3af PoE, up to 15 W. Check your camera's power requirement against the [J40 and J30 hardware guide](https://wiki.seeedstudio.com/reComputer_Industrial_J40_J30_Hardware_Interfaces_Usage/) before wiring it.
:::

## How the Three Checks Work

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/architecture.svg">
    <picture>
      <source media="(max-width: 600px)" srcSet="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/architecture-mobile.svg" />
      <img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/architecture.svg" alt="The controller records replies. Cam 1 uses pixel measurements for the lamp and beak. Cam 2 runs a TensorRT pose model. The dashboard brings the evidence together for each run." loading="lazy" width={1000} height={431} style={{display: 'block', width: '100%', height: 'auto'}} />
    </picture>
  </a>
</figure>

The station splits the workload between two lightweight paths on the J4012: **Cam 1** uses direct pixel measurements with **Pillow** and **NumPy** (no neural network needed for high-contrast head features), while **Cam 2** uses **GStreamer** hardware decoding and a **TensorRT YOLOv8n-pose** model to track the full body in motion.

### Lamp: Off → On → Off

The software locates the yellow eye ring as a local reference, uses the head orientation to isolate the white lamp window, and measures the white spot inside that window against the surrounding shell. Targeting only that window ignores the small orange-red light beside the lamp and confirms a full **off → on → off** cycle.

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/lamp-sequence.webp">
    <picture>
      <source media="(max-width: 600px)" srcSet="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/lamp-sequence-mobile.webp" />
      <img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/lamp-sequence.webp" alt="Three close-ups show the white lamp off, on and off again. The small orange-red light beside it stays lit in all three." loading="lazy" width={1000} height={263} style={{display: 'block', width: '100%', height: 'auto'}} />
    </picture>
  </a>
</figure>

### Beak: Closed → Open → Closed

Because the head tilts as the jaw moves, the software samples vertical columns across the beak to find both orange edges and the yellow inner lining. Fitting a line along the upper rim compensates for head tilt, so the check measures true **closed → open → closed** travel normalized to the eye-ring size.

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/beak-sequence.webp">
    <picture>
      <source media="(max-width: 600px)" srcSet="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/beak-sequence-mobile.webp" />
      <img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/beak-sequence.webp" alt="The upper edge changes angle as the beak opens. The yellow lining shows clearly when it is open and is mostly hidden once the beak is back at rest." loading="lazy" width={1000} height={292} style={{display: 'block', width: '100%', height: 'auto'}} />
    </picture>
  </a>
</figure>

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/head-geometry.webp">
    <picture>
      <source media="(max-width: 600px)" srcSet="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/head-geometry-mobile.webp" />
      <img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/head-geometry.webp" alt="Illustrative sampling columns on a real frame show the eye-ring scale, the lamp window, the sloping upper rim and the full beak span." loading="lazy" width={1000} height={466} style={{display: 'block', width: '100%', height: 'auto'}} />
    </picture>
  </a>
</figure>

### Posture: Sit → Stand → Sit

Cam 2 decodes the PoE stream on the Jetson and runs a fine-tuned **YOLOv8n-pose** model in **TensorRT** to detect 17 body landmarks. Using leg extension, knee angle and torso lean, the posture classifier tracks each transition and confirms a steady **sit → stand → sit** sequence before saving the video and landmarks.

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/posture-sequence.webp">
    <picture>
      <source media="(max-width: 600px)" srcSet="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/posture-sequence-mobile.webp" />
      <img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/posture-sequence.webp" alt="Three side views from one passing run show Microduck seated, standing and seated again, each with the full estimated skeleton drawn on top." loading="lazy" width={1000} height={492} style={{display: 'block', width: '100%', height: 'auto'}} />
    </picture>
  </a>
</figure>

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/pose-geometry.webp">
    <picture>
      <source media="(max-width: 600px)" srcSet="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/pose-geometry-mobile.webp" />
      <img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/pose-geometry.webp" alt="A standing Microduck with labels at the neck, hips, knee and feet. The software uses body proportions and knee angles to distinguish sitting from standing." loading="lazy" width={1000} height={542} style={{display: 'block', width: '100%', height: 'auto'}} />
    </picture>
  </a>
</figure>

## From Camera Frames to a Result

A camera can still be holding a picture of a closed beak when the robot replies that it has accepted the open command. After each reply in the head check, the station waits 320 ms, notes the current frame number and uses only newer frames.

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/frame-timing.svg">
    <picture>
      <source media="(max-width: 600px)" srcSet="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/frame-timing-mobile.svg" />
      <img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/microduck-visual-inspection-20261231/frame-timing.svg" alt="After a reply, the station waits 320 milliseconds, takes a frame-number cutoff and checks three distinct newer observations. An unreadable image breaks the sequence." loading="lazy" width={1000} height={309} style={{display: 'block', width: '100%', height: 'auto'}} />
    </picture>
  </a>
</figure>

Three different frames in a row must agree. Losing sight of the lamp or a beak edge clears the count. If the robot is clearly in the opposite state, such as a beak that stays shut after an open command, the station keeps watching for several more frames before it reports a failure.

| Dashboard result | What it means | What to do |
| --- | --- | --- |
| **Visual Check Passed** | All three actions were seen and the evidence was saved. | Follow your release procedure. |
| **Check Failed** | The robot was clearly seen in the wrong state. | Review the pictures and inspect the mechanism. |
| **Inconclusive** | The view was poor, or the movement fell between the limits. | Check the light and framing, then repeat. |
| **Error** | A camera, the control link or storage had a problem. | Fix the connection before retrying. |

:::note A half-open beak is Inconclusive
A beak that opens only part of the way is reported as Inconclusive, not Check Failed. If the pictures are clear and the result comes back again, inspect the mechanism.
:::

## Summary

The **reComputer Industrial J4012** (NVIDIA Jetson Orin NX 16 GB) combines fanless cooling, single-cable PoE (`LAN1`), and local AI compute in one compact box—enough to drive dual cameras, TensorRT inference, the dashboard and local logs right beside the line. Separate `LAN2`, industrial I/O (`DI/DO`, `RS-232/422/485`, `CAN`) and flexible mounting make it easy to expand as your station grows.

## Resources

- [reComputer Industrial J40 and J30 hardware interfaces](https://wiki.seeedstudio.com/reComputer_Industrial_J40_J30_Hardware_Interfaces_Usage/)
- [Missing screw detection for robotic arm assembly](https://wiki.seeedstudio.com/jetson/industrial-screw-inspection/)
- [Microduck robot learning on Jetson](https://wiki.seeedstudio.com/ai_robotics_microduck_rl_on_jetson/)
- [Microduck repository by Pollen Robotics](https://github.com/pollen-robotics/microduck)

## Tech Support & Product Discussion

If you are planning a similar station, tell us what has to move, how small the smallest feature is and how many cameras you expect to need. For questions about this page, use the forum or Discord.

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum" aria-label="Seeed Studio Forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email" aria-label="Contact Seeed Studio"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord" aria-label="Seeed Studio Discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion" aria-label="Wiki discussion on GitHub"></a>
</div>
