---
description: XIAO CH32X035 con PlatformIO
title: XIAO CH32X035 con PlatformIO
sidebar_label: XIAO CH32X035 con PlatformIO
keywords:
  - XIAO CH32X035
  - PlatformIO
  - Arduino
  - TinyUF2
  - Pantalla redonda
  - PCF8563
  - microSD
image: https://files.seeedstudio.com/wiki/seeed_logo/logo_2023.png
slug: /xiao_ch32x035_platformio
last_update:
  date: 12/02/2026
  author: Seraphina
createdAt: '2026-12-10'
url: https://wiki.seeedstudio.com/es/xiao_ch32x035_platformio/
updatedAt: '2026-12-10'
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# XIAO CH32X035 con PlatformIO

## Introducción a PlatformIO

PlatformIO es una plataforma de desarrollo de sistemas embebidos compatible con numerosas placas de desarrollo que permite añadir configuraciones de placa personalizadas. Con el framework Arduino, puedes reutilizar sketches de Arduino existentes y añadir a tu proyecto las bibliotecas que necesitan.

Esta guía muestra cómo configurar PlatformIO para XIAO CH32X035 y, después, compilar, cargar y ejecutar los ejemplos.

## Primeros pasos con PlatformIO

### Preparación del hardware

Usa XIAO CH32X035 para el ejemplo Blink. Añade la pantalla redonda y una tarjeta microSD con formato FAT32 para el proyecto del reloj.

<div class="table-center">
  <table align="center">
    <tr>
      <th>Seeed Studio XIAO CH32X035</th>
      <th>Pantalla redonda para XIAO</th>
      <th>Tarjeta microSD de 32 GB</th>
    </tr>
    <tr>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-card.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:180, maxWidth:'100%', height:'auto'}}/></div></td>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/round_display_for_xiao/rounddisplay.jpg" alt="Round Display for XIAO" style={{width:250, height:'auto'}}/></div></td>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/platformio/pio-01-microsd-tool-kit.png" alt="Seeed Studio 32 GB Micro SD Card Tool Kit" style={{width:250, height:'auto'}}/></div></td>
    </tr>
    <tr>
      <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
        </a>
      </div></td>
      <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-Round-Display-for-XIAO-p-5638.html" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
        </a>
      </div></td>
      <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/Micro-SD-Card-Tool-Kit-p-5772.html" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
        </a>
      </div></td>
    </tr>
  </table>
</div>

### Descargar VS Code

