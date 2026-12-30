---
description: reCamera Pro を使用して QR コードとバーコードを認識し、ライブ映像を直接または Windows/Linux プロキシ経由で表示します。
title: reCamera Pro の QR コードとバーコードの認識
keywords:
  - エッジ AI
  - reCamera Pro
  - QR コード
  - バーコード認識
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_qr_code_barcode
sku: 10003420
sidebar_position: 4
sidebar_label: 'QR コードとバーコードの認識'
last_update:
  date: 12/28/2026
  author: yylin
createdAt: 2026-10-16T00:00:00.000Z
updatedAt: '2026-10-16'
url: https://wiki.seeedstudio.com/ja/recamera_pro_qr_code_barcode/
---

# reCamera Pro の QR コードとバーコードの認識

このガイドでは、ソースを取得し、QR コードとバーコードの認識アプリケーションをビルドして reCamera Pro にインストールする方法と、ライブ映像をデバイスから直接表示するか、Windows/Linux プロキシ経由で表示するかを選択する方法を説明します。Seeed reCamera Pro Wiki のタスク指向の構成に従っています。参考資料：[reCamera Pro クイックスタートガイド](https://wiki.seeedstudio.com/ja/recamera_pro_getting_started/)および [SDK と最小限のアプリケーション](https://wiki.seeedstudio.com/ja/recamera_pro_sdk_setup/)。

## 始める前に

- コンピューターからアクセスできるネットワークに reCamera Pro を接続します。必要に応じて [Wi-Fi アクセスガイド](https://wiki.seeedstudio.com/ja/recamera_pro_wifi_access/)に従い、デバイスの IP アドレスを控えてください。
- クロスコンパイルには、Linux コンピューターまたは 64 ビット Linux ホスト上の WSL を使用します。SDK のセットアップでは数 GB のターゲットビルドファイルをダウンロードするため、インターネット接続と十分なディスク空き容量が必要です。
- 映像に直接アクセスするには、ネットワーク経由でデバイスに接続できるブラウザーが必要です。
- Windows または Linux プロキシを使用する場合は、プロキシコンピューターに Nginx と FFmpeg をインストールします。Linux プロキシには、`libx264` エンコーダーを含む FFmpeg ビルドも必要です。Windows 用の go2rtc 実行ファイルはこのリポジトリに含まれています。
- Web UI でデバイスの初期設定を完了します。以下のデプロイコマンドを使用する前に、**Device Info → Connection Settings** で SSH を有効にしてください。初回ログインとネットワーク設定については、Seeed の[クイックスタートガイド](https://wiki.seeedstudio.com/ja/recamera_pro_getting_started/)を参照してください。

## アプリケーションを reCamera Pro にデプロイする

Web ページを開く前に、認識アプリケーションを reCamera Pro にインストールして実行します。このプロジェクトは RV1126B/aarch64 を対象としているため、Windows または Linux コンピューター向けにビルドされた通常の x86 プログラムはデバイス上で実行できません。

### 1. ソースを取得してクロスコンパイル SDK をインストールする

アプリケーションのソースは [yyling0101-a11y/recamera_pro_qr_code](https://github.com/yyling0101-a11y/recamera_pro_qr_code) で公開されています。ホストツールをインストールし、アプリケーションのソースと、RV1126B コンパイラーおよびターゲット sysroot を提供する Seeed の別リポジトリの [reCamera Pro クロスコンパイル SDK](https://github.com/Seeed-Projects/recamera_pro_toolchain) をクローンします。

```bash
sudo apt update
sudo apt install -y git cmake ninja-build pkg-config
mkdir -p ~/recamera_pro_workspace
cd ~/recamera_pro_workspace
git clone https://github.com/yyling0101-a11y/recamera_pro_qr_code.git
git clone https://github.com/Seeed-Projects/recamera_pro_toolchain.git
cd recamera_pro_toolchain
./scripts/setup.sh
source scripts/env.sh
bash scripts/check-sdk.sh
```

`setup.sh` は Seeed のリリースから SDK ツールチェーンと sysroot をダウンロードします。WSL を使用する場合は SDK を Linux ファイルシステム内に置き、`/mnt/c` 以下には展開しないでください。

### 2. アプリケーションをビルドする

アプリケーションはターゲット用の GStreamer、OpenCV、ZBar、Mosquitto ライブラリをリンクします。SDK の sysroot を使用してください。ホストの x86 ライブラリはデバイス用バイナリには使用できません。

```bash
cd ~/recamera_pro_workspace/recamera_pro_qr_code
export RECAMERA_SDK_ROOT="$(cd ../recamera_pro_toolchain && pwd)"
source "$RECAMERA_SDK_ROOT/scripts/env.sh"
cmake -S cpp -B cpp/build -G Ninja \
  -DCMAKE_TOOLCHAIN_FILE="$RECAMERA_SDK_ROOT/cmake/recamera-pro-toolchain.cmake" \
  -DCMAKE_BUILD_TYPE=Release
cmake --build cpp/build -j4
file cpp/build/qr_pro
```

最後のコマンドで `ARM aarch64` と表示されるはずです。CMake またはリンカーが GStreamer、OpenCV、ZBar、Mosquitto のヘッダーやライブラリが見つからないと報告した場合は、SDK のセットアップが完了し、これらのターゲットライブラリがその sysroot に存在することを確認してください。クロスコンパイルエラーを解決するために、ホスト用の x86 版をインストールしないでください。

### 3. デバイスを準備してアプリケーションをコピーする

USB データケーブルでデバイスをホストに接続して電源を入れるか、ホストと同じ LAN に接続します。デフォルトの USB アドレスは `192.168.42.1` です。ネットワークに表示されるアドレスが異なる場合は、そちらを使用してください。初期設定時に設定したデバイスのパスワードを使用し、`root` として SSH でログインします。初めて SSH 接続する際は、ホストのフィンガープリントを確認してください。アプリケーションディレクトリを作成し、実行ファイル、Web ページ、デバイス側の go2rtc 設定、起動スクリプトをコピーします：

```bash
ssh root@192.168.42.1 'mkdir -p /userdata/qr_rec'
scp cpp/build/qr_pro web/index.html web/go2rtc-recamerapro.yaml \
  scripts/S97qr_go2rtc scripts/S98qr_pro root@192.168.42.1:/userdata/qr_rec/
```

### 4. サービスをインストールして起動する

デバイスにログインして、次を実行します：

```bash
ssh root@192.168.42.1
cd /userdata/qr_rec
cp go2rtc-recamerapro.yaml go2rtc.yaml
mkdir -p www
mv index.html www/index.html
chmod 755 qr_pro S97qr_go2rtc S98qr_pro
cp S97qr_go2rtc S98qr_pro /etc/init.d/
/etc/init.d/S97qr_go2rtc start
/etc/init.d/S98qr_pro start
```

`S97qr_go2rtc` は、デバイスにインストール済みの go2rtc 実行ファイルを使用して、`rkipc` が生成する H.264 メインストリームを読み取ります。`S98qr_pro` は QR コードアプリケーションを起動します。`/etc/init.d/` 内の起動スクリプトは、デバイスの起動時に自動的に実行されます。`/userdata/qr_mqtt.env` に MQTT 認証情報が設定されている場合、アプリケーションの起動スクリプトがそれらを読み込みます。MQTT が設定されていなくても、映像と WebSocket の結果は利用できます。

### 5. デバイスのサービスを確認する

ブラウザーで `http://192.168.42.1:8766/` を開きます。ページが読み込まれ、ステータスが「Results connected」に変わり、ライブ映像が表示されることを確認します。デバイス上のプロセスとログも確認できます：

```bash
ldd /userdata/qr_rec/qr_pro
ps | grep -E 'qr_pro|go2rtc'
tail -n 50 /userdata/qr_rec/qr_pro.log
tail -n 50 /userdata/qr_rec/qr_go2rtc.log
```

`ldd` が `not found` を報告しないことを確認します。デバイスイメージには、バイナリが使用する GStreamer、OpenCV、ZBar、Mosquitto のランタイムライブラリが必要です。

映像に直接アクセスするには、ブラウザーのネットワークから TCP ポート 1986 と TCP/UDP ポート 8557 に到達できる必要があります。ページが読み込まれない場合は、まず `/userdata/qr_rec/qr_pro.log` を確認してください。ページとスキャン結果は正常に動作するものの映像が黒い場合は、go2rtc のログとこれらのポートを確認してください。

### 6. 既存のインストールを更新する

再ビルド後、コピーの手順を繰り返し、デバイス上のサービスを再起動します：

```bash
/etc/init.d/S97qr_go2rtc restart
/etc/init.d/S98qr_pro restart
```

デプロイ後、アプリケーションは直接モードで使用できます。Windows/Linux の Nginx プロキシは、映像を転送するための任意の方法です。設定手順については、以下のセクションを参照してください。デバイスでのコマンド実行が終わったら、`exit` と入力して Linux/WSL ホストに戻ります。以下のホストプロキシの手順では、現在のディレクトリがクローンしたアプリケーションリポジトリであることを前提としています。

> 以下の例では、reCamera Pro に `192.168.42.1`、プロキシコンピューターに `192.168.3.151` を使用します。これらのアドレスは、ご自身のネットワークのアドレスに置き換えてください。

## 映像の接続方法を選択する

| 方法 | URL | 使用する場合 |
| --- | --- | --- |
| デバイスから直接接続（デフォルト） | `http://DEVICE_IP:8766/` | コンピューターから reCamera Pro の TCP 1986 と UDP 8557 に到達できる場合 |
| Windows プロキシ | `http://WINDOWS_HOST_IP:18888/?video=proxy` | Windows の Nginx と go2rtc で映像を転送する場合 |
| Linux プロキシ | `http://LINUX_HOST_IP:18888/?video=proxy` | Linux の Nginx と go2rtc で映像を転送する場合 |

スキャン結果はページの右側に表示されます。Nginx は WebSocket の結果をデバイスに転送します。プロキシモードでは、プロキシコンピューター上の FFmpeg がデバイスの MJPEG ストリームを読み取り、ブラウザー用の WebRTC 映像に変換します。

## 方法 1：デバイスに直接接続する

1. アプリケーションとデバイス側の go2rtc サービスが実行されていることを確認します。
2. ブラウザーで `http://DEVICE_IP:8766/` を開きます。
3. 右上のステータスに「Results connected」と表示されるまで待ち、ライブ映像が表示されることを確認します。

直接アクセスでは、Web ページとスキャン結果の WebSocket に TCP 8766、go2rtc のシグナリングに TCP 1986、WebRTC メディアに TCP/UDP 8557 を使用します。ページと結果は正常に動作するものの映像が黒い場合は、ブラウザーとデバイス間のポート 1986 および 8557 への接続を確認してください。

## 方法 2：Windows コンピューターをプロキシとして使用する

1. Windows 用の Nginx と FFmpeg をインストールします。FFmpeg の `bin` ディレクトリを `PATH` に追加します。go2rtc 実行ファイルは `web/bin/windows/go2rtc.exe` に含まれています。
2. `web/go2rtc-windows.yaml` で、`webrtc.candidates` に Windows コンピューターの LAN IP アドレスを設定し、ストリーム URL にデバイスの IP アドレスが使用されていることを確認します。
3. `web/nginx.conf` で、`D:/path/to/recamera_pro_qr_code/web` をこのリポジトリの `web` ディレクトリへの絶対パスに置き換えます。`/ws` のプロキシ転送先にデバイスの IP アドレスが使用されていることを確認します。
4. リポジトリのルートから PowerShell で go2rtc を起動し、ターミナルを開いたままにします：

   ```powershell
   .\web\bin\windows\go2rtc.exe -config .\web\go2rtc-windows.yaml
   ```

5. Nginx の展開先ディレクトリへのパスとリポジトリの設定を指定して Nginx を起動します。例えば、Nginx が `C:\nginx` にインストールされ、リポジトリが `D:\recamera_pro_qr_code` にある場合：

   ```powershell
   cd C:\nginx
   .\nginx.exe -p C:/nginx/ -c D:/recamera_pro_qr_code/web/nginx.conf
   ```

   Windows ファイアウォールで、受信 TCP 18888、TCP 8557、UDP 8557 を許可する必要があります。Nginx の設定では、`-p` プレフィックスからの相対パスで `mime.types` と `logs` ディレクトリを使用します。

6. ブラウザーで `http://WINDOWS_HOST_IP:18888/?video=proxy` を開きます。

go2rtc API は `127.0.0.1:1986` でのみ待ち受けます。Nginx はシグナリング要求をそこに転送します。API ポートを LAN に直接公開しないでください。

## 方法 3：Linux コンピューターをプロキシとして使用する

以下の手順では Debian/Ubuntu を例に使用します。他のディストリビューションでは、適切なパッケージマネージャーを使用して Nginx と FFmpeg をインストールしてください。

1. クローンしたプロジェクトのルートから、Nginx と `libx264` を含む FFmpeg ビルドをインストールします：

   ```bash
   sudo apt update
   sudo apt install nginx ffmpeg
   ffmpeg -hide_banner -encoders | grep libx264
   ```

   `grep` コマンドの出力に `libx264` が表示されるはずです。表示されない場合は、ディストリビューションの完全な FFmpeg パッケージをインストールするか、x264 を有効にして FFmpeg をビルドしてください。

2. Linux 用の go2rtc 実行ファイルをダウンロードし、`/usr/local/bin/go2rtc` などの PATH 内に配置します。[go2rtc リリース](https://github.com/AlexxIT/go2rtc/releases)から、Linux ホストの CPU アーキテクチャに合ったリリースを選択してください。
3. ウェブページをインストールします：

   ```bash
   sudo install -d /var/www/qr-pro
   sudo install -m 644 web/index.html /var/www/qr-pro/index.html
   ```

4. `web/go2rtc-linux.yaml` を編集します。`webrtc.candidates` に Linux プロキシコンピューターの LAN IP アドレスを設定し、`streams.qr` のデバイス IP アドレスを reCamera Pro のアドレスに置き換えます。この設定では、デバイスの MJPEG ストリームを読み取り、プロキシコンピューターの CPU 上で `libx264` を使用してエンコードします。
5. ターミナルで go2rtc を起動します：

   ```bash
   go2rtc -config web/go2rtc-linux.yaml
   ```

   ターミナルを開いたままにし、設定エラーや FFmpeg エラーがないことを確認します。長期間使用する場合は、同じコマンドを systemd サービスとして設定してください。

6. `web/nginx-site.conf` を Nginx サイトとしてインストールします。`root` が `/var/www/qr-pro` を指し、`/ws` のプロキシ先にデバイスの IP アドレスが使用されていることを確認してから、サイトを有効にして Nginx を再読み込みします。例：

   ```bash
   sudo cp web/nginx-site.conf /etc/nginx/sites-available/qr-pro
   sudo ln -s /etc/nginx/sites-available/qr-pro /etc/nginx/sites-enabled/qr-pro
   sudo nginx -t
   sudo systemctl reload nginx
   ```

   同じ名前のサイトリンクがすでに存在する場合は、既存の設定を確認して再利用してください。

7. プロキシコンピューターで、受信 TCP ポート 18888、TCP ポート 8557、UDP ポート 8557 を許可します。ブラウザーで `http://LINUX_HOST_IP:18888/?video=proxy` を開きます。

Windows と Linux のプロキシモードでは、同じウェブページと Nginx リバースプロキシの処理フローを使用します。go2rtc の設定は、FFmpeg 実行ファイルのパスと Nginx のウェブルートが異なります。プロキシでのエンコードはホストの CPU リソースを使用するため、ホストの CPU 処理能力が不足している場合はダイレクトモードを使用してください。

## スキャン結果の活用

- スキャン結果はページの右側に表示されます。ブラウザーが再接続すると、現在の重複排除期間内の結果を受信できます。
- デバイスは QoS 1 を使用して、MQTT トピック `recamera/qr/result` に結果を配信します。MQTT には、デバイス上の認証情報と MQTT ブローカーへの接続が必要です。
- 視野内にとどまっているバーコードは一度だけ報告されます。60 秒以上視野から外れた後は、再び報告されることがあります。

## トラブルシューティング

| 症状 | 確認事項 |
| --- | --- |
| ページが開かない | Nginx、受信 TCP ポート 18888、プロキシコンピューターの IP アドレスを確認してください |
| ページは開くが、スキャン結果に接続できない | Nginx の `/ws` の接続先に設定されたデバイス IP アドレスを確認し、アプリケーションが TCP 8766 で待ち受けていることを確認してください |
| プロキシモードで映像が黒い | go2rtc が実行中であること、FFmpeg が `http://DEVICE_IP:8766/video.mjpg` を読み取れること、候補 IP アドレスがプロキシコンピューターのアドレスであることを確認してください |
| ダイレクトモードで映像が黒い | デバイス側の go2rtc サービスと、TCP 1986 および TCP/UDP 8557 への接続を確認してください |
| `qr_pro` がすぐに終了する | `ldd /userdata/qr_rec/qr_pro` を実行して `not found` がないか確認し、reCamera Pro SDK の sysroot を使用して再ビルドして、そのランタイムライブラリがインストール済みのファームウェアと一致することを確認してください |
| Nginx がページを見つけられない | Windows/Linux の `root` パスを確認し、そこに `index.html` が存在することを確認してください |
| Linux の FFmpeg でエンコーダーが利用できないと報告される | `ffmpeg -hide_banner -encoders` を実行し、`libx264` が一覧に表示されるか確認してください |

## 詳しく見る

- [reCamera Pro クイックスタートガイド](https://wiki.seeedstudio.com/ja/recamera_pro_getting_started/)
- [reCamera Pro SDK と最小構成のアプリケーション](https://wiki.seeedstudio.com/ja/recamera_pro_sdk_setup/)
- [go2rtc WebRTC ドキュメント](https://github.com/AlexxIT/go2rtc/blob/master/internal/webrtc/README.md)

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
