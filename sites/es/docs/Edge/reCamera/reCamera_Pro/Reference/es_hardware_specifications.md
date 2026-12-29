---
description: Esta guía presenta los recursos de hardware y las interfaces del dispositivo.
title: Especificaciones de hardware de reCamera Pro
keywords:
  - reCamera
  - reCamera Pro
  - IA en el borde
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_hardware_specifications
sku: 10003420
sidebar_position: 1
sidebar_label: 'Especificaciones de hardware y distribución de pines'
last_update:
  date: 12/28/2026
  author: Sizhao zhou
createdAt: '2026-06-01'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/es/recamera_pro_hardware_specifications/
---

# Especificaciones de hardware
| Parámetro | Especificación |
| --- | --- |
| Procesador | RV1126B |
| CPU | Cortex-A53 de cuatro núcleos a 1,2 GHz |
| NPU | 3 TOPS, admite cálculos mixtos INT8/INT16 |
| Memoria | LPDDR4 de 2 GB / 4 GB |
| Almacenamiento | eMMC de 16 GB, ranura para tarjeta SD (máx. 512 GB) |
| Cámara | SC850SL (4K a 30 FPS) |
| IMU | Sensor IMU de 6 ejes (ICM-42670-P) (acelerómetro de 3 ejes + giroscopio de 3 ejes) |
| Salida de audio | Altavoz de 8 ohmios con potencia nominal de 1 W |
| Entrada de audio | 2 micrófonos de electreto |
| Alimentación | Admite gestión de carga y descarga de batería de litio de 7,4 V, entrada de CC (12 V~24 V, conector cilíndrico 5525), alimentación PoE |
| Red y conectividad inalámbrica | Wi-Fi 5.2, Bluetooth 5.2, Ethernet de 1000 Mbps |
| Interfaces | Tipo C con todas las funciones (OTG), UART de depuración, CAN ×2, MIPI DSI de 22 pines, GPIO ×2 |
| Temperatura de funcionamiento | -20 °C ~ 50 °C |

# Diagrama de interfaces de hardware

## Vista posterior
![Diagrama de interfaces de hardware](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/base_board_pin.png)
![Conector de expansión](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera-PRO_Expansion_CON.jpg)
![UART de depuración](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera-PRO_Debug_Uart.jpg)

## Vista lateral
![Vista lateral](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera-PRO_Side.png)


## Vista frontal
![Vista frontal](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera-PRO_Front_cover.png)

## Preguntas y respuestas

### P1: ¿Cuál es el rango de temperatura de funcionamiento de reCamera Pro?

La reCamera Pro está diseñada para funcionar a temperaturas de **-20 °C a 50 °C**, por lo que puede instalarse en espacios interiores sin calefacción, recintos exteriores protegidos y la mayoría de los entornos industriales dentro de ese rango. Para su uso en exteriores, instala el dispositivo en una carcasa resistente a la intemperie y evita que la luz solar directa caliente la carcasa por encima del límite especificado; también debe evitarse la condensación durante cambios bruscos de temperatura.

### P2: ¿Cómo exporto los registros cuando algo falla?

El método recomendado es usar la interfaz web: abre **Terminal → System Log** y descarga los archivos de registro justo después de que ocurra el problema. Consulta [Recopilar registros para soporte](/es/recamera_pro_qa/#recopilar-registros-para-soporte) para conocer el procedimiento completo.

Si prefieres usar SSH, sustituye `<device-ip>` por la dirección IP de tu dispositivo:

```bash
# Pack device logs (falls back to /var/log + dmesg if /userdata/log is absent)
ssh root@<device-ip> 'tar czf /tmp/recamera-pro-logs.tar.gz /var/log /userdata/log 2>/dev/null; dmesg > /tmp/recamera-pro-dmesg.log'

# Pull the archives back to your host
scp root@<device-ip>:/tmp/recamera-pro-logs.tar.gz .
scp root@<device-ip>:/tmp/recamera-pro-dmesg.log .
```

Envía por correo electrónico los archivos de registro, una breve descripción del problema (qué hiciste / qué ocurrió / qué esperabas), el modelo de hardware y la versión del firmware a **techsupport@seeed.io**.

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diversas formas de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos múltiples canales de comunicación para satisfacer diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>