Descarga e instala la versión de VS Code para tu sistema operativo. [Descargar VS Code](https://code.visualstudio.com/download)

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/platformio/pio-02-vscode-download.png" alt="VS Code download options" style={{width:800, height:'auto'}}/></div>

### Instalar la extensión PlatformIO

Abre **Extensions** en VS Code, busca **PlatformIO IDE** y haz clic en **Install**. Reinicia VS Code después de la instalación.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/platformio/pio-03-platformio-extension.png" alt="PlatformIO IDE in the VS Code Extensions view" style={{width:800, height:'auto'}}/></div>

### Instalar el paquete de plataforma platform-seeedboards

La serie Seeed Studio XIAO utiliza una plataforma PlatformIO personalizada. Instala Git y, después, abre **PlatformIO > Quick Access > Miscellaneous > PlatformIO Core CLI** para instalar el paquete de plataforma.

- Para una instalación nueva, ejecuta el siguiente comando.

```shell
pio pkg install -g -p "https://github.com/Seeed-Studio/platform-seeedboards.git"
```

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/platformio/pio-04-install-seeed-platform.png" alt="Install the Seeed platform package in the PlatformIO terminal" style={{width:800, height:'auto'}}/></div>

- Si la plataforma Seeed ya está instalada, usa el comando correspondiente a tu sistema operativo para actualizarla.

```shell
# for Windows (PlatformIO Core CLI)
cmd /c "pio pkg uninstall -g -p SeeedStudio && pio pkg install -g -p https://github.com/Seeed-Studio/platform-seeedboards.git"

# for macOS/Linux
pio pkg uninstall -g -p "SeeedStudio" && pio pkg install -g -p "SeeedStudio=https://github.com/Seeed-Studio/platform-seeedboards.git" --force
```

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/platformio/pio-05-reinstall-seeed-platform-windows.png" alt="Reinstalling the Seeed platform package in the Windows PlatformIO Core CLI" style={{width:800, height:'auto'}}/></div>

:::tip

Si utilizas un proyecto PlatformIO existente, actualiza `platformio.ini` con la configuración siguiente.

```ini
[env:seeed-xiao-ch32x035]
platform = https://github.com/Seeed-Studio/platform-seeedboards.git
framework = arduino
board = seeed-xiao-ch32x035
```

:::

### Crear un proyecto nuevo

1. Abre la extensión PlatformIO y selecciona **Create New Project**.

   <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/platformio/pio-06-new-project-entry.png" alt="Create New Project in PlatformIO" style={{width:800, height:'auto'}}/></div>

2. Establece el nombre y la ubicación del proyecto. Selecciona **Seeed Studio XIAO CH32X035** como placa y **Arduino** como framework.

   <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/platformio/pio-07-xiao-ch32x035-project-wizard.png" alt="PlatformIO Project Wizard with the XIAO CH32X035 board and Arduino framework selected" style={{width:800, height:'auto'}}/></div>

3. Cuando VS Code te pida abrir el espacio de trabajo, haz clic en **OK**.

   <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/platformio/pio-08-project-creation-confirmation.png" alt="PlatformIO confirmation dialog after creating a project" style={{width:800, height:'auto'}}/></div>

4. Abre la carpeta del proyecto. Si conservaste la ubicación predeterminada, busca en los siguientes directorios.

- Ruta predeterminada de Windows

```text
C:\Users\your_name\Documents\PlatformIO\Projects
```

- Ruta predeterminada de macOS / Linux

```text
~/Documents/PlatformIO/Projects
```

{/* Insert the CH32X035 project tree screenshot here. */}

### Añadir el programa Blink

Este proyecto utiliza el framework Arduino. Los dos archivos con los que trabajarás son:

- `platformio.ini` selecciona la plataforma de desarrollo, la placa y el framework.
- `src/main.cpp` contiene el código para hacer parpadear el LED integrado.

Abre `src/main.cpp` y añade el programa siguiente. El pin `PA4` controla el LED verde de usuario. Un nivel bajo lo enciende.

<details>
<summary>main.cpp</summary>

```cpp
#include <Arduino.h>

constexpr auto userLed = PA4;

void setup() {
    pinMode(userLed, OUTPUT);
    Serial.begin(9600);
}

void loop() {
    digitalWrite(userLed, LOW);
    delay(500);

    digitalWrite(userLed, HIGH);
    delay(500);
}
```

</details>

### Compilar y cargar el programa

Para la primera carga, entra manualmente en el modo de carga UF2.

- Desconecta el cable USB-C y, después, mantén pulsado **R (RESET)** mientras vuelves a conectar el cable USB-C para encender la placa.
- Si la placa está encendida y ejecuta un sketch compatible con esta función, mantén pulsado **R** durante unos 2 segundos.

Suelta **R** cuando aparezca la unidad `XIAO035BOOT` y, después, elige uno de los métodos siguientes.

<Tabs>
  <TabItem value="toolbar" label="Barra de herramientas de VS Code" default>

**Paso 1.** Haz clic en **Build** (✓) en la barra de herramientas de PlatformIO.

**Paso 2.** Cuando la compilación indique `SUCCESS`, haz clic en **Upload** (→).

{/* Insert the toolbar Build and Upload screenshot here. */}

  </TabItem>
  <TabItem value="cli" label="Línea de comandos">

**Paso 1.** Abre **PlatformIO Core CLI** en la carpeta del proyecto y compila el proyecto.

```shell
pio run
```

**Paso 2.** Carga el firmware.

```shell
pio run -t upload
```

{/* Insert the CH32X035 CLI upload screenshot here. */}

  </TabItem>
</Tabs>

Ambos métodos muestran `Upload complete! Board is restarting.` cuando se ha escrito el firmware.

:::tip

**Entrada automática en el modo de carga UF2**

Cuando haces clic en **Upload**, PlatformIO puede usar el puerto serie USB para poner la placa automáticamente en modo de carga UF2 si se cumple la condición siguiente.

- **Cuándo funciona la entrada automática.** Para que PlatformIO entre automáticamente en modo UF2 durante una carga, el sketch que se ejecuta actualmente en la placa debe llamar a `Serial.begin(...)`. Cierra el monitor serie antes de hacer clic en **Upload**.
- **Cuándo entrar manualmente.** Para la primera carga, o si el sketch en ejecución no cumple estas condiciones, sigue los pasos anteriores con el botón R para entrar manualmente en modo UF2. Cuando aparezca `XIAO035BOOT`, haz clic en **Upload**.

:::

### Observar el resultado

Después de que la placa se reinicie, el LED verde debería encenderse durante medio segundo y apagarse durante medio segundo repetidamente. La captura de la terminal siguiente muestra una carga completada mediante USB CDC y TinyUF2.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/platformio/pio-09-blink-uf2-upload-success.png" alt="The PlatformIO Upload task detects USB CDC, writes the UF2 firmware and reports success" style={{width:800, height:'auto'}}/></div>

{/* Insert the GIF of the blinking XIAO CH32X035 onboard LED here. */}

## Crear un reloj analógico con la pantalla redonda para XIAO

Este ejemplo utiliza XIAO CH32X035 y la pantalla redonda para XIAO para crear un reloj analógico. El reloj lee el reloj de tiempo real de la placa de la pantalla y escribe un archivo en la tarjeta microSD cada vez que se inicia. Tras una escritura correcta, el nombre del archivo aparece en la parte inferior de la esfera.

### Conectar el hardware

1. Desconecta el cable USB. Inserta XIAO CH32X035 en el zócalo de la parte posterior de la pantalla redonda para XIAO, con el puerto USB-C orientado hacia la abertura.
2. Inserta una tarjeta microSD formateada en FAT32 y vuelve a conectar el cable USB.

### Abrir y cargar el proyecto del reloj

1. Descarga y descomprime el proyecto. En VS Code, abre la carpeta que contiene `platformio.ini`.

   <a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/platformio/xiao-ch32x035-round-display-watch.zip" download>Descargar el archivo ZIP del proyecto del reloj analógico</a>

2. Haz clic en **Build** y luego en **Upload**. Si la placa no puede entrar automáticamente en modo UF2, sigue los pasos manuales de la sección de parpadeo.
3. Abre **PlatformIO > Project Tasks > General > Monitor**. Si se te solicita, selecciona el puerto serie USB de la XIAO CH32X035. El monitor funciona a 115200 baudios. Los registros muestran el archivo de inicio y la hora leída del RTC.

   ```text
   +TF:BOOT=PASS,FILE=BOOT001.TXT,RTC=PCF8563
   +FACE:17:15:39,RTC=PCF8563,UPDATE=DOT,MS=2,SEQ=2
   ```

4. Observa el resultado. La aguja de las horas, la aguja de los minutos y el punto exterior de los segundos muestran la hora del RTC. **TF SAVED** significa que el archivo de inicio se escribió correctamente y `BOOT001.TXT` es el nombre del archivo. En el siguiente inicio, el programa utiliza el siguiente número disponible.

   <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/platformio/pio-10-round-display-watch.gif" alt="XIAO CH32X035 driving an analog watch on the Round Display" style={{width:640, height:'auto'}}/></div>

### Cómo funciona el proyecto del reloj

- `face_time()` lee la hora del RTC.
- `watchface_draw()` dibuja la esfera y puede volver a dibujar solo el área que ha cambiado.
- `update_boot_record()` escribe un archivo en la tarjeta microSD al iniciar. El proyecto incluye FatFs, una biblioteca de sistema de archivos FAT para sistemas embebidos que permite acceder a los archivos de la tarjeta.

<details>
<summary>src/main.cpp</summary>

```cpp
#include "fatfs/ff.h"
#include "fatfs/diskio.h"
#include <Arduino.h>
#include <stdio.h>
#include <string.h>
#include <math.h>
#include "SPI.h"
#include "xiao_round_display.h"

#define FW_NAME       "round-display-partial"

/* SPI taps on this platform: 48 MHz PCLK / 2..256 -> 24/12/6/3/1.5/750k/375k.
 * 375 kHz for LCD bring-up and the SD identification phase (the SD spec
 * caps it at 400 kHz), 12 MHz for pixel data. */
#define LCD_INIT_HZ   375000U
#define LCD_DATA_HZ   12000000U

/* GC9A01 registers used outside the init table (commands, not data). */
#define GC9A01_CASET  0x2A
#define GC9A01_RASET  0x2B
#define GC9A01_RAMWR  0x2C

/* ---------------------------------------------------------------- console */

/* USB CDC (core stack): D6/D7 are backlight/touch-IRQ on the shield, so
 * the hardware USART must not be used while the shield is attached. */
static void print_line(const char *s)
{
    Serial.println(s);
}

/* ------------------------------------------------- TF card (raw SPI1) ---- */

/* TF slot pins as raw GPIOA/B bits (shield mapping, see file header). */

#define TF_CS_BIT     2U    /* PA2, D2, card select, active LOW */
#define LCD_CS_BIT    1U    /* PA1, D1, kept HIGH so the LCD stays off the bus */
#define LCD_DC_BIT    3U    /* PA3, D3, driven LOW */
#define BL_BIT        10U   /* PB10, D6, backlight, driven LOW */

#define ACMD41_TIMEOUT_MS 1000U
#define XFER_TIMEOUT_MS   5U     /* per-flag guard in tf_xfer */

#define TF_CS_HIGH()  (GPIOA->BSHR = (uint32_t)(1U << TF_CS_BIT))
#define TF_CS_LOW()   (GPIOA->BSHR = (uint32_t)(1U << (16U + TF_CS_BIT)))

/* SD command numbers and CRCs that must be valid during identification. */
#define SD_CMD0       0x00       /* GO_IDLE_STATE, CRC 0x95 */
#define SD_CMD8       0x08       /* SEND_IF_COND, CRC 0x87, arg 0x000001AA */
#define SD_CMD55      0x37       /* APP_CMD */
#define SD_ACMD41     0x29       /* SD_SEND_OP_COND, arg HCS (bit30) */
#define SD_CMD58      0x3A       /* READ_OCR */
#define SD_CRC_CMD0   0x95
#define SD_CRC_CMD8   0x87
#define SD_CMD_BYTE(cmd) (uint8_t)(0x40U | (cmd))

/* The openwch core SPI library is dead on this silicon (bench verdict,
 * same failure class as the Wire I2C case), so the card is driven by
 * direct register writes only. Pin mux for the shield's SPI1 slot, no
 * library calls: PA5 SCK / PA7 MOSI = 0xB (AF push-pull 50 MHz), PA6
 * MISO = 0x4 (floating input), PA1/PA2/PA3 = 0x3 (output PP); PB10
 * backlight = 0x3 in CFGHR. */
static void tf_pins_init_raw(void)
{
    RCC->APB2PCENR |= RCC_APB2Periph_GPIOA | RCC_APB2Periph_GPIOB
                    | RCC_APB2Periph_AFIO;

    uint32_t m = (0xFU << (4U * 1)) | (0xFU << (4U * 2)) | (0xFU << (4U * 3))
               | (0xFU << (4U * 5)) | (0xFU << (4U * 6)) | (0xFU << (4U * 7));
    GPIOA->CFGLR = (GPIOA->CFGLR & ~m)
                 | (0x3U << (4U * 1))    /* PA1 LCD_CS: output PP */
                 | (0x3U << (4U * 2))    /* PA2 TF CS:  output PP */
                 | (0x3U << (4U * 3))    /* PA3 DC:     output PP */
                 | (0xBU << (4U * 5))    /* PA5 SCK:    AF PP 50 MHz */
                 | (0x4U << (4U * 6))    /* PA6 MISO:   floating input */
                 | (0xBU << (4U * 7));   /* PA7 MOSI:   AF PP 50 MHz */

    GPIOB->CFGHR = (GPIOB->CFGHR & ~(0xFU << (4U * 2)))
                 | (0x3U << (4U * 2));   /* PB10 BL: output PP, driven LOW */

    TF_CS_HIGH();
    GPIOA->BSHR = (1U << LCD_CS_BIT) | (1U << (16U + LCD_DC_BIT));
    GPIOB->BSHR = (1U << (16U + BL_BIT));      /* backlight off */
}

/* SPI1 master, mode 0, SSM+SSI (CS by GPIO), BR=110 -> 48 MHz PCLK2/128 =
 * 375 kHz (SD identification cap 400 kHz), 8-bit MSB-first; SPE last. */
static void tf_spi1_init_raw(void)
{
    RCC->APB2PCENR |= RCC_APB2Periph_SPI1;

    SPI1->CTLR1 = 0;                    /* SPE off while reconfiguring */
    SPI1->CTLR1 = SPI_CTLR1_MSTR | SPI_CTLR1_SSM | SPI_CTLR1_SSI
                | SPI_CTLR1_BR_1 | SPI_CTLR1_BR_2;
    SPI1->CTLR1 |= SPI_CTLR1_SPE;
}

/* One full-duplex byte, 5 ms timeout per flag wait. Returns 0xFF on timeout
 * - same value as an idle MISO, so the g_xfer_timeouts counter is what
 * tells a stuck peripheral flag apart from a silent card. */
static uint32_t g_xfer_timeouts;

static uint8_t tf_xfer(uint8_t d)
{
    uint32_t t0 = millis();

    while (!(SPI1->STATR & SPI_STATR_TXE)) {
        if (millis() - t0 > XFER_TIMEOUT_MS) {
            g_xfer_timeouts++;
            return 0xFF;
        }
    }
    SPI1->DATAR = d;
    while (!(SPI1->STATR & SPI_STATR_RXNE)) {
        if (millis() - t0 > XFER_TIMEOUT_MS) {
            g_xfer_timeouts++;
            return 0xFF;
        }
    }
    return (uint8_t)SPI1->DATAR;
}

/* One command frame, returns the R1 byte; the caller reads any trailing
 * bytes separately. arg is big-endian on the wire. */
static uint8_t tf_cmd(uint8_t cmd, uint32_t arg, uint8_t crc)
{
    tf_xfer(SD_CMD_BYTE(cmd));
    tf_xfer((uint8_t)(arg >> 24));
    tf_xfer((uint8_t)(arg >> 16));
    tf_xfer((uint8_t)(arg >> 8));
    tf_xfer((uint8_t)arg);
    tf_xfer(crc);

    /* Ncr: the card may stall up to 8 bytes before R1; keep clocking and
     * look for a start bit (bit7 clear). All-0xFF = nothing drove the
     * bus (no card), a stuck 0x00 = card busy/shorted. */
    for (uint8_t n = 0; n < 16; n++) {
        uint8_t r = tf_xfer(0xFF);
        if (r != 0xFFU) {
            return r;
        }
    }
    return 0xFF;
}

/* Extra clocks between commands (Nec) while CS stays low. */
static void tf_nec(void)
{
    (void)tf_xfer(0xFF);
}

/* FatFs uses the same SPI1 and chip-select wiring as the card probe. */
static bool sd_ready;
static bool sd_block_addressing;

static bool wait_card_byte(uint8_t expected, uint32_t timeout_ms)
{
    const uint32_t start = millis();
    do {
        if (tf_xfer(0xFF) == expected) {
            return true;
        }
    } while (millis() - start < timeout_ms);
    return false;
}

static void release_card()
{
    TF_CS_HIGH();
    tf_nec();
}

static bool init_card()
{
    tf_pins_init_raw();
    tf_spi1_init_raw();
    TF_CS_HIGH();
    for (uint8_t i = 0; i < 10; ++i) {
        tf_nec();
    }
    TF_CS_LOW();
    bool idle = false;
    for (uint8_t attempt = 0; attempt < 5 && !idle; ++attempt) {
        idle = tf_cmd(SD_CMD0, 0, SD_CRC_CMD0) == 1;
        tf_nec();
    }
    if (!idle || tf_cmd(SD_CMD8, 0x1AA, SD_CRC_CMD8) != 1) {
        return false;
    }
    uint8_t reply[4];
    for (uint8_t &byte : reply) {
        byte = tf_xfer(0xFF);
    }
    if (reply[2] != 1 || reply[3] != 0xAA) {
        return false;
    }
    tf_nec();

    const uint32_t start = millis();
    uint8_t response;
    do {
        if (tf_cmd(SD_CMD55, 0, 1) > 1) {
            return false;
        }
        tf_nec();
        response = tf_cmd(SD_ACMD41, 0x40000000, 1);
        tf_nec();
        if (response > 1 || millis() - start > ACMD41_TIMEOUT_MS) {
            return false;
        }
        if (response == 1) {
            delay(10);
        }
    } while (response != 0);
    if (tf_cmd(SD_CMD58, 0, 1) != 0) {
        return false;
    }
    for (uint8_t &byte : reply) {
        byte = tf_xfer(0xFF);
    }
    sd_block_addressing = (reply[0] & 0x40) != 0;
    tf_nec();
    return (reply[0] & 0x80) &&
           (sd_block_addressing || tf_cmd(16, 512, 1) == 0);
}

extern "C" DSTATUS disk_initialize(BYTE drive)
{
    if (drive != 0) {
        return STA_NOINIT;
    }
    sd_ready = init_card();
    release_card();
    return sd_ready ? 0 : STA_NOINIT;
}

extern "C" DSTATUS disk_status(BYTE drive)
{
    return drive == 0 && sd_ready ? 0 : STA_NOINIT;
}

extern "C" DRESULT disk_read(BYTE drive, BYTE *buffer, DWORD sector, UINT count)
{
    if (disk_status(drive)) {
        return RES_NOTRDY;
    }
    for (UINT i = 0; i < count; ++i, ++sector, buffer += 512) {
        TF_CS_LOW();
        const DWORD address = sd_block_addressing ? sector : sector * 512U;
        if (!wait_card_byte(0xFF, 250) || tf_cmd(17, address, 1) != 0 ||
            !wait_card_byte(0xFE, 250)) {
            release_card();
            return RES_ERROR;
        }
        for (UINT b = 0; b < 512; ++b) {
            buffer[b] = tf_xfer(0xFF);
        }
        tf_nec();
        tf_nec();
        release_card();
    }
    return RES_OK;
}

extern "C" DRESULT disk_write(BYTE drive, const BYTE *buffer, DWORD sector, UINT count)
{
    if (disk_status(drive)) {
        return RES_NOTRDY;
    }
    for (UINT i = 0; i < count; ++i, ++sector, buffer += 512) {
        TF_CS_LOW();
        const DWORD address = sd_block_addressing ? sector : sector * 512U;
        if (!wait_card_byte(0xFF, 500) || tf_cmd(24, address, 1) != 0) {
            release_card();
            return RES_ERROR;
        }
        tf_nec();
        tf_xfer(0xFE);
        for (UINT b = 0; b < 512; ++b) {
            tf_xfer(buffer[b]);
        }
        tf_nec();
        tf_nec();
        const bool accepted = (tf_xfer(0xFF) & 0x1F) == 0x05;
        const bool ready = wait_card_byte(0xFF, 500);
        release_card();
        if (!accepted || !ready) {
            return RES_ERROR;
        }
    }
    return RES_OK;
}

extern "C" DRESULT disk_ioctl(BYTE drive, BYTE command, void *)
{
    if (disk_status(drive)) {
        return RES_NOTRDY;
    }
    if (command != CTRL_SYNC) {
        return RES_PARERR;
    }
    TF_CS_LOW();
    const bool ready = wait_card_byte(0xFF, 500);
    release_card();
    return ready ? RES_OK : RES_ERROR;
}

static char boot_filename[13];
static bool tf_written;
static char boot_report[96];
static bool rtc_present;
static const char *rtc_status = "NACK";

static FRESULT write_and_verify_boot(const char *record)
{
    FIL file{};
    FRESULT result = FR_EXIST;
    for (unsigned index = 1; index <= 9999 && result == FR_EXIST; ++index) {
        snprintf(boot_filename, sizeof(boot_filename), "BOOT%03u.TXT", index);
        result = f_open(&file, boot_filename, FA_WRITE | FA_CREATE_NEW);
    }
    if (result != FR_OK) {
        return result;
    }

    const UINT length = strlen(record);
    UINT count = 0;
    result = f_write(&file, record, length, &count);
    const FRESULT close_result = f_close(&file);
    if (result != FR_OK || close_result != FR_OK || count != length) {
        return FR_DISK_ERR;
    }

    result = f_open(&file, boot_filename, FA_READ);
    if (result != FR_OK) {
        return result;
    }
    char readback[32];
    result = f_read(&file, readback, sizeof(readback), &count);
    const FRESULT read_close = f_close(&file);
    if (result != FR_OK || read_close != FR_OK ||
        count != length || memcmp(record, readback, length) != 0) {
        return FR_DISK_ERR;
    }
    return FR_OK;
}

static void update_boot_record()
{
    static constexpr char record[] = "BOOT OK\r\n";
    FATFS filesystem{};
    FRESULT result = f_mount(&filesystem, "", 1);
    if (result == FR_OK) {
        result = write_and_verify_boot(record);
    }
    f_mount(nullptr, "", 0);
    tf_written = result == FR_OK;
    if (tf_written) {
        snprintf(boot_report, sizeof(boot_report), "+TF:BOOT=PASS,FILE=%s,RTC=%s",
                 boot_filename, rtc_status);
    } else {
        snprintf(boot_report, sizeof(boot_report), "+TF:BOOT=FAIL,FR=%u,RTC=%s",
                 unsigned(result), rtc_status);
    }
}

/* ------------------------------------------------------- init command table */

/* Exact command order and payloads from SeeedStudio_TFT_eSPI
 * GC9A01_Init.h, as ported and hardware-verified by the reference sample. */
struct lcd_cmd {
    uint8_t cmd;
    const uint8_t *data;
    uint8_t len;
    uint16_t delay_ms;
};

static const uint8_t d_b6[]  = { 0x00, 0x20 };
static const uint8_t d_90[]  = { 0x08, 0x08, 0x08, 0x08 };
static const uint8_t d_ff3[] = { 0x60, 0x01, 0x04 };
static const uint8_t d_e1[]  = { 0x10, 0x0e };
static const uint8_t d_df[]  = { 0x21, 0x0c, 0x02 };
static const uint8_t d_f0[]  = { 0x45, 0x09, 0x08, 0x08, 0x26, 0x2a };
static const uint8_t d_f1[]  = { 0x43, 0x70, 0x72, 0x36, 0x37, 0x6f };
static const uint8_t d_ed[]  = { 0x1b, 0x0b };
static const uint8_t d_70[]  = { 0x07, 0x07, 0x04, 0x0e, 0x0f, 0x09, 0x07, 0x08, 0x03 };
static const uint8_t d_62[]  = { 0x18, 0x0d, 0x71, 0xed, 0x70, 0x70,
                                 0x18, 0x0f, 0x71, 0xef, 0x70, 0x70 };
static const uint8_t d_63[]  = { 0x18, 0x11, 0x71, 0xf1, 0x70, 0x70,
                                 0x18, 0x13, 0x71, 0xf3, 0x70, 0x70 };
static const uint8_t d_64[]  = { 0x28, 0x29, 0xf1, 0x01, 0xf1, 0x00, 0x07 };
static const uint8_t d_66[]  = { 0x3c, 0x00, 0xcd, 0x67, 0x45, 0x45, 0x10, 0x00, 0x00, 0x00 };
static const uint8_t d_67[]  = { 0x00, 0x3c, 0x00, 0x00, 0x00, 0x01, 0x54, 0x10, 0x32, 0x98 };
static const uint8_t d_74[]  = { 0x10, 0x85, 0x80, 0x00, 0x00, 0x4e, 0x00 };
static const uint8_t d_98[]  = { 0x3e, 0x07 };
static const uint8_t d_eb[]  = { 0x14 };
static const uint8_t d_84[]  = { 0x40 };
static const uint8_t d_ff1[] = { 0xff };
static const uint8_t d_88[]  = { 0x0a };
static const uint8_t d_89[]  = { 0x21 };
static const uint8_t d_8b[]  = { 0x80 };
static const uint8_t d_8c[]  = { 0x01 };
static const uint8_t d_c3[]  = { 0x13 };
static const uint8_t d_c9[]  = { 0x22 };
static const uint8_t d_be[]  = { 0x11 };
static const uint8_t d_ae[]  = { 0x77 };
static const uint8_t d_cd[]  = { 0x63 };
static const uint8_t d_e8[]  = { 0x34 };
static const uint8_t d_3a[]  = { 0x05 };
static const uint8_t d_06[]  = { 0x06 };
static const uint8_t d_00[]  = { 0x00 };

#define C0(c)        { (c), NULL, 0, 0 }
#define C1(c, p)     { (c), (p), 1, 0 }
#define CN(c, p)     { (c), (p), (uint8_t)sizeof(p), 0 }

static const struct lcd_cmd gc9a01_init[] = {
    C0(0xef), C1(0xeb, d_eb), C0(0xfe),
    C0(0xef), C1(0xeb, d_eb), C1(0x84, d_84),
    C1(0x85, d_ff1), C1(0x86, d_ff1), C1(0x87, d_ff1), C1(0x88, d_88),
    C1(0x89, d_89), C1(0x8a, d_00), C1(0x8b, d_8b),
    C1(0x8c, d_8c), C1(0x8d, d_8c),
    C1(0x8e, d_ff1), C1(0x8f, d_ff1),
    CN(0xb6, d_b6), C1(0x3a, d_3a),
    CN(0x90, d_90), C1(0xbd, d_06),
    C1(0xbc, d_00), CN(0xff, d_ff3),
    C1(0xc3, d_c3), C1(0xc4, d_c3),
    C1(0xc9, d_c9), C1(0xbe, d_be),
    CN(0xe1, d_e1),
    CN(0xdf, d_df),
    CN(0xf0, d_f0),
    CN(0xf1, d_f1),
    CN(0xf2, d_f0),
    CN(0xf3, d_f1),
    CN(0xed, d_ed), C1(0xae, d_ae),
    C1(0xcd, d_cd), CN(0x70, d_70),
    C1(0xe8, d_e8), CN(0x62, d_62),
    CN(0x63, d_63),
    CN(0x64, d_64),
    CN(0x66, d_66),
    CN(0x67, d_67),
    CN(0x74, d_74),
    CN(0x98, d_98), C0(0x35),
    C0(0x21),
    { 0x11, NULL, 0, 120 },    /* sleep out */
    { 0x29, NULL, 0, 20 },     /* display on */
};
#define GC9A01_INIT_LEN ((uint16_t)(sizeof(gc9a01_init) / sizeof(gc9a01_init[0])))

/* ------------------------------------------------------------- LCD plumbing */

static void lcd_select(void)  { digitalWrite(RD_LCD_CS, LOW); }
static void lcd_deselect(void){ digitalWrite(RD_LCD_CS, HIGH); }

/* One command byte (D/C low) optionally followed by data (D/C high),
 * inside a single CS-low window. */
static void lcd_cmd_data(uint8_t cmd, const uint8_t *data, uint16_t len)
{
    lcd_select();
    digitalWrite(RD_LCD_DC, LOW);
    SPI.transfer(cmd);
    if (len) {
        digitalWrite(RD_LCD_DC, HIGH);
        for (uint16_t i = 0; i < len; i++) {
            SPI.transfer(data[i]);
        }
    }
    lcd_deselect();
}

/* Run the full init table at the bring-up tap. */
static void lcd_init_sequence(void)
{
    SPI.beginTransaction(SPISettings(LCD_INIT_HZ, MSBFIRST, SPI_MODE0));
    for (uint16_t i = 0; i < GC9A01_INIT_LEN; i++) {
        lcd_cmd_data(gc9a01_init[i].cmd, gc9a01_init[i].data, gc9a01_init[i].len);
        if (gc9a01_init[i].delay_ms) {
            delay(gc9a01_init[i].delay_ms);
        }
    }
    SPI.endTransaction();
}

struct Window {
    int16_t x0, y0, x1, y1;
};

static constexpr Window full_screen{0, 0, RD_LCD_W - 1, RD_LCD_H - 1};

static void lcd_begin_window(const Window &w)
{
    const uint8_t columns[] = {0, uint8_t(w.x0), 0, uint8_t(w.x1)};
    const uint8_t rows[] = {0, uint8_t(w.y0), 0, uint8_t(w.y1)};
    lcd_cmd_data(GC9A01_CASET, columns, sizeof(columns));
    lcd_cmd_data(GC9A01_RASET, rows, sizeof(rows));
    lcd_select();
    digitalWrite(RD_LCD_DC, LOW);
    SPI.transfer(GC9A01_RAMWR);
    digitalWrite(RD_LCD_DC, HIGH);
    /* CS stays LOW: all following row writes go into this RAMWR window. */
}

static void lcd_end_window(void)
{
    lcd_deselect();
}

/* ------------------------------------------------------------- scanline face */

/* RGB565 palette (big-endian on the wire: high byte first). */
#define RGB_BLACK   0x0000
#define RGB_WHITE   0xFFFF
#define RGB_RED     0xF800
#define RGB_GREEN   0x07E0
#define RGB_BLUE    0x001F
#define RGB_CYAN    0x07FF

/* Row scratch: 240 pixels, RGB565, byte pairs MSB first. */
static uint8_t row_bytes[RD_LCD_W * 2];

static inline void row_put(uint16_t x, uint16_t c)
{
    // This panel's initialization uses the opposite red/blue channel order.
    c = uint16_t((c & 0x07E0U) | ((c & 0xF800U) >> 11) | ((c & 0x001FU) << 11));
    row_bytes[2U * x] = (uint8_t)(c >> 8);
    row_bytes[2U * x + 1U] = (uint8_t)(c & 0xFF);
}

/* Drawable segment: thick line (x0,y0)-(x1,y1), half-width w, color. */
struct seg {
    float x0, y0, x1, y1;
    float w;
    uint16_t color;
};

/* Store segment coordinates in half pixels. Compare distance squared
 * against the stroke radius without floating-point work per pixel. */
struct RasterSegment {
    int32_t x, y, dx, dy, length_squared, radius_squared;
};

static RasterSegment raster_segment(const seg &line)
{
    const int32_t x = int32_t(line.x0 * 2 + 0.5f);
    const int32_t y = int32_t(line.y0 * 2 + 0.5f);
    const int32_t dx = int32_t(line.x1 * 2 + 0.5f) - x;
    const int32_t dy = int32_t(line.y1 * 2 + 0.5f) - y;
    const int32_t radius = int32_t(line.w * 2);
    return {x, y, dx, dy, dx * dx + dy * dy, radius * radius};
}

static bool covers_pixel(const RasterSegment &line, int16_t x, int16_t y)
{
    int32_t px = int32_t(x) * 2 + 1 - line.x;
    int32_t py = int32_t(y) * 2 + 1 - line.y;
    const int32_t projection = px * line.dx + py * line.dy;
    if (projection <= 0) {
        return px * px + py * py <= line.radius_squared;
    }
    if (projection >= line.length_squared) {
        px -= line.dx;
        py -= line.dy;
        return px * px + py * py <= line.radius_squared;
    }
    const int32_t cross = px * line.dy - py * line.dx;
    // The stroke endpoints are inside a 240-pixel panel. Each hand is at
    // most 79 pixels long, so the squared cross product fits in uint32_t.
    const uint32_t distance = uint32_t(cross < 0 ? -cross : cross);
    return distance * distance <= uint32_t(line.radius_squared * line.length_squared);
}

#define FACE_CX     119.5f
#define FACE_CY     119.5f
#define FACE_R      119.0f          /* visible panel radius */

/* Angle helper: 12 o'clock = 0, clockwise positive. */
static void hand_endpoint(float angle_rad, float len, float *ex, float *ey)
{
    *ex = FACE_CX + len * sinf(angle_rad);
    *ey = FACE_CY - len * cosf(angle_rad);
}

static void make_hands(uint8_t h, uint8_t m, seg (&hands)[2])
{
    float x, y;
    hand_endpoint(((h % 12U) + m / 60.0f) * (float)M_PI / 6.0f, 34.0f, &x, &y);
    hands[0] = {FACE_CX, FACE_CY, x, y, 5.0f, 0xFF9AU};
    hand_endpoint(m * (float)M_PI / 30.0f, 56.0f, &x, &y);
    hands[1] = {FACE_CX, FACE_CY, x, y, 2.5f, 0x3C7FU};
}

static Window segment_bounds(const seg &line)
{
    const int16_t margin = int16_t(line.w) + 2;
    return {int16_t(fminf(line.x0, line.x1) - margin),
            int16_t(fminf(line.y0, line.y1) - margin),
            int16_t(fmaxf(line.x0, line.x1) + margin),
            int16_t(fmaxf(line.y0, line.y1) + margin)};
}

static constexpr uint16_t dial_background = 0x10E4;
static constexpr uint16_t dial_muted = 0x8494;
static constexpr uint16_t dial_border = 0x294B;
static constexpr uint16_t saved_color = 0x9656;

struct Glyph {
    char character;
    uint64_t pixels;
};

// Seven rows of five bits, with the top row first.
static constexpr Glyph dial_font[] = {
    {'0', 0b01110100011001110101110011000101110ULL},
    {'1', 0b00100011000010000100001000010001110ULL},
    {'2', 0b01110100010000100010001000100011111ULL},
    {'3', 0b11110000010000101110000010000111110ULL},
    {'4', 0b00010001100101010010111110001000010ULL},
    {'5', 0b11111100001000011110000010000111110ULL},
    {'6', 0b00110010001000011110100011000101110ULL},
    {'7', 0b11111000010001000100010000100001000ULL},
    {'8', 0b01110100011000101110100011000101110ULL},
    {'9', 0b01110100011000101111000010001001100ULL},
    {'A', 0b01110100011000111111100011000110001ULL},
    {'B', 0b11110100011000111110100011000111110ULL},
    {'C', 0b01110100011000010000100001000101110ULL},
    {'D', 0b11110100011000110001100011000111110ULL},
    {'E', 0b11111100001000011110100001000011111ULL},
    {'F', 0b11111100001000011110100001000010000ULL},
    {'H', 0b10001100011000111111100011000110001ULL},
    {'I', 0b01110001000010000100001000010001110ULL},
    {'K', 0b10001100101010011000101001001010001ULL},
    {'L', 0b10000100001000010000100001000011111ULL},
    {'N', 0b10001110011010110011100011000110001ULL},
    {'O', 0b01110100011000110001100011000101110ULL},
    {'R', 0b11110100011000111110101001001010001ULL},
    {'S', 0b01111100001000001110000010000111110ULL},
    {'T', 0b11111001000010000100001000010000100ULL},
    {'V', 0b10001100011000110001100010101000100ULL},
    {'X', 0b10001100010101000100010101000110001ULL},
    {'s', 0b00000000000111110000011100000111110ULL},
    {'e', 0b00000000000111010001111111000001110ULL},
    {'d', 0b00001000010111110001100011000101111ULL},
    {'.', 0b00000000000000000000000000000000100ULL},
};

// Scale is expressed in half pixels, so text can use 1x or 1.5x.
static void dial_text_row(const Window &window, int16_t y, const char *text,
                          int16_t center, int16_t top, uint8_t half_scale, uint16_t color)
{
    const int16_t height = (7 * half_scale + 1) / 2;
    if (y < top || y >= top + height) {
        return;
    }

    const int16_t width = (5 * half_scale + 1) / 2;
    const int16_t advance = 6 * half_scale / 2;
    const int16_t text_width = int16_t(strlen(text) - 1) * advance + width;
    int16_t x = center - text_width / 2;
    const uint8_t shift = 5 * (6 - ((y - top) * 2) / half_scale);
    for (; *text; ++text, x += advance) {
        for (const Glyph &glyph : dial_font) {
            if (glyph.character != *text) {
                continue;
            }
            for (int16_t column = 0; column < width; ++column) {
                const int16_t pixel = x + column;
                const uint8_t bit = 4 - (column * 2) / half_scale;
                if (pixel >= window.x0 && pixel <= window.x1 &&
                    (glyph.pixels & (1ULL << (shift + bit)))) {
                    row_put(pixel, color);
                }
            }
            break;
        }
    }
}

static void dial_record_row(const Window &window, int16_t y)
{
    dial_text_row(window, y, tf_written ? "TF SAVED" : "TF ERROR",
                  120, 180, 2, tf_written ? saved_color : RGB_WHITE);
    dial_text_row(window, y, tf_written ? boot_filename : "CHECK CARD",
                  120, 190, 2, dial_muted);
}

static void watchface_draw(const seg (&hands)[2], const Window &window)
{
    seg segs[16] = {hands[0], hands[1]};
    uint8_t nseg = 2;
    uint16_t segi;
    for (uint8_t k = 0; k < 12; k++) {            /* tick marks at the rim */
        float a = (float)k * (float)M_PI / 6.0f;
        float w = (k % 3 == 0) ? 1.2f : 0.9f;
        float r0 = (k % 3 == 0) ? 104.0f : 106.0f;
        segs[nseg++] = (struct seg){
            FACE_CX + r0 * sinf(a), FACE_CY - r0 * cosf(a),
            FACE_CX + 111.0f * sinf(a), FACE_CY - 111.0f * cosf(a),
            w, dial_muted };
    }
    segs[nseg++] = (struct seg){ FACE_CX, FACE_CY, FACE_CX, FACE_CY, 5.0f, dial_background };
    segs[nseg++] = (struct seg){ FACE_CX, FACE_CY, FACE_CX, FACE_CY, 3.5f, 0xDEDBU };

    Window bb[sizeof(segs) / sizeof(segs[0])];
    RasterSegment raster[sizeof(segs) / sizeof(segs[0])];
    for (segi = 0; segi < nseg; segi++) {
        bb[segi] = segment_bounds(segs[segi]);
        raster[segi] = raster_segment(segs[segi]);
    }

    SPI.beginTransaction(SPISettings(LCD_DATA_HZ, MSBFIRST, SPI_MODE0));
    lcd_begin_window(window);

    for (int16_t y = window.y0; y <= window.y1; y++) {
        float fy = (float)y + 0.5f;

        /* background + round mask */
        memset(row_bytes, 0, sizeof(row_bytes));      /* black, MSB-first 0x0000 */
        {
            float dy = fy - FACE_CY;
            float maxdx = FACE_R * FACE_R - dy * dy;
            float rside = sqrtf(maxdx > 0.0f ? maxdx : 0.0f) + 0.5f;
            int16_t x0 = (int16_t)(FACE_CX - rside);
            int16_t x1 = (int16_t)(FACE_CX + rside);
            if (x0 < window.x0) x0 = window.x0;
            if (x1 > window.x1) x1 = window.x1;
            for (int16_t x = x0; x <= x1; x++) {
                const int16_t dx = x - 120;
                const int16_t dy = y - 120;
                const int32_t radius_squared = dx * dx + dy * dy;
                row_put((uint16_t)x, radius_squared >= 115 * 115 &&
                        radius_squared <= 116 * 116 ? dial_border : dial_background);
            }
        }

        dial_text_row(window, y, "12", 120, 27, 3, dial_muted);
        dial_text_row(window, y, "3", 206, 115, 3, dial_muted);
        dial_text_row(window, y, "6", 120, 204, 3, dial_muted);
        dial_text_row(window, y, "9", 33, 115, 3, dial_muted);
        dial_text_row(window, y, "seeed XIAO CH32", 120, 67, 2, RGB_WHITE);

        /* segments whose bounding box touches this row */
        for (segi = 0; segi < nseg; segi++) {
            if (y < bb[segi].y0 || y > bb[segi].y1) {
                continue;
            }
            const int16_t left = max(bb[segi].x0, window.x0);
            const int16_t right = min(bb[segi].x1, window.x1);
            for (int16_t x = left; x <= right; x++) {
                if (covers_pixel(raster[segi], x, y)) {
                    row_put((uint16_t)x, segs[segi].color);
                }
            }
        }

        if (!rtc_present) {
            dial_text_row(window, y, "RTC INVALID", 120, 171, 2, dial_muted);
        }
        dial_record_row(window, y);
        SPI.transfer(row_bytes + window.x0 * 2, (window.x1 - window.x0 + 1) * 2);
    }

    lcd_end_window();
    SPI.endTransaction();
}

/* Each seconds window fits in the gap between the numerals and the tick marks. */
static void draw_seconds_dot(uint8_t second, bool visible)
{
    float x, y;
    hand_endpoint(second * (float)M_PI / 30.0f, 99.0f, &x, &y);
    const int16_t cx = int16_t(x + 0.5f);
    const int16_t cy = int16_t(y + 0.5f);
    constexpr int16_t radius = 2;
    const Window patch{int16_t(cx - radius), int16_t(cy - radius),
                       int16_t(cx + radius), int16_t(cy + radius)};
    SPI.beginTransaction(SPISettings(LCD_DATA_HZ, MSBFIRST, SPI_MODE0));
    lcd_begin_window(patch);
    for (int16_t dy = -radius; dy <= radius; dy++) {
        for (int16_t dx = -radius; dx <= radius; dx++) {
            row_put(dx + radius, visible && dx * dx + dy * dy <= radius * radius
                                     ? 0xFD6AU : dial_background);
        }
        SPI.transfer(row_bytes, (2 * radius + 1) * 2);
    }
    lcd_end_window();
    SPI.endTransaction();
}

/* --------------------------------------------------------------- time source */

/* Build timestamp decoder (deterministic seed for hardware validation,
 * not a source of real-world time). */
static int month_from_abbrev(const char *m)
{
    static const char *const months[12] = {
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    };
    for (int i = 0; i < 12; i++) {
        if (strncmp(m, months[i], 3) == 0) {
            return i;
        }
    }
    return -1;
}

static int weekday_of(int y, int m, int d)
{
    static const int off[12] = { 0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4 };
    if (m < 2) {
        y--;
    }
    return (y + y / 4 - y / 100 + y / 400 + off[m] + d) % 7;
}

static int build_time(struct pcf8563_tm *t)
{
    char mon[4] = { 0 };
    int y, d, h, mi, s, m;

    if (sscanf(__DATE__, "%3s %d %d", mon, &d, &y) != 3 ||
        sscanf(__TIME__, "%d:%d:%d", &h, &mi, &s) != 3) {
        return -1;
    }
    m = month_from_abbrev(mon);
    if (m < 0) {
        return -1;
    }
    t->sec = (uint8_t)s;
    t->min = (uint8_t)mi;
    t->hour = (uint8_t)h;
    t->day = (uint8_t)d;
    t->wday = (uint8_t)weekday_of(y, m, d);
    t->month = (uint8_t)(m + 1);
    t->year = (uint16_t)y;
    return 0;
}

static struct pcf8563_tm t_int;   /* internal fallback clock */
static uint32_t t_int_ms;         /* millis() at the internal-clock second */
static uint32_t g_seq;
static uint8_t last_shown_sec = 0xFF;

/* Get h/m/s for the watchface. */
static bool face_time(uint8_t *h, uint8_t *m, uint8_t *s)
{
    if (rtc_present) {
        struct pcf8563_tm t;
        if (rd_pcf8563_read(&t, NULL) == 0) {
            *h = t.hour;
            *m = t.min;
            *s = t.sec;
            return true;
        }
        return false;
    }
    uint32_t elapsed = (millis() - t_int_ms) / 1000U;
    uint32_t total = 3600UL * t_int.hour + 60UL * t_int.min + t_int.sec + elapsed;
    *h = (uint8_t)((total / 3600UL) % 24UL);
    *m = (uint8_t)((total / 60UL) % 60UL);
    *s = (uint8_t)(total % 60UL);
    return true;
}

/* -------------------------------------------------------------------- setup */

void setup()
{
    char buf[96];
    uint32_t t0;

    Serial.begin(115200);          /* USB CDC; USART1 is wired to the shield */
    /* The core CDC writer drops output until the host opens the port
     * (DTR). Wait bounded so the banner is not lost. */
    uint32_t t_serial = millis();
    while (!Serial && millis() - t_serial < 2500) {
        delay(10);
    }
    led_user_init();

    print_line(FW_NAME ": Round Display for XIAO demo - LCD watchface + RTC + TF card");
    print_line("LCD: GC9A01 240x240 RGB565 write-only, SPI1 D8/D9/D10, CS=D1, DC=D3, BL=D6");
    print_line("RTC: PCF8563 @0x51 on D4/D5; TF: FAT32 card on SPI1, CS=D2");
    print_line("Console is CDC only - D6/D7 are backlight/touch-IRQ on the shield");

    /* Capture the boot time before touching the shared SPI bus. */
    rd_i2c_begin();
    pcf8563_tm boot_time{};
    for (uint8_t attempt = 0; attempt < 3; ++attempt) {
        uint8_t voltage_low = 1;
        if (!rd_pcf8563_probe()) {
            rtc_status = "NACK";
        } else if (rd_pcf8563_read(&boot_time, &voltage_low) != 0) {
            rtc_status = "READ_FAILED";
        } else if (voltage_low) {
            rtc_status = "VOLTAGE_LOW";
            pcf8563_tm seed{};
            if (build_time(&seed) == 0 && rd_pcf8563_write(&seed) == 0 &&
                rd_pcf8563_read(&boot_time, &voltage_low) == 0 &&
                !voltage_low && boot_time.hour < 24 &&
                boot_time.min < 60 && boot_time.sec < 60) {
                rtc_status = "SEEDED_BUILD_TIME";
                rtc_present = true;
            }
            break;
        } else if (boot_time.hour >= 24 || boot_time.min >= 60 || boot_time.sec >= 60) {
            rtc_status = "INVALID_TIME";
            break;
        } else {
            rtc_status = "PCF8563";
            rtc_present = true;
            break;
        }
        delay(25);
    }
    if (!rtc_present) {
        (void)build_time(&t_int);
        t_int_ms = millis();
    }
    update_boot_record();

    /* 2. LCD bring-up. */
    /* backlight physical pulse: off ~1s, then on (reference boot step) */
    pinMode(RD_LCD_BL, OUTPUT);
    digitalWrite(RD_LCD_BL, LOW);
    delay(1000);
    digitalWrite(RD_LCD_BL, HIGH);

    /* park outputs: TF deselected, D/C idle low */
    pinMode(RD_TF_CS, OUTPUT);
    digitalWrite(RD_TF_CS, HIGH);
    pinMode(RD_LCD_DC, OUTPUT);
    digitalWrite(RD_LCD_DC, LOW);
    pinMode(RD_LCD_CS, OUTPUT);
    digitalWrite(RD_LCD_CS, HIGH);

    SPI.begin();
    SPI.beginTransaction(SPISettings(LCD_INIT_HZ, MSBFIRST, SPI_MODE0));
    SPI.endTransaction();

    /* 49-command Seeed init at the bring-up tap */
    t0 = millis();
    lcd_init_sequence();
    /* %u, not %lu: the WCH toolchain's libc_nano emits nothing for the
     * 'l' modifier (hardware finding), and on RV32 int == long width. */
    snprintf(buf, sizeof(buf), "+LCD:INIT=SEEED_TFT_ESPI_GC9A01,RET=0,ERR=OK,COMMANDS=%u,MS=%u",
             (unsigned)GC9A01_INIT_LEN, (unsigned)(millis() - t0));
    print_line(buf);

    g_seq = 0;
    last_shown_sec = 0xFF;       /* force the first draw in loop() */
}

void loop()
{
    static bool serial_was_open;
    const bool serial_open = static_cast<bool>(Serial);
    if (serial_open && !serial_was_open) {
        print_line(boot_report);
    }
    serial_was_open = serial_open;
    static uint8_t previous_hour = 0xFF;
    static uint8_t previous_minute = 0xFF;
    static seg previous_hands[2];
    uint8_t h, m, s;
    if (!face_time(&h, &m, &s) ||
        (h == previous_hour && m == previous_minute && s == last_shown_sec)) {
        delay(10);
        return;
    }

    const uint32_t start = millis();
    const bool first = last_shown_sec == 0xFF;
    const bool hands_changed = h != previous_hour || m != previous_minute;
    if (hands_changed) {
        seg hands[2];
        make_hands(h, m, hands);
        if (first) {
            watchface_draw(hands, full_screen);
        } else {
            // Restore the artwork under both old hands and paint the new ones.
            Window dirty = segment_bounds(previous_hands[0]);
            const Window regions[] = {segment_bounds(previous_hands[1]),
                                      segment_bounds(hands[0]), segment_bounds(hands[1])};
            for (const Window &region : regions) {
                dirty.x0 = min(dirty.x0, region.x0);
                dirty.y0 = min(dirty.y0, region.y0);
                dirty.x1 = max(dirty.x1, region.x1);
                dirty.y1 = max(dirty.y1, region.y1);
            }
            watchface_draw(hands, dirty);
        }
        previous_hands[0] = hands[0];
        previous_hands[1] = hands[1];
    }
    if (!first) {
        draw_seconds_dot(last_shown_sec, false);
    }
    draw_seconds_dot(s, true);
    last_shown_sec = s;
    previous_hour = h;
    previous_minute = m;

    char log[100];
    snprintf(log, sizeof(log), "+FACE:%02u:%02u:%02u,RTC=%s,UPDATE=%s,MS=%u,SEQ=%u",
             (unsigned)h, (unsigned)m, (unsigned)s, rtc_present ? "PCF8563" : "INTERNAL",
             first ? "FULL" : hands_changed ? "HANDS_DOT" : "DOT",
             (unsigned)(millis() - start), (unsigned)++g_seq);
    print_line(log);
}
```

</details>

## Solución de problemas

### ¿Por qué la placa no entra automáticamente en el modo de carga UF2 cuando hago clic en Upload?

Es posible que el sketch en ejecución tenga USB CDC desactivado. Por ejemplo, el ejemplo de voltaje de la batería utiliza esta configuración en `platformio.ini`:

```ini
board_build.usb_cdc = false
```

Entra manualmente en el modo de carga UF2.

- Desconecta el cable USB-C y, a continuación, mantén pulsado **R (RESET)** mientras vuelves a conectar el cable USB-C para encender la placa.
- Si la placa está encendida y ejecuta un sketch compatible con esta función, mantén pulsado **R** durante unos 2 segundos.

Cuando aparezca `XIAO035BOOT` en el administrador de archivos, suelta **R** y vuelve a hacer clic en **Upload**.

### ¿Qué significa TF ERROR?

`TF ERROR` significa que el programa no pudo guardar el archivo de inicio en la tarjeta microSD. Desconecta el cable USB e inserta la tarjeta firmemente. Comprueba en un ordenador que la tarjeta se monta, utiliza FAT32 y permite la escritura.

## Recursos

- **[GitHub]** [Plataforma de desarrollo Seeed PlatformIO](https://github.com/Seeed-Studio/platform-seeedboards.git)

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