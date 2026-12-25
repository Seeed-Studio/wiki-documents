---
description: Cookbook nativo de ESP-IDF para el kit DIY de ePaper a color de alta resolución de 7,09" — controla el panel GDEB0709E01 Spectra 6 directamente desde el ESP32-S3 (XIAO ESP32-S3 Plus en EE02) con el controlador spi_master, un búfer de fotogramas en PSRAM y la secuencia completa de registros de alimentación y actualización.
title: Cookbook de ESP-IDF
keywords:
  - pantalla ePaper
  - ESP-IDF
  - EE02
  - GDEB0709E01
  - Spectra 6
  - XIAO ESP32-S3 Plus
  - spi_master
image: https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/1.webp
sidebar_position: 2
slug: /7inch09_epaper_kit_with_esp_idf
last_update:
  date: 12/23/2026
  author: Clair
createdAt: '2026-12-22'
updatedAt: '2026-12-23'
url: https://wiki.seeedstudio.com/es/7inch09_epaper_kit_with_esp_idf/
---

# Cookbook de ESP-IDF: kit DIY de ePaper a color de alta resolución de 7,09"

:::tip ¿Buscas ESPHome?
Esta página es el **manual de funcionamiento de ESP-IDF específico para el kit de 7,09"** y se centra en las particularidades de este hardware. Los conceptos básicos de ESP-IDF, como la instalación y el flasheo, se explican en la [guía oficial de introducción](https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/get-started/) de Espressif.  
¿Prefieres **ESPHome** (configuración YAML en lugar de código de controlador en C e integración inmediata con Home Assistant)? Consulta **[Trabajar con ESPHome](/es/EE04_with_esphome_advanced)**.
:::

## Introducción a ESP-IDF

ESP-IDF (marco de desarrollo de IoT de Espressif) es el marco de desarrollo oficial de Espressif para los chips de la serie ESP32. Funciona a un nivel inferior al de Arduino: sin capa de compatibilidad, con acceso directo a las tareas de FreeRTOS, al controlador `spi_master`, a la gestión de energía y a todos los periféricos que ofrece el ESP32-S3. Para proyectos que requieren temporización precisa, binarios pequeños o control del hardware apto para producción, ESP-IDF es la opción nativa. Este cookbook lo utiliza para controlar el panel mediante el controlador maestro SPI de bajo nivel, con la misma secuencia de registros que el controlador Arduino de Seeed_GFX2 verificado en hardware.

## Qué vas a crear

El kit DIY de 7,09" combina la **placa controladora EE02** (XIAO ESP32-S3 Plus) con un panel **Good Display GDEB0709E01**: una pantalla ePaper Spectra™ 6 de seis colores y 1200×1600 con una **arquitectura de doble COG**. Sus dos chips controladores (NT61522 + EK73601) controlan cada uno la mitad de las filas y se direccionan mediante dos señales de selección de chip en el mismo bus SPI de 4 hilos. Con ESP-IDF tienes control total de ese proceso: un búfer de fotogramas de 4 bpp en PSRAM octal, inicialización directa a nivel de registros y desconexión de la alimentación entre actualizaciones.

Dos ejemplos de este cookbook muestran lo que el kit puede hacer con ESP-IDF nativo:

1. **Prueba de pantalla** — dibuja el nombre del kit en letras grandes y una fila de muestras de las seis tintas con una pequeña fuente de mapa de bits; después inicia una actualización completa (~27 s a 25 °C). Comprueba ambas mitades COG y las seis tintas.
2. **Cambio de página con las teclas** — lee las teclas del panel frontal (KEY1/KEY2/KEY3 en GPIO2/3/5; KEY2 y KEY3 están asignadas en el ejemplo) y cambia entre páginas numeradas, mostrando cómo se combinan la pantalla y los periféricos integrados en una aplicación real.

## Preparación del hardware

- Un ordenador con **ESP-IDF v5.x** instalado ([guía de configuración](https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/get-started/))
- Cable de datos USB-C

### Asignación de pines

La EE02 conecta el panel al XIAO ESP32-S3 Plus de la siguiente manera (números GPIO directos, verificados con el esquema de la EE02 V1.11 y las configuraciones de placa de Seeed_GFX2):

| Señal | GPIO | Nota |
| :--- | :--- | :--- |
| CS1 (COG principal) | GPIO44 | División de filas: controlador principal |
| CS2 (COG secundario) | GPIO41 | División de filas: controlador secundario |
| DC (datos/comando) | GPIO10 | Nivel alto = datos |
| RST (reinicio del panel) | GPIO38 | Activo en nivel bajo |
| EN (alimentación del panel) | GPIO43 | Nivel alto = alimentado |
| BUSY | GPIO4 | Listo = **nivel alto** (resistencia de elevación externa) |
| MOSI | GPIO9 | XIAO D10 |
| SCLK | GPIO7 | XIAO D8 |
| MISO | — | Sin conexión (bus de solo escritura) |

