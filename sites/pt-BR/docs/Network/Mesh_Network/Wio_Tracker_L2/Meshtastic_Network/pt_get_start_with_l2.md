---
description: Primeiros passos com a série Wio Tracker L2. Orientações para instalação do dispositivo, gravação de firmware e conexão do dispositivo.
title: Primeiros passos com Meshtastic
keywords:
  - Meshtastic
image: https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/L2First.png
slug: /get_started_with_meshtastic_wio_tracker_l2
sku: 100029766
sidebar_position: 1
last_update:
  date: 11/26/2026
  author: Advent Jiang
createdAt: '2025-06-17'
updatedAt: '2026-12-09'
url: https://wiki.seeedstudio.com/pt-br/get_started_with_meshtastic_wio_tracker_l2/
---

import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';


:::danger nota
Quando o dispositivo estiver nos estados abaixo, não o reinicie nem o desligue manualmente. Caso contrário, ele poderá parar de funcionar.

1. Transmissão de mensagens ainda não concluída
2. Configuração em andamento
:::

## Gravar firmware


Acesse o [Meshtastic Web Flasher](https://flasher.meshtastic.org/).

Para gravar o firmware do Wio Tracker `Wio Tracker L2 Pro` e `Wio Tracker L2`, selecione `Seeed Wio Tracker L2` como dispositivo de destino e escolha o firmware mais recente. Em seguida, clique em `Flash`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/Flash.png" alt="pir" width={800} height="auto" /></p>

Ligue o dispositivo e clique em `Enter DFU Mode`. Uma porta serial chamada `Tracker L2` aparecerá; clique nela e conecte-se.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/StartFlash.png" alt="pir" width={800} height="auto" /></p>

Clique em **Flash** para começar. Selecionar **Full Erase and Install** também apaga as configurações e os canais salvos no dispositivo.

Se uma atualização falhar e o L2 parar de responder, siga as [etapas de recuperação por USB](#tela-permanece-preta-após-gravar-o-firmware).

## Primeiros passos


### Alternar interface


<Tabs>

<TabItem value="1" label="De MUI para BaseUI">
Acesse a página Setting **->** Escolha `Reboot/Shutdown` **->** Mantenha pressionado o ícone Bluetooth **->** Clique em `OK`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/MUIToBaseUI.png" alt="pir" width={900} height="auto" /></p>

:::tip
A janela de alternância para BaseUI aparece quando você `long-press` o ícone Bluetooth.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/LongPress.gif" alt="pir" width={250} height="auto" /></p>

Se você apenas tocar no ícone Bluetooth, entrará no modo Bluetooth. Nesse caso, mantenha pressionado o ícone Bluetooth exibido na tela e o dispositivo reiniciará automaticamente na MUI.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/GoBackMUI.gif" alt="pir" width={250} height="auto" /></p>

:::

</TabItem>

<TabItem value="2" label="De BaseUI para MUI">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BasetoMui.png" alt="pir" width={900} height="auto" /></p>

</TabItem>
</Tabs>

### Conexão com o celular

**Etapa 1. Encontre o ID do nó**

Encontre o endereço MAC na etiqueta do dispositivo. O ID do nó é baseado nos últimos quatro dígitos do endereço MAC. O último dígito deve ser `-2`. Por exemplo, se o dispositivo for 29CA, o ID real do nó deverá ser 29c8.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/MACAddress.png" alt="pir" width={300} height="auto" /></p>

**Etapa 2. Entre no modo de conexão Bluetooth**

<Tabs>

<TabItem value="3" label="MUI">

Acesse a página `Setting`, toque em `Reboot/Shutdown` e depois no `Bluetooth icon`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BluetoothModeMUI.png" alt="pir" width={800} height="auto" /></p>

:::tip

Ao usar a MUI, primeiro entre no modo de pareamento Bluetooth antes de parear com o celular. Caso contrário, o celular não reconhecerá o dispositivo.
:::

O dispositivo reiniciará no modo Bluetooth. O código de pareamento Bluetooth será exibido na tela.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BluetoothParingMode1.png" alt="pir" width={500} height="auto" /></p>

</TabItem>

<TabItem value="4" label="BaseUI">

O dispositivo está sempre no modo de pareamento Bluetooth, sem necessidade de nenhuma operação especial.

</TabItem>
</Tabs>

**Etapa 2. Baixe o aplicativo Meshtastic**

[Clique aqui](https://meshtastic.org/downloads/) para baixar o aplicativo Meshtastic.

**Etapa 3. Pareie com o dispositivo**

<Tabs>

<TabItem value="5" label="IOS">

- Selecione o dispositivo desejado no painel Bluetooth.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connect-radio.png" alt="pir" width={300} height="auto" /></p>

- Digite o código exibido na tela e toque em `Pair` para conectar o dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/pair1.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="6" label="Android">

- Selecione o dispositivo desejado no painel Bluetooth.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndroidX1Connection.png" alt="pir" width={300} height="auto" /></p>

- Digite o código exibido na tela e toque em `OK` para conectar o dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/CodePairingPhone.png" alt="pir" width={300} height="auto" /></p>


</TabItem>
</Tabs>

### Configurar LoRa

Para começar a se comunicar pela rede mesh, você deve definir sua região. Essa configuração controla a faixa de frequência usada pelo dispositivo e deve ser definida de acordo com sua localização.

**Lista de regiões**

|**Código da região**|**Descrição**|**Faixa de frequência (MHz)**|**Ciclo de trabalho (%)**|**Limite de potência (dBm)**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|Não definida|Não aplicável|Não aplicável|Não aplicável|
|US|Estados Unidos|902.0 - 928.0|100|30|
|EU_868|União Europeia 868 MHz|869.4 - 869.65|10|27|

Consulte [Região LoRa por país](https://meshtastic.org/docs/configuration/region-by-country/) para obter uma lista mais completa.

:::info
**EU_868** deve respeitar um limite de ciclo de trabalho de 10% por hora, calculado a cada minuto em uma janela móvel de 1 hora. Se você atingir esse limite, o dispositivo interromperá a transmissão até que ela seja permitida novamente.
:::

<Tabs>

<TabItem value="7" label="Configurar na MUI">

Acesse a página `Setting` e toque em `LeoR Region`. O dispositivo reiniciará automaticamente.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/LoRaSetting.png" alt="pir" width={900} height="auto" /></p>

</TabItem>

<TabItem value="8" label="Configurar na BaseUI">

Acesse a página `LoRa Info`, toque em `Region`, escolha a região e toque em `OK`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BaseUILoRa.png" alt="pir" width={900} height="auto" /></p>

</TabItem>

<TabItem value="9" label="Configurar no celular">

<Tabs>
<TabItem value="ios" label="Aplicativo IOS">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/set-region.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicativo Android">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndridLorasetting.jpg" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

</TabItem>

</Tabs>

Agora que você definiu a região LoRa no dispositivo, pode continuar ajustando as [configurações LoRa](https://meshtastic.org/docs/configuration/radio/lora/) conforme suas necessidades.

### Uso do mapa

<Tabs>

<TabItem value="10" label="Mapa offline">

**Etapa 1. Ative o GPS**

Você precisa ativar o GPS para obter a localização. Isso pode ser configurado diretamente no dispositivo ao `long pressing the position icon`. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/GPSEnableMUI.png" alt="pir" width={900} height="auto" /></p>

Você também pode configurá-lo no aplicativo do celular.

**Etapa 2. Prepare o cartão SD**

Você precisa formatar o cartão SD e instalar o mapa nele. Para consultar um tutorial detalhado sobre o uso do cartão SD, [clique aqui](/pt-br/l2_sd_card).

**Etapa 3. Instale o cartão SD**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/SDCardPlugin.gif" alt="pir" width={450} height="auto" /></p>

**Etapa 4. Visualize o mapa**

Aguarde o carregamento do mapa. Após conectar-se ao Wi-Fi e obter a localização, o dispositivo exibirá um mapa offline.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/OfflineMapL2.png" alt="pir" width={450} height="auto" /></p>

</TabItem>

<TabItem value="11" label="Mapa online">

**Etapa 1. Ative o GPS**

Você precisa ativar o GPS para obter a localização. Isso pode ser configurado diretamente no dispositivo ao `long pressing the position icon`. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/GPSEnableMUI.png" alt="pir" width={900} height="auto" /></p>

Você também pode configurá-lo no aplicativo do celular.

**Etapa 2. Configure e ative o Wi-Fi**

Defina o nome e a senha do Wi-Fi. Isso pode ser feito diretamente no dispositivo. 

:::tip

A rede Wi-Fi conectada deve ser de 2,4 GHz. O dispositivo não pode usar redes Wi-Fi de 5 GHz.

:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiSetting.png" alt="pir" width={450} height="auto" /></p>

O Wi-Fi está desativado quando o endereço IP do Wi-Fi está vazio e o ícone do Wi-Fi está cinza. O Wi-Fi está ativado quando o endereço IP do Wi-Fi é exibido e o ícone do Wi-Fi está branco. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiStatus.png" alt="pir" width={900} height="auto" /></p>

Mantenha pressionado o ícone `Wifi` para alternar o estado.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiSwitchMUI.png" alt="pir" width={450} height="auto" /></p>



**Etapa 3. Visualize o mapa**

Aguarde o carregamento do mapa. Após conectar-se ao Wi-Fi e obter a localização, o dispositivo exibirá um mapa online.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/OfflineMapL2.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>


## Uso avançado

### Conectar pelo site

Se quiser enviar mensagens de texto e se comunicar com outros nós pelo site, você pode conectar o dispositivo ao [site Meshtastic](https://client.meshtastic.org/messages/broadcast/0) agora.

  **Etapa 1**: Mude para a BaseUI

  **Etapa 2**: Abra o site

[Clique aqui](https://client.meshtastic.org/messages/broadcast/0) para acessar o site.
 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshtasticWeb.png" alt="pir" width={1000} height="auto" /></p>

  **Etapa 3**: Adicione o novo dispositivo

    Clique em "+ New Connection". 

  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteAddNewConnection.png" alt="pir" width={600} height="auto" /></p>

    Escolha o método serial. Abra o gerenciador de dispositivos para verificar a qual porta o dispositivo está conectado. Escolha essa porta na janela pop-up.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteSerialConnection.png" alt="pir" width={1000} height="auto" /></p>

    Seu dispositivo será exibido na lista. Clique para conectar. Se a conexão for bem-sucedida, você poderá ver o status do dispositivo diretamente no site.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteConnectionSuccess.png" alt="pir" width={300} height="auto" /></p>

### Configurar o GPS

Você pode ajustar o intervalo de atualização e o intervalo de transmissão para obter informações de localização mais atualizadas.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS.png" alt="pir" width={500} height="auto" /></p>

No iOS, ative `Accurate Location`. Caso contrário, o posicionamento poderá apresentar desvios.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/IOSAccurateLocation.jpg" alt="pir" width={200} height="auto" /></p>


### Conexão de sensores

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/SensorConnection.png" alt="pir" width={500} height="auto" /></p>

Você pode adicionar sensores ao dispositivo pela interface Grove. Os sensores a seguir foram verificados como compatíveis com a interface Grove do dispositivo.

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

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/TelemetryIOS.png" alt="pir" width={900} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicativo Android">

- Ative a telemetria para obter dados dos sensores. Se quiser exibir os dados dos sensores na tela OLED, ative `on screen`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/TelemetryL2.png" alt="pir" width={900} height="auto" /></p>

</TabItem>
</Tabs>

Por exemplo, quando um sensor ambiental Grove BME280 (temperatura, umidade e barômetro) é conectado à interface Grove, as leituras podem ser exibidas diretamente na tela sensível ao toque do dispositivo:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BME280.png" alt="BME280 display effect" width={600} height="auto" /></p>

### Outras funções

<Tabs>

<TabItem value="12" label="MUI">

<Tabs>

<TabItem value="13" label="Barra de menus">
| Método de interação | Efeito |
|---|---|
| Pressionar e segurar o ícone de início | Ressincroniza |
| Pressionar e segurar o ícone da lista de nós | Abre a página de filtro de nós |
| Pressionar e segurar o ícone de configurações | Desliga a tela |

</TabItem>


<TabItem value="15" label="Página inicial">

| Método de interação | Efeito |
|---|---|
| Clicar no ícone de mensagens| Abre a página de mensagens |
| Clicar no ícone de nós | Abre a página de nós |
| Clicar no ícone de relógio| Alterna entre hora atual e tempo de atividade |
| Pressionar e segurar o ícone LoRa| Desativa/ativa a transmissão LoRa|
| Pressionar e segurar o ícone de notificações| Ativa/desativa as notificações|
| Clicar no ícone de notificações| Alterna entre som/banner/som e banner|
| Pressionar e segurar o ícone GPS| Liga/desliga o GPS|
| Pressionar e segurar o ícone WiFi| Liga/desliga o WiFi|
| Pressionar e segurar o ícone MQTT| Liga/desliga o MQTT|
| Clicar no ícone de código QR| Exibe o código QR do dispositivo |

</TabItem>

<TabItem value="16" label="Página de nós">
| Método de interação | Efeito |
|---|---|
| Clicar em um nó| Exibe informações detalhadas|
| Pressionar e segurar um nó| Abre a conversa privada|
| Visualizar a posição de um nó| Exibe a localização do nó no mapa|

</TabItem>

<TabItem value="17" label="Página de canais">
Pressione e segure um canal para desativar/ativar as notificações. Escolha e clique em um canal para abrir a janela de conversa.

</TabItem>

<TabItem value="18" label="Página de mensagens">
Pressione e segure uma conversa para excluí-la. Escolha e clique em uma conversa para abrir a janela de conversa.

</TabItem>

<TabItem value="19" label="Página de configurações">

| Método de interação | Efeito |
|---|---|
| Nome curto do usuário | Altera o nome curto do dispositivo|
| Nome longo do usuário | Altera o nome longo do dispositivo|
| PIN da tela | Define a senha para iniciar o dispositivo |
| PIN de configuração | Define a senha para alterações de configuração |
| Região | Configura a região LoRa|
| Predefinição do modem| Configura a predefinição LoRa |
| Canal | Edita o canal|
| Função do dispositivo | Configura a função |
| WiFi | Define o SSID e a senha do WiFi |
| Tempo limite da tela| Define o tempo limite da tela|
| Brilho da tela| Define o brilho da tela|
| Tema| Alterna o tema entre fundos escuro e claro |
| Calibração da tela | Calibra a tela|
| Idioma| Altera o idioma exibido|
| Restauração de fábrica | Restaura as configurações padrão |
| Redefinição do NodeDB | Limpa os dados dos nós |
| Limpar histórico de conversas | Limpa o histórico de conversas |
| Reiniciar (ícone verde) | Reinicia o dispositivo |
| Desligar (ícone vermelho) | Desliga o dispositivo |

</TabItem>

<TabItem value="20" label="Ferramentas">
| Método de interação | Efeito |
|---|---|
| Detector de rede mesh| Exibe os nós ativos detectados |
| Scanner de sinal| Exibe o RSSI e o SNR do nó selecionado |
| Rastreamento de rota| Exibe o caminho de roteamento do nó selecionado |
| Estatísticas | Exibe informações de decodificação de pacotes |
| Registro de pacotes | Exibe o registro do dispositivo|

</TabItem>
</Tabs>

</TabItem>

<TabItem value="13" label="BaseUI">

<Tabs>

<TabItem value="21" label="Início">
| Método de interação | Efeito |
|---|---|
| Selecionar "Sleep Screen" | Desliga a tela temporariamente; ela é reativada ao pressionar o botão do usuário |
| Selecionar "Send Position" | Anuncia manualmente a posição do dispositivo aos nós da rede mesh (acelera a descoberta) |

</TabItem>

<TabItem value="23" label="Nó">

Acesse "Node Action"

| Método de interação | Efeito |
|---|---|
| Selecionar "Favorite" | Marca o nó selecionado como favorito|
| Selecionar "Trace Route" | Executa um rastreamento de rota até o nó selecionado |

</TabItem>

<TabItem value="24" label="Posição">
| Método de interação | Efeito |
|---|---|
| Selecionar "GPS Toggle" | Liga/desliga o GPS|
| Selecionar "GPS Format" | Altera o formato de PS|
| Selecionar "Compass Headings" | Alterna entre orientação dinâmica, fixa e congelada para "N" |
| Selecionar "Compass Calibrate" | Inicia uma rotina de calibração da bússola de 30 segundos |
</TabItem>

<TabItem value="25" label="LoRa">
| Método de interação | Efeito |
|---|---|
| Selecionar "LoRa Region" | Seleciona a região LoRa |
| Selecionar "Device Role" | Alterna entre as funções do dispositivo |
| Selecionar "Radio Preset" | Escolhe entre as predefinições disponíveis|

</TabItem>

<TabItem value="26" label="Sistema">
| Método de interação | Efeito |
|---|---|
| Selecionar "Notifications" | Ativa/desativa os sinais sonoros|
| Selecionar "Bluetooth Toggle" | Ativa/desativa o Bluetooth|
| Selecionar "Reboot/Shutdown" | Reinicia ou desliga o dispositivo manualmente|

</TabItem>

</Tabs>

</TabItem>
</Tabs>

## Perguntas frequentes

### O dispositivo não consegue emparelhar com o celular via BLE

- Ao usar a MUI, primeiro mude para o modo de emparelhamento Bluetooth antes de emparelhar com o celular. Caso contrário, o celular não conseguirá reconhecer o dispositivo. Acesse a página `Setting`, clique em `Reboot/Shutdown` e depois no `Bluetooth icon`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BluetoothModeMUI.png" alt="pir" width={800} height="auto" /></p>

- Ao usar a BaseUI, depois de configurar e ativar o WiFi, você só poderá conectar o dispositivo ao aplicativo do celular pela rede. 

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Network%20Connection.png" style={{width:350, height:'auto'}}/></div> 

### O dispositivo não consegue se conectar ao meu WiFi

- Certifique-se de estar se conectando a uma rede `2.4g Wifi`. O dispositivo não consegue se conectar a uma rede WiFi de 5 GHz. Geralmente, o ponto de acesso do celular pode ser ajustado para 2,4 GHz nas configurações do celular. Portanto, você pode testar primeiro o ponto de acesso do celular.

- Ative o WiFi depois de definir o nome e a senha da rede WiFi.

O WiFi está desativado quando o endereço IP do WiFi está vazio e o ícone do WiFi está cinza. O WiFi está ativado quando o endereço IP do WiFi é exibido e o ícone do WiFi está branco. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiStatus.png" alt="pir" width={900} height="auto" /></p>

### O dispositivo desliga automaticamente

**Descrição**

- Depois de ligado, o dispositivo desliga ou reinicia automaticamente após algum tempo.
- O registro da porta serial funcionou por algum tempo e depois parou.

 Isso pode ser causado pela reinicialização ou pelo desligamento manual e forçado do dispositivo enquanto ele está nos seguintes estados: transmissão de mensagens ainda não concluída, configuração em andamento......

**Solução de problemas**

É necessário apagar a memória flash e gravar novamente o firmware mais recente.

### Restauração de fábrica

Se quiser restaurar as configurações padrão, você pode fazer uma restauração de fábrica. Há dois métodos para isso.

<Tabs>

<TabItem value="7" label="Configurar na MUI">

Acesse a página `Setting`, clique em `Configure Reset`, escolha `Factory Reset` e clique em `OK`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/FactoryResetMUI.png" alt="pir" width={900} height="auto" /></p>

O dispositivo será reiniciado com a configuração padrão.

</TabItem>

<TabItem value="9" label="Configurar no celular">

Clique no botão `Factory Reset` no aplicativo. O dispositivo será reiniciado automaticamente com a configuração de fábrica. 
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Factory.png" alt="pir" width={400} height="auto" /></p>

</TabItem>

</Tabs>

### Falha em mensagens diretas

#### Redefinição do NodeDB

O NodeDB é o banco de dados local que armazena informações sobre os nós descobertos na rede mesh atual. Se você não conseguir se comunicar com um determinado nó, talvez o NodeDB tenha armazenado informações desatualizadas sobre ele. Será necessário atualizá-las.

<Tabs>

<TabItem value="7" label="Configurar na MUI">

Acesse a página `Setting`, clique em `Configure Reset`, escolha `NodedB Reset` e clique em `OK`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/NodedbL2.png" alt="pir" width={900} height="auto" /></p>

O dispositivo será reiniciado.

</TabItem>

<TabItem value="9" label="Configurar no celular">

Abra o aplicativo e conecte-se ao dispositivo desejado. Acesse **Settings**->**Device**->**Device Config**->**Reset NodeDB**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDB3.png" alt="Device entry in Settings" width={300} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDB4.png" alt="Reset NodeDB button in Device Config" width={300} height="auto" /></p>

</TabItem>
</Tabs>


#### Troca de informações do usuário

Cada nó envia periodicamente suas próprias informações, permitindo que outros nós da rede mesh o "vejam" e "reconheçam". Dois nós precisam trocar suas informações entre si para poderem se comunicar. Se você não conseguir enviar ou receber mensagens privadas com outro nó da lista, poderá solicitar manualmente que eles troquem informações no aplicativo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/USERINFO.png" alt="Device entry in Settings" width={300} height="auto" /></p>

#### Gerar novamente a chave privada

Cada nó possui um par de chaves pública e privada. Para trocar uma mensagem privada criptografada, o remetente a criptografa com a chave pública do destinatário, e somente a chave privada desse destinatário pode descriptografá-la. Assim, dois nós podem se comunicar de forma privada quando conhecem a chave pública um do outro. Se um nó continuar apresentando falhas na transmissão de mensagens privadas, tente gerar novamente sua chave privada. Depois disso, exclua esse nó das listas de nós dos outros dispositivos para que eles possam se reconectar e obter sua nova chave pública.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/RenerateKey.png" alt="Device entry in Settings" width={600} height="auto" /></p>

Reinicie o dispositivo com problema para que a configuração entre em vigor.

:::note
Após gerar novamente a chave, os outros dispositivos precisam se reconectar ao nó. Portanto, é recomendável excluir o nó da lista de nós dos outros dispositivos.
:::

### Qualidade do sinal

- **SNR** reflete a qualidade do enlace de comunicação. Um dispositivo em condições normais geralmente opera acima de -7 dB. Um dispositivo com SNR inferior a -10 dB apresenta desempenho ruim.

- **RSSI** é determinado conjuntamente pelo dispositivo e pelo ambiente ao seu redor. Um dispositivo em condições normais geralmente opera acima de -110 dBm. Um dispositivo com RSSI inferior a -115 dBm é considerado como tendo desempenho ruim.

      Para obter a melhor qualidade de sinal, use o dispositivo em uma área aberta, sem obstáculos e com o mínimo de interferência.

### Por que as mensagens chegam em apenas uma direção?

Se você recebe mensagens regularmente de outro nó, mas suas respostas raramente chegam até ele, talvez haja um **enlace assimétrico**. Por exemplo, um nó de alta potência pode alcançar você mesmo quando sua resposta é fraca demais para ser recebida por ele. A interferência próxima a esse nó também pode encobrir sua resposta. Uma única mensagem não recebida não indica uma falha de hardware.

1. Verifique se ambos os rádios usam a mesma região, predefinição de modem e faixa de frequência. Para testar um canal, use o mesmo nome e a mesma chave de canal.
2. Em uma área aberta e a curta distância, enviem alternadamente algumas mensagens numeradas nesse canal. Verifique quais números realmente chegaram a cada extremidade. Uma confirmação de transmissão pode significar apenas que outro nó retransmitiu a mensagem.
3. Repita o teste na distância original. Se apenas uma direção se tornar instável, eleve as antenas ou afaste o nó receptor de transmissores próximos e tente novamente.

### Mapeamento da bateria

```bash
#define OCV_ARRAY 4180, 4040, 3864, 3800, 3745, 3710, 3687, 3663, 3623, 3482, 3300 
```

### Por que minha posição aparece deslocada em outros nós?

Esse é o comportamento esperado, não uma falha de GPS ou de hardware. Cada canal tem uma configuração **Position precision**, cujo padrão é **13 bits**. Isso arredonda cada posição transmitida para uma grade de aproximadamente ±2,9 km (um padrão de privacidade para canais compartilhados), enquanto seu próprio dispositivo mostra sua localização com precisão total via Bluetooth — portanto, sua posição parece precisa para você, mas outros nós veem um deslocamento.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-off.png" alt="Precise location off, slider at ±2.9 km" width={300} height="auto" /></p>

Para enviar a posição com precisão total, ative essa opção em **todos** os dispositivos:

1. Abra **Channels** no aplicativo Meshtastic e toque no seu canal.
2. Ative **Precise location** (define a precisão como 32 = total).
3. Repita em cada dispositivo — a configuração entra em vigor no remetente.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-on.jpg" alt="Precise location on (full precision)" width={300} height="auto" /></p>

Alternativa pela CLI: `meshtastic --ch-set module_settings.position_precision 32 --ch-index 0`

**Observação (firmware 2.8+):** canais públicos (sem chave, com chave padrão ou com chave de um único byte) são limitados a 15 bits (~729 m). Use um **canal privado com uma chave aleatória** para obter precisão total.

### A tela permanece preta após a gravação do firmware

Se a ferramenta de gravação tiver concluído o processo ou informado um erro e a tela permanecer preta, pressione **RST** uma vez (no lado direito, abaixo do slot microSD). Se o Meshtastic iniciar, a recuperação estará concluída.

**Teste a tela do L2 Pro antes de gravar o firmware novamente**

Se a tela permanecer preta, experimente o teste experimental para o LCD colorido do **Wio Tracker L2 Pro**. Ele reinicia a tela e liga a luz de fundo. O teste é executado na RAM e mantém o firmware e as configurações intactos.

1. Baixe [L2-Pro-Screen-Test-v1.0.zip](https://files.seeedstudio.com/wiki/Display_Recovery/L2-Pro-Screen-Test-v1.0.zip) e descompacte-o. Abra `L2-Screen-Test.html` no Chrome ou Edge para computador. Feche quaisquer outras ferramentas de gravação ou monitores seriais e desconecte outras placas ESP.
2. Coloque o L2 Pro em **OFF** e conecte-o ao computador com um cabo USB de dados. Mantenha **U/B** pressionado, coloque a chave em **ON**, aguarde dois segundos e solte **U/B**. Uma tela preta é normal no modo de download.
3. Confirme o modelo, clique em **Run screen test**, selecione a porta serial USB do rastreador e clique em **Connect**. Se nenhuma porta aparecer, tente outro cabo de dados ou outra porta USB e repita a etapa 2. Se ainda não houver uma porta, solte **U/B**, pressione **RST** uma vez e informe o problema de conexão ao [Suporte da Seeed](mailto:techsupport@seeed.io). O teste da tela não foi executado.
4. Observe o rastreador até o teste terminar e clique em **Save log**.

**O que o LCD deve mostrar?**

<p style={{textAlign: 'center'}}><a href="https://files.seeedstudio.com/wiki/Display_Recovery/L2-Pro-Screen-Test-Guide.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/Display_Recovery/L2-Pro-Screen-Test-Guide.png" alt="L2 Pro LCD test. White, red, green and blue screens lead to eight vertical bars. A dark screen, a faint glow without an image or incomplete bars are abnormal during the test." width={920} height="auto" /></a></p>

- **Normal.** As cores branca, vermelha, verde e azul preenchem a tela, cada uma por cerca de dois segundos. Em seguida, oito barras verticais permanecem na tela até você pressionar **RST**. A barra mais à direita é preta por padrão.
- **Anormal.** Durante o teste, a tela permanece completamente escura, apresenta um brilho fraco sem imagem, fica travada em uma cor ou mostra barras incompletas ou distorcidas. O navegador pode informar `Test finished` mesmo que a tela tenha permanecido preta.

**Retorne ao firmware instalado**

Solte **U/B** e pressione **RST** uma vez. Se a tela de inicialização e o menu habituais aparecerem, você pode parar por aqui. Se a tela permanecer preta ou voltar a ficar preta, envie o registro salvo ao [Suporte da Seeed](mailto:techsupport@seeed.io). Informe se você viu as barras coloridas, apenas um brilho ou nenhuma luz.

**Reinstale o Meshtastic se o dispositivo ainda não iniciar**

Se o L2 ainda não iniciar, use o modo de download USB para reinstalar o firmware.

1. Deslize a chave de alimentação para **OFF**. Conecte o L2 diretamente ao computador com um cabo USB-C de dados.
2. Mantenha **U/B** pressionado (o botão logo abaixo da chave de alimentação). Continue pressionando enquanto desliza a chave para **ON**. Aguarde cerca de dois segundos e solte **U/B**.

   <p style={{textAlign: 'center'}}>
     <a href="https://files.seeedstudio.com/l2-pro-games/L2_USB_Recovery.gif">
       <img src="https://files.seeedstudio.com/l2-pro-games/L2_USB_Recovery.gif" alt="Holding the U/B button while sliding the Wio Tracker L2 power switch to ON, then releasing U/B." width={270} height={480} loading="lazy" />
     </a>
   </p>

3. A tela permanece preta no modo de download. Abra o [Meshtastic Web Flasher](https://flasher.meshtastic.org/) no Chrome ou Edge em um computador, selecione **Seeed Wio Tracker L2**, escolha a versão do firmware e clique em **Flash**. Selecione a porta serial USB do L2 quando solicitado. Se nenhuma porta aparecer, tente outro cabo USB de dados ou outra porta USB e repita as etapas 1 e 2.
4. Mantenha o cabo USB conectado até que a ferramenta informe que a instalação foi concluída. Com **U/B** solto, pressione **RST** uma vez para iniciar o Meshtastic.

Se o L2 ainda apresentar uma tela preta após uma gravação bem-sucedida, experimente primeiro o firmware de fábrica do L2 ou o Meshtastic `2.8.2 beta` e, em seguida, grave a versão necessária.

### Por que meu rastreador mostra coordenadas zeradas ou não obtém uma posição GPS?

No aplicativo Meshtastic, abra as [configurações de posição](https://meshtastic.org/docs/configuration/radio/position/). Para usar o receptor integrado, defina **GPS Mode** como **Enabled** e desative **Fixed Position**. Salve as alterações e deixe o rastreador imóvel sob céu aberto por até 15 minutos. Se as coordenadas continuarem zeradas, experimente o teste abaixo.

**Execute o teste de GPS ao ar livre**

Este teste temporário é executado na RAM do **Wio Tracker L2 e do L2 Pro com LCD colorido**. Ele mantém o firmware e as configurações instalados. Carregue o L2 Pro primeiro. Para a placa L2, conecte uma bateria compatível e carregada.

1. Baixe [L2-GPS-Outdoor-v1.1.zip](https://files.seeedstudio.com/l2-pro-games/L2-GPS-Outdoor-v1.1.zip), extraia o arquivo e abra `L2-GPS-Outdoor.html` no Chrome ou Edge em um computador. Feche outras ferramentas seriais.
2. Desligue o rastreador e conecte um cabo USB de dados. Mantenha **U/B** pressionado, ligue o rastreador, aguarde dois segundos e solte **U/B**.
3. Confirme o modelo na página, clique em **Load into RAM** e selecione a porta USB do rastreador. Aguarde até que **READY** apareça no rastreador. Deixe o interruptor ligado e desconecte o USB.
4. Ao ar livre, pressione **U/B** uma vez e solte-o. Verifique se **LIVE** aparece e se o cronômetro começa a contar. Deixe o rastreador imóvel, com uma visão desobstruída do céu, até que **RESULT** apareça, por até 15 minutos.

<div style={{display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "1rem", marginBottom: "1rem"}}>
  <figure style={{flex: "1 1 270px", maxWidth: "340px", margin: 0, textAlign: "center"}}>
    <a href="https://files.seeedstudio.com/l2-pro-games/L2-GPS-Ready.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/l2-pro-games/L2-GPS-Ready.png" alt="READY screen prompting you to press U/B to start the test" style={{width: "100%", height: "auto", borderRadius: "6px"}} /></a>
    <figcaption><strong>READY</strong> · Aguardando U/B</figcaption>
  </figure>
  <figure style={{flex: "1 1 270px", maxWidth: "340px", margin: 0, textAlign: "center"}}>
    <a href="https://files.seeedstudio.com/l2-pro-games/L2-GPS-Live.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/l2-pro-games/L2-GPS-Live.png" alt="LIVE screen at eight seconds with valid GPS messages and no fix yet" style={{width: "100%", height: "auto", borderRadius: "6px"}} /></a>
    <figcaption><strong>LIVE</strong> · Cronômetro em andamento, buscando uma posição</figcaption>
  </figure>
</div>

Quando o cronômetro avança, o teste está em execução. O aumento das contagens de `RX` e `NMEA` indica que o rastreador está recebendo bytes e lendo mensagens válidas. Ele ainda pode estar buscando uma posição.

**Ainda está em READY?** O teste não chegou à tela de execução. Solte **U/B** completamente e pressione-o por cerca de meio segundo. Se nada mudar, carregue o teste novamente e tente pressionar **U/B** com o USB conectado. Se o rastreador reiniciar ao desconectar o USB, verifique a bateria e carregue o teste novamente.

**Leia o resultado no rastreador**

<div style={{display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "1rem", marginBottom: "1rem"}}>
  <figure style={{flex: "1 1 270px", maxWidth: "340px", margin: 0, textAlign: "center"}}>
    <a href="https://files.seeedstudio.com/l2-pro-games/L2-GPS-Fix.jpg" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/l2-pro-games/L2-GPS-Fix.jpg" alt="Photo of the L2 showing GPS FIX at 54 seconds, with a first fix at 44 seconds" style={{width: "100%", height: "auto", borderRadius: "6px"}} /></a>
    <figcaption><strong>GPS FIX</strong> · Foto de um teste real</figcaption>
  </figure>
  <figure style={{flex: "1 1 270px", maxWidth: "340px", margin: 0, textAlign: "center"}}>
    <a href="https://files.seeedstudio.com/l2-pro-games/L2-GPS-No-Fix.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/l2-pro-games/L2-GPS-No-Fix.png" alt="Simulated NO FIX screen after 15 minutes with four satellites in view and none used" style={{width: "100%", height: "auto", borderRadius: "6px"}} /></a>
    <figcaption><strong>NO FIX</strong> · Exemplo após 15 minutos</figcaption>
  </figure>
</div>

A foto mostra uma primeira posição obtida em **44 segundos** (`TTFF`) e uma posição confirmada em **54 segundos**. O receptor detectou até 19 satélites (`MAX SV`) e usou até 5 (`MAX U`). Esses números variam conforme as condições. Um único resultado **NO FIX** não comprova uma falha de hardware.

| Tela | O que significa e o que fazer |
| --- | --- |
| **GPS FIX** | O receptor manteve uma posição por cerca de 10 segundos. Se o Meshtastic ainda mostrar coordenadas zeradas após reiniciar, verifique novamente as configurações de posição. |
| **BRIEF FIX** | O receptor obteve uma posição, mas não conseguiu confirmá-la por 10 segundos. Mantenha o rastreador imóvel e tente novamente. |
| **NO FIX** | Nenhuma posição válida foi recebida em 15 minutos. Tente novamente longe de edifícios e árvores. |
| **NO UART DATA** | Nenhum byte foi recebido do receptor. Salve uma foto da tela, incluindo a contagem de `RX`. |
| **NO VALID NMEA**, **NMEA ONLY** ou **DATA LOST** | O teste não conseguiu ler mensagens GPS válidas, não recebeu o status da posição ou perdeu o fluxo de dados. Inclua as contagens de `NMEA` e `BAD` ao relatar o problema. |
| **POWER ERROR** ou **UART ERROR** | O teste não conseguiu confirmar o controle de alimentação do GPS ou encontrou um erro na porta serial. Anote a mensagem exata. |

**Tire uma foto antes de reiniciar.** O registro do navegador abrange apenas a configuração. Pressione **U/B** para repetir o teste ou solte **U/B** e pressione **RST** uma vez para retornar ao firmware habitual. Se o problema persistir, envie a foto e a versão do firmware Meshtastic ao [Suporte da Seeed](mailto:techsupport@seeed.io). Se a tela permaneceu em **READY**, informe se o botão funcionou com o USB conectado.

## Recursos

- [Cálculo do consumo de energia](https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/wio-tracker-l2%20power%20consumption%20.xlsx)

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
