---
description: Saiba como implantar na reCamera Pro um sistema bilíngue de reconhecimento de fala em fluxo contínuo, executado no dispositivo e acionado pelo olhar, com visualizações de status no terminal, na web e via RTSP.
title: Ativação visual e reconhecimento de fala offline
keywords:
  - reCamera Pro
  - RV1126B
  - RKNN
  - ativação visual
  - reconhecimento de fala
  - Zipformer
  - IA de borda
image: https://files.seeedstudio.com/wiki/reCamera-Pro/Application/recamera_pro_visual_wake_stt/gpt_images.png
slug: /recamera_pro_visual_wake_stt
sku: 10003420
sidebar_position: 2
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_visual_wake_stt/
createdAt: '2026-08-24'
updatedAt: '2026-12-03'
---

# Crie um sistema de ativação visual e reconhecimento de fala offline com a reCamera Pro

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/recamera_pro_visual_wake_stt/gpt_images.png" /></div>

## Introdução

Este projeto implementa um fluxo de interação natural, executado inteiramente no dispositivo, para a reCamera Pro (RV1126B). A câmera detecta um rosto e estima a orientação da cabeça. Somente depois que uma pessoa olha continuamente para a câmera, o aplicativo ativa o microfone e inicia o reconhecimento de fala em fluxo contínuo. Em seguida, ele entra em um breve período de espera para evitar acionamentos repetidos.

Ele é adequado para assistentes de voz, quiosques de exposição e pontos de entrada de voz na borda que priorizam a privacidade. A visão computacional, a avaliação da orientação, a extração de características da fala e a inferência do Zipformer são executadas localmente. O painel web não exige serviço em nuvem, processo Node.js, CDN nem fonte externa.

