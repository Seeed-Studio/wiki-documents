---
description: "Seeed 具身智能入门课程第二阶段：机械臂组装与基础控制第 6 章 — 组装、供电与首次上电：rebotDM的供电要求是24v，rebotRS的供电要求是48v。"
title: 第 6 章 - 组装、供电与首次上电
hide_title: true
keywords:
  - reBot
  - 机械臂
  - 具身智能
  - 课程
image: https://raw.githubusercontent.com/Seeed-Projects/reBot-DevArm/main/media/v1.0.png
slug: /robotics/rebot_physical_ai_course_chapter_6
displayed_sidebar: RebotCourseSidebar
translation:
  skip: [zh-CN]
last_update:
  date: 2026-10-09
  author: Seeed Studio Robotics Team
createdAt: '2026-10-09'
updatedAt: '2026-10-09'
url: https://wiki.seeedstudio.com/cn/robotics/rebot_physical_ai_course_chapter_6/
---

import '/src/css/rebot-wiki-style.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import 'katex/dist/katex.min.css';

<div className="rebot-page rebot-course">

<section className="doc-hero doc-hero--single">
  <div>
    <span className="eyebrow">第 2 阶段 · 第 6 章</span>
    <h1>组装、供电与首次上电</h1>
    <p>按 DM 或 RS 版本查看组装和接线步骤，核对电源要求后再进行首次上电。</p>
    <div className="hero-actions">
      <a href="#overview">本章内容</a>
      <a href="#course-topic">接线步骤</a>
    </div>
  </div>
</section>

<a id="overview"></a>

<a id="组装供电与首次上电"></a>

## 机械臂组装

<Tabs groupId="rebot-course-arm-version">
<TabItem value="dm" label="B601-DM">

<div className="video-container">
  <iframe src="https://www.youtube.com/embed/rfTQoFCfnMc" title="reBot DM 机械臂组装"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</TabItem>

<TabItem value="rs" label="B601-RS">

<div className="video-container">
  <iframe src="https://www.youtube.com/embed/Bv60NPO0TRo" title="reBot RS 机械臂组装"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</TabItem>
</Tabs>

## 电源组装

<Tabs groupId="rebot-course-arm-version">
<TabItem value="dm" label="B601-DM">

<div className="video-container">
  <iframe src="https://www.youtube.com/embed/DHFA2UfQzUo" title="reBot DM 电源组装"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</TabItem>

<TabItem value="rs" label="B601-RS">

<div className="video-container">
  <iframe src="https://www.youtube.com/embed/5GitUWT9gx0" title="reBot RS 电源组装"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>
<a id="course-topic"></a>

</TabItem>
</Tabs>

## 机械臂接线

<Tabs groupId="rebot-course-arm-version">
<TabItem value="dm" label="B601-DM">

<div className="video-container">
  <iframe src="https://www.youtube.com/embed/vVxCOfu5ZCE" title="reBot DM 机械臂接线"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>
**1. 机械臂连接转接板**

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1cn/chapter-6cn/ch06-01cn.jpg" alt="" />
</div>

**2. 电源连接 xt60转xt30线**

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1cn/chapter-6cn/ch06-02cn.jpg" alt="" />
</div>

**3. xt60转xt30线连接转接板**

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1cn/chapter-6cn/ch06-03cn.jpg" alt="" />
</div>

**4. usb2can连接gh1.25 2pin**

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1cn/chapter-6cn/ch06-04cn.jpg" alt="" />
</div>

**5. gh1.25 2pin另一端连接转接版**

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1cn/chapter-6cn/ch06-05cn.jpg" alt="" />
</div>

**6. usb2can通过typec数据线连接电脑即可**

:::warning

注意：
1、1号电机和2号电机之间要连接

:::

</TabItem>

<TabItem value="rs" label="B601-RS">

<div className="video-container">
  <iframe src="https://www.youtube.com/embed/llSa6qn3yrY" title="reBot RS 机械臂接线"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>
**1. 机械臂连接转接板**

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1cn/chapter-6cn/ch06-06cn.jpg" alt="" />
</div>

**2. 电源连接 xt60转xt30线**

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1cn/chapter-6cn/ch06-07cn.jpg" alt="" />
</div>

**3. xt60转xt30线连接转接板**

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1cn/chapter-6cn/ch06-08cn.jpg" alt="" />
</div>

**4. canable连接gh1.25 2pin线**

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1cn/chapter-6cn/ch06-09cn.jpg" alt="" />
</div>

**5. gh1.25 2pin线另一端连接转接版**

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1cn/chapter-6cn/ch06-10cn.jpg" alt="" />
</div>

**6. canable连接电脑即可**

:::warning

注意：
1、1号电机和2号电机之间要连接

:::

</TabItem>
</Tabs>

## 机械臂供电要求

rebotDM的供电要求是24v，rebotRS的供电要求是48v。

下面是我们推荐的电源使用说明。如果你的家庭电压是220V，请把电源侧面拨码调至230V，如果你的家庭电压是110V，请把你电源的拨码调至115V。

<div className="course-comparison">

<div className="image-frame">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1cn/chapter-6cn/ch06-11cn.jpg" alt="电源输入电压拨码示例 1" />
</div>

<div className="image-frame">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1cn/chapter-6cn/ch06-12cn.jpg" alt="电源输入电压拨码示例 2" />
</div>

</div>

## 机械臂上电

rebotDM机械臂的所有关节的灯都会亮起并变成红色，此时处于机械臂失能状态。

rebotRS机械臂跟断电的时候没什么区别，只能通过与电机通信来判断。

---

</div>
