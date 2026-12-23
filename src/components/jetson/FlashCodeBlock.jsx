/**
 * FlashCodeBlock.tsx
 * ------------------
 * This file contains reusable React components that display flashing-related
 * shell commands for Jetson devices, such as verifying SHA256, extracting tarballs,
 * and executing the flash script.
 *
 * The components rely on Zustand state (via `useJetsonStore`) to retrieve
 * the selected filename and foldername values dynamically.
 *
 * Components:
 *  - VerifySHA256: Displays a SHA256 checksum verification command
 *  - ExtractFile: Displays the tar extraction command
 *  - FlashCMD: Displays a sequence of flashing commands
 *
 * Dependencies:
 *  - Zustand (useJetsonStore)
 *  - @theme/CodeBlock (Docusaurus code block component)
 */
import React from 'react';
import CodeBlock from '@theme/CodeBlock';
import { useLocation } from '@docusaurus/router';
import { useJetsonStore } from '@site/src/stores/useJetsonStore';
import { getL4TData } from '@site/src/components/jetson/DownloadLink';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

const RUGGED_PRODUCTS = ['j4012rugged', 'j3011rugged'];
const J601_PRODUCTS = {
  j6015robotics: {
    module: 'AGX Thor T5000',
    board: 'recomputer-thor-carrier-j6015',
    recoveryId: '0955:7026',
  },
  j6014robotics: {
    module: 'AGX Thor T4000',
    board: 'recomputer-thor-carrier-j6014',
    recoveryId: '0955:7226',
  },
};

const normalizeLang = (lang = 'en') => {
  const l = String(lang).toLowerCase();

  if (l === 'cn' || l.startsWith('zh')) return 'zh';
  if (l.startsWith('ja')) return 'ja';
  if (l.startsWith('es')) return 'es';
  if (l.startsWith('pt')) return 'pt';
  if (l.startsWith('en')) return 'en';

  return 'en';
};

const getLangFromPathname = (pathname = '/') => {
  if (pathname.startsWith('/pt-br')) return 'pt';
  if (pathname.startsWith('/cn')) return 'zh';
  if (pathname.startsWith('/ja')) return 'ja';
  if (pathname.startsWith('/es')) return 'es';
  return 'en';
};

const useLocalizedTexts = (lang) => {
  const { i18n } = useDocusaurusContext();
  const location = useLocation();

  const currentLang = lang
    ? normalizeLang(lang)
    : getLangFromPathname(location.pathname || '/') || normalizeLang(i18n.currentLocale);

  return content[currentLang] || content.en;
};

