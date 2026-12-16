---
description: Comece a usar o SenseCAP MeshTracker X1 com o Meshcore. Guia para instalação do dispositivo, gravação de firmware e conexão do dispositivo.
title: Comece a usar o MeshCore
keywords:
  - Rastreador
  - Meshtastic
  - GNSS de banda dupla
image: https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/0/100093876._._.png
slug: /sensecap_meshtracker_x1_meshcore
sku: 100087698
sidebar_position: 3
last_update:
  date: 10/30/2026
  author: Advent Jiang
createdAt: '2026-02-28'
updatedAt: '2026-11-20'
url: https://wiki.seeedstudio.com/pt-br/sensecap_meshtracker_x1_meshcore/
---

<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/cdn-cgi/image/format=auto%2Cwidth=640%2Cquality=75/media/catalog/product/1/-/1-1100019795-sensecap-meshtracker-x1-for-meshcore.jpeg" alt="pir" width={900} height="auto" /></p>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/SenseCAP-MeshTracker-X1-for-Meshcore-p-7047.html?qid=fxlglhxr_1797387019462&c_event_medium=search%3A%3Aquick_search" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora </font></span></strong>
    </a>
</div>

## Gravação de firmware

<Tabs>
<TabItem value="111" label="Pelo gravador web">

Conecte seu dispositivo ao computador com um cabo USB. 

:::warning
Mantenha o cabo USB conectado durante a transmissão de dados, caso contrário, o dispositivo poderá ser danificado.
:::

