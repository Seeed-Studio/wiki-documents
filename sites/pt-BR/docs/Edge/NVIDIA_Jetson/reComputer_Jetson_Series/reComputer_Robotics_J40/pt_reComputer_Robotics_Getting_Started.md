---
description: 'Comece a usar o reComputer Robotics J401: especificações, módulos Orin Nano e NX, gravação do JetPack 7.2, visão geral do hardware e verificações da primeira inicialização.'
title: Primeiros passos com o reComputer Robotics
tags:
  - J401-Robotics carrier board
  - Jetson
  - Robotics
  - reComputer
  - reComputer Robotics
image: https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/recomputer-robotics_2.webp
slug: /recomputer_robotics_j401_getting_started
sku: 100071398, 114110310, 100026552
last_update:
  date: 11/27/2026
  author: Zibo
createdAt: '2025-08-06'
updatedAt: '2026-11-27'
url: https://wiki.seeedstudio.com/pt-br/recomputer_robotics_j401_getting_started/
---
<div style={{ textAlign: "justify" }}>
O reComputer Robotics J401 é uma placa de suporte compacta e de alto desempenho para IA na borda, projetada para robótica avançada. Compatível com os módulos NVIDIA Jetson Orin Nano/Orin NX no modo Super/MAXN, oferece até 157 TOPS de desempenho em IA. Equipada com amplas opções de conectividade, incluindo duas portas Gigabit Ethernet, slots M.2 para módulos 5G e Wi-Fi/BT, 6 portas USB 3.2, CAN, GMSL2 (por meio de expansão opcional), I2C e UART, ela funciona como um poderoso cérebro robótico capaz de processar dados complexos de diversos sensores. Com JetPack 6 e Linux BSP pré-instalados, garante uma implantação sem complicações.​
</div>

<div align="center">
  <img alt="reComputer Robotics J401 enclosure with the NVIDIA Jetson Orin Nano / Orin NX badge, front ports visible" width ="600" src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/-/1-114110310-recomputer-robotics_2.jpg"/>  
</div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
<a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Robotics-J4012-p-6505.html" target="_blank">
<strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
</a></div>

<!-- Links de compra -->

## Recursos

- **Projeto de hardware robusto**: Um computador compacto e de alto desempenho para IA na borda, com módulo NVIDIA® Jetson™ Orin™ NX de 16 GB no modo Super/MAXN, oferecendo até 157 TOPS de desempenho em IA.
- **Múltiplas interfaces para robótica**: Inclui duas portas RJ45, slots M.2 para módulos 5G/Wi-Fi/BT, 6x USB 3.2, 2x CAN, GMSL2 (adquirido separadamente), I2C e UART, funcionando como um poderoso cérebro robótico.
- **Configuração de software**: JetPack 6.2 e Linux BSP pré-instalados para uma implantação sem complicações.
- **Aplicação e benefício**: Ideal para o desenvolvimento rápido de robôs autônomos, acelerando o lançamento no mercado com interfaces prontas para uso e frameworks de IA otimizados.
- **Ampla faixa de operação**: Opera de forma confiável em temperaturas de -20°C a 60°C no modo de 25 W e de -20°C a 50°C no modo de 40 W

## Especificações

