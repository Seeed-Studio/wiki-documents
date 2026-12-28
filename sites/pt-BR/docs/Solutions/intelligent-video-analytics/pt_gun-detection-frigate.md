---
description: Adicione detecção local de armas de fogo a câmeras IP RTSP existentes com o Frigate NVR em Jetson (J30 / J40 / J50), Hailo-8 (reComputer R2000 / R21), RK3588 ou RK3576 — seleção de hardware, requisitos de codec RTSP, interfaces e desempenho medido.
title: 'Detecção de armas com IA na borda e Frigate NVR: seleção, interfaces e dados medidos'
sidebar_label: Detecção de armas com IA na borda (Frigate)
keywords:
  - detecção de armas
  - detecção de armas de fogo
  - Frigate NVR
  - IA na borda
  - RTSP
  - Uniview RTSP
  - MQTT
  - reComputer
  - Jetson Orin Nano
  - Jetson Orin NX
  - AGX Orin
  - Hailo-8
  - RK3588
  - RK3576
image: https://files.seeedstudio.com/ReferenceDesign/landpage_asset/gun_detection_frigate/gun_detection_frigate_cover-7ecde134.webp
slug: /solutions/gun-detection-frigate
aliases:
  - /solutions/gun_detection_frigate
sidebar_position: 4
last_update:
  date: 12/23/2026
  author: seeed-solutions-hub
createdAt: '2026-12-23'
updatedAt: '2026-12-23'
url: https://wiki.seeedstudio.com/pt-br/solutions/gun-detection-frigate/
generated_from: sensecraft-solutions@gun_detection_frigate
---

:::caution[Antes de confiar nesta solução]
Apenas para alertas auxiliares. Não é um produto certificado de segurança ou triagem de armas e não substitui profissionais de segurança. A detecção depende do tamanho da arma de fogo, da visibilidade, da iluminação e do ângulo da câmera; valide com imagens das suas próprias câmeras antes de conectar os alertas a um fluxo de resposta.
:::

## O que esta solução faz

Conecte câmeras IP RTSP existentes a um único host de IA na borda executando o Frigate NVR. O host analisa os quadros recebidos localmente, sinaliza detecções com caixas delimitadoras e pontuações de confiança, salva um clipe do evento e uma captura de imagem para cada detecção e publica alertas via MQTT. Todo o processamento e a gravação de vídeo permanecem no host local dentro da sua rede.

A implantação inclui dois fluxos de demonstração integrados em reprodução contínua (incluindo `handgun.mp4`), para que você possa verificar a detecção, a reprodução de eventos e os alertas MQTT no navegador antes de conectar câmeras ao vivo.

Por padrão, a configuração fornecida rastreia **apenas a classe `gun`** (limite padrão de `0.3` no Jetson e `0.25` no Hailo). O modelo Hailo YOLO11s também produz `person`, que pode ser habilitado em `config/config.yml` junto com objetos rastreados personalizados, se necessário.

