---
description: Primeiros passos com o SenseCAP Solar Node para Meshtastic e LoRa
title: Primeiros passos com Meshtastic
keywords:
  - Meshtastic
  - Solar
image: https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/solar-node.webp
slug: /get_started_with_meshtastic_solar_node
sku: 114993633,114993643
sidebar_position: 2
last_update:
  date: 11/26/2026
  author: Advent Jiang
createdAt: '2025-05-13'
updatedAt: '2026-11-26'
url: https://wiki.seeedstudio.com/pt-br/get_started_with_meshtastic_solar_node/
---

:::danger nota
Quando o dispositivo estiver em um dos estados abaixo, não o reinicie nem o desligue manualmente. Caso contrário, ele poderá ficar inutilizável.
1. Transmissão de mensagem ainda não concluída
2. Configuração em andamento
:::
## Primeiros passos

Antes da implantação definitiva, teste e configure o nó.

### Gravar o firmware

:::caution nota
Não use `NRF-OTA` para atualizar o firmware, pois isso pode fazer com que o dispositivo pare de responder completamente.
Antes de gravar o firmware, execute a etapa de apagamento da memória flash!
:::

Acesse o [Meshtastic Web Flasher](https://flasher.meshtastic.org/). Selecione `Seeed SenseCAP Solar Node` como dispositivo de destino.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/select-solar.png" alt="pir" width={800} height="auto" /></p>

#### Apagar a memória flash

Clique no símbolo `trash`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/FlashEraseIcon.png" alt="pir" width={800} height="auto" /></p>

Baixe e copie o firmware de apagamento.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/EraseUF2.png" alt="pir" width={800} height="auto" /></p>

Clique em `Enter DFU Mode`, selecione e conecte-se à porta serial chamada `XIAO-xxx`. Uma unidade chamada `XIAO-xxx` deverá aparecer. Copie o firmware de apagamento para a unidade.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/52840-connect.png" alt="pir" width={800} height="auto" /></p>

Esse processo pode levar algum tempo. Aguarde até que a unidade "XIAO-XXX" desapareça.

#### Gravar o firmware do aplicativo

Escolha a versão desejada do firmware. Clique em `flash`.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/3-steps.png" alt="pir" width={800} height="auto" /></p>

Baixe o arquivo UF2 e entre no modo DFU. Arraste o arquivo UF2 para a unidade DFU. O firmware deverá ser gravado após a cópia do arquivo e a reinicialização do dispositivo.

### Instalar a bateria e o módulo GPS (opcional)

:::tip
Quando precisar instalar ou substituir a bateria, use uma bateria 18650 (3,6 V) do tipo `button-top`.
<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/image-battery.png" alt="pir" width={500} height="auto" /></p>
A versão P1-Pro possui bateria e módulo GPS integrados. Na versão P1, os usuários precisam instalar a bateria e o módulo GPS manualmente, se necessário.
:::



- Etapa 1: Remova todos os parafusos e a tampa.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/screws.png" alt="pir" width={800} height="auto" /></p>

- Etapa 2: Instale a bateria e o módulo GPS.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/install-bat-gps.png" alt="pir" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/gps_install.png" alt="pir" width={800} height="auto" /></p>

- Etapa 3: Monte a carcaça.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/screws.png" alt="pir" width={800} height="auto" /></p>

:::caution nota
Certifique-se de que a carcaça esteja montada corretamente e os parafusos estejam bem apertados para manter a vedação do dispositivo contra água.
:::

### Ligar o dispositivo

O dispositivo precisa ser ativado conectando o cabo USB antes do primeiro uso. Se a luz azul da rede mesh piscar, o dispositivo foi ligado com sucesso, conforme mostrado no vídeo abaixo:

<div class="table-center">
<iframe width="700" height="250" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/solarnodeturnon.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

:::tip
Se o dispositivo não responder ao pressionar o botão, carregue-o primeiro. Não use um carregador rápido.
:::

### Conectar pelo aplicativo

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>

<TabItem value="ios" label="Aplicativo iOS">

- Selecione o dispositivo desejado no painel Bluetooth.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/device_select123.jpeg" alt="pir" width={300} height="auto" /></p>

- Insira o código (o código padrão é `123456`) e clique em `OK` para conectar o dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/pairing_code123.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicativo Android">

- Clique em `+` e escolha o dispositivo desejado.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/an-choose.png" alt="pir" width={600} height="auto" /></p>

- Insira o código (o código padrão é `123456`) e clique em `OK` para conectar o dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/click-ok.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>


### Conectar pelo site

Se quiser enviar mensagens de texto e se comunicar com outros nós pelo cliente web, você pode conectar o dispositivo ao [cliente web Meshtastic](https://client.meshtastic.org/messages/broadcast/0) agora.

  Etapa 1: Abra o site

[Clique aqui](https://client.meshtastic.org/messages/broadcast/0) para acessar o site.
 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshtasticWeb.png" alt="pir" width={1000} height="auto" /></p>

  Etapa 2: Adicione o novo dispositivo 

    Clique em "+ New Connection". 

  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteAddNewConnection.png" alt="pir" width={600} height="auto" /></p>

    Há duas maneiras de se conectar. Escolha o método de sua preferência.

 Método 1: Por Bluetooth

    Escolha o método Bluetooth. Selecione o ID do dispositivo na janela pop-up.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshWebBluetooth.png" alt="pir" width={1000} height="auto" /></p>

 Método 2: Por conexão serial

    Escolha o método serial. Abra o gerenciador de dispositivos para verificar a qual porta o dispositivo está conectado. Selecione essa porta na janela pop-up.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteSerialConnection.png" alt="pir" width={1000} height="auto" /></p>

    Seu dispositivo será exibido na lista. Clique para conectar. Se a conexão for bem-sucedida, você poderá ver o status do dispositivo diretamente no site.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteConnectionSuccess.png" alt="pir" width={300} height="auto" /></p>

### Configurar o LoRa

Para começar a se comunicar pela rede mesh, você deve definir sua região. Essa configuração controla a faixa de frequência usada pelo dispositivo e deve ser definida de acordo com sua localização.

<Tabs>
<TabItem value="ios" label="Aplicativo iOS">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/configure_LoRa123.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicativo Android">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/an-region.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

**Lista de regiões**

|**Código da região**|**Descrição**|**Faixa de frequência (MHz)**|**Ciclo de trabalho (%)**|**Limite de potência (dBm)**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|Não definido|Não aplicável|Não aplicável|Não aplicável|
|US|Estados Unidos|902.0 - 928.0|100|30|
|EU_868|União Europeia 868 MHz|869.4 - 869.65|10|27|

Consulte [Região LoRa por país](https://meshtastic.org/docs/configuration/region-by-country/) para obter uma lista mais abrangente.

:::info
**EU_868** deve respeitar um limite de ciclo de trabalho de 10% por hora, calculado a cada minuto em uma janela móvel de 1 hora. Seu dispositivo interromperá a transmissão se esse limite for atingido, até que ela seja permitida novamente.
:::

Agora que você definiu a região LoRa no dispositivo, pode continuar ajustando as [configurações LoRa](https://meshtastic.org/docs/configuration/radio/lora/) conforme suas necessidades.

### Configurar o GPS

Ative o GPS. Você pode ajustar o intervalo de atualização e o intervalo de transmissão para obter informações de localização mais recentes.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS.png" alt="pir" width={500} height="auto" /></p>

No iOS, ative `Accurate Location`. Caso contrário, o posicionamento poderá ser impreciso.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/IOSAccurateLocation.jpg" alt="pir" width={200} height="auto" /></p>

### Botão

|Ação do botão|Descrição|
|--|--|
|Pressione PWR por 3 s|Ligar|
|Pressione PWR duas vezes|Atualizar informações do nó/localização|
|Pressione PWR três vezes|Ativar/desativar o GPS|
|Pressione PWR por 5 s|Desligar|
|Pressione RST duas vezes|Entrar manualmente no modo DFU|

## Instalação

:::danger nota
Como o dispositivo será usado ao ar livre por longos períodos, evite instalar o painel na posição horizontal. Recomenda-se uma instalação inclinada ou diagonal para evitar o acúmulo de água. Além disso, certifique-se de que todos os parafusos estejam bem apertados e a tampa esteja instalada corretamente. Para aumentar a proteção contra água, considere também aplicar medidas adicionais de vedação.
:::

- **Lista de peças**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/part-list.png" alt="pir" width={800} height="auto" /></p>



### Guia de instalação passo a passo

- Etapa 1: Fixe a peça 1 à parte inferior do dispositivo usando arruelas e parafusos.

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Universal-Joint.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

- Etapa 2: Conecte a junta universal (peça 2) e o suporte (peça 3) com parafusos.

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/joint.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

- Etapa 3: Conecte o cabo de RF (peça 4) e a antena (peça 5).

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connect-antenna.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

- Etapa 4: Instale a abraçadeira na posição adequada.

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/hoop-ring.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

- Etapa 5: Conecte o suporte da junta universal.

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connector.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

- Etapa 6: Afrouxe os parafusos, ajuste a junta universal na posição adequada e aperte os parafusos novamente.

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/screws.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

- Etapa 7: Conecte a antena ao dispositivo.

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connect-antenna2.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

### Guia completo de instalação

- Você pode concluir todo o processo de instalação e inicialização seguindo um vídeo.

<div class="video-container">
<iframe width="730" height="500" src="https://www.youtube.com/embed/smQe7G0Bbsk?si=kcB8BdoxiwpZqB4g" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### Adicionar sensores ao Solar Node (opcional)

- Você pode instalar seu sensor seguindo este vídeo.

<div class="video-container">
<iframe width="730" height="500" src="https://www.youtube.com/embed/AUFAdRgOCK8?si=9P-X1B7g8unZvVqb" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

- Os sensores a seguir foram verificados e são compatíveis com a interface Grove do dispositivo.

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
    <td>[MCP9808](https://www.seeedstudio.com/Grove-I2C-High-Accuracy-Temperature-Sensor-MCP9808.html)、PCT2075</td>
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

### Substituir a antena (opcional)

- Você pode substituir a antena por uma de fibra de vidro seguindo este vídeo.

Se precisar de uma antena com maior ganho, recomendamos a antena [de fibra de vidro de 860-930 MHz e 3 dBi](https://www.seeedstudio.com/LoRa-Fiberglass-Antenna-Kit-with-base-860-930MHz-3dBi-360mm-p-5315.html) e a antena [de fibra de vidro de 902-928 MHz e 5,8 dBi](https://www.seeedstudio.com/RF-Explorer-LoRa-Fiberglass-Antenna-Kit-902-930MHz-5-8dBi-800mm-p-5275.html).

<div class="video-container">
<iframe width="730" height="500" src="https://www.youtube.com/embed/uCUq7VrNkzc?si=9uiAAZY45B-Sg-wD" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

## Perguntas frequentes

### Reinicialização contínua

- Causa 

Isso geralmente é causado por uma falha na gravação do firmware. Ao gravar o firmware, mantenha uma conexão estável.

- Solução de problemas

[Clique aqui](https://wiki.seeedstudio.com/pt-br/get_started_with_meshtastic_solar_node/#gravar-firmware) para gravar o firmware novamente.

### Dispositivo inutilizado

#### Descrição

O dispositivo não responde, o LED não acende e não é possível pareá-lo com seu aplicativo.

**1) Se o dispositivo ainda conseguir entrar no modo DFU, tente gravar o bootloader**.

#### Gravar o bootloader

- [Download do bootloader](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/xiao_nrf52840_ble_bootloader.zip)

:::danger nota
Ao gravar o bootloader, certifique-se de que a conexão do cabo esteja estável e **NÃO** o desconecte durante o processo de gravação.
:::

**Etapa 1: Instalação do Adafruit-nrfutil**

Para usuários do Windows, pressione as teclas "Win" e "R", digite "cmd" na janela exibida e pressione "Enter". Isso abre a linha de comando.

Para usuários do Mac, pressione as teclas "Command" e "Space" para abrir o Spotlight. Em seguida, digite "terminal" e pressione "Return". Isso abre a linha de comando.

Para usuários do Linux, abra um terminal e use a aba **Linux** abaixo para instalar a ferramenta com pipx.

**Pré-requisitos**

- [Python3](https://www.python.org/downloads/)
- [pip3](https://pip.pypa.io/en/stable/installation/)


Verifique na linha de comando se o Python e o pip foram instalados corretamente. No Linux, use `python3` em vez de `python` para essas verificações.

```
python --version
```

```
python -m pip --version
```

Em seguida, "Python xxx" e "pip xxx" devem aparecer. Caso contrário, tente instalar o Python novamente.

<Tabs>
<TabItem value="pypi" label="Instalação pelo PyPI">

No Windows e no macOS, instale a versão mais recente com o comando a seguir. Usuários do Linux devem usar a aba **Linux**.

```
pip3 install --user adafruit-nrfutil
```


Verifique o caminho de instalação:

```
python -m pip show adafruit-nrfutil
```

Este é o local de instalação:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/location.png" alt="pir" width={600} height="auto" /></p>

No Windows, talvez seja necessário adicionar o caminho manualmente. Copie o local de instalação mostrado na última etapa. Em seguida, adicione-o da seguinte forma:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/AddPath.png" alt="pir" width={1000} height="auto" /></p>


</TabItem>

<TabItem value="sou" label="Instalação pelo código-fonte">

Use este método se tiver problemas para instalar pelo PyPI ou quiser modificar a ferramenta. Primeiro, clone este repositório e acesse sua pasta.

```
git clone https://github.com/adafruit/Adafruit_nRF52_nrfutil.git
cd Adafruit_nRF52_nrfutil
```

Observação: os comandos a seguir usam `python3`; porém, no Windows, talvez seja necessário alterá-lo para `python`, pois as instalações do Python 3.x no Windows ainda usam o nome `python.exe`.

Para instalar no espaço do usuário, em seu diretório pessoal:

```
pip3 install -r requirements.txt
python3 setup.py install
```

Se ocorrerem erros de permissão ao executar `pip3 install`, seu `pip3` é antigo ou está configurado para tentar instalar nos diretórios do sistema. Nesse caso, use a opção `--user`:

```
pip3 install -r --user requirements.txt
python3 setup.py install
```

Se quiser instalar nos diretórios do sistema (geralmente não recomendado):

```
sudo pip3 install -r requirements.txt
sudo python3 setup.py install
```

Para gerar um executável binário independente do utilitário (Windows e macOS), execute estes comandos:

```
pip3 install pyinstaller
cd Adafruit_nRF52_nrfutil
pip3 install -r requirements.txt
cd Adafruit_nRF52_nrfutil\nordicsemi
pyinstaller __main__.py --onefile --clean --name adafruit-nrfutil
```

Você encontrará o executável em `Adafruit_nRF52_nrfutil\nordicsemi\dist\adafruit-nrfutil` (com `.exe` se estiver no Windows).
Copie-o ou mova-o para outro local de sua preferência, como um diretório em seu `%PATH%`.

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

```bash
adafruit-nrfutil version
```

Use `adafruit-nrfutil version`, não `adafruit-nrfutil --version`. Se o comando não for encontrado, verifique se `pipx ensurepath` foi concluído e reabra o terminal.

</TabItem>
</Tabs>

**Etapa 2: Verifique o número da porta**

Conecte o dispositivo ao computador e verifique o número da porta.

Para usuários do Windows, por exemplo:
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Port.png" alt="pir" width={400} height="auto" /></p>

Para usuários do Mac, por exemplo:
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/usb-port.png" alt="pir" width={600} height="auto" /></p>

**Para usuários do Linux:**

Conecte o Solar Node P1 / P1-Pro com um cabo USB de dados. Compare a saída a seguir antes e depois de conectá-lo para identificar sua porta serial:

```bash
ls /dev/ttyACM*
```

O dispositivo geralmente aparece como `/dev/ttyACM0`; se nada for listado, tente também `ls /dev/ttyUSB*`. Para entrar no modo DFU manualmente, pressione duas vezes o botão `RST` do dispositivo e verifique a porta novamente. Use a porta DFU atual para a gravação.

Verifique as permissões da porta, substituindo `/dev/ttyACM0` pela porta real:

```bash
ls -l /dev/ttyACM0
```

No Ubuntu/Debian, as portas seriais geralmente pertencem ao grupo `dialout`. Se você receber `Permission denied` e a porta pertencer a `dialout`, adicione seu usuário a esse grupo:

```bash
sudo usermod -aG dialout "$USER"
```

Encerre a sessão e entre novamente para que a alteração entre em vigor. Em outras distribuições, use o grupo de acesso serial exibido por `ls -l` e siga as instruções da sua distribuição.

**Etapa 3: Grave o bootloader**

No terminal ou prompt de comando, navegue até o diretório onde você baixou o pacote ZIP do bootloader e execute o comando a seguir, substituindo a porta pela correta para o seu dispositivo:

Mantenha `xiao_nrf52840_ble_bootloader.zip` como um arquivo ZIP; não o extraia. Feche qualquer monitor serial ou ferramenta de gravação no navegador conectada ao dispositivo. Se o dispositivo já estiver no modo DFU após pressionar `RST` duas vezes, omita `--touch 1200` e use a porta DFU atual.

- **Para Windows**:

```
adafruit-nrfutil --verbose dfu serial --package xiao_nrf52840_ble_bootloader.zip -p COMXX -b 115200 --singlebank --touch 1200
```
Altere COMXX para o número da sua porta COM. Por exemplo, se o dispositivo estiver na COM6, altere o comando para:

`adafruit-nrfutil --verbose dfu serial --package xiao_nrf52840_ble_bootloader.zip -p COM6 -b 115200 --singlebank --touch 1200`

Se a porta serial mudar após esse comando, siga a Etapa 4 abaixo.


- **Para macOS**:

```
adafruit-nrfutil --verbose dfu serial --package xiao_nrf52840_ble_bootloader.zip -p /dev/tty.SLAB_USBtoUART -b 115200 --singlebank --touch 1200
```

- **Para Linux**:

Se você entrou no modo DFU manualmente na Etapa 2, execute este comando sem `--touch 1200`. Substitua `/dev/ttyACM0` pela porta DFU atual:

```bash
adafruit-nrfutil --verbose dfu serial --package xiao_nrf52840_ble_bootloader.zip -p /dev/ttyACM0 -b 115200 --singlebank
```

Se o dispositivo ainda estiver executando o firmware do aplicativo e tiver uma porta serial, você poderá acrescentar `--touch 1200` para solicitar o modo DFU. Se ele não responder, pressione `RST` duas vezes, identifique novamente a porta DFU e use o comando sem `--touch 1200`.

**Etapa 4: Lide com uma mudança de porta serial**

`--touch 1200` solicita o modo DFU abrindo e fechando a porta serial a 1200 baud. O sistema operacional pode então atribuir uma porta diferente. Se a saída mostrar `Touched serial port` seguido de um erro de porta não encontrada, verifique se uma nova porta DFU apareceu. Esse erro, por si só, não confirma uma gravação bem-sucedida nem significa que o dispositivo esteja danificado.

Mantenha o cabo USB conectado. No Linux, execute `ls /dev/ttyACM*` novamente (ou `ls /dev/ttyUSB*`, se aplicável). No Windows, atualize o Gerenciador de Dispositivos; no macOS, verifique com `ls /dev/cu.*`. Tente novamente usando a nova porta DFU e **omita `--touch 1200`**. Por exemplo, se a nova porta no Linux for `/dev/ttyACM1`:

```bash
adafruit-nrfutil --verbose dfu serial --package xiao_nrf52840_ble_bootloader.zip -p /dev/ttyACM1 -b 115200 --singlebank
```

Use o nome real da sua porta. Se não for possível abrir a porta, verifique suas permissões conforme descrito na Etapa 2 e certifique-se de que nenhum outro aplicativo esteja usando-a. Se nenhuma porta DFU aparecer, pressione `RST` duas vezes e verifique novamente antes de tentar outra vez.

**Etapa 5: Confirme o resultado e reinstale o firmware do aplicativo**

Aguarde a transferência terminar e a ferramenta exibir:

```text
Device programmed.
```

Essa mensagem confirma que a transferência do bootloader foi concluída com sucesso. Mantenha o cabo conectado durante a transferência. Uma mudança de porta ou o aparecimento de uma unidade USB, por si só, não confirma uma gravação bem-sucedida.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/BootloaderSolar.png" alt="pir" width={800} height="auto" /></p>

A gravação do bootloader não reinstala o firmware do aplicativo Meshtastic. Após a transferência bem-sucedida, siga [Gravar firmware](https://wiki.seeedstudio.com/pt-br/get_started_with_meshtastic_solar_node/#gravar-firmware) para instalá-lo antes de usar o dispositivo.

### Dispositivo não responde ou não é detectado via USB

Se o seu Solar Node P1-Pro parar de responder repentinamente, com apenas o LED verde aceso e sem ser reconhecido via USB, tente o seguinte:

1. Desconecte o cabo USB e mantenha o painel solar longe da luz solar.
2. Remova cuidadosamente a tampa traseira e as baterias, evitando curtos-circuitos.
3. Deixe as baterias removidas por algum tempo.
4. Reinstale as baterias e verifique se o dispositivo inicia e pode ser reconhecido via USB.

Se o problema persistir, entre em contato com o suporte técnico.

### Não é possível se comunicar no canal primário

Se o dispositivo não conseguir se comunicar com nós próximos ou enviar mensagens, verifique primeiro se a região LoRa e a predefinição do modem correspondem às dos nós próximos. Verifique também se a **PSK** padrão foi alterada. Uma PSK diferente no canal primário impedirá que o dispositivo se comunique com outros nós nesse canal.

A maneira mais fácil de identificar esse problema é pelo aplicativo móvel. Abra o aplicativo, conecte-se ao dispositivo desejado e navegue até `Settings` -> `Channels`. Selecione o canal primário e verifique o valor da **PSK**. Se for diferente do valor dos nós próximos, altere-o para a mesma PSK e salve as configurações do canal.

<Tabs>
<TabItem value="ios" label="Aplicativo para iOS">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/communicate_problems_ios.png" alt="Check primary channel PSK in the iOS app" width={500} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicativo para Android">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/communicate_problem_and.png" alt="Check primary channel PSK in the Android app" width={900} height="auto" /></p>

</TabItem>
</Tabs>

**Solução**

Se você não souber quais configurações foram alteradas, restaure as configurações padrão do dispositivo seguindo o guia de [Restauração de fábrica](https://wiki.seeedstudio.com/pt-br/get_started_with_meshtastic_solar_node/#restauração-de-fábrica). Se apenas a PSK tiver sido alterada, redefina-a para `AQ==`.

 ### O dispositivo desliga automaticamente

 #### Descrição

 - Após ligar, o dispositivo desliga ou reinicia automaticamente depois de algum tempo.
 - O registro da porta serial funcionou por algum tempo e depois parou.

 Isso pode ser causado pela reinicialização ou pelo desligamento manual e forçado do dispositivo enquanto ele está em um dos seguintes estados: sem ter concluído o processo de transmissão de mensagens ou durante a configuração.

 #### Solução de problemas

[Clique aqui](https://wiki.seeedstudio.com/pt-br/get_started_with_meshtastic_solar_node/#apagar-flash) para apagar a memória flash e, em seguida, gravar novamente o firmware mais recente.


### Restauração de fábrica

Se quiser restaurar as configurações padrão, você pode realizar uma restauração de fábrica. Há dois métodos para fazer isso.

- [Clique aqui](https://wiki.seeedstudio.com/pt-br/get_started_with_meshtastic_solar_node/#apagar-flash) para apagar a memória flash e, em seguida, gravar novamente o firmware mais recente.

- Clique no botão `Factory Reset` no aplicativo. O dispositivo será reiniciado automaticamente com a configuração de fábrica.
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Factory.png" alt="pir" width={400} height="auto" /></p>

### Falha no envio de mensagem direta

#### Redefinição do NodeDB

O NodeDB é o banco de dados local que armazena informações sobre os nós descobertos na rede Mesh atual. Se você não conseguir se comunicar com um determinado nó, talvez o nodedB tenha armazenado informações desatualizadas sobre ele. Será necessário atualizá-las.

O NodeDB armazena detalhes como:

- **ID do nó**
- **Nome de usuário**
- **Informações de localização**
- **Informações de sinal (SNR)**
- **Horário em que foi visto pela última vez**

Abra o aplicativo e conecte-se ao dispositivo desejado. Acesse **Settings**->**Device**->**Device Config**->**Reset NodeDB**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/sending_failed123.png" alt="Device settings and Reset NodeDB button in the app" width={600} height="auto" /></p>

#### Trocar informações de usuário

Cada nó envia periodicamente suas próprias informações, permitindo que outros nós da rede mesh o "vejam" e "reconheçam". Dois nós precisam trocar suas informações entre si para poderem se comunicar. Se você não conseguir enviar ou receber mensagens privadas com outro nó da lista, poderá solicitar manualmente que eles troquem informações no aplicativo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/USERINFO.png" alt="Device entry in Settings" width={300} height="auto" /></p>

#### Gerar novamente a chave privada

Cada nó possui um par de chaves pública e privada. Para trocar uma mensagem privada criptografada, o remetente a criptografa com a chave pública do destinatário, e somente a chave privada desse destinatário pode descriptografá-la. Assim, dois nós podem se comunicar de forma privada quando conhecem a chave pública um do outro. Se um nó continuar falhando na transmissão de mensagens privadas, tente gerar novamente sua chave privada. Depois disso, exclua esse nó das listas de nós dos outros dispositivos para que eles possam se reconectar e obter sua nova chave pública.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/RenerateKey.png" alt="Device entry in Settings" width={600} height="auto" /></p>

Reinicie o dispositivo com problema para que a configuração entre em vigor.

:::note
Após gerar novamente a chave, os outros dispositivos precisam se reconectar ao nó. Portanto, é melhor excluir o nó da lista de nós dos outros dispositivos.
:::

:::tip
Observe a diferença entre as seguintes opções:

- **Reset NodeDB**: Apenas limpa o banco de dados de nós.
- **Redefinição de fábrica**: Restaura as configurações de fábrica do dispositivo e remove dados de configuração adicionais.
:::

### Consumo de energia

O consumo de energia depende principalmente de fatores como a frequência de transmissão de dados e a taxa de atualização do GPS.
Os valores abaixo são apenas para referência; o consumo real pode variar de acordo com as condições de uso.

- **Consumo de energia no modo de suspensão com desligamento**

|Descrição|Consumo|
|---|---|
|Corrente de operação do GPS_LED|1.02 mA|
|Alimentado, mas não ativado|56.195 μA|
|Alimentado e ativado|611 μA|

**Exemplo:**

|Capacidade da bateria |Duração da bateria|
|---|---|
|3350|136.8|
|12000|490.2|

- **Consumo de energia no modo ativo**

|Modo|Corrente|
|---|---|
|Corrente estática|10.65 mA|
|Corrente de transmissão EU868|157.74 mA|
|Corrente de transmissão US915|205.22 mA|
|Corrente de operação do GPS|50 mA|
|Corrente de operação do GPS_LED|1.02 mA|

### Qualidade do sinal

- **SNR** reflete a qualidade do enlace de comunicação. Um dispositivo em condições normais geralmente opera acima de -7 dB. Um SNR inferior a -10 dB indica desempenho ruim.

- **RSSI** é determinado conjuntamente pelo dispositivo e pelo ambiente ao seu redor. Um dispositivo em condições normais geralmente opera acima de -110 dBm. Um dispositivo com RSSI inferior a -115 dBm é considerado de desempenho ruim.

      Para obter o melhor desempenho do sinal, use o dispositivo em uma área aberta, sem obstruções e com o mínimo de interferência.

### Por que meu P1 não está recebendo mensagens?

#### 1. A antena foi desconectada

Sem uma antena, o P1 recebe pouco sinal. Quando ele transmite, a porta de antena aberta reflete a maior parte da potência de saída de volta para o rádio. Transmissões repetidas nesse estado podem danificar o circuito de transmissão.

**Desligue o P1 antes de reconectar a antena.** Use uma antena compatível com sua banda LoRa, ligue o P1 e envie uma mensagem para ele a partir de um nó próximo.

#### 2. Há um transmissor de alta potência nas proximidades

Um sinal forte pode sobrecarregar o receptor do P1, fazendo com que ele perca mensagens LoRa enquanto o outro rádio estiver transmitindo. Em casos extremos, a energia de RF acoplada pode danificar o receptor.

**Faça o teste com o transmissor próximo inativo.** Se a recepção voltar, aumente a distância entre as antenas e passe os cabos separadamente.

### Por que as mensagens chegam em apenas uma direção?

Se você recebe regularmente mensagens de outro nó, mas suas respostas raramente chegam até ele, pode haver um **enlace assimétrico**. Por exemplo, um nó de alta potência pode alcançá-lo mesmo quando sua resposta é fraca demais para ele captar. A interferência perto desse nó também pode mascarar sua resposta. Uma única mensagem perdida, por si só, não indica uma falha de hardware.

1. Verifique se os dois rádios usam a mesma região, a mesma predefinição do modem e o mesmo slot de frequência. Para um teste de canal, faça corresponder o nome e a chave do canal.
2. Em uma área aberta e a curta distância, revezem-se no envio de algumas mensagens numeradas nesse canal. Verifique quais números realmente chegaram a cada extremidade. Uma confirmação de transmissão pode significar apenas que outro nó retransmitiu a mensagem.
3. Repita o teste na distância original. Se apenas uma direção se tornar pouco confiável, eleve as antenas ou afaste o nó receptor de transmissores próximos e tente novamente.

### Quantos pacotes meu Solar Node transmitiu e retransmitiu?

Verifique **Local Stats** no Solar Node. O contador `numPacketsTx` mostra quantos pacotes o nó transmitiu desde a última reinicialização. O contador `numTxRelay` mostra quantos desses pacotes ele encaminhou para outros nós. **O total já inclui as retransmissões.**

**Leia os contadores via USB**

Instale a [CLI Python do Meshtastic](https://meshtastic.org/docs/software/python/cli/installation/), conecte o Solar Node com um cabo USB de dados e feche qualquer aplicativo que esteja usando sua porta serial. Se apenas um rádio estiver conectado, execute este comando.

```shell
meshtastic --dest '^local' --request-telemetry local_stats
```

Mantenha as aspas em torno de `^local`. Ele seleciona o rádio conectado. Para identificar as portas de vários rádios, conecte-os um de cada vez e verifique qual porta aparece. Use `ls -1 /dev/cu.usbmodem*` no macOS, `ls /dev/ttyACM*` no Linux ou **Device Manager → Ports (COM & LPT)** no Windows.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <a href="https://files.seeedstudio.com/1W/01-usb-ports.png" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/1W/01-usb-ports.png" alt="macOS terminal showing Meshtastic CLI 2.7.7, the P1-Pro on usbmodem1201 and the X2 on usbmodem1301" width={2140} height={594} style={{width: '100%', maxWidth: '1000px', height: 'auto'}} loading="lazy" />
  </a>
  <figcaption>Neste exemplo no macOS, o P1-Pro usa <code>usbmodem1201</code> e o X2 usa <code>usbmodem1301</code>. Clique em qualquer captura de tela para ampliá-la.</figcaption>
</figure>

Com vários rádios conectados, use `--port` para selecionar o Solar Node. Substitua `/dev/cu.usbmodem1201` pela porta correspondente, como `COM6` no Windows.

```shell
meshtastic --port /dev/cu.usbmodem1201 --dest '^local' --request-telemetry local_stats
```

**Leia os resultados**

Procure `Telemetry received` seguido de `localStats`. Em nosso teste, a CLI do Meshtastic `2.7.7` omitiu os contadores com valor zero. Se a consulta expirar, tente novamente antes de registrar um valor.

| Rádio consultado via USB | Total enviado (`numPacketsTx`) | Retransmitidos (`numTxRelay`) |
| --- | ---: | ---: |
| Solar Node P1-Pro | 5 | 0 (campo omitido) |
| MeshPager X2 | 18 | 1 |

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <a href="https://files.seeedstudio.com/1W/02-p1-pro-and-x2-local-stats.png" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/1W/02-p1-pro-and-x2-local-stats.png" alt="The P1-Pro transmitted 5 packets and relayed none. The X2 transmitted 18 packets, including 1 relay." width={2140} height={1962} style={{width: '100%', maxWidth: '1000px', height: 'auto'}} loading="lazy" />
  </a>
  <figcaption>Local Stats no P1-Pro (acima) e no X2 (abaixo). Apenas o X2 mostra <code>numTxRelay</code>.</figcaption>
</figure>

O X2 retransmitiu 1 dos 18 pacotes que enviou, portanto originou `18 − 1 = 17` pacotes. Retransmissões canceladas (`numTxRelayCanceled`) não são contabilizadas em nenhum dos totais.

Para testar o Solar Node, leia seus contadores antes e depois de enviar uma mensagem do X2 em um canal compartilhado. Se `numTxRelay` aumentar, o Solar Node encaminhou tráfego durante esse intervalo.

Para contar as retransmissões ao longo de uma hora, faça duas leituras de `numTxRelay` com uma hora de intervalo e subtraia a primeira da segunda. Verifique se `uptimeSeconds` aumentou cerca de 3.600 segundos. Se o nó tiver reiniciado, faça uma nova leitura inicial.

<details>
<summary>Verifique um Solar Node remotamente usando um segundo rádio</summary>

Conecte um segundo rádio Meshtastic que consiga alcançar o Solar Node. Substitua `!abcd1234` pelo ID completo do nó do Solar Node. Se ambos os rádios estiverem conectados, use `--port` para selecionar o segundo rádio.

```shell
meshtastic --dest '!abcd1234' --request-telemetry local_stats
```

O P1-Pro registrou 5 transmissões antes de responder ao X2 via LoRa. A leitura seguinte via USB mostrou 6 transmissões e ainda nenhuma retransmissão. O próprio P1-Pro gerou a resposta, portanto apenas `numPacketsTx` aumentou.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <a href="https://files.seeedstudio.com/1W/03-p1-pro-remote-and-usb.png" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/1W/03-p1-pro-remote-and-usb.png" alt="The remote query showed 5 transmissions on the P1-Pro. The subsequent USB query showed 6. Both recorded zero relays." width={2140} height={2138} style={{width: '100%', maxWidth: '1000px', height: 'auto'}} loading="lazy" />
  </a>
  <figcaption>O painel superior mostra a resposta recebida pelo X2. O painel inferior mostra os contadores do P1-Pro após o envio da resposta.</figcaption>
</figure>

</details>

### Corrente de carregamento

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/solar_node_diagram.png" alt="pir" width={800} height="auto" /></p>

A corrente máxima de carregamento do Xiao nRF-52840 Plus é de 200 mA. O chip de gerenciamento de carregamento CN3165 suporta 0,99 A. Portanto, a corrente máxima de carregamento é de 1 A.

### Por que minha posição aparece deslocada em outros nós?

Esse é o comportamento esperado, não uma falha de GPS ou de hardware. Cada canal tem uma configuração **Position precision**, cujo padrão é **13 bits**. Isso arredonda cada posição transmitida para uma grade de aproximadamente ±2,9 km (um padrão de privacidade para canais compartilhados), enquanto seu próprio dispositivo mostra a posição com precisão total via Bluetooth — por isso, sua posição parece precisa para você, mas outros nós veem um deslocamento.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-off.png" alt="Precise location off, slider at ±2.9 km" width={300} height="auto" /></p>

Para enviar a posição com precisão total, ative a opção em **todos** os dispositivos:

1. Abra **Channels** no aplicativo Meshtastic e toque no seu canal.
2. Ative **Precise location** (define a precisão como 32 = total).
3. Repita em cada dispositivo — a configuração entra em vigor no dispositivo que envia a posição.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-on.jpg" alt="Precise location on (full precision)" width={300} height="auto" /></p>

Alternativa pela CLI: `meshtastic --ch-set module_settings.position_precision 32 --ch-index 0`

**Observação (firmware 2.8+):** canais públicos (sem chave, com chave padrão ou com chave de um byte) são limitados a 15 bits (~729 m). Use um **canal privado com uma chave aleatória** para obter precisão total.

## Recursos
- [Tabela de cálculo da duração da bateria do Solar Node](https://files.seeedstudio.com/products/SenseCAP/Wio-Tracker/Solar%20Node%20Consumption%20Test%20and%20Battery%20Life%20Calculation.xlsx)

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