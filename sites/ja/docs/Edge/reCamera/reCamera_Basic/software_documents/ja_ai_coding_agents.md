---
description: 公式の reCamera 2002 C++ 開発スキルを AI コーディングエージェントにインストールして使用し、SG200X アプリケーションのひな形作成、モデル変換、クロスコンパイル、デプロイ、検証を行います。
title: スキルを使用する
keywords:
  - reCamera
  - reCamera 2002
  - AI コーディングエージェント
  - エージェントスキル
  - SG200X
  - RISC-V
  - エッジ AI
image: https://files.seeedstudio.com/wiki/reCamera/recamera_banner.webp
slug: /recamera_2002_development_cpp_skill
sidebar_position: 6
last_update:
  date: '2026-12-22'
  author: Go
createdAt: '2026-11-20'
updatedAt: '2026-12-22'
url: https://wiki.seeedstudio.com/ja/recamera_2002_development_cpp_skill/
---

import AgentSkillsInstaller from '@site/src/components/recamera/agentSkills';

# スキルを使用して reCamera 2002 アプリケーションを開発する

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/reCamera/recamera_banner.webp" alt="reCamera 2002 AI coding agent skill" /></div>

## はじめに

[reCamera 2002 C++ Dev Toolkit](https://github.com/Seeed-Projects/recamera-2002-cpp-dev) は、reCamera 2002（SG200X）向けの再現可能な C++ ワークフローをエージェントスキルとしてまとめたものです。インストール後、コーディングエージェントはデモワークスペースの生成、モデルの準備、RISC-V バイナリのクロスコンパイル、ホストでのスモークテスト、成果物のパッケージ化、SSH 経由のデプロイ、証跡の収集を行えます。

このスキルは設定に基づいて動作します。`demo.json` にデモの動作を記述し、各段階をコマンドとして実行します。デバイスを使用する前に、オフラインの各段階をすべて通過する必要があります。

:::note
このスキルは **SG200X SoC を搭載した reCamera 2002**（OS >= 0.2.4）を対象としています。reCamera Pro / RV1126B / RKNN には**対応していません**。reCamera Pro には [reCamera Pro Python SDK スキル](/ja/recamera_pro_python_sdk_skill/)を使用してください。
:::

## スキルでできること

- `demo.json` から**デモワークスペースを生成**：ディレクトリ構成、ビルドスクリプト、スターターコード
- **モデルの取得または変換**：Seeed がホストするモデルの取得、または TPU-MLIR による ONNX → `.cvimodel` の変換
- Xuantie ツールチェーンと SG200X SDK を使用して RISC-V C/C++ デモを**クロスコンパイル**
- デバイスなしで**ホストのスモークテストを実行**し、デプロイ前にロジックエラーを検出
- 再現可能な配布のために、ハッシュ付きの決定的な成果物を**パッケージ化**
- **SSH 経由でデプロイ**し、デバイスを調査して障害を診断
- UDP H.264 動画、検出結果のオーバーレイ、パラメータ調整を備えた**ライブビューアを起動**
- **証跡を収集**し、出力をベースラインと比較して評価

## 対応環境

| 項目 | 対応構成 |
| --- | --- |
| デバイス | Seeed reCamera 2002（SG200X）、OS >= 0.2.4 |
| SoC | SG200X |
| ターゲットアーキテクチャ | riscv64 Linux |
| モデル形式 | `.cvimodel`（TPU-MLIR / CVI） |
| ホスト | Linux x86_64（ホスト側の検証には macOS、Windows は WSL2 経由） |
| 対応エージェント | Claude Code、Codex、Gemini CLI |
| 非対応 | reCamera Pro / RV1126B / RKNN |

## スキルをインストールする

<AgentSkillsInstaller skill="recamera-2002" />

インストール後も、スキルのディレクトリ名は `recamera-2002-cpp-dev` のままにしてください。同じディレクトリを複数のエージェントで使用できます。現在のセッションにスキルが表示されない場合は、エージェントを再起動してください。

## スキルを使用する：人数カウントの手順

スキルをインストールすると、各スクリプトを手動で実行する必要はありません。コーディングエージェントに目標を伝えると、スキルのワークフローに従って処理します。以下は、人数カウント機能の二次開発を実際に行ったセッションです。

### 1. タスクを説明する

Claude Code / Codex に次のように入力します：

```text
Use the recamera-2002-cpp-dev skill to implement people counting in the camera view.
```

<div align="center">
  <img width={1000} src="https://files.seeedstudio.com/wiki/reCamera/recamera-people-counter-status-en.png" alt="Starting a people counting task with the recamera-2002-cpp-dev skill" />
  <p><em>エージェントが検証、クロスコンパイル、パッケージ化、デプロイ、ライブビューアの起動を自動的に処理します</em></p>
</div>

ここからは、スクリプトを手動で実行する必要はありません。エージェントはワークスペースの生成からデバイスのライブ表示までスキルに従って処理し、`LIVE_URL` を出力します。

### 2. デプロイしてライブページを開く

エージェントは調査 → インストール → 起動を自動的に実行し、ホスト側のビューアを開いて `LIVE_URL` を出力します。

<div align="center">
  <img width={1000} src="https://files.seeedstudio.com/wiki/reCamera/2002_skill_count.png" alt="People counting count" />
  <img width={1000} src="https://files.seeedstudio.com/wiki/reCamera/2002_skill_result.png" alt="People counting result in the reCamera Live page" />
  <p><em>reCamera Live：ライブ表示、人物の検出枠、カウントライン、パラメータパネル、デバイスログ</em></p>
</div>

ページにはライブ映像、人物の検出枠、入退場人数が表示されます。カウントラインと ROI の変更はすぐに反映されます。

### 3. 改善を繰り返す

会話を続けます：

```text
Move the counting line up and shrink the ROI to the lower half of the frame.
```

```text
Increase the track confirmation frames from 2 to 3 to reduce false counts.
```

```text
Publish the current count and in/out totals to Home Assistant over MQTT.
```

エージェントはプロジェクトを変更し、再ビルド、再デプロイを行い、同じ検証フローを再利用します。

## コマンドリファレンス

ここでは最も一般的な 2 つの実行方法のみを紹介します。すべてのコマンド、パラメータ、注意事項については、公式リポジトリを参照してください：

- [README.md](https://github.com/Seeed-Projects/recamera-2002-cpp-dev/blob/main/README.md)
- [SKILL.md](https://github.com/Seeed-Projects/recamera-2002-cpp-dev/blob/main/SKILL.md)

```bash
# Create a workspace with the live transport skeleton
python3 scripts/new_demo.py --name my_live --task detection --live udp --out ~/reCamera_demo

# Deploy and open the live page
python3 scripts/launch_demo.py --demo-dir ~/reCamera_demo/my_live --host <device-ip>
```

## 開発ワークフロー

1. `demo.json` からワークスペースを**生成**します。
2. プロジェクトの設定をオフラインで**検証**します。
3. RISC-V バイナリを**ビルド**し、ツールチェーンのロック情報を記録します。
4. デバイスなしでホストのロジックを**スモークテスト**します。
5. 成果物のハッシュを含む決定的なアーカイブを**パッケージ化**します。
6. SSH 経由で**デプロイ**し、デバイスを調査します。
7. **証跡を収集**し、結果をベースラインと比較して評価します。

デフォルトでは、スキルはローカルで成果物をビルドして検査します。ファイル転送、サービスの変更、デバイス上での実行は、明示的に要求して許可した場合にのみ行われます。

## トラブルシューティング

| 問題 | 考えられる原因 | 解決策 |
| --- | --- | --- |
| スキルが一覧に表示されない | エージェントがスキルディレクトリを再読み込みしていない | エージェントを再起動し、上記のインストールパスを確認する |
| クロスコンパイルに失敗する | Xuantie GCC 10.2.0、SG200X SDK、または `SG200X_SDK_PATH` がない | Linux/WSL2 ホストを使用し、環境チェックを再実行する |
| モデル変換に失敗する | TPU-MLIR または `onnx` パッケージがない、あるいはモデルの仕様に互換性がない | オプションの依存関係をインストールし、まずモデルの入出力を確認する |
| SSH デプロイに失敗する | デバイスに接続できない、またはパスワードが設定されていない | USB/RNDIS 接続を確認し、`RECAMERA_PASSWORD` を設定する |
| バイナリがホストでは動作するがデバイスでは動作しない | アーキテクチャが間違っている、または C ライブラリに互換性がない | ELF が riscv64 であり、SG200X の sysroot と一致することを確認する |
| ライブ表示に検出結果が表示されない | `live` セクションが不完全、または検出が実装されていない | 成功と報告する前にデモを修正し、`placeholder` または `degraded` と正直に報告する |

## リソース

- [reCamera 2002 C++ Dev Toolkit リポジトリ](https://github.com/Seeed-Projects/recamera-2002-cpp-dev)
- [C/C++ を使用した reCamera での開発](https://wiki.seeedstudio.com/ja/recamera_develop_with_c_cpp/)
- [reCamera 2002 ハードウェア仕様](https://wiki.seeedstudio.com/ja/recamera_2002_series_hardware_and_specs/)
- [reCamera Pro Python SDK スキル](https://wiki.seeedstudio.com/ja/recamera_pro_python_sdk_skill/)

## 質問と回答

### このスキルを reCamera Pro で使用できますか？

いいえ。このスキルは **reCamera 2002（SG200X）** のみを対象としています。reCamera Pro（RV1126B / RKNN）には、[reCamera Pro Python SDK スキル](/ja/recamera_pro_python_sdk_skill/)を使用してください。

### トラブルシューティング用のログをエクスポートするにはどうすればよいですか？

デプロイまたはライブ表示に失敗した場合は、ホスト側のデモログとデバイスログを 1 つのアーカイブにまとめてください：

```bash
# On the host: pack the demo workspace logs and evidence
cd ~/reCamera_demo/my_live
tar -czf recamera-2002-host-logs.tar.gz logs/ evidence/ 2>/dev/null || true

# Collect device-side logs over SSH
ssh recamera@<device-ip> "dmesg > /tmp/dmesg.log; tar -czf /tmp/recamera-2002-device-logs.tar.gz -C /var/log . /tmp/dmesg.log 2>/dev/null" || true
scp recamera@<device-ip>:/tmp/recamera-2002-device-logs.tar.gz .
```

アーカイブを、問題の説明、ハードウェアモデル、reCamera OS のバージョンとともに **techsupport@seeed.io** に送信してください。

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなレベルのサポートを提供しています。ご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
