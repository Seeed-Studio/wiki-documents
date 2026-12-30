---
description: Este wiki ofrece una breve introducción sobre cómo conectar una pantalla MIPI al dispositivo.
title: Conectar una pantalla MIPI-DSI
keywords:
  - reCamera
  - reCamera Pro
  - Pantalla MIPI-DSI
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_mipi_dsi_screen_usage
sku: 10003420
sidebar_position: 1
last_update:
  date: 12/28/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/es/recamera_pro_mipi_dsi_screen_usage/
createdAt: '2026-07-09'
updatedAt: '2026-12-03'
---

# Uso de la interfaz MIPI DSI en reCamera Pro

En la parte posterior del dispositivo hay una interfaz MIPI DSI para conectar pantallas MIPI.

## Conectar la pantalla MIPI

Abre la cubierta posterior de la placa base y localiza la interfaz ***MIPI DSI de 22 pines***, como se muestra a continuación.

:::note
¡Apaga el dispositivo antes de conectar la pantalla MIPI!
:::

![BASE_BOARD_PIN](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/base_board_pin.png)

Localiza el extremo TCON del cable de la pantalla MIPI e insértalo hacia dentro como se muestra en la siguiente imagen:
![CONNECT_MIPI_SCREEN](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/MIPI-DSI-ton-duan.jpg)

## Encendido

Después de conectar la pantalla MIPI, enciende el dispositivo y la imagen de la cámara en tiempo real se mostrará en la pantalla MIPI.
![SHOW_GIF](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/MIPI_DSI_SHOW_CAMERA.gif)

:::note
La pantalla requiere una fuente de alimentación independiente; el dispositivo no proporciona una salida de alimentación dedicada para ella.
:::

El enlace a la pantalla es el siguiente：
<table align="center">
  <tbody>
    <tr>
      <th>Raspberry Pi Touch Display 2</th>
    </tr>
    <tr>
      <td>
        <div style={{ textAlign: "center" }}>
          <img
            src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/0/104990902_1.jpg"
            alt="Raspberry Pi Touch Display 2"
            style={{
              width: "auto",
              height: "auto",
              objectFit: "contain",
            }}
          />
        </div>
      </td>
    </tr>
    <tr>
      <td>
        <div
          className="get_one_now_container"
          style={{ textAlign: "center" }}
        >
          <a
            className="get_one_now_item"
            href="https://www.seeedstudio.com/Raspberry-Pi-Touch-Display-2-p-6255.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            <strong>
              <span style={{ color: "#FFFFFF", fontSize: "16px" }}>
                Cómpralo ahora 🖱️
              </span>
            </strong>
          </a>
        </div>
      </td>
    </tr>
  </tbody>
</table>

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
