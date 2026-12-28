---
title: reBot-RS 乒乓球
sidebar_label: reBot-RS 乒乓球
description: 使用 reBot Arm B601-RS 完成板球平衡、颠球和高吊球回击，从 MuJoCo 仿真到 Isaac Lab 训练与真机部署。
slug: /rebot_arm_b601_rs_ping_pong
image: https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/banner.png
keywords:
  - reBot Arm B601-RS
  - 乒乓球
  - RealSense D435i
  - MuJoCo
  - Isaac Lab
  - PPO
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import ArmPurchaseButtons from '@site/src/components/robotics/ArmPurchaseButtons';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import '/src/css/rebot-wiki-style.css';

<div className="text--center">
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/banner.png" width={800} alt="reBot Arm B601-RS 乒乓球项目" />
</div>

<ArmPurchaseButtons product="B601-RS" tmallUrl="https://detail.tmall.com/item.htm?id=1057521963559" />

在 MuJoCo 和 reBot Arm B601-RS 上复现板球平衡、颠球和高吊球回击。真机使用 3D 打印球拍和 RealSense D435i。

:::tip Agent 使用指南

先把项目克隆到本地，再用 Codex、Claude Code 或 Cursor 等编程 Agent 打开项目目录，让它按照 [`AGENTS.md`](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/AGENTS.md) 协助你复现本项目。

```bash
git clone https://github.com/Yakamoz-27/rebot-b601-pingpong.git
```

:::

<GitHubStarButton
  owner="Yakamoz-27"
  repo="rebot-b601-pingpong"
  fallbackCount={14}
  ariaLabel="在 GitHub 上为 rebot-b601-pingpong 点亮 Star"
/>

## 示例效果

### 网页仿真

点击拍面上方的圆圈放球，再点一次可换球。拖动场景旋转视角。

<div className="video-container" style={{height: 'clamp(380px, 64vh, 580px)', paddingBottom: 0}}>
  <iframe
    src="https://welt-liu.github.io/rebot-b601-pingpong/?lang=zh"
    title="reBot-RS 颠球交互仿真"
    loading="lazy"
    allowFullScreen
  />
</div>

<div className="text--center margin-bottom--md">
  <a className="rebot-simulation-launch" href="https://welt-liu.github.io/rebot-b601-pingpong/?lang=zh" target="_blank" rel="noopener noreferrer">在新标签页打开仿真 <span aria-hidden="true">↗</span></a>
</div>

<Tabs defaultValue="balance">

<TabItem value="balance" label="板球平衡">

<p className="text--center">
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/balance_real.png" width={760} loading="lazy" alt="板球平衡真机记录，展示球偏离中心的距离和拍面倾角随时间变化" />
</p>

把球放在拍面任意位置，或从拍面上方 10–30 cm 放球。机械臂倾斜拍面，让球滚回中心。[板球平衡复现步骤](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/demo1_ball_balance.md)

</TabItem>

<TabItem value="bounce" label="颠球">

<p className="text--center">
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/demo_bounce_mujoco.gif" width={760} loading="lazy" alt="MuJoCo 仿真中，机械臂连续将乒乓球颠到拍面上方" />
</p>

连续颠球至拍面上方约 20 cm。可将球放在拍面上起颠，或从拍面上方 10–45 cm 放球。[颠球复现与重新训练](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/demo2_ball_bounce.md)

</TabItem>

<TabItem value="rally" label="对打（优化中）">

<p className="text--center">
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/demo_return_mujoco.gif" width={760} loading="lazy" alt="MuJoCo 仿真以二倍慢速展示机械臂回击高吊球" />
</p>

从机械臂正前方 1.0–1.4 m 处抛出高吊球，机械臂从下方回击。建议用自己的相机标定结果训练对打策略。[对打复现步骤与相机要求](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/demo3_table_tennis.md)

</TabItem>

</Tabs>

## 准备工作

