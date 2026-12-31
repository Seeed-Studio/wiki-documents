---
description: Los ordenadores de IA en el borde reComputer Super Jetson usan módulos Jetson Orin Nano o NX, ofrecen hasta 157 TOPS y admiten LLM, robótica y Jetpack 6.2.
title: Primeros pasos con reComputer Super
keywords:
  - reComputer Super
  - Primeros pasos con reComputer Super
  - Super
image: https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/super2.webp
slug: /recomputer_jetson_super_getting_started
sku: E2025032601,114110314,114110312,114110313,114110311
last_update:
  date: 11/27/2026
  author: Yaohui
createdAt: '2025-03-26'
updatedAt: '2026-11-27'
url: https://wiki.seeedstudio.com/es/recomputer_jetson_super_getting_started/
---

import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

# Primeros pasos con reComputer Super

<div align="center">
  <img width ="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/super/1.png" alt="Descripción general del producto reComputer Super"/>
</div>

La reComputer Super Serie potencia la reComputer Classic y ofrece un aumento de hasta 1,7 veces en el rendimiento de IA, con 157 TOPS. Incluye modelos con Jetson Orin Nano (11410311, 11410312) y Jetson Orin NX (11410313, 11410314).
Diseñada tanto para desarrollo como para producción, cuenta con una amplia variedad de interfaces, entre ellas M.2 Key E/M, dos puertos Ethernet RJ45, Mini-PCIe, 4xUSB 3.2, HDMI 2.1, 4xCSI y CAN. Con Jetpack 6.2 y el BSP del sistema operativo Linux preinstalados, permite una entrada inmediata al mercado.
También admite sin problemas una amplia gama de marcos de trabajo para LLM e IA física en el borde, como NVIDIA, Hugging Face, ONNX, PyTorch y ROS2/1, e incluso combina estas capacidades multimodales con aplicaciones de robótica para enriquecer el desarrollo de IA física.

:::note
Opciones de personalización disponibles: branding del logotipo, embalaje y flasheo de firmware.
:::

<div class="get_one_now_container" style={{textAlign: 'center'}}>
<a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Super-Bundle.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong></a>
<a class="get_one_now_item" href="https://www.seeedstudio.com/fusion_branding_firmware.html?utm_source=wiki&utm_medium=button" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}>Personaliza ahora ➜</font></span></strong></a>
</div>

## Características principales  

### 🚀 ​**Aumento del rendimiento**  

- ​**Aumento de 1,7 veces en el rendimiento de IA** respecto a reComputer Classic, con ​**157 TOPS**  
- Equipado con ​**Jetson Orin Nano** (modelos: 11410311, 11410312) y ​**Jetson Orin NX** (modelos: 11410313, 11410314)  

### 🔌 ​**Amplia conectividad e interfaces**  

- ​**M.2 Key E/M** + ​**Mini-PCIe** para ampliación  
- ​**Dos puertos Ethernet RJ45** para redes de alta velocidad  
- ​**4x USB 3.2**, ​**HDMI 2.1**, ​**4x CSI** (interfaz serie de cámara)  
- Compatibilidad con ​**bus CAN** para aplicaciones industriales y de robótica  

### 🛠️ ​**Listo para desarrollo y producción**  

- ​**Jetpack 6.2** y ​**BSP del sistema operativo Linux** preinstalados para su implementación inmediata  
- Integración fluida de IA en el borde con los marcos de trabajo:  
  - ​**NVIDIA**, ​**Hugging Face**, ​**ONNX**, ​**PyTorch**  
  - ​**ROS2/1** para aplicaciones de robótica  
- Compatible con el desarrollo de ​**IA multimodal** e ​**IA física**  

### 🤖 ​**Optimizado para IA en el borde y robótica**  

- Combina las capacidades de ​**LLM (modelo de lenguaje de gran tamaño)** con la ​**IA física** en el borde  
- Ideal para robótica, automatización industrial e inferencia de IA en tiempo real  
- Acelera la ​**entrada al mercado** con una pila de software preconfigurada  

:::tip

### ⚠️ Directrices de alimentación y accesorios  

#### 1. ​**Adaptador de corriente**  

- ​**Jetson Orin Nano**: 12V 5A (conector cilíndrico 5525)  
- ​**Jetson Orin NX**: 19V 4.74A (conector cilíndrico 5525)  
- Utiliza siempre ​**adaptadores oficiales** y cumple los requisitos de alimentación.  

