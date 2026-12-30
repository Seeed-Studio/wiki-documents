---
description: Este wiki apresenta os recursos, as especificações e a visão geral do hardware do Seeed AGX Orin Dev Kit (reComputer Classic J501), como gravar imagens de sistema JetPack 7.2 ou 6.2.2 e como usar interfaces como M.2 Key M/E, Ethernet 10GbE, USB, o conector de expansão de 40 pinos (GPIO/I2C/SPI/UART/CAN/PWM), câmera, áudio, PCIe e RTC, ajudando você a começar rapidamente o desenvolvimento de IA na borda e IA incorporada com base no Jetson AGX Orin.
title: Primeiros passos com o reComputer Classic J501
tags:
  - reComputer Classic J501
  - Seeed AGX Orin Dev Kit
  - Gravação do JetPack
  - Uso das interfaces
  - Jetson AGX Orin
  - IA incorporada
image: https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/100006184-gallery_img_1.jpg
slug: /ai_robotics_seeed_agx_orin_dev_kit_getting_started
sku: 100003716,100006184
last_update:
  date: 12/01/2026
  author: Zuhao
createdAt: '2026-05-26'
updatedAt: '2026-12-01'
url: https://wiki.seeedstudio.com/pt-br/ai_robotics_seeed_agx_orin_dev_kit_getting_started/
---

# Gravação do JetPack e uso das interfaces | reComputer Classic J501

O reComputer Classic J501 é um computador compacto de alto desempenho para IA na borda, baseado no módulo NVIDIA® Jetson AGX Orin™ (32GB/64GB), que oferece até 241 TOPS no J5011 (32GB, modo Super do JetPack 7.2) e 275 TOPS no J5012 (64GB), como substituto direto do NVIDIA Jetson AGX Orin Developer Kit. Ele conta com 1 porta Ethernet 10GbE, 4 portas USB 3.2 Type-A, slots M.2 Key M (NVMe Gen4) e Key E (WiFi/BT), um slot de expansão PCIe, um conector de expansão de 40 pinos e expansão para câmera MIPI CSI de 8 vias, oferecendo recursos de inferência na borda para cargas de trabalho como implantação de modelos de grande porte, navegação por visão e linguagem (VLN) e ação por visão e linguagem (VLA).

O produto oferece suporte ao JetPack 7.2 (compatível com JetPack 6.2), à gravação do BSP oficial da NVIDIA e a atualizações do sistema via `sudo apt upgrade`, além de ser compatível com conjuntos de ferramentas e frameworks como CUDA, TensorRT, DeepStream, Isaac ROS, PyTorch e ROS 2/1, acelerando o desenvolvimento de sistemas de IA na borda, como robôs autônomos, visão inteligente e fusão de múltiplos sensores.

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/100006184-gallery_img_1.jpg" alt="Visão geral do reComputer J501 para flash do JetPack e uso das interfaces"/>
</div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Classic-J5011-p-6880.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Adquira o J5011 (32GB) agora 🖱</font></span></strong>
    </a>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Classic-J5012-p-6881.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Adquira o J5012 (64GB) agora 🖱</font></span></strong>
    </a>
</div>

## Principais recursos

- **IA de alto desempenho**: Equipado com o módulo Jetson AGX Orin de 32/64GB, GPU com arquitetura Ampere + NVDLA v2.0, até 241 TOPS no J5011 com o modo Super do JetPack 7.2 ou 275 TOPS no J5012 (INT8), voltado à implantação de modelos de linguagem de grande porte e a aplicações de IA incorporada
- **Totalmente compatível com o ecossistema NVIDIA Jetson**: Oferece suporte à gravação do BSP oficial da NVIDIA, a atualizações do sistema com `sudo apt upgrade` e à configuração do ambiente via SDK Manager; CUDA / TensorRT / DeepStream funcionam imediatamente
- **Ampla conectividade**: M.2 Key M (NVMe Gen4) + M.2 Key E (WiFi/BT); 1× 10GbE; 4× USB 3.2 Type-A; 2× USB Type-C (alimentação / recuperação)
- **Expansão completa**: Slot PCIe (x8 elétrico); conector de 40 pinos (I2C, I2S, SPI, UART, GPIO, CAN, PWM); 8 conectores BTB para câmeras CSI
- **Pronto para robótica**: Oferece suporte a ROS 2/1 e Isaac ROS; CAN0/CAN1 nativos; otimizado para cenários de AMR e automação
- **Design fácil de usar**: Adaptador de 19V + entrada CC de ampla faixa de 9–20V; temperatura de operação de 0~40°C; inicialização automática (coloque os pinos 5-6 do conector de automação em curto)

## Especificações

### Sistema em módulo Jetson AGX Orin

