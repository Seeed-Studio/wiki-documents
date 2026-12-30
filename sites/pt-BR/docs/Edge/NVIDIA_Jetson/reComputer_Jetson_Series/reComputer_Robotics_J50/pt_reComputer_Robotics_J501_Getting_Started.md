---
description: Este wiki apresenta uma introdução abrangente aos recursos de hardware e ao uso das interfaces da placa portadora reComputer Jetson Robotics J501. Ele aborda especificações detalhadas, módulos compatíveis, instruções de configuração e guias práticos para usar diversas interfaces, como dois slots M.2 Key M, Ethernet 10GbE + 4x 1GbE, USB 3.0, quatro interfaces CAN (2 nativas + 2 SPI para CAN), UART, DI/DO, I2S e expansão para câmeras GMSL2, ajudando os usuários a começar rapidamente o desenvolvimento de robótica na plataforma J501.
title: Hardware e primeiros passos do reComputer Robotics J501 Jetson
tags:
  - reComputer Robotics J501
  - Gravação do JetPack
  - Robótica
  - Uso das Interfaces
  - Interfaces
  - Hardware
image: https://files.seeedstudio.com/wiki/recomputer_robotic_j501/hardware_overview.png.jpg
slug: /ai_robotics_recomputer_j501_robotics_getting_started
sku: 100090853,100076722,100060802,100032662
last_update:
  date: 12/09/2025
  author: Lorraine
createdAt: '2026-01-12'
updatedAt: '2026-09-22'
url: https://wiki.seeedstudio.com/pt-br/ai_robotics_recomputer_j501_robotics_getting_started/
---

# Hardware do Robotics J501 e primeiros passos

O reComputer Robotics J501 é uma placa portadora de IA de borda de alto desempenho projetada para aplicações avançadas de robótica e industriais. Compatível com módulos NVIDIA Jetson AGX Orin (32 GB/64 GB) no modo MAXN, oferece até 275 TOPS de desempenho de IA.

Equipada com amplas opções de conectividade, incluindo 1 porta Ethernet 10GbE e 4 portas Ethernet 1GbE, dois slots M.2 Key M para SSDs NVMe, slots M.2 para módulos 5G e Wi-Fi/BT, várias portas USB 3.0, quatro interfaces CAN (2 nativas + 2 SPI para CAN), expansão para câmeras GMSL2 e diversas interfaces de E/S, incluindo DI/DO, I2S, UART e RS485, ela funciona como um poderoso cérebro robótico para fusão complexa de dados de múltiplos sensores e processamento de IA em tempo real.

Com JetPack 6.2.1 e Linux BSP pré-instalados, ela garante uma implantação simplificada. Com suporte a frameworks como NVIDIA Isaac ROS, Hugging Face, PyTorch e ROS 2/1, a J501 conecta a tomada de decisões orientada por grandes modelos de linguagem ao controle físico de robôs, acelerando o desenvolvimento de robôs autônomos com interfaces prontas para uso e frameworks de IA otimizados.

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/hardware_overview.png.jpg" alt="Visão geral do hardware do Robotics J501 com placa principal e interfaces"/>
</div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Robotics-J5012-with-GMSL-extension-board-p-6682.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱</font></span></strong>
    </a>
</div>

## Principais recursos  

- **IA de alto desempenho**: Até 275 TOPS com módulos Jetson AGX Orin de 32/64 GB, GPU Ampere e mecanismos DLA
- **Ampla conectividade**: Dois M.2 Key M (NVMe); Key E (WiFi/BT) + Key B (5G); 1x 10GbE + 4x 1GbE; 3x USB 3.0; 2x USB-C
- **Quatro interfaces CAN-FD**: 2 interfaces nativas + 2 interfaces SPI para CAN com isolamento elétrico
- **Visão GMSL2**: Uma interface GMSL2 (1x) para conexão de câmera de alta velocidade
- **Projeto industrial**: Entrada de 19-48 V CC; operação de -10 a 60 °C; interfaces isoladas; JetPack 6.2.1 pré-instalado
- **Pronto para robótica**: Suporte a ROS 2/1 e Isaac ROS; DI/DO, I2S, UART, RS485; otimizado para AMR e automação

## Especificações

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <tbody>
    <tr>
      <th colSpan={3} style={{ fontSize: '24px', fontWeight: 'bold' }}>Sistema em módulo Jetson AGX Orin</th>
    </tr>
    <tr>
      <th style={{width: '25%'}}>Especificações</th>
      <th style={{width: '37.5%'}}>reComputer Robotics J5011</th>
      <th style={{width: '37.5%'}}>reComputer Robotics J5012</th>
    </tr>
    <tr>
      <td>Módulo</td>
      <td>NVIDIA Jetson AGX Orin 32GB</td>
      <td>NVIDIA Jetson AGX Orin 64GB</td>
    </tr>
    <tr>
      <td>Desempenho de IA</td>
      <td>200 TOPS</td>
      <td>275 TOPS</td>
    </tr>
    <tr>
      <td>GPU</td>
      <td>NVIDIA Ampere de 1792 núcleos a 930 MHz</td>
      <td>NVIDIA Ampere de 2048 núcleos a 1,3 GHz</td>
    </tr>
    <tr>
      <td>CPU</td>
      <td>Arm Cortex-A78AE de 8 núcleos a 2,0 GHz</td>
      <td>Arm Cortex-A78AE de 12 núcleos a 2,2 GHz</td>
    </tr>
    <tr>
      <td>Memória</td>
      <td>32 GB LPDDR5 de 256 bits a 204,8 GB/s</td>
      <td>64 GB LPDDR5 de 256 bits a 204,8 GB/s</td>
    </tr>
    <tr>
      <td>Codificador de vídeo</td>
      <td>1x 4K60 / 3x 4K30 / 6x 1080p60 / 12x 1080p30 (H.265)</td>
      <td>2x 4K60 / 6x 4K30 / 8x 1080p60 / 16x 1080p30 (H.265)</td>
    </tr>
    <tr>
      <td>Decodificador de vídeo</td>
      <td>1x 8K30 / 2x 4K60 / 4x 4K30 / 9x 1080p60 / 18x 1080p30 (H.265)</td>
      <td>1x 8K30 / 3x 4K60 / 7x 4K30 / 11x 1080p60 / 22x 1080p30 (H.265)</td>
    </tr>
    <tr>
      <td>Câmera CSI</td>
      <td colSpan={2}>Até 6 câmeras (16 por canais virtuais)<br/>16 vias MIPI CSI-2<br/>D-PHY 2.1 (até 40 Gbps) / C-PHY 2.0 (até 164 Gbps)</td>
    </tr>
    <tr>
      <td>Características mecânicas</td>
      <td colSpan={2}>100 mm x 87 mm<br/>Conector Molex Mirror Mezz de 699 pinos<br/>Placa de transferência térmica integrada</td>
    </tr>
    <tr>
      <th colSpan={3} style={{ fontSize: '24px', fontWeight: 'bold' }}>Placa portadora</th>
    </tr>
    <tr>
      <th>Armazenamento</th>
      <td colSpan={2}>2x M.2 Key-M (SSD NVMe 2280)<br/>1x M.2 Key-B (para módulos 4G/5G)</td>
    </tr>
    <tr>
      <th>Rede</th>
      <td colSpan={2}>1x M.2 Key-E (WiFi/BT)<br/>1x RJ45 10GbE + 4x RJ45 1GbE</td>
    </tr>
    <tr>
      <th>USB</th>
      <td colSpan={2}>3x USB 3.0 tipo A<br/>1x USB 3.0 tipo C (recuperação)<br/>1x USB 2.0 tipo C (depuração UART)</td>
    </tr>
    <tr>
      <th>DI/DO/CAN</th>
      <td colSpan={2}>1x bloco de terminais 2x10P de 3,81 mm - 4x DI a 12 V + 4x DO a 40 V + 4x CAN (compatível com CAN-FD, isolado eletricamente)</td>
    </tr>
    <tr>
      <th>GMSL</th>
      <td colSpan={2}>2x conector Mini-Fakra (para 8 câmeras GMSL2) (opcional)</td>
    </tr>
    <tr>
      <th>Serial</th>
      <td colSpan={2}>2x DB9 (RS232/422/485)</td>
    </tr>
    <tr>
      <th>Vídeo</th>
      <td colSpan={2}>1x HDMI 2.1</td>
    </tr>
    <tr>
      <th>Ventoinha</th>
      <td colSpan={2}>1×12 V (2,54 mm), 1×5 V (JST de 1,25 mm)</td>
    </tr>
    <tr>
      <th>Botão</th>
      <td colSpan={2}>1x recuperação + 1x reinicialização</td>
    </tr>
    <tr>
      <th>LED</th>
      <td colSpan={2}>3x LED (alimentação, SSD e LED do usuário)</td>
    </tr>
    <tr>
      <th>RTC</th>
      <td colSpan={2}>1x suporte para bateria CR1220, 1x conector RTC de 2 pinos</td>
    </tr>
    <tr>
      <th>Entrada de alimentação</th>
      <td colSpan={2}>19-48 V CC por bloco de terminais de 5,08 mm (adaptador de alimentação não incluído)</td>
    </tr>
    <tr>
      <th>Consumo de energia</th>
      <td colSpan={2}>Módulo Jetson AGX Orin: até 60 W (modo MAXN)<br/>Pico total do sistema: 75 W (incluindo periféricos)</td>
    </tr>
    <tr>
      <th>Software</th>
      <td colSpan={2}>Jetpack 6.2.1</td>
    </tr>
    <tr>
      <th>Características mecânicas</th>
      <td colSpan={2}>
        Dimensões: 210 mm x 180 mm x 87 mm (com suportes)<br/>
        Peso: 200 g<br/>
        Montagem: mesa / parede / trilho DIN (suporte DIN incluído nos acessórios)<br/>
        Temperatura de operação: -10 ℃ a 60 ℃ (25 W) / -10 ℃ a 55 ℃ (MAXN)
      </td>
    </tr>
    <tr>
      <th>Garantia</th>
      <td colSpan={2}>2 anos</td>
    </tr>
    <tr>
      <th>Certificação</th>
      <td colSpan={2}>RoHS, REACH, CE, FCC, UKCA, KC</td>
    </tr>
  </tbody>
