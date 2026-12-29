---
description: Desenvolva pipelines de captura de câmera, captura e reprodução de áudio, inferência RKNN e transmissão RTSP em seus próprios aplicativos reCamera Pro.
title: Desenvolvimento com câmera, áudio e inferência
keywords:
  - reCamera
  - reCamera Pro
  - RV1126B
  - GStreamer
  - RKNN
  - ALSA
  - RTSP
  - IA na borda
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_media_dev
sku: 10003420
sidebar_position: 4
sidebar_label: 'Trabalhe com câmera, áudio e inferência'
last_update:
  date: '2026-12-28'
  author: yylin
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_media_dev/
createdAt: '2026-09-21'
updatedAt: '2026-12-22'
---

# Desenvolvimento com câmera, áudio e inferência

Esta página aborda os componentes básicos de um aplicativo nativo para reCamera Pro: captura de câmera com GStreamer, captura e reprodução de áudio com ALSA, inferência RKNN e saída de vídeo RTSP. Todas as informações aqui são provenientes de projetos funcionais executados no dispositivo — a maioria dos exemplos vem do aplicativo [Ativação visual e reconhecimento de fala offline](/pt-br/recamera_pro_visual_wake_stt/).

Para configuração do ambiente e implantação, consulte [SDK e aplicativo mínimo](/pt-br/recamera_pro_sdk_setup/).

## Pipeline de referência

Um aplicativo completo de IA executado no dispositivo encadeia as etapas abaixo. Este é o pipeline real do projeto Visual Wake:

```text
GStreamer camera
  -> SCRFD face detection (RKNN)
  -> IoU tracking + PFLD 98-point landmarks (RKNN)
  -> OpenCV solvePnP head-pose estimation
  -> EMA smoothing, hysteresis, and continuous-look timer
  -> visual-wake event
  -> bilingual streaming Zipformer STT (RKNN)
```

O ponto principal para seu próprio aplicativo: os quadros da câmera passam pelo GStreamer, cada quadro (ou uma cópia reduzida) é enviado a um ou mais modelos RKNN, e a lógica do aplicativo consome as saídas dos modelos. A captura de áudio começa somente quando a lógica do aplicativo a solicita — o aplicativo não grava continuamente.

## Captura de câmera

- Dispositivo de câmera: `/dev/video13`, lido pelo GStreamer (`v4l2src`)
- Formato de captura padrão: `1920x1080` a até 30 fps; a taxa real de processamento depende do tempo de inferência
- Elementos GStreamer do firmware usados por projetos funcionais: `appsrc`, `videoconvert`, `jpegenc`, `rtpjpegpay`

Capture quadros em seu aplicativo por meio de um pipeline GStreamer e, em seguida, execute exatamente o pré-processamento exigido pelo seu modelo.

:::warning
Não envie os bytes NV12 da câmera diretamente a um modelo RGB ou BGR. O pipeline ou aplicativo deve realizar a conversão de NV12 para RGB/BGR e a normalização exigidas pelo modelo; uma ordem de cores ou normalização incompatível produz cores e resultados de inferência incorretos.
:::

## Captura e reprodução de áudio

### Entrada de microfone

O firmware fornece um dispositivo de áudio PCM dedicado para aplicativos:

- Nome do dispositivo: `ai_asr` — 16 kHz, S16_LE, quatro canais; normalmente o canal 0 é selecionado
- O uso de `ai_asr` evita a disputa com o processo do fabricante que controla `hw:0,0`

Grave um clipe de teste diretamente no dispositivo para verificar o caminho de entrada de áudio:

```bash
arecord -D ai_asr -f S16_LE -r 16000 -c 4 -d 5 /tmp/test.wav
```

### Saída do alto-falante

O alto-falante integrado é controlado pela interface ALSA padrão do Linux. Reproduza um arquivo WAV com:

```bash
aplay test.wav
```

`aplay` é um reprodutor PCM do ALSA: ele só pode reproduzir dados PCM/WAV e não consegue decodificar MP3. Se necessário, converta primeiro:

