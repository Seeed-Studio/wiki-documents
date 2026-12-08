---
description: Introduction to Wio Tracker L1 Pro (1W) and Wio Tracker L1 1W Dev Kit, including model differences, specifications, charging, connectors, and pin assignments.
title: Wio Tracker L1 1W Introduction
keywords:
  - Wio Tracker L1 1W
  - Wio Tracker L1 Pro (1W)
  - Wio Tracker L1 1W Dev Kit
  - Meshtastic
  - nRF52840
image: https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-hero.jpg
slug: /wio_tracker_l1_1w_intro
sidebar_position: 1.1
last_update:
  date: 11/04/2026
  author: Seeed Studio
createdAt: '2026-10-09'
updatedAt: '2026-11-04'
url: https://wiki.seeedstudio.com/wio_tracker_l1_1w_intro/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-hero.jpg" alt="Wio Tracker L1 Pro (1W) with its enclosure, display, controls, and LoRa antenna" width={600} style={{maxWidth: '100%', height: 'auto'}} /></p>

Wio Tracker L1 1W is a [Meshtastic](https://meshtastic.org/) node built around the Nordic nRF52840, a Wio-SX1262-1W LoRa module, and an L76KB GNSS receiver. It combines off-grid messaging and location sharing with up to 1 W transmit capability, local controls, and a Grove interface for compatible peripherals.

For firmware installation, Bluetooth pairing, and LoRa configuration, see [Get Started with Wio Tracker L1 1W](./Meshtastic_Network/get_started_with_wio_tracker_l1_1w.md).

## L1 1W Models

:::tip
The series includes **Wio Tracker L1 Pro (1W)**, the complete device with an enclosure and a built-in **2300 mAh battery**, and **Wio Tracker L1 1W Dev Kit**, the development kit supplied without a battery. This guide uses **Pro** and **Dev Kit** to distinguish the two models.
:::

<Tabs groupId="l1-1w-model-overview">
<TabItem value="pro" label="Pro (1W)" default>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-overview.jpg" alt="Wio Tracker L1 Pro 1W product overview" width={800} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</TabItem>
<TabItem value="dev-kit" label="1W Dev Kit">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-overview.jpg" alt="Wio Tracker L1 1W Dev Kit product overview" width={800} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</TabItem>
</Tabs>

### Version Comparison {#model-comparison}

| Item | Wio Tracker L1 Pro (1W) | Wio Tracker L1 1W Dev Kit |
| --- | --- | --- |
| SKU | 100069265 | 100098816 |
| Form factor | Complete device with enclosure | Development board kit |
| LoRa hardware | Wio-SX1262-1W | Wio-SX1262-1W |
| Transmit capability | Up to 1 W (30 dBm) | Up to 1 W (30 dBm) |
| Processor | nRF52840 | nRF52840 |
| GNSS | L76KB | L76KB |
| Included battery | Built-in 2300 mAh battery | No battery included |
| USB power | Regulated 5 V supply | Regulated 5 V supply capable of at least 2 A for battery-free 1 W operation |
| Battery operation | Use the included battery | Requires a compatible battery capable of supplying 2.5–5 A to power the device |
| Typical use | Portable messaging and location sharing | Custom installations and externally powered nodes |

The 1 W rating describes RF output capability. Actual output depends on firmware settings, the power supply, and regional requirements; it is not a guaranteed communication distance.

## Overview

### Features

- **1 W LoRa radio:** The dedicated Wio-SX1262-1W module provides up to 30 dBm RF output. Configure the operating region and transmit power for your location and antenna installation.

- **Integrated positioning:** The L76KB GNSS receiver provides position information for location sharing, with a separate GNSS antenna connection.

- **Battery-powered or externally powered operation:** Choose the Pro with a built-in 2300 mAh battery or the Dev Kit for use with an external supply or a compatible battery.

- **USB-C and solar charging inputs:** The BQ25616 charging circuit accepts power from the USB or solar input. A separate hardware switch enables or disables battery charging.

- **Local controls and sound:** A four-way joystick with a press action, menu button, reset button, and PWM-controlled buzzer support on-device interaction.

- **Peripheral expansion:** The Grove connector provides two signal lines and a nominal 5 V supply for compatible accessories. An I2C OLED interface and SWD signals support display integration and development.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-sx1262-1w-module-banner.jpg" alt="Wio-SX1262-1W LoRa module overview" width={800} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

### Specification {#specifications}

The circuit details below describe the v1.2 hardware. Check the revision marked on your board when using the connector and pin references.

<table>
  <thead>
    <tr>
      <th scope="col">Item</th>
      <th scope="col">Specification</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Processor</td>
      <td>Nordic nRF52840<br />Arm Cortex-M4 with FPU, up to 64 MHz</td>
    </tr>
    <tr>
      <td>On-chip Memory</td>
      <td>1 MB internal flash and 256 KB RAM</td>
    </tr>
    <tr>
      <td>External Flash</td>
      <td>P25Q16SH-UXH-IR, 16 Mbit (2 MB), QSPI</td>
    </tr>
    <tr>
      <td rowSpan={2}>Wireless</td>
      <td>LoRa: Wio-SX1262-1W module, SPI interface, up to 1 W (30 dBm) transmit capability</td>
    </tr>
    <tr>
      <td>Bluetooth LE through the nRF52840</td>
    </tr>
    <tr>
      <td>GNSS</td>
      <td>Quectel L76KB, UART interface</td>
    </tr>
    <tr>
      <td rowSpan={3}>Interface</td>
      <td>OLED: 30-contact FPC interface with I2C signals</td>
    </tr>
    <tr>
      <td>Grove: 4-pin, 2.0 mm-pitch connector, two signal lines and a nominal 5 V supply<br />Boost circuit maximum output: 200 mA</td>
    </tr>
    <tr>
      <td>SWD: SWDIO, SWCLK, reset, 3.3 V reference, and ground signals</td>
    </tr>
    <tr>
      <td>Buzzer</td>
      <td>PWM-controlled buzzer</td>
    </tr>
    <tr>
      <td>User Controls</td>
      <td>Power switch, charging-enable switch, menu button, reset button, and four-way joystick with press action</td>
    </tr>
    <tr>
      <td>Battery</td>
      <td>Pro: Built-in 2300 mAh battery<br />Dev Kit: No battery included; requires a compatible battery capable of supplying 2.5–5 A for battery-powered operation</td>
    </tr>
    <tr>
      <td rowSpan={3}>Power Input</td>
      <td>USB Type-C: 5 V<br />Use a supply capable of at least 2 A for battery-free 1 W operation on the Dev Kit</td>
    </tr>
    <tr>
      <td>Solar connector: J1, A2001WF-02A, 2-pin</td>
    </tr>
    <tr>
      <td>Battery connector: J2, XH-2A-WT, 2-pin, 2.5 mm pitch</td>
    </tr>
    <tr>
      <td rowSpan={4}>Charging</td>
      <td>Battery charger: BQ25616</td>
    </tr>
    <tr>
      <td>Charge regulation voltage: 4.2 V</td>
    </tr>
    <tr>
      <td>Programmed charge current: Approximately 1.2 A, set by the 560 Ω ICHG resistor</td>
    </tr>
    <tr>
      <td>Programmed charger input-current limit: Approximately 2 A, set by the 240 Ω ILIM resistor</td>
    </tr>
    <tr>
      <td rowSpan={2}>Power Switches</td>
      <td>Charging-enable switch: SW3 controls the charger's CE pin</td>
    </tr>
    <tr>
      <td>Main power switch: SW1 controls power to the device circuitry</td>
    </tr>
  </tbody>
</table>

#### Power and Charging

The charging current is a circuit setting, not the battery capacity or a constant current throughout the charging cycle. Runtime depends on transmit activity, GNSS use, display settings, peripherals, and the installed firmware.

#### Using the Dev Kit with a Battery

1. Disconnect external power and switch off the device before connecting a battery.
2. Use a compatible single-cell rechargeable Li-ion battery rated for 4.2 V charging and suitable for the configured charge current. For battery-powered operation, the battery must be capable of supplying 2.5–5 A. Check the 2.5 mm connector and polarity: J2 pin 1 is battery positive, and pin 2 is ground.
3. Set the `CHARGE` switch to `ON`.
4. Connect a regulated 5 V USB supply to charge the battery.

The `CHARGE` switch is independent of the main power switch. When charging is disabled, neither the USB input nor the solar input charges the battery. For solar use, select a panel whose voltage and polarity meet the 1W hardware's input requirements.

See [Activate Battery Charging on the Dev Kit](./Meshtastic_Network/get_started_with_wio_tracker_l1_1w.md#activate-battery-charging-on-wio-tracker-l1-1w-dev-kit) for the switch illustration.

### Hardware Overview

**Development Board — Front and Back**

<Tabs groupId="l1-1w-board-photos">
<TabItem value="front" label="Front" default>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-front.jpg" alt="Dev Kit front view with OLED display and controls" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</TabItem>
<TabItem value="back" label="Back">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-back.jpg" alt="Dev Kit back view with LoRa and GNSS modules" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</TabItem>
<TabItem value="dimensions" label="Dimensions">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-dimensions.jpg" alt="Dev Kit board dimensions" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</TabItem>
</Tabs>

<details>
<summary>Additional board views</summary>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-front-angle.jpg" alt="Dev Kit front at an angle, showing the display and connectors" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-back-angle.jpg" alt="Dev Kit back at an angle, showing modules and connectors" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</details>

**Connector and Control Labels**

<p style={{textAlign: 'center'}}>
  <a href="https://files.seeedstudio.com/wiki/1W/download.png" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/wiki/1W/download.png" alt="Wio Tracker L1 1W development board front and back, showing the OLED display, reset and menu buttons, joystick, power and charging switches, status LEDs, USB-C, Grove, solar, battery, LoRa antenna, and GNSS antenna connectors" width={1000} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  </a>
</p>

#### Controls and Connectors

| Component | Function |
| --- | --- |
| Main power switch, SW1 | Switches the device circuitry on or off |
| Charging-enable switch, SW3 | Enables or disables battery charging |
| Joystick, SW2 | Up, down, left, right, and press inputs for navigation |
| Menu button, K1 | Menu input; its action is defined by the firmware |
| Reset button, K2 | Resets the MCU; the installed bootloader determines the DFU-entry gesture |
| USB-C, USB1 | USB power and data for firmware updates |
| Battery connector, J2 | Battery connection |
| Solar connector, J1 | Solar input connection |
| Grove connector, J3 | Peripheral signals, 5 V, and ground |
| OLED connector, J7 | Display FPC connection |

**System and Power Diagrams**

Select your model to view its system block diagram. Click a diagram to open the full-size image.

<Tabs groupId="l1-1w-hardware-model">

<TabItem value="pro" label="Pro (1W)" default>

<p style={{textAlign: 'center'}}>
  <a href="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-system-block-diagram.png" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-system-block-diagram.png" alt="Wio Tracker L1 Pro 1W system block diagram showing power management, nRF52840, LoRa, GNSS, OLED, Grove, controls, and the Pro assembly without SW3" width={1000} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  </a>
</p>

</TabItem>

<TabItem value="dev-kit" label="1W Dev Kit">

<p style={{textAlign: 'center'}}>
  <a href="https://files.seeedstudio.com/wiki/1W/1280X1280%20%281%29.PNG" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/wiki/1W/1280X1280%20%281%29.PNG" alt="Wio Tracker L1 1W development board system block diagram showing power management, nRF52840, LoRa, GNSS, OLED, Grove, controls, and the SW3 charging switch" width={1000} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  </a>
</p>

</TabItem>
</Tabs>

:::note Wiring reference
Some GPIO labels in these system diagrams differ from the v1.2 schematic pin assignments listed below. Use the [Pin List](#pin-list) for GPIO wiring and the [Specification](#specifications) table for electrical ratings. The Pro diagram shows an assembly without SW3; the Dev Kit diagram includes the charging switch.
:::

**Dev Kit Power Block Diagram**

<p style={{textAlign: 'center'}}>
  <a href="https://files.seeedstudio.com/wiki/1W/power-block.svg" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/wiki/1W/power-block.svg" alt="Wio Tracker L1 1W v1.2 power diagram: USB-C and solar inputs feed the BQ25616 charger, with 4.2 V battery charging at approximately 1.2 A, a main power switch, 3.3 V supplies, and a switched 5 V Grove boost rated at 200 mA maximum" width={900} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  </a>
</p>

#### Antennas

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-whip-antenna.jpg" alt="Wio Tracker L1 Pro 1W whip antenna" width={800} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

Connect a LoRa antenna matched to the operating band before transmitting. For operation at 1 W, the antenna must support at least 1 W RF input power. Keep the GNSS and LoRa antenna connections distinct.

GNSS reception works best outdoors with a clear view of the sky. LoRa range depends on antenna placement, terrain, obstructions, interference, and modem settings.

<details>
<summary>Outdoor range test reference</summary>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-range-test.jpg" alt="Wio Tracker L1 Pro 1W outdoor range test map" width={800} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

The illustrated result is a test reference; communication distance varies with the installation and operating conditions.

</details>

#### Display and Grove Expansion

The device provides an I2C OLED interface. Use a display with the correct FPC pinout and a controller supported by the installed firmware; connector shape alone does not establish compatibility. Power off before connecting or disconnecting the display.

The Grove connector supplies approximately 5 V through a switched boost circuit. Check the peripheral's voltage, current, and signal requirements, and keep its load within the available supply rating. Enable the corresponding peripheral or telemetry support in the firmware. See [Sensor Connection](./Meshtastic_Network/get_started_with_wio_tracker_l1_1w.md#sensor-connection) for setup guidance.

## Pin List

These assignments apply to the Wio Tracker L1 Pro (1W) v1.2 PCB. Names such as `P0.30` are nRF52840 GPIO identifiers, not connector pin numbers.

### Radio, GNSS, and Peripherals

| Function | Schematic signal | nRF52840 GPIO |
| --- | --- | --- |
| LoRa SPI clock | `LoRa_SCK` | P0.30 |
| LoRa SPI data out | `LoRa_MOSI` | P0.29 |
| LoRa SPI data in | `LoRa_MISO` | P0.02 |
| LoRa chip select | `LoRa_CS` | P1.15 |
| LoRa interrupt | `LoRa_DIO1` | P0.07 |
| LoRa busy | `LoRa_BUSY` | P1.10 |
| LoRa reset | `LoRa_RST` | P1.07 |
| LoRa supply enable | `Lora_PWR_EN` | P0.14 |
| LoRa detector input | `LoRa_VDET` | P0.31 |
| GNSS UART receive | `nRF_GNSS_RX` | P0.26 |
| GNSS UART transmit | `nRF_GNSS_TX` | P0.27 |
| GNSS wake-up | `nRF_GNSS_WAKEUP` | P1.09 |
| GNSS reset control | `nRF_GNSS_RESET` | P1.06 |
| OLED I2C clock | `OLED_I2C_SCL` | P0.05 |
| OLED I2C data | `OLED_I2C_SDA` | P0.06 |
| Grove signal 0 | `Grove_D0` | P1.11 |
| Grove signal 1 | `Grove_D1` | P1.14 |
| Grove boost enable | `Boost EN` | P0.13 |
| Buzzer | `BUZ_PWM` | P1.00 |
| Battery voltage | `BAT_ADC` | P0.03 |
| Battery measurement enable | `BAT_ADC_CTR` | P0.04 |
| Charge-state input | `nRF_Sig_Charge_State` | P1.13 |
| Mesh LED | `Mesh_LED` | P1.01 |

### Buttons and External Flash

| Function | nRF52840 GPIO |
| --- | --- |
| Menu button | P0.08 |
| Reset | P0.18 |
| Joystick left / down | P0.11 / P0.12 |
| Joystick up / right / press | P1.04 / P1.03 / P1.05 |
| QSPI clock / chip select | P0.20 / P0.25 |
| QSPI IO0 / IO1 | P0.19 / P0.23 |
| QSPI IO2 / IO3 | P0.21 / P0.22 |

## Firmware Compatibility

Use firmware explicitly supplied for the Wio Tracker L1 1W hardware. The 1W design uses a dedicated radio module and software-controlled LoRa power rail, so firmware selection must match the board rather than just the L1 product-family name.

The [Get Started guide](./Meshtastic_Network/get_started_with_wio_tracker_l1_1w.md) covers firmware installation and Bluetooth setup. Its [Bootloader recovery instructions](./Meshtastic_Network/get_started_with_wio_tracker_l1_1w.md#device-bricked--bootloader-installation) follow the official L1 workflow, with Windows, macOS, and Linux tabs for tool installation, serial port detection, and flashing. Read the package compatibility note before flashing a 1W device.

## Document

- [Wio Tracker L1 1W Power Consumption and Battery Life Calculator (.xlsx)](https://files.seeedstudio.com/wiki/1W/Wio_Tracker_L1_1W_Battery_Life_Hours.xlsx)

Download the spreadsheet and edit the blue cells to calculate estimated battery life in hours.

## Resources

<details>
<summary>Wio-SX1262-1W module reference</summary>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-sx1262-1w-module-poster.jpg" alt="Wio-SX1262-1W module product poster" width={450} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</details>

- [Get Started with Wio Tracker L1 1W](./Meshtastic_Network/get_started_with_wio_tracker_l1_1w.md)
- [Meshtastic LoRa configuration](https://meshtastic.org/docs/configuration/radio/lora/)
- [LoRa region by country](https://meshtastic.org/docs/configuration/region-by-country/)
- [Seeed Studio technical forum](https://forum.seeedstudio.com/)

## Tech Support & Product Discussion

<p style={{textAlign: 'center'}}>
  <a href="https://www.facebook.com/groups/1755190828846458" target="_blank" rel="noopener noreferrer">
    <img
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BannerQRCode_FBNew.jpg"
      alt="Join the Seeed Studio Meshtastic community on Facebook"
      style={{width: '90%', maxWidth: '800px', height: 'auto'}}
    />
  </a>
</p>

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum" aria-label="Seeed Studio forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email" aria-label="Contact Seeed Studio support"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord" aria-label="Join the Seeed Studio Discord community"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion" aria-label="Seeed Studio Wiki GitHub discussion"></a>
</div>
