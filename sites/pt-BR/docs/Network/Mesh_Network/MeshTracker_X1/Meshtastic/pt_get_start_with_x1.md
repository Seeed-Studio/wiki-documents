---
description: Comece a usar o SenseCAP MeshTracker X1 com Meshtastic. Este tutorial apresenta o guia de configuração e as perguntas frequentes sobre o dispositivo
title: Comece a usar o Meshtastic
keywords:
  - Rastreador
  - Meshtastic
image: https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/0/100093876._._.png
slug: /x1_get_started_for_meshtastic
sku: 100087698
sidebar_position: 1
last_update:
  date: 11/26/2026
  author: Advent Jiang
createdAt: '2026-07-13'
updatedAt: '2026-11-26'
url: https://wiki.seeedstudio.com/pt-br/x1_get_started_for_meshtastic/
---
import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

:::danger observação
Quando o dispositivo estiver nos estados abaixo, não o reinicie nem o desligue manualmente. Caso contrário, ele poderá parar de funcionar.
1. Transmissão de mensagens ainda não concluída
2. Configuração em andamento
:::


## Primeiros passos

### Visão rápida

<div className="table-center">
  <video width="730" height="500" autoPlay muted playsInline controls>
    <source
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/x1-open-box.mp4"
      type="video/mp4"
    />
    Seu navegador não oferece suporte à tag de vídeo.
  </video>
</div>


### Ligar o dispositivo

Pressione uma vez para ligar o dispositivo. Uma melodia ascendente será reproduzida e o LED verde 🟢 permanecerá aceso por cerca de 1 s.

:::tip
Se o dispositivo não responder ao pressionar o botão, carregue-o primeiro. Não use um carregador rápido.
::: 

### Desligar o dispositivo

Mantenha o botão pressionado por mais de 5 s. O dispositivo será desligado após três bipes do sinalizador sonoro.

### Conectar pelo aplicativo

Baixe o aplicativo `Meshtastic`:

