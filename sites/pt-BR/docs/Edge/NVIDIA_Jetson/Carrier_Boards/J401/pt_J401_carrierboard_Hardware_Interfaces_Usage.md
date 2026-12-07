---
description: Uso do hardware e das interfaces da placa de expansão J401
title: Uso das interfaces
tags:
  - J401 carrier board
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

Ela oferece conectividade de rede com 1x **porta Gigabit Ethernet** para conexão rápida. Também conta com 4x **portas USB 3.2 Tipo A (10 Gbps)**, 1x **porta USB 2.0 Tipo C** e 1x **conector CAN** para opções versáteis de conectividade. Esta placa de expansão possui 1x **M.2 Key M 2280** para SSD (SSD NVMe 2280 de 128 GB incluído) e 1x slot **M.2 Key E** para expansão de conectividade sem fio LTE.

Além disso, a placa oferece suporte a vários periféricos. Ela permite capturar e exibir conteúdo de vídeo de alta qualidade com 2x conectores **MIPI-CSI de 15 pinos** e 1x conector **HDMI 2.1** para conexão de câmeras e monitores. Também inclui um **conector de ventoinha PWM de 5 V**, um **soquete RTC** e um **conector RTC de 2 pinos**.

A placa aceita uma ampla faixa de tensão de entrada de **9 a 19 V CC**, oferecendo flexibilidade para integração em diversas tarefas de computação. Ela opera na faixa de temperatura de -10 °C a 60 °C.

<div align="center"><img width ="1000" src="https://wdcdn.qpic.cn/MTY4ODg1NTkyNTI4NTE1NA_356376_xs4inuEPMdjVeyj__1679475367?w=1200&h=1335"/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
<a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-J401-Carrier-Board-for-Jetson-Orin-NX-Orin-Nano-p-5636.html" target="_blank">
<strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
</a></div>

