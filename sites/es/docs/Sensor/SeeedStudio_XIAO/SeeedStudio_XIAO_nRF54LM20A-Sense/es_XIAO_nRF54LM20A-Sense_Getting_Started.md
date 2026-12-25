---
title: Primeros pasos con XIAO nRF54LM20A Sense
description: "Placa Nordic nRF54LM20A (Cortex-M33 de 128 MHz + coprocesador RISC-V, 2 MB de NVM + 8 MB de Flash, 512 KB de RAM, PMIC nPM1300) con BLE 6.0/Matter/Thread, 28 GPIO y una IMU y un micrófono Sense."
keywords:
  - xiao
  - nrf54lm20a
  - multiplexación_de_pines
image: https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/Seeed-Studio-XIAO-nRF54LM20A-Sense.webp
slug: /xiao_nrf54lm20a_getting_started
sku: 100018440
last_update:
  date: 08/24/2026
  author: Zeller
createdAt: '2025-05-13'
updatedAt: '2026-11-27'
url: https://wiki.seeedstudio.com/es/xiao_nrf54lm20a_getting_started/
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
                  Consigue uno ahora 🖱️
                </font>
              </span>
            </strong>
          </a>
        </div>
  </table>
</div>

## Introducción

Seeed Studio XIAO nRF54LM20A Sense es una placa de desarrollo inalámbrica compacta y de consumo ultrabajo basada en el SoC nRF54LM20A de Nordic Semiconductor. Combina un procesador Arm Cortex-M33 de 128 MHz, 512 KB de RAM, 2 MB de NVM integrada, conectividad inalámbrica multiprotocolo de 2,4 GHz, una IMU integrada, un micrófono digital, 8 MB de memoria flash externa, un conector de antena IPEX y un PMIC nPM1300 para aplicaciones avanzadas de IoT alimentadas por batería, dispositivos vestibles, detección inteligente e IA en el borde.

### Especificaciones

<table>
  <thead>
    <tr>
      <th>Nombre del producto</th>
      <th>Seeed Studio XIAO nRF54LM20A</th>
      <th>Seeed Studio XIAO nRF54LM20A Sense</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Procesador</strong></td>
      <td colspan="2">Arm® Cortex®-M33 de 128 MHz &amp; coprocesador RISC-V de 128 MHz</td>
    </tr>
    <tr>
      <td><strong>RAM</strong></td>
      <td colspan="2">512 KB</td>
    </tr>
    <tr>
      <td><strong>Memoria flash</strong></td>
      <td colspan="2">2 MB de memoria no volátil (NVM)</td>
    </tr>
    <tr>
      <td><strong>Memoria flash externa</strong></td>
      <td colspan="2">8 MB de memoria flash externa integrada</td>
    </tr>
    <tr>
      <td><strong>PMIC / Batería</strong></td>
      <td colspan="2">PMIC nPM1300 para regulación de alimentación y carga de batería</td>
    </tr>
    <tr>
      <td><strong>Interfaz</strong></td>
      <td colspan="2">
        28 pines GPIO<br/>
        9 pines analógicos<br/>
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
        1 LED de usuario (3 colores R/G/B)<br/>
        1 LED de carga (indicador de carga de batería)<br/>
        1 botón de reinicio<br/>
        1 botón de usuario<br/>
        1 conector IPEX4 (para antena externa)
      </td>
      <td>
        1 LED de usuario (3 colores R/G/B)<br/>
        1 LED de carga (indicador de carga de batería)<br/>
        1 botón de reinicio<br/>
        1 botón de usuario<br/>
        1 conector IPEX4 (para antena externa)<br/>
        1 IMU de 6 ejes<br/>
        1 micrófono PDM
      </td>
    </tr>
    <tr>
      <td><strong>Conectividad inalámbrica</strong></td>
      <td colspan="2">
        Bluetooth LE 6.0 (incluye sondeo de canal)<br/>
        Bluetooth Mesh<br/>
        NFC<br/>
        Thread<br/>
        Zigbee<br/>
        Matter<br/>
        Amazon Sidewalk<br/>
        Protocolos propietarios de 2,4 GHz
      </td>
    </tr>
    <tr>
      <td><strong>Entrada de alimentación</strong></td>
      <td colspan="2">
        Tipo C: 5 V<br/>
        Batería: 3,7 V
      </td>
    </tr>
    <tr>
      <td><strong>Modo de bajo consumo (3,7 V@2 A)</strong></td>
      <td>/</td>
      <td>
        Suspensión ligera: ~9,96 µA<br/>
        Suspensión profunda (sistema apagado): ~4,76 µA<br/>
        Suspensión profunda (sistema apagado, activación por GRTC): ~4,92 µA<br/>
        Modo de envío: 0,33 µA
      </td>
    </tr>
    <tr>
      <td><strong>Compatibilidad de software</strong></td>
      <td colspan="2">
        Nordic nRF Connect SDK (basado en Zephyr RTOS)<br/>
        PlatformIO (basado en Zephyr RTOS)
      </td>
    </tr>
    <tr>
      <td><strong>Temperatura de funcionamiento</strong></td>
      <td colspan="2">De -20 °C a 70 °C</td>
    </tr>
    <tr>
      <td><strong>Dimensiones</strong></td>
      <td colspan="2">21 x 17,8 mm</td>
    </tr>
  </tbody>
