---
description: 'Primeros pasos con el sistema completo reComputer J601: configuraciones Jetson AGX Thor, descripción del hardware y flasheo de JetPack 7.2.'
title: Primeros pasos con reComputer J601
keywords:
  - reComputer J601
  - AGX Thor
  - Jetson
  - Ordenador de IA en el borde
  - Robótica
image: https://files.seeedstudio.com/wiki/other/recomputer-j6015-cover.png
slug: /jetson/recomputer_j601/getting_started
last_update:
  date: 12/03/2026
  author: Dayu
createdAt: '2026-12-02'
updatedAt: '2026-12-03'
url: https://wiki.seeedstudio.com/es/jetson/recomputer_j601/getting_started/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import JetsonProductDocNav from '@site/src/components/jetson/JetsonProductDocNav';
import {recomputerJ601DocNav} from '@site/src/data/jetson/productDocNavigation';

# Primeros pasos con reComputer J601

<JetsonProductDocNav {...recomputerJ601DocNav} />

<div className="jetson-product-page">

<section className="jetson-product-hero">
  <div>
    <span className="jetson-product-eyebrow">Robótica e IA física · NVIDIA Jetson AGX Thor</span>
    <h2>Incorpora Jetson AGX Thor a tu sistema robótico</h2>
    <p>El reComputer J601 es un ordenador de IA en el borde con carcasa, basado en la placa portadora J601 y NVIDIA Jetson AGX Thor. Sus configuraciones T5000 y T4000 combinan conectividad multicámara, Ethernet de alta velocidad y E/S aisladas para robótica, destinadas a la percepción, la fusión de sensores y el desarrollo de IA incorporada.</p>
    <div className="jetson-product-actions">
      {/* TODO: Replace the store search with the complete-system product URL when available. */}
      <a className="jetson-product-button" href="https://www.seeedstudio.com/catalogsearch/result/?q=reComputer%20J6015" target="_blank" rel="noopener noreferrer">Compra uno · reComputer J6015 ↗</a>
      <a className="jetson-product-button jetson-product-button--secondary" href="#flashear-jetpack">Empieza con JetPack ↓</a>
    </div>
  </div>
  <div className="jetson-product-hero-media">
    <img src="https://files.seeedstudio.com/wiki/other/recomputer-j6015-cover.png" alt="reComputer J6015 complete system with NVIDIA Jetson AGX Thor" />
  </div>
</section>

<div className="jetson-product-fact-grid">
  <div className="jetson-product-fact"><strong>Hasta 2070 TFLOPS</strong><span>Rendimiento de IA con un módulo Jetson AGX Thor T5000</span></div>
  <div className="jetson-product-fact"><strong>Hasta 4× 10GbE</strong><span>Cuatro puertos RJ45 con T5000; tres con T4000</span></div>
  <div className="jetson-product-fact"><strong>Hasta 8× GMSL2</strong><span>Entrada multicámara mediante dos placas de expansión GMSL</span></div>
  <div className="jetson-product-fact"><strong>19–48 V CC</strong><span>Entrada de amplio rango mediante un conector de alimentación XT30</span></div>
</div>

## Elige tu configuración Jetson

Elige la configuración que se ajuste a tus requisitos de cómputo y conectividad. **J6015 utiliza Jetson AGX Thor T5000**, mientras que **J6014 utiliza Jetson AGX Thor T4000**. Al volver a flashear, selecciona el paquete BSP correspondiente al módulo instalado en tu sistema.

<div className="jetson-product-variant-grid">
  <article className="jetson-product-variant-card">
    <span className="jetson-product-variant-badge">Configuración T5000</span>
    <h3>reComputer J6015</h3>
    <p>Utiliza el BSP de T5000 para la configuración con cuatro puertos 10GbE activos y cuatro interfaces CAN aisladas.</p>
    <div className="jetson-product-variant-metrics"><span>AGX Thor T5000</span><span>4× 10GbE</span><span>4× CAN FD</span></div>
  </article>
  <article className="jetson-product-variant-card">
    <span className="jetson-product-variant-badge">Configuración T4000</span>
    <h3>reComputer J6014</h3>
    <p>Utiliza el BSP de T4000 para la configuración con tres puertos 10GbE activos y dos interfaces CAN aisladas.</p>
    <div className="jetson-product-variant-metrics"><span>AGX Thor T4000</span><span>3× 10GbE</span><span>2× CAN FD</span></div>
  </article>
