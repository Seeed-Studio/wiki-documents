---
description: O reSpeaker Flex é um poderoso sistema modular de voz com XMOS XVF3800 e conjuntos intercambiáveis de 4 microfones, circulares e lineares, para captura precisa de áudio em 360° ou direcional — ideal para robótica e dispositivos inteligentes.
title: Primeiros passos com o reSpeaker Flex com XIAO ESP32S3
keywords:
  - reSpeaker flex
  - xvf3800
  - ESP32S3
image: https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Linear-4withXIAOESP32S3.jpg
slug: /respeaker_flex_xiao_introduction
sku: 100005504,100099135,100070894,100026178
last_update:
  date: 04/8/2026
  author: Kasun Thushara
createdAt: '2026-04-08'
updatedAt: '2026-07-23'
url: https://wiki.seeedstudio.com/pt-br/respeaker_flex_xiao_introduction/
---

# reSpeaker Flex com XIAO ESP32S3

## Visão geral

A versão ESP32 do reSpeaker Flex integra um módulo XIAO ESP32S3 pré-soldado na placa principal, oferecendo conectividade Wi-Fi e Bluetooth integrada para controle sem fio e processamento na borda. Equipado com o processador de voz XMOS XVF3800, o sistema mantém a mesma arquitetura modular, na qual a placa do conjunto de microfones se conecta à placa principal por um cabo FPC flexível de 24 pinos, permitindo seu posicionamento flexível dentro dos gabinetes dos dispositivos. Ele é compatível com conjuntos circulares e lineares de 4 microfones, permitindo a captura omnidirecional em 360° ou a captação direcional frontal. O sistema pode operar por USB (UAC 2.0) ou I2S, enquanto o ESP32S3 integrado permite conectividade IoT, controle local e integração mais fácil com aplicações embarcadas.


<table align="center">
  <tr>
    <th>reSpeaker Flex XVF3800 Linear com XIAO ESP32S3 </th>
    <th>reSpeaker Flex XVF3800 Circular com XIAO ESP32S3</th>

  </tr>
  <tr>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Linear-4withXIAOESP32S3.jpg" style={{width:500, height:'auto'}}/></div></td>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Circular-4withXIAOESP32S3.jpg" style={{width:500, height:'auto'}}/></div></td>

  </tr>
  <tr>
    <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
      <a class="get_one_now_item" href="https://www.seeedstudio.com/reSpeaker-Flex-XVF3800-Linear-4-with-XIAO-ESP32S3-p-6736.html" target="_blank">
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

## Recursos 

- **Design modular separado**: A placa principal e a placa do conjunto de microfones são fisicamente separadas e conectadas por um cabo flat FPC, permitindo posicionamento flexível no gabinete de qualquer produto

- **Opções de configuração de microfones**: Alterne entre um conjunto circular de 4 microfones (captação em 360°, espaçamento de 44 mm) ou um conjunto linear de 4 microfones (diretividade frontal de 180°, espaçamento de 33 mm) usando a mesma placa principal

- **Processamento de áudio XMOS XVF3800**: Conjunto completo de AEC, AGC, DoA, formação de feixe multicanal, VAD, supressão de ruído e redução de reverberação

- **Dois modos de operação**: USB UAC 2.0 para conexão imediata com PCs e SBCs; modo I2S para integração direta em sistemas embarcados

- **Conectividade USB dupla**: A porta USB-C e a porta PH2.0 com trava são compatíveis com áudio UAC 2.0 e atualização de firmware via DFU

- **Amplificador de alto-falante integrado**: Permite acionar alto-falantes de 10 W e 4 ohms por meio de um conector JST, com saída AUX de 3,5 mm para fones de ouvido

- **Suporte ao XIAO ESP32S3**: O módulo pré-soldado adiciona Wi-Fi/Bluetooth, com barramentos I2S e I2C conectados diretamente ao XVF3800 para controle sem fio e encaminhamento de áudio

- **Flexibilidade de firmware**: Duas variantes de firmware USB (2 e 6 canais), firmware I2S, atualização DFU via dfu-util e persistência da configuração após desligar e ligar o dispositivo

- **SDK Python**: Formato de gravação, volume, parâmetros de algoritmos e roteamento de canais ajustáveis via Python


## Componentes principais 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/main.jpg" alt="pir" width={800} height="auto" /></p>


### Placa principal

