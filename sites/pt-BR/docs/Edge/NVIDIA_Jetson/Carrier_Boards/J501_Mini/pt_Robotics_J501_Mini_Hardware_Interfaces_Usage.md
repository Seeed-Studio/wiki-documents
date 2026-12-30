---
description: Esta wiki apresenta uma introdução abrangente aos recursos de hardware e ao uso das interfaces da placa de expansão Jetson Mini J501. Projetada para cenários de IA na borda e robótica, ela inclui especificações detalhadas, módulos compatíveis, instruções de configuração e guias práticos para o uso de interfaces como M.2, Ethernet, USB, CAN, UART, DI/DO, I2S e expansão para câmeras GMSL2.
title: Hardware, gravação do JetPack e interfaces do Jetson Mini J501
tags:
  - Placa de expansão Mini J501
  - Gravação do JetPack
  - Robótica
  - Uso das Interfaces
  - Interfaces
  - Hardware
image: https://files.seeedstudio.com/wiki/recomputer-j501-mini/2-100020039-reComputer-Mini-J501---Carrier-Board-for-Jetson-AGX-Orin.jpg
slug: /recomputer_j501_mini_getting_started
sku: 100020039
last_update:
  date: 07/09/2026
  author: Dayu
createdAt: '2025-11-25'
updatedAt: '2026-09-27'
url: https://wiki.seeedstudio.com/pt-br/recomputer_j501_mini_getting_started/
---
# Hardware e primeiros passos com a placa de expansão Mini J501

A Mini J501 é uma placa de expansão compacta e de alto desempenho para IA na borda, compatível com módulos NVIDIA Jetson AGX Orin (32GB/64GB). Ela oferece até 275 TOPS de desempenho de IA no modo MAXN e amplas opções de conectividade, incluindo duas portas Gigabit Ethernet, slots M.2 para módulos 5G e Wi-Fi/Bluetooth, 2 portas USB 3.2, CAN, GMSL2 por meio de expansão opcional, I2C e UART. Com JetPack 6.2.1 e Linux BSP pré-instalados, ela permite a implantação rápida de aplicações de IA na borda.

A Mini J501 também pode ser usada em cenários de robótica. Com suporte a frameworks como NVIDIA Isaac ROS, Hugging Face, PyTorch e ROS 2/1, ela pode conectar a tomada de decisões orientada por modelos ao controle físico de robôs, incluindo planejamento de movimento, fusão de sensores e percepção com múltiplas câmeras.

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/2-100020039-reComputer-Mini-J501---Carrier-Board-for-Jetson-AGX-Orin.jpg" alt="Visão geral da placa carrier reComputer Mini J501 para Jetson AGX Orin"/>
</div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Mini-J501-Carrier-Board-with-GMSL-Bundle-for-Jetson-AGX-Orintm.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱</font></span></strong>
    </a>
</div>

## Visão geral da placa de expansão reComputer Jetson Mini J501

