---
description: 本指南将帮助您快速上手 reBot Arm B601-RS 机械臂，包括购买选项、组装、校准和软件配置。
title: B601-RS 快速入门
keywords:
  - reBot
  - B601-DM
  - B601-RS
  - 机械臂
  - 机器人
  - Lerobot
  - Pinocchio
  - 6 自由度
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp
slug: /rebot_b601_rs_getting_started
translation:
  skip: [zh-CN]
last_update:
  date: 2026-08-17
  author: LiuJunjie
createdAt: '2026-05-26'
updatedAt: '2026-09-17'
url: https://wiki.seeedstudio.com/cn/rebot_b601_rs_getting_started/
---
import ArmPurchaseButtons from '@site/src/components/robotics/ArmPurchaseButtons';
import '/src/css/rebot-wiki-style.css';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';

# reBot Arm B601-RS 快速入门

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp" />
</div>

<ArmPurchaseButtons product="B601-RS" tmallUrl="https://detail.tmall.com/item.htm?id=1057521963559" />

<p align="center">
    <a href="./LICENSE">
        <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT" />
    </a>
    <img src="https://img.shields.io/badge/Python-3.10+-blue.svg" alt="Python Version" />
    <img src="https://img.shields.io/badge/Platform-Linux%20%7C%20Ubuntu-orange.svg" alt="Platform" />
    <img src="https://img.shields.io/badge/Framework-Pinocchio-yellow.svg" alt="Pinocchio" />
</p>

<p align="center">
  <strong>6-DOF Robotic Arm · Multi-Motor Support · Kinematics Solver · Trajectory Planning · Fully Open Source</strong>
</p>

