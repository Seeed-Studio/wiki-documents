---
description: Seeed Physical AI 初級コース第 6 章 — reBot Arm の組み立て、電源の組み立て、アームの配線、そして初回の電源投入を行います。
title: 第 6 章 - 組み立て、電源、および初回の電源投入
hide_title: true
keywords:
  - reBot
  - Robotic Arm
  - Assembly
  - Power Supply
  - Wiring
  - Course
image: https://raw.githubusercontent.com/Seeed-Projects/reBot-DevArm/main/media/v1.0.png
slug: /robotics/rebot_physical_ai_course_chapter_6
displayed_sidebar: RebotCourseSidebar
translation:
  skip: [zh-CN]
last_update:
  date: 2026-09-17
  author: ZhuYaoHui
createdAt: '2026-09-17'
updatedAt: '2026-09-28'
url: https://wiki.seeedstudio.com/ja/robotics/rebot_physical_ai_course_chapter_6/
---

import '/src/css/rebot-wiki-style.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<div className="rebot-page rebot-course">

<section className="doc-hero doc-hero--single">
  <div>
    <span className="eyebrow">ステージ 2 · 第6章</span>
    <h1>組み立て、電源、および初回の電源投入</h1>
    <p>使用する B601 の版に合わせて組み立てと配線を行い、初回電源投入の前に電源要件を確認します。</p>
    <div className="hero-actions">
      <a href="#overview">章の概要</a>
      <a href="#wiring">配線</a>
    </div>
  </div>
</section>

<a id="overview"></a>
<a id="assembly"></a>

## 6.1 ロボットアームの組み立て

<Tabs groupId="rebot-course-arm-version">
<TabItem value="dm" label="B601-DM">

<div className="video-container">
  <iframe src="https://www.youtube.com/embed/rfTQoFCfnMc" title="reBot DM Robotic Arm Assembly" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</TabItem>

<TabItem value="rs" label="B601-RS">

<div className="video-container">
  <iframe src="https://www.youtube.com/embed/Bv60NPO0TRo" title="reBot RS Robotic Arm Assembly" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</TabItem>
</Tabs>

<a id="power-supply-assembly"></a>

## 6.2 電源の組み立て

<Tabs groupId="rebot-course-arm-version">
<TabItem value="dm" label="B601-DM">

<div className="video-container">
  <iframe src="https://www.youtube.com/embed/DHFA2UfQzUo" title="reBot DM Power Supply Assembly" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</TabItem>

<TabItem value="rs" label="B601-RS">

<div className="video-container">
  <iframe src="https://www.youtube.com/embed/5GitUWT9gx0" title="reBot RS Power Supply Assembly" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</TabItem>
</Tabs>

<a id="wiring"></a>
<a id="rebot-dm-wiring"></a>
<a id="rebot-rs-wiring"></a>

## 6.3 ロボットアームの配線

<Tabs groupId="rebot-course-arm-version">
<TabItem value="dm" label="B601-DM">

<div className="video-container">
  <iframe src="https://www.youtube.com/embed/vVxCOfu5ZCE" title="reBot DM Robotic Arm Wiring" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

**1. ロボットアームをアダプタボードに接続します。**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-01.jpg" alt="Connect the robotic arm to the adapter board" />
</div>

**2. 電源接続：XT60 から XT30 ケーブル。**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-02.jpg" alt="Power supply connection: XT60 to XT30 cable" />
</div>

**3. XT60 から XT30 ケーブルをアダプタボードに接続します。**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-03.jpg" alt="Connect the XT60 to XT30 cable to the adapter board" />
</div>

**4. USB2CAN を GH1.25 2 ピンに接続します。**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-04.jpg" alt="Connect USB2CAN to GH1.25 2-pin" />
</div>

**5. GH1.25 2 ピンケーブルのもう一方の端をアダプタボードに接続します。**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-05.jpg" alt="Connect the other end of the GH1.25 2-pin cable to the adapter board" />
</div>

**6. USB2CAN を Type-C データケーブルでコンピュータに接続します。**

:::warning
モーター 1 とモーター 2 は必ず相互に接続されている必要があります。
:::

</TabItem>

<TabItem value="rs" label="B601-RS">

<div className="video-container">
  <iframe src="https://www.youtube.com/embed/llSa6qn3yrY" title="reBot RS Robotic Arm Wiring" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

**1. ロボットアームをアダプタボードに接続します。**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-06.jpg" alt="Connect the robotic arm to the adapter board" />
</div>

**2. 電源接続：XT60 から XT30 ケーブル。**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-07.jpg" alt="Power supply connection: XT60 to XT30 cable" />
</div>

**3. XT60 から XT30 ケーブルをアダプタボードに接続します。**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-08.jpg" alt="Connect the XT60 to XT30 cable to the adapter board" />
</div>

**4. CANable を GH1.25 2 ピンケーブルに接続します。**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-09.jpg" alt="Connect CANable to GH1.25 2-pin cable" />
</div>

**5. GH1.25 2 ピンケーブルのもう一方の端をアダプタボードに接続します。**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-10.jpg" alt="Connect the other end of the GH1.25 2-pin cable to the adapter board" />
</div>

**6. CANable をコンピュータに接続します。**

:::warning
モーター 1 とモーター 2 は必ず相互に接続されている必要があります。
:::

</TabItem>
</Tabs>
<a id="power-requirements"></a>

## 6.4 ロボットアームの電源要件

reBot DM の電源要件は 24V、reBot RS の電源要件は 48V です。

以下に、推奨する電源の使用手順を示します。

:::danger 電圧セレクタを正しく設定してください！
家庭用電源電圧が 220V の場合は、電源側面の DIP スイッチを 230V に設定してください。家庭用電源電圧が 110V の場合は、電源の DIP スイッチを 115V に設定してください。
:::

<div className="course-comparison">

<div className="image-frame">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-11.png" alt="Power supply DIP switch 220V" />
  <p>220 V 入力 · 230 V 設定</p>
</div>

<div className="image-frame">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-12.png" alt="Power supply DIP switch 110V" />
  <p>110 V 入力 · 115 V 設定</p>
</div>

</div>

<a id="power"></a>

## 6.5 ロボットアームの電源投入

reBot DM ロボットアームでは、すべての関節のランプが点灯して赤色になり、この時点でロボットアームは無効状態になっています。

reBot RS ロボットアームは、電源が入っていないときと見た目は変わらず、モーターとの通信によってのみ状態を判別できます。

</div>
