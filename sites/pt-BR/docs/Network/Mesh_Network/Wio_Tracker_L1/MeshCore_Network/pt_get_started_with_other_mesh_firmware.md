---
description: Guia para gravar o firmware MeshCore no Wio Tracker L1 Pro via USB pela Web ou arrastando e soltando, além da configuração do aplicativo para região LoRa, GPS e envio de mensagens.
title: Primeiros passos com o MeshCore
keywords:
  - Meshcore
image: https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/wio-tracker-l1.webp
slug: /get_started_with_other_mesh_firmware
sku: 114993648,114993649,114993653,114993654
sidebar_position: 3
last_update:
  date: 12/15/2026
  author: Advent Jiang
createdAt: '2026-02-28'
updatedAt: '2026-12-15'
url: https://wiki.seeedstudio.com/pt-br/get_started_with_other_mesh_firmware/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/1-100030144-wio-tracekr-l1-pro-meshcore.jpg" alt="pir" width={800} height="auto" /></p>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Wio-Tracker-L1-Pro-for-Meshcore-p-6717.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
    </a>
</div>

<br></br>

## Gravação do firmware

### Método 1: pelo gravador Web

Conecte seu dispositivo ao computador com um cabo USB. Certifique-se de que o cabo seja compatível com transmissão de dados.

:::warning
Mantenha o cabo USB conectado durante a transmissão de dados, caso contrário, o dispositivo poderá ser danificado.
:::

