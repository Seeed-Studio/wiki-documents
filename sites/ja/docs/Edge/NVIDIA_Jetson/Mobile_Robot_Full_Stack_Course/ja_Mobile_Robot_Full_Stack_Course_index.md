---
title: "移動ロボットのフルスタック開発実践"
description: "移動ロボットのフルスタック講座：移動ロボットのフルスタック開発実践"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_course_overview
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 実験用コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

<div align="center">

# 移動ロボットのフルスタック開発実践

### reComputer J501（Jetson AGX Orin）をベースにした、身体性知能と自律システムのオープンソース講座

センサー統合、AI による認識、SLAM、自律ナビゲーションから、意味理解、アクティブビジョン、ロボットによる把持まで、移動ロボット開発の一連の流れを構築します。

[![ステータス](https://img.shields.io/badge/Status-Work%20in%20Progress-orange)](#プロジェクトのステータス)
[![プラットフォーム](https://img.shields.io/badge/Platform-reComputer%20J501-76B900)](#ハードウェアとソフトウェア)
[![JetPack](https://img.shields.io/badge/JetPack-6.2-76B900)](#ハードウェアとソフトウェア)
[![ROS](https://img.shields.io/badge/ROS%202-Humble-22314E)](#ハードウェアとソフトウェア)
[![ライセンス](https://img.shields.io/badge/License-TBD-lightgrey)](#オープンソースライセンス)

</div>

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/images/readme_en.png" alt="image" /></div>

## プロジェクト概要

このプロジェクトは、ロボット開発者、AI エンジニア、大学生を対象としたオープンソースの実践講座です。**Seeed Studio reComputer J501（Jetson AGX Orin 32GB/64GB）**を中核となるコンピューティングプラットフォームとして使用し、以下の内容を扱います：

```text
Perception -> Cognition -> Decision -> Actuation -> Deployment
```

この講座では、個々のアルゴリズムを単独で解説するのではなく、実機ロボットでのシステム統合を重視します。コンテンツは順次公開されます。このプロジェクトに興味がある方は、スターを付けて、ぜひ一緒に貢献してください。


## 講座の特長

- **包括的な技術スタック**：Jetson、ROS 2、ビジョン、LiDAR、SLAM、Nav2、VLN、ロボットアーム、デプロイの最適化を網羅します。
- **段階的な学習**：センサーと座標系の基礎から始め、ナビゲーション、意味理解、把持へと進みます。
- **実機での実践**：J501、カメラ、LiDAR、シャーシ、PTZ、ロボットアームを主な検証プラットフォームとして使用します。
- **検証可能な各章の成果物**：各モジュールでコード、設定、実験手順、期待される結果、よくある問題を提供します。
- **エンジニアリング重視**：講座の最後には TensorRT、DeepStream、Isaac ROS、システム監視、OTA を扱います。


<a id="project-status"></a>

## 講座のモジュール

この講座は、全体で**11 モジュール、約 43 時間**を予定しています。**2026 年 7 月 22 日**から、2 週間ごとに 1 モジュールを完成させる計画です。大きな変更がなければ、**2026 年 12 月 22 日**までにすべてのモジュールを完成させる予定です。

| モジュール | テーマ                                                                                                                                    | 主な内容                                                                                   | ステータス                                                               |
| ------ | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| M1     | プラットフォームの紹介と開発環境                                                                                        | J501、JetPack、Docker、ROS 2                                                                   | ✅ 完了                                                          |
| M2     | ビジョンシステムの基礎                                                                                                                | CSI、GMSL2、RGB-D、キャリブレーション、BEV                                                            | ✅ 完了                                                          |
| M3     | LiDAR とマルチセンサー融合                                                       | LiDAR、IMU、GNSS、CAN-FD、PTP、EKF                                                             | ✅ 完了                                                          |
| M4     | AI ビジョンとエッジアクセラレーション                                                                                                          | YOLO、追跡、セグメンテーション、6D 姿勢、Isaac ROS                                               | ✅ 完了                                                          |
| M5     | 3D 再構成と SLAM                                                                                                               | ORB-SLAM3、Fast-LIO、R3LIVE、3DGS、セマンティックマップ                                               | ✅ 完了                                                      |
| M6     | [意思決定層：自己位置推定、ナビゲーション、経路計画](M06-Localization-Navigation-and-Path-Planning/M06-Localization-Navigation-and-Path-Planning_index.md) | LiDAR マッピング、地図の保存、AMCL による再位置推定、グローバル・ローカル経路計画、点群による障害物検出 | ✅ 完了 |
| M7     | [視覚言語ナビゲーション](M07-Vision-Language-Navigation/M07-Vision-Language-Navigation_index.md) · [コード](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/code/README.md) | VLN の基礎、LightNav の原理、Jetson シャーシのシミュレーション、冷蔵庫へのナビゲーションデモ | ✅ 完了 |
| M8     | [実行層：ジンバルとアクティブビジョン](M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking.md) | PTZ 制御、ターゲット追跡、シャーシとの連携 | ✅ 完了 |
| M9     | ロボットアームとマニピュレーション                                                                                                             | MoveIt 2、Pinocchio、ハンドアイキャリブレーション、GraspNet                                            | ⏳ 予定                                                            |
| M10    | 統合プロジェクト                                                                                                                      | 点検、BEV+3DGS、VLN、意味情報に基づく把持                                                   | ⏳ 予定                                                            |

> 各モジュールの公開後、進捗ステータスを `✅ Completed` に更新し、対応するドキュメント、コード、設定、テスト結果、デモ動画も公開します。


<a id="hardware-and-software"></a>

## 主要ハードウェア

| カテゴリ | 推奨構成 |
|---|---|
| メインコントローラー | [reComputer Robotics J5012](https://www.seeedstudio.com/reComputer-Robotics-J5012-with-GMSL-extension-board-p-6682.html) |
| ビジョン | CSI / GMSL2 / RGB-D カメラ |
| 自己位置推定 | LiDAR、IMU、GNSS |
| 駆動系 | 移動式シャーシ、2 軸 PTZ、reBot または互換ロボットアーム |
| バス | CAN-FD、UART、Ethernet |
| 電源 | 移動ロボット用電源システム |

すべてのハードウェアを一度に購入する必要はありません。初期のモジュールは J501 とカメラ 1 台だけで完了できます。ナビゲーションやロボットアームに関連するハードウェアは、後から段階的に追加できます。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/images/amr_structural_frame.jpg" alt="image" /></div>

### シャーシの BOM

最新の BOM（部品表）は [GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course) から入手できます。

### DM-H65 シャーシ用 Python SDK

リポジトリには、インストール可能な [DM-H65 二輪シャーシ用 Python SDK](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/README.md) が含まれています。SocketCAN 通信、差動駆動制御、CLI 診断、Jetson サービス、リモートデバッグ用 WebUI を備えています。この統合は Python のみで、C++ の実装は含まれていません。


## リポジトリの構成

```text
mobile-robot-full-stack-course/
├── hardware/             # Hardware-related files
├── docs/                 # Course documentation
├── projects/             # Integrated projects
├── hardware/             # Mobile chassis Python drivers and WebUI
├── assets/               # Images and videos
├── README.md
├── README_CN.md
├── CONTRIBUTING.md
└── LICENSE
```


## 対象者と前提知識

対象者：

- ROS 2 とロボット開発の初心者
- AI、コンピュータービジョン、エッジコンピューティングのエンジニア
- AMR、AGV、点検ロボット、サービスロボットの開発者
- 大学生、指導者、研究室のチーム

Linux、Python、Git、線形代数の基礎知識があることを推奨します。ROS 2、Docker、Jetson の基礎は講座内で紹介します。


<a id="open-source-license"></a>

## オープンソースライセンス

このプロジェクトは完全なオープンソースとして公開されます。以下を含む、独自に開発したすべての講座コンテンツを公開します：

- 講座のドキュメントと実習手順
- ROS 2 のソースコードと設定ファイル
- Dockerfile、インストールスクリプト、デプロイツール
- モデルの変換、テスト、性能評価用スクリプト
- 統合プロジェクトのコードとシステム統合ソリューション
- 公開配布可能なサンプルデータ、画像、デモ用リソース

具体的なライセンス条件は、ルートの `LICENSE` ファイルおよび各サブディレクトリ固有のライセンスに関する注記で定義されます。コード、ドキュメント、データ、ハードウェア設計ファイルには、コンテンツの種類に応じて異なるオープンソースライセンスが適用される場合があります。


## 安全上の注意

ロボットシステムには、バッテリー、モーター、ロボットアーム、高速で動く部品が含まれます。実機を操作する前に、必ず以下を実施してください：

- 非常停止を設定する
- シャーシとロボットアームの速度を制限する
- 電源と配線を確認する
- 動作範囲内の障害物を取り除く
- 先にシミュレーションまたは低速での検証を完了する
- 人が多い環境で未検証の制御方策を実行しない


## コミュニティ

コミュニティに参加して、質問したり、プロジェクトを共有したり、他の開発者と交流したりしましょう：

- [Discord](https://discord.gg/9PQnDAHmkK)
- [Facebook グループ](https://www.facebook.com/groups/rebotarm)


## 謝辞

このコースでは、ROS 2、NVIDIA Jetson、Isaac ROS、Nav2、MoveIt 2、OpenCV、PyTorch、Open3D、ORB-SLAM3、Fast-LIO、LIO-SAM、3D Gaussian Splatting、GraspNet、LeRobot などのオープンソースプロジェクトを使用または参照します。


<div align="center">

**「見る」から「理解する」へ、「自律移動」から「自律操作」へ。**

スターの付与、ウォッチ、フォーク、そして貢献をお願いします。

</div>

---

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
