---
description: Este artículo explica cómo utilizar el giroscopio integrado ICM-42670-P de reCamera Pro para recopilar datos de velocidad angular, implementar la detección de inclinación y sacudidas del dispositivo y reproducir advertencias de voz a través del altavoz cuando se activen.
title: Detección de inclinación y sacudidas
keywords:
  - reCamera
  - reCamera Pro
  - IMU
  - Giroscopio
  - ICM-42670-P
  - Detección de inclinación
  - Detección de sacudidas
  - ALSA
  - aplay
image: https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_PRO_IMU_Detect/reCamera_PRO-IMU-Detect.gif
slug: /recamera_pro_imu_tilt_shake_detection
sku: 10003420
sidebar_position: 1
last_update:
  date: 12/28/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/es/recamera_pro_imu_tilt_shake_detection/
createdAt: '2026-07-16'
updatedAt: '2026-12-03'
---

# Uso de la IMU integrada de reCamera Pro para detectar inclinaciones y sacudidas

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_PRO_IMU_Detect/reCamera_PRO-IMU-Detect.gif" /></div>

## Introducción

Este artículo explica cómo utilizar la unidad de medición inercial (IMU) de seis ejes integrada en reCamera Pro —el giroscopio ICM-42670-P— para implementar la detección de inclinaciones y sacudidas del dispositivo. Cuando el dispositivo se incline o se sacuda, el sistema reproducirá las advertencias de voz correspondientes a través del altavoz integrado. En este tutorial aprenderás a leer los datos sin procesar del giroscopio mediante el controlador IIO de Linux, reproducir sonidos de advertencia con el controlador de audio ALSA y, finalmente, integrar un programa completo de detección y alerta.

## Preparación del hardware
- una reCamera Pro

<div align="center">
<table align="center">
 <tr>
  <th>reCamera Pro</th>
 </tr>
 <tr>
  <td><div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/g/a/gallery_img_1_1.png" style={{width:300, height:'auto'}}/></div></td>
 </tr>
 <tr>
  <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
   <a class="get_one_now_item" href="https://www.seeedstudio.com/reCamera-Pro-2GB.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}> Compra ahora 🖱️</font></span></strong>
   </a>
  </div></td>
 </tr>
</table>
</div>



## Principio de funcionamiento

Mediante la recopilación de datos de velocidad angular sin procesar del giroscopio integrado (ICM-42670-P), el sistema determina si el dispositivo se ha inclinado o sacudido. La implementación actual utiliza una evaluación sencilla basada en umbrales, que puede optimizarse posteriormente según los requisitos reales.

### Detección de sacudidas

Cuando el valor absoluto de los datos de velocidad angular de cualquier eje supera un umbral preestablecido, se determina que se ha producido una sacudida.

### Detección de inclinación

Cuando el valor absoluto de los datos de velocidad angular de cualquier eje supera un umbral preestablecido, se determina que se ha producido una inclinación.

## Adquisición de datos del giroscopio integrado

El entorno Linux de reCamera Pro utiliza el controlador IIO (entrada/salida industrial), que expone los datos y la configuración del sensor a través de la interfaz sysfs, lo que permite acceder a ellos desde aplicaciones del espacio de usuario. La ruta de los datos del sensor es:

```
/sys/bus/iio/devices/iio:device1
```

Los archivos de datos sin procesar del giroscopio están disponibles en este directorio, como se muestra en la siguiente imagen:

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_PRO_IMU_Detect/reCamera_PRO_imu_dir.png" /></div>

Para obtener los datos sin procesar del giroscopio, basta con leer el archivo correspondiente. Por ejemplo, para obtener los datos del eje X del giroscopio, lee el archivo `in_anglvel_x_raw`:

```bash
cat /sys/bus/iio/devices/iio:device1/in_anglvel_x_raw
```

El resultado de la ejecución se muestra a continuación:

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_PRO_IMU_Detect/reCamera_PRO_imu_data.png" /></div>

## Uso del altavoz integrado

