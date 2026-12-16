---
description: Configure o Semtech LR2021 no ESPHome em um SenseCAP MeshTracker X1, envie e inspecione pacotes LoRa e coordene dois ou cinco rastreadores.
title: Desenvolva com o LR2021 no MeshTracker X1 usando ESPHome
sidebar_label: LR2021 com ESPHome
keywords:
  - ESPHome
  - LR2021
  - SenseCAP MeshTracker X1
  - LoRa
  - Zephyr PWM
image: https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/HardwareDiagram729.png
sku: 100093876,100019795
slug: /meshtracker_x1_lr2021_esphome_meshcore
sidebar_position: 3
last_update:
  date: 12/16/2026
  author: Michelle
createdAt: '2026-12-16'
updatedAt: '2026-12-16'
url: https://wiki.seeedstudio.com/pt-br/meshtracker_x1_lr2021_esphome_meshcore/
---

O [ESPHome](https://esphome.io/) é uma ferramenta de código aberto para criar firmware para microcontroladores. Você descreve o hardware e as ações desejadas em um arquivo YAML. O ESPHome transforma essa configuração em C++ e a compila em um firmware que pode ser instalado no dispositivo.

## Como o ESPHome funciona no X1

Imagine pressionar o botão de um rastreador para acender o LED de outro. O ESPHome permite descrever essa interação como duas automações curtas. No primeiro rastreador, um clique no botão aciona uma transmissão de rádio. No segundo, um pacote recebido aciona uma verificação antes de o LED acender.

Três componentes do [SenseCAP MeshTracker X1](https://wiki.seeedstudio.com/pt-br/meshtracker_x1_intro/) tornam isso possível.

| Hardware | O que faz | Como usá-lo no ESPHome |
| --- | --- | --- |
| Nordic nRF52840 | Executa a aplicação localmente no Zephyr | Selecione o alvo de compilação em `nrf52` |
| Semtech LR2021 | Envia e recebe pacotes LoRa pelo ar | Configure `spi` e `lr2021` |
| Botão, LED RGB e buzzer piezoelétrico | Transformam eventos físicos em entradas e respostas | Conecte as automações de `binary_sensor`, `zephyr_pwm` e `rtttl` |

![Diagrama de blocos do MeshTracker X1 mostrando as conexões do LR2021 e do nRF52840](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/HardwareDiagram729.png)

O ESPHome é frequentemente usado com o Home Assistant. Aqui, o próprio X1 executa a automação. Os dois rádios se comunicam diretamente, portanto você pode executar ambos os exemplos sem o Home Assistant, uma rede Wi-Fi ou um gateway LoRaWAN.

## Escolha como desenvolver

Você precisa de dois [dispositivos SenseCAP MeshTracker X1](https://www.seeedstudio.com/sensecap-meshtracker-x1-meshtastic-gps-tracker-p-6935.html) carregados, cabos de dados USB-C e um computador. As etapas abaixo usam o Windows 11 e o Edge ou Chrome para desktop. Um terminal serial a 115200 baud permite inspecionar os logs USB.

**Experimente o firmware primeiro.** Escolha um projeto abaixo, extraia o arquivo compactado e grave a imagem em cada dispositivo. Você pode alterar as configurações de execução descritas em cada demonstração sem instalar um compilador.

**Crie sua própria aplicação.** Comece com o [projeto inicial de dois bytes para o LR2021](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/First-packet.zip). Edite o YAML, compile-o e inspecione o log do receptor. O projeto inicial isola o enlace de rádio para que você possa depurá-lo antes de adicionar som, pareamento ou vários participantes.

| Aplicação | Equipamento | Questão de desenvolvimento |
| --- | --- | --- |
| [Demonstração 1 · Encontre Xixi](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Finder.zip) | Dois X1 e um gato de pelúcia | Como um receptor reconhece uma nova chamada endereçada a ele? |
| [Demonstração 2 · Orquestra LoRa V2](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Orchestra-V2.zip) | Dois ou cinco X1 | Como vários nós entram em acordo sobre uma vez e um horário de início? |
| [Demonstração 3 · Fazenda Inteligente](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Smart-Farm.zip) | Dois X1 e um XIAO ESP32S3 com Wio-SX1262 e uma sonda de solo | Como o LR2021 pode priorizar uma chamada enquanto recebe dados de sensores? |

### Decida o que deve ficar no YAML

Use YAML para conexões e regras simples, como “ao clicar, envie estes bytes”. Para uma regra que depende de pacotes anteriores, use uma lambda C++ ou um arquivo de cabeçalho para acompanhar o estado. O Finder lembra o último número de sequência. O Orchestra lembra quais participantes responderam.

<details>
<summary>Explore o YAML inicial e os arquivos da placa</summary>

O ESPHome gera firmware a partir de YAML. Um pacote é uma seção da configuração armazenada em outro arquivo. Para este tutorial, faça alterações no projeto extraído e compile-o novamente. Editar apenas um arquivo YAML não altera o firmware instalado.

```yaml
esphome:
  name: x1-ping

packages:
  base: !include packages/base.yaml
  demo: !include packages/demo.yaml
```

- **demo/x1-ping.yaml** carrega os dois pacotes.
- **demo/packages/base.yaml** configura o nRF52840, os logs USB, a alimentação e as saídas PWM.
- **demo/packages/demo.yaml** conecta o LR2021 ao botão e ao LED.
- **demo/components/x1_board** adapta o alvo de compilação ItsyBitsy desativando seu dispositivo QSPI não utilizado e definindo uma pilha principal de 8192 bytes. Mantenha esse diretório junto com o YAML.

</details>

### Compile uma alteração

No Windows, você pode gravar diretamente o UF2 incluído. Para modificar o código, abra um shell Linux x86-64 ou WSL2, extraia o projeto em um diretório Linux e instale Git, curl, tar e uv. No diretório do projeto, execute o comando a seguir.

```bash
bash build.sh
```

O script verifica o arquivo compactado do código-fonte do ESPHome, executa a validação da configuração e a compilação e, em seguida, verifica o UF2 final. Grave `rebuilt/zephyr.uf2`. A [revisão fixada](https://github.com/esphome/esphome/tree/7cd1ba8a1758e599e594859a876be5ad245fa1d3) é a ESPHome 2027.1.0-dev e inclui alterações tanto para o LR2021 quanto para o Zephyr PWM. Não é necessária uma cópia externa de nenhum dos dois PRs.

<details>
<summary>Qual arquivo devo editar?</summary>

| Projeto | Ponto de entrada | Lógica da aplicação |
| --- | --- | --- |
| Primeiro pacote | `demo/x1-ping.yaml` | `demo/packages/demo.yaml` |
| Finder | `demo/x1-cat.yaml` | `demo/finder.h` |
| Orchestra | `demo/x1-bells.yaml` | `demo/bells.h` e `demo/score.h` |
| Smart Farm | `sensor/soil.yaml`, `x1/monitor.yaml`, `x1/worker.yaml` | `sensor/moisture.h` e `x1/farm.h` |

Cada ponto de entrada também carrega os pacotes correspondentes da placa e do rádio. Mantenha cada projeto em seu próprio diretório.

</details>

Após a primeira compilação, você pode validar uma edição do YAML antes de compilar novamente. No projeto inicial, use o ambiente virtual criado pelo script.

```bash
source .tools/env/bin/activate
esphome config demo/x1-ping.yaml
```

A validação detecta erros de configuração. Execute `bash build.sh` novamente para compilar as alterações em C++ e atualizar o UF2 verificado. Cada projeto produz um arquivo chamado `zephyr.uf2`. Mantenha seus diretórios separados.

## Entenda as limitações atuais

Essas limitações se aplicam aos projetos X1 e à revisão do ESPHome usados aqui. Outras plataformas e versões de firmware do ESPHome podem oferecer recursos diferentes.

> **Antes de gravar** — Salve suas configurações atuais. Essas aplicações substituem o Meshtastic e trocam pacotes LoRa brutos diretamente. Elas não entram em uma rede mesh Meshtastic. Para voltar ao Meshtastic, reinstale o firmware oficial do X1 e restaure sua configuração.

| Área | O que considerar |
| --- | --- |
| Suporte à placa | O projeto adapta um alvo de compilação nRF52840. Mantenha juntos o mapeamento de pinos do X1, o componente local da placa e as configurações do bootloader. |
| Atualizações e logs | Essas compilações usam USB para gravação e logs. Elas não oferecem atualizações OTA por Wi-Fi nem um painel do Home Assistant. |
| Modo de rádio | Os exemplos usam LoRa sub-GHz em um canal fixo por vez. Eles não abrangem FSK, 2,4 GHz ou roteamento com múltiplos saltos. |
| Entrega e privacidade | Um resultado de envio local não comprova a recepção. Os quadros de exemplo não são criptografados nem autenticados. Use os logs do receptor ou as respostas da aplicação para verificar a entrega. |
| Temporização | O X1 não pode receber um pacote enquanto transmite. Reserve tempo para as respostas. Os relógios locais apresentam desvios, portanto um início compartilhado não garante áudio sincronizado com precisão de amostra. |
| Alimentação e configurações | A recepção contínua e os LEDs consomem energia da bateria. As funções e configurações de execução das demonstrações são redefinidas quando há perda de energia. |

> **Antes de transmitir** — O projeto Primeiro pacote usa uma frequência central fixa de 915,000 MHz. Os outros projetos também oferecem 868,000 MHz. Ambos usam largura de banda de 250 kHz e potência de PA configurada em −9 dBm. Confirme as regras locais e a autorização do laboratório para a frequência, a antena, a largura de banda, a potência e o ciclo de trabalho. Deixe o dispositivo desarmado e evite pressionar o botão de transmissão se houver dúvidas sobre a autorização.

## Ative o enlace do LR2021

Use esta verificação opcional de bancada ao desenvolver seu próprio firmware. Se quiser apenas executar uma aplicação, siga o mesmo procedimento de gravação com o ZIP e a página do navegador indicados nessa demonstração.

### Grave um par correspondente

1. Extraia **Primeiro pacote** e identifique os rastreadores como A e B. Conecte apenas o A. Feche os outros aplicativos seriais.
2. Abra `Start.html` e clique em **Enter DFU**. Escolha a porta de log USB do A. A página abre brevemente a porta a 1200 baud.
3. Quando a unidade **X1** aparecer, copie `firmware/zephyr.uf2` para ela. Deixe a transferência terminar e aguarde a unidade desaparecer.
4. Repita com o B. Conecte os dois rastreadores e abra a porta de log do B a 115200 baud. Feche o terminal antes de solicitar o DFU novamente.

<details>
<summary>A unidade X1 não apareceu? Verifique o bootloader e a conexão USB</summary>

Essas compilações são destinadas ao bootloader Adafruit nRF52 UF2 com S140 v7 e início da aplicação em `0x27000`. O X1 não tem botão de reinicialização. Verifique o cabo de dados, libere a porta COM e tente novamente na porta de log. O Finder disponibiliza uma segunda porta de comando. Se a unidade já estiver visível, ignore a abertura da porta a 1200 baud. Nunca formate a unidade nem grave uma imagem intermediária do Zephyr.

</details>

### Conecte o rádio via SPI

Abra `demo/packages/demo.yaml`. O primeiro bloco define o barramento SPI. O segundo informa ao driver do LR2021 quais pinos controlam o chip e como modular o pacote. Todos os trechos de código abaixo vêm dos projetos disponíveis para download.

```yaml
spi:
  - id: radio_spi
    interface: hardware
    clk_pin: P0.11
    mosi_pin: P1.09
    miso_pin: P1.08

# Fixed 915 MHz. Only press the button in an authorized lab.
lr2021:
  id: radio
  spi_id: radio_spi
  cs_pin: P0.12
  rst_pin: P1.10
  busy_pin: P0.07
  irq_pin: P1.01
  irq_dio: 8
  tcxo_voltage: 1_6V
  tcxo_delay: 100ms
  regulator: LDO
  frequency: 915MHz
  modulation: LORA
  spreading_factor: 7
  bandwidth: 250_0kHz
  preamble_size: 16
  crc_enable: true
  pa_power: -9
  rx_start: true
```

**Por que duas configurações de IRQ?** O LR2021 encaminha sua interrupção para DIO8. O X1 conecta esse sinal a P1.01 no nRF52840. Defina `irq_dio: 8` no lado do rádio e `irq_pin: P1.01` no lado do microcontrolador. Um exemplo de SX126x que usa `dio1_pin` precisa ser adaptado.

| Configuração | Finalidade | O que verificar |
| --- | --- | --- |
| `spi_id`, CS, reset, busy | Comunicar-se com o chip físico | Corresponder às conexões do X1 acima |
| `tcxo_voltage`, `tcxo_delay` | Iniciar o oscilador de referência | Usar 1,6 V e 100 ms nesta compilação |
| `frequency`, `bandwidth`, `spreading_factor` | Definir o canal e a temporização dos símbolos LoRa | Fazer corresponder nas duas extremidades |
| Preâmbulo e CRC | Ajudar a detectar o quadro e verificar sua integridade | Manter 16 símbolos e o CRC ativado |
| `rx_start` | Começar a escutar após a configuração | Manter ativado em ambas as placas |

<details>
<summary>Por que 100 ms? Como mudo os dois rádios para outro canal?</summary>

A [prévia do dispositivo X1](https://deploy-preview-2112--esphome-devices.netlify.app/devices/seeed-sensecap-meshtracker-x1/) mostra 5 ms. O [PR #24062](https://github.com/esphome/esphome/pull/24062) indica 100 ms para o X1. O driver fixado aceita até 100 ms. Se o log informar uma falha na inicialização do TCXO, verifique a alimentação, a tensão, o reset, o BUSY e o SPI antes de alterar o atraso.

Para o primeiro pacote, edite `frequency` no YAML e recompile os dois dispositivos para um canal autorizado. No Finder, o navegador passa a predefinição selecionada ao firmware. No Orchestra, use o botão durante a seleção de funções. O [driver de rádio](https://github.com/esphome/esphome/blob/7cd1ba8a1758e599e594859a876be5ad245fa1d3/esphome/components/lr2021/lr2021.cpp) recalibra o estágio de entrada do receptor quando a nova frequência está a pelo menos 20 MHz da última frequência de calibração. As duas predefinições estão separadas por 47 MHz. Verifique a alteração recebendo um novo pacote.

</details>

### Transmitir pelo botão

O botão de usuário ativo em nível alto em P0.06 tem um resistor pull-down e um debounce de 20 ms. Um clique entre 50 ms e um segundo executa a ação `lr2021.send_packet`. Os dois valores hexadecimais são a carga útil.

```yaml
binary_sensor:
  - platform: gpio
    id: user_button
    pin:
      number: P0.06
      mode:
        input: true
        pulldown: true
    filters:
      - delayed_on_off: 20ms
    on_click:
      - min_length: 50ms
        max_length: 1s
        then:
          - logger.log: "TX requested: 58 31"
          - lr2021.send_packet:
              id: radio
              data: [0x58, 0x31]
```

### Inspecionar o receptor

O bloco a seguir fica **dentro de** `lr2021:`. O ESPHome fornece os bytes em `x` e as medições de sinal em `rssi` e `snr`. Verifique o comprimento antes de acessar o buffer por índice. Este exemplo registra todos os pacotes recebidos e acende o LED somente para os dois bytes esperados.

```yaml
  on_packet:
    then:
      - lambda: |-
          ESP_LOGI("link", "RX size=%u RSSI=%.1f SNR=%.1f hex=%s",
                   unsigned(x.size()), rssi, snr, format_hex(x).c_str());
      - if:
          condition:
            lambda: return x.size() == 2 && x[0] == 0x58 && x[1] == 0x31;
          then:
            - output.turn_on: led_g
            - delay: 350ms
            - output.turn_off: led_g
```

**Experimente.** Pressione A por cerca de 0,3 segundo e solte. Observe se B pisca em verde por 350 ms. Troque A e B de lugar e repita. O transmissor registra uma solicitação antes da transmissão. Use o log do outro dispositivo para confirmar a entrega.

| Campo do receptor | Resultado esperado |
| --- | --- |
| Tamanho | Exatamente 2 bytes |
| Hexadecimal | 58 seguido de 31, independentemente do separador |
| RSSI | Intensidade do sinal recebido em dBm |
| SNR | Relação sinal-ruído em dB |

**Teste uma divergência.** Altere apenas o segundo byte transmitido por A para `0x32`, recompile e grave o firmware em A. B deve registrar os novos bytes, mas manter o LED apagado. Isso permite distinguir um problema no enlace de rádio de um filtro que rejeita a carga útil. Restaure A antes de continuar.

<details>
<summary>Quando eu usaria packet_interface em vez disso?</summary>

Use a ação de envio bruto e o callback de recebimento quando você controla os bytes e precisa de seu próprio formato de quadro. O LR2021 também oferece suporte ao [transporte de pacotes](https://esphome.io/components/packet_transport/) do ESPHome por meio de sua interface de pacotes para compartilhar o estado das entidades. Ambos os dispositivos precisam de um protocolo compatível. Estes exemplos implementam seus próprios quadros e não usam roteamento automático nem confirmação de entrega.

</details>

## Demonstração 1 · Encontre Xixi

**Objetivo** — Esconder um receptor ao lado de um gato de pelúcia e usar um segundo X1 para fazê-lo tocar. O desafio de engenharia é aceitar uma chamada apenas uma vez, mesmo que uma duplicata chegue.

**Hardware** — Dois X1, dois cabos USB de dados e um brinquedo de pelúcia. Mantenha o buzzer longe de ouvidos e animais vivos.

[Baixar Encontre Xixi](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Finder.zip)

### Emparelhar o dispositivo portátil e a etiqueta

1. Grave o UF2 do Finder nos dois X1. Use `web/X1.html` para DFU e configuração. Deixe apenas B conectado após a gravação.
2. Selecione **Connect cat tag** e escolha a porta de comando de B. Se aparecer **No reply**, tente a outra porta COM. Conecte A e selecione **Connect handheld**.
3. Escolha a predefinição autorizada e um código de quatro dígitos. Marque **Authorized lab use** e selecione **Apply to both**. Confirme **Armed** em A e **Listening** em B, com a mesma frequência.
4. Toque em A. Duas notas curtas e um flash azul indicam transmissão local. Uma luz verde e uma melodia mais longa em B indicam recepção. Compare os números de sequência em **Radio activity**. Aguarde cinco segundos entre as chamadas.

![Console do Finder antes da conexão dos dois rastreadores](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/Xixi.png)

### Acompanhar uma chamada do botão ao buzzer

Um toque no dispositivo portátil executa `find_cat`. Ele monta um quadro, transmite-o e toca duas notas curtas quando a operação local é bem-sucedida. A etiqueta verifica os bytes recebidos antes de iniciar a melodia. O console USB lê cada rastreador independentemente.

**O que é transmitido pelo ar?** Para o código de pareamento 1225, a primeira chamada contém os seguintes bytes.

| Assinatura | Versão | Código de pareamento em ASCII | Sequência, byte mais significativo primeiro |
| --- | --- | --- | --- |
| `43 41 54` | `01` | `31 32 32 35` | `00 01` |

<details>
<summary>Entenda o filtro de recepção e personalize a melodia</summary>

Em `demo/finder.h`, a etiqueta verifica a sessão, a função, o intervalo de espera, o comprimento e o código de pareamento antes de aceitar um número de sequência mais recente. O código é enviado em texto simples e não oferece autenticação.

```cpp
  bool accept(const uint8_t *p, size_t n, uint32_t now) {
    if (!ready("CAT", now) || n != 10) return false;
    if (p[0]!='C' || p[1]!='A' || p[2]!='T' || p[3]!=1) return false;
    if (pair.compare(0, 4, reinterpret_cast<const char *>(p+4), 4)) return false;
    unsigned number = (unsigned(p[8]) << 8) | p[9];
    if (number <= seq) return false;
    record(number, now);
    return true;
  }
```

O transmissor chama `id(radio).transmit_packet(packet)` para poder verificar o valor retornado pelo driver. O receptor não envia confirmação por rádio. O navegador obtém a contagem de B separadamente via USB.

Em `demo/packages/demo.yaml`, o callback de recebimento executa o script a seguir. Edite as notas RTTTL após o segundo sinal de dois-pontos e recompile o firmware da etiqueta.

```yaml
script:
  - id: christmas_bells
    then:
      - output.turn_on: led_g
      - rtttl.play: "Snow:d=8,o=6,b=160:e,e,4e,e,e,4e,e,g,c,d,2e"
      - wait_until:
          lambda: return !id(melody).is_playing();
      - output.turn_off: led_g
      - logger.log: "CAT melody complete"
```

O [PR #24070](https://github.com/esphome/esphome/pull/24070) adiciona reprodução RTTTL e controle dinâmico de altura das notas. As duas notas de A usam `output.zephyr_pwm.set_frequency`. O RGB começa em 1 kHz no PWM0 e o piezo em P0.25 começa em 2 kHz no PWM1. Blocos PWM separados permitem que o buzzer altere a altura da nota sem alterar o período do LED.

</details>

Uma sessão dura dez minutos. Desconectar o USB interrompe as leituras em tempo real. Rastreadores carregados podem continuar até o fim do tempo limite se permanecerem ligados. Selecione **Stop** enquanto ambos estiverem conectados para encerrar a sessão antecipadamente. Após uma reinicialização, configure ambos novamente.

**Verifique o resultado.** Compare um número de sequência enviado com a sequência recebida pela etiqueta. Toque novamente em até cinco segundos. O intervalo de espera deve impedir outra chamada. Aguarde pelo menos cinco segundos e tente mais uma vez. A próxima chamada aceita deve ter um novo número de sequência.

{/* Foto 1 • Encontre Xixi com números de sequência TX e RX correspondentes e o LED verde da etiqueta */}

## Demonstração 2 · LoRa Orchestra V2

**Objetivo** — Passar uma melodia de um rastreador para o próximo e, em seguida, fazer todos os participantes tocarem juntos diferentes partes de *Jingle Bells*. Comece com dois X1. Adicione mais três para baixo, arpejos e sinos.

O próximo desafio é decidir **quem toca em seguida** e **quando todos começam**. Cada X1 armazena sua própria partitura. O LoRa transporta mensagens de controle, portanto uma nota não precisa fazer uma viagem de ida e volta pelo rádio.

[Baixar Orchestra V2](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Orchestra-V2.zip)

### Configure primeiro um dueto

Grave a **V2 em todos os dispositivos** usando `Start.html`. O Finder e o Orchestra V1 não podem participar. Comece com os dois LEDs acesos em vermelho contínuo. Durante a seleção de funções, mantenha o botão pressionado por seis segundos e solte para alternar entre as predefinições. Dois pulsos brancos indicam 868 MHz e um indica 915 MHz. Ao ligar, o padrão é 915 MHz. Confirme a autorização antes de fixar as funções, pois um participante pode transmitir uma resposta.

| Participante | Toques após ligar | Cor de seleção | Dueto | Cinco participantes |
| --- | --- | --- | --- | --- |
| B | 1 | Verde | Harmonia | Harmonia |
| C | 2 | Azul | — | Baixo |
| D | 3 | Amarelo | — | Arpejo |
| E | 4 | Roxo | — | Sinos |
| A | 5 | Branco | Regente | — |
| A | 0 | Vermelho | — | Regente |

1. **Fixe B primeiro.** Toque uma vez para selecionar verde. Mantenha pressionado por dois segundos e solte. Um pulso breve a cada 2,2 segundos significa que está pronto.
2. **Fixe A por último.** Para um dueto, toque cinco vezes para selecionar branco e mantenha pressionado por dois segundos. Para cinco participantes, fixe primeiro B até E e use vermelho para A.
3. **Toque em A uma vez.** Ouça as notas ascendentes e a melodia passando entre os participantes. A apresentação conjunta vem em seguida e termina com uma luz verde. Toque em A durante a apresentação para transmitir um comando de parada. Se um participante não recebê-lo, mantenha seu botão pressionado por dois segundos para sair localmente.

**Verifique o resultado.** A passagem entre participantes deve ocorrer ao longo de cinco notas ascendentes e cinco frases curtas. Em um dueto, A e B alternam as vezes de tocar. Durante a apresentação conjunta, cada participante segue sua própria parte. Uma luz verde em todos marca o fim da apresentação de aproximadamente 76 segundos.

{/* Foto 2 • Cinco X1 na ordem das funções durante a apresentação conjunta */}

### Acompanhar as mensagens de rádio

| Operação | Transmissor | O que o receptor faz |
| --- | --- | --- |
| 1 · PREP | A | Registra a sessão e o tamanho do grupo |
| 2 · READY | Cada participante | A acumula um bit de resposta para cada função |
| 3 · PASS | Solista atual | O próximo participante aceita uma nova vez de tocar e ignora uma duplicata |
| 4 · START | A | Adiciona o atraso restante ao próprio relógio e agenda a partitura local |
| 5 · STOP | A | Encerra a apresentação em andamento |

<details>
<summary>Decodificar o pacote de 12 bytes e verificar se está pronto</summary>

Leia `demo/bells.h`. Os três primeiros bytes identificam o Orchestra V2. Em seguida vêm a operação, o número de participantes e o índice do remetente. Os últimos seis bytes contêm um ID de sessão de 32 bits e um valor de 16 bits, como o número do turno ou o atraso restante em milissegundos.

```cpp
 template<class IO> bool send(IO &io,int op,int val){
   uint8_t b[12]={'X','B',2,uint8_t(op),uint8_t(n),uint8_t(role())};
   for(int i=0;i<4;i++)b[6+i]=uint8_t(session>>(24-8*i));
   b[10]=uint8_t(val>>8);b[11]=uint8_t(val);
   return io.tx(b,12);
 }
```

Para um dueto, A espera os bits 0 e 1, resultando em `0x03`. Para cinco participantes, espera `0x1F`. Se um participante estiver ausente, A pisca em vermelho em vez de iniciar. Verifique se o registro USB contém `mask=03` ou `mask=1f`. Não use dois grupos na mesma área e na mesma frequência. Não há autenticação de grupo.

A envia três pacotes de contagem regressiva. Cada participante usa o primeiro pacote válido que recebe. Os pacotes posteriores estimam 26 ms de tempo de transmissão. Os relógios dos dispositivos podem apresentar desvios após o início. Os valores de época locais têm origens diferentes, portanto, comparar seus valores numéricos não mede a sincronização acústica.

</details>

<details>
<summary>Ouça o V2 e edite o mapa de andamento</summary>

Estas são prévias sintetizadas geradas a partir da partitura. O buzzer real do X1 tem um som diferente.

**Dueto**

<audio controls preload="none" src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/V2-Duet.mp3"></audio>

**Cinco participantes**

<audio controls preload="none" src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/V2-Five.mp3"></audio>

**Final**

<audio controls preload="none" src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/V2-Finale.mp3"></audio>

Em `demo/score.h`, cada entrada em `tick` é a duração de uma colcheia em milissegundos para um compasso. Um valor de 240 resulta em 125 BPM. Com 160, o andamento chega a 187,5 BPM. Por volta dos 56 segundos da prévia completa, os participantes alternam frases curtas antes de acelerar.

```cpp
constexpr int tick[]={
 240,240,236,236,228,224,218,214,
 210,206,202,198,194,190,186,220,
 208,208,200,200,192,188,184,220,
 288,252,
 188,180,174,168,164,160,208,282
};
```

O conjunto usa `update_frequency()` do driver PWM do Zephyr com um temporizador local. Altere o mesmo mapa de andamento em cada rastreador e recompile o grupo. A sequência introdutória usa uma batida fixa separada.

</details>

**Teste com um participante ausente.** Com apenas dois rastreadores disponíveis, selecione o maestro vermelho de cinco participantes e confirme B em verde. A deve piscar em vermelho após a verificação de prontidão. Retorne A à seleção mantendo o botão pressionado por dois segundos enquanto estiver ocioso e escolha branco para um dueto.

### Solução de problemas do Find Xixi e do LoRa Orchestra

| Sintoma | Primeira verificação |
| --- | --- |
| O remetente imprime uma solicitação, mas o receptor não registra nada | Verifique a porta de registro do receptor, a compatibilidade do firmware, a frequência, a largura de banda, o SF, a palavra de sincronização e as configurações de cabeçalho |
| O receptor registra bytes, mas o LED permanece apagado | Verifique o comprimento e os bytes exatos da carga útil em relação ao filtro de recepção |
| O localizador mostra contagens diferentes | Verifique os números de sequência, o intervalo de espera e a expiração da sessão. Reaplique após a reinicialização de qualquer uma das placas |
| O Orchestra pisca em vermelho | Verifique a máscara de prontidão, as funções e o canal. Uma retransmissão perdida pode atingir o tempo limite após cerca de 21 segundos |
| As funções atribuídas anteriormente desaparecem | O Orchestra retorna à seleção após 30 minutos da confirmação, quando está ocioso. Desligar e ligar também redefine as funções |

## Demonstração 3 · Um monitor de solo com botão de chamada prioritária

O LR2021 no X1 pode receber dados de um SX1262? Neste projeto, um XIAO mede a umidade do solo a cada poucas centenas de milissegundos e envia uma leitura a cada minuto. Um X1 monitor transforma essa leitura em uma cor. Um segundo X1 permite que um trabalhador solicite atenção. O monitor continua recebendo leituras do solo durante uma chamada, para que possa mostrar a leitura mais recente assim que você confirmar a chamada.

[Baixe o projeto Smart Farm · firmware, código-fonte do ESPHome e painel USB](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Smart-Farm.zip)

:::caution
Estas imagens usam **915 MHz** para testes autorizados em laboratório. Verifique sua autorização para essa frequência, largura de banda, potência e intervalo de transmissão antes de usar. Este é um protótipo LoRa direto com um trabalhador. Ele não possui autenticação, entrega garantida nem armazenamento persistente de alarmes. Nunca dependa dele para resposta a emergências. A gravação substitui o aplicativo existente, incluindo o Meshtastic.
:::

### Monte os três nós

![Funções dos rádios do nó de solo, do monitor e do trabalhador](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/Farm-Nodes.png)

| Função | Hardware | Arquivo em `firmware/` |
| --- | --- | --- |
| Sensor de solo | [XIAO ESP32S3 com Wio-SX1262](https://wiki.seeedstudio.com/pt-br/wio_sx1262_with_xiao_esp32s3_kit/), <br/>[Placa de expansão XIAO](https://wiki.seeedstudio.com/pt-br/Seeeduino-XIAO-Expansion-Board/) <br/>[Sensor de umidade Grove](https://www.seeedstudio.com/Grove-Moisture-Sensor.html) | `XIAO-Farm.factory.bin` |
| Monitor | SenseCAP MeshTracker X1 na mesa | `X1-monitor.uf2` |
| Trabalhador | SenseCAP MeshTracker X1 levado ao campo | `X1-worker.uf2` |

![Instalação do hardware](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/20261216-141052.jpg)

1. Conecte a sonda do sensor de umidade Grove à porta Grove analógica **A0/D0**. 
2. Mantenha BOOT pressionado no XIAO enquanto conecta o USB e depois solte-o. No [gravador web da Espressif](https://espressif.github.io/esptool-js/), conecte o XIAO, selecione a imagem de fábrica única em **0x0**, grave-a e reinicie a placa.
3. Conecte um X1 por vez. Abra o arquivo `Farm.html` extraído no Chrome ou Edge para desktop, clique em **X1 • Enter DFU** e selecione sua porta serial. Copie o UF2 correspondente para a unidade **X1**. Identifique cada unidade após a reinicialização. Se a unidade não aparecer, repita o procedimento de 1200 baud da Seção 4.

<details>
<summary>Por que o OLED e o rádio podem funcionar juntos</summary>

O OLED usa I²C no endereço 0x3C em D4/D5 (GPIO5/6). O botão da placa de expansão usa D1 (GPIO2). O rádio usa SPI em GPIO7/8/9 e o conector inferior para CS, reset, busy, DIO1 e habilitação de RX (GPIO41/42/40/39/38). O nó sensor apenas transmite. GPIO3 mantém o cartão SD desmarcado. Uma disposição diferente dos pinos do Wio-SX1262 exige uma revisão da fiação e da configuração.

</details>

### Calibre com duas amostras de solo

![Mantenha USER pressionado por dois segundos para solo seco, cinco para solo úmido e toque para transmitir](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/Farm-Calibration.png)

Use o **botão USER na placa de expansão**. As ações entram em vigor ao soltar o botão. Comece com a transmissão pausada.

| Etapa | Ação | OLED |
| --- | --- | --- |
| Referência seca | Insira a sonda em solo seco, aguarde uma tensão estável por cerca de 5 segundos e mantenha USER pressionado por 2 segundos | DRY SAVED |
| Referência úmida | Use solo regado e drenado na mesma profundidade. Aguarde a leitura estabilizar e mantenha o botão pressionado por 5 segundos | WET SAVED |
| Iniciar | Aguarde 3 segundos para salvar e toque em USER | TX 60s e um contador de tentativas |
| Pausar | Toque novamente | PAUSED / TAP |

Se aparecer **CHECK DRY/WET**, a leitura úmida deverá exceder a leitura seca em pelo menos 0,10 V. Salvar uma nova referência seca apaga a referência úmida. O índice converte as duas tensões em uma escala de 0–100%. Ele é relativo ao seu solo e à profundidade de inserção. Desligue a sonda após a demonstração para reduzir a corrosão dos eletrodos. A calibração é mantida após uma reinicialização. A transmissão sempre começa pausada.

### Acompanhe o pacote até o ESPHome

Compare `sensor/soil.yaml` com `x1/packages/demo.yaml`. Ambos os rádios usam SF7, largura de banda de 250 kHz, CRC e um preâmbulo de 16 símbolos. O SX1262 grava os registradores de sincronização expandidos `[0x14, 0x24]`. O LR2021 aceita o byte correspondente `[0x12]`. O sensor usa −3 dBm e o X1 usa −9 dBm. Essas são configurações de bancada.

A função de retorno do LR2021 abaixo passa cada quadro para a máquina de estados em `x1/farm.h`. A função completa também registra RSSI e SNR e aciona a melodia de confirmação do trabalhador.

```yaml
# Excerpt from the monitor configuration
lr2021:
  irq_pin: P1.01
  irq_dio: 8
  tcxo_delay: 100ms
  sync_value: [0x12]
  on_packet:
    then:
      - lambda: |-
          farm::state.rx(x.data(), x.size(), millis());
```

<details>
<summary>Decodifique manualmente um quadro de exemplo</summary>

`46 4D 01 25 01 00 00 00 01 3D` representa a amostra 1 com 61%. Os quatro primeiros bytes identificam o protocolo, a versão e o grupo. O byte 5 seleciona a operação. Os bytes 6–9 contêm uma sequência ou um ID de evento em ordem big-endian. O byte 10 contém o índice para pacotes de solo e zero para chamadas.

| Operação | Direção | Significado |
| --- | --- | --- |
| 01 | Sensor → monitor | Nova leitura |
| 02 | Trabalhador → monitor | Solicitar atenção |
| 03 | Monitor → trabalhador | O rádio recebeu a solicitação |
| 04 | Monitor → trabalhador | Uma pessoa pressionou o botão do monitor |
| 05 | Trabalhador → monitor | O dispositivo do trabalhador recebeu a confirmação |

</details>

### Execute a demonstração

![Painel do Farm Monitor com dados simulados de umidade](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/Farm-Dashboard.png)

Abra `Farm.html`, clique em **Connect monitor** e selecione o X1 monitor. Aguarde o próximo pacote. A página exibe as últimas 60 amostras e pode salvar registros USB. Os três dispositivos também funcionam sem a página.

1. **Regue o solo.** Observe primeiro a mudança no OLED. Na próxima transmissão, o monitor mostra laranja de 20–29%, amarelo de 30–49%, verde de 50–79% e azul de 80–100%. Pulsos roxos indicam que ainda não há leitura ou que não houve atualização por 180 segundos.
2. **Mova a sonda para solo seco.** Abaixo de 20%, o monitor pisca em laranja, toca uma melodia descendente e vibra duas vezes. O estado seco é desativado em 25% para evitar alertas repetidos próximos ao limite.
3. **Faça uma chamada do campo.** Mantenha o botão do dispositivo do trabalhador pressionado por 2 segundos e solte-o. Pulsos laranja indicam novas tentativas. Pulsos azuis indicam que o monitor recebeu a chamada. O monitor pisca em vermelho, vibra repetidamente e alterna tons de 1 kHz e 2 kHz usando `output.zephyr_pwm.set_frequency`.
4. **Troque a amostra de solo durante a chamada.** Aguarde um novo pacote e toque no botão do monitor. O monitor retorna ao estado mais recente do solo. Quando a confirmação chega, o X1 do trabalhador fica verde por um instante, vibra e toca três notas ascendentes.

![Sequência esperada do LED do trabalhador para uma chamada e uma confirmação](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/Farm-SOS.png)

:::tip
Para filmar em um laboratório que permita o intervalo mais curto, pause o sensor e mantenha USER pressionado por 8 segundos para enviar a cada 5 segundos. Toque para parar e toque novamente para retomar os relatórios normais. O contador OLED registra as tentativas. Verifique a recepção no monitor.
:::

<details>
<summary>E se o monitor não reagir a uma chamada?</summary>

Teste os dois X1 independentemente do nó de solo. Mantenha o botão do trabalhador pressionado por 2 a 3 segundos e solte-o. Se o LED permanecer inativo, verifique as etiquetas do firmware. Se piscar em laranja, conecte o monitor a `Farm.html` e procure um quadro RX que comece com `464D012502`. Salve o registro após 15 segundos. A cor azul indica uma recepção por rádio. Aguarde a cor verde para verificar se o trabalhador recebeu a confirmação manual.

</details>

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

