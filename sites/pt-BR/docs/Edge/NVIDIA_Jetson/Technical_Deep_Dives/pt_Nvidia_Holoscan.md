---
description: 'Apresenta o NVIDIA Holoscan, a plataforma de processamento de sensores em tempo real e IA física: o Holoscan Sensor Bridge, os operadores do Holoscan SDK, a transferência de dados sem cópia, o isolamento de GPU com fixação de núcleos de CPU, os contratos temporais de múltiplas taxas, o ecossistema HoloHub e uma demonstração de detecção de objetos com YOLOX Nano executada no Jetson Orin Nano Super a 30,3 FPS.'
title: NVIDIA Holoscan
keywords:
  - jetson
  - holoscan
  - IA física
  - ponte de sensores
  - hsb
  - tempo real
  - baixa latência
  - sem cópia
  - operador
  - holohub
  - tensorrt
  - yolox
  - contrato temporal
  - contexto verde CUDA
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_holoscan
last_update:
  date: 12/31/2026
  author: youjiang
createdAt: '2026-12-31'
url: https://wiki.seeedstudio.com/pt-br/jetson_holoscan/
updatedAt: '2026-12-31'
---

## Contexto e introdução

O NVIDIA Holoscan é uma plataforma de hardware e software para processamento de dados de sensores em tempo real e IA física. Ela é usada principalmente para criar aplicações de IA com alta taxa de processamento, baixa latência e fusão de múltiplos sensores.

Ela pode coletar, transmitir, pré-processar, executar inferência de IA, fundir e visualizar dados produzidos por câmeras, LiDAR, IMUs, sensores ultrassônicos e outros dispositivos, além de gerar ações de controle a partir desses dados, usando a GPU NVIDIA para acelerar todo o pipeline de processamento.

O Holoscan foi originalmente voltado para dispositivos médicos e, desde então, expandiu-se para robótica, inspeção industrial, instrumentos científicos e outras áreas. Seu valor está em organizar uma ampla variedade de tecnologias de computação e transferência de dados de baixo nível em uma única estrutura unificada de processamento em tempo real.

## Por que usar o Holoscan?

Em um sistema tradicional de IA na borda, a inferência de IA a partir de dados brutos de sensores geralmente passa por várias etapas de processamento. Em uma aplicação de visão computacional, por exemplo, a imagem capturada pela câmera precisa passar pela recepção pelo driver, armazenamento em buffer de memória, pré-processamento de imagem, inferência de IA e pós-processamento antes que um resultado de detecção possa ser produzido.

Quando um sistema conecta vários sensores de alta velocidade, a arquitetura tradicional tende a apresentar os seguintes problemas:

- **Alta sobrecarga de transferência de dados:** cópias repetidas de memória podem consumir uma grande quantidade de recursos do sistema.
- **Alta carga de CPU:** a recepção e a conversão de dados, bem como o agendamento de tarefas, podem consumir uma parcela significativa da capacidade de processamento da CPU.
- **Alta latência de ponta a ponta:** mesmo que o modelo de IA execute a inferência rapidamente, a cadeia de processamento como um todo ainda pode apresentar latência significativa.
- **Dificuldade na fusão de múltiplos sensores:** diferentes tipos de sensores usam diferentes formatos de dados, protocolos de transporte e taxas de aquisição.
- **Desempenho insuficiente em tempo real:** quando várias tarefas são executadas em paralelo, a variação da carga do sistema pode causar oscilações na latência de processamento.

O objetivo do Holoscan não se limita a acelerar a inferência de IA. Ele otimiza toda a cadeia de processamento de dados, desde a entrada dos sensores até a saída dos resultados computacionais. Em comparação com outras estruturas de aceleração, o Holoscan dá mais atenção à entrada de dados.

## NVIDIA Holoscan Sensor Bridge

