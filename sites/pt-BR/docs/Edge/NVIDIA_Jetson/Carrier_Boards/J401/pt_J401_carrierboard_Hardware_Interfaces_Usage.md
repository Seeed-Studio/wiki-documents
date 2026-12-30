---
description: O reComputer J401 expõe as interfaces do Jetson Orin Nano/NX, incluindo Gigabit Ethernet, quatro portas USB 3.2 Type-A, USB 2.0 Type-C, CAN e slots M.2 para SSD e Wi-Fi.
title: Guia de uso das interfaces de hardware do Jetson reComputer J401
tags:
  - Placa carrier J401
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /J401_carrierboard_Hardware_Interfaces_Usage
last_update:
  date: 04/29/2024
  author: Jiahao
createdAt: '2024-05-13'
updatedAt: '2026-04-28'
url: https://wiki.seeedstudio.com/pt-br/J401_carrierboard_Hardware_Interfaces_Usage/
---
## Introdução

A **[placa de expansão reComputer J401](https://www.seeedstudio.com/reComputer-J401-Carrier-Board-for-Jetson-Orin-NX-Orin-Nano-p-5636.html)** é compatível com **NVIDIA Jetson Orin Nano/NX([Orin Nano 4GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-4GB-Module-p-5553.html?___store=retailer)/[Orin Nano 8GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-8GB-Module-p-5551.html)**, **[Orin NX 8GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-8GB-p-5522.html)/[Orin NX 16GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-16GB-p-5523.html))**, oferecendo desempenho excepcional e sendo projetada para lidar facilmente com tarefas exigentes de computação de borda. É a escolha ideal para desenvolver sistemas de automação industrial, criar aplicações avançadas de IA e muito mais.

Ela oferece conectividade de rede com 1 **porta Gigabit Ethernet** para conexões rápidas. Também conta com 4 **portas USB 3.2 Tipo A (10 Gbps)**, 1 **porta USB 2.0 Tipo C** e 1 **conector CAN** para opções versáteis de conectividade. Esta placa de expansão possui 1 slot **M.2 Key M 2280** para SSD (SSD NVMe 2280 de 128 GB incluído) e 1 slot **M.2 Key E** para expansão da conectividade sem fio LTE.

Além disso, a placa oferece suporte a vários periféricos. Ela permite capturar e exibir conteúdo de vídeo de alta qualidade com 2 conectores **MIPI-CSI de 15 pinos** e 1 conector **HDMI 2.1** para conexão de câmeras e monitores. Também inclui um **conector para ventoinha PWM de 5 V**, um **soquete RTC** e um **conector RTC de 2 pinos**.

A placa aceita uma ampla faixa de tensão de entrada de **9 a 19 V CC**, oferecendo flexibilidade para integração em diversas tarefas de computação. Ela opera na faixa de temperatura de -10 °C a 60 °C.

<div align="center"><img width ="1000" src="https://wdcdn.qpic.cn/MTY4ODg1NTkyNTI4NTE1NA_356376_xs4inuEPMdjVeyj__1679475367?w=1200&h=1335" alt="Diagrama de introdução das interfaces do Jetson reComputer J401"/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
<a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-J401-Carrier-Board-for-Jetson-Orin-NX-Orin-Nano-p-5636.html" target="_blank">
<strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
</a></div>

Para mais sugestões de acessórios, consulte a [página de acessórios do reComputer J401](https://www.seeedstudio.com/reComputer-Classic-Optional-Accessories-NVIDIA-Jetson-Orin-Powered-Edge-AI-Box.html?qid=eyJjX3NlYXJjaF9xdWVyeSI6InJlY29tcHUiLCJjX3NlYXJjaF9yZXN1bHRfcG9zIjoxLCJjX3RvdGFsX3Jlc3VsdHMiOjg4LCJjX3NlYXJjaF9yZXN1bHRfdHlwZSI6IlByb2R1Y3QiLCJjX3NlYXJjaF9maWx0ZXJzIjoic3RvcmVDb2RlOltyZXRhaWxlcl0ifQ%3D%3D).

## SODIMM de 260 pinos

A principal função do SODIMM de 260 pinos é conectar sua placa de expansão ao **[NVIDIA Jetson Orin Nano 4GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-4GB-Module-p-5553.html?___store=retailer)/[NVIDIA Jetson Orin Nano 8GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-8GB-Module-p-5551.html)**, **[NVIDIA Jetson Orin NX 8GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-8GB-p-5522.html)/[NVIDIA Jetson Orin NX 16GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-16GB-p-5523.html)**.

### Visão geral da conexão

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/Jetson-connect-J401.gif" alt="Visão geral da conexão Jetson para portas e cabos do reComputer J401"/></div>

:::note
Se a conexão estiver correta, ao conectar o adaptador de energia, o indicador de alimentação acenderá.
:::

## M.2 Key M

M.2 Key M é uma especificação para a disposição física e elétrica de um conector M.2 que oferece suporte à transferência de dados em alta velocidade usando a interface PCIe (Peripheral Component Interconnect Express). Os conectores M.2 Key M são comumente usados para conectar unidades de estado sólido (SSDs) e outras placas de expansão de alto desempenho a uma placa-mãe ou outro dispositivo host. A designação "Key M" refere-se à configuração específica dos pinos e ao encaixe do conector M.2, que determinam o tipo de dispositivo que pode ser conectado a ele.

### Os SSDs compatíveis são os seguintes

- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 128 GB](https://www.seeedstudio.com/M-2-2280-SSD-128GB-p-5332.html)
- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 256 GB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-256GB-p-5333.html)
- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 512 GB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-512GB-p-5334.html)
- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 1 TB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-1TB-p-5767.html)
- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 2 TB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-2TB-p-6265.html)

### Visão geral da conexão

Se quiser remover o SSD incluído e instalar um novo, siga as etapas abaixo.

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-Install-new-ssd.gif" alt="Instalação de um novo SSD no reComputer J401"/></div>

### Uso

Explicaremos como realizar um teste simples de desempenho no SSD conectado.

- **Etapa 1:** Verifique a velocidade de gravação executando o comando abaixo.

```sh
sudo dd if=/dev/zero of=/home/nvidia/test bs=1M count=512 conv=fdatasync
```

