---
title: "M09 ロボットアーム：Jetson モバイルマニピュレーション向けフルスタックコース"
description: "Jetson ロボットアームモジュールは、M09 におけるサーボ駆動の把持、バナナのピックアップ、モバイルマニピュレーション作業向けの GitHub コードと設定を提供します。"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_m_robot_arms_overview
last_update:
  date: 12/24/2026
  author: Youjiang
---

> 実験用コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# M9 ロボットアーム

> 指は閉じますが、おもちゃのバナナはわらの上に残ったままです。

## [9.1 SO-101 によるピックアンドプレース](/jetson_mobile_robot_so101_pick_and_place)

指は閉じますが、おもちゃのバナナはわらの上に残ったままです。深度の読み取りが間違っていたのでしょうか。それとも、グリッパーが高すぎる位置で止まったのでしょうか。カラー画像と深度画像を比較し、把持動作中の各位置を確認しましょう。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/07-so101-grasp.gif" alt="An SO-101 lifts a toy banana from the straw" /></div>

お使いのコンピューターで[オフライン演習](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/mobile_manipulation/scripts/arm_only.py)を試してみましょう。目標の距離と高さを変えて、アームが到達できなくなる最初の姿勢を見つけてください。

今後取り上げる予定のトピックには、ハンドアイキャリブレーション、MoveIt 2、Pinocchio、GraspNet が含まれます。

## 参考資料 · デモンストレーションから把持を学習する

9.1 のオフライン演習では、グリッパーが届くかどうかを確認するために、バナナをさらに遠くへ移動しました。今度は、オペレーターがアームを操作して、いくつかの異なる位置からバナナをつかむ場面を想像してください。ロボットはそれらのデモンストレーションから、どのように把持を学習できるでしょうか。

[Seeed Studio の reBot Arm と NVIDIA Isaac に関する実践コース](https://www.seeedstudio.com/sim-to-real-with-seeed-rebot-and-nvidia-isaac)では、reBot Arm B601 RS を使用して、LeRobot で遠隔操作によるデモンストレーションを記録し、視覚・言語・行動（VLA）モデルを学習させ、Jetson にデプロイする方法を紹介しています。

| 質問 | コースのどこから始めるか |
| --- | --- |
| 把持中に何を記録すべきですか？ | 3.1 から始めて、各カメラフレームを同時に記録された関節状態やオペレーターの指令と対応付ける方法を確認しましょう。 |
| シミュレーションは実世界のデータをどのように補完できますか？ | 1.3 と 3.4～3.5 を読み、シミュレーションから実機のロボットへスキルを移行する際の課題を調べましょう。Isaac Sim でデモンストレーションを収集し、Cosmos Transfer でシーンの外観を変化させる方法を学びます。 |
| アームが把持を学習したかどうかは、どのように判断できますか？ | 3.2～3.3 節では、GR00T 1.7 のポリシーを学習させ、実機のアームでテストする方法を扱います。第 4 章では、TensorRT を使用して Jetson 上でモデルを実行する方法を紹介します。 |

3.1 を読んだ後、上のアニメーションを再生し、指が閉じ始めるフレームを見つけてください。その画像だけから、グリッパーがわらの上方どのくらいの高さにあるか分かりますか？同じ瞬間の深度画像と関節角度を使って、グリッパーがバナナをつかむのに十分な高さまで下降したかどうかを、どのように確認しますか？

---

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数の連絡手段をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
