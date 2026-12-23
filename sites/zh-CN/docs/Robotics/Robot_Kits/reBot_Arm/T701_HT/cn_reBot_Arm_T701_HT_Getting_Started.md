---
title: reBot Arm T701 HT 快速开始
sidebar_label: 快速开始
description: 开箱并组装 reBot Arm T701 HT，在 Ubuntu 上安装 SDK、检查关节反馈、设置零点并运行示例。
keywords:
  - reBot
  - T701 HT
  - OpenArm-HT-A1
  - 双臂机器人
  - Python SDK
slug: /rebot_t701_ht_getting_started
last_update:
  date: 12/22/2026
  author: liujunjie
---

import '/src/css/rebot-wiki-style.css';
import ArmPurchaseButtons from '@site/src/components/robotics/ArmPurchaseButtons';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# reBot Arm T701 HT 快速开始

<div align="center">
  <img
    width={800}
    height={586}
    style={{ height: 'auto', aspectRatio: '800 / 586', objectFit: 'contain', backgroundColor: '#000' }}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp"
    alt="reBot Arm T701 HT 双臂机器人"
  />
</div>

<ArmPurchaseButtons product="T701-HT" tmallUrl="https://detail.tmall.com/item.htm?id=1097802431280" />

<GitHubStarButton
  owner="Seeed-Projects"
  repo="reBot-Arm-T701"
  fallbackCount={35}
  ariaLabel="在 GitHub 上为 reBot Arm T701 点亮 Star"
/>

## 项目简介

reBot Arm T701 是 Seeed Studio 推出的开源双臂机器人平台，面向物理 AI（Physical AI）、机器人学习和真实世界数据采集。T701 延续了 reBot Arm B601 的开源设计，让开发者能够在同一平台上采集和研究双臂协作任务。

- **双臂结构**。两条 7 自由度机械臂安装在同一躯干上，关节由 CAN 总线电机驱动，每条手臂配有一个夹爪。
- **视觉与边缘计算**。平台预留 RealSense D405 腕部和 D435i 头部相机安装位，以及 NVIDIA Jetson Orin 计算模块安装位。**Basic 版不附带摄像头。**
- **开源资料**。CAD 文件、物料清单（BOM）、装配指南和软件按项目路线图分阶段发布。

## 风险告知及免责声明

<div className="rebot-disclaimer-gallery">
  <figure className="rebot-disclaimer-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/Chinese%20version%20statement.png" alt="reBot Arm 中文风险告知及免责声明" />
  </figure>
  <figure className="rebot-disclaimer-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/English%20Version%20Statement.png" alt="reBot Arm 英文风险告知及免责声明" />
  </figure>
</div>

{/*
## 关于电源

- **TODO** 补充配套电源型号、额定输出、接口规格和供货说明。
*/}

## 开箱与组装机械臂

选择你的 T701 型号，观看对应的开箱与组装视频。

<Tabs>
<TabItem value="basic" label="Basic">

<div className="video-container">
  <iframe
    src="https://player.bilibili.com/player.html?bvid=BV18q1pzLEJM&autoplay=0"
    title="reBot Arm T701 Basic 版开箱与组装"
    loading="lazy"
    referrerPolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; picture-in-picture"
    allowFullScreen
  />
</div>

</TabItem>

<TabItem value="pro" label="Pro">

<div className="video-container">
  <iframe
    src="https://player.bilibili.com/player.html?bvid=BV1Sq1pzLEJz&autoplay=0"
    title="reBot Arm T701 Pro 版开箱与组装"
    loading="lazy"
    referrerPolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; picture-in-picture"
    allowFullScreen
  />
</div>

</TabItem>
</Tabs>

<div className="rebot-step-flow" role="list">

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

### 开箱检查

打开行李箱，对照随箱发货清单核对机械臂部件和紧固件。

:::note[Basic 版不附带摄像头]
随箱物料以发货清单为准。
:::

<div align="center">
  <img width={760} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/10-unpacking.webp" alt="打开行李箱后可见双臂、躯干立柱和外壳，示例包含摄像头" loading="lazy" />
</div>

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

### 将双臂固定到躯干立柱

1. 取出躯干立柱和右臂，对齐两张图中红圈标出的 4 处安装孔。
2. 用 4 颗随附的 **M6 螺丝**将右臂固定到立柱。

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <figcaption>躯干立柱上的安装孔</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/11-torso-holes.webp" alt="躯干立柱侧面红圈标出的四个安装孔" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>右臂安装板上的对应孔位</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/11-arm-holes.webp" alt="右臂金属安装板红圈标出的四个安装孔" loading="lazy" />
  </figure>
