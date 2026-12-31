---
description: Tutorial de tarjetas SD para Wio Tracker L2 Serie. Incluye el formateo, la generación y la instalación de mapas
title: Usar una tarjeta SD para mapas
keywords:
  - Meshtastic
  - Wio Tracker L2
  - MUI
image: https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/L2First.png
slug: /l2_sd_card
sku: 100029766
sidebar_position: 1
last_update:
  date: 3/13/2026
  author: Michelle Huang
createdAt: '2025-06-17'
updatedAt: '2026-11-12'
url: https://wiki.seeedstudio.com/es/l2_sd_card/
---

import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Los mapas sin conexión permiten que **Wio Tracker L2** muestre teselas de mapas localmente sin conexión a Internet. Esto resulta útil al operar en zonas remotas o lugares con cobertura de red limitada.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/OfflineMapL2.png" alt="pir" width={600} height="auto" /></p>

## Requisitos previos

Prepara los siguientes elementos antes de comenzar.

### Hardware

- Wio Tracker L2
- Tarjeta microSD (capacidad: **8 GB–32 GB**, sistema de archivos: **FAT32**)
- Ordenador
- Lector de tarjetas microSD

### Software

- Firmware de Meshtastic
- Paquete de mapas sin conexión

:::tip

Si MUI no está instalado en tu dispositivo, completa primero la instalación del firmware.

:::

## Preparar la tarjeta microSD

### Paso 1. Formatear la tarjeta microSD

[Haz clic aquí](https://www.sdcard.org/downloads/formatter/) para descargar la herramienta de formateo:

Después de instalar el software:

1. Inserta la tarjeta microSD en el lector de tarjetas.
2. Abre **SD Memory Card Formatter**.
3. Selecciona tu tarjeta microSD.
4. Elige `Quick format`
5. Haz clic en **Format**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/SDCardFormat.png" alt="pir" width={400} height="auto" /></p>

La tarjeta ya está lista para almacenar mapas sin conexión.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/FormatSucceed.png" alt="pir" width={400} height="auto" /></p>

:::warning

El formateo elimina permanentemente todos los datos de la tarjeta microSD. Haz una copia de seguridad de los archivos importantes antes de continuar.

:::

### Paso 2. Descargar los mapas sin conexión

Comprueba la versión del firmware de Meshtastic en tu Wio Tracker L2 antes de descargar un mapa.

| Firmware | Teselas PNG en carpetas | Archivo PMTiles con teselas PNG |
| --- | --- | --- |
| 2.8.1 | Compatible | Usa carpetas PNG. Un usuario de L2 informó de que PMTiles no se cargaba. |
| 2.8.3 | Compatible | Compatible |

Para **PMTiles** en la versión 2.8.3, usa un archivo que contenga teselas ráster PNG. MUI no puede mostrar teselas JPEG ni vectoriales. El nombre de la carpeta debe coincidir con el del archivo, por ejemplo, `maps/OSM/OSM.pmtiles`. Copia el archivo directamente en esa carpeta y pasa al paso 4.

Para las **carpetas PNG**, elige uno o varios estilos de mapa de los [paquetes de mapas de Meshtastic](https://github.com/meshtastic/device-ui/tree/master/maps) y descarga los archivos ZIP correspondientes.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/Downloadmap.png" alt="pir" width={400} height="auto" /></p>

### Paso 3. Extraer los archivos ZIP

Extrae cada archivo ZIP directamente en la **raíz de la tarjeta microSD**. Mantén intacta la estructura de carpetas. Cada ZIP ya contiene la carpeta `maps` en minúsculas y una subcarpeta para su estilo.

Si la tarjeta ya tiene una carpeta `maps`, combina el contenido para que todos los estilos queden al mismo nivel. Extraer un ZIP dentro de `maps` crea un nivel adicional (`maps/maps/`) que impide que MUI encuentre los estilos.

### Paso 4. Comprobar las carpetas de mapas

Comprueba que cada estilo descargado aparezca directamente dentro de `maps`. Por ejemplo, `osm.zip` se extrae en `maps/openstreetmap/`. Conserva los nombres originales de las carpetas.

Con los cuatro estilos instalados, la tarjeta debería tener la siguiente estructura de carpetas.

```text
microSD/
└── maps/
    ├── atlas/
    ├── dark-matter-brown/
    ├── openstreetmap/
    └── positron/
```

Expulsa la tarjeta microSD de forma segura e insértala en tu Wio Tracker L2. En MUI, mantén pulsado el botón **Map** para ver los estilos disponibles.
