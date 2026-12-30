---
description: Conecta reCamera Pro a tu red Wi-Fi, encuentra su dirección IP de LAN y pasa de la conexión USB directa a una gestión totalmente inalámbrica.
title: Acceder al dispositivo mediante Wi-Fi
keywords:
  - reCamera
  - reCamera Pro
  - Wi-Fi
  - acceso inalámbrico
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_wifi_access
sku: 10003420
sidebar_position: 3
sidebar_label: 'Conectar mediante Wi-Fi'
last_update:
  date: 12/28/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/es/recamera_pro_wifi_access/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# Acceder al dispositivo mediante Wi-Fi

Al sacar reCamera Pro de la caja, puedes acceder a ella mediante el cable USB Type-C en `192.168.42.1`. Para que el dispositivo acceda a Internet o para gestionarlo desde cualquier lugar de tu red local, conéctalo a Wi-Fi y utiliza su dirección IP de LAN.

## 1. Conectarse a una red Wi-Fi

1. Inicia sesión en la interfaz web (consulta la [guía de inicio rápido](/es/recamera_pro_getting_started/) si aún no lo has hecho).
2. Haz clic en **Device Info** en la barra de navegación izquierda.
3. Abre **Network Settings**. reCamera Pro tiene un módulo Wi-Fi integrado: activa Wi-Fi si está desactivado y el sistema buscará redes cercanas.
4. Selecciona el SSID de tu red Wi-Fi, introduce la contraseña y conéctate.

![Diagrama de los pasos de configuración de la red inalámbrica](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/en_wifi_setting.png)

## 2. Encontrar la dirección IP de LAN del dispositivo

Una vez conectado, haz clic en el icono de información de la red conectada (el signo de exclamación a su derecha) para ver información detallada de la red, como la dirección IP asignada y la dirección MAC.

![Diagrama para ver los detalles de Wi-Fi](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/wifi_details.png)

![Detalles de la red en Device Info](https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_vq4u1biblp.png)

## 3. Cambiar al acceso inalámbrico y verificarlo

1. En un ordenador conectado a la **misma red local**, abre un navegador y accede a la IP de LAN que acabas de encontrar, por ejemplo, `http://192.168.4.200`.
2. Inicia sesión con tu contraseña de administrador: deberías acceder a la misma interfaz web que utilizaste mediante USB.
3. Abre **Real-time Preview** y haz clic en **Start** para confirmar que el vídeo también se transmite mediante Wi-Fi.

:::tip Desconecta el cable USB para un funcionamiento totalmente inalámbrico
Una vez que la interfaz web funcione mediante la IP de LAN, puedes **desconectar el cable USB Type-C** de forma segura. La conexión USB solo transporta datos: el dispositivo sigue funcionando con su propia fuente de alimentación.
:::

:::note Sigue siendo necesaria la alimentación
Desconectar el cable USB **no** elimina la necesidad de alimentación: reCamera Pro debe permanecer conectada a su fuente de alimentación de 12 V CC (u otra fuente de alimentación adecuada) para seguir funcionando.

{/* TODO(verify): confirm supported power options when the USB cable is unplugged (DC barrel only, or also PD over Type-C) and state them explicitly here. */}
:::

## Notas

- Si el ordenador y el dispositivo están en redes diferentes (por ejemplo, SSID de 2,4 GHz y 5 GHz que aíslan a los clientes, o una red de invitados), es posible que no se pueda acceder a la IP de LAN; conecta ambos a la misma red.
- La dirección Wi-Fi puede cambiar cuando el dispositivo se vuelve a conectar. Para una instalación permanente, reserva una dirección fija para la MAC del dispositivo en tu router y completa el resto de la configuración de red en [Red, hora y control de acceso](/es/recamera_pro_device_info/).
- Si se producen fallos de conexión durante este paso, consulta [Solución de problemas por síntoma](/es/recamera_pro_qa/#solución-de-problemas-por-síntoma).

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintos tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
