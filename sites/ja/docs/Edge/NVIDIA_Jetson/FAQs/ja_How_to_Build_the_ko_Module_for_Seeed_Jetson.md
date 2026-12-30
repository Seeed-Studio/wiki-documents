---
description: JetPack 6.2 を使用して Seeed Jetson BSP 上で .ko ドライバーモジュールを構築します。コンパイル手順、ロード時の注意、PL2303 USB シリアル変換の例を含みます。
title: Seeed の Jetson BSP 向けドライバーモジュールのビルド方法
keywords:
  - jetson
  - jetpack
  - L4T
image: https://files.seeedstudio.com/wiki/reComputer/nvidia-jetpack-6-0-stack.webp
slug: /how_to_build_the_ko_module_for_seeed_jetson
last_update:
  date: 09/24/2025
  author: Dayu
createdAt: '2025-09-26'
updatedAt: '2025-11-14'
url: https://wiki.seeedstudio.com/ja/how_to_build_the_ko_module_for_seeed_jetson/
---


**必要な `.ko` ドライバーモジュールが reComputer/reServer で利用できない場合は、Jetson 上でドライバーモジュールをコンパイルしてロードできます。この Wiki では、JetPack 6.2 を例に、具体的な手順と重要な注意事項を説明します。**

:::note Seeed がまだサポートしていないカメラドライバー
Seeed の BSP がまだサポートしていないカメラについては、GitHub から [Seeed Linux_for_Tegra BSP リポジトリ](https://github.com/Seeed-Studio/Linux_for_Tegra)をクローンし、その手順に従ってホスト PC 上に BSP のビルド環境を準備することを推奨します。ボードとインストール済みの JetPack/L4T リリースに一致するブランチまたはタグを選択し、カメラドライバーを統合して、その BSP 環境でコンパイルします。その後、生成されたドライバーモジュールと必要なデバイスツリーの変更を Jetson にデプロイします。

以下のスタンドアロンモジュールの手順を使用して、稼働中の Jetson システム上でこれらのカメラドライバーを直接コンパイルすることは推奨しません。カメラドライバーは、対象の BSP と一致する必要がある NVIDIA のカメラコンポーネント、カーネル設定、デバイスツリー設定に依存する場合があります。以下の `pl2303` USB-シリアル変換の例は、カメラドライバーを統合するための完全なワークフローではありません。
:::

## 1. ワークスペースの準備

この記事では、**JetPack 6.2** BSP に対応する **L4T 36.4.3** を例に、**reComputer/reServer** 上で `pl2303`（USB-シリアル変換関連のドライバー）の .ko ドライバーモジュールをコンパイルする方法を説明します。

:::tip
このチュートリアルでは、Jetson 上でソースコードをダウンロードし、`.ko` カーネルモジュールをコンパイルします。
:::


まず、L4T のバージョンに応じて、NVIDIA の公式サイトから BSP のソースコードをダウンロードします。

L4T のバージョンと JetPack のバージョンの対応関係が不明な場合は、次のリンクを参照してください：
https://developer.nvidia.com/embedded/jetpack-archive.
<div align="center"><img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/L4T-jetpack.png
" alt="Jetson BSP ワークスペース準備における L4T と JetPack のバージョン情報"/></div>

コンパイルする **L4T（Linux for Tegra）** のリリースを検索します。例：
<div align="center"><img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/google_L4T.jpg" alt="L4T Jetson BSP ソースダウンロードの Google 検索結果"/></div>

<!-- ウェブページを開いたら、以下に示すように、サンプルルートファイルシステム、NVIDIA 公式の BSP、およびクロスコンパイルに使用するツールチェーンをダウンロードして準備します。
<div align="center"><img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/download-BSP-rootfs-toolchain.png" alt="Jetson ワークスペース内の BSP、rootfs、toolchain のダウンロードリンク"/></div> -->

NVIDIA のウェブサイトから対応する BSP のソースコードをダウンロードします：
<div align="center">
<img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/download-src.png" alt="Seeed Jetson BSP ドライバーモジュールのソースコードダウンロードページ"/>
</div>

ダウンロードした BSP ソースコードのアーカイブを作業ディレクトリに配置し、ターミナルで次のコマンドを実行して完全に展開します：
```python
# First extract the main file
tar -xjf public_sources.tbz2

# Enter the extracted directory
cd Linux_for_Tegra/source

# Recursively extract all .tbz2, .tar.bz2, .tar.gz, .tgz, .tar.xz files
find . -type f \( -name "*.tbz2" -o -name "*.tar.bz2" -o -name "*.tar.gz" -o -name "*.tgz" -o -name "*.tar.xz" \) -exec bash -c '
    dir=$(dirname "$1")
    filename=$(basename "$1")
    cd "$dir"
    if [[ "$filename" == *.tbz2 || "$filename" == *.tar.bz2 ]]; then
        tar -xjf "$filename"
    elif [[ "$filename" == *.tar.gz || "$filename" == *.tgz ]]; then
        tar -xzf "$filename"
    elif [[ "$filename" == *.tar.xz ]]; then
        tar -xJf "$filename"
    fi
    cd - > /dev/null
' _ {} \;
```


すべてのアーカイブを展開したら、`Linux_for_Tegra/source` に移動し、キーワードを基にドライバーのソースパスを探します：
```python
sudo find . -type f -name "*<keyword>*"

# For exmaple:
sudo find . -type f -name "*pl2303*"
```
<div align="center">
<img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/path-pl2303.png" alt="pl2303 カーネルモジュールディレクトリのパスを表示するターミナル"/>
</div>

コンパイル用の新しいワークスペースを作成します。ターミナルに表示されたソースパスに従って、ドライバーのソースコードをこのワークスペースにコピーします。

次に、ワークスペース内に、以下の内容でコンパイル用の `Makefile` を作成します：
```cpp
obj-m   += pl2303.o
all:
	make -C /lib/modules/$(shell uname -r)/build M=$(PWD) modules
clean:
	make -C /lib/modules/$(shell uname -r)/build M=$(PWD) clean
```
ここで、`pl2303.o` はコンパイルするドライバーに対応する名前に置き換えてください。

ワークスペースにはソースファイルと `Makefile` の両方が含まれ、以下の図のようになります：
<div align="center">
<img width ="500" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/wkspace-ko.png" alt="コンパイル済み .ko カーネルモジュールを含むワークスペースディレクトリ一覧"/>
</div>

コンパイルする前に、シンボリックリンクを作成する必要があります：
```python
# Remove existing redundant directory if it exists
sudo rm -r /lib/modules/$(uname -r)/build

# Create symbolic link
sudo ln -s /usr/src/linux-headers-$(uname -r)-ubuntu22.04_aarch64/3rdparty/canonical/linux-jammy/kernel-source /lib/modules/$(uname -r)/build
```

シンボリックリンクを作成したら、ワークスペースで次のコマンドを実行してコンパイルし、`.ko `ドライバーモジュールを取得します：
```bash
make
```

コンパイル後、現在のディレクトリに `.ko` ファイルが生成されます：
<div align="center">
<img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/compiled-ko.png" alt="コンパイル済みの .ko カーネルモジュールファイルを表示するターミナル出力"/>
</div>


次に、`.ko` ファイルを正しい配置先のパスにコピーします：
```bash
sudo cp pl2303.ko /lib/modules/$(uname -r)/kernel/drivers/usb/serial/
```

コンパイル済みの `.ko` ドライバーモジュールの配置先パスのプレフィックスは、常に `/lib/modules/$(uname -r)/kernel/` です。サフィックスはドライバーモジュールの種類によって異なり、ソースコードの相対パスから推測できます。これにより、配置先の完全なパスが得られます： 
<div align="center">
<img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/mark_path.png" alt="シンボリックリンク作成用に強調表示されたカーネルモジュールパス"/>
</div>


配置先のパスにコピーしたら、`.ko` ドライバーモジュールをロードします：
```python
sudo depmod -a
sudo modprobe pl2303
```

正常にロードされたら、`modinfo <driver_name>` を実行して確認できます：
<div align="center">
<img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/modinfo-pl.png" alt="pl2303 カーネルモジュールの modinfo コマンド出力"/>
</div>




## リソース

- [Seeed の L4T のソースコード](https://github.com/Seeed-Studio/Linux_for_Tegra)

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに応じて、複数のコミュニケーションチャネルをご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
