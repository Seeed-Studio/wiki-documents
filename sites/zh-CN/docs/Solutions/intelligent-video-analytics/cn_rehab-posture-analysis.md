---
description: 'reCamera Pro 动作计次与姿态提示：支持的动作、安装机位、部署步骤、计次核对结果、WebSocket 与 MQTT 数据格式'
title: 'reCamera Pro 动作计次与姿态提示'
sidebar_label: '动作计次与姿态提示'
keywords:
  - 动作计次
  - 姿态估计
  - MediaPipe Pose
  - 关节角度
  - 动作提示
  - solution-cli
  - reCamera Pro
  - RV1126B
image: https://sensecraft-statics.seeed.cc/solution-app/recamera_pro/icons/rehab-posture-analysis.png
slug: /solutions/rehab-posture-analysis
sidebar_position: 3
last_update:
  date: 12/31/2026
  author: seeed-solutions-hub
createdAt: '2026-10-30'
updatedAt: '2026-12-31'
url: https://wiki.seeedstudio.com/cn/solutions/rehab-posture-analysis/
generated_from: sensecraft-solutions@rehab_posture_analysis
---

:::caution[使用须知]
次数、角度和动作提示仅供锻炼参考，不是医疗诊断。一次跟踪一个人，头和脚都要在画面里。

深蹲计次用视频核对过，没有经过真人在相机前的验证。坐在镜头近处抬手，可能被误计。
:::

## 这套方案是干什么的

reCamera Pro 在本地运行 MediaPipe Pose，跟踪一个人的 33 个关键点，测量关节角度并计次。结果叠加在相机的实时画面上，也可以通过 WebSocket 和 MQTT 输出。姿态分析不需要云端。

| 动作 | 计次条件 | 动作提示 |
|---|---|---|
| 肩外展 | 手臂抬到 140°（可调）再放下 | 耸肩、躯干侧倾 |
| 屈肘弯举 | 肘弯到 75° 以下再伸到 140° 以上 | 肘外展、躯干后仰 |
| 坐姿伸膝 | 膝伸展后再放到 110° 以下 | 伸膝不到 150°、躯干后靠 |
| 深蹲与坐立 | 膝弯到 120° 再伸到 148° 以上，按三维角度 | 躯干前倾过大（正面和侧面） |

左右手、左右腿分别计次，两侧一起做算 1 次。动作过程中走动、起身或坐下，这一次不计。

