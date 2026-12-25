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
  date: 12/22/2026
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

T701-HT SDK は Pinocchio を使用して URDF モデルを読み込み、エンドエフェクタの位置姿勢と重力による関節トルクを計算します。重力補償、直交座標軌道、キーボード制御のサンプルを実行する前に、順運動学（FK）と逆運動学（IK）のサンプルを使用してロボットの関節フィードバックを確認してください。

<section className="section-card">

## ロボットの準備

[クイックスタート](https://wiki.seeedstudio.com/ja/rebot_t701_ht_getting_started/#SDKのインストール)に従って SDK をインストールし、関節とグリッパーのフィードバックを確認して、ゼロ位置を検証します。

:::warning[ロボットでサンプルを実行する前に]

- アームがしっかりと固定されていることを確認し、搭載物をすべて取り外してください。初回は片方のアームを使用してください。
- 動作サンプルでアームを選択すると、すぐに動き始める場合があります。頭上の空間やゼロ位置に戻る経路を含め、可動範囲全体から障害物を取り除いてください。実行中は常にロボットのそばにいて、関節やグリッパーの挟み込み箇所に近づかないでください。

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

FK は現在の関節角度からエンドエフェクタの位置姿勢を計算します。IK の確認では、測定された角度を初期値として同じ位置姿勢の解を求め、その結果を測定値と比較します。どちらのサンプルも動作目標を送信しません。どちらも `Ctrl+C` でブレーキを要求します。

モーターのフィードバックとコマンドにはモーター座標を使用します。FK、IK、動力学に明示的に指定する関節角度には URDF 座標を使用します。`q_urdf = arm.joint_signs * q_motor` で変換してください。IK の解とモデルの重力トルクに `arm.joint_signs` を掛けると、モーター座標に戻せます。サンプルではこの変換がすでに行われています。

| サンプル | コマンド | 期待される出力 |
| --- | --- | --- |
| リアルタイム順運動学（FK） | `python t701_ht_forward_kinematics_test.py` | エンドエフェクタの位置をメートル単位で、ロール、ピッチ、ヨー（RPY）を度単位で約1秒ごとに表示します。 |
| 現在の位置姿勢での FK から IK への確認 | `python t701_ht_inverse_kinematics_test.py` | 計算された関節角度と測定された関節角度の最大絶対誤差と平均絶対誤差をラジアン単位で表示します。 |

</section>

<section className="section-card">

## 重力補償

`G(q)` は、モデルが関節角度 `q` から計算する重力トルクです。重力補償により、アームを手で動かしやすくなります。

| サンプル | コマンド | 期待される動作 |
| --- | --- | --- |
| 重力補償 | `python t701_ht_gravity_compensation.py` | トルク制限内で `G(q)` を適用し、補償トルクを表示します。 |
| FK 出力付き重力補償 | `python t701_ht_gravity_compensation_with_fk.py` | トルク制限内で `G(q)` を適用し、関節角度、補償トルク、エンドエフェクタの位置姿勢を表示します。 |

起動時と終了時にはアームを支えてください。選択したアームがフィードバックの確認を通過すると、すぐにトルクコマンドの送信が始まります。`Ctrl+C` を押すとブレーキを要求します。ドライバーはアームが停止したことを確認しません。

</section>

<section className="section-card">

## 直交座標制御

以下のサンプルは、正常に完了するとゼロ位置に戻り、ブレーキを要求します。**動作中に最初に `Ctrl+C` を押すと、QP 円軌道デモではブレーキを要求しますが、IK の点間移動デモと MoveL デモではゼロ位置への復帰を開始します。** 復帰中にもう一度 `Ctrl+C` を押すと、復帰を中断してブレーキを要求します。

### グリッパー制御付き IK 点間移動

アームを選択すると、まず関節がゼロ位置に戻ります。デモは各 IK 解を検証し、`moveJ` を使用して開始位置姿勢に移動し、手首を上げてアームを伸ばします。3つの位置姿勢すべてでグリッパーを開閉した後、アームを引き戻してゼロ位置に戻ります。グリッパーが開閉できる空間を確保してください。

```bash
python t701_ht_inv_posvel_control.py
```

### 二次計画法（QP）による逆運動学

<div className="row row--align-top">
<div className="col col--8" style={{minWidth: 0}}>

アームは肘を少し曲げた状態でゼロ位置付近に移動し、その後上昇して頭上に円を描きます。

```bash
python t701_ht_qp_ik.py
```

</div>
<div className="col col--4">
<div className="image-frame" style={{marginTop: 0}}>

![QP 逆運動学による頭上の円軌道デモ](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/T701_HT/pinocchio/rebot-t701-ht-qp-ik-circle.gif)

</div>
</div>
</div>

### MoveL 平行移動

<div className="row row--align-top">
<div className="col col--8" style={{minWidth: 0}}>

どちらの MoveL デモも、最初に原点復帰せず、測定された位置姿勢から VR の開始位置姿勢へ直接移動します。平行移動デモでは、エンドエフェクタの姿勢を固定したまま、直線、斜め、正方形の経路を5秒間でたどります。初期位置への移動と原点復帰はこの時間に含まれません。

終了時には、関節と接続されたグリッパーがゼロ位置に戻ります。両方の計画軌道が終了した後、プログラムは各アームがゼロ位置に到達するまで最大5秒間の追加時間を設けます。タイムアウトすると、目標に到達しなかった関節またはグリッパーを報告し、そのアームのブレーキを試みます。もう一方のアームは自身の確認を完了します。

```bash
python t701_ht_moveL_pos_control.py
```

</div>
<div className="col col--4">
<div className="image-frame" style={{marginTop: 0}}>

![MoveL 平行移動デモ](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/T701_HT/pinocchio/rebot-t701-ht-movel-translation.gif)

</div>
</div>
</div>

### MoveL 回転

このデモでは、指先の間の目標中点を固定したままにします。ローカル軸を中心に5秒間回転し、その後さらに5秒間、円錐状の動きを行います。

```bash
python t701_ht_moveL_rotate_control.py
```

</section>

<section className="section-card">

## キーボード制御

- **平行移動。** `W` / `S`、`A` / `D`、`Q` / `E` を使用して、それぞれ X、Y、Z 軸に沿って移動します。
- **回転。** `1` / `2`、`3` / `4`、`5` / `6` を使用して、それぞれ X、Y、Z 軸を中心に回転します。
- **基準姿勢のリセット。** ヌル空間姿勢ロックのサンプルでは、`R` を押して現在の関節姿勢を基準に設定します。
- **終了。** キーボード制御中に `Esc` または `Ctrl+C` を押すと、ゼロ位置への復帰を試みた後、ブレーキをかけます。

<div className="row row--align-top">
<div className="col col--8" style={{minWidth: 0}}>

`pynput` がキー入力を読み取れるように、これらのサンプルはローカルデスクトップのターミナルで実行してください。選択後、アームはゼロ位置に戻り、開始位置姿勢に移動してからキーボード入力を受け付けます。

**エンドエフェクタの位置姿勢**

キーを押すたびに、エンドエフェクタの目標位置姿勢が1ステップ変化します。IK が失敗した場合、サンプルは前の関節目標を維持します。

```bash
python t701_ht_keyboard_cartesian_pos_control.py
```

**エンドエフェクタの速度**

キーを押し続けると、エンドエフェクタが連続的に平行移動または回転します。キーを離すと、指令速度が徐々にゼロまで下がります。

```bash
python t701_ht_keyboard_cartesian_vel_control.py
```

**衝突予測付きエンドエフェクタ速度**

キーを使用してエンドエフェクタの速度を制御します。サンプルが衝突または関節制限の超過を予測すると、速度ゼロを指令してメッセージを表示します。

```bash
python t701_ht_keyboard_cartesian_vel_collision_control.py
```

**ヌル空間姿勢ロック**

関節姿勢を基準姿勢にできるだけ近く保ちながら、エンドエフェクタの目標位置姿勢を追従します。

```bash
python t701_ht_keyboard_cartesian_pd_nullspace_lock_control.py
```

</div>
<div className="col col--4">
<div className="image-frame" style={{marginTop: 0}}>

![キーボード制御デモ](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/T701_HT/pinocchio/rebot-t701-ht-keyboard-control.gif)

</div>
</div>
</div>

:::warning[衝突予測の範囲]

初期位置への移動後、衝突デモは次の0.20秒間をサンプリングし、関節制限と隣接しない URDF メッシュ間の衝突を確認します。両アームモードではアーム間の衝突も確認します。片アームモードではもう一方のアームは対象外です。モデルでは指を固定し、外部の障害物は対象外としています。起動時と原点復帰時の動作およびブレーキに必要な空間を確保してください。

:::

</section>

</div>
