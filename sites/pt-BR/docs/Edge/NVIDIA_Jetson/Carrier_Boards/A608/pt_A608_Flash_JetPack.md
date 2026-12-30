---
description: Este artigo fornece um guia detalhado sobre como gravar o sistema operacional JetPack na placa carrier A608, que é compatível com os módulos NVIDIA Jetson Orin NX/Nano. Ele cobre tudo, desde os pré-requisitos e a entrada no modo de recuperação forçada, até o download da imagem do sistema e dos drivers e, por fim, a gravação do sistema operacional em um SSD NVMe, unidade flash USB ou cartão SD, garantindo que os usuários possam concluir com êxito a instalação e a inicialização do sistema.
title: Gravar o sistema JetPack na placa carrier A608 Jetson
keywords:
  - Edge
  - reComputer
image: https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/A608CB.webp
slug: /reComputer_A608_Flash_System
sku: 105110001
last_update:
  date: 12/4/2024
  author: Youjiang
createdAt: '2024-01-19'
updatedAt: '2026-08-18'
url: https://wiki.seeedstudio.com/pt-br/reComputer_A608_Flash_System/
---

import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

# Gravar o JetPack OS na Placa Carrier A608 (compatível com NVIDIA Jetson Orin NX/Nano)

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/A608CB.jpg" alt="Visão geral da placa carrier A608 para gravação do OS JetPack no Jetson Orin NX/Nano" /></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Jetson-A608-Carrier-Board-for-Orin-NX-Orin-Nano-Series-p-5853.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong></a>
</div>

Neste wiki, mostraremos como gravar o JetPack em um SSD NVMe e em uma unidade flash USB conectados à Placa Carrier A608, que é compatível tanto com o módulo NVIDIA Jetson Orin NX quanto com o módulo NVIDIA Jetson Orin Nano.

## Pré-requisitos

- PC host com Ubuntu
- Placa Carrier A608 com módulo Jetson Orin NX ou Jetson Orin Nano
- Cabo de transmissão de dados USB Type-C

:::info
Recomendamos que você use dispositivos host físicos com Ubuntu em vez de máquinas virtuais.
Consulte a tabela abaixo para preparar a máquina host.

<table style={{textAlign: 'center'}}>
  <tbody>
    <tr>
        <td  rowspan="2"> Versão do JetPack </td>
        <td class="dbon" colspan="3"> Versão do Ubuntu (Computador Host) </td>
    </tr>
    <tr>
        <td > 18.04 </td>
        <td > 20.04 </td>
        <td > 22.04 </td>
    </tr>
    <tr>
        <td >JetPack 5.x</td>
        <td > ✅ </td>
        <td > ✅ </td>
        <td > </td>
    </tr>
    <tr>
        <td >JetPack 6.x</td>
        <td > </td>
        <td > ✅ </td>
        <td > ✅ </td>
    </tr>
  </tbody>
</table>

:::

## Entrar no modo de recuperação forçada

Antes de prosseguirmos para as etapas de instalação, precisamos garantir que a placa esteja em modo de recuperação forçada.

**Passo 1.** Desligue a alimentação do sistema; certifique-se de que a alimentação esteja desligada e não apenas em modo de espera.

**Passo 2.** Use o cabo Type C para USB Type A para conectar a carrier ao host.

**Passo 3.** Use o fio de terminal de travamento GH1.25MM para fazer um curto-circuito entre o pino 1 e o pino 2 em Recovery para colocá-la em modo de recuperação.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/hardware_connection.png" alt="Diagrama de conexão de hardware para colocar a placa de suporte A608 no modo de recuperação forçada" /></div>

**Passo 4.** Ligue o dispositivo.

**Passo 5.** No PC host com Linux, abra uma janela do Terminal e insira o comando `lsusb`. Se o conteúdo retornado tiver uma das seguintes saídas de acordo com o Jetson SoM que você usa, então a placa está em modo de recuperação forçada.

- Para Orin NX 16GB: **0955:7323 NVidia Corp**
- Para Orin NX 8GB: **0955:7423 NVidia Corp**
- Para Orin Nano 8GB: **0955:7523 NVidia Corp**
- Para Orin Nano 4GB: **0955:7623 NVidia Corp**

A imagem abaixo é para Orin NX 8GB

