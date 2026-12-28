---
description: Reachy Mini Lite と Wireless 向けの、カメラ、マイク、サーボ、SSH、アプリインストール、Wi‑Fi に関する一般的な問題とセルフチェック手順をまとめています。
title: Reachy Mini FAQ とセルフチェックガイド
slug: /reachymini_self_check
image: https://files.seeedstudio.com/wiki/robotics/Reachymini/funny/Reachy-mini-wake-up-companion.webp
keywords:
  - reachy mini
  - faq
  - self-check
  - troubleshooting
sku: 100090917,100025004
last_update:
  date: 11/27/2026
  author: ZhuYuan
translation:
  skip: [zh-CN]
createdAt: '2026-11-23'
updatedAt: '2026-11-23'
url: https://wiki.seeedstudio.com/ja/reachymini_self_check/
---
import SelfCheckTabs from '@site/src/components/robotics/RebotGraspingTabs';
import TabItem from '@theme/TabItem';
import styles from '@site/src/components/robotics/rebot-grasping-demo.module.css';

# Reachy Mini FAQ とセルフチェックガイド

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/funny/Reachy-mini-wake-up-companion.webp"
alt="Reachy Mini デスクトップロボット"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

このガイドでは、有線版（Lite）と Wireless 版の両方の Reachy Mini について、よくある問題とトラブルシューティング手順を説明します。

## トラブルシューティングカテゴリを選択

下のタブをクリックして、対応するトラブルシューティング手順または使用ガイドを表示します。

<div className={styles.page}>
<SelfCheckTabs defaultValue="camera" queryString="self-check">
<TabItem value="camera" label="1 · カメラ">

## 1. カメラのトラブルシューティング

### 1. ケーブルの向きを確認する

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini1.webp"
alt="正しいカメラケーブルの向き"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 2. 配線が正しいのに問題が続く場合

ロボットのファームウェアとアプリを最新バージョンに更新してください。

アップデートが利用可能な場合、アプリが通知します。アプリの設定からロボットのファームウェアを更新できます。

### 3. 更新後も問題が解決しない場合

**Wireless 版：**

アプリがカメラを占有しないように終了します。Reachy Mini に SSH 接続し、ターミナルで `reachyminios_check` を実行して、カメラのログにエラーがないか確認します。

**有線（Lite）版：**

USB ケーブルで Reachy Mini をコンピュータに接続します。アプリを終了してカメラを解放し、Windows の「カメラ」アプリを開いて Reachy Mini のカメラ映像が表示されるか確認します。

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini2.webp"
alt="Windows でのカメラ確認"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini3.webp"
alt="カメラ映像の確認"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 4. それでも解決しない場合はテクニカルサポートへ連絡

**サポートチームが交換部品の手配を行えるよう、手順 1〜3 のスクリーンショットと、ロボット底面に記載されているシリアル番号（SN）を提供してください。関連 SKU：**

カメラ SKU: 114993030

カメラケーブル SKU: 100093903

</TabItem>

<TabItem value="microphone" label="2 · マイク">

## 2. マイクのトラブルシューティング

### 1. ケーブルの向きを確認する：下図の接続は誤りです。GND と記載された面が下向きになるようにしてください

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini4.webp"
alt="誤ったマイク接続。GND 側は下向きにする必要があります"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 2. 配線が正しいのに問題が続く場合

ロボットのファームウェアとアプリを最新バージョンに更新してください。

アップデートが利用可能な場合、アプリが通知します。アプリの設定からロボットのファームウェアを更新できます。

### 3. 更新後も問題が解決しない場合

**Wireless 版：**

アプリを終了してカメラとオーディオデバイスを解放します。Reachy Mini に SSH 接続し、ターミナルで `reachyminios_check` を実行して、マイクのログにエラーがないか確認します。

**有線（Lite）版：**

USB ケーブルで Reachy Mini をコンピュータに接続します。アプリを終了してマイクを解放し、Windows でマイク設定を検索して、Reachy Mini のマイクが利用可能で入力を受信しているか確認します。

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini5.webp"
alt="Windows のマイク設定"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini6.webp"
alt="マイク入力の確認"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 4. それでも解決しない場合はテクニカルサポートへ連絡

