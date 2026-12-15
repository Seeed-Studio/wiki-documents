---
description: 将 SO-101 接入 Google Antigravity，使用 Google DeepMind Robotics 插件，通过自然语言对话让 AI Agent 引导机械臂完成自动标定与自动抓取。
title: SO-101 与 Google Antigravity：DeepMind AI Agent 自动标定与抓取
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
  - 自动标定
  - 自然语言对话
  - 自动抓取
  - LeRobot
sku: 114993666,114993667
last_update:
  date: 12/02/2026
  author: ZhuYuan
translation:
  skip: [zh-CN]
createdAt: '2026-12-02'
updatedAt: '2026-12-02'
url: https://wiki.seeedstudio.com/cn/so_arm101_google_deepmind_plugin_control/
---

import '/src/css/rebot-wiki-style.css';

# SO-101 与 Google Antigravity：DeepMind AI Agent 自动标定与抓取

<div align="center">
  <img
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp"
    width={800}
    height={600}
    style={{height: 'auto'}}
    alt="SO-101 机械臂套件"
  />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://detail.tmall.com/item.htm?id=877820346195" target="_blank" rel="noopener noreferrer">
    <span>立即购买 SO-101 套件</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

将 SO-101 连接至 Google Antigravity，并安装 Google DeepMind Robotics 插件，即可通过自然语言对话向 AI 智能体描述机械臂任务。该智能体将引导你完成环境检查、自动校准与自主抓取流程。借助 Gemini 4 Hydrogen 控制 SO-101，从零开始完成取放任务，整个工作流仅耗时 20 分钟（无需任何数据采集步骤），远快于此前的开发流程。

[阅读 Google Developers Blog：Gemini 4 Hydrogen for Robotics](https://developers.googleblog.com/gemini-hydrogen-for-robotics/)

本教程从“让机械臂挥动”开始，以“抓取桌面上的香蕉”为例，介绍如何通过对话配置 SO-101，将自然语言指令转化为机械臂的实际动作。

## 视频演示

<div style={{width: '100%', maxWidth: '800px', aspectRatio: '16 / 9', margin: '0 auto'}}>
  <iframe
    src="https://player.bilibili.com/player.html?isOutside=true&bvid=BV1Ak1rzREvC&p=1&autoplay=0"
    title="SO-101 与 Google Antigravity：DeepMind AI Agent 自动标定与抓取演示"
    width="100%"
    height="100%"
    style={{border: 0, display: 'block'}}
    loading="lazy"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    referrerPolicy="strict-origin-when-cross-origin"
    allowFullScreen
  />
</div>

[在哔哩哔哩观看视频](https://www.bilibili.com/video/BV1Ak1rzREvC)

## 1. 下载 Google Antigravity

根据自己的操作系统，从 [Google Antigravity 下载页面](https://antigravity.google/download#antigravity-2) 下载并安装 Google Antigravity，作为与 AI Agent 对话和配置 SO-101 的工作环境。

## 2. 安装 DeepMind Robotics 插件

在 Google Antigravity 中打开插件页面，搜索并安装 **Robotics** 插件，为 AI Agent 提供配置与控制 SO-101 所需的机器人操作能力。

![在 Google Antigravity 中为 SO-101 安装 DeepMind Robotics 插件](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/DeepMInd/1.webp)

## 3. 为 AI Agent 选择模型

选择 Gemini 4 Hydrogen 或更高版本的模型。新用户可使用提供的 Gemini 4 Hydrogen 体验额度。

![在 Google Antigravity 中选择 AI Agent 使用的模型](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/DeepMInd/2.webp)

## 4. 通过自然语言对话控制 SO-101

开始前，先检查当前 SO-101 环境是否已安装 LeRobot，并确认 LeRobot 能够读取机械臂的标定文件。

准备就绪后，在 Google Antigravity 的对话中输入以下提示词，让 AI Agent 控制 SO-101 挥动：

```text
请连接我的 SO-101 机械臂，让它挥动。
```

## 5. 用 AI Agent 配置自动标定与抓取

要让 AI Agent 引导 SO-101 完成自动标定与自动抓取，可以在对话中说明目标物体、插件仓库和标定准备情况。以下以抓取香蕉为例；你也可以先请求自动标定，完成后再通过自然语言对话配置抓取任务。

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
我想在 Google Antigravity 中使用 Google DeepMind Robotics 插件，让 AI Agent 控制我的 SO-101 抓取桌面上的香蕉。插件仓库为 https://github.com/google-deepmind/robotics-antigravity-plugin.git。我已经在机械臂上贴好了红色三角形标签，以方便进行标定。请引导我完成环境检查、自动标定和自动抓取。
```

</div>

### 为 SO-101 粘贴标定标签

红色三角形标定标签的粘贴位置如下：

![SO-101 自动标定所用红色三角形标签的粘贴位置](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/DeepMInd/3.webp)

### 配置俯视与腕部摄像头

- 一个俯视 RGB 摄像头。
- 一个腕部 RGB 摄像头。

## 6. 完成自动标定并执行自动抓取

开始自动标定前，先将桌面清理干净。等待 AI Agent 控制 SO-101 完成标定后，再将目标物体和放置道具摆到相应位置。随后，通过自然语言对话告诉 AI Agent 抓取目标与放置位置，继续执行自动抓取任务。

## 参考文档

- [Google DeepMind Robotics 插件仓库](https://github.com/google-deepmind/robotics-antigravity-plugin)
- [SO-101 Bring-up 指南](https://github.com/google-deepmind/robotics-antigravity-plugin/blob/main/plugins/robotics/skills/so101-bringup/SKILL.md)
