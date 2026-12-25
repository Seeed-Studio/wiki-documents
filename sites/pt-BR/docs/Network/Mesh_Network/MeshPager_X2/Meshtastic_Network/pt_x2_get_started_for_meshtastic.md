---
description: Comece a usar a série SenseCAP MeshPager X2 com botões físicos, MUI e Base UI, pareamento Bluetooth, mensagens, GNSS e mapas em microSD.
title: Primeiros passos com Meshtastic
keywords:
  - Série MeshPager X2
  - Meshtastic
slug: /x2_get_started_for_meshtastic
sidebar_position: 1
last_update:
  date: 11/26/2026
  author: Advent Jiang
createdAt: '2026-08-28'
updatedAt: '2026-12-07'
url: https://wiki.seeedstudio.com/pt-br/x2_get_started_for_meshtastic/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

A série SenseCAP MeshPager X2 usa botões físicos para operar duas interfaces do Meshtastic: **MUI**, com páginas gráficas e mapas, e **Base UI**, com telas de informações e menus.

Para especificações, conectores e atribuições de pinos, consulte [Introdução à série SenseCAP MeshPager X2](/pt-br/meshpager_x2_intro/).

:::caution Antes de ligar
Conecte uma antena LoRa compatível com a faixa de operação. Use a bateria especificada para o X2, adequada para **carregamento a 4,4 V**; uma célula com tensão máxima de carga de 4,2 V não é adequada.
:::

## Gravar o firmware

