---
description: Primeiros passos com o SenseCAP Card Tracker T1000-E para Meshcore. Guia para instalação do dispositivo, gravação de firmware e conexão do dispositivo.
title: Primeiros passos com MeshCore
keywords:
  - Rastreador
image: https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/DeviceSelection.webp
slug: /sensecap_t1000_e_meshcore
sku: 114993369
sidebar_position: 3
last_update:
  date: 12/15/2026
  author: Advent Jiang
createdAt: '2026-02-28'
updatedAt: '2026-12-15'
url: https://wiki.seeedstudio.com/pt-br/sensecap_t1000_e_meshcore/
---

## Gravação de firmware

### Método 1: pelo gravador web

Conecte seu dispositivo ao computador com um cabo USB. 

:::warning
Mantenha o cabo USB conectado durante a transmissão de dados, caso contrário, o dispositivo poderá ser danificado.
:::

Acesse o [gravador web MeshCore](https://meshcore.io/flasher). 

Escolha `Seeed Studio SenseCAP T1000-E` no grupo `Community Firmware`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/DeviceSelection.png" alt="pir" width={800} height="auto" /></p>

Escolha `Companion Bluetooth`. Dispositivos com o firmware complementar Bluetooth gravado podem ser conectados ao aplicativo. Se quiser gravar outro firmware, [clique aqui](https://docs.meshcore.io/) para consultar o tutorial.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/BluetoothCompanion.png" alt="pir" width={800} height="auto" /></p>

#### Apagar a memória flash

Clique em `Enter DFU Mode` e escolha a porta serial chamada "nRF xxx" ou "TinyUSB". Em seguida, clique em `Erase Flash` e escolha a porta serial.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/SerialSelection.png" alt="pir" width={800} height="auto" /></p>

Se você clicou em `Erase Flash`, mas não houve resposta, clique novamente em `Enter DFU` e depois em `Erase Flash` para garantir que o modo DFU tenha sido ativado.

Se você vir "Flashing erase firmware:100%", a memória do dispositivo foi apagada com sucesso.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/FlashEraseSuccess.png" alt="pir" width={800} height="auto" /></p>

#### Gravar firmware

Clique em `Enter DFU Mode` e escolha a porta serial chamada "nRF xxx" ou "TinyUSB". Em seguida, clique em `Flash` e escolha a porta serial.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/SerialSelection.png" alt="pir" width={800} height="auto" /></p>

Se você clicou em `Flash`, mas não houve resposta, clique novamente em `Enter DFU` e depois em `Flash` para garantir que o modo DFU tenha sido ativado.

Quando a barra de progresso estiver completamente preenchida, a gravação estará concluída. Em seguida, o dispositivo será reiniciado automaticamente.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/FlashProgress.png" alt="pir" width={800} height="auto" /></p>

### Método 2: arrastar e soltar

Conecte seu dispositivo ao computador com um cabo USB.

:::warning
Mantenha o cabo USB conectado durante a transmissão de dados, caso contrário, o dispositivo poderá ser danificado.
:::

Acesse o [gravador web MeshCore](https://meshcore.io/flasher). 

Escolha `Seeed Studio SenseCAP T1000-E` no grupo `Community Firmware`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/DeviceSelection.png" alt="pir" width={800} height="auto" /></p>

Escolha `Companion Bluetooth`. Dispositivos com o firmware complementar Bluetooth gravado podem ser conectados ao aplicativo. Se quiser gravar outro firmware, [clique aqui](https://docs.meshcore.io/) para consultar o tutorial.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/BluetoothCompanion.png" alt="pir" width={800} height="auto" /></p>

#### Apagar a memória flash

Baixe o arquivo UF2.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/EraseUF2.png" alt="pir" width={800} height="auto" /></p>

Entre no modo DFU manualmente: mantenha o botão do dispositivo pressionado e, em seguida, conecte o cabo de carregamento duas vezes **rapidamente**. O LED verde ficará aceso continuamente.

:::warning
Para entrar no modo DFU, você precisa realizar essa operação rapidamente. Talvez seja necessário tentar várias vezes.
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/dfu-mode2.gif" alt="pir" width={600} height="auto" /></p>

Um disco chamado `T1000-E` aparecerá após 10 a 15 s. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/T1000-EDriver.png" alt="pir" width={800} height="auto" /></p>

Arraste o arquivo UF2 baixado para o disco que apareceu.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/EraseDrag.png" alt="pir" width={800} height="auto" /></p>

O disco desaparecerá após a gravação bem-sucedida do firmware. Nesse momento, não há firmware no dispositivo, portanto ele `NOT` será reiniciado automaticamente.

#### Gravar firmware

Escolha a versão mais recente do firmware.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/VersionSelection.png" alt="pir" width={800} height="auto" /></p>

Baixe o arquivo UF2.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/FirmwareUF2.png" alt="pir" width={800} height="auto" /></p>

Tente entrar no modo DFU manualmente: mantenha o botão do dispositivo pressionado e, em seguida, conecte o cabo de carregamento duas vezes **rapidamente**. O LED verde ficará aceso continuamente.

:::warning
Para entrar no modo DFU, você precisa realizar essa operação rapidamente. Talvez seja necessário tentar várias vezes.
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/dfu-mode2.gif" alt="pir" width={600} height="auto" /></p>

Um disco chamado `T1000-E` aparecerá após 10 a 15 s. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/T1000-EDriver.png" alt="pir" width={800} height="auto" /></p>

Arraste o arquivo UF2 baixado para o disco que apareceu.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/FirmwareDr.png" alt="pir" width={800} height="auto" /></p>

O disco desaparecerá após a gravação bem-sucedida do firmware. O dispositivo será reiniciado automaticamente.

## Configuração

### Ligar o dispositivo

Pressione o botão para ligá-lo. O LED acenderá e uma melodia ascendente será reproduzida.

### Desligar o dispositivo

Pressione o botão por 3 s para desligá-lo. O LED apagará e uma melodia descendente será reproduzida.

:::tip
Se o dispositivo não responder ao pressionar o botão, carregue-o primeiro. Não use um carregador rápido.
:::

### Obter o aplicativo

Baixe-o na Google Store ou na Apple Store. Ou [clique aqui](https://meshcore.io/#download) para obter o aplicativo MeshCore.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/MeshcoreAPP.png" alt="pir" width={300} height="auto" /></p>

### Conectar pelo aplicativo

Clique em `Connect` e escolha o dispositivo desejado. O ID padrão do dispositivo é `Meshcore-MAC Address`. O endereço MAC pode ser encontrado na parte traseira do dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/DeviceConnectAn.png" alt="pir" width={600} height="auto" /></p>

Digite o código PIN padrão `123456` e clique em `Pair` para conectar o dispositivo.

:::tip
Se a conexão falhar, abra a lista de dispositivos Bluetooth do celular e selecione `forget` ou `Unpair` para o dispositivo. Em seguida, tente conectá-lo novamente.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/Unpair.jpg" alt="pir" width={300} height="auto" /></p>
:::

### Conectar pela interface web（BLE）

1. Abra o [aplicativo web MeshCore](https://app.meshcore.nz/) e clique no ícone **Settings**.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue1.png" alt="pir" width={600} height="auto" /></p>

2. Selecione a aba **BLE** e clique em **Scan Now**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue2.png" alt="pir" width={600} height="auto" /></p>

3. Na janela Bluetooth do sistema, selecione seu dispositivo (por exemplo, Meshcore-xxxxxx) e clique em **Pair**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue3.png" alt="pir" width={600} height="auto" /></p>

4. Quando solicitado, digite a senha Bluetooth padrão `123456` e clique em **OK**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue4.png" alt="pir" width={600} height="auto" /></p>

5. Aguarde até que o status mude para conectado e seu nó apareça na interface do MeshCore.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue5.png" alt="pir" width={600} height="auto" /></p>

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

### Configurar o GPS

Se quiser usar o GPS, ative-o. 

Você pode acessar `Position Settings` no aplicativo para ativar o GPS. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/GPSConfig.png" alt="pir" width={300} height="auto" /></p>

### Botão

|Ação do botão|Descrição|
|--|--|
|Pressionar por 3 s|Ligar/desligar|
|Clique duplo|Transmitir anúncio|
|Clique triplo|Ativar/desativar o buzzer|
|Clique quádruplo|Ativar/desativar o GPS|

## Transmissão de mensagens

Se você tiver dois dispositivos compatíveis e não houver muitos usuários do MeshCore perto de você, grave o firmware BLE Companion em ambos para usá-los na comunicação com amigos e familiares próximos.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/MeshcoreFramework.png" alt="pir" width={900} height="auto" /></p>

### Anúncio

O MeshCore permite transmitir manualmente seu nome, sua posição e sua chave pública de criptografia, que também é assinada para evitar falsificação. Ao clicar no botão de anúncio, esses dados são transmitidos via LoRa. O MeshCore chama isso de anúncio. Há duas maneiras de anunciar: "zero salto" e "inundação".

- **Zero salto** significa que seu anúncio é transmitido a todos que puderem recebê-lo, sem retransmissão.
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

### Como reiniciar o dispositivo

 Pressione e segure o botão e, em seguida, conecte o cabo de carregamento.

### Por que consigo receber os anúncios de outro nó quando ele não consegue receber os meus?

Se você recebe regularmente os anúncios de outro nó, mas ele raramente recebe os seus, pode haver um **enlace assimétrico**. Diferenças na potência de transmissão ou interferência perto de um receptor podem tornar uma direção menos confiável. Um único anúncio perdido, por si só, não indica uma falha de hardware.

1. Faça corresponder a frequência, a largura de banda, o fator de espalhamento e a taxa de codificação nos dois rádios.
2. A curta distância e em uma área aberta, revezem-se no envio de um **anúncio zero-hop**. Verifique se há um novo anúncio em cada extremidade. Um anúncio flood pode viajar por repetidores e não confirma um enlace direto.
3. Repita o teste na distância original. Se apenas um rádio deixar de receber anúncios, eleve as antenas ou afaste esse rádio de fontes de interferência e tente novamente.

## Solução de problemas

### Falha na atualização do firmware / Recuperação OTA

Se o seu SenseCAP Card Tracker T1000-E parar de responder após uma atualização de firmware e o LED verde permanecer aceso continuamente, o dispositivo está preso no modo DFU. Tente o seguinte:

1. Force uma reinicialização para sair do modo DFU: pressione e segure o botão e, em seguida, conecte o cabo de carregamento.
2. Após a reinicialização, verifique se o dispositivo inicia normalmente. Caso contrário, entre no modo DFU manualmente — pressione e segure o botão do dispositivo e, em seguida, conecte o cabo de carregamento duas vezes **rapidamente**; talvez sejam necessárias várias tentativas. Quando aparecer um disco chamado `T1000-E`, siga o guia de [Gravação de firmware](#gravação-de-firmware) para reinstalar o firmware de aplicativo apropriado.
3. Se ainda não for possível recuperar o dispositivo e houver uma porta serial DFU disponível, siga as instruções em [Dispositivo inutilizado](#dispositivo-inutilizado) para gravar novamente o bootloader e, em seguida, reinstale o firmware de aplicativo.

Se o dispositivo não conseguir entrar no modo DFU ou não for detectado pelo computador, entre em contato com o suporte técnico.

### O dispositivo não liga

- Carregue o dispositivo por 1 a 2 horas

- Troque o cabo de carregamento

 - Se ainda não funcionar, pressione e segure o botão do dispositivo e, em seguida, conecte o cabo de carregamento. Verifique se um disco aparece no computador. Se aparecer, [clique aqui](https://wiki.seeedstudio.com/pt-br/sensecap_t1000_e_meshcore/#gravar-o-bootloader) para reinstalar o bootloader.

### Dispositivo preso em um ciclo de inicialização

**Descrição:**

O dispositivo reinicia repetidamente, e a porta serial conecta e desconecta repetidamente.

**Solução:**

- Etapa 1: Tente entrar no modo DFU manualmente: pressione e segure o botão do dispositivo e, em seguida, conecte o cabo de carregamento duas vezes **rapidamente**. O LED verde permanecerá aceso.

:::note
Para entrar no modo DFU, você precisa realizar essa operação rapidamente. Talvez seja necessário tentar várias vezes.
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/dfu-mode2.gif" alt="pir" width={600} height="auto" /></p>

- Etapa 2: Apague a memória flash

- Etapa 3: Grave o firmware

### Dispositivo inutilizado

#### Descrição

O dispositivo não responde, nenhum LED acende e não é possível pareá-lo com o aplicativo.

Se o dispositivo parar de responder após uma reinicialização, sem indicação de LED e sem que o computador detecte uma porta serial, a causa pode ser um problema conhecido no MeshCore v1.18.0. O dispositivo não inicia quando a lista de contatos excede sua capacidade e `Overwrite Oldest` está ativado. Esse problema foi corrigido na [v1.19.0](https://github.com/meshcore-dev/MeshCore/pull/3782). Para recuperar o dispositivo, primeiro entre no modo DFU manualmente: pressione e segure o botão, conecte o cabo de carregamento duas vezes rapidamente e continue segurando o botão até que o LED verde permaneça aceso.

**Método 1: Atualizar o firmware**

No [MeshCore Web Flasher](https://flasher.meshcore.io/), escolha `Seeed Studio SenseCAP T1000-E` e atualize o firmware `Companion Bluetooth` para a v1.19.0 ou posterior. Não use `Erase Flash` para preservar seus dados existentes sempre que possível.

**Método 2: Apagar e gravar novamente**

Se o dispositivo ainda não iniciar, entre novamente no modo DFU manualmente e clique em `Erase Flash` no Web Flasher. Após a conclusão da limpeza, entre novamente no modo DFU e instale o firmware `Companion Bluetooth` (v1.19.0 ou posterior).

:::warning
Apagar a memória flash pode excluir a identidade, os contatos e as configurações do dispositivo.
:::

Se ainda não for possível recuperar o dispositivo ou se o problema tiver começado por outro motivo, grave novamente o bootloader conforme descrito abaixo.

**1) Se o dispositivo ainda conseguir entrar no modo DFU, tente gravar o bootloader**.

#### Gravar o bootloader

- [Download do bootloader](https://files.seeedstudio.com/wiki/SenseCAP/lorahub/t1000_e_bootloader-0.9.1-5-g488711a_s140_7.3.0.zip)

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/flash%20bootloader.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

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

<Tabs>
<TabItem value="pypi" label="Instalação pelo PyPI">

Este é o método recomendado.

<Tabs>
<TabItem value="windows" label="Windows">

```
python -m pip install --user adafruit-nrfutil
adafruit-nrfutil version
```

Se `adafruit-nrfutil` não for reconhecido, verifique o caminho de instalação:

```
python -m pip show adafruit-nrfutil
```

Este é o local de instalação:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/location.png" alt="pir" width={600} height="auto" /></p>

Talvez seja necessário adicionar o caminho manualmente. Copie o local de instalação mostrado na etapa anterior. Em seguida, adicione-o conforme mostrado:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/AddPath.png" alt="pir" width={1000} height="auto" /></p>

</TabItem>

<TabItem value="macos" label="macOS">

```
python3 -m pip install --user adafruit-nrfutil
adafruit-nrfutil version
```

Se `adafruit-nrfutil` não for reconhecido, adicione o diretório de scripts do usuário do Python (`bin` no seu diretório pessoal) ao PATH.

</TabItem>

<TabItem value="linux" label="Linux">

Instale `adafruit-nrfutil` com pipx:

```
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

</TabItem>

<TabItem value="sou" label="Instalação a partir do código-fonte">

Use este método se tiver problemas para instalar pelo PyPi ou quiser modificar a ferramenta. Primeiro, clone este repositório e acesse sua pasta.

```
git clone https://github.com/adafruit/Adafruit_nRF52_nrfutil.git
cd Adafruit_nRF52_nrfutil
```

Observação: os comandos a seguir usam `python3`, mas, se você estiver no Windows, talvez precise alterá-lo para `python`, pois a instalação do Python 3.x no Windows ainda usa o nome python.exe

Para instalar no espaço do usuário em seu diretório pessoal:

```
pip3 install -r requirements.txt
python3 setup.py install
```

Se ocorrerem erros de permissão ao executar `pip3 install`, seu `pip3` é antigo ou está configurado para tentar instalar nos diretórios do sistema. Nesse caso, use a opção `--user`:

```
pip3 install --user -r requirements.txt
python3 setup.py install
```

Se quiser instalar nos diretórios do sistema (geralmente não recomendado):

```
sudo pip3 install -r requirements.txt
sudo python3 setup.py install
```

Para gerar um binário executável independente do utilitário (Windows e macOS), execute estes comandos:

```
pip3 install pyinstaller
cd Adafruit_nRF52_nrfutil
pip3 install -r requirements.txt
cd Adafruit_nRF52_nrfutil\nordicsemi
pyinstaller __main__.py --onefile --clean --name adafruit-nrfutil
```

Você encontrará o executável em `Adafruit_nRF52_nrfutil\nordicsemi\dist\adafruit-nrfutil` (com `.exe` se estiver no Windows).
Copie-o ou mova-o para outro local de sua preferência, como um diretório em seu %PATH%.

</TabItem>
</Tabs>

**Etapa 2: Verifique o número da porta**

Conecte o dispositivo ao computador e verifique o número da porta.

Para usuários do Windows, por exemplo:
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Port.png" alt="pir" width={400} height="auto" /></p>

Para usuários do Mac, por exemplo:
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/usb-port.png" alt="pir" width={600} height="auto" /></p>

**Etapa 3: Grave o bootloader**

No terminal ou prompt de comando, navegue até o diretório onde você baixou o pacote ZIP do bootloader e execute o comando a seguir, substituindo pela porta correta do seu dispositivo:

- **Para Windows**:

```
adafruit-nrfutil --verbose dfu serial --package t1000_e_bootloader-0.9.1-5-g488711a_s140_7.3.0.zip -p COMxx -b 115200 --singlebank --touch 1200
```
Altere COMXX para o número da sua porta COM. Por exemplo, se o dispositivo estiver na porta COM6, altere o comando para:

`adafruit-nrfutil --verbose dfu serial --package t1000_e_bootloader-0.9.1-5-g488711a_s140_7.3.0.zip -p **COM6** -b 115200 --singlebank --touch 1200`

 Alguns dispositivos mudam o número da porta após a execução desse comando. Portanto, se a instalação falhar, verifique o número da porta novamente.

- **Para os demais**:

```
adafruit-nrfutil --verbose dfu serial --package t1000_e_bootloader-0.9.1-5-g488711a_s140_7.3.0.zip -p /dev/cu.usbmodemXXXX -b 115200 --singlebank --touch 1200
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/flash-success.png" alt="pir" width={800} height="auto" /></p>

Após concluir as etapas acima, [clique aqui](https://wiki.seeedstudio.com/pt-br/sensecap_t1000_e_meshcore/#gravação-do-firmware) para gravar o firmware do aplicativo.

**2) O dispositivo não consegue entrar no modo DFU, mas a porta serial pode ser detectada**.

- Abra uma ferramenta de porta serial

- Defina a taxa de transmissão como `1200`.

- Conecte o dispositivo.
   A luz piscará brevemente quando você conectá-lo. Continue tentando até que a luz permaneça acesa, o que significa que o dispositivo pode voltar ao modo DFU. Em seguida, grave o [bootloader](https://wiki.seeedstudio.com/pt-br/sensecap_t1000_e_meshcore/#gravar-o-bootloader)-> [Apague a memória flash](https://wiki.seeedstudio.com/pt-br/sensecap_t1000_e_meshcore/#apagar-flash) -> [grave o firmware](https://wiki.seeedstudio.com/pt-br/sensecap_t1000_e_meshcore/#gravar-firmware)

**3) O dispositivo não consegue entrar no modo DFU e nenhuma porta serial é exibida**

- Pressione e segure o botão do dispositivo e conecte o cabo de carregamento. Quando uma unidade aparecer no computador, a porta serial poderá ser exibida.

- Se ainda não funcionar, desconecte o cabo de carregamento e deixe o dispositivo por alguns dias até que a bateria esteja completamente descarregada. Em seguida, conecte o cabo de carregamento e tente pareá-lo novamente.

**4) Se nenhuma das etapas acima funcionar, entre em contato com o suporte técnico: support@sensecapmx.com**

### Falha na gravação do firmware

- **Nenhum dado recebido na porta serial**

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/no-dfu-device.png" alt="pir" width={500} height="auto" /></p>

 Verifique se o dispositivo está no modo DFU. A luz verde permanecerá acesa quando o dispositivo estiver nesse modo.

- **Não é possível abrir a porta serial**

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/wrong-port.png" alt="pir" width={500} height="auto" /></p>

 Verifique se a porta está correta ou tente outra porta.

 ### O dispositivo desliga automaticamente

 #### Descrição

 - Após ser ligado, o dispositivo desliga ou reinicia automaticamente depois de algum tempo. 
 - O registro da porta serial funcionou por algum tempo e depois parou.

 Isso pode ser causado pela reinicialização ou pelo desligamento manual e forçado do dispositivo enquanto ele está nos seguintes estados: sem concluir o processo de transmissão de mensagens, sendo configurado......

 #### Solução de problemas

Execute um [apagamento da memória flash](https://wiki.seeedstudio.com/pt-br/sensecap_t1000_e_meshcore/#apagar-flash). 

 ### Restauração de fábrica
Se quiser restaurar as configurações padrão, você pode fazer uma restauração de fábrica. Há dois métodos para isso.

- [Apague a memória flash](https://wiki.seeedstudio.com/pt-br/sensecap_t1000_e_meshcore/#apagar-flash) do dispositivo. Em seguida, grave novamente o firmware mais recente.

- Clique no botão `Factory Reset` no aplicativo. O dispositivo será reiniciado automaticamente com a configuração de fábrica. 
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/Reset.png" alt="pir" width={400} height="auto" /></p>

### Qualidade do sinal

  - **SNR** reflete a qualidade do enlace de comunicação. Um dispositivo em condições normais geralmente opera acima de -7 dB. Um dispositivo com SNR inferior a -10 dB apresenta desempenho ruim.

  - **RSSI** é determinado conjuntamente pelo dispositivo e pelo ambiente ao seu redor. Um dispositivo em condições normais geralmente opera acima de -110 dBm. Um dispositivo com RSSI inferior a -115 dBm é considerado como tendo desempenho ruim. 

      Para obter a melhor qualidade de sinal, use o dispositivo em uma área aberta, sem obstruções e com o mínimo de interferência.

### Por que um nó não consegue receber minhas mensagens?

Um resultado em apenas uma direção não comprova, por si só, uma falha de hardware. Verifique o seguinte:

- **Mesmas configurações**: ambos os dispositivos usam a mesma região LoRa e as mesmas configurações de rádio.
- **Ambas as direções**: mensagens privadas exigem que cada dispositivo receba o anúncio do outro. Envie um anúncio de cada dispositivo.
- **Ping**: se o **Ping** estiver disponível, um Ping bem-sucedido confirma a comunicação de ida e volta.

### Definição dos pinos Pogo

  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/PogoPin4.png" alt="pir" width={900} height="auto" /></p>

## Recursos

- [Ficha técnica do SenseCAP T1000 Tracker](https://files.seeedstudio.com/products/SenseCAP/SenseCAP_Tracker_T1000_Datasheet.pdf)
- [Teste de consumo e cálculo da duração da bateria do T1000-E para Meshtastic](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/T1000-E%20for%20Meshtastic%20Consumption%20Test%20and%20Battery%20Life%20Calculation.xlsx)
- [UN38.3](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/UN38.3.zip)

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