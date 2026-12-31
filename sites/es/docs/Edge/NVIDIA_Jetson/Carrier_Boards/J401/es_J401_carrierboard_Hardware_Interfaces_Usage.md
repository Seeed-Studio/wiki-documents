---
description: El reComputer J401 expone las interfaces de Jetson Orin Nano/NX, incluidas Gigabit Ethernet, cuatro puertos USB 3.2 Type-A, USB 2.0 Type-C, CAN y ranuras M.2 para SSD y Wi-Fi.
title: Guía de uso de las interfaces de hardware de Jetson reComputer J401
tags:
  - Placa portadora J401
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /J401_carrierboard_Hardware_Interfaces_Usage
last_update:
  date: 04/29/2024
  author: Jiahao
createdAt: '2024-05-13'
updatedAt: '2026-04-28'
url: https://wiki.seeedstudio.com/es/J401_carrierboard_Hardware_Interfaces_Usage/
---
## Introducción

La **[placa portadora reComputer J401](https://www.seeedstudio.com/reComputer-J401-Carrier-Board-for-Jetson-Orin-NX-Orin-Nano-p-5636.html)** es compatible con **NVIDIA Jetson Orin Nano/NX([Orin Nano 4GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-4GB-Module-p-5553.html?___store=retailer)/[Orin Nano 8GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-8GB-Module-p-5551.html)**, **[Orin NX 8GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-8GB-p-5522.html)/[Orin NX 16GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-16GB-p-5523.html))** y ofrece un rendimiento excepcional, diseñada para afrontar con facilidad tareas exigentes de computación en el borde. Es la opción perfecta para desarrollar sistemas de automatización industrial, crear potentes aplicaciones de IA y mucho más.

Cuenta con 1 **puerto Gigabit Ethernet** para una conexión de red rápida. También incluye 4 **puertos USB 3.2 Type-A (10 Gbps)**, 1 **puerto USB 2.0 Type-C** y 1 **conector CAN** para ofrecer opciones de conectividad versátiles. Esta placa de expansión incorpora 1 ranura **M.2 Key M 2280** para una unidad SSD (incluye una SSD NVMe 2280 de 128 GB) y 1 ranura **M.2 Key E** para ampliar la conectividad inalámbrica LTE.

Además, la placa admite varios periféricos. Permite capturar y mostrar contenido de vídeo de alta calidad mediante 2 conectores **MIPI-CSI de 15 pines** y 1 conector **HDMI 2.1** para conectar cámaras y pantallas. También incluye un **conector para ventilador PWM de 5 V**, un **zócalo RTC** y un **conector RTC de 2 pines**.

La placa admite un amplio rango de entrada de **9-19 V CC**, lo que facilita su integración en diversas tareas informáticas. Funciona en un rango de temperatura de -10 °C a 60 °C.

<div align="center"><img width ="1000" src="https://wdcdn.qpic.cn/MTY4ODg1NTkyNTI4NTE1NA_356376_xs4inuEPMdjVeyj__1679475367?w=1200&h=1335" alt="Diagrama de introducción de las interfaces del Jetson reComputer J401"/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
<a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-J401-Carrier-Board-for-Jetson-Orin-NX-Orin-Nano-p-5636.html" target="_blank">
<strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
</a></div>

Para obtener más sugerencias de accesorios, consulta la [página de paquetes de reComputer J401](https://www.seeedstudio.com/reComputer-Classic-Optional-Accessories-NVIDIA-Jetson-Orin-Powered-Edge-AI-Box.html?qid=eyJjX3NlYXJjaF9xdWVyeSI6InJlY29tcHUiLCJjX3NlYXJjaF9yZXN1bHRfcG9zIjoxLCJjX3RvdGFsX3Jlc3VsdHMiOjg4LCJjX3NlYXJjaF9yZXN1bHRfdHlwZSI6IlByb2R1Y3QiLCJjX3NlYXJjaF9maWx0ZXJzIjoic3RvcmVDb2RlOltyZXRhaWxlcl0ifQ%3D%3D).

## SODIMM de 260 pines

La función principal del SODIMM de 260 pines es conectar la placa portadora con **[NVIDIA Jetson Orin Nano 4GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-4GB-Module-p-5553.html?___store=retailer)/[NVIDIA Jetson Orin Nano 8GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-8GB-Module-p-5551.html)**, **[NVIDIA Jetson Orin NX 8GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-8GB-p-5522.html)/[NVIDIA Jetson Orin NX 16GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-16GB-p-5523.html)**.

### Descripción general de la conexión

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/Jetson-connect-J401.gif" alt="Descripción general de conexión de Jetson para puertos y cables de reComputer J401"/></div>

:::note
Si la conexión es correcta, al conectar el adaptador de corriente verás que se enciende el indicador de alimentación.
:::

## M.2 Key M

M.2 Key M es una especificación para la disposición física y eléctrica de un conector M.2 que admite la transferencia de datos a alta velocidad mediante la interfaz PCIe (interconexión exprés de componentes periféricos). Los conectores M.2 Key M se utilizan habitualmente para conectar unidades de estado sólido (SSD) y otras tarjetas de expansión de alto rendimiento a una placa base u otro dispositivo anfitrión. La denominación "Key M" hace referencia a la configuración específica de pines y a la muesca del conector M.2, que determinan el tipo de dispositivos que se pueden conectar a él.

### Las SSD compatibles son las siguientes

- [SSD interna NVMe M.2 PCle Gen3x4 2280 de 128 GB](https://www.seeedstudio.com/M-2-2280-SSD-128GB-p-5332.html)
- [SSD interna NVMe M.2 PCle Gen3x4 2280 de 256 GB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-256GB-p-5333.html)
- [SSD interna NVMe M.2 PCle Gen3x4 2280 de 512 GB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-512GB-p-5334.html)
- [SSD interna NVMe M.2 PCle Gen3x4 2280 de 1 TB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-1TB-p-5767.html)
- [SSD interna NVMe M.2 PCle Gen3x4 2280 de 2 TB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-2TB-p-6265.html)

### Descripción general de la conexión

Si deseas retirar la SSD incluida e instalar una nueva, puedes seguir los pasos que se indican a continuación.

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-Install-new-ssd.gif" alt="Instalación de un SSD nuevo en el reComputer J401"/></div>

### Uso

Explicaremos cómo realizar una prueba de rendimiento sencilla en la SSD conectada.

- **Paso 1:** Comprueba la velocidad de escritura ejecutando el siguiente comando.

```sh
sudo dd if=/dev/zero of=/home/nvidia/test bs=1M count=512 conv=fdatasync
```

- **Paso 2:** Comprueba la velocidad de lectura ejecutando los siguientes comandos. Asegúrate de hacerlo después de ejecutar el comando anterior para la velocidad de escritura.

```sh
sudo sh -c "sync && echo 3 > /proc/sys/vm/drop_caches"
sudo dd if=/home/nvidia/test of=/dev/null bs=1M count=512
```

## M.2 Key E

M.2 Key E es una especificación para la disposición física y eléctrica de un conector M.2 que admite módulos de comunicación inalámbrica, como tarjetas Wi-Fi y Bluetooth. La denominación "Key E" hace referencia a la configuración específica de pines y a la muesca del conector M.2, optimizadas para dispositivos de red inalámbrica. Los conectores M.2 Key E se encuentran habitualmente en placas base y otros dispositivos que requieren opciones de conectividad inalámbrica. Aquí recomendamos el módulo [Intel Wi-Fi/Bluetooth](https://www.seeedstudio.com/RTL8822CE-Wireless-NIC-Kits-for-Nvidia-Jetson-Orin.html?qid=eyJjX3NlYXJjaF9xdWVyeSI6Ijg4MjIiLCJjX3NlYXJjaF9yZXN1bHRfcG9zIjozLCJjX3RvdGFsX3Jlc3VsdHMiOjQsImNfc2VhcmNoX3Jlc3VsdF90eXBlIjoiUHJvZHVjdCIsImNfc2VhcmNoX2ZpbHRlcnMiOiJzdG9yZUNvZGU6W3JldGFpbGVyXSJ9).

### Descripción general de la conexión

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-connect-wifi-model.gif" alt="Conexión de un módulo Wi-Fi a reComputer J401"/></div>

### Uso

Después de instalar el módulo Wi-Fi/Bluetooth, puedes ver el icono de Wi-Fi/Bluetooth en la esquina superior derecha.

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-wifi-bluetooth-test.gif" alt="Prueba de la funcionalidad Wi-Fi y Bluetooth en reComputer J401"/></div>

#### Prueba de Wi-Fi

```
ifconfig
```

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-wifi-test.png" alt="Resultados de prueba o configuración Wi-Fi para reComputer J401"/></div>

#### Prueba de Bluetooth

```
bluetoothctl
power on   #open bluetooth
agent on   #registe agent
scan on    #search other bluetooths
connect xx:xx:xx:xx #connect target bluetooth
paired-devices #show all paired devices
```

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-bluetooth-test.png" alt="Resultados o configuración de la prueba Bluetooth para reComputer J401"/></div>

## Cámaras CSI

CSI significa interfaz serie de cámara. Es una especificación que describe una interfaz de comunicación serie para transferir datos de vídeo desde sensores de imagen a un procesador anfitrión. CSI se utiliza habitualmente en dispositivos móviles, cámaras y sistemas integrados para permitir la transferencia rápida y eficiente de datos de imagen y vídeo para su procesamiento y análisis.

### Las cámaras compatibles son las siguientes

- Cámaras IMX219

  - [Cámara Raspberry Pi V2](https://www.seeedstudio.com/Raspberry-Pi-Camera-Module-V2.html)

  <!-- - [Cámara IMX219-130 de 8 MP con campo de visión de 130°](https://www.seeedstudio.com/IMX219-130-Camera-130-FOV-Applicable-for-Jetson-Nano-p-4606.html)
  - [Cámara IMX219-160 de 8 MP con campo de visión de 160°](https://www.seeedstudio.com/IMX219-160-Camera-160-FOV-Applicable-for-Jetson-Nano-p-4603.html)
  - [Cámara IMX219-200 de 8 MP con campo de visión de 200°](https://www.seeedstudio.com/IMX219-200-Camera-200-FOV-Applicable-for-Jetson-Nano-p-4609.html) -->

  - [Cámara IMX219-77 de 8 MP con campo de visión de 77°](https://www.seeedstudio.com/IMX219-77-Camera-77-FOV-Applicable-for-Jetson-Nano-p-4608.html)
  - [Módulo de cámara CMOS IMX219 con montura M12/CS](https://www.seeedstudio.com/IMX-219-CMOS-camera-module-M12-and-CS-camera-available-p-5372.html)
  - [Módulo de cámara estéreo 3D IMX219-83 de 8 MP](https://www.seeedstudio.com/IMX219-83-Stereo-Camera-8MP-Binocular-Camera-Module-Depth-Vision-Applicable-for-Jetson-Nano-p-4610.html)
  - [Cámara de visión nocturna IR IMX219-77IR de 8 MP con campo de visión de 77°](https://www.seeedstudio.com/IMX219-77IR-Camera-77-FOV-Infrared-Applicable-for-Jetson-Nano-p-4607.html)
  - [Cámara IMX219-160IR de 8 MP con campo de visión de 160°](https://www.seeedstudio.com/IMX219-160IR-Camera160-FOV-Infrared-Applicable-for-Jetson-Nano-p-4602.html)

- Cámaras IMX477

  - [Cámara de alta calidad Raspberry Pi](https://www.seeedstudio.com/Raspberry-Pi-High-Quality-Cam-p-4463.html)
  - [Cámara HQ Raspberry Pi - montura M12](https://www.seeedstudio.com/Raspberry-Pi-HQ-Camera-M12-mount-p-5578.html)
  - [Cámara de alta calidad para Raspberry Pi](https://www.seeedstudio.com/High-Quality-Camera-For-Raspberry-Pi-Compute-Module-Jetson-Nano-p-4729.html)

### Descripción general de la conexión

Aquí los 2 conectores de cámara CSI están marcados como **CAM0 y CAM1**. Puedes conectar una cámara a cualquiera de los 2 conectores o conectar 2 cámaras a ambos conectores al mismo tiempo.

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/camera-connect-J401.gif" alt="Conexión de un módulo de cámara a reComputer J401"/></div>

### Uso

La imagen predeterminada `recomputer-orin.conf` ya selecciona la superposición dual IMX219. Para seleccionar otra configuración de cámara compatible, abre Jetson-IO y guarda la selección antes de reiniciar. Consulta [Configuración CSI para desarrolladores](#configuración-CSI-para-desarrolladores) para obtener detalles sobre el destino y la superposición.

```sh
sudo /opt/nvidia/jetson-io/jetson-io.py
```

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-cameral.gif" alt="Salida de uso o prueba de cámara en reComputer J401" /></div>

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
<TabItem value="Method 1" label="Método 1">

Para CAM0 (normalmente, ID de sensor Argus 0 cuando se detectan ambas cámaras)

```sh
nvgstcapture-1.0 --sensor-id=0
```

Para CAM1 (normalmente, ID de sensor Argus 1 cuando se detectan ambas cámaras)

```sh
nvgstcapture-1.0 --sensor-id=1
```

:::note
Si deseas cambiar otros ajustes de la cámara, puedes escribir **"nvgstcapture-1.0 --help"** para acceder a todas las opciones de configuración disponibles.
:::
</TabItem>

<TabItem value="Method 2" label="Método 2">

Para CAM0 (normalmente, ID de sensor Argus 0 cuando se detectan ambas cámaras)

```sh
gst-launch-1.0 nvarguscamerasrc sensor-id=0 ! 'video/x-raw(memory:NVMM),width=1920, height=1080, framerate=20/1, format=NV12' ! nvvidconv ! xvimagesink
```

Para CAM1 (normalmente, ID de sensor Argus 1 cuando se detectan ambas cámaras)

```sh
gst-launch-1.0 nvarguscamerasrc sensor-id=1 ! 'video/x-raw(memory:NVMM),width=1920, height=1080, framerate=20/1, format=NV12' ! nvvidconv ! xvimagesink
```

:::note
Si deseas cambiar otros ajustes de la cámara, puedes actualizar argumentos como **anchura, altura, frecuencia de fotogramas, formato**, etc.
:::
</TabItem>
</Tabs>

### Configuración de CSI para desarrolladores

Esta sección describe el BSP **Seeed JetPack 6.2 / L4T 36.4.3** y su destino `recomputer-orin.conf`. Utiliza el código fuente y los DTB de la misma versión del BSP que tu sistema instalado. La placa portadora Super de cuatro cámaras utiliza un destino diferente; consulta [Configuración de CSI de Super](/es/recomputer_jetson_super_hardware_interfaces_usage#configuración-de-CSI-para-desarrolladores).

#### Configuración de la placa y archivos fuente

Las siguientes rutas son relativas a `Linux_for_Tegra/` en el BSP de Seeed extraído:

| Elemento | Archivo o ajuste |
| --- | --- |
| Destino de flasheo | `recomputer-orin.conf` (nombre del destino: `recomputer-orin`) |
| Ejemplo de DTB base, Orin NX 16GB | `kernel/dtb/tegra234-j401-p3768-0000+p3767-0000-recomputer.dtb` |
| Superposición de cámara predeterminada | `tegra234-p3767-camera-p3768-imx219-dual-seeed.dtbo` en `OVERLAY_DTB_FILE` |
| DTS de la placa | `source/hardware/nvidia/t23x/nv-public/nv-platform/tegra234-j401-p3768-0000+p3767-recomputer-common.dts` |
| Fuente de la superposición de cámara | `source/hardware/nvidia/t23x/nv-public/overlay/tegra234-p3767-camera-p3768-imx219-dual-seeed.dts` |
| Modos de sensor y grafo incluidos | `tegra234-camera-rbpcv2-imx219.dtsi` en el mismo directorio de superposiciones |

El archivo `.conf` carga `p3768-0000-p3767-0000-a0.conf`, selecciona `DTB_FILE` para el SKU del módulo detectado y asigna ese DTB a `TBCDTB_FILE`. No utilices el DTB `0000` del ejemplo para todos los módulos. Conserva las superposiciones de HDMI y de otros componentes del sistema al sustituir la entrada de cámara en `OVERLAY_DTB_FILE`.

#### Asignación de conectores, I²C y GPIO

Cada conector de 15 pines transporta **dos carriles de datos CSI**. La superposición dual IMX219 produce esta asignación después de aplicar sus inclusiones y sobrescrituras:

| Conector | Nodo del sensor bajo `/bus@0/` | Interfaz CSI / `port-index` | `lane_polarity` | PWDN en `reset-gpios` | Módulo de cámara |
| --- | --- | --- | --- | --- | --- |
| CAM0 | `cam_i2cmux/i2c@0/rbpcv2_imx219_a@10` | `serial_a` / `0` | `"6"` | `&gpio TEGRA234_MAIN_GPIO(H, 6)` | `module0` |
| CAM1 | `cam_i2cmux/i2c@1/rbpcv2_imx219_c@10` | `serial_c` / `2` | No especificado | `&gpio TEGRA234_MAIN_GPIO(AC, 0)` | `module1` |

Ambos sensores utilizan la dirección I²C `0x10`. `cam_i2cmux` es un `i2c-mux-gpio` cuyo elemento principal es `&cam_i2c` (`/bus@0/i2c@3180000`); su línea de selección es `&gpio_aon TEGRA234_AON_GPIO(CC, 3) GPIO_ACTIVE_HIGH`. El multiplexor aísla los dos sensores que tienen la misma dirección. Sus índices secundarios `i2c@0` e `i2c@1` **no son números de adaptador I²C de Linux**; utiliza las comprobaciones en tiempo de ejecución que se indican a continuación para encontrar esos números.

El `sensor-id` de Argus sigue la enumeración de cámaras: cuando se detectan ambos sensores, el orden de los módulos de referencia es CAM0 y luego CAM1. La ausencia de sensores puede cambiar los índices disponibles. Los números de adaptador I²C de Linux y los números `/dev/videoN` son independientes; ninguno determina el ID de Argus.

Los especificadores de reinicio utilizan `GPIO_ACTIVE_HIGH` en este BSP. `H,6` y `AC,0` codifican los desplazamientos GPIO 62 y 160 del árbol de dispositivos. Estos valores son especificadores del árbol de dispositivos relativos al controlador, **no desplazamientos que deban copiarse en `gpioset`**. Inspecciona `gpioinfo` y deja que el controlador del sensor gestione sus líneas de alimentación y reinicio.

:::note
El DTSI de NVIDIA IMX219 incluido describe inicialmente el primer sensor en `serial_b`. La superposición dual de Seeed cambia **todos sus modos** a `serial_a` y cambia el `port-index` del sensor, la entrada NVCSI y el punto final VI a `0`. Leer únicamente el DTSI incluido proporciona una asignación incorrecta de CAM0. Mantén `lane_polarity = "6"` en A; no lo copies a C, donde la propiedad está ausente en esta referencia.
:::

#### Adaptación de un sensor o cambio de la disposición de cámaras

Comienza con la superposición completa de Seeed, incluidos sus modos de sensor y su grafo multimedia. El BSP también proporciona `tegra234-p3767-camera-p3768-imx477-dual-seeed.dts` para la disposición dual IMX477. Un sensor nuevo también necesita un controlador de kernel compatible y una temporización correcta; cambiar únicamente `compatible` no es suficiente.

Mantén la coherencia de estos ajustes:

- **Nodo del sensor:** la rama del multiplexor, `reg` de I²C, `compatible` del controlador, los relojes, las alimentaciones y `reset-gpios` deben coincidir con el hardware y el controlador.
- **Cada `modeN`:** `num_lanes = "2"`, el `tegra_sinterface` del conector, la polaridad de los carriles, el formato de píxeles, la resolución, `pix_clk_hz`, la longitud de línea y los límites de fotogramas y exposición deben coincidir con el modo del sensor. Conserva las tablas de modos suministradas cuando utilices un sensor compatible existente.
- **Grafo multimedia:** conecta la salida del sensor ↔ la entrada NVCSI y, después, la salida NVCSI ↔ la entrada VI con referencias `remote-endpoint` recíprocas. Utiliza el `port-index` de la tabla y `bus-width = <2>` en los puntos finales del sensor, la entrada NVCSI y VI. Los números de canal son índices del grafo: CAM1 es el canal 1, pero utiliza el puerto CSI 2.
- **Enumeración:** la disposición dual tiene `num-channels = <2>` para VI y NVCSI y `tegra-camera-platform/num_csi_lanes = <4>`. Mantén `modules/moduleN/drivernode0/sysfs-device-tree` apuntando al nodo real del sensor; actualiza también `devname` si tu superposición lo proporciona. Deshabilita de forma coherente los nodos de sensores no utilizados y sus entradas de grafo y módulo al crear una disposición reducida.

#### Compilar y habilitar una superposición de cámara

En el equipo anfitrión Ubuntu, instala `device-tree-compiler` y `cpp` si es necesario. Desde la **raíz del BSP `Linux_for_Tegra` correspondiente**, lo siguiente compila la superposición IMX219 suministrada sin recompilar el kernel:

```bash
L4T_DIR="$PWD"
NV_SRC="$L4T_DIR/source/hardware/nvidia/t23x/nv-public"
CAMERA=tegra234-p3767-camera-p3768-imx219-dual-seeed
BUILD_DIR="$L4T_DIR/camera-overlay-build"
mkdir -p "$BUILD_DIR"

cpp -nostdinc -undef -D__DTS__ -x assembler-with-cpp \
  -I"$NV_SRC/include/platforms" \
  -I"$NV_SRC/include/kernel" \
  -I"$NV_SRC/include/nvidia-oot" \
  -I"$L4T_DIR/source/kernel/kernel-jammy-src/include" \
  "$NV_SRC/overlay/$CAMERA.dts" > "$BUILD_DIR/$CAMERA.pre.dts"
dtc -@ -I dts -O dtb -o "$BUILD_DIR/$CAMERA.dtbo" \
  "$BUILD_DIR/$CAMERA.pre.dts"

# Example for Orin NX 16GB; select the DTB for your module's SKU.
BASE_DTB="$L4T_DIR/kernel/dtb/tegra234-j401-p3768-0000+p3767-0000-recomputer.dtb"
fdtoverlay -i "$BASE_DTB" -o "$BUILD_DIR/camera-check.dtb" \
  "$BUILD_DIR/$CAMERA.dtbo"
```

Inspecciona `camera-check.dtb` con `dtc -I dtb -O dts` o `fdtget` para verificar el grafo resultante. Una combinación correcta comprueba la estructura del árbol de dispositivos y la resolución de símbolos; no valida el cableado eléctrico, la temporización del sensor ni la transmisión. El archivo combinado es una comprobación en el equipo anfitrión, no un sustituto de toda la configuración del BSP durante el arranque.

Elige el método de despliegue que se adapte a tu flujo de trabajo:

- **Flasheo del BSP:** coloca el DTBO compilado en `Linux_for_Tegra/kernel/dtb/`, sustituye el nombre del archivo de cámara en `OVERLAY_DTB_FILE` del archivo `.conf` de la placa portadora y utiliza el procedimiento de flasheo habitual para ese destino. Editar únicamente el archivo `.conf` del equipo anfitrión no modifica un dispositivo ya flasheado.
- **Un sistema instalado:** copia el DTBO en `/boot/` en el Jetson, haz una copia de seguridad de `/boot/extlinux/extlinux.conf` y selecciona la cámara mediante Jetson-IO:

```bash
sudo cp /boot/extlinux/extlinux.conf /boot/extlinux/extlinux.conf.before-csi
sudo /opt/nvidia/jetson-io/config-by-hardware.py -l
sudo /opt/nvidia/jetson-io/jetson-io.py
```

Selecciona **Camera IMX219 Dual Seeed** bajo el conector CSI, guarda la configuración y reinicia. Selecciona la entrada IMX477 correspondiente cuando utilices esa disposición. Para una superposición personalizada, asigna a `overlay-name` un valor único y conserva los metadatos `compatible` y `jetson-header-name` adecuados para que Jetson-IO pueda detectarla. La cadena `Jetson 24pin CSI Connector` del archivo fuente es un metadato de Jetson-IO; los conectores físicos de cámara de la placa portadora son de 15 pines.

**Comprueba la entrada de arranque activa.** En el BSP de referencia, Jetson-IO escribe tanto `FDT` (el DTB de la placa correspondiente) como `OVERLAYS` (las rutas de los DTBO seleccionados) en el mismo `LABEL` de `/boot/extlinux/extlinux.conf`. Al configurar esto manualmente, utiliza un `FDT` correspondiente explícito en esa etiqueta; es posible que una línea `OVERLAYS` por sí sola no se aplique. Conserva `LINUX`, `INITRD`, `APPEND` y las superposiciones existentes necesarias que no sean de cámara, y mantén una etiqueta de arranque que sepas que funciona para la recuperación. Copiar un DTBO en `/boot/` no lo habilita por sí solo. Después de reiniciar, verifica el árbol activo como se indica a continuación en lugar de confiar en el nombre del archivo.

#### Verificar la configuración en ejecución

Ejecuta estos comandos **en el Jetson**. Instala `device-tree-compiler`, `i2c-tools` y `v4l-utils` si faltan:

```bash
head -n 1 /etc/nv_tegra_release
tr '\0' '\n' < /proc/device-tree/compatible
sudo dtc -I fs -O dts -o /tmp/running-camera.dts /proc/device-tree
grep -nE 'rbpcv2_imx219|tegra_sinterface|lane_polarity|num-channels|num_csi_lanes' \
  /tmp/running-camera.dts

# List adapters without scanning sensor addresses.
i2cdetect -l
for sensor in /sys/bus/i2c/devices/*-0010; do
  [ -e "$sensor" ] || continue
  echo "$sensor"
  readlink -f "$sensor/of_node"
  readlink -f "$sensor/driver"
done

v4l2-ctl --list-devices
for media in /dev/media*; do
  [ -e "$media" ] || continue
  media-ctl -d "$media" -p
done
# Replace video0 with the device identified above.
v4l2-ctl -d /dev/video0 --list-formats-ext
sudo dmesg | grep -Ei 'imx219|imx477|nvcsi|tegra-capture|i2c|pca95'
```

Usa el enlace `of_node` de sysfs para identificar la rama del multiplexor y el conector correspondientes a un dispositivo I²C. Relaciona las entidades multimedia y `/dev/videoN` mediante `media-ctl` en lugar de asumir el orden de detección. Para IMX477, inspecciona `*-001a` en lugar de las rutas `*-0010` de IMX219.

Con el complemento NVIDIA Argus para GStreamer instalado, esta prueba sin interfaz gráfica transmite 120 búferes desde una cámara enumerada y muestra los modos de sensor disponibles:

```bash
gst-launch-1.0 -v nvarguscamerasrc sensor-id=0 num-buffers=120 ! \
  'video/x-raw(memory:NVMM),format=NV12' ! fakesink sync=false
```

Repite la prueba con los demás identificadores de Argus disponibles y confirma qué cámara física proporciona cada flujo. Selecciona la resolución y la frecuencia de fotogramas entre los modos indicados al añadir restricciones de formato o un ajuste `sensor-mode`.

| Síntoma | Qué comprobar |
| --- | --- |
| El sensor no aparece en I²C o falla la detección | La orientación del cable con la alimentación desconectada, las líneas de alimentación, PWDN/reset, el multiplexor principal y su selección, y el controlador correcto del sensor. Un sensor mantenido en modo de apagado puede no responder a un escaneo I²C; su ausencia en `i2cdetect` por sí sola no demuestra un fallo de cableado. |
| Se detecta el sensor, pero no hay dispositivo de vídeo | Los nodos del sensor, NVCSI y VI habilitados, los enlaces recíprocos entre extremos y la coincidencia de los índices de puerto y el número de carriles. |
| El dispositivo de vídeo existe, pero Argus no puede abrirlo | Las rutas de los módulos de `tegra-camera-platform`, `devname` cuando esté presente, la enumeración de cámaras y `journalctl -u nvargus-daemon -b`. |
| La captura agota el tiempo de espera o produce fotogramas corruptos | La interfaz de cada modo, la polaridad y el número de carriles, los relojes y la temporización del sensor, y la integridad del cable. |
| La configuración anterior de cámaras permanece después de reiniciar | El `LABEL` de extlinux seleccionado, sus `FDT`/`OVERLAYS` y el árbol de dispositivos activo. Elimina las configuraciones de cámaras que entren en conflicto de la configuración de arranque. |

## RTC

RTC significa reloj de tiempo real. Es un reloj que mantiene la fecha y la hora actuales independientemente del reloj principal del sistema. Los RTC se utilizan habitualmente en ordenadores, sistemas embebidos y otros dispositivos electrónicos para mantener la hora precisa incluso cuando el dispositivo está apagado. A menudo se alimentan con una pequeña batería para garantizar su funcionamiento continuo y conservar la fecha y la hora durante los ciclos de encendido y apagado.

### Descripción general de la conexión

<Tabs>
<TabItem value="Method 1" label="Método 1">

Conecta una **pila de botón CR1220 de 3 V** al zócalo RTC de la placa como se muestra a continuación. Asegúrate de que el extremo **positivo (+)** de la pila esté orientado hacia arriba.

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-connect-coin-cell-back.gif" alt="Conexión de una pila de botón al panel trasero de reComputer J401"/></div>

</TabItem>

<TabItem value="Method 2" label="Método 2">

Conecta una **pila de botón CR2302 de 3 V con conector JST** al zócalo JST de 2 pines y 1,25 mm de la placa como se muestra a continuación:

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-connect-coin-cell.gif" alt="Conexión de una pila de botón a reComputer J401"/></div>

</TabItem>
</Tabs>

### Uso

- **Paso 1:** Conecta una batería RTC como se indicó anteriormente.

- **Paso 2:** Enciende reComputer Industrial.

- **Paso 3:** En el escritorio de Ubuntu, haz clic en el menú desplegable de la esquina superior derecha, ve a `Settings > Date & Time`, conéctate a una red mediante un cable Ethernet y selecciona **Automatic Date & Time** para obtener la fecha y la hora automáticamente.

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Industrial/13.png" alt="Paso de uso 13 para la prueba de interfaz de reComputer J401"/></div>

:::note
Si no te has conectado a Internet mediante Ethernet, puedes ajustar la fecha y la hora manualmente aquí.
:::

- **Paso 4:** Abre una ventana de terminal y ejecuta el siguiente comando para comprobar la hora del reloj de hardware.

```sh
sudo hwclock
```

Verás una salida similar a la siguiente, que no muestra la fecha y la hora correctas.

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-RTC.png" alt="Configuración o prueba del reloj en tiempo real en reComputer J401"/></div>

- **Paso 5:** Ajusta el reloj de hardware a la hora actual del reloj del sistema introduciendo el siguiente comando.

```sh
sudo hwclock --systohc
```

- **Paso 6:** Desconecta todos los cables Ethernet para asegurarte de que no se obtenga la hora de Internet y reinicia la placa.

```sh
sudo reboot
```

- **Paso 7:** Comprueba la hora del reloj de hardware para verificar que la fecha y la hora se mantienen aunque el dispositivo se haya apagado.

- **Paso 8:** Crea un nuevo script de shell con el editor de texto que prefieras. Aquí usamos el editor de texto **vi**.

```sh
sudo vi /usr/bin/hwtosys.sh 
```

- **Paso 9:** Entra en el **modo de inserción** pulsando **i**, y copia y pega el siguiente contenido en el archivo.

```sh
#!/bin/bash

sudo hwclock --hctosys
```

- **Paso 10:** Haz que el script sea ejecutable.

```sh
sudo chmod +x /usr/bin/hwtosys.sh 
```

- **Paso 11:** Crea un archivo de systemd.

```sh
sudo nano /lib/systemd/system/hwtosys.service 
```

- **Paso 12:** Añade lo siguiente al archivo.

```sh
[Unit]
Description=Change system clock from hardware clock

[Service]
ExecStart=/usr/bin/hwtosys.sh

[Install]
WantedBy=multi-user.target
```

- **Paso 13:** Recarga el demonio de systemctl.

```sh
sudo systemctl daemon-reload 
```

- **Paso 14:** Habilita el servicio recién creado para que se inicie durante el arranque e inicia el servicio.

```sh
sudo systemctl enable hwtosys.service
sudo systemctl start hwtosys.service
```

- **Paso 15:** Verifica que el script esté activo y funcionando como servicio de systemd.

```sh
sudo systemctl status hwtosys.service
```

- **Paso 16:** Reinicia la placa y verás que el reloj del sistema está ahora sincronizado con el reloj de hardware.

## Control del ventilador

nvfancontrol es un demonio de control de velocidad del ventilador que se ejecuta en el espacio de usuario. Gestiona la velocidad del ventilador según la tabla de correspondencia entre temperatura y velocidad del ventilador del archivo de configuración de nvfancontrol.

El servicio nvfancontrol incluye algunos elementos básicos, como Tmargin, PWM de arranque, perfil del ventilador, control del ventilador y regulador del ventilador. Todos ellos se pueden programar mediante el archivo de configuración según las preferencias del usuario. Este capítulo explica cada uno de ellos en las siguientes secciones.

:::note
Si quieres modificar nvfancontrol.conf, asegúrate de haber leído [esta documentación](https://docs.nvidia.com/jetson/archives/r35.4.1/DeveloperGuide/text/SD/PlatformPowerAndPerformance/JetsonOrinNanoSeriesJetsonOrinNxSeriesAndJetsonAgxOrinSeries.html?highlight=fan#fan-profile-control)
:::

### Uso

<Tabs>
<TabItem value="Method 1" label="Método 1">

- **Paso 1:** Detén el servicio nvfancontrol de systemd.

```
sudo systemctl stop nvfancontrol
```

- **Paso 2:** Modifica nvfancontrol.conf.

```
vi /etc/nvfancontrol.conf 
```

:::note
Después de modificar nvfancontrol.conf, escribe `Ese` y `:q` para salir.
:::

- **Paso 3:** Elimina el archivo de estado.

```
sudo rm /var/lib/nvfancontrol/status
```

- **Paso 4:** Reinicia el servicio nvfancontrol de systemd.

```
sudo systemctl restart nvfancontrol
```

</TabItem>

<TabItem value="Method 2" label="Método 2">

- **Paso 1:**  Entra en modo root.

```
sudo -i
```

- **Paso 2:**  Detén el servicio nvfancontrol de systemd.

```
sudo systemctl stop nvfancontrol
```

- **Paso 3:**  Cambia el valor de PWM.

```
echo 100 > /sys/devices/platform/pwm-fan/hwmon/hwmon3/pwm1
```

:::note
Cuanto mayor sea el valor, mayor será la velocidad del ventilador. El valor de PWM debe estar entre 0 y 255; es posible que **hwmon3** no sea tu ruta, así que comprueba la tuya.
:::

- **Paso 4:**  Comprueba las rpm.

```
cat /sys/class/hwmon/hwmon0/rpm
```

</TabItem>
</Tabs>

## GPIO

**A continuación se muestran los detalles del conector de 40 pines:**

<div class="table-center">
<table style={{textAlign: 'center'}}>
<thead>
<tr>
  <th>Pin del conector</th>
  <th>Nombre del pin del módulo</th>
  <th>Pin del módulo</th>
  <th>Nombre del pin del SoC</th>
  <th>Uso predeterminado</th>
  <th>Función alternativa</th>
</tr>
</thead>
  <tbody>
    <tr>
      <td>1</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>Alimentación principal de 3,3 V</td>
      <td>-</td>
    </tr>
    <tr>
      <td>2</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>Alimentación principal de 5,0 V</td>
      <td>-</td>
    </tr>
    <tr>
      <td>3</td>
      <td>I2C1_SDA</td>
      <td>191</td>
      <td>DP_AUX_CH3_N</td>
      <td>Datos I2C n.º 1</td>
      <td>-</td>
    </tr>
    <tr>
      <td>4</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>Alimentación principal de 5,0 V</td>
      <td>-</td>
    </tr>
    <tr>
      <td>5</td>
      <td>I2C1_SCL</td>
      <td>189</td>
      <td>DP_AUX_CH3_P</td>
      <td>Reloj I2C n.º 1</td>
      <td>-</td>
    </tr>
    <tr>
      <td>6</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>Tierra</td>
      <td>-</td>
    </tr>
    <tr>
      <td>7</td>
      <td>GPIO09</td>
      <td>211</td>
      <td>AUD_MCLK</td>
      <td>GPIO</td>
      <td>Reloj maestro de audio</td>
    </tr>
    <tr>
      <td>8</td>
      <td>UART1_TXD</td>
      <td>203</td>
      <td>UART1_TX</td>
      <td>Transmisión UART n.º 1</td>
      <td>GPIO</td>
    </tr>
    <tr>
      <td>9</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>Tierra</td>
      <td>-</td>
    </tr>
    <tr>
      <td>10</td>
      <td>UART1_RXD</td>
      <td>205</td>
      <td>UART1_RX</td>
      <td>Recepción UART n.º 1</td>
      <td>GPIO</td>
    </tr>
    <tr>
      <td>11</td>
      <td>UART1_RTS*</td>
      <td>207</td>
      <td>UART1_RTS</td>
      <td>GPIO</td>
      <td>Solicitud de envío UART n.º 2</td>
    </tr>
    <tr>
      <td>12</td>
      <td>I2S0_SCLK</td>
      <td>199</td>
      <td>DAP5_SCLK</td>
      <td>GPIO</td>
      <td>Reloj de audio I2S n.º 0</td>
    </tr>
    <tr>
      <td>13</td>
      <td>SPI1_SCK</td>
      <td>106</td>
      <td>SPI3_SCK</td>
      <td>GPIO</td>
      <td>Reloj de desplazamiento SPI n.º 1</td>
    </tr>
    <tr>
      <td>14</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>Tierra</td>
      <td>-</td>
    </tr>
    <tr>
      <td>15</td>
      <td>GPIO12</td>
      <td>218</td>
      <td>TOUCH_CLK</td>
      <td>GPIO</td>
      <td>-</td>
    </tr>
    <tr>
      <td>16</td>
      <td>SPI1_CSI1*</td>
      <td>112</td>
      <td>SPI3_CS1</td>
      <td>GPIO</td>
      <td>Selección de chip n.º 1 de SPI n.º 1</td>
    </tr>
    <tr>
      <td>17</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>GPIO</td>
      <td>-</td>
    </tr>
    <tr>
      <td>18</td>
      <td>SPI1_CSI0*</td>
      <td>110</td>
      <td>SPI3_CS0</td>
      <td>GPIO</td>
      <td>Selección de chip #0 de SPI #0</td>
    </tr>
    <tr>
      <td>19</td>
      <td>SPI0_MOSI</td>
      <td>89</td>
      <td>SPI1_MOSI</td>
      <td>GPIO</td>
      <td>Salida del maestro/entrada del esclavo de SPI #0</td>
    </tr>
    <tr>
      <td>20</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>Tierra</td>
      <td>-</td>
    </tr>
    <tr>
      <td>21</td>
      <td>SPI0_MISO</td>
      <td>93</td>
      <td>SPI1_MISO</td>
      <td>GPIO</td>
      <td>Entrada del maestro/salida del esclavo de SPI #0</td>
    </tr>
    <tr>
      <td>22</td>
      <td>SPI1_MISO</td>
      <td>108</td>
      <td>SPI3_MISO</td>
      <td>GPIO</td>
      <td>Entrada del maestro/salida del esclavo de SPI #1</td>
    </tr>
    <tr>
      <td>23</td>
      <td>SPI0_SCK</td>
      <td>91</td>
      <td>SPI1_SCK</td>
      <td>GPIO</td>
      <td>Reloj de desplazamiento de SPI #0</td>
    </tr>
    <tr>
      <td>24</td>
      <td>SPI0_CS0*</td>
      <td>95</td>
      <td>SPI1_CS0</td>
      <td>GPIO</td>
      <td>Selección de chip #0 de SPI #0</td>
    </tr>
    <tr>
      <td>25</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>Tierra</td>
      <td>-</td>
    </tr>
    <tr>
      <td>26</td>
      <td>SPI0_CS1*</td>
      <td>97</td>
      <td>SPI1_CS1</td>
      <td>GPIO</td>
      <td>Selección de chip #1 de SPI #0</td>
    </tr>
    <tr>
      <td>27</td>
      <td>I2C0_SDA</td>
      <td>187</td>
      <td>GEN2_I2C_SDA</td>
      <td>Datos de I2C #0</td>
      <td>GPIO</td>
    </tr>
    <tr>
      <td>28</td>
      <td>I2C0_SCL</td>
      <td>185</td>
      <td>GEN2_I2C_SCL</td>
      <td>Reloj de I2C #0</td>
      <td>GPIO</td>
    </tr>
    <tr>
      <td>29</td>
      <td>GPIO01</td>
      <td>118</td>
      <td>SOC_GPIO41</td>
      <td>GPIO</td>
      <td>Reloj de propósito general #0</td>
    </tr>
    <tr>
      <td>30</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>Tierra</td>
      <td>-</td>
    </tr>
    <tr>
      <td>31</td>
      <td>GPIO11</td>
      <td>216</td>
      <td>SOC_GPIO42</td>
      <td>GPIO</td>
      <td>Reloj de propósito general #1</td>
    </tr>
    <tr>
      <td>32</td>
      <td>GPIO07</td>
      <td>206</td>
      <td>SOC_GPIO44</td>
      <td>GPIO</td>
      <td>PWM</td>
    </tr>
    <tr>
      <td>33</td>
      <td>GPIO13</td>
      <td>228</td>
      <td>SOC_GPIO54</td>
      <td>GPIO</td>
      <td>PWM</td>
    </tr>
    <tr>
      <td>34</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>Tierra</td>
      <td>-</td>
    </tr>
    <tr>
      <td>35</td>
      <td>I2S0_FS</td>
      <td>197</td>
      <td>DAP5_FS</td>
      <td>GPIO</td>
      <td>Selección de campo de audio I2S #0</td>
    </tr>
    <tr>
      <td>36</td>
      <td>UART1_CTS*</td>
      <td>209</td>
      <td>UART1_CTS</td>
      <td>GPIO</td>
      <td>Autorización de envío de UART #1</td>
    </tr>
    <tr>
      <td>37</td>
      <td>SPI1_MOSI</td>
      <td>104</td>
      <td>SPI3_MOSI</td>
      <td>GPIO</td>
      <td>Salida del maestro/entrada del esclavo de SPI #1</td>
    </tr>
    <tr>
      <td>38</td>
      <td>I2S0_DIN</td>
      <td>195</td>
      <td>DAP5_DIN</td>
      <td>GPIO</td>
      <td>Entrada de datos de audio I2S #0</td>
    </tr>
    <tr>
      <td>39</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>Tierra</td>
      <td>-</td>
    </tr>
    <tr>
      <td>40</td>
      <td>I2S0_DOUT</td>
      <td>193</td>
      <td>DAP5_DOUT</td>
      <td>GPIO</td>
      <td>Salida de datos de audio I2S #0</td>
    </tr>
  </tbody>
</table>
</div>

### UART

UART significa receptor/transmisor asíncrono universal. Es un protocolo de comunicación utilizado para la comunicación serie entre dos dispositivos. La comunicación UART utiliza dos pines: uno para transmitir datos (TX) y otro para recibirlos (RX). Es asíncrona, lo que significa que los datos se transmiten sin una señal de reloj compartida entre los dispositivos. UART se utiliza habitualmente en diversas aplicaciones, como microcontroladores, sensores y la comunicación entre distintos dispositivos electrónicos.

#### Descripción general de la conexión

La interfaz UART utiliza los pines indicados a continuación, o puedes usar otra interfaz UART en J401:

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>Pin del conector</th>
      <th>Nombre del pin del módulo</th>
      <th>Pin del módulo</th>
      <th>Nombre del pin del SoC</th>
      <th>Uso predeterminado</th>
      <th>Función alternativa</th>
    </tr>
  </thead>
  <tbody>
<tr>
      <td>6</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>Tierra</td>
      <td>-</td>
    </tr>
    <tr>
      <td>8</td>
      <td>UART1_TXD</td>
      <td>203</td>
      <td>UART1_TX</td>
      <td>Transmisión de UART #1</td>
      <td>GPIO</td>
    </tr>
    <tr>
      <td>10</td>
      <td>UART1_RXD</td>
      <td>205</td>
      <td>UART1_RX</td>
      <td>Recepción de UART #1</td>
      <td>GPIO</td>
    </tr>
  </tbody>
</table>
</div>
Conecta J401 al adaptador TTL mediante UART como se muestra a continuación:

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>Pin del conector J401</th>
      <th> Uso</th>
      <th>Convertidor USB a TTL</th>
      <th>Uso</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>6</td>
      <td>Tierra</td>
      <td>GND</td>
      <td>Tierra</td>
    </tr>
    <tr>
      <td>8</td>
      <td>UART1_TXD</td>
      <td>U_RX</td>
      <td>UART_RX</td>
    </tr>
    <tr>
      <td>10</td>
      <td>UART1_RXD</td>
      <td>U_TX</td>
      <td>UART_TX</td>
    </tr>
  </tbody>
</table>
</div>

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-UART-connect.gif" alt="Configuración de conexión UART para reComputer J401"/></div>

#### Uso

- **Paso 1:** Instala [PuTTy](https://www.chiark.greenend.org.uk/~sgtatham/putty/latest.html) en tu portátil con Windows y configura PuTTy como se muestra a continuación:

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-windows-uart-set.png" alt="Configuración del terminal UART de Windows para reComputer J401"/></div>

- **Paso 2:** Instala PuTTy en Jetson, abre la terminal (ALT+Ctrl+T) y escribe el siguiente comando.

```
sudo apt install putty
```

- **Paso 3:** Usa PuTTy en Windows para enviar 'hola linux' a Jetson y usa PuTTy en Jetson para enviar 'hola windows' a Windows.

:::note
Asegúrate de que la velocidad en baudios esté configurada en 115200.
:::

El resultado es el siguiente:

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-uart-result.gif" alt="Resultado de comunicación UART en reComputer J401"/></div>

### I2C

I2C significa circuito interintegrado. Es un protocolo de comunicación serie ampliamente utilizado que permite la comunicación entre varios circuitos integrados de un sistema. I2C utiliza dos líneas bidireccionales: una para datos (SDA) y otra para reloj (SCL). Los dispositivos conectados a un bus I2C pueden actuar como maestro o esclavo, lo que permite que varios dispositivos se comuniquen entre sí. I2C es popular por su sencillez, flexibilidad y capacidad para conectar diversos dispositivos, como sensores, chips de memoria y otros periféricos en sistemas embebidos y dispositivos electrónicos.

#### Descripción general de la conexión

La interfaz I2C utiliza los pines indicados a continuación, o puedes usar otra interfaz I2C en J401:

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>Pin del conector</th>
      <th>Nombre del pin del módulo</th>
      <th>Pin del módulo</th>
      <th>Nombre del pin del SoC</th>
      <th>Uso predeterminado</th>
      <th>Función alternativa</th>
    </tr>
  </thead>
    <tr>
      <td>2</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>Alimentación principal de 5,0 V</td>
      <td>-</td>
    </tr>
    <tr>
      <td>3</td>
      <td>I2C1_SDA</td>
      <td>191</td>
      <td>DP_AUX_CH3_N</td>
      <td>Datos de I2C #1</td>
      <td>-</td>
    </tr>
    <tr>
      <td>5</td>
      <td>I2C1_SCL</td>
      <td>189</td>
      <td>DP_AUX_CH3_P</td>
      <td>Reloj de I2C #1</td>
      <td>-</td>
    </tr>
    <tr>
      <td>6</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>Tierra</td>
      <td>-</td>
    </tr>
    </table>
</div>

Conecta J401 al [acelerómetro digital Grove de 3 ejes](https://www.seeedstudio.com/Grove-3-Axis-Digital-Accelerometer-1-5g.html) mediante I2C como se muestra a continuación:

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>J401</th>
      <th>Uso</th>
      <th>Acelerómetro digital Grove de 3 ejes</th>
      <th>Uso</th>
    </tr>
  </thead>
    <tr>
      <td>2</td>
      <td>Alimentación de 5 V</td>
      <td>Vcc</td>
      <td>-</td>
    </tr>
    <tr>
      <td>3</td>
      <td>I2C1_SDA</td>
      <td>SDA</td>
      <td>I2C_SDA</td>
    </tr>
    <tr>
      <td>5</td>
      <td>I2C1_SCL</td>
      <td>SCL</td>
      <td>I2C_SCL</td>
    </tr>
        <tr>
      <td>6</td>
      <td>Tierra</td>
      <td>GND</td>
      <td>Tierra</td>
    </tr>
</table>
</div>

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-I2C-connect.gif" alt="Configuración de conexión I2C para reComputer J401"/></div>

#### Prueba

Abre la terminal (ALT+Ctrl+T) y escribe el siguiente comando:

```
i2cdetect -y -r 7
```

:::note
Tu canal puede ser diferente del mío en el comando: ```i2cdetect -y -r x```.
:::

Verás el siguiente resultado: antes de conectar el dispositivo I2C, no se detectó ningún dispositivo I2C en el canal 7, pero después se detectó un dispositivo I2C con la dirección 0x19:

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-I2C-test.png" alt="Salida del comando de prueba I2C para reComputer J401"/></div>

:::info
Si deseas utilizar pines de E/S de propósito general para el control lógico, consulta [esta wiki](/es/reComputer_Jetson_GPIO).
:::


## CAN

La serie reComputer J401 proporciona una interfaz CAN cuya señal sale directamente del SOM a niveles TTL/CMOS; se trata de una señal diferencial no estándar que requiere un transceptor CAN externo para conectarse a un bus CAN estándar. Admite formatos de trama CAN FD, que permiten una mayor longitud de datos y velocidades de transmisión más altas, lo que la hace adecuada para la automatización industrial, la robótica, la creación de prototipos de automoción y otras aplicaciones que requieren una comunicación fiable en tiempo real.


#### Descripción general de la conexión

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/can.jpg" alt="Descripción general de la conexión de la interfaz CAN para reComputer J401"/></div>


#### Uso

**Paso 1.** Configura y abre can0:

```bash
sudo ip link set can0 down
sudo ip link set can0 type can bitrate 500000
sudo ip link set can0 up
```

**Paso 2.** Prueba de comunicación. Abre una terminal para recibir señales.
```bash
candump can0
```
**Paso 3.** Abre otra terminal para enviar la señal.
```bash
cansend can0 123#abcdabcd
```

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/can.png" alt="Uso o prueba de la interfaz CAN en reComputer J401"/></div>

#### CAN FD

**Paso 1.** Configura y abre can0:
```bash
# Install can-utils Tools 
sudo apt update && sudo apt install can-utils -y

# Enable CAN0 interface (FD mode, 5Mbps data segment rate) 
sudo ip link set can0 up type can bitrate 500000 dbitrate 2000000 fd on
```

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/can_fd1.png" alt="Habilitación de CAN0 en modo FD con tasa de segmento de datos de 5Mbps"/></div>

**Paso 2.** Abre otra terminal para enviar la señal.
```bash
cansend can0 123#1122334455667788
```

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/can_fd2.png" alt="Verificación del modo FD de CAN0 con tasa de segmento de datos de 5Mbps"/></div>

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diferentes tipos de soporte y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
