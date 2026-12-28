---
description: Autoprueba de la placa y ejemplos de OLED SH1106 con LVGL, Grove SHT40 y cámara GC2145 en Zephyr para el Wio-LR2021 Dev Kit.
title: Ejemplos de periféricos en el Wio-LR2021 Dev Kit
keywords:
  - Wio-LR2021
  - Zephyr
  - OLED
  - SH1106
  - LVGL
  - Grove
  - SHT40
  - GC2145
  - cámara
image: https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/1-100038329-Wio-LR2021-Dev-Kit.webp
slug: /wio_lr2021_dev_kit_zephyr_peripheral_samples
sku: 100038329
type: project
sidebar_position: 2
toc_max_heading_level: 4
last_update:
  date: 11/26/2026
  author: David Du
createdAt: '2026-11-26'
updatedAt: '2026-11-26'
url: https://wiki.seeedstudio.com/es/wio_lr2021_dev_kit_zephyr_peripheral_samples/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Ejemplos de periféricos de Zephyr en el Wio-LR2021 Dev Kit

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/1-100038329-Wio-LR2021-Dev-Kit.webp" style={{width:600, height:'auto'}}/>
</div>

## Introducción

El espacio de trabajo incluye varios ejemplos que prueban el hardware del kit no relacionado con la radio, entre ellos: la **autoprueba de la placa**, la **prueba de la pantalla OLED**, el **conector Grove** y la **prueba de la cámara**. Cada ejemplo es una aplicación Zephyr completa, por lo que puedes leerlo, modificarlo y flashearlo de forma independiente.

Todos los ejemplos siguen el mismo proceso: compilar, flashear y leer la consola. Los comandos de compilación se indican una vez por ejemplo; las opciones se explican en [Desarrollo con Zephyr](/es/wio_lr2021_dev_kit_zephyr_getting_started).

:::tip
Ejecuta los ejemplos en el orden indicado a continuación. La autoprueba verifica las conexiones I2C y SPI de las que dependen las otras tres aplicaciones.
:::

## 1. Autoprueba de la placa

Esta es la primera aplicación que debes ejecutar en una placa nueva. Comprueba los `buses`, el `GPIO expander`, la `OLED`, el `LED`, ambos `buttons` y el `LR2021 transceiver`, y luego imprime un resultado para cada caso de prueba.

```bash
cd .../wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_test
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_test -- -DBOARD_ROOT=../
west flash -d build_test
```

La ejecución es completamente automática, salvo en el caso de los botones, que te pide pulsar **USER** y luego **BOOT**. Pulsa el botón de reinicio para volver a ejecutar toda la prueba.

:::note
Los fragmentos de consola de esta página omiten el prefijo de Zephyr (`[00:00:00.320,000] <inf> board_test:`) y conservan solo el texto del mensaje para que las líneas quepan en la pantalla.
:::

Si todos los periféricos funcionan correctamente, deberías ver los siguientes registros en la consola:

```bash title="Serial Output"
--- I2C0 bus, PCA9535 expander and SH1106 OLED ---
[PASS] I2C0 controller is ready
I2C scan found 2 device(s)
  0x21
  0x3d
[PASS] PCA9535 registers can be written and read back
--- User LED (PCA9535 P06, active low) ---
[PASS] LED reads back as on
...
--- USER (GPIO46) and BOOT (GPIO0) buttons ---
Press and hold the USER button (waiting up to 5000 ms)...
USER button press detected, release it now
--- SPI2 bus and LR2021 transceiver ---
LR2021 firmware version: 1.24
[PASS] Two consecutive GetVersion reads return the same version
================ TEST SUMMARY ================
  25 checks, 0 failed
```

Todas las comprobaciones pasan por una misma función auxiliar, por lo que los contadores y el formato de los registros siempre son coherentes:

