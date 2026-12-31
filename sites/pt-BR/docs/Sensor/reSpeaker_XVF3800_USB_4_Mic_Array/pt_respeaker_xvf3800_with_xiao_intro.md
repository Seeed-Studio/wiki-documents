---
description: O reSpeaker XVF3800 USB 4-Mic Array é um conjunto circular profissional de microfones com AEC, formação de feixe, supressão de ruído e captação de voz em 360°. Combinado com o XIAO ESP32S3, ele permite controle de voz avançado para dispositivos inteligentes, robótica e aplicações de IoT. Descubra uma integração simplificada e a flexibilidade de dois modos de operação.
title: Primeiros passos com o reSpeaker XVF3800 USB Mic Array com XIAO ESP32S3
keywords:
  - reSpeaker
  - XIAO
  - ESP32S3
image: https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker-xvf3800-4-mic-array-with-xiao-esp32s3.webp
slug: /respeaker_xvf3800_xiao_getting_started
sku: 114993700
last_update:
  date: 8/20/2025
  author: Kasun Thushara
createdAt: '2025-07-16'
updatedAt: '2026-11-26'
url: https://wiki.seeedstudio.com/pt-br/respeaker_xvf3800_xiao_getting_started/
---

# Conjunto USB de 4 microfones reSpeaker XVF3800 com XIAO ESP32S3

## Visão geral

**O reSpeaker XVF3800 USB 4-Mic Array** é um conjunto circular profissional de 4 microfones baseado no XMOS XVF3800. Ele oferece AEC, AGC, DoA, formação de feixe, VAD, supressão de ruído, redução de reverberação e captação de voz em 360° (até 5 metros). Também oferece dois modos de operação, sendo ideal para aplicações avançadas de voz. Quando combinado com o XIAO ESP32S3, o controle do reSpeaker XVF3800 USB se torna ainda mais poderoso, abrindo inúmeras possibilidades.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker-banner.jpg" alt="pir" width={800} height="auto" /></p>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/ReSpeaker-XVF3800-4-Mic-Array-With-XIAO-ESP32S3-p-6489.html" target="_blank">
      <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
    </a>
</div>

## Recursos

- **Atualização do chip** :Do XVF3000 para o XVF3800

- **Conjunto de quatro microfones** :4 microfones de alto desempenho em disposição circular para captação de voz em campo distante em 360° a até 5 metros

- **Processamento avançado de áudio** :Equipado com XVF3800, com AEC, formação de múltiplos feixes, redução de reverberação, detecção de DoA, supressão dinâmica de ruído e faixa de AGC de 60 dB

- **Número de série exclusivo do dispositivo** :O número de série integrado permite implantações com vários dispositivos e gerenciamento avançado de dispositivos

- **Dois modos de operação** :Modo USB plug-and-play para conexão imediata ao PC e modo INT-Device (I2S) para integração com sistemas embarcados — configuráveis por comandos USB ou I2C mediante a troca do firmware correspondente

- **Compatibilidade com código aberto** :Funciona com hosts USB (Windows, macOS, Raspberry Pi OS) e hosts I2S (série XIAO, ESP32, Arduino).

- **Feedback visual** :LEDs RGB programáveis e indicadores de status mostram os estados do dispositivo e a atividade de voz

- **Qualidade de áudio igual ou superior** :em comparação com o modelo anterior

## Primeiros passos (firmware I2S vs. USB)

Por padrão, o conjunto USB de 4 microfones reSpeaker XVF3800 com XIAO ESP32S3 usa o **firmware I2S**. No modo I2S, ele **NÃO** é detectado como um **dispositivo USB**.

Você pode alternar entre os modos I2S e USB instalando o firmware correspondente. Use o modo de segurança para conectar o dispositivo como dispositivo USB e gravar o firmware, seja para atualizá-lo ou para alternar entre os modos.

:::note

Para garantir o desempenho ideal da captação de voz e o funcionamento adequado dos algoritmos de áudio, certifique-se de que a abertura do microfone (entrada do microfone / orifício de som) na parte traseira do dispositivo esteja voltada para a fonte sonora. A abertura do microfone está localizada no lado em que o logotipo da Seeed Studio está impresso. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mic-outlet.png" alt="pir" width={800} height="auto"/></p>
:::

