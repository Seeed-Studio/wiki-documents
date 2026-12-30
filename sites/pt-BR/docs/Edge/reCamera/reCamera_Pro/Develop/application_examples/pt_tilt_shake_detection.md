---
description: Este artigo explica como usar o giroscópio integrado ICM-42670-P da reCamera Pro para coletar dados de velocidade angular, implementar a detecção de inclinação e agitação do dispositivo e reproduzir avisos de voz pelo alto-falante quando acionados.
title: Detecção de inclinação e agitação
keywords:
  - reCamera
  - reCamera Pro
  - IMU
  - Giroscópio
  - ICM-42670-P
  - Detecção de inclinação
  - Detecção de agitação
  - ALSA
  - aplay
image: https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_PRO_IMU_Detect/reCamera_PRO-IMU-Detect.gif
slug: /recamera_pro_imu_tilt_shake_detection
sku: 10003420
sidebar_position: 1
last_update:
  date: 12/28/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_imu_tilt_shake_detection/
createdAt: '2026-07-16'
updatedAt: '2026-12-03'
---

# Usando a IMU integrada da reCamera Pro para detectar inclinação e agitação

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_PRO_IMU_Detect/reCamera_PRO-IMU-Detect.gif" /></div>

## Introdução

Este artigo explica como usar a unidade de medição inercial (IMU) de seis eixos integrada à reCamera Pro — o giroscópio ICM-42670-P — para implementar a detecção de inclinação e agitação do dispositivo. Quando o dispositivo for inclinado ou agitado, o sistema reproduzirá os avisos de voz correspondentes pelo alto-falante integrado. Neste tutorial, você aprenderá a ler os dados brutos do giroscópio pelo driver IIO do Linux, reproduzir sons de aviso usando o driver de áudio ALSA e, por fim, integrar um programa completo de detecção e alerta.

## Preparação do hardware
- uma reCamera Pro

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
    <strong><span><font color={'FFFFFF'} size={"4"}> Compre agora 🖱️</font></span></strong>
   </a>
  </div></td>
 </tr>
</table>
</div>



## Princípio de funcionamento

Ao coletar dados brutos de velocidade angular do giroscópio integrado (ICM-42670-P), o sistema determina se o dispositivo foi inclinado ou agitado. A implementação atual usa uma avaliação simples baseada em limites, que pode ser otimizada posteriormente de acordo com os requisitos reais.

### Detecção de agitação

Quando o valor absoluto dos dados de velocidade angular em qualquer eixo excede um limite predefinido, uma agitação é detectada.

### Detecção de inclinação

Quando o valor absoluto dos dados de velocidade angular em qualquer eixo excede um limite predefinido, uma inclinação é detectada.

## Aquisição de dados do giroscópio integrado

O ambiente Linux da reCamera Pro usa o driver IIO (E/S industrial), que disponibiliza os dados e a configuração do sensor pela interface sysfs, permitindo que aplicativos no espaço do usuário os acessem. O caminho dos dados do sensor é:

```
/sys/bus/iio/devices/iio:device1
```

Os arquivos de dados brutos do giroscópio estão disponíveis nesse diretório, conforme mostrado na imagem abaixo:

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_PRO_IMU_Detect/reCamera_PRO_imu_dir.png" /></div>

Para obter os dados brutos do giroscópio, basta ler o arquivo correspondente. Por exemplo, para obter os dados do eixo X do giroscópio, leia o arquivo `in_anglvel_x_raw`:

```bash
cat /sys/bus/iio/devices/iio:device1/in_anglvel_x_raw
```

O resultado da execução é mostrado abaixo:

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_PRO_IMU_Detect/reCamera_PRO_imu_data.png" /></div>

## Usando o alto-falante integrado

O alto-falante integrado da reCamera Pro é controlado pelo driver ALSA padrão do Linux. Você pode visualizar os dispositivos de placa de som atuais com o seguinte comando:

```bash
aplay -l
```

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_PRO_IMU_Detect/reCamera_PRO_aplay_l.png" /></div>

Use o seguinte comando para reproduzir um arquivo de áudio:

```bash
aplay test.wav
```

:::note
`aplay` é um reprodutor PCM do ALSA. Ele só pode reproduzir dados no formato PCM/WAV e não consegue decodificar MP3. Você pode usar o seguinte comando para converter MP3 para o formato WAV:

```bash
ffmpeg -i test.mp3 test.wav
```
:::

## Código básico de implementação

Agora que entendemos como ler os dados brutos do giroscópio e reproduzir áudio, vamos escrever o código para implementar todas as funcionalidades.

### Aquisição de dados do giroscópio

Abaixo está um exemplo mínimo de função que demonstra como coletar dados do eixo X do giroscópio. Você pode ampliar essa função para obter dados de outros eixos.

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

### Reprodução de áudio

Quando uma inclinação ou agitação do dispositivo for detectada, será necessário reproduzir um aviso de voz correspondente. O código a seguir demonstra como reproduzir áudio usando Python:

```python
#!/usr/bin/env python3

import subprocess

AUDIO = "test.wav"

subprocess.run([
    "aplay",
    AUDIO
])
```

### Código final de implementação

- Quando o dispositivo for agitado, ele reproduzirá **"Aviso: Não agite o dispositivo"**.
- Quando o dispositivo for inclinado, ele reproduzirá **"Aviso: O equipamento tombou. Verifique imediatamente o estado do equipamento para evitar acidentes"**.

O código correspondente pode ser baixado em [reCamera_PRO_IMU_Detect](https://drive.google.com/drive/folders/1-3RTc0urrzMJVWGHqnLKwSMuZavLV9O0?usp=drive_link).

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_PRO_IMU_Detect/reCamera_PRO_CODE.png" /></div>

## Implantação do código

As etapas a seguir descrevem como implantar o código na reCamera Pro e executá-lo:

1. Envie a pasta inteira para a reCamera Pro via SSH:

```bash
scp -r ./icm42670_project root@deviceIP:/userdata
```

2. Execute o programa principal:

```bash
./main.py
```

:::note
1. O programa realizará uma calibração na primeira execução. Certifique-se de que o dispositivo esteja posicionado de forma estável antes de executar `main.py`. Se for necessário recalibrar (a duração padrão da calibração é de 3 segundos), execute:

```bash
./main.py --force-calib
```

2. Consulte a ajuda sobre o uso do código:

```bash
./main.py --help
```
:::

## Solução de problemas

- **Não é possível ler os dados do giroscópio**: Verifique se o caminho `/sys/bus/iio/devices/iio:device1` existe e se o arquivo `in_anglvel_x_raw` pode ser lido. Se o caminho não existir, o driver IIO pode não estar carregado; verifique os módulos do kernel.
- **Falha na reprodução de áudio**: Confirme se o arquivo de áudio está no formato WAV e se o comando `aplay` está disponível. Se o alto-falante estiver sem som, verifique as configurações de volume do ALSA.
- **Falha na calibração**: Certifique-se de que o dispositivo esteja imóvel e nivelado durante a calibração. Se o tempo de calibração for insuficiente, use `--force-calib` para recalibrar.


## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a melhor possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>