Acesse o [gravador Web do Meshcore](https://meshcore.io/flasher).

Escolha `Seeed Studio Wio Tracker L1 Pro` no grupo `Community Firmware`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/L1ProMeshcoreSelection.png" alt="pir" width={800} height="auto" /></p>

Escolha `Companion Bluetooth`. Dispositivos com o firmware complementar Bluetooth gravado podem ser conectados ao aplicativo. Se quiser gravar outro firmware, [clique aqui](https://docs.meshcore.io/) para ver o tutorial.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/BluetoothCompanion.png" alt="pir" width={800} height="auto" /></p>

#### Apagar a memória flash

Clique em `Enter DFU Mode` e escolha a porta serial chamada "L1 Pro" ou "TinyUSB serial". Em seguida, clique em `Erase Flash` e escolha a porta serial.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/FlashEraseSe.png" alt="pir" width={800} height="auto" /></p>

Se você clicou em `Erase Flash`, mas não houve resposta, clique novamente em `Enter DFU` e depois em `Erase Flash` para garantir que entrou no modo DFU.

Se você vir "Flashing erase firmware:100%", a memória do dispositivo foi apagada com sucesso.

<p style={{textAlign: 'center'}}><img src=" https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/FlashEraseSuccess.png" alt="pir" width={800} height="auto" /></p>

#### Gravar o firmware

Clique em `Enter DFU Mode` e escolha a porta serial chamada "L1 Pro" ou "TinyUSB". Em seguida, clique em `Flash` e escolha a porta serial.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/FlashEraseSe.png" alt="pir" width={800} height="auto" /></p>

Se você clicou em `Flash`, mas não houve resposta, clique novamente em `Enter DFU` e depois em `Flash` para garantir que entrou no modo DFU.

Quando a barra de progresso estiver completamente preenchida, a gravação estará concluída. Em seguida, o dispositivo será reiniciado automaticamente.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/FlashProgress.png" alt="pir" width={800} height="auto" /></p>

### Método 2: arrastar e soltar

Conecte seu dispositivo ao computador com um cabo USB. Certifique-se de que o cabo seja compatível com transmissão de dados.

:::warning
Mantenha o cabo USB conectado durante a transmissão de dados, caso contrário, o dispositivo poderá ser danificado.
:::

Acesse o [gravador Web do Meshcore](https://meshcore.io/flasher).

Escolha `Seeed Studio Wio Tracker L1 Pro` no grupo `Community Firmware`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/L1ProMeshcoreSelection.png" alt="pir" width={800} height="auto" /></p>

Escolha `Companion Bluetooth`. Dispositivos com o firmware complementar Bluetooth gravado podem ser conectados ao aplicativo. Se quiser gravar outro firmware, [clique aqui](https://docs.meshcore.io/) para ver o tutorial.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/BluetoothCompanion.png" alt="pir" width={800} height="auto" /></p>

#### Apagar a memória flash

Baixe o arquivo UF2.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/EraseUF2.png" alt="pir" width={800} height="auto" /></p>

Pressione duas vezes o botão RST para entrar manualmente no modo DFU. Um disco chamado `TRACKER L1` aparecerá após 10 a 15 s.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/ManualDFU.png" alt="pir" width={800} height="auto" /></p>

Arraste o arquivo UF2 baixado para o disco que apareceu.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/DragDrop.png" alt="pir" width={800} height="auto" /></p>

O disco desaparecerá após a gravação bem-sucedida do firmware. Nesse momento, não há firmware no dispositivo, portanto ele `NOT` será reiniciado automaticamente.

#### Gravar o firmware

Escolha a versão mais recente do firmware.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/VersionSelection.png" alt="pir" width={800} height="auto" /></p>

Baixe o arquivo UF2.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/CompanionUF2Download.png" alt="pir" width={800} height="auto" /></p>

Pressione duas vezes o botão RST para entrar manualmente no modo DFU. Um disco chamado `TRACKER L1` aparecerá após 10 a 15 s.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/ManualDFU.png" alt="pir" width={800} height="auto" /></p>

Arraste o arquivo UF2 baixado para o disco que apareceu.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/L1FlashDragDrop.png" alt="pir" width={800} height="auto" /></p>

O disco desaparecerá após a gravação bem-sucedida do firmware. Nesse momento, não há firmware no dispositivo, portanto ele NÃO será reiniciado automaticamente.

## Configuração

### Ligar o dispositivo

Levante o interruptor de alimentação para ligar o dispositivo.

:::tip
Se o dispositivo não responder quando você pressionar o botão, carregue-o primeiro. Não use um carregador de carregamento rápido.
:::

### Obter o aplicativo

Baixe-o na Google Store ou na Apple Store. Ou [clique aqui](https://meshcore.io/#download) para obter o aplicativo Meshcore.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/MeshcoreAPP.png" alt="pir" width={300} height="auto" /></p>

### Conectar pelo aplicativo

Clique em `Connect` e escolha o dispositivo desejado. O ID padrão do dispositivo é `Meshcore-MAC Address`. O endereço MAC pode ser encontrado na etiqueta na parte inferior do dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/DeviceConnectAn.png" alt="pir" width={600} height="auto" /></p>

Digite o código PIN exibido na tela do dispositivo e clique em `Pair` para conectá-lo.

:::tip
Se a conexão falhar, abra a lista de dispositivos Bluetooth do celular e selecione `forget` ou `Unpair` para o dispositivo. Em seguida, tente conectá-lo novamente.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/Unpair.jpg" alt="pir" width={300} height="auto" /></p>
:::

### Conectar pela interface Web（BLE）

1. Abra o [aplicativo Web MeshCore](https://app.meshcore.nz/) e clique no ícone **Settings**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/meshcorewebblue1.png" alt="pir" width={600} height="auto" /></p>

2. Selecione a aba **BLE** e clique em **Scan Now**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/meshcorewebblue2.png" alt="pir" width={600} height="auto" /></p>

3. Na janela Bluetooth do sistema, selecione seu dispositivo (por exemplo, MeshCore-xxxxxx) e clique em **Pair**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/meshcorewebblue3.png" alt="pir" width={600} height="auto" /></p>

4. Quando solicitado, digite a chave de acesso Bluetooth exibida na tela do dispositivo e clique em **OK**. Essa chave de acesso não é `123456`.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/meshcorewebblue4.png" alt="pir" width={600} height="auto" /></p>

5. Aguarde até que o status mude para conectado e seu nó apareça na interface do MeshCore.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/meshcorewebblue5.png" alt="pir" width={600} height="auto" /></p>

### Configurar o LoRa

Para começar a se comunicar pela rede mesh, você deve definir sua região. Essa configuração controla a faixa de frequência usada pelo dispositivo e deve ser definida de acordo com sua localização.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/SetRegion.png" alt="pir" width={600} height="auto" /></p>

Em seguida, reinicie o dispositivo, caso contrário, a configuração não entrará em vigor.

**Lista de regiões**

|**Código da região**|**Descrição**|**Faixa de frequência (MHz)**|**Ciclo de trabalho (%)**|**Limite de potência (dBm)**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|Não definida|Não aplicável|Não aplicável|Não aplicável|
|US|Estados Unidos|902.0 - 928.0|100|30|
|EU_868|União Europeia 868 MHz|869.4 - 869.65|10|27|

Agora que você definiu a região LoRa no dispositivo, pode continuar configurando qualquer [parâmetro LoRa](https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md#5-general) de acordo com suas necessidades.

### Configurar o GPS

Se quiser usar o GPS, ative-o.

Você pode acessar `Position Settings` no aplicativo para ativar o GPS. Ou pode acessar a página de GPS do dispositivo e pressionar o joystick de quatro direções para ativar ou desativar o GPS.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/GPSSetting.png" alt="pir" width={500} height="auto" /></p>

### Configurar o buzzer

Pressione o botão User três vezes para ligar ou desligar o buzzer.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/User.png" alt="pir" width={500} height="auto" /></p>

### Configurar o sensor

O Wio Tracker L1 vem com o firmware MeshCore `1.12` pré-instalado. O suporte a sensores Grove por meio do conector Grove integrado foi adicionado no firmware `1.13`; a versão mais recente é a `1.16`.

:::note
Os sensores Grove exigem o firmware `1.13` ou posterior. Se o dispositivo ainda estiver executando a versão de fábrica `1.12`, siga o [Método 1 pelo Web Flasher](#método1-pelo-Web-Flasher) e selecione a versão mais recente.
:::

A partir da versão `1.13`, é possível integrar facilmente sensores ambientais — de temperatura, umidade, qualidade do ar e outros — por meio do conector Grove integrado do L1, sem soldagem ou hardware adicional. Conecte um sensor Grove compatível ao conector e ele será reconhecido automaticamente.

## Transmissão de mensagens

Se você tiver dois dispositivos compatíveis e não houver muitos usuários do MeshCore por perto, grave o firmware BLE Companion em ambos para usá-los na comunicação com amigos e familiares próximos.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/Frame.png" alt="pir" width={900} height="auto" /></p>

### Anúncio

O MeshCore permite transmitir manualmente seu nome, posição e chave pública de criptografia, com uma assinatura para evitar falsificações. Ao clicar no botão de anúncio, esses dados são transmitidos por LoRa. O MeshCore chama isso de anúncio. Há duas maneiras de anunciar: "zero saltos" e "inundação".

- **Zero saltos** significa que seu anúncio é transmitido a qualquer pessoa que possa recebê-lo, e nada mais.
- **Inundação** significa que ele é transmitido e depois retransmitido por todos os repetidores que o recebem.

Você pode enviar um anúncio pelo aplicativo. Também pode enviá-lo diretamente na página de anúncios do dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/Advert.png" alt="pir" width={500} height="auto" /></p>

### Mensagem pública

Depois de configurar o LoRa, você pode enviar mensagens no canal principal. Todas as pessoas próximas na mesma faixa de frequência as receberão.

### Mensagem privada

Os dois dispositivos só estabelecem uma conexão quando ambos recebem o anúncio um do outro.

## Perguntas frequentes

### Travado na tela de carregamento

Se o dispositivo permanecer na tela `Loading...` após uma reinicialização e não conseguir se conectar ao aplicativo, a causa pode ser um problema conhecido no MeshCore v1.18.0. O dispositivo não inicia quando a lista de contatos excede sua capacidade e `Overwrite Oldest` está ativado. Esse problema foi corrigido na [v1.19.0](https://github.com/meshcore-dev/MeshCore/pull/3782).

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/l1_meshcore_stuck_loading.jpg" alt="Wio Tracker L1 Pro stuck on the Loading screen" width={300} height="auto" /></p>

**Método 1: Atualizar o firmware**

Conecte o dispositivo ao computador com um cabo USB de dados e pressione duas vezes o botão `RST` para entrar no modo DFU. No [MeshCore Web Flasher](https://flasher.meshcore.io/), escolha `Seeed Studio Wio Tracker L1 Pro` e atualize o firmware `Companion Bluetooth` para a v1.19.0 ou posterior. Não use `Erase Flash` para preservar seus dados existentes sempre que possível.

**Método 2: Apagar e gravar novamente**

Se o dispositivo ainda estiver travado na tela `Loading...`, entre novamente no modo DFU e clique em `Erase Flash` no Web Flasher. Após a conclusão do apagamento, entre novamente no modo DFU e instale o firmware `Companion Bluetooth` (v1.19.0 ou posterior).

:::warning
Apagar a memória flash pode excluir a identidade, os contatos e as configurações do dispositivo.
:::

Se ainda não for possível recuperar o dispositivo, entre em contato com o [suporte técnico](#suporte-técnico--discussão-sobre-o-produto).

### Falha na atualização do firmware / Recuperação OTA

Se o Wio Tracker L1 parar de responder após uma atualização de firmware, tente o seguinte:

1. Conecte o dispositivo ao computador usando um cabo USB de dados e pressione duas vezes o botão Reset para [entrar manualmente no modo DFU](#não-é-possível-entrar-no-DFU--entrando-no-modo-DFU-manualmente).
2. Se a unidade UF2 aparecer, siga o guia de [Gravação de firmware](#gravação-de-firmware) para reinstalar o firmware de aplicativo apropriado.
3. Se ainda não for possível recuperar o dispositivo e houver uma porta serial DFU disponível, siga [Dispositivo inutilizado e recuperação do bootloader](#dispositivo-inutilizado--instalação-do-bootloader) e reinstale o firmware de aplicativo.

Se o dispositivo não conseguir entrar no modo DFU ou não for detectado pelo computador, entre em contato com o suporte técnico.

### Dispositivo inutilizado e recuperação do bootloader {#device-bricked--bootloader-installation}

**Descrição:**

O dispositivo não responde, nenhum LED acende e não é possível pareá-lo com o aplicativo. Se o dispositivo ficar completamente inoperante após a gravação do seu próprio firmware, você também pode tentar reinstalar o bootloader.

O bootloader é restaurado pela porta serial USB (Serial DFU) com `adafruit-nrfutil`.

:::danger note
Durante a gravação, mantenha a conexão do cabo estável e **NÃO** o desconecte — mesmo que o número da porta serial mude.
:::

**Etapa 1: Preparação**

- Um dispositivo da série Wio Tracker L1 (L1 / L1 Pro)
- Um cabo USB de dados que esteja funcionando (não um cabo apenas para carregamento)
- Um computador Windows, macOS ou Linux com Python 3 e pip
- O pacote do bootloader: [Clique aqui para baixar o bootloader](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip) — NÃO extraia o ZIP; o `adafruit-nrfutil` o utiliza como está

**Etapa 2: Instalar o adafruit-nrfutil**

<Tabs>
<TabItem value="windows" label="Windows">

Verifique se o Python 3 e o pip estão disponíveis (se o pip estiver ausente, execute primeiro `python -m ensurepip --upgrade`):

```
python --version
python -m pip --version
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/00_python_pip_check.png" alt="Check Python and pip on Windows" width={600} height="auto" /></p>

Em seguida, instale e verifique (a versão testada para este guia é a `0.5.3.post16`):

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

Se o pip estiver ausente, execute primeiro `python3 -m ensurepip --upgrade`.

</TabItem>

<TabItem value="linux" label="Linux">

Instale o `adafruit-nrfutil` com o pipx:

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

O dispositivo geralmente aparece como `/dev/ttyACM0`; se nada for listado, tente também `ls /dev/ttyUSB*`.

</TabItem>
</Tabs>

**Etapa 4: Gravar o bootloader**

Substitua a porta pela que você encontrou na etapa 3:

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

**Etapa 5: Lidar com a mudança da porta serial**

O comando `--touch 1200` reinicia o dispositivo no modo DFU, portanto a porta serial geralmente muda e o primeiro comando pode parar com um rastreamento de erro como este:

```
Touched serial port COM43
...
FileNotFoundError: could not open port 'COM43'
```

Isso NÃO é uma falha — o dispositivo já entrou no modo DFU em uma NOVA porta. No computador Windows testado, por exemplo, ela mudou de `COM43` para `COM45`:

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

```
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p /dev/ttyACM0 -b 115200 --singlebank
```

</TabItem>
</Tabs>

**Etapa 6: Confirme o resultado**

A gravação foi bem-sucedida quando a saída termina com `Device programmed.`:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/04_flash_success.png" alt="adafruit-nrfutil output ending with Device programmed" width={600} height="auto" /></p>

Depois disso, uma unidade UF2 aparece no seu PC (captura de tela do PC com Windows usado no teste). O rótulo do volume varia conforme a compilação do bootloader — a unidade testada exibiu `XIAO-BOOT` — e NÃO é um critério de sucesso ou falha; não avalie o resultado pelo nome da unidade nem por `INFO_UF2.TXT`:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/05_uf2_drive.png" alt="UF2 drive appears after bootloader flashing" width={600} height="auto" /></p>

**Etapa 7: Reinstale o firmware do aplicativo**

:::warning
Restaurar o bootloader NÃO reinstala o firmware do aplicativo — o dispositivo continua sem um firmware funcional até que você o grave novamente.
:::

Após concluir as etapas acima, siga [Gravação do firmware](https://wiki.seeedstudio.com/pt-br/get_started_with_other_mesh_firmware/#gravação-do-firmware) para gravar o firmware do aplicativo.

**Solução de problemas**

- `adafruit-nrfutil` não é reconhecido após a instalação: adicione o diretório de scripts do usuário do Python ao PATH (`Scripts` no Windows, `bin` no diretório pessoal no macOS); no Linux, reabra o terminal após `pipx ensurepath`.
- Porta ocupada / acesso negado: feche monitores seriais, abas de gravadores de firmware na web, o Arduino IDE ou qualquer outro programa que esteja usando a porta.
- `FileNotFoundError: could not open port ...` após `Touched serial port ...`: o dispositivo entrou no modo DFU em uma nova porta — siga a Etapa 5.
- Não é possível entrar no modo DFU: consulte [Não é possível entrar no modo DFU e como entrar no modo DFU manualmente](https://wiki.seeedstudio.com/pt-br/get_started_with_other_mesh_firmware/#não-é-possível-entrar-no-modo-dfu--entrando-no-modo-dfu-manualmente).

**Recuperação manual por DFU**

Se `--touch 1200` não conseguir colocar o dispositivo no modo DFU (por exemplo, se o firmware não responder), entre nesse modo manualmente: conecte o dispositivo, pressione `Reset` duas vezes (o LED amarelo permanece aceso), encontre a porta serial DFU conforme a Etapa 3 e execute o comando da Etapa 5 nessa porta SEM `--touch 1200`. O resultado bem-sucedido é igual ao da Etapa 6.

### Não é possível entrar no modo DFU e como entrar no modo DFU manualmente

Conecte o dispositivo ao PC e pressione o botão `Reset` duas vezes — o LED amarelo permanece aceso e uma porta serial DFU aparece no PC.

Para gravar o bootloader nesse modo, siga [Dispositivo inutilizado e recuperação do bootloader](https://wiki.seeedstudio.com/pt-br/get_started_with_other_mesh_firmware/#dispositivo-inutilizado--instalação-do-bootloader), mas ignore `--touch 1200` — o dispositivo já está no modo DFU.

### Saindo do modo DFU

Pressione o botão `Reset` uma vez para sair do modo DFU.

### O dispositivo desliga automaticamente

#### Descrição

- Após ligar, o dispositivo desliga ou reinicia automaticamente depois de algum tempo.
- O registro da porta serial funcionou por algum tempo e depois parou.

 Isso pode ser causado pela reinicialização ou pelo desligamento manual e forçado do dispositivo quando ele está nos seguintes estados: sem ter concluído o processo de transmissão de mensagens, durante a configuração......

#### Solução de problemas

[Apague a memória flash](https://wiki.seeedstudio.com/pt-br/get_started_with_other_mesh_firmware/#apagamento-da-memória-flash-1) do firmware

### Restauração de fábrica

Se quiser restaurar as configurações padrão, você pode fazer uma restauração de fábrica. Há dois métodos para fazer isso.

- [Apague a memória flash](https://wiki.seeedstudio.com/pt-br/get_started_with_other_mesh_firmware/#apagamento-da-memória-flash-1) do firmware

- Clique no botão `Factory Reset` no aplicativo. O dispositivo será reiniciado automaticamente com a configuração de fábrica.
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/FactoryReset.jpg" alt="pir" width={400} height="auto" /></p>

### Qualidade do sinal

- **SNR** reflete a qualidade do enlace de comunicação. Dispositivos em condições normais geralmente operam acima de -7 dB. Um dispositivo com SNR inferior a -10 dB apresenta desempenho ruim.

- **RSSI** é determinado conjuntamente pelo dispositivo e pelo ambiente ao seu redor. Um dispositivo em condições normais geralmente opera acima de -110 dBm. Um dispositivo com RSSI inferior a -115 dBm é considerado como tendo desempenho ruim.

    Para obter a melhor qualidade de sinal, use o dispositivo em uma área aberta, sem obstáculos e com o mínimo de interferência.

### Por que um nó não consegue receber minhas mensagens?

Se você recebe regularmente os anúncios de outro nó, mas ele raramente recebe os seus, pode haver um **enlace assimétrico**. Diferenças na potência de transmissão ou interferência perto de um receptor podem tornar uma direção menos confiável. Um único anúncio perdido, por si só, não indica uma falha de hardware.

1. Faça corresponder a frequência, a largura de banda, o fator de espalhamento e a taxa de codificação nos dois rádios.
2. A curta distância e em uma área aberta, revezem-se no envio de um **anúncio zero-hop**. Verifique se há um novo anúncio em cada extremidade. Um anúncio flood pode viajar por repetidores e não confirma um enlace direto.
3. Repita o teste na distância original. Se apenas um rádio deixar de receber anúncios, eleve as antenas ou afaste esse rádio de fontes de interferência e tente novamente.
4. Antes de tentar uma mensagem privada, confirme que os dois rádios receberam os anúncios um do outro. Se o **Ping** estiver disponível, uma resposta confirma a comunicação de ida e volta.

### Antena compatível

Se precisar de uma antena de reposição para o L1 Pro, [clique aqui](https://www.seeedstudio.com/LoRa-Antenna-Kit-for-reTerminal-DM-p-5714.html) para adquirir uma.

## Recursos

- [Bootloader (pacote DFU serial)](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip)
- [(V1) Arquivo de referência para impressão 3D](https://www.printables.com/model/1355571-wio-tracker-l1-pro-for-meshtastic-enclosure-casing)
- [(V2 Novo joystick de quatro direções) Arquivo de referência para impressão 3D](https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1pro%203D%20Enclosure.zip)
- [Desafio de design de gabinete do L1](https://www.hackster.io/contests/SeeedMeshtasticDeviceDesign2025/hardware_applications#challengeNav)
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