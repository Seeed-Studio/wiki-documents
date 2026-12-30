---
description: Accede a la línea de comandos de reCamera Pro mediante la terminal de la interfaz web, SSH o la consola serie DEBUG UART, y descubre cuándo usar cada una.
title: Terminal, SSH y UART de depuración
keywords:
  - reCamera
  - reCamera Pro
  - terminal
  - SSH
  - UART
  - depuración
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_terminal
sku: 10003420
sidebar_position: 2
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/es/recamera_pro_terminal/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# Terminal, SSH y UART de depuración

reCamera Pro ofrece tres formas de acceder a una línea de comandos, cada una útil en distintas situaciones:

| Método | Requiere red | Cuándo usarlo |
| --- | --- | --- |
| Consola de terminal de la interfaz web | Sí | Comprobaciones rápidas desde un navegador, sin herramientas adicionales |
| SSH | Sí | Scripts, transferencia de archivos y sesiones de desarrollo prolongadas |
| Consola serie DEBUG UART | No | El dispositivo no arranca, la red está mal configurada o necesitas registros de arranque |

## Consola de terminal de la interfaz web

La consola de terminal te permite iniciar sesión directamente en la terminal del sistema de reCamera Pro desde la interfaz web, sin una herramienta SSH adicional.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_2dvKqObUbo.png" />

Inicia sesión con la siguiente cuenta predeterminada:

```bash
Username: root
Password: recamera
```

La misma página de la interfaz web también ofrece una vista de registros del sistema para inspeccionarlos en tiempo real, filtrarlos y descargarlos; consulta [Recopilar registros](/es/recamera_pro_qa/#recopilar-registros-para-soporte).

## SSH

Cuando se puede acceder al dispositivo a través de la red, SSH es el método de acceso más cómodo para el desarrollo: admite la transferencia de archivos (`scp`), el reenvío de puertos y las sesiones de larga duración. Desde un ordenador en la misma red (dirección predeterminada de Ethernet virtual por USB: `192.168.42.1`):

```bash
ssh root@192.168.42.1
```

{/* TODO(verify): confirm the SSH default credentials on stock Buildroot firmware (whether root login uses the same password as the WebUI terminal console) and whether SSH is enabled out of the box */}

## Consola serie DEBUG UART

DEBUG UART está dedicado a la depuración. Funciona sin ninguna configuración de red y muestra la salida durante el arranque, por lo que permite recuperar el dispositivo cuando no arranca o se desconoce su dirección IP.

La velocidad en baudios del puerto serie de depuración es **1500000**, y la especificación de la interfaz de hardware es MX1.25. La secuencia de pines se muestra a continuación.

![DEBUG_UART_PIN](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/DEBUG_UART_PIN.jpg)

### Conectar DEBUG UART

1. Prepara un conversor de USB a serie. Conecta el TX del conversor al pin RX del dispositivo y el RX del conversor al pin TX del dispositivo. Recuerda conectar también GND.
2. Enciende el dispositivo y verás la información de depuración del dispositivo en el conversor.

![DEBUG_UART_SHOW](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/DEBUG_UART_SHOW.png)

:::note
Configura tu herramienta serie con una velocidad de 1500000 baudios. Una velocidad incorrecta produce una salida ilegible.
:::

{/* TODO(verify): confirm the DEBUG UART console login account on stock firmware and whether it accepts the same root credentials as the WebUI terminal */}

## Páginas relacionadas

- [Uso de UART](/es/recamera_pro_uart_usage/) — el segundo puerto serie de la interfaz de expansión, utilizado para la activación desde la interfaz web y la salida de inferencia de IA
- [Recopilar registros](/es/recamera_pro_qa/#recopilar-registros-para-soporte) — recopila registros para la resolución de problemas y el soporte

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diversas formas de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para satisfacer diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