| Item          | reComputer Classic J501 (32G / J5011)                 | reComputer Classic J501 (64G / J5012)                  |
| ------------- | ----------------------------------------------------- | ------------------------------------------------------ |
| Módulo        | NVIDIA Jetson AGX Orin 32GB                           | NVIDIA Jetson AGX Orin 64GB                            |
| Desempenho de IA | 241 TOPS (INT8, modo Super)                                      | 275 TOPS (INT8)                                        |
| GPU           | NVIDIA Ampere de 1792 núcleos, 56 núcleos Tensor              | NVIDIA Ampere de 2048 núcleos, 64 núcleos Tensor               |
| CPU           | Arm Cortex-A78AE de 8 núcleos, 2MB L2 + 4MB L3              | Arm Cortex-A78AE de 12 núcleos, 3MB L2 + 6MB L3              |
| Memória        | 32GB LPDDR5 de 256 bits a 204.8 GB/s                      | 64GB LPDDR5 de 256 bits a 204.8 GB/s                       |
| Codificação de vídeo (H.265) | 1×4K60 \| 3×4K30 \| 6×1080p60 \| 12×1080p30    | 2×4K60 \| 4×4K30 \| 8×1080p60 \| 16×1080p30            |
| Decodificação de vídeo (H.265) | 1×8K30 \| 2×4K60 \| 4×4K30 \| 9×1080p60 \| 18×1080p30 | 1×8K30 \| 3×4K60 \| 7×4K30 \| 11×1080p60 \| 22×1080p30 |
| Acelerador de DL / visão | 2× NVDLA v2.0 / PVA v2.0                      | 2× NVDLA v2.0 / PVA v2.0                               |
| Armazenamento integrado | 64GB eMMC 5.1                                       | 64GB eMMC 5.1                                          |
| Potência         | 15W – 60W (modo Super)                                             | 15W – 60W                                              |