### Gravar o firmware I2S

Para usar o reSpeaker XVF3800 com o XIAO ESP32S3, certifique-se de que o firmware do reSpeaker XVF3800 seja a versão I2S e atualize-o para a versão mais recente.
Consulte esta [seção](https://wiki.seeedstudio.com/pt-br/respeaker_xvf3800_introduction/#atualizar-firmware).

:::note
Para funcionar com o XIAO ESP32S3, é necessário gravar o firmware I2S no dispositivo. No entanto, o firmware I2S não oferece suporte a USB DFU (o dispositivo não é detectado como dispositivo USB). Alterne para o modo de segurança, pois ele oferece suporte a USB DFU e I2C DFU. Para saber mais, consulte esta [seção](https://wiki.seeedstudio.com/pt-br/respeaker_xvf3800_introduction/#modo-de-segurança).
:::

## Visão geral do hardware

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/xiao-xvf.jpg" alt="pir" width={900} height="auto" /></p>

### Componentes principais

| **Componente / Recurso**       | **Descrição**                                                                                      |
| ----------------------------- | ---------------------------------------------------------------------------------------------------- |
| **Processador de áudio principal**      | **XMOS XVF3800**, responsável pelo processamento de áudio, incluindo AEC, formação de feixe, supressão de ruído etc.       |
| **Conjunto de microfones**          | **Quatro microfones PDM MEMS** em disposição circular, com suporte à **captação de voz em campo distante em 360° (5 m)**. |
| **Codec de áudio**               | **TLV320AIC3104**, responsável pela conversão e saída de áudio.                                              |
| **LEDs RGB**                  | **12 LEDs RGB WS2812** endereçáveis individualmente para feedback visual (por exemplo, status e atividade de voz). |
| **Botão de silenciamento**               | Pressione para **silenciar/reativar** a entrada do microfone.                                                       |
| **LED indicador de silenciamento**        | Acende (normalmente em vermelho) para indicar que o áudio está silenciado.                                               |
| **Botão de reinicialização**              | Reinicialização de hardware da placa/do sistema.                                                                 |
| **Porta USB Tipo C**           | Usada para **alimentação e dados** (compatível com USB Audio Class 2.0).                                    |
| **Conector AUX de 3,5 mm para fones de ouvido**  | Saída de áudio para fones de ouvido ou alto-falantes ativos.                                                      |
| **Conector de alto-falante**         | **Interface JST para alto-falante**, compatível com **alto-falantes amplificados de 5 W**.                                       |
| **Contatos de depuração**                | Acesso de depuração para **XTAG4** ou outros programadores.                                                     |
| **Conectores I2C e I2S**         | Conectores expostos para **comunicação I2C e I2S** com dispositivos externos.                             |
| **Contatos de E/S não utilizados (XIAO)**     | Contatos de solda de E/S adicionais conectados ao módulo XIAO.                                                 |
| **Comunicação I2S e I2C**   | Permite a conexão com hosts externos, como Raspberry Pi, PC etc., usando esses protocolos.             |
| **Modos USB e INT-Device**    | Operação em dois modos: USB plug-and-play ou modo de dispositivo INT interno via I2S.                          |
| **Número de série exclusivo**      | **Número de série do dispositivo** integrado para identificação e gerenciamento de vários dispositivos.                               |
| **Compatibilidade com código aberto** | Funciona com **Arduino, Raspberry Pi, PC/Mac** e é compatível com a **série XIAO**.                   |
| **Recursos avançados de áudio**   | AEC, formação de feixe, redução de reverberação, **detecção de DoA**, supressão de ruído baseada em DNN e AGC de 60 dB.         |
| **Feedback visual**           | Estado do dispositivo e atividade de áudio exibidos por meio de **padrões de LEDs RGB** e **indicadores de status**.            |
| **Qualidade de áudio**             | Igual ou superior à dos **projetos anteriores baseados no XVF3000**.                                         |

### Suporte ao XIAO ESP32S3

- Entrada/saída I2S estéreo com várias opções de saída; interface I2C para configurar e gerenciar os parâmetros do XVF3800.
- Reinicialização do XIAO por pino de E/S
- Interface e contatos de solda

### Portas USB Tipo C

O reSpeaker XVF3800 com XIAO ESP32S3 possui duas portas USB Tipo C, cada uma com uma finalidade diferente.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker_xvf3800_usb_c_ports.png" alt="reSpeaker XVF3800 USB Type-C Ports" width={600} height="auto" /></p>

| Porta USB Tipo C | Descrição |
| --- | --- |
| **Porta USB-C do XVF3800** | Usada para transmissão de áudio USB, atualizações de firmware do XVF3800 e configuração de parâmetros de áudio. |
| **Porta USB-C do ESP32** | Usada para enviar programas ao XIAO ESP32S3 e para depuração serial. |

:::note

Para usar o reSpeaker XVF3800 como dispositivo de áudio USB, conecte-o à **porta USB-C do XVF3800** e certifique-se de que o XVF3800 esteja executando o [firmware USB](https://wiki.seeedstudio.com/pt-br/respeaker_xvf3800_introduction/#atualizar-firmware).

:::

### Pinagem

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/pinout.jpg" alt="pir" width={900} height="auto" /></p>

### Antena Wi-Fi integrada

Ao usar o XIAO ESP32S3, não é necessária uma antena externa — basta conectar os contatos da antena para usar a antena integrada à placa de circuito impresso.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/antenna.PNG" alt="pir" width={600} height="auto" /></p>

### Visão geral dos GPIOs

O reSpeaker XVF3800 disponibiliza 3 pinos de entrada (GPI) e 5 pinos de saída (GPO) para controle externo. Você pode usá-los para ler os estados dos botões ou controlar componentes de hardware, como o LED de silenciamento, o amplificador ou os LEDs.

| **Nome do pino** | **Direção** | **Função**                                         |
|--------------|---------------|------------------------------------------------------|
| X1D09        | Entrada (RO)    | Estado do botão de silenciamento (nível alto quando solto)              |
| X1D13        | Entrada (RO)    | Flutuante                                             |
| X1D34        | Entrada (RO)    | Flutuante                                             |
| X0D11        | Saída (RW)   | Flutuante                                             |
| X0D30        | Saída (RW)   | LED de silenciamento + controle de silenciamento do microfone (nível alto = silenciado)            |
| X0D31        | Saída (RW)   | Habilitação do amplificador (nível baixo = habilitado)                     |
| X0D33        | Saída (RW)   | Controle de alimentação dos LEDs WS2812 (nível alto = ligado)                 |
| X0D39        | Saída (RW)   | Flutuante                                             |

## Preparação do software

### Instalar o Arduino IDE

Baixe e instale a versão estável do Arduino IDE de acordo com seu sistema operacional

 <div className="download_arduino_container" style={{ textAlign: 'center' }}>
  <a
    className="download_arduino_item"
    href="https://www.arduino.cc/en/software"
    target="_blank"
    rel="noopener noreferrer"
    style={{ textDecoration: 'none', color: '#FFFFFF', fontSize: '1.25rem' }}
  >
    <strong>Baixar o Arduino IDE</strong>
  </a>
</div>

<br />

#### Instalar o Arduino-ESP32

Para iniciar o processo de instalação usando o Boards Manager, siga estas etapas:

- Instale a versão oficial atual do Arduino IDE, versão 1.8 ou posterior. A versão atual está disponível no site [arduino.cc](https://www.arduino.cc/en/Main/Software).

- Inicie o Arduino e abra a janela `Settings`.

- Insira um dos links de versão acima no campo Additional Board Manager URLs. Você pode adicionar várias URLs, separando-as por vírgulas.

```
https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/respeaker/preference.png" alt="pir" width={800} height="auto" /></p>

- Abra `Boards Manager` na barra lateral, pesquise por `ESP32` e clique em `INSTALL`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/respeaker/install-board.png" alt="pir" width={800} height="auto" /></p>

- Reinicie o Arduino IDE.

### Biblioteca de suporte 

:::note
Instale a [biblioteca Arduino Audio Tools](https://github.com/pschatzmann/arduino-audio-tools) para executar os exemplos fornecidos.
:::

## Suporte técnico e discussão sobre produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a melhor possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
