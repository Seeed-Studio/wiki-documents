---
description: Primeiros passos com a série Wio Tracker L1
title: Primeiros passos com o Meshtastic
keywords:
  - Meshtastic
image: https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/wio-tracker-l1.webp
slug: /get_started_with_meshtastic_wio_tracker_l1
sku: 114993648,114993649,114993653,114993654
sidebar_position: 2
last_update:
  date: 11/26/2026
  author: Advent Jiang
createdAt: '2025-06-17'
updatedAt: '2026-12-05'
url: https://wiki.seeedstudio.com/pt-br/get_started_with_meshtastic_wio_tracker_l1/
---

import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

:::tip
Os produtos da série Wio Tracker L1 compartilham a mesma arquitetura de hardware. Embora o guia em vídeo seja para o L1 Pro, ele se aplica a todos os outros produtos da série L1.
:::

## Tutorial em vídeo

### Parte 1 Desembalagem

Ao usar os modelos L1, L1 Lite ou L1 E-Ink pela primeira vez, após conectá-los à alimentação USB, mova o interruptor de alimentação para cima para ligá-los.

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/Wi_YmE76YcY?si=Ad-pUhle5X9QppPR" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### Parte 2 Gravação do firmware

:::caution note
Por favor, `don't use NRF-OTA` para atualizar o firmware, pois isso pode fazer com que o dispositivo pare de funcionar completamente.
:::

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/hcjai4J1894?si=S_jaEfXVThWXscVJ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### Parte 3 Uso do dispositivo

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/Q97w2ompPtI?si=yLbAgE4cBbT6NbHS" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

#### Joystick de quatro direções

