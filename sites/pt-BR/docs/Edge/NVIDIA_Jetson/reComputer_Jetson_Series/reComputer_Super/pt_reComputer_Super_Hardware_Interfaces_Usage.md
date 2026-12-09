---
description: 'Interfaces do reComputer Super: CSI, USB, M.2 Key M e E, Mini PCIe, RTC, Ethernet, LED, ventoinha e CAN. Pinagens, conexões e comandos testados.'
title: Uso do hardware e das interfaces do reComputer Super
keywords:
  - reComputer Super
  - Uso das interfaces
  - Jetson
image: https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/super2.webp
slug: /recomputer_jetson_super_hardware_interfaces_usage
last_update:
  date: 11/06/2026
  author: Zibo
createdAt: '2025-05-29'
updatedAt: '2026-11-09'
url: https://wiki.seeedstudio.com/pt-br/recomputer_jetson_super_hardware_interfaces_usage/
---

<div align="center">
  <img alt="reComputer Super, bare carrier board beside the assembled unit showing the front ports" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/super.png"/>  
</div>

O reComputer Super disponibiliza quatro portas de câmera MIPI CSI, USB 3.2 e USB 2.0 Type-C, M.2 Key M e Key E, Mini PCIe, RTC, CAN, Ethernet e um conector de expansão de 40 pinos. Cada seção abaixo mostra como conectar uma interface e apresenta o comando ou a verificação que confirma seu funcionamento.

<div class="get_one_now_container" style={{textAlign: 'center'}}>
<a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Super-Bundle.html" target="_blank">
<strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
</a></div>

## Câmera CSI

O reComputer Super oferece suporte a quatro câmeras MIPI CSI padrão para captura de imagens e vídeos. Siga as etapas abaixo para conectar e testar sua câmera.

### Conexão do hardware

<div align="center">
  <img alt="MIPI CSI camera ribbon connected to the CSI slot inside the reComputer Super enclosure" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/sci.jpg"/>  
</div>

**Etapa 1.** Desligue o reComputer Super e abra sua tampa traseira.

**Etapa 2.** Conecte a câmera MIPI CSI à porta CSI apropriada na placa do reComputer Super.

**Etapa 3.** Fixe a câmera e verifique se a conexão está firme.

### Instruções de uso

:::note
Antes de usar a câmera CSI, verifique se você instalou uma versão do JetPack com os drivers de câmera necessários.
:::

:::info
**Escopo da versão:** os comandos abaixo seguem a organização das ferramentas de câmera e GPIO do JetPack 6.x. A NVIDIA alterou partes da pilha de câmera em versões posteriores, portanto, no JetPack 7.2, confirme se `nvgstcapture-1.0` está instalado antes de executá-lo — se o binário estiver ausente, utilize `gst-launch-1.0` e `nvarguscamerasrc` para operar o sensor.
:::

**Etapa 1.** Verifique se a câmera é reconhecida pelo sistema:

```bash
ls /dev/video*
```

**Etapa 2.** (Opcional) Instale os utilitários de vídeo, caso ainda não estejam instalados:

```bash
sudo apt install v4l-utils
```

**Etapa 3.** Inicie a câmera e exiba o fluxo de vídeo usando o seguinte comando:

```bash
nvgstcapture-1.0 --sensor-id=0
```

:::info
Altere `--sensor-id` para o valor apropriado se você tiver várias câmeras.
:::

<div align="center">
  <img alt="CSI camera preview window on the reComputer Super desktop" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/csi.png"/>
</div>

### Configuração CSI para desenvolvedores

