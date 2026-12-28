---
title: Primeiros passos com o XIAO nRF54LM20A Sense
description: "Placa Nordic nRF54LM20A (Cortex-M33 de 128 MHz + coprocessador RISC-V, 2 MB de NVM + 8 MB de Flash, 512 KB de RAM, PMIC nPM1300) com BLE 6.0/Matter/Thread, 28 GPIOs e IMU/microfone Sense."
keywords:
  - xiao
  - nrf54lm20a
  - multiplexação_de_pinos
image: https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/Seeed-Studio-XIAO-nRF54LM20A-Sense.webp
slug: /xiao_nrf54lm20a_getting_started
sku: 100018440
last_update:
  date: 08/24/2026
  author: Zeller
createdAt: '2025-05-13'
updatedAt: '2026-11-27'
url: https://wiki.seeedstudio.com/pt-br/xiao_nrf54lm20a_getting_started/
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Steppers from '@site/src/components/utils/Stepper';
import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/get_start_1.jpg" style={{width:600, height:'auto'}}/></div>

<div className="table-center">
  <table align="center">
        <div className="get_one_now_container" style={{textAlign: 'center'}}>
          <a
            className="get_one_now_item"
            href="https://www.seeedstudio.com/Seeed-Studio-XIAO-nRF54LM20A-Sense-p-6840.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            <strong>
              <span>
                <font color="#FFFFFF" size="4">
                  Adquira agora 🖱️
                </font>
              </span>
            </strong>
          </a>
        </div>
  </table>
</div>

## Introdução

A Seeed Studio XIAO nRF54LM20A Sense é uma placa de desenvolvimento sem fio compacta e de consumo ultrabaixo, baseada no SoC nRF54LM20A da Nordic Semiconductor. Ela combina um processador Arm Cortex-M33 de 128 MHz, 512 KB de RAM, 2 MB de NVM integrada ao chip, conectividade sem fio multiprotocolo de 2,4 GHz, IMU integrada, microfone digital, 8 MB de memória flash externa, conector de antena IPEX e PMIC nPM1300 para aplicações avançadas de IoT alimentadas por bateria, dispositivos vestíveis, sensoriamento inteligente e IA na borda.

### Especificações

<table>
  <thead>
    <tr>
      <th>Nome do produto</th>
      <th>Seeed Studio XIAO nRF54LM20A</th>
      <th>Seeed Studio XIAO nRF54LM20A Sense</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Processador</strong></td>
      <td colspan="2">Arm® Cortex®-M33 de 128 MHz &amp; coprocessador RISC-V de 128 MHz</td>
    </tr>
    <tr>
      <td><strong>RAM</strong></td>
      <td colspan="2">512KB</td>
    </tr>
    <tr>
      <td><strong>Flash</strong></td>
      <td colspan="2">2 MB de memória não volátil (NVM)</td>
    </tr>
    <tr>
      <td><strong>Flash externa</strong></td>
      <td colspan="2">8 MB de memória flash externa integrada</td>
    </tr>
    <tr>
      <td><strong>PMIC / Bateria</strong></td>
      <td colspan="2">PMIC nPM1300 para regulação de energia e carregamento da bateria</td>
    </tr>
    <tr>
      <td><strong>Interface</strong></td>
      <td colspan="2">
        28x pinos GPIO<br/>
        9x pinos analógicos<br/>
        1x I2C<br/>
        1x UART<br/>
        1x SPI<br/>
        1x NFC<br/>
        1x SHPHLD
      </td>
    </tr>
    <tr>
      <td><strong>Componentes integrados</strong></td>
      <td>
        1x LED do usuário (3 cores R/G/B)<br/>
        1x LED de carga (indicador de carregamento da bateria)<br/>
        1x botão de reinicialização<br/>
        1x botão do usuário<br/>
        1x conector IPEX4 (para antena externa)
      </td>
      <td>
        1x LED do usuário (3 cores R/G/B)<br/>
        1x LED de carga (indicador de carregamento da bateria)<br/>
        1x botão de reinicialização<br/>
        1x botão do usuário<br/>
        1x conector IPEX4 (para antena externa)<br/>
        1x IMU de 6 eixos<br/>
        1x microfone PDM
      </td>
    </tr>
    <tr>
      <td><strong>Conectividade sem fio</strong></td>
      <td colspan="2">
        Bluetooth LE 6.0 (inclui sondagem de canal)<br/>
        Bluetooth Mesh<br/>
        NFC<br/>
        Thread<br/>
        Zigbee<br/>
        Matter<br/>
        Amazon Sidewalk<br/>
        Protocolos proprietários de 2,4 GHz
      </td>
    </tr>
    <tr>
      <td><strong>Entrada de alimentação</strong></td>
      <td colspan="2">
        Tipo C: 5V<br/>
        Bateria: 3,7V
      </td>
    </tr>
    <tr>
      <td><strong>Modo de baixo consumo (3,7V@2A)</strong></td>
      <td>/</td>
      <td>
        Suspensão leve: ~9,96µA<br/>
        Suspensão profunda (sistema desligado): ~4,76µA<br/>
        Suspensão profunda (sistema desligado, ativação por GRTC): ~4,92µA<br/>
        Modo de transporte: 0,33µA
      </td>
    </tr>
    <tr>
      <td><strong>Compatibilidade de software</strong></td>
      <td colspan="2">
        Nordic nRF Connect SDK (baseado no Zephyr RTOS)<br/>
        PlatformIO (baseado no Zephyr RTOS)
      </td>
    </tr>
    <tr>
      <td><strong>Temperatura de operação</strong></td>
      <td colspan="2">-20°C a 70°C</td>
    </tr>
    <tr>
      <td><strong>Dimensões</strong></td>
      <td colspan="2">21 x 17,8mm</td>
    </tr>
  </tbody>
