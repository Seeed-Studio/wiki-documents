---
title: "Isaac ROS FoundationPose no Jetson: de RGB-D para pose 6D"
description: "Curso full-stack de robótica móvel: 4.4 Isaac ROS FoundationPose: de RGB-D à pose 6D"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_isaac_ros_foundationpose_acceleration
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações do experimento: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 4.4 Isaac ROS FoundationPose: de RGB-D à pose 6D

## Objetivos do capítulo

### Ponto de entrada do código do curso

Comece no diretório `code/` do M4, no código-fonte clonado do curso. O contêiner Isaac ROS e os recursos do modelo são configurados separadamente; os scripts do curso são executados a partir deste diretório:

```bash
export M4_CODE_ROOT="$HOME/mobile-robot-full-stack-course/docs/M04-AI-Vision-And-Edge-Acceleration/code"
export ISAAC_ROS_CONTAINER=m4-isaacros-foundationpose
export ISAAC_ROS_HOST_ASSET_ROOT="$HOME/isaac_ros_assets"
export HOST_MODEL_ROOT="$ISAAC_ROS_HOST_ASSET_ROOT/models/foundationpose"
cd "$M4_CODE_ROOT"
./scripts/setup_workspace.sh
```

A detecção 2D responde à pergunta “onde está o objeto na imagem?” e a segmentação semântica responde a “a qual classe pertence cada pixel?”. A preensão robótica, o desvio de obstáculos e o alinhamento espacial também precisam da posição e da orientação 3D do objeto. Este capítulo usa o FoundationPose no NVIDIA Isaac ROS 3.2 para explicar esse processo:

```text
RGB-D + CameraInfo + target instance mask
    -> pose hypothesis generation
    -> iterative refine network
    -> score network comparison and ranking
    -> vision_msgs/Detection3DArray
```

Este capítulo distingue três tipos de evidência: o algoritmo geral descrito no artigo, as interfaces de engenharia na implementação oficial do Isaac ROS e os resultados de execução já verificados no Jetson deste curso. O status atual do M4.4 é **PARCIAL**: tanto o grafo oficial FP32/252 Mustard para um único quadro quanto a adaptação separada FP32/42 produziram poses válidas, mas a Orbbec Gemini 2 não está conectada, portanto o rastreamento contínuo com câmera real, a taxa de quadros e a precisão não foram validados.

### Ao final deste capítulo

- Explicar pose 6D, coordenadas da câmera, quatérnios e TF.
- Distinguir uma caixa de detecção, uma máscara semântica e uma máscara de instância para um objeto.
- Descrever as configurações do FoundationPose baseadas em modelo e sem modelo, o refinamento de pose e a pontuação de candidatos.
- Interpretar os tópicos de entrada, a mensagem de saída e a configuração do mecanismo TensorRT do Isaac ROS FoundationPose.
- Executar o rosbag oficial Mustard no Jetson e explicar exatamente o que `valid_pose` comprova.

### Pré-requisitos e plataforma

- Jetson: Seeed reComputer Robotics J501, AGX Orin 32 GB, JetPack 6.2.1 / L4T R36.4.4.
- Software: CUDA 12.6, TensorRT 10.3, ROS 2 Humble e Isaac ROS 3.2.
- O contêiner separado `m4-isaacros-foundationpose`, os recursos NGC Mustard e os modelos ONNX do FoundationPose estão implantados.
- O guia de início rápido usa dados gravados e não exige uma câmera; a integração RGB-D real tem um critério de aceitação separado.
- Interrompa a inferência na GPU do M4.1, M4.3 ou Hub compartilhado antes da execução para evitar disputa pela memória unificada.

## 1. O que uma pose 6D acrescenta?

### 1.1 De uma caixa de detecção a uma transformação rígida

A pose 6D de um corpo rígido consiste em translação 3D e rotação 3D:

```text
t = (x, y, z)       position, normally in metres
R                   orientation of the object frame relative to the camera frame
T_camera_object     the combined 4 x 4 homogeneous transform
```

As mensagens ROS 2 geralmente armazenam a rotação como o quatérnio `x, y, z, w`. Ele tem quatro valores armazenados, mas a restrição de norma unitária deixa três graus de liberdade de rotação. Ao interpretar uma pose, verifique todos os itens a seguir:

