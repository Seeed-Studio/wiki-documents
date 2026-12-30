---
description: Esta wiki ofrece una introducción completa a las características de hardware y al uso de las interfaces de la placa portadora Jetson Mini J501. Diseñada para aplicaciones de IA en el borde y robótica, incluye especificaciones detalladas, módulos compatibles, instrucciones de configuración y guías prácticas para usar interfaces como M.2, Ethernet, USB, CAN, UART, DI/DO, I2S y la expansión de cámaras GMSL2.
title: Hardware, flasheo de JetPack e interfaces de Jetson Mini J501
tags:
  - Placa portadora Mini J501
  - Flasheo de JetPack
  - Robótica
  - Uso de interfaces
  - Interfaces
  - Hardware
image: https://files.seeedstudio.com/wiki/recomputer-j501-mini/2-100020039-reComputer-Mini-J501---Carrier-Board-for-Jetson-AGX-Orin.jpg
slug: /recomputer_j501_mini_getting_started
sku: 100020039
last_update:
  date: 07/09/2026
  author: Dayu
createdAt: '2025-11-25'
updatedAt: '2026-09-27'
url: https://wiki.seeedstudio.com/es/recomputer_j501_mini_getting_started/
---
# Hardware y primeros pasos con la placa portadora Mini J501

La Mini J501 es una placa portadora compacta y de alto rendimiento para IA en el borde, compatible con los módulos NVIDIA Jetson AGX Orin (32 GB/64 GB). Ofrece hasta 275 TOPS de rendimiento de IA en modo MAXN y amplias opciones de conectividad, incluidos dos puertos Gigabit Ethernet, ranuras M.2 para módulos 5G y Wi-Fi/Bluetooth, 2 puertos USB 3.2, CAN, GMSL2 mediante una expansión opcional, I2C y UART. Con JetPack 6.2.1 y Linux BSP preinstalados, permite implementar rápidamente aplicaciones de IA en el borde.

La Mini J501 también se puede utilizar en aplicaciones de robótica. Gracias a su compatibilidad con frameworks como NVIDIA Isaac ROS, Hugging Face, PyTorch y ROS 2/1, puede conectar la toma de decisiones basada en modelos con el control físico de robots, incluida la planificación de movimientos, la fusión de sensores y la percepción multicámara.

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/2-100020039-reComputer-Mini-J501---Carrier-Board-for-Jetson-AGX-Orin.jpg" alt="Descripción general de la placa portadora reComputer Mini J501 para Jetson AGX Orin"/>
</div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Mini-J501-Carrier-Board-with-GMSL-Bundle-for-Jetson-AGX-Orintm.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱</font></span></strong>
    </a>
</div>

## Descripción general de la placa portadora reComputer Jetson Mini J501

