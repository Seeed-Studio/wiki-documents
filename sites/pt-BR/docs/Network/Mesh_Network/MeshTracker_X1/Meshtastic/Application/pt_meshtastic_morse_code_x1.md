---
description: Saiba como gravar uma demonstração de código Morse do Meshtastic no SenseCAP MeshTracker X1 e ouvir o texto recebido como pontos e traços.
title: Reprodução de código Morse com Meshtastic no SenseCAP MeshTracker X1
sidebar_label: Código Morse
keywords:
  - Meshtastic
  - MeshTracker X1
  - Código Morse
  - CW
  - Rede mesh LoRa
  - Buzzer
image: https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/meshtastic/cw/timing.png
slug: /meshtastic_morse_code_x1
sku: 100093876,100019795
sidebar_position: 2
last_update:
  date: 12/18/2026
  author: Michelle Huang
createdAt: 2026-12-18T00:00:00.000Z
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/pt-br/meshtastic_morse_code_x1/
---

## Como funciona

Envie **OK** de um nó Meshtastic comum. Um SenseCAP MeshTracker X1 executando a demonstração CW RX reproduz **O** (três tons longos), faz uma pausa e depois reproduz **K** (longo, curto, longo). O remetente digita texto comum. Apenas o X1 receptor precisa do firmware personalizado.

1. **Envie o texto.** O aplicativo Meshtastic passa a mensagem ao dispositivo remetente por Bluetooth. O nó a envia como um pacote Meshtastic por LoRa.
2. **Leia a mensagem.** O X1 receptor verifica o destino, as configurações de silenciamento e as preferências de notificação. Para um pacote de texto elegível, ele lê apenas o corpo da mensagem. Ele não adiciona o nome do remetente.
3. **Reproduza o código Morse.** O nRF52840 programa tons de 1.100 Hz no buzzer integrado. O firmware processa cada tom e pausa em sequência para continuar processando o tráfego da rede mesh durante a reprodução.

Aqui, CW se refere ao som gerado no X1. O rádio transporta pacotes digitais. Um receptor convencional de onda contínua não consegue ouvir as letras diretamente pelo rádio.

## Quando usar

| Situação | Como usar a demonstração |
| --- | --- |
| Confirmações em trilhas | Combinem mensagens curtas, como `OK` e `WAIT`. Aprendam seus ritmos antes de guardar o celular. |
| Prática de escuta de código Morse | Peça a outra pessoa que alterne entre `E`, `T`, `S` e `EEE`. Ouça a diferença entre uma pausa curta dentro de uma letra e a pausa mais longa entre letras. |
| Uma demonstração com dois nós | Mostre o texto no celular remetente enquanto o público o ouve no X1. Desconecte o celular do receptor e repita para demonstrar a reprodução local. |

Use o aplicativo para instruções longas, coordenadas e informações privadas. Pessoas próximas podem ouvir o buzzer. Mensagens recebidas em momentos de alta atividade ou muito longas podem ser omitidas da reprodução de áudio, portanto, não dependa desta demonstração para alertas de emergência.

## O que você precisa

