---
title: "NVIDIA Jetson の PTZ ジンバルモータ制御と能動目標追跡"
description: "移動ロボットのフルスタックコース：8.1 ジンバルモーター制御とアクティブターゲット追跡"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_gimbal_motor_control_active_target
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 実験コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 8.1 ジンバルモーター制御とアクティブターゲット追跡

[英語](/ja/jetson_mobile_robot_gimbal_motor_control_active_target)

移動ロボットでは通常、環境認識、物体検出、自律ナビゲーションにカメラを使用します。しかし、固定カメラでは特定の一方向の環境しか観察できません。ターゲットがカメラの視野から外れると、ロボットはそれを認識できなくなる可能性があります。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/01-gimbal-hardware.png" alt="A dual-axis motorized gimbal carrying a camera" /></div>


モーター駆動のジンバルを追加することで、ロボットは認識結果に基づいてカメラの視線方向を能動的に調整し、ターゲットをリアルタイムで追跡できます。このように視覚認識と動作制御を組み合わせることは、アクティブビジョンの主要な応用の一つです。

## 学習目標と前提条件

- パッシブビジョンとアクティブビジョンの違い、およびそれぞれにおけるジンバルの役割を説明する。
- 2軸ジンバルのパン軸とチルト軸を説明し、位置フィードバックが重要な理由を説明する。
- 検出ボックスの中心と画像の中心のずれを使って追跡誤差を表す。
- P、I、Dのそれぞれの役割と、まずPだけで始めることが妥当な理由を説明する。
- 不感帯、フィルタリング、システム遅延、速度制限が追跡動作に与える影響を説明する。

この章では実習に先立って概念と制御原理を扱い、M6のマッピングとナビゲーションの内容は必要ありません。実習ではJetson上でターミナルコマンドとPythonプログラムを実行するため、Linuxの基本的なコマンドライン操作の経験が必要です。

## 8.1.1 パッシブビジョンからアクティブビジョンへ

**パッシブビジョン**とは、ロボットが固定カメラを通じて環境情報を取得することです。**アクティブビジョン**では、ロボットが認識結果に基づいてカメラの位置、姿勢、視線方向を調整し、より有用な情報を取得できます。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/02-passive-vs-active.png" alt="Field of view in passive and active vision" /></div>


違いは単にカメラが回転できるかどうかではありません。パッシブビジョンでは視野は固定された円錐状の範囲であり、その範囲外のターゲットは観察できません。アクティブビジョンではこの範囲を動かせるため、システムに「どこを見るか」という制御可能な自由度が加わります。

## 8.1.2 ジンバルの構造と動作原理

ジンバルは、機器の空間的な姿勢を調整する機械式アクチュエーターです。ロボット、ドローン、監視カメラ、撮影機器などで広く使用されています。移動ロボットでは通常、2つの独立した回転軸によってカメラの水平方向と垂直方向の視線を制御する**パン・チルトジンバル**を使用します。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/03-dual-axis-gimbal.png" alt="Mechanical structure of a dual-axis gimbal" /></div>


- パン / ヨー：水平方向の回転
- チルト / ピッチ：垂直方向の回転
- カメラ：視覚センサー
- モーター：駆動アクチュエーター
- エンコーダー：位置フィードバック

位置フィードバック機能を備えたバスサーボを使って2軸ジンバルを構築すると、ハードウェア制御をシンプルに保てます。ジンバルが現在の角度から次の動作を行うには、まず現在どの方向を向いているかを知る必要があります。位置フィードバックがなければ、コントローラーは時間に基づいて角度を推定するしかなく、累積誤差がそのまま向きのずれとして現れます。

## 8.1.3 画像座標におけるターゲットの位置特定

OpenCVまたは物体検出モデルを使ってターゲットのバウンディングボックスを取得し、ターゲットの中心を計算します。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/04-yolo-detection.png" alt="Detection boxes and confidence scores" /></div>