1. Qual referencial de coordenadas é indicado por `header.frame_id`?
2. Os valores de translação são finitos, estão em metros e `z` está à frente da câmera?
3. A norma do quatérnio está próxima de 1?

Uma posição no referencial da câmera não pode ser usada diretamente como alvo no referencial da base do robô. Quando a transformação extrínseca calibrada da câmera é publicada por meio do TF, a preensão também deve calcular:

```text
T_base_object = T_base_camera * T_camera_object
```

### 1.2 Não confunda três tipos de máscaras

| Entrada            | O que responde                                                | Pode ser diretamente a máscara do alvo do FoundationPose?   |
| ---------------- | -------------------------------------------------------------- | ---------------------------------------------------- |
| Caixa de detecção 2D | Qual retângulo da imagem provavelmente contém o objeto             | Não; pode conter o fundo e outros objetos      |
| Máscara semântica    | Se cada pixel pertence a uma classe, como estrada ou edifício | Não; não separa instâncias da mesma classe |
| Máscara de instância    | Quais pixels pertencem a esse objeto-alvo específico                  | Sim; seleciona a profundidade e a aparência do alvo          |

A máscara semântica de estrada/cena da seção 4.3 não pode substituir a máscara de instância deste capítulo. O guia de início rápido oficial primeiro usa detecções de objetos e converte a caixa do alvo em uma máscara binária do objeto; um sistema de produção deve usar um resultado mais confiável de segmentação de instâncias ou rastreamento de objetos.

### 1.3 As funções de RGB, profundidade e CameraInfo

- **RGB** fornece informações de cor, textura e aparência.
- **Profundidade** fornece a distância de cada pixel válido até a câmera, ajudando a recuperar a translação e a geometria 3D.
- **CameraInfo** fornece parâmetros intrínsecos como `fx, fy, cx, cy`, relacionando pixels aos raios da câmera.
- **A máscara de instância** limita os pixels de profundidade ao alvo e impede que o fundo ou objetos próximos contaminem o registro.

Portanto, uma caixa de detecção RGB, por si só, não pode determinar a distância e a orientação reais do objeto. Imagens de cor e profundidade desalinhadas, unidades de profundidade incorretas ou parâmetros intrínsecos incompatíveis geram desvios sistemáticos na pose.

## 2. O método FoundationPose

### 2.1 Baseado em modelo e sem modelo

O artigo do FoundationPose apresenta uma estrutura unificada com dois tipos possíveis de informação prévia sobre o objeto durante o teste:

- **Baseado em modelo**: forneça uma malha CAD texturizada para o alvo. O exemplo Mustard do Isaac ROS usa essa abordagem.
- **Sem modelo**: quando não há um CAD disponível, forneça um pequeno conjunto de vistas de referência e construa uma representação neural implícita para renderizar imagens RGB-D de novas perspectivas.

Ambas as configurações usam os mesmos módulos subsequentes de refinamento de pose e pontuação de candidatos. Os dados sintéticos em larga escala, o aumento de texturas auxiliado por linguagem e o campo neural de objetos descritos no artigo explicam por que o modelo pode generalizar para objetos não vistos; isso não significa que este Jetson tenha executado o processo de treinamento.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.4_Isaac_ROS_FoundationPose_and_Acceleration/images/foundationpose_paper_pipeline.png" alt="FoundationPose paper Figure 2: the complete pipeline from data generation and object modeling to pose hypotheses, refinement, and scoring" /></div>

