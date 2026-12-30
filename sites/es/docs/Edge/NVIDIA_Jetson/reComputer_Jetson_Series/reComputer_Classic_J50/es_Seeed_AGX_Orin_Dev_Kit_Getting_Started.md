---
description: Esta wiki presenta las características, especificaciones y descripción general del hardware del Seeed AGX Orin Dev Kit (reComputer Classic J501), cómo flashear imágenes del sistema JetPack 7.2 o 6.2.2 y cómo utilizar interfaces como M.2 Key M/E, Ethernet 10GbE, USB, el conector de expansión de 40 pines (GPIO/I2C/SPI/UART/CAN/PWM), cámara, audio, PCIe y RTC, para ayudarte a comenzar rápidamente con el desarrollo de IA en el borde e IA incorporada basada en Jetson AGX Orin.
title: Introducción a reComputer Classic J501
tags:
  - reComputer Classic J501
  - Seeed AGX Orin Dev Kit
  - Flasheo de JetPack
  - Uso de interfaces
  - Jetson AGX Orin
  - IA incorporada
image: https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/100006184-gallery_img_1.jpg
slug: /ai_robotics_seeed_agx_orin_dev_kit_getting_started
sku: 100003716,100006184
last_update:
  date: 12/01/2026
  author: Zuhao
createdAt: '2026-05-26'
updatedAt: '2026-12-01'
url: https://wiki.seeedstudio.com/es/ai_robotics_seeed_agx_orin_dev_kit_getting_started/
---

# Flasheo de JetPack y uso de interfaces | reComputer Classic J501

El reComputer Classic J501 es un ordenador compacto de alto rendimiento para IA en el borde, basado en el módulo NVIDIA® Jetson AGX Orin™ (32GB/64GB), que ofrece hasta 241 TOPS en el J5011 (32GB, modo Super de JetPack 7.2) y 275 TOPS en el J5012 (64GB), como sustituto directo del NVIDIA Jetson AGX Orin Developer Kit. Cuenta con 1 puerto Ethernet 10GbE, 4 puertos USB 3.2 tipo A, ranuras M.2 Key M (NVMe Gen4) y Key E (WiFi/BT), una ranura de expansión PCIe, un conector de expansión de 40 pines y expansión para cámaras MIPI CSI de 8 carriles, lo que proporciona capacidades de inferencia en el borde para cargas de trabajo como el despliegue de modelos de gran tamaño, la navegación basada en visión y lenguaje (VLN) y la acción basada en visión y lenguaje (VLA).

El producto admite JetPack 7.2 (compatible con JetPack 6.2), permite flashear el BSP oficial de NVIDIA y actualizar el sistema mediante `sudo apt upgrade`, y es compatible con cadenas de herramientas y frameworks como CUDA, TensorRT, DeepStream, Isaac ROS, PyTorch y ROS 2/1, lo que acelera el desarrollo de sistemas de IA en el borde, como robots autónomos, visión inteligente y fusión de múltiples sensores.

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/100006184-gallery_img_1.jpg" alt="Vista general de reComputer J501 para flashear JetPack y usar las interfaces"/>
</div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Classic-J5011-p-6880.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Consigue el J5011 (32GB) ahora 🖱</font></span></strong>
    </a>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Classic-J5012-p-6881.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Consigue el J5012 (64GB) ahora 🖱</font></span></strong>
    </a>
</div>

## Características principales

- **IA de alto rendimiento**: Equipado con el módulo Jetson AGX Orin de 32/64GB, GPU de arquitectura Ampere + NVDLA v2.0, hasta 241 TOPS en el J5011 con el modo Super de JetPack 7.2 o 275 TOPS en el J5012 (INT8), orientado al despliegue de modelos de lenguaje de gran tamaño y aplicaciones de IA incorporada
- **Totalmente compatible con el ecosistema NVIDIA Jetson**: Permite flashear el BSP oficial de NVIDIA, actualizar el sistema con `sudo apt upgrade` y configurar el entorno mediante SDK Manager; CUDA / TensorRT / DeepStream funcionan desde el primer momento
- **Amplia conectividad**: M.2 Key M (NVMe Gen4) + M.2 Key E (WiFi/BT); 1 puerto 10GbE; 4 puertos USB 3.2 tipo A; 2 puertos USB tipo C (alimentación / recuperación)
- **Expansión completa**: Ranura PCIe (x8 eléctrico); conector de 40 pines (I2C, I2S, SPI, UART, GPIO, CAN, PWM); 8 conectores BTB para cámaras CSI
- **Preparado para robótica**: Compatible con ROS 2/1 e Isaac ROS; CAN0/CAN1 nativos; optimizado para escenarios de AMR y automatización
- **Diseño fácil de usar**: Adaptador de 19V + entrada de CC de amplio rango de 9–20V; temperatura de funcionamiento de 0~40°C; encendido automático (cortocircuitar los pines 5-6 del conector de automatización)

## Especificaciones

### Sistema en módulo Jetson AGX Orin

