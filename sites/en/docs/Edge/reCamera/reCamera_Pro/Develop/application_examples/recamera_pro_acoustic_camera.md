---
description: Build an acoustic camera with reCamera Pro and the Seeed 16 Mic Array - flash the 96 kHz XMOS firmware and the USB-audio kernel, install the app, and overlay a live sound-source heatmap on video.
title: 'Acoustic Camera: Sound Source Localization with the 16 Mic Array'
keywords:
  - reCamera
  - reCamera Pro
  - Acoustic Camera
  - 16 Mic Array
  - XMOS XU316
  - sound source localization
  - beamforming
  - MUSIC
  - Edge AI
image: https://files.seeedstudio.com/wiki/reCamera-Pro/acoustic%20camera/20261231-135530.gif
slug: /recamera_pro_acoustic_camera
sku: 10003420
sidebar_position: 5
last_update:
  date: 12/31/2026
  author: Rick
url: https://wiki.seeedstudio.com/recamera_pro_acoustic_camera/
createdAt: '2026-12-30'
updatedAt: '2026-12-31'
---

# Acoustic Camera: Sound Source Localization with the 16 Mic Array

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/acoustic%20camera/20261231-135530.gif" alt="Acoustic camera live demo — sound-source heatmap tracking a real sound source" /></div>

*Live demo: the acoustic camera localizing a sound source in real time — the heatmap marks where the sound comes from.*

This guide shows you how to turn a **reCamera Pro** and a **16 Mic Array (XMOS XU316)** — an open-hardware microphone array you replicate yourself — into an **acoustic camera**: the array captures 16 channels of raw audio at 96 kHz, the camera computes a direction map of the strongest sound source, and the browser overlays the resulting **heatmap on live video** — so you can *see* where sound comes from.

**How it works (one sentence):** wideband **MUSIC beamforming** compares the phase relationships across all 16 microphones against the known array geometry (at an assumed source distance of 1.5 m) to estimate the direction of the dominant sound, and delay-and-sum beamforming estimates its frequency and level.

:::note What the heatmap means
The heatmap shows **relative response**, not calibrated sound pressure. Levels are **dBFS** (relative to digital full scale); sound-pressure and ultrasonic sensitivity require acoustic calibration. Reflections in a room can shift the apparent peak.
:::

Everything is open source:

