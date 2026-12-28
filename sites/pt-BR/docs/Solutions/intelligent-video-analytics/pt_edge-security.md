---
description: Crie um sistema local de alertas para zonas restritas, cruzamento de linha e permanência prolongada em uma fábrica, armazém ou porta de sala de servidores — o hardware necessário, como implantá-lo, quais interfaces ele disponibiliza e os tempos e a vazão medidos em três hosts.
title: 'Alertas de segurança na borda: zonas restritas, cruzamento de linha e permanência prolongada na borda'
sidebar_label: Alertas de segurança na borda
keywords:
  - segurança na borda
  - detecção de intrusão
  - segurança perimetral
  - detecção de cruzamento de linha
  - detecção de permanência prolongada
  - detecção de pessoas
  - IA na borda
  - reComputer
  - Jetson
  - RK3588
  - RK3576
  - Hailo-8
  - MQTT
  - RTSP
image: https://files.seeedstudio.com/wiki/reference-design/edge_security/wall-4up-en-25c00317.png
slug: /solutions/edge-security
sidebar_position: 3
last_update:
  date: 12/23/2026
  author: seeed-solutions-hub
createdAt: '2026-09-07'
updatedAt: '2026-12-23'
url: https://wiki.seeedstudio.com/pt-br/solutions/edge-security/
generated_from: sensecraft-solutions@edge_security
---

:::caution[Antes de confiar nesta solução]
Apenas alertas auxiliares. Não é um produto de segurança certificado nem substitui patrulhas ou um sistema de controle de acesso.
:::

## O que esta solução faz

Desenhe uma zona restrita ou uma linha de detecção na imagem da câmera; entrar na zona ou cruzar a linha gera um alerta, e permanecer dentro da zona por tempo demais acrescenta um alerta de permanência prolongada. A detecção, a decisão, a coleta de evidências e a distribuição ocorrem no host de borda no local. O vídeo nunca sai do local, e o sistema continua funcionando sem conexão com a internet; o editor de regras e o painel também obtêm suas imagens do dispositivo no local, com o navegador se comunicando com o host local.