// 多语言内容配置（en / zh / ja / es / pt）
const content = {
  en: {
    // VerifySHA256
    verifySha256Intro: "To verify the SHA256 hash of the downloaded file, run in terminal:",
    verifySha256Note:
      "If the resulting hash matches the SHA256 hash provided in the wiki, it confirms that the firmware you downloaded is complete and intact.",
    forExample: "For example:",

    // Requirements
    ubuntuHost: "Ubuntu Host Computer",
    usbMicroB: "USB Micro-B data transmission cable",
    usbTypeC: "USB Type-C data transmission cable",

    // Recovery mode
    recoveryModeNote:
      "Before we can move on to the installation steps, we need to make sure that the board is in force recovery mode.",
    recoveryModeNoteNext:
      "Before we can move on to the next step, we need to make sure that the board is in force recovery mode.",
    recoveryModeClickStep: 'Click the "step-by-step" to see how to enter recovery mode.',
    stepByStep: "Step-by-Step",

    // Recovery steps content
    recoveryIntro:
      "Before flashing, ensure your Jetson device is properly connected via USB and powered on. The USB connection is necessary for the host PC to detect the device and communicate via recovery mode.",
    recoveryVideoTitle: "Enter Force Recovery Mode (reComputer Mini)",

    // Common steps
    step1: "Step 1.",
    step2: "Step 2.",
    step3: "Step 3.",
    step4: "Step 4.",
    step5: "Step 5.",

    // Recovery steps
    connectUsbDevice:
      "Connect a USB Micro-B cable between USB2.0 DEVICE port and the Ubuntu host PC.",
    insertRecovery:
      "Use a pin and insert into the RECOVERY hole to press recovery button and hold it.",
    connectPower: "Connect the power supply.",
    releaseRecovery: "Release the RECOVERY hole.",

    // Switch steps
    switchReset: "Switch the switch to the RESET mode.",
    powerUpCarrier: "Power up the carrier board by connecting the power cable.",
    connectUsbc:
      "Connect the board to the Ubuntu host PC with a USB Type-C data transmission cable.",
    runLsusb:
      "On the Linux host PC, open a Terminal window and enter the command lsusb. If the returned content has one of the following outputs according to the Jetson SoM you use, then the board is in force recovery mode.",

    // Jumper steps
    useJumper: "Use a jumper wire to connect the FC REC pin and the GND pin.",
    powerRecomputer:
      "Power up the reComputer by connecting the included cable from the power adapter.",

    // Industrial/ReServer specific steps
    connectUsbTypeC:
      "Connect a USB Type-C cable between USB2.0 DEVICE port and your PC.",
    connectUsbTypeCDevice:
      "Connect a USB Type-C cable between DEVICE port and your PC.",
    insertRecoveryHole:
      "Use a pin and insert into the RECOVERY hole to press recovery button and while holding this.",
    insertRecHole:
      "Use a pin and insert into the REC hole to press recovery button and while holding this.",
    connect2PinPower:
      "Connect the included 2-Pin Terminal block power connector to the power connector on the board and connect the included power adapter with a power cord to turn on the board.",
    releaseRecoveryHole: "Release the RECOVERY hole.",
    releaseRecHole: "Release the REC hole.",

    // J501 specific
    connectUsbFirst:
      "Connect the board to the Ubuntu host PC with a USB Type-C data transmission cable.",
    powerUpFirst: "Power up the carrier board by connecting the power cable.",
    releaseForceCovery: "Release the force recovery button.",
    classicJ501ConnectRecoveryUsb: "Connect the dedicated recovery USB Type-C port to the Ubuntu host PC.",
    classicJ501PressRecovery: "Press and hold the recovery button.",
    j501MiniHoldReset: "Keep pressing button to the RESET mode.",
    maxnWarningIntro: "If you are using an Orin NX 16GB/8GB module,",
    maxnWarningAction: "do not enable MAXN SUPER mode",
    maxnWarningBody: "The cooling capacity of the reComputer J401 carrier board is insufficient to support it, and forcing this mode may result in permanent damage to the module.",
    classicJ501RecoveryAlt: "reComputer Classic J501 recovery button and USB port",
    j501ForceRecoveryVideoTitle: "J501 Enter Force Recovery Mode",
    flashPortAlt: "Flash Port",
    usbConnectionAlt: "USB Connection",

    // Device detection
    deviceNotDetected: "If the device is not detected, try the following:",
    reconnectUsb: "Reconnect the USB cable.",
    differentPort: "Use a different USB port (preferably USB 2.0).",
    ensureRecovery: "Ensure the device is in recovery mode (press and hold Recovery + Reset).",
    ensureRecoverySimple: "Ensure the device is in recovery mode.",

    afterRecoveryMode:
      "After the device enters recovery mode, open a Terminal and run on the Linux host PC:",
    recoveryModeIds:
      "If the output includes one of the following IDs, the board is in force recovery mode:",

    // Orin variants
    orinNx16gb: "For Orin NX 16GB:",
    orinNx8gb: "For Orin NX 8GB:",
    orinNano8gb: "For Orin Nano 8GB:",
    orinNano4gb: "For Orin Nano 4GB:",
    xavierNx: "For Xavier NX:",
    agxOrin32gb: "For AGX Orin 32GB:",
    agxOrin64gb: "For AGX Orin 64GB:",

    imageExample: "The below image is for Orin Nano 8GB:",
    imageExampleAgx: "The below image is for AGX Orin 32GB:",

    // ExtractAndFlash
    step1Extract: "Step 1:",
    extractImageFile: "Extract the downloaded image file on the Ubuntu host PC:",
    step2Flash: "Step 2:",
    executeFlashCommand:
      "Execute the following command to flash JetPack system to the NVMe SSD:",
    flashSuccess: "You will see the following output if the flashing process is successful:",
    flashDuration: "The flash command may run for 2–10 minutes.",
    step3Connect: "Step 3:",
    connectDisplay:
      "Connect the Jetson to a display using the connector on the board (HDMI or Type-C, depending on your carrier board) and finish the initial configuration setup:",
    systemConfiguration: "Please complete the System Configuration according to your needs.",
    step4Optional: "Step 4 (Optional):",
    installJetpack: "Install Nvidia Jetpack SDK",
    installJetpackInstructions:
      "Please open the terminal on the Jetson device and execute the following commands:",

    // Host Environment
    hostRecommendation: "Host Recommendation",
    hostRecommendationText:
      "We recommend that you use physical Ubuntu host devices instead of virtual machines.",
    hostRecommendationTable: "Please refer to the table below to prepare the host machine.",
    jetpackVersion: "JetPack Version",
    ubuntuVersion: "Ubuntu Version (Host Computer)",
    hostJetpack72Note:
      "For JetPack 7.2, Ubuntu 24.04 is supported for flashing and target-side component installation only. Use Ubuntu 20.04 or 22.04 if you need host development components.",

    // Button headers
    buttonHeader: "Button Header",
    description: "Description",

    // Path placeholder
    pathToImage: "<path-to-image>",

    // Product names
    or: "or",

    // Switch/Reset images alt text
    switchToReset: "Switch to RESET",
    recoveryModeStep: "Recovery Mode Step",
    gifAboutReset: "gif about RESET",
    buttonAboutReset: "button about RESET",
    pinLayout: "Pin layout",
    lsusbResult: "lsusb result",
    jetsonFirstBoot: "Jetson first boot configuration",

    // J601
    j601CarrierBefore: "J601 carrier board with an NVIDIA Jetson ",
    j601CarrierAfter: " module and suitable cooling",
    j601NvmeSsd: "NVMe M.2 2280 SSD installed in the Key M slot",
    j601PowerSupply: "19–48 V DC power supply connected through XT30",
    j601UbuntuHostDetail: ": physical Ubuntu 22.04 or 24.04 PC with at least 220 GB of free storage",
    j601FirstBootPeripherals: "HDMI display, keyboard, and mouse for first boot",
    j601DevelopToolBefore: "For software flashing with Seeed Jetson DevelopTool, follow the ",
    j601GettingStartedGuide: "J601 getting started guide",
    j601GettingStartedFlashHref: "/jetson/recomputer_robotics_j601/getting_started/#flash-jetpack",
    j601DevelopToolMid: " or watch the ",
    j601FlashingTutorial: "flashing tutorial",
    j601DevelopToolAfter: ".",
    j601EraseWarning:
      "Flashing erases data on the target NVMe SSD. Back up important data before starting, and keep power and USB connected until flashing completes.",
    j601RecoveryStep1Before: "With the board powered off, connect the host PC to the ",
    j601RecoveryPortJ4: "USB 3.0 Type-C recovery/flashing port (J4)",
    j601RecoveryStep1After: ". The USB 2.0 Type-C debug port (J3) is a separate connector.",
    j601RecoveryStep2Before: "Press and hold ",
    j601RecoveryStep2After: ".",
    j601RecoveryStep3: "Connect the 19–48 V DC power supply through XT30.",
    j601RecoveryStep4Before: "Release ",
    j601RecoveryStep4After: " after two seconds.",
    j601RecoveryPortAlt: "J601 USB-C flashing port and recovery button connections",
    j601LsusbAlt: "Ubuntu host lsusb output while a J601 is in Force Recovery Mode",
    j601RecoveryMissingId:
      "If the expected ID is missing, check the data cable and recovery port, then repeat the recovery sequence before continuing.",
    j601ResourcesTitle: "reComputer Robotics J601 Resources",
    j601GettingStartedHref: "/jetson/recomputer_robotics_j601/getting_started/",
    j601ResourceGettingStarted: "Getting Started & Software Flashing",
    j601HardwareHref: "/jetson/recomputer_robotics_j601/hardware_and_interface_usage/",
    j601ResourceHardware: "Hardware & I/O",
    j601ResourceDatasheet: "Carrier Board Datasheet",
    j601ResourceSchematic: "Carrier Board Schematic",
    j601Resource3dModel: "3D Mechanical Model",
    j601ResourceBsp: "BSP & Device-Tree Source",
    j601ResourceCarrier: "J601 Carrier Board",
    j601ResourceCatalog: "Jetson Product Catalog",
    j601ResourceOnePager: "Jetson AGX One Pager",
    j601ResourceSuccessCases: "Jetson Success Cases",
    j601WaitForDownload: "Wait for the download to finish before extracting it."
  },

  // 中文（简体）
  zh: {
    // VerifySHA256
    verifySha256Intro: "要校验已下载文件的 SHA256 散列值，请在终端执行：",
    verifySha256Note:
      "如果计算结果与文档给出的 SHA256 值一致，则说明你下载的固件完整且未被篡改。",
    forExample: "例如：",

    // Requirements
    ubuntuHost: "Ubuntu 主机电脑",
    usbMicroB: "USB Micro-B 数据线",
    usbTypeC: "USB Type-C 数据线",

    // Recovery mode
    recoveryModeNote: "在继续安装步骤前，请确认主板已进入强制恢复（Force Recovery）模式。",
    recoveryModeNoteNext: "在进入下一步前，请确认主板已进入强制恢复（Force Recovery）模式。",
    recoveryModeClickStep: "点击“分步说明”查看进入恢复模式的方法。",
    stepByStep: "分步说明",

    // Recovery steps content
    recoveryIntro:
      "开始刷写前，请确保 Jetson 设备已通过 USB 正确连接并上电。USB 连接用于让主机识别设备并在恢复模式下通信。",
    recoveryVideoTitle: "进入强制恢复模式（reComputer Mini）",

    // Common steps
    step1: "步骤 1.",
    step2: "步骤 2.",
    step3: "步骤 3.",
    step4: "步骤 4.",
    step5: "步骤 5.",

    // Recovery steps
    connectUsbDevice: "使用 USB Micro-B 线将 USB2.0 DEVICE 口与 Ubuntu 主机相连。",
    insertRecovery: "用细针按住 RECOVERY 孔内的恢复按钮并保持。",
    connectPower: "接通电源。",
    releaseRecovery: "松开 RECOVERY 按钮。",

    // Switch steps
    switchReset: "将拨码开关切至 RESET 档位。",
    powerUpCarrier: "连接电源线，为载板上电。",
    connectUsbc: "用 USB Type-C 数据线将载板与 Ubuntu 主机连接。",
    runLsusb:
      "在 Linux 主机上打开终端，执行 lsusb。若输出中包含与你所用 Jetson SoM 对应的下列任一条目，则表示已进入强制恢复模式。",

    // Jumper steps
    useJumper: "用跳线短接 FC REC 与 GND 引脚。",
    powerRecomputer: "将电源适配器连接至设备，为 reComputer 上电。",

    // Industrial/ReServer specific steps
    connectUsbTypeC: "用 USB Type-C 线将 USB2.0 DEVICE 口与电脑连接。",
    connectUsbTypeCDevice: "用 USB Type-C 线将 DEVICE 口与电脑连接。",
    insertRecoveryHole: "用细针按住 RECOVERY 孔内的恢复按钮并保持。",
    insertRecHole: "用细针按住 REC 孔内的恢复按钮并保持。",
    connect2PinPower:
      "将随附的两针端子电源连接器接到板上电源口，并连接电源适配器与电源线以开机。",
    releaseRecoveryHole: "松开 RECOVERY 按钮。",
    releaseRecHole: "松开 REC 按钮。",

    // J501 specific
    connectUsbFirst: "先用 USB Type-C 数据线将载板连接到 Ubuntu 主机。",
    powerUpFirst: "再连接电源线，为载板上电。",
    releaseForceCovery: "松开强制恢复按钮。",
    classicJ501ConnectRecoveryUsb: "使用专用的恢复 USB Type-C 接口将设备连接到 Ubuntu 主机。",
    classicJ501PressRecovery: "按住 Recovery 恢复按钮。",
    j501MiniHoldReset: "持续按住按钮，使设备进入 RESET 模式。",
    maxnWarningIntro: "如果您使用的是 Orin NX 16GB/8GB 模块，",
    maxnWarningAction: "请不要启用 MAXN SUPER 模式",
    maxnWarningBody: "reComputer J401 载板的散热能力不足以支持该模式，强制启用可能导致模块永久损坏。",
    classicJ501RecoveryAlt: "reComputer Classic J501 恢复按钮和 USB 接口",
    j501ForceRecoveryVideoTitle: "J501 进入强制恢复模式",
    flashPortAlt: "刷写接口",
    usbConnectionAlt: "USB 连接",

    // Device detection
    deviceNotDetected: "若未检测到设备，请尝试：",
    reconnectUsb: "重新插拔 USB 数据线。",
    differentPort: "更换 USB 接口（优先使用 USB 2.0 口）。",
    ensureRecovery: "确认设备处于恢复模式（按住 Recovery + Reset）。",
    ensureRecoverySimple: "确认设备处于恢复模式。",

    afterRecoveryMode: "设备进入恢复模式后，在 Linux 主机上打开终端并执行：",
    recoveryModeIds: "若输出包含以下任一 ID，表示设备已进入强制恢复模式：",

    // Orin variants
    orinNx16gb: "适用于 Orin NX 16GB：",
    orinNx8gb: "适用于 Orin NX 8GB：",
    orinNano8gb: "适用于 Orin Nano 8GB：",
    orinNano4gb: "适用于 Orin Nano 4GB：",
    xavierNx: "适用于 Xavier NX：",
    agxOrin32gb: "适用于 AGX Orin 32GB：",
    agxOrin64gb: "适用于 AGX Orin 64GB：",

    imageExample: "下图示例为 Orin Nano 8GB：",
    imageExampleAgx: "下图示例为 AGX Orin 32GB：",

    // ExtractAndFlash
    step1Extract: "步骤 1：",
    extractImageFile: "在 Ubuntu 主机上解压已下载的镜像文件：",
    step2Flash: "步骤 2：",
    executeFlashCommand: "执行以下命令，将 JetPack 系统刷写到 NVMe SSD：",
    flashSuccess: "若刷写成功，你将看到类似如下的输出：",
    flashDuration: "刷写过程可能持续 2–10 分钟。",
    step3Connect: "步骤 3：",
    connectDisplay: "将 Jetson 使用主板上的连接器（HDMI 或 Type-C，取决于所使用的载板）连接到显示器，并完成初始配置设置：",
    systemConfiguration: "请根据需要完成系统初始化配置。",
    step4Optional: "步骤 4（可选）：",
    installJetpack: "安装 NVIDIA JetPack SDK",
    installJetpackInstructions: "请在 Jetson 设备上打开终端并执行：",

    // Host Environment
    hostRecommendation: "主机环境建议",
    hostRecommendationText: "推荐使用实体 Ubuntu 主机，避免使用虚拟机进行刷写。",
    hostRecommendationTable: "请参考下表准备主机环境：",
    jetpackVersion: "JetPack 版本",
    ubuntuVersion: "Ubuntu 版本（主机）",
    hostJetpack72Note:
      "对于 JetPack 7.2，Ubuntu 24.04 仅支持刷写和目标端组件安装；如果需要主机开发组件，请使用 Ubuntu 20.04 或 22.04。",

    // Button headers
    buttonHeader: "按键/引脚",
    description: "说明",

    // Path placeholder
    pathToImage: "<镜像所在路径>",

    // Product names
    or: "或",

    // Switch/Reset images alt text
    switchToReset: "切换至 RESET",
    recoveryModeStep: "恢复模式步骤",
    gifAboutReset: "RESET 动画示意",
    buttonAboutReset: "RESET 按钮示意",
    pinLayout: "引脚布局",
    lsusbResult: "lsusb 结果",
    jetsonFirstBoot: "Jetson 首次启动配置",

    // J601
    j601CarrierBefore: "搭载 NVIDIA Jetson ",
    j601CarrierAfter: " 模组并配备合适散热的 J601 载板",
    j601NvmeSsd: "安装在 Key M 插槽中的 NVMe M.2 2280 SSD",
    j601PowerSupply: "通过 XT30 连接的 19–48 V DC 电源",
    j601UbuntuHostDetail: "：物理 Ubuntu 22.04 或 24.04 PC，至少 220 GB 可用存储空间",
    j601FirstBootPeripherals: "用于首次启动的 HDMI 显示器、键盘和鼠标",
    j601DevelopToolBefore: "如需使用 Seeed Jetson DevelopTool 进行软件刷写，请参阅 ",
    j601GettingStartedGuide: "J601 入门指南",
    j601GettingStartedFlashHref: "/cn/jetson/recomputer_robotics_j601/getting_started/#刷写-jetpack",
    j601DevelopToolMid: "，或观看",
    j601FlashingTutorial: "刷机教程",
    j601DevelopToolAfter: "。",
    j601EraseWarning:
      "刷写会清除目标 NVMe SSD 上的数据。开始前请备份重要数据，并在刷写完成前保持电源和 USB 连接。",
    j601RecoveryStep1Before: "在开发板断电的情况下，将主机 PC 连接到 ",
    j601RecoveryPortJ4: "USB 3.0 Type-C 恢复/刷写接口 (J4)",
    j601RecoveryStep1After: "。USB 2.0 Type-C 调试接口 (J3) 是一个单独的连接器。",
    j601RecoveryStep2Before: "按住并保持 ",
    j601RecoveryStep2After: "。",
    j601RecoveryStep3: "通过 XT30 连接 19–48 V 直流电源。",
    j601RecoveryStep4Before: "2 秒后松开 ",
    j601RecoveryStep4After: "。",
    j601RecoveryPortAlt: "J601 的 USB-C 刷写接口与 RECOVERY 按钮连接示意",
    j601LsusbAlt: "J601 处于强制恢复模式时，Ubuntu 主机上的 lsusb 输出",
    j601RecoveryMissingId:
      "如果没有出现预期的 ID，请检查数据线和恢复接口，然后重新执行恢复流程后再继续。",
    j601ResourcesTitle: "reComputer Robotics J601 资源",
    j601GettingStartedHref: "/cn/jetson/recomputer_robotics_j601/getting_started/",
    j601ResourceGettingStarted: "入门指南与软件刷写",
    j601HardwareHref: "/cn/jetson/recomputer_robotics_j601/hardware_and_interface_usage/",
    j601ResourceHardware: "硬件与 I/O",
    j601ResourceDatasheet: "载板数据手册",
    j601ResourceSchematic: "载板原理图",
    j601Resource3dModel: "3D 机械模型",
    j601ResourceBsp: "BSP 与设备树源码",
    j601ResourceCarrier: "J601 载板",
    j601ResourceCatalog: "Jetson 产品目录",
    j601ResourceOnePager: "Jetson AGX 一页简介",
    j601ResourceSuccessCases: "Jetson 成功案例",
    j601WaitForDownload: "请等待下载完成后再解压。"
  },

  // 日本語
  ja: {
    verifySha256Intro:
      "ダウンロードしたファイルの SHA256 ハッシュを検証するには、ターミナルで次を実行します：",
    verifySha256Note:
      "計算結果がドキュメントに記載の SHA256 と一致すれば、ダウンロードしたファームウェアが完全で改ざんされていないことを確認できます。",
    forExample: "例：",

    ubuntuHost: "Ubuntu ホストコンピュータ",
    usbMicroB: "USB Micro-B データケーブル",
    usbTypeC: "USB Type-C データケーブル",

    recoveryModeNote:
      "インストール手順を続ける前に、ボードが強制リカバリ（Force Recovery）モードになっていることを確認してください。",
    recoveryModeNoteNext:
      "次の手順へ進む前に、ボードが強制リカバリモードであることを確認してください。",
    recoveryModeClickStep: "「手順を表示」をクリックして、リカバリモードへの入り方を確認します。",
    stepByStep: "手順を表示",

    recoveryIntro:
      "フラッシュ前に、Jetson が USB で正しく接続され通電していることを確認してください。USB 接続は、ホスト PC がリカバリモードでデバイスを認識・通信するために必要です。",
    recoveryVideoTitle: "強制リカバリモードへ入る（reComputer Mini）",

    step1: "手順 1.",
    step2: "手順 2.",
    step3: "手順 3.",
    step4: "手順 4.",
    step5: "手順 5.",

    connectUsbDevice:
      "USB2.0 DEVICE ポートと Ubuntu ホスト PC を USB Micro-B ケーブルで接続します。",
    insertRecovery: "ピンを用いて RECOVERY ホールのボタンを押し続けます。",
    connectPower: "電源を接続します。",
    releaseRecovery: "RECOVERY ボタンを離します。",

    switchReset: "スイッチを RESET 位置に切り替えます。",
    powerUpCarrier: "電源ケーブルを接続してキャリアボードの電源を入れます。",
    connectUsbc:
      "USB Type-C データケーブルでボードを Ubuntu ホスト PC に接続します。",
    runLsusb:
      "Linux ホストでターミナルを開き lsusb を実行します。使用中の Jetson SoM に対応する以下のいずれかの出力が表示されれば、強制リカバリモードです。",

    useJumper: "ジャンパ線で FC REC ピンと GND ピンを接続します。",
    powerRecomputer: "付属の電源アダプタで reComputer の電源を入れます。",

    connectUsbTypeC:
      "USB2.0 DEVICE ポートと PC を USB Type-C ケーブルで接続します。",
    connectUsbTypeCDevice: "DEVICE ポートと PC を USB Type-C ケーブルで接続します。",
    insertRecoveryHole: "ピンで RECOVERY ホールのボタンを押し続けます。",
    insertRecHole: "ピンで REC ホールのボタンを押し続けます。",
    connect2PinPower:
      "付属の 2 ピン端子ブロックをボードの電源端子に接続し、電源アダプタと電源コードを接続して起動します。",
    releaseRecoveryHole: "RECOVERY ボタンを離します。",
    releaseRecHole: "REC ボタンを離します。",

    connectUsbFirst:
      "まず USB Type-C ケーブルでボードを Ubuntu ホスト PC に接続します。",
    powerUpFirst: "次に電源ケーブルを接続してキャリアボードを起動します。",
    releaseForceCovery: "強制リカバリボタンを離します。",
    classicJ501ConnectRecoveryUsb: "専用のリカバリ用 USB Type-C ポートを Ubuntu ホスト PC に接続します。",
    classicJ501PressRecovery: "リカバリボタンを押し続けます。",
    j501MiniHoldReset: "ボタンを押し続けて RESET モードにします。",
    maxnWarningIntro: "Orin NX 16GB/8GB モジュールを使用している場合は、",
    maxnWarningAction: "MAXN SUPER モードを有効にしないでください",
    maxnWarningBody: "reComputer J401 キャリアボードの冷却能力ではこのモードを支えられず、強制するとモジュールが恒久的に損傷する可能性があります。",
    classicJ501RecoveryAlt: "reComputer Classic J501 のリカバリボタンと USB ポート",
    j501ForceRecoveryVideoTitle: "J501 を強制リカバリモードにする",
    flashPortAlt: "フラッシュポート",
    usbConnectionAlt: "USB 接続",

    deviceNotDetected: "デバイスが認識されない場合は次を試してください：",
    reconnectUsb: "USB ケーブルを挿し直します。",
    differentPort: "別の USB ポート（可能なら USB 2.0）を使用します。",
    ensureRecovery: "デバイスがリカバリモード（Recovery + Reset を長押し）であることを確認。",
    ensureRecoverySimple: "デバイスがリカバリモードであることを確認。",

    afterRecoveryMode:
      "デバイスがリカバリモードに入ったら、Linux ホストでターミナルを開き次を実行：",
    recoveryModeIds:
      "以下のいずれかの ID が表示されれば、強制リカバリモードです：",

    orinNx16gb: "Orin NX 16GB の場合：",
    orinNx8gb: "Orin NX 8GB の場合：",
    orinNano8gb: "Orin Nano 8GB の場合：",
    orinNano4gb: "Orin Nano 4GB の場合：",
    xavierNx: "Xavier NX の場合：",
    agxOrin32gb: "AGX Orin 32GB の場合：",
    agxOrin64gb: "AGX Orin 64GB の場合：",

    imageExample: "以下は Orin Nano 8GB の例：",
    imageExampleAgx: "以下は AGX Orin 32GB の例：",

    step1Extract: "手順 1：",
    extractImageFile: "Ubuntu ホストでダウンロードしたイメージを展開します：",
    step2Flash: "手順 2：",
    executeFlashCommand:
      "次のコマンドで JetPack を NVMe SSD にフラッシュします：",
    flashSuccess: "フラッシュが成功すると、次のような出力が表示されます：",
    flashDuration: "フラッシュ処理は 2〜10 分かかる場合があります。",
    step3Connect: "手順 3：",
    connectDisplay:
      "Jetson をボード上のコネクタ（HDMI または Type-C。使用するキャリアボードによって異なります）を使用してディスプレイに接続し、初期設定を完了します：",
    systemConfiguration: "必要に応じてシステム初期設定を完了してください。",
    step4Optional: "手順 4（任意）：",
    installJetpack: "NVIDIA JetPack SDK をインストール",
    installJetpackInstructions:
      "Jetson デバイス上でターミナルを開き、次のコマンドを実行します：",

    hostRecommendation: "ホスト環境の推奨",
    hostRecommendationText:
      "仮想マシンではなく物理 Ubuntu ホストの使用を推奨します。",
    hostRecommendationTable: "以下の表を参考にホスト環境を準備してください。",
    jetpackVersion: "JetPack バージョン",
    ubuntuVersion: "Ubuntu バージョン（ホスト）",
    hostJetpack72Note:
      "JetPack 7.2 では、Ubuntu 24.04 はフラッシュとターゲット側コンポーネントのインストールのみをサポートします。ホスト開発コンポーネントが必要な場合は Ubuntu 20.04 または 22.04 を使用してください。",

    buttonHeader: "ボタン/ピン",
    description: "説明",

    pathToImage: "<イメージのパス>",
    or: "または",

    switchToReset: "RESET に切り替え",
    recoveryModeStep: "リカバリモード手順",
    gifAboutReset: "RESET の動作例（gif）",
    buttonAboutReset: "RESET ボタンの位置",
    pinLayout: "ピン配置",
    lsusbResult: "lsusb の結果",
    jetsonFirstBoot: "Jetson 初回起動の設定",

    // J601
    j601CarrierBefore: "NVIDIA Jetson ",
    j601CarrierAfter: " モジュールと適切な冷却機構を備えた J601 キャリアボード",
    j601NvmeSsd: "Key M スロットに装着した NVMe M.2 2280 SSD",
    j601PowerSupply: "XT30 経由で接続された 19–48 V DC 電源",
    j601UbuntuHostDetail: "：空き容量が 220 GB 以上の物理 Ubuntu 22.04 または 24.04 PC",
    j601FirstBootPeripherals: "初回起動用の HDMI ディスプレイ、キーボード、マウス",
    j601DevelopToolBefore: "Seeed Jetson DevelopTool でソフトウェアをフラッシュする場合は、",
    j601GettingStartedGuide: "J601 入門ガイド",
    j601GettingStartedFlashHref: "/ja/jetson/recomputer_robotics_j601/getting_started/#jetpack-をフラッシュする",
    j601DevelopToolMid: "に従うか、",
    j601FlashingTutorial: "フラッシュチュートリアル",
    j601DevelopToolAfter: "をご覧ください。",
    j601EraseWarning:
      "フラッシュを行うと、対象 NVMe SSD 上のデータは消去されます。開始前に重要なデータをバックアップし、フラッシュが完了するまで電源と USB 接続を維持してください。",
    j601RecoveryStep1Before: "ボードの電源がオフの状態で、ホスト PC を ",
    j601RecoveryPortJ4: "USB 3.0 Type-C リカバリー/フラッシュポート (J4)",
    j601RecoveryStep1After: " に接続します。USB 2.0 Type-C デバッグポート (J3) は別のコネクタです。",
    j601RecoveryStep2Before: "",
    j601RecoveryStep2After: " を押し続けます。",
    j601RecoveryStep3: "19–48 V DC 電源を XT30 から接続します。",
    j601RecoveryStep4Before: "2 秒後に ",
    j601RecoveryStep4After: " を離します。",
    j601RecoveryPortAlt: "J601 の USB-C フラッシュポートと RECOVERY ボタンの接続",
    j601LsusbAlt: "J601 が強制リカバリーモードのときの Ubuntu ホストの lsusb 出力",
    j601RecoveryMissingId:
      "想定される ID が表示されない場合は、データケーブルとリカバリーポートを確認し、続行する前にリカバリー手順をやり直してください。",
    j601ResourcesTitle: "reComputer Robotics J601 リソース",
    j601GettingStartedHref: "/ja/jetson/recomputer_robotics_j601/getting_started/",
    j601ResourceGettingStarted: "入門ガイドとソフトウェアのフラッシュ",
    j601HardwareHref: "/ja/jetson/recomputer_robotics_j601/hardware_and_interface_usage/",
    j601ResourceHardware: "ハードウェアと I/O",
    j601ResourceDatasheet: "キャリアボード データシート",
    j601ResourceSchematic: "キャリアボード回路図",
    j601Resource3dModel: "3D メカモデル",
    j601ResourceBsp: "BSP とデバイスツリーのソース",
    j601ResourceCarrier: "J601 キャリアボード",
    j601ResourceCatalog: "Jetson 製品カタログ",
    j601ResourceOnePager: "Jetson AGX ワンペーパー",
    j601ResourceSuccessCases: "Jetson 導入事例",
    j601WaitForDownload: "展開する前に、ダウンロードが完了するまで待ってください。"
  },

  // Español
  es: {
    verifySha256Intro:
      "Para verificar el hash SHA256 del archivo descargado, ejecute en la terminal:",
    verifySha256Note:
      "Si el resultado coincide con el SHA256 indicado en la documentación, se confirma que el firmware descargado está completo e intacto.",
    forExample: "Por ejemplo:",

    ubuntuHost: "Equipo anfitrión con Ubuntu",
    usbMicroB: "Cable de datos USB Micro-B",
    usbTypeC: "Cable de datos USB Type-C",

    recoveryModeNote:
      "Antes de continuar con la instalación, asegúrese de que la placa esté en modo de recuperación forzada (Force Recovery).",
    recoveryModeNoteNext:
      "Antes de pasar al siguiente paso, asegúrese de que la placa esté en modo de recuperación forzada.",
    recoveryModeClickStep:
      'Haga clic en "Paso a paso" para ver cómo entrar en modo de recuperación.',
    stepByStep: "Paso a paso",

    recoveryIntro:
      "Antes de flashear, confirme que su Jetson esté correctamente conectado por USB y encendido. La conexión USB es necesaria para que el PC anfitrión detecte el dispositivo y se comunique en modo de recuperación.",
    recoveryVideoTitle: "Entrar en modo de recuperación forzada (reComputer Mini)",

    step1: "Paso 1.",
    step2: "Paso 2.",
    step3: "Paso 3.",
    step4: "Paso 4.",
    step5: "Paso 5.",

    connectUsbDevice:
      "Conecte un cable USB Micro-B entre el puerto USB2.0 DEVICE y el PC anfitrión con Ubuntu.",
    insertRecovery:
      "Con un pin, presione y mantenga el botón dentro del orificio RECOVERY.",
    connectPower: "Conecte la alimentación.",
    releaseRecovery: "Suelte el botón RECOVERY.",

    switchReset: "Cambie el interruptor a la posición RESET.",
    powerUpCarrier: "Encienda la carrier board conectando el cable de alimentación.",
    connectUsbc:
      "Conecte la placa al PC con Ubuntu mediante un cable de datos USB Type-C.",
    runLsusb:
      "En el PC con Linux, abra una terminal y ejecute lsusb. Si aparece una de las salidas siguientes según su SoM de Jetson, la placa está en modo de recuperación forzada.",

    useJumper: "Puentee los pines FC REC y GND con un jumper.",
    powerRecomputer:
      "Encienda el reComputer conectando el cable incluido al adaptador de corriente.",

    connectUsbTypeC:
      "Conecte un cable USB Type-C entre el puerto USB2.0 DEVICE y su PC.",
    connectUsbTypeCDevice:
      "Conecte un cable USB Type-C entre el puerto DEVICE y su PC.",
    insertRecoveryHole:
      "Con un pin, presione y mantenga el botón dentro del orificio RECOVERY.",
    insertRecHole:
      "Con un pin, presione y mantenga el botón dentro del orificio REC.",
    connect2PinPower:
      "Conecte el conector de alimentación de 2 pines incluido al conector de la placa y conecte el adaptador de corriente para encenderla.",
    releaseRecoveryHole: "Suelte el botón RECOVERY.",
    releaseRecHole: "Suelte el botón REC.",

    connectUsbFirst:
      "Primero conecte la placa al PC con Ubuntu con un cable de datos USB Type-C.",
    powerUpFirst: "Después, conecte la alimentación para encender la carrier board.",
    releaseForceCovery: "Suelte el botón de recuperación forzada.",
    classicJ501ConnectRecoveryUsb: "Conecte el puerto USB Type-C dedicado para recuperación al PC anfitrión con Ubuntu.",
    classicJ501PressRecovery: "Mantenga presionado el botón de recuperación.",
    j501MiniHoldReset: "Mantenga presionado el botón para poner el dispositivo en modo RESET.",
    maxnWarningIntro: "Si utiliza un módulo Orin NX 16GB/8GB,",
    maxnWarningAction: "no active el modo MAXN SUPER",
    maxnWarningBody: "La capacidad de refrigeración de la carrier board reComputer J401 es insuficiente para soportarlo y forzar este modo puede causar daños permanentes al módulo.",
    classicJ501RecoveryAlt: "Botón de recuperación y puerto USB de reComputer Classic J501",
    j501ForceRecoveryVideoTitle: "J501: entrar en modo de recuperación forzada",
    flashPortAlt: "Puerto de flasheo",
    usbConnectionAlt: "Conexión USB",

    deviceNotDetected: "Si el dispositivo no es detectado, pruebe:",
    reconnectUsb: "Reconectar el cable USB.",
    differentPort: "Usar otro puerto USB (preferiblemente USB 2.0).",
    ensureRecovery:
      "Asegurarse de que el dispositivo esté en modo de recuperación (mantener Recovery + Reset).",
    ensureRecoverySimple: "Asegurarse de que el dispositivo esté en modo de recuperación.",

    afterRecoveryMode:
      "Tras entrar en modo de recuperación, abra una terminal en el PC con Linux y ejecute:",
    recoveryModeIds:
      "Si la salida incluye alguno de los siguientes ID, la placa está en modo de recuperación forzada:",

    orinNx16gb: "Para Orin NX 16GB:",
    orinNx8gb: "Para Orin NX 8GB:",
    orinNano8gb: "Para Orin Nano 8GB:",
    orinNano4gb: "Para Orin Nano 4GB:",
    xavierNx: "Para Xavier NX:",
    agxOrin32gb: "Para AGX Orin 32GB:",
    agxOrin64gb: "Para AGX Orin 64GB:",

    imageExample: "La imagen siguiente corresponde a Orin Nano 8GB:",
    imageExampleAgx: "La imagen siguiente corresponde a AGX Orin 32GB:",

    step1Extract: "Paso 1:",
    extractImageFile: "En el PC con Ubuntu, extraiga la imagen descargada:",
    step2Flash: "Paso 2:",
    executeFlashCommand:
      "Ejecute el siguiente comando para flashear JetPack en el NVMe SSD:",
    flashSuccess:
      "Si el proceso de flasheo finaliza correctamente, verá una salida similar a la siguiente:",
    flashDuration: "El comando de flasheo puede tardar entre 2 y 10 minutos.",
    step3Connect: "Paso 3:",
    connectDisplay:
      "Conecta el Jetson a una pantalla utilizando el conector en la placa (HDMI o Type-C, dependiendo de tu placa portadora) y completa la configuración inicial:",
    systemConfiguration:
      "Complete la configuración inicial del sistema según sus necesidades.",
    step4Optional: "Paso 4 (opcional):",
    installJetpack: "Instalar NVIDIA JetPack SDK",
    installJetpackInstructions:
      "Abra la terminal en el dispositivo Jetson y ejecute los siguientes comandos:",

    hostRecommendation: "Recomendación para el host",
    hostRecommendationText:
      "Recomendamos usar un host físico con Ubuntu en lugar de máquinas virtuales.",
    hostRecommendationTable:
      "Consulte la siguiente tabla para preparar el equipo anfitrión.",
    jetpackVersion: "Versión de JetPack",
    ubuntuVersion: "Versión de Ubuntu (Host)",
    hostJetpack72Note:
      "Para JetPack 7.2, Ubuntu 24.04 solo es compatible con el flasheo y la instalación de componentes del dispositivo de destino. Use Ubuntu 20.04 o 22.04 si necesita componentes de desarrollo en el host.",

    buttonHeader: "Botón/Pin",
    description: "Descripción",

    pathToImage: "<ruta-a-la-imagen>",
    or: "o",

    switchToReset: "Cambiar a RESET",
    recoveryModeStep: "Pasos de modo de recuperación",
    gifAboutReset: "gif sobre RESET",
    buttonAboutReset: "botón RESET",
    pinLayout: "Distribución de pines",
    lsusbResult: "resultado de lsusb",
    jetsonFirstBoot: "Configuración inicial de Jetson",

    // J601
    j601CarrierBefore: "Placa carrier J601 con un módulo NVIDIA Jetson ",
    j601CarrierAfter: " y refrigeración adecuada",
    j601NvmeSsd: "SSD NVMe M.2 2280 instalado en la ranura Key M",
    j601PowerSupply: "Fuente de alimentación de 19–48 V CC conectada mediante XT30",
    j601UbuntuHostDetail: ": PC físico con Ubuntu 22.04 o 24.04 y al menos 220 GB de almacenamiento libre",
    j601FirstBootPeripherals: "Pantalla HDMI, teclado y ratón para el primer arranque",
    j601DevelopToolBefore: "Para flashear el software con Seeed Jetson DevelopTool, siga la ",
    j601GettingStartedGuide: "guía de introducción de J601",
    j601GettingStartedFlashHref: "/es/jetson/recomputer_robotics_j601/getting_started/#flashear-jetpack",
    j601DevelopToolMid: " o vea el ",
    j601FlashingTutorial: "tutorial de flasheo",
    j601DevelopToolAfter: ".",
    j601EraseWarning:
      "El flasheo borra los datos del SSD NVMe de destino. Haga una copia de seguridad de los datos importantes antes de comenzar y mantenga la alimentación y el USB conectados hasta que el flasheo se complete.",
    j601RecoveryStep1Before: "Con la placa apagada, conecte el PC host al ",
    j601RecoveryPortJ4: "puerto USB 3.0 Type-C de recuperación/flasheo (J4)",
    j601RecoveryStep1After: ". El puerto USB 2.0 Type-C de depuración (J3) es un conector independiente.",
    j601RecoveryStep2Before: "Mantenga presionado ",
    j601RecoveryStep2After: ".",
    j601RecoveryStep3: "Conecte la fuente de alimentación de CC de 19–48 V a través de XT30.",
    j601RecoveryStep4Before: "Suelte ",
    j601RecoveryStep4After: " después de dos segundos.",
    j601RecoveryPortAlt: "Conexiones del puerto USB-C de flasheo y del botón de recuperación del J601",
    j601LsusbAlt: "Salida de lsusb en el host Ubuntu mientras el J601 está en modo de recuperación forzada",
    j601RecoveryMissingId:
      "Si no aparece el ID esperado, compruebe el cable de datos y el puerto de recuperación y, a continuación, repita la secuencia de recuperación antes de continuar.",
    j601ResourcesTitle: "Recursos de reComputer Robotics J601",
    j601GettingStartedHref: "/es/jetson/recomputer_robotics_j601/getting_started/",
    j601ResourceGettingStarted: "Introducción y flasheo de software",
    j601HardwareHref: "/es/jetson/recomputer_robotics_j601/hardware_and_interface_usage/",
    j601ResourceHardware: "Hardware e I/O",
    j601ResourceDatasheet: "Hoja de datos de la Carrier Board",
    j601ResourceSchematic: "Esquemático de la Carrier Board",
    j601Resource3dModel: "Modelo mecánico 3D",
    j601ResourceBsp: "Código fuente del BSP y del device tree",
    j601ResourceCarrier: "Carrier Board J601",
    j601ResourceCatalog: "Catálogo de productos Jetson",
    j601ResourceOnePager: "Jetson AGX en una página",
    j601ResourceSuccessCases: "Casos de éxito con Jetson",
    j601WaitForDownload: "Espere a que finalice la descarga antes de extraerla."
  },

  // Português (Brasil)
  pt: {
    // VerifySHA256
    verifySha256Intro:
      "Para verificar o hash SHA256 do arquivo baixado, execute no terminal:",
    verifySha256Note:
      "Se o hash resultante corresponder ao SHA256 fornecido na wiki, isso confirma que o firmware baixado está completo e íntegro.",
    forExample: "Por exemplo:",

    // Requirements
    ubuntuHost: "Computador host Ubuntu",
    usbMicroB: "Cabo de dados USB Micro-B",
    usbTypeC: "Cabo de dados USB Type-C",

    // Recovery mode
    recoveryModeNote:
      "Antes de prosseguir com as etapas de instalação, precisamos garantir que a placa esteja no modo de recuperação forçada (Force Recovery).",
    recoveryModeNoteNext:
      "Antes de prosseguir para a próxima etapa, precisamos garantir que a placa esteja no modo de recuperação forçada.",
    recoveryModeClickStep:
      'Clique em "Passo a passo" para ver como entrar no modo de recuperação.',
    stepByStep: "Passo a passo",

    // Recovery steps content
    recoveryIntro:
      "Antes de gravar a imagem, certifique-se de que o dispositivo Jetson esteja conectado corretamente via USB e ligado. A conexão USB é necessária para que o PC host detecte o dispositivo e se comunique no modo de recuperação.",
    recoveryVideoTitle: "Entrar no modo de recuperação forçada (reComputer Mini)",

    // Common steps
    step1: "Etapa 1.",
    step2: "Etapa 2.",
    step3: "Etapa 3.",
    step4: "Etapa 4.",
    step5: "Etapa 5.",

    // Recovery steps
    connectUsbDevice:
      "Conecte um cabo USB Micro-B entre a porta USB2.0 DEVICE e o PC host Ubuntu.",
    insertRecovery:
      "Use um pino e insira no orifício RECOVERY para pressionar e segurar o botão de recuperação.",
    connectPower: "Conecte a alimentação.",
    releaseRecovery: "Solte o botão RECOVERY.",

    // Switch steps
    switchReset: "Mude a chave para o modo RESET.",
    powerUpCarrier: "Ligue a carrier board conectando o cabo de alimentação.",
    connectUsbc:
      "Conecte a placa ao PC host Ubuntu com um cabo de dados USB Type-C.",
    runLsusb:
      "No PC host Linux, abra um Terminal e execute o comando lsusb. Se o conteúdo retornado incluir uma das seguintes saídas de acordo com o Jetson SoM em uso, então a placa está no modo de recuperação forçada.",

    // Jumper steps
    useJumper: "Use um fio jumper para conectar o pino FC REC ao pino GND.",
    powerRecomputer:
      "Ligue o reComputer conectando o cabo incluído ao adaptador de energia.",

    // Industrial/ReServer specific steps
    connectUsbTypeC:
      "Conecte um cabo USB Type-C entre a porta USB2.0 DEVICE e o seu PC.",
    connectUsbTypeCDevice:
      "Conecte um cabo USB Type-C entre a porta DEVICE e o seu PC.",
    insertRecoveryHole:
      "Use um pino e insira no orifício RECOVERY para pressionar o botão de recuperação e mantenha-o pressionado.",
    insertRecHole:
      "Use um pino e insira no orifício REC para pressionar o botão de recuperação e mantenha-o pressionado.",
    connect2PinPower:
      "Conecte o conector de alimentação de 2 pinos incluído ao conector de alimentação da placa e conecte o adaptador de energia com o cabo de alimentação para ligar a placa.",
    releaseRecoveryHole: "Solte o botão RECOVERY.",
    releaseRecHole: "Solte o botão REC.",

    // J501 specific
    connectUsbFirst:
      "Conecte primeiro a placa ao PC host Ubuntu com um cabo de dados USB Type-C.",
    powerUpFirst: "Ligue a carrier board conectando o cabo de alimentação.",
    releaseForceCovery: "Solte o botão de recuperação forçada.",
    classicJ501ConnectRecoveryUsb: "Conecte a porta USB Type-C dedicada à recuperação ao PC host Ubuntu.",
    classicJ501PressRecovery: "Pressione e mantenha pressionado o botão de recuperação.",
    j501MiniHoldReset: "Mantenha o botão pressionado para colocar o dispositivo no modo RESET.",
    maxnWarningIntro: "Se você estiver usando um módulo Orin NX 16GB/8GB,",
    maxnWarningAction: "não ative o modo MAXN SUPER",
    maxnWarningBody: "A capacidade de resfriamento da carrier board reComputer J401 é insuficiente para suportá-lo, e forçar esse modo pode resultar em danos permanentes ao módulo.",
    classicJ501RecoveryAlt: "Botão de recuperação e porta USB do reComputer Classic J501",
    j501ForceRecoveryVideoTitle: "J501: entrar no modo de recuperação forçada",
    flashPortAlt: "Porta de gravação",
    usbConnectionAlt: "Conexão USB",

    // Device detection
    deviceNotDetected: "Se o dispositivo não for detectado, tente o seguinte:",
    reconnectUsb: "Reconecte o cabo USB.",
    differentPort: "Use uma porta USB diferente (de preferência USB 2.0).",
    ensureRecovery:
      "Certifique-se de que o dispositivo esteja em modo de recuperação (pressione e segure Recovery + Reset).",
    ensureRecoverySimple:
      "Certifique-se de que o dispositivo esteja em modo de recuperação.",

    afterRecoveryMode:
      "Depois que o dispositivo entrar no modo de recuperação, abra um Terminal e execute no PC host Linux:",
    recoveryModeIds:
      "Se a saída incluir um dos seguintes IDs, a placa está no modo de recuperação forçada:",

    // Orin variants
    orinNx16gb: "Para Orin NX 16GB:",
    orinNx8gb: "Para Orin NX 8GB:",
    orinNano8gb: "Para Orin Nano 8GB:",
    orinNano4gb: "Para Orin Nano 4GB:",
    xavierNx: "Para Xavier NX:",
    agxOrin32gb: "Para AGX Orin 32GB:",
    agxOrin64gb: "Para AGX Orin 64GB:",

    imageExample: "A imagem abaixo é para o Orin Nano 8GB:",
    imageExampleAgx: "A imagem abaixo é para o AGX Orin 32GB:",

    // ExtractAndFlash
    step1Extract: "Etapa 1:",
    extractImageFile:
      "Extraia o arquivo de imagem baixado no PC host Ubuntu:",
    step2Flash: "Etapa 2:",
    executeFlashCommand:
      "Execute o seguinte comando para gravar o sistema JetPack no SSD NVMe:",
    flashSuccess:
      "Você verá a seguinte saída se o processo de gravação for bem-sucedido:",
    flashDuration: "O comando de gravação pode levar de 2 a 10 minutos.",
    step3Connect: "Etapa 3:",
    connectDisplay:
      "Conecte o Jetson a um monitor usando o conector da placa (HDMI ou Type-C, dependendo da sua carrier board) e conclua a configuração inicial:",
    systemConfiguration:
      "Conclua a configuração do sistema de acordo com as suas necessidades.",
    step4Optional: "Etapa 4 (Opcional):",
    installJetpack: "Instalar o NVIDIA JetPack SDK",
    installJetpackInstructions:
      "Abra o terminal no dispositivo Jetson e execute os seguintes comandos:",

    // Host Environment
    hostRecommendation: "Recomendação para o host",
    hostRecommendationText:
      "Recomendamos usar dispositivos host Ubuntu físicos em vez de máquinas virtuais.",
    hostRecommendationTable:
      "Consulte a tabela abaixo para preparar a máquina host.",
    jetpackVersion: "Versão do JetPack",
    ubuntuVersion: "Versão do Ubuntu (Computador host)",
    hostJetpack72Note:
      "Para JetPack 7.2, o Ubuntu 24.04 é compatível apenas com flashing e instalação de componentes no dispositivo de destino. Use Ubuntu 20.04 ou 22.04 se precisar de componentes de desenvolvimento no host.",

    // Button headers
    buttonHeader: "Botão / Pino",
    description: "Descrição",

    // Path placeholder
    pathToImage: "<caminho-para-a-imagem>",

    // Product names
    or: "ou",

    // Switch/Reset images alt text
    switchToReset: "Mudar para RESET",
    recoveryModeStep: "Etapa do modo de recuperação",
    gifAboutReset: "gif sobre RESET",
    buttonAboutReset: "botão RESET",
    pinLayout: "Layout de pinos",
    lsusbResult: "resultado do lsusb",
    jetsonFirstBoot: "Configuração inicial do Jetson",

    // J601
    j601CarrierBefore: "Placa carrier J601 com um módulo NVIDIA Jetson ",
    j601CarrierAfter: " e resfriamento adequado",
    j601NvmeSsd: "SSD NVMe M.2 2280 instalado no slot Key M",
    j601PowerSupply: "Fonte de alimentação de 19–48 V DC conectada via XT30",
    j601UbuntuHostDetail: ": PC físico com Ubuntu 22.04 ou 24.04 e pelo menos 220 GB de armazenamento livre",
    j601FirstBootPeripherals: "Monitor HDMI, teclado e mouse para o primeiro boot",
    j601DevelopToolBefore: "Para gravar o software com o Seeed Jetson DevelopTool, siga o ",
    j601GettingStartedGuide: "guia de introdução do J601",
    j601GettingStartedFlashHref: "/pt-br/jetson/recomputer_robotics_j601/getting_started/#gravar-o-jetpack",
    j601DevelopToolMid: " ou assista ao ",
    j601FlashingTutorial: "tutorial de gravação",
    j601DevelopToolAfter: ".",
    j601EraseWarning:
      "A gravação apaga os dados no SSD NVMe de destino. Faça backup dos dados importantes antes de começar e mantenha a alimentação e o USB conectados até a conclusão da gravação.",
    j601RecoveryStep1Before: "Com a placa desligada, conecte o PC host à ",
    j601RecoveryPortJ4: "porta USB 3.0 Type-C de recuperação/gravação (J4)",
    j601RecoveryStep1After: ". A porta USB 2.0 Type-C de depuração (J3) é um conector separado.",
    j601RecoveryStep2Before: "Pressione e segure ",
    j601RecoveryStep2After: ".",
    j601RecoveryStep3: "Conecte a fonte de alimentação CC de 19–48 V através do conector XT30.",
    j601RecoveryStep4Before: "Solte ",
    j601RecoveryStep4After: " após dois segundos.",
    j601RecoveryPortAlt: "Conexões da porta USB-C de gravação e do botão de recuperação do J601",
    j601LsusbAlt: "Saída do lsusb no host Ubuntu enquanto o J601 está no modo Force Recovery",
    j601RecoveryMissingId:
      "Se o ID esperado não aparecer, verifique o cabo de dados e a porta de recuperação e, em seguida, repita a sequência de recuperação antes de continuar.",
    j601ResourcesTitle: "Recursos do reComputer Robotics J601",
    j601GettingStartedHref: "/pt-br/jetson/recomputer_robotics_j601/getting_started/",
    j601ResourceGettingStarted: "Introdução e gravação de software",
    j601HardwareHref: "/pt-br/jetson/recomputer_robotics_j601/hardware_and_interface_usage/",
    j601ResourceHardware: "Hardware e E/S",
    j601ResourceDatasheet: "Datasheet da Carrier Board",
    j601ResourceSchematic: "Esquemático da Carrier Board",
    j601Resource3dModel: "Modelo mecânico 3D",
    j601ResourceBsp: "Código-fonte do BSP e da device tree",
    j601ResourceCarrier: "Carrier Board J601",
    j601ResourceCatalog: "Catálogo de produtos Jetson",
    j601ResourceOnePager: "Resumo Jetson AGX (One Pager)",
    j601ResourceSuccessCases: "Casos de sucesso com Jetson",
    j601WaitForDownload: "Aguarde o término do download antes de extraí-lo."
  }
};

