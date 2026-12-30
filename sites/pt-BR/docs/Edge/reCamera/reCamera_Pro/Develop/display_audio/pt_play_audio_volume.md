---
description: Esta wiki apresenta uma breve introdução sobre como usar o alto-falante do dispositivo para reproduzir áudio.
title: Reproduzir áudio e controlar o volume
keywords:
  - reCamera
  - reCamera Pro
  - Alto-falante
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_speaker_usage
sku: 10003420
sidebar_position: 2
last_update:
  date: 12/28/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_speaker_usage/
createdAt: '2026-07-09'
updatedAt: '2026-12-03'
---

# Uso do alto-falante da reCamera Pro

- O alto-falante é um modelo de 8 Ω / 1 W acionado pelo amplificador de potência de áudio classe D NS4150B integrado à placa.
- O dispositivo oferece uma interface de saída para alto-falante. Não é necessário configurar o amplificador de potência separadamente; o canal de reprodução de áudio pode ser configurado diretamente por meio das ferramentas ALSA do Linux.

## Consultar dispositivos de áudio

Primeiro, confirme se o sistema reconheceu o dispositivo de áudio:

``` bash
aplay -l
```

Exemplo de saída:

```
**** List of PLAYBACK Hardware Devices ****
card 0: rockchiprv1126b [rockchip,rv1126b-acodec], device 0: dailink-multicodecs multicodec-0 []
  Subdevices: 1/1
  Subdevice #0: subdevice #0
```

## Ajustar o volume

1. Verifique o mixer atual:

``` bash
amixer
```

2. Veja os itens de controle compatíveis:

``` bash
amixer scontrols
```

Exemplo de saída:

```
Simple mixer control 'Headphone',0
Simple mixer control 'Speaker',0
Simple mixer control 'ACodec ADC',0
Simple mixer control 'ACodec Digital Gain',0
```

3. Defina o volume:

``` bash
amixer set 'DAC Digital' 50%
```

:::note

- Um volume acima de 80% causará estalos.
- Ajuste o volume de acordo com as condições de uso para evitar sobrecarga.

:::

## Reproduzir áudio

Primeiro, copie para o dispositivo o arquivo de áudio que deseja reproduzir. Supondo que o caminho do arquivo de áudio seja `/sdcard/audio.wav3`, use o seguinte comando para reproduzi-lo:

``` bash
aplay /sdcard/audio.wav3
```

Se o arquivo de áudio estiver no formato MP3, primeiro converta-o para o formato WAV usando o comando abaixo e, em seguida, reproduza-o conforme descrito acima:

```bash
ffmpeg -i test.mp3 test.wav
```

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