</div>

Referencias de los módulos: [NVIDIA Jetson AGX Thor T5000](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Thor-T5000-Module-p-6938.html) y [NVIDIA Jetson AGX Thor T4000](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Thor-T4000-Module-p-6939.html).

## Por qué elegir reComputer J601

<div className="jetson-product-feature-grid">
  <div className="jetson-product-feature"><strong>Percepción multicámara</strong><span>Las placas de expansión GMSL admiten hasta ocho cámaras GMSL2 para percepción del entorno y fusión de sensores.</span></div>
  <div className="jetson-product-feature"><strong>Redes de alta velocidad</strong><span>Hasta cuatro conexiones RJ45 10GbE transportan datos entre sensores, nodos de cómputo y sistemas de desarrollo.</span></div>
  <div className="jetson-product-feature"><strong>E/S para robótica</strong><span>Las interfaces aisladas CAN FD, RS-232/422/485, I2C, I2S y E/S digitales conectan controladores, sensores y actuadores.</span></div>
  <div className="jetson-product-feature"><strong>Expansión modular</strong><span>M.2 Key M admite un SSD NVMe 2280; Key E y Key B admiten módulos Wi-Fi/Bluetooth y 4G/5G compatibles.</span></div>
  <div className="jetson-product-feature"><strong>Conectividad para desarrollo</strong><span>Cuatro puertos USB 3.2 tipo A y HDMI 2.1 permiten conectar periféricos y una pantalla, con puertos USB-C independientes para depuración y recuperación.</span></div>
  <div className="jetson-product-feature"><strong>Flujos de trabajo de IA física</strong><span>Desarrolla sobre Jetson con frameworks como NVIDIA Isaac, ROS, PyTorch y Hugging Face, siguiendo los requisitos de plataforma de cada framework.</span></div>
</div>

## Especificaciones

La plataforma J601 proporciona las siguientes interfaces. La conectividad Wi-Fi/Bluetooth y celular requiere módulos de expansión compatibles; las cámaras GMSL y los cables de derivación deben ser compatibles con el hardware de expansión GMSL instalado.

<div className="jetson-product-table-wrap">
<table>
  <thead><tr><th scope="col">Interfaz / Propiedad</th><th scope="col">reComputer J601</th></tr></thead>
  <tbody>
    <tr>
      <td>Configuración Jetson</td>
      <td>J6015: NVIDIA Jetson AGX Thor T5000<br />J6014: NVIDIA Jetson AGX Thor T4000</td>
    </tr>
    <tr>
      <td>Pantalla</td>
      <td>1x HDMI 2.1</td>
    </tr>
    <tr>
      <td>USB</td>
      <td>4x USB 3.2 tipo A (10 Gbps, anfitrión), 1x USB 2.0 tipo C (depuración), 1x USB 3.0 tipo C (recuperación)</td>
    </tr>
    <tr>
      <td>Ethernet</td>
      <td>4x RJ45 10GbE con T5000; 3x RJ45 10GbE con T4000</td>
    </tr>
    <tr>
      <td>M.2 Key M</td>
      <td>1x M.2 Key M para SSD PCIe Gen 4 NVMe 2280</td>
    </tr>
    <tr>
      <td>M.2 Key E</td>
      <td>1x M.2 Key E para módulo Wi-Fi M.2 2230</td>
    </tr>
    <tr>
      <td>M.2 Key B</td>
      <td>1x M.2 Key B para módulo 4G/5G</td>
    </tr>
    <tr>
      <td>Serie</td>
      <td>1x RS-232/422/485 (conector DB9)</td>
    </tr>
    <tr>
      <td>Puertos JST</td>
      <td>4x CAN con T5000 o 2x CAN con T4000, 1x RS-485, 1x I2S, 1x I2C, 4x GPI y 4x GPO</td>
    </tr>
    <tr>
      <td>Audio</td>
      <td>1x entrada de micrófono y 1x salida de audio</td>
    </tr>
    <tr>
      <td>Conexión interna del ventilador</td>
      <td>1x conector de ventilador de 4 pines (12 V PWM)</td>
    </tr>
    <tr>
      <td>Conexión interna RTC</td>
      <td>1x conector RTC de 2 pines</td>
    </tr>
    <tr>
      <td>LED</td>
      <td>Indicadores de alimentación, actividad de almacenamiento y RGB controlable por el usuario</td>
    </tr>
    <tr>
      <td>Botones</td>
      <td>1x botón de recuperación y 1x botón de reinicio</td>
    </tr>
    <tr>
      <td>GMSL</td>
      <td>2x conectores Mini-Fakra para hasta 8x cámaras GMSL2</td>
    </tr>
    <tr>
      <td>Alimentación</td>
      <td>XT30, de 19 V a 48 V CC</td>
    </tr>
    <tr>
      <td>JetPack</td>
      <td>BSP de JetPack 7.2 (L4T 39.2.0) disponible en esta guía</td>
    </tr>
  </tbody>