*画像出典：[YOLO ライブデモ](https://labs.itsyall.com/demos/yolo)。*

検出ボックスが $(x_1,y_1,x_2,y_2)$ の場合、ターゲットの中心は次のようになります。

$$
u=\frac{x_1+x_2}{2},\quad v=\frac{y_1+y_2}{2}.
$$

画像の中心を $(c_x,c_y)$ とすると、追跡誤差は次のようになります。

$$
e_x=u-c_x,\quad e_y=v-c_y.
$$

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/05-tracking-error.png" alt="Offset between the image center and the target center" /></div>


ターゲットの中心と画像の中心のずれを計算することで、ジンバルをどちらの方向にどれだけ回転させるべきかが分かります。アクティブターゲット追跡の基本的な目標は、このずれがゼロに近づくまでジンバルの姿勢を調整し続けることです。

**考えてみましょう：** 誤差の符号から何が分かりますか？ $e_x>0$ の場合、ターゲットは画像の中心のどちら側にあり、パン軸をどちらに回転させるべきでしょうか？

## 8.1.4 PIDに基づくアクティブターゲット追跡

実際にはターゲットは動き続けるため、ジンバルは一度調整して停止するわけにはいきません。画像の取得、誤差の計算、動作の更新を繰り返す必要があります。このプロセスは典型的な**閉ループ制御システム**を構成します。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/06-pid-loop.png" alt="PID-based active tracking loop" /></div>


### PID制御の基礎

PID（比例・積分・微分）は、比例、積分、微分の3つの項から構成される古典的なフィードバック制御アルゴリズムです。基本形は次のとおりです。

$$
U(t)=\underbrace{K_p e(t)}_{\text{比例}}+\underbrace{K_i\int_0^t e(\tau)\,\mathrm{d}\tau}_{\text{積分}}+\underbrace{K_d\frac{\mathrm{d}e(t)}{\mathrm{d}t}}_{\text{微分}}.
$$

ジンバル追跡システムでは、ヨー軸とピッチ軸にそれぞれ独立したコントローラーを設けることができます。3つの項は次のように理解できます。

| 項 | 役割 | イメージ |
| --- | --- | --- |
| P：比例 | 現在の誤差から制御出力を生成する | ターゲットから離れているほど速く回転する |
| I：積分 | 過去の誤差を蓄積して定常偏差を解消する | ターゲットからずれたままなら補正を続ける |
| D：微分 | 誤差の変化に応じて出力を調整する | ターゲットに近づくにつれて減速する |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/07-pid-response.png" alt="System response under different damping" /></div>

*画像出典：[PIDコントローラーの解説](https://electrical-world.com/posts/pid-controller-explained-loop-tunning-and-formulas)。*

比例ゲインが小さすぎると、ジンバルのターゲットの動きに対する応答が遅くなります。大きすぎると、画像処理やモーターの遅延によってオーバーシュートや持続的な振動が発生することがあります。適切な制御パラメーターを設定することで、動作を安定かつ滑らかに保ちながら、ターゲットを素早く捉えることができます。

単純な追跡タスクでは、P制御から始め、観察された動作に応じてIとDを徐々に導入します。最初から完全なPIDコントローラーを使用する必要はありません。

## 8.1.5 アクティブビジョンにおける技術的課題

理論上は、視覚誤差を継続的に計算してモーターを駆動すれば、ターゲットを追跡できます。実際のロボットへの応用では、検出ノイズ、システム遅延、モーターの制限、ターゲットの見失いにも対処する必要があります。

1. **不感帯**

   検出結果は推定モデルから得られるため、ある程度の誤差を含みます。ターゲットが静止していても、検出ボックスの中心は動き続けることがあります。ジンバルが1ピクセルごとの変化に反応すると、小刻みな動作を繰り返して振動します。

   画像の中心付近に許容範囲である不感帯を設けることで、この問題を解決できます。誤差がしきい値を下回るとジンバルは調整を停止し、不要なモーターの動作をなくします。

2. **検出結果のフィルタリング**

   検出ノイズがモーター制御に与える影響を減らすため、ローパスフィルターでターゲットの中心を平滑化します。簡単な方法として、指数移動平均があります。

   $$
   \hat e_t=\alpha e_t+(1-\alpha)\hat e_{t-1}.
   $$

   ここで $\alpha$ はフィルター係数で、0より大きく1以下です。

   <div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/08-filter-compare.png" alt="Visual error before and after filtering" /></div>


   フィルタリングによって動作は滑らかになりますが、フィルタリングを強くすると遅延も増加します。応答速度と安定性のバランスを取る必要があります。

3. **システム遅延と制御周波数**

   アクティブビジョンシステムの応答速度は、モーターだけでなく、画像取得、AI推論、データ転送、コマンド送信にも依存します。画像処理が遅い場合、コントローラーに届くターゲットの位置情報はすでに古くなっている可能性があり、ジンバルの動作が遅れます。通常、視覚制御ループと低レベルのモーター制御ループは異なる周期で動作します。

## 8.1.6 実習：Jetson上の2軸ジンバルによるアクティブターゲット追跡

この実習では、RGB画像を入力としてYOLO26でバナナを検出し、バナナの中心と画像の中心のずれに基づいて2軸ジンバルを駆動することで、カメラがターゲットを能動的に追跡します。

### 実習の目標

1. ジンバルのパン角とチルト角を制御する。
2. YOLO26 でバナナを検出し、プレビューに検出ボックスと信頼度を表示する。
3. 画像上の誤差に基づいてジンバルの向きを調整し、追跡動作を観察する。
4. 不感帯、フィルタリング、非線形比例制御が動きの滑らかさに与える影響を理解する。

### 機材

- reComputer Robotics J5012
- Orbbec Gemini 335Lg USB 深度カメラ
- 12 V 外部電源付き WHEELTEC C06 2軸サーボジンバル
- 追跡対象のバナナ1本

注：これらの機器は他のモデルに置き換えることができます。

### 動作原理

YOLO26 がバナナを検出した後、対象の中心と画像の中心は次のようになります。

```text
target center: (u, v)
image center:  (cx, cy)
```

画像上の水平方向と垂直方向の誤差は次のとおりです。

```text
horizontal error: ex = u - cx
vertical error:   ey = v - cy
```

プログラムは `ex` に基づいてパン軸を、`ey` に基づいてチルト軸を駆動し、バナナがフレームの中心に近づくようにします。

振動を抑えるため、サンプルプログラムでは次の対策を適用しています。

1. **対象位置のフィルタリング**：検出中心に指数移動平均を適用し、ボックスの揺れの影響を軽減します。
2. **中心の不感帯**：軸の誤差が30ピクセル未満になったら、その軸の調整を停止します。
3. **非線形比例制御**：誤差が大きいときは速く動き、目標に近づくと減速します。
4. **速度制限**：指令速度のデフォルトの上限は45°/秒です。
5. **対象喪失時の保護**：バナナが検出されない場合、最後に確認された対象位置を保持します。

デフォルトでは積分ゲイン `Ki` と微分ゲイン `Kd` がどちらも0のため、これは完全な PID 制御ではなく、**非線形 P 制御**です。

### 手順

**ステップ 1.** カメラとジンバル制御ボードを USB で Jetson に接続し、12 V 外部電源を制御ボードに接続します。

**ステップ 2.** 制御ボードの **User** ボタンを短く押して、シリアル制御モードに切り替えます。

デバイスノードを確認します。

```bash
ls /dev/video*
ls /dev/ttyACM* /dev/ttyUSB* 2>/dev/null
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/09-device-nodes.png" alt="Confirming video and serial device nodes" /></div>


> 実際に使用するカメラのジンバルのマニュアルに従って、この設定を完了してください。

**ステップ 3.** ジンバルを初期位置に移動します。

実習用ディレクトリに移動し、パンを40°、チルトを120°に設定します。

```bash
cd ~/active-gimbal-lab
python3 gimbal_move.py 40 120
```

**ステップ 4.** バナナの検出をテストします。

グラフィカルデスクトップ上、または X11 転送に対応したターミナルで次を実行します。

```bash
python3 active_gimbal_tracking.py --confidence 0.25
```

バナナをカメラの視野に入れます。検出に成功するとフレームにバウンディングボックスが表示され、プログラムはジンバルを制御せずにプレビューモードを維持します。終了するには `q` または `Esc` を押します。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/10-preview-detection.png" alt="Banana detection in preview mode" /></div>


**ステップ 5.** アクティブ追跡を開始します。

Jetson のターミナルで次を実行します。

```bash
python3 active_gimbal_tracking.py \
  --actuate \
  --port /dev/ttyACM0 \
  --confidence 0.25
```

バナナをゆっくり動かし、ジンバルがバナナをフレームの中心付近に保つか観察します。プログラムを停止するには、ターミナルで `q`、`Esc`、または `Ctrl+C` を押します。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/11-tracking-run.gif" alt="Active tracking in operation" /></div>


**ステップ 6.** パラメータを調整します。

ジンバルが振動する場合は、ゲインと最高速度を下げます。

```bash
python3 active_gimbal_tracking.py \
  --actuate \
  --port /dev/ttyACM0 \
  --confidence 0.25 \
  --kp 0.18 \
  --max-speed 25
```

## 8.1.7 まとめ

この章では、アクティブビジョンの基本概念、2軸ジンバルの機械構造、モーターの制御方法、視覚フィードバックに基づく対象追跡を紹介しました。このループを閉じることで、ロボットは視覚情報を受動的に受け取るだけでなく、認識した内容に基づいて自ら視線の方向を能動的に変えられるようになります。

ジンバルだけで対象を追跡することには、依然として限界があります。対象が動き続けると、ジンバルが機械的な回転限界に達することがあります。また、対象までの距離が変化しても、ジンバルはロボットと対象の間の距離を調整できません。

そのため、次の章「8.2 ジンバルとシャーシの協調およびビジュアルサーボ」では移動式シャーシを導入し、ロボットが対象を見るだけでなく、対象に向かって移動できるようにします。これにより、対象を視覚的に追跡する能力が、対象に追従する能力へと発展します。

---

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。ご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>

