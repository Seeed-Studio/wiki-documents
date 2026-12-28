---
description: 'Primeros pasos con reComputer Robotics J401: especificaciones, módulos Orin Nano y NX, flasheo de JetPack 7.2, descripción del hardware y comprobaciones del primer arranque.'
title: Primeros pasos con reComputer Robotics
tags:
  - Placa portadora J401-Robotics
  - Jetson
  - Robótica
  - reComputer
  - reComputer Robotics
image: https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/recomputer-robotics_2.webp
slug: /recomputer_robotics_j401_getting_started
sku: 100071398, 114110310, 100026552
last_update:
  date: 11/27/2026
  author: Zibo
createdAt: '2025-08-06'
updatedAt: '2026-11-27'
url: https://wiki.seeedstudio.com/es/recomputer_robotics_j401_getting_started/
---
<div style={{ textAlign: "justify" }}>
La reComputer Robotics J401 es una placa portadora compacta y de alto rendimiento para IA en el borde, diseñada para robótica avanzada. Compatible con los módulos NVIDIA Jetson Orin Nano/Orin NX en modo Super/MAXN, ofrece hasta 157 TOPS de rendimiento de IA. Equipada con amplias opciones de conectividad, incluidos dos puertos Gigabit Ethernet, ranuras M.2 para módulos 5G y Wi-Fi/BT, 6 puertos USB 3.2, CAN, GMSL2 (mediante expansión opcional), I2C y UART, funciona como un potente cerebro robótico capaz de procesar datos complejos de diversos sensores. Con JetPack 6 y Linux BSP preinstalados, garantiza una implementación sin complicaciones.​
</div>

<div align="center">
  <img alt="reComputer Robotics J401 enclosure with the NVIDIA Jetson Orin Nano / Orin NX badge, front ports visible" width ="600" src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/-/1-114110310-recomputer-robotics_2.jpg"/>  
</div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
<a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Robotics-J4012-p-6505.html" target="_blank">
<strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
</a></div>

<!-- Enlaces de compra -->

## Características

- **Diseño de hardware robusto**: Un ordenador compacto y de alto rendimiento para IA en el borde con el módulo NVIDIA® Jetson™ Orin™ NX de 16 GB en modo Super/MAXN, que ofrece hasta 157 TOPS de rendimiento de IA.
- **Múltiples interfaces para robótica**: Incluye dos puertos RJ45, ranuras M.2 para módulos 5G/Wi-Fi/BT, 6 puertos USB 3.2, 2 interfaces CAN, GMSL2 (compra adicional), I2C y UART, y funciona como un potente cerebro robótico.
- **Configuración de software**: JetPack 6.2 y Linux BSP preinstalados para una implementación sin complicaciones.
- **Aplicación y ventajas**: Ideal para el desarrollo rápido de robots autónomos, acelera la comercialización gracias a interfaces listas para usar y marcos de IA optimizados.
- **Amplio rango de funcionamiento**: Funciona de forma fiable en un rango de temperatura de -20 °C a 60 °C en modo de 25 W y de -20 °C a 50 °C en modo de 40 W

