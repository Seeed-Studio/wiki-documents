---
description: "Placa com WCH CH32X035G8U6 QingKe V4C RISC-V (48 MHz, 62 KB de Flash, 20 KB de SRAM), 18 GPIOs, 10 entradas ADC, 17 canais PWM, USB Type-C nativo, TinyUF2 e LED RGB."
title: Primeiros passos com Seeed Studio XIAO CH32X035
keywords:
  - XIAO CH32X035
  - CH32X035G8U6
  - Arduino IDE
  - TinyUF2
  - USB ISP
image: https://files.seeedstudio.com/wiki/seeed_logo/logo_2023.png
slug: /xiao-ch32x035-getting-started
last_update:
  date: 12/02/2026
  author: Seraphina
createdAt: '2026-12-10'
url: https://wiki.seeedstudio.com/pt-br/xiao-ch32x035-getting-started/
updatedAt: '2026-12-16'
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Primeiros passos com Seeed Studio XIAO CH32X035

<div style={{textAlign: 'center'}}>
  <img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-hero.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:600, maxWidth:'100%', height:'auto'}}/>
</div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank">
  <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
  </a>
</div><br></br>

## Introdução

Seeed Studio XIAO CH32X035 é uma placa de desenvolvimento RISC-V compacta que traz o microcontrolador WCH CH32X035G8U6 para o formato clássico XIAO. O microcontrolador possui um núcleo QingKe V4C de 32 bits que opera a até 48 MHz, USB nativo de velocidade máxima, um ADC de 12 bits e temporizadores de hardware com saída PWM. A placa também inclui um LED RGB endereçável e um circuito de medição da tensão da bateria para aplicações com sensores, periféricos USB e alimentação por bateria em espaços reduzidos.

### Características

- **Formato XIAO compacto.** O layout clássico XIAO disponibiliza interfaces comuns nas bordas da placa para sensores e placas de expansão.
- **RISC-V com USB nativo.** O CH32X035G8U6 combina um núcleo QingKe V4C RISC-V com suporte nativo a dispositivos USB de velocidade máxima.
- **Periféricos integrados.** Um LED RGB endereçável e um circuito de medição da tensão da bateria permitem a indicação de status e o monitoramento da bateria.

### Especificações

<div class="xiao-specifications">

| Produto | XIAO CH32X035 |
|---------|-----------|
| **Processador** | WCH CH32X035G8U6<br/>Núcleo QingKe V4C RISC-V, até 48 MHz |
| **RAM** | 20 KB de SRAM |
| **Flash** | 62 KB de Flash no chip (46 KB disponíveis para aplicações com o layout padrão do TinyUF2) |
| **LEDs** | 1 LED verde de usuário<br/>1 LED RGB endereçável |
| **Interfaces** | 18 GPIOs<br/>10 entradas ADC<br/>17 PWM<br/>1 UART (padrão)<br/>1 I²C<br/>1 SPI<br/>1 USB Type-C |
| **Botões** | 1 botão RESET<br/>1 botão BOOT |
| **Compatibilidade de software** | Arduino IDE, PlatformIO (framework Arduino) |

</div>

## Visão geral do hardware

### Frente

<div style={{textAlign:'center'}}><a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-front.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-front.png" alt="XIAO CH32X035 front pinout" loading="lazy" style={{width:1000,maxWidth:'100%',height:'auto'}}/></a></div>

### Verso

<div style={{textAlign:'center'}}><a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-back.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-back.png" alt="XIAO CH32X035 back pinout" loading="lazy" style={{width:1000,maxWidth:'100%',height:'auto'}}/></a></div>

## Mapa de pinos