![Três pessoas estão dentro da zona restrita vermelha no fim do corredor, enquanto uma quarta cruza a linha âmbar, cuja seta indica a direção contabilizada pela regra](https://files.seeedstudio.com/wiki/reference-design/edge_security/corridor-overlay-63abe979.jpg)

As três regras:

| Regra | Disparada quando |
|---|---|
| Zona restrita | o centroide de uma pessoa rastreada entra no polígono desenhado |
| Permanência prolongada | essa pessoa permanece dentro da zona além do tempo definido — o alerta é **acrescentado ao** alerta de intrusão, em vez de substituí-lo |
| Cruzamento de linha | a trajetória dessa pessoa cruza a linha desenhada; a linha pode contabilizar apenas uma direção, de modo que a passagem no sentido inverso não gera alerta |

As regras são armazenadas em coordenadas normalizadas, portanto, uma mudança de resolução não exige que sejam redesenhadas. Mover a câmera exige, pois as regras são desenhadas sobre aquela imagem.

O sistema tem dois processos. O **detector** detecta pessoas, rastreia cada uma delas e publica mensagens via MQTT em um formato documentado. O **hub** assina essas mensagens, avalia as regras, armazena alertas e disponibiliza a interface de trabalho. Uma nova placa precisa apenas de um novo detector, sem alterações no componente de decisão.

Escopo: apenas pessoas — veículos, pacotes e ferramentas exigem outro modelo de detecção e uma nova validação. Cada alerta armazena um quadro, não um clipe de vídeo; não há gravação adequada para uso como prova.

- Implementação de código aberto: [github.com/suharvest/edge-security-kit](https://github.com/suharvest/edge-security-kit)
- Seleção de hardware e implantação: [página do projeto de referência](https://www.seeed.cc/solutions/reference-designs/edge_security)

<div class="info-section">
    <ul class="info-list">
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
            </div>
            <div class="info-content">
                <h3>Decisões na borda, vídeo permanece no local</h3>
                <p>A detecção, o rastreamento e as decisões sobre zonas ocorrem no dispositivo local. Alertas e imagens capturadas são transmitidos pela rede; o vídeo bruto nunca sai do local.</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div class="info-content">
                <h3>As câmeras RTSP existentes podem ser reutilizadas</h3>
                <p>Recebe fluxos RTSP H.264 padrão. Implante sem substituir as câmeras existentes ou instalar novos cabos.</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" /></svg>
            </div>
            <div class="info-content">
                <h3>Autônomo, sem servidor na nuvem</h3>
                <p>O broker, o mecanismo de regras e a interface de trabalho web são executados no dispositivo. Gerencie pelo navegador local, sem assinaturas ou servidores na nuvem.</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15.91 11.672a.375.375 0 010 .656l-5.603 3.113a.375.375 0 01-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112z" /></svg>
            </div>
            <div class="info-content">
                <h3>Multiplataforma e de código aberto</h3>
                <p>Compatível com Jetson (TensorRT), RK3588 / RK3576 (RKNN) e Hailo-8 (HailoRT). A configuração de composição de contêineres e os scripts de modelo são totalmente abertos.</p>
            </div>
        </li>
    </ul>
</div>

### A interface de trabalho

**Painel de vídeo**: a imagem ao vivo de cada fluxo ocupa um quadro em uma grade, com caixas de detecção (ID de rastreamento e pontuação), o polígono da zona e a linha direcional sobrepostos; uma faixa abaixo contabiliza os fluxos on-line e os alertas pendentes e reconhecidos.

![Painel com quatro quadros: caixas sobrepostas e formas das regras em cada quadro, um controle deslizante de confiança por fluxo e um quadro off-line sob uma camada de cobertura](https://files.seeedstudio.com/wiki/reference-design/edge_security/wall-4up-en-25c00317.png)

*Captura de demonstração: a fonte de vídeo é a fonte de teste com barras coloridas do repositório, usada para mostrar a interface, as sobreposições e os números.*

A grade se adapta ao número de fluxos, passando para 3x3 quando há mais de quatro.

![Painel com nove quadros](https://files.seeedstudio.com/wiki/reference-design/edge_security/wall-9up-zh-0b724776.png)

*Captura de demonstração.*

Pressione `F` para exibir em tela cheia: a barra superior é recolhida e os quadros preenchem a tela, para uso em uma tela HDMI em uma sala de controle.

![Modo de tela cheia: a barra superior desapareceu e nove quadros preenchem a tela](https://files.seeedstudio.com/wiki/reference-design/edge_security/wall-fullscreen-zh-2509b6e9.png)

*Captura de demonstração.*

**Desenho de regras**: o fundo da página de regras é a própria imagem da câmera, encaminhada pelo hub a partir do endpoint de pré-visualização do detector, de modo que o limite desenhado e o quadro avaliado pelo detector compartilham o mesmo espaço de coordenadas. Clique várias vezes para fechar um polígono (uma zona restrita) ou duas vezes para traçar uma linha; uma linha contabiliza passagens nos dois sentidos, apenas no sentido direto ou apenas no sentido inverso. A permanência prolongada corresponde ao tempo de permanência definido na zona. O botão Simulate executa um alerta por toda a cadeia (armazenado e enviado); alertas simulados são identificados e ignoram o intervalo de espera.

![Editor de regras: fechamento de um polígono de zona restrita e traçado de uma linha direcional sobre a imagem ao vivo](https://files.seeedstudio.com/wiki/reference-design/edge_security/rules-editor-4c1e3847.jpg)

**Ajuste da confiança**: o limite de cada fluxo é alterado no painel, sem editar um arquivo de configuração e reiniciar. 200 significa que o detector já está usando o novo valor; uma recusa explícita retorna 409; a ausência de confirmação dentro do prazo retorna 504, e a interface não é atualizada como se a alteração tivesse funcionado.

![Um controle deslizante de confiança durante uma alteração, com quatro fluxos exibindo quatro valores diferentes](https://files.seeedstudio.com/wiki/reference-design/edge_security/wall-confidence-en-1f517542.png)

*Captura de demonstração.*

**Adição de uma câmera**: a caixa de diálogo Add Camera adiciona um novo fluxo durante a execução, sem uma nova implantação. O hub bloqueia um ID de fluxo duplicado antes de qualquer envio; um detector de fluxo único confirma com `ok:false` e a interface informa 409 com o motivo; quando nenhuma confirmação chega, a caixa de diálogo permanece aberta e informa que o resultado é desconhecido.

![A caixa de diálogo de adição de câmera, com a senha RTSP mascarada na linha de exibição](https://files.seeedstudio.com/wiki/reference-design/edge_security/wall-add-camera-en-aff6fa40.png)

*Captura de demonstração.*

![Tempo limite ao adicionar câmera: o detector não respondeu, então a caixa de diálogo permanece aberta e informa que o resultado é desconhecido](https://files.seeedstudio.com/wiki/reference-design/edge_security/wall-add-camera-timeout-zh-99ae7cc2.png)

*Captura de demonstração.*

**Gerenciamento de alertas**: a lista apresenta os mais recentes primeiro, com cada linha exibindo o quadro capturado no momento do disparo, além do dispositivo, fluxo, nome da regra, ID de rastreamento e pontuação. O reconhecimento registra o operador e o horário; a lista pode ser filtrada por dispositivo, fluxo, nome da regra e intervalo de tempo, e as linhas filtradas podem ser exportadas para CSV.

![Interface de alertas: a lista de alertas com controles de tratamento e a barra para desfazer](https://files.seeedstudio.com/wiki/reference-design/edge_security/workbench-alerts-9a0d30e9.jpg)

![Detalhes do alerta: o quadro capturado em tamanho original e todos os campos dessa linha](https://files.seeedstudio.com/wiki/reference-design/edge_security/alert-detail-bd474e60.jpg)

## Hardware necessário

### A câmera

Uma câmera IP de montagem fixa por fluxo, e ela **deve produzir H.264** — o caminho de decodificação de cada rota foi desenvolvido para esse formato. Usa RTSP padrão, portanto, as câmeras que você já possui podem permanecer onde estão.

:::caution[Desative Ultra 265 / H.265 em câmeras Uniview]
H.265 e Uniview **Ultra 265** não são compatíveis. Antes da implantação, abra a interface web da câmera e altere o codec do fluxo para **H.264**; em seguida, verifique a URL RTSP no VLC.

Caminhos RTSP comuns da Uniview:
- Câmera IP direta: `rtsp://<user>:<pass>@<ip>:554/media/video1` (fluxo principal) / `rtsp://<user>:<pass>@<ip>:554/media/video2` (fluxo secundário)
- NVR Uniview: `rtsp://<user>:<pass>@<nvr-ip>:554/unicast/c<ch>/s0/live` (fluxo principal) / `rtsp://<user>:<pass>@<nvr-ip>:554/unicast/c<ch>/s1/live` (fluxo secundário)
:::

### O host

Uma máquina é suficiente — a detecção, as decisões e a interface de trabalho são executadas nela.

| | Host | Acelerador | Decodificação de vídeo | Portas usadas | Espaço livre em disco |
|---|---|---|---|---|---|
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-114110311-recomputer-super-j3010-nano-8g.jpg" alt="reComputer Super J3011" width="110" /> | [reComputer Super J3011 / Super J4012](https://www.seeedstudio.com/reComputer-Super-J3011-p-6444.html)<br/>Módulo Jetson Orin | GPU Jetson (TensorRT) | Decodificação por hardware NVDEC | 8090 / 1883 / 8099 | ~10 GB, incluindo a compilação do mecanismo |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/3/5/3588_26__1.png" alt="reComputer RK3588" width="110" /> | [reComputer RK3588 Série](https://www.seeedstudio.com/reComputer-RK3588-30-p-6817.html)<br/>NPU Rockchip | NPU Rockchip (RKNN) | Decodificação por hardware MPP integrado | 8090 / 1883 / 8099 | ~6 GB |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/3/5/3576_gif_26__3_1.gif" alt="reComputer RK3576" width="110" /> | [reComputer RK3576 Série](https://www.seeedstudio.com/reComputer-RK3576-30-p-6815.html)<br/>NPU Rockchip | NPU Rockchip (RKNN) | Decodificação por hardware MPP integrado | 8090 / 1883 / 8099 | ~6 GB |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-recomputer-industrail-r2000.jpg" alt="reComputer Industrial R2035-12" width="110" /> | [reComputer Industrial R2035-12](https://www.seeedstudio.com/reComputer-Industrial-R2035-12-p-6542.html)<br/>Computador industrial sem ventoinha | Hailo-8 (HailoRT) | Decodificação por software na CPU | 8090 / 1883 / 8099 | ~6 GB |

Pré-requisitos específicos de cada opção:

- **Jetson**: o detector carrega um mecanismo TensorRT compilado no dispositivo de destino, e a primeira implantação o compila nesse dispositivo — o tempo medido foi de 361 s. A decodificação é feita no NVDEC, portanto, um host que não seja Jetson falha nas verificações prévias e não recorre à decodificação por software.
- **RK3588 / RK3576**: a placa deve executar uma imagem de sistema operacional do fornecedor ou de fábrica com `/usr/lib/librknnrt.so` (2.3.2), `python3` capaz de importar `rknn_toolkit_lite2`, `gstreamer1.0-rockchip1` e o nó de decodificação por hardware `/dev/mpp_service` (imagens genéricas do Armbian sem esses pacotes falham na verificação prévia). O RK3576 usa o modelo `yolov8n_zoo_int8.rk3576.rknn` (`edge-security-detector-rknpu2`); o teste prolongado completo de múltiplos fluxos RTSP no RK3576 está atualmente em homologação.
- **Hailo-8**: o HailoRT deve corresponder ao driver (medido na versão 4.21.0). Os contextos do acelerador são exclusivos: nenhum outro processo pode estar usando `/dev/hailo0`.

**Uma lista de alertas para vários locais**: implante a configuração predefinida de hub compartilhado — broker, mecanismo de regras e bancada de trabalho em uma máquina sempre ligada, sem detector próprio — e aponte o `mqtt_host` de cada detector para ela. Os detectores não precisam ser iguais.

O hub não precisa de um servidor próprio: foram medidos 3,7% de um núcleo e 52,8 MB de RSS em uma placa RK3588 que também executava um detector.

### Limites para descartar opções

- **Número de fluxos e carga**: para rastreamento de quadro completo em mais de 8 canais de 1080p ou 16 canais de 720p, evite o J3011 de entrada; escolha o J4012 ou o RK3588 com decodificadores de vídeo por hardware.
- **Risco da conexão sem fio**: a análise de vídeo perimetral é sensível à perda de pacotes; evite Wi-Fi de banda única para conexões de envio RTSP com múltiplos fluxos e garanta uma conexão Gigabit Ethernet cabeada.

## Como implantar no local

Instalação: a porta, o corredor ou a área que você está protegendo deve estar inteiramente dentro do enquadramento, e uma pessoa que passe pelo local não deve ficar escondida atrás de estantes, armários ou pilares por muito tempo. Depois de posicionada, a câmera não deve se mover.

As cinco configurações predefinidas (Jetson em dispositivo único, RK3588 em dispositivo único, RK3576 em dispositivo único, Hailo em dispositivo único e hub compartilhado) exigem duas etapas: implantar a pilha e abrir a bancada de trabalho. Todas as opções de configuração e os pacotes estão na página do projeto de referência:

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeed.cc/solutions/reference-designs/edge_security" target="_blank">
        <strong>Veja todas as opções e etapas de implantação na página do projeto de referência</strong>
    </a>
</div>

### Etapa 1: implantar a pilha

Insira o endereço do host e a URL RTSP da câmera. Três contêineres são iniciados: `mosquitto` (broker), `hub` (mecanismo de regras e bancada de trabalho) e `detector`.

Esta etapa exibe a resposta de integridade do hub e a senha de administrador gerada na primeira inicialização — **não há uma senha padrão fixa**. A senha gerada também é gravada em `/data/initial-password.txt` dentro do contêiner do hub. Em seguida, exibe o caminho de decodificação efetivamente negociado pelo detector; o desejado é a decodificação por hardware: `mppvideodec` no RK3588 / RK3576, `nvv4l2decoder` no Jetson.

### Etapa 2: abrir a bancada de trabalho

Acesse `http://<host>:8090`, entre como `admin` com a senha exibida e defina uma nova senha quando solicitado.

![Página de dispositivos: uma linha por detector com disponibilidade, caminho de decodificação efetivamente em uso e versão do modelo](https://files.seeedstudio.com/wiki/reference-design/edge_security/devices-table-a04ae23a.jpg)

Na página **Devices**, confirme que o host está on-line e que a coluna de decodificação mostra `hw`. O detector lê esse valor das capacidades do GStreamer negociadas pelo pipeline em execução, não de um arquivo de configuração.

## Quais interfaces são disponibilizadas

Três formas de acesso:

- **Usar a bancada de trabalho** — a sala de controle monitora o painel e trata os alertas; a lista de alertas filtrada pode ser exportada para CSV (`/api/alerts/export.csv`).
- **Importar alertas para um sistema de negócios** — chame o endpoint REST do hub `GET /api/alerts`, filtrando por estado, dispositivo, fluxo, nome da regra e intervalo de tempo; `after_id` busca os dados incrementalmente.
- **Usar seu próprio detector ou assinar detecções** — os detectores publicam `sensecraft.detection/1` via MQTT; o controle em tempo de execução usa `cmd/control` / `cmd/ack`.

Nas configurações predefinidas de dispositivo único, o broker está vinculado à interface de loopback. Um assinante externo precisa que a porta seja aberta e que um arquivo de senhas seja adicionado; ambos são obrigatórios.

### O canal de envio de detecções

Cada detector publica `sensecraft.detection/1`: as coordenadas são `frame_norm` (normalizadas em relação ao quadro original); `track_id` começa em 1 e, como a permanência e o cruzamento são estados individuais de cada rastreamento, um detector sem rastreamento não pode alimentar as regras do hub; `session_id` muda a cada inicialização do processo, para que o hub possa identificar um dispositivo reiniciado e redefinir o estado de suas regras.

```json
{
  "version": "1.0",
  "device_id": "edge-sec-j4012-01",
  "stream_id": "camera_gate_north",
  "session_id": "sess_8f2a9c10",
  "timestamp": 1729000000.123,
  "detections": [
    {
      "track_id": 14,
      "class": "person",
      "confidence": 0.92,
      "bbox_norm": [0.42, 0.35, 0.58, 0.82]
    }
  ]
}
```

### O canal de envio de comandos de controle em tempo de execução

O limiar de confiança de um fluxo e as câmeras monitoradas por um detector podem ser alterados em tempo de execução sem reinicialização. Os comandos são enviados como `sensecraft.command/1` em `cmd/control` e recebem respostas `sensecraft.ack/1` em `cmd/ack`.

| `command` | `params` obrigatórios | Efeito |
|---|---|---|
| `set_conf_threshold` | `stream_id`, `conf_threshold` (0-1) | o detector do fluxo passa a operar com o novo limiar a partir do próximo quadro |
| `add_stream` | `stream_id`, `source`; opcionais: `name`, `rtsp_transport` | um novo fluxo é iniciado e aparece na próxima mensagem de status |
| `remove_stream` | `stream_id` | o fluxo é interrompido e deixa de aparecer na mensagem de status |

Semântica das confirmações:

- **`ok: true` significa que a alteração está em vigor**; uma alteração que só entra em vigor após a reinicialização recebe a confirmação `ok: false` com o motivo.
- **Solicitações e confirmações são associadas por `request_id`**; um `request_id` repetido é aplicado uma vez e confirmado duas vezes, para que um comando QoS 1 reenviado não adicione um fluxo duas vezes.
- **`applied` é a referência definitiva**: o detector informa o que realmente fez; `persisted` indica se a alteração foi gravada na configuração e permanece após uma reinicialização.
- **A ausência de resposta é considerada uma falha**: a camada REST do hub responde com 504. `cmd/control` é opcional, portanto, um detector sem o canal de controle ainda pode se conectar; um detector que implementa apenas alguns comandos confirma os demais com `ok: false`, indicando o recurso ausente.

### A API REST do hub

| Método | Caminho | Observações |
|---|---|---|
| GET | `/api/alerts` | Filtra por `state`, `device_id`, `stream_id`, `event_type`, `rule_name` e um intervalo de datas; 50 linhas por padrão, com as mais recentes primeiro. Com `after_id`, retorna IDs maiores em ordem crescente, para que uma reconexão WebSocket possa recuperar os dados pendentes |
| GET | `/api/alerts/export.csv` | O mesmo processamento de parâmetros, em CSV UTF-8 com BOM |
| PUT | `/api/rules/{device_id}/{stream_id}` | Salva regras; a revisão é incrementada |
| POST | `/api/rules/{device_id}/{stream_id}/simulate` | Envia um alerta marcado como simulado por toda a cadeia, ignorando o intervalo de espera e sem solicitar uma captura de imagem |
| PUT | `/api/devices/{device_id}/streams/{stream_id}/conf` | Reajusta o limiar, com a semântica 200 / 409 / 504 descrita acima |
| POST | `/api/devices/{device_id}/streams` | Adiciona um fluxo em tempo de execução; 201 em caso de sucesso |
| DELETE | `/api/devices/{device_id}/streams/{stream_id}` | Remove um fluxo |
| GET | `/api/devices/{device_id}/streams/{stream_id}/preview.jpg` | Proxy de pré-visualização de um único quadro, armazenado em cache por 1,5 s. Um dispositivo inacessível ou um corpo que não seja JPEG resulta em 502, não em uma imagem cinza de substituição |

Tudo, exceto `/api/health` e a rota de login, exige uma sessão baseada em cookie. A tabela de sessões é persistida, portanto, sessões que não expiraram permanecem válidas após a reinicialização do hub.

## Desempenho e dados medidos

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/suharvest/edge-security-kit" target="_blank">
        <strong>Veja o código-fonte e os arquivos Compose no GitHub</strong>
    </a>
</div>

### Temporização das regras

| Host de detecção | Erro de cruzamento de linha | Erro de zona restrita | Erro de permanência prolongada | Direção | Capturas de imagem |
|---|---|---|---|---|---|
| reComputer J40 Série (J4012, Orin NX 16GB) | 0,109-0,268 s | 0,090 s | 0,090-0,290 s | 8/8 corretas | 8/8 decodificáveis |
| reComputer RK3588 Série | 0,085-0,248 s | 0,056-0,057 s | 0,080-0,233 s | 8/8 corretas | 8/8 decodificáveis |
| reComputer R2000 Série (R2135-12, Hailo-8) | 0,006-0,189 s | 0,001 s | 0,004-0,200 s | 8/8 corretas | 8/8 decodificáveis |

Condições: os três hosts executaram a mesma fonte de referência H.264 de 1280x720 a 5 fps durante uma janela de observação de 130 s; o erro é a diferença entre o alerta e o instante de referência, com tolerância de +/-0,5 s. Nenhum host disparou um alerta na direção errada.

Para reproduzir: [edge-security-kit](https://github.com/suharvest/edge-security-kit).

| Métrica | Valor | Condições |
|---|---|---|
| Do quadro avaliado ao alerta armazenado | p50 **23,8 ms** / p95 206,2 ms | reComputer R2000 Série |
| Do quadro avaliado ao alerta armazenado | p50 **117,4 ms** / p95 297,0 ms | reComputer J40 Série |
| Alinhamento da trajetória (caixas normalizadas em relação à trajetória de referência) | média 0,00115, máximo 0,00298 | reComputer J40 Série |
| Alinhamento da trajetória (caixas normalizadas em relação à trajetória de referência) | média 0,00204, p95 0,00322, máximo 0,00463 | reComputer RK3588 Série |

### Vazão de fluxo único

| Host de detecção | Inferência p50 | p95 | Pipeline completo p50 | CPU do detector | RSS | Decodificação |
|---|---:|---:|---:|---:|---:|---|
| reComputer J40 Série (J4012, Orin NX 16GB) | 4,16 ms | 4,19 ms | 6,99 ms | 5,5% de um núcleo | 310 MB | NVDEC, confirmado no kernel |
| reComputer RK3588 Série | 36,2-44,5 ms | 55,8-56,2 ms | 38,1-46,3 ms | 16,4-17,9% de um núcleo | 214 MB | Rockchip MPP, confirmado no kernel |
| reComputer R2000 Série (R2135-12, Hailo-8) | 7,7 ms | 8,4 ms | 9,5 ms | 8,7-13,0% de um núcleo | 127-131 MB | Decodificação por software na CPU |

Condições: aquecimento de 30 s, seguido de uma amostra de 120 s; `inference_time_ms` e `pipeline_ms` são lidos dos campos das mensagens, com definições idênticas em todas as plataformas; a CPU é expressa como porcentagem de um núcleo em janelas de 5 s. O reComputer R2000 Série não possui decodificador H.264 por hardware, portanto, seus valores de pipeline completo e CPU incluem a decodificação por software: a coluna de inferência é comparável às dos outros dois hosts, mas a coluna de pipeline completo não é, e a diferença aumenta com a resolução. A latência medida em um ciclo de benchmark executado na velocidade máxima é otimista: o ciclo é 8% mais rápido que o pipeline real no Jetson e 6-66% mais rápido no RK3588. No reComputer RK3576 Série (`librknnrt.so` 2.3.2, `yolov8n_zoo_int8.rk3576.rknn`), a inferência de um único quadro na NPU foi medida em **59,2 ms**; a validação completa da vazão de múltiplos fluxos RTSP está em andamento.

Reproduza: [edge-security-kit](https://github.com/suharvest/edge-security-kit).

### Múltiplos fluxos

A série reComputer RK3588 foi avaliada com até 32 fluxos:

| Fluxos (720p a 5 fps) | Resultado |
|---|---|
| 16 | **Taxa integral da fonte**, pior p95 de 46,9 ms, NPU a 41% da capacidade de seus três núcleos, 1,4 dos oito núcleos da CPU, 7,3 GB de RAM livres |
| 24 | 119,9 inferências/s, quatro fluxos perdendo de um a três quadros; os três núcleos da NPU registraram 79,5 / 61,3 / 42,6% |
| 32 | 157 dos 160 solicitados entregues, quatorze fluxos perdem quadros, p50 da inferência sobe de 33 para 99 ms |

- **A RGA satura antes da NPU.** A perda de quadros com 32 fluxos corresponde a `RGA_BLIT fail` no redimensionador durante a decodificação, e a contagem de falhas por fluxo corresponde aos fluxos que perdem quadros. A decodificação por hardware nunca recorreu a uma alternativa; todos os 32 fluxos foram executados em `mppvideodec`.
- **Implantações com múltiplos fluxos são limitadas pela memória.** Processos recém-iniciados ocupam de 173 a 226 MB, mas ciclos de referência do rknnlite fazem um processo crescer: um detector que havia sido executado por dois dias ocupava 1839 MB, e dezesseis desses processos não cabem em 16 GB. Use o backend ctypes ou execute `gc.collect()` periodicamente para múltiplos fluxos.
- Dois detectores simultâneos são a maior configuração avaliada em um único hub compartilhado.

### Ambientes de execução e parâmetros principais

O ambiente de execução e o caminho de decodificação de cada host estão na tabela de hosts em "Hardware necessário". Parâmetros que alteram o comportamento da implantação:

- `require_hw_decode` (ativado por padrão) — o detector recusa a decodificação pela CPU. Se a página do dispositivo mostrar `sw` para a decodificação, isso significa que o parâmetro foi desativado.
- `conf_threshold` por fluxo (0-1, ajustável no painel durante a execução) — quando um modelo int8 produzir caixas adicionais de baixa confiança, aumente primeiro o limite e volte para fp16 somente se isso não for suficiente.
- `preview_advertise_host` — deve ser o endereço LAN do host para que o hub possa encaminhar um quadro da porta 8099; caso contrário, o fundo da página de regras fica cinza.

### Degradação conhecida

- O p50 da inferência da série reComputer RK3588 varia cerca de 8 ms entre execuções; o p95 é reproduzível.
- Quando o detector não consegue acompanhar o fluxo, o rastreador continua emitindo novos IDs de rastreamento e uma pessoa parada gera alertas repetidamente. Compare a taxa de detecção na página do dispositivo com a taxa de quadros da câmera.

## Fontes de dados e recursos

- O clipe de referência para a temporização das regras é composto por um script a partir de uma trajetória definida em segundos, de modo que os instantes reais de cruzamento e entrada sejam conhecidos antes da execução.
- A fonte de vídeo nas capturas de tela da bancada de trabalho é a fonte de teste de barras coloridas do repositório.
- O código de execução pode ser incorporado a um produto comercial, mas os modelos de detecção de pessoas mantêm seus próprios termos. Confirme se a licença dos pesos de detecção usados é adequada ao seu produto ou substitua o modelo por outro com licença compatível.
