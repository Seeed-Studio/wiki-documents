---
description: O reSpeaker Flex é um poderoso sistema de voz modular com XMOS XVF3800 e conjuntos intercambiáveis de 4 microfones circulares e lineares para captura precisa de áudio em 360° ou direcional, ideal para robótica e dispositivos inteligentes.
title: Primeiros passos com o reSpeaker Flex
keywords:
  - reSpeaker flex
  - xvf3800
image: https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Circular-4withXIAOESP32S3.jpg
slug: /respeaker_flex_introduction
sku: 100005504,100099135,100070894,100026178
last_update:
  date: 03/26/2026
  author: Kasun Thushara
createdAt: '2026-03-26'
updatedAt: '2026-11-03'
url: https://wiki.seeedstudio.com/pt-br/respeaker_flex_introduction/
---
# Primeiros passos com o reSpeaker Flex

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/flex-banner.jpg" alt="pir" width={800} height="auto" /></p>

O reSpeaker Flex é um sistema modular de processamento de voz com arquitetura dividida, baseado no processador XMOS XVF3800 e projetado especificamente para robôs e terminais de interação inteligentes. Ao contrário dos conjuntos de microfones convencionais integrados, o Flex separa a placa principal de processamento da placa do conjunto de microfones. As duas são conectadas por um cabo flat FPC flexível, permitindo que o conjunto seja instalado em qualquer posição dentro do gabinete de um produto, enquanto os componentes eletrônicos de processamento ficam em outro local.
O sistema oferece duas configurações intercambiáveis de conjuntos de microfones: um **conjunto circular de 4 microfones** para captura omnidirecional em 360° e um **conjunto linear de 4 microfones** para captação direcional frontal com supressão traseira. Ambas as placas se conectam à mesma placa principal por meio de uma interface FPC padronizada de 24 pinos, e o sistema opera em modo USB (UAC 2.0 plug-and-play) ou I2S para integração embarcada. Um módulo XIAO ESP32S3 opcional pode ser soldado à placa principal para conectividade sem fio e controle expandido.

### Série de microfones circulares

<table align="center">
  <tr>
    <th>reSpeaker Flex XVF3800 Circular </th>
    <th>reSpeaker Flex XVF3800 Circular com XIAO ESP32S3</th>

  </tr>
  <tr>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Circular-4.jpg" style={{width:500, height:'auto'}}/></div></td>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Circular-4withXIAOESP32S3.jpg" style={{width:500, height:'auto'}}/></div></td>

  </tr>
  <tr>
    <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
      <a class="get_one_now_item" href="https://www.seeedstudio.com/reSpeaker-Flex-XVF3800-Circular-4-p-6737.html" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
      </a>
    </div></td>
    <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
      <a class="get_one_now_item" href="https://www.seeedstudio.com/reSpeaker-Flex-XVF3800-Circular-4-with-XIAO-ESP32S3-p-6739.html" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
      </a>
    </div></td>
        <td><div class="get_one_now_container" style={{textAlign: 'center'}}>

    </div></td>
  </tr>
</table>

### Série de microfones lineares

<table align="center">
  <tr>
    <th>reSpeaker Flex XVF3800 Linear</th>
    <th>reSpeaker Flex XVF3800 Linear com XIAO ESP32S3</th>

  </tr>
  <tr>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Linear-4.jpg" style={{width:500, height:'auto'}}/></div></td>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Linear-4withXIAOESP32S3.jpg" style={{width:500, height:'auto'}}/></div></td>

  </tr>
  <tr>
    <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
      <a class="get_one_now_item" href="https://www.seeedstudio.com/reSpeaker-Flex-XVF3800-Linear-4-p-6738.html" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
      </a>
    </div></td>
    <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
      <a class="get_one_now_item" href="https://www.seeedstudio.com/reSpeaker-Flex-XVF3800-Linear-4-with-XIAO-ESP32S3-p-6736.html" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
      </a>
    </div></td>
        <td><div class="get_one_now_container" style={{textAlign: 'center'}}>

    </div></td>
  </tr>
</table>

## Recursos

- **Design modular dividido**: a placa principal e a placa do conjunto de microfones são fisicamente separadas e conectadas por um cabo flat FPC, permitindo posicionamento flexível em qualquer gabinete de produto

- **Opções de configuração de microfones**: alterne entre um conjunto circular de 4 microfones (captação em 360°, espaçamento de 44 mm) ou um conjunto linear de 4 microfones (direcionalidade frontal de 180°, espaçamento de 33 mm) usando a mesma placa principal

