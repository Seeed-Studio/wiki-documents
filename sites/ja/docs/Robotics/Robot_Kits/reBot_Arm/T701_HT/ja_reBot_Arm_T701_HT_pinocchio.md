---
title: Pinocchio を使用した reBot Arm T701 HT
sidebar_label: Pinocchio
description: reBot Arm T701 HT で順運動学と逆運動学を検証し、重力補償、直交座標軌道、キーボード制御のサンプルを実行します。
keywords:
  - reBot
  - T701 HT
  - Pinocchio
  - 運動学
  - 重力補償
slug: /rebot_t701_ht_pinocchio
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp
translation:
  skip: [zh-CN]
last_update:
  date: 12/17/2026
  author: liujunjie
createdAt: '2026-11-17'
url: https://wiki.seeedstudio.com/ja/rebot_t701_ht_pinocchio/
updatedAt: '2026-12-17'
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';

# Pinocchio を使用した reBot Arm T701 HT

<div className="rebot-page">

<div align="center">
  <img
    width={800}
    height={586}
    style={{ height: 'auto', aspectRatio: '800 / 586', objectFit: 'contain', backgroundColor: '#000' }}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp"
    alt="reBot Arm T701 HT bimanual robot"
  />
</div>

<GitHubStarButton
  owner="Seeed-Projects"
  repo="reBot-Arm-T701-SDK"
  fallbackCount={0}
  ariaLabel="Star T701-HT SDK on GitHub"
/>

T701-HT SDK は Pinocchio を使用して URDF モデルを読み込み、エンドエフェクタの位置・姿勢と重力による関節トルクを計算します。重力補償、直交座標軌道、キーボード制御のサンプルを実行する前に、順運動学（FK）と逆運動学（IK）のサンプルを使用して、ロボットからの関節フィードバックを確認してください。

<section className="section-card">

## ロボットの準備