| Elemento          | reComputer Classic J501 (32G / J5011)                 | reComputer Classic J501 (64G / J5012)                  |
| ------------- | ----------------------------------------------------- | ------------------------------------------------------ |
| Módulo        | NVIDIA Jetson AGX Orin 32GB                           | NVIDIA Jetson AGX Orin 64GB                            |
| Rendimiento de IA | 241 TOPS (INT8, modo Super)                                      | 275 TOPS (INT8)                                        |
| GPU           | NVIDIA Ampere de 1792 núcleos, 56 núcleos Tensor              | NVIDIA Ampere de 2048 núcleos, 64 núcleos Tensor               |
| CPU           | Arm Cortex-A78AE de 8 núcleos, 2MB L2 + 4MB L3              | Arm Cortex-A78AE de 12 núcleos, 3MB L2 + 6MB L3              |
| Memoria        | 32GB LPDDR5 de 256 bits a 204.8 GB/s                      | 64GB LPDDR5 de 256 bits a 204.8 GB/s                       |
| Codificación de vídeo (H.265) | 1×4K60 \| 3×4K30 \| 6×1080p60 \| 12×1080p30    | 2×4K60 \| 4×4K30 \| 8×1080p60 \| 16×1080p30            |
| Decodificación de vídeo (H.265) | 1×8K30 \| 2×4K60 \| 4×4K30 \| 9×1080p60 \| 18×1080p30 | 1×8K30 \| 3×4K60 \| 7×4K30 \| 11×1080p60 \| 22×1080p30 |
| Acelerador de aprendizaje profundo / visión | 2× NVDLA v2.0 / PVA v2.0                      | 2× NVDLA v2.0 / PVA v2.0                               |
| Almacenamiento integrado | 64GB eMMC 5.1                                       | 64GB eMMC 5.1                                          |
| Potencia         | 15W – 60W (modo Super)                                             | 15W – 60W                                              |

