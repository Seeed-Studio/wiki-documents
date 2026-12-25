---
description: Meshtastic baseado no kit XIAO ESP32S3 e Wio-SX1262
title: Primeiros passos com o kit XIAO ESP32-S3 e Wio-SX1262
image: https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/2.png
slug: /xiao_esp32s3_&_wio_SX1262_kit_for_meshtastic
sidebar_position: 1
last_update:
  date: 12/01/2026
  author: Advent Jiang
createdAt: '2024-10-09'
updatedAt: '2026-09-18'
url: https://wiki.seeedstudio.com/pt-br/xiao_esp32s3_&_wio_SX1262_kit_for_meshtastic/
---


[Meshtastic®](https://meshtastic.org/) é uma rede mesh descentralizada, de código aberto e independente de infraestrutura, criada para funcionar em dispositivos acessíveis e de baixo consumo. A Seeed Studio oferece uma ampla variedade de dispositivos Meshtastic prontos para uso por entusiastas e usuários industriais. O kit XIAO ESP32S3 e Wio-SX1262 é uma solução flexível para desenvolvedores e makers do Meshtastic.
<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Wio-SX1262-with-XIAO-ESP32S3-p-5982.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora </font></span></strong>
    </a>
</div>

## Visão geral

![imagem principal](https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/xiao_esp32s3_sx1262_kit_hero.jpg)

### Características

- Microcontrolador versátil: ESP32-S3R8 Xtensa LX7 de dois núcleos de até 240 MHz, 8 MB de Flash + 8 MB de PSRAM; Wi-Fi de 2,4 GHz + BLE 5.0; Arduino / MicroPython.
- LoRa potente: Semtech SX1262, 862–930 MHz, conectado via B2B (SPI).
- Conectividade sem fio dupla: Wi-Fi + BLE + LoRa.
- Compacto: formato XIAO, dimensões de 21 × 17,8 mm.
- Alimentação: USB-C de 5 V; gerenciamento integrado de carregamento de bateria de íons de lítio de 3,7 V.

### Especificações

| Item | Valor |
| ---- | ---- |
| MCU | ESP32-S3R8, Xtensa LX7 de dois núcleos, até 240 MHz |
| LoRa | Semtech SX1262, 862–930 MHz |
| Conectividade sem fio | Wi-Fi de 2,4 GHz + Bluetooth 5.0 |
| Interface | ESP32-S3: UART/I2C/SPI/GPIO + B2B; Wio-SX1262: SPI |
| Alimentação | Tipo C de 5 V; BAT de íons de lítio com tensão nominal de 3,7 V (4,2 V com carga completa); para a corrente de carregamento, consulte a [wiki do XIAO ESP32-S3](https://wiki.seeedstudio.com/pt-br/xiao_esp32s3_getting_started/) |
| Temperatura de operação | -20 °C ~ 65 °C |
| Dimensões | 21 × 17,8 mm (formato XIAO) |

### Pinagem

Consulte a [pinagem interativa](https://www.seeedstudio.com/xiao-series-page/playground/pinout/), o mapa de pinos B2B em "Conexão ao SX-1262" e a folha de pinagem em Recursos.

## Gravar o firmware

:::note
Se você comprou o kit XIAO ESP32S3 e Wio-SX1262 antes de **24 de outubro de 2024**, grave o firmware no dispositivo seguindo este tutorial passo a passo. Os kits comprados em 24 de outubro de 2024 ou depois dessa data são enviados com o firmware Meshtastic pré-instalado e funcionam imediatamente. Atualizações OTA (sem fio) não são compatíveis com este kit. Atualize o firmware pelo Meshtastic Web Flasher ou por gravação serial.
:::

**Passo 1**: Primeiro, abra um navegador e acesse https://flasher.meshtastic.org/#. É necessário usar o navegador Chrome ou Edge.

**Passo 2**: Em seguida, use um cabo USB adequado para conectar o dispositivo ao PC. Se o dispositivo não for detectado, desconecte o cabo USB, **mantenha o botão BOOT pressionado** e reconecte o cabo USB enquanto mantém BOOT pressionado.

**Passo 3**: Siga as instruções abaixo para realizar as operações de gravação. Selecione "**Seeed Xiao ESP32-S3**" em Device, a versão **mais recente** em Firmware e clique em "**Flash**". Não se esqueça de marcar "**Full Erase and Install**" se quiser substituir o firmware anterior.

:::caution
"Full Erase and Install" apaga todas as configurações do nó (canais, chaves e região). Exporte sua configuração primeiro se quiser mantê-la; use a limpeza completa apenas para uma instalação limpa ou para solucionar problemas.
:::

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/flashfirmware1.gif" style={{width:700, height:'auto'}}/></div>

## Visão geral do software

O Meshtastic oferece softwares para várias plataformas, incluindo aplicativos para Android e Apple e um cliente web. Também oferece uma CLI Python, uma versão nativa para Linux e métodos de integração para desenvolvedores.

Para informações específicas, consulte [o site oficial do Meshtastic](https://meshtastic.org/docs/software/).

- [Aplicativo para Android](https://meshtastic.org/docs/category/android-app/): O aplicativo para Android está disponível no repositório F-Droid e na Google Play Store. Ele permite conectar seu celular Android ao dispositivo Meshtastic via Bluetooth, Wi-Fi (se estiverem na mesma rede) ou USB On-The-Go (OTG).
- [Aplicativo para Apple](https://meshtastic.org/docs/category/apple-apps/): Está disponível na App Store. Por padrão, o aplicativo Meshtastic para iOS oferece suporte ao uso do Apple Maps nativo em modo offline.
- [Cliente web](https://meshtastic.org/docs/software/web-client/): O Meshtastic Web é um cliente Meshtastic executado diretamente no navegador.
- [CLI Python](https://meshtastic.org/docs/software/python/cli/): O pacote pip do Python instala um executável de linha de comando chamado "meshtastic", que exibe os pacotes enviados pela rede em JSON e permite visualizar informações de depuração serial dos dispositivos Meshtastic.
- [Versão nativa para Linux](https://meshtastic.org/docs/software/linux-native/): O software do dispositivo também pode ser executado em uma máquina Linux nativa graças ao framework Portduino.
- [Integrações do Meshtastic](https://meshtastic.org/docs/software/integrations/): O ecossistema Meshtastic é altamente extensível e permite a integração fácil com diversos produtos e projetos de software existentes.

## Conexão do dispositivo

Antes de usar o Meshtastic, é necessário conectar o dispositivo. Há dois métodos de conexão. O primeiro é usar uma placa de expansão, e as informações correspondentes serão exibidas na tela. Em seguida, a configuração pode ser realizada na plataforma correspondente de acordo com as informações exibidas. O segundo é conectar o XIAO ao módulo Wio-SX1262 e usar uma ferramenta de porta serial para obter o ID e a senha do nó.

### Conectar via Bluetooth (sem placa de expansão)

**Passo 1**: Alimente o dispositivo via USB ou com uma bateria.

**Passo 2**: Abra o aplicativo Meshtastic e toque em "+" para procurar dispositivos próximos.

**Passo 3**: Selecione o dispositivo chamado Meshtastic_xxxx (os últimos 4 dígitos de nodenum).

**Passo 4**: Insira o PIN de pareamento Bluetooth (padrão: 123456).

**Passo 5**: Defina a região LoRa; o dispositivo reinicia e entra na rede mesh.

### Definir a região LoRa

|**Código da região**|**Faixa de frequência (MHz)**|**Ciclo de trabalho (%)**|**Limite de potência (dBm)**|
| :-: | :-: | :-: | :-: |
|US|902.0–928.0|100|30|
|EU_868|869.4–869.65|10|27|

Consulte [Região LoRa por país](https://meshtastic.org/docs/configuration/region-by-country/) para obter uma lista mais completa.

:::note
EU_868 obedece a um ciclo de trabalho de 10% por hora (em uma janela móvel de 1 hora); o dispositivo para de transmitir quando esse limite é atingido.
:::

### Conexão à bateria

O XIAO ESP32S3 possui um chip integrado de gerenciamento de energia que permite alimentá-lo de forma independente usando uma bateria ou carregar a bateria pela porta USB do XIAO ESP32S3.

Se quiser conectar uma bateria ao XIAO, recomendamos adquirir uma bateria recarregável de `3.7V lithium` de qualidade, com `protection circuit`. Ao soldar a bateria, tenha cuidado para distinguir os terminais positivo e negativo. O terminal negativo da alimentação deve ficar no lado mais próximo da porta USB, e o terminal positivo deve ficar no lado mais distante da porta USB.

:::note
O XIAO ESP32-S3 não possui GPIO na linha de monitoramento da bateria, portanto o Meshtastic não consegue medir a tensão ou o nível da bateria neste kit. Quando conectado via USB, ele informa "Plugged in"; com bateria, o nível pode ser desconhecido ou impreciso. (O kit nRF52840 consegue ler a tensão da bateria.)
:::



<div class="table-center">
<iframe width="730" height="420" src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/Xiao%20Esp32S3%20Battery%20Connection.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>


### Conexão à placa de expansão

Após gravar o firmware e baixar o aplicativo Meshtastic, a placa de expansão é uma boa ferramenta para conexão e aplicações adicionais, como adicionar facilmente sensores e módulos Grove.

**Passo 1**: Certifique-se de que o dispositivo a ser conectado esteja ligado e detectável. Abra também o aplicativo Meshtastic no celular.

**Passo 2**: No aplicativo Meshtastic, há um ícone "+" no canto inferior direito. Toque nele para iniciar a busca por dispositivos próximos disponíveis para conexão. Em seguida, selecione o ID do dispositivo correspondente exibido na tela OLED.

**Passo 3**: Após selecionar o dispositivo correto, insira o código exibido na tela OLED. Pressione o botão para alternar a tela.

**Funções do botão:**

- Pressione uma vez para alternar a tela.
- Pressione duas vezes para transmitir.
- Pressione três vezes para alternar o modo GPS.

**Passo 4**: Defina a região LoRa; em seguida, o dispositivo será reiniciado.

**Passo 5**: Após a reinicialização, o status do dispositivo pode ser verificado no aplicativo Meshtastic e na tela OLED.

<div class="video-container">
<iframe class="youtube-video-r" src="https://www.youtube.com/embed/dzqx32lBJso" title="Configuring Wio-SX1262 with XIAO ESP32S3 kit as Meshtastic device" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### Ferramenta de porta serial

Selecione uma ferramenta de depuração de porta serial de sua preferência. O exemplo abaixo usa o Comtool no macOS; qualquer terminal serial funciona. Selecione a conexão **serial**, escolha **a porta correspondente**, configure a taxa de transmissão para **115200** e ative **RTS e DTR**. Abra a conexão para visualizar os dados de conexão.
Procure por "**nodenum**" para encontrar o ID do nó correspondente. O **PIN de pareamento Bluetooth padrão é 123456**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/11.png" style={{width:700, height:'auto'}}/></div>

:::tip
Os últimos quatro dígitos de nodenum são o ID numérico do dispositivo detectado pelo aplicativo Meshtastic. Por exemplo, "nodenum 0x9e20d02c" corresponde a "Meshtastic_d02c" no Meshtastic.
:::


### Conexão ao SX-1262

O SX-1262 pode ser conectado ao Xiao ESP32-S3 pela interface B2B. O SX-1262 usa SPI para se comunicar com o Xiao ESP32-S3.

O diagrama a seguir mostra o mapeamento dos pinos B2B entre o XIAO ESP32S3 e o Wio-SX1262.

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/img/ESP32-S3B2B%E5%BA%A7%E5%AD%90%E5%BC%95%E8%84%9A%E5%9B%BE.png" style={{width:700, height:'auto'}} alt="B2B pin mapping between XIAO ESP32S3 and Wio-SX1262"/>
</div>

Conecte a antena LoRa IPEX FPC incluída ao conector IPEX do Wio-SX1262 antes do primeiro uso. Não transmita sem uma antena conectada.

:::warning
O Wio-SX1262 compatível com ESP32-S3 é vendido apenas neste kit. O [Wio-SX1262 para XIAO](https://www.seeedstudio.com/Wio-SX1262-for-XIAO-p-6379.html), vendido separadamente, usa a configuração de pinos do nRF52840 e não é compatível com o firmware Meshtastic/MeshCore para ESP32-S3.
:::
## Comunicação com o Wio Tracker T1000-E

**Passo 1**. Conecte o Wio Tracker T1000-E seguindo a [wiki](https://wiki.seeedstudio.com/pt-br/sensecap_t1000_e/#começar-1).

**Passo 2**. Certifique-se de que a configuração a seguir seja igual à configuração do XIAO ESP32S3 para Meshtastic.

1. Ativação e configuração dos dispositivos

- Certifique-se de que ambos os dispositivos estejam ligados e funcionando normalmente.
- A função de comunicação sem fio dos dispositivos (como Bluetooth, LoRa etc.) deve estar ativada. Verifique as configurações relevantes para garantir que ela não esteja desativada ou restrita acidentalmente.

2. Distância e intensidade do sinal

- A distância entre os dois dispositivos não pode ser muito grande. Com a antena IPEX de 2 dBi incluída, o alcance típico do LoRa é de 2 a 5 km em áreas abertas e com linha de visada. O alcance real varia conforme o ambiente, o posicionamento da antena e as configurações de rádio.

3. Configurações de rede

- Certifique-se de que os dispositivos estejam no mesmo modo de rede ou com a mesma configuração de canal. Defina facilmente os mesmos valores de 'lora region' e 'Modem preset' usando o aplicativo Meshtastic.
- Mesmo canal: ambos os dispositivos devem compartilhar o mesmo canal (o LongFast padrão ou um nome de canal e uma PSK idênticos).

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/12.png" style={{width:350, height:'auto'}}/></div>

**Passo 3**. Comunique-se com o Wio Tracker T1000-E

Após a conexão, você pode começar a enviar e receber mensagens pela rede Meshtastic. As mensagens podem ser de texto ou oferecer recursos adicionais, dependendo das capacidades dos dispositivos e do aplicativo. Você também pode monitorar a atividade da rede e ver quais dispositivos estão conectados e ativos no momento.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/3.gif" style={{width:350, height:'auto'}}/></div>

<div class="video-container">
<iframe class="youtube-video-r" src="https://www.youtube.com/embed/vJN_4A8s4z0" title="Configuring Wio-SX1262 with XIAO ESP32S3 kit as Meshtastic device" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

## Conexão de sensores

No aplicativo Meshtastic, o kit Wio-SX1262 com XIAO ESP32S3 é capaz de oferecer suporte a uma ampla variedade de sensores. Quando usado com a placa de expansão XIAO, ele pode oferecer suporte a vários sensores Grove; consulte [aqui](https://github.com/meshtastic/firmware/blob/3f1c86f9535279fd17eaaab6e10a06f09915b7e4/src/detect/ScanI2C.h#L10). Além disso, quando combinado com o módulo adicional GNSS, ele forma um dos menores módulos Meshtastic com funcionalidade GPS.

### Sensor de temperatura e umidade

<div class="table-center">
  <table align="center">
    <tr>
      <th>Sensor de temperatura e umidade DHT20</th>
    </tr>
    <tr>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Grove-Temperature-Humidity-Sensor/Tem-humidity-sensor1.jpg" style={{width:250, height:'auto'}}/></div></td>
    </tr>
    <tr>
      <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-V2-0-DHT20-p-4967.html" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
        </a>
      </div></td>
    </tr>
  </table>
</div>

**Passo 1**: Conecte o sensor Grove DHT20 à placa de expansão XIAO

**Passo 2**: No aplicativo Meshtastic, abra Module Configuration → Telemetry e ative Environment Metrics. O Grove DHT20 (compatível com AHT20, endereço I²C 0x38) é detectado automaticamente na inicialização.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/13.PNG" style={{width:350, height:'auto'}}/></div>

### Sensor GNSS (L76K)

O [módulo GNSS L76K para XIAO](https://www.seeedstudio.com/L76K-GNSS-Module-for-Seeed-Studio-XIAO-p-5864.html) adiciona posicionamento por GPS / BeiDou / GLONASS / QZSS.

![pilha](https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/xiao_esp32s3_sx1262_l76k_stack.jpg)

**Preparação do hardware**

1. Solde os conectores fêmea no módulo L76K (caso ainda não estejam soldados).
2. Conecte a antena GNSS ativa incluída ao conector U.FL do L76K.
3. Empilhe o L76K com o kit XIAO ESP32-S3 + Wio-SX1262, alinhando o pino 1 e a orientação USB.

:::caution
Preste atenção especial à orientação de instalação. NÃO conecte o L76K ao contrário, pois isso provavelmente queimará o módulo ou o XIAO.
:::

**Ativar o GPS**

4. No aplicativo ou cliente web Meshtastic: Device configuration → Position → defina GPS Mode = ENABLED (opcionalmente, defina Update Interval).

![posição](https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/meshtastic_webclient_position_gps_enabled.jpg)

**Verificar a posição**

5. Coloque o dispositivo ao ar livre ou perto de uma janela com visão desobstruída do céu; aguarde cerca de 30 s para uma inicialização a frio; mantenha a antena de cerâmica voltada para cima.
6. Verifique a posição informada no aplicativo ou cliente web (Nodes → nó → Position, ou a visualização Map).

![nó](https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/meshtastic_webclient_node_details.jpg)

![nós](https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/meshtastic_webclient_nodes_list.jpg)

![mapa](https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/meshtastic_webclient_map_position.jpg)

:::note
No kit ESP32-S3, o L76K usa UART (RX GPIO44 / TX GPIO43).
:::

## Configuração inicial

:::note
Para mais detalhes, consulte [Meshtastic](https://meshtastic.org/docs).
:::

### Configuração de rádio

Há várias seções de configuração no firmware Meshtastic, divididas para que possam ser enviadas como pequenas mensagens administrativas pela rede mesh.

| Nome | Descrição |
| ---- | ---- |
| [Bluetooth](https://meshtastic.org/docs/configuration/radio/bluetooth/) | As opções de configuração do Bluetooth são: ativado, modo de pareamento e PIN fixo. |
| [Canais](https://meshtastic.org/docs/configuration/radio/channels/) | As opções de configuração dos canais são: índice, função e configurações. |
| [Dispositivo](https://meshtastic.org/docs/configuration/radio/device/) | As opções de configuração do dispositivo são: função do dispositivo, saída serial, registro de depuração e restauração de fábrica. |
| [Tela](https://meshtastic.org/docs/configuration/radio/display/) | As opções de configuração da tela são: duração da tela ligada, intervalo do carrossel automático, apontar sempre para o norte e formato do GPS. |
| [LoRa](https://meshtastic.org/docs/configuration/radio/lora/) | As opções de configuração do LoRa são: região, predefinição do modem, máximo de saltos, potência de transmissão, largura de banda, fator de espalhamento, taxa de codificação, deslocamento de frequência, transmissão desativada e lista de entradas a ignorar. |
| [Rede](https://meshtastic.org/docs/configuration/radio/network/) | As opções de configuração de rede são: Wi-Fi ativado, SSID do Wi-Fi, PSK do Wi-Fi, modo Wi-Fi e servidor NTP. |
| [Posição](https://meshtastic.org/docs/configuration/radio/position/) | As opções de configuração de posição são: GPS ativado, intervalo de atualização do GPS, tempo de tentativa do GPS, posição fixa, transmissão inteligente, intervalo de transmissão e sinalizadores do pacote de posição. |
| [Energia](https://meshtastic.org/docs/configuration/radio/power/) | As opções de configuração de energia são: corrente de carga, economia de energia, desligamento após perda de energia, substituição do multiplicador ADC, intervalo de espera do Bluetooth, intervalo de suspensão leve e intervalo mínimo de ativação. |
| [Usuário](https://meshtastic.org/docs/configuration/radio/user/) | As opções de configuração do usuário são: nome longo, nome curto e possui licença. |

### Configuração de módulos

Os módulos estão incluídos no firmware e permitem que os usuários ampliem a funcionalidade da rede mesh ou do dispositivo.

| Nome | Descrição |
| ---- | ---- |
| [Iluminação ambiente](https://meshtastic.org/docs/configuration/module/ambient-lighting/) | Ajusta o brilho dos LEDs RGB I2C NCP5623. |
| [Áudio](https://meshtastic.org/docs/configuration/module/audio/) | Ativa o suporte a comunicações de voz Codec2 em determinados dispositivos. |
| [Mensagem predefinida](https://meshtastic.org/docs/configuration/module/canned-message/) | Define várias mensagens predefinidas para envio direto do dispositivo usando um dispositivo de entrada, como um codificador rotativo. |
| [Sensor de detecção](https://meshtastic.org/docs/configuration/module/detection-sensor/) | Configura um pino GPIO para monitorar o estado alto ou baixo especificado e enviar alertas de texto. |
| [Notificação externa](https://meshtastic.org/docs/configuration/module/external-notification/) | As mensagens recebidas podem alertá-lo usando circuitos conectados ao dispositivo (LEDs, campainhas etc.). |
| [MQTT](https://meshtastic.org/docs/configuration/module/mqtt/) | Encaminha pacotes para um servidor MQTT. Isso permite que usuários da rede mesh local se comuniquem com usuários de outra rede mesh pela internet. |
| [Informações de vizinhos](https://meshtastic.org/docs/configuration/module/neighbor-info/)| Envia à rede mesh informações sobre vizinhos a 0 saltos. |
| [Paxcounter](https://meshtastic.org/docs/configuration/module/paxcounter/) | Conta o número de dispositivos BLE e Wi-Fi que passam por um nó. |
| [Teste de alcance](https://meshtastic.org/docs/configuration/module/range-test/) | Envia mensagens com localização GPS em intervalos regulares para testar a distância de comunicação dos dispositivos. Requer pelo menos um dispositivo configurado como transmissor e outro como receptor. Os receptores registrarão todas as mensagens recebidas em um arquivo CSV. |
| [Hardware remoto](https://meshtastic.org/docs/configuration/module/remote-hardware/) | Define e lê remotamente o estado de um GPIO pela rede mesh. |
| [Módulo serial](https://meshtastic.org/docs/configuration/module/serial/) | Envia mensagens pela rede mesh por meio do envio de cadeias de caracteres por uma porta serial. |
| [Armazenar e encaminhar](https://meshtastic.org/docs/configuration/module/store-and-forward-module/) | Armazena mensagens em um dispositivo para entrega após os clientes desconectados voltarem à rede mesh. |
| [Telemetria](https://meshtastic.org/docs/configuration/module/telemetry/) | Conecta sensores ao dispositivo e transmite leituras à rede mesh em intervalos regulares. |
| [Rastreamento de rota](https://meshtastic.org/docs/configuration/module/traceroute/) | Rastreia quais nós são usados para encaminhar uma mensagem até determinado destino. |
## Perguntas frequentes e solução de problemas

### Dispositivo não detectado / não é possível entrar no modo de gravação?

ESP32-S3: desconecte o USB, mantenha BOOT pressionado e conecte-o novamente. nRF52840: pressione RST duas vezes para montar a unidade UF2 XIAO-xxx.

### O Bluetooth não emparelha / solicita um PIN?

O PIN de emparelhamento padrão é 123456; verifique se o BLE está ativado, esqueça o dispositivo e emparelhe-o novamente.

### Sem sinal de GPS / posição ausente?

Confirme se a antena GNSS está conectada e se o módulo não está encaixado ao contrário; defina GPS Mode = ENABLED; vá para um local aberto com visão do céu; aguarde cerca de 30 s para a inicialização a frio.

### A bateria mostra "Plugged in" ou um nível incorreto?

Quando conectado via USB, o aplicativo exibe "Plugged in". O ESP32-S3 não possui ADC para a bateria, portanto o nível da bateria é desconhecido ou impreciso; o kit nRF52840 pode ler a tensão da bateria.

### O dispositivo não transmite / não consegue alcançar outros dispositivos?

Primeiro, defina a região LoRa; use o mesmo canal e a mesma predefinição de modem dos outros dispositivos; mantenha a antena LoRa conectada.

### Por que as mensagens chegam em apenas uma direção?

Se você recebe regularmente mensagens de outro nó, mas suas respostas raramente chegam até ele, pode haver um **enlace assimétrico**. Por exemplo, um nó de alta potência pode alcançá-lo mesmo quando sua resposta é fraca demais para ele captar. A interferência perto desse nó também pode mascarar sua resposta. Uma única mensagem perdida, por si só, não indica uma falha de hardware.

1. Verifique se os dois rádios usam a mesma região, a mesma predefinição do modem e o mesmo slot de frequência. Para um teste de canal, faça corresponder o nome e a chave do canal.
2. Em uma área aberta e a curta distância, revezem-se no envio de algumas mensagens numeradas nesse canal. Verifique quais números realmente chegaram a cada extremidade. Uma confirmação de transmissão pode significar apenas que outro nó retransmitiu a mensagem.
3. Repita o teste na distância original. Se apenas uma direção se tornar pouco confiável, eleve as antenas ou afaste o nó receptor de transmissores próximos e tente novamente.

### Configurações ou canais desapareceram após a gravação?

"Full Erase and Install" apaga toda a configuração do nó; exporte-a antes da gravação e importe-a novamente depois.

### Como atualizar o firmware?

ESP32-S3: Web Flasher / conexão serial (sem OTA). nRF52840: arrastar e soltar o arquivo UF2 / Web Flasher; para recuperar um dispositivo que não inicializa, pressione RST duas vezes e arraste um novo arquivo .uf2.

## Recursos
- **[PDF]**[Diagrama esquemático do SX1262 compatível com Xiao ESP32-S3](https://files.seeedstudio.com/products/SenseCAP/Wio_SX1262/Schematic_Diagram_Wio-SX1262_for_XIAO.pdf)
- **[PDF]**[Folha de dados do módulo Wio-SX1262](https://files.seeedstudio.com/products/SenseCAP/Wio_SX1262/Wio-SX1262_Module_Datasheet.pdf)
- **[RAR]**[Arquivo 3D do Wio-SX1262 para XIAO](https://files.seeedstudio.com/products/SenseCAP/Wio_SX1262/Wio-SX1262_for_XIAO_3D_file.rar)
- **[PDF]** [Esquema do Seeed Studio XIAO ESP32S3](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_SCH_v1.2.pdf)
- [Biblioteca KiCad do kit XIAO ESP32S3](https://github.com/Seeed-Studio/OPL_Kicad_Library/tree/master/Seeed%20Studio%20Wio%20SX1262%20for%20XIAO%20ESP32S3)
- **[STEP]** [Modelo 3D do Seeed Studio XIAO ESP32S3](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/seeed-studio-xiao-esp32s3-3d_model.zip)
- **[ZIP]** [Bibliotecas Eagle do Seeed Studio XIAO ESP32S3](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_v1.1_SCH&PCB_230327.zip)
- **[DXF]** [Dimensões do Seeed Studio XIAO ESP32S3 em DXF](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_v1.1_Dimensioning.dxf)
- **[LBR]** [Footprint Eagle do Seeed Studio XIAO ESP32S3](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/Seeed-Studio-XIAO-ESP32S3-footprint-eagle.lbr)
- **[ZIP]** [Firmware de fábrica do Seeed Studio XIAO ESP32S3](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO-ESP32S3-firmware-20240814.zip)
- **[XLSX]** [Planilha de pinagem do Seeed Studio XIAO ESP32S3](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_Sense_Pinout.xlsx)
- 🔗 **[Kicad]** [Footprint do Seeed Studio XIAO ESP32S3](https://github.com/Seeed-Studio/OPL_Kicad_Library/tree/master/Seeed%20Studio%20XIAO%20Series%20Library)
- [Arquivo 3D da caixa](https://www.thingiverse.com/thing:6888371)
## Recursos do curso

<div align="middle"><img width="400" src="https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/cover.jpg" /></div>

- **[Ebook]** [XIAO: Grande potência, placa pequena — Dominando Arduino e TinyML](https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/)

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
