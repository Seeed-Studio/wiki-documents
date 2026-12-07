---
description: Seeed の Jetson BSP 用ドライバーモジュールをビルドする方法
title: Seeed の Jetson BSP 用ドライバーモジュールをビルドする方法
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

## 1. 作業環境の準備

この記事では、**JetPack 6.2** BSP に対応する **L4T 36.4.3** を例に、**reComputer/reServer** 上で `pl2303`（USB-シリアル変換に関連するドライバー）の .ko ドライバーモジュールをコンパイルする方法を説明します。

:::tip
このチュートリアルでは、Jetson 上でソースコードをダウンロードし、`.ko` カーネルモジュールをコンパイルします。
:::


まず、使用している L4T のバージョンに応じて、NVIDIA の公式サイトから BSP のソースコードをダウンロードします。

L4T と JetPack のバージョンの対応関係が不明な場合は、次のリンクを参照してください：
https://developer.nvidia.com/embedded/jetpack-archive.
<div align="center"><img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/L4T-jetpack.png
"/></div>

コンパイルする特定の **L4T（Linux for Tegra）** リリースを検索します。例：
<div align="center"><img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/google_L4T.jpg"/></div>

<!-- ウェブページを開いたら、以下に示すように、サンプルのルートファイルシステム、NVIDIA 公式の BSP、およびクロスコンパイルに使用するツールチェーンをダウンロードして準備します。
<div align="center"><img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/download-BSP-rootfs-toolchain.png"/></div> -->

NVIDIA のウェブサイトから対応する BSP のソースコードをダウンロードします：
<div align="center">
<img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/download-src.png"/>
</div>

ダウンロードした BSP ソースコードのアーカイブを作業ディレクトリに配置し、ターミナルで次のコマンドを実行してすべて展開します：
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


すべてのアーカイブを展開したら、`Linux_for_Tegra/source` に移動し、キーワードを使ってドライバーのソースパスを探します：
```python
sudo find . -type f -name "*<keyword>*"

# For exmaple:
sudo find . -type f -name "*pl2303*"
```
<div align="center">
<img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/path-pl2303.png"/>
</div>

コンパイル用の新しい作業ディレクトリを作成します。ターミナルに表示されたソースパスに従って、ドライバーのソースコードをこの作業ディレクトリにコピーします。

次に、作業ディレクトリ内に、以下の内容でコンパイル用の `Makefile` を作成します：
```cpp
obj-m   += pl2303.o
all:
	make -C /lib/modules/$(shell uname -r)/build M=$(PWD) modules
clean:
	make -C /lib/modules/$(shell uname -r)/build M=$(PWD) clean
```
ここで、`pl2303.o` はコンパイルするドライバーに対応する名前に置き換えてください。

作業ディレクトリにはソースファイルと `Makefile` の両方が含まれ、以下の図のようになります：
<div align="center">
<img width ="500" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/wkspace-ko.png"/>
</div>

コンパイルする前に、シンボリックリンクを作成する必要があります：
```python
# Remove existing redundant directory if it exists
sudo rm -r /lib/modules/$(uname -r)/build

# Create symbolic link
sudo ln -s /usr/src/linux-headers-$(uname -r)-ubuntu22.04_aarch64/3rdparty/canonical/linux-jammy/kernel-source /lib/modules/$(uname -r)/build
```

シンボリックリンクを作成したら、作業ディレクトリで次のコマンドを実行してコンパイルし、`.ko `ドライバーモジュールを取得します：
```bash
make
```

コンパイル後、現在のディレクトリに `.ko` ファイルが生成されます：
<div align="center">
<img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/compiled-ko.png"/>
</div>


次に、`.ko` ファイルを正しいコピー先のパスにコピーします：
```bash
sudo cp pl2303.ko /lib/modules/$(uname -r)/kernel/drivers/usb/serial/
```

コンパイル済みの `.ko` ドライバーモジュールでは、コピー先のパスの先頭部分は常に `/lib/modules/$(uname -r)/kernel/` です。後続部分はドライバーモジュールの種類によって異なり、ソースコードの相対パスから推測することで、コピー先の完全なパスが得られます： 
<div align="center">
<img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/mark_path.png"/>
</div>


コピー先のパスにコピーしたら、`.ko` ドライバーモジュールをロードします：
```python
sudo depmod -a
sudo modprobe pl2303
```

正常にロードされたら、`modinfo <driver_name>` を実行して確認できます：
<div align="center">
<img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/modinfo-pl.png"/>
</div>




## リソース

- [Seeed の L4T ソースコード](https://github.com/Seeed-Studio/Linux_for_Tegra)

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
