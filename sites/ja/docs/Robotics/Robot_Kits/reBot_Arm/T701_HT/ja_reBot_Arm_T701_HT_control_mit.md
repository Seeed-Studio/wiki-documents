---
title: reBot Arm T701 HT MIT 制御 SDK
sidebar_label: MIT 制御 SDK
description: T701-HT SDK で単一モーターの5パラメーター MIT 制御を実行し、CAN の選択、目標軌道、フィードバック、原点復帰後の停止について理解します。
keywords:
  - reBot
  - T701 HT
  - Python SDK
  - MIT 制御
  - モーター制御
slug: /rebot_t701_ht_control_mit
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp
translation:
  skip: [zh-CN]
last_update:
  date: 12/22/2026
  author: liujunjie
createdAt: '2026-11-18'
url: https://wiki.seeedstudio.com/ja/rebot_t701_ht_control_mit/
updatedAt: '2026-11-27'
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';

# reBot Arm T701 HT MIT 制御 SDK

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

T701-HT SDK の MIT インターフェースでは、目標位置、目標速度、フィードフォワードトルク、位置ゲイン `Kp`、速度ゲイン `Kd` をまとめて設定します。このページでは、単一モーターの正弦波追従サンプルと、そのパラメーター、フィードバック、停止手順を紹介します。アーム全体の重力補償と直交座標制御については、[Pinocchio を使用した T701 HT](https://wiki.seeedstudio.com/ja/rebot_t701_ht_pinocchio/) を参照してください。

<section className="section-card">

## ロボットの準備

[T701 HT クイックスタートのインストール手順](https://wiki.seeedstudio.com/ja/rebot_t701_ht_getting_started/#SDKのインストール)に従って SDK を入手し、依存関係をインストールします。シリアルポートの対応付けと関節およびグリッパーのフィードバック確認を完了し、選択したモーターのゼロ位置を確認してください。

- **接続。** 左アームを CAN1 に、右アームを CAN2 に接続します。ドライバーは、列挙された順に一致するシリアルポートを使用します。実行前にクイックスタートで対応付けを確認してください。右アームは単独でテストする場合でも、2番目に一致するポートが必要です。
- **モーター ID。** 各アームでは、ID1～ID7 が7つの関節、ID8 がグリッパーです。
- **作業ディレクトリ。** このページのすべてのコマンドは SDK のルートから実行します。新しいターミナルまたは SSH セッションを開くたびに、そのディレクトリに戻って環境を有効化してください。

```bash
conda activate t701-ht
```

:::warning[実行前に動作範囲を確認してください]

動作コマンドを実行すると、アームの再選択や確認なしに、選択したモーターが直ちに動き始めます。ハードウェアを固定し、搭載物を取り外して、動作範囲と復帰経路に障害物がないようにしてください。ハードウェアから離れず、関節やグリッパーの挟み込み箇所に近づかないでください。

元の目標範囲は **±π rad（±180°）** です。動作ループは低レベルのモーターインターフェースを直接呼び出し、高レベルの関節制限や重力補償を適用しません。**組み立て済みのアームで元の軌道を実行しないでください。** 特に、ID8 グリッパーの高レベルの範囲は **−0.2～2.2 rad** であるため、元の軌道を実行できません。実行前に、選択した機構に合わせて目標位置と対応する速度を調整し、軌道全体と復帰経路を確認してください。

:::

</section>

<section className="section-card">

## モーターを1つ選択して実行する

サンプルは `scripts/motor_example/t701_ht_pos_vel_torque_kp_kd_control.py` です。上記の軌道を確認して調整した後、配線に合ったコマンドを1つ選択してください。

**左アーム CAN1、モーター ID8：**

```bash
python scripts/motor_example/t701_ht_pos_vel_torque_kp_kd_control.py --can-port 1 --motor-id 8 --arm left
```

**右アーム CAN2、モーター ID8：**

```bash
python scripts/motor_example/t701_ht_pos_vel_torque_kp_kd_control.py --can-port 2 --motor-id 8 --arm right
```

| 引数 | 値 | 用途 |
| --- | --- | --- |
| `--can-port` | 1～7 | ドライバーの1始まりの `canport_id`。標準配線でポートの対応付けを確認済みの場合、左アームには 1、右アームには 2 を使用します。 |
| `--motor-id` | 1～8 | 指定したチャンネル上で、この ID を持つモーターを1つだけ選択します。 |
| `--arm` | `left` / `right` | 指定した側のモータータイプと原点復帰設定を選択します。 |

3つの引数はすべて必須です。アームやモーターのデフォルト選択はありません。`--arm` は CAN チャンネルを選択せず、右アームの軌道を反転することもありません。サンプルは対応する YAML から一時的な単一モーター設定を生成するため、アーム全体のモーターリストを編集する必要はありません。

</section>

<section className="section-card">

## MIT パラメーターと目標軌道

この抜粋は動作ループからのものです。サンプルは `motor` と `robot` を作成します。選択したモーターのコマンドを設定してから送信します。

```python
motor.pos_vel_tqe_kp_kd(pos, vel, 0.0, 2, 0.5)
robot.send()
```

| パラメーター（呼び出し順） | 意味 | 元の設定 |
| --- | --- | --- |
| `pos` | 目標位置、rad | `π × sin(2π × 0.1 × t)`、振幅は π rad。 |
| `vel` | 目標速度、rad/s | `0.2 × π² × cos(2π × 0.1 × t)`、目標位置の時間微分。 |
| `tqe` | フィードフォワードトルク、Nm | `0.0`。フィードフォワードがゼロでも、モーターの出力トルクがゼロになるとは限りません。 |
| `kp` | 位置ゲイン | `2`。 |
| `kd` | 速度ゲイン | `0.5`。 |

元の周波数は **0.1 Hz**、周期は **10秒**、目標速度の最大値は約 **1.974 rad/s** です。位置を `offset + A × sin(2π × f × t)` に変更する場合は、対応する速度 `A × 2π × f × cos(2π × f × t)` を使用し、`offset − A` から `offset + A` までの全範囲が許容されることを確認してください。

サンプルでは `t` に `time.time()` を使用します。初期位相は起動時刻に依存するため、目標値がゼロ以外から始まる場合があります。

ループは各送信後に `0.001` 秒間スリープします。通信、計算、表示にも時間がかかるため、これは固定の 1 kHz リアルタイムループではありません。

</section>

<section className="section-card">

## 状態フィードバックの読み取り

起動時に、ターミナルに制御対象のモーター数が表示されます。その後、ループを100回繰り返すごとに、選択したモーターの状態が表示されます。

| フィールド | 意味 |
| --- | --- |
| `position` | 現在のモーター位置。rad で表示され、度にも変換されます。 |
| `velocity` | 現在のモーター速度、rad/s。 |
| `torque` | 報告されたモータートルク、Nm。 |
| `mode` | 低レベル SDK が返すモード値。 |
| `fault` | 低レベル SDK が返す故障コード。16進数で表示されます。 |

サンプルは `motor.get_motor_state()` を通じてこれらのフィールドを読み取ります。表示間隔は実際のループタイミングに依存します。サンプルは故障コードを解読せずに、モード値と故障値を表示します。

</section>

<section className="section-card">

## 原点復帰と終了

1. 最初の `Ctrl+C` で正弦波追従を終了します。スクリプトはフィードバックを確認し、滑らかな原点復帰を試みます。
2. 原点復帰には、位置、速度、最大トルクのインターフェース `pos_vel_MAXtqe()` を使用し、`--arm` で選択した側の原点復帰設定を適用します。
3. 原点復帰後、停止処理は減衰ブレーキコマンドを送信します。原点復帰中にもう一度 `Ctrl+C` を押すと、復帰を中断してブレーキを試みます。フィードバックが無効な場合や原点復帰に失敗した場合も、停止処理はブレーキを試みます。

最初の `Ctrl+C` によって動作が始まる場合があります。減衰ブレーキは位置の保持を保証しません。起動時と停止時には機構を支えてください。

</section>

<section className="section-card">

## アーム全体に MIT 制御を使用する

単一モーターのサンプルは低レベルの `motor` オブジェクトを使用します。アーム全体の制御には `Lib.t701_ht.T701HT` を使用し、関節とグリッパーにそれぞれ別のインターフェースを使用します。

| インターフェース | パラメーターと送信動作 |
| --- | --- |
| `motor.pos_vel_tqe_kp_kd(pos, vel, tqe, kp, kd)` | 1つのモーターに対する5つのスカラーパラメーター。その後 `robot.send()` を呼び出して送信します。 |
| `arm.pos_vel_tqe_kp_kd(pos, vel, tqe, kp, kd)` | グリッパーを除く、長さ7の関節ベクトル5つ。送信前に設定された目標関節位置の範囲を確認し、範囲外の目標に対しては `False` を返します。 |
| `arm.gripper_control_MIT(pos, vel, tqe, kp, kd, send=True)` | グリッパーの5つのスカラーパラメーター。目標グリッパー位置の範囲を確認し、デフォルトで送信します。`send=False` の場合は、同じサイクルで関節コマンドとともに送信するためにコマンドをキューに入れるだけです。範囲外の目標に対しては `False` を返します。 |

アーム全体の MIT インターフェースによる目標位置の確認は、軌道設計やトルク制限の代わりにはなりません。重力フィードフォワードや自動停止処理には、[Pinocchio のページ](https://wiki.seeedstudio.com/ja/rebot_t701_ht_pinocchio/)からリンクされている完全なサンプルを使用してください。

</section>

</div>