## Especificaciones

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
      <td>1x M.2 KEY M PCIe (SSD M.2 NVMe 2280 de 128 GB incluido)</td>
    </tr>
    <tr>
      <th rowSpan="3">Conectividad de red</th>
      <td>M.2 KEY E</td>
      <td>1x M.2 Key E para módulo WiFi/Bluetooth</td>
    </tr>
    <tr>
      <td>M.2 KEY B</td>
      <td>1x M.2 Key B para módulo 5G</td>
    </tr>
    <tr>
      <td>Ethernet</td>
      <td>2x RJ45 Gigabit Ethernet</td>
    </tr>
    <tr>
      <th rowSpan="13">E/S</th>
      <td>USB</td>
      <td>6x USB 3.2 tipo A (5 Gbps);<br />1x USB 3.0 tipo C (anfitrión/DP 1.4);<br />1x USB 2.0 tipo C (modo dispositivo/depuración)</td>
    </tr>
    <tr>
      <td>Cámara</td>
      <td>1x GMSL2 4 en 1 (mini fakra) (placa opcional)</td>
    </tr>
    <tr>
      <td>CAN</td>
      <td>2x CAN0 (XT30(2+2));<br />3x CAN1 (conector GH 1.25 de 4 pines)</td>
    </tr>
    <tr>
      <td>Pantalla</td>
      <td>1x DP1.4 (anfitrión tipo C)</td>
    </tr>
    <tr>
      <td>UART</td>
      <td>1x conector UART GH 1.25 de 4 pines</td>
    </tr>
    <tr>
      <td>I2C</td>
      <td>2x conector I2C GH 1.25 de 4 pines</td>
    </tr>
    <tr>
      <td>Ventilador</td>
      <td>1x conector de ventilador de 4 pines (5 V PWM);<br />1x conector de ventilador de 4 pines (12 V PWM)</td>
    </tr>
    <tr>
      <td>Puerto de expansión</td>
      <td>1x conector de expansión de cámara (para placa GMSL2)</td>
    </tr>
    <tr>
      <td>RTC</td>
      <td>1x RTC de 2 pines;<br />1x zócalo RTC</td>
    </tr>
    <tr>
      <td>LED</td>
      <td>3x LED (PWR, ACT y LED de usuario)</td>
    </tr>
    <tr>
      <td>Botón empotrado</td>
      <td>1x PWR;<br />1x RESET</td>
    </tr>
    <tr>
      <td>Interruptor DIP</td>
      <td>1x REC</td>
    </tr>
    <tr>
      <td>Orificio para antena</td>
      <td>5x orificio para antena</td>
    </tr>
    <tr>
      <th rowSpan="1">Alimentación</th>
      <td colSpan="2">19-54 V XT30(2+2) (cable XT30 a conector de CC 5525 incluido)</td>
    </tr>
    <tr>
      <th rowSpan="1">Versión de JetPack</th>
      <td colSpan="2">JetPack 6 preinstalado; compatible con JetPack 7.2</td>
    </tr>
    <tr>
      <th rowSpan="3">Características mecánicas</th>
      <td>Dimensiones (ancho x profundidad x alto)</td>
      <td>115 mm x 115 mm x 38 mm</td>
    </tr>
    <tr>
      <td>Peso</td>
      <td>1100 g</td>
    </tr>
    <tr>
      <td>Instalación</td>
      <td>Escritorio, montaje en pared</td>
    </tr>
    <tr>
      <th rowSpan="1">Temperatura de funcionamiento</th>
      <td colSpan="2">-20 ℃~60 ℃ (modo de 25 W);<br />-20 ℃~55 ℃ (modo de 40 W);<br />-20 ℃~50 ℃ (modo MAXN);<br />(con disipador de calor de reComputer Robotics con ventilador)</td>
    </tr>
    <tr>
      <th rowSpan="1">Garantía</th>
      <td>2 años</td>
    </tr>
    <tr>
      <th rowSpan="1">Certificación</th>
      <td>RoHS, REACH, CE, FCC, UKCA, KC</td>
    </tr>
  </tbody>
</table>

## Descripción general del hardware

<div align="center">
  <img alt="Front panel of the reComputer Robotics J401 with CAN0 and CAN1 called out" width ="1000" src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/image-114110308_1.jpeg"/>  
</div>

<div align="center">
  <img alt="Rear view of the J401 carrier board labelled with the Orin module, 2x XT30, CAN, UART, IIC headers and the 5V/12V PWM fan connectors" width ="1000" src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/image-robotic-1.jpeg"/>  
</div>

<div align="center">
  <img alt="Top view of the J401 carrier board labelled with the USB, RTC, M.2 Key B/E/M slots, RJ45, camera expansion header and DIP switch" width ="1000" src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/image-robotic-2.jpeg"/>  
