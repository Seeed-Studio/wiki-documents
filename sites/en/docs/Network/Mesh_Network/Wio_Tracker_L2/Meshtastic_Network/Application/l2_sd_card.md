---
description: SD Card Tutorial for Wio Tracker L2 Series. Including formatting, map generating and map installation
title: Use SD Card for Map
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
url: https://wiki.seeedstudio.com/l2_sd_card/
---

import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Offline maps allow **Wio Tracker L2** to display map tiles locally without an Internet connection. It is useful when operating in remote areas or locations with limited network coverage.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/OfflineMapL2.png" alt="pir" width={600} height="auto" /></p>

## Prerequisites

Prepare the following items before getting started.

### Hardware

- Wio Tracker L2
- microSD card (Capacity: **8 GB–32 GB**, File system: **FAT32**)
- Computer
- microSD card reader

### Software

- Meshtastic firmware
- Offline map package

:::tip

If MUI has not been installed on your device, please complete the firmware installation first.

:::

## Prepare the microSD Card

### Step 1. Format the microSD Card

[Click here](https://www.sdcard.org/downloads/formatter/) to download the formatter:

After installing the software:

1. Insert the microSD card into your card reader.
2. Launch **SD Memory Card Formatter**.
3. Select your microSD card.
4. Choose `Quick format`
5. Click **Format**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/SDCardFormat.png" alt="pir" width={400} height="auto" /></p>

The card is now ready for storing offline maps.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/FormatSucceed.png" alt="pir" width={400} height="auto" /></p>

:::warning

Formatting permanently deletes all data on the microSD card. Back up any important files before proceeding.

:::

### Step 2. Download the Offline Maps

Check the Meshtastic firmware version on your Wio Tracker L2 before downloading a map.

| Firmware | PNG tiles in folders | PMTiles archive with PNG tiles |
| --- | --- | --- |
| 2.8.1 | Supported | Use PNG folders. An L2 user reported that PMTiles failed to load. |
| 2.8.3 | Supported | Supported |

For **PMTiles** on 2.8.3, use an archive containing PNG raster tiles. MUI cannot display JPEG or vector tiles. Match the folder name to the archive name, for example `maps/OSM/OSM.pmtiles`. Copy the archive directly to that folder and skip to Step 4.

For **PNG folders**, choose one or more map styles from the [Meshtastic map packages](https://github.com/meshtastic/device-ui/tree/master/maps) and download the corresponding ZIP files.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/Downloadmap.png" alt="pir" width={400} height="auto" /></p>

### Step 3. Extract the ZIP Files

Extract each ZIP file directly to the **root of the microSD card**. Keep the folder structure intact. Each ZIP already contains the lowercase `maps` folder and a subfolder for its style.

If the card already has a `maps` folder, merge the contents so that all styles sit side by side. Extracting a ZIP inside `maps` creates an extra level (`maps/maps/`) that prevents MUI from finding the styles.

### Step 4. Check the Map Folders

Check that each style you downloaded appears directly under `maps`. For example, `osm.zip` extracts to `maps/openstreetmap/`. Keep the folder names as supplied.

With all four styles installed, the card should have the following folder structure.

```text
microSD/
└── maps/
    ├── atlas/
    ├── dark-matter-brown/
    ├── openstreetmap/
    └── positron/
```

Safely eject the microSD card and insert it into your Wio Tracker L2. In MUI, long-press the **Map** button to see the available styles.
