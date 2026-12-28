---
description: Configura el espacio de trabajo de Zephyr para el Wio-LR2021 Dev Kit, instala el SDK y compila, flashea y ejecuta el primer ejemplo.
title: Desarrolla con Zephyr en el Wio-LR2021 Dev Kit
keywords:
  - Wio-LR2021
  - Zephyr
  - ESP32-S3
  - LR2021
  - west
  - cadena de herramientas
  - LoRaWAN
image: https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/1-100038329-Wio-LR2021-Dev-Kit.webp
slug: /wio_lr2021_dev_kit_zephyr_getting_started
sku: 100038329
type: project
sidebar_position: 1
toc_max_heading_level: 4
last_update:
  date: 11/26/2026
  author: David Du
createdAt: '2026-11-26'
updatedAt: '2026-11-26'
url: https://wiki.seeedstudio.com/es/wio_lr2021_dev_kit_zephyr_getting_started
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Desarrolla con Zephyr en el Wio-LR2021 Dev Kit

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/Zephyr_color-13.png" style={{width:400, height:'auto'}}/>
</div>

## Introducción

El Wio-LR2021 Dev Kit combina un **ESP32-S3** con un transceptor sub-GHz **Semtech LR2021**. El repositorio de Zephyr para esta placa integra ese hardware en un espacio de trabajo west convencional: una definición de `BOARD` externa al árbol principal, un `SHIELD` para el módulo de cámara y audio, y varias aplicaciones de ejemplo que puedes compilar, flashear y verificar.

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/DavidDu-Seeed/wio-lr2021-dev-kit-zephyr" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}>Descargar desde GitHub</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

<br />

No necesitas experiencia previa con Zephyr, pero debes sentirte cómodo con C, la línea de comandos y un kit de desarrollo que no requiere soldadura. Esta página te guía desde una carpeta vacía hasta el arranque de la placa. Los ejemplos se documentan en las dos páginas complementarias:

- [Ejemplos de periféricos de Zephyr](/es/wio_lr2021_dev_kit_zephyr_peripheral_samples): autoprueba de la placa, OLED y LVGL, sensor Grove, visor de cámara.
- [Ejemplos de radio de Zephyr](/es/wio_lr2021_dev_kit_zephyr_radio_samples): prueba de adaptación de LR2021, prueba de enlace FLRC, enlace ascendente LoRaWAN.

:::note
Todo lo que se presenta aquí es Zephyr oficial: sin bifurcaciones del fabricante ni SDK ocultos. La compatibilidad con la placa se implementa como una placa externa al árbol principal, y los ejemplos son aplicaciones normales de Zephyr.
:::

## Preparación

| Elemento | Notas |
| --- | --- |
| Wio-LR2021 Dev Kit | La placa principal ESP32-S3 con el transceptor LR2021 |
| Cable de datos USB-C | Debe transmitir datos, no solo alimentación |
| Antena sub-GHz | Se enrosca en el conector `SUB-1G`; instálala antes de ejecutar cualquier ejemplo de radio |
| Media Hat (opcional) | Solo es necesario para los ejemplos multimedia |
| Grove SHT40 (opcional) | Solo es necesario para el ejemplo de Grove |
| Puerta de enlace LoRaWAN (opcional) | Solo es necesaria para el ejemplo de enlace ascendente |

En cuanto al software, necesitas **Git**, **CMake**, **Ninja**, **dtc**, **Python 3.10 o posterior** y unos 5 GB de espacio en disco. Se admiten macOS, Linux y WSL2. Windows nativo no es compatible, ya que la compilación utiliza herramientas del sistema anfitrión que requieren una shell POSIX.

:::caution
El LR2021 puede dañarse si transmite sin antena. Enrosca la antena sub-GHz en el conector `SUB-1G` antes de flashear o ejecutar cualquier ejemplo de radio, y mantén la placa alejada de la antena de una puerta de enlace durante la primera prueba. El conector `LR-2.4G` no se utiliza en este tutorial, pero también debes asegurarte de haberlo conectado a la antena correspondiente antes de ejecutar cualquier aplicación que utilice el canal de 2,4 GHz.
:::