Se o firmware já estiver instalado, prossiga para [Primeiros passos](/pt-br/x2_get_started_for_meshtastic/#primeiros-passos). Se a porta serial do X2 não aparecer ou a ferramenta de gravação não conseguir se conectar, [entre no modo de download manualmente](/pt-br/x2_get_started_for_meshtastic/#entrar-no-modo-de-download-manualmente).

1. Conecte o X2 ao computador com um cabo USB de dados. Abra o [Meshtastic Web Flasher](https://flasher.meshtastic.org/) no Chrome ou Edge para desktop.
2. Clique em **Select Target Device**, pesquise por `MeshPager` e escolha **Seeed MeshPager X2** em **Supported Devices**.

   <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/X2_flasher1.png" alt="Supported Devices list with the Seeed MeshPager X2 card outlined in red" width={2578} height={1552} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

3. Em **Firmware**, selecione uma versão que inclua o X2. Clique em **Flash**, leia as notas da versão e clique em **Continue** se solicitado. A captura de tela mostra uma compilação Nightly como exemplo.

   <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/X2_flasher2.png" alt="Web Flasher with Seeed MeshPager X2 selected and the firmware version selector visible" width={3488} height={1614} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

4. Para uma atualização rotineira de firmware, deixe **Full Erase and Install** desmarcado e clique em **Update**. Uma limpeza completa remove as configurações e os canais. Faça um backup deles antes se precisar de uma instalação limpa.

   <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/meshpager-x2-web-flasher-update.png" alt="MeshPager X2 flash dialog with Full Erase and Install unchecked and the Update button below it" width={1036} height={883} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

5. No seletor de portas do navegador, selecione a porta que apareceu quando você conectou o X2 e clique em **Connect**. No exemplo do macOS abaixo, ela está identificada como **USB JTAG/serial debug unit**.

   <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/X2_flasher3.png" alt="Browser serial port chooser with the USB JTAG/serial debug unit outlined in red" width={3520} height={1624} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

6. Mantenha o cabo conectado até que a ferramenta de gravação informe a conclusão e aguarde o Meshtastic iniciar. A captura de tela mostra a gravação do sistema de arquivos durante uma limpeza e instalação completas.

   <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/X2_flasher4.png" alt="Web Flasher showing the filesystem write at 100% during a full erase and install" width={3614} height={1788} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

Para uma versão baixada, você pode [gravar as imagens do X2 com a ferramenta de navegador da Espressif](/pt-br/x2_get_started_for_meshtastic/#gravar-uma-versão-com-esptool-js). Para instruções de linha de comando, consulte [Instalação manual de firmware com esptool](/pt-br/x2_get_started_for_meshtastic/#instalação-manual-de-firmware).

:::caution Use somente firmware do X2
Use o firmware para **Seeed MeshPager X2** (`seeed_meshpager_x2`) e siga as instruções fornecidas com a imagem. Ative a limpeza completa somente quando necessário e faça um backup das configurações antes.
:::

### Entrar no modo de download manualmente

1. Com o USB desconectado, mantenha pressionados os botões **Liga/Desliga** (no lado direito do X2) e **Voltar** (à direita do direcional).
2. Mantenha os dois botões pressionados enquanto conecta o X2 ao computador com um cabo USB-C de dados.
3. Mantenha os dois botões pressionados por **mais 1 segundo**.
4. Solte os dois botões. Deixe o cabo conectado.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/meshpager-x2-download-mode.webp" alt="Holding the side Power button and front Return button while connecting USB-C, then releasing both buttons after one second" width={800} height={520} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

Abra novamente a lista de portas da ferramenta de gravação e selecione a porta serial do X2. O nome da porta pode ter mudado.

## Primeiros passos

### Ligar e navegar

1. Conecte uma **fonte USB regulada de 5 V** à porta USB-C para carregar a bateria.
2. Use a tecla **Liga/Desliga** para iniciar o X2. Para sair da tela de carregamento, solte a tecla Liga/Desliga e mantenha-a pressionada por aproximadamente **5 segundos**.
3. Aguarde o carregamento da Base UI ou da MUI.

Com o USB conectado, desligar o X2 pode fazê-lo retornar à tela de carregamento.

#### Reinicialização forçada

Para forçar a reinicialização do X2, **pressione Liga/Desliga e conecte um cabo USB-C (Tipo C) energizado ao mesmo tempo**.

### Controles dos botões

| Tecla | Base UI | MUI |
| --- | --- | --- |
| Cima / Baixo | Navega por itens de menu, nós ou conversas. Na tela inicial, abre o editor de mensagens. | Destaca ícones de navegação ou controles. |
| Esquerda / Direita | Alterna entre telas de informações ou move entre as teclas do teclado. | Direita abre uma página destacada. Dentro de uma página, alterna entre abas, ajusta controles deslizantes ou move entre as teclas do teclado. |
| Confirmar (tecla laranja esquerda) | Abre o menu de uma tela ou seleciona um item. | Ativa o item destacado. |
| Manter Confirmar pressionado | Executa a ação de pressionamento longo do controle selecionado, quando disponível. | Executa a ação de pressionamento longo do controle selecionado, quando disponível. |
| Voltar | Cancela a entrada ou fecha um menu. | Fecha um teclado, lista ou caixa de diálogo, ou volta um nível. |
| Liga/Desliga | Pressionamento curto: apaga/ativa a tela. Manter pressionado por aproximadamente 4 segundos: desliga. | Pressionamento curto: apaga/ativa a tela. Manter pressionado por aproximadamente 4 segundos: desliga. |

Neste guia, **selecionar** significa destacar um item com as teclas direcionais e pressionar **Confirmar**. **Confirmar** é a tecla laranja abaixo da tela, à esquerda, marcada com uma linha horizontal. **Esquerda/Direita** referem-se ao direcional.

### Alternar interfaces

Escolha abaixo a direção da alternância. Não é necessário gravar o firmware novamente.

<div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', margin: '1.5rem 0'}}>
  <figure style={{textAlign: 'center', margin: 0, width: '280px', maxWidth: '100%'}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-142916.png" alt="Close-up of MeshPager X2 Base UI showing battery, node, satellite, and channel-utilization information" width={1276} height={1010} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>Base UI</strong> — telas de informações e menus.</figcaption>
  </figure>
  <figure style={{textAlign: 'center', margin: 0, width: '280px', maxWidth: '100%'}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-142835.png" alt="Close-up of MeshPager X2 MUI showing the Home page and navigation icons along the left edge" width={1546} height={1172} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>MUI</strong> — páginas gráficas e mapas.</figcaption>
  </figure>
</div>

<Tabs groupId="x2-ui-switch">
<TabItem value="base-to-mui" label="Da Base UI para a MUI">

1. Use Esquerda/Direita para chegar a **System** e pressione Confirmar.
2. Selecione **Reboot/Shutdown → Switch to MUI → Yes**.
3. Aguarde o X2 reiniciar na MUI.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <video controls playsInline muted preload="none" poster="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-to-mui-poster.jpg" width={360} height={640} style={{maxWidth: '100%', height: 'auto'}} aria-label="MeshPager X2 demonstration: select Switch to MUI in Base UI and confirm the restart">
    <source src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-to-mui.mp4" type="video/mp4" />
    <a href="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-to-mui.mp4">Baixe a demonstração da Base UI para a MUI.</a>
  </video>
  <figcaption>Da Base UI para a MUI. O vídeo termina durante a reinicialização.</figcaption>
</figure>

</TabItem>
<TabItem value="mui-to-base" label="Da MUI para a Base UI">

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem', margin: '1.5rem 0'}}>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-bluetooth-menu-portrait.jpg" alt="X2 MUI Settings and Tools screen with red outlines around the Settings icon and Reboot / Shutdown menu entry" width={900} height={1100} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>1. Abra o menu.</strong> Destaque Settings na barra de navegação e pressione Direita para acessá-lo. Selecione Reboot / Shutdown e pressione Confirmar.</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-bluetooth-select-portrait.jpg" alt="X2 reboot menu with red outlines around the Bluetooth icon and left orange Confirm key used to switch to Base UI" width={900} height={1100} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>2. Mantenha Confirmar pressionado para alternar a interface.</strong> Use Esquerda/Direita para destacar o ícone Bluetooth. <strong>Mantenha Confirmar pressionado (a tecla laranja esquerda)</strong> até que a caixa de diálogo <strong>Reboot into BaseUI?</strong> apareça e solte a tecla.</figcaption>
  </figure>
</div>

**3. Confirme a reinicialização.** Selecione **OK** e aguarde o X2 reiniciar na Base UI.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <video controls playsInline muted preload="none" poster="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-to-base-poster.jpg" width={360} height={640} style={{maxWidth: '100%', height: 'auto'}} aria-label="MeshPager X2 demonstration: hold Confirm on the MUI Bluetooth icon and confirm the switch to Base UI">
    <source src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-to-base.mp4" type="video/mp4" />
    <a href="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-to-base.mp4">Baixe a demonstração da mudança de MUI para Base UI.</a>
  </video>
  <figcaption>De MUI para Base UI. O vídeo termina durante a reinicialização.</figcaption>
</figure>

</TabItem>
</Tabs>

### Conexão com o celular

**Etapa 1. Ative o Bluetooth no X2.**

<Tabs groupId="x2-ui-mode">
<TabItem value="base" label="Base UI">

O Bluetooth é ativado após a mudança de MUI. Para ativá-lo manualmente, abra **System**, pressione Confirm e selecione **Bluetooth Toggle**. Reinicie se solicitado. Se o Wi-Fi impedir o pareamento Bluetooth, desative o Wi-Fi primeiro.

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', maxWidth: 640, margin: '1.5rem auto'}}>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-ui-home.png" alt="X2 Base UI Home screen with BT off and the example node name outlined in red" width={900} height={1200} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>1. Verifique o status do Bluetooth.</strong> <code>BT off</code> significa que o Bluetooth está desativado. O nome do nó mostrado aqui é um exemplo; procure seu próprio X2 no aplicativo.</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-ui-bluetooth-toggle.png" alt="X2 Base UI System Action menu with Bluetooth Toggle and the left orange Confirm key outlined in red" width={900} height={1200} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>2. Ative o Bluetooth.</strong> Na tela System, pressione Confirm, selecione Bluetooth Toggle e siga as instruções de reinicialização, se houver.</figcaption>
  </figure>
</div>

</TabItem>
<TabItem value="mui" label="MUI">

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem', margin: '1.5rem 0'}}>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-bluetooth-menu-portrait.jpg" alt="X2 MUI Settings and Tools screen with red outlines around the Settings icon and Reboot / Shutdown menu entry" width={900} height={1100} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>1. Abra o menu.</strong> Acesse Settings, selecione Reboot / Shutdown e pressione Confirm.</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-bluetooth-select-portrait.jpg" alt="X2 reboot menu with red outlines around the Bluetooth icon and left orange Confirm key" width={900} height={1100} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>2. Entre no modo de conexão Bluetooth.</strong> Use as teclas esquerda/direita para destacar o ícone Bluetooth e pressione brevemente Confirm (a tecla laranja à esquerda).</figcaption>
  </figure>
</div>

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-145102.png" alt="MeshPager X2 MUI Bluetooth connection screen showing the Bluetooth icon, Programming mode label, and a six-digit pairing PIN" width={480} height={341} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  <figcaption><strong>3. Aguarde o PIN de pareamento.</strong> A tela de conexão Bluetooth exibe Programming mode e um PIN de seis dígitos.</figcaption>
</figure>

:::caution Retornar à MUI
Após a configuração, pressione **Confirm** para retornar à MUI.
:::

</TabItem>
</Tabs>

**Etapa 2. Baixe o aplicativo Meshtastic**

[Clique aqui](https://meshtastic.org/downloads/) para baixar o aplicativo Meshtastic para **iOS** ou **Android**.

**Etapa 3. Faça o pareamento com o dispositivo**

Ative o Bluetooth no celular, abra o aplicativo Meshtastic e conceda as permissões solicitadas para Bluetooth ou dispositivos próximos. As capturas de tela abaixo ilustram o fluxo no aplicativo; selecione o nome do dispositivo X2 na lista.

<Tabs groupId="x2-phone-os">
<TabItem value="ios" label="iOS">

1. Abra o painel **Bluetooth** no aplicativo Meshtastic e selecione seu X2 em **Available Radios**.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connect-radio.png" alt="Meshtastic iOS app Bluetooth panel with an example radio highlighted under Available Radios" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

2. Digite o código exibido na tela do X2 e toque em **Pair** para conectar. Se você configurou um PIN fixo, use esse PIN.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/pair1.png" alt="iOS Bluetooth pairing request showing the PIN entry field and Pair button" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
<TabItem value="android" label="Android">

1. Abra o painel **Connection** no aplicativo Meshtastic, escolha **BLE** e selecione seu X2 na lista de dispositivos.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndroidX1Connection.png" alt="Meshtastic Android app Connection panel with BLE selected and nearby radios listed" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

2. Digite o código exibido na tela do X2 e toque em **OK** para conectar. Se você configurou um PIN fixo, use esse PIN.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/CodePairingPhone.png" alt="Android Bluetooth pairing request with a PIN entry field and the OK button highlighted" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
</Tabs>

Aguarde o carregamento da configuração do dispositivo antes de alterar as configurações.

### Configurar LoRa

Antes de se comunicar pela rede mesh, defina sua **região**. Essa configuração controla a faixa de frequência usada pelo dispositivo e deve corresponder à sua localização, ao hardware de rádio de **863–928 MHz** do X2 e à sua antena.

**Lista de regiões**

| **Código da região** | **Descrição** | **Faixa de frequência (MHz)** | **Ciclo de trabalho (%)** | **Limite de potência (dBm)** |
| :---: | :---: | :---: | :---: | :---: |
| UNSET | Não definida | N/A | N/A | N/A |
| US | Estados Unidos | 902.0 - 928.0 | 100 | 30 |
| EU_868 | União Europeia 868 MHz | 869.4 - 869.65 | 10 | 27 |

Consulte [Região LoRa por país](https://meshtastic.org/docs/configuration/region-by-country/) para obter uma lista mais abrangente. Os limites de potência acima são os limites regionais do Meshtastic; a potência real de transmissão do X2 também depende de seu hardware e firmware.

:::info Ciclo de trabalho EU_868
EU_868 tem um **limite de ciclo de trabalho de 10%**, calculado a cada minuto em uma janela móvel de uma hora. Se o dispositivo atingir esse limite, ele interromperá a transmissão até que ela seja permitida novamente.
:::

<Tabs groupId="x2-lora-method">
<TabItem value="base" label="Base UI">

1. Use as teclas esquerda/direita para acessar **LoRa** e pressione Confirm.
2. Selecione **LoRa Region**, escolha sua região e confirme as solicitações exibidas.

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', maxWidth: 640, margin: '1.5rem auto'}}>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-ui-lora-region.png" alt="X2 Base UI LoRa Actions menu with LoRa Region and the Confirm key outlined in red" width={900} height={1200} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>Abra as configurações de região.</strong> Selecione LoRa Region e escolha a região correspondente à sua localização na próxima tela.</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-ui-lora-info.png" alt="X2 Base UI LoRa Info screen showing the example US region, LongTurbo preset, frequency, and a BLE identifier" width={900} height={1200} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>Verifique a configuração atual.</strong> LoRa Info mostra a região, a predefinição do modem e a frequência. Este exemplo usa US / LongTurbo; use as configurações adequadas à sua localização e ao seu grupo.</figcaption>
  </figure>
</div>

O identificador **BLE** de quatro caracteres em LoRa Info é um identificador do dispositivo, não o PIN de pareamento Bluetooth. Ao parear, use o PIN exibido na solicitação de pareamento do X2 ou o PIN fixo configurado.

</TabItem>
<TabItem value="mui" label="MUI">

1. Acesse **Settings → Region**.
2. Escolha sua região e selecione **OK**. Reinicie se solicitado.

</TabItem>
<TabItem value="phone" label="Configurar no celular">

Conecte o aplicativo Meshtastic ao X2 e aguarde o carregamento da configuração. Escolha as instruções para seu celular:

<Tabs groupId="x2-phone-os">
<TabItem value="ios" label="iOS">

1. Se o aplicativo exibir **Set LoRa Region** na página de conexão, toque nessa opção. Caso contrário, abra **LoRa** na configuração do dispositivo em **Settings**.
2. Defina **Region** de acordo com sua localização e salve a configuração.
3. Reconecte se o X2 reiniciar e verifique se a região não está mais como **UNSET**.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/set-region.png" alt="Meshtastic iOS app LoRa configuration and region selection" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
<TabItem value="android" label="Android">

1. Abra **Radio Configuration → LoRa** no menu do aplicativo.
2. Escolha sua **Region** e salve a configuração.
3. Reconecte se o X2 reiniciar e verifique a região selecionada.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndridLorasetting.jpg" alt="Meshtastic Android app LoRa settings with the region selector" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
</Tabs>

As capturas de tela ilustram o fluxo de uso do aplicativo no celular. Selecione o X2 conectado; os nomes dos menus podem variar entre as versões do aplicativo.

</TabItem>
</Tabs>

Para se comunicar com outros nós, use os mesmos valores de **predefinição do modem, slot de frequência, nome do canal e chave pré-compartilhada**. Você pode definir essas configurações ou importar a configuração de canal do seu grupo no aplicativo para celular.

As configurações de potência de transmissão e ciclo de trabalho devem estar em conformidade com as regulamentações locais. Consulte a [configuração LoRa do Meshtastic](https://meshtastic.org/docs/configuration/radio/lora/) para obter detalhes.

### Uso do mapa

<span id="microsd-and-offline-maps"></span>
<span id="wi-fi"></span>

Use a MUI para visualizar mapas. Para obter sua localização atual, ative o GPS e aguarde a obtenção de uma posição ao ar livre; consulte [Configurar o GPS](/pt-br/x2_get_started_for_meshtastic/#configurar-gps).

<Tabs groupId="x2-map-mode">
<TabItem value="offline" label="Mapa offline">

Mapas offline exigem a **MUI** e um cartão microSD.

**Etapa 1. Prepare o cartão.**

1. Faça backup do cartão antes de formatá-lo; a formatação apaga seu conteúdo. Prepare o cartão com **particionamento MBR e FAT32**.
2. Baixe um arquivo ZIP de estilo do [kit inicial de mapas da Meshtastic UI](https://github.com/meshtastic/device-ui/tree/master/maps), como `osm.zip` ou `atlas.zip`.
3. Extraia o arquivo para a raiz do cartão, preservando as pastas contidas nele. Verifique o caminho resultante em vez de adicionar outra pasta `maps` ao redor dos arquivos extraídos:

```text
microSD root/
└── maps/
    └── <style>/
        └── <zoom>/
            └── <x>/
                └── <y>.png
```

Por exemplo, um estilo chamado `osm` deve ficar em `/maps/osm/`. Evite um nível extra de pasta, como `/maps/maps/osm/`.

4. Ejete o cartão com segurança após a conclusão da cópia.

:::tip Comece com um mapa geral
Os arquivos oficiais do kit inicial contêm blocos de mapa do mundo todo nos **níveis de zoom 1 a 6**. Reduza o zoom para o nível 6 ou inferior para verificar se o mapa carrega. Para obter detalhes em nível de rua, baixe blocos que cubram sua área em níveis de zoom mais altos; o kit inicial, por si só, não inclui esses detalhes. Consulte as [instruções para baixar mapas](https://github.com/meshtastic/device-ui/tree/master/maps#downloading-tiles).
:::

**Etapa 2. Insira o cartão e abra o mapa.**

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-142948.png" alt="MeshPager X2 microSD card slot with the outer cover removed" width={600} height={242} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  <figcaption>Slot para cartão microSD do X2.</figcaption>
</figure>

1. Desligue o X2 e desconecte o USB antes de inserir ou remover o cartão.
2. Insira o cartão microSD completamente, ligue o X2 e acesse a MUI.
3. Para obter sua localização atual, ative o GNSS e aguarde a obtenção de uma posição ao ar livre.
4. Acesse **Map** e selecione o estilo correspondente aos seus blocos de mapa.

Os blocos de mapa baixados funcionam sem Wi-Fi ou serviço de telefonia celular.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-151638.png" alt="MeshPager X2 MUI Locations Map showing street tiles, location markers, zoom buttons, and navigation controls" width={600} height={455} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  <figcaption>Mapa da MUI com marcadores de localização, zoom e controles de navegação.</figcaption>
</figure>

**Etapa 3. Navegue com os botões.**

| Estado do mapa | Operação |
| --- | --- |
| Explorar | Use as teclas direcionais para deslocar o mapa. |
| Abrir controles | Pressione Confirmar. |
| Zoom ou posição | Use Cima/Baixo para destacar um controle e pressione Confirmar. |
| Voltar ao mapa | Pressione Voltar. |
| Voltar à barra de navegação | Pressione Voltar novamente. |

</TabItem>
<TabItem value="online" label="Mapa online">

**Etapa 1. Ative o GPS.**

Abra **Home**, destaque o **controle de localização/GPS** e mantenha Confirmar pressionado para ativar o GNSS, caso esteja desativado. Reinicie se solicitado e aguarde a obtenção de uma posição ao ar livre.

**Etapa 2. Configure e ative o Wi-Fi.**

Na MUI, abra **Settings → Wi-Fi**, insira o nome da rede Wi-Fi (**WiFi SSID**) e a senha (**WiFi pre-shared Key**) e selecione **OK**. Você pode configurar ambos diretamente no dispositivo.

:::tip
Conecte-se a uma rede Wi-Fi de **2,4 GHz**. Redes Wi-Fi de **5 GHz** não são compatíveis.
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiSetting.png" alt="MUI Wi-Fi settings with the network name, password, and OK button highlighted" width={450} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

Em **Home**, um ícone de Wi-Fi cinza com **0.0.0.0** indica que o Wi-Fi está desativado. Um ícone de Wi-Fi branco com um endereço IP atribuído indica que está conectado.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiStatus.png" alt="MUI Home screen comparing disabled Wi-Fi with 0.0.0.0 and connected Wi-Fi with an assigned IP address" width={900} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

Mantenha o **ícone de Wi-Fi** pressionado para ativar ou desativar o Wi-Fi. No X2, destaque o ícone com as teclas direcionais e **mantenha Confirmar pressionado (a tecla laranja à esquerda)** para executar o pressionamento longo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiSwitchMUI.png" alt="MUI Home screen with the Wi-Fi icon highlighted for a long press to change its state" width={450} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

O modo de conexão Bluetooth desativa o Wi-Fi. Ative-o novamente após retornar à MUI, se necessário. Mapas online exigem que a rede Wi-Fi tenha acesso à internet.

**Etapa 3. Visualize o mapa.**

Abra **Map** e aguarde o carregamento dos blocos de mapa. Mantenha o Wi-Fi conectado à internet enquanto carrega novas áreas.

</TabItem>
</Tabs>

### Enviar e ler mensagens

<Tabs groupId="x2-ui-mode">
<TabItem value="base" label="Interface básica">

**Escrever uma mensagem**

1. Use Esquerda/Direita para acessar a tela de informações **Home**.
2. Pressione Cima ou Baixo para abrir o editor de mensagens.
3. Selecione **[Select Destination]** e escolha um canal ou nó.
4. Selecione uma mensagem predefinida para enviá-la ou **[-- Free Text --]** para abrir o teclado.
5. Use as teclas direcionais e Confirmar para inserir caracteres. Use a tecla de apagar do teclado para excluir.
6. Selecione a tecla **Enter** do teclado para enviar. **Voltar** cancela a entrada.

Você também pode abrir o editor na tela **Messages**: pressione Confirmar e selecione **New Preset Msg** no menu **Message Action**. Verifique o destino antes de escolher uma mensagem predefinida ou inserir texto livre.

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', maxWidth: 640, margin: '1.5rem auto'}}>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-ui-new-preset-message.png" alt="X2 Base UI Message Action menu with New Preset Msg and the Confirm key outlined in red" width={900} height={1200} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>Abra o editor de mensagens.</strong> Em Messages, pressione Confirmar e selecione New Preset Msg. Escolha o destino e uma mensagem predefinida ou selecione Free Text para abrir o teclado.</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-ui-keyboard.png" alt="X2 Base UI free-text keyboard with the character keys and ENTER outlined in red, addressed to the example LongTurbo channel" width={900} height={1200} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>Digite e envie.</strong> Verifique o destinatário ao lado de <code>To:</code>, use as teclas direcionais e Confirmar para digitar e selecione ENTER para enviar. LongTurbo é o destino de exemplo.</figcaption>
  </figure>
</div>

Se o editor não estiver disponível, ative o módulo **Canned Message** no aplicativo para celular e use um firmware com suporte a teclado na tela.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-151656.png" alt="MeshPager X2 Base UI showing the Message sent to LongFast confirmation" width={480} height={390} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  <figcaption>Interface básica: mensagem enviada ao canal LongFast.</figcaption>
</figure>

**Ler mensagens**

Use Esquerda/Direita para acessar a tela de mensagens, Cima/Baixo para percorrer as conversas e Confirmar para abrir as ações da conversa.

</TabItem>
<TabItem value="mui" label="MUI">

**Iniciar uma mensagem direta pela lista de nós**

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem', margin: '1.5rem 0'}}>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-node-select.png" alt="X2 node list with red outlines around the Nodes icon, selected node 9028, direction Right, and the left orange Confirm key" width={940} height={1270} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>1. Selecione um nó.</strong> Destaque Nodes na barra de navegação e pressione Direita para acessar a lista. Use Cima/Baixo para selecionar um nó e mantenha Confirmar pressionado (a tecla laranja à esquerda) até que a conversa seja aberta.</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-open-keyboard.png" alt="X2 conversation with red outlines around recipient Meshtastic 9028, the keyboard icon, and the orange Confirm key" width={925} height={1215} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>2. Abra o teclado.</strong> Verifique o nome do destinatário na parte superior. Mova o foco para o campo de texto, pressione Direita para destacar o ícone do teclado e pressione Confirmar para abri-lo.</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-type-send.png" alt="X2 on-screen keyboard with red outlines around the typed letter w, the keyboard, and the lower-right submit checkmark" width={825} height={1085} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>3. Digite e envie.</strong> Use as teclas direcionais para selecionar os caracteres e pressione Confirm para inseri-los. Selecione a marca de confirmação no canto inferior direito e pressione Confirm para enviar.</figcaption>
  </figure>
</div>

<figure style={{maxWidth: 320, margin: '1.5rem auto', textAlign: 'center'}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-message-sent.png" alt="X2 conversation after submission, with red outlines around recipient Meshtastic 9028 and the outgoing message w" width={770} height={1065} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>4. Veja a mensagem enviada.</strong> O teclado é fechado e a mensagem enviada aparece na conversa. Neste exemplo, <code>w</code> é enviado para Meshtastic 9028.</figcaption>
</figure>

Para conversar em um canal, abra **Channels** e selecione um canal. Para voltar a uma conversa existente, abra **Messages** e selecione a conversa.

**Return** fecha o teclado sem enviar; pressione novamente para voltar à lista de conversas.

<h4 id="mute-and-unmute-a-channel">Silenciar e reativar as notificações de um canal</h4>

1. Destaque **Channels** na barra de navegação e pressione **Right** para acessar a lista de canais. Use as teclas para cima e para baixo para destacar um canal configurado, como **LongTurbo** neste exemplo.
2. **Mantenha Confirm pressionado** (a tecla laranja à esquerda) até que o ícone de sino se transforme em um **sino laranja riscado** e solte a tecla. As notificações do canal agora estão silenciadas.
3. Para reativar as notificações do mesmo canal, **mantenha Confirm pressionado novamente** até que o **sino branco** reapareça e solte a tecla.

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', margin: '1.5rem 0'}}>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-channel-select.png" alt="X2 Group Channels page with red outlines around the Channels icon, selected LongTurbo channel, and left orange Confirm key" width={1080} height={1680} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>1. Selecione o canal.</strong> Mantenha a tecla laranja Confirm à esquerda pressionada para alterar o estado de silenciamento.</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-channel-muted.png" alt="Selected LongTurbo channel with an orange crossed-out bell outlined in red after holding Confirm" width={1080} height={1680} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>2. Silenciado.</strong> O sino laranja riscado indica que as notificações do canal estão silenciadas.</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-channel-unmuted.png" alt="Selected LongTurbo channel with a white bell outlined in red after holding Confirm again" width={1080} height={1680} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>3. Notificações reativadas.</strong> Mantenha Confirm pressionado novamente para restaurar o sino branco e ativar as notificações do canal.</figcaption>
  </figure>
</div>

</TabItem>
</Tabs>

Para trocar mensagens diretas, os dispositivos precisam primeiro trocar informações dos nós e chaves públicas.

## Uso avançado

<span id="advanced-tutorial"></span>

### Grave uma versão com esptool-js

A ferramenta da Espressif para navegador permite selecionar cada imagem de uma versão do Meshtastic e especificar seu endereço de gravação. O exemplo abaixo usa **Seeed MeshPager X2** e **Meshtastic 2.8.3.65961e2 Alpha**.

1. Baixe e extraia o [ZIP do firmware ESP32-S3 para esta versão](https://github.com/meshtastic/firmware/releases/download/v2.8.3.65961e2/firmware-esp32s3-2.8.3.65961e2.zip). Mantenha as três imagens do mesmo ZIP.
2. Feche qualquer ferramenta de gravação ou monitor serial que esteja usando o X2. Com o USB desconectado, mantenha **Power** e **Return** pressionados ao mesmo tempo e conecte um cabo USB de dados. Após um segundo, solte os dois botões. [Veja a demonstração dos botões](/pt-br/x2_get_started_for_meshtastic/#entrar-no-modo-de-download-manualmente).
3. Abra o [esptool-js da Espressif](https://espressif.github.io/esptool-js/) no Chrome ou Edge para computador. Clique em **Connect**, selecione a porta serial do X2 e verifique se a página identifica um **ESP32-S3**.
4. Selecione o arquivo `.factory.bin` na primeira linha. Clique em **Add File** duas vezes e preencha as três linhas conforme mostrado.

   | Endereço de gravação | Arquivo |
   | --- | --- |
   | `0x0000` | `firmware-seeed_meshpager_x2-2.8.3.65961e2.factory.bin` |
   | `0x650000` | `mt-esp32s3-ota.bin` |
   | `0xC90000` | `littlefs-seeed_meshpager_x2-2.8.3.65961e2.bin` |

   Para outra versão, consulte o arquivo `.mt.json` do X2 e o script de instalação nesse ZIP. O script informa o endereço da imagem de fábrica. O manifesto lista os endereços de OTA e do sistema de arquivos em `part` e os nomes dos arquivos correspondentes em `files`.

5. Deixe **Flash Mode**, **Flash Frequency** e **Flash Size** definidos como **keep**. Deixe **Erase all** desmarcado, conforme mostrado abaixo. A gravação da imagem LittleFS substitui o sistema de arquivos do dispositivo, portanto faça backup das configurações ou dos canais necessários. Selecione **Erase all** somente se quiser apagar toda a memória flash antes da programação.

   <figure style={{textAlign: 'center', margin: '1rem 0'}}>
     <a href="https://files.seeedstudio.com/wiki/MeshPagerX2/20261207-153606.jpg" target="_blank" rel="noopener noreferrer">
       <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/20261207-153606.jpg" alt="ESP Tool connected to an ESP32-S3 with the factory, OTA, and LittleFS images at 0x0000, 0x650000, and 0xC90000. Erase all is unchecked." width={2542} height={1690} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
     </a>
     <figcaption>O navegador abrevia os nomes dos arquivos de fábrica e LittleFS nesta visualização. Use os nomes completos da tabela acima ao selecionar esses arquivos.</figcaption>
   </figure>

6. Clique em **Program** e mantenha o USB conectado até que as três gravações sejam concluídas com sucesso. Clique em **Disconnect**. Quando o Meshtastic iniciar, verifique a versão do firmware nas informações do dispositivo ou no registro de inicialização. Neste exemplo, ela deve ser `2.8.3.65961e2`.

**Se a tela permanecer preta após a programação**, verifique o registro serial. `waiting for download` significa que o ESP32-S3 ainda está no modo de download da ROM. Para iniciar o firmware instalado, desconecte o monitor serial, desconecte o USB e deixe **Return** solto. Pressione **Power** enquanto reconecta o USB e depois solte-o. Se a tela de carregamento aparecer, mantenha **Power** pressionado novamente por cerca de cinco segundos. Se o dispositivo ainda não iniciar, salve o registro de programação e as primeiras linhas do registro de inicialização antes de tentar outra gravação.

### Conectar pelo site

<span id="connect-via-web-client"></span>

Use o [cliente web do Meshtastic](https://client.meshtastic.org/) para ler mensagens, enviar texto e configurar seu nó em um navegador. Use o **Chrome ou Edge** para computador com um firmware compatível com o método de conexão selecionado. A compatibilidade varia conforme o navegador; consulte o [guia de compatibilidade do cliente web](https://meshtastic.org/docs/software/web-client/).

**Etapa 1. Abra o cliente web.**

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshtasticWeb.png" alt="Meshtastic Web Client landing page" width={1000} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

**Etapa 2. Adicione uma conexão.** Selecione **New Connection**. As capturas de tela ilustram o fluxo de uso do cliente; os nomes dos dispositivos e os números das portas são exemplos. Selecione seu próprio X2 ao conectar.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteAddNewConnection.png" alt="New Connection button in the Meshtastic Web Client" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

**Etapa 3. Escolha um método de conexão.**

<Tabs groupId="x2-web-connection">
<TabItem value="bluetooth" label="Bluetooth">

1. Ative o Bluetooth no X2. No MUI, entre no modo de conexão Bluetooth descrito em [Conexão com o celular](/pt-br/x2_get_started_for_meshtastic/#conexão-com-o-celular).
2. Desconecte o aplicativo do celular do X2 para que o navegador possa se conectar.
3. Selecione **Bluetooth** no cliente web e escolha o X2 no seletor de dispositivos do navegador. Conclua o pareamento se solicitado.
4. Aguarde o carregamento da configuração do nó e abra um canal ou uma conversa.

</TabItem>
<TabItem value="serial" label="Serial USB">

1. Inicie o X2 com o Meshtastic em execução e conecte-o usando um cabo USB de **dados**. O modo de download de firmware é destinado à gravação, não ao uso do cliente web.
2. Feche o Web Flasher, os monitores seriais e outros aplicativos que estejam usando a porta serial do X2.
3. Selecione **Serial** no cliente web, escolha **New device** se solicitado e selecione a porta USB do X2 no seletor de dispositivos do navegador.
4. Aguarde o carregamento da configuração do nó e abra um canal ou uma conversa.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteSerialConnection.png" alt="Meshtastic Web Client serial connection and browser serial-port picker" width={1000} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

O dispositivo USB pode aparecer como **USB JTAG/serial debug unit**. Se você reconectar o X2 ou trocar de porta USB, selecione novamente a porta atual.

</TabItem>
</Tabs>

**Etapa 4. Verifique a conexão.** Selecione o dispositivo adicionado para conectá-lo, caso ainda não esteja conectado. O cliente exibirá o status do nó e carregará sua configuração. Abra a visualização de mensagens para selecionar um canal ou uma conversa com um nó.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteConnectionSuccess.png" alt="Example node shown as connected in the Meshtastic Web Client" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

### Configurar o GPS

<span id="gnss-positioning"></span>

Use o X2 ao ar livre, com uma visão desobstruída do céu, e aguarde a obtenção de uma posição por satélite.

<Tabs groupId="x2-ui-mode">
<TabItem value="base" label="Interface básica">

Use as teclas esquerda/direita para acessar **Position**, pressione Confirm e selecione **On/Off Toggle → Enabled**.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-151648.png" alt="MeshPager X2 Base UI Position screen showing satellite count, latitude, longitude, and altitude" width={480} height={407} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  <figcaption>Tela de posição da interface básica.</figcaption>
</figure>

</TabItem>
<TabItem value="mui" label="MUI">

Acesse **Home** e destaque o **controle de localização/GPS**. Se o GNSS estiver desativado, mantenha Confirm pressionado para ativá-lo. Reinicie se solicitado.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-151629.png" alt="MeshPager X2 MUI Home page with the location control selected and coordinates, satellite count, and altitude displayed" width={480} height={385} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  <figcaption>Status de localização da MUI na página inicial.</figcaption>
</figure>

</TabItem>
</Tabs>

**Configurar no celular**

Conecte o aplicativo Meshtastic ao X2, abra **Position** nas configurações de rádio do dispositivo e ajuste as opções abaixo. Salve as alterações e reconecte-se se o dispositivo reiniciar.

| Configuração | O que controla |
| --- | --- |
| GPS Mode | Ativa ou desativa o receptor GNSS do X2. |
| GPS Update Interval | A frequência com que o dispositivo solicita uma nova posição GNSS. |
| Position Broadcast Interval | A frequência com que o dispositivo transmite sua posição pela rede mesh. |
| Smart Position | Permite transmissões de posição com base no movimento, sujeitas aos limites configurados. |
| Fixed Position | Usa uma localização fixa. Desative esta opção quando quiser que a localização do dispositivo acompanhe seu movimento. |

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS.png" alt="Meshtastic phone app Position settings for GPS updates and position broadcasts" width={500} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

Intervalos menores podem fornecer atualizações mais frequentes, mas aumentam o consumo de energia ou o tráfego na rede mesh. Escolha intervalos adequados à frequência com que o dispositivo se movimenta. Consulte a [configuração de posição do Meshtastic](https://meshtastic.org/docs/configuration/radio/position/).

**Permissão de localização no iOS**

Se você usar a **localização do celular** no aplicativo Meshtastic ou compartilhá-la com um nó, permita o acesso à localização e ative **Precise Location** para o Meshtastic em Settings do iOS. Essa permissão controla a localização fornecida pelo celular; o receptor GNSS integrado do X2 obtém sua própria posição de forma independente.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/IOSAccurateLocation.jpg" alt="iOS location permission settings with Precise Location enabled for Meshtastic" width={250} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

### Conexão dos sensores

O X2 possui sensores integrados para leituras ambientais, orientação da bússola e detecção de movimento. Configure-os de acordo com a função que deseja usar:

| Sensor | Função | Configuração |
| --- | --- | --- |
| Barômetro SPA06-003 | Leituras de pressão e temperatura do sensor. | **Telemetry → Environment** no aplicativo para celular. |
| Magnetômetro BMM350 | Orientação da bússola. | **Position → Compass** e **Compass Calibrate** na interface básica. |
| IMU de seis eixos | Medições de aceleração e velocidade angular. | Usada por recursos compatíveis do firmware; a página de telemetria ambiental não exibe leituras brutas dos seis eixos. |

**Ativar a telemetria ambiental**

<Tabs groupId="x2-phone-os">
<TabItem value="ios" label="iOS">

1. Conecte-se ao X2 e abra **Settings → Module Configuration → Telemetry**.
2. Ative **Environment Metrics Enabled** e defina o intervalo de **Environment Metrics**.
3. Ative **Show on device screen** se quiser exibir as leituras ambientais compatíveis na interface básica e salve as configurações.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/TelemetryIOS.png" alt="Meshtastic iOS app Telemetry settings for environmental measurements and on-screen display" width={900} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
<TabItem value="android" label="Android">

1. Conecte-se ao X2 e abra **Module Configuration → Telemetry**.
2. Ative **Environment metrics module enabled** e defina seu intervalo de atualização.
3. Ative **Environment metrics on-screen enabled** para exibir as leituras ambientais compatíveis na interface básica e salve as configurações.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/TelemetryL2.png" alt="Meshtastic Android app Telemetry settings with environment metrics and on-screen display options" width={900} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
</Tabs>

As capturas de tela usam nós e leituras de exemplo. A telemetria ambiental do X2 exibe leituras compatíveis com o sensor detectado e o firmware instalado. Ela não ativa a calibração da bússola nem transmite leituras brutas do acelerômetro e do giroscópio. Para usar a bússola, consulte a aba **Position** em [Outra função](/pt-br/x2_get_started_for_meshtastic/#outra-função).

### Outra função

<span id="sensors-display-and-audio"></span>

Use as teclas direcionais para destacar um controle. **Pressione Confirm** para selecioná-lo ou **mantenha Confirm pressionado** para executar a ação de pressionamento longo. Pressione **Return** para fechar uma caixa de diálogo ou voltar. A disponibilidade dos menus depende do firmware instalado e dos módulos ativados.

<Tabs groupId="x2-other-ui">
<TabItem value="mui" label="MUI">

<Tabs groupId="x2-mui-function-page">
<TabItem value="menu" label="Barra de menus">

| Operação no X2 | Efeito |
| --- | --- |
| Manter Confirm pressionado em **Home** | Ressincroniza a MUI com a configuração e os dados do nó. |
| Manter Confirm pressionado em **Nodes** | Abre os filtros de nós. |
| Manter Confirm pressionado em **Settings** | Bloqueia a tela. Use Power para ativá-la e digite o PIN da tela, se configurado. |

</TabItem>
<TabItem value="home" label="Página inicial">

| Controle destacado | Operação no X2 | Efeito |
| --- | --- | --- |
| Ícone de mensagem | Pressionar Confirm | Abre a lista de mensagens. |
| Ícone de nó | Pressionar Confirm | Abre a lista de nós on-line. |
| Relógio | Pressionar Confirm | Alterna entre data/hora e tempo de atividade. |
| Ícone LoRa | Manter Confirm pressionado | Ativa ou desativa a transmissão LoRa. |
| Ícone de notificação | Manter Confirm pressionado | Ativa ou desativa as notificações. |
| Ícone de notificação | Pressionar Confirm | Alterna entre som, banner e som com banner. |
| Ícone GPS | Manter Confirm pressionado | Ativa ou desativa o GNSS. Reinicie se solicitado. |
| Ícone Wi-Fi | Manter Confirm pressionado | Ativa ou desativa o Wi-Fi ou abre as configurações de Wi-Fi se as credenciais estiverem ausentes. |
| Ícone MQTT | Manter Confirm pressionado | Ativa ou desativa o módulo MQTT. Reinicie se solicitado. |
| Ícone de código QR | Pressionar Confirm | Exibe o código QR do dispositivo. |

Configure o servidor MQTT e as opções relevantes de envio e recebimento do canal no aplicativo para celular antes de usar o MQTT. O atalho da página inicial ativa ou desativa o módulo; consulte a [configuração MQTT do Meshtastic](https://meshtastic.org/docs/configuration/module/mqtt/) para configurá-lo.

</TabItem>
<TabItem value="node" label="Página de nós">

| Operação no X2 | Efeito |
| --- | --- |
| Destacar um nó e pressionar Confirm | Abre seus detalhes. |
| Destacar um nó e manter Confirm pressionado | Abre sua conversa de mensagens diretas. |
| Selecionar o controle de posição de um nó | Mostra a posição informada no mapa, quando houver dados de posição disponíveis. |

Consulte [Enviar e ler mensagens](/pt-br/x2_get_started_for_meshtastic/#enviar-e-ler-mensagens) para ver o procedimento ilustrado de uso do teclado do X2.

</TabItem>
<TabItem value="channel" label="Página de canais">

Selecione um canal e pressione Confirm para abrir sua conversa. Mantenha Confirm pressionado no canal para silenciar ou reativar suas notificações. O sino alterna entre um **sino branco** e um **sino laranja riscado**; consulte [Silenciar e reativar um canal](/pt-br/x2_get_started_for_meshtastic/#silenciar-e-reativar-um-canal).

</TabItem>
<TabItem value="message" label="Página de mensagens">

Selecione uma conversa e pressione Confirm para abri-la. Para remover uma conversa, **mantenha Confirm pressionado** sobre ela para revelar o botão **excluir** e selecione esse botão. Isso remove o histórico local da conversa.

</TabItem>
<TabItem value="settings" label="Página de configurações">

Abra **Settings** na barra de navegação, destaque a configuração e pressione Confirm. Salve ou confirme a alteração antes de sair da caixa de diálogo.

| Configuração | Efeito |
| --- | --- |
| User Short Name / User Long Name | Altera os nomes exibidos do nó. |
| Lock: Screen / Settings | Configura os bloqueios por PIN da tela e das configurações. |
| Region | Seleciona a região LoRa. |
| Modem Preset | Seleciona a predefinição do modem de rádio. |
| Channel | Edita as configurações do canal. |
| Device Role | Seleciona a função do nó. |
| Wi-Fi | Define o nome e a senha da rede. |
| Screen Timeout | Define por quanto tempo a tela permanece ativa. |
| Screen Brightness | Ajusta a iluminação da tela. |
| Theme | Alterna entre a aparência clara e escura. |
| Language | Altera o idioma exibido. |
| Configuration Reset → Factory Reset | Restaura a configuração padrão. |
| Configuration Reset → NodeDB Reset | Apaga as informações armazenadas dos nós. |
| Configuration Reset → Clear Chat History | Apaga o histórico local de conversas. |
| Reboot / Shutdown → Ícone verde de reinicialização | Reinicia o X2. |
| Reboot / Shutdown → Ícone vermelho de energia | Desliga o X2. Com o USB conectado, ele pode retornar à tela de carregamento. |

Para instruções de redefinição e capturas de tela, consulte [Redefinição de fábrica](/pt-br/x2_get_started_for_meshtastic/#redefinição-de-fábrica) e [Redefinição do NodeDB](/pt-br/x2_get_started_for_meshtastic/#redefinição-do-nodedb).

</TabItem>
<TabItem value="tools" label="Ferramenta">

Abra **Settings & Tools** e acesse **Tools**. Destaque uma ferramenta e pressione Confirm. Selecione um nó quando a ferramenta solicitar um destino.

| Ferramenta | Função |
| --- | --- |
| Mesh Detector | Visualiza os nós detectados recentemente. |
| Signal Scanner | Examina as informações do sinal recebido, incluindo RSSI e SNR. |
| Trace Route | Solicita a rota até um nó selecionado e exibe a resposta. |
| Statistic | Exibe estatísticas de pacotes e decodificação. |
| Packet Log | Examina a atividade de pacotes da malha. |

Um resultado de rota ou sinal requer tráfego do nó correspondente. Aguarde as respostas e consulte [Qualidade do sinal](/pt-br/x2_get_started_for_meshtastic/#qualidade-do-sinal) ao avaliar a conexão.

</TabItem>
</Tabs>

</TabItem>
<TabItem value="base" label="Interface Base">

Use os botões de direção esquerda/direita para acessar a tela de informações, pressione Confirm para abrir o menu de ações e use os botões de direção para cima/baixo e Confirm para selecionar um item.

<Tabs groupId="x2-base-function-page">
<TabItem value="home" label="Início">

| Ação | Efeito |
| --- | --- |
| Sleep Screen / Toggle Backlight | Desliga a tela ou alterna sua iluminação de fundo, dependendo do firmware. Use Power para ativar o X2. |
| Send Position | Transmite a posição atual quando o GNSS está ativado e há uma posição válida disponível. |
| Send Node Info | Anuncia as informações do nó; esta opção é exibida quando o GNSS está desativado. |

</TabItem>
<TabItem value="node" label="Nó">

Abra o menu **Node Action** do nó selecionado.

| Ação | Efeito |
| --- | --- |
| Favorite / Unfavorite | Adiciona ou remove o nó dos favoritos. |
| Trace Route | Solicita a rota até o nó selecionado. |
| Mute Notifications / Unmute Notifications | Altera as notificações desse nó. |

</TabItem>
<TabItem value="position" label="Posição">

| Ação | Efeito |
| --- | --- |
| On/Off Toggle | Ativa ou desativa o GNSS. |
| Format | Seleciona o formato de exibição das coordenadas. |
| Smart Position | Configura transmissões com base no movimento. |
| Update Interval | Define o intervalo de atualização do GNSS. |
| Broadcast Interval | Define o intervalo de transmissão da posição. |
| Compass | Escolha **Dynamic**, **Fixed Ring** ou **Freeze Heading**. |
| Compass Calibrate | Inicia uma calibração da bússola de **30 segundos**. |

Para calibrar, selecione **Compass Calibrate** e siga as instruções na tela enquanto gira o X2 em diferentes orientações. Mantenha-o longe de ímãs e objetos metálicos grandes e aguarde o término da contagem regressiva. A opção de calibração exige que o firmware detecte um sensor compatível.

</TabItem>
<TabItem value="lora" label="LoRa">

| Ação | Efeito |
| --- | --- |
| LoRa Region | Seleciona a região de operação. |
| Device Role | Seleciona a função do nó. |
| Radio Preset | Escolhe uma predefinição de modem. |
| Frequency Slot | Escolhe o canal de frequência para a região e a predefinição selecionadas. |
| Transmit Enabled | Ativa ou desativa a transmissão de rádio. |

Coordene as alterações da predefinição e do canal de frequência com os nós com os quais deseja se comunicar.

</TabItem>
<TabItem value="system" label="Sistema">

| Ação | Efeito |
| --- | --- |
| Notifications | Configura os sons de notificação e do sistema. |
| Display Options | Ajusta as configurações de tela disponíveis no firmware. |
| Bluetooth Toggle | Ativa ou desativa o Bluetooth. |
| WiFi Toggle | Ativa ou desativa o Wi-Fi. Configure primeiro as credenciais da rede. |
| Reboot/Shutdown | Reinicia, desliga ou troca a interface. |

</TabItem>
</Tabs>

</TabItem>
</Tabs>

O microfone e o alto-falante fornecem o hardware para futuras atualizações de mensagens de voz. Os sons de notificação podem ser configurados usando os controles acima.

## Perguntas frequentes

### O dispositivo não consegue emparelhar com o celular via BLE

<span id="x2-is-not-listed-in-the-phone-app"></span>

- **Na MUI**, entre no modo de emparelhamento Bluetooth antes de procurar o X2 no aplicativo do celular. Abra **Settings → Reboot / Shutdown**, destaque o **ícone do Bluetooth** e **pressione Confirm brevemente**. Aguarde a tela de emparelhamento e use o PIN exibido no X2.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BluetoothModeMUI.png" alt="MUI Settings, Reboot / Shutdown menu, and Bluetooth pairing mode" width={800} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

No X2, use as teclas direcionais para destacar os controles e pressione **Confirm** para selecioná-los. Para ver as ilustrações dos botões do X2, consulte [Conexão com o celular](/pt-br/x2_get_started_for_meshtastic/#conexão-com-o-celular).

- **Na interface Base**, ativar o Wi-Fi desativa o Bluetooth. Para continuar usando o Wi-Fi, conecte o celular à mesma rede e escolha **Network** no aplicativo Meshtastic, usando o endereço IP do X2. Para emparelhar via BLE, desative o Wi-Fi e ative **System → Bluetooth Toggle** no X2.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Network%20Connection.png" alt="Meshtastic phone app Network connection settings" width={350} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

- Ative o Bluetooth no celular e conceda ao aplicativo as permissões de **Bluetooth / Dispositivos próximos**. Desconecte qualquer outro celular ou navegador já conectado ao X2 e faça uma nova busca.
- Se o emparelhamento ainda falhar, esqueça o emparelhamento antigo do X2 nas configurações de Bluetooth do celular e reconecte pelo aplicativo Meshtastic. Digite o PIN exibido na tela ou o PIN fixo configurado.

### O dispositivo não consegue se conectar ao meu Wi-Fi

<span id="wi-fi-does-not-connect-or-turns-off"></span>

1. Use uma rede **Wi-Fi de 2,4 GHz**. O X2 não é compatível com Wi-Fi de 5 GHz. Para testar a conexão, experimente um ponto de acesso do celular configurado para 2,4 GHz.
2. Verifique o nome e a senha do Wi-Fi, incluindo letras maiúsculas e minúsculas, e ative o Wi-Fi após salvá-los. Siga a aba **Mapa on-line** em [Uso do mapa](/pt-br/x2_get_started_for_meshtastic/#uso-do-mapa).
3. Verifique o ícone do Wi-Fi e o endereço IP na página inicial da MUI. Um ícone cinza e um campo de IP vazio indicam que o Wi-Fi está desativado ou não se conectou. Um ícone branco com um endereço IP indica uma conexão.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiStatus.png" alt="MUI Home page showing Wi-Fi icon and IP address before and after connecting" width={900} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

Entrar no modo de conexão Bluetooth desativa o Wi-Fi. Após retornar à MUI, ative o Wi-Fi novamente quando precisar de mapas on-line. A rede Wi-Fi também deve fornecer acesso à internet para baixar os blocos do mapa.

### O dispositivo desliga automaticamente

**Descrição**

- O X2 desliga ou reinicia repetidamente pouco depois de ser ligado.
- O registro serial para e o dispositivo deixa de responder.

**Solução de problemas**

1. Verifique a carga da bateria e a conexão de alimentação USB. Se apenas a tela tiver apagado, pressione **Power** brevemente para verificar se o X2 ainda está funcionando. O desligamento da tela por inatividade é diferente do desligamento do dispositivo.
2. Se o X2 exibir apenas a tela de carregamento, solte Power e mantenha-o pressionado por aproximadamente **5 segundos** para iniciar o Meshtastic. Evite interromper a alimentação enquanto as configurações estiverem sendo salvas ou o firmware estiver sendo gravado.
3. Se o dispositivo continuar sem responder, siga as instruções em [Reinicialização forçada](/pt-br/x2_get_started_for_meshtastic/#reinicialização-forçada). Se ele reiniciar repetidamente depois disso, capture o registro serial de inicialização para ajudar a identificar a causa.
4. Se o problema persistir com uma fonte de alimentação estável, faça uma instalação limpa de um firmware compatível com o X2. Siga [Instalação manual do firmware](/pt-br/x2_get_started_for_meshtastic/#instalação-manual-do-firmware) para realizar o procedimento de imagem de fábrica com apagamento completo.

:::caution Instalação limpa
Um apagamento completo remove configurações, canais, chaves e dados salvos. Salve tudo o que precisar antes de continuar. Após a reinstalação, configure novamente a região LoRa e os canais.
:::

### Redefinição de fábrica

Uma redefinição de fábrica restaura a configuração padrão. Salve as configurações e informações de canais que deseja manter antes de redefinir.

<Tabs groupId="x2-faq-reset-method">
<TabItem value="mui" label="Configurar na MUI">

1. Abra **Settings → Configuration Reset**.
2. Selecione **Factory Reset** e depois **OK** usando as teclas direcionais e Confirm.
3. Aguarde o X2 reiniciar com a configuração padrão.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/FactoryResetMUI.png" alt="MUI Configuration Reset menu with Factory Reset and its confirmation dialog" width={900} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
<TabItem value="phone" label="Configurar no celular">

Conecte-se ao X2 no aplicativo Meshtastic, abra as configurações do dispositivo e selecione **Factory Reset**. Confirme a redefinição e aguarde o X2 reiniciar.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Factory.png" alt="Meshtastic phone app Factory Reset button" width={400} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
</Tabs>

Reconecte-se ao X2 após a reinicialização e defina a **região LoRa** e os **canais** corretos antes de usar a malha.

### Falha em mensagens diretas

<span id="direct-messages-fail"></span>

Primeiro, verifique se ambos os nós usam configurações LoRa compatíveis e estão dentro do alcance, diretamente ou por meio da malha. Tente enviar uma mensagem em um canal compartilhado. Se as mensagens de canal funcionarem, mas as mensagens diretas falharem, verifique as informações e chaves dos nós armazenadas conforme descrito abaixo.

#### Redefinição do NodeDB

O NodeDB armazena informações sobre os nós descobertos na malha. Uma entrada desatualizada, como uma salva antes de o outro nó alterar suas chaves, pode impedir o envio de mensagens diretas. A redefinição do NodeDB limpa o banco de dados local de nós para que o dispositivo possa descobri-los novamente.

<Tabs groupId="x2-faq-reset-method">
<TabItem value="mui" label="Configurar na MUI">

Abra **Settings → Configuration Reset**, selecione **NodeDB Reset** e selecione **OK**. Use as teclas direcionais e Confirm no X2. O dispositivo será reiniciado.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/NodedbL2.png" alt="MUI Configuration Reset menu with NodeDB Reset and its confirmation dialog" width={900} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
<TabItem value="phone" label="Configurar no celular">

Conecte o aplicativo Meshtastic ao nó cujo banco de dados você deseja redefinir. Abra **Settings → Device → Device Config → Reset NodeDB** e confirme. Os nomes dos menus podem variar entre as versões do aplicativo.

<div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDB3.png" alt="Meshtastic app Settings with Device selected" width={300} style={{maxWidth: '100%', height: 'auto', alignSelf: 'flex-start'}} loading="lazy" />
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDB4.png" alt="Reset NodeDB button in the Meshtastic app Device Config page" width={300} style={{maxWidth: '100%', height: 'auto', alignSelf: 'flex-start'}} loading="lazy" />
</div>

</TabItem>
</Tabs>

Aguarde até que a lista de nós seja preenchida novamente e, em seguida, troque as informações de usuário antes de tentar enviar a mensagem direta novamente.

#### Trocar informações de usuário

Os nós transmitem periodicamente suas informações de usuário, incluindo a **chave pública** necessária para mensagens diretas criptografadas. Se as informações de um nó estiverem ausentes ou desatualizadas, abra sua entrada no aplicativo para celular e selecione **Exchange User Info**. Aguarde a conclusão da troca; repita a operação no outro nó, se necessário.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/USERINFO.png" alt="Meshtastic app node menu with Exchange User Info" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

Tente enviar a mensagem direta novamente e verifique seu status de entrega. O simples aparecimento de uma mensagem na conversa do remetente não confirma o recebimento.

#### Gerar novamente a chave privada

Se o envio de mensagens diretas ainda falhar após a atualização das informações do nó, você poderá gerar novamente o par de chaves do nó afetado nas configurações de **Security** do aplicativo para celular. Use **Regenerate Private Key**, salve a alteração e reinicie o dispositivo quando solicitado.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/RenerateKey.png" alt="Meshtastic phone app Security settings for regenerating the private key" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

:::note Após gerar novamente as chaves
A chave pública do nó muda, portanto, os outros nós precisam obter suas novas informações. Remova a entrada desatualizada da lista do outro nó, se necessário, e troque novamente as informações de usuário. Mantenha a **chave privada em sigilo**; apenas a **chave pública** é compartilhada com outros nós. Consulte a [configuração de segurança do Meshtastic](https://meshtastic.org/docs/configuration/radio/security/).
:::

### Qualidade do sinal

- **SNR (relação sinal-ruído)** mede a intensidade do sinal recebido em relação ao ruído de fundo. Um valor mais alto geralmente indica uma conexão mais clara. O LoRa pode receber sinais com SNR negativo; o limite utilizável depende da predefinição do modem.
- **RSSI (indicador de intensidade do sinal recebido)** mede a potência do sinal recebido em dBm. Um valor menos negativo significa um sinal mais forte: por exemplo, **−90 dBm** é mais forte que **−110 dBm**.

Verifique ambos os valores juntamente com a entrega efetiva das mensagens. Uma única leitura de SNR ou RSSI não comprova que um dispositivo esteja com defeito. Para melhorar a conexão, use uma antena adequada à faixa de operação, verifique sua conexão e vá para um local mais alto e aberto, longe de obstruções e interferências.

### Por que as mensagens chegam em apenas uma direção?

Se você recebe regularmente mensagens de outro nó, mas suas respostas raramente chegam até ele, pode haver um **enlace assimétrico**. Por exemplo, um nó de alta potência pode alcançá-lo mesmo quando sua resposta é fraca demais para ele captar. A interferência perto desse nó também pode mascarar sua resposta. Uma única mensagem perdida, por si só, não indica uma falha de hardware.

1. Verifique se os dois rádios usam a mesma região, a mesma predefinição do modem e o mesmo slot de frequência. Para um teste de canal, faça corresponder o nome e a chave do canal.
2. Em uma área aberta e a curta distância, revezem-se no envio de algumas mensagens numeradas nesse canal. Verifique quais números realmente chegaram a cada extremidade. Uma confirmação de transmissão pode significar apenas que outro nó retransmitiu a mensagem.
3. Repita o teste na distância original. Se apenas uma direção se tornar pouco confiável, eleve as antenas ou afaste o nó receptor de transmissores próximos e tente novamente.

### O computador não encontra o X2 ou não consegue se conectar à sua porta serial

1. Use um cabo USB de **dados** e verifique a lista de portas do computador antes e depois de conectar o X2. Uma tela de carregamento, por si só, não confirma uma conexão USB de dados.
2. Verifique novamente a porta após reconectar o X2, trocar de porta USB ou entrar no modo de download. No macOS, o sufixo de `/dev/cu.usbmodem...` pode mudar.
3. Feche outros gravadores de firmware, monitores seriais ou conexões do navegador que estejam usando a porta. No Linux, verifique também as [permissões de acesso USB](/pt-br/x2_get_started_for_meshtastic/#acesso-USB-no-Linux).
4. Se o dispositivo não aparecer na lista de portas, tente outro cabo de dados ou conecte-o diretamente ao computador para verificar a conexão USB.
5. Para instalar o firmware, [entre no modo de download manualmente](/pt-br/x2_get_started_for_meshtastic/#entrar-no-modo-de-download-manualmente). Para usar o cliente web, execute o Meshtastic normalmente.

Se um gravador de firmware informar **No serial data received**, ele não estabeleceu comunicação com o bootloader. A mensagem, por si só, não identifica um problema de capacidade da memória flash nem um dispositivo com defeito.

### Acesso USB no Linux

Compare as portas seriais antes e depois de conectar o X2:

```bash
ls /dev/ttyACM* /dev/ttyUSB* 2>/dev/null
```

Se o acesso for negado, verifique as permissões da porta detectada (substitua `/dev/ttyACM0` conforme necessário):

```bash
ls -l /dev/ttyACM0
```

No Ubuntu/Debian, se a porta pertencer a `dialout`, adicione seu usuário a esse grupo:

```bash
sudo usermod -aG dialout "$USER"
```

Encerre a sessão e entre novamente, depois tente outra vez. Feche outros aplicativos que estejam usando a porta. Verifique novamente o nome da porta após entrar no modo de download.

### O GNSS não mostra uma posição

- Ative o GNSS usando [Configurar GPS](/pt-br/x2_get_started_for_meshtastic/#configurar-GPS).
- Vá para um local ao ar livre com visão desobstruída do céu e aguarde a obtenção de uma posição. A primeira obtenção de posição após um longo período de inatividade pode demorar mais do que as seguintes.
- Verifique o status dos satélites e da localização no X2 antes de esperar que sua posição apareça no mapa.
- Se a posição permanecer fixa enquanto você se movimenta, verifique a configuração **Fixed Position** do aplicativo para celular e o intervalo de atualização do GNSS. Consulte a [configuração de posição do Meshtastic](https://meshtastic.org/docs/configuration/radio/position/).

### O mapa offline está em branco

1. Verifique o formato **MBR/FAT32** do cartão e a estrutura de pastas `/maps/<style>/<zoom>/<x>/<y>.png`.
2. Selecione no MUI o mesmo estilo copiado para o cartão.
3. Verifique se os blocos de mapa baixados cobrem a localização e o nível de zoom exibidos. Se apenas o kit inicial oficial estiver instalado, reduza o zoom para o nível **6 ou inferior**.
4. Para obter sua localização atual, aguarde a obtenção de uma posição pelo GNSS. Se o cartão não for detectado, desligue o X2 e desconecte o USB antes de recolocá-lo.

Consulte [Uso do mapa](/pt-br/x2_get_started_for_meshtastic/#uso-do-mapa) para conhecer as etapas de preparação.

### Instalação manual do firmware

Use o [esptool](https://docs.espressif.com/projects/esptool/en/latest/esp32s3/) para gravar o arquivo **`.factory.bin`** do X2 em **`0x0`**. Essa imagem combinada contém o bootloader, a tabela de partições e o aplicativo. Um arquivo `.bin` que contenha apenas o aplicativo não é adequado para este procedimento.

:::caution Apagamento completo
O comando de gravação abaixo apaga toda a memória flash interna, incluindo configurações, canais e dados salvos. Faça backup de tudo o que precisar antes de continuar.
:::

1. Baixe o [firmware de fábrica 2.8.1.05731bd do X2](https://files.seeedstudio.com/wiki/MeshPagerX2/firmware-seeed_meshpager_x2-2.8.1.05731bd.factory.bin). Renomeie o arquivo baixado de **`firmware-seeed_meshpager_x2-2.8.1.05731bd.factory.bin`** para **`x2.factory.bin`** e coloque-o em uma pasta no computador.
2. Instale o [Python 3.10 ou posterior](https://www.python.org/downloads/).
3. Conecte o X2 ao computador usando um cabo USB de dados. Feche o gravador web, o cliente web e quaisquer monitores seriais que possam estar usando a porta.
4. Abra um terminal na pasta que contém `x2.factory.bin` e siga os comandos para seu sistema. Envie primeiro a **reinicialização a 1200 bps** e, em seguida, use o esptool com **`--before usb-reset`**.

A etapa de 1200 bps aciona uma reinicialização; o esptool realiza a gravação do firmware. **1200 bps não é a velocidade de transferência do firmware.** A porta USB pode desaparecer e reaparecer com outro nome após a reinicialização, portanto, liste as portas novamente antes de gravar.

<Tabs groupId="x2-manual-flash-os">
<TabItem value="windows" label="Windows">

No **PowerShell**, instale o esptool e liste as portas seriais:

```powershell
py -3 -m venv .venv
.\.venv\Scripts\python.exe -m pip install --upgrade "esptool>=5,<6"
.\.venv\Scripts\python.exe -m serial.tools.list_ports
```

Substitua `COM5` pela porta atual do X2 e envie a **reinicialização a 1200 bps**:

```powershell
.\.venv\Scripts\python.exe -c "import serial,time; s=serial.Serial('COM5',1200,timeout=0.2); s.dtr=True; time.sleep(0.5); s.dtr=False; s.close(); time.sleep(2)"
.\.venv\Scripts\python.exe -m serial.tools.list_ports
```

Verifique a porta novamente. Substitua `COM5` abaixo pela porta que o X2 está usando agora e, em seguida, grave o firmware:

```powershell
.\.venv\Scripts\python.exe -m esptool --chip esp32s3 --port COM5 --baud 460800 --before usb-reset write-flash --erase-all 0x0 x2.factory.bin
```

</TabItem>
<TabItem value="linux-macos" label="Linux / macOS">

Instale o esptool e liste as portas seriais:

```bash
python3 -m venv .venv
./.venv/bin/python -m pip install --upgrade "esptool>=5,<6"
./.venv/bin/python -m serial.tools.list_ports
```

No Ubuntu/Debian, instale `python3-venv` com `sudo apt install python3-venv` se o primeiro comando informar que ele está ausente.

Substitua `/dev/ttyACM0` pela porta atual do X2. No macOS, use a porta `/dev/cu.usbmodem...` correspondente. Envie a **reinicialização a 1200 bps** e liste as portas novamente:

```bash
./.venv/bin/python -c "import serial,time; s=serial.Serial('/dev/ttyACM0',1200,timeout=0.2); s.dtr=True; time.sleep(0.5); s.dtr=False; s.close(); time.sleep(2)"
./.venv/bin/python -m serial.tools.list_ports
```

Substitua `/dev/ttyACM0` abaixo pela porta que o X2 está usando agora e, em seguida, grave o firmware:

```bash
./.venv/bin/python -m esptool --chip esp32s3 --port /dev/ttyACM0 --baud 460800 --before usb-reset write-flash --erase-all 0x0 x2.factory.bin
```

Se o Linux informar um erro de permissão, siga as instruções em [Acesso USB no Linux](/pt-br/x2_get_started_for_meshtastic/#acesso-USB-no-Linux).

</TabItem>
</Tabs>

Mantenha o USB conectado até que o esptool informe **`Hash of data verified`** e termine. Reinicie o X2 com os botões Power e Return soltos e configure novamente a região e os canais LoRa.

Se o esptool informar **No serial data received**, verifique se outro aplicativo está usando a porta, repita a reinicialização a 1200 bps e selecione a porta recém-enumerada. Reduzir apenas a velocidade de transferência não coloca o X2 no modo de download.

Se a reinicialização por software não estiver disponível, [entre no modo de download manualmente](/pt-br/x2_get_started_for_meshtastic/#entrar-no-modo-de-download-manualmente) e verifique a porta novamente. O comportamento de reinicialização necessário pode depender do firmware instalado e da revisão do hardware.

Se uma conexão for estabelecida, mas a gravação falhar repetidamente, tente novamente o comando de gravação com `--baud 115200`.

### Por que minha posição aparece deslocada em outros nós?

Esse é o comportamento esperado, não uma falha do GPS ou do hardware. Cada canal tem uma configuração **Position precision**, cujo padrão é **13 bits**. Isso arredonda cada posição transmitida para uma grade de aproximadamente ±2,9 km (um padrão de privacidade para canais compartilhados), enquanto seu próprio dispositivo mostra a localização com precisão total via Bluetooth — por isso, sua posição parece precisa para você, mas outros nós a veem deslocada.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-off.png" alt="Precise location off, slider at ±2.9 km" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

Para transmitir com precisão total, ative a opção em **todos** os dispositivos:

1. Abra **Channels** no aplicativo Meshtastic e toque no seu canal.
2. Ative **Precise location** (define a precisão como 32 = total).
3. Repita em cada dispositivo — a configuração entra em vigor no dispositivo transmissor.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-on.jpg" alt="Precise location on (full precision)" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

Alternativa pela CLI: `meshtastic --ch-set module_settings.position_precision 32 --ch-index 0`

**Observação (firmware 2.8+):** canais públicos (sem chave, com chave padrão ou com chave de um byte) são limitados a 15 bits (~729 m). Use um **canal privado com uma chave aleatória** para obter precisão total.

## Suporte técnico e discussão sobre produtos

<p style={{textAlign: 'center'}}>
  <a href="https://www.facebook.com/groups/1755190828846458" target="_blank" rel="noopener noreferrer">
    <img
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BannerQRCode_FBNew.jpg"
      alt="Join the Seeed Studio Meshtastic community on Facebook"
      style={{width: '90%', maxWidth: '800px', height: 'auto'}}
      loading="lazy"
    />
  </a>
</p>

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum" aria-label="Seeed Studio technical forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email" aria-label="Contact Seeed Studio support"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord" aria-label="Seeed Studio Discord community"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion" aria-label="Seeed Studio Wiki discussion"></a>
</div>
