---
description: Conte entradas e saídas de veículos com as câmeras existentes no acesso e publique as vagas livres em tempo real — hardware, implantação, interfaces e dados medidos em dispositivos Jetson e RK
title: Contagem de veículos na entrada e saída de estacionamentos — seleção, implantação e dados medidos
sidebar_label: Contagem de veículos em estacionamentos
keywords:
  - contagem de veículos em estacionamentos
  - contagem de entradas e saídas
  - vagas de estacionamento livres
  - painel de orientação de estacionamento
  - contador de cruzamento de linha
  - Jetson Orin Nano
  - RK3588
  - RK3576
  - YOLOX
  - MQTT
image: https://files.seeedstudio.com/wiki/reference-design/edge_parking_counting/panel-counting-2-totals-20261222-b42343b1.jpg
slug: /solutions/edge-parking-counting
sidebar_position: 21
last_update:
  date: 12/24/2026
  author: seeed-solutions-hub
createdAt: '2026-10-09'
updatedAt: '2026-12-24'
url: https://wiki.seeedstudio.com/pt-br/solutions/edge-parking-counting/
generated_from: sensecraft-solutions@76f6c0f
---

:::caution[Antes de usar]
Cada conjunto usa uma câmera para cobrir um acesso. A contagem depende de os veículos cruzarem uma linha desenhada na imagem; veículos ocultos ou que não cruzam a linha não são contados.
:::

## O que esta solução faz

Saiba quantas vagas restam sem enterrar laços indutivos em cada faixa ou instalar contadores nas cancelas. Após a implantação, arraste uma linha de contagem sobre a imagem em um navegador; cada veículo que a cruza é contado como entrada ou saída, e os números de veículos no estacionamento e de vagas livres são enviados em tempo real ao seu broker MQTT, prontos para alimentar um painel de vagas livres ou um sistema de estacionamento. A solução é adequada para estacionamentos de shoppings e escritórios, bem como para acessos de campi e fábricas.