El altavoz integrado de reCamera Pro se controla mediante el controlador ALSA estándar de Linux. Puedes consultar los dispositivos de tarjeta de sonido actuales con el siguiente comando:

```bash
aplay -l
```

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_PRO_IMU_Detect/reCamera_PRO_aplay_l.png" /></div>

Utiliza el siguiente comando para reproducir un archivo de audio:

```bash
aplay test.wav
```

:::note
`aplay` es un reproductor PCM de ALSA. Solo puede reproducir datos en formato PCM/WAV y no puede decodificar MP3. Puedes utilizar el siguiente comando para convertir MP3 al formato WAV:

```bash
ffmpeg -i test.mp3 test.wav
```
:::

## Código de implementación básica

Ahora que sabemos cómo leer los datos sin procesar del giroscopio y reproducir audio, escribamos el código para implementar toda la funcionalidad.

### Adquisición de datos del giroscopio

A continuación se muestra un ejemplo mínimo de una función que recopila datos del eje X del giroscopio. Puedes ampliar esta función para obtener datos de otros ejes.

```python
#!/usr/bin/env python3

DEVICE = "/sys/bus/iio/devices/iio:device1"

with open(f"{DEVICE}/in_anglvel_scale", "r") as f:
    scale = float(f.read().strip())

with open(f"{DEVICE}/in_anglvel_x_raw", "r") as f:
    raw = int(f.read().strip())

gyro_x = raw * scale

print(f"Gyroscope X: {gyro_x:.6f} rad/s")
```

### Reproducción de audio

Cuando el dispositivo detecta una inclinación o sacudida, debe reproducirse la advertencia de voz correspondiente. El siguiente código muestra cómo reproducir audio con Python:

```python
#!/usr/bin/env python3

import subprocess

AUDIO = "test.wav"

subprocess.run([
    "aplay",
    AUDIO
])
```

### Código de implementación final

- Cuando se sacuda el dispositivo, se reproducirá **"Advertencia: No sacuda el dispositivo"**.
- Cuando se incline el dispositivo, se reproducirá **"Advertencia: El equipo se ha volcado. Compruebe inmediatamente el estado del equipo para evitar accidentes"**.

El código correspondiente se puede descargar desde [reCamera_PRO_IMU_Detect](https://drive.google.com/drive/folders/1-3RTc0urrzMJVWGHqnLKwSMuZavLV9O0?usp=drive_link).

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_PRO_IMU_Detect/reCamera_PRO_CODE.png" /></div>

## Despliegue del código

Los siguientes pasos describen cómo desplegar el código en reCamera Pro y ejecutarlo:

1. Sube la carpeta completa a reCamera Pro mediante SSH:

```bash
scp -r ./icm42670_project root@deviceIP:/userdata
```

2. Ejecuta el programa principal:

```bash
./main.py
```

:::note
1. El programa realizará una calibración en la primera ejecución. Asegúrate de que el dispositivo esté colocado de forma estable antes de ejecutar `main.py`. Si es necesario volver a calibrarlo (la duración predeterminada de la calibración es de 3 segundos), ejecuta:

```bash
./main.py --force-calib
```

2. Consulta la ayuda de uso del código:

```bash
./main.py --help
```
:::

## Solución de problemas

- **No se pueden leer los datos del giroscopio**: Comprueba que la ruta `/sys/bus/iio/devices/iio:device1` exista y que el archivo `in_anglvel_x_raw` se pueda leer. Si la ruta no existe, es posible que el controlador IIO no esté cargado; comprueba los módulos del núcleo.
- **Falla la reproducción de audio**: Confirma que el archivo de audio esté en formato WAV y que el comando `aplay` esté disponible. Si el altavoz no emite sonido, comprueba la configuración de volumen de ALSA.
- **Falla la calibración**: Asegúrate de que el dispositivo esté inmóvil y nivelado durante la calibración. Si el tiempo de calibración es insuficiente, utiliza `--force-calib` para volver a calibrarlo.


## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diferentes tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>