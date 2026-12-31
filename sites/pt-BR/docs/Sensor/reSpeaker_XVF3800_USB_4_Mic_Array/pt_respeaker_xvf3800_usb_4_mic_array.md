---
description: Comece a usar o reSpeaker XVF3800 USB 4-Mic Array, um módulo de interface de voz de alto desempenho com captura de voz e suporte multiplataforma via USB ou I2C.
title: Primeiros passos com o reSpeaker XVF3800 USB Mic Array
keywords:
  - reSpeaker
image: https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker-xvf3800-4-mic-array.webp
slug: /respeaker_xvf3800_introduction
sku: 101991441,114993701
last_update:
  date: 11/16/2026
  author: Kasun Thushara
createdAt: '2025-08-20'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/pt-br/respeaker_xvf3800_introduction/
---

# Primeiros passos com o reSpeaker XVF3800

## Visão geral

O reSpeaker XVF3800 USB 4-Mic Array é um arranjo circular profissional de 4 microfones com XMOS XVF3800, que oferece AEC, AGC, DoA, formação de feixe, VAD, supressão de ruído, redução de reverberação, captura de voz em 360° (até 5 m) e dois modos de operação para aplicações avançadas de voz.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/banner-new.jpg" alt="pir" width={800} height="auto" /></p>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/ReSpeaker-XVF3800-USB-Mic-Array-p-6488.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
    </a>
</div>

## Recursos

- **Atualização do chip** :Do XVF3000 para o XVF3800

- **Arranjo de quatro microfones** :4 microfones de alto desempenho em disposição circular para captura de voz em campo distante em 360°, a até 5 metros

- **Processamento avançado de áudio** :Equipado com XVF3800, com AEC, formação de múltiplos feixes, redução de reverberação, detecção de DoA, supressão dinâmica de ruído e faixa de AGC de 60 dB

- **Número de série exclusivo do dispositivo** :O número de série integrado permite implantações com vários dispositivos e gerenciamento avançado de dispositivos

- **Dois modos de operação** :Modo USB plug-and-play para conexão imediata ao PC e modo INT-Device (I2S) para integração com sistemas embarcados, configuráveis por comandos USB ou I2C mediante a troca do firmware correspondente

- **Compatível com código aberto** :Funciona com hosts USB (Windows, macOS, Raspberry Pi OS) e hosts I2S (série XIAO, ESP32, Arduino).

- **Feedback visual** :LEDs RGB programáveis e indicadores de status mostram os estados do dispositivo e a atividade de voz

- **Qualidade de áudio igual ou superior** :em comparação com o modelo anterior

- **Amplificador de alto-falante integrado**: Permite acionar um alto-falante de 5 W e 4 Ω pelo conector JST e oferece uma saída AUX de 3,5 mm para fones de ouvido.

:::note
Quando o conector de áudio de 3,5 mm e o alto-falante JST estão conectados ao mesmo tempo, o áudio é reproduzido apenas pelo conector de 3,5 mm, e o alto-falante JST é silenciado automaticamente.
:::

## Visão geral do hardware

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/no-xiao-xvf.jpg" alt="pir" width={900} height="auto" /></p>

### Componentes principais

| **Componente / Recurso**       | **Descrição**                                                                                      |
| ----------------------------- | ---------------------------------------------------------------------------------------------------- |
| **Processador de áudio principal**      | **XMOS XVF3800**, responsável pelo processamento de áudio, incluindo AEC, formação de feixe, supressão de ruído etc.       |
| **Arranjo de microfones**          | **Quatro microfones PDM MEMS** em disposição circular, com suporte à **captura de voz em campo distante em 360° (5 m)**. |
| **Codec de áudio**               | **TLV320AIC3104**, responsável pela conversão e saída de áudio.                                              |
| **Amplificador**               | **LM48511**, amplificador classe D                                              |
| **LEDs RGB**                  | **12 LEDs RGB WS2812** endereçáveis individualmente para feedback visual (por exemplo, status e atividade de voz). |
| **Botão de silenciamento**               | Pressione para **silenciar/reativar** a entrada dos microfones.                                                       |
| **LED indicador de silenciamento**        | Acende (normalmente em vermelho) para indicar que o áudio está silenciado.                                               |
| **Botão de reinicialização**              | Reinicialização de hardware da placa/do sistema.                                                                 |
| **Porta USB Tipo C**           | Usada para **alimentação e dados** (compatível com USB Audio Class 2.0).                                    |
| **Conector AUX de 3,5 mm para fones de ouvido**  | Saída de áudio para fones de ouvido ou alto-falantes ativos.                                                      |
| **Conector de alto-falante**         | **Interface JST para alto-falante**, compatível com **alto-falantes amplificados de 5 W**.                                       |
| **Contatos de depuração**                | Acesso de depuração para **XTAG4** ou outros programadores.                                                     |
| **Conectores I2C e I2S**         | Conectores expostos para **comunicação I2C e I2S** com dispositivos externos.                             |
| **Contatos de E/S não utilizados (XIAO)**     | Contatos de solda de E/S adicionais conectados ao módulo XIAO.                                                 |
| **Comunicação I2S e I2C**   | Permite a conexão a hosts externos, como Raspberry Pi, PC etc., usando esses protocolos.             |
| **Modos USB e INT-Device**    | Operação em dois modos: USB plug-and-play ou modo de dispositivo interno INT via I2S.                          |
| **Número de série exclusivo**      | **Número de série do dispositivo** integrado para identificação e gerenciamento de vários dispositivos.                               |
| **Compatibilidade com código aberto** | Funciona com **Arduino, Raspberry Pi, PC/Mac** e é compatível com a **série XIAO**.                   |
| **Recursos avançados de áudio**   | AEC, formação de feixe, redução de reverberação, **detecção de DoA**, supressão de ruído baseada em DNN, AGC de 60 dB.         |
| **Feedback visual**           | Estado do dispositivo e atividade de áudio exibidos por meio de **padrões de LEDs RGB** e **indicadores de status**.            |
| **Qualidade de áudio**             | Igual ou superior à dos **projetos anteriores baseados no XVF3000**.                                         |

