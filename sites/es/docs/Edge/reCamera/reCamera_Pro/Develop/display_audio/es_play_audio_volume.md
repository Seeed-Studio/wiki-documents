---
description: Este wiki ofrece una breve introducción sobre cómo usar el altavoz del dispositivo para reproducir audio.
title: Reproducir audio y controlar el volumen
keywords:
  - reCamera
  - reCamera Pro
  - Altavoz
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_speaker_usage
sku: 10003420
sidebar_position: 2
last_update:
  date: 12/28/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/es/recamera_pro_speaker_usage/
createdAt: '2026-07-09'
updatedAt: '2026-12-03'
---

# Uso del altavoz de reCamera Pro

- El altavoz es un modelo de 8 Ω / 1 W controlado por el amplificador de potencia de audio de clase D NS4150B integrado en la placa.
- El dispositivo proporciona una interfaz de salida para el altavoz. No es necesario configurar el amplificador de potencia por separado; el canal de reproducción de audio se puede configurar directamente mediante las herramientas ALSA de Linux.

## Consultar los dispositivos de audio

Primero, confirma que el sistema haya reconocido el dispositivo de audio:

``` bash
aplay -l
```

Ejemplo de salida:

```
**** List of PLAYBACK Hardware Devices ****
card 0: rockchiprv1126b [rockchip,rv1126b-acodec], device 0: dailink-multicodecs multicodec-0 []
  Subdevices: 1/1
  Subdevice #0: subdevice #0
```

## Ajustar el volumen

1. Comprueba el mezclador actual:

``` bash
amixer
```

2. Consulta los controles disponibles:

``` bash
amixer scontrols
```

Ejemplo de salida:

```
Simple mixer control 'Headphone',0
Simple mixer control 'Speaker',0
Simple mixer control 'ACodec ADC',0
Simple mixer control 'ACodec Digital Gain',0
```

3. Ajusta el volumen:

``` bash
amixer set 'DAC Digital' 50%
```

:::note

- Un volumen superior al 80 % provocará chasquidos.
- Ajusta el volumen según las condiciones reales para evitar sobrecargas.

:::

## Reproducir audio

Primero, copia al dispositivo el archivo de audio que deseas reproducir. Suponiendo que la ruta del archivo de audio sea `/sdcard/audio.wav3`, utiliza el siguiente comando para reproducirlo:

``` bash
aplay /sdcard/audio.wav3
```

Si tu archivo de audio está en formato MP3, conviértelo primero a formato WAV con el siguiente comando y, después, reprodúcelo como se describe arriba:

```bash
ffmpeg -i test.mp3 test.wav
```

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para satisfacer diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