## Introducción al espacio de trabajo de Zephyr

La copia del repositorio es un **espacio de trabajo west** con una *topología en estrella T2* del proyecto Zephyr: el repositorio del manifiesto `wio-lr2021-dev-kit-zephyr/` contiene la definición de la placa, el módulo de expansión y los ejemplos, y describe de dónde procede cada uno de los demás repositorios y qué revisión se debe obtener.

```text
wio-lr2021-workspace/             west workspace root
├── wio-lr2021-dev-kit-zephyr/    ★ manifest repository, the one you clone and edit
│   └── west.yml                  pins zephyr v4.4.0, usp_zephyr v1.0.0, usp v1.0.0
├── zephyr/                       ┐
├── usp_zephyr/                   ├ cloned by `west update` from those pins
├── modules/lib/usp/              ┘
└── modules/...                   other imported modules
```

`west init` lee ese manifiesto y `west update` clona u obtiene cada proyecto fijado junto a él. Nunca debes editar esos árboles oficiales ni copiarlos en tu propio repositorio.

| Proyecto | Ruta | Versión | Motivo de su inclusión |
| --- | --- | --- | --- |
| `zephyr` | `zephyr/` | v4.4.0 | El RTOS, los controladores, el árbol de dispositivos, LVGL y la pila de red |
| `usp_zephyr` | `usp_zephyr/` | v1.0.0 | Semtech USP para Zephyr: controlador LR2021, LoRa Basics Modem, API RAC, módulos de expansión |
| `usp` | `modules/lib/usp/` | v1.0.0 | La biblioteca LoRa Basics Modem utilizada a través de `usp_zephyr` |
| `mcuboot` | `bootloader/mcuboot/` | fijada por Zephyr | Código fuente del gestor de arranque, no utilizado por estos ejemplos |
| HAL de Espressif | `modules/hal/` | fijada por Zephyr | Compatibilidad con el SoC y binarios de Wi-Fi y Bluetooth |

El manifiesto solo importa los módulos que necesita este espacio de trabajo (`hal_espressif`, `hal_xtensa`, `mcuboot`, `mbedtls`, `tf-psa-crypto`, `tinycrypt`, `lvgl`, `hostap`, `lora-basics-modem`), por lo que el árbol se mantiene reducido. Si necesitas otros módulos, puedes añadirlos en `west.yml` con los metadatos correspondientes del repositorio:

```text
manifest:
  projects:
    - name: zephyr
      url: https://github.com/zephyrproject-rtos/zephyr
      revision: v4.4.0
      import:
        name-allowlist:
          - hal_espressif
          - hal_xtensa
          - mcuboot
          - mbedtls
          - tf-psa-crypto
          - tinycrypt
          - lvgl
          - hostap
          - lora-basics-modem
          ...     <--- Add the modules you need starting with '- '
```

Después de `west update`, la carpeta tiene este aspecto:

```text
wio-lr2021-workspace/                  # west workspace root
├── .west/config                       # manifest path, Zephyr base, build options
├── .venv/                             # Python virtual environment (not in git)
├── wio-lr2021-dev-kit-zephyr/         # ★ the manifest repository you edit
│   ├── west.yml                       # workspace manifest
│   ├── boards/
│   │   ├── seeed/wio_lr2021_dev_kit/  # out-of-tree board definition
│   │   │   ├── board.yml
│   │   │   ├── wio_lr2021_dev_kit_procpu.dts
│   │   │   ├── wio_lr2021_dev_kit-pinctrl.dtsi
│   │   │   ├── wio_lr2021_dev_kit_procpu_defconfig
│   │   │   ├── wio_lr2021_dev_kit_appcpu.dts      # second core, peripherals stripped
│   │   │   ├── board.cmake                        # west flash via OpenOCD
│   │   │   └── support/openocd.cfg
│   │   └── shields/seeed_wio_lr2021_dev_kit_media_hat/
│   │       ├── shield.yml
│   │       └── seeed_wio_lr2021_dev_kit_media_hat.overlay
│   ├── wio_lr2021_dev_kit_test/       # board self-test
│   ├── wio_lr2021_dev_kit_display_test/
│   ├── wio_lr2021_dev_kit_grove_test/
│   ├── wio_lr2021_dev_kit_camera_test/
│   ├── wio_lr2021_dev_kit_RF_test/
│   ├── wio_lr2021_dev_kit_flrc_test/
│   └── wio_lr2021_dev_kit_lorawan_uplink/
├── zephyr/                            # Zephyr v4.4.0
├── bootloader/mcuboot/
├── modules/
│   ├── hal/{espressif,xtensa}/
│   ├── crypto/{mbedtls,tf-psa-crypto}/
│   └── lib/{gui/lvgl,hostap,lora-basics-modem,usp}/
└── usp_zephyr/                        # Semtech USP for Zephyr
```