</table>

### Recursos

- **SoC potente com conectividade e segurança avançadas**

  A Seeed Studio XIAO nRF54LM20A Sense é uma placa de desenvolvimento sem fio compacta e de consumo ultrabaixo, equipada com o SoC nRF54LM20A da Nordic Semiconductor. Ela conta com um processador Arm Cortex-M33 de 128 MHz, 512 KB de RAM, 2 MB de NVM integrada ao chip, um coprocessador RISC-V de 128 MHz, conectividade sem fio multiprotocolo de 2,4 GHz, IMU integrada, microfone digital, 8 MB de memória flash externa, conector de antena IPEX e PMIC Nordic nPM1300 para gerenciamento eficiente de energia. Com suporte a Bluetooth LE, sondagem de canal Bluetooth, Bluetooth Mesh, Thread, Zigbee, Matter e protocolos proprietários de 2,4 GHz de até 4 Mbps, esta placa foi projetada para produtos conectados de última geração. Os sensores integrados de movimento e áudio a tornam ideal para dispositivos vestíveis, sensoriamento inteligente, TinyML, reconhecimento de gestos, dispositivos ativados por voz e aplicações de IoT alimentadas por bateria.

- **Eficiência energética com consumo ultrabaixo**

  Baseada no Nordic nRF54LM20A e no PMIC nPM1300, a XIAO nRF54LM20A Sense atinge uma corrente medida de apenas 4,76 µA em suspensão profunda quando alimentada por BAT. Com o PMIC nPM1300, a corrente em BAT no modo de transporte é de 0,33 µA. Em operação sem fio ativa, ela registra uma corrente média de 3,87 mA com uma entrada de bateria simulada de 3,7 V e potência de transmissão configurada em +8 dBm. A placa é ideal para aplicações de sensoriamento alimentadas por bateria de longa duração, dispositivos vestíveis e dispositivos IoT sempre ativos.

- **Experiência de desenvolvimento simplificada**

  O suporte completo ao Nordic nRF Connect SDK e ao PlatformIO (Zephyr) permite fluxos de trabalho eficientes para desenvolvimento embarcado.

## Visão geral do hardware

<Tabs>
<TabItem value="XIAO nRF54LM20A" label="XIAO nRF54LM20A" default>

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=nrf54lm20a" target="_blank" rel="noopener noreferrer">Explore a pinagem interativa</a>
</div>

### Frente do XIAO nRF54LM20A

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/fix/XIAO_nRF54LM20A_f.png" style={{width:800, height:'auto'}}/></div>

