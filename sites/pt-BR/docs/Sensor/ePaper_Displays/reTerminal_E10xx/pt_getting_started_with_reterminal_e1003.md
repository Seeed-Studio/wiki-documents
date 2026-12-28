---
description: O reTerminal E1003 é uma tela ePaper monocromática de código aberto de 10,3 polegadas, com 16 níveis de escala de cinza e alta resolução de 1404×1872 pixels, com suporte à interação por toque no firmware Seeedash v1.1.2.
title: Primeiros passos com o reTerminal E1003
image: https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1003/1.webp
slug: /getting_started_with_reterminal_e1003
sidebar_position: 4
sku: 100090602
last_update:
  date: 09/10/2026
  author: Luki
createdAt: '2026-03-18'
updatedAt: '2026-09-10'
url: https://wiki.seeedstudio.com/pt-br/getting_started_with_reterminal_e1003/
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Primeiros passos com o reTerminal E1003

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1003/1.jpg" style={{width:800, height:'auto'}}/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/reTerminal-E1003-p-6731.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
    </a>
</div>

:::tip Experimente demonstrações sem configurar um ambiente de desenvolvimento
Se quiser visualizar rapidamente os resultados dos projetos ou experimentar o firmware de demonstração básico antes de configurar um ambiente de desenvolvimento, acesse o **[reTerminal E-Series Firmware Hub](https://seeed-projects.github.io/OSHW-reTerminal-Series-E-D/)**. Você pode escolher um dispositivo compatível da série reTerminal E e gravar o firmware de demonstração diretamente pelo navegador.

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://seeed-projects.github.io/OSHW-reTerminal-Series-E-D/" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Gravador de firmware 🖱️</font></span></strong>
    </a>
</div><br />
:::

## Introdução

O reTerminal E1003 é uma tela ePaper monocromática de código aberto de 10,3 polegadas com suporte a toque, 16 níveis de escala de cinza e alta resolução de 1404×1872 pixels, com bateria de até 6 meses de duração (com base em uma atualização por dia). Equipado com ESP32-S3, ele oferece suporte nativo à nossa plataforma de interface sem código [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) para criar painéis com facilidade. Seja para visualizar e controlar painéis de casas inteligentes, exibir informações em escritórios ou desenvolver projetos educacionais, este dispositivo pronto para uso e com suporte a toque oferece imagens impressionantes e personalização flexível para atender a todas as suas necessidades.

:::tip
A interação por toque no reTerminal E1003 é compatível a partir da versão v1.1.2 do firmware [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi). O aplicativo SenseCraft Seeedash requer o firmware v2.0.0 ou posterior — recomendamos atualizar para o firmware mais recente para obter a melhor experiência.
O suporte a bibliotecas relacionadas ao toque está previsto para uma futura versão de código aberto, proporcionando maior flexibilidade para personalizar painéis. Mais novidades serão compartilhadas em breve.

O reTerminal E1003 é compatível com [ESPHome](/pt-br/reterminal_e10xx_with_esphome) e Home Assistant. Comece pelo [cookbook da tela](/pt-br/reterminal_e10xx_with_esphome) e prossiga para [E/S, bateria, toque e baixo consumo de energia](/pt-br/reterminal_e10xx_with_esphome_advanced) e [RTC, cartão SD e microfone](/pt-br/reterminal_e10xx_with_esphome_rtc_sd_microphone). O driver da tela do E1003 requer o ESPHome **2026.7.0 ou posterior**.
:::

### Recursos

- Atualização completa em 3 segundos para painéis ePaper mais responsivos
- Crie interfaces interativas facilmente com o [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) e o suporte a toque
- Imagens nítidas com escala de cinza de 16 níveis e tela ePaper de alta resolução
- Bateria com duração de até 6 meses (com base em uma atualização por dia)
- Personalização flexível de hardware e software


## Especificações

<div class="table-center">
	<table align="center">
		<tr>
			<th align="center">Item</th>
			<th align="center">Descrição</th>
		</tr>
		<tr>
			<td align="center"><strong>Nome do produto</strong></td>
			<td align="center">reTerminal E1003</td>
		</tr>
		<tr>
			<td align="center"><strong>Processador</strong></td>
			<td align="center">ESP32-S3 com 8 MB de PSRAM</td>
		</tr>
		<tr>
			<td align="center"><strong>Armazenamento</strong></td>
			<td align="center">32 MB de memória flash; compatível com cartão microSD</td>
		</tr>
		<tr>
			<td align="center"><strong>Tela</strong></td>
			<td align="center">10,3" monocromática / escala de cinza de 16 níveis</td>
		</tr>
		<tr>
			<td align="center"><strong>Resolução</strong></td>
			<td align="center">1404 x 1872 pixels</td>
		</tr>
		<tr>
			<td align="center"><strong>Cartão microSD</strong></td>
			<td align="center">Compatível com cartões microSD de até 64 GB (FAT32)</td>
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
			<td align="center"><strong>Áudio</strong></td>
			<td align="center">Buzzer para alerta sonoro</td>
		</tr>
		<tr>
			<td align="center"><strong>Bateria</strong></td>
			<td align="center">3000mAh</td>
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
			<td align="center">224mm x 187mm x 18.6mm</td>
		</tr>
	</table>
</div>


## Aplicações

- **Painéis de automação residencial:** Exiba dados da casa inteligente em tempo real, como temperatura, umidade e qualidade do ar, por meio do Home Assistant.
- **Porta-retrato eletrônico monocromático de baixo consumo:** Com o [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) ou o aplicativo, você pode enviar facilmente uma série de fotos do seu álbum de forma remota. Combinado com uma tela e-ink monocromática grande e de alta resolução, ele exibe imagens com consumo ultrabaixo de energia, para que você não precise mais se preocupar com a duração da bateria.
- **Telas inteligentes para escritórios:** Exiba a disponibilidade de salas de reunião, horários do escritório ou orientações em telas ePaper de baixo consumo que permanecem sempre ligadas.
- **Telas para varejo e informações públicas:** Placas ePaper de baixo consumo para cardápios, horários ou indicadores de ocupação, com bateria de longa duração.


## Visão geral do hardware

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/208.png" style={{width:1000, height:'auto'}}/></div>

1. **Tela ePaper de 10,3 polegadas:** Painel monocromático com suporte a toque, escala de cinza de 16 níveis e resolução de 1404×1872
2. **Botões:** Localizados na parte superior do dispositivo — o **botão verde** atualiza a tela manualmente; os **dois botões brancos** avançam e retrocedem entre as páginas
3. **Microfone:** Microfone digital PDM integrado para aplicações de interação por voz
4. **Slot para cartão microSD / cartão TF:** Para expansão do armazenamento (FAT32, até 64 GB)
5. **Interruptor de alimentação:** Para ligar ou desligar o dispositivo.
6. **LED vermelho de alimentação:** Indica o estado de carregamento da bateria.
7. **LED verde de status:** Indica o estado operacional ou do sistema atual.
8. **Porta USB-C para dados e carregamento:** Para carregar o dispositivo e transmitir dados.
9. **Porta de expansão:** Conector de pinos que fornece conexões VDD, GND, I2C e GPIO para sensores, módulos ou periféricos externos.
10. **Orifícios para parafusos de montagem do suporte:** Orifícios rosqueados na parte traseira do dispositivo para fixar o suporte.

## Primeiros passos

O reTerminal E1003 vem com firmware pré-instalado compatível com o **[SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi)**, uma plataforma sem código que permite criar e implantar painéis personalizados com facilidade.

### Preparação

**Passo 1.** Retire o reTerminal E1003 da embalagem e verifique se todos os componentes estão incluídos:

- Tela ePaper reTerminal E1003
- Cabo USB tipo C
- Guia de início rápido
- Chave de fenda
- Parafusos
- Suporte impresso em 3D

**Passo 2.** (Opcional) Instale o suporte impresso em 3D para posicionar o dispositivo na vertical:

Localize o suporte impresso em 3D incluído na embalagem. Posicione o suporte na área de montagem designada na parte traseira do reTerminal E1003, onde estão localizadas as porcas embutidas. Use uma chave de fenda para fixar o suporte ao dispositivo, apertando os parafusos nas porcas embutidas na parte traseira do reTerminal E1003. Depois de fixá-lo firmemente, coloque o reTerminal E1003 em uma superfície plana, onde o suporte o manterá na posição vertical.

:::note
O suporte oferece um ângulo de visão fixo e não pode ser ajustado. Essa posição fixa foi projetada para oferecer visibilidade ideal na maioria dos cenários de uso.
:::

**Passo 3.** (Opcional) Insira um cartão microSD se planeja usar o dispositivo como porta-retrato digital ou precisa de armazenamento adicional.

:::note
O reTerminal E1003 é compatível com cartões microSD de até **64 GB** no formato FAT32.  
Cartões maiores que 32 GB geralmente são formatados como exFAT por padrão. Após a formatação em FAT32, eles podem ser montados e usados para armazenar imagens.
:::

**Passo 4.** (Opcional) Instale os drivers USB, se necessário:

Dependendo do seu sistema operacional, talvez seja necessário instalar drivers USB para garantir a comunicação adequada com o reTerminal E1003:

<Tabs>
<TabItem value="Windows" label="Windows" default>

- Os sistemas Windows 11 geralmente incluem o driver por padrão
- Para o Windows 10 e versões anteriores, talvez seja necessário baixar e instalar o driver CH341 no [site oficial da WCH](https://www.wch-ic.com/downloads/CH341SER_ZIP.html)

</TabItem>

<TabItem value="MacOS" label="MacOS">

Se você usa um Mac e nunca instalou manualmente o driver CH34X, siga as etapas abaixo para concluir a instalação:

**Passo 1. Baixe e instale o driver**
Baixe o driver na [página oficial da WCH](https://www.wch-ic.com/downloads/CH34XSER_MAC_ZIP.html) e execute `CH34xVCPDriver.pkg`. 
:::tip
Se o macOS bloquear a instalação, acesse **System Settings → Privacy & Security**, role a tela para encontrar o software WCH bloqueado e clique em **Allow**.
:::
<div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/02_installer_welcome.jpg" style={{ width: '48%', height: 'auto' }} />
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/03_install_success.jpg" style={{ width: '48%', height: 'auto' }} />
</div>

**Passo 2. Ative a extensão do driver (essencial)**
Abra o aplicativo **CH34xVCPDriver** pelo Launchpad, clique em **Install** e acesse **System Settings → General → Login Items & Extensions → Driver Extensions**. Ative **CH34xVCPDriver Extensions**, deixando a chave em **ON** (azul).
<div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/04_driver_extension_toggle1.jpg" style={{ width: '48%', height: 'auto' }} />
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/04_driver_extension_toggle2.jpg" style={{ width: '48%', height: 'auto' }} />
</div>

**Etapa 3. Conectar e verificar**
Certifique-se de que a **chave de alimentação do dispositivo esteja ligada** e use um **cabo USB-C para dados** (não apenas para carregamento). Abra o Terminal e execute:
```bash
ls /dev/tty.wch*
# Expected output: /dev/tty.wchusbserialxxx
```
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/06_check%20installation.jpg" style={{width:500, height:'auto'}}/></div>

Se o caminho do dispositivo aparecer na saída, o driver está instalado corretamente e seu reTerminal está pronto para uso!

</TabItem>

<TabItem value="Linux" label="Linux">

O Ubuntu 22.04 e versões posteriores incluem os drivers necessários por padrão.
Em distribuições mais antigas, se o dispositivo não for reconhecido, talvez seja necessário carregar o driver manualmente.


</TabItem>
</Tabs>

### Ligar

**Etapa 1.** Ligue o dispositivo deslizando a chave de alimentação para a posição **ligada**. A chave de alimentação está localizada na parte traseira da unidade.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/235.gif" style={{width:700, height:'auto'}}/></div>

**Etapa 2.** Na primeira inicialização, o dispositivo exibirá informações do produto e instruções de configuração de rede.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/229.png" style={{width:600, height:'auto'}}/></div><br />

**Etapa 3.** O LED verde de status acende por aproximadamente 3 segundos e depois apaga, indicando que o dispositivo está ligado e inicializando. Se nenhuma ação for realizada em 30 segundos, o dispositivo entrará automaticamente no modo de suspensão para economizar energia.

:::tip
Portanto, precisamos concluir as próximas etapas de configuração da rede durante esse período. Quando o dispositivo entrar em suspensão, você não conseguirá encontrar seu ponto de acesso. Nesse caso, você pode reativar o dispositivo pressionando o botão **Refresh** na parte superior da unidade.
:::

### Configuração de rede

<Tabs>
<TabItem value="Network Setup via PC" label="Configuração de rede pelo PC" default>

**Etapa 1.** Conecte-se ao ponto de acesso Wi-Fi do dispositivo pelo smartphone ou computador. O nome do ponto de acesso aparecerá na tela (não é necessária senha). As credenciais de rede são `reTerminal E1003-{MAC Address}`.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/228.png" style={{width:400, height:'auto'}}/></div><br />

**Etapa 2.** Após a conexão, seu celular deverá redirecionar automaticamente para a página de configuração do Wi-Fi. Caso isso não aconteça, você pode escanear com o celular o código QR exibido na tela do reTerminal E1003 ou abrir um navegador e acessar `192.168.4.1` manualmente.

Se você inserir uma senha incorreta, basta digitá-la novamente e enviar.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/222.png" style={{width:700, height:'auto'}}/></div><br />

**Etapa 3.** Selecione sua rede Wi-Fi local e digite a senha. Em seguida, clique em "Connect".

:::note
O display ePaper da série reTerminal E é compatível apenas com redes Wi-Fi de 2,4 GHz, não com redes de 5 GHz ou outras bandas.
:::

**Etapa 4.** Após a conexão bem-sucedida, o dispositivo emitirá um sinal sonoro de confirmação e exibirá uma tela com o código de pareamento.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/230.png" style={{width:600, height:'auto'}}/></div>

### Conexão à plataforma SenseCraft

**Etapa 1.** Acesse [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) no navegador e crie uma conta ou entre na sua conta.



**Etapa 2.** Na barra lateral esquerda, clique em **Device** para acessar a página de dispositivos e, em seguida, clique no botão **+ New Device** no canto superior esquerdo.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/225.png" style={{width:600, height:'auto'}}/></div>

**Etapa 3.** Dê um nome ao dispositivo, insira o código de pareamento exibido na tela dele e clique em **Create**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/8.png" style={{width:600, height:'auto'}}/></div>

**Etapa 4.** Após o pareamento, o dispositivo exibirá uma mensagem solicitando que você crie seu primeiro painel.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/231.png" style={{width:600, height:'auto'}}/></div>

</TabItem>
<TabItem value="Network Setup via SenseCraft Seeedash App" label="Configuração de rede pelo aplicativo Seeedash">

O aplicativo SenseCraft Seeedash pode adicionar seu reTerminal E1003 via Bluetooth e configurar o Wi-Fi no mesmo processo.

**Etapa 1.** Baixe o aplicativo na [página do aplicativo SenseCraft](https://sensecraft.seeed.cc/hmi/tools/app) ou pesquise por **Seeedash** na App Store ou no Google Play. Em seguida, entre com sua conta SenseCraft.

**Etapa 2.** Na página **Devices**, toque em **Connect Device** → **Scan device** e selecione seu reTerminal E1003 na lista.

**Etapa 3.** Quando **Connected Successfully** aparecer, toque em **Connect Wi-Fi Network**, selecione sua rede Wi-Fi de 2,4 GHz e digite a senha.

Para obter o guia completo de vinculação, configuração do Wi-Fi e uso diário, consulte [Vinculação e uso do aplicativo](#vinculação-e-uso-do-aplicativo).

</TabItem>
</Tabs>

### Atualização de firmware

Depois que o dispositivo for adicionado à sua conta SenseCraft, a plataforma verificará automaticamente a versão do firmware. Se houver uma versão mais recente disponível, você receberá uma solicitação para atualizar.

Você também pode verificar a versão do firmware manualmente a qualquer momento:

**Etapa 1.** Na página **Device**, encontre seu reTerminal E1003 para visualizar os detalhes e anote a **versão atual do firmware**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/227.png" style={{width:350, height:'auto'}}/></div>

**Etapa 2.** Na barra lateral esquerda, clique em **Tools** e abra a aba **Firmware Flasher** para ver a **versão mais recente do firmware** disponível para este dispositivo.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/202.png" style={{width:1000, height:'auto'}}/></div>

**Etapa 3.** Se a versão atual for anterior à mais recente, siga o processo de 3 etapas na página Firmware Flasher para atualizar:

1. **Selecione seu dispositivo** — conecte o reTerminal E1003 ao computador pelo cabo USB-C, certifique-se de que a chave de alimentação esteja **ligada**, clique em **Select** e escolha seu dispositivo na lista.

2. **Selecione o firmware** — escolha o firmware mais recente no menu suspenso de opções de versão.

3. **Grave** — clique em **Flash** e aguarde a conclusão da atualização. Ative **Full Flash** somente se quiser restaurar o dispositivo ao estado de fábrica (todos os dados, configurações e designs serão apagados).

:::note

1. A atualização do firmware garante o melhor desempenho e acesso aos recursos mais recentes. A interação por toque no reTerminal E1003 requer o firmware **v1.1.2 ou posterior**. O aplicativo SenseCraft Seeedash requer o firmware **v2.0.0 ou posterior** — recomendamos atualizar para o firmware mais recente para obter a melhor experiência.

2. Não é possível gravar o firmware corretamente quando o dispositivo está desligado ou em suspensão. Se você selecionar a porta correta do dispositivo, mas o progresso da gravação do firmware não aparecer, talvez seja necessário reativar o dispositivo pressionando o botão **Refresh** na parte superior da unidade e tentar novamente.

3. **Faça uma gravação padrão** para manter sua configuração: o Wi-Fi, os designs implantados e as imagens serão preservados. **Faça uma gravação completa para recomeçar**: todos os dados, configurações e designs serão apagados (estado de fábrica).

:::

### Vinculação e uso do aplicativo

O **aplicativo SenseCraft Seeedash** (v1.4.0) permite adicionar seu reTerminal E1003 via Bluetooth, conectá-lo ao Wi-Fi e gerenciar seu conteúdo pelo celular. O aplicativo é compatível com reTerminal E1001–E1004 e reTerminal Sticky. O dispositivo deve executar o firmware **v2.0.0 ou posterior**.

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
- Ligue o reTerminal E1003 e mantenha-o por perto. O dispositivo deve executar o firmware v2.0.0 ou posterior.
- Tenha em mãos o nome e a senha da rede Wi-Fi de 2,4 GHz se quiser conectar-se ao Wi-Fi durante a vinculação.

#### Vincule seu reTerminal E1003

**Etapa 1.** Na página **Devices**, toque em **Connect Device** e escolha **Scan device**. Se nenhum dispositivo tiver sido adicionado, a página exibirá **No Devices Connected**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_01_connect_device.png" style={{width:300, height:'auto'}}/></div><br />

**Etapa 2.** Aguarde enquanto **Searching for devices...** é exibido e selecione seu reTerminal E1003 na lista. Cada item mostra o nome e o número de série do dispositivo.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_02_search_devices.png" style={{width:300, height:'auto'}}/></div><br />

**Etapa 3.** O aplicativo exibe **Connecting to device...** e solicita que você verifique a tela do dispositivo.

**Passo 4.** Quando **Connected Successfully** aparecer, escolha **Connect Wi-Fi Network** para configurar o Wi-Fi agora ou **Skip Wi-Fi setup** para fazer isso mais tarde.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_03_connected_successfully.png" style={{width:300, height:'auto'}}/></div><br />

**Passo 5.** Selecione sua rede Wi-Fi de 2,4 GHz na lista, digite a senha e toque em **Connect**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_04_wifi_password.png" style={{width:300, height:'auto'}}/></div><br />

**Passo 6.** Após a conexão, o dispositivo aparece na página **Devices** e abre seu painel.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_05_device_home_e1001.png" style={{width:300, height:'auto'}}/></div><br />

:::tip
Se você escolher **Skip Wi-Fi setup**, o dispositivo permanecerá conectado por Bluetooth. Alguns recursos de nuvem, como conteúdo remoto e atualizações de firmware, só funcionam depois que o dispositivo é conectado ao Wi-Fi.
:::

:::note
Para reabrir a janela de provisionamento por Bluetooth, desperte o dispositivo e mantenha pressionadas **as teclas de página para cima e para baixo ao mesmo tempo**. Em seguida, abra **Device Settings > Wi-Fi Settings** no aplicativo.
:::

#### O que você pode fazer no aplicativo

- **Página inicial do dispositivo e lista de reprodução** — veja o que o dispositivo está exibindo, adicione fotos ou designs e toque em **Apply** para enviar a lista de reprodução ao dispositivo. Adicionar conteúdo não altera o dispositivo até que você aplique as alterações.
- **Configurações do dispositivo** — renomeie o dispositivo, altere a rede Wi-Fi, defina o intervalo de atualização, silencie o buzzer, ative a economia de bateria, atualize o firmware, compartilhe o dispositivo ou remova-o da sua conta.
- **Compartilhamento do dispositivo** — convide outra conta SenseCraft com um código de compartilhamento de 6 dígitos.
- **Atualização de firmware** — quando uma nova versão do firmware estiver disponível, siga a instrução no aplicativo. Mantenha o dispositivo próximo e conectado por Bluetooth durante a atualização.
- **Web e aplicativo** — os designs criados no espaço de trabalho da web também aparecem no aplicativo. Os designs que usam componentes exclusivos da web são marcados como **Web Only**.

A página **Device Settings** reúne informações do dispositivo, compartilhamento, economia de energia, Wi-Fi e atualizações de firmware:

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_06_device_settings_e1001.png" style={{width:300, height:'auto'}}/></div><br />

#### Saiba mais

Para consultar os guias completos passo a passo, veja a documentação oficial do aplicativo SenseCraft Seeedash:

- [Início rápido do aplicativo](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/getting_started/)
- [Lista de dispositivos e compatibilidade](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_list/)
- [Página inicial do dispositivo e lista de reprodução](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_home/)
- [Fotos e designs](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/photos_designs/)
- [Configurações do dispositivo e Wi-Fi](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_settings/)
- [Compartilhamento do dispositivo](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_share/)

## Exiba conteúdo no seu reTerminal E1003

Depois de emparelhar seu dispositivo, você pode começar a usá-lo para exibir o que quiser. Recomendamos o **[SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi)** — uma plataforma de nuvem sem código que permite criar e enviar conteúdo para o seu reTerminal E1003 em apenas alguns cliques.

O [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) tem sua própria Wiki dedicada, com tutoriais completos e documentação dos recursos. Para guias detalhados (configuração de conta, gravação de firmware, uso avançado do editor, envio de conteúdo etc.), consulte:

- **[Wiki do SenseCraft Seeedash](https://sensecraft-hmi-docs.seeed.cc/en/)**

Como este artigo é um **guia de introdução** ao produto, não repetiremos o mesmo conteúdo aqui — a seção a seguir mostra apenas como exibir algo rapidamente no seu reTerminal E1003.

### Página inicial — Comece com um modelo da comunidade

A maneira mais rápida de exibir algo na tela é começar com um modelo pronto. Na página **Home** do [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi), você encontrará uma coleção ampla e em constante crescimento de modelos criados pela comunidade — painéis, relógios, painéis meteorológicos, murais de citações, calendários, porta-retratos e muito mais. Explore a galeria, escolha o design que preferir e envie-o para o seu reTerminal E1003 com um clique.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/206.png" style={{width:1000, height:'auto'}}/></div>

### Espaço de trabalho — Gerencie e crie seu próprio conteúdo

A página **Workspace** é onde você gerencia todas as páginas e conteúdos exibidos no dispositivo atualmente vinculado. Nela, você pode:

- Criar e organizar suas próprias páginas de design do zero
- Enviar imagens e organizá-las em apresentações de slides
- Combinar texto, widgets, formas, dados, feeds RSS, conteúdo da web e muito mais em um único editor de arrastar e soltar
- Enviar o design final sem fio para o seu reTerminal E1003

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/226.png" style={{width:1000, height:'auto'}}/></div>

Depois de salvar seu design, clique em **Deploy to Device**, selecione seu reTerminal E1003 emparelhado e o conteúdo será transmitido sem fio para o dispositivo. A tela ePaper será atualizada para exibir seu design. A interação por toque requer o firmware **v1.1.2 ou posterior**. O aplicativo SenseCraft Seeedash requer o firmware **v2.0.0 ou posterior** — atualize para o firmware mais recente para obter a melhor experiência.

Para todo o restante — operações detalhadas do editor, dicas e notas de versão — consulte a [Wiki do SenseCraft Seeedash](https://sensecraft-hmi-docs.seeed.cc/en/).

## Controles manuais do dispositivo

### Botão de atualização

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/233.png" style={{width:700, height:'auto'}}/></div>

O botão de atualização na parte superior do dispositivo (verde) tem várias funções:

- **Pressionamento curto**: Atualiza a tela manualmente e verifica se há novo conteúdo na plataforma SenseCraft. O buzzer emitirá um bipe para confirmar a ação. Esse botão também é comumente usado para despertar o dispositivo quando ele entrou em modo de suspensão e a atualização do painel não está disponível imediatamente.

- **Pressionamento longo** (funcionalidade futura): Ativará o modo de entrada por voz.

### Botões de navegação

Os dois botões brancos de página na parte superior do dispositivo permitem navegar entre várias páginas se o painel contiver mais de uma:

- **Botão esquerdo**: Navega para a página anterior

- **Botão direito**: Navega para a próxima página

### Redefinição de rede

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/234.png" style={{width:700, height:'auto'}}/></div>

Se precisar se conectar a outra rede Wi-Fi:

**Passo 1.** Mantenha os dois botões de navegação (esquerdo e direito) pressionados simultaneamente por 2 segundos.

**Passo 2.** O dispositivo entrará no modo de configuração de Wi-Fi, e você poderá seguir novamente as etapas de [Configuração de rede](#configuração-de-rede) para se conectar a uma nova rede.

### Indicadores LED

- **Todos os LEDs apagados:**
  - Nenhum cabo USB conectado

- **LED vermelho:**
  - Permanece aceso quando o cabo USB está conectado e o carregamento está em andamento

- **LED verde:**
  - Acende por aproximadamente 3 segundos a cada inicialização e depois apaga
  - Permanece aceso quando o cabo USB está conectado e a bateria está totalmente carregada


### Funcionamento com bateria

Ao funcionar com bateria:

- O dispositivo entrará automaticamente no modo de baixo consumo entre as atualizações

- A duração da bateria depende da frequência de atualização (normalmente 6 meses com carga completa e uma atualização por dia)

- O dispositivo exibirá um ícone de bateria fraca no canto superior direito quando o nível da bateria estiver abaixo de 20%

:::tip
Se você quiser escrever seu próprio código para ler a tensão da bateria, será mais preciso adicionar um atraso de 10 ms antes da função analogRead().
:::

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/232.png" style={{width:300, height:'auto'}}/></div>


### Pinos de expansão

O reTerminal E1003 possui um conector de expansão de 6 pinos (J2) que oferece opções de conexão para adicionar sensores externos, módulos ou outros componentes de hardware e ampliar as funcionalidades do dispositivo. Esse conector de expansão disponibiliza vários pinos GPIO e interfaces de comunicação do ESP32-S3, tornando-o um ponto de conexão versátil para seus projetos faça você mesmo.

#### Pinagem do conector de expansão

O conector de expansão de 6 pinos (J2) tem a seguinte pinagem:

<div class="table-center">
	<table align="center">
		<tr>
			<th>Pino (de cima para baixo)</th>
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
			<td>ESP_IO47</td>
			<td>GPIO47</td>
			<td>GPIO/ADC</td>
			<td>Entrada/saída de uso geral com capacidade de entrada analógica</td>
		</tr>
		<tr>
			<td>4</td>
			<td>ESP_IO6/ADC1_CH</td>
			<td>GPIO6</td>
			<td>GPIO/ADC</td>
			<td>Entrada/saída de uso geral com capacidade de entrada analógica</td>
		</tr>
		<tr>
			<td>5</td>
			<td>ESP_IO20/I2C0_SCL</td>
			<td>GPIO20</td>
			<td>GPIO/I2C SCL</td>
			<td>Sinal de clock GPIO ou I2C</td>
		</tr>
		<tr>
			<td>6</td>
			<td>ESP_IO19/I2C0_SDA</td>
			<td>GPIO19</td>
			<td>GPIO/I2C SDA</td>
			<td>Sinal de dados GPIO ou I2C</td>
		</tr>
	</table>
</div>

## Solução de problemas

### P1: O dispositivo não liga

- Certifique-se de que o interruptor de alimentação esteja na posição ligado
- Conecte o cabo USB-C para carregar o dispositivo
- Verifique se o LED vermelho permanece aceso (indicando carregamento)
- Se estiver usando a bateria, certifique-se de que ela esteja conectada corretamente e carregada

### P2: Não é possível conectar ao Wi-Fi

- Verifique se você está digitando a senha correta do Wi-Fi
- Certifique-se de que sua rede Wi-Fi esteja funcionando
- Verifique se o roteador Wi-Fi é compatível com redes de 2,4 GHz (5 GHz não é compatível)
- Tente posicionar o dispositivo mais perto do roteador Wi-Fi

### P3: A tela não atualiza

- Pressione o botão de atualização para iniciar uma atualização manualmente
- Verifique se o dispositivo está conectado ao Wi-Fi (sem o ícone de desconexão no canto)
- Verifique sua conta SenseCraft para garantir que o painel esteja implantado corretamente
- Se o problema persistir, tente reiniciar o dispositivo
- Se o dispositivo ainda não responder após a reinicialização, grave novamente o firmware correspondente na plataforma [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) e verifique se a atualização normal foi restabelecida

### P4: Conexão de rede perdida

- O dispositivo tentará se reconectar automaticamente às redes conhecidas
- Quando a conexão for restabelecida, o ícone de desconexão do Wi-Fi desaparecerá
- Se não conseguir se reconectar, siga o procedimento de redefinição de rede acima

### P5: Não é possível encontrar a porta serial (COM) no macOS

Se o seu Mac não reconhecer o reTerminal via USB, siga este guia resumido para instalar o driver CH340/CH340K:

**Etapa 1. Baixe e instale o driver**
Baixe o driver na [página oficial da WCH](https://www.wch-ic.com/downloads/CH34XSER_MAC_ZIP.html) e execute `CH34xVCPDriver.pkg`. 
:::tip
Se o macOS bloquear a instalação, acesse **System Settings → Privacy & Security**, role a tela para encontrar o software WCH bloqueado e clique em **Allow**.
:::
<div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/02_installer_welcome.jpg" style={{ width: '48%', height: 'auto' }} />
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/03_install_success.jpg" style={{ width: '48%', height: 'auto' }} />
</div>

**Etapa 2. Ative a extensão do driver (essencial)**
Abra o aplicativo **CH34xVCPDriver** no Launchpad, clique em **Install** e acesse **System Settings → General → Login Items & Extensions → Driver Extensions**. Ative **CH34xVCPDriver Extensions**, colocando a chave em **ON** (azul).
<div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/04_driver_extension_toggle1.jpg" style={{ width: '48%', height: 'auto' }} />
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/04_driver_extension_toggle2.jpg" style={{ width: '48%', height: 'auto' }} />
</div>

**Etapa 3. Conecte e verifique**
Certifique-se de que o **interruptor de alimentação do dispositivo esteja ligado** e use um **cabo USB-C de dados** (não apenas de carregamento). Abra o Terminal e execute:
```bash
ls /dev/tty.wch*
# Expected output: /dev/tty.wchusbserialxxx
```
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/06_check%20installation.jpg" style={{width:500, height:'auto'}}/></div>

Se o caminho do dispositivo aparecer na saída, o driver está instalado corretamente e seu reTerminal está pronto para uso!

## Recursos

- [Esquema do reTerminal E1003 (PDF)](https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1003/202004522_reTerminal_E1003_V1.0_SCH_251231.pdf)
- [Modelo 3D do gabinete do reTerminal E1003 (STP)](https://files.seeedstudio.com/wiki/reterminal_e10xx/res/reTerminal_E1003_3D.stp)

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a melhor possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