</table>
</div>

**Especificações da placa de expansão GMSL (opcional)**

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <tbody>
    <tr>
      <th>Desserializador</th>
      <td>MAX96712</td>
    </tr>
    <tr>
      <th>Interface GMSL</th>
      <td>2x conector macho Robotics-Fakra</td>
    </tr>
    <tr>
      <th>Entrada GMSL</th>
      <td>Até 8 câmeras GMSL2</td>
    </tr>
    <tr>
      <th>Método de conexão</th>
      <td>Cabo GMSL2 Fakra macho-macho de 1 para 4</td>
    </tr>
    <tr>
      <th>Recurso da interface POC</th>
      <td>Suporta transmissão simultânea de energia e dados</td>
    </tr>
  </tbody>
</table>
</div>

## Visão geral do hardware

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/hw_overview_1.png" alt="Vista frontal da visão geral do hardware do Robotics J501 com conectores"/>
</div>

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/hw_overview_2.png" alt="Vista traseira da visão geral do hardware do Robotics J501 com portas"/>
</div>

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/hw_overview_3.png" alt="Vista lateral da visão geral do hardware do Robotics J501 com refrigeração"/>
</div>

## 📦 Gravar o sistema operacional JetPack

### Módulos compatíveis

- [Módulo NVIDIA® Jetson AGX Orin™ de 64 GB](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Orin-Module-64GB-p-5957.html)
- [Módulo NVIDIA® Jetson AGX Orin™ de 32 GB](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Orin-Module-32GB-p-5956.html)

### Pré-requisitos

- Computador host com Ubuntu
- reComputer Robotics J501
- Cabo USB tipo C para transmissão de dados

:::info

Recomendamos usar dispositivos host físicos com Ubuntu em vez de máquinas virtuais.
Consulte a tabela abaixo para preparar o computador host.

<table style={{textAlign: 'center'}}>
  <tbody>
    <tr>
        <td  rowspan="2"> Versão do JetPack </td>
        <td class="dbon" colspan="4"> Versão do Ubuntu (computador host) </td>
    </tr>
    <tr>
        <td > 18.04 </td>
        <td > 20.04 </td>
        <td > 22.04 </td>
        <td > 24.04 </td>
    </tr>
    <tr>
        <td >JetPack 6.x</td>
        <td > </td>
        <td > ✅ </td>
        <td > ✅ </td>
        <td > </td>
    </tr>
    <tr>
        <td >JetPack 7.2</td>
        <td > </td>
        <td > ✅ </td>
        <td > ✅ </td>
        <td > ✅ </td>
    </tr>
  </tbody>
</table>

<p><strong>Observação:</strong> Para o JetPack 7.2, o Ubuntu 24.04 é compatível apenas com a gravação e a instalação de componentes no dispositivo de destino. Use o Ubuntu 20.04 ou 22.04 se precisar de componentes de desenvolvimento no host.</p>

:::

### Preparar a imagem do Jetpack

Aqui, precisamos baixar para o computador com Ubuntu a imagem do sistema correspondente ao módulo Jetson que estamos usando:

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>Versão do Jetpack</th>
      <th>Módulo Jetson</th>
      <th> GMSL </th>
      <th>Link de download 1</th>
      <th>SHA256</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowSpan={2}>7.2</td>
      <td> AGX Orin 64GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQA9N1xTmC0GQa150Xb3g_sHAf_jKB4BNG8zIqqLkaQzO9g">Baixar</a></td>
      <td><code style={{overflowWrap: 'anywhere'}}>70d986c9d8a553c03a9179c75d3c1e7a4123f63dd2c4170088afc4036b8cae94</code></td>
    </tr>
    <tr>
      <td>AGX Orin 32GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQCmyse95YrNRY2xFlcE8oNvAeuU6bg7_zZrmk8IRrHw-6M">Baixar</a></td>
      <td><code style={{overflowWrap: 'anywhere'}}>70d986c9d8a553c03a9179c75d3c1e7a4123f63dd2c4170088afc4036b8cae94</code></td>
    </tr>
    <tr>
      <td rowSpan={2}>6.2.1</td>
      <td> AGX Orin 64GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQCiNRM83_Q1Qq2lodZbxxz7AQb046lJeZh4aTUo20T6ks4">Baixar</a></td>
      <td>46167c63566fa07d9882be338becd44<br />7021c8fc0a73da18d0291c414cf5c6f4a</td>
    </tr>
    <tr>
      <td>AGX Orin 32GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQAWnjh2iWzeRI1rKN5Bb_HxAX3P3GxPMHSb-60VmCPCgx4?e=a5yyXH">Baixar</a></td>
      <td>e868fd8c7ad05d3acc8c9808f42e1835<br/>28f11df14f48cb6ae16464adb4f23d1f </td>
    </tr>
  </tbody>
</table>
</div>

:::danger
Os arquivos de imagem do JetPack são grandes e podem levar cerca de 60 minutos para baixar. Aguarde a conclusão do download.
:::

:::info
Para verificar a integridade do firmware baixado, você pode comparar o valor do hash SHA256.

Em um computador host com Ubuntu, abra o terminal e execute o comando `sha256sum <File>` para obter o valor do hash SHA256 do arquivo baixado. Se o hash resultante corresponder ao hash SHA256 fornecido na wiki, isso confirma que o firmware baixado está completo e intacto.
:::

⚙️ **Todos os arquivos `.dts` e outros códigos-fonte das placas de expansão Jetson da SEEED podem ser baixados em** [Linux_for_Tegra](https://github.com/Seeed-Studio/Linux_for_Tegra)

### Entrar no modo de recuperação forçada

:::info
Antes de prosseguir com as etapas de instalação, precisamos garantir que a placa esteja no modo de recuperação forçada.
:::

<details>

<summary> Passo a passo </summary>

**Passo 1.** Conecte um cabo USB Type-C de transmissão de dados entre a porta USB2.0 DEVICE e o computador host com Ubuntu.

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/flash_1.png" alt="Dispositivo conectado no modo de recuperação forçada via USB-C para gravação" />
</div>

**Passo 2.** Insira um pino no orifício RECOVERY para pressionar o botão de recuperação e mantenha-o pressionado.

**Passo 3.** Conecte a fonte de alimentação.

**Passo 4.** Solte o botão de recuperação.

**Passo 5.** No computador host com Linux, abra uma janela do terminal e digite o comando `lsusb`. Se o resultado contiver uma das saídas a seguir, de acordo com o SoM Jetson utilizado, a placa estará no modo de recuperação forçada.

- Para AGX Orin 32GB: **0955:7223 NVidia Corp**
- Para AGX Orin 64GB: **0955:7023 NVidia Corp**

A imagem abaixo é referente ao AGX Orin 32GB:

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J501/lsusb.png" alt="saída do lsusb listando o dispositivo de recuperação NVIDIA em force mode"/>
</div>

</details>

### Gravar no Jetson

**Passo 1:** Extraia o arquivo de imagem baixado:

```bash
cd <path-to-image>
sudo tar xpf mfi_xxxx.tar.gz
# For JetPack 7.2 example: sudo tar xpf mfi_recomputer-robo-agx-orin-32g-j501-7.2.0-39.2.0-2026-06-26.tar.gz
# For JetPack 6.2.1 example: sudo tar xpf mfi_recomputer-robo-agx-orin-32g-j501-6.2.1-36.4.4-2026-02-11.tar.gz
```

**Passo 2:** Execute o seguinte comando para gravar o sistema JetPack no SSD NVMe:

```bash
cd mfi_xxxx
# For example: cd mfi_recomputer-robo-agx-orin-j501x
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --massflash 1 --network usb0  --showlogs
```

Você verá a seguinte saída se o processo de gravação for bem-sucedido

<div align="center"><img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-J4012/4.png" alt="Prompt do terminal após mudar para mfi_recomputer-robo-agx-orin-j501x"/></div>

:::note
O comando de gravação pode levar de 2 a 10 minutos para ser executado.
:::

**Passo 3:** Conecte o Robotics J501 a uma tela com entrada HDMI usando o adaptador PD para HDMI ou conecte-o diretamente a uma tela com entrada PD usando o cabo PD e conclua a configuração inicial:

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J401/jetpack6_configuration.png" alt="Tela de configuração do JetPack 6 para gravação do Robotics J501"/>
</div>

:::info
Conclua a **Configuração do sistema** de acordo com suas necessidades.
:::

## 🔌 Uso das interfaces

A seguir, apresentamos as diversas interfaces da placa Robotics J501 e como utilizá-las.

## M.2 Key M

O J501 inclui dois slots M.2 Key M compatíveis com SSDs NVMe PCIe Gen4x4 para expansão de armazenamento de alta velocidade.

### Os SSDs compatíveis são os seguintes

- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 128GB](https://www.seeedstudio.com/M-2-2280-SSD-128GB-p-5332.html)
- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 256GB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-256GB-p-5333.html)
- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 512GB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-512GB-p-5334.html)
- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 1TB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-1TB-p-5767.html)
- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 2TB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-2TB-p-5768.html)