</table>
</div>

## Descripción general del hardware

<div className="jetson-product-hardware-gallery">
  <figure>
    {/* TODO: Add the J601 complete-system front-view image when uploaded. */}
    <div style={{aspectRatio: '16 / 9'}} aria-hidden="true" />
    <figcaption>Vista frontal</figcaption>
  </figure>
  <figure>
    {/* TODO: Add the J601 complete-system rear-view image when uploaded. */}
    <div style={{aspectRatio: '16 / 9'}} aria-hidden="true" />
    <figcaption>Vista posterior</figcaption>
  </figure>
  <figure>
    {/* TODO: Add the J601 complete-system side-view image when uploaded. */}
    <div style={{aspectRatio: '16 / 9'}} aria-hidden="true" />
    <figcaption>Vista lateral</figcaption>
  </figure>
</div>

| Indicador | Color | Función |
| --- | --- | --- |
| PWR | Verde | Indicador de alimentación |
| ACT / SSD | Verde | Indicador de actividad de almacenamiento |
| USR | RGB | LED de estado controlable por el usuario |

Para consultar las asignaciones de pines de los conectores, el cableado, las pruebas de interfaces y el control del LED RGB, abre [Hardware y E/S](/es/jetson/recomputer_j601/hardware_and_interface_usage/).

## Flashear JetPack

Este procedimiento instala **JetPack 7.2 (L4T 39.2.0)** en el SSD NVMe del sistema reComputer J601. El sistema utiliza el mismo BSP específico del módulo que la placa portadora J601. Elige el BSP correspondiente al módulo instalado: **J6015 para T5000** o **J6014 para T4000**. Ambas configuraciones también están disponibles en la [guía de flasheo de JetPack](/es/flash/jetpack_to_selected_product/).

:::caution
El flasheo borra los datos del SSD NVMe de destino. Haz una copia de seguridad de los datos importantes antes de comenzar y mantén conectados la alimentación y el USB hasta que finalice el flasheo.
:::

<div className="jetson-product-step-flow">

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">1</span>
  <div className="jetson-product-step-content">
    <h3>Prepara el equipo</h3>
    <p className="jetson-product-step-label">Paso 1 · Prepara el equipo anfitrión Ubuntu y el hardware de destino</p>

Prepara el siguiente equipo:

- Sistema reComputer J601 con su módulo Jetson AGX Thor T5000 o T4000 instalado
- SSD NVMe M.2 2280 instalado en el sistema
- Fuente de alimentación de 19–48 V CC conectada mediante XT30
- PC anfitrión físico con Ubuntu **22.04 o 24.04** y **al menos 220 GB** de almacenamiento libre
- Cable USB tipo C de **datos**
- Pantalla HDMI, teclado y ratón para el primer arranque

:::tip
Un equipo anfitrión con Ubuntu nativo ofrece la experiencia de flasheo más fiable. Seeed Jetson DevelopTool también admite Windows mediante WSL2; sigue su [guía de instalación](/es/jetson_developtool_installation/) para configurar el equipo anfitrión.
:::

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">2</span>
  <div className="jetson-product-step-content">
    <h3>Entra en el modo de recuperación forzada</h3>
    <p className="jetson-product-step-label">Paso 2 · Conecta el puerto USB-C de recuperación y verifica el módulo</p>

1. Con el sistema apagado, conecta el PC anfitrión al **puerto USB Type-C Device (recuperación/flasheo)** de la carcasa. El puerto USB Type-C **Debug** es un conector independiente. Estos corresponden a J4 y J3 en la placa portadora interna, respectivamente.

   <img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/other/J601-flash-port.png" alt="reComputer J601 front panel with the Device USB-C port highlighted for flashing" loading="lazy" />

