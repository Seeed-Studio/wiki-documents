---
description: Adicione detecção de fogo e fumaça em tempo real a câmeras IP RTSP existentes no reComputer RK3576, RK3588, Jetson Orin (J40 / J30) ou diretamente na reCamera Pro / reCamera 2002 — seleção de hardware, filtragem temporal, interfaces MQTT, etapas de implantação e desempenho medido.
title: 'Detecção de fogo e fumaça com IA na borda: seleção, interfaces, implantação e dados medidos'
sidebar_label: Detecção de fogo e fumaça com IA na borda
keywords:
  - detecção de fogo
  - detecção de fumaça
  - IA na borda
  - RTSP
  - MQTT
  - YOLO11
  - filtragem temporal
  - reComputer
  - RK3576
  - RK3588
  - Jetson Orin NX
  - Jetson Orin Nano
  - reCamera Pro
  - reCamera 2002
image: https://files.seeedstudio.com/ReferenceDesign/landpage_asset/fire_smoke_detection/fire_smoke_detection_cover-01de30ce.webp
slug: /solutions/fire-smoke-detection
sidebar_position: 5
last_update:
  date: 12/24/2026
  author: seeed-solutions-hub
createdAt: '2026-12-24'
updatedAt: '2026-12-24'
url: https://wiki.seeedstudio.com/pt-br/solutions/fire-smoke-detection/
generated_from: sensecraft-solutions@fire_smoke_detection
---

:::caution[Antes de confiar nesta solução — Limites de alerta auxiliar não certificado]
**Apenas alerta visual auxiliar.** Este projeto de referência **não** é um dispositivo de segurança de vida nem um sistema de alarme de incêndio certificado e **não substitui** detectores físicos de fumaça/calor certificados pelas normas UL, EN ou GB, painéis de sprinklers ou infraestrutura obrigatória de proteção contra incêndio.

A detecção visual de fogo e fumaça está sujeita tanto a **detecções não realizadas (falsos negativos)** quanto a **alarmes falsos (falsos positivos)**, dependendo do tamanho das chamas ou da fumaça, da distância da câmera, de obstruções, da iluminação, da dispersão pelo vento, de vapor ou neblina, ou de ofuscamento intenso por contraluz ou faróis. Mantenha sempre alarmes físicos de incêndio certificados em funcionamento e valide os limites (`conf_threshold`, `min_hits`, `window_size`) com gravações das suas próprias câmeras antes de conectar alertas MQTT a qualquer fluxo operacional de notificações.
:::

## O que esta solução faz

Conecte câmeras IP RTSP existentes a um dispositivo de IA na borda (ou implante diretamente em uma câmera de IA reCamera independente) para detectar **`smoke`** e **`fire`** em estágio inicial localmente na sua LAN. Os quadros recebidos passam por um detector YOLO11n e por um filtro temporal de janela deslizante (`min_hits=5` quadros positivos em `window_size=8` quadros, com tempo de retenção `cooldown_s=5.0`) para suprimir falsos positivos causados por ofuscamento noturno em um único quadro. Em seguida, o sistema emite alertas JSON estruturados `fire_smoke.alert/1` via MQTT e exibe um monitor web SenseCraft bilíngue (`zh`/`en`) na porta HTTP `8082`.

Há duas opções de implantação compatíveis com a versão `0.1.0-ippfix` do contêiner (e os ambientes de execução de câmera `vision-generic` `0.1.1` / `vision-edge` `0.1.0`):

- **Câmera IP + dispositivo de IA na borda (`ip_camera_box`)**: Executa Docker Compose (`fire-smoke-vision` + `eclipse-mosquitto:2.0` local) no `reComputer RK3576`, `reComputer RK3588`, `reComputer J40` (Jetson Orin NX) ou `reComputer J30` (Jetson Orin Nano 8GB).
  - **Vídeo de demonstração integrado como alternativa**: Deixar `RTSP_URL` vazio durante a implantação reproduz automaticamente os vídeos de demonstração incluídos em loop (`fire_smoke_alert.mp4` e `normal_scene.mp4`), permitindo verificar as sobreposições, a filtragem temporal e os alertas MQTT antes de conectar câmeras ao vivo.
  - **Modo RTSP ao vivo**: Informar o `RTSP_URL` da câmera no formulário de implantação — ou atualizá-lo durante a execução pelo monitor web (`POST /api/rtsp`, salvo em `./data/rtsp_source.json` entre reinicializações do contêiner por meio de `./data:/app/data`) — muda o fluxo para o monitoramento ao vivo da câmera.
