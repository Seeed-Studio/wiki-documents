---
title: "Desenvolvimento Full-Stack de Robôs Móveis na Prática"
description: "Curso de desenvolvimento full-stack de robôs móveis: Desenvolvimento Full-Stack de Robôs Móveis na Prática"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_course_overview
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações dos experimentos: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

<div align="center">

# Desenvolvimento Full-Stack de Robôs Móveis na Prática

### Um curso de código aberto sobre inteligência incorporada e sistemas autônomos baseado no reComputer J501 (Jetson AGX Orin)

Construa um ciclo completo de desenvolvimento de robótica móvel, desde a integração de sensores, percepção por IA, SLAM e navegação autônoma até a compreensão semântica, visão ativa e preensão robótica.

[![Status](https://img.shields.io/badge/Status-Work%20in%20Progress-orange)](#status-do-projeto)
[![Plataforma](https://img.shields.io/badge/Platform-reComputer%20J501-76B900)](#hardware-e-software)
[![JetPack](https://img.shields.io/badge/JetPack-6.2-76B900)](#hardware-e-software)
[![ROS](https://img.shields.io/badge/ROS%202-Humble-22314E)](#hardware-e-software)
[![Licença](https://img.shields.io/badge/License-TBD-lightgrey)](#licença-de-código-aberto)

</div>

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/images/readme_en.png" alt="image" /></div>

## Visão Geral do Projeto

Este projeto é um curso prático de código aberto para desenvolvedores de robótica, engenheiros de IA e estudantes universitários. Ele usa o **Seeed Studio reComputer J501 (Jetson AGX Orin 32GB/64GB)** como plataforma central de computação e aborda:

```text
Perception -> Cognition -> Decision -> Actuation -> Deployment
```

O curso enfatiza a integração de sistemas em robôs reais, em vez de explicar apenas um algoritmo isoladamente. O conteúdo será disponibilizado progressivamente. Se você tem interesse neste projeto, dê uma estrela e contribua conosco.


## Destaques do Curso

- **Pilha tecnológica completa**: abrange Jetson, ROS 2, visão, LiDAR, SLAM, Nav2, VLN, braços robóticos e otimização de implantação.
- **Progressão estruturada**: começa com sensores e fundamentos de sistemas de coordenadas e avança para navegação, compreensão semântica e preensão.
- **Prática com hardware real**: usa J501, câmeras, LiDAR, chassi, PTZ e braços robóticos como plataforma principal de validação.
- **Resultados verificáveis por capítulo**: cada módulo fornece código, configuração, etapas dos experimentos, resultados esperados e problemas comuns.
- **Orientado à engenharia**: o curso termina com TensorRT, DeepStream, Isaac ROS, monitoramento de sistemas e OTA.


<a id="project-status"></a>

## Módulos do Curso

O curso está planejado em **11 módulos, com cerca de 43 horas de aula** no total. A partir de **22 de julho de 2026**, o plano é concluir um módulo a cada duas semanas. Se não houver grandes mudanças, todos os módulos deverão ser concluídos antes de **22 de dezembro de 2026**.

| Módulo | Tema                                                                                                                                    | Conteúdo Principal                                                                                   | Status                                                               |
| ------ | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| M1     | Introdução à Plataforma e Ambiente de Desenvolvimento                                                                                        | J501, JetPack, Docker, ROS 2                                                                   | ✅ Concluído                                                          |
| M2     | Fundamentos de Sistemas de Visão                                                                                                                | CSI, GMSL2, RGB-D, calibração, BEV                                                            | ✅ Concluído                                                          |
| M3     | LiDAR e Fusão de Múltiplos Sensores                                                       | LiDAR, IMU, GNSS, CAN-FD, PTP, EKF                                                             | ✅ Concluído                                                          |
| M4     | Visão por IA e Aceleração na Borda                                                                                                          | YOLO, rastreamento, segmentação, pose 6D, Isaac ROS                                               | ✅ Concluído                                                          |
| M5     | Reconstrução 3D e SLAM                                                                                                               | ORB-SLAM3, Fast-LIO, R3LIVE, 3DGS, mapas semânticos                                               | ✅ Concluído                                                      |
| M6     | [Camada de Decisão: Localização, Navegação e Planejamento de Trajetórias](M06-Localization-Navigation-and-Path-Planning/M06-Localization-Navigation-and-Path-Planning_index.md) | Mapeamento com LiDAR, salvamento de mapas, relocalização com AMCL, planejamento global/local, detecção de obstáculos por nuvem de pontos | ✅ Concluído |
| M7     | [Navegação por Visão e Linguagem](M07-Vision-Language-Navigation/M07-Vision-Language-Navigation_index.md) · [Código](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/code/README.md) | Fundamentos de VLN, princípios do LightNav, simulação de chassi com Jetson, demonstração de navegação até uma geladeira | ✅ Concluído |
| M8     | [Camada de Execução: Gimbal e Visão Ativa](M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking.md) | Controle de PTZ, rastreamento de alvos, coordenação do chassi | ✅ Concluído |
| M9     | Braço Robótico e Manipulação                                                                                                             | MoveIt 2, Pinocchio, calibração mão-olho, GraspNet                                            | ⏳ Planejado                                                            |
| M10    | Projetos Integrados                                                                                                                      | inspeção, BEV+3DGS, VLN, preensão semântica                                                   | ⏳ Planejado                                                            |

> O status de progresso será atualizado para `✅ Completed` após o lançamento de cada módulo, juntamente com a documentação, o código, as configurações, os resultados dos testes e os vídeos de demonstração correspondentes.


<a id="hardware-and-software"></a>

## Hardware Principal

| Categoria | Configuração Recomendada |
|---|---|
| Controlador Principal | [reComputer Robotics J5012](https://www.seeedstudio.com/reComputer-Robotics-J5012-with-GMSL-extension-board-p-6682.html) |
| Visão | Câmeras CSI / GMSL2 / RGB-D |
| Localização | LiDAR, IMU, GNSS |
| Atuação | Chassi móvel, PTZ de 2 eixos, reBot ou braço robótico compatível |
| Barramento | CAN-FD, UART, Ethernet |
| Alimentação | Sistema de alimentação do robô móvel |

Você não precisa comprar todo o hardware de uma só vez. Os primeiros módulos podem ser concluídos apenas com o J501 e uma câmera. O hardware relacionado à navegação e ao braço robótico pode ser adicionado gradualmente mais tarde.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/images/amr_structural_frame.jpg" alt="image" /></div>

### Lista de Materiais do Chassi

Acesse o [GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course) para obter a lista de materiais (BOM) mais recente.

### SDK Python do Chassi DM-H65

O repositório inclui um [SDK Python instalável para o chassi de duas rodas DM-H65](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/README.md), com comunicação SocketCAN, controle de acionamento diferencial, diagnóstico por CLI, serviços Jetson e uma interface web para depuração remota. Essa integração usa apenas Python; nenhuma implementação em C++ está incluída.


## Estrutura do Repositório

```text
mobile-robot-full-stack-course/
├── hardware/             # Hardware-related files
├── docs/                 # Course documentation
├── projects/             # Integrated projects
├── hardware/             # Mobile chassis Python drivers and WebUI
├── assets/               # Images and videos
├── README.md
├── README_CN.md
├── CONTRIBUTING.md
└── LICENSE
```


## Público-Alvo e Pré-requisitos

Indicado para:

- iniciantes em ROS 2 e desenvolvimento de robótica;
- engenheiros de IA, visão computacional e computação de borda;
- desenvolvedores de AMR, AGV, robôs de inspeção e robôs de serviço;
- estudantes universitários, instrutores e equipes de laboratório.

Recomenda-se conhecimento básico de Linux, Python, Git e álgebra linear. Os fundamentos de ROS 2, Docker e Jetson serão apresentados no curso.


<a id="open-source-license"></a>

## Licença de Código Aberto

Este projeto será disponibilizado integralmente como código aberto. Todo o conteúdo do curso desenvolvido pela equipe será tornado público, incluindo:

- documentação do curso e instruções de laboratório;
- código-fonte ROS 2 e arquivos de configuração;
- Dockerfiles, scripts de instalação e ferramentas de implantação;
- scripts de conversão de modelos, testes e avaliação de desempenho;
- código dos projetos integrados e soluções de integração de sistemas;
- dados de exemplo, imagens e recursos de demonstração que possam ser distribuídos publicamente.

Os termos específicos da licença serão definidos no arquivo `LICENSE` da raiz e nas notas de licença específicas de cada subdiretório. Código, documentação, dados e arquivos de projeto de hardware podem usar diferentes licenças de código aberto, dependendo do tipo de conteúdo.


## Avisos de Segurança

Sistemas robóticos envolvem baterias, motores, braços robóticos e peças que se movem em alta velocidade. Antes de operar hardware real, certifique-se de:

- configurar uma parada de emergência;
- limitar a velocidade do chassi e do braço robótico;
- verificar a alimentação e a fiação;
- desobstruir a área de movimentação;
- concluir primeiro a simulação ou a validação em baixa velocidade;
- evitar executar políticas não verificadas em ambientes com muitas pessoas.


## Comunidade

Participe da comunidade para fazer perguntas, compartilhar seus projetos e se conectar com outros desenvolvedores:

- [Discord](https://discord.gg/9PQnDAHmkK)
- [Grupo do Facebook](https://www.facebook.com/groups/rebotarm)


## Agradecimentos

Este curso usará ou fará referência a projetos de código aberto, incluindo ROS 2, NVIDIA Jetson, Isaac ROS, Nav2, MoveIt 2, OpenCV, PyTorch, Open3D, ORB-SLAM3, Fast-LIO, LIO-SAM, 3D Gaussian Splatting, GraspNet e LeRobot.


<div align="center">

**De “ver” a “entender”, de “mobilidade autônoma” a “manipulação autônoma”.**

Dê uma estrela, acompanhe, crie uma bifurcação e contribua.

</div>

---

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
