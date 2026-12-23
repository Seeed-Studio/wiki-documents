---
title: Detecção de parafusos ausentes no Jetson Orin para montagem de braços robóticos
description: "Veja como uma câmera PoE e o NVIDIA Jetson Orin NX verificam 52 posições de parafusos em um braço robótico usando estimativa de pose, recortes em resolução total e votação entre quadros."
keywords:
  - NVIDIA Jetson Orin NX
  - detecção de parafusos ausentes
  - inspeção visual industrial
  - TensorRT
  - YOLOv8-Pose
  - reComputer Industrial J4012
tags:
  - Visão Computacional
  - Industrial
  - TensorRT
  - Jetson
  - reComputer
slug: /jetson/industrial-screw-inspection
draft: false
image: https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/assembly-inspection-cover.gif
last_update:
  date: 12/09/2026
  author: zibo
createdAt: '2026-12-08'
updatedAt: '2026-12-08'
url: https://wiki.seeedstudio.com/pt-br/jetson/industrial-screw-inspection/
---

# Detecção de parafusos ausentes no Jetson Orin para montagem de braços robóticos

<img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/assembly-inspection-cover.gif" alt="Animated inspection screen showing the live SO-ARM, a magnified screw position, and a prompt to tilt the arm for a clearer view." width={960} height={494} style={{display: 'block', maxWidth: '100%', height: 'auto'}} />


## Introdução

Antes de um braço robótico SO-ARM branco sair da nossa bancada de montagem, alguém precisa verificar 52 pequenos parafusos, 26 de cada lado. Sob a iluminação intensa da oficina, o reflexo no plástico branco facilita deixar passar um parafuso ausente após a inspeção de dezenas de unidades. Uma grande máquina de inspeção com várias câmeras ocupa espaço demais em uma bancada de produção em pequenos lotes, então adicionamos uma câmera PoE e um **reComputer Industrial J4012 equipado com NVIDIA Jetson Orin NX** diretamente à mesa existente.

O operador simplesmente coloca o braço sobre a mesa, deixa o sistema verificar um lado e o vira para verificar o outro. No Jetson, nosso fluxo de **inspeção visual assistida por IA** localiza automaticamente cada furo de parafuso e o verifica em resolução total ao longo de vários quadros. Em reproduções de referência, o primeiro furo é confirmado em cerca de um segundo.

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/operator-workflow-wide.webp">
    <picture>
      <source media="(max-width: 600px)" srcSet="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/operator-workflow-mobile.webp" />
      <img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/operator-workflow-wide.webp" alt="Three views of the SO-ARM inspection: place the arm on the bench, check the first side with a screw close-up, then turn it over. The final panel shows 52/52." width={960} style={{display: 'block', maxWidth: '100%', height: 'auto'}} />
    </picture>
  </a>
</figure>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Industrial-J4012-p-5684.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
  </a>
</div>

## Pré-requisitos