- App: [respeaker/16micarray_acoustic_camera](https://github.com/respeaker/16micarray_acoustic_camera) (MIT)
- Array firmware + hardware design: [respeaker/16micarray_xmos_firmware](https://github.com/respeaker/16micarray_xmos_firmware) (MIT / CERN-OHL-P-2.0)

## 1. Hardware Preparation

<div align="center">
<table align="center">
 <tr>
  <th>reCamera Pro</th>
  <th>16 Mic Array (open hardware)</th>
 </tr>
 <tr>
  <td><div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/g/a/gallery_img_1_1.png" style={{width:300, height:'auto'}}/></div></td>
  <td><div style={{textAlign:'center'}}><img src="https://raw.githubusercontent.com/respeaker/16micarray_xmos_firmware/main/docs/array.png" style={{width:300, height:'auto'}}/></div></td>
 </tr>
 <tr>
  <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
   <a class="get_one_now_item" href="https://www.seeedstudio.com/reCamera-Pro-2GB.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}> Buy Now 🖱️</font></span></strong>
   </a>
  </div></td>
  <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
   <a class="get_one_now_item" href="https://github.com/respeaker/16micarray_xmos_firmware#hardware-design" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}> Replicate this build 🛠️</font></span></strong>
   </a>
  </div></td>
 </tr>
</table>
</div>

:::warning The 16 Mic Array is a demo build, not a finished accessory
The 16 Mic Array is **open-source hardware (CERN-OHL-P-2.0)**, published in the [Hardware design](https://github.com/respeaker/16micarray_xmos_firmware#hardware-design) section of the firmware repository: an EasyEDA Pro project with the full schematic, PCB layout and a BOM with LCSC part numbers. There is no buy link — to get one, you **replicate the build**:

1. Download the EasyEDA Pro project, order the PCB and components (the BOM lists LCSC part numbers), and have the board assembled — or use a turnkey PCB-fabrication + assembly service.
2. Assembly is not a beginner soldering project: the XMOS XU316 DSP is a fine-pitch QFN and the board carries 16 bottom-port MEMS microphones; reflow or hot-air assembly is required.
3. After assembly, flash the 96 kHz firmware over USB DFU ([Step 2](#2-flash-the-xmos-firmware-96-khz)).
:::

| Item | Notes |
| --- | --- |
| reCamera Pro (RV1126B) | Runs Linux; needs the USB-audio kernel from [Step 3](#3-flash-the-recamera-pro-kernel-bootimg) |
| 16 Mic Array (XU316, open hardware) | Replicated from the open design (see above). 16 MEMS microphones, USB Audio Class 2.0; must run the **96 kHz** XMOS firmware ([Step 2](#2-flash-the-xmos-firmware-96-khz)) |
| USB-C dock (hub) with a USB-C power-input port | Required. The array plugs into the dock, the dock's USB-C host plug goes into the camera's USB-C port, and external power feeds the dock's USB-C power input. The dock must pass USB 2.0 High Speed data |
| USB-C data cable | Connects the array to the dock. Charge-only cables will not work |
| Stable power supplies | Feed the dock's USB-C power input from a stable external supply (this powers the array); keep the camera on its own DC supply. Keep power stable during flashing and capture |
| Linux / macOS computer | For flashing the array (`dfu-util`) and copying the kernel image to the camera (`scp` / SSH over LAN) |

### Connect the array

Use a **USB-C dock (hub) that has a USB-C power-input port**. The verified connection chain is:

```text
16 Mic Array ──USB-C data cable──▶ USB-C dock ──USB-C host plug──▶ reCamera Pro USB-C port
                                      ▲
                           external power into the dock's
                              USB-C power-input port
```

1. Connect the **16 Mic Array** to the dock with a **USB-C data cable** (charge-only cables will not work).
2. Plug the dock's **USB-C host connector** into the **reCamera Pro's USB-C port**. The camera now acts as the USB **host** and the array as the USB **device**.
3. Feed **external power into the dock's USB-C power-input port** — this is what powers the mic array. Do not rely on the camera's USB-C port to power the array.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/acoustic%20camera/%E5%BE%AE%E4%BF%A1%E5%9B%BE%E7%89%87_20261231110228_200_5.jpg" alt="Real-shot wiring: 16 Mic Array to USB-C dock with external power, dock plugged into the reCamera Pro USB-C port" /></div>

*The verified wiring, shot on site: 16 Mic Array → USB-C data cable → USB-C dock (external power into its USB-C power input) → the dock's USB-C host plug into the reCamera Pro.*

:::warning The USB wired network (192.168.42.1) does not work in this setup
With the array connected, the Pro's USB-C port runs in **host mode**, so the USB-device wired network (`usb0` / NCM, **`192.168.42.1`**) is **no longer available** — this is expected, not a fault. Access the camera over the **LAN** instead: **Ethernet (PoE works well and is what we use day to day)** or Wi-Fi. Set up LAN access **before** connecting the array, and use the camera's LAN IP for SSH and for the app console (`http://<camera-LAN-ip>:8093/`).
:::

:::note Open hardware
The array's eight-sheet schematic, four-layer PCB layout and BOM (with LCSC part numbers) are open source (CERN-OHL-P-2.0) in the firmware repository: [hardware/EasyEDA-Pro/16 Mic Array v0.1](https://github.com/respeaker/16micarray_xmos_firmware/tree/main/hardware/EasyEDA-Pro/16%20Mic%20Array%20v0.1). Open `16 Mic Array v0.1.eprj3` with EasyEDA Pro. Key parts: XMOS XU316-1024-QF60B-C24 DSP, 16× MEMSensing MSM261DDB019 PDM microphones (66 dB(A) SNR), TI CDCLVC1108PWR clock buffer.
:::

## 2. Flash the XMOS Firmware (96 kHz)

The Acoustic Camera requires the **96 kHz** firmware image (v0.0.3, 0–40 kHz digital passband). **The 48 kHz firmware is incompatible with this demo.** Each image has a fixed sample rate; to switch rates you install the other image over USB.

| Sample rate | USB device name | VID:PID | DFU upgrade BIN |
| --- | --- | --- | --- |
| **96 kHz (required)** | `16 Mic Array(96K)` | `2886:0201` | [16_Mic_Array_96k_v0.0.3_upgrade.bin](https://github.com/respeaker/16micarray_xmos_firmware/blob/main/firmwares/16_Mic_Array_96k_v0.0.3_upgrade.bin) |
| 48 kHz (not for this demo) | `16 Mic Array(48K)` | `2886:0202` | [16_Mic_Array_48k_v0.0.3_upgrade.bin](https://github.com/respeaker/16micarray_xmos_firmware/blob/main/firmwares/16_Mic_Array_48k_v0.0.3_upgrade.bin) |

:::warning
The factory image `16_Mic_Array.bin` is for **initial programming only** — never send it over USB DFU. Use the `*_upgrade.bin` files above.
:::

### 2.1 Install dfu-util 0.11

```sh
# Debian / Ubuntu
sudo apt install dfu-util

# macOS
brew install dfu-util
```

The prebuilt upgrade images are verified with **dfu-util 0.11**.

### 2.2 Download and verify the firmware

Clone the firmware repository (or download the two files from the links above), then verify the checksums:

```sh
git clone https://github.com/respeaker/16micarray_xmos_firmware.git
cd 16micarray_xmos_firmware
(cd firmwares && sha256sum -c SHA256SUMS)   # macOS: shasum -a 256 -c SHA256SUMS
```

Continue only when both files report `OK`.

### 2.3 Check the current firmware

Close all recording apps, connect the array to your computer, and list DFU devices:

```sh
dfu-util -l
```

Exactly one array should appear. Note its **current** VID:PID: `2886:0202` means it is running 48 kHz; `2886:0201` means 96 kHz. If it shows neither, check the board and firmware version before proceeding.

### 2.4 Flash (example: 48 kHz → 96 kHz)

Select the **current** device ID and send the **target** image. Keep USB and power connected until the array restarts:

```sh
dfu-util -d 2886:0202,2886:0202 -a 0 -E 3 -D firmwares/16_Mic_Array_96k_v0.0.3_upgrade.bin -R
dfu-util -l
```

- The `-d` ID is the array's **current** runtime ID from `dfu-util -l` (`2886:0202` = running 48 kHz, `2886:0201` = running 96 kHz) — **not** the target image's ID. Picking the wrong one makes dfu-util find no device.
- Already on 96 kHz and re-flashing? Use `-d 2886:0201,2886:0201`.
- After the restart, `dfu-util -l` must show **`ver=0003`** and the target PID **`2886:0201`**. If the device is missing after the update, check USB power, re-plug the array and run `dfu-util -l` again before retrying.

:::note "Invalid suffix signature" warning
A raw upgrade BIN has no DFU suffix. dfu-util 0.11 may warn about an invalid suffix signature and continue — this is expected for these files.
:::

## 3. Flash the reCamera Pro Kernel (boot.img)

The main path below runs **entirely over SSH on your LAN**: back up the boot partition, copy `boot.img` to the camera, write it with `dd`, verify the checksum, reboot. This is the route verified end-to-end for this demo — **no USB flashing tool and no Loader mode are needed** as long as the camera boots normally. Loader mode is only a rescue path for a camera that no longer boots ([3.6](#36-recovery-loader-mode-rescue-path)).

### Why this is needed

The **factory kernel** of reCamera Pro does not include the ALSA USB Audio driver (`snd-usb-audio`), and the USB OTG port defaults to **device** mode. With the factory kernel the array can enumerate on USB but **no sound card appears** and recording is impossible.

The development [`boot.img`](https://github.com/respeaker/16micarray_acoustic_camera/blob/main/firmware/boot.img) bundles Linux **6.1.157**, the device tree and board overlays, and fixes both problems:

- **USB audio built in** — `snd-usb-audio` is compiled into the kernel; no `.ko` file or `modprobe` needed.
- **USB host mode** — on the `Base Board`, the `fdt_overlay_baseboard_1` overlay sets the OTG controller (`usb@21500000`) to `dr_mode = "host"`, so the camera enumerates the array as a USB host (the array itself is powered from the dock's external supply — see [Connect the array](#connect-the-array)).

### 3.1 Check your board first

Over SSH (Ethernet or Wi-Fi), run on the camera:

```sh
tr '\0' '\n' < /proc/device-tree/model
tr '\0' '\n' < /proc/device-tree/recamera2-baseboard
uname -r
```

Expect `Rockchip RV1126B RECAMERA PRO Board` and `Base Board`. **If your board differs, or the installed system's compatibility with this kernel is unknown, stop and check the firmware build first.** Back up important data.

:::warning You will lose the USB network connection
After this kernel is flashed, the OTG port runs in USB **host** mode, so the USB wired network (`usb0`, **`192.168.42.1`**) no longer works. If you SSH into the camera over the USB network cable today, switch to **LAN access (Ethernet/PoE or Wi-Fi) now** — otherwise you will lose access to the camera after flashing. The app also enables host mode automatically at startup, with the same effect.
:::

:::warning Back up the original boot partition
Back up the camera's boot partition **before** writing anything ([Step 3.3](#33-back-up-the-original-boot-partition)) and keep the backup on your computer. If the new kernel misbehaves while the camera still boots, write the backup back the same way (Rollback in [Step 3.4](#34-upload-and-write-bootimg-over-ssh)). Without a backup you may need a full firmware recovery.
:::

### 3.2 Download boot.img and verify

Download [`firmware/boot.img`](https://github.com/respeaker/16micarray_acoustic_camera/blob/main/firmware/boot.img) from the app repository to a Linux computer, then verify:

```sh
echo '8812d5c3105651ed5eedec86f07c5973f3996f98f18acb74412aaf5ebee2ba7a  boot.img' | sha256sum -c -
```

Continue only if the checksum reports `boot.img: OK`.

### 3.3 Back up the original boot partition

On the standard reCamera Pro firmware the boot partition is **`/dev/mmcblk0p6`** (11 MB; the root filesystem is `mmcblk0p7`). Confirm the layout on your camera before writing anything:

```sh
# On the camera
cat /proc/cmdline | tr ' ' '\n' | grep blkdevparts   # expect ...10M(recovery),11M(boot),3G(rootfs)...
cat /sys/block/mmcblk0/mmcblk0p6/size               # expect 22528 (512-byte sectors = 11 MB)
```

If your layout differs, stop and identify the correct boot partition first.

Back up the whole partition, then pull the backup to your computer:

```sh
# On the camera
dd if=/dev/mmcblk0p6 of=/userdata/boot-backup.img bs=1M
sync
```

```sh
# On your computer
scp recamera@<camera-ip>:/userdata/boot-backup.img .
```

Keep this file safe — it is your rollback path.

### 3.4 Upload and write boot.img over SSH

Copy the verified `boot.img` to the camera, then `sync` — writes to `/userdata` that are not synced can be lost if the camera reboots abnormally:

```sh
# On your computer
scp boot.img recamera@<camera-ip>:/userdata/boot-new.img
ssh recamera@<camera-ip> 'sync'
```

On the camera, confirm the upload is intact, then write **only the boot partition**:

```sh
# On the camera
md5sum /userdata/boot-new.img    # must match `md5sum boot.img` on your computer
dd if=/userdata/boot-new.img of=/dev/mmcblk0p6 bs=1M conv=fsync
```

Read back exactly the image size and compare checksums. The partition is 11 MB but this `boot.img` is **6,818,304 bytes** — reading the whole partition would include leftover trailing data and never match:

```sh
# On the camera
head -c 6818304 /dev/mmcblk0p6 | md5sum    # must equal the md5 of boot.img
```

Reboot only when the checksums match:

```sh
reboot
```

The camera comes back in about a minute. SSH back in over the LAN and confirm the new kernel is running:

```sh
uname -a    # expect 6.1.157 ... #1 SMP Tue Dec 22 19:45:26 CST 2026
```

**Rollback** — if anything goes wrong while the camera still boots, write the backup back the same way:

```sh
# On your computer
scp boot-backup.img recamera@<camera-ip>:/userdata/boot-backup.img
```

```sh
# On the camera
sync
dd if=/userdata/boot-backup.img of=/dev/mmcblk0p6 bs=1M conv=fsync
reboot
```

If the camera no longer boots at all, see [3.6 Recovery: Loader mode](#36-recovery-loader-mode-rescue-path).

### 3.5 Verify USB audio

Reconnect the array through the powered USB-C dock ([Connect the array](#connect-the-array)), SSH back in over the LAN (Ethernet/PoE or Wi-Fi), and run:

```sh
uname -r
tr '\0' '\n' < /proc/device-tree/usb@21500000/dr_mode
ls -d /sys/bus/usb/drivers/snd-usb-audio
cat /proc/asound/cards
cat /proc/asound/card*/stream0
```

On `Base Board` expect:

- kernel **`6.1.157`**, USB mode **`host`**, and the `snd-usb-audio` driver directory present;
- `16 Mic Array(96K)` in `/proc/asound/cards`;
- one capture mode in `stream0` listing **`Channels: 16`**, **`Format: S32_LE`** and **`Rates: 96000`** together.

### 3.6 Recovery: Loader mode (rescue path)

:::note
This is a **rescue path for a camera that no longer boots** — it is not part of the normal procedure. The SSH + `dd` route above is the one verified end-to-end for this demo.
:::

If the write was interrupted or the new kernel prevents Linux from booting, SSH and `dd` are no longer available. The Rockchip USB recovery route is:

1. **Disconnect the array.** Connect the camera's USB 3.0 port directly to the computer with a data cable, and use stable DC power.
2. Get the Rockchip `upgrade_tool` utility and enter Loader mode (hold **BOOT**, briefly press **RESET**, keep holding **BOOT** ~5 s, release) — follow the [reCamera Pro BSP flashing guide](/recamera_pro_bsp_flash_boot/) and the [Loader mode instructions](/recamera_pro_debian/#put-recamera-pro-into-loader-mode).
3. Restore the original `boot.img` from your installed firmware with `sudo "$TOOL" di -b ./boot.img`, then `sudo "$TOOL" rd` to reboot.

:::warning Known limitation from our testing
In our testing (2026-11-19), `upgrade_tool` v2.26 and v2.44 both failed to read the partition table on this board (`pl`: *Reading partition info failed*; `di -b`: *parameter invalid*), which is why this demo uses the SSH + `dd` route instead. If `upgrade_tool` fails the same way for you, use the official full-firmware recovery flow in the [BSP flashing guide](/recamera_pro_bsp_flash_boot/) (SocToolKit or the SD upgrade card).
:::

## 4. Install the Acoustic Camera App

The Acoustic Camera app is available in the reCamera Pro **App Center** (app store):

1. Open the reCamera Pro web UI in your browser and go to **App Center**.
2. Search for **acoustic-camera** and click **Install**.
3. After installation, click **Launch** — the app opens at `http://<camera-ip>:8093/`.

The app starts automatically on boot and keeps running across reboots. You can also open `http://<camera-ip>:8093/` directly from any browser on the same LAN.

## 5. Use the App

Open the app from the App Center (**Launch**), or browse to:

```text
http://<camera-ip>:8093/
```

Replace `<camera-ip>` with your camera's **LAN** address (Ethernet/PoE or Wi-Fi). The USB wired address `192.168.42.1` does **not** work in this setup — the USB-C port is in host mode while the array is connected. The interface supports **EN / 中文** and remembers your choice.

:::warning Trusted LAN only
Anyone who can reach port **8093** can view live video and change shared settings. There is **no login and no transport encryption**. Never expose this port to the public internet.
:::

On startup the app automatically enables USB host mode if needed and detects the array (bounded retries for up to ~30 s, showing a "detecting" state). If detection fails, it shows a specific error code — see [Q&A / Troubleshooting](#7-qa--troubleshooting).

### Locate a sound source

- **Sound map** — Start with the **4–12 kHz** band. Rustle a piece of paper about 1.5 m in front of the array and move it sideways: the white circle marks the strongest direction, with its frequency and level. Drag the band limits anywhere within **0.5–40 kHz**. The sound map works even without video.
- **Ultrasound** — For ultrasonic leaks (e.g. compressed-air equipment), compare the **36–40 kHz** spectrum with the equipment on and off.
- **Trigger threshold** — Set it just above the background level so only real sources light up.
- **Contrast threshold** — Rejects peaks that barely exceed the map median.
- **Background suppression** — When enabling it, or changing bands while it is enabled, **keep the target quiet for two seconds** so background learning can finish.

### Overlay on video

- Mount the camera lens **near the array center, facing the same direction**.
- Under **Alignment**, center a known source using the **azimuth and elevation offsets**.
- Check the frame edges; enable **Mirror sound map** if left and right are reversed.
- The main stream uses go2rtc and a browser with HEVC support (up to 3840 × 2160); the 640 × 360 **Preview** uses FFmpeg and the camera's RTSP substream.

## 6. Verify the Audio Path (optional)

:::warning Stop the app before recording manually
While the Acoustic Camera app is running, it holds the array's capture device **exclusively**. If you run `arecord` yourself at the same time, it fails with **`Device or resource busy`** — this is expected behavior, not a hardware fault. Always follow this order: **stop the app → record → start the app again**.
:::

**1. Stop the app.** In the reCamera Pro web UI, open **App Center** and **Stop** the acoustic-camera app.

**2. Check the device numbers.** On the camera over SSH (Ethernet/Wi-Fi):

```sh
lsusb                     # expect 2886:0201  Seeed Studio 16 Mic Array(96K)
cat /proc/asound/cards    # note the card number of "16 Mic Array(96K)"
arecord -l                # confirm card/device numbers
```

The card number is **not fixed** — it depends on enumeration order. `hw:1,0` below is only an example; use the number `/proc/asound/cards` actually shows for `16 Mic Array(96K)`.

**3. Record 5 seconds from all 16 channels** (adjust `hw:1,0` to your actual card number):

```sh
arecord -D hw:1,0 -f S32_LE -c 16 -r 96000 -d 5 test.wav
```

A successful recording confirms the full chain: array → USB host → kernel driver → ALSA. Play `test.wav` back on a computer with a 16-channel-capable player, or check its format with `soxi test.wav` / `ffprobe test.wav`.

**4. Start the app again** in App Center (**Launch**) so the sound map keeps working.

## 7. Q&A / Troubleshooting

For general reCamera Pro issues (network, firmware, RTSP, WebUI), see the [reCamera Pro FAQ](/recamera_pro_qa/).

### `arecord` fails with "Device or resource busy"

The array is already held by another program — most often **the Acoustic Camera app itself**, which captures exclusively while running. **Stop the app in App Center first**, then record, then launch the app again ([Step 6](#6-verify-the-audio-path-optional)). The app reports the same conflict as **`arrayBusy`** if something else holds the array when it starts.

### The array enumerates but no sound card appears

`lsusb` shows `2886:0201` but `/proc/asound/cards` has no `16 Mic Array(96K)` — the running kernel lacks USB audio support. Flash the development `boot.img` ([Step 3](#3-flash-the-recamera-pro-kernel-bootimg)). The app reports this case as **`kernelNoUsbAudio`**.

### App error codes

| Code | Meaning | What to do |
| --- | --- | --- |
| `arrayDetecting` | Detection in progress (retries up to ~30 s) | Wait; check the USB connection if it persists |
| `arrayMissing` | No array found on USB at all | Check the USB-C cables, the dock's external power, and that the array is connected; re-plug and retry |
| `kernelNoUsbAudio` | Array visible on USB but no ALSA sound card | Flash the development `boot.img` (Step 3) |
| `arrayFormat` | Sound card exists but format mismatch | Confirm the **96 kHz** firmware (`2886:0201`, 16 ch, S32_LE, 96000 Hz); re-flash Step 2 if needed |
| `arrayBusy` | Array is held by another program (often a manual `arecord` still running) | Close other recording tools using the array, then restart the app |
| `arrayMultiple` | More than one array detected | Connect exactly one array |

The app recovers automatically after a camera reboot: it re-enables USB host mode, re-detects the array, and resumes streaming.

### Capture stops mid-session

First suspect **power and cabling**: the verified setup powers the array through the dock's USB-C power input. Check the dock's external power supply and both USB-C cables, use known-good USB 2.0 High Speed **data** cables, and keep the camera on its DC supply. Then close other recording tools and check `dmesg` for USB disconnects.

### Spectrum shows activity but no hotspot

Check the selected band and **both thresholds** in Sound map. Wait for background learning to finish (keep the target quiet for ~2 s after enabling Background suppression or changing bands).

### No video in the overlay

Select **Alignment → Video source → Preview**. Check the go2rtc `main` stream on port **1984** and FFmpeg access to `rtsp://127.0.0.1:5554/live/1` on the camera. The sound map itself works without video.

### Only two channels record

USB **Full Speed** exposes only M01/M02. Make sure the whole chain negotiates **High Speed**: use a USB 2.0 High Speed capable dock and data cables.

### Collect logs for support

If the problem persists, collect logs on the camera (over SSH) and send them to Seeed support.

**1. On the camera, pack the logs:**

```sh
# Locate the app log (path may vary with the installed version)
APP_LOG=$(find /userdata -name 'app.log' -path '*acoustic*' 2>/dev/null | head -1)

mkdir -p /tmp/acoustic-logs
[ -n "$APP_LOG" ] && cp "$APP_LOG" /tmp/acoustic-logs/
dmesg > /tmp/acoustic-logs/dmesg.log
lsusb -v > /tmp/acoustic-logs/lsusb.log 2>&1
lsusb -t >> /tmp/acoustic-logs/lsusb.log 2>&1
cp -r /proc/asound /tmp/acoustic-logs/asound 2>/dev/null
uname -a > /tmp/acoustic-logs/system.log
tr '\0' '\n' < /proc/device-tree/model >> /tmp/acoustic-logs/system.log
cat /sys/devices/platform/21400000.usb2-phy/otg_mode >> /tmp/acoustic-logs/system.log 2>/dev/null

tar czf /tmp/acoustic-logs-$(date +%Y%m%d-%H%M%S).tar.gz -C /tmp acoustic-logs
ls -l /tmp/acoustic-logs-*.tar.gz
```

**2. Pull the archive back to your computer:**

```sh
scp recamera@<camera-ip>:/tmp/acoustic-logs-*.tar.gz .
```

**3. Email support:** send the archive together with a description of the problem, your hardware setup (camera model, array firmware version, dock/connection setup) and firmware versions (`uname -r`, app version) to **techsupport@seeed.io**.

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a> 
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a> 
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
