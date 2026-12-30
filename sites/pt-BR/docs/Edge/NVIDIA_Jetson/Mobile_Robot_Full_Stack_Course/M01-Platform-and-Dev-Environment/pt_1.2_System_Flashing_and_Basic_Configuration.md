---
title: "Gravação do sistema Jetson JetPack 6.2 e configuração básica"
description: "Curso completo de robótica móvel: 1.2 Gravação do JetPack e configuração básica"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_system_flashing_basic_configuration
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações do experimento: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 1.2 Gravação do sistema JetPack 6.2 e configuração básica

> **Hardware de destino**: reComputer Robotics J501 (AGX Orin 32GB), L4T 36.4.4 / JetPack 6.2.1
>
> **Computador host**: Ubuntu 22.04.5 LTS, x86_64

**Objetivos de aprendizagem**: Concluir a inicialização do sistema do J501 e estabelecer uma base estável para desenvolvimento.

**Lista de hardware**: J501, cabo de dados USB-C, computador host com Ubuntu.

**Referência**: [Wiki da Seeed — Hardware e guia de início rápido do Robotics J501](https://wiki.seeedstudio.com/pt-br/ai_robotics_recomputer_j501_robotics_getting_started/)

## 1.2.1 Visão geral dos componentes do JetPack 6.2

| Componente | Versão   | Descrição                              |
| --------- | --------- | ---------------------------------------- |
| L4T       | 36.4.4    | BSP Linux (kernel + drivers)             |
| CUDA      | 12.6.11   | Framework de computação paralela em GPU         |
| cuDNN     | 9.3.0.75  | Biblioteca de aceleração de aprendizado profundo       |
| TensorRT  | 10.3.0.30 | Otimizador de inferência de alto desempenho     |
| VPI       | 3.2.4     | Interface de programação de visão             |
| Vulkan    | 1.3.204   | API gráfica e de computação                     |
| OpenCV    | 4.8.0     | Biblioteca de visão computacional (sem CUDA)        |
| PyTorch   | 2.11.0    | Framework de aprendizado profundo (ambiente conda) |
| FFmpeg    | 4.4.2     | Processamento multimídia (com decodificação por hardware) |
| GStreamer | 1.20.3    | Framework de pipelines multimídia            |

> **Status do dispositivo**: O JetPack 6.2.1 vem pré-instalado de fábrica, portanto não é necessário gravá-lo novamente. Se precisar fazer uma nova gravação, consulte a seção 1.2.2 abaixo.

***

## 1.2.2 Gravação do sistema operacional JetPack

> Se o J501 já tiver um sistema pré-instalado, você pode avançar para a seção 1.2.3 "Verificação do sistema".

### (1) Pré-requisitos

- Computador host com Ubuntu 22.04 (não uma máquina virtual)
- Cabo de dados USB tipo C

### (2) Download da imagem

| JetPack | Módulo        | GMSL | Link para download                                                                                                                                          | SHA256      |
| ------- | ------------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| 6.2.1   | AGX Orin 64GB | ✅    | [Baixar](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQCiNRM83_Q1Qq2lodZbxxz7AQb046lJeZh4aTUo20T6ks4) | B858312B... |
| 6.2.1   | AGX Orin 32GB | ✅    | [Baixar](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQAWnjh2iWzeRI1rKN5Bb_HxAX3P3GxPMHSb-60VmCPCgx4) | e868fd8c... |

> A imagem é grande. Considerando a rede e outros fatores durante o download, verifique a integridade com `sha256sum <filename>` após a conclusão do download.

### (3) Entrada no modo de recuperação forçada

**Etapa 1.** Conecte a **porta USB2.0 DEVICE** do J501 ao computador host com Ubuntu usando um cabo USB-C.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.2_System_Flashing_and_Basic_Configuration/images/1.2.2_usb_c_recovery.png" alt="USB-C connection for recovery" /></div>

**Etapa 2.** Pressione e mantenha pressionado o botão RECOVERY com um pino.

**Etapa 3.** Conecte a alimentação.

**Etapa 4.** Solte o botão RECOVERY.

**Etapa 5.** Execute `lsusb` no computador host. A saída a seguir indica que o modo de recuperação foi ativado:

- AGX Orin 32GB: `0955:7223 NVidia Corp`
- AGX Orin 64GB: `0955:7023 NVidia Corp`

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.2_System_Flashing_and_Basic_Configuration/images/1.2.2_lsusb_recovery.png" alt="lsusb recovery mode output" /></div>

### (4) Gravação do sistema

```bash
# [Host PC terminal] Run the following commands on the Ubuntu host
# Extract the image
cd <path-to-image>
sudo tar xpf mfi_recomputer-robo-agx-orin-32g-j501-6.2.1-36.4.4-2025-11-04.tar.gz

# Run the flashing
cd mfi_recomputer-robo-agx-orin-j501x
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --massflash 1 --network usb0 --showlogs
```

Saída de gravação bem-sucedida:

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.2_System_Flashing_and_Basic_Configuration/images/1.2.2_flash_success.png" alt="Flashing success output" /></div>

> O comando de gravação leva cerca de 2 a 10 minutos para ser executado.

**Configuração inicial:** Conecte o J501 a um monitor com um cabo HDMI e conclua a configuração do sistema:

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.2_System_Flashing_and_Basic_Configuration/images/1.2.2_hdmi_setup.png" alt="HDMI display setup" /></div>

> Após a conclusão da gravação, você pode verificar o sistema conectando-se ao J501 via HDMI + teclado/mouse, SSH ou porta serial de depuração (consulte 1.1.5 (1) Métodos de conexão).

***

## 1.2.3 Verificação do sistema

Os comandos a seguir são executados no J501 via SSH, e as saídas são os resultados reais da verificação. Você também pode executar os mesmos comandos em um terminal local no J501.

### (1) Versão do L4T

```bash
# [Host PC -> J501 SSH]
ssh J501 'cat /etc/nv_tegra-release'
```

**Saída real:**

```
# R36 (release), REVISION: 4.4, GCID: 41062509, BOARD: generic, EABI: aarch64, DATE: Mon Jun 16 16:07:13 UTC 2025
# KERNEL_VARIANT: oot
TARGET_USERSPACE_LIB_DIR=nvidia
TARGET_USERSPACE_LIB_DIR_PATH=usr/lib/aarch64-linux-gnu/nvidia
# Seeed Image Name mfi_recomputer-robo-agx-orin-32g-j501-6.2.1-36.4.4-2025-11-04.tar.gz
# branch R36.4.4
# commit ID 36a8a761b8a88785372afc7bd6d4e70643b76677
```

### (2) Sistema operacional

```bash
# [Host PC -> J501 SSH]
ssh J501 'cat /etc/os-release'
```

**Saída real:**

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

### (3) Versão do kernel

```bash
# [Host PC -> J501 SSH]
ssh J501 'uname -a'
```

**Saída real:**

```
Linux seeed-desktop 5.15.148-tegra #1 SMP PREEMPT Tue Nov 4 08:05:33 UTC 2025 aarch64 aarch64 aarch64 GNU/Linux
```

**Interpretação:** Kernel 5.15.148 específico para Tegra, com suporte a SMP (multiprocessamento simétrico) e PREEMPT (escalonamento preemptivo), arquitetura aarch64.

### (4) Informações da CPU

```bash
# [Host PC -> J501 SSH]
ssh J501 'lscpu | head -20'
```

**Saída real:**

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

**Interpretação:** Cortex-A78AE de 8 núcleos (2 grupos × 4 núcleos), até 2,2 GHz, com aceleração por hardware para AES/SHA.

### (5) Memória e armazenamento

```bash
# [Host PC -> J501 SSH]
ssh J501 'free -h; echo "---"; df -h'
```

**Saída real:**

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

**Interpretação:** 32 GB de memória LPDDR5 (29 GiB visíveis para o sistema), SSD NVMe de 116 GB (39% em uso), 14 GB de memória de troca (zram).

### (6) Status da GPU

```bash
# [Host PC -> J501 SSH]
ssh J501 'nvidia-smi'
```

**Saída real:**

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

**Interpretação:** O nome da GPU é Orin (nvgpu), driver 540.4.0, CUDA 12.6. Na plataforma Jetson, o nvidia-smi não exibe temperatura/potência/VRAM (ao contrário das GPUs dedicadas, a GPU do Jetson compartilha memória com a CPU).

***

## 1.2.4 Verificação do CUDA

### (1) Versão do CUDA SDK

```bash
# [Host PC -> J501 SSH]
ssh J501 'cat /usr/local/cuda-12.6/version.json | head -10'
```

**Saída obtida:**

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

### (2) Compilador NVCC

```bash
# [Host PC -> J501 SSH]
ssh J501 '/usr/local/cuda/bin/nvcc --version'
```

**Saída obtida:**

```
nvcc: NVIDIA (R) Cuda compiler driver
Copyright (c) 2005-2024 NVIDIA Corporation
Built on Wed_Aug_14_10:14:07_PDT_2024
Cuda compilation tools, release 12.6, V12.6.68
Build cuda_12.6.r12.6/compiler.34714021_0
```

**Interpretação:** CUDA SDK 12.6.11, compilador NVCC 12.6.68, data de compilação 2024-08-14.

> **Dica**: `nvcc` não está no PATH por padrão. Adicione-o ao `~/.bashrc`: `export PATH=/usr/local/cuda/bin:$PATH`

***

## 1.2.5 Verificação do cuDNN

### (1) Versão do pacote

```bash
# [Host PC -> J501 SSH]
ssh J501 'dpkg -l | grep -i cudnn'
```

**Saída obtida:**

```
ii  libcudnn9-cuda-12     9.3.0.75-1   arm64   cuDNN runtime libraries for CUDA 12.6
ii  libcudnn9-dev-cuda-12 9.3.0.75-1   arm64   cuDNN development headers for CUDA 12.6
ii  libcudnn9-samples     9.3.0.75-1   all     cuDNN samples
ii  nvidia-cudnn          6.2.1+b38    arm64   NVIDIA CUDNN Meta Package
ii  nvidia-cudnn-dev      6.2.1+b38    arm64   NVIDIA CUDNN dev Meta Package
```

### (2) Versão do arquivo de cabeçalho

```bash
# [Host PC -> J501 SSH]
ssh J501 'cat /usr/include/cudnn_version.h | grep CUDNN_MAJOR -A2'
```

**Saída obtida:**

```c
#define CUDNN_MAJOR 9
#define CUDNN_MINOR 3
#define CUDNN_PATCHLEVEL 0
```

**Interpretação:** cuDNN versão 9.3.0

***

## 1.2.6 Verificação do TensorRT

### (1) Versão do pacote

```bash
# [Host PC -> J501 SSH]
ssh J501 'dpkg -l | grep -i "tensorrt\|libnvinfer" | head -10'
```

**Saída obtida:**

```
ii  libnvinfer-bin          10.3.0.30-1+cuda12.5  arm64  TensorRT binaries
ii  libnvinfer-dev          10.3.0.30-1+cuda12.5  arm64  TensorRT development libraries
ii  libnvinfer-dispatch10   10.3.0.30-1+cuda12.5  arm64  TensorRT dispatch runtime
ii  libnvinfer-headers-dev  10.3.0.30-1+cuda12.5  arm64  TensorRT development headers
ii  libnvinfer-lean10       10.3.0.30-1+cuda12.5  arm64  TensorRT lean runtime
ii  libnvinfer-plugin10     10.3.0.30-1+cuda12.5  arm64  TensorRT plugin libraries
```

### (2) Vinculações Python

```bash
# [Host PC -> J501 SSH]
ssh J501 'python3 -c "import tensorrt; print(tensorrt.__version__)"'
```

**Saída obtida:**

```
10.3.0
```

### (3) Localização da ferramenta trtexec

```bash
# [Host PC -> J501 SSH]
ssh J501 'ls /usr/src/tensorrt/bin/trtexec'
```

**Saída obtida:**

```
/usr/src/tensorrt/bin/trtexec
```

> **Dica**: `trtexec` não está no PATH padrão. Especifique o caminho completo ao usá-lo ou adicione `export PATH=/usr/src/tensorrt/bin:$PATH`.

***

## 1.2.7 Verificação de outras bibliotecas importantes

### (1) VPI

```bash
# [Host PC -> J501 SSH]
ssh J501 'dpkg -l | grep -i vpi | head -5'
```

**Saída obtida:**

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

**Saída obtida:**

```
4.8.0
```

> **Observação**: O OpenCV 4.8.0 do sistema **não inclui aceleração CUDA**. Se precisar de uma versão com aceleração CUDA, você deverá compilá-la por conta própria ou usá-la em um contêiner. O módulo M4 aborda isso em detalhes.

### (3) Vulkan

```bash
# [Host PC -> J501 SSH]
ssh J501 'dpkg -l | grep -i vulkan | head -5'
```

**Saída obtida:**

```
ii  libvulkan-dev:arm64        1.3.204.1-2              arm64  Vulkan loader dev files
ii  libvulkan1:arm64           1.3.204.1-2              arm64  Vulkan loader library
ii  nvidia-l4t-vulkan-sc     36.4.4-20250616085344    arm64  NVIDIA Vulkan SC runtime
```

### (4) PyTorch (ambiente conda py310)

```bash
# [Host PC -> J501 SSH]
ssh J501 '/home/seeed/miniconda3/envs/py310/bin/python -c "import torch; print(torch.__version__); print(torch.cuda.is_available()); print(torch.cuda.get_device_name(0))"'
```

**Saída obtida:**

```
2.11.0
True
Orin
```

**Interpretação:** PyTorch 2.11.0, CUDA disponível, o nome do dispositivo GPU é Orin.

***

## 1.2.8 Visão geral do jetson-stats

```bash
# [Host PC -> J501 SSH]
ssh J501 'jetson_release'
```

**Saída obtida:**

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

> **Observação**: `Jetpack missing!` é um problema de reconhecimento/compatibilidade do jetson-stats 4.3.2 com o JetPack 6.2 e não afeta o uso efetivo.

***

## 1.2.9 Configuração do modo de energia

### (1) Verificação do modo atual

```bash
# [Host PC -> J501 SSH]
ssh J501 'nvpmodel -q'
```

**Saída obtida:**

```
NV Power Mode: MODE_40W
3
```

### (2) Mudança para o modo MAXN

O modo MAXN libera toda a capacidade de processamento (\~60W) e é adequado para inferência de IA e computação intensiva:

```bash
# [J501 local terminal] sudo required; it is recommended to run this in the J501 display terminal or serial terminal
sudo nvpmodel -m 0
```

### (3) Fixação das frequências máximas

```bash
# [J501 local terminal] sudo required
sudo jetson_clocks
```

Fixa todas as frequências de CPU/GPU/EMC em seus valores máximos, garantindo desempenho estável sem redução de frequência.

> **Observação**: Certifique-se de que a ventoinha de resfriamento esteja instalada antes de mudar para MAXN. As temperaturas podem atingir 55-65°C no modo MAXN. Se encontrar problemas com a senha ao usar sudo via SSH, use o terminal do monitor J501.

### (4) Tabela de referência dos modos de energia

| Modo | Nome      | Potência | Casos de uso                     |
| ---- | --------- | ----- | ----------------------------- |
| 0    | MAXN      | \~60W | Inferência de IA, computação intensiva |
| 1    | MODE\_30W | \~30W | Tarefas leves, economia de energia     |
| 2    | MODE\_50W | \~50W | Modo equilibrado                 |
| 3    | MODE\_40W | \~40W | Uso diário (atual)           |

***

## 1.2.10 Teste de desempenho

### (1) Teste de leitura/gravação do SSD

```bash
# [Host PC -> J501 SSH]
ssh J501 'dd if=/dev/zero of=/home/seeed/ssd_test bs=100M count=1 conv=fdatasync; rm -f /home/seeed/ssd_test'
```

**Saída obtida:**

```
1+0 records in
1+0 records out
104857600 bytes (105 MB, 100 MiB) copied, 0.312549 s, 335 MB/s
```

**Resultado: velocidade de gravação do SSD NVMe de 335 MB/s**

### (2) Teste de inferência do TensorRT

```bash
# [J501 local terminal] An ONNX model file is required
/usr/src/tensorrt/bin/trtexec --onnx=<model.onnx> --fp16 --iterations=100 --workspace=4096
```

> O módulo M4 executará um teste completo usando um modelo ONNX exportado do YOLO. Use `--help` para visualizar os parâmetros detalhados de `trtexec`.

***

## 1.2.11 Instalação de softwares ausentes após a gravação da imagem

A imagem de fábrica da Seeed vem com os principais componentes do JetPack pré-instalados (CUDA/cuDNN/TensorRT/VPI/OpenCV/PyTorch/jetson-stats/can-utils etc.), mas os softwares a seguir **não estão pré-instalados**. Eles serão necessários nos módulos posteriores, por isso os comandos de instalação são fornecidos aqui.

### (1) Docker Engine + NVIDIA Container Toolkit

O Docker e o NVIDIA Container Toolkit são a base do ambiente de desenvolvimento em contêineres da Seção 1.3 e não estão instalados após a gravação da imagem.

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

O ROS 2 Humble é a base da Seção 1.4 e de todos os módulos subsequentes do robô e não é instalado após a gravação da imagem. Recomenda-se usar a **instalação com um clique do FishROS** (um instalador de ROS com um clique mantido pela comunidade), que gerencia automaticamente os repositórios e as dependências e é adequada para começar rapidamente. A instalação manual oficial também é apresentada como alternativa.

#### Opção 1: Instalação com um clique do FishROS (recomendada)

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

> **Observação**: O script do FishROS executa automaticamente todas as etapas — adiciona o repositório apt, importa a chave GPG, instala o ROS 2 Humble para desktop, configura as variáveis de ambiente e assim por diante — e usa espelhos chineses para acelerar os downloads. É adequado para iniciantes configurarem o ambiente rapidamente.

#### Opção 2: Instalação manual oficial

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

> **Observação**: As fontes oficiais podem ser lentas em redes na China. Se ocorrerem tempos limite, use a Opção 1 (FishROS) ou substitua as fontes por espelhos chineses por conta própria.

### (3) htop (monitoramento do sistema)

```bash
# [J501 local terminal] Install htop
sudo apt install -y htop
# Verify
htop
```

### (4) Tabela de referência rápida de softwares pré-instalados

| Software     | Pré-instalado        | Versão    | Localização                | Observações                |
| ------------ | -------------------- | --------- | -------------------------- | -------------------------- |
| CUDA         | ✅ Pré-instalado      | 12.6.11   | /usr/local/cuda-12.6       | Componente do JetPack      |
| cuDNN        | ✅ Pré-instalado      | 9.3.0.75  | /usr/lib/aarch64-linux-gnu | Componente do JetPack      |
| TensorRT     | ✅ Pré-instalado      | 10.3.0.30 | /usr/src/tensorrt          | Componente do JetPack      |
| VPI          | ✅ Pré-instalado      | 3.2.4     | /usr/lib                   | Componente do JetPack      |
| OpenCV       | ✅ Pré-instalado      | 4.8.0     | python3 do sistema         | Sem aceleração CUDA        |
| PyTorch      | ✅ Pré-instalado      | 2.11.0    | Ambiente conda py310       | Pré-instalado pela Seeed   |
| Miniconda3   | ✅ Pré-instalado      | -         | \~/miniconda3              | Pré-instalado pela Seeed   |
| jetson-stats | ✅ Pré-instalado      | 4.3.2     | /usr/local/bin             | Serviço jtop em execução   |
| FFmpeg       | ✅ Pré-instalado      | 4.4.2     | /usr/bin                   | Com decodificação por hardware |
| GStreamer    | ✅ Pré-instalado      | 1.20.3    | /usr/bin                   | -                          |
| can-utils    | ✅ Pré-instalado      | 2020.11.0 | /usr/bin                   | candump/cansend etc.       |
| cmake        | ✅ Pré-instalado      | 3.22.1    | /usr/bin                   | -                          |
| git          | ✅ Pré-instalado      | 2.34.1    | /usr/bin                   | -                          |
| iperf3       | ✅ Pré-instalado      | -         | /usr/bin                   | Teste de velocidade de rede |
| CLI nvme     | ✅ Pré-instalado      | -         | /usr/sbin                  | Gerenciamento de NVMe      |
| **Docker**   | ❌ **Não pré-instalado** | -      | -                          | Consulte os comandos de instalação em (1) |
| **ROS 2**    | ❌ **Não pré-instalado** | -      | -                          | Consulte os comandos de instalação em (2) |
| **htop**     | ❌ **Não pré-instalado** | -      | -                          | Consulte os comandos de instalação em (3) |

***

## 1.2.12 Tabela de visão geral do ambiente do sistema

| Item       | Valor                                | Comando de verificação                  |
| ---------- | ------------------------------------ | --------------------------------------- |
| Modelo do dispositivo | NVIDIA Jetson AGX Orin Developer Kit | `cat /proc/device-tree/model` |
| Módulo     | AGX Orin 32GB (p3701-0004)           | `jetson_release`                        |
| SoC        | NVIDIA Tegra234                      | `cat /proc/device-tree/compatible`      |
| Número de série | 1424225004690                   | `cat /proc/device-tree/serial-number`   |
| Sistema operacional | Ubuntu 22.04.5 LTS           | `cat /etc/os-release`                   |
| Kernel     | 5.15.148-tegra                       | `uname -r`                              |
| L4T        | R36.4.4                              | `cat /etc/nv_tegra_release`             |
| JetPack    | 6.2.1                                | Nome do arquivo de imagem               |
| CPU        | Cortex-A78AE de 8 núcleos a 2.2GHz   | `lscpu`                                 |
| GPU        | Orin (nvgpu), driver 540.4.0         | `nvidia-smi`                            |
| Memória    | 29GiB (32GB LPDDR5)                  | `free -h`                               |
| Armazenamento | NVMe 119GB (39% usado)            | `df -h`                                 |
| CUDA       | 12.6.11 (NVCC 12.6.68)               | `nvcc --version`                        |
| cuDNN      | 9.3.0.75                             | `dpkg -l \| grep cudnn`                 |
| TensorRT   | 10.3.0.30                            | `python3 -c "import tensorrt"`          |
| VPI        | 3.2.4                                | `dpkg -l \| grep vpi`                   |
| OpenCV     | 4.8.0 (sem CUDA)                     | `python3 -c "import cv2"`               |
| Vulkan     | 1.3.204                              | `dpkg -l \| grep vulkan`                |
| PyTorch    | 2.11.0 (conda py310)                 | `python -c "import torch"`              |
| Modo de energia | MODE\_40W (Modo 3)              | `nvpmodel -q`                           |
| Gravação no SSD | 335 MB/s                        | `dd if=/dev/zero ...`                   |

***

## 1.2.13 Perguntas frequentes

| Problema                            | Causa                              | Solução                                                      |
| ----------------------------------- | ---------------------------------- | ------------------------------------------------------------ |
| Comando `nvcc` não encontrado       | Não está no PATH                   | `export PATH=/usr/local/cuda/bin:$PATH`                      |
| Comando `trtexec` não encontrado    | Não está no PATH                   | `export PATH=/usr/src/tensorrt/bin:$PATH`                    |
| `nvpmodel -m 0` exige uma senha     | sudo sem senha não configurado via SSH | Execute-o no terminal da tela do J501 ou configure o sudo sem senha |
| `jetson_clocks` apresenta erro      | Não está sendo executado como root | `sudo jetson_clocks`                                         |
| Tempo limite da conexão SSH esgotado | Conflito de roteamento do l4tbr0  | `sudo nmcli connection modify l4tbr0 ipv4.method disabled`   |
| OpenCV não tem suporte a CUDA       | O pacote do sistema não inclui CUDA | Compile-o por conta própria ou use um contêiner (abordado em M4) |
| `jetson_release` indica ausência do Jetpack | Compatibilidade da versão do jetson-stats | Não afeta o uso; basta ignorar |

***

## Entregáveis de 1.1 e 1.2

Após concluir essas duas seções, você deverá ter:

1. **Tabela de referência das funções das interfaces** (1.1.7) — uma referência para integração de hardware em M2/M3
2. **Diagrama de topologia de conexões** (1.1.8) — uma referência para integração do sistema
3. **Tabela de visão geral do ambiente do sistema** (1.2.12) — a base de verificação para os módulos subsequentes
4. **Capacidade de gravação de imagem** (1.2.2) — capacidade de regravar o sistema do J501 de forma independente
5. **Capacidade de configuração de desempenho** (1.2.9) — capacidade de alternar modos de energia e fixar frequências de acordo com o cenário
6. **Instalação de software** (1.2.11) — instalação de Docker / ROS 2 / htop etc.

***

---

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