A referência abaixo é o BSP **Seeed JetPack 6.2 / L4T 36.4.3** com `recomputer-orin-super-j401.conf`. O mapeamento dos conectores também corresponde ao esquema do Super J401 v1.0 e às observações sobre JetPack 7.2 / L4T R39.2.0 na [issue #62 do Linux_for_Tegra](https://github.com/Seeed-Studio/Linux_for_Tegra/issues/62). Compile as sobreposições a partir dos arquivos-fonte do BSP instalado; isso não significa que um DTBO da versão 36.4.3 possa ser reutilizado no JetPack 7.2.

#### Configuração da placa e arquivos-fonte

Os caminhos abaixo são relativos a `Linux_for_Tegra/` no BSP Seeed extraído:

| Item | Arquivo ou configuração |
| --- | --- |
| Destino de gravação | `recomputer-orin-super-j401.conf` (nome do destino: `recomputer-orin-super-j401`) |
| Exemplo de DTB base, Orin NX 16GB | `kernel/dtb/tegra234-j401-p3768-0000+p3767-0000-recomputer-super.dtb` |
| Sobreposição de câmera padrão | `tegra234-p3767-camera-p3768-imx219-quad-seeed.dtbo` em `OVERLAY_DTB_FILE` |
| DTS da placa | `source/hardware/nvidia/t23x/nv-public/nv-platform/tegra234-j401-p3768-0000+p3767-recomputer-super-common.dts` |
| Arquivo-fonte da sobreposição de câmera | `source/hardware/nvidia/t23x/nv-public/overlay/tegra234-p3767-camera-p3768-imx219-quad-seeed.dts` |

O arquivo `.conf` carrega `p3768-0000-p3767-0000-a0.conf`, seleciona o `DTB_FILE` do Super para o SKU do módulo e define `TBCDTB_FILE` de acordo. Ele também seleciona os arquivos de multiplexação de pinos e tensão dos pads do Super J401. Use o destino desta placa de expansão em vez do [destino J401 comum de duas câmeras](/pt-br/J401_carrierboard_Hardware_Interfaces_Usage#configuração-CSI-para-desenvolvedores); escolher apenas uma sobreposição de quatro câmeras não seleciona a configuração da placa de expansão.

#### Mapeamento dos conectores físicos e CSI

Os quatro conectores de 15 pinos transportam **duas vias de dados CSI cada**: quádruplo significa quatro câmeras independentes, não quatro vias por conector. As referências dos conectores vêm das páginas 17–18 do [esquema do Super J401 v1.0](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20Super%20J401_v1.0_SCH_PDF_250401.pdf).

| Conector | Módulo CSI / DT | `tegra_sinterface` | `port-index` | `lane_polarity` | Controlador / linha PWDN |
| --- | --- | --- | --- | --- | --- |
| J12 | CSI0 / `module0` | `serial_a` | `0` | `"6"` | GPIO principal do Tegra `H,6` |
| J9 | CSI1 / `module1` | `serial_b` | `1` | `"6"` | `seeed_io_exp`, deslocamento `4` (`CSI1_PWDN`) |
| J24 | CSI2 / `module2` | `serial_c` | `2` | Não especificado | GPIO principal do Tegra `AC,0` |
| J23 | CSI3 / `module3` | `serial_d` | `3` | Não especificado | `seeed_io_exp`, deslocamento `0` (`CSI3_PWDN`) |

Use `num_lanes = "2"` em cada modo de sensor e `bus-width = <2>` nos pontos de extremidade do sensor, da entrada NVCSI e do VI. A referência define `lane_polarity = "6"` em A/B e omite essa propriedade em C/D. Não copie as configurações de polaridade de A/B para todas as portas.

#### Multiplexadores I²C, controle de alimentação e numeração das câmeras

Os sensores IMX219 padrão usam todos o endereço `0x10`, isolados por dois multiplexadores I²C controlados por GPIO:

| Conector | Nó do sensor abaixo de `/bus@0/` | `devname` na sobreposição quádrupla | Indicação de `devnode` |
| --- | --- | --- | --- |
| J12 / CSI0 | `cam_i2cmux/i2c@0/rbpcv2_imx219_a@10` | `imx219 12-0010` | `video3` |
| J9 / CSI1 | `cam_i2cmux2/i2c@0/rbpcv2_imx219_b@10` | `imx219 10-0010` | `video1` |
| J24 / CSI2 | `cam_i2cmux/i2c@1/rbpcv2_imx219_c@10` | `imx219 11-0010` | `video2` |
| J23 / CSI3 | `cam_i2cmux2/i2c@1/rbpcv2_imx219_d@10` | `imx219 9-0010` | `video0` |

- `cam_i2cmux` usa o nó pai `&cam_i2c` (`i2c@3180000`), selecionado por `&gpio_aon TEGRA234_AON_GPIO(CC, 3)`.
- `cam_i2cmux2` usa o nó pai `&gen2_i2c` (`i2c@c240000`), selecionado por `&seeed_io_exp 1` (`CAM_MUX1_SEL`).
- `seeed_io_exp` é `/bus@0/i2c@3160000/io_exp@38`, compatível com `nxp,pca9554`, no endereço `0x38`. Suas linhas 4 e 0 controlam o PWDN de CSI1 e CSI3. Uma falha desse expansor pode afetar tanto o segundo multiplexador quanto esses sensores.

A referência usa `GPIO_ACTIVE_HIGH` para os especificadores de seleção do multiplexador e `reset-gpios` do sensor. Por exemplo, esta é a **propriedade de reinicialização dentro do nó existente do sensor CSI1**, não uma sobreposição independente:

```dts
reset-gpios = <&seeed_io_exp 4 GPIO_ACTIVE_HIGH>;
```

As macros GPIO do Tegra codificam deslocamentos DT relativos ao controlador (`H,6` = 62, `AC,0` = 160, AON `CC,3` = 19). Eles não são deslocamentos de linha do `gpiochip` do Linux. Use `gpioinfo` para inspecionar nomes e responsáveis, em vez de controlar as linhas dos sensores com esses números.

:::note
Os números I²C do Linux na tabela são os valores `devname` esperados da sobreposição quádrupla e correspondem à issue #62; verifique-os no BSP em execução. Eles não são os índices dos nós filhos do multiplexador. As strings `devnode` são indicações, não uma garantia da enumeração de `/dev/videoN`. O `sensor-id` do Argus segue a enumeração das câmeras (a ordem dos módulos de referência é A, B, C, D), e sensores ausentes podem alterar os índices disponíveis. Não deduza um ID do Argus a partir de um barramento I²C ou número de dispositivo de vídeo.
:::

#### Adaptação da árvore de dispositivos quádrupla

A sobreposição quádrupla contém os quatro nós de sensor, modos de sensor, grafo NVCSI/VI e módulos de câmera. Para cada câmera, mantenha recíprocos os vínculos `remote-endpoint` entre saída do sensor ↔ entrada NVCSI e saída NVCSI ↔ entrada VI. Aplique o `port-index` da tabela de conectores aos pontos de extremidade do sensor, da entrada NVCSI e do VI; atualize a interface e a polaridade de cada `modeN` de forma consistente.

A configuração completa usa `num-channels = <4>` para VI e NVCSI e `tegra-camera-platform/num_csi_lanes = <8>`. Mantenha `modules/moduleN/drivernode0/sysfs-device-tree` alinhado ao caminho do sensor e `devname` alinhado ao dispositivo I²C real. Ao remover uma câmera de uma configuração personalizada, desative suas entradas de sensor, grafo e módulo de forma consistente.

O mesmo diretório de arquivos-fonte fornece `tegra234-p3767-camera-p3768-imx477-quad-seeed.dts` e `tegra234-p3767-camera-p3768-imx219-imx477-quad-seeed.dts`. Use a configuração completa correspondente e suas tabelas de modos de sensor como ponto de partida. Um sensor personalizado exige um driver, configurações de clocks, alimentação e reinicialização, temporização de pixels válida e o grafo. Substitua a sobreposição de câmera IMX219 padrão; não sobreponha configurações de sensores concorrentes nas mesmas portas. Preserve as sobreposições HDMI e outras sobreposições do sistema.

#### Compilar e habilitar uma sobreposição de câmera

No computador host Ubuntu, instale `device-tree-compiler` e `cpp`, se necessário. A partir da **raiz do BSP `Linux_for_Tegra` correspondente**, o procedimento a seguir compila a sobreposição IMX219 fornecida sem recompilar o kernel:

```bash
L4T_DIR="$PWD"
NV_SRC="$L4T_DIR/source/hardware/nvidia/t23x/nv-public"
CAMERA=tegra234-p3767-camera-p3768-imx219-quad-seeed
BUILD_DIR="$L4T_DIR/camera-overlay-build"
mkdir -p "$BUILD_DIR"

cpp -nostdinc -undef -D__DTS__ -x assembler-with-cpp \
  -I"$NV_SRC/include/platforms" \
  -I"$NV_SRC/include/kernel" \
  -I"$NV_SRC/include/nvidia-oot" \
  -I"$L4T_DIR/source/kernel/kernel-jammy-src/include" \
  "$NV_SRC/overlay/$CAMERA.dts" > "$BUILD_DIR/$CAMERA.pre.dts"
dtc -@ -I dts -O dtb -o "$BUILD_DIR/$CAMERA.dtbo" \
  "$BUILD_DIR/$CAMERA.pre.dts"

# Example for Orin NX 16GB; select the DTB for your module's SKU.
BASE_DTB="$L4T_DIR/kernel/dtb/tegra234-j401-p3768-0000+p3767-0000-recomputer-super.dtb"
fdtoverlay -i "$BASE_DTB" -o "$BUILD_DIR/camera-check.dtb" \
  "$BUILD_DIR/$CAMERA.dtbo"
```

Inspecione `camera-check.dtb` com `dtc -I dtb -O dts` ou `fdtget` para verificar o grafo composto. Uma mesclagem bem-sucedida verifica a estrutura DT e a resolução de símbolos; ela não valida as conexões elétricas, a temporização do sensor nem a transmissão. O arquivo mesclado é uma verificação no host, não um substituto para toda a configuração do BSP na inicialização.

Escolha o método de implantação adequado ao seu fluxo de trabalho:

- **Gravação do BSP:** coloque o DTBO compilado em `Linux_for_Tegra/kernel/dtb/`, substitua o nome do arquivo da câmera em `OVERLAY_DTB_FILE` do arquivo `.conf` da placa portadora e use o procedimento normal de gravação para esse dispositivo. Editar apenas o arquivo `.conf` no host não altera um dispositivo já gravado.
- **Um sistema instalado:** copie o DTBO para `/boot/` no Jetson, faça backup de `/boot/extlinux/extlinux.conf` e selecione a câmera usando o Jetson-IO:

```bash
sudo cp /boot/extlinux/extlinux.conf /boot/extlinux/extlinux.conf.before-csi
sudo /opt/nvidia/jetson-io/config-by-hardware.py -l
sudo /opt/nvidia/jetson-io/jetson-io.py
```

Selecione **Camera IMX219 Quad Seeed** no conector CSI, salve a configuração e reinicie. Selecione a entrada IMX477 correspondente ao usar essa configuração. Para uma sobreposição personalizada, atribua um valor exclusivo a `overlay-name` e mantenha os metadados `compatible` e `jetson-header-name` apropriados para que o Jetson-IO possa detectá-la. A string `Jetson 24pin CSI Connector` no código-fonte é um metadado do Jetson-IO; os conectores físicos de câmera da placa portadora têm 15 pinos.

**Verifique a entrada de inicialização ativa.** No BSP de referência, o Jetson-IO grava tanto `FDT` (o DTB correspondente à placa) quanto `OVERLAYS` (os caminhos dos DTBOs selecionados) no mesmo `LABEL` em `/boot/extlinux/extlinux.conf`. Ao configurar isso manualmente, use um `FDT` correspondente explícito nesse rótulo; uma linha `OVERLAYS` isolada pode não ser aplicada. Preserve os valores existentes de `LINUX`, `INITRD`, `APPEND` e as sobreposições necessárias que não sejam de câmera, e mantenha um rótulo de inicialização comprovadamente funcional para recuperação. Apenas copiar um DTBO para `/boot/` não o habilita. Após reiniciar, verifique a árvore ativa conforme descrito abaixo, em vez de confiar no nome do arquivo.

#### Verifique a configuração em execução

Execute estes comandos **no Jetson**. Instale `device-tree-compiler`, `i2c-tools` e `v4l-utils` caso não estejam instalados:

```bash
head -n 1 /etc/nv_tegra_release
tr '\0' '\n' < /proc/device-tree/compatible
sudo dtc -I fs -O dts -o /tmp/running-camera.dts /proc/device-tree
grep -nE 'rbpcv2_imx219|tegra_sinterface|lane_polarity|num-channels|num_csi_lanes' \
  /tmp/running-camera.dts

# List adapters without scanning sensor addresses.
i2cdetect -l
for sensor in /sys/bus/i2c/devices/*-0010; do
  [ -e "$sensor" ] || continue
  echo "$sensor"
  readlink -f "$sensor/of_node"
  readlink -f "$sensor/driver"
done

v4l2-ctl --list-devices
for media in /dev/media*; do
  [ -e "$media" ] || continue
  media-ctl -d "$media" -p
done
# Replace video0 with the device identified above.
v4l2-ctl -d /dev/video0 --list-formats-ext
sudo dmesg | grep -Ei 'imx219|imx477|nvcsi|tegra-capture|i2c|pca95'
```

Use o link `of_node` do sysfs para associar um dispositivo I²C ao ramo do multiplexador e ao conector. Identifique as entidades de mídia e os dispositivos `/dev/videoN` com `media-ctl`, em vez de presumir a ordem de detecção. Para o IMX477, inspecione `*-001a` em vez dos caminhos `*-0010` do IMX219.

Com o plugin NVIDIA Argus GStreamer instalado, este teste sem interface gráfica transmite 120 buffers de uma câmera enumerada e exibe os modos de sensor disponíveis:

```bash
gst-launch-1.0 -v nvarguscamerasrc sensor-id=0 num-buffers=120 ! \
  'video/x-raw(memory:NVMM),format=NV12' ! fakesink sync=false
```

Repita com os outros IDs Argus disponíveis e confirme qual câmera física fornece cada fluxo. Selecione a resolução e a taxa de quadros entre os modos informados ao adicionar restrições de formato ou uma configuração `sensor-mode`.

| Sintoma | O que verificar |
| --- | --- |
| Sensor ausente no I²C / falha na detecção | Orientação do cabo com a alimentação desligada, linhas de alimentação, PWDN/reset, barramento pai e seleção do multiplexador e o driver correto do sensor. Um sensor mantido em modo de desligamento pode não responder a uma varredura I²C; a ausência no `i2cdetect` por si só não comprova uma falha de conexão. |
| Sensor detectado, mas sem dispositivo de vídeo | Nós do sensor/NVCSI/VI habilitados, links recíprocos entre pontos de extremidade, índices de porta e quantidades de pistas correspondentes. |
| Dispositivo de vídeo existe, mas o Argus não consegue abri-lo | Caminhos dos módulos `tegra-camera-platform`, `devname` quando presente, enumeração das câmeras e `journalctl -u nvargus-daemon -b`. |
| Captura expira ou produz quadros corrompidos | Interface de cada modo, polaridade e quantidade de pistas, clocks e temporização do sensor e integridade do cabo. |
| Configuração antiga de câmera permanece após reiniciar | `LABEL` selecionado no extlinux, seus valores `FDT`/`OVERLAYS` e a árvore de dispositivos ativa. Remova configurações de câmera conflitantes da configuração de inicialização. |

---

## USB

O reComputer Super tem um total de 4 portas USB 3.2 e 1 porta USB 2.0 Tipo C para depuração.

### Porta USB 3.2

Podemos inserir `watch -n 1 lsusb -tv` no terminal do Jetson para verificar as portas USB. Quando um dispositivo USB for conectado, as informações detalhadas sobre essa porta serão exibidas aqui.

<div align="center">
  <img alt="watch lsusb output listing the USB devices attached to the reComputer Super" width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J501/usb_lsusb.png"/>
</div>

Além disso, você pode testar a velocidade de leitura e gravação de dispositivos de armazenamento USB usando o comando `dd`:

- **Leitura:**

  ```bash
  sudo dd if=/dev/sda of=/dev/null bs=1024M count=5 iflag=direct
  ```

 <div align="center">
  <img alt="dd read test output measuring read speed from a USB drive" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/usb_read.png"/>
</div>

- **Gravação:**

  ```bash
  sudo dd if=/dev/zero of=/dev/sda bs=1024M count=5 conv=fdatasync
  ```

<div align="center">
  <img alt="dd write test output measuring write speed to a USB drive" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/usb_w.png"/>
</div>

### Porta USB 2.0 Tipo C

Usando essa porta serial por meio do cabo de dados USB C, você pode monitorar as informações de depuração de entrada e saída no PC.

**Passo 1.** Coloque a chave no modo de depuração.

<div align="center">
  <img alt="Debug and flash mode switch on the reComputer Super set to debug mode" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/debug.jpg"/>
</div>

**Passo 2.** Conecte o PC por meio de um cabo de dados USB e baixe o [driver CP210X](https://www.silabs.com/developer-tools/usb-to-uart-bridge-vcp-drivers?tab=downloads) no PC.

<div align="center">
  <img alt="Silicon Labs CP210x VCP driver download page" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/download_driver.png"/>
</div>

**Passo 3.** Conecte o PC por meio de um cabo de dados USB, extraia o arquivo baixado e instale o driver no PC.

<div align="center">
  <img alt="CP210xVCPInstaller_x64.exe selected in the extracted driver folder" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/install_driver.png"/>
</div>

**Passo 4.** Abra o Gerenciador de Dispositivos no PC com Windows e verifique o número da porta COM atribuído ao reComputer Super. Ele deve aparecer em "Ports (COM & LPT)" como "Silicon Labs CP210x USB to UART Bridge (COMX)", em que X é o número da porta COM.

<div align="center">
  <img alt="Windows Device Manager showing the CP210x COM port under Ports" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/debug1.png"/>
</div>

**Passo 5.** Abra a ferramenta de porta serial (aqui usamos o MobaXterm como exemplo) e crie uma nova sessão.

<div align="center">
  <img alt="MobaXterm main window with the recent sessions list, including COM3" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/1.png"/>
</div>

**Passo 6.** Selecione a ferramenta Serial.

<div align="center">
  <img alt="MobaXterm session type chooser with Serial highlighted" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/2.png"/>
</div>

**Passo 7.** Selecione a porta serial correspondente, defina a taxa de transmissão como 115200 e clique em "OK".

<div align="center">
  <img alt="MobaXterm serial settings with the COM port and 115200 baud rate chosen" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/3.png"/>
</div>

**Passo 8.** Entre no reComputer Super com o nome de usuário e a senha.

<div align="center">
  <img alt="Serial console logged into the reComputer Super through the debug port" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/4.png"/>
</div>

## M.2 Key M

M.2 Key M é uma interface projetada para unidades de estado sólido (SSDs) de alta velocidade, que oferece taxas de transferência de dados ultrarrápidas, ideais para aplicações de alto desempenho.

### Os SSDs compatíveis são os seguintes

- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 128 GB](https://www.seeedstudio.com/M-2-2280-SSD-128GB-p-5332.html)
- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 256 GB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-256GB-p-5333.html)
- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 512 GB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-512GB-p-5334.html)
- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 1 TB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-1TB-p-5767.html)
- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 2 TB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-2TB-p-6265.html)

