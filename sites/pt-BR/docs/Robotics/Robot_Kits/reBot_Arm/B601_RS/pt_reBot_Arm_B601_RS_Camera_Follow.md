---
title: Acompanhamento da palma com câmera no punho do reBot-RS
description: Use uma câmera de profundidade montada no punho para acompanhar uma mão e controlar a garra do reBot Arm B601-RS com um gesto de pinça.
slug: /rebot_arm_b601_rs_camera_follow
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp
keywords:
  - reBot Arm
  - B601-RS
  - rastreamento de mão
  - câmera de profundidade
  - servocontrole visual
createdAt: '2026-11-16'
url: https://wiki.seeedstudio.com/pt-br/rebot_arm_b601_rs_camera_follow/
updatedAt: '2026-11-16'
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';

export const CompactPurchaseLink = ({href, children, ...props}) => (
  <span className="rebot-buy-button-group" style={{margin: '0 auto'}}>
    <span className="rebot-buy-button-glow" aria-hidden="true" />
    <a className="rebot-buy-button" href={href} target="_blank" rel="noopener noreferrer"
      style={{minHeight: '2rem', padding: '0.3rem 0.65rem', gap: '0.3rem', fontSize: '0.875rem'}} {...props}>
      <span>{children}</span>
      <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" fill="none">
        <path className="rebot-buy-button-arrow-line" d="M0 5h7" />
        <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4" />
      </svg>
    </a>
  </span>
)

# Acompanhamento da palma com câmera no punho do reBot-RS

<div align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp" alt="reBot Arm B601-RS robotic arm" />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-B601-RS-Disassembly-Kit-Version-with-Power-Supply-Bundle.html" target="_blank" rel="noopener noreferrer">
    <span>Adquira agora</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.10-blue.svg" alt="Reference environment: Python 3.10" />
  <img src="https://img.shields.io/badge/Platform-Linux-orange.svg" alt="Platform: Linux" />
  <img src="https://img.shields.io/badge/Camera-RGB--D-green.svg" alt="Camera: RGB-D depth camera" />
  <img src="https://img.shields.io/badge/Tracking-MediaPipe-yellow.svg" alt="Hand detection: MediaPipe" />
</p>

<p align="center">
  <strong>Detecção de profundidade no punho · Acompanhamento da palma · Gesto de pinça para agarrar · Visualização local na web</strong>
</p>