:::note
Os valores do J5011 acima se aplicam ao **modo Super do JetPack 7.2**, usando um BSP com suporte ao modo Super e o perfil de energia correspondente. O valor de 241 TOPS corresponde ao desempenho máximo em INT8 esparso. A faixa de 15–60 W descreve o **limite de potência do módulo**; a placa de suporte e os periféricos aumentam o consumo total do sistema. Consulte as [especificações do produto J5011](https://www.seeedstudio.com/reComputer-Classic-J5011-p-6880.html) e a [documentação da NVIDIA sobre modos de energia e TDP do módulo](https://docs.nvidia.com/jetson/archives/r39.2/DeveloperGuide/SD/PlatformPowerAndPerformance/JetsonOrinNanoSeriesJetsonOrinNxSeriesAndJetsonAgxOrinSeries.html).
:::

### Especificações da placa de suporte

| Item       | Especificação                                                                                       |
| ---------- | --------------------------------------------------------------------------------------------------- |
| Dimensões | 110mm × 110mm × 73mm                                                                                |
| Tela    | 1× DP (cabo DP→HDMI incluído)                                                                      |
| Rede | 1× RJ45 10GbE (J17)                                                                                 |
| M.2        | 1× M.2 Key M (J4, NVMe 2280, Gen4, SSD de 128G incluído); 1× M.2 Key E (J5, 2230 WiFi/BT, módulo incluído) |
| USB        | 4× USB 3.2 Type-A (J24/J33); 1× USB 3.0 Type-C (alimentação); 1× USB 3.0 Type-C (recuperação); 1× Micro USB (J26, depuração) |
| PCIe       | 1× slot PCIe (J6, bloco UPHY 1 ×8, controlador #5)                                                    |
| E/S de expansão | Conector de 40 pinos (J30: I2C, I2S, SPI, UART, GPIO, CAN, PWM)                                          |
| Câmera     | Conector BTB para câmera (J509, CSI0–CSI7, 8×2 vias)                                                    |
| Ventoinha        | 1× conector de 4 pinos para ventoinha PWM de 5V (J9, PWM + TACH)                                                      |
| Botão / LED | 1× recuperação + 1× reinicialização + 1× alimentação; 1× LED verde PWR/ACT                                             |
| RTC        | 1× conector RTC de 2 pinos (J13)                                                                           |
| Outros     | Conector do painel de áudio (J511); conector de automação (J42); conector JTAG (J502)                              |
| Entrada de alimentação | Conector CC, 9–20V CC (adaptador de 19V incluído)                                                           |
| Software   | JetPack 7.2 (compatível com JetPack 6.2)                                                           |
| Temperatura de operação | 0~40°C                                                                                   |

## Visão geral do hardware

**Vista lateral 1** — Botões / Alimentação / Rede / Tela:

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/hardware_side_view_1.png" alt="Vista lateral do hardware do reComputer J501 com portas e conectores"/>
</div>

1. Botão de alimentação  2. Botão de recuperação  3. Botão de reinicialização  4. LED - alimentação/ACT  5. USB Type-C - alimentação  6. CC 5525 9~20V (conector de alimentação CC)  7. 10 GbE (porta Ethernet de 10 Gigabit)  8. USB Type-A × 2  9. Porta DisplayPort

**Vista lateral 2** — Interfaces de expansão:

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/hardware_side_view_2.png" alt="Vista lateral alternativa do reComputer J501 mostrando portas e pontos de montagem"/>
</div>

1. Expansão PCIe x16  2. USB Type-C para gravação  3. Conector de 40 pinos (conector de expansão de 40 pinos)  4. USB 3.2 Type-A × 2

**Vista inferior** — Interfaces internas da placa de suporte:

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/hardware_bottom_view.png" alt="Vista inferior do reComputer J501 mostrando as aberturas de ventilação do dissipador e os furos de montagem"/>
</div>

1. Conector de automação (J42)  2. Conector da bateria RTC (J13)  3. Conector JTAG (J502)  4. M.2 Key E (módulo WiFi/BT incluído)  5. Conector de áudio (J511)  6. Conector de câmera (J509)  7. M.2 Key M (SSD de 128G incluído)

## 📦 Gravação do sistema operacional JetPack

### Módulos compatíveis

- [Módulo NVIDIA® Jetson AGX Orin™ de 64GB](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Orin-Module-64GB-p-5957.html)
- [Módulo NVIDIA® Jetson AGX Orin™ de 32GB](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Orin-Module-32GB-p-5956.html)

### Pré-requisitos

- Computador host com Ubuntu
- reComputer Classic J501
- Cabo USB Type-C para transmissão de dados
- Adaptador de alimentação de 19V

:::info

Recomendamos usar computadores host físicos com Ubuntu em vez de máquinas virtuais.
Consulte a tabela abaixo para preparar o computador host.

<table style={{textAlign: 'center'}}>
  <tbody>
    <tr>
        <td rowspan="2"> Versão do JetPack </td>
        <td class="dbon" colspan="3"> Versão do Ubuntu (computador host) </td>
    </tr>
    <tr>
        <td> 20.04 </td>
        <td> 22.04 </td>
        <td> 24.04 </td>
    </tr>
    <tr>
        <td> JetPack 7.2 </td>
        <td> ✅ </td>
        <td> ✅ </td>
        <td> ✅ </td>
    </tr>
    <tr>
        <td> JetPack 6.2.2 </td>
        <td> ✅ </td>
        <td> ✅ </td>
        <td> — </td>
    </tr>
  </tbody>
</table>

<p><strong>Observação:</strong> Para o JetPack 7.2, o Ubuntu 24.04 é compatível apenas com a gravação e a instalação de componentes no dispositivo de destino. Use o Ubuntu 20.04 ou 22.04 se precisar de componentes de desenvolvimento no host.</p>

:::

### Preparação da imagem do JetPack

Aqui, precisamos baixar para o computador Ubuntu a imagem do sistema correspondente ao módulo Jetson que estamos usando:

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>Versão do JetPack</th>
      <th>Módulo Jetson</th>
      <th>Link para download</th>
      <th>SHA256</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowSpan={2}>7.2</td>
      <td>AGX Orin 64GB</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQBO6K-vbZtNQrhyL3ZfEJH2AUCoIRVNqDCcmA9QsbABiJA">Baixar</a></td>
      <td>07bb83b8b0fced67a71126ada26076a0<br />76bdefee394d0647429ef9c15bab0f6b</td>
    </tr>
    <tr>
      <td>AGX Orin 32GB</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQCQ4t5XnL9sS7StIWTe2d08AQy2N6Su32eg5pZ3IrvfFBs">Baixar</a></td>
      <td>55e2acfbec97313dbacb04c80c668442<br />2e169c1e5299228d424f8807bd7be4bd</td>
    </tr>
    <tr>
      <td rowSpan={2}>6.2.2</td>
      <td>AGX Orin 64GB (J5012)</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQBGLAbtol-5Tabv8UHZ115dAdM4GiHvKgHWH0_8wzV3DfY">Baixar</a></td>
      <td>Não fornecido</td>
    </tr>
    <tr>
      <td>AGX Orin 32GB (J5011)</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQB38PmJccA9QIwcmEPXLMm-AZNBKqdpwBOXBTW44fJv9Ls">Baixar</a></td>
      <td>Não fornecido</td>
    </tr>
  </tbody>
</table>
</div>

:::note
O Classic J501 **não possui uma interface GMSL**. O exemplo de gravação neste artigo é baseado na versão de **64GB**. O nome do arquivo de imagem segue o formato `mfi_seeed-agx-orin-64g-<JetPack version>-<L4T version>-<date>.tar.gz` e, após a extração, você obtém um diretório com o mesmo nome (o exemplo abaixo usa `mfi_seeed-agx-orin-64g-7.2.0-39.2.0-2026-08-04`; consulte o nome do arquivo efetivamente baixado).
:::

:::danger
Os arquivos de imagem do JetPack são grandes e podem levar cerca de 60 minutos para baixar. Aguarde a conclusão do download.
:::

:::info
Para verificar a integridade do firmware baixado, você pode comparar o valor do hash SHA256.

Os valores SHA256 das imagens do JetPack 6.2.2 não foram fornecidos.

Em um computador host com Ubuntu, abra o terminal e execute o comando `sha256sum <File>` para obter o valor do hash SHA256 do arquivo baixado. Se o hash resultante corresponder ao hash SHA256 fornecido na wiki, isso confirma que o firmware baixado está completo e intacto.

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/flash_sha256sum.png" alt="Saída do terminal verificando a imagem do JetPack com o checksum sha256sum"/>
</div>
:::

⚙️ **Todos os arquivos `.dts` e outros códigos-fonte das placas de expansão SEEED Jetson podem ser baixados em** [Linux_for_Tegra](https://github.com/Seeed-Studio/Linux_for_Tegra)

### Entrando no modo de recuperação forçada

<details>

<summary> Instruções passo a passo </summary>

Antes de prosseguir com as etapas de instalação, precisamos garantir que a placa esteja no modo de recuperação forçada.

📌 Localização dos principais componentes de hardware (consulte também "Visão geral do hardware" neste artigo):

| Componente           | Localização                                               | Descrição                                                                  |
| ------------------- | ------------------------------------------------------ | ---------------------------------------------------------------------------- |
| Botão de recuperação     | Vista lateral 1, indicação nº 2                                  | 1× botão de recuperação na placa de expansão (no mesmo lado dos botões de alimentação e reinicialização)       |
| Porta USB-C de recuperação | Vista lateral 2, indicação nº 2 (USB Type-C para gravação)        | Porta USB Type-C dedicada à gravação de firmware, identificada como 1× USB 3.0 Type-C (recuperação) na ficha técnica, usada para gravação |
| Outras portas USB     | Type-C (alimentação) / Micro-B (depuração) / 4× USB 3.2 Type-A   | **Não conecte à porta errada em vez da porta de recuperação**                                |

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/hardware_recovery_button.png" alt="Localização do botão de recuperação do reComputer J501 para o modo de recuperação forçada"/>
</div>

**Etapa 1.** Conecte a porta **USB Type-C para gravação** da placa de expansão (vista lateral 2, indicação nº 2) ao PC host com Ubuntu usando um cabo de dados USB Type-C.

**Etapa 2.** Pressione o botão de recuperação (vista lateral 1, indicação nº 2) e mantenha-o pressionado.

**Etapa 3.** Conecte a fonte de alimentação (DC 5525, adaptador de 9–20V / 19V).

**Etapa 4.** Solte o botão de recuperação.

**Etapa 5.** No PC host com Linux, abra uma janela do terminal e digite o comando `lsusb`. Se o resultado contiver uma das saídas a seguir, de acordo com o SoM Jetson utilizado, a placa estará no modo de recuperação forçada.

- Para AGX Orin 64GB: **0955:7023 NVidia Corp**
- Para AGX Orin 32GB: **0955:7223 NVidia Corp**

A imagem abaixo é um exemplo para o AGX Orin 64GB:

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/flash_lsusb_recovery.png" alt="saída do lsusb mostrando o dispositivo de recuperação Jetson antes do flash"/>
</div>

</details>

### Gravando no Jetson

**Etapa 1:** Extraia o arquivo de imagem baixado (usando a versão de 64GB como exemplo):

```bash
cd <path-to-image>
sudo tar xpf mfi_xxxx.tar.gz
# For JetPack 7.2 example: sudo tar xpf mfi_seeed-agx-orin-64g-7.2.0-39.2.0-2026-08-04.tar.gz
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/flash_extract_image.png" alt="Comando de terminal extraindo o arquivo tar.gz da imagem JetPack"/>
</div>

**Etapa 2:** Execute o comando a seguir para gravar o sistema JetPack no SSD NVMe:

```bash
cd mfi_xxxx
# For example: cd mfi_seeed-agx-orin-64g-7.2.0-39.2.0-2026-08-04
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --massflash 1 --network usb0 --showlogs
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/flash_start.png" alt="Comando cd no terminal entrando no diretório de flash do JetPack"/>
</div>

Se o processo de gravação for bem-sucedido, você verá a seguinte saída (`Successfully flashed the QSPI` / `Successfully flashed the eMMC` / `Flashing success`):

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/flash_success.png" alt="Saída do terminal mostrando que a gravação do JetPack foi concluída com sucesso"/>
</div>

:::note
O comando de gravação pode levar de 2 a 10 minutos para ser executado.
:::

**Etapa 3:** Conecte um monitor usando um cabo DP (ou o cabo DP→HDMI incluído), ligue o dispositivo e conclua a configuração inicial do sistema (idioma, nome de usuário, rede etc.).

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/flash_boot_desktop.png" alt="Área de trabalho do reComputer J501 após a inicialização e o login do JetPack"/>
</div>

## 🔌 Uso das interfaces

A seguir, apresentamos as diversas interfaces da placa reComputer Classic J501 e como utilizá-las.

## M.2 Key M

O J501 inclui 1 slot M.2 Key M (J4), compatível com **SSDs PCIe Gen4 x4 NVMe** (tamanho 2280), com um SSD de 128G incluído na embalagem.

### Os SSDs compatíveis são os seguintes

- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 128GB](https://www.seeedstudio.com/M-2-2280-SSD-128GB-p-5332.html)
- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 256GB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-256GB-p-5333.html)
- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 512GB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-512GB-p-5334.html)
- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 1TB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-1TB-p-5767.html)
- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 2TB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-2TB-p-5768.html)