<div class="xiao-pin-map">
  <table>
    <tr><th align="center">Pino XIAO</th><th align="center">Função</th><th align="center">Pino do chip</th><th align="center">Funções alternativas</th><th align="center">Descrição</th><th align="center">Nome no Arduino</th></tr>
    <tr><td align="center">5V</td><td align="center">VBUS</td><td align="center"></td><td align="center"></td><td align="center">Alimentação USB VBUS</td><td align="center"></td></tr>
    <tr><td align="center">GND</td><td align="center">GND</td><td align="center"></td><td align="center"></td><td align="center">Terra da alimentação</td><td align="center"></td></tr>
    <tr><td align="center">3V3</td><td align="center">3V3_OUT</td><td align="center"></td><td align="center"></td><td align="center">Saída de 3,3 V do regulador integrado</td><td align="center"></td></tr>
    <tr><td align="center">D0</td><td align="center">A0</td><td align="center">PA0</td><td align="center">TIM2_CH1</td><td align="center">GPIO, ADC AIN0, PWM</td><td align="center">0</td></tr>
    <tr><td align="center">D1</td><td align="center">A1</td><td align="center">PA1</td><td align="center">TIM2_CH2</td><td align="center">GPIO, ADC AIN1, PWM</td><td align="center">1</td></tr>
    <tr><td align="center">D2</td><td align="center">A2</td><td align="center">PA2</td><td align="center">TIM2_CH3, USART2_TX</td><td align="center">GPIO, ADC AIN2, PWM, UART TX</td><td align="center">2</td></tr>
    <tr><td align="center">D3</td><td align="center">A3</td><td align="center">PA3</td><td align="center">TIM2_CH4, TIM3_CH1, USART2_RX</td><td align="center">GPIO, ADC AIN3, PWM, UART RX</td><td align="center">3</td></tr>
    <tr><td align="center">D4</td><td align="center">SDA</td><td align="center">PC19</td><td align="center">I²C1 SDA, SWCLK, TIM2_CH1, TIM3_CH1</td><td align="center">GPIO, dados I²C, clock SWD, PWM</td><td align="center">4</td></tr>
    <tr><td align="center">D5</td><td align="center">SCL</td><td align="center">PC18</td><td align="center">I²C1 SCL, SWDIO, TIM3_CH2</td><td align="center">GPIO, clock I²C, dados SWD, PWM</td><td align="center">5</td></tr>
    <tr><td align="center">D6</td><td align="center">TX</td><td align="center">PB10</td><td align="center">USART1_TX, TIM1_CH2</td><td align="center">GPIO, UART TX, PWM</td><td align="center">6</td></tr>
    <tr><td align="center">D7</td><td align="center">RX</td><td align="center">PB11</td><td align="center">USART1_RX, TIM1_CH3</td><td align="center">GPIO, UART RX, PWM</td><td align="center">7</td></tr>
    <tr><td align="center">D8</td><td align="center">SCK</td><td align="center">PA5</td><td align="center">SPI1_SCK</td><td align="center">GPIO, ADC AIN5, clock SPI</td><td align="center">8</td></tr>
    <tr><td align="center">D9</td><td align="center">MISO</td><td align="center">PA6</td><td align="center">SPI1_MISO, TIM3_CH1</td><td align="center">GPIO, ADC AIN6, SPI MISO, PWM</td><td align="center">9</td></tr>
    <tr><td align="center">D10</td><td align="center">MOSI</td><td align="center">PA7</td><td align="center">SPI1_MOSI, TIM3_CH2</td><td align="center">GPIO, ADC AIN7, SPI MOSI, PWM</td><td align="center">10</td></tr>
    <tr><td align="center">D11</td><td align="center">A4</td><td align="center">PC3</td><td align="center">TIM1_CH4</td><td align="center">GPIO, ADC AIN13, PWM</td><td align="center">11</td></tr>
    <tr><td align="center">D12</td><td align="center">A5</td><td align="center">PB0</td><td align="center">TIM1_CH2N, USART4_TX</td><td align="center">GPIO, ADC AIN8, PWM, UART TX</td><td align="center">12</td></tr>
    <tr><td align="center">D13</td><td align="center">SS</td><td align="center">PB3</td><td align="center">TIM2_CH3/CH3N, USART3_TX</td><td align="center">GPIO, seleção de chip SPI por software, PWM, UART TX</td><td align="center">13</td></tr>
    <tr><td align="center">D14</td><td align="center">TP4</td><td align="center">PB4</td><td align="center">TIM2_CH4, TIM3_CH1, USART3_RX</td><td align="center">GPIO, PWM, UART RX</td><td align="center">14</td></tr>
    <tr><td align="center">D15</td><td align="center">TP11</td><td align="center">PB1</td><td align="center">TIM1_CH3N, USART4_RX</td><td align="center">GPIO, ADC AIN9, PWM, UART RX</td><td align="center">15</td></tr>
    <tr><td align="center">D16</td><td align="center">TP10</td><td align="center">PB6</td><td align="center">TIM1_CH1N</td><td align="center">GPIO, PWM</td><td align="center">16</td></tr>
    <tr><td align="center">D17</td><td align="center">TP9</td><td align="center">PB7</td><td align="center">TIM1_CH2N</td><td align="center">GPIO, PWM</td><td align="center">17</td></tr>
    <tr><td align="center">LED de usuário</td><td align="center">LED_BUILTIN</td><td align="center">PA4</td><td align="center"></td><td align="center">GPIO, LED verde de usuário ativo em nível baixo</td><td align="center">LED_BUILTIN</td></tr>
    <tr><td align="center">LED RGB</td><td align="center">PIN_NEOPIXEL</td><td align="center">PB8</td><td align="center"></td><td align="center">GPIO, dados do LED RGB integrado</td><td align="center">PIN_NEOPIXEL</td></tr>
    <tr><td align="center">RESET</td><td align="center">K1</td><td align="center">PB12</td><td align="center"></td><td align="center">GPIO, entrada de botão ativa em nível baixo</td><td align="center">USER_BTN</td></tr>
    <tr><td align="center">Medição da bateria</td><td align="center">A6</td><td align="center">PC0</td><td align="center"></td><td align="center">ADC AIN10, medição da tensão da bateria</td><td align="center">A6</td></tr>
    <tr><td align="center">Habilitação da medição da bateria</td><td align="center">BAT_EN</td><td align="center">PB9</td><td align="center"></td><td align="center">GPIO, habilitação da medição da bateria ativa em nível alto</td><td align="center">PB9</td></tr>
  </table>
</div>

## Primeiros passos

### Preparação do hardware

Você precisará de:

- 1 × Seeed Studio XIAO CH32X035
- 1 × computador
- 1 × cabo USB Type-C

<br></br>

:::tip
Use um cabo USB Type-C compatível com transferência de dados.
:::

### Preparação do software

A ferramenta de programação recomendada para o XIAO CH32X035 é o Arduino IDE. Portanto, como parte da preparação do software, você precisará concluir a instalação do Arduino.