2. Introduce una punta fina, como una herramienta de extracción de SIM, en el orificio marcado **REC** y mantén pulsado el botón empotrado **RECOVERY** que se encuentra en su interior.

   <img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/other/J601-recovery-button.png" alt="reComputer J601 rear panel with the REC pinhole highlighted; use a thin pin to press and hold the recovery button inside" loading="lazy" />

3. Mientras mantienes pulsado **RECOVERY**, conecta la fuente de alimentación de 19–48 V CC mediante XT30.
4. Espera dos segundos después de conectar la alimentación, suelta **RECOVERY** y retira la punta.
5. Ejecuta el siguiente comando en el equipo anfitrión con Ubuntu:

```bash
lsusb
```

| Configuración | Módulo | ID USB de recuperación esperado |
| --- | --- | --- |
| J6015 | AGX Thor T5000 | `0955:7026 NVIDIA Corp.` |
| J6014 | AGX Thor T4000 | `0955:7226 NVIDIA Corp.` |

<img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/Getting_Start/robotics_j601_carrier_board_getting_started_02.jpg" alt="Ubuntu host lsusb output while a J601 is in Force Recovery Mode" loading="lazy" />

Si no aparece el ID esperado, comprueba el cable de datos y el puerto de recuperación y, a continuación, repite la secuencia de recuperación antes de continuar.

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">3</span>
  <div className="jetson-product-step-content">
    <h3>Prepara el BSP correspondiente</h3>
    <p className="jetson-product-step-label">Paso 3 · Elige el flasheo mediante software o línea de comandos</p>

<Tabs groupId="j601-flashing-method">
<TabItem value="software" label="Flasheo mediante software" default>

Instala e inicia [Seeed Jetson DevelopTool](/es/jetson_developtool_installation/) y, a continuación, prepara el firmware:

1. Abre **Flash Center** y selecciona **reComputer J601** y **JetPack 7.2 (L4T 39.2.0)**.

<img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/Getting_Start/robotics_j601_carrier_board_getting_started_07.jpg" alt="Jetson DevelopTool Flash Center with reComputer J601 selected" loading="lazy" />

2. Comprueba las conexiones de recuperación y alimentación del **sistema completo** del paso 2. La ilustración del cableado de la placa portadora de la herramienta sirve como referencia para las conexiones eléctricas; utiliza el puerto Device y el botón RECOVERY del sistema.

3. Haz clic en **Detect Device**, confirma el módulo instalado y haz clic en **Next**.

<img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/Getting_Start/robotics_j601_carrier_board_getting_started_09.jpg" alt="Jetson DevelopTool detecting the AGX Thor module" loading="lazy" />

4. Haz clic en **Download / Prepare BSP**. La herramienta descarga el firmware, verifica su suma de comprobación SHA-256 y extrae el paquete.

<img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/Getting_Start/robotics_j601_carrier_board_getting_started_10.jpg" alt="Jetson DevelopTool downloading and preparing the J601 BSP" loading="lazy" />

<details>
<summary>Ver el tutorial de flasheo con Jetson DevelopTool</summary>

<div className="video-container" style={{paddingBottom: '56.25%'}}>
  <iframe src="https://www.youtube.com/embed/O2rlSOdYujE" title="Flash JetPack on reComputer J601 with Seeed Jetson DevelopTool" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
</div>

</details>

</TabItem>
<TabItem value="command-line" label="Flasheo mediante línea de comandos">

Descarga el paquete BSP **específico para el módulo** que aparece a continuación. El archivo es grande; la descarga puede tardar unos 60 minutos. Espera a que termine la descarga antes de extraerlo.

<Tabs groupId="j601-thor-module">
<TabItem value="t5000" label="AGX Thor T5000 (J6015)" default>

<div className="jetson-product-table-wrap">
<table style={{textAlign: 'center', tableLayout: 'fixed', width: '100%'}}>
  <colgroup>
    <col style={{width: '18%'}} />
    <col style={{width: '22%'}} />
    <col style={{width: '20%'}} />
    <col style={{width: '14%'}} />
    <col style={{width: '26%'}} />
  </colgroup>
  <thead>
    <tr>
      <th>Versión de JetPack</th>
      <th>Módulo Jetson</th>
      <th>Producto</th>
      <th>Enlace de descarga</th>
      <th>SHA256</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>7.2 (L4T 39.2.0)</td>
      <td>AGX Thor T5000</td>
      <td>reComputer J6015</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQDYMOUFinK_QZYbge1V0xF-AZG0-7Ny1mrfgxAEqBWVhsc?e=upvrXo" target="_blank" rel="noopener noreferrer">Descargar</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>4c8a5832dcaf9e12220c3ffd6767142f6240a6f5427f46b1157470cd4f5d0fc1</td>
    </tr>
  </tbody>