### Conexão de hardware

A localização do M.2 Key M é mostrada na vista inferior da "Visão geral do hardware", indicação 7. Após remover os parafusos do gabinete, insira o SSD NVMe no slot e fixe-o com o parafuso.

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/hardware_m2_key_m_ssd.jpg" alt="Slot M.2 Key M com SSD NVMe instalado para expansão de armazenamento"/>
</div>

### Instruções de uso

Abra o terminal no dispositivo Jetson e digite os comandos a seguir para testar o status e a velocidade de leitura e gravação do SSD.

**Etapa 1.** Verifique as informações básicas do SSD:

```bash
nvme list
```

**Etapa 2.** Verifique o estado de saúde do SSD (informações SMART):

```bash
sudo nvme smart-log /dev/nvme0n1
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_m2m_nvme_status.png" alt="Saída do terminal verificando o status do SSD NVMe no M.2 Key M"/>
</div>

**Etapa 3.** Teste o desempenho de gravação:

```bash
mkdir -p ~/ssd
dd if=/dev/zero of=~/ssd/test bs=1024M count=5 conv=fdatasync
```

**Etapa 4.** Teste o desempenho de leitura (limpe primeiro o cache de páginas para evitar a leitura da memória):

```bash
sudo sh -c "sync && echo 3 > /proc/sys/vm/drop_caches"
dd if=~/ssd/test of=/dev/null bs=1024M
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_m2m_ssd_speed.png" alt="Saída do terminal mostrando os resultados do teste de velocidade do SSD NVMe"/>
</div>