### Especificações da placa de suporte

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
      <td>1x M.2 KEY M PCIe (SSD M.2 NVMe 2280 de 128 GB incluído)</td>
    </tr>
    <tr>
      <th rowSpan="3">Rede</th>
      <td>M.2 KEY E</td>
      <td>1x M.2 Key E para módulo Wi-Fi/Bluetooth</td>
    </tr>
    <tr>
      <td>M.2 KEY B</td>
      <td>1x M.2 Key B para módulo 5G</td>
    </tr>
    <tr>
      <td>Ethernet</td>
      <td>2x RJ45 Gigabit Ethernet</td>
    </tr>
    <tr>
      <th rowSpan="13">E/S</th>
      <td>USB</td>
      <td>6x USB 3.2 tipo A (5 Gbps);<br />1x USB 3.0 tipo C (host/DP 1.4);<br />1x USB 2.0 tipo C (modo dispositivo/depuração)</td>
    </tr>
    <tr>
      <td>Câmera</td>
      <td>1x GMSL2 4 em 1 (mini fakra) (placa opcional)</td>
    </tr>
    <tr>
      <td>CAN</td>
      <td>2x CAN0 (XT30(2+2));<br />3x CAN1 (conector GH 1.25 de 4 pinos)</td>
    </tr>
    <tr>
      <td>Vídeo</td>
      <td>1x DP1.4 (host tipo C)</td>
    </tr>
    <tr>
      <td>UART</td>
      <td>1x conector UART GH 1.25 de 4 pinos</td>
    </tr>
    <tr>
      <td>I2C</td>
      <td>2x conector I2C GH 1.25 de 4 pinos</td>
    </tr>
    <tr>
      <td>Ventoinha</td>
      <td>1x conector de ventoinha de 4 pinos (5 V PWM);<br />1x conector de ventoinha de 4 pinos (12 V PWM)</td>
    </tr>
    <tr>
      <td>Porta de expansão</td>
      <td>1x conector de expansão para câmera (para placa GMSL2)</td>
    </tr>
    <tr>
      <td>RTC</td>
      <td>1x RTC de 2 pinos;<br />1x soquete RTC</td>
    </tr>
    <tr>
      <td>LED</td>
      <td>3x LED (PWR, ACT e LED do usuário)</td>
    </tr>
    <tr>
      <td>Botão embutido</td>
      <td>1x PWR;<br />1x RESET</td>
    </tr>
    <tr>
      <td>Chave DIP</td>
      <td>1x REC</td>
    </tr>
    <tr>
      <td>Orifício para antena</td>
      <td>5x orifício para antena</td>
    </tr>
    <tr>
      <th rowSpan="1">Alimentação</th>
      <td colSpan="2">19-54 V XT30(2+2) (cabo XT30 para conector de alimentação CC 5525 incluído)</td>
    </tr>
    <tr>
      <th rowSpan="1">Versão do JetPack</th>
      <td colSpan="2">JetPack 6 pré-instalado; compatível com JetPack 7.2</td>
    </tr>
    <tr>
      <th rowSpan="3">Características mecânicas</th>
      <td>Dimensões (L x P x A)</td>
      <td>115 mm x 115 mm x 38 mm</td>
    </tr>
    <tr>
      <td>Peso</td>
      <td>1100 g</td>
    </tr>
    <tr>
      <td>Instalação</td>
      <td>Mesa, montagem na parede</td>
    </tr>
    <tr>
      <th rowSpan="1">Temperatura de operação</th>
      <td colSpan="2">-20℃~60℃ (modo de 25 W);<br />-20℃~55℃ (modo de 40 W);<br />-20℃~50℃ (modo MAXN);<br />(com dissipador de calor do reComputer Robotics com ventoinha)</td>
    </tr>
    <tr>
      <th rowSpan="1">Garantia</th>
      <td>2 anos</td>
    </tr>
    <tr>
      <th rowSpan="1">Certificação</th>
      <td>RoHS, REACH, CE, FCC, UKCA, KC</td>
    </tr>
  </tbody>
</table>

## Visão geral do hardware

<div align="center">
  <img alt="Front panel of the reComputer Robotics J401 with CAN0 and CAN1 called out" width ="1000" src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/image-114110308_1.jpeg"/>  
</div>

<div align="center">
  <img alt="Rear view of the J401 carrier board labelled with the Orin module, 2x XT30, CAN, UART, IIC headers and the 5V/12V PWM fan connectors" width ="1000" src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/image-robotic-1.jpeg"/>  
</div>

<div align="center">
  <img alt="Top view of the J401 carrier board labelled with the USB, RTC, M.2 Key B/E/M slots, RJ45, camera expansion header and DIP switch" width ="1000" src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/image-robotic-2.jpeg"/>  