### Conexão de hardware

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_m_1.png" alt="Conector M.2 Key M na placa Robotics J501"/>
</div>

### Instruções de uso

Abra o terminal no dispositivo Jetson e digite o seguinte comando para testar a velocidade de leitura e gravação do SSD.

**Passo 1.** Crie o diretório e o arquivo de teste:

```bash
mkdir ssd
touch ~/ssd/test
```

**Passo 2.** Teste o desempenho de gravação:

```bash
dd if=/dev/zero of=/home/$USER/ssd/test bs=1024M count=5 conv=fdatasync
```

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_m2.png" alt="Módulo M.2 Key M instalado no slot do Robotics J501"/>
</div>

**Passo 3.** Verifique as informações do SSD:

```bash
nvme list
```

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/nvme-t2.png" alt="Unidade NVMe instalada no slot M.2 do Robotics J501"/>
</div>

:::danger
Execute o comando sudo rm /home/$USER/ssd/test para excluir os arquivos de cache após a conclusão do teste.
:::

## M.2 Key E (WiFi/BT)

O slot M.2 Key E é compatível com módulos Wi-Fi 6 e Bluetooth 5.x para conectividade sem fio.


### Conexão de hardware

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_e_1.png" alt="Conector M.2 Key E para módulo sem fio no Robotics J501"/>
</div>

:::tip

**Observação: antes de usar a interface, remova os parafusos da carcaça e instale o módulo correspondente, conforme mostrado na figura abaixo.**
<div align="center">
  <img width="400" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/open-board.png" alt="Chassi aberto mostrando o slot interno M.2 Key E no Robotics J501"/>
</div>
:::

### Instruções de uso

**Teste de desempenho:**
Para testar o desempenho do Wi-Fi, use o seguinte comando (substitua o endereço IP pelo do seu servidor de teste):

```bash
# On server: iperf3 -s
# On client:
iperf3 -c 192.168.7.157
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_e_2.png" alt="Módulo sem fio M.2 Key E instalado no Robotics J501"/>
</div>

A funcionalidade Bluetooth está disponível por meio do slot M.2 Key E.
**Teste de Bluetooth:**
<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_e_3.png" alt="Conexões de antena M.2 Key E no Robotics J501"/>
</div>

## M.2 Key B (módulo 4G/5G)

O slot M.2 Key B é compatível com módulos celulares 4G/5G com suporte para cartão Nano SIM.

### Conexão de hardware

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/keyb-keye.png" alt="Layout da placa destacando os slots M.2 Key B e Key E"/>
</div>

:::tip

**Observação: antes de usar a interface, remova os parafusos da carcaça e instale o módulo correspondente, conforme mostrado na figura abaixo.**
<div align="center">
  <img width="400" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/open-board.png" alt="Chassi aberto do Robotics J501 mostrando slots M.2 e refrigeração"/>
</div>
:::

### Instruções de uso

**Passo 1.** Verifique o reconhecimento do hardware

```bash
lsusb 
```

Esse comando exibe uma lista de todos os dispositivos USB conectados ao sistema, juntamente com o fabricante (ID), o tipo e outras informações. Por exemplo, a saída pode mostrar um dispositivo da Quectel Wireless Solutions Co., Ltd. EM12-G, indicando que o módulo 5G está presente.

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_b_1.png" alt="Módulo M.2 Key B alinhado com o slot do Robotics J501"/>
</div>

**Passo 2.** Confirme o carregamento do driver
É essencial garantir que o driver option, necessário para o módulo 5G, esteja carregado. Podemos usar o comando lsmod para verificar.

```bash
lsmod | grep option 
```

Se o driver option for carregado com sucesso, informações relevantes sobre ele serão exibidas na saída.

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_b_2.png" alt="Módulo M.2 Key B encaixado no slot do Robotics J501"/>
</div>

**Passo 3.** Configure o ModemManager
O ModemManager é uma ferramenta para gerenciar dispositivos de modem e precisa ser instalado e reiniciado.

```bash
sudo apt install modemmanager 
sudo systemctl restart ModemManager 
```

O comando apt install é usado para instalar o pacote ModemManager, enquanto systemctl restart reinicia o serviço ModemManager para garantir que as novas configurações entrem em vigor.

**Passo 4.** Verifique a identificação do módulo
Podemos usar o comando mmcli -L para verificar se o ModemManager consegue identificar corretamente o módulo 5G.

```bash
mmcli -L 
```

Se o módulo 5G for reconhecido, uma saída semelhante a /org/freedesktop/ModemManager1/Modem/0 será exibida, indicando o caminho para o dispositivo de modem detectado.
<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_b_3.png" alt="Módulo M.2 Key B fixado com parafuso no Robotics J501"/>
</div>

**Passo 5.** Defina a APN
A APN (nome do ponto de acesso) é essencial para conectar um dispositivo móvel à rede. Usaremos o comando nmcli para criar um perfil de conexão. Usando a China Mobile como exemplo, podemos criar um arquivo de configuração com os seguintes comandos:

```bash
sudo nmcli con add type gsm ifname "*" apn "CMNET" ipv4.method  auto 
```

Esse comando adiciona uma nova conexão do tipo GSM (Sistema Global para Comunicações Móveis), especificando a APN como "CMNET" e usando a configuração automática de IPv4.

**Passo 6.** Ative a conexão
Após criar o perfil de conexão, precisamos ativá-la.

```bash
sudo nmcli con up "gsm" 
```

Esse comando ativa a conexão GSM e, se for bem-sucedido, uma mensagem de confirmação será exibida.
<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_b_4.png" alt="Módulo sem fio M.2 Key B conectado às antenas"/>
</div>

**Passo 7.** Verifique novamente a identificação do módulo
Execute o comando mmcli -L novamente para garantir que o módulo continue sendo reconhecido após a configuração da APN.

```bash
mmcli -L 
```

**Passo 8.** Verificar o status do módulo
Por fim, podemos usar o comando mmcli -m 0 para visualizar informações detalhadas sobre o módulo, como alocação de IP, operadora e status da conexão de rede.

```bash
mmcli -m 0 
```

Esse comando fornece informações abrangentes sobre o módulo 5G, incluindo fabricante, modelo, tecnologias de rede compatíveis e em uso, status do dispositivo e operadoras de rede conectadas.
<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_b_5.png" alt="Módulo M.2 Key B instalado sob o dissipador de calor do Robotics J501"/>
</div>

## Ethernet

O Robotics J501 oferece 1 porta RJ45 de 10GbE (nativa) e 4 portas RJ45 de 1GbE (por meio de um switch PCIe). A porta de 10GbE possui um PHY TI TQSPH-10G, compatível com cinco velocidades: 10/5/2,5/1/0,1 GbE. As portas de 1GbE são compatíveis com velocidades de 10/100/1000M.

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/eth_1.png" alt="Porta Ethernet do Robotics J501 conectada com cabo RJ45"/>
</div>

**Indicadores LED por porta:**

- **LED verde:** Aceso para conexão de 10G/5G/2,5G/1000M
- **LED amarelo:** Pisca quando há atividade de rede

Para testar a velocidade da porta Ethernet, use `iperf3` da seguinte forma:

```bash
iperf3 -c <server_ip> -B <bind_ip>
```

:::info
`<server_ip>` é o endereço IP do servidor iperf3. O cliente se conectará a esse servidor para realizar um teste de largura de banda.
`<bind_ip>` vincula o endereço IP local especificado como origem do tráfego de teste.
:::

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/eth_speed.png" alt="Saída do terminal mostrando a velocidade do enlace Ethernet do Robotics J501"/>
</div>

## LED

O J501 possui vários LEDs de status:

- **LED PWR:** Status da alimentação (verde)
- **LED ACT:** Atividade do sistema (amarelo)
- **LED USR:** Controlado por GPIO

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/led_1.png" alt="Indicador LED de status do Robotics J501 aceso na placa"/>
</div>

### Instruções de uso

A seguir, demonstramos como controlar os LEDs USER para que fiquem verdes, vermelhos ou azuis.

```bash
#change to red
echo 1 | sudo tee /sys/class/leds/on-board:red/brightness
echo 0 | sudo tee /sys/class/leds/on-board:red/brightness
#change to green
echo 1 | sudo tee /sys/class/leds/on-board:green/brightness
echo 0 | sudo tee /sys/class/leds/on-board:green/brightness

