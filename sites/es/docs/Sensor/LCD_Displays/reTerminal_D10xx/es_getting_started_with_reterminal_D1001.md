---
description: "Terminal multimedia reTerminal D1001 con ESP32-P4 (32 MB de PSRAM/Flash) + ESP32-C6 SDIO Wi-Fi 6/BLE, pantalla táctil MIPI-DSI de 8 pulgadas y 800x1280, cámara SC2356 y audio ES8311/ES7210."
title: Primeros pasos con reTerminal D1001
image: https://files.seeedstudio.com/wiki/reTerminal_d10xx/1-reTeriminal-D1001.webp
slug: /getting_started_with_reterminal_d1001
sku: 100058144
sidebar_position: 2
last_update:
  date: 12/29/2026
  author: Nemo
createdAt: '2026-03-06'
updatedAt: '2026-12-29'
url: https://wiki.seeedstudio.com/es/getting_started_with_reterminal_d1001/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Primeros pasos con reTerminal D1001

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/1-reTeriminal-D1001.jpg" style={{width:800, height:'auto'}}/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/catalogsearch/result/?q=D1001" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
    </a>
</div><br />

:::note Revisión de hardware V2.0
Los nuevos envíos de reTerminal D1001 utilizan la revisión de hardware V2.0, que actualiza la implementación del ESP32-P4 a **ESP32-P4NRW32X (revisión del chip v3.2)** y añade un **medidor de carga de batería BQ27220**. La plataforma inalámbrica ESP32-C6, la pantalla táctil de 8 pulgadas, la cámara y la arquitectura de audio no han cambiado. El firmware de V1.0 y V2.0 **no es intercambiable**: identifica tu revisión de hardware antes de compilar o flashear. Consulta [Identifica tu revisión de hardware](#identifica-tu-revisión-de-hardware-v10-frente-a-v20), [Revisión de hardware V2.0](#revisión-de-hardware-v20) y [Medidor de carga de batería (V2.0)](#medidor-de-carga-de-batería-v20) para obtener más información.
:::

## Introducción al producto

### Descripción general
reTerminal D1001 es un terminal inteligente de interacción con pantalla grande, equipado con el último chip de alto rendimiento **ESP32-P4** de Espressif. Diseñado para aplicaciones de AIoT que requieren visualización gráfica de alto rendimiento, procesamiento de vídeo e interacción por voz, aprovecha el potente procesador RISC-V de doble núcleo a 400 MHz del ESP32-P4 y sus numerosas interfaces periféricas multimedia para gestionar fácilmente tareas complejas de computación en el borde y multimedia.

### Características principales
*   **Potente procesamiento para interfaces completas**: Equipado con ESP32-P4, un procesador RISC-V de doble núcleo y 32 bits con 32 MB de PSRAM, este dispositivo ofrece el rendimiento necesario para interfaces con abundantes gráficos, interacción fluida en tiempo real y más aplicaciones en el borde.
*   **Conectividad inalámbrica integrada**: La comunicación inalámbrica está a cargo de un ESP32-C6 integrado compatible con Wi-Fi 6, Bluetooth 5 (LE) y 802.15.4 (Zigbee/Thread/Matter). El procesador principal se comunica con el subsistema de conectividad mediante una interfaz SDIO, lo que permite una conexión inalámbrica fiable para dispositivos conectados y aplicaciones de IoT.
*   **Expansión celular preparada para campo**: Equipado con una ranura mPCIe integrada compatible con señales USB 2.0, el dispositivo permite una conectividad 4G LTE fluida para establecer redes fiables en entornos remotos. Es ideal para implementaciones en campo, supervisión remota y aplicaciones en el borde siempre conectadas donde la comunicación inalámbrica estable es esencial.
*   **Pantalla táctil de 8 pulgadas con amplio soporte para HMI**: La pantalla LCD capacitiva de 8 pulgadas y 800 × 1280, controlada mediante MIPI-DSI y compatible con los modos vertical y horizontal, ofrece espacio para crear paneles de control pulidos, paneles de control inteligentes y otros dispositivos integrados centrados en la interfaz de usuario.
*   **Interfaz de cámara para desarrollo de visión**: Con una cámara MIPI-CSI basada en el sensor SC2356 y compatibilidad con hasta 1600 × 1200 a 30 fps, la plataforma está lista para la captura de imágenes, la vista previa en directo y el desarrollo de visión integrada desde el primer momento.
*   **Funciones de voz y audio**: Dos micrófonos y un altavoz integrado permiten la entrada de voz, la captura de sonido y la reproducción. Gracias a la cancelación de eco compatible con el ADC de audio ES7210, el sistema ayuda a capturar la voz con mayor claridad para asistentes de IA y aplicaciones con funciones de voz.

### Especificaciones de hardware

| Categoría | Parámetro | Descripción |
| :--- | :--- | :--- |
| **Básico** | Procesador | ESP32-P4NRW32X (V2.0, revisión del chip v3.2) / ESP32-P4NRW32 (V1.0), ambos con 32 MB de PSRAM |
| | SoC inalámbrico | ESP32-C6 |
| | Almacenamiento | 32 MB de memoria Flash QSPI, compatible con tarjetas Micro SD |
| **Pantalla** | Tamaño | 8” |
| | Resolución | 800×1280 |
| | Luminancia (cd/㎡) | 250 |
| | Ángulo de visión óptimo (posición horaria) | TODOS |
| | Interfaz | MIPI-DSI |
| | Circuito integrado controlador | 9365DA-H3 |
| | Tipo de pantalla táctil | Táctil capacitiva |
| | Circuito integrado táctil | GSL3670 |
| | Orientación | Compatible con rotación vertical/horizontal |
| **Cámara** | Sensor | SC2356 |
| | Tamaño de la matriz activa | 1608×1208 |
| | Frecuencia máxima de fotogramas | (1600*1200) 30 fps, 10 bits |
| | Interfaz | MIPI-CSI |
| **Audio** | Micrófono | Dos micrófonos |
| | Altavoz | 2W@8Ω NS4150B |
| | Circuito integrado de audio | Códec: ES8311 <br /> ADC de audio: ES7210 |
| **Comunicación inalámbrica** | Wi-Fi | Wi-Fi 6 (2,4 GHz) |
| | BLE | Bluetooth 5 (LE) |
| | Celular | Mini-PCIe para 4G (opcional) |
| | Antena | Antena integrada y antena externa |
| **Alimentación** | Batería | 2500 mAh |
| | Supervisión de batería | Divisor VBAT con ADC conmutado (V1.0) / medidor de carga BQ27220 con resistencia de derivación de 10 mΩ y NTC (V2.0) |
| | Entrada de alimentación | USB tipo C de 5 V |
| **Otros** | RTC | PCF8563T (compatible con activación mediante interrupción temporizada) |
| | Sensor de movimiento | LSM6DS3TR de seis ejes |

### Identifica tu revisión de hardware (V1.0 frente a V2.0)

Las revisiones de hardware V1.0 y V2.0 **no son compatibles con el mismo firmware**: tanto la revisión del chip ESP32-P4 (v3.2) como el hardware de supervisión de batería son diferentes, por lo que cada revisión requiere una compilación y configuración de firmware independientes, así como una versión compatible de ESP-IDF/esptool.

**Método 1 — Etiqueta SN del dispositivo**

Comprueba la etiqueta SN en la parte posterior del dispositivo. El formato del SN es `100058144YYWWxxxxx` (SKU `100058144` + año de 2 dígitos + semana de 2 dígitos).

- Ejemplo: `100058144264800003` → año `26` (2026), semana `48`.
- **Semana 48 de 2026 o posterior** (`YYWW >= 2648`, por ejemplo, `2648`–`2653` o cualquier `27xx` y posterior) = **V2.0**.
- **Anterior a la semana 48 de 2026** (`YYWW < 2648`) = **V1.0**.

**Método 2 — Lee la revisión del chip ESP32-P4 con esptool**

Ejecuta `esptool chip_id` (o `esptool.py --port <PORT> chip_id`) y comprueba la revisión del chip ESP32-P4 indicada:

- **Revisión del chip v3.2** = **V2.0**.
- Revisión anterior del chip = **V1.0**.

### Revisión de hardware V2.0

La revisión de hardware V2.0 actualiza la implementación del ESP32-P4 a **ESP32-P4NRW32X (revisión del chip v3.2)** y añade compatibilidad con un medidor de carga de batería. Se mantienen la plataforma inalámbrica ESP32-C6FH4, la pantalla, la cámara y la arquitectura de audio.

| Área | Cambio en V2.0 |
| :--- | :--- |
| Procesador principal | Actualizado a ESP32-P4NRW32X, revisión del chip v3.2. |
| Alimentación del procesador | Adaptados Pin54 (VDD_HP_1) y Pin77 (VDD_DCDCC), incluido el desacoplamiento local. |
| Realimentación CC-CC | Se han instalado los componentes de la red de realimentación: R11/R12 = 499 kΩ, 1 %; C15 = 22 pF. |
| Supervisión de batería | Se ha sustituido el divisor VBAT con ADC conmutado por un medidor de carga BQ27220. |
| Medición de corriente | Se ha añadido una resistencia de derivación de 10 mΩ (R142). |
| Temperatura de la batería | Se ha añadido un NTC NCP15XH103F03RC conectado a la entrada BIN del medidor de carga. |
| Interfaz del medidor de carga | SDA/SCL del BQ27220 se conectan a GPIO20/GPIO21 en el bus I²C compartido. |
| Reloj de la cámara | Se ha actualizado la huella de X5; sin cambios funcionales. |
| Documentos de diseño | Se han actualizado el diagrama de bloques, el árbol I²C y el árbol de alimentación. |
| Compatibilidad del firmware | El firmware de V1.0 y V2.0 no es intercambiable; utiliza compilaciones independientes y versiones compatibles de ESP-IDF/esptool. |

**Nota de integración:** El medidor de carga comparte el bus I²C principal con los códecs de audio, el RTC, la IMU y el expansor de E/S. Su señal GPOUT se dirige al punto de prueba TP28 y no está conectada directamente a un GPIO del ESP32-P4 en V2.0.

### Medidor de carga de batería (V2.0)

- **Medidor de carga**: BQ27220 (U4, BQ27220YZFR).
- **Medición de corriente**: Resistencia de derivación R142 de 10 mΩ.
- **Temperatura de la batería**: NTC NCP15XH103F03RC (R143), conectado a la entrada BIN del medidor de carga.
- **Bus y pines**: El medidor de carga se conecta al bus I²C principal mediante **GPIO20 (SDA)** y **GPIO21 (SCL)**. El mismo bus también conecta ES8311, ES7210, PCF8563, LSM6DS3TR-C y el expansor de E/S, por lo que no es un bus dedicado al medidor de carga.
- **Interrupción**: GPOUT se dirige únicamente al punto de prueba TP28 y no está conectado a un GPIO del ESP32-P4 en V2.0.

:::note
Los detalles del firmware, como la inicialización del controlador del medidor de carga, la configuración de los parámetros de la batería y el comportamiento de aviso o apagado por batería baja, dependen de la versión del software. Consulta el repositorio de firmware para conocer el comportamiento compatible.
:::

### Descripción general del hardware
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/hardware.webp" style={{width:800, height:'auto'}}/></div>

### Aplicaciones
*   **Centro de control para hogares inteligentes**: Un dispositivo HMI todo en uno para gestionar la iluminación, la seguridad y los sistemas de automatización del hogar.
*   **Sistemas de videoportero**: Comunicación visual en tiempo real para entradas inteligentes, timbres y control de acceso seguro.
*   **Asistentes de IA interactivos**: Pantallas inteligentes con funciones de voz que ofrecen información visual intuitiva y control ágil.
*   **Paneles de datos industriales**: Terminales de supervisión profesionales para el seguimiento de equipos en tiempo real y la visualización de datos comerciales.
*   **Terminales de visión en el borde**: Soluciones compactas para la captura de imágenes, el escaneo y los quioscos interactivos de venta minorista.


## Primeros pasos con ESP-IDF

Esta sección te guía en la configuración del entorno de desarrollo y la ejecución del firmware de demostración de fábrica. Las revisiones de hardware V1.0 y V2.0 **no son compatibles con el mismo firmware**: utilizan diferentes versiones de ESP-IDF, diferentes ramas de firmware y compilaciones independientes. Identifica primero tu revisión de hardware (consulta [Identifica tu revisión de hardware](#identifica-tu-revisión-de-hardware-v10-frente-a-v20)) y, a continuación, sigue la sección correspondiente a tu revisión.

<div class="table-center">

| Revisión de hardware | Revisión del chip ESP32-P4 | Versión de ESP-IDF | Rama de firmware | Firmware ESP32-P4 precompilado |
| :--- | :--- | :--- | :--- | :--- |
| V1.0 | Anterior a v3.2 | v5.4.2+ | `main` | `firmware/reTerminal_D1001_esp32p4_factory_firmware_2025_12_17_01.bin` (imagen destinada a v0.1–v1.99) |
| V2.0 | v3.2 | v6.1 | `feat/idf-v6.1` | No se puede utilizar (la imagen está destinada únicamente a v0.1–v1.99) — compila desde el código fuente |

</div>

### Instala ESP-IDF Installation Manager y la extensión de VS Code

Este paso es el mismo para V1.0 y V2.0. Elige la versión de ESP-IDF indicada para tu revisión de hardware en la tabla anterior.

**Paso 1. Instala ESP-IDF**

Utiliza la herramienta de instalación multiplataforma más reciente de Espressif, **ESP-IDF Installation Manager**.

1.  **Descargar ESP-IDF**: Visita la [página de descarga del gestor de instalación de ESP-IDF](https://dl.espressif.cn/dl/eim/), selecciona la pestaña **Offline Installer**, elige la versión **Windows** y haz clic en **Download** para obtener los archivos `.zst` y `.exe`.

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/1.png" alt="ESP-IDF Installation Manager download page" style={{width:600, height:'auto'}}/></div>
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/2.png" alt="ESP-IDF Installation Manager offline installer download" style={{width:600, height:'auto'}}/></div>

2.  **Instalar desde un archivo**: Ejecuta el instalador (`eim-gui-windows-x64.exe`), selecciona **Install from Archive** (el paquete sin conexión se detectará automáticamente), elige una ruta de instalación (se recomienda la predeterminada; evita caracteres chinos o espacios) y haz clic en **Start Installation**.

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/3.png" alt="Select Install from Archive in the installer" style={{width:800, height:'auto'}}/></div>
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/4.png" alt="Choose the installation path and start installation" style={{width:800, height:'auto'}}/></div>
3.  **Completar la instalación**: Una vez finalizada, haz clic en **Install Driver** para completar la configuración.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/0_5.png" alt="Install the driver after ESP-IDF installation" style={{width:800, height:'auto'}}/></div>

**Paso 2. Instalar Visual Studio Code y la extensión ESP-IDF**

1.  Descarga e instala [Visual Studio Code](https://code.visualstudio.com/).
    *   Durante la instalación, se recomienda marcar **"Add 'Open with Code' action to Windows Explorer file context menu"** para abrir rápidamente las carpetas de proyectos.
2.  Abre VS Code y haz clic en el icono **Extensions** de la barra lateral (o usa `Ctrl + Shift + X`) para abrir la vista de extensiones.
3.  Escribe `ESP-IDF` en el cuadro de búsqueda, busca la extensión **ESP-IDF** y haz clic en **Install**.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/5.png" alt="Install the ESP-IDF extension in VS Code" style={{width:600, height:'auto'}}/></div>

### Hardware V1.0 (ESP-IDF v5.4.2)

#### V1.0: Obtener el repositorio de firmware

Descarga el repositorio oficial de reTerminal D1001 desde GitHub. El hardware V1.0 utiliza ESP-IDF **v5.4.2+** y la rama **`main`**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/6.png" alt="Download the reTerminal-D1001 repository" style={{width:800, height:'auto'}}/></div>

<div align="center">
<a href="https://github.com/Seeed-Studio/reTerminal-D1001" target="_blank">
<p style={{textAlign: 'center'}}><button type="button" className="download" style={{backgroundColor: '#00A418', borderRadius: '8px', border: 'none', color: '#fff', padding: '12px 24px', textAlign: 'center', textDecoration: 'none', display: 'inline-block', fontSize: '16px', margin: '4px 2px', cursor: 'pointer'}}>Haz clic aquí para descargar</button></p>
</a>
</div>

:::note
La rama `main` también incluye un archivo binario precompilado del firmware de fábrica para ESP32-P4, [firmware/reTerminal_D1001_esp32p4_factory_firmware_2025_12_17_01.bin](https://github.com/Seeed-Studio/reTerminal-D1001/blob/main/firmware/reTerminal_D1001_esp32p4_factory_firmware_2025_12_17_01.bin) (cabecera de imagen: revisiones del chip ESP32-P4 v0.1–v1.99; tabla de particiones en `0x8000`). Los pasos siguientes compilan el firmware a partir del código fuente.
:::

#### V1.0: Compilar y flashear el firmware de demostración

1.  **Abrir el proyecto**: Usa VS Code para abrir la carpeta clonada `reTerminal-D1001`.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/7.png" alt="Open the reTerminal-D1001 folder in VS Code" style={{width:600, height:'auto'}}/></div>

    :::tip
    Asegúrate de abrir el directorio `examples/factory_firmware` dentro del proyecto. Abrir el directorio raíz puede provocar errores de compilación.
    :::

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/8.png" alt="Select the examples/factory_firmware folder" style={{width:800, height:'auto'}}/></div>
2.  **Establecer el chip de destino**:
    *   En la barra de estado inferior de VS Code, selecciona `esp32p4` como chip de destino.
    *   O ejecuta en la terminal: `idf.py set-target esp32p4`.
3.  **Seleccionar el modo de flasheo**:
    *   Selecciona el modo de flasheo correcto antes de flashear.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/uart.jpg" alt="ESP-IDF flashing mode selection in VS Code" style={{width:800, height:'auto'}}/></div>
4.  **Compilar, flashear y monitorizar**:
    *   Conecta el dispositivo al ordenador mediante USB Type-C.
    *   Haz clic en el botón **"Flash" (icono de llama)** de la barra de estado de VS Code para compilar, flashear e iniciar el monitor en un solo paso.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/9.jpg" alt="ESP-IDF Flash button in the VS Code status bar" style={{width:800, height:'auto'}}/></div>

### Hardware V2.0 (ESP-IDF v6.1)

:::warning
Usa ESP-IDF **v6.1** con la rama **`feat/idf-v6.1`** para el hardware V2.0 (revisión v3.2 del chip ESP32-P4). No flashees firmware V1.0 en hardware V2.0.
:::

#### V2.0: Obtener el repositorio de firmware

La [rama principal](https://github.com/Seeed-Studio/reTerminal-D1001/tree/main) (README: ESP-IDF `v5.4.2`) no incluye compatibilidad con ESP32-P4 rev. 3.x. Para el hardware V2.0, cambia a la **[rama feat/idf-v6.1](https://github.com/Seeed-Studio/reTerminal-D1001/tree/feat/idf-v6.1)** (38 confirmaciones por delante de `main`; incluye compatibilidad con ESP32-P4 rev. 3.x y mueve la tabla de particiones a `0x9000` para el cargador de arranque de mayor tamaño de la rev. 3.x) y compila [examples/factory_firmware](https://github.com/Seeed-Studio/reTerminal-D1001/tree/feat/idf-v6.1/examples/factory_firmware) a partir del código fuente.

:::note
El archivo precompilado [firmware/reTerminal_D1001_esp32p4_factory_firmware_2025_12_17_01.bin](https://github.com/Seeed-Studio/reTerminal-D1001/blob/feat/idf-v6.1/firmware/reTerminal_D1001_esp32p4_factory_firmware_2025_12_17_01.bin) presente en ambas ramas es el mismo, y su cabecera de imagen está destinada únicamente a las revisiones **v0.1–v1.99** del chip ESP32-P4 (tabla de particiones en `0x8000`). **No se puede usar en hardware V2.0 (revisión v3.2 del chip)**.
:::

<div align="center">
<a href="https://github.com/Seeed-Studio/reTerminal-D1001/tree/feat/idf-v6.1" target="_blank">
<p style={{textAlign: 'center'}}><button type="button" className="download" style={{backgroundColor: '#00A418', borderRadius: '8px', border: 'none', color: '#fff', padding: '12px 24px', textAlign: 'center', textDecoration: 'none', display: 'inline-block', fontSize: '16px', margin: '4px 2px', cursor: 'pointer'}}>Haz clic aquí para descargar</button></p>
</a>
</div>

#### V2.0: Compilar y flashear el firmware de demostración

<Tabs>
<TabItem value="gui" label="VS Code / Extensión ESP-IDF" default>

1.  **Abrir el proyecto**: Usa VS Code para abrir la carpeta clonada `reTerminal-D1001` (en la rama `feat/idf-v6.1`).
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/7.png" alt="Open the reTerminal-D1001 folder in VS Code" style={{width:600, height:'auto'}}/></div>

    :::tip
    Asegúrate de abrir el directorio `examples/factory_firmware` dentro del proyecto. Abrir el directorio raíz puede provocar errores de compilación.
    :::

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/8.png" alt="Select the examples/factory_firmware folder" style={{width:800, height:'auto'}}/></div>
2.  **Establecer el chip de destino**:
    *   En la barra de estado inferior de VS Code, selecciona `esp32p4` como chip de destino.
    *   O ejecuta en la terminal: `idf.py set-target esp32p4`.
3.  **Seleccionar el modo de flasheo**:
    *   Selecciona el modo de flasheo correcto antes de flashear.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/uart.jpg" alt="ESP-IDF flashing mode selection in VS Code" style={{width:800, height:'auto'}}/></div>
4.  **Compilar, flashear y monitorizar**:
    *   Conecta el dispositivo al ordenador mediante USB Type-C.
    *   Haz clic en el botón **"Flash" (icono de llama)** de la barra de estado de VS Code para compilar, flashear e iniciar el monitor en un solo paso.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/9.jpg" alt="ESP-IDF Flash button in the VS Code status bar" style={{width:800, height:'auto'}}/></div>

</TabItem>
<TabItem value="cli" label="CLI">

**Paso 1.** Instala la cadena de herramientas ESP-IDF v6.1 para `esp32p4` y, después, exporta el entorno en cada terminal nueva:

```powershell
<IDF_PATH>\install.ps1 esp32p4
<IDF_PATH>\export.ps1
```

:::tip
Si se interrumpe la descarga de la cadena de herramientas desde GitHub, descarga el archivo `riscv32-esp-elf` desde el servidor espejo de Espressif (`https://dl.espressif.cn`).
:::

**Paso 2.** Clona la rama `feat/idf-v6.1` y accede al ejemplo de firmware de fábrica:

```powershell
git clone -b feat/idf-v6.1 https://github.com/Seeed-Studio/reTerminal-D1001.git
cd reTerminal-D1001\examples\factory_firmware
```

**Paso 3.** Establece el destino y compila:

```powershell
idf.py set-target esp32p4
idf.py build
```

Si la compilación falla con `ninja: fatal: CreateProcess: The parameter is incorrect. (is the command line too long?)`, vuelve a configurar con archivos de respuesta y compila de nuevo:

```powershell
idf.py -DCMAKE_NINJA_FORCE_RESPONSE_FILE=ON reconfigure
idf.py build
```

Si la compilación falla de forma intermitente con `Unable to parse section info file` o `Expected 'In archive'`, ejecuta `idf.py build` de nuevo.

**Paso 4.** Confirma que se detecta la placa conectada y que indica la revisión esperada del chip:

```powershell
python -m esptool --port <PORT> flash-id
```

El hardware V2.0 indica `ESP32-P4 (revision v3.2)`.

**Paso 5.** Flashea los archivos compilados de la carpeta `build`:

```powershell
cd build
python -m esptool --chip esp32p4 --port <PORT> -b 460800 --before default_reset --after hard_reset write-flash --flash-mode dio --flash-size 16MB --flash-freq 80m "@flash_args"
```

:::note
En Windows PowerShell 5.1, conserva las comillas alrededor de `@flash_args`; sin ellas, PowerShell lo interpreta como una variable de expansión.
:::

El archivo `flash_args` de la carpeta `build` enumera las imágenes y sus desplazamientos:

<div class="table-center">

| Archivo | Desplazamiento en la memoria flash | Descripción |
| :--- | :--- | :--- |
| `bootloader/bootloader.bin` | `0x2000` | Cargador de arranque de segunda etapa |
| `partition_table/partition-table.bin` | `0x9000` | Tabla de particiones |
| `esp_brookesia_demo.bin` | `0x10000` | Aplicación de demostración de fábrica |
| `storage.bin` | `0x910000` | Partición de almacenamiento SPIFFS de 4 MB |

</div>

- A través de USB-Serial/JTAG, `--before default_reset` activa automáticamente el modo de descarga; no es necesario pulsar el botón BOOT ni seguir una secuencia de encendido.
- El comando borra y reescribe únicamente las cuatro regiones indicadas anteriormente. No borra toda la memoria flash (no se utiliza `--erase-all`) ni actualiza el firmware del coprocesador ESP32-C6.
- El flasheo a 460800 baudios tarda aproximadamente entre 1 y 2 minutos.

**Paso 6.** Después de que la placa se reinicie, abre una terminal serie a 115200 baudios para ver el registro de arranque.

</TabItem>
</Tabs>

#### V2.0: Salida esperada

```text title="Expected serial output"
I (3703) ESP32_P4_EV: Install JD9365 LCD control panel
I (3725) ESP32_P4_EV: LCD panel hw reset
I (3860) jd9365_8: LCD ID: 93 65 04
I (4410) ESP32_P4_EV: Display initialized
I (5452) gsl3670: load fw success
I (5563) main: Touch input poll and display refresh set to 10 ms
I (5563) ESP32_P4_EV: Setting RGB led: r, 0%
```

Se observaron las siguientes advertencias de arranque en el hardware V2.0, que no afectan al inicio:

- `ledc: GPIO 14/22/36/23 is not usable, maybe conflict with others`
- `jd9365_8: swap_xy is not supported` / `jd9365_8: mirror is not supported`
- `gsl3670: startup_chip failed read 0xb0 = 5a,5a,5a,5a` (seguido de `gsl3670: load fw success`)

### Prueba las funciones de demostración
Una vez que el firmware se haya flasheado correctamente, el dispositivo se reiniciará automáticamente. Puedes interactuar con el dispositivo de la siguiente manera:

*   **Control de encendido y pantalla**: Mantén pulsado el botón verde durante más de 3 segundos para encender el dispositivo. Pulsa brevemente el botón para apagar la pantalla y vuelve a pulsarlo brevemente para activarla.
*   **Interacción fluida con la interfaz**: Disfruta de transiciones de deslizamiento y animaciones de inicio de aplicaciones fluidas.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/UI.gif" style={{width:300, height:'auto'}}/></div>
*   **Vista previa de la cámara**: Abre la aplicación de cámara para ver imágenes en tiempo real.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/10.jpg" style={{width:300, height:'auto'}}/></div>
*   **Demostración de sensores**: Gira el dispositivo para observar el efecto de rotación automática de la pantalla o consulta otros datos de los sensores.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/sensor.gif" style={{width:300, height:'auto'}}/></div>


## Recursos

*   **Documentos de hardware**:
    *   [Esquema y PCB de la placa principal reTerminal D1001 V1.0 ](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/reTerminal_D1001_main_board_V1.0_SCH&PCB_260715.zip)
    *   [ Esquema de reTerminal D1001 (PDF) ](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/reTerminal_D1001_260715.pdf)
    *   [Archivo STP del modelo 3D exterior completo](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/D1001_asm.stp)
*   **Hojas de datos**:
    *   [Hoja de datos de ESP32-P4NRW32](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/Espressif_ESP32-P4NRW32_Datasheet.pdf)
    *   [Hoja de datos de ESP32-C6](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/esp32-c6_datasheet_en.pdf)
    *   [Hoja de datos de la pantalla (GJX080C13-31BY)](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/GangJingXin_GJX080C13-31BY_Datasheet.pdf.pdf)
    *   [Hoja de datos del sensor IMU (LSM6DS3TR)](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/ST_LSM6DS3TR_Datasheet.pdf)
    *   [Hoja de datos del módulo de cámara (SC2356)](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/ZD2481-D1001-V2.0_Datasheet.pdf)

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