:::tip
Se esta for a primeira vez que você usa o Arduino, recomendamos consultar [Primeiros passos com Arduino](https://wiki.seeedstudio.com/pt-br/Getting_Started_with_Arduino/).
:::

- **Passo 1.** Baixe e instale a versão estável do Arduino IDE de acordo com seu sistema operacional.

<div class="download_arduino_container" style={{textAlign: 'center'}}>
    <a class="download_arduino_item" href="https://www.arduino.cc/en/software"><strong><span><font color={'FFFFFF'} size={"4"}>Baixar Arduino IDE</font></span></strong></a>
</div>

- **Passo 2.** Abra o aplicativo Arduino.

- **Passo 3.** Adicione o índice do pacote de placas de desenvolvimento WCH.

    Em **File > Preferences > Additional boards manager URLs**, adicione esta URL e clique em **OK**:

    ```text
    https://raw.githubusercontent.com/openwch/arduino_core_ch32/dev-index/package_ch32v_dev_index.json
    ```

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-01-arduino-board-index.png" alt="WCH development index in Additional Boards Manager URLs" style={{width:1000, maxWidth:'100%', height:'auto'}}/></div>

- **Passo 4.** Instale o núcleo da WCH e adicione suporte à placa XIAO.

    Abra **Tools > Board > Boards Manager...**, pesquise por **CH32** e instale **CH32 MCU EVT Boards** da WCH.


:::note

Enquanto o suporte à XIAO CH32X035 está em análise para inclusão no núcleo Arduino da WCH, você pode usar este pacote para adicionar suporte à placa.

Antes de executar o script, instale a versão `1.0.8-dev.4` do pacote **CH32 MCU EVT Boards** da WCH pelo **Boards Manager** no Arduino IDE. Após instalar o núcleo, siga as etapas abaixo para seu sistema operacional.

<Tabs>
<TabItem value="windows" label="Windows" default>

1. Feche o Arduino IDE. Baixe e extraia o [Pacote de suporte Arduino para XIAO CH32X035](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-arduino-support-v1.1.zip).
2. Abra o PowerShell na pasta que contém `install.ps1` e execute:

   ```powershell
   powershell -ExecutionPolicy Bypass -File .\install.ps1
   ```

</TabItem>
<TabItem value="macos" label="macOS">

Estas etapas exigem um Mac com Apple silicon. Macs com processador Intel não são compatíveis com esta versão da cadeia de ferramentas da WCH.

1. Feche o Arduino IDE.
2. Abra o Terminal e execute todo o bloco abaixo. Ele baixa o pacote de suporte para `~/Downloads/XIAO-CH32X035`, extrai o pacote e executa o instalador.

   ```bash
   dir="$HOME/Downloads/XIAO-CH32X035"
   zip="$dir/xiao-ch32x035-arduino-support-v1.1.zip"
   mkdir -p "$dir" &&
     curl -fLsS 'https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-arduino-support-v1.1.zip' -o "$zip" &&
     unzip -oq "$zip" -d "$dir" &&
     bash "$dir/xiao-ch32x035-arduino-kit/install.sh"
   ```

</TabItem>
</Tabs>

Quando o script terminar, reabra o Arduino IDE e selecione **Seeed Studio XIAO CH32X035** em **Tools > Board**.

:::

## Envie seu primeiro programa com o Arduino IDE {#run-your-first-blink-program}

Este exemplo faz o LED verde integrado piscar.

### Passo 1. Abra a demonstração Blink

Após adicionar suporte à placa XIAO CH32X035, abra o Arduino IDE e escolha **File > Examples > 01.Basics > Blink** para abrir o exemplo Blink integrado.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-04-arduino-open-blink-example.png" alt="Opening Blink from File > Examples > 01.Basics in Arduino IDE" style={{width:1000, maxWidth:'100%', height:'auto'}}/></div>

Selecione **Seeed Studio XIAO CH32X035** e confira estas configurações no menu **Tools**:

- **Flash layout:** `16K Bootloader (app at 0x4000)`
- **Upload method:** `UF2`
- **USB support (se disponível):** Selecione `USB CDC Serial (default)`

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-03-arduino-xiao-tools-settings.png" alt="XIAO CH32X035 selected in Arduino IDE with the 16K bootloader layout, UF2 upload method, and USB CDC Serial" style={{width:1000, maxWidth:'100%', height:'auto'}}/></div>

### Passo 2. Entre no modo de envio com R {#upload-with-r-button}

1. Desconecte o cabo USB-C da placa.
2. Mantenha **R (RESET)** pressionado enquanto reconecta o cabo de dados USB-C. Solte **R** quando o computador exibir a unidade `XIAO035BOOT`.
3. Quando `XIAO035BOOT` aparecer no gerenciador de arquivos, clique em **Upload** no Arduino IDE. **Antes de enviar, verifique se o Python 3 está instalado no computador.**

   <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-05-arduino-click-upload.png" alt="Upload button in the Arduino IDE toolbar" style={{width:850, maxWidth:'100%', height:'auto'}}/></div>

:::tip

O botão **R** tem duas funções: entrar no modo de envio e reiniciar o sketch atual.

1. **Entrar no modo de envio**
   - **Quando o USB-C estiver desconectado:** Mantenha **R** pressionado e conecte o cabo USB-C. Solte **R** quando `XIAO035BOOT` aparecer.

     <div style={{textAlign:'center'}}><img loading="lazy" src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-06-hold-r-connect-usb-uf2-drive.gif" alt="Hold R while connecting USB-C to open the XIAO035BOOT drive" style={{width:560, maxWidth:'100%', height:'auto'}}/></div>

   - **Enquanto um sketch estiver em execução:** Mantenha **R** pressionado por cerca de 2 segundos e solte-o quando `XIAO035BOOT` aparecer. O sketch em execução deve permitir a entrada no modo de envio ao manter R pressionado.

     <div style={{textAlign:'center'}}><img loading="lazy" src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-06-hold-r-2s-uf2-drive.gif" alt="Hold R for about 2 seconds to open the XIAO035BOOT drive" style={{width:560, maxWidth:'100%', height:'auto'}}/></div>

   Não encontrou a unidade? Consulte [E se eu não conseguir encontrar XIAO035BOOT?](#XIAO035BOOT-não-encontrado).

2. **Reiniciar o sketch atual**
   - Pressione e solte **R** rapidamente para reiniciar o sketch.

:::

### Passo 3. Verifique se o Blink está em execução

Após o envio, o LED verde do usuário deve acender por um segundo e apagar por um segundo, repetidamente. O LED está conectado a `PA4` e é ativo em nível baixo.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-07-blink-green-led.gif" alt="The onboard green user LED blinking while the Blink sketch runs" style={{width:480, maxWidth:'100%', height:'auto'}}/></div>

## Envie um arquivo UF2 manualmente {#upload-uf2-manually}

Você também pode enviar um sketch manualmente com o TinyUF2 em vez de clicar em Upload no Arduino IDE. Use um arquivo `.uf2` compilado para a XIAO CH32X035 com o layout de memória flash **16K Bootloader (app at 0x4000)**.

1. Siga as instruções em [Entre no modo de envio com R](#envio-com-botão-R) para abrir a unidade `XIAO035BOOT`.
2. Arraste o arquivo `.uf2` para a unidade `XIAO035BOOT`.

Após um envio bem-sucedido, a placa sai do modo de envio e executa o novo sketch. Por exemplo, após enviar o Blink, o LED verde do usuário acende por um segundo e apaga por um segundo, repetidamente.

## Experimente os LEDs RGB

A XIAO CH32X035 possui um LED RGB endereçável **WS2812B** integrado. O exemplo abaixo mostra como controlá-lo com o Arduino IDE.

Baixe o arquivo ZIP abaixo.

📄 **[ZIP]** <a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-onboard-rgb.zip" download>Exemplo de RGB integrado</a>

<details>
<summary>Ver OnboardRGB.ino</summary>

```cpp
/*
 * rgb-blink - user LED / WS2812 RGB alternating blink
 *
 *  - User LED (green, PA4, active LOW) and the WS2812B-2020 on PB8 take
 *    turns, one second each: green LED on + RGB off  ->  green LED off +
 *    RGB on, the RGB stepping dim red -> green -> blue. Forever, visible
 *    by just plugging USB.
 *
 *  Console is the core USB CDC (115200): the WS2812 timing line at boot,
 *  then one line per step.
 *
 *  The RGB goes through WS2812_CH32 (src/, timer-triggered DMA into GPIO
 *  BSHR): pulse widths are hardware-exact, nothing is masked while the
 *  frame goes out, so the USB CDC and SysTick keep running. No bit-banging
 *  and no calibration here.
 */
#include <Arduino.h>
#include "WS2812_CH32.h"

#define PHASE_MS       1000     /* each half of the alternation     */
#define RGB_MAX          40     /* dim: 255 on a 2020 is blinding   */

/* RGB on-steps: dim red -> green -> blue, one per RGB half-phase */
static const uint8_t rgb_wheel[3][3] = {
    { RGB_MAX, 0, 0 }, { 0, RGB_MAX, 0 }, { 0, 0, RGB_MAX },
};
static const char *const rgb_names[3] = { "RED", "GREEN", "BLUE" };

static WS2812_CH32 g_strip(PIN_NEOPIXEL, 1);   /* PB8, one WS2812B-2020 */

static uint8_t g_rgb_on;       /* which of the two LEDs is lit now  */
static uint8_t g_rgb_idx;
static uint32_t g_phase_tick;  /* anchored in setup(), after millis() is live */

/* One step: swap which LED is lit, the RGB side advances through the wheel. */
static void led_phase_tick(void)
{
    g_rgb_on ^= 1;
    if (g_rgb_on) {
        digitalWrite(LED_BUILTIN, HIGH);
        g_strip.setPixel(0, rgb_wheel[g_rgb_idx][0], rgb_wheel[g_rgb_idx][1],
                         rgb_wheel[g_rgb_idx][2]);
        Serial.print("RGB: ");
        Serial.println(rgb_names[g_rgb_idx]);
        g_rgb_idx = (uint8_t)((g_rgb_idx + 1) % 3);
    } else {
        digitalWrite(LED_BUILTIN, LOW);
        g_strip.clear();
        Serial.println("RGB: off (user LED)");
    }
    if (!g_strip.show()) {
        Serial.println("WS2812: frame did not complete");
    }
}

void setup()
{
    digitalWrite(LED_BUILTIN, HIGH);  // The green LED is active low.
    pinMode(LED_BUILTIN, OUTPUT);
    bool rgb_ok = g_strip.begin();

    Serial.begin(115200);
    /* The core CDC writer drops output until the host opens the port
     * (DTR). Wait bounded so the banner is not lost. */
    uint32_t t_serial = millis();
    while (!Serial && millis() - t_serial < 2500) {
        delay(10);
    }
    Serial.println();
    Serial.println("rgb-blink: user LED / RGB alternating blink");
    /* What the driver measured and what the LED sees (WS2812B-2020-V6 wants
     * T0H 220-380, T1H 580-1000, bit 650-1850 ns): timer-triggered DMA, the
     * tick picked from the measured timer clock and DMA cost. */
    Serial.print("WS2812: TIM1 clk ");
    Serial.print(g_strip.timClkHz());
    Serial.print(" Hz, DMA ");
    Serial.print(g_strip.dmaCyclesPerWord());
    Serial.print(" cyc/word, ");
    Serial.print(g_strip.ticksPerBit());
    Serial.print(" ticks/bit");
    if (rgb_ok) {
        Serial.print(", tick ");
        Serial.print(g_strip.tickHz());
        Serial.print(" Hz, T0H ");
        Serial.print(g_strip.t0hNs());
        Serial.print(" ns, T1H ");
        Serial.print(g_strip.t1hNs());
        Serial.print(" ns, bit ");
        Serial.print(g_strip.bitNs());
        Serial.println(" ns");
    } else {
        Serial.println(" - begin() failed, no RGB");
    }

    g_rgb_on = 0;
    g_rgb_idx = 0;
    digitalWrite(LED_BUILTIN, LOW);
    g_phase_tick = millis();
}

void loop()
{
    uint32_t now = millis();

    if (now - g_phase_tick < PHASE_MS) {
        return;
    }
    g_phase_tick = now;          /* not +=: never catch up with a frame burst */
    led_phase_tick();
}
```

</details>

**Passo 1.** Extraia o arquivo ZIP e abra `OnboardRGB/OnboardRGB.ino` no Arduino IDE. Mantenha os arquivos `WS2812_CH32.cpp` e `WS2812_CH32.h` incluídos na mesma pasta do sketch.

**Passo 2.** Siga as etapas em <a href="#upload-with-r-button">Entrar no modo de envio com R</a> para enviar o sketch.

O LED verde de usuário integrado e o LED RGB se acendem alternadamente, por um segundo cada. Cada vez que o LED RGB se acende, ele passa para a próxima cor: vermelho, verde e depois azul.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-08-onboard-rgb-demo.gif" alt="The onboard green user LED and RGB LED taking turns lighting up" style={{width:480, maxWidth:'100%', height:'auto'}}/></div>

## Bateria e gerenciamento de energia

Este exemplo do Arduino mede a tensão da bateria com o ADC integrado e exibe uma leitura por segundo no Monitor Serial do Arduino IDE.

- **Passo 1.** Prepare um XIAO CH32X035, um cabo de dados USB-C e uma bateria.

- **Passo 2.** Baixe e extraia o <a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XiaoCh32x035_BatteryVoltage.zip" download="XiaoCh32x035_BatteryVoltage.zip">arquivo ZIP do exemplo de tensão da bateria para Arduino</a> e abra `XiaoCh32x035_BatteryVoltage.ino` no Arduino IDE. Mantenha a estrutura de pastas extraída para que os arquivos `.ino` e `.h` permaneçam na mesma pasta do sketch.

  No Arduino IDE, selecione **Tools > USB support (if available) > USB CDC Serial (default)** e siga as etapas em [Entrar no modo de envio com R](#envio-com-botão-r).

<details>
<summary>XiaoCh32x035_BatteryVoltage.ino</summary>

```cpp
#include <Arduino.h>
#include "xiao_ch32x035.h"

#define PERIOD_MS      1000
#define ADC_FULL_SCALE 4095
#define ADC_CHANNEL    10   /* PC0 = ADC1_IN10 */
#define VREFINT_TYP_MV 1200
#define AVG_N          16

static uint32_t g_cycle_deadline;
static uint32_t g_hb_t0;
static bool g_hb_on;

static void adc_single_init(void)
{
    RCC_APB2PeriphClockCmd(RCC_APB2Periph_ADC1, ENABLE);
    ADC_CLKConfig(ADC1, ADC_CLK_Div16);   /* 48MHz/16 = 3MHz fADC - aligns
                                              with the DS Table 3-25 error
                                              spec conditions (fADC=3MHz);
                                              CTLR3 reset value is an illegal
                                              divider encoding and must be
                                              programmed (RM 10.3.15) */

    ADC_InitTypeDef init = { 0 };
    init.ADC_Mode = ADC_Mode_Independent;
    init.ADC_ScanConvMode = DISABLE;
    init.ADC_ContinuousConvMode = DISABLE;
    init.ADC_ExternalTrigConv = ADC_ExternalTrigConv_None;
    init.ADC_DataAlign = ADC_DataAlign_Right;
    init.ADC_NbrOfChannel = 1;
    ADC_Init(ADC1, &init);

    ADC_Cmd(ADC1, ENABLE);                /* single wake-up write: ADON was 0
                                             (writing 1 twice would start a
                                             conversion, RM 10.3.3) */
    delay(2);
}

/* One software-triggered conversion on ch at the maximum sample time.
 * Returns the raw result; the caller decides to use or discard it. */
static uint16_t adc_convert(uint8_t ch)
{
    ADC_RegularChannelConfig(ADC1, ch, 1, ADC_SampleTime_11Cycles);
    ADC1->STATR = 0;
    ADC_SoftwareStartConvCmd(ADC1, ENABLE);
    while (!ADC_GetFlagStatus(ADC1, ADC_FLAG_EOC))
        ;
    return ADC1->RDATAR;
}

/* After a channel switch, run one discarded conversion so Cs precharges to
 * the new pin, then take AVG_N real conversions and average them. */
static uint32_t adc_read_ch(uint8_t ch)
{
    (void)adc_convert(ch);                /* dummy: flush Cs onto this pin */
    uint32_t sum = 0;
    for (uint8_t i = 0; i < AVG_N; i++)
        sum += adc_convert(ch);
    return sum / AVG_N;
}

/* A discarded conversion on the internal ~1.2V reference (channel 15,
 * directly selectable on X035 - no enable bit) parks Cs at mid-scale
 * between measurement windows. */
static void adc_vref_flush(void)
{
    (void)adc_convert(ADC_Channel_Vrefint);
}

/* Self-calibration (v2.1): measure the internal reference with the same
 * dummy + average pattern and derive the actual ADC reference K[mV]. */
static uint32_t adc_vref_cal(void)
{
    (void)adc_convert(ADC_Channel_Vrefint);   /* dummy: mux settle */
    uint32_t sum = 0;
    for (uint8_t i = 0; i < AVG_N; i++)
        sum += adc_convert(ADC_Channel_Vrefint);
    return VREFINT_TYP_MV * ADC_FULL_SCALE / (sum / AVG_N);
}

/*
 * One gated measurement window: enable the divider switch, settle, convert
 * (dummy + 16 averaged inside adc_read_ch), disable the switch again.
 * Returns the averaged raw value.
 */
static uint32_t bat_measure_raw(void)
{
    digitalWrite(BAT_EN, HIGH);
    delay(1);                       /* GLF72101 turn-on + node charge through 5K */
    uint32_t raw = adc_read_ch(ADC_CHANNEL);
    digitalWrite(BAT_EN, LOW);
    return raw;
}

/* Battery-side mV from the divider raw count, using the self-calibrated
 * reference K. Local to this sample: xiao_bat_mv() in the BSP uses the
 * nominal 3300mV. */
static uint32_t bat_raw_to_mv(uint32_t raw, uint32_t k_mv)
{
    return (uint32_t)((uint64_t)raw * k_mv * BAT_DIV_FACTOR / ADC_FULL_SCALE);
}

static void blink_user(uint8_t times, uint16_t on_ms, uint16_t off_ms)
{
    while (times--) {
        digitalWrite(LED_USER, LED_USER_ON);
        delay(on_ms);
        digitalWrite(LED_USER, LED_USER_OFF);
        delay(off_ms);
    }
}

/* 1s heartbeat, 50ms on, non-blocking (app-alive marker; the bootloader
 * DFU pattern is a double blink with a long pause, dev-guide #17). */
static void heartbeat_task(void)
{
    uint32_t now = millis();
    if (g_hb_on) {
        if (now - g_hb_t0 >= 50) {
            digitalWrite(LED_USER, LED_USER_OFF);
            g_hb_on = false;
            g_hb_t0 = now;
        }
    } else if (now - g_hb_t0 >= 950) {
        digitalWrite(LED_USER, LED_USER_ON);
        g_hb_on = true;
        g_hb_t0 = now;
    }
}

void setup()
{
    led_user_init();
    blink_user(3, 60, 120);

    /* BAT_EN idle low (divider off) before anything else touches it */
    pinMode(BAT_EN, OUTPUT);
    digitalWrite(BAT_EN, LOW);

    /* PC0 as analog input */
    RCC_APB2PeriphClockCmd(RCC_APB2Periph_GPIOC, ENABLE);
    GPIO_InitTypeDef gpio = { 0 };
    gpio.GPIO_Pin = GPIO_Pin_0;
    gpio.GPIO_Mode = GPIO_Mode_AIN;
    GPIO_Init(GPIOC, &gpio);

    adc_single_init();

    Serial.begin(115200);                 /* USB CDC Serial in Arduino IDE */
    Serial.println();
    Serial.println("14-bat-voltage v2.1: battery voltage via divider (F&P 13)");
    Serial.println("BAT: chain = VBAT -> GLF72101(EN=PB9) -> R9/R10 10K+10K div2 -> PC0 (ADC1_IN10)");
    Serial.println("BAT: no battery connector on board - inject/measure at VBAT vs GND");
    Serial.println("BAT: VREFINT self-cal, K = 1200*4095/raw re-derived each round; mV = raw*K*2/4095");
    Serial.println("BAT: VDD printed per line (DMM cross-check); pass <= +/-50mV vs DMM at VBAT");

    g_cycle_deadline = millis();          /* anchor at end of setup (dev-guide #18) */
    g_hb_t0 = millis();
    g_hb_on = false;
}

void loop()
{
    heartbeat_task();

    if (millis() - g_cycle_deadline < PERIOD_MS)
        return;
    g_cycle_deadline += PERIOD_MS;

    adc_vref_flush();                     /* park Cs at ~1.2V before the window */
    uint32_t k_mv = adc_vref_cal();       /* self-calibrate against VREFINT */
    uint32_t raw = bat_measure_raw();
    uint32_t mv = bat_raw_to_mv(raw, k_mv);

    Serial.print("BAT: ");
    Serial.print(mv);
    Serial.print("mV(raw=");
    Serial.print(raw);
    Serial.print(",div=2,VDD=");
    Serial.print(k_mv);
    Serial.println("mV)");
}
```

</details>

- **Passo 3.** Desconecte o cabo de dados USB-C. Conecte o fio positivo da bateria ao VBAT e o fio negativo ao GND.

- **Passo 4.** Reconecte o cabo de dados USB-C. No Arduino IDE, selecione a porta serial da placa em **Tools > Port**, abra **Tools > Serial Monitor** e selecione **115200 baud**. O sketch imprime uma linha por segundo neste formato.

```text
BAT: <mV>mV(raw=<count>,div=2,VDD=<mV>mV)
```

- `BAT` é a tensão da bateria em milivolts.
- `raw` é a contagem bruta do ADC.
- `div` é o multiplicador de conversão de tensão. O divisor reduz a tensão da bateria pela metade, então o sketch multiplica a leitura por 2.
- `VDD` é a tensão de referência do ADC em milivolts, estimada a partir da referência de tensão interna.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-09-battery-voltage-serial-monitor.png" alt="Battery voltage readings in the Arduino IDE Serial Monitor" style={{width:740, maxWidth:'100%', height:'auto'}}/></div>

:::warning

A porta serial USB CDC selecionada aqui serve apenas para visualizar a saída serial e não pode ser usada para enviar arquivos UF2. Para enviar um sketch, siga [Entrar no modo de envio com R](#envio-com-botão-r).

:::

{/*
## Reinicialização por software com o botão R {#arduino-software-reset}

Após adicionar o código abaixo, pressione brevemente **R** enquanto a placa estiver ligada para reiniciar o sketch em execução.

### Adicione a reinicialização por software ao seu sketch

**Passo 1.** Adicione este código acima de `setup()`:

```cpp
// The R button is connected to PB12 and reads LOW when pressed.
constexpr int resetButton = PB12;

void checkResetButton() {
  if (digitalRead(resetButton) != LOW) {
    return;
  }

  // Confirm the press after 20 ms to debounce the button.
  delay(20);
  if (digitalRead(resetButton) != LOW) {
    return;
  }

  // Wait for release and allow 50 ms for the signal to settle before resetting.
  do {
    while (digitalRead(resetButton) == LOW) {
      delay(5);
    }
    delay(50);
  } while (digitalRead(resetButton) == LOW);

  NVIC_SystemReset();
}
```

**Passo 2.** Adicione esta linha dentro de `setup()`:

```cpp
pinMode(resetButton, INPUT_PULLUP);
```

**Passo 3.** Adicione esta linha dentro de `loop()`:

```cpp
checkResetButton();
```

**Se o seu sketch tiver atrasos longos:** Adicione a função auxiliar abaixo antes de `setup()` e substitua chamadas como `delay(500);` por `waitWithReset(500);` para que pressionamentos breves não sejam ignorados.

```cpp
void waitWithReset(unsigned long durationMs) {
  const unsigned long start = millis();
  while (millis() - start < durationMs) {
    checkResetButton();
    delay(5);
  }
}
```

### Teste com Blink

Este exemplo adiciona as etapas acima ao Blink. Os três flashes rápidos permitem identificar quando o sketch é reiniciado.

<details>
<summary>Mostrar o sketch completo do Blink</summary>

```cpp
constexpr int userLed = PA4;

// Reuse 1: The R button is connected to PB12 and reads LOW when pressed.
constexpr int resetButton = PB12;

void checkResetButton() {
  if (digitalRead(resetButton) != LOW) {
    return;
  }

  // Confirm the press after 20 ms to debounce the button.
  delay(20);
  if (digitalRead(resetButton) != LOW) {
    return;
  }

  // Wait for release and allow 50 ms for the signal to settle before resetting.
  do {
    while (digitalRead(resetButton) == LOW) {
      delay(5);
    }
    delay(50);
  } while (digitalRead(resetButton) == LOW);

  NVIC_SystemReset();
}

// Blink uses this instead of delay() to check the button while waiting.
void waitWithReset(unsigned long durationMs) {
  const unsigned long start = millis();
  while (millis() - start < durationMs) {
    checkResetButton();
    delay(5);
  }
}

void setup() {
  pinMode(userLed, OUTPUT);
  pinMode(resetButton, INPUT_PULLUP);  // Reuse 2: Initialize the R button.

  // Flash three times at startup so a restart is easy to spot.
  for (int i = 0; i < 3; ++i) {
    digitalWrite(userLed, LOW);
    delay(60);
    digitalWrite(userLed, HIGH);
    delay(120);
  }
}

void loop() {
  digitalWrite(userLed, LOW);
  waitWithReset(500);  // Reuse 3: Keep checking the R button while waiting.
  digitalWrite(userLed, HIGH);
  waitWithReset(500);
}
```

</details>

Siga as etapas em [Entrar no modo de envio com R](#envio-com-botão-r). Quando o LED verde estiver piscando lentamente, mantenha o USB conectado e pressione **R** brevemente. Se o LED piscar três vezes rapidamente e depois voltar a piscar lentamente, o sketch foi reiniciado.
*/}


## Restaurar o bootloader TinyUF2 integrado {#restore-tinyuf2}

Se ocorrer alguma das situações a seguir, tente restaurar o bootloader TinyUF2:

- A placa não consegue entrar no modo de envio UF2.
- Um pressionamento breve de R não reinicia o sketch.
- Um pressionamento longo de R não abre a unidade UF2 enquanto um sketch está em execução.
- O bootloader TinyUF2 foi sobrescrito.

:::caution
A recuperação pode sobrescrever o aplicativo atual. Faça um backup e desconecte a bateria, a alimentação externa e outras placas WCH.
:::

### Etapa 1. Grave o bootloader

<Tabs>
<TabItem value="windows" label="Windows" default>

1. Baixe e extraia o [Kit de recuperação do bootloader XIAO CH32X035](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-bootloader-recovery.zip).
2. Instale o driver WinUSB usando o Zadig.

<details>
<summary>Etapas de instalação do driver com o Zadig</summary>

1. Abra o [Zadig](https://zadig.akeo.ie/) e selecione **Options > List All Devices**.
2. Mantenha **B (BOOT)** pressionado enquanto reconecta o USB-C. Selecione apenas **USB Module** (`1A86:55E0`).
3. Se o driver atual já for **WinUSB**, ignore a instalação. Caso contrário, selecione **WinUSB** à direita e clique em **Install Driver** ou **Replace Driver**.

   <div style={{textAlign:'center'}}><img loading="lazy" src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-bootloader-zadig-install-winusb.png" alt="Select USB Module (1A86:55E0) and replace the driver with WinUSB" style={{width:480, maxWidth:'100%', height:'auto'}}/></div>
4. Mantenha **B** pressionado enquanto reconecta o USB-C novamente. Confirme **WinUSB** à esquerda e feche o Zadig.

   <div style={{textAlign:'center'}}><img loading="lazy" src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-bootloader-zadig-confirm-winusb.png" alt="Confirm the current driver is WinUSB" style={{width:480, maxWidth:'100%', height:'auto'}}/></div>

Se USB Module desaparecer, entre novamente no modo USB ISP com B.

</details>

3. Clique duas vezes em `flash.bat` e aprove a solicitação de administrador.
4. Quando solicitado, mantenha **B (BOOT)** pressionado enquanto reconecta o USB-C. Solte B após um a dois segundos. Se o USB ISP já for detectado, a gravação começará automaticamente.

</TabItem>
<TabItem value="macos" label="macOS">

Nenhum driver USB adicional é necessário. Execute os comandos a seguir no Terminal para baixar, extrair e iniciar a ferramenta de recuperação.

```bash
dir="$HOME/Downloads/XIAO-CH32X035"
zip="$dir/xiao-ch32x035-bootloader-recovery.zip"
mkdir -p "$dir" &&
  curl -fLsS 'https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-bootloader-recovery.zip' -o "$zip" &&
  unzip -oq "$zip" -d "$dir" &&
  bash "$dir/xiao-ch32x035-bootloader-kit-1.0.2/flash.sh"
```

Quando solicitado, mantenha **B (BOOT)** pressionado enquanto reconecta o USB-C. Solte B após um a dois segundos.

</TabItem>
</Tabs>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-bootloader-flashed-successfully.png" alt="Terminal log showing the bootloader flash verification and success message" style={{width:1000, maxWidth:'100%', aspectRatio:'1680 / 480', objectFit:'cover', objectPosition:'bottom'}}/></div>

Quando `Bootloader flashed successfully.` aparecer, prossiga para a Etapa 2.

### Etapa 2. Envie o UF2 do Blink

1. Desconecte o USB-C.
2. Mantenha **R (RESET)** pressionado enquanto reconecta o USB-C. Solte R quando `XIAO035BOOT` aparecer.
3. Arraste o arquivo <a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XIAO-CH32X035-Blink-v2.uf2" download="XIAO-CH32X035-Blink-v2.uf2">XIAO-CH32X035-Blink-v2.uf2</a> incluído para a unidade.

A placa reinicia e o LED verde de usuário integrado pisca.

## Solução de problemas

### P1: E se eu não conseguir encontrar XIAO035BOOT? {#xiao035boot-not-found}

Se `XIAO035BOOT` não aparecer no gerenciador de arquivos, verifique se o cabo USB permite a transferência de dados e mantenha R pressionado enquanto reconecta o USB a outra porta do computador (consulte [Entrar no modo de envio com R](#envio-com-botão-r)). Se a unidade ainda não aparecer, consulte [Restaurar o bootloader TinyUF2 integrado](#restaurar-tinyuf2).

## Recursos

**Projeto de hardware**

- **📄[Folha de dados]** [CH32X035DS0](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/CH32X035DS0.PDF)
- **📄[Esquemático]** [Esquemático do XIAO CH32X035](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XIAO_CH32X035_V1.00_SCH_261202.pdf)
- **🗃️[Arquivos de projeto da PCB]**
  - [Projeto KiCad do XIAO CH32X035](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XIAO_CH32X035_V1.00_SCH%26PCB_261202.zip)
- **🗃️[Bibliotecas de projeto da PCB]**
  - [Footprints KiCad da série XIAO](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip)
  - [Símbolos esquemáticos KiCad da série XIAO](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip)
- **🗃️[Modelo 3D]** [Modelo 3D do XIAO CH32X035](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XIAO_CH32X035_3D.zip)

<!-- - **[GitHub]** [SDK WCH CH32X035 e exemplos de referência](https://github.com/openwch/ch32x035)
- **[GitHub]** [Núcleo Arduino da WCH](https://github.com/openwch/arduino_core_ch32) -->

## Suporte técnico e discussão sobre produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diferentes formas de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
