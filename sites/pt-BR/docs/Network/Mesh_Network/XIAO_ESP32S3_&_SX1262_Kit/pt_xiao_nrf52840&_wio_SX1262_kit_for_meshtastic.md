---
description: Meshtastic baseado no kit XIAO nRF52840 e Wio-SX1262
title: Primeiros passos com o kit XIAO nRF52840 e Wio-SX1262
image: https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/52840-kit.webp
slug: /xiao_nrf52840&_wio_SX1262_kit_for_meshtastic
sidebar_position: 2
sku: 102010710
last_update:
  date: 12/01/2026
  author: Advent Jiang
createdAt: '2025-03-13'
updatedAt: '2026-09-18'
url: https://wiki.seeedstudio.com/pt-br/xiao_nrf52840&_wio_SX1262_kit_for_meshtastic/
---


<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/3/-/3-102010710-nrf52840_wio-sx1262-kit_1.jpg" alt="pir" width={800} height="auto" /></p>

Este kit combina o XIAO nRF52840 e o Wio-SX1262, oferece suporte a BLE5.0, Thread, Zigbee e LoRa (862-930MHz) e opera com baixo consumo de energia. Pode ser aplicado em diversas áreas, como [Meshtastic®](https://meshtastic.org/), redes de sensores, monitoramento ambiental, rastreamento de ativos, educação e inovação.

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-nRF52840-Wio-SX1262-Kit-for-Meshtastic-p-6400.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
    </a>
</div>

<br></br>

## Visão geral

### Recursos

- **Microcontrolador versátil**: Incorpora o chip Nordic nRF52840 com FPU, operando a até 64 MHz, com várias portas de desenvolvimento e suporte a Arduino / CircuitPython / Micropython
- **Alto desempenho LoRa**: LoRa de longo alcance no Semtech SX1262, com suporte às bandas de 868/915 MHz.
- **Comunicação sem fio de modo duplo (BLE + LoRa)**: Oferece suporte aos modos Bluetooth e LoRa, permitindo a interconexão entre diferentes domínios.
- Com dimensões de apenas **21 mm × 17 mm × 22 mm** quando montado, combina uma antena BLE integrada com uma antena LoRa IPEX externa (antena FPC incluída no kit).

### Especificações

| **Produto** | **Especificações** |  
| :- | :- |  
| [XIAO nRF52840](https://www.seeedstudio.com/Seeed-XIAO-BLE-nRF52840-p-5201.html) | **MCU:** Nordic nRF52840  <br /> **Núcleo:** ARM® Cortex®-M4 com FPU, até 64 MHz |  
| [Wio-SX1262](https://www.seeedstudio.com/Wio-SX1262-for-XIAO-p-6379.html) | **Módulo LoRa:** Semtech SX1262  <br /> **Frequência:** 862&#126;930MHz |  
| **Comunicação sem fio** | Bluetooth 5.0 / NFC |  
| **Interface** | **XIAO nRF52840:**  <br /> - 1x UART, 1x I²C, 1x SPI (conecta-se ao SX1262)  <br /> - 1x NFC, 1x SWD, 11x GPIO (PWM)  <br /> - 6x ADC  <br /> **Wio-SX1262:**  <br />  - 1x SPI (conecta-se ao XIAO nRF52840) |  
| **Alimentação** | **Tensão de entrada:**  <br /> - Tipo C: 5V  <br /> - Bateria (BAT): íons de lítio de 3,7V nominais (4,2V com carga completa)  <br /> **Corrente de carregamento da bateria:** 50mA / 100mA  <br /> **Consumo de energia em espera:** &lt;5µA (placa XIAO nRF52840 em sono profundo; o consumo do kit completo com Meshtastic é diferente — consulte a planilha de cálculo de consumo na [página do produto](https://www.seeedstudio.com/XIAO-nRF52840-Wio-SX1262-Kit-for-Meshtastic-p-6400.html)). |  
| **Temperatura de operação** | -40°C &#126; 65°C |  
| **Dimensões** | 21 x 17,8 mm (área ocupada pela PCB do XIAO); conjunto montado: 21 x 17 x 22 mm |  

### Pinagem

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=nrf52" target="_blank" rel="noopener noreferrer">Explore a pinagem interativa</a>
</div>

<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/imageXIAO_nRF52840-2.png" alt="pir" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/image_Wio-SX1262_-1.png" alt="pir" width={800} height="auto" /></p>

## Primeiros passos

O kit XIAO nRF52840 e Wio-SX1262 vem com o firmware Meshtastic pré-gravado, permitindo que você comece rapidamente.

Conecte a antena LoRa IPEX FPC incluída ao conector IPEX do Wio-SX1262 antes do primeiro uso. Não transmita sem uma antena conectada.

### Gravar o firmware

:::caution nota
Atualizações OTA (sem fio) não são compatíveis com este kit. Atualize o firmware arrastando e soltando o arquivo UF2 ou usando o Meshtastic Web Flasher.
:::

**Instruções em vídeo:**

<div class="video-container">
<iframe width="100%" height="500" src="https://www.youtube.com/embed/li6DTOeXK3M" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

Vídeo de referência: processo de gravação DFU do nRF52 (demonstrado no SenseCAP T1000-E); as mesmas etapas de entrar no modo DFU e arrastar o arquivo UF2 se aplicam a este kit.

Acesse o [Meshtastic Web Flasher](https://flasher.meshtastic.org/).

Conecte o kit ao seu PC, selecione o dispositivo `Seeed` → `Seeed XIAO nRF52840 Kit`, escolha o firmware mais recente e clique em `Flash`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/select-device.png" alt="pir" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/filw-flash.png" alt="pir" width={800} height="auto" /></p>

Clique em `Enter DFU Mode` e selecione a porta serial chamada `XIAO-xxx`; uma unidade USB chamada `XIAO-xxx` (bootloader UF2) aparecerá. Clique em `Download UF2` no gravador para salvar o arquivo de firmware e arraste o arquivo .uf2 para a unidade `XIAO-xxx`; o dispositivo reiniciará após a cópia. Se a unidade não aparecer, pressione duas vezes o botão RST para entrar no modo DFU (necessário em bootloaders mais antigos).

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/52840-connect.png" alt="pir" width={800} height="auto" /></p>

Se o dispositivo não iniciar, pressione RST duas vezes para montar a unidade UF2 `XIAO-xxx` e arraste um novo arquivo .uf2 para recuperá-lo.

### Verificar o nome do nó

Acesse o [Meshtastic Flasher](https://flasher.meshtastic.org/) e abra o `Serial Monitor`; procure por `nodenum` para encontrar o ID do nó correspondente.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/device-name3.png" alt="pir" width={800} height="auto" /></p>

:::tip
Os últimos quatro dígitos de nodenum são o sufixo do nome do dispositivo no aplicativo (por exemplo, nodenum 0x9e20d02c → Meshtastic_d02c).
:::

### Conexão à bateria

Use uma bateria de íons de lítio de 3,7 V adequada, com circuito de proteção. Ao soldar, o terminal negativo é o lado mais próximo da porta USB; o positivo fica mais distante da USB. A corrente de carregamento pode ser selecionada entre 50 mA e 100 mA por meio de P0.13 (consulte a [wiki do XIAO nRF52840](https://wiki.seeedstudio.com/pt-br/XIAO_BLE/)).

### Conectar pelo aplicativo

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>

<TabItem value="ios" label="Aplicativo iOS">

- Selecione o dispositivo desejado no painel Bluetooth.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connect-radio.png" alt="pir" width={300} height="auto" /></p>

- Insira o código (o código padrão é `123456`) e clique em `OK` para conectar o dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/pair1.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicativo Android">

- Clique em `+` e escolha o dispositivo desejado.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/an-choose.png" alt="pir" width={600} height="auto" /></p>

- Insira o código (o código padrão é `123456`) e clique em `OK` para conectar o dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/click-ok.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

### Configurar os parâmetros

Para começar a se comunicar pela rede mesh, você deve definir sua região. Essa configuração controla a faixa de frequência usada pelo dispositivo e deve ser definida de acordo com sua localização.

<Tabs>
<TabItem value="ios" label="Aplicativo iOS">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/set-region.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicativo Android">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/an-region.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

**Lista de regiões**

|**Código da região**|**Descrição**|**Faixa de frequência (MHz)**|**Ciclo de trabalho (%)**|**Limite de potência (dBm)**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|Não definida|Não se aplica|Não se aplica|Não se aplica|
|US|Estados Unidos|902.0 - 928.0|100|30|
|EU_868|União Europeia 868MHz|869.4 - 869.65|10|27|

Consulte [Região LoRa por país](https://meshtastic.org/docs/configuration/region-by-country/) para obter uma lista mais abrangente.

:::info
**EU_868** deve respeitar um limite de ciclo de trabalho de 10% por hora, calculado a cada minuto em uma janela móvel de 1 hora. Seu dispositivo interromperá a transmissão se atingir esse limite, até que ela seja permitida novamente.
:::

Agora que você definiu a região LoRa no dispositivo, pode continuar ajustando as [configurações LoRa](https://meshtastic.org/docs/configuration/radio/lora/) conforme suas necessidades.

#### Configuração do sensor GNSS

Conecte um [módulo GNSS L76K](https://www.seeedstudio.com/L76K-GNSS-Module-for-Seeed-Studio-XIAO-p-5864.html) para criar um rastreador.

<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/image_102010710.gif" alt="pir" width={600} height="auto" /></p>


### O SX-1262 compatível
[Clique aqui](https://www.seeedstudio.com/Wio-SX1262-for-XIAO-p-6379.html) para adquirir o SX1262 vendido separadamente.

Observação: o Wio-SX1262 fornecido com o kit XIAO ESP32-S3 usa uma configuração de pinos diferente e não é compatível com este kit.

## Perguntas frequentes e solução de problemas

### O dispositivo não é detectado ou não entra no modo de gravação?

ESP32-S3: desconecte o USB, mantenha BOOT pressionado e conecte-o novamente. nRF52840: pressione RST duas vezes para montar a unidade UF2 XIAO-xxx.

### O Bluetooth não emparelha ou solicita um PIN?

O PIN de emparelhamento padrão é 123456; verifique se o BLE está ativado, remova o dispositivo da lista e emparelhe-o novamente.

### Sem sinal de GPS ou posição indisponível?

Confirme se a antena GNSS está conectada e se o módulo não está encaixado ao contrário; defina GPS Mode = ENABLED; vá para um local aberto com visão do céu; aguarde cerca de 30 s para a inicialização a frio.

### A bateria mostra "Plugged in" ou um nível incorreto?

Quando conectado por USB, o aplicativo exibe "Plugged in". O ESP32-S3 não possui ADC para a bateria, portanto o nível durante a alimentação por bateria é desconhecido ou impreciso; o kit nRF52840 pode ler a tensão da bateria.

### O dispositivo não transmite ou não consegue alcançar outros dispositivos?

Primeiro, defina a região LoRa; use o mesmo canal e a mesma predefinição de modem dos outros dispositivos; mantenha a antena LoRa conectada.

### Por que as mensagens chegam em apenas uma direção?

Se você recebe regularmente mensagens de outro nó, mas suas respostas raramente chegam até ele, pode haver um **enlace assimétrico**. Por exemplo, um nó de alta potência pode alcançá-lo mesmo quando sua resposta é fraca demais para ele captar. A interferência perto desse nó também pode mascarar sua resposta. Uma única mensagem perdida, por si só, não indica uma falha de hardware.

1. Verifique se os dois rádios usam a mesma região, a mesma predefinição do modem e o mesmo slot de frequência. Para um teste de canal, faça corresponder o nome e a chave do canal.
2. Em uma área aberta e a curta distância, revezem-se no envio de algumas mensagens numeradas nesse canal. Verifique quais números realmente chegaram a cada extremidade. Uma confirmação de transmissão pode significar apenas que outro nó retransmitiu a mensagem.
3. Repita o teste na distância original. Se apenas uma direção se tornar pouco confiável, eleve as antenas ou afaste o nó receptor de transmissores próximos e tente novamente.

### As configurações ou os canais desapareceram após a gravação?

"Full Erase and Install" apaga toda a configuração do nó; exporte-a antes da gravação e importe-a novamente depois.

### Como atualizar o firmware?

ESP32-S3: Web Flasher / serial (sem OTA). nRF52840: arrastar e soltar UF2 / Web Flasher; recupere um dispositivo que não inicializa clicando duas vezes em RST e arrastando um novo arquivo .uf2.

## Recursos
### Arquivos

- **[PDF]** [Projeto de referência do Xiao](https://files.seeedstudio.com/wiki/XIAO/XIAO-Reference-Design.pdf)
- **[PDF]** [Relatório de teste de distância de comunicação BLE do Seeed Studio XIAO nRF52840](https://files.seeedstudio.com/wiki/XIAO-BLE/Seeed_XIAO_BLE_nRF52840_BLE_Communication_Distance_Test_Report.pdf)
- **[ZIP]** [Seeed Studio XIAO nRF52840 CE |FCC|MIC](https://files.seeedstudio.com/wiki/XIAO-BLE/XIAO-nRF52840-CE-FCC-MIC.zip)
- **[PDF]** [Folha de dados do nRF52840](https://files.seeedstudio.com/wiki/XIAO-BLE/nRF52840_PS_v1.5.pdf)
- **[PDF]** [Esquema do Seeed Studio XIAO nRF52840](https://files.seeedstudio.com/wiki/XIAO-BLE/Seeed-Studio-XIAO-nRF52840-Sense-v1.1.pdf)
- **[ZIP]** [Arquivo KiCAD do Seeed Studio XIAO nRF52840](https://files.seeedstudio.com/wiki/XIAO-BLE/SeeedStudio_XIAO_nRF52840_v1.1_SCH&PCB.zip)
- **[ZIP]** [Arquivo Eagle do Seeed Studio XIAO nRF52840](https://files.seeedstudio.com/wiki/XIAO-BLE/SeeedStudio_XIAO_nRF52840_v1.1_KiCAD.zip)
- **[DXF]** [Dimensões do Seeed Studio XIAO nRF52840 em DXF](https://files.seeedstudio.com/wiki/XIAO-BLE/XIAO-nRF52840-DXF.zip)
- **[LBR]** [Pegada Eagle do Seeed Studio XIAO nRF52840](https://files.seeedstudio.com/wiki/XIAO-BLE/Seeed-Studio-XIAO-nRF52840-footprint-eagle.lbr)
- **[XLSX]** [Planilha de pinagem do Seeed Studio XIAO nRF52840](https://files.seeedstudio.com/wiki/XIAO-BLE/XIAO-nRF52840-pinout_sheet.xlsx)
- 🔗 **[Kicad]** [Pegada do Seeed Studio XIAO nRF52840](https://github.com/Seeed-Studio/OPL_Kicad_Library/tree/master/Seeed%20Studio%20XIAO%20Series%20Library)
- **[PDF]** [Diagrama esquemático do SX1262 compatível com Xiao nRF52840](https://files.seeedstudio.com/products/113010003/Wio-SX1262%20for%20XIAO%20V1.0.pdf)
- **[PDF]** [Folha de dados do módulo Wio SX-1262](https://files.seeedstudio.com/products/SenseCAP/Wio_SX1262/Wio-SX1262_Module_Datasheet.pdf
)

### Recursos do curso

<div align="middle"><img width="400" src="https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/cover.jpg" /></div>

- **[Livro digital]** [XIAO: Grande potência, placa pequena — Dominando Arduino e TinyML](https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/)

## Suporte técnico e discussão sobre produtos

<p style={{textAlign: 'center'}}>
  <a href="https://www.facebook.com/groups/1755190828846458" target="_blank">
    <img 
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BannerQRCode_FBNew.jpg" 
      border="0" 
      style={{width: '90%', maxWidth: '800px', height: 'auto'}} 
    />
  </a>
</p>

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>