O código-fonte e as versões futuras estão disponíveis no [repositório recamera_pro_face_stt no GitHub](https://github.com/yyling0101-a11y/recamera_pro_face_stt). O repositório conterá o projeto completo após o envio deste diretório.

## Recursos e fluxo de processamento

```text
GStreamer camera
  -> SCRFD face detection (RKNN)
  -> IoU tracking + PFLD 98-point landmarks (RKNN)
  -> OpenCV solvePnP head-pose estimation
  -> EMA smoothing, hysteresis, and continuous-look timer
  -> visual-wake event
  -> bilingual streaming Zipformer STT (RKNN)
```

Os estados padrão são `IDLE`, `FACE_DETECTED`, `ATTENTION_PENDING`, `LISTENING` e `COOLDOWN`. Um olhar é aceito quando o valor absoluto da guinada é de no máximo 18° e o valor absoluto da inclinação é de no máximo 13°. Manter essa orientação por 700 ms aciona `LISTENING`. A captura de áudio começa somente no estado de escuta, portanto o aplicativo não grava continuamente.

## Requisitos de hardware

- Uma reCamera Pro (RV1126B, aarch64)
- Um computador que possa acessar o dispositivo por Ethernet virtual via USB ou por uma LAN
- Um SDK funcional da reCamera Pro
- Elementos GStreamer do firmware: `appsrc`, `videoconvert`, `jpegenc` e `rtpjpegpay`
- O dispositivo de áudio PCM `ai_asr` fornecido pelo firmware

:::note
A entrada de áudio padrão é `ai_asr`: 16 kHz, S16_LE, quatro canais, com o canal 0 selecionado. Isso evita a disputa com o processo do fabricante que controla `hw:0,0`.
:::

## Obtenha o projeto

Após a publicação do projeto, clone-o no computador de desenvolvimento:

```bash
git clone https://github.com/yyling0101-a11y/recamera_pro_face_stt.git
cd recamera_pro_face_stt
```

O repositório contém modelos de visão computacional, modelos Zipformer, o painel web e o script de compilação cruzada. Não misture versões arbitrárias do RKNN Runtime: este projeto usa **RKNN 2.3.2** e tem como alvo `rv1126b`.

## Compile e implante

### 1. Configure o SDK da reCamera Pro

Por padrão, o script de compilação procura o SDK em `/home/yylin/recamera_pro/recamera-pro-sdk`. Defina esta variável se o seu estiver em outro local:

```bash
export RECAMERA_PRO_SDK=/absolute/path/to/recamera-pro-sdk
```

`scripts/build_recamera.sh` também valida `librknnrt.so`. Se o SDK ou o ambiente de execução estiver em outro local, atualize `qualified_rknnrt` no script para apontar para um ambiente de execução RKNN 2.3.2 verificado, mantendo a etapa de validação da soma de verificação.

### 2. Faça a compilação cruzada

Na raiz do projeto, execute:

```bash
bash scripts/build_recamera.sh
```

O script valida o SDK, carrega seu ambiente de compilação e cria `build-recamera/deploy/`:

```text
deploy/
├── visual_wake_app
├── models/
│   ├── scrfd_500m_640_fp16.rknn
│   ├── pfld_98_112_fp16.rknn
│   └── stt/                         # encoder, decoder, joiner, and vocabulary
└── web/dashboard.html
```

### 3. Copie o pacote de implantação para o dispositivo

Copie o **conteúdo** do diretório de implantação para um diretório na reCamera Pro. Para um dispositivo em `192.168.42.1`:

```bash
scp -r build-recamera/deploy/* root@192.168.42.1:/userdata/visual-wake/
ssh root@192.168.42.1
cd /userdata/visual-wake
chmod +x visual_wake_app
```

:::tip
Mantenha os diretórios `models/` e `web/` nos caminhos relativos mostrados. O aplicativo usa esses caminhos relativos padrão para carregar seus recursos.
:::

## Execute o aplicativo

Execute o aplicativo a partir do diretório de implantação:

```bash
./visual_wake_app
```

Durante a operação normal, eventos relevantes aparecem no terminal:

```text
VISUAL_WAKE track=1
STT_RESULT 打开灯
```

### Opções de inicialização

Use o comando a seguir para ver todas as opções compatíveis com o executável no dispositivo:

```bash
./visual_wake_app --help
```

As opções podem ser combinadas. Por exemplo, este comando verifica apenas o fluxo de processamento visual e desativa os serviços de rede:

```bash
./visual_wake_app --no-stt --no-rtsp --no-web --debug
```

#### Câmera e ativação visual

| Opção | Padrão | Descrição |
| --- | --- | --- |
| `--detector FILE` | `models/scrfd_500m_640_fp16.rknn` | Caminho para o modelo RKNN SCRFD de detecção facial. |
| `--landmark FILE` | `models/pfld_98_112_fp16.rknn` | Caminho para o modelo RKNN PFLD de 98 pontos de referência. |
| `--camera DEVICE` | `/dev/video13` | Dispositivo de câmera lido pelo GStreamer. |
| `--width N` | `1920` | Largura solicitada para a captura da câmera. |
| `--height N` | `1080` | Altura solicitada para a captura da câmera. |
| `--fps N` | `30` | Taxa de quadros solicitada para a câmera; a taxa de processamento depende do tempo de inferência. |
| `--attention-dropout-ms N` | `250` | Período de tolerância, em milissegundos, para uma breve orientação inválida após o início da atenção. Defina `0` para desativá-lo. |
| `--no-stt` | STT ativado | Não iniciar o reconhecimento de fala; testar apenas a máquina de estados da ativação visual. |

#### Reconhecimento de fala e detecção de fim de fala

| Opção | Padrão | Descrição |
| --- | --- | --- |
| `--stt-encoder FILE` | `models/stt/encoder-epoch-99-avg-1-rv1126b.rknn` | Caminho do modelo codificador Zipformer. |
| `--stt-decoder FILE` | `models/stt/decoder-epoch-99-avg-1-rv1126b.rknn` | Caminho do modelo decodificador Zipformer. |
| `--stt-joiner FILE` | `models/stt/joiner-epoch-99-avg-1-rv1126b.rknn` | Caminho do modelo de junção Zipformer. |
| `--stt-vocab FILE` | `models/stt/vocab.txt` | Caminho do vocabulário. Ele deve corresponder ao conjunto de modelos selecionado. |
| `--audio-device NAME` | `ai_asr` | Nome do dispositivo de áudio ALSA/`arecord`. |
| `--audio-channels N` | `4` | Número total de canais no PCM de entrada. |
| `--audio-channel N` | `0` | Canal a ser usado; defina `-1` para calcular a média de todos os canais. |
| `--stt-chunk-ms N` | `160` | Duração de cada trecho de áudio enviado ao STT, em milissegundos. |
| `--speech-rms-threshold F` | `0.006` | Limiar RMS que detecta o início da fala; aumente-o em ambientes mais ruidosos. |
| `--stt-min-speech-ms N` | `160` | Duração mínima de fala aceita em uma sessão de reconhecimento, em milissegundos. |
| `--stt-end-silence-ms N` | `2500` | Duração do silêncio que encerra o reconhecimento após o início da fala, em milissegundos. |
| `--stt-start-timeout-ms N` | `4000` | Tempo limite caso a fala não comece após a ativação visual, em milissegundos. |
| `--stt-max-ms N` | `30000` | Duração máxima de uma sessão de escuta/reconhecimento, em milissegundos. |

#### Exibição RTSP, web e no terminal

| Opção | Padrão | Descrição |
| --- | --- | --- |
| `--no-rtsp` | RTSP ativado | Desativa o fluxo RTSP anotado com caixas faciais, pontos de referência e orientação. |
| `--rtsp-port PORT` | `8554` | Porta do servidor RTSP. |
| `--rtsp-mount PATH` | `/visual-wake` | Caminho de montagem RTSP; por exemplo, `/demo` resulta em `rtsp://DEVICE_IP:8554/demo`. |
| `--rtsp-width N` | `960` | Largura da saída RTSP. |
| `--rtsp-height N` | `540` | Altura da saída RTSP. |
| `--rtsp-fps N` | `15` | Taxa de quadros declarada da saída RTSP; a taxa real depende da capacidade de processamento da inferência. |
| `--no-web` | Serviço web ativado | Desativa o painel HTTP e WebSocket. |
| `--web-port PORT` | `8080` | Porta para o painel web e o endpoint de integridade. |
| `--web-page PATH` | `web/dashboard.html` | Caminho para uma página de painel personalizada. |
| `--dashboard` | Desativado | Exibe um painel no terminal interativo local. Não pode ser combinado com `--debug`. |
| `--debug` | Desativado | Exibe registros de inicialização, orientação por quadro, nível de áudio, RTSP, contrato de tensores e desempenho do STT. Não pode ser combinado com `--dashboard`. |

## Duas maneiras de monitorar o sistema

### Painel do terminal

Use `--dashboard` em um terminal interativo:

```bash
./visual_wake_app --dashboard
```

O terminal deve ter pelo menos 80×18 caracteres. O painel esquerdo mostra o status do STT, o texto parcial e os resultados finais; o painel direito mostra a contagem de rostos, o status de orientação para a câmera, os ângulos de orientação, o status do cliente RTSP e a latência da visão computacional. Pressione `Ctrl-C` para restaurar o terminal normal. `--dashboard` não pode ser combinado com `--debug`.

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/recamera_pro_visual_wake_stt/dashboard.png" /></div>

### Painel web

Por padrão, o aplicativo inicia um serviço HTTP/WebSocket em todas as interfaces de rede. Abra este endereço em um computador ou celular:

```text
http://DEVICE_IP:8080/
```

Para uma conexão de rede virtual via USB, por exemplo:

```text
http://192.168.42.1:8080/
```

A página se conecta automaticamente a `ws://DEVICE_IP:8080/ws` e se reconecta após interrupções. Ela mostra transcrições parciais e finais, estado visual, contagem de rostos, guinada/inclinação/rolagem, status RTSP e um gráfico de latência. O endpoint de integridade é `http://DEVICE_IP:8080/health`. Use `--web-port 8081` para outra porta ou `--web-page PATH` para uma página personalizada.

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/recamera_pro_visual_wake_stt/web.png" /></div>

## Visualize o fluxo de vídeo anotado

Por padrão, o aplicativo inicia um servidor RTSP:

```text
rtsp://DEVICE_IP:8554/visual-wake
```

No computador host, use:

```bash
ffplay -rtsp_transport tcp rtsp://192.168.42.1:8554/visual-wake
```

A sobreposição mostra caixas faciais, todos os 98 pontos de referência, os valores brutos de guinada/inclinação, `facing=YES/NO` e o estado atual. Verde significa que a orientação está dentro dos limiares de entrada, laranja significa que ela é válida, mas está fora dos limiares, e vermelho significa que a orientação é inválida.

## Ajustes

O posicionamento da câmera, as características da lente e o ruído do ambiente afetam a experiência. Faça os ajustes nesta ordem:

1. Use `--debug` para observar a guinada/inclinação enquanto olha para a câmera e, em seguida, ajuste os limiares de entrada.
2. Ajuste `--attention-dropout-ms` para breves oclusões; use `0` para desativar o período de tolerância.
3. Observe o RMS do áudio no ambiente de destino e ajuste `--speech-rms-threshold`.
4. Use `--stt-end-silence-ms`, `--stt-start-timeout-ms` e `--stt-max-ms` para equilibrar a rapidez de resposta e o suporte a comandos mais longos.

O controlador usa suavização EMA e histerese de entrada e saída. Uma única pose inválida nunca ativa a escuta e não interrompe imediatamente um temporizador de atenção ativo, enquanto a perda do rastreamento facial redefine o estado imediatamente.

## Solução de problemas

| Problema | Causa provável | Solução |
| --- | --- | --- |
| A compilação não encontra o OpenCV ou o RKNN | O ambiente do SDK está ausente ou o runtime é incompatível | Verifique `RECAMERA_PRO_SDK`, carregue o `env.sh` do SDK e use o RKNN 2.3.2. |
| Os arquivos de modelo não são encontrados | A estrutura de implantação não foi preservada | Confirme se `models/` e `web/dashboard.html` existem no diretório de execução. |
| A ativação visual nunca é acionada | Câmera incorreta, limites rigorosos ou rosto pequeno | Use `--debug` e a sobreposição RTSP para verificar `/dev/video13`, os pontos de referência e os ângulos de guinada e inclinação. |
| O STT informa um erro de áudio | `ai_asr` está indisponível ou seu formato é diferente | No dispositivo, teste `arecord -D ai_asr -f S16_LE -r 16000 -c 4 -d 5 /tmp/test.wav`. |
| A página da web está indisponível | A porta está inacessível ou o serviço web foi desativado | Não use `--no-web`; teste `http://DEVICE_IP:8080/health`. |
| Não é possível reproduzir o RTSP | Problema de rede, porta ou plugin do GStreamer | Use a reprodução via TCP e verifique os elementos do GStreamer necessários no firmware. |

## Suporte técnico e discussão sobre produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diferentes níveis de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
