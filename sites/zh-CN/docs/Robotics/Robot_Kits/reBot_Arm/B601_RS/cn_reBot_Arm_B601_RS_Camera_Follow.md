---
title: reBot-RS 腕部相机手掌跟随
description: 使用腕部深度相机识别手掌，控制 reBot Arm B601-RS 跟随并通过捏合操作夹爪。
slug: /rebot_arm_b601_rs_camera_follow
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp
keywords:
  - reBot Arm
  - B601-RS
  - hand tracking
  - depth camera
  - visual servoing
---
import ArmPurchaseButtons from '@site/src/components/robotics/ArmPurchaseButtons';

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';

export const CompactPurchaseLink = ({href, children, ...props}) => (
  <span className="rebot-buy-button-group" style={{margin: '0 auto'}}>
    <span className="rebot-buy-button-glow" aria-hidden="true" />
    <a className="rebot-buy-button" href={href} target="_blank" rel="noopener noreferrer"
      style={{minHeight: '2rem', padding: '0.3rem 0.65rem', gap: '0.3rem', fontSize: '0.875rem'}} {...props}>
      <span>{children}</span>
      <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" fill="none">
        <path className="rebot-buy-button-arrow-line" d="M0 5h7" />
        <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4" />
      </svg>
    </a>
  </span>
)

# reBot-RS 腕部相机手掌跟随

<div align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp" alt="reBot Arm B601-RS 机械臂" />
</div>

<ArmPurchaseButtons product="B601-RS" tmallUrl="https://detail.tmall.com/item.htm?id=1057521963559" />

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.10-blue.svg" alt="参考环境：Python 3.10" />
  <img src="https://img.shields.io/badge/Platform-Linux-orange.svg" alt="平台：Linux" />
  <img src="https://img.shields.io/badge/Camera-RGB--D-green.svg" alt="相机：RGB-D 深度相机" />
  <img src="https://img.shields.io/badge/Tracking-MediaPipe-yellow.svg" alt="手部识别：MediaPipe" />
</p>

<p align="center">
  <strong>腕部深度感知 · 手掌跟随 · 捏合控制夹爪 · 本地网页预览</strong>
</p>

