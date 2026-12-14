---
description: Primeiros passos com o Seeed Studio XIAO CH32X035
title: Primeiros passos com o Seeed Studio XIAO CH32X035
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
---

# Primeiros passos com o Seeed Studio XIAO CH32X035

<div style={{textAlign: 'center'}}>
  <img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product.png" alt="Seeed Studio XIAO CH32X035" style={{width:280, maxWidth:'100%', height:'auto'}}/>
</div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" aria-disabled="true" target="_blank">
  <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
  </a>
</div><br></br>

## Introdução

O Seeed Studio XIAO CH32X035 é uma placa de desenvolvimento RISC-V compacta que traz o microcontrolador WCH CH32X035G8U6 para o clássico formato XIAO. O microcontrolador possui um núcleo QingKe V4C de 32 bits que opera a até 48 MHz, USB nativo de velocidade máxima, um ADC de 12 bits e temporizadores de hardware com saída PWM. A placa também inclui um LED RGB endereçável e um circuito de medição da tensão da bateria para aplicações com sensores, periféricos USB e alimentação por bateria em espaços reduzidos.

### Características

- **Formato XIAO compacto.** O layout clássico do XIAO disponibiliza interfaces comuns nas bordas da placa para sensores e placas de expansão.
- **RISC-V com USB nativo.** O CH32X035G8U6 combina um núcleo RISC-V QingKe V4C com suporte nativo a dispositivos USB de velocidade máxima.
- **Periféricos integrados.** Um LED RGB endereçável e um circuito de medição da tensão da bateria permitem a indicação de status e o monitoramento da bateria.

### Especificações

<div class="xiao-specifications">

| Produto | XIAO CH32X035 |
|---------|-----------|
| **Processador** | WCH CH32X035G8U6<br/>Núcleo RISC-V QingKe V4C de 48 MHz |
| **RAM** | 20 KB de SRAM |
| **Flash** | 62 KB |
| **LEDs** | 1 LED verde de usuário<br/>1 LED RGB endereçável |
| **Interfaces** | 18 GPIOs<br/>10 entradas ADC<br/>17 saídas PWM<br/>1 UART (padrão)<br/>1 I²C<br/>1 SPI<br/>1 USB Type-C |
| **Botões** | 1 botão RESET<br/>1 botão BOOT |
| **Compatibilidade de software** | Arduino IDE, PlatformIO (framework Arduino) |

</div>

## Visão geral do hardware

### Frente

<div style={{textAlign:'center'}}>{/* Front board overview */}</div>

### Verso

<div style={{textAlign:'center'}}>{/* Back board overview */}</div>

## Mapa de pinos

<div style={{textAlign:'center'}}>{/* Pinout diagram */}</div>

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
Use um cabo USB Type-C que suporte transferência de dados.
:::

### Preparação do software

A ferramenta de programação recomendada para o XIAO CH32X035 é o Arduino IDE. Portanto, como parte da preparação do software, você precisará concluir a instalação do Arduino.

