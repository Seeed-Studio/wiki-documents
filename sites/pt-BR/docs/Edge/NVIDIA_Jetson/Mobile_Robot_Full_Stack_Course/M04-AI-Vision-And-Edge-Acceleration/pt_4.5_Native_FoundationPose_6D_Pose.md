---
title: "Estimativa de pose 6D nativa NVlabs FoundationPose no Jetson a partir de RGB-D"
description: "Curso full-stack de robótica móvel: 4.5 FoundationPose nativo da NVlabs: de RGB-D à pose 6D"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_native_foundationpose_d_pose
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações do experimento: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 4.5 FoundationPose nativo da NVlabs: de RGB-D à pose 6D

## Objetivos do capítulo

### Ponto de entrada do código do curso

Execute este capítulo a partir do código-fonte clonado do curso; aponte o checkout externo do FoundationPose para o caminho correspondente no seu sistema:

```bash
export M4_CODE_ROOT="$HOME/mobile-robot-full-stack-course/docs/M04-AI-Vision-And-Edge-Acceleration/code"
export FOUNDATIONPOSE_DIR="$HOME/third_party/FoundationPose"
export PYTHON=python3
cd "$M4_CODE_ROOT"
./scripts/setup_workspace.sh
```

Este capítulo usa diretamente o FoundationPose da NVlabs/PyTorch para converter imagens RGB-D, parâmetros intrínsecos da câmera, uma máscara de instância e a malha CAD de um objeto conhecido em sua pose 6D no referencial da câmera. O curso mantém o wrapper ROS 2 `bev_pose` e também fornece um MVP independente mais fácil de reproduzir, para que você possa entender o algoritmo antes de conectar os tópicos ROS.

Após concluir este capítulo, você deverá ser capaz de:

- Explicar a pose 6D usando translação, rotação, matrizes homogêneas e quatérnios.
- Descrever as funções de RGB, profundidade, CameraInfo, máscara de instância e malha CAD.
- Distinguir a inicialização `register` do FoundationPose no primeiro quadro do rastreamento `track_one` nos quadros seguintes.
- Preparar o checkout da NVlabs, os pesos, as extensões CUDA e os dados de exemplo Mustard em um Jetson.
- Executar o MVP mínimo e ler seu `report.json` e as imagens de pose do primeiro e do último quadro.
- Entender como o `bev_pose` publica os resultados do modelo como `PoseStamped`, `Detection3DArray` e TF.

## 1. Fundamentos da pose 6D

A pose 6D de um corpo rígido consiste em uma translação tridimensional e uma rotação tridimensional:

```text
t = (x, y, z)
R = 3×3 rotation matrix
T_cam_obj = [[R, t], [0, 0, 0, 1]]
```

Um ponto `p_obj` no referencial do objeto é localizado no referencial da câmera após a transformação de pose:

```text
p_cam = R · p_obj + t
```

O ROS 2 geralmente representa poses com `geometry_msgs/Pose`, em que a rotação é armazenada como um quatérnio na ordem `x,y,z,w`. Um quatérnio deve ser finito e normalizado; `q` e `-q` representam a mesma rotação. O `header.frame_id` da mensagem de pose é igualmente importante: uma posição no referencial da câmera deve ser transformada por meio do TF e dos parâmetros extrínsecos calibrados da câmera antes de ser usada no planejamento da base do robô ou do manipulador.

### Caixas delimitadoras, máscaras semânticas e máscaras de instância

| Entrada | O que representa | Função no FoundationPose |
| --- | --- | --- |
| Caixa delimitadora | A região retangular do alvo na imagem | Fornece uma região de busca ou uma indicação para inicialização |
| Máscara semântica | A classe de cada pixel | Descreve categorias como estrada, parede ou mesa |
| Máscara de instância | Pixels pertencentes a um objeto específico | Extrai a profundidade do alvo e se torna a `ob_mask` para `register` |

A máscara semântica de estrada do Capítulo 4.3 não pode servir diretamente como máscara de instância para um roteador ou uma garrafa. Uma máscara de instância do alvo deve cobrir apenas um objeto e ter a mesma resolução e o mesmo alinhamento que as imagens RGB e de profundidade.

### Funções de RGB, profundidade e CameraInfo

