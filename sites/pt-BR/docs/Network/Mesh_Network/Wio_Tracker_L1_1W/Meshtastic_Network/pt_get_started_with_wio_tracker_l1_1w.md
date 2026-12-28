---
description: Configure o Wio Tracker L1 Pro (1W) e o Wio Tracker L1 1W Dev Kit, incluindo alimentação, pareamento Bluetooth, configurações LoRa e conexões de periféricos.
title: Primeiros passos com o Wio Tracker L1 1W
keywords:
  - Meshtastic
image: https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-in-use.jpg
slug: /get_started_with_wio_tracker_l1_1w
sidebar_position: 3
last_update:
  date: 12/05/2026
  author: Seeed Studio
createdAt: '2026-08-03'
updatedAt: '2026-12-05'
url: https://wiki.seeedstudio.com/pt-br/get_started_with_wio_tracker_l1_1w/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Este guia aborda o **Wio Tracker L1 Pro (1W)** (SKU **100069265**) e o **Wio Tracker L1 1W Dev Kit** (SKU **100098816**). Para conhecer as diferenças entre os modelos, especificações, requisitos de alimentação e atribuições de pinos, consulte [Introdução ao Wio Tracker L1 1W](/pt-br/wio_tracker_l1_1w_intro/).

:::tip
Os vídeos e algumas capturas de tela usam o L1 Pro original ou outros dispositivos Meshtastic como referências de interface. Para selecionar o firmware, carregar a bateria e conectar o hardware, siga as instruções escritas para o modelo 1W em vez dos vídeos do L1 original. Os nomes dos menus podem variar conforme as versões do firmware e do aplicativo.
:::