</table>
</div>

</TabItem>
<TabItem value="t4000" label="AGX Thor T4000 (J6014)">

<div className="jetson-product-table-wrap">
<table style={{textAlign: 'center', tableLayout: 'fixed', width: '100%'}}>
  <colgroup>
    <col style={{width: '18%'}} />
    <col style={{width: '22%'}} />
    <col style={{width: '20%'}} />
    <col style={{width: '14%'}} />
    <col style={{width: '26%'}} />
  </colgroup>
  <thead>
    <tr>
      <th>Versión de JetPack</th>
      <th>Módulo Jetson</th>
      <th>Producto</th>
      <th>Enlace de descarga</th>
      <th>SHA256</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>7.2 (L4T 39.2.0)</td>
      <td>AGX Thor T4000</td>
      <td>reComputer J6014</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQBcPWA50D5YQIFRs0pqO3TfARqWLTP8vojwRHqRRQ3mRFM?e=6giDHc" target="_blank" rel="noopener noreferrer">Descargar</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>c26f82d07c5e21f9907c48aebdd217fbbcfdf45f0c9902f4b648721ec39d8c38</td>
    </tr>
  </tbody>
</table>
</div>

</TabItem>
</Tabs>

En el equipo anfitrión con Ubuntu, verifica el archivo descargado y compara el resultado completo con la suma de comprobación de tu módulo:

```bash
sha256sum <downloaded-archive.tar.gz>
```

</TabItem>
</Tabs>

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">4</span>
  <div className="jetson-product-step-content">
    <h3>Flashea el SSD NVMe</h3>
    <p className="jetson-product-step-label">Paso 4 · Utiliza el mismo método de flasheo y la misma selección de módulo</p>

<Tabs groupId="j601-flashing-method">
<TabItem value="software" label="Flasheo mediante software" default>

Haz clic en **Start Flash** en Jetson DevelopTool y espera a que la interfaz indique que el proceso se ha completado correctamente. Mantén conectados la fuente de alimentación y el cable de datos USB durante todo el proceso.

</TabItem>
<TabItem value="command-line" label="Flasheo mediante línea de comandos">

Extrae el archivo en el equipo anfitrión con Ubuntu y, a continuación, ejecuta el comando correspondiente al módulo instalado.

<Tabs groupId="j601-thor-module">
<TabItem value="t5000" label="AGX Thor T5000 (J6015)" default>

```bash
cd <path-to-image>
sudo tar xpf mfi_recomputer-thor-carrier-j6015-7.2.0-39.2.0-2026-11-20.tar.gz
cd mfi_recomputer-thor-carrier-j6015
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --network usb0 recomputer-thor-carrier-j6015 external
```

</TabItem>
<TabItem value="t4000" label="AGX Thor T4000 (J6014)">

```bash
cd <path-to-image>
sudo tar xpf mfi_recomputer-thor-carrier-j6014-7.2.0-39.2.0-2026-11-20.tar.gz
cd mfi_recomputer-thor-carrier-j6014
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --network usb0 recomputer-thor-carrier-j6014 external
```

</TabItem>
</Tabs>

El comando de flasheo suele tardar entre 2 y 10 minutos. Espera a que el terminal indique que el flasheo se ha completado correctamente.

<img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/reComputer-J4012/4.png" alt="Example terminal output after successful Jetson flashing" loading="lazy" />

</TabItem>
</Tabs>

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">5</span>
  <div className="jetson-product-step-content">
    <h3>Completa el primer arranque</h3>
    <p className="jetson-product-step-label">Paso 5 · Configura Ubuntu y comprueba tus interfaces</p>

Conecta la pantalla HDMI, el teclado y el ratón, y completa la configuración inicial del sistema Ubuntu. Si la pantalla de configuración no aparece después del flasheo, apaga y vuelve a encender el sistema una vez que la herramienta de flasheo indique que el proceso se ha completado correctamente.

