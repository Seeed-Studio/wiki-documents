---
title: "Flasheo del sistema Jetson JetPack 6.2 y configuración básica"
description: "Curso integral de robótica móvil: 1.2 Flasheo de JetPack y configuración básica"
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

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 1.2 Flasheo del sistema JetPack 6.2 y configuración básica

> **Hardware de destino**: reComputer Robotics J501 (AGX Orin 32GB), L4T 36.4.4 / JetPack 6.2.1
>
> **PC anfitrión**: Ubuntu 22.04.5 LTS, x86_64

**Objetivos de aprendizaje**: Completar la inicialización del sistema del J501 y establecer una base de desarrollo estable.

**Lista de hardware**: J501, cable de datos USB-C, PC anfitrión con Ubuntu.

**Referencia**: [Wiki de Seeed — Hardware y guía de inicio rápido de Robotics J501](https://wiki.seeedstudio.com/es/ai_robotics_recomputer_j501_robotics_getting_started/)

## 1.2.1 Descripción general de los componentes de JetPack 6.2

| Componente | Versión   | Descripción                              |
| --------- | --------- | ---------------------------------------- |
| L4T       | 36.4.4    | BSP de Linux (núcleo + controladores)             |
| CUDA      | 12.6.11   | Entorno de computación paralela para GPU         |
| cuDNN     | 9.3.0.75  | Biblioteca de aceleración del aprendizaje profundo       |
| TensorRT  | 10.3.0.30 | Optimizador de inferencia de alto rendimiento     |
| VPI       | 3.2.4     | Interfaz de programación de visión             |
| Vulkan    | 1.3.204   | API de gráficos y computación                     |
| OpenCV    | 4.8.0     | Biblioteca de visión artificial (sin CUDA)        |
| PyTorch   | 2.11.0    | Entorno de aprendizaje profundo (entorno conda) |
| FFmpeg    | 4.4.2     | Procesamiento multimedia (con decodificación por hardware) |
| GStreamer | 1.20.3    | Entorno de canalizaciones multimedia            |

> **Estado del dispositivo**: JetPack 6.2.1 viene preinstalado de fábrica, por lo que no es necesario volver a flashearlo. Si necesitas hacerlo, consulta la sección 1.2.2 a continuación.

***

## 1.2.2 Flasheo del sistema operativo JetPack

> Si el J501 ya tiene un sistema preinstalado, puedes pasar a la sección 1.2.3 "Verificación del sistema".

### (1) Requisitos previos

- PC anfitrión con Ubuntu 22.04 (no una máquina virtual)
- Cable de datos USB tipo C

### (2) Descarga de la imagen

| JetPack | Módulo        | GMSL | Enlace de descarga                                                                                                                                          | SHA256      |
| ------- | ------------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| 6.2.1   | AGX Orin 64GB | ✅    | [Descargar](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQCiNRM83_Q1Qq2lodZbxxz7AQb046lJeZh4aTUo20T6ks4) | B858312B... |
| 6.2.1   | AGX Orin 32GB | ✅    | [Descargar](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQAWnjh2iWzeRI1rKN5Bb_HxAX3P3GxPMHSb-60VmCPCgx4) | e868fd8c... |

> La imagen es grande. Debido a la red y otros factores que pueden afectar a la descarga, verifica su integridad con `sha256sum <filename>` una vez completada.

### (3) Acceso al modo de recuperación forzada

**Paso 1.** Conecta el **puerto USB2.0 DEVICE** del J501 al PC anfitrión con Ubuntu mediante un cable USB-C.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.2_System_Flashing_and_Basic_Configuration/images/1.2.2_usb_c_recovery.png" alt="USB-C connection for recovery" /></div>

**Paso 2.** Mantén pulsado el botón RECOVERY con una punta.

**Paso 3.** Conecta la alimentación.

**Paso 4.** Suelta el botón RECOVERY.

**Paso 5.** Ejecuta `lsusb` en el PC anfitrión. La siguiente salida indica que se ha accedido al modo de recuperación:

- AGX Orin 32GB: `0955:7223 NVidia Corp`
- AGX Orin 64GB: `0955:7023 NVidia Corp`

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.2_System_Flashing_and_Basic_Configuration/images/1.2.2_lsusb_recovery.png" alt="lsusb recovery mode output" /></div>

### (4) Flasheo del sistema

```bash
# [Host PC terminal] Run the following commands on the Ubuntu host
# Extract the image
cd <path-to-image>
sudo tar xpf mfi_recomputer-robo-agx-orin-32g-j501-6.2.1-36.4.4-2025-11-04.tar.gz

# Run the flashing
cd mfi_recomputer-robo-agx-orin-j501x
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --massflash 1 --network usb0 --showlogs
```

Salida que indica que el flasheo se ha completado correctamente:

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.2_System_Flashing_and_Basic_Configuration/images/1.2.2_flash_success.png" alt="Flashing success output" /></div>

> El comando de flasheo tarda entre 2 y 10 minutos en ejecutarse.

**Configuración inicial:** Conecta el J501 a un monitor mediante un cable HDMI y completa la configuración del sistema:

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.2_System_Flashing_and_Basic_Configuration/images/1.2.2_hdmi_setup.png" alt="HDMI display setup" /></div>

> Una vez completado el flasheo, puedes verificar el sistema conectándote al J501 mediante HDMI y teclado/ratón, SSH o el puerto serie de depuración (consulta 1.1.5 (1) Métodos de conexión).

***

## 1.2.3 Verificación del sistema

Los siguientes comandos se ejecutan en el J501 mediante SSH y las salidas son los resultados reales de la verificación. También puedes ejecutar los mismos comandos en una terminal local del J501.

### (1) Versión de L4T

```bash
# [Host PC -> J501 SSH]
ssh J501 'cat /etc/nv_tegra-release'
```

**Salida real:**

```
# R36 (release), REVISION: 4.4, GCID: 41062509, BOARD: generic, EABI: aarch64, DATE: Mon Jun 16 16:07:13 UTC 2025
# KERNEL_VARIANT: oot
TARGET_USERSPACE_LIB_DIR=nvidia
TARGET_USERSPACE_LIB_DIR_PATH=usr/lib/aarch64-linux-gnu/nvidia
# Seeed Image Name mfi_recomputer-robo-agx-orin-32g-j501-6.2.1-36.4.4-2025-11-04.tar.gz
# branch R36.4.4
# commit ID 36a8a761b8a88785372afc7bd6d4e70643b76677
```

### (2) Sistema operativo

```bash
# [Host PC -> J501 SSH]
ssh J501 'cat /etc/os-release'
```

**Salida real:**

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

### (3) Versión del núcleo

```bash
# [Host PC -> J501 SSH]
ssh J501 'uname -a'
```

**Salida real:**

```
Linux seeed-desktop 5.15.148-tegra #1 SMP PREEMPT Tue Nov 4 08:05:33 UTC 2025 aarch64 aarch64 aarch64 GNU/Linux
```

**Interpretación:** Núcleo 5.15.148 específico de Tegra, compatible con SMP (multiprocesamiento simétrico) y PREEMPT (planificación con desalojo), arquitectura aarch64.

### (4) Información de la CPU

```bash
# [Host PC -> J501 SSH]
ssh J501 'lscpu | head -20'
```

**Salida real:**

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

**Interpretación:** Cortex-A78AE de 8 núcleos (2 grupos × 4 núcleos), hasta 2,2 GHz, con aceleración por hardware para AES/SHA.

### (5) Memoria y almacenamiento

```bash
# [Host PC -> J501 SSH]
ssh J501 'free -h; echo "---"; df -h'
```

**Salida real:**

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

**Interpretación:** 32 GB de memoria LPDDR5 (29 GiB visibles para el sistema), SSD NVMe de 116 GB (39 % utilizado), 14 GB de espacio de intercambio (zram).

### (6) Estado de la GPU

```bash
# [Host PC -> J501 SSH]
ssh J501 'nvidia-smi'
```

**Salida real:**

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

**Interpretación:** El nombre de la GPU es Orin (nvgpu), controlador 540.4.0, CUDA 12.6. En la plataforma Jetson, nvidia-smi no muestra la temperatura, la potencia ni la VRAM (a diferencia de las GPU discretas, la GPU de Jetson comparte memoria con la CPU).

***

## 1.2.4 Verificación de CUDA

### (1) Versión del SDK de CUDA

```bash
# [Host PC -> J501 SSH]
ssh J501 'cat /usr/local/cuda-12.6/version.json | head -10'
```

**Salida real:**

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

**Salida real:**

```
nvcc: NVIDIA (R) Cuda compiler driver
Copyright (c) 2005-2024 NVIDIA Corporation
Built on Wed_Aug_14_10:14:07_PDT_2024
Cuda compilation tools, release 12.6, V12.6.68
Build cuda_12.6.r12.6/compiler.34714021_0
```

**Interpretación:** SDK de CUDA 12.6.11, compilador NVCC 12.6.68, fecha de compilación 2024-08-14.

> **Consejo**: `nvcc` no está en PATH de forma predeterminada. Añádelo a `~/.bashrc`: `export PATH=/usr/local/cuda/bin:$PATH`

***

## 1.2.5 Verificación de cuDNN

### (1) Versión del paquete

```bash
# [Host PC -> J501 SSH]
ssh J501 'dpkg -l | grep -i cudnn'
```

**Salida real:**

```
ii  libcudnn9-cuda-12     9.3.0.75-1   arm64   cuDNN runtime libraries for CUDA 12.6
ii  libcudnn9-dev-cuda-12 9.3.0.75-1   arm64   cuDNN development headers for CUDA 12.6
ii  libcudnn9-samples     9.3.0.75-1   all     cuDNN samples
ii  nvidia-cudnn          6.2.1+b38    arm64   NVIDIA CUDNN Meta Package
ii  nvidia-cudnn-dev      6.2.1+b38    arm64   NVIDIA CUDNN dev Meta Package
```

### (2) Versión del archivo de cabecera

```bash
# [Host PC -> J501 SSH]
ssh J501 'cat /usr/include/cudnn_version.h | grep CUDNN_MAJOR -A2'
```

**Salida real:**

```c
#define CUDNN_MAJOR 9
#define CUDNN_MINOR 3
#define CUDNN_PATCHLEVEL 0
```

**Interpretación:** cuDNN versión 9.3.0

***

## 1.2.6 Verificación de TensorRT

### (1) Versión del paquete

```bash
# [Host PC -> J501 SSH]
ssh J501 'dpkg -l | grep -i "tensorrt\|libnvinfer" | head -10'
```

**Salida real:**

```
ii  libnvinfer-bin          10.3.0.30-1+cuda12.5  arm64  TensorRT binaries
ii  libnvinfer-dev          10.3.0.30-1+cuda12.5  arm64  TensorRT development libraries
ii  libnvinfer-dispatch10   10.3.0.30-1+cuda12.5  arm64  TensorRT dispatch runtime
ii  libnvinfer-headers-dev  10.3.0.30-1+cuda12.5  arm64  TensorRT development headers
ii  libnvinfer-lean10       10.3.0.30-1+cuda12.5  arm64  TensorRT lean runtime
ii  libnvinfer-plugin10     10.3.0.30-1+cuda12.5  arm64  TensorRT plugin libraries
```

### (2) Enlaces de Python

```bash
# [Host PC -> J501 SSH]
ssh J501 'python3 -c "import tensorrt; print(tensorrt.__version__)"'
```

**Salida real:**

```
10.3.0
```

### (3) Ubicación de la herramienta trtexec

```bash
# [Host PC -> J501 SSH]
ssh J501 'ls /usr/src/tensorrt/bin/trtexec'
```

**Salida real:**

```
/usr/src/tensorrt/bin/trtexec
```

> **Consejo**: `trtexec` no está en PATH de forma predeterminada. Especifica la ruta completa al usarlo o añade `export PATH=/usr/src/tensorrt/bin:$PATH`.

***

## 1.2.7 Verificación de otras bibliotecas clave

### (1) VPI

```bash
# [Host PC -> J501 SSH]
ssh J501 'dpkg -l | grep -i vpi | head -5'
```

**Salida real:**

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

**Salida real:**

```
4.8.0
```

> **Nota**: OpenCV 4.8.0 del sistema **no incluye aceleración CUDA**. Si necesitas una versión con aceleración CUDA, debes compilarla tú mismo o usarla dentro de un contenedor. El módulo M4 trata este tema en detalle.

### (3) Vulkan

```bash
# [Host PC -> J501 SSH]
ssh J501 'dpkg -l | grep -i vulkan | head -5'
```

**Salida real:**

```
ii  libvulkan-dev:arm64        1.3.204.1-2              arm64  Vulkan loader dev files
ii  libvulkan1:arm64           1.3.204.1-2              arm64  Vulkan loader library
ii  nvidia-l4t-vulkan-sc     36.4.4-20250616085344    arm64  NVIDIA Vulkan SC runtime
```

### (4) PyTorch (entorno conda py310)

```bash
# [Host PC -> J501 SSH]
ssh J501 '/home/seeed/miniconda3/envs/py310/bin/python -c "import torch; print(torch.__version__); print(torch.cuda.is_available()); print(torch.cuda.get_device_name(0))"'
```

**Salida real:**

```
2.11.0
True
Orin
```

**Interpretación:** PyTorch 2.11.0, CUDA disponible, el nombre del dispositivo GPU es Orin.

***

## 1.2.8 Descripción general de jetson-stats

```bash
# [Host PC -> J501 SSH]
ssh J501 'jetson_release'
```

**Salida real:**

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

> **Nota**: `Jetpack missing!` es un problema de reconocimiento o compatibilidad de jetson-stats 4.3.2 con JetPack 6.2 y no afecta al uso real.

***

## 1.2.9 Configuración del modo de alimentación

### (1) Comprobación del modo actual

```bash
# [Host PC -> J501 SSH]
ssh J501 'nvpmodel -q'
```

**Salida real:**

```
NV Power Mode: MODE_40W
3
```

### (2) Cambio al modo MAXN

El modo MAXN desbloquea toda la potencia de cómputo (\~60W) y es adecuado para la inferencia de IA y la computación intensiva:

```bash
# [J501 local terminal] sudo required; it is recommended to run this in the J501 display terminal or serial terminal
sudo nvpmodel -m 0
```

### (3) Fijación de las frecuencias máximas

```bash
# [J501 local terminal] sudo required
sudo jetson_clocks
```

Fija todas las frecuencias de CPU/GPU/EMC en sus valores máximos, lo que garantiza un rendimiento estable sin reducción de frecuencia.

> **Nota**: Asegúrate de que el ventilador de refrigeración esté instalado antes de cambiar a MAXN. Las temperaturas pueden alcanzar los 55-65°C en MAXN. Si tienes problemas con la contraseña al usar sudo por SSH, utiliza en su lugar la terminal de la pantalla J501.

### (4) Tabla de referencia de modos de alimentación

| Modo | Nombre    | Potencia | Casos de uso                  |
| ---- | --------- | ----- | ----------------------------- |
| 0    | MAXN      | \~60W | Inferencia de IA, computación intensiva |
| 1    | MODE\_30W | \~30W | Tareas ligeras, ahorro de energía |
| 2    | MODE\_50W | \~50W | Modo equilibrado              |
| 3    | MODE\_40W | \~40W | Uso diario (actual)           |

***

## 1.2.10 Prueba de rendimiento

### (1) Prueba de lectura y escritura del SSD

```bash
# [Host PC -> J501 SSH]
ssh J501 'dd if=/dev/zero of=/home/seeed/ssd_test bs=100M count=1 conv=fdatasync; rm -f /home/seeed/ssd_test'
```

**Salida real:**

```
1+0 records in
1+0 records out
104857600 bytes (105 MB, 100 MiB) copied, 0.312549 s, 335 MB/s
```

**Resultado: velocidad de escritura del SSD NVMe de 335 MB/s**

### (2) Prueba de rendimiento de inferencia de TensorRT

```bash
# [J501 local terminal] An ONNX model file is required
/usr/src/tensorrt/bin/trtexec --onnx=<model.onnx> --fp16 --iterations=100 --workspace=4096
```

> El módulo M4 ejecutará una prueba de rendimiento completa con un modelo ONNX exportado desde YOLO. Usa `--help` para ver los parámetros detallados de `trtexec`.

***

## 1.2.11 Instalación del software faltante después del flasheo

La imagen de fábrica de Seeed incluye los componentes principales de JetPack preinstalados (CUDA/cuDNN/TensorRT/VPI/OpenCV/PyTorch/jetson-stats/can-utils, etc.), pero el siguiente software **no está preinstalado**. Será necesario en módulos posteriores, por lo que aquí se proporcionan los comandos de instalación.

### (1) Docker Engine + NVIDIA Container Toolkit

Docker y NVIDIA Container Toolkit son la base del entorno de desarrollo en contenedores de la sección 1.3 y no están instalados después del flasheo.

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

ROS 2 Humble es la base de la sección 1.4 y de todos los módulos posteriores del robot, y no está instalado después del flasheo. Se recomienda utilizar la **instalación de FishROS con un solo clic** (un instalador de ROS de la comunidad), que gestiona automáticamente los repositorios y las dependencias y permite empezar rápidamente. La instalación manual oficial también se ofrece como alternativa.

#### Opción 1: Instalación de FishROS con un solo clic (recomendada)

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

> **Nota**: El script de FishROS completa automáticamente todos los pasos: añadir el repositorio apt, importar la clave GPG, instalar la versión de escritorio de ROS 2 Humble, configurar las variables de entorno, etc. Además, utiliza servidores espejo chinos para acelerar las descargas. Es adecuado para que los principiantes configuren rápidamente el entorno.

#### Opción 2: Instalación manual oficial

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

> **Nota**: Las fuentes oficiales pueden ser lentas en redes de China. Si se agota el tiempo de espera, utiliza la opción 1 (FishROS) o sustituye las fuentes por servidores espejo chinos.

### (3) htop (monitorización del sistema)

```bash
# [J501 local terminal] Install htop
sudo apt install -y htop
# Verify
htop
```

### (4) Tabla de referencia rápida del software preinstalado

| Software     | Preinstalación       | Versión   | Ubicación                  | Notas                      |
| ------------ | -------------------- | --------- | -------------------------- | -------------------------- |
| CUDA         | ✅ Preinstalado       | 12.6.11   | /usr/local/cuda-12.6       | Componente de JetPack      |
| cuDNN        | ✅ Preinstalado       | 9.3.0.75  | /usr/lib/aarch64-linux-gnu | Componente de JetPack      |
| TensorRT     | ✅ Preinstalado       | 10.3.0.30 | /usr/src/tensorrt          | Componente de JetPack      |
| VPI          | ✅ Preinstalado       | 3.2.4     | /usr/lib                   | Componente de JetPack      |
| OpenCV       | ✅ Preinstalado       | 4.8.0     | python3 del sistema        | Sin aceleración CUDA       |
| PyTorch      | ✅ Preinstalado       | 2.11.0    | Entorno conda py310        | Preinstalado por Seeed     |
| Miniconda3   | ✅ Preinstalado       | -         | \~/miniconda3              | Preinstalado por Seeed     |
| jetson-stats | ✅ Preinstalado       | 4.3.2     | /usr/local/bin             | Servicio jtop en ejecución |
| FFmpeg       | ✅ Preinstalado       | 4.4.2     | /usr/bin                   | Con decodificación por hardware |
| GStreamer    | ✅ Preinstalado       | 1.20.3    | /usr/bin                   | -                          |
| can-utils    | ✅ Preinstalado       | 2020.11.0 | /usr/bin                   | candump/cansend, etc.      |
| cmake        | ✅ Preinstalado       | 3.22.1    | /usr/bin                   | -                          |
| git          | ✅ Preinstalado       | 2.34.1    | /usr/bin                   | -                          |
| iperf3       | ✅ Preinstalado       | -         | /usr/bin                   | Pruebas de velocidad de red |
| CLI de nvme  | ✅ Preinstalado       | -         | /usr/sbin                  | Gestión de NVMe            |
| **Docker**   | ❌ **No preinstalado** | -       | -                          | Consulta los comandos de instalación en (1) |
| **ROS 2**    | ❌ **No preinstalado** | -       | -                          | Consulta los comandos de instalación en (2) |
| **htop**     | ❌ **No preinstalado** | -       | -                          | Consulta los comandos de instalación en (3) |

***

## 1.2.12 Tabla general del entorno del sistema

| Elemento   | Valor                                | Comando de verificación                 |
| ---------- | ------------------------------------ | --------------------------------------- |
| Modelo del dispositivo | NVIDIA Jetson AGX Orin Developer Kit | `cat /proc/device-tree/model` |
| Módulo     | AGX Orin 32GB (p3701-0004)           | `jetson_release`                        |
| SoC        | NVIDIA Tegra234                      | `cat /proc/device-tree/compatible`      |
| Número de serie | 1424225004690                    | `cat /proc/device-tree/serial-number`   |
| Sistema operativo | Ubuntu 22.04.5 LTS             | `cat /etc/os-release`                   |
| Núcleo     | 5.15.148-tegra                       | `uname -r`                              |
| L4T        | R36.4.4                              | `cat /etc/nv_tegra_release`             |
| JetPack    | 6.2.1                                | Nombre del archivo de imagen            |
| CPU        | Cortex-A78AE de 8 núcleos a 2.2GHz  | `lscpu`                                 |
| GPU        | Orin (nvgpu), controlador 540.4.0    | `nvidia-smi`                            |
| Memoria    | 29GiB (32GB LPDDR5)                  | `free -h`                               |
| Almacenamiento | NVMe 119GB (39% utilizado)       | `df -h`                                 |
| CUDA       | 12.6.11 (NVCC 12.6.68)               | `nvcc --version`                        |
| cuDNN      | 9.3.0.75                             | `dpkg -l \| grep cudnn`                 |
| TensorRT   | 10.3.0.30                            | `python3 -c "import tensorrt"`          |
| VPI        | 3.2.4                                | `dpkg -l \| grep vpi`                   |
| OpenCV     | 4.8.0 (sin CUDA)                     | `python3 -c "import cv2"`               |
| Vulkan     | 1.3.204                              | `dpkg -l \| grep vulkan`                |
| PyTorch    | 2.11.0 (conda py310)                 | `python -c "import torch"`              |
| Modo de alimentación | MODE\_40W (modo 3)         | `nvpmodel -q`                           |
| Escritura SSD | 335 MB/s                          | `dd if=/dev/zero ...`                   |

***

## 1.2.13 Preguntas frecuentes

| Problema                            | Causa                              | Solución                                                     |
| ----------------------------------- | ---------------------------------- | ------------------------------------------------------------ |
| No se encuentra el comando `nvcc`   | No está en PATH                    | `export PATH=/usr/local/cuda/bin:$PATH`                      |
| No se encuentra el comando `trtexec` | No está en PATH                   | `export PATH=/usr/src/tensorrt/bin:$PATH`                    |
| `nvpmodel -m 0` requiere una contraseña | sudo sin contraseña no está configurado para SSH | Ejecútalo en la terminal de la pantalla J501 o configura sudo sin contraseña |
| `jetson_clocks` produce un error    | No se ejecuta como root            | `sudo jetson_clocks`                                         |
| Se agota el tiempo de espera de la conexión SSH | Conflicto de enrutamiento de l4tbr0 | `sudo nmcli connection modify l4tbr0 ipv4.method disabled` |
| OpenCV no admite CUDA               | El paquete del sistema no incluye CUDA | Compílalo o utiliza un contenedor (se explica en M4) |
| `jetson_release` indica que falta JetPack | Compatibilidad de la versión de jetson-stats | No afecta al uso; simplemente ignóralo |

***

## Entregables de 1.1 y 1.2

Después de completar estas dos secciones, deberías tener:

1. **Tabla de referencia de funciones de las interfaces** (1.1.7) — una referencia para la integración de hardware en M2/M3
2. **Diagrama de topología del cableado** (1.1.8) — una referencia para la integración del sistema
3. **Tabla general del entorno del sistema** (1.2.12) — la base de verificación para los módulos posteriores
4. **Capacidad de flasheo** (1.2.2) — capacidad para volver a flashear el sistema J501 de forma independiente
5. **Capacidad de configuración del rendimiento** (1.2.9) — capacidad para cambiar los modos de alimentación y fijar las frecuencias según el escenario
6. **Instalación de software** (1.2.11) — instalación de Docker / ROS 2 / htop, etc.

***

---

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintas opciones de soporte y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
