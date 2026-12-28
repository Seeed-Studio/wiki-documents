---
description: Receba transmissões ADS-B de 1090 MHz em um SenseCAP MeshTracker X1 e acompanhe aeronaves próximas em um navegador via Bluetooth ou USB Serial.
title: Rastreamento de aeronaves por ADS-B
keywords:
  - SenseCAP
  - MeshTracker X1
  - Meshtastic
  - LR2021
  - ADS-B
  - Rastreamento de aeronaves
  - 1090 MHz
  - Web Bluetooth
image: https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/reports.png
slug: /meshtastic_x1_adsb
sku: 100093876,100019795
sidebar_position: 2
last_update:
  date: 12/23/2026
  author: Michelle Huang
createdAt: 2026-12-24T00:00:00.000Z
updatedAt: '2026-12-24'
url: https://wiki.seeedstudio.com/pt-br/meshtastic_x1_adsb/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Rastreie aeronaves com o SenseCAP MeshTracker X1

Use seu SenseCAP MeshTracker X1 para receber sinais de vigilância dependente automática por radiodifusão (ADS-B) de aeronaves próximas e visualizar seus indicativos de chamada, altitude, velocidade e posição no navegador.

## Como funciona

O rádio LR2021 do X1 recebe mensagens ADS-B no formato de enlace descendente 17 (DF17) em 1090 MHz. Ele as encaminha via BLE ou USB. Seu navegador decodifica os relatórios e exibe as posições das aeronaves.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/adsb-flow.svg" alt="Aircraft broadcast ADS-B signals at 1090 MHz to the X1, which sends reports to the dashboard over BLE or USB." width={900} height="auto" /></p>

O X1 usa um único rádio para ambos os modos. As mensagens do Meshtastic ficam pausadas enquanto a recepção ADS-B está ativa.

:::caution
Use esta visualização apenas para observação. Os relatórios podem estar atrasados ou incompletos. Nunca dependa dela para navegação ou prevenção de colisões.
:::

## Grave o firmware

