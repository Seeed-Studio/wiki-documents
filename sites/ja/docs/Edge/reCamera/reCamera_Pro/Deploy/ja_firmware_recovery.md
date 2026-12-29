---
description: ファームウェアのバージョン確認、reCamera Pro のファームウェア更新、システムの再起動、工場出荷時設定へのリセット（ボタンまたは Web UI）によるデバイスの復旧について説明します。
title: ファームウェアの更新と復旧
keywords:
  - reCamera
  - reCamera Pro
  - ファームウェア更新
  - 工場出荷時設定へのリセット
  - 復旧
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_firmware_update
sku: 10003420
sidebar_position: 4
sidebar_label: 'ファームウェアの更新とデバイスの復旧'
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/ja/recamera_pro_firmware_update/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# ファームウェアの更新と復旧

このページでは、**Device Info → System Settings** で行うファームウェアのバージョン確認、ファームウェアの更新、システムの再起動といった運用操作、およびデバイスの動作に問題が生じた場合の復旧方法である工場出荷時設定へのリセットについて説明します。

:::caution 始める前に
更新やリセットを行う前に、[設定のバックアップ](/ja/recamera_pro_backup_restore/)をエクスポートし、現在のファームウェアバージョンを記録してください。作業中はデバイスへの電源供給を安定させてください。更新が中断されると、デバイスが起動できなくなる可能性があります。
:::

## 現在のファームウェアバージョンを確認する

**Device Info → System Settings** を開くと、デバイスの現在のファームウェアバージョンが表示されます（基本的なハードウェアとソフトウェアのバージョンは [Basic Information](/ja/recamera_pro_device_info/#基本情報) にも表示されます）。このバージョンを資産管理リストに記録してください。サポートへの問い合わせや不具合の報告には必ず必要です。

{/* TODO(verify): ファームウェアバージョンの欄を強調した System Settings のスクリーンショットを追加し、公式ファームウェアパッケージの公開場所（ダウンロードページ／リリースノート）と、バージョン番号とリリースの対応関係を記載する。 */}

## ファームウェアを更新する

**Device Info → System Settings** で新しいファームウェアに更新するかどうかを選択し、画面の指示に従います。無線経由の更新中は、緑色のステータス LED が**約 100 ms 間隔で点滅**します。この状態ではデバイスの電源を切らないでください。更新が完了してデバイスが再起動すると、LED は緑色の点灯に戻ります。

更新後：

1. System Settings でファームウェアバージョンを再確認し、新しいバージョンが動作していることを確認します。
2. デバイスが引き続き期待どおりに検出と録画を行うことを確認します（[導入前チェックリスト](/ja/recamera_pro_deploy_checklist/)の項目 5～6 で簡単に確認できます）。
3. 古いバージョンの設定をインポートした場合は、[復元の確認手順](/ja/recamera_pro_backup_restore/#復元を確認する)を再度実行します。

{/* TODO(verify): 現在のファームウェアでの正確な更新手順を記載する。更新をインターネットから無線経由で取得するのか、パッケージとしてアップロードするのか、または両方に対応するのか、更新後に保持されるデータ（設定、アップロード済みモデル、録画データ）、および更新が中断された場合の復旧方法を確認する。 */}

## システムを再起動する

System Settings では、リモートでの**再起動**も可能です。設定のインポート後やネットワークの変更後、または応答しなくなったサービスを復旧する際に使用します。デバイスが再起動し、通常の起動時間内に LED が緑色の点灯に戻るはずです。

## 復旧：工場出荷時設定へのリセット

デバイスが応答しない場合、設定済みのパスワードでアクセスできない場合、または更新後に正常に動作しない場合は、工場出荷時設定に戻してください。方法は 2 つあります。

### 方法 1：本体のボタン

案内音が聞こえるまで、**側面のボタンを約 15 秒間長押し**します。デバイスがリセットモードに入ります。緑色のステータス LED が点灯し続けるまで待ってから、再度ログインします（新品のデバイスと同様に、初期パスワードを使用した初回ログイン手順が適用されます）。

### 方法 2：Web UI

**Device Info → System Settings → Factory Reset** をクリックします。

![工場出荷時設定へのリセットの図](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera-Pro_reset_Device.jpg)

:::warning 工場出荷時設定へのリセットにより、デバイスは出荷時の状態に戻ります
設定は消去されます。リセット後に[設定のバックアップ](/ja/recamera_pro_backup_restore/)を再インポートし、ネットワークアクセス、時刻、検出を再確認してください。

{/* TODO(verify): 現在のファームウェアで工場出荷時設定へのリセットによって保持されるものと消去されるもの（SD/eMMC 上の録画データ、アップロード済みモデルファイル、Wi-Fi 認証情報、管理者パスワード）を正確に記載し、ボタンによるリセットの案内音と 15 秒の長押し時間に変更がないか確認する。 */}
:::

## デバイスがまったく起動しない場合

- まず電源を確認します。緑色の LED が消灯している場合は、コアプロセスが動作していません。緑色の短い点滅は、ファイルシステムが正常に終了されていない SD カードが検出されたことを示します。SD カードを挿し直すか、再フォーマットしてください。
- LED が明滅を繰り返し、点灯状態にならない場合は、起動が停止しています。デバイスの電源を入れ直してから、ボタンによる工場出荷時設定へのリセットを試してください。
- LED の状態については、[クイックスタートのステータスインジケーター](/ja/recamera_pro_getting_started/#ステータスインジケーターのリファレンス)を参照してください。その他の症状については、[症状別のトラブルシューティング](/ja/recamera_pro_qa/#症状別のトラブルシューティング)を参照してください。

{/* TODO(verify): ボタンによるリセットに応答しないデバイスの最終的な復旧方法（USB/SD 経由での工場出荷時システムイメージの再書き込みなど）を確認し、公式の復旧資料が見つかり次第リンクする。 */}

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品をできるだけスムーズにご利用いただけるよう、さまざまなサポートを提供しています。ご希望やニーズに合わせてご利用いただける複数の連絡窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
