---
title: "7.3 Jetson で LightNav ナビゲーションデモを実行する"
description: "モバイルロボットのフルスタックコース：7.3 Jetson で LightNav ナビゲーションデモを実行する"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_navigation_prediction_closed_loop_control
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 実験用コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 7.3 Jetson で LightNav ナビゲーションデモを実行する

[英語](/ja/jetson_mobile_robot_navigation_prediction_closed_loop_control)

前の章では、LightNav が画像と指示から経路を生成する仕組みを説明しました。ここでは、準備済みの AGX Orin でシャーシのシミュレーションを実行し、冷蔵庫を探すよう指示して、予測、移動、新しいカメラ映像がループで更新される様子を観察します。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/assets/demo.gif" alt="LightNav chassis navigation demo" /></div>

*図 7.3-1. シャーシが部屋を観察し、経路を予測して、言語による指示に応じて移動します。*

この章では、プロジェクト、モデルの重み、2 つの Python 環境、シーン、シャーシのアセットが準備済みであることを前提とします。初めてインストールする場合は、[実習ガイドのルート B](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md#route-b-prepare-a-new-device)を完了してください。独自の CAD を使用する場合は、[カスタムシャーシの資料](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/code/examples/custom-chassis/README.md)を参照してください。以下のコマンドでは、既存のプロジェクトのデフォルトアセットを使用します。

## 7.3.1 Jetson でサービスを確認して起動する

SSH で接続し、**Jetson のターミナル**で次を実行します：

```bash
cd /home/seeed/workspace/LightNav-0
bash scripts/jetson_lightnav.sh status
python3 scripts/jetson_sim_demo.py status
```

ポート 8050 のモデルサービスは GPU 推論を実行します。ポート 8091 のデモはシミュレーションとウェブインターフェースを提供します。準備済みのモデルを再利用してください。既存のデモを使用する前に、他の人が操作していないことを確認してください。

**実行されていないサービスだけを起動してください。** モデルが停止している場合：

```bash
bash scripts/jetson_lightnav.sh start
bash scripts/jetson_lightnav.sh status
```

モデルの準備が完了するまで待ちます。デモが停止している場合は、起動して正常性を確認します：

```bash
python3 scripts/jetson_sim_demo.py start --host 127.0.0.1 --port 8091
curl -fsS http://127.0.0.1:8091/api/health
```

`ok=true`、`model_ready=true`、シミュレーションのフィールド `physics_alive=true` と `render_alive=true` が表示され、`frame_age_s` が 1 未満であることを確認します。数秒後に再確認し、シミュレーション時間とフレーム数が進んでいることを確認してください。プロセス ID が返されただけでは、準備が完了したとは判断できません。

これらのコマンドは、元のデプロイ環境のアセットパスを使用します。移動先にコースのアセットを準備した場合は、[実習ガイドのルート A](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md#route-a-use-an-already-deployed-device)に記載された設定引数を指定してください。ファイルが見つからない場合は、再インストールする前にアセットパスを確認してください。

## 7.3.2 自分のコンピューターからウェブデモを開く

以下を**自分のコンピューター**で実行します。`YOUR_JETSON_IP` と、必要に応じて SSH ユーザー名を置き換えてください。2 つの独立した接続に、それぞれ別のターミナルを使用します。

ターミナル 1：

```bash
export JETSON_HOST=seeed@YOUR_JETSON_IP
ssh -N -o ControlMaster=no -o ControlPath=none \
  -o ExitOnForwardFailure=yes \
  -L 127.0.0.1:18091:127.0.0.1:8091 "$JETSON_HOST"
```

ターミナル 2：

```bash
export JETSON_HOST=seeed@YOUR_JETSON_IP
ssh -N -o ControlMaster=no -o ControlPath=none \
  -o ExitOnForwardFailure=yes \
  -L 127.0.0.1:18092:127.0.0.1:8091 "$JETSON_HOST"
```

両方のターミナルを開いたまま、**http://127.0.0.1:18091/** にアクセスします。

このアドレスでは、ページは映像に 18091、制御に 18092 を使用するため、両方のトンネルが必要です。トンネルがそれ以上何も出力せずに待機するのは正常です。ポートが使用中の場合は、既存のローカルトンネルを確認してください。Jetson のバックエンドはモデルのポート 8050 に接続するため、ブラウザーに別途モデル用のトンネルは必要ありません。

## 7.3.3 1 つの指示でナビゲーションを開始する

一人称視点と三人称視点の映像が更新され、モデルの準備が完了していることを確認します。次のように入力します：

> 部屋の中の冷蔵庫を見つけて、その横で停止してください。

独自の指示を試すこともできます。**Start navigation** を 1 回クリックします。システムは画像の収集、予測の要求、有効な経路の追従を継続するため、予測のたびにクリックする必要はありません。

次の 3 つの領域を確認します：

- **ライブ映像：** ロボットが現在見ているものと、シャーシが移動しているかどうか。
- **最新の予測：** その判断に使用された撮影画像、目標の指示方向、経路。
- **俯瞰軌跡：** 参照経路とロボットの実際の移動。

新しい予測の計算中も、ロボットはまだ有効な経路への追従を続けることができます。経路を走り終えた場合、結果が古くなった場合、またはチェックに失敗した場合は、待機または停止し、その理由がページに表示されます。再開する前に理由を確認してください。

**STOP** はタスクを直ちにキャンセルします。**RESET** は停止したシミュレーションを設定済みの開始位置に戻します。指示を変更したり再試行したりする前に、STOP を押してロボットが停止したことを確認してください。モデルによる停止、ユーザーによるキャンセル、経路チェックによる停止は、それぞれ区別して記録してください。

## 7.3.4 デモを終了する

ページ上の STOP を押します。自分のグループのデモを終了するには、Jetson で次を実行します：

```bash
cd /home/seeed/workspace/LightNav-0
python3 scripts/jetson_sim_demo.py stop
```

各ローカル SSH ターミナルで `Ctrl+C` を押してトンネルを閉じます。共有モデルサービスは講師の指示に従って扱い、自分のデモプロセスの管理にはランチャーを使用してください。

起動時の出力または `status` の出力フィールドでログディレクトリを確認できます。指示、終了理由、観察結果を保存してください。詳しい分析については、[実習ガイド](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md)を参照してください。

## 7.3.5 簡単なトラブルシューティング

| 症状 | 最初に確認すること |
| --- | --- |
| ページが開かない | Jetson のデモの状態とローカルの 18091 トンネル |
| 映像は表示されるがボタンが動作しない | 18092 制御トンネルと競合する制御クライアント |
| モデルの準備ができていない | 8050 のモデルの状態。準備完了後、所有者に使用されていないデモだけを再起動するよう依頼する |
| ロボットが待機または停止する | 表示された理由：モデルによる停止、参照経路の期限切れ、または衝突チェック |

サービスの準備状態、ブラウザーの接続、モデルの応答、実際の移動をこの順に確認してください。初回デプロイ、アセットの準備、さらなる診断については、[完全版の実習ガイド](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md)を参照してください。

[7.2 LightNav-0 を理解する](/ja/jetson_mobile_robot_semantic_grounding_learned_vln) · [M7 に戻る](/ja/jetson_mobile_robot_vision_language_navigation_overview)

---

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけスムーズにご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