</div>

## Gravar o sistema operacional JetPack

### Módulos compatíveis

- [Módulo NVIDIA® Jetson Orin™ Nano de 4 GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-4GB-Module-p-5553.html)
- [Módulo NVIDIA® Jetson Orin™ Nano de 8 GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-8GB-Module-p-5551.html?___store=retailer)
- [Módulo NVIDIA® Jetson Orin™ NX de 8 GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-8GB-p-5522.html)
- [Módulo NVIDIA® Jetson Orin™ NX de 16 GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-16GB-p-5523.html)

### Pré-requisitos

- Computador host com Ubuntu
- reComputer Robotics
- Módulo NVIDIA® Jetson Orin™ Nano/NX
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

### Preparar a imagem do JetPack

Aqui, precisamos baixar para o computador Ubuntu a imagem do sistema correspondente ao módulo Jetson que estamos usando:

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>Versão do JetPack</th>
      <th>Módulo Jetson</th>
      <th> GMSL </th>
      <th>Link de download 1</th>
      <th>SHA256</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowSpan={4}>6.2</td>
      <td> Orin Nano 4GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQBwi3AQXJiaTZiPQaKocDSkAciLsok9znKGnAPczuZ_IfY?e=S2v5QV">Baixar</a></td>
      <td style={{overflowWrap: 'anywhere'}}>c63d1219531245abecc7bbdcafc73d34<br />f75547454c7af85de40f08396a87e5ee</td>
    </tr>
    <tr>
      <td>Orin Nano 8GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQB8NF028_DESZJ9WwSg2Q34AVCNXeZFkwJi8pbvCOcX4cI?e=Zahpfm">Baixar</a></td>
      <td style={{overflowWrap: 'anywhere'}}>5d1f3cd28eb44ca60132c87ccce5acaf<br />806ee945b486df9061a34de73fbb582b</td>
    </tr>
    <tr>
      <td>Orin NX 8GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQAakIBc6l2wS7qKAy-1ZeHPAbTtT8XLYaIgITvBGy8vezo?e=mPygXS">Baixar</a></td>
      <td style={{overflowWrap: 'anywhere'}}>e7f0c8e6b578d411f81122879f92c766<br />6adfada5ed493a4cc458dc169ca8c1b7</td>
    </tr>
    <tr>
      <td>Orin NX 16GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQBnWlTaU6nIQLDOcM2KRQM6AQ6A-ODC8DnWFKRSfW8vRmc?e=1AAVH8">Baixar</a></td>
      <td style={{overflowWrap: 'anywhere'}}>b08cbdad8ab6e50222146d3175a9d262<br />7d499bf1d67cfaf69cc737b5bfa9e33a</td>
    </tr>
    <tr>
      <td rowSpan={4}>7.2</td>
      <td>Orin Nano 4GB (J3010)</td>
      <td>✅</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQA-2O74DXkSTp_gVyfbPTQsAZMxA6lcFT31M-4_tWNoXAQ">Baixar</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>2cc433a22e2966e0f6eefab22d344adbda2d8bfc984268439ba1fa039a6197b5</td>
    </tr>
    <tr>
      <td>Orin Nano 8GB (J3011)</td>
      <td>✅</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQChCUynXPIQRanM6qJwgo4EAdibbuHZHvsmxplgMchIhao">Baixar</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>3740695ac249acc97808801304029b10fd4a28061b438362dd7d584c774735b9</td>
    </tr>
    <tr>
      <td>Orin NX 8GB (J4011)</td>
      <td>✅</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQAcbCDN78XVR4tfWz6ci3LaAZSSW9QnYA5gRyV6FEsFWwo">Baixar</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>95c33335c473e17c7244851030a5b10a7db94b805bffca2c4cc3b6f91ff05b4d</td>
    </tr>
    <tr>
      <td>Orin NX 16GB (J4012)</td>
      <td>✅</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQBWcZ484WLCQo7dVS9cZ1dkASdApXEdy48PYh74pdYVPzM">Baixar</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>7bef9d165a62fc8d0d899b22530598f90f412bd00450bf0b92be10049a3f7735</td>
    </tr>
  </tbody>