:::note
O reSpeaker XVF3800 é oferecido em duas versões: uma sem XIAO e outra com o XIAO ESP32S3 integrado. A versão sem XIAO funciona com o firmware USB padrão. Para usar a versão com XIAO integrado, é necessário gravar o firmware desenvolvido para o **modo INT-Device (I2S)**. Para instruções detalhadas de configuração, consulte o [guia oficial da wiki](/pt-br/respeaker_xvf3800_xiao_getting_started).
:::

### Suporte ao XIAO ESP32S3

- Entrada/saída I2S estéreo com várias opções de saída; interface I2C para configurar e gerenciar os parâmetros do XVF3800.
- Reinicialização do XIAO por pino de E/S
- Interface e contatos de solda

### Pinagem

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/pinout.jpg" alt="pir" width={900} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/gpio_sk.png" alt="pir" width={600} height="auto" /></p>

### Visão geral dos GPIOs

O reSpeaker XVF3800 disponibiliza 3 pinos de entrada (GPI) e 5 pinos de saída (GPO) para controle externo. Você pode usá-los para ler os estados dos botões ou controlar componentes de hardware, como o LED de silenciamento, o amplificador ou os LEDs.

| **Nome do pino** | **Direção** | **Função**                                         |
|--------------|---------------|------------------------------------------------------|
| X1D09        | Entrada (RO)    | Estado do botão de silenciamento (nível alto quando solto)              |
| X1D13        | Entrada (RO)    | Flutuante                                             |
| X1D34        | Entrada (RO)    | Flutuante                                             |
| X0D11        | Saída (RW)   | Flutuante                                             |
| X0D30        | Saída (RW)   | Controle do LED de silenciamento e do silenciamento dos microfones (nível alto = silenciado)            |
| X0D31        | Saída (RW)   | Ativação do amplificador (nível baixo = ativado)                     |
| X0D33        | Saída (RW)   | Controle de alimentação dos LEDs WS2812 (nível alto = ligado)                 |
| X0D39        | Saída (RW)   | Flutuante                                             |

## Primeiros passos

### Preparação do hardware

- Cabo USB Tipo C  
- Computador host ou Raspberry Pi

### Preparação do software

### Uso imediato

:::note

Para garantir o desempenho ideal da captação de voz e o funcionamento adequado dos algoritmos de áudio, certifique-se de que a abertura do microfone (entrada de som) na parte traseira do dispositivo esteja voltada para a fonte sonora. A abertura do microfone está localizada no lado em que o logotipo da Seeed Studio está impresso.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mic-outlet.png" alt="pir" width={800} height="auto"/></p>
:::

#### DOA (direção de chegada)

Você pode observar o arranjo de LEDs acompanhando a direção da voz recebida.

<div class="video-container">
  <iframe width="800" height="400"
          src="https://www.youtube.com/embed/nYxsTq_2bw4"
          title="reSpeaker XVF3800 Plug & Play: Boot Light Show and DOA Demo"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen>
  </iframe>
</div>

#### Botão de silenciamento

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mute.jpg" alt="pir" width={600} height="auto"/></p>

O **botão de silenciamento** do reSpeaker é usado para **desativar temporariamente a captura de voz** pelo arranjo de microfones.
O que acontece quando você pressiona o botão de silenciamento?

- Os **microfones são silenciados** — vozes externas deixam de ser captadas ou processadas.
- Um **LED vermelho acende** para indicar que o **modo de silenciamento está ativo**.
- Isso significa que o reSpeaker **não enviará nenhum áudio de entrada** ao computador ou dispositivo host.

**Experimente com o Audacity**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mute.gif" alt="pir" width={600} height="auto"/></p>

#### Botão de reinicialização

O botão de reinicialização (RST) executa uma reinicialização de hardware do XVF3800: quando pressionado, ele reinicia o chip e inicializa o sistema novamente desde o início, como em um ciclo completo de desligamento e religamento.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/reset.gif" alt="pir" width={600} height="auto"/></p>

#### Conexão de alto-falante

O reSpeaker XVF3800 oferece duas interfaces de saída de áudio:

- **Conector JST para alto-falante:** Para conectar um alto-falante passivo.
- **Saída de áudio de 3,5 mm:** Para conectar fones de ouvido ou alto-falantes ativos.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/audio.gif" alt="pir" width={600} height="auto"/></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/speaker.jpg" alt="pir" width={600} height="auto"/></p>

**Conexão do alto-falante com o gabinete**

Para o reSpeaker XVF3800 com gabinete, recomendamos usar a saída de áudio de 3,5 mm para conectar alto-falantes ativos ou fones de ouvido com fio sem abrir o gabinete.