#change to blue
echo 1 | sudo tee /sys/class/leds/on-board:blue/brightness
echo 0 | sudo tee /sys/class/leds/on-board:blue/brightness

```

O resultado do controle dos LEDs é mostrado na figura abaixo:

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/led_test.png" alt="Comando de terminal testando o indicador LED do Robotics J501"/>
</div>

## USB

O Robotics J501 oferece 4 portas USB 3.2 Tipo A (por meio de um hub USB 3.1 Gen1 interno, com taxas de transferência de até 5 Gbps para conectar periféricos de alta velocidade, dispositivos de armazenamento ou câmeras) e 1 porta USB 2.0 Tipo C para depuração (que funciona como console serial para acessar registros do sistema, depurar problemas de inicialização e realizar atualizações de firmware).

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

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/USB-A_Speed_Test.png" alt="Resultados do teste de velocidade da porta USB-A para Robotics J501"/>
</div>

:::note
Primeiro, confirme o ponto de montagem real do seu dispositivo USB usando o comando `df -h` ou `lsblk`!
:::

### Porta USB 2.0 Tipo C

Usando essa porta serial por meio do cabo de dados USB-C, você pode monitorar as informações de depuração de entrada e saída no PC.

<div align="center">
  <img width="300" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/usb_debug.png" alt="Cabo de console de depuração USB-C conectado ao Robotics J501"/>
</div>

**Passo 1.** Abra a ferramenta de porta serial (aqui, usamos a ferramenta MobaXterm como exemplo) e crie uma nova sessão.

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/1.png" alt="Porta USB 2.0 Type-C no conector de borda do Robotics J501"/>
</div>

**Passo 2.** Selecione a ferramenta Serial.

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/2.png" alt="Cabo USB-C conectado à porta Type-C do Robotics J501"/>
</div>

**Passo 3.** Selecione a porta serial correspondente, defina a taxa de transmissão como 115200 e clique em "OK".

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/usb_debug_1.png" alt="Diagrama de conexão de depuração da porta USB 2.0 Type-C"/>
</div>

**Passo 4.** Acesse seu reComputer Super com o nome de usuário e a senha.

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/usb_debug_2.png" alt="Configuração de depuração da porta USB 2.0 Type-C com saída do terminal"/>
</div>

## Ventoinha

O Robotics J501 oferece dois conectores PWM de 4 pinos para ventoinhas, projetados para resfriar tanto o módulo Jetson quanto os componentes da placa de suporte:

- **Ventoinha de 12 V**: conector de 2,54 mm, máximo de 1,5 A, adequado para resfriamento de alto desempenho
- **Ventoinha de 5 V**: conector JST de 1,25 mm, máximo de 1,5 A, ideal para resfriamento silencioso de baixo consumo

O controle PWM permite o ajuste dinâmico e preciso da velocidade com base na temperatura do sistema, proporcionando resfriamento eficiente e minimizando o ruído e o consumo de energia.

**Pinagem da ventoinha de 12 V:**

O conector da ventoinha de 12 V (2,54 mm) possui a seguinte pinagem:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/fan_12v_pinout.png" alt="Diagrama de pinagem do conector da ventoinha de 12V"/>
</div>

### Instruções de uso

**Controle manual de PWM:**

```bash
# Set fan speed (0-255)
sudo -i
echo 200 > /sys/bus/platform/devices/pwm-fan/hwmon/hwmon1/pwm1
```

<div align="center">
  <img width ="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/fan.png" alt="Saída do comando de controle de velocidade do ventilador"/>
</div>

:::note
A política térmica padrão está pré-configurada em `/etc/nvpmodel.conf`. Para perfis personalizados, consulte o [Guia do desenvolvedor do NVIDIA Jetson Linux](https://docs.nvidia.com/jetson/archives/r35.4.1/DeveloperGuide/text/SD/PlatformPowerAndPerformance/JetsonOrinNanoSeriesJetsonOrinNxSeriesAndJetsonAgxOrinSeries.html?highlight=fan#fan-profile-control).
:::

Além disso, podemos definir manualmente a velocidade da ventoinha usando a ferramenta `jtop`.

Você pode inserir o seguinte comando no terminal para instalar o **jtop**.

```bash
sudo apt update
sudo apt install python3-pip -y
sudo pip3 install jetson-stats
```

Em seguida, reinicie seu reComputer Mini:

```bash
sudo reboot
```

Após instalar o **jtop**, você pode iniciá-lo no terminal:

```bash
jtop
```

<div align="center">
  <img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J501/jtop.png" alt="monitor do sistema jtop mostrando a velocidade da ventoinha"/>
</div>

## CAN

O reComputer Robotics J501 é equipado com 4 interfaces CAN independentes (CAN 0, CAN 1, CAN 2, CAN 3), que compartilham o conector J25 2x10P com as interfaces DI/DO. Essas interfaces são compatíveis com os protocolos de comunicação CAN clássico e CAN FD, oferecendo alta resistência a interferências e transmissão de dados em tempo real, o que as torna adequadas para cenários de controle industrial, como eletrônica automotiva, automação industrial e robótica.

### Instruções de uso

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/can_hw_1.png" alt="Diagrama de fiação da conexão de hardware CAN"/>
</div>
Este é o diagrama esquemático da interface CAN.

### Comunicação CAN

Esta seção demonstra como conectar CAN0↔CAN1 e CAN2↔CAN3 no Jetson e mostra como enviar e receber dados entre esses pares nos modos CAN clássico e CAN‑FD.

| Nome do canal | Tipo de interface | Nome do pino | Chip GPIO | Número GPIO | Controle do resistor de terminação |
|--------------|----------------|----------|-----------|-------------|------------------------------|
| CAN0         | Nativa         | CAN0_120R_EN | gpiochip2 | 9        | gpiochip2 linha 9              |
| CAN1         | Nativa         | CAN1_120R_EN | gpiochip2 | 8        | gpiochip2 linha 8              |
| CAN2         | SPI para CAN     | CAN2_120R_EN | gpiochip2 | 10       | gpiochip2 linha 10             |
| CAN3         | SPI para CAN     | CAN3_120R_EN | gpiochip2 | 12       | gpiochip2 linha 12             |

Os resistores de terminação de 120 Ω dos quatro canais CAN são controlados pelas linhas GPIO correspondentes em `gpiochip2`. Os sinais de controle são ativos em nível baixo: definir uma linha como `0` conecta o resistor de terminação, enquanto defini-la como `1` desconecta o resistor de terminação.

Insira o seguinte comando para visualizar as linhas GPIO:

```bash
gpioinfo gpiochip2
```

Use os seguintes comandos para conectar os resistores de terminação:

```bash
sudo gpioset --mode=wait gpiochip2 9=0  # CAN0
sudo gpioset --mode=wait gpiochip2 8=0  # CAN1
sudo gpioset --mode=wait gpiochip2 10=0 # CAN2
sudo gpioset --mode=wait gpiochip2 12=0 # CAN3
```

Use os seguintes comandos para desconectar os resistores de terminação:

```bash
sudo gpioset --mode=wait gpiochip2 9=1  # CAN0
sudo gpioset --mode=wait gpiochip2 8=1  # CAN1
sudo gpioset --mode=wait gpiochip2 10=1 # CAN2
sudo gpioset --mode=wait gpiochip2 12=1 # CAN3
```

#### Modo CAN clássico

O script a seguir implementa testes de comunicação em loopback entre CAN0/CAN1 e CAN2/CAN3, incluindo a ativação do resistor de terminação, a configuração da taxa de bits e a transmissão bidirecional de dados.

<div align="center">
  <img width="400" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/can_hw_2.png" alt="Configuração de hardware CAN clássico com terminação"/>
</div>

O diagrama de ligação é mostrado abaixo:

| De | Para |
| --- | --- |
| CAN0_H | CAN1_H |
| CAN0_L | CAN1_L |
| CAN2_H | CAN3_H |
| CAN2_L | CAN3_L |

O diagrama de ligação é mostrado abaixo:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/CAN-connect.png" alt="Conexão de barramento CAN entre dois dispositivos"/>
</div>

Crie `test_can.sh` para testar a transmissão e a recepção de dados entre CAN0↔CAN1 e CAN2↔CAN3 no modo padrão:

```bash
touch test_can.sh
sudo chmod +x test_can.sh
sudo ./test_can.sh
```

O código do script `test_can.sh` é o seguinte:

<details>
<summary> test_can.sh </summary>

```sh
#!/bin/bash
set -e