```c title="src/main.c"
static bool check(bool condition, const char *description)
{
	checks_run++;

	if (condition) {
		LOG_INF("  [PASS] %s", description);
	} else {
		checks_failed++;
		LOG_ERR("  [FAIL] %s", description);
	}

	return condition;
}
```

El escaneo I2C no necesita compatibilidad con ningún controlador: una escritura de longitud cero transfiere solo el byte de dirección e indica si el dispositivo respondió con una confirmación. Este es el «comando rápido» de SMBus y no modifica ningún registro:

```c title="src/main.c"
static int i2c_probe_addr(uint16_t addr)
{
	return i2c_write(i2c0, NULL, 0, addr);
}
```

:::caution
La ausencia del LR2021 o un bus SPI bloqueado se notifican como `FAIL` junto con la respuesta sin procesar de `GetVersion`. La prueba lee la versión dos veces a propósito: un valor constante de `0x00` o `0xFF` significa que el bus está en cortocircuito o flotante, no que la radio funcione correctamente.
:::

## 2. OLED y LVGL

La pantalla OLED que utiliza el Wio-LR2021 Dev Kit es un panel SH1106 de 128x64 en la dirección `0x3d` de I2C0. Su nodo en el árbol de dispositivos se llama `ssd1306_128x64` porque utiliza el controlador `ssd1306`, y es el dispositivo `zephyr,display` seleccionado, por lo que las aplicaciones de pantalla lo encuentran sin necesidad de nombrarlo.

```bash
cd .../wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_display_test
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_display -- -DBOARD_ROOT=../
west flash -d build_display
```

La aplicación ejecuta cinco casos de prueba: `device probe`, `blanking`, `six full-frame patterns`, `a LVGL screen` y una `visual confirmation` que espera 15 s a que pulses **USER**. Un tiempo de espera agotado se considera `SKIP`, no un fallo, por lo que una ejecución desatendida también finaliza.

<div class="table-center">
<iframe width="600" height="350" src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/video/zephyr_oled_test.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

<br />

```bash title="Serial Output"
--- framebuffer patterns ---
[PASS] pattern 3: checkerboard
[PASS] pattern 6: border and cross
--- LVGL ---
[PASS] LVGL width matches the panel
[PASS] label widget created
[PASS] line widget created
--- visual confirmation ---
press the USER button within 15 s to confirm
[PASS] operator confirmed the panel output
```

El caso de LVGL es un breve recorrido por la API: obtener la pantalla activa, crear widgets y dejar que LVGL renderice. Los paneles monocromáticos no necesitan ninguna configuración de color adicional a `CONFIG_LV_COLOR_DEPTH_1`:

```c title="src/main.c"
screen = lv_screen_active();

label = lv_label_create(screen);
lv_label_set_text(label, "LVGL OK");
lv_obj_set_style_text_color(label, lv_color_white(), 0);

line = lv_line_create(screen);
lv_line_set_points(line, line_points, ARRAY_SIZE(line_points));

/* Run a few refresh cycles so the widgets reach the panel. */
for (int i = 0; i < 5; i++) {
	lv_timer_handler();
	k_msleep(20);
}
```

:::tip
`lv_timer_handler()` solo actualiza el estado interno de LVGL. Llámala periódicamente, o llama a `lv_refr_now(NULL)` cuando no puedas esperar; de lo contrario, el panel mostrará el fotograma anterior.
:::

## 3. Sensor Grove

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/grove_sht40.jpg" style={{width:400, height:'auto'}}/>
</div>

<br />

En este ejemplo usamos el **sensor Grove SHT40**. El conector Grove corresponde a **I2C1** en `GPIO43` y `GPIO44`. Esos pines también se comparten con **UART0**, por lo que I2C1 está deshabilitado en el árbol de dispositivos (DTS) de la placa y el ejemplo debe habilitarlo mediante una superposición. La consola utiliza el controlador USB-JTAG, por lo que deshabilitar UART0 no supone ningún inconveniente.