:::note
Las cifras anteriores del J5011 corresponden al **modo Super de JetPack 7.2**, con un BSP compatible con Super y el perfil de potencia correspondiente. La cifra de 241 TOPS es el rendimiento máximo INT8 con dispersidad. El rango de 15–60 W describe el **presupuesto de potencia del módulo**; la placa portadora y los periféricos aumentan el consumo total del sistema. Consulta las [especificaciones del producto J5011](https://www.seeedstudio.com/reComputer-Classic-J5011-p-6880.html) y la [documentación de NVIDIA sobre modos de potencia y TDP del módulo](https://docs.nvidia.com/jetson/archives/r39.2/DeveloperGuide/SD/PlatformPowerAndPerformance/JetsonOrinNanoSeriesJetsonOrinNxSeriesAndJetsonAgxOrinSeries.html).
:::

### Especificaciones de la placa portadora

| Elemento       | Especificación                                                                                       |
| ---------- | --------------------------------------------------------------------------------------------------- |
| Dimensiones | 110mm × 110mm × 73mm                                                                                |
| Pantalla    | 1× DP (cable DP→HDMI incluido)                                                                      |
| Red | 1× RJ45 10GbE (J17)                                                                                 |
| M.2        | 1× M.2 Key M (J4, NVMe 2280, Gen4, SSD de 128G incluido); 1× M.2 Key E (J5, 2230 WiFi/BT, módulo incluido) |
| USB        | 4× USB 3.2 tipo A (J24/J33); 1× USB 3.0 tipo C (alimentación); 1× USB 3.0 tipo C (recuperación); 1× Micro USB (J26, depuración) |
| PCIe       | 1× ranura PCIe (J6, bloque UPHY 1 ×8, controlador #5)                                                    |
| E/S de expansión | Conector de 40 pines (J30: I2C, I2S, SPI, UART, GPIO, CAN, PWM)                                          |
| Cámara     | Conector BTB para cámara (J509, CSI0–CSI7, 8×2 carriles)                                                    |
| Ventilador        | 1× conector para ventilador PWM de 4 pines y 5V (J9, PWM + TACH)                                                      |
| Botón / LED | 1× recuperación + 1× reinicio + 1× encendido; 1× LED verde PWR/ACT                                             |
| RTC        | 1× conector RTC de 2 pines (J13)                                                                           |
| Otros     | Conector del panel de audio (J511); conector de automatización (J42); conector JTAG (J502)                              |
| Entrada de alimentación | Conector de CC, CC 9–20V (adaptador de 19V incluido)                                                           |
| Software   | JetPack 7.2 (compatible con JetPack 6.2)                                                           |
| Temperatura de funcionamiento | 0~40°C                                                                                   |

## Descripción general del hardware

**Vista lateral 1** — Botones / Alimentación / Red / Pantalla:

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/hardware_side_view_1.png" alt="Vista lateral de hardware de reComputer J501 con puertos y conectores"/>
</div>

1. Botón de encendido  2. Botón de recuperación  3. Botón de reinicio  4. LED - Alimentación/ACT  5. USB tipo C - Alimentación  6. CC 5525 9~20V (conector de alimentación de CC)  7. 10 GbE (puerto Ethernet de 10 gigabits)  8. USB tipo A × 2  9. Puerto DisplayPort

**Vista lateral 2** — Interfaces de expansión:

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/hardware_side_view_2.png" alt="Vista lateral alternativa de reComputer J501 que muestra puertos y puntos de montaje"/>
</div>

1. Expansión PCIe x16  2. USB tipo C para flasheo  3. Conector de 40 pines (conector de expansión de 40 pines)  4. USB 3.2 tipo A × 2

**Vista inferior** — Interfaces internas de la placa portadora:

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/hardware_bottom_view.png" alt="Vista inferior de reComputer J501 que muestra las rejillas del disipador y los orificios de montaje"/>
</div>

1. Conector de automatización (J42)  2. Conector de batería RTC (J13)  3. Conector JTAG (J502)  4. M.2 Key E (módulo WiFi/BT incluido)  5. Conector de audio (J511)  6. Conector de cámara (J509)  7. M.2 Key M (SSD de 128G incluido)

## 📦 Flasheo del sistema operativo JetPack

### Módulos compatibles

- [Módulo NVIDIA® Jetson AGX Orin™ de 64GB](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Orin-Module-64GB-p-5957.html)
- [Módulo NVIDIA® Jetson AGX Orin™ de 32GB](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Orin-Module-32GB-p-5956.html)

### Requisitos previos

- PC anfitrión con Ubuntu
- reComputer Classic J501
- Cable USB tipo C para transmisión de datos
- Adaptador de alimentación de 19V

:::info

Recomendamos utilizar equipos anfitriones físicos con Ubuntu en lugar de máquinas virtuales.
Consulta la siguiente tabla para preparar el equipo anfitrión.

<table style={{textAlign: 'center'}}>
  <tbody>
    <tr>
        <td rowspan="2"> Versión de JetPack </td>
        <td class="dbon" colspan="3"> Versión de Ubuntu (equipo anfitrión) </td>
    </tr>
    <tr>
        <td> 20.04 </td>
        <td> 22.04 </td>
        <td> 24.04 </td>
    </tr>
    <tr>
        <td> JetPack 7.2 </td>
        <td> ✅ </td>
        <td> ✅ </td>
        <td> ✅ </td>
    </tr>
    <tr>
        <td> JetPack 6.2.2 </td>
        <td> ✅ </td>
        <td> ✅ </td>
        <td> — </td>
    </tr>
  </tbody>
</table>

<p><strong>Nota:</strong> Para JetPack 7.2, Ubuntu 24.04 solo es compatible con el flasheo y la instalación de componentes en el dispositivo de destino. Utiliza Ubuntu 20.04 o 22.04 si necesitas componentes de desarrollo en el equipo anfitrión.</p>

:::

### Preparación de la imagen de JetPack

Aquí debemos descargar en nuestro PC con Ubuntu la imagen del sistema correspondiente al módulo Jetson que estamos utilizando:

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>Versión de JetPack</th>
      <th>Módulo Jetson</th>
      <th>Enlace de descarga</th>
      <th>SHA256</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowSpan={2}>7.2</td>
      <td>AGX Orin 64GB</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQBO6K-vbZtNQrhyL3ZfEJH2AUCoIRVNqDCcmA9QsbABiJA">Descargar</a></td>
      <td>07bb83b8b0fced67a71126ada26076a0<br />76bdefee394d0647429ef9c15bab0f6b</td>
    </tr>
    <tr>
      <td>AGX Orin 32GB</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQCQ4t5XnL9sS7StIWTe2d08AQy2N6Su32eg5pZ3IrvfFBs">Descargar</a></td>
      <td>55e2acfbec97313dbacb04c80c668442<br />2e169c1e5299228d424f8807bd7be4bd</td>
    </tr>
    <tr>
      <td rowSpan={2}>6.2.2</td>
      <td>AGX Orin 64GB (J5012)</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQBGLAbtol-5Tabv8UHZ115dAdM4GiHvKgHWH0_8wzV3DfY">Descargar</a></td>
      <td>No proporcionado</td>
    </tr>
    <tr>
      <td>AGX Orin 32GB (J5011)</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQB38PmJccA9QIwcmEPXLMm-AZNBKqdpwBOXBTW44fJv9Ls">Descargar</a></td>
      <td>No proporcionado</td>
    </tr>
  </tbody>
</table>
</div>

:::note
El Classic J501 **no tiene una interfaz GMSL**. El ejemplo de flasheo de este artículo se basa en la versión de **64GB**. El nombre del archivo de imagen tiene el formato `mfi_seeed-agx-orin-64g-<JetPack version>-<L4T version>-<date>.tar.gz`, y tras la extracción se obtiene un directorio con el mismo nombre (el ejemplo siguiente utiliza `mfi_seeed-agx-orin-64g-7.2.0-39.2.0-2026-08-04`; consulta el nombre del archivo descargado).
:::

:::danger
Los archivos de imagen de JetPack son grandes y su descarga puede tardar unos 60 minutos. Espera a que se complete la descarga.
:::

:::info
Para verificar la integridad del firmware descargado, puedes comparar el valor hash SHA256.

No se han proporcionado los valores SHA256 de las imágenes de JetPack 6.2.2.

En un equipo anfitrión con Ubuntu, abre la terminal y ejecuta el comando `sha256sum <File>` para obtener el valor hash SHA256 del archivo descargado. Si el hash resultante coincide con el hash SHA256 proporcionado en la wiki, se confirma que el firmware descargado está completo e intacto.

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/flash_sha256sum.png" alt="Salida de terminal que verifica la imagen de JetPack con la suma de comprobación sha256sum"/>
</div>
:::

⚙️ **Todos los archivos `.dts` y demás código fuente de las placas portadoras SEEED Jetson se pueden descargar desde** [Linux_for_Tegra](https://github.com/Seeed-Studio/Linux_for_Tegra)

### Acceso al modo de recuperación forzada

<details>

<summary> Instrucciones paso a paso </summary>

Antes de continuar con los pasos de instalación, debemos asegurarnos de que la placa esté en modo de recuperación forzada.

📌 Ubicaciones principales del hardware (consulta también «Descripción general del hardware» en este artículo):

| Componente           | Ubicación                                               | Descripción                                                                  |
| ------------------- | ------------------------------------------------------ | ---------------------------------------------------------------------------- |
| Botón de recuperación     | Vista lateral 1, etiqueta n.º 2                                  | 1× botón de recuperación en la placa portadora (en el mismo lado que los botones de encendido y reinicio)       |
| Puerto USB-C de recuperación | Vista lateral 2, etiqueta n.º 2 (USB Type-C para flasheo)        | Puerto USB Type-C dedicado al flasheo de firmware, identificado como 1× USB 3.0 Type-C (Recovery) en la ficha técnica y utilizado para el flasheo |
| Otros puertos USB     | Type-C (alimentación) / Micro-B (depuración) / 4× USB 3.2 Type-A   | **No conectes el cable al puerto equivocado en lugar del puerto de recuperación**                                |

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/hardware_recovery_button.png" alt="Ubicación del botón de recuperación de reComputer J501 para el modo de recuperación forzada"/>
</div>

**Paso 1.** Conecta el puerto **USB Type-C para flasheo** de la placa portadora (vista lateral 2, etiqueta n.º 2) al PC anfitrión con Ubuntu mediante un cable de datos USB Type-C.

**Paso 2.** Pulsa el botón de recuperación (vista lateral 1, etiqueta n.º 2) y mantenlo pulsado.

**Paso 3.** Conecta la fuente de alimentación (DC 5525, adaptador de 9–20V / 19V).

**Paso 4.** Suelta el botón de recuperación.

**Paso 5.** En el PC anfitrión con Linux, abre una ventana de terminal e introduce el comando `lsusb`. Si el resultado contiene una de las siguientes salidas según el SoM Jetson que utilices, la placa está en modo de recuperación forzada.

- Para AGX Orin 64GB: **0955:7023 NVidia Corp**
- Para AGX Orin 32GB: **0955:7223 NVidia Corp**

La siguiente imagen es un ejemplo para AGX Orin 64GB:

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/flash_lsusb_recovery.png" alt="salida de lsusb que muestra el dispositivo de recuperación Jetson antes del flasheo"/>
</div>

</details>

### Flasheo del Jetson

**Paso 1:** Extrae el archivo de imagen descargado (tomando como ejemplo la versión de 64GB):

```bash
cd <path-to-image>
sudo tar xpf mfi_xxxx.tar.gz
# For JetPack 7.2 example: sudo tar xpf mfi_seeed-agx-orin-64g-7.2.0-39.2.0-2026-08-04.tar.gz
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/flash_extract_image.png" alt="Comando de terminal que extrae el archivo tar.gz de la imagen JetPack"/>
</div>

**Paso 2:** Ejecuta el siguiente comando para flashear el sistema JetPack en el SSD NVMe:

```bash
cd mfi_xxxx
# For example: cd mfi_seeed-agx-orin-64g-7.2.0-39.2.0-2026-08-04
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --massflash 1 --network usb0 --showlogs
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/flash_start.png" alt="Comando cd en terminal para entrar en el directorio de flasheo de JetPack"/>
</div>

Si el proceso de flasheo se completa correctamente, verás la siguiente salida (`Successfully flashed the QSPI` / `Successfully flashed the eMMC` / `Flashing success`):

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/flash_success.png" alt="Salida de terminal que muestra que el flasheo de JetPack se completó correctamente"/>
</div>

:::note
El comando de flasheo puede tardar entre 2 y 10 minutos.
:::

**Paso 3:** Conecta una pantalla mediante un cable DP (o el cable DP→HDMI incluido), enciende el dispositivo y completa la configuración inicial del sistema (idioma, nombre de usuario, red, etc.).

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/flash_boot_desktop.png" alt="Escritorio de reComputer J501 después del arranque e inicio de sesión de JetPack"/>
</div>

## 🔌 Uso de las interfaces

A continuación se presentan las distintas interfaces de la placa reComputer Classic J501 y cómo utilizarlas.

## M.2 Key M

El J501 incluye 1 ranura M.2 Key M (J4), compatible con **SSD NVMe PCIe Gen4 x4** (tamaño 2280), y el paquete incluye un SSD de 128G.

### Los SSD compatibles son los siguientes

- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 128GB](https://www.seeedstudio.com/M-2-2280-SSD-128GB-p-5332.html)
- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 256GB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-256GB-p-5333.html)
- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 512GB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-512GB-p-5334.html)
- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 1TB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-1TB-p-5767.html)
- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 2TB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-2TB-p-5768.html)

