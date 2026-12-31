---
description: Crea tu asistente de voz Xiaozhi con IA en la nube usando ESP32S3 + reSpeaker
title: Implementa tu asistente de voz Xiaozhi con IA en la nube usando ESP32S3 + reSpeaker
keywords:
  - reSpeaker_XVF3800_USB_4_Mic_Array
  - reSpeaker
  - XIAO
  - ESP32S3
image: https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/front-xiao.webp
slug: /respeaker_xvf_3800_xiaozhi
sku: 114993702,114993700
last_update:
  date: 1/29/2026
  author: Mingxi
createdAt: '2026-01-28'
updatedAt: '2026-02-06'
url: https://wiki.seeedstudio.com/es/respeaker_xvf_3800_xiaozhi/
---


> Objetivo: Hacer que ESP32S3 funcione con reSpeaker XVF3800 y ejecutar el asistente Xiaozhi aprovechando grandes modelos en la nube.
> - Código fuente del ejemplo del tutorial: [https://github.com/Seeed-Projects/Xiaozhi_Esp32S3_reSpeaker](https://github.com/Seeed-Projects/Xiaozhi_Esp32S3_reSpeaker)
> - Repositorio oficial original de XiaoZhi AI: [https://github.com/78/xiaozhi-esp32](https://github.com/78/xiaozhi-esp32) (Documentación oficial: [https://docs.xiaozhi.me/en/](https://docs.xiaozhi.me/en/))
> - Seeed-Projects: [https://github.com/Seeed-Projects](https://github.com/Seeed-Projects)

reSpeaker XVF3800 es una matriz circular profesional de 4 micrófonos basada en el chip XMOS XVF3800. Ofrece una captación de voz fiable en entornos ruidosos con funciones como dos modos, captación de campo lejano de 360° (hasta 5 m), cancelación de eco acústico (AEC), control automático de ganancia (AGC), dirección de llegada (DoA), eliminación de reverberación, formación de haces y supresión de ruido. Gracias a sus sólidas capacidades de captación y reducción de ruido, Xiaozhi obtiene un «oído» mucho mejor.

![Banner de reSpeaker](https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker-banner.jpg)

---

## Parte 1: Preparación del firmware del hardware reSpeaker

Esta sección se centra en el propio hardware reSpeaker XVF3800. El firmware USB predeterminado no admite salida I2S, por lo que debes flashear un firmware I2S específico para usarlo con dispositivos anfitriones como XIAO ESP32S3.

> Nota: El firmware I2S utiliza I2C DFU (no USB DFU). Si el dispositivo ya tiene firmware I2S pero funciona de forma anómala, entra primero en «modo seguro» y luego usa USB DFU para recuperar o cambiar el firmware. El modo seguro admite tanto USB DFU como I2C DFU.
> Consulta las referencias oficiales:
> - [Primeros pasos con reSpeaker XVF3800](https://wiki.seeedstudio.com/es/respeaker_xvf3800_xiao_getting_started/)
> - [Repositorio de firmware de reSpeaker XVF3800](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/tree/master/xmos_firmwares)
> - [Repositorio de código de reSpeaker](https://github.com/respeaker)

### 1.1 Preparación

#### Hardware

- reSpeaker XVF3800 USB 4-Mic Array
- Cable de datos USB tipo C (alimentación + datos)
- Ordenador: Windows / macOS / Linux
- Si se integra con XIAO ESP32S3, asegúrate de soldar correctamente las conexiones I2S / I2C / alimentación

#### Software (instalar dfu-util)

Windows:

1. Descarga y descomprime un archivo binario de `dfu-util` (por ejemplo, `D:\dfu-util-0.11-binaries\win64\`).
2. Añade el directorio que contiene `dfu-util.exe` a PATH.
3. Compruébalo con `dfu-util -V`.
4. Si `dfu-util -l` devuelve `LIBUSB_ERROR_NOT_SUPPORTED`, usa Zadig para sustituir el controlador del dispositivo por WinUSB.

macOS (Homebrew):

```bash
brew install dfu-util
dfu-util -l
```

Linux (Debian / Ubuntu / Raspberry Pi OS):

```bash
sudo apt update
sudo apt install dfu-util
sudo dfu-util -l
```

#### Descargar el firmware I2S

- Visita el repositorio de firmware: https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/tree/master/xmos_firmwares
- Descarga un archivo `.bin` cuyo nombre comience por `i2s` (por ejemplo, `respeaker_xvf3800_i2s_dfu_firmware_v1.0.x.bin`).

### 1.2 Conectar y entrar en modo DFU

#### Nota sobre el cableado

- Usa el puerto USB-C situado cerca de la toma de auriculares de 3,5 mm (el lado XMOS) para conectarlo al ordenador; NO uses el puerto del lado XIAO.

#### Entrar en modo seguro (recomendado)

Úsalo cuando: el firmware actual sea I2S pero quieras USB, el firmware esté dañado o se haya flasheado un firmware incorrecto.

1. Desconecta completamente la alimentación.
2. Mantén pulsado el botón «Mute» de la placa.
3. Mientras lo mantienes pulsado, vuelve a conectar la alimentación.
4. Cuando el LED rojo empiece a parpadear, suelta el botón: el dispositivo estará en modo seguro.

### 1.3 Flashear el firmware I2S con dfu-util

#### Confirmar que el dispositivo es visible

```bash
# Linux / Raspberry Pi OS
sudo dfu-util -l
# macOS / Windows
dfu-util -l
```

La salida esperada contiene `Found DFU: [2886:001a] ... alt=1, name="reSpeaker DFU Upgrade"`.

#### Comando de flasheo

```bash
# Linux / Raspberry Pi OS (replace path)
sudo dfu-util -R -e -a 1 -D /path/to/respeaker_xvf3800_i2s_dfu_firmware_v1.0.x.bin
# macOS / Windows (no sudo)
dfu-util -R -e -a 1 -D /path/to/respeaker_xvf3800_i2s_dfu_firmware_v1.0.x.bin
```

Parámetros: `-R` (restablecer/reiniciar), `-e` (borrar), `-a 1` (escribir en la interfaz alternativa de actualización), `-D` (archivo de firmware).

### 1.4 Verificación y solución de problemas

#### Verificar el firmware

Después del flasheo, el dispositivo se reiniciará automáticamente y el firmware I2S debería estar activo. Puedes comprobarlo leyendo los datos de audio del dispositivo con ESP32S3 como anfitrión I2S.

#### Preguntas frecuentes

- P: ¿`dfu-util -l` no muestra el dispositivo?
  - Comprueba el cable y el puerto USB (debes usar el conector del lado XMOS).
  - Si el dispositivo ejecuta actualmente firmware I2S, entra en modo seguro antes de flashear.
  - Usuarios de Windows: asegúrense de instalar el controlador WinUSB mediante Zadig.
- P: ¿Se produce un error durante el flasheo?
  - Prueba con otro cable USB o puerto del ordenador y vuelve a intentarlo en modo seguro.
- P: ¿No hay audio después del flasheo?
  - Comprueba que la configuración del anfitrión I2S (frecuencia de muestreo, canales) coincida con la configuración del firmware.

---

## Parte 2: Cambios de adaptación del software Xiaozhi

Esta sección aborda los cambios de código necesarios para que el proyecto Xiaozhi sea compatible con reSpeaker XVF3800.

:::tip Elección del repositorio y el firmware
XiaoZhi AI es un sistema de interacción por voz e IA multimodal en tiempo real para hardware inteligente. Selecciona el repositorio o firmware que coincida con tu configuración de hardware, el modo de firmware I2S de XMOS y la versión de ESP-IDF:

- **Repositorios de ejemplos de Seeed**:
  - Instantánea del tutorial [`Seeed-Projects/Xiaozhi_Esp32S3_reSpeaker`](https://github.com/Seeed-Projects/Xiaozhi_Esp32S3_reSpeaker): Coincide con los pasos de adaptación manual de `XIAO ESP32S3 Sense` y las opciones de `menuconfig` de las partes 2 y 3 siguientes (`XIAO ESP32S3 + reSpeaker XVF3800`, modo I2S de 16 kHz, `partitions/v1/8m.csv`).
  - Bifurcación de adaptación v2.4.x [`Seeed-Projects/reSpeaker_xiaozhi_2.4`](https://github.com/Seeed-Projects/reSpeaker_xiaozhi_2.4): Rama de adaptación de XiaoZhi `v2.4.2` de Seeed (`main/boards/respeaker-xvf3800`, `XIAO ESP32S3 + reSpeaker XVF3800` sin pantalla, maestro I2S de 16 kHz en `ESP-IDF v6.0.x`).
- **Repositorio oficial original de XiaoZhi AI [`78/xiaozhi-esp32`](https://github.com/78/xiaozhi-esp32)** (implementación de referencia oficial de código abierto para hardware ESP32 y [repositorio del protocolo de comunicación](https://github.com/78/xiaozhi-esp32/tree/main/docs); directorio de la placa: [`main/boards/seeed/xiao-esp32s3-respeaker-xvf3800`](https://github.com/78/xiaozhi-esp32/tree/main/main/boards/seeed/xiao-esp32s3-respeaker-xvf3800)): Incluye una configuración de placa sin pantalla (`v2.6.1+`, `ESP-IDF v6.0.1+`, compilación probada en `ESP-IDF 6.1`, `partitions/v2/8m.csv`) para `XIAO ESP32-S3` con `reSpeaker XVF3800 USB 4-Mic Array` o `reSpeaker Flex Circular`, que proporciona perfiles de maestro I2S de `16 kHz` (para firmware esclavo XMOS de 16 kHz) y esclavo I2S de `48 kHz` con reloj externo (para firmware maestro XMOS de 48 kHz). Los paquetes de firmware precompilados se publican en [GitHub Releases](https://github.com/78/xiaozhi-esp32/releases/latest), y las guías de flasheo, aprovisionamiento y desarrollo están disponibles en la [documentación oficial](https://docs.xiaozhi.me/en/). Consulta el `README` de la placa para conocer la correspondencia de roles de reloj I2S de XMOS y el estado actual de validación (captación, activación y diálogo en la nube de Flex Circular a 48 kHz verificados; el perfil de anfitrión maestro a 16 kHz, la reproducción mediante altavoz físico y AEC aún no se han verificado en hardware en el proyecto original).

Si usas `reSpeaker_xiaozhi_2.4` o el repositorio original `78/xiaozhi-esp32`, sigue el `README` del directorio de esa placa para compilar o flashear, y omite las partes 2 y 3 siguientes para pasar directamente a la **Parte 4: Configuración de red y activación**.
:::

### 2.1 Resumen de los cambios

Cambios principales:

1. Se añadió una capa de abstracción para el bus I2C compartido, a fin de gestionar de forma centralizada el maestro I2C y evitar conflictos.
2. Se añadió una detección de hardware durante el arranque: se detecta el XVF3800 mediante I2C antes de iniciar la aplicación.
3. Se desacopló la configuración de la placa: se usan macros de `config.h` para los pines y las direcciones, lo que facilita la adaptación.
4. Actualizaciones de compilación: se incluyen los nuevos archivos fuente del BSP en la compilación.

### 2.2 Ubicaciones de los cambios clave en el código

A. Nuevo: bus I2C compartido

- Archivos: `main/shared_i2c_bus.h` / `main/shared_i2c_bus.c`
- Propósito: Proporcionar `shared_i2c_master_bus_get()`, que utiliza la API de maestro I2C de ESP-IDF con las resistencias internas de elevación habilitadas de forma predeterminada.

B. Nuevo: inicialización del hardware de audio reSpeaker

- Archivo: `main/audio_bsp.c`
- Función: `audio_hardware_init()`
- Lógica: Obtener el bus I2C compartido, llamar a `i2c_master_probe()` para detectar `XVF3800_I2C_ADDR` (0x2C) e imprimir los registros de detección.

C. Cambio: orden de arranque

- Archivo: `main/main.cc`
- Cambio: Llamar a `audio_hardware_init()` antes de `Application::GetInstance().Start()`.

D. Cambio: configuración de compilación y placa

- `CMakeLists.txt`: añadir `audio_bsp.c` y `shared_i2c_bus.c` a los archivos fuente de compilación.
- `boards/xiao-esp32s3-sense/config.h`:
  - Añadir `I2C_SDA_PIN` (5), `I2C_SCL_PIN` (6).
  - Añadir `XVF3800_I2C_ADDR` (0x2C).
  - Completar la configuración de pines y ancho de bits de I2S.

---

## Parte 3: Compilar, flashear e implementar

Esta sección explica cómo compilar el firmware adaptado y flashearlo en el ESP32S3.

### 3.1 Confirmar las conexiones de hardware

Comprueba las conexiones entre ESP32S3 y reSpeaker XVF3800:

- Líneas de audio I2S conectadas correctamente.
- Líneas de control I2C conectadas: GPIO5 (SDA) / GPIO6 (SCL) de ESP32S3 a XVF3800.

### 3.2 Seleccionar el destino de compilación

```bash
idf.py set-target esp32s3
```

### 3.3 Menuconfig

```bash
idf.py menuconfig
```

Ajustes necesarios:

1. Selecciona la placa: `Xiaozhi Assistant -> Board Type -> Seeed Studio XIAO ESP32S3 Sense`.
2. Evita conflictos de pines: si I2S usa GPIO43/44, cambia la salida de consola a USB:
   `Component config -> ESP System Settings -> Channel for console output -> USB Serial/JTAG`.
3. Configuración de la memoria flash:
   `Serial flasher config -> Flash size -> 8 MB` y
   `Partition Table -> Custom partition CSV file -> partitions/v1/8m.csv`.

### 3.4 Compilar y flashear

```bash
idf.py build
idf.py flash
```

### 3.5 Supervisar los registros y verificar

```bash
idf.py monitor
```

---

## Parte 4: Configuración de red y activación

Después del flasheo, el dispositivo necesita una configuración de red y una vinculación con la nube para usar las funciones de conversación con IA.

### 4.1 Conectarse al punto de acceso del dispositivo

1. Usa tu teléfono para buscar el SSID Wi-Fi llamado `Xiaozhi-XXXXXX`.
2. Abre un navegador y accede a `http://192.168.4.1`.

### 4.2 Configurar Wi-Fi

1. En el portal cautivo, espera unos 5 segundos a que se busquen las redes.
2. Elige tu red Wi-Fi de 2,4 GHz (punto de acceso de iPhone: activa "Max Compatibility").
3. Introduce la contraseña y haz clic en "Connect".
4. Después de "Login successful", el dispositivo se reiniciará en unos 3 segundos.
  ![configurar-wifi](https://files.seeedstudio.com/wiki/ReSpeaker-Xiaozhi/wifilist.png)

### 4.3 Añadir el dispositivo a la plataforma de gestión

1. Obtén el ID del dispositivo: una vez que esté conectado, actívalo diciendo "Hello Xiaozhi" y escucha el código de verificación de 6 dígitos.
2. Ve a https://xiaozhi.me y regístrate o inicia sesión.
3. En la sección "Agents" o de gestión de dispositivos, selecciona "Add device", introduce el ID del dispositivo de 6 dígitos y envíalo.
  ![inicio-de-sesión-correcto-2](https://files.seeedstudio.com/wiki/ReSpeaker-Xiaozhi/workbench.png)
  ![historial-de-conversaciones](https://files.seeedstudio.com/wiki/ReSpeaker-Xiaozhi/history_talk.png)


Una vez completado el proceso, tu dispositivo reSpeaker–Xiaozhi debería estar listo y operativo.
¡Y no olvides cambiar el idioma de salida según tus preferencias en la configuración!
![idioma](https://files.seeedstudio.com/wiki/ReSpeaker-Xiaozhi/xiaozhi_language.png)


## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintos tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>