</div>

## Flashear el sistema operativo JetPack

### Módulos compatibles

- [Módulo NVIDIA® Jetson Orin™ Nano de 4 GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-4GB-Module-p-5553.html)
- [Módulo NVIDIA® Jetson Orin™ Nano de 8 GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-8GB-Module-p-5551.html?___store=retailer)
- [Módulo NVIDIA® Jetson Orin™ NX de 8 GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-8GB-p-5522.html)
- [Módulo NVIDIA® Jetson Orin™ NX de 16 GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-16GB-p-5523.html)

### Requisitos previos

- PC anfitrión con Ubuntu
- reComputer Robotics
- Módulo NVIDIA® Jetson Orin™ Nano/NX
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

### Preparar la imagen de JetPack

Debemos descargar en nuestro PC con Ubuntu la imagen del sistema correspondiente al módulo Jetson que estamos utilizando:

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>Versión de JetPack</th>
      <th>Módulo Jetson</th>
      <th> GMSL </th>
      <th>Enlace de descarga 1</th>
      <th>SHA256</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowSpan={4}>6.2</td>
      <td> Orin Nano 4GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQBwi3AQXJiaTZiPQaKocDSkAciLsok9znKGnAPczuZ_IfY?e=S2v5QV">Descargar</a></td>
      <td style={{overflowWrap: 'anywhere'}}>c63d1219531245abecc7bbdcafc73d34<br />f75547454c7af85de40f08396a87e5ee</td>
    </tr>
    <tr>
      <td>Orin Nano 8GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQB8NF028_DESZJ9WwSg2Q34AVCNXeZFkwJi8pbvCOcX4cI?e=Zahpfm">Descargar</a></td>
      <td style={{overflowWrap: 'anywhere'}}>5d1f3cd28eb44ca60132c87ccce5acaf<br />806ee945b486df9061a34de73fbb582b</td>
    </tr>
    <tr>
      <td>Orin NX 8GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQAakIBc6l2wS7qKAy-1ZeHPAbTtT8XLYaIgITvBGy8vezo?e=mPygXS">Descargar</a></td>
      <td style={{overflowWrap: 'anywhere'}}>e7f0c8e6b578d411f81122879f92c766<br />6adfada5ed493a4cc458dc169ca8c1b7</td>
    </tr>
    <tr>
      <td>Orin NX 16GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQBnWlTaU6nIQLDOcM2KRQM6AQ6A-ODC8DnWFKRSfW8vRmc?e=1AAVH8">Descargar</a></td>
      <td style={{overflowWrap: 'anywhere'}}>b08cbdad8ab6e50222146d3175a9d262<br />7d499bf1d67cfaf69cc737b5bfa9e33a</td>
    </tr>
    <tr>
      <td rowSpan={4}>7.2</td>
      <td>Orin Nano 4GB (J3010)</td>
      <td>✅</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQA-2O74DXkSTp_gVyfbPTQsAZMxA6lcFT31M-4_tWNoXAQ">Descargar</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>2cc433a22e2966e0f6eefab22d344adbda2d8bfc984268439ba1fa039a6197b5</td>
    </tr>
    <tr>
      <td>Orin Nano 8GB (J3011)</td>
      <td>✅</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQChCUynXPIQRanM6qJwgo4EAdibbuHZHvsmxplgMchIhao">Descargar</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>3740695ac249acc97808801304029b10fd4a28061b438362dd7d584c774735b9</td>
    </tr>
    <tr>
      <td>Orin NX 8GB (J4011)</td>
      <td>✅</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQAcbCDN78XVR4tfWz6ci3LaAZSSW9QnYA5gRyV6FEsFWwo">Descargar</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>95c33335c473e17c7244851030a5b10a7db94b805bffca2c4cc3b6f91ff05b4d</td>
    </tr>
    <tr>
      <td>Orin NX 16GB (J4012)</td>
      <td>✅</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQBWcZ484WLCQo7dVS9cZ1dkASdApXEdy48PYh74pdYVPzM">Descargar</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>7bef9d165a62fc8d0d899b22530598f90f412bd00450bf0b92be10049a3f7735</td>
    </tr>
  </tbody>