:::tip
Se esta for a primeira vez que você usa o Arduino, recomendamos consultar [Primeiros passos com o Arduino](https://wiki.seeedstudio.com/pt-br/Getting_Started_with_Arduino/).
:::

- **Passo 1.** Baixe e instale a versão estável do Arduino IDE de acordo com seu sistema operacional.

<div class="download_arduino_container" style={{textAlign: 'center'}}>
    <a class="download_arduino_item" href="https://www.arduino.cc/en/software"><strong><span><font color={'FFFFFF'} size={"4"}>Baixar o Arduino IDE</font></span></strong></a>
</div>

- **Passo 2.** Abra o aplicativo Arduino.

- **Passo 3.** Adicione o índice do pacote de placas de desenvolvimento WCH.

    Em **File > Preferences > Additional boards manager URLs**, adicione esta URL e clique em **OK**:

    ```text
    https://raw.githubusercontent.com/openwch/arduino_core_ch32/dev-index/package_ch32v_dev_index.json
    ```

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-01-arduino-board-index.png" alt="WCH development index in Additional Boards Manager URLs" style={{width:1000, maxWidth:'100%', height:'auto'}}/></div>

- **Passo 4.** Instale o núcleo WCH e adicione suporte à placa XIAO.

    Abra **Tools > Board > Boards Manager...**, pesquise por **CH32** e instale a versão **1.0.8-dev.1** do pacote **CH32 MCU EVT Boards** da WCH.

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-02-arduino-wch-board-package.png" alt="CH32 MCU EVT Boards version 1.0.8-dev.1 installed in Arduino IDE" style={{width:560, maxWidth:'100%', height:'auto'}}/></div>

:::note

Como o suporte oficial à placa está em análise no momento, após instalar o núcleo WCH, você deve extrair o pacote de suporte Arduino para XIAO no Windows e executar seu `install.ps1` antes de selecionar a placa. O script adiciona a configuração da placa XIAO CH32X035 e o suporte ao envio via UF2 ao núcleo WCH.

{/* XIAO Arduino support package download */}

:::

## Envie seu primeiro programa com o Arduino IDE {#run-your-first-blink-program}

Este exemplo faz o LED verde integrado piscar.

### Etapa 1. Abra o exemplo Blink

Após adicionar o suporte à placa XIAO CH32X035, abra o Arduino IDE e selecione **File > Examples > 01.Basics > Blink** para abrir o exemplo Blink integrado.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-04-arduino-open-blink-example.png" alt="Opening Blink from File > Examples > 01.Basics in Arduino IDE" style={{width:1000, maxWidth:'100%', height:'auto'}}/></div>

Selecione **Seeed Studio XIAO CH32X035** e confira estas configurações no menu **Tools**:

- **Flash layout:** `16K Bootloader (app at 0x4000)`
- **Upload method:** `UF2`

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-03-arduino-xiao-tools-settings.png" alt="Seeed Studio XIAO CH32X035 selected with the 16K Bootloader flash layout and UF2 upload method" style={{width:1000, maxWidth:'100%', height:'auto'}}/></div>

### Etapa 2. Entre no modo de envio com R {#upload-with-r-button}

1. Desconecte o cabo USB-C da placa.
2. Mantenha **R (RESET)** pressionado enquanto reconecta o cabo de dados USB-C. Solte **R** quando o computador mostrar a unidade `XIAO035BOOT`.
3. Quando `XIAO035BOOT` aparecer no gerenciador de arquivos, clique em **Upload** no Arduino IDE.

:::tip[Usando o botão R]

**Enviar um sketch**

1. **Entre no modo de envio ao ligar.** Desconecte o USB-C e mantenha **R** pressionado enquanto o reconecta. Solte **R** quando `XIAO035BOOT` aparecer.

   {/* Image: Hold R while connecting USB-C and show XIAO035BOOT in the file manager. */}

2. **Entre no modo de envio enquanto o Blink estiver em execução.** Após enviar e executar o exemplo Blink desta seção com o pacote de suporte Arduino para XIAO, mantenha **R** pressionado por cerca de 2 segundos. Solte **R** quando `XIAO035BOOT` aparecer.

   {/* Image: Hold R for about 2 seconds while Blink is running and show XIAO035BOOT in the file manager. */}

Quando a unidade aparecer, clique em **Upload** no Arduino IDE.

**Reinicie o sketch atual.** Se o sketch em execução oferecer suporte à reinicialização por software, pressione e solte **R** rapidamente para reiniciá-lo.

Não está vendo a unidade? Consulte [E se eu não encontrar XIAO035BOOT?](#xiao035boot-não-encontrado).

:::

### Etapa 3. Verifique se o Blink está em execução

Após o envio, o LED verde do usuário deve acender por um segundo e apagar por um segundo repetidamente. O LED está conectado a `PA4` e é ativo em nível baixo.

{/* Image or GIF: the onboard green user LED blinking after upload. */}

## Envie um arquivo UF2 manualmente {#upload-uf2-manually}

Se você já tiver um arquivo de aplicativo `.uf2` compilado para XIAO CH32X035 com o layout **16K Bootloader (app at 0x4000)**, mantenha **R** pressionado enquanto reconecta o USB para abrir a unidade `XIAO035BOOT`. Copie o arquivo para a unidade e aguarde a conclusão da cópia. Se a placa não reiniciar automaticamente, desconecte e reconecte o USB **sem manter R pressionado**. Verifique se o aplicativo está em execução.

## Experimente os LEDs RGB

- Baixe o arquivo ZIP abaixo

📄 **[ZIP]** <a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-onboard-rgb.zip" download>Exemplo de RGB integrado</a>

**Etapa 1.** Extraia o arquivo ZIP e abra `OnboardRGB.ino` no Arduino IDE. O exemplo inclui seu driver WS2812 e usa o suporte à placa instalado acima.

**Etapa 2.** Siga as etapas em <a href="#envio-com-botão-R">Entre no modo de envio com R</a> para enviar o sketch.

O LED RGB alterna gradualmente entre vermelho, verde, azul e branco. O LED verde do usuário, separado, continua piscando.

<div style={{textAlign:'center'}}>{/* RGB demo result */}</div>

## Gerenciamento de bateria e energia

Este exemplo Arduino mede a tensão da bateria com o ADC integrado e exibe uma leitura por segundo no Monitor Serial do Arduino IDE.

- **Etapa 1.** Prepare uma XIAO CH32X035, um cabo de dados USB-C e uma bateria.

- **Etapa 2.** Baixe e extraia o <a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XiaoCh32x035_BatteryVoltage.zip" download="XiaoCh32x035_BatteryVoltage.zip">ZIP do exemplo Arduino de tensão da bateria</a> e abra `XiaoCh32x035_BatteryVoltage.ino` no Arduino IDE. Mantenha a estrutura de pastas extraída para que os arquivos `.ino` e `.h` permaneçam na mesma pasta do sketch.

  No Arduino IDE, selecione **Tools > USB support (if available) > USB CDC Serial (default)** e siga as etapas em [Entre no modo de envio com R](#envio-com-botão-R).

<details>
<summary>XiaoCh32x035_BatteryVoltage.ino</summary>

```cpp
/*
 * 14-bat-voltage v2.1.0: battery voltage readout (F&P item 13)
 *
 * Chain: VBAT -> U6 GLF72101 load switch (EN = PB9, active high)
 *        -> R9/R10 10K+10K divider (1/2) -> PC0 = ADC1_IN10
 *        Battery voltage = PC0 voltage * 2.0  (schematic note, BSP BAT_DIV_FACTOR)
 * Board has NO battery connector: inject/measure the battery source at VBAT
 * against GND; see sample README for the wiring table.
 *
 * v2 adopts the verified 09-adc-scan ADC pattern:
 *  - direct SPL single-shot conversions instead of core analogRead()
 *    (on X035 the core never writes ADC_CTLR3, so the clock divider stays
 *    at its illegal reset encoding and the calibration block is compiled
 *    out - see 09-adc-scan spec appendix)
 *  - fADC = 48MHz/16 = 3MHz, matching the DS Table 3-25 error-spec
 *    conditions (offset/DNL/INL quoted at fADC=3MHz); also raises the RAIN
 *    limit for the divider's 5K source impedance (DS Table 3-24)
 *  - dummy conversion after each channel switch (Cs precharge) + a
 *    discarded VREFINT conversion to park Cs at ~1.2V between windows
 *    (WCH-official crosstalk mitigations)
 *  - v2.0: VREF_MV was the DMM-measured board LDO output (per-board
 *    constant). v2.1 replaces it with VREFINT self-calibration (same
 *    engine as 09-adc-scan v3): each round measures the internal
 *    reference (channel 15, DS Table 3-5: 1.16/1.2/1.24V, +-3.3%;
 *    directly selectable, no enable bit; slow sampling 11 cycles,
 *    dummy first + 16x averaged) and derives the actual ADC reference
 *
 *        K = 1200 * 4095 / raw_vrefint   (REF+ = VDDA, no VREF pin)
 *
 *    The 3V3 rail comes from VBUS via DCDC and drifts with port / load /
 *    temperature - a frozen DMM constant goes stale, K re-derives every
 *    round and tracks the rail. VDD is printed each line for DMM
 *    cross-check. Residual error: VREFINT tolerance (+-3.3% spec, the
 *    two chips measured so far were +0.5% / +3.2%) propagates 1:1 as a
 *    percentage + ADC INL/offset ~0.3% (gain error cancels ratiometric).
 *
 * Gating: the divider is switched by BAT_EN to keep its ~VBAT/20K (~210uA
 * @4.2V) leakage off the battery between measurements. Each 1s cycle opens
 * the switch for ~2ms only (enable -> 1ms settle -> dummy + 16 averaged
 * conversions -> disable).
 *
 * Console: USB CDC Serial at 115200 baud.
 */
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
- `VDD` é a tensão de referência do ADC em milivolts, estimada a partir da referência interna de tensão.

{/* Imagem: Conexão da bateria e leituras de tensão no monitor serial do Arduino IDE via USB-C. */}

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

**Se o seu sketch tiver atrasos longos:** Adicione a função auxiliar abaixo acima de `setup()` e substitua chamadas como `delay(500);` por `waitWithReset(500);` para que pressionamentos breves não passem despercebidos.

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

Este exemplo adiciona os passos acima ao Blink. Os três flashes rápidos permitem ver quando o sketch é reiniciado.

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

Siga os passos em [Entrar no modo de gravação com R](#gravação-com-botão-r). Quando o LED verde estiver piscando lentamente, mantenha o USB conectado e pressione brevemente **R**. Se o LED piscar três vezes rapidamente e depois voltar a piscar lentamente, o sketch foi reiniciado.
*/}

{/* Imagem ou GIF: LED verde piscando lentamente → pressionamento breve de R → três flashes rápidos → retomada das piscadas lentas. */}

## Restaurar o bootloader TinyUF2 integrado {#restore-tinyuf2}

<div style={{textAlign:'center'}}>{/* Botão BOOT e ferramenta de recuperação ISP */}</div>

Use este procedimento de recuperação quando o TinyUF2 estiver ausente ou precisar ser restaurado. O kit de recuperação pode sobrescrever o aplicativo existente.

**Passo 1.** Baixe e extraia o <a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-bootloader-recovery.zip" download="xiao-ch32x035-bootloader-recovery.zip">kit de recuperação do bootloader XIAO CH32X035</a> e execute `flash.bat` no Windows. Siga a solicitação de conexão USB da ferramenta.

**Passo 2.** Desconecte o USB, mantenha **B (BOOT)** pressionado e reconecte o USB. Solte **B (BOOT)** após um a dois segundos. A placa entra no modo WCH USB ISP e a ferramenta de recuperação grava `tinyuf2.bin`.

**Passo 3.** Após a ferramenta informar que a gravação e a verificação foram bem-sucedidas, desconecte o USB e siga os passos em <a href="#upload-with-r-button">Entrar no modo de gravação com R</a> para verificar se `XIAO035BOOT` aparece.

## Solução de problemas

### P1: E se eu não encontrar XIAO035BOOT? {#xiao035boot-not-found}

Se `XIAO035BOOT` não aparecer no gerenciador de arquivos, verifique se o cabo USB permite a transferência de dados e mantenha R pressionado enquanto reconecta o USB a outra porta do computador (consulte [Entrar no modo de gravação com R](#gravação-com-botão-r)). Se a unidade ainda não aparecer, consulte [Restaurar o bootloader TinyUF2 integrado](#restaurar-tinyuf2).

### P2: E se a ferramenta de recuperação do TinyUF2 não conseguir abrir o dispositivo no Windows?

Se o Windows detectar o dispositivo WCH USB ISP, mas `flash.bat` não conseguir abri-lo, use o [Zadig](https://zadig.akeo.ie/) para instalar o driver WinUSB para esse dispositivo.

1. Siga [Restaurar o bootloader TinyUF2 integrado](#restaurar-tinyuf2) para entrar no modo WCH USB ISP mantendo **B (BOOT)** pressionado enquanto conecta o USB.
2. No Zadig, selecione **Options > List All Devices**. Selecione o dispositivo WCH USB ISP com o ID USB `1A86:55E0`. Se esse ID não aparecer, verifique se a placa entrou no modo ISP.
3. Selecione **WinUSB** como driver de destino e clique em **Install Driver** ou **Replace Driver**.
4. Execute `flash.bat` novamente. Após a gravação e a verificação serem concluídas com sucesso, siga os passos em [Entrar no modo de gravação com R](#gravação-com-botão-r) e verifique se `XIAO035BOOT` aparece no gerenciador de arquivos.

## Recursos

**Projeto de hardware**

- **📄[Folha de dados]** [CH32X035DS0](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/CH32X035DS0.PDF)
- **📄[Esquemático]** [Esquemático do XIAO CH32X035](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XIAO_CH32X035_V1.00_SCH_261202.pdf)
- **🗃️[Arquivos de projeto da PCB]**
  - [Projeto KiCad do XIAO CH32X035](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XIAO_CH32X035_V1.00_SCH%26PCB_261202.zip)

<!-- - **[GitHub]** [SDK WCH CH32X035 e exemplos de referência](https://github.com/openwch/ch32x035)
- **[GitHub]** [Núcleo Arduino da WCH](https://github.com/openwch/arduino_core_ch32) -->

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
