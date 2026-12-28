---
description: "Terminal ePaper monocromático reTerminal E1001 de 7,5 polegadas e 800x480, equipado com ESP32-S3 (8 MB de OPI PSRAM), bateria de 2000 mAh, sensor SHT4x, buzzer, microfone, microSD e suporte a Seeedash/ESPHome/Arduino."
title: Primeiros passos com o reTerminal E1001
image: https://files.seeedstudio.com/wiki/reterminal_e10xx/img/132.webp
slug: /getting_started_with_reterminal_e1001
sidebar_position: 2
sku: 100073581
last_update:
  date: 09/10/2026
  author: Luki
createdAt: '2025-07-25'
updatedAt: '2026-12-11'
url: https://wiki.seeedstudio.com/pt-br/getting_started_with_reterminal_e1001/
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Primeiros passos com o reTerminal E1001

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/132.jpg" style={{width:800, height:'auto'}}/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/reTerminal-E1001-p-6534.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
    </a>
</div><br />

:::tip Experimente demonstrações sem configurar um ambiente de desenvolvimento
Se quiser visualizar rapidamente os resultados dos projetos ou experimentar o firmware de demonstração básico antes de configurar um ambiente de desenvolvimento, acesse o **[Hub de Firmware da Série reTerminal E](https://seeed-projects.github.io/OSHW-reTerminal-Series-E-D/)**. Você pode escolher um dispositivo compatível da série reTerminal E e gravar o firmware de demonstração diretamente pelo navegador.

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://seeed-projects.github.io/OSHW-reTerminal-Series-E-D/" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Gravador de firmware 🖱️</font></span></strong>
    </a>
</div><br />
:::

:::caution Dicas para atualizar o firmware
Recomendamos que você **[conclua a atualização do firmware do produto](#preliminar)** assim que recebê-lo para obter a melhor experiência.
:::

## Introdução

O reTerminal E1001 é uma tela ePaper monocromática de código aberto de 7,5 polegadas com uma excepcional autonomia de bateria de 3 meses. Equipado com ESP32-S3, ele oferece suporte nativo à nossa plataforma de interface sem código SenseCraft Seeedash para criar painéis facilmente, além de ser compatível com Home Assistant, painel E-ink TRMNL, Arduino e ESP-IDF para desenvolvimento adicional. Seja para visualizar painéis de casa inteligente, criar telas para escritórios ou desenvolver projetos educacionais, este dispositivo Seeedash pronto para uso oferece imagens atraentes e personalização flexível em um conjunto elegante.

### Recursos

- **Tela ePaper atraente e pronta para uso**
- **Consumo ultrabaixo de energia com autonomia de bateria de 3 meses**
- **Criação e implantação de interfaces sem código com SenseCraft Seeedash**
- **Compatível com plataformas de software populares**
- **Personalização flexível de hardware e software**

## Especificações

<div class="table-center">
	<table align="center">
		<tr>
			<th align="center">Item</th>
			<th align="center">Descrição</th>
		</tr>
		<tr>
			<td align="center"><strong>Nome do produto</strong></td>
			<td align="center">reTerminal E1001</td>
		</tr>
		<tr>
			<td align="center"><strong>Processador</strong></td>
			<td align="center">ESP32-S3 com 8 MB de PSRAM</td>
		</tr>
		<tr>
			<td align="center"><strong>Armazenamento</strong></td>
			<td align="center">32 MB de memória flash, suporte a cartão Micro SD</td>
		</tr>
		<tr>
			<td align="center"><strong>Tela</strong></td>
			<td align="center">Monocromática de 7,5"</td>
		</tr>
		<tr>
			<td align="center"><strong>Resolução</strong></td>
			<td align="center">800 x 480 pixels</td>
		</tr>
		<tr>
			<td align="center"><strong>Cartão Micro SD</strong></td>
			<td align="center">Suporte a cartão SD de até 32 GB, formato FAT32</td>
		</tr>
		<tr>
			<td align="center"><strong>Conectividade sem fio</strong></td>
			<td align="center">Wi-Fi 2,4 GHz 802.11 b/g/n, Bluetooth 5.0</td>
		</tr>
		<tr>
			<td align="center"><strong>Sensores</strong></td>
			<td align="center">Sensores de temperatura e umidade</td>
		</tr>
		<tr>
			<td align="center"><strong>Microfone</strong></td>
			<td align="center">Reservado para aplicações de interação por voz</td>
		</tr>
		<tr>
			<td align="center"><strong>Campainha</strong></td>
			<td align="center">Campainha para alerta sonoro</td>
		</tr>
		<tr>
			<td align="center"><strong>Bateria</strong></td>
			<td align="center">2000mAh</td>
		</tr>
		<tr>
			<td align="center"><strong>Entrada de alimentação</strong></td>
			<td align="center">USB-C 5V/1A</td>
		</tr>
		<tr>
			<td align="center"><strong>Temperatura de operação</strong></td>
			<td align="center">0-40°C</td>
		</tr>
		<tr>
			<td align="center"><strong>Dimensões</strong></td>
			<td align="center">176 mm x 120 mm x 53 mm (com suporte) / 17 mm (sem suporte)</td>
		</tr>
	</table>
</div>

## Visão geral do hardware

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/150.png" style={{width:1000, height:'auto'}}/></div><br />

O hardware do reTerminal E1001 inclui:

1. **Tela ePaper de 7,5 polegadas**: tela monocromática com resolução de 800×480
2. **Botões**: localizados na parte superior do dispositivo para operação manual da tela
3. **Microfone**
4. **Slot para cartão MicroSD**: para expansão do armazenamento
5. **Interruptor de alimentação**: localizado na parte traseira para ligar e desligar o dispositivo
6. **LED de status**: indicador do usuário (verde)
7. **LED de alimentação**: indicador de carregamento (vermelho)
8. **Porta USB-C**: para carregamento e atualizações de firmware
9. **Porta de expansão**: conector de expansão de 8 pinos com conexões VDD, GND, UART, I2C e GPIO
10. **Encaixes de montagem do suporte**: porcas embutidas (furos para parafusos) na parte inferior traseira do dispositivo para fixar o suporte impresso em 3D

## Primeiros passos

### Preliminar

**Passo 1.** Retire o reTerminal E1001 da embalagem e verifique se todos os componentes estão incluídos:

- Dispositivo reTerminal E1001
- Cabo de dados e carregamento
- Guia de início rápido
- Chave de fenda longa
- Parafusos
- Suporte impresso em 3D

**Passo 2.** (Opcional) Instale o suporte impresso em 3D para posicionar o dispositivo na vertical:

Localize o suporte impresso em 3D incluído na embalagem. Posicione o suporte na área de montagem indicada na parte inferior traseira do reTerminal E1001, onde estão localizadas as porcas embutidas. Use uma chave de fenda longa para fixar o suporte ao dispositivo, apertando os parafusos nas porcas embutidas na parte traseira do reTerminal E1001. Depois de fixá-lo firmemente, coloque o reTerminal E1001 em uma superfície plana, onde o suporte o manterá na posição vertical.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/139.jpg" style={{width:600, height:'auto'}}/></div>

::::note
O suporte oferece um ângulo de visualização fixo e não pode ser ajustado. Essa posição fixa foi projetada para oferecer visibilidade ideal na maioria dos cenários de uso.
::::

**Passo 3.** (Opcional) Insira um cartão microSD se planeja usar o dispositivo como porta-retrato digital ou precisa de armazenamento adicional.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/133.jpg" style={{width:700, height:'auto'}}/></div>

:::note
A tela ePaper da série reTerminal E é compatível apenas com cartões MicroSD de até 32 GB no formato FAT32.  
O cartão SD de 32 GB é formatado como exFAT por padrão. Após formatá-lo em FAT32, ele pode ser montado e usado para armazenar imagens.
:::

**Passo 4.** (Opcional) Instale os drivers USB, se necessário:

Dependendo do seu sistema operacional, talvez seja necessário instalar drivers USB para garantir a comunicação adequada com o reTerminal E1001:

<Tabs>
<TabItem value="Windows" label="Windows" default>

- Os sistemas Windows 11 geralmente incluem o driver por padrão
- No Windows 10 e em versões anteriores, talvez seja necessário baixar e instalar o driver CH341 no [site oficial da WCH](https://www.wch-ic.com/downloads/CH341SER_ZIP.html)

</TabItem>

<TabItem value="MacOS" label="MacOS">

Baixe e instale o driver CH34X no [site oficial da WCH](https://www.wch-ic.com/downloads/CH34XSER_MAC_ZIP.html)

</TabItem>

<TabItem value="Linux" label="Linux">

A maioria das distribuições Linux modernas inclui os drivers necessários por padrão

</TabItem>
</Tabs>

### Ligar

**Passo 1.** Ligue o dispositivo deslizando o interruptor de alimentação para a posição **LIGADO**. O interruptor de alimentação está localizado na parte traseira da unidade.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/135.gif" style={{width:700, height:'auto'}}/></div>

**Passo 2.** Na primeira inicialização, o dispositivo exibirá informações do produto e instruções de configuração de rede.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/1.png" style={{width:600, height:'auto'}}/></div><br />

**Passo 3.** O LED verde do usuário acenderá por aproximadamente 30 segundos, indicando que o dispositivo está ligado e inicializando. Após 30 segundos sem operação, o dispositivo entrará automaticamente no modo de suspensão para economizar energia, e o LED se apagará.

:::tip
Portanto, precisamos concluir as próximas etapas de configuração da rede durante esse período. Quando o dispositivo entrar em suspensão, você não conseguirá encontrar seu ponto de acesso. Nesse caso, você poderá ativar o dispositivo pressionando uma vez o botão verde de ativação.
:::

### Configuração de rede

<Tabs>
<TabItem value="Network Setup via PC" label="Configuração de rede pelo PC" default>

**Passo 1.** Conecte-se ao ponto de acesso Wi-Fi do dispositivo pelo smartphone ou computador. O nome do ponto de acesso aparecerá na tela (não é necessária senha). As credenciais de rede são `reTerminal E1001-{MAC Adress}`.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/5.png" style={{width:400, height:'auto'}}/></div><br />

**Passo 2.** Após a conexão, seu celular deverá redirecionar automaticamente para a página de configuração do Wi-Fi. Caso isso não aconteça, abra um navegador e acesse `192.168.4.1`.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/6.png" style={{width:700, height:'auto'}}/></div><br />

**Passo 3.** Selecione sua rede Wi-Fi local e digite a senha. Em seguida, clique em "Connect".

:::note
A tela ePaper da série reTerminal E é compatível apenas com redes Wi-Fi de 2,4 GHz, não com redes de 5 GHz ou outras bandas.
:::

**Passo 4.** Após a conexão bem-sucedida, o dispositivo emitirá um sinal sonoro de confirmação e exibirá uma tela com o código de pareamento.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/136.png" style={{width:600, height:'auto'}}/></div>

### Conexão à plataforma SenseCraft

**Passo 1.** Acesse [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) no navegador e crie uma conta ou entre na sua conta.

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://sensecraft.seeed.cc/hmi" target="_blank" rel="noopener noreferrer">
            <strong><span><font color={'FFFFFF'} size={"4"}> SenseCraft Seeedash 🖱️</font></span></strong>
    </a>
</div><br />

**Passo 2.** Na barra lateral esquerda, clique em **Device** para acessar a página do dispositivo e, em seguida, clique no botão **+ New Device** no canto superior esquerdo.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/200.png" style={{width:600, height:'auto'}}/></div>

**Passo 3.** Dê um nome ao dispositivo, insira o código de pareamento exibido na tela do dispositivo e clique em **Create**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/8.png" style={{width:600, height:'auto'}}/></div>

**Passo 4.** Após o pareamento, o dispositivo exibirá uma mensagem solicitando que você crie seu primeiro painel.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/3.png" style={{width:600, height:'auto'}}/></div>

</TabItem>
<TabItem value="Network Setup via SenseCraft Seeedash App" label="Configuração de rede pelo aplicativo Seeedash">

O aplicativo SenseCraft Seeedash pode adicionar seu reTerminal E1001 via Bluetooth e configurar o Wi-Fi no mesmo processo.

**Passo 1.** Baixe o aplicativo na [página do aplicativo SenseCraft](https://sensecraft.seeed.cc/hmi/tools/app) ou pesquise por **Seeedash** na App Store ou no Google Play e entre com sua conta SenseCraft.

**Passo 2.** Na página **Devices**, toque em **Connect Device** → **Scan device** e selecione seu reTerminal E1001 na lista.

**Passo 3.** Quando **Connected Successfully** aparecer, toque em **Connect Wi-Fi Network**, selecione sua rede Wi-Fi de 2,4 GHz e insira a senha.

Para o guia completo de vinculação, Wi-Fi e uso diário, consulte [Vinculação e uso do aplicativo](#vinculação-e-uso-do-aplicativo).

</TabItem>
</Tabs>

### Atualização de firmware

Depois que o dispositivo for adicionado à sua conta SenseCraft, a plataforma verificará automaticamente a versão do firmware. Se houver uma versão mais recente disponível, você receberá uma solicitação para atualizar.

Você também pode verificar a versão do firmware manualmente a qualquer momento:

**Passo 1.** Na página **Device**, encontre seu reTerminal E1001 para visualizar os detalhes e anote a **versão atual do firmware**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/201.png" style={{width:350, height:'auto'}}/></div>

**Passo 2.** Na barra lateral esquerda, clique em **Tools** e abra a aba **Firmware Flasher** para ver a **versão mais recente do firmware** disponível para este dispositivo.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/202.png" style={{width:1000, height:'auto'}}/></div>

**Passo 3.** Se a versão atual for mais antiga que a mais recente, siga as três etapas na página Firmware Flasher para atualizar:

1. **Selecione seu dispositivo** — conecte o reTerminal E1001 ao computador pelo cabo USB-C, verifique se a chave de alimentação está **ligada**, clique em **Select** e escolha seu dispositivo na lista.

2. **Selecione o firmware** — escolha o firmware mais recente no menu suspenso de opções de versão.

3. **Grave** — clique em **Flash** e aguarde a conclusão da atualização. Ative **Full Flash** somente se quiser restaurar o dispositivo ao estado de fábrica (todos os dados, configurações e designs serão apagados).

:::note

1. A atualização do firmware garante o melhor desempenho e acesso aos recursos mais recentes.

2. Não é possível gravar o firmware corretamente quando o dispositivo está desligado ou em modo de suspensão. Se você selecionar a porta correta do dispositivo, mas o progresso da gravação do firmware não aparecer, talvez seja necessário ativar o dispositivo pressionando o botão verde na parte superior da unidade e tentar novamente.

3. **Faça uma gravação padrão** para manter sua configuração: o Wi-Fi, os designs implantados e as imagens são preservados. **Faça uma gravação completa para recomeçar**: todos os dados, configurações e designs são apagados (estado de fábrica).

:::

### Vinculação e uso do aplicativo

O **aplicativo SenseCraft Seeedash** (v1.4.0) permite adicionar seu reTerminal E1001 via Bluetooth, conectá-lo ao Wi-Fi e gerenciar seu conteúdo pelo celular. O aplicativo é compatível com reTerminal E1001–E1004 e reTerminal Sticky. O dispositivo deve executar o firmware **v2.0.0 ou posterior**.

:::note
O aplicativo e a plataforma web SenseCraft Seeedash usam a mesma conta SenseCraft. Os designs criados no espaço de trabalho web também aparecem no aplicativo.
:::

:::note
As capturas de tela do aplicativo usam o reTerminal Sticky e o reTerminal E1001 como exemplos. O processo de vinculação e a disposição das configurações são os mesmos em todos os modelos reTerminal E1001–E1004.
:::

#### Antes de começar

- Baixe e instale o aplicativo pela [página do aplicativo SenseCraft](https://sensecraft.seeed.cc/hmi/tools/app) ou pesquise por **Seeedash** na App Store (iOS) ou no Google Play (Android).
- Entre com uma conta Google, Apple, GitHub ou de e-mail. Aceite o Contrato do Usuário e a Política de Privacidade.
- Ative o Bluetooth no celular e conceda ao aplicativo permissão para usá-lo.
- Ligue o reTerminal E1001 e mantenha-o por perto. O dispositivo deve executar o firmware v2.0.0 ou posterior.
- Tenha em mãos o nome e a senha da sua rede Wi-Fi de 2,4 GHz se quiser conectá-la durante a vinculação.

#### Vincule seu reTerminal E1001

**Passo 1.** Na página **Devices**, toque em **Connect Device** e escolha **Scan device**. Se nenhum dispositivo tiver sido adicionado, a página exibirá **No Devices Connected**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_01_connect_device.png" style={{width:300, height:'auto'}}/></div><br />

**Passo 2.** Aguarde enquanto **Searching for devices...** é exibido e selecione seu reTerminal E1001 na lista. Cada entrada mostra o nome e o número de série do dispositivo.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_02_search_devices.png" style={{width:300, height:'auto'}}/></div><br />

**Passo 3.** O aplicativo exibe **Connecting to device...** e solicita que você verifique a tela do dispositivo.

**Passo 4.** Quando **Connected Successfully** aparecer, escolha **Connect Wi-Fi Network** para configurar o Wi-Fi agora ou **Skip Wi-Fi setup** para fazer isso mais tarde.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_03_connected_successfully.png" style={{width:300, height:'auto'}}/></div><br />

**Passo 5.** Selecione sua rede Wi-Fi de 2,4 GHz na lista, insira a senha e toque em **Connect**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_04_wifi_password.png" style={{width:300, height:'auto'}}/></div><br />

**Passo 6.** Após a conexão, o dispositivo aparece na página **Devices** e abre seu painel.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_05_device_home_e1001.png" style={{width:300, height:'auto'}}/></div><br />

:::tip
Se você escolher **Skip Wi-Fi setup**, o dispositivo permanecerá conectado via Bluetooth. Alguns recursos na nuvem, como conteúdo remoto e atualizações de firmware, só funcionam depois que o dispositivo é conectado ao Wi-Fi.
:::

:::note
Para reabrir a janela de configuração via Bluetooth, ative o dispositivo e mantenha pressionadas **as teclas de página para cima e para baixo ao mesmo tempo**. Em seguida, abra **Device Settings > Wi-Fi Settings** no aplicativo.
:::

#### O que você pode fazer no aplicativo

- **Página inicial do dispositivo e lista de reprodução** — veja o que o dispositivo está exibindo, adicione fotos ou designs e toque em **Apply** para enviar a lista de reprodução ao dispositivo. Adicionar conteúdo não altera o dispositivo até que você o aplique.
- **Configurações do dispositivo** — renomeie o dispositivo, altere a rede Wi-Fi, defina o intervalo de atualização, silencie o buzzer, ative a economia de bateria, atualize o firmware, compartilhe o dispositivo ou remova-o da sua conta.
- **Compartilhamento do dispositivo** — convide outra conta SenseCraft com um código de compartilhamento de 6 dígitos.
- **Atualização de firmware** — quando uma nova versão do firmware estiver disponível, siga a solicitação no aplicativo. Mantenha o dispositivo por perto e conectado via Bluetooth durante a atualização.
- **Web e aplicativo** — os designs criados no espaço de trabalho web também aparecem no aplicativo. Os designs que usam componentes exclusivos da web são marcados como **Web Only**.

A página **Device Settings** reúne informações do dispositivo, compartilhamento, economia de energia, Wi-Fi e atualizações de firmware:

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_06_device_settings_e1001.png" style={{width:300, height:'auto'}}/></div><br />

#### Saiba mais

Para os guias completos passo a passo, consulte a documentação oficial do aplicativo SenseCraft Seeedash:

- [Início rápido do aplicativo](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/getting_started/)
- [Lista de dispositivos e compatibilidade](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_list/)
- [Página inicial do dispositivo e lista de reprodução](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_home/)
- [Fotos e designs](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/photos_designs/)
- [Configurações do dispositivo e Wi-Fi](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_settings/)
- [Compartilhamento do dispositivo](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_share/)

## Exiba conteúdo no seu reTerminal E1001

Depois de parear seu dispositivo, você pode começar a usá-lo para exibir o que quiser. Recomendamos o **SenseCraft Seeedash** — uma plataforma em nuvem sem código que permite criar e implantar conteúdo no seu reTerminal E1001 com apenas alguns cliques.

O SenseCraft Seeedash tem sua própria Wiki dedicada, com tutoriais completos e documentação dos recursos. Para guias detalhados (configuração de conta, gravação de firmware, uso avançado do editor, implantação etc.), consulte:

- **[Wiki do SenseCraft Seeedash](https://sensecraft-hmi-docs.seeed.cc/en/)**

Como este artigo é um **guia de introdução** ao produto, não repetiremos o mesmo conteúdo aqui — a seção a seguir mostra apenas como exibir algo rapidamente no seu reTerminal E1001.

### Página inicial — Comece com um modelo da comunidade

A maneira mais rápida de exibir algo na tela é começar com um modelo pronto. Na página **Home** do SenseCraft Seeedash, você encontrará uma coleção ampla e em constante crescimento de modelos criados pela comunidade — painéis, relógios, painéis meteorológicos, murais de citações, calendários, porta-retratos e muito mais. Explore a galeria, escolha o design que preferir e envie-o ao seu reTerminal E1001 com um clique.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/206.png" style={{width:1000, height:'auto'}}/></div>

### Workspace — Gerencie e crie seu próprio conteúdo

A página **Workspace** é onde você gerencia todas as páginas e conteúdos exibidos no dispositivo atualmente vinculado. Nela, você pode:

- Criar e organizar suas próprias páginas de design do zero
- Enviar imagens e organizá-las em apresentações de slides
- Combinar texto, widgets, formas, dados, feeds RSS, conteúdo da web e muito mais em um único editor de arrastar e soltar
- Enviar o design final sem fio para o seu reTerminal E1001

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/205.png" style={{width:1000, height:'auto'}}/></div>

Depois de salvar seu design, clique em **Deploy to Device**, selecione o reTerminal E1001 pareado e o conteúdo será transmitido sem fio para o dispositivo. A tela ePaper será atualizada para exibir seu design, e você poderá usar os botões de navegação esquerdo e direito do dispositivo para alternar entre as páginas, caso tenha criado mais de uma.

Para todas as outras informações — operações detalhadas do editor, dicas e notas de versão — consulte a [Wiki do SenseCraft Seeedash](https://sensecraft-hmi-docs.seeed.cc/en/).

## Operação do dispositivo

### Botão de atualização

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/137.jpg" style={{width:700, height:'auto'}}/></div>

O botão de atualização na parte superior do dispositivo tem várias funções:

- **Pressionamento único**: Atualiza a tela manualmente e verifica se há novo conteúdo na plataforma SenseCraft. O buzzer emitirá um bipe para confirmar a ação. Esse botão também é usado para despertar o dispositivo. Você pode usá-lo quando o dispositivo estiver em repouso e um comando de atualização do painel normalmente não estiver disponível imediatamente para ele.

- **Pressionamento longo** (funcionalidade futura): Ativará o modo de entrada de voz.

### Botões de navegação

Os botões esquerdo e direito permitem navegar entre várias páginas se o painel contiver mais de uma:

- **Botão esquerdo**: Navega para a página anterior

- **Botão direito**: Navega para a próxima página

### Redefinição de rede

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/138.jpg" style={{width:700, height:'auto'}}/></div>

Se precisar se conectar a outra rede Wi-Fi:

**Passo 1.** Mantenha os dois botões de navegação (esquerdo e direito) pressionados simultaneamente por 2 segundos.

**Passo 2.** O dispositivo entrará no modo de configuração de Wi-Fi, e você poderá seguir novamente as etapas de [Configuração de rede](#configuração-de-rede) para se conectar a uma nova rede.

### Indicadores LED

- **LED vermelho**:
  - Apagado: Totalmente carregado ou não está carregando
  - Sempre aceso: carregando

- **LED verde**:
  - Aceso por 30 segundos na inicialização: O dispositivo está ligando

### Operação com bateria

Ao operar com alimentação por bateria:

- O dispositivo entrará automaticamente no modo de baixo consumo entre as atualizações

- A duração da bateria depende da frequência de atualização (normalmente 3 meses com carga completa e configurações padrão)

- O dispositivo exibirá um ícone de bateria fraca no canto superior direito quando o nível da bateria estiver abaixo de 20%

:::tip
Se você quiser escrever seu próprio código para ler a tensão da bateria, será mais preciso adicionar um atraso de 10 ms antes da função analogRead().
:::

### Pinos de expansão

O reTerminal E1001 possui um conector de expansão de 8 pinos (J2) que oferece opções de conectividade para adicionar sensores externos, módulos ou outros componentes de hardware e ampliar as funcionalidades do dispositivo. Esse conector de expansão disponibiliza vários pinos GPIO e interfaces de comunicação do ESP32-S3, tornando-o um ponto de conexão versátil para seus projetos faça você mesmo.

#### Pinagem do conector de expansão

O conector de expansão de 8 pinos (J2) possui a seguinte pinagem:

:::note
Ao visualizar o dispositivo pela parte traseira, com o botão superior voltado para cima, os pinos do conector de expansão são numerados de baixo para cima, começando pelo pino 1 na parte inferior e terminando no pino 8 na parte superior.
:::

<div class="table-center">
 <table align="center">
  <tr>
   <th>Pino (de baixo para cima)</th>
   <th>Identificação</th>
   <th>Pino do ESP32-S3</th>
   <th>Função</th>
   <th>Descrição</th>
  </tr>
  <tr>
   <td>1</td>
   <td>HEADER_3V3</td>
   <td>-</td>
   <td>Alimentação</td>
   <td>Alimentação de 3,3 V para dispositivos externos</td>
  </tr>
  <tr>
   <td>2</td>
   <td>GND</td>
   <td>-</td>
   <td>Terra</td>
   <td>Referência de terra comum</td>
  </tr>
  <tr>
   <td>3</td>
   <td>ESP_IO46</td>
   <td>GPIO46</td>
   <td>GPIO</td>
   <td>Entrada/saída de uso geral com capacidade de entrada analógica</td>
  </tr>
  <tr>
   <td>4</td>
   <td>ESP_IO2/ADC1_CH4</td>
   <td>GPIO2</td>
   <td>GPIO/ADC</td>
   <td>Entrada/saída de uso geral com capacidade de entrada analógica (canal 4 do ADC1)</td>
  </tr>
  <tr>
   <td>5</td>
   <td>ESP_IO17/TX1</td>
   <td>GPIO17</td>
   <td>GPIO/UART TX</td>
   <td>Sinal GPIO ou de transmissão UART (TX)</td>
  </tr>
  <tr>
   <td>6</td>
   <td>ESP_IO18/RX1</td>
   <td>GPIO18</td>
   <td>GPIO/UART RX</td>
   <td>Sinal GPIO ou de recepção UART (RX)</td>
  </tr>
  <tr>
   <td>7</td>
   <td>ESP_IO20/I2C0_SCL</td>
   <td>GPIO20</td>
   <td>GPIO/I2C SCL</td>
   <td>Sinal GPIO ou de clock I2C</td>
  </tr>
  <tr>
   <td>8</td>
   <td>ESP_IO19/I2C0_SDA</td>
   <td>GPIO19</td>
   <td>GPIO/I2C SDA</td>
   <td>Sinal GPIO ou de dados I2C</td>
  </tr>
 </table>
</div>

<!-- ## Posicionamento do dispositivo -->
<!--

O reTerminal E1001 acompanha um suporte impresso em 3D que permite posicionar o dispositivo na vertical para uma visualização ideal:

**Passo 1.** Localize o suporte impresso em 3D incluído na embalagem.

**Passo 2.** Posicione o suporte na área de montagem designada na parte inferior traseira do reTerminal E1001, onde estão localizadas as porcas embutidas.

**Passo 3.** Use uma chave de fenda longa para fixar o suporte ao dispositivo, apertando os parafusos nas porcas embutidas na parte traseira do reTerminal E1001.

**Passo 4.** Depois de fixá-lo firmemente, coloque o reTerminal E1001 em uma superfície plana, onde o suporte o manterá na posição vertical.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/139.jpg" style={{width:600, height:'auto'}}/></div>

:::note
O suporte oferece um ângulo de visualização fixo e não pode ser ajustado. Esse posicionamento fixo foi projetado para oferecer visibilidade ideal na maioria dos cenários de uso.

O suporte permite colocar o dispositivo em mesas, bancadas ou prateleiras, tornando-o ideal para uso como tela de informações, painel de controle ou porta-retratos digital em diversos ambientes.
:::

-->

## Solução de problemas

### P1: O dispositivo não liga

- Certifique-se de que o interruptor de alimentação esteja na posição ligado
- Conecte o cabo USB-C para carregar o dispositivo
- Verifique se o LED vermelho está sempre aceso (indicando carregamento)
- Se estiver usando alimentação por bateria, certifique-se de que a bateria esteja conectada corretamente e carregada

### P2: Não é possível conectar ao Wi-Fi

- Verifique se você está inserindo a senha correta do Wi-Fi
- Certifique-se de que sua rede Wi-Fi esteja funcionando
- Verifique se o roteador Wi-Fi é compatível com redes de 2,4 GHz (5 GHz não é compatível)
- Tente posicionar o dispositivo mais perto do roteador Wi-Fi

### P3: A tela não atualiza

- Pressione o botão de atualização para iniciar uma atualização manualmente
- Verifique se o dispositivo está conectado ao Wi-Fi (sem ícone de desconexão no canto)
- Verifique sua conta SenseCraft para garantir que o painel tenha sido enviado corretamente
- Se o problema persistir, tente reiniciar o dispositivo
- Se o dispositivo ainda não responder após a reinicialização, grave novamente o firmware correspondente na plataforma SenseCraft Seeedash e verifique se o dispositivo consegue atualizar normalmente

### P4: Conexão de rede perdida

- O dispositivo tentará se reconectar automaticamente às redes conhecidas
- Quando a conexão for restabelecida, o ícone de desconexão do Wi-Fi desaparecerá
- Se não for possível reconectar, siga o procedimento de redefinição de rede acima

### P5: Não é possível encontrar a porta serial (COM) no macOS

Se o Mac não reconhecer o reTerminal via USB, siga este guia resumido para instalar o driver CH340/CH340K:

**Passo 1. Baixe e instale o driver**
Baixe o driver na [página oficial da WCH](https://www.wch-ic.com/downloads/CH34XSER_MAC_ZIP.html) e execute `CH34xVCPDriver.pkg`. 
:::tip
Se o macOS bloquear a instalação, acesse **System Settings → Privacy & Security**, role a tela para encontrar o software bloqueado da WCH e clique em **Allow**.
:::
<div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/02_installer_welcome.jpg" style={{ width: '48%', height: 'auto' }} />
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/03_install_success.jpg" style={{ width: '48%', height: 'auto' }} />
</div>

**Passo 2. Ative a extensão do driver (essencial)**
Abra o aplicativo **CH34xVCPDriver** pelo Launchpad, clique em **Install** e acesse **System Settings → General → Login Items & Extensions → Driver Extensions**. Altere **CH34xVCPDriver Extensions** para **ON** (azul).
<div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/04_driver_extension_toggle1.jpg" style={{ width: '48%', height: 'auto' }} />
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/04_driver_extension_toggle2.jpg" style={{ width: '48%', height: 'auto' }} />
</div>

**Passo 3. Conecte e verifique**
Certifique-se de que o **interruptor de alimentação do dispositivo esteja ligado** e use um **cabo USB-C de dados** (não apenas de carregamento). Abra o Terminal e execute:
```bash
ls /dev/tty.wch*
# Expected output: /dev/tty.wchusbserialxxx
```
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/06_check%20installation.jpg" style={{width:500, height:'auto'}}/></div>

Se você vir o caminho do dispositivo na saída, o driver está instalado corretamente e seu reTerminal está pronto para uso!

### P6: O dispositivo não está carregando

Se você perceber que o dispositivo não está carregando, tente substituir o carregador por um adaptador de energia que não seja da marca Apple.

## Recursos

- [Esquema do reTerminal E1001 (PDF)](https://files.seeedstudio.com/wiki/reterminal_e10xx/res/202004307_reTerminal_E1001_V1_2_SCH_251120.pdf)
- [Folha de dados do ESP32-S3](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/esp32-s3_datasheet.pdf)
- [Documentação da plataforma SenseCraft Seeedash](https://wiki.seeedstudio.com/pt-br/sensecraft_hmi_overview)
- [Modelo 3D do gabinete do reTerminal E1001 (STP)](https://files.seeedstudio.com/wiki/reterminal_e10xx/res/reTerminal_E1001_E1002_3D.stp)
<!-- - [Repositório GitHub](/pt-br/getting_started_with_reterminal_e1001) -->

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