PW="000000"

echo "$PW" | sudo -S ip link set can0 down || true
echo "$PW" | sudo -S ip link set can1 down || true
echo "$PW" | sudo -S ip link set can2 down || true
echo "$PW" | sudo -S ip link set can3 down || true

# Set socket buffer sizes
echo "$PW" | sudo -S sysctl -w net.core.rmem_max=524288
echo "$PW" | sudo -S sysctl -w net.core.wmem_max=524288
echo "$PW" | sudo -S sysctl -w net.core.rmem_default=524288
echo "$PW" | sudo -S sysctl -w net.core.wmem_default=524288

# Set bitrate, 1 Mbps
BITRATE=1000000
echo "$PW" | sudo -S ip link set can0 type can bitrate ${BITRATE}
echo "$PW" | sudo -S ip link set can1 type can bitrate ${BITRATE}
echo "$PW" | sudo -S ip link set can0 up
echo "$PW" | sudo -S ip link set can1 up

echo "$PW" | sudo -S ip link set can2 type can bitrate ${BITRATE}
echo "$PW" | sudo -S ip link set can3 type can bitrate ${BITRATE}
echo "$PW" | sudo -S ip link set can2 up
echo "$PW" | sudo -S ip link set can3 up

sleep 1

# Enable termination resistors
sudo pkill -f gpioset || true
gpioset --mode=time --sec=200000 gpiochip2 8=0 & # enable CAN1 120R
GPIO1_PID=$!
gpioset --mode=time --sec=200000 gpiochip2 9=0 & # enable CAN0 120R
GPIO2_PID=$!
gpioset --mode=time --sec=200000 gpiochip2 12=0 & # enable CAN3 120R
GPIO3_PID=$!
gpioset --mode=time --sec=200000 gpiochip2 10=0 & # enable CAN2 120R
GPIO4_PID=$!

echo "Start candump on can0 & can1..."
candump can0 &
DUMP0_PID=$!
candump can1 &
DUMP1_PID=$!

echo "Start candump on can2 & can3..."
candump can2 &
DUMP2_PID=$!
candump can3 &
DUMP3_PID=$!

echo "Start cangen on can0 & can1 and can2 & can3 (bi-directional test)..."
# -g 10 sends one frame every 10 ms; adjust as needed
cangen can0 -g 10 &
GEN0_PID=$!
cangen can1 -g 10 & 
GEN1_PID=$!
cangen can2 -g 10 &
GEN2_PID=$!
cangen can3 -g 10 &
GEN3_PID=$!

# Cleanup background processes on Ctrl+C
cleanup() {
  echo
  echo "Stopping CAN test..."
  kill $GEN0_PID $GEN1_PID $DUMP0_PID $DUMP1_PID $GPIO1_PID $GPIO2_PID 2>/dev/null || true
  kill $GEN2_PID $GEN3_PID $DUMP2_PID $DUMP3_PID $GPIO3_PID $GPIO4_PID 2>/dev/null || true
  echo "$PW" | sudo -S ip link set can0 down || true
  echo "$PW" | sudo -S ip link set can1 down || true
  echo "$PW" | sudo -S ip link set can2 down || true
  echo "$PW" | sudo -S ip link set can3 down || true
  echo "Done."
}
trap cleanup INT TERM

# Wait for child processes (candump runs until you Ctrl+C)
wait
```

</details>

:::note
No script de teste CAN, substitua PW pela sua senha do Jetson.
:::

A transmissão e a recepção de dados entre **CAN0** e **CAN1** serão concluídas:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/can_test.png" alt="saída de terminal do candump recebendo quadros CAN"/>
</div>

#### Modo CAN-FD

O CAN FD oferece suporte a taxas de transmissão de dados mais altas e quadros de dados maiores. O script a seguir implementa o teste de loopback CAN FD.

Crie `test_canfd.sh` para testar a transmissão e a recepção de dados entre **CAN0↔CAN1** e **CAN2↔CAN3** no modo CAN-FD:

```bash
touch test_canfd.sh
sudo chmod +x test_canfd.sh
sudo ./test_canfd.sh
```

O código do script `test_canfd.sh` é o seguinte:

<details>
<summary> test_canfd.sh </summary>

```sh
#!/bin/bash
set -e

PW="000000"

echo "$PW" | sudo -S ip link set can0 down || true
echo "$PW" | sudo -S ip link set can1 down || true
echo "$PW" | sudo -S ip link set can2 down || true
echo "$PW" | sudo -S ip link set can3 down || true

# Set socket buffers
echo "$PW" | sudo -S sysctl -w net.core.rmem_max=524288
echo "$PW" | sudo -S sysctl -w net.core.wmem_max=524288
echo "$PW" | sudo -S sysctl -w net.core.rmem_default=524288
echo "$PW" | sudo -S sysctl -w net.core.wmem_default=524288

# ---- CAN-FD parameters ----
BITRATE=500000        # Arbitration (nominal) bitrate
DBITRATE=5000000      # Data phase bitrate (FD fast mode)

# Configure CAN-FD: arbitration bitrate + data bitrate + FD on + error reporting + auto restart
echo "$PW" | sudo -S ip link set can0 type can bitrate $BITRATE dbitrate $DBITRATE fd on berr-reporting on restart-ms 100
echo "$PW" | sudo -S ip link set can1 type can bitrate $BITRATE dbitrate $DBITRATE fd on berr-reporting on restart-ms 100
echo "$PW" | sudo -S ip link set can2 type can bitrate $BITRATE dbitrate $DBITRATE fd on berr-reporting on restart-ms 100
echo "$PW" | sudo -S ip link set can3 type can bitrate $BITRATE dbitrate $DBITRATE fd on berr-reporting on restart-ms 100

echo "$PW" | sudo -S ip link set can0 up
echo "$PW" | sudo -S ip link set can1 up
echo "$PW" | sudo -S ip link set can2 up
echo "$PW" | sudo -S ip link set can3 up

sleep 1

# Enable termination resistors
sudo pkill -f gpioset || true
gpioset --mode=time --sec=200000 gpiochip2 8=0 &   # enable CAN1 120R
GPIO1_PID=$!
gpioset --mode=time --sec=200000 gpiochip2 9=0 &   # enable CAN0 120R
GPIO2_PID=$!
gpioset --mode=time --sec=200000 gpiochip2 12=0 &  # enable CAN3 120R
GPIO3_PID=$!
gpioset --mode=time --sec=200000 gpiochip2 10=0 &  # enable CAN2 120R
GPIO4_PID=$!

echo "Start candump on can0 & can1..."
candump can0 &
DUMP0_PID=$!
candump can1 &
DUMP1_PID=$!

echo "Start candump on can2 & can3..."
candump can2 &
DUMP2_PID=$!
candump can3 &
DUMP3_PID=$!

echo "Start cangen on can0 & can1 and can2 & can3 (bi-directional test)..."
# -g 10 sends one frame every 10 ms; adjust as needed
cangen can0 -g 10 &
GEN0_PID=$!
cangen can1 -g 10 &
GEN1_PID=$!
cangen can2 -g 10 &
GEN2_PID=$!
cangen can3 -g 10 &
GEN3_PID=$!

# Cleanup background processes on Ctrl+C
cleanup() {
  echo
  echo "Stopping CAN-FD test..."
  kill $GEN0_PID $GEN1_PID $DUMP0_PID $DUMP1_PID $GPIO1_PID $GPIO2_PID 2>/dev/null || true
  kill $GEN2_PID $GEN3_PID $DUMP2_PID $DUMP3_PID $GPIO3_PID $GPIO4_PID 2>/dev/null || true
  echo "$PW" | sudo -S ip link set can0 down || true
  echo "$PW" | sudo -S ip link set can1 down || true
  echo "$PW" | sudo -S ip link set can2 down || true
  echo "$PW" | sudo -S ip link set can3 down || true
  echo "Done."
}
trap cleanup INT TERM