- Pacote de implantação (Docker Compose e configuração): [github.com/suharvest/sensecraft-solutions](https://github.com/suharvest/sensecraft-solutions/tree/main/solutions/parking-entry-exit-counting)
- Seleção e implantação: [página do projeto de referência](https://www.seeed.cc/solutions/reference-designs/parking-entry-exit-counting)

<div class="info-section">
    <ul class="info-list">
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
            </div>
            <div class="info-content">
                <h3>O vídeo permanece no local</h3>
                <p>A imagem é analisada no dispositivo próximo ao acesso; apenas as contagens são enviadas para fora dele.</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div class="info-content">
                <h3>Contagem no cruzamento</h3>
                <p>Em um dispositivo da série reComputer J30, todos os 41 cruzamentos foram contados na direção correta; consulte "Desempenho e dados medidos".</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" /></svg>
            </div>
            <div class="info-content">
                <h3>Use as câmeras que você já tem</h3>
                <p>As câmeras de rede RTSP existentes no acesso se conectam diretamente; sem laços indutivos e sem alterações nas cancelas.</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15.91 11.672a.375.375 0 010 .656l-5.603 3.113a.375.375 0 01-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112z" /></svg>
            </div>
            <div class="info-content">
                <h3>Entradas e saídas por tipo de veículo</h3>
                <p>Cada registro de cruzamento contém a direção e o tipo de veículo (carro, motocicleta, ônibus, caminhão).</p>
            </div>
        </li>
    </ul>
</div>

### Em um dispositivo real

O editor de linha de contagem no navegador do dispositivo de contagem (`/counting/editor`, em inglês por padrão, com alternância de idioma EN/ZH) e a visualização ao vivo: a linha amarela é a linha de contagem, cada veículo exibe um ID de rastreamento e um nível de confiança, e o painel à direita mostra os veículos no estacionamento, as vagas livres e os totais do dia.

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/wiki/reference-design/edge_parking_counting/panel-counting-1-crossing-20261222-4b2c7038.jpg" alt="Entry/exit counting: minivan #114 crossing the line inbound; 5/120 inside, 115 free, 7 in and 2 out today"/>
</div>

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/wiki/reference-design/edge_parking_counting/panel-counting-2-totals-20261222-b42343b1.jpg" alt="Later in the same clip: red car #174 heading out; 7/120 inside, 113 free, 11 in and 4 out today"/>
</div>

A entrada para ambas as capturas de tela é uma gravação pública de estacionamento (vídeo 29947 do Pixabay, Licença de Conteúdo do Pixabay), não uma gravação das instalações de um cliente.

## Hardware necessário

Há duas configurações predefinidas de implantação disponíveis:

- **Câmera IP + dispositivo de computação de borda (`ip_camera_box`)**: mantenha sua câmera RTSP existente no acesso e adicione um dispositivo de contagem e um broker MQTT (um broker existente ou Mosquitto).
- **Câmera inteligente com IA (`ai_camera`)**: execute a contagem de veículos por cruzamento de linha diretamente em uma **reCamera Pro** (`vision-generic` 0.1.1, NPU RV1126B) ou **reCamera 2002** (`vision-edge` 0.2.0, TPU SG2002), sem um dispositivo de computação externo, publicando os mesmos tópicos MQTT `parking.crossing/1` e `parking.occupancy/1` (a verificação de ponta a ponta do hardware na `reCamera Pro` e na `reCamera 2002` está pendente).

**① Câmera no acesso (`ip_camera_box`)**: uma câmera de rede existente com transmissão RTSP em H.264 ou H.265 (intervalo recomendado de quadros-chave/GOP ≤ 2 s), fixada na faixa.

**② Dispositivo de contagem (`ip_camera_box`)**: escolha um; um dispositivo por câmera.

| | Dispositivo de contagem | Velocidade medida | Escolha quando |
|---|---|---:|---|
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-114110311-recomputer-super-j3010-nano-8g.jpg" alt="reComputer Super J3011" width="110" /> | [reComputer Super J3011](https://www.seeedstudio.com/reComputer-Super-J3011-p-6444.html)<br/>Jetson Orin Nano, JetPack 6.2 | 30 fps | Os veículos passam em velocidade normal |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-114110311-recomputer-super-j3010_1.jpg" alt="reComputer Super J4012" width="110" /> | [reComputer Super J4012](https://www.seeedstudio.com/reComputer-Super-J4012-p-6443.html)<br/>Jetson Orin NX, JetPack 6.2 | Mesmo pacote do J30 | O dispositivo também executa outros modelos |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/3/5/3576_gif_26__3_1.gif" alt="reComputer RK3576" width="110" /> | [Série reComputer RK3576](https://www.seeedstudio.com/reComputer-RK3576-30-p-6815.html)<br/>NPU integrada | 30 fps | Tráfego em velocidade normal, com prioridade para o custo |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/3/5/3588_26__1.png" alt="reComputer RK3588" width="110" /> | [Série reComputer RK3588](https://www.seeedstudio.com/reComputer-RK3588-30-p-6817.html)<br/>NPU integrada | cerca de 3 fps | Acessos com cancela onde os veículos reduzem a velocidade ou param |

As velocidades do J30 e do RK3576 foram medidas com entrada de 640×360 a 30 fps; a do RK3588, com entrada de 1280×720 a 5 fps.

O dispositivo de contagem, a câmera e o broker MQTT compartilham uma LAN ou conseguem se comunicar entre si. A primeira implantação baixa o aplicativo (cerca de 0,5–0,7 GB) e os modelos; depois disso, ele funciona sem conexão com a internet.

## Implantação no local

### 1. Instale a câmera

:::tip[Os veículos devem cruzar completamente a linha]
Fixe a câmera na faixa de modo que os veículos entrem por um lado da imagem e saiam pelo outro. Em um dispositivo RK3588, um veículo precisa permanecer visível por cerca de 1 s ou mais nas proximidades da linha para ser contado de forma confiável, o que é adequado para acessos com cancela.
:::

### 2. Instale o software: três etapas

As etapas para cada dispositivo estão na página do projeto de referência; este é o resumo.

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeed.cc/solutions/reference-designs/parking-entry-exit-counting" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}>Escolha uma configuração e implante 🖱️</font></span></strong>
    </a>
</div><br />

1. **Implante o dispositivo de contagem**: informe o endereço RTSP da câmera (intervalo recomendado de GOP / quadros-chave ≤ 2 s), o broker MQTT e o número total de vagas; a implantação verifica as bibliotecas de execução da placa e, em placas RK3576 / RK3588 com Debian 12 cujo kernel não possui `nf_tables`, muda o Docker para `iptables-legacy` automaticamente quando `sudo` está disponível.
2. **Desenhe a linha de contagem**: abra `http://<device-ip>:8080/counting/editor` (em inglês por padrão, com alternância EN/ZH), arraste a linha pela faixa, escolha qual lado significa "IN", clique em **Save** (salvo em `data/app-options.override.json`) e defina **Vehicles inside now**.
3. **Verifique**: depois que um veículo cruzar a linha, a contagem de entradas ou saídas em `/counting/editor` aumenta em um e um par `.../crossing` + `.../occupancy` chega via MQTT.

### 3. Teste de bancada sem câmera física ou broker (opcional)

- **Broker MQTT anônimo temporário**:

```bash
printf 'listener 1883 0.0.0.0\nallow_anonymous true\n' > /tmp/mosquitto.conf
docker run -d --rm --name mosquitto -p 1883:1883 \
  -v /tmp/mosquitto.conf:/mosquitto/config/mosquitto.conf:ro eclipse-mosquitto:2
```

- **Transmissão RTSP de teste local a partir de um vídeo MP4**: inicie um servidor RTSP local (como o MediaMTX escutando na porta `8554`) em um dispositivo da LAN e reproduza o vídeo em loop com um intervalo curto de quadros-chave para que a inicialização não atinja `open_timeout_s = 8.0 s`:

```bash
ffmpeg -re -stream_loop -1 -i <video.mp4> \
  -c:v libx264 -preset veryfast -g 15 -bf 0 -an \
  -f rtsp -rtsp_transport tcp rtsp://<host-ip>:8554/gate
```

### Notas de solução de problemas

- **`HTTP 503` em `/healthz` ou `add timed out after 8.0s` nos logs do contêiner**: verifique a conectividade RTSP e a compatibilidade do codec H.264/H.265 e certifique-se de que o intervalo de quadros-chave/GOP da câmera ou da transmissão de teste seja ≤ 2 s (recodifique os vídeos MP4 de bancada com `-g 15 -bf 0`).
- **`iptables: Failed to initialize nft` no RK3576 / RK3588**: mude para o iptables legado (`sudo update-alternatives --set iptables /usr/sbin/iptables-legacy && sudo update-alternatives --set ip6tables /usr/sbin/ip6tables-legacy && sudo systemctl restart docker`).
- **Conflito de porta em `8080` ou `8099`**: altere **Counter service port** (`http_port`) ou **Status port** (`health_port`, compatível com Jetson, RK3588 e RK3576) na etapa 1.
- **`Permission denied` ao acessar `data/`**: o contêiner é executado como `root` e define `data/` (`state_dir`) como `0700`; use `sudo` ao inspecionar `data/app-options.override.json` ou limpar o diretório de implantação.
- **`HTTP 429` em `/preview.jpg` no console do navegador**: limite de taxa inofensivo (1 quadro/s por transmissão) ao recarregar em menos de 1 s; a próxima captura é carregada normalmente.

## Interfaces

As contagens são enviadas via MQTT ao seu broker; a configuração e o status usam HTTP.

- **Painel de vagas livres / sistema de estacionamento**: assine o tópico de status do estacionamento e leia o número de vagas livres; altere para "Lotado" quando chegar a zero.
- **Estatísticas de tráfego**: assine o tópico de cruzamentos e conte por direção e tipo de veículo.
- **Várias entradas**: implante um conjunto por entrada e some os resultados pelo ID do local no sistema receptor.

| Tópico / porta | Conteúdo |
|---|---|
| MQTT `<site>/parking/<entrance>/crossing` | Um por cruzamento: direção (entrada / saída), tipo de veículo, confiança, veículos no interior e vagas livres após o cruzamento |
| MQTT `<site>/parking/<entrance>/occupancy` | Veículos no interior, total de vagas, vagas livres, entradas e saídas de hoje; enviado após cada cruzamento |
| HTTP `8080` (configurável) `/counting/editor` | Editor bilíngue da linha de contagem (inglês por padrão, com alternância entre inglês e chinês): desenhar/salvar linha, inverter entrada/saída, definir veículos no interior, contagens em tempo real |
| HTTP `8080` (configurável) `/preview` | Página legada de visualização no navegador, somente leitura (imagem, caixas delimitadoras, contagens) |
| HTTP `8099` (configurável via `health_port`) `/healthz` | Prontidão do serviço, backend de decodificação e taxa de processamento |

## Desempenho e dados medidos

### Contagens e velocidade de processamento

| Dispositivo | Entrada | Velocidade de processamento | Resultado da contagem |
|---|---|---|---|
| Série reComputer J30 (Orin Nano) | 640×360, 30 fps | 29,98 fps, análise por quadro p50 de 3,6 ms (medido) | Todos os 41 cruzamentos contados, todas as direções corretas (medido) |
| Série reComputer RK3576 | 640×360, 30 fps | 30,0 fps, CPU do contêiner 14,9%, memória 95 MiB (medido) | 19 eventos de cruzamento: 9 entradas, 10 saídas (medido) |
| Série reComputer RK3588 | 1280×720, 5 fps | 3,0 fps, análise por quadro p50 de 17,8 ms (medido) | 107 eventos de cruzamento (medido) |

Todas as entradas usam um clipe de teste sintético: a imagem de um veículo cruzando de um lado para o outro sobre um fundo cinza. O RK3588 processa cerca de 3 fps, abaixo dos 5 fps da entrada, portanto um veículo precisa permanecer próximo à linha por cerca de 1 s ou mais.

Para reproduzir: `sensecraft-solutions/solutions/parking-entry-exit-counting` (pacote de implantação) com o clipe sintético `count-synthetic-120s.mp4`

### Modelos e ambientes de execução

| Dispositivo | Detecção de veículos | Ambiente de execução |
|---|---|---|
| Série reComputer J30 / J40 | YOLOX, 416×416, FP16 | TensorRT, decodificação por hardware NVDEC |
| Série reComputer RK3588 / RK3576 | YOLOX, 416×416, INT8 (w8a8) | RKNN, decodificação por hardware MPP |
| reCamera Pro (predefinição `ai_camera`) | YOLOv8n (`yolo8n_rawhead_int8.rknn`) | `vision-generic` 0.1.1, NPU RV1126B |
| reCamera 2002 (predefinição `ai_camera`) | YOLO11n (`yolo11n_detection_cv181x_int8.cvimodel`) | `vision-edge` 0.2.0, TPU SG2002 |

Parâmetros que afetam a contagem (pacote de implantação `config/counting*.json`):

- `counting.line` / `in_side`: posição da linha e qual lado conta como "entrada"; altere-os na página de visualização após a implantação.
- `counting.min_track_frames`: um veículo deve ser rastreado por pelo menos 3 quadros consecutivos antes de ser contado, portanto, em taxas de quadros baixas, ele precisa permanecer visível por mais tempo.
- `counting.capacity`: total de vagas; vagas livres = total − veículos no interior.

### Degradação conhecida

- **Veículos muito próximos e oclusão lateral**: Quando a distância entre veículos é inferior a 1 m ou dois veículos cruzam simultaneamente lado a lado, as caixas delimitadoras podem se fundir ou se sobrepor, causando contagens inferiores ao real ou vetores de direção invertidos. Recomenda-se o uso de divisórias físicas entre faixas.
- **Interferência de pedestres e bicicletas**: O modelo é treinado com veículos motorizados. Travessias com muitos pedestres ou motocicletas passando muito perto de um carro podem fragmentar os IDs de rastreamento.
- **Velocidade e quadros de rastreamento**: O cruzamento da linha de contagem exige pelo menos 3 quadros rastreados. As faixas de acesso devem ter um limite de velocidade recomendado ≤ 15 km/h; passagens em alta velocidade podem causar falhas na contagem.

## Fontes de dados e recursos

- As capturas de tela de visualização usam imagens públicas de estacionamento (vídeo 29947 do Pixabay, Licença de Conteúdo do Pixabay).
- A tabela de desempenho usa um clipe de teste sintético (`count-synthetic-120s.mp4`); a fonte original do recorte do veículo ainda precisa ser confirmada.
- Código do modelo de detecção YOLOX: Apache-2.0.