<div align="center">
  reBot Arm 项目已经在 [GitHub](https://github.com/Seeed-Projects/reBot-DevArm) 上开源了，欢迎前往仓库点亮 Star 小星星！仓库中包含完整的 BOM 清单。本文将带领你快速入门 B601-RS，从组装到使用。
</div>

<GitHubStarButton
  owner="Seeed-Projects"
  repo="reBot-DevArm"
  ariaLabel="在 GitHub 上为 reBot-DevArm 点亮 Star"
/>

<div className="video-container">
  <iframe width="900" height="600" src="https://player.bilibili.com/player.html?bvid=BV1GpWA6tE1Y&autoplay=0&muted=1" title="reBot Arm B601-RS MotorBridge 电机校准教程" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

## 项目简介

**reBot-DevArm (reBot Arm B601 DM 和 reBot Arm B601 RS)** 是一个致力于降低具身智能学习门槛的机械臂项目。我们主打 **"真·开源"** —— 不仅仅是代码，我们无保留地开源了所有的：
- 🦾 **两个版本电机的开源机械臂**：我们会提供Robostride和Damiao两个版本的同样外观的机械臂所有开源文件。
- 🛠️ **硬件图纸**：钣金件、3D打印件源文件。
- 🔩 **BOM 清单**：详细到每一个螺丝的规格和购买链接。
- 💻 **软件及算法**：Python SDK、ROS1/2、Isaac Sim、Lerobot等

## 风险告知及免责声明

<div className="rebot-disclaimer-gallery">
  <figure className="rebot-disclaimer-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/Chinese%20version%20statement.png" alt="reBot Arm 中文风险告知及免责声明" />
  </figure>
  <figure className="rebot-disclaimer-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/English%20Version%20Statement.png" alt="reBot Arm 英文风险告知及免责声明" />
  </figure>
</div>

## 关于电源

  1. 机械臂在发货时并未配备电源/默认情况下不带电源。您可自行连接电池，或选购一款我们开源的[48V 12.5A MeanWell电源](https://www.seeedstudio.com/Power-Adapter-Kit-for-reBot-Arm-B601-RS-p-6873.html)电源适配器, 或者在[京东购买](https://item.jd.com/10161209537223.html?pcdk=XmL78Hf_3R95Ueqck5LtElx9qJy6oC0PjQU1dV0F2rEG5XTr6Xarc8us1UFQm_G2.3z6a.aI3x&spmTag=YTAyNDAuYjAwMjQ5My5jMDAwMDQwMjcuMiUyM3NrdV9jYXJkJTQwMTc4MTc2NzUwNjU1NyUyMzE3Nzk3NjA2MTA2MzA2NTcwNzkwNDUlMjM5NDcyNzI1NzE),切勿使用杂牌和不安全的渠道购买电源，造成风险后果均由个人承担。

  2. 如果你的家庭电压是220V，请把电源侧面拨码调至230V，如果你的家庭电压是110V，请把你电源的拨码调至115V。

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <figcaption>220V</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/230V.jpg" alt="电源电压拨码调至 230V" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>110V</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/115V.jpg" alt="电源电压拨码调至 115V" />
  </figure>
  <figure className="rebot-power-gallery-item rebot-power-gallery-item--wide">
    <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/0/100054289-gallery-6.jpg" alt="reBot Arm B601-RS MeanWell 电源适配器" />
  </figure>
</div>

### 组装电源

如需自行组装 B601-RS 的 48 V 电源，请参阅 [GitHub 仓库](https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/reBot_B601_RS/README_zh.md#%E5%85%B3%E4%BA%8E%E7%94%B5%E6%BA%90)中的开源外壳设计、组装步骤和物料清单。仅建议有相关电源组装经验的开发者自行组装。

电源组装参考视频：
  
  <div class="video-container">
<iframe width="900" height="600" src="//player.bilibili.com/player.html?isOutside=true&aid=116793196675417&bvid=BV15i7K69EnQ&cid=39314066536&p=1&autoplay=0&muted=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>



## 组装机械臂

<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">1</span>
<div className="rebot-step-content">
      <h4>组装 reBot Arm</h4>
      <p className="rebot-step-label">第 1 步</p>

<Tabs>
<TabItem value="unassembled" label="未组装版本">

  <div class="video-container">
<iframe width="900" height="600" src="//player.bilibili.com/player.html?isOutside=true&aid=116854970386234&bvid=BV1xCTs6vEa6&cid=39614154823&p=1&muted=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

- 开始组装前，请您务必仔细阅读以下内容。为确保您顺利完成组装并获得完整的动手体验，组装过程中请保持耐心与专注，并时刻遵循以下要点：
  1. 本套件包含大量螺丝与结构件，部分零件外观相近。组装时请耐心核对螺丝规格与零件型号，确认安装方向无误后再进行固定。
  2. 视频为四月初拍摄，后续或许会有零件微调和改动，但是不影响跟随本视频的安装效果，最终零件以出货为准。
  3. 为方便大家拧螺丝和取下螺丝，开源BOM中所选用的是普通螺丝，但是正式出货螺丝涂了防松胶,您也可使用自备的顺手工具或电动螺丝刀（强烈推荐准备好电动螺丝刀）。若使用电动工具，务必将扭力调至中低档(3~6kgf.cm)，避免扭力过大导致螺丝滑丝，造成部件无法取下的不可逆损失。有任何滑丝的可能就立刻更换螺丝或者对准后重新拧，防松螺丝滑丝无法用滑丝取出器取出，会报废整个零件。所以务必小心谨慎。
  4. 组装过程中请务必注意安全，防止夹手、砸伤，儿童请在家长或监护人陪同下完成该项目。

</TabItem>
<TabItem value="assembled" label="已组装版本">

机械臂需要连接线和使用motorbridge-studio写入参数和设置零点

该步骤可以参考下方（reBot Arm B601-RS机械臂开箱和上手）中的视频来进行。
按照如下图示，连接 motor1 和 motor2
<div align="center">
  <img width={400} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS_m1m2_c.jpg" alt="确认写入 B601-RS 电机参数" />
</div>
如需安装泄放模块，请先查看[泄放模块接线图](#discharge-module)。下图为不使用泄放模块时的接法。

接着按照如下图示，将 USB2CAN 模块、电源信号分离板、电源线 XT30、XT30 2+2 相连接，并将 PCAN 的拨码开关拨至 **120R**。其中 XT30 2+2 另一端接 motor1，电源线接入 48V 电源。
<div align="center">
  <img width={400} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rs_connecting_cable.jpg" alt="确认写入 B601-RS 电机参数" />

</div>
</TabItem>
</Tabs>

</div>
</section>
</div>

### 柔性夹爪安装

<div class="video-container">
<iframe width="900" height="600" src="//player.bilibili.com/player.html?isOutside=true&aid=117234554899587&bvid=BV1VCb563EvZ&cid=41691711940&p=1&autoplay=0&muted=1" title="柔性夹爪安装" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

## 连接机械臂

:::warning
**安全提示：**
连接或拆卸 JST、XT30 等线束前，必须先断开电源。确认所有线束连接正确后，再接通电源。
B601RS与B601DM外观相近,请注意区分
:::


### 固定和连接 reBot Arm 102（主臂）



<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">1</span>
<div className="rebot-step-content">
      <h4>固定 reBot Arm 102</h4>
      <p className="rebot-step-label">第 1 步</p>

使用木工夹将 reBot Arm 102 固定在平整桌面上，轻轻推动确认底座不移动。

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">2</span>
<div className="rebot-step-content">
      <h4>连接线束</h4>
      <p className="rebot-step-label">第 2 步</p>

接线分为两条链路：

* **信号链路（机械臂 -> USB-C 线 -> 电脑）**
  1. 准备 USB-C 线连接机械臂与电脑（**先暂不插电脑端，等进入串口绑定环节后再连接扫描**）。

* **供电链路（机械臂 -> 12V 2A 电源 -> 插板 ）**
  1. 将 **12V 2A 电源适配器**连接到机械臂的电源接口。
  2. 将适配器接入插板，完成上电。

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-dm/02-1-connect-leader-dm-en.webp" />
</div>

---

</div>
</section>

</div>

### 固定和连接 B601 RS（从臂）
<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-rs/02-2-follower-wiring-overview-rs-en.webp" />
</div>

<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">4</span>
<div className="rebot-step-content">
      <h4>固定 B601 RS</h4>
      <p className="rebot-step-label">第 4 步</p>

使用 G 型夹将 B601 RS 固定在平整桌面上，轻轻左右转动确认底座不移动。

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">5</span>
<div className="rebot-step-content">
      <h4>连接线束</h4>
      <p className="rebot-step-label">第 5 步</p>

如果安装了泄放模块，请跳至[连接泄放模块](#discharge-module)，按所选方式完成从臂接线。将 PCAN 的拨码开关设为 **120R**。

不使用泄放模块时，先断开电源，再按以下步骤连接信号线和电源线。

* **信号链路（机械臂 -> 信号分离板 -> USB-CAN -> 电脑）**
  1. 用 XT30 2+2 线连接机械臂底座与信号分离模块。
  2. 剪开 2-pin 线，一端接信号分离模块，另一端红线接 USB-CAN 的 H、黑线接 L。
  3. 将USB-CAN 的一端通过 usb延长线连接到电脑（**先暂不插电脑端，等串口绑定后再连接扫描**）。

* **供电链路（机械臂 -> 信号分离板 -> 48V 12.5A 电源 -> 插座）**
  1. 用 XT30 2+2 线连接机械臂底座与信号分离模块。
  2. 用电源 XT30 线将信号分离模块连接到 48V 12.5A 电源。
  3. 将电源接入插座。确认机械臂固定、线束正确且周围无障碍后，再打开电源。

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-rs/02-2-connect-follower-rs-en.webp" />
</div>


---

相信你已经跟随上方视频完成了电源安装和机械臂组装前期准备工作,接下来开始介绍写入电机ID和校准机械臂的步骤。
电源和机械臂的连接在下方视频

使用请参考视频和文字教程,在控制机械臂运动之前，需要重新设置一次零点。

<div class="video-container">
<iframe width="900" height="600" src="//player.bilibili.com/player.html?isOutside=true&bvid=BV1MEJV6TELk&p=1&autoplay=0&muted=1" title="Bilibili video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

</div>
</section>

</div>

### 连接泄放模块（可选） {#discharge-module}

机械臂减速时，电机会向电源回馈能量。[B601-RS 泄放模块](https://www.seeedstudio.com/Rebotic-Bleeder-Module-for-reBot-Arm-B601-RS-p-6987.html)通过制动电阻消耗这部分能量，降低母线过压导致停机的风险。

:::warning
接线或拔线前，先断开电源。B601-RS 请使用 **48 V 电源和 48 V 泄放模块**。图中为 **24 V** 版本，仅供辨认接口。请勿将图中的 24 V 模块接入 48 V 电源。
:::

从包装盒中取出泄放模块，对照下图找到电源输入端 **PWR IN**、机械臂输出端 **PWR OUT** 和 **CAN IN** 接线端子。保持制动电阻的两根白线连接在 **R−** 和 **R+** 上。

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/ports.webp" alt="泄放模块的电源和信号输入、机械臂输出及 CAN IN 端子位置" width={1440} height={1080} loading="lazy" style={{width: "100%", maxWidth: 560, height: "auto"}} />
</div>

根据现有线束选择一种接法。PCAN 转接器带有 **H** 和 **L** 接线端子时，可直接连接。若要保留信号/电源分离板（分电板），请先确认模块输入端标有 **SIG IN** 且支持 **XT30（2+2）**，并多准备一根直头转直头线。

<Tabs>

<TabItem value="pcan" label="直连 PCAN">

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>接入两根 CAN 信号线</h4>
    <p className="rebot-step-label">第 1 步</p>

从线材包中取出两根黑色绝缘线。用螺丝刀松开 **CAN IN** 上 **H** 和 **L** 的螺丝，分别插入一根线。两根线颜色相同，先在另一端标记 H 和 L，避免接反。

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/loosen-can.webp" alt="用螺丝刀松开 CAN IN 端子螺丝" width={1440} height={1080} loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/can-wires.webp" alt="两根黑线分别插入 H 和 L 端子" width={1440} height={1080} loading="lazy" />
  </figure>
</div>

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>固定线材并连接 PCAN</h4>
    <p className="rebot-step-label">第 2 步</p>

拧紧两颗端子螺丝，轻拉两根线，确认没有松脱。将另一端接到 PCAN 转接器，确保 **H 接 H，L 接 L**。

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/secure-can.webp" alt="拧紧 H 和 L 端子的螺丝" width={1440} height={1080} loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/pcan.webp" alt="CAN IN 和 PCAN 之间的两根黑色信号线" width={1440} height={1080} loading="lazy" />
  </figure>
</div>

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>连接电源线和机械臂</h4>
    <p className="rebot-step-label">第 3 步</p>

保持电源断开，将电源的 **XT30** 插头插入 **PWR IN**。用一根 **XT30（2+2）** 电源信号线连接 **PWR OUT** 和机械臂底座的 1 号电机。

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/xt30-input.webp" alt="XT30 电源插头插入 PWR IN" width={1440} height={1080} loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/direct-wiring.webp" alt="PCAN、电源和机械臂直接连接泄放模块的完整接线" width={1440} height={1080} loading="lazy" />
  </figure>
</div>

  </div>
</section>
</div>

</TabItem>

<TabItem value="splitter" label="保留分电板">

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>准备两根电源信号线</h4>
    <p className="rebot-step-label">第 1 步</p>

准备两根 **XT30（2+2）** 直头转直头线。按上文的标准接法将电源和 USB-CAN 转接器接到分电板，保持断电。如果分电板已直连机械臂，拔下机械臂一端的插头即可复用这根线。

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/straight-cables.webp" alt="两根两端均为 XT30（2+2）直头的电源信号线" width={1440} height={1080} loading="lazy" style={{width: "100%", maxWidth: 560, height: "auto"}} />
</div>

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>连接分电板与模块输入端</h4>
    <p className="rebot-step-label">第 2 步</p>

用第一根线连接分电板的 **XT30（2+2）** 输出口和模块的 **PWR IN / SIG IN**。这根线同时传输电源和 CAN 信号，**CAN IN** 无需再接两根黑线。

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/board-input.webp" alt="第一根线插入泄放模块的 PWR IN / SIG IN" width={750} height={563} loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/splitter.webp" alt="第一根线的另一端接分电板输出口" width={750} height={563} loading="lazy" />
  </figure>
</div>

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>连接模块输出端与机械臂</h4>
    <p className="rebot-step-label">第 3 步</p>

用第二根线连接 **PWR OUT** 和机械臂底座的 1 号电机。沿线检查连接顺序是否为 **分电板 → 泄放模块 → 机械臂**。

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_discharge/board-wiring.webp" alt="泄放模块接在分电板与机械臂底座之间" width={750} height={563} loading="lazy" style={{width: "100%", maxWidth: 560, height: "auto"}} />
</div>

  </div>
</section>
</div>

</TabItem>

</Tabs>

**上电前检查**：确认电源电压与模块和机械臂匹配，输入、输出方向正确，插头和端子均已固定。确认机械臂底座牢固、周围无障碍物后再接通电源。USB 线的电脑端留到串口绑定时再接。

## 使用 MotorBridge 平台校准机械臂并完成首次运行

:::tip
1. 探索我们的 **MotorBridge** 平台。该平台为一站式综合解决方案，支持电机种类持续扩充，涵盖[达妙电机](https://www.seeedstudio.com/DIP-Servo-Motor-24V-120RPM-Brushless-98-9mm-4P-L56-W56-H46mm-p-6660.html)、[Robstride电机](https://www.seeedstudio.com/Robostride-00-Actuator-p-6664.html)、[高擎电机](https://www.seeedstudio.com/Hightorque-HTDW-4438-30-NE-Gear-Motor-p-6482.html)、[脉塔电机](https://www.seeedstudio.com/Myactuator-X4-P36-Planetary-Actuator-p-6469.html)、Hexfellow 等多款电机，同时兼容 reBot 等持续更新迭代的机械臂产品。平台面向入门用户友好易用，同时也为开发者提供功能完全一致的 Python SDK。

2. 体验专为 reBot 机械臂适配的 MotorBridge 全新功能与细节，包含一键零点校准、参数写入、界面拖拽式电机控制，以及内置模型可视化界面。

3. 本工具全面兼容 **Windows、Ubuntu、macOS** 操作系统。
:::

:::tip
1. 已验证虚拟机的性能不足以支撑 Demo 运行且存在配置问题，建议优先使用 Ubuntu 物理机控制机械臂。

   推荐安装 **Ubuntu 24.04 LTS**。

2. （Beta）可以让 Agent 帮助你初始化机械臂。复制以下内容发送给 Agent：

```text
请参考 AGENTS.md（https://github.com/Welt-liu/reBot-B601-Agent-Guide/blob/main/zh/AGENTS.md）中的流程，帮助用户完成新机械臂的初始化。
```

如果购买的是成品套件，请在写入电机 ID 环节告诉 Agent：我购买的是成品套件，帮我扫描 1～7 号电机是否全部在线，不要重新写入电机 ID。

3. Agent 使用 CLI 命令写入电机 ID，本 Wiki 使用 Web UI 完成，两种方式都可行。
:::

### 软件配置与校准流程

按照正确的先后顺序操作，即可安装 Miniforge 并为 reBot 创建独立的 Python 环境。

<div className="rebot-step-flow">
<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">1</span>
<div className="rebot-step-content">
      <h4>安装 Miniforge</h4>
      <p className="rebot-step-label">第 1 步</p>

根据操作系统下载并安装 Miniforge：

<Tabs>
<TabItem value="Ubuntu" label="Ubuntu\Jetson\树莓派">

```bash
wget "https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-$(uname)-$(uname -m).sh"
bash Miniforge3-$(uname)-$(uname -m).sh
```

安装过程中按 <kbd>Enter</kbd> 确认，提示条款时输入 `yes`，询问是否初始化 Conda 时也输入 `yes`。

重启终端后运行 `conda --version` 验证安装。

:::tip 如果找不到 `conda`
加载 Miniforge 并初始化 Bash：

```bash
source ~/miniforge3/etc/profile.d/conda.sh
conda init bash
```
:::

</TabItem>
<TabItem value="macOS" label="macOS">

```bash
curl -L -O "https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-MacOSX-$(uname -m).sh"
bash Miniforge3-MacOSX-$(uname -m).sh
```

安装过程中按 <kbd>Enter</kbd> 确认，提示条款时输入 `yes`，询问是否初始化 Conda 时也输入 `yes`。

重启终端后运行 `conda --version` 验证安装。

:::tip 如果找不到 `conda`
加载 Miniforge，并为当前 macOS 默认使用的 Zsh 初始化 Conda：

```bash
source ~/miniforge3/etc/profile.d/conda.sh
conda init zsh
```
:::

</TabItem>
<TabItem value="windows" label="Windows">

打开 [Miniforge Releases 页面](https://github.com/conda-forge/miniforge/releases)，找到最新版本的 `Miniforge3-Windows-x86_64.exe` 并下载。

:::tip 根据终端初始化 Conda
**Git Bash 用户**：如果找不到 `conda`，请先加载 Conda：

```bash
# 临时生效：将 <安装路径> 替换为实际路径
source <安装路径>/etc/profile.d/conda.sh

# 永久生效：写入 bashrc，仅需执行一次
echo 'source <安装路径>/etc/profile.d/conda.sh' >> ~/.bashrc
source ~/.bashrc
```

PowerShell 用户可执行：

```bash
conda init powershell
```
:::

</TabItem>
</Tabs>

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">2</span>
<div className="rebot-step-content">
      <h4>关闭自动激活 base（可选）</h4>
      <p className="rebot-step-label">第 2 步</p>

Miniforge 完成 Conda 初始化后，每次打开新终端都会自动激活 `(base)` 环境。如果不想默认进入 `(base)`，可以关闭自动激活：

```bash
conda config --set auto_activate_base false
```

**验证方式：** 关闭当前终端并重新打开，新终端的命令行提示符前不再出现 `(base)`。需要使用 Conda base环境时，手动运行 `conda activate base` 即可。

**恢复默认：** 如果后续想恢复自动激活 base，运行 `conda config --set auto_activate_base true`。

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">3</span>
<div className="rebot-step-content">
      <h4>创建 Python 环境</h4>
      <p className="rebot-step-label">第 3 步</p>

创建 Python 3.12 环境：

```bash
conda create -y -n rebot python=3.12
```

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">4</span>
<div className="rebot-step-content">
      <h4>激活环境</h4>
      <p className="rebot-step-label">第 4 步</p>

每次打开新终端使用 rebot 时，都需要执行：

```bash
conda activate rebot
```

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">5</span>
<div className="rebot-step-content">
      <h4>安装 Motorbridge</h4>
      <p className="rebot-step-label">第 5 步</p>

激活 rebot 虚拟环境后，执行以下命令安装 motorbridge：

:::tip 提示 macOS 用户注意
如果您在 macOS 上遥操时帧率偏低，可能是沁恒（WCH）CH34x 驱动版本过旧导致。对于 **macOS 10.14 及以上版本**，系统已内置 AppleUSBCHC0M 驱动，您可以先卸载旧版驱动，改用 macOS 内置驱动，通常能有效提升帧率。
:::


```bash
pip install motorbridge
```

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">6</span>
<div className="rebot-step-content">
      <h4>配置 PCAN-USB</h4>
      <p className="rebot-step-label">第 6 步</p>

让 PCAN-USB 设备以 1Mbps 速率工作在 CAN 总线上，供机械臂通信使用

<Tabs>
<TabItem value="Ubuntu" label="Ubuntu\树莓派">

```bash
#套件里是 PCAN-USB，通常应该直接出现 can0 或 can1
sudo modprobe peak_usb
ip -br link

#如果出现 can0，再设置 bitrate
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can0 up
```


:::tip 注意！！！
电脑安装驱动后，发现pcan设备固件错误，请展开以下内容，下载 PCAN 固件并按照步骤进行修复。
:::

<details className="rebot-demo-details">

<summary>PCAN 固件下载与驱动修复步骤 - Ubuntu</summary>

Ubuntu 用户请参考本指南

1.> 📦 [点击下载 USB2CAN.zip](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/USB2CAN.zip)

2.USB2CAN 拨到 BOOT

3.请将第一步的USB2CAN.zip压缩包解压，将flash_pcan_ubuntu.sh 和 USB2CAN.zip里面的pcan_canable_hw.bin 放同一目录

[点击下载 flash_pcan_ubuntu.sh](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/flash_pcan_ubuntu.sh)

如果是从别的电脑传过去的（比如 scp）：

```text
scp flash_pcan.sh pcan_canable_hw.bin seeed@你的Ubuntu的IP:~/Downloads/
```
或者直接拖进优盘再插到 Ubuntu 上复制过去，都行——只要最后落在 `~/Downloads`、`~/下载`、当前目录，或者 `/tmp` 里任意一个，脚本都能自动找到。

4.执行：

```text
bash flash_pcan_ubuntu.sh
```
 输入密码；等待完成

完成后重新拨回"120R"

重新插 USB。
</details>

</TabItem>

<TabItem value="Jetson" label="Jetson">

下载文件：[peak-linux-driver-9.2.0.tar.gz](https://www.peak-system.com/quick/PCAN-Linux-Driver?_gl=1*1shem7p*_up*MQ..*_gs*MQ..&gclid=CjwKCAjwj7HTBhBiEiwA8s35OkNgKcwSr95URUncy5ADLlO-AjdZSFxtqTgof7UY2-LgkXWyoHMX3RoC0i4QAvD_BwE&gbraid=0AAAAAD_YjBa3gnuD4t8dG6dxnFEdZOcTz)

- 移除 brltty
在 Jetson 设备上，brltty 可能占用 leader（主机）所使用的 USB 串口，请先卸载：
```bash
sudo apt remove -y brltty
```

-  安装依赖
```bash
sudo apt update
sudo apt install -y \
    build-essential \
    gcc \
    g++ \
    make \
    libpopt-dev \
    can-utils \
    ethtool
```
确认当前内核头文件目录存在：
```bash
ls -l /lib/modules/$(uname -r)/build
```

-  编译 PEAK SocketCAN 驱动
下载并解压 PEAK Linux Driver 9.2.0，进入源码目录：
```bash
tar -xvf peak-linux-driver-9.2.0.tar.gz
cd ~/peak-linux-driver-9.2.0
```
清理旧编译产物：
```bash
make clean
```
使用 netdev 模式编译：
```bash
make netdev
```
netdev 模式会将 PCAN-USB 注册为 Linux SocketCAN 网络接口。
**不要直接执行 `make`**。直接执行 `make` 会编译 chardev 模式；而 LeRobot 和 motorbridge-cli 需要使用 SocketCAN 接口。

- 安装并加载驱动
安装驱动：
```bash
sudo make install
sudo depmod -a
```
加载 pcan 内核模块：
```bash
sudo modprobe pcan
```
设置开机自动加载模块：
```bash
echo pcan | sudo tee /etc/modules-load.d/pcan.conf
```
验证驱动已正常加载：
```bash
ip -br link | grep can
```
正常输出示例：
```
can0             DOWN           <NOARP,ECHO>
can1             DOWN           <NOARP,ECHO>
.....
```

- 查询机械臂对应的 PCAN 接口编号
```bash
for i in /sys/class/net/can*; do [ "$(basename "$(readlink -f "$i/device/driver" 2>/dev/null)")" = "pcan" ] && basename "$i"; done
```
命令列出的接口即为 PEAK PCAN-USB 设备，示例：
```
can2
```

- 永久配置 `pcan_refresh` 命令
Linux 环境变量重启后会失效，且 PCAN 接口编号可能发生变动。更稳妥的方案是永久定义一个刷新函数，每次打开终端后执行。

将以下函数追加写入 `~/.bashrc`：
```bash
grep -q '^pcan_refresh()' ~/.bashrc || cat >> ~/.bashrc <<'EOF'

pcan_refresh() {
    local iface
    iface=$(sudo setup-pcan-if) || return 1
    export PCAN_IF="$iface"
    echo "PCAN_IF=$PCAN_IF"
}
EOF
```
```bash
source ~/.bashrc
```
每次重启设备、重新插拔 PCAN-USB 后执行：
```bash
pcan_refresh
```
执行成功输出：
```
PCAN_IF=can1
```
后续所有命令请使用 `$PCAN_IF`，不要硬编码 `can1`、`can2` 这类固定编号。

```bash
sudo modprobe peak_usb
ip -br link

#如果出现 $PCAN_IF ，再设置 bitrate
sudo ip link set $PCAN_IF down 2>/dev/null
sudo ip link set $PCAN_IF type can bitrate 1000000 restart-ms 100
sudo ip link set $PCAN_IF up
```

</TabItem>
<TabItem value="macos" label="macOS">
`libPCBUSB.dylib` 无法加载时，请先安装 PCBUSB：

```bash
curl -L -o macOS_Library_for_PCANUSB_v0.13.tar.gz \
  https://raw.githubusercontent.com/tianrking/motorbridge/main/third_party/pcan/macos/macOS_Library_for_PCANUSB_v0.13.tar.gz
tar -xzf macOS_Library_for_PCANUSB_v0.13.tar.gz
cd PCBUSB
sudo ./install.sh
```

`install.sh` 只会安装 `libPCBUSB.dylib`。motorbridge 的原生加载器 `dlopen` 的是裸名 `PCBUSB`，因此需要补这个符号链接。否则即使 `libPCBUSB.dylib` 的 ctypes 检查能通过，连接机械臂仍会报 `load PCBUSB failed`：

```bash
sudo ln -sf /usr/local/lib/libPCBUSB.dylib /usr/local/lib/PCBUSB
```

配置 `DYLD_FALLBACK_LIBRARY_PATH`，确保 motorbridge-gateway 运行时能找到 PCBUSB 库。请优先使用 FALLBACK，不要用 `DYLD_LIBRARY_PATH`：后者会覆盖整个进程的 dyld 默认搜索顺序，可能影响其他软件。在 conda 环境中创建激活脚本，每次 `conda activate rebot` 自动生效：

```bash
mkdir -p "$CONDA_PREFIX/etc/conda/activate.d"
cat > "$CONDA_PREFIX/etc/conda/activate.d/env_vars.sh" << 'EOF'
export DYLD_FALLBACK_LIBRARY_PATH="/usr/local/lib${DYLD_FALLBACK_LIBRARY_PATH:+:$DYLD_FALLBACK_LIBRARY_PATH}"
EOF

echo $DYLD_FALLBACK_LIBRARY_PATH
```

可选、无需 sudo（适合共用开发机）：安装到 `~/.local/lib`。若本地已有 motorbridge 源码树：

```bash
./scripts/setup_pcbusb_macos.sh --user-local
ln -sf "$HOME/.local/lib/libPCBUSB.dylib" "$HOME/.local/lib/PCBUSB"
```

将上面 conda 激活脚本中的路径改为 `$HOME/.local/lib`，而不是 `/usr/local/lib`。

检查是否就绪。请先插入 PCAN 适配器。`ctypes.CDLL('libPCBUSB.dylib')` 不能作为运行时检查，motorbridge 实际不会加载这个名字。

```bash
# 检查 Python 包和 CLI 是否就绪
python3 -c "import motorbridge; print('motorbridge OK')"
motorbridge-cli --help

# 原生加载器 dlopen 的是裸名 PCBUSB
python3 -c "import ctypes; ctypes.CDLL('PCBUSB'); print('PCBUSB load OK')"

# 真实运行时检查（macOS 上 can0 对应 PCAN_USBBUS1）
motorbridge-cli scan --vendor robstride --channel can0 --start-id 1 --end-id 7 --timeout-ms 300
```


:::tip 注意！！！
电脑安装驱动后，发现pcan设备固件错误，请展开以下内容，下载 PCAN 固件并按照步骤进行修复。
:::

<details className="rebot-demo-details">

<summary>PCAN 固件下载与驱动修复步骤 - macOS</summary>

MAC 用户请参考本指南

1.> 📦 [点击下载 USB2CAN.zip](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/USB2CAN.zip)

2.USB2CAN 拨到 BOOT

3.请将第一步的USB2CAN.zip压缩包解压，将flash_pcan_mac.sh 和 USB2CAN.zip里面的pcan_canable_hw.bin 放同一目录

[点击下载 flash_pcan_mac.sh](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/flash_pcan_mac.sh)

如果是从别的电脑传过去的（比如 scp）：

```text
scp flash_pcan.sh pcan_canable_hw.bin seeed@你的MAC的IP:~/Downloads/
```

或者直接拖进优盘再插到 MAC 上复制过去，都行——只要最后落在 `~/Downloads`、`~/下载`、当前目录，或者 `/tmp` 里任意一个，脚本都能自动找到。

4.执行：

```text
 bash /Users/"你的用户名"/Downloads/pcan_flash_mac.sh "/Users/"你的用户名"/Downloads/pcan_canable_hw.bin"
```
以上命令为文件放置在mac下载路径，按实际路径更改

输入密码；等待完成

完成后重新拨回"120R"

重新插 USB。
</details>

</TabItem>
<TabItem value="windows" label="Windows">

下载 [PEAK-System_Driver-Setup.zip](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/PEAK-System_Driver-Setup.zip)，并安装 PCAN-USB 驱动。


:::tip 注意！！！
电脑安装驱动后，发现pcan设备固件错误，请展开以下内容，下载 PCAN 固件并按照步骤进行修复。
:::

<details className="rebot-demo-details">

<summary>PCAN 固件下载与驱动修复步骤 - Windows</summary>

如果安装驱动后仍然无法使用 PCAN-USB，并且设备管理器中没有识别到如下图所示的 **PCAN-USB** 设备，请下载 PCAN 固件压缩包，并按照以下步骤安装 DFU 驱动和重新烧录固件。

![设备管理器识别到 PCAN-USB](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/01-pcan-usb-device.png)


> 📦 [点击下载 USB2CAN.zip](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/USB2CAN.zip)

安装 DFU 驱动

1. 解压安装包，得到 `Dfu tool` 和 `pcan` 两个文件夹。

![压缩包解压后的 Dfu tool 和 pcan 文件夹](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/02-extracted-folders.png)

2. 打开 `Dfu tool` 文件夹，运行其中的 `.exe` 安装程序。安装完成后，请记录驱动所在位置，例如：

```text
C:\Program Files (x86)\STMicroelectronics\Software\DfuSe v3.0.6\Bin\Driver
```

![DfuSe 工具安装程序及安装位置](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/03-dfuse-install-location.png)

3. 将 USB2CAN 模块上的拨码开关切换到 **BOOT**，然后连接电脑。

![USB2CAN 模块拨码开关切换到 BOOT](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/04-usb2can-boot-switch.jpg)

4. 打开 **设备管理器**，找到 **其他设备 → STM32 BOOTLOADER**，右键选择 **更新驱动程序**，然后选择 **浏览我的电脑以查找驱动程序**。

![设备管理器中的 STM32 BOOTLOADER](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/05-stm32-bootloader.png)

![更新驱动程序并选择"浏览我的电脑以查找驱动程序"](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/06-update-driver.png)

5. 将此前记录的 DfuSeDemo 驱动位置粘贴到路径框内，勾选 **包括子文件夹**，然后点击 **下一步**。

![填写 DfuSeDemo 驱动路径并勾选"包括子文件夹"](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/07-driver-path.png)

6. 拔出并重新插入 USB2CAN。此时，如果设备被识别为 **STM Device in DFU Mode**，则表示驱动更新成功。

7. 打开 **DfuSeDemo** 软件，确认软件能够正确识别 USB2CAN 模块。

![DfuSeDemo 正确识别 USB2CAN 模块](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/08-dfuse-detects-usb2can.png)

烧录 PCAN 固件

1. 在 DfuSeDemo 中点击 **Upgrade or Verify Action → Choose...**，选择解压后 `pcan` 文件夹内的固件。
2. 点击 **Upgrade**，在弹窗中点击 **是**，等待固件烧录完成，然后退出 DfuSeDemo。

![在 DfuSeDemo 中选择 pcan 固件并点击 Upgrade](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/09-select-pcan-firmware.png)

![固件烧录完成提示](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/10-firmware-upgrade-complete.png)

恢复并验证设备

拔掉 USB2CAN，将拨码开关切换到 **120R**，然后重新连接电脑。打开设备管理器，如果设备已被识别为 **PCAN-USB**，则表示问题已修复，可以继续按照本教程使用。

![设备管理器中成功识别到 PCAN-USB](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/pcan_firmware/11-pcan-usb-recognized.png)

</details>

</TabItem>



</Tabs>







<!-- ### 3.写入电机id

:::tip 成品用户请跳过本步骤
:::

使用螺丝刀将所有电机的线拆下，单独将一个电机接入usb to can模块。

执行下面命令来扫描电机是否命中,id出厂可能是127，

```bash
motorbridge-cli scan --vendor robstride --channel can0 --start-id 126 --end-id 127 --timeout-ms 300
```

确认电机当前 ID 后，执行修改命令（注意，不要同时接入多个电机，会导致全部写入）：

```bash
# 示例：将 ID 127 改为 5
motorbridge-cli id-set --vendor robstride --channel can0 --motor-id 127 --new-motor-id 5
```

重复上述步骤，直到所有的电机id都成功写入，随后将所有电机线插上，执行下面命令来最终确认，如果hit 7颗电机，则成功了。

```bash
motorbridge-cli scan --vendor robstride --channel can0 --start-id 1 --end-id 7 --timeout-ms 300
``` -->


</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">7</span>
<div className="rebot-step-content">
      <h4>使用 MotorBridge Gateway 写入零点和调试</h4>
      <p className="rebot-step-label">第 7 步</p>

#### 电机复位前须知

在进行电机参数配置前，请留意以下准备事项与安全规范：

- 自备2个工装夹具（尺寸≥3英寸）以及一台48V、XT30输出开关电源（请选用正规品牌产品，严禁使用劣质电源）。
- 调试与操作过程中，请保持至少1米安全距离。
- 禁止电机热插拔；插拔XT30 2+2接口前必须断开电源。
- 禁止电机超载、超速运行；设备启动前检查线路接线与紧固件；请勿在潮湿、高温、多尘环境下使用。
- 需设置合理的程序参数与急停功能，防止设备失控。
- **请严格遵守以上规范。因违规操作、人为失误造成的一切风险与损失，卖家不承担任何责任。**


#### 写入零点和调试

在浏览器中打开地址 [motorbridge-studio（点击跳转）](https://motorbridge.github.io/motorbridge-studio/)，打开网页后点击帮助选项，根据你的操作系统与所用驱动板复制对应指令，核对 IP 地址与端口号后，在终端中按下回车运行。
优先尝试

```bash
motorbridge-gateway --bind 127.0.0.1:9002  
```


**macOS：**

如果运行命令后提示找不到动态库，请根据 Mac 的硬件架构和 Homebrew 安装路径，使用对应的命令。

这两条命令的核心区别在于搜索动态依赖库的目录不同，这直接对应了 macOS 下 Apple Silicon（M 系列芯片）与 Intel 芯片的 Homebrew 默认安装路径差异。

| 命令 | 库搜索路径 | 对应的硬件架构与环境 |
| --- | --- | --- |
| `DYLD_FALLBACK_LIBRARY_PATH=/opt/homebrew/lib motorbridge-gateway --bind 127.0.0.1:9002` | `/opt/homebrew/lib` | **Apple Silicon（M1/M2/M3/M4 系列芯片）**：原生 ARM64 架构下，Homebrew 安装的软件和动态库所在目录。 |
| `DYLD_FALLBACK_LIBRARY_PATH=/usr/local/lib motorbridge-gateway --bind 127.0.0.1:9002` | `/usr/local/lib` | **Intel（x86_64）芯片**，或在 Apple Silicon 上通过 Rosetta 2 模拟运行的 x86_64 环境。 |

#### 写入电机控制参数

:::warning 首次使用时请完成参数初始化

reBot Arm B601-RS 的大多数示例使用 MIT 模式运行。

原生 Position（`pos_vel`）模式会直接使用位置环增益 `loc_kp` 和最大速度 `vel_max`，其运动效果也与速度环增益 `spd_kp`、加速度参数 `acc_rad` 有关。如果未初始化 reBot Arm B601-RS 的推荐参数，或各关节保存的参数不一致，使用位置模式时可能出现响应、速度或加减速效果异常。
:::
请先在 [motorbridge-studio](https://motorbridge.github.io/motorbridge-studio/) 的“机械臂型号”中选择 `rebot-arm-robstride`，扫描并确认 1～7 号关节全部在线，并按照前文完成机械臂校零，然后再执行以下操作：

**默认电机参数模版**
1. 点击 **套用默认模板**，此操作会将参数写入电机。

<!-- <div align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/b601_rs_motorbridge_read_params.png" alt="读取 B601-RS 电机参数并套用默认模板" />
</div> -->

<!-- 2. 点击 **写入参数**，确认机械臂已安全支撑、周围无人员或障碍物，并在弹窗中确认写入。请勿在写入过程中断电或插拔电机线。 -->

<!-- <div align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/b601_rs_motorbridge_write_params.png" alt="确认写入 B601-RS 电机参数" />
</div> -->

2. 写入完成后，MotorBridge Studio 会自动回读参数。页面显示“写入后回读校验一致”或无异常警告即表示初始化成功。

**手动修改参数**

如果默认电机参数模板未能满足使用需求，请使用导出读取参数和写入参数功能。

1. 在机械臂零点校准完成后，点击读取参数，如读取成功，网页会下载 tsv 文件，该文件可以使用文本或表格打开，其内提供的参数与电机厂商提供的参数功能一致，将该文件修改后，再写入机械臂。

2. 如您正在寻求技术支持，请将该文件提供给工程师，更有助于工程师分析问题。

</div>
</section>

</div>

## 常见问题

<div className="rebot-rs-faq">


### 购买与选型

<details className="content-details">
<summary>reBot DM 和 RS 有什么区别？该怎么选？</summary>

两者都是 6 轴开源机械臂，核心差别在电机方案：**DM 版采用达妙（DM）准直驱电机，RS 版采用灵足（Robstride）行星减速电机**。官方定位 RS 为第二代方案，控制更稳、定位更准、负载略高；DM 版本用户多、资料生态成熟。选购建议：已经在用达妙生态、或需要兼容现有达妙代码/上位机，继续选 DM；追求更稳定控制和更高负载，选 RS。

</details>

<details className="content-details">
<summary>reBot 在哪里购买？</summary>

- reBot Arm B601-DM 套件：<ArmPurchaseButtons compact product="B601-DM" tmallUrl="https://e.tb.cn/h.RPhIHJUc4p9jhvI?tk=1WACg3iJ5lk" />
- reBot Arm B601-RS 套件：<ArmPurchaseButtons compact product="B601-RS" tmallUrl="https://e.tb.cn/h.RwJvpoc6dx5irCM?tk=cfZGgOx0guz" />
- [海外/美国用户（预售）](https://www.seeedstudio.com/reBot-Arm-B601-DM-Bundle.html)
- [官方开源仓库（含 BOM、图纸）](https://github.com/Seeed-Projects/reBot-DevArm)

</details>

<details className="content-details">
<summary>B601-DM 和 B601-RS 使用电池供电时需要注意什么？</summary>

使用电池供电时，仍需额外的稳压模块和相应的电路设计。泄放模块用于消耗电机制动时回馈的能量，不能替代稳压模块。请按型号选择 [B601-RS 泄放模块（48 V）](https://www.seeedstudio.com/Rebotic-Bleeder-Module-for-reBot-Arm-B601-RS-p-6987.html)或 [B601-DM 泄放模块（24 V）](https://www.seeedstudio.com/Rebotic-Power-Discharge-Module-for-reBot-Arm-B601-DM-p-6988.html)。接线方法见[连接泄放模块](#discharge-module)。

RS 泄放模块组装参考视频：

<div className="video-container">
  <iframe width="900" height="600" src="https://player.bilibili.com/player.html?bvid=BV116sF6GEpZ&autoplay=0&muted=1" title="reBot Arm B601-RS 泄放模块组装示意" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</details>

<details className="content-details">
<summary>reBot 推荐什么相机？腕部/顶部怎么装？</summary>

相机支持单目、Realsense和Orbbec的深度、双目相机，可以在这里 [打印相机支架](https://github.com/Seeed-Projects/reBot-DevArm/#-optional-hardware)

</details>

<details className="content-details">
<summary>reBot 用的电机具体是什么型号？</summary>

- B601-DM：达妙 **DM4310（24V）** 和 **DM4340P（24V）**（注意是 4340P，普通 4340 装不上）。
- B601-RS：灵足 **RS00 / RS06** 等型号，底部关节可换 **RS04**。
- 减速比等详细参数见各电机厂商手册（达妙/灵足官方文档）。

</details>

<details className="content-details">
<summary>底座尺寸是多少？怎么固定在桌面上？</summary>

底座尺寸和固定孔位见开源文件 [`01_BASE_Plate.step`](https://github.com/Seeed-Projects/reBot-DevArm/tree/main/hardware)。桌面固定推荐 6 寸 G 型夹；也可自行设计转接板固定在铝型材或移动平台上。

</details>

<details className="content-details">
<summary>小配件（导轨滚珠、英标转换头、相机连接件）去哪买？</summary>

- [夹爪导轨滚珠等标准件参数见 BOM](https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/reBot_B601_DM/readme_zh.md)
- 相机支架/连接件：官方提供 3D 打印文件，自行打印或找打印服务。

</details>

<details className="content-details">
<summary>柔性夹爪有卖吗？文件在哪？</summary>

官方柔性夹爪的打印件开源在 GitHub（[搜索 `softgripper`](https://github.com/Seeed-Projects/reBot-DevArm/#diy-soft-finger)）；RS 版柔性夹爪可找客服咨询购买。夹爪扭矩受限时可换柔性夹爪、力矩给大，兼顾速度与夹持稳定性。

</details>

<details className="content-details">
<summary>机械臂能换成别的末端（如智元灵巧手）吗？</summary>

可以，需要自行做转接：J6 末端给夹爪的线已集成 24V 供电和 CAN，智元 O10 等灵巧手供电与 CAN 是分开的，**加一块转接板把信号和电源合并**即可对接；注意核对供电电流和 CAN ID 是否冲突。

</details>

### 售后与 SN 码

<details className="content-details">
<summary>机械臂/驱动板坏了怎么申请售后？</summary>

联系淘宝店铺客服（矽递科技Seeed Studio 天猫店）走售后流程；群内可 @官方技术支持（如小小应用工程师）先做故障定位。售后通常需要你提供 **SN 码**：位置在机械臂底座或包装盒上，拍照发给客服即可。驱动板、舵机等人为损坏或超保情况可能需付费维修。

</details>

<details className="content-details">
<summary>收到货少发/漏发了配件怎么办？</summary>

先核对 BOM 清单，确认缺失后联系淘宝客服补发（如电源、垫片、螺丝、支架等均有补发记录）。发货前建议拍摄开箱视频留证。

</details>

### 教程与资料

<details className="content-details">
<summary>官方的教程、wiki、视频合集在哪里？</summary>

- [DM 版上手 Wiki](/cn/rebot_b601_dm_getting_started/)
- [RS 版上手 Wiki](/cn/rebot_b601_rs_getting_started/)
- [RS 版 LeRobot 教程](/cn/rebot_arm_b601_rs_lerobot/)
- [GitHub 主仓库（BOM/图纸/SDK/教程索引）](https://github.com/Seeed-Projects/reBot-DevArm)
[40章节从0开始的手把手课程](/cn/robotics/rebot_physical_ai_course_introduction/)
[手把手带你复现论文理论+实践](/cn/robotics/rebot_physical_ai_course_introduction/) 
[reBot 仿真体验页面](https://seeed-projects.github.io/reBot_RS_Sim/) 
[无码化体验的 SenseCraft 平台教程](/cn/sensecraft_robotics/)
- **B 站视频课**：[组装](https://b23.tv/MkMnfqN) · [ID 写入与零点校准](https://b23.tv/ApfFH0X) · [校准及上手](https://b23.tv/FMvvQRI)
- [视觉抓取 Demo 教程](/cn/rebot_arm_b601_dm_grasping_demo/)
- [Pinocchio/Meshcat 仿真](/cn/rebot_arm_b601_dm_pinocchio_meshcat/)

</details>

<details className="content-details">
<summary>组装需要准备哪些工具？</summary>

内六角扳手、十字螺丝刀、剪刀；最后接 USB-CAN 时需一把小一字螺丝刀。建议备一套精密电动螺丝刀。打印件材质推荐 **PLA+，填充 15%**（夹爪等受力件可提高填充）。

</details>

<details className="content-details">
<summary>机械臂的 URDF / 三维模型 / STEP 文件在哪？</summary>

- [RS URDF](https://github.com/Seeed-Projects/reBotArm_control_py/tree/main/urdf/RS/urdf)
- [RS 模型/图纸说明](https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/reBot_B601_RS/README_zh.md)
- [DM 3D 打印件](https://github.com/Seeed-Projects/reBot-DevArm/tree/main/hardware/reBot_B601_DM/3D_Printed_Parts)
- [第三方实时控制库（含 IK）](https://github.com/xensedyl/rebotarm_control_rt)

</details>

<details className="content-details">
<summary>想用 LeRobot 跑 reBot，支持吗？</summary>

支持。现在 reBot 601 已直接使用 LeRobot 官方接口（`rebot_b601_follower`），安装官方 LeRobot 后即可校准、遥操作、采集与训练；RS 版适配跟进中，参考 RS 的 LeRobot 教程页。

</details>

<details className="content-details">
<summary>想用 reBot 跑 VLA（如 π0.5）可以吗？</summary>

可以，群内已有 B601-RS 跑 VLA 的实践，推荐 π0.5 或 LeRobot 支持的主流策略；摄像头建议一个腕部 + 一个全局视角，具体见 RS LeRobot wiki 页面。

</details>

<details className="content-details">
<summary>如何删除已采集的某条数据集 episode？</summary>

使用 lerobot-edit-dataset 工具：
`lerobot-edit-dataset --repo_id rebot_b601/grab_cube_v1 --operation.type delete_episodes --operation.episode_indices "要删除的序号"`。

</details>

<details className="content-details">
<summary>官网/文档打不开或找不到页面怎么办？</summary>

优先看 wiki 的 FAQ 章节（DM getting started 页底部）；[motorbridge 相关文档](https://motorbridge.github.io/motorbridge-studio/)。若页面失效，可在群里反馈，官方会更新。

</details>

### 组装与硬件

<details className="content-details">
<summary>组装顺序有什么建议？能装一半先测试吗？</summary>

建议**分模块逐步测试**：底座装好后先测底座电机转动，再继续往上装；舵机/电机 ID 写入和零点校准要在正式固定前完成，否则返工麻烦。跟着 B 站组装视频逐课走，官方推荐先校准舵机再组装（线材还没被压住，更容易操作）。

</details>

<details className="content-details">
<summary>校准/ID 写入的流程是什么？</summary>

DM 版：用 **motorbridge 网页端**连接 USB-CAN → 使能电机 → 写入零点/校准（关节 1 未归零时先检查使能是否成功、1 号电机是否绿灯）；也可用达妙官方 DM-Tools 上位机（Windows/Linux）。RS 版：见 [/cn/rebot_b601_rs_getting_started/](/cn/rebot_b601_rs_getting_started/) 第 4 节"写入零点和调试"。回零位时有轻微响声/UI 显示异常属已知问题，不影响使用。

</details>

<details className="content-details">
<summary>机械臂和电脑之间怎么连线？线材型号？</summary>

- DM 版：机械臂 → USB2CAN/FDCAN 模块 → 电脑 USB。CAN 线为 **GH 1.25** 端子。
- CAN 模块需注意终端电阻 120Ω 拨码位置；PCAN 驱动安装教程在 wiki 内。
- 官方套件附带的线材与驱动板用于单电机调试（灵足上位机/改寄存器参数），日常使用不需要单独接。

</details>

<details className="content-details">
<summary>机器人的电机需要多大扭矩？安全扭矩是多少？</summary>

参考电机额定扭矩即可（DM4340 约 3Nm 量级，具体以厂商手册为准）4 号关节末端负载不大，原装电机够用；长时间超载会触发电机过温/过载保护。

</details>

<details className="content-details">
<summary>电机方向反了 / ID 重复 / 电机不响应怎么处理？</summary>

- 方向反：用 DM-Tools（达妙）或灵足上位机修改电机方向参数。
- ID 冲突（如报 `Missing motor IDs`、1 号变 6 号）：重新用调试工具逐个扫描并改写 ID。
- J3/J4 等关节不响应：先检查对应线束是否松动/接触不良（DM 版常见 4-5 号电机连接线问题），再排查驱动板。

</details>

<details className="content-details">
<summary>夹爪上电后超出限位、一直全开或角度异常怎么办？</summary>

夹爪掉出过限位后需要**重新调零**：断电，将夹爪摆到闭合中位，再上电重新执行零点写入。若网页端只能识别部分关节，先确认 CAN 通信和供电正常。

</details>

<details className="content-details">
<summary>增加/更换电器件：泄放模块、相机支架、腕部支架通用吗？</summary>

两款机械臂的[泄放模块](#discharge-module)不通用。B601-RS 使用 48 V 版本，B601-DM 使用 24 V 版本。

32×32 UVC 腕部相机支架 DM/RS 通用；RS 与 DM 的 3D 打印件大部分通用但电机侧不通用（灵足 vs 达妙）。Gemini 相机支架需联系客服补发对应型号支架。

</details>

### 软件与环境

<details className="content-details">
<summary>需要什么系统？Windows 能用吗？</summary>

**LeRobot 遥操作/采集/训练强烈建议 Ubuntu（20.04/22.04）**；Windows 仅适合调试（DM-Tools 上位机）和部分校准场景，问题较多。不建议用虚拟机/WSL 跑真机（USB 透传和实时性都有坑）。Mac 可跑控制脚本，但 ROS2/Jazzy 建议 Docker 方案并做好网络映射。

</details>

<details className="content-details">
<summary>Python 环境怎么配？装什么依赖？</summary>

按 LeRobot 官方文档创建 conda 环境（Python 3.10），安装对应版本 PyTorch（需与 CUDA 匹配）；DM 版还需 motorbridge 及其驱动。Jetson 设备用 SDK Manager 烧录对应 JetPack 与 PyTorch 即可。遇到环境问题，把完整报错发给 AI/群里排查，比盲试快。

</details>

<details className="content-details">
<summary>可以用云 GPU 训练吗？</summary>

可以。官方推荐 [SenseCraft Robotics 平台](https://sensecraft.seeed.cc/zh/robotics)（新用户送积分，可直接跑 ACT）；也可用 AutoDL、Featurize 等租用平台，按小时计费。

</details>

<details className="content-details">
<summary>训练机械臂需要什么电脑配置？</summary>

Ubuntu 系统 + NVIDIA 显卡（建议 RTX 3080 及以上，6GB 显存起步可跑 ACT）；训练时不要用虚拟机。显存越大越从容，π0.5 等大模型需要 24GB+。

</details>

### 通信与控制

<details className="content-details">
<summary>reBot 支持 ROS2 吗？控制频率多少？</summary>

支持：[官方 ROS2 控制器](https://github.com/Seeed-Projects/ReBotArmController_ROS2) 与 [Python SDK](https://github.com/Seeed-Projects/ReBotArm_control_py)。LeRobot 下实测控制频率约 70Hz，受图像传输、leader 臂速率等因素影响。

</details>

<details className="content-details">
<summary>能实现阻抗控制/导纳控制吗？</summary>

rebot 目前官方示例以位置/速度/力矩（MIT）模式为主，笛卡尔空间阻抗控制尚未内置；做力控/柔顺控制需自行开发，导纳/阻抗控制一般需要加装力传感器。DM 电机支持 MIT 模式，可在代码层面做力矩控制。

</details>

<details className="content-details">
<summary>达妙调试工具在哪下载？支持 Linux 吗？</summary>

DM-Tools 上位机（Windows/Linux 版）从达妙官方渠道获取；Ubuntu 下可用 motorbridge 网页端替代。USB-CAN 模块闪红灯属正常状态，以能否扫描到电机为准。

</details>

<details className="content-details">
<summary>可以用 VR / 手柄遥操作吗？</summary>

可以。群内已有 VR 遥操作 rebot 的实践（掉力矩问题可通过固件/参数改善）；也可用两个 reBot 做主从（一个当 leader），或参考开源手柄控制项目。

</details>

### 训练与部署

<details className="content-details">
<summary>采集数据、训练策略的完整流程是什么？</summary>

遥操作示教采集 → 数据集整理（LeRobot 格式）→ 训练 ACT/π0.5 等策略 → 部署推理。可参考 RS LeRobot 教程页与 SenseCraft Robotics 平台文档；ACT 简单任务一般 4 万步左右、数据 50 组以上效果明显。

</details>

<details className="content-details">
<summary>双臂 ACT 怎么复现？</summary>

参考官方双 SO-ARM 训练教程（reBot 同理）：[/cn/lerobot_double_arm_so_arm_training/](/cn/lerobot_double_arm_so_arm_training/) 。需要两套主从臂、足够的数据量与 GPU 资源。

</details>

### 故障排查

<details className="content-details">
<summary>机械臂运动到目标位置后抖动/异响怎么办？</summary>

- 抖动：降低 KP（如 KP=50、KD=4）或套用官方默认参数模板；轨迹规划速度适当提高反而更平滑。
- 异响：区分电机定子正常声与结构件干涉；J3 噪音偏大先拍视频听声判断，必要时联系售后。
- 上电"哒"的一声继电器响属正常；电源保险丝一般不会跳。

</details>

<details className="content-details">
<summary>通信突然中断、"connection error"、电机失能怎么办？</summary>

依次排查：USB/ CAN 线是否松动（DM 版 4-5 号电机连接线是高发点）→ 是否 USB HUB 供电/带宽不足（相机不要接扩展坞）→ 驱动是否安装（PCAN/PCAN 驱动）→ 电源电压是否跌落。故障复现时拍视频/截图报给官方技术支持。

</details>

</div>

</div>
