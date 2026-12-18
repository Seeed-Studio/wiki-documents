---
title: reBot Arm T701 HT 与 Pinocchio
sidebar_label: Pinocchio
description: 在 reBot Arm T701 HT 上验证正逆运动学，并运行重力补偿、笛卡尔轨迹和键盘控制示例。
keywords:
  - reBot
  - T701 HT
  - Pinocchio
  - 运动学
  - 重力补偿
slug: /rebot_t701_ht_pinocchio
last_update:
  date: 12/17/2026
  author: liujunjie
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';

# reBot Arm T701 HT 与 Pinocchio

<div className="rebot-page">

<div align="center">
  <img
    width={800}
    height={586}
    style={{ height: 'auto', aspectRatio: '800 / 586', objectFit: 'contain', backgroundColor: '#000' }}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp"
    alt="reBot Arm T701 HT 双臂机器人"
  />
</div>

<GitHubStarButton
  owner="Seeed-Projects"
  repo="reBot-Arm-T701-SDK"
  fallbackCount={0}
  ariaLabel="在 GitHub 上为 T701-HT SDK 点亮 Star"
/>

T701-HT SDK 使用 Pinocchio 加载 URDF 模型，计算机械臂末端位姿和关节重力矩。你可以先用正运动学（FK）和逆运动学（IK）示例检查实机关节反馈，再运行重力补偿、笛卡尔轨迹和键盘控制示例。

<section className="section-card">

## 实机准备

按[快速开始](https://wiki.seeedstudio.com/cn/rebot_t701_ht_getting_started/#安装-sdk)安装 SDK，检查关节和夹爪反馈，确认零点。

:::warning[启动实机示例前]

- 确认机械臂固定牢靠，取下负载。首次运行时选择单臂。
- 选臂后，动作示例可能立即移动。清空整个运动范围，包括头顶和回零路径。全程现场看护，避开关节和夹爪夹点。

:::

在新终端中，从 SDK 根目录执行以下命令。

```bash
conda activate t701-ht
cd scripts
```

运行下文任一示例后，按提示输入 `1`、`2` 或 `3` 选择左臂、右臂或双臂。

</section>

<section className="section-card">

## 验证正逆运动学

正运动学根据当前关节角计算末端位姿。逆运动学验证用这个位姿反求关节角，并与当前读数比较。两个示例只读取关节反馈用于计算，按 `Ctrl+C` 退出时发送电机停止命令。

| 示例 | 运行命令 | 预期输出 |
| --- | --- | --- |
| 实时正运动学（FK） | `python t701_ht_forward_kinematics_test.py` | 约每秒输出末端位置（米）和滚转、俯仰、偏航角（RPY，单位为度）。 |
| 当前位姿 FK → IK 验证 | `python t701_ht_inverse_kinematics_test.py` | 输出逆解与实测关节角之间的最大和平均绝对误差（弧度）。 |

</section>

<section className="section-card">

## 重力补偿

`G(q)` 表示模型根据关节角 `q` 计算的重力矩。重力补偿便于手动移动机械臂。

| 示例 | 运行命令 | 预期行为 |
| --- | --- | --- |
| 重力补偿 | `python t701_ht_gravity_compensation.py` | 施加限幅后的 `G(q)`，输出补偿力矩。 |
| 重力补偿并输出 FK | `python t701_ht_gravity_compensation_with_fk.py` | 施加限幅后的 `G(q)`，输出关节角、补偿力矩和末端位姿。 |

启动和退出时请托住机械臂。按 `Ctrl+C` 会直接停止电机。

</section>

<section className="section-card">

## 笛卡尔控制

本节示例正常结束后会回零并停止。中断时程序会请求制动，机械臂可能停在途中。

### QP 逆运动学

<div className="row row--align-top">
<div className="col col--8" style={{minWidth: 0}}>

机械臂先移动到接近零位、肘部微弯的姿态，再举臂并在头顶画圆。

```bash
python t701_ht_qp_ik.py
```

</div>
<div className="col col--4">
<div className="image-frame" style={{marginTop: 0}}>

![QP 逆运动学画圆演示](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/T701_HT/pinocchio/rebot-t701-ht-qp-ik-circle.gif)

</div>
</div>
</div>

### MoveL 平移

<div className="row row--align-top">
<div className="col col--8" style={{minWidth: 0}}>

两个 MoveL 示例都会先回零，再移动到初始姿态。平移示例保持末端朝向不变，依次走直线、对角线和正方形路径。

```bash
python t701_ht_moveL_pos_control.py
```

</div>
<div className="col col--4">
<div className="image-frame" style={{marginTop: 0}}>

![MoveL 平移演示](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/T701_HT/pinocchio/rebot-t701-ht-movel-translation.gif)

</div>
</div>
</div>

### MoveL 旋转

保持末端目标位置，连续绕末端局部轴旋转并做圆锥运动。

```bash
python t701_ht_moveL_rotate_control.py
```

</section>

<section className="section-card">

## 键盘控制

- **平移**。`W` / `S`、`A` / `D`、`Q` / `E` 分别沿 X、Y、Z 轴移动。
- **旋转**。`1` / `2`、`3` / `4`、`5` / `6` 分别绕 X、Y、Z 轴旋转。
- **重新锁定**。在零空间姿态锁定示例中，按 `R` 将当前关节姿态设为参考姿态。
- **退出**。按 `Esc` 或 `Ctrl+C` 回零并停止。

<div className="row row--align-top">
<div className="col col--8" style={{minWidth: 0}}>

请在本地图形桌面的终端运行，以便 `pynput` 读取按键。选臂后，机械臂会自动回零并移动到初始姿态，再接受键盘控制。

**末端位姿**

按键逐步改变末端目标位姿。逆解失败时保持上一关节目标。

```bash
python t701_ht_keyboard_cartesian_pos_control.py
```

**末端速度**

按住键时末端持续平移或旋转，松开后速度指令逐步降至零。

```bash
python t701_ht_keyboard_cartesian_vel_control.py
```

**末端速度与碰撞预测**

按键控制末端速度。预测到碰撞或关节越限时下发零速度并提示。

```bash
python t701_ht_keyboard_cartesian_vel_collision_control.py
```

**零空间姿态锁定**

跟踪末端目标位姿，同时尽量保持参考关节姿态。

```bash
python t701_ht_keyboard_cartesian_pd_nullspace_lock_control.py
```



</div>
<div className="col col--4">
<div className="image-frame" style={{marginTop: 0}}>

![键盘控制各示例演示](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/T701_HT/pinocchio/rebot-t701-ht-keyboard-control.gif)

</div>
</div>
</div>

:::warning[碰撞预测的检查范围]

到达初始姿态后，程序用模型包围盒估算未来 0.20 秒内的碰撞风险，并检查关节限位。双臂模式也检查两臂互撞。夹指按零位计算，周围障碍物不在检测范围内。启动和回零时请留出足够的运动和制动空间。

:::

</section>

</div>
