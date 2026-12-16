---
description: Use Google Antigravity and the Google DeepMind Robotics plugin to control SO-101 with an AI Agent, combining natural-language conversation, automatic calibration, and autonomous grasping.
title: Control SO-101 with Google Antigravity and DeepMind
slug: /so_arm101_google_deepmind_plugin_control
image: https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp
keywords:
  - Seeed SO-101
  - LeRobot SO-101
  - SO-101
  - Google Antigravity
  - Google DeepMind
  - DeepMind Robotics
  - AI Agent
  - automatic calibration
  - natural language control
  - autonomous grasping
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

# Control SO-ARM with DeepMind

<div align="center">
  <img
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp"
    width={800}
    height={600}
    style={{height: 'auto'}}
    alt="SO-101 robotic arm kit"
  />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/SO-101-Assembled-Kit-Pro-p-6691.html" target="_blank" rel="noopener noreferrer">
    <span>Get the SO-101 Kit</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

Connect **SO-101** to **Google Antigravity** and install the **Google DeepMind Robotics plugin** to describe robotic arm tasks to an **AI Agent** through natural-language conversation. The agent guides you through environment checks, automatic calibration, and autonomous grasping. With Gemini 4 Hydrogen controlling SO-101, the entire workflow from initial setup to completing a pick-and-place task takes just 20 minutes without any data collection, far less time than previous development workflows.

[Read the Google Developers Blog post on Gemini 4 Hydrogen for robotics](https://developers.googleblog.com/gemini-hydrogen-for-robotics/)

This tutorial starts with making the arm wave, then uses picking up a banana from the table as an example of turning conversational instructions into physical actions with SO-101.

## Video Demo

<div style={{width: '100%', maxWidth: '800px', aspectRatio: '16 / 9', margin: '0 auto'}}>
  <iframe
    src="https://www.youtube.com/embed/2J5zoJ_ghfk?autoplay=0"
    title="SO-101 with Google Antigravity and DeepMind AI Agent Video Demo"
    width="100%"
    height="100%"
    style={{border: 0, display: 'block'}}
    loading="lazy"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    referrerPolicy="strict-origin-when-cross-origin"
    allowFullScreen
  />
</div>

[Watch on YouTube](https://youtu.be/2J5zoJ_ghfk)

## 1. Download Google Antigravity

Download and install Google Antigravity for your operating system from the [Google Antigravity download page](https://antigravity.google/download#antigravity-2). Use it as your workspace for talking to the AI Agent and setting up SO-101.

## 2. Install the DeepMind Robotics Plugin

In Google Antigravity, open the plugins page, search for **Robotics**, and install the plugin to give the AI Agent the robotics tools needed to configure and control SO-101.

![Install the DeepMind Robotics plugin in Google Antigravity for SO-101](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/DeepMInd/1.webp)

## 3. Select a Model for the AI Agent

Select Gemini 4 Hydrogen or a later model. New users can try Gemini 4 Hydrogen with the provided trial quota.

![Select the AI Agent model in Google Antigravity](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/DeepMInd/2.webp)

## 4. Control SO-101 Through Natural-Language Conversation

Before you begin, check that LeRobot is installed in your SO-101 environment and can read the arm's calibration files.

Once everything is ready, enter the following prompt in Google Antigravity to have the AI Agent make SO-101 wave:

```text
Connect to my SO-101 robotic arm and make it wave.
```

## 5. Set Up Automatic Calibration and Grasping with the AI Agent

Tell the AI Agent which object you want SO-101 to grasp, which plugin repository to use, and how you have prepared the calibration markers. The example below uses a banana. You can also request automatic calibration first, then configure autonomous grasping through a follow-up conversation.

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
I want to use the Google DeepMind Robotics plugin in Google Antigravity so that an AI Agent can control my SO-101 and pick up a banana from the table. The plugin repository is https://github.com/google-deepmind/robotics-antigravity-plugin.git. I have already attached red triangular markers to the arm to help with calibration. Please guide me through environment checks, automatic calibration, and autonomous grasping.
```

</div>

### Attach Calibration Markers to SO-101

Attach the red triangular calibration markers as shown below:

![Red triangular marker placement for automatic calibration of SO-101](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/DeepMInd/3.webp)

### Set Up the Overhead and Wrist Cameras

- One overhead RGB camera.
- One wrist-mounted RGB camera.

## 6. Complete Automatic Calibration and Start Autonomous Grasping

Clear the table before starting automatic calibration. Wait for the AI Agent to finish calibrating SO-101, then position the target objects and placement props. Continue the natural-language conversation by telling the agent what to pick up and where to place it, then proceed with the autonomous grasping task.

## References

- [Google DeepMind Robotics Plugin Repository](https://github.com/google-deepmind/robotics-antigravity-plugin)
- [SO-101 Bring-up Guide](https://github.com/google-deepmind/robotics-antigravity-plugin/blob/main/plugins/robotics/skills/so101-bringup/SKILL.md)
