---
description: "Una colección de ejemplos de aplicación de reCamera Pro: demostraciones de la Wiki en el dispositivo y tarjetas con enlaces a las páginas completas de soluciones en seeed.cc, agrupadas por escenario."
title: Ejemplos de aplicación
keywords:
  - reCamera Pro
  - IA en el borde
  - Ejemplos de aplicación
  - Demostración
  - RV1126B
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_application_examples
sidebar_position: 0
sidebar_label: 'Ejemplos de aplicación'
last_update:
  date: 12/28/2026
  author: Rick
---

# Ejemplos de aplicación

Esta página reúne ejemplos de aplicación de reCamera Pro en un solo lugar, agrupados por escenario:

- **Las guías de la Wiki** enlazan a tutoriales completos alojados en esta Wiki.
- **Las tarjetas de soluciones (↗)** abren la página original de la solución en [seeed.cc](https://www.seeed.cc/solutions) en una pestaña nueva, donde encontrarás el diseño de referencia completo: configuraciones predefinidas, pasos de implementación, lista de materiales y solución de problemas.

Las notas de estado de cada tarjeta reflejan el estado actual de la solución; léelas antes de implementarla.

## Inspección industrial y visual

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px', margin: '16px 0'}}>
  <a href="/es/recamera_pro_aoi_demo/" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_1.jpg" alt="AOI demo 4-station PCB inspection" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Demostración de AOI: inspección de componentes de PCB en 4 estaciones</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Estación AOI de sobremesa: detección de 34 clases de componentes de PCB en el dispositivo, plataforma giratoria accionada por servomotor y anillo LED WS2812B de APROBADO/RECHAZADO. Demuestra el flujo de trabajo con un modelo de propósito general sin ajustar.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Guía de la Wiki</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/industrial-visual-inspection" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/Solution/landpage_asset/industrial-visual-inspection/banner-hero-84435629.jpg" alt="Industrial visual inspection solution" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Inspección visual industrial</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Descripción general de la solución: realiza la inspección de defectos de PCB en una sola reCamera Pro todo en uno, sin necesidad de un PC anfitrión.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Solución de seeed.cc ↗</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/edge_inspection_assembly" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/edge_inspection_assembly/edge_inspection_assembly_cover-59dff491.webp" alt="Assembly completeness inspection" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Inspección de integridad del ensamblaje</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Comprueba que todos los componentes previstos estén presentes en una placa o ensamblaje; los resultados se envían mediante Modbus TCP y MQTT. Opción con reCamera Pro todo en uno o reComputer J3011.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Solución de seeed.cc ↗</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/edge_inspection_surface" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/edge_inspection_surface/edge_inspection_surface_cover-f66bad1c.webp" alt="Surface defect detection" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Detección de defectos superficiales</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Detecta defectos superficiales con la configuración predefinida de reCamera Pro (YOLOX-Tiny INT8 en la NPU RV1126B); resultados mediante Modbus TCP y MQTT opcional.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Solución de seeed.cc ↗</p>
    </div>
  </a>
</div>

## Seguridad y cuidados

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px', margin: '16px 0'}}>
  <a href="https://www.seeed.cc/solutions/elderly-care-monitoring" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/Solution/landpage_asset/elderly-care-monitoring/banner-hero-45636774.jpg" alt="Elderly care monitoring solution" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Supervisión del cuidado de personas mayores</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Descripción general de la solución: una reCamera Pro gestiona la detección de caídas y las peticiones de ayuda por voz de forma local y sin conexión, cubriendo zonas donde la privacidad es importante sin depender de la nube.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Solución de seeed.cc ↗</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/fall_detection" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/fall_detection/fall_detection_cover-a73fd501.webp" alt="Fall detection" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Detección de caídas</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Alertas de caídas basadas en la postura, procesadas en el dispositivo y enviadas mediante MQTT (opción de vista previa de App Center de reCamera Pro). Solo es una alerta de asistencia; no es un sistema médico ni de protección de vidas certificado.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Solución de seeed.cc ↗</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/edge_security" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/edge_security/edge_security_wiki_cover-5656315d.webp" alt="Edge security intrusion detection" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Detección de intrusiones de seguridad en el borde</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Alertas de intrusión mediante detección de personas con un panel local de alertas; modos reCamera Pro (visión genérica) o 2002 (visión en el borde), agregados mediante un concentrador MQTT compartido.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Solución de seeed.cc ↗</p>
    </div>
  </a>
</div>

## Aparcamiento y tráfico

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px', margin: '16px 0'}}>
  <a href="https://www.seeed.cc/solutions/reference-designs/parking-entry-exit-counting" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/parking-entry-exit-counting/parking_entry_exit_counting_cover-d0353e52.webp" alt="Parking entry and exit counting" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Recuento de entradas y salidas de aparcamiento</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Cuenta los vehículos que cruzan una línea en los accesos al aparcamiento mediante la NPU RV1126B de Pro, sin un equipo anfitrión externo; los datos de vehículos en el interior y plazas libres se transmiten a tu sistema.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Solución de seeed.cc ↗</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/parking-space-occupancy-detection" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/parking-space-occupancy-detection/parking_space_occupancy_detection_cover-17db5541.webp" alt="Parking space occupancy detection" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Detección de ocupación de plazas de aparcamiento</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Dibuja un recuadro por plaza en una página web; el estado de ocupada o libre de cada plaza se comunica mediante MQTT para señales de orientación, navegación o facturación, sin sensores individuales por plaza.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem'}}><span style={{display: 'inline-block', padding: '2px 8px', borderRadius: '10px', background: 'var(--ifm-color-warning-contrast-background, #fff8e6)', color: 'var(--ifm-color-warning-contrast-foreground, #8a6d00)', border: '1px solid var(--ifm-color-warning, #e6c200)'}}>Verificación del hardware en la cámara pendiente</span></p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Solución de seeed.cc ↗</p>
    </div>
  </a>
</div>

## Comercio minorista y acceso

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px', margin: '16px 0'}}>
  <a href="https://www.seeed.cc/solutions/smart-retail-store" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/Solution/landpage_asset/smart-retail-store/banner-hero-51dfb299.jpg" alt="Smart retail store solution" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Tienda minorista inteligente</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Descripción general de la solución: una reCamera Pro por puerta para el reconocimiento de acceso con relés controlados por GPIO, además de análisis de afluencia y mapas de calor en la tienda.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Solución de seeed.cc ↗</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/unmanned_store_access" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/unmanned_store_access/unmanned_store_access_cover-940b1181.webp" alt="Unmanned store access control" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Acceso a tiendas sin personal</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Desbloqueo de puertas mediante una biblioteca facial: la Pro controla el relé desde su GPIO y sincroniza las versiones firmadas de la biblioteca facial desde el servidor.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem'}}><span style={{display: 'inline-block', padding: '2px 8px', borderRadius: '10px', background: 'var(--ifm-color-danger-contrast-background, #fdecec)', color: 'var(--ifm-color-danger-contrast-foreground, #a12622)', border: '1px solid var(--ifm-color-danger, #e05252)'}}>Vista previa: aún no se puede implementar</span></p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Solución de seeed.cc ↗</p>
    </div>
  </a>
  <a href="/es/recamera_pro_qr_code_barcode/" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png" alt="QR code and barcode recognition" style={{width: '100%', height: '150px', objectFit: 'contain', display: 'block', background: '#fff'}} />
    <div style={{padding: '12px'}}>
      <strong>Reconocimiento de códigos QR y de barras</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Reconoce códigos QR y de barras con reCamera Pro y visualiza vídeo en directo desde el dispositivo o a través de un proxy de Windows/Linux.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Guía de la wiki</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/recamera_heatmap_grafana" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/recamera_heatmap_grafana/grafana-dashboard-e374aff6.png" alt="Retail heatmap Grafana dashboard" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Mapa de calor para comercios con Grafana</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Recuento de personas en 4K, estados de permanencia y eventos de entrada y salida con reCamera Pro, enviados mediante MQTT a un panel de mapas de calor de Grafana + InfluxDB en un ordenador o reComputer R1100.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Solución de seeed.cc ↗</p>
    </div>
  </a>
</div>

## Creatividad e interacción

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px', margin: '16px 0'}}>
  <a href="/es/recamera_pro_imu_tilt_shake_detection/" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_PRO_IMU_Detect/reCamera_PRO-IMU-Detect.gif" alt="Tilt and shake detection demo" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Detección de inclinación y sacudidas</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Utiliza el giroscopio integrado ICM-42670-P para detectar la inclinación y las sacudidas del dispositivo y reproducir avisos de voz por el altavoz cuando se detecten.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Guía de la wiki</p>
    </div>
  </a>
  <a href="/es/recamera_pro_visual_wake_stt/" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/recamera_pro_visual_wake_stt/gpt_images.png" alt="Visual wake and offline speech recognition" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Activación visual y reconocimiento de voz sin conexión</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Reconocimiento de voz bilingüe en tiempo real, activado por la mirada y ejecutado íntegramente en el dispositivo, con vistas de estado en terminal, web y RTSP.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Guía de la wiki</p>
    </div>
  </a>
</div>

## Soporte

¿Tienes algún problema con estos ejemplos? Recopila los registros del dispositivo y describe el problema (modelo del dispositivo, versión del firmware o de la aplicación y pasos para reproducirlo); después, envía un correo a **[techsupport@seeed.io](mailto:techsupport@seeed.io)**. Para conocer los pasos de recopilación de registros, consulta [Recopilar registros para soporte](/es/recamera_pro_qa/#recopilar-registros-para-soporte).