| **Vista superior** |
|:---------:|
| ![fig1](https://files.seeedstudio.com/wiki/recomputer-j501-mini/top.png) |
| **Vista lateral** |
| ![fig2](https://files.seeedstudio.com/wiki/recomputer-j501-mini/side.png) |
| **Vista inferior** |
| ![fig3](https://files.seeedstudio.com/wiki/recomputer-j501-mini/bottom.png) |

## 📝 Lista de peças

- Placa de expansão Mini J501 x 1
- Placa de expansão de alimentação e JST x 1
- Cabo XT30 para DC x 1
- Cabo USB, tipo A para tipo C x 1
- Dissipador de calor para a placa de expansão x 1
- Espaçador (M3*30) x 5
- Porca sextavada M3 x 5
- Parafuso (CM2.5*L.4) para módulo Jetson e M.2 Key M x3
- Parafuso (CM2*3.0) para M.2 Key E x1
- Espaçador (M2*2.0) para M.2 Key B x1
- Parafuso (CM3*4.0) para M.2 Key B x1
- Manual do usuário x 1

:::note
1.Projete uma solução robusta de dissipação de calor de acordo com o guia de projeto térmico ao operar com alimentação de alta tensão e temperaturas elevadas.
2.Instale um dissipador de calor no módulo para obter melhor desempenho.
3.Durante a operação com entrada de alta tensão e carga elevada, não toque no dissipador de calor para evitar queimaduras.
4.Recomendação de adaptador de alimentação para validação: use o adaptador de alimentação recomendado no site oficial da Seeed.

- Adaptador de alimentação 19V/4.74A com conector cilíndrico 5525
- Certifique-se de que os requisitos de consumo máximo de energia sejam atendidos.
2.Compatibilidade do cabo de alimentação CA
- Adquira cabos de alimentação CA tipo trevo específicos para sua região.
3.Compatibilidade de acessórios
- Use apenas acessórios oficialmente recomendados (por exemplo, módulos sem fio, câmeras e periféricos) para obter desempenho e compatibilidade ideais.

:::

## 🔍 Especificações

### Especificações da placa de expansão

<table border="1" cellPadding="8" cellSpacing="0">
  <thead>
    <tr>
      <th>Categoria</th>
      <th>Item</th>
      <th>Detalhes</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th rowSpan="1">Armazenamento</th>
      <td>M.2 KEY M PCIe</td>
      <td>1x M.2 KEY M PCIe (SSD M.2 NVMe 2280)</td>
    </tr>
    <tr>
      <th rowSpan="2">Rede</th>
      <td>M.2 KEY E</td>
      <td>1x M.2 Key E para módulo WiFi/Bluetooth</td>
    </tr>
    <tr>
      <td>Ethernet</td>
      <td>1x RJ45 10GbE && 1x RJ45 1GbE</td>
    </tr>
    <tr>
      <th rowSpan="13">Entrada/saída</th>
      <td>USB</td>
      <td>2x USB 3.2 tipo A (10Gbps);<br />1x USB 2.0 tipo C (depuração);<br />1x USB 3.0 tipo C (recuperação/depuração)</td>
    </tr>
    <tr>
      <td>Câmera</td>
      <td>2x conector GMSL2 Mini-Fakra 4 em 1 (opcional);</td>
    </tr>
    <tr>
      <td>CAN</td>
      <td>2x conector CAN JST de 4 pinos (GH 1.25);</td>
    </tr>
    <tr>
      <td>DI/DO</td>
      <td>1x conector DI JST de 6 pinos (GH 1.25);<br />1x conector DO JST de 5 pinos (GH 1.25);</td>
    </tr>
      <tr>
      <td>I2S</td>
      <td>1x conector I2S JST de 6 pinos (GH 1.25)</td>
    </tr>
    <tr>
      <td>RS485</td>
      <td>1x conector RS-485 JST de 4 pinos (GH 1.25)</td>
    </tr>
    <tr>
      <td>UART</td>
      <td>1x conector UART JST de 6 pinos (multiplexado com DO)</td>
    </tr>
    <tr>
      <td>Vídeo</td>
      <td>1x HDMI 2.1</td>
    </tr>
    <tr>
      <td>Ventoinha</td>
      <td>1x conector de ventoinha de 4 pinos (12V PWM)</td>
    </tr>
    <tr>
      <td>Porta de expansão</td>
      <td>2x conector de expansão para câmera (para placa GMSL2)</td>
    </tr>
    <tr>
      <td>RTC</td>
      <td>1x RTC de 2 pinos;</td>
    </tr>
    <tr>
      <td>LED</td>
      <td>1x LED PWR, verde;<br />1x LED SSD, verde;<br />1x LED USR, RGB</td>
    </tr>
    <tr>
      <td>Botão</td>
      <td>1x botão de recuperação;<br />1x botão RESET</td>
    </tr>
    <tr>
      <th rowSpan="1">Alimentação</th>
      <td colSpan="2">19-48V XT30 (cabo XT30 para conector DC 5525 incluído)</td>
    </tr>
    <tr>
      <th rowSpan="1">Versão do Jetpack</th>
      <td colSpan="2">Jetpack 6.2.1</td>
    </tr>
    <tr>
      <th rowSpan="3">Características mecânicas</th>
      <td>Dimensões (L x P x A)</td>
      <td>110mm x 110mm x 38mm</td>
    </tr>
    <tr>
      <td>Peso</td>
      <td>200g</td>
    </tr>
    <tr>
      <td>Instalação</td>
      <td>Mesa, montagem na parede</td>
    </tr>
    <tr>
      <th rowSpan="1">Temperatura de operação</th>
      <td colSpan="2">-20℃~60℃ (modo 25W);<br />-20℃~55℃ (modo MAXN);<br />(com dissipador de calor compatível com ventoinha)</td>
    </tr>
    <tr>
      <th rowSpan="1">Garantia</th>
      <td colSpan="2">2 anos</td>
    </tr>
    <tr>
      <th rowSpan="1">Certificação</th>
      <td colSpan="2">RoHS, REACH, CE, FCC, UKCA, KC</td>
    </tr>
  </tbody>
</table>

## 📦 Gravar o sistema operacional JetPack

### Módulos compatíveis

- [Módulo NVIDIA® Jetson AGX Orin™ 64GB](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Orin-Module-64GB-p-5957.html)
- [Módulo NVIDIA® Jetson AGX Orin™ 32GB](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Orin-Module-32GB-p-5956.html)

### Pré-requisitos

- Computador host com Ubuntu
- Placa de expansão Mini J501
- Módulo NVIDIA® Jetson AGX Orin
- Ventoinha ativa para módulo Nano/NX
- SSD interno NVMe M.2 2280
- Cabo USB tipo C para transmissão de dados

:::info

Recomendamos usar computadores host físicos com Ubuntu em vez de máquinas virtuais.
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

Aqui, precisamos baixar para o computador Ubuntu a imagem do sistema correspondente ao módulo Jetson que estamos usando:

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>Versão do Jetpack</th>
      <th>Módulo Jetson</th>
      <th> GMSL </th>
      <th>Link para download 1</th>
      <th>SHA256</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowSpan={2}>7.2</td>
      <td> AGX Orin 64GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQBTfK_OM_cXTprx9CJvpzjLATc_KYF8KOz3UWaS6NDewaM">Baixar</a></td>
      <td><code style={{overflowWrap: 'anywhere'}}>6ff6f6150382c0989bb5b3d0d0eb04e991baf01a840588f537795a13ad5bb99b</code></td>
    </tr>
    <tr>
      <td>AGX Orin 32GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQBEAer-QKz0RL-69rOS52hEAXG8A8WVmcr-1AQI8zcVu3o">Baixar</a></td>
      <td><code style={{overflowWrap: 'anywhere'}}>519766313e0d4bd17c885427063b74ea8ff0858720eedad4ceb972ecdf6a8e0b</code></td>
    </tr>
    <tr>
      <td rowSpan={2}>6.2.1</td>
      <td> AGX Orin 64GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQAUQ4ithrVMQLSE274ftNcLAdScXb2OFE8LXfabvKzaGS8">Baixar</a></td>
      <td>53859b314aba332c417c7295d9f6b6711bc7d8c4352dad55aa917af80757330c</td>
    </tr>
    <tr>
      <td>AGX Orin 32GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQBvVrfoK43HRL2Y3PDLtz8wAUzka-auuvvWTx0J4QCrtwc">Baixar</a></td>
      <td>16408ec8d3b8b0e01eb7edd81b0367357f7dddfdee09388da4c74591d31f917a</td>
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

**Passo 1.** Pressione e mantenha pressionado o botão **REC**.

<div align="center">
  <img width="{600}" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/reset.png" alt="Localização do botão de reset no Mini J501 para o modo de recuperação forçada" />
</div>

**Passo 2.** Ligue a placa de expansão conectando o cabo de alimentação e, em seguida, solte o botão **REC**.

**Passo 3.** Conecte a placa ao computador host Ubuntu com um cabo USB tipo C para transmissão de dados.

<div align="center">
  <img width="{600}" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/flash-port.png" alt="Porta USB-C de gravação/recuperação no Mini J501" />
</div>

**Passo 4.** No computador host Linux, abra uma janela do terminal e digite o comando `lsusb`. Se o resultado contiver uma das saídas a seguir, de acordo com o SoM Jetson utilizado, a placa estará no modo de recuperação forçada.

- Para AGX Orin 32GB: **0955:7223 NVidia Corp**
- Para AGX Orin 64GB: **0955:7023 NVidia Corp**

A imagem abaixo corresponde ao AGX Orin 32GB: 

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J501/lsusb.png" alt="saída do lsusb mostrando o dispositivo de recuperação NVIDIA"/>
</div>

</details>

### Gravar no Jetson

**Passo 1:** Extraia o arquivo de imagem baixado:

```bash
cd <path-to-image>
sudo tar xpf mfi_xxxx.tar.gz
# For JetPack 7.2 example: sudo tar xpf mfi_recomputer-mini-agx-orin-j501x-32g-7.2.0-39.2.0-2026-06-25.tar.gz
# For JetPack 6.2.1 example: sudo tar xpf mfi_recomputer-mini-agx-orin-32g-j501-6.2.1-36.4.4-2026-02-11.tar.gz
```

**Passo 2:** Execute o seguinte comando para gravar o sistema JetPack no SSD NVMe:

```bash
cd mfi_xxxx
# For example: cd mfi_recomputer-mini-agx-orin-32g-j501-6.2.1-36.4.4-2026-02-11
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --massflash 1 --network usb0  --showlogs
```

Você verá a seguinte saída se o processo de gravação for bem-sucedido

<div align="center"><img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-J4012/4.png" alt="Captura de tela do terminal mostrando o comando cd para o diretório de gravação do J501"/></div>

:::note
O comando de gravação pode levar de 2 a 10 minutos.
:::

**Passo 3:** Conecte o Mini J501 a uma tela usando o adaptador PD para HDMI ou conecte-o diretamente a uma tela compatível com entrada PD usando o cabo PD e conclua a configuração inicial:

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J401/jetpack6_configuration.png" alt="Tela de configuração do JetPack 6 para Mini J501"/>
</div>

:::info
Conclua a **configuração do sistema** de acordo com suas necessidades.
:::

## 🔌 Uso das interfaces

As seções a seguir apresentam as diversas interfaces da placa Mini J501 e como utilizá-las.

## M.2 Key M

A interface M.2 Key M foi projetada para SSDs NVMe de alta velocidade, proporcionando transferência de dados ultrarrápida para aplicações de robótica.

### Os SSDs compatíveis são os seguintes

- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 128GB](https://www.seeedstudio.com/M-2-2280-SSD-128GB-p-5332.html)
- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 256GB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-256GB-p-5333.html)
- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 512GB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-512GB-p-5334.html)
- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 1TB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-1TB-p-5767.html)
- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 2TB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-1TB-p-5767.html)