</table>
</div>

:::danger
El archivo de imagen de JetPack es grande y su descarga puede tardar unos 60 minutos. Espera a que se complete la descarga.
:::

:::info
Para verificar la integridad del firmware descargado, puedes comparar el valor hash SHA256.

En un equipo anfitrión con Ubuntu, abre la terminal y ejecuta el comando `sha256sum <File>` para obtener el valor hash SHA256 del archivo descargado. Si el hash resultante coincide con el hash SHA256 proporcionado en la wiki, se confirma que el firmware descargado está completo e intacto.
:::

### Acceder al modo de recuperación forzada

:::info
Antes de continuar con los pasos de instalación, debemos asegurarnos de que la placa esté en modo de recuperación forzada.
:::

<details>

<summary> Paso a paso </summary>

**Paso 1.** Coloca el interruptor en el modo RESET.

<div align="center">
  <img alt="J401 carrier board with the switch set to RESET mode and the USB Type-C flash port marked" width="{600}" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/flash1.jpg" />
</div>

**Paso 2.** Enciende la placa portadora conectando el cable de alimentación.

**Paso 3.** Conecta la placa al PC anfitrión con Ubuntu mediante un cable USB tipo C de transmisión de datos.

**Paso 4.** En el PC anfitrión con Linux, abre una ventana de terminal e introduce el comando `lsusb`. Si el resultado incluye una de las siguientes salidas, según el SoM Jetson que utilices, la placa está en modo de recuperación forzada.

- Para Orin NX 16GB: **0955:7323 NVidia Corp**
- Para Orin NX 8GB: **0955:7423 NVidia Corp**
- Para Orin Nano 8GB: **0955:7523 NVidia Corp**
- Para Orin Nano 4GB: **0955:7623 NVidia Corp**

La siguiente imagen corresponde a Orin Nano 8GB

<div align="center">
  <img alt="lsusb output with the NVIDIA Corp. APX device highlighted, confirming the board is in recovery mode" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/lsusb_f.png"/>
</div>

</details>

### Flashear Jetson

**Paso 1:** Extrae el archivo de imagen descargado:

```bash
cd <path-to-image>
sudo tar xpf mfi_xxxx.tar.gz
# For example: sudo tar xpf mfi_recomputer-robo-orin-nano-8g-j401-gmsl-6.2-36.4.3-2026-02-06.tar.gz
# For JetPack 7.2 example: sudo tar xpf mfi_recomputer-robo-orin-nano-8g-j401-gmsl-7.2.0-39.2.0-2026-11-16.tar.gz
```

**Paso 2:** Ejecuta el siguiente comando para flashear el sistema JetPack en el SSD NVMe:

```bash
cd mfi_xxxx
# For example: cd mfi_recomputer-orin-robotics-j401-gmsl
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --massflash 1 --network usb0  --showlogs
```

Si el proceso de flasheo se realiza correctamente, verás la siguiente salida

<div align="center"><img alt="Terminal log of the flash script ending with the message that flashing completed" width ="800" src="https://files.seeedstudio.com/wiki/reComputer-J4012/4.png"/></div>

:::note
El comando de flasheo puede tardar entre 2 y 10 minutos.
:::

**Paso 3:** Conecta el Robotics J401 a una pantalla mediante el adaptador de PD a HDMI si la pantalla admite entrada HDMI, o conéctalo directamente a una pantalla que admita entrada PD mediante el cable PD, y completa la configuración inicial:

<div align="center">
  <img alt="JetPack 6 first-boot configuration wizard on a display connected over HDMI" width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J401/jetpack6_configuration.png"/>
</div>

:::info
Completa la **configuración del sistema** según tus necesidades.
:::

## Uso de las interfaces de hardware