### Conexión del hardware

La ubicación de M.2 Key M se muestra en la vista inferior de la «Descripción general del hardware», etiqueta 7. Después de retirar los tornillos de la carcasa, inserta el SSD NVMe en la ranura y fíjalo con el tornillo.

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/hardware_m2_key_m_ssd.jpg" alt="Ranura M.2 Key M con SSD NVMe instalado para ampliación de almacenamiento"/>
</div>

### Instrucciones de uso

Abre la terminal en el dispositivo Jetson e introduce los siguientes comandos para comprobar el estado y la velocidad de lectura y escritura del SSD.

**Paso 1.** Comprueba la información básica del SSD:

```bash
nvme list
```

**Paso 2.** Comprueba el estado de salud del SSD (información SMART):

```bash
sudo nvme smart-log /dev/nvme0n1
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_m2m_nvme_status.png" alt="Salida del terminal que comprueba el estado del SSD NVMe en M.2 Key M"/>
</div>

**Paso 3.** Prueba el rendimiento de escritura:

```bash
mkdir -p ~/ssd
dd if=/dev/zero of=~/ssd/test bs=1024M count=5 conv=fdatasync
```

**Paso 4.** Prueba el rendimiento de lectura (primero borra la caché de páginas para evitar leer desde la memoria):

```bash
sudo sh -c "sync && echo 3 > /proc/sys/vm/drop_caches"
dd if=~/ssd/test of=/dev/null bs=1024M
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_m2m_ssd_speed.png" alt="Salida de terminal que muestra los resultados de la prueba de velocidad del SSD NVMe"/>
</div>

