---
description: Cookbook nativo do ESP-IDF para o kit DIY de ePaper colorido de alta resolução de 7,09" — controle o painel GDEB0709E01 Spectra 6 diretamente pelo ESP32-S3 (XIAO ESP32-S3 Plus na EE02) com o driver spi_master, buffer de quadro na PSRAM e a sequência completa de registradores de alimentação e atualização.
title: Cookbook do ESP-IDF
keywords:
  - tela ePaper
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
url: https://wiki.seeedstudio.com/pt-br/7inch09_epaper_kit_with_esp_idf/
---

# Cookbook do ESP-IDF: kit DIY de ePaper colorido de alta resolução de 7,09"

:::tip Procurando o ESPHome?
Esta página é o **manual de operação do ESP-IDF específico para o kit de 7,09"**, com foco nas particularidades deste hardware — os conceitos básicos do ESP-IDF, como instalação e gravação, são abordados no [guia oficial de introdução](https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/get-started/) da Espressif.  
Prefere o **ESPHome** (configuração YAML em vez de código de driver em C e integração pronta com o Home Assistant)? Consulte **[Trabalhe com o ESPHome](/pt-br/EE04_with_esphome_advanced)**.
:::

## Introdução ao ESP-IDF

O ESP-IDF (Espressif IoT Development Framework) é o framework oficial de desenvolvimento da Espressif para chips da série ESP32. Ele opera em um nível abaixo do Arduino: sem camada de compatibilidade, com acesso direto às tarefas do FreeRTOS, ao driver `spi_master`, ao gerenciamento de energia e a todos os periféricos oferecidos pelo ESP32-S3. Para projetos que exigem temporização precisa, binários pequenos ou controle de hardware adequado à produção, o ESP-IDF é a opção nativa — este cookbook o utiliza para controlar o painel diretamente pelo driver mestre SPI, com a mesma sequência de registradores do driver Arduino do Seeed_GFX2, verificado em hardware.

## O que você vai criar

O kit DIY de 7,09" combina a **placa controladora EE02** (XIAO ESP32-S3 Plus) com um painel **Good Display GDEB0709E01** — um ePaper Spectra™ 6 de seis cores e 1200×1600 com **arquitetura de COG duplo**: dois chips controladores (NT61522 + EK73601), cada um controlando metade das linhas, endereçados por dois sinais de seleção de chip no mesmo barramento SPI de 4 fios. No ESP-IDF, você tem controle total desse fluxo: um buffer de quadro de 4 bpp na PSRAM Octal, inicialização direta no nível dos registradores e desligamento da alimentação entre atualizações.

Dois exemplos neste cookbook demonstram o que o kit pode fazer com o ESP-IDF nativo:

1. **Teste da tela** — desenha o nome do kit em letras grandes e uma linha de amostras das seis cores com uma pequena fonte bitmap e, em seguida, inicia uma atualização completa (~27 s a 25°C). Confirma o funcionamento das duas metades do COG e das seis cores.
2. **Troca de páginas com as teclas** — lê as teclas do painel frontal (KEY1/KEY2/KEY3 nos GPIO2/3/5, com KEY2 e KEY3 configuradas no exemplo) e alterna entre páginas numeradas, mostrando como a tela e os periféricos integrados funcionam juntos em uma aplicação real.

## Preparação do hardware

- Um computador com **ESP-IDF v5.x** instalado ([guia de configuração](https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/get-started/))
- Cabo de dados USB-C

### Mapeamento de pinos

A EE02 conecta o painel ao XIAO ESP32-S3 Plus da seguinte forma (números GPIO diretos, verificados com o esquema da EE02 V1.11 e as configurações de placa do Seeed_GFX2):

| Sinal | GPIO | Observação |
| :--- | :--- | :--- |
| CS1 (COG primário) | GPIO44 | Divisão de linhas: controlador primário |
| CS2 (COG secundário) | GPIO41 | Divisão de linhas: controlador secundário |
| DC (dados/comando) | GPIO10 | Nível alto = dados |
| RST (reinicialização do painel) | GPIO38 | Ativo em nível baixo |
| EN (alimentação do painel) | GPIO43 | Nível alto = alimentado |
| BUSY | GPIO4 | Pronto = **nível alto** (pull-up externo) |
| MOSI | GPIO9 | XIAO D10 |
| SCLK | GPIO7 | XIAO D8 |
| MISO | — | Não conectado (barramento somente de escrita) |