- **Processamento de áudio XMOS XVF3800**: conjunto completo de recursos de AEC, AGC, DoA, formação de feixe multicanal, VAD, supressão de ruído e redução de reverberação

- **Dois modos de operação**: USB UAC 2.0 para conexão plug-and-play com PCs e SBCs; modo I2S para integração embarcada direta

- **Conectividade USB dupla**: a porta USB-C e a porta PH2.0 com trava oferecem suporte a áudio UAC 2.0 e atualização de firmware via DFU

- **Suporte ao XIAO ESP32S3 (opcional)**: o módulo soldável adiciona Wi-Fi/Bluetooth, com barramentos I2S e I2C conectados diretamente ao XVF3800 para controle sem fio e encaminhamento de áudio

- **Flexibilidade de firmware**: duas variantes de firmware USB (2 e 6 canais), firmware I2S, atualização DFU via dfu-util e persistência das configurações após desligar e ligar o dispositivo

- **SDK Python**: formato de gravação, volume, parâmetros de algoritmos e roteamento de canais ajustáveis via Python

- **Amplificador de alto-falante integrado**: permite acionar alto-falantes de 10 W e 4 ohms por meio de um conector JST, com saída AUX de 3,5 mm para fones de ouvido

:::note
Quando o conector de áudio de 3,5 mm e o alto-falante estão conectados ao mesmo tempo, o áudio é reproduzido apenas pelo conector de 3,5 mm
:::

## Componentes principais

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/main_noxiao.jpg" alt="pir" width={800} height="auto" /></p>

### Placa principal

| Componente / Recurso | Descrição |
|--------------------|------------|
| **Processador de áudio principal** | XMOS XVF3800 (firmware v3.2.1), responsável por todo o processamento digital de áudio, incluindo AEC, formação de feixe, DoA e supressão de ruído |
| **Codec de áudio** | TLV320AIC3104, responsável pela conversão de áudio e saída DAC |
| **Amplificador** |TPA3139D2  , amplificador classe D |
| **Interface FPC do conjunto de microfones** | Conector FPC de 24 pinos com trava, compatível com conjuntos de até 8 microfones e 2 linhas GPIO |
| **Porta USB-C** | Áudio UAC 2.0, atualização de firmware via DFU e alimentação |
| **Porta PH2.0** | Conector com trava; oferece o mesmo suporte a áudio UAC 2.0 e DFU que a porta USB-C |
| **Conector AUX de 3,5 mm** | Saída lateral para fones de ouvido acionada pelo DAC integrado |
| **Conector JST para alto-falante** | Conector de montagem vertical que aciona alto-falantes de até 10 W a 4 Ω; ponto de solda disponível para conexão direta de alto-falante |
| **Terminal de alimentação externa** | Fornece 12 V a todo o sistema e suporta cargas de alto-falante de 10 W (prioridade P1) |
| **Botão RST** | Reinicialização por hardware do XVF3800 |
| **Botão SafeMode (inicialização)** | Mantenha pressionado ao ligar para entrar no modo de segurança e recuperar o firmware |
| **LED PWR** | Indicador verde de alimentação ligada |
| **Ponto de depuração** | Ponto reservado para XMOS XTAG4 (não soldado na fábrica) |
| **Conectores de pinos de E/S do XMOS 3800** | Conectores de pinos e pontos de solda expostos para I2C, I2S, 5V/GND, pinos de alto-falante e demais E/S do XVF3800 |
| **Furos de montagem** | 4 furos de montagem M3 |
| **XIAO ESP32S3** | Permite soldar um XIAO ESP32S3 para uso como dispositivo host |
| **GPIO do XIAO ESP32S3** | Os GPIO restantes podem ser usados para expansão de E/S e periféricos |

### Placa do conjunto circular

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/flex_doa.jpg" alt="pir" width={800} height="auto" /></p>

| Componente / Recurso | Descrição |
|--------------------|------------|
| **Microfones** | 4 microfones PDM MEMS com espaçamento de 44 mm, dispostos em formato circular |
| **Padrão de captação** | Captura de áudio omnidirecional em 360° |
| **Interface** | Conector FPC para a placa principal |
| **Montagem** | 3 furos de montagem M3 para fixação em gabinete ou carcaça |

### Placa do conjunto linear

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/flex_linear.jpg" alt="pir" width={800} height="auto" /></p>

