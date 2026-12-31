# Seeed Jetson BSP Changelog

URL: https://wiki.seeedstudio.com/seeed_jetson_bsp_changelog/

![Seeed Studio Jetson BSP changelog cover](https://files.seeedstudio.com/wiki/other/Seeed-Studio-summary.png)

Follow recent source changes to **Seeed's Jetson Board Support Package (BSP)**. Each entry includes its recorded date, importance, change type, L4T version, affected boards, and commit references.

The default view shows the **latest 10 changes from the past year**. Select a time period to filter the history, then use the page numbers to browse older entries.

## Recent changes

Time period

2025-12-08 – 2026-12-08 (UTC)

Showing **1 – 10** of **12** changes · Newest first Page 1 of 2
<p>Enable JavaScript to filter by time and browse pages. The list below shows the latest entries as of 2026-12-08.</p>

1. 2026-11-26 Importance: 🟠 Medium

  🔧 Compatibility L4T R39.2.0

  ### Synchronize NVIDIA T264 DRAM PCN boot configuration

  **Boards:** Not specified in the source record

  Update P3834 SDRAM and MEM_BCT boot parameters for the PCN214321 and PCN213781 memory changes in the monitored R39.2.0 branch.

  <details>
  <summary>Code changes & commits (1)</summary>

  **Modules:** `Bootloader`, `T264/P3834 DRAM`, `MEM_BCT`

  - Apply the NVIDIA T264 DRAM PCN overlay dated September 15, 2026. Update the generated parameters in bootloader/tegra264-p3834-0000-rc02.dtsi and the tegra264-p3834-0008-rc12-alt-ecc.dtsi configuration.
  - Add the overlay MD5 manifest and NVIDIA proprietary license file. The commit description covers JetPack 7.x (L4T R38/R39), while this entry records only the monitored R39.2.0 branch.

  **Validation:** No build, flash, boot, or memory stability results were supplied.

  - `linux_for_tegra` [`9eac42b44b5c`](http://192.168.1.77:1080/awesome-se/jetson/jetpack7/linux_for_tegra/-/commit/9eac42b44b5c6af6bda644b2948727b1fad14d80)

  </details>
2. 2026-11-19 Importance: 🔴 High

  🐛 Bug fix L4T R39.2.0 L4T R39.2.1

  ### Correct J601 PCA9535 GPIO mapping and I2S2 direction levels

  **Boards:** reComputer J60

  Correct the PCA9535 pin numbering and line names, and set the I2S2 direction GPIOs to P13 = 1 and P14 = 0 in the device tree.

  <details>
  <summary>Code changes & commits (1)</summary>

  **Modules:** `t264/nv-public`, `PCA9535`, `I2S2`

  **Validation:** No separate validation details are attached to this source record.

  - `hardware/t264` [`d1ca5c3cc15b`](http://192.168.1.77:1080/awesome-se/jetson/jetpack7/hardware/t264/-/commit/d1ca5c3cc15b76805ae920bd13df65e7eaaa77a0)

  </details>
3. 2026-11-19 Importance: 🔴 High

  🐛 Bug fix L4T R39.2.0 L4T R39.2.1

  ### Disable J6014 MTTCAN2/3 and remove MCP2518FD SPI chip-select delays

  **Boards:** reComputer J60

  Disable mttcan2 and mttcan3 in the J6014 device tree and remove the SPI chip-select delay properties from the MCP2518FD nodes.

  <details>
  <summary>Code changes & commits (2)</summary>

  **Modules:** `t264/nv-public`, `MTTCAN`, `MCP2518FD`

  **Validation:** No separate validation details are attached to this source record.

  - `hardware/t264` [`f053b4b91c58`](http://192.168.1.77:1080/awesome-se/jetson/jetpack7/hardware/t264/-/commit/f053b4b91c58227b5c8a012a529514060738a127)
  - `hardware/t264` [`0b58405c6499`](http://192.168.1.77:1080/awesome-se/jetson/jetpack7/hardware/t264/-/commit/0b58405c6499919b70fa78d74b6979e1ffe3b18f)

  </details>
4. 2026-11-19 Importance: 🔴 High

  🐛 Bug fix L4T R39.2.0 L4T R39.2.1

  ### Align J601 UART DMA stream IDs with the IOMMU configuration

  **Boards:** reComputer J60

  Assign each of the three UARTs its own DMA stream ID in the J601 carrier-board device tree so the IDs match the IOMMU configuration.

  <details>
  <summary>Code changes & commits (1)</summary>

  **Modules:** `t264/nv-public`, `PL011 UART`, `GPCDMA`

  **Validation:** No separate validation details are attached to this source record.

  - `hardware/t264` [`299a3c72dbf8`](http://192.168.1.77:1080/awesome-se/jetson/jetpack7/hardware/t264/-/commit/299a3c72dbf82f475dcf88c38cc96c6434c6b7b1)

  </details>
5. 2026-11-18 Importance: 🟠 Medium

  🔧 Compatibility L4T R39.2.0

  ### Import NVIDIA T234 DRAM PCN updates

  **Boards:** Not specified in the source record

  Update the T234 BPMP device trees and SDRAM boot configuration for the affected modules in the monitored R39.2.0 branch.

  <details>
  <summary>Code changes & commits (1)</summary>

  **Modules:** `BPMP DTB`, `MB1 BCT SDRAM`, `P3701-0008 RC05`

  - Import t234-dram-package-39.2.1_2026-08-27.tbz2 and update 23 tegra234 BPMP DTB files.
  - Expand SDRAM, EMC, and MC parameters in the 204 MHz and 665 MHz P3701-0008 RC05 ECC MB1 BCT DTSI files. The visible generation parameters in the 204 MHz file specify Micron MT62F2G64D8EK-023, 64 GB LPDDR5, with ECC enabled.

  **Validation:** No build, flash, boot, or memory stability results were supplied.

  - `linux_for_tegra` [`17632380598a`](http://192.168.1.77:1080/awesome-se/jetson/jetpack7/linux_for_tegra/-/commit/17632380598af70b2afb4d12ddfe90d8cc7c9839)

  </details>
6. 2026-11-13 Importance: 🟠 Medium

  ✨ Feature L4T R39.2.0

  ### Integrate the Mini-v2 system ACT LED 2 Hz timer

  **Boards:** reComputer Mini-v2

  Update the T23x device-tree submodule to include the PH.00 gpio-leds timer configuration while retaining SSD fan tachometer support.

  <details>
  <summary>Code changes & commits (2)</summary>

  **Modules:** `t23x/nv-public`, `PH.00 gpio-leds`

  - Advance source/hardware/nvidia/t23x/nv-public from 0ef58cf0d4bd to merge commit 60ba12c4b426. The main repository diff changes only the submodule reference.
  - This integrates the kernel timer behavior described in the November 12 ACT LED change. The exact firmware image scope was not specified.

  **Validation:** No test results were supplied for this integration.

  - `linux_for_tegra` [`fb40c44d6147`](http://192.168.1.77:1080/awesome-se/jetson/jetpack7/linux_for_tegra/-/commit/fb40c44d61477018928736c4d87236cbdea7a689)
  - `hardware/t23x` [`60ba12c4b426`](http://192.168.1.77:1080/awesome-se/jetson/jetpack7/hardware/t23x/-/commit/60ba12c4b42672558ff08b8b0c8f4879585ca6d4)

  </details>
7. 2026-11-12 Importance: 🟠 Medium

  ✨ Feature L4T R39.2.0

  ### Introduce NVMe SSD ACT indication and SSD fan RPM sensing on Mini-v2

  **Boards:** reComputer Mini-v2

  Introduce SSD presence, I/O activity, and fault indication through the system ACT LED, together with RPM sensing for the SSD fan.

  **Update:** The SSD-based ACT indication was later replaced by a kernel-driven 2 Hz timer, recorded on November 12 and integrated on November 13. SSD fan RPM sensing is retained.

  <details>
  <summary>Code changes & commits (10)</summary>

  **Modules:** `system:act`, `seeed-ssd-act`, `t23x/nv-public`, `t264/nv-public`, `pwm-fan`

  - Configure PH.00 as an active-low system:act LED and enable its MB1 BCT pull-up so the LED stays off before Linux takes control.
  - Add a systemd service monitoring nvme0n1: off with no disk, steady on while idle, 50 ms blinking during I/O, and 250 ms alert blinking after disk removal or a missing namespace. Install it only when ENABLE_SSD_ACT_LED=1; enable it for the four Mini-v2 image jobs.
  - Configure PQ.05 as a falling-edge GPIO interrupt input with two pulses per revolution for SSD fan RPM measurement. The SoM fan continues using hardware TACH0 on PQ.02.
  - Also update T264 nv-public to 299a3c7, incorporating PCA9535/I2S2 GPIO corrections, J6014 CAN and SPI changes, and per-UART GPCDMA stream IDs. These changes also have separate entries dated November 19.

  **Validation:** No measured SSD LED or fan results were supplied. For the included T264 changes, the source reports that the built J6014 DTB matched the board-tested DTB, with coverage of I2S2, codec, USB hub, M.2 Key B reset, external can0/can1, J2 RS232/RS485 (including 1,400 request/response cycles), J24 RS485, and M.2 Key E. J6015 hardware validation was pending.

  - `linux_for_tegra` [`680f1d586a25`](http://192.168.1.77:1080/awesome-se/jetson/jetpack7/linux_for_tegra/-/commit/680f1d586a2552231e2ac1e529626373a0a53bcf)
  - `hardware/t23x` [`7653675f41d6`](http://192.168.1.77:1080/awesome-se/jetson/jetpack7/hardware/t23x/-/commit/7653675f41d6012120a266371f58d0cdcde15f79)
  - `hardware/t23x` [`62a2471d1777`](http://192.168.1.77:1080/awesome-se/jetson/jetpack7/hardware/t23x/-/commit/62a2471d177703d80e8fadcdb1d56601a80b6141)
  - `hardware/t23x` [`e16d0bb51502`](http://192.168.1.77:1080/awesome-se/jetson/jetpack7/hardware/t23x/-/commit/e16d0bb515027a4c76ff0be7f88cdff99c1e4ef6)
  - `linux_for_tegra` [`6fffb41a9fc4`](http://192.168.1.77:1080/awesome-se/jetson/jetpack7/linux_for_tegra/-/commit/6fffb41a9fc4b495977ce9695d5aad62d096cf0c)
  - `hardware/t264` [`299a3c72dbf8`](http://192.168.1.77:1080/awesome-se/jetson/jetpack7/hardware/t264/-/commit/299a3c72dbf82f475dcf88c38cc96c6434c6b7b1)
  - `hardware/t264` [`0b58405c6499`](http://192.168.1.77:1080/awesome-se/jetson/jetpack7/hardware/t264/-/commit/0b58405c6499919b70fa78d74b6979e1ffe3b18f)
  - `hardware/t264` [`f053b4b91c58`](http://192.168.1.77:1080/awesome-se/jetson/jetpack7/hardware/t264/-/commit/f053b4b91c58227b5c8a012a529514060738a127)
  - `hardware/t264` [`d1ca5c3cc15b`](http://192.168.1.77:1080/awesome-se/jetson/jetpack7/hardware/t264/-/commit/d1ca5c3cc15b76805ae920bd13df65e7eaaa77a0)
  - `hardware/t264` [`f63b1fdb6591`](http://192.168.1.77:1080/awesome-se/jetson/jetpack7/hardware/t264/-/commit/f63b1fdb65917c5c7f199334c89b812f91cdc6a1)

  </details>
8. 2026-11-12 Importance: 🟠 Medium

  📝 Other L4T R39.2.0

  ### Switch Mini-v2 ACT indication to a kernel-driven 2 Hz heartbeat

  **Boards:** reComputer Mini-v2

  Replace SSD presence, I/O, and fault indication with a fixed 2 Hz kernel timer for the system ACT LED. Keep SSD fan RPM sensing.

  <details>
  <summary>Code changes & commits (2)</summary>

  **Modules:** `t23x/nv-public`, `j40mini-v2 device tree`, `gpio-leds`

  - Remove the seeed-ssd-act script and systemd service, the CI ENABLE_SSD_ACT_LED switch, and the corresponding installation and enablement logic.
  - Update t23x/nv-public to 0ef58cf and use the kernel gpio-leds timer trigger in the j40mini-v2 device tree for 2 Hz blinking.

  **Validation:** The source includes commit descriptions and code differences, with no build, flash, or physical LED behavior results.

  - `linux_for_tegra` [`53b9f800ed86`](http://192.168.1.77:1080/awesome-se/jetson/jetpack7/linux_for_tegra/-/commit/53b9f800ed861848558d9d3f31a2f6e2445695ed)
  - `hardware/t23x` [`0ef58cf0d4bd`](http://192.168.1.77:1080/awesome-se/jetson/jetpack7/hardware/t23x/-/commit/0ef58cf0d4bd7822162b8b61b5d4a6b344f4741e)

  </details>
9. 2026-11-06 Importance: 🟠 Medium

  🐛 Bug fix L4T R39.2.0

  ### Improve Orbbec Gemini 335Lg startup and integrate G300 GMSL driver v1.2.21

  **Boards:** Not specified in the source record

  Address unstable low-temperature power-on on GMSL links B/C/D and update the Orbbec G300 driver and 335Lg device-tree overlays.

  <details>
  <summary>Code changes & commits (6)</summary>

  **Modules:** `nvidia-oot`, `Orbbec G300 GMSL v1.2.21`, `t23x/nv-public`

  - Update nvidia-oot to 1ffb3c95. Gate camera power-on on the SerDes initialization flag, add a five-second stabilization wait and sensor I2C retries, and use EPROBE_DEFER when g300 probes before the deserializer.
  - Update t23x/nv-public to aa395d6. Add num_lanes, mipi_rate=0x0A, and is_port_b_connected to the 335Lg overlay deserializer nodes for C/D pipeline routing.
  - Remove the BCT-owned hdr40-pin16 pinmux node to address the jetson-io issue. The source does not establish a camera firmware version change.

  **Validation:** The source reports camera enumeration and real frames from all four streams on reComputer Robotics J401. The test temperature and validation on other boards were not specified.

  - `linux_for_tegra` [`4aca21ad11d5`](http://192.168.1.77:1080/awesome-se/jetson/jetpack7/linux_for_tegra/-/commit/4aca21ad11d52a31ccc03691ef292c4033ccf6a9)
  - `hardware/t23x` [`aa395d60749c`](http://192.168.1.77:1080/awesome-se/jetson/jetpack7/hardware/t23x/-/commit/aa395d60749cbda4f5312092bcc296efd1d2ba37)
  - `hardware/t23x` [`2e96ea3cc7c6`](http://192.168.1.77:1080/awesome-se/jetson/jetpack7/hardware/t23x/-/commit/2e96ea3cc7c6c67a1dfafeca9345631665124d98)
  - `hardware/t23x` [`4a637da42620`](http://192.168.1.77:1080/awesome-se/jetson/jetpack7/hardware/t23x/-/commit/4a637da426204078e320e8d99221b191d28d3686)
  - `nvidia-oot` [`1ffb3c953317`](http://192.168.1.77:1080/awesome-se/jetson/jetpack7/nvidia-oot/-/commit/1ffb3c953317b873eb9bbc3d39670e9df65c2902)
  - `nvidia-oot` [`13665b203450`](http://192.168.1.77:1080/awesome-se/jetson/jetpack7/nvidia-oot/-/commit/13665b20345064a5606b755f3d7b3851a9b61195)

  </details>
10. 2026-11-05 Importance: 🔴 High

  🐛 Bug fix L4T R39.2.0

  ### Fix MAX96712 pipeline allocation for four cameras sharing an I2C bus

  **Boards:** reComputer Robotics J40, reComputer Robotics J50, reComputer J60, reComputer Mini J50

  Address the third and fourth cameras failing to receive video pipelines in the J501 MAX96712 configuration.

  <details>
  <summary>Code changes & commits (3)</summary>

  **Modules:** `nvidia-oot`, `drivers/media/i2c/stereolabs/max96712/sl_max96712.c`

  - Advance nvidia-oot from 61b0f4f9 to ea50b78a. Alternate serializer pipeline allocation between X/Y and Z/U for cameras sharing one I2C bus.
  - The commit description identifies the J501 1.4.4.4 package as the source of the fix. Other firmware scope and versions were not confirmed.

  **Validation:** No measured logs or test results were supplied.

  - `linux_for_tegra` [`a7738d983ad8`](http://192.168.1.77:1080/awesome-se/jetson/jetpack7/linux_for_tegra/-/commit/a7738d983ad8252ada477ca2b698342564a284a4)
  - `nvidia-oot` [`ea50b78ad2ec`](http://192.168.1.77:1080/awesome-se/jetson/jetpack7/nvidia-oot/-/commit/ea50b78ad2ecbc9e6dc7d4c22c75bd4e79cfd429)
  - `nvidia-oot` [`37c6bbd787e9`](http://192.168.1.77:1080/awesome-se/jetson/jetpack7/nvidia-oot/-/commit/37c6bbd787e9df93b4d4b062c452d8961fcd32eb)

  </details>

Source snapshot: 2026-12-08 · 12 recorded changes

## About this changelog

This edition contains **12 changes**, translated from section 4 of the [BSP source change snapshot](https://seeedstudio.feishu.cn/file/EaLzbQIA6oktnKxkBLMcYQfSn1f?from=from_copylink), exported on **December 8, 2026**. The date-only record is excluded. Dates and importance labels follow the source records; entries with the same date retain their source order.

Each card shows **Importance** separately in its header: **🔴 High** and **🟠 Medium** follow the importance assigned in the source. The colored tags below identify the change type (**🐛 Bug fix**, **✨ Feature**, **🔧 Compatibility**, or **📝 Other**) and the affected **L4T versions**.

Commit links lead to Seeed's Git service and require access to the Seeed network. The source snapshot requires Seeed access. A recorded source change does not by itself confirm that every listed board or downloadable image has been validated; available validation details are included in each entry.

## Related guides &&

- [Build the source code project for Seeed's Jetson BSP](/how_to_build_the_source_code_project_for_seeed_jetson_bsp/)
- [Build and flash BSP source for Jetson Thor](/how_to_build_and_flash_bsp_source_for_jetson_thor/)
- [Differences between Seeed's and NVIDIA's L4T BSP](/differences_of_l4t_between_seeed_and_nvidia/)
- [Flash JetPack OS to J401 Carrier Board](https://wiki.seeedstudio.com/reComputer_J4012_Flash_Jetpack/)
- [Source code of Seeed's L4T](https://github.com/Seeed-Studio/Linux_for_Tegra)

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