</table>

### Características

- **Potente SoC con conectividad y seguridad avanzadas**

  Seeed Studio XIAO nRF54LM20A Sense es una placa de desarrollo inalámbrica compacta y de consumo ultrabajo basada en el SoC nRF54LM20A de Nordic Semiconductor. Cuenta con un procesador Arm Cortex-M33 de 128 MHz, 512 KB de RAM, 2 MB de NVM integrada, un coprocesador RISC-V de 128 MHz, conectividad inalámbrica multiprotocolo de 2,4 GHz, una IMU integrada, un micrófono digital, 8 MB de memoria flash externa, un conector de antena IPEX y un PMIC Nordic nPM1300 para una gestión eficiente de la alimentación. Con compatibilidad con Bluetooth LE, Bluetooth Channel Sounding, Bluetooth Mesh, Thread, Zigbee, Matter y protocolos propietarios de 2,4 GHz de hasta 4 Mbps, esta placa está diseñada para productos conectados de nueva generación. Los sensores integrados de movimiento y audio la hacen ideal para dispositivos vestibles, detección inteligente, TinyML, reconocimiento de gestos, dispositivos activados por voz y aplicaciones de IoT alimentadas por batería.

- **Eficiencia energética de consumo ultrabajo**

  Basada en Nordic nRF54LM20A y el PMIC nPM1300, XIAO nRF54LM20A Sense alcanza una corriente medida en suspensión profunda de solo 4,76 µA con alimentación BAT. Con el PMIC nPM1300 y su corriente BAT de 0,33 µA en modo de envío, registra una corriente media de 3,87 mA durante el funcionamiento inalámbrico activo, con una entrada de batería simulada de 3,7 V y una potencia de transmisión configurada en +8 dBm. La placa es ideal para aplicaciones de detección alimentadas por batería de larga duración, dispositivos vestibles y dispositivos IoT siempre activos.

- **Experiencia de desarrollo optimizada**

  La compatibilidad completa con Nordic nRF Connect SDK y PlatformIO (Zephyr) permite flujos de trabajo eficientes para el desarrollo de sistemas integrados.

## Descripción general del hardware

<Tabs>
<TabItem value="XIAO nRF54LM20A" label="XIAO nRF54LM20A" default>

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=nrf54lm20a" target="_blank" rel="noopener noreferrer">Explora el mapa interactivo de pines</a>
</div>

### Parte frontal de XIAO nRF54LM20A

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/fix/XIAO_nRF54LM20A_f.png" style={{width:800, height:'auto'}}/></div>

### Parte posterior de XIAO nRF54LM20A

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/fix/XIAO_nRF54LM20A_back.png" style={{width:800, height:'auto'}}/></div>

