---
title: "Jetson モバイルロボット M10 統合キャップストーンプロジェクト"
description: "Jetson モバイルロボット M10 のキャップストーンプロジェクトは、カメラによるバナナ検出、フェンスを考慮したナビゲーション、グリッパー制約付きピックアンドプレース作業向けの GitHub コードと設定を提供します。"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_m_integrated_projects_overview
last_update:
  date: 12/24/2026
  author: Youjiang
---

> 実験用コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# M10 総合プロジェクト

> カメラは、グリッパーが届くよりもずっと前に、フェンスの向こうにあるおもちゃのバナナを捉えることができます。

## プロジェクト概要

カメラは、グリッパーが届くよりもずっと前に、フェンスの向こうにあるおもちゃのバナナを捉えることができます。駐車区画では逆のことが起こります。ロボットが近づくほど、テープは車体の下に隠れて見えなくなります。

最初のプロジェクトでは、アームに動作を引き継ぐ前に、移動台車をどこまで動かすかを決めます。2つ目のプロジェクトでは、後退を続けるための視覚情報が不足するタイミングを判断します。

| [10.1 移動マニピュレーション](/jetson_mobile_robot_mobile_manipulation_so101) | [10.2 視覚誘導による後退駐車](/jetson_mobile_robot_vision_guided_reverse_parking) |
| :---: | :---: |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M10-Integrated-Projects/10.1_Mobile_Manipulation/approach.gif" alt="The base approaches the fence before the arm reaches out" /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M10-Integrated-Projects/08-visual-parking.gif" alt="Supervised reversing and a BEV replay from a separate run" /> |
| [把持用コードと実行例](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main/projects/mobile_manipulation) | [駐車用コードと実行例](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main/projects/visual_parking) |

## このモジュールの学習方法

どちらかのプロジェクトを選んでください。[9.1 ピックアンドプレース](/jetson_mobile_robot_so101_pick_and_place)を終えたら10.1から、4台のカメラによる周囲画像を合成済みであれば10.2から始めます。どちらのオフライン演習も、Python 3.10を搭載したコンピューターで実行できます。

| 演習 | コンピューター上 | ロボット上 |
| --- | --- | --- |
| 10.1 | 目標位置を変更し、アームが届く条件を確認する | J501、差動駆動、Gemini 2、2本のSO-101アーム |
| 10.2 | 駐車区画の角から経路をプレビューし、停止を調べる | J501、車輪フィードバック付き差動駆動、キャリブレーション済みの魚眼カメラ4台 |

どちらのプロジェクトも既存のシャーシサービスを使用します。駐車にはBEVサービスも必要です。ハードウェアを接続する前にオフライン演習を完了してください。オペレーターの立ち会いのもと、一度に1つのプロジェクトを実行してください。

---

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数の連絡窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