| Componente / Recurso | Descrição |
|--------------------|------------|
| **Microfones** | 4 microfones PDM MEMS com espaçamento de 33 mm, dispostos em formato linear |
| **Interface** | Conector FPC; o cabo pode ser direcionado pela lateral ou pela parte traseira |
| **Montagem** | 2 furos de montagem M3 |




### Suporte ao XIAO ESP32S3

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/xiao_esp32s3.png" alt="pir" width={700} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/header_pinout.jpg" alt="pir" width={800} height="auto" /></p>

A placa principal do reSpeaker Flex inclui uma área dedicada para soldar um módulo Seeed Studio XIAO ESP32S3, adicionando conectividade Wi-Fi e Bluetooth ao processamento de áudio do XVF3800. Os SKUs que incluem o XIAO (-C4-1 e -L4-1) são fornecidos com esse módulo pré-instalado; nos SKUs básicos (-C4-0 e -L4-0), a área permanece sem o módulo.
Quando o XIAO está instalado, as seguintes conexões são estabelecidas entre ele e o XVF3800:

- **Barramento I2S** — barramento duplo (reprodução e gravação) com BCLK, MCLK e LRCLK compartilhados para transmissão de áudio em ambas as direções
- **Barramento I2C** — para leitura e gravação dos parâmetros de configuração do XVF3800 a partir do XIAO
- **Linha RST** — o XIAO pode acionar uma reinicialização por hardware do XVF3800 por meio de um pino de E/S dedicado
- **E/S restantes do XIAO** — disponibilizadas em conectores de pinos e pontos de solda identificados para expansão pelo usuário

### Conector de pinos

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/pinheader_2.jpg" alt="pir" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/pinheader_1.png" alt="pir" width={600} height="auto" /></p>

### Cabo FPC de 24 pinos

A interface FPC do conjunto de microfones é um conector de 24 pinos com passo de 0,5 mm e trava, e o cabo flat FPC de 20 cm incluído na caixa é compatível com esse conector.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/24_fpc_cable.png" alt="pir" width={600} height="auto" /></p>

| Pino | Nome do sinal | Tipo | Descrição da função | Observações |
|-----|------------|------|----------------------|-------|
| 1 | MIC_VDD | Alimentação | Alimentação do microfone | Alimentação de 3,3 V |
| 2 | MIC_VDD | Alimentação | Alimentação do microfone | Pino duplo para maior estabilidade da alimentação |
| 3 | GND | GND | Terra de retorno da alimentação | GND da alimentação |
| 4 | MIC_CLK | Saída | Sinal de clock global | Sinal principal, 2–4 MHz |
| 5 | GND | GND | Terra de blindagem do clock | Terra dedicado para o clock |
| 6 | MIC_D1 | Entrada | Linha de dados 1 | Microfone CH1 |
| 7 | GND | GND | Terra de isolamento de D1 | |
| 8 | MIC_D2 | Entrada | Linha de dados 2 | Microfone CH2 |
| 9 | GND | GND | Terra de isolamento de D2 | |
| 10 | MIC_D3 | Entrada | Linha de dados 3 | Microfone CH3 |
| 11 | GND | GND | Terra de isolamento de D3 | |
| 12 | MIC_D4 | Entrada | Linha de dados 4 | Microfone CH4 |
| 13 | GND | GND | Terra de isolamento de D4 | |
| 14 | MIC_D5 | Entrada | Linha de dados 5 | Microfone CH5 |
| 15 | GND | GND | Terra de isolamento de D5 | |
| 16 | MIC_D6 | Entrada | Linha de dados 6 | Microfone CH6 |
| 17 | GND | GND | Terra de isolamento de D6 | |
| 18 | MIC_D7 | Entrada | Linha de dados 7 | Microfone CH7 |
| 19 | GND | GND | Terra de isolamento de D7 | |
| 20 | MIC_D8 | Entrada | Linha de dados 8 | Microfone CH8 |
| 21 | GND | GND | Terra de isolamento de D8 | |
| 22 | GPIO_1 | Entrada/saída | Entrada/saída de uso geral | Função de expansão |
| 23 | GPIO_2 | Entrada/saída | Entrada/saída de uso geral | Função de expansão |
| 24 | GND | GND | Terra de blindagem do GPIO | Absorve o ruído do GPIO |

## Primeiros passos

### Preparação do hardware

- Cabo USB tipo C
- Computador host ou Raspberry Pi

### Preparação do software

### Uso inicial

