# Use the Orbbec Gemini 305G with reComputer Robotics J401

URL: https://wiki.seeedstudio.com/recomputer_robotics_j401_orbbec_gemini_305g/

Connect one **Orbbec Gemini 305G** to a **reComputer Robotics J401** using the Seeed four-channel mini-FAKRA GMSL2 expansion board. This guide covers JetPack 6.2 and 7.2. You'll use OrbbecViewer to check both streams.

## Connect the camera

1. Shut down the reComputer Roboticd J401X and disconnect power.
2. Align the expansion board with the connectors outlined in red on the left. Secure it as shown on the right.
3. Connect the camera to **Link A (CH0)** using a compatible coaxial adapter cable. Power on the reComputer.

 ![J401 expansion connectors on the left and the installed GMSL2 board on the right](https://files.seeedstudio.com/wiki/reComputer-Jetson/orbbec_305g/gmsl_extension_header.jpg)
 ![hardware connection](https://files.seeedstudio.com/wiki/reComputer-Jetson/orbbec_305g/hardware_connection.jpg)

For connector details, see the [J401 expansion port guide](https://wiki.seeedstudio.com/recomputer_jetson_robotics_j401_getting_started/#extension-port).

## Prepare the Jetson

Open a terminal on the Jetson and check the Seeed image, kernel and G300 driver version.

```bash
grep 'Seeed Image Name' /etc/nv_tegra_release
uname -r
modinfo -F version g300
```

| JetPack | Supported Seeed J401 GMSL image | Kernel |
| --- | --- | --- |
| 6.2 | R36.4.3 | `5.15.148-tegra` |
| 7.2 | R39.2.0 | `6.8.12-1021-tegra` |

> **CAUTION**: Use this package only with the images listed above and the expansion board with an I²C switch at `0x70`. If a compatibility check fails, stop and verify the image and kernel before continuing.

 [Download the J401 camera package](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQB7x1hMFi1CTKD7WJXasLf3AV9bvvVu2CrxTFAvRvr-Sxc)

Save the ZIP file in the Jetson user's home directory (`~/`). Run these commands on either JetPack version.

```bash
sudo apt update
sudo apt install -y unzip wget device-tree-compiler
mkdir -p ~/j401-305g-guide
cd ~/j401-305g-guide
unzip ~/reComputer_robotics_j401-gemini305g.zip
```

 ![prepare_zip](https://files.seeedstudio.com/wiki/reComputer-Jetson/orbbec_305g/unzip.jpg)

## Configure the camera

Stop camera applications and robot motion tasks before proceeding. Select your JetPack version and run only the commands in that tab. The scripts back up the boot configuration. The final command reboots the Jetson after a successful installation.

**[Tab: JetPack 6.2]**

The supported images ship with G300 driver 1.2.03. Install [Orbbec's GMSL driver](https://github.com/orbbec/MIPI_Camera_Platform_Driver) 1.2.25 and the J401 device tree overlay. This updates shared video modules and may affect other cameras.

```bash
cd ~/j401-305g-guide
wget -O jp.zip 'https://raw.githubusercontent.com/orbbec/MIPI_Camera_Platform_Driver/main/bin/NVIDIA/NVIDIA_Jetson_Platforms/6.2/gmsl-driver-jetson-v1.2.25(JP6.2).zip'
bash setup-jp6.2.sh check
sudo bash setup-jp6.2.sh install
sudo reboot
```

**[Tab: JetPack 7.2]**

The bundled G300 driver 1.2.21 can detect the camera but return all-zero depth frames. Configure the I²C switch and camera overlay, then install the **Z16 depth fix**. The original module stays on disk.

```bash
cd ~/j401-305g-guide
bash setup-jp72.sh check
sudo bash setup-jp72.sh install
sudo bash z16-fix/install.sh
sudo reboot
```

> **TIP**: Already configured the 305G overlay with an earlier guide? If depth is black and the fix is missing, run only `sudo bash z16-fix/install.sh && sudo reboot` from the extracted package directory.

## Preview depth and color in OrbbecViewer

On the Jetson desktop, open a terminal and install the [Orbbec SDK v2.10.8 ARM64 package](https://github.com/orbbec/OrbbecSDK_v2/releases/tag/v2.10.8). It includes OrbbecViewer. If it's already installed, run `OrbbecViewer` directly.

```bash
cd ~/j401-305g-guide
wget -O OrbbecSDK_arm64.deb https://github.com/orbbec/OrbbecSDK_v2/releases/download/v2.10.8/OrbbecSDK_v2.10.8_arm64.deb
sudo apt install -y ./OrbbecSDK_arm64.deb
OrbbecViewer
```

1. Select **Orbbec Gemini 305g** from the device list in the upper left.
2. Click **Depth** and **Color** on the toolbar. Keep the default resolution.
3. Move a book slowly toward and away from the camera. The color view should follow the movement, and the book should change color in the depth view as its distance changes.

 ![OrbbecViewer](https://files.seeedstudio.com/wiki/reComputer-Jetson/orbbec_305g/orbbecviewer.jpg)

*On JetPack 7.2, both streams ran at 848 × 530 and approximately 30 fps. Color and depth capture were also verified on JetPack 6.2, but this Viewer release was tested only on JetPack 7.2.*

## Troubleshooting

### Color works but depth is black

Point the camera at a textured object and check that both lenses are clear. On JetPack 7.2, run `modinfo -n g300`. The path should end in `/updates/j401-305g/g300.ko`. If it doesn't, follow the JetPack 7.2 tab above. Reboot after installing the fix. Selecting the overlay in Jetson-IO alone does not install the module.

### The camera is missing from the device list

Power off the J401 before checking the Link A connection. After startup, check the kernel log for the I²C switch, link status `0x01` and the Gemini 305g device name.

```bash
sudo journalctl -k -b --no-pager | grep -Ei 'pca954x|check link status|Device Name: +Gemini|G300.*bound'
```

<details>
<summary>Optional: Switch the camera overlay with Jetson-IO on JetPack 7.2</summary>

After installing the J401 overlay, run `sudo /opt/nvidia/jetson-io/jetson-io.py`. Choose **Configure Jetson 22pin CSI Connector** → **Configure for compatible hardware**. Clear any conflicting selection and choose **Seeed J401 Orbbec Gemini 305G**. Return to **Save pin changes** and select **Save and reboot to reconfigure pins**.

</details>

<details>
<summary>Restore the original camera configuration</summary>

Save any later boot configuration changes before restoring the backup. Close OrbbecViewer and run the commands for your installation.

**[Tab: JetPack 6.2]**

```bash
cd ~/j401-305g-guide
sudo bash setup-jp6.2.sh rollback && sudo reboot
```

**[Tab: JetPack 7.2]**

```bash
cd ~/j401-305g-guide
sudo bash z16-fix/rollback.sh
sudo bash setup-jp72.sh rollback
sudo reboot
```

If you installed only the Z16 fix on an existing setup, run `sudo bash z16-fix/rollback.sh && sudo reboot` to remove just that fix.

</details>

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