A `latest Alpha firmware` do firmware do L1 E-Ink atualmente oferece suporte ao joystick de quatro direções. Se quiser usar o joystick, [clique aqui](https://wiki.seeedstudio.com/pt-br/get_started_with_meshtastic_wio_tracker_l1/#parte-2-gravação-do-firmware) para atualizar o firmware. 

#### Barra de menus

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/Menu.jpeg" alt="pir" width={600} height="auto" /></p>
Somente o firmware 2.7 oferece suporte à barra de menus. Se quiser usar a barra de menus, siga o [tutorial de gravação do firmware](https://wiki.seeedstudio.com/pt-br/get_started_with_meshtastic_wio_tracker_l1/#parte-2-gravação-do-firmware) para atualizar o firmware.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/version.png" alt="pir" width={600} height="auto" /></p>

#### Buzzer

Se quiser ativar ou desativar o buzzer, primeiro faça `update the firmware` para a versão `2.7`. Isso porque somente a versão 2.7 do firmware possui a barra de menus.

- Ativar o buzzer
Setting (ícone em forma de engrenagem) -> Notification -> Buzzer Action -> Disable
- Desativar o buzzer
Setting (ícone em forma de engrenagem) -> Notification -> Buzzer Action -> All enabled

<div class="table-center">
<iframe width="350" height="450" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/buzzer%20_turnonturnoff.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

### Parte 4 Conexão com o celular

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/OFtUwN3z0tI?si=9zr3j-hLuoj0-CXi" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### Parte 5 Diferentes estados

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/eZa8kfUD2e4?si=3Fe_30obcercIXXO" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

## Primeiros passos

:::danger note
Quando o dispositivo estiver nos estados abaixo, não o reinicie nem o desligue manualmente. Caso contrário, ele poderá parar de funcionar.

1. Transmissão de mensagem ainda não concluída
2. Configuração em andamento
:::

### Gravar o firmware

:::caution note
Por favor, `don't use NRF-OTA` para atualizar o firmware, pois isso pode fazer com que o dispositivo pare de funcionar completamente.
:::

Para o modelo **1W**, siga [as instruções de gravação do Wio Tracker L1 1W](/pt-br/get_started_with_wio_tracker_l1_1w/#gravar-firmware) para selecionar o firmware específico.

Acesse o [Meshtastic Web Flasher](https://flasher.meshtastic.org/).

Para L1, L1 Lite e L1 Pro, selecione `Seeed Wio Tracker L1` como dispositivo de destino e escolha o firmware mais recente; em seguida, clique em `Flash`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/select-wio-tracker.png" alt="pir" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/flash-wio-tracker.png" alt="pir" width={800} height="auto" /></p>

Para L1 E-Ink, selecione `Seeed Wio Tracker L1 E-Ink` como dispositivo de destino e escolha o firmware mais recente; em seguida, clique em `Flash`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/img/E-Ink%20Flash%201.png" alt="pir" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src=" https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/img/E-Ink%20Flash%202.png" alt="pir" width={800} height="auto" /></p>

Ligue o dispositivo e clique em `Enter DFU Mode`. Uma porta serial chamada `Tracker L1` aparecerá; clique nela e conecte-se. Uma unidade chamada `Tracker L1` deverá ser exibida.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/52840-connect.png" alt="pir" width={800} height="auto" /></p>

Arraste o arquivo UF2 para a unidade DFU. O firmware deverá ser gravado após o download do arquivo e a reinicialização do dispositivo.

### Ligar o dispositivo

Conecte o cabo USB para ativar o dispositivo. Mova o interruptor de alimentação para cima para ligá-lo.

:::tip
Se o dispositivo não responder ao pressionar o botão, carregue-o primeiro. Não use um carregador de carregamento rápido.
:::

### Conectar pelo aplicativo

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>

<TabItem value="ios" label="Aplicativo para iOS">

- Selecione o dispositivo desejado no painel Bluetooth.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/device_select123.jpeg" alt="pir" width={300} height="auto" /></p>

- Digite o código exibido na tela e clique em `OK` para conectar o dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/pairing_code123.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicativo para Android">

- Clique em `+` e escolha o dispositivo desejado.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/an-choose-new.png" alt="pir" width={600} height="auto" /></p>

- Digite o código (o código padrão é `123456`) e clique em `OK` para conectar o dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/an-click-ok-new.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

### Configurar o LoRa

Para começar a se comunicar pela rede mesh, você deve definir sua região. Essa configuração controla a faixa de frequência usada pelo dispositivo e deve ser definida de acordo com sua localização.

<Tabs>
<TabItem value="ios" label="Aplicativo para iOS">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/configure_LoRa123.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicativo para Android">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/an-region-new.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

**Lista de regiões**

|**Código da região**|**Descrição**|**Faixa de frequência (MHz)**|**Ciclo de trabalho (%)**|**Limite de potência (dBm)**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|Não definido|N/A|N/A|N/A|
|US|Estados Unidos|902.0 - 928.0|100|30|
|EU_868|União Europeia 868 MHz|869.4 - 869.65|10|27|

Consulte [Região LoRa por país](https://meshtastic.org/docs/configuration/region-by-country/) para obter uma lista mais completa.

:::info
**EU_868** deve respeitar um limite de ciclo de trabalho de 10% por hora, calculado a cada minuto em uma janela móvel de 1 hora. Seu dispositivo interromperá a transmissão se esse limite for atingido, até que ela seja permitida novamente.
:::

Agora que você definiu a região LoRa no dispositivo, pode continuar ajustando as [configurações LoRa](https://meshtastic.org/docs/configuration/radio/lora/) conforme suas necessidades.

## Configuração avançada

### Conectar pelo site

Se quiser enviar mensagens de texto e se comunicar com outros nós pelo site, você pode conectar o dispositivo ao [site do Meshtastic](https://client.meshtastic.org/messages/broadcast/0) agora.

  Etapa 1: Abra o site

[Clique aqui](https://client.meshtastic.org/messages/broadcast/0) para acessar o site.
 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshtasticWeb.png" alt="pir" width={1000} height="auto" /></p>

  Etapa 2: Adicione o novo dispositivo

    Clique em "+ New Connection". 

  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteAddNewConnection.png" alt="pir" width={600} height="auto" /></p>

    Há duas maneiras de se conectar. Você pode escolher o método de sua preferência.

 Método 1: Via Bluetooth

    Escolha o método Bluetooth. Selecione o ID do dispositivo na janela pop-up.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshWebBluetooth.png" alt="pir" width={1000} height="auto" /></p>

 Método 2: Via conexão serial

    Escolha o método serial. Abra o Gerenciador de Dispositivos para verificar a qual porta o dispositivo está conectado. Escolha essa porta na janela pop-up.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteSerialConnection.png" alt="pir" width={1000} height="auto" /></p>

    Seu dispositivo será exibido na lista. Clique para conectar. Se a conexão for bem-sucedida, você poderá ver o status do dispositivo diretamente no site.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteConnectionSuccess.png" alt="pir" width={300} height="auto" /></p>

### Configurar GPS

Ative o GPS. Você pode ajustar o intervalo de atualização e o intervalo de transmissão para obter informações de localização mais recentes.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS.png" alt="pir" width={500} height="auto" /></p>

No iOS, ative `Accurate Location`. Caso contrário, o posicionamento poderá apresentar desvios.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/IOSAccurateLocation.jpg" alt="pir" width={200} height="auto" /></p>

### Conexão de sensores

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/SensorConnection.jpg" alt="pir" width={700} height="auto" /></p>

Você pode adicionar sensores ao dispositivo pela interface Grove. Foi verificado que os sensores a seguir são compatíveis com a interface Grove do dispositivo.

<table>
  <tr>
    <th colspan="2">Tipo de sensor</th>
    <th colspan="1">Modelo do sensor</th>
  </tr>
  <tr>
    <td rowspan="4">Sensor ambiental</td>
    <td>Pressão</td>
    <td>BMP085</td>
  </tr>
  <tr>
    <td>Temperatura</td>
    <td>[MCP9808](https://www.seeedstudio.com/Grove-I2C-High-Accuracy-Temperature-Sensor-MCP9808.html) 、PCT2075</td>
  </tr>
  <tr>
    <td>Temperatura e umidade</td>
    <td>[SHT31](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-SHT31.html)/SHTC3/[SHT4X](https://www.seeedstudio.com/Grove-Temp-Humi-Sensor-SHT40-p-5384.html)、AHT10</td>
  </tr>
  <tr>
    <td>Temperatura, umidade e pressão</td>
    <td>[BME280](https://www.seeedstudio.com/Grove-BME280-Environmental-Sensor-Temperature-Humidity-Barometer.html)</td>
  </tr>
  <tr>
    <td rowspan="2">Outros</td>
    <td>Frequência cardíaca e SpO₂</td>
    <td>[MAX30102](https://www.seeedstudio.com/MAXREFDES117-HEART-RATE-AND-PULSE-OXIMETRY-MONITOR-p-2762.html)</td>
  </tr>
  <tr>
    <td>Teclado I2C</td>
    <td>CardKB</td>
  </tr>
</table>

<Tabs>

<TabItem value="ios" label="iOS">

- Ative a telemetria para obter dados dos sensores. Se quiser exibir os dados dos sensores na tela OLED, ative `on screen`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/temp_sensor123.png" alt="pir" width={900} height="auto" /></p>

</TabItem>

<TabItem value="Android" label="Android">

- Ative a telemetria para obter dados dos sensores. Se quiser exibir os dados dos sensores na tela OLED, ative `on screen`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/TelemetryAndroid.png" alt="pir" width={900} height="auto" /></p>

</TabItem>
</Tabs>

A tela OLED exibirá os dados dos sensores se você ativar `on screen`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Telemetryscreen.jpg" alt="pir" width={800} height="auto" /></p>

### Conexão da tela

- Tela E-Ink
  [Clique aqui](https://www.seeedstudio.com/2-13-Monochrome-ePaper-Display-with-122x250-Pixels-p-5778.html) para adquirir a tela E-Ink compatível.

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/E-Ink_Screen_Connection.jpg" alt="pir" width={300} height="auto" /></p>

- Tela OLED
[Clique aqui](https://www.seeedstudio.com/1-3inch-OLED-128-64-White-FPC-p-6614.html) para adquirir a tela OLED compatível. O driver OLED atual é o SSD1306.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/OLED_Screen_Connection.jpg" alt="pir" width={300} height="auto" /></p>

### Teclado virtual

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/virtual_keyboard.png" alt="pir" width={600} height="auto" /></p>
A versão 2.7 do firmware agora oferece suporte a teclado virtual! Você pode digitar mensagens diretamente no dispositivo para se comunicar com outro dispositivo. Siga o [tutorial de gravação de firmware](https://wiki.seeedstudio.com/pt-br/get_started_with_meshtastic_wio_tracker_l1/#parte-2-gravação-de-firmware) para atualizar o firmware.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/version.png" alt="pir" width={600} height="auto" /></p>

### Configurar toque

Acesse `Settings` -> `Ringtone Config` e insira a sequência RTTTL do toque que deseja usar para notificações externas.

<Tabs>
<TabItem value="ios" label="Aplicativo para iOS">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/configure_ringtone123.png" alt="pir" width={500} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicativo para Android">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/ringtonex1.png" alt="pir" width={900} height="auto" /></p>

</TabItem>
</Tabs>

<Tabs>
<TabItem value="13" label="The Legend of Zelda: obtenção de item">

```plain
24:d=16,o=5,b=120:g,c6,d6,2g6
```
</TabItem>

<TabItem value="14" label="Tema de Super Mario (curto)">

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

<TabItem value="17" label="Fortalecimento do Mario">

```plain
powerup:d=16,o=5,b=200:g,a,b,c6,d6,e6,f#6,g6,a6,b6,2c7
```
</TabItem>

<TabItem value="18" label="Código Morse CQ">

```plain
24:d=16,o=6,b=120:8c,p,c,p,8c,p,c,4p,8c,p,8c,p,c,p,8c,8p
```
</TabItem>

</Tabs>

## Perguntas frequentes

### Falha na atualização do firmware / recuperação OTA

Se o Wio Tracker L1 parar de responder após uma atualização de firmware NRF-OTA, tente o seguinte:

1. Conecte o dispositivo ao computador usando um cabo USB de dados e pressione duas vezes o botão Reset para [entrar no modo DFU manualmente](#não-é-possível-entrar-no-DFU--entrar-no-modo-DFU-manualmente).
2. Se a unidade UF2 aparecer, siga o guia de [gravação de firmware](#gravar-firmware) para reinstalar o firmware de aplicativo apropriado.
3. Se ainda não for possível recuperar o dispositivo e houver uma porta serial DFU disponível, siga [Dispositivo inutilizado e recuperação do bootloader](#dispositivo-inutilizado--instalação-do-bootloader) e reinstale o firmware de aplicativo.

Se o dispositivo não conseguir entrar no modo DFU ou não for detectado pelo computador, entre em contato com o suporte técnico.

### Dispositivo inutilizado e recuperação do bootloader {#device-bricked--bootloader-installation}

**Descrição:**

O dispositivo não responde, nenhum LED acende e não é possível pareá-lo com o aplicativo. Se o dispositivo parar completamente de funcionar após a gravação do seu próprio firmware, você também pode tentar reinstalar o bootloader.

O bootloader é restaurado pela porta serial USB (Serial DFU) com `adafruit-nrfutil`.

:::danger note
Durante a gravação, mantenha a conexão do cabo estável e **NÃO** o desconecte — mesmo que o número da porta serial mude.
:::

**Etapa 1: Preparação**

- Um dispositivo da série Wio Tracker L1 (L1 / L1 Pro)
- Um cabo USB de dados em boas condições (não um cabo apenas para carregamento)
- Um computador com Windows, macOS ou Linux, Python 3 e pip
- O pacote do bootloader: [Clique aqui para baixar o bootloader](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip) — NÃO extraia o ZIP; `adafruit-nrfutil` o utiliza como está

**Etapa 2: Instalar adafruit-nrfutil**

<Tabs>
<TabItem value="windows" label="Windows">

Verifique se o Python 3 e o pip estão disponíveis (se o pip não estiver instalado, execute primeiro `python -m ensurepip --upgrade`):

```
python --version
python -m pip --version
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/00_python_pip_check.png" alt="Check Python and pip on Windows" width={600} height="auto" /></p>

Em seguida, instale e verifique (a versão testada para este guia é `0.5.3.post16`):

```
python -m pip install --user adafruit-nrfutil
adafruit-nrfutil version
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/01_nrfutil_version.png" alt="adafruit-nrfutil version output on Windows" width={600} height="auto" /></p>

</TabItem>

<TabItem value="macos" label="macOS">

```
python3 --version
python3 -m pip install --user adafruit-nrfutil
adafruit-nrfutil version
```

Se o pip não estiver instalado, execute primeiro `python3 -m ensurepip --upgrade`.

</TabItem>

<TabItem value="linux" label="Linux">

No Ubuntu/Debian, instale `adafruit-nrfutil` com pipx. Ele isola a ferramenta do ambiente Python do sistema e evita o erro `externally-managed-environment`:

```bash
sudo apt update
sudo apt install pipx
pipx install adafruit-nrfutil
pipx ensurepath
```

No Fedora, use `sudo dnf install pipx` em vez de apt. Reabra o terminal e verifique:

```
adafruit-nrfutil version
```

</TabItem>
</Tabs>

:::note
Sempre verifique a versão com `adafruit-nrfutil version`. NÃO use `adafruit-nrfutil --version`.
:::

**Etapa 3: Verificar a porta serial**

Anote a porta serial do dispositivo — os exemplos abaixo variam conforme o computador:

<Tabs>
<TabItem value="windows" label="Windows">

Abra **Device Manager → Ports (COM & LPT)**, por exemplo:

```
USB Serial Device (COM43)
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/02_normal_com_port.png" alt="Wio Tracker L1 serial port in Windows Device Manager" width={600} height="auto" /></p>

</TabItem>

<TabItem value="macos" label="macOS">

```
ls /dev/cu.*
```

O dispositivo aparece como `/dev/cu.usbmodemXXXX`.

</TabItem>

<TabItem value="linux" label="Linux">

```
ls /dev/ttyACM*
```

O dispositivo geralmente aparece como `/dev/ttyACM0`; se nada for listado, tente também `ls /dev/ttyUSB*`. Compare os resultados antes e depois de conectar o dispositivo para identificar sua porta. Verifique novamente após entrar no modo DFU, pois o número da porta pode mudar.

Verifique as permissões da porta, substituindo `/dev/ttyACM0` pela porta correspondente:

```bash
ls -l /dev/ttyACM0
```

No Ubuntu/Debian, as portas seriais geralmente pertencem ao grupo `dialout`. Se você receber `Permission denied` e a porta pertencer a `dialout`, adicione seu usuário a esse grupo:

```bash
sudo usermod -aG dialout "$USER"
```

Encerre a sessão e entre novamente para que a alteração entre em vigor. Em outras distribuições, use o grupo de acesso serial mostrado por `ls -l` e siga as instruções da sua distribuição.

</TabItem>
</Tabs>

**Etapa 4: Grave o bootloader**

Substitua a porta pela que você encontrou na Etapa 3:

Feche qualquer monitor serial ou ferramenta de gravação no navegador conectada ao dispositivo. Se você já entrou no modo DFU pressionando `Reset` duas vezes, use a porta DFU atual e omita `--touch 1200` dos comandos abaixo.

<Tabs>
<TabItem value="windows" label="Windows">

```
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p COM43 -b 115200 --singlebank --touch 1200
```

Se o ZIP não estiver na pasta atual do terminal, informe seu caminho completo em `--package`, por exemplo, `"C:\path\to\wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip"`.

</TabItem>

<TabItem value="macos" label="macOS">

```
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p /dev/cu.usbmodemXXXX -b 115200 --singlebank --touch 1200
```

</TabItem>

<TabItem value="linux" label="Linux">

```
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p /dev/ttyACM0 -b 115200 --singlebank --touch 1200
```

</TabItem>
</Tabs>

**Etapa 5: Lide com a mudança da porta serial**

`--touch 1200` solicita o modo DFU abrindo e fechando a porta serial a 1200 baud. O sistema operacional pode então atribuir uma porta diferente, e o primeiro comando pode parar com um rastreamento de erro como este:

```
Touched serial port COM43
...
FileNotFoundError: could not open port 'COM43'
```

Verifique se uma nova porta DFU apareceu antes de tentar novamente. Esse erro, por si só, não confirma que o dispositivo entrou no modo DFU ou que o bootloader foi gravado com sucesso. No PC com Windows testado, a porta mudou de `COM43` para `COM45`:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/03_dfu_com_port.png" alt="DFU serial port after re-enumeration in Windows Device Manager" width={600} height="auto" /></p>

**Mantenha o cabo USB conectado.** Encontre a nova porta (atualize **Device Manager → Ports (COM & LPT)** ou execute novamente `ls /dev/cu.*` / `ls /dev/ttyACM*`) e grave novamente na nova porta SEM `--touch 1200`:

<Tabs>
<TabItem value="windows" label="Windows">

```
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p COM45 -b 115200 --singlebank
```

</TabItem>

<TabItem value="macos" label="macOS">

```
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p /dev/cu.usbmodemXXXX -b 115200 --singlebank
```

</TabItem>

<TabItem value="linux" label="Linux">

Por exemplo, se a nova porta DFU for `/dev/ttyACM1`, use o comando a seguir. Substitua-a pela porta correspondente:

```
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p /dev/ttyACM1 -b 115200 --singlebank
```

</TabItem>
</Tabs>

**Etapa 6: Confirme o resultado**

A gravação foi bem-sucedida quando a saída termina com `Device programmed.`:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/04_flash_success.png" alt="adafruit-nrfutil output ending with Device programmed" width={600} height="auto" /></p>

Depois disso, uma unidade UF2 aparece no seu PC (captura de tela do PC com Windows testado). O rótulo do volume varia conforme a versão do bootloader — a unidade testada exibiu `XIAO-BOOT` — e NÃO é um critério de sucesso ou falha; não avalie o resultado pelo nome da unidade nem por `INFO_UF2.TXT`:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/05_uf2_drive.png" alt="UF2 drive appears after bootloader flashing" width={600} height="auto" /></p>

**Etapa 7: Reinstale o firmware do aplicativo**

:::warning
Restaurar o bootloader NÃO reinstala o firmware do aplicativo — o dispositivo continua sem um firmware funcional até que você o grave novamente.
:::

Depois de concluir as etapas acima, siga [Gravar firmware](https://wiki.seeedstudio.com/pt-br/get_started_with_meshtastic_wio_tracker_l1/#gravar-firmware) para gravar o firmware do aplicativo.

**Solução de problemas**

- `adafruit-nrfutil` não é reconhecido após a instalação: adicione o diretório de scripts do usuário do Python ao PATH (`Scripts` no Windows, `bin` no diretório pessoal no macOS); no Linux, reabra o terminal após `pipx ensurepath`.
- Porta ocupada / acesso negado: feche monitores seriais, abas de ferramentas de gravação na web, Arduino IDE ou qualquer outro programa que esteja usando a porta. No Linux, verifique também as permissões da porta serial e a associação ao grupo, conforme descrito na Etapa 3.
- `FileNotFoundError: could not open port ...` após `Touched serial port ...`: verifique se uma nova porta DFU apareceu e siga a Etapa 5. Se nenhuma porta DFU aparecer, tente a recuperação manual de DFU abaixo.
- Não é possível entrar no modo DFU: consulte [Não é possível entrar no modo DFU e como entrar manualmente](https://wiki.seeedstudio.com/pt-br/get_started_with_meshtastic_wio_tracker_l1/#não-é-possível-entrar-no-DFU--entrando-no-modo-DFU-manualmente).

**Recuperação manual de DFU**

Se `--touch 1200` não conseguir colocar o dispositivo no modo DFU (por exemplo, se o firmware não responder), entre manualmente: conecte o dispositivo, pressione `Reset` duas vezes (o LED amarelo permanece aceso), encontre a porta serial DFU conforme a Etapa 3 e execute o comando da Etapa 5 nessa porta SEM `--touch 1200`. O resultado bem-sucedido é igual ao da Etapa 6.

### Não é possível entrar no modo DFU e como entrar manualmente

Conecte o dispositivo ao PC e pressione o botão `Reset` duas vezes — o LED amarelo permanece aceso e uma porta serial DFU aparece no PC.

Para gravar o bootloader nesse modo, siga [Dispositivo inutilizado e recuperação do bootloader](https://wiki.seeedstudio.com/pt-br/get_started_with_meshtastic_wio_tracker_l1/#dispositivo-inutilizado--instalação-do-bootloader), mas ignore `--touch 1200` — o dispositivo já está no modo DFU.

### Saindo do modo DFU

Pressione o botão `Reset` uma vez para sair do modo DFU.

### Não é possível se comunicar no canal principal

Se o dispositivo não conseguir se comunicar com nós próximos ou enviar mensagens, verifique primeiro se a região LoRa e a predefinição do modem correspondem às dos nós próximos. Verifique também se a **PSK** padrão foi alterada. Uma PSK diferente no canal principal impedirá que o dispositivo se comunique com outros nós nesse canal.

A maneira mais fácil de identificar esse problema é pelo aplicativo móvel. Abra o aplicativo, conecte-se ao dispositivo desejado e acesse `Settings` -> `Channels`. Selecione o canal principal e verifique o valor da **PSK**. Se for diferente do valor dos nós próximos, atualize-o para a mesma PSK e salve as configurações do canal.

<Tabs>
<TabItem value="ios" label="Aplicativo iOS">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/communicate_problems_ios.png" alt="Check primary channel PSK in the iOS app" width={500} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicativo Android">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/communicate_problem_and.png" alt="Check primary channel PSK in the Android app" width={900} height="auto" /></p>

</TabItem>
</Tabs>

**Solução**

Se você não souber quais configurações foram alteradas, restaure as configurações padrão do dispositivo seguindo o guia de [Restauração de fábrica](https://wiki.seeedstudio.com/pt-br/get_started_with_meshtastic_wio_tracker_l1/#restauração-de-fábrica). Se apenas a PSK tiver sido alterada, redefina-a para `AQ==`.

### O dispositivo desliga automaticamente

#### Descrição

- Depois de ligado, o dispositivo desliga ou reinicia automaticamente após algum tempo.
- O registro da porta serial funcionou por algum tempo e depois parou.

 Isso pode ser causado pela reinicialização ou pelo desligamento manual e forçado do dispositivo enquanto ele está nos seguintes estados: sem ter concluído o processo de transmissão de mensagens, sendo configurado......

#### Solução de problemas

[clique aqui](https://wiki.seeedstudio.com/pt-br/get_started_with_meshtastic_wio_tracker_l1/#parte-2-gravação-do-firmware) para assistir ao vídeo. É necessário apagar a memória flash e gravar novamente o firmware mais recente.

### Restauração de fábrica

Se quiser restaurar as configurações padrão, você pode fazer uma restauração de fábrica. Há dois métodos para isso.

- [clique aqui](https://wiki.seeedstudio.com/pt-br/get_started_with_meshtastic_wio_tracker_l1/#parte-2-gravação-do-firmware) para assistir ao vídeo. É necessário apagar a memória flash e gravar novamente o firmware mais recente.

- Clique no botão `Factory Reset` no aplicativo. O dispositivo reiniciará automaticamente com a configuração de fábrica.
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Factory.png" alt="pir" width={400} height="auto" /></p>

### Falha em mensagem direta

#### Redefinição do NodeDB

O NodeDB é o banco de dados local que armazena informações sobre os nós descobertos na rede Mesh atual. Se você não conseguir se comunicar com um determinado nó, talvez o NodeDB tenha armazenado informações desatualizadas sobre ele. Será necessário atualizá-las.

Abra o aplicativo e conecte-se ao dispositivo desejado. Acesse **Settings**->**Device**->**Device Config**->**Reset NodeDB**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/sending_failed123.png" alt="Device settings and Reset NodeDB button in the app" width={600} height="auto" /></p>

#### Trocar informações do usuário

Cada nó envia periodicamente suas próprias informações, permitindo que outros nós da rede mesh o "vejam" e o "reconheçam". Dois nós precisam trocar suas informações entre si para poderem se comunicar. Se você não conseguir enviar ou receber mensagens privadas com outro nó da lista, poderá solicitar manualmente que eles troquem informações no aplicativo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/USERINFO.png" alt="Device entry in Settings" width={300} height="auto" /></p>

#### Gerar novamente a chave privada

Cada nó possui um par de chaves pública e privada. Para trocar uma mensagem privada criptografada, o remetente a criptografa com a chave pública do destinatário, e somente a chave privada desse destinatário pode descriptografá-la. Portanto, dois nós podem se comunicar de forma privada quando conhecem a chave pública um do outro. Se um nó continuar falhando na transmissão de mensagens privadas, tente gerar novamente sua chave privada. Após a geração, exclua esse nó das listas de nós dos outros dispositivos para que eles possam se reconectar e obter sua nova chave pública.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/RenerateKey.png" alt="Device entry in Settings" width={600} height="auto" /></p>

Reinicie o dispositivo com falha para que a configuração entre em vigor.

:::note
Após gerar novamente a chave, o outro dispositivo precisa se reconectar ao nó. Portanto, é melhor excluir o nó da lista de nós do outro dispositivo.
:::

### Qualidade do sinal

- **SNR** reflete a qualidade do enlace de comunicação. Um dispositivo normal geralmente opera acima de -7 dB. Um dispositivo com SNR inferior a -10 dB apresenta desempenho ruim.

- **RSSI** é determinado conjuntamente pelo dispositivo e pelo ambiente ao seu redor. Um dispositivo normal geralmente opera acima de -110 dBm. Um dispositivo com RSSI inferior a -115 dBm é considerado de desempenho ruim.

      Para obter a melhor qualidade de sinal, use o dispositivo em uma área aberta, sem obstruções e com o mínimo de interferência.

### Por que as mensagens chegam em apenas uma direção?

Se você recebe mensagens regularmente de outro nó, mas suas respostas raramente chegam até ele, talvez haja um **enlace assimétrico**. Por exemplo, um nó de alta potência pode alcançar você mesmo quando sua resposta é fraca demais para ser captada por ele. A interferência próxima a esse nó também pode encobrir sua resposta. Uma única mensagem não recebida não indica, por si só, uma falha de hardware.

1. Verifique se ambos os rádios usam a mesma região, predefinição de modem e posição de frequência. Para testar um canal, use o mesmo nome e a mesma chave de canal.
2. Em uma área aberta e a curta distância, enviem alternadamente algumas mensagens numeradas nesse canal. Verifiquem quais números realmente chegaram a cada extremidade. Uma confirmação de transmissão pode significar apenas que outro nó retransmitiu a mensagem.
3. Repita o teste na distância original. Se apenas uma direção se tornar instável, eleve as antenas ou afaste o nó receptor de transmissores próximos e tente novamente.

### Antena compatível

Se precisar de uma antena de reposição para o L1 Pro, [clique aqui](https://www.seeedstudio.com/LoRa-Antenna-Kit-for-reTerminal-DM-p-5714.html) para adquirir uma.

### Por que minha posição aparece deslocada em outros nós?

Esse é o comportamento esperado, não uma falha de GPS ou de hardware. Cada canal tem uma configuração **Position precision**, cujo padrão é **13 bits**. Isso arredonda cada posição transmitida para uma grade de aproximadamente ±2,9 km (um padrão de privacidade para canais compartilhados), enquanto seu próprio dispositivo mostra a posição com precisão total via Bluetooth — por isso, sua posição parece precisa para você, mas outros nós veem um deslocamento.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-off.png" alt="Precise location off, slider at ±2.9 km" width={300} height="auto" /></p>

Para enviar a posição com precisão total, ative essa opção em **todos** os dispositivos:

1. Abra **Channels** no aplicativo Meshtastic e toque no seu canal.
2. Ative **Precise location** (define a precisão como 32 = total).
3. Repita em cada dispositivo — a configuração entra em vigor no remetente.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-on.jpg" alt="Precise location on (full precision)" width={300} height="auto" /></p>

Alternativa pela CLI: `meshtastic --ch-set module_settings.position_precision 32 --ch-index 0`

**Observação (firmware 2.8+):** canais públicos (sem chave, com chave padrão ou com chave de um byte) são limitados a 15 bits (~729 m). Use um **canal privado com uma chave aleatória** para obter precisão total.

### A tela permanece preta após a gravação do firmware

Se o L1 ou L1 Pro emitir um bipe ou se conectar ao celular, mas a tela OLED permanecer apagada, primeiro verifique se você gravou o firmware do modelo correto. Para o Meshtastic, selecione `Seeed Wio Tracker L1`. Se a tela continuar apagada, você poderá testá-la separadamente.

:::caution
O teste experimental da tela OLED **substitui seu aplicativo atual**. Tenha seu firmware habitual pronto para reinstalação. Pressionar apenas **Reset** executa o teste novamente.

Use este teste somente em um Wio Tracker L1 ou L1 Pro padrão com tela OLED de 128 × 64 e o bootloader UF2 original com S140 v7. Não o use em modelos de 1 W, E-Ink ou sem tela.
:::

1. Baixe [L1-OLED-Recovery-v1.0.zip](https://files.seeedstudio.com/wiki/Display_Recovery/L1-OLED-Recovery-v1.0.zip) e descompacte-o no computador. Feche todos os programas de gravação e monitores seriais.
2. Ligue o rastreador, conecte-o com um cabo USB de dados e pressione **Reset** duas vezes rapidamente. Se nenhuma unidade UF2 aparecer, tente outro cabo ou outra porta USB. Se a unidade ainda não aparecer, pare e siga as [etapas de solução de problemas de DFU](#não-é-possível-entrar-em-DFU--entrando-no-modo-DFU-manualmente).
3. Copie apenas `L1-OLED-Recovery-v1.0.uf2` para a unidade. Mantenha o cabo conectado enquanto o rastreador reinicia.

**O que a tela OLED deve mostrar?**

<p style={{textAlign: 'center'}}><a href="https://files.seeedstudio.com/wiki/Display_Recovery/L1-OLED-Recovery-Guide.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/Display_Recovery/L1-OLED-Recovery-Guide.png" alt="L1 OLED test. The screen lights up, shows two opposite checkerboards and ends with a framed L1 OLED label. A dark, frozen or cropped image is abnormal." width={920} height="auto" /></a></p>

- **Normal.** A tela fica branca por um instante. Um padrão quadriculado aparece e, em seguida, os quadrados claros e escuros trocam de lugar. O teste termina com **L1 OLED** dentro de uma borda completa. A imagem escurece após cerca de 90 segundos.
- **Anormal.** A tela permanece escura, fica travada na cor branca ou em um padrão quadriculado, ou mostra apenas parte do texto ou da borda.

**Verifique o LED de status**

Após 15 segundos, conte as piscadas curtas entre as pausas longas. Ignore a luz de carregamento.

| Piscadas por grupo | Significado |
| --- | --- |
| 1 | O controlador aceitou os dados. Se a tela permaneceu escura, informe isso mesmo com uma piscada. |
| 2 | Nenhum dos endereços OLED respondeu (`0x3D` ou `0x3C`). |
| 3 | Uma linha I²C permaneceu em nível baixo. |
| 4 | O controlador respondeu inicialmente e depois parou de confirmar as gravações. |
| Nenhum padrão repetitivo | O teste pode não ter iniciado. Isso, por si só, não confirma uma falha na tela. |

**Reinstale seu firmware habitual mesmo que a tela tenha permanecido apagada.** Pressione **Reset** duas vezes novamente. Para [Meshtastic](https://flasher.meshtastic.org/), selecione `Seeed Wio Tracker L1`. Para [MeshCore](https://flasher.meshcore.io/), selecione `Seeed Studio Wio Tracker L1 Pro` e sua função anterior. Não selecione **Erase Flash**. Após a instalação, desligue e ligue o rastreador novamente.

Após reiniciar, você deverá ver sua tela de inicialização e seu menu habituais. Se a tela ficar preta novamente, informe ao [Suporte da Seeed](mailto:techsupport@seeed.io) se você viu a imagem completa `L1 OLED` e quantas vezes o LED de status piscou.

## Recursos

- [Bootloader (pacote DFU serial)](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip)
- [(V1) Arquivo de referência para impressão 3D](https://www.printables.com/model/1355571-wio-tracker-l1-pro-for-meshtastic-enclosure-casing)
- [(V2 novo joystick de quatro direções) Arquivo de referência para impressão 3D](https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1pro%203D%20Enclosure.zip)
- [Desafio de design do gabinete L1](https://www.hackster.io/contests/SeeedMeshtasticDeviceDesign2025/hardware_applications#challengeNav)
- [Arquivo de contorno](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Wio%20Tracker%20L1%20outline.dxf)
- [Certificação TELEC](https://files.seeedstudio.com/Seeed_Certificate/documents_certificate/WioL1series-TELEC.pdf)
- [Certificação FCC](https://files.seeedstudio.com/products/SenseCAP/Wio-Tracker/Wio%20Tracker%20L1%20FCC%20Certification.pdf)
- [Certificação CE](http://files.seeedstudio.com/products/SenseCAP/Wio-Tracker/Wio%20Tracker%20L1%20CE%20Certification.pdf)
- [Teste de consumo de energia e cálculo da duração da bateria](http://files.seeedstudio.com/products/SenseCAP/Wio-Tracker/Wio%20Tracker%20L1%20Power%20Consumption%20Test%20and%20Battery%20Life%20Calculation.xlsx)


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