### Verso do XIAO nRF54LM20A

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/fix/XIAO_nRF54LM20A_back.png" style={{width:800, height:'auto'}}/></div>

</TabItem>
<TabItem value="XIAO nRF54LM20A Sense" label="XIAO nRF54LM20A Sense">

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=nrf54lm20asense" target="_blank" rel="noopener noreferrer">Explore a pinagem interativa</a>
</div>

### Frente do XIAO nRF54LM20A Sense

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/getting_start/4_pin.png" style={{width:800, height:'auto'}}/></div>

### Verso do XIAO nRF54LM20A Sense

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/getting_start/5_pin.png" style={{width:800, height:'auto'}}/></div>

</TabItem>
</Tabs>

## **Mapa de pinos**

| Pino XIAO       | Função       | Pino do chip                          | Descrição                                                                 |
| :------------: | :------------: | :-------------------------------: | :-------------------------------------------------------------------------- |
| **Pinos de alimentação** |                |                                   |                                                                             |
| VBUS           | VBUS           | -                                 | Entrada/saída de alimentação de 5V                                                       |
| GND            | GND            | -                                 | Terra                                                                      |
| 3V3            | 3V3-OUT        | -                                 | Saída de alimentação de 3,3V                                                           |
| BAT+           | BAT+           | -                                 | Entrada da bateria (monitorada pelo nPM1300 via I²C)                                |
| BAT-           | BAT-           | -                                 | Terminal negativo da bateria                                                  |
| SHPHLD         | SHPHLD         | -                                 | Controle do modo de transporte/hibernação do PMIC (estado de transporte de consumo ultrabaixo)          |
| **Pinos de sistema e controle** |        |                                   |                                                                             |
| RESET          | RESET          | -                                 | Reinicialização da placa                                                                 |
| SWCLK          | SWCLK          | nRF54LM20A SWCLK / SAMD11 SWCLK   | Relógio serial de depuração (para nRF54 e SAMD11)                                    |
| SWDIO          | SWDIO          | nRF54LM20A SWDIO / SAMD11 SWDIO   | Dados seriais de depuração (para nRF54 e SAMD11)                                    |
| SAMD11_RESET   | RESET          | SAMD11 RESET                      | Reinicialização do coprocessador SAMD11                                                  |
| **Pinos do usuário e do LED** |            |                                   |                                                                             |
| -              | USER_BUTTON    | P0.09                             | Entrada do botão do usuário                                                           |
| -              | RGB-B          | P1.23                             | Canal azul do LED RGB integrado                                                |
| -              | RGB-G          | P1.24                             | Canal verde do LED RGB integrado                                               |
| -              | RGB-R          | P1.22                             | Canal vermelho do LED RGB integrado                                                 |
| **Pinos de entrada analógica (ADC)** |      |                                   |                                                                             |
| A0             | AIN0           | P1.00                             | Entrada analógica 0 / GPIO                                                       |
| A1             | AIN1           | P1.31                             | Entrada analógica 1 / GPIO                                                       |
| A2             | AIN2           | P1.30                             | Entrada analógica 2 / GPIO                                                       |
| A3             | AIN3           | P1.29                             | Entrada analógica 3 / GPIO                                                       |
| A7             | AIN7           | P1.03                             | Entrada analógica 7 / GPIO                                                       |
| **Pinos I2C**   |                |                                   |                                                                             |
| SDA            | I2C_SDA        | P1.03                             | Linha de dados I2C (IMU e periférico)                                            |
| SCL            | I2C_SCL        | P1.07                             | Linha de relógio I2C (IMU e periférico)                                           |
| -              | BAT_SDA        | P1.18                             | SDA I2C do monitor de bateria (nPM1300)                                           |
| -              | BAT_SCL        | P1.17                             | SCL I2C do monitor de bateria (nPM1300)                                           |
| **Pinos UART**  |                |                                   |                                                                             |
| TX             | UART_TX        | P1.08                             | Transmissão UART                                                               |
| RX             | UART_RX        | P1.09                             | Recepção UART                                                                |
| **Pinos SPI**   |                |                                   |                                                                             |
| MOSI           | SPI_MOSI       | P1.06                             | Saída do mestre e entrada do escravo SPI                                                     |
| MISO           | SPI_MISO       | P1.05                             | Entrada do mestre e saída do escravo SPI                                                     |
| SCK            | SPI_SCK        | P1.04                             | Relógio serial SPI                                                            |
| **Pinos dos periféricos integrados** |      |                                   |                                                                             |
| -              | MIC_DAT        | P1.14                             | Linha de dados do microfone                                                        |
| -              | MIC_CLK        | P1.13                             | Linha de relógio do microfone                                                       |
| -              | IMU_SDA        | P0.08                             | SDA I2C da IMU (IMU integrada)                                                   |
| -              | IMU_SCL        | P0.07                             | SCL I2C da IMU (IMU integrada)                                                   |
| -              | IMU_CS         | P3.12                             | Seleção de chip da IMU                                                             |
| -              | IMU_INT1       | P0.06                             | Interrupção 1 da IMU                                                             |
| -              | NFC            | P1.02 / P1.01                     | Pinos da antena NFC                                                            |
| -              | GRTC           | P0.04 / P0.05                     | Pinos do RTC de uso geral                                                    |