**サポートチームが交換部品の手配を行えるよう、手順 1〜3 のスクリーンショットと、ロボット底面に記載されているシリアル番号（SN）を提供してください。関連 SKU：**

マイク SKU: 100018615

</TabItem>

<TabItem value="servo" label="3 · サーボ">

## 3. サーボのトラブルシューティング

### 1. サーボが正しく取り付けられているか確認する

下の画像を参照してください。

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini7.webp"
alt="サーボ取り付けの参考図"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 2. 取り付けが正しいことを確認したら、サーボ ID を再割り当てする

#### 有線（Lite）版

あらかじめ Python 3.10 以降をインストールしてください。

##### Windows PowerShell

```powershell
git clone https://github.com/xiehuangbao888/Reachymini_Servo_Assistant.git
cd Reachymini_Servo_Assistant
python -m pip install -r requirements.txt
python web_tool.py --port 8767
```

##### macOS ターミナル（システムの Python インストール制限を回避するため、仮想環境の使用を推奨）

```bash
git clone https://github.com/xiehuangbao888/Reachymini_Servo_Assistant.git
cd Reachymini_Servo_Assistant
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python web_tool.py --port 8767
```

ツールが起動するとブラウザが自動的に開きます。あるいは [http://127.0.0.1:8767](http://127.0.0.1:8767) にアクセスすることもできます。

#### Wireless 版

##### 1. コンピュータとロボットを同じ Wi‑Fi ネットワークに接続し、Windows PowerShell で次を実行します（ROBOT_IP をロボットの IP アドレスに置き換え）

```powershell
ssh pollen@ROBOT_IP
```

パスワード `root` を入力します。

##### 2. ロボットの Raspberry Pi にログインしたら、最初にプロジェクトをインストールする

```bash
git clone https://github.com/xiehuangbao888/Reachymini_Servo_Assistant.git
cd Reachymini_Servo_Assistant

python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
```

##### 3. ツールを起動する前に、サーボのシリアルポートを使用しているサービスを停止します。そうしないとサーボをスキャンできません

ロボットの頭部を支え、他のサーボデバッグ用プログラムを閉じてから、次を実行します：

```bash
sudo systemctl stop reachy-mini-daemon.service

.venv/bin/python web_tool.py --no-browser --port 8767
```

##### 4. Windows で別の PowerShell ウィンドウを開き、次のコマンドを実行します（ROBOT_IP をロボットの IP アドレスに置き換え）。パスワード入力後に出力が何も表示されなくても正常です

```powershell
ssh -N -o ExitOnForwardFailure=yes -L 127.0.0.1:8767:127.0.0.1:8767 pollen@ROBOT_IP
```

**Windows のブラウザで次のアドレスを開きます：**

http://localhost:8767

または

http://127.0.0.1:8767

##### 5. 作業完了後にサービスを復元する

ツールを実行しているロボット側のターミナルで `Ctrl+C` を押して停止し、次を実行します：

```bash
sudo systemctl start reachy-mini-daemon.service
```

シリアルポート `/dev/ttyAMA3` を選択します。

ボーレートを `1000000` に設定します。

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini8.webp"
alt="サーボアシスタントのインターフェース"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

</TabItem>

<TabItem value="ssh" label="4 · SSH 接続">

## 4. SSH でロボットに接続する

### 1. ユーザー名：pollen

パスワード：`root`

### 2. IP アドレスを確認する

Reachy Mini アプリ内でロボットの IP アドレスを確認できます（`192.168` で始まるアドレスなど）。

### 3. Reachy Mini とコンピュータを同じ Wi‑Fi ネットワークに接続する

SSH に慣れている場合は、ターミナルで `ssh pollen@ROBOT_IP` を実行し、`ROBOT_IP` をロボットの IP アドレスに置き換えてください。そうでない場合は、[XTerminal](https://www.xterminal.cn/) をダウンロードできます。

インストール後、登録はスキップし、右上の接続ボタンを使用します。

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini9.webp"
alt="XTerminal で SSH 接続を作成する"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

下図のように接続情報を入力して保存し、「Connect」をクリックすると Reachy Mini 上でターミナルが開きます。

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini10.webp"
alt="XTerminal の SSH 接続設定"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 4. 有効化された仮想ネットワークアダプタが SSH 接続の妨げになることがあります

</TabItem>

<TabItem value="download" label="5 · アプリのダウンロード">

## 5. Reachy Mini アプリのダウンロード

### 1. デスクトップアプリ

[公式ダウンロードページ](https://pollen-robotics.com/reachy-mini/download/)から、Windows、macOS、Linux 向けの最新インストーラをダウンロードしてください。

以前のバージョンは [GitHub のリリースページ](https://github.com/pollen-robotics/reachy-mini-desktop-app/releases)で入手できます。

### 2. モバイルアプリ

Wireless 版専用です。

モバイルアプリは iOS と Android をサポートしています。

[公式ダウンロードページ](https://pollen-robotics.com/reachy-mini/download/)にある App Store または Google Play のリンクを使用してください。

[モバイルアプリガイド](https://pollen-robotics.com/reachy-mini/blog/software-stack/)も参照してください。

</TabItem>

<TabItem value="assembly" label="6 · 組み立てガイド">

## 6. 組み立て動画とガイド

**動画ガイド**

https://pollen-robotics.com/reachy-mini/getting-started/

**イラスト付きガイド**

https://huggingface.co/spaces/pollen-robotics/Reachy_Mini_BETA_Assembly_Guide

</TabItem>

<TabItem value="wifi" label="7 · Wi-Fi とホットスポット">

## 7. ワイヤレス版が Wi-Fi またはホットスポットに接続できない

### 1. キャンパスネットワークなど、認証が必要な公共ネットワークは避け、安定した Wi-Fi ネットワークがない場合は個人のスマホのホットスポットを試す

### 2. Bluetooth で接続し、下のボタンを使ってネットワーク設定をリセットする

PIN の入力を求められたら：

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini11.webp"
alt="Bluetooth PIN プロンプト"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

このオプションを使ってネットワーク設定をリセットします：

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini12.webp"
alt="Reachy Mini のネットワーク設定をリセットする"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

その後、ロボットの電源を入れ直し、アプリを再起動します。

### 3. ロボットが Wi-Fi には接続できるが最後のステップで止まってしまう場合、Bluetooth で接続して IP アドレスを取得する

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini13.webp"
alt="Bluetooth 経由でロボットの IP アドレスを取得する"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

IP アドレスが分かったら、ホーム画面に戻り、そのアドレスを使って接続します。

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini14.webp"
alt="ホーム画面から IP アドレスで接続する"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 4. ロボットとアプリを再起動し、接続を再試行する

</TabItem>

<TabItem value="usb" label="8 · USB の使用">

## 8. USB ポートの用途

**ワイヤレス版：** USB ポートは USB スピーカーなどの周辺機器をサポートします。ワイヤレス版はコンピュータとの接続に USB を使用しません。

**有線（Lite）版：** USB ポートは Reachy Mini をコンピュータに接続します。

</TabItem>

<TabItem value="tutorials" label="9 · チュートリアル">

## 9. チュートリアルとサンプル

### 1. Doubao やその他の言語モデル、Home Assistant 連携、ロボットアームの音声制御、Reachy Mini × XIAO 画面モーションコントロールなどを扱う開発チュートリアルについては、[Seeed Wiki](https://wiki.seeedstudio.com/ja/reachymini_getting_started/) を参照してください

### 2. [公式 Hugging Face ドキュメント](https://huggingface.co/docs/reachy_mini/index) を参照してください

</TabItem>

<TabItem value="huggingface" label="10 · Hugging Face とアップデート">

## 10. Hugging Face へのログイン、表情の切断、アプリのダウンロード、およびアップデート失敗

ネットワークから Hugging Face にアクセスできない場合は、プロキシまたは VPN 接続を設定してください。有線（Lite）版ではコンピュータ側で設定し、ワイヤレス版ではロボット本体で設定します。

接続設定については、AI アシスタントに手伝ってもらうこともできます。例えば、Codex に次のように依頼します：

> Reachy Mini のアプリを使えるようにするため、プロキシまたは VPN を設定するのを手伝ってください。ロボットにリモート接続してセットアップを支援してください。ユーザー名は `pollen`、パスワードは `root`、IP アドレスは ROBOT_IP（調べたアドレスに置き換えてください）です。

</TabItem>

</SelfCheckTabs>
</div>