# Wait for child processes (candump will run until you Ctrl+C)
wait
```

</details>

:::note
No script de teste CAN, substitua PW pela sua senha do Jetson.
:::

A transmissão e a recepção de dados entre **CAN0↔CAN1** e **CAN2↔CAN3** serão concluídas:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/can_test_2.png" alt="resultados de teste CAN dos comandos cansend e candump"/>
</div>

## DI/DO

As interfaces DI/DO do reComputer Robotics J501 estão integradas ao conector J25 2x10P, compartilhando-o com as interfaces CAN. Elas oferecem suporte a 4 canais de entrada digital e 4 canais de saída digital, com transmissão estável de sinais e adaptação de tensão de nível industrial, adequadas para conectar sensores digitais, relés e outros dispositivos periféricos.

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/di_do_test.png" alt="Fiação de teste da interface DI/DO e saída do terminal"/>
</div>

### Conexão de hardware

#### Canais de entrada digital (DI)

| Nome do canal | Características de tensão | Identificação GPIO | Nome do pino | Chip GPIO | Número GPIO |
|--------------|-------------------------|------------|----------|-----------|-------------|
| DI_12V_1     | Entrada adaptável a 12 V      | DI_1_GPIO17 | PP.04    | gpiochip0 | 96          |
| DI_12V_2     | Entrada adaptável a 12 V      | DI_1_GPIO18 | PQ.04    | gpiochip0 | 104         |
| DI_12V_3     | Entrada adaptável a 12 V      | DI_1_GPIO19 | PN.02    | gpiochip0 | 86          |
| DI_12V_4     | Entrada adaptável a 12 V      | DI_1_GPIO33 | PM.07    | gpiochip0 | 83          |

#### Canais de saída digital (DO)

| Nome do canal | Características de tensão | Identificação GPIO | Nome do pino | Chip GPIO | Número GPIO | Informações adicionais |
|--------------|-------------------------|------------|----------|-----------|-------------|-----------------|
| DO_40V_1     | Saída de dreno aberto; ~0 V (baixo) sem pull-up, 12 V (alto) com pull-up | DO_1_GPIO | PAA.04 | gpiochip1 | 4 | Número correspondente: 320 |
| DO_40V_2     | Saída de dreno aberto; ~0 V (baixo) sem pull-up, 12 V (alto) com pull-up | DO_2_GPIO | PAA.07 | gpiochip1 | 7 | Número correspondente: 323 |
| DO_40V_3     | Saída de dreno aberto; ~0 V (baixo) sem pull-up, 12 V (alto) com pull-up | DO_3_GPIO | PBB.01 | gpiochip1 | 9 | Número correspondente: 325 |
| DO_40V_4     | Saída de dreno aberto; ~0 V (baixo) sem pull-up, 12 V (alto) com pull-up | DO_4_GPIO | PBB.00 | gpiochip1 | 8 | Número correspondente: 324 |

As principais definições dos pinos das interfaces DI/DO no conector J25 são as seguintes (a numeração dos pinos corresponde ao conector físico):

| Número do pino | Identificação da função | Descrição |
|------------|----------------|-------------|
| 1          | DI_12V_1       | Canal 1 de entrada digital de 12 V |
| 3          | DI_12V_2       | Canal 2 de entrada digital de 12 V |
| 5          | DI_12V_3       | Canal 3 de entrada digital de 12 V |
| 7          | DI_12V_4       | Canal 4 de entrada digital de 12 V |
| 9          | GND_DI         | Terra dos canais de entrada digital |
| 2          | DO_40V_1       | Canal 1 de saída digital de 40 V |
| 4          | DO_40V_2       | Canal 2 de saída digital de 40 V |
| 6          | DO_40V_3       | Canal 3 de saída digital de 40 V |
| 8          | DO_40V_4       | Canal 4 de saída digital de 40 V |
| 10         | GND_DO         | Terra dos canais de saída digital |

:::note
Para consultar a pinagem completa (incluindo as interfaces CAN), consulte a documentação de hardware do reComputer Robotics J501 para evitar conexões incorretas.
:::

### Instruções de uso

**Operação da saída digital (DO)**

As interfaces DO utilizam saída de dreno aberto. Você pode definir o nível de saída (alto/baixo) por meio de comandos para controlar periféricos como relés e LEDs.

Execute o seguinte comando para habilitar o canal DO (saída de 12 V, alimentada pelo resistor de pull-up externo e pela fonte de alimentação de 12 V):

```
# Enable DO_40V_1 (gpiochip1 4)
sudo gpioset --mode=wait 1 4=1

# Enable DO_40V_2 (gpiochip1 7)
sudo gpioset --mode=wait 1 7=1

# Enable DO_40V_3 (gpiochip1 9)
sudo gpioset --mode=wait 1 9=1

# Enable DO_40V_4 (gpiochip1 8)
sudo gpioset --mode=wait 1 8=1
```

DO antes de ser colocada em nível alto:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/di_do_before.png" alt="Status de GPIO antes de habilitar DO_40V_4"/>
</div>

DO após ser colocada em nível alto:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/do_after.png" alt="Status de GPIO após habilitar a saída DO_40V_4"/>
</div>

Execute o seguinte comando para desabilitar o canal DO (saída de aproximadamente 0 V):

```
# Disable DO_40V_1 (gpiochip1 4)
sudo gpioset --mode=wait 1 4=0

# Disable DO_40V_2 (gpiochip1 7)
sudo gpioset --mode=wait 1 7=0

# Disable DO_40V_3 (gpiochip1 9)
sudo gpioset --mode=wait 1 9=0

# Disable DO_40V_4 (gpiochip1 8)
sudo gpioset --mode=wait 1 8=0
```

**Operação da entrada digital (DI)**

Use o comando `gpioget` para ler o nível de entrada do canal DI (valor retornado `1` = nível alto, `0` = nível baixo) e obter o estado dos dispositivos periféricos.

O comando para ler o nível do canal DI é o seguinte:

```
# Read DI_12V_1 (gpiochip0 96) status
gpioget gpiochip0 96

# Read DI_12V_2 (gpiochip0 104) status
gpioget gpiochip0 104

# Read DI_12V_3 (gpiochip0 86) status
gpioget gpiochip0 86