### Conexão de hardware

<div align="center">
  <img alt="NVMe SSD seated in the M.2 Key M slot on the reComputer Super" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/ssd.jpg"/>  
</div>

### Instruções de uso

Abra o terminal no dispositivo Jetson e insira o seguinte comando para testar a velocidade de leitura e gravação do SSD.

```bash
#create a blank test file first
sudo touch /ssd/test
dd if=/dev/zero of=/home/seeed/ssd/test bs=1024M count=5 conv=fdatasync
```

<div align="center">
  <img alt="Terminal output of the dd write test measuring NVMe SSD throughput" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/ssd_w.png"/>
</div>

:::danger
Execute o comando `sudo rm /home/seeed/ssd/test` para excluir os arquivos de cache após a conclusão do teste.
:::

## M.2 Key E

A interface M.2 Key E é uma interface de dados compacta e de alta velocidade, projetada para módulos de comunicação sem fio, como Wi-Fi e Bluetooth, usada para expandir os recursos sem fio.

### Conexão de hardware

<div align="center">
  <img alt="Wi-Fi module installed in the M.2 Key E slot with the antenna leads attached" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/wifi_c.png"/>
</div>

### Instruções de uso

Após instalar o módulo Wi-Fi e ligar o dispositivo, podemos configurar as opções de Wi-Fi e Bluetooth do dispositivo.