Para conectar um alto-falante passivo, [abra o gabinete](#como-posso-abrir-o-gabinete-sem-danificá-lo) e conecte o alto-falante ao conector JST integrado. O cabo do alto-falante pode passar pelo orifício de montagem na tampa inferior, conforme mostrado abaixo.

<p style={{textAlign: 'center'}}>
  <img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker_xvf3800_speaker_connection.jpg" alt="Passive speaker connection and cable routing with the XVF3800 enclosure" width={600} />
</p>

Passar o cabo dessa forma pode impedir que o dispositivo fique apoiado de maneira plana sobre uma superfície.

:::note

**Como usar o cancelamento de eco acústico (AEC)**

Para usar o AEC, recomendamos conectar o alto-falante ao conector JST integrado ou à saída de áudio de 3,5 mm. Envie o áudio de reprodução ao XVF3800 via USB ou I2S, dependendo do firmware em uso.

Nessa configuração, o XVF3800 usa o áudio de reprodução como sinal de referência do AEC para reduzir os ecos acústicos captados pelos microfones. **Não é necessária nenhuma conexão adicional para o sinal de referência.**

:::

#### Modo de segurança

O modo de segurança é um modo especial de recuperação do reSpeaker XVF3800 que permite gravar firmware via USB DFU ou I2C, para dispositivos como Raspberry Pi e ESP32. Se você gravou anteriormente o firmware I2S e deseja voltar ao firmware USB, pode entrar no modo de segurança e gravar novamente o firmware USB usando USB DFU.

:::note
Cada tipo de firmware do reSpeaker XVF3800 oferece suporte a diferentes métodos de atualização:

- O **firmware USB** oferece suporte apenas a **USB DFU**, o que significa que você pode atualizar o dispositivo usando uma conexão USB. No entanto, ele **não oferece suporte a I2C DFU**.

- O **firmware I2S** é o oposto: oferece suporte a **I2C DFU**, permitindo atualizações de firmware por uma interface I2C, mas **não oferece suporte a USB DFU**.

- O **firmware do modo de segurança**, armazenado na partição de fábrica, é o mais flexível. Ele oferece suporte **tanto a USB DFU quanto a I2C DFU**.

:::

**Quando usar o modo de segurança**

- Seu firmware não está funcionando corretamente (por exemplo, o USB não é detectado ou o LED não acende conforme esperado).
- Você precisa gravar um novo firmware, mas o atual não responde.
- Você gravou algo incorreto por engano e deseja recuperar o dispositivo.

**Como entrar no modo de segurança**

- Desligue completamente o dispositivo.
- Mantenha pressionado o botão de silenciar.
- Enquanto mantém o botão de silenciar pressionado, reconecte a alimentação.
- O LED vermelho começará a piscar — isso confirma que o dispositivo está no modo de segurança.
- Agora o dispositivo executa o firmware do modo de segurança armazenado na partição de fábrica.

### Atualizar o firmware

As imagens de firmware USB e I2S estão disponíveis no repositório oficial do GitHub. Você pode escolher e gravar o firmware adequado de acordo com os requisitos da sua aplicação. Para mais detalhes e downloads, consulte o [link do GitHub](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY)

:::note
**NÃO** use "save as" para baixar os arquivos de firmware do GitHub, pois eles serão corrompidos. Clone o repositório ou use "Download as ZIP" para baixar todo o repositório (e todos os arquivos incluídos) como um arquivo ZIP.
:::

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
<TabItem value="USB" label="USB">

### Firmware USB

O firmware USB destina-se a sistemas host como Windows, Linux e macOS. O histórico oficial de alterações do firmware USB indica a v2.1.0 como a versão atual, e o diretório atual de firmware contém estas imagens v2.1.0:

| Imagem de firmware | Perfil USB indicado no repositório |
| --- | --- |
| `respeaker_xvf3800_usb_dfu_firmware_v2.1.0.bin` | Imagem USB padrão v2.1.0. Seu nome de arquivo não informa uma taxa de amostragem nem uma quantidade de canais. |
| `respeaker_xvf3800_usb_dfu_firmware_v2.1.0_16k6ch.bin` | Imagem USB de 16 kHz e 6 canais. |
| `respeaker_xvf3800_usb_dfu_firmware_v2.1.0_48k2ch.bin` | Imagem USB de 48 kHz e 2 canais. |

Escolha a imagem cujo perfil indicado corresponda à sua aplicação. Para captura USB de dois canais a 48 kHz, use exatamente a imagem `_48k2ch`; não deduza que há suporte a 48 kHz a partir do nome genérico do arquivo v2.1.0.

O diretório de firmware e o histórico de alterações não publicam uma listagem dos descritores USB Audio Class para esses binários. Após a gravação, verifique os formatos informados pelo host antes de configurar o aplicativo de gravação. Não afirme uma profundidade de amostra USB nem combinações adicionais de taxa de amostragem e canais sem evidências nos descritores do dispositivo.
</TabItem>

 <TabItem value="I2S" label="I2S / HA">

### Firmware I2S e integração com o Home Assistant

O firmware I2S destina-se ao uso quando o dispositivo está conectado a um microcontrolador host, como o **XIAO ESP32S3**. Escolha o firmware XMOS cuja taxa de amostragem e função de clock I2S correspondam às do seu ESP32 ou de outro dispositivo conectado.

| Firmware | Taxa de amostragem | Função do XVF3800 | Função necessária do dispositivo conectado |
| --- | --- | --- | --- |
| [`respeaker_xvf3800_i2s_master_v1.0.9_48k.bin`](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/blob/master/xmos_firmwares/i2s/respeaker_xvf3800_i2s_master_v1.0.9_48k.bin) | 48 kHz | Mestre | Escravo |
| [`respeaker_xvf3800_i2s_slave_v1.0.9_16k.bin`](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/blob/master/xmos_firmwares/i2s/respeaker_xvf3800_i2s_slave_v1.0.9_16k.bin) | 16 kHz | Escravo | Mestre |

Para configurações do Home Assistant / ESPHome que exigem que o XVF3800 forneça sinais de clock I2S de 48 kHz, use **respeaker_xvf3800_i2s_master_v1.0.9_48k.bin** e configure o ESP32 como escravo I2S.

"Mestre" e "escravo" descrevem quem fornece BCLK e WS/LRCLK, independentemente da direção de transmissão ou recepção de áudio.

Essas imagens são executadas no XMOS XVF3800. O ESP32 requer seu próprio firmware de aplicação compatível.

Consulte o [diretório de firmware I2S e o histórico de alterações](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/tree/master/xmos_firmwares/i2s) para obter os arquivos atuais e as alterações específicas de cada versão. As imagens antigas estão armazenadas em `old_firmwares`.

</TabItem>
</Tabs>

Conecte o reSpeaker XVF3800 ao seu PC pelo cabo USB. Observe que é necessário usar a porta USB-C do XMOS (próxima à entrada de 3,5 mm) para gravar o firmware do XMOS.

#### Instalar o DFU Util

[`dfu-util`](http://dfu-util.sourceforge.net/) é uma ferramenta de linha de comando para atualização de firmware de dispositivos via USB.

<Tabs>
<TabItem value="windows" label="Windows">

- Baixe `dfu-util-0.11-binaries.tar.xz` e extraia-o, por exemplo, em `D:\dfu-util-0.11-binaries\win64\`  
  [Link para download](http://dfu-util.sourceforge.net/)

- Adicione o caminho para `dfu-util.exe` à variável `Path` do sistema:  
  `My Computer > Properties > Advanced > Environment Variables > Path`

- Abra o **Command Prompt** (`cmd`) e verifique a instalação:

```bash
dfu-util -V
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/image.png" alt="pir" width={600} height="auto"/></p>

- Conecte o reSpeaker XVF3800 e verifique se o dispositivo é detectado:

```bash
dfu-util -l
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/image2.png" alt="pir" width={600} height="auto"/></p>

> Se você receber:  
> `Cannot open DFU device 2886:001a ... (LIBUSB_ERROR_NOT_SUPPORTED)`  
> Prossiga com a etapa de instalação do driver abaixo.

- Instale o [Zadig](https://zadig.akeo.ie/)  
  - Abra o Zadig → `Options > List All Devices`  
  - Selecione `reSpeaker 3800` ou `reSpeaker XVF3800 4-Mic Array`  
  - Instale o driver **WinUSB**  
  - Desligue e ligue o dispositivo novamente  
  - Execute `dfu-util -l` novamente para confirmar a detecção.

</TabItem>

 <TabItem value="macos" label="macOS">

- Instale o dfu-util com o Homebrew:

```bash
brew install dfu-util
```

- Verifique se o dispositivo é detectado:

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

- Conecte o XVF3800 e verifique a detecção:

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

#### Gravar o firmware

Baixe o repositório completo de firmware do GitHub aqui: [`XMOS XVF 3800`](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY)

- Execute o seguinte comando para gravar o firmware

```bash

dfu-util -R -e -a 1 -D /path/to/dfu_firmware.bin
```

- No Linux, execute-o com sudo

```bash
sudo dfu-util -R -e -a 1 -D /path/to/dfu_firmware.bin
```

- A opção `-R` reiniciará automaticamente a placa após a gravação.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/image3.png" alt="pir" width={600} height="auto"/></p>

- Verifique novamente a versão do firmware com o comando `dfu-util -l` para garantir que o novo firmware foi gravado

## Gravação e reprodução

<Tabs>
<TabItem value="windows" label="Windows">

### Configurar o Audacity (Windows)

1. Abra o **Audacity**
2. Acesse **Audio Setup > Audio Settings**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/windw1.png" alt="pir" width={600} height="auto"/></p>

3. Configure:
   - **Host**: `Windows WASAPI`
   - **Recording Device**: `reSpeaker 3800`
   - **Channels**: `2 (Stereo)`
   - **Sample Rate**: `16000 Hz` (tanto para **Project** quanto para **Default Sample Rate**)
   - **Sample Format**: `24-bit`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/windw2.png" alt="pir" width={600} height="auto"/></p>

1. Clique em **OK**
2. Tudo pronto — comece a gravar!

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/windw3.png" alt="pir" width={600} height="auto"/></p>

</TabItem>

<TabItem value="macos" label="macOS">

### Configurar o Audacity (macOS)

1. Abra o **Audacity**
2. Acesse **Audio Setup** e selecione **reSpeaker 3800** em **Recording Device**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac1.png" alt="pir" width={600} height="auto"/></p>
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac2.png" alt="pir" width={600} height="auto"/></p>

3. Acesse **Audio Setting** e configure:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac3.png" alt="pir" width={600} height="auto"/></p>

- **Recording Device**: `reSpeaker 3800`
- **Channels**: `2 (Stereo)`
- **Sample Rate**: `16000 Hz` (tanto para **Project** quanto para **Default Sample Rate**)
- **Sample Format**: `24-bit`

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

```
**** List of CAPTURE Hardware Devices ****
card 4: Array [reSpeaker XVF3800 4-Mic Array], device 0: USB Audio [USB Audio]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
```

 Neste caso, **o número da placa é 4**

---

2. **Grave áudio (5 segundos)**:

```bash
arecord -D plughw:4,0 -c 2 -r 16000 -f S16_LE -d 5 output.wav
```

 Substitua `4` pelo número da sua placa de som

---

3. **Ajustar o volume do reSpeaker XVF3800 no ALSA**

```bash
alsamixer
```

No alsamixer, use as teclas de seta para a esquerda e para a direita para navegar até o dispositivo de som correto. Use a tecla de seta para cima para aumentar o volume.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/alsa.png" alt="pir" width={600} height="auto"/></p>

4. **Reprodução**:

```bash
aplay -D plughw:4,0 output.wav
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
  - Escolha o dispositivo correto em Recording Device  (por exemplo, reSpeaker XVF3800).
  - Escolha o dispositivo adequado em Playback Device (por exemplo, reSpeaker XVF3800).
  - Certifique-se de que Host esteja definido como ALSA para obter a melhor compatibilidade com o Raspberry Pi.
- Clique em OK para aplicar as configurações.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/raspberry-audiopy.PNG" alt="pir" width={600} height="auto"/></p>

4. **Grave e reproduza áudio**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/raspberry-audiopy-3.PNG" alt="pir" width={600} height="auto"/></p>

</TabItem>
</Tabs>

## Como ajustar os parâmetros?

O ajuste permite que os usuários configurem os parâmetros dos algoritmos de áudio integrados e se comuniquem diretamente com o chip XMOS.

Uma interface de controle dedicada em Python é fornecida para configurar parâmetros e interagir com o dispositivo.

[**Diretório de controle em Python**](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/tree/master/python_control)

Com os scripts Python fornecidos, você pode:

- Configurar os parâmetros dos algoritmos de áudio integrados
- Obter dados de DoA (direção de chegada)
- Obter dados de VAD (detecção de atividade de voz)
- Controlar os LEDs integrados
- Controlar o fluxo de processamento de voz
- Comunicar-se diretamente com o dispositivo XMOS

**Requisitos do sistema**

As seguintes dependências são necessárias para usar a interface de controle em Python:

- Python 3.6 ou posterior
- Biblioteca Python `pyusb`
- Biblioteca de sistema `libusb`

### Instalação e dependências

Instale a dependência Python necessária usando:

```bash
pip install pyusb
```

Dependendo do sistema operacional, talvez seja necessário instalar o pacote `libusb` separadamente.

### Uso

**Sintaxe básica**

```bash
python xvf_host.py [options] command [value(s)...]
```

**Opções de comando**

| Opção          | Descrição                                             |
| -------------- | ----------------------------------------------------- |
| `-l`, `--list` | Lista todos os comandos compatíveis com informações detalhadas |
| `--vid`        | Define o ID do fabricante USB (padrão: `0x2886`)      |
| `--pid`        | Define o ID do produto USB (padrão: `0x001A`)         |
| `--values`     | Fornece valores para comandos de gravação (opcional)   |

### Exemplos de uso

**Listar comandos disponíveis**

Exibe todos os comandos de firmware compatíveis.

```bash
python xvf_host.py --list
```

**Ler a versão do firmware**

Obtém a versão do firmware atualmente em execução no dispositivo.

```bash
python xvf_host.py VERSION
```

**Exemplo de saída**

```text
VERSION: [2, 0, 7]
```

**Ler a direção de chegada (DOA)**

Obtém a direção detectada da fonte sonora.

```bash
python xvf_host.py DOA_VALUE
```

**Exemplo de saída**

```text
DOA_VALUE: [135]
```

**Definir a cor do LED**

Configura a cor do LED usando um valor RGB hexadecimal.

```bash
python xvf_host.py LED_COLOR --values 0xFF0000
```

**Definir o brilho do LED**

Ajusta a porcentagem de brilho do LED.

```bash
python xvf_host.py LED_BRIGHTNESS --values 50
```

**Ler a geometria do conjunto de microfones**

Obtém as coordenadas dos microfones usadas pelos algoritmos de processamento acústico.

```bash
python xvf_host.py AEC_MIC_ARRAY_GEO
```

**Exemplo de saída**

```text
AEC_MIC_ARRAY_GEO:
[0.033, -0.033, 0.000,
 0.033,  0.033, 0.000,
-0.033,  0.033, 0.000,
-0.033, -0.033, 0.000]
```

## Aplicativo reSpeaker XVF_HOST

O aplicativo `xvf_host` é um utilitário executado no host para se comunicar com o reSpeaker XVF3800 via USB. Ele pode ser usado para ler ou modificar parâmetros de controle do XVF3800, verificar a versão do firmware, ler valores de GPIO e acessar funções como direção de chegada (DoA).


O aplicativo Host Controller pode ser encontrado [aqui](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/tree/master/host_control)

### Arquivos do aplicativo host

O aplicativo host está localizado no diretório `host_control` do repositório.

Os diretórios de plataforma típicos incluem:

```text
host_control/
├── linux_x86_64/
├── mac_arm64/
├── win32/
└── ...
```

Cada diretório de plataforma contém o aplicativo host e as bibliotecas necessárias para esse aplicativo.

Por exemplo:

**Windows**

```text
host_control/win32/
├── command_map.dll
├── device_usb.dll
└── xvf_host.exe
```

**Linux**

```text
host_control/linux_x86_64/
├── libcommand_map.so
├── libdevice_usb.so
└── xvf_host
```

**macOS**

```text
host_control/mac_arm64/
├── libcommand_map.dylib
├── libdevice_usb.dylib
├── libusb-1.0.0.dylib
└── xvf_host
```

> **Importante:** Mantenha o diretório completo da plataforma junto ao copiar o aplicativo host para outro computador. O executável depende das bibliotecas localizadas no mesmo diretório.

<Tabs>
<TabItem value="windows" label="Windows">

**1. Conecte o XVF3800**

Conecte o reSpeaker XVF3800 ao computador com Windows usando USB.

**2. Abra o Prompt de Comando ou o PowerShell**

Navegue até o diretório do aplicativo host para Windows:

```powershell
cd C:\path\to\reSpeaker_XVF3800_USB_4MIC_ARRAY\host_control\win32
```

**3. Verifique o aplicativo host**

Execute:

```powershell
xvf_host.exe --help
```

Se o aplicativo estiver funcionando corretamente, as informações de ajuda serão exibidas.

Para exibir todos os comandos de controle disponíveis:

```powershell
xvf_host.exe --list-commands
```

A opção `--list-commands` mostra os comandos compatíveis com o aplicativo host.

**4. Verifique a conexão do XVF3800**

Execute:

```powershell
xvf_host.exe VERSION
```

Uma conexão bem-sucedida deve produzir uma saída semelhante a:

```text
Device (USB)::device_init() -- Found device VID: 10374 PID: 26 interface: 3
VERSION 2 0 10
```

A versão do firmware dependerá do firmware instalado no XVF3800.

O comando `VERSION` é uma maneira simples de verificar se `xvf_host.exe` consegue se comunicar com o XVF3800.

**5. Leia os valores de GPI**

```powershell
xvf_host.exe GPI_READ_VALUES
```

**6. Leia os valores de GPO**

```powershell
xvf_host.exe GPO_READ_VALUES
```

**7. Leia a direção de chegada (DoA)**

```powershell
xvf_host.exe AEC_AZIMUTH_VALUES
```

O valor de azimute retornado pode ser usado para determinar a direção detectada da fonte sonora.

**8. Listar comandos disponíveis**

Para ver todos os comandos de host disponíveis do XVF3800:

```powershell
xvf_host.exe --list-commands
```

Em seguida, você pode usar qualquer comando compatível com:

```powershell
xvf_host.exe <COMMAND>
```

Por exemplo:

```powershell
xvf_host.exe VERSION
```

</TabItem>

<TabItem value="linux" label="Linux">

**1. Conectar o XVF3800**

Conecte o reSpeaker XVF3800 ao computador Linux usando USB.

**2. Acessar o diretório do aplicativo de host para Linux**

Para um sistema Linux x86-64:

```bash
cd ~/reSpeaker_XVF3800_USB_4MIC_ARRAY/host_control/linux_x86_64
```

**3. Conceder permissão de execução ao aplicativo**

Execute:

```bash
chmod +x xvf_host
```

**4. Verificar o aplicativo de host**

Execute:

```bash
./xvf_host --help
```

Para exibir todos os comandos de controle disponíveis:

```bash
./xvf_host --list-commands
```

**5. Verificar a conexão do XVF3800**

Execute:

```bash
./xvf_host VERSION
```

Uma conexão bem-sucedida deve produzir uma saída semelhante a:

```text
Device (USB)::device_init() -- Found device VID: 10374 PID: 26 interface: 3
VERSION 2 0 10
```

A versão do firmware dependerá do firmware instalado no XVF3800.

O comando `VERSION` é uma maneira simples de verificar se `xvf_host` consegue se comunicar com o XVF3800.

**6. Se a permissão USB for negada**

Se o aplicativo não conseguir acessar o dispositivo USB devido às permissões USB do Linux, você poderá testá-lo com:

```bash
sudo ./xvf_host VERSION
```

Se o comando funcionar com `sudo`, mas não sem ele, o problema provavelmente está relacionado às permissões do dispositivo USB no Linux ou às regras do udev.

**7. Ler valores de GPI**

```bash
./xvf_host GPI_READ_VALUES
```

**8. Ler valores de GPO**

```bash
./xvf_host GPO_READ_VALUES
```

**9. Ler a direção de chegada (DoA)**

```bash
./xvf_host AEC_AZIMUTH_VALUES
```

**10. Listar comandos disponíveis**

```bash
./xvf_host --list-commands
```

Em seguida, você pode executar um comando compatível usando:

```bash
./xvf_host <COMMAND>
```

Por exemplo:

```bash
./xvf_host VERSION
```

</TabItem>

<TabItem value="macos" label="macOS">

**1. Conectar o XVF3800**

Conecte o reSpeaker XVF3800 ao Mac usando USB.

**2. Acessar o diretório do aplicativo de host para macOS**

Para um Mac com Apple Silicon:

```bash
cd ~/reSpeaker_XVF3800_USB_4MIC_ARRAY/host_control/mac_arm64
```

**3. Conceder permissão de execução ao aplicativo**

Execute:

```bash
chmod +x xvf_host
```

**4. Verificar o aplicativo de host**

Execute:

```bash
./xvf_host --help
```

Para exibir todos os comandos de controle disponíveis:

```bash
./xvf_host --list-commands
```

**5. Verificar a conexão do XVF3800**

Execute:

```bash
./xvf_host VERSION
```

Uma conexão bem-sucedida deve produzir uma saída semelhante a:

```text
Device (USB)::device_init() -- Found device VID: 10374 PID: 26 interface: 3
VERSION 2 0 10
```

A versão do firmware dependerá do firmware instalado no XVF3800.

**6. Ler valores de GPI**

```bash
./xvf_host GPI_READ_VALUES
```

**7. Ler valores de GPO**

```bash
./xvf_host GPO_READ_VALUES
```

**8. Ler a direção de chegada (DoA)**

```bash
./xvf_host AEC_AZIMUTH_VALUES
```

**9. Listar comandos disponíveis**

```bash
./xvf_host --list-commands
```

</TabItem>
</Tabs>

### Comandos comuns

Os comandos a seguir são úteis para testes básicos do XVF3800:

| Comando              | Descrição                          |
| -------------------- | ---------------------------------- |
| `--help`             | Exibir a ajuda do aplicativo de host |
| `--list-commands`    | Exibir os comandos disponíveis do XVF3800 |
| `VERSION`            | Ler a versão do firmware do XVF3800 |
| `GPI_READ_VALUES`    | Ler valores de GPI                 |
| `GPO_READ_VALUES`    | Ler valores de GPO                 |
| `AEC_AZIMUTH_VALUES` | Ler o valor atual de DoA/azimute   |


Mais comandos podem ser encontrados [aqui](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/tree/master/host_control)


## Aplicativo reSpeaker Console

Preparamos um aplicativo para computador para controlar e configurar seu dispositivo reSpeaker.

Com esse aplicativo, você pode:

- Conectar-se ao seu dispositivo reSpeaker
- Definir configurações de áudio (supressão de ruído, ganho, AEC e configuração de canais)
- Monitorar a direção de chegada (DoA) e a detecção de atividade de voz (VAD)
- Controlar efeitos de LED
- Ajustar parâmetros do dispositivo

### Instalação do aplicativo

Baixe a versão mais recente em:

https://github.com/respeaker/respeaker-console/releases

| Plataforma | Arquitetura   | Tipo de pacote       |
| -------- | ------------- | -------------------- |
| Windows  | x64           | `.msi` / `.exe`      |
| macOS    | Apple Silicon | `.dmg` (aarch64)     |
| macOS    | Intel         | `.dmg` (x86_64)      |
| Linux    | x64           | `.deb` / `.AppImage` |

### Windows: configuração do driver USB

Antes de usar o aplicativo pela primeira vez, instale o driver **WinUSB** usando o **Zadig**.

**Etapa 1:** Baixe e execute o **Zadig**.

**Etapa 2:** Selecione **Options → List All Devices**.

**Etapa 3:** Selecione **reSpeaker 3800** ou **reSpeaker XVF3800 4-Mic Array** na lista de dispositivos.

**Etapa 4:** Escolha **WinUSB** como driver.

**Etapa 5:** Clique em **Install Driver**.

**Etapa 6:** Desconecte e reconecte o dispositivo.

**Etapa 7:** Execute o comando a seguir para verificar se o dispositivo foi detectado:

```bash
dfu-util -l
```

:::note
O `dfu-util.exe` acompanha o aplicativo, portanto não é necessária uma instalação separada.
:::

### Linux: instalar o dfu-util e configurar permissões USB

Instale o **dfu-util**:

```bash
sudo apt install dfu-util
```

O acesso USB também exige uma regra **udev**.

Crie o seguinte arquivo:

```text
/etc/udev/rules.d/99-respeaker.rules
```

Adicione a seguinte linha:

```text
SUBSYSTEM=="usb", ATTRS{idVendor}=="2886", MODE="0666", GROUP="plugdev"
```

Recarregue as regras do udev:

```bash
sudo udevadm control --reload-rules && sudo udevadm trigger
```

Por fim, desconecte e reconecte seu dispositivo.

### macOS: instalar o dfu-util

Instale o **dfu-util** antes de usar o recurso de atualização de firmware.

```bash
brew install dfu-util
```

### Uso do aplicativo

Após instalar o aplicativo, inicie-o para acessar o **reSpeaker Console**.

Vamos conhecer cada seção da barra lateral.

#### Conexão do dispositivo

Primeiro, conecte seu dispositivo reSpeaker.

1. Clique em **Scan Devices**.
2. O aplicativo listará todos os dispositivos detectados.
3. Selecione seu dispositivo.
4. Clique em **Connect** para estabelecer a conexão.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/app/scan.jpg" alt="Device Connection" width={800} height="auto"/></p>
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/app/connect.jpg" alt="Device Connection" width={800} height="auto"/></p>

#### Áudio

A aba **Audio** permite configurar e aprimorar o processamento de áudio.

Aqui você pode configurar:

- Supressão de ruído não estacionário
- Supressão de ruído estacionário
- Controle automático de ganho (AGC)
- Cancelamento de eco acústico (AEC)
- Configuração dos canais de saída
- Mapeamento dos canais esquerdo e direito

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/app/audio.jpg" alt="Audio Tab" width={800} height="auto"/></p>

#### Monitoramento

A aba **Monitor** oferece visualização em tempo real do processamento do microfone.

Você pode monitorar:

- Direção de chegada (DoA)
- Detecção de atividade de voz (VAD)
- Níveis de energia do feixe

Esses indicadores ajudam a verificar se o dispositivo está detectando a fala corretamente.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/app/monitor.jpg" alt="Monitor Tab" width={800} height="auto"/></p>

#### LEDs

A aba **LEDs** permite personalizar o anel de LEDs.

Os recursos disponíveis incluem:

- Efeito de respiração
- Efeito arco-íris
- Efeito de anel
- Ajuste de brilho
- Controle da velocidade da animação
- Seleção de cores RGB

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/app/led.jpg" alt="LEDs Tab" width={800} height="auto"/></p>

#### Parâmetros

A aba **Parameters** oferece acesso a todos os parâmetros configuráveis do dispositivo.

As configurações são organizadas em categorias como:

- Áudio
- Cancelamento de eco acústico (AEC)
- Pós-processamento
- LEDs / GPIO
- Sistema

Nessa interface, você pode atualizar diretamente os valores dos parâmetros.

Cada parâmetro inclui uma descrição para ajudar você a entender sua finalidade e a faixa de valores recomendada.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/app/parameters.jpg" alt="Parameters Tab" width={800} height="auto"/></p>

## Solução de problemas

### O som reproduzido pelo alto-falante está muito baixo?

Se o volume de saída do alto-falante do **reSpeaker XVF3800** estiver muito baixo no Linux, talvez seja necessário ajustar os **níveis do mixer ALSA** da placa de som XVF3800. Siga as etapas abaixo para aumentar o volume de saída.

**Etapa 1: abrir o mixer ALSA**

1. Abra um terminal.
2. Digite o comando a seguir e pressione **Enter**:

   ```bash
   alsamixer
   ```

**Etapa 2: selecionar a placa de som XVF3800**

1. Pressione **F6** para abrir o menu de seleção da placa de som.
2. Use as **teclas de seta para cima/baixo** para destacar a placa de som **XVF3800**.
3. Pressione **Enter** para confirmar a seleção.

**Etapa 3: ajustar o volume de PCM-1**

1. Use as **teclas de seta para a esquerda/direita** para navegar até **PCM-1**.
2. Use a **tecla de seta para cima** para aumentar o volume até **100%**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/alexa.png" alt="pir" width={600} height="auto"/></p>

**Etapa 4: salvar as configurações do ALSA**

1. Pressione **ESC** para sair do `alsamixer`.
2. Antes de desconectar o XVF3800, execute o comando a seguir para salvar suas configurações:

```bash
   sudo alsactl store
   ```

**Etapa 5: opção adicional (usando PulseAudio)**

Se ainda não conseguir ouvir o som com clareza após ajustar os níveis do ALSA, tente instalar o **PulseAudio Volume Control** para fazer ajustes de volume mais detalhados:

```bash
sudo apt install pavucontrol -y
```

Você pode então abrir o **pavucontrol** e aumentar o volume de saída acima de 100%, se necessário.

### Após reinstalar os drivers USB, meu reSpeaker não grava nem reproduz áudio

Desinstale todos os drivers associados ao reSpeaker no Gerenciador de Dispositivos. Isso resolveu o problema.

### Não é possível usar o dispositivo de áudio no Windows após gravar o firmware?

Abra o menu Iniciar e digite Gerenciador de Dispositivos. Encontre os dispositivos reSpeaker XVF 3800 relacionados, clique neles com o botão direito e selecione Desinstalar dispositivos. Em seguida, reinicie o dispositivo (desconecte e reconecte o cabo USB) e o Windows reinstalará o driver de placa de som correto.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker_xvf_3800_dfu.png" alt="pir" width={600} height="auto"/></p>

### Como posso abrir a carcaça sem danificá-la?

Você pode usar as unhas para levantar delicadamente as bordas da carcaça. Há três presilhas de travamento que prendem a tampa. Depois de soltar uma delas, a carcaça pode ser aberta com relativa facilidade. Manuseie a carcaça com cuidado para evitar danos às presilhas ou ao invólucro.

### Por que meu reSpeaker XVF3800 não é detectado como dispositivo de áudio?

A versão ESP32 do reSpeaker XVF3800 vem com o firmware I2S por padrão, portanto não aparecerá como dispositivo de áudio USB quando conectada a um PC. Essa informação consta na página do produto no Bazaar e na documentação oficial.

Se quiser usar o dispositivo como **dispositivo de áudio USB**, você precisará regravá-lo com o firmware USB. Siga estas etapas:

1. **Entre primeiro no modo de segurança:**
   [Instruções para o modo de segurança](https://wiki.seeedstudio.com/pt-br/respeaker_xvf3800_introduction/#modo-de-segurança)

2. **Grave o firmware USB:**
   [Instruções para atualização do firmware](https://wiki.seeedstudio.com/pt-br/respeaker_xvf3800_introduction/#atualizar-firmware)

### Por que alguns canais ficam silenciosos com o firmware de 6 canais do XVF3800?

Talvez seja necessário habilitar os canais brutos dos microfones nos controles do mixer de áudio do sistema após gravar o firmware de 6 canais.

No Linux, primeiro verifique o ID da placa de áudio:

```bash
arecord -l
```

Por exemplo, se o XVF3800 aparecer como **placa 1**, habilite os canais de captura e ajuste o volume:

```bash
amixer -c 1 cset numid=8 on,on,on,on,on,on
amixer -c 1 cset numid=10 60,60,60,60,60,60
```

Ajuste os valores de volume conforme necessário e salve as configurações:

```bash
sudo alsactl store 1
```

Após aplicar essas configurações, todos os seis canais deverão capturar áudio com sinal diferente de zero.

**Windows:** Se alguns canais continuarem silenciosos, tente desinstalar o driver do dispositivo XVF3800 no **Gerenciador de Dispositivos** e, em seguida, desconecte e reconecte o dispositivo. Isso permite que o Windows reconfigure o dispositivo e o driver.

## Como usar comandos I2C para controlar o conjunto de microfones USB reSpeaker XVF3800 com o XIAO ESP32S3?

Fornecemos uma lista detalhada de comandos I2C e exemplos de código. Consulte a seção [Como usar comandos I2C para controlar o conjunto de microfones USB reSpeaker XVF3800 com o XIAO ESP32S3](/pt-br/respeaker_xvf_3800_i2c_list).

## Tutoriais de aplicação

- [Implante o assistente de voz XiaoZhi AI com XIAO ESP32S3 + reSpeaker XVF3800](/pt-br/respeaker_xvf_3800_xiaozhi): Conecte `XIAO ESP32S3 + reSpeaker XVF3800` ao XiaoZhi AI, um sistema de interação por voz e IA multimodal em tempo real para hardware inteligente (implementação de referência oficial de código aberto para ESP32 e repositório do [protocolo de comunicação](https://github.com/78/xiaozhi-esp32/tree/main/docs): [78/xiaozhi-esp32](https://github.com/78/xiaozhi-esp32) | [Documentação oficial](https://docs.xiaozhi.me/en/)).

## Recursos

- [Arquivo 2D do reSpeaker XVF3800](https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker_xvf3800_2d_mechanical_drawing.pdf)
- [Arquivo 3D do reSpeaker XVF3800](https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/3d/respeaker_mic_array_xvf3800_1_with-xiao-0820.stp)
- [Arquivo 3D da parte superior da carcaça do reSpeaker XVF3800](https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/3d/1-up.stp)
- [Arquivo 3D da parte inferior da carcaça do reSpeaker XVF3800](https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/3d/1-down.stp)

## Referência

- [Folha de dados do chip XMOS XVF3800](https://www.xmos.com/documentation/XM-014888-PC/html/)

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
