---
description: 安装并使用官方 reCamera 2002 C++ 开发技能，配合 AI 编程智能体搭建项目框架、转换模型、交叉编译、部署和验证 SG200X 应用。
title: 使用技能
keywords:
  - reCamera
  - reCamera 2002
  - AI 编程智能体
  - 智能体技能
  - SG200X
  - RISC-V
  - 边缘 AI
image: https://files.seeedstudio.com/wiki/reCamera/recamera_banner.webp
slug: /recamera_2002_development_cpp_skill
sidebar_position: 6
last_update:
  date: '2026-12-22'
  author: Go
createdAt: '2026-11-20'
updatedAt: '2026-12-22'
url: https://wiki.seeedstudio.com/cn/recamera_2002_development_cpp_skill/
---

import AgentSkillsInstaller from '@site/src/components/recamera/agentSkills';

# 使用技能开发 reCamera 2002 应用

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/reCamera/recamera_banner.webp" alt="reCamera 2002 AI coding agent skill" /></div>

## 简介

[reCamera 2002 C++ 开发工具包](https://github.com/Seeed-Projects/recamera-2002-cpp-dev)将适用于 reCamera 2002（SG200X）的可复现 C++ 工作流程封装为智能体技能。安装后，编程智能体可以生成演示工作区、准备模型、交叉编译 RISC-V 二进制文件、运行主机端冒烟测试、打包构建产物、通过 SSH 部署并收集验证证据。

该技能由配置驱动：`demo.json` 描述演示程序的功能，每个阶段对应一条命令，且必须先通过离线阶段，才能使用设备。

:::note
此技能适用于**搭载 SG200X SoC 的 reCamera 2002**（操作系统版本 >= 0.2.4），**不适用于** reCamera Pro / RV1126B / RKNN。对于 reCamera Pro，请使用 [reCamera Pro Python SDK Skill](/cn/recamera_pro_python_sdk_skill/)。
:::

## 技能功能

- 根据 `demo.json` **生成演示工作区**：包括目录结构、构建脚本和初始代码
- **获取或转换模型**：使用 Seeed 托管的模型，或通过 TPU-MLIR 将 ONNX 转换为 `.cvimodel`
- 使用 Xuantie 工具链和 SG200X SDK **交叉编译** RISC-V C/C++ 演示程序
- 无需设备即可**运行主机端冒烟测试**，在部署前发现逻辑错误
- **打包**带有哈希值的确定性构建产物，实现可复现交付
- **通过 SSH 部署**、探测设备并诊断故障
- **启动实时查看器**，支持 UDP H.264 视频、检测结果叠加和参数调节
- **采集验证证据**并根据基线对输出进行评分

## 支持的环境

| 项目 | 支持的配置 |
| --- | --- |
| 设备 | Seeed reCamera 2002（SG200X），操作系统版本 >= 0.2.4 |
| SoC | SG200X |
| 目标架构 | riscv64 Linux |
| 模型格式 | `.cvimodel`（TPU-MLIR / CVI） |
| 主机 | Linux x86_64（macOS 用于主机端验证；Windows 通过 WSL2 使用） |
| 支持的智能体 | Claude Code、Codex、Gemini CLI |
| 不支持 | reCamera Pro / RV1126B / RKNN |

## 安装技能

<AgentSkillsInstaller skill="recamera-2002" />

安装后，请保持技能目录名称为 `recamera-2002-cpp-dev`。同一目录可供多个智能体使用。如果当前会话中未显示该技能，请重启智能体。

## 使用技能：人数统计实操

安装技能后，无需手动运行每个脚本。向编程智能体描述目标，它就会遵循该技能的工作流程。下面是一个真实的人数统计二次开发会话。

### 1. 描述任务

在 Claude Code / Codex 中输入以下内容：

```text
Use the recamera-2002-cpp-dev skill to implement people counting in the camera view.
```

<div align="center">
  <img width={1000} src="https://files.seeedstudio.com/wiki/reCamera/recamera-people-counter-status-en.png" alt="Starting a people counting task with the recamera-2002-cpp-dev skill" />
  <p><em>智能体自动完成验证、交叉编译、打包、部署和实时查看器的启动</em></p>
</div>

从这里开始，您无需手动运行任何脚本。智能体会遵循该技能的流程，从生成工作区一直执行到显示设备实时画面，然后输出 `LIVE_URL`。

### 2. 部署并打开实时页面

智能体自动执行探测 → 安装 → 启动，打开主机端查看器，并输出 `LIVE_URL`。

<div align="center">
  <img width={1000} src="https://files.seeedstudio.com/wiki/reCamera/2002_skill_count.png" alt="People counting count" />
  <img width={1000} src="https://files.seeedstudio.com/wiki/reCamera/2002_skill_result.png" alt="People counting result in the reCamera Live page" />
  <p><em>reCamera Live：实时画面、人员检测框、计数线、参数面板和设备日志</em></p>
</div>

页面显示实时画面、人员检测框和进出人数；计数线和感兴趣区域的更改会立即生效。

### 3. 迭代

继续对话：

```text
Move the counting line up and shrink the ROI to the lower half of the frame.
```

```text
Increase the track confirmation frames from 2 to 3 to reduce false counts.
```

```text
Publish the current count and in/out totals to Home Assistant over MQTT.
```

智能体会修改项目、重新构建和部署，并复用相同的验证流程。

## 命令参考

这里只列出两个最常用的入口。有关完整命令集、参数和注意事项，请参阅官方仓库：

- [README.md](https://github.com/Seeed-Projects/recamera-2002-cpp-dev/blob/main/README.md)
- [SKILL.md](https://github.com/Seeed-Projects/recamera-2002-cpp-dev/blob/main/SKILL.md)

```bash
# Create a workspace with the live transport skeleton
python3 scripts/new_demo.py --name my_live --task detection --live udp --out ~/reCamera_demo

# Deploy and open the live page
python3 scripts/launch_demo.py --demo-dir ~/reCamera_demo/my_live --host <device-ip>
```

## 开发工作流程

1. 根据 `demo.json` **生成**工作区。
2. 离线**验证**项目配置。
3. **构建** RISC-V 二进制文件并记录工具链锁定信息。
4. 无需设备即可对主机端逻辑进行**冒烟测试**。
5. **打包**包含构建产物哈希值的确定性归档文件。
6. 通过 SSH **部署**并探测设备。
7. **采集验证证据**并根据基线对结果进行评分。

默认情况下，该技能在本地构建和检查构建产物。只有在您明确请求并授权后，才会进行文件传输、服务更改和设备端执行。

## 故障排除

| 问题 | 可能原因 | 解决方案 |
| --- | --- | --- |
| 技能未列出 | 智能体尚未重新加载其技能目录 | 重启智能体并检查上方显示的安装路径 |
| 交叉编译失败 | 缺少 Xuantie GCC 10.2.0、SG200X SDK 或 `SG200X_SDK_PATH` | 使用 Linux/WSL2 主机并重新运行环境检查 |
| 模型转换失败 | 缺少 TPU-MLIR 或 `onnx` 包，或者模型接口规范不兼容 | 安装可选依赖项并先检查模型输入和输出 |
| SSH 部署失败 | 设备无法访问或未设置密码 | 检查 USB/RNDIS 连接并设置 `RECAMERA_PASSWORD` |
| 二进制文件可在主机上运行，但无法在设备上运行 | 架构错误或 C 库不兼容 | 确认 ELF 为 riscv64 架构且与 SG200X 系统根目录匹配 |
| 实时画面未显示检测结果 | `live` 部分不完整或未实现检测功能 | 在宣称成功之前修复演示程序；如实报告 `placeholder` 或 `degraded` |

## 资源

- [reCamera 2002 C++ 开发工具包仓库](https://github.com/Seeed-Projects/recamera-2002-cpp-dev)
- [使用 C/C++ 在 reCamera 上开发](https://wiki.seeedstudio.com/cn/recamera_develop_with_c_cpp/)
- [reCamera 2002 硬件规格](https://wiki.seeedstudio.com/cn/recamera_2002_series_hardware_and_specs/)
- [reCamera Pro Python SDK Skill](https://wiki.seeedstudio.com/cn/recamera_pro_python_sdk_skill/)

## 常见问题

### 我可以在 reCamera Pro 上使用此技能吗？

不可以。此技能仅适用于 **reCamera 2002（SG200X）**。对于 reCamera Pro（RV1126B / RKNN），请使用 [reCamera Pro Python SDK Skill](/cn/recamera_pro_python_sdk_skill/)。

### 如何导出日志以排查故障？

如果部署或实时画面出现故障，请将主机端演示程序日志和设备日志收集到一个归档文件中：

```bash
# On the host: pack the demo workspace logs and evidence
cd ~/reCamera_demo/my_live
tar -czf recamera-2002-host-logs.tar.gz logs/ evidence/ 2>/dev/null || true

# Collect device-side logs over SSH
ssh recamera@<device-ip> "dmesg > /tmp/dmesg.log; tar -czf /tmp/recamera-2002-device-logs.tar.gz -C /var/log . /tmp/dmesg.log 2>/dev/null" || true
scp recamera@<device-ip>:/tmp/recamera-2002-device-logs.tar.gz .
```

请将归档文件连同问题描述、硬件型号和 reCamera 操作系统版本发送至 **techsupport@seeed.io**。

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供不同级别的支持，确保您使用我们的产品时获得尽可能顺畅的体验。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