<div align="center"><img width="{800}" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/lsusb.png" alt="Saída de lsusb no terminal confirmando a placa carrier A608 em Force Recovery Mode" /></div>

**Passo 6.** Remova o fio de curto-circuito

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
<TabItem value="JP5.1.1" label="JP5.1.1">

Aqui usaremos o NVIDIA L4T 35.3.1 para instalar o Jetpack 5.1.1 na Placa Carrier A608 com módulo Jetson Orin NX.

**Passo 1.** [Baixe](https://developer.nvidia.com/embedded/jetson-linux-r3531) os drivers NVIDIA no PC host. Os drivers necessários são mostrados abaixo:

<div align="center"><img width="{800}" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/nvidia_driver.png" alt="Tela de instalação do driver NVIDIA para o fluxo Force Recovery Mode do A608" /></div>

**Passo 2.** [Baixe](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/EZ5nv2iWBQlIvPq7_aTQiucBp_HUwDmFNgkBMR04SI_teg?e=wseTuy) os drivers periféricos e coloque todos os drivers na mesma pasta.

Agora você verá três arquivos compactados na mesma pasta:

<div align="center"><img width="{800}" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/drivers.png" alt="Lista de seleção de drivers para o modo de recuperação forçada da placa carrier A608" /></div>

**Passo 3.** Prepare a imagem do sistema.

Abra uma janela de terminal no PC host e execute o seguinte comando：

```bash
cd <path to drivers>
sudo apt install unzip 
tar xf Jetson_Linux_R35.3.1_aarch64.tbz2
sudo tar xpf Tegra_Linux_Sample-Root-Filesystem_R35.3.1_aarch64.tbz2 -C Linux_for_Tegra/rootfs/
cd Linux_for_Tegra/
sudo ./apply_binaries.sh
sudo ./tools/l4t_flash_prerequisites.sh
cd ..
unzip 608_jp511.zip
cp -r ./608_jp511/Linux_for_Tegra/* ./Linux_for_Tegra/

```

**Passo 4.** Grave o sistema na A608.

- Gravar em NVMe

  ```bash
  cd Linux_for_Tegra
  sudo ./tools/kernel_flash/l4t_initrd_flash.sh --external-device nvme0n1p1 -c tools/kernel_flash/flash_l4t_external.xml -p "-c bootloader/t186ref/cfg/flash_t234_qspi.xml" --showlogs --network usb0 jetson-orin-nano-devkit internal
  ```

- Gravar em USB

  ```bash
  cd Linux_for_Tegra
  sudo ./tools/kernel_flash/l4t_initrd_flash.sh --external-device sda1 -c tools/kernel_flash/flash_l4t_external.xml -p "-c bootloader/t186ref/cfg/flash_t234_qspi.xml" --showlogs --network usb0 jetson-orin-nano-devkit internal
  ```

- Gravar em SD

  ```bash
  cd Linux_for_Tegra
  sudo ./tools/kernel_flash/l4t_initrd_flash.sh --external-device mmcblk1p1 -c tools/kernel_flash/flash_l4t_external.xml -p "-c bootloader/t186ref/cfg/flash_t234_qspi.xml" --showlogs --network usb0 jetson-orin-nano-devkit internal
  ```

Você verá a seguinte saída se o processo de gravação for bem-sucedido.

<div align="center"><img width="{800}" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/flash.png" alt="Saída de terminal do comando de gravação para o modo de recuperação forçada da placa portadora A608" /></div>

Após a gravação, ligue novamente o dispositivo Jetson e faça login no sistema.
</TabItem>
<TabItem value="JP5.1.2" label="JP5.1.2">

Aqui usaremos o NVIDIA L4T 35.4.1 para instalar o Jetpack 5.1.2 na Placa Carrier A608 com módulo Jetson Orin NX.

**Passo 1.** [Baixe](https://developer.nvidia.com/embedded/jetson-linux-r3541) os drivers NVIDIA no PC host. Os drivers necessários são mostrados abaixo:
<div align="center"><img width="{800}" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/5.1.2_P1.png" alt="Etapa 5.1.2 P1 conexão de hardware para o modo Force Recovery do A608" /></div>

**Passo 2.** [Baixe](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/EZcvwwGTgLBBq_M_pAa2tmEB-pZmFQraF9v9JcdiqcRbLA?e=Px98MO) os drivers periféricos e coloque todos os drivers na mesma pasta.

Agora você verá três arquivos compactados na mesma pasta:

<div align="center"><img width="{800}" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/5.1.2_P2.png" alt="Etapa 5.1.2 P2 conexão de hardware para o modo Force Recovery do A608" /></div>

**Passo 3.** Prepare a imagem do sistema.

Abra uma janela de terminal no PC host e execute o seguinte comando：

```bash
cd <path to drivers>
sudo apt install unzip 
tar xf Jetson_Linux_R35.4.1_aarch64.tbz2
sudo tar xpf Tegra_Linux_Sample-Root-Filesystem_R35.4.1_aarch64.tbz2 -C Linux_for_Tegra/rootfs/
cd Linux_for_Tegra/
sudo ./apply_binaries.sh
sudo ./tools/l4t_flash_prerequisites.sh
cd ..
unzip a608_jp512.zip
cp -r ./608_jp512/Linux_for_Tegra/* ./Linux_for_Tegra/
```

**Passo 4.** Grave o sistema na A608.

- Gravar em NVMe

  ```bash
  cd Linux_for_Tegra
  sudo ./tools/kernel_flash/l4t_initrd_flash.sh --external-device nvme0n1p1 -c tools/kernel_flash/flash_l4t_external.xml -p "-c bootloader/t186ref/cfg/flash_t234_qspi.xml" --showlogs --network usb0 jetson-orin-nano-devkit internal
  ```

- Gravar em USB

  ```bash
  cd Linux_for_Tegra
  sudo ./tools/kernel_flash/l4t_initrd_flash.sh --external-device sda1 -c tools/kernel_flash/flash_l4t_external.xml -p "-c bootloader/t186ref/cfg/flash_t234_qspi.xml" --showlogs --network usb0 jetson-orin-nano-devkit internal
  ```

- Gravar em SD

  ```bash
  cd Linux_for_Tegra
  sudo ./tools/kernel_flash/l4t_initrd_flash.sh --external-device mmcblk1p1 -c tools/kernel_flash/flash_l4t_external.xml -p "-c bootloader/t186ref/cfg/flash_t234_qspi.xml" --showlogs --network usb0 jetson-orin-nano-devkit internal
  ```

Você verá a seguinte saída se o processo de gravação for bem-sucedido.

<div align="center"><img width="{800}" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/5.1.2_P3.png" alt="Etapa 5.1.2 P3 conexão de hardware para o modo Force Recovery do A608" /></div>

Após a gravação, ligue novamente o dispositivo Jetson e faça login no sistema.

</TabItem>

<TabItem value="JP6.0" label="JP6.0">

Aqui usaremos o NVIDIA L4T 36.3 para instalar o Jetpack 6.0 na Placa Carrier A608 com módulo Jetson Orin NX.

**Passo 1.** [Baixe](https://developer.nvidia.com/embedded/jetson-linux-r363) os drivers NVIDIA no PC host. Os drivers necessários são mostrados abaixo:
<div align="center"><img width="{800}" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/5.1.2_P1.png" alt="Etapa 5.1.2 P1 tela de configuração do modo de recuperação para a placa carrier A608" /></div>

**Passo 2.** [Baixe](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/EZdUUKln2yBKhPS8yegaLzMBWZm2MtIaFnHbFYkwazArzA?e=blzKtI) os drivers periféricos e coloque todos os drivers na mesma pasta.

Agora você verá três arquivos compactados na mesma pasta:

<div align="center"><img width="{800}" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/6.0.png" alt="Tela de configuração do modo de recuperação do JetPack 6.0 para a placa carrier A608" /></div>

**Passo 3.** Prepare a imagem do sistema.

Abra uma janela de terminal no PC host e execute o seguinte comando：

```sh
cd <path to drivers>
sudo apt install unzip 
tar xf Jetson_Linux_R36.3.0_aarch64.tbz2
sudo tar xpf Tegra_Linux_Sample-Root-Filesystem_R36.3.0_aarch64.tbz2 -C Linux_for_Tegra/rootfs/
cd Linux_for_Tegra/
sudo ./apply_binaries.sh
sudo ./tools/l4t_flash_prerequisites.sh
cd ..
unzip 608_jp60.zip
sudo cp -r ./608_jp60/Linux_for_Tegra/* ./Linux_for_Tegra/
```

**Passo 4.** Grave o sistema no Nvme da A608.

```sh
cd Linux_for_Tegra
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --external-device nvme0n1p1 -c tools/kernel_flash/flash_l4t_t234_nvme.xml -p "-c bootloader/generic/cfg/flash_t234_qspi.xml" --showlogs --network usb0 jetson-orin-nano-devkit internal
```

Você verá a seguinte saída se o processo de gravação for bem-sucedido.

<div align="center"><img width="{800}" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/5.1.2_P3.png" alt="Etapa 5.1.2 P3 tela de configuração do modo de recuperação para a placa carrier A608" /></div>

Após a gravação, ligue novamente o dispositivo Jetson e faça login no sistema.

</TabItem>

<TabItem value="JP6.1" label="JP6.1">

Aqui usaremos o NVIDIA L4T 36.4 para instalar o Jetpack 6.1 na Placa Carrier A608 com módulo Jetson Orin NX.

**Passo 1.** [Baixe](https://developer.nvidia.com/embedded/jetson-linux-r3640) os drivers NVIDIA no PC host. Os drivers necessários são mostrados abaixo:
<div align="center"><img width="{800}" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/5.1.2_P1.png" alt="Etapa 5.1.2 P1 tela de configuração do modo de recuperação para a placa carrier A608" /></div>

**Passo 2.** [Baixe](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/EVrGntfS1wxHhrgnwGeHQmQBtQ0gvHj4udkREIDIACvFDw?e=5B07Za) os drivers periféricos e coloque todos os drivers na mesma pasta.

Agora você verá três arquivos compactados na mesma pasta:

<div align="center"><img width="{800}" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/a608_jp6.1.png" alt="Tela de gravação no modo de recuperação forçada do JetPack 6.1 para A608" /></div>

**Passo 3.** Prepare a imagem do sistema.

Abra uma janela de terminal no PC host e execute o seguinte comando：

```bash
cd <path to drivers>
tar xf Jetson_Linux_R36.3.0_aarch64.tbz2
sudo tar xpf Tegra_Linux_Sample-Root-Filesystem_R36.3.0_aarch64.tbz2 -C Linux_for_Tegra/rootfs/
cd Linux_for_Tegra/
sudo ./apply_binaries.sh
sudo ./tools/l4t_flash_prerequisites.sh
cd ..
tar xf A608_Jetpack_6.1.tar.gz
sudo cp -r 608_jetpack6.1/Linux_for_Tegra/* Linux_for_Tegra/
```

**Passo 4.** Grave o sistema no NVMe do A608.

```bash
cd Linux_for_Tegra
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --external-device nvme0n1p1 -c tools/kernel_flash/flash_l4t_t234_nvme.xml -p "-c bootloader/generic/cfg/flash_t234_qspi.xml" --showlogs --network usb0 jetson-orin-nano-devkit internal
```

Você verá a seguinte saída se o processo de gravação for bem-sucedido.

<div align="center"><img width="{800}" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/5.1.2_P3.png" alt="Etapa 5.1.2 P3 tela de configuração do modo de recuperação para a placa carrier A608" /></div>

Após a gravação, ligue o dispositivo Jetson novamente e faça login no sistema.

</TabItem>

<TabItem value="JP6.2" label="JP6.2">

Aqui usaremos o NVIDIA L4T 36.4.3 para instalar o Jetpack 6.2 na Placa Carrier A608 com módulo Jetson Orin NX.

**Passo 1.** [Baixe](https://developer.nvidia.com/embedded/jetson-linux-r3643) os drivers NVIDIA no PC host. Os drivers necessários são mostrados abaixo:
<div align="center"><img width="{800}" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/jp6.2.png" alt="Tela de configuração do modo de recuperação forçada do JetPack 6.2 para A608" /></div>

**Passo 2.** [Baixe](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/EYGdRLSx_oxDjagkG2J6GTYBB9TDLvTKagnRfQcbz6gplA?e=sswKna) os drivers periféricos e coloque todos os drivers na mesma pasta.

Agora você verá três arquivos compactados na mesma pasta:

<div align="center"><img width="{800}" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/jp62_files.png" alt="Lista de arquivos JP6.2 para o modo de recuperação forçada da placa carrier A608" /></div>

**Passo 3.** Prepare a imagem do sistema.

Abra uma janela de terminal no PC host e execute o seguinte comando：

```bash
cd <path to drivers>
tar xf Jetson_Linux_R36.4.3_aarch64.tbz2
sudo tar xpf Tegra_Linux_Sample-Root-Filesystem_R36.4.3_aarch64.tbz2 -C Linux_for_Tegra/rootfs/
sudo tar zxpf 608_jp62.tar.gz
sudo cp -r 608_jp62/Linux_for_Tegra/* Linux_for_Tegra/ 
cd Linux_for_Tegra/
sudo ./tools/l4t_flash_prerequisites.sh
sudo ./apply_binaries.sh
```

**Passo 4.** Grave o sistema no NVMe do A608.

```bash
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --external-device nvme0n1p1 -c tools/kernel_flash/flash_l4t_t234_nvme.xml -p "-c bootloader/generic/cfg/flash_t234_qspi.xml" --showlogs --network usb0 jetson-orin-nano-devkit-super internal
```

Você verá a seguinte saída se o processo de gravação for bem-sucedido.

<div align="center"><img width="{800}" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/5.1.2_P3.png" alt="Etapa 5.1.2 P3 tela de configuração do modo de recuperação para a placa carrier A608" /></div>

Após a gravação, ligue o dispositivo Jetson novamente e faça login no sistema.

</TabItem>

<TabItem value="JP7.2" label="JP7.2">

Aqui usaremos o NVIDIA L4T R39.2.0 para instalar o Jetpack 7.2 na Placa Carrier A608 com módulo Jetson Orin NX.

**Passo 1.** [Baixe](https://developer.nvidia.com/downloads/embedded/L4T/r39_Release_v2.0/release/Jetson_Linux_R39.2.0_aarch64.tbz2) os drivers NVIDIA e o [root filesystem](https://developer.nvidia.com/downloads/embedded/L4T/r39_Release_v2.0/release/Tegra_Linux_Sample-Root-Filesystem_R39.2.0_aarch64.tbz2) no PC host:

- `Jetson_Linux_R39.2.0_aarch64.tbz2`
- `Tegra_Linux_Sample-Root-Filesystem_R39.2.0_aarch64.tbz2`

**Passo 2.** [Baixe](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQBsOH7dA-WtQafi5M86XzZGATQW5JJObMxPNJvT_n_ESj0?e=AfZVk4) os drivers periféricos do A608 Jetpack 7.2 e coloque todos os drivers na mesma pasta.

**Passo 3.** Prepare a imagem do sistema.

Abra uma janela de terminal no PC host e execute o seguinte comando：

```bash
cd <path to drivers>
tar xf Jetson_Linux_R39.2.0_aarch64.tbz2
sudo tar xpf Tegra_Linux_Sample-Root-Filesystem_R39.2.0_aarch64.tbz2 -C Linux_for_Tegra/rootfs/
unzip 608_jp72.zip
sudo tar xpf 608_jp72.tbz2
sudo cp -r 608_jp72/Linux_for_Tegra/* Linux_for_Tegra/
cd Linux_for_Tegra/
sudo ./tools/l4t_flash_prerequisites.sh
sudo ./apply_binaries.sh
```

**Passo 4.** Grave o sistema no SSD NVMe do A608.

```bash
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --erase-all jetson-orin-nano-devkit-super internal
```

Após a gravação, o dispositivo será inicializado automaticamente.

**Passo 5.** Backup e restauração do sistema (primeiro entre no modo Force Recovery).

- Fazer backup da imagem do sistema:

  ```bash
  sudo ./tools/backup_restore/l4t_backup_restore.sh -e nvme0n1 -b jetson-orin-nano-devkit-super
  ```

- Restaurar o sistema a partir da imagem de backup:

  ```bash
  sudo ./tools/backup_restore/l4t_backup_restore.sh -e nvme0n1 -r jetson-orin-nano-devkit-super
  ```

</TabItem>
</Tabs>

## Recursos

- [Arquivos CAD do A608](https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/A608_V1.2.zip)

<JetsonLeadQuote
  buttonText="Request Quote of Customization"
  imageSrc="https://files.seeedstudio.com/wiki/JetsonLeadQuote-Component/NVIDIA_Jetson.jpg"
  imageAlt="Request Quote for Jetson"
  triggerValue={typeof window !== 'undefined' ? window.location.href : ''}
/>

## Suporte Técnico & Discussão de Produto

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte para garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
