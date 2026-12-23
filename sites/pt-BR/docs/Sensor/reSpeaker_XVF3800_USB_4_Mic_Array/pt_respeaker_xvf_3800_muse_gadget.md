---
description: Crie um Muse Gadget com o reSpeaker XVF3800 + XIAO ESP32-S3 — grave o firmware XMOS I2S, compile o Muse Gadget SDK oficial com ESP-IDF v6.0.3, emparelhe via BLE e envie mensagens de voz por push-to-talk para sua VM Muse.
title: Muse Gadget no reSpeaker XVF3800
keywords:
  - reSpeaker
  - reSpeaker XVF3800
  - XIAO ESP32-S3
  - Muse
  - Assistente de voz
  - Push-to-talk
  - BLE
  - ESP-IDF
  - TTS
image: https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker-xvf3800-4-mic-array-with-xiao-esp32s3.webp
slug: /respeaker_xvf3800_muse_gadget
last_update:
  date: 12/14/2026
  author: Kasun Thushara
createdAt: '2026-11-09'
updatedAt: '2026-12-14'
url: https://wiki.seeedstudio.com/pt-br/respeaker_xvf3800_muse_gadget/
---

## Introdução

<div class="video-container">
  <iframe width="800" height="400"
          src="https://www.youtube.com/embed/WEcYu1k428E"
          title="Muse Gadget on reSpeaker XVF3800"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen>
  </iframe>
</div>

Este projeto transforma o conjunto de 4 microfones **reSpeaker XVF3800** e um **XIAO ESP32-S3** em um **Muse Gadget**. O dispositivo é emparelhado com o aplicativo Muse no celular via BLE, conecta-se à sua rede Wi-Fi e mantém uma sessão Noise criptografada com sua VM Muse na nuvem.

- **Mantenha pressionado** o botão: grave uma mensagem de voz. O Muse a transcreve e responde no aplicativo Muse.
- **Toque** (solte em cerca de 0,3 s): inicie uma chamada de voz ao vivo, somente se o firmware tiver sido compilado com `CONFIG_MUSE_REALTIME_VOICE`.
- **Toque** novamente: encerre a chamada.

Em resumo, o caminho dos dados é assim:

```text
XIAO ESP32-S3 ──BLE──> Muse app (pairing)
      │
      └──Wi-Fi──> encrypted Noise session ──> Muse VM
                        │
                        ├── /link-control : device.health, voice.configure, …
                        └── /chat/stream  : voice note → transcript → reply
```