Este tutorial explica como executar o [reBot RS Camera Follow](https://github.com/Yang-Ci/reBot_RS_Camera-Follow). Uma câmera de profundidade montada no punho captura imagens coloridas e de profundidade, enquanto o programa detecta a palma e calcula comandos de acompanhamento para o braço. Você também pode controlar a garra juntando o polegar e o indicador e usar uma página web local para visualizar a câmera, o estado das articulações e o modelo do robô.

O projeto combina pontos de referência da mão com dados de profundidade alinhados para estimar a posição tridimensional da palma. Ele filtra o alvo, transforma coordenadas e calcula comandos para as articulações usando a cinemática do robô. A página web exibe os dados e gerencia o processo de controle. Os valores das articulações podem vir de leituras de retorno, comandos ou estimativas do modelo; verifique a indicação da fonte de dados na página.

<GitHubStarButton
  owner="Yang-Ci"
  repo="reBot_RS_Camera-Follow"
  ariaLabel="Star reBot_RS_Camera-Follow on GitHub"
/>

:::warning Segurança do robô físico
A inicialização ativa os motores e move o braço para a posição inicial; ao encerrar, o braço também retorna à posição zero. Desobstrua toda a área de movimento, fixe o braço, verifique a alimentação, a interface CAN e o trajeto até a posição inicial e certifique-se de que a parada de emergência física esteja disponível. Comece em baixa velocidade e com uma amplitude pequena ao executar o sistema pela primeira vez ou após alterar o hardware. As proteções de software e a exibição na web não substituem a detecção de colisões nem uma parada de emergência física.
:::

## Arquitetura e abordagem do sistema

### Arquitetura do sistema

<p align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/camera_follow/system-architecture-en-dark.png" alt="System architecture: a wrist camera sends frames to a Linux host, which controls the arm over CAN and receives joint feedback; a local web page displays status." />
</p>

A câmera no punho fornece quadros coloridos e de profundidade ao computador, que controla o braço pela interface CAN e recebe leituras das articulações. A página web local gerencia o controlador e exibe a visualização e o estado do sistema.

A thread de visão captura quadros da câmera e detecta a mão. A thread de servocontrole lê o alvo mais recente e usa o modelo do robô e a pose da câmera para calcular comandos para as articulações. A página web inicia e gerencia o controlador por meio de um serviço local e recebe informações de estado; ela não se conecta diretamente à interface CAN. A tela pode mostrar leituras reais, comandos ou estimativas; verifique a indicação da fonte de dados.

### Acompanhamento da palma e controle da garra

<p align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/camera_follow/following-workflow-en-dark.png" alt="Palm following detects the 3D palm, generates a target, and moves the arm. Pinch control detects fingertips, calculates pinch distance, and commands the gripper." />
</p>

O acompanhamento da palma detecta sua posição em 3D, calcula um alvo de acompanhamento e move o braço. O controle da garra usa as posições das pontas dos dedos e a distância entre eles no gesto de pinça para gerar um comando de abertura.

Como a câmera está montada no punho, o controlador precisa transformar as coordenadas da câmera em coordenadas do robô. Se a palma deixar de ser detectada por um breve período, o programa poderá extrapolar sua posição por tempo limitado; após uma perda mais longa, ele mantém a posição. O movimento pode ser retomado quando a mão for detectada novamente. O controle por gesto de pinça compartilha o resultado da detecção da mão com o acompanhamento, e a página web também permite manter a garra em sua posição atual.

## Pré-requisitos

- Um reBot Arm B601-RS configurado, sua fonte de alimentação e uma interface CAN funcional. Consulte primeiro o [Guia de início rápido do reBot-RS](https://wiki.seeedstudio.com/pt-br/rebot_b601_rs_getting_started/).
- Um computador Linux. O ambiente de referência usa Python 3.10; o projeto requer o SDK da câmera, Pinocchio e motorbridge. As bibliotecas do sistema e as permissões de dispositivos variam conforme a máquina.
- Uma câmera de profundidade montada no punho e um suporte compatível. Na página web, é possível selecionar Gemini 2, Gemini 305, Gemini 336 ou RealSense D435i. Consulte os requisitos de pose da câmera abaixo.

## Escolha sua câmera

Escolha a Gemini 305 se sua palma costuma ficar a 7–50 cm da câmera no punho. A Gemini 335Lg é apresentada apenas para comparação. Não é possível selecioná-la na interface de rastreamento.

| Parâmetro | [<u>Gemini 2</u>](https://www.seeedstudio.com/Orbbec-Gemini-2-3D-Camera-p-6464.html) | [<u>Gemini 335Lg</u>](https://www.seeedstudio.com/Orbbec-Gemini-335LG-3D-Camera-p-6541.html) | [<u>Gemini 336</u>](https://www.seeedstudio.com/Orbbec-Gemini-336-3D-Camera-3D-p-6662.html) | [<u>Gemini 305</u>](https://www.seeedstudio.com/Orbbec-Gemini-305-p-7053.html) | [<u>RealSense D435i</u>](https://www.seeedstudio.com/Intel-RealSense-Depth-Camera-D435i-p-4423.html) |
| --- | --- | --- | --- | --- | --- |
| **Compra** | <CompactPurchaseLink href="https://www.seeedstudio.com/Orbbec-Gemini-2-3D-Camera-p-6464.html" aria-label="Buy Gemini 2 from Seeed Studio">Compre agora</CompactPurchaseLink> | <CompactPurchaseLink href="https://www.seeedstudio.com/Orbbec-Gemini-335LG-3D-Camera-p-6541.html" aria-label="Buy Gemini 335Lg from Seeed Studio">Compre agora</CompactPurchaseLink> | <CompactPurchaseLink href="https://www.seeedstudio.com/Orbbec-Gemini-336-3D-Camera-3D-p-6662.html" aria-label="Buy Gemini 336 from Seeed Studio">Compre agora</CompactPurchaseLink> | <CompactPurchaseLink href="https://www.seeedstudio.com/Orbbec-Gemini-305-p-7053.html" aria-label="Buy Gemini 305 from Seeed Studio">Compre agora</CompactPurchaseLink> | <CompactPurchaseLink href="https://www.seeedstudio.com/Intel-RealSense-Depth-Camera-D435i-p-4423.html" aria-label="Buy RealSense D435i from Seeed Studio">Compre agora</CompactPurchaseLink> |
| **Ideal para** | Visão robótica geral e SLAM | Robôs industriais, AMRs e cabos longos | Robôs para ambientes externos e iluminação difícil | Montagem no punho e preensão a curta distância | Robôs móveis e SLAM visual-inercial |
| **Tecnologia de profundidade** | Estereoscopia infravermelha ativa | Estereoscopia ativa e passiva | Estereoscopia ativa e passiva | Estereoscopia passiva | Estereoscopia infravermelha ativa |
| **Alcance recomendado** | 0,2–5 m | 0,25–6 m | 0,26–3 m | 7–50 cm | 0,3–3 m |
| **Alcance operacional** | 0,15–10 m | 0,17–20 m+ | 0,10–20 m+ | 4–100 cm+ | Aprox. 0,2–10 m |
| **Resolução de profundidade** | 1280 × 800 a 30 fps | 1280 × 800 a 30 fps<br />848 × 480 a 60 fps | 1280 × 800 a 30 fps | 1280 × 800 a 30 fps<br />848 × 480 a 60 fps | 1280 × 720 a 30 fps<br />848 × 480 a 90 fps |
| **Resolução de cor** | 1920 × 1080 a 30 fps | 1280 × 800 a 60 fps | 1920 × 1080 a 30 fps | 1280 × 800 a 60 fps | 1920 × 1080 a 30 fps |
| **Obturador de cor** | Sequencial | Global | Sequencial | Global | Sequencial |
| **IMU** | Sim | Sim | Sim | Não | Sim |
| **Conexão** | USB 3.0 Tipo C | GMSL2 (FAKRA-Z) ou USB | USB 3.0 Tipo C | USB 3.0/2.0 Tipo C | USB 3.1 Gen 1 Tipo C |
| **Proteção contra ingresso** | IP5X | IP65 | IP5X | IP54 | Sem classificação IP |
| **Dimensões** | 90 × 25 × 30 mm | 124 × 29 × 36 mm | 90 × 25 × 30,7 mm | 42 × 42 × 23 mm | 90 × 25 × 25 mm |
| **Peso** | 98 g | 164 g | 99 g | 68 g | 75 g |
| **Principal vantagem** | Ampla faixa de profundidade para detecção 3D geral | Conexão GMSL2 segura de até 15 m e proteção industrial | Um filtro de passagem de infravermelho estabiliza as leituras de profundidade em condições de ofuscamento, sombras e luz solar intensa | Design compacto otimizado para curtas distâncias | Amplo campo de visão, sensores de profundidade com obturador global e IMU integrada para rastreamento de movimento |

Para atender às classificações IP das câmeras Gemini 335Lg, 336 e 305, conecte e fixe um cabo com a classificação de proteção correspondente.

## Escolha um suporte para a câmera

As câmeras Gemini 2, D435i e Gemini 336 usam o suporte nivelado V1, com um URDF de câmera separado para cada modelo. A figura mostra o modelo STL do suporte compartilhado em três vistas; suas legendas estão em chinês:

<p align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/camera_follow/gemini2-level-mount.png" alt="Perspective, top, and side views of the mount shared by Gemini 2, Gemini 336, and D435i" />
</p>

A figura indica as dimensões da caixa delimitadora do modelo como X 95,8 × Y 51,0 × Z 25,1 mm. Baixe os arquivos STEP e STL no [diretório do suporte compartilhado](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/tree/main/models/wrist_camera/gemini2-gemini336-d435i).

A Gemini 305 usa um suporte nivelado centralizado separado, mostrado abaixo em uma prévia do modelo STL. O suporte também é compatível com a D405; as opções de câmera para o programa a seguir dependem do que o projeto oferece suporte.

<p align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/camera_follow/gemini305-level-mount.png" alt="Perspective, top, and side views of the mount shared by Gemini 305 and D405" />
</p>

As legendas da figura estão em chinês e indicam as dimensões da caixa delimitadora do modelo como X 46,0 × Y 73,4 × Z 24,7 mm. Consulte o [modelo STL do suporte](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/models/wrist_camera/meshes/Gemini305_D405_Mount.stl) e as [notas do modelo](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/models/wrist_camera/README.md). A carcaça da câmera Gemini 305 é representada de forma aproximada no modelo URDF.

Os centros ópticos e as posições de montagem variam entre as câmeras. Essas poses são montagens CAD nominais. Antes de usar, confira a montagem, o campo de visão e o URDF em relação à configuração física e, em seguida, verifique a direção do movimento em baixa velocidade.

## Instalar o projeto e as dependências

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Obter o projeto e criar um ambiente</h4>
    <p className="rebot-step-label">Etapa 1</p>

Execute os comandos a seguir em um terminal Linux:

```bash
git clone https://github.com/Yang-Ci/reBot_RS_Camera-Follow.git
cd reBot_RS_Camera-Follow
python3.10 -m venv .venv-arm
.venv-arm/bin/python -m pip install -r requirements.txt
```

Instale e verifique o SDK da sua câmera. Para a D435i, instale também as vinculações Python do RealSense neste ambiente:

```bash
.venv-arm/bin/python -m pip install 'pyrealsense2>=2.54'
```

O arquivo [requirements-d435i.txt](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/requirements-d435i.txt) do projeto fornece um conjunto de dependências para uso da D435i apenas com visão; o controle do robô real também exige as dependências principais. Se a instalação falhar, verifique a versão do Python, as bibliotecas do sistema, as permissões do dispositivo e o SDK da câmera.
  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>Verificar os recursos incluídos</h4>
    <p className="rebot-step-label">Etapa 2</p>

O controlador do robô, o URDF do RS, o modelo web e os recursos de detecção de mãos no navegador estão incluídos neste repositório. Não é necessário clonar outros projetos nem definir caminhos para os recursos. Verifique os arquivos a partir da raiz do projeto:

```bash
ls vendor/rebot_control
ls assets/robot/description/urdf/ReBot_Arm_RS.urdf
ls web/lib/mediapipe
```

Esses comandos devem listar os diretórios ou o arquivo correspondentes. As dependências Python e o SDK da câmera ainda precisam ser instalados. Consulte as [notas sobre os recursos incluídos](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/assets/README.md) para conhecer as fontes.
  </div>
</section>
</div>

## Verificar a pose da câmera

Por padrão, Gemini 2, D435i, Gemini 305 e Gemini 336 usam a pose nominal da câmera em CAD de seus respectivos arquivos URDF; não é necessário um arquivo de calibração mão-olho. Gemini 2, D435i e Gemini 336 usam seus respectivos modelos nivelados V1. A D435i seleciona o referencial óptico de acordo com a imagem colorida ou infravermelha atual. A Gemini 305 usa o modelo de suporte nivelado centralizado.

Antes de usar, certifique-se de que a câmera física e o suporte correspondam ao URDF selecionado e, em seguida, verifique a direção do movimento em baixa velocidade. As poses nominais em CAD não são resultados de medições. Consulte as [notas do modelo de pulso](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/models/wrist_camera/README.md) para obter detalhes.

## Verificar a prévia da câmera

Inicie o serviço web a partir da raiz do projeto:

```bash
python3 web/server.py
```

No mesmo computador, acesse [http://127.0.0.1:8765](http://127.0.0.1:8765). O serviço aceita conexões apenas na máquina local. A interface web atual está em chinês: selecione **Real Robot Control** (controle do robô real), selecione a câmera conectada e clique em **Open Camera** (abrir câmera) para verificar a imagem antes de conectar o braço. A imagem de profundidade inserida nas prévias da Gemini ajuda a verificar se há dados de profundidade disponíveis; ela não é um dispositivo de medição ou segurança.

Para **Computer Camera Simulation** (simulação com a câmera do computador), alterne o modo, clique em **Enable Camera** (ativar câmera) e permita o acesso pelo navegador. Esse modo movimenta apenas o modelo web; ele não controla o braço físico, não estima a profundidade da palma nem executa a cinemática inversa do efetuador final.

Para executar a visão da Gemini 336 sem conectar o braço:

```bash
.venv-arm/bin/python palm_follow_grasp.py --camera gemini336 --no-arm
```

Se nenhuma imagem aparecer, verifique a conexão da câmera, as permissões do dispositivo, o SDK e se outro programa está usando a câmera. Se o modelo web não aparecer, verifique se os recursos `assets/` e `web/lib/` do repositório estão completos.

## Iniciar o acompanhamento com o robô real

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Verificar o equipamento e a área de trabalho</h4>
    <p className="rebot-step-label">Etapa 1</p>

Feche outros programas que estejam usando CAN e verifique a pose da câmera, as posições zero das juntas, a posição inicial, a área de trabalho e a parada de emergência física. Certifique-se de que os trajetos da pose atual até a posição inicial e de volta à posição zero estejam livres.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>Selecionar a câmera e a predefinição de baixa velocidade</h4>
    <p className="rebot-step-label">Etapa 2</p>

Selecione a câmera na página web. Na primeira execução, use **Low-Speed Validation** (validação em baixa velocidade) e **Keep Gripper Position** (manter a posição da garra). A predefinição de baixa velocidade define os ganhos de acompanhamento e horizontal como 1,5 e limita a velocidade do efetuador final a 0,10 m/s. Essas configurações se aplicam apenas à execução atual e não são gravadas nos arquivos de configuração.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>Inicializar o robô real</h4>
    <p className="rebot-step-label">Etapa 3</p>

Clique em **Initialize Real Robot** (inicializar o robô real). O programa assume o controle da câmera, habilita o braço e o move para a posição inicial. Observe o movimento real; quando a posição inicial for alcançada, o braço aguardará um comando de início.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">4</span>
  <div className="rebot-step-content">
    <h4>Iniciar o acompanhamento da palma</h4>
    <p className="rebot-step-label">Etapa 4</p>

Pressione `R`, clique em **Start Following** (iniciar acompanhamento) ou mantenha a palma aberta por 3 segundos para começar. Mova a mão lentamente para verificar a direção e a amplitude reais do movimento. Se **Pinch Control** (controle por pinça) estiver selecionado, junte o polegar e o indicador para controlar a garra enquanto o acompanhamento estiver ativado.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">5</span>
  <div className="rebot-step-content">
    <h4>Pausar e sair</h4>
    <p className="rebot-step-label">Etapa 5</p>

Pressione a barra de espaço para pausar. Clique em **Exit and Return to Zero** (sair e retornar à posição zero) ou pressione `Q` / `Esc` para solicitar que o programa interrompa o acompanhamento, retorne à posição zero e desabilite os motores. Uma solicitação de saída durante a inicialização é processada após sua conclusão; em caso de emergência, use a parada de emergência física.

  </div>
</section>
</div>

Quando a palma deixa de ser detectada por um breve período, o programa pode extrapolar sua posição por tempo limitado; após uma perda mais longa, ele mantém a posição. O movimento pode ser retomado automaticamente quando a mão for detectada novamente. Depois que um bloqueio de proteção por feedback ou da superfície da mesa pausar o sistema, pressione `R` ou clique no controle de retomada manualmente. O modelo web e a exibição da garra podem mostrar comandos ou estimativas e não devem ser usados como comprovação segura da posição real. Consulte o [guia da interface web](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/web/README.md) para obter detalhes sobre operação e proteção.

## Configuração e solução de problemas

| Sintoma | O que verificar |
| --- | --- |
| A prévia da câmera funciona, mas a inicialização falha | Verifique o modelo de câmera selecionado, o URDF, o CAN, a posição inicial, as posições zero das juntas e a mensagem de erro da página. |
| A direção ou a posição do acompanhamento está incorreta | Pause imediatamente e verifique a orientação física da câmera, a transformação entre a câmera e o braço, o URDF e as posições zero das juntas. Não mascare o problema aumentando a velocidade. |
| A mão ou a profundidade não é detectada | Verifique a iluminação, se a mão está no campo de visão, a imagem de profundidade e as conexões dos dispositivos; evite obstruções. |
| O braço não responde ou uma proteção o pausa | Verifique se outro programa está usando CAN, o feedback do dispositivo e as mensagens da página. Não contorne a proteção por feedback. |

`config/follow.yaml` controla a distância de acompanhamento, os ganhos, a velocidade e os parâmetros da área de trabalho. Quando a Gemini 336 é selecionada sem uma configuração personalizada, `config/follow_gemini336.yaml` também é aplicado. `config/grasp.yaml` mapeia o gesto de pinça para a garra. Consulte as opções de linha de comando com:

```bash
.venv-arm/bin/python palm_follow_grasp.py --help
```

:::warning
`--no-arm` é a opção apenas para visão. `--no-gripper` e `--no-follow` ainda se conectam ao braço. Verifique novamente a configuração e valide em baixa velocidade após alterar a configuração ou o hardware.
:::

## Recursos

- [Repositório do projeto e README mais recente](https://github.com/Yang-Ci/reBot_RS_Camera-Follow)
- [Operação da interface web e fontes de dados](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/web/README.md)
- [Manual de calibração, controle e diagnóstico](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/docs/技术手册.md)
- [Recursos incluídos e suas fontes](https://github.com/Yang-Ci/reBot_RS_Camera-Follow/blob/main/assets/README.md)
