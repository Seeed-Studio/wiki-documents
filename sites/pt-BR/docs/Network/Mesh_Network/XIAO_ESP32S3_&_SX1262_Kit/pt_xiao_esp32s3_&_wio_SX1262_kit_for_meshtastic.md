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


[Meshtastic®](https://meshtastic.org/) é uma rede mesh descentralizada, de código aberto e independente de infraestrutura, criada para funcionar em dispositivos acessíveis e de baixo consumo de energia. A Seeed Studio oferece uma ampla variedade de dispositivos Meshtastic prontos para uso por entusiastas e usuários industriais. O kit XIAO ESP32S3 e Wio-SX1262 é uma solução flexível para desenvolvedores e makers do Meshtastic.
<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Wio-SX1262-with-XIAO-ESP32S3-p-5982.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora </font></span></strong>
    </a>
</div>
## Gravar o firmware

:::note
Se você comprou o kit XIAO ESP32S3 e Wio-SX1262 antes de **24 de outubro de 2024**, grave o firmware no dispositivo seguindo este tutorial passo a passo. Atualizações OTA (sem fio) não são compatíveis com este kit. Atualize o firmware pelo Meshtastic Web Flasher ou por gravação serial.
:::

**Passo 1**: Primeiro, abra um navegador e acesse https://flasher.meshtastic.org/#. É necessário usar o navegador Chrome ou Edge.

**Passo 2**: Em seguida, use um cabo USB adequado para conectar o dispositivo ao PC. Talvez seja necessário desligá-lo e **manter o botão BOOT pressionado** enquanto conecta o cabo USB.

**Passo 3**: Siga as instruções abaixo para realizar as operações de gravação. Selecione "**Seeed Xiao ESP32-S3**" em Device, a versão **mais recente** em Firmware e clique em "**Flash**". Não se esqueça de marcar "**Full Erase and Install**" se quiser substituir o firmware anterior.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/flashfirmware1.gif" style={{width:700, height:'auto'}}/></div>

## Visão geral do software

O Meshtastic oferece softwares para várias plataformas, incluindo aplicativo para Android, aplicativo para Apple e cliente web. Também oferece CLI Python, Linux nativo e métodos de integração para desenvolvedores.

Para informações específicas, consulte [o site oficial do Meshtastic](https://meshtastic.org/docs/software/).

- [Aplicativo para Android](https://meshtastic.org/docs/category/android-app/): O aplicativo para Android está disponível no repositório F-Droid e na Google Play Store. Ele permite conectar seu telefone Android ao dispositivo Meshtastic via Bluetooth, Wi-Fi (se estiverem na mesma rede) ou USB On-The-Go (OTG).
- [Aplicativo para Apple](https://meshtastic.org/docs/category/apple-apps/): Está disponível na App Store. Por padrão, o aplicativo Meshtastic para iOS oferece suporte ao uso do Apple Maps nativo offline.
- [Cliente web](https://meshtastic.org/docs/software/web-client/): O Meshtastic Web é um cliente Meshtastic executado diretamente no navegador.
- [CLI Python](https://meshtastic.org/docs/software/python/cli/): O pacote pip do Python instala um executável de linha de comando "meshtastic", que exibe os pacotes enviados pela rede como JSON e permite visualizar informações de depuração serial dos dispositivos Meshtastic.
- [Linux nativo](https://meshtastic.org/docs/software/linux-native/): O software do dispositivo também pode ser executado em uma máquina Linux nativa graças ao framework Portduino.
- [Integrações Meshtastic](https://meshtastic.org/docs/software/integrations/): O ecossistema Meshtastic é altamente extensível e permite a integração fácil com diversos produtos e projetos de software existentes.

## Conexão do dispositivo

Antes de usar o Meshtastic, é necessário conectar o dispositivo. Há dois métodos de conexão. O primeiro é usar uma placa de expansão, que exibirá as informações correspondentes na tela. Em seguida, a configuração pode ser realizada na plataforma correspondente de acordo com as informações exibidas. O segundo é conectar o XIAO ao módulo Wio-SX1262 e usar uma ferramenta de porta serial para obter o ID e a senha do nó.

### Conexão à bateria

O XIAO ESP32S3 possui um chip integrado de gerenciamento de energia que permite alimentá-lo de forma independente usando uma bateria ou carregar a bateria pela porta USB do XIAO ESP32S3.

Se quiser conectar uma bateria ao XIAO, recomendamos adquirir uma bateria recarregável de `3.7V lithium` de qualidade, com `protection circuit`. Ao soldar a bateria, tenha cuidado para distinguir os terminais positivo e negativo. O terminal negativo da alimentação deve ficar no lado mais próximo da porta USB, e o terminal positivo, no lado mais distante da porta USB.



<div class="table-center">
<iframe width="730" height="420" src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/Xiao%20Esp32S3%20Battery%20Connection.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>


### Conexão à placa de expansão

Após gravar o firmware e baixar o aplicativo Meshtastic, a placa de expansão é uma boa opção para conexão e aplicações adicionais, como adicionar facilmente sensores e módulos Grove.

**Passo 1**: Certifique-se de que o dispositivo a ser conectado esteja ligado e detectável. Abra o aplicativo Meshtastic no celular.

**Passo 2**: No aplicativo Meshtastic, há um ícone "+" no canto inferior direito. Toque nele para que o aplicativo comece a procurar dispositivos próximos disponíveis para conexão. Em seguida, selecione o ID do dispositivo correspondente exibido na tela OLED.

**Passo 3**: Após selecionar o dispositivo correto, insira o código exibido na tela OLED. Pressione o botão para alternar a tela.

**Funções do botão:**

- Pressione uma vez para alternar a tela.
- Pressione duas vezes para transmitir.
- Pressione três vezes para alternar o modo GPS.

**Passo 4**: Defina a região LoRa e o dispositivo será reiniciado.

**Passo 5**: Após a reinicialização, o status do dispositivo pode ser verificado no aplicativo Meshtastic e na tela OLED.

<div class="video-container">
<iframe class="youtube-video-r" src="https://www.youtube.com/embed/dzqx32lBJso" title="Configuring Wio-SX1262 with XIAO ESP32S3 kit as Meshtastic device" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### Ferramenta de porta serial

Escolha uma ferramenta de depuração de porta serial de sua preferência. A seguir, usaremos o Comtool no Mac como exemplo. Selecione a conexão **serial**, escolha **a porta correspondente**, configure a taxa de transmissão para **115200** e ative **RTS e DTR**. Abra a conexão para visualizar os dados de conexão.
Pesquise por "**nodenum**" para encontrar o ID do nó correspondente. A **senha padrão é 123456**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/11.png" style={{width:700, height:'auto'}}/></div>

:::tip
Os últimos quatro dígitos de nodenum são o ID do dispositivo detectado pelo aplicativo Meshtastic. Por exemplo, "nodenum 0x9e20d02c" corresponde a "Meshtastic_d02c" no Meshtastic.
:::


### Conexão ao SX-1262

O SX-1262 pode ser conectado ao Xiao ESP32-S3 pela interface B2B. O SX-1262 usa SPI para se comunicar com o Xiao ESP32-S3.

O diagrama a seguir mostra o mapeamento dos pinos B2B entre o XIAO ESP32S3 e o Wio-SX1262.

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/img/ESP32-S3B2B%E5%BA%A7%E5%AD%90%E5%BC%95%E8%84%9A%E5%9B%BE.png" style={{width:700, height:'auto'}} alt="B2B pin mapping between XIAO ESP32S3 and Wio-SX1262"/>
</div>
:::warning
O SX-1262 compatível só pode ser adquirido como parte do kit.
:::
## Comunicação com o Wio Tracker T1000-E

**Passo 1**. Conecte o Wio Tracker T1000-E seguindo a [wiki](https://wiki.seeedstudio.com/pt-br/sensecap_t1000_e/#primeiros-passos-1).

**Passo 2**. Certifique-se de que as configurações a seguir sejam iguais às do XIAO ESP32S3 para Meshtastic.

1. Ativação e configuração dos dispositivos

- Certifique-se de que ambos os dispositivos estejam ligados e funcionando normalmente.
- A função de comunicação sem fio dos dispositivos, como Bluetooth, LoRa etc., deve estar ativada. Verifique as configurações relevantes para garantir que ela não esteja desativada ou restrita acidentalmente.

2. Distância e intensidade do sinal

- A distância entre os dois dispositivos não pode ser excessiva. Após testes iniciais, a distância de comunicação do XIAO ESP32S3 para Meshtastic com antena IPEX de 2 dBi é superior a 2,5 km. Em geral, em um ambiente mais aberto, pode ultrapassar 20 km.

3. Configurações de rede

- Certifique-se de que os dispositivos estejam no mesmo modo de rede ou com a mesma configuração de canal. Defina facilmente os mesmos valores de 'lora region' e 'Modem preset' usando o aplicativo Meshtastic.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/12.png" style={{width:350, height:'auto'}}/></div>

**Passo 3**. Comunique-se com o Wio Tracker T1000-E

Após a conexão, você pode começar a enviar e receber mensagens pela rede Meshtastic. As mensagens podem ser de texto ou oferecer recursos adicionais, dependendo das capacidades dos dispositivos e do aplicativo. Você também pode monitorar a atividade da rede e ver quais dispositivos estão conectados e ativos no momento.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/3.gif" style={{width:350, height:'auto'}}/></div>

<div class="video-container">
<iframe class="youtube-video-r" src="https://www.youtube.com/embed/vJN_4A8s4z0" title="Configuring Wio-SX1262 with XIAO ESP32S3 kit as Meshtastic device" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

## Conexão de sensores

Na aplicação Meshtastic, o kit Wio-SX1262 com XIAO esp32s3 é capaz de oferecer suporte a uma ampla variedade de sensores. Quando usado com a placa de expansão XIAO, ele pode oferecer suporte a diversos sensores Grove; consulte [aqui](https://github.com/meshtastic/firmware/blob/3f1c86f9535279fd17eaaab6e10a06f09915b7e4/src/detect/ScanI2C.h#L10). Além disso, quando combinado com o módulo adicional GNSS, ele forma o menor módulo do Meshtastic com funcionalidade GPS.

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

**Passo 1**: Conecte o sensor Grove DHT20 da placa de expansão XIAO

**Passo 2**: No aplicativo Meshtastic, abra Module Configuration → Telemetry e ative Environment Metrics. O Grove DHT20 (compatível com AHT20, endereço I²C 0x38) é detectado automaticamente na inicialização.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/13.PNG" style={{width:350, height:'auto'}}/></div>

### Sensor GNSS

<div class="table-center">
  <table align="center">
    <tr>
      <th>Módulo GNSS L76K para XIAO</th>
    </tr>
    <tr>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO-Expansion-Board/GPS_Module/L76K/1-L76K-GNSS-Module-for-Seeed-Studio-XIAO-45font.jpg" style={{width:250, height:'auto'}}/></div></td>
    </tr>
    <tr>
      <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/L76K-GNSS-Module-for-Seeed-Studio-XIAO-p-5864.html" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
        </a>
      </div></td>
    </tr>
  </table>
</div>

## Configuração inicial

:::note
Para mais detalhes, consulte [Meshtastic](https://meshtastic.org/docs).
:::

### Configuração do rádio

Há várias seções de configuração no firmware Meshtastic, separadas para que possam ser enviadas como pequenas mensagens administrativas pela rede mesh.

| Nome | Descrição |
| ---- | ---- |
| [Bluetooth](https://meshtastic.org/docs/configuration/radio/bluetooth/) | As opções de configuração do Bluetooth são: ativado, modo de pareamento e PIN fixo. |
| [Canais](https://meshtastic.org/docs/configuration/radio/channels/) | As opções de configuração dos canais são: índice, função e configurações. |
| [Dispositivo](https://meshtastic.org/docs/configuration/radio/device/) | As opções de configuração do dispositivo são: função do dispositivo, saída serial, registro de depuração e restauração de fábrica. |
| [Tela](https://meshtastic.org/docs/configuration/radio/display/) | As opções de configuração da tela são: duração da tela ligada, intervalo do carrossel automático, apontar sempre para o norte e formato do GPS. |
| [LoRa](https://meshtastic.org/docs/configuration/radio/lora/) | As opções de configuração do LoRa são: região, predefinição do modem, máximo de saltos, potência de transmissão, largura de banda, fator de espalhamento, taxa de codificação, deslocamento de frequência, transmissão desativada e lista de entradas a ignorar. |
| [Rede](https://meshtastic.org/docs/configuration/radio/network/) | As opções de configuração da rede são: Wi-Fi ativado, SSID do Wi-Fi, PSK do Wi-Fi, modo Wi-Fi e servidor NTP. |
| [Posição](https://meshtastic.org/docs/configuration/radio/position/) | As opções de configuração de posição são: GPS ativado, intervalo de atualização do GPS, tempo de tentativa do GPS, posição fixa, transmissão inteligente, intervalo de transmissão e sinalizadores do pacote de posição. |
| [Energia](https://meshtastic.org/docs/configuration/radio/power/) | As opções de configuração de energia são: corrente de carga, economia de energia, desligamento após perda de energia, substituição do multiplicador ADC, intervalo de espera do Bluetooth, intervalo de suspensão leve e intervalo mínimo de ativação. |
| [Usuário](https://meshtastic.org/docs/configuration/radio/user/) | As opções de configuração do usuário são: nome longo, nome curto e possui licença. |

### Configuração dos módulos

Os módulos estão incluídos no firmware e permitem que os usuários ampliem as funcionalidades da rede mesh ou do dispositivo.

| Nome | Descrição |
| ---- | ---- |
| [Iluminação ambiente](https://meshtastic.org/docs/configuration/module/ambient-lighting/) | Ajusta o brilho dos LEDs RGB I2C NCP5623. |
| [Áudio](https://meshtastic.org/docs/configuration/module/audio/) | Ativa o suporte a comunicações de voz Codec2 em determinados dispositivos. |
| [Mensagem predefinida](https://meshtastic.org/docs/configuration/module/canned-message/) | Define uma série de mensagens predefinidas para envio direto do dispositivo usando um dispositivo de entrada, como um codificador rotativo. |
| [Sensor de detecção](https://meshtastic.org/docs/configuration/module/detection-sensor/) | Configura um pino GPIO para monitorar o estado alto ou baixo especificado e enviar alertas de texto. |
| [Notificação externa](https://meshtastic.org/docs/configuration/module/external-notification/) | As mensagens recebidas podem gerar alertas usando circuitos conectados ao dispositivo (LEDs, buzzers etc.). |
| [MQTT](https://meshtastic.org/docs/configuration/module/mqtt/) | Encaminha pacotes para um servidor MQTT. Isso permite que usuários da rede mesh local se comuniquem com usuários de outra rede mesh pela internet. |
| [Informações dos vizinhos](https://meshtastic.org/docs/configuration/module/neighbor-info/)| Envia informações sobre vizinhos a 0 saltos para a rede mesh. |
| [Paxcounter](https://meshtastic.org/docs/configuration/module/paxcounter/) | Conta o número de dispositivos BLE e Wi-Fi que passam por um nó. |
| [Teste de alcance](https://meshtastic.org/docs/configuration/module/range-test/) | Envia mensagens com a localização GPS em intervalos regulares para testar a distância de comunicação entre os dispositivos. Requer pelo menos um dispositivo configurado como emissor e outro como receptor. Os receptores registram todas as mensagens recebidas em um arquivo CSV. |
| [Hardware remoto](https://meshtastic.org/docs/configuration/module/remote-hardware/) | Define e lê o estado de um GPIO remotamente pela rede mesh. |
| [Módulo serial](https://meshtastic.org/docs/configuration/module/serial/) | Envia mensagens pela rede mesh por meio de cadeias de caracteres enviadas por uma porta serial. |
| [Armazenar e encaminhar](https://meshtastic.org/docs/configuration/module/store-and-forward-module/) | Armazena mensagens em um dispositivo para entrega após clientes desconectados retornarem à rede mesh. |
| [Telemetria](https://meshtastic.org/docs/configuration/module/telemetry/) | Conecta sensores ao dispositivo e transmite leituras à rede mesh em intervalos regulares. |
| [Rastreamento de rota](https://meshtastic.org/docs/configuration/module/traceroute/) | Rastreia quais nós são usados para encaminhar uma mensagem até determinado destino. |
## Recursos
- **[PDF]**[Diagrama esquemático do SX1262 compatível com Xiao ESP32-S3](https://files.seeedstudio.com/products/SenseCAP/Wio_SX1262/Schematic_Diagram_Wio-SX1262_for_XIAO.pdf)
- **[PDF]**[Folha de dados do módulo Wio-SX1262](https://files.seeedstudio.com/products/SenseCAP/Wio_SX1262/Wio-SX1262_Module_Datasheet.pdf)
- **[RAR]**[Arquivo 3D do Wio-SX1262 para XlAO](https://files.seeedstudio.com/products/SenseCAP/Wio_SX1262/Wio-SX1262_for_XIAO_3D_file.rar)
- **[PDF]** [Esquema do Seeed Studio XIAO ESP32S3](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_SCH_v1.2.pdf)
- [Biblioteca KiCad do kit XIAO ESP32S3](https://github.com/Seeed-Studio/OPL_Kicad_Library/tree/master/Seeed%20Studio%20Wio%20SX1262%20for%20XIAO%20ESP32S3)
- **[STEP]** [Modelo 3D do Seeed Studio XIAO ESP32S3](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/seeed-studio-xiao-esp32s3-3d_model.zip)
- **[ZIP]** [Bibliotecas Eagle do Seeed Studio XIAO ESP32S3](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_v1.1_SCH&PCB_230327.zip)
- **[DXF]** [Dimensões do Seeed Studio XIAO ESP32S3 em DXF](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_v1.1_Dimensioning.dxf)
- **[LBR]** [Pegada Eagle do Seeed Studio XIAO ESP32S3](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/Seeed-Studio-XIAO-ESP32S3-footprint-eagle.lbr)
- **[ZIP]** [Firmware de fábrica do Seeed Studio XIAO ESP32S3](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO-ESP32S3-firmware-20240814.zip)
- **[XLSX]** [Planilha de pinagem do Seeed Studio XIAO ESP32S3](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_Sense_Pinout.xlsx)
- 🔗 **[Kicad]** [Pegada do Seeed Studio XIAO ESP32S3](https://github.com/Seeed-Studio/OPL_Kicad_Library/tree/master/Seeed%20Studio%20XIAO%20Series%20Library)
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