#### 2. ​**Cable de alimentación de CA**  

- Utiliza cables de trébol ​**específicos para cada región**.  

#### 3. ​**Accesorios**  

- Utiliza únicamente accesorios ​**recomendados oficialmente** (por ejemplo, cámaras y módulos inalámbricos) para obtener un rendimiento y una compatibilidad óptimos.

:::

## Especificaciones

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <tbody>
    <tr>
      <th colSpan={5} style={{ fontSize: '24px', fontWeight: 'bold' }}>Sistema en módulo Jetson Orin Super</th>
    </tr>
    <tr>
      <th>Especificaciones</th>
      <th>reComputer Super J3010</th>
      <th>reComputer Super J3011</th>
      <th>reComputer Super J4011</th>
      <th>reComputer Super J4012</th>
    </tr>
    <tr>
      <td>Módulo</td>
      <td>NVIDIA Jetson Orin™ Nano 4GB</td>
      <td>NVIDIA Jetson Orin™ Nano 8GB</td>
      <td>NVIDIA Jetson Orin™ NX 8GB</td>
      <td>NVIDIA Jetson Orin™ NX 16GB</td>
    </tr>
    <tr>
      <td>Rendimiento de IA</td>
      <td>34 TOPS</td>
      <td>67 TOPS</td>
      <td>117 TOPS</td>
      <td>157 TOPS</td>
    </tr>
    <tr>
      <td>GPU</td>
      <td>GPU de arquitectura NVIDIA Ampere de 512 núcleos con 16 núcleos Tensor</td>
      <td colSpan={3}>GPU de arquitectura NVIDIA Ampere de 1024 núcleos con 32 núcleos Tensor</td>
    </tr>
    <tr>
      <td>CPU</td>
      <td colSpan={2}>CPU Arm® Cortex®-A78AE v8.2 de 64 bits y 6 núcleos<br />1.5MB L2 + 4MB L3</td>
      <td>CPU Arm® Cortex®-A78AE v8.2 de 64 bits y 6 núcleos 1.5MB L2 + 4MB L3</td>
      <td>CPU Arm® Cortex®-A78AE v8.2 de 64 bits y 8 núcleos 2MB L2 + 4MB L3</td>
    </tr>
    <tr>
      <td>Frecuencia máxima de la CPU</td>
      <td colSpan={2}>1.7 GHz (MAXN_SUPER)</td>
      <td colSpan={2}>2 GHz</td>
    </tr>
    <tr>
      <td>Memoria</td>
      <td>4GB LPDDR5 de 64 bits<br />34 GB/s</td>
      <td>8GB LPDDR5 de 128 bits<br />68 GB/s</td>
      <td>8GB LPDDR5 de 128 bits 102.4GB/s</td>
      <td>16GB LPDDR5 de 128 bits 102.4GB/s</td>
    </tr>
    <tr>
      <td>Acelerador de aprendizaje profundo</td>
      <td colSpan={2}>/</td>
      <td>1x NVDLA v2</td>
      <td>2x NVDLA v2</td>
    </tr>
    <tr>
      <td>Codificador de vídeo</td>
      <td colSpan={2}>1080p30 compatible con 1-2 núcleos de CPU</td>
      <td colSpan={2}>1x 4K60 (H.265) | 3x 4K30 (H.265)<br />6x 1080p60 (H.265) | 12x 1080p30 (H.265)</td>
    </tr>
    <tr>
      <td>Decodificador de vídeo</td>
      <td colSpan={2}>1x 4K60 (H.265)<br />2x 4K30 (H.265)<br />5x 1080p60 (H.265)<br />11x 1080p30 (H.265)</td>
      <td colSpan={2}>1x 8K30 (H.265)<br />2x 4K60 (H.265)<br />4x 4K30 (H.265)<br />9x 1080p60 (H.265)<br />18x 1080p30 (H.265)</td>
    </tr>
    <tr>
      <td>CSI</td>
      <td colSpan={5}>Hasta 4 cámaras<br />(8 mediante canales virtuales)<br />8 carriles MIPI CSI-2<br />D-PHY 2.1 (hasta 20Gbps)</td>
    </tr>
    <tr>
      <td>Características mecánicas</td>
      <td colSpan={5}>69.6mm x 45mm<br />Conector SO-DIMM de 260 pines</td>
    </tr>
    <tr>
      <th colSpan={5} style={{ fontSize: '24px', fontWeight: 'bold' }}>Placa portadora</th>
    </tr>
    <tr>
      <td>Almacenamiento</td>
      <td colSpan={4}>1x M.2 KEY M PCIe (SSD M.2 NVMe 2280 de 128G incluido)</td>
    </tr>
    <tr>
      <td rowSpan={3}>Conectividad de red</td>
      <td>M.2 KEY E</td>
      <td colSpan={3}>1x M.2 Key E para módulo WiFi/Bluetooth</td>
    </tr>
    <tr>
      <td>Mini PCIe</td>
      <td colSpan={3}>1x mini-PCIe para módulo LTE 4G</td>
    </tr>
    <tr>
      <td>Ethernet</td>
      <td colSpan={3}>2x RJ45 Gigabit Ethernet</td>
    </tr>
    <tr>
      <td rowSpan={11}>E/S</td>
      <td >USB</td>
      <td colSpan={3}>4x USB 3.2 tipo A (5Gbps); <br />1x USB 2.0 tipo C (modo dispositivo/depuración);</td>
    </tr>
    <tr>
      <td>Cámara</td>
      <td colSpan={3}>4x MIPI CSI (2 carriles, 15 pines)</td>
    </tr>
    <tr>
      <td>CAN</td>
      <td colSpan={3}>1 x CAN (conector de 4 pines)</td>
    </tr>
    <tr>
      <td>Pantalla</td>
      <td colSpan={3}>1x HDMI 2.1</td>
    </tr>
    <tr>
      <td>Ventilador</td>
      <td colSpan={3}>1x conector de ventilador de 4 pines (5V PWM); <br />1x conector de ventilador de 4 pines (12V PWM);</td>
    </tr>
    <tr>
      <td>Puerto de expansión</td>
      <td colSpan={3}>1x conector de expansión de 40 pines;<br />1x conector de control y UART de 12 pines;</td>
    </tr>
    <tr>
      <td>RTC</td>
      <td colSpan={3}>1x RTC de 2 pines;<br />1x zócalo RTC</td>
    </tr>
    <tr>
      <td>LED</td>
      <td colSpan={3}>2x LED (alimentación y actividad)</td>
    </tr>
    <tr>
      <td>Botón empotrado</td>
      <td colSpan={3}>1x alimentación;<br />1x reinicio;</td>
    </tr>
    <tr>
      <td>Interruptor DIP</td>
      <td colSpan={3}>1x recuperación</td>
    </tr>
    <tr>
      <td>Orificio para antena</td>
      <td colSpan={3}>4x orificios para antena</td>
    </tr>
    <tr>
      <td>Alimentación</td>
      <td colSpan={4}>Conector cilíndrico de CC 5525 de 12-19V </td>
    </tr>
    <tr>
      <td>Versión de Jetpack</td>
      <td colSpan={4}>Jetpack 6.2 </td>
    </tr>
    <tr>
      <td>Dimensiones mecánicas</td>
      <td colSpan={4}>130mm x 120mm x 66mm</td>
    </tr>
    <tr>
      <td>Instalación</td>
      <td colSpan={4}>Escritorio, montaje en pared</td>
    </tr>
    <tr>
      <td>Temperatura de funcionamiento</td>
      <td colSpan={4}>-10℃~60℃</td>
    </tr>
    <tr>
      <td>Garantía</td>
      <td colSpan={4}>2 años</td>
    </tr>
    <tr>
      <td>Certificación</td>
      <td colSpan={4}>CE,FCC,RoHS,REACH,Telec, KC, prueba de vibración (GB/T 2423)</td>
    </tr>
  </tbody>