[Baixe o firmware e o painel do X1](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/X1-ADSB-v2.zip) e extraia o arquivo compactado. Se você já tiver o firmware v2, avance para [Entrar no modo ADS-B](#entrar-no-modo-ADS-B).

### 1. Entre no modo DFU

Desconecte o USB. Mantenha o botão frontal pressionado, conecte rapidamente o cabo de dados USB ao computador e continue pressionando até que o LED fique **branco fixo**. Solte o botão.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/dfu.webp" alt="Hold the X1 front button while connecting the USB cable" width={340} height="auto" /></p>

### 2. Copie o UF2

Procure uma unidade removível chamada **X1**. Se ela não aparecer, tente outro cabo de dados e repita a sequência de acionamento do botão.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/drive.png" alt="X1 removable drive in the computer's file manager" width={250} height="auto" /></p>

Copie **X1-Meshtastic-ADSB-RX-v2.uf2** para a raiz da unidade. Mantenha o cabo conectado até a cópia terminar. A unidade desaparece quando o X1 reinicia.

## Entre no modo ADS-B

Use o botão frontal para alternar entre os modos. Se você perder a luz azul de inicialização após a gravação, aguarde o Meshtastic iniciar e pressione o botão cinco vezes.

| Estado do X1 | Ação no botão | Resultado |
| --- | --- | --- |
| Inicialização, azul fixo (3 s) | Pressione duas vezes | Inicia o ADS-B |
| Inicialização, azul fixo (3 s) | Aguarde 3 segundos | Inicia o Meshtastic |
| Meshtastic | Pressione 5 vezes rapidamente | Reinicia no modo ADS-B |
| ADS-B | Mantenha pressionado por 2,2 s, solte e aguarde | Retorna ao Meshtastic |

No modo ADS-B, um LED azul pulsante indica que o X1 está escutando. A luz verde indica que ele recebeu um relatório válido.

## Receba o sinal da primeira aeronave

### Encontre um local com visão desobstruída do céu

Leve o X1 para um local ao ar livre, longe de telhados, estruturas metálicas e prédios altos. Permaneça dentro do alcance do BLE para visualização em tempo real ou use um cabo USB com um notebook. Você também pode deixar o X1 ligado recebendo sinais e reconectar mais tarde.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/Scanning.gif" alt="X1 scanning for ADS-B broadcasts" width={300} height="auto" /></p>

### Conecte o painel

No Chrome ou Edge para computador, abra [o painel v2](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/X1-ADSB-v2.html) em uma aba própria do navegador ou abra o arquivo do painel extraído. Se o navegador bloquear o acesso a dispositivos locais, use o painel on-line.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/connect.png" alt="Disconnected dashboard with Bluetooth and USB Serial buttons" width={900} height="auto" /></p>

Selecione seu método de conexão abaixo. Após conectar, verifique se o rádio está no modo de recepção (RX).

<Tabs defaultValue="ble">
<TabItem value="ble" label="Bluetooth">

1. Ative o Bluetooth no computador e clique em **Bluetooth** no painel.
2. Selecione **X1-ADSB** no seletor de dispositivos do navegador e confirme.
3. Procure **BLE A· Receiver online** e **RX**. Se apenas seu dispositivo de malha habitual aparecer, repita a sequência para entrar no modo ADS-B.

</TabItem>
<TabItem value="usb" label="USB serial">

1. Conecte o X1 com um cabo de dados USB. Feche qualquer monitor serial ou programa de gravação que esteja usando a porta.
2. Clique em **USB Serial**, selecione a porta serial do X1 e confirme.
3. Procure **USB A· Receiver online** e **RX**. Se o X1 aparecer como uma unidade removível, ele ainda está no modo DFU.

</TabItem>
</Tabs>

### Verifique a recepção no X1

Você pode verificar o LED sem voltar ao computador. O ciclo ADS-B usa sinais visuais e não aciona o buzzer.

| LED | Significado |
| --- | --- |
| Breve pulso azul a cada 1,5 segundo | Aguardando o primeiro relatório DF17 válido nesta sessão. |
| Verde fixo | Um relatório válido chegou nos últimos 10 segundos. |
| Dois flashes verdes a cada dois segundos | O X1 recebeu um relatório válido anteriormente nesta sessão. Nenhum novo relatório válido chegou nos últimos 10 segundos. |
| Vermelho fixo | Falha na inicialização do rádio. Consulte o código de erro e a etapa no painel. |

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/received.gif" alt="X1 after receiving a valid ADS-B report" width={800} height="auto" /></p>

### Verifique seu primeiro relatório

Primeiro, verifique se aparecem **Receiver online** e **RX**. Eles confirmam o enlace de dados e o estado do receptor. Observe o contador **valid** aumentar. O endereço da Organização da Aviação Civil Internacional (ICAO) de cada aeronave aparece como seis dígitos hexadecimais em **Flight / ICAO**. Isso é suficiente para confirmar a recepção de sinais de aeronaves, mesmo que a visualização circular esteja vazia.

Selecione uma linha para ler os detalhes mais recentes. Quando uma posição estiver disponível, selecione a aeronave no radar para destacar sua linha.

:::tip
Se você sair do alcance do BLE, mantenha o X1 ligado e reconecte pela mesma aba do navegador. O X1 pode reenviar até 256 relatórios dos últimos cinco minutos. Em tráfego intenso, os relatórios mais antigos podem ser sobrescritos antes disso. A reinicialização limpa essa memória.
:::

## Entenda o painel

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/reports.png" alt="The radar plots one aircraft while the list shows three aircraft with different fields available." width={900} height="auto" /></p>

### Por que as contagens são diferentes

Cada aeronave envia vários relatórios. Um relatório pode adicionar uma aeronave à lista, mas o radar precisa de uma posição para exibir um símbolo.

| Exibição | Como interpretar |
| --- | --- |
| Valid / rejected | Totais do receptor para quadros DF17 aceitos e leituras malsucedidas ou outros formatos. Muitos relatórios podem vir de uma única aeronave. |
| ICAO since boot | Endereços distintos registrados durante esta sessão do receptor, até 256. |
| Decoded frames | Relatórios processados por esta página.  |
| Plotted | Aeronaves com uma posição decodificada há menos de cinco minutos. Uma posição pode ser anterior à mensagem mais recente. |

### Defina o centro do radar

- **Auto center** usa a primeira posição disponível de uma aeronave como referência inicial. Uma aeronave no centro da tela pode estar longe de você. Para uma visualização centrada no receptor, escolha 

- **Use my location** se o computador estiver ao lado do X1, ou expanda **Set receiver location**, insira a latitude e a longitude do X1 em graus decimais e clique em **Apply**.

Símbolos verdes mostram posições recentes. Símbolos cinza indicam posições com mais de 45 segundos ou um fluxo desconectado ou interrompido.

## Retorne ao Meshtastic

Clique em **Disconnect**. Mantenha o botão do X1 pressionado por cerca de **2,2 segundos** até que ele reinicie e, em seguida, solte-o. Deixe passar o intervalo de três segundos da luz azul de inicialização sem pressionar o botão. Reconecte usando o aplicativo Meshtastic. Apenas fechar o navegador mantém o receptor no modo ADS-B.

Para restaurar o firmware padrão, siga o [guia oficial de gravação do X1](https://wiki.seeedstudio.com/pt-br/x1_get_started_for_meshtastic/).

## Personalize seu próprio receptor ADS-B

Baixe o [pacote de código-fonte v2](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/X1-ADSB-v2-source.zip). Os caminhos do firmware abaixo são relativos ao diretório `mesh/` incluído. O código do navegador está em `X1-ADSB-v2/X1-ADSB-v2.html`.

<details>
<summary>Altere como o X1 entra no modo receptor</summary>

Em `src/input/ButtonThread.cpp`, o manipulador de múltiplos pressionamentos usa `case 5` para definir um marcador de inicialização de uso único e reiniciar. Em `src/main.cpp`, o código de inicialização chama `x1AirBoot()` de `src/X1Air.cpp`. Essa função consome o marcador ou verifica se houve dois pressionamentos durante a inicialização. Para alterar o atalho, escolha uma quantidade de pressionamentos não utilizada no switch e mantenha a lógica do marcador e da reinicialização. Mantenha uma forma inequívoca de retornar ao modo de malha.

</details>

<details>
<summary>Ajuste a detecção de rádio e o tratamento de quadros</summary>

Em `src/X1Air.cpp`, `configureAir()` usa o detector de modulação por chaveamento liga-desliga (OOK) do LR2021 em 1090 MHz com decodificação Manchester invertida para recuperar as duas posições de pulso de meio bit. 

```cpp
float noise = r.getRSSI(false);
float threshold = (noise < -20 && noise > -150) ? noise + 10 : -85;
STEP(setOokDetectionThreshold(threshold));
```

Para comparar os limiares, altere o deslocamento em pequenos incrementos e registre os relatórios válidos e os candidatos rejeitados em intervalos comparáveis. Mantenha a verificação de redundância cíclica (CRC) e o filtro DF17 ativados. O manipulador de interrupção `airIRQ()` apenas define um sinalizador. O loop principal lê o pacote, testa `(data[0] >> 3) == 17` e o salva em um buffer circular. Mantenha tarefas demoradas fora do manipulador de interrupção.

</details>

<details>
<summary>Leia o fluxo v2 em seu próprio aplicativo</summary>

`StreamState::service()` envia texto delimitado por quebras de linha. Abra a porta serial USB a 115200 baud. Para BLE, o X1 emula um receptor/transmissor assíncrono universal (UART). Inscreva-se na característica de transmissão (TX) do Nordic UART Service.

| Item BLE | Identificador universalmente exclusivo (UUID) |
| --- | --- |
| Serviço | `6e400001-b5a3-f393-e0a9-e50e24dcca9e` |
| Notificação TX | `6e400003-b5a3-f393-e0a9-e50e24dcca9e` |

Reúna os fragmentos até receber uma quebra de linha. Os blocos BLE podem conter apenas parte de um registro. Estes exemplos mostram uma linha de status seguida de um relatório de aeronave.

```text
#V2,AE123456,98000,4,0,0,4,0,3,RX
!2,6000,8D40621D58C386435CC412
```

Os campos de status são identificador de inicialização (ID), tempo de atividade em milissegundos, sinalizadores de reinicialização, motivo da última desconexão BLE, resultado do rádio, contagem de registros válidos, contagem de registros rejeitados, contagem de endereços únicos e estágio do rádio. Os campos do relatório são número de sequência, idade em milissegundos e 22 dígitos hexadecimais. Os três bytes de paridade originais já foram removidos.

Siga `ingest()` no script do painel para descartar sequências duplicadas em uma sessão de inicialização e subtrair a idade informada do horário de chegada. Limpe o rastreamento de sequências quando o ID de inicialização mudar.

</details>

## Solução de problemas

<details>
<summary>O receptor está conectado, mas não vejo nenhuma aeronave.</summary>

Verifique se o estágio do rádio é **RX** e se o tempo de atividade aumenta. Se o LED continuar pulsando em azul, vá para um local mais desobstruído e observe por vários minutos. A recepção depende do tráfego local, de obstruções e da resposta da antena em 1090 MHz. Um aumento na contagem de registros rejeitados, por si só, não confirma um relatório válido de aeronave.

</details>

<details>
<summary>O navegador não consegue encontrar o X1-ADSB.</summary>

Verifique o LED para confirmar o modo ADS-B. Feche outros clientes, ative o Bluetooth e abra o painel diretamente em um navegador compatível. Se o seletor de dispositivos Bluetooth não estiver disponível, tente usar a porta serial USB. Um LED branco e uma unidade X1 indicam que a placa está no modo DFU.

</details>

<details>
<summary>O LED permanece vermelho.</summary>

Verifique o erro e o estágio do rádio no painel. Reconecte usando um cabo de dados USB que esteja funcionando e tente entrar no modo ADS-B novamente. Isso ajuda a distinguir uma perda de conexão de uma reinicialização do receptor.

</details>

## Recursos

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