| **Vista superior** |
|:---------:|
| ![fig1](https://files.seeedstudio.com/wiki/recomputer-j501-mini/top.png) |
| **Vista lateral** |
| ![fig2](https://files.seeedstudio.com/wiki/recomputer-j501-mini/side.png) |
| **Vista inferior** |
| ![fig3](https://files.seeedstudio.com/wiki/recomputer-j501-mini/bottom.png) |

## 📝 Lista de componentes

- Placa portadora Mini J501 x 1
- Placa de expansión de alimentación y JST x 1
- Cable XT30 a CC x 1
- Cable USB de tipo A a tipo C x 1
- Disipador de calor para la placa de expansión x 1
- Separador (M3*30) x 5
- Tuerca hexagonal M3 x 5
- Tornillo (CM2.5*L.4) para el módulo Jetson y M.2 Key M x3
- Tornillo (CM2*3.0) para M.2 Key E x1
- Separador (M2*2.0) para M.2 Key B x1
- Tornillo (CM3*4.0) para M.2 Key B x1
- Manual de usuario x 1

:::note
1.Diseña una solución robusta de disipación de calor de acuerdo con la guía de diseño térmico cuando se utilice una fuente de alimentación de alta tensión y se opere a temperaturas elevadas.
2.Instala un disipador de calor en el módulo para mejorar el rendimiento.
3.Durante el funcionamiento con una entrada de alta tensión y una carga elevada, no toques el disipador de calor para evitar quemaduras.
4.Recomendación del adaptador de alimentación para la validación: utiliza el adaptador de alimentación recomendado en el sitio web oficial de Seeed.

- Adaptador de alimentación de 19 V/4,74 A con conector cilíndrico 5525
- Asegúrate de que se cumplan los requisitos de consumo máximo de energía.
2.Compatibilidad del cable de alimentación de CA
- Compra cables de alimentación de CA con conector de trébol específicos para tu región.
3.Compatibilidad de accesorios
- Utiliza únicamente accesorios recomendados oficialmente (por ejemplo, módulos inalámbricos, cámaras y periféricos) para obtener un rendimiento y una compatibilidad óptimos.

:::

## 🔍 Especificaciones

### Especificaciones de la placa portadora

<table border="1" cellPadding="8" cellSpacing="0">
  <thead>
    <tr>
      <th>Categoría</th>
      <th>Elemento</th>
      <th>Detalles</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th rowSpan="1">Almacenamiento</th>
      <td>M.2 KEY M PCIe</td>
      <td>1x M.2 KEY M PCIe (SSD M.2 NVMe 2280)</td>
    </tr>
    <tr>
      <th rowSpan="2">Redes</th>
      <td>M.2 KEY E</td>
      <td>1x M.2 Key E para módulo WiFi/Bluetooth</td>
    </tr>
    <tr>
      <td>Ethernet</td>
      <td>1x RJ45 10GbE && 1x RJ45 1GbE</td>
    </tr>
    <tr>
      <th rowSpan="13">E/S</th>
      <td>USB</td>
      <td>2x USB 3.2 tipo A (10 Gbps);<br />1x USB 2.0 tipo C (depuración);<br />1x USB 3.0 tipo C (recuperación/depuración)</td>
    </tr>
    <tr>
      <td>Cámara</td>
      <td>2x conectores GMSL2 Mini-Fakra 4 en 1 (opcionales);</td>
    </tr>
    <tr>
      <td>CAN</td>
      <td>2x conectores CAN JST de 4 pines (GH 1.25);</td>
    </tr>
    <tr>
      <td>DI/DO</td>
      <td>1x conector DI JST de 6 pines (GH 1.25);<br />1x conector DO JST de 5 pines (GH 1.25);</td>
    </tr>
      <tr>
      <td>I2S</td>
      <td>1x conector I2S JST de 6 pines (GH 1.25)</td>
    </tr>
    <tr>
      <td>RS485</td>
      <td>1x conector RS-485 JST de 4 pines (GH 1.25)</td>
    </tr>
    <tr>
      <td>UART</td>
      <td>1x conector UART JST de 6 pines (multiplexado con DO)</td>
    </tr>
    <tr>
      <td>Pantalla</td>
      <td>1x HDMI 2.1</td>
    </tr>
    <tr>
      <td>Ventilador</td>
      <td>1x conector de ventilador de 4 pines (12 V PWM)</td>
    </tr>
    <tr>
      <td>Puerto de expansión</td>
      <td>2x conectores de expansión de cámara (para placa GMSL2)</td>
    </tr>
    <tr>
      <td>RTC</td>
      <td>1x RTC de 2 pines;</td>
    </tr>
    <tr>
      <td>LED</td>
      <td>1x LED PWR, verde;<br />1x LED SSD, verde;<br />1x LED USR, RGB</td>
    </tr>
    <tr>
      <td>Botón</td>
      <td>1x botón de recuperación;<br />1x botón de reinicio</td>
    </tr>
    <tr>
      <th rowSpan="1">Alimentación</th>
      <td colSpan="2">19-48 V XT30 (incluye cable XT30 a conector de CC 5525)</td>
    </tr>
    <tr>
      <th rowSpan="1">Versión de Jetpack</th>
      <td colSpan="2">Jetpack 6.2.1</td>
    </tr>
    <tr>
      <th rowSpan="3">Características mecánicas</th>
      <td>Dimensiones (ancho x profundidad x alto)</td>
      <td>110 mm x 110 mm x 38 mm</td>
    </tr>
    <tr>
      <td>Peso</td>
      <td>200 g</td>
    </tr>
    <tr>
      <td>Instalación</td>
      <td>Escritorio, montaje en pared</td>
    </tr>
    <tr>
      <th rowSpan="1">Temperatura de funcionamiento</th>
      <td colSpan="2">-20 ℃~60 ℃ (modo de 25 W);<br />-20 ℃~55 ℃ (modo MAXN);<br />(con un disipador de calor compatible con ventilador)</td>
    </tr>
    <tr>
      <th rowSpan="1">Garantía</th>
      <td colSpan="2">2 años</td>
    </tr>
    <tr>
      <th rowSpan="1">Certificación</th>
      <td colSpan="2">RoHS, REACH, CE, FCC, UKCA, KC</td>
    </tr>
  </tbody>
</table>

## 📦 Flashear el sistema operativo JetPack

### Módulos compatibles

- [Módulo NVIDIA® Jetson AGX Orin™ de 64 GB](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Orin-Module-64GB-p-5957.html)
- [Módulo NVIDIA® Jetson AGX Orin™ de 32 GB](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Orin-Module-32GB-p-5956.html)

### Requisitos previos

- PC anfitrión con Ubuntu
- Placa portadora Mini J501
- Módulo NVIDIA® Jetson AGX Orin
- Ventilador activo para módulo Nano/NX
- SSD interno NVMe M.2 2280
- Cable USB tipo C para transmisión de datos

:::info

Recomendamos utilizar equipos anfitriones físicos con Ubuntu en lugar de máquinas virtuales.
Consulta la siguiente tabla para preparar el equipo anfitrión.

<table style={{textAlign: 'center'}}>
  <tbody>
    <tr>
        <td  rowspan="2"> Versión de JetPack </td>
        <td class="dbon" colspan="4"> Versión de Ubuntu (equipo anfitrión) </td>
    </tr>
    <tr>
        <td > 18.04 </td>
        <td > 20.04 </td>
        <td > 22.04 </td>
        <td > 24.04 </td>
    </tr>
    <tr>
        <td >JetPack 6.x</td>
        <td > </td>
        <td > ✅ </td>
        <td > ✅ </td>
        <td > </td>
    </tr>
    <tr>
        <td >JetPack 7.2</td>
        <td > </td>
        <td > ✅ </td>
        <td > ✅ </td>
        <td > ✅ </td>
    </tr>
  </tbody>
</table>

<p><strong>Nota:</strong> Para JetPack 7.2, Ubuntu 24.04 solo es compatible con el flasheo y la instalación de componentes en el dispositivo de destino. Utiliza Ubuntu 20.04 o 22.04 si necesitas componentes de desarrollo en el equipo anfitrión.</p>

:::

### Preparar la imagen de Jetpack

Debemos descargar en nuestro PC con Ubuntu la imagen del sistema correspondiente al módulo Jetson que estamos utilizando:

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>Versión de Jetpack</th>
      <th>Módulo Jetson</th>
      <th> GMSL </th>
      <th>Enlace de descarga 1</th>
      <th>SHA256</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowSpan={2}>7.2</td>
      <td> AGX Orin 64GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQBTfK_OM_cXTprx9CJvpzjLATc_KYF8KOz3UWaS6NDewaM">Descargar</a></td>
      <td><code style={{overflowWrap: 'anywhere'}}>6ff6f6150382c0989bb5b3d0d0eb04e991baf01a840588f537795a13ad5bb99b</code></td>
    </tr>
    <tr>
      <td>AGX Orin 32GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQBEAer-QKz0RL-69rOS52hEAXG8A8WVmcr-1AQI8zcVu3o">Descargar</a></td>
      <td><code style={{overflowWrap: 'anywhere'}}>519766313e0d4bd17c885427063b74ea8ff0858720eedad4ceb972ecdf6a8e0b</code></td>
    </tr>
    <tr>
      <td rowSpan={2}>6.2.1</td>
      <td> AGX Orin 64GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQAUQ4ithrVMQLSE274ftNcLAdScXb2OFE8LXfabvKzaGS8">Descargar</a></td>
      <td>53859b314aba332c417c7295d9f6b6711bc7d8c4352dad55aa917af80757330c</td>
    </tr>
    <tr>
      <td>AGX Orin 32GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQBvVrfoK43HRL2Y3PDLtz8wAUzka-auuvvWTx0J4QCrtwc">Descargar</a></td>
      <td>16408ec8d3b8b0e01eb7edd81b0367357f7dddfdee09388da4c74591d31f917a</td>
    </tr>
  </tbody>
</table>
</div>

:::danger
Los archivos de imagen de JetPack son grandes y su descarga puede tardar unos 60 minutos. Espera a que se complete la descarga.
:::

:::info
Para verificar la integridad del firmware descargado, puedes comparar el valor hash SHA256.

En un equipo anfitrión con Ubuntu, abre la terminal y ejecuta el comando `sha256sum <File>` para obtener el valor hash SHA256 del archivo descargado. Si el hash resultante coincide con el hash SHA256 proporcionado en la wiki, se confirma que el firmware descargado está completo e intacto.
:::

⚙️ **Todos los archivos `.dts` y el resto del código fuente de las placas portadoras Jetson de SEEED se pueden descargar desde** [Linux_for_Tegra](https://github.com/Seeed-Studio/Linux_for_Tegra)


### Entrar en el modo de recuperación forzada

:::info
Antes de continuar con los pasos de instalación, debemos asegurarnos de que la placa esté en modo de recuperación forzada.
:::

<details>

<summary> Paso a paso </summary>

**Paso 1.** Mantén pulsado el botón **REC**.

<div align="center">
  <img width="{600}" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/reset.png" alt="Ubicación del botón de reinicio en Mini J501 para el modo de recuperación forzada" />
</div>

**Paso 2.** Enciende la placa portadora conectando el cable de alimentación y, a continuación, suelta el botón **REC**.

**Paso 3.** Conecta la placa al PC anfitrión con Ubuntu mediante un cable USB tipo C de transmisión de datos.

<div align="center">
  <img width="{600}" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/flash-port.png" alt="Puerto USB-C de flasheo/recuperación en Mini J501" />
</div>

**Paso 4.** En el PC anfitrión con Linux, abre una ventana de terminal e introduce el comando `lsusb`. Si el resultado contiene una de las siguientes salidas, según el SoM Jetson que utilices, la placa está en modo de recuperación forzada.

- Para AGX Orin 32GB: **0955:7223 NVidia Corp**
- Para AGX Orin 64GB: **0955:7023 NVidia Corp**

La siguiente imagen corresponde a AGX Orin 32GB: 

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J501/lsusb.png" alt="salida de lsusb que muestra el dispositivo de recuperación NVIDIA"/>
</div>

</details>

### Flashear Jetson

**Paso 1:** Extrae el archivo de imagen descargado:

```bash
cd <path-to-image>
sudo tar xpf mfi_xxxx.tar.gz
# For JetPack 7.2 example: sudo tar xpf mfi_recomputer-mini-agx-orin-j501x-32g-7.2.0-39.2.0-2026-06-25.tar.gz
# For JetPack 6.2.1 example: sudo tar xpf mfi_recomputer-mini-agx-orin-32g-j501-6.2.1-36.4.4-2026-02-11.tar.gz
```

**Paso 2:** Ejecuta el siguiente comando para flashear el sistema JetPack en el SSD NVMe:

```bash
cd mfi_xxxx
# For example: cd mfi_recomputer-mini-agx-orin-32g-j501-6.2.1-36.4.4-2026-02-11
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --massflash 1 --network usb0  --showlogs
```

Verás la siguiente salida si el proceso de flasheo se completa correctamente

<div align="center"><img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-J4012/4.png" alt="Captura de pantalla de terminal que muestra el comando cd para el directorio de flasheo de J501"/></div>

:::note
El comando de flasheo puede tardar entre 2 y 10 minutos.
:::

**Paso 3:** Conecta el Mini J501 a una pantalla mediante el adaptador de PD a HDMI, o conéctalo directamente a una pantalla compatible con entrada PD mediante el cable PD, y completa la configuración inicial:

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J401/jetpack6_configuration.png" alt="Pantalla de configuración de JetPack 6 para Mini J501"/>
</div>

:::info
Completa la **configuración del sistema** según tus necesidades.
:::

## 🔌 Uso de las interfaces

Las siguientes secciones presentan las distintas interfaces de la placa Mini J501 y cómo utilizarlas.

## M.2 Key M

M.2 Key M está diseñado para SSD NVMe de alta velocidad y proporciona una transferencia de datos ultrarrápida para aplicaciones de robótica.

### Los SSD compatibles son los siguientes

- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 128 GB](https://www.seeedstudio.com/M-2-2280-SSD-128GB-p-5332.html)
- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 256 GB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-256GB-p-5333.html)
- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 512 GB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-512GB-p-5334.html)
- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 1 TB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-1TB-p-5767.html)
- [SSD interno NVMe M.2 PCle Gen3x4 2280 de 2 TB](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-1TB-p-5767.html)

### Conexión de hardware

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/nvme-real.png" alt="Conector M.2 NVMe de Mini J501 con SSD instalado"/>
</div>

### Instrucciones de uso

Antes de probar la velocidad de lectura y escritura del SSD, debes introducir lo siguiente en la terminal de Jetson:

```bash
sudo apt update
sudo apt install smartmontools
sudo smartctl -i /dev/nvme0n1
```
<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/nvme-t.png" alt="Salida de terminal que enumera el dispositivo NVMe en Mini J501"/>
</div>


Crea un archivo de script para probar la velocidad de lectura y escritura del SSD:


```bash
#You need to create a blank test file first
cat <<'EOF' | sudo tee test_nvme.sh >/dev/null
#!/usr/bin/env bash
set -e

sudo dd if=/dev/zero of=test bs=1000M count=1 conv=fdatasync
sleep 1
sudo sh -c "sync && echo 3 > /proc/sys/vm/drop_caches"
sleep 1
sudo dd if=test of=/dev/null bs=1000M count=1
sudo rm -rf test
EOF
```

Ejecuta el script para probar la velocidad de lectura y escritura del SSD:
```bash
sudo chmod +x test_nvme.sh
./test_nvme
```

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/nvme-t2.png" alt="Comandos de terminal para el uso de almacenamiento NVMe en Mini J501"/>
</div>



## M.2 Key E

La interfaz M.2 Key E es un conector M.2 estándar que se utiliza principalmente para conectar módulos inalámbricos, como Wi-Fi y Bluetooth, y ampliar las capacidades de comunicación inalámbrica.

### Conexión de hardware

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/KEY-E.png" alt="Conector M.2 Key E en la placa carrier Mini J501"/>
</div>

### Instrucciones de uso

Para probar el rendimiento de Wi-Fi, utiliza el siguiente comando (sustituye la dirección IP por la de tu servidor de pruebas):

```bash
iperf3 -c 192.168.6.191
```

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/wifi_speed.png" alt="Resultados de la prueba de velocidad WiFi en Mini J501"/>
</div>

La funcionalidad Bluetooth está disponible a través de la ranura M.2 Key E.

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/bluetooth.png" alt="Salida de escaneo o emparejamiento Bluetooth en Mini J501"/>
</div>

## Ethernet

La placa portadora Mini J501 cuenta con un puerto Ethernet RJ45 de 1 Gbps y otro de 10 Gbps para conectividad de red por cable de alta velocidad.

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/ethernet-real.png" alt="Puerto Ethernet de Mini J501 conectado a la red"/>
</div>

Para probar la velocidad del puerto Ethernet, utiliza `iperf3` de la siguiente manera:

```bash
iperf3 -c <server_ip> -B <bind_ip>
```

:::info
`<server_ip>` es la dirección IP del servidor iperf3. El cliente se conectará a este servidor para realizar una prueba de ancho de banda.
`<bind_ip>` vincula la dirección IP local especificada como origen del tráfico de prueba.
:::

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/ethernet-speed.png" alt="Resultados de la prueba de velocidad Ethernet en Mini J501"/>
</div>

## LED

El Mini J501 tiene dos LED que se pueden controlar. A continuación se muestra cómo controlar los LED para que sean de color **verde**, **rojo** o **azul**.

<!-- <div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/led.jpg" alt="Indicador LED en la placa carrier Mini J501"/>
</div> -->

### Instrucciones de uso

Los comandos de referencia para controlar los LED son los siguientes:

```bash
#change to red
echo 1 | sudo tee /sys/class/leds/on-board:red/brightness
echo 0 | sudo tee /sys/class/leds/on-board:red/brightness
#change to green
echo 1 | sudo tee /sys/class/leds/on-board:green/brightness
echo 0 | sudo tee /sys/class/leds/on-board:green/brightness

#change to blue
echo 1 | sudo tee /sys/class/leds/on-board:blue/brightness
echo 0 | sudo tee /sys/class/leds/on-board:blue/brightness

```

El resultado del control de los LED se muestra en la siguiente figura:

<div align="center">
  <img width="300" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/led-rg.jpg" alt="Estados de LED rojo y verde en Mini J501"/>
  <img width="300" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/led-gg.jpg" alt="estados del LED verde en Mini J501"/>
  <img width="300" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/led-bg.jpg" alt="indicador LED azul y verde en Mini J501"/>
</div>

## USB

La placa portadora Mini J501 está equipada con varios puertos USB, incluidos 2 puertos USB 3.2 tipo A (10 Gbps), un puerto USB 3.0 tipo C y un puerto USB 2.0 tipo C para el modo dispositivo y la depuración, lo que ofrece diversas opciones de conectividad.

### Prueba de velocidad USB-A

Crea un script para probar la velocidad del dispositivo USB:

```bash
sudo vim test_usb
```

Pega el siguiente contenido:

```bash
cat <<'EOF' | sudo tee test_usb.sh >/dev/null
#!/bin/bash
sudo dd if=/dev/zero of=/dev/$1 bs=1000M count=2 conv=fdatasync
sleep 1
sudo sh -c "sync && echo 3 > /proc/sys/vm/drop_caches"
sleep 1
sudo dd if=/dev/$1 of=/dev/null bs=1000M count=2
EOF
```

Haz que el script sea ejecutable y realiza la prueba: 

```bash
sudo chmod +x test_usb
./test_usb
```
<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/usba-test.png" alt="Salida de la prueba de velocidad USB-A en Mini J501"/>
</div>



### Puerto USB 2.0 tipo C

Mediante este puerto serie y el cable de datos USB-C, puedes supervisar la información de depuración de entrada y salida en el PC.

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/debug-port-real.png" alt="Puerto de depuración USB 2.0 Type-C de Mini J501"/>
</div>


En tu PC (no en Jetson), instala una herramienta de inicio de sesión por puerto serie e inicia sesión en `/dev/ttyUSB0` (también podría ser `ttyUSB1`, 2):

```bash
sudo apt update
sudo apt install screen
screen /dev/ttyUSB0 115200
```

A continuación, puedes controlar la terminal de Jetson a través del puerto serie desde otro equipo anfitrión con Linux, como se muestra a continuación:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/login-usb.png" alt="Indicación de inicio de sesión de la consola serie USB para Mini J501"/>
</div>


## Ventilador

El reComputer Jetson Mini J501 está equipado con:

- 1 conector de ventilador de 4 pines (12 V PWM): compatible con ventiladores PWM estándar de 12 V, también permite un control preciso de la velocidad, lo que lo hace ideal para requisitos de refrigeración de alto rendimiento.

### Conexión de hardware

El Mini J501 proporciona un conector estándar de 4 pines para el ventilador.

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/fan0.png" alt="Conector FAN0 en la placa portadora Mini J501"/>
</div>

El esquema de la hoja de datos del **ventilador** se muestra a continuación:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/fan1.png" alt="Conector FAN1 en la placa portadora Mini J501"/>
</div>

Las definiciones de los pines de **J1** son las siguientes:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/fan2.png" alt="Conector FAN2 en la placa portadora Mini J501"/>
</div>

:::note
Para obtener más información, consulta [aquí](https://docs.nvidia.com/jetson/archives/r35.4.1/DeveloperGuide/text/SD/PlatformPowerAndPerformance/JetsonOrinNanoSeriesJetsonOrinNxSeriesAndJetsonAgxOrinSeries.html?highlight=fan#fan-profile-control).
:::

### Instrucciones de uso

**Crea un script para establecer la velocidad del ventilador:**

```bash
cat test_fanSpeedSet
```

Pega el siguiente contenido:

```bash
#!/bin/bash
sudo systemctl stop nvfancontrol
sleep 2
echo "000000" | sudo -S chmod 777 /sys/devices/platform/pwm-fan/hwmon/hwmon1/pwm1
echo $1 > /sys/devices/platform/pwm-fan/hwmon/hwmon1/pwm1
```


Además, podemos establecer manualmente la velocidad del ventilador mediante la herramienta `jtop`.


## CAN

CAN (red de área de controladores) es un estándar robusto de bus para vehículos que permite que los microcontroladores y dispositivos se comuniquen entre sí sin un ordenador anfitrión.  

El Mini J501 proporciona dos interfaces CAN integradas en conectores JST de 4 pines (GH1.25). Además, ambas interfaces CAN **son compatibles con CAN-FD**; CAN0 y CAN1 se muestran a continuación:

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/can-real.png" alt="Conector CAN de Mini J501 y pines de cableado"/>
</div>

Las asignaciones de pines de **CAN0** y **CAN1** son similares, y el diagrama de la interfaz se muestra a continuación:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/can-jst.png" alt="Conector CAN JST en Mini J501"/>
</div>

**CAN0** corresponde a **J6**, y las asignaciones de pines son las siguientes:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/can0-ds.png" alt="Salida de configuración o estado de la interfaz CAN0"/>
</div>

**CAN1** corresponde a **J7**, y las asignaciones de pines son las siguientes:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/can1-ds.png" alt="Salida de configuración o estado de la interfaz CAN1"/>
</div>

### Comunicación CAN
En esta sección se conectan CAN0 y CAN1 en el Jetson para demostrar cómo enviar y recibir datos entre CAN0 y CAN1 en `Classic CAN mode` y `CAN-FD mode`.

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/CAN-connect.png" alt="Conexión de cableado CAN entre dos dispositivos para Mini J501"/>
</div>

Las resistencias de terminación de CAN0 y CAN1 se pueden controlar mediante dos pines: PAA.04, ubicado en la línea 4 de gpiochip1, y PAA.07, ubicado en la línea 7 de gpiochip1.  

El control de las resistencias de terminación sigue estas reglas:  
```
When `PAA.04 = 1`, the 120 Ω termination resistor of CAN0 is **disconnected**;  
when `PAA.04 = 0`, the 120 Ω termination resistor of CAN0 is **connected**.

When `PAA.07 = 1`, the 120 Ω termination resistor of CAN1 is **disconnected**;  
when `PAA.07 = 0`, the 120 Ω termination resistor of CAN1 is **connected**.
```

Introduce el siguiente comando para ver los pines de gpiochip 1:
```bash
gpioinfo gpiochip1
```

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/gpiochip1-can.png" alt="salida del comando de configuración CAN de gpiochip1 en Mini J501"/>
</div>


Consulta los siguientes comandos para establecer `PAA.04` y `PAA.07` en 0:
```bash
sudo gpioset --mode=wait gpiochip1 4=0
sudo gpioset --mode=wait gpiochip1 7=0
```

Consulta los siguientes comandos para establecer `PAA.04` y `PAA.07` en 1:
```bash
sudo gpioset --mode=wait gpiochip1 4=1
sudo gpioset --mode=wait gpiochip1 7=1
```



#### Modo CAN clásico

Crea `test_can.sh` para probar la transmisión y recepción de datos entre **CAN0** y **CAN1** en modo estándar:

```bash
touch test_can.sh
chmod +x test_can.sh
sudo ./tets_can.sh
```
El código del script `test_can.sh` es el siguiente:

<details>
<summary> test_can.sh </summary>

```sh
#!/bin/bash

echo "000000" | sudo -S ip link set can0 down
echo "000000" | sudo -S ip link set can1 down

# set buffer size
echo "000000" | sudo -S sysctl -w net.core.rmem_max=524288
echo "000000" | sudo -S sysctl -w net.core.wmem_max=524288
echo "000000" | sudo -S sysctl -w net.core.rmem_default=524288
echo "000000" | sudo -S sysctl -w net.core.wmem_default=524288

 #set to 2M bps
echo "000000" | sudo -S ip link set can0 type can bitrate 2000000
echo "000000" | sudo -S ip link set can0 up

echo "000000" | sudo -S ip link set can1 type can bitrate 2000000
echo "000000" | sudo -S ip link set can1 up

sleep 2

#Enable 5s to test
sudo pkill -f gpioset
gpioset --mode=time --sec=200000 gpiochip1 7=0 &
GPIO1_PID=$!
gpioset --mode=time --sec=200000 gpiochip1 4=0 &
GPIO2_PID=$!

cangen can1 &
candump can0
```

</details>

Se completará la transmisión y recepción de datos entre **CAN0** y **CAN1**:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/can_normal.jpg" alt="Ajuste del tamaño de búfer del modo normal CAN de Mini J501"/>
</div>


#### Modo CAN-FD

En la [hoja de datos](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_robotics_J401_datasheet.pdf), puedes encontrar el diagrama de cableado de la interfaz **CAN0/CAN1**, como se muestra a continuación:


<!-- <div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/can1_datasheet.png" alt="Pinout de la hoja de datos CAN1 de Mini J501 para el modo CAN-FD"/>
</div> -->

<!-- Aquí te mostraremos cómo realizar la comunicación de datos mediante la interfaz CAN1, utilizando el [adaptador analizador USB a CAN](https://www.seeedstudio.com/USB-CAN-Analyzer-p-2888.html). -->

Crea `test_canfd.sh` para probar la transmisión y recepción de datos entre CAN0 y CAN1 en modo CAN-FD:

```bash
touch test_canfd.sh
chmod +x test_can.sh
sudo ./tets_can.sh
```
El código del script `test_canfdfd.sh` es el siguiente:

<details>
<summary> test_canfd.sh </summary>

```sh
#!/bin/bash

# configure CAN FD mode
#CAN bus rate set to 500 kbps, data rate set to 5 Mbps.
echo "000000" | sudo -S ip link set can0 down
echo "000000" | sudo -S sudo ip link set can0 type can bitrate 500000 dbitrate 5000000 berr-reporting on fd on restart-ms 100
echo "000000" | sudo -S ip link set can0 up

echo "000000" | sudo -S ip link set can1 down
echo "000000" | sudo -S sudo ip link set can1 type can bitrate 500000 dbitrate 5000000 berr-reporting on fd on restart-ms 100
echo "000000" | sudo -S ip link set can1 up


# config buffer size
echo "000000" | sudo -S sysctl -w net.core.rmem_max=524288
echo "000000" | sudo -S sysctl -w net.core.wmem_max=524288
echo "000000" | sudo -S sysctl -w net.core.rmem_default=524288
echo "000000" | sudo -S sysctl -w net.core.wmem_default=524288


# check CAN FD status
echo "CAN0 status:"
ip -details link show can0

echo "CAN1 status:"
ip -details link show can1

#Enable 5s to test
sudo pkill -f gpioset
gpioset --mode=time --sec=200000 gpiochip1 7=0 &
GPIO1_PID=$!
gpioset --mode=time --sec=200000 gpiochip1 4=0 &
GPIO2_PID=$!

candump can0 &
cangen can1 -f

```

</details>

Se completará la transmisión y recepción de datos entre CAN0 y CAN1:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/can-fd.jpg" alt="Salida de comprobación de estado CAN FD de Mini J501"/>
</div>


## GPI && GPO

### GPI

El Mini J501 proporciona un conector JST estándar de 6 pines para GPI.

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPI-real.png" alt="Conexión de hardware real GPI de Mini J501"/>
</div>

El esquema de **GPI** de la hoja de datos se muestra a continuación:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPI-jst.png" alt="Cableado del conector JST GPI de Mini J501"/>
</div>

Las asignaciones de pines de **J12** son las siguientes:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPI-ds.png" alt="Asignación de pines de la hoja de datos GPI de Mini J501"/>
</div>


Habilita de **GPI 1** a **GPI 4** para leer el estado de las entradas:
```bash
sudo gpioset --mode=wait 0 131=0
```


Para leer las entradas de **GPI 1** a **GPI 4**, consulta los siguientes comandos:
```bash
sudo gpioget 0 96  #read the input of GPI 1
sudo gpioget 0 104 #read the input of GPI 2
sudo gpioget 0 86  #read the input of GPI 3
sudo gpioget 0 83  #read the input of GPI 4
```

Cuando se lee un nivel alto, se devuelve 1; cuando se lee un nivel bajo, se devuelve 0.

### GPO

El Mini J501 proporciona un conector JST estándar de 6 pines para GPO.

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPO-real.png" alt="Conexión de hardware real GPO de Mini J501"/>
</div>


El esquema de **GPO** de la hoja de datos se muestra a continuación:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPO-jst.png" alt="Cableado del conector JST GPO de Mini J501"/>
</div>

Las asignaciones de pines de **J14** son las siguientes:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPO-ds.png" alt="Asignación de pines de la hoja de datos GPO de Mini J501"/>
</div>

Habilita de **GPO 1** a **GPO 4** para controlar el estado de las salidas:
```bash
sudo gpioset --mode=wait 0 79=1
```


Para configurar las salidas de **GPO 1** a **GPO 4**, consulta los siguientes comandos:

```bash
sudo gpioset --mode=wait 0 110=1  #set output of GPO 1 to high voltag
sudo gpioset --mode=wait 0 112=1  #set output of GPO 2 to high voltag
sudo gpioset --mode=wait 0 111=1  #set output of GPO 3 to high voltag
sudo gpioset --mode=wait 0 113=1  #set output of GPO 4 to high voltag


sudo gpioset --mode=wait 0 110=1  #set output of GPO 1 to low voltag
sudo gpioset --mode=wait 0 112=1  #set output of GPO 2 to low voltag
sudo gpioset --mode=wait 0 111=1  #set output of GPO 3 to low voltag
sudo gpioset --mode=wait 0 113=1  #set output of GPO 4 to low voltag
```


## UART

El Mini J501 proporciona un conector JST estándar de 6 pines para la comunicación serie UART.
UART y GPO utilizan la misma interfaz JST. Esta interfaz funciona como GPO de forma predeterminada. **Si necesitas cambiar a la función UART, debes apuntar a un nuevo árbol de dispositivos y reiniciar el dispositivo para que el cambio surta efecto.**


Para la comunicación **UART**, sigue el siguiente esquema de cableado. Aquí utilizamos la herramienta USB a TTL como ejemplo.

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/uart-real.png" alt="Conexión de hardware real UART de Mini J501"/>
</div>

El esquema de **UART** de la hoja de datos se muestra a continuación:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPO-jst.png" alt="Cableado del conector JST UART de Mini J501"/>
</div>

Las asignaciones de pines de **J14** son las siguientes:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPO-ds.png" alt="Asignación de pines de la hoja de datos UART de Mini J501"/>
</div>



:::warning
UART y GPO comparten la misma interfaz física. De forma predeterminada, esta interfaz funciona como GPO. Si necesitas cambiar a UART, consulta el contenido de esta sección.
:::

Para cada módulo, debes descargar el archivo de árbol de dispositivos correspondiente.

Enlace de descarga del archivo `.dtb` para AGX Orin 32G:  
[https://files.seeedstudio.com/wiki/recomputer-j501-mini/tegra234-j501x-0000%2Bp3701-0004-recomputer-mini.dtb](https://files.seeedstudio.com/wiki/recomputer-j501-mini/tegra234-j501x-0000%2Bp3701-0004-recomputer-mini.dtb)  

Enlace de descarga del archivo `.dtb` para AGX Orin 64G:  
[https://files.seeedstudio.com/wiki/recomputer-j501-mini/tegra234-j501x-0000%2Bp3701-0005-recomputer-mini.dtb](https://files.seeedstudio.com/wiki/recomputer-j501-mini/tegra234-j501x-0000%2Bp3701-0005-recomputer-mini.dtb)  

Copia el árbol de dispositivos en la ruta especificada:
```bash
# AGX Orin 32G
sudo cp tegra234-j501x-0000%2Bp3701-0004-recomputer-mini.dtb /boot/

# AGX Orin 64G
sudo cp tegra234-j501x-0000%2Bp3701-0005-recomputer-mini.dtb /boot/
```

Haz una copia de seguridad de `/boot/extlinux/extlinux.conf` y modifícalo añadiendo una línea que apunte al nuevo archivo `.dtb`:

```bash
sudo cp /boot/extlinux/extlinux.conf /boot/extlinux/extlinux.conf.bak
sudo vim /boot/extlinux/extlinux.conf
```

Según el nombre del archivo del árbol de dispositivos que estés utilizando, añade una línea `FDT=/your_path` en `extlinux.conf`. Tomando AGX Orin 32G como ejemplo:

```python
LABEL primary
      MENU LABEL primary kernel
      LINUX /boot/Image
      INITRD /boot/initrd
      FDT=/boot/tegra234-j501x-0000+p3701-0004-recomputer-mini.dtb
```
<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/uart-edit.png" alt="Edición de la configuración UART para AGX Orin 64G"/>
</div>


El conector JST de 6 pines **UART** está asignado a `/dev/ttyTHS1` en el Jetson. Puedes usar `minicom` para ver la transmisión y recepción de datos del puerto serie:

```bash
sudo apt install minicom
sudo minicom -D /dev/ttyTHS1
```


## RS485

La interfaz RS485 proporciona un canal de comunicación diferencial robusto y resistente al ruido, utilizado habitualmente en entornos industriales. Admite comunicación serie multipunto a larga distancia y es ideal para conectar sensores, controladores de motores, PLC y otros dispositivos industriales. 

### Conexión de hardware

El Mini J501 dispone de un conector JST de 4 pines (GH 1.25) para RS485.

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/485-real.png" alt="Conexión de hardware real RS-485 de Mini J501"/>
</div>

A continuación se muestra el esquema de la hoja de datos de **RS485**:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/485-jst.png" alt="Cableado del conector JST RS-485 de Mini J501"/>
</div>

Las definiciones de los pines de **J8** son las siguientes:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/485-ds.png" alt="Asignación de pines de la hoja de datos RS-485 de Mini J501"/>
</div>



### Instrucciones de uso
Consulta los siguientes comandos para habilitar la interfaz **RS485**:

```bash
sudo gpioset --mode=wait 1 9=0  # Enable 120R resistance

sudo gpioset --mode=wait 0 126=0 # Enable RS485
```


La interfaz **RS485** está asignada a `/dev/ttyTHS4` en el Jetson. Puedes usar `cutecom` para probar la transmisión y recepción de datos serie con un PC:

```bash
sudo apt install cutecom
sudo cutecom
```

Selecciona `/dev/ttyTHS4`, configura tanto el Jetson como el PC a una velocidad de 9600 baudios y conéctalos mediante un módulo RS485 a USB.
La transmisión y recepción de datos serie se muestra en la siguiente figura:

<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '5px' }}>
  <img src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/485_jetson.png" alt="Jetson side" height={200} />
  <img src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/485_PC.png" alt="PC side" height={200} />
</div>

## I2S

La interfaz I2S proporciona un bus de comunicación de audio digital diseñado para transmitir datos de audio estéreo entre dispositivos. El Mini J501 admite señalización I2S estándar, lo que permite la entrada y salida de audio de alta calidad y baja latencia para aplicaciones como la interacción por voz, la localización de sonido y el procesamiento de audio en tiempo real.

### Conexión de hardware
El Mini J501 dispone de un conector JST de 5 pines (GH 1.25) para **I2S**.

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/I2S-real.png" alt="Conexión de hardware real I2S de Mini J501"/>
</div>


A continuación se muestra el esquema de la hoja de datos de **I2S**:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/i2s-jst.png" alt="Cableado del conector JST I2S de Mini J501"/>
</div>


Las definiciones de los pines de **J9** son las siguientes:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/i2s-ds.png" alt="Asignación de pines de la hoja de datos I2S de Mini J501"/>
</div>


### Instrucciones de uso

Para habilitar **I2S**, debes configurarlo en `jetson-io.py`. Ejecuta lo siguiente en la terminal:

```bash
sudo python /opt/nvidia/jetson-io/jetson-io.py
```

A continuación, sigue los cuatro pasos siguientes para habilitar la interfaz I2S:

- paso 1: Selecciona la opción **Jetson 40-pin header**  
- paso 2: Selecciona **Configure header pins manually**  
- paso 3: Selecciona `i2s2`; tras seleccionarlo, aparecerá marcado con `[*]`  
- paso 4: Guarda la configuración y reinicia el Jetson  

<div style={{ 
  display: 'grid', 
  gridTemplateColumns: '1fr 1fr', 
  gap: '10px', 
  justifyContent: 'center', 
  alignItems: 'center' 
}}>

  <!-- Step 1 -->
  <div style={{ position: 'relative' }}>
    <div style={{
      position: 'absolute',
      top: '5px',
      left: '5px',
      padding: '2px 6px',
      background: 'rgba(0,0,0,0.6)',
      color: 'white',
      borderRadius: '4px',
      fontSize: '12px'
    }}>Paso 1</div>
    <img src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/1-i2s.png" 
         alt="Step 1" 
         height={300} 
         style={{ width: '100%', objectFit: 'contain' }}
    />
  </div>

  <!-- Step 3 -->
  <div style={{ position: 'relative' }}>
    <div style={{
      position: 'absolute',
      top: '5px',
      left: '5px',
      padding: '2px 6px',
      background: 'rgba(0,0,0,0.6)',
      color: 'white',
      borderRadius: '4px',
      fontSize: '12px'
    }}>Paso 3</div>
    <img src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/3-i2s.png" 
         alt="Step 3" 
         height={300} 
         style={{ width: '100%', objectFit: 'contain' }}
    />
  </div>

  <!-- Step 2 -->
  <div style={{ position: 'relative' }}>
    <div style={{
      position: 'absolute',
      top: '5px',
      left: '5px',
      padding: '2px 6px',
      background: 'rgba(0,0,0,0.6)',
      color: 'white',
      borderRadius: '4px',
      fontSize: '12px'
    }}>Paso 2</div>
    <img src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/2-i2s.png" 
         alt="Step 2" 
         height={500} 
         style={{ width: '100%', objectFit: 'contain' }}
    />
  </div>

  <!-- Step 4 -->
  <div style={{ position: 'relative' }}>
    <div style={{
      position: 'absolute',
      top: '5px',
      left: '5px',
      padding: '2px 6px',
      background: 'rgba(0,0,0,0.6)',
      color: 'white',
      borderRadius: '4px',
      fontSize: '12px'
    }}>Paso 4</div>
    <img src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/4-i2s.png" 
         alt="Step 4" 
         height={460} 
         style={{ width: '100%', objectFit: 'contain' }}
    />
  </div>

</div>


Después de habilitar **I2S**, esta sección muestra cómo usar I2S para controlar un altavoz de dos canales. Primero, introduce lo siguiente en la terminal:

```bash
amixer -c APE cset name="I2S2 Mux" "ADMAIF1" # Speaker
```

Si estás usando un micrófono:
```bash
amixer -c APE cset name="ADMAIF2 Mux" "I2S2" # Microphone
```

Consulta el siguiente comando para controlar el altavoz; debes cambiar `-c` por el número de canales del altavoz que estés usando:

```bash
speaker-test -t sine -f 440 -c 2
```

Puedes ver la salida en la terminal cuando el altavoz funciona con normalidad, como se muestra en la siguiente figura.

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/i2s-speaker.png" alt="Uso de la conexión de altavoz I2S de Mini J501"/>
</div>

## RTC


El Mini J501 dispone de un conector estándar de 2 pines para **RTC** (3 V).

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/rtc0.png" alt="Captura de pantalla de la salida del comando RTC0 de Mini J501"/>
</div>

A continuación se muestra el esquema de la hoja de datos de **RTC**:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/rtc1.png" alt="Captura de pantalla de la salida del comando RTC1 de Mini J501"/>
</div>

Las definiciones de los pines de **J15** son las siguientes:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/rtc2.png" alt="Captura de pantalla de la salida del comando RTC2 de Mini J501"/>
</div>



Después de conectar la batería externa, puedes comprobar en la terminal el estado de funcionamiento de `rtc0` (RTC principal, correspondiente a la batería integrada):

```bash
cat /sys/class/rtc/rtc0/power/runtime_status
```


## Puerto de expansión - GMSL

La placa portadora Mini J501 cuenta con un conector de expansión de cámara para una placa de expansión GMSL. Puede conectar y utilizar cuatro cámaras GMSL simultáneamente.

### Conexión de hardware

Estas son las ranuras de conexión de la placa de expansión de cámaras GMSL de la placa portadora Mini J501 (debes preparar una placa de expansión de antemano):

<div align="center">
  <img width="450" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/gmsl-real1.png" alt="Conexión de hardware real GMSL de Mini J501 1"/>
  <img width="450" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/gmsl-real2.png" alt="Conexión de hardware real GMSL de Mini J501 2"/>
</div>

Los siguientes son los modelos de cámaras GMSL que ya son compatibles:

- [SG3S-ISX031C-GMSL2F](https://www.seeedstudio.com/SG3S-ISX031C-GMSL2F-p-6245.html)
- SG2-AR0233C-5200-G2A
- SG2-IMX390C-5200-G2A
- SG8S-AR0820C-5300-G2A

### Instrucciones de uso

:::note
Antes de habilitar la funcionalidad GMSL, asegúrate de haber instalado una versión de JetPack con el controlador de la placa de expansión GMSL.
:::

### Configurar el archivo IO de Jetson

```bash
sudo /opt/nvidia/jetson-io/jetson-io.py
```

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/io_p1.png" alt="Página 1 del archivo de configuración Jetson IO de Mini J501"/>
</div>

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/io_p2.png" alt="Página 2 del archivo de configuración Jetson IO de Mini J501"/>
</div>

:::note
Hay tres archivos de superposición en total: Seeed GMSL 1X4 3G, Seeed GMSL 1X4 6G, Seeed GMSL 1X4 y Orbbec Gemini 335Lg. Estos corresponden respectivamente a la cámara 3G de SG3S, la cámara 6G de SG2 y SG8S, y la cámara de Orbbec. Como se muestra en la figura 3, configura el archivo IO según el modelo de tu cámara.
:::

**Paso 2.** Instala las herramientas de configuración de la interfaz de vídeo.

```bash
sudo apt update
sudo apt install v4l-utils
```

<!-- ### Use the camera of Gemini 335Lg

```bash
#Download the Orbbec Gemini 335Lg visualization tool
wget https://github.com/orbbec/OrbbecSDK_v2/releases/download/v2.4.8/OrbbecViewer_v2.4.8_202507031357_a1355db_linux_aarch64.zip
#unzip and run the UI tool
unzip OrbbecViewer_v2.4.8_202507031357_a1355db_linux_aarch64.zip
cd OrbbecViewer_v2.4.8_202507031357_a1355db_linux_aarch64
./OrbbecViewer
```

La primera vez que lo enciendas, es posible que debas actualizar el firmware.
<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/update.png" alt="Captura de pantalla de la actualización del archivo Jetson IO de Mini J501"/>
</div>

Al abrir el flujo de datos, puedes ver el vídeo de la cámara.
<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/g_camera.png" alt="Configuración de Jetson IO de la cámara GMSL de Mini J501"/>
</div> -->

### Usar las cámaras de SGxxx Serie

**Paso 1.** Configura el formato de canal para el serializador y el deserializador. El número de interfaz de la figura corresponde al número del serializador/deserializador.

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/gmsl-Interface.png" alt="Interfaz GMSL de Mini J501 para cámaras SGxxx"/>
</div>

```bash
  media-ctl -d /dev/media0 --set-v4l2 '"ser_0_ch_0":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_0":0[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"ser_1_ch_1":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_1":0[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"ser_2_ch_2":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_2":0[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"ser_3_ch_3":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_3":0[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"ser_4_ch_0":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_1_ch_0":0[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"ser_5_ch_1":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_1_ch_1":0[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"ser_6_ch_2":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_1_ch_2":0[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"ser_7_ch_3":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_1_ch_3":0[fmt:YUYV8_1X16/1920x1536]'

```

:::note
`ser_0_ch_0` es el primer canal del decodificador, `des_ch_0` es el serializador de la primera cámara y lo mismo se aplica a los demás. Si la cámara conectada tiene una resolución diferente, la configuración se basará en el formato real de la cámara.
Debemos configurar el formato de canal para el serializador y el deserializador cada vez que se reinicie el dispositivo.
:::

**Paso 2.** Configura la resolución de la cámara.

:::info
Aquí mostramos cómo configurar cámaras de diferentes modelos y resoluciones.
:::

```bash
v4l2-ctl -V --set-fmt-video=width=1920,height=1080 -c sensor_mode=1  -d /dev/video0
v4l2-ctl -V --set-fmt-video=width=1920,height=1080 -c sensor_mode=1  -d /dev/video1
v4l2-ctl -V --set-fmt-video=width=1920,height=1536 -c sensor_mode=0  -d /dev/video2
v4l2-ctl -V --set-fmt-video=width=3840,height=2160 -c sensor_mode=2  -d /dev/video3 
```

:::note
A `--set-fmt-video` le sigue la resolución seleccionada según la cámara conectada. El modo del sensor también se elige en consecuencia. Actualmente, hay tres opciones de modo del sensor, cada una correspondiente a una resolución diferente.

- sensor_mode=0 -------> YUYV8_1X16/1920x1536
- sensor_mode=1 -------> YUYV8_1X16/1920x1080
- sensor_mode=2 -------> YUYV8_1X16/3840x2160

:::

**Paso 3.** Inicia la cámara.

```bash
gst-launch-1.0 v4l2src device=/dev/video0 ! \
'video/x-raw,width=1920,height=1080,framerate=30/1,format=UYVY' ! \
videoconvert ! autovideosink -ev

gst-launch-1.0 v4l2src device=/dev/video1 ! \
'video/x-raw,width=1920,height=1080,framerate=30/1,format=UYVY' ! \
videoconvert ! autovideosink -ev

gst-launch-1.0 v4l2src device=/dev/video2 ! \
'video/x-raw,width=1920,height=1536,framerate=30/1,format=UYVY' ! \
videoconvert ! autovideosink -ev

gst-launch-1.0 v4l2src device=/dev/video3 ! \
'video/x-raw,width=3840,height=2160,framerate=30/1,format=UYVY' ! \
videoconvert ! autovideosink -ev
```

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/camera1.png" alt="Uso de la interfaz de cámara de la serie SGxxx que muestra la conexión y configuración de camera1"/>
</div>

## Pantalla

El Mini J501 está equipado con una salida HDMI para pantallas de alta resolución.

## Recursos

- [Esquema de la placa portadora reComputer Mini J501](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_mini_J501_datasheet.pdf)

<!-- - [Hoja de datos de la placa portadora reComputer Mini J501]() -->

- [Código fuente de L4T de Seeed](https://github.com/Seeed-Studio/Linux_for_Tegra)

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