</table>
</div>

:::danger
O arquivo de imagem do JetPack é grande e pode levar cerca de 60 minutos para ser baixado. Aguarde a conclusão do download.
:::

:::info
Para verificar a integridade do firmware baixado, você pode comparar o valor do hash SHA256.

Em um computador host com Ubuntu, abra o terminal e execute o comando `sha256sum <File>` para obter o valor do hash SHA256 do arquivo baixado. Se o hash resultante corresponder ao hash SHA256 fornecido na wiki, isso confirma que o firmware baixado está completo e íntegro.
:::

### Entrar no modo de recuperação forçada

:::info
Antes de prosseguir com as etapas de instalação, precisamos garantir que a placa esteja no modo de recuperação forçada.
:::

<details>

<summary> Passo a passo </summary>

**Etapa 1.** Coloque a chave no modo RESET.

<div align="center">
  <img alt="J401 carrier board with the switch set to RESET mode and the USB Type-C flash port marked" width="{600}" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/flash1.jpg" />
</div>

**Etapa 2.** Ligue a placa de suporte conectando o cabo de alimentação.

**Etapa 3.** Conecte a placa ao computador host com Ubuntu usando um cabo USB Type-C para transmissão de dados.

**Etapa 4.** No computador host com Linux, abra uma janela do terminal e digite o comando `lsusb`. Se o resultado contiver uma das saídas a seguir, de acordo com o SoM Jetson utilizado, a placa estará no modo de recuperação forçada.

- Para Orin NX 16GB: **0955:7323 NVidia Corp**
- Para Orin NX 8GB: **0955:7423 NVidia Corp**
- Para Orin Nano 8GB: **0955:7523 NVidia Corp**
- Para Orin Nano 4GB: **0955:7623 NVidia Corp**

A imagem abaixo é referente ao Orin Nano 8GB

<div align="center">
  <img alt="lsusb output with the NVIDIA Corp. APX device highlighted, confirming the board is in recovery mode" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/lsusb_f.png"/>
</div>

</details>

### Gravar no Jetson

**Etapa 1:** Extraia o arquivo de imagem baixado:

```bash
cd <path-to-image>
sudo tar xpf mfi_xxxx.tar.gz
# For example: sudo tar xpf mfi_recomputer-robo-orin-nano-8g-j401-gmsl-6.2-36.4.3-2026-02-06.tar.gz
# For JetPack 7.2 example: sudo tar xpf mfi_recomputer-robo-orin-nano-8g-j401-gmsl-7.2.0-39.2.0-2026-11-16.tar.gz
```

**Etapa 2:** Execute o comando a seguir para gravar o sistema JetPack no SSD NVMe:

```bash
cd mfi_xxxx
# For example: cd mfi_recomputer-orin-robotics-j401-gmsl
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --massflash 1 --network usb0  --showlogs
```

Você verá a saída a seguir se o processo de gravação for bem-sucedido

<div align="center"><img alt="Terminal log of the flash script ending with the message that flashing completed" width ="800" src="https://files.seeedstudio.com/wiki/reComputer-J4012/4.png"/></div>

:::note
O comando de gravação pode levar de 2 a 10 minutos para ser executado.
:::

**Etapa 3:** Conecte o Robotics J401 a uma tela usando o adaptador PD para HDMI em uma tela com entrada HDMI, ou conecte-o diretamente a uma tela com entrada PD usando o cabo PD, e conclua a configuração inicial:

<div align="center">
  <img alt="JetPack 6 first-boot configuration wizard on a display connected over HDMI" width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J401/jetpack6_configuration.png"/>
</div>

:::info
Conclua a **configuração do sistema** de acordo com suas necessidades.
:::

