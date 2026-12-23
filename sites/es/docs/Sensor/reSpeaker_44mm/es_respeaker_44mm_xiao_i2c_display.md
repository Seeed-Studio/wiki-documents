---
description: Controla una pantalla OLED SSD1306 de 128x64 desde el XIAO ESP32-S3 Plus en el reSpeaker XVF3800 de 44 mm mediante I2C por software de U8g2 en los contactos libres D13 y D3, sin alterar el bus del XVF3800 en D4/D5.
title: Pantalla OLED I2C para reSpeaker XVF3800 de 44 mm con XIAO ESP32-S3 Plus
keywords:
  - reSpeaker 44mm
  - XIAO ESP32-S3 Plus
  - pantalla I2C
  - SSD1306
  - U8g2
  - xvf3800
image: https://files.seeedstudio.com/wiki/reSpeaker_44mm/respeaker_44mm_case.png
slug: /respeaker_44mm_xiao_i2c_display
sku: 100066841,100065276
last_update:
  date: 11/25/2026
  author: Kasun Thushara
createdAt: '2026-11-25'
updatedAt: '2026-11-25'
url: https://wiki.seeedstudio.com/es/respeaker_44mm_xiao_i2c_display/
---
# Pantalla OLED I2C para reSpeaker XVF3800 de 44 mm con XIAO ESP32-S3 Plus

Este sketch controla una pantalla OLED SSD1306 de 128×64 desde el XIAO ESP32-S3 Plus y muestra **¡HOLA!** en ella. La pantalla está conectada a los contactos libres **D13** y **D3**, y U8g2 se comunica con ella mediante un controlador I2C por software (manipulación directa de bits), por lo que el bus I2C que el XIAO comparte con el XVF3800 en D4/D5 no se altera. Úsalo para comprobar el cableado de la pantalla y la biblioteca U8g2 antes de añadir información de estado a un sketch de audio más amplio.

<div class="video-container">
  <iframe width="800" height="400"
          src="https://www.youtube.com/embed/HLTmz5p59SM"
          title="reSpeaker XVF3800 44mm XIAO I2C OLED Display"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen>
  </iframe>
</div>

{/* TODO: replace the href="#" value with the Seeed Studio product page URL once it is published. */}

<p style={{textAlign: 'center'}}>
  <img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/respeaker_44mm_pcb_xiao.png" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={300} height="auto" />
</p>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="#" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
    </a>
</div>

## Requisitos previos

- Arduino IDE con el paquete de placas ESP32 instalado. Consulta [Preparación del software](https://wiki.seeedstudio.com/es/respeaker_44mm_xiao_getting_started/#preparación-del-software).
- La biblioteca **U8g2** de oliver instalada desde **Sketch > Include Library > Manage Libraries**.
- Un módulo OLED I2C SSD1306 de 128×64, con la dirección `0x3C` por defecto.
- Cuatro cables puente para 3V3, GND, SDA y SCL.
- Selecciona **XIAO_ESP32S3_Plus** como placa y el número de puerto correspondiente.

:::note
Este sketch no se comunica con el XVF3800, por lo que funciona cualquier imagen de firmware; la imagen I2S es adecuada. D4/D5 transportan el bus I2C al XVF3800 y D12 transporta su señal de interrupción, por lo que la pantalla utiliza los contactos libres D13/D3.
:::

## Cableado

| Pin OLED | Contacto XIAO | GPIO ESP32-S3 |
|----------|----------|---------------|
| `VCC` | `3V3` | — |
| `GND` | `GND` | — |
| `SDA` | `D13` | GPIO40 |
| `SCL` | `D3` | GPIO4 |

Mantén cortos los cables puente. El controlador I2C por software conmuta las líneas desde la CPU, por lo que los cables largos o sueltos suelen ser la causa de que la pantalla quede en blanco o muestre contenido ilegible.



## Sketch de Arduino

```c
#include <U8g2lib.h>

#define SDA_PIN D13
#define SCL_PIN D3

U8G2_SSD1306_128X64_NONAME_F_SW_I2C u8g2(
  U8G2_R0,
  SCL_PIN,
  SDA_PIN,
  U8X8_PIN_NONE
);

void setup() {
  u8g2.setI2CAddress(0x3C << 1);
  u8g2.begin();

  u8g2.clearBuffer();
  u8g2.setFont(u8g2_font_ncenB14_tr);
  u8g2.drawStr(10, 30, "HELLO!");
  u8g2.sendBuffer();
}

void loop() {
}
```

## Resultado esperado

La pantalla OLED se enciende y muestra **¡HOLA!** en la mitad superior del panel:

```text
HELLO!
```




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