- 应用源码：[github.com/Seeed-Studio/recamera-pro-ext-api](https://github.com/Seeed-Studio/recamera-pro-ext-api)
- 选型与部署：[可部署方案页](https://www.seeedstudio.com.cn/solutions/reference-designs/rehab_posture_analysis/deploy)

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/rehab_posture_analysis/features-rom-1c741f39.gif" alt="实时画面上的骨架、关节角度和次数"/>
</div>

---

## 需要哪些硬件

| | 设备 | 配置 |
|---|---|---|
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/g/a/gallery_img_1_1.png" alt="reCamera Pro" width="110" /> | [reCamera Pro (2GB)](https://www.seeedstudio.com/reCamera-Pro-2GB.html) | 瑞芯微 RV1126B · 3 TOPS NPU<br/>2GB LPDDR4 |

---

## 现场怎么部署

### 一、机位

- **高度**：离地约 1 米，放平，不要从天花板俯拍；
- **距离**：2.5–3 米；
- **画面**：头和脚都要入镜，膝盖和脚不要被桌子挡住，避免正对强逆光；
- **朝向**：深蹲可以从正面、侧面、斜侧面或背面拍；弯举要正对相机，从侧面看不准肘外展；
- **多人**：应用先跟踪画面里最大的人。新出现的人识别约 2 秒后才显示，这期间做的动作照样计次。这个人短暂被挡时次数保留，离开后下一个人从 0 开始。

### 二、安装应用

<div class="get_one_now_container" style="text-align: center; margin: 24px 0;">
    <a class="get_one_now_item" href="https://www.seeedstudio.com.cn/solutions/reference-designs/rehab_posture_analysis/deploy" target="_blank" style="display: inline-flex; align-items: center; justify-content: center; background: #8fc31f; color: #ffffff !important; padding: 12px 28px; border-radius: 6px; font-weight: bold; text-decoration: none; font-size: 15px; box-shadow: 0 4px 12px rgba(143,195,31,0.35); line-height: 1.4;">
        <span style="color: #ffffff !important;">查看现场选型与部署指南 🖱️</span>
    </a>
</div><br />

```bash
npm install -g @seeed-studio/solution-cli
solution-cli doctor
solution-cli device scan
solution-cli hub get rehab_posture_analysis --locale zh
```

按[部署指南](https://www.seeedstudio.com.cn/solutions/reference-designs/rehab_posture_analysis/deploy)操作：

1. 登录相机的 Web 页面，在**应用中心 → 应用商店**安装**复健姿态分析**。安装时相机要能访问外网。
2. 运行部署步骤，选择动作并启动应用。这一步会停掉相机上正在运行的其他应用。
3. 在应用卡片上点击**配置**，在**结果显示**里打开**浏览器绘制**并保存。安装后默认是关的。
4. 打开 `https://<camera_ip>/preview` 查看骨架、次数和角度。

---

## 计次核对

把录好的真人视频输入应用，与人工计数比较。

| 视频 | 人工计数 | 应用计数 |
|---|---|---|
| 交替哑铃弯举 | 19 | 19 |
| 杠铃弯举，背景有其他人 | 4 | 4 |
| 哑铃弯举，10 个人（MM-Fit） | 104 | 106 |
| 深蹲，正面（MM-Fit） | 10 | 10 |
| 深蹲，斜侧面，第 1 段 | 4 | 4 |
| 深蹲，斜侧面，第 2 段 | 2 | 2 |
| 深蹲，侧面 | 6 | 7 |
| 深蹲，背面 | 2 | 2 |

- 测试方式为主机视频回放，应用版本 0.4.1。多计的几次是拿起或放下器械。
- 同样的视频送入 reCamera Pro（固件 V1.3.4）核对：交替弯举 19 次，正面深蹲 10 次，侧面深蹲两次测试计 6 次和 7 次。
- 真实相机前的帧率：画面里没人时约 19 帧/秒，有人时约 15–16.5 帧/秒。
- 没有验证：真人在相机前做深蹲。
- MM-Fit 数据集来自 [Zenodo](https://zenodo.org/records/7672767)，CC BY 4.0。
- 计次需要约 8 帧/秒。低于这个帧率时，把应用设置里的“判定生效防抖帧数”改为 2。
- 两肩倾斜小于约 25° 的轻微耸肩通常不会提示。

## 模型

MediaPipe Pose Landmarker（Full），Google 官方权重，Apache-2.0，未重新训练，转换为 RKNN FP16。见[模型卡](https://storage.googleapis.com/mediapipe-assets/Model%20Card%20BlazePose%20GHUM%203D.pdf)。

---

## 数据接口

| 接口 | 地址 | 说明 |
|---|---|---|
| WebSocket | `wss://<camera_ip>/ws/ai/results/v2` | 需要相机网页的登录 |
| RTSP | `rtsp://<camera_ip>:554/main` | 相机视频，不含骨架，需要用户名和密码 |
| MQTT | 自己的服务器 | 见下文 |

应用每帧输出骨架图元和一条 `rehab` 事件：

```json
{
  "kind": "rehab",
  "exercise": "bicep_curl",
  "reps": 11,
  "phase": "peak",
  "status": "COMPENSATION DETECTED",
  "valid": true,
  "rom_deg": 43.0,
  "peak_rom_deg": 71.0,
  "score": 85.0,
  "compensations": ["elbow_flare"],
  "edge": false
}
```

- `phase`、`status` 为当前阶段和状态。深蹲的 `score` 始终为 `null`；从背面拍深蹲时不判断动作，`status` 为 `COUNTING`，`compensations` 为空。
- `edge` 在次数或动作提示变化的那一帧为 `true`。

### MQTT

MQTT 默认关闭。在应用的输出设置里启用，并填写自己的 MQTT 服务器地址。

- **主题**：`recamera/rehab-posture-analysis/state`，其中 `recamera` 是可以修改的基础主题；
- **内容**：默认的 raw 格式发送完整 JSON，`rehab` 事件在 `events` 数组里；选择自定义映射时，只发送动作、次数、阶段、状态、角度、得分和提示这几项。