:::caution
GPIO43/44 são os pinos UART TX/RX padrão do ESP32-S3. Como o painel os utiliza para EN e CS1, os logs seriais pela UART0 ficam indisponíveis quando o painel está conectado — o código abaixo redireciona a saída do console para a porta **USB-Serial-JTAG** (que usa o mesmo conector USB-C utilizado para gravação). O kit já vem configurado dessa forma; não é necessário comprar nada adicional.
:::

### Informações essenciais sobre o painel

- **Resolução**: 1200×1600, 4 bpp compactados (um nibble = um pixel) → **buffer de quadro de 960 KB**. Ele não cabe na SRAM interna, portanto deve ficar na **PSRAM Octal** (8 MB no XIAO ESP32-S3 Plus).
- **Seis cores** são codificadas como nibbles do painel: preto `0x0`, branco `0x1`, amarelo `0x2`, vermelho `0x3`, azul `0x5`, verde `0x6`.
- **As formas de onda ficam na OTP do COG**: não é necessário carregar uma LUT pelo host. `CCSET (0xE0) = 0x01` seleciona o grupo de formas de onda da OTP e deve ser reenviado a ambos os controladores antes de cada envio de dados.
- **Atualização completa ≈ 27 s a 25°C** (mais lenta próximo de 0°C). BUSY é ativado após PON/DRF/POF; consulte seu estado com um tempo limite de ≥60 s e nunca corte a alimentação durante a atualização — caso contrário, o quadro ficará congelado em um estado intermediário.
- **Valores dos registradores**: a sequência abaixo é o conjunto verificado em hardware fornecido no `Driver_GDEB0709E01` do Seeed_GFX2 (adaptado do painel semelhante T133A01 de 13,3" e validado no hardware da Seeed). O exemplo do fabricante Good Display difere em quatro registradores (0x74, 0x50, 0x06/0x05, 0xA5); esses valores foram verificados apenas na placa de suporte de 5 V do fabricante — tenha em mente os valores documentados como primeira alternativa caso a tela não ligue após a medição das linhas de alimentação da bomba.

## Crie o projeto

```bash
idf.py create-project epaper_709_idf
cd epaper_709_idf
idf.py set-target esp32s3
```

### sdkconfig

Insira o seguinte em `sdkconfig.defaults` e execute `idf.py set-target esp32s3` (ou exclua `sdkconfig` e compile novamente) para que os padrões entrem em vigor. A PSRAM usa 80 MHz porque o modo Octal de 120 MHz depende de `CONFIG_IDF_EXPERIMENTAL_FEATURES` nas versões atuais do ESP-IDF v5.x e, sem essa opção, retorna silenciosamente a uma configuração alternativa:

```
CONFIG_IDF_TARGET="esp32s3"
CONFIG_SPIRAM=y
CONFIG_SPIRAM_MODE_OCT=y
CONFIG_SPIRAM_SPEED_80M=y
CONFIG_ESP_CONSOLE_USB_SERIAL_JTAG=y
CONFIG_ESPTOOLPY_FLASHSIZE_16MB=y
```

:::tip
O buffer de quadro de 1200×1600 só cabe se a PSRAM Octal estiver ativada. Se `heap_caps_malloc(..., MALLOC_CAP_SPIRAM)` retornar NULL, execute `idf.py menuconfig` e verifique **Component config → ESP PSRAM → Support for external, SPI-connected RAM** (modo Octal + 80 MHz) e **Serial flasher config → Flash size = 16MB**.
:::

### Estrutura do projeto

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

## O driver do painel

Crie `main/epaper_709inch_display.h`:

<details>

<summary>epaper_709inch_display.h — definições de pinos e API</summary>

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

Crie `main/epaper_709inch_display.c`. Ele reproduz a sequência de registradores do `Driver_GDEB0709E01` do Seeed_GFX2, verificado em hardware:

<details>

<summary>epaper_709inch_display.c — driver do painel</summary>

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

## Exemplo 1: Teste de exibição

Uma demonstração inicial mínima: o nome do kit em letras grandes e uma fileira de seis amostras de tinta, desenhados com uma pequena fonte bitmap 5×7 incorporada — sem arquivos de fonte e sem LVGL. Ela testa as duas metades COG e as seis tintas em uma única atualização.

Crie `main/main.c`:

<details>

<summary>main.c — exemplo completo</summary>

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

Resultado esperado: após cerca de 30 s, a tela exibe o nome do kit em dois tamanhos de fonte e a fileira de amostras das seis tintas. Se uma amostra aparecer na metade errada da tela, os dois COGs estão invertidos — verifique primeiro as conexões CS1/CS2. Não desligue e ligue a alimentação enquanto BUSY estiver ativo.

### Compilar e gravar

```bash
idf.py build
idf.py flash monitor   # console comes out of USB-Serial-JTAG on the same USB-C cable
```

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/11_idf_example1_display_test.jpg" style={{width:400, height:'auto'}}/></div>

## Exemplo 2: Troca de páginas com os botões frontais

O kit tem três botões na borda superior da placa EE02 — KEY1 (GPIO2), KEY2 (GPIO3), KEY3 (GPIO5), todos ativos em nível baixo com resistores de pull-up externos. Este exemplo desenha uma página numerada e permite que KEY2 (próxima) / KEY3 (anterior) alternem entre três páginas, como no firmware original do kit. Cada troca de página exige uma atualização completa de cerca de 27 s — o papel eletrônico é destinado a atualizações pouco frequentes, não a animações —, portanto o exemplo bloqueia as entradas enquanto uma atualização está em andamento.

O código de pintura e desenho é o mesmo do Exemplo 1 (tabela de fontes, `put_pixel`, `fill_rect`, `draw_str`, `draw_str_centered`) — mantenha-o e adicione `#include "driver/gpio.h"` no início do arquivo. O tratamento dos botões e a lógica das páginas substituem `app_main`:


<details>

<summary>main.c — tratamento dos botões e lógica das páginas</summary>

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

`epd_refresh()` também funciona como bloqueio de entrada: enquanto bloqueia a execução por cerca de 27 s, os acionamentos dos botões simplesmente não são lidos, de modo que uma troca de página nunca pode ser interrompida durante a atualização. KEY1 não está associado a nenhuma ação aqui — um bom exercício é associá-lo a uma ação de "redesenhar a página atual" ou a `epd_deep_sleep()` em um projeto alimentado por bateria.

### Compilar e gravar

Compile e grave novamente usando os mesmos comandos do Exemplo 1 — `idf.py build` e depois `idf.py flash monitor`. Observe o monitor: cada acionamento de botão registra `flipping to page N` antes do início da atualização.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/12_idf_example2_page_flip.png" style={{width:400, height:'auto'}}/></div>

## Observações para aplicações reais

- **A atualização parcial não está disponível** neste painel por meio das formas de onda OTP; cada `epd_refresh()` é uma atualização completa de cerca de 27 s. Projete sua interface para atualizações pouco frequentes (painéis de controle, porta-retratos digitais, painéis de status), em vez de animações.
- **Botões**: KEY1/KEY2/KEY3 na borda superior do kit correspondem a GPIO2/GPIO3/GPIO5 (ativos em nível baixo, com resistores de pull-up externos). A leitura é feita diretamente com `gpio_get_level()` — nenhuma biblioteca é necessária.

## Recursos

- **[PDF]** [Folha de dados do módulo de tela E-Ink Spectra 6 de 7,09"](https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/res/709_E6_eInk_Display_module_Datasheet.pdf)
- **[PDF]** [Esquema da Seeed Studio XIAO ePaper Display EE02](https://files.seeedstudio.com/wiki/Epaper/EE02/XIAO_ePaper_Display_Board_EE02_V1.11_261116.pdf.pdf)

## Suporte técnico e discussão sobre produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diferentes formas de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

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