- Implementação de código aberto: [github.com/Seeed-Studio/frigate-on-jetson](https://github.com/Seeed-Studio/frigate-on-jetson)
- Seleção de hardware e implantação: [página do projeto de referência](https://www.seeed.cc/solutions/reference-designs/gun_detection_frigate)

<div class="info-section">
    <ul class="info-list">
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
            </div>
            <div class="info-content">
                <h3>Inferência e gravação locais</h3>
                <p>A detecção, a captura de imagens, o armazenamento de clipes e o serviço de broker MQTT são executados no host local. Nenhum vídeo das câmeras sai da sua LAN.</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div class="info-content">
                <h3>Vídeo de demonstração integrado e pronto para uso</h3>
                <p>Inclui fluxos de vídeo de demonstração em reprodução contínua para que os operadores possam testar o painel, as sobreposições de detecção e os eventos MQTT antes de conectar as câmeras.</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" /></svg>
            </div>
            <div class="info-content">
                <h3>RTSP padrão, MQTT e retransmissão</h3>
                <p>Recebe fluxos de câmeras RTSP Hikvision, Dahua, Uniview e ONVIF existentes, publica alertas MQTT e retransmite os fluxos via RTSP na porta 8554.</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15.91 11.672a.375.375 0 010 .656l-5.603 3.113a.375.375 0 01-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112z" /></svg>
            </div>
            <div class="info-content">
                <h3>Suporte a hardware multiplataforma</h3>
                <p>Funciona em Jetson Orin (J30 / J40 / J50), Hailo-8 (reComputer R2000 / R21), RK3588 e RK3576 com modelos abertos do Compose.</p>
            </div>
        </li>
    </ul>
</div>

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/gun_detection_frigate/frigate-live-machinegun-6128286f.png" alt="Frigate live view showing gun detection bounding box and alert border" />
</div>

*Captura de demonstração: reprodução do fluxo de vídeo de demonstração incluído na visualização ao vivo do Frigate.*

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/gun_detection_frigate/frigate-explore-2demos-ccdfd312.png" alt="Frigate Explore grid with saved snapshots and confidence scores" />
</div>

*Captura de demonstração: imagens de eventos salvas e indicadores de confiança dos fluxos de demonstração incluídos.*

## Hardware necessário

### A câmera

Qualquer câmera IP que disponibilize um fluxo RTSP padrão funciona (Hikvision, Dahua, Uniview e ONVIF genérica). Use um fluxo secundário de baixa resolução (por exemplo, 720p) para detecção e o fluxo principal para gravação, mantendo previsível a carga do host.

:::caution[Câmeras Uniview: desative Ultra 265 / H.265 e use H.264]
As câmeras IP Uniview frequentemente habilitam **Ultra 265 / H.265** por padrão. Altere o codec do fluxo desejado para **H.264** na interface web da câmera antes da implantação (especialmente importante para uma decodificação confiável e para a decodificação por CPU no Hailo) e teste primeiro a URL RTSP no VLC.

URLs RTSP comuns da Uniview:
- Câmera direta: `rtsp://<user>:<pass>@<ip>:554/media/video1` (fluxo principal) / `rtsp://<user>:<pass>@<ip>:554/media/video2` (fluxo secundário)
- NVR Uniview: `rtsp://<user>:<pass>@<nvr-ip>:554/unicast/c<ch>/s0/live` (fluxo principal) / `rtsp://<user>:<pass>@<nvr-ip>:554/unicast/c<ch>/s1/live` (fluxo secundário)
:::

### O host

Um dispositivo de borda executa o Frigate NVR, o modelo de detecção de armas de fogo e o broker MQTT local.

| | Host | Acelerador | Decodificação de vídeo | Modelo (rastreado por padrão: `gun`) | Espaço livre em disco | Quando escolher |
|---|---|---|---|---|---|---|
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-114110311-recomputer-super-j3010-nano-8g.jpg" alt="reComputer Super J3011" width="110" /> | [reComputer J30 Série (J3011)](https://www.seeedstudio.com/reComputer-Super-J3011-p-6444.html)<br/>Jetson Orin Nano 8GB | GPU Jetson (TensorRT) | Decodificação por hardware NVDEC | YOLOv4-tiny (`yolov4-tiny-288_gun_v3.trt`) | **≥ 15 GB** | Dispositivo com GPU de entrada; inferência TensorRT de 7,0 ms |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-114110311-recomputer-super-j3010_1.jpg" alt="reComputer Super J4012" width="110" /> | [reComputer J40 / J50 Série](https://www.seeedstudio.com/reComputer-Super-J4012-p-6443.html)<br/>Orin NX / AGX Orin | GPU Jetson (TensorRT) | Decodificação por hardware NVDEC | YOLOv4-tiny (`yolov4-tiny-288_gun_v3.trt`) | **≥ 15 GB** | Mais fluxos ou capacidade adicional para outras cargas de trabalho |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/i/m/image-_r235.jpeg" alt="reComputer AI Industrial R2135-12" width="110" /> | [reComputer AI Industrial R21 / R2000 + Hailo-8](https://www.seeedstudio.com/reComputer-AI-Industrial-R2135-12-p-6432.html)<br/>Dispositivo industrial sem ventoinha | NPU Hailo-8 (HailoRT 4.21.0) | Decodificação por software na CPU | YOLO11s (`yolov11s.hef`, também produz `person`) | ≥ 4 GB | Dispositivo industrial compacto para 1–2 fluxos secundários |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/3/5/3588_26__1.png" alt="reComputer RK3588" width="110" /> | [reComputer RK3588 Série](https://www.seeedstudio.com/reComputer-RK3588-30-p-6817.html)<br/>NPU Rockchip | NPU Rockchip (RKNN) | Decodificação por hardware MPP | Modelo RKNN de detecção de armas | ≥ 6 GB | Locais padronizados em Rockchip ARM64 |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/3/5/3576_gif_26__3_1.gif" alt="reComputer RK3576" width="110" /> | [reComputer RK3576 Série](https://www.seeedstudio.com/reComputer-RK3576-30-p-6815.html)<br/>NPU Rockchip | NPU Rockchip (RKNN) | Decodificação por hardware MPP | Modelo RKNN de detecção de armas | ≥ 6 GB | Implantações Rockchip com restrições de custo |

Pré-requisitos específicos de cada plataforma:

- **Jetson (J30 / J40 / J50)**: Requer JetPack 6 / L4T R36, Docker com NVIDIA Container Toolkit e **pelo menos 15 GB de espaço livre em disco** (somente a imagem `frigate:0.16.0-beta4-tensorrt-jp6` descompactada usa 12,7 GB). Na primeira inicialização, o contêiner compila o mecanismo TensorRT (`yolov4-tiny-288_gun_v3.trt`, 12 MiB) no dispositivo — aguarde **4–10 minutos** sem interromper a inicialização.
- **Hailo-8 (reComputer R2000 / R21)**: Requer HailoRT **4.21.0** compatível com o driver do kernel e acesso exclusivo a `/dev/hailo0`. Como a reComputer R2000 / R21 Série não possui decodificador H.264 por hardware, a decodificação de vídeo é executada na CPU; limite a 1–2 fluxos em 720p / fluxo secundário.
- **RK3588 / RK3576**: Requer uma imagem de sistema operacional do fornecedor ou de fábrica com `librknnrt.so` (2.3.2), `rknn_toolkit_lite2` e `gstreamer1.0-rockchip1` / `/dev/mpp_service` pré-instalados (imagens genéricas do Armbian sem esses componentes não executarão o pipeline RKNN/MPP).

## Como implantar no local

Instale câmeras em entradas, corredores ou pontos de passagem obrigatória em saguões, com boa iluminação e visão desobstruída. Coloque as câmeras e o host de borda na mesma LAN Gigabit cabeada e verifique se as portas `5000`, `1883` e `8554` estão livres no host.

O formulário de implantação configura até duas câmeras RTSP ao vivo junto com os fluxos de demonstração incluídos; câmeras adicionais podem ser adicionadas posteriormente em `config/config.yml`, seguido de `docker compose restart`.

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeed.cc/solutions/reference-designs/gun_detection_frigate" target="_blank">
        <strong>Veja a seleção completa e as etapas de implantação na página do projeto de referência</strong>
    </a>
</div>

1. Verifique a URL RTSP de cada câmera no VLC (e confirme o codec H.264 nos dispositivos Uniview).
2. Execute o pacote de implantação da plataforma disponível na página do projeto de referência para baixar a imagem do Frigate, obter os pesos do modelo e o vídeo de demonstração e iniciar a pilha.
3. No Jetson, aguarde de 4 a 10 minutos na primeira inicialização enquanto o mecanismo `.trt` do TensorRT é compilado automaticamente.
4. Abra `http://<host>:5000` para verificar o painel ao vivo e as detecções de demonstração e, em seguida, mude para as transmissões RTSP ao vivo das suas câmeras.

> Procurando um fluxo de trabalho personalizado com Node-RED e revisão opcional de alertas por LLM integrado ao Frigate? Consulte o tutorial complementar [Solução de detecção de armas de fogo por IA para alertas em tempo real na borda](https://wiki.seeedstudio.com/pt-br/solutions/frigate-on-jetson-nodered-gun-alerts/).

## Interfaces disponibilizadas

Três opções de integração:

- **Painel do operador (`HTTP 5000`)**: Grade de câmeras ao vivo, visualização panorâmica, histórico de eventos com capturas de imagem com caixas delimitadoras e reprodução de clipes MP4, além de estatísticas de integridade do sistema (`/api/version`, `/api/stats`).
- **Alertas de alarme / VMS / automação (`MQTT 1883`)**: O Frigate publica mensagens de eventos JSON estruturadas em `frigate/events` (tipo `new` / `update` / `end`) sempre que um objeto rastreado (`gun` por padrão) ultrapassa o limite de confiança configurado.
- **Retransmissão para NVR / painel de vídeo (`RTSP 8554`)**: Redistribui as transmissões recebidas por meio do go2rtc para que reprodutores ou monitores VMS conectados não abram conexões redundantes com a câmera.

| Porta | Protocolo | Finalidade |
|---|---|---|
| `5000` | HTTP | Interface web do Frigate, reprodução de eventos, `/api/version`, `/api/stats`, `/api/events` |
| `1883` | MQTT | Broker Mosquitto local que publica eventos de detecção do Frigate (`frigate/events`) |
| `8554` | RTSP | Retransmissão de câmeras para NVRs e reprodutores externos |

Exemplos de campos da carga útil de `frigate/events` usados por sistemas de alarme conectados: `after.camera`, `after.label` (`"gun"`), `after.top_score`, `after.box`, `after.has_clip`, `after.has_snapshot` e `after.start_time`.

## Desempenho e dados medidos

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/Seeed-Studio/frigate-on-jetson" target="_blank">
        <strong>Veja o código-fonte e os scripts do modelo no GitHub</strong>
    </a>
</div>

### Taxa de processamento de detecção em uma única transmissão

| Host de detecção | Ambiente de execução / Imagem | Modelo | Velocidade de inferência | FPS da câmera / processamento | FPS ignorados | FPS de detecção | Observações |
|---|---|---|---:|---:|---:|---:|---|
| reComputer J30 Série (Orin Nano 8GB) | TensorRT (`frigate:0.16.0-beta4-tensorrt-jp6`) | `yolov4-tiny-288_gun_v3.trt` | **7,0 ms** (medido) | 5,1 / 5,0 fps (medido) | 0,0 fps (medido) | 24,3 fps (medido) | Compilação TRT na primeira inicialização medida em 3 min 35 s; imagem descompactada de 12,7 GB |
| reComputer R2000 / R21 Série (Hailo-8) | HailoRT 4.21.0 (`frigate:0.16.0-standard-arm64`) | `yolov11s.hef` | **25,18 ms** (medido) | 5,1 / 5,1 fps (medido) | 0,0 fps (medido) | 5,2 fps (medido) | Decodificação H.264 por software na CPU; contêiner pronto em aproximadamente 20 s |

Condições: medição realizada por meio de `/api/stats` do Frigate com a transmissão de demonstração `handgun.mp4` incluída, a uma taxa de detecção de 5 fps; o Jetson J30 executou JetPack 6.2 / L4T R36.4.3 com decodificação por hardware NVDEC, e o Hailo-8 executou HailoRT 4.21.0 com decodificação H.264 por software na CPU.

Para reproduzir: [Seeed-Studio/frigate-on-jetson](https://github.com/Seeed-Studio/frigate-on-jetson) com o arquivo `handgun.mp4` incluído e `/api/stats`.

### Principais parâmetros que afetam a implantação

A configuração fica em `config/config.yml` no host (reinicie com `docker compose restart` após a edição):

- `objects.track`: o padrão é `["gun"]`. Adicione `"person"` à configuração predefinida Hailo YOLO11s se também quiser rastrear pessoas.
- `objects.filters.gun.min_score` / `threshold`: os padrões são `0.3` (Jetson) e `0.25` (Hailo). Aumente para reduzir alarmes falsos causados por ferramentas ou guarda-chuvas; diminua somente após verificar a iluminação da cena.
- `record.retain.days` e `snapshots.retain.days`: os padrões são 3 dias para gravações e 14 dias para capturas de imagem; dimensione o armazenamento local de acordo ao adicionar câmeras.

### Degradação conhecida

- Armas de fogo pequenas, parcialmente encobertas ou desfocadas pelo movimento em imagens de grande angular ou com pouca luz reduzem drasticamente a confiança da detecção; posicione as câmeras para cobrir entradas e pontos de passagem obrigatória, em vez de estacionamentos amplos.
- Em hosts Hailo-8 (reComputer R2000 / R21), a decodificação H.264 é executada na CPU; adicionar transmissões de alta resolução (transmissões principais de 1080p ou mais) aumenta a carga da CPU e pode causar perda de quadros. Sempre forneça transmissões secundárias à função `detect`.

## Fontes de dados e recursos

- O Frigate NVR é licenciado sob a **Licença MIT** ([blakeblackshear/frigate](https://github.com/blakeblackshear/frigate)).
- Arquivos Compose de referência e scripts de compilação do modelo: [Seeed-Studio/frigate-on-jetson](https://github.com/Seeed-Studio/frigate-on-jetson).
- Os pesos de detecção têm suas próprias licenças: a configuração predefinida Hailo usa um modelo baseado em YOLO11s (os modelos Ultralytics YOLO são licenciados sob **AGPL-3.0**, salvo quando possuem licença comercial). Confirme os termos de licença do modelo antes da redistribuição comercial.
- As capturas de tela acima foram obtidas das transmissões de vídeo de demonstração em repetição incluídas no Frigate.