</div>

固定后，从上方和侧面核对右臂与立柱的连接位置。

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <figcaption>右臂固定后从上方看</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/12-arm-mounted-top.webp" alt="从上方看到右臂安装板和上侧固定螺丝" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>右臂固定后从侧面看</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/12-arm-mounted-side.webp" alt="从立柱侧面看到右臂安装板和下侧固定螺丝" loading="lazy" />
  </figure>
</div>

在断电状态下，将立柱侧面伸出的 **XT30 2+2 线束**插入右臂图示接口。左臂在立柱另一侧按相同方式固定和连接。

<div align="center">
  <img width={680} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/13-arm-connector.webp" alt="立柱侧面的 XT30 2+2 线束接入手臂接口后的走线" loading="lazy" />
</div>

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

### 安装相机支架（Basic）

<section aria-labelledby="install-d405-wrist-camera-bracket">

#### 安装 D405 腕部相机支架 {#install-d405-wrist-camera-bracket}

| 物料 | 数量（双臂合计） | 备注 |
| --- | ---: | --- |
| [支架本体（STEP）](https://github.com/Seeed-Projects/reBot-Arm-T701/blob/main/hardware/reBot_T701/3D_Printed_Parts/Part_01_D405_Wrist_Camera_Bracket.step) | 2 件（每侧 1 件） | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/camera-bracket-reference.png" width={240} alt="D405 夹爪相机支架 CAD 示意图" /> |
| [RealSense D405 深度相机](https://www.seeedstudio.com/RealSense-D405-3D-Camera-p-6758.html) | 2 台（每侧 1 台） | <img src="https://media-cdn.seeedstudio.com/media/catalog/product/1/-/1-100000540-realsense-d405-3d-camera.jpg" width={240} alt="RealSense D405 深度相机" loading="lazy" /> |
| M3 × 8 杯头螺丝 | 4 颗（每侧 2 颗） | 将打印支架固定到腕部结构件 |
| M3 × 6 杯头螺丝 | 4 颗（每侧 2 颗） | 将 D405 相机固定到打印支架 |

**支架安装步骤**

下图以单侧为例，另一侧按相同步骤安装。

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <figcaption>1. 松开单侧绿色外壳的螺丝。</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d405-01-loosen-wrist-cover-screws.jpg" alt="绿色腕部外壳两侧的螺丝位置" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>2. 拆下绿色腕部外壳。</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d405-02-remove-wrist-cover.jpg" alt="拆下两片绿色外壳后露出的腕部结构" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>3. 用两颗 M3 × 8 杯头螺丝将 3D 打印支架固定在腕部结构上。</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d405-03-secure-wrist-camera-bracket.jpg" alt="固定在腕部结构上的白色打印支架" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>4. 将绿色腕部外壳装回机械臂。</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d405-04-refit-wrist-cover.jpg" alt="将绿色外壳重新装回腕部结构" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>5. 拧紧绿色腕部外壳的螺丝。</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d405-05-tighten-wrist-cover-screws.jpg" alt="拧紧绿色外壳后，白色支架从外壳伸出" loading="lazy" />
  </figure>
</div>

</section>

<section aria-labelledby="install-d435i-head-camera-bracket">

#### 安装 D435i 头部相机支架 {#install-d435i-head-camera-bracket}

| 物料 | 数量 | 备注 |
| --- | ---: | --- |
| [支架本体（STEP）](https://github.com/Seeed-Projects/reBot-Arm-T701/blob/main/hardware/reBot_T701/3D_Printed_Parts/Part_01_D435i_Head_Camera_Bracket.step) | 1 件 | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d435-bracket-preview.png" width={240} alt="D435i 头部相机支架 CAD 示意图" /> |
| [Intel RealSense D435i 深度相机](https://www.seeedstudio.com/Intel-RealSense-Depth-Camera-D435i-p-4423.html) | 1 台 | <img src="https://media-cdn.seeedstudio.com/media/catalog/product/i/n/intel_realsense_d435i_34_1_1.jpg" width={240} alt="Intel RealSense D435i 深度相机" loading="lazy" /> |
| M3 × 10 沉头螺丝 | 4 颗 | 将打印支架固定到躯干立柱 |
| M3 × 8 沉头螺丝 | 2 颗 | 将 D435i 相机固定到打印支架 |

**支架安装位置**

先将 D435i 相机固定到 3D 打印支架上，再将装有相机的支架固定到躯干立柱正面的图示位置。

<div align="center">
  <img width={420} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d435i-head-camera-bracket-location.jpg" alt="固定在躯干立柱正面的 D435i 头部相机支架" loading="lazy" />
</div>

</section>

</div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">

### 安装肩部外壳

1. 取出绿色肩部外壳件，把上下两片合拢装到肩部。
2. 按红圈标出的位置装入随附的**中短 M3 螺丝**，每侧 4 颗，两侧共 8 颗。

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <figcaption>肩部外壳的上下两片</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/13-shoulder-cover-parts.webp" alt="两片绿色半环形肩部外壳" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>肩部外壳安装位置</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/14-shoulder-cover-fit.webp" alt="红框标出绿色肩部外壳合拢后的安装位置" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>肩部外壳上方螺丝位置</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/15-shoulder-cover-screws-top.webp" alt="红圈标出从上方可见的两颗肩部外壳螺丝" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>肩部外壳侧面螺丝位置</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/15-shoulder-cover-screws-side.webp" alt="红圈标出从侧面可见的肩部外壳螺丝" loading="lazy" />
  </figure>
</div>

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">5</span>
  <div className="rebot-step-content">

### 安装躯干外壳

1. 两侧肩部外壳都固定后，装上躯干外壳，将侧边线束放在对应的走线缺口。若设备装有图示 **RealSense D435i** 摄像头，确认摄像头与前壳开口对齐。**Basic 版不附带摄像头。**

   <div className="rebot-power-gallery">
     <figure className="rebot-power-gallery-item">
       <figcaption>前壳摄像头开口（Basic 版不附带摄像头）</figcaption>
       <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/16-torso-cover-front.webp" alt="红框标出前壳摄像头开口与 D435i 的对齐位置" loading="lazy" />
     </figure>
     <figure className="rebot-power-gallery-item">
       <figcaption>侧边走线缺口</figcaption>
       <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/16-torso-cover-cable.webp" alt="红圈标出躯干外壳侧边的线束走线缺口" loading="lazy" />
     </figure>
   </div>

2. 在背面红圈标出的位置拧入 4 颗随附的**最长 M3 螺丝**，固定躯干外壳。

   <div align="center">
     <img width={760} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/17-torso-cover-screws-repaired.webp" alt="躯干外壳背面红圈标出的四处螺丝位置" loading="lazy" />
   </div>

  </div>
</div>

</div>

{/* - **TODO** 补充底座固定和夹爪单独安装说明。 */}

## 连接机械臂

:::warning
接线前切断设备电源。给设备上电前，确认机器人已固定，并清空双臂的运动范围。
:::

1. 按下图连接电源。
2. 按下圆形电源开关开机。
3. 使用 USB 数据线连接电脑和主板的 Type-C 接口。

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <figcaption>电源接线</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-power-connection.jpg" alt="T701 HT 底座电源接口及接线" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>圆形电源开关和主板 Type-C 接口</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-type-c-mainboard.jpg" alt="T701 HT 主板旁的圆形电源开关与接入 Type-C 接口的 USB 数据线" loading="lazy" />
  </figure>
</div>

## 使用 T701-HT SDK 校准机械臂并完成首次运行

<div className="rebot-step-flow" role="list">

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

### 安装 SDK

推荐使用 **Ubuntu 22.04（x86_64）和 Python 3.10**。`motor_whl/` 提供适用于 Linux x86_64 和 ARM64 的 `hightorque_robot` 安装包，覆盖 CPython 3.8～3.14。

克隆 [T701-HT SDK 仓库](https://github.com/Seeed-Projects/reBot-Arm-T701-SDK)，然后进入 SDK 根目录。

```bash
git clone https://github.com/Seeed-Projects/reBot-Arm-T701-SDK.git
cd reBot-Arm-T701-SDK
```

除非另有说明，以下 SDK 命令都在该目录执行。

电脑上尚未安装 Conda 时，先安装 Miniforge。

```bash
wget "https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-$(uname)-$(uname -m).sh"
bash Miniforge3-$(uname)-$(uname -m).sh
```

按提示初始化 Conda，重新打开终端并回到 SDK 根目录。仅在首次创建 `t701-ht` 环境时执行以下命令。

```bash
conda create -n t701-ht python=3.10 pip
```

激活 Python 3.10 环境，安装仓库中的 6.1.1 驱动和依赖。

```bash
conda activate t701-ht
python -I -m pip install --no-index --find-links=motor_whl hightorque_robot==6.1.1
python -I -m pip install -r requirements.txt
```

无需连接机械臂。先检查依赖，再确认驱动版本和默认 URDF。最后一行应为 `hightorque-robot 6.1.1, URDF nq=14`。

```bash
python -I -m pip check
python -I - <<'PYTHON'
from importlib.metadata import version
import hightorque_robot, numpy, osqp, pinocchio, scipy, yaml

driver = version("hightorque-robot")
if driver != "6.1.1":
    raise SystemExit(f"Expected hightorque-robot 6.1.1, got {driver}")
model = pinocchio.buildModelFromUrdf("T701-HT_URDF/urdf/T701-HT.urdf")
print(f"hightorque-robot {driver}, URDF nq={model.nq}")
PYTHON
```

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

### 检查通信板连接

通信板固件需为 **6.0.0 或更高版本**。安装 Python 驱动不会更新固件。

左臂接 **CAN1**，右臂接 **CAN2**。首次检查时只连接一块通信板。确认 `lsusb` 输出包含 `caf1:ffff`，再查看各串口的设备信息。

```bash
lsusb -d caf1:ffff
for port in /dev/ttyACM* /dev/ttyUSB*; do
    [ -c "$port" ] || continue
    udevadm info --query=property --name="$port" | grep -E '^(DEVNAME|ID_VENDOR_ID|ID_MODEL_ID|ID_SERIAL_SHORT|ID_USB_INTERFACE_NUM)='
done
```

在 `udevadm` 输出中找出 `ID_VENDOR_ID=caf1`、`ID_MODEL_ID=ffff` 对应的 `DEVNAME`。驱动按匹配串口的枚举顺序分配 `canport_id`，左臂用第一个，右臂用第二个。即使只测试右臂，也要有第二个匹配串口。重新插拔或连接多块板后，顺序可能变化。请以下一步的驱动日志为准，避免按设备文件名推断顺序。

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

### 读取关节和夹爪状态

输入 `1` 选择左臂、`2` 选择右臂或 `3` 选择双臂。脚本会打开串口。核对启动日志中 `[CanPort1] serial ->` 和 `[CanPort2] serial ->` 对应的设备路径，确认所选臂的 7 个关节和夹爪反馈持续刷新。按 `Ctrl+C` 退出时，脚本会请求制动。端口不符或出现“无反馈”时，暂停置零和运动测试，先断电检查接线。

```bash
python scripts/t701_ht_read_state.py
```

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">

### 设置零点

<div align="center">
  <img width={520} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-zero-pose.png" alt="T701-HT 零点姿态" loading="lazy" />
</div>

:::warning[先摆好零位，再选臂]

按图摆好关节和夹爪。运行脚本，输入 `1` 选左臂、`2` 选右臂或 `3` 选双臂。**按回车并通过预检后，脚本立即将当前位置写为零点，覆盖原零点，无二次确认。** 只需读取状态时，请使用上一步的脚本。

:::

双臂模式先预检两侧，任一侧预检失败都取消写入。通过后两侧分别写入，可能只有一侧成功。请逐臂核对结果。成功后脚本持续显示状态，按 `Ctrl+C` 退出。

```bash
python scripts/t701_ht_set_zero.py
```

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">5</span>
  <div className="rebot-step-content">

### 运行示例

:::warning[运行前]
确认关节零点，取下负载并清空机械臂的活动范围。首次运行时选择单臂。启动和退出重力补偿示例时托住机械臂。
:::

先进入 `scripts` 目录。运行示例后，输入 `1`、`2` 或 `3` 选择左臂、右臂或双臂。

```bash
cd scripts
```

#### 重力补偿

选臂并通过启动反馈检查后，示例立即下发重力补偿力矩。运行前核对电机与 URDF 的关节方向。示例按 `joint_signs` 换算关节角，将模型重力矩 `G(q)` 转回电机坐标并限幅。

```bash
python t701_ht_gravity_compensation.py
```

托住机械臂，按 `Ctrl+C` 请求制动并确认实际状态。

更多示例见 [Pinocchio 运动学与键盘控制](https://wiki.seeedstudio.com/cn/rebot_t701_ht_pinocchio/) 和 [VR 遥操作](https://wiki.seeedstudio.com/cn/rebot_t701_ht_vr/)。

通过 ROS 2 话题、服务和轨迹 action 控制机械臂，以及使用 RViz2 和运动学仿真，见 [ROS 2 SDK](https://wiki.seeedstudio.com/cn/rebot_t701_ht_ros2/)。该 SDK 按对应页面单独安装。

  </div>
</div>

</div>

## 常见问题

- **`lsusb` 没有输出**。检查通信板供电和主板 USB-C 数据线，确认固件满足要求。
- **关节无反馈**。先断电，再检查左右臂的 CAN1、CAN2 接线。重新上电后，逐臂读取状态。
- **串口权限不足**。运行 `groups` 检查是否属于 `dialout` 组。加入该组后需注销并重新登录。