```c title="boards/wio_lr2021_dev_kit_esp32s3_procpu.overlay"
/ {
	aliases {
		grove-sensor = &grove_sht40;
	};
};

&i2c1 {
	status = "okay";
	clock-frequency = <I2C_BITRATE_STANDARD>;
	pinctrl-0 = <&i2c1_default>;
	pinctrl-names = "default";

	grove_sht40: sht40@44 {
		compatible = "sensirion,sht4x";
		reg = <0x44>;
		repeatability = <2>;
		power-domains = <&grove_power_enable>;
	};
};

&uart0 {
	status = "disabled";
};

&pinctrl {
	i2c1_default: i2c1_default {
		group1 {
			pinmux = <I2C1_SDA_GPIO43>, <I2C1_SCL_GPIO44>;
			bias-pull-up;
			drive-open-drain;
			output-high;
		};
	};
};
```

El alias `grove-sensor` proporciona a la aplicación un nombre estable para buscar el sensor, y el conector recibe alimentación de la salida `P04` del **PCA9535**, modelada como el regulador `grove_power_enable` y asociada al sensor como dominio de alimentación. El núcleo del regulador activa la línea de alimentación antes de que el controlador acceda al bus, por lo que la aplicación nunca controla un GPIO manualmente.

```bash
cd .../wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_grove_test
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_grove -- -DBOARD_ROOT=../
west flash -d build_grove
```

Una vez superada la autoprueba, la aplicación toma una muestra cada dos segundos, y al pulsar **USER** toma inmediatamente una muestra adicional:

```bash title="Serial Output"
--- Grove power rail (PCA9535 P04) ---
[PASS] Grove power rail is enabled
I2C1 scan found 1 device(s)
  0x44
[PASS] CRC-checked sample fetch completed
Temperature: 24.531250 C
Humidity:    41.187500 %RH
Sampling every 2000 ms, press the USER button for an immediate sample
Periodic sample: temperature=24.531250 C, humidity=41.187500 %RH
```

<br />

:::caution
Nunca accedas al SHT40 desde un contexto de interrupción. El controlador del botón del ejemplo solo programa una tarea diferible, que también elimina los rebotes del contacto: una pulsación que ya está pendiente no se programa dos veces.
:::

## 4. Visor de cámara

El ejemplo de prueba de la cámara necesita el **Media Hat**, la placa de expansión y los archivos binarios de Wi-Fi. Captura fotogramas QVGA RGB565 del `GC2145`, ejecuta un pequeño servidor HTTP en un punto de acceso Wi-Fi y permite que cualquier navegador de la misma red vea la transmisión.

```c 
/* you will need the espressif hal blob for this sample */
west blobs fetch hal_espressif  
```

```bash
cd .../wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_camera_test
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_camera -- -DBOARD_ROOT=../ -DSHIELD=seeed_wio_lr2021_dev_kit_media_hat
west flash -d build_camera
```

La aplicación ejecuta primero una autoprueba de cinco casos y solo inicia el visor si la supera. Después, la consola muestra los datos del punto de acceso:

1. Conecta tu ordenador a la red Wi-Fi **Wio-LR2021-CAM**, con la contraseña **12345678**.
2. Abre `http://192.168.4.1` en un navegador.
3. Mantén la página abierta. Esta obtiene un nuevo fotograma en cuanto se ha dibujado el anterior.

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/camera_test.png" style={{width:1000, height:'auto'}}/>
</div>

<br />

```console
Wio-LR2021 Dev Kit camera test
--- device ---
  [PASS] GC2145 camera device is ready
  sensor: gc2145@3c
  negotiated RGB565 320x240, pitch 640, size 153600
  3 frames in 250 ms (12 fps), 0 truncated frame(s), 0 byte(s) lost
  15 checks, 0 failed
AP enabled: SSID "Wio-LR2021-CAM", browse to http://192.168.4.1
```