```bash
ffmpeg -i test.mp3 test.wav
```

O controle de volume e a listagem de dispositivos (`aplay -l`, `amixer`) são descritos em [Reproduzir áudio e controlar o volume](/pt-br/recamera_pro_speaker_usage/).

{/* TODO(verify): document how the vendor audio service coexists with user applications — which processes hold hw:0,0, how to release audio/camera resources safely, and how to restore vendor services after stopping them */}

## Inferência RKNN

- Use a **API C do RKNN Runtime** para aplicativos nativos em C/C++; `rknn-toolkit-lite2` não é usado neste fluxo de trabalho
- Versão do kit de ferramentas e do ambiente de execução: **RKNN-Toolkit2 2.3.2 / RKNN Runtime 2.3.2**, alvo `rv1126b`
- Vincule o aplicativo a um RKNN Runtime compatível com a placa e use o ambiente de execução já instalado no dispositivo — seu aplicativo não deve substituí-lo
- Uma conversão de modelo bem-sucedida não garante uma inferência correta: compare a saída numérica do RKNN com a do modelo ONNX de origem e mantenha o pré-processamento explícito

A conversão de modelos a partir de ONNX (incluindo quantização FP16 e INT8 com imagens de calibração) é abordada em [Usar a habilidade (SDK Python)](/pt-br/recamera_pro_python_sdk_skill/) e na seção de implantação de modelos desta wiki.

## Saída de vídeo RTSP

Os aplicativos podem publicar um fluxo de vídeo com anotações via RTSP para monitoramento remoto. O projeto Visual Wake executa um servidor RTSP com estes padrões:

| Item | Padrão |
| --- | --- |
| Porta | `8554` |
| Caminho de montagem | `/visual-wake` |
| Resolução de saída | `960x540` |
| Taxa de quadros declarada | 15 fps (a taxa real depende da capacidade de processamento de inferência) |

Reproduza o fluxo em um computador host usando transporte TCP:

```bash
ffplay -rtsp_transport tcp rtsp://192.168.42.1:8554/visual-wake
```

O firmware original também fornece seu próprio fluxo RTSP para o pipeline configurado na WebUI — consulte a documentação de RTSP na seção Crie seu próprio aplicativo.

{/* TODO(verify): document whether a user application's RTSP server can run at the same time as the stock firmware's RTSP service, and which ports each uses by default */}

## Recursos de monitoramento e depuração

Aplicativos funcionais disponibilizam seu status por vários canais; adote os que forem adequados ao seu projeto:

- **Eventos no terminal** — imprima eventos relevantes para ação (por exemplo, `VISUAL_WAKE track=1`, `STT_RESULT ...`) na saída padrão
- **Registros de depuração** — registros de inicialização, pose por quadro, nível de áudio, RTSP e desempenho de inferência ativados pela opção `--debug`
- **Painel web** — um serviço HTTP/WebSocket (porta padrão `8080`, endpoint de integridade `/health`) sem dependência da nuvem
- **Painel no terminal** — uma visualização interativa no terminal (mínimo de 80×18 caracteres)

## Solução rápida de problemas

| Problema | Causa provável | Solução |
| --- | --- | --- |
| Nenhum quadro da câmera | Dispositivo de vídeo incorreto | Verifique se `/dev/video13` existe e não está sendo usado por outro processo |
| Cores incorretas ou detecções ruins | Incompatibilidade na conversão de NV12 para RGB/BGR ou na normalização | Verifique novamente os requisitos do modelo; torne o pré-processamento explícito |
| Falha na captura de áudio | `ai_asr` indisponível ou formato diferente | Execute no dispositivo o comando de teste `arecord` acima |
| Não é possível reproduzir RTSP | Problema de rede, porta ou plugin GStreamer | Use a reprodução via TCP e verifique os elementos GStreamer necessários no firmware |

Para problemas gerais do dispositivo, consulte [Solução de problemas](/pt-br/recamera_pro_qa/#solucionar-problemas-por-sintoma).

## Suporte técnico e discussão sobre produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diversas formas de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