## Primeiros passos com o PlatformIO

Nesta seção, vamos orientar você a começar rapidamente com o XIAO nRF54LM20A usando o efeito de piscar em várias cores de um LED RGB.
Conclua as preparações de hardware e software abaixo para configurar seu XIAO para o desenvolvimento posterior.

### Preparação do hardware

Você precisará dos seguintes itens:

- 1 x [Seeed Studio XIAO nRF54LM20A Sense](https://www.seeedstudio.com/Seeed-Studio-XIAO-nRF54LM20A-Sense-p-6840.html)
- 1 x Computador
- 1 x Cabo USB tipo C

<div className="table-center">
  <table align="center">
    <tr>
      <th>Seeed Studio XIAO nRF54LM20A Sense</th>
    </tr>
    <tr>
      <td>
        <div style={{textAlign: 'center'}}>
          <img
            src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/1X1A9197.jpg"
            style={{width: 400, height: 'auto'}}
          />
        </div>
      </td>
    </tr>
    <tr>
      <td>
        <div className="get_one_now_container" style={{textAlign: 'center'}}>
          <a
            className="get_one_now_item"
            href="https://www.seeedstudio.com/Seeed-Studio-XIAO-nRF54LM20A-Sense-p-6840.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            <strong>
              <span>
                <font color="#FFFFFF" size="4">
                  Adquira agora 🖱️
                </font>
              </span>
            </strong>
          </a>
        </div>
      </td>
    </tr>
  </table>
</div>

### Baixar o VS Code

Baixe o [VS Code](https://code.visualstudio.com/download) de acordo com o sistema que você utiliza.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/EEZStudio/pio_VSCode_1.png" style={{width:800, height:'auto'}}/></div>

### Instalar a extensão PlatformIO

Abra o VSCode, clique em Extensions, pesquise por PlatformIO e selecione a opção de instalação. Após a conclusão da instalação, reinicie o VSCode.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/EEZStudio/pio_VScode_2.png" style={{width:800, height:'auto'}}/></div>

### Instalar o pacote de plataforma platform-seeedboards

As placas da série Seeed Studio XIAO usam uma plataforma PlatformIO personalizada, portanto, é necessário instalar manualmente o pacote de plataforma correspondente.

- Execute o seguinte comando para uma nova instalação:

```bash
pio pkg install -g -p "https://github.com/Seeed-Studio/platform-seeedboards.git"
```

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_new_1.png" style={{width:800, height:'auto'}}/></div>
<br/>

- Se você já usou placas da série Seeed Studio XIAO no PlatformIO, execute o comando abaixo para atualizar:


```SHELL
# for Windows
pio pkg update -g -p "SeeedStudio=https://github.com/Seeed-Studio/platform-seeedboards.git"
# for macOS/Linux
pio pkg uninstall -g -p "SeeedStudio" && pio pkg install -g -p "SeeedStudio=https://github.com/Seeed-Studio/platform-seeedboards.git" --force
```


<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/fix/gett_start_1.png" style={{width:800, height:'auto'}}/></div>
<br/>


:::tip

Se quiser usar um projeto PlatformIO existente, substitua o conteúdo de **platformio.ini** da seguinte forma:

```ini
[env:seeed-xiao-nrf54lm20a]
platform = https://github.com/Seeed-Studio/platform-seeedboards.git
framework = zephyr
board = seeed-xiao-nrf54lm20a
```

:::

### Criar um novo projeto

1. Abra a extensão PlatformIO e selecione **Create New Project**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_new_2.png" style={{width:800, height:'auto'}}/></div>
<br/>
2. Defina o nome do projeto e selecione a placa de desenvolvimento, o framework e o caminho de armazenamento dos arquivos.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_new_3.png" style={{width:800, height:'auto'}}/></div>
<br/>
3. Após a conclusão da criação, aparecerá uma solicitação para abrir o espaço de trabalho. Clique em OK.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_new_4.png" style={{width:800, height:'auto'}}/></div>
<br/>
4. Acesse a pasta do projeto. Os arquivos são armazenados no diretório padrão se você não tiver especificado um caminho personalizado.

- Padrão para Windows:

```bash
<path>: C:\Users\your_name\Documents\PlatformIO\Projects
```

- Padrão para Mac / Linux:

```bash
<path>: ~/Documents/PlatformIO/Projects
```

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_new_5.png" style={{width:800, height:'auto'}}/></div>

### Adicionar o programa de piscar

Este tutorial foi desenvolvido com base no Zephyr RTOS. O projeto consiste em três arquivos principais:

- `main.c`: Programa principal que contém a lógica da aplicação.
- `app.overlay`: Arquivo de sobreposição Devicetree para configuração dos periféricos de hardware.
- `prj.conf`: Arquivo de configuração do projeto para habilitar os módulos Zephyr necessários.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_new_6.png" style={{width:800, height:'auto'}}/></div>

1. Adicione o programa **main.c**

<details>

<summary>main.c</summary>

```c

/*
 * Copyright (c) 2016 Intel Corporation
 *
 * SPDX-License-Identifier: Apache-2.0
 */

#include <zephyr/kernel.h>
#include <zephyr/device.h>
#include <zephyr/drivers/pwm.h>
#include <nrfx_power.h>

#define PWM_PERIOD_NS 1000000U
#define STEP_TIME_MS 500

#define LED_R_NODE DT_ALIAS(pwm_led0)
#define LED_G_NODE DT_ALIAS(pwm_led2)
#define LED_B_NODE DT_ALIAS(pwm_led1)

#if !DT_NODE_EXISTS(LED_R_NODE) || !DT_NODE_EXISTS(LED_G_NODE) || !DT_NODE_EXISTS(LED_B_NODE)
#error "This RGB blink demo expects pwm-led0/pwm-led1/pwm-led2 devicetree aliases"
#endif

static const struct pwm_dt_spec led_r = PWM_DT_SPEC_GET(LED_R_NODE);
static const struct pwm_dt_spec led_g = PWM_DT_SPEC_GET(LED_G_NODE);
static const struct pwm_dt_spec led_b = PWM_DT_SPEC_GET(LED_B_NODE);

struct rgb_step {
	uint8_t r;
	uint8_t g;
	uint8_t b;
	uint32_t delay_ms;
};

static int pwm_set_u8(const struct pwm_dt_spec *led, uint8_t level)
{
	uint32_t duty_ns = (PWM_PERIOD_NS * (uint32_t)level) / 255U;

	return pwm_set_dt(led, PWM_PERIOD_NS, duty_ns);
}

static int rgb_set(uint8_t r, uint8_t g, uint8_t b)
{
	int ret;

	ret = pwm_set_u8(&led_r, r);
	if (ret < 0) {
		return ret;
	}

	ret = pwm_set_u8(&led_g, g);
	if (ret < 0) {
		return ret;
	}

	ret = pwm_set_u8(&led_b, b);
	if (ret < 0) {
		return ret;
	}

	return 0;
}

int main(void)
{
	int ret;

#if defined(CONFIG_NRFX_POWER)
	nrfx_power_constlat_mode_request();
#endif

	if (!device_is_ready(led_r.dev) || !device_is_ready(led_g.dev) || !device_is_ready(led_b.dev)) {
		return -1;
	}

	static const struct rgb_step demo[] = {
		{ 255, 0, 0, STEP_TIME_MS },
		{ 0, 255, 0, STEP_TIME_MS },
		{ 0, 0, 255, STEP_TIME_MS },
		{ 255, 255, 0, STEP_TIME_MS },
		{ 0, 255, 255, STEP_TIME_MS },
		{ 255, 0, 255, STEP_TIME_MS },
		{ 255, 255, 255, STEP_TIME_MS },
		{ 0, 0, 0, STEP_TIME_MS },
	};

	while (1) {
		for (size_t i = 0; i < ARRAY_SIZE(demo); i++) {
			ret = rgb_set(demo[i].r, demo[i].g, demo[i].b);
			if (ret < 0) {
				return ret;
			}
			k_msleep(demo[i].delay_ms);
		}
	}

	return 0;
}
```

</details>

2. Adicione o arquivo app.overlay

O arquivo de sobreposição devicetree não existe no exemplo vazio recém-criado. Você precisa adicioná-lo ao diretório zephyr.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_new_7.png" style={{width:800, height:'auto'}}/></div>

<details>

<summary>app.overlay</summary>

```dts
/*
 * Device tree overlay for XIAO nRF54LM20A RGB LED PWM demo.
 *
 * PWM20 peripheral is used for RGB LED control:
 *   - Channel 0: P1.22 (Red LED)   -> pwm_led0
 *   - Channel 1: P1.23 (Blue LED)  -> pwm_led1
 *   - Channel 2: P1.24 (Green LED) -> pwm_led2
 */

&pwm20 {
	status = "okay";
};

/ {
	pwmleds {
		compatible = "pwm-leds";

		pwm_led0: pwm_led_0 {
			pwms = <&pwm20 0 PWM_MSEC(20) PWM_POLARITY_INVERTED>;
			label = "Red LED";
		};

		pwm_led1: pwm_led_1 {
			pwms = <&pwm20 1 PWM_MSEC(20) PWM_POLARITY_INVERTED>;
			label = "Blue LED";
		};

		pwm_led2: pwm_led_2 {
			pwms = <&pwm20 2 PWM_MSEC(20) PWM_POLARITY_INVERTED>;
			label = "Green LED";
		};
	};
};

/ {
	aliases {
		pwm-led0 = &pwm_led0;
		pwm-led1 = &pwm_led1;
		pwm-led2 = &pwm_led2;
	};
};
```

</details>

3. Modifique `prj.conf` e habilite as configurações correspondentes.

```prj
CONFIG_GPIO=y
CONFIG_PWM=y
CONFIG_SERIAL=n
```

### Compilar e enviar o programa

A seguir, são apresentados dois métodos de compilação e envio.

1. Compilar e enviar pelo botão

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_new_8.png" style={{width:800, height:'auto'}}/></div>
<br/>
2. Compilar e enviar pela linha de comando

```bash
pio run -e seeed-xiao-nrf54lm20a -t upload -v
```

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_new_9.png" style={{width:800, height:'auto'}}/></div>

### Observar o resultado

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_5.gif" style={{width:800, height:'auto'}}/></div>

## Antena Bluetooth

Esta placa usa uma antena Bluetooth externa. Para garantir uma melhor qualidade do sinal Bluetooth e aprimorar sua experiência de uso, recomenda-se instalar uma antena Bluetooth.
O método de conexão é mostrado abaixo:

<div style={{textAlign: 'center'}}>
  <img
    src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_6.gif"
    alt="Bluetooth antenna connection"
    style={{width: 800, height: 'auto'}}
  />
</div>

## Uso da bateria

O XIAO nRF54LM20A pode usar uma bateria de lítio de 3,7 V como fonte de alimentação. Consulte o diagrama a seguir para saber como fazer a ligação.

<div style={{textAlign: 'center'}}>
  <img
    src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/getting_start/6_battry.png"
    alt="Battery wiring"
    style={{width: 600, height: 'auto'}}
  />
</div>

:::caution
Tenha cuidado para não causar curto-circuito entre os terminais positivo e negativo e queimar a bateria e o equipamento durante a soldagem.
Se a bateria estiver carregada, nunca a solde na placa, pois isso pode queimar a placa de circuito. Um curto-circuito com o circuito energizado representa um risco significativo; recomenda-se usar um adaptador.

:::

**Instruções de uso das baterias:**

1. Use baterias qualificadas que atendam às especificações.
2. O XIAO pode ser conectado ao computador por um cabo de dados enquanto usa a bateria. Fique tranquilo: o XIAO possui um chip de proteção de circuito integrado, o que torna essa conexão segura.

### Funcionamento do indicador de carregamento
Este exemplo controla o LEDDRV1 integrado lendo o estado de VBUS, VBAT e IBAT do nPM1300: o LED acende durante o carregamento e apaga quando a bateria está totalmente carregada, quando nenhuma bateria está conectada ou quando o cabo USB é desconectado. Enquanto isso, o programa envia a tensão da bateria, a corrente e o estado de carregamento pela porta serial para facilitar o monitoramento do processo.


<div className="github_container" style={{textAlign: 'center'}}>
    <a className="github_item" href="https://github.com/Seeed-Studio/platform-seeedboards/tree/main/examples/seeed-xiao-nrf54lm20a/zephyr-npm1300-register-read" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}> Baixar a biblioteca</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div><br/>



### Detecção da tensão da bateria

O XIAO nRF54LM20A integra um recurso de detecção da tensão da bateria que se concentra no gerenciamento eficiente das medições de energia da bateria usando a chave de carga nPM1300-CAA. Este guia se concentrará na análise da implementação em software da detecção da bateria **(especialmente o código main.c)** e orientará você sobre como implantar e usar facilmente esse recurso em um ambiente PlatformIO, evitando a complexidade do Zephyr NCS SDK.

<div style={{textAlign:'center'}}>
    <img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_new_10.png" alt="XIAO nRF54L15 BLE Advertising Power Consumption" style={{width:1000, height:'auto', border:'1px solid #ccc', borderRadius:5, boxShadow:'2px 2px 8px rgba(0,0,0,0.2)'}}/>
    <p style={{fontSize:'0.9em', color:'#555', marginTop:10}}><em>Esquema de detecção da bateria</em></p>
</div>

O que o chip nPM1300-CAA faz:

O nPM1300-CAA é um circuito integrado de gerenciamento de energia (PMIC) altamente integrado que substitui a função simples de chave de carga do TPS22916. Ele não apenas controla o chaveamento da tensão da bateria para monitoramento de baixo consumo, mas também integra carregamento, regulação e medição precisa da carga (por meio de tensão, corrente e temperatura) para maximizar a vida útil da bateria do nRF54LM20A.



<div className="github_container" style={{textAlign: 'center'}}>
    <a className="github_item" href="https://github.com/Seeed-Studio/platform-seeedboards/tree/main/examples/seeed-xiao-nrf54lm20a/zephyr-battery" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}> Baixar a biblioteca</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div><br/>