</TabItem>
<TabItem value="XIAO nRF54LM20A Sense" label="XIAO nRF54LM20A Sense">

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=nrf54lm20asense" target="_blank" rel="noopener noreferrer">Explora el mapa interactivo de pines</a>
</div>

### Parte frontal de XIAO nRF54LM20A Sense

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/getting_start/4_pin.png" style={{width:800, height:'auto'}}/></div>

### Parte posterior de XIAO nRF54LM20A Sense

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/getting_start/5_pin.png" style={{width:800, height:'auto'}}/></div>

</TabItem>
</Tabs>

## **Mapa de pines**

| Pin XIAO       | Función        | Pin del chip                      | Descripción                                                                 |
| :------------: | :------------: | :-------------------------------: | :-------------------------------------------------------------------------- |
| **Pines de alimentación** |     |                                   |                                                                             |
| VBUS           | VBUS           | -                                 | Entrada/salida de alimentación de 5 V                                       |
| GND            | GND            | -                                 | Tierra                                                                      |
| 3V3            | 3V3-OUT        | -                                 | Salida de alimentación de 3,3 V                                             |
| BAT+           | BAT+           | -                                 | Entrada de batería (supervisada por nPM1300 mediante I²C)                   |
| BAT-           | BAT-           | -                                 | Terminal negativo de la batería                                            |
| SHPHLD         | SHPHLD         | -                                 | Control del modo de envío/hibernación del PMIC (estado de envío de consumo ultrabajo) |
| **Pines de sistema y control** |  |                                   |                                                                             |
| RESET          | RESET          | -                                 | Reinicio de la placa                                                        |
| SWCLK          | SWCLK          | nRF54LM20A SWCLK / SAMD11 SWCLK   | Reloj de interfaz serie (para nRF54 y SAMD11)                               |
| SWDIO          | SWDIO          | nRF54LM20A SWDIO / SAMD11 SWDIO   | Datos de interfaz serie (para nRF54 y SAMD11)                               |
| SAMD11_RESET   | RESET          | SAMD11 RESET                      | Reinicio del coprocesador SAMD11                                            |
| **Pines de usuario y LED** |     |                                   |                                                                             |
| -              | USER_BUTTON    | P0.09                             | Entrada del botón de usuario                                                |
| -              | RGB-B          | P1.23                             | Canal azul del LED RGB integrado                                            |
| -              | RGB-G          | P1.24                             | Canal verde del LED RGB integrado                                           |
| -              | RGB-R          | P1.22                             | Canal rojo del LED RGB integrado                                            |
| **Pines de entrada analógica (ADC)** | |                                 |                                                                             |
| A0             | AIN0           | P1.00                             | Entrada analógica 0 / GPIO                                                  |
| A1             | AIN1           | P1.31                             | Entrada analógica 1 / GPIO                                                  |
| A2             | AIN2           | P1.30                             | Entrada analógica 2 / GPIO                                                  |
| A3             | AIN3           | P1.29                             | Entrada analógica 3 / GPIO                                                  |
| A7             | AIN7           | P1.03                             | Entrada analógica 7 / GPIO                                                  |
| **Pines I2C**  |                |                                   |                                                                             |
| SDA            | I2C_SDA        | P1.03                             | Línea de datos I2C (IMU y periférico)                                       |
| SCL            | I2C_SCL        | P1.07                             | Línea de reloj I2C (IMU y periférico)                                       |
| -              | BAT_SDA        | P1.18                             | SDA I2C del monitor de batería (nPM1300)                                    |
| -              | BAT_SCL        | P1.17                             | SCL I2C del monitor de batería (nPM1300)                                    |
| **Pines UART** |                |                                   |                                                                             |
| TX             | UART_TX        | P1.08                             | Transmisión UART                                                            |
| RX             | UART_RX        | P1.09                             | Recepción UART                                                              |
| **Pines SPI**  |                |                                   |                                                                             |
| MOSI           | SPI_MOSI       | P1.06                             | Salida del maestro y entrada del esclavo SPI                                |
| MISO           | SPI_MISO       | P1.05                             | Entrada del maestro y salida del esclavo SPI                               |
| SCK            | SPI_SCK        | P1.04                             | Reloj serie SPI                                                             |
| **Pines de periféricos integrados** | |                                  |                                                                             |
| -              | MIC_DAT        | P1.14                             | Línea de datos del micrófono                                                |
| -              | MIC_CLK        | P1.13                             | Línea de reloj del micrófono                                                |
| -              | IMU_SDA        | P0.08                             | SDA I2C de la IMU (IMU integrada)                                           |
| -              | IMU_SCL        | P0.07                             | SCL I2C de la IMU (IMU integrada)                                           |
| -              | IMU_CS         | P3.12                             | Selección de chip de la IMU                                                 |
| -              | IMU_INT1       | P0.06                             | Interrupción 1 de la IMU                                                    |
| -              | NFC            | P1.02 / P1.01                     | Pines de antena NFC                                                         |
| -              | GRTC           | P0.04 / P0.05                     | Pines RTC de propósito general                                              |

