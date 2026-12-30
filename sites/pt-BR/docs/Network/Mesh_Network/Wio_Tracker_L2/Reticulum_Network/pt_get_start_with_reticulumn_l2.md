---
description: Este guia explica a instalação do Reticulous para conectar-se à rede mesh Reticulum usando o Seeed Studio L2 Pro.
title: Primeiros passos com o Reticulous
keywords:
  - reticulum
  - L2 Pro
  - reticulous
  - rede mesh
  - pilha de rede
  - rede mesh LoRa
  - independente do transporte
image: https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/reticulum-nodes.png
slug: /reticulum_l2_pro_reticulous
sku: 100029766
sidebar_position: 1
last_update:
  date: 11/27/2026
  author: Michelle Huang
createdAt: '2026-11-27'
updatedAt: '2026-11-27'
url: https://wiki.seeedstudio.com/pt-br/reticulum_l2_pro_reticulous/
---

# Reticulum no L2 Pro com Reticulous

## O que é Reticulum?

[Reticulum](https://reticulum.network/) é uma _pilha de rede_ mesh independente do transporte: com o Reticulum, os nós se interconectam por LoRa, Wi-Fi, Bluetooth BLE ou qualquer outro tipo de rádio disponível (FM, AM, UHF etc.).

O L2 Pro e um notebook executando o Reticulum podem enviar mensagens diretamente um ao outro. Cada dispositivo é um nó Reticulum. Um nó de transporte é opcional. Ele é um nó Reticulum que também encaminha o tráfego de outros nós.

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/reticulum-nodes.png" alt="An L2 Pro and a laptop communicate directly. An optional transport node forwards traffic to another Reticulum node." style={{width:900, height:'auto'}}/>
</div>

O Reticulum também difere de tentativas anteriores de criar redes mesh apenas com LoRa, pois é uma _pilha de rede_ completa, não apenas um protocolo de mensagens. Protocolos e aplicativos podem ser criados e usados sem limites _sobre_ o próprio Reticulum. O Reticulum é uma nova [filosofia](https://reticulum.network/manual/zen.html) para redes mesh e comunicações, voltada a redes _pós-internet_.

A pilha de rede Reticulum (RNS) oferece um imenso conjunto de possibilidades que está apenas começando a ser explorado. Sua [documentação](https://reticulum.network/manual/index.html) é extensa e é o ponto de partida para quem deseja compreendê-la em profundidade e desenvolver soluções com ela. 

Qualquer pessoa interessada em explorar o Reticulum pode fazê-lo usando um computador com qualquer sistema operacional. Um bom começo é usar um gerenciador de pacotes (apt, pip, pipx) para instalar facilmente o pacote básico _reticulum_ e seu aplicativo complementar para terminal, _nomadnet_, ou o programa gráfico _sideband_. Algumas pessoas podem preferir formas mais modernas e integradas de se conectar ao Reticulum, como [ratspeak](https://ratspeak.org/) ou [meshchatX](https://meshchatx.com/). Existem muitos aplicativos desse tipo que permitem conectar celulares e computadores à rede Reticulum, por exemplo, por Wi-Fi local ou pela internet.

## Reticulous.

Uma maneira simples e integrada de se conectar ao Reticulum, que exige pouco ou nenhum conhecimento técnico prévio, é o [Reticulous](https://reticulous.net/).

O Reticulous é um conjunto totalmente integrado para a série de microcontroladores ESP32, que executa uma pilha Reticulum completa, um sistema operacional gráfico (incluindo uma interface web) e vários aplicativos fáceis de usar para enviar mensagens, navegar por páginas do nomadnet, fazer chamadas de voz, participar de conferências de voz e muito mais, usando LoRa, Bluetooth e Wi-Fi.

O Reticulous é desenvolvido principalmente por Rop Gonggrijp, um pioneiro holandês da internet. Ele foi cuidadosamente projetado e programado exclusivamente com o uso de LLM.

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/1_reticulous-website.png" style={{width:900, height:'auto'}}/>
</div>

### Instalando o Reticulous no L2 Pro


1. Use um navegador compatível com _WebSerial_, como um navegador baseado no Chrome ou uma versão do Firefox posterior à v.151. Versões anteriores do Firefox exigem a [extensão WebSerial](https://addons.mozilla.org/en-US/firefox/addon/webserial-for-firefox/).

2. Acesse o [site do Reticulous](https://reticulous.net) no navegador, clique em _"flashing"_ e no link [open flashmon](https://reticulous.net/flashmon/), ou acesse diretamente o [flashmon](https://reticulous.net/flashmon/), o aplicativo de gravação do Reticulous.

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/2_reticulous-flashing.png" style={{width:600, height:'auto'}}/>
</div>

No Flashmon, abra _"Settings"_ (o ícone de engrenagem) e defina _"Build"_ como _"dev"_. Talvez ainda não haja uma versão estável disponível para o L2 Pro.

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/flashmon-settings-dev.png" alt="Flashmon Settings with Build set to dev" style={{width:300, height:'auto'}}/>
</div>

Sempre use a versão _dev_ mais recente do Reticulous. Ela é compatível com o Reticulum 1.6.2, que introduziu alterações incompatíveis com versões anteriores. Versões mais antigas do Reticulous podem ficar temporariamente impossibilitadas de se conectar à rede Reticulum mais ampla.

3. Certifique-se de que seu dispositivo esteja conectado via USB. Talvez seja necessário autorizar o navegador a _acessar a porta serial_ de diferentes maneiras, dependendo do navegador e do sistema operacional. 

Para usuários de sistemas operacionais baseados em Linux, seu usuário deve ser adicionado ao grupo _dialout_ por meio do comando:

```
sudo adduser [name-of-your-user] dialout
``` 

DICA: Se a gravação falhar, verifique se o L2 Pro está no modo DFU (a tela deve estar preta) e tente usar o Firefox para comparar. Conseguimos gravar o firmware no L2 Pro com o Edge após mudar para um computador com suporte mais completo a drivers seriais.

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/2_L2-usb-connect.jpg" style={{width:600, height:'auto'}}/>
</div>

4. O dispositivo precisa ser colocado no modo DFU para que a gravação seja possível. Pressione o botão de _usuário_ ("U/B"), localizado no centro do lado direito do dispositivo, e mantenha-o pressionado enquanto liga o dispositivo ou enquanto pressiona o botão de _reinicialização_, caso ele já esteja ligado. A tela ficará preta e o dispositivo estará no modo DFU, pronto para a gravação.

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/3_reticulous-flashing-detecting.png" style={{width:600, height:'auto'}}/>
</div>

5. O Reticulous Flashmon deve detectar o modelo correto do dispositivo e apresentar uma caixa de diálogo. Pressione _"Flash Reticulous to seeed-l2pro"_.

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/4_reticulous-flashing-in-progress.png" style={{width:600, height:'auto'}}/>
</div>

6. Aguarde a conclusão da gravação e o dispositivo será reiniciado.


### Configurando o Reticulous

Após a gravação bem-sucedida, há várias maneiras de configurar o Reticulous:

#### Pelo aplicativo de configuração inicial na tela

A tela do dispositivo solicitará que você configure parâmetros básicos: conectar-se a uma rede Wi-Fi, escolher uma senha mestra para o dispositivo e inserir alguns parâmetros LoRa.

#### Pela interface web

Um recurso útil do Reticulous é sua interface web. Por meio de um navegador, é possível controlar todas as funções do Reticulous com mais facilidade e espaço do que na própria tela do dispositivo. Ela também pode ser usada remotamente (no caso de dispositivos embarcados, como um Xiao instalado em uma caixa em um telhado ou varanda) e para dispositivos (como o Xiao) que nem sequer possuem tela ou interface.

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/5_reticulous-webui-LXMF.png" style={{width:900, height:'auto'}}/>
</div>

Durante os primeiros 10 minutos após a inicialização, o Reticulous criará uma rede Wi-Fi com um nome que começa com _"reticulous"_. Conecte-se a ela e acesse https://reticulous.local no navegador (pode aparecer um aviso sobre o certificado; isso é normal, basta prosseguir com a conexão).

Aqui você verá as mesmas opções de configuração inicial disponíveis no próprio dispositivo: senha mestra, configuração de Wi-Fi, parâmetros LoRa etc. 


#### Interfaces

Um conceito fundamental no Reticulum é o de _interfaces_. Como o Reticulum é independente do transporte, ele pode se conectar por qualquer meio disponível. Cada _interface_ é um meio de conexão. Ela deve ser configurada corretamente; então, o Reticulum encaminhará as informações de forma transparente por todas as interfaces, dependendo de onde o destino estiver localizado. Quando uma interface estiver indisponível, o tráfego continuará pelas interfaces restantes.

As interfaces podem ser configuradas no menu "settings" / "reticulum mesh" / "interfaces" e podem ser de vários tipos:

- _TCP_: um tipo de interface que se conecta ao Reticulum pela internet. É um bom ponto de partida se você quiser se conectar a uma parte mais ampla da rede Reticulum. Encontre endereços para usar como interfaces TCP no [diretório RNS recipes](https://directory.rns.recipes/)

- _auto_: a interface "auto" usa a conectividade disponível (Wi-Fi, Bluetooth BLE) para se conectar automaticamente a outros dispositivos ao alcance que tenham uma interface "auto" conectada. É a maneira mais simples de conectar dois dispositivos em uma rede local.

- _LoRa_: a configuração de parâmetros compartilhados para LoRa, como frequência base, largura de banda e fator de espalhamento (SF), permite que vários dispositivos se conectem a longas distâncias. Essas configurações devem ser definidas por consenso local, de acordo com os regulamentos locais, a ocupação das frequências e suas necessidades específicas.

- _Bluetooth_: se ativado, o dispositivo pode se conectar a outros dispositivos com interfaces Bluetooth ativadas. É bastante limitado em comparação com Wi-Fi ou LoRa, mas pode ser útil em alguns casos (dispositivos baseados em nRF52 não têm conexão Bluetooth, por exemplo...)

- _rnode_: um tipo especial de interface que conecta um dispositivo compatível com LoRa a outro dispositivo que NÃO é compatível com LoRa, para fornecer a ele essa capacidade (de certa forma, como um "modem LoRa"). O Reticulous permite essa função, de modo que seu L2 Pro pode ser usado para fornecer uma interface _rnode_ a um notebook ou celular, permitindo que ele se conecte ao Reticulum por LoRa, por meio de um cabo USB ou de uma conexão Bluetooth. Você pode fornecer conectividade a um dispositivo (notebook ou celular) usando uma interface rnode e, ao mesmo tempo, usar todas as outras funcionalidades do Reticulous. 


### Usando o Reticulous

#### Pela interface web

Depois que sua rede Wi-Fi estiver configurada, você poderá voltar à tela de configuração de Wi-Fi (acessando o menu _"settings"_ e depois o submenu _"wifi"_) para verificar o endereço IP do L2 Pro e digitá-lo no navegador de um computador conectado à mesma rede para acessar a interface web.

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/5_reticulous-touchscreenUI-wifi-settings.png" style={{width:300, height:'auto'}}/>
</div>

Depois de inserir sua _senha mestra_, você poderá acessar todas as funcionalidades do Reticulous no navegador, em um ambiente com janelas.

#### No dispositivo usando a tela sensível ao toque

O Reticulous apresenta uma interface semelhante à de um celular, com vários aplicativos dedicados ao uso de diferentes protocolos na rede Reticulum. Toque em cada aplicativo para usá-lo e use o botão _user_ (no meio do lado direito do dispositivo) para voltar à _gaveta de aplicativos_ a qualquer momento. Veja alguns exemplos de aplicativos:


<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/5_reticulous-touchscreenUI-main-menu.png" style={{width:300, height:'auto'}}/>
</div>


##### LXMF

LXMF (formato de mensagem extensível e leve) é o protocolo usado para enviar mensagens criptografadas pelo Reticulum. Insira o endereço LXMF de alguém ou aguarde até que o destino dessa pessoa seja anunciado e exibido na seção _"on the mesh"_ do aplicativo LXMF e comece a conversar!

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/5_reticulous-touchscreenUI-LXMF.png" style={{width:300, height:'auto'}}/>
</div>


##### Nomadnet

Alguns nós no Reticulum são nós Nomadnet, que disponibilizam páginas muito simples baseadas em texto, usando a linguagem de marcação _Micron_. Use o aplicativo Nomadnet para inserir manualmente o _destino_ de uma dessas páginas (por exemplo, a página Aleph Rngit é onde o código-fonte principal do Reticulum é distribuído por seu autor, Mark Qvist, no seguinte destino: "a8d24177d946de4f1f0a0fe1af9a1338") ou aguarde até que alguns destinos apareçam como _anúncios_ na seção _on the mesh_ do aplicativo Nomadnet.

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/6_reticulous-webui-Nomadnet.png" alt="Nomad Browser displaying a chat room in the Reticulous web UI" style={{width:900, height:'auto'}} />
</div>

##### RRC

RRC é o Reticulum Relay Chat, um protocolo semelhante ao antigo protocolo IRC usado na internet, que permite conversas em grupo em salas. 

Adicione o destino de um _hub_ conhecido (por exemplo, o destino do popular hub _rnscommunity_ é "28c7c1a68c735693aa8e6b8193ed44b2") ou aguarde até que um apareça anunciado na seção _on the mesh_ do aplicativo. Em seguida, conecte-se a ele e selecione uma sala para entrar ou crie a sua própria.


##### O céu é o limite!

Explore muitos outros aplicativos do conjunto Reticulous, saiba mais sobre o Reticulum e suas infinitas possibilidades, participe de uma comunidade de milhares de usuários, organize encontros públicos locais com seus amigos e testemunhe o nascimento da rede pós-internet! Você pode querer desenvolver seus próprios protocolos e aplicativos para o Reticulum... mas isso estaria além do escopo deste tutorial.


### Conectar-se a outros dispositivos

Para se conectar localmente a outros dispositivos ou criar uma rede mesh (esteja ela conectada ou não ao restante da rede Reticulum), você precisa garantir o seguinte:

1. O software Reticulum original é tão compacto e econômico em recursos que pode ser executado em qualquer computador com menos de 20 anos. Use qualquer notebook antigo, um Raspberry Pi antigo ou qualquer outro SBC como nó. Qualquer celular também serve. Qualquer outro dispositivo baseado em microcontrolador, como outro L2 Pro ou um Xiao, também seria um nó Reticulum perfeito...

2. Instale o Reticulum no outro dispositivo (ou o Reticulous, se for um dispositivo baseado em ESP32);

3. Tente conectar os dois dispositivos localmente antes de ingressar na rede Reticulum mais ampla. Ative a interface _"auto"_ em ambos os dispositivos com Wi-Fi ou Bluetooth ligado, ou use os mesmos parâmetros LoRa em ambos. Você também pode conectar os dispositivos por redes Wi-Fi interconectadas ou usar uma interface TCP em cada dispositivo para se conectar à internet.

4. Aguarde até que ambos os dispositivos tenham _anunciado_ seus _destinos_ um ao outro e use o aplicativo LXMF em um dispositivo para clicar no destino do outro, assim que ele aparecer na lista "on the mesh", para iniciar uma conversa;

DICA: A pilha de rede Reticulum depende, para seu roteamento, de _anúncios_ dos _destinos_ pelos nós e de _solicitações de caminho_ enviadas por um nó aos seus vizinhos para tentar encontrar um _caminho_ até um destino específico. Para se conectar a outro dispositivo executando o Reticulum, certifique-se de que ambos os dispositivos tenham _anunciado_ seus destinos aos vizinhos. Normalmente, isso é feito automaticamente quando o Reticulous é iniciado e, depois, a cada 30 minutos.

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