| Componente / Recurso | Descrição |
|--------------------|------------|
| **Processador de áudio principal** | XMOS XVF3800 (firmware v3.2.1), responsável por todo o processamento digital de áudio, incluindo AEC, formação de feixe, DoA e supressão de ruído |
| **Codec de áudio** | TLV320AIC3104, responsável pela conversão de áudio e saída DAC |
| **Interface FPC do conjunto de microfones** | Conector FPC de 24 pinos com trava, compatível com conjuntos de até 8 microfones e 2 linhas GPIO |
| **Porta USB-C** | Áudio UAC 2.0, atualização de firmware via DFU e alimentação |
| **Porta PH2.0** | Conector com trava; oferece o mesmo suporte a áudio UAC 2.0 e DFU da porta USB-C |
| **Conector AUX de 3,5 mm** | Saída lateral para fones de ouvido acionada pelo DAC integrado |
| **Conector JST para alto-falante** | Conector de montagem vertical que aciona alto-falantes de até 10 W a 4 Ω; ponto de solda mantido para conexão direta por fios |
| **Terminal de alimentação externa** | Fornece 12 V a todo o sistema e suporta cargas de alto-falante de 10 W (prioridade P1) |
| **Botão RST** | Reinicialização por hardware do XVF3800 |
| **Botão SafeMode (inicialização)** | Mantenha pressionado ao ligar para entrar no modo de segurança e recuperar o firmware |
| **LED PWR** | Indicador verde de alimentação ligada |
| **Ponto de depuração** | Ponto de solda reservado para XMOS XTAG4 (não soldado na fábrica) |
| **Conectores de pinos de E/S do XMOS 3800** | Conectores de pinos e pontos de solda expostos para I2C, I2S, 5V/GND, pinos de alto-falante e demais E/S do XVF3800 |
| **Furos de montagem** | 4 × furos de montagem M3 |
| **XIAO ESP32S3** | Permite soldar um XIAO ESP32S3 para uso como dispositivo host |
| **GPIO do XIAO ESP32S3** | Os GPIO restantes podem ser usados para expansão de E/S e periféricos |

### Placa do conjunto circular 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/flex_doa.jpg" alt="pir" width={800} height="auto" /></p>

| Componente / Recurso | Descrição |
|--------------------|------------|
| **Microfones** | 4× microfones PDM MEMS com espaçamento de 44 mm, dispostos em formato circular |
| **Padrão de captação** | Captura de áudio omnidirecional em 360° |
| **Interface** | Conector FPC para a placa principal |
| **Montagem** | 3 × furos de montagem M3 para fixação em gabinete ou carcaça |




### Placa do conjunto linear

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/flex_linear.jpg" alt="pir" width={800} height="auto" /></p>

| Componente / Recurso | Descrição |
|--------------------|------------|
| **Microfones** | 4× microfones PDM MEMS com espaçamento de 33 mm, dispostos em formato linear |
| **Padrão de captação** | Padrão de captação frontal de aproximadamente 180°, com supressão do som traseiro |
| **Interface** | Conector FPC; o cabo pode ser passado pela lateral ou pela parte traseira |
| **Montagem** | 2 × furos de montagem M3 |


### Suporte ao XIAO ESP32S3 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/xiao_esp32s3.png" alt="pir" width={700} height="auto" /></p>
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/header_pinout.jpg" alt="pir" width={800} height="auto" /></p>


A placa principal do reSpeaker Flex inclui uma área dedicada para soldar um módulo Seeed Studio XIAO ESP32S3, adicionando conectividade Wi-Fi e Bluetooth à cadeia de processamento de áudio do XVF3800. Os SKUs que incluem o XIAO (-C4-1 e -L4-1) são fornecidos com esse módulo pré-instalado; nos SKUs básicos (-C4-0 e -L4-0), a área permanece sem o módulo.
Quando o XIAO está instalado, as seguintes conexões são estabelecidas entre ele e o XVF3800:

- **Barramento I2S** — barramento duplo (reprodução e gravação) com BCLK, MCLK e LRCLK compartilhados para transmissão de áudio em ambas as direções
- **Barramento I2C** — para leitura e gravação dos parâmetros de configuração do XVF3800 a partir do XIAO
- **Linha RST** — o XIAO pode acionar uma reinicialização por hardware do XVF3800 por meio de um pino de E/S dedicado
- **E/S restantes do XIAO** — disponibilizadas em conectores de pinos e pontos de solda identificados para expansão pelo usuário

### Portas USB Type-C

