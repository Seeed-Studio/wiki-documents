---
description: Gerencie um sistema de segurança Frigate NVR com várias câmeras usando uma única reCamera Pro — sem processamento de IA no host, pesquisa de rótulos personalizados com vocabulário aberto, vinculação entre câmeras e exportação de evidências com um clique.
title: Segurança com várias câmeras usando reCamera Pro e Frigate Link
keywords:
  - IA na borda
  - reCamera
  - Frigate
  - NVR
  - Frigate Link
image: https://files.seeedstudio.com/wiki/reCamera/recamera_banner.webp
slug: /recamera_pro_frigate_link
sidebar_position: 6
last_update:
  date: 12/28/2026
  author: Rick
createdAt: 2026-12-15T00:00:00.000Z
updatedAt: '2026-12-15'
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_frigate_link/
---

# Segurança com várias câmeras usando reCamera Pro e Frigate Link

Em uma configuração tradicional de segurança de código aberto, os fluxos de vídeo RTSP de todas as câmeras convergem para o host do Frigate NVR, que decodifica cada fluxo e executa a detecção de objetos em sua CPU, em uma GPU dedicada ou em uma TPU Coral. À medida que o número de câmeras aumenta, geralmente surgem três problemas:

- **Alto custo de processamento e hardware no host.** Mais câmeras significam mais inferências em tempo real. Um mini PC, NAS ou Raspberry Pi comum pode ter dificuldade para executar vários pipelines de detecção YOLO simultaneamente.
- **Classes de detecção limitadas a um modelo fixo.** Os modelos integrados do Frigate normalmente oferecem suporte a um conjunto fixo de classes COCO, como `person` e `car`. Reconhecer capacetes, fogo, uniformes de trabalho ou outros itens específicos geralmente exige treinar e implantar um modelo separado.
- **Vinculação entre câmeras e coleta de evidências trabalhosas.** Depois que a câmera principal detecta uma anomalia, ainda é necessário procurar imagens do mesmo período nas câmeras do corredor, do armazém e em outras câmeras relacionadas e, em seguida, exportar cada gravação individualmente.

Com a NPU integrada (RV1126B) e o App Center v2 da Seeed Studio reCamera Pro, apresentamos o **Frigate Link** (`frigate-link`), um aplicativo leve de integração. A reCamera Pro executa a detecção por IA localmente em seu próprio fluxo de vídeo. O Frigate Link encaminha os resultados da detecção ao Frigate e aciona eventos vinculados em outras câmeras RTSP configuradas, permitindo gravação sincronizada e exportação de várias câmeras.

O que você obtém:

- **Nenhuma inferência de IA no host (`detection_fps = 0.0`).** A detecção de objetos é executada na NPU de borda da reCamera Pro. O host do Frigate desativa a detecção (`detect.enabled: false`) e cuida apenas do encaminhamento de vídeo e da retenção das gravações.
- **Assinatura de várias fontes de detecção.** O Frigate Link se conecta ao Result Hub v2 local da reCamera Pro. Ele oferece suporte aos modelos de detecção RKNN integrados (por exemplo, `yolox_s`), bem como a aplicativos do App Center, como detecção com vocabulário aberto, detecção de quedas, detecção de EPI, detecção de objetos e detecção acústica.
- **Uma câmera aciona, várias câmeras acompanham, evidências com um clique.** Quando o canal principal da reCamera Pro emite um alerta, o Frigate salva uma captura com as caixas de detecção desenhadas na borda e pode acionar eventos vinculados em câmeras RTSP comuns (Hikvision, Dahua etc.) para manter as gravações do mesmo período. Após o término do evento, as gravações relacionadas são automaticamente agrupadas em um caso de exportação com várias câmeras.
- **Operação leve com novas tentativas quando estiver offline.** O `frigate-link` é implementado com a biblioteca padrão do Python; ele recebe resultados de detecção e envia solicitações de vinculação pela CPU. Oferece suporte a HTTP na LAN (`:5000`) e HTTPS com autenticação JWT (`:8971`), inclui uma fila integrada de novas tentativas offline (RetrySpool) e aplica alterações de configuração em tempo real.