:::info
Si deseas obtener más información sobre las especificaciones detalladas y el uso de las interfaces de hardware, consulta [esta wiki](https://wiki.seeedstudio.com/es/recomputer_jetson_robotics_j401_getting_started/#uso-de-interfaces).
:::

## Preguntas frecuentes

**¿Qué incluye el dispositivo de fábrica?**
JetPack 6.2 con el BSP de Linux de Seeed viene preinstalado, por lo que la unidad arranca en el escritorio de Ubuntu sin necesidad de flashearla. JetPack 7.2 es compatible, pero debe flashearse desde un PC anfitrión.

**¿Qué variantes de módulo puedo pedir?**
Orin Nano 4GB, Orin Nano 8GB, Orin NX 8GB y Orin NX 16GB. Las unidades equipadas con una placa de expansión para cámaras GMSL utilizan una imagen independiente de JetPack 6.2 que incluye el controlador GMSL.

**¿Qué versión de Ubuntu debo usar en el equipo anfitrión para flashear JetPack 7.2?**
Ubuntu 20.04, 22.04 y 24.04 funcionan para el flasheo y los componentes del dispositivo de destino. Ubuntu 24.04 está limitado a esos dos pasos; usa 20.04 o 22.04 si el equipo anfitrión también necesita componentes de desarrollo.

**¿Necesito un paso de recuperación independiente antes de flashear?**
Sí. Coloca el interruptor en modo RESET, conecta el cable de datos USB tipo C al equipo anfitrión y confirma que el módulo aparece en `lsusb` antes de ejecutar el script de flasheo.

**¿Dónde están las asignaciones de pines de las interfaces y los comandos de prueba?**
Se encuentran en la página de interfaces de hardware, enlazada en Recursos relacionados. Incluye M.2 Key M/B/E, CAN y CAN FD, UART, I2C, USB, Ethernet y el conector de 40 pines.

## Recursos relacionados

- [Uso de las interfaces de hardware de reComputer Robotics J401](/es/recomputer_robotics_j401_getting_started/)
- [Usar varias cámaras GMSL en Jetson con la placa de expansión GMSL](/es/multiple_cameras_with_jetson/)
- [Implementar la comunicación EtherCAT en reComputer](/es/recomputer_ethercat_communication/)
- [Página del producto reComputer Robotics J4012](https://www.seeedstudio.com/reComputer-Robotics-J4012-p-6505.html)
- [Repositorio y debates de wiki-documents](https://github.com/Seeed-Studio/wiki-documents/discussions/69)

## Recursos

- [Esquema de la placa portadora reComputer Robotics J401](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20Robotics%20J401_V1.0_SCH_250421.pdf)
- [Hoja de datos de la placa portadora reComputer Robotics J401](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_robotics_J401_datasheet.pdf)
- [Archivo 3D de reComputer Robotics](https://files.seeedstudio.com/products/NVIDIA-Jetson/recomputer_robotics_j401.stp)
- [Documento mecánico de la PCBA de reComputer Robotics](https://files.seeedstudio.com/products/NVIDIA-Jetson/Mechanical_reComputer_Robotics_PCBA.dxf)
- [Catálogo de productos Seeed NVIDIA Jetson](https://files.seeedstudio.com/wiki/Seeed_Jetson/Seeed_NVIDIA_Jetson_Catalog_in_Robotics_and_Edge_AI.pdf)
- [Comparación de Nvidia Jetson](https://www.seeedstudio.com/blog/nvidia-jetson-comparison-nano-tx2-nx-xavier-nx-agx-orin/)
- [Casos de éxito de Seeed Nvidia Jetson](https://www.seeedstudio.com/blog/wp-content/uploads/2023/07/Seeed_NVIDIA_Jetson_Success_Cases_and_Examples.pdf)
- [Resumen de Seeed Jetson en una página](https://files.seeedstudio.com/wiki/Seeed_Jetson/Seeed-Jetson-one-pager.pdf)

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
