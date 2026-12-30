---
description: Esta wiki ofrece una introducción completa a las características de hardware y al uso de las interfaces de la placa portadora reComputer Jetson Robotics J501. Incluye especificaciones detalladas, módulos compatibles, instrucciones de configuración y guías prácticas para utilizar diversas interfaces, como dos ranuras M.2 Key M, Ethernet 10GbE + 4x 1GbE, USB 3.0, cuatro interfaces CAN (2 nativas + 2 SPI a CAN), UART, DI/DO, I2S y expansión para cámaras GMSL2, lo que ayuda a los usuarios a iniciarse rápidamente en el desarrollo de robótica en la plataforma J501.
title: Hardware e introducción de reComputer Robotics J501 Jetson
tags:
  - reComputer Robotics J501
  - Flasheo de JetPack
  - Robótica
  - Uso de interfaces
  - Interfaces
  - Hardware
image: https://files.seeedstudio.com/wiki/recomputer_robotic_j501/hardware_overview.png.jpg
slug: /ai_robotics_recomputer_j501_robotics_getting_started
sku: 100090853,100076722,100060802,100032662
last_update:
  date: 12/09/2025
  author: Lorraine
createdAt: '2026-01-12'
updatedAt: '2026-09-22'
url: https://wiki.seeedstudio.com/es/ai_robotics_recomputer_j501_robotics_getting_started/
---

# Hardware de Robotics J501 y primeros pasos

La reComputer Robotics J501 es una placa portadora de IA en el borde de alto rendimiento diseñada para aplicaciones avanzadas de robótica e industriales. Compatible con los módulos NVIDIA Jetson AGX Orin (32 GB/64 GB) en modo MAXN, ofrece hasta 275 TOPS de rendimiento de IA.

Equipada con amplias opciones de conectividad, incluidos 1 puerto Ethernet 10GbE y 4 puertos Ethernet 1GbE, dos ranuras M.2 Key M para SSD NVMe, ranuras M.2 para módulos 5G y Wi-Fi/BT, varios puertos USB 3.0, cuatro interfaces CAN (2 nativas + 2 SPI a CAN), expansión para cámaras GMSL2 y completas opciones de E/S que incluyen DI/DO, I2S, UART y RS485, funciona como un potente cerebro robótico para la fusión compleja de múltiples sensores y el procesamiento de IA en tiempo real.

Con JetPack 6.2.1 y Linux BSP preinstalados, garantiza una implementación sin complicaciones. Compatible con frameworks como NVIDIA Isaac ROS, Hugging Face, PyTorch y ROS 2/1, la J501 conecta la toma de decisiones basada en modelos de lenguaje de gran tamaño con el control físico de robots, acelerando el desarrollo de robots autónomos mediante interfaces listas para usar y frameworks de IA optimizados.

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/hardware_overview.png.jpg" alt="Descripción general del hardware de Robotics J501 con placa principal e interfaces"/>
</div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Robotics-J5012-with-GMSL-extension-board-p-6682.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱</font></span></strong>
    </a>
</div>

## Características principales  

- **IA de alto rendimiento**: Hasta 275 TOPS con módulos Jetson AGX Orin de 32/64 GB, GPU Ampere y motores DLA
- **Amplia conectividad**: Dos M.2 Key M (NVMe); Key E (WiFi/BT) + Key B (5G); 1x 10GbE + 4x 1GbE; 3x USB 3.0; 2x USB-C
- **Cuatro interfaces CAN-FD**: 2 interfaces nativas + 2 SPI a CAN con aislamiento eléctrico
- **Visión GMSL2**: Una interfaz GMSL2 (1x) para conexión de cámaras de alta velocidad
- **Diseño industrial**: Entrada de 19-48 V CC; funcionamiento de -10 a 60 °C; interfaces aisladas; JetPack 6.2.1 preinstalado
- **Preparado para robótica**: Compatible con ROS 2/1 e Isaac ROS; DI/DO, I2S, UART, RS485; optimizado para AMR y automatización

## Especificaciones

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <tbody>
    <tr>
      <th colSpan={3} style={{ fontSize: '24px', fontWeight: 'bold' }}>Sistema en módulo Jetson AGX Orin</th>
    </tr>
    <tr>
      <th style={{width: '25%'}}>Especificaciones</th>
      <th style={{width: '37.5%'}}>reComputer Robotics J5011</th>
      <th style={{width: '37.5%'}}>reComputer Robotics J5012</th>
    </tr>
    <tr>
      <td>Módulo</td>
      <td>NVIDIA Jetson AGX Orin 32 GB</td>
      <td>NVIDIA Jetson AGX Orin 64 GB</td>
    </tr>
    <tr>
      <td>Rendimiento de IA</td>
      <td>200 TOPS</td>
      <td>275 TOPS</td>
    </tr>
    <tr>
      <td>GPU</td>
      <td>NVIDIA Ampere de 1792 núcleos a 930 MHz</td>
      <td>NVIDIA Ampere de 2048 núcleos a 1,3 GHz</td>
    </tr>
    <tr>
      <td>CPU</td>
      <td>Arm Cortex-A78AE de 8 núcleos a 2,0 GHz</td>
      <td>Arm Cortex-A78AE de 12 núcleos a 2,2 GHz</td>
    </tr>
    <tr>
      <td>Memoria</td>
      <td>32 GB LPDDR5 de 256 bits a 204,8 GB/s</td>
      <td>64 GB LPDDR5 de 256 bits a 204,8 GB/s</td>
    </tr>
    <tr>
      <td>Codificador de vídeo</td>
      <td>1x 4K60 / 3x 4K30 / 6x 1080p60 / 12x 1080p30 (H.265)</td>
      <td>2x 4K60 / 6x 4K30 / 8x 1080p60 / 16x 1080p30 (H.265)</td>
    </tr>
    <tr>
      <td>Decodificador de vídeo</td>
      <td>1x 8K30 / 2x 4K60 / 4x 4K30 / 9x 1080p60 / 18x 1080p30 (H.265)</td>
      <td>1x 8K30 / 3x 4K60 / 7x 4K30 / 11x 1080p60 / 22x 1080p30 (H.265)</td>
    </tr>
    <tr>
      <td>Cámara CSI</td>
      <td colSpan={2}>Hasta 6 cámaras (16 mediante canales virtuales)<br/>16 carriles MIPI CSI-2<br/>D-PHY 2.1 (hasta 40 Gbps) / C-PHY 2.0 (hasta 164 Gbps)</td>
    </tr>
    <tr>
      <td>Características mecánicas</td>
      <td colSpan={2}>100 mm x 87 mm<br/>Conector Molex Mirror Mezz de 699 pines<br/>Placa de transferencia térmica integrada</td>
    </tr>
    <tr>
      <th colSpan={3} style={{ fontSize: '24px', fontWeight: 'bold' }}>Placa portadora</th>
    </tr>
    <tr>
      <th>Almacenamiento</th>
      <td colSpan={2}>2x M.2 Key-M (SSD NVMe 2280)<br/>1x M.2 Key-B (para módulos 4G/5G)</td>
    </tr>
    <tr>
      <th>Conectividad de red</th>
      <td colSpan={2}>1x M.2 Key-E (WiFi/BT)<br/>1x RJ45 10GbE + 4x RJ45 1GbE</td>
    </tr>
    <tr>
      <th>USB</th>
      <td colSpan={2}>3x USB 3.0 tipo A<br/>1x USB 3.0 tipo C (recuperación)<br/>1x USB 2.0 tipo C (depuración UART)</td>
    </tr>
    <tr>
      <th>DI/DO/CAN</th>
      <td colSpan={2}>1x bloque de terminales 2x10P de 3,81 mm - 4x DI a 12 V + 4x DO a 40 V + 4x CAN (compatible con CAN-FD, aislado eléctricamente)</td>
    </tr>
    <tr>
      <th>GMSL</th>
      <td colSpan={2}>2x conectores Mini-Fakra (para 8 cámaras GMSL2) (opcional)</td>
    </tr>
    <tr>
      <th>Serie</th>
      <td colSpan={2}>2x DB9 (RS232/422/485)</td>
    </tr>
    <tr>
      <th>Pantalla</th>
      <td colSpan={2}>1x HDMI 2.1</td>
    </tr>
    <tr>
      <th>Ventilador</th>
      <td colSpan={2}>1×12 V (2,54 mm), 1×5 V (JST de 1,25 mm)</td>
    </tr>
    <tr>
      <th>Botón</th>
      <td colSpan={2}>1x recuperación + 1x reinicio</td>
    </tr>
    <tr>
      <th>LED</th>
      <td colSpan={2}>3x LED (alimentación, SSD y LED de usuario)</td>
    </tr>
    <tr>
      <th>RTC</th>
      <td colSpan={2}>1x portapilas CR1220, 1x conector RTC de 2 pines</td>
    </tr>
    <tr>
      <th>Entrada de alimentación</th>
      <td colSpan={2}>19-48 V CC mediante bloque de terminales de 5,08 mm (adaptador de corriente no incluido)</td>
    </tr>
    <tr>
      <th>Consumo de energía</th>
      <td colSpan={2}>Módulo Jetson AGX Orin: hasta 60 W (modo MAXN)<br/>Pico total del sistema: 75 W (incluidos los periféricos)</td>
    </tr>
    <tr>
      <th>Software</th>
      <td colSpan={2}>Jetpack 6.2.1</td>
    </tr>
    <tr>
      <th>Características mecánicas</th>
      <td colSpan={2}>
        Dimensiones: 210 mm x 180 mm x 87 mm (con soportes)<br/>
        Peso: 200 g<br/>
        Montaje: escritorio / pared / carril DIN (soporte DIN incluido en los accesorios)<br/>
        Temperatura de funcionamiento: -10 ℃~60 ℃ (25 W) / -10 ℃~55 ℃ (MAXN)
      </td>
    </tr>
    <tr>
      <th>Garantía</th>
      <td colSpan={2}>2 años</td>
    </tr>
    <tr>
      <th>Certificación</th>
      <td colSpan={2}>RoHS, REACH, CE, FCC, UKCA, KC</td>
    </tr>
  </tbody>