/**
 * VerifySHA256
 * ------------
 */
export const VerifySHA256 = ({ lang }) => {
  const product = useJetsonStore(state => state.product);
  const l4t = useJetsonStore(state => state.l4t);
  const obj = getL4TData(product, l4t);
  const filename = obj?.filename || 'mfi_xxxx.tar.gz';
  const texts = useLocalizedTexts(lang);
  const isJ601 = Boolean(J601_PRODUCTS[product]);
  return (
    <>
      <p>{texts.verifySha256Intro}</p>
      <CodeBlock language="bash">
        {RUGGED_PRODUCTS.includes(product) || isJ601 ? `sha256sum ${filename}` : `sha256sum mfi_xxxx.tar.gz
# ${texts.forExample}
# sha256sum ${filename}`}
      </CodeBlock>
      <p>{texts.verifySha256Note}</p>
    </>
  );
};

export const PrepareRequirementsMini = ({ lang }) => {
  const product = useJetsonStore(state => state.product);
  const texts = useLocalizedTexts(lang);

  const allowed = ['j4012mini', 'j4011mini', 'j3010mini', 'j3011mini'];
  if (!allowed.includes(product)) {
    return null;
  }

  return (
    <div>
      <ul>
        <li>{texts.ubuntuHost}</li>
        <li>reComputer Mini J4012 / J4011 / J3010 {texts.or} J3011</li>
        <li>{texts.usbMicroB}</li>
      </ul>

      <HostEnvironmentNote lang={lang} />
    </div>
  );
};