<div align="center">
  <img alt="Ubuntu desktop showing the Wi-Fi and Bluetooth indicators after installing the wireless module" width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-wifi-bluetooth-test.gif"/>
</div>

Também podemos verificar o status de funcionamento do dispositivo usando os seguintes comandos.

```bash
ifconfig
```

<div align="center">
  <img alt="ifconfig output listing the wireless interface on the reComputer Super" width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J501/wifi_ifconfig.png"/>
</div>

**Bluetooth:**

  ```bash
  bluetoothctl
  scan on
  ```

<div align="center">
  <img alt="bluetoothctl scan on starting discovery on the reComputer Super" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/bluetooth.png"/>
</div>

## Mini PCIe

O reComputer Super vem com uma interface mini-PCIe para módulo LTE 4G.

### Conexão de hardware

<div align="center">
  <img alt="Quectel EC25 4G module in the Mini PCIe slot with three antenna leads connected" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/mini_p.png"/>
</div>

:::note
Para remover o cartão SIM, pressione-o para acionar a mola interna e fazê-lo sair do slot.
:::

### Instruções de uso

**Passo 1.** Instale o minicom:

```bash
sudo apt update
sudo apt install minicom -y
```

**Passo 2.** Acesse o console serial do módulo 4G conectado para inserir comandos AT e interagir com o módulo:

```bash
sudo minicom -D /dev/ttyUSB2 -b 115200
```

**Passo 3.** Pressione Ctrl+A e depois E para ativar o eco local.

**Passo 4.** Digite o comando "AT" e pressione Enter. Se a resposta for "OK", o módulo 4G está funcionando corretamente.

<div align="center">
  <img alt="Serial terminal returning OK after the AT command is sent to the 4G module" width ="400" src="https://files.seeedstudio.com/wiki/reComputer-Industrial/22.jpg"/>
</div>

**Passo 5.** Digite o comando "ATI" para verificar as informações do módulo.

<div align="center">
  <img alt="Serial terminal returning the module information after the ATI command" width ="400" src="https://files.seeedstudio.com/wiki/reComputer-Industrial/23.png"/>
</div>

Usando a rede 4G para acessar a internet

<div align="center">
  <img alt="Network settings showing the 4G connection carrying internet traffic" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/4g2.png"/>
</div>

## RTC

O reComputer Super possui interfaces RTC, que mantêm a hora precisa mesmo quando o sistema está desligado.

### Conexão de hardware

Conecte uma bateria tipo moeda CR1225 de 3 V ao soquete RTC na placa, conforme mostrado abaixo. Certifique-se de que o lado **positivo (+)** da bateria esteja voltado para cima.

<div align="center">
  <img alt="CR1225 coin cell installed in the RTC socket on the reComputer Super" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/rtc.jpg"/>
</div>

### Instruções de uso

**Passo 1.** Conecte uma bateria RTC conforme descrito acima.

**Passo 2.** Ligue o reComputer Super.

**Passo 3.** Na área de trabalho do Ubuntu, clique no menu suspenso no canto superior direito, acesse `Settings > Date & Time`, conecte-se a uma rede por meio de um cabo Ethernet e selecione **Automatic Date & Time** para obter a data e a hora automaticamente.

<div align="center">
  <img alt="Ubuntu Date and Time settings page used to enable automatic time setting" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Industrial/13.png"/>
</div>

:::note
Se você não estiver conectado à internet via Ethernet, poderá definir a data e a hora manualmente aqui.
:::

**Passo 4.** Abra uma janela de terminal e execute o comando abaixo para verificar a hora do relógio de hardware:

```bash
cat /sys/devices/platform/bpmp/bpmp\:i2c/i2c-4/4-003c/nvvrs-pseq-rtc/rtc/rtc0/time
```

<div align="center">
  <img alt="Terminal reading the RTC time from the nvvrs-pseq-rtc device" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/rtc_time1(1).png"/>
</div>

**Passo 5.** Desconecte a rede e reinicie o dispositivo. Você verá que o relógio do sistema continua funcionando normalmente mesmo após a perda de energia.
<div align="center">
  <img alt="Terminal showing the system time kept by the RTC after the network is disconnected" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/rtc_time2.png"/>