<img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J401/jetpack6_configuration.png" alt="Example Jetson Ubuntu first-boot configuration screen" loading="lazy" />

Continúa con [Hardware y E/S](/es/jetson/recomputer_j601/hardware_and_interface_usage/) para verificar tus periféricos, o abre la [vista previa de la aplicación](#aplicaciones). Las fuentes del árbol de dispositivos y del BSP de la placa portadora de Seeed están disponibles en [Linux_for_Tegra](https://github.com/Seeed-Studio/Linux_for_Tegra).

  </div>
</section>

</div>

## Aplicaciones

<div className="jetson-product-application-grid">
  <article className="jetson-product-application-card">
    <a className="jetson-product-application-cover" href="/es/jetson/recomputer_j601/application/" aria-label="Open the reComputer J601 application preview">
      <img src="https://files.seeedstudio.com/wiki/other/J601-demo-cover.png" alt="reComputer J601 robotics application preview" loading="lazy" />
    </a>
    <div className="jetson-product-application-body">
      <div className="jetson-product-application-labels" aria-label="Application capabilities"><span>Robótica</span><span>IA física</span></div>
      <h3><a href="/es/jetson/recomputer_j601/application/">Aplicación de reComputer J601</a></h3>
      <p>Consulta la vista previa de la página de la aplicación J601. La guía de implementación estará disponible próximamente.</p>
    </div>
  </article>
</div>

## Recursos

Utiliza estos recursos para el desarrollo de la placa portadora interna J601 y del BSP. Los archivos mecánicos de la placa portadora describen la placa, no la carcasa del sistema completo.

<div className="jetson-product-resource-grid">
  <a className="jetson-product-resource-card" href="https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_J601_datasheet.pdf" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">PDF</span>
    <span className="jetson-product-resource-copy"><strong>Hoja de datos de la placa portadora</strong><small>Asignación de pines de los conectores, límites eléctricos y especificaciones de la placa</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
  <a className="jetson-product-resource-card" href="https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20J601%20Carrier%20Board_V1.0_SCH_260612.pdf" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">SCH</span>
    <span className="jetson-product-resource-copy"><strong>Esquema de la placa portadora</strong><small>Circuitos y enrutamiento de señales de J601 V1.0</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
  <a className="jetson-product-resource-card" href="https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_J601.stp" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">3D</span>
    <span className="jetson-product-resource-copy"><strong>Modelo 3D de la placa portadora</strong><small>Modelo STEP de la placa interna como referencia para la integración</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
  <a className="jetson-product-resource-card" href="https://github.com/Seeed-Studio/Linux_for_Tegra" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">GIT</span>
    <span className="jetson-product-resource-copy"><strong>Código fuente de Linux_for_Tegra</strong><small>Fuentes del BSP y del árbol de dispositivos de Seeed Jetson</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
  <a className="jetson-product-resource-card" href="https://files.seeedstudio.com/wiki/Seeed_Jetson/Seeed-NVIDIA_Jetson_Catalog_V1.4.pdf" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">PDF</span>
    <span className="jetson-product-resource-copy"><strong>Catálogo de productos Jetson</strong><small>Explora los productos Seeed NVIDIA Jetson</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
  <a className="jetson-product-resource-card" href="https://www.seeedstudio.com/blog/wp-content/uploads/2023/07/Seeed_NVIDIA_Jetson_Success_Cases_and_Examples.pdf" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">CASOS</span>
    <span className="jetson-product-resource-copy"><strong>Casos de éxito de Jetson</strong><small>Ejemplos de implementación en aplicaciones de IA en el borde</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
  <a className="jetson-product-resource-card" href="https://files.seeedstudio.com/wiki/reComputer-Jetson/seeed_jetson_agx_new_series.pdf" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">PDF</span>
    <span className="jetson-product-resource-copy"><strong>Resumen de Jetson AGX</strong><small>Descripción general de la plataforma Seeed Jetson AGX</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
</div>

## Soporte técnico y debate sobre productos


¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintas opciones de soporte y garantizar que tu experiencia con nuestros productos sea lo más fluida posible.

<div className="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" className="button_forum" aria-label="Seeed community forum"></a>
<a href="https://www.seeedstudio.com/contacts" className="button_email" aria-label="Contact Seeed support"></a>
</div>

<div className="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" className="button_discord" aria-label="Seeed Discord community"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion" aria-label="Wiki product discussion"></a>
</div>

</div>