## Primeros pasos con PlatformIO

En esta sección, te guiaremos para que comiences rápidamente a usar la XIAO nRF54LM20A mediante el efecto de parpadeo multicolor de un LED RGB.
Completa los preparativos de hardware y software que se indican a continuación para configurar tu XIAO para el desarrollo posterior.

### Preparación del hardware

Necesitas preparar lo siguiente:

- 1 x [Seeed Studio XIAO nRF54LM20A Sense](https://www.seeedstudio.com/Seeed-Studio-XIAO-nRF54LM20A-Sense-p-6840.html)
- 1 x Ordenador
- 1 x Cable USB tipo C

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
                  Consigue uno ahora 🖱️
                </font>
              </span>
            </strong>
          </a>
        </div>
      </td>
    </tr>
  </table>
</div>

### Descargar VS Code

Descarga [VS Code](https://code.visualstudio.com/download) según el sistema que utilices.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/EEZStudio/pio_VSCode_1.png" style={{width:800, height:'auto'}}/></div>

### Instalar la extensión PlatformIO

Abre VSCode, haz clic en Extensions, busca PlatformIO y selecciona la opción para instalarlo. Una vez completada la instalación, reinicia VSCode.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/EEZStudio/pio_VScode_2.png" style={{width:800, height:'auto'}}/></div>

### Instalar el paquete de plataforma platform-seeedboards

Las placas de la serie Seeed Studio XIAO utilizan una plataforma PlatformIO personalizada, por lo que debes instalar manualmente el paquete de plataforma correspondiente.

- Ejecuta el siguiente comando para realizar una instalación nueva:

```bash
pio pkg install -g -p "https://github.com/Seeed-Studio/platform-seeedboards.git"
```

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_new_1.png" style={{width:800, height:'auto'}}/></div>
<br/>

- Si ya has utilizado placas de la serie Seeed Studio XIAO en PlatformIO, ejecuta el siguiente comando para actualizar:


```SHELL
# for Windows
pio pkg update -g -p "SeeedStudio=https://github.com/Seeed-Studio/platform-seeedboards.git"
# for macOS/Linux
pio pkg uninstall -g -p "SeeedStudio" && pio pkg install -g -p "SeeedStudio=https://github.com/Seeed-Studio/platform-seeedboards.git" --force
```


<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/fix/gett_start_1.png" style={{width:800, height:'auto'}}/></div>
<br/>


:::tip

Si deseas utilizar un proyecto de PlatformIO existente, sustituye el contenido de **platformio.ini** por lo siguiente:

```ini
[env:seeed-xiao-nrf54lm20a]
platform = https://github.com/Seeed-Studio/platform-seeedboards.git
framework = zephyr
board = seeed-xiao-nrf54lm20a
```

:::

### Crear un proyecto nuevo

1. Abre la extensión PlatformIO y selecciona **Create New Project**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_new_2.png" style={{width:800, height:'auto'}}/></div>
<br/>
2. Establece el nombre del proyecto y selecciona la placa de desarrollo, el framework y la ruta de almacenamiento de los archivos.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_new_3.png" style={{width:800, height:'auto'}}/></div>
<br/>
3. Una vez completada la creación, aparecerá un aviso para abrir el espacio de trabajo. Haz clic en OK.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_new_4.png" style={{width:800, height:'auto'}}/></div>
<br/>
4. Ve a la carpeta del proyecto. Si no especificaste una ruta personalizada, los archivos se almacenan en el directorio predeterminado.

- Ruta predeterminada para Windows:

```bash
<path>: C:\Users\your_name\Documents\PlatformIO\Projects
```

- Ruta predeterminada para Mac / Linux:

```bash
<path>: ~/Documents/PlatformIO/Projects
```

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_new_5.png" style={{width:800, height:'auto'}}/></div>

### Añadir el programa de parpadeo

Este tutorial se ha desarrollado con Zephyr RTOS. El proyecto consta de tres archivos principales:

- `main.c`: Programa principal que contiene la lógica de la aplicación.
- `app.overlay`: Archivo de superposición del árbol de dispositivos para configurar los periféricos de hardware.
- `prj.conf`: Archivo de configuración del proyecto para habilitar los módulos de Zephyr necesarios.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_new_6.png" style={{width:800, height:'auto'}}/></div>

1. Añade el programa **main.c**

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

2. Añade el archivo app.overlay

El archivo de superposición del árbol de dispositivos no existe en el ejemplo vacío recién creado. Debes añadirlo al directorio zephyr.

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

3. Modifica `prj.conf` y habilita las configuraciones correspondientes.

```prj
CONFIG_GPIO=y
CONFIG_PWM=y
CONFIG_SERIAL=n
```

### Compilar y cargar el programa

A continuación se presentan dos métodos para compilar y cargar el programa.

1. Compilar y cargar mediante el botón

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_new_8.png" style={{width:800, height:'auto'}}/></div>
<br/>
2. Compilar y cargar mediante la línea de comandos

```bash
pio run -e seeed-xiao-nrf54lm20a -t upload -v
```

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_new_9.png" style={{width:800, height:'auto'}}/></div>

### Observar el resultado

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_5.gif" style={{width:800, height:'auto'}}/></div>

## Antena Bluetooth

Esta placa utiliza una antena Bluetooth externa. Para garantizar una mejor calidad de la señal Bluetooth y mejorar la experiencia de uso, se recomienda instalar una antena Bluetooth.
El método de conexión se muestra a continuación:

<div style={{textAlign: 'center'}}>
  <img
    src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_6.gif"
    alt="Bluetooth antenna connection"
    style={{width: 800, height: 'auto'}}
  />
</div>

## Uso de la batería

La XIAO nRF54LM20A puede utilizar una batería de litio de 3,7 V como fuente de alimentación. Puedes consultar el siguiente diagrama para conocer el método de conexión.

<div style={{textAlign: 'center'}}>
  <img
    src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/getting_start/6_battry.png"
    alt="Battery wiring"
    style={{width: 600, height: 'auto'}}
  />
</div>

:::caution
Ten cuidado de no cortocircuitar los terminales positivo y negativo ni quemar la batería y el equipo al soldar.
Si la batería tiene carga, nunca la sueldes a la placa, ya que esto podría quemar el circuito. Un cortocircuito mientras el circuito está alimentado supone un riesgo considerable; se recomienda utilizar un adaptador.

:::

**Instrucciones de uso de las baterías:**

1. Utiliza baterías homologadas que cumplan las especificaciones.
2. XIAO puede conectarse al ordenador mediante un cable de datos mientras utiliza la batería. Puedes estar tranquilo: XIAO incorpora un chip de protección de circuitos que garantiza la seguridad.

### Funcionamiento del indicador de carga
Este ejemplo controla el LEDDRV1 integrado mediante la lectura del estado de VBUS, VBAT e IBAT del nPM1300: el LED se enciende durante la carga y se apaga cuando la batería está completamente cargada, no hay ninguna batería conectada o se desconecta el cable USB. Al mismo tiempo, el programa muestra el voltaje de la batería, la corriente de carga y el estado de carga a través del puerto serie para facilitar la supervisión del proceso.


<div className="github_container" style={{textAlign: 'center'}}>
    <a className="github_item" href="https://github.com/Seeed-Studio/platform-seeedboards/tree/main/examples/seeed-xiao-nrf54lm20a/zephyr-npm1300-register-read" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}> Descargar la biblioteca</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div><br/>



### Detección del voltaje de la batería

El XIAO nRF54LM20A integra una función de detección del voltaje de la batería que permite gestionar eficientemente las mediciones de energía mediante el interruptor de carga nPM1300-CAA. Esta guía se centra en analizar la implementación de software de la detección de la batería **(especialmente el código de main.c)** y te muestra cómo implementar y utilizar fácilmente esta función en un entorno PlatformIO, evitando la complejidad del SDK Zephyr NCS.

<div style={{textAlign:'center'}}>
    <img src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/gst_new_10.png" alt="XIAO nRF54L15 BLE Advertising Power Consumption" style={{width:1000, height:'auto', border:'1px solid #ccc', borderRadius:5, boxShadow:'2px 2px 8px rgba(0,0,0,0.2)'}}/>
    <p style={{fontSize:'0.9em', color:'#555', marginTop:10}}><em>Esquema de detección de la batería</em></p>
</div>

Función del chip nPM1300-CAA:

El nPM1300-CAA es un circuito integrado de gestión de energía (PMIC) altamente integrado que sustituye la función de interruptor de carga simple del TPS22916. No solo controla la conmutación del voltaje de la batería para una supervisión de bajo consumo, sino que también integra la carga, la regulación y la medición precisa del nivel de carga (mediante voltaje, corriente y temperatura) para maximizar la duración de la batería del nRF54LM20A.



<div className="github_container" style={{textAlign: 'center'}}>
    <a className="github_item" href="https://github.com/Seeed-Studio/platform-seeedboards/tree/main/examples/seeed-xiao-nrf54lm20a/zephyr-battery" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}> Descargar la biblioteca</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div><br/>