- RGB fornece textura e aparência para comparar a imagem observada com o modelo renderizado.
- A profundidade fornece a distância por pixel, permitindo que uma região 2D seja reconstruída como pontos 3D.
- `CameraInfo.K` fornece as distâncias focais e o ponto principal, definindo como os pixels são retroprojetados no referencial da câmera.
- A malha CAD fornece a geometria do objeto, as normais de superfície, a escala física e um modelo renderizável.

Sem profundidade, é difícil determinar a escala e a distância a partir de uma região 2D. Sem parâmetros intrínsecos, os pixels de profundidade não podem ser transformados corretamente para o referencial da câmera. Sem uma máscara de instância, o fundo e os objetos vizinhos interferem no registro.

## 2. O algoritmo FoundationPose

O FoundationPose combina um modelo de objeto e a observação atual em um pipeline híbrido de geometria e aprendizado de máquina. O artigo aborda entradas baseadas em modelo e sem modelo: a operação baseada em modelo usa um CAD ou uma malha conhecida, enquanto a operação sem modelo pode construir uma representação do objeto a partir de imagens de referência. O MVP do curso segue a abordagem baseada em modelo e usa a malha preparada `textured_simple.obj`.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.4_Isaac_ROS_FoundationPose_and_Acceleration/images/foundationpose_paper_pipeline.png" alt="FoundationPose paper Figure 2: pose hypotheses, refinement, scoring, and tracking" /></div>