:::danger
Ejecuta el comando `sudo rm ~/ssd/test` para eliminar el archivo de prueba una vez finalizada la prueba.
:::

## M.2 Key E (WiFi/BT)

La ranura M.2 Key E (J5) admite módulos M.2 2230 Wi-Fi / Bluetooth para conectividad inalámbrica, y el paquete incluye un módulo WiFi/BT.

### Conexión del hardware

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/hardware_m2_key_e_wifi.jpeg" alt="Ranura M.2 Key E con módulo Wi-Fi instalado para conectividad inalámbrica"/>
</div>

:::tip

**Nota: Antes de utilizar esta interfaz, debes retirar los tornillos de la carcasa, instalar el módulo WiFi/BT en la ranura M.2 Key E (consulta la vista inferior de la «Descripción general del hardware», etiqueta 4) y conectar las antenas.**
:::

### Instrucciones de uso

**Paso 1.** Comprueba que el módulo WiFi se reconozca en PCIe:

```bash
lspci | grep -i network
```

**Paso 2.** Comprueba el estado actual de la conexión:

```bash
iw dev <wlanX> link
```

**Paso 3.** Busca redes WiFi cercanas:

```bash
nmcli -f active,ssid,signal,freq dev wifi list
```

**Paso 4.** Confirma las bandas de frecuencia compatibles con el módulo (banda 1 = 2.4GHz, banda 2 = 5GHz):

```bash
iw phy phy0 info | grep -E "Band [0-9]"
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_m2e_wifi_test.png" alt="Salida de terminal al probar la interfaz Wi-Fi del módulo M.2 Key E"/>
</div>

**Prueba de rendimiento:**
Para probar el rendimiento de Wi-Fi, utiliza el siguiente comando (sustituye la dirección IP por la de tu servidor de pruebas):

```bash
# On server: iperf3 -s
# On client:
iperf3 -c your_server_ip
```

La funcionalidad Bluetooth está disponible a través de la ranura M.2 Key E (busca y empareja con `bluetoothctl`).

## Ethernet

El Classic J501 dispone de 1 puerto RJ45 10GbE (J17), compatible con Ethernet de 10 gigabits y con velocidades inferiores.

**Indicadores LED por puerto (estado de funcionamiento normal):**

- **LED verde:** encendido indica que se ha establecido el enlace
- **LED parpadeante:** indica actividad de red

Usa `ethtool` para verificar que el PHY funciona correctamente y consultar los modos de velocidad compatibles (es normal que "Link detected" muestre que no hay enlace cuando no hay ningún cable conectado):

```bash
sudo ip link set end0 up
sudo ethtool end0
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_ethernet_ethtool.png" alt="salida de terminal de ethtool que muestra la velocidad de enlace Ethernet y el dúplex"/>
</div>

Para probar la velocidad del puerto Ethernet, usa `iperf3` como se indica a continuación (se requiere un cable Ethernet conectado a un servidor remoto):

```bash
iperf3 -c <server_ip> -B <bind_ip>
```

:::info
`<server_ip>` es la dirección IP del servidor iperf3. El cliente se conectará a este servidor para realizar una prueba de ancho de banda.
`<bind_ip>` vincula la dirección IP local especificada como origen del tráfico de prueba.
:::

## LED

El J501 está equipado con un LED indicador de estado:

- **LED PWR/ACT:** estado de alimentación / actividad del sistema (verde)

## USB