:::note
El siguiente ejemplo funciona tanto en PlatformIO como en nRF Connect SDK. Puede utilizarse directamente en PlatformIO, mientras que en el SDK es necesario añadir archivos manualmente. Consulta este [enlace](https://wiki.seeedstudio.com/es/xiao_nrf54l15_sense_getting_started/#placa-alimentada-por-batería)
:::

## Descripción general de los periféricos

Los circuitos periféricos de esta placa incluyen una IMU y un micrófono. Puedes ver su ubicación en el siguiente diagrama:

<div style={{textAlign: 'center'}}>
  <img
    src="https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/getting_start/8.IMU_MIC.png"
    alt="IMU and microphone locations"
    style={{width: 400, height: 'auto'}}
  />
</div>

## IMU

El XIAO nRF54LM20A Sense incorpora una IMU LSM6DS3TR-C con un acelerómetro de 3 ejes y un giroscopio de 3 ejes.

- [Uso de la IMU del XIAO nRF54LM20A](https://wiki.seeedstudio.com/es/xiao_nrf54lm20a_with_onboard/#IMU)

## Micrófono

El XIAO nRF54LM20A Sense está equipado con un micrófono digital MSM261DGT006 para la captura de audio.
- [Uso del micrófono del XIAO nRF54LM20A](https://wiki.seeedstudio.com/es/xiao_nrf54lm20a_with_onboard/#micrófono)

### Preguntas frecuentes

**P1: ¿Qué debo hacer si aparecen errores de compilación después de modificar los archivos de configuración?**

Si compilaste el proyecto anteriormente y después modificaste archivos de configuración (como `prj.conf`, `app.overlay` o `CMakeLists.txt`), se recomienda limpiar la caché de compilación antes de volver a compilar. Esto ayuda a evitar errores de compilación causados por archivos de caché obsoletos o dañados.

Ejecuta el siguiente comando:

```shell
pio run -t clean
```

---

**P2: ¿Por qué aparece `zsh: command not found: openocd` después de la instalación? (macOS)**

Este problema suele producirse porque el directorio del ejecutable de OpenOCD no se ha añadido al `PATH` del sistema. Puedes añadirlo permanentemente a tu archivo `~/.zshrc` mediante los siguientes comandos.

> **Nota:** Esta solución es **solo para macOS**.

```shell
echo 'export PATH="$HOME/Library/Application Support/Seeed/OpenOCD/tool-openocd/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
openocd --version
```

Si el número de versión se muestra correctamente, la configuración se ha completado.

---

**P3: ¿Qué debo hacer si falla el menú desplegable de proyectos de PlatformIO después de instalar varias veces la plataforma Seeed Studio XIAO?**



Si has instalado varias veces distintas versiones de la plataforma Seeed Studio XIAO para PlatformIO, los paquetes de plataforma duplicados u obsoletos pueden causar conflictos de versiones e impedir que los proyectos de PlatformIO se carguen correctamente.

Se recomienda eliminar todos los paquetes antiguos de la plataforma Seeed y dejar que PlatformIO descargue automáticamente la versión oficial más reciente.

Ejecuta el siguiente comando:

```shell
rm -rf ~/.platformio/packages/platform-seeed-* ~/.platformio/packages/framework-seeed-*
```

Después de la limpieza, vuelve a abrir PlatformIO y compila de nuevo tu proyecto.

## Recursos

### Seeed Studio XIAO nRF54LM20A

**Diseño de hardware**
- **📄[Hoja de datos]** [Hoja de datos del Nordic nRF54LM20A](https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/RES/nRF54LM20A_nRF54LM20B_Datasheet_v1.0.pdf)
- **📄[Esquema]** [Esquema del XIAO nRF54LM20A](https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/RES/XIAO_nRF54LM20A_Schematic.pdf )
- **🗃️[Archivos de diseño de PCB]** [Proyecto KiCad del XIAO nRF54LM20A](https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/RES/XIAO_nRF54LM20A_V1.0_SCH&PCB_260508.zip )
- **🗃️[Bibliotecas de diseño de PCB]** 
  - [Huellas de KiCad de XIAO Serie](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip )
  - [Símbolos SCH de KiCad de XIAO Serie](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip )
- **📄[Diagrama de pines]**[Hoja de pines del XIAO nRF54LM20A](https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/RES/XIAO_nRF54LM20A_Pin_definition.xlsx)

<!-- **Mecánica**
- **🗃️[Dimensiones 3D]** [Dimensiones del XIAO nRF54LM20A en DXF](1) -->

### Seeed Studio XIAO nRF54LM20A Sense

**Diseño de hardware**
- **📄[Hoja de datos]** [Hoja de datos del Nordic nRF54LM20A](https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/RES/nRF54LM20A_nRF54LM20B_Datasheet_v1.0.pdf)
- **📄[Esquema]** [Esquema del XIAO nRF54LM20A Sense](https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/RES/XIAO_nRF54LM20A_Schematic.pdf )
- **🗃️[Archivos de diseño de PCB]** [Proyecto KiCad del XIAO nRF54LM20A](https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/RES/XIAO_nRF54LM20A_V1.0_SCH&PCB_260508.zip )
- **🗃️[Bibliotecas de diseño de PCB]**
  - [Huellas de KiCad de XIAO Serie](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip )
  - [Símbolos SCH de KiCad de XIAO Serie](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip )
- **📄[Diagrama de pines]**[Hoja de pines del XIAO nRF54LM20A Sense](https://files.seeedstudio.com/wiki/XIAO_nRF54LM20A/getting_start/RES/XIAO_nRF54LM20A_Pin_definition.xlsx)

<!-- **Mecánica**
- **🗃️[Dimensiones 3D]** [Dimensiones del XIAO nRF54LM20A Sense en DXF](1) -->


## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintos tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion"></a>
</div>