本教程介绍如何运行 [reBot RS Camera Follow](https://github.com/Yang-Ci/reBot_RS_Camera-Follow)：腕部深度相机采集彩色与深度图像，程序识别手掌位置并计算机械臂跟随指令。您还可以用拇指与食指的捏合动作控制夹爪，并在本地网页查看相机画面、关节状态和机械臂模型。

项目将手部关键点与对齐后的深度数据结合，估计掌心的三维位置，再经过滤波、坐标变换和运动学计算生成关节指令。网页用于预览和管理控制进程；关节显示可能来自反馈、指令或估算，请以页面的数据来源标识为准。

<GitHubStarButton
  owner="Yang-Ci"
  repo="reBot_RS_Camera-Follow"
  ariaLabel="在 GitHub 上为 reBot_RS_Camera-Follow 点亮 Star"
/>

:::warning 真机安全
初始化会使能机械臂并移动到 HOME；退出也会使机械臂回零。开始前清空整个运动范围，确认机械臂固定、电源和 CAN 正常，检查 HOME 路径，并确保硬件急停可用。首次运行及更换硬件后应从低速、小范围开始。软件保护和网页显示不能代替碰撞检测或硬件急停。
:::

## 系统架构与实现思路

### 系统架构

<p align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/camera_follow/system-architecture-zh-dark.png" alt="系统架构：腕部相机采集图像，Linux 主机处理后经 CAN 控制机械臂，并接收关节反馈；本地网页显示状态。" />
</p>

相机向主机提供彩色和深度帧，主机处理后通过 CAN 控制机械臂并接收关节反馈。本地网页管理控制程序、显示预览和状态。

视觉线程获取相机帧并识别手部；伺服线程读取最新目标，利用机械臂模型和相机位姿计算关节指令。网页通过本机服务启动和管理控制程序，并接收状态；网页本身不直接连接 CAN。页面显示可能来自实际反馈、指令或模型估算，请以数据来源标识为准。

### 手掌跟随与夹爪控制流程

<p align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/camera_follow/following-workflow-zh-dark.png" alt="手掌跟随流程：识别三维掌心、生成跟随目标、驱动机械臂；夹爪流程：提取指尖、计算捏合距离、控制夹爪。" />
</p>

手掌跟随依次识别三维掌心、计算跟随目标并驱动机械臂；夹爪控制则通过指尖位置和捏合距离生成开合指令。

相机安装在腕部，因此控制计算需要将相机坐标转换到机械臂坐标。手掌短时丢失时程序可能有限外推，较长时间丢失后保持；重新识别后可能继续运动。捏合控制与跟随共用手部检测结果，也可在网页选择保持夹爪当前位置。

## 准备工作

- 一台已完成基本配置的 reBot Arm B601-RS、供电设备和可用的 CAN 接口。可先参考 [reBot-RS 快速入门](https://wiki.seeedstudio.com/cn/rebot_b601_rs_getting_started/)。
- 一台运行 Linux 的电脑，参考环境为 Python 3.10；项目依赖相机 SDK、Pinocchio 和 motorbridge，具体系统库与设备权限取决于机器。
- 安装在腕部的深度相机和适配支架。网页支持选择 Gemini 2、Gemini 305、Gemini 336 或 RealSense D435i；不同相机的位姿要求见下文。

## 选择相机（Choose Your Camera） {#choose-your-camera}

如果手掌与腕部相机的距离通常在 7–50 cm 之间，建议选择 Gemini 305。下表中的 Gemini 335Lg 仅供对比，跟随程序的网页界面暂未提供该型号的选项。

| <span style={{display: "inline-block", minWidth: "5em"}}>参数</span> | [<u>Gemini 2</u>](https://www.seeedstudio.com/Orbbec-Gemini-2-3D-Camera-p-6464.html) | [<u>Gemini 335Lg</u>](https://www.seeedstudio.com/Orbbec-Gemini-335LG-3D-Camera-p-6541.html) | [<u>Gemini 336</u>](https://www.seeedstudio.com/Orbbec-Gemini-336-3D-Camera-3D-p-6662.html) | [<u>Gemini 305</u>](https://www.seeedstudio.com/Orbbec-Gemini-305-p-7053.html) | [<u>RealSense D435i</u>](https://www.seeedstudio.com/Intel-RealSense-Depth-Camera-D435i-p-4423.html) |
| --- | --- | --- | --- | --- | --- |
| **购买链接** | <CompactPurchaseLink href="https://www.seeedstudio.com/Orbbec-Gemini-2-3D-Camera-p-6464.html" aria-label="点击购买 Gemini 2（Seeed Studio 商城）">点击购买</CompactPurchaseLink> | <CompactPurchaseLink href="https://www.seeedstudio.com/Orbbec-Gemini-335LG-3D-Camera-p-6541.html" aria-label="点击购买 Gemini 335Lg（Seeed Studio 商城）">点击购买</CompactPurchaseLink> | <CompactPurchaseLink href="https://www.seeedstudio.com/Orbbec-Gemini-336-3D-Camera-3D-p-6662.html" aria-label="点击购买 Gemini 336（Seeed Studio 商城）">点击购买</CompactPurchaseLink> | <CompactPurchaseLink href="https://www.seeedstudio.com/Orbbec-Gemini-305-p-7053.html" aria-label="点击购买 Gemini 305（Seeed Studio 商城）">点击购买</CompactPurchaseLink> | <CompactPurchaseLink href="https://www.seeedstudio.com/Intel-RealSense-Depth-Camera-D435i-p-4423.html" aria-label="点击购买 RealSense D435i（Seeed Studio 商城）">点击购买</CompactPurchaseLink> |
| **适用场景** | 通用机器人视觉与 SLAM | 工业机器人、自主移动机器人（AMR）及长距离布线 | 户外机器人及复杂光照环境 | 机械臂腕部安装与近距离抓取 | 移动机器人与视觉惯性 SLAM |
| **深度技术** | 主动红外双目视觉 | 主动和被动双目视觉 | 主动和被动双目视觉 | 被动双目视觉 | 主动红外双目视觉 |
| **推荐距离** | 0.2–5 m | 0.25–6 m | 0.26–3 m | 7–50 cm | 0.3–3 m |
| **工作范围** | 0.15–10 m | 0.17–20 m+ | 0.10–20 m+ | 4–100 cm+ | 约 0.2–10 m |
| **深度分辨率** | 1280 × 800 @ 30 fps | 1280 × 800 @ 30 fps<br />848 × 480 @ 60 fps | 1280 × 800 @ 30 fps | 1280 × 800 @ 30 fps<br />848 × 480 @ 60 fps | 1280 × 720 @ 30 fps<br />848 × 480 @ 90 fps |
| **彩色分辨率** | 1920 × 1080 @ 30 fps | 1280 × 800 @ 60 fps | 1920 × 1080 @ 30 fps | 1280 × 800 @ 60 fps | 1920 × 1080 @ 30 fps |
| **彩色快门** | 卷帘快门 | 全局快门 | 卷帘快门 | 全局快门 | 卷帘快门 |
| **IMU** | 支持 | 支持 | 支持 | 无 | 支持 |
| **连接方式** | USB 3.0 Type-C | GMSL2（FAKRA-Z）或 USB | USB 3.0 Type-C | USB 3.0/2.0 Type-C | USB 3.1 Gen 1 Type-C |
| **防护等级** | IP5X | IP65 | IP5X | IP54 | 无 IP 防护等级 |
| **尺寸** | 90 × 25 × 30 mm | 124 × 29 × 36 mm | 90 × 25 × 30.7 mm | 42 × 42 × 23 mm | 90 × 25 × 25 mm |
| **重量** | 98 g | 164 g | 99 g | 68 g | 75 g |
| **主要优势** | 测距范围广，适合通用三维感知 | GMSL2 连接牢固，传输距离可达 15 m，具备工业级防护 | 滤光片可滤除可见光，减少眩光、阴影和户外强光对测深的干扰 | 体积小，针对近距离深度感知优化 | 广视场全局快门深度相机配合内置 IMU，适合运动跟踪 |

要达到表中所列的防护等级，请为 Gemini 335Lg、336 和 305 选用相应防护等级的线缆，并将其固定好。

## 选择相机支架

Gemini 2、D435i 和 Gemini 336 使用 V1 平视支架，分别配有各自的相机 URDF。下图展示共用支架的 STL 模型：

<p align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/camera_follow/gemini2-level-mount.png" alt="Gemini 2、Gemini 336 与 D435i 共用支架的立体、俯视和侧视图" />
</p>

可从[共用支架目录](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/tree/main/models/wrist_camera/gemini2-gemini336-d435i)获取 STEP 和 STL 文件。

Gemini 305 使用单独的居中平视支架，下图为其 STL 模型预览。该支架也可供 D405 使用，但本教程的跟随程序相机选项以项目实际支持为准。

<p align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/camera_follow/gemini305-level-mount.png" alt="Gemini 305 和 D405 共用支架的立体、俯视和侧视图" />
</p>

可查看[支架 STL 模型](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/models/wrist_camera/meshes/Gemini305_D405_Mount.stl)和[模型说明](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/models/wrist_camera/README.md)。Gemini 305 的相机外壳在 URDF 模型中为近似表示。

不同相机的光心和安装位置不同。以上位姿为 CAD 名义装配，使用前应核对固定方式、视野和 URDF 与实际安装是否一致，再低速验证运动方向。

## 安装项目和依赖

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>获取项目并创建环境</h4>
    <p className="rebot-step-label">第 1 步</p>

在 Linux 终端中运行：

```bash
git clone https://github.com/Yang-Ci/reBot_RS_Camera-Follow.git
cd reBot_RS_Camera-Follow
python3.10 -m venv .venv-arm
.venv-arm/bin/python -m pip install -r requirements.txt
```

根据相机安装并验证相应 SDK。D435i 还需要在该环境中安装 RealSense Python 绑定：

```bash
.venv-arm/bin/python -m pip install 'pyrealsense2>=2.54'
```

项目的 [requirements-d435i.txt](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/requirements-d435i.txt) 提供 D435i 纯视觉环境的依赖组合；真机控制还需要主依赖。安装失败时，检查 Python 版本、系统库、设备权限和相机 SDK。
  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>检查项目内资源</h4>
    <p className="rebot-step-label">第 2 步</p>

机械臂控制库、RS URDF、网页模型和浏览器手部识别资源已包含在本仓库中，不需要克隆其他项目或设置资源路径。可在项目根目录检查这些文件：

```bash
ls vendor/rebot_control
ls assets/robot/description/urdf/ReBot_Arm_RS.urdf
ls web/lib/mediapipe
```

以上命令应列出对应目录或文件。Python 依赖和相机 SDK 仍需安装；集成资源及来源见[仓库资源说明](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/assets/README.md)。
  </div>
</section>
</div>

## 核对相机位姿

Gemini 2、D435i、Gemini 305 和 Gemini 336 默认使用各自 URDF 的 CAD 名义相机位姿，无需手眼标定文件。Gemini 2、D435i 和 Gemini 336 使用对应的 V1 平视版模型；D435i 根据当前彩色或红外图像选择光学坐标。Gemini 305 使用居中平视支架模型。

使用前应确认相机和支架的实际安装与所选 URDF 一致，再低速核对运动方向。CAD 名义位姿不是实测结果；有关模型和安装细节，参见[腕部模型说明](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/models/wrist_camera/README.md)。

## 先检查相机画面

在项目根目录启动网页服务：

```bash
python3 web/server.py
```

在同一台电脑打开 [http://127.0.0.1:8765](http://127.0.0.1:8765)。网页服务仅监听本机。选择“真机控制”，选择实际连接的相机并点击“打开摄像头”，在连接机械臂前检查画面。Gemini 预览的深度小窗可用于检查是否有深度数据，但不能作为测距或安全保护装置。

如需使用“电脑摄像头模拟”，在页面中切换模式、点击“开启摄像头”并允许浏览器访问。此模式只驱动网页模型，不控制真机，也不估计手掌深度或执行末端逆运动学。

也可以使用 Gemini 336 只运行视觉、不连接机械臂：

```bash
.venv-arm/bin/python palm_follow_grasp.py --camera gemini336 --no-arm
```

如果无画面，检查相机连接、设备权限、SDK 和是否有其他程序占用相机。网页模型不显示时，检查仓库中的 `assets/` 和 `web/lib/` 资源是否完整。

## 启动真机跟随

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>检查设备和工作区</h4>
    <p className="rebot-step-label">第 1 步</p>

关闭其他占用 CAN 的控制程序，确认相机位姿、关节零位、HOME、工作区和硬件急停。确认从当前位置到 HOME 及回零的路径均无障碍。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>选择相机与低速预设</h4>
    <p className="rebot-step-label">第 2 步</p>

在网页中选择相机，建议首次使用“低速验证”，并将夹爪设为“保持当前位置”。低速预设的跟随增益和水平增益均为 1.5，末端速度上限为 0.10 m/s；设置只作用于本次启动，不写入配置文件。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>初始化真机</h4>
    <p className="rebot-step-label">第 3 步</p>

点击“初始化真机”。程序接管相机、使能机械臂并移动到 HOME；观察实际运动，到位后等待开始指令。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">4</span>
  <div className="rebot-step-content">
    <h4>开始手掌跟随</h4>
    <p className="rebot-step-label">第 4 步</p>

按 `R`、点击“开始跟随”，或持续张开手掌 3 秒启动。缓慢移动手掌，先验证实际运动方向和跟随范围。选择“捏合控制”后，可在跟随启用期间用拇指和食指控制夹爪。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">5</span>
  <div className="rebot-step-content">
    <h4>暂停与退出</h4>
    <p className="rebot-step-label">第 5 步</p>

按空格暂停。点击“退出并回零”或按 `Q` / `Esc` 请求停止跟随、回零并失能。初始化期间的退出请求会等初始化结束后执行；紧急情况使用硬件急停。

  </div>
</section>
</div>

手掌短时丢失时程序可能有限外推，较长时间丢失后保持；重新识别后可能自动继续运动。反馈或桌面保护锁定暂停后，需人工按 `R` 或点击恢复。网页模型及夹爪显示可能是指令或估算，不能作为实际位置的安全依据。详细操作和保护条件参见[网页说明](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/web/README.md)。

## 参数和故障排查

| 情况 | 检查方法 |
| --- | --- |
| 网页能预览但无法初始化 | 检查相机型号、URDF 模型、CAN、HOME、关节零位及页面报错。 |
| 跟随方向或位置异常 | 立即暂停并检查实际相机安装方向、手眼变换、URDF 和关节零位；不要靠提高速度掩盖问题。 |
| 无法识别手掌或深度 | 检查光照、手掌是否在视野内，以及深度画面和设备连接；避免遮挡。 |
| 机械臂未响应或保护暂停 | 检查 CAN 是否被其他程序占用、设备反馈和页面提示；不要绕过反馈保护。 |

`config/follow.yaml` 管理跟随距离、增益、速度和工作空间等参数；Gemini 336 在未指定自定义配置时还会叠加 `config/follow_gemini336.yaml`。`config/grasp.yaml` 管理捏合到夹爪的映射。命令行选项可通过下列命令查看：

```bash
.venv-arm/bin/python palm_follow_grasp.py --help
```

:::warning
`--no-arm` 才是只运行视觉的选项；`--no-gripper` 和 `--no-follow` 仍会连接机械臂。修改配置或更换硬件后，应重新检查并低速验证。
:::

## 更多资源

- [项目仓库与最新 README](https://github.com/Yang-Ci/reBot_RS_Camera-Follow)
- [网页使用及数据来源](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/web/README.md)
- [标定、控制与诊断技术手册](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/docs/技术手册.md)
- [集成资源及来源](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/assets/README.md)