:::danger
Execute o comando `sudo rm ~/ssd/test` para excluir o arquivo de teste após a conclusão do teste.
:::

## M.2 Key E (WiFi/BT)

O slot M.2 Key E (J5) é compatível com módulos M.2 2230 Wi-Fi / Bluetooth para conectividade sem fio, com um módulo WiFi/BT incluído na embalagem.

### Conexão de hardware

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/hardware_m2_key_e_wifi.jpeg" alt="Slot M.2 Key E com módulo Wi-Fi instalado para conectividade sem fio"/>
</div>

:::tip

**Observação: antes de usar esta interface, você deve remover os parafusos do gabinete, instalar o módulo WiFi/BT no slot M.2 Key E (consulte a vista inferior da "Visão geral do hardware", indicação 4) e conectar as antenas.**
:::

### Instruções de uso

**Etapa 1.** Verifique o reconhecimento PCIe do módulo WiFi:

```bash
lspci | grep -i network
```

**Etapa 2.** Verifique o status atual da conexão:

```bash
iw dev <wlanX> link
```

**Etapa 3.** Procure redes WiFi próximas:

```bash
nmcli -f active,ssid,signal,freq dev wifi list
```

**Etapa 4.** Confirme as faixas de frequência compatíveis com o módulo (faixa 1 = 2,4GHz, faixa 2 = 5GHz):

```bash
iw phy phy0 info | grep -E "Band [0-9]"
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_m2e_wifi_test.png" alt="Saída do terminal ao testar a interface Wi-Fi do módulo M.2 Key E"/>
</div>

**Teste de desempenho:**
Para testar o desempenho do Wi-Fi, use o comando a seguir (substitua o endereço IP pelo do seu servidor de teste):

```bash
# On server: iperf3 -s
# On client:
iperf3 -c your_server_ip
```

A funcionalidade Bluetooth está disponível pelo slot M.2 Key E (busque e emparelhe com `bluetoothctl`).

## Ethernet

O Classic J501 oferece 1 porta RJ45 10GbE (J17), com suporte a Ethernet de 10 Gigabits e compatibilidade com velocidades menores.

**Indicadores LED por porta (estado normal de funcionamento):**

- **LED verde:** aceso indica que a conexão foi estabelecida
- **LED piscando:** indica atividade de rede

Use `ethtool` para verificar se o PHY está funcionando corretamente e visualizar os modos de velocidade suportados (é normal que "Link detected" mostre não quando nenhum cabo estiver conectado):

```bash
sudo ip link set end0 up
sudo ethtool end0
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_ethernet_ethtool.png" alt="saída de terminal do ethtool mostrando a velocidade de enlace Ethernet e o duplex"/>
</div>

Para testar a velocidade da porta Ethernet, use `iperf3` conforme indicado a seguir (é necessário um cabo Ethernet conectado a um servidor remoto):

```bash
iperf3 -c <server_ip> -B <bind_ip>
```

:::info
`<server_ip>` é o endereço IP do servidor iperf3. O cliente se conectará a esse servidor para realizar um teste de largura de banda.
`<bind_ip>` vincula o endereço IP local especificado como origem do tráfego de teste.
:::

## LED

O J501 está equipado com um LED indicador de status:

- **LED PWR/ACT:** status de alimentação / atividade do sistema (verde)

## USB

O Classic J501 oferece 4 portas USB 3.2 Type-A (J24/J33, 10 Gbps, somente modo host, para conectar periféricos de alta velocidade, dispositivos de armazenamento ou câmeras), 1 porta USB 3.0 Type-C de alimentação, 1 porta USB 3.0 Type-C de recuperação (porta de gravação) e 1 porta Micro USB de depuração (J26).