[クイックスタート](https://wiki.seeedstudio.com/ja/rebot_t701_ht_getting_started/#SDKをインストール)に従って SDK をインストールし、関節とグリッパーのフィードバックを確認して、ゼロ位置を検証してください。

:::warning[ロボットでサンプルを実行する前に]

- アームがしっかりと固定されていることを確認し、搭載物をすべて取り外してください。初回は片方のアームを使用してください。
- 動作サンプルでアームを選択すると、すぐに動き始める場合があります。頭上の空間やゼロ位置に戻る経路を含め、可動範囲全体に障害物がないようにしてください。実行中はロボットから離れず、関節やグリッパーの挟まれるおそれがある箇所に近づかないでください。

:::

新しいターミナルで、SDK のルートディレクトリから次のコマンドを実行します。

```bash
conda activate t701-ht
cd scripts
```

サンプルの起動後に入力を求められたら、左アームには `1`、右アームには `2`、両アームには `3` を入力します。

</section>

<section className="section-card">

## 順運動学と逆運動学の検証

順運動学は、現在の関節角度からエンドエフェクタの位置・姿勢を計算します。逆運動学の確認では、その位置・姿勢を実現する関節角度を求め、現在の測定値と比較します。どちらのサンプルも計算には関節フィードバックのみを使用し、`Ctrl+C` で終了するとモーター停止コマンドを送信します。

| サンプル | コマンド | 期待される出力 |
| --- | --- | --- |
| リアルタイム順運動学（FK） | `python t701_ht_forward_kinematics_test.py` | エンドエフェクタの位置をメートル単位で、ロール、ピッチ、ヨー（RPY）を度単位で約1秒ごとに表示します。 |
| 現在の位置・姿勢での FK から IK への確認 | `python t701_ht_inverse_kinematics_test.py` | 計算された関節角度と測定された関節角度の最大絶対誤差と平均絶対誤差をラジアン単位で表示します。 |

</section>

<section className="section-card">

## 重力補償

`G(q)` は、モデルが関節角度 `q` から計算する重力トルクです。重力補償により、アームを手で動かしやすくなります。

| サンプル | コマンド | 期待される動作 |
| --- | --- | --- |
| 重力補償 | `python t701_ht_gravity_compensation.py` | トルク制限内で `G(q)` を適用し、補償トルクを表示します。 |
| FK 出力付き重力補償 | `python t701_ht_gravity_compensation_with_fk.py` | トルク制限内で `G(q)` を適用し、関節角度、補償トルク、エンドエフェクタの位置・姿勢を表示します。 |

どちらのデモでも、開始時と停止時にはアームを支えてください。`Ctrl+C` を押すとモーターが直ちに停止します。

</section>

<section className="section-card">

## 直交座標制御

これらのサンプルは、正常に完了するとゼロ位置に戻って停止します。中断された場合、プログラムはブレーキを要求し、アームは動作の途中で停止することがあります。

### 二次計画法（QP）による逆運動学

<div className="row row--align-top">
<div className="col col--8" style={{minWidth: 0}}>

アームは肘をわずかに曲げた状態でゼロ位置付近に移動し、その後上昇して頭上で円を描きます。

```bash
python t701_ht_qp_ik.py
```

</div>
<div className="col col--4">
<div className="image-frame" style={{marginTop: 0}}>

![QP 逆運動学による頭上での円運動デモ](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/T701_HT/pinocchio/rebot-t701-ht-qp-ik-circle.gif)

</div>
</div>
</div>

### MoveL 並進移動

<div className="row row--align-top">
<div className="col col--8" style={{minWidth: 0}}>

どちらの MoveL サンプルも、開始位置・姿勢に移動する前にゼロ位置に戻ります。並進移動のサンプルは、エンドエフェクタの姿勢を固定したまま、直線、対角線、正方形の経路をたどります。

```bash
python t701_ht_moveL_pos_control.py
```

</div>
<div className="col col--4">
<div className="image-frame" style={{marginTop: 0}}>

![MoveL 並進移動デモ](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/T701_HT/pinocchio/rebot-t701-ht-movel-translation.gif)

</div>
</div>
</div>

### MoveL 回転

エンドエフェクタの目標位置を維持しながら、エンドエフェクタのローカル軸を中心に回転し、円錐運動を行います。

```bash
python t701_ht_moveL_rotate_control.py
```

</section>

<section className="section-card">

## キーボード制御

- **並進移動。** `W` / `S`、`A` / `D`、`Q` / `E` を使用して、それぞれ X、Y、Z 軸に沿って移動します。
- **回転。** `1` / `2`、`3` / `4`、`5` / `6` を使用して、それぞれ X、Y、Z 軸を中心に回転します。
- **基準姿勢のリセット。** ヌル空間姿勢ロックのサンプルでは、`R` を押して現在の関節姿勢を基準として設定します。
- **終了。** `Esc` または `Ctrl+C` を押すと、ゼロ位置に戻って停止します。

<div className="row row--align-top">
<div className="col col--8" style={{minWidth: 0}}>

`pynput` がキー入力を読み取れるように、これらのサンプルはローカルデスクトップのターミナルで実行してください。選択後、アームはゼロ位置に戻り、開始位置・姿勢に移動してからキーボード入力を受け付けます。

**エンドエフェクタの位置・姿勢**

キーを押すたびに、エンドエフェクタの目標位置・姿勢が1ステップ変化します。IK が失敗した場合、サンプルは直前の関節目標値を維持します。

```bash
python t701_ht_keyboard_cartesian_pos_control.py
```

**エンドエフェクタの速度**

キーを押し続けると、エンドエフェクタが連続的に並進移動または回転します。キーを離すと、指令速度が徐々にゼロになります。

```bash
python t701_ht_keyboard_cartesian_vel_control.py
```

**衝突予測付きエンドエフェクタ速度制御**

キーを使用してエンドエフェクタの速度を制御します。サンプルが衝突または関節制限の超過を予測すると、速度ゼロを指令してメッセージを表示します。

```bash
python t701_ht_keyboard_cartesian_vel_collision_control.py
```

**ヌル空間姿勢ロック**

関節姿勢を基準姿勢にできるだけ近く保ちながら、エンドエフェクタの目標位置・姿勢を追従します。

```bash
python t701_ht_keyboard_cartesian_pd_nullspace_lock_control.py
```

</div>
<div className="col col--4">
<div className="image-frame" style={{marginTop: 0}}>

![キーボード制御のデモ](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/T701_HT/pinocchio/rebot-t701-ht-keyboard-control.gif)

</div>
</div>
</div>

:::warning[衝突予測の範囲]

アームが開始位置・姿勢に到達すると、プログラムは関節制限を確認し、バウンディングボックスを使用して今後0.20秒間の衝突を予測します。両アームモードでは、アーム間の衝突も確認します。モデルはフィンガーがゼロ位置にあると仮定し、外部の障害物は考慮しません。起動時とゼロ位置への復帰時には、動作と制動のための空間を確保してください。

:::

</section>

</div>