- **Etapa 2:** Verifique a velocidade de leitura executando os comandos abaixo. Execute-os após executar o comando de velocidade de gravação acima.

```sh
sudo sh -c "sync && echo 3 > /proc/sys/vm/drop_caches"
sudo dd if=/home/nvidia/test of=/dev/null bs=1M count=512
```

## M.2 Key E

M.2 Key E é uma especificação para a disposição física e elétrica de um conector M.2 que oferece suporte a módulos de comunicação sem fio, como placas Wi-Fi e Bluetooth. A designação "Key E" refere-se à configuração específica dos pinos e ao encaixe do conector M.2, otimizado para dispositivos de rede sem fio. Os conectores M.2 Key E são comumente encontrados em placas-mãe e outros dispositivos que exigem opções de conectividade sem fio. Aqui recomendamos o módulo [Intel Wi-Fi/Bluetooth](https://www.seeedstudio.com/RTL8822CE-Wireless-NIC-Kits-for-Nvidia-Jetson-Orin.html?qid=eyJjX3NlYXJjaF9xdWVyeSI6Ijg4MjIiLCJjX3NlYXJjaF9yZXN1bHRfcG9zIjozLCJjX3RvdGFsX3Jlc3VsdHMiOjQsImNfc2VhcmNoX3Jlc3VsdF90eXBlIjoiUHJvZHVjdCIsImNfc2VhcmNoX2ZpbHRlcnMiOiJzdG9yZUNvZGU6W3JldGFpbGVyXSJ9).

### Visão geral da conexão

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-connect-wifi-model.gif" alt="Conectando um módulo Wi-Fi ao reComputer J401"/></div>

### Uso

Após instalar o módulo Wi-Fi/Bluetooth, você verá o ícone de Wi-Fi/Bluetooth no canto superior direito.

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-wifi-bluetooth-test.gif" alt="Teste da funcionalidade Wi-Fi e Bluetooth no reComputer J401"/></div>

#### Teste de Wi-Fi

```
ifconfig
```

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-wifi-test.png" alt="Resultados de teste ou configuração de Wi-Fi para reComputer J401"/></div>

#### Teste de Bluetooth

```
bluetoothctl
power on   #open bluetooth
agent on   #registe agent
scan on    #search other bluetooths
connect xx:xx:xx:xx #connect target bluetooth
paired-devices #show all paired devices
```

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-bluetooth-test.png" alt="Resultados ou configuração do teste Bluetooth para o reComputer J401"/></div>

## Câmeras CSI

CSI significa interface serial de câmera. É uma especificação que descreve uma interface de comunicação serial para transferir dados de vídeo de sensores de imagem para um processador host. A CSI é comumente usada em dispositivos móveis, câmeras e sistemas embarcados para permitir a transferência rápida e eficiente de dados de imagem e vídeo para processamento e análise.

### As câmeras compatíveis são as seguintes

- Câmeras IMX219

  - [Raspberry Pi Camera V2](https://www.seeedstudio.com/Raspberry-Pi-Camera-Module-V2.html)

  <!-- - [Câmera IMX219-130 de 8 MP com campo de visão de 130°](https://www.seeedstudio.com/IMX219-130-Camera-130-FOV-Applicable-for-Jetson-Nano-p-4606.html)
  - [Câmera IMX219-160 de 8 MP com campo de visão de 160°](https://www.seeedstudio.com/IMX219-160-Camera-160-FOV-Applicable-for-Jetson-Nano-p-4603.html)
  - [Câmera IMX219-200 de 8 MP com campo de visão de 200°](https://www.seeedstudio.com/IMX219-200-Camera-200-FOV-Applicable-for-Jetson-Nano-p-4609.html) -->

  - [Câmera IMX219-77 de 8 MP com campo de visão de 77°](https://www.seeedstudio.com/IMX219-77-Camera-77-FOV-Applicable-for-Jetson-Nano-p-4608.html)
  - [Módulo de câmera CMOS IMX219 com montagem M12/CS](https://www.seeedstudio.com/IMX-219-CMOS-camera-module-M12-and-CS-camera-available-p-5372.html)
  - [Módulo de câmera estéreo 3D IMX219-83 de 8 MP](https://www.seeedstudio.com/IMX219-83-Stereo-Camera-8MP-Binocular-Camera-Module-Depth-Vision-Applicable-for-Jetson-Nano-p-4610.html)
  - [Câmera infravermelha IMX219-77IR de 8 MP para visão noturna com campo de visão de 77°](https://www.seeedstudio.com/IMX219-77IR-Camera-77-FOV-Infrared-Applicable-for-Jetson-Nano-p-4607.html)
  - [Câmera IMX219-160IR de 8 MP com campo de visão de 160°](https://www.seeedstudio.com/IMX219-160IR-Camera160-FOV-Infrared-Applicable-for-Jetson-Nano-p-4602.html)

- Câmeras IMX477

  - [Câmera de alta qualidade Raspberry Pi](https://www.seeedstudio.com/Raspberry-Pi-High-Quality-Cam-p-4463.html)
  - [Câmera HQ Raspberry Pi - montagem M12](https://www.seeedstudio.com/Raspberry-Pi-HQ-Camera-M12-mount-p-5578.html)
  - [Câmera de alta qualidade para Raspberry Pi](https://www.seeedstudio.com/High-Quality-Camera-For-Raspberry-Pi-Compute-Module-Jetson-Nano-p-4729.html)

### Visão geral da conexão

Aqui, os 2 conectores de câmera CSI estão identificados como **CAM0 e CAM1**. Você pode conectar uma câmera a qualquer um dos 2 conectores ou conectar 2 câmeras aos dois conectores ao mesmo tempo.

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/camera-connect-J401.gif" alt="Conectando um módulo de câmera ao reComputer J401"/></div>

### Uso

A imagem padrão `recomputer-orin.conf` já seleciona a sobreposição dupla IMX219. Para selecionar outra configuração de câmera compatível, abra o Jetson-IO e salve a seleção antes de reiniciar. Consulte [Configuração CSI para desenvolvedores](#configuração-CSI-para-desenvolvedores) para obter detalhes sobre o destino e a sobreposição.

```sh
sudo /opt/nvidia/jetson-io/jetson-io.py
```

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-cameral.gif" alt="Saída de uso ou teste da câmera no reComputer J401" /></div>

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
<TabItem value="Method 1" label="Método 1">

Para CAM0 (normalmente ID de sensor Argus 0 quando ambas as câmeras são detectadas)

```sh
nvgstcapture-1.0 --sensor-id=0
```

Para CAM1 (normalmente ID de sensor Argus 1 quando ambas as câmeras são detectadas)

```sh
nvgstcapture-1.0 --sensor-id=1
```

:::note
Se quiser alterar outras configurações da câmera, digite **"nvgstcapture-1.0 --help"** para acessar todas as opções de configuração disponíveis.
:::
</TabItem>

<TabItem value="Method 2" label="Método 2">

Para CAM0 (normalmente ID de sensor Argus 0 quando ambas as câmeras são detectadas)

```sh
gst-launch-1.0 nvarguscamerasrc sensor-id=0 ! 'video/x-raw(memory:NVMM),width=1920, height=1080, framerate=20/1, format=NV12' ! nvvidconv ! xvimagesink
```

Para CAM1 (normalmente ID de sensor Argus 1 quando ambas as câmeras são detectadas)

```sh
gst-launch-1.0 nvarguscamerasrc sensor-id=1 ! 'video/x-raw(memory:NVMM),width=1920, height=1080, framerate=20/1, format=NV12' ! nvvidconv ! xvimagesink
```

:::note
Se quiser alterar outras configurações da câmera, você pode atualizar argumentos como **largura, altura, taxa de quadros, formato**, etc.
:::
</TabItem>
</Tabs>

### Configuração CSI para desenvolvedores

Esta seção descreve o BSP **Seeed JetPack 6.2 / L4T 36.4.3** e seu alvo `recomputer-orin.conf`. Use o código-fonte e os DTBs da mesma versão do BSP instalada no sistema. A placa de expansão Super de quatro câmeras usa um alvo diferente; consulte [Configuração CSI do Super](/pt-br/recomputer_jetson_super_hardware_interfaces_usage#configuração-CSI-para-desenvolvedores).

#### Configuração da placa e arquivos de código-fonte

Os caminhos abaixo são relativos a `Linux_for_Tegra/` no BSP Seeed extraído:

| Item | Arquivo ou configuração |
| --- | --- |
| Alvo de gravação | `recomputer-orin.conf` (nome do alvo: `recomputer-orin`) |
| Exemplo de DTB base, Orin NX 16GB | `kernel/dtb/tegra234-j401-p3768-0000+p3767-0000-recomputer.dtb` |
| Overlay de câmera padrão | `tegra234-p3767-camera-p3768-imx219-dual-seeed.dtbo` em `OVERLAY_DTB_FILE` |
| DTS da placa | `source/hardware/nvidia/t23x/nv-public/nv-platform/tegra234-j401-p3768-0000+p3767-recomputer-common.dts` |
| Código-fonte do overlay de câmera | `source/hardware/nvidia/t23x/nv-public/overlay/tegra234-p3767-camera-p3768-imx219-dual-seeed.dts` |
| Modos de sensor e grafo incluídos | `tegra234-camera-rbpcv2-imx219.dtsi` no mesmo diretório do overlay |

O arquivo `.conf` carrega `p3768-0000-p3767-0000-a0.conf`, seleciona `DTB_FILE` para o SKU do módulo detectado e define `TBCDTB_FILE` como esse DTB. Não use o DTB de exemplo `0000` para todos os módulos. Preserve os overlays de HDMI e de outros componentes do sistema ao substituir a entrada da câmera em `OVERLAY_DTB_FILE`.

#### Mapeamento de conectores, I²C e GPIO

Cada conector de 15 pinos possui **duas vias de dados CSI**. O overlay duplo IMX219 produz este mapeamento após a aplicação de suas inclusões e substituições:

| Conector | Nó do sensor abaixo de `/bus@0/` | Interface CSI / `port-index` | `lane_polarity` | PWDN em `reset-gpios` | Módulo de câmera |
| --- | --- | --- | --- | --- | --- |
| CAM0 | `cam_i2cmux/i2c@0/rbpcv2_imx219_a@10` | `serial_a` / `0` | `"6"` | `&gpio TEGRA234_MAIN_GPIO(H, 6)` | `module0` |
| CAM1 | `cam_i2cmux/i2c@1/rbpcv2_imx219_c@10` | `serial_c` / `2` | Não especificado | `&gpio TEGRA234_MAIN_GPIO(AC, 0)` | `module1` |

Ambos os sensores usam o endereço I²C `0x10`. `cam_i2cmux` é um `i2c-mux-gpio` cujo nó pai é `&cam_i2c` (`/bus@0/i2c@3180000`); sua linha de seleção é `&gpio_aon TEGRA234_AON_GPIO(CC, 3) GPIO_ACTIVE_HIGH`. O multiplexador isola os dois sensores com o mesmo endereço. Seus índices filhos `i2c@0` e `i2c@1` **não são números de adaptadores I²C do Linux**; use as verificações em tempo de execução abaixo para encontrar esses números.

O `sensor-id` do Argus segue a enumeração das câmeras: com ambos os sensores detectados, a ordem de referência dos módulos é CAM0 e depois CAM1. Sensores ausentes podem alterar os índices disponíveis. Os números dos adaptadores I²C do Linux e os números `/dev/videoN` são independentes; nenhum deles determina o ID do Argus.

Os especificadores de reinicialização usam `GPIO_ACTIVE_HIGH` neste BSP. `H,6` e `AC,0` codificam os deslocamentos GPIO da DT 62 e 160. Esses valores são especificadores da árvore de dispositivos relativos ao controlador, **não deslocamentos a serem copiados para `gpioset`**. Inspecione `gpioinfo` e deixe o driver do sensor gerenciar suas linhas de alimentação e reinicialização.

:::note
O DTSI NVIDIA IMX219 incluído descreve inicialmente o primeiro sensor em `serial_b`. O overlay duplo da Seeed altera **todos os seus modos** para `serial_a` e altera o `port-index` do sensor, da entrada NVCSI e do ponto de extremidade VI para `0`. Ler apenas o DTSI incluído resulta no mapeamento incorreto de CAM0. Mantenha `lane_polarity = "6"` em A; não o copie para C, onde a propriedade está ausente nesta referência.
:::

#### Adaptação de um sensor ou alteração da disposição das câmeras

Comece com o overlay completo da Seeed, incluindo seus modos de sensor e grafo de mídia. O BSP também fornece `tegra234-p3767-camera-p3768-imx477-dual-seeed.dts` para a disposição dupla IMX477. Um novo sensor também precisa de um driver de kernel compatível e de temporização correta; alterar apenas `compatible` não é suficiente.

Mantenha estas configurações consistentes:

- **Nó do sensor:** o ramo do multiplexador, `reg` do I²C, `compatible` do driver, sinais de clock, fontes de alimentação e `reset-gpios` devem corresponder ao hardware e ao driver.
- **Cada `modeN`:** `num_lanes = "2"`, o `tegra_sinterface` do conector, a polaridade das vias, o formato de pixel, a resolução, `pix_clk_hz`, o comprimento da linha e os limites de quadro e exposição devem corresponder ao modo do sensor. Preserve as tabelas de modos fornecidas ao usar um sensor já compatível.
- **Grafo de mídia:** conecte a saída do sensor ↔ entrada NVCSI e, em seguida, a saída NVCSI ↔ entrada VI com referências `remote-endpoint` recíprocas. Use o `port-index` da tabela e `bus-width = <2>` nos pontos de extremidade do sensor, da entrada NVCSI e do VI. Os números de canal são índices do grafo: CAM1 é o canal 1, mas usa a porta CSI 2.
- **Enumeração:** a disposição dupla tem `num-channels = <2>` para VI e NVCSI e `tegra-camera-platform/num_csi_lanes = <4>`. Mantenha `modules/moduleN/drivernode0/sysfs-device-tree` apontando para o nó real do sensor; atualize também `devname` se o overlay o fornecer. Desative de forma consistente os nós de sensores não utilizados e suas entradas de grafo e módulo ao criar uma disposição reduzida.

#### Compilar e ativar um overlay de câmera

No computador Ubuntu, instale `device-tree-compiler` e `cpp` se necessário. A partir da **raiz do BSP `Linux_for_Tegra` correspondente**, o procedimento a seguir compila o overlay IMX219 fornecido sem recompilar o kernel:

```bash
L4T_DIR="$PWD"
NV_SRC="$L4T_DIR/source/hardware/nvidia/t23x/nv-public"
CAMERA=tegra234-p3767-camera-p3768-imx219-dual-seeed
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
BASE_DTB="$L4T_DIR/kernel/dtb/tegra234-j401-p3768-0000+p3767-0000-recomputer.dtb"
fdtoverlay -i "$BASE_DTB" -o "$BUILD_DIR/camera-check.dtb" \
  "$BUILD_DIR/$CAMERA.dtbo"
```

Inspecione `camera-check.dtb` com `dtc -I dtb -O dts` ou `fdtget` para verificar o grafo resultante. Uma mesclagem bem-sucedida verifica a estrutura da DT e a resolução de símbolos; ela não valida as conexões elétricas, a temporização do sensor nem a transmissão. O arquivo mesclado serve para verificação no computador e não substitui toda a configuração do BSP na inicialização.

Escolha o método de implantação adequado ao seu fluxo de trabalho:

- **Gravação do BSP:** coloque o DTBO compilado em `Linux_for_Tegra/kernel/dtb/`, substitua o nome do arquivo da câmera em `OVERLAY_DTB_FILE` do `.conf` da placa de expansão e use o procedimento normal de gravação para esse alvo. Editar apenas o `.conf` no computador não altera um dispositivo já gravado.
- **Sistema instalado:** copie o DTBO para `/boot/` no Jetson, faça backup de `/boot/extlinux/extlinux.conf` e selecione a câmera usando o Jetson-IO:

```bash
sudo cp /boot/extlinux/extlinux.conf /boot/extlinux/extlinux.conf.before-csi
sudo /opt/nvidia/jetson-io/config-by-hardware.py -l
sudo /opt/nvidia/jetson-io/jetson-io.py
```

Selecione **Camera IMX219 Dual Seeed** na seção do conector CSI, salve a configuração e reinicie. Selecione a entrada IMX477 correspondente ao usar essa disposição. Para um overlay personalizado, atribua um valor exclusivo a `overlay-name` e mantenha os metadados `compatible` e `jetson-header-name` apropriados para que o Jetson-IO possa detectá-lo. A string `Jetson 24pin CSI Connector` do código-fonte é um metadado do Jetson-IO; os conectores físicos de câmera da placa de expansão têm 15 pinos.

**Verifique a entrada de inicialização ativa.** No BSP de referência, o Jetson-IO grava tanto `FDT` (o DTB correspondente à placa) quanto `OVERLAYS` (os caminhos dos DTBOs selecionados) no mesmo `LABEL` em `/boot/extlinux/extlinux.conf`. Ao configurar isso manualmente, use um `FDT` correspondente explícito nesse rótulo; uma linha `OVERLAYS` isolada pode não ser aplicada. Preserve os overlays existentes `LINUX`, `INITRD`, `APPEND` e os overlays necessários que não sejam de câmera, e mantenha um rótulo de inicialização comprovadamente funcional para recuperação. Apenas copiar um DTBO para `/boot/` não o ativa. Após reiniciar, verifique a árvore ativa conforme indicado abaixo, em vez de confiar no nome do arquivo.

#### Verificar a configuração em execução

Execute estes comandos **no Jetson**. Instale `device-tree-compiler`, `i2c-tools` e `v4l-utils` se estiverem ausentes:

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

Use o link `of_node` do sysfs para mapear um dispositivo I²C ao ramo do multiplexador e ao conector correspondentes. Relacione as entidades de mídia e `/dev/videoN` usando `media-ctl`, em vez de presumir a ordem de detecção. Para o IMX477, inspecione `*-001a` em vez dos caminhos `*-0010` do IMX219.

Com o plugin NVIDIA Argus GStreamer instalado, este teste sem interface gráfica transmite 120 buffers de uma câmera enumerada e exibe os modos de sensor disponíveis:

```bash
gst-launch-1.0 -v nvarguscamerasrc sensor-id=0 num-buffers=120 ! \
  'video/x-raw(memory:NVMM),format=NV12' ! fakesink sync=false
```

Repita com os outros IDs Argus disponíveis e confirme qual câmera física fornece cada fluxo. Selecione a resolução e a taxa de quadros entre os modos informados ao adicionar restrições de formato ou uma configuração `sensor-mode`.

| Sintoma | O que verificar |
| --- | --- |
| Sensor ausente no I²C / falha na detecção | Orientação do cabo com a alimentação desligada, linhas de alimentação, PWDN/reset, barramento pai e seleção do multiplexador e driver correto do sensor. Um sensor mantido em modo de baixo consumo pode não responder a uma varredura I²C; a ausência em `i2cdetect` por si só não comprova uma falha na fiação. |
| Sensor detectado, mas sem dispositivo de vídeo | Nós do sensor/NVCSI/VI habilitados, links recíprocos entre pontos de extremidade, índices de porta e quantidades de pistas correspondentes. |
| Dispositivo de vídeo existe, mas o Argus não consegue abri-lo | Caminhos dos módulos em `tegra-camera-platform`, `devname` quando presente, enumeração das câmeras e `journalctl -u nvargus-daemon -b`. |
| Captura expira ou produz quadros corrompidos | Interface de cada modo, polaridade e quantidade de pistas, clocks e temporização do sensor e integridade do cabo. |
| Configuração antiga das câmeras permanece após a reinicialização | `LABEL` selecionado no extlinux, seus `FDT`/`OVERLAYS` e a árvore de dispositivos em uso. Remova configurações de câmeras conflitantes da configuração de inicialização. |

## RTC

RTC significa relógio de tempo real. É um relógio que acompanha a hora e a data atuais independentemente do relógio principal do sistema. RTCs são comumente usados em computadores, sistemas embarcados e outros dispositivos eletrônicos para manter a hora precisa mesmo quando o dispositivo está desligado. Eles geralmente são alimentados por uma pequena bateria para garantir o funcionamento contínuo e preservar as informações de data e hora durante ciclos de desligamento e religamento.

### Visão geral da conexão

<Tabs>
<TabItem value="Method 1" label="Método 1">

Conecte uma **bateria tipo moeda CR1220 de 3 V** ao soquete RTC na placa, conforme mostrado abaixo. Certifique-se de que o lado **positivo (+)** da bateria esteja voltado para cima.

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-connect-coin-cell-back.gif" alt="Conectando uma bateria tipo moeda ao painel traseiro do reComputer J401"/></div>

</TabItem>

<TabItem value="Method 2" label="Método 2">

Conecte uma **bateria tipo moeda CR2302 de 3 V com conector JST** ao soquete JST de 2 pinos e 1,25 mm na placa, conforme mostrado abaixo:

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-connect-coin-cell.gif" alt="Conectando uma bateria tipo moeda ao reComputer J401"/></div>

</TabItem>
</Tabs>

### Uso

- **Passo 1:** Conecte uma bateria ao RTC conforme descrito acima.

- **Passo 2:** Ligue o reComputer Industrial.

- **Passo 3:** Na área de trabalho do Ubuntu, clique no menu suspenso no canto superior direito, acesse `Settings > Date & Time`, conecte-se a uma rede por meio de um cabo Ethernet e selecione **Automatic Date & Time** para obter a data e a hora automaticamente.

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Industrial/13.png" alt="Etapa de uso 13 para o teste de interface do reComputer J401"/></div>

:::note
Se você não estiver conectado à internet via Ethernet, poderá definir a data e a hora manualmente aqui.
:::

- **Passo 4:** Abra uma janela de terminal e execute o comando abaixo para verificar a hora do relógio de hardware.

```sh
sudo hwclock
```

Você verá uma saída semelhante à mostrada abaixo, que não apresenta a data e a hora corretas.

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-RTC.png" alt="Configuração ou teste do relógio em tempo real no reComputer J401"/></div>

- **Passo 5:** Ajuste a hora do relógio de hardware para a hora atual do relógio do sistema inserindo o comando abaixo.

```sh
sudo hwclock --systohc
```

- **Passo 6:** Remova todos os cabos Ethernet conectados para garantir que a hora não seja obtida da internet e reinicie a placa.

```sh
sudo reboot
```

- **Passo 7:** Verifique a hora do relógio de hardware para confirmar que a data e a hora permanecem corretas mesmo após o dispositivo ter sido desligado.

- **Passo 8:** Crie um novo script de shell usando o editor de texto de sua preferência. Aqui usamos o editor de texto **vi**.

```sh
sudo vi /usr/bin/hwtosys.sh 
```

- **Passo 9:** Entre no **modo de inserção** pressionando **i** e copie e cole o conteúdo a seguir no arquivo.

```sh
#!/bin/bash

sudo hwclock --hctosys
```

- **Passo 10:** Torne o script executável.

```sh
sudo chmod +x /usr/bin/hwtosys.sh 
```

- **Passo 11:** Crie um arquivo systemd.

```sh
sudo nano /lib/systemd/system/hwtosys.service 
```

- **Passo 12:** Adicione o seguinte conteúdo ao arquivo.

```sh
[Unit]
Description=Change system clock from hardware clock

[Service]
ExecStart=/usr/bin/hwtosys.sh

[Install]
WantedBy=multi-user.target
```

- **Passo 13:** Recarregue o daemon do systemctl.

```sh
sudo systemctl daemon-reload 
```

- **Passo 14:** Habilite o serviço recém-criado para iniciar na inicialização e inicie o serviço.

```sh
sudo systemctl enable hwtosys.service
sudo systemctl start hwtosys.service
```

- **Passo 15:** Verifique se o script está ativo e em execução como um serviço systemd.

```sh
sudo systemctl status hwtosys.service
```

- **Passo 16:** Reinicie a placa e você verá que o relógio do sistema está sincronizado com o relógio de hardware.

## Controle do ventilador

O nvfancontrol é um daemon de controle da velocidade do ventilador executado no espaço do usuário. Ele gerencia a velocidade do ventilador com base na tabela de correspondência entre temperatura e velocidade do ventilador no arquivo de configuração do nvfancontrol.

O serviço nvfancontrol possui alguns elementos básicos, incluindo Tmargin, PWM de partida, perfil do ventilador, controle do ventilador e regulador do ventilador. Todos eles podem ser configurados por meio do arquivo de configuração de acordo com as preferências do usuário. Este capítulo explicará cada um deles nas seções a seguir.

:::note
Se quiser alterar o nvfancontrol.conf, certifique-se de ter lido [esta documentação](https://docs.nvidia.com/jetson/archives/r35.4.1/DeveloperGuide/text/SD/PlatformPowerAndPerformance/JetsonOrinNanoSeriesJetsonOrinNxSeriesAndJetsonAgxOrinSeries.html?highlight=fan#fan-profile-control)
:::

### Uso

<Tabs>
<TabItem value="Method 1" label="Método 1">

- **Passo 1:** Pare o serviço systemd nvfancontrol.

```
sudo systemctl stop nvfancontrol
```

- **Passo 2:** Altere o nvfancontrol.conf.

```
vi /etc/nvfancontrol.conf 
```

:::note
Após alterar o nvfancontrol.conf, digite `Ese` e `:q` para sair
:::

- **Passo 3:** Remova o arquivo de status.

```
sudo rm /var/lib/nvfancontrol/status
```

- **Passo 4:** Reinicie o serviço systemd nvfancontrol.

```
sudo systemctl restart nvfancontrol
```

</TabItem>

<TabItem value="Method 2" label="Método 2">

- **Passo 1:**  Entre no modo root.

```
sudo -i
```

- **Passo 2:**  Pare o serviço systemd nvfancontrol.

```
sudo systemctl stop nvfancontrol
```

- **Passo 3:**  Altere o valor de PWM.

```
echo 100 > /sys/devices/platform/pwm-fan/hwmon/hwmon3/pwm1
```

:::note
Quanto maior o valor, maior a velocidade do ventilador. O valor de PWM deve estar entre 0 e 255; talvez **hwmon3** não seja o seu caminho, portanto verifique o caminho correspondente.
:::

- **Passo 4:**  Verifique a rotação em rpm.

```
cat /sys/class/hwmon/hwmon0/rpm
```

</TabItem>
</Tabs>

## GPIO

**Os detalhes do conector de 40 pinos são mostrados abaixo:**

<div class="table-center">
<table style={{textAlign: 'center'}}>
<thead>
<tr>
  <th>Pino do conector</th>
  <th>Nome do pino do módulo</th>
  <th>Pino do módulo</th>
  <th>Nome do pino do SoC</th>
  <th>Uso padrão</th>
  <th>Função alternativa</th>
</tr>
</thead>
  <tbody>
    <tr>
      <td>1</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>Alimentação principal de 3,3 V</td>
      <td>-</td>
    </tr>
    <tr>
      <td>2</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>Alimentação principal de 5,0 V</td>
      <td>-</td>
    </tr>
    <tr>
      <td>3</td>
      <td>I2C1_SDA</td>
      <td>191</td>
      <td>DP_AUX_CH3_N</td>
      <td>Dados I2C nº 1</td>
      <td>-</td>
    </tr>
    <tr>
      <td>4</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>Alimentação principal de 5,0 V</td>
      <td>-</td>
    </tr>
    <tr>
      <td>5</td>
      <td>I2C1_SCL</td>
      <td>189</td>
      <td>DP_AUX_CH3_P</td>
      <td>Clock I2C nº 1</td>
      <td>-</td>
    </tr>
    <tr>
      <td>6</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>Terra</td>
      <td>-</td>
    </tr>
    <tr>
      <td>7</td>
      <td>GPIO09</td>
      <td>211</td>
      <td>AUD_MCLK</td>
      <td>GPIO</td>
      <td>Clock mestre de áudio</td>
    </tr>
    <tr>
      <td>8</td>
      <td>UART1_TXD</td>
      <td>203</td>
      <td>UART1_TX</td>
      <td>Transmissão UART nº 1</td>
      <td>GPIO</td>
    </tr>
    <tr>
      <td>9</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>Terra</td>
      <td>-</td>
    </tr>
    <tr>
      <td>10</td>
      <td>UART1_RXD</td>
      <td>205</td>
      <td>UART1_RX</td>
      <td>Recepção UART nº 1</td>
      <td>GPIO</td>
    </tr>
    <tr>
      <td>11</td>
      <td>UART1_RTS*</td>
      <td>207</td>
      <td>UART1_RTS</td>
      <td>GPIO</td>
      <td>Solicitação de envio UART nº 2</td>
    </tr>
    <tr>
      <td>12</td>
      <td>I2S0_SCLK</td>
      <td>199</td>
      <td>DAP5_SCLK</td>
      <td>GPIO</td>
      <td>Clock de áudio I2S nº 0</td>
    </tr>
    <tr>
      <td>13</td>
      <td>SPI1_SCK</td>
      <td>106</td>
      <td>SPI3_SCK</td>
      <td>GPIO</td>
      <td>Clock de deslocamento SPI nº 1</td>
    </tr>
    <tr>
      <td>14</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>Terra</td>
      <td>-</td>
    </tr>
    <tr>
      <td>15</td>
      <td>GPIO12</td>
      <td>218</td>
      <td>TOUCH_CLK</td>
      <td>GPIO</td>
      <td>-</td>
    </tr>
    <tr>
      <td>16</td>
      <td>SPI1_CSI1*</td>
      <td>112</td>
      <td>SPI3_CS1</td>
      <td>GPIO</td>
      <td>Seleção de chip nº 1 do SPI nº 1</td>
    </tr>
    <tr>
      <td>17</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>GPIO</td>
      <td>-</td>
    </tr>
    <tr>
      <td>18</td>
      <td>SPI1_CSI0*</td>
      <td>110</td>
      <td>SPI3_CS0</td>
      <td>GPIO</td>
      <td>Seleção de chip #0 do SPI #0</td>
    </tr>
    <tr>
      <td>19</td>
      <td>SPI0_MOSI</td>
      <td>89</td>
      <td>SPI1_MOSI</td>
      <td>GPIO</td>
      <td>Saída do mestre/entrada do escravo do SPI #0</td>
    </tr>
    <tr>
      <td>20</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>Terra</td>
      <td>-</td>
    </tr>
    <tr>
      <td>21</td>
      <td>SPI0_MISO</td>
      <td>93</td>
      <td>SPI1_MISO</td>
      <td>GPIO</td>
      <td>Entrada do mestre/saída do escravo do SPI #0</td>
    </tr>
    <tr>
      <td>22</td>
      <td>SPI1_MISO</td>
      <td>108</td>
      <td>SPI3_MISO</td>
      <td>GPIO</td>
      <td>Entrada do mestre/saída do escravo do SPI #1</td>
    </tr>
    <tr>
      <td>23</td>
      <td>SPI0_SCK</td>
      <td>91</td>
      <td>SPI1_SCK</td>
      <td>GPIO</td>
      <td>Clock de deslocamento do SPI #0</td>
    </tr>
    <tr>
      <td>24</td>
      <td>SPI0_CS0*</td>
      <td>95</td>
      <td>SPI1_CS0</td>
      <td>GPIO</td>
      <td>Seleção de chip #0 do SPI #0</td>
    </tr>
    <tr>
      <td>25</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>Terra</td>
      <td>-</td>
    </tr>
    <tr>
      <td>26</td>
      <td>SPI0_CS1*</td>
      <td>97</td>
      <td>SPI1_CS1</td>
      <td>GPIO</td>
      <td>Seleção de chip #1 do SPI #0</td>
    </tr>
    <tr>
      <td>27</td>
      <td>I2C0_SDA</td>
      <td>187</td>
      <td>GEN2_I2C_SDA</td>
      <td>Dados do I2C #0</td>
      <td>GPIO</td>
    </tr>
    <tr>
      <td>28</td>
      <td>I2C0_SCL</td>
      <td>185</td>
      <td>GEN2_I2C_SCL</td>
      <td>Clock do I2C #0</td>
      <td>GPIO</td>
    </tr>
    <tr>
      <td>29</td>
      <td>GPIO01</td>
      <td>118</td>
      <td>SOC_GPIO41</td>
      <td>GPIO</td>
      <td>Clock de uso geral #0</td>
    </tr>
    <tr>
      <td>30</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>Terra</td>
      <td>-</td>
    </tr>
    <tr>
      <td>31</td>
      <td>GPIO11</td>
      <td>216</td>
      <td>SOC_GPIO42</td>
      <td>GPIO</td>
      <td>Clock de uso geral #1</td>
    </tr>
    <tr>
      <td>32</td>
      <td>GPIO07</td>
      <td>206</td>
      <td>SOC_GPIO44</td>
      <td>GPIO</td>
      <td>PWM</td>
    </tr>
    <tr>
      <td>33</td>
      <td>GPIO13</td>
      <td>228</td>
      <td>SOC_GPIO54</td>
      <td>GPIO</td>
      <td>PWM</td>
    </tr>
    <tr>
      <td>34</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>Terra</td>
      <td>-</td>
    </tr>
    <tr>
      <td>35</td>
      <td>I2S0_FS</td>
      <td>197</td>
      <td>DAP5_FS</td>
      <td>GPIO</td>
      <td>Seleção de campo do áudio I2S #0</td>
    </tr>
    <tr>
      <td>36</td>
      <td>UART1_CTS*</td>
      <td>209</td>
      <td>UART1_CTS</td>
      <td>GPIO</td>
      <td>Liberação para envio do UART #1</td>
    </tr>
    <tr>
      <td>37</td>
      <td>SPI1_MOSI</td>
      <td>104</td>
      <td>SPI3_MOSI</td>
      <td>GPIO</td>
      <td>Saída do mestre/entrada do escravo do SPI #1</td>
    </tr>
    <tr>
      <td>38</td>
      <td>I2S0_DIN</td>
      <td>195</td>
      <td>DAP5_DIN</td>
      <td>GPIO</td>
      <td>Entrada de dados do áudio I2S #0</td>
    </tr>
    <tr>
      <td>39</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>Terra</td>
      <td>-</td>
    </tr>
    <tr>
      <td>40</td>
      <td>I2S0_DOUT</td>
      <td>193</td>
      <td>DAP5_DOUT</td>
      <td>GPIO</td>
      <td>Saída de dados do áudio I2S #0</td>
    </tr>
  </tbody>
</table>
</div>

### UART

UART significa receptor/transmissor assíncrono universal. É um protocolo de comunicação usado para comunicação serial entre dois dispositivos. A comunicação UART envolve dois pinos: um para transmitir dados (TX) e outro para receber dados (RX). Ela é assíncrona, ou seja, os dados são transmitidos sem um sinal de clock compartilhado entre os dispositivos. UART é comumente usado em diversas aplicações, como microcontroladores, sensores e comunicação entre diferentes dispositivos eletrônicos.

#### Visão geral da conexão

A interface UART usa os pinos abaixo, ou você pode usar outra interface UART no J401:

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>Pino do conector</th>
      <th>Nome do pino do módulo</th>
      <th>Pino do módulo</th>
      <th>Nome do pino do SoC</th>
      <th>Uso padrão</th>
      <th>Função alternativa</th>
    </tr>
  </thead>
  <tbody>
<tr>
      <td>6</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>Terra</td>
      <td>-</td>
    </tr>
    <tr>
      <td>8</td>
      <td>UART1_TXD</td>
      <td>203</td>
      <td>UART1_TX</td>
      <td>Transmissão do UART #1</td>
      <td>GPIO</td>
    </tr>
    <tr>
      <td>10</td>
      <td>UART1_RXD</td>
      <td>205</td>
      <td>UART1_RX</td>
      <td>Recepção do UART #1</td>
      <td>GPIO</td>
    </tr>
  </tbody>
</table>
</div>
Conecte o J401 ao conversor USB para TTL via UART conforme abaixo:

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>Pino do conector J401</th>
      <th> Uso</th>
      <th>Conversor USB para TTL</th>
      <th>Uso</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>6</td>
      <td>Terra</td>
      <td>GND</td>
      <td>Terra</td>
    </tr>
    <tr>
      <td>8</td>
      <td>UART1_TXD</td>
      <td>U_RX</td>
      <td>UART_RX</td>
    </tr>
    <tr>
      <td>10</td>
      <td>UART1_RXD</td>
      <td>U_TX</td>
      <td>UART_TX</td>
    </tr>
  </tbody>
</table>
</div>

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-UART-connect.gif" alt="Configuração da conexão UART para reComputer J401"/></div>

#### Uso

- **Passo 1:** Instale o [PuTTy](https://www.chiark.greenend.org.uk/~sgtatham/putty/latest.html) no seu notebook com Windows e configure o PuTTy conforme abaixo:

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-windows-uart-set.png" alt="Configurações do terminal UART do Windows para reComputer J401"/></div>

- **Passo 2:** Instale o PuTTy no Jetson, abra o terminal (ALT+Ctrl+T) e digite o seguinte comando.

```
sudo apt install putty
```

- **Passo 3:** Use o PuTTy no Windows para enviar 'olá linux' ao Jetson e use o PuTTy no Jetson para enviar 'olá windows' ao Windows.

:::note
Certifique-se de que a taxa de transmissão esteja definida como 115200.
:::

O resultado é mostrado abaixo:

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-uart-result.gif" alt="Resultado da comunicação UART no reComputer J401"/></div>

### I2C

I2C significa circuito interintegrado. É um protocolo de comunicação serial amplamente utilizado que permite a comunicação entre vários circuitos integrados em um sistema. O I2C usa duas linhas bidirecionais: uma para dados (SDA) e outra para clock (SCL). Os dispositivos conectados a um barramento I2C podem atuar como mestre ou escravo, permitindo que vários dispositivos se comuniquem entre si. O I2C é popular por sua simplicidade, flexibilidade e capacidade de conectar diversos dispositivos, como sensores, chips de memória e outros periféricos em sistemas embarcados e dispositivos eletrônicos.

#### Visão geral da conexão

A interface I2C usa os pinos abaixo, ou você pode usar outra interface I2C no J401:

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>Pino do conector</th>
      <th>Nome do pino do módulo</th>
      <th>Pino do módulo</th>
      <th>Nome do pino do SoC</th>
      <th>Uso padrão</th>
      <th>Função alternativa</th>
    </tr>
  </thead>
    <tr>
      <td>2</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>Alimentação principal de 5,0 V</td>
      <td>-</td>
    </tr>
    <tr>
      <td>3</td>
      <td>I2C1_SDA</td>
      <td>191</td>
      <td>DP_AUX_CH3_N</td>
      <td>Dados do I2C #1</td>
      <td>-</td>
    </tr>
    <tr>
      <td>5</td>
      <td>I2C1_SCL</td>
      <td>189</td>
      <td>DP_AUX_CH3_P</td>
      <td>Clock do I2C #1</td>
      <td>-</td>
    </tr>
    <tr>
      <td>6</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>Terra</td>
      <td>-</td>
    </tr>
    </table>
</div>

Conecte o J401 ao [acelerômetro digital Grove de 3 eixos](https://www.seeedstudio.com/Grove-3-Axis-Digital-Accelerometer-1-5g.html) via I2C conforme abaixo:

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>J401</th>
      <th>Uso</th>
      <th>Acelerômetro digital Grove de 3 eixos</th>
      <th>Uso</th>
    </tr>
  </thead>
    <tr>
      <td>2</td>
      <td>Alimentação de 5 V</td>
      <td>Vcc</td>
      <td>-</td>
    </tr>
    <tr>
      <td>3</td>
      <td>I2C1_SDA</td>
      <td>SDA</td>
      <td>I2C_SDA</td>
    </tr>
    <tr>
      <td>5</td>
      <td>I2C1_SCL</td>
      <td>SCL</td>
      <td>I2C_SCL</td>
    </tr>
        <tr>
      <td>6</td>
      <td>Terra</td>
      <td>GND</td>
      <td>Terra</td>
    </tr>
</table>
</div>

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-I2C-connect.gif" alt="Configuração de conexão I2C para reComputer J401"/></div>

#### Teste

Abra o terminal (ALT+Ctrl+T) e digite o seguinte comando:

```
i2cdetect -y -r 7
```

:::note
Seu canal pode ser diferente do meu no comando: ```i2cdetect -y -r x```.
:::

Você verá o resultado abaixo: antes da conexão ao I2C, nenhum dispositivo I2C foi detectado no canal 7, mas depois um dispositivo I2C com o endereço 0x19 foi detectado.

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-I2C-test.png" alt="Saída do comando de teste I2C para reComputer J401"/></div>

:::info
Se quiser usar pinos de E/S de uso geral para controle lógico, consulte [esta wiki](/pt-br/reComputer_Jetson_GPIO).
:::


## CAN

A série reComputer J401 oferece uma interface CAN na qual o sinal CAN é emitido diretamente pelo SOM em níveis TTL/CMOS, sendo um sinal diferencial não padronizado que exige um transceptor CAN externo para conexão a um barramento CAN padrão; ela oferece suporte a formatos de quadro CAN FD, permitindo maior comprimento de dados e taxas de transmissão mais altas, o que a torna adequada para automação industrial, robótica, prototipagem automotiva e outras aplicações que exigem comunicação confiável em tempo real.


#### Visão geral da conexão

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/can.jpg" alt="Visão geral da conexão da interface CAN para reComputer J401"/></div>


#### Uso

**Passo 1.** Configure e abra can0:

```bash
sudo ip link set can0 down
sudo ip link set can0 type can bitrate 500000
sudo ip link set can0 up
```

**Passo 2.** Teste de comunicação. Abra um terminal para receber sinais.
```bash
candump can0
```
**Passo 3.** Abra outro terminal para enviar o sinal.
```bash
cansend can0 123#abcdabcd
```

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/can.png" alt="Uso ou teste da interface CAN no reComputer J401"/></div>

#### CAN FD

**Passo 1.** Configure e abra can0:
```bash
# Install can-utils Tools 
sudo apt update && sudo apt install can-utils -y

# Enable CAN0 interface (FD mode, 5Mbps data segment rate) 
sudo ip link set can0 up type can bitrate 500000 dbitrate 2000000 fd on
```

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/can_fd1.png" alt="Ativação do CAN0 no modo FD com taxa de segmento de dados de 5Mbps"/></div>

**Passo 2.** Abra outro terminal para enviar o sinal.
```bash
cansend can0 123#1122334455667788
```

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/can_fd2.png" alt="Verificação do modo FD do CAN0 com taxa de segmento de dados de 5Mbps"/></div>

## Suporte técnico e discussão sobre produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