Acesse o [gravador web do Meshcore](https://meshcore.io/flasher). 

Escolha `Seeed Studio SenseCAP MeshTracker X1` no grupo `Community Firmware`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/ScreenShot_2026-08-17_144406_980.png" alt="pir" width={800} height="auto" /></p>

Escolha `Companion Bluetooth`. Dispositivos com o firmware complementar Bluetooth gravado podem ser conectados ao aplicativo. Se quiser gravar outro firmware, [clique aqui](https://docs.meshcore.io/) para ver o tutorial.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/X1Selection.png" alt="pir" width={800} height="auto" /></p>

**Etapa 1: Apagar a memória flash**

Clique em `Enter DFU Mode` e escolha a porta serial chamada "nRF xxx" ou "TinyUSB". Em seguida, clique em `Erase Flash` e escolha a porta serial.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/X1Selection.png" alt="pir" width={800} height="auto" /></p>

Se você clicou em `Erase Flash`, mas não houve resposta, clique novamente em `Enter DFU` e depois em `Erase Flash` para garantir que entrou no modo DFU.

Se você vir "Flashing erase firmware:100%", o dispositivo foi apagado com sucesso.

<p style={{textAlign: 'center'}}><img src=" https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/FlashEraseSuccess.png" alt="pir" width={800} height="auto" /></p>

**Etapa 2: Gravar o firmware**

Clique em `Enter DFU Mode` e escolha a porta serial chamada "nRF xxx" ou "TinyUSB". Em seguida, clique em `Flash` e escolha a porta serial.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/X1Selection.png" alt="pir" width={800} height="auto" /></p>

Se você clicou em `Flash`, mas não houve resposta, clique novamente em `Enter DFU` e depois em `Flash` para garantir que entrou no modo DFU.

Quando a barra de progresso estiver completamente preenchida, a gravação estará concluída. Em seguida, o dispositivo será reiniciado automaticamente.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/FlashProgress.png" alt="pir" width={800} height="auto" /></p>

</TabItem>

<TabItem value="222" label="Arrastar e soltar">
Conecte seu dispositivo ao computador com um cabo USB.

:::warning
Mantenha o cabo USB conectado durante a transmissão de dados, caso contrário, o dispositivo poderá ser danificado.
:::

Acesse o [gravador web do Meshcore](https://meshcore.io/flasher). 

Escolha `Seeed Studio SenseCAP MeshTracker X1` no grupo `Community Firmware`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/ScreenShot_2026-08-17_144406_980.png" alt="pir" width={800} height="auto" /></p>

Escolha `Companion Bluetooth`. Dispositivos com o firmware complementar Bluetooth gravado podem ser conectados ao aplicativo. Se quiser gravar outro firmware, [clique aqui](https://docs.meshcore.io/) para ver o tutorial.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/BluetoothCompanion.png" alt="pir" width={800} height="auto" /></p>

**Etapa 1: Apagar a memória flash**

Baixe o arquivo UF2.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/EraseFirmware.png" alt="pir" width={800} height="auto" /></p>

Tente entrar no modo DFU manualmente: mantenha o botão do dispositivo pressionado e, em seguida, conecte o dispositivo **rapidamente** ao computador com um cabo USB. Continue pressionando o botão até que um LED branco ⚪️ acenda.

:::warning
Para entrar no modo DFU, você precisa realizar essa operação rapidamente. Talvez seja necessário tentar várias vezes.
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

Um disco chamado `X1` aparecerá após 10 a 15 s. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/X1Driver.png" alt="pir" width={800} height="auto" /></p>

Arraste o arquivo UF2 baixado para o disco que apareceu.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/EraseDragDisk.png" alt="pir" width={800} height="auto" /></p>

O disco desaparecerá após a gravação do firmware. Nesse momento, não há firmware no dispositivo, portanto ele `NOT` será reiniciado automaticamente.

**Etapa 2: Gravar o firmware**

Escolha a versão mais recente do firmware.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/VersionSelection.png" alt="pir" width={500} height="auto" /></p>

Baixe o arquivo UF2.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/Firmwareuf2.png" alt="pir" width={500} height="auto" /></p>

Tente entrar no modo DFU manualmente: mantenha o botão do dispositivo pressionado e, em seguida, conecte o dispositivo **rapidamente** ao computador com um cabo USB. Continue pressionando o botão até que um LED branco ⚪️ acenda.

:::warning
Para entrar no modo DFU, você precisa realizar essa operação rapidamente. Talvez seja necessário tentar várias vezes.
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

Um disco chamado `X1` aparecerá após 10 a 15 s. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/X1Driver.png" alt="pir" width={800} height="auto" /></p>

Arraste o arquivo UF2 baixado para o disco que apareceu.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/UF2FirmwareDrag.png" alt="pir" width={800} height="auto" /></p>

O disco desaparecerá após a gravação do firmware. Nesse momento, não há firmware no dispositivo, portanto ele será reiniciado automaticamente.

</TabItem>

</Tabs>

## Configuração

### Ligar o dispositivo

Pressione o botão para ligá-lo. O LED acenderá e uma melodia ascendente será reproduzida.

### Desligar o dispositivo

Pressione o botão por 3 s para desligá-lo. O LED apagará e uma melodia descendente será reproduzida.

:::tip
Se o dispositivo não responder ao pressionar o botão, carregue-o primeiro. Não use um carregador rápido.
:::

### Conexão com o aplicativo

Baixe o aplicativo Meshcore na Google Store ou na Apple Store. Ou [clique aqui](https://meshcore.io/#download) para obtê-lo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/MeshcoreAPP.png" alt="pir" width={300} height="auto" /></p>

#
Clique em `Connect` e escolha o dispositivo desejado. O ID padrão do dispositivo é `Meshcore-MAC Address`. O endereço MAC pode ser encontrado na parte traseira do dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/DeviceConnectAn.png" alt="pir" width={600} height="auto" /></p>

Digite o código PIN padrão `123456` e clique em `Pair` para conectar o dispositivo.

:::tip
Se a conexão falhar, abra a lista de dispositivos Bluetooth do celular e selecione `forget` ou `Unpair` para o dispositivo. Em seguida, tente conectá-lo novamente.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/Unpair.jpg" alt="pir" width={300} height="auto" /></p>
:::

### Configurar o LoRa

Para começar a se comunicar pela rede mesh, você deve definir sua região. Essa configuração controla a faixa de frequência usada pelo dispositivo e deve ser definida de acordo com sua localização.


<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/SetRegion.png" alt="pir" width={600} height="auto" /></p>

Em seguida, reinicie o dispositivo, caso contrário, a configuração não entrará em vigor.

**Lista de regiões**

|**Código da região**|**Descrição**|**Faixa de frequência (MHz)**|**Ciclo de trabalho (%)**|**Limite de potência (dBm)**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|Não definida|N/A|N/A|N/A|
|US|Estados Unidos|902.0 - 928.0|100|30|
|EU_868|União Europeia 868 MHz|869.4 - 869.65|10|27|

Agora que você definiu a região LoRa no dispositivo, pode continuar configurando qualquer [parâmetro LoRa](https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md#5-general) de acordo com suas necessidades.


## Configuração avançada

### Conectar pela interface web（BLE）

1. Abra o [aplicativo web MeshCore](https://app.meshcore.nz/) e clique no ícone **Settings**.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue1.png" alt="pir" width={800} height="auto" /></p>

2. Selecione a aba **BLE** e clique em **Scan Now**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue2.png" alt="pir" width={800} height="auto" /></p>

3. Na janela Bluetooth do sistema, selecione seu dispositivo (por exemplo, Meshcore-xxxxxx) e clique em **Pair**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue3.png" alt="pir" width={800} height="auto" /></p>

4. Quando solicitado, insira a senha Bluetooth padrão `123456` e clique em **OK**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue4.png" alt="pir" width={800} height="auto" /></p>

5. Aguarde até que o status mude para conectado e seu nó apareça na interface do MeshCore.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue5.png" alt="pir" width={800} height="auto" /></p>

### Configurar GPS

Se quiser usar o GPS, ative-o. 

Você pode acessar `Position Settings` no aplicativo para ativar o GPS. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/GPSConfig.png" alt="pir" width={300} height="auto" /></p>


## Transmissão de mensagens

Se você tiver dois dispositivos compatíveis e não houver muitos usuários do MeshCore perto de você, grave o firmware BLE Companion em ambos para usá-los na comunicação com amigos e familiares próximos.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/MeshCoreFramework.png" alt="pir" width={800} height="auto" /></p>

### Anúncio

O MeshCore permite transmitir manualmente seu nome, posição e chave pública de criptografia, que também é assinada para evitar falsificações. Ao clicar no botão de anúncio, esses dados são transmitidos via LoRa. O MeshCore chama isso de anúncio. Há duas maneiras de anunciar: "zero saltos" e "inundação".

- **Zero saltos** significa que seu anúncio é transmitido a todos que puderem recebê-lo, e nada mais.
- **Inundação** significa que ele é transmitido e depois retransmitido por todos os repetidores que o receberem.

Você pode enviar um anúncio pelo aplicativo. Também pode enviá-lo diretamente na página de anúncios do dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/Advert.png" alt="pir" width={300} height="auto" /></p>

### Mensagem pública

Depois de configurar o LoRa, você pode enviar mensagens no canal principal. Todas as pessoas próximas na mesma faixa de frequência as receberão.


### Mensagem privada

Os dois dispositivos só estabelecem uma conexão quando ambos recebem o anúncio um do outro.

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Perguntas frequentes

### Atalhos do botão

O firmware X1 Companion (v1.18.0+) oferece atalhos por múltiplos pressionamentos do botão. Cada pressionamento deve ocorrer em até 0,5 segundo após o anterior.

| Ação no botão | Função |
| --- | --- |
| Pressionar duas vezes | Enviar um anúncio |
| Pressionar três vezes | Alternar o modo de alerta: Som+Vibração → Som apenas → Vibração apenas → Silencioso |
| Pressionar quatro vezes | Ativar / desativar o GPS |
| Pressionar por 3 s (com o cabo de carregamento) | Forçar reinicialização / entrar no modo DFU |

:::note
- Ao pressionar três vezes, o novo modo de alerta é confirmado com um bipe e/ou uma vibração, permitindo alternar os modos sem abrir o aplicativo.
- Pressionar o botão 4 vezes ou mais é sempre tratado como quatro pressionamentos.
- Para obter detalhes sobre o comportamento ao manter o botão pressionado (reinicialização e modo DFU), consulte [Como reiniciar o dispositivo](#como-reiniciar-o-dispositivo).
:::

### Comportamento de alertas e notificações

Quando uma mensagem chega, o dispositivo vibra **independentemente de o aplicativo estar conectado ou não**. A melodia do buzzer para mensagens recebidas só toca quando o **aplicativo NÃO está conectado**, para que você não receba notificações duplicadas no aplicativo e no dispositivo.

- As alterações no modo de alerta são salvas automaticamente e mantidas após reinicializações.
- Após mudar para `Alerts: Silent` (três pressionamentos), não há confirmação por bipe ou vibração. Pressione três vezes novamente para voltar a `Alerts: Buzz+Vibe` e você ouvirá o bipe e sentirá a vibração novamente.

### Indicadores LED de status

O LED RGB de status usa cores diferentes para indicar o estado do dispositivo:

| Efeito do LED | Significado |
| --- | --- |
| Transição de cores do arco-íris (~1,2 s) | Ligando |
| Transição de cores do arco-íris (~0,8 s) | Nova mensagem recebida |
| Piscada curta verde (a cada 4 s) | Sinal de funcionamento normal — tudo certo, sem mensagens não lidas |
| Piscada curta azul | Aplicativo conectado |
| Piscada âmbar (a cada 4 s) | Mensagens não lidas |
| Piscada curta vermelha | Bateria fraca (abaixo de 3,5 V) |
| Pulsação âmbar | Carregando (quando não há mensagens não lidas) |
| Verde fraco contínuo | Carga completa |

Prioridade quando várias condições se aplicam: **Vermelho (bateria fraca) > Âmbar (não lidas) > Azul (conectado) > Verde (sinal de funcionamento)**. Os indicadores de carregamento (pulsação / verde contínuo) só são exibidos quando não há mensagens não lidas, portanto nunca ocultam um aviso de mensagem não lida.

### Bateria e carregamento

- A porcentagem da bateria exibida no aplicativo é mapeada linearmente de 3,0 V (0%) a 4,2 V (100%).
  - Isso se aplica ao firmware MeshCore Companion. O firmware Meshtastic usa a tabela de consulta OCV mostrada em [Mapeamento da bateria](#mapeamento-da-bateria).
- Quando a tensão da bateria cai abaixo de **3,5 V**, o LED de status começa a piscar em vermelho. Carregue o dispositivo quando vir a piscada vermelha.
- Durante o carregamento, o LED pulsa em âmbar; quando a carga está completa, ele permanece em verde fraco (desde que não haja mensagens não lidas).

### Como verificar o ID do dispositivo

Os `last four digits` do endereço MAC são o ID do dispositivo

Por exemplo, o ID do dispositivo abaixo seria `A0D4`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/MACAd.png" alt="pir" width={800} height="auto" /></p>


### Como reiniciar o dispositivo

 Pressione e segure o botão, conecte o cabo de carregamento e solte o botão imediatamente.

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260818150011.gif" alt="pir" width={300} height="auto" /></p>

 :::note
  Pressione e segure o botão e conecte o cabo de carregamento. Manter o botão pressionado por mais de 3 s forçará o dispositivo a entrar no modo DFU.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

   Se quiser sair do modo DFU, basta pressionar e segurar o botão, conectar o cabo de carregamento e soltar o botão imediatamente.

 :::

### Por que não estou recebendo mensagens?

Se o dispositivo parecer conectado, mas você não estiver recebendo mensagens, verifique o seguinte nesta ordem:

1. **Mesmo canal**: Certifique-se de que ambos os dispositivos tenham selecionado o mesmo canal (para canais de grupo, o nome do canal e a chave pré-compartilhada devem ser exatamente iguais).
2. **Mesma região / frequência LoRa**: Ambos os dispositivos devem estar configurados para a mesma região e, portanto, para a mesma frequência. Consulte [Configurar o LoRa](#configurar-o-lora).
3. **Dentro do alcance**: O MeshCore usa transmissão LoRa, que funciona melhor com linha de visada. Áreas abertas ao ar livre alcançam distâncias muito maiores do que ambientes internos; paredes, edifícios e o terreno reduzem significativamente o alcance. Leve ambos os dispositivos para um local aberto e tente novamente.
4. **Condições de rádio**: Verifique os relatórios de qualidade do sinal em ambos os dispositivos; consulte [Qualidade do sinal](#qualidade-do-sinal). Se o sinal estiver ruim, aumente a distância até o nó mais próximo ou adicione um repetidor entre as duas extremidades.

## Solução de problemas

### Falha na atualização de firmware / recuperação OTA

Se o SenseCAP MeshTracker X1 não iniciar, parar de responder ou o LED branco ⚪️ permanecer aceso continuamente após uma atualização de firmware, o dispositivo pode estar preso no modo DFU. Tente o seguinte:

1. Force uma reinicialização para sair do modo DFU: desconecte o cabo de carregamento USB, pressione e segure o botão do dispositivo, conecte o cabo de carregamento USB e solte o botão imediatamente. Não continue segurando o botão — mantê-lo pressionado por mais de 3 segundos após conectar o cabo forçará o dispositivo a voltar ao modo DFU.
2. Verifique se o dispositivo inicia normalmente. Caso contrário, conecte-o ao computador com um cabo USB de dados e siga o guia de [Gravação de firmware](#gravação-de-firmware) para entrar no modo DFU, apagar a memória flash e reinstalar o firmware MeshCore.
3. Se ainda não for possível recuperar o dispositivo, siga [Instalação do bootloader](#instalação-do-bootloader) para gravar novamente o bootloader e, em seguida, reinstale o firmware do aplicativo.

Não force uma reinicialização nem desconecte o cabo USB enquanto o firmware estiver sendo apagado ou gravado. Se o dispositivo não conseguir entrar no modo DFU ou não for detectado pelo computador, entre em contato com o suporte técnico.

### O dispositivo não liga

- Use um cabo USB que esteja funcionando para `charge the device` continuamente por 1 a 2 horas, garantindo que a bateria tenha carga suficiente para iniciar o sistema.

- Se o dispositivo ainda não responder após o carregamento, `perform a hard reset` da seguinte forma: desconecte o cabo USB. Pressione e segure o botão, conecte o cabo USB e solte o botão imediatamente. Isso força uma reinicialização do sistema.

 - Se ainda não funcionar, conecte um cabo USB a um computador. Segure o botão do dispositivo, conecte-o ao computador e verifique se uma unidade aparece no PC. Se aparecer, reinstale o bootloader

### Dispositivo preso em um ciclo de inicialização

**Descrição:**

O dispositivo reinicia repetidamente, e a porta serial conecta e desconecta repetidamente.

**Solução:**

- Etapa 1: Tente entrar no modo DFU manualmente: pressione e segure o botão do dispositivo e, em seguida, conecte-o **rapidamente** ao computador por meio de um cabo USB. Continue segurando o botão até que um LED branco ⚪️ acenda.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

O dispositivo está no modo DFU se o LED branco estiver aceso continuamente.

:::note
Para entrar no modo DFU, é necessário realizar essa operação rapidamente. Talvez seja necessário tentar várias vezes.
:::

- Etapa 2: Apagar a memória flash

- Etapa 3: Gravar o firmware

### Instalação do bootloader


- [Download do bootloader](https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/Bootloader.zip)

:::danger note
Ao gravar o bootloader, certifique-se de que a conexão do cabo esteja estável e **NÃO** o desconecte durante o processo de gravação.
:::

**Etapa 1: Instalação do Adafruit-nrfutil**

Para usuários do Windows, pressione as teclas "Win" e "r", digite "cmd" na janela que aparecer e pressione "Enter". Isso abrirá a linha de comando. 

Para usuários do Mac, pressione as teclas "Command" e "Space" para abrir o Spotlight. Em seguida, digite "termial" e pressione "Return". Isso abrirá a linha de comando. 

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

Para usuários do Windows, talvez seja necessário adicionar o caminho manualmente. Copie o local de instalação mostrado na etapa anterior. Em seguida, adicione-o conforme mostrado abaixo:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/AddPath.png" alt="pir" width={1000} height="auto" /></p>

**Etapa 2: Verifique o número da porta**

Conecte o dispositivo ao PC e verifique o número da porta.

Para usuários do Windows, abra o Gerenciador de Dispositivos e acesse `port`. O número da porta que aparecer após a conexão do dispositivo é o número da porta do dispositivo.

Para usuários do Mac, por exemplo:
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/usb-port.png" alt="pir" width={600} height="auto" /></p>

Para usuários do Windows, por exemplo:
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Port.png" alt="pir" width={400} height="auto" /></p>

**Etapa 3: Grave o bootloader**

No terminal ou prompt de comando, navegue até o diretório onde você baixou o pacote ZIP do bootloader e execute o comando a seguir, substituindo pela porta correta do seu dispositivo:

- **Para Windows**:

```
adafruit-nrfutil --verbose dfu serial --package Bootloader.zip -p COMxx -b 115200 --singlebank --touch 1200
```

Altere COMXX para o número da sua porta COM. Por exemplo, se o dispositivo estiver na porta com6, altere o comando para:

`adafruit-nrfutil --verbose dfu serial --package Bootloader.zip -p **COM6** -b 115200 --singlebank --touch 1200`

 Alguns dispositivos alteram o número da porta após a execução desse comando. Portanto, se a instalação falhar, verifique o número da porta novamente.

- **Para outros sistemas**:

```
adafruit-nrfutil --verbose dfu serial --package Bootloader.zip -p /dev/tty.SLAB_USBtoUART -b 115200 --singlebank --touch 1200
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/flash-success.png" alt="pir" width={800} height="auto" /></p>

Após concluir as etapas acima, siga esta [etapa](https://wiki.seeedstudio.com/pt-br/sensecap_meshtracker_x1_meshcore/#gravação-do-firmware) para gravar o firmware do aplicativo.


**2) O dispositivo não consegue entrar no modo DFU, mas a porta serial pode ser detectada**.

- Abra uma ferramenta de porta serial

- Defina a taxa de transmissão como `1200`.

- Conecte o dispositivo.
   A luz piscará brevemente quando você conectá-lo. Continue tentando até que a luz permaneça acesa, o que significa que o dispositivo pode voltar ao modo DFU. Em seguida, [grave o bootloader](https://wiki.seeedstudio.com/pt-br/sensecap_meshtracker_x1_meshcore/#instalação-do-bootloader) -> [apague a memória flash](https://wiki.seeedstudio.com/pt-br/sensecap_meshtracker_x1_meshcore/#gravação-do-firmware) -> [grave o firmware](https://wiki.seeedstudio.com/pt-br/sensecap_meshtracker_x1_meshcore/#gravação-do-firmware).

**3) O dispositivo não consegue entrar no modo DFU e nenhuma porta serial é exibida**

- Mantenha o botão do dispositivo pressionado, conecte o cabo de carregamento e solte o botão imediatamente. Após uma unidade aparecer no PC, a porta serial poderá ser exibida.

- Se ainda não funcionar, desconecte o cabo de carregamento e deixe o dispositivo por alguns dias até que a bateria esteja completamente descarregada. Em seguida, conecte o cabo de carregamento e tente emparelhá-lo novamente.

**4) Se nenhuma das etapas acima funcionar, entre em contato com o suporte técnico: support@sensecapmx.com**

 ### O dispositivo desliga automaticamente

- **Descrição dos sintomas**

 - Após ligar, o dispositivo desliga ou reinicia automaticamente depois de algum tempo. 
 - O registro da porta serial funcionou por algum tempo e depois parou.

 Isso pode ser causado pela reinicialização ou pelo desligamento manual e forçado do dispositivo enquanto ele está nos seguintes estados: sem ter concluído o processo de transmissão de mensagens, sendo configurado......

- **Solução de problemas**

 [Clique aqui](https://wiki.seeedstudio.com/pt-br/sensecap_meshtracker_x1_meshcore/#gravação-do-firmware) para apagar a memória flash. 


### Qualidade do sinal

  - **SNR** reflete a qualidade do enlace de comunicação. Um dispositivo em condições normais geralmente opera acima de -7 dB. Um dispositivo com SNR inferior a -10 dB apresenta desempenho ruim.

  - **RSSI** é determinado conjuntamente pelo dispositivo e pelo ambiente ao seu redor. Um dispositivo em condições normais geralmente opera acima de -110 dBm. Um dispositivo com RSSI inferior a -115 dBm é considerado de baixo desempenho. 

      Para obter a melhor qualidade de sinal, use o dispositivo em uma área aberta, sem obstruções e com o mínimo de interferência.

### Mapeamento da bateria

```bash
#define OCV_ARRAY 4290, 4118, 4002, 3889, 3798, 3728, 3677, 3643, 3594, 3500, 3100
```

## Suporte técnico e discussão sobre o produto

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
