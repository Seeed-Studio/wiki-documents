---
description: Este guia explica como o TapTap transforma textos recebidos pelo MeshCore em áudio Morse no MeshTracker X1, quando usá-lo e como responder com mensagens predefinidas pelo botão.
title: Mensagens em código Morse com o SenseCAP MeshTracker X1
sidebar_label: Mensagens em código Morse
keywords:
  - Código Morse
  - CW
  - MeshCore
  - MeshTracker X1
  - Rede mesh LoRa
  - TapTap
image: https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/cw/recording.png
slug: /morsecode_transmission_x1
sku: 100019795,100093876
sidebar_position: 3
last_update:
  date: 11/13/2026
  author: Michelle Huang
createdAt: 2026-11-13T00:00:00.000Z
updatedAt: '2026-11-13'
url: https://wiki.seeedstudio.com/pt-br/morsecode_transmission_x1/
---

## Como funcionam as mensagens em Morse no X1

Quando um colega envia **OK** pelo MeshCore, seu SenseCAP MeshTracker X1 pode reproduzir a mensagem pelo buzzer. Com o TapTap no modo CW, você ouve três tons longos para **O** (`---`), uma pausa entre letras e, em seguida, longo–curto–longo para **K** (`-.-`). Um prefixo do remetente pode ser reproduzido antes da mensagem. A reprodução em Morse funciona melhor para mensagens curtas e familiares em locais onde você possa ouvir o buzzer. Ela é adequada para:

- Informar sua situação em trilhas ou em campo: combinem mensagens curtas como `OK` e `WAIT`. 
- Praticar a escuta de Morse
- Verificar uma configuração com dois nós

Este tutorial mostrará como gravar o firmware TapTap e usá-lo para enviar código Morse.

## Instalar o firmware TapTap

### USB com MTools Flasher

**Etapa 1. Selecione a versão para X1**