</table>
</div>

**Especificaciones de la placa de expansión GMSL (opcional)**

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <tbody>
    <tr>
      <th>Deserializador</th>
      <td>MAX96712</td>
    </tr>
    <tr>
      <th>Interfaz GMSL</th>
      <td>2x conectores macho Robotics-Fakra</td>
    </tr>
    <tr>
      <th>Entrada GMSL</th>
      <td>Hasta 8 cámaras GMSL2</td>
    </tr>
    <tr>
      <th>Método de conexión</th>
      <td>Cable GMSL2 Fakra de 1 a 4, macho a macho</td>
    </tr>
    <tr>
      <th>Característica de la interfaz POC</th>
      <td>Admite la transmisión simultánea de alimentación y datos</td>
    </tr>
  </tbody>
</table>
</div>

## Descripción general del hardware

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/hw_overview_1.png" alt="Vista frontal de la descripción general del hardware de Robotics J501 con conectores"/>
</div>

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/hw_overview_2.png" alt="Vista posterior de la descripción general del hardware de Robotics J501 con puertos"/>
</div>

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/hw_overview_3.png" alt="Vista lateral de la descripción general del hardware de Robotics J501 con refrigeración"/>
</div>

## 📦 Flashear el sistema operativo JetPack

### Módulos compatibles

- [Módulo NVIDIA® Jetson AGX Orin™ de 64 GB](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Orin-Module-64GB-p-5957.html)
- [Módulo NVIDIA® Jetson AGX Orin™ de 32 GB](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Orin-Module-32GB-p-5956.html)

### Requisitos previos

- PC anfitrión con Ubuntu
- reComputer Robotics J501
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

Aquí debemos descargar en nuestro PC con Ubuntu la imagen del sistema correspondiente al módulo Jetson que estamos utilizando:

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
      <td> AGX Orin 64 GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQA9N1xTmC0GQa150Xb3g_sHAf_jKB4BNG8zIqqLkaQzO9g">Descargar</a></td>
      <td><code style={{overflowWrap: 'anywhere'}}>70d986c9d8a553c03a9179c75d3c1e7a4123f63dd2c4170088afc4036b8cae94</code></td>
    </tr>
    <tr>
      <td>AGX Orin 32 GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQCmyse95YrNRY2xFlcE8oNvAeuU6bg7_zZrmk8IRrHw-6M">Descargar</a></td>
      <td><code style={{overflowWrap: 'anywhere'}}>70d986c9d8a553c03a9179c75d3c1e7a4123f63dd2c4170088afc4036b8cae94</code></td>
    </tr>
    <tr>
      <td rowSpan={2}>6.2.1</td>
      <td> AGX Orin 64 GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQCiNRM83_Q1Qq2lodZbxxz7AQb046lJeZh4aTUo20T6ks4">Descargar</a></td>
      <td>46167c63566fa07d9882be338becd44<br />7021c8fc0a73da18d0291c414cf5c6f4a</td>
    </tr>
    <tr>
      <td>AGX Orin 32GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQAWnjh2iWzeRI1rKN5Bb_HxAX3P3GxPMHSb-60VmCPCgx4?e=a5yyXH">Descargar</a></td>
      <td>e868fd8c7ad05d3acc8c9808f42e1835<br/>28f11df14f48cb6ae16464adb4f23d1f </td>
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