:::tip Potência de transmissão padrão
A potência de transmissão padrão para ambos os modelos 1W é `30 dBm` (1 W). Quando o nível de bateria exibido é de aproximadamente 30%, a proteção contra bateria fraca reduz a potência de saída para `22 dBm`; consulte [Redução automática da potência de transmissão com bateria fraca](#redução-automática-da-potência-de-transmissão-com-bateria-fraca).
:::

A classificação de 1 W representa a capacidade de transmissão do hardware, não uma exigência de transmitir na potência máxima. Configure a região correta e use uma potência de transmissão permitida para sua localização e instalação da antena.

## Visão geral do hardware

O hardware 1W usa um módulo LoRa Wio-SX1262-1W dedicado.

<p style={{textAlign: 'center'}}>
  <a href="https://files.seeedstudio.com/wiki/1W/download.png" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/wiki/1W/download.png" alt="Wio Tracker L1 1W development board front and back with labels for the display, buttons, switches, LEDs, USB-C, Grove, solar, battery, LoRa antenna, and GNSS antenna connectors" width={1000} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  </a>
</p>

Para os diagramas de blocos dos sistemas Pro e Dev Kit, consulte [Visão geral do hardware](/pt-br/wio_tracker_l1_1w_intro/#visão-geral-do-hardware).

| Componente | Especificação |
| --- | --- |
| MCU | Nordic nRF52840 |
| Módulo LoRa | Wio-SX1262-1W |
| Módulo GNSS | Quectel L76KB |
| Memória flash externa | P25Q16SH, 16 Mbit (2 MB) |
| Bateria | Pro: bateria integrada de 2300 mAh; Dev Kit: bateria não incluída |
| Conector da bateria | 2 pinos, passo de 2,5 mm (J2, XH-2A-WT) |
| Controlador de carregamento | BQ25616, com uma chave física de habilitação do carregamento (SW3) |
| Conector Grove | 4 pinos, passo de 2,0 mm, com alimentação de 5 V comutada; saída máxima do conversor elevador de 200 mA |
| Interface do display | Conector FPC com sinais I2C |
| Controles | Chave de alimentação, chave de habilitação do carregamento, botão de reinicialização, botão de menu e joystick de quatro direções com função de pressionamento |

## Tutorial em vídeo

### Parte 1: Desembalagem

Coloque a chave de alimentação principal em `ON` para ligar o Pro ou o Dev Kit. Se o Dev Kit não tiver uma bateria instalada, conecte-o primeiro a uma fonte de alimentação externa.

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/Wi_YmE76YcY?si=Ad-pUhle5X9QppPR" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### Parte 2: Gravação do firmware

:::caution observação
Não use NRF-OTA para atualizar o firmware. Use o procedimento UF2 específico do dispositivo descrito em [Gravar o firmware](#gravar-o-firmware).
:::

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/hcjai4J1894?si=S_jaEfXVThWXscVJ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### Parte 3: Uso do dispositivo

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/Q97w2ompPtI?si=yLbAgE4cBbT6NbHS" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

#### Barra de menus

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/Menu.jpeg" alt="Menu reference screenshot" width={600} height="auto" /></p>

#### Buzzer

Você pode ativar ou desativar o buzzer na barra de menus.

- Ativar o buzzer: `Settings` -> `Notification` -> `Buzzer Action` -> `All enabled`.
- Desativar o buzzer: `Settings` -> `Notification` -> `Buzzer Action` -> `Disable`.

<div class="table-center">
<iframe width="350" height="450" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/buzzer%20_turnonturnoff.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

### Parte 4: Conexão com o celular

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/OFtUwN3z0tI?si=9zr3j-hLuoj0-CXi" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### Parte 5: Diferentes estados

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/eZa8kfUD2e4?si=3Fe_30obcercIXXO" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

## Primeiros passos

:::danger
Sempre conecte uma antena LoRa compatível com sua faixa de frequência antes de transmitir. A antena deve suportar uma potência de entrada de RF de pelo menos 1 W.
:::

:::danger observação
Não desconecte a alimentação durante a gravação do firmware ou de um bootloader. Aguarde até que as alterações de configuração sejam salvas antes de reiniciar o dispositivo.
:::

### Gravar o firmware

1. Conecte o L1 1W ao computador com um cabo USB de dados. Abra o [Meshtastic Web Flasher](https://flasher.meshtastic.org/) no Chrome ou Edge para computador.
2. Clique em **Select Target Device** e pesquise por `L1`. Escolha **Seeed Wio Tracker L1 Pro 1W**, o cartão destacado abaixo. As opções L1 padrão e L1 E-Ink usam firmwares diferentes.

   <img src="https://files.seeedstudio.com/wiki/1W/l1-1w-web-flasher-target.png" alt="Three L1 search results with the Seeed Wio Tracker L1 Pro 1W card outlined in red" width={1024} height={694} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

3. Em **Firmware**, selecione uma versão que inclua a compilação 1W. A captura de tela mostra **2.8.3.65961e2 Alpha**, que fornece o arquivo UF2 para 1W. Clique em **Flash**, leia as notas da versão e clique em **Continue** se solicitado.

   <img src="https://files.seeedstudio.com/wiki/1W/l1-1w-web-flasher-firmware.png" alt="Web Flasher with Seeed Wio Tracker L1 Pro 1W and an example Alpha release selected beside the Flash button" width={1315} height={446} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

4. Em **Flash Seeed Wio Tracker L1 Pro 1W**, clique em **Enter DFU Mode**, selecione a porta serial USB do dispositivo e clique em **Connect**. Você também pode entrar no modo DFU pressionando rapidamente duas vezes o botão **Reset** do dispositivo. Uma unidade removível aparecerá no computador. Seu nome depende do bootloader.

   <img src="https://files.seeedstudio.com/wiki/1W/l1-1w-web-flasher-dfu.png" alt="L1 Pro 1W flash dialog showing Enter DFU Mode, the removable drive example, and Download UF2" width={1035} height={782} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

5. Clique em **Download UF2**. O nome do arquivo de firmware começa com `firmware-seeed_wio_tracker_L1_Pro_1W-` e termina em `.uf2`. Copie o arquivo para a unidade removível. Mantenha o USB conectado durante a cópia. A unidade desaparece quando o dispositivo reinicia. Depois que o Meshtastic iniciar, reconecte-se pelo aplicativo e verifique a versão do firmware.

Se **Download UF2** retornar um erro 404, volte a **Firmware** e escolha uma versão que inclua o arquivo 1W, como no exemplo acima. Se a unidade não aparecer, consulte [Entrar no modo DFU manualmente](#não-é-possível-entrar-no-DFU--entrar-no-modo-DFU-manualmente).

### Ligar o dispositivo

:::caution Requisito de alimentação para o Dev Kit
Para operar a 1 W sem bateria, alimente o Wio Tracker L1 1W Dev Kit com uma fonte estável de `5 V` capaz de fornecer pelo menos `2 A`. O Pro inclui uma bateria integrada de 2300 mAh. Ao usar alimentação USB ou carregar qualquer um dos modelos, use uma fonte estável de `5 V`.
:::

Levante a chave de alimentação para ligar o dispositivo.

:::tip
Se o dispositivo alimentado por bateria não iniciar, verifique a chave de alimentação principal e carregue a bateria com o carregamento habilitado. Para um Dev Kit sem bateria, verifique a fonte externa e o cabo USB. Use uma fonte USB regulada de 5 V; não aplique uma tensão maior diretamente à entrada USB.
:::

<div id="activate-battery-charging-on-wio-tracker-l1-1w-lite" />

### Ativar o carregamento da bateria no Wio Tracker L1 1W Dev Kit

O Dev Kit não inclui uma bateria por padrão. Se você instalar uma bateria compatível, a função de carregamento da bateria deverá ser ativada manualmente.

1. Instale uma bateria recarregável de íons de lítio de uma célula compatível usando o conector de bateria de 2 pinos com passo de 2,5 mm. Verifique se a polaridade do conector está correta. O circuito de carregamento está configurado para uma tensão de carga de 4,2 V.
2. Mova a chave `CHARGE` para a posição `ON`, conforme mostrado abaixo.
3. Conecte a placa a uma fonte de alimentação USB para carregar a bateria.

Se a chave `CHARGE` permanecer na posição `OFF`, o carregamento da bateria ficará desativado tanto para a entrada USB quanto para a entrada solar. Essa chave controla o pino de habilitação de carregamento do BQ25616; ela é independente da chave de alimentação principal.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/L1_1W/23431412.png" alt="Set the Wio Tracker L1 1W Dev Kit CHARGE switch to ON" width={400} height="auto" /></p>

### Conectar pelo aplicativo

<Tabs>

<TabItem value="ios" label="Aplicativo iOS">

- Selecione o dispositivo desejado no painel Bluetooth.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/device_select123.jpeg" alt="Select the target device in the iOS app" width={300} height="auto" /></p>

- Digite o PIN de pareamento configurado no dispositivo e clique em `OK`. Se o firmware fornecido usar um PIN fixo, ele poderá ser `123456`; caso contrário, use o PIN exibido na tela do dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/pairing_code123.png" alt="Enter the pairing code in the iOS app" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicativo Android">

- Clique em `+` e escolha o dispositivo desejado.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/an-choose-new.png" alt="Select the target device in the Android app" width={600} height="auto" /></p>

- Digite o PIN de pareamento configurado no dispositivo e clique em `OK`. Se o firmware fornecido usar um PIN fixo, ele poderá ser `123456`; caso contrário, use o PIN exibido na tela do dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/an-click-ok-new.png" alt="Enter the pairing code in the Android app" width={300} height="auto" /></p>

</TabItem>
</Tabs>

### Configurar o LoRa

Para começar a se comunicar pela rede mesh, você deve definir sua região. Essa configuração controla a faixa de frequência usada pelo dispositivo e deve ser definida de acordo com sua localização.

<Tabs>
<TabItem value="ios" label="Aplicativo iOS">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/configure_LoRa123.png" alt="Configure the LoRa region in the iOS app" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicativo Android">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/an-region-new.png" alt="Configure the LoRa region in the Android app" width={600} height="auto" /></p>

</TabItem>
</Tabs>

**Lista de regiões**

|**Código da região**|**Descrição**|**Faixa de frequência (MHz)**|**Ciclo de trabalho (%)**|**Limite de potência (dBm)**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|Não definido|N/A|N/A|N/A|
|US|Estados Unidos|902.0 - 928.0|100|30|
|EU_868|União Europeia 868 MHz|869.4 - 869.65|10|27|

Consulte [Região LoRa por país](https://meshtastic.org/docs/configuration/region-by-country/) para obter uma lista mais abrangente.

:::info
**EU_868** deve respeitar um limite de ciclo de trabalho de 10% por hora, calculado a cada minuto em uma janela móvel de 1 hora. Se esse limite for atingido, o dispositivo interromperá a transmissão até que ela seja permitida novamente.
:::

Agora que você definiu a região LoRa no dispositivo, pode continuar ajustando as [configurações LoRa](https://meshtastic.org/docs/configuration/radio/lora/) conforme suas necessidades.

## Configuração avançada

### Conectar pelo site

Se quiser enviar mensagens de texto e se comunicar com outros nós pelo site, você pode conectar o dispositivo ao [site do Meshtastic](https://client.meshtastic.org/messages/broadcast/0) agora.

  Etapa 1: Abra o site

[Clique aqui](https://client.meshtastic.org/messages/broadcast/0) para acessar o site.
 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshtasticWeb.png" alt="MeshtasticWeb reference screenshot" width={1000} height="auto" /></p>

  Etapa 2: Adicione o novo dispositivo

    Clique em "+ New Connection".

  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteAddNewConnection.png" alt="WebsiteAddNewConnection reference screenshot" width={600} height="auto" /></p>

    Há duas maneiras de se conectar. Escolha o método de sua preferência.

 Método 1: Via Bluetooth

    Escolha o método Bluetooth. Selecione o ID do dispositivo na janela pop-up.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshWebBluetooth.png" alt="MeshWebBluetooth reference screenshot" width={1000} height="auto" /></p>

 Método 2: Via conexão serial

    Escolha o método serial. Abra o gerenciador de dispositivos para verificar a qual porta o dispositivo está conectado. Selecione essa porta na janela pop-up.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteSerialConnection.png" alt="WebsiteSerialConnection reference screenshot" width={1000} height="auto" /></p>

    Seu dispositivo será exibido na lista. Clique nele para conectar. Se a conexão for bem-sucedida, você poderá ver o status do dispositivo diretamente no site.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteConnectionSuccess.png" alt="WebsiteConnectionSuccess reference screenshot" width={300} height="auto" /></p>

### Configurar o GPS

Ative o GPS. Você pode ajustar o intervalo de atualização e o intervalo de transmissão para obter informações de localização mais atualizadas.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS.png" alt="MeshGPS reference screenshot" width={500} height="auto" /></p>

No iOS, ative `Accurate Location`. Caso contrário, o posicionamento poderá apresentar desvios.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/IOSAccurateLocation.jpg" alt="IOSAccurateLocation reference screenshot" width={200} height="auto" /></p>

### Conexão de sensores

O conector Grove fornece alimentação chaveada de 5 V, com saída máxima de 200 mA do conversor elevador. Use um módulo cujos níveis de alimentação e sinal sejam compatíveis com essa interface; o nome do chip do sensor, por si só, não garante compatibilidade elétrica. Consulte as [interfaces de hardware e a lista de pinos](/pt-br/wio_tracker_l1_1w_intro/#lista-de-pinos) para conhecer as conexões da placa.

1. Desligue o dispositivo e desconecte a alimentação externa antes de conectar um periférico.
2. Verifique a tensão de alimentação, os níveis de sinal, a ordem dos pinos e a corrente necessária do módulo. Mantenha a carga total do Grove dentro do limite de 200 mA.
3. Conecte o módulo e ligue o dispositivo. O firmware instalado deve ativar a alimentação Grove e oferecer suporte ao periférico conectado.
4. Para um sensor ambiental, ative a telemetria ambiental e verifique se as leituras aparecem no aplicativo. Para um teclado CardKB, ative a configuração de entrada correspondente.

Os periféricos abaixo têm implementações de driver no Meshtastic. O funcionamento no dispositivo 1W ainda depende do módulo específico, da fiação, da alimentação Grove e do firmware instalado; é necessária a validação do hardware para cada combinação.

| Medição ou entrada | Periférico | Requisito de configuração |
| --- | --- | --- |
| Pressão | BMP085 | Módulo compatível e suporte à telemetria ambiental |
| Temperatura | [MCP9808](https://www.seeedstudio.com/Grove-I2C-High-Accuracy-Temperature-Sensor-MCP9808.html), PCT2075 | Módulo compatível e suporte à telemetria ambiental |
| Temperatura e umidade | [SHT31](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-SHT31.html), SHTC3, [SHT4X](https://www.seeedstudio.com/Grove-Temp-Humi-Sensor-SHT40-p-5384.html), AHT10 | Módulo compatível e suporte à telemetria ambiental |
| Temperatura, umidade e pressão | [BME280](https://www.seeedstudio.com/Grove-BME280-Environmental-Sensor-Temperature-Humidity-Barometer.html) | Módulo compatível e suporte à telemetria ambiental |
| Frequência cardíaca e SpO₂ | [MAX30102](https://www.seeedstudio.com/MAXREFDES117-HEART-RATE-AND-PULSE-OXIMETRY-MONITOR-p-2762.html) | Requer uma compilação personalizada com telemetria de saúde ativada; excluído da compilação padrão do projeto original |
| Entrada de teclado | CardKB | Requer suporte à entrada CardKB; conecte antes de ligar para detecção na inicialização |

<Tabs>

<TabItem value="ios" label="iOS">

- Ative a telemetria ambiental para um sensor ambiental compatível. Para exibir suas leituras no OLED, ative `On Screen`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/TelemetryIOS.png" alt="TelemetryIOS reference screenshot" width={900} height="auto" /></p>

</TabItem>

<TabItem value="Android" label="Android">

- Ative a telemetria ambiental para um sensor ambiental compatível. Para exibir suas leituras no OLED, ative `On Screen`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/TelemetryAndroid.png" alt="TelemetryAndroid reference screenshot" width={900} height="auto" /></p>

</TabItem>
</Tabs>

Com leituras válidas do sensor e `On Screen` ativado, o OLED pode exibir a página de telemetria ambiental.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Telemetryscreen.jpg" alt="Telemetryscreen reference screenshot" width={800} height="auto" /></p>

### Conexão da tela

Use a tela fornecida com o dispositivo. Para substituí-la, verifique se a pinagem do FPC de 30 contatos, a tensão de alimentação e o controlador da tela são compatíveis com a placa e o firmware instalado. Confirme as especificações da tela substituta antes de comprá-la; um conector correspondente, por si só, não garante compatibilidade.

Desligue o dispositivo e desconecte a alimentação externa antes de conectar ou desconectar a tela. Verifique a orientação dos contatos do cabo, insira o FPC sem forçá-lo e prenda o conector antes de ligar o dispositivo. Consulte a [interface da tela e a lista de pinos](/pt-br/wio_tracker_l1_1w_intro/#lista-de-pinos) para conhecer os sinais I2C do OLED.

### Configurar o toque

Acesse `Settings` -> `Ringtone Config` e insira a sequência RTTTL do toque que deseja usar para notificações externas.

<Tabs>
<TabItem value="ios" label="Aplicativo iOS">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/T1000E20260410.png" alt="T1000E20260410 reference screenshot" width={500} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicativo Android">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/ringtonex1.png" alt="ringtonex1 reference screenshot" width={900} height="auto" /></p>

</TabItem>
</Tabs>

<Tabs>
<TabItem value="13" label="The Legend of Zelda: Obtenção de item">

```plain
24:d=16,o=5,b=120:g,c6,d6,2g6
```
</TabItem>

<TabItem value="14" label="Tema do Super Mario (curto)">

```plain
24:d=4,o=5,b=100:16e6,16e6,32p,8e6,16c6,8e6,8g6,8p,8g
```
</TabItem>

<TabItem value="15" label="Moeda do Mario">

```plain
24:d=8,o=6,b=200:b,e7
```
</TabItem>

<TabItem value="16" label="Toque da Nokia">

```plain
24:d=4,o=5,b=180:8e6,8d6,f#,g#,8c#6,8b,d,e,8b,8a,c#,e,2a
```
</TabItem>

<TabItem value="17" label="Reforço do Mario">

```plain
powerup:d=16,o=5,b=200:g,a,b,c6,d6,e6,f#6,g6,a6,b6,2c7
```
</TabItem>

<TabItem value="18" label="CQ em código Morse">

```plain
24:d=16,o=6,b=120:8c,p,c,p,8c,p,c,4p,8c,p,8c,p,c,p,8c,8p
```
</TabItem>

</Tabs>

## Perguntas frequentes

### Restrição na configuração da potência de transmissão do SX1262

:::caution Requisito para desenvolvimento de firmware
Ao desenvolver firmware para o Wio Tracker L1 1W, **não configure a potência de transmissão do chip SX1262 para `14 dBm`**. Essa configuração pode causar saturação do amplificador de potência (PA) interno ou uma queda da tensão de alimentação.
:::

Essa restrição se aplica à configuração de potência do chip SX1262. Não a confunda com a potência de saída de RF do dispositivo 1W completo, como os níveis de `30 dBm` e `22 dBm` descritos abaixo.

### Redução automática da potência de transmissão com bateria fraca

Quando o nível de bateria exibido atinge aproximadamente **30%**, correspondendo a uma tensão de bateria de cerca de **3,512 V**, o dispositivo reduz automaticamente sua potência de transmissão de RF de **30 dBm para 22 dBm**.

Essa é uma medida de proteção contra bateria fraca. Ela reduz a demanda de corrente durante a transmissão para evitar que a tensão de alimentação do MCU caia o suficiente para causar uma reinicialização.

### Variações bruscas na porcentagem da bateria durante a descarga

A porcentagem de bateria exibida pode variar bruscamente por um curto período enquanto a bateria está descarregando. Nos testes, isso afetou apenas o valor exibido e os registros de log; nenhum outro comportamento anormal visível ao usuário foi observado.

A leitura da bateria volta ao normal por conta própria em **1 a 2 minutos**. Aguarde a leitura se estabilizar antes de verificar o nível da bateria novamente.

### O dispositivo trava ao selecionar Delete All Chats

O travamento causado por **Delete All Chats** é um erro conhecido no **Meshtastic 2.7**. Ele foi corrigido no **Meshtastic 2.8**.

Se você encontrar esse problema na versão 2.7, atualize para uma **compilação do firmware Meshtastic 2.8 compatível com 1W** seguindo as instruções em [Gravar firmware](#gravar-firmware).

<div id="linux-recover-the-bootloader-via-serial-dfu" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}} />

### Dispositivo inutilizado e recuperação do bootloader {#device-bricked--bootloader-installation}

Se o dispositivo parar de responder após uma atualização de firmware, o [guia oficial de recuperação do Wio Tracker L1](https://wiki.seeedstudio.com/pt-br/get_started_with_meshtastic_wio_tracker_l1/#dispositivo-inutilizado--instalação-do-bootloader) descreve como restaurar o bootloader pela porta serial USB (DFU serial) com `adafruit-nrfutil`. Siga as etapas abaixo e selecione seu sistema operacional nas abas. Verifique a observação sobre compatibilidade do pacote antes de prosseguir.

:::danger Mantenha o USB conectado
Durante a gravação, mantenha o cabo de dados USB conectado e **NÃO** interrompa a alimentação, mesmo que o número da porta serial mude.
:::

**Etapa 1: Prepare o pacote do bootloader**

- Use um computador com Windows, macOS ou Linux, Python 3 e um cabo de dados USB que esteja funcionando, não um cabo apenas para carregamento.
- Baixe o [ZIP do bootloader indicado no guia oficial do L1](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip).
- **Não extraia o ZIP.** O `adafruit-nrfutil` o lê diretamente; um arquivo UF2 do aplicativo não pode substituí-lo.

:::caution Verifique o pacote para seu dispositivo 1W
O download oficial é disponibilizado para **Wio Tracker L1 / L1 Pro**; a página vinculada não confirma explicitamente a variante **1W**. Confirme a compatibilidade com o [suporte da Seeed Studio](https://www.seeedstudio.com/contacts) antes de gravá-lo em um dispositivo 1W. Se a Seeed fornecer um ZIP de bootloader diferente para 1W, use o nome desse arquivo nos comandos abaixo.
:::

**Etapa 2: Instale o adafruit-nrfutil**

<Tabs groupId="l1-1w-bootloader-os">
<TabItem value="windows" label="Windows">

Verifique se o Python 3 e o pip estão disponíveis:

```text
python --version
python -m pip --version
```

Se o pip não estiver instalado, execute primeiro `python -m ensurepip --upgrade`. Em seguida, instale e verifique a ferramenta:

```text
python -m pip install --user adafruit-nrfutil
adafruit-nrfutil version
```

</TabItem>

<TabItem value="macos" label="macOS">

```bash
python3 --version
python3 -m pip install --user adafruit-nrfutil
adafruit-nrfutil version
```

Se o pip não estiver instalado, execute primeiro `python3 -m ensurepip --upgrade`.

</TabItem>

<TabItem value="linux" label="Linux">

No Ubuntu/Debian, use o pipx para evitar modificar o ambiente Python do sistema:

```bash
sudo apt update
sudo apt install pipx
pipx install adafruit-nrfutil
pipx ensurepath
```

No Fedora, use `sudo dnf install pipx` em vez dos dois comandos `apt`. Reabra o terminal e verifique a instalação:

```bash
adafruit-nrfutil version
```

</TabItem>
</Tabs>

Use `adafruit-nrfutil version`, **não** `adafruit-nrfutil --version`. O guia oficial informa que a versão `0.5.3.post16` foi testada.

**Etapa 3: Identifique a porta serial**

Conecte o dispositivo e feche monitores seriais, ferramentas de gravação no navegador e outros programas que estejam usando sua porta. Compare as portas disponíveis antes e depois de conectar o dispositivo para identificá-lo; os nomes abaixo são exemplos.

<Tabs groupId="l1-1w-bootloader-os">
<TabItem value="windows" label="Windows">

Abra **Device Manager → Ports (COM & LPT)** e encontre o dispositivo, por exemplo:

```text
USB Serial Device (COM43)
```

</TabItem>

<TabItem value="macos" label="macOS">

```bash
ls /dev/cu.*
```

O dispositivo geralmente aparece como `/dev/cu.usbmodemXXXX`. Use a porta exibida no seu computador.

</TabItem>

<TabItem value="linux" label="Linux">

```bash
ls /dev/ttyACM* /dev/ttyUSB* 2>/dev/null
```

Compare a lista antes e depois de conectar o dispositivo. Ele geralmente aparece como `/dev/ttyACM0`, mas use a porta exibida no seu computador. Verifique suas permissões:

```bash
ls -l /dev/ttyACM0
```

No Ubuntu/Debian, se o acesso for negado e a porta pertencer ao grupo `dialout`, adicione seu usuário a esse grupo:

```bash
sudo usermod -aG dialout "$USER"
```

Encerre a sessão e entre novamente para que a alteração tenha efeito. Outras distribuições podem usar um grupo diferente para acesso serial; verifique a saída de `ls -l` e siga as instruções da sua distribuição. Não execute a ferramenta de gravação como root para contornar as permissões.

</TabItem>
</Tabs>

**Etapa 4: Inicie a atualização do bootloader**

Abra um terminal na pasta que contém o ZIP baixado ou passe seu caminho completo para `--package`. Após confirmar a compatibilidade do pacote na Etapa 1, execute o comando com sua porta serial atual:

Se você já entrou no modo DFU pressionando `Reset` duas vezes, ignore este comando e use o comando da Etapa 5 na porta DFU atual **sem `--touch 1200`**.

<Tabs groupId="l1-1w-bootloader-os">
<TabItem value="windows" label="Windows">

```text
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p COM43 -b 115200 --singlebank --touch 1200
```

</TabItem>

<TabItem value="macos" label="macOS">

```bash
adafruit-nrfutil --verbose dfu serial \
  --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" \
  -p /dev/cu.usbmodemXXXX -b 115200 --singlebank --touch 1200
```

</TabItem>

<TabItem value="linux" label="Linux">

```bash
adafruit-nrfutil --verbose dfu serial \
  --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" \
  -p /dev/ttyACM0 -b 115200 --singlebank --touch 1200
```

</TabItem>
</Tabs>

**Etapa 5: Lide com uma mudança de porta serial**

Se a Etapa 4 já terminou com `Device programmed.`, prossiga para a Etapa 6 sem gravar novamente.

`--touch 1200` solicita o modo DFU abrindo e fechando a porta a 1200 baud. O dispositivo pode se reconectar em uma porta diferente, fazendo com que o primeiro comando pare com `FileNotFoundError: could not open port ...`. Esse erro, por si só, **não** significa que o bootloader foi gravado com sucesso.

Mantenha o USB conectado e identifique a nova porta DFU antes de tentar novamente. Execute a atualização nessa porta **sem `--touch 1200`**:

<Tabs groupId="l1-1w-bootloader-os">
<TabItem value="windows" label="Windows">

Atualize **Device Manager → Ports (COM & LPT)**. Por exemplo, se a porta mudou de `COM43` para `COM45`, tente novamente com:

```text
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p COM45 -b 115200 --singlebank
```

</TabItem>

<TabItem value="macos" label="macOS">

Liste as portas novamente:

```bash
ls /dev/cu.*
```

Substitua `/dev/cu.usbmodemXXXX` abaixo pela porta DFU atual:

```bash
adafruit-nrfutil --verbose dfu serial \
  --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" \
  -p /dev/cu.usbmodemXXXX -b 115200 --singlebank
```

</TabItem>

<TabItem value="linux" label="Linux">

Liste as portas novamente:

```bash
ls /dev/ttyACM* /dev/ttyUSB* 2>/dev/null
```

Por exemplo, se a porta DFU agora for `/dev/ttyACM1`, tente novamente com essa porta e **omita `--touch 1200`**:

```bash
adafruit-nrfutil --verbose dfu serial \
  --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" \
  -p /dev/ttyACM1 -b 115200 --singlebank
```

Substitua `/dev/ttyACM1` pela porta DFU real; o número é apenas um exemplo.

</TabItem>
</Tabs>

Se nenhuma porta DFU aparecer, tente [entrar no modo DFU manualmente](#não-é-possível-entrar-no-DFU--entrar-no-modo-DFU-manualmente).

**Etapa 6: Confirme o sucesso**

Aguarde a ferramenta concluir a operação com sucesso e informar:

```text
Device programmed.
```

Uma unidade UF2 deverá aparecer em seguida. Seu nome depende da compilação do bootloader; o exemplo do Windows no guia oficial mostra `XIAO-BOOT`. Nem o nome da unidade nem o conteúdo de `INFO_UF2.TXT`, por si só, comprovam que a atualização foi bem-sucedida.

**Etapa 7: Reinstale o firmware do aplicativo**

A recuperação do bootloader **não** reinstala o Meshtastic. Siga [Gravar firmware](#gravar-firmware) para instalar o firmware do aplicativo para **Wio Tracker L1 1W**, não a imagem padrão do aplicativo L1.

**Solução de problemas**

- `Command not found`: verifique se o diretório de scripts do usuário do Python está no PATH (`Scripts` no Windows ou o diretório `bin` do usuário no macOS). No Linux, reabra o terminal após `pipx ensurepath`.
- `Permission denied` ou `Port busy`: feche qualquer programa que esteja usando a porta serial do dispositivo. No Linux, verifique também as permissões da porta na Etapa 3.
- A porta desaparece após `--touch 1200`: siga a Etapa 5; não envie o comando repetidamente para a porta antiga.
- Nenhuma porta serial DFU aparece após uma reinicialização manual com um cabo e uma fonte de alimentação comprovadamente funcionais: este método exige um bootloader DFU serial funcional. Entre em contato com a Seeed Studio para obter instruções de recuperação específicas da placa ou de programação via SWD; o DFU serial não pode restaurar um bootloader apagado.

### Não é possível entrar no modo DFU e como entrar manualmente

Conecte o dispositivo ao PC com um cabo USB de dados e pressione `Reset` duas vezes. Verifique se aparece uma unidade DFU removível; o nome da unidade e a indicação do LED dependem do bootloader instalado. Se nenhuma unidade aparecer, tente outro cabo de dados ou outra porta USB e verifique a fonte de alimentação. Um cabo apenas para carregamento não pode transferir firmware.

Para recuperar o bootloader, identifique a porta serial DFU e siga a Etapa 5 de [Dispositivo inutilizado e recuperação do bootloader](#dispositivo-inutilizado--instalação-do-bootloader) para seu sistema operacional, **sem `--touch 1200`**, pois o dispositivo já está no modo DFU.

### Saindo do modo DFU

Pressione o botão `Reset` uma vez para sair do modo DFU.

### Não é possível se comunicar no canal principal

Se o dispositivo não conseguir se comunicar com nós próximos ou enviar mensagens, verifique primeiro se a região LoRa e a predefinição do modem correspondem às dos nós próximos. Verifique também se a **PSK** padrão foi alterada. Uma PSK diferente no canal principal impedirá que o dispositivo se comunique com outros nós nesse canal.

A maneira mais fácil de identificar esse problema é pelo aplicativo móvel. Abra o aplicativo, conecte-se ao dispositivo desejado e acesse `Settings` -> `Channels`. Selecione o canal principal e verifique o valor da **PSK**. Se for diferente do valor dos nós próximos, altere-o para a mesma PSK e salve as configurações do canal.

<Tabs>
<TabItem value="ios" label="Aplicativo para iOS">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/communicate_problems_ios.png" alt="Check primary channel PSK in the iOS app" width={500} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicativo para Android">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/communicate_problem_and.png" alt="Check primary channel PSK in the Android app" width={900} height="auto" /></p>

</TabItem>
</Tabs>

**Solução**

Se você não souber quais configurações foram alteradas, restaure as configurações padrão do dispositivo seguindo o guia de [Restauração de fábrica](#restauração-de-fábrica). Se apenas a PSK tiver sido alterada, redefina-a para `AQ==`.

### Desligamento ou reinicialização inesperados

#### Descrição

- Após ser ligado, o dispositivo desliga ou reinicia automaticamente depois de algum tempo.
- O registro da porta serial funcionou por algum tempo e depois parou.

As possíveis causas incluem bateria fraca, fonte de alimentação externa instável, cabo USB defeituoso ou firmware incompatível com o hardware de 1 W. Não presuma que uma reinicialização durante o uso normal tenha danificado permanentemente o dispositivo.

#### Solução de problemas

1. Carregue a bateria com o carregamento habilitado ou verifique a alimentação de 5 V do Dev Kit.
2. Experimente um cabo USB de dados e uma porta USB comprovadamente funcionais.
3. Confirme se o firmware instalado é destinado à placa de 1 W.
4. Se o problema persistir, siga [Gravar firmware](#gravar-firmware) para reinstalar um firmware compatível. Faça backup das configurações antes de apagar dados ou restaurar as configurações de fábrica.

### Restauração de fábrica

A restauração de fábrica redefine a configuração do dispositivo para os valores padrão. Anote sua região, as configurações de canal e quaisquer outras configurações personalizadas antes de prosseguir.

- Use a ação `Factory Reset` do aplicativo conectado como primeira opção. Se o aplicativo não conseguir se conectar, use um procedimento de apagamento ou redefinição somente quando ele estiver documentado para o firmware compatível com 1 W e, em seguida, siga [Gravar firmware](#gravar-firmware).

- Clique no botão `Factory Reset` no aplicativo. O dispositivo será reiniciado automaticamente com a configuração de fábrica.
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Factory.png" alt="Factory reference screenshot" width={400} height="auto" /></p>

### Falha nas mensagens diretas

#### Redefinição do NodeDB

O NodeDB é o banco de dados local que armazena informações sobre os nós descobertos na rede mesh atual. Se você não conseguir se comunicar com um determinado nó, talvez o NodeDB tenha armazenado informações desatualizadas sobre ele. Será necessário atualizá-las.

Abra o aplicativo e conecte-se ao dispositivo desejado. Acesse **Settings**->**Device**->**Device Config**->**Reset NodeDB**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDBmerge.png" alt="Device settings and Reset NodeDB button in the app" width={600} height="auto" /></p>

#### Trocar informações do usuário

Cada nó envia periodicamente suas próprias informações, permitindo que outros nós da rede mesh o "vejam" e o "reconheçam". Dois nós precisam trocar suas informações entre si para poderem se comunicar. Se você não conseguir enviar ou receber mensagens privadas com outro nó da lista, poderá solicitar manualmente que eles troquem informações no aplicativo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/USERINFO.png" alt="Device entry in Settings" width={300} height="auto" /></p>

#### Gerar novamente a chave privada

Para mensagens diretas criptografadas, os nós trocam chaves públicas; as chaves privadas devem permanecer em seus respectivos dispositivos e nunca devem ser compartilhadas. Primeiro, verifique a conectividade e atualize as informações dos nós. Gere novamente a chave do nó afetado somente se houver suspeita de incompatibilidade de chaves, pois alterá-la exige que os outros nós obtenham a nova chave pública. Consulte [Configuração de segurança do Meshtastic](https://meshtastic.org/docs/configuration/radio/security/).

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/RenerateKey.png" alt="Device entry in Settings" width={600} height="auto" /></p>

Salve a alteração e reinicie se o aplicativo solicitar.

:::note
Após gerar novamente a chave, atualize a entrada do nó afetado nos outros dispositivos e troque as informações dos nós novamente. Se uma entrada antiga permanecer, remova-a ou redefina o NodeDB antes de tentar novamente.
:::

### Qualidade do sinal

- **SNR** compara o nível do sinal recebido com o nível de ruído. O LoRa pode receber sinais com SNR negativa; a faixa utilizável depende da predefinição do modem e do fator de espalhamento.

- **RSSI** indica a intensidade do sinal recebido. Um valor menos negativo geralmente significa um sinal recebido mais forte, mas a RSSI, por si só, não determina se uma conexão é confiável.

Compare a entrega de pacotes, a SNR e a RSSI usando a mesma predefinição do modem, em vez de tratar um único limite como teste de aprovação ou reprovação. Para melhorar a recepção, use uma antena corretamente compatível em um local aberto, longe de obstruções e interferências.

### Por que outros nós conseguem ouvir meu rádio de 1 W quando eu não consigo ouvi-los?

Um nó de menor potência pode receber sua transmissão de 1 W mesmo quando a resposta dele é fraca demais para o seu rádio decodificar. Isso é um **enlace assimétrico**. Uma potência de transmissão maior pode ampliar o alcance de saída sem melhorar a sensibilidade do receptor. A interferência perto do seu receptor também pode mascarar a resposta.

1. Verifique se os dois rádios usam a mesma região, a mesma predefinição do modem e o mesmo slot de frequência. Para um teste de canal, faça corresponder o nome e a chave do canal.
2. Em uma área aberta e a curta distância, revezem-se no envio de algumas mensagens numeradas nesse canal. Verifique quais números realmente chegaram a cada extremidade. Uma confirmação de transmissão pode significar apenas que outro nó retransmitiu a mensagem.
3. Repita o teste na distância original. Se apenas uma direção se tornar pouco confiável, eleve as antenas ou afaste o nó receptor de transmissores próximos e tente novamente.

### Antena compatível

Use uma antena LoRa compatível com a frequência de operação e que suporte pelo menos 1 W de potência de entrada de RF.

### Por que minha posição aparece deslocada em outros nós?

Quando você se conecta ao Wio Tracker L1 1W via Bluetooth, o aplicativo Meshtastic mostra a posição GPS do dispositivo com precisão total. Outros nós veem a posição que seu dispositivo transmite no canal. Por padrão, a **Position precision** do canal é de 13 bits (cerca de ±2,9 km), portanto a posição compartilhada pode aparecer a certa distância da sua localização real.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-off.png" alt="Precise location turned off with the precision slider set to ±2.9 km" width={300} height="auto" /></p>

Para compartilhar uma posição com precisão total:

1. No aplicativo Meshtastic, abra **Channels** e selecione o canal que você usa para compartilhar sua posição.
2. Ative **Precise location** para definir a precisão da posição como **32 bits**.
3. Repita em cada dispositivo cuja posição você deseja compartilhar com precisão total. Cada emissor controla a precisão de suas próprias transmissões.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-on.jpg" alt="Precise location turned on for full-precision position sharing" width={300} height="auto" /></p>

Para aplicar a mesma configuração pela CLI, use o índice do canal que deseja configurar. Para o canal 0, execute:

```shell
meshtastic --ch-set module_settings.position_precision 32 --ch-index 0
```

:::note
No firmware 2.8 e posteriores, os canais públicos (sem chave, com a chave padrão ou com uma chave de um único byte) são limitados a 15 bits de precisão de posição (cerca de 729 m). Para compartilhar com precisão total, use um canal privado com uma chave aleatória.
:::

## Recursos

- [Comparação de modelos e especificações do Wio Tracker L1 1W](/pt-br/wio_tracker_l1_1w_intro/)
- [Lista de pinos do Wio Tracker L1 1W](/pt-br/wio_tracker_l1_1w_intro/#lista-de-pinos)
- [Configuração de telemetria ambiental do Meshtastic](https://meshtastic.org/docs/configuration/module/telemetry/)
- [Configuração LoRa do Meshtastic](https://meshtastic.org/docs/configuration/radio/lora/)
- [Suporte técnico da Seeed Studio](https://www.seeedstudio.com/contacts)

## Suporte técnico e discussão sobre produtos

<p style={{textAlign: 'center'}}>
  <a href="https://www.facebook.com/groups/1755190828846458" target="_blank" rel="noopener noreferrer">
    <img
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BannerQRCode_FBNew.jpg"
      alt="Join the Seeed Studio Meshtastic community on Facebook"
      style={{width: '90%', maxWidth: '800px', height: 'auto'}}
    />
  </a>
</p>

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum" aria-label="Seeed Studio forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email" aria-label="Contact Seeed Studio support"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord" aria-label="Join the Seeed Studio Discord community"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion" aria-label="Seeed Studio Wiki GitHub discussion"></a>
</div>
