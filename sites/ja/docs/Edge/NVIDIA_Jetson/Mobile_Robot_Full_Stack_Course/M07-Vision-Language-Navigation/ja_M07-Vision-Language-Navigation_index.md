---
title: "M7 視覚言語ナビゲーション：LightNav から Jetson デモまで"
description: "移動ロボットのフルスタックコース：M7 視覚言語ナビゲーション：LightNav から Jetson デモまで"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_vision_language_navigation_overview
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 実験コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# M7 視覚言語ナビゲーション：LightNav から Jetson デモまで

> 部屋の中の冷蔵庫を見つけ、その横で停止してください。

言語とカメラの観測情報からローカル経路が生成される仕組みを学び、AGX Orin 上の MuJoCo で DM-H65 シャーシと実際の LightNav-0 GPU モデルを動かします。VLN の概念からアルゴリズムの解釈、ウェブデモの実行まで、1 つのタスクを通して学びます。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/assets/demo.gif" alt="LightNav refrigerator navigation demo" /></div>

*シャーシが部屋を観測し、予測された経路に沿って冷蔵庫に近づきます。*

## 章構成

| 章 | 主な問い | 成果物 |
| --- | --- | --- |
| [7.1 視覚言語ナビゲーション入門](/ja/jetson_mobile_robot_vln_fundamentals) | 言語、観測、行動、フィードバックはどのようにナビゲーションタスクを構成するか？ | 指示の分析と評価基準 |
| [7.2 LightNav-0 を理解する](/ja/jetson_mobile_robot_semantic_grounding_learned_vln) | SlowFast、APOS/OPOS、RVQ はどのように 10 個のウェイポイントを生成するか？ | 1 回の予測の説明 |
| [7.3 Jetson で LightNav ナビゲーションデモを実行する](/ja/jetson_mobile_robot_navigation_prediction_closed_loop_control) | サービスを起動し、ページを開いて指示を実行するにはどうすればよいか？ | デモ実行の記録 |

概念から始め、アルゴリズムを学び、準備済みのデモを実行します。この MuJoCo 演習では、ROS 2、SLAM、Nav2 のインストールは前提条件ではありません。3 つの章、実習ガイド、発展的な参考資料、コードの案内は英語と中国語で提供されています。過去の記録は元の言語のまま保持されています。

## コードと実習

- **コード：** [code/README.md](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/code/README.md) から始め、パッケージ構成、固定バージョン、確認項目、準備ツールを確認してください。
- **準備済みのデバイス：** [7.3](/ja/jetson_mobile_robot_navigation_prediction_closed_loop_control) と[実習ガイドのルート A](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md#route-a-use-an-already-deployed-device) に従い、サービスを再利用する前に現在の状態を確認してください。
- **新しいデバイス：** [ルート B](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md#route-b-prepare-a-new-device) に従い、バージョンを固定したソース、2 つの環境、モデル、シーン、外部 CAD バンドルを準備してください。
- **独自のシャーシ：** [カスタムシャーシの資料](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/code/examples/custom-chassis/README.md)を使用してコンポーネントを確認し、バックエンドへの適合前に独立したプレビューを構築してください。
- **ハードウェアがない場合：** デモを視聴し、[保存された実際の記録](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/code/evidence/README.md)を分析してください。
- **アルゴリズムの詳細：** [発展的な参考資料](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/ADVANCED_READING.md)を参照してください。

## 進捗と実験結果

**コース教材：** 英語と中国語の各章、補足の実習ガイド、コード、デモ実行の録画をここにまとめています。

**検証済みの実装：** 既存の記録により、実際の LightNav GPU 推論とシミュレーション内でのシャーシの連続動作が確認されています。デモでは、簡略化された差動駆動の運動学、幾何学的な先読み追従、高速な衝突チェックを使用します。モデルが生成した元の経路、限定的な局所修正、実際の軌跡は別々に記録されます。実際のタイヤやキャスターの動力学、およびブレーキのキャリブレーションはこのデモの対象外です。

**冷蔵庫の事例：** 提供された動画には 3 倍速と表示されており、17 回の予測、冷蔵庫への接近、モデルによる停止が示されています。これは独立した成功判定が登録されていないカスタムタスクです。そのため、動画の結末は動作の観察結果であり、測定された成功率ではありません。

**保存されたサンプル：** 以前のドア枠の記録には 5 回の予測があり、安全でない経路の拒否で終了し、厳密な成功判定は偽となっています。これは冷蔵庫の動画とも、8 回の予測を行った別の冷蔵庫タスクの失敗例とも異なります。

**外部資料：** 重み、ARM 用 wheel パッケージ、講師提供の CAD バンドルは別途入手する必要があります。CAD バンドルには公開ダウンロード URL がないため、新しいデバイスでの再現には講師からの提供が必要です。[実習ガイド](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md)と[チェックサム](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/SHA256SUMS.txt)を参照してください。

---

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけスムーズにご利用いただけるよう、さまざまなサポートを提供しています。ご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