### Conexão de hardware

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/nvme-real.png" alt="Conector M.2 NVMe do Mini J501 com SSD instalado"/>
</div>

### Instruções de uso

Antes de testar a velocidade de leitura e gravação do SSD, digite o seguinte no terminal do Jetson:

```bash
sudo apt update
sudo apt install smartmontools
sudo smartctl -i /dev/nvme0n1
```
<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/nvme-t.png" alt="Saída do terminal listando o dispositivo NVMe no Mini J501"/>
</div>


Crie um arquivo de script para testar a velocidade de leitura e gravação do SSD:


```bash
#You need to create a blank test file first
cat <<'EOF' | sudo tee test_nvme.sh >/dev/null
#!/usr/bin/env bash
set -e

sudo dd if=/dev/zero of=test bs=1000M count=1 conv=fdatasync
sleep 1
sudo sh -c "sync && echo 3 > /proc/sys/vm/drop_caches"
sleep 1
sudo dd if=test of=/dev/null bs=1000M count=1
sudo rm -rf test
EOF
```

Execute o script para testar a velocidade de leitura e gravação do SSD:
```bash
sudo chmod +x test_nvme.sh
./test_nvme
```

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/nvme-t2.png" alt="Comandos de terminal para uso de armazenamento NVMe no Mini J501"/>
</div>



## M.2 Key E

A interface M.2 Key E é um conector M.2 padrão usado principalmente para conectar módulos sem fio, como Wi-Fi e Bluetooth, ampliando os recursos de comunicação sem fio.

### Conexão de hardware

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/KEY-E.png" alt="Conector M.2 Key E na placa carrier Mini J501"/>
</div>

### Instruções de uso

Para testar o desempenho do Wi-Fi, use o seguinte comando (substitua o endereço IP pelo do seu servidor de teste):

```bash
iperf3 -c 192.168.6.191
```

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/wifi_speed.png" alt="Resultados do teste de velocidade WiFi no Mini J501"/>
</div>

A funcionalidade Bluetooth está disponível por meio do slot M.2 Key E.

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/bluetooth.png" alt="Saída de varredura ou emparelhamento Bluetooth no Mini J501"/>
</div>

## Ethernet

A placa de expansão Mini J501 possui uma porta Ethernet RJ45 de 1 Gbps e uma de 10 Gbps para conectividade de rede cabeada de alta velocidade.

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/ethernet-real.png" alt="Porta Ethernet do Mini J501 conectada à rede"/>
</div>

Para testar a velocidade da porta Ethernet, use `iperf3` da seguinte forma:

```bash
iperf3 -c <server_ip> -B <bind_ip>
```

:::info
`<server_ip>` é o endereço IP do servidor iperf3. O cliente se conectará a esse servidor para realizar um teste de largura de banda.
`<bind_ip>` vincula o endereço IP local especificado como origem do tráfego de teste.
:::

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/ethernet-speed.png" alt="Resultados do teste de velocidade Ethernet no Mini J501"/>
</div>

## LED

O Mini J501 possui dois LEDs que podem ser controlados. A seguir, é demonstrado como controlar os LEDs para que fiquem **verdes**, **vermelhos** ou **azuis**.

<!-- <div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/led.jpg" alt="Indicador LED na placa carrier Mini J501"/>
</div> -->

### Instruções de uso

Os comandos de referência para controlar os LEDs são os seguintes:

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

O efeito do controle dos LEDs é mostrado na figura abaixo:

<div align="center">
  <img width="300" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/led-rg.jpg" alt="Estados dos LEDs vermelho e verde no Mini J501"/>
  <img width="300" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/led-gg.jpg" alt="estados do LED verde no Mini J501"/>
  <img width="300" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/led-bg.jpg" alt="indicador LED azul e verde no Mini J501"/>
</div>

## USB

A placa de expansão Mini J501 está equipada com diversas portas USB, incluindo 2 portas USB 3.2 tipo A (10 Gbps), uma porta USB 3.0 tipo C e uma porta USB 2.0 tipo C para modo de dispositivo e depuração, oferecendo opções versáteis de conectividade.

### Teste de velocidade USB-A

Crie um script para testar a velocidade do dispositivo USB:

```bash
sudo vim test_usb
```

Cole o seguinte conteúdo:

```bash
cat <<'EOF' | sudo tee test_usb.sh >/dev/null
#!/bin/bash
sudo dd if=/dev/zero of=/dev/$1 bs=1000M count=2 conv=fdatasync
sleep 1
sudo sh -c "sync && echo 3 > /proc/sys/vm/drop_caches"
sleep 1
sudo dd if=/dev/$1 of=/dev/null bs=1000M count=2
EOF
```

Torne o script executável e faça o teste: 

```bash
sudo chmod +x test_usb
./test_usb
```
<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/usba-test.png" alt="Saída do teste de velocidade USB-A no Mini J501"/>
</div>



### Porta USB 2.0 tipo C

Usando essa porta serial por meio do cabo de dados USB-C, você pode monitorar as informações de depuração de entrada e saída no computador.

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/debug-port-real.png" alt="Porta de depuração USB 2.0 Type-C do Mini J501"/>
</div>


No seu computador (não no Jetson), instale uma ferramenta de acesso à porta serial e acesse `/dev/ttyUSB0` (também pode ser `ttyUSB1`, 2):

```bash
sudo apt update
sudo apt install screen
screen /dev/ttyUSB0 115200
```

Em seguida, você pode controlar o terminal do Jetson pela porta serial em outro host Linux, conforme mostrado abaixo:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/login-usb.png" alt="Prompt de login do console serial USB para Mini J501"/>
</div>


## Ventoinha

O reComputer Jetson Mini J501 está equipado com:

- 1 conector de 4 pinos para ventoinha (12 V PWM): compatível com ventoinhas PWM padrão de 12 V, também permite o controle preciso da velocidade, sendo ideal para necessidades de resfriamento de alto desempenho.

### Conexão de hardware

O Mini J501 possui um conector padrão de 4 pinos para ventoinha.

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/fan0.png" alt="Conector FAN0 na placa portadora Mini J501"/>
</div>

O esquema da ficha técnica da **ventoinha** é mostrado abaixo:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/fan1.png" alt="Conector FAN1 na placa portadora Mini J501"/>
</div>

As definições dos pinos de **J1** são as seguintes:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/fan2.png" alt="Conector FAN2 na placa portadora Mini J501"/>
</div>