export const RecoveryMini = ({ lang }) => {
  const product = useJetsonStore(state => state.product);
  const texts = useLocalizedTexts(lang);

  const allowed = ['j4012mini', 'j4011mini', 'j3010mini', 'j3011mini'];
  if (!allowed.includes(product)) {
    return null;
  }

  return (
    <div>
      <ul>
        <li>{texts.ubuntuHost}</li>
        <li>reComputer Mini J4012 / J4011 / J3010 {texts.or} J3011</li>
        <li>{texts.usbMicroB}</li>
      </ul>

      <HostEnvironmentNote lang={lang} />

      <div className="alert alert--info" role="alert" style={{ marginBottom: '1em' }}>
        {texts.recoveryModeNote}
      </div>

      <details style={{ marginBottom: '1em' }}>
        <summary
          style={{
            cursor: 'pointer',
            fontWeight: 'bold',
            backgroundColor: 'var(--ifm-background-surface-color)',
            padding: '0.6em 1em',
            border: '1px solid #c3dafe',
            borderRadius: '6px',
            fontSize: '1.05em'
          }}
        >
          {texts.stepByStep}
        </summary>
        <div style={{ textAlign: 'left', margin: '1em 0' }}>
          <p>{texts.recoveryIntro}</p>

          <div style={{ textAlign: 'center', margin: '1em 0' }}>
            <iframe
              width="800"
              height="450"
              src="https://www.youtube.com/embed/HEIXFkizP5Y"
              title={texts.recoveryVideoTitle}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>

          <div style={{ textAlign: 'center', margin: '1em 0' }}>
            <img
              width={600}
              src="https://files.seeedstudio.com/wiki/reComputer-Jetson/mini/reComputer_mini_rec.png"
              alt={texts.recoveryModeStep}
            />
          </div>
        </div>
        <ul>
          <li>
            <strong>{texts.step1}</strong> {texts.connectUsbDevice}
          </li>
          <li>
            <strong>{texts.step2}</strong> {texts.insertRecovery}
          </li>
          <li>
            <strong>{texts.step3}</strong> {texts.connectPower}
          </li>
          <li>
            <strong>{texts.step4}</strong> {texts.releaseRecovery}
          </li>
        </ul>
      </details>

      <p>
        {texts.deviceNotDetected}
        <ul>
          <li>{texts.reconnectUsb}</li>
          <li>{texts.differentPort}</li>
          <li>{texts.ensureRecovery}</li>
        </ul>
      </p>

      <p>{texts.afterRecoveryMode}</p>
      <CodeBlock language="bash">lsusb</CodeBlock>

      <p>{texts.recoveryModeIds}</p>
      <ul>
        <li>
          {texts.orinNx16gb} <code>0955:7323</code> NVidia Corp
        </li>
        <li>
          {texts.orinNx8gb} <code>0955:7423</code> NVidia Corp
        </li>
        <li>
          {texts.orinNano8gb} <code>0955:7523</code> NVidia Corp
        </li>
        <li>
          {texts.orinNano4gb} <code>0955:7623</code> NVidia Corp
        </li>
      </ul>

      <div style={{ textAlign: 'left', margin: '1em 0' }}>
        <img
          width={800}
          src="https://files.seeedstudio.com/wiki/reComputer-J4012/3.png"
          alt={texts.lsusbResult}
        />
      </div>
    </div>
  );
};