- **[reComputer Industrial](https://www.seeedstudio.com/reComputer-Industrial-J4012-p-5684.html)** com JetPack 6.2.1 (a versão usada neste caso)
- Uma câmera industrial PoE
- Monitor HDMI para a interface de inspeção ao vivo

## Conexão do hardware
:::note
A porta `LAN1` do reComputer Industrial fornece alimentação PoE nativa e vídeo por um único cabo Ethernet, enquanto a `LAN2` se conecta à rede local.
:::

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/hardware-connections.webp"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/hardware-connections.webp" alt="SO-ARM inspection bench showing the camera’s PoE jack and the reComputer Industrial J4012 connections for LAN1 with PoE, HDMI display output and DC power input." width={960} style={{maxWidth: '100%', height: 'auto'}} /></a>
</figure>

## Arquitetura técnica

<figure style={{margin: '1.25rem 0', overflowX: 'auto'}}>
  <a style={{display: 'block', minWidth: 740}} href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/screw-inspection-architecture-v3.svg"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/screw-inspection-architecture-v3.svg" alt="The PoE camera feeds a live preview and a Jetson Orin NX inspection path. YOLO locates holes, full-resolution crops are checked and classified, and votes across frames update the operator display." width={1040} height={310} style={{display: 'block', width: '100%', minWidth: 740, height: 'auto'}} /></a>
</figure>

Uma câmera PoE alimenta tanto a visualização ao vivo quanto o fluxo de inspeção no Jetson Orin. O fluxo localiza cada furo de parafuso, verifica sua imagem em vários quadros e exibe o resultado ao lado da visualização ao vivo.

### 1. Captura de quadros e visualização ao vivo

Um serviço local de quadros decodifica uma única vez o fluxo RTSP H.265 da câmera PoE (~20 fps) e identifica cada quadro com um número de sequência. O caminho de visualização envia uma imagem redimensionada para que os marcadores dos furos acompanhem imediatamente o movimento do braço. O caminho de verificação busca o quadro correspondente, sem compressão, em orientação retrato e resolução de **1440 × 2560**, pelo ID de sequência quando precisa recortar um furo.

### 2. Localização de furos por grupo local de peças

O **YOLOv8n-Pose** encontra **9 pequenos grupos locais de furos por lado** (de 1 a 5 furos por caixa), para que cada parafuso mantenha um ID fixo. Quando a garra gira, seus furos se movem juntos sem afetar os elos ou a base, e os elos longos são divididos em caixas ajustadas às placas das extremidades para que os centros previstos dos furos permaneçam precisos. Se a inclinação ou uma obstrução ocultar um grupo, o Jetson executa uma rápida passagem local alternativa usando vistas de referência.

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/local-hole-groups.png"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/local-hole-groups.png" alt="Nine boxes labeled G1 through G9 group the marked hole centers on the gripper, link ends, brackets, and base of the SO-ARM." width={640} style={{maxWidth: '100%', height: 'auto'}} /></a>
</figure>

### 3. Recorte em resolução nativa e verificações de qualidade

O Jetson mapeia cada centro de furo de volta ao quadro em orientação retrato de **1440 × 2560** e dimensiona o recorte ao redor da borda, usando os furos próximos para limitar sua extensão. Ele verifica a exposição e a nitidez e, em seguida, redimensiona os recortes utilizáveis para **96 × 96** pixels para classificação.

Se um fio ou reflexo bloquear o furo (como `L20` no lado esquerdo), o sistema não tenta adivinhar. Ele estima a região a partir dos furos próximos dentro de uma **caixa-guia tracejada** e desativa a confirmação manual até que o operador vire o braço para obter uma visão clara.

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/review-l20-en.png"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/review-l20-en.png" alt="The screen flags L20 as unclear. A yellow dashed box below a servo wire marks the estimated area, and a prompt asks the operator to turn the hole toward the camera." width={760} style={{maxWidth: '100%', height: 'auto'}} /></a>
</figure>

### 4. Classificação de parafusos por furo

Todos os recortes utilizáveis de `96 × 96` de um lado (até 26 furos) são processados juntos em um único lote por um classificador leve **MobileNetV3-Small** no TensorRT.

Como alguns furos ficam em cavidades profundas ou bem próximos aos fios dos servos, uma única regra universal não é suficiente para todas as posições. Durante o treinamento local no Jetson, o modelo combina uma decisão compartilhada de *instalado ou ausente* com um pequeno ajuste por furo para as posições mais difíceis e, na exportação, reúne ambos em uma única camada para que a inferência não tenha custo adicional. Resultados com baixa confiança e ângulos desfavoráveis permanecem em revisão, em vez de serem adivinhados.

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/missing-r22.webp"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/missing-r22.webp" alt="The screen flags R22 as possibly missing a screw. A line connects its position on the arm to a close-up of the empty pocket beside two screw heads." width={760} style={{maxWidth: '100%', height: 'auto'}} /></a>
</figure>

### 5. Confirmação em vários quadros e retorno ao operador

Cada furo mantém um histórico móvel de votos de até **cinco quadros nativos distintos em cinco segundos** (reutilizar a mesma exposição não adiciona um voto). Um furo é confirmado no quarto voto concordante, desde que pelo menos um deles venha de uma passagem completa de localização; qualquer voto contrário mantém a verificação em aberto.

Os marcadores verdes confirmados permanecem fixados ao braço em inspeção para que leves tremores das mãos não os façam voltar a amarelo. Após a confirmação dos primeiros 26 furos, o operador vira o braço. A estação mantém os resultados do primeiro lado e exibe **52/52** quando todos os 26 furos do segundo lado são confirmados. A remoção do braço aciona a verificação calibrada de bancada vazia e encerra a sessão.

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/both-sides-confirmed.webp"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/both-sides-confirmed.webp" alt="A green check beside the live arm view reads “52 holes confirmed.” The screen asks the operator to remove the arm to start the next check." width={760} style={{maxWidth: '100%', height: 'auto'}} /></a>
</figure>

## Otimização e testes de desempenho do TensorRT no Jetson

Para manter a localização e a classificação dos 26 furos rápidas o suficiente para a janela de votação de 5 segundos no **reComputer Industrial J4012 (Jetson Orin NX 16 GB, 40 W)**, a estação executa ambas as redes neurais na GPU.

1. Execute o mecanismo de pose diretamente pelo **TensorRT 10 FP32**, em vez de usar um invólucro Python.
2. Agrupe até 26 recortes de furos em uma única passagem do MobileNetV3 com **TensorRT FP32** e execute as verificações de brilho apenas dentro de cada pequeno recorte de furo, em vez de na imagem inteira.
3. Acione o refinamento SIFT somente quando um grupo de furos estiver ausente ou bloqueado e execute a correspondência de características na GPU.
4. Mantenha os serviços de depuração ociosos desativados no host de produção para que os núcleos da CPU fiquem livres para a decodificação de quadros e a transmissão da interface.

:::tip Evite gargalos de CPU em fluxos com vários quadros
No teste de desempenho em lote, o fluxo otimizado classificou 26 recortes de furos em uma mediana de **17,2 ms**, contra **143,2 ms** na configuração de referência. Uma verificação de equivalência separada não encontrou nenhuma mudança de classe entre 5.256 recortes salvos em campo.
:::

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/jetson-trt-performance.svg"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/jetson-trt-performance.svg" alt="Median batch classification time rises from 2.7 ms for one hole to 17.2 ms for 26. A full pass takes 0.25–0.28 s. In replay, the first confirmation takes about 1 s and none of 36 missing-screw checks falsely passes." width={920} style={{maxWidth: '100%', height: 'auto'}} /></a>
</figure>

| Métrica | Medição no reComputer Industrial J4012 (40 W, FP32) | Observações |
| --- | --- | --- |
| Classificação em lote de 26 furos (mediana) | **17,2 ms** | Um único lote na GPU com TensorRT (~0,66 ms/furo) |
| Verificação completa (mediana) | **0,25–0,28 s** | Localização, recorte nativo, controle de qualidade e classificação |
| Primeiro furo confirmado | **~1,0 s** | Quatro quadros concordantes em uma janela de cinco quadros, medidos em reproduções de referência |
| Verificações de parafusos ausentes em reprodução | **0 / 36 falsos positivos** | Nenhum parafuso ausente foi aprovado nessas 36 verificações em reprodução. A aceitação em produção ainda exige verificações físicas independentes. |


## Desenvolva e adapte no Jetson

O código-fonte, os scripts de treinamento e o script CAD do suporte elevado da câmera estão disponíveis publicamente em [zibochen6/soarm-hole-localization](https://github.com/zibochen6/soarm-hole-localization). Para reproduzir o fluxo de trabalho, forneça suas próprias imagens de referência e pesos do modelo. O inicializador da estação também requer um Jetson provisionado com os recursos de execução listados no [manifesto do repositório](https://github.com/zibochen6/soarm-hole-localization/blob/main/station/runtime-assets.json). Você pode adaptar o mesmo fluxo de trabalho a outras verificações sem dispositivos de fixação, como componentes de PCBA ou travas de chicotes elétricos.

**Etapa 1. Clone o repositório e verifique o fluxo RTSP**

```bash
git clone https://github.com/zibochen6/soarm-hole-localization.git
cd soarm-hole-localization
export RTSP_URL="rtsp://<camera-ip>/<stream-path>"
./start-inspection.sh preview
```

Para esta configuração, verifique se o fluxo é decodificado em `2560 × 1440` antes da rotação para a visualização de inspeção em retrato e se o menor alvo ocupa pelo menos 48–96 pixels brutos.

**Etapa 2. Mapeie os pontos-chave e compile o mecanismo de pose TensorRT**

Atualize `schema.json` com seus grupos de peças e posições de pontos-chave, treine um checkpoint `YOLOv8n-Pose` (`best.pt`), registre seu SHA-256 em `selection.json` e compile o mecanismo FP32 dinâmico no Jetson de destino.

```bash
SOARM_TRT_PRECISION=fp32 python3 lowlatency/build_engine.py
```

O script gera `lowlatency/engine/pose-fp32.engine` com o cabeçalho de metadados JSON esperado por `DirectTRTPose`.

**Etapa 3. Capture recortes de cada furo e treine o classificador combinado**

Colete exemplos de posições com e sem parafusos sob a iluminação do turno. Forneça um diretório de classificador de referência contendo `model.onnx` e `model.json` e, em seguida, treine o modelo residual MobileNetV3-Small de `96×96` na GPU do Jetson.

```bash
./start-inspection.sh sample-web --split train --placement train-01 --all-installed
./start-inspection.sh sample-web --split train --placement train-01 --hole R20:missing
python3 src/train_binary_collection.py /path/to/dataset --baseline /path/to/baseline-model --head per_hole_residual --delta-l2 0.001
```

Este script executa a validação cruzada, combina `PerHoleResidualHead` em uma única camada linear e exporta `model.onnx` junto com as somas de verificação SHA-256.

**Etapa 4. Inicie uma estação de inspeção provisionada**

```bash
./station/start.sh
```

O comando acima inicia a estação padrão na porta 18781. Abra `http://127.0.0.1:18781/` no Jetson. Para o fluxo de trabalho assistido de 52 furos mostrado aqui, `station/start-desktop-18848.sh` abre a interface no navegador se o contêiner já estiver em execução e o inicia corretamente se estiver parado, sem reiniciar uma sessão de inspeção ativa.

## Recursos

- [Código-fonte da inspeção de parafusos SOARM](https://github.com/zibochen6/soarm-hole-localization)
- [Primeiros passos com o reComputer Industrial](/pt-br/reComputer_Industrial_Getting_Started)
- [Uso das interfaces de hardware do reComputer Industrial J40/J30](/pt-br/reComputer_Industrial_J40_J30_Hardware_Interfaces_Usage)
- [Monitoramento de visão industrial no Industrial](/pt-br/industrial_vision_monitoring_on_industrial)
- [Implante o YOLOv8 com TensorRT no Jetson](/pt-br/YOLOv8-TRT-Jetson)

## Suporte técnico e discussão sobre produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum" aria-label="Seeed Studio Forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email" aria-label="Contact Seeed Studio"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord" aria-label="Seeed Studio Discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion" aria-label="Wiki discussion on GitHub"></a>
</div>