</div>

## Ethernet

O reComputer Super possui 2 portas RJ45 Gigabit Ethernet com suporte a 10/100/1000M. A ETH0 é a porta Ethernet nativa, e a outra, ETH1, é convertida de PCIe.

<div align="center">
  <img alt="Two RJ45 Gigabit Ethernet ports labelled ETH0 and ETH1 on the reComputer Super" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/eth.jpg"/>
</div>

Há 2 LEDs (verde e amarelo) em cada porta Ethernet:

- LED verde: aceso somente quando conectado a uma rede 1000M/10G.
- LED amarelo: mostra o status da atividade de rede.

Teste a velocidade da Ethernet:

```bash
iperf3 -c 192.168.254.100 -R
```

:::info
-c `<ip address>` é o endereço IP do servidor, e -R significa modo reverso.
:::

<div align="center">
  <img alt="iperf3 reverse-mode client on the reComputer Super, receiving 942 Mbits/sec" width="600" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/eth_a.png"/>
</div>

```bash
iperf3 -c 192.168.254.100
```

<div align="center">
  <img alt="iperf3 client output measuring Gigabit Ethernet throughput on the reComputer Super" width="600" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/eth_p.png"/>
</div>

## Indicadores LED

O reComputer Super é equipado com 2 indicadores LED (PWR e ACT) para mostrar o status de alimentação e a atividade do sistema, permitindo monitorar o funcionamento do dispositivo em tempo real.

<div align="center">
  <img alt="PWR and ACT LED indicators on the reComputer Super" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/led.jpg"/>
</div>

## Ventoinha

O reComputer Super é equipado com dois tipos de conectores de ventoinha para atender a diferentes necessidades de tensão e refrigeração:

- 1x conector de ventoinha de 4 pinos (5 V PWM): projetado para ventoinhas silenciosas de baixa tensão e baixo consumo, este conector oferece controle de velocidade por PWM, permitindo o ajuste inteligente da velocidade com base na temperatura do sistema para melhorar a eficiência energética e reduzir o ruído.

- 1x conector de ventoinha de 4 pinos (12 V PWM): compatível com ventoinhas PWM padrão de 12 V, também oferece controle preciso de velocidade, sendo ideal para necessidades de refrigeração de alto desempenho.

### Conexão de hardware

<div align="center">
  <img alt="12V and 5V PWM fan connectors on the reComputer Super board" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/fan.jpg"/>
</div>

