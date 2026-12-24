---
description: "Seeed 具身智能入门课程第 3 章。按课程阶段查找所需的主控、机械臂、相机和支架。"
title: 第 3 章 - 后续课程需要的硬件选择
hide_title: true
keywords:
  - reBot
  - 机械臂
  - 具身智能
  - 课程
image: https://raw.githubusercontent.com/Seeed-Projects/reBot-DevArm/main/media/v1.0.png
slug: /robotics/rebot_physical_ai_course_chapter_3
displayed_sidebar: RebotCourseSidebar
translation:
  skip: [zh-CN]
last_update:
  date: 2026-10-09
  author: Seeed Studio Robotics Team
createdAt: '2026-10-09'
updatedAt: '2026-10-09'
url: https://wiki.seeedstudio.com/cn/robotics/rebot_physical_ai_course_chapter_3/
---

import '/src/css/rebot-wiki-style.css';

<div className="rebot-page rebot-course">

<section className="doc-hero doc-hero--single">
  <div>
    <span className="eyebrow">第 1 阶段 · 第 3 章</span>
    <h1>后续课程需要的硬件选择</h1>
    <p>按计划完成的课程阶段选择主控，再准备相应的机械臂、相机和支架。</p>
    <div className="hero-actions">
      <a href="#overview">主控设备</a>
      <a href="#hardware-by-stage">各阶段硬件</a>
    </div>
  </div>
</section>

<a id="overview"></a>

## 主控设备 {#31-后续课程需要的硬件选择}

课程需要一台主控运行代码和部署算法。按下表选择设备，使用台式机或笔记本时建议原生安装 Ubuntu。macOS 和 Raspberry Pi 可按各章的环境要求使用。课程实操不建议使用 Windows、WSL 或虚拟机中的 Ubuntu。