export const PrepareRequirementsRugged = ({ lang }) => {
  const product = useJetsonStore(state => state.product);
  const texts = useLocalizedTexts(lang);
  if (!RUGGED_PRODUCTS.includes(product)) return null;

  return (
    <div>
      <ul>
        <li>{texts.ubuntuHost} (Ubuntu 20.04, JetPack 5.1.3 / L4T 35.5.0)</li>
        <li>{product === 'j4012rugged' ? 'reComputer Rugged J4012 (Orin NX 16GB)' : 'reComputer Rugged J3011 (Orin Nano 8GB)'}</li>
        <li>19–48 V DC power supply</li>
        <li>{texts.usbTypeC}</li>
        <li>HDMI display, keyboard, and mouse for initial setup</li>
      </ul>
      <p>{texts.hostRecommendationText}</p>
    </div>
  );
};

export const RecoveryRugged = ({ lang }) => {
  const product = useJetsonStore(state => state.product);
  const texts = useLocalizedTexts(lang);
  if (!RUGGED_PRODUCTS.includes(product)) return null;

  return (
    <div>
      <p>{texts.recoveryModeNote}</p>
      <img
        src="https://files.seeedstudio.com/wiki/rugged_J401/1.jpg"
        alt="Recovery button and DEVICE USB port on reComputer Rugged J40"
        width={360}
        style={{maxWidth: '100%', height: 'auto'}}
      />
      <ol>
        <li>{texts.connectUsbTypeCDevice}</li>
        <li>{texts.classicJ501PressRecovery} (<strong>REC</strong>)</li>
        <li>{texts.powerUpCarrier}</li>
        <li>{texts.releaseForceCovery}</li>
      </ol>
      <p>{texts.afterRecoveryMode}</p>
      <CodeBlock language="bash">lsusb</CodeBlock>
      <p>{texts.recoveryModeIds}</p>
      <p>
        {product === 'j4012rugged' ? texts.orinNx16gb : texts.orinNano8gb}{' '}
        <code>{product === 'j4012rugged' ? '0955:7323' : '0955:7523'}</code> NVIDIA Corp.
      </p>
    </div>
  );
};

export const PrepareRequirementsRobotics = ({ lang }) => {
  const product = useJetsonStore(state => state.product);
  const texts = useLocalizedTexts(lang);

  const carrierProducts = [
    'j401-robotics-orin-nx-16g',
    'j401-robotics-orin-nx-8g',
    'j401-robotics-orin-nano-8g',
    'j401-robotics-orin-nano-4g'
  ];
  const allowed = ['j4012robotics', 'j4011robotics', 'j3011robotics', 'j3010robotics', ...carrierProducts];
  if (!allowed.includes(product)) {
    return null;
  }
  const deviceName = carrierProducts.includes(product)
    ? 'J401-Robotics Carrier Board with NVIDIA Jetson Orin Nano/NX Module'
    : `reComputer Robotics J4012 / J4011 / J3010 ${texts.or} J3011`;

  return (
    <div>
      <ul>
        <li>{texts.ubuntuHost}</li>
        <li>{deviceName}</li>
        <li>{texts.usbTypeC}</li>
      </ul>

      <HostEnvironmentNote1 lang={lang} />
    </div>
  );
};

export const RecoveryRobotics = ({ lang }) => {
  const product = useJetsonStore(state => state.product);
  const texts = useLocalizedTexts(lang);

  const allowed = [
    'j4012robotics',
    'j4011robotics',
    'j3011robotics',
    'j3010robotics',
    'j401-robotics-orin-nx-16g',
    'j401-robotics-orin-nx-8g',
    'j401-robotics-orin-nano-8g',
    'j401-robotics-orin-nano-4g'
  ];
  if (!allowed.includes(product)) {
    return null;
  }

  return (
    <div>
      <div className="alert alert--info" role="alert" style={{ marginBottom: '1em' }}>
        {texts.recoveryModeNoteNext}
        <br />
        {texts.recoveryModeClickStep}
      </div>

      <details style={{ marginBottom: '1em' }}>
        <summary
          style={{
            cursor: 'pointer',
            fontWeight: 'bold',
            backgroundColor: 'var(--ifm-background-surface-color)',
            padding: '0.6em 1em',
            border: '1px solid #c3dafe',
            borderRadius: '6px',
            fontSize: '1.05em'
          }}
        >
          {texts.stepByStep}
        </summary>

        <ul>
          <li>
            <strong>{texts.step1}</strong> {texts.switchReset}
          </li>
        </ul>

        <div style={{ textAlign: 'center', margin: '1em 0' }}>
          <img
            width={600}
            src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/flash1.jpg"
            alt={texts.switchToReset}
          />
        </div>

        <ul>
          <li>
            <strong>{texts.step2}</strong> {texts.powerUpCarrier}
          </li>
          <li>
            <strong>{texts.step3}</strong> {texts.connectUsbc}
          </li>
          <li>
            <strong>{texts.step4}</strong> {texts.runLsusb}
          </li>
        </ul>
      </details>
      <p>
        {texts.deviceNotDetected}
        <ul>
          <li>{texts.reconnectUsb}</li>
          <li>{texts.differentPort}</li>
          <li>{texts.ensureRecovery}</li>
        </ul>
      </p>
      <p>{texts.afterRecoveryMode}</p>
      <CodeBlock language="bash">lsusb</CodeBlock>

      <p>{texts.recoveryModeIds}</p>
      <ul>
        <li>
          {texts.orinNx16gb} <code>0955:7323</code> NVidia Corp
        </li>
        <li>
          {texts.orinNx8gb} <code>0955:7423</code> NVidia Corp
        </li>
        <li>
          {texts.orinNano8gb} <code>0955:7523</code> NVidia Corp
        </li>
        <li>
          {texts.orinNano4gb} <code>0955:7623</code> NVidia Corp
        </li>
      </ul>

      <p>{texts.imageExample}</p>
      <div style={{ textAlign: 'center', margin: '1em 0' }}>
        <img
          width={800}
          src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/lsusb_f.png"
          alt={texts.lsusbResult}
        />
      </div>
    </div>
  );
};