O XIAO é o **mestre I2S**; o XVF3800 executa o firmware **escravo I2S de 16 kHz** e controla seu anel de 12 LEDs e seu amplificador. A adaptação `seeed-respeaker-xvf3800` está no **repositório oficial**: os PRs [#592](https://github.com/facebookincubator/muse-gadget-sdk/pull/592) (anel, botão de fala, silenciamento, volume, áudio I2S) e [#612](https://github.com/facebookincubator/muse-gadget-sdk/pull/612) (MSS TCP e verificação de atividade de sessões ociosas) foram incorporados, portanto **não é necessário um fork**.



<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/front-xiao.jpg" alt="reSpeaker XVF3800 with XIAO ESP32-S3" width={600} height="auto" /></p>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/ReSpeaker-XVF3800-4-Mic-Array-With-XIAO-ESP32S3-p-6489.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
    </a>
</div>

## Recursos

- **Captação de campo distante com quatro microfones** — o XVF3800 realiza AEC, AGC, formação de feixe, redução de reverberação, DoA e supressão de ruído.
- **Mensagens de voz por push-to-talk** — mantenha pressionado o botão BOOT do XIAO, fale e solte.
- **Anel de status** — os 12 LEDs WS2812 do XVF3800 indicam os estados de anúncio, conexão em andamento, conectado e erro.
- **Silenciamento por hardware** — o botão de silenciamento do XVF3800 é lido via I2C por meio de `X0D30`; o áudio silenciado ou ilegível é descartado antes de chegar ao Muse.
- **Controle de volume** — 0–100% mapeado uniformemente em dB, de −36 dB a +9 dB; 0% silencia o DAC.
- **Sessão criptografada** — BLE para configuração e, em seguida, uma sessão Noise via Wi-Fi.
- **Respostas em texto no aplicativo Muse** — a compilação padrão do projeto oficial exibe as respostas como texto. Respostas faladas são uma adição opcional ao firmware (consulte [Opcional: respostas faladas](#opcional-respostas-faladas-tts)).
- **Chamadas ao vivo opcionais** — com `CONFIG_MUSE_REALTIME_VOICE` incluído na compilação, um toque curto inicia ou encerra uma chamada semiduplex.

## O que você precisa

| Item | Observações |
|---|---|
| **reSpeaker XVF3800 4-Mic Array com XIAO ESP32-S3** | Use o SKU com o **XIAO ESP32-S3 pré-soldado**, 8 MB de memória flash e 8 MB de PSRAM octal. Versões sem o XIAO não são compatíveis. |
| **Cabo de dados USB-C** | O XIAO disponibiliza USB Serial/JTAG nativo (`303a:1001`). |
| **Alto-falante JST de 5 W** (ou fones de ouvido de 3,5 mm) | O amplificador do XVF3800 aciona o conector JST. |
| **Wi-Fi de 2,4 GHz** | Redes exclusivamente de 5 GHz não funcionarão. |
| **Celular com o aplicativo Muse** | Android ou iPhone, conectado à sua conta Muse. |
| **Computador** | Windows, macOS ou Linux, com uma porta USB livre. |
| **Token do SDK Muse** | Começa com `mgst_` e tem 48 caracteres. |
| **Opcional: chave AssemblyAI ou Groq** | Apenas para a compilação opcional com respostas faladas (TTS). |
| **Opcional: Grove Button** | Botão externo de push-to-talk. Consulte [Botão externo de fala opcional](#botão-externo-de-fala-opcional-grove-button). |

## Preparação do hardware

### Antena

O XIAO tem sua própria antena na placa de circuito impresso; conecte a antena externa se o seu kit incluir uma. Mantenha a placa afastada de metal e use um ponto de acesso de 2,4 GHz.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/antenna.PNG" alt="XIAO antenna connection" width={600} height="auto" /></p>

### Orientação dos microfones

A entrada dos microfones (o lado com o logotipo da Seeed Studio) deve estar voltada para o ambiente ou para a pessoa que está falando. Mantenha o conjunto de 66 mm desobstruído.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mic-outlet.png" alt="Microphone inlet on the reSpeaker XVF3800" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/xiao-xvf.jpg" alt="reSpeaker XVF3800 with the XIAO ESP32-S3 fitted" width={600} height="auto" /></p>

### Pinagem

O XIAO é o mestre I2S. O XVF3800 executa o firmware escravo I2S de 16 kHz e mantém o controle de seus LEDs, botão de silenciamento e amplificador.

| Sinal | GPIO do XIAO |
|---|---|
| I2S BCLK | 8 |
| I2S WS / LRCLK | 7 |
| Saída de dados I2S (ESP32 → XVF3800) | 44 |
| Entrada de dados I2S (XVF3800 → ESP32) | 43 |
| I2C SDA | 5 |
| I2C SCL | 6 |
| Endereço I2C do XMOS | `0x2C` |
| Endereço do codec AIC3104 | `0x18` |
| Botão BOOT | 0 (ativo em nível baixo, pull-up interno) |

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/pinout.jpg" alt="XIAO ESP32-S3 pinout on the reSpeaker XVF3800" width={900} height="auto" /></p>

### Botão externo de fala opcional (Grove Button)

Você pode adicionar um [Grove Button](https://www.seeedstudio.com/Grove-Button.html) para push-to-talk em vez de usar o botão BOOT do XIAO.

| Grove Button | XIAO | GPIO |
|---|---|---|
| GND | GND | — |
| VCC | **D3** | 4 (acionado em nível alto) |
| SIG | **D0** | 1 (entrada, ativa em nível alto) |
| NC | — | — |

A configuração complementar padrão mantém o BOOT do XIAO habilitado no GPIO0 e ativo em nível baixo. Para usar o Grove Button, comente as duas linhas de BOOT em `devices/sdkconfig.seeed-respeaker-xvf3800` e adicione estas opções ao `sdkconfig` da **compilação**; depois, recompile:

```ini
CONFIG_HOMEHUB_BUTTON_GPIO=1
CONFIG_HOMEHUB_BUTTON_ACTIVE_HIGH=y
CONFIG_HOMEHUB_BUTTON_POWER_GPIO=4
CONFIG_HOMEHUB_BUTTON_LABEL="TALK"
```

O firmware coloca o GPIO4 em nível alto para alimentar o módulo e lê o GPIO1 com um pull-down. Outros GPIOs livres funcionam se você alterar os valores.

## Preparação do software

### 1. Instale o aplicativo Muse

Instale o **Muse from Meta** (desenvolvedor: **Meta Platforms, Inc.**):

- **iPhone / iPad:** [Muse from Meta na App Store](https://apps.apple.com/us/app/muse-from-meta/id6760173601) (iOS/iPadOS 18.0 ou posterior).
- **Android:** procure **Muse from Meta** no Google Play ou use a página oficial de download em [muse.ai/join](https://muse.ai/join).

Entre com sua conta Muse. O aplicativo para celular é necessário para o emparelhamento via BLE, mesmo que você também use o Muse na web. O Muse foi lançado nos EUA e no Canadá; se o aplicativo não estiver disponível na sua região, o processo de emparelhamento pelo celular não estará disponível.

### 2. Crie um token do SDK

1. Abra [gadgets.muse.ai/settings/sdk-tokens](https://gadgets.muse.ai/settings/sdk-tokens) e entre na sua conta.
2. Crie um novo **token do SDK**.
3. Copie o token. Ele começa com `mgst_` e tem 48 caracteres.

> **Importante:** Trate o token do SDK como um segredo. Ele é incorporado à imagem do firmware, portanto não o inclua em commits, não o cole em uma issue nem compartilhe um diretório de compilação que o contenha. Se ele vazar, revogue-o e gere outro na mesma página.

Você colocará o token no **`sdkconfig` gerado no diretório de compilação** (que é ignorado pelo Git), nunca em um arquivo de configuração complementar rastreado.

### 3. Ative o modo de desenvolvedor no aplicativo

No aplicativo Muse:

1. Abra **Settings → Devices**.
2. Ative **Developer mode**.
3. Certifique-se de que **Allow community devices** esteja habilitado.

O emparelhamento comunitário exige que um botão do dispositivo seja pressionado, em vez de usar a atestação do fabricante; portanto, configure o dispositivo em uma rede confiável.

### 4. Instale as ferramentas de compilação

Você precisa de:

- **Git**
- **Python 3**
- **ESP-IDF v6.0.3** com o alvo `esp32s3`
- **dfu-util** somente se precisar atualizar o firmware XMOS do XVF3800

Instale o ESP-IDF v6.0.3:

```sh
git clone -b v6.0.3 --recursive https://github.com/espressif/esp-idf.git
cd esp-idf
./install.sh esp32s3      # Windows: install.bat esp32s3
. ./export.sh             # Windows: export.bat
```

> **Observação:** O ESP-IDF v6.0.3 é obrigatório. A versão v6.0.2 pode compilar com `CONFIG_MBEDTLS_CERTIFICATE_BUNDLE_CROSS_SIGNED_VERIFY=n`, mas essa não é uma configuração de produção.

No Windows, `tools/board.sh` é um script bash. Execute-o no **Git Bash** após carregar o `export.sh` do ESP-IDF ou use os comandos `idf.py` mostrados abaixo no atalho **ESP-IDF PowerShell**.

### 5. Instale o dfu-util

Instale o `dfu-util` para atualizar o firmware XMOS:

- **Windows:** baixe os binários do `dfu-util`, adicione `dfu-util.exe` ao `PATH` e use o **Zadig** para instalar o **WinUSB** se `dfu-util -l` não conseguir abrir o dispositivo.
- **macOS:** `brew install dfu-util`
- **Linux:** `sudo apt install dfu-util` e adicione a regra udev do fabricante:

  ```sh
  SUBSYSTEM=="usb", ATTRS{idVendor}=="2886", MODE="0666", GROUP="plugdev"
  ```

## Atualize o firmware do XVF3800

O XIAO é o mestre I2S, portanto o XVF3800 deve executar a imagem **escravo I2S, 16 kHz**. A imagem padrão de áudio USB, a imagem de 48 kHz e a imagem mestre I2S não funcionam com este firmware.

Use a imagem de referência da Seeed:

```text
xmos_firmwares/i2s/respeaker_xvf3800_i2s_slave_v1.0.9_16k.bin
```

de [reSpeaker_XVF3800_USB_4MIC_ARRAY](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY). Imagens escravas I2S de 16 kHz mais recentes com a mesma versão principal podem funcionar; mantenha o roteamento de saída padrão de dois canais.

### Entre no modo de segurança

A imagem I2S não disponibiliza áudio USB, portanto a atualização via DFU é feita no modo de segurança:

1. Desligue completamente o reSpeaker.
2. Mantenha pressionado o botão **Mute**.
3. Reconecte a alimentação enquanto mantém o botão Mute pressionado.
4. O LED vermelho pisca: o modo de segurança está ativo.

Conecte o cabo USB-C à **porta USB-C do XMOS** (a que fica perto do conector de 3,5 mm), não à porta do XIAO.

### Grave a imagem

```sh
dfu-util -R -e -a 1 -D respeaker_xvf3800_i2s_slave_v1.0.9_16k.bin
```

Se a imagem exigir I2C DFU, siga o [guia de DFU do fabricante](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/blob/master/xmos_firmwares/dfu_guide.md).

### Verifique

O firmware do Muse registra a versão na inicialização:

```text
link.xvf3800: XVF3800 firmware 1.0.9; 16 kHz I2S slave, ESP32 is master
```

Você também pode executar `xvf_host VERSION` com a ferramenta de controle do fabricante.

> **Observação:** Gravar o XIAO **não** atualiza o firmware do XMOS. O ESP32 aceita uma imagem com a mesma versão principal e versão mínima 1.0.9, mas `VERSION` por si só não comprova a família da imagem, o roteamento dos canais nem a configuração de saída.

### Resumo do firmware

| Componente | Firmware | Observações |
|---|---|---|
| XMOS XVF3800 | `respeaker_xvf3800_i2s_slave_v1.0.9_16k.bin` | I2S escravo de 16 kHz; imagens I2S escravo de 16 kHz mais recentes com a mesma versão principal podem funcionar |
| XIAO ESP32-S3 | `main` do projeto original, dezembro de 2026 ou posterior | Inclui #592 e #612 |
| TTS opcional | PR #593 / compilação de uma bifurcação | Não incorporado ao projeto original; sem ele, as respostas são apenas em texto |

## Compile o firmware

### 1. Clone o repositório

```sh
git clone https://github.com/facebookincubator/muse-gadget-sdk.git
cd muse-gadget-sdk/esp32
```

### 2. Compile o perfil XVF3800

```sh
tools/board.sh seeed-respeaker-xvf3800 build
```

No Windows sem um shell bash, use `idf.py` diretamente de `esp32/`:

```sh
idf.py -B build-seeed-respeaker-xvf3800 -DIDF_TARGET=esp32s3 -DSDKCONFIG=build-seeed-respeaker-xvf3800/sdkconfig -DSDKCONFIG_DEFAULTS="sdkconfig.defaults;devices/sdkconfig.seeed-respeaker-xvf3800" build
```

### 3. Adicione seu token do SDK

```sh
idf.py -B build-seeed-respeaker-xvf3800 menuconfig
```

Acesse **ESP32 Device SDK → Muse Gadgets SDK token**, cole o token `mgst_…`, salve e saia. Compile novamente:

```sh
tools/board.sh seeed-respeaker-xvf3800 build
```

> **Dica:** Você também pode editar `build-seeed-respeaker-xvf3800/sdkconfig` diretamente e definir `CONFIG_GADGET_SDK_TOKEN="mgst_…"`. Esse arquivo é ignorado pelo Git. Não coloque o token em `devices/sdkconfig.seeed-respeaker-xvf3800`, que é rastreado.

O arquivo `build-*/sdkconfig` gerado substitui a configuração sobreposta. Após alterar `devices/sdkconfig.seeed-respeaker-xvf3800`, atualize ou exclua o `sdkconfig` gerado.

A imagem é gravada em:

```text
esp32/build-seeed-respeaker-xvf3800/muse-gadget.bin
```

## Grave e monitore

Primeiro, encontre a porta do XIAO. No Windows, é uma porta `COM`; no macOS, `/dev/cu.usbmodem*`; no Linux, `/dev/ttyACM*`.

```sh
tools/board.sh seeed-respeaker-xvf3800 flash COM8
```

Ou, com `idf.py`:

```sh
idf.py -B build-seeed-respeaker-xvf3800 -DIDF_TARGET=esp32s3 -DSDKCONFIG=build-seeed-respeaker-xvf3800/sdkconfig -DSDKCONFIG_DEFAULTS="sdkconfig.defaults;devices/sdkconfig.seeed-respeaker-xvf3800" -p COM8 flash
```

Substitua `COM8` pela porta do XIAO. Se não for possível conectar para gravar, mantenha **BOOT** pressionado, pressione e solte **RESET**, solte **BOOT** e tente novamente. Feche qualquer monitor serial que esteja usando a porta.

> **Observação:** Gravar novamente preserva as credenciais de pareamento e Wi-Fi na NVS. `idf.py erase-flash` as apaga.

Abra o monitor:

```sh
tools/board.sh seeed-respeaker-xvf3800 monitor COM8
```

ou:

```sh
idf.py -B build-seeed-respeaker-xvf3800 -p COM8 monitor
```

Pressione `Ctrl+]` para sair do monitor.

## Pareie e teste

1. Ligue o reSpeaker. O anel deve pulsar em **laranja**, indicando que o XIAO está anunciando sua presença via BLE.
2. No aplicativo Muse, abra **Settings → Devices** e toque em **Add device**.
3. Escolha **`MuseGadget-xvf3800-XXXXXX`**.
4. Quando o aplicativo solicitar, **pressione o botão BOOT do XIAO** para confirmar o pareamento.
5. Escolha sua rede Wi-Fi de **2,4 GHz** e digite a senha.
6. O anel fica **azul** enquanto o Wi-Fi e a sessão são estabelecidos, depois fica **verde** por alguns segundos quando conectado e, em seguida, apaga.

> **Observação:** Com a etiqueta prateada do XIAO voltada para você e o USB-C na parte superior, BOOT é o pequeno botão marcado com **B** à direita do USB-C. **R** reinicia o ESP32.

Se o dispositivo não aparecer:

- Confirme se **Allow community devices** está ativado.
- Confirme se o Bluetooth do celular está ativado e se o dispositivo está ligado.
- Verifique se o registro serial contém `advertising as MuseGadget-xvf3800-XXXXXX`.
- Mantenha BOOT pressionado por 5 segundos para apagar o pareamento e o Wi-Fi anteriores e tente novamente.

### Configurações no aplicativo

- **Volume:** use o controle de volume do dispositivo no aplicativo Muse (ou peça ao Muse para ajustá-lo). 0% silencia; 100% é o volume máximo.
- **Respostas:** exibidas como texto no aplicativo em uma compilação padrão.
- **Modo de desenvolvedor:** pode permanecer ativado durante os testes.

## Usando o dispositivo

### Enviando uma mensagem de voz

1. **Mantenha pressionado** o botão BOOT do XIAO por pelo menos cerca de 0,5 s.
2. Fale.
3. **Solte** para enviar.

Um toque (soltar antes de cerca de 0,3 s) não envia uma mensagem. Em uma compilação apenas com Link, ele é ignorado; em uma compilação com `CONFIG_MUSE_REALTIME_VOICE`, ele inicia uma chamada. Mantenha pressionado até terminar de falar.

A sequência esperada no registro:

```text
link.voice: recorded 4.4s
muse_chat_session: voice note: 4.42s, 188834 byte request
muse_chat_session: chat/stream ack: user message 036f9b79-...
muse_chat_session: timing (ms after release): sent +3 ack +1175 text +12780 done +13721
```

O texto da resposta aparece no aplicativo Muse. Em uma compilação padrão, o alto-falante permanece silencioso durante a resposta; `link.voice: reply: … of speech` contabiliza o silêncio no ritmo de leitura, não o áudio.

### Chamadas ao vivo opcionais

A compilação padrão apenas com Link não inclui chamadas de voz ao vivo. Se você compilar com `CONFIG_MUSE_REALTIME_VOICE`:

- um toque (soltar em até cerca de 0,3 s) inicia uma chamada;
- um segundo toque encerra a chamada;
- as chamadas são semiduplex porque esta implementação não declara uma rota de referência de reprodução AEC verificada.

### Silenciar, reiniciar e ajustar o volume

| Controle | Ação |
|---|---|
| **Mute** (no reSpeaker) | Silencia os microfones. Enquanto estiverem silenciados, BOOT mantém sua função de configuração. |
| **Manter BOOT pressionado por 5 s** | Apaga o pareamento e o Wi-Fi. |
| **Volume de 0 a 100%** | Ajustado no aplicativo Muse; 0% silencia o DAC. |
| **BOOT** | Mantenha pressionado para gravar; solte para enviar. |
| **Botão Grove** (opcional) | Funciona como BOOT quando as opções do botão estão configuradas. |

### Verifique o status

**Anel:**

| Anel | Significado |
|---|---|
| Laranja, pulsando | Anúncio BLE, aguardando configuração |
| Azul, pulsando | O Wi-Fi ou a sessão do Muse está sendo estabelecido |
| Verde (alguns segundos) | Conectado |
| Apagado | Conectado e ocioso |
| Amarelo, piscando | Conexão perdida ou troca de VM |
| Vermelho, piscando | Erro |

**Aplicativo:** o dispositivo aparece conectado em **Settings → Devices**, e as respostas aparecem no chat.

**Serial:** uma inicialização e conexão normais são assim:

```text
link.main: Muse Gadget starting
link.xvf3800: XVF3800 firmware 1.0.9; 16 kHz I2S slave, ESP32 is master
link.led: LED status ready: XVF3800 12-LED ring (I2C 0x2c)
link.voice: ready
link.ble: advertising as MuseGadget-xvf3800-XXXXXX
link.heartbeat: hb t=... setup=done wifi=up ws=up
```

`wifi=up ws=up` na mensagem periódica de status significa que tanto a conexão Wi-Fi quanto a sessão do Muse estão ativas.

### Limitações

- A validação foi feita em uma unidade: pareamento e conexão ao Wi-Fi, cores de status do anel, manter pressionado para gravar, tocar para ligar e tocar para encerrar a chamada.
- O silenciamento durante a captura, toda a faixa de volume e a reconexão após um longo período ocioso não foram verificados novamente.
- O funcionamento do AEC não é garantido, portanto as chamadas permanecem semiduplex.
- A compilação padrão não reproduz respostas faladas; o alto-falante é usado para chamadas e para o patch opcional de TTS.
- O driver captura o slot I2S esquerdo; o firmware 1.0.7 e versões posteriores transmitem o feixe ASR 0 em ambos os slots.
- O driver não reinicia o XMOS, não reescreve as rotas de saída nem salva a configuração do XMOS.

## Opcional: respostas faladas (TTS)

O firmware `main` do projeto original **não** reproduz respostas faladas. O texto do Muse é exibido no aplicativo, e o alto-falante reproduz silêncio no ritmo de leitura. As respostas faladas são um patch opcional, proposto ao projeto original no [PR #593](https://github.com/facebookincubator/muse-gadget-sdk/pull/593). Esse PR está aberto e atualmente apresenta conflitos com `main`, portanto trate-o como um complemento para uma compilação pessoal, não como parte do guia padrão.

Se você compilar um firmware com o patch de TTS (por exemplo, uma bifurcação que o inclua sobre `main`), defina as opções de TTS no `sdkconfig` da **compilação**:

```ini
CONFIG_MUSE_TTS_ENABLE=y
CONFIG_MUSE_TTS_URL="https://tts.us.assemblyai.com/v1/openai/audio/speech"
CONFIG_MUSE_TTS_MODEL="assemblyai-tts-en"
CONFIG_MUSE_TTS_VOICE="alloy"
CONFIG_MUSE_TTS_RESPONSE_FORMAT="mp3"
CONFIG_MUSE_TTS_MAX_CHARS=800
CONFIG_MUSE_TTS_TIMEOUT_MS=15000
CONFIG_MUSE_TTS_API_KEY="YOUR_ASSEMBLYAI_KEY"
```

Alternativa Groq (Orpheus, limite de entrada de 200 caracteres):

```ini
CONFIG_MUSE_TTS_URL="https://api.groq.com/openai/v1/audio/speech"
CONFIG_MUSE_TTS_MODEL="canopylabs/orpheus-v1-english"
CONFIG_MUSE_TTS_VOICE="hannah"
CONFIG_MUSE_TTS_RESPONSE_FORMAT="wav"
CONFIG_MUSE_TTS_MAX_CHARS=200
CONFIG_MUSE_TTS_API_KEY="gsk_..."
```

> **Observações:**
> - O aplicativo para celular não tem configuração de provedor de TTS; o TTS é inteiramente configurado no firmware.
> - Uma chave AssemblyAI tem 32 caracteres e não começa com `gsk_`.
> - A chave de TTS fica no `sdkconfig` da compilação, que é ignorado pelo Git. Não a inclua em um commit.
> - As opções `CONFIG_MUSE_TTS_*` não existem no `main` padrão; elas vêm do patch opcional.

## Solução de problemas

| Sintoma | O que verificar |
|---|---|
| **Nenhuma porta COM** | Use um cabo USB de **dados**; mantenha BOOT pressionado, pressione e solte RESET, solte BOOT; verifique o Gerenciador de Dispositivos / `lsusb`. |
| **Falha na compilação com ESP-IDF** | Use a **v6.0.3**. Erros sobre cabeçalhos ausentes geralmente indicam uma versão incorreta do IDF. |
| **O anel permanece apagado** | Verifique o I2C nos GPIO5/6 e a linha de registro `LED status ready: XVF3800 12-LED ring`. |
| **Sem pareamento** | Ative **Allow community devices**; use Wi-Fi de 2,4 GHz; inclua um token válido do SDK na compilação; pressione BOOT para confirmar. |
| **Mensagens falham com `send failed (8235 bytes)`** | Atualize para `main` com o PR #612 (`CONFIG_LWIP_TCP_MSS=1200`). |
| **`disconnect: server went quiet`** | Um ponto de acesso de celular ou o NAT da operadora interrompeu o fluxo. A verificação do #612 reconecta antes de uma interação, mas uma interrupção durante o envio ainda pode causar falha nessa interação. Tente novamente. |
| **`/voice/realtime` retorna 404** | As chamadas ao vivo não estão ativadas para sua VM/conta do Muse. Isso ocorre no servidor, não é uma falha do firmware. |
| **Sem som nas respostas** | Esperado em uma compilação padrão: as respostas são em texto. O alto-falante é usado para chamadas e para o patch opcional de TTS. |
| **Nenhum som** | Encaixe o conector JST do alto-falante; verifique o amplificador (`X0D31` em nível baixo está ligado), o volume e a linha de registro `XVF3800 firmware 1.0.9`. |
| **TTS silencioso** (somente em compilação com TTS) | Verifique `TTS: N chars` no registro, a chave de API e se a rede consegue acessar o servidor de TTS. |
| **Microfone silencioso** | Confirme se o XVF3800 executa a imagem I2S escravo 1.0.9. A captura usa o slot esquerdo; o firmware 1.0.7 ou posterior transmite o feixe ASR 0 em ambos. Se ainda estiver silencioso, tente o outro slot (`s_raw[2 * i + 1]`) em `voice_board_xvf3800.c`. |
| **Volume preso em 0** | Ajuste-o no aplicativo Muse. Um valor 0 salvo na NVS mantém o DAC silenciado após reinicializações. |
| **Botão não detectado** | A configuração sobreposta usa o BOOT do XIAO no GPIO0, ativo em nível baixo. Para um módulo ativo em nível alto, defina `CONFIG_HOMEHUB_BUTTON_ACTIVE_HIGH` e, se um GPIO o alimentar, `CONFIG_HOMEHUB_BUTTON_POWER_GPIO`. |

## Notas de segurança

- O token do SDK está incorporado à imagem do firmware; revogue-o e substitua-o em [gadgets.muse.ai/settings/sdk-tokens](https://gadgets.muse.ai/settings/sdk-tokens) caso ele vaze. Nunca compartilhe um diretório de compilação que o contenha.
- Nunca faça commit de `build-*/sdkconfig` ou de uma chave de API de TTS.
- O pareamento comunitário não conta com atestação do fabricante e não impede um ataque ativo de intermediário. Faça o pareamento em uma rede confiável.
- A inicialização segura e a criptografia da memória flash permanecem **desativadas**, para que você possa regravar a placa livremente. Não as ative, a menos que pretenda gravar eFuses.
- A criptografia NVS (`CONFIG_HOMEHUB_NVS_ENCRYPTION`) é recomendada e deriva sua chave automaticamente de uma chave HMAC de eFuse; decida antes de armazenar credenciais.
- Não ative `CONFIG_HOMEHUB_PAIRING_EFUSE_AUTH` a menos que tenha a inicialização segura.

## Recursos

- **Muse Gadget SDK (projeto original):** [facebookincubator/muse-gadget-sdk](https://github.com/facebookincubator/muse-gadget-sdk)
- **Guia do dispositivo XVF3800 (projeto original):** [seeed-respeaker-xvf3800.md](https://github.com/facebookincubator/muse-gadget-sdk/blob/main/esp32/devices/seeed-respeaker-xvf3800.md)
- **PR #592 — adaptação para XVF3800:** [pull/592](https://github.com/facebookincubator/muse-gadget-sdk/pull/592)
- **PR #612 — correções de MSS e verificação de atividade:** [pull/612](https://github.com/facebookincubator/muse-gadget-sdk/pull/612)
- **PR #593 — TTS opcional:** [pull/593](https://github.com/facebookincubator/muse-gadget-sdk/pull/593)
- **Primeiros passos com reSpeaker XVF3800 + XIAO:** [wiki.seeedstudio.com/respeaker_xvf3800_xiao_getting_started](https://wiki.seeedstudio.com/pt-br/respeaker_xvf3800_xiao_getting_started/)
- **Guia de firmware e DFU da XMOS:** [reSpeaker_XVF3800_USB_4MIC_ARRAY](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY)
- **Reprodução e gravação via I2S:** [wiki.seeedstudio.com/respeaker_xvf3800_xiao_i2s](https://wiki.seeedstudio.com/pt-br/respeaker_xvf3800_xiao_i2s/)
- **Lista de controles I2C:** [wiki.seeedstudio.com/respeaker_xvf_3800_i2c_list](https://wiki.seeedstudio.com/pt-br/respeaker_xvf_3800_i2c_list/)
- **API de TTS da AssemblyAI:** [Referência de TTS via HTTP da AssemblyAI](https://www.assemblyai.com/docs/tts/api-reference/http-api/create-speech-openai)
- **Conversão de texto em fala da Groq:** [Documentação de TTS da Groq](https://console.groq.com/docs/text-to-speech)
- **Tokens do Muse SDK:** [gadgets.muse.ai/settings/sdk-tokens](https://gadgets.muse.ai/settings/sdk-tokens)
- **Discord do Muse Gadgets:** [discord.gg/3bhjCkZdd6](https://discord.gg/3bhjCkZdd6)

## Suporte técnico e discussão sobre produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