## Uso das interfaces de hardware

:::info
Se quiser saber mais sobre as especificações detalhadas e o uso das interfaces de hardware, consulte [esta wiki](https://wiki.seeedstudio.com/pt-br/recomputer_jetson_robotics_j401_getting_started/#uso-das-interfaces).
:::

## Perguntas frequentes

**O que vem instalado no dispositivo de fábrica?**
O JetPack 6.2 com o BSP Linux da Seeed vem pré-instalado, portanto a unidade inicializa na área de trabalho do Ubuntu sem necessidade de gravação. O JetPack 7.2 é compatível, mas precisa ser gravado a partir de um computador host.

**Quais variantes de módulo posso encomendar?**
Orin Nano 4GB, Orin Nano 8GB, Orin NX 8GB e Orin NX 16GB. As unidades montadas com uma placa de expansão para câmeras GMSL usam uma imagem separada do JetPack 6.2 que inclui o driver GMSL.

**Qual versão do Ubuntu devo usar no host para gravar o JetPack 7.2?**
Ubuntu 20.04, 22.04 e 24.04 funcionam para a gravação e os componentes do dispositivo de destino. O Ubuntu 24.04 está limitado a essas duas etapas — use o 20.04 ou o 22.04 se o host também precisar de componentes de desenvolvimento.

**Preciso executar uma etapa de recuperação separada antes da gravação?**
Sim. Coloque a chave no modo RESET, conecte o cabo de dados USB Type-C ao host e confirme que o módulo aparece em `lsusb` antes de executar o script de gravação.

**Onde estão as pinagens das interfaces e os comandos de teste?**
Eles estão na página de interfaces de hardware, vinculada em Recursos relacionados. Ela abrange M.2 Key M/B/E, CAN e CAN FD, UART, I2C, USB, Ethernet e o conector de 40 pinos.

## Recursos relacionados

- [Uso das interfaces de hardware do reComputer Robotics J401](/pt-br/recomputer_robotics_j401_getting_started/)
- [Use várias câmeras GMSL no Jetson com a placa de expansão GMSL](/pt-br/multiple_cameras_with_jetson/)
- [Implemente a comunicação EtherCAT no reComputer](/pt-br/recomputer_ethercat_communication/)
- [Página do produto reComputer Robotics J4012](https://www.seeedstudio.com/reComputer-Robotics-J4012-p-6505.html)
- [Repositório e discussões do wiki-documents](https://github.com/Seeed-Studio/wiki-documents/discussions/69)

## Recursos

- [Esquema da placa de suporte do reComputer Robotics J401](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20Robotics%20J401_V1.0_SCH_250421.pdf)
- [Ficha técnica da placa de suporte do reComputer Robotics J401](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_robotics_J401_datasheet.pdf)
- [Arquivo 3D do reComputer Robotics](https://files.seeedstudio.com/products/NVIDIA-Jetson/recomputer_robotics_j401.stp)
- [Documento mecânico da PCBA do reComputer Robotics](https://files.seeedstudio.com/products/NVIDIA-Jetson/Mechanical_reComputer_Robotics_PCBA.dxf)
- [Catálogo de produtos Seeed NVIDIA Jetson](https://files.seeedstudio.com/wiki/Seeed_Jetson/Seeed_NVIDIA_Jetson_Catalog_in_Robotics_and_Edge_AI.pdf)
- [Comparação do Nvidia Jetson](https://www.seeedstudio.com/blog/nvidia-jetson-comparison-nano-tx2-nx-xavier-nx-agx-orin/)
- [Casos de sucesso do Seeed Nvidia Jetson](https://www.seeedstudio.com/blog/wp-content/uploads/2023/07/Seeed_NVIDIA_Jetson_Success_Cases_and_Examples.pdf)
- [Resumo de uma página do Seeed Jetson](https://files.seeedstudio.com/wiki/Seeed_Jetson/Seeed-Jetson-one-pager.pdf)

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
