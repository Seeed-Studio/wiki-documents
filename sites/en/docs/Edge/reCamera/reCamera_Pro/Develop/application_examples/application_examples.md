---
description: A collection of reCamera Pro application examples - on-device Wiki demos plus link cards to the full solution pages on seeed.cc, grouped by scenario.
title: Application Examples
keywords:
  - reCamera Pro
  - Edge AI
  - Application Examples
  - Demo
  - RV1126B
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_application_examples
sidebar_position: 0
sidebar_label: 'Application Examples'
last_update:
  date: 12/30/2026
  author: Rick
---

# Application Examples

This page collects reCamera Pro application examples in one place, grouped by scenario:

- **Wiki guides** link to full tutorials hosted on this Wiki.
- **Solution cards (↗)** open the original solution page on [seeed.cc](https://www.seeed.cc/solutions) in a new tab, where you will find the complete reference design: presets, deployment steps, BOM and troubleshooting.

Status notes on a card reflect the current state of that solution — please read them before deploying.

## Industrial & Visual Inspection

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px', margin: '16px 0'}}>
  <a href="/recamera_pro_aoi_demo/" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_1.jpg" alt="AOI demo 4-station PCB inspection" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>AOI Demo: 4-Station PCB Component Inspection</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Desktop AOI station: on-device 34-class PCB component detection, servo-driven turntable and a WS2812B PASS/FAIL LED ring. Demonstrates the workflow with an untuned general-purpose model.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Wiki guide</p>
    </div>
  </a>
  <a href="/recamera_pro_acoustic_camera/" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/wiki/reCamera-Pro/acoustic%20camera/20261231-135530.gif" alt="Acoustic camera live demo — sound source heatmap" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Acoustic Camera: Sound Source Localization</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Replicate the open-hardware 16 Mic Array (XMOS XU316) and overlay a live sound-source heatmap on reCamera Pro video — wideband MUSIC beamforming locates audible and ultrasonic sources in the browser.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Wiki guide</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/industrial-visual-inspection" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/Solution/landpage_asset/industrial-visual-inspection/banner-hero-84435629.jpg" alt="Industrial visual inspection solution" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Industrial Visual Inspection</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Solution overview: run PCB defect inspection on a single reCamera Pro all-in-one — no host PC required.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc solution ↗</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/edge_inspection_assembly" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/edge_inspection_assembly/edge_inspection_assembly_cover-59dff491.webp" alt="Assembly completeness inspection" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Assembly Completeness Inspection</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Check that every expected component is present on a board or assembly; verdicts go out over Modbus TCP and MQTT. reCamera Pro all-in-one or reComputer J3011 path.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc solution ↗</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/edge_inspection_surface" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/edge_inspection_surface/edge_inspection_surface_cover-f66bad1c.webp" alt="Surface defect detection" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Surface Defect Detection</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Detect surface defects with the reCamera Pro preset (YOLOX-Tiny INT8 on the RV1126B NPU); results on Modbus TCP and optional MQTT.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc solution ↗</p>
    </div>
  </a>
</div>

## Security & Care

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px', margin: '16px 0'}}>
  <a href="https://www.seeed.cc/solutions/elderly-care-monitoring" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/Solution/landpage_asset/elderly-care-monitoring/banner-hero-45636774.jpg" alt="Elderly care monitoring solution" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Elderly Care Monitoring</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Solution overview: one reCamera Pro handles fall detection and voice call-for-help locally and offline, covering privacy-sensitive areas without a cloud dependency.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc solution ↗</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/fall_detection" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/fall_detection/fall_detection_cover-a73fd501.webp" alt="Fall detection" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Fall Detection</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>On-device pose-based fall alerts over MQTT (reCamera Pro App Center preview path). Assistive alert only — not a certified medical or life-safety system.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc solution ↗</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/edge_security" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/edge_security/edge_security_cover-8ed11923.webp" alt="Edge security intrusion detection" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Edge Security Intrusion Detection</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Person-detection intrusion alerts with a local alert workbench; reCamera Pro (vision-generic) or 2002 (vision-edge) modes, aggregated over a shared MQTT hub.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc solution ↗</p>
    </div>
  </a>
</div>

## Parking & Traffic

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px', margin: '16px 0'}}>
  <a href="https://www.seeed.cc/solutions/reference-designs/parking-entry-exit-counting" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/parking-entry-exit-counting/parking_entry_exit_counting_cover-d0353e52.webp" alt="Parking entry and exit counting" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Parking Entry/Exit Counting</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Count vehicles crossing a line at car-park entrances on the Pro RV1126B NPU — no external host; vehicles inside and free spaces stream to your system.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc solution ↗</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/parking-space-occupancy-detection" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/parking-space-occupancy-detection/parking_space_occupancy_detection_cover-17db5541.webp" alt="Parking space occupancy detection" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Parking Space Occupancy Detection</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Draw a box per bay on a web page; each bay's occupied/free state is reported over MQTT for guidance signs, wayfinding or billing — no per-bay sensors.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem'}}><span style={{display: 'inline-block', padding: '2px 8px', borderRadius: '10px', background: 'var(--ifm-color-warning-contrast-background, #fff8e6)', color: 'var(--ifm-color-warning-contrast-foreground, #8a6d00)', border: '1px solid var(--ifm-color-warning, #e6c200)'}}>On-camera hardware verification pending</span></p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc solution ↗</p>
    </div>
  </a>
</div>

## Retail & Access

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px', margin: '16px 0'}}>
  <a href="https://www.seeed.cc/solutions/smart-retail-store" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/Solution/landpage_asset/smart-retail-store/banner-hero-51dfb299.jpg" alt="Smart retail store solution" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Smart Retail Store</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Solution overview: one reCamera Pro per door for access recognition with GPIO-driven relays, plus in-store footfall and heatmap analytics.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc solution ↗</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/unmanned_store_access" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/unmanned_store_access/unmanned_store_access_cover-940b1181.webp" alt="Unmanned store access control" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Unmanned Store Access</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Face-library door unlock: the Pro drives the relay from its GPIO and syncs signed face-library versions from the server.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem'}}><span style={{display: 'inline-block', padding: '2px 8px', borderRadius: '10px', background: 'var(--ifm-color-danger-contrast-background, #fdecec)', color: 'var(--ifm-color-danger-contrast-foreground, #a12622)', border: '1px solid var(--ifm-color-danger, #e05252)'}}>Preview — not deployable yet</span></p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc solution ↗</p>
    </div>
  </a>
  <a href="/recamera_pro_qr_code_barcode/" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png" alt="QR code and barcode recognition" style={{width: '100%', height: '150px', objectFit: 'contain', display: 'block', background: '#fff'}} />
    <div style={{padding: '12px'}}>
      <strong>QR Code and Barcode Recognition</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Recognize QR codes and barcodes on reCamera Pro, and view live video directly from the device or through a Windows/Linux proxy.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Wiki guide</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/recamera_heatmap_grafana" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/recamera_heatmap_grafana/grafana-dashboard-e374aff6.png" alt="Retail heatmap Grafana dashboard" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Retail Heatmap with Grafana</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>reCamera Pro 4K people counting, dwell states and entry/exit events over MQTT into a Grafana + InfluxDB heatmap dashboard on a computer or reComputer R1100.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>seeed.cc solution ↗</p>
    </div>
  </a>
</div>

## Creative & Interaction

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px', margin: '16px 0'}}>
  <a href="/recamera_pro_imu_tilt_shake_detection/" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_PRO_IMU_Detect/reCamera_PRO-IMU-Detect.gif" alt="Tilt and shake detection demo" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Tilt and Shake Detection</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Use the onboard ICM-42670-P gyroscope to detect device tilt and shake, and play voice warnings through the speaker when triggered.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Wiki guide</p>
    </div>
  </a>
  <a href="/recamera_pro_visual_wake_stt/" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/recamera_pro_visual_wake_stt/gpt_images.png" alt="Visual wake and offline speech recognition" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Visual Wake and Offline Speech Recognition</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Gaze-triggered, fully on-device bilingual streaming speech recognition, with terminal, web and RTSP status views.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Wiki guide</p>
    </div>
  </a>
</div>

## Support

Running into a problem with any of these examples? Collect the device logs and describe the issue (device model, firmware/app version, steps to reproduce), then email **[techsupport@seeed.io](mailto:techsupport@seeed.io)**. For log-collection steps, see [Collect logs for support](/recamera_pro_qa/#collect-logs-for-support).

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