Para mais sugestões de acessórios, consulte a [página de acessórios do reComputer J401](https://www.seeedstudio.com/reComputer-Classic-Optional-Accessories-NVIDIA-Jetson-Orin-Powered-Edge-AI-Box.html?qid=eyJjX3NlYXJjaF9xdWVyeSI6InJlY29tcHUiLCJjX3NlYXJjaF9yZXN1bHRfcG9zIjoxLCJjX3RvdGFsX3Jlc3VsdHMiOjg4LCJjX3NlYXJjaF9yZXN1bHRfdHlwZSI6IlByb2R1Y3QiLCJjX3NlYXJjaF9maWx0ZXJzIjoic3RvcmVDb2RlOltyZXRhaWxlcl0ifQ%3D%3D).

## SODIMM de 260 pinos

A principal função do SODIMM de 260 pinos é conectar sua placa de expansão ao **[NVIDIA Jetson Orin Nano 4GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-4GB-Module-p-5553.html?___store=retailer)/[NVIDIA Jetson Orin Nano 8GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-8GB-Module-p-5551.html)**, **[NVIDIA Jetson Orin NX 8GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-8GB-p-5522.html)/[NVIDIA Jetson Orin NX 16GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-16GB-p-5523.html)**.

### Visão geral da conexão

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/Jetson-connect-J401.gif"/></div>

:::note
Se a conexão estiver correta, ao conectar o adaptador de energia, você verá o indicador de energia acender.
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

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-Install-new-ssd.gif"/></div>

### Uso

Explicaremos como realizar um teste simples de desempenho no SSD conectado.

- **Etapa 1:** Verifique a velocidade de gravação executando o comando abaixo.

```sh
sudo dd if=/dev/zero of=/home/nvidia/test bs=1M count=512 conv=fdatasync
```

- **Etapa 2:** Verifique a velocidade de leitura executando os comandos abaixo. Execute-os após executar o comando acima para verificar a velocidade de gravação.

```sh
sudo sh -c "sync && echo 3 > /proc/sys/vm/drop_caches"
sudo dd if=/home/nvidia/test of=/dev/null bs=1M count=512
```

## M.2 Key E

M.2 Key E é uma especificação para a disposição física e elétrica de um conector M.2 que oferece suporte a módulos de comunicação sem fio, como placas Wi-Fi e Bluetooth. A designação "Key E" refere-se à configuração específica dos pinos e ao encaixe do conector M.2, otimizado para dispositivos de rede sem fio. Os conectores M.2 Key E são comumente encontrados em placas-mãe e outros dispositivos que exigem opções de conectividade sem fio. Aqui recomendamos o módulo [Intel Wi-Fi/Bluetooth](https://www.seeedstudio.com/RTL8822CE-Wireless-NIC-Kits-for-Nvidia-Jetson-Orin.html?qid=eyJjX3NlYXJjaF9xdWVyeSI6Ijg4MjIiLCJjX3NlYXJjaF9yZXN1bHRfcG9zIjozLCJjX3RvdGFsX3Jlc3VsdHMiOjQsImNfc2VhcmNoX3Jlc3VsdF90eXBlIjoiUHJvZHVjdCIsImNfc2VhcmNoX2ZpbHRlcnMiOiJzdG9yZUNvZGU6W3JldGFpbGVyXSJ9).

### Visão geral da conexão

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-connect-wifi-model.gif"/></div>

### Uso

Após instalar o módulo Wi-Fi/Bluetooth, você verá o ícone de Wi-Fi/Bluetooth no canto superior direito.

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-wifi-bluetooth-test.gif"/></div>

#### Teste de Wi-Fi

```
ifconfig
```

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-wifi-test.png"/></div>

#### Teste de Bluetooth

```
bluetoothctl
power on   #open bluetooth
agent on   #registe agent
scan on    #search other bluetooths
connect xx:xx:xx:xx #connect target bluetooth
paired-devices #show all paired devices
```

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-bluetooth-test.png"/></div>

## Câmeras CSI

CSI significa interface serial de câmera. É uma especificação que descreve uma interface de comunicação serial para transferir dados de vídeo de sensores de imagem para um processador host. A CSI é comumente usada em dispositivos móveis, câmeras e sistemas embarcados para permitir a transferência eficiente e em alta velocidade de dados de imagem e vídeo para processamento e análise.

### As câmeras compatíveis são as seguintes

- Câmeras IMX219

  - [Câmera Raspberry Pi V2](https://www.seeedstudio.com/Raspberry-Pi-Camera-Module-V2.html)

  <!-- - [Câmera IMX219-130 de 8 MP com campo de visão de 130°](https://www.seeedstudio.com/IMX219-130-Camera-130-FOV-Applicable-for-Jetson-Nano-p-4606.html)
  - [Câmera IMX219-160 de 8 MP com campo de visão de 160°](https://www.seeedstudio.com/IMX219-160-Camera-160-FOV-Applicable-for-Jetson-Nano-p-4603.html)
  - [Câmera IMX219-200 de 8 MP com campo de visão de 200°](https://www.seeedstudio.com/IMX219-200-Camera-200-FOV-Applicable-for-Jetson-Nano-p-4609.html) -->

  - [Câmera IMX219-77 de 8 MP com campo de visão de 77°](https://www.seeedstudio.com/IMX219-77-Camera-77-FOV-Applicable-for-Jetson-Nano-p-4608.html)
  - [Módulo de câmera CMOS IMX219 com montagem M12/CS](https://www.seeedstudio.com/IMX-219-CMOS-camera-module-M12-and-CS-camera-available-p-5372.html)
  - [Módulo de câmera estéreo 3D IMX219-83 de 8 MP](https://www.seeedstudio.com/IMX219-83-Stereo-Camera-8MP-Binocular-Camera-Module-Depth-Vision-Applicable-for-Jetson-Nano-p-4610.html)
  - [Câmera de visão noturna infravermelha IMX219-77IR de 8 MP com campo de visão de 77°](https://www.seeedstudio.com/IMX219-77IR-Camera-77-FOV-Infrared-Applicable-for-Jetson-Nano-p-4607.html)
  - [Câmera IMX219-160IR de 8 MP com campo de visão de 160°](https://www.seeedstudio.com/IMX219-160IR-Camera160-FOV-Infrared-Applicable-for-Jetson-Nano-p-4602.html)

- Câmeras IMX477

  - [Câmera de alta qualidade Raspberry Pi](https://www.seeedstudio.com/Raspberry-Pi-High-Quality-Cam-p-4463.html)
  - [Câmera Raspberry Pi HQ - montagem M12](https://www.seeedstudio.com/Raspberry-Pi-HQ-Camera-M12-mount-p-5578.html)
  - [Câmera de alta qualidade para Raspberry Pi](https://www.seeedstudio.com/High-Quality-Camera-For-Raspberry-Pi-Compute-Module-Jetson-Nano-p-4729.html)

### Visão geral da conexão

Aqui, os 2 conectores de câmera CSI estão identificados como **CAM0 e CAM1**. Você pode conectar uma câmera a qualquer um dos 2 conectores ou conectar 2 câmeras aos dois conectores ao mesmo tempo.

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/camera-connect-J401.gif"/></div>

### Uso

Abra o terminal (Ctrl+Alt+T) e digite o comando abaixo:

```sh
sudo /opt/nvidia/jetson-io/jetson-io.py
```

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-cameral.gif" /></div>

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
<TabItem value="Method 1" label="Método 1">

Para a porta CAM0

```sh
nvgstcapture-1.0 sensor-id=0 
```

Para a porta CAM1

```sh
nvgstcapture-1.0 sensor-id=1  
```

:::note
Se quiser alterar outras configurações da câmera, digite **"nvgstcapture-1.0 --help"** para acessar todas as opções de configuração disponíveis.
:::
</TabItem>

<TabItem value="Method 2" label="Método 2">

Para a porta CAM0

```sh
gst-launch-1.0 nvarguscamerasrc sensor-id=0 sensor-mode=0 ! 'video/x-raw(memory:NVMM),width=1920, height=1080, framerate=20/1, format=NV12' ! nvvidconv ! xvimagesink
```

Para a porta CAM1

```sh
gst-launch-1.0 nvarguscamerasrc sensor-id=1 sensor-mode=0 ! 'video/x-raw(memory:NVMM),width=1920, height=1080, framerate=20/1, format=NV12' ! nvvidconv ! xvimagesink
```

:::note
Se quiser alterar outras configurações da câmera, atualize os argumentos como **largura, altura, taxa de quadros, formato**, etc.
:::
</TabItem>
</Tabs>

## RTC

RTC significa relógio de tempo real. É um relógio que acompanha a hora e a data atuais independentemente do relógio principal do sistema. Os RTCs são comumente usados em computadores, sistemas embarcados e outros dispositivos eletrônicos para manter a hora precisa mesmo quando o dispositivo está desligado. Eles geralmente são alimentados por uma pequena bateria para garantir a operação contínua e preservar as informações de data e hora durante os ciclos de energia.

### Visão geral da conexão

<Tabs>
<TabItem value="Method 1" label="Método 1">

Conecte uma **bateria tipo moeda CR1220 de 3 V** ao soquete RTC na placa, conforme mostrado abaixo. Certifique-se de que o lado **positivo (+)** da bateria esteja voltado para cima.

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-connect-coin-cell-back.gif"/></div>

</TabItem>

<TabItem value="Method 2" label="Método 2">

Conecte uma **bateria tipo moeda CR2302 de 3 V com conector JST** ao soquete JST de 2 pinos e 1,25 mm na placa, conforme mostrado abaixo:

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-connect-coin-cell.gif"/></div>

</TabItem>
</Tabs>

### Uso

- **Etapa 1:** Conecte uma bateria RTC conforme descrito acima.

- **Etapa 2:** Ligue o reComputer Industrial.

- **Etapa 3:** Na área de trabalho do Ubuntu, clique no menu suspenso no canto superior direito, acesse `Settings > Date & Time`, conecte-se a uma rede por meio de um cabo Ethernet e selecione **Automatic Date & Time** para obter a data e a hora automaticamente.

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Industrial/13.png"/></div>

:::note
Se você não estiver conectado à internet via Ethernet, poderá definir a data e a hora manualmente aqui.
:::

- **Etapa 4:** Abra uma janela de terminal e execute o comando abaixo para verificar a hora do relógio de hardware.

```sh
sudo hwclock
```

Você verá uma saída semelhante à mostrada abaixo, que não apresenta a data e a hora corretas.

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-RTC.png"/></div>

- **Etapa 5:** Ajuste a hora do relógio de hardware para a hora atual do relógio do sistema digitando o comando abaixo.

```sh
sudo hwclock --systohc
```

- **Etapa 6:** Remova todos os cabos Ethernet conectados para garantir que a hora não seja obtida da internet e reinicie a placa.

```sh
sudo reboot
```

- **Etapa 7:** Verifique a hora do relógio de hardware para confirmar que a data e a hora permanecem corretas mesmo após o dispositivo ter sido desligado.

- **Etapa 8:** Crie um novo script de shell usando o editor de texto de sua preferência. Aqui usamos o editor de texto **vi**.

```sh
sudo vi /usr/bin/hwtosys.sh 
```

- **Etapa 9:** Entre no **modo de inserção** pressionando **i**, copie e cole o conteúdo a seguir no arquivo.

```sh
#!/bin/bash

sudo hwclock --hctosys
```

- **Etapa 10:** Torne o script executável.

```sh
sudo chmod +x /usr/bin/hwtosys.sh 
```

- **Etapa 11:** Crie um arquivo systemd.

```sh
sudo nano /lib/systemd/system/hwtosys.service 
```

- **Etapa 12:** Adicione o seguinte conteúdo ao arquivo.

```sh
[Unit]
Description=Change system clock from hardware clock

[Service]
ExecStart=/usr/bin/hwtosys.sh

[Install]
WantedBy=multi-user.target
```

- **Etapa 13:** Recarregue o daemon systemctl.

```sh
sudo systemctl daemon-reload 
```

- **Etapa 14:** Habilite o serviço recém-criado para iniciar na inicialização e inicie o serviço.

```sh
sudo systemctl enable hwtosys.service
sudo systemctl start hwtosys.service
```

- **Etapa 15:** Verifique se o script está ativo e em execução como um serviço systemd.

```sh
sudo systemctl status hwtosys.service
```

- **Etapa 16:** Reinicie a placa e você verá que o relógio do sistema está sincronizado com o relógio de hardware.

## Controle do ventilador

O nvfancontrol é um daemon de controle da velocidade do ventilador executado no espaço do usuário. Ele gerencia a velocidade do ventilador com base na tabela de correspondência entre temperatura e velocidade do ventilador no arquivo de configuração do nvfancontrol.

O serviço nvfancontrol possui alguns elementos básicos, incluindo Tmargin, PWM de partida, perfil do ventilador, controle do ventilador e regulador do ventilador. Todos eles podem ser configurados por meio do arquivo de configuração de acordo com as preferências do usuário. Este capítulo explicará cada um deles nas seções a seguir.

:::note
Se quiser alterar o nvfancontrol.conf, certifique-se de ter lido [esta documentação](https://docs.nvidia.com/jetson/archives/r35.4.1/DeveloperGuide/text/SD/PlatformPowerAndPerformance/JetsonOrinNanoSeriesJetsonOrinNxSeriesAndJetsonAgxOrinSeries.html?highlight=fan#fan-profile-control)
:::

### Uso

<Tabs>
<TabItem value="Method 1" label="Método 1">

- **Etapa 1:** Pare o serviço systemd nvfancontrol.

```
sudo systemctl stop nvfancontrol
```

- **Etapa 2:** Altere o nvfancontrol.conf.

```
vi /etc/nvfancontrol.conf 
```

:::note
Após alterar o nvfancontrol.conf, digite `Ese` e `:q` para sair
:::

- **Etapa 3:** Remova o arquivo de status.

```
sudo rm /var/lib/nvfancontrol/status
```

- **Etapa 4:** Reinicie o serviço systemd nvfancontrol.

```
sudo systemctl restart nvfancontrol
```

</TabItem>

<TabItem value="Method 2" label="Método 2">

- **Etapa 1:**  Entre no modo root.

```
sudo -i
```

- **Etapa 2:**  Pare o serviço systemd nvfancontrol.

```
sudo systemctl stop nvfancontrol
```

- **Etapa 3:**  Altere o valor de PWM.

```
echo 100 > /sys/devices/platform/pwm-fan/hwmon/hwmon3/pwm1
```

:::note
Quanto maior o valor, maior a velocidade do ventilador. O valor de PWM deve estar entre 0 e 255. Talvez **hwmon3** não seja o seu caminho, portanto verifique o caminho correto.
:::

- **Etapa 4:**  Verifique a rotação em rpm.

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
      <td>Dados I2C #1</td>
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
      <td>Relógio I2C #1</td>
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
      <td>Relógio mestre de áudio</td>
    </tr>
    <tr>
      <td>8</td>
      <td>UART1_TXD</td>
      <td>203</td>
      <td>UART1_TX</td>
      <td>Transmissão UART #1</td>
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
      <td>Recepção UART #1</td>
      <td>GPIO</td>
    </tr>
    <tr>
      <td>11</td>
      <td>UART1_RTS*</td>
      <td>207</td>
      <td>UART1_RTS</td>
      <td>GPIO</td>
      <td>Solicitação de envio UART #2</td>
    </tr>
    <tr>
      <td>12</td>
      <td>I2S0_SCLK</td>
      <td>199</td>
      <td>DAP5_SCLK</td>
      <td>GPIO</td>
      <td>Relógio de áudio I2S #0</td>
    </tr>
    <tr>
      <td>13</td>
      <td>SPI1_SCK</td>
      <td>106</td>
      <td>SPI3_SCK</td>
      <td>GPIO</td>
      <td>Relógio de deslocamento SPI #1</td>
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
      <td>Seleção de chip SPI #1 #1</td>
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
      <td>Seleção de chip SPI #0 #0</td>
    </tr>
    <tr>
      <td>19</td>
      <td>SPI0_MOSI</td>
      <td>89</td>
      <td>SPI1_MOSI</td>
      <td>GPIO</td>
      <td>SPI #0 saída do mestre/entrada do escravo</td>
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
      <td>SPI #0 entrada do mestre/saída do escravo</td>
    </tr>
    <tr>
      <td>22</td>
      <td>SPI1_MISO</td>
      <td>108</td>
      <td>SPI3_MISO</td>
      <td>GPIO</td>
      <td>SPI #1 entrada do mestre/saída do escravo</td>
    </tr>
    <tr>
      <td>23</td>
      <td>SPI0_SCK</td>
      <td>91</td>
      <td>SPI1_SCK</td>
      <td>GPIO</td>
      <td>Relógio de deslocamento SPI #0</td>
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
      <td>Seleção de campo do I2S de áudio #0</td>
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
      <td>Entrada de dados do I2S de áudio #0</td>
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
      <td>Saída de dados do I2S de áudio #0</td>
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
Conecte o J401 ao conversor TTL via UART conforme abaixo:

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

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-UART-connect.gif"/></div>

#### Uso

- **Passo 1:** Instale o [PuTTy](https://www.chiark.greenend.org.uk/~sgtatham/putty/latest.html) no seu notebook com Windows e configure o PuTTy conforme abaixo:

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-windows-uart-set.png"/></div>

- **Passo 2:** Instale o PuTTy no Jetson, abra o terminal (ALT+Ctrl+T) e digite o seguinte comando.

```
sudo apt install putty
```

- **Passo 3:** Use o PuTTy no Windows para enviar 'olá linux' ao Jetson e use o PuTTy no Jetson para enviar 'olá windows' ao Windows.

:::note
Certifique-se de que a taxa de transmissão esteja definida como 115200.
:::

O resultado é mostrado abaixo:

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-uart-result.gif"/></div>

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

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-I2C-connect.gif"/></div>

#### Teste

Abra o terminal (ALT+Ctrl+T) e digite o seguinte comando:

```
i2cdetect -y -r 7
```

:::note
Seu canal pode ser diferente do meu no comando: ```i2cdetect -y -r x```.
:::

Você verá o resultado abaixo: antes da conexão ao I2C, nenhum dispositivo I2C foi detectado no canal 7, mas depois um dispositivo I2C com o endereço 0x19 foi detectado:

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-I2C-test.png"/></div>

:::info
Se quiser usar pinos de E/S de uso geral para controle lógico, consulte [esta wiki](/pt-br/reComputer_Jetson_GPIO).
:::


## CAN

A série reComputer J401 oferece uma interface CAN na qual o sinal CAN é emitido diretamente pelo SOM em níveis TTL/CMOS, sendo um sinal diferencial não padronizado que exige um transceptor CAN externo para conexão a um barramento CAN padrão; ela oferece suporte a formatos de quadro CAN FD, permitindo maior comprimento de dados e taxas de transmissão mais altas, o que a torna adequada para automação industrial, robótica, prototipagem automotiva e outras aplicações que exigem comunicação confiável em tempo real.


#### Visão geral da conexão

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/can.jpg"/></div>


#### Uso

**Passo 1.** Configure e ative can0:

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

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/can.png"/></div>

#### CAN FD

**Passo 1.** Configure e ative can0:
```bash
# Install can-utils Tools 
sudo apt update && sudo apt install can-utils -y

# Enable CAN0 interface (FD mode, 5Mbps data segment rate) 
sudo ip link set can0 up type can bitrate 500000 dbitrate 2000000 fd on
```

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/can_fd1.png"/></div>

**Passo 2.** Abra outro terminal para enviar o sinal.
```bash
cansend can0 123#1122334455667788
```

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/can_fd2.png"/></div>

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