| 主控设备 | 购买链接 | 数量 | 配置 | 适用阶段 |
| --- | --- | :---: | --- | --- |
| 台式机或笔记本 | — | 1 | 原生 Ubuntu 22.04，GeForce RTX 4080 或更高型号，显存至少 12 GB，内存至少 16 GB。第八阶段需要至少 32 GB 内存。 | 第二至第八阶段 |
| Jetson Orin Nano Super 8G | [Jetson Orin Nano Super 8 GB](https://detail.tmall.com/item.htm?abbucket=14&id=712054933688&mi_id=0000b4o7-mmwtJhlvCEhSP4viA7xIJPisw8IuibhHvzfMNs&rn=79312731d60820183c59a45a12571cae&skuId=6114111210073&spm=a1z10.5-b.w4011-22390330418.113.43ae1734XfPvdN) | 1 | — | 第二、五、六、七阶段 |
| reComputer Robotics J4012 |  | 1 | — | 第二、三、五、六、七阶段 |
| NVIDIA Jetson AGX Thor 128G | [NVIDIA Jetson AGX Thor 128 GB](https://detail.tmall.com/item.htm?abbucket=14&id=957845742837&mi_id=0000pv-h8DvXhmbEW2jrasWWe-BhFP2E5HGxD4KpP2RKKpE&rn=79312731d60820183c59a45a12571cae&skuId=6281653119238&spm=a1z10.5-b.w4011-22390330418.169.43ae1734XfPvdN) | 1 | — | 第二至第七阶段 |

## 各阶段硬件 {#hardware-by-stage}

### 第二阶段 · 机械臂硬件与基础控制 {#stage-2}

准备 **1 台 reBot Arm B601**，DM 和 RS 二选一。

| 型号 | 购买链接 |
| --- | --- |
| reBot Arm B601 DM | [reBot Arm B601 DM 套装（含电源和木工夹）][b601-dm] |
| reBot Arm B601 RS | [reBot Arm B601 RS 套装（含电源和木工夹）][b601-rs] |

也可以购买散件，按 Seeed Studio 的组装教程自行装配。需要自配电源时，可选用符合机械臂供电要求的正品明纬电源。

<a id="stage-3"></a>

### 第三阶段 · 模仿学习与 LeRobot

| 硬件 | 购买链接 | 数量 |
| --- | --- | :---: |
| [reBot Arm B601](#stage-2) | DM / RS 二选一 | 1 |
| reBot Arm 102 主臂（Leader） | [reBot Arm 102 主臂套装（含电源）][leader-arm] | 1 |
| 720P 单目腕部相机 | [OV9732 100° USB 相机][wrist-camera] | 1 |
| 俯视相机 | [ET-S231 90°][overhead-camera-90] · [ET-S231 120°][overhead-camera-120]（二选一） | 1 |
| 腕部相机支架 | [UVC32 USB 相机支架][uvc-mount] | 1 |
| 第三视角数采摄像头 | [第三视角数采摄像头][third-person-camera] | 1 |

<a id="stage-4"></a>

### 第四阶段 · VLA 与 Isaac GR00T

使用与第三阶段相同的硬件，已有设备可以复用。

| 硬件 | 购买链接 | 数量 |
| --- | --- | :---: |
| [reBot Arm B601](#stage-2) | DM / RS 二选一 | 1 |
| reBot Arm 102 主臂（Leader） | [reBot Arm 102 主臂套装（含电源）][leader-arm] | 1 |
| 720P 单目腕部相机 | [OV9732 100° USB 相机][wrist-camera] | 1 |
| 俯视相机 | [ET-S231 90°][overhead-camera-90] · [ET-S231 120°][overhead-camera-120]（二选一） | 1 |
| 腕部相机支架 | [UVC32 USB 相机支架][uvc-mount] | 1 |
| 第三视角数采摄像头 | [第三视角数采摄像头][third-person-camera] | 1 |

<a id="stage-5"></a>

### 第五阶段 · 机械臂数学与运动控制

准备 1 台 [reBot Arm B601](#stage-2)，DM 和 RS 二选一。

<a id="stage-6"></a>

### 第六阶段 · 机械臂视觉与自主抓取

准备 1 台 [reBot Arm B601](#stage-2)，并按实验需要选择 **1 款深度相机** 和[适配的腕部支架](#camera-mounts)。[查看官方相机选型对照表][camera-guide]

| 深度相机 | 购买链接 | 选型说明 |
| --- | --- | --- |
| Orbbec Gemini 2 |  | 自主视觉抓取教程提供 SDK 安装说明 |
| Orbbec Gemini 335Lg |  | 对比项，腕部跟随网页暂未提供此型号的选项 |
| Orbbec Gemini 336 |  | 腕部跟随教程已列出 |
| Orbbec Gemini 305 |  | 适合腕部近距离深度感知 |
| RealSense D435i |  | 自主视觉抓取教程提供 SDK 安装说明 |
| RealSense D405 |  | 自主视觉抓取教程提供 SDK 安装说明 |

<a id="stage-7"></a>

### 第七阶段 · ROS 2 与机器人系统集成

准备 1 台 [reBot Arm B601](#stage-2)，DM 和 RS 二选一。

<a id="stage-8"></a>

### 第八阶段 · MuJoCo 与 Isaac Sim 机械臂仿真

使用原生 Ubuntu 22.04 主机，配备至少 32 GB 内存和 GeForce RTX 4080 或更高型号的显卡。虚拟现实同步环节需要 1 台 [reBot Arm B601](#stage-2)，DM 和 RS 二选一。

## 语音交互配件 {#voice-accessories}

第 30 章使用 [B601 DM](#stage-2)。以下配件按实际已有设备准备。

| 配件 | 规格 | 购买链接 |
| --- | --- | --- |
| 麦克风阵列 | reSpeaker XVF3800 |  |
| 木工夹 | 3 英寸或更大 |  |
| 电源 | 24 V / 15 A，XT30 接头 |  |

## 腕部相机支架 {#camera-mounts}

按相机型号选购 1 个适配支架。深度相机支架也可参考官方模型自行打印。[查看深度相机支架适配说明][mount-guide]

| 支架型号 | 购买链接 |
| --- | --- |
| UVC32 USB 相机支架 | [UVC32 USB 相机支架][uvc-mount] |
| D435i / Gemini 2 深度相机支架 | [D435i / Gemini 2 深度相机支架][d435i-gemini-2-mount] |
| D405 / Gemini 305 深度相机支架 | [D405 / Gemini 305 深度相机支架][d405-gemini-305-mount] |

</div>

[b601-dm]: https://detail.tmall.com/item.htm?abbucket=14&id=1042412233386&pisk=hfB-eJgryJp7dpE0kCCZSVvHso4GO9xBAMSEAU9WrvHdSNMoK34UpwLAfQqP-wfvJZ_vPTVy-v3dlMmkO9YhpLJedubwHPmyhH-INJYBNKN2IpvYSR2GDjMMkoI3zPDG0hK6d3TWPIZvjHmWdBTCcoKBx4TBPwsbDH8XVetBREsXqHcSRwO5cntpf3tBOUTXl3-Mde_BdoIXuHpBRw9QDi_myQZrrVRZdRLqSbSWkAIVHCgMWgLjdP622R86OGGp7T_cATXygfN9LifOJ6_UsjJRA_9Wjgy-Hds5iHzFKoGQT151j1D_OTU1eOCdg4MFLWfcFtAZPkXzI61P7swqa_WdAisVljZYIJfhiTdZ3PBfZ_JwUKesDz1vPsAhnW4zLlPW0_z8BPiDyhp2DFqJ2XleOn-vSoExTXRW0nLg2blETBtV.&rn=b08f608734893daceae119d7e15a5f39&skuId=6279331210830&spm=a1z10.5-b.w4011-22390330418.66.1f361734SN96R4
[b601-rs]: https://detail.tmall.com/item.htm?id=1057521963559&mi_id=0000imeIjhpKDZdu49iPtVWxDlQuAcxVHBEvjZD2UnNLjR0&pvid=1f98b90c-adc6-4c22-adea-910f3f775b57&scm=1007.40986.467924.0&skuId=6109896221288&spm=a21bo.jianhua/a.201876.d1.5af92a89ZRjmSa&utparam=%7B%22item_ctr%22:0.27939850091934204,%22x_object_type%22:%22item%22,%22matchType%22:%22td%22,%22item_price%22:%22569%22,%22item_cvr%22:0.000447690486907959,%22umpCalled%22:true,%22pc_ctr%22:0.1364380121231079,%22pc_scene%22:%2220001%22,%22userId%22:3453758585,%22ab_info%22:%2230986#467924#0_30986#528214#58507_30986#527892#58418_30986#537217#60408_30986#521582#57267_30986#526067#58189_30986#533297#59487_30986#524391#57910_30986#530923#59037_30986#532805#59017_30986#528109#58485_30986#545020#62063_30986#537488#60469_30986#546628#62403_30986#537987#60586_30986#547837#62654_30986#538037#60595%22,%22tpp_buckets%22:%2230986#467924#0_30986#528214#58507_30986#527892#58418_30986#537217#60408_30986#521582#57267_30986#526067#58189_30986#533297#59487_30986#524391#57910_30986#530923#59037_30986#532805#59017_30986#528109#58485_30986#545020#62063_30986#537488#60469_30986#546628#62403_30986#537987#60586_30986#547837#62654_30986#538037#60595%22,%22aplus_abtest%22:%22bdbc9f9e3cb39711320f185381346de6%22,%22isLogin%22:true,%22abid%22:%22528214_527892_537217_521582_526067_533297_524391_530923_532805_528109_545020_537488_546628_537987_547837_538037%22,%22pc_pvid%22:%221f98b90c-adc6-4c22-adea-910f3f775b57%22,%22isWeekLogin%22:false,%22pc_alg_score%22:8.213470471312,%22rn%22:0,%22item_ecpm%22:0,%22ump_price%22:%22569%22,%22isXClose%22:false,%22x_object_id%22:1057521963559%7D&xxc=home_recommend
[leader-arm]: https://detail.tmall.com/item.htm?id=1049936833505&mi_id=0000deS0kaEXxZ9O6WXy0cSAEHEHfnKrWbWirotbP9Xhjxs&skuId=6284021463060&spm=a21xtw.29978516.0.0&xxc=shop
[wrist-camera]: https://detail.tmall.com/item.htm?from=cart&id=877820346195&mi_id=0000p5vdRFGsNKRChPdgC6mqV2E_WmyTKUr1qq5nGU-mRlE&skuId=6140217453105&spm=a1z0d.6639537%2F202410.item.d877820346195.478e7484DefTaz&upStreamPrice=11700&xxc=taobaoSearch
[overhead-camera-90]: https://detail.tmall.com/item.htm?from=cart&id=877820346195&mi_id=0000p5vdRFGsNKRChPdgC6mqV2E_WmyTKUr1qq5nGU-mRlE&skuId=6094545448199&spm=a1z0d.6639537%2F202410.item.d877820346195.478e7484DefTaz&upStreamPrice=11700&xxc=taobaoSearch
[overhead-camera-120]: https://detail.tmall.com/item.htm?from=cart&id=877820346195&mi_id=0000p5vdRFGsNKRChPdgC6mqV2E_WmyTKUr1qq5nGU-mRlE&skuId=6094545448200&spm=a1z0d.6639537%2F202410.item.d877820346195.478e7484DefTaz&upStreamPrice=11700&xxc=taobaoSearch
[uvc-mount]: https://detail.tmall.com/item.htm?abbucket=0&id=1108917429174&mi_id=0000sN9KqshuNTK2ryJETn_w8bB0-jWGekfCa5RThF0Wt7I&ns=1&skuId=6169553132321&spm=a21xtw.29978518.product_shelf.2.6a47262eKd9vTz&xxc=taobaoSearch
[third-person-camera]: https://detail.tmall.com/item.htm?abbucket=0&id=1085795231205&mi_id=0000NY_nID2HM02FpMksyTcBXubNRzkx0OSeG6Gfv41JDLQ&ns=1&skuId=6306688787968&spm=a21xtw.29978518.smart_flow.8.6a47262eCHFPRU&xxc=taobaoSearch
[camera-guide]: https://wiki.seeedstudio.com/cn/rebot_arm_b601_rs_camera_follow/#choose-your-camera
[mount-guide]: https://wiki.seeedstudio.com/cn/rebot_arm_b601_rs_camera_follow/#选择相机支架
[d435i-gemini-2-mount]: https://detail.tmall.com/item.htm?abbucket=0&id=1108917429174&mi_id=0000sN9KqshuNTK2ryJETn_w8bB0-jWGekfCa5RThF0Wt7I&ns=1&skuId=6169553132322&spm=a21xtw.29978518.product_shelf.2.6a47262eKd9vTz&xxc=taobaoSearch
[d405-gemini-305-mount]: https://detail.tmall.com/item.htm?abbucket=0&id=1108917429174&mi_id=0000sN9KqshuNTK2ryJETn_w8bB0-jWGekfCa5RThF0Wt7I&ns=1&skuId=6169553132323&spm=a21xtw.29978518.product_shelf.2.6a47262eKd9vTz&xxc=taobaoSearch
