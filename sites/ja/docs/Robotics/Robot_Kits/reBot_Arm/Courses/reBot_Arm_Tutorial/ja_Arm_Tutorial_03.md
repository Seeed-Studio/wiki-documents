---
description: Seeed Physical AI ビギナーコースの各ステージで必要なハードウェアと、コントローラ、ロボットアーム、カメラ、マウントの購入リンク。
title: 第3章 - コース向けハードウェア選定
hide_title: true
keywords:
  - reBot
  - B601-DM
  - B601-RS
  - Robotic Arm
  - Hardware
  - Course
image: https://raw.githubusercontent.com/Seeed-Projects/reBot-DevArm/main/media/v1.0.png
slug: /robotics/rebot_physical_ai_course_chapter_3
displayed_sidebar: RebotCourseSidebar
translation:
  skip: [zh-CN]
last_update:
  date: 2026-09-17
  author: ZhuYaoHui
createdAt: '2026-09-17'
updatedAt: '2026-09-25'
url: https://wiki.seeedstudio.com/ja/robotics/rebot_physical_ai_course_chapter_3/
---

import '/src/css/rebot-wiki-style.css';

<div className="rebot-page rebot-course">

<section className="doc-hero doc-hero--single">
  <div>
    <span className="eyebrow">ステージ 1 · 第3章</span>
    <h1>以降のコース向けハードウェア選定</h1>
    <p>取り組むステージに合わせてホストを選び、必要なアーム、カメラ、マウントを確認します。</p>
    <div className="hero-actions">
      <a href="#main-control-unit">メイン制御ユニット</a>
      <a href="#hardware-by-stage">ステージ別ハードウェア</a>
    </div>
  </div>
</section>

<a id="31-hardware-selection-for-subsequent-courses"></a>
<a id="hardware-selection"></a>

## メイン制御ユニット

コースのソフトウェア実行とモデルのデプロイにはホストコンピュータを使います。デスクトップまたはノート PC では、ネイティブの Ubuntu をインストールしてください。macOS と Raspberry Pi の対応状況は各章を確認してください。実習では Windows、WSL、Ubuntu 仮想マシンの使用は推奨しません。

| ホスト | 購入リンク | 数量 | 構成 | ステージ |
| --- | --- | :---: | --- | --- |
| デスクトップまたはノート PC | — | 1 | ネイティブ Ubuntu 22.04、GeForce RTX 4080 以上、VRAM 12 GB 以上、RAM 16 GB 以上。ステージ 8 では RAM 32 GB 以上が必要です。 | 2–8 |
| reComputer Super J4011 | [reComputer Super J4011][j4011] | 1 | Super Mode の NVIDIA Jetson Orin NX 8 GB | 2, 5, 6, 7 |
| reComputer Robotics J4012 | [reComputer Robotics J4012][j4012] | 1 | — | 2, 3, 5, 6, 7 |
| NVIDIA Jetson AGX Thor Developer Kit Bundle | [NVIDIA Jetson AGX Thor Developer Kit Bundle][jetson-thor] | 1 | 128 GB | 2–7 |

## ステージ別ハードウェア

<a id="stage-2"></a>

### ステージ 2: ロボットアームのハードウェアと基本制御

**reBot Arm B601** を 1 台選びます。DM または RS のいずれかです。

| モデル | 購入リンク |
| --- | --- |
| reBot Arm B601 DM | [電源と木工クランプ付き B601 DM バンドル][b601-dm] |
| reBot Arm B601 RS | [電源と木工クランプ付き B601 RS バンドル][b601-rs] |

部品を購入して Seeed Studio の組立ガイドに従うこともできます。電源を自分で用意する場合は、アームの電源要件を満たす Mean Well の純正品を選んでください。

<a id="stage-3"></a>

### ステージ 3: 模倣学習と LeRobot

2 カメラ構成では、手首カメラ 1 台とオーバーヘッドカメラ 1 台を使います。オーバーヘッド視点では 90° または 120° レンズのいずれかを選んでください。

| ハードウェア | 購入リンク | 数量 |
| --- | --- | :---: |
| [reBot Arm B601][stage-2] | DM または RS を選択 | 1 |
| reBot Arm 102 リーダーアーム | [reBot Arm 102 リーダーアーム][leader-arm] · [12 V 電源アダプタ][leader-power] | 1 |
| 720p USB 手首カメラ | [OV9732 100°][ov9732] | 1 |
| オーバーヘッドカメラ | [ET-S231 90°][et-s231-90] · [ET-S231 120°][et-s231-120]（いずれか一方） | 1 |
| 手首カメラマウント | [reBot UVC32 マウントキット][uvc32-mount] | 1 |
| 第三者視点カメラマウント | [reBot B601 用 LeRobot カメラマウント][third-person-mount] | 1 |