</table>
</div>

## Explorador 3D interactivo

Explora la reComputer Super Serie en un visor 3D interactivo. Gira el dispositivo, inspecciona las interfaces de hardware, consulta el despiece y obtén más información sobre los módulos compatibles.

<div
  style={{
    width: '100%',
    height: 'clamp(620px, 70vw, 760px)',
    overflow: 'hidden',
    border: '1px solid #4a525b',
    borderRadius: '12px',
    margin: '24px 0',
    background: '#0b1015'
  }}
>
  <iframe
    src="https://youjiang.cloud/?embed=1#viewer"
    title="reComputer Super Series Interactive 3D Explorer"
    loading="lazy"
    allow="fullscreen"
    allowFullScreen
    scrolling="no"
    style={{
      width: '100%',
      height: '100%',
      border: 0,
      display: 'block'
    }}
  />
</div>

<div align="center">
  <a
    href="https://youjiang.cloud/#viewer"
    target="_blank"
    rel="noopener noreferrer"
  >
    Abrir el explorador 3D en una ventana nueva ↗
  </a>
</div>

## Uso de las interfaces de hardware

:::info
Para consultar las especificaciones detalladas y las instrucciones de cada interfaz de hardware, consulta [la guía de uso de las interfaces de hardware](https://wiki.seeedstudio.com/es/recomputer_jetson_super_hardware_interfaces_usage/).
:::

## Flashear el sistema operativo JetPack

### Módulos compatibles

- [Módulo NVIDIA® Jetson Orin™ Nano de 4GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-4GB-Module-p-5553.html)
- [Módulo NVIDIA® Jetson Orin™ Nano de 8GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-8GB-Module-p-5551.html?___store=retailer)
- [Módulo NVIDIA® Jetson Orin™ NX de 8GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-8GB-p-5522.html)
- [Módulo NVIDIA® Jetson Orin™ NX de 16GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-16GB-p-5523.html)

### Requisitos previos

- PC anfitrión con Ubuntu
- reComputer Super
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

Aquí debemos descargar en nuestro PC con Ubuntu la imagen del sistema correspondiente al módulo Jetson que estamos utilizando:

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>Versión de JetPack</th>
      <th>Módulo Jetson</th>
      <th>Enlace de descarga 1</th>
      <th>SHA256</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowSpan={4}>7.2</td>
      <td>Orin Nano 4GB (J3010)</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQAJ2OWc4JSuQZqSDwD2wpS3AfJ6gxAYvPIZebMV_qwSMRE">Descargar</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>7ca15e6d7a5d56edaf14ba6c89653da8ab5c9609cbc8b0e7122bad32a4906a9d</td>
    </tr>
    <tr>
      <td>Orin Nano 8GB (J3011)</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQCgyfuv-RpyRK3mKZFIPHL7AcKf11k-PWbWEbgSXoOpdpw">Descargar</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>f52939a539a01ca33cd930760d3cec405950df8c70959da3d3623a9a56f1ae77</td>
    </tr>
    <tr>
      <td>Orin NX 8GB (J4011)</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQCZU-s3PwuVRa0LXRyQJA16ASqYNUzgf4k7BwvsISfgcUk">Descargar</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>4c89e708fd7432916b3dc305bb164ba3a35b6d685235aa2e75860b2ce0fa081d</td>
    </tr>
    <tr>
      <td>Orin NX 16GB (J4012)</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQAsDMK2qkVTSL_4ASUPHHVOAbVsMniSE0fEKJMvMDVT7aw">Descargar</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>b8f2b2d096bf96c11f31d0db110a854330db58f0959948b302cc3081a0144c55</td>
    </tr>
    <tr>
      <td rowSpan={4}>6.2</td>
      <td> Orin Nano 4GB</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQC_1-Pv5_FDR4n5j9gQV5KQAZ_mvUQAiacz_5QTE0xdeQ8?e=LkQBPH">Descargar</a></td>
      <td>7a1f2085f50d77e5d86d3f01ccdc1255<br />c90a7c7d22a6ab7e4c4e3263e3148670</td>
    </tr>
    <tr>
      <td>Orin Nano 8GB</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQCkqeSMa1GUQ57Y0K-pz0GtAYgobLanXDHP_d-rJIAzkcY?e=VqEnca">Descargar</a></td>
      <td>d26cbf4e16b9d5879e4b737754f65bb0<br />ea485b98760a1aa0657e07054efd8877</td>
    </tr>
    <tr>
      <td>Orin NX 8GB</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQAuSOue4x97QKJGLUkBabdzAamlCy6twJd68P69GlaTzws?e=hw82Sw">Descargar</a></td>
      <td>55a559dc6736650d45c2d787265c7e2c<br />36cd2d7f233ae58b00364aec7d82455c</td>
    </tr>
    <tr>
      <td>Orin NX 16GB</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQAdI1ka4kNkRb8wipNloxXOAUAyCwTYci47z_eLpjvh1iQ?e=9YQ5nm">Descargar</a></td>
      <td>51f816d57dedd6e2305acd0ae8e0ffdc<br />19aec7319e351b7a70489f7eab8d69c6</td>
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

### Entrar en el modo de recuperación forzada

:::info
Antes de continuar con los pasos de instalación, debemos asegurarnos de que la placa esté en modo de recuperación forzada.
:::

<details>

<summary> Paso a paso </summary>

**Paso 1.** Coloca el interruptor en la posición RESET.

<div align="center">
  <img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/flash.jpg" alt="Procedimiento de flasheo en modo de recuperación forzada"/>
</div>

**Paso 2.** Enciende el reComputer Super conectando el cable de alimentación.

**Paso 3.** Conecta el Super al PC anfitrión con Ubuntu mediante un cable USB tipo C para transmisión de datos.

**Paso 4.** En el PC anfitrión con Linux, abre una ventana de terminal e introduce el comando `lsusb`. Si el resultado contiene una de las siguientes salidas, según el SoM Jetson que utilices, la placa está en modo de recuperación forzada.

- Para Orin NX 16GB: **0955:7323 NVidia Corp**
- Para Orin NX 8GB: **0955:7423 NVidia Corp**
- Para Orin Nano 8GB: **0955:7523 NVidia Corp**
- Para Orin Nano 4GB: **0955:7623 NVidia Corp**

La siguiente imagen corresponde a Orin Nano 8GB

<div align="center">
  <img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/lsusb_f.png" alt="salida de terminal de lsusb que muestra el dispositivo de recuperación NVIDIA"/>
</div>

</details>

### Flashear Jetson

**Paso 1:** Extrae el archivo de imagen descargado:

```bash
cd <path-to-image>
sudo tar xpf mfi_xxxx.tar.gz
# For JetPack 6.2 example: sudo tar xpf mfi_recomputer-super-orin-nx-16g-j401-6.2-36.4.3-2026-02-05.tar.gz
# For JetPack 7.2 example: sudo tar xpf mfi_recomputer-super-orin-nx-16g-j401-7.2.0-39.2.0-2026-11-19.tar.gz
```

**Paso 2:** Ejecuta el siguiente comando para flashear el sistema JetPack en el SSD NVMe:

```bash
cd mfi_xxxx
# For example: cd mfi_recomputer-orin-super-j401
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --massflash 1 --network usb0  --showlogs
```

Verás la siguiente salida si el proceso de flasheo se completa correctamente

<div align="center"><img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-J4012/4.png" alt="Comando de terminal cd mfi_recomputer-orin-super-j401"/></div>

:::note
El comando de flasheo puede tardar entre 2 y 10 minutos.
:::

**Paso 3:** Conecta el monitor mediante un cable HDMI y completa la configuración inicial del sistema reComputer Super:

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J401/jetpack6_configuration.png" alt="Configuración de JetPack 6 para reComputer Orin Super J401"/>
</div>

:::info
Completa la **configuración del sistema** según tus necesidades.
:::

## Uso de las interfaces de hardware

:::info
Si deseas obtener más información sobre las especificaciones detalladas y el uso de las interfaces de hardware, consulta [esta wiki](https://wiki.seeedstudio.com/es/recomputer_jetson_super_hardware_interfaces_usage/).
:::

## Recursos

- [Ficha técnica de reComputer Super](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_super_user_manual.pdf)
- [Esquema](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20Super%20J401_v1.0_SCH_PDF_250401.pdf)
- [Archivo 3D](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20Super%20J401.stp)
- [Documento mecánico-reComputer Super](https://files.seeedstudio.com/products/NVIDIA-Jetson/Mechanical_reComputer_Super.dxf)
- [Documento mecánico-reComputer Super PCBA](https://files.seeedstudio.com/products/NVIDIA-Jetson/Mechanical_reComputer_Super_PCBA.dxf)
- [Casos de éxito de Seeed Nvidia Jetson](https://www.seeedstudio.com/blog/wp-content/uploads/2023/07/Seeed_NVIDIA_Jetson_Success_Cases_and_Examples.pdf)
- [Resumen de Seeed Jetson](https://files.seeedstudio.com/wiki/Seeed_Jetson/Seeed-Jetson-one-pager.pdf)

<JetsonLeadQuote
  buttonText="Request Quote of Customization"
  imageSrc="https://files.seeedstudio.com/wiki/JetsonLeadQuote-Component/NVIDIA_Jetson.jpg"
  imageAlt="Request Quote for Jetson"
  triggerValue={typeof window !== 'undefined' ? window.location.href : ''}
/>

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