O reSpeaker Flex com XIAO ESP32S3 possui duas portas USB Type-C, cada uma com uma finalidade diferente.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/respeaker_flex_usb_c_ports.png" alt="reSpeaker Flex USB Type-C Ports" width={600} height="auto" /></p>

| Porta USB Type-C | Descrição |
| --- | --- |
| **Porta USB-C do Flex** | Usada para transmissão de áudio USB, atualizações de firmware do reSpeaker Flex e configuração de parâmetros de áudio. |
| **Porta USB-C do ESP32** | Usada para carregar programas no XIAO ESP32S3 e para depuração serial. |

:::note

Para usar o reSpeaker Flex como dispositivo de áudio USB, conecte-o à **porta USB-C do Flex** e verifique se o reSpeaker Flex está executando o [firmware USB](https://wiki.seeedstudio.com/pt-br/respeaker_flex_introduction/#atualizar-firmware).

:::

### Conector de pinos 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/pinheader_2.jpg" alt="pir" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/pinheader_1.png" alt="pir" width={600} height="auto" /></p>


### Cabo FPC de 24 pinos 

A interface FPC do conjunto de microfones é um conector de 24 pinos com passo de 0,5 mm e trava, e o cabo flat FPC de 20 cm incluído na caixa é compatível com esse conector.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/24_fpc_cable.png" alt="pir" width={600} height="auto" /></p>

| Pino | Nome do sinal | Tipo | Descrição da função | Observações |
|-----|------------|------|----------------------|-------|
| 1 | MIC_VDD | Alimentação | Alimentação dos microfones | Alimentação de 3,3 V |
| 2 | MIC_VDD | Alimentação | Alimentação dos microfones | Pino duplo para maior estabilidade da alimentação |
| 3 | GND | GND | Terra de retorno da alimentação | GND da alimentação |
| 4 | MIC_CLK | Saída | Sinal de clock global | Sinal principal, 2–4 MHz |
| 5 | GND | GND | Terra de blindagem do clock | Terra dedicado ao clock |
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
| 22 | GPIO_1 | E/S | Entrada/saída de uso geral | Função de expansão |
| 23 | GPIO_2 | E/S | Entrada/saída de uso geral | Função de expansão |
| 24 | GND | GND | Terra de blindagem do GPIO | Absorve o ruído do GPIO |

## Primeiros passos

:::note
Para garantir a captação ideal de voz e o funcionamento adequado dos algoritmos de áudio, certifique-se de que a abertura do microfone na parte traseira do dispositivo esteja voltada para a fonte sonora. A abertura do microfone está localizada no lado em que o logotipo da Seeed Studio está impresso. 
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/array_mic_inlet.jpg" alt="pir" width={800} height="auto" /></p>
:::

### Preparação do hardware 

- Cabo USB tipo C 
- Computador host ou Raspberry Pi 


### Grave o firmware I2S 

Para usar o reSpeaker Flex com o XIAO ESP32S3, certifique-se de que o firmware do reSpeaker Flex seja a versão `I2S`. Consulte a seção de gravação de firmware para gravar a versão mais recente do firmware `I2S`. Acesse a [seção](https://wiki.seeedstudio.com/pt-br/respeaker_flex_introduction/#atualizar-firmware).


:::note
Normalmente, o reSpeaker Flex com o XIAO ESP32S3 vem com o firmware de fábrica configurado para a versão I2S.
:::

## Preparação do software

### Instale o Arduino IDE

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

#### Instale o Arduino-ESP32

Para iniciar o processo de instalação usando o gerenciador de placas, siga estas etapas:

- Instale a versão oficial atual do Arduino IDE, versão 1.8 ou posterior. A versão atual está disponível no site [arduino.cc](https://www.arduino.cc/en/Main/Software).

- Inicie o Arduino e abra a janela `Settings`.

- Insira um dos links de lançamento acima no campo Additional Board Manager URLs. Você pode adicionar várias URLs, separando-as por vírgulas.

```
https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/respeaker/preference.png" alt="pir" width={800} height="auto" /></p>

- Abra `Boards Manager` na barra lateral, pesquise `ESP32` e clique em `INSTALL`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/respeaker/install-board.png" alt="pir" width={800} height="auto" /></p>

- Reinicie o Arduino IDE.

### Biblioteca de suporte 

:::note
Instale a [biblioteca Arduino Audio Tools](https://github.com/pschatzmann/arduino-audio-tools) para executar os exemplos fornecidos.
:::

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


