---
description: reCamera Pro 应用示例合集，按场景分类，包含设备端 Wiki 演示以及指向 seeed.cc 完整解决方案页面的链接卡片。
title: 应用示例
keywords:
  - reCamera Pro
  - 边缘 AI
  - 应用示例
  - 演示
  - RV1126B
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_application_examples
sidebar_position: 0
sidebar_label: '应用示例'
last_update:
  date: 12/28/2026
  author: Rick
---

# 应用示例

本页面汇集了 reCamera Pro 应用示例，并按场景分类：

- **Wiki 指南**链接至本 Wiki 上的完整教程。
- **解决方案卡片（↗）**会在新标签页中打开 [seeed.cc](https://www.seeed.cc/solutions) 上的原始解决方案页面，其中包含完整的参考设计：预设、部署步骤、物料清单和故障排除。

卡片上的状态说明反映了相应解决方案的当前状态，请在部署前阅读。

## 工业与视觉检测

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px', margin: '16px 0'}}>
  <a href="/cn/recamera_pro_aoi_demo/" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_1.jpg" alt="AOI demo 4-station PCB inspection" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>AOI 演示：四工位 PCB 元件检测</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>桌面 AOI 检测站：设备端 34 类 PCB 元件检测、伺服驱动转盘以及用于显示通过或未通过的 WS2812B LED 灯环。使用未经调优的通用模型演示工作流程。</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Wiki 指南</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/industrial-visual-inspection" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/Solution/landpage_asset/industrial-visual-inspection/banner-hero-84435629.jpg" alt="Industrial visual inspection solution" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>工业视觉检测</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>解决方案概述：仅使用一台 reCamera Pro 一体机即可进行 PCB 缺陷检测，无需主机电脑。</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc 解决方案 ↗</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/edge_inspection_assembly" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/edge_inspection_assembly/edge_inspection_assembly_cover-59dff491.webp" alt="Assembly completeness inspection" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>装配完整性检测</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>检查电路板或组件上是否存在所有预期元件；检测结果通过 Modbus TCP 和 MQTT 输出。可选择 reCamera Pro 一体机或 reComputer J3011 方案。</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc 解决方案 ↗</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/edge_inspection_surface" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/edge_inspection_surface/edge_inspection_surface_cover-f66bad1c.webp" alt="Surface defect detection" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>表面缺陷检测</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>使用 reCamera Pro 预设检测表面缺陷（在 RV1126B NPU 上运行 YOLOX-Tiny INT8）；通过 Modbus TCP 和可选的 MQTT 输出结果。</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc 解决方案 ↗</p>
    </div>
  </a>
</div>

## 安防与关怀

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px', margin: '16px 0'}}>
  <a href="https://www.seeed.cc/solutions/elderly-care-monitoring" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/Solution/landpage_asset/elderly-care-monitoring/banner-hero-45636774.jpg" alt="Elderly care monitoring solution" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>老年人关怀监测</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>解决方案概述：一台 reCamera Pro 即可在本地离线处理跌倒检测和语音呼救，覆盖对隐私敏感的区域，无需依赖云端。</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc 解决方案 ↗</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/fall_detection" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/fall_detection/fall_detection_cover-a73fd501.webp" alt="Fall detection" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>跌倒检测</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>基于设备端姿态识别，通过 MQTT 发送跌倒警报（reCamera Pro 应用中心预览方案）。仅用于辅助警报，并非经过认证的医疗或生命安全系统。</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc 解决方案 ↗</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/edge_security" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/edge_security/edge_security_wiki_cover-5656315d.webp" alt="Edge security intrusion detection" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>边缘安防入侵检测</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>通过人员检测触发入侵警报，并配备本地警报工作台；支持 reCamera Pro（通用视觉）或 2002（边缘视觉）模式，通过共享 MQTT 中心汇总数据。</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc 解决方案 ↗</p>
    </div>
  </a>
</div>

## 停车与交通

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px', margin: '16px 0'}}>
  <a href="https://www.seeed.cc/solutions/reference-designs/parking-entry-exit-counting" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/parking-entry-exit-counting/parking_entry_exit_counting_cover-d0353e52.webp" alt="Parking entry and exit counting" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>停车场出入车辆计数</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>利用 Pro 的 RV1126B NPU 统计停车场出入口越过指定线的车辆，无需外部主机；场内车辆数和空余车位数实时传输至您的系统。</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc 解决方案 ↗</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/parking-space-occupancy-detection" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/parking-space-occupancy-detection/parking_space_occupancy_detection_cover-17db5541.webp" alt="Parking space occupancy detection" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>车位占用检测</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>在网页上为每个车位绘制一个框；通过 MQTT 上报各车位的占用或空闲状态，用于引导标识、路线指引或计费，无需为每个车位安装传感器。</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem'}}><span style={{display: 'inline-block', padding: '2px 8px', borderRadius: '10px', background: 'var(--ifm-color-warning-contrast-background, #fff8e6)', color: 'var(--ifm-color-warning-contrast-foreground, #8a6d00)', border: '1px solid var(--ifm-color-warning, #e6c200)'}}>摄像头硬件验证待完成</span></p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc 解决方案 ↗</p>
    </div>
  </a>
</div>

## 零售与门禁

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px', margin: '16px 0'}}>
  <a href="https://www.seeed.cc/solutions/smart-retail-store" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/Solution/landpage_asset/smart-retail-store/banner-hero-51dfb299.jpg" alt="Smart retail store solution" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>智慧零售商店</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>解决方案概述：每个门口部署一台 reCamera Pro，通过 GPIO 驱动继电器实现门禁识别，并分析店内客流和热力图。</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc 解决方案 ↗</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/unmanned_store_access" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/unmanned_store_access/unmanned_store_access_cover-940b1181.webp" alt="Unmanned store access control" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>无人商店门禁</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>人脸库开门：Pro 通过 GPIO 驱动继电器，并从服务器同步经过签名的人脸库版本。</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem'}}><span style={{display: 'inline-block', padding: '2px 8px', borderRadius: '10px', background: 'var(--ifm-color-danger-contrast-background, #fdecec)', color: 'var(--ifm-color-danger-contrast-foreground, #a12622)', border: '1px solid var(--ifm-color-danger, #e05252)'}}>预览版——尚不可部署</span></p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc 解决方案 ↗</p>
    </div>
  </a>
  <a href="/cn/recamera_pro_qr_code_barcode/" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png" alt="QR code and barcode recognition" style={{width: '100%', height: '150px', objectFit: 'contain', display: 'block', background: '#fff'}} />
    <div style={{padding: '12px'}}>
      <strong>二维码和条形码识别</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>在 reCamera Pro 上识别二维码和条形码，并直接从设备或通过 Windows/Linux 代理查看实时视频。</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Wiki 指南</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/recamera_heatmap_grafana" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/recamera_heatmap_grafana/grafana-dashboard-e374aff6.png" alt="Retail heatmap Grafana dashboard" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>使用 Grafana 构建零售热力图</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>将 reCamera Pro 4K 的人数统计、停留状态和进出事件通过 MQTT 传输至计算机或 reComputer R1100 上的 Grafana + InfluxDB 热力图仪表板。</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc 解决方案 ↗</p>
    </div>
  </a>
</div>

## 创意与交互

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px', margin: '16px 0'}}>
  <a href="/cn/recamera_pro_imu_tilt_shake_detection/" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_PRO_IMU_Detect/reCamera_PRO-IMU-Detect.gif" alt="Tilt and shake detection demo" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>倾斜和摇晃检测</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>使用板载 ICM-42670-P 陀螺仪检测设备倾斜和摇晃，并在触发时通过扬声器播放语音警告。</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Wiki 指南</p>
    </div>
  </a>
  <a href="/cn/recamera_pro_visual_wake_stt/" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/recamera_pro_visual_wake_stt/gpt_images.png" alt="Visual wake and offline speech recognition" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>视觉唤醒与离线语音识别</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>通过注视触发、完全在设备端运行的双语流式语音识别，并提供终端、网页和 RTSP 状态视图。</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Wiki 指南</p>
    </div>
  </a>
</div>

## 技术支持

使用这些示例时遇到问题？请收集设备日志并描述问题（设备型号、固件或应用版本、复现步骤），然后发送邮件至 **[techsupport@seeed.io](mailto:techsupport@seeed.io)**。有关日志收集步骤，请参阅[收集日志以获取支持](/cn/recamera_pro_qa/#收集日志以获取支持)。