El Classic J501 dispone de 4 puertos USB 3.2 tipo A (J24/J33, 10 Gbps, solo en modo anfitrión, para conectar periféricos de alta velocidad, dispositivos de almacenamiento o cámaras), 1 puerto de alimentación USB 3.0 tipo C, 1 puerto de recuperación USB 3.0 tipo C (puerto de flasheo) y 1 puerto de depuración Micro USB (J26).

### Topología del bus USB

Usa `lsusb -t` para ver el árbol de dispositivos y comprobar el estado de conexión y la velocidad negociada de cada puerto USB y periférico:

```bash
lsusb -t
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_usb_topology.png" alt="salida de terminal de lsusb que muestra la topología de dispositivos USB"/>
</div>

### Prueba de velocidad USB-A

Crea un script para probar la velocidad del dispositivo USB:

```bash
vim test_usb.sh
```

Pega el siguiente contenido:

<details>
<summary> test_usb.sh </summary>

```bash
cat <<'EOF' | sudo tee test_usb.sh >/dev/null
#!/bin/bash
set -e

MOUNT_POINT="$1"
TEST_FILE="$MOUNT_POINT/test_usb_speed.bin"

if [ -z "$MOUNT_POINT" ]; then
  echo "Usage: $0 <mount_point>"
  echo "Example: $0 /media/seeed/USB"
  exit 1
fi

if [ ! -d "$MOUNT_POINT" ]; then
  echo "Error: $MOUNT_POINT is not a directory"
  exit 1
fi

echo "Write test..."
dd if=/dev/zero of="$TEST_FILE" bs=1M count=2048 conv=fdatasync status=progress

echo
echo "Drop caches..."
sync
echo 3 | sudo tee /proc/sys/vm/drop_caches >/dev/null

echo "Read test..."
dd if="$TEST_FILE" of=/dev/null bs=1M count=2048 status=progress