### Topologia do barramento USB

Use `lsusb -t` para visualizar a árvore de dispositivos e verificar o status da conexão e a velocidade negociada de cada porta USB e periférico:

```bash
lsusb -t
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_usb_topology.png" alt="saída de terminal do lsusb mostrando a topologia de dispositivos USB"/>
</div>

### Teste de velocidade USB-A

Crie um script para testar a velocidade do dispositivo USB:

```bash
vim test_usb.sh
```

Cole o seguinte conteúdo:

<details>
<summary> test_usb.sh </summary>

```bash
cat <<'EOF' | sudo tee test_usb.sh >/dev/null
#!/bin/bash
set -e

MOUNT_POINT="$1"
TEST_FILE="$MOUNT_POINT/test_usb_speed.bin"

if [ -z "$MOUNT_POINT" ]; then
  echo "Usage: $0 <mount_point>"
  echo "Example: $0 /media/seeed/USB"
  exit 1
fi

if [ ! -d "$MOUNT_POINT" ]; then
  echo "Error: $MOUNT_POINT is not a directory"
  exit 1
fi

echo "Write test..."
dd if=/dev/zero of="$TEST_FILE" bs=1M count=2048 conv=fdatasync status=progress

echo
echo "Drop caches..."
sync
echo 3 | sudo tee /proc/sys/vm/drop_caches >/dev/null

echo "Read test..."
dd if="$TEST_FILE" of=/dev/null bs=1M count=2048 status=progress

