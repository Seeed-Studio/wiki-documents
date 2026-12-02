---
description: Use the Google DeepMind Robotics plugin in Antigravity to control SO-ARM101 with natural language, calibrate the arm, and perform pick-and-place tasks.
title: SO-ARM101 with Google DeepMind Plugin Control
slug: /so_arm101_google_deepmind_plugin_control
image: https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp
keywords:
  - SO-ARM101
  - Google DeepMind
  - Antigravity
  - Robotics
  - LeRobot
sku: 114993666,114993667
last_update:
  date: 12/02/2026
  author: ZhuYuan
translation:
  skip: [zh-CN]
createdAt: '2026-12-02'
updatedAt: '2026-12-02'
url: https://wiki.seeedstudio.com/so_arm101_google_deepmind_plugin_control/
---

import '/src/css/rebot-wiki-style.css';

# SO-ARM101 with Google DeepMind Plugin Control

<div align="center">
  <img
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp"
    width={800}
    height={600}
    style={{height: 'auto'}}
    alt="SO-ARM100 and SO-ARM101 robotic arm kits"
  />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/SO-101-Assembled-Kit-Pro-p-6691.html" target="_blank" rel="noopener noreferrer">
    <span>Get the SO-ARM101 Kit</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

This guide explains how to install the Google DeepMind Robotics plugin in Antigravity and use natural-language prompts to control an SO-ARM101 robotic arm, calibrate it, and perform pick-and-place tasks.

## 1. Download Antigravity

Download and install Antigravity for your operating system from the [Antigravity download page](https://antigravity.google/download#antigravity-2).

## 2. Install the Robotics Plugin

Open the plugins page, search for **Robotics**, and install the plugin.

![Install the Robotics plugin in Antigravity](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/DeepMInd/1.webp)

## 3. Select a Model

Select Gemini 4 Hydrogen or a later model. New users can try Gemini 4 Hydrogen with the provided trial quota.

![Select a model in Antigravity](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/DeepMInd/2.webp)

## 4. Try Controlling the Arm

Before you begin, check that LeRobot is installed in your SO-ARM101 environment and can read the arm's calibration files.

Once everything is ready, enter the following prompt in Antigravity to try controlling the arm:

```text
Bring up my SO-101 arm and make it wave.
```

## 5. Set Up a Grasping Task

Use the following prompt to have the AI guide you through calibration and grasping. You can also request calibration and grasping separately, one step at a time:

<style>{`
  .deepmind-prompt pre,
  .deepmind-prompt pre code {
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }

  .deepmind-prompt pre code {
    display: block;
    float: none;
  }
`}</style>

<div className="deepmind-prompt">

```text
I want to use the Google DeepMind Robotics plugin to control my SO-ARM101 and pick up a banana from the table. The plugin repository is https://github.com/google-deepmind/robotics-antigravity-plugin.git. I have already attached red triangular markers to the arm to help with calibration. Please guide me through the next steps.
```

</div>

### Red Triangular Marker Placement

Attach the red triangular calibration markers as shown below:

![Red triangular calibration marker placement on SO-ARM101](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/DeepMInd/3.webp)

### Camera Setup

- One overhead RGB camera.
- One wrist-mounted RGB camera.

## 6. Complete Calibration and Start Grasping

Clear the table before calibration. Wait for the AI to finish calibrating the arm automatically, then place the objects to be picked up and the placement targets in their intended positions to perform the grasping task.

## References

- [Google DeepMind Robotics Plugin Repository](https://github.com/google-deepmind/robotics-antigravity-plugin)
- [SO-101 Bring-up Guide](https://github.com/google-deepmind/robotics-antigravity-plugin/blob/main/plugins/robotics/skills/so101-bringup/SKILL.md)