- [Aplicativo para iOS](https://apps.apple.com/us/app/meshtastic/id1586432531)
- [Aplicativo para Android](https://play.google.com/store/apps/details?id=com.geeksville.mesh&referrer=utm_source=downloads-page)

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>

<TabItem value="ios" label="Aplicativo para iOS">

- Selecione o dispositivo desejado no painel Bluetooth.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connect-radio.png" alt="pir" width={300} height="auto" /></p>

- Digite o código (o código padrão é `123456`) e clique em `Pair` para conectar o dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/pair1.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicativo para Android">

- Selecione o dispositivo desejado no painel Bluetooth.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndroidX1Connection.png" alt="pir" width={300} height="auto" /></p>

- Digite o código (o código padrão é `123456`) e clique em `OK` para conectar o dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndroidX1PinCodee.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

### Configurar o LoRa

Para começar a se comunicar pela rede mesh, você deve definir sua região. Essa configuração controla a faixa de frequência usada pelo dispositivo e deve ser definida de acordo com sua localização.

<Tabs>
<TabItem value="ios" label="Aplicativo para iOS">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/set-region.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicativo para Android">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndridLorasetting.jpg" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

**Lista de regiões**

|**Código da região**|**Descrição**|**Faixa de frequência (MHz)**|**Ciclo de trabalho (%)**|**Limite de potência (dBm)**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|Não definida|N/A|N/A|N/A|
|US|Estados Unidos|902.0 - 928.0|100|30|
|EU_868|União Europeia 868 MHz|869.4 - 869.65|10|27|

Consulte [Região LoRa por país](https://meshtastic.org/docs/configuration/region-by-country/) para obter uma lista mais completa.

:::info
**EU_868** deve respeitar um limite de ciclo de trabalho de 10% por hora, calculado a cada minuto em uma janela móvel de 1 hora. Seu dispositivo interromperá a transmissão se esse limite for atingido, até que ela seja permitida novamente.
:::

Agora que você definiu a região LoRa no dispositivo, pode continuar ajustando as [configurações LoRa](https://meshtastic.org/docs/configuration/radio/lora/) conforme suas necessidades.

### Status do dispositivo

<table>
  <tr>
    <th colspan="2">Estado da luz</th>
    <th colspan="1">Status do dispositivo</th>
  </tr>
  <tr>
    <td rowspan="4">🟢verde</td>
    <td>Fixa</td>
    <td>Dispositivo ligando</td>
  </tr>
  <tr>
    <td>Piscando rapidamente </td>
    <td>Funcionando normalmente</td>
  </tr>
  <tr>
    <td>Piscando lentamente </td>
    <td>Carregando</td>
  </tr>
 <tr>
    <td>Fixa</td>
    <td>Totalmente carregado</td>
  </tr>
  <tr>
    <td>🔴Vermelha</td>
    <td>Piscando</td>
    <td>Bateria fraca</td>
  </tr>
    <tr>
    <td>⚪️branca</td>
    <td>Fixa</td>
    <td>Modo DFU/Modo de bootloader</td>
  </tr>
</table>

### Controle por botão

<table>
  <tr>
    <th colspan="1">Controle por botão</th>
    <th colspan="1">Resposta do dispositivo</th>
  </tr>
  <tr>
   <td>Pressionar uma vez (desligado)</td>
    <td>Dispositivo ligando</td>
  </tr>
  <tr>
   <td>Manter pressionado por 5 s</td>
    <td>Dispositivo desligando</td>
  </tr>
  <tr>
    <td>Pressionar duas vezes</td>
    <td>Transmitir o ID e a posição do nó</td>
  </tr>
  <tr>
    <td>Pressionar três vezes</td>
    <td>Ligar/desligar o GPS</td>
  </tr>
  <tr>
    <td>Pressionar quatro vezes</td>
    <td>Ligar/desligar temporariamente o sinalizador sonoro</td>
  </tr>
</table>

## Gravar firmware

<Tabs defaultValue="usb">
<TabItem value="usb" label="USB">

### Gravar o Meshtastic via USB

**Firmware de fábrica**

O X1 vem com o firmware Meshtastic **v2.7.23** pré-instalado ([`firmware-mesh-tracker-x1-2.7.23.2546839.uf2`](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/firmware-mesh-tracker-x1-2.7.23.2546839.uf2)). Se quiser restaurar o firmware de fábrica, você pode baixar e gravar essa versão pelo Web Flasher ou pelo modo DFU.

:::note
**Por que não há uma compilação v2.7.26 para o X1?**

A equipe do Meshtastic lançou a v2.7.26 como versão estável antes do lançamento do X1, portanto nenhuma compilação específica da v2.7.26 foi produzida para esse dispositivo. A equipe oficial também decidiu não portar as correções de erros da v2.8 para a ramificação v2.7, portanto essa compilação não será adicionada posteriormente. Se quiser as correções mais recentes, grave a versão estável mais recente pelo Web Flasher.
:::

#### Etapa 1: Entrar no modo DFU

Entre no modo DFU pelo gravador web. Se isso falhar várias vezes, entre no modo DFU manualmente.

<Tabs>
<TabItem value="method1" label="Pelo Web Flasher">

Acesse o [Meshtastic Web Flasher](https://flasher.meshtastic.org/).

Conecte o dispositivo ao computador, selecione `SenseCAP Mesh Tracker X1` como dispositivo e escolha o firmware mais recente. Em seguida, clique em `Flash`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/SelectX1111.png" alt="pir" width={800} height="auto" /></p>

Clique em `Enter DFU Mode` e uma porta serial chamada `X1 xxx` será exibida. Clique nela e conecte-se. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/SerialSelectionX111.png" alt="pir" width={800} height="auto" /></p>

</TabItem>

<TabItem value="method2" label="Entrar manualmente">

Tente entrar no modo DFU manualmente: mantenha o botão do dispositivo pressionado e, em seguida, conecte o dispositivo ao computador **rapidamente** por um cabo USB. Continue pressionando o botão até que um LED branco ⚪️ acenda.

:::warning
Para entrar no modo DFU, você precisa realizar essa operação rapidamente. Talvez seja necessário tentar várias vezes.
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

O LED branco ⚪️ ficará aceso continuamente se o X1 estiver no modo DFU. Uma unidade chamada `X1` também deverá aparecer no computador.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/X1DriveMAC.png" alt="pir" width={300} height="auto" /></p>

#### Etapa 2: Apagar a memória flash

Antes de gravar o firmware, apague primeiro a memória flash!

Clique no símbolo `trash`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/EraseX11.png" alt="pir" width={800} height="auto" /></p>

Baixe o firmware de apagamento e copie-o para a unidade.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/FlashFirmwareX11.png" alt="pir" width={800} height="auto" /></p>

Esse processo pode levar algum tempo; aguarde até que a unidade desapareça.

#### Etapa 3: Gravar o firmware

Selecione o firmware mais recente e baixe o arquivo `UF2`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/FlashClick.png" alt="pir" width={800} height="auto" /></p>

Copie o arquivo UF2 para a unidade DFU. O firmware deverá ser gravado após a transferência do arquivo e a reinicialização do dispositivo.

</TabItem>

<TabItem value="ota" label="OTA">

### Atualizar o Meshtastic via Bluetooth (OTA)

Use este método se o X1 iniciar normalmente e seu bootloader oferecer suporte à atualização de firmware do dispositivo via Bluetooth (DFU). Para restaurar as configurações de fábrica ou recuperar um dispositivo que não consegue se conectar via Bluetooth, selecione a aba **USB**.

:::caution
Carregue o X1 antes de começar. Uma [atualização OTA do nRF52](https://meshtastic.org/docs/getting-started/flashing-firmware/nrf52/ota/) interrompida pode exigir [recuperação via USB](#solução-de-problemas). Mantenha o celular com a tela ligada e próximo ao X1 durante toda a transferência.
:::

#### Baixar o pacote OTA do X1 no GitHub

1. Abra as [versões do firmware Meshtastic](https://github.com/meshtastic/firmware/releases) e escolha uma versão que inclua o X1. Ignore a v2.7.26, que não possui uma compilação para o X1.

2. Expanda **Assets** e toque em **Show all assets**, se necessário. Baixe `firmware-nrf52840-<version>.zip`. Ignore os arquivos de depuração e os arquivos de código-fonte.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/meshtastic-assets.png" alt="Expand Assets on the GitHub release page" width={940} height="auto" /></p>

3. Extraia o arquivo baixado uma vez. Procure `seeed_mesh_tracker_X1` na pasta extraída e encontre o arquivo que termina em `-ota.zip`. Por exemplo, o pacote do X1 para a compilação 2.8.4.518d1da é `firmware-seeed_mesh_tracker_X1-2.8.4.518d1da-ota.zip`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/meshtastic-zip.png" alt="The underlined ZIP is the firmware download for this example" width={940} height="auto" /></p>

4. **Mantenha o ZIP OTA interno intacto.** Se você o baixou em um computador, copie esse ZIP para o celular. Se o arquivo compactado não contiver um ZIP OTA correspondente ao X1, escolha outra versão. O arquivo compactado externo e o arquivo USB `.uf2` não podem ser usados no aplicativo nRF.

#### Enviar com o nRF Device Firmware Update

<Tabs defaultValue="android">
<TabItem value="android" label="Android">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_OTA_APP.png" alt="nRF Device Firmware Update by Nordic Semiconductor in the App Store" width={420} height="auto" /></p>

Instale o **nRF Device Firmware Update** da Nordic Semiconductor pelo [Google Play](https://play.google.com/store/apps/details?id=no.nordicsemi.android.dfu). Ative o Bluetooth e permita que o aplicativo procure dispositivos próximos.

1. Anote o nome Bluetooth do seu X1 e desconecte-o do aplicativo Meshtastic.
2. Abra o **nRF Device Firmware Update**. Em **File**, toque em **Select** e escolha o arquivo `-ota.zip` do X1 salvo anteriormente.
3. Em **Device**, toque em **Select** e escolha seu X1 pelo nome Bluetooth. Se o X1 já estiver no modo DFU, escolha sua entrada DFU.
4. Toque em **Upload**. Quando **Uploading** aparecer, mantenha o aplicativo aberto e o X1 ligado até que **Completed** apareça.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_Android_OTA_ING_meshtastic.jpg" alt="Meshtastic X1 firmware uploading at 3 percent" width={320} height="auto" /></p>

5. Aguarde o X1 reiniciar. Reconecte-o no Meshtastic e verifique se a versão do firmware corresponde à versão baixada.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_Android_OTA_Finished_meshtastic.jpg" alt="Meshtastic OTA update completed on Android" width={320} height="auto" /></p>

</TabItem>

<TabItem value="ios" label="iOS">

Instale o **nRF Device Firmware Update** da Nordic Semiconductor pela [App Store](https://apps.apple.com/us/app/nrf-device-firmware-update/id1624454660). Ative o Bluetooth e permita que o aplicativo procure dispositivos próximos.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_OTA_APP.png" alt="nRF Device Firmware Update by Nordic Semiconductor in the App Store" width={420} height="auto" /></p>

1. Salve o arquivo `-ota.zip` do X1 em **Files** no seu iPhone. Mantenha esse ZIP intacto.
2. Anote o nome Bluetooth do seu X1 e desconecte-o do aplicativo Meshtastic.
3. Abra o **nRF Device Firmware Update**. Toque em **File → Select** e escolha o ZIP OTA do X1 em **Files**.
4. Toque em **Device → Select** e escolha seu X1 pelo nome Bluetooth. Se ele já estiver no modo DFU, selecione sua entrada DFU.
5. Toque em **Upload**. Mantenha o aplicativo aberto e a tela ligada até que **Completed** apareça.
6. Aguarde o X1 reiniciar, reconecte-o no Meshtastic e verifique a versão do firmware.

</TabItem>
</Tabs>

</TabItem>
</Tabs>

## Tutorial avançado

### Configurar o GPS

Ative o GPS. Você pode ajustar o intervalo de atualização e o intervalo de transmissão para obter informações de localização mais recentes.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS.png" alt="pir" width={500} height="auto" /></p>

No iOS, ative `Accurate Location`. Caso contrário, a localização poderá apresentar desvios.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/IOSAccurateLocation.jpg" alt="pir" width={200} height="auto" /></p>


### Conectar pelo site

Se quiser enviar mensagens de texto e se comunicar com outros nós pelo site, você pode conectar o dispositivo ao [site do Meshtastic](https://client.meshtastic.org/messages/broadcast/0) agora. 

  Etapa 1: Abra o site

    [Clique aqui](https://client.meshtastic.org/messages/broadcast/0) para acessar o site.

  Etapa 2: Adicione o novo dispositivo 

    Clique em "+ New Connection". 

  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteAddNewConnection.png" alt="pir" width={600} height="auto" /></p>

    Há duas maneiras de se conectar. Você pode escolher o método de sua preferência.

<Tabs>

<TabItem value="11" label="Bluetooth">


    Escolha Bluetooth. Escolha o ID do dispositivo na janela pop-up.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshWebBluetooth.png" alt="pir" width={1000} height="auto" /></p>

</TabItem>

<TabItem value="12" label="Serial">

    Escolha o método serial. Abra o gerenciador de dispositivos para ver a qual porta o dispositivo está conectado. Escolha essa porta na janela pop-up.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteSerialConnection.png" alt="pir" width={1000} height="auto" /></p>

</TabItem>
</Tabs>

  Seu dispositivo será exibido na lista. Clique para conectar. Se a conexão for bem-sucedida, você poderá ver o status do dispositivo diretamente no site.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/Websitestatus.png" alt="pir" width={300} height="auto" /></p>

### Configurar o sensor

|Sensor|Descrição|
|-|-|
|Pressão|✅|
|Sensor de 6 eixos (versão futura)|✅|
|Sensor de 3 eixos (versão futura)|✅|

**Configuração do buzzer e do LED**

||Tipo|Pino de saída|
|-|-|-|
|Buzzer|Buzzer PWM|25|
|LED|RGB|R:03<br/>G:24<br/>B:28|
|Vibração|-|05|

<Tabs>
<TabItem value="ios" label="Aplicativo para iOS">

Acesse `Settings` -> `External Notification` -> Ative `GPIO` -> Configure `Output Pin GPIO`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/buzzer-en.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicativo para Android">

Acesse `Settings` -> `External Notification` -> Ative `GPIO` -> Configure `Output Pin GPIO`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/buzzer-an.png" alt="pir" width={500} height="auto" /></p>

</TabItem>
</Tabs>

Consulte [Configuração de notificações externas](https://meshtastic.org/docs/configuration/module/external-notification/) para obter mais detalhes.

:::tip
Após atualizar a configuração do dispositivo, ele será reiniciado, o que pode levar algum tempo.
:::

### Configurar o toque

Acesse `Settings` -> `Ringtone Config` e insira a sequência RTTTL do toque que deseja usar para notificações externas.

<Tabs>
<TabItem value="ios" label="Aplicativo para iOS">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/T1000E20260410.png" alt="pir" width={500} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicativo para Android">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/ringtonex1.png" alt="pir" width={900} height="auto" /></p>

</TabItem>
</Tabs>

<Tabs>
<TabItem value="13" label="The Legend of Zelda: Obtenção de item">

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

<TabItem value="17" label="Aumento de poder do Mario">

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

### Configurar o buzzer

O buzzer é ativado por padrão. Se quiser desativá-lo, configure `Alert Message buzzer`, `Alert bell buzzer` e `Use PWM buzzer` conforme mostrado na captura de tela a seguir.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/buzzer.png" alt="pir" width={200} height="auto" /></p>

### Configurar o alerta de mensagem

O alerta de mensagem pode ser configurado em `External Notification`.

<Tabs>

<TabItem value="aaa" label="iOS">

Acesse `Setting` -> `External Notification`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/ExternalNotificationIOS.png" alt="pir" width={300} height="auto" /></p>

Você pode configurar como `buzzer off + vibra off`. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/IONotificationOff.png" alt="pir" width={600} height="auto" /></p>

Ou `buzzer on + vibra on`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/IOSNotificationOn.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="bbb" label="Android">

Acesse `Setting` -> `Module Configuration` -> `External Notification`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/Module_Notification_Android.png" alt="pir" width={600} height="auto" /></p>

Ative `External notification enabled` e configure como `buzzer only`, `vibra only` ou `buzzer on + vibra on`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/NotificationSettingConfig.png" alt="pir" width={900} height="auto" /></p>

Desative `External notification enabled` para configurar como `buzzer off + vibra off`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/Notificationoff.jpg" alt="pir" width={300} height="auto" /></p>


</TabItem>

</Tabs>

## Perguntas frequentes


### Como verificar o ID do dispositivo

<Tabs>
<TabItem value="23" label="Verifique a parte traseira do dispositivo">
Os `last four digits` do endereço MAC são o ID do dispositivo

Por exemplo, o ID do dispositivo abaixo seria `A0D4`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/MACAd.png" alt="pir" width={800} height="auto" /></p>

</TabItem>

<TabItem value="22" label="Pela ferramenta serial">
Acesse o [Meshtastic Web Flasher](https://flasher.meshtastic.org/).<br/>

 Clique em `Open Serial Monitor`, conecte o dispositivo ao PC e verifique o registro serial, procurando a palavra-chave `using nodenum`.

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/monitor2.png" alt="pir" width={800} height="auto" /></p>

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/UsingNodeName.png" alt="pir" width={800} height="auto" /></p>


</TabItem>
</Tabs>

### Como reiniciar o dispositivo

Pressione e segure o botão, conecte o cabo de carregamento e solte o botão imediatamente.

### Precisão da leitura de temperatura

Os dados de temperatura são lidos pelo barômetro, e não por um sensor de temperatura independente. O dispositivo gera calor durante a operação. Portanto, a temperatura medida será maior que a temperatura real.

### Consumo de energia

Você pode calcular o consumo de energia usando a [Tabela de consumo de energia](https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Ffiles.seeedstudio.com%2Fwiki%2FSenseCAP%2FMeshTrackerX1%2FX1_for_Meshtastic_Consumption_Test_and_Battery_Life_Calculation.xlsx&wdOrigin=BROWSELINK). Este dispositivo é equipado com uma bateria de alta tensão. Quando a carga da bateria está baixa, o processo de descarga se acelera. Este dispositivo é equipado com uma bateria de alta tensão. Quando a carga da bateria está baixa, o processo de descarga se acelera. Por isso, você perceberá que o dispositivo consome energia muito rapidamente quando a bateria está fraca.

### Por que as mensagens chegam em apenas uma direção?

Se você recebe mensagens regularmente de outro nó, mas suas respostas raramente chegam até ele, talvez haja um **enlace assimétrico**. Por exemplo, um nó de alta potência pode alcançar você mesmo quando sua resposta é fraca demais para ser recebida por ele. A interferência próxima a esse nó também pode encobrir sua resposta. Uma única mensagem perdida não indica, por si só, uma falha de hardware.

1. Verifique se ambos os rádios usam a mesma região, predefinição de modem e faixa de frequência. Para testar um canal, use o mesmo nome e a mesma chave de canal.
2. Em uma área aberta e a curta distância, enviem alternadamente algumas mensagens numeradas nesse canal. Verifiquem quais números realmente chegaram a cada extremidade. Uma confirmação de transmissão pode significar apenas que outro nó retransmitiu a mensagem.
3. Repita na distância original. Se apenas uma direção se tornar instável, eleve as antenas ou afaste o nó receptor de transmissores próximos e tente novamente.

### Por que minha posição aparece deslocada em outros nós?

Esse é o comportamento esperado, não uma falha de GPS ou de hardware. Cada canal tem uma configuração **Position precision**, cujo padrão é **13 bits**. Ela arredonda cada posição transmitida para uma grade de aproximadamente ±2,9 km (um padrão de privacidade para canais compartilhados), enquanto seu próprio dispositivo mostra a localização com precisão total via Bluetooth — por isso, sua posição parece precisa para você, mas outros nós veem um deslocamento.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-off.png" alt="Precise location off, slider at ±2.9 km" width={300} height="auto" /></p>

Para enviar a posição com precisão total, ative essa opção em **todos** os dispositivos:

1. Abra **Channels** no aplicativo Meshtastic e toque no seu canal.
2. Ative **Precise location** (define a precisão como 32 = total).
3. Repita em cada dispositivo — a configuração entra em vigor no remetente.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-on.jpg" alt="Precise location on (full precision)" width={300} height="auto" /></p>

Alternativa pela CLI: `meshtastic --ch-set module_settings.position_precision 32 --ch-index 0`

**Observação (firmware 2.8+):** canais públicos (sem chave, com chave padrão ou com chave de um byte) são limitados a 15 bits (~729 m). Use um **canal privado com uma chave aleatória** para obter precisão total.

## Solução de problemas

### Falha na atualização do firmware / Recuperação OTA

Se o SenseCAP MeshTracker X1 não iniciar, parar de responder ou o LED branco ⚪️ permanecer aceso continuamente após uma atualização de firmware, o dispositivo pode estar preso no modo DFU. Tente o seguinte:

1. Force uma reinicialização para sair do modo DFU: desconecte o cabo de carregamento USB, pressione e segure o botão do dispositivo, conecte o cabo de carregamento USB e solte o botão imediatamente. Não continue segurando o botão — mantê-lo pressionado por mais de 3 segundos após conectar o cabo forçará o dispositivo a voltar ao modo DFU.
2. Verifique se o dispositivo inicia normalmente. Caso contrário, conecte o dispositivo ao computador com um cabo USB de dados e siga a [Etapa 1: Entrar no modo DFU](#etapa-1-entrar-no-modo-dfu), depois execute a [Etapa 2: Apagar a memória flash](#etapa-2-apagar-a-memória-flash) e a [Etapa 3: Gravar o firmware](#etapa-3-gravar-o-firmware) para reinstalar o firmware Meshtastic.
3. Se ainda não for possível recuperar o dispositivo, siga as instruções em [Instalação do bootloader](#instalação-do-bootloader) para gravar o bootloader novamente e, em seguida, reinstale o firmware do aplicativo.

Não force uma reinicialização nem desconecte o cabo USB enquanto o firmware estiver sendo apagado ou gravado. Se o dispositivo não entrar no modo DFU ou não for detectado pelo computador, entre em contato com o suporte técnico.

### O dispositivo não liga

- O dispositivo pode parecer desligado quando o indicador LED e o buzzer não estão ativados. Antes de executar as etapas acima, recomenda-se `check the following parameters`:

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/LEDLightEnable.png" alt="pir" width={600} height="auto" /></p>

- Use um cabo USB que esteja funcionando para `charge the device` continuamente por 1 a 2 horas, garantindo que a bateria tenha carga suficiente para ativar o sistema.

- Se o dispositivo ainda não responder após o carregamento, `perform a hard reset` da seguinte forma: desconecte o cabo USB. Pressione e segure o botão, conecte o cabo USB e solte o botão imediatamente. 

 - Se ainda não funcionar, conecte um cabo USB ao computador. Segure o botão do dispositivo, conecte-o ao computador e solte o botão. Verifique se uma unidade de disco aparece no PC. Se aparecer, reinstale o bootloader

### Dispositivo preso em um ciclo de inicialização

**Descrição:**

O dispositivo reinicia repetidamente, e a porta serial conecta e desconecta repetidamente.

**Solução:**

- Etapa 1: Tente entrar no modo DFU manualmente: pressione e segure o botão do dispositivo e, em seguida, conecte-o **rapidamente** ao computador por meio de um cabo USB. Continue segurando o botão até que um LED branco ⚪️ acenda.

:::warning
Para entrar no modo DFU, é necessário executar essa operação rapidamente. Talvez seja necessário tentar várias vezes.
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

O dispositivo está no modo DFU se o LED branco estiver aceso continuamente.

- Etapa 2: [Apagar a memória flash](https://wiki.seeedstudio.com/pt-br/x1_get_started_for_meshtastic/#etapa-2-apagar-a-memória-flash)

- Etapa 3: [Gravar o firmware](https://wiki.seeedstudio.com/pt-br/x1_get_started_for_meshtastic/#etapa-3-gravar-o-firmware)

### Instalação do bootloader


- [Download do bootloader](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BootloaderX1.zip)

:::danger note
Ao gravar o bootloader, certifique-se de que a conexão do cabo esteja estável e **NÃO** o desconecte durante o processo de gravação.
:::

**Etapa 1: Instalação do Adafruit-nrfutil**

No Windows, pressione as teclas "Win" e "r", digite "cmd" na janela que aparecer e pressione "Enter". Isso abrirá a linha de comando. 

No Mac, pressione as teclas "Command" e "Space" para abrir o Spotlight. Em seguida, digite "termial" e pressione "Return". Isso abrirá a linha de comando. 

**Pré-requisitos**

- [Python3](https://www.python.org/downloads/)
- [pip3](https://pip.pypa.io/en/stable/installation/)

Verifique na linha de comando se o Python e o pip foram instalados corretamente.

```
python --version
```

```
python -m pip --version
```

Em seguida, "Python xxx" e "pip xxx" devem aparecer. Caso contrário, tente instalar o Python novamente.

Este é o método recomendado para instalar a versão mais recente:

```
pip3 install --user adafruit-nrfutil
```

Verifique o caminho de instalação:

```
python -m pip show adafruit-nrfutil
```

Este é o local de instalação:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/location.png" alt="pir" width={600} height="auto" /></p>

No Windows, talvez seja necessário adicionar o caminho manualmente. Copie o local de instalação mostrado na etapa anterior. Em seguida, adicione-o da seguinte forma:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/AddPath.png" alt="pir" width={1000} height="auto" /></p>

**Etapa 2: Verifique o número da porta**

Conecte o dispositivo ao PC e verifique o número da porta.

No Windows, abra o gerenciador de dispositivos e acesse `port`. O número da porta que aparecer após a conexão é o número da porta do dispositivo.

No Mac, por exemplo:
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/usb-port.png" alt="pir" width={600} height="auto" /></p>

No Windows, por exemplo:
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Port.png" alt="pir" width={400} height="auto" /></p>

**Etapa 3: Grave o bootloader**

No terminal ou prompt de comando, navegue até o diretório onde você baixou o pacote ZIP do bootloader e execute o comando a seguir, substituindo a porta pela porta correta do dispositivo:

- **Para Windows**:

```
adafruit-nrfutil --verbose dfu serial --package BootloaderX1.zip -p COMxx -b 115200 --singlebank --touch 1200
```

Altere COMXX para o número da sua porta COM. Por exemplo, se o dispositivo estiver na porta com6, altere o comando para:

`adafruit-nrfutil --verbose dfu serial --package BootloaderX1.zip -p **COM6** -b 115200 --singlebank --touch 1200`

 Alguns dispositivos mudarão o número da porta após você inserir este comando. Portanto, se a instalação falhar, verifique o número da porta novamente.

- **Para os demais**:

```
adafruit-nrfutil --verbose dfu serial --package BootloaderX1.zip -p /dev/tty.SLAB_USBtoUART -b 115200 --singlebank --touch 1200
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/flash-success.png" alt="pir" width={800} height="auto" /></p>

Depois de concluir as etapas acima, siga esta [etapa](https://wiki.seeedstudio.com/pt-br/x1_get_started_for_meshtastic/#gravar-firmware) para gravar o firmware do aplicativo.



**2) O dispositivo não consegue entrar no modo DFU, mas a porta serial pode ser detectada**.

- Abra uma ferramenta de porta serial

- Defina a taxa de transmissão como `1200`.

- Conecte o dispositivo.
   A luz piscará brevemente quando você conectá-lo. Continue tentando até que a luz permaneça acesa, o que significa que o dispositivo pode voltar ao modo DFU. Em seguida, [grave o bootloader](https://wiki.seeedstudio.com/pt-br/x1_get_started_for_meshtastic/#instalação-do-bootloader) -> [apague a memória flash](https://wiki.seeedstudio.com/pt-br/x1_get_started_for_meshtastic/#etapa-2-apagar-flash) -> [grave o firmware](https://wiki.seeedstudio.com/pt-br/x1_get_started_for_meshtastic/#etapa-3-gravar-firmware).

**3) O dispositivo não consegue entrar no modo DFU e nenhuma porta serial é exibida**

- Pressione e segure o botão do dispositivo, conecte o cabo de carregamento e solte o botão imediatamente. Depois que uma unidade aparecer no seu PC, você poderá ver a porta serial.

- Se ainda não funcionar, desconecte o cabo de carregamento e deixe o dispositivo por alguns dias até que a bateria esteja completamente descarregada. Em seguida, conecte o cabo de carregamento e tente pareá-lo novamente.

**4) Se nenhuma das etapas acima funcionar, entre em contato com o suporte técnico: support@sensecapmx.com**

 ### O dispositivo desliga automaticamente

- **Descrição do problema**

 - Depois de ligar, o dispositivo desliga ou reinicia automaticamente após algum tempo. 
 - O registro da porta serial funcionou por algum tempo e depois parou.

 Isso pode ser causado pela reinicialização ou pelo desligamento manual e forçado do dispositivo enquanto ele está nos seguintes estados: sem ter concluído o processo de transmissão de mensagens, sendo configurado......

- **Solução de problemas**

 [Clique aqui](https://wiki.seeedstudio.com/pt-br/x1_get_started_for_meshtastic/#etapa-2-apagar-flash) para apagar a memória flash. 

 ### Restauração de fábrica
Se quiser restaurar as configurações padrão, você pode fazer uma restauração de fábrica. Há dois métodos para fazer isso.

- [Clique aqui](https://wiki.seeedstudio.com/pt-br/x1_get_started_for_meshtastic/#etapa-2-apagar-flash) para apagar a memória flash do dispositivo e, em seguida, gravar novamente o firmware mais recente.

- Clique no botão `Factory Reset` no aplicativo. O dispositivo reiniciará automaticamente com a configuração de fábrica. 
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Factory.png" alt="pir" width={400} height="auto" /></p>

### Falha na mensagem direta

#### Redefinição do NodeDB

O NodeDB é o banco de dados local que armazena informações sobre os nós descobertos na rede mesh atual. Se você não conseguir se comunicar com um determinado nó, talvez o NodeDB tenha armazenado informações desatualizadas sobre ele. Será necessário atualizá-las.

Abra o aplicativo e conecte-se ao dispositivo desejado. Acesse **Settings**->**Device**->**Device Config**->**Reset NodeDB**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDB3.png" alt="Device entry in Settings" width={300} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDB4.png" alt="Reset NodeDB button in Device Config" width={300} height="auto" /></p>

#### Troca de informações do usuário

Cada nó envia periodicamente suas próprias informações, permitindo que outros nós da rede mesh o "vejam" e o "reconheçam". Dois nós precisam trocar suas informações entre si para poderem se comunicar. Se você não conseguir enviar ou receber mensagens privadas com outro nó da lista, poderá solicitar manualmente que eles troquem informações no aplicativo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/USERINFO.png" alt="Device entry in Settings" width={300} height="auto" /></p>

#### Gerar novamente a chave privada

Cada nó mantém sua chave privada para si e nunca a compartilha. Para se comunicarem de forma privada, dois nós trocam suas chaves públicas pela rede mesh. Se um nó continuar falhando na transmissão de mensagens privadas, tente gerar novamente sua chave privada — isso substitui seu par de chaves, portanto os outros nós precisam sincronizar novamente com sua nova chave pública.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/RenerateKey.png" alt="Device entry in Settings" width={600} height="auto" /></p>

Reinicie o dispositivo com problema para que a configuração entre em vigor.

:::note
Após gerar novamente a chave, os outros dispositivos precisam se reconectar ao nó. Portanto, é melhor excluir o nó da lista de nós dos outros dispositivos.
:::

### Qualidade do sinal

  - **SNR** reflete a qualidade do enlace de comunicação. Um dispositivo normal geralmente opera acima de -7 dB. Um dispositivo com SNR inferior a -10 dB apresenta desempenho ruim.

  - **RSSI** é determinado conjuntamente pelo dispositivo e pelo ambiente ao seu redor. Um dispositivo normal geralmente opera acima de -110 dBm. Um dispositivo com RSSI inferior a -115 dBm é considerado de baixo desempenho. 

      Para obter a melhor qualidade de sinal, use o dispositivo em uma área aberta, sem obstruções e com o mínimo de interferência.

### Mapeamento da bateria

```bash
#define OCV_ARRAY 4290, 4118, 4002, 3889, 3798, 3728, 3677, 3643, 3594, 3500, 3100
```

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