:::note
Para mais informações, consulte [aqui](https://docs.nvidia.com/jetson/archives/r35.4.1/DeveloperGuide/text/SD/PlatformPowerAndPerformance/JetsonOrinNanoSeriesJetsonOrinNxSeriesAndJetsonAgxOrinSeries.html?highlight=fan#fan-profile-control).
:::

### Instruções de uso

**Crie um script para definir a velocidade da ventoinha:**

```bash
cat test_fanSpeedSet
```

Cole o seguinte conteúdo:

```bash
#!/bin/bash
sudo systemctl stop nvfancontrol
sleep 2
echo "000000" | sudo -S chmod 777 /sys/devices/platform/pwm-fan/hwmon/hwmon1/pwm1
echo $1 > /sys/devices/platform/pwm-fan/hwmon/hwmon1/pwm1
```


Além disso, podemos definir manualmente a velocidade da ventoinha usando a ferramenta `jtop`.


## CAN

CAN (rede de área do controlador) é um padrão robusto de barramento veicular que permite que microcontroladores e dispositivos se comuniquem entre si sem um computador host.  

O Mini J501 oferece duas interfaces CAN integradas ao conector JST de 4 pinos (GH1.25). Além disso, ambas as interfaces CAN **oferecem suporte a CAN-FD**, com CAN0 e CAN1 mostradas abaixo:

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/can-real.png" alt="Conector CAN do Mini J501 e pinos de fiação"/>
</div>

As definições de pinagem de **CAN0** e **CAN1** são semelhantes, e o diagrama da interface é mostrado abaixo:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/can-jst.png" alt="Conector CAN JST no Mini J501"/>
</div>

**CAN0** corresponde a **J6**, e as definições dos pinos são as seguintes:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/can0-ds.png" alt="Saída de configuração ou status da interface CAN0"/>
</div>

**CAN1** corresponde a **J7**, e as definições dos pinos são as seguintes:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/can1-ds.png" alt="Saída de configuração ou status da interface CAN1"/>
</div>

### Comunicação CAN
Esta seção conecta CAN0 e CAN1 no Jetson para demonstrar como enviar e receber dados entre CAN0 e CAN1 em `Classic CAN mode` e `CAN-FD mode`.

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/CAN-connect.png" alt="Conexão de fiação CAN entre dois dispositivos para Mini J501"/>
</div>

Os resistores de terminação de CAN0 e CAN1 podem ser controlados por dois pinos: PAA.04, localizado na linha 4 de gpiochip1, e PAA.07, localizado na linha 7 de gpiochip1.  

O controle dos resistores de terminação segue estas regras:  
```
When `PAA.04 = 1`, the 120 Ω termination resistor of CAN0 is **disconnected**;  
when `PAA.04 = 0`, the 120 Ω termination resistor of CAN0 is **connected**.

When `PAA.07 = 1`, the 120 Ω termination resistor of CAN1 is **disconnected**;  
when `PAA.07 = 0`, the 120 Ω termination resistor of CAN1 is **connected**.
```

Digite o seguinte comando para visualizar os pinos em gpiochip 1:
```bash
gpioinfo gpiochip1
```

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/gpiochip1-can.png" alt="saída do comando de configuração CAN do gpiochip1 no Mini J501"/>
</div>


Consulte os seguintes comandos para definir `PAA.04` e `PAA.07` como 0:
```bash
sudo gpioset --mode=wait gpiochip1 4=0
sudo gpioset --mode=wait gpiochip1 7=0
```

Consulte os seguintes comandos para definir `PAA.04` e `PAA.07` como 1:
```bash
sudo gpioset --mode=wait gpiochip1 4=1
sudo gpioset --mode=wait gpiochip1 7=1
```



#### Modo CAN clássico

Crie `test_can.sh` para testar a transmissão e a recepção de dados entre **CAN0** e **CAN1** no modo padrão:

```bash
touch test_can.sh
chmod +x test_can.sh
sudo ./tets_can.sh
```
O código do script `test_can.sh` é o seguinte:

<details>
<summary> test_can.sh </summary>

```sh
#!/bin/bash

echo "000000" | sudo -S ip link set can0 down
echo "000000" | sudo -S ip link set can1 down

# set buffer size
echo "000000" | sudo -S sysctl -w net.core.rmem_max=524288
echo "000000" | sudo -S sysctl -w net.core.wmem_max=524288
echo "000000" | sudo -S sysctl -w net.core.rmem_default=524288
echo "000000" | sudo -S sysctl -w net.core.wmem_default=524288

 #set to 2M bps
echo "000000" | sudo -S ip link set can0 type can bitrate 2000000
echo "000000" | sudo -S ip link set can0 up

echo "000000" | sudo -S ip link set can1 type can bitrate 2000000
echo "000000" | sudo -S ip link set can1 up

sleep 2

#Enable 5s to test
sudo pkill -f gpioset
gpioset --mode=time --sec=200000 gpiochip1 7=0 &
GPIO1_PID=$!
gpioset --mode=time --sec=200000 gpiochip1 4=0 &
GPIO2_PID=$!

cangen can1 &
candump can0
```

</details>

A transmissão e a recepção de dados entre **CAN0** e **CAN1** serão concluídas:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/can_normal.jpg" alt="Configuração do tamanho do buffer do modo normal CAN do Mini J501"/>
</div>


#### Modo CAN-FD

Na [folha de dados](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_robotics_J401_datasheet.pdf), você encontra o diagrama de ligação da interface **CAN0/CAN1**, conforme mostrado abaixo:


<!-- <div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/can1_datasheet.png" alt="Pinagem da folha de dados CAN1 do Mini J501 para o modo CAN-FD"/>
</div> -->

<!-- Aqui demonstraremos como realizar a comunicação de dados usando a interface CAN1, por meio do [adaptador analisador USB para CAN](https://www.seeedstudio.com/USB-CAN-Analyzer-p-2888.html). -->

Crie `test_canfd.sh` para testar a transmissão e a recepção de dados entre CAN0 e CAN1 no modo CAN-FD:

```bash
touch test_canfd.sh
chmod +x test_can.sh
sudo ./tets_can.sh
```
O código do script `test_canfdfd.sh` é o seguinte:

<details>
<summary> test_canfd.sh </summary>

```sh
#!/bin/bash

# configure CAN FD mode
#CAN bus rate set to 500 kbps, data rate set to 5 Mbps.
echo "000000" | sudo -S ip link set can0 down
echo "000000" | sudo -S sudo ip link set can0 type can bitrate 500000 dbitrate 5000000 berr-reporting on fd on restart-ms 100
echo "000000" | sudo -S ip link set can0 up

echo "000000" | sudo -S ip link set can1 down
echo "000000" | sudo -S sudo ip link set can1 type can bitrate 500000 dbitrate 5000000 berr-reporting on fd on restart-ms 100
echo "000000" | sudo -S ip link set can1 up


# config buffer size
echo "000000" | sudo -S sysctl -w net.core.rmem_max=524288
echo "000000" | sudo -S sysctl -w net.core.wmem_max=524288
echo "000000" | sudo -S sysctl -w net.core.rmem_default=524288
echo "000000" | sudo -S sysctl -w net.core.wmem_default=524288


# check CAN FD status
echo "CAN0 status:"
ip -details link show can0

echo "CAN1 status:"
ip -details link show can1

#Enable 5s to test
sudo pkill -f gpioset
gpioset --mode=time --sec=200000 gpiochip1 7=0 &
GPIO1_PID=$!
gpioset --mode=time --sec=200000 gpiochip1 4=0 &
GPIO2_PID=$!

candump can0 &
cangen can1 -f

```

</details>

A transmissão e a recepção de dados entre CAN0 e CAN1 serão concluídas:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/can-fd.jpg" alt="Saída da verificação de status CAN FD do Mini J501"/>
</div>


## GPI && GPO

### GPI

O Mini J501 oferece um conector JST padrão de 6 pinos para GPI.

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPI-real.png" alt="Conexão de hardware real GPI do Mini J501"/>
</div>

O esquema de **GPI** na folha de dados é mostrado abaixo:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPI-jst.png" alt="Fiação do conector JST GPI do Mini J501"/>
</div>

As definições dos pinos de **J12** são as seguintes:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPI-ds.png" alt="Atribuição de pinos da folha de dados GPI do Mini J501"/>
</div>


Habilite **GPI 1** a **GPI 4** para ler o estado das entradas:
```bash
sudo gpioset --mode=wait 0 131=0
```


Para ler as entradas de **GPI 1** a **GPI 4**, consulte os seguintes comandos:
```bash
sudo gpioget 0 96  #read the input of GPI 1
sudo gpioget 0 104 #read the input of GPI 2
sudo gpioget 0 86  #read the input of GPI 3
sudo gpioget 0 83  #read the input of GPI 4
```

Quando um nível alto for lido, retornará 1; quando um nível baixo for lido, retornará 0.

### GPO

O Mini J501 oferece um conector JST padrão de 6 pinos para GPO.

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPO-real.png" alt="Conexão de hardware real GPO do Mini J501"/>
</div>


O esquema de **GPO** na folha de dados é mostrado abaixo:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPO-jst.png" alt="Fiação do conector JST GPO do Mini J501"/>
</div>

As definições dos pinos de **J14** são as seguintes:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPO-ds.png" alt="Atribuição de pinos da folha de dados GPO do Mini J501"/>
</div>

Habilite **GPO 1** a **GPO 4** para definir o estado das saídas:
```bash
sudo gpioset --mode=wait 0 79=1
```


Para definir as saídas de **GPO 1** a **GPO 4**, consulte os seguintes comandos:

```bash
sudo gpioset --mode=wait 0 110=1  #set output of GPO 1 to high voltag
sudo gpioset --mode=wait 0 112=1  #set output of GPO 2 to high voltag
sudo gpioset --mode=wait 0 111=1  #set output of GPO 3 to high voltag
sudo gpioset --mode=wait 0 113=1  #set output of GPO 4 to high voltag


sudo gpioset --mode=wait 0 110=1  #set output of GPO 1 to low voltag
sudo gpioset --mode=wait 0 112=1  #set output of GPO 2 to low voltag
sudo gpioset --mode=wait 0 111=1  #set output of GPO 3 to low voltag
sudo gpioset --mode=wait 0 113=1  #set output of GPO 4 to low voltag
```


## UART

O Mini J501 oferece um conector JST padrão de 6 pinos para comunicação serial UART.
UART e GPO usam a mesma interface JST. Por padrão, essa interface funciona como GPO. **Se precisar mudar para a função UART, você deverá apontar para uma nova árvore de dispositivos e reiniciar o dispositivo para que a alteração entre em vigor.**


Para comunicação **UART**, siga as conexões abaixo. Aqui, usamos a ferramenta USB para TTL como exemplo.

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/uart-real.png" alt="Conexão de hardware real UART do Mini J501"/>
</div>

O esquema de **UART** na folha de dados é mostrado abaixo:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPO-jst.png" alt="Fiação do conector JST UART do Mini J501"/>
</div>

As definições dos pinos de **J14** são as seguintes:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPO-ds.png" alt="Atribuição de pinos da folha de dados UART do Mini J501"/>
</div>



:::warning
UART e GPO compartilham a mesma interface física. Por padrão, essa interface funciona como GPO. Se precisar mudar para UART, consulte o conteúdo desta seção.
:::

Para cada módulo, é necessário baixar o arquivo de árvore de dispositivos correspondente.

Link para baixar o arquivo `.dtb` para AGX Orin 32G:  
[https://files.seeedstudio.com/wiki/recomputer-j501-mini/tegra234-j501x-0000%2Bp3701-0004-recomputer-mini.dtb](https://files.seeedstudio.com/wiki/recomputer-j501-mini/tegra234-j501x-0000%2Bp3701-0004-recomputer-mini.dtb)  

Link para baixar o arquivo `.dtb` para AGX Orin 64G:  
[https://files.seeedstudio.com/wiki/recomputer-j501-mini/tegra234-j501x-0000%2Bp3701-0005-recomputer-mini.dtb](https://files.seeedstudio.com/wiki/recomputer-j501-mini/tegra234-j501x-0000%2Bp3701-0005-recomputer-mini.dtb)  

Copie a árvore de dispositivos para o caminho especificado:
```bash
# AGX Orin 32G
sudo cp tegra234-j501x-0000%2Bp3701-0004-recomputer-mini.dtb /boot/

# AGX Orin 64G
sudo cp tegra234-j501x-0000%2Bp3701-0005-recomputer-mini.dtb /boot/
```

Faça uma cópia de segurança e modifique `/boot/extlinux/extlinux.conf`, adicionando uma linha que aponte para o novo arquivo `.dtb`:

```bash
sudo cp /boot/extlinux/extlinux.conf /boot/extlinux/extlinux.conf.bak
sudo vim /boot/extlinux/extlinux.conf
```

Com base no nome do arquivo da árvore de dispositivos que você está usando, adicione uma linha `FDT=/your_path` em `extlinux.conf`. Usando o AGX Orin 32G como exemplo:

```python
LABEL primary
      MENU LABEL primary kernel
      LINUX /boot/Image
      INITRD /boot/initrd
      FDT=/boot/tegra234-j501x-0000+p3701-0004-recomputer-mini.dtb
```
<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/uart-edit.png" alt="Edição da configuração UART para AGX Orin 64G"/>
</div>


O conector JST de 6 pinos **UART** está mapeado para `/dev/ttyTHS1` no Jetson. Você pode usar `minicom` para visualizar a transmissão e a recepção de dados pela porta serial:

```bash
sudo apt install minicom
sudo minicom -D /dev/ttyTHS1
```


## RS485

A interface RS485 fornece um canal de comunicação diferencial robusto e resistente a ruídos, comumente usado em ambientes industriais. Ela oferece suporte à comunicação serial multiponto de longa distância e é ideal para conectar sensores, controladores de motores, CLPs e outros dispositivos industriais. 

### Conexão de hardware

O Mini J501 possui um conector JST de 4 pinos (GH 1.25) para RS485.

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/485-real.png" alt="Conexão de hardware real RS-485 do Mini J501"/>
</div>

O esquema da folha de dados do **RS485** é mostrado abaixo:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/485-jst.png" alt="Fiação do conector JST RS-485 do Mini J501"/>
</div>

As definições dos pinos de **J8** são as seguintes:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/485-ds.png" alt="Atribuição de pinos da folha de dados RS-485 do Mini J501"/>
</div>



### Instruções de uso
Consulte os comandos a seguir para habilitar a interface **RS485**:

```bash
sudo gpioset --mode=wait 1 9=0  # Enable 120R resistance

sudo gpioset --mode=wait 0 126=0 # Enable RS485
```


A interface **RS485** está mapeada para `/dev/ttyTHS4` no Jetson. Você pode usar `cutecom` para testar a transmissão e a recepção de dados seriais com um PC:

```bash
sudo apt install cutecom
sudo cutecom
```

Selecione `/dev/ttyTHS4`, defina a taxa de transmissão do Jetson e do PC como 9600 e conecte-os por meio de um módulo conversor de RS485 para USB.
O resultado da transmissão e recepção de dados seriais é mostrado na figura abaixo:

<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '5px' }}>
  <img src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/485_jetson.png" alt="Jetson side" height={200} />
  <img src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/485_PC.png" alt="PC side" height={200} />
</div>

## I2S

A interface I2S fornece um barramento de comunicação de áudio digital projetado para transmitir dados de áudio estéreo entre dispositivos. O Mini J501 oferece suporte à sinalização I2S padrão, permitindo entrada e saída de áudio de alta qualidade e baixa latência para aplicações como interação por voz, localização de fontes sonoras e processamento de áudio em tempo real.

### Conexão de hardware
O Mini J501 possui um conector JST de 5 pinos (GH 1.25) para **I2S**.

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/I2S-real.png" alt="Conexão de hardware real I2S do Mini J501"/>
</div>


O esquema da folha de dados do **I2S** é mostrado abaixo:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/i2s-jst.png" alt="Fiação do conector JST I2S do Mini J501"/>
</div>


As definições dos pinos de **J9** são as seguintes:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/i2s-ds.png" alt="Atribuição de pinos da folha de dados I2S do Mini J501"/>
</div>


### Instruções de uso

Para habilitar o **I2S**, você precisa configurá-lo em `jetson-io.py`. Execute o seguinte no terminal:

```bash
sudo python /opt/nvidia/jetson-io/jetson-io.py
```

Em seguida, siga as quatro etapas abaixo para habilitar a interface I2S:

- etapa 1: Selecione a opção **Jetson 40-pin header**  
- etapa 2: Selecione **Configure header pins manually**  
- etapa 3: Selecione `i2s2`; após a seleção, ele será marcado com `[*]`  
- etapa 4: Salve as configurações e reinicie o Jetson  

<div style={{ 
  display: 'grid', 
  gridTemplateColumns: '1fr 1fr', 
  gap: '10px', 
  justifyContent: 'center', 
  alignItems: 'center' 
}}>

  <!-- Etapa 1 -->
  <div style={{ position: 'relative' }}>
    <div style={{
      position: 'absolute',
      top: '5px',
      left: '5px',
      padding: '2px 6px',
      background: 'rgba(0,0,0,0.6)',
      color: 'white',
      borderRadius: '4px',
      fontSize: '12px'
    }}>Etapa 1</div>
    <img src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/1-i2s.png" 
         alt="Step 1" 
         height={300} 
         style={{ width: '100%', objectFit: 'contain' }}
    />
  </div>

  <!-- Etapa 3 -->
  <div style={{ position: 'relative' }}>
    <div style={{
      position: 'absolute',
      top: '5px',
      left: '5px',
      padding: '2px 6px',
      background: 'rgba(0,0,0,0.6)',
      color: 'white',
      borderRadius: '4px',
      fontSize: '12px'
    }}>Etapa 3</div>
    <img src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/3-i2s.png" 
         alt="Step 3" 
         height={300} 
         style={{ width: '100%', objectFit: 'contain' }}
    />
  </div>

  <!-- Etapa 2 -->
  <div style={{ position: 'relative' }}>
    <div style={{
      position: 'absolute',
      top: '5px',
      left: '5px',
      padding: '2px 6px',
      background: 'rgba(0,0,0,0.6)',
      color: 'white',
      borderRadius: '4px',
      fontSize: '12px'
    }}>Etapa 2</div>
    <img src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/2-i2s.png" 
         alt="Step 2" 
         height={500} 
         style={{ width: '100%', objectFit: 'contain' }}
    />
  </div>

  <!-- Etapa 4 -->
  <div style={{ position: 'relative' }}>
    <div style={{
      position: 'absolute',
      top: '5px',
      left: '5px',
      padding: '2px 6px',
      background: 'rgba(0,0,0,0.6)',
      color: 'white',
      borderRadius: '4px',
      fontSize: '12px'
    }}>Etapa 4</div>
    <img src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/4-i2s.png" 
         alt="Step 4" 
         height={460} 
         style={{ width: '100%', objectFit: 'contain' }}
    />
  </div>

</div>


Após habilitar o **I2S**, esta seção demonstra como usar o I2S para acionar um alto-falante de dois canais. Primeiro, digite o seguinte no terminal:

```bash
amixer -c APE cset name="I2S2 Mux" "ADMAIF1" # Speaker
```

Se você estiver usando um microfone:
```bash
amixer -c APE cset name="ADMAIF2 Mux" "I2S2" # Microphone
```

Consulte o comando abaixo para acionar o alto-falante; o valor de `-c` deve ser alterado para o número de canais do alto-falante que você está usando:

```bash
speaker-test -t sine -f 440 -c 2
```

Quando o alto-falante é acionado normalmente, você pode ver a saída no terminal, conforme mostrado na figura abaixo.

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/i2s-speaker.png" alt="Uso da conexão de alto-falante I2S do Mini J501"/>
</div>

## RTC


O Mini J501 possui um conector padrão de 2 pinos para **RTC** (3 V).

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/rtc0.png" alt="Captura de tela da saída do comando RTC0 do Mini J501"/>
</div>

O esquema da folha de dados do **RTC** é mostrado abaixo:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/rtc1.png" alt="Captura de tela da saída do comando RTC1 do Mini J501"/>
</div>

As definições dos pinos de **J15** são as seguintes:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/rtc2.png" alt="Captura de tela da saída do comando RTC2 do Mini J501"/>
</div>



Após conectar a bateria externa, você pode verificar o estado de funcionamento de `rtc0` (RTC principal, correspondente à bateria integrada) no terminal:

```bash
cat /sys/class/rtc/rtc0/power/runtime_status
```


## Porta de expansão - GMSL

A placa de suporte Mini J501 possui um conector de expansão de câmera para uma placa de expansão GMSL. Ela pode conectar e operar quatro câmeras GMSL simultaneamente.

### Conexão de hardware

Estes são os conectores da placa de suporte Mini J501 para a placa de expansão de câmeras GMSL (você precisa providenciar uma placa de expansão com antecedência):

<div align="center">
  <img width="450" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/gmsl-real1.png" alt="Conexão de hardware real GMSL do Mini J501 1"/>
  <img width="450" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/gmsl-real2.png" alt="Conexão de hardware real GMSL do Mini J501 2"/>
</div>

Os seguintes modelos de câmera GMSL já são compatíveis:

- [SG3S-ISX031C-GMSL2F](https://www.seeedstudio.com/SG3S-ISX031C-GMSL2F-p-6245.html)
- SG2-AR0233C-5200-G2A
- SG2-IMX390C-5200-G2A
- SG8S-AR0820C-5300-G2A

### Instruções de uso

:::note
Antes de habilitar a funcionalidade GMSL, certifique-se de ter instalado uma versão do JetPack com o driver da placa de expansão GMSL.
:::

### Configure o arquivo de E/S do Jetson

```bash
sudo /opt/nvidia/jetson-io/jetson-io.py
```

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/io_p1.png" alt="Página 1 do arquivo de configuração Jetson IO do Mini J501"/>
</div>

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/io_p2.png" alt="Página 2 do arquivo de configuração Jetson IO do Mini J501"/>
</div>

:::note
Há três arquivos de sobreposição no total, a saber: Seeed GMSL 1X4 3G, Seeed GMSL 1X4 6G, Seeed GMSL 1X4 e Orbbec Gemini 335Lg. Eles correspondem, respectivamente, à câmera 3G da SG3S, à câmera 6G da SG2 e SG8S e à câmera da Orbbec. Conforme mostrado na Figura 3, configure o arquivo de E/S de acordo com o modelo da sua câmera.
:::

**etapa 2.** Instale as ferramentas de configuração da interface de vídeo.

```bash
sudo apt update
sudo apt install v4l-utils
```

<!-- ### Use a câmera do Gemini 335Lg

```bash
#Download the Orbbec Gemini 335Lg visualization tool
wget https://github.com/orbbec/OrbbecSDK_v2/releases/download/v2.4.8/OrbbecViewer_v2.4.8_202507031357_a1355db_linux_aarch64.zip
#unzip and run the UI tool
unzip OrbbecViewer_v2.4.8_202507031357_a1355db_linux_aarch64.zip
cd OrbbecViewer_v2.4.8_202507031357_a1355db_linux_aarch64
./OrbbecViewer
```

Na primeira vez que você ligá-lo, talvez seja necessário atualizar o firmware.
<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/update.png" alt="Captura de tela da atualização do arquivo Jetson IO do Mini J501"/>
</div>

Ao abrir o fluxo de dados, você pode visualizar o vídeo da câmera.
<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/g_camera.png" alt="Configuração Jetson IO da câmera GMSL do Mini J501"/>
</div> -->

### Use as câmeras da série SGxxx

**Etapa 1.** Defina o formato do canal para o serializador e o desserializador. O número da interface na figura corresponde ao número do serializador/desserializador.

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/gmsl-Interface.png" alt="Interface GMSL do Mini J501 para câmeras SGxxx"/>
</div>

```bash
  media-ctl -d /dev/media0 --set-v4l2 '"ser_0_ch_0":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_0":0[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"ser_1_ch_1":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_1":0[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"ser_2_ch_2":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_2":0[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"ser_3_ch_3":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_3":0[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"ser_4_ch_0":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_1_ch_0":0[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"ser_5_ch_1":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_1_ch_1":0[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"ser_6_ch_2":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_1_ch_2":0[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"ser_7_ch_3":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_1_ch_3":0[fmt:YUYV8_1X16/1920x1536]'

```

:::note
`ser_0_ch_0` é o primeiro canal do decodificador, `des_ch_0` é o serializador da primeira câmera, e o mesmo se aplica aos demais. Se a câmera conectada tiver uma resolução diferente, a configuração aqui será baseada no formato real da câmera.
É necessário definir o formato do canal para o serializador e o desserializador sempre que o dispositivo for reiniciado.
:::

**Etapa 2.** Defina a resolução da câmera.

:::info
Aqui demonstramos como configurar câmeras de diferentes modelos e resoluções.
:::

```bash
v4l2-ctl -V --set-fmt-video=width=1920,height=1080 -c sensor_mode=1  -d /dev/video0
v4l2-ctl -V --set-fmt-video=width=1920,height=1080 -c sensor_mode=1  -d /dev/video1
v4l2-ctl -V --set-fmt-video=width=1920,height=1536 -c sensor_mode=0  -d /dev/video2
v4l2-ctl -V --set-fmt-video=width=3840,height=2160 -c sensor_mode=2  -d /dev/video3 
```

:::note
`--set-fmt-video` segue a resolução selecionada com base na câmera conectada. O sensor_mode também é escolhido de acordo com ela. Atualmente, há três opções de sensor_mode, cada uma correspondendo a uma resolução diferente.

- sensor_mode=0 -------> YUYV8_1X16/1920x1536
- sensor_mode=1 -------> YUYV8_1X16/1920x1080
- sensor_mode=2 -------> YUYV8_1X16/3840x2160

:::

**Etapa 3.** Inicie a câmera.

```bash
gst-launch-1.0 v4l2src device=/dev/video0 ! \
'video/x-raw,width=1920,height=1080,framerate=30/1,format=UYVY' ! \
videoconvert ! autovideosink -ev

gst-launch-1.0 v4l2src device=/dev/video1 ! \
'video/x-raw,width=1920,height=1080,framerate=30/1,format=UYVY' ! \
videoconvert ! autovideosink -ev

gst-launch-1.0 v4l2src device=/dev/video2 ! \
'video/x-raw,width=1920,height=1536,framerate=30/1,format=UYVY' ! \
videoconvert ! autovideosink -ev

gst-launch-1.0 v4l2src device=/dev/video3 ! \
'video/x-raw,width=3840,height=2160,framerate=30/1,format=UYVY' ! \
videoconvert ! autovideosink -ev
```

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/camera1.png" alt="Uso da interface da câmera da série SGxxx mostrando a conexão e a configuração de camera1"/>
</div>

## Tela

O Mini J501 está equipado com uma saída HDMI para exibição em alta resolução.

## Recursos

- [Esquema da placa de suporte do reComputer Mini J501](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_mini_J501_datasheet.pdf)

<!-- - [Ficha técnica da placa de suporte do reComputer Mini J501]() -->

- [Código-fonte do L4T da Seeed](https://github.com/Seeed-Studio/Linux_for_Tegra)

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
