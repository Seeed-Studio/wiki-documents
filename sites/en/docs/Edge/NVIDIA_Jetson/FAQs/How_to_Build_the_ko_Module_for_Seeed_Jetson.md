---
description: "Build a .ko driver module on Seeed Jetson BSP using JetPack 6.2, with compilation steps, loading notes, and a PL2303 USB-to-serial example."
title: How to Build the Driver Module for Seeed's Jetson BSP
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
updatedAt: '2026-12-07'
url: https://wiki.seeedstudio.com/how_to_build_the_ko_module_for_seeed_jetson/
---


**When the required `.ko` driver module is not available in reComputer/reServer, you can compile the driver module on Jetson and load it. This wiki demonstrates the specific steps and important notes, using JetPack 6.2 as an example.**

:::note Camera drivers not yet supported by Seeed
For a camera that is not yet supported by Seeed's BSP, we recommend cloning the [Seeed Linux_for_Tegra BSP repository](https://github.com/Seeed-Studio/Linux_for_Tegra) from GitHub and following its instructions to prepare the BSP build environment on a host PC. Select the branch or tag that matches your board and installed JetPack/L4T release, integrate the camera driver, and compile it in that BSP environment. Then deploy the resulting driver modules and any required device-tree changes to the Jetson.

We do not recommend compiling these camera drivers directly on the running Jetson system using the standalone module procedure below. Camera drivers may depend on NVIDIA camera components, kernel configuration and device-tree settings that must match the target BSP; the following `pl2303` USB-to-serial example is not a complete camera-driver integration workflow.
:::

## 1. Prepare workspace

This article uses **L4T 36.4.3**, which corresponds to **JetPack 6.2** BSP, as an example to show how to compile the .ko driver module for `pl2303` (a USB-to-serial related driver) on **reComputer/reServer**.

:::tip
This tutorial downloads the source code on the Jetson and compiles the `.ko` kernel modules.
:::


First, download the BSP source code from NVIDIA’s official website according to your L4T version.

If you're unsure about the relationship between L4T versions and JetPack versions, you can refer to this link:
https://developer.nvidia.com/embedded/jetpack-archive.
<div align="center"><img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/L4T-jetpack.png
" alt="L4T and JetPack version info in Jetson BSP workspace preparation" /></div>

Search for the specific **L4T (Linux for Tegra)** release you want to compile, e.g.:
<div align="center"><img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/google_L4T.jpg" alt="Google search results for L4T Jetson BSP source download" /></div>

<!-- After clicking on the web, download and prepare the sample root file system, NVIDIA's official BSP and the toolchain used for cross-compilation, as shown below.
<div align="center"><img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/download-BSP-rootfs-toolchain.png" alt="Download links for BSP, rootfs, and toolchain in Jetson workspace" /></div> -->

Download the corresponding BSP source code from NVIDIA’s website:
<div align="center">
<img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/download-src.png" alt="Source code download page for Seeed Jetson BSP driver module" />
</div>

Place the downloaded BSP source code archive into your working directory, then run the following commands in the terminal to fully extract it:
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


After extracting all the archives, navigate to `Linux_for_Tegra/source` and locate the driver source path based on keywords:
```python
sudo find . -type f -name "*<keyword>*"

# For exmaple:
sudo find . -type f -name "*pl2303*"
```
<div align="center">
<img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/path-pl2303.png" alt="Terminal path listing pl2303 kernel module directory" />
</div>

Create a new workspace for compilation. According to the printed source path in the terminal, copy the driver source code into this workspace.

Then, inside the workspace, create a `Makefile` for compilation with the following content:
```cpp
obj-m   += pl2303.o
all:
	make -C /lib/modules/$(shell uname -r)/build M=$(PWD) modules
clean:
	make -C /lib/modules/$(shell uname -r)/build M=$(PWD) clean
```
Here, `pl2303.o` should be replaced with the corresponding name of the driver you want to compile.

The workspace will look similar to the figure below, containing both the source file and the `Makefile`:
<div align="center">
<img width ="500" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/wkspace-ko.png" alt="Workspace directory listing with compiled .ko kernel modules" />
</div>

Before compiling, you need to establish a symbolic link:
```python
# Remove existing redundant directory if it exists
sudo rm -r /lib/modules/$(uname -r)/build

# Create symbolic link
sudo ln -s /usr/src/linux-headers-$(uname -r)-ubuntu22.04_aarch64/3rdparty/canonical/linux-jammy/kernel-source /lib/modules/$(uname -r)/build
```

After creating the symbolic link, run the following command in your workspace to compile and obtain the `.ko `driver module:
```bash
make
```

After compilation, the `.ko` file will be generated in the current directory:
<div align="center">
<img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/compiled-ko.png" alt="Terminal output showing compiled .ko kernel module file" />
</div>


Next, copy the `.ko` file to the correct target path:
```bash
sudo cp pl2303.ko /lib/modules/$(uname -r)/kernel/drivers/usb/serial/
```

For compiled `.ko` driver modules, the target path prefix is always `/lib/modules/$(uname -r)/kernel/`. The suffix depends on the type of driver module and can be inferred from the relative path of the source code, which gives the full target path: 
<div align="center">
<img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/mark_path.png" alt="Highlighted kernel module path for symbolic link creation" />
</div>


After copying to the target path, load the `.ko` driver module:
```python
sudo depmod -a
sudo modprobe pl2303
```

Once successfully loaded, you can run `modinfo <driver_name>` to verify:
<div align="center">
<img width ="700" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/FAQ/modinfo-pl.png" alt="modinfo command output for pl2303 kernel module" />
</div>




## Resources

- [Source code of Seeed's L4T](https://github.com/Seeed-Studio/Linux_for_Tegra)

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
