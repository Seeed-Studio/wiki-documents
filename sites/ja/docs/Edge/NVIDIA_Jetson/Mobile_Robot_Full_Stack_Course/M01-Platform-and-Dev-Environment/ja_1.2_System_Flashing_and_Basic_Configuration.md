---
title: "Jetson JetPack 6.2 のシステム書き込みと基本設定"
description: "移動ロボットのフルスタックコース：1.2 JetPack の書き込みと基本設定"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_system_flashing_basic_configuration
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 実験用コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 1.2 JetPack 6.2 システムの書き込みと基本設定

> **対象ハードウェア**：reComputer Robotics J501（AGX Orin 32GB）、L4T 36.4.4 / JetPack 6.2.1
>
> **ホスト PC**：Ubuntu 22.04.5 LTS、x86_64

**学習目標**：J501 のシステム初期化を完了し、安定した開発環境の基盤を構築します。

**ハードウェア一覧**：J501、USB-C データケーブル、Ubuntu ホスト PC。

**参考資料**：[Seeed Wiki — Robotics J501 ハードウェアとクイックスタート](https://wiki.seeedstudio.com/ja/ai_robotics_recomputer_j501_robotics_getting_started/)

## 1.2.1 JetPack 6.2 コンポーネントの概要

| コンポーネント | バージョン | 説明 |
| --------- | --------- | ---------------------------------------- |
| L4T       | 36.4.4    | Linux BSP（カーネル + ドライバー） |
| CUDA      | 12.6.11   | GPU 並列コンピューティングフレームワーク |
| cuDNN     | 9.3.0.75  | ディープラーニング高速化ライブラリ |
| TensorRT  | 10.3.0.30 | 高性能推論オプティマイザー |
| VPI       | 3.2.4     | ビジョンプログラミングインターフェース |
| Vulkan    | 1.3.204   | グラフィックス・コンピューティング API |
| OpenCV    | 4.8.0     | コンピュータービジョンライブラリ（CUDA なし） |
| PyTorch   | 2.11.0    | ディープラーニングフレームワーク（conda 環境） |
| FFmpeg    | 4.4.2     | マルチメディア処理（ハードウェアデコード対応） |
| GStreamer | 1.20.3    | マルチメディアパイプラインフレームワーク |

> **デバイスの状態**：JetPack 6.2.1 は工場出荷時にプリインストールされているため、再書き込みは不要です。再書き込みが必要な場合は、以下のセクション 1.2.2 を参照してください。

***

## 1.2.2 JetPack オペレーティングシステムの書き込み

> J501 にシステムがプリインストールされている場合は、セクション 1.2.3「システムの検証」に進むことができます。

### (1) 前提条件

- Ubuntu 22.04 ホスト PC（仮想マシンではないこと）
- USB Type-C データケーブル

### (2) イメージのダウンロード

| JetPack | モジュール | GMSL | ダウンロードリンク | SHA256 |
| ------- | ------------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| 6.2.1   | AGX Orin 64GB | ✅    | [ダウンロード](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQCiNRM83_Q1Qq2lodZbxxz7AQb046lJeZh4aTUo20T6ks4) | B858312B... |
| 6.2.1   | AGX Orin 32GB | ✅    | [ダウンロード](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQAWnjh2iWzeRI1rKN5Bb_HxAX3P3GxPMHSb-60VmCPCgx4) | e868fd8c... |

> イメージのサイズは大きいため、ダウンロード中のネットワークなどの影響を考慮し、完了後に `sha256sum <filename>` で整合性を確認してください。

### (3) 強制リカバリーモードへの移行

**ステップ 1.** J501 の **USB2.0 DEVICE ポート**を USB-C ケーブルで Ubuntu ホスト PC に接続します。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.2_System_Flashing_and_Basic_Configuration/images/1.2.2_usb_c_recovery.png" alt="USB-C connection for recovery" /></div>

**ステップ 2.** ピンで RECOVERY ボタンを押し続けます。

**ステップ 3.** 電源を接続します。

**ステップ 4.** RECOVERY ボタンを離します。

**ステップ 5.** ホスト PC で `lsusb` を実行します。以下の出力が表示されれば、リカバリーモードに移行しています：

- AGX Orin 32GB: `0955:7223 NVidia Corp`
- AGX Orin 64GB: `0955:7023 NVidia Corp`

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.2_System_Flashing_and_Basic_Configuration/images/1.2.2_lsusb_recovery.png" alt="lsusb recovery mode output" /></div>

### (4) システムの書き込み

```bash
# [Host PC terminal] Run the following commands on the Ubuntu host
# Extract the image
cd <path-to-image>
sudo tar xpf mfi_recomputer-robo-agx-orin-32g-j501-6.2.1-36.4.4-2025-11-04.tar.gz

# Run the flashing
cd mfi_recomputer-robo-agx-orin-j501x
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --massflash 1 --network usb0 --showlogs
```

書き込み成功時の出力：

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.2_System_Flashing_and_Basic_Configuration/images/1.2.2_flash_success.png" alt="Flashing success output" /></div>

> 書き込みコマンドの実行には約 2～10 分かかります。

**初期設定：** J501 を HDMI ケーブルでモニターに接続し、システム設定を完了します：

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.2_System_Flashing_and_Basic_Configuration/images/1.2.2_hdmi_setup.png" alt="HDMI display setup" /></div>

> 書き込み完了後、HDMI とキーボード・マウス、SSH、またはデバッグ用シリアルポートを介して J501 に接続し、システムを検証できます（1.1.5 (1) 接続方法を参照）。

***

## 1.2.3 システムの検証

以下のコマンドは SSH 経由で J501 上で実行したもので、出力は実際の検証結果です。同じコマンドを J501 のローカル端末で実行することもできます。

### (1) L4T バージョン

```bash
# [Host PC -> J501 SSH]
ssh J501 'cat /etc/nv_tegra-release'
```

**実際の出力：**

```
# R36 (release), REVISION: 4.4, GCID: 41062509, BOARD: generic, EABI: aarch64, DATE: Mon Jun 16 16:07:13 UTC 2025
# KERNEL_VARIANT: oot
TARGET_USERSPACE_LIB_DIR=nvidia
TARGET_USERSPACE_LIB_DIR_PATH=usr/lib/aarch64-linux-gnu/nvidia
# Seeed Image Name mfi_recomputer-robo-agx-orin-32g-j501-6.2.1-36.4.4-2025-11-04.tar.gz
# branch R36.4.4
# commit ID 36a8a761b8a88785372afc7bd6d4e70643b76677
```

### (2) オペレーティングシステム

```bash
# [Host PC -> J501 SSH]
ssh J501 'cat /etc/os-release'
```

**実際の出力：**

```
PRETTY_NAME="Ubuntu 22.04.5 LTS"
NAME="Ubuntu"
VERSION_ID="22.04"
VERSION="22.04.5 LTS (Jammy Jellyfish)"
VERSION_CODENAME=jammy
ID=ubuntu
ID_LIKE=debian
UBUNTU_CODENAME=jammy
```

### (3) カーネルバージョン

```bash
# [Host PC -> J501 SSH]
ssh J501 'uname -a'
```

**実際の出力：**

```
Linux seeed-desktop 5.15.148-tegra #1 SMP PREEMPT Tue Nov 4 08:05:33 UTC 2025 aarch64 aarch64 aarch64 GNU/Linux
```

**解説：** Tegra 専用カーネル 5.15.148 で、SMP（対称型マルチプロセッシング）と PREEMPT（プリエンプティブスケジューリング）に対応し、アーキテクチャは aarch64 です。

### (4) CPU 情報

```bash
# [Host PC -> J501 SSH]
ssh J501 'lscpu | head -20'
```

**実際の出力：**

```
Architecture:                       aarch64
CPU op-mode(s):                     32-bit, 64-bit
Byte Order:                         Little Endian
CPU(s):                             8
On-line CPU(s) list:                0-7
Vendor ID:                          ARM
Model name:                         Cortex-A78AE
Model:                              1
Thread(s) per core:                 1
Core(s) per cluster:                4
Socket(s):                          -
Cluster(s):                         2
Stepping:                           r0p1
CPU max MHz:                        2188.8000
CPU min MHz:                        115.2000
BogoMIPS:                           62.50
Flags:                              fp asimd evtstrm aes pmull sha1 sha2 crc32 atomics fphp asimdhp ...
L1d cache:                          512 KiB (8 instances)
L1i cache:                          512 KiB (8 instances)
L2 cache:                           2 MiB (8 instances)
```

**解説：** 8 コアの Cortex-A78AE（2 クラスター × 4 コア）、最大 2.2 GHz、AES/SHA のハードウェアアクセラレーションに対応しています。

### (5) メモリとストレージ

```bash
# [Host PC -> J501 SSH]
ssh J501 'free -h; echo "---"; df -h'
```

**実際の出力：**

```
               total        used        free      shared  buff/cache   available
Mem:            29Gi       3.1Gi        23Gi        82Mi       3.8Gi        26Gi
Swap:           14Gi          0B        14Gi
---
Filesystem       Size  Used Avail Use% Mounted on
/dev/nvme0n1p1   116G   43G   68G  39% /
tmpfs             15G  172K   15G   1% /dev/shm
tmpfs            6.0G   28M  6.0G   1% /run
/dev/nvme0n1p10   63M  110K   63M   1% /boot/efi
tmpfs            3.0G  144K  3.0G   1% /run/user/1000
```

**解説：** 32 GB LPDDR5 メモリ（システムからは 29 GiB を認識）、116 GB NVMe SSD（39% 使用）、14 GB スワップ（zram）。

### (6) GPU の状態

```bash
# [Host PC -> J501 SSH]
ssh J501 'nvidia-smi'
```

**実際の出力：**

```
Tue Jul 28 13:48:48 2026
+---------------------------------------------------------------------------------------+
| NVIDIA-SMI 540.4.0                Driver Version: 540.4.0      CUDA Version: 12.6     |
|-----------------------------------------+----------------------+----------------------+
| GPU  Name                 Persistence-M | Bus-Id        Disp.A | Volatile Uncorr. ECC |
| Fan  Temp   Perf          Pwr:Usage/Cap |         Memory-Usage | GPU-Util  Compute M. |
|=========================================+======================+======================|
|   0  Orin (nvgpu)                  N/A  | N/A              N/A |                  N/A |
| N/A   N/A  N/A               N/A /  N/A | Not Supported        |     N/A          N/A |
+-----------------------------------------+----------------------+----------------------+

+---------------------------------------------------------------------------------------+
| Processes:                                                                            |
|  No running processes found                                                           |
+---------------------------------------------------------------------------------------+
```

**解説：** GPU 名は Orin（nvgpu）、ドライバーは 540.4.0、CUDA は 12.6 です。Jetson プラットフォームでは、nvidia-smi に温度、電力、VRAM は表示されません（ディスクリート GPU とは異なり、Jetson の GPU は CPU とメモリを共有します）。

***

## 1.2.4 CUDA の確認

### (1) CUDA SDK のバージョン

```bash
# [Host PC -> J501 SSH]
ssh J501 'cat /usr/local/cuda-12.6/version.json | head -10'
```

**実際の出力：**

```json
{
   "cuda" : {
      "name" : "CUDA SDK",
      "version" : "12.6.11"
   },
   "cuda_cccl" : {
      "name" : "CUDA C++ Core Compute Libraries",
      "version" : "12.6.37"
   },
   "cuda_compat" : {
      "name" : "CUDA Specific Libraries",
      "version" : "12.6.36890662"
   },
```

### (2) NVCC コンパイラー

```bash
# [Host PC -> J501 SSH]
ssh J501 '/usr/local/cuda/bin/nvcc --version'
```

**実際の出力：**

```
nvcc: NVIDIA (R) Cuda compiler driver
Copyright (c) 2005-2024 NVIDIA Corporation
Built on Wed_Aug_14_10:14:07_PDT_2024
Cuda compilation tools, release 12.6, V12.6.68
Build cuda_12.6.r12.6/compiler.34714021_0
```

**解説：** CUDA SDK は 12.6.11、NVCC コンパイラーは 12.6.68、ビルド日は 2024-08-14 です。

> **ヒント**：`nvcc` はデフォルトでは PATH に含まれていません。`~/.bashrc` に追加してください：`export PATH=/usr/local/cuda/bin:$PATH`

***

## 1.2.5 cuDNN の確認

### (1) パッケージのバージョン

```bash
# [Host PC -> J501 SSH]
ssh J501 'dpkg -l | grep -i cudnn'
```

**実際の出力：**

```
ii  libcudnn9-cuda-12     9.3.0.75-1   arm64   cuDNN runtime libraries for CUDA 12.6
ii  libcudnn9-dev-cuda-12 9.3.0.75-1   arm64   cuDNN development headers for CUDA 12.6
ii  libcudnn9-samples     9.3.0.75-1   all     cuDNN samples
ii  nvidia-cudnn          6.2.1+b38    arm64   NVIDIA CUDNN Meta Package
ii  nvidia-cudnn-dev      6.2.1+b38    arm64   NVIDIA CUDNN dev Meta Package
```

### (2) ヘッダーファイルのバージョン

```bash
# [Host PC -> J501 SSH]
ssh J501 'cat /usr/include/cudnn_version.h | grep CUDNN_MAJOR -A2'
```

**実際の出力：**

```c
#define CUDNN_MAJOR 9
#define CUDNN_MINOR 3
#define CUDNN_PATCHLEVEL 0
```

**解説：** cuDNN のバージョンは 9.3.0 です。

***

## 1.2.6 TensorRT の確認

### (1) パッケージのバージョン

```bash
# [Host PC -> J501 SSH]
ssh J501 'dpkg -l | grep -i "tensorrt\|libnvinfer" | head -10'
```

**実際の出力：**

```
ii  libnvinfer-bin          10.3.0.30-1+cuda12.5  arm64  TensorRT binaries
ii  libnvinfer-dev          10.3.0.30-1+cuda12.5  arm64  TensorRT development libraries
ii  libnvinfer-dispatch10   10.3.0.30-1+cuda12.5  arm64  TensorRT dispatch runtime
ii  libnvinfer-headers-dev  10.3.0.30-1+cuda12.5  arm64  TensorRT development headers
ii  libnvinfer-lean10       10.3.0.30-1+cuda12.5  arm64  TensorRT lean runtime
ii  libnvinfer-plugin10     10.3.0.30-1+cuda12.5  arm64  TensorRT plugin libraries
```

### (2) Python バインディング

```bash
# [Host PC -> J501 SSH]
ssh J501 'python3 -c "import tensorrt; print(tensorrt.__version__)"'
```

**実際の出力：**

```
10.3.0
```

### (3) trtexec ツールの場所

```bash
# [Host PC -> J501 SSH]
ssh J501 'ls /usr/src/tensorrt/bin/trtexec'
```

**実際の出力：**

```
/usr/src/tensorrt/bin/trtexec
```

> **ヒント**：`trtexec` はデフォルトの PATH に含まれていません。使用時にフルパスを指定するか、`export PATH=/usr/src/tensorrt/bin:$PATH` を追加してください。

***

## 1.2.7 その他の主要ライブラリの確認

### (1) VPI

```bash
# [Host PC -> J501 SSH]
ssh J501 'dpkg -l | grep -i vpi | head -5'
```

**実際の出力：**

```
ii  libnvvpi3           3.2.4       arm64  NVIDIA Vision Programming Interface library
ii  nvidia-vpi          6.2.1+b38   arm64  NVIDIA Vpi Meta Package
ii  python3.10-vpi3     3.2.4       arm64  NVIDIA VPI python 3.10 bindings
ii  vpi3-dev            3.2.4       arm64  NVIDIA VPI C/C++ development library
```

### (2) OpenCV

```bash
# [Host PC -> J501 SSH]
ssh J501 'python3 -c "import cv2; print(cv2.__version__)"'
```

**実際の出力：**

```
4.8.0
```

> **注**：システムの OpenCV 4.8.0 は **CUDA アクセラレーションに対応していません**。CUDA アクセラレーション対応版が必要な場合は、自分でコンパイルするか、コンテナー内で使用する必要があります。M4 モジュールで詳しく説明します。

### (3) Vulkan

```bash
# [Host PC -> J501 SSH]
ssh J501 'dpkg -l | grep -i vulkan | head -5'
```

**実際の出力：**

```
ii  libvulkan-dev:arm64        1.3.204.1-2              arm64  Vulkan loader dev files
ii  libvulkan1:arm64           1.3.204.1-2              arm64  Vulkan loader library
ii  nvidia-l4t-vulkan-sc     36.4.4-20250616085344    arm64  NVIDIA Vulkan SC runtime
```

### (4) PyTorch（conda の py310 環境）

```bash
# [Host PC -> J501 SSH]
ssh J501 '/home/seeed/miniconda3/envs/py310/bin/python -c "import torch; print(torch.__version__); print(torch.cuda.is_available()); print(torch.cuda.get_device_name(0))"'
```

**実際の出力：**

```
2.11.0
True
Orin
```

**解説：** PyTorch は 2.11.0、CUDA は利用可能で、GPU デバイス名は Orin です。

***

## 1.2.8 jetson-stats の概要

```bash
# [Host PC -> J501 SSH]
ssh J501 'jetson_release'
```

**実際の出力：**

```
Software part of jetson-stats 4.3.2 - (c) 2024, Raffaello Bonghi
Jetpack missing!
 - Model: NVIDIA Jetson AGX Orin Developer Kit
 - L4T: 36.4.4
NV Power Mode[3]: MODE_40W
Serial Number: [XXX Show with: jetson_release -s XXX]
Hardware:
 - P-Number: p3701-0004
 - Module: NVIDIA Jetson AGX Orin (32GB ram)
Platform:
 - Distribution: Ubuntu 22.04 Jammy Jellyfish
 - Release: 5.15.148-tegra
jtop:
 - Version: 4.3.2
 - Service: Active
Libraries:
 - CUDA: 12.6.68
 - cuDNN: 9.3.0.75
 - TensorRT: 10.3.0.30
 - VPI: 3.2.4
 - Vulkan: 1.3.204
 - OpenCV: 4.8.0 - with CUDA: NO
```

> **注**：`Jetpack missing!` は jetson-stats 4.3.2 と JetPack 6.2 の認識または互換性に関する問題であり、実際の使用には影響しません。

***

## 1.2.9 電力モードの設定

### (1) 現在のモードの確認

```bash
# [Host PC -> J501 SSH]
ssh J501 'nvpmodel -q'
```

**実際の出力：**

```
NV Power Mode: MODE_40W
3
```

### (2) MAXN モードへの切り替え

MAXN モードでは計算能力を最大限に引き出せるため（\~60W）、AI 推論や高負荷の計算に適しています：

```bash
# [J501 local terminal] sudo required; it is recommended to run this in the J501 display terminal or serial terminal
sudo nvpmodel -m 0
```

### (3) 最大周波数への固定

```bash
# [J501 local terminal] sudo required
sudo jetson_clocks
```

すべての CPU/GPU/EMC の周波数を最大値に固定し、スロットリングのない安定した性能を確保します。

> **注**：MAXN に切り替える前に、冷却ファンが取り付けられていることを確認してください。MAXN では温度が 55～65°C に達することがあります。SSH 経由で sudo を使用する際にパスワードの問題が発生した場合は、代わりに J501 のディスプレイ端末で操作してください。

### (4) 電力モードの参照表

| モード | 名前      | 電力 | 用途                     |
| ---- | --------- | ----- | ----------------------------- |
| 0    | MAXN      | \~60W | AI 推論、高負荷の計算 |
| 1    | MODE\_30W | \~30W | 軽いタスク、省電力     |
| 2    | MODE\_50W | \~50W | バランスモード                 |
| 3    | MODE\_40W | \~40W | 日常使用（現在）           |

***

## 1.2.10 性能ベンチマーク

### (1) SSD 読み書きベンチマーク

```bash
# [Host PC -> J501 SSH]
ssh J501 'dd if=/dev/zero of=/home/seeed/ssd_test bs=100M count=1 conv=fdatasync; rm -f /home/seeed/ssd_test'
```

**実際の出力：**

```
1+0 records in
1+0 records out
104857600 bytes (105 MB, 100 MiB) copied, 0.312549 s, 335 MB/s
```

**結果：NVMe SSD の書き込み速度は 335 MB/s**

### (2) TensorRT 推論ベンチマーク

```bash
# [J501 local terminal] An ONNX model file is required
/usr/src/tensorrt/bin/trtexec --onnx=<model.onnx> --fp16 --iterations=100 --workspace=4096
```

> M4 モジュールでは、YOLO からエクスポートした ONNX モデルを使用して完全なベンチマークを実行します。`--help` を使用すると、`trtexec` の詳細なパラメーターを確認できます。

***

## 1.2.11 書き込み後に不足しているソフトウェアのインストール

Seeed の工場出荷時イメージには、主要な JetPack コンポーネント（CUDA/cuDNN/TensorRT/VPI/OpenCV/PyTorch/jetson-stats/can-utils など）がプリインストールされていますが、以下のソフトウェアは**プリインストールされていません**。後のモジュールで必要になるため、ここにインストールコマンドを示します。

### (1) Docker Engine + NVIDIA Container Toolkit

Docker と NVIDIA Container Toolkit は、セクション 1.3 のコンテナー化された開発環境の基盤ですが、書き込み後の状態ではインストールされていません。

```bash
# [J501 local terminal] Install Docker Engine
# 1. Add the official Docker GPG key
sudo apt-get update
sudo apt-get install -y ca-certificates curl gnupg
sudo install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg
sudo chmod a+r /etc/apt/keyrings/docker.gpg

# 2. Add the Docker apt repository
echo "deb [arch=arm64 signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

# 3. Install Docker
sudo apt-get update
sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin

# 4. Add the current user to the docker group (run docker without sudo)
sudo usermod -aG docker $USER
# Log out and log back in, or run newgrp docker, for this to take effect

# 5. Verify
docker --version
# Expected: Docker version 27.x or higher
```

```bash
# [J501 local terminal] Install NVIDIA Container Toolkit (GPU passthrough)
# 1. Add the NVIDIA Container Toolkit repository
curl -fsSL https://nvidia.github.io/libnvidia-container/gpgkey | sudo gpg --dearmor -o /usr/share/keyrings/nvidia-container-toolkit-keyring.gpg
curl -s -L https://nvidia.github.io/libnvidia-container/stable/deb/nvidia-container-toolkit.list | \
  sed 's#deb https://#deb [signed-by=/usr/share/keyrings/nvidia-container-toolkit-keyring.gpg] https://#g' | \
  sudo tee /etc/apt/sources.list.d/nvidia-container-toolkit.list

# 2. Install
sudo apt-get update
sudo apt-get install -y nvidia-container-toolkit

# 3. Configure the Docker runtime
sudo nvidia-ctk runtime configure --runtime=docker
sudo systemctl restart docker

# 4. Verify GPU passthrough
docker run --rm --runtime=nvidia --gpus all ubuntu nvidia-smi
# Expected: Orin GPU information is displayed
```

### (2) ROS 2 Humble

ROS 2 Humble はセクション 1.4 およびそれ以降のすべてのロボットモジュールの基盤ですが、書き込み後にはインストールされていません。リポジトリと依存関係を自動的に処理し、すぐに使い始められる **FishROS ワンクリックインストール**（コミュニティ製のワンクリック ROS インストーラー）を推奨します。代替手段として、公式の手動インストール方法も紹介します。

#### 方法 1：FishROS ワンクリックインストール（推奨）

```bash
# [J501 local terminal] One-click install ROS 2 Humble with FishROS
# 1. Run the one-click installation script
wget http://fishros.com/install -O fishros && . fishros

# 2. Select the following in the interactive menu:
#    [1] One-click install ROS
#    [2] humble
#    [1] Desktop version (includes rviz, rqt and other tools)
#    [Y] Configure Chinese mirror sources (faster downloads)

# 3. After installation completes, the script automatically writes environment variables to ~/.bashrc
#    Verify
source ~/.bashrc
ros2 --version 2>/dev/null || ros2 doctor --report | head -5
# Expected: ROS 2 Humble environment information is displayed
```

> **注**：FishROS スクリプトは、中国のミラーソースを使用してダウンロードを高速化しながら、apt リポジトリの追加、GPG キーのインポート、ROS 2 Humble デスクトップのインストール、環境変数の設定など、すべての手順を自動的に完了します。初心者が素早く環境を構築するのに適しています。

#### 方法 2：公式の手動インストール

```bash
# [J501 local terminal] Install ROS 2 Humble from the official sources
# 1. Add the ROS 2 apt repository
sudo apt update && sudo apt install -y software-properties-common
sudo add-apt-repository universe
sudo apt update && sudo apt install -y curl gnupg lsb-release
sudo curl -sSL https://raw.githubusercontent.com/ros/rosdistro/master/ros.key -o /usr/share/keyrings/ros-archive-keyring.gpg
echo "deb [arch=arm64 signed-by=/usr/share/keyrings/ros-archive-keyring.gpg] http://packages.ros.org/ros2/ubuntu $(. /etc/os-release && echo $VERSION_CODENAME) main" | sudo tee /etc/apt/sources.list.d/ros2.list > /dev/null

# 2. Install the ROS 2 Humble desktop full version (includes rviz, rqt and other tools)
sudo apt update
sudo apt install -y ros-humble-desktop

# 3. Install development tools
sudo apt install -y python3-colcon-common-extensions python3-rosdep python3-vcstool
sudo rosdep init
rosdep update

# 4. Configure environment variables (write to ~/.bashrc)
echo "source /opt/ros/humble/setup.bash" >> ~/.bashrc
source ~/.bashrc

# 5. Verify
ros2 --version 2>/dev/null || ros2 doctor --report | head -5
# Expected: ROS 2 Humble environment information is displayed
```

> **注**：中国のネットワークでは公式ソースへの接続が遅くなる場合があります。タイムアウトが発生した場合は、方法 1（FishROS）を使用するか、ソースを中国のミラーに自分で置き換えてください。

### (3) htop（システム監視）

```bash
# [J501 local terminal] Install htop
sudo apt install -y htop
# Verify
htop
```

### (4) ソフトウェアのプリインストール状況一覧

| ソフトウェア | プリインストール状況 | バージョン | 場所                       | 備考                       |
| ------------ | -------------------- | --------- | -------------------------- | -------------------------- |
| CUDA         | ✅ インストール済み   | 12.6.11   | /usr/local/cuda-12.6       | JetPack コンポーネント     |
| cuDNN        | ✅ インストール済み   | 9.3.0.75  | /usr/lib/aarch64-linux-gnu | JetPack コンポーネント     |
| TensorRT     | ✅ インストール済み   | 10.3.0.30 | /usr/src/tensorrt          | JetPack コンポーネント     |
| VPI          | ✅ インストール済み   | 3.2.4     | /usr/lib                   | JetPack コンポーネント     |
| OpenCV       | ✅ インストール済み   | 4.8.0     | システムの python3         | CUDA アクセラレーションなし |
| PyTorch      | ✅ インストール済み   | 2.11.0    | conda py310 環境           | Seeed によるプリインストール |
| Miniconda3   | ✅ インストール済み   | -         | \~/miniconda3              | Seeed によるプリインストール |
| jetson-stats | ✅ インストール済み   | 4.3.2     | /usr/local/bin             | jtop サービスが実行中      |
| FFmpeg       | ✅ インストール済み   | 4.4.2     | /usr/bin                   | ハードウェアデコード対応   |
| GStreamer    | ✅ インストール済み   | 1.20.3    | /usr/bin                   | -                          |
| can-utils    | ✅ インストール済み   | 2020.11.0 | /usr/bin                   | candump/cansend など       |
| cmake        | ✅ インストール済み   | 3.22.1    | /usr/bin                   | -                          |
| git          | ✅ インストール済み   | 2.34.1    | /usr/bin                   | -                          |
| iperf3       | ✅ インストール済み   | -         | /usr/bin                   | ネットワーク速度テスト     |
| nvme CLI     | ✅ インストール済み   | -         | /usr/sbin                  | NVMe 管理                  |
| **Docker**   | ❌ **未インストール** | -       | -                          | (1) のインストールコマンドを参照 |
| **ROS 2**    | ❌ **未インストール** | -       | -                          | (2) のインストールコマンドを参照 |
| **htop**     | ❌ **未インストール** | -       | -                          | (3) のインストールコマンドを参照 |

***

## 1.2.12 システム環境概要表

| 項目       | 値                                   | 確認コマンド                            |
| ---------- | ------------------------------------ | --------------------------------------- |
| デバイスモデル | NVIDIA Jetson AGX Orin Developer Kit | `cat /proc/device-tree/model`       |
| モジュール | AGX Orin 32GB (p3701-0004)           | `jetson_release`                        |
| SoC        | NVIDIA Tegra234                      | `cat /proc/device-tree/compatible`      |
| シリアル番号 | 1424225004690                     | `cat /proc/device-tree/serial-number`   |
| オペレーティングシステム | Ubuntu 22.04.5 LTS             | `cat /etc/os-release`                   |
| カーネル   | 5.15.148-tegra                       | `uname -r`                              |
| L4T        | R36.4.4                              | `cat /etc/nv_tegra_release`             |
| JetPack    | 6.2.1                                | イメージファイル名                      |
| CPU        | 8 コア Cortex-A78AE @ 2.2GHz         | `lscpu`                                 |
| GPU        | Orin (nvgpu)、ドライバー 540.4.0     | `nvidia-smi`                            |
| メモリ     | 29GiB (32GB LPDDR5)                  | `free -h`                               |
| ストレージ | NVMe 119GB（39% 使用）               | `df -h`                                 |
| CUDA       | 12.6.11 (NVCC 12.6.68)               | `nvcc --version`                        |
| cuDNN      | 9.3.0.75                             | `dpkg -l \| grep cudnn`                 |
| TensorRT   | 10.3.0.30                            | `python3 -c "import tensorrt"`          |
| VPI        | 3.2.4                                | `dpkg -l \| grep vpi`                   |
| OpenCV     | 4.8.0（CUDA なし）                   | `python3 -c "import cv2"`               |
| Vulkan     | 1.3.204                              | `dpkg -l \| grep vulkan`                |
| PyTorch    | 2.11.0 (conda py310)                 | `python -c "import torch"`              |
| 電力モード | MODE\_40W（モード 3）                | `nvpmodel -q`                           |
| SSD 書き込み | 335 MB/s                           | `dd if=/dev/zero ...`                   |

***

## 1.2.13 よくある質問

| 問題                                | 原因                               | 解決策                                                       |
| ----------------------------------- | ---------------------------------- | ------------------------------------------------------------ |
| `nvcc` コマンドが見つからない       | PATH に含まれていない              | `export PATH=/usr/local/cuda/bin:$PATH`                      |
| `trtexec` コマンドが見つからない    | PATH に含まれていない              | `export PATH=/usr/src/tensorrt/bin:$PATH`                    |
| `nvpmodel -m 0` にパスワードが必要  | SSH 経由のパスワードなし sudo が未設定 | J501 のディスプレイ端末で実行するか、パスワードなし sudo を設定する |
| `jetson_clocks` でエラーが発生する  | root として実行していない          | `sudo jetson_clocks`                                         |
| SSH 接続がタイムアウトする          | l4tbr0 のルーティング競合          | `sudo nmcli connection modify l4tbr0 ipv4.method disabled`   |
| OpenCV が CUDA に対応していない     | システムパッケージに CUDA が含まれていない | 自分でコンパイルするか、コンテナを使用する（M4 で説明） |
| `jetson_release` で Jetpack が見つからないと表示される | jetson-stats のバージョン互換性 | 使用には影響しないため、無視してよい                    |

***

## 1.1 と 1.2 の成果物

これらの 2 つのセクションを完了すると、以下の成果が得られます：

1. **インターフェース機能一覧表**（1.1.7）— M2/M3 でのハードウェア統合の参考資料
2. **配線トポロジー図**（1.1.8）— システム統合の参考資料
3. **システム環境概要表**（1.2.12）— 後続モジュールの検証基準
4. **書き込みスキル**（1.2.2）— J501 システムを自力で再書き込みできる
5. **パフォーマンス設定スキル**（1.2.9）— 用途に応じて電力モードを切り替え、周波数を固定できる
6. **ソフトウェアのインストール**（1.2.11）— Docker / ROS 2 / htop などのインストール

***

---

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