O [NVIDIA Holoscan Sensor Bridge (HSB)](https://docs.nvidia.com/holoscan/sensor-bridge/getting-started/introduction) é uma tecnologia de sensores baseada em Ethernet, projetada para transmissão de dados em tempo real e para simplificar a fusão de sensores de alta velocidade e a integração de atuadores em plataformas NVIDIA de IA na borda. Ele fornece APIs padrão e software de código aberto que transmitem dados de sensores de alta velocidade diretamente para a memória da GPU por meio de uma interface FPGA.

O HSB pode ser usado para integrar diversos sensores e atuadores, como câmeras, LiDAR, motores e ADC/DAC de RF. As interfaces compatíveis dependem do projeto de hardware do FPGA e da implementação do firmware.

<div align="center"><img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/hsb.PNG" alt="NVIDIA Holoscan Sensor Bridge architecture: sensors and actuators on the left, the HSB bridge in the middle, and edge and data center systems on the right" /></div>

<div align="center"><img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/data_transfer.PNG" alt="Comparison between traditional sensor data transfer routed through CPU memory and HSB-based direct transfer into GPU memory" /></div>

Observe que o HSB não é obrigatório para usar o Holoscan SDK. Os desenvolvedores também podem adquirir dados por USB, MIPI CSI, GMSL e outros métodos e, em seguida, enviá-los ao pipeline de processamento de software do Holoscan.

## NVIDIA Holoscan SDK

O [Holoscan SDK](https://docs.nvidia.com/clara-holoscan/sdk-user-guide/index.html) é uma estrutura de desenvolvimento de software para processamento de fluxos de dados em tempo real. Ele divide uma tarefa complexa de processamento de dados em unidades computacionais independentes e as conecta por meio de um grafo de fluxo de dados para formar um pipeline completo de processamento da aplicação.

Um **operador** é a unidade básica de processamento de uma aplicação Holoscan. Cada operador pode executar uma tarefa independente, como aquisição de imagens, conversão de formato de imagem, inferência de IA, fusão de dados ou visualização.

<div align="center"><img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/holoscan_software.PNG" alt="Holoscan SDK layered architecture: accelerated libraries, I/O/AI/visualization libraries, operators, Python/C++/Graph Composer interfaces, and reference applications" /></div>

Vale destacar que o Holoscan SDK 5.x fortalece ainda mais a arquitetura de processamento de dados em tempo real para aplicações de IA física. Ele introduz o mecanismo HoloMQ de comunicação entre processos sem cópia e o contrato temporal, permitindo que os desenvolvedores descrevam com mais clareza quando uma tarefa de processamento é acionada, quais amostras de entrada são selecionadas e como os dados desatualizados são tratados.

## Como a computação em tempo real com baixa latência é alcançada?

Para aplicações de IA física, a capacidade computacional por si só não é suficiente. A velocidade de processamento não é a única métrica importante; a capacidade do sistema de concluir o processamento de dados dentro do tempo esperado é igualmente importante. O Holoscan otimiza a capacidade de computação em tempo real de todo o sistema principalmente por meio dos mecanismos a seguir.

### Transferência de dados sem cópia

O processamento tradicional pode exigir a cópia repetida de dados entre diferentes espaços de memória. Para imagens de alta resolução e alta taxa de quadros e dados de sensores multicanal, essas cópias introduzem latência adicional e consomem largura de banda da memória. Por meio da comunicação sem cópia, do gerenciamento de memória da GPU e de tecnologias compatíveis de transferência direta de dados, o Holoscan minimiza a movimentação desnecessária de dados, permitindo que mais recursos computacionais sejam dedicados às tarefas efetivas de processamento.

### Isolamento de recursos da GPU e fixação de núcleos de CPU

Quando vários modelos de IA, algoritmos de visão e tarefas de controle são executados simultaneamente, eles podem disputar recursos de GPU e CPU, causando oscilações nos tempos de execução das tarefas. O Holoscan pode combinar tecnologias como CUDA Green Contexts e fixação de núcleos de CPU para alocar recursos computacionais adequadamente e reduzir a interferência entre diferentes tarefas computacionais.

<div align="center"><img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/data_flow.png" alt="GPU resource isolation with CUDA green contexts and CPU core pinning for concurrent sensing, fusion, and control tasks" /></div>

Por exemplo, é possível atribuir recursos de GPU correspondentes às tarefas de percepção visual, fusão de sensores e controle de robôs, além de fixar algumas tarefas computacionais em núcleos de CPU dedicados, para que outras tarefas em segundo plano tenham menos impacto no caminho computacional crítico.

A importância desse mecanismo não está apenas em reduzir a latência média, mas também em reduzir a variação da latência e melhorar a previsibilidade da operação do sistema.

### Processamento de sensores com múltiplas taxas

Em aplicações reais, diferentes sensores geralmente têm diferentes taxas de aquisição. Estabelecer relações temporais corretas entre dados de diferentes taxas é um desafio fundamental na fusão de múltiplos sensores. O Holoscan SDK 5.x usa contratos temporais para descrever quando os operadores são executados, como as amostras de entrada são selecionadas e como os dados anormais são tratados, além de validar essas regras antes da execução do pipeline. Isso ajuda os desenvolvedores a criar sistemas mais confiáveis de processamento de sensores com múltiplas taxas.

## HoloHub: ecossistema de desenvolvedores

O [HoloHub](https://github.com/nvidia-holoscan/holohub) é o ecossistema aberto de desenvolvedores criado em torno do Holoscan. Ele oferece aos desenvolvedores aplicações de referência, tutoriais de desenvolvimento, módulos funcionais e recursos de avaliação de desempenho.

<div align="center"><img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/holohub.png" alt="HoloHub source registry and discovery center linking applications, tutorials, benchmarks, sensor bridge, finance, partner modules, the SDK, and the archive" /></div>

Os desenvolvedores podem usar esses recursos de código aberto para aprender rapidamente como as aplicações Holoscan são desenvolvidas e criar suas próprias aplicações de IA em tempo real com base nos exemplos existentes.

## Como o Holoscan se relaciona com outras plataformas NVIDIA

A NVIDIA já possui muitas estruturas tecnológicas, incluindo CUDA, TensorRT, DeepStream e Isaac ROS. Então, qual é o lugar do Holoscan no ecossistema tecnológico geral da NVIDIA?

Essas tecnologias não substituem umas às outras; são componentes tecnológicos voltados para diferentes camadas e requisitos de aplicação. Por exemplo, em um sistema robótico baseado em Jetson, é possível usar o Holoscan para criar um pipeline de processamento de sensores em tempo real, usar o TensorRT para acelerar a inferência de modelos de IA e interagir com módulos de navegação, planejamento de movimento e controle do robô por meio do ROS 2.

## Estudo de caso: criando um fluxo de trabalho de detecção de objetos com o Holoscan

Depois de revisar os conceitos básicos e os princípios de funcionamento do Holoscan, vamos analisar um exemplo simples de detecção de objetos para ver como o Holoscan cria uma aplicação de IA em tempo real no Jetson.

Este exemplo usa o NVIDIA Jetson Orin Nano Super como plataforma computacional. Ele cria um pipeline de processamento de vídeo com o Holoscan SDK, acelera o modelo de detecção de objetos YOLOX Nano com o TensorRT e realiza decodificação de vídeo, detecção de objetos e visualização de resultados em tempo real.

### Ambiente de teste

| Item | Configuração |
|---|---|
| Plataforma de hardware | Jetson Orin Nano Super 8GB |
| Sistema operacional | JetPack 7.2 |
| Holoscan SDK | 5.1.0 (núcleo) |
| CUDA | 13.2 |
| TensorRT | 10.16 |
| Modelo de IA | YOLOX Nano |
| Precisão da inferência | FP16 |
| Resolução de vídeo | 1280 × 720 |

### Projeto do fluxo de trabalho

No Holoscan, a aplicação completa de detecção de objetos pode ser dividida em três operadores independentes conectados por meio de um grafo de fluxo de dados.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/workflow.png" alt="Object detection workflow: Video Input, Reader Operator, Detect Operator, Screen Operator, and Result Display" /></div>

Cada operador executa uma tarefa relativamente independente.

- **Operador de leitura:** lê um arquivo de vídeo local, decodifica o vídeo usando o decodificador de vídeo por hardware do Jetson e fornece dados de imagem continuamente.
- **Operador de detecção:** pré-processa a imagem de entrada, chama o TensorRT para inferência de IA, realiza o pós-processamento e desenha caixas de detecção, classes de objetos e pontuações de confiança na imagem original.
- **Operador de exibição:** recebe a imagem processada e o número de objetos detectados e exibe os resultados da detecção na tela em tempo real.

Com esse projeto modular, os desenvolvedores podem desenvolver, depurar e reutilizar diferentes operadores de forma independente e ajustar com flexibilidade o fluxo de processamento de toda a aplicação conforme os requisitos reais.

### Criando a aplicação com o Holoscan

O Holoscan SDK oferece interfaces de desenvolvimento em Python e C++. Aqui usamos Python como exemplo para mostrar como definir operadores e criar o grafo de fluxo de dados.

Primeiro, definimos um operador de detecção de objetos.

```Python
import holoscan as hs

class Detect(hs.Operator):
    frame = hs.Input(hs.pyobject)
    result = hs.Output(hs.pyobject)

    def compute(self, ctx):
        image = self.frame.receive_data()
        count = detector.draw(image)
        self.result.emit((image, count))
```

No código acima:

- `hs.Input()` e `hs.Output()` definem as portas de entrada e saída do operador, respectivamente.
- `compute()` define a lógica central de processamento do operador.
- `receive_data()` recebe a imagem do operador anterior.
- `detector.draw()` chama a rotina encapsulada de inferência com TensorRT e pós-processamento neste exemplo.
- `emit()` envia o resultado do processamento para o próximo operador.

Após definir todos os operadores, o código a seguir os organiza em um fluxo de trabalho completo de detecção de objetos.

```Python
# Create the data-flow graph
graph = hs.Graph("road_detection")

# Create Operators
reader = graph.op(Reader, "reader")
detect = graph.op(Detect, "detect")
screen = graph.op(Screen, "screen")

# Establish data connections between Operators
graph.add_flow(reader.frame, detect.frame)
graph.add_flow(detect.result, screen.result)

# Compile and run the application
plan = hs.compile(graph)
session = hs.run(plan)
```

Como você pode ver, a lógica de processamento de toda a aplicação corresponde diretamente ao grafo de fluxo de dados acima. O desenvolvedor define a função de cada operador, as relações de transferência de dados e as condições de execução; o Holoscan então organiza e agenda a aplicação de acordo com essas definições.

Além disso, o Holoscan 5.1 pode controlar o ritmo de execução dos operadores por meio de contratos temporais. Por exemplo, adicione o seguinte código ao operador de leitura de vídeo:

```Plain Text
def contract(self):
    return hs.Contract().trigger(
        hs.OnClock(period=hs.time.ms(33))
    ).complete_after(622)
```

Esse código configura o operador de leitura de vídeo para ser acionado uma vez a cada 33 milissegundos e encerrar após 622 execuções, de modo que o vídeo seja processado a uma velocidade próxima de 30 FPS. Em aplicações multissensoriais mais complexas, os desenvolvedores também podem usar contratos temporais para definir condições de acionamento, seleção de amostras e regras de sincronização de dados para diferentes fluxos de sensores.

<div align="center"><img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/run.gif" alt="Real-time YOLOX Nano road vehicle detection on Jetson Orin Nano Super with bounding boxes, class labels, and confidence scores" /></div>

Como mostrado acima, o Jetson pode reconhecer carros, caminhões e outros objetos na estrada em tempo real e indicar a posição, a classe e a confiança de cada objeto no quadro de vídeo.

Neste experimento, o Jetson Orin Nano Super concluiu o processamento de todos os 622 quadros do vídeo, atingindo uma taxa real de **30,3 FPS**, o que atende ao requisito de processamento em tempo real na velocidade original de reprodução do vídeo.

Durante todo o processo, a decodificação de vídeo, o pré-processamento de imagens, a inferência de IA, o pós-processamento e a exibição dos resultados foram realizados localmente no Jetson, sem depender de recursos computacionais na nuvem. Isso demonstra plenamente a capacidade computacional do Jetson em aplicações de visão com IA na borda.

Para acessar o projeto de demonstração completo, consulte: [Baixe o projeto completo de exemplo de detecção de objetos (código-fonte, modelo e instruções de implantação)](https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/Jetson-Road-Demo.zip)

## Conclusão

À medida que a inteligência artificial passa gradualmente do mundo digital para o mundo físico, o desafio enfrentado pelos dispositivos de computação de borda já não é apenas executar modelos de IA maiores, mas realizar todo o processo computacional, da percepção do ambiente à tomada de decisões inteligentes, de forma mais eficiente e confiável. O Holoscan pode servir como uma importante base técnica para a criação de robôs de próxima geração, dispositivos médicos inteligentes, sistemas de visão industrial e aplicações de IA física.

## Referências

- https://docs.nvidia.com/holoscan/sdk-user-guide/introduction/overview
- https://nvidia-holoscan.github.io/#overview
- https://docs.nvidia.com/holoscan/sensor-bridge/getting-started/introduction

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
