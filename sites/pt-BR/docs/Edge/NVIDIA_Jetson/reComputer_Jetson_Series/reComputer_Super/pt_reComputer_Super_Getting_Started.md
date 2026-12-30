---
description: Os computadores de IA na borda reComputer Super Jetson usam módulos Jetson Orin Nano ou NX, oferecem até 157 TOPS e oferecem suporte a LLMs, robótica e Jetpack 6.2.
title: Primeiros passos com o reComputer Super
keywords:
  - reComputer Super
  - Primeiros passos com o reComputer Super
  - Super
image: https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/super2.webp
slug: /recomputer_jetson_super_getting_started
sku: E2025032601,114110314,114110312,114110313,114110311
last_update:
  date: 11/27/2026
  author: Yaohui
createdAt: '2025-03-26'
updatedAt: '2026-11-27'
url: https://wiki.seeedstudio.com/pt-br/recomputer_jetson_super_getting_started/
---

import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

# Primeiros passos com o reComputer Super

<div align="center">
  <img width ="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/super/1.png" alt="Visão geral do produto reComputer Super"/>
</div>

A reComputer Super Série aprimora o reComputer Classic, oferecendo um aumento de até 1,7x no desempenho de IA, com 157 TOPS. Ela inclui modelos com Jetson Orin Nano (11410311, 11410312) e Jetson Orin NX (11410313, 11410314).
Projetada para desenvolvimento e produção, ela conta com uma ampla variedade de interfaces, incluindo M.2 Key E/M, duas portas Ethernet RJ45, Mini-PCIe, 4xUSB 3.2, HDMI 2.1, 4xCSI e CAN. Com Jetpack 6.2 e BSP do sistema operacional Linux pré-instalados, permite a entrada imediata no mercado.
Ela também oferece suporte integrado a uma ampla variedade de frameworks de LLM e IA física na borda, como NVIDIA, Hugging Face, ONNX, PyTorch e ROS2/1, combinando esses recursos multimodais com aplicações de robótica para enriquecer o desenvolvimento de IA física.

:::note
Opções de personalização disponíveis: identidade visual com logotipo, embalagem e gravação de firmware.
:::

<div class="get_one_now_container" style={{textAlign: 'center'}}>
<a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Super-Bundle.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong></a>
<a class="get_one_now_item" href="https://www.seeedstudio.com/fusion_branding_firmware.html?utm_source=wiki&utm_medium=button" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}>Personalize agora ➜</font></span></strong></a>
</div>

## Principais recursos  

### 🚀 ​**Aumento de desempenho**  

- ​**Aumento de 1,7x no desempenho de IA** em relação ao reComputer Classic, oferecendo ​**157 TOPS**  
- Equipado com ​**Jetson Orin Nano** (modelos: 11410311, 11410312) e ​**Jetson Orin NX** (modelos: 11410313, 11410314)  

### 🔌 ​**Ampla conectividade e interfaces**  

- ​**M.2 Key E/M** + ​**Mini-PCIe** para expansão  
- ​**Duas portas Ethernet RJ45** para conexão de rede de alta velocidade  
- ​**4x USB 3.2**, ​**HDMI 2.1**, ​**4x CSI** (interface serial de câmera)  
- Suporte a ​**barramento CAN** para aplicações industriais e de robótica  

### 🛠️ ​**Pronto para desenvolvimento e produção**  

- ​**Jetpack 6.2** e ​**BSP do sistema operacional Linux** pré-instalados para implantação imediata  
- Integração de IA na borda com os frameworks:  
  - ​**NVIDIA**, ​**Hugging Face**, ​**ONNX**, ​**PyTorch**  
  - ​**ROS2/1** para aplicações de robótica  
- Suporte ao desenvolvimento de ​**IA multimodal** e ​**IA física**  

### 🤖 ​**Otimizado para IA na borda e robótica**  

- Combina recursos de ​**LLM (modelo de linguagem de grande porte)** com ​**IA física** na borda  
- Ideal para robótica, automação industrial e inferência de IA em tempo real  
- Acelera a ​**entrada no mercado** com uma pilha de software pré-configurada  

:::tip

### ⚠️ Orientações sobre alimentação e acessórios  

#### 1. ​**Adaptador de energia**  

- ​**Jetson Orin Nano**: 12V 5A (conector cilíndrico 5525)  
- ​**Jetson Orin NX**: 19V 4,74A (conector cilíndrico 5525)  
- Sempre use ​**adaptadores oficiais** e atenda aos requisitos de alimentação.  

#### 2. ​**Cabo de alimentação CA**  