:::note
Para garantir o desempenho ideal de captação de voz e o funcionamento adequado dos algoritmos de áudio, certifique-se de que a abertura do microfone (entrada de som) na parte traseira do dispositivo esteja voltada para a fonte sonora. A abertura do microfone está localizada no lado em que o logotipo da Seeed Studio está impresso. 
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/array_mic_inlet.jpg" alt="pir" width={800} height="auto" /></p>
:::

#### Reinicialização

O botão de reinicialização (RST) executa uma reinicialização de hardware do reSpeaker Flex quando pressionado: ele reinicia o chip e inicializa o sistema novamente desde o início, como em um ciclo completo de desligamento e religamento.

#### Conexão do alto-falante

O reSpeaker Flex oferece duas interfaces de saída de áudio:

- **Conector JST para alto-falante:** Para conectar um alto-falante passivo.
- **Saída de áudio de 3,5 mm:** Para conectar fones de ouvido ou alto-falantes ativos.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/speaker-connection .jpg" alt="pir" width={600} height="auto" /></p>

:::note

**Como usar o cancelamento de eco acústico (AEC)**

Para usar o AEC, recomendamos conectar o alto-falante ao conector JST para alto-falante integrado ou à saída de áudio de 3,5 mm. Envie o áudio de reprodução para o reSpeaker Flex via USB ou I2S, dependendo do firmware em uso.

Com essa configuração, o reSpeaker Flex usa o áudio de reprodução como sinal de referência do AEC para reduzir os ecos acústicos captados pelos microfones. **Não é necessária nenhuma conexão adicional de sinal de referência.**

:::

#### Conexão FPC

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/fpc-cable-orientation.png" alt="pir" width={600} height="auto" /></p>

Antes de conectar o cabo FPC, identifique o lado dos contatos e o lado do reforço. Ao inserir o cabo no conector MIC, certifique-se de que os contatos expostos estejam voltados para os contatos metálicos dentro do conector, enquanto o lado do reforço fica voltado para fora.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/fpc-cable-connection.png" alt="pir" width={600} height="auto" /></p>

Para conectar o cabo FPC, primeiro desconecte a alimentação. Levante cuidadosamente a trava do conector MIC, insira o cabo na orientação correta e certifique-se de que ele esteja totalmente encaixado antes de fechar a trava.

Para desconectar o cabo FPC, primeiro desconecte a alimentação. Levante cuidadosamente a trava do conector MIC. Quando a trava estiver totalmente aberta, puxe o cabo cuidadosamente em linha reta, sem aplicar força excessiva.

:::note

Para evitar danos ao cabo FPC ou ao conector, observe as seguintes precauções:
- **Evite dobrar excessivamente**: Evite curvas acentuadas, dobras repetidas ou puxões excessivos no cabo FPC, especialmente perto do conector.
- **Manuseie a trava com cuidado**: Sempre abra a trava antes de inserir ou remover o cabo. Não force a entrada ou a saída do cabo enquanto a trava estiver fechada.

:::

#### Modo de segurança

O **modo de segurança** é um modo especial de recuperação do **reSpeaker Flex** que permite gravar firmware via **USB DFU** ou I2C para dispositivos como o **ESP32**.

Se você já gravou o **firmware I2S** e deseja voltar para o **firmware USB**, pode entrar no **modo de segurança** e gravar novamente o firmware USB usando **USB DFU**.

:::note

- Firmware USB
  - Suporta apenas USB DFU.
  - Você pode atualizar o dispositivo por meio de uma conexão USB.
  - Não suporta I2C DFU.
- Firmware I2S
  - Suporta I2C DFU.
  - Permite atualizações de firmware pela interface I2C.
  - Não suporta USB DFU.
- Firmware do modo de segurança
  - Armazenado na partição de fábrica.
  - Suporta USB DFU e I2C DFU.
  - Este é o firmware de recuperação mais flexível.

:::

**Use o modo de segurança nas seguintes situações**

- Seu firmware **não está funcionando corretamente** (por exemplo, **o USB não é detectado**).
- Você precisa **gravar um novo firmware**, mas o firmware atual **não está respondendo**.
- Você **gravou o firmware errado por engano** e deseja recuperar o dispositivo.

 **Como entrar no modo de segurança**

- **Desligue** completamente o dispositivo.
- **Pressione e mantenha pressionado o botão Boot**.
- Enquanto mantém o **botão Boot pressionado, reconecte a alimentação.**
Use a ferramenta de linha de comando DFU util para verificar as partições DFU; consulte a seção **Instalar o DFU Util** abaixo para obter mais detalhes.