:::note
Para mais informações, consulte [aqui](https://docs.nvidia.com/jetson/archives/r35.4.1/DeveloperGuide/text/SD/PlatformPowerAndPerformance/JetsonOrinNanoSeriesJetsonOrinNxSeriesAndJetsonAgxOrinSeries.html?highlight=fan#fan-profile-control).
:::

**Definir a velocidade da ventoinha:**

  ```bash
  sudo -i
  echo 100 > /sys/bus/platform/devices/pwm-fan/hwmon/hwmon1/pwm1
  ```

Além disso, podemos definir manualmente a velocidade da ventoinha usando a ferramenta jtop.

## CAN

A série reComputer Super oferece uma interface CAN na qual o sinal CAN é emitido diretamente pelo SOM em níveis TTL/CMOS, sendo um sinal diferencial não padronizado que exige um transceptor CAN externo para conexão a um barramento CAN padrão; ela oferece suporte a formatos de quadro CAN FD, permitindo maior comprimento de dados e taxas de transmissão mais altas, o que a torna adequada para automação industrial, robótica, prototipagem automotiva e outras aplicações que exigem comunicação confiável em tempo real.

### Conexão de hardware

Observe a sequência dos fios conectados (R OUT ↔ RX, D IN ↔ TX) e, em seguida, converta-os em CAN_L e CAN_H por meio do transceptor de barramento CAN.

<div align="center">
  <img alt="CAN TX and RX pins wired to the CAN bus transceiver on the reComputer Super" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/can1.png"/>
</div>

De acordo com a [folha de dados do reComputer Super](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_super_user_manual.pdf), conecte o conector CAN ao transceptor de barramento CAN da maneira correspondente, depois conecte o transceptor ao [adaptador analisador USB para CAN](https://www.seeedstudio.com/USB-CAN-Analyzer-p-2888.html) e, por fim, conecte-o ao Jetson para testar a comunicação em loopback.

<div align="center">
  <img alt="Datasheet table for the CAN Bus Header listing the TX, RX, GND and 3V3 pins" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/can_port.png"/>
</div>


<div align="center">
  <img alt="USB-to-CAN analyzer wired to the CAN header on the reComputer Super" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/can_connect.png"/>
</div>

### Instruções de uso

**Passo 1.** Configure e abra can0:

```bash
sudo ip link set can0 down
sudo ip link set can0 type can bitrate 500000
sudo ip link set can0 up
```
**Passo 2.** Teste de comunicação.
Abra um terminal para receber sinais.
```bash
candump can0
```

**Passo 3.** Abra outro terminal para enviar o sinal.
```bash
cansend can0 123#abcdabcd
```
<div align="center">
  <img alt="cansend and candump output showing a CAN frame looped back on can0" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/can_loop.png"/>
</div>

## Porta de expansão

A porta de expansão inclui um conector de expansão de 40 pinos e um conector de controle e UART de 12 pinos, oferecendo opções versáteis de conectividade para periféricos e interfaces de comunicação.

### Conector de expansão de 40 pinos

<div align="center">
  <img alt="40-pin extension header on the reComputer Super carrier board" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/40pin3.jpg"/>
</div>

O conector de expansão de 40 pinos é uma interface versátil que oferece várias funções, como GPIO, I2C, SPI e UART, facilitando a conexão de sensores, periféricos ou outros módulos.

Os detalhes do conector de 40 pinos são apresentados abaixo:

<div class="table-center">
<table style={{textAlign: 'center'}}>
<thead>
<tr>
  <th>Pino do conector</th>
  <th>Sinal</th>
  <th>Pino BGA</th>
  <th>Função padrão</th>
</tr>
</thead>
<tbody>
<tr><td>1</td><td>3.3V</td><td>-</td><td>Alimentação principal de 3,3 V</td></tr>
<tr><td>2</td><td>5V</td><td>-</td><td>Alimentação principal de 5 V</td></tr>
<tr><td>3</td><td>I2C1_SDA</td><td>PDD.02</td><td>Dados I2C #1</td></tr>
<tr><td>4</td><td>5V</td><td>-</td><td>Alimentação principal de 5 V</td></tr>
<tr><td>5</td><td>I2C1_SCL</td><td>PDD.01</td><td>Clock I2C #1</td></tr>
<tr><td>6</td><td>GND</td><td>-</td><td>Terra</td></tr>
<tr><td>7</td><td>GPIO09</td><td>PAC.06</td><td>Entrada/saída de uso geral</td></tr>
<tr><td>8</td><td>UART1_TXD</td><td>PR.02</td><td>Transmissão UART #1</td></tr>
<tr><td>9</td><td>GND</td><td>-</td><td>Terra</td></tr>
<tr><td>10</td><td>UART1_RXD</td><td>PR.03</td><td>Recepção UART #1</td></tr>
<tr><td>11</td><td>UART1_RTS</td><td>PR.04</td><td>Solicitação de envio UART #1</td></tr>
<tr><td>12</td><td>I2S0_SCLK</td><td>PH.07</td><td>Clock de áudio I2S #0</td></tr>
<tr><td>13</td><td>SPI1_SCK</td><td>PY.00</td><td>Clock SPI #1</td></tr>
<tr><td>14</td><td>GND</td><td>-</td><td>Terra</td></tr>
<tr><td>15</td><td>GPIO12</td><td>PN.01</td><td>Entrada/saída de uso geral</td></tr>
<tr><td>16</td><td>SPI1_CS1</td><td>PY.04</td><td>Seleção de chip #1 SPI #1</td></tr>
<tr><td>17</td><td>3.3V</td><td>-</td><td>Alimentação principal de 3,3 V</td></tr>
<tr><td>18</td><td>SPI1_CS0</td><td>PY.03</td><td>Seleção de chip #0 SPI #1</td></tr>
<tr><td>19</td><td>SPI0_MOSI</td><td>PZ.05</td><td>Saída do mestre / entrada do escravo SPI #0</td></tr>
<tr><td>20</td><td>GND</td><td>-</td><td>Terra</td></tr>
<tr><td>21</td><td>SPI0_MISO</td><td>PZ.04</td><td>Entrada do mestre / saída do escravo SPI #0</td></tr>
<tr><td>22</td><td>SPI1_MISO</td><td>PY.01</td><td>Entrada do mestre / saída do escravo SPI #1</td></tr>
<tr><td>23</td><td>SPI0_SCK</td><td>PZ.03</td><td>Clock SPI #0</td></tr>
<tr><td>24</td><td>SPI0_CS0</td><td>PZ.06</td><td>Seleção de chip #0 SPI #0</td></tr>
<tr><td>25</td><td>GND</td><td>-</td><td>Terra</td></tr>
<tr><td>26</td><td>SPI0_CS1</td><td>PZ.07</td><td>Seleção de chip #1 SPI #0</td></tr>
<tr><td>27</td><td>ID_I2C_SDA (I2C0_SDA)</td><td>PDD.00</td><td>Dados I2C #0</td></tr>
<tr><td>28</td><td>ID_I2C_SCL (I2C0_SCL)</td><td>PCC.07</td><td>Clock I2C #0</td></tr>
<tr><td>29</td><td>GPIO01</td><td>PQ.05</td><td>Entrada/saída de uso geral</td></tr>
<tr><td>30</td><td>GND</td><td>-</td><td>Terra</td></tr>
<tr><td>31</td><td>GPIO11</td><td>PQ.06</td><td>Entrada/saída de uso geral</td></tr>
<tr><td>32</td><td>GPIO07</td><td>PG.06</td><td>Entrada/saída de uso geral</td></tr>
<tr><td>33</td><td>GPIO13</td><td>PG.00</td><td>Reservado pelo sistema</td></tr>
<tr><td>34</td><td>GND</td><td>-</td><td>Terra</td></tr>
<tr><td>35</td><td>I2S0_LRCK (I2S0_FS)</td><td>PI.02</td><td>Sincronização de quadro de áudio I2S #0</td></tr>
<tr><td>36</td><td>UART1_CTS</td><td>PR.05</td><td>Liberação para envio UART #1</td></tr>
<tr><td>37</td><td>SPI1_MOSI</td><td>PY.02</td><td>Saída do mestre / entrada do escravo SPI #1</td></tr>
<tr><td>38</td><td>I2S0_SDIN (I2S0_DIN)</td><td>PI.01</td><td>Entrada de dados de áudio I2S #0</td></tr>
<tr><td>39</td><td>GND</td><td>-</td><td>Terra</td></tr>
<tr><td>40</td><td>I2S0_SDOUT (I2S0_DOUT)</td><td>PI.00</td><td>Saída de dados de áudio I2S #0</td></tr>
</tbody>
</table>
</div>


### Instruções de uso

Exemplo simples de controle de GPIO
```bash
#install
sudo apt-get install gpiod

# Search for the corresponding number for the pin
sudo gpiofind PH.00
gpiochip0 43

#Set the pin to H, then press Enter to release.
sudo gpioset --mode=wait 0 43=1

#Set the Pin to L, then press Enter to release.
sudo gpioset --mode=wait 0 43=0

#gpio 0_119 Low level maintained for 2 seconds
sudo gpioset --mode=time -s 2 0 119=0

#input
sudo gpioget 0 43
```
**Se quiser configurar um GPIO que não está habilitado por padrão, siga as etapas abaixo:**

Habilite o conector de 40 pinos:
```bash
  sudo /opt/nvidia/jetson-io/jetson-io.py
```

<div align="center">
  <img alt="jetson-io.py main menu listing the 40-pin header configuration options" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/40_1.png"/>
</div>

<div align="center">
  <img alt="Jetson Expansion Header Tool showing the 40-pin header pin map with the configurable options" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/40_2.png"/>

</div>

<div align="center">
  <img alt="function selection list for the 40-pin header with uarta.cts and uarta.rts toggled" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/40_3.png"/>
</div>

Salve e reinicie.

**Configure o GPIO não controlado por meio da configuração de sobreposição:**

**Etapa 1.** Baixe e extraia o [pacote de sobreposição](https://files.seeedstudio.com/wiki/overlay.zip) no seu dispositivo Jetson.
```bash
wget https://files.seeedstudio.com/wiki/overlay.zip
```
**Etapa 2.** Copie build.sh e gpio-overlay.dts para o Jetson.

**Etapa 3.** Edite o arquivo `pio-overlay.dts` e modifique-o para incluir as definições de pinmux dos pinos necessários.
:::info
Para mais detalhes, consulte [configuração de pinmux da série Jetson Orin NX e Orin Nano](https://developer.nvidia.com/downloads/jetson-orin-nx-and-orin-nano-series-pinmux-config-template)
:::

**Etapa 3.**   Habilite a configuração de sobreposição.
```bash
sudo bash ./build.sh
#The following command needs to be executed only once.
sudo /opt/nvidia/jetson-io/config-by-hardware.py -n "seeed gpio config Overlay"
```
**Etapa 4.** Reinicie o dispositivo para que a configuração entre em vigor.
```bash
sudo reboot
```
**Etapa 5.** Agora você pode controlar os pinos recém-modificados com `gpioset`.
```bash
#For example px7
sudo gpioset --mode=wait 0 121=1
```


### Conector de controle e UART de 12 pinos

<div align="center">
  <img alt="12-pin button and LED header with its pin list: PC_LED, UART2, AC OK, SYS_RESET, FORCE_RECOVERY and PWR_BTN" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/12pin2.jpg"/>
</div>

O conector de controle e UART de 12 pinos fornece sinais de controle essenciais e interfaces de comunicação UART para conectar e gerenciar dispositivos externos.

:::note
As funções dos pinos do reComputer Super são semelhantes às do reComputer Classic. Para informações mais detalhadas, consulte [aqui](https://wiki.seeedstudio.com/pt-br/J401_carrierboard_Hardware_Interfaces_Usage/#gpio).
:::

## HDMI

O reComputer Super está equipado com uma porta HDMI 2.1 tipo A, que suporta resolução de 7680x4320. Isso permite a saída de vídeo em ultra-alta definição.

## Perguntas frequentes

**Quantas câmeras as portas CSI podem operar simultaneamente?**
Quatro. A placa disponibiliza quatro portas de câmera MIPI CSI, e o teste nesta página exibe a imagem de uma delas com `nvgstcapture`, alterando `--sensor-id` quando mais de uma câmera está conectada.

**Por que apenas ETH0 apresenta uma interface nativa?**
ETH1 é convertida a partir de PCIe, portanto as duas portas não compartilham o mesmo controlador. Ambas negociam 10/100/1000 Mbps, mas apenas ETH0 vem diretamente do módulo.

**Preciso de uma bateria para o RTC manter a hora?**
Sim. Instale uma bateria tipo moeda CR1225 de 3 V no soquete do RTC com o lado positivo voltado para cima; caso contrário, o relógio perde a hora quando a placa é desligada.

**O módulo 4G responde a comandos AT, mas não há internet.**
Uma resposta `OK` apenas confirma que o módulo está ativo na porta serial. Ative a conexão de dados nas configurações de rede e confirme que o tráfego passa por ela, conforme mostrado na etapa de 4G desta página.

**Qual é a diferença entre os conectores de 40 e 12 pinos?**
O conector de 40 pinos disponibiliza o conjunto padrão de GPIO do Jetson e é configurado por meio de `jetson-io.py`. O conector de 12 pinos é um conector separado de controle e UART para periféricos, que não faz parte do mapa de 40 pinos.

## Recursos relacionados

- [Primeiros passos com o reComputer Super](/pt-br/recomputer_jetson_super_getting_started/)
- [reComputer Super vs. Classic: desempenho de IA em inferência na borda](/pt-br/recomputer_jetson_super_performance/)
- [Instalação da antena do reComputer](/pt-br/recomputer_antenna_installation/)
- [Página do produto reComputer Super J4012](https://www.seeedstudio.com/reComputer-Super-J4012-p-6443.html)
- [Repositório e discussões do wiki-documents](https://github.com/Seeed-Studio/wiki-documents/discussions/69)

## Recursos
- [Manual do usuário e ficha técnica](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_super_user_manual.pdf)
- [Relatório de teste de temperatura](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_Super_Temperature_Test_Report.pdf)
- [Esquema elétrico](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20Super%20J401_v1.0_SCH_PDF_250401.pdf)
- [Arquivo 3D](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20Super%20J401.stp)
- [Documento mecânico-reComputer Super](https://files.seeedstudio.com/products/NVIDIA-Jetson/Mechanical_reComputer_Super.dxf)
- [Documento mecânico-reComputer Super PCBA](https://files.seeedstudio.com/products/NVIDIA-Jetson/Mechanical_reComputer_Super_PCBA.dxf)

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
