---
description: Uma coleção de exemplos de aplicação da reCamera Pro - demonstrações da Wiki executadas no dispositivo e cartões com links para as páginas completas das soluções em seeed.cc, agrupados por cenário.
title: Exemplos de aplicação
keywords:
  - reCamera Pro
  - IA na borda
  - Exemplos de aplicação
  - Demonstração
  - RV1126B
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_application_examples
sidebar_position: 0
sidebar_label: 'Exemplos de aplicação'
last_update:
  date: 12/28/2026
  author: Rick
---

# Exemplos de aplicação

Esta página reúne exemplos de aplicação da reCamera Pro em um só lugar, agrupados por cenário:

- **Guias da Wiki** contêm links para tutoriais completos hospedados nesta Wiki.
- **Cartões de soluções (↗)** abrem a página original da solução em [seeed.cc](https://www.seeed.cc/solutions) em uma nova aba, onde você encontrará o projeto de referência completo: configurações predefinidas, etapas de implantação, lista de materiais e solução de problemas.

As notas de status em cada cartão refletem o estado atual da solução — leia-as antes da implantação.

## Inspeção industrial e visual

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px', margin: '16px 0'}}>
  <a href="/pt-br/recamera_pro_aoi_demo/" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_1.jpg" alt="AOI demo 4-station PCB inspection" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Demonstração de AOI: inspeção de componentes de PCB em 4 estações</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Estação de AOI de bancada: detecção de componentes de PCB em 34 classes no dispositivo, plataforma giratória acionada por servo e anel de LEDs WS2812B para aprovação/reprovação. Demonstra o fluxo de trabalho com um modelo de uso geral sem ajustes específicos.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Guia da Wiki</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/industrial-visual-inspection" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/Solution/landpage_asset/industrial-visual-inspection/banner-hero-84435629.jpg" alt="Industrial visual inspection solution" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Inspeção visual industrial</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Visão geral da solução: execute a inspeção de defeitos em PCBs em uma única reCamera Pro integrada — sem necessidade de um PC host.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Solução seeed.cc ↗</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/edge_inspection_assembly" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/edge_inspection_assembly/edge_inspection_assembly_cover-59dff491.webp" alt="Assembly completeness inspection" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Inspeção de integridade da montagem</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Verifique se todos os componentes esperados estão presentes em uma placa ou conjunto; os resultados são enviados por Modbus TCP e MQTT. Opção com reCamera Pro integrada ou reComputer J3011.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Solução seeed.cc ↗</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/edge_inspection_surface" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/edge_inspection_surface/edge_inspection_surface_cover-f66bad1c.webp" alt="Surface defect detection" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Detecção de defeitos de superfície</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Detecte defeitos de superfície com a configuração predefinida da reCamera Pro (YOLOX-Tiny INT8 na NPU RV1126B); resultados via Modbus TCP e, opcionalmente, MQTT.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Solução seeed.cc ↗</p>
    </div>
  </a>
</div>

## Segurança e cuidados

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px', margin: '16px 0'}}>
  <a href="https://www.seeed.cc/solutions/elderly-care-monitoring" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/Solution/landpage_asset/elderly-care-monitoring/banner-hero-45636774.jpg" alt="Elderly care monitoring solution" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Monitoramento de cuidados com idosos</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Visão geral da solução: uma reCamera Pro realiza a detecção de quedas e de pedidos de ajuda por voz localmente e sem conexão, cobrindo áreas sensíveis à privacidade sem depender da nuvem.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Solução seeed.cc ↗</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/fall_detection" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/fall_detection/fall_detection_cover-a73fd501.webp" alt="Fall detection" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Detecção de quedas</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Alertas de queda baseados em postura, processados no dispositivo e enviados por MQTT (opção em prévia no App Center da reCamera Pro). Apenas alerta assistivo — não é um sistema certificado para uso médico ou proteção à vida.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Solução seeed.cc ↗</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/edge_security" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/edge_security/edge_security_wiki_cover-5656315d.webp" alt="Edge security intrusion detection" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Detecção de intrusão com segurança na borda</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Alertas de intrusão por detecção de pessoas com um painel local de alertas; modos reCamera Pro (visão genérica) ou 2002 (visão na borda), agregados por um hub MQTT compartilhado.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Solução seeed.cc ↗</p>
    </div>
  </a>
</div>

## Estacionamento e trânsito

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px', margin: '16px 0'}}>
  <a href="https://www.seeed.cc/solutions/reference-designs/parking-entry-exit-counting" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/parking-entry-exit-counting/parking_entry_exit_counting_cover-d0353e52.webp" alt="Parking entry and exit counting" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Contagem de entradas e saídas de estacionamento</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Conte os veículos que cruzam uma linha nas entradas de estacionamentos usando a NPU RV1126B da Pro — sem host externo; os dados de veículos no interior e vagas livres são transmitidos ao seu sistema.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Solução seeed.cc ↗</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/parking-space-occupancy-detection" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/parking-space-occupancy-detection/parking_space_occupancy_detection_cover-17db5541.webp" alt="Parking space occupancy detection" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Detecção de ocupação de vagas de estacionamento</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Desenhe uma caixa para cada vaga em uma página da web; o estado ocupado/livre de cada vaga é informado por MQTT para painéis de orientação, direcionamento ou cobrança — sem sensores individuais por vaga.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem'}}><span style={{display: 'inline-block', padding: '2px 8px', borderRadius: '10px', background: 'var(--ifm-color-warning-contrast-background, #fff8e6)', color: 'var(--ifm-color-warning-contrast-foreground, #8a6d00)', border: '1px solid var(--ifm-color-warning, #e6c200)'}}>Verificação no hardware da câmera pendente</span></p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Solução seeed.cc ↗</p>
    </div>
  </a>
</div>

## Varejo e acesso

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px', margin: '16px 0'}}>
  <a href="https://www.seeed.cc/solutions/smart-retail-store" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/Solution/landpage_asset/smart-retail-store/banner-hero-51dfb299.jpg" alt="Smart retail store solution" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Loja de varejo inteligente</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Visão geral da solução: uma reCamera Pro por porta para reconhecimento de acesso com relés acionados por GPIO, além de análise do fluxo de pessoas e mapas de calor na loja.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Solução seeed.cc ↗</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/unmanned_store_access" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/unmanned_store_access/unmanned_store_access_cover-940b1181.webp" alt="Unmanned store access control" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Acesso a lojas sem atendentes</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Desbloqueio de portas por biblioteca facial: a Pro aciona o relé por sua GPIO e sincroniza versões assinadas da biblioteca facial a partir do servidor.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem'}}><span style={{display: 'inline-block', padding: '2px 8px', borderRadius: '10px', background: 'var(--ifm-color-danger-contrast-background, #fdecec)', color: 'var(--ifm-color-danger-contrast-foreground, #a12622)', border: '1px solid var(--ifm-color-danger, #e05252)'}}>Prévia — ainda não disponível para implantação</span></p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Solução seeed.cc ↗</p>
    </div>
  </a>
  <a href="/pt-br/recamera_pro_qr_code_barcode/" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png" alt="QR code and barcode recognition" style={{width: '100%', height: '150px', objectFit: 'contain', display: 'block', background: '#fff'}} />
    <div style={{padding: '12px'}}>
      <strong>Reconhecimento de códigos QR e códigos de barras</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Reconheça códigos QR e códigos de barras na reCamera Pro e visualize vídeo ao vivo diretamente do dispositivo ou por meio de um proxy Windows/Linux.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Guia da Wiki</p>
    </div>
  </a>
  <a href="https://www.seeed.cc/solutions/reference-designs/recamera_heatmap_grafana" target="_blank" rel="noopener noreferrer" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/recamera_heatmap_grafana/grafana-dashboard-e374aff6.png" alt="Retail heatmap Grafana dashboard" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Mapa de calor para varejo com Grafana</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Contagem de pessoas em 4K, estados de permanência e eventos de entrada e saída da reCamera Pro enviados via MQTT para um painel de mapa de calor Grafana + InfluxDB em um computador ou reComputer R1100.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Solução seeed.cc ↗</p>
    </div>
  </a>
</div>

## Criatividade e interação

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px', margin: '16px 0'}}>
  <a href="/pt-br/recamera_pro_imu_tilt_shake_detection/" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_PRO_IMU_Detect/reCamera_PRO-IMU-Detect.gif" alt="Tilt and shake detection demo" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Detecção de inclinação e agitação</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Use o giroscópio integrado ICM-42670-P para detectar a inclinação e a agitação do dispositivo e reproduzir avisos de voz pelo alto-falante quando acionado.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Guia da Wiki</p>
    </div>
  </a>
  <a href="/pt-br/recamera_pro_visual_wake_stt/" style={{display: 'block', border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', overflow: 'hidden', textDecoration: 'none', color: 'inherit'}}>
    <img src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/recamera_pro_visual_wake_stt/gpt_images.png" alt="Visual wake and offline speech recognition" style={{width: '100%', height: '150px', objectFit: 'cover', display: 'block'}} />
    <div style={{padding: '12px'}}>
      <strong>Ativação visual e reconhecimento de fala offline</strong>
      <p style={{margin: '6px 0 0', fontSize: '0.9rem'}}>Reconhecimento de fala bilíngue em tempo real, acionado pelo olhar e executado inteiramente no dispositivo, com visualizações de status no terminal, na web e via RTSP.</p>
      <p style={{margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>Guia da Wiki</p>
    </div>
  </a>
</div>

## Suporte

Encontrou algum problema com algum desses exemplos? Colete os logs do dispositivo e descreva o problema (modelo do dispositivo, versão do firmware/aplicativo, etapas para reproduzir) e envie um e-mail para **[techsupport@seeed.io](mailto:techsupport@seeed.io)**. Para saber como coletar os logs, consulte [Coletar logs para suporte](/pt-br/recamera_pro_qa/#coletar-logs-para-suporte).