`GET /` devuelve una página HTML integrada, y `GET /frame` devuelve una cabecera de 20 bytes seguida de un fotograma RGB565 sin procesar directamente desde el búfer de la cámara:

| Campo | Tamaño | Significado |
| --- | --- | --- |
| `magic` | 4 bytes | Marcador de fotograma, rechaza respuestas obsoletas |
| `width`, `height` | 2 bytes cada uno | 320 x 240 |
| `format` | 2 bytes | `CAMERA_FRAME_FMT_RGB565` |
| `flags` | 2 bytes | Reservado, cero |
| `seq` | 4 bytes | Contador de publicación; los saltos indican fotogramas perdidos |
| `len` | 4 bytes | Bytes de la carga útil, `width * height * 2` |

El servidor atiende a tres navegadores simultáneamente (`CONFIG_APP_MAX_HTTP_CLIENTS`), así que cierra una pestaña antes de abrir la página en un cuarto dispositivo.

:::caution
La cámara utiliza PSRAM y el ejemplo está configurado para PSRAM octal de 40 MHz. No aumentes la frecuencia de la PSRAM: la temporización de 80 MHz no está implementada para el ESP32-S3 en este árbol de código y la canalización de fotogramas empieza a perder búferes. Mantén `CONFIG_ESP_SPIRAM_HEAP_SIZE` y el número de descriptores DMA como están, a menos que también vuelvas a medir el rendimiento.
:::

## Solución de problemas

**P1: La autoprueba informa de `FAIL` en el bus I2C0**

Tanto el expansor en `0x21` como la pantalla OLED en `0x3d` deben responder. Si el escaneo no muestra resultados, comprueba que la placa esté alimentada por USB-C y no a través del conector Grove; después, comprueba si se instaló un shield mientras la placa estaba encendida: desconecta primero la alimentación, vuelve a colocarlo e inténtalo de nuevo.

**P2: No se detecta el sensor Grove**

**I2C1** está deshabilitado de forma predeterminada, por lo que una compilación sin la superposición produce un escaneo sin resultados. Confirma que la compilación utilizó `-DBOARD_ROOT=../` y que el módulo está conectado al puerto Grove, no a una hilera de pines. El escaneo debe mostrar `0x44`.

**P3: "west build" falla con "SHIELD ... not found"**

El shield se encuentra en `wio-lr2021-dev-kit-zephyr/boards/shields/`, por lo que solo es visible cuando se pasa `-DBOARD_ROOT=../` junto con `-DSHIELD=`. Ambas opciones deben ir después de `--` en la línea de `west build`.

**P4: La red Wi-Fi no aparece**

El punto de acceso solo se inicia después de que la autoprueba se complete correctamente y los blobs estén presentes. Ejecuta `west blobs fetch hal_espressif`, vuelve a compilar con `-p always` y espera unos segundos después de que aparezca la línea `AP enabled: SSID "Wio-LR2021-CAM"` para que se inicie la radio antes de volver a buscar la red.

## Recursos

- 🔗 [Espacio de trabajo de Zephyr para Wio-LR2021 Dev Kit](https://github.com/DavidDu-Seeed/wio-lr2021-dev-kit-zephyr)

- 🔗 [API de controladores de dispositivos de Zephyr](https://docs.zephyrproject.org/latest/doxygen/html/group__io__interfaces.html)

- 📄 [Esquema de la placa principal de Wio-LR2021 Dev Kit](https://files.seeedstudio.com/products/100038329/doc/Wio-LR2021_Dev_Kit_Schematic.pdf)

- 📄 [Esquema de Media HAT de Wio-LR2021 Dev Kit](https://files.seeedstudio.com/products/100038329/doc/Wio-LR2021_Dev_Kit_Media_HAT_Schematic.pdf)

- 🗃️ [Documentación de componentes de hardware](https://files.seeedstudio.com/products/100038329/doc/Hardware_Component_Documentation.zip)

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintas formas de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