export const PrepareRequirementsSuper = ({ lang }) => {
  const product = useJetsonStore(state => state.product);
  const texts = useLocalizedTexts(lang);

  const allowed = ['j4012s', 'j4011s', 'j3011s', 'j3010s'];
  if (!allowed.includes(product)) {
    return null;
  }

  return (
    <div>
      <ul>
        <li>{texts.ubuntuHost}</li>
        <li>reComputer Super J4012 / J4011 / J3010 {texts.or} J3011</li>
        <li>{texts.usbTypeC}</li>
      </ul>

      <HostEnvironmentNote1 lang={lang} />
    </div>
  );
};

export const RecoverySuper = ({ lang }) => {
  const product = useJetsonStore(state => state.product);
  const texts = useLocalizedTexts(lang);

  const allowed = ['j4012s', 'j4011s', 'j3011s', 'j3010s'];
  if (!allowed.includes(product)) {
    return null;
  }

  return (
    <div>
      <div className="alert alert--info" role="alert" style={{ marginBottom: '1em' }}>
        {texts.recoveryModeNoteNext}
        <br />
        {texts.recoveryModeClickStep}
      </div>

      <details style={{ marginBottom: '1em' }}>
        <summary
          style={{
            cursor: 'pointer',
            fontWeight: 'bold',
            backgroundColor: 'var(--ifm-background-surface-color)',
            padding: '0.6em 1em',
            border: '1px solid #c3dafe',
            borderRadius: '6px',
            fontSize: '1.05em'
          }}
        >
          {texts.stepByStep}
        </summary>

        <ul>
          <li>
            <strong>{texts.step1}</strong> {texts.switchReset}
          </li>
        </ul>

        <div style={{ textAlign: 'center', margin: '1em 0' }}>
          <img
            width={600}
            src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/flash.jpg"
            alt={texts.switchToReset}
          />
        </div>

        <ul>
          <li>
            <strong>{texts.step2}</strong> {texts.powerUpCarrier}
          </li>
          <li>
            <strong>{texts.step3}</strong> {texts.connectUsbc}
          </li>
          <li>
            <strong>{texts.step4}</strong> {texts.runLsusb}
          </li>
        </ul>
      </details>
      <p>
        {texts.deviceNotDetected}
        <ul>
          <li>{texts.reconnectUsb}</li>
          <li>{texts.differentPort}</li>
          <li>{texts.ensureRecovery}</li>
        </ul>
      </p>
      <p>{texts.afterRecoveryMode}</p>
      <CodeBlock language="bash">lsusb</CodeBlock>

      <p>{texts.recoveryModeIds}</p>
      <ul>
        <li>
          {texts.orinNx16gb} <code>0955:7323</code> NVidia Corp
        </li>
        <li>
          {texts.orinNx8gb} <code>0955:7423</code> NVidia Corp
        </li>
        <li>
          {texts.orinNano8gb} <code>0955:7523</code> NVidia Corp
        </li>
        <li>
          {texts.orinNano4gb} <code>0955:7623</code> NVidia Corp
        </li>
      </ul>

      <p>{texts.imageExample}</p>
      <div style={{ textAlign: 'center', margin: '1em 0' }}>
        <img
          width={800}
          src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/lsusb_f.png"
          alt={texts.lsusbResult}
        />
      </div>
    </div>
  );
};

export const PrepareRequirementsClassic = ({ lang }) => {
  const product = useJetsonStore(state => state.product);
  const texts = useLocalizedTexts(lang);

  const classicJ501Products = ['j5012classic', 'j5011classic'];
  const allowed = ['j4012classic', 'j4011classic', 'j3011classic', 'j3010classic', ...classicJ501Products];
  if (!allowed.includes(product)) {
    return null;
  }

  const isClassicJ501 = classicJ501Products.includes(product);

  return (
    <div>
      <ul>
        <li>{texts.ubuntuHost}</li>
        <li>{isClassicJ501 ? 'reComputer Classic J5011 / J5012' : `reComputer J4012 / J4011 / J3010 ${texts.or} J3011`}</li>
        <li>{texts.usbTypeC}</li>
      </ul>

      {isClassicJ501 ? <HostEnvironmentNote1 lang={lang} /> : <HostEnvironmentNote lang={lang} />}
    </div>
  );
};