| 用途 | 环境要求 |
| --- | --- |
| MuJoCo 仿真 | Linux、Python 3.10 或 3.11，无需独立显卡 |
| Isaac Lab 训练 | NVIDIA RTX GPU、Isaac Sim 6.2、Isaac Lab 3.0 |
| 真机部署 | MuJoCo 的 Python 环境、B601-RS、USB-CAN、打印球拍、D435i |

| 配件 | 规格 | 用途 | 备注 |
| --- | --- | --- | --- |
| 机械臂 | reBot Arm B601-RS | 拆卸原装夹爪指尖，装配乒乓球拍 | |
| 主相机 | Intel RealSense D435i，90 fps 全局快门红外双目 | 跟踪球，标定时使用彩色图像。 | |
| 顶部相机 | 实测 USB 相机，参考规格 500 万像素、30 fps | 俯视拍面，用于标定和认球录制。 | 实测组合购买<br />[RGB USB 摄像头 720P](https://e.tb.cn/h.jH7DzSXkoKRZbpU?tk=dOfc6lTh9T0) + **[第三视角数据采集摄像头支架](https://e.tb.cn/h.jFtfSSq36h3P5Al?tk=JgUS6lTRfq6)**<br />Seeed Studio 商品图<span style={{display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem'}}><img src="https://media-cdn.seeedstudio.com/cdn-cgi/image/format%3Dauto%2Cwidth%3D828%2Cquality%3D75/media/catalog/product/1/0/100079619-gallery_img_1_1.png" width={96} height={72} loading="lazy" alt="Seeed Studio 720p USB 相机" /><img src="https://media-cdn.seeedstudio.com/cdn-cgi/image/format%3Dauto%2Cwidth%3D828%2Cquality%3D75/media/catalog/product/t/h/third_person_camera_mount.png" width={96} height={72} loading="lazy" alt="Seeed Studio 第三人称相机支架" /></span> |
| 腕部相机（可选） | 720p、30 fps 的 USB 相机 | 固定在拍面一侧，仅用于板球平衡。 | |
| 乒乓球 | 橙色 | 演示和相机外参标定。 | |
| 灯光 | 白光 LED，另用卤素灯或自然光照亮红外画面 | 灯具须避开相机视野。 | |
| 标定板（按需） | [A4 ChArUco 标定板](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/calibration/charuco_A4.pdf) | 用于标定顶部相机内参，按 100% 比例在纸上打印。 | |

### 打印文件

Ø150 mm 一体球拍建议用白色 PLA 打印，拍面朝下。将球拍装在两个 TCP 底座之间。[打印参数与装配步骤](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/README_zh.md)

<figure className="text--center">
  <a href="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/hardware/out/paddle_preview.png">
    <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/hardware/out/paddle_preview.png" width={800} loading="lazy" alt="球拍装配示意图，展示球拍、两个原装 TCP 底座和四套紧固件的安装位置及剖面" />
  </a>
  <figcaption>灰色为原装 TCP 底座，红色为紧固件。</figcaption>
</figure>

<Tabs defaultValue="balance">

<TabItem value="balance" label="板球平衡">

| 模型预览 | 打印文件 | 用途 |
| --- | --- | --- |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/paddle_tcp.png" width={168} loading="lazy" alt="白色一体球拍的底部加强筋和安装端" /> | [一体球拍 STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_tcp.stl) · [Bambu Lab A1 预切片 3MF](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_tcp_A1_PLA.3mf) | **必打。** 保留白色拍面，供相机识别。<br /><mark><strong>标准装配需要 4 颗 M2.5 × 12 内六角螺丝及配套螺母和平垫。</strong></mark><br />如改用自攻螺丝，底孔需与螺丝规格匹配，并先用试装小样验证固定强度。 |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/soft_gripper_base_DM.png" width={168} loading="lazy" alt="带三角加强筋的 TCP 底座" /> | [TCP 底座 STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/soft_gripper_base_DM.stl) | **必打。** 每台机械臂打印 2 个，推荐用 PETG。 |

</TabItem>

<TabItem value="bounce" label="颠球">

| 模型预览 | 打印文件 | 用途 |
| --- | --- | --- |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/paddle_tcp.png" width={168} loading="lazy" alt="白色一体球拍的底部加强筋和安装端" /> | [一体球拍 STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_tcp.stl) · [Bambu Lab A1 预切片 3MF](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_tcp_A1_PLA.3mf) | **必打。**<br /><mark><strong>标准装配需要 4 颗 M2.5 × 12 内六角螺丝及配套螺母和平垫。</strong></mark><br />如改用自攻螺丝，底孔需与螺丝规格匹配，并先用试装小样验证固定强度。 |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/soft_gripper_base_DM.png" width={168} loading="lazy" alt="带三角加强筋的 TCP 底座" /> | [TCP 底座 STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/soft_gripper_base_DM.stl) | **必打。** 每台机械臂打印 2 个，推荐用 PETG。 |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/face_sheet_D149_T0.8.png" width={168} loading="lazy" alt="直径 149 mm 的黑色圆形拍面贴片" /> | [拍面贴片 STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/face_sheet_D149_T0.8.stl) | **推荐。** 0.8 mm 厚的哑光黑 PLA 贴片，用于提高球与拍面的对比度。 |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/ball_probe_tcp.png" width={168} loading="lazy" alt="末端带球托的标定探针" /> | [标定探针 STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/ball_probe_tcp.stl) | **可选。** 固定标定球，也可把球贴在拍面中心。 |

</TabItem>

<TabItem value="rally" label="对打（优化中）">

| 模型预览 | 打印文件 | 用途 |
| --- | --- | --- |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/paddle_tcp.png" width={168} loading="lazy" alt="白色一体球拍的底部加强筋和安装端" /> | [一体球拍 STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_tcp.stl) · [Bambu Lab A1 预切片 3MF](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_tcp_A1_PLA.3mf) | **必打。**<br /><mark><strong>标准装配需要 4 颗 M2.5 × 12 内六角螺丝及配套螺母和平垫。</strong></mark><br />如改用自攻螺丝，底孔需与螺丝规格匹配，并先用试装小样验证固定强度。 |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/soft_gripper_base_DM.png" width={168} loading="lazy" alt="带三角加强筋的 TCP 底座" /> | [TCP 底座 STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/soft_gripper_base_DM.stl) | **必打。** 每台机械臂打印 2 个，推荐用 PETG。 |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/face_sheet_D149_T0.8.png" width={168} loading="lazy" alt="直径 149 mm 的黑色圆形拍面贴片" /> | [拍面贴片 STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/face_sheet_D149_T0.8.stl) | **推荐。** 0.8 mm 厚的哑光黑 PLA 贴片，用于提高球与拍面的对比度。 |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/ball_probe_tcp.png" width={168} loading="lazy" alt="末端带球托的标定探针" /> | [标定探针 STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/ball_probe_tcp.stl) | **可选。** 固定标定球，也可把球贴在拍面中心。 |

</TabItem>

</Tabs>

<details className="rebot-demo-details">
<summary>试装与备选模型</summary>

| 模型预览 | 打印文件 | 用途 |
| --- | --- | --- |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/fit_sample.png" width={168} loading="lazy" alt="用于检查 TCP 底座配合的球拍安装端小样" /> | [试装小样 STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/fit_sample.stl) | 推荐先用小样检查球拍与两个 TCP 底座的配合，再打印完整球拍。 |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/paddle_fwd.png" width={168} loading="lazy" alt="拍面转向前方的备选球拍" /> | [前向球拍 STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_fwd.stl) | 平飞球对打的备选设计。 |

</details>

## 1. 在 MuJoCo 中验证示例

:::tip 已验证的依赖版本
若最新版依赖无法运行，完整克隆对应仓库并检出已验证的提交。`reBotArm_control_py` 用 `131dcf2`，`ReBot_Arm_DigitalTwin_RS` 用 `f1b95a6`。
:::

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h3>配置 Python 环境</h3>

用 Python 3.10 或 3.11 创建虚拟环境。

```bash
git clone https://github.com/Yakamoz-27/rebot-b601-pingpong.git
cd rebot-b601-pingpong
mkdir -p external
git clone --depth 1 https://github.com/Seeed-Projects/reBotArm_control_py.git external/reBotArm_control_py
git clone --depth 1 https://github.com/Yang-Ci/ReBot_Arm_DigitalTwin_RS.git external/ReBot_Arm_DigitalTwin_RS
python3 -m venv .venv
source .venv/bin/activate
pip install numpy pyyaml mujoco opencv-python
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h3>运行示例</h3>

<Tabs defaultValue="balance">

<TabItem value="balance" label="板球平衡">

第一条命令随机放球，第二条从 20 cm 高处放球。终端逐局报告球是否稳住。

```bash
python real/balance_ball.py --backend mujoco --yes --episodes 3
python real/balance_ball.py --backend mujoco --yes --episodes 3 --sim-drop-height 0.2
```

</TabItem>

<TabItem value="bounce" label="颠球">

默认模拟 5 个球，每个最长 30 s。终端报告时长、击球次数和峰值高度。

```bash
python real/deploy_bounce.py --backend mujoco --policy deploy/policies/bounce_v10_it7996.npz --yes
```

</TabItem>

<TabItem value="rally" label="对打（优化中）">

首次仿真可用示例外参模拟 D435i 的视野。`cp -n` 会保留已有标定文件。`skipped (path outside the hit zone)` 表示来球轨迹未穿过击球区。

```bash
mkdir -p logs/calib
cp -n config/calib_example/cams_to_base.json logs/calib/
python real/deploy_return.py --backend mujoco --policy deploy/policies/return_lob_v4_explore_it4500.npz --yes
```

:::caution 示例相机外参
如果上一步复制了示例外参，请在标定真机相机前删除这份 `logs/calib/cams_to_base.json`，真机应使用当前布置的实测外参。
:::

对打仿真支持 `--video logs/return.mp4`，录制前需安装 `imageio` 和 `imageio-ffmpeg`。

</TabItem>

</Tabs>

三个示例的运行命令均可加 `--viewer` 打开 MuJoCo 窗口。运行日志保存在 `logs/` 下。

  </div>
</section>

</div>

## 2. 配置真机与相机

:::warning 真机安全
颠球和对打时，关节速度最高可达 6 rad/s。每次运动前清空机械臂的整个活动范围，确认机械臂固定、夹爪锁定且硬件急停可用。机械臂应从折叠零位附近启动，各关节偏差须在 0.15 rad 以内。球拍装好后，J7 夹爪保持锁定。请在可随时按 **Ctrl+C** 的前台终端运行，并按脚本提示逐次确认动作。保留关节限位、动作区和看门狗。颠球请分短时段运行，留意 J3 温升。使用风险由操作者承担。
:::

### 布置场景

以底座中心为原点，朝对打者为前，所有高度从桌面量起。

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/scene-layout-cn.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/scene-layout-cn.png" width="100%" loading="lazy" alt="点击放大布置尺寸图。D435i 左红外镜头在底座前 530、右 770、高 510 毫米，顶部镜头在前 540、右 40、高 1280 毫米。" />
</a>

**顶摄备选**　原方案镜头高 1280 mm。720p RGB USB 摄像头装在第三视角支架的 [592 mm 上层安装位](https://files.seeedstudio.com/Bazaar/product_pdf/100006505.pdf#page=3)，实际镜头高度以标定为准。

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/top-camera-height-cn.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/top-camera-height-cn.png" width="100%" loading="lazy" alt="同一桌面基准下，原方案镜头高 1280 毫米，备选第三视角支架上层安装位高 592 毫米，相差 688 毫米。" />
</a>

**592 mm 安装位处于颠球高度范围内。** 将相机和支架放在机械臂、球拍和球的活动范围外，斜向下拍摄，确保拍面和标定点可见。更换顶摄后重新标定内外参。

<details>
<summary>参考坐标、对打轨迹与双目测距原理</summary>

<p className="text--center">
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/scene_layout.png" width={800} loading="lazy" alt="乒乓球场景布置，展示机械臂、RealSense D435i、顶部相机和操作者的相对位置" />
</p>

| 物体 | 位置（底座坐标系，m） | 说明 |
| --- | --- | --- |
| 拍面中心（平衡、颠球） | (0.44, 0.00, 0.36) | 水平朝上 |
| 拍面中心（对打准备姿态） | (0.45, 0.10, 0.35) | 朝操作者后仰约 30° |
| D435i 左红外相机 | (0.53, −0.77, 0.51) | 机械臂右前方，横放，基本水平朝 +y，离拍面约 0.79 m |
| 原方案顶部镜头 | (0.54, −0.04, 1.28) | 俯视拍面 |
| 备选支架上层安装位 | 高 0.592，水平位置按视野调整 | 720p RGB USB 摄像头，镜头位置以标定为准 |
| 操作者（对打） | x：1.0–1.4，y：−0.3–0.4 | 机械臂正前方 |

<p className="text--center">
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/stereo_principle.png" width={800} loading="lazy" alt="双目定位原理图，展示视线方向上的深度误差大于图像平面内的误差" />
</p>

</details>

颠球时，D435i 宜平视拍面，距离 0.6–1.0 m。保持拍面下方 5 cm 至上方 70 cm 无遮挡，红外流设为 90 fps，并通过标定检查。对打策略对相机位置更敏感。[相机摆放、灯光与背景](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/02_scene_and_cameras.md)

### 安装真机依赖并启动 CAN

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>安装软件包</h4>

```bash
source .venv/bin/activate
pip install matplotlib pillow imageio imageio-ffmpeg pyrealsense2 "motorbridge>=0.4.9"
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>启用并检查 CAN</h4>

每次开机或重新插入 USB-CAN 后都要启用 `can0`。运行前关闭占用该接口的其他控制程序。

```bash
sudo ip link set can0 up type can bitrate 1000000 restart-ms 100
```

确认接口已启用，且比特率为 1,000,000 bit/s。

```bash
ip -details link show can0
```

  </div>
</section>

</div>

### 检查视野、标定并调平

完成[场景布置](#布置场景)后，板球平衡只做第 1 步。颠球和对打需装顶摄，依次完成四步。

**每次确认运动前**，清空活动范围，手放在急停上。请亲自在终端输入 `yes` 并按 `Enter` 确认。

第 2、3 步默认识别 `5MP USB Camera`。其他型号请从 `/sys/class/video4linux/*/name` 查找设备号，将下方 `N` 换成对应的 `/dev/videoN` 编号。

```bash
export REBOT_TOP_CAMERA=N
```

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>检查视野</h4>

从折叠零位启动，保持空拍。

```bash
python real/goto_pose.py --backend real
```

输入 `yes`，机械臂慢速展开。到位后**先别按 `Enter`**，在第二个终端运行以下命令。

```bash
python tools/view_check.py
```

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/check-view-cn.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/check-view-cn.png" width="100%" loading="lazy" alt="从折叠零位展开，空拍保持不动。用第二个终端检查 D435i 能否看到拍面上方完整的 0–50 cm 参考柱。" />
</a>

检查 `logs/camera/view_check.png`，确认 0–50 cm 参考柱完整可见、背景无亮斑。清场后回到**机械臂终端**按 `Enter`，机械臂将折叠回零。

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>标定相机外参</h4>

机械臂回零停机后，用胶带把橙球固定在拍心。关闭卤素灯，打开白光，按贴片厚度选择命令。

<Tabs defaultValue="no-face-sheet">

<TabItem value="no-face-sheet" label="无黑色贴片">

```bash
python real/calibrate_cams.py
```

</TabItem>

<TabItem value="black-face-sheet" label="0.8 mm 黑色贴片">

```bash
python real/calibrate_cams.py --face-layer-mm 0.8
```

</TabItem>

</Tabs>

1. 确认球已固定，输入 `yes`，等机械臂到达颠球姿态。
2. 在标定窗口**上排**的左右两幅图中各点一次球心。两边都显示 `ONE ball - ok` 后，在**图像窗口**按 `Enter`，机械臂随即移动到约 20 个采样点。确认前可按 `q` 退出。

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/calibrate-ball-cn.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/calibrate-ball-cn.png" width="100%" loading="lazy" alt="标定示意。橙球固定在拍心，左侧为 D435i 视角，右侧为顶摄视角。两幅图都要点击橙球。" />
</a>

双相机联合定位误差须满足中位数小于 5 mm、最大值小于 10 mm。通过后再继续。[相机标定步骤](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/03_calibration.md)

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h4>录制认球参数</h4>

标定结束、机械臂回位并停机后，取下球和胶带。灯光或相机位置变动后需重新录制。

```bash
python real/goto_pose.py --backend real --record 25
```

输入 `yes`，等机械臂到位并自动调平。手和身体离开两个相机的画面，按终端提示操作。

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/record-ball-cn.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/record-ball-cn.png" width="100%" loading="lazy" alt="第一次按 Enter 时保持空拍。第二次和第三次按 Enter 时，球静止在拍心。看到开始后等两秒，再从拍心上方约 30 cm 落球。" />
</a>

1. **第 1 次**按 `Enter` 采集空拍画面。
2. 放球到拍心，手离开画面。球静止后**第 2 次**按 `Enter`，保持原状，等提示后**第 3 次**按 `Enter`。
3. 看到 `【开始】` 后等 **2 秒**再拿球。从拍心上方约 30 cm 松手，弹几下后接住，25 秒内尽量完成 5 次以上落球。

看到“再录一次”时，输入 `y` 并按 `Enter` 可重录。要结束，先取球并清场，再直接按 `Enter` 让机械臂折叠回零。

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">

<h4>拍面精细调平</h4>

站在底座后方，面向球拍。

```bash
python real/goto_pose.py --backend real --target bounce --level-check
```

1. 输入 `yes`，等机械臂自动调平。点选**机械臂终端**，将球轻放在拍心。
2. 球往哪边滚，就按对应方向键（1°）或小写 `w/s/a/d`（前、后、左、右各 0.2°）。**调节时不要按 `Enter`。**

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/level-paddle-cn.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/level-paddle-cn.png" width="100%" loading="lazy" alt="从底座后方看，球向前、后、左、右滚时，分别按小写 w、s、a、d 微调。" />
</a>

球稳住后，取球并清场。按 `q` 或 `Enter` 保存，机械臂随即折叠回零。停稳后运行下方命令。

```bash
python tools/apply_level_check.py
```

核对 J4、J6 的新旧偏移值，确认无误后在 `write it?` 提示下输入 `yes` 写入。

  </div>
</section>

</div>

## 3. 运行真机示例

在两个终端先启动相机，再启动机械臂控制。相机启动后 3 s 内保持拍面空置、手离开画面。进入影子模式时，机械臂会先慢速移至准备姿态，再保持原位。

<Tabs defaultValue="balance">

<TabItem value="balance" label="板球平衡">

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h3>启动相机</h3>

```bash
python tools/d435_ball_tracker.py --udp 127.0.0.1:9870
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h3>启动板球平衡</h3>

```bash
python real/balance_ball.py --backend real
```

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/balance-start-cn.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/balance-start-cn.png" width="100%" loading="lazy" alt="保持白色拍面空置。确认 start balancing 后再放球，或从拍心上方 10–30 cm 松手。" />
</a>

1. 保持白色拍面空置，按提示输入 `yes` 移至接球姿态。即使用腕部相机（`--ball-source wrist`），也要等 D435i 识别拍面。
2. 看到 `calibration` 时保持空拍，输入 `yes`。J4、J6 会各转动 3° 再转回，随后自动调平。
3. 看到 `start balancing?` 时输入 `yes`，再放球，或从拍面中心上方 10–30 cm 松手。

[真机操作步骤](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/demo1_ball_balance.md#复现路线)

  </div>
</section>

</div>

</TabItem>

<TabItem value="bounce" label="颠球">

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h3>启动相机</h3>

```bash
python tools/ball_stream.py --show
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h3>运行影子模式</h3>

```bash
python real/deploy_bounce.py --backend real --policy deploy/policies/bounce_v10_it7996.npz --no-wrist --mode shadow
```

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/bounce-start-cn.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/bounce-start-cn.png" width="100%" loading="lazy" alt="颠球影子模式。空拍保持 3 秒，等 ball 1 出现后从拍心上方 15–30 cm 落球。" />
</a>

1. 输入 `yes`，等机械臂到达颠球姿态。看到 `EMPTY` 时保持空拍 3 秒，手离开画面。
2. 看到 `SHADOW mode` 并确认机械臂将保持不动后，输入 `yes`。等终端显示 `ball 1`，从拍面中心上方 15–30 cm 松手，核对击球次数和峰值高度。

通过后可移除 `--mode shadow`，首次运行可加 `--max-s 60 --episodes 3`。[真机部署与日志说明](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/demo2_ball_bounce.md#复现路线)

  </div>
</section>

</div>

</TabItem>

<TabItem value="rally" label="对打（优化中）">

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h3>验证仿真与虚拟来球</h3>

用实测相机外参重跑 MuJoCo，再按项目文档测试虚拟来球。`--phantom` 会让真机挥拍。每个阶段结束后检查日志，出现 `WARNING` 时停止测试并检查关节日志。 [对打分阶段验证](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/demo3_table_tennis.md#复现路线)

```bash
python tools/check_return_log.py
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h3>启动相机</h3>

```bash
python tools/ball_stream.py --show --volume return
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h3>运行影子模式</h3>

```bash
python real/deploy_return.py --backend real --policy deploy/policies/return_lob_v4_explore_it4500.npz --mode shadow
```

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/rally-shadow-cn.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/rally-shadow-cn.png" width="100%" loading="lazy" alt="对打影子模式。拍面倾斜约 30°，空拍保持 3 秒，等 ball 1 出现后从底座正前方 1.0–1.4 m 轻抛。" />
</a>

1. 确认安全后输入 `yes` 移至准备姿态。看到 `EMPTY` 时保持空拍 3 秒，手离开画面。
2. 看到 `SHADOW` 时输入 `yes`。等终端显示 `ball 1`，从机械臂正前方 1.0–1.4 m 处向拍面轻抛吊球。机械臂保持不动。

影子模式结束后再次检查日志。

  </div>
</section>

</div>

</TabItem>

</Tabs>

颠球或对打时检查 `ball_stream.py` 的状态。球在视野内时，多数帧应恰好检测到一个球，处理时间低于 11 ms，曝光到发送约 10–20 ms。频繁丢球时先检查灯光、认球录制和标定。断电、相机移位或换拍后，检查零点、外参及调平结果。[故障恢复](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/troubleshooting.md)

## 更多资源

| 资源 | 内容 |
| --- | --- |
| [项目中文 README](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/README_zh.md) | 项目原文、架构图、仓库结构和部署入口 |
| [硬件与装配](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/01_hardware.md) | 机械臂、相机、CAN、球拍安装、夹爪锁定与质量参数 |
| [视觉与滤波](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/04_vision_and_ekf.md) | 红外双目跟踪、三角测量、延迟与滤波器 |
| [训练好的策略](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/deploy/policies/README_zh.md) | 颠球和对打的模型文件及格式 |
| [PPO 学习笔记](https://github.com/Yakamoz-27/rebot-b601-pingpong/tree/main/docs/ppo_notes) | 从策略梯度到 PPO、得分函数估计和数学推导 |
| [真机部署说明（AGENTS.md）](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/AGENTS.md) | 面向编程助手的部署步骤与真机操作规则 |

### 仓库结构

| 路径 | 内容 |
| --- | --- |
| `source/rebot_lab/` | 参数 `spec.py`、训练任务、奖励和视觉处理 |
| `scripts/` | Isaac Lab 训练入口 `train.py` |
| `real/` | 驱动、三个示例的部署脚本及相机标定 |
| `tools/`、`tools_docs/` | 相机流、标定、策略导出及文档媒体工具 |
| `assets/b601_rs/` | 训练用 URDF 和网格 |
| `deploy/policies/` | 已训练的策略与训练检查点 |
| `hardware/` | CAD 脚本、器材模型和打印文件 |
| `config/calib_example/` | 对打仿真用示例相机外参 |
| `docs/` | 项目文档、图片与 PPO 笔记 |
| `external/` | 按第 1 节克隆的外部依赖 |

修改 `spec.py` 中的机械臂或球拍几何后，先用 `python3 tools/make_urdf.py --task bounce` 重建颠球模型。对打需依次运行 `--task return` 和 `--task return_v4`，然后重新训练。

这是 Yakamoz-27 的社区项目。代码采用 [Apache-2.0](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/LICENSE)，打印文件采用 [CERN-OHL-W-2.0](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/LICENSE)。机械臂网格和夹爪底座模型来自 [reBot-DevArm](https://github.com/Seeed-Projects/reBot-DevArm)。[项目署名与许可证说明](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/NOTICE)

## 附录：在 Isaac Lab 中训练策略（可选）

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h3>配置 Isaac Lab</h3>

调整颠球高度或训练对打策略时，另建 Python 3.12 环境。

```bash
conda create -n env_isaaclab3 python=3.12 -y
conda activate env_isaaclab3
pip install --upgrade pip
pip install "isaacsim[all,extscache]==6.2.0.0" --extra-index-url https://pypi.nvidia.com
pip install -U torch==2.11.0 torchvision==0.26.0 --index-url https://download.pytorch.org/whl/cu130
git clone --branch v3.0.0 --depth 1 https://github.com/isaac-sim/IsaacLab.git ~/IsaacLab3
cd ~/IsaacLab3 && ./isaaclab.sh -i 'rl[rsl-rl],visualizer[kit]' && cd -
```

`il.sh` 默认使用 `~/miniforge3/envs/env_isaaclab3` 和 `~/IsaacLab3`。如路径不同，可分别设置 `ISAACLAB_ENV`（环境名或完整路径）和 `ISAACLAB_DIR`。首次启动需要编译着色器。

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h3>训练策略</h3>

```bash
OMNI_KIT_ACCEPT_EULA=YES bash il.sh scripts/train.py --task Rebot-B601-Bounce-v10 --max_iterations 2000
```

可在训练命令末尾追加参数，例如 `env.rewards.apex_event.params.target=0.30`。对打任务 `Rebot-B601-Return-v4` 读取 `logs/calib/cams_to_base.json`，请先[标定相机](#检查视野标定并调平)。导出的策略文件名须包含 `v4`，供部署脚本选择安全区。[训练环境、奖励和 PPO 参数](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/05_training.md)

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h3>导出策略</h3>

将 `RUN_DIR` 换成实际训练目录，导出 ONNX 和 NPZ。

```bash
python tools/export_actor.py logs/rsl_rl/rebot_b601_bounce/RUN_DIR/model_1999.pt deploy/policies/my_bounce_v10
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">

<h3>在 MuJoCo 中验证</h3>

切回教程第 1 节的 Python 环境。

```bash
python real/deploy_bounce.py --backend mujoco --policy deploy/policies/my_bounce_v10.npz --yes
```

  </div>
</section>

</div>