Todas las carpetas de aplicaciones tienen la misma estructura: `CMakeLists.txt`, `prj.conf`, `README.md`, `src/` y, cuando es necesario añadir nodos al árbol de dispositivos, un archivo opcional `boards/wio_lr2021_dev_kit_esp32s3_procpu.overlay`.

### Cómo se compone una compilación

Una compilación de Zephyr es la combinación de cuatro capas independientes. Saber de qué se encarga cada capa te ahorrará tiempo más adelante.

| Capa | Ubicación | Qué aporta |
| --- | --- | --- |
| Placa | `wio-lr2021-dev-kit-zephyr/boards/seeed/wio_lr2021_dev_kit/` | Pines, buses, reguladores, alias, consola y distribución de la memoria flash |
| Módulo de expansión | `wio-lr2021-dev-kit-zephyr/boards/shields/seeed_wio_lr2021_dev_kit_media_hat/` | Cámara, audio y líneas de alimentación del módulo |
| Árbol de dispositivos de la aplicación | `<app>/boards/*.overlay` | Nodos que solo necesita este ejemplo, como `i2c1` |
| Configuración de la aplicación | `<app>/prj.conf` y `<app>/Kconfig` | Qué controladores y bibliotecas se incluyen en la compilación |

Es fácil pasar por alto dos detalles:

- La placa es **externa al árbol principal** (el árbol de dispositivos aún no se ha integrado en la rama principal de Zephyr), por lo que cada compilación necesita `-DBOARD_ROOT=../` (relativo a la carpeta de la aplicación, apuntando a `wio-lr2021-dev-kit-zephyr/`). Sin esta opción, CMake informa de que la placa no existe.
- El destino de la placa tiene dos calificadores. Usa `wio_lr2021_dev_kit/esp32s3/procpu` para cualquier tarea que acceda al hardware; `appcpu` no tiene periféricos y solo existe para el segundo núcleo.

## Configura el entorno

### Instala los requisitos previos de compilación

<Tabs>
<TabItem value="macos" label="macOS" default>

```bash
brew install cmake ninja dtc gperf python3 git
```

</TabItem>
<TabItem value="ubuntu" label="Ubuntu 22.04 y versiones posteriores">

```bash
sudo apt update
sudo apt install --no-install-recommends git cmake ninja-build gperf \
  device-tree-compiler python3-dev python3-venv python3-pip wget xz-utils
```

</TabItem>
<TabItem value="windows" label="Windows">

Instala WSL2 con Ubuntu 24.04 y sigue los pasos de Ubuntu dentro de la shell de WSL. Zephyr no admite la compilación nativa en Windows.

</TabItem>
</Tabs>

### Clona e inicializa el espacio de trabajo

```bash
mkdir wio-lr2021-workspace
cd wio-lr2021-workspace
git clone github.com/DavidDu-Seeed/wio-lr2021-dev-kit-zephyr
```