Abra o [MTools Firmware Flasher](https://mtoolstec.com/flasher/) e selecione **nRF52840** -> **MeshTracker X1 TapTapFW**.

![MTools Flasher com MeshTracker X1 TapTapFW selecionado e suporte a ADS-B listado nas notas de versão](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/flash1.png)

**Etapa 2. Conecte-se ao bootloader**

1. Conecte o X1 ao computador. Clique em **Enter DFU Mode** e selecione a porta serial do X1, se solicitado.
2. Aguarde o X1 reiniciar no bootloader. A porta serial original pode desaparecer brevemente. Quando a nova porta aparecer, clique em **Connect**, selecione a porta do bootloader do X1 e confirme no navegador.
3. Verifique o status da conexão. 

![Painel de conexão do dispositivo com os controles Connect e Enter DFU Mode antes de conectar o X1](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/flash2.png)

**Etapa 3. Grave o firmware e aguarde a reinicialização**

Clique uma vez em **Flash Firmware**. Deixe a aba do navegador aberta e mantenha o cabo conectado até a transferência terminar.

![Botão Flash Firmware antes de conectar o bootloader](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/flash3.png)

Aguarde o X1 reiniciar antes de desconectá-lo. Se o registro mostrar `Flash failed`, verifique o dispositivo de destino selecionado e a porta do bootloader antes de tentar novamente.

## Preparar dois nós

| Nó | Firmware |
| --- | --- |
| A · Receptor | TapTapFW |
| B · Remetente | MeshCore BLE Companion|

## Verificar a troca de mensagens de texto nos dois sentidos

1. Mantenha A no modo MeshCore. No aplicativo MeshCore de cada celular, escolha **Connect → Bluetooth** e conecte-se ao nó correspondente.
2. Selecione a mesma configuração predefinida de rádio permitida em sua região nos dois nós. Salve, reinicie e reconecte.
3. Abra **Public** nos dois celulares. Envie `HELLO` de B e verifique se a mensagem aparece em A. Responda com `OK` de A e leia a resposta em B.

Se você vir apenas balões de mensagens enviadas, solucione o problema da conexão de rádio antes de alterar as configurações do buzzer.

## Ativar a reprodução em Morse em A

Envie cada comando separadamente em **Public** no nó A. Aguarde a resposta do dispositivo após cada comando. Uma marca de confirmação **Sent** por si só não confirma uma alteração de configuração.

| Comando | O que verificar |
| --- | --- |
| `/wpm` | Anote a velocidade original e o intervalo compatível. |
| `/buz` | Anote os modos do canal e global para poder restaurá-los depois. |
| `/buz cw` | Ative a reprodução em Morse para mensagens recebidas neste canal. O próprio comando pode não emitir som. |
| `/wpm 5` | Reduza a velocidade de reprodução para cinco palavras por minuto para o teste de escuta. |
| `/wpm` e depois `/buz` | Confirme 5 WPM e CW para Public. |

![Três transmissões gravadas alinhadas no primeiro traço. O azul marca MESHCORE X1 e o verde marca cada mensagem.](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/cw/Basic_Test_CW.png)

As respostas a seguir vieram de um X1 antes de reduzir a velocidade de reprodução.

```text
CW speed: 20 WPM (range 5-60)
Usage: /wpm [5-60]
Buzzer CH0(Public): cw, global=rtttl
```

O [site do TapTap](https://taptap.mtoolstec.com/) informa de 5 a 50 WPM. O firmware do exemplo informa de 5 a 60 WPM. Use o intervalo informado pelo seu dispositivo. Os valores do canal e globais podem ser diferentes, portanto verifique o resultado com uma mensagem recebida.

## Ouvir E, T e EEE

Envie cada entrada de B. Aguarde a reprodução terminar antes de enviar a próxima. Em baixa velocidade, uma mensagem com prefixo pode levar mais de 30 segundos.

| Texto de B | Texto em Morse | Ouça este final |
| --- | --- | --- |
| `E` | `.` | Um tom curto |
| `T` | `-` | Um tom longo |
| `EEE` | `. . .` | Três tons curtos com pausas claras entre as letras |

![Três transmissões gravadas alinhadas no primeiro traço. O azul marca MESHCORE X1 e o verde marca cada mensagem.](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/cw/recording.png)

A sequência comum é decodificada como **MESHCORE X1**. Os finais das três mensagens começam por volta de 35,20, 83,50 e 124,78 segundos na gravação original. Em EEE, os tons curtos começam com cerca de 0,96 segundo de intervalo. Os três pontos de um único S estariam mais próximos.

### Encurtar o prefixo do remetente

Se o TapTap reproduzir seu nome de usuário antes de cada mensagem do canal, um nome mais curto permitirá que outras pessoas ouçam a mensagem mais cedo. Altere o nome no **nó remetente** (B neste teste).

1. No aplicativo MeshCore conectado a B, abra **Settings → Public Info → Name**.
2. Substitua um nome longo como `MeshCore X1` por um nome curto que seu grupo possa reconhecer, como `1` ou `A`. Toque na **marca de confirmação** no canto superior direito para salvar.

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/cw/CW_Name.png" width="290" loading="lazy" alt="MTools BLE radar in North up mode with aircraft markers" />
</div>

3. Envie `T` novamente de B. Ouça em A uma sequência inicial mais curta seguida pelo mesmo tom longo para T.

Para um prefixo especialmente curto, escolha uma letra como `E` (um ponto). O dígito `1` usa cinco elementos Morse (`.----`). Se quiser prefixos mais curtos nas mensagens recebidas, peça aos outros remetentes que também encurtem seus nomes.

### Testar a reprodução sem celular

Desconecte o celular de A, mantendo o X1 ligado. Envie `A` de B. Um tom curto seguido de um longo no final confirma que este X1 pode reproduzir texto recebido sem um celular conectado.

## Responder com o botão do X1

Reconecte A. Envie `/msg` e salve a lista atual; depois, use `/tap` para registrar o destino. Em um canal onde o tráfego de teste seja bem-vindo, envie `/tap here` e verifique o destino com `/tap`.

O comando a seguir **substitui as mensagens predefinidas existentes**. Insira-o em uma única linha.

```text
/msg TEST0|TEST1|TEST2|TEST3|TEST4|TEST5|TEST6|TEST7
```

1. Confirme as oito entradas com `/msg`. Pressione duas vezes o botão do X1 para entrar no modo de seleção.
2. Pressione uma vez para avançar uma posição. Duas alturas de tom representam os três dígitos binários do número de cada posição, de `000` a `111`.
3. Mantenha pressionado para confirmar e solte ao ouvir o sinal de confirmação. Manter pressionado por cinco segundos pode desligar o dispositivo.
4. Verifique qual mensagem de teste chegou a B. Restaure suas mensagens predefinidas, o destino e a velocidade de reprodução.

## Referência e solução de problemas

<details>
<summary>Mensagens ausentes, reprodução silenciosa ou toque em vez de Morse</summary>

| Sintoma | O que tentar |
| --- | --- |
| Nenhum dos nós recebe texto | Confirme se ambos executam o MeshCore no modo mesh. Iguale a frequência, a largura de banda, o fator de espalhamento, a taxa de codificação e a chave do canal. |
| O texto chega sem som | Verifique `/buz` no canal receptor. Desconecte o celular de A e envie um novo texto de B. Se houver suporte, use `/play Test:d=4,o=5,b=120:c,e,g` para testar o som local separadamente. |
| Uma melodia é reproduzida | Verifique as configurações do canal e globais. Se a resposta informar explicitamente uma substituição global, salve a configuração anterior antes de testar `/buz cw --global`. Isso afeta todos os canais. |
| Você quer um toque novamente | Consulte `/ringtone`. Para substituí-lo, tente `/ringtone Test:d=4,o=5,b=120:c,e,g` e selecione `/buz rtttl`. Use `/buz off` para silenciar os alertas. |
| Apenas suas próprias mensagens aparecem | Envie uma nova mensagem do outro nó. Mensagens enviadas podem não acionar a reprodução de mensagens recebidas. |

</details>

<details>
<summary>Código Morse internacional e temporização</summary>

Um ponto é um tom curto e um traço é um tom longo. O suporte a pontuação, emojis e sistemas de escrita não latinos varia conforme o firmware.

| Letra | Código | Letra | Código | Dígito | Código |
| --- | --- | --- | --- | --- | --- |
| A | `.-` | N | `-.` | 0 | `-----` |
| B | `-...` | O | `---` | 1 | `.----` |
| C | `-.-.` | P | `.--.` | 2 | `..---` |
| D | `-..` | Q | `--.-` | 3 | `...--` |
| E | `.` | R | `.-.` | 4 | `....-` |
| F | `..-.` | S | `...` | 5 | `.....` |
| G | `--.` | T | `-` | 6 | `-....` |
| H | `....` | U | `..-` | 7 | `--...` |
| I | `..` | V | `...-` | 8 | `---..` |
| J | `.---` | W | `.--` | 9 | `----.` |
| K | `-.-` | X | `-..-` |  |  |
| L | `.-..` | Y | `-.--` |  |  |
| M | `--` | Z | `--..` |  |  |

A temporização padrão PARIS define a duração de um ponto como `1200 / WPM` milissegundos. Um traço dura três unidades. As pausas dentro de uma letra, entre letras e entre palavras duram uma, três e sete unidades, respectivamente.

Nesta gravação, os pontos duraram cerca de 240 ms e os traços cerca de 960 ms. O traço medido é mais longo que os 720 ms padrão a 5 WPM. Considere isso apenas como uma medição desta amostra.

Consulte [ITU-R M.1677, Código Morse internacional](https://www.itu.int/rec/R-REC-M.1677/en).

</details>