| Item | Função |
| --- | --- |
| **Nó A** · [SenseCAP MeshTracker X1](https://wiki.seeedstudio.com/pt-br/meshtracker_x1_intro/) | Receptor com buzzer integrado e um bootloader nRF52840 S140 v7 UF2 compatível |
| **Nó B** · outro nó Meshtastic | Remetente executando o firmware padrão do Meshtastic |
| Computador e cabo de dados USB-C | Instalar a demonstração em A |
| [Aplicativo Meshtastic](https://meshtastic.org/docs/software/) | Configurar ambos os nós e enviar mensagens de teste. Dois celulares facilitam a visualização das duas pontas. |

Ambos os nós devem executar o Meshtastic. Um nó MeshCore ou TapTap não pode enviar mensagens diretamente para esta demonstração.

## 1. Grave o firmware no receptor via USB

Esta demonstração da comunidade é baseada no [Meshtastic 2.8.4, commit 4a85983](https://github.com/meshtastic/firmware/tree/4a8598314d4abc541f21f5481d331ce0dbeedd4f). O fluxo de recebimento e reprodução foi testado no X1. Esta compilação é **exclusiva para o MeshTracker X1**. Não a grave em um T1000-E ou em outra placa.

:::caution
Faça backup da identidade do nó, das chaves de canal e das configurações antes de apagar os dados. A operação remove a configuração armazenada. Mantenha uma cópia de recuperação do firmware padrão do X1. Siga o [guia de introdução ao X1](https://wiki.seeedstudio.com/pt-br/x1_get_started_for_meshtastic/) e use USB DFU. A Seeed desaconselha atualizações OTA no X1.
:::

### Entre no modo DFU

Pressione e segure o botão do dispositivo e, em seguida, conecte **rapidamente** o X1 ao computador com um cabo USB. Continue segurando o botão até que o LED branco acenda.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

No modo DFU, o LED branco permanece aceso e uma unidade chamada `X1` aparece no computador.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/X1DriveMAC.png" alt="pir" width={300} height="auto" /></p>

Se a unidade não aparecer, tente usar um cabo de dados e repita a sequência. Como alternativa, use **Enter DFU Mode** no [Meshtastic Web Flasher](https://flasher.meshtastic.org/) com o X1 selecionado.

### Instale a demonstração CW

1. Baixe [X1-Meshtastic-CW-RX-v1.uf2](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/meshtastic/cw/X1-Meshtastic-CW-RX-v1.uf2)
2. Copie esse arquivo para a unidade **X1**.
3. Aguarde a conclusão da transferência e a reinicialização do X1. A unidade deve desaparecer. Reconecte-se pelo aplicativo Meshtastic. Se um pareamento Bluetooth antigo falhar, remova-o e faça o pareamento novamente.

## 2. Configure o Meshtastic

### Ajuste as configurações de rádio e canal para que coincidam

Ligue ambos os nós. No aplicativo Meshtastic, selecione a região permitida em sua localidade. Configure a mesma predefinição de modem, o mesmo slot de frequência, nome de canal e chave de canal. Salve as configurações e reconecte-se após qualquer reinicialização. Use um canal de teste privado sempre que possível.

### Ative as notificações sonoras de mensagens em A

Abra **Settings → Module configuration → External Notification** e ative a notificação externa e o buzzer. As capturas de tela abaixo mostram a interface do Android. Os rótulos podem variar entre versões do aplicativo.

![Configurações do Android e configuração de módulos com External Notification destacado](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/meshtastic/cw/settings.png)

## 3. Envie uma mensagem e escute

Abra o mesmo canal em ambos os celulares. De **B**, envie cada sequência de teste como uma mensagem separada. Confirme que o texto chegou a **A** e escute o buzzer. Aguarde o fim de cada sequência antes de enviar a próxima mensagem.

| Envie de B | Código Morse | O que ouvir em A |
| --- | --- | --- |
| `E` | `.` | Um tom curto |
| `T` | `-` | Um tom longo |
| `S` | `...` | Três tons curtos com intervalos pequenos |
| `EEE` | `. . .` | Três tons curtos com pausas mais longas |
| `OK` | `--- -.-` | Três tons longos, depois longo, curto, longo |
| `X1` | `-..- .----` | Uma letra seguida de um dígito |

Ouça a referência sintetizada para E, T, S, EEE e OK
<audio controls preload="none" src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/meshtastic/cw/reference.wav"></audio>

## Personalize o firmware

Para adicionar a reprodução de código Morse ao Meshtastic, comece pelo **manipulador de notificações do receptor**. O Meshtastic já entrega o texto decodificado a esse manipulador. Você pode transformar o texto em som sem alterar o remetente, o formato do pacote ou o driver LoRa.

O [código-fonte da demonstração do X1](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/meshtastic/cw/X1-CW-Demo.zip) inclui `demo/X1-CW.patch`, que mostra as alterações nos quatro arquivos abaixo. Os caminhos são relativos a `demo/mesh/`. A demonstração usa diretivas condicionais `MESH_TRACKER_X1` para manter as alterações específicas do X1.

### 1. Decida quais mensagens devem ser reproduzidas

Em `src/modules/ExternalNotificationModule.cpp`, encontre `ExternalNotificationModule::handleReceived()`. Adicione uma ramificação onde o Meshtastic normalmente decide se deve reproduzir o toque da mensagem.

- Mantenha as verificações existentes para mensagens enviadas localmente, notificações silenciadas, remetentes ou canais silenciados e as configurações de buzzer do usuário.
- Para pacotes `TEXT_MESSAGE_APP` comuns, aceite mensagens diretas endereçadas a este nó e mensagens transmitidas no canal permitidas pelo modo atual do buzzer. Deixe as mensagens que contêm o caractere de campainha no fluxo de alerta padrão.
- Para textos elegíveis, passe a carga útil e sua contagem de bytes ao codificador Morse. Ignore o toque normal dessa mensagem para que os dois sons não disputem o buzzer.

```cpp
cwPlayer.start(p.payload.bytes, p.payload.size, isDmToUs, millis());
```

Passar apenas o corpo impede que o nome do remetente seja incluído no áudio. O codificador lê os bytes imediatamente e armazena a sequência resultante, para que a reprodução possa continuar após o retorno do manipulador de pacotes.

### 2. Codifique os tons e o silêncio

Adicione `src/modules/X1Morse.h`. Atribua duas responsabilidades ao codificador. Em `lookup()`, normalize as letras minúsculas e mapeie cada caractere compatível para pontos e traços. Em `start()`, insira as pausas que indicam ao ouvinte onde termina uma letra ou palavra.

A demonstração armazena pontos e traços como `.` e `-`. Os dígitos `1`, `3` e `7` na **sequência interna** representam o silêncio medido em unidades de tempo. Eles nunca são transmitidos.

| Texto recebido | Sequência interna | O que o ouvinte escuta |
| --- | --- | --- |
| `S` | `.1.1.` | Três pontos com intervalos de uma unidade |
| `EEE` | `.3.3.` | Três letras separadas por intervalos de três unidades |
| `E T` | `.7-` | Um ponto e um traço separados por um intervalo entre palavras |

Use um intervalo em cada limite. Por exemplo, o intervalo de sete unidades entre palavras substitui o intervalo de três unidades entre letras. Adicionar ambos tornaria a pausa longa demais.

### 3. Reproduza um evento por vez

Em `src/modules/TextMessageModule.cpp`, defina um `X1Morse cwPlayer` compartilhado e implemente `x1MorseTick()`. O reprodutor acompanha o próximo evento e seu horário de início. Quando esse horário chega, ele lê um evento, calcula sua duração e inicia um tom temporizado ou aguarda em silêncio.

```cpp
// e is the next event. left is the duration in milliseconds.
bool sound = e == '.' || e == '-';
left = cw.unit * (sound ? (e == '.' ? 1 : 3) : e - '0');
if (sound) tone(PIN_BUZZER, 1100, left);
cw.due = now + left;
```

Em `src/main.cpp`, chame o reprodutor a partir de `loop()` imediatamente após o escalonador calcular por quanto tempo pode permanecer inativo:

```cpp
long delayMsec = mainController.runOrDelay();
#ifdef MESH_TRACKER_X1
    extern long x1MorseTick(long);
    delayMsec = x1MorseTick(delayMsec);
#endif
```

O reprodutor retorna o menor valor entre o tempo de espera do escalonador e o tempo até o próximo evento Morse. Isso permite que o rádio e outras tarefas sejam executados entre os tons. Um laço que chamasse `delay()` para cada ponto e traço bloquearia essas tarefas durante toda a mensagem.

<details>
<summary>Ajuste a velocidade, a frequência ou o conjunto de caracteres</summary>

- **Velocidade:** Defina `unit` em `X1Morse.h` como `1200 / WPM` milissegundos. A 10 WPM, um ponto dura 120 ms e um traço dura 360 ms. Para 20 WPM, defina `unit` como 60.
- **Frequência:** Altere o segundo argumento de `tone()` em `x1MorseTick()` de `1100` para `800` para obter um tom de 800 Hz. Mantenha a duração e o pino do buzzer do X1 inalterados.
- **Caracteres:** Para oferecer suporte a um ponto de interrogação, adicione `if (c == '?') return "..--..";` no início de `lookup()`. O codificador insere as pausas automaticamente. Sem esse mapeamento, a demonstração trata o ponto de interrogação como um limite entre palavras.

</details>

## Referência e solução de problemas

<details>
<summary>Referência rápida do código Morse internacional</summary>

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

</details>
