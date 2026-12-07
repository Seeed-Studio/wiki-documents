---
description: 如何为 Seeed 的 Jetson BSP 编译驱动模块
title: 如何为 Seeed 的 Jetson BSP 编译驱动模块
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
url: https://wiki.seeedstudio.com/cn/how_to_build_the_ko_module_for_seeed_jetson/
---


**当 reComputer/reServer 中没有所需的 `.ko` 驱动模块时，可以在 Jetson 上编译并加载该驱动模块。本文以 JetPack 6.2 为例，介绍具体步骤和注意事项。**

## 1. 准备工作区

本文以对应 **JetPack 6.2** BSP 的 **L4T 36.4.3** 为例，介绍如何在 **reComputer/reServer** 上编译 `pl2303`（USB 转串口相关驱动）的 .ko 驱动模块。

:::tip
本教程在 Jetson 上下载源代码并编译 `.ko` 内核模块。
:::


首先，根据您的 L4T 版本从 NVIDIA 官方网站下载 BSP 源代码。

如果您不确定 L4T 版本与 JetPack 版本之间的对应关系，可以参考以下链接：
https://developer.nvidia.com/embedded/jetpack-archive.
<div align="center"><img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/L4T-jetpack.png
"/></div>

搜索您要编译的具体 **L4T（适用于 Tegra 的 Linux）** 版本，例如：
<div align="center"><img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/google_L4T.jpg"/></div>

<!-- 打开网页后，下载并准备示例根文件系统、NVIDIA 官方 BSP 以及用于交叉编译的工具链，如下所示。
<div align="center"><img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/download-BSP-rootfs-toolchain.png"/></div> -->

从 NVIDIA 网站下载对应的 BSP 源代码：
<div align="center">
<img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/download-src.png"/>
</div>

将下载的 BSP 源代码压缩包放入工作目录，然后在终端中运行以下命令，将其完全解压：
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


解压所有压缩包后，进入 `Linux_for_Tegra/source`，根据关键词查找驱动源代码路径：
```python
sudo find . -type f -name "*<keyword>*"

# For exmaple:
sudo find . -type f -name "*pl2303*"
```
<div align="center">
<img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/path-pl2303.png"/>
</div>

创建一个新的编译工作区。根据终端中输出的源代码路径，将驱动源代码复制到该工作区。

然后，在工作区中创建用于编译的 `Makefile`，内容如下：
```cpp
obj-m   += pl2303.o
all:
	make -C /lib/modules/$(shell uname -r)/build M=$(PWD) modules
clean:
	make -C /lib/modules/$(shell uname -r)/build M=$(PWD) clean
```
此处应将 `pl2303.o` 替换为您要编译的驱动对应的名称。

工作区应与下图类似，同时包含源文件和 `Makefile`：
<div align="center">
<img width ="500" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/wkspace-ko.png"/>
</div>

编译前，需要创建一个符号链接：
```python
# Remove existing redundant directory if it exists
sudo rm -r /lib/modules/$(uname -r)/build

# Create symbolic link
sudo ln -s /usr/src/linux-headers-$(uname -r)-ubuntu22.04_aarch64/3rdparty/canonical/linux-jammy/kernel-source /lib/modules/$(uname -r)/build
```

创建符号链接后，在工作区中运行以下命令，编译并获取 `.ko `驱动模块：
```bash
make
```

编译完成后，`.ko` 文件将在当前目录中生成：
<div align="center">
<img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/compiled-ko.png"/>
</div>


接下来，将 `.ko` 文件复制到正确的目标路径：
```bash
sudo cp pl2303.ko /lib/modules/$(uname -r)/kernel/drivers/usb/serial/
```

对于编译后的 `.ko` 驱动模块，目标路径的前缀始终为 `/lib/modules/$(uname -r)/kernel/`。后缀取决于驱动模块的类型，可以根据源代码的相对路径推断，从而得到完整的目标路径：
<div align="center">
<img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/mark_path.png"/>
</div>


复制到目标路径后，加载 `.ko` 驱动模块：
```python
sudo depmod -a
sudo modprobe pl2303
```

成功加载后，可以运行 `modinfo <driver_name>` 进行验证：
<div align="center">
<img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/modinfo-pl.png"/>
</div>




## 资源

- [Seeed 的 L4T 源代码](https://github.com/Seeed-Studio/Linux_for_Tegra)

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供各种支持，确保您使用我们的产品时拥有尽可能顺畅的体验。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