echo
echo "Cleaning up..."
rm -f "$TEST_FILE"
EOF
```

</details>

Haz que el script sea ejecutable y realiza la prueba:

```bash
sudo chmod +x test_usb.sh
./test_usb.sh /mnt          # If your USB drive is mounted at /mnt
# Or
./test_usb.sh /media/usb    # If your USB drive is mounted at /media/usb
# Or
./test_usb.sh /path/to/your/usb/mount_point
```

:::note
¡Primero confirma el punto de montaje real de tu dispositivo USB mediante el comando `df -h` o `lsblk`!
:::

### Puerto serie de depuración Micro USB

Con este puerto serie y un cable Micro USB, puedes supervisar la información de depuración de entrada y salida desde el PC.

**Paso 1.** Abre la herramienta de puerto serie (aquí usamos MobaXterm como ejemplo) y crea una sesión nueva.

**Paso 2.** Selecciona la herramienta Serial.

**Paso 3.** Selecciona el puerto serie correspondiente, establece la velocidad en baudios en **115200** y haz clic en "OK".

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_mobaxterm_serial_session.png" alt="Sesión serie de MobaXterm conectada al puerto de depuración de reComputer"/>
</div>

**Paso 4.** Inicia sesión en tu reComputer Classic J501 con el nombre de usuario y la contraseña.

## Ventilador

El Classic J501 dispone de 1 conector para ventilador PWM de 5 V y 4 pines (J9), con la siguiente asignación de pines: GND / alimentación / FAN_TACH (detección de velocidad) / FAN_PWM (control de velocidad). El control PWM permite ajustar la velocidad de forma dinámica y precisa según la temperatura del sistema, lo que proporciona una refrigeración eficiente y minimiza el ruido y el consumo de energía.

### Instrucciones de uso

**Control manual de PWM:**

```bash
# Set fan speed (0-255)
sudo -i
echo 200 > /sys/bus/platform/devices/pwm-fan/hwmon/hwmon1/pwm1
```

:::note
La política térmica predeterminada está preconfigurada en `/etc/nvpmodel.conf`. Para perfiles personalizados, consulta la [Guía para desarrolladores de NVIDIA Jetson Linux](https://docs.nvidia.com/jetson/archives/r35.4.1/DeveloperGuide/text/SD/PlatformPowerAndPerformance/JetsonOrinNanoSeriesJetsonOrinNxSeriesAndJetsonAgxOrinSeries.html?highlight=fan#fan-profile-control).
:::

Además, podemos ajustar manualmente la velocidad del ventilador mediante la herramienta `jtop`.

Puedes introducir el siguiente comando en la terminal para instalar **jtop**:

```bash
sudo apt update
sudo apt install python3-pip -y
sudo pip3 install jetson-stats
```

Después, reinicia tu reComputer Classic J501:

```bash
sudo reboot
```

Después de instalar **jtop**, puedes iniciarlo en la terminal:

```bash
jtop
```

## Conector de expansión de 40 pines (GPIO / I2C / SPI / UART / CAN / I2S / PWM)

El conector de 40 pines del Classic J501 (J30, consulta la vista lateral 2 de la «Descripción general del hardware», etiqueta 3) es compatible con el formato del conector de Raspberry Pi y proporciona: 2 interfaces I2C (I2C2/I2C4), SPI1 (selección de chip doble), UART1 (TX/RX/RTS/CTS), I2S2, **CAN0/CAN1 nativos**, PWM01 y varios GPIO.

La ubicación física del conector se muestra en la siguiente figura (indicada por la flecha verde, junto a los puertos USB tipo A):

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_40pin_header_photo.png" alt="Conector de expansión de 40 pines de reComputer J501 en la placa"/>
</div>

La asignación de pines se muestra en la siguiente figura:

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_40pin_header_pinout.png" alt="Diagrama de pines del conector de 40 pines para GPIO, I2C, SPI, UART, CAN, I2S y PWM"/>
</div>

:::note
Las etiquetas GPIOxx de la figura son números compatibles con Raspberry Pi; algunas etiquetas no coinciden con la tabla de pines J30 de la hoja de datos (por ejemplo, los iconos de los pines 3/5 muestran I2C5 mientras que la hoja de datos indica I2C4, las abreviaturas de I2S, etc.). La nomenclatura oficial sigue la tabla de pines de la hoja de datos (los pines 3/5 corresponden a las posiciones de bola E60/D61 del módulo = I2C4_DAT/CLK).
:::

### Uso de GPIO

Usa las herramientas libgpiod para controlar los GPIO (primero consulta los números de chip y de línea con `gpioinfo`):

```bash
gpioinfo
sudo gpioset --mode=wait <gpiochipX> <line>=1   # set output high
sudo gpioget <gpiochipX> <line>                 # read input
```

### Prueba de bucle SPI

**Paso 1.** Carga el módulo spidev: `sudo modprobe spidev`

**Paso 2.** Comprueba los nodos de dispositivo: `ls /dev/spidev*`

**Paso 3.** Obtén y compila el código de prueba:

```bash
git clone https://github.com/rm-hull/spidev-test
cd spidev-test
gcc spidev_test.c -o spidev_test
```

**Paso 4.** Conecta entre sí MOSI y MISO de la interfaz SPI seleccionada (bucle) y ejecuta la prueba (la interfaz SPI1 de 40 pines suele ser `/dev/spidev0.0`; consulta el nodo real con `ls /dev/spidev*`):

```bash
sudo ./spidev_test -v -D /dev/spidev0.0 -s 100000
```

**Paso 5.** La prueba de bucle es satisfactoria si los datos TX y RX coinciden.

### Prueba UART

La interfaz UART1 del conector de 40 pines (pines 8/10/11/36) se puede conectar a un adaptador USB a serie y probar con CuteCom:

```bash
sudo apt-get install cutecom
sudo cutecom
```

Parámetros del puerto serie: dispositivo `/dev/ttyTHS1` (UART1 de 40 pines, consulta el nodo real), velocidad de 115200 baudios, 8N1, sin control de flujo.

### Comunicación CAN

El conector de 40 pines proporciona CAN0 (pines 29/31) y CAN1 (pines 33/37). Estos 4 pines son señales del controlador CAN de **nivel TTL de 3,3 V** conectadas directamente al módulo AGX Orin (CANx_DOUT = TX del controlador, CANx_DIN = RX del controlador). **La placa portadora no incorpora un transceptor CAN**, y el conector no dispone de CAN_H/CAN_L que puedan cablearse directamente; se requiere un transceptor CAN externo de 3,3 V (por ejemplo, SN65HVD230 / TCAN332; NVIDIA recomienda oficialmente el SN65HVD230) antes de conectarse a la red.

La prueba de bucle requiere 2 transceptores: en el lado TTL, conecta TXD del transceptor→CANx_DOUT, RXD←CANx_DIN, VCC→3,3 V (pines 1/17), GND→tierra; conecta de forma cruzada el lado del bus (CAN0_H↔CAN1_H, CAN0_L↔CAN1_L, con resistencias de terminación de 120 Ω en ambos extremos del bus). Después se puede realizar la prueba de bucle:

:::note
Confirmado (según la tabla de pines de 40 pines de la hoja de datos): los pines CAN de J30 son señales conectadas directamente a las posiciones de bola del módulo (CAN0_DIN=F58, CAN0_DOUT=D59, CAN1_DOUT=H61, CAN1_DIN=B61); la hoja de datos no indica ningún transceptor integrado, lo que concuerda con la definición de 40 pines del NVIDIA AGX Orin DevKit; la documentación oficial de NVIDIA exige explícitamente un transceptor CAN externo de ≥3,3 V.
:::

#### Modo CAN clásico

```bash
# Configure and bring up the interfaces (Classic CAN, 1 Mbps example)
sudo ip link set can0 down
sudo ip link set can1 down
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can1 type can bitrate 1000000
sudo ip link set can0 up
sudo ip link set can1 up