La raíz del espacio de trabajo solo contiene el clon, los módulos y el entorno virtual. A continuación, crea el entorno de Python, ya que `west` se encuentra dentro de él:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install --upgrade pip west
```

Después, deja que el manifiesto complete el resto del espacio de trabajo:

```bash
west init -l wio-lr2021-dev-kit-zephyr
west update
pip install -r zephyr/scripts/requirements.txt
```

`west init -l wio-lr2021-dev-kit-zephyr` registra el clon como repositorio del manifiesto del espacio de trabajo que ya lo contiene, por lo que no se necesita ninguna URL en este paso. A continuación, `west update` clona Zephyr v4.4.0, los módulos de Semtech y todos los módulos importados; la primera ejecución puede tardar entre cinco y diez minutos.

:::tip
Sigue usando `.venv/bin/west` o vuelve a activar `.venv` en cada nueva sesión de terminal. El sistema de compilación de Espressif busca `esptool` en `PATH` y se detiene con `esptool>=5.0.2 not found in PATH` cuando el entorno está inactivo.
:::

### Instalar el SDK de Zephyr

El SDK proporciona el compilador cruzado de Xtensa y las herramientas del equipo anfitrión. Instala solo la cadena de herramientas de ESP32-S3 para limitar la descarga a unos cientos de megabytes en lugar de varios gigabytes:

```bash
west sdk install -t xtensa-espressif_esp32s3_zephyr-elf
```

El SDK se instala en `~/zephyr-sdk-<version>`, donde Zephyr lo busca de forma predeterminada. Si lo instalas en otro lugar, exporta la ruta o indícala en cada compilación:

```bash
export ZEPHYR_SDK_INSTALL_DIR=/opt/zephyr-sdk-1.0.1
```

### Descargar los archivos binarios de Wi-Fi de Espressif

El ejemplo de la cámara ejecuta un punto de acceso Wi-Fi, y Espressif distribuye el firmware de Wi-Fi como bibliotecas precompiladas:

```bash
west blobs fetch hal_espressif
```

:::note
Los demás ejemplos no necesitan los archivos binarios. Basta con descargarlos una vez para todo el espacio de trabajo.
:::

### Verificar el espacio de trabajo

```bash
west topdir
west list
```

`west topdir` muestra la raíz del espacio de trabajo y `west list` muestra cada proyecto y su revisión.

## Compilar, flashear y observar la salida

Todos los ejemplos se compilan y flashean de la misma manera. Este ejemplo compila la autoprueba de la placa desde el directorio de la aplicación `wio_lr2021_dev_kit_test`:

```bash
cd wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_test
west build -p always -d build_test -b wio_lr2021_dev_kit/esp32s3/procpu -- -DBOARD_ROOT=../
west flash
```

| Opción | Motivo de uso |
| --- | --- |
| `-p always` | Borra primero la carpeta de compilación para que no quede un árbol de dispositivos obsoleto tras un cambio de configuración |
| `-d build_test` | Mantiene una carpeta de compilación por ejemplo; sin esta opción, todo se guarda en `./build` |
| `-DBOARD_ROOT=../` | Indica a CMake dónde se encuentra la placa externa al árbol, en relación con la carpeta de la aplicación |
| `-b wio_lr2021_dev_kit/esp32s3/procpu` | Selecciona la placa y el núcleo principal |

:::note
El módulo `usp_zephyr` de Semtech incluye su propio árbol de dispositivos para el LR2021, y este espacio de trabajo desactiva esa capa intencionadamente. La siguiente subsección explica por qué.
:::

`west flash` utiliza Espressif OpenOCD a través de la interfaz USB-JTAG del ESP32-S3, por lo que no es necesario pulsar botones en ninguna secuencia. La consola utiliza el mismo cable USB: abre el puerto a **115200 baudios, 8 bits de datos, sin paridad y 1 bit de parada**.

```bash
# macOS
screen /dev/tty.usbmodem* 115200
# Linux
picocom -b 115200 /dev/ttyACM0
```

La autoprueba muestra una línea por cada comprobación y termina con un resumen. Una placa que funciona correctamente muestra lo siguiente:

```console
*** Booting Zephyr OS build v4.4.0 ***
[00:00:00.320,000] <inf> board_test: Wio-LR2021 Dev Kit board test
[00:00:00.321,000] <inf> board_test: --- I2C0 bus, PCA9535 expander and SH1106 OLED ---
[00:00:00.322,000] <inf> board_test:   [PASS] I2C0 controller is ready
[00:00:00.331,000] <inf> board_test:   I2C scan found 2 device(s)
[00:00:00.332,000] <inf> board_test:     0x3d
[00:00:00.332,000] <inf> board_test:   [PASS] SH1106 OLED answers
...
[00:00:05.481,000] <inf> board_test: --- SPI2 bus and LR2021 transceiver ---
[00:00:05.492,000] <inf> board_test:   [PASS] GetVersion command completed
[00:00:05.492,000] <inf> board_test:   LR2021 firmware version: 1.24
[00:00:05.495,000] <inf> board_test: ================ TEST SUMMARY ================
[00:00:05.496,000] <inf> board_test:   I2C0 bus     : PASS
[00:00:05.496,000] <inf> board_test:   User LED     : PASS
[00:00:05.497,000] <inf> board_test:   Buttons      : PASS
[00:00:05.497,000] <inf> board_test:   SPI2 bus     : PASS
[00:00:05.498,000] <inf> board_test:   25 checks, 0 failed
```

:::caution
Si el registro se detiene después de `Booting Zephyr`, el firmware se está ejecutando, pero el puerto de la consola es incorrecto. Cierra primero los demás terminales serie: solo un programa puede utilizar el puerto.
:::

### Por qué está desactivado el shield de Semtech

El módulo `usp_zephyr` es la integración original de Semtech e incluye su propio árbol de dispositivos para el LR2021: un shield `semtech_wio_lr2021` que coloca un nodo `lora@0` en el conector SPI de XIAO y establece el nodo elegido `zephyr,lorawan-transceiver`. Esa descripción no se ajusta a esta placa, donde el transceptor está conectado a `spi2` con sus propios pines de reinicio, ocupado e interrupción, y el árbol de dispositivos de la placa define el nodo.

Por ello, el espacio de trabajo desactiva la capa de placas y shields del módulo mediante dos cambios locales que no están en el proyecto original:

| Cambio | Archivo | Efecto |
| --- | --- | --- |
| `board_root` comentado | `usp_zephyr/zephyr/module.yml` | Zephyr no busca placas ni shields en el módulo |
| `boards/` renombrado a `boards.bak/` | `usp_zephyr/` | Los shields y la placa XIAO nRF54L15 quedan fuera de la compilación, pero siguen siendo legibles |

`dts_root: .` permanece activado intencionadamente: el módulo sigue proporcionando las vinculaciones (`semtech,lr2021`, `semtech,lr20xx-dios`) que necesita el árbol de dispositivos de la placa; solo se excluyen los archivos DTS del shield.

Conviene recordar dos consecuencias:

- Indica únicamente la placa de destino. Añadir `-DSHIELD=semtech_wio_lr2021` detiene la configuración con `Invalid SHIELD; see above.`, porque el shield ya no está registrado.
- Los ejemplos de `usp_zephyr/samples/usp/` están escritos para `xiao_nrf54l15` con ese shield, por lo que los comandos de su archivo README no se aplican aquí. Las aplicaciones de `wio-lr2021-dev-kit-zephyr/` los sustituyen e incluyen sus propias superposiciones del árbol de dispositivos.

:::caution
Volver a descargar o restablecer el módulo (`west update` o un nuevo `git checkout` dentro de `usp_zephyr`) restaura ambos archivos, por lo que debes volver a aplicar los dos cambios si lo restableces.
:::

## Resumen de las aplicaciones

| Aplicación | Qué valida | Argumentos adicionales de compilación |
| --- | --- | --- |
| `wio_lr2021_dev_kit_test` | Puesta en marcha de la placa: I2C, expansor, OLED, LED, botones, versión del LR2021 | Ninguno |
| `wio_lr2021_dev_kit_display_test` | Búfer de imagen SH1106, seis patrones de prueba, widgets de LVGL | Ninguno |
| `wio_lr2021_dev_kit_grove_test` | Línea de alimentación Grove, exploración de I2C1, muestreo del SHT40 | Ninguno |
| `wio_lr2021_dev_kit_camera_test` | Captura con GC2145, punto de acceso Wi-Fi, visor en el navegador | `-DSHIELD=seeed_wio_lr2021_dev_kit_media_hat` |
| `wio_lr2021_dev_kit_RF_test` | SPI, IRQ, temporizadores y rutas de TX y RX del LR2021 | Ninguno |
| `wio_lr2021_dev_kit_flrc_test` | Enlace FLRC entre dos placas, modos PER y BER | `-DEXTRA_CONF_FILE=rx.conf` para el receptor |
| `wio_lr2021_dev_kit_lorawan_uplink` | Unión OTAA y enlaces ascendentes periódicos mediante LoRa Basics Modem | Credenciales en `boards/user_keys.overlay.local` |

Ejecútalas en ese orden. Cada ejemplo deja la placa en un estado conocido, y los ejemplos de radio dan por hecho que la autoprueba ya ha verificado el bus y las rutas de IRQ.

## Solución de problemas

**P1: CMake no encuentra la placa**

La causa habitual es que falta `-DBOARD_ROOT` o está mal ubicado. Debe ser relativo a la **carpeta de la aplicación**, por lo que `../` desde `wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_test` apunta a `wio-lr2021-dev-kit-zephyr/`, que contiene `boards/`. Ejecutar la compilación desde otro directorio u omitir el argumento produce `Board "wio_lr2021_dev_kit" not found`.

**P2: La compilación se detiene con "esptool>=5.0.2 not found in PATH"**

Activa el entorno virtual antes de compilar:

```bash
source .venv/bin/activate
```

La comprobación se ejecuta dentro del código CMake del SoC de Espressif, por lo que llamar directamente a `.venv/bin/west` no basta cuando `esptool` no está en `PATH`.

**P3: "west update" se detiene con un error de Git**

Los proyectos de Semtech utilizan submódulos de Git. Elimina el proyecto descargado parcialmente y vuelve a intentarlo:

```bash
rm -rf usp_zephyr modules/lib/usp
west update
```

Si el fallo se debe a un tiempo de espera de red agotado, vuelve a intentarlo con `west update --narrow -o=--depth=1` para descargar clones superficiales.

**P4: "west flash" no puede abrir el depurador**

Comprueba que el cable USB transmita datos y, a continuación, pon la placa en modo de descarga manualmente: mantén pulsado **BOOT**, pulsa y suelta **RESET**, suelta **BOOT** y vuelve a ejecutar `west flash`. En Linux, añade una regla udev para el dispositivo USB-JTAG del ESP32-S3 si solo el usuario root tiene permiso de escritura en el puerto.

**P5: La consola no muestra nada o muestra caracteres ilegibles**

Comprueba tres cosas: que el puerto coincida con `/dev/tty.usbmodem*` en macOS o `/dev/ttyACM*` en Linux, que el terminal esté configurado a 115200 baudios y 8N1, y que ningún otro programa esté utilizando el puerto. Una placa recién flasheada se reinicia automáticamente, así que vuelve a abrir el terminal después de `west flash`.

**P6: Zephyr informa de que no se ha encontrado ninguna cadena de herramientas**

El SDK no está donde Zephyr espera encontrarlo. Ejecuta `west sdk list` para ver qué está instalado y, a continuación, indica la ubicación explícitamente:

```bash
west build ... -- -DBOARD_ROOT=../ -DZEPHYR_SDK_INSTALL_DIR=/path/to/zephyr-sdk-1.0.1
```

## Recursos

- 🔗 [Espacio de trabajo de Zephyr para el Wio-LR2021 Dev Kit](https://github.com/DavidDu-Seeed/wio-lr2021-dev-kit-zephyr)
- 🔗 [Documentación del proyecto Zephyr](https://docs.zephyrproject.org/latest/)
- 🔗 [Versiones del SDK de Zephyr](https://github.com/zephyrproject-rtos/sdk-ng/releases)
- 🔗 [USP de Semtech para Zephyr](https://github.com/Lora-net/usp_zephyr) 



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