# Read DI_12V_4 (gpiochip0 83) status
gpioget gpiochip0 83
```

<div align="center">
  <img width="400" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/di_do_set.png" alt="Leitura do status de entrada GPIO DI_12V_4"/>
</div>

## SPI

### Conexão de hardware

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/spi.png" alt="Diagrama de pinagem da conexão de hardware SPI"/>
</div>

### Instruções de uso

Use fios Dupont para conectar os pinos principais do canal SPI desejado (usando /dev/spidev2.0 como exemplo):
Conecte o pino MOSI do SPI2.0 ao seu pino MISO (para realizar a transmissão e recepção de dados em loopback).

O diagrama de ligação é o seguinte:
<div align="center">
  <img width ="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/spi_conn_2.png" alt="Exemplo de fiação de conexão de dispositivo SPI"/>
</div>

:::note
Para usar o SPI, remova a tampa lateral do dispositivo com uma chave de fenda, conforme mostrado acima.
:::

**Etapa 1: Carregar o módulo SPI do kernel (pré-requisito)**
Antes de operar a interface SPI, verifique se o módulo `spidev` do kernel está carregado (o sistema pode carregá-lo por padrão, mas é recomendável verificar manualmente):

```bash
sudo modprobe spidev
```

:::note
Se o comando for executado sem mensagens de erro, o módulo foi carregado com sucesso; se o módulo já estiver carregado, o comando não retornará nenhuma informação, o que é normal.
:::

**Etapa 2: Visualizar os nós de dispositivo SPI**
Digite o seguinte comando no terminal para visualizar o nome do dispositivo mapeado pela interface SPI do reComputer Robotics J501:

```bash
ls /dev/spidev*
```

Se nenhum nó de dispositivo for exibido, o módulo `spidev` não foi carregado com sucesso. Execute novamente `sudo modprobe spidev` e verifique o registro do sistema para solucionar o problema.

**Etapa 3: Obter e compilar o código de teste SPI**
Baixe o código de teste `spidev-test` do GitHub e compile-o:

```bash
git clone https://github.com/rm-hull/spidev-test
cd spidev-test
gcc spidev_test.c -o spidev_test
```

**Etapa 4: Executar o programa de teste SPI**
Digite o seguinte comando no terminal para executar o programa de teste SPI (usando `/dev/spidev2.0` como exemplo):

```bash
sudo ./spidev_test -v -D /dev/spidev2.0 -s 100000
```

**Etapa 5: Verificar o resultado do teste**
Após executar o comando de teste, você poderá observar o estado da transmissão e recepção de dados da interface SPI2.0 no terminal. A saída principal é a seguinte:
<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/spi_out.png" alt="Saída do terminal da transferência SPI"/>
</div>

> Critério principal de avaliação: os dados TX (transmitidos) correspondem aos dados RX (recebidos), indicando que o teste de loopback SPI foi bem-sucedido e que a interface SPI está funcionando normalmente.

## UART

O reComputer Robotics J501 é equipado com 2 interfaces UART independentes (UART1 e UART2) que oferecem suporte aos modos de comunicação RS232, RS422 e RS485, com transmissão de sinal estável e ampla compatibilidade com dispositivos periféricos.

### Conexão de hardware

#### Canais da interface UART

| Nome do canal | Nó de dispositivo | Modos suportados | Taxa de transmissão padrão | Comando de habilitação GPIO | Método de troca de modo |
|--------------|-------------|-----------------|-------------------|--------------------|-------------------|
| UART1 (DB9-1) | /dev/ttyTHS1 | RS232, RS422, RS485 | RS232: 115200 bps; RS422/RS485: 9600 bps | `gpioset --mode=wait gpiochip0 2=0` | Chave DIP SW3 (DIP de 8 pinos) |
| UART2 (DB9-2) | /dev/ttyTHS4 | RS232 (padrão) | 115200 bps | `gpioset --mode=wait gpiochip2 15=0` | RS232 fixo (sem chave) |

**Definição da pinagem (conector DB9)**

A função de cada pino DB9 varia conforme o modo de comunicação. Consulte a tabela abaixo para fazer as ligações corretamente (a numeração dos pinos segue as especificações padrão do conector DB9 macho):

| Número do pino DB9 | Função no modo RS232 | Função no modo RS422 | Função no modo RS485 |
|----------------|---------------------|---------------------|---------------------|
| 1              | -                   | TXD- (Dados de transmissão-) | Dados- (Dados diferenciais-) |
| 2              | RXD (Dados de recepção)  | TXD+ (Dados de transmissão+) | Dados+ (Dados diferenciais+) |
| 3              | TXD (Dados de transmissão) | RXD+ (Dados de recepção+) | -                   |
| 4              | -                   | RXD- (Dados de recepção-) | -                   |
| 5              | GND (Terra)        | GND (Terra)        | GND (Terra)        |
| 6              | -                   | -                   | -                   |
| 7              | RTS (Solicitação de envio) | -                   | -                   |
| 8              | CTS (Pronto para envio) | -                   | -                   |
| 9              | -                   | -                   | -                   |

**Configuração do modo (chave DIP SW3)**

Somente a UART1 (DB9-1) permite a troca de modo pela chave DIP SW3 (a UART2 é fixa em RS232). A chave é do tipo DIP de 8 pinos, com os pinos principais de configuração identificados como MODE_0, MODE_1 e MODE_2 no esquema.

A interface é mostrada na figura abaixo:
<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/Switch.png" alt="Diagrama de configuração da chave de canal UART"/>
</div>

**Regras de configuração**

| Modo de operação | Combinação da chave DIP (MODE_2, MODE_1, MODE_0) | Operação dos estados da chave |
|--------------|------------------------------------------------|------------------------|
| RS232        | 0 (desligado), 0 (desligado), 1 (ligado)                       | MODE_0: colocar em ligado; MODE_1/MODE_2: manter desligados |
| RS422        | 0 (desligado), 0 (desligado), 0 (desligado) ou 1 (ligado), 0 (desligado), 0 (desligado) | MODE_0/MODE_1: manter desligados; MODE_2: opcional (ligado/desligado) |
| RS485        | 0 (desligado), 1 (ligado), 0 (desligado) ou 1 (ligado), 1 (ligado), 0 (desligado) | MODE_1: colocar em ligado; MODE_0/MODE_2: opcional (ligado/desligado) |

:::note
Após concluir a conexão de hardware, use um programa de terminal (por exemplo, CuteCom) para testar a comunicação UART. Se o CuteCom não estiver instalado, execute `sudo apt-get install cutecom` para instalá-lo. Certifique-se de que o canal UART tenha sido habilitado pelo comando GPIO.
:::

### Instruções de uso

**Comandos de habilitação GPIO**

Antes de conectar, execute o comando de habilitação GPIO no terminal para ativar o canal UART correspondente:

```bash
# Enable UART1 (ttyTHS1)
sudo gpioset --mode=wait gpiochip0 2=0