## Arquitetura e funcionamento

O fluxo de vinculação consiste em três etapas:

1. **Fluxos de vídeo desacoplados da IA.** A reCamera Pro e as outras câmeras enviam seus fluxos RTSP para o go2rtc do Frigate. O host do Frigate desativa a detecção de objetos (`detect.enabled: false`) e mantém apenas o buffer de gravação e capturas com baixa taxa de quadros (`fps: 2`).
2. **Confirmação por filtragem de múltiplos quadros.** O `frigate-link` assina os resultados de detecção do Result Hub v2 local, filtra fontes e classes de acordo com sua configuração e confirma as detecções em uma janela deslizante. Por exemplo, resultados com confiança de pelo menos 0,5 devem ocorrer em pelo menos 3 quadros em 3 segundos antes que um alerta seja acionado.
3. **Vinculação entre câmeras e arquivamento de evidências.**
   - Quando um alerta é acionado, o Frigate Link cria um evento manual para a câmera principal, desenha as caixas de detecção da borda na captura por meio de `draw.boxes` e cria eventos vinculados para as câmeras comuns associadas.
   - Quando o alvo desaparece e o período de espera sem atividade (`cooldown_sec`) termina, ou o evento atinge sua duração máxima (`max_event_sec`), o Frigate Link encerra os eventos em todos os canais e registra um resumo do evento com um marcador de origem (`sub_label`).
   - Após aguardar a gravação dos segmentos de vídeo no disco (`export_post_sec`), o Frigate Link chama `POST /api/exports/batch` para agrupar as gravações de várias câmeras em um único caso de evidências.

## Pré-requisitos

### Hardware

| Dispositivo | Descrição |
| --- | --- |
| Seeed Studio reCamera Pro | A câmera principal de IA na borda (RV1126B com NPU integrada) |
| Host do Frigate NVR | Qualquer host Linux, mini PC ou NAS compatível com Docker (não é necessária uma GPU ou TPU dedicada) |
| Câmeras comuns vinculadas (opcional) | Qualquer câmera de rede RTSP tradicional (por exemplo, Hikvision, Dahua) usada para demonstrar a gravação vinculada entre câmeras |

### Software

- **Firmware da reCamera Pro:** V1.3.x ou posterior (necessário para o App Center v2 e o Result Hub v2).
- **Frigate NVR:** recomenda-se a versão 0.18.3 ou posterior (necessária para a exportação de evidências de várias câmeras com `POST /api/exports/batch` e atualizações de configuração em tempo real).
- **Aplicativo do App Center:** `frigate-link`.

## Etapa 1: Ativar a transmissão RTSP e a detecção na borda

### 1.1 Obter a URL do fluxo RTSP e adicionar a câmera ao Frigate