# One terminal receives, the other sends
candump can1 &
cangen can0 -g 10
```

#### Modo CAN-FD

```bash
sudo ip link set can0 type can bitrate 500000 dbitrate 5000000 fd on berr-reporting on restart-ms 100
sudo ip link set can0 up
```

## Conector de cámara

El Classic J501 expone CSI0–CSI7 (8 puertos MIPI CSI de 2 carriles) mediante un conector BTB de 120 pines (J509, consulta la vista inferior de la «Descripción general del hardware», etiqueta 6) y proporciona I2C para cámaras, reloj maestro (MCLK), apagado/reinicio, sincronización de fotogramas (FRSYNC) y alimentación de 2,8 V/1,8 V/3,3 V para cámaras, lo que lo hace adecuado para soluciones de percepción sincronizada con varias cámaras.

### Conexión de hardware

Esta interfaz tiene formato BTB (placa a placa) y requiere una placa adaptadora de cámara o un cable FPC de Seeed o de desarrollo propio.

### Instrucciones de uso

**Paso 1.** Comprueba los nodos de dispositivo: `ls /dev/video*`

**Paso 2.** Obtén una vista previa con GStreamer (ejemplo):

```bash
gst-launch-1.0 v4l2src device=/dev/video0 ! \
video/x-raw,width=1920,height=1080,framerate=30/1 ! \
videoconvert ! xvimagesink
```

## Interfaz de audio

Conector de panel de audio de 10 pines (J511, consulta la vista inferior de la «Descripción general del hardware», etiqueta 5): dos entradas de micrófono (IN1P/IN2P), salida estéreo para auriculares (HPO_L/HPO_R), detección de conector/presencia.

Después de conectar la placa del panel de audio, puedes seleccionar los dispositivos de entrada y salida correspondientes en la configuración de sonido de Ubuntu para realizar pruebas de grabación y reproducción:

```bash
arecord -l   # list capture devices
aplay -l     # list playback devices
arecord -d 5 test.wav && aplay test.wav
```

## Pantalla (DP)

El Classic J501 está equipado con una interfaz DisplayPort. Puedes conectar una pantalla directamente con un cable DP o utilizar el **cable DP→HDMI** incluido para conectar una pantalla HDMI, con compatibilidad para la salida de escritorio y la representación de vídeo de múltiples flujos.

## Ranura de expansión PCIe

La ranura PCIe integrada (J6, consulta la vista lateral 2 de la «Descripción general del hardware», etiqueta 1) tiene físicamente un formato x16 y eléctricamente es **x8** (bloque UPHY 1, carriles 0–7, controlador PCIe n.º 5). Cuenta con alimentación de 12 V/3,3 V y todas las señales de control (PERST#/CLKREQ#/WAKE#/detección de presencia), y puede utilizarse para añadir tarjetas de red, tarjetas de captura, tarjetas adaptadoras NVMe y más.

```bash
sudo lspci            # check whether the PCIe device is detected
sudo lspci -vvv -s <BDF>
```

## RTC

El Classic J501 mantiene la hora durante una interrupción de la alimentación mediante una batería de respaldo externa conectada al conector RTC de 2 pines (J13, PMIC_BBATT, consulta la vista inferior de la «Descripción general del hardware», etiqueta 2).

**Paso 1.** Conecta la batería RTC (presta atención a la polaridad).

**Paso 2.** Enciende el dispositivo, ve a `Settings > Date & Time`, conéctate a una red y selecciona **Automatic Date & Time** (o configúralas manualmente).

:::note
Si no te has conectado a Internet, puedes configurar la fecha y la hora manualmente aquí.
:::

**Paso 3.** Abre una ventana de terminal y ejecuta el siguiente comando para comprobar la hora del reloj de hardware:

```bash
cat /sys/devices/platform/bpmp/bpmp\:i2c/i2c-4/4-003c/nvvrs-pseq-rtc/rtc/rtc0/time
```

**Paso 4.** Desconecta la conexión de red y reinicia el dispositivo para verificar que se conserva la hora.

## Conector de automatización (encendido automático / control remoto de alimentación)

El conector de automatización J42 (consulta la vista inferior de la «Descripción general del hardware», etiqueta 1) proporciona señales como FORCE_RECOVERY_N (pin 2), SYS_RESET_N (pin 3), la señal del botón de encendido (pin 4), la salida del controlador PD/ACOK (pines 5/6), MODULE_SLEEP_N (pin 7), la indicación de sobrecorriente SYSTEM_OC_N (pin 8) y Wake on LAN (pin 9, GPIO38).

:::note
**Puentea los pines 5 y 6** para habilitar el encendido automático, adecuado para dispositivos desatendidos.
:::

## Recursos

- [Página del producto reComputer Classic J5011 (32 GB)](https://www.seeedstudio.com/reComputer-Classic-J5011-p-6880.html)
- [Página del producto reComputer Classic J5012 (64 GB)](https://www.seeedstudio.com/reComputer-Classic-J5012-p-6881.html)
- [Ficha técnica de reComputer Classic J501 (descarga en PDF)](https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/reComputer_classic_j501_datasheet.pdf)
- [Ficha técnica del módulo NVIDIA Jetson AGX Orin (descarga en PDF)](https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/AGX_P3737_A05_V1_20260605.pdf)
- [Modelo 3D de reComputer Classic J501 (descarga en STP)](https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/reComputer_classic_J501.stp)
- [Catálogo de productos NVIDIA Jetson de Seeed](https://www.seeedstudio.com/nvidia.html)
- [Código fuente de L4T de Seeed (Linux_for_Tegra)](https://github.com/Seeed-Studio/Linux_for_Tegra)
- [Documentación de NVIDIA Jetson AGX Orin](https://developer.nvidia.com/embedded/jetson-agx-orin)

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
