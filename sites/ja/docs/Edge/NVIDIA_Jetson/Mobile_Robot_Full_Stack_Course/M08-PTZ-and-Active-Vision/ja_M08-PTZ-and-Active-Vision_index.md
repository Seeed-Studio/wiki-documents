---
title: "NVIDIA Jetson モバイルロボット M08：PTZ ジンバルとアクティブビジョン"
description: "移動ロボットのフルスタックコース：M8 実行レイヤー：ジンバルとアクティブビジョン"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_m_ptz_and_active_vision_overview
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 実験コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# M8 実行レイヤー：ジンバルとアクティブビジョン

[英語](/ja/jetson_mobile_robot_m_ptz_and_active_vision_overview)

> 画像を受け取るだけでなく、どこを見るかを決めましょう。

認識と意思決定の章では、環境がどのようなものか、どこへ向かうかを扱いました。実行レイヤーでは、ロボットは情報を得るために動く必要があります。このモジュールでは、2軸ジンバルを題材に、まずパッシブビジョンとアクティブビジョンの違いを学び、次に画像上の誤差をモーターの角度に変換する制御ループを扱い、最後に Jetson 上でカメラとサーボを組み合わせ、動くターゲットを視野内に捉え続けます。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/01-gimbal-hardware.png" alt="A dual-axis motorized gimbal" /></div>

*カメラモジュールを搭載した2軸電動ジンバル。水平・垂直方向に回転して視野の向きを変えます。*

## このモジュールの学習方法

| 章 | 中心となる問い | 成果 |
| --- | --- | --- |
| [8.1 ジンバルモーター制御とアクティブターゲット追跡](/ja/jetson_mobile_robot_gimbal_motor_control_active_target) | 検出ボックスのずれはどのようにジンバルの角度指令に変換されるか？ | バナナ追跡の実行記録 |
| 8.2 ジンバルとシャーシの協調およびビジュアルサーボ（作成中） | シャーシはターゲットの方向を向くだけでなく、どのように追従するか？ | ターゲット追従実験 |

8.1 は単独で学習できます。USB カメラを備えた Jetson、位置フィードバック付きのサーボジンバル、検出可能なターゲットが必要です。8.2 では移動シャーシを追加し、ターゲットの追跡から追従へと機能を拡張します。

## ディレクトリ構成

```text
M08-PTZ-and-Active-Vision/
├── README.md                        # this page
├── README_zh_CN.md
└── 8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/
    ├── README_en_US.md              # chapter text and lab procedure
    ├── README_zh_CN.md
    └── assets/images/               # figures
```

関連コードがリポジトリに追加され次第、モジュール単位のチェックサム一覧を追加します。

## 前提知識とハードウェア

8.1 を始める前に、カメラによる撮像と検出ボックスについて理解しておくと役立ちます（M2 と M4 の関連する章を参照）。この章は M6 のマッピングとナビゲーションの内容には依存しません。実習では、Linux ターミナルと Python の基本的なスキルを前提とします。

| 項目 | 8.1 で使用する機器 |
| --- | --- |
| コンピューティング | reComputer Robotics J5012 |
| ビジョン | Orbbec Gemini 335Lg USB 深度カメラ |
| 駆動 | WHEELTEC C06 2軸サーボジンバル + 12 V 外部電源 |
| ターゲット | バナナ1本（検出しやすく、形状が安定している） |

同等の機器で代用できますが、その場合はデバイスノードとジンバル制御プログラムを適宜調整する必要があります。

## 現在の状況

**8.1 の本文：** 英語版と中国語版が完成しています。アクティブビジョンの概念、ジンバルの構造、画像上の誤差の計算、PID の基礎、技術的な課題、実習の全手順を扱います。

**8.2 ジンバルとシャーシの協調：** 作成中です。移動シャーシを導入し、ビジュアルサーボ、距離の維持、ジンバルが可動限界に達した際の協調を扱います。

**コード：** このリポジトリにはまだ含まれていません。実習のコマンドは、実験用マシン上の `~/active-gimbal-lab` を参照します。このディレクトリには、2つの実行用スクリプト `gimbal_move.py` と `active_gimbal_tracking.py` が含まれています。コードを整理してリポジトリに追加した後、実行手順をここに記載します。

## 関連情報

- [8.1 ジンバルモーター制御とアクティブターゲット追跡](/ja/jetson_mobile_robot_gimbal_motor_control_active_target)
- [コース概要](/ja/jetson_mobile_robot_course_overview)

---

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。ご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
