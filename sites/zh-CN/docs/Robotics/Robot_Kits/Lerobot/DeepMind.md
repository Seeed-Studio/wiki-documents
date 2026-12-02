---
description: 通过 Google DeepMind Robotics 插件，在 Antigravity 中使用自然语言控制 SO-ARM101，完成机械臂校准与抓取。
title: 使用 Google DeepMind 插件控制 SO-ARM101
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
url: https://wiki.seeedstudio.com/cn/so_arm101_google_deepmind_plugin_control/
---

import '/src/css/rebot-wiki-style.css';

# 使用 Google DeepMind 插件控制 SO-ARM101

<div align="center">
  <img
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp"
    width={800}
    height={600}
    style={{height: 'auto'}}
    alt="SO-ARM100 和 SO-ARM101 机械臂套件"
  />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://detail.tmall.com/item.htm?id=877820346195" target="_blank" rel="noopener noreferrer">
    <span>立即购买 SO-ARM101 套件</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

本文介绍如何在 Antigravity 中安装 Google DeepMind Robotics 插件，并通过自然语言提示词控制 SO-ARM101 机械臂，完成校准与抓取。

## 1. 下载 Antigravity

根据自己的操作系统，从 [Antigravity 下载页面](https://antigravity.google/download#antigravity-2) 下载并安装 Antigravity。

## 2. 安装 Robotics 插件

打开插件页面，搜索并安装 **Robotics** 插件。

![在 Antigravity 中安装 Robotics 插件](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/DeepMInd/1.webp)

## 3. 选择模型

选择 Gemini 4 Hydrogen 或更高版本的模型。新用户可使用提供的 Gemini 4 Hydrogen 体验额度。

![在 Antigravity 中选择模型](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/DeepMInd/2.webp)

## 4. 体验机械臂控制

开始前，先检查当前 SO-ARM101 环境是否已安装 LeRobot，并确认 LeRobot 能够读取机械臂的校准文件。

准备就绪后，在 Antigravity 中输入以下提示词，体验机械臂控制：

```text
把我的 SO-101 手臂调出来，让它挥动。
```

## 5. 配置抓取任务

如需由 AI 引导完成校准并进行抓取，可以使用以下提示词，也可以分步提出校准和抓取请求：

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
我想使用 Google DeepMind Robotics 插件控制 SO-ARM101 抓取桌面上的香蕉，插件仓库为 https://github.com/google-deepmind/robotics-antigravity-plugin.git。我已经在机械臂上贴好了红色三角形标签，以方便进行校准，请引导我完成接下来的操作。
```

</div>

### 红色三角形标签的粘贴位置如下：

![SO-ARM101 红色三角形校准标签的粘贴位置](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/DeepMInd/3.webp)

### 摄像头配置如下：

- 一个俯视 RGB 摄像头。
- 一个腕部 RGB 摄像头。

## 6. 完成校准并开始抓取

在校准前，先将桌面清理干净。等待 AI 自动控制机械臂完成校准后，再将需要抓取和放置的道具放入相应位置，即可完成相应的抓取

## 参考文档

- [Google DeepMind Robotics 插件仓库](https://github.com/google-deepmind/robotics-antigravity-plugin)
- [SO-101 Bring-up 指南](https://github.com/google-deepmind/robotics-antigravity-plugin/blob/main/plugins/robotics/skills/so101-bringup/SKILL.md)