# Enable UART2 (ttyTHS4)
sudo gpioset --mode=wait gpiochip2 15=0
```

#### Teste do modo RS232

Aqui você pode usar um adaptador USB para RS232 para testar a interface. Usamos o [adaptador UGREEN USB para RS232](https://www.amazon.com/UGREEN-Converter-Adapter-Chipset-Windows/dp/B00QUZY4UG?th=1) em nossos testes.

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rs232_1.png" alt="Fiação da porta serial RS232 para o teste de modo"/>
</div>

O diagrama de ligação é mostrado abaixo:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/232-PC.png" alt="Conexão RS232 ao terminal serial do PC"/>
</div>

**Etapa 1: Iniciar o CuteCom**
Execute `sudo cutecom` para iniciar o programa de terminal CuteCom.

**Etapa 2: Configurar os parâmetros da porta serial**
Configure a porta serial com os seguintes parâmetros:

- Dispositivo: `/dev/ttyTHS1` (UART1) ou `/dev/ttyTHS4` (UART2)
- Taxa de transmissão: 115200 bps
- Bits de dados: 8, Paridade: nenhuma, Bits de parada: 1, Controle de fluxo: nenhum

**Etapa 3: Abrir a porta serial**
Clique em "Open Device" para abrir a porta serial.

**Etapa 4: Enviar dados de teste**
Envie dados de teste (por exemplo, "teste 232 do jetson") e verifique a recepção dos dados pelo dispositivo periférico.

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rs232_2.png" alt="Saída do terminal do teste de loopback RS232"/>
</div>
<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rs232_3.png" alt="Resultados dos comandos do teste de modo RS232"/>
</div>

#### Teste do modo RS485

Aqui você pode usar um adaptador USB para RS485 para testar a interface. Usamos o [adaptador DTech USB para RS485](https://www.amazon.com/Adapter-Serial-Terminal-Ferrite-Windows/dp/B08SM5MX8K) em nossos testes.

O diagrama de ligação é mostrado abaixo:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/422-485.png" alt="Diagrama de fiação diferencial RS485"/>
</div>

**Etapa 1: Iniciar o CuteCom**
Execute `sudo cutecom` para iniciar o programa de terminal CuteCom.

**Etapa 2: Configurar os parâmetros da porta serial**
Configure a porta serial com os seguintes parâmetros:

- Dispositivo: `/dev/ttyTHS1`
- Taxa de transmissão: 9600 bps
- Bits de dados: 8, Paridade: nenhuma, Bits de parada: 1, Controle de fluxo: nenhum

**Etapa 3: Abrir a porta serial**
Clique em "Open Device" para abrir a porta serial.

**Etapa 4: Enviar dados de teste**
Envie dados de teste (por exemplo, "teste 485 do jetson") e verifique a recepção dos dados pelo dispositivo periférico.

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rs485_1.png" alt="Conexão do dispositivo RS485 e saída do terminal"/>
</div>

#### Teste do modo RS422

Aqui você pode usar um adaptador USB para RS422 para testar a interface. Usamos o [adaptador DTech USB para RS485](https://www.amazon.com/Adapter-Serial-Terminal-Ferrite-Windows/dp/B08SM5MX8K) em nossos testes.

O diagrama de conexão é mostrado abaixo:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/422-485.png" alt="Diagrama de fiação diferencial RS422"/>
</div>

**Etapa 1: Iniciar o CuteCom**
Execute `sudo cutecom` para iniciar o software de terminal CuteCom.

**Etapa 2: Configurar os parâmetros da porta serial**
Configure a porta serial com os seguintes parâmetros:

- Dispositivo: `/dev/ttyTHS1`
- Taxa de transmissão: 9600 bps
- Bits de dados: 8, Paridade: Nenhuma, Bits de parada: 1, Controle de fluxo: Nenhum

**Etapa 3: Abrir a porta serial**
Clique em "Open Device" para abrir a porta serial.

**Etapa 4: Enviar dados de teste**
Envie dados de teste (por exemplo, "teste 422 do Jetson") e verifique a recepção dos dados pelo dispositivo periférico.

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rs422.png" alt="Saída do terminal serial do teste de modo RS422"/>
</div>

## RTC

O reComputer Robotics J501 inclui um RTC de hardware com bateria de reserva para manter a hora com precisão. Há duas maneiras de fornecer alimentação de reserva ao RTC:

1. Usando o suporte para bateria tipo moeda CR1220 (J14)
2. Usando o conector RTC de 2 pinos - J4 para conexão de alimentação externa

### Conexão de hardware

**Método 1: Usando o suporte para bateria tipo moeda CR1220**

Conecte uma bateria tipo moeda CR1220 de 3 V ao soquete RTC na placa, conforme mostrado abaixo. Certifique-se de que o polo positivo (+) da bateria esteja voltado para cima.

<div align="center">
  <img width="300" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rtc_0.png" alt="Diagrama de conexão de hardware do módulo RTC"/>
</div>

**Método 2: Usando o conector RTC de 2 pinos**

O conector RTC de 2 pinos oferece uma alternativa para conectar uma fonte de alimentação externa ao RTC.

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rtc_2pin_pinout.png" alt="Pinagem do conector de bateria RTC de 2 pinos"/>
</div>

### Instruções de uso

**Etapa 1.** Conecte uma bateria ao RTC conforme descrito acima.

**Etapa 2.** Ligue o reComputer Robotics J501.

**Etapa 3.** Na área de trabalho do Ubuntu, clique no menu suspenso no canto superior direito, acesse `Settings > Date & Time`, conecte-se a uma rede por meio de um cabo Ethernet e selecione **Automatic Date & Time** para obter a data e a hora automaticamente.

<div align="center">
  <img width ="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rtc_1.png" alt="Saída do comando de data e hora RTC"/>
</div>

:::note
Se você não estiver conectado à internet via Ethernet, poderá definir a data e a hora manualmente aqui.
:::

**Etapa 4.** Abra uma janela de terminal e execute o comando abaixo para verificar a hora do relógio de hardware:

```bash
cat /sys/devices/platform/bpmp/bpmp\:i2c/i2c-4/4-003c/nvvrs-pseq-rtc/rtc/rtc0/time
```

**Etapa 5.** Desconecte a rede e reinicie o dispositivo. Você verá que o relógio do sistema perdeu a alimentação, mas ainda funciona normalmente.
<div align="center">
  <img width ="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rtc_2.png" alt="Resultado da sincronização do relógio de hardware RTC"/>
</div>

## Tela

O Robotics J501 está equipado com uma saída HDMI para exibição em alta resolução.

## Porta de expansão

A placa portadora do Robotics J501 possui um conector de expansão de câmera para uma placa de expansão GMSL. Ela pode conectar e operar quatro câmeras GMSL simultaneamente.

### Conexão de hardware

Abaixo está o conector da placa portadora do Robotics J501 para a placa de expansão de câmeras GMSL (é necessário preparar uma placa de expansão com antecedência):

<div style={{display: 'flex', justifyContent: 'center', gap: '20px'}}>
  <div>
    <img width="500" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/gmsl_conn_1.png" alt="Disposição dos cabos do conector GMSL 1 para conexão de hardware do Jetson"/>
  </div>
  <div>
    <img width="500" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/gmsl_conn_2.png" alt="Disposição dos cabos do conector GMSL 2 para conexão de hardware do Jetson"/>
  </div>
</div>

Os seguintes modelos de câmera GMSL já são compatíveis:

- [SG3S-ISX031C-GMSL2F](https://www.seeedstudio.com/SG3S-ISX031C-GMSL2F-p-6245.html)
- SG2-AR0233C-5200-G2A
- SG2-IMX390C-5200-G2A
- SG8S-AR0820C-5300-G2A
- [Orbbec Gemini 335Lg](https://www.seeedstudio.com/Orbbec-Gemini-335LG-3D-Camera-p-6541.html)

### Instruções de uso

:::note
Antes de habilitar a funcionalidade GMSL, certifique-se de ter instalado uma versão do JetPack com o driver da placa de expansão GMSL.
:::

### Configurar o arquivo de E/S do Jetson

```bash
sudo /opt/nvidia/jetson-io/jetson-io.py
```

<div align="center">
  <img width="500" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/gmsl_1.png" alt="Trecho de configuração do arquivo Jetson IO para a câmera GMSL 1"/>
</div>

<div align="center">
  <img width="500" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/gmsl_2.png" alt="Trecho de configuração do arquivo Jetson IO para a câmera GMSL 2"/>
</div>

<div align="center">
  <img width="500" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/gmsl_3.png" alt="Trecho de configuração do arquivo Jetson IO para a câmera GMSL 3"/>
</div>

<div align="center">
  <img width="500" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/gmsl_4.png" alt="Trecho de configuração do arquivo Jetson IO para a câmera GMSL 4"/>
</div>

:::note
Há três arquivos de sobreposição no total, a saber: Seeed GMSL 1X4 3G, Seeed GMSL 1X4 6G, Seeed GMSL 1X4 e Orbbec Gemini 335Lg. Eles correspondem, respectivamente, à câmera 3G da SG3S, à câmera 6G da SG2 e SG8S e à câmera da Orbbec. Conforme mostrado na Figura 3, configure o arquivo de E/S de acordo com o modelo da sua câmera.
:::

**Etapa 2.** Instale as ferramentas de configuração da interface de vídeo.

```bash
sudo apt update
sudo apt install v4l-utils wmctrl
```
<!-- 
### Usar a câmera Gemini 335Lg

Ao ligá-la pela primeira vez, talvez seja necessário atualizar o firmware.
<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/update.png" alt="Saída do terminal ao atualizar o firmware da câmera Gemini 335Lg"/>
</div>

Ao abrir o fluxo de dados, você poderá visualizar o vídeo da câmera.
<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/g_camera.png" alt="Listagem de tópicos ou dispositivos da câmera Gemini 335Lg no ROS"/>
</div> -->

### Usar as câmeras da série SGxxx

**Etapa 1.** Defina o modo de sincronização de quadros (ele não está habilitado por padrão!).

:::info
Aqui demonstramos como configurar câmeras de diferentes modelos e resoluções.
:::

```bash
#enables frame synchronization
v4l2-ctl -d /dev/video0 --set-ctrl=trig_mode=1
#Set the frame rate of the camera
v4l2-ctl -V --set-fmt-video=width=1920,height=1536 -c sensor_mode=0 --stream-mmap -d /dev/video0
#Set the camera format
v4l2-ctl -V --set-fmt-video=width=1920,height=1536 -c sensor_mode=0 -d /dev/video0
```

:::note
`trig_mode = 1` habilita a sincronização de quadros, enquanto `trig_mode = 0` desabilita a sincronização de quadros. Por padrão, a sincronização de quadros está desabilitada.

`--set-fmt-video` usa a resolução selecionada com base na câmera conectada. Atualmente, há três opções de sensor_mode, cada uma correspondente a uma resolução diferente.

- sensor_mode=0 -------> YUYV8_1X16/1920x1536
- sensor_mode=1 -------> YUYV8_1X16/1920x1080
- sensor_mode=2 -------> YUYV8_1X16/3840x2160

:::

**Etapa 2.** Inicie a câmera.

```bash
gst-launch-1.0 \
    v4l2src device=/dev/video0 ! \
    video/x-raw,format=YUY2,width=1920,height=1080,framerate=30/1 ! \
    videoconvert ! \
    videoscale ! \
    xvimagesink

gst-launch-1.0 \
    v4l2src device=/dev/video1 ! \
    video/x-raw,format=YUY2,width=1920,height=1080,framerate=30/1 ! \
    videoconvert ! \
    videoscale ! \
    xvimagesink

gst-launch-1.0 \
    v4l2src device=/dev/video2 ! \
    video/x-raw,format=YUY2,width=1536,height=1080,framerate=30/1 ! \
    videoconvert ! \
    videoscale ! \
    xvimagesink

gst-launch-1.0 \
    v4l2src device=/dev/video3 ! \
    video/x-raw,format=YUY2,width=3840,height=2160,framerate=30/1 ! \
    videoconvert ! \
    videoscale ! \
    xvimagesink
```

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/gmsl_preview.png" alt="Janela de visualização ao vivo da câmera GMSL da série SGxxx"/>
</div>

## Recursos

- [Esquema da placa portadora do reComputer Robotics J501](https://files.seeedstudio.com/wiki/recomputer_robotic_j501/reComputer%20Robotics%20J501%20Main%20Board%20for%20Jetson%20AGX%20Orin_V1.0_SCH_2512161.pdf)
- [Ficha técnica da placa portadora do reComputer Robotics J501](https://files.seeedstudio.com/wiki/recomputer_robotic_j501/reComputer_robotics_J501_datasheet.pdf)
- [Catálogo de produtos Seeed NVIDIA Jetson](https://files.seeedstudio.com/wiki/Seeed_Jetson/Seeed_NVIDIA_Jetson_Catalog_in_Robotics_and_Edge_AI.pdf)
- [Comparação do Nvidia Jetson](https://www.seeedstudio.com/blog/nvidia-jetson-comparison-nano-tx2-nx-xavier-nx-agx-orin/)
- [Casos de sucesso do Seeed Nvidia Jetson](https://www.seeedstudio.com/blog/wp-content/uploads/2023/07/Seeed_NVIDIA_Jetson_Success_Cases_and_Examples.pdf)
- [Resumo do Seeed Jetson](https://files.seeedstudio.com/wiki/Seeed_Jetson/Seeed-Jetson-one-pager.pdf)
- [Código-fonte do L4T da Seeed](https://github.com/Seeed-Studio/Linux_for_Tegra)

<!-- - [Arquivo 3D do reComputer Robotics](https://files.seeedstudio.com/products/NVIDIA-Jetson/recomputer_robotics_j401.stp) -->
<!-- - [Documento mecânico do PCBA do reComputer Robotics](https://files.seeedstudio.com/products/NVIDIA-Jetson/Mechanical_reComputer_Robotics_PCBA.dxf) -->
## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a melhor possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