Fonte: Wen et al., *FoundationPose: estimativa e rastreamento unificados de pose 6D de objetos não vistos*, arXiv:2312.08344, Figura 2. Artigo completo: [HTML no arXiv](https://arxiv.org/html/2312.08344).

### 2.2 Geração de hipóteses de pose

O FoundationPose não estima diretamente uma única pose a partir de uma imagem. Primeiro, ele cria várias poses globais possíveis:

1. Inicialize a translação a partir da mediana da profundidade dentro da caixa de detecção.
2. Faça uma amostragem uniforme das direções de visualização em uma icosfera centrada no objeto.
3. Adicione várias rotações no plano a cada direção de visualização para formar poses candidatas.
4. Renderize observações RGB-D comparáveis a partir da malha em cada pose candidata.

Mais candidatos geralmente proporcionam uma cobertura inicial mais ampla de orientações, mas também aumentam as dimensões do lote do mecanismo de pontuação, o uso de memória e o tempo da primeira estimativa. O grafo oficial oferece suporte a até 252 candidatos; este projeto também tem uma adaptação com 42 candidatos. Cada um deve usar o mecanismo e a configuração correspondentes.

### 2.3 Refinamento: alinhar cada candidato iterativamente

O modelo de refinamento observa ambos:

- a imagem RGB-D do alvo renderizada a partir da pose candidata atual;
- um recorte local da imagem da câmera real condicionado a essa pose candidata.

A rede prevê uma atualização de translação `Delta t` e uma atualização de rotação `Delta R` no referencial da câmera. O artigo separa as duas: a translação é adicionada diretamente, enquanto a rotação é composta no espaço de rotações, evitando o acoplamento causado por “primeiro rotacionar, depois transladar”. Renderizar novamente a pose atualizada e fornecê-la ao refinamento pode melhorar o alinhamento iterativamente.

### 2.4 Pontuação: selecionar um candidato

Várias poses refinadas ainda podem parecer semelhantes. O modelo de pontuação primeiro compara a renderização de cada candidato com seu recorte real, depois usa autoatenção hierárquica sobre todo o conjunto de candidatos e, por fim, atribui uma pontuação a cada candidato. O candidato com a maior pontuação torna-se a pose final.

Por isso, um `Detection3DArray` não vazio mostra apenas que o fluxo de mensagens produziu um resultado; isso, por si só, não comprova que o erro de pose seja pequeno. A avaliação da precisão exige sequências com valores de referência e métricas como ADD/ADD-S ou métricas BOP.

### 2.5 Estimativa no primeiro quadro e rastreamento

- **Estimativa de pose** usa hipóteses globais, refinamento e pontuação para encontrar um objeto a partir de uma pose inicial desconhecida.
- **Rastreamento** começa a partir da pose anterior e usa principalmente o refinamento para atualizar a pose atual, em vez de percorrer toda a grade global a cada quadro.

Portanto, a estimativa no primeiro quadro normalmente leva segundos ou opera em baixa frequência, enquanto o rastreamento pode se aproximar da taxa da câmera. A documentação do Isaac ROS 3.2 observa explicitamente que o rastreamento é muito mais rápido que a primeira detecção; o README oficial também informa um valor de rastreamento no Jetson Orin superior a 120 FPS como ordem de grandeza. Esses valores pertencem a contextos de testes de desempenho oficiais, não são medições desta câmera física.

## 3. Implementação de engenharia do Isaac ROS

### 3.1 Como interpretar o grafo oficial

O repositório Isaac ROS Pose Estimation contém os pacotes FoundationPose, DOPE e CenterPose. O FoundationPose depende de inferência DNN acelerada por GPU, mecanismos TensorRT e nós ROS 2 componíveis. Seu grafo ilustra o padrão de engenharia: as imagens entram em nós acelerados e os resultados da inferência seguem para o processamento subsequente.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.4_Isaac_ROS_FoundationPose_and_Acceleration/images/foundationpose_isaac_ros_graph.svg" alt="Isaac ROS FoundationPose input, inference, and output data flow" /></div>

Fonte: redesenhado a partir do contrato de inicialização/API do NVIDIA Isaac ROS 3.2 FoundationPose. As referências oficiais são a [documentação do Isaac ROS FoundationPose](https://nvidia-isaac-ros.github.io/v/release-3.2/repositories_and_packages/isaac_ros_pose_estimation/isaac_ros_foundationpose/index.html) e o [repositório de estimativa de pose](https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_pose_estimation/tree/release-3.2). O diagrama destaca as entradas, `refine/score`, o rastreamento e o remapeamento de `/output`; não é uma captura de tela da execução.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.4_Isaac_ROS_FoundationPose_and_Acceleration/images/isaac_ros_foundationpose_pipeline.png" alt="Official Isaac ROS FoundationPose pipeline" /></div>

Fonte: imagem oficial de referência do NVIDIA Isaac ROS FoundationPose. Suas seções de treinamento e modelagem fornecem contexto sobre o artigo e o modelo; esta implantação usa apenas os modelos ONNX, a malha, a textura e os mecanismos TensorRT publicados, sem realizar novo treinamento no Jetson.

O guia de início rápido pode ser simplificado da seguinte forma:

```text
RGB + depth + CameraInfo
        + object detections
        -> bbox-to-mask / instance mask
        -> FoundationPose refine + score
        -> Detection3DArray / pose matrix / TF
```

### 3.2 Tópicos ROS e contrato de mensagens

As entradas e saídas típicas do nó FoundationPose são:

| Direção | Tópico (nome interno do nó)           | Tipo                                          | Finalidade                             |
| --------- | ------------------------------------ | --------------------------------------------- | ----------------------------------- |
| Entrada     | `pose_estimation/image`              | `sensor_msgs/Image`                           | Imagem colorida retificada               |
| Entrada     | `pose_estimation/depth_image`        | `sensor_msgs/Image`                           | Imagem de profundidade                         |
| Entrada     | `pose_estimation/camera_info`        | `sensor_msgs/CameraInfo`                      | Parâmetros intrínsecos da câmera                   |
| Entrada     | `pose_estimation/segmentation`       | `sensor_msgs/Image`                           | Máscara da instância alvo                |
| Saída    | `pose_estimation/output`             | `vision_msgs/Detection3DArray`                | Pose 3D do objeto                      |
| Saída    | `pose_estimation/pose_matrix_output` | `isaac_ros_tensor_list_interfaces/TensorList` | Matriz de pose para rastreamento no próximo quadro |

O arquivo de inicialização deste projeto remapeia essas portas internas para `rgb/image_rect_color`, `depth_image`, `rgb/camera_info`, `segmentation` e `output`. Portanto, o tópico absoluto observado durante a validação é **`/output`**, e não o caminho completo mostrado no exemplo da documentação. O verificador se inscreve em `/output` e verifica o ID do referencial, a presença de detecção e resultado, a translação finita, a profundidade positiva e o quatérnio unitário.

### 3.3 ComposableNode, TensorRT e NITROS

- **ComposableNode**: carrega vários nós ROS 2 em um único contêiner de componentes, reduzindo as fronteiras entre processos e a sobrecarga de cópia.
- **Mecanismo TensorRT**: converte um modelo ONNX em um plano de inferência que pode ser carregado no Jetson; o refinamento e a pontuação usam mecanismos separados.
- **NITROS**: tipos e adaptadores do Isaac ROS para transporte eficiente de mensagens por GPU ou outros aceleradores. Reduz a movimentação de dados, mas não corrige uma máscara, calibração ou dimensão do mecanismo incorreta.
- **Contêiner**: isola as dependências do Isaac ROS, ROS 2, TensorRT e dos drivers; a presença de um contêiner não comprova que a inferência foi bem-sucedida.

Mantenha essas camadas separadas durante a solução de problemas: valide primeiro as entradas e os referenciais, depois a compilação e a desserialização do mecanismo e, por fim, a saída ROS interpretável.

## 4. Implantação no Jetson e os dois perfis de mecanismo

### 4.1 Recursos e modelos oficiais

O guia de início rápido do Isaac ROS 3.2 baixa os recursos NGC Mustard, `refine_model.onnx` e `score_model.onnx` e, em seguida, gera os mecanismos TensorRT. A origem da malha deve estar no centro do objeto, e as imagens de cor e profundidade devem estar alinhadas.

A documentação oficial informa que os mecanismos FoundationPose são executados em FP32 no TensorRT 10.3 e versões posteriores devido à perda de precisão em FP16; a conversão do modelo exige pelo menos cerca de 7,5 GB de memória livre na GPU. Não altere automaticamente o FoundationPose para FP16 ou INT8 apenas porque outros modelos de detecção ou segmentação usam FP16.

### 4.2 Perfil oficial de 252 candidatos

O mecanismo oficial de pontuação usa o perfil de dimensões dinâmicas `1/1/252`, que representa os tamanhos mínimo, ideal e máximo do lote de candidatos. Neste Jetson, uma compilação em um contêiner ocioso falhou uma vez quando uma tática exigiu 2190 MB e havia apenas 1405 MB disponíveis; o mesmo perfil FP32/252 foi então compilado com sucesso no host com TensorRT 10.3, e o contêiner o desserializou na dimensão máxima de 252.

Essas verificações comprovam que:

- o mecanismo pode ser compilado com o perfil desejado;
- o contêiner de execução pode carregar o mecanismo com o número máximo de candidatos;
- o grafo ROS ainda precisa de uma verificação independente de pose válida.

### 4.3 Adaptação de 42 candidatos

A adaptação usa arquivos independentes `score_trt_engine_42_fp32.plan`, `foundationpose_42.yaml` e `m4_4_foundationpose_42.launch.py`, com `max_hypothesis: 42` e `fixed_axis_angles: ['z_0']`. `max_hypothesis` é apenas um limite; restringir os ângulos no plano faz com que a grade amostrada caiba em 42 candidatos.

Quarenta e dois candidatos reduzem o uso de memória e processamento, mas também limitam a cobertura inicial de orientações. Não conecte o mecanismo de 42 candidatos ao grafo padrão de 252 candidatos e não relate sua aprovação como uma aprovação da configuração oficial de 252 candidatos.

## 5. Execute o exemplo Mustard no Jetson

### 5.1 Aceitação oficial de quadro único

No Jetson, a partir de `$M4_CODE_ROOT`, execute:

```bash
M44_MODE=official ./scripts/m4/run_m4_4_isaacros_quickstart.sh
```

O executor verifica o contêiner, os modelos, os mecanismos e o rosbag Mustard; se o mecanismo oficial de 252 candidatos estiver ausente, ele tenta compilá-lo usando o TensorRT do host. Em seguida, inicia o grafo Isaac ROS, reproduz em loop um bag contendo um quadro RGB, um de profundidade e um de CameraInfo e aguarda um `Detection3DArray` válido em `/output`.

### 5.2 Demonstração da adaptação de 42 candidatos

Execute isto apenas ao comparar o perfil com recursos limitados:

```bash
M44_MODE=adapted ./scripts/m4/run_m4_4_isaacros_quickstart.sh
```

O mecanismo, a configuração e o arquivo de inicialização devem ser usados como um conjunto. Esta é uma demonstração de adaptação separada e não altera o resultado da aceitação oficial de 252 candidatos.

### 5.3 Visualização no RViz

Em um terminal gráfico na área de trabalho do Jetson, execute:

```bash
M44_MODE=official ./scripts/m4/run_m4_4_isaacros_visual.sh
```

Após `valid_pose`, o script mantém o grafo e o rosbag em execução. O painel Camera do RViz à esquerda mostra a imagem RGB do Mustard, e a visualização 3D central mostra a detecção. Essa visualização reproduz em loop um bag de quadro único; não é uma câmera ao vivo.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.4_Isaac_ROS_FoundationPose_and_Acceleration/images/c32b14ff43a82a78a4aeeffba3451ee29f87111f.gif" alt="FoundationPose input and pose visualization in RViz" /></div>

## 6. Casos de aplicação e pré-requisitos de engenharia

| Caso                     | Como a pose é usada                                                                                | Pré-requisitos adicionais                                              |
| ------------------------ | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Preensão robótica         | Transformar `T_camera_object` por meio de TF para o referencial da base ou do efetuador final e gerar um alvo de preensão | Malha do objeto, máscara da instância, parâmetros extrínsecos da câmera e calibração da garra |
| Robô móvel             | Usar a distância e a direção do objeto em relação à câmera para desvio, aproximação ou interação    | RGB-D contínuo, rastreamento estável e sincronização temporal           |
| Sobreposição em AR/MR            | Posicionar um modelo virtual na pose 3D do objeto real                                                  | Baixa latência e consistência dos parâmetros intrínsecos e extrínsecos da câmera e dos referenciais    |
| Inventário e inspeção | Comparar a posição, a orientação ou as mudanças de pose do objeto                                               | Vistas reproduzíveis, tratamento de oclusões e métricas de qualidade             |

Todos esses casos compartilham um limite: o FoundationPose estima ou rastreia a pose de um objeto; a detecção, a geração de máscaras de instância, a calibração da câmera, o TF e as decisões da tarefa continuam sendo responsabilidade de outros módulos do sistema. O artigo também observa que detecções externas falsas ou ausentes são um gargalo comum.

## 7. Limites de aceitação e solução de problemas

| Verificação                               | Conclusão atual | Evidência ou limitação                                                         |
| ----------------------------------- | ------------------ | ------------------------------------------------------------------------------ |
| Mecanismo oficial de pontuação FP32/252      | Aprovado             | Compilado com o TensorRT 10.3 do host e desserializado na dimensão máxima de 252 no contêiner  |
| Grafo oficial Mustard de quadro único | Aprovado             | `Detection3DArray` não vazio em `/output`; o verificador retornou `valid_pose`       |
| Grafo da adaptação FP32/42            | Aprovado separadamente  | Mecanismo, configuração e inicialização independentes, com pose válida                      |
| Benchmark oficial do AGX Orin         | Cerca de 1,54 FPS     | Benchmark oficial de 720p do Isaac ROS 3.2 release-3.2, não uma nova medição local |
| Rastreamento contínuo com câmera física | Não aceito       | A Orbbec Gemini 2 não está conectada; o bag atual tem um quadro                |
| Precisão física                   | Não aceita       | Não há sequência RGB-D física com referência de verdade de campo, portanto ADD/ADD-S não é informado          |

Problemas comuns:

- **Sem saída:** verifique a reprodução do bag, os publicadores de entrada, a sincronização entre máscara e CameraInfo e o par de mecanismo e configuração.
- **Compilação sem memória:** diferencie uma falha do compilador no contêiner de uma compilação bem-sucedida do perfil no host; nunca renomeie um mecanismo de 42 como um mecanismo de 252.
- **Deslocamento da pose:** verifique a origem da malha, as unidades de profundidade, o alinhamento RGB-D, CameraInfo e as extrínsecas de TF.
- **O RViz mostra apenas uma grade:** use o executor de visualização e observe após `valid_pose`; uma sessão SSH simples sem um DISPLAY gráfico não consegue abrir a janela.
- **A GPU está ocupada:** interrompa a tarefa M4.1, M4.3 ou Hub que a está utilizando em vez de contornar a proteção do executor.

### Verifique seu entendimento

1. Por que nem uma caixa de detecção nem uma máscara semântica podem substituir uma máscara de instância?
2. Por que o mecanismo de 42 candidatos não pode se conectar ao grafo padrão de 252 candidatos?
3. Por que um `valid_pose` de um único quadro não comprova a taxa de quadros de uma câmera ao vivo?
4. Por que a preensão deve transformar uma pose no referencial da câmera para o referencial da base do robô?

Respostas: (1) Eles não identificam de forma confiável o conjunto de pixels desse objeto específico. (2) A dimensão dinâmica máxima do mecanismo não corresponde ao número de candidatos do grafo, e a adaptação para 42 também restringe a cobertura angular. (3) Um arquivo bag de um único quadro não tem uma série temporal contínua nem o custo real de aquisição da câmera. (4) O controle do robô precisa de um alvo no referencial da base ou do efetuador final, não de valores expressos no referencial da câmera.

### Leituras adicionais e fontes das imagens

- [Artigo sobre FoundationPose (arXiv:2312.08344)](https://arxiv.org/html/2312.08344)
- [Documentação do NVIDIA Isaac ROS 3.2 FoundationPose](https://nvidia-isaac-ros.github.io/v/release-3.2/repositories_and_packages/isaac_ros_pose_estimation/isaac_ros_foundationpose/index.html)
- [NVIDIA-ISAAC-ROS/isaac_ros_pose_estimation release-3.2](https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_pose_estimation/tree/release-3.2)
- [NVlabs/FoundationPose](https://github.com/NVlabs/FoundationPose)

---

## Suporte técnico e discussão sobre produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a melhor possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