Ative a transmissão RTSP na reCamera Pro e adicione o fluxo como uma câmera no Frigate seguindo o guia da Wiki da Seeed Studio: [Conectar a reCamera Pro ao Frigate](https://wiki.seeedstudio.com/pt-br/recamera_pro_frigate/).

### 1.2 Ativar os aplicativos de detecção no dispositivo

Ative os aplicativos de detecção necessários para seu cenário. O `frigate-link` pode assinar várias fontes ao mesmo tempo, com regras de acionamento separadas para cada fonte.

- **Inferência integrada de modelo de IA (`builtin`):** detecta as 80 classes comuns do COCO, como `person` e `car`. Certifique-se de que o aplicativo esteja em execução com um modelo carregado (por exemplo, `yolox_s.rknn`) e ajuste a frequência de inferência em **Inference Configuration**, se necessário.

  <div align="center"><img width={400} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/ai-model-inference-card.png" alt="AI Model Inference app card running with yolox_s.rknn" /></div>

  <div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/ai-inference-config.png" alt="Inference Configuration dialog: enable inference, running model and inference FPS" /></div>

- **Detecção com vocabulário aberto (`open-vocabulary`):** inicie o Open Vocabulary Detection no App Center e insira o vocabulário personalizado conforme necessário, por exemplo, `helmet`, `cup`, `person` ou `fire`, `smoking`.

  Se o aplicativo ainda não estiver instalado, abra **App Store** no App Center, encontre **Open Vocabulary Detection** e clique em **Install**:

  <div align="center"><img width={400} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/ov-store-install.png" alt="Open Vocabulary Detection card in the App Store with Install button" /></div>

  Revise as permissões solicitadas, marque **I reviewed and approve these permissions** e clique em **Confirm install**:

  <div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/ov-install-permissions.png" alt="Install store app dialog: review and approve permissions before Confirm install" /></div>

  Aguarde até que o cartão mostre **Installed** e inicie o aplicativo pelo App Center:

  <div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/ov-store-installed.png" alt="App Store showing Open Vocabulary Detection installed" /></div>

  Abra **Application configuration** no cartão do aplicativo, insira seu vocabulário em **Detection vocabulary** (nomes em inglês separados por vírgulas) e clique em **Save**. O aplicativo em execução recarrega o novo vocabulário em tempo real:

  <div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/open-vocabulary-config.png" alt="Open Vocabulary Detection configuration: detection vocabulary helmet, cup, fire saved and reloaded live" /></div>

- **AcousticsLab:** colete suas próprias amostras de som e treine um modelo; o aplicativo gera um rótulo correspondente para cada som reconhecido.

A loja do App Center oferece mais aplicativos. De acordo com o tipo de vinculação, eles se dividem em três categorias: aplicativos **baseados em eventos** (por exemplo, detecção de quedas), **baseados em classes de alvos** (por exemplo, detecção de objetos YOLO) e **baseados em condições de atributos** (por exemplo, análise facial de clientes).
## Etapa 2: Instalar e configurar o Frigate Link

### 2.1 Enviar e iniciar o aplicativo

1. Abra a interface web da reCamera Pro e acesse **App Center**.
2. Clique em **Upload app**, escolha o pacote `frigate-link-0.3.10-arm64.tar.gz` na janela **Upload and install an app**, revise as informações do aplicativo e as permissões necessárias e confirme a instalação.

   <div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/app-upload-dialog.png" alt="Upload and install an app dialog: choose a tar.gz application package" /></div>

3. Encontre **Frigate Link** (ponte de vinculação de várias câmeras do Frigate) na lista de aplicativos e clique em **Start**.

   <div align="center"><img width={400} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/frigate-link-start.png" alt="Frigate Link app card in Stopped state with Start button" /></div>

   Após a inicialização, o cartão mostra **Running**:

   <div align="center"><img width={400} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/frigate-link-running.png" alt="Frigate Link app card running after start" /></div>

4. Clique em **Application configuration** no cartão do aplicativo para abrir a janela de configuração.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/app-center-config.png" alt="Frigate Link application configuration window in App Center" /></div>

### 2.2 Referência de configuração

A janela de configuração é dividida em três grupos. Os parâmetros marcados como **Live** são aplicados automaticamente assim que você salva; os parâmetros marcados como **Restart** exigem a reinicialização do aplicativo.

**(1) Conexão com o VMS Frigate**

| Parâmetro | Descrição | Recomendação / Exemplo | Aplicação |
| --- | --- | --- | --- |
| URL do servidor Frigate (`frigate_url`) | Endereço raiz do serviço Frigate (HTTP `:5000` ou HTTPS `:8971`) | `http://<FRIGATE_HOST>:5000` ou `https://<FRIGATE_HOST>:8971` | Em tempo real |
| Nome de usuário / senha do Frigate | Necessário apenas ao conectar-se ao HTTPS autenticado `:8971`; deixe em branco para a LAN `:5000` | `admin` / `<password>` | Em tempo real |
| Verificar certificado TLS HTTPS (`verify_tls`) | Valida o certificado TLS; mantenha desativado se `:8971` usar um certificado autoassinado | `false` | Em tempo real |
| Tempo limite da solicitação HTTP (s) | Tempo limite para solicitações à API | `5.0` | Em tempo real |
| Limite da fila de novas tentativas offline (MiB) | Capacidade máxima em disco local da fila de novas tentativas usada quando o Frigate está offline ou reiniciando | `32` | Reinicialização |

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/frigate-vms-connection.png" alt="Frigate Link configuration: Frigate VMS Connection group" /></div>

**(2) Vinculação de câmeras e exportação forense**

| Parâmetro | Descrição | Recomendação / Exemplo | Aplicação |
| --- | --- | --- | --- |
| Nome da câmera principal no Frigate (`self_camera_name`) | O nome do canal desta reCamera Pro no `config.yml` do Frigate | `entrance_recam` | Imediata |
| Nomes das câmeras vinculadas (`linked_cameras`) | Outros nomes de canais do Frigate a vincular para gravação e exportação forense (separados por vírgulas; pode ficar vazio) | `corridor_ipc` | Imediata |
| Tempo de pré-captura (s) (`pre_capture_sec`) | Quantos segundos de gravação incluir antes do início do evento | `5` | Imediata |
| Exportar automaticamente caso forense multicâmera (`auto_export_case`) | Agrupa automaticamente um caso forense multicâmera após o término do evento | `true` | Imediata |
| Atraso de gravação em disco antes da exportação após o evento (s) (`export_post_sec`) | Tempo de espera após o término do evento para que os segmentos de gravação sejam gravados em disco antes de iniciar a exportação | `6.0` | Imediata |

**(3) Result Hub e regras de acionamento**

| Parâmetro | Descrição | Recomendação / Exemplo | Aplicação |
| --- | --- | --- | --- |
| URL WebSocket do Result Hub v2 | Endereço local de assinatura do Result Hub v2 (mantenha o padrão) | `ws://127.0.0.1:8125` | Reinicialização |
| Filtro de fontes (aplicativos em execução) (`source_filter`) | Caixas de seleção múltipla nativas: lista automaticamente os aplicativos de IA em execução no momento (por exemplo, AI Model Inference e Open Vocabulary Detection). Marque as fontes que deseja assinar; se nenhuma estiver marcada, todas as fontes serão recebidas por padrão | Marque AI Model Inference e Open Vocabulary Detection | Imediata |
| Rótulos de destino (`target_labels`) | Seletor vinculado de classes da origem: exibe automaticamente uma linha por aplicativo marcado e obtém as classes atualmente compatíveis com o modelo de origem para uma seleção de segundo nível (por exemplo, `helmet`, `cup`, `person` para vocabulário aberto ou as 80 classes COCO para o modelo integrado). Você também pode marcar `All (*)` para aceitar todas as classes desse aplicativo | Por exemplo, `person` para AI Model Inference; `helmet`, `cup` para Open Vocabulary Detection | Imediata |
| Pontuação mínima de confiança (`min_score`) | Limite mínimo de confiança para acionar um alerta | `0.45` ~ `0.55` | Imediata |
| Detecções para confirmação / janela deslizante (s) | Confirmação para evitar acionamentos espúrios: o número especificado de quadros deve conter detecções dentro da janela deslizante antes que o alerta seja oficialmente acionado | 3 quadros / `3.0` s | Imediata |
| Tempo de ausência antes de encerrar o evento (s) | Por quanto tempo o alvo deve permanecer ausente antes que o evento seja encerrado automaticamente | `8.0` ~ `10.0` s | Imediata |
| Duração máxima de um único incidente (s) | Limite máximo para um único evento quando um alvo estacionário permanece por muito tempo (evita eventos intermináveis) | `60` ~ `90` s | Imediata |

Clique em **Save** no canto inferior direito para salvar a configuração.

### 2.3 Exemplos de regras de vinculação

**Aplicativos de classe de alvo.** Marque uma ou mais classes de alvo. Quando um resultado de detecção corresponder a uma classe selecionada, alertas e capturas de imagem serão gerados de acordo com a regra.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/rule-target-class.png" alt="Target-class linkage rule: selecting object classes such as person or helmet" /></div>

**Aplicativos de tipo de evento.** Tomando Motion Detection e Fall Detection como exemplos: o evento é determinado pelo próprio aplicativo. Assim que o Frigate Link recebe um evento de borda selecionado, ele é acionado diretamente por esse evento.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/rule-event.png" alt="Event-type linkage rule: motion and fall edge events" /></div>

**Aplicativos de condição de atributo.** Tomando a análise facial de clientes como exemplo: você pode combinar atributos como faixa etária e gênero e inserir o rótulo do evento a ser enviado ao Frigate. Quando um único resultado satisfaz todas as condições selecionadas, o alerta e a captura de imagem são acionados.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/rule-attribute.png" alt="Attribute-condition linkage rule: combining age and gender attributes with a custom Frigate event label" /></div>

No Frigate, você pode então pesquisar os eventos e as capturas de imagem correspondentes pelo rótulo personalizado do evento.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/frigate-label-search.png" alt="Searching Frigate events by a custom label" /></div>

## Etapa 3: Verificar e pesquisar por rótulo

Após a configuração, mantenha uma pessoa ou um alvo personalizado (por exemplo, um capacete ou um copo) diante da lente da reCamera Pro por alguns segundos e abra a interface web do Frigate para verificar os resultados da vinculação.

### 3.1 Review: filtrar gravações de alertas por rótulo personalizado

Abra a página **Review** na navegação à esquerda do Frigate. A linha do tempo marca os alertas em vermelho; você pode ver alertas do mesmo período tanto no canal principal `entrance_recam` quanto no canal vinculado `corridor_ipc`.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/review-timeline.png" alt="Frigate Review timeline with red alert markers on primary and linked channels" /></div>

Clique em **Filter** no canto superior direito para abrir o filtro de rótulos.

- Depois que um rótulo de vocabulário aberto configurado na reCamera Pro (por exemplo, `helmet`, `cup`, `fire`) for acionado com sucesso pela primeira vez, o Frigate Link registrará o rótulo em segundo plano, sem reinicialização, para que ele apareça automaticamente na lista de filtros.
- Selecione `helmet` ou outro rótulo personalizado para filtrar as gravações de alertas desse rótulo.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/review-filter.png" alt="Frigate Review label filter with custom open-vocabulary labels" /></div>

### 3.2 Explore: navegar pelas capturas de imagem e suas gravações

Abra a página **Explore** na navegação à esquerda do Frigate para visualizar as capturas de imagem com rótulos e os clipes de gravação correspondentes.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/explore.png" alt="Frigate Explore page with labeled snapshots" /></div>

Filtre os eventos na parte superior da página por **Label** (por exemplo, `helmet`, `person`) ou **Sub Label**.

- Os eventos no canal principal exibem um rótulo como `Helmet (open-vocabulary: Helmet)`, e a captura de imagem apresenta sobrepostas as caixas de detecção geradas pela reCamera Pro.
- Os eventos nas câmeras vinculadas exibem um rótulo como `Helmet (open-vocabulary: helmet (linked:entrance_recam))`. Abra o evento para visualizar a gravação e a captura de imagem do mesmo período.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/explore-linked-events.png" alt="Explore page showing linked-camera events with sub labels" /></div>

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/linked-event-recording.png" alt="Linked camera event with recording and snapshot from the same period" /></div>

Expanda os detalhes do evento para ver o aplicativo de origem, o pico de confiança, a duração, a contagem de quadros com detecção, os canais vinculados e muito mais.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/event-details.png" alt="Event details: source app, peak confidence, duration, hit frames and linked channels" /></div>

Nos detalhes do evento, selecione **View in History** para ir até o ponto da gravação em que o alerta ocorreu e revisar as imagens anteriores e posteriores a ele.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/view-in-history.png" alt="View in History jumps to the alert position in the recording" /></div>

Na página **History**, arraste a linha do tempo para ver um contexto mais completo da gravação. Neste exemplo, as gravações de alertas e eventos de detecção são mantidas por 30 dias, enquanto as gravações contínuas são mantidas por 3 dias. O Frigate exclui automaticamente as gravações expiradas; os períodos de retenção podem ser configurados no Frigate.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/history-timeline.png" alt="Frigate History timeline with alert and continuous recording retention" /></div>

### 3.3 Export: baixar gravações forenses multicâmera

Após o término do evento e o decurso do tempo de espera para gravação em disco (6 segundos por padrão), abra a página **Export** na navegação à esquerda do Frigate.

A duração de cada gravação exportada é determinada conjuntamente pela duração do evento, pelo tempo de pré-captura e pelo atraso de gravação em disco antes da exportação após o evento.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/export.png" alt="Frigate Export page listing multi-camera forensic cases" /></div>

O caso gerado automaticamente organiza as gravações MP4 da visualização principal da reCamera Pro e de cada câmera vinculada dentro do mesmo intervalo de tempo, por exemplo, `Edge helmet @ entrance_recam (20261203-120000Z)`.

Clique no botão de download do caso para exportar esse conjunto de gravações forenses de várias câmeras.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/case-download.png" alt="Downloading a multi-camera forensic Case" /></div>

### 3.4 Métricas do sistema: observar o uso de recursos computacionais do host

Abra a página **System Metrics** do Frigate para inspecionar a carga do host.

- O **Detection FPS é 0.0** no host, confirmando que a detecção de objetos é realizada inteiramente no dispositivo de borda.
- No cenário de gravação multicanal em 4K / 1080p deste exemplo, o uso de CPU e memória no host de baixo consumo permanece baixo.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/system-metrics.png" alt="Frigate System Metrics showing Detection FPS 0.0 and low host CPU and memory usage" /></div>

## Perguntas frequentes

### P1: O Frigate tem capturas de imagem, mas não há alertas em Review nem gravações exportáveis. Por quê?

Primeiro, verifique se a gravação está ativada para a câmera no Frigate (`record.enabled: true`). No Frigate 0.18 ou posterior, o ReviewSegmentMaintainer exige que a gravação esteja ativada no canal para gerar alertas e clipes de vídeo. Se você quiser manter apenas as gravações de eventos, mantenha `record.enabled: true`, defina `record.continuous.days` e `record.motion.days` como `0` e mantenha a configuração de pré-captura de 5 segundos para eventos.

### P2: Depois de adicionar novas palavras de vocabulário aberto (por exemplo, empilhadeira, fumando), preciso editar manualmente a configuração do Frigate?

Não.

- Depois que uma nova palavra for acionada pela primeira vez, você poderá consultar os eventos correspondentes na página Explore ou por meio de `/api/events?label=<custom-word>`.
- Para que o novo rótulo apareça no filtro Review, a conexão do Frigate Link precisa de permissões de configuração — por exemplo, use a porta `:5000` da LAN ou uma conta `admin` na porta `:8971`. O `frigate-link` v0.3.10 registra novos rótulos em segundo plano e os armazena em cache. Com uma conta restrita, o registro de alertas e a pesquisa no Explore continuam funcionando.

### P3: O Frigate usa um certificado autoassinado em HTTPS na porta :8971. Como faço a conexão?

No grupo **Frigate VMS Connection** do `frigate-link`:

1. Defina a URL do servidor Frigate como `https://<FRIGATE_HOST>:8971`.
2. Preencha o nome de usuário e a senha do Frigate. O cliente chama `/api/login` para obter um JWT e o renova automaticamente quando o token expira ou uma resposta 401 é recebida.
3. Se o Frigate usar seu certificado autoassinado padrão, desative **Verify HTTPS TLS certificate**.

### P4: O que acontece com os alertas e as tarefas de exportação quando o Frigate reinicia ou a rede cai brevemente?

Em falhas temporárias, como respostas 503 ou tempos limite de conexão, o `frigate-link` grava os eventos ou as solicitações de exportação pendentes em seu diretório local de dados do aplicativo por meio da fila de novas tentativas offline (RetrySpool). Quando o Frigate se recupera, o aplicativo reenvia essas solicitações.

### P5: O Frigate Link ocupa a NPU da reCamera Pro ou afeta a taxa de quadros da inferência?

O `frigate-link` declara `needs_model: false` e `needs_frames: false` em seu manifesto. Ele é uma ponte leve de WebSocket/HTTP que processa resultados de detecção e solicitações de integração na CPU, com impacto insignificante na taxa de quadros da inferência de IA na borda.

### P6: Por que o Fall Detection oferece apenas "fall"? Uma queda precisa de confirmação em vários quadros?

O aplicativo de detecção de quedas usa resultados `person` para localizar o corpo e analisar a postura e, após a confirmação, emite um evento de borda `fall`. O Frigate Link oferece a opção `fall` em "Events & other results" e é acionado diretamente quando recebe o evento de borda correspondente. Os eventos `motion` do Motion Detection seguem o mesmo fluxo.

### P7: A análise facial de clientes exige o preenchimento de todos os atributos?

Adicione apenas as condições que forem relevantes para você. Por exemplo, uma única condição "faixa etária igual a 20–29" pode ser salva separadamente. Em uma mesma regra, todas as condições selecionadas devem ser atendidas pelo mesmo resultado de detecção. Se quiser que qualquer uma de duas condições acione o evento, crie duas regras separadas e atribua a elas o mesmo rótulo de evento do Frigate.

### P8: Qual é a duração das gravações de várias câmeras exportadas automaticamente?

A janela de exportação se estende do período de pré-captura antes do início do alerta até o buffer de finalização após o encerramento do alerta. Os valores padrão são 5 segundos de pré-captura e 6 segundos após o término. Se um evento durar 20 segundos do acionamento ao encerramento, todas as câmeras solicitarão a mesma janela de aproximadamente 31 segundos. A duração real depende dos segmentos de gravação armazenados por cada câmera.

### P9: Quais são as regras de retenção para gravações contínuas, gravações de eventos do Review e arquivos de exportação?

As gravações contínuas e as gravações de eventos do Review são removidas de acordo com as respectivas configurações de retenção de gravações do Frigate. As gravações de eventos incluem a janela do alerta ou da detecção, além dos períodos configurados de pré e pós-captura. Os arquivos exportados são mantidos até que você os exclua na página Export.

### P10: Depois de reduzir o número de dias de retenção das gravações, por que ainda consigo assistir a gravações antigas?

Primeiro, verifique se a gravação coincide com um evento do Review — esses clipes ainda são protegidos pelo período de retenção de eventos. No Frigate 0.18.3-a19e23a usado neste teste, também é necessário reiniciar o Frigate após alterar os dias de retenção para que a tarefa de limpeza em segundo plano aplique as novas configurações. As gravações contínuas expiradas são então excluídas nos ciclos de limpeza seguintes.

### Exportar logs e entrar em contato com o suporte

Se você encontrar um problema que não consiga resolver, colete os logs e os dados do aplicativo `frigate-link` na reCamera Pro e envie-os ao suporte técnico da Seeed.

<!-- TODO: confirm frigate-link log path -->

```bash
# 1) Pack the frigate-link app data directory and logs on the device
#    (adjust the path if your firmware stores app data elsewhere)
ssh recamera@<device-ip> \
  "tar -czf /tmp/frigate-link-logs.tar.gz -C /userdata/frigate-link logs data"

# 2) Pull the archive back to your computer
scp recamera@<device-ip>:/tmp/frigate-link-logs.tar.gz .
```

Envie o arquivo por e-mail junto com:

- Uma descrição do problema: o que você fez, o que aconteceu e o que esperava;
- O modelo do hardware e a versão do firmware (firmware da reCamera Pro, versão do Frigate e versão do `frigate-link`).

Envie tudo para **techsupport@seeed.io**.

## Recursos

- [Documentação oficial do Frigate NVR](https://docs.frigate.video/)
- [Wiki da Seeed Studio — documentação oficial da reCamera](https://wiki.seeedstudio.com/pt-br/)
- [Conectar a reCamera Pro ao Frigate](https://wiki.seeedstudio.com/pt-br/recamera_pro_frigate/)

Se você encontrar problemas durante o uso ou tiver novos cenários de integração de várias câmeras para compartilhar, participe da discussão no fórum da comunidade Seeed Studio ou na comunidade de desenvolvedores do Discord.

## Suporte técnico e discussão sobre produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" class="button_forum"></a>
  <a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