- **Câmera inteligente com IA (`ai_camera`)**: Executa a detecção de fogo e fumaça em INT8 e `temporal_debounce` diretamente na **reCamera Pro** (NPU RV1126B via `vision-generic` `0.1.1`) ou na **reCamera 2002** (TPU SG2002 via `vision-edge` `0.1.0`), sem um dispositivo de computação externo, publicando o mesmo esquema MQTT `fire_smoke.alert/1`.

- Seleção de hardware e implantação com um clique: [Página do projeto de referência](https://www.seeed.cc/solutions/reference-designs/fire_smoke_detection)

<div class="info-section">
    <ul class="info-list">
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
            </div>
            <div class="info-content">
                <h3>Inferência RTSP local</h3>
                <p>Conecta-se diretamente a câmeras RTSP existentes em áreas externas, pátios, armazéns e garagens, sem enviar vídeos para a nuvem.</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div class="info-content">
                <h3>Supressão de ofuscamento noturno</h3>
                <p>Treinado com D-Fire e exemplos negativos difíceis, com filtragem temporal por janela deslizante (por padrão, 5 detecções em 8 quadros) para suprimir falsos positivos causados por postes de iluminação e faróis.</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" /></svg>
            </div>
            <div class="info-content">
                <h3>Contrato unificado de alertas MQTT</h3>
                <p>Publica cargas JSON <code>fire_smoke.alert/1</code> em lotes a 1 Hz, com estado de alarme filtrado temporalmente e coordenadas percentuais normalizadas em todas as plataformas compatíveis.</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15.91 11.672a.375.375 0 010 .656l-5.603 3.113a.375.375 0 01-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112z" /></svg>
            </div>
            <div class="info-content">
                <h3>Monitor web bilíngue &amp; demonstração integrada</h3>
                <p>Inclui um monitor web SenseCraft ao vivo (<code>zh</code>/<code>en</code>) com 4 cartões de indicadores, tabela de detecções normalizadas e reprodução de demonstração integrada quando <code>RTSP_URL</code> está vazio.</p>
            </div>
        </li>
    </ul>
</div>

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/fire_smoke_detection/architecture-en-1720952b.png" alt="Fire and smoke edge vision detection system architecture" />
</div>

*Arquitetura do sistema: câmeras IP RTSP existentes transmitem pela LAN para um host de IA na borda que disponibiliza o monitor web SenseCraft (`HTTP 8082`) e publica alertas `fire_smoke.alert/1` (`MQTT 1883`).*

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/Solution/landpage_asset/fire-smoke-detection/panel-dashboard-alert-en-41163e5c.png" alt="SenseCraft Web Monitor showing active fire and smoke detection bounding boxes and normalized coordinates" />
</div>

*Monitor web ao vivo (inglês): detecção ativa de fogo (`0.89`) e fumaça (`0.79`) em imagens noturnas de circuito fechado de TV, com indicador de alarme filtrado temporalmente e coordenadas normalizadas das caixas delimitadoras.*

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/Solution/landpage_asset/fire-smoke-detection/panel-dashboard-normal-en-8eeed970.png" alt="SenseCraft Web Monitor showing normal night streetlamp glare scene with zero false alarms" />
</div>

*Monitor web ao vivo: cena noturna com ofuscamento de poste de iluminação mantendo o status normal, sem falsos positivos.*

## Hardware necessário

### Opção A: Câmera IP + dispositivo de IA na borda (`ip_camera_box`)

#### A câmera

Qualquer câmera IP fixa que disponibilize um fluxo RTSP padrão é compatível (Hikvision, Dahua, Uniview e modelos ONVIF genéricos). Use um suporte de montagem estável e codificação de fluxo H.264 para obter a maior compatibilidade com OpenCV/FFmpeg.

:::caution[Dicas para o fluxo da câmera]
- Se sua câmera (por exemplo, Uniview) usar **Ultra 265 / H.265** por padrão, altere o fluxo desejado para **H.264** na interface web da câmera para garantir uma decodificação confiável em diferentes plataformas.
- Teste a URL exata `rtsp://<user>:<pass>@<ip>:554/...` no VLC a partir da mesma LAN antes da implantação.
- Evite apontar as câmeras diretamente para faróis de veículos sem proteção ou para o brilho intenso do pôr do sol; ajuste `conf_threshold` e `min_hits` se o ofuscamento persistir.
:::

#### O host de borda

| | Host | Acelerador &amp; ambiente de execução | Modelo &amp; precisão | Imagem (`0.1.0-ippfix`) | Espaço livre em disco | Status de verificação |
|---|---|---|---|---|---|---|
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/3/5/3576_gif_26__3_1.gif" alt="reComputer RK3576" width="110" /> | [reComputer RK3576 Série](https://www.seeedstudio.com/reComputer-RK3576-30-p-6815.html)<br />NPU Rockchip (6 TOPS) | RKNN Lite (montagem vinculada de `librknnrt.so` `2.3.2` do host) | `fire_smoke_yolo11n.rk3576.rknn`<br />FP16, 640×640 | `fire-smoke-vision-rk:0.1.0-ippfix` | ≥ 4 GB | Verificado de ponta a ponta no hardware (`0.1.0-ippfix`) |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/3/5/3588_26__1.png" alt="reComputer RK3588" width="110" /> | [reComputer RK3588 Série](https://www.seeedstudio.com/reComputer-RK3588-30-p-6817.html)<br />NPU Rockchip | RKNN Lite (montagem vinculada de `librknnrt.so` `2.3.2` do host) | `fire_smoke_yolo11n.rk3588.rknn`<br />FP16, 640×640 | `fire-smoke-vision-rk:0.1.0-ippfix` | ≥ 4 GB | Paridade em um único quadro verificada no hardware |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-114110311-recomputer-super-j3010_1.jpg" alt="reComputer J40 Series" width="110" /> | [reComputer J40 Série](https://www.seeedstudio.com/reComputer-Super-J4012-p-6443.html)<br />Jetson Orin NX (8GB / 16GB) | TensorRT 10.3 + `libcudart` do host (JetPack 6.x) | `fire_smoke_yolo11n.onnx` → `.engine` FP16 no dispositivo (640×640) | `fire-smoke-vision-jetson:0.1.0-ippfix` | ≥ 8 GB | Verificado de ponta a ponta no hardware (`0.1.0-ippfix`) |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-114110311-recomputer-super-j3010-nano-8g.jpg" alt="reComputer J30 Series" width="110" /> | [reComputer J30 Série](https://www.seeedstudio.com/reComputer-Super-J3011-p-6444.html)<br />Jetson Orin Nano 8GB | TensorRT 10.3 + `libcudart` do host (JetPack 6.x) | `fire_smoke_yolo11n.onnx` → `.engine` FP16 no dispositivo (640×640) | `fire-smoke-vision-jetson:0.1.0-ippfix` | ≥ 8 GB | Compartilha a pilha Compose do Jetson; pacotes CUDA/TRT/cuDLA do JetPack 6.2 verificados como idênticos aos do J40 (teste independente de taxa de processamento da versão `0.1.0-ippfix` pendente) |

### Opção B: Câmera inteligente com IA (`ai_camera`, independente)

| | Câmera | Acelerador e ambiente de execução | Modelo e precisão | Interfaces | Status da verificação |
|---|---|---|---|---|---|
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/0/100021896main_4.jpg" alt="reCamera Pro" width="110" /> | [reCamera Pro](https://www.seeedstudio.com/reCamera-Pro-p-5984.html)<br />NPU RV1126B | `vision-generic` `0.1.1` (App Center, HTTPS 443) | `fire_smoke_yolo11n.rv1126b.int8.rknn` (INT8) | OSD local do App Center (`https://<camera-ip>/`), MQTT opcional (`1883`) | Verificação de hardware de ponta a ponta em andamento |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/2/-/2-102991894.jpg" alt="reCamera 2002" width="110" /> | [reCamera 2002](https://www.seeedstudio.com/reCamera-2002-8GB-p-6251.html)<br />TPU SG2002 | `vision-edge` `0.1.0` (`.deb` via SSH) | `fire_smoke_yolo11n_cv181x_int8.cvimodel` (INT8) | Loopback `/healthz` e `/snapshot.jpg` (`127.0.0.1:8099`), MQTT opcional (`1883`) | Hardware verificado (implantação do `vision-edge`) |

### Pré-requisitos da plataforma

- **Hosts Docker (`ip_camera_box`)**:
  - Docker e `docker compose` v2 instalados no host de borda.
  - As portas `8082` (monitor web) e `1883` (broker Mosquitto local) do host devem estar livres (é usado `network_mode: host`). Interrompa qualquer serviço Mosquitto conflitante no host antes da implantação.
  - **reComputer RK3576 / RK3588**: O driver de NPU do kernel do host e `/usr/lib/librknnrt.so` (`2.3.2`) devem estar presentes para montagem por vinculação somente leitura (nunca incorporados à imagem). No RK3588, mantenha apenas o arquivo `.rknn` de destino em `./models`.
  - **reComputer J40 / J30 (Jetson Orin)**: JetPack 6.x (L4T R36.x) com NVIDIA Container Runtime (`runtime: nvidia`), CUDA do host (`/usr/local/cuda`, incluindo `libcudart.so.12` e `libcudla.so.1` de `libcudla-12-6`), bibliotecas compartilhadas do TensorRT 10.3 (`libnvinfer10`: `libnvinfer.so.10`, `libnvinfer_plugin.so.10`, `libnvonnxparser.so.10`) e bindings Python (`python3-libnvinfer` em `/usr/lib/python3.10/dist-packages/tensorrt`). Na primeira inicialização, o contêiner compila `/app/models/fire_smoke_yolo11n.engine` (FP16, ~8,5 MB) automaticamente a partir do arquivo `.onnx` baixado usando `tensorrt.Builder` do Python — aguarde **~3 minutos** sem interromper a inicialização (**174 s** medidos no reComputer J40 Orin NX 16GB; reinicializações posteriores reutilizam o `.engine` em cache em ~12 s).

## Como implantar no local

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeed.cc/solutions/reference-designs/fire_smoke_detection" target="_blank">
        <strong>Veja a seleção completa e a implantação com um clique na página do projeto de referência</strong>
    </a>
</div>

### Imagens de contêiner com versão fixada (`0.1.0-ippfix`)

| Plataforma | Imagem e resumo |
|---|---|
| Jetson (J40 / J30) | `sensecraft-missionpack.seeed.cn/solution/fire-smoke-vision-jetson:0.1.0-ippfix@sha256:336b5566f13c95781c8b2aec0355173b410cfacb5ad1918face5878d1014c74f` |
| Rockchip (RK3576 / RK3588) | `sensecraft-missionpack.seeed.cn/solution/fire-smoke-vision-rk:0.1.0-ippfix@sha256:8d6aebcd593e11bb9cc3ced304df97c0e5f8fedfe9a6cffbfece066b4235347a` |
| Broker MQTT local | `eclipse-mosquitto:2.0` |

### Caminho 1: Dispositivo de IA de borda (`reComputer RK3576 / RK3588 / J40 / J30`)

1. **Escolha o destino e insira as credenciais**: Selecione **IP Camera + Edge AI Box** na página do projeto de referência, escolha sua placa (`rk3576_remote`, `rk3588_remote`, `jetson_remote` ou `j30_remote`, ou o destino `*_local` correspondente) e insira o host SSH, o nome de usuário (padrão `recomputer`; ajuste se a imagem do seu sistema operacional usar `nvidia` ou outro usuário) e a senha.
2. **Escolha a fonte de entrada de vídeo (`RTSP_URL`)**:
   - **Modo de demonstração (recomendado para a primeira verificação)**: Deixe `rtsp_url` **vazio**. O contêiner usa os clipes de demonstração incluídos, reproduzidos em loop (`fire_smoke_alert.mp4` e `normal_scene.mp4`).
   - **Modo de câmera RTSP ao vivo**: Insira a URL da câmera, por exemplo, `rtsp://user:pass@192.168.1.64:554/media/video1`.
   - As alterações feitas em tempo de execução no monitor web (`POST /api/rtsp`) são gravadas em `./data/rtsp_source.json` e persistem após reinicializações do contêiner por meio de `./data:/app/data`.
3. **Aguarde a inicialização**:
   - **reComputer RK3576 / RK3588**: Baixa o modelo `.rknn` e inicia em ~5 segundos.
   - **reComputer J40 / J30**: Baixa `fire_smoke_yolo11n.onnx` para `./models`, monta o CUDA do JetPack 6 e o TensorRT 10.3 como somente leitura em caminhos privados do contêiner (`/usr/local/cuda`, `/host-trt`, `/host-python/tensorrt`, `/host-arch-libs`) e compila `fire_smoke_yolo11n.engine` em `./models` na primeira inicialização (~3 minutos no J40). Reinicializações posteriores reutilizam o `.engine` em cache.
4. **Verifique o monitor web**: Abra `http://<host>:8082/?lang=en` (ou `?lang=zh` para chinês) e confirme a sobreposição no vídeo ao vivo, os cartões de KPI e as linhas de detecção.
5. **Verifique os alertas MQTT**: Inscreva-se na porta `1883` a partir do host ou de outra máquina na LAN:
   ```bash
   mosquitto_sub -h <host> -p 1883 -t 'vision/fire-smoke/#' -v
   ```
   Confirme que as mensagens JSON `fire_smoke.alert/1` chegam a 1 Hz e que `alarm.active` muda para `true` quando `min_hits` detecções se acumulam na janela deslizante.

### Caminho 2: Câmera inteligente com IA independente (`reCamera Pro` / `reCamera 2002`)

- **reCamera Pro**: Instale previamente `vision-generic` (`0.1.1`) no App Center da reCamera Pro (`https://<camera-ip>/`) e execute o modo **reCamera Pro** na etapa 1 com o IP da câmera, a senha de `admin`, os parâmetros de limiar e debounce e o `mqtt_host` opcional. Verifique o OSD ao vivo em `https://<camera-ip>/`.
- **reCamera 2002**: Conecte-se por USB (`192.168.42.1`) ou LAN PoE/Ethernet e execute o modo **reCamera 2002** via SSH (usuário `recamera`) para instalar `vision-edge_0.1.0_riscv64.deb` e `fire_smoke_yolo11n_cv181x_int8.cvimodel`. Verifique a integridade do dispositivo via SSH:
  ```bash
  curl -fsS http://127.0.0.1:8099/healthz
  ```
  Confirme `"status": "ok"`, `"infer_failed": false`, `"frame_stale": false` e o aumento de `"frames"`.

## Interfaces disponibilizadas

| Interface | Predefinição | Endpoint / Tópico | Protocolo / Esquema | Observações |
|---|---|---|---|---|
| Monitor web SenseCraft | `ip_camera_box` | `http://<host>:8082/` (`?lang=en` ou `?lang=zh`) | HTTP (`GET` / `POST /api/rtsp`) | Sobreposição no vídeo ao vivo, 4 cartões de KPI, tabela de detecções normalizada, troca de RTSP em tempo de execução |
| Fluxo de alertas MQTT | `ip_camera_box` / `ai_camera` | `vision/fire-smoke/<device_id>/<stream_id>` (porta `1883`) | MQTT JSON (`fire_smoke.alert/1`) | Publicado a `1 Hz`; o Mosquitto local permite acesso anônimo por padrão para PoC — habilite ACLs/TLS em produção |
| OSD da câmera | `ai_camera` (`reCamera Pro`) | `https://<camera-ip>/` | HTTPS | Status do App Center na câmera e sobreposição de caixas delimitadoras |
| Integridade e captura de imagem | `ai_camera` (`reCamera 2002`) | `http://127.0.0.1:8099/healthz`, `/snapshot.jpg` | HTTP (loopback) | Prontidão em JSON (`status`, `frames`, `infer_failed`, `mqtt_connected`) e captura JPEG |

### Exemplo de carga útil MQTT `fire_smoke.alert/1`

```json
{
  "schema": "fire_smoke.alert/1",
  "device_id": "rk-fire-smoke",
  "stream_id": "cam-01",
  "timestamp": 1733480001000,
  "frame_width": 1280,
  "frame_height": 720,
  "alarm": {
    "active": true,
    "fire_count": 1,
    "smoke_count": 1,
    "max_confidence": 0.87,
    "consecutive_hits": 5
  },
  "detections": [
    {
      "slot": 0,
      "label": "fire",
      "class_id": 1,
      "confidence": 0.87,
      "cx_pct": 56.8,
      "cy_pct": 41.7,
      "bbox": { "x": 680, "y": 260, "w": 90, "h": 80 }
    }
  ]
}
```

### Persistência de dados e arquivos de configuração (`ip_camera_box`)

Dentro da pasta de implantação remota (`/home/<user>/fire-smoke-vision/`):

| Caminho no host | Caminho no contêiner | Modo | Finalidade |
|---|---|---|---|
| `./config/config.yaml` | `/app/config.yaml` | `ro` | `device_id`, `stream_id`, `conf_threshold`, `nms_threshold`, `publish_hz`, `debouncer` (`window_size`, `min_hits`, `cooldown_s`), `mqtt` |
| `./config/mosquitto.conf` | `/mosquitto/config/mosquitto.conf` | `ro` | Configuração do broker Mosquitto local (`listener 1883`, `allow_anonymous true`) |
| `./models` | `/app/models` | `rw` (Jetson) / `ro` (RK) | Pesos dos modelos `.onnx`/`.rknn` baixados e cache do `.engine` compilado no dispositivo Jetson |
| `./data` | `/app/data` | `rw` | `rtsp_source.json` de tempo de execução persistido entre reinicializações do contêiner |

## Desempenho e dados medidos

### Avaliação do modelo e paridade entre plataformas (medidas)

| Métrica | Valor | Condições | Fonte |
|---|---|---|---|
| mAP@50 de validação (todos) | **0.786** | Validação D-Fire (`1,722` imagens, 80 épocas, 640×640, YOLO11n) | Medido neste trabalho |
| Precisão / revocação de validação | **0.807 / 0.706** | Validação D-Fire (`1,722` imagens, 80 épocas, 640×640) | Medido neste trabalho |
| Paridade de quadro único entre plataformas (`RK3576` / `RK3588` / `Orin NX`) | **5 de fogo + 1 de fumaça** | Mesmo quadro de validação D-Fire (confiança de `smoke` `0.874` / `0.874` / `0.873`) | Medido no hardware |

### Taxa de processamento em execução e latência de inicialização (`0.1.0-ippfix`)

Medido com entrada de vídeo `1280×720` (fluxo de demonstração `fire_smoke_alert.mp4` e fluxo RTSP local), com o monitor web SenseCraft executado no limite padrão do loop de demonstração (`--fps 5.0`), publicação MQTT a 1 Hz habilitada e inferência FP16 em `640×640`:

| Host | Ambiente de execução / Imagem | Latência de inferência (`ms`) | FPS efetivo do loop | Primeira inicialização / Reinicialização a quente | Observações |
|---|---|---|---|---|---|
| reComputer J40 Série (Orin NX 16GB, JetPack 6.2 / R36.4.3) | TensorRT 10.3 (`0.1.0-ippfix`) | Média de **9,9 ms** (mediana `9.35 ms`, intervalo `8.3–12.4 ms`, n=10) | **~4,5 fps** (limite de demonstração `5.0 fps`) | **174 s** a frio (inclui compilação do `.engine` FP16 de 8,5 MB) / **12 s** na reinicialização a quente | Verificado de ponta a ponta: uso alternativo da demonstração, debounce de `normal_scene`, RTSP ao vivo, persistência de `./data`, MQTT |
| reComputer RK3576 Série (Linux `6.1.99`, driver de NPU `0.9.8`) | RKNN 2.3.2 (`0.1.0-ippfix`) | Média de **96,0 ms** (mediana `94.6 ms`, intervalo `68.4–126.7 ms`, n=10) | **~3,0–3,1 fps** | **5 s** na inicialização a frio | Verificado de ponta a ponta: uso alternativo da demonstração, 0 falsos positivos em `normal_scene`, RTSP ao vivo, persistência de `./data`, MQTT (medido com contêineres de voz em segundo plano) |
| reComputer J30 Série (Orin Nano 8GB, JetPack 6.2 / R36.4.3) | TensorRT 10.3 (`0.1.0-ippfix`) | Ainda não avaliado em `0.1.0-ippfix` | Ainda não avaliado em `0.1.0-ippfix` | Ainda não avaliado em `0.1.0-ippfix` | Pacotes JetPack 6.2 / TRT 10.3 / `libcudla-12-6` idênticos aos verificados no J40; compartilha a mesma pilha Compose do Jetson |

### Principais parâmetros que afetam a implantação

Edite `config/config.yaml` e execute `docker compose restart` para aplicar:

- `conf_threshold` (padrão `0.35`): Pontuação mínima de confiança por caixa. Aumente (por exemplo, `0.45`–`0.55`) em cenas com reflexos intensos, vapor ou lâmpadas de sódio alaranjadas.
- `debouncer.window_size` (padrão `8`) &amp; `debouncer.min_hits` (padrão `5`): Exige pelo menos `min_hits` quadros positivos nos últimos `window_size` quadros (`1 <= min_hits <= window_size`) antes de definir `alarm.active = true`. Aumente `min_hits` para reduzir alarmes falsos transitórios, ao custo de uma latência de acionamento ligeiramente maior.
- `debouncer.cooldown_s` (padrão `5.0`): Segundos para manter `alarm.active = true` após o fim das detecções, evitando que os alertas subsequentes oscilem.
- `device_id` &amp; `stream_id`: Determinam o tópico MQTT `vision/fire-smoke/<device_id>/<stream_id>`. Observe que o `config.yaml` padrão do Jetson usa `device_id: orin-nx-fire-smoke` e o do RK usa `device_id: rk-fire-smoke` — personalize-os por host em implantações com vários dispositivos.

### Degradação conhecida

- **Plumas pequenas ou distantes**: Fontes de ignição muito pequenas ou finos rastros de fumaça em imagens de grande angular podem ficar abaixo de `conf_threshold`; instale câmeras que cubram as áreas ou pátios de interesse com densidade de pixels adequada.
- **Vapor, neblina, poeira e reflexos alaranjados**: Vapor industrial denso, escapamento de veículos em clima frio ou reflexos diretos do pôr do sol ou de faróis podem se parecer com fumaça ou chamas. Valide com imagens do local e ajuste `conf_threshold` / `min_hits`.

## Solução de problemas

| Problema | Causa provável | Solução |
|---|---|---|
| `librknnrt.so` não encontrado ou incompatibilidade de ABI (reComputer RK3576 / RK3588) | `/usr/lib/librknnrt.so` ausente no host ou com versão incorreta | Verifique se o driver NPU do kernel do sistema operacional de fábrica do host e `/usr/lib/librknnrt.so` (`2.3.2`) estão presentes antes de iniciar o Compose. |
| O Monitor Web (`:8082`) ou o MQTT (`:1883`) não consegue se vincular à porta | Porta do host já em uso (`network_mode: host`) | Verifique `ss -tulpn \| grep -E '8082\|1883'`; interrompa qualquer serviço Mosquitto local conflitante ou libere a porta `8082`. |
| O contêiner não consegue abrir o fluxo RTSP | Firewall, credenciais incorretas ou problema com o codec H.265/Ultra 265 | Teste a URL no VLC a partir da rede local do host, verifique as credenciais e a codificação de caracteres especiais na URL e altere o fluxo secundário da câmera para **H.264**. |
| Falha ao baixar `eclipse-mosquitto:2.0` em espelhos com limite de taxa na China continental | Espelhos gratuitos de terceiros (como `docker.xuanyuan.me`) limitam a taxa de downloads anônimos | Implante usando a ferramenta de implantação SenseCraft (que reescreve automaticamente as referências de imagens públicas para `docker.m.daocloud.io`) ou coloque `https://docker.m.daocloud.io` em primeiro lugar em `/etc/docker/daemon.json`. |
| Erro CUDA 999 ou erro de importação de `libnvinfer.so.10` / `tensorrt` (Jetson) | Ambiente de execução NVIDIA ou bibliotecas TensorRT do JetPack 6 ausentes no host | Confirme JetPack 6.x (`dpkg -l libnvinfer10 python3-libnvinfer`), `runtime: nvidia` e `NVIDIA_VISIBLE_DEVICES=all`. |
| Falha ao desserializar o `.engine` do TensorRT após a troca da placa ou atualização do JetPack | Os planos `.engine` são específicos da arquitetura SM do SoC Jetson e da versão do TensorRT | Exclua `./models/fire_smoke_yolo11n.engine` e reinicie o contêiner para que ele seja reconstruído a partir de `fire_smoke_yolo11n.onnx`. |
| Erro de diretório vazio / `Is a directory` em `libcudla.so.1` no Jetson (`reComputer J30` / J40) | Uma montagem por vinculação do Docker configurada incorretamente anteriormente, apontando para um `/usr/lib/aarch64-linux-gnu/nvidia/libcudla.so.1` inexistente, criou automaticamente um diretório vazio não pertencente a nenhum pacote no host (`libcudla.so.1` está, na verdade, em `/usr/local/cuda/targets/aarch64-linux/lib/libcudla.so.1`, fornecido por `libcudla-12-6`) | Verifique com `ls -ld /usr/lib/aarch64-linux-gnu/nvidia/libcudla.so.1` e `dpkg -S /usr/lib/aarch64-linux-gnu/nvidia/libcudla.so.1`. Se for um diretório vazio não pertencente a nenhum pacote, remova-o com `sudo rmdir /usr/lib/aarch64-linux-gnu/nvidia/libcudla.so.1` e certifique-se de usar `0.1.0-ippfix` (que coloca `/usr/local/cuda/lib64` em primeiro lugar em `LD_LIBRARY_PATH`). |
| Sem vídeo no modo de demonstração em comparação com RTSP ao vivo | `RTSP_URL` definido para um fluxo inacessível ou estado persistido em `./data/rtsp_source.json` | Deixe `RTSP_URL` vazio para testar os clipes de demonstração incluídos ou examine `./data/rtsp_source.json` e `docker logs` em busca de erros de fluxo do OpenCV. |

## Fontes de dados e recursos

- **Conjunto de dados de treinamento**: `Stevebirth/fire-ulm-dfire` (originalmente `gaia-solutions-on-demand/DFireDataset`, `CC0-1.0` com ressalva sobre imagens de terceiros).
- **Arquitetura do modelo**: YOLO11n (classe `smoke` `0`, classe `fire` `1`). Os pesos do Ultralytics YOLO estão sujeitos à **AGPL-3.0**, salvo se licenciados comercialmente; confirme os termos de licenciamento antes da redistribuição comercial.
- **Capturas de tela**: Capturadas do Monitor Web SenseCraft ao vivo, executando inferência real ONNX/RKNN/TensorRT em sequências de vigilância noturna `Camera0002` do D-Fire.