### Atualizar o firmware

Três versões de firmware estão disponíveis no repositório oficial do GitHub. Você pode escolher e gravar o firmware adequado de acordo com os requisitos da sua aplicação. Para obter mais detalhes e fazer downloads, acesse o [link](https://github.com/respeaker/reSpeaker_Flex) do GitHub.

:::note
Certifique-se de baixar o repositório inteiro.
:::

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
<TabItem value="USB" label="USB">

O firmware USB foi projetado para uso com sistemas operacionais host como **Windows, Linux e macOS** ao se comunicar pela interface de hardware USB.
Você pode consultar esses arquivos de firmware neste link

| Firmware                         | Canais | Observações                                                   |
|----------------------------------|----------|---------------------------------------------------------|
| respeaker_flex_ua-io16-6ch-cir.bin | 6 canais | 16 kHz, 6 canais usando matriz circular de microfones             |
| respeaker_flex_ua-io16-6ch-lin.bin | 6 canais | 16 kHz, 6 canais usando matriz linear de microfones               |
| respeaker_flex_ua-io16-cir.bin     | 2 canais | 16 kHz, saída de 2 canais usando matriz circular de microfones          |
| respeaker_flex_ua-io16-lin.bin     | 2 canais | 16 kHz, saída de 2 canais usando matriz linear de microfones            |
| respeaker_flex_ua-io48-cir.bin     | 2 canais | 48 kHz, saída de 2 canais usando matriz circular de microfones          |
| respeaker_flex_ua-io48-lin.bin     | 2 canais | 48 kHz, saída de 2 canais usando matriz linear de microfones            |

Conecte o reSpeaker Flex ao seu PC pelo cabo USB. Observe que é necessário usar a porta USB-C do XMOS (próxima ao botão RST) para gravar o firmware do XMOS.

</TabItem>

 <TabItem value="I2S" label="I2S">

O firmware I2S destina-se ao uso quando o dispositivo está conectado a um microcontrolador host, como o XIAO ESP32S3. Nessa configuração, os dados de voz são transmitidos usando o protocolo I2S. O arquivo de firmware **respeaker_xvf3800_i2s_dfu_firmware_v1.0.x.bin** está disponível aqui. Esse firmware suporta áudio de 2 canais com profundidade de 32 bits e taxa de amostragem de 16 kHz.

| Firmware                                      | Canais | Observações                                                     |
|-----------------------------------------------|----------|-----------------------------------------------------------|
| respeaker_flex_inthost-lr16-cir-i2c.bin      | 2 canais | 16 kHz, saída estéreo, matriz circular de microfones   |
| respeaker_flex_inthost-lr16-lin-i2c.bin      | 2 canais | 16 kHz, saída estéreo, matriz linear de microfones|
| respeaker_flex_inthost-lr48-cir-i2c.bin      | 2 canais | 48 kHz, saída estéreo, matriz circular de microfones|
| respeaker_flex_inthost-lr48-lin-i2c.bin      | 2 canais | 48 kHz, saída estéreo, matriz linear de microfones|

Conecte o reSpeaker Flex ao seu PC pelo cabo USB. Observe que é necessário usar a porta USB-C do XMOS (próxima ao botão RST) para gravar o firmware do XMOS.

</TabItem>
</Tabs>

### Instalar o DFU Util

`dfu-util` é uma ferramenta de linha de comando para atualização de firmware de dispositivos via USB.

<Tabs>
<TabItem value="windows" label="Windows">

- Baixe `dfu-util-0.11-binaries.tar.xz` e extraia-o, por exemplo, em `D:\dfu-util-0.11-binaries\win64\`  
  [Link para download](http://dfu-util.sourceforge.net/)

- Adicione o caminho para `dfu-util.exe` à variável `Path` do sistema:  
  `My Computer > Properties > Advanced > Environment Variables > Path`

- Abra o **Prompt de Comando** (`cmd`) e verifique a instalação:

```bash
dfu-util -V
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/image.png" alt="pir" width={600} height="auto"/></p>

- Conecte o reSpeaker Flex e verifique a detecção do dispositivo:

```bash
dfu-util -l
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/image2.png" alt="pir" width={600} height="auto"/></p>

> Se você receber:  
> `Cannot open DFU device 2886:001a ... (LIBUSB_ERROR_NOT_SUPPORTED)`  
> Prossiga para a etapa de instalação do driver abaixo.

- Instale o [Zadig](https://zadig.akeo.ie/)  
  - Abra o Zadig → `Options > List All Devices`  
  - Selecione `reSpeaker XVF3800 Flex`  
  - Instale o driver **WinUSB**  
  - Desligue e ligue o dispositivo novamente  
  - Execute `dfu-util -l` novamente para confirmar a detecção.

</TabItem>

 <TabItem value="macos" label="macOS">

- Instale o dfu-util com o Homebrew:

```bash
brew install dfu-util
```

- Verifique se o dispositivo foi detectado:

```bash
dfu-util -l
```

**Saída esperada:**

```
dfu-util -l
dfu-util 0.11

Copyright 2005-2009 Weston Schmidt, Harald Welte and OpenMoko Inc.
Copyright 2010-2021 Tormod Volden and Stefan Schmidt
This program is Free Software and has ABSOLUTELY NO WARRANTY
Please report bugs to http://sourceforge.net/p/dfu-util/tickets/

Found DFU: [2886:001a] ver=0202, devnum=3, cfg=1, intf=4, path="2-1.1.4", alt=1, name="reSpeaker DFU Upgrade", serial="101991441000000001"
Found DFU: [2886:001a] ver=0202, devnum=3, cfg=1, intf=4, path="2-1.1.4", alt=0, name="reSpeaker DFU Factory", serial="101991441000000001"

```

</TabItem>

<TabItem value="linux" label="Linux">

- Instale o dfu-util:

```bash
sudo apt install dfu-util
```

- Conecte o XVF3800 e verifique se ele foi detectado:

```bash
sudo dfu-util -l
```

**Saída esperada:**

```bash
pi@raspberrypi:~ $ sudo dfu-util -l
dfu-util 0.9

Copyright 2005-2009 Weston Schmidt, Harald Welte and OpenMoko Inc.
Copyright 2010-2016 Tormod Volden and Stefan Schmidt
This program is Free Software and has ABSOLUTELY NO WARRANTY
Please report bugs to http://sourceforge.net/p/dfu-util/tickets/

Found DFU: [2886:001a] ver=0202, devnum=5, cfg=1, intf=3, path="1-1.1", alt=1, name="reSpeaker DFU Upgrade", serial="101991441000000001"
Found DFU: [2886:001a] ver=0202, devnum=5, cfg=1, intf=3, path="1-1.1", alt=0, name="reSpeaker DFU Factory", serial="101991441000000001"

```

  </TabItem>
</Tabs>

### Gravar o firmware

Baixe o repositório completo de firmware do reSpeaker Flex XVF 3800 no GitHub

- Execute o seguinte comando para gravar o firmware

  - dfu-util -R -e -a 1 -D /path/to/dfu_firmware.bin

- No Linux, execute-o com sudo

  - sudo dfu-util -R -e -a 1 -D /path/to/dfu_firmware.bin

## Gravação e reprodução com firmware USB

<Tabs>
<TabItem value="windows" label="Windows">

### Configurar o Audacity (Windows)

1. Abra o **Audacity**
2. Acesse **Audio Setup > Audio Settings**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/audacity_setting.png" alt="pir" width={600} height="auto" /></p>

3. Configure:
   - **Host**: `Windows WASAPI`
   - **Recording Device**: `reSpeaker XVF3800 Flex`
   - **Channels**: `2 (Stereo)`
   - **Sample Rate**: `16000 Hz` (para **Project** e **Default Sample Rate**)
   - **Sample Format**: `16-bit`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/audacity_setting_2.png" alt="pir" width={600} height="auto" /></p>

1. Clique em **OK**
2. Tudo pronto — comece a gravar!

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/windw3.png" alt="pir" width={600} height="auto"/></p>

</TabItem>

<TabItem value="macos" label="macOS">

### Configurar o Audacity (macOS)

1. Abra o **Audacity**
2. Acesse **Audio Setup** e selecione **reSpeaker 3800 Flex** em **Recording Device**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac1.png" alt="pir" width={600} height="auto"/></p>
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac2.png" alt="pir" width={600} height="auto"/></p>

3. Acesse **Audio Setting** e configure:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac3.png" alt="pir" width={600} height="auto"/></p>

- **Recording Device**: `reSpeaker 3800 Flex`
- **Channels**: `2 (Stereo)`
- **Sample Rate**: `16000 Hz` (para **Project** e **Default Sample Rate**)
- **Sample Format**: `16-bit`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac4.png" alt="pir" width={600} height="auto"/></p>

4. Clique em **OK**
5. Tudo pronto para gravar!

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac5.png" alt="pir" width={600} height="auto"/></p>

</TabItem>

<TabItem value="linux" label="Raspberry Pi / Linux">

### Gravação no Raspberry Pi (linha de comando)

1. **Encontre o número da placa de som**:

```bash
arecord -l
```

Exemplo de saída:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/arecord.png" alt="pir" width={600} height="auto"/></p>

 Neste caso, **o número da placa é 3**

---

2. **Grave áudio (5 segundos)**:

```bash
arecord -D plughw:3,0 -c 2 -r 16000 -f S16_LE -d 5 output.wav
```

 Substitua `3` pelo número da sua placa de som

---

3. **Ajustar o volume do reSpeaker XVF3800 no ALSA**

```bash
alsamixer
```

No alsamixer, use as teclas de seta para a esquerda e para a direita para navegar até o dispositivo de som correto. Use a tecla de seta para cima para aumentar o volume.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/alsa.png" alt="pir" width={600} height="auto"/></p>

4. **Reprodução**:

```bash
aplay -D plughw:3,0 output.wav
```

### Gravação no Raspberry Pi (Audacity)

1. **Instale o Pi-Apps (caso ainda não esteja instalado)**

Abra um terminal no Raspberry Pi. Execute o seguinte comando para instalar o Pi-Apps

```bash
wget -qO- https://raw.githubusercontent.com/Botspot/pi-apps/master/install | bash
```

Aguarde a conclusão da instalação. Um novo ícone do Pi-Apps aparecerá no menu.

2. **Instale o Audacity pelo Pi-Apps**

3. **Configure a entrada e a saída de áudio**

- Clique em "Audio Setup" na barra de ferramentas.
- Selecione "Audio Settings" no menu suspenso.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/raspberry-audiopy-1.PNG" alt="pir" width={600} height="auto"/></p>

- Na janela Audio Settings:
  - Escolha o dispositivo correto em Recording Device  (por exemplo, reSpeaker XVF3800 Flex).
  - Escolha o dispositivo adequado em Playback Device (por exemplo, reSpeaker XVF3800 Flex).
  - Certifique-se de que Host esteja definido como ALSA para obter a melhor compatibilidade com o Raspberry Pi.
- Clique em OK para aplicar as configurações.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/raspberry-audiopy.PNG" alt="pir" width={600} height="auto"/></p>

4. **Grave e reproduza áudio**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/raspberry-audiopy-3.PNG" alt="pir" width={600} height="auto"/></p>

</TabItem>
</Tabs>

## Como ajustar os parâmetros?

O ajuste permite configurar os parâmetros dos algoritmos de áudio integrados e comunicar-se diretamente com o chip XMOS.

Uma interface de controle dedicada em Python é fornecida para configurar parâmetros e interagir com o dispositivo.


[**Diretório de controle em Python**](https://github.com/respeaker/reSpeaker_Flex/tree/main/python_control)

Com os scripts Python fornecidos, você pode:

* Configurar os parâmetros dos algoritmos de áudio integrados
* Obter dados de DoA (direção de chegada)
* Obter dados de VAD (detecção de atividade de voz)
* Controlar os LEDs integrados
* Controlar o fluxo de processamento de voz
* Comunicar-se diretamente com o dispositivo XMOS

**Requisitos do sistema**

As seguintes dependências são necessárias para usar a interface de controle em Python:

* Python 3.6 ou posterior
* Biblioteca Python `pyusb`
* Biblioteca de sistema `libusb`


### Instalação e dependências

Instale a dependência Python necessária usando:

```bash
pip install pyusb
```

Dependendo do sistema operacional, talvez seja necessário instalar o pacote `libusb` separadamente.

---

### Uso

**Sintaxe básica**

```bash
python xvf_host.py [options] command [value(s)...]
```

---

**Opções de comando**

| Opção          | Descrição                                             |
| -------------- | ----------------------------------------------------- |
| `-l`, `--list` | Lista todos os comandos compatíveis com informações detalhadas |
| `--vid`        | Define o ID do fornecedor USB (padrão: `0x2886`)      |
| `--pid`        | Define o ID do produto USB (padrão: `0x001A`)         |
| `--values`     | Fornece valores para comandos de gravação (opcional)   |

---

### Exemplos de uso

**1. Listar todos os comandos disponíveis**

```bash
python xvf_host.py --list
```

Exibe todos os comandos compatíveis e suas descrições.

---

**2. Ler informações da versão do firmware**

```bash
python xvf_host.py VERSION
```

Lê e exibe as informações da versão atual do firmware do dispositivo.

---

**3. Ler valores de DOA (direção de chegada)**

```bash
python xvf_host.py DOA_VALUE
```

Obtém o valor atual da direção de chegada (DOA) detectado pelo conjunto de microfones.

## Solução de problemas

### O som reproduzido pela saída do alto-falante está muito baixo?

Se o volume de saída do alto-falante do **reSpeaker Flex** estiver muito baixo no Linux, talvez seja necessário ajustar os **níveis do mixer ALSA** da placa de som XVF3800. Siga as etapas abaixo para aumentar o volume de saída.

**Etapa 1: Abra o mixer ALSA**

1. Abra um terminal.
2. Digite o seguinte comando e pressione **Enter**:

   ```bash
   alsamixer
   ```

**Etapa 2: Selecione a placa de som XVF3800 Flex**

1. Pressione **F6** para abrir o menu de seleção da placa de som.
2. Use as **teclas de seta para cima e para baixo** para destacar a placa de som **XVF3800 Flex**.
3. Pressione **Enter** para confirmar a seleção.

**Etapa 3: Ajuste o volume de PCM-1**

1. Use as **teclas de seta para a esquerda e para a direita** para navegar até **PCM-1**.
2. Use a **tecla de seta para cima** para aumentar o nível de volume até **100%**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/alexa.png" alt="pir" width={600} height="auto"/></p>

**Etapa 4: Salve as configurações do ALSA**

1. Pressione **ESC** para sair do `alsamixer`.
2. Antes de desconectar o reSpeaker Flex, execute o seguinte comando para salvar suas configurações:

```bash
   sudo alsactl store
   ```

**Etapa 5: Opção adicional (usando PulseAudio)**

Se você ainda não conseguir ouvir o som claramente após ajustar os níveis do ALSA, tente instalar o **PulseAudio Volume Control** para fazer ajustes de volume mais detalhados:

```bash
sudo apt install pavucontrol -y
```

Em seguida, você pode abrir o **pavucontrol** e aumentar o volume de saída acima de 100%, se necessário.

### Não é possível usar como dispositivo de áudio no Windows após gravar o firmware?

Abra o menu Iniciar e digite Device manager. Encontre os dispositivos relacionados ao reSpeaker Flex, clique neles com o botão direito e selecione Uninstall devices. Depois disso, reinicie o dispositivo (desconecte e reconecte o USB) e o Windows reinstalará o driver de áudio correto para ele.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker_xvf_3800_dfu.png" alt="pir" width={600} height="auto"/></p>

### O reSpeaker Flex pode ser alimentado com 12 V enquanto está conectado a um PC via USB?

Sim. O reSpeaker Flex permite a alimentação simultânea por uma entrada de 12 V CC e a conexão USB-C a um PC. A entrada de 12 V alimenta o dispositivo, enquanto a USB-C fornece a interface de áudio USB (UAC) e controle.

Testamos essa configuração usando uma fonte de alimentação de 12 V/2 A conectada ao terminal de entrada de 12 V e um cabo USB-C conectado a um PC. Reproduzimos música com sucesso por meio de um alto-falante mono com caixa acústica (4 Ω, 5 W) conectado ao reSpeaker Flex.

### Se eu fornecer 12 V pelo terminal e usar o USB apenas para dados (UAC + controle), o USB ainda precisará de VBUS (5 V) para ser enumerado?

 Não. Quando o reSpeaker Flex é alimentado pelo terminal de entrada de 12 V, o VBUS USB (5 V) não é necessário para a enumeração. Você pode conectar o USB a um PC para áudio UAC e controle enquanto alimenta o dispositivo com 12 V.

## Recursos

- [Arquivo 2D circular do reSpeaker Flex XVF3800](https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeaker_xvf3800_flex_circular_2d.dxf)
- [Arquivo 2D linear do reSpeaker Flex XVF3800](https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeaker_xvf3800_flex_linear_2d.dxf)
- [Arquivo 2D da placa principal do reSpeaker Flex XVF3800](https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeaker_xvf3800_flex_Separate_2d.dxf)
- [Arquivo 3D circular do reSpeaker Flex XVF3800](https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeaker_xvf3800_flex_circular_260210.step)
- [Arquivo 3D linear do reSpeaker Flex XVF3800](https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeaker_xvf3800_flex_linear.step)
- [Arquivo 3D da placa principal do reSpeaker Flex XVF3800](https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeaker_xvf3800_flex_Separate.step)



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