*Figura: pipeline unificado de estimativa e rastreamento do FoundationPose. Fonte: [artigo do FoundationPose, arXiv 2312.08344](https://arxiv.org/abs/2312.08344), Figura 2. O primeiro quadro começa com candidatos globais de pose; os quadros posteriores começam com a pose anterior.*

### `register` no primeiro quadro

`register` recebe:

```text
RGB + aligned depth + camera K + object instance mask + mesh
```

As etapas principais são:

1. Estimar o centro 3D aproximado do alvo a partir da máscara de instância e da profundidade.
2. Gerar hipóteses de pose a partir de pontos de vista amostrados em uma icosfera e de rotações no plano.
3. Usar a rede de refinamento para comparar modelos renderizados com a observação RGB-D real e atualizar iterativamente a translação e a rotação.
4. Usar a rede de pontuação para classificar as poses candidatas e selecionar o resultado do quadro atual.

Portanto, uma caixa delimitadora é apenas uma indicação 2D; a saída final é uma `T_cam_obj` que contém distância métrica, escala e orientação.

### `track_one` nos quadros seguintes

O rastreamento deixa de começar pela grade global completa de poses. Ele usa a pose do quadro anterior como ponto de partida e se concentra em atualizações locais. O registro do primeiro quadro geralmente avalia mais candidatos com mais iterações de refinamento, enquanto o rastreamento posterior exige menos processamento. O script do curso registra `register_ms` e `track_ms` separadamente para que as duas etapas não sejam combinadas em um único valor de taxa de quadros.

As interfaces oficiais podem ser consultadas em [`estimater.py` da NVlabs](https://github.com/NVlabs/FoundationPose/blob/main/estimater.py) e no [`run_demo.py` oficial](https://github.com/NVlabs/FoundationPose/blob/main/run_demo.py):

```python
pose = est.register(K=K, rgb=rgb, depth=depth, ob_mask=mask, iteration=5)
pose = est.track_one(rgb=rgb, depth=depth, K=K, iteration=2)
```

### Fontes comuns de erro

- Objetos simétricos podem apresentar aparências semelhantes em várias rotações.
- Oclusões ou máscaras que incluem o fundo tornam a classificação dos candidatos menos confiável.
- Imagens RGB e de profundidade desalinhadas, unidades de profundidade incorretas ou CameraInfo incompatível criam deslocamentos 3D sistemáticos.
- Se as unidades ou a orientação da malha CAD não corresponderem ao objeto real, a direção da pose pode parecer plausível, enquanto a distância e a escala permanecem globalmente incorretas.

## 3. Ambiente do MVP no Jetson

A plataforma-alvo do curso é um Seeed reComputer Robotics J501 com Jetson AGX Orin de 32 GB, JetPack 6.2.1 / L4T R36.4.4, CUDA 12.6 e Python 3.10. O checkout da NVlabs está fixado no commit verificado pelo curso:

```text
a1b694b83e633c2cb6115b9063d940a687759392
```

O MVP usa a seguinte estrutura:

```text
$FOUNDATIONPOSE_DIR/
├── demo_data/mustard0/
├── weights/2023-10-28-18-33-37/model_best.pth
├── weights/2024-01-11-20-02-45/model_best.pth
└── mycpp/build/mycpp*.so
```

As redes de refinamento e pontuação carregam seus respectivos arquivos `config.yml` e `model_best.pth`. `mycpp` agrupa os candidatos de pose, `nvdiffrast` realiza a rasterização na GPU e PyTorch executa as redes e os cálculos com tensores.

## 4. Execute o MVP mínimo

Os scripts do curso estão em `code/scripts/m4/`. Execute os comandos a seguir a partir da raiz do módulo M4 no Jetson:

```bash
cd "$M4_CODE_ROOT"

# Compatibility entry point; forwards to the MVP runner
bash scripts/m4/phase0_foundationpose_verify.sh --frames 8

# Recommended entry point
bash scripts/m4/run_m4_5_native_mvp.sh --frames 8
```

Por padrão, o script usa a sequência Mustard gravada oficialmente pela NVlabs. Ele executa um `register`, seguido de várias chamadas a `track_one`. O diretório de saída é:

```text
output/m4/m45_native_mvp/
├── report.json
├── pose_0000.txt
├── pose_0001.txt
├── ...
├── frame_0000_pose.png
├── frame_0007_pose.png
└── debug/
```

Os campos importantes de `report.json` são:

| Campo | Significado |
| --- | --- |
| `register_ms` | Tempo de inicialização global da pose no primeiro quadro |
| `track_ms` | Valores de latência de rastreamento por quadro |
| `track_fps` | Taxa de referência calculada apenas a partir da latência média de rastreamento |
| `first_pose` / `last_pose` | Transformações 4×4 da câmera para o objeto no primeiro e no último quadro |

O MVP reúne o ciclo de vida do algoritmo e suas evidências em um único fluxo reproduzível: primeiro, examine como o registro seleciona um candidato e, depois, veja como o rastreamento aproveita o resultado anterior.

### Resultados da execução de Mustard no Jetson

No J501 / AGX Orin de 32 GB com JetPack 6.2.1 e CUDA 12.6, a sequência RGB-D oficial `mustard0` foi executada por 8 quadros com os seguintes resultados:

| Item | Resultado medido |
| --- | --- |
| `register` no primeiro quadro | 11050.90 ms |
| `track_one` nos quadros seguintes | 89.37–237.11 ms/quadro, cerca de 120.43 ms/quadro em média |
| Conversão de referência do rastreamento | 8.30 FPS, representando apenas a latência média desta etapa de rastreamento |
| Saídas | 8 matrizes de pose 4×4 finitas, `report.json` e imagens anotadas do primeiro e do último quadro |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.5_Native_FoundationPose_6D_Pose/images/m45_native_mustard_register.png" alt="Mustard first-frame register result" /></div>

*Figura: resultado do registro no primeiro quadro da sequência oficial Mustard. Fonte: `demo_data/mustard0` do FoundationPose da NVlabs, gerado pelo script do curso no Jetson.*

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.5_Native_FoundationPose_6D_Pose/images/m45_native_mustard_tracking.png" alt="Mustard subsequent tracking result" /></div>

*Figura: Resultado do rastreamento no quadro 8 da mesma sequência. Considere separadamente o registro do primeiro quadro e a latência do rastreamento subsequente; 8,30 FPS não deve ser interpretado como a taxa de quadros completa de uma câmera RGB-D em tempo real.*

O script exporta `PYTHONNOUSERSITE=1` por padrão para que uma instalação do NumPy no diretório de usuário não substitua a do ambiente conda. No JetPack 6.2.1, o CUDA 12.6 e o pacote wheel atual do PyTorch diferem nos símbolos disponíveis para inversão de matrizes 3×3, portanto o executor usa uma implementação local de compatibilidade com inversão analítica para as matrizes 3×3 de câmera e recorte usadas pelo FoundationPose; a cópia do repositório original do FoundationPose permanece inalterada.

## 5. Malha CAD e escala

O modelo do alvo real do curso vem de um modelo CAD do GL.iNet GL-SFT1200 Opal. O arquivo STEP de origem usa milímetros. O script de pré-processamento dimensiona a malha em metros e registra sua origem e dimensões em `object.yaml`. O ambiente de execução não exige um núcleo CAD; ele carrega um arquivo OBJ ou `.npz` já triangulado.

```bash
python3 scripts/m4/step_to_foundationpose_mesh.py models/m4/pose
bash scripts/m4/preprocess_mesh.sh
```

Verifique pelo menos as seguintes propriedades:

1. Os arrays de vértices e normais têm formato `(N,3)`.
2. Os índices das faces permanecem dentro dos limites do array de vértices.
3. As dimensões da caixa delimitadora correspondem à ordem de grandeza do objeto físico.
4. As antenas, portas e eixos do invólucro na malha correspondem ao referencial de coordenadas do objeto real.

## 6. O wrapper ROS 2 `bev_pose`

O MVP independente responde se o FoundationPose nativo consegue receber dados RGB-D e retornar uma pose. O wrapper ROS 2 aborda como integrá-lo a um grafo de percepção de robô móvel. A relação entre seus principais nós é:

```text
RGB ───────────────┐
aligned depth ─────┼─> foundationpose_node ─> PoseStamped
CameraInfo ────────┤                         ├─> Detection3DArray
object instance mask┘                         └─> camera_front → object TF
```

### Contrato dos tópicos

| Direção | Tópico | Tipo |
| --- | --- | --- |
| Entrada | `/perception/cameras/front/image` | `sensor_msgs/Image` |
| Entrada | `/perception/cameras/front/depth` | `sensor_msgs/Image`, profundidade em metros |
| Entrada | `/perception/cameras/front/camera_info` | `sensor_msgs/CameraInfo` |
| Entrada | `/perception/object_mask` | `sensor_msgs/Image`, máscara binária de um único objeto |
| Saída | `/perception/object_pose` | `geometry_msgs/PoseStamped` |
| Saída | `/perception/object_poses_3d` | `vision_msgs/Detection3DArray` |
| Saída | `/tf` | `camera_front → object` |

`foundationpose_engine.py` divide o ciclo de vida em `load_object_model`, `register` e `track`. `foundationpose_node.py` cuida da sincronização de mensagens, conversão de imagens, extração de parâmetros intrínsecos e publicação de poses. Isso permite testar o algoritmo, a validação de entrada e a comunicação ROS separadamente, em vez de concentrar todas as responsabilidades em um único callback.

## 7. Aplicações

| Cenário | Entradas necessárias | Papel da pose |
| --- | --- | --- |
| Preensão robótica | RGB-D, máscara de instância do alvo, malha CAD, calibração mão-olho | Transformar `T_cam_obj` em `T_base_obj` e gerar uma pose de preensão |
| Robôs móveis | Profundidade alinhada, CameraInfo, malha do alvo | Determinar a distância, a orientação e a relação espacial do alvo com a base |
| Sobreposição em AR/MR | RGB, parâmetros intrínsecos da câmera, malha do alvo | Sobrepor eixos ou um modelo virtual ao objeto real |
| Inventário e inspeção | Máscara de instância do alvo, malha de referência, rastreamento contínuo | Detectar presença, mudanças de pose e cobertura de pontos de vista |

As quatro aplicações dependem da mesma cadeia: dados RGB-D corretos, uma máscara de instância confiável, um modelo dimensionado corretamente e calibração de coordenadas. Uma pose no referencial da câmera não pode ignorar o TF e ser usada diretamente pela base do robô.

## 8. Perguntas e leituras adicionais

1. Por que o primeiro quadro precisa de hipóteses de pose baseadas em uma icosfera, enquanto o rastreamento posterior pode usar o resultado anterior?
2. O que acontece com o vetor de translação se a profundidade em metros for interpretada erroneamente como milímetros?
3. Por que um mapa de segmentação semântica não pode substituir diretamente uma máscara de instância de um único objeto?
4. Em `T_base_obj = T_base_cam · T_cam_obj`, qual transformação vem da calibração e qual vem do FoundationPose?

Referências:

- [Artigo do FoundationPose, arXiv 2312.08344](https://arxiv.org/abs/2312.08344)
- [FoundationPose da NVlabs](https://github.com/NVlabs/FoundationPose)
- [FoundationPose do Isaac ROS](https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_pose_estimation)
- [`run_demo.py` oficial do FoundationPose](https://github.com/NVlabs/FoundationPose/blob/main/run_demo.py)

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