echo
echo "Cleaning up..."
rm -f "$TEST_FILE"
EOF
```

</details>

Torne o script executável e faça o teste:

```bash
sudo chmod +x test_usb.sh
./test_usb.sh /mnt          # If your USB drive is mounted at /mnt
# Or
./test_usb.sh /media/usb    # If your USB drive is mounted at /media/usb
# Or
./test_usb.sh /path/to/your/usb/mount_point
```

:::note
Primeiro, confirme o ponto de montagem real do seu dispositivo USB usando o comando `df -h` ou `lsblk`!
:::

### Porta serial Micro USB de depuração

Usando essa porta serial e um cabo Micro-USB, você pode monitorar as informações de depuração de entrada e saída no PC.

**Passo 1.** Abra a ferramenta de porta serial (aqui usamos a ferramenta MobaXterm como exemplo) e crie uma nova sessão.

**Passo 2.** Selecione a ferramenta Serial.

**Passo 3.** Selecione a porta serial correspondente, defina a taxa de transmissão como **115200** e clique em "OK".

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_mobaxterm_serial_session.png" alt="Sessão serial do MobaXterm conectada à porta de depuração do reComputer"/>
</div>

**Passo 4.** Faça login no seu reComputer Classic J501 com o nome de usuário e a senha.

## Ventoinha

O Classic J501 oferece 1 conector de ventoinha PWM de 5 V e 4 pinos (J9), com a pinagem definida como GND / alimentação / FAN_TACH (detecção de velocidade) / FAN_PWM (controle de velocidade). O controle PWM permite o ajuste dinâmico e preciso da velocidade com base na temperatura do sistema, proporcionando resfriamento eficiente e minimizando o ruído e o consumo de energia.

### Instruções de uso

**Controle manual de PWM:**

```bash
# Set fan speed (0-255)
sudo -i
echo 200 > /sys/bus/platform/devices/pwm-fan/hwmon/hwmon1/pwm1
```

:::note
A política térmica padrão está pré-configurada em `/etc/nvpmodel.conf`. Para perfis personalizados, consulte o [Guia do desenvolvedor do NVIDIA Jetson Linux](https://docs.nvidia.com/jetson/archives/r35.4.1/DeveloperGuide/text/SD/PlatformPowerAndPerformance/JetsonOrinNanoSeriesJetsonOrinNxSeriesAndJetsonAgxOrinSeries.html?highlight=fan#fan-profile-control).
:::

Além disso, podemos definir manualmente a velocidade da ventoinha usando a ferramenta `jtop`.

Você pode inserir o seguinte comando no terminal para instalar o **jtop**:

```bash
sudo apt update
sudo apt install python3-pip -y
sudo pip3 install jetson-stats
```

Em seguida, reinicie seu reComputer Classic J501:

```bash
sudo reboot
```

Após instalar o **jtop**, você pode iniciá-lo no terminal:

```bash
jtop
```

## Conector de expansão de 40 pinos (GPIO / I2C / SPI / UART / CAN / I2S / PWM)

O conector de 40 pinos do Classic J501 (J30, veja a vista lateral 2 da "Visão geral do hardware", identificação 3) é compatível com o formato do conector do Raspberry Pi e oferece: 2 interfaces I2C (I2C2/I2C4), SPI1 (seleção dupla de chip), UART1 (TX/RX/RTS/CTS), I2S2, **CAN0/CAN1 nativos**, PWM01 e vários GPIOs.

A localização física do conector é mostrada na figura abaixo (indicada pela seta verde, ao lado das portas USB Type-A):

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_40pin_header_photo.png" alt="Conector de expansão de 40 pinos do reComputer J501 na placa"/>
</div>

A pinagem é mostrada na figura abaixo:

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_40pin_header_pinout.png" alt="Diagrama de pinagem do conector de 40 pinos para GPIO, I2C, SPI, UART, CAN, I2S e PWM"/>
</div>

:::note
As identificações GPIOxx na figura são números compatíveis com o Raspberry Pi; algumas identificações são inconsistentes com a tabela de pinos J30 na folha de dados (por exemplo, os ícones dos pinos 3/5 mostram I2C5, enquanto a folha de dados indica I2C4, abreviações de I2S etc.). A nomenclatura oficial segue a tabela de pinos da folha de dados (os pinos 3/5 correspondem às posições das esferas E60/D61 do módulo = I2C4_DAT/CLK).
:::

### Operação de GPIO

Use as ferramentas libgpiod para operar os GPIOs (primeiro consulte os números do chip e das linhas com `gpioinfo`):

```bash
gpioinfo
sudo gpioset --mode=wait <gpiochipX> <line>=1   # set output high
sudo gpioget <gpiochipX> <line>                 # read input
```

### Teste de loopback SPI

**Passo 1.** Carregue o módulo spidev: `sudo modprobe spidev`

**Passo 2.** Verifique os nós de dispositivo: `ls /dev/spidev*`

**Passo 3.** Obtenha e compile o código de teste:

```bash
git clone https://github.com/rm-hull/spidev-test
cd spidev-test
gcc spidev_test.c -o spidev_test
```

**Passo 4.** Conecte MOSI e MISO da interface SPI selecionada entre si (loopback) e execute o teste (a SPI1 do conector de 40 pinos geralmente é `/dev/spidev0.0`; consulte o nó real com `ls /dev/spidev*`):

```bash
sudo ./spidev_test -v -D /dev/spidev0.0 -s 100000
```

**Passo 5.** O teste de loopback é bem-sucedido se os dados TX e RX forem consistentes.

### Teste de UART

A UART1 no conector de 40 pinos (pinos 8/10/11/36) pode ser conectada a um adaptador USB-serial e testada usando o CuteCom:

```bash
sudo apt-get install cutecom
sudo cutecom
```

Parâmetros da porta serial: dispositivo `/dev/ttyTHS1` (UART1 de 40 pinos, consulte o nó real), taxa de transmissão de 115200, 8N1, sem controle de fluxo.

### Comunicação CAN

O conector de 40 pinos oferece CAN0 (pinos 29/31) e CAN1 (pinos 33/37). Esses 4 pinos são sinais do controlador CAN em **nível TTL de 3,3 V** conectados diretamente ao módulo AGX Orin (CANx_DOUT = TX do controlador, CANx_DIN = RX do controlador). **Não há transceptor CAN integrado na placa portadora**, e não há CAN_H/CAN_L no conector para ligação direta; é necessário um transceptor CAN externo de 3,3 V (por exemplo, SN65HVD230 / TCAN332, sendo o SN65HVD230 oficialmente recomendado pela NVIDIA) antes de conectar à rede.

O teste de loopback requer 2 transceptores: no lado TTL, conecte TXD do transceptor→CANx_DOUT, RXD←CANx_DIN, VCC→3,3 V (pinos 1/17), GND→terra; conecte os lados do barramento entre si (CAN0_H↔CAN1_H, CAN0_L↔CAN1_L, com resistores de terminação de 120 Ω nas duas extremidades do barramento); em seguida, o teste de loopback pode ser realizado:

:::note
Confirmado (com base na tabela de pinos do conector de 40 pinos da folha de dados): os pinos CAN de J30 são sinais conectados diretamente às posições das esferas do módulo (CAN0_DIN=F58, CAN0_DOUT=D59, CAN1_DOUT=H61, CAN1_DIN=B61); nenhum transceptor integrado é indicado na folha de dados, o que é consistente com a definição do conector de 40 pinos do NVIDIA AGX Orin DevKit; a documentação oficial da NVIDIA exige explicitamente um transceptor CAN externo de ≥3,3 V.
:::

#### Modo CAN clássico

```bash
# Configure and bring up the interfaces (Classic CAN, 1 Mbps example)
sudo ip link set can0 down
sudo ip link set can1 down
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can1 type can bitrate 1000000
sudo ip link set can0 up
sudo ip link set can1 up