- Use cabos tipo trevo ​**específicos para a região**.  

#### 3. ​**Acessórios**  

- Use apenas acessórios ​**recomendados oficialmente** (por exemplo, câmeras e módulos sem fio) para obter desempenho e compatibilidade ideais.

:::

## Especificações

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <tbody>
    <tr>
      <th colSpan={5} style={{ fontSize: '24px', fontWeight: 'bold' }}>Sistema em módulo Jetson Orin Super</th>
    </tr>
    <tr>
      <th>Especificações</th>
      <th>reComputer Super J3010</th>
      <th>reComputer Super J3011</th>
      <th>reComputer Super J4011</th>
      <th>reComputer Super J4012</th>
    </tr>
    <tr>
      <td>Módulo</td>
      <td>NVIDIA Jetson Orin™ Nano 4GB</td>
      <td>NVIDIA Jetson Orin™ Nano 8GB</td>
      <td>NVIDIA Jetson Orin™ NX 8GB</td>
      <td>NVIDIA Jetson Orin™ NX 16GB</td>
    </tr>
    <tr>
      <td>Desempenho de IA</td>
      <td>34 TOPS</td>
      <td>67 TOPS</td>
      <td>117 TOPS</td>
      <td>157 TOPS</td>
    </tr>
    <tr>
      <td>GPU</td>
      <td>GPU de arquitetura NVIDIA Ampere com 512 núcleos e 16 núcleos Tensor</td>
      <td colSpan={3}>GPU de arquitetura NVIDIA Ampere com 1024 núcleos e 32 núcleos Tensor</td>
    </tr>
    <tr>
      <td>CPU</td>
      <td colSpan={2}>CPU Arm® Cortex®-A78AE v8.2 de 64 bits e 6 núcleos<br />1,5MB L2 + 4MB L3</td>
      <td>CPU Arm® Cortex®-A78AE v8.2 de 64 bits e 6 núcleos 1,5MB L2 + 4MB L3</td>
      <td>CPU Arm® Cortex®-A78AE v8.2 de 64 bits e 8 núcleos 2MB L2 + 4MB L3</td>
    </tr>
    <tr>
      <td>Frequência máxima da CPU</td>
      <td colSpan={2}>1,7 GHz (MAXN_SUPER)</td>
      <td colSpan={2}>2 GHz</td>
    </tr>
    <tr>
      <td>Memória</td>
      <td>4GB LPDDR5 de 64 bits<br />34 GB/s</td>
      <td>8GB LPDDR5 de 128 bits<br />68 GB/s</td>
      <td>8GB LPDDR5 de 128 bits 102,4GB/s</td>
      <td>16GB LPDDR5 de 128 bits 102,4GB/s</td>
    </tr>
    <tr>
      <td>Acelerador de aprendizado profundo</td>
      <td colSpan={2}>/</td>
      <td>1x NVDLA v2</td>
      <td>2x NVDLA v2</td>
    </tr>
    <tr>
      <td>Codificador de vídeo</td>
      <td colSpan={2}>1080p30 com suporte de 1 a 2 núcleos de CPU</td>
      <td colSpan={2}>1x 4K60 (H.265) | 3x 4K30 (H.265)<br />6x 1080p60 (H.265) | 12x 1080p30 (H.265)</td>
    </tr>
    <tr>
      <td>Decodificador de vídeo</td>
      <td colSpan={2}>1x 4K60 (H.265)<br />2x 4K30 (H.265)<br />5x 1080p60 (H.265)<br />11x 1080p30 (H.265)</td>
      <td colSpan={2}>1x 8K30 (H.265)<br />2x 4K60 (H.265)<br />4x 4K30 (H.265)<br />9x 1080p60 (H.265)<br />18x 1080p30 (H.265)</td>
    </tr>
    <tr>
      <td>CSI</td>
      <td colSpan={5}>Até 4 câmeras<br />(8 por canais virtuais)<br />8 vias MIPI CSI-2<br />D-PHY 2.1 (até 20Gbps)</td>
    </tr>
    <tr>
      <td>Características mecânicas</td>
      <td colSpan={5}>69,6mm x 45mm<br />Conector SO-DIMM de 260 pinos</td>
    </tr>
    <tr>
      <th colSpan={5} style={{ fontSize: '24px', fontWeight: 'bold' }}>Placa de suporte</th>
    </tr>
    <tr>
      <td>Armazenamento</td>
      <td colSpan={4}>1x M.2 KEY M PCIe (SSD M.2 NVMe 2280 de 128G incluído)</td>
    </tr>
    <tr>
      <td rowSpan={3}>Rede</td>
      <td>M.2 KEY E</td>
      <td colSpan={3}>1x M.2 Key E para módulo WiFi/Bluetooth</td>
    </tr>
    <tr>
      <td>Mini PCIe</td>
      <td colSpan={3}>1x mini-PCIe para módulo LTE 4G</td>
    </tr>
    <tr>
      <td>Ethernet</td>
      <td colSpan={3}>2x Ethernet Gigabit RJ45</td>
    </tr>
    <tr>
      <td rowSpan={11}>E/S</td>
      <td >USB</td>
      <td colSpan={3}>4x USB 3.2 tipo A (5Gbps); <br />1x USB 2.0 tipo C (modo de dispositivo/depuração);</td>
    </tr>
    <tr>
      <td>Câmera</td>
      <td colSpan={3}>4x MIPI CSI (2 vias, 15 pinos)</td>
    </tr>
    <tr>
      <td>CAN</td>
      <td colSpan={3}>1 x CAN (conector de 4 pinos)</td>
    </tr>
    <tr>
      <td>Tela</td>
      <td colSpan={3}>1x HDMI 2.1</td>
    </tr>
    <tr>
      <td>Ventoinha</td>
      <td colSpan={3}>1x conector de ventoinha de 4 pinos (5V PWM); <br />1x conector de ventoinha de 4 pinos (12V PWM);</td>
    </tr>
    <tr>
      <td>Porta de expansão</td>
      <td colSpan={3}>1x conector de expansão de 40 pinos;<br />1x conector de controle e UART de 12 pinos;</td>
    </tr>
    <tr>
      <td>RTC</td>
      <td colSpan={3}>1x RTC de 2 pinos;<br />1x soquete RTC</td>
    </tr>
    <tr>
      <td>LED</td>
      <td colSpan={3}>2x LED (PWR e ACT)</td>
    </tr>
    <tr>
      <td>Botão embutido</td>
      <td colSpan={3}>1x PWR;<br />1x RESET;</td>
    </tr>
    <tr>
      <td>Chave DIP</td>
      <td colSpan={3}>1x REC</td>
    </tr>
    <tr>
      <td>Orifício para antena</td>
      <td colSpan={3}>4x orifícios para antena</td>
    </tr>
    <tr>
      <td>Alimentação</td>
      <td colSpan={4}>Conector de alimentação CC cilíndrico 5525 de 12-19V </td>
    </tr>
    <tr>
      <td>Versão do Jetpack</td>
      <td colSpan={4}>Jetpack 6.2 </td>
    </tr>
    <tr>
      <td>Dimensões mecânicas</td>
      <td colSpan={4}>130mm x 120mm x 66mm</td>
    </tr>
    <tr>
      <td>Instalação</td>
      <td colSpan={4}>Mesa, montagem na parede</td>
    </tr>
    <tr>
      <td>Temperatura de operação</td>
      <td colSpan={4}>-10℃~60℃</td>
    </tr>
    <tr>
      <td>Garantia</td>
      <td colSpan={4}>2 anos</td>
    </tr>
    <tr>
      <td>Certificação</td>
      <td colSpan={4}>CE,FCC,RoHS,REACH,Telec, KC, teste de vibração (GB/T 2423)</td>
    </tr>
  </tbody>
