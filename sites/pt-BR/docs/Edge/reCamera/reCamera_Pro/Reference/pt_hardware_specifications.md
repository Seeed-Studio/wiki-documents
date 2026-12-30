---
description: Este guia apresenta os recursos de hardware e as interfaces do dispositivo.
title: Especificações de hardware da reCamera Pro
keywords:
  - reCamera
  - reCamera Pro
  - IA na borda
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_hardware_specifications
sku: 10003420
sidebar_position: 1
sidebar_label: 'Especificações de hardware e pinagem'
last_update:
  date: 12/28/2026
  author: Sizhao zhou
createdAt: '2026-06-01'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_hardware_specifications/
---

# Especificações de hardware
| Parâmetro | Especificação |
| --- | --- |
| Processador | RV1126B |
| CPU | Cortex-A53 de quatro núcleos a 1,2 GHz |
| NPU | 3 TOPS, compatível com computação mista INT8/INT16 |
| Memória | LPDDR4 de 2 GB / 4 GB |
| Armazenamento | eMMC de 16 GB, slot para cartão SD (máx. 512 GB) |
| Câmera | SC850SL (4K a 30 FPS) |
| IMU | Sensor IMU de 6 eixos (ICM-42670-P) (acelerômetro de 3 eixos + giroscópio de 3 eixos) |
| Saída de áudio | Alto-falante de 8 ohms com potência nominal de 1 W |
| Entrada de áudio | Microfone de eletreto x2 |
| Alimentação | Compatível com gerenciamento de carga e descarga de bateria de lítio de 7,4 V, entrada CC (12 V~24 V, conector cilíndrico 5525), alimentação PoE |
| Rede e conectividade sem fio | Wi-Fi 5.2, Bluetooth 5.2, Ethernet de 1000 Mbps |
| Interfaces | Tipo C com todas as funções (OTG), UART de depuração, CAN ×2, MIPI DSI de 22 pinos, GPIO ×2 |
| Temperatura de operação | -20°C ~ 50°C |

# Diagrama das interfaces de hardware

## vista traseira
![Diagrama das interfaces de hardware](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/base_board_pin.png)
![Conector de expansão](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera-PRO_Expansion_CON.jpg)
![UART de depuração](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera-PRO_Debug_Uart.jpg)

## vista lateral
![Vista lateral](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera-PRO_Side.png)


## vista frontal
![Vista frontal](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera-PRO_Front_cover.png)

## Perguntas e respostas

### P1: Qual é a faixa de temperatura de operação da reCamera Pro?

A reCamera Pro é especificada para uma temperatura de operação de **-20°C a 50°C**, portanto pode ser instalada em ambientes internos sem aquecimento, gabinetes externos protegidos e na maioria dos ambientes industriais dentro dessa faixa. Para uso externo, instale o dispositivo em um gabinete resistente às intempéries e evite que a luz solar direta aqueça o gabinete além do limite especificado; também deve ser evitada a condensação durante mudanças rápidas de temperatura.

### P2: Como exportar os registros quando ocorre algum problema?

O método recomendado é usar a interface web: abra **Terminal → System Log** e baixe os arquivos de registro logo após a ocorrência do problema — consulte [Coletar registros para o suporte](/pt-br/recamera_pro_qa/#coletar-registros-para-o-suporte) para ver o procedimento completo.

Se preferir usar SSH, substitua `<device-ip>` pelo endereço IP do dispositivo:

```bash
# Pack device logs (falls back to /var/log + dmesg if /userdata/log is absent)
ssh root@<device-ip> 'tar czf /tmp/recamera-pro-logs.tar.gz /var/log /userdata/log 2>/dev/null; dmesg > /tmp/recamera-pro-dmesg.log'

# Pull the archives back to your host
scp root@<device-ip>:/tmp/recamera-pro-logs.tar.gz .
scp root@<device-ip>:/tmp/recamera-pro-dmesg.log .
```

Envie os arquivos compactados de registro, uma breve descrição do problema (o que você fez / o que aconteceu / o que esperava), o modelo do hardware e a versão do firmware para **techsupport@seeed.io**.

## Suporte técnico e discussão sobre produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diversas formas de suporte e garantir que sua experiência com nossos produtos seja a melhor possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>