:::caution
GPIO43/44 son los pines UART TX/RX predeterminados del ESP32-S3. Como el panel los utiliza para EN y CS1, los registros serie por UART0 no están disponibles cuando el panel está conectado. El código siguiente redirige la salida de la consola al puerto **USB-Serial-JTAG** (que es el mismo conector USB-C utilizado para el flasheo). El kit se suministra así; no es necesario comprar nada más.
:::

### Datos clave del panel

- **Resolución**: 1200×1600, 4 bpp empaquetados (un nibble = un píxel) → **búfer de fotogramas de 960 KB**. No cabe en la SRAM interna, por lo que el búfer de fotogramas debe estar en la **PSRAM octal** (8 MB en el XIAO ESP32-S3 Plus).
- **Seis colores** codificados como nibbles del panel: negro `0x0`, blanco `0x1`, amarillo `0x2`, rojo `0x3`, azul `0x5`, verde `0x6`.
- **Las formas de onda están en la OTP del COG**: no se descarga ninguna LUT desde el dispositivo anfitrión. `CCSET (0xE0) = 0x01` selecciona el grupo de formas de onda de la OTP y debe volver a enviarse a ambos controladores antes de cada transferencia de datos.
- **Actualización completa ≈ 27 s a 25 °C** (más lenta al acercarse a 0 °C). BUSY se activa después de PON/DRF/POF; consulta su estado con un tiempo de espera ≥60 s y nunca cortes la alimentación durante una actualización, ya que la imagen quedaría congelada en un estado intermedio.
- **Valores de registro**: la secuencia siguiente es el conjunto verificado en hardware incluido en `Driver_GDEB0709E01` de Seeed_GFX2 (heredado del panel relacionado T133A01 de 13,3" y validado en hardware de Seeed). El ejemplo del fabricante Good Display difiere en cuatro registros (0x74, 0x50, 0x06/0x05, 0xA5); esos valores solo están verificados en la placa portadora de 5 V del fabricante. Ten presentes los primeros valores alternativos documentados si la pantalla no se enciende después de medir las líneas de alimentación de la bomba.

## Crear el proyecto

```bash
idf.py create-project epaper_709_idf
cd epaper_709_idf
idf.py set-target esp32s3
```

### sdkconfig

Añade lo siguiente a `sdkconfig.defaults` y ejecuta `idf.py set-target esp32s3` (o elimina `sdkconfig` y vuelve a compilar) para que se apliquen los valores predeterminados. Se utilizan 80 MHz para la PSRAM porque el modo octal a 120 MHz depende de `CONFIG_IDF_EXPERIMENTAL_FEATURES` en las versiones actuales de ESP-IDF v5.x y, sin esta opción, recurre silenciosamente a una configuración alternativa:

```
CONFIG_IDF_TARGET="esp32s3"
CONFIG_SPIRAM=y
CONFIG_SPIRAM_MODE_OCT=y
CONFIG_SPIRAM_SPEED_80M=y
CONFIG_ESP_CONSOLE_USB_SERIAL_JTAG=y
CONFIG_ESPTOOLPY_FLASHSIZE_16MB=y
```

:::tip
El búfer de fotogramas de 1200×1600 solo cabe si la PSRAM octal está activada. Si `heap_caps_malloc(..., MALLOC_CAP_SPIRAM)` devuelve NULL, ejecuta `idf.py menuconfig` y comprueba **Component config → ESP PSRAM → Support for external, SPI-connected RAM** (modo octal + 80 MHz) y **Serial flasher config → Flash size = 16MB**.
:::

### Estructura del proyecto

```
epaper_709_idf/
├── CMakeLists.txt
├── main/
│   ├── CMakeLists.txt          # build script
│   ├── main.c                  # app entry + frame buffer painting
│   ├── epaper_709inch_display.h # panel driver (this cookbook)
│   └── epaper_709inch_display.c
```

`main/CMakeLists.txt`:

```cmake
idf_component_register(SRCS "main.c" "epaper_709inch_display.c"
                       INCLUDE_DIRS ".")
```

## El controlador del panel

Crea `main/epaper_709inch_display.h`:

<details>

<summary>epaper_709inch_display.h — definiciones de pines y API</summary>

```cpp
#pragma once
#include <stdint.h>
#include <stdbool.h>
#include <stddef.h>
#include "esp_err.h"

#define PANEL_WIDTH   1200
#define PANEL_HEIGHT  1600
#define PANEL_CS1     44   // primary COG
#define PANEL_CS2     41   // secondary COG
#define PANEL_DC      10
#define PANEL_RST     38
#define PANEL_EN      43
#define PANEL_BUSY    4    // ready = high
#define PANEL_MOSI    9
#define PANEL_SCLK    7

// Front-panel keys (active low, external pull-ups)
#define KEY1_GPIO     2    // refresh current page
#define KEY2_GPIO     3    // next page
#define KEY3_GPIO     5    // previous page

#define SPI_WRITE_HZ  (10 * 1000 * 1000)

// Panel nibble codes
enum {
    EPD_BLACK  = 0x0,
    EPD_WHITE  = 0x1,
    EPD_YELLOW = 0x2,
    EPD_RED    = 0x3,
    EPD_BLUE   = 0x5,
    EPD_GREEN  = 0x6,
};

esp_err_t epd_init(void);
esp_err_t epd_push_frame(const uint8_t *frame4bpp, size_t len); // len = 960000
esp_err_t epd_refresh(void);        // PON -> DRF -> POF, blocks ~27 s
void      epd_power_off(void);
void      epd_deep_sleep(void);
```

</details>

Crea `main/epaper_709inch_display.c`. Este archivo reproduce la secuencia de registros de `Driver_GDEB0709E01` de Seeed_GFX2, verificada en hardware:

<details>

<summary>epaper_709inch_display.c — controlador del panel</summary>

```cpp
#include "epaper_709inch_display.h"
#include <string.h>
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"
#include "driver/gpio.h"
#include "driver/spi_master.h"
#include "esp_err.h"
#include "esp_log.h"

static const char *TAG = "epd709";

static spi_device_handle_t s_spi;

// ---- low level helpers ------------------------------------------------

static void cs_assert(int gpio, bool active)
{
    gpio_set_level(gpio, active ? 0 : 1); // chip selects are active low
}

static void write_cmd_cs(uint8_t cs1_active, uint8_t cs2_active,
                         uint8_t cmd, const uint8_t *data, size_t len)
{
    cs_assert(PANEL_CS1, cs1_active);
    cs_assert(PANEL_CS2, cs2_active);
    gpio_set_level(PANEL_DC, 0);            // command phase
    spi_transaction_t t = { .length = 8, .tx_buffer = &cmd };
    ESP_ERROR_CHECK(spi_device_polling_transmit(s_spi, &t));
    if (len) {
        gpio_set_level(PANEL_DC, 1);        // data phase
        t.length = len * 8;
        t.tx_buffer = data;
        ESP_ERROR_CHECK(spi_device_transmit(s_spi, &t));
    }
    cs_assert(PANEL_CS1, false);
    cs_assert(PANEL_CS2, false);
}

// Primary COG only
static void w_p(uint8_t cmd, const uint8_t *d, size_t n) { write_cmd_cs(1, 0, cmd, d, n); }
// Secondary COG only
static void w_s(uint8_t cmd, const uint8_t *d, size_t n) { write_cmd_cs(0, 1, cmd, d, n); }
// Both COGs
static void w_b(uint8_t cmd, const uint8_t *d, size_t n) { write_cmd_cs(1, 1, cmd, d, n); }

static void busy_wait(void)
{
    // BUSY is asserted after PON/DRF/POF; ready = HIGH. Full refresh is
    // ~27 s at 25 C, so use a generous timeout. Never power-cut mid-refresh.
    vTaskDelay(pdMS_TO_TICKS(10));
    int waited = 0;
    while (gpio_get_level(PANEL_BUSY) == 0) {
        vTaskDelay(pdMS_TO_TICKS(100));
        waited += 100;
        if (waited > 60000) {
            ESP_LOGE(TAG, "BUSY timeout after %d ms", waited);
            break;
        }
    }
}

// ---- init -------------------------------------------------------------

esp_err_t epd_init(void)
{
    // Panel power enable
    gpio_config_t io_out = {
        .pin_bit_mask = (1ULL << PANEL_EN) | (1ULL << PANEL_RST) |
                        (1ULL << PANEL_DC)  | (1ULL << PANEL_CS1) |
                        (1ULL << PANEL_CS2),
        .mode = GPIO_MODE_OUTPUT,
    };
    ESP_ERROR_CHECK(gpio_config(&io_out));
    gpio_config_t io_in = {
        .pin_bit_mask = 1ULL << PANEL_BUSY,
        .mode = GPIO_MODE_INPUT,
        .pull_up_en = GPIO_PULLUP_ENABLE,   // ready = HIGH per module spec
    };
    ESP_ERROR_CHECK(gpio_config(&io_in));

    gpio_set_level(PANEL_EN, 1);
    vTaskDelay(pdMS_TO_TICKS(10));

    // SPI bus: 4-wire, write-only, mode 0
    spi_bus_config_t buscfg = {
        .mosi_io_num = PANEL_MOSI,
        .miso_io_num = -1,
        .sclk_io_num = PANEL_SCLK,
        .quadwp_io_num = -1,
        .quadhd_io_num = -1,
        .max_transfer_sz = 4096,
    };
    spi_device_interface_config_t devcfg = {
        .clock_speed_hz = SPI_WRITE_HZ,
        .mode = 0,
        .spics_io_num = -1,                 // CS handled manually (dual COG)
        .queue_size = 4,
    };
    ESP_ERROR_CHECK(spi_bus_initialize(SPI2_HOST, &buscfg, SPI_DMA_CH_AUTO));
    ESP_ERROR_CHECK(spi_bus_add_device(SPI2_HOST, &devcfg, &s_spi));

    // Hardware reset (both COGs share the RST line)
    gpio_set_level(PANEL_RST, 0);
    vTaskDelay(pdMS_TO_TICKS(20));
    gpio_set_level(PANEL_RST, 1);
    vTaskDelay(pdMS_TO_TICKS(20));
    busy_wait();

    // Register sequence — Seeed_GFX2 Driver_GDEB0709E01, hardware-verified
    static const uint8_t r74[] = {0x00,0x0C,0x0C,0xD9,0xDD,0xDD,0x15,0x15,0x55}; // BOE panel analog timing
    static const uint8_t rf0[] = {0x49,0x55,0x13,0x5D,0x05,0x10};                // booster soft start
    static const uint8_t psr[] = {0xDF,0x69};                                    // panel setting
    static const uint8_t dcdc[] = {0x44,0x54,0x00};                              // undocumented DC-DC (RA5_DCDC)
    static const uint8_t cdi[]  = {0x37};                                        // VCOM & data interval
    static const uint8_t r60[] = {0x03,0x03};                                    // resolver
    static const uint8_t r86[] = {0x10};                                         // internal temperature sensor
    static const uint8_t pws[] = {0x22};                                         // power saving
    static const uint8_t tres[] = {0x04,0xB0,0x03,0x20};                         // active window 1200x1600
    static const uint8_t pwr[] = {0x0F,0x00,0x28,0x2C,0x28,0x38};                // power setting
    static const uint8_t rb6[] = {0x07};                                         // booster enable
    static const uint8_t btst[] = {0xE0,0x20};                                   // booster soft start 2
    static const uint8_t rb7[] = {0x01};
    static const uint8_t rb0[] = {0x01};
    static const uint8_t rb1[] = {0x02};

    w_p(0x74, r74, sizeof(r74));
    w_b(0xF0, rf0, sizeof(rf0)); vTaskDelay(pdMS_TO_TICKS(10));
    w_b(0x00, psr, sizeof(psr)); vTaskDelay(pdMS_TO_TICKS(10));
    w_p(0xA5, dcdc, sizeof(dcdc)); vTaskDelay(pdMS_TO_TICKS(10));
    w_b(0x50, cdi, sizeof(cdi)); vTaskDelay(pdMS_TO_TICKS(10));
    w_b(0x60, r60, sizeof(r60)); vTaskDelay(pdMS_TO_TICKS(10));
    w_b(0x86, r86, sizeof(r86)); vTaskDelay(pdMS_TO_TICKS(10));
    w_b(0xE3, pws, sizeof(pws)); vTaskDelay(pdMS_TO_TICKS(10));
    w_b(0x61, tres, sizeof(tres)); vTaskDelay(pdMS_TO_TICKS(10));
    w_p(0x01, pwr, sizeof(pwr)); vTaskDelay(pdMS_TO_TICKS(10));
    w_p(0xB6, rb6, sizeof(rb6)); vTaskDelay(pdMS_TO_TICKS(10));
    w_p(0x06, btst, sizeof(btst)); vTaskDelay(pdMS_TO_TICKS(10));
    w_p(0xB7, rb7, sizeof(rb7)); vTaskDelay(pdMS_TO_TICKS(10));
    w_p(0x05, btst, sizeof(btst)); vTaskDelay(pdMS_TO_TICKS(10));
    w_p(0xB0, rb0, sizeof(rb0));
    w_p(0xB1, rb1, sizeof(rb1));

    ESP_LOGI(TAG, "panel init done");
    return ESP_OK;
}

// ---- frame push -------------------------------------------------------

// Map an RGB565-ish nibble to the panel nibble code (same table as the
// vendor example: BLACK=0x00 WHITE=0x11 YELLOW=0x22 RED=0x33 BLUE=0x55
// GREEN=0x66 after conversion).
static inline uint8_t color_to_panel(uint8_t nibble)
{
    switch (nibble & 0x0F) {
        case 0x0: return 0x00; // black
        case 0x1: return 0x01; // white  (panel value 0x11 >> 4 == 0x01)
        case 0x2: return 0x02; // yellow
        case 0x3: return 0x03; // red
        case 0x5: return 0x05; // blue
        case 0x6: return 0x06; // green
        default:  return 0x01;
    }
}

esp_err_t epd_push_frame(const uint8_t *frame4bpp, size_t len)
{
    if (len < (size_t)PANEL_WIDTH * PANEL_HEIGHT / 2) return ESP_ERR_INVALID_ARG;

    // CCSET must be re-broadcast before EVERY data push (OTP group select)
    static const uint8_t ccset = 0x01;
    w_b(0xE0, &ccset, 1);
    busy_wait();

    // 0x10 = start data transfer. The two COGs each own half the rows;
    // for every 1200-px row, COG1 gets bytes [0,300) and COG2 [300,600).
    // The 0x10 command AND all 1600 rows must live inside ONE CS window
    // per COG (matches Seeed_GFX2 beginWrite/writeCommand/writeData/
    // endWrite) — de-asserting CS between command and data breaks the DTM
    // frame and the panel shows garbage.
    const size_t half_bytes  = PANEL_WIDTH / 4;              // 300
    const size_t row_bytes   = PANEL_WIDTH / 2;              // 600
    uint8_t chunk[300];

    for (uint8_t chip = 0; chip < 2; ++chip) {
        cs_assert(PANEL_CS1, chip == 0);
        cs_assert(PANEL_CS2, chip == 1);

        gpio_set_level(PANEL_DC, 0);                         // command phase
        static const uint8_t dtm = 0x10;
        spi_transaction_t t = { .length = 8, .tx_buffer = &dtm };
        ESP_ERROR_CHECK(spi_device_polling_transmit(s_spi, &t));

        gpio_set_level(PANEL_DC, 1);                         // data phase, CS held
        for (uint16_t row = 0; row < PANEL_HEIGHT; ++row) {
            const uint8_t *src = frame4bpp + (size_t)row * row_bytes
                               + (size_t)chip * half_bytes;
            for (size_t i = 0; i < half_bytes; ++i) {
                chunk[i] = (color_to_panel(src[i] >> 4) << 4)
                         |  color_to_panel(src[i]);
            }
            t.length = sizeof(chunk) * 8;
            t.tx_buffer = chunk;
            ESP_ERROR_CHECK(spi_device_transmit(s_spi, &t));
        }

        cs_assert(PANEL_CS1, false);
        cs_assert(PANEL_CS2, false);
    }
    return ESP_OK;
}

// ---- refresh / power --------------------------------------------------

esp_err_t epd_refresh(void)
{
    static const uint8_t drf = 0x01;
    static const uint8_t pof = 0x00;
    w_b(0x04, NULL, 0); busy_wait(); vTaskDelay(pdMS_TO_TICKS(30));  // power on
    w_b(0x12, &drf, 1); busy_wait(); vTaskDelay(pdMS_TO_TICKS(30));  // display refresh
    w_b(0x02, &pof, 1); busy_wait(); vTaskDelay(pdMS_TO_TICKS(30));  // power off
    return ESP_OK;
}

void epd_power_off(void)
{
    static const uint8_t pof = 0x00;
    w_b(0x02, &pof, 1);
    busy_wait();
    gpio_set_level(PANEL_EN, 0);
}

void epd_deep_sleep(void)
{
    // 0x07+0xA5 deep sleep; wake requires a hardware reset (epd_init)
    static const uint8_t sleep_code = 0xA5;
    w_p(0x07, &sleep_code, 1);
    busy_wait();
    gpio_set_level(PANEL_EN, 0);
}
```

</details>

## Ejemplo 1: Prueba de pantalla

Una demostración inicial mínima: el nombre del kit en letras grandes y una fila de seis muestras de tinta, dibujados con una pequeña fuente de mapa de bits de 5×7 integrada, sin archivos de fuentes ni LVGL. Prueba ambas mitades COG y las seis tintas en una sola actualización.

Crea `main/main.c`:

<details>

<summary>main.c — ejemplo completo</summary>

```cpp
#include <string.h>
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"
#include "esp_heap_caps.h"
#include "esp_log.h"
#include "epaper_709inch_display.h"

static const char *TAG = "app";

// ---- tiny 5x7 bitmap font (uppercase + digits) --------------------------
// Each byte: bit 4 = leftmost column, 7 rows.
typedef struct { char c; uint8_t rows[7]; } glyph_t;
static const glyph_t s_font[] = {
    {'A',{0x0E,0x11,0x11,0x1F,0x11,0x11,0x11}},
    {'B',{0x1E,0x11,0x11,0x1E,0x11,0x11,0x1E}},
    {'C',{0x0E,0x11,0x10,0x10,0x10,0x11,0x0E}},
    {'D',{0x1C,0x12,0x11,0x11,0x11,0x12,0x1C}},
    {'E',{0x1F,0x10,0x10,0x1E,0x10,0x10,0x1F}},
    {'F',{0x1F,0x10,0x10,0x1E,0x10,0x10,0x10}},
    {'G',{0x0E,0x11,0x10,0x13,0x11,0x11,0x0E}},
    {'H',{0x11,0x11,0x11,0x1F,0x11,0x11,0x11}},
    {'M',{0x11,0x1B,0x15,0x15,0x11,0x11,0x11}},
    {'N',{0x11,0x19,0x15,0x13,0x11,0x11,0x11}},
    {'P',{0x1E,0x11,0x11,0x1E,0x10,0x10,0x10}},
    {'V',{0x11,0x11,0x11,0x11,0x11,0x0A,0x04}},
    {'X',{0x11,0x11,0x0A,0x04,0x0A,0x11,0x11}},
    {'I',{0x0E,0x04,0x04,0x04,0x04,0x04,0x0E}},
    {'K',{0x11,0x12,0x14,0x18,0x14,0x12,0x11}},
    {'L',{0x10,0x10,0x10,0x10,0x10,0x10,0x1F}},
    {'O',{0x0E,0x11,0x11,0x11,0x11,0x11,0x0E}},
    {'R',{0x1E,0x11,0x11,0x1E,0x14,0x12,0x11}},
    {'S',{0x0F,0x10,0x10,0x0E,0x01,0x01,0x1E}},
    {'T',{0x1F,0x04,0x04,0x04,0x04,0x04,0x04}},
    {'U',{0x11,0x11,0x11,0x11,0x11,0x11,0x0E}},
    {'W',{0x11,0x11,0x11,0x15,0x15,0x15,0x0A}},
    {'Y',{0x11,0x11,0x0A,0x04,0x04,0x04,0x04}},
    {'0',{0x0E,0x11,0x13,0x15,0x19,0x11,0x0E}},
    {'1',{0x04,0x0C,0x04,0x04,0x04,0x04,0x0E}},
    {'2',{0x0E,0x11,0x01,0x06,0x08,0x10,0x1F}},
    {'3',{0x1F,0x02,0x04,0x02,0x01,0x11,0x0E}},
    {'6',{0x06,0x08,0x10,0x1E,0x11,0x11,0x0E}},
    {'7',{0x1F,0x01,0x02,0x04,0x08,0x08,0x08}},
    {'9',{0x0E,0x11,0x11,0x0F,0x01,0x02,0x0C}},
    {'-',{0x00,0x00,0x00,0x0E,0x00,0x00,0x00}},
    {'=',{0x00,0x00,0x1F,0x00,0x1F,0x00,0x00}},
    {'.',{0x00,0x00,0x00,0x00,0x00,0x0C,0x0C}},
    {'\"',{0x0A,0x0A,0x00,0x00,0x00,0x00,0x00}},
};

// ---- drawing helpers (4bpp frame, one nibble per pixel) -----------------

static void put_pixel(uint8_t *f, int x, int y, uint8_t color)
{
    uint8_t *b = &f[(size_t)y * (PANEL_WIDTH / 2) + x / 2];
    if (x & 1) *b = (*b & 0xF0) | (color & 0x0F);          // odd  = low nibble
    else       *b = (*b & 0x0F) | ((color & 0x0F) << 4);   // even = high nibble
}

static void fill_rect(uint8_t *f, int x0, int y0, int w, int h, uint8_t color)
{
    for (int y = y0; y < y0 + h; ++y)
        for (int x = x0; x < x0 + w; ++x)
            put_pixel(f, x, y, color);
}

static void draw_str(uint8_t *f, int x, int y, const char *s,
                     int scale, uint8_t color)
{
    for (; *s; ++s, x += 6 * scale) {
        const glyph_t *g = NULL;
        for (size_t i = 0; i < sizeof(s_font) / sizeof(s_font[0]); ++i)
            if (s_font[i].c == *s) { g = &s_font[i]; break; }
        if (!g) continue;
        for (int row = 0; row < 7; ++row)
            for (int col = 0; col < 5; ++col)
                if (g->rows[row] & (0x10 >> col))
                    fill_rect(f, x + col * scale, y + row * scale,
                              scale, scale, color);
    }
}

static void draw_str_centered(uint8_t *f, int y, const char *s,
                              int scale, uint8_t color)
{
    int w = (int)strlen(s) * 6 * scale - scale;
    draw_str(f, (PANEL_WIDTH - w) / 2, y, s, scale, color);
}

void app_main(void)
{
    const size_t frame_len = (size_t)PANEL_WIDTH * PANEL_HEIGHT / 2;
    // 1200x1600 / 2 = 960000 bytes — must come from Octal PSRAM
    uint8_t *frame = heap_caps_malloc(frame_len, MALLOC_CAP_SPIRAM | MALLOC_CAP_8BIT);
    if (!frame) {
        ESP_LOGE(TAG, "PSRAM alloc failed — check sdkconfig");
        return;
    }

    ESP_ERROR_CHECK(epd_init());

    // White background (nibble 0x1 = white)
    memset(frame, 0x11, frame_len);

    draw_str_centered(frame, 400, "7.09\" SPECTRA 6", 6, EPD_BLACK);
    draw_str_centered(frame, 520, "COLOR EPAPER DIY KIT", 4, EPD_RED);
    draw_str_centered(frame, 620, "ESP-IDF DEMO", 3, EPD_BLACK);

    // Six ink swatches with 2 px black frames (so WHITE shows on white bg)
    static const uint8_t inks[6] = {EPD_BLACK, EPD_WHITE, EPD_RED,
                                    EPD_YELLOW, EPD_BLUE, EPD_GREEN};
    const int sw = 170, gap = 24;
    const int sx = (PANEL_WIDTH - (6 * sw + 5 * gap)) / 2;
    for (int i = 0; i < 6; ++i) {
        const int x = sx + i * (sw + gap);
        fill_rect(frame, x - 2, 900, sw + 4, sw + 4, EPD_BLACK);
        fill_rect(frame, x, 902, sw, sw, inks[i]);
    }

    ESP_LOGI(TAG, "pushing frame (%.1f MB from PSRAM)...", frame_len / 1024.0 / 1024.0);
    ESP_ERROR_CHECK(epd_push_frame(frame, frame_len));

    ESP_LOGI(TAG, "refreshing (~27 s at 25 C)...");
    ESP_ERROR_CHECK(epd_refresh());
    ESP_LOGI(TAG, "done");

    epd_deep_sleep();
    free(frame);
}
```

</details>

Resultado esperado: después de unos 30 s, la pantalla muestra el nombre del kit en dos tamaños de letra y la fila de muestras de las seis tintas. Si una muestra aparece en la mitad incorrecta de la pantalla, los dos COG están intercambiados: comprueba primero el cableado de CS1/CS2. No apagues y vuelvas a encender el dispositivo mientras BUSY esté activo.

### Compilar y flashear

```bash
idf.py build
idf.py flash monitor   # console comes out of USB-Serial-JTAG on the same USB-C cable
```

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/11_idf_example1_display_test.jpg" style={{width:400, height:'auto'}}/></div>

## Ejemplo 2: Cambio de página con las teclas frontales

El kit tiene tres teclas en el borde superior de la placa EE02: KEY1 (GPIO2), KEY2 (GPIO3) y KEY3 (GPIO5), todas activas en nivel bajo y con resistencias pull-up externas. Este ejemplo dibuja una página numerada y permite cambiar entre tres páginas con KEY2 (siguiente) y KEY3 (anterior), igual que el firmware del kit. Cada cambio de página requiere una actualización completa de unos 27 s; el papel electrónico está pensado para actualizaciones poco frecuentes, no para animaciones, por lo que el ejemplo bloquea las entradas mientras se realiza una actualización.

El código de pintura y dibujo es el mismo que en el Ejemplo 1 (tabla de fuentes, `put_pixel`, `fill_rect`, `draw_str`, `draw_str_centered`): consérvalo y añade `#include "driver/gpio.h"` al principio del archivo. El manejo de teclas y la lógica de páginas sustituyen a `app_main`:


<details>

<summary>main.c — manejo de teclas y lógica de páginas</summary>

```cpp
#include "driver/gpio.h"   // add at the top of main.c

// Keys are active low with external pull-ups
static bool key_pressed(int gpio)
{
    return gpio_get_level(gpio) == 0;
}

static void draw_page(uint8_t *f, int page)
{
    memset(f, 0x11, (size_t)PANEL_WIDTH * PANEL_HEIGHT / 2);  // white bg

    static const char *titles[] = {"PAGE ONE", "PAGE TWO", "PAGE THREE"};
    char num[7] = "PAGE 0";
    num[5] = '1' + page;               // '0' sits at num[5]; keep num[6] = '\0'

    draw_str_centered(f, 500, titles[page], 6, EPD_BLACK);
    draw_str_centered(f, 650, num, 4, EPD_RED);
    draw_str_centered(f, 800, "KEY2 = NEXT - KEY3 = PREV", 3, EPD_BLUE);
}

void app_main(void)
{
    // Key GPIOs: internal pull-ups enabled here, plus external pull-ups on the board
    const gpio_num_t keys[] = {KEY1_GPIO, KEY2_GPIO, KEY3_GPIO};
    for (int i = 0; i < 3; ++i) {
        gpio_reset_pin(keys[i]);
        gpio_set_direction(keys[i], GPIO_MODE_INPUT);
        gpio_set_pull_mode(keys[i], GPIO_PULLUP_ONLY);
    }

    const size_t frame_len = (size_t)PANEL_WIDTH * PANEL_HEIGHT / 2;
    uint8_t *frame = heap_caps_malloc(frame_len, MALLOC_CAP_SPIRAM | MALLOC_CAP_8BIT);
    if (!frame) {
        ESP_LOGE(TAG, "PSRAM alloc failed — check sdkconfig");
        return;
    }
    ESP_ERROR_CHECK(epd_init());

    int page = 0;
    draw_page(frame, page);
    ESP_ERROR_CHECK(epd_push_frame(frame, frame_len));
    ESP_ERROR_CHECK(epd_refresh());

    while (true) {
        bool next = key_pressed(KEY2_GPIO);
        bool prev = key_pressed(KEY3_GPIO);
        if (!next && !prev) { vTaskDelay(pdMS_TO_TICKS(50)); continue; }

        page = (page + (next ? 1 : -1) + 3) % 3;
        ESP_LOGI(TAG, "flipping to page %d", page + 1);

        draw_page(frame, page);
        ESP_ERROR_CHECK(epd_push_frame(frame, frame_len));
        ESP_ERROR_CHECK(epd_refresh());   // blocks ~27 s; input ignored

        // Debounce: wait for the key to be released before re-reading
        while (key_pressed(KEY2_GPIO) || key_pressed(KEY3_GPIO))
            vTaskDelay(pdMS_TO_TICKS(50));
    }
}
```

</details>

`epd_refresh()` también controla la entrada: mientras bloquea la ejecución durante unos 27 s, las pulsaciones de teclas simplemente no se leen, por lo que un cambio de página nunca puede interrumpirse a mitad de la actualización. Aquí KEY1 queda sin asignar; un buen ejercicio es vincularla a una acción para «volver a dibujar la página actual» o a `epd_deep_sleep()` para un proyecto alimentado por batería.

### Compilar y flashear

Vuelve a compilar y flashear con los mismos comandos que en el Ejemplo 1: primero `idf.py build` y luego `idf.py flash monitor`. Observa el monitor: cada pulsación de tecla registra `flipping to page N` antes de que comience la actualización.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/12_idf_example2_page_flip.png" style={{width:400, height:'auto'}}/></div>

## Notas para aplicaciones reales

- **La actualización parcial no está disponible** en este panel mediante formas de onda OTP; cada `epd_refresh()` es una actualización completa de unos 27 s. Diseña tu interfaz para una frecuencia de actualización baja (paneles de control, marcos de fotos, paneles de estado) en lugar de animaciones.
- **Botones**: KEY1/KEY2/KEY3 en el borde superior del kit corresponden a GPIO2/GPIO3/GPIO5 (activos en nivel bajo, con resistencias pull-up externas). Para leerlos basta con `gpio_get_level()`, sin necesidad de ninguna biblioteca.

## Recursos

- **[PDF]** [Hoja de datos del módulo de pantalla E-Ink Spectra 6 de 7,09"](https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/res/709_E6_eInk_Display_module_Datasheet.pdf)
- **[PDF]** [Esquema de Seeed Studio XIAO ePaper Display EE02](https://files.seeedstudio.com/wiki/Epaper/EE02/XIAO_ePaper_Display_Board_EE02_V1.11_261116.pdf.pdf)

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diferentes tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para adaptarnos a diferentes preferencias y necesidades.

<div class="table-center">
  <div class="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" class="button_forum"></a> 
  <a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
  </div>

  <div class="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a> 
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
  </div>
</div>