⚙️ **Todos los archivos `.dts` y demás código fuente de las placas portadoras Jetson de SEEED se pueden descargar desde** [Linux_for_Tegra](https://github.com/Seeed-Studio/Linux_for_Tegra)

### Entrar en el modo de recuperación forzada

:::info
Antes de continuar con los pasos de instalación, debemos asegurarnos de que la placa esté en modo de recuperación forzada.
:::

<details>

<summary> Paso a paso </summary>

**Paso 1.** Conecta un cable USB tipo C de transmisión de datos entre el puerto USB2.0 DEVICE y el PC anfitrión con Ubuntu.

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/flash_1.png" alt="Dispositivo conectado en modo de recuperación forzada mediante USB-C para el flasheo" />
</div>

**Paso 2.** Introduce una punta en el orificio RECOVERY para pulsar el botón de recuperación y mantenlo pulsado.

**Paso 3.** Conecta la fuente de alimentación.

**Paso 4.** Suelta el botón de recuperación.

**Paso 5.** En el PC anfitrión con Linux, abre una ventana de terminal e introduce el comando `lsusb`. Si el resultado contiene una de las siguientes salidas, según el SoM Jetson que utilices, la placa está en modo de recuperación forzada.

- Para AGX Orin 32GB: **0955:7223 NVidia Corp**
- Para AGX Orin 64GB: **0955:7023 NVidia Corp**

La siguiente imagen corresponde a AGX Orin 32GB:

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J501/lsusb.png" alt="salida de lsusb que enumera el dispositivo de recuperación NVIDIA en force mode"/>
</div>

</details>

### Flashear Jetson

**Paso 1:** Extrae el archivo de imagen descargado:

```bash
cd <path-to-image>
sudo tar xpf mfi_xxxx.tar.gz
# For JetPack 7.2 example: sudo tar xpf mfi_recomputer-robo-agx-orin-32g-j501-7.2.0-39.2.0-2026-06-26.tar.gz
# For JetPack 6.2.1 example: sudo tar xpf mfi_recomputer-robo-agx-orin-32g-j501-6.2.1-36.4.4-2026-02-11.tar.gz
```

**Paso 2:** Ejecuta el siguiente comando para flashear el sistema JetPack en el SSD NVMe:

```bash
cd mfi_xxxx
# For example: cd mfi_recomputer-robo-agx-orin-j501x
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --massflash 1 --network usb0  --showlogs
```

Si el proceso de flasheo se realiza correctamente, verás la siguiente salida

<div align="center"><img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-J4012/4.png" alt="Indicador de terminal después de cambiar a mfi_recomputer-robo-agx-orin-j501x"/></div>

:::note
El comando de flasheo puede tardar entre 2 y 10 minutos.
:::

**Paso 3:** Conecta el Robotics J501 a una pantalla compatible con entrada HDMI mediante el adaptador de PD a HDMI, o directamente a una pantalla compatible con entrada PD mediante el cable PD, y completa la configuración inicial:

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J401/jetpack6_configuration.png" alt="Pantalla de configuración de JetPack 6 para el flasheo de Robotics J501"/>
</div>

:::info
Completa la **configuración del sistema** según tus necesidades.
:::

## 🔌 Uso de las interfaces

A continuación se presentan las distintas interfaces de la placa Robotics J501 y cómo utilizarlas.

## M.2 Key M

El J501 incluye dos ranuras M.2 Key M compatibles con SSD NVMe PCIe Gen4x4 para ampliar el almacenamiento de alta velocidad.

### Los SSD compatibles son los siguientes

- [SSD interno de 128GB NVMe M.2 PCle Gen3x4 2280](https://www.seeedstudio.com/M-2-2280-SSD-128GB-p-5332.html)
- [SSD interno de 256GB NVMe M.2 PCle Gen3x4 2280](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-256GB-p-5333.html)
- [SSD interno de 512GB NVMe M.2 PCle Gen3x4 2280](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-512GB-p-5334.html)
- [SSD interno de 1TB NVMe M.2 PCle Gen3x4 2280](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-1TB-p-5767.html)
- [SSD interno de 2TB NVMe M.2 PCle Gen3x4 2280](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-2TB-p-5768.html)

### Conexión de hardware

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_m_1.png" alt="Conector M.2 Key M en la placa Robotics J501"/>
</div>

### Instrucciones de uso

Abre la terminal en el dispositivo Jetson e introduce el siguiente comando para probar la velocidad de lectura y escritura del SSD.

**Paso 1.** Crea un directorio y un archivo de prueba:

```bash
mkdir ssd
touch ~/ssd/test
```

**Paso 2.** Prueba el rendimiento de escritura:

```bash
dd if=/dev/zero of=/home/$USER/ssd/test bs=1024M count=5 conv=fdatasync
```

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_m2.png" alt="Módulo M.2 Key M instalado en la ranura de Robotics J501"/>
</div>

**Paso 3.** Comprueba la información del SSD:

```bash
nvme list
```

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/nvme-t2.png" alt="Unidad NVMe instalada en la ranura M.2 de Robotics J501"/>
</div>

:::danger
Ejecuta el comando sudo rm /home/$USER/ssd/test para eliminar los archivos de caché una vez finalizada la prueba.
:::

## M.2 Key E (WiFi/BT)

La ranura M.2 Key E admite módulos Wi-Fi 6 y Bluetooth 5.x para conectividad inalámbrica.


### Conexión de hardware

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_e_1.png" alt="Conector M.2 Key E para módulo inalámbrico en Robotics J501"/>
</div>

:::tip

**Nota: Antes de utilizar la interfaz, debes retirar los tornillos de la carcasa e instalar el módulo correspondiente como se muestra en la siguiente figura.**
<div align="center">
  <img width="400" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/open-board.png" alt="Chasis abierto que muestra la ranura interna M.2 Key E de Robotics J501"/>
</div>
:::

### Instrucciones de uso

**Prueba de rendimiento:**
Para probar el rendimiento de Wi-Fi, utiliza el siguiente comando (sustituye la dirección IP por la de tu servidor de pruebas):

```bash
# On server: iperf3 -s
# On client:
iperf3 -c 192.168.7.157
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_e_2.png" alt="Módulo inalámbrico M.2 Key E instalado en Robotics J501"/>
</div>

La funcionalidad Bluetooth está disponible a través de la ranura M.2 Key E.
**Prueba de Bluetooth:**
<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_e_3.png" alt="Conexiones de antena M.2 Key E en Robotics J501"/>
</div>

## M.2 Key B (módulo 4G/5G)

La ranura M.2 Key B admite módulos de telefonía móvil 4G/5G con soporte para tarjeta Nano SIM.

### Conexión de hardware

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/keyb-keye.png" alt="Diseño de la placa que destaca las ranuras M.2 Key B y Key E"/>
</div>

:::tip

**Nota: Antes de utilizar la interfaz, debes retirar los tornillos de la carcasa e instalar el módulo correspondiente como se muestra en la siguiente figura.**
<div align="center">
  <img width="400" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/open-board.png" alt="Chasis abierto de Robotics J501 que muestra las ranuras M.2 y la refrigeración"/>
</div>
:::

### Instrucciones de uso

**Paso 1.** Comprueba el reconocimiento del hardware

```bash
lsusb 
```

Este comando muestra una lista de todos los dispositivos USB conectados al sistema, junto con su fabricante (ID), tipo y otra información. Por ejemplo, la salida podría mostrar un dispositivo Quectel Wireless Solutions Co., Ltd. EM12-G, lo que indica que el módulo 5G está presente.

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_b_1.png" alt="Módulo M.2 Key B alineado con la ranura de Robotics J501"/>
</div>

**Paso 2.** Confirma la carga del controlador
Es fundamental asegurarse de que el controlador option, necesario para el módulo 5G, esté cargado. Podemos utilizar el comando lsmod para comprobarlo.

```bash
lsmod | grep option 
```

Si el controlador option se ha cargado correctamente, la salida mostrará información relevante sobre él.

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_b_2.png" alt="Módulo M.2 Key B asentado en la ranura de Robotics J501"/>
</div>

**Paso 3.** Configura ModemManager
ModemManager es una herramienta para gestionar dispositivos módem y debe instalarse y reiniciarse.

```bash
sudo apt install modemmanager 
sudo systemctl restart ModemManager 
```

El comando apt install se utiliza para instalar el paquete ModemManager, mientras que systemctl restart reinicia el servicio ModemManager para garantizar que la nueva configuración surta efecto.

**Paso 4.** Verifica la identificación del módulo
Podemos utilizar el comando mmcli -L para comprobar si ModemManager identifica correctamente el módulo 5G.

```bash
mmcli -L 
```

Si se reconoce el módulo 5G, se mostrará una salida similar a /org/freedesktop/ModemManager1/Modem/0, que indica la ruta al dispositivo módem detectado.
<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_b_3.png" alt="Módulo M.2 Key B fijado con tornillo en Robotics J501"/>
</div>

**Paso 5.** Configura el APN
El APN (nombre del punto de acceso) es fundamental para conectar un dispositivo móvil a la red. Utilizaremos el comando nmcli para crear un perfil de conexión. Tomando China Mobile como ejemplo, podemos crear un archivo de configuración con los siguientes comandos:

```bash
sudo nmcli con add type gsm ifname "*" apn "CMNET" ipv4.method  auto 
```

Este comando añade una nueva conexión de tipo GSM (sistema global para las comunicaciones móviles), especifica "CMNET" como APN y utiliza la configuración automática de IPv4.

**Paso 6.** Activa la conexión
Después de crear el perfil de conexión, debemos activar la conexión.

```bash
sudo nmcli con up "gsm" 
```

Este comando activa la conexión GSM y, si se ejecuta correctamente, se mostrará un mensaje de confirmación.
<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_b_4.png" alt="Módulo inalámbrico M.2 Key B conectado a las antenas"/>
</div>

**Paso 7.** Vuelve a verificar la identificación del módulo
Ejecuta de nuevo el comando mmcli -L para asegurarte de que el módulo sigue siendo reconocido después de configurar el APN.

```bash
mmcli -L 
```

**Paso 8.** Comprobar el estado del módulo
Por último, podemos usar el comando mmcli -m 0 para ver información detallada sobre el módulo, como la asignación de IP, el operador y el estado de la conexión de red.

```bash
mmcli -m 0 
```

Este comando proporciona información completa sobre el módulo 5G, incluidos su fabricante, modelo, tecnologías de red compatibles y actuales, estado del dispositivo y operadores de red conectados.
<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_b_5.png" alt="Módulo M.2 Key B instalado bajo el disipador de Robotics J501"/>
</div>

## Ethernet

El Robotics J501 proporciona 1 puerto RJ45 de 10GbE (nativo) y 4 puertos RJ45 de 1GbE (mediante un conmutador PCIe). El puerto de 10GbE incorpora un PHY TI TQSPH-10G y admite cinco velocidades: 10/5/2.5/1/0.1 GbE. Los puertos de 1GbE admiten velocidades de 10/100/1000M.

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/eth_1.png" alt="Puerto Ethernet de Robotics J501 conectado con cable RJ45"/>
</div>

**Indicadores LED por puerto:**

- **LED verde:** Encendido para enlaces de 10G/5G/2.5G/1000M
- **LED amarillo:** Parpadea cuando hay actividad de red

Para probar la velocidad del puerto Ethernet, usa `iperf3` de la siguiente manera:

```bash
iperf3 -c <server_ip> -B <bind_ip>
```

:::info
`<server_ip>` es la dirección IP del servidor iperf3. El cliente se conectará a este servidor para realizar una prueba de ancho de banda.
`<bind_ip>` vincula la dirección IP local especificada como origen del tráfico de prueba.
:::

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/eth_speed.png" alt="Salida de terminal que muestra la velocidad de enlace Ethernet de Robotics J501"/>
</div>

## LED

El J501 cuenta con varios LED de estado:

- **LED PWR:** Estado de alimentación (verde)
- **LED ACT:** Actividad del sistema (amarillo)
- **LED USR:** Mediante control GPIO

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/led_1.png" alt="Indicador LED de estado de Robotics J501 encendido en la placa"/>
</div>

### Instrucciones de uso

A continuación se muestra cómo controlar los LED USER para que se iluminen en verde, rojo o azul.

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
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/led_test.png" alt="Comando de terminal que prueba el indicador LED de Robotics J501"/>
</div>

## USB

El Robotics J501 proporciona 4 puertos USB 3.2 tipo A (mediante un concentrador USB 3.1 Gen1 interno, que admite velocidades de datos de hasta 5 Gbps para conectar periféricos de alta velocidad, dispositivos de almacenamiento o cámaras) y 1 puerto de depuración USB 2.0 tipo C (que funciona como consola serie para acceder a los registros del sistema, depurar problemas de arranque y realizar actualizaciones de firmware).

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

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/USB-A_Speed_Test.png" alt="Resultados de la prueba de velocidad del puerto USB-A para Robotics J501"/>
</div>

:::note
¡Primero confirma el punto de montaje real de tu dispositivo USB mediante el comando `df -h` o `lsblk`!
:::

### Puerto USB 2.0 tipo C

Mediante este puerto serie y el cable de datos USB-C, puedes supervisar la información de depuración de entrada y salida en el PC.

<div align="center">
  <img width="300" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/usb_debug.png" alt="Cable de consola de depuración USB-C conectado a Robotics J501"/>
</div>

**Paso 1.** Abre la herramienta de puerto serie (aquí usamos MobaXterm como ejemplo) y crea una nueva sesión.

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/1.png" alt="Puerto USB 2.0 Type-C en el conector de borde de Robotics J501"/>
</div>

**Paso 2.** Selecciona la herramienta Serial.

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/2.png" alt="Cable USB-C conectado al puerto Type-C de Robotics J501"/>
</div>

**Paso 3.** Selecciona el puerto serie correspondiente, establece la velocidad en baudios en 115200 y haz clic en "OK".

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/usb_debug_1.png" alt="Diagrama de conexión de depuración del puerto USB 2.0 Type-C"/>
</div>

**Paso 4.** Inicia sesión en tu reComputer Super con el nombre de usuario y la contraseña.

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/usb_debug_2.png" alt="Configuración de depuración del puerto USB 2.0 Type-C con salida de terminal"/>
</div>

## Ventilador

El Robotics J501 proporciona dos conectores de ventilador PWM de 4 pines diseñados para refrigerar tanto el módulo Jetson como los componentes de la placa portadora:

- **Ventilador de 12 V**: conector de 2.54 mm, máximo 1.5 A, adecuado para refrigeración de alto rendimiento
- **Ventilador de 5 V**: conector JST de 1.25 mm, máximo 1.5 A, ideal para refrigeración silenciosa de bajo consumo

El control PWM permite ajustar la velocidad de forma dinámica y precisa según la temperatura del sistema, lo que proporciona una refrigeración eficiente y minimiza el ruido y el consumo de energía.

**Distribución de pines del ventilador de 12 V:**

El conector del ventilador de 12 V (2.54 mm) tiene la siguiente distribución de pines:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/fan_12v_pinout.png" alt="Diagrama de pines del conector del ventilador de 12V"/>
</div>

### Instrucciones de uso

**Control PWM manual:**

```bash
# Set fan speed (0-255)
sudo -i
echo 200 > /sys/bus/platform/devices/pwm-fan/hwmon/hwmon1/pwm1
```

<div align="center">
  <img width ="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/fan.png" alt="Salida del comando de control de velocidad del ventilador"/>
</div>

:::note
La política térmica predeterminada está preconfigurada en `/etc/nvpmodel.conf`. Para perfiles personalizados, consulta la [Guía para desarrolladores de NVIDIA Jetson Linux](https://docs.nvidia.com/jetson/archives/r35.4.1/DeveloperGuide/text/SD/PlatformPowerAndPerformance/JetsonOrinNanoSeriesJetsonOrinNxSeriesAndJetsonAgxOrinSeries.html?highlight=fan#fan-profile-control).
:::

Además, podemos ajustar manualmente la velocidad del ventilador mediante la herramienta `jtop`.

Puedes introducir el siguiente comando en la terminal para instalar **jtop**.

```bash
sudo apt update
sudo apt install python3-pip -y
sudo pip3 install jetson-stats
```

Después, reinicia tu reComputer Mini:

```bash
sudo reboot
```

Después de instalar **jtop**, puedes iniciarlo en la terminal:

```bash
jtop
```

<div align="center">
  <img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J501/jtop.png" alt="monitor del sistema jtop que muestra la velocidad del ventilador"/>
</div>

## CAN

El reComputer Robotics J501 está equipado con 4 interfaces CAN independientes (CAN 0, CAN 1, CAN 2, CAN 3), que comparten el conector J25 2x10P con las interfaces DI/DO. Estas interfaces admiten los protocolos de comunicación CAN clásico y CAN FD, y ofrecen una alta resistencia a las interferencias y transmisión de datos en tiempo real, lo que las hace adecuadas para aplicaciones de control industrial como la electrónica automotriz, la automatización industrial y la robótica.

### Instrucciones de uso

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/can_hw_1.png" alt="Diagrama de cableado de conexión de hardware CAN"/>
</div>
Este es el diagrama esquemático de la interfaz CAN.

### Comunicación CAN

Esta sección muestra cómo conectar CAN0↔CAN1 y CAN2↔CAN3 en el Jetson y cómo enviar y recibir datos entre esos pares tanto en modo CAN clásico como en modo CAN‑FD.

| Nombre del canal | Tipo de interfaz | Nombre del pin | Chip GPIO | Número GPIO | Control de resistencia de terminación |
|--------------|----------------|----------|-----------|-------------|------------------------------|
| CAN0         | Nativa         | CAN0_120R_EN | gpiochip2 | 9        | gpiochip2 línea 9              |
| CAN1         | Nativa         | CAN1_120R_EN | gpiochip2 | 8        | gpiochip2 línea 8              |
| CAN2         | SPI a CAN     | CAN2_120R_EN | gpiochip2 | 10       | gpiochip2 línea 10             |
| CAN3         | SPI a CAN     | CAN3_120R_EN | gpiochip2 | 12       | gpiochip2 línea 12             |

Las resistencias de terminación de 120 Ω de los cuatro canales CAN se controlan mediante las líneas GPIO correspondientes de `gpiochip2`. Las señales de control son activas en nivel bajo: establecer una línea en `0` conecta la resistencia de terminación, mientras que establecerla en `1` la desconecta.

Introduce el siguiente comando para ver las líneas GPIO:

```bash
gpioinfo gpiochip2
```

Usa los siguientes comandos para conectar las resistencias de terminación:

```bash
sudo gpioset --mode=wait gpiochip2 9=0  # CAN0
sudo gpioset --mode=wait gpiochip2 8=0  # CAN1
sudo gpioset --mode=wait gpiochip2 10=0 # CAN2
sudo gpioset --mode=wait gpiochip2 12=0 # CAN3
```

Usa los siguientes comandos para desconectar las resistencias de terminación:

```bash
sudo gpioset --mode=wait gpiochip2 9=1  # CAN0
sudo gpioset --mode=wait gpiochip2 8=1  # CAN1
sudo gpioset --mode=wait gpiochip2 10=1 # CAN2
sudo gpioset --mode=wait gpiochip2 12=1 # CAN3
```

#### Modo CAN clásico

El siguiente script implementa una prueba de comunicación en bucle entre CAN0/CAN1 y CAN2/CAN3, que incluye la activación de la resistencia de terminación, la configuración de la velocidad de bits y la transmisión bidireccional de datos.

<div align="center">
  <img width="400" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/can_hw_2.png" alt="Configuración de hardware CAN clásico con terminación"/>
</div>

El diagrama de cableado se muestra a continuación:

| Desde | Hasta |
| --- | --- |
| CAN0_H | CAN1_H |
| CAN0_L | CAN1_L |
| CAN2_H | CAN3_H |
| CAN2_L | CAN3_L |

El diagrama de cableado se muestra a continuación:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/CAN-connect.png" alt="Conexión de bus CAN entre dos dispositivos"/>
</div>

Crea `test_can.sh` para probar la transmisión y recepción de datos entre CAN0↔CAN1 y CAN2↔CAN3 en modo estándar:

```bash
touch test_can.sh
sudo chmod +x test_can.sh
sudo ./test_can.sh
```

El código del script `test_can.sh` es el siguiente:

<details>
<summary> test_can.sh </summary>

```sh
#!/bin/bash
set -e

PW="000000"

echo "$PW" | sudo -S ip link set can0 down || true
echo "$PW" | sudo -S ip link set can1 down || true
echo "$PW" | sudo -S ip link set can2 down || true
echo "$PW" | sudo -S ip link set can3 down || true

# Set socket buffer sizes
echo "$PW" | sudo -S sysctl -w net.core.rmem_max=524288
echo "$PW" | sudo -S sysctl -w net.core.wmem_max=524288
echo "$PW" | sudo -S sysctl -w net.core.rmem_default=524288
echo "$PW" | sudo -S sysctl -w net.core.wmem_default=524288

# Set bitrate, 1 Mbps
BITRATE=1000000
echo "$PW" | sudo -S ip link set can0 type can bitrate ${BITRATE}
echo "$PW" | sudo -S ip link set can1 type can bitrate ${BITRATE}
echo "$PW" | sudo -S ip link set can0 up
echo "$PW" | sudo -S ip link set can1 up

echo "$PW" | sudo -S ip link set can2 type can bitrate ${BITRATE}
echo "$PW" | sudo -S ip link set can3 type can bitrate ${BITRATE}
echo "$PW" | sudo -S ip link set can2 up
echo "$PW" | sudo -S ip link set can3 up

sleep 1

# Enable termination resistors
sudo pkill -f gpioset || true
gpioset --mode=time --sec=200000 gpiochip2 8=0 & # enable CAN1 120R
GPIO1_PID=$!
gpioset --mode=time --sec=200000 gpiochip2 9=0 & # enable CAN0 120R
GPIO2_PID=$!
gpioset --mode=time --sec=200000 gpiochip2 12=0 & # enable CAN3 120R
GPIO3_PID=$!
gpioset --mode=time --sec=200000 gpiochip2 10=0 & # enable CAN2 120R
GPIO4_PID=$!

echo "Start candump on can0 & can1..."
candump can0 &
DUMP0_PID=$!
candump can1 &
DUMP1_PID=$!

echo "Start candump on can2 & can3..."
candump can2 &
DUMP2_PID=$!
candump can3 &
DUMP3_PID=$!

echo "Start cangen on can0 & can1 and can2 & can3 (bi-directional test)..."
# -g 10 sends one frame every 10 ms; adjust as needed
cangen can0 -g 10 &
GEN0_PID=$!
cangen can1 -g 10 & 
GEN1_PID=$!
cangen can2 -g 10 &
GEN2_PID=$!
cangen can3 -g 10 &
GEN3_PID=$!

# Cleanup background processes on Ctrl+C
cleanup() {
  echo
  echo "Stopping CAN test..."
  kill $GEN0_PID $GEN1_PID $DUMP0_PID $DUMP1_PID $GPIO1_PID $GPIO2_PID 2>/dev/null || true
  kill $GEN2_PID $GEN3_PID $DUMP2_PID $DUMP3_PID $GPIO3_PID $GPIO4_PID 2>/dev/null || true
  echo "$PW" | sudo -S ip link set can0 down || true
  echo "$PW" | sudo -S ip link set can1 down || true
  echo "$PW" | sudo -S ip link set can2 down || true
  echo "$PW" | sudo -S ip link set can3 down || true
  echo "Done."
}
trap cleanup INT TERM

# Wait for child processes (candump runs until you Ctrl+C)
wait
```

</details>

:::note
En el script de prueba de CAN, sustituye PW por tu propia contraseña de Jetson.
:::

Se completará la transmisión y recepción de datos entre **CAN0** y **CAN1**:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/can_test.png" alt="salida de terminal de candump recibiendo tramas CAN"/>
</div>

#### Modo CAN-FD

CAN FD admite velocidades de transmisión de datos más altas y tramas de datos de mayor longitud. El siguiente script realiza una prueba de bucle de retorno CAN FD.

Crea `test_canfd.sh` para probar la transmisión y recepción de datos entre **CAN0↔CAN1** y **CAN2↔CAN3** en modo CAN-FD:

```bash
touch test_canfd.sh
sudo chmod +x test_canfd.sh
sudo ./test_canfd.sh
```

El código del script `test_canfd.sh` es el siguiente:

<details>
<summary> test_canfd.sh </summary>

```sh
#!/bin/bash
set -e

PW="000000"

echo "$PW" | sudo -S ip link set can0 down || true
echo "$PW" | sudo -S ip link set can1 down || true
echo "$PW" | sudo -S ip link set can2 down || true
echo "$PW" | sudo -S ip link set can3 down || true

# Set socket buffers
echo "$PW" | sudo -S sysctl -w net.core.rmem_max=524288
echo "$PW" | sudo -S sysctl -w net.core.wmem_max=524288
echo "$PW" | sudo -S sysctl -w net.core.rmem_default=524288
echo "$PW" | sudo -S sysctl -w net.core.wmem_default=524288

# ---- CAN-FD parameters ----
BITRATE=500000        # Arbitration (nominal) bitrate
DBITRATE=5000000      # Data phase bitrate (FD fast mode)

# Configure CAN-FD: arbitration bitrate + data bitrate + FD on + error reporting + auto restart
echo "$PW" | sudo -S ip link set can0 type can bitrate $BITRATE dbitrate $DBITRATE fd on berr-reporting on restart-ms 100
echo "$PW" | sudo -S ip link set can1 type can bitrate $BITRATE dbitrate $DBITRATE fd on berr-reporting on restart-ms 100
echo "$PW" | sudo -S ip link set can2 type can bitrate $BITRATE dbitrate $DBITRATE fd on berr-reporting on restart-ms 100
echo "$PW" | sudo -S ip link set can3 type can bitrate $BITRATE dbitrate $DBITRATE fd on berr-reporting on restart-ms 100

echo "$PW" | sudo -S ip link set can0 up
echo "$PW" | sudo -S ip link set can1 up
echo "$PW" | sudo -S ip link set can2 up
echo "$PW" | sudo -S ip link set can3 up

sleep 1

# Enable termination resistors
sudo pkill -f gpioset || true
gpioset --mode=time --sec=200000 gpiochip2 8=0 &   # enable CAN1 120R
GPIO1_PID=$!
gpioset --mode=time --sec=200000 gpiochip2 9=0 &   # enable CAN0 120R
GPIO2_PID=$!
gpioset --mode=time --sec=200000 gpiochip2 12=0 &  # enable CAN3 120R
GPIO3_PID=$!
gpioset --mode=time --sec=200000 gpiochip2 10=0 &  # enable CAN2 120R
GPIO4_PID=$!

echo "Start candump on can0 & can1..."
candump can0 &
DUMP0_PID=$!
candump can1 &
DUMP1_PID=$!

echo "Start candump on can2 & can3..."
candump can2 &
DUMP2_PID=$!
candump can3 &
DUMP3_PID=$!

echo "Start cangen on can0 & can1 and can2 & can3 (bi-directional test)..."
# -g 10 sends one frame every 10 ms; adjust as needed
cangen can0 -g 10 &
GEN0_PID=$!
cangen can1 -g 10 &
GEN1_PID=$!
cangen can2 -g 10 &
GEN2_PID=$!
cangen can3 -g 10 &
GEN3_PID=$!

# Cleanup background processes on Ctrl+C
cleanup() {
  echo
  echo "Stopping CAN-FD test..."
  kill $GEN0_PID $GEN1_PID $DUMP0_PID $DUMP1_PID $GPIO1_PID $GPIO2_PID 2>/dev/null || true
  kill $GEN2_PID $GEN3_PID $DUMP2_PID $DUMP3_PID $GPIO3_PID $GPIO4_PID 2>/dev/null || true
  echo "$PW" | sudo -S ip link set can0 down || true
  echo "$PW" | sudo -S ip link set can1 down || true
  echo "$PW" | sudo -S ip link set can2 down || true
  echo "$PW" | sudo -S ip link set can3 down || true
  echo "Done."
}
trap cleanup INT TERM

# Wait for child processes (candump will run until you Ctrl+C)
wait
```

</details>

:::note
En el script de prueba de CAN, sustituye PW por tu propia contraseña de Jetson.
:::

Se completará la transmisión y recepción de datos entre **CAN0↔CAN1** y **CAN2↔CAN3**:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/can_test_2.png" alt="resultados de prueba CAN de los comandos cansend y candump"/>
</div>

## DI/DO

Las interfaces DI/DO de reComputer Robotics J501 están integradas en el conector J25 de 2x10P y comparten el conector con las interfaces CAN. Admiten 4 canales de entrada digital y 4 canales de salida digital, con transmisión de señales estable y adaptación de tensión de grado industrial, adecuados para conectar sensores digitales, relés y otros dispositivos periféricos.

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/di_do_test.png" alt="Cableado de prueba de la interfaz DI/DO y salida del terminal"/>
</div>

### Conexión del hardware

#### Canales de entrada digital (DI)

| Nombre del canal | Características de tensión | Etiqueta GPIO | Nombre del pin | Chip GPIO | Número GPIO |
|--------------|-------------------------|------------|----------|-----------|-------------|
| DI_12V_1     | Adaptable a entrada de 12V      | DI_1_GPIO17 | PP.04    | gpiochip0 | 96          |
| DI_12V_2     | Adaptable a entrada de 12V      | DI_1_GPIO18 | PQ.04    | gpiochip0 | 104         |
| DI_12V_3     | Adaptable a entrada de 12V      | DI_1_GPIO19 | PN.02    | gpiochip0 | 86          |
| DI_12V_4     | Adaptable a entrada de 12V      | DI_1_GPIO33 | PM.07    | gpiochip0 | 83          |

#### Canales de salida digital (DO)

| Nombre del canal | Características de tensión | Etiqueta GPIO | Nombre del pin | Chip GPIO | Número GPIO | Información adicional |
|--------------|-------------------------|------------|----------|-----------|-------------|-----------------|
| DO_40V_1     | Salida de drenador abierto; ~0V (bajo) sin resistencia de elevación, 12V (alto) con resistencia de elevación | DO_1_GPIO | PAA.04 | gpiochip1 | 4 | Número correspondiente: 320 |
| DO_40V_2     | Salida de drenador abierto; ~0V (bajo) sin resistencia de elevación, 12V (alto) con resistencia de elevación | DO_2_GPIO | PAA.07 | gpiochip1 | 7 | Número correspondiente: 323 |
| DO_40V_3     | Salida de drenador abierto; ~0V (bajo) sin resistencia de elevación, 12V (alto) con resistencia de elevación | DO_3_GPIO | PBB.01 | gpiochip1 | 9 | Número correspondiente: 325 |
| DO_40V_4     | Salida de drenador abierto; ~0V (bajo) sin resistencia de elevación, 12V (alto) con resistencia de elevación | DO_4_GPIO | PBB.00 | gpiochip1 | 8 | Número correspondiente: 324 |

Las definiciones principales de los pines de las interfaces DI/DO del conector J25 son las siguientes (la numeración corresponde al conector físico):

| Número de pin | Etiqueta de función | Descripción |
|------------|----------------|-------------|
| 1          | DI_12V_1       | Canal 1 de entrada digital de 12V |
| 3          | DI_12V_2       | Canal 2 de entrada digital de 12V |
| 5          | DI_12V_3       | Canal 3 de entrada digital de 12V |
| 7          | DI_12V_4       | Canal 4 de entrada digital de 12V |
| 9          | GND_DI         | Tierra para los canales de entrada digital |
| 2          | DO_40V_1       | Canal 1 de salida digital de 40V |
| 4          | DO_40V_2       | Canal 2 de salida digital de 40V |
| 6          | DO_40V_3       | Canal 3 de salida digital de 40V |
| 8          | DO_40V_4       | Canal 4 de salida digital de 40V |
| 10         | GND_DO         | Tierra para los canales de salida digital |

:::note
Para consultar la distribución completa de pines (incluidas las interfaces CAN), consulta la documentación de hardware de reComputer Robotics J501 para evitar conexiones incorrectas.
:::

### Instrucciones de uso

**Funcionamiento de la salida digital (DO)**

Las interfaces DO utilizan salidas de drenador abierto. Puedes establecer el nivel de salida (alto/bajo) mediante comandos para controlar periféricos como relés y LED.

Ejecuta el siguiente comando para habilitar el canal DO (salida de 12 V, alimentada por la resistencia pull-up externa y la fuente de alimentación de 12 V):

```
# Enable DO_40V_1 (gpiochip1 4)
sudo gpioset --mode=wait 1 4=1

# Enable DO_40V_2 (gpiochip1 7)
sudo gpioset --mode=wait 1 7=1

# Enable DO_40V_3 (gpiochip1 9)
sudo gpioset --mode=wait 1 9=1

# Enable DO_40V_4 (gpiochip1 8)
sudo gpioset --mode=wait 1 8=1
```

DO antes de establecer el nivel alto:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/di_do_before.png" alt="Estado de GPIO antes de habilitar DO_40V_4"/>
</div>

DO después de establecer el nivel alto:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/do_after.png" alt="Estado de GPIO después de habilitar la salida DO_40V_4"/>
</div>

Ejecuta el siguiente comando para deshabilitar el canal DO (salida de ~0 V):

```
# Disable DO_40V_1 (gpiochip1 4)
sudo gpioset --mode=wait 1 4=0

# Disable DO_40V_2 (gpiochip1 7)
sudo gpioset --mode=wait 1 7=0

# Disable DO_40V_3 (gpiochip1 9)
sudo gpioset --mode=wait 1 9=0

# Disable DO_40V_4 (gpiochip1 8)
sudo gpioset --mode=wait 1 8=0
```

**Funcionamiento de la entrada digital (DI)**

Usa el comando `gpioget` para leer el nivel de entrada del canal DI (valor devuelto `1` = nivel alto, `0` = nivel bajo) y obtener el estado de los dispositivos periféricos.

El comando para leer el nivel del canal DI es el siguiente:

```
# Read DI_12V_1 (gpiochip0 96) status
gpioget gpiochip0 96

# Read DI_12V_2 (gpiochip0 104) status
gpioget gpiochip0 104

# Read DI_12V_3 (gpiochip0 86) status
gpioget gpiochip0 86

# Read DI_12V_4 (gpiochip0 83) status
gpioget gpiochip0 83
```

<div align="center">
  <img width="400" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/di_do_set.png" alt="Lectura del estado de entrada GPIO DI_12V_4"/>
</div>

## SPI

### Conexión de hardware

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/spi.png" alt="Diagrama de pines de la conexión de hardware SPI"/>
</div>

### Instrucciones de uso

Usa cables Dupont para conectar los pines principales del canal SPI deseado (tomando /dev/spidev2.0 como ejemplo):
Conecta el pin MOSI de SPI2.0 a su pin MISO (para realizar una transmisión y recepción de datos en bucle).

El diagrama de cableado es el siguiente:
<div align="center">
  <img width ="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/spi_conn_2.png" alt="Ejemplo de cableado de conexión de dispositivo SPI"/>
</div>

:::note
Para usar SPI, retira la cubierta lateral del dispositivo con un destornillador, como se muestra arriba.
:::

**Paso 1: Cargar el módulo SPI del kernel (requisito previo)**
Antes de utilizar la interfaz SPI, asegúrate de que el módulo `spidev` del kernel esté cargado (el sistema puede precargarlo de forma predeterminada, pero se recomienda verificarlo manualmente):

```bash
sudo modprobe spidev
```

:::note
Si el comando se ejecuta sin mensajes de error, significa que el módulo se ha cargado correctamente; si el módulo ya está cargado, el comando no devolverá ninguna información, lo cual es normal.
:::

**Paso 2: Ver los nodos de dispositivo SPI**
Introduce el siguiente comando en la terminal para ver el nombre del dispositivo asignado a la interfaz SPI de reComputer Robotics J501:

```bash
ls /dev/spidev*
```

Si no se muestra ningún nodo de dispositivo, significa que el módulo `spidev` no se ha cargado correctamente. Vuelve a ejecutar `sudo modprobe spidev` y consulta el registro del sistema para solucionar el problema.

**Paso 3: Obtener y compilar el código de prueba SPI**
Descarga el código de prueba `spidev-test` de GitHub y compílalo:

```bash
git clone https://github.com/rm-hull/spidev-test
cd spidev-test
gcc spidev_test.c -o spidev_test
```

**Paso 4: Ejecutar el programa de prueba SPI**
Introduce el siguiente comando en la terminal para ejecutar el programa de prueba SPI (tomando `/dev/spidev2.0` como ejemplo):

```bash
sudo ./spidev_test -v -D /dev/spidev2.0 -s 100000
```

**Paso 5: Verificar el resultado de la prueba**
Después de ejecutar el comando de prueba, puedes observar el estado de transmisión y recepción de datos de la interfaz SPI2.0 en la terminal. La salida principal es la siguiente:
<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/spi_out.png" alt="Salida de terminal de la transferencia SPI"/>
</div>

> Criterio principal: Los datos TX (transmitidos) coinciden con los datos RX (recibidos), lo que indica que la prueba de bucle SPI se ha realizado correctamente y que la interfaz SPI funciona con normalidad.

## UART

El reComputer Robotics J501 está equipado con 2 interfaces UART independientes (UART1 y UART2) que admiten los modos de comunicación RS232, RS422 y RS485, con transmisión de señales estable y amplia compatibilidad con dispositivos periféricos.

### Conexión de hardware

#### Canales de la interfaz UART

| Nombre del canal | Nodo de dispositivo | Modos compatibles | Velocidad en baudios predeterminada | Comando de habilitación GPIO | Método de cambio de modo |
|--------------|-------------|-----------------|-------------------|--------------------|-------------------|
| UART1 (DB9-1) | /dev/ttyTHS1 | RS232, RS422, RS485 | RS232: 115200 bps; RS422/RS485: 9600 bps | `gpioset --mode=wait gpiochip0 2=0` | Interruptor DIP SW3 (DIP de 8 pines) |
| UART2 (DB9-2) | /dev/ttyTHS4 | RS232 (predeterminado) | 115200 bps | `gpioset --mode=wait gpiochip2 15=0` | RS232 fijo (sin interruptor) |

**Definición de pines (conector DB9)**

La función de cada pin DB9 varía según el modo de comunicación. Consulta la siguiente tabla para realizar el cableado correctamente (la numeración de pines sigue las especificaciones estándar del conector macho DB9):

| Número de pin DB9 | Función en modo RS232 | Función en modo RS422 | Función en modo RS485 |
|----------------|---------------------|---------------------|---------------------|
| 1              | -                   | TXD- (Datos de transmisión-) | Data- (Datos diferenciales-) |
| 2              | RXD (Datos de recepción)  | TXD+ (Datos de transmisión+) | Data+ (Datos diferenciales+) |
| 3              | TXD (Datos de transmisión) | RXD+ (Datos de recepción+) | -                   |
| 4              | -                   | RXD- (Datos de recepción-) | -                   |
| 5              | GND (Tierra)        | GND (Tierra)        | GND (Tierra)        |
| 6              | -                   | -                   | -                   |
| 7              | RTS (Solicitud de envío) | -                   | -                   |
| 8              | CTS (Listo para enviar) | -                   | -                   |
| 9              | -                   | -                   | -                   |

**Configuración del modo (interruptor DIP SW3)**

Solo UART1 (DB9-1) admite el cambio de modo mediante el interruptor DIP SW3 (UART2 está fijado en RS232). El interruptor es de tipo DIP de 8 pines, con los pines principales de configuración identificados como MODE_0, MODE_1 y MODE_2 en el esquema.

La interfaz se muestra en la siguiente figura:
<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/Switch.png" alt="Diagrama de configuración del interruptor de canal UART"/>
</div>

**Reglas de configuración**

| Modo de funcionamiento | Combinación del interruptor DIP (MODE_2, MODE_1, MODE_0) | Operación del interruptor |
|--------------|------------------------------------------------|------------------------|
| RS232        | 0 (APAGADO), 0 (APAGADO), 1 (ENCENDIDO)                       | MODE_0: Cambiar a ENCENDIDO; MODE_1/MODE_2: Mantener APAGADO |
| RS422        | 0 (APAGADO), 0 (APAGADO), 0 (APAGADO) o 1 (ENCENDIDO), 0 (APAGADO), 0 (APAGADO) | MODE_0/MODE_1: Mantener APAGADO; MODE_2: Opcional (ENCENDIDO/APAGADO) |
| RS485        | 0 (APAGADO), 1 (ENCENDIDO), 0 (APAGADO) o 1 (ENCENDIDO), 1 (ENCENDIDO), 0 (APAGADO) | MODE_1: Cambiar a ENCENDIDO; MODE_0/MODE_2: Opcional (ENCENDIDO/APAGADO) |

:::note
Después de completar la conexión de hardware, usa un programa de terminal (por ejemplo, CuteCom) para probar la comunicación UART. Si CuteCom no está instalado, ejecuta `sudo apt-get install cutecom` para instalarlo. Asegúrate de que el canal UART se haya habilitado mediante el comando GPIO.
:::

### Instrucciones de uso

**Comandos de habilitación GPIO**

Antes de conectar, ejecuta el comando de habilitación GPIO en la terminal para activar el canal UART correspondiente:

```bash
# Enable UART1 (ttyTHS1)
sudo gpioset --mode=wait gpiochip0 2=0

# Enable UART2 (ttyTHS4)
sudo gpioset --mode=wait gpiochip2 15=0
```

#### Prueba del modo RS232

Puedes usar un adaptador de USB a RS232 para probar la interfaz. Para nuestras pruebas hemos utilizado el [adaptador UGREEN de USB a RS232](https://www.amazon.com/UGREEN-Converter-Adapter-Chipset-Windows/dp/B00QUZY4UG?th=1).

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rs232_1.png" alt="Cableado del puerto serie RS232 para la prueba de modo"/>
</div>

El diagrama de cableado se muestra a continuación:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/232-PC.png" alt="Conexión RS232 al terminal serie del PC"/>
</div>

**Paso 1: Iniciar CuteCom**
Ejecuta `sudo cutecom` para iniciar el programa de terminal CuteCom.

**Paso 2: Configurar los parámetros del puerto serie**
Configura el puerto serie con los siguientes parámetros:

- Dispositivo: `/dev/ttyTHS1` (UART1) o `/dev/ttyTHS4` (UART2)
- Velocidad en baudios: 115200 bps
- Bits de datos: 8, paridad: ninguna, bits de parada: 1, control de flujo: ninguno

**Paso 3: Abrir el puerto serie**
Haz clic en "Open Device" para abrir el puerto serie.

**Paso 4: Enviar datos de prueba**
Envía datos de prueba (por ejemplo, "prueba 232 desde jetson") y verifica la recepción de datos desde el dispositivo periférico.

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rs232_2.png" alt="Salida del terminal de la prueba de loopback RS232"/>
</div>
<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rs232_3.png" alt="Resultados de los comandos de la prueba de modo RS232"/>
</div>

#### Prueba del modo RS485

Puedes usar un adaptador de USB a RS485 para probar la interfaz. Para nuestras pruebas hemos utilizado el [adaptador DTech de USB a RS485](https://www.amazon.com/Adapter-Serial-Terminal-Ferrite-Windows/dp/B08SM5MX8K).

El diagrama de cableado se muestra a continuación:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/422-485.png" alt="Diagrama de cableado diferencial RS485"/>
</div>

**Paso 1: Iniciar CuteCom**
Ejecuta `sudo cutecom` para iniciar el programa de terminal CuteCom.

**Paso 2: Configurar los parámetros del puerto serie**
Configura el puerto serie con los siguientes parámetros:

- Dispositivo: `/dev/ttyTHS1`
- Velocidad en baudios: 9600 bps
- Bits de datos: 8, paridad: ninguna, bits de parada: 1, control de flujo: ninguno

**Paso 3: Abrir el puerto serie**
Haz clic en "Open Device" para abrir el puerto serie.

**Paso 4: Enviar datos de prueba**
Envía datos de prueba (por ejemplo, "prueba 485 desde jetson") y verifica la recepción de datos desde el dispositivo periférico.

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rs485_1.png" alt="Conexión del dispositivo RS485 y salida del terminal"/>
</div>

#### Prueba del modo RS422

Puedes usar un adaptador de USB a RS422 para probar la interfaz. Para nuestras pruebas hemos utilizado el [adaptador DTech de USB a RS485](https://www.amazon.com/Adapter-Serial-Terminal-Ferrite-Windows/dp/B08SM5MX8K).

El diagrama de cableado se muestra a continuación:

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/422-485.png" alt="Diagrama de cableado diferencial RS422"/>
</div>

**Paso 1: Iniciar CuteCom**
Ejecuta `sudo cutecom` para iniciar el software de terminal CuteCom.

**Paso 2: Configurar los parámetros del puerto serie**
Configura el puerto serie con los siguientes parámetros:

- Dispositivo: `/dev/ttyTHS1`
- Velocidad de transmisión: 9600 bps
- Bits de datos: 8, Paridad: ninguna, Bits de parada: 1, Control de flujo: ninguno

**Paso 3: Abrir el puerto serie**
Haz clic en "Open Device" para abrir el puerto serie.

**Paso 4: Enviar datos de prueba**
Envía datos de prueba (por ejemplo, "prueba 422 desde Jetson") y verifica la recepción de datos del dispositivo periférico.

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rs422.png" alt="Salida del terminal serie de la prueba de modo RS422"/>
</div>

## RTC

El reComputer Robotics J501 incluye un RTC de hardware con batería de respaldo para mantener la hora con precisión. Hay dos formas de proporcionar alimentación de respaldo al RTC:

1. Mediante el portapilas de botón CR1220 (J14)
2. Mediante el conector RTC de 2 pines J4 para una conexión de alimentación externa

### Conexión de hardware

**Método 1: Usar el portapilas de botón CR1220**

Conecta una pila de botón CR1220 de 3 V al portapilas RTC de la placa como se muestra a continuación. Asegúrate de que el polo positivo (+) de la pila esté orientado hacia arriba.

<div align="center">
  <img width="300" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rtc_0.png" alt="Diagrama de conexión de hardware del módulo RTC"/>
</div>

**Método 2: Usar el conector RTC de 2 pines**

El conector RTC de 2 pines ofrece una forma alternativa de conectar una fuente de alimentación externa al RTC.

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rtc_2pin_pinout.png" alt="Distribución de pines del conector de batería RTC de 2 pines"/>
</div>

### Instrucciones de uso

**Paso 1.** Conecta una batería RTC como se indicó anteriormente.

**Paso 2.** Enciende el reComputer Robotics J501.

**Paso 3.** En el escritorio de Ubuntu, haz clic en el menú desplegable de la esquina superior derecha, ve a `Settings > Date & Time`, conéctate a una red mediante un cable Ethernet y selecciona **Automatic Date & Time** para obtener la fecha y la hora automáticamente.

<div align="center">
  <img width ="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rtc_1.png" alt="Salida del comando de fecha y hora RTC"/>
</div>

:::note
Si no te has conectado a Internet mediante Ethernet, puedes configurar la fecha y la hora manualmente aquí.
:::

**Paso 4.** Abre una ventana de terminal y ejecuta el siguiente comando para comprobar la hora del reloj de hardware:

```bash
cat /sys/devices/platform/bpmp/bpmp\:i2c/i2c-4/4-003c/nvvrs-pseq-rtc/rtc/rtc0/time
```

**Paso 5.** Desconecta la conexión de red y reinicia el dispositivo. Verás que la hora del sistema se mantiene y funciona con normalidad pese a la pérdida de alimentación.
<div align="center">
  <img width ="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rtc_2.png" alt="Resultado de sincronización del reloj de hardware RTC"/>
</div>

## Pantalla

El Robotics J501 está equipado con un puerto HDMI para salida de vídeo de alta resolución.

## Puerto de expansión

La placa portadora Robotics J501 cuenta con un conector de expansión de cámara para una placa de expansión GMSL. Puede conectar y utilizar cuatro cámaras GMSL simultáneamente.

### Conexión de hardware

Aquí se muestra la ranura de conexión de la placa de expansión de cámaras GMSL de la placa portadora Robotics J501 (es necesario preparar una placa de expansión de antemano):

<div style={{display: 'flex', justifyContent: 'center', gap: '20px'}}>
  <div>
    <img width="500" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/gmsl_conn_1.png" alt="Disposición de cables del conector GMSL 1 para la conexión de hardware de Jetson"/>
  </div>
  <div>
    <img width="500" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/gmsl_conn_2.png" alt="Disposición de cables del conector GMSL 2 para la conexión de hardware de Jetson"/>
  </div>
</div>

Los siguientes son los modelos de cámaras GMSL que ya son compatibles:

- [SG3S-ISX031C-GMSL2F](https://www.seeedstudio.com/SG3S-ISX031C-GMSL2F-p-6245.html)
- SG2-AR0233C-5200-G2A
- SG2-IMX390C-5200-G2A
- SG8S-AR0820C-5300-G2A
- [Orbbec Gemini 335Lg](https://www.seeedstudio.com/Orbbec-Gemini-335LG-3D-Camera-p-6541.html)

### Instrucciones de uso

:::note
Antes de habilitar la funcionalidad GMSL, asegúrate de haber instalado una versión de JetPack con el controlador de la placa de expansión GMSL.
:::

### Configurar el archivo IO de Jetson

```bash
sudo /opt/nvidia/jetson-io/jetson-io.py
```

<div align="center">
  <img width="500" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/gmsl_1.png" alt="Fragmento de configuración del archivo Jetson IO para la cámara GMSL 1"/>
</div>

<div align="center">
  <img width="500" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/gmsl_2.png" alt="Fragmento de configuración del archivo Jetson IO para la cámara GMSL 2"/>
</div>

<div align="center">
  <img width="500" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/gmsl_3.png" alt="Fragmento de configuración del archivo Jetson IO para la cámara GMSL 3"/>
</div>

<div align="center">
  <img width="500" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/gmsl_4.png" alt="Fragmento de configuración del archivo Jetson IO para la cámara GMSL 4"/>
</div>

:::note
Hay tres archivos de superposición en total, a saber, Seeed GMSL 1X4 3G, Seeed GMSL 1X4 6G, Seeed GMSL 1X4 y Orbbec Gemini 335Lg. Estos corresponden respectivamente a la cámara 3G de SG3S, la cámara 6G de SG2 y SG8S, y la cámara de Orbbec. Como se muestra en la figura 3, configura el archivo IO según el modelo de tu cámara.
:::

**Paso 2.** Instala las herramientas de configuración de la interfaz de vídeo.

```bash
sudo apt update
sudo apt install v4l-utils wmctrl
```
<!-- 
### Usar la cámara Gemini 335Lg

La primera vez que la enciendas, es posible que debas actualizar el firmware.
<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/update.png" alt="Salida de terminal al actualizar el firmware de la cámara Gemini 335Lg"/>
</div>

Al abrir el flujo de datos, puedes ver el vídeo de la cámara.
<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/g_camera.png" alt="Listado de topics o dispositivos de la cámara Gemini 335Lg en ROS"/>
</div> -->

### Usar las cámaras de la Serie SGxxx

**Paso 1.** Configura el modo de sincronización de fotogramas (¡no está habilitado de forma predeterminada!).

:::info
Aquí mostramos cómo configurar cámaras de diferentes modelos y resoluciones.
:::

```bash
#enables frame synchronization
v4l2-ctl -d /dev/video0 --set-ctrl=trig_mode=1
#Set the frame rate of the camera
v4l2-ctl -V --set-fmt-video=width=1920,height=1536 -c sensor_mode=0 --stream-mmap -d /dev/video0
#Set the camera format
v4l2-ctl -V --set-fmt-video=width=1920,height=1536 -c sensor_mode=0 -d /dev/video0
```

:::note
`trig_mode = 1` habilita la sincronización de fotogramas, mientras que `trig_mode = 0` la deshabilita. La configuración predeterminada deshabilita la sincronización de fotogramas.

`--set-fmt-video` utiliza la resolución seleccionada según la cámara conectada. Actualmente, hay tres opciones de sensor_mode, cada una correspondiente a una resolución diferente.

- sensor_mode=0 -------> YUYV8_1X16/1920x1536
- sensor_mode=1 -------> YUYV8_1X16/1920x1080
- sensor_mode=2 -------> YUYV8_1X16/3840x2160

:::

**Paso 2.** Inicia la cámara.

```bash
gst-launch-1.0 \
    v4l2src device=/dev/video0 ! \
    video/x-raw,format=YUY2,width=1920,height=1080,framerate=30/1 ! \
    videoconvert ! \
    videoscale ! \
    xvimagesink

gst-launch-1.0 \
    v4l2src device=/dev/video1 ! \
    video/x-raw,format=YUY2,width=1920,height=1080,framerate=30/1 ! \
    videoconvert ! \
    videoscale ! \
    xvimagesink

gst-launch-1.0 \
    v4l2src device=/dev/video2 ! \
    video/x-raw,format=YUY2,width=1536,height=1080,framerate=30/1 ! \
    videoconvert ! \
    videoscale ! \
    xvimagesink

gst-launch-1.0 \
    v4l2src device=/dev/video3 ! \
    video/x-raw,format=YUY2,width=3840,height=2160,framerate=30/1 ! \
    videoconvert ! \
    videoscale ! \
    xvimagesink
```

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/gmsl_preview.png" alt="Ventana de vista previa en vivo de la cámara GMSL de la serie SGxxx"/>
</div>

## Recursos

- [Esquema de la placa portadora reComputer Robotics J501](https://files.seeedstudio.com/wiki/recomputer_robotic_j501/reComputer%20Robotics%20J501%20Main%20Board%20for%20Jetson%20AGX%20Orin_V1.0_SCH_2512161.pdf)
- [Ficha técnica de la placa portadora reComputer Robotics J501](https://files.seeedstudio.com/wiki/recomputer_robotic_j501/reComputer_robotics_J501_datasheet.pdf)
- [Catálogo de productos Seeed NVIDIA Jetson](https://files.seeedstudio.com/wiki/Seeed_Jetson/Seeed_NVIDIA_Jetson_Catalog_in_Robotics_and_Edge_AI.pdf)
- [Comparativa de Nvidia Jetson](https://www.seeedstudio.com/blog/nvidia-jetson-comparison-nano-tx2-nx-xavier-nx-agx-orin/)
- [Casos de éxito de Seeed Nvidia Jetson](https://www.seeedstudio.com/blog/wp-content/uploads/2023/07/Seeed_NVIDIA_Jetson_Success_Cases_and_Examples.pdf)
- [Resumen de una página de Seeed Jetson](https://files.seeedstudio.com/wiki/Seeed_Jetson/Seeed-Jetson-one-pager.pdf)
- [Código fuente de L4T de Seeed](https://github.com/Seeed-Studio/Linux_for_Tegra)

<!-- - [Archivo 3D de reComputer Robotics](https://files.seeedstudio.com/products/NVIDIA-Jetson/recomputer_robotics_j401.stp) -->
<!-- - [Documento mecánico de la PCBA de reComputer Robotics](https://files.seeedstudio.com/products/NVIDIA-Jetson/Mechanical_reComputer_Robotics_PCBA.dxf) -->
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
