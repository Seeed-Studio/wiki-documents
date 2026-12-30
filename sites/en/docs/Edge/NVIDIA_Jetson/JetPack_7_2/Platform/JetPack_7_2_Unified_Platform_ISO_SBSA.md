---
description: Reserved guide for the JetPack 7.2 unified Orin and Thor platform, ISO installation workflow, and SBSA architecture considerations.
title: "Jetson JetPack 7.2 Unified ISO and SBSA Setup"
keywords:
  - JetPack 7.2
  - unified ISO
  - SBSA
  - Jetson Orin
  - Jetson Thor
slug: /jetpack_7_2_unified_platform_iso_sbsa
last_update:
  date: 07/31/2026
  author: Dayu
createdAt: '2026-07-31'
updatedAt: '2026-07-31'
url: https://wiki.seeedstudio.com/jetpack_7_2_unified_platform_iso_sbsa/
---

# JetPack 7.2 Unified Platform, ISO, and SBSA

:::info Planned content
This page is reserved for a Seeed-validated guide to the JetPack 7.2 unified platform architecture. It will explain which installation and BSP workflows apply to Jetson Orin, which apply to Jetson Thor, and where the two platform families intentionally differ.
:::

The planned guide will cover:

- the unified ISO installation path introduced with Jetson Linux 39.2;
- Orin and Thor installation, recovery, storage, and provisioning differences;
- SBSA behavior and software portability considerations on Jetson Thor;
- when to use an NVIDIA developer-kit workflow versus a Seeed product BSP;
- validation checkpoints before deploying a common application across Orin and Thor.

Until validation is complete, use the product-specific JetPack 7.2 flashing pages in the [resource hub](/jetpack_7_2_resource_hub/).