<a id="stage-4"></a>

### ステージ 4: VLA と Isaac GR00T {#stage-4-vla-and-isaac-groot}

ステージ 3 のハードウェアを再利用できます。

| ハードウェア | 購入リンク | 数量 |
| --- | --- | :---: |
| [reBot Arm B601][stage-2] | DM または RS を選択 | 1 |
| reBot Arm 102 リーダーアーム | [reBot Arm 102 リーダーアーム][leader-arm] · [12 V 電源アダプタ][leader-power] | 1 |
| 720p USB 手首カメラ | [OV9732 100°][ov9732] | 1 |
| オーバーヘッドカメラ | [ET-S231 90°][et-s231-90] · [ET-S231 120°][et-s231-120]（いずれか一方） | 1 |
| 手首カメラマウント | [reBot UVC32 マウントキット][uvc32-mount] | 1 |
| 第三者視点カメラマウント | [reBot B601 用 LeRobot カメラマウント][third-person-mount] | 1 |

<a id="stage-5"></a>

### ステージ 5: ロボットアームの数学とモーション制御

[reBot Arm B601][stage-2] を 1 台使います。DM または RS のいずれかです。

<a id="stage-6"></a>

### ステージ 6: ロボットアームのビジョンと自律把持

[reBot Arm B601][stage-2] を 1 台使います。深度カメラを **1 台**選び、対応する[手首マウント](#wrist-camera-mounts)を用意してください。

| 深度カメラ | 購入リンク | 対応する手首マウント |
| --- | --- | --- |
| Intel RealSense D435i | [Intel RealSense D435i][realsense-d435i] | [D435i / Gemini 2 キット][d435i-gemini-2-mount] |
| Orbbec Gemini 2 | [Orbbec Gemini 2][gemini-2] | [D435i / Gemini 2 キット][d435i-gemini-2-mount] |
| Orbbec Gemini 335Lg | [Orbbec Gemini 335Lg][gemini-335lg] | 手首カメラ追従アプリケーションの比較用のみ |
| Orbbec Gemini 336 | [Orbbec Gemini 336][gemini-336] | カメラガイドの取り付け注意を参照 |
| Orbbec Gemini 305 | [Orbbec Gemini 305][gemini-305] | [D405 / Gemini 305 キット][d405-gemini-305-mount] |
| Intel RealSense D405 | [Intel RealSense D405][realsense-d405] | [D405 / Gemini 305 キット][d405-gemini-305-mount] |

その他の選択肢と用途別の互換性は、[カメラの選択][camera-guide]を参照してください。

<a id="stage-7-ros2-and-robot-system-integration"></a>

<a id="stage-7"></a>

### ステージ 7: ROS 2 とロボットシステム統合

[reBot Arm B601][stage-2] を 1 台使います。DM または RS のいずれかです。

<a id="stage-8"></a>

### ステージ 8: MuJoCo と Isaac Sim によるロボットアームシミュレーション

ネイティブ Ubuntu 22.04、RAM 32 GB 以上、GeForce RTX 4080 以上のホストを使います。仮想現実同期の演習では [reBot Arm B601][stage-2] が 1 台必要です。

## 音声インタラクション用アクセサリ {#voice-accessories}

第 30 章では [B601 DM](#stage-2) を使います。注文前に、すでに持っているアクセサリを確認してください。

| アクセサリ | 仕様 | 購入リンク |
| --- | --- | --- |
| マイクアレイ | reSpeaker XVF3800 | [reSpeaker XVF3800][respeaker-xvf3800] |
| 木工用クランプ | 6-Inch G-Clamp | [6-Inch G-Clamp][g-clamp] |
| 電源 | 24 V DC、定格 14.6 A | [reBot Arm B601-DM 用電源アダプタキット][b601-dm-power] |

## 手首カメラマウント

手首カメラに合うマウントを 1 つ選びます。キットを購入するか、3D プリント用の STEP モデルをダウンロードできます。

| 対応カメラ | 購入リンク | 印刷用モデル |
| --- | --- | --- |
| OV9732 720p USB カメラ、または ET-S231 90° / 120° USB カメラ | [UVC32 マウントキット][uvc32-mount] | [UVC32 STEP][uvc32-step] |
| Intel RealSense D435i または Orbbec Gemini 2 | [D435i / Gemini 2 マウントキット][d435i-gemini-2-mount] | [D435i / Gemini 2 STEP][d435i-gemini-2-step] |
| Intel RealSense D405 または Orbbec Gemini 305 | [D405 / Gemini 305 マウントキット][d405-gemini-305-mount] | [D405 / Gemini 305 STEP][d405-gemini-305-step] |

## 関節アクチュエータ {#joint-actuators}

アクチュエータ種別の違いは、[B601 DM と RS の比較](/ja/robotics/rebot_physical_ai_course_chapter_2/#parameter-comparison)を参照してください。

| アクチュエータ | 購入リンク |
| --- | --- |
| Damiao DM4340P | [Damiao DM4340P][dm4340p] |
| RoboStride 00 | [RoboStride 00][robostride-00] |

</div>

[stage-2]: #stage-2-robotic-arm-hardware-and-basic-control
[j4011]: https://www.seeedstudio.com/reComputer-Super-J4011-p-6445.html
[j4012]: https://www.seeedstudio.com/reComputer-Robotics-J4012-p-6505.html
[jetson-thor]: https://www.seeedstudio.com/NVIDIAr-Jetson-AGX-Thortm-Developer-Kit-Bundle.html
[b601-dm]: https://www.seeedstudio.com/reBot-Arm-B601-DM-Assembled-Kit-with-Power-Supply-Bundle.html
[b601-rs]: https://www.seeedstudio.com/reBot-Arm-B601-RS-Bundle-p-6898.html
[leader-arm]: https://www.seeedstudio.com/Star-Arm-102-p-6765.html
[leader-power]: https://www.seeedstudio.com/AC-DC-Power-Adapter-DC5521-Male-12V-2A-1500mm-p-6839.html
[ov9732]: https://www.seeedstudio.com/Camera-Module-OV9732-1MP-100-USB2-0-USB2-0-L38-W38-H16-05mm-p-6982.html
[et-s231-90]: https://www.seeedstudio.com/ET-S231-90-USB-Camera-p-6684.html
[et-s231-120]: https://www.seeedstudio.com/ET-S231-120-USB-Camera-p-6683.html
[third-person-mount]: https://www.seeedstudio.com/Robot-Arm-Camera-Mount-for-LeRobot-SO-10-reBot-B601-p-7003.html
[realsense-d435i]: https://www.seeedstudio.com/Intel-RealSense-Depth-Camera-D435i-p-4423.html
[gemini-2]: https://www.seeedstudio.com/Orbbec-Gemini-2-3D-Camera-p-6464.html
[gemini-335lg]: https://www.seeedstudio.com/Orbbec-Gemini-335LG-3D-Camera-p-6541.html
[gemini-336]: https://www.seeedstudio.com/Orbbec-Gemini-336-3D-Camera-3D-p-6662.html
[gemini-305]: https://www.seeedstudio.com/Orbbec-Gemini-305-p-7053.html
[realsense-d405]: https://www.seeedstudio.com/RealSense-D405-3D-Camera-p-6758.html
[uvc32-mount]: https://www.seeedstudio.com/reBot-UVC-32x32-Wrist-camera-bracket-kit-p-7043.html
[d435i-gemini-2-mount]: https://www.seeedstudio.com/reBot-Intel-D435i-Gemini-2-Wrist-camera-bracket-kit-p-7041.html
[d405-gemini-305-mount]: https://www.seeedstudio.com/reBot-Intel-D405-Gemini-D305-Wrist-camera-bracket-kit-p-7042.html
[uvc32-step]: https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/camera-mounts/b601-camera-mounts/UVC32_mount.step
[d435i-gemini-2-step]: https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/camera-mounts/b601-camera-mounts/D435_Gemini2_Mount.step
[d405-gemini-305-step]: https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/camera-mounts/b601-camera-mounts/D405_305_Mount.step
[camera-guide]: https://wiki.seeedstudio.com/rebot_arm_b601_rs_camera_follow/#choose-your-camera
[respeaker-xvf3800]: https://www.seeedstudio.com/ReSpeaker-XVF3800-4-Mic-Array-With-XIAO-ESP32S3-p-6489.html
[g-clamp]: https://www.seeedstudio.com/6-Inch-G-Clamp-p-6912.html
[b601-dm-power]: https://www.seeedstudio.com/Power-Adapter-Kit-for-reBot-Arm-B601-DM-p-6874.html
[dm4340p]: https://www.seeedstudio.com/DM4340P-Actuator-p-6663.html
[robostride-00]: https://www.seeedstudio.com/Robostride-00-Actuator-p-6664.html