</table>
</div>

## Explorador 3D interativo

Explore a reComputer Super Série em um visualizador 3D interativo. Gire o dispositivo, examine as interfaces de hardware, visualize a montagem explodida e saiba mais sobre os módulos compatíveis.

<div
  style={{
    width: '100%',
    height: 'clamp(620px, 70vw, 760px)',
    overflow: 'hidden',
    border: '1px solid #4a525b',
    borderRadius: '12px',
    margin: '24px 0',
    background: '#0b1015'
  }}
>
  <iframe
    src="https://youjiang.cloud/?embed=1#viewer"
    title="reComputer Super Series Interactive 3D Explorer"
    loading="lazy"
    allow="fullscreen"
    allowFullScreen
    scrolling="no"
    style={{
      width: '100%',
      height: '100%',
      border: 0,
      display: 'block'
    }}
  />
</div>

<div align="center">
  <a
    href="https://youjiang.cloud/#viewer"
    target="_blank"
    rel="noopener noreferrer"
  >
    Abra o explorador 3D em uma nova janela ↗
  </a>
</div>

## Uso das interfaces de hardware

:::info
Para especificações detalhadas e instruções sobre cada interface de hardware, consulte [o guia de uso das interfaces de hardware](https://wiki.seeedstudio.com/pt-br/recomputer_jetson_super_hardware_interfaces_usage/).
:::

## Gravar o sistema operacional JetPack

### Módulos compatíveis

- [Módulo NVIDIA® Jetson Orin™ Nano 4GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-4GB-Module-p-5553.html)
- [Módulo NVIDIA® Jetson Orin™ Nano 8GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-8GB-Module-p-5551.html?___store=retailer)
- [Módulo NVIDIA® Jetson Orin™ NX 8GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-8GB-p-5522.html)
- [Módulo NVIDIA® Jetson Orin™ NX 16GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-16GB-p-5523.html)

### Pré-requisitos

- PC host com Ubuntu
- reComputer Super
- Cabo USB tipo C para transmissão de dados

:::info

Recomendamos que você use dispositivos host físicos com Ubuntu em vez de máquinas virtuais.
Consulte a tabela abaixo para preparar a máquina host.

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

Aqui, precisamos baixar para o PC com Ubuntu a imagem do sistema correspondente ao módulo Jetson que estamos usando:

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>Versão do JetPack</th>
      <th>Módulo Jetson</th>
      <th>Link de download 1</th>
      <th>SHA256</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowSpan={4}>7.2</td>
      <td>Orin Nano 4GB (J3010)</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQAJ2OWc4JSuQZqSDwD2wpS3AfJ6gxAYvPIZebMV_qwSMRE">Baixar</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>7ca15e6d7a5d56edaf14ba6c89653da8ab5c9609cbc8b0e7122bad32a4906a9d</td>
    </tr>
    <tr>
      <td>Orin Nano 8GB (J3011)</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQCgyfuv-RpyRK3mKZFIPHL7AcKf11k-PWbWEbgSXoOpdpw">Baixar</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>f52939a539a01ca33cd930760d3cec405950df8c70959da3d3623a9a56f1ae77</td>
    </tr>
    <tr>
      <td>Orin NX 8GB (J4011)</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQCZU-s3PwuVRa0LXRyQJA16ASqYNUzgf4k7BwvsISfgcUk">Baixar</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>4c89e708fd7432916b3dc305bb164ba3a35b6d685235aa2e75860b2ce0fa081d</td>
    </tr>
    <tr>
      <td>Orin NX 16GB (J4012)</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQAsDMK2qkVTSL_4ASUPHHVOAbVsMniSE0fEKJMvMDVT7aw">Baixar</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>b8f2b2d096bf96c11f31d0db110a854330db58f0959948b302cc3081a0144c55</td>
    </tr>
    <tr>
      <td rowSpan={4}>6.2</td>
      <td> Orin Nano 4GB</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQC_1-Pv5_FDR4n5j9gQV5KQAZ_mvUQAiacz_5QTE0xdeQ8?e=LkQBPH">Baixar</a></td>
      <td>7a1f2085f50d77e5d86d3f01ccdc1255<br />c90a7c7d22a6ab7e4c4e3263e3148670</td>
    </tr>
    <tr>
      <td>Orin Nano 8GB</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQCkqeSMa1GUQ57Y0K-pz0GtAYgobLanXDHP_d-rJIAzkcY?e=VqEnca">Baixar</a></td>
      <td>d26cbf4e16b9d5879e4b737754f65bb0<br />ea485b98760a1aa0657e07054efd8877</td>
    </tr>
    <tr>
      <td>Orin NX 8GB</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQAuSOue4x97QKJGLUkBabdzAamlCy6twJd68P69GlaTzws?e=hw82Sw">Baixar</a></td>
      <td>55a559dc6736650d45c2d787265c7e2c<br />36cd2d7f233ae58b00364aec7d82455c</td>
    </tr>
    <tr>
      <td>Orin NX 16GB</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQAdI1ka4kNkRb8wipNloxXOAUAyCwTYci47z_eLpjvh1iQ?e=9YQ5nm">Baixar</a></td>
      <td>51f816d57dedd6e2305acd0ae8e0ffdc<br />19aec7319e351b7a70489f7eab8d69c6</td>
    </tr>
  </tbody>
</table>
</div>

:::danger
Os arquivos de imagem do JetPack são grandes e podem levar cerca de 60 minutos para baixar. Aguarde a conclusão do download.
:::

:::info
Para verificar a integridade do firmware baixado, você pode comparar o valor do hash SHA256.

Em uma máquina host com Ubuntu, abra o terminal e execute o comando `sha256sum <File>` para obter o valor do hash SHA256 do arquivo baixado. Se o hash resultante corresponder ao hash SHA256 fornecido na wiki, isso confirma que o firmware baixado está completo e intacto.
:::

### Entrar no modo de recuperação forçada

:::info
Antes de prosseguir com as etapas de instalação, precisamos garantir que a placa esteja no modo de recuperação forçada.
:::

<details>

<summary> Passo a passo </summary>

**Etapa 1.** Coloque a chave no modo RESET.

<div align="center">
  <img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/flash.jpg" alt="Procedimento de gravação no modo de recuperação forçada"/>
</div>

**Etapa 2.** Ligue o reComputer Super conectando o cabo de alimentação.

**Etapa 3.** Conecte o Super ao PC host com Ubuntu usando um cabo USB tipo C para transmissão de dados.

**Etapa 4.** No PC host com Linux, abra uma janela do terminal e digite o comando `lsusb`. Se o resultado contiver uma das saídas a seguir, de acordo com o SoM Jetson utilizado, a placa estará no modo de recuperação forçada.

- Para Orin NX 16GB: **0955:7323 NVidia Corp**
- Para Orin NX 8GB: **0955:7423 NVidia Corp**
- Para Orin Nano 8GB: **0955:7523 NVidia Corp**
- Para Orin Nano 4GB: **0955:7623 NVidia Corp**

A imagem abaixo é referente ao Orin Nano 8GB

<div align="center">
  <img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/lsusb_f.png" alt="saída de terminal do lsusb mostrando o dispositivo de recuperação NVIDIA"/>
</div>

</details>

### Gravar no Jetson

**Etapa 1:** Extraia o arquivo de imagem baixado:

```bash
cd <path-to-image>
sudo tar xpf mfi_xxxx.tar.gz
# For JetPack 6.2 example: sudo tar xpf mfi_recomputer-super-orin-nx-16g-j401-6.2-36.4.3-2026-02-05.tar.gz
# For JetPack 7.2 example: sudo tar xpf mfi_recomputer-super-orin-nx-16g-j401-7.2.0-39.2.0-2026-11-19.tar.gz
```

**Etapa 2:** Execute o comando a seguir para gravar o sistema JetPack no SSD NVMe:

```bash
cd mfi_xxxx
# For example: cd mfi_recomputer-orin-super-j401
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --massflash 1 --network usb0  --showlogs
```

Você verá a saída a seguir se o processo de gravação for bem-sucedido

<div align="center"><img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-J4012/4.png" alt="Comando de terminal cd mfi_recomputer-orin-super-j401"/></div>

:::note
O comando de gravação pode levar de 2 a 10 minutos para ser executado.
:::

**Etapa 3:** Conecte o monitor usando um cabo HDMI e conclua a configuração inicial do sistema reComputer Super:

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J401/jetpack6_configuration.png" alt="Configuração do JetPack 6 para reComputer Orin Super J401"/>
</div>

:::info
Conclua a **configuração do sistema** de acordo com suas necessidades.
:::

## Uso das interfaces de hardware

:::info
Se quiser saber mais sobre as especificações detalhadas e o uso das interfaces de hardware, consulte [esta wiki](https://wiki.seeedstudio.com/pt-br/recomputer_jetson_super_hardware_interfaces_usage/).
:::

## Recursos

- [Ficha técnica do reComputer Super](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_super_user_manual.pdf)
- [Esquema](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20Super%20J401_v1.0_SCH_PDF_250401.pdf)
- [Arquivo 3D](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20Super%20J401.stp)
- [Documento mecânico do reComputer Super](https://files.seeedstudio.com/products/NVIDIA-Jetson/Mechanical_reComputer_Super.dxf)
- [Documento mecânico da PCBA do reComputer Super](https://files.seeedstudio.com/products/NVIDIA-Jetson/Mechanical_reComputer_Super_PCBA.dxf)
- [Casos de sucesso do Seeed Nvidia Jetson](https://www.seeedstudio.com/blog/wp-content/uploads/2023/07/Seeed_NVIDIA_Jetson_Success_Cases_and_Examples.pdf)
- [Resumo de uma página do Seeed Jetson](https://files.seeedstudio.com/wiki/Seeed_Jetson/Seeed-Jetson-one-pager.pdf)

<JetsonLeadQuote
  buttonText="Request Quote of Customization"
  imageSrc="https://files.seeedstudio.com/wiki/JetsonLeadQuote-Component/NVIDIA_Jetson.jpg"
  imageAlt="Request Quote for Jetson"
  triggerValue={typeof window !== 'undefined' ? window.location.href : ''}
/>

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes formas de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