export const RecoveryClassic = ({ lang }) => {
  const product = useJetsonStore(state => state.product);
  const texts = useLocalizedTexts(lang);

  const classicJ501Products = ['j5012classic', 'j5011classic'];
  const allowed = ['j4012classic', 'j4011classic', 'j3011classic', 'j3010classic', ...classicJ501Products];
  if (!allowed.includes(product)) {
    return null;
  }

  if (classicJ501Products.includes(product)) {
    return (
      <div>
        <div className="alert alert--info" role="alert" style={{ marginBottom: '1em' }}>
          {texts.recoveryModeNoteNext}
          <br />
          {texts.recoveryModeClickStep}
        </div>

        <details style={{ marginBottom: '1em' }}>
          <summary
            style={{
              cursor: 'pointer',
              fontWeight: 'bold',
              backgroundColor: 'var(--ifm-background-surface-color)',
              padding: '0.6em 1em',
              border: '1px solid #c3dafe',
              borderRadius: '6px',
              fontSize: '1.05em'
            }}
          >
            {texts.stepByStep}
          </summary>

          <div style={{ textAlign: 'center', margin: '1em 0' }}>
            <img
              width={800}
              src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/hardware_recovery_button.png"
              alt={texts.classicJ501RecoveryAlt}
            />
          </div>

          <ul>
            <li><strong>{texts.step1}</strong> {texts.classicJ501ConnectRecoveryUsb}</li>
            <li><strong>{texts.step2}</strong> {texts.classicJ501PressRecovery}</li>
            <li><strong>{texts.step3}</strong> {texts.connectPower}</li>
            <li><strong>{texts.step4}</strong> {texts.releaseRecoveryHole}</li>
            <li><strong>{texts.step5}</strong> {texts.runLsusb}</li>
          </ul>
        </details>

        <p>{texts.afterRecoveryMode}</p>
        <CodeBlock language="bash">lsusb</CodeBlock>

        <ul>
          <li>{texts.agxOrin32gb} <code>0955:7223</code> NVidia Corp</li>
          <li>{texts.agxOrin64gb} <code>0955:7023</code> NVidia Corp</li>
        </ul>

        <div style={{ textAlign: 'center', margin: '1em 0' }}>
          <img
            width={800}
            src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/flash_lsusb_recovery.png"
            alt={texts.lsusbResult}
          />
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="alert alert--info" role="alert" style={{ marginBottom: '1em' }}>
        {texts.recoveryModeNoteNext}
        <br />
        {texts.recoveryModeClickStep}
      </div>

      <details style={{ marginBottom: '1em' }}>
        <summary
          style={{
            cursor: 'pointer',
            fontWeight: 'bold',
            backgroundColor: 'var(--ifm-background-surface-color)',
            padding: '0.6em 1em',
            border: '1px solid #c3dafe',
            borderRadius: '6px',
            fontSize: '1.05em'
          }}
        >
          {texts.stepByStep}
        </summary>
        <div style={{ textAlign: 'center', margin: '1em 0' }}>
          <img
            width={700}
            src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J401/j401_set_recovery.gif"
            alt={texts.gifAboutReset}
          />
        </div>

        <ul>
          <li>
            <strong>{texts.step1}</strong> {texts.useJumper}
          </li>
        </ul>

        <div style={{ display: 'flex', justifyContent: 'center', margin: '1em 0' }}>
          <table border={1} cellPadding={8}>
            <thead>
              <tr>
                <th></th>
                <th>{texts.buttonHeader}</th>
                <th>{texts.description}</th>
                <th>{texts.buttonHeader}</th>
                <th>{texts.description}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td rowSpan={6} style={{ textAlign: 'center' }}>
                  <img
                    width="200"
                    src="https://files.seeedstudio.com/wiki/reComputer-J4012/1.png"
                    alt={texts.pinLayout}
                  />
                </td>
                <td>1</td>
                <td>PWR BTN</td>
                <td>7</td>
                <td>AUTO ON</td>
              </tr>
              <tr>
                <td>2</td>
                <td>GND</td>
                <td>8</td>
                <td>DIS</td>
              </tr>
              <tr>
                <td>3</td>
                <td>FC REC</td>
                <td>9</td>
                <td>UART TXD</td>
              </tr>
              <tr>
                <td>4</td>
                <td>GND</td>
                <td>10</td>
                <td>UART RXD</td>
              </tr>
              <tr>
                <td>5</td>
                <td>SYS RET</td>
                <td>11</td>
                <td>LED +</td>
              </tr>
              <tr>
                <td>6</td>
                <td>GND</td>
                <td>12</td>
                <td>LED -</td>
              </tr>
            </tbody>
          </table>
        </div>

        <ul>
          <li>
            <strong>{texts.step2}</strong> {texts.powerRecomputer}
          </li>
          <div style={{ textAlign: 'center', margin: '1em 0' }}>
            <img
              width={700}
              src="https://files.seeedstudio.com/wiki/reComputer-J4012/2.png"
              alt={texts.buttonAboutReset}
            />
          </div>
          <li>
            <strong>{texts.step3}</strong> {texts.connectUsbc}
          </li>
          <li>
            <strong>{texts.step4}</strong> {texts.runLsusb}
          </li>
        </ul>
      </details>
      <p>
        {texts.deviceNotDetected}
        <ul>
          <li>{texts.reconnectUsb}</li>
          <li>{texts.differentPort}</li>
          <li>{texts.ensureRecovery}</li>
        </ul>
      </p>
      <p>{texts.afterRecoveryMode}</p>
      <CodeBlock language="bash">lsusb</CodeBlock>

      <p>{texts.recoveryModeIds}</p>
      <ul>
        <li>
          {texts.orinNx16gb} <code>0955:7323</code> NVidia Corp
        </li>
        <li>
          {texts.orinNx8gb} <code>0955:7423</code> NVidia Corp
        </li>
        <li>
          {texts.orinNano8gb} <code>0955:7523</code> NVidia Corp
        </li>
        <li>
          {texts.orinNano4gb} <code>0955:7623</code> NVidia Corp
        </li>
      </ul>

      <p>{texts.imageExample}</p>
      <div style={{ textAlign: 'center', margin: '1em 0' }}>
        <img
          width={800}
          src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/lsusb_f.png"
          alt={texts.lsusbResult}
        />
      </div>
      <div
        className="alert alert--danger"
        role="alert"
        style={{ marginTop: '1em' }}
      >
        {texts.maxnWarningIntro}{' '}
        <strong>{texts.maxnWarningAction}</strong>. <br />
        {texts.maxnWarningBody}
      </div>
    </div>
  );
};

export const PrepareRequirementsIndustrial = ({ lang }) => {
  const product = useJetsonStore(state => state.product);
  const texts = useLocalizedTexts(lang);

  const allowed = [
    'j4012industrial',
    'j4011industrial',
    'j3011industrial',
    'j3010industrial',
    'j2012industrial',
    'j2011industrial'
  ];
  if (!allowed.includes(product)) {
    return null;
  }

  return (
    <div>
      <ul>
        <li>{texts.ubuntuHost}</li>
        <li>
          reComputer Industrial J4012 / J4011 / J3011 / J3010 / J2012 {texts.or} J2011
        </li>
        <li>{texts.usbTypeC}</li>
      </ul>

      <HostEnvironmentNote lang={lang} />
    </div>
  );
};

export const RecoveryIndustrial = ({ lang }) => {
  const product = useJetsonStore(state => state.product);
  const texts = useLocalizedTexts(lang);

  const allowed = [
    'j4012industrial',
    'j4011industrial',
    'j3011industrial',
    'j3010industrial',
    'j2012industrial',
    'j2011industrial'
  ];
  if (!allowed.includes(product)) {
    return null;
  }

  return (
    <div>
      <div className="alert alert--info" role="alert" style={{ marginBottom: '1em' }}>
        {texts.recoveryModeNoteNext}
        <br />
        {texts.recoveryModeClickStep}
      </div>

      <details style={{ marginBottom: '1em' }}>
        <summary
          style={{
            cursor: 'pointer',
            fontWeight: 'bold',
            backgroundColor: 'var(--ifm-background-surface-color)',
            padding: '0.6em 1em',
            border: '1px solid #c3dafe',
            borderRadius: '6px',
            fontSize: '1.05em'
          }}
        >
          {texts.stepByStep}
        </summary>
        <ul>
          <li>
            <strong>{texts.step1}</strong> {texts.connectUsbTypeC}
          </li>
        </ul>

        <ul>
          <li>
            <strong>{texts.step2}</strong> {texts.insertRecoveryHole}
          </li>
          <li>
            <strong>{texts.step3}</strong> {texts.connect2PinPower}
          </li>
          <li>
            <strong>{texts.step4}</strong> {texts.releaseRecoveryHole}
          </li>
          <li>
            <strong>{texts.step5}</strong> {texts.runLsusb}
          </li>
        </ul>
        <div style={{ textAlign: 'center', margin: '1em 0' }}>
          <img
            width={600}
            src="https://files.seeedstudio.com/wiki/reComputer-Industrial/97.png"
            alt={texts.switchToReset}
          />
        </div>
      </details>
      <p>
        {texts.deviceNotDetected}
        <ul>
          <li>{texts.reconnectUsb}</li>
          <li>{texts.differentPort}</li>
          <li>{texts.ensureRecoverySimple}</li>
        </ul>
      </p>
      <p>{texts.afterRecoveryMode}</p>
      <CodeBlock language="bash">lsusb</CodeBlock>

      <p>{texts.recoveryModeIds}</p>
      <ul>
        <li>
          {texts.orinNx16gb} <code>0955:7323</code> NVidia Corp
        </li>
        <li>
          {texts.orinNx8gb} <code>0955:7423</code> NVidia Corp
        </li>
        <li>
          {texts.orinNano8gb} <code>0955:7523</code> NVidia Corp
        </li>
        <li>
          {texts.orinNano4gb} <code>0955:7623</code> NVidia Corp
        </li>
        <li>
          {texts.xavierNx} <code>0955:7e19</code> NVidia Corp
        </li>
      </ul>

      <p>{texts.imageExample}</p>
      <div style={{ textAlign: 'center', margin: '1em 0' }}>
        <img
          width={800}
          src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/lsusb_f.png"
          alt={texts.lsusbResult}
        />
      </div>
    </div>
  );
};

export const PrepareRequirementsReserver = ({ lang }) => {
  const product = useJetsonStore(state => state.product);
  const texts = useLocalizedTexts(lang);

  const allowed = ['j4012reserver', 'j4011reserver', 'j3011reserver', 'j3010reserver'];
  if (!allowed.includes(product)) {
    return null;
  }

  return (
    <div>
      <ul>
        <li>{texts.ubuntuHost}</li>
        <li>reServer Industrial J4012 / J4011 / J3011 {texts.or} J3010</li>
        <li>{texts.usbTypeC}</li>
      </ul>

      <HostEnvironmentNote lang={lang} />
    </div>
  );
};

export const RecoveryReserver = ({ lang }) => {
  const product = useJetsonStore(state => state.product);
  const texts = useLocalizedTexts(lang);

  const allowed = ['j4012reserver', 'j4011reserver', 'j3011reserver', 'j3010reserver'];
  if (!allowed.includes(product)) {
    return null;
  }

  return (
    <div>
      <div className="alert alert--info" role="alert" style={{ marginBottom: '1em' }}>
        {texts.recoveryModeNoteNext}
        <br />
        {texts.recoveryModeClickStep}
      </div>

      <details style={{ marginBottom: '1em' }}>
        <summary
          style={{
            cursor: 'pointer',
            fontWeight: 'bold',
            backgroundColor: 'var(--ifm-background-surface-color)',
            padding: '0.6em 1em',
            border: '1px solid #c3dafe',
            borderRadius: '6px',
            fontSize: '1.05em'
          }}
        >
          {texts.stepByStep}
        </summary>
        <ul>
          <li>
            <strong>{texts.step1}</strong> {texts.connectUsbTypeCDevice}
          </li>
        </ul>

        <ul>
          <li>
            <strong>{texts.step2}</strong> {texts.insertRecHole}
          </li>
          <li>
            <strong>{texts.step3}</strong> {texts.connect2PinPower}
          </li>
          <li>
            <strong>{texts.step4}</strong> {texts.releaseRecHole}
          </li>
          <li>
            <strong>{texts.step5}</strong> {texts.runLsusb}
          </li>
        </ul>
        <div style={{ textAlign: 'center', margin: '1em 0' }}>
          <img
            width={600}
            src="https://files.seeedstudio.com/wiki/reServer-Industrial/4.jpg"
            alt={texts.switchToReset}
          />
        </div>
      </details>
      <p>
        {texts.deviceNotDetected}
        <ul>
          <li>{texts.reconnectUsb}</li>
          <li>{texts.differentPort}</li>
          <li>{texts.ensureRecoverySimple}</li>
        </ul>
      </p>
      <p>{texts.afterRecoveryMode}</p>
      <CodeBlock language="bash">lsusb</CodeBlock>

      <p>{texts.recoveryModeIds}</p>
      <ul>
        <li>
          {texts.orinNx16gb} <code>0955:7323</code> NVidia Corp
        </li>
        <li>
          {texts.orinNx8gb} <code>0955:7423</code> NVidia Corp
        </li>
        <li>
          {texts.orinNano8gb} <code>0955:7523</code> NVidia Corp
        </li>
        <li>
          {texts.orinNano4gb} <code>0955:7623</code> NVidia Corp
        </li>
        <li>
          {texts.xavierNx} <code>0955:7e19</code> NVidia Corp
        </li>
      </ul>

      <p>{texts.imageExample}</p>
      <div style={{ textAlign: 'center', margin: '1em 0' }}>
        <img
          width={800}
          src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/lsusb_f.png"
          alt={texts.lsusbResult}
        />
      </div>
    </div>
  );
};

export const PrepareRequirementsJ501 = ({ lang }) => {
  const product = useJetsonStore(state => state.product);
  const texts = useLocalizedTexts(lang);

  const allowed = ['j501-carrier AGX-Orin 64g', 'j501-carrier AGX-Orin 32g'];
  if (!allowed.includes(product)) {
    return null;
  }

  return (
    <div>
      <ul>
        <li>{texts.ubuntuHost}</li>
        <li>reServer Industrial J501 Carrier Board</li>
        <li>NVIDIA® Jetson AGX Orin™ Module 32GB/64GB</li>
        <li>AGX Orin Active Fan</li>
        <li>NVMe M.2 2280 Internal SSD</li>
        <li>{texts.usbTypeC}</li>
      </ul>

      <HostEnvironmentNote lang={lang} />
    </div>
  );
};

export const PrepareRequirementsJ501Mini = ({ lang }) => {
  const product = useJetsonStore(state => state.product);
  const texts = useLocalizedTexts(lang);

  const allowed = ['j501mini-agx-orin-64g', 'j501mini-agx-orin-32g'];
  if (!allowed.includes(product)) {
    return null;
  }

  return (
    <div>
      <ul>
        <li>{texts.ubuntuHost}</li>
        <li>reComputer Robotics J501 Mini Carrier Board</li>
        <li>NVIDIA® Jetson AGX Orin™ Module 32GB/64GB</li>
        <li>AGX Orin Active Fan</li>
        <li>NVMe M.2 2280 Internal SSD</li>
        <li>{texts.usbTypeC}</li>
      </ul>

      <HostEnvironmentNote1 lang={lang} />
    </div>
  );
};

export const PrepareRequirementsJ501Robotics = ({ lang }) => {
  const product = useJetsonStore(state => state.product);
  const texts = useLocalizedTexts(lang);

  const allowed = ['j501-agx-orin-64g', 'j501-agx-orin-32g'];
  if (!allowed.includes(product)) {
    return null;
  }

  return (
    <div>
      <ul>
        <li>{texts.ubuntuHost}</li>
        <li>reComputer Robotics J501 Carrier Board</li>
        <li>NVIDIA® Jetson AGX Orin™ Module 32GB/64GB</li>
        <li>{texts.usbTypeC}</li>
      </ul>

      <HostEnvironmentNote1 lang={lang} />
    </div>
  );
};

export const RecoveryJ501 = ({ lang }) => {
  const product = useJetsonStore(state => state.product);
  const texts = useLocalizedTexts(lang);

  const allowed = ['j501-carrier AGX-Orin 64g', 'j501-carrier AGX-Orin 32g'];
  if (!allowed.includes(product)) {
    return null;
  }

  return (
    <div>
      <div className="alert alert--info" role="alert" style={{ marginBottom: '1em' }}>
        {texts.recoveryModeNoteNext}
        <br />
        {texts.recoveryModeClickStep}
      </div>

      <details style={{ marginBottom: '1em' }}>
        <summary
          style={{
            cursor: 'pointer',
            fontWeight: 'bold',
            backgroundColor: 'var(--ifm-background-surface-color)',
            padding: '0.6em 1em',
            border: '1px solid #c3dafe',
            borderRadius: '6px',
            fontSize: '1.05em'
          }}
        >
          {texts.stepByStep}
        </summary>
        <div style={{ textAlign: 'center' }}>
          <iframe
            width="800"
            height="450"
            src="https://www.youtube.com/embed/CGMGZGqZPKM"
            title={texts.j501ForceRecoveryVideoTitle}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>
        <div style={{ textAlign: 'center', margin: '1em 0' }}>
          <img
            width={600}
            src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J501/button.jpg"
            alt={texts.switchToReset}
          />
        </div>
        <ul>
          <li>
            <strong>{texts.step1}</strong> {texts.connectUsbFirst}
          </li>
        </ul>
        <ul>
          <li>
            <strong>{texts.step2}</strong> {texts.powerUpFirst}
          </li>
          <li>
            <strong>{texts.step3}</strong> {texts.releaseForceCovery}
          </li>
          <li>
            <strong>{texts.step4}</strong> {texts.releaseRecHole}
          </li>
          <li>
            <strong>{texts.step5}</strong> {texts.runLsusb}
          </li>
        </ul>
      </details>
      <p>
        {texts.deviceNotDetected}
        <ul>
          <li>{texts.reconnectUsb}</li>
          <li>{texts.differentPort}</li>
          <li>{texts.ensureRecoverySimple}</li>
        </ul>
      </p>
      <p>{texts.afterRecoveryMode}</p>
      <CodeBlock language="bash">lsusb</CodeBlock>

      <p>{texts.recoveryModeIds}</p>
      <ul>
        <li>
          {texts.agxOrin32gb} <code>0955:7223</code> NVidia Corp
        </li>
        <li>
          {texts.agxOrin64gb} <code>0955:7023</code> NVidia Corp
        </li>
      </ul>

      <p>{texts.imageExampleAgx}</p>
      <div style={{ textAlign: 'center', margin: '1em 0' }}>
        <img
          width={800}
          src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J501/lsusb.png"
          alt={texts.lsusbResult}
        />
      </div>
    </div>
  );
};

export const RecoveryJ501Mini = ({ lang }) => {
  const product = useJetsonStore(state => state.product);
  const texts = useLocalizedTexts(lang);

  const allowed = ['j501mini-agx-orin-64g', 'j501mini-agx-orin-32g'];
  if (!allowed.includes(product)) {
    return null;
  }

  return (
    <div>
      <div className="alert alert--info" role="alert" style={{ marginBottom: '1em' }}>
        {texts.recoveryModeNoteNext}
        <br />
        {texts.recoveryModeClickStep}
      </div>

      <details style={{ marginBottom: '1em' }}>
        <summary
          style={{
            cursor: 'pointer',
            fontWeight: 'bold',
            backgroundColor: 'var(--ifm-background-surface-color)',
            padding: '0.6em 1em',
            border: '1px solid #c3dafe',
            borderRadius: '6px',
            fontSize: '1.05em'
          }}
        >
          {texts.stepByStep}
        </summary>
        
        <p>{texts.recoveryIntro}</p>

        <div style={{ textAlign: 'center', margin: '1em 0' }}>
          <img
            width={600}
            src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/reset.png"
            alt={texts.switchToReset}
          />
        </div>

        <ul>
          <li>
            <strong>{texts.step1}</strong> {texts.j501MiniHoldReset}
          </li>
          <li>
            <strong>{texts.step2}</strong> {texts.powerUpCarrier} {texts.releaseRecHole}
          </li>
          <li>
            <strong>{texts.step3}</strong> {texts.connectUsbc}
          </li>
        </ul>

        <div style={{ textAlign: 'center', margin: '1em 0' }}>
          <img
            width={600}
            src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/flash-port.png"
            alt={texts.flashPortAlt}
          />
        </div>

        <ul>
          <li>
            <strong>{texts.step4}</strong> {texts.runLsusb}
          </li>
        </ul>
      </details>
      
      <p>
        {texts.deviceNotDetected}
        <ul>
          <li>{texts.reconnectUsb}</li>
          <li>{texts.differentPort}</li>
          <li>{texts.ensureRecoverySimple}</li>
        </ul>
      </p>
      
      <p>{texts.afterRecoveryMode}</p>
      <CodeBlock language="bash">lsusb</CodeBlock>

      <p>{texts.recoveryModeIds}</p>
      <ul>
        <li>
          {texts.agxOrin32gb} <code>0955:7223</code> NVidia Corp
        </li>
        <li>
          {texts.agxOrin64gb} <code>0955:7023</code> NVidia Corp
        </li>
      </ul>

      <p>{texts.imageExampleAgx}</p>
      <div style={{ textAlign: 'center', margin: '1em 0' }}>
        <img
          width={800}
          src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J501/lsusb.png"
          alt={texts.lsusbResult}
        />
      </div>
    </div>
  );
};

export const RecoveryJ501Robotics = ({ lang }) => {
  const product = useJetsonStore(state => state.product);
  const texts = useLocalizedTexts(lang);

  const allowed = ['j501-agx-orin-64g', 'j501-agx-orin-32g'];
  if (!allowed.includes(product)) {
    return null;
  }

  return (
    <div>
      <div className="alert alert--info" role="alert" style={{ marginBottom: '1em' }}>
        {texts.recoveryModeNoteNext}
        <br />
        {texts.recoveryModeClickStep}
      </div>

      <details style={{ marginBottom: '1em' }}>
        <summary
          style={{
            cursor: 'pointer',
            fontWeight: 'bold',
            backgroundColor: 'var(--ifm-background-surface-color)',
            padding: '0.6em 1em',
            border: '1px solid #c3dafe',
            borderRadius: '6px',
            fontSize: '1.05em'
          }}
        >
          {texts.stepByStep}
        </summary>
        
        <p>{texts.recoveryIntro}</p>

        <div style={{ textAlign: 'center', margin: '1em 0' }}>
          <img
            width={600}
            src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/flash_1.png"
            alt={texts.usbConnectionAlt}
          />
        </div>

        <ul>
          <li>
            <strong>{texts.step1}</strong> {texts.connectUsbTypeC}
          </li>
          <li>
            <strong>{texts.step2}</strong> {texts.insertRecoveryHole}
          </li>
          <li>
            <strong>{texts.step3}</strong> {texts.connectPower}
          </li>
          <li>
            <strong>{texts.step4}</strong> {texts.releaseRecoveryHole}
          </li>
          <li>
            <strong>{texts.step5}</strong> {texts.runLsusb}
          </li>
        </ul>
      </details>
      
      <p>
        {texts.deviceNotDetected}
        <ul>
          <li>{texts.reconnectUsb}</li>
          <li>{texts.differentPort}</li>
          <li>{texts.ensureRecoverySimple}</li>
        </ul>
      </p>
      
      <p>{texts.afterRecoveryMode}</p>
      <CodeBlock language="bash">lsusb</CodeBlock>

      <p>{texts.recoveryModeIds}</p>
      <ul>
        <li>
          {texts.agxOrin32gb} <code>0955:7223</code> NVidia Corp
        </li>
        <li>
          {texts.agxOrin64gb} <code>0955:7023</code> NVidia Corp
        </li>
      </ul>

      <p>{texts.imageExampleAgx}</p>
      <div style={{ textAlign: 'center', margin: '1em 0' }}>
        <img
          width={800}
          src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J501/lsusb.png"
          alt={texts.lsusbResult}
        />
      </div>
    </div>
  );
};

export const PrepareRequirementsJ601 = ({ lang }) => {
  const product = useJetsonStore(state => state.product);
  const texts = useLocalizedTexts(lang);
  const j601 = J601_PRODUCTS[product];
  if (!j601) return null;

  return (
    <div>
      <ul>
        <li>{texts.j601CarrierBefore}{j601.module}{texts.j601CarrierAfter}</li>
        <li>{texts.j601NvmeSsd}</li>
        <li>{texts.j601PowerSupply}</li>
        <li>{texts.ubuntuHost}{texts.j601UbuntuHostDetail}</li>
        <li>{texts.usbTypeC}</li>
        <li>{texts.j601FirstBootPeripherals}</li>
      </ul>
      <p>{texts.hostRecommendationText}</p>
      <p>
        {texts.j601DevelopToolBefore}
        <a href={texts.j601GettingStartedFlashHref}>{texts.j601GettingStartedGuide}</a>
        {texts.j601DevelopToolMid}
        <a href="https://www.youtube.com/watch?v=O2rlSOdYujE" target="_blank" rel="noopener noreferrer">{texts.j601FlashingTutorial}</a>
        {texts.j601DevelopToolAfter}
      </p>
      <div className="alert alert--warning" role="alert">
        {texts.j601EraseWarning}
      </div>
    </div>
  );
};

export const RecoveryJ601 = ({ lang }) => {
  const product = useJetsonStore(state => state.product);
  const texts = useLocalizedTexts(lang);
  const j601 = J601_PRODUCTS[product];
  if (!j601) return null;

  return (
    <div>
      <p>{texts.recoveryModeNote}</p>
      <details style={{ marginBottom: '1em' }}>
        <summary>{texts.stepByStep}</summary>
        <ol>
          <li>
            {texts.j601RecoveryStep1Before}
            <strong>{texts.j601RecoveryPortJ4}</strong>
            {texts.j601RecoveryStep1After}
          </li>
          <li>
            {texts.j601RecoveryStep2Before}
            <strong>RECOVERY</strong>
            {texts.j601RecoveryStep2After}
          </li>
          <li>{texts.j601RecoveryStep3}</li>
          <li>
            {texts.j601RecoveryStep4Before}
            <strong>RECOVERY</strong>
            {texts.j601RecoveryStep4After}
          </li>
        </ol>
        <img
          src="https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/Getting_Start/robotics_j601_carrier_board_getting_started_03.jpg"
          alt={texts.j601RecoveryPortAlt}
          width={600}
          style={{ maxWidth: '100%', height: 'auto' }}
          loading="lazy"
        />
      </details>
      <p>{texts.afterRecoveryMode}</p>
      <CodeBlock language="bash">lsusb</CodeBlock>
      <p>{texts.recoveryModeIds}</p>
      <p>{j601.module}: <code>{j601.recoveryId} NVIDIA Corp.</code></p>
      <img
        src="https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/Getting_Start/robotics_j601_carrier_board_getting_started_02.jpg"
        alt={texts.j601LsusbAlt}
        width={800}
        style={{ maxWidth: '100%', height: 'auto' }}
        loading="lazy"
      />
      <p>{texts.j601RecoveryMissingId}</p>
    </div>
  );
};

export const ResourcesJ601 = ({ lang }) => {
  const product = useJetsonStore(state => state.product);
  const texts = useLocalizedTexts(lang);
  if (!J601_PRODUCTS[product]) return null;

  return (
    <div className="card margin-bottom--lg">
      <div className="card__header"><h3>{texts.j601ResourcesTitle}</h3></div>
      <div className="card__body">
        <ul>
          <li><a href={texts.j601GettingStartedHref}>{texts.j601ResourceGettingStarted}</a></li>
          <li><a href={texts.j601HardwareHref}>{texts.j601ResourceHardware}</a></li>
          <li><a href="https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_J601_datasheet.pdf" target="_blank" rel="noopener noreferrer">{texts.j601ResourceDatasheet}</a></li>
          <li><a href="https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20J601%20Carrier%20Board_V1.0_SCH_260612.pdf" target="_blank" rel="noopener noreferrer">{texts.j601ResourceSchematic}</a></li>
          <li><a href="https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_J601.stp" target="_blank" rel="noopener noreferrer">{texts.j601Resource3dModel}</a></li>
          <li><a href="https://github.com/Seeed-Studio/Linux_for_Tegra" target="_blank" rel="noopener noreferrer">{texts.j601ResourceBsp}</a></li>
          <li><a href="https://www.seeedstudio.com/reComputer-J601-Carrier-Board-for-Jetson-AGX-Thortm-T5000-T4000.html" target="_blank" rel="noopener noreferrer">{texts.j601ResourceCarrier}</a></li>
          <li><a href="https://files.seeedstudio.com/wiki/Seeed_Jetson/Seeed-NVIDIA_Jetson_Catalog_V1.4.pdf" target="_blank" rel="noopener noreferrer">{texts.j601ResourceCatalog}</a></li>
          <li><a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/seeed_jetson_agx_new_series.pdf" target="_blank" rel="noopener noreferrer">{texts.j601ResourceOnePager}</a></li>
          <li><a href="https://www.seeedstudio.com/blog/wp-content/uploads/2023/07/Seeed_NVIDIA_Jetson_Success_Cases_and_Examples.pdf" target="_blank" rel="noopener noreferrer">{texts.j601ResourceSuccessCases}</a></li>
        </ul>
      </div>
    </div>
  );
};

/**
 * ExtractFile
 * -----------
 */
export const ExtractFile = ({ lang = 'en' }) => {
  const foldername = useJetsonStore(state => state.foldername);
  return <CodeBlock language="bash">sudo tar xvpf {foldername}</CodeBlock>;
};

/**
 * FlashCMD
 * --------
 */
export const FlashCMD = ({ lang = 'en' }) => {
  const foldername = useJetsonStore(state => state.foldername);
  return (
    <>
      <CodeBlock language="bash">cd {foldername}</CodeBlock>
      <CodeBlock language="bash">
        sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --massflash 1 --network
        usb0 --showlogs
      </CodeBlock>
    </>
  );
};

export const ExtractAndFlash = ({ lang }) => {
  const product = useJetsonStore(state => state.product);
  const l4t = useJetsonStore(state => state.l4t);
  const obj = getL4TData(product, l4t);
  const filename = obj?.filename || 'mfi_xxxx.tar.gz';
  const isRugged = RUGGED_PRODUCTS.includes(product);
  const j601 = J601_PRODUCTS[product];
  const foldername = obj?.foldername || (isRugged ? '<extracted-bsp-directory>' : 'mfi_xxxx');
  const texts = useLocalizedTexts(lang);

  return (
    <div>
      <p>
        <strong>{texts.step1Extract}</strong> {texts.extractImageFile}
      </p>
      {j601 && <p>{texts.j601WaitForDownload}</p>}

      <CodeBlock language="bash">
        {isRugged || j601 ? `cd ${texts.pathToImage}
sudo tar xpf ${filename}` : `cd ${texts.pathToImage}
sudo tar xpf  mfi_xxxx.tar.gz
# ${texts.forExample}
# sudo tar xpf ${filename}`}
      </CodeBlock>

      <p>
        <strong>{texts.step2Flash}</strong> {texts.executeFlashCommand}
      </p>

      {isRugged && (
        <p>Replace <code>&lt;extracted-bsp-directory&gt;</code> with the extracted directory that contains <code>tools/kernel_flash/l4t_initrd_flash.sh</code>.</p>
      )}

      <CodeBlock language="bash">
        {j601 ? `cd ${foldername}
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --network usb0 ${j601.board} external` : isRugged ? `cd ${foldername}
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --massflash 1 --network usb0 --showlogs` : `cd mfi_xxxx
# ${texts.forExample}
# cd ${foldername}
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --massflash 1 --network usb0 --showlogs`}
      </CodeBlock>

      <p>{texts.flashSuccess}</p>

      <div style={{ textAlign: 'center', margin: '1em 0' }}>
        <img
          width="800"
          src="https://files.seeedstudio.com/wiki/reComputer-J4012/4.png"
          alt={texts.flashSuccess}
        />
      </div>

      <div className="alert alert--note" role="alert" style={{ marginBottom: '1em' }}>
        {texts.flashDuration}
      </div>

      <p>
        <strong>{texts.step3Connect}</strong> {texts.connectDisplay}
      </p>

      <div style={{ textAlign: 'center', margin: '1em 0' }}>
        <img
          width="800"
          src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J401/jetpack6_configuration.png"
          alt={texts.jetsonFirstBoot}
        />
      </div>

      <div className="alert alert--info" role="alert" style={{ marginBottom: '1em' }}>
        {texts.systemConfiguration}
      </div>

      <p>
        <strong>{texts.step4Optional}</strong> {texts.installJetpack}
      </p>

      <p>{texts.installJetpackInstructions}</p>

      <CodeBlock language="bash">{`sudo apt update
sudo apt install nvidia-jetpack`}</CodeBlock>
    </div>
  );
};

const HostEnvironmentNote = ({ lang }) => {
  const texts = useLocalizedTexts(lang);
  return (
    <>
      <div className="alert alert--info" role="alert">
        <strong>{texts.hostRecommendation}</strong>
        <br />
        {texts.hostRecommendationText}
        <br />
        {texts.hostRecommendationTable}
      </div>
      <p></p>
      <div style={{ overflowX: 'auto', marginBottom: '1em' }}>
        <table style={{ textAlign: 'center', width: '55%', borderCollapse: 'collapse' }} border={1}>
          <thead>
            <tr>
              <th rowSpan={2}>{texts.jetpackVersion}</th>
              <th colSpan={4}>{texts.ubuntuVersion}</th>
            </tr>
            <tr>
              <th>18.04</th>
              <th>20.04</th>
              <th>22.04</th>
              <th>24.04</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>JetPack 5.x</td>
              <td>✅</td>
              <td>✅</td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <td>JetPack 6.x</td>
              <td></td>
              <td>✅</td>
              <td>✅</td>
              <td></td>
            </tr>
            <tr>
              <td>JetPack 7.2</td>
              <td></td>
              <td>✅</td>
              <td>✅</td>
              <td>✅</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p style={{ fontSize: '0.9em', marginTop: '-0.5em' }}>{texts.hostJetpack72Note}</p>
    </>
  );
};

const HostEnvironmentNote1 = ({ lang }) => {
  const texts = useLocalizedTexts(lang);
  return (
    <>
      <div className="alert alert--info" role="alert">
        <strong>{texts.hostRecommendation}</strong>
        <br />
        {texts.hostRecommendationText}
        <br />
        {texts.hostRecommendationTable}
      </div>
      <p></p>
      <div style={{ overflowX: 'auto', marginBottom: '1em' }}>
        <table style={{ textAlign: 'center', width: '55%', borderCollapse: 'collapse' }} border={1}>
          <thead>
            <tr>
              <th rowSpan={2}>{texts.jetpackVersion}</th>
              <th colSpan={4}>{texts.ubuntuVersion}</th>
            </tr>
            <tr>
              <th>18.04</th>
              <th>20.04</th>
              <th>22.04</th>
              <th>24.04</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>JetPack 6.x</td>
              <td></td>
              <td>✅</td>
              <td>✅</td>
              <td></td>
            </tr>
            <tr>
              <td>JetPack 7.2</td>
              <td></td>
              <td>✅</td>
              <td>✅</td>
              <td>✅</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p style={{ fontSize: '0.9em', marginTop: '-0.5em' }}>{texts.hostJetpack72Note}</p>
    </>
  );
};