# One terminal receives, the other sends
candump can1 &
cangen can0 -g 10
```

#### Modo CAN-FD

```bash
sudo ip link set can0 type can bitrate 500000 dbitrate 5000000 fd on berr-reporting on restart-ms 100
sudo ip link set can0 up
```

## Conector de câmera

O Classic J501 disponibiliza CSI0–CSI7 (8 portas MIPI CSI de 2 vias) por meio de um conector BTB de 120 pinos (J509, veja a vista inferior da "Visão geral do hardware", identificação 6) e oferece I2C para câmera, clock mestre (MCLK), desligamento/reinicialização, sincronização de quadros (FRSYNC) e alimentação de câmera de 2,8 V/1,8 V/3,3 V, sendo adequado para soluções de percepção sincronizada com várias câmeras.

### Conexão de hardware

Essa interface é do tipo BTB (placa a placa) e requer uma placa adaptadora de câmera ou cabo FPC da Seeed ou de desenvolvimento próprio.

### Instruções de uso

**Passo 1.** Verifique os nós de dispositivo: `ls /dev/video*`

**Passo 2.** Visualize usando o GStreamer (exemplo):

```bash
gst-launch-1.0 v4l2src device=/dev/video0 ! \
video/x-raw,width=1920,height=1080,framerate=30/1 ! \
videoconvert ! xvimagesink
```

## Interface de áudio

Conector de painel de áudio de 10 pinos (J511, veja a vista inferior da "Visão geral do hardware", identificação 5): duas entradas de microfone (IN1P/IN2P), saída estéreo para fones de ouvido (HPO_L/HPO_R), detecção de conector/presença.

Após conectar a placa do painel de áudio, você pode selecionar os dispositivos de entrada/saída correspondentes nas configurações de som do Ubuntu para realizar testes de gravação e reprodução:

```bash
arecord -l   # list capture devices
aplay -l     # list playback devices
arecord -d 5 test.wav && aplay test.wav
```

## Tela (DP)

O Classic J501 está equipado com 1 interface DisplayPort. Você pode conectar uma tela diretamente com um cabo DP ou usar o **cabo DP→HDMI** incluído para conectar uma tela HDMI, com suporte à saída de vídeo para a área de trabalho e à renderização de múltiplos fluxos de vídeo.

## Slot de expansão PCIe

O slot PCIe integrado (J6, veja a vista lateral 2 da "Visão geral do hardware", identificação 1) tem formato físico x16 e configuração elétrica **x8** (bloco UPHY 1, pistas 0–7, controlador PCIe nº 5), com alimentação de 12 V/3,3 V e sinais de controle completos (PERST#/CLKREQ#/WAKE#/detecção de presença), e pode ser usado para adicionar placas de rede, placas de captura, placas adaptadoras NVMe e muito mais.

```bash
sudo lspci            # check whether the PCIe device is detected
sudo lspci -vvv -s <BDF>
```

## RTC

O Classic J501 mantém a contagem do tempo durante a falta de energia por meio de uma bateria de backup externa conectada ao conector RTC de 2 pinos (J13, PMIC_BBATT, veja a vista inferior da "Visão geral do hardware", identificação 2).

**Etapa 1.** Conecte a bateria do RTC (observe a polaridade).

**Etapa 2.** Ligue o dispositivo, acesse `Settings > Date & Time`, conecte-se a uma rede e selecione **Automatic Date & Time** (ou ajuste manualmente).

:::note
Se você não estiver conectado à internet, poderá ajustar a data e a hora manualmente aqui.
:::

**Etapa 3.** Abra uma janela de terminal e execute o seguinte comando para verificar a hora do relógio de hardware:

```bash
cat /sys/devices/platform/bpmp/bpmp\:i2c/i2c-4/4-003c/nvvrs-pseq-rtc/rtc/rtc0/time
```

**Etapa 4.** Desconecte-se da rede e reinicie o dispositivo para verificar se a hora foi mantida.

## Conector de automação (ligamento automático / controle remoto de energia)

O conector de automação J42 (veja a vista inferior da "Visão geral do hardware", identificação 1) fornece sinais que incluem FORCE_RECOVERY_N (pino 2), SYS_RESET_N (pino 3), o sinal do botão de energia (pino 4), saída do controlador PD/ACOK (pinos 5/6), MODULE_SLEEP_N (pino 7), indicação de sobrecorrente SYSTEM_OC_N (pino 8) e ativação pela rede (pino 9, GPIO38).

:::note
**Coloque os pinos 5 e 6 em curto** para ativar o ligamento automático, adequado para dispositivos que operam sem supervisão.
:::

## Recursos

- [Página do produto reComputer Classic J5011 (32 GB)](https://www.seeedstudio.com/reComputer-Classic-J5011-p-6880.html)
- [Página do produto reComputer Classic J5012 (64 GB)](https://www.seeedstudio.com/reComputer-Classic-J5012-p-6881.html)
- [Ficha técnica do reComputer Classic J501 (download em PDF)](https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/reComputer_classic_j501_datasheet.pdf)
- [Ficha técnica do módulo NVIDIA Jetson AGX Orin (download em PDF)](https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/AGX_P3737_A05_V1_20260605.pdf)
- [Modelo 3D do reComputer Classic J501 (download em STP)](https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/reComputer_classic_J501.stp)
- [Catálogo de produtos NVIDIA Jetson da Seeed](https://www.seeedstudio.com/nvidia.html)
- [Código-fonte do L4T da Seeed (Linux_for_Tegra)](https://github.com/Seeed-Studio/Linux_for_Tegra)
- [Documentação do NVIDIA Jetson AGX Orin](https://developer.nvidia.com/embedded/jetson-agx-orin)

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
