---
title: "Robô móvel NVIDIA Jetson M08: gimbal PTZ e visão ativa"
description: "Curso completo de robótica móvel: Camada de execução M8: Gimbal e visão ativa"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_m_ptz_and_active_vision_overview
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações do experimento: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# Camada de execução M8: Gimbal e visão ativa

[Inglês](/pt-br/jetson_mobile_robot_m_ptz_and_active_vision_overview)

> Deixe de apenas receber imagens; decida para onde olhar.

Os capítulos de percepção e decisão respondem como é o ambiente e para onde ir. Na camada de execução, o robô precisa se mover para obter informações. Este módulo aborda um gimbal de dois eixos: primeiro, a diferença entre visão passiva e ativa; depois, a malha que transforma um erro na imagem em um ângulo do motor; e, por fim, uma configuração de câmera e servomotor em um Jetson que mantém um alvo em movimento no campo de visão.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/01-gimbal-hardware.png" alt="A dual-axis motorized gimbal" /></div>

*Um gimbal motorizado de dois eixos com um módulo de câmera, que redireciona o campo de visão por meio de rotação horizontal e vertical.*

## Como estudar este módulo

| Capítulo | Pergunta central | Resultado |
| --- | --- | --- |
| [8.1 Controle dos motores do gimbal e rastreamento ativo de alvos](/pt-br/jetson_mobile_robot_gimbal_motor_control_active_target) | Como o deslocamento de uma caixa de detecção se transforma em um comando de ângulo para o gimbal? | Um registro de uma execução de rastreamento de banana |
| 8.2 Coordenação entre gimbal e chassi e servocontrole visual (em andamento) | Como o chassi segue um alvo em vez de apenas girar em sua direção? | Um experimento de acompanhamento de alvo |

O capítulo 8.1 é independente: ele requer um Jetson com câmera USB, um gimbal com servomotores e realimentação de posição e um alvo que possa ser detectado. O capítulo 8.2 acrescenta um chassi móvel, ampliando a capacidade de rastreamento para acompanhamento de alvos.

## Estrutura de diretórios

```text
M08-PTZ-and-Active-Vision/
├── README.md                        # this page
├── README_zh_CN.md
└── 8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/
    ├── README_en_US.md              # chapter text and lab procedure
    ├── README_zh_CN.md
    └── assets/images/               # figures
```

Uma lista de somas de verificação do módulo será adicionada quando o código correspondente estiver no repositório.

## Pré-requisitos e hardware

Antes do capítulo 8.1, é útil ter familiaridade com a formação de imagens por câmeras e caixas de detecção (consulte os capítulos relevantes de M2 e M4). O capítulo não depende do conteúdo de mapeamento e navegação de M6. O laboratório pressupõe conhecimentos básicos de terminal Linux e Python.

| Item | Dispositivo usado em 8.1 |
| --- | --- |
| Computação | reComputer Robotics J5012 |
| Visão | Câmera de profundidade USB Orbbec Gemini 335Lg |
| Atuação | Gimbal de dois eixos com servomotores WHEELTEC C06 + fonte de alimentação externa de 12 V |
| Alvo | Uma banana (fácil de detectar e geometricamente estável) |

Dispositivos equivalentes podem ser usados, mas os nós de dispositivo e o programa de controle do gimbal precisarão ser ajustados de acordo.

## Status atual

**Texto de 8.1:** concluído em inglês e chinês, abrangendo conceitos de visão ativa, estrutura do gimbal, cálculo do erro na imagem, fundamentos de PID, questões de engenharia e o procedimento completo do laboratório.

**Coordenação entre gimbal e chassi em 8.2:** em andamento. Introduz um chassi móvel e aborda servocontrole visual, manutenção de distância e coordenação quando o gimbal atinge seu limite.

**Código:** ainda não incluído neste repositório. Os comandos do laboratório fazem referência a `~/active-gimbal-lab` na máquina do experimento, que contém os dois scripts de entrada `gimbal_move.py` e `active_gimbal_tracking.py`. As instruções de uso serão adicionadas aqui quando o código for organizado no repositório.

## Veja também

- [8.1 Controle dos motores do gimbal e rastreamento ativo de alvos](/pt-br/jetson_mobile_robot_gimbal_motor_control_active_target)
- [Visão geral do curso](/pt-br/jetson_mobile_robot_course_overview)

---

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes formas de suporte e garantir que sua experiência com nossos produtos seja a melhor possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
