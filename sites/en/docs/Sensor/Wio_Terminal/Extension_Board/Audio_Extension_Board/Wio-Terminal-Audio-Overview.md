---
description: "Hardware wiring and Seeed Arduino Audio library overview for pairing Wio Terminal I2S with the WM8960-based ReSpeaker 2-Mics Pi HAT."
title: Audio Library For Wio Terminal Overview
keywords:
  - Wio_terminal Audio
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /Wio-Terminal-Audio-Overview
sku: A1716470
last_update:
  date: 1/16/2023
  author: jianjing Huang
createdAt: '2023-01-16'
updatedAt: '2026-01-07'
url: https://wiki.seeedstudio.com/Wio-Terminal-Audio-Overview/
---

# Audio Library For Wio Terminal Overview

<div align="center"><img src="https://files.seeedstudio.com/wiki/Wio-Terminal-Audio/peak.gif"/></div>

This wiki introduces how to use the Audio library with Wio Terminal using [**ReSpeaker 2-Mic Hat**](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html). With the help of this library, you are able to record, play and analysis audio using Wio Terminal! Furthermore, this audio library can be implemented into different areas such as Speech recognition and much more!

## Hardware Required

- [**Wio Terminal**](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)

- [**ReSpeaker 2-Mics Pi HAT**](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

- *40 Pin Pi HAT Adapter board for Wio Terminal (Not released yet)*

## Hardware Connection

> For now, if you want to test out the software, you will fly out leads.

<div align="center"><img src="https://files.seeedstudio.com/wiki/Wio-Terminal-Audio/ai-wt.png"/></div>

## Getting Started

To get started with the Audio library for Wio Terminal, please follow through the followings:

## Installing the Seeed_Arduino_Audio

1. Visit the [Seeed_Arduino_Audio](https://github.com/Seeed-Studio/Seeed_Arduino_Audio) repositories and download the entire repo to your local drive.

2. Now, the  library can be installed to the Arduino IDE. Open the Arduino IDE, and click `sketch` -> `Include Library` -> `Add .ZIP Library`, and choose the `Seeed_Arduino_Audio` file that you've have just downloaded.

![InstallLibrary](https://files.seeedstudio.com/wiki/Wio-Terminal/img/Xnip2019-11-21_15-50-13.jpg)

## Installing the FS libraries for Wio Terminal

- Please visit the official [**Wio Terminal File System wiki**](https://wiki.seeedstudio.com/Wio-Terminal-FS-Overview/) page.