:::note
O exemplo a seguir funciona tanto no PlatformIO quanto no nRF Connect SDK. Ele pode ser usado diretamente no PlatformIO, enquanto o SDK exige a adição manual de arquivos. Consulte este [link](https://wiki.seeedstudio.com/pt-br/xiao_nrf54l15_sense_getting_started/#placa-alimentada-por-bateria)
:::

## Visão geral dos periféricos

Os circuitos periféricos desta placa incluem uma IMU e um microfone. Você pode ver suas localizações no diagrama abaixo:

<div style={{textAlign: 'center'}}>
  <img
    src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/getting_start/8.IMU_MIC.png"
    alt="IMU and microphone locations"
    style={{width: 400, height: 'auto'}}
  />
</div>

## IMU

O XIAO nRF54LM20A Sense possui uma IMU LSM6DS3TR-C com um acelerômetro de 3 eixos e um giroscópio de 3 eixos.

- [Uso da IMU do XIAO nRF54LM20A](https://wiki.seeedstudio.com/pt-br/xiao_nrf54lm20a_with_onboard/#imu)

## Microfone

O XIAO nRF54LM20A Sense está equipado com um microfone digital MSM261DGT006 para captura de áudio.
- [Uso do microfone do XIAO nRF54LM20A](https://wiki.seeedstudio.com/pt-br/xiao_nrf54lm20a_with_onboard/#microfone)

### Perguntas frequentes

**P1: O que devo fazer se ocorrerem erros de compilação após modificar os arquivos de configuração?**

Se você compilou o projeto anteriormente e depois modificou arquivos de configuração (como `prj.conf`, `app.overlay` ou `CMakeLists.txt`), recomenda-se limpar o cache de compilação antes de compilar novamente. Isso ajuda a evitar erros de compilação causados por arquivos de cache desatualizados ou corrompidos.

Execute o seguinte comando:

```shell
pio run -t clean
```

---

**P2: Por que recebo `zsh: command not found: openocd` após a instalação? (macOS)**

Esse problema geralmente ocorre porque o diretório do executável do OpenOCD não foi adicionado ao `PATH` do sistema. Você pode adicioná-lo permanentemente ao arquivo `~/.zshrc` usando os comandos a seguir.

> **Observação:** Esta solução é **apenas para macOS**.

```shell
echo 'export PATH="$HOME/Library/Application Support/Seeed/OpenOCD/tool-openocd/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
openocd --version
```

Se o número da versão for exibido corretamente, a configuração estará concluída.

---

**P3: O que devo fazer se a lista suspensa de projetos do PlatformIO falhar após instalar a plataforma Seeed Studio XIAO várias vezes?**



Se você instalou diferentes versões da plataforma Seeed Studio XIAO para PlatformIO várias vezes, pacotes de plataforma duplicados ou desatualizados podem causar conflitos de versão e impedir que os projetos do PlatformIO sejam carregados corretamente.

Recomenda-se remover todos os pacotes antigos da plataforma Seeed e deixar que o PlatformIO baixe automaticamente a versão oficial mais recente.

Execute o seguinte comando:

```shell
rm -rf ~/.platformio/packages/platform-seeed-* ~/.platformio/packages/framework-seeed-*
```

Após a limpeza, reabra o PlatformIO e compile seu projeto novamente.

## Recursos

### Seeed Studio XIAO nRF54LM20A

**Projeto de hardware**
- **📄[Folha de dados]** [Folha de dados do Nordic nRF54LM20A](https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/RES/nRF54LM20A_nRF54LM20B_Datasheet_v1.0.pdf)
- **📄[Esquema]** [Esquema do XIAO nRF54LM20A](https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/RES/XIAO_nRF54LM20A_Schematic.pdf )
- **🗃️[Arquivos de projeto da PCB]** [Projeto KiCad do XIAO nRF54LM20A](https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/RES/XIAO_nRF54LM20A_V1.0_SCH&PCB_260508.zip )
- **🗃️[Bibliotecas de projeto da PCB]** 
  - [Footprints KiCad da série XIAO](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip )
  - [Símbolos esquemáticos KiCad da série XIAO](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip )
- **📄[Diagrama de pinagem]**[Folha de pinagem do XIAO nRF54LM20A](https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/RES/XIAO_nRF54LM20A_Pin_definition.xlsx)

<!-- **Mecânica**
- **🗃️[Dimensões 3D]** [Dimensões do XIAO nRF54LM20A em DXF](1) -->

### Seeed Studio XIAO nRF54LM20A Sense

**Projeto de hardware**
- **📄[Folha de dados]** [Folha de dados do Nordic nRF54LM20A](https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/RES/nRF54LM20A_nRF54LM20B_Datasheet_v1.0.pdf)
- **📄[Esquema]** [Esquema do XIAO nRF54LM20A Sense](https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/RES/XIAO_nRF54LM20A_Schematic.pdf )
- **🗃️[Arquivos de projeto da PCB]** [Projeto KiCad do XIAO nRF54LM20A](https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/RES/XIAO_nRF54LM20A_V1.0_SCH&PCB_260508.zip )
- **🗃️[Bibliotecas de projeto da PCB]**
  - [Footprints KiCad da série XIAO](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip )
  - [Símbolos esquemáticos KiCad da série XIAO](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip )
- **📄[Diagrama de pinagem]**[Folha de pinagem do XIAO nRF54LM20A Sense](https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/RES/XIAO_nRF54LM20A_Pin_definition.xlsx)

<!-- **Mecânica**
- **🗃️[Dimensões 3D]** [Dimensões do XIAO nRF54LM20A Sense em DXF](1) -->


## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes formas de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion"></a>
</div>
