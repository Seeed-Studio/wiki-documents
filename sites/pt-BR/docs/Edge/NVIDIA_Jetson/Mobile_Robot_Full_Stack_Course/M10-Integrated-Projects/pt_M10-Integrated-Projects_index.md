---
title: "Projetos finais integrados M10 de robô móvel Jetson"
description: "Os projetos finais M10 do robô móvel Jetson fornecem código e configurações do GitHub para detecção de bananas baseada em câmera, navegação que considera cercas e tarefas de pick-and-place limitadas pela garra."
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_m_integrated_projects_overview
last_update:
  date: 12/24/2026
  author: Youjiang
---

> Código e configurações dos experimentos: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# M10 Projetos finais

> A câmera consegue ver uma banana de brinquedo além da cerca muito antes de a garra conseguir alcançá-la.

## Visão geral dos projetos

A câmera consegue ver uma banana de brinquedo além da cerca muito antes de a garra conseguir alcançá-la. Na vaga de estacionamento, acontece o contrário. Quanto mais o robô se aproxima, mais a fita desaparece sob o chassi.

No primeiro projeto, você decide até onde a base deve se mover antes de o braço assumir a tarefa. No segundo, você decide quando há evidências visuais insuficientes para continuar dando ré.

| [10.1 Manipulação móvel](/jetson_mobile_robot_mobile_manipulation_so101) | [10.2 Estacionamento em ré guiado por visão](/jetson_mobile_robot_vision_guided_reverse_parking) |
| :---: | :---: |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M10-Integrated-Projects/10.1_Mobile_Manipulation/approach.gif" alt="The base approaches the fence before the arm reaches out" /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M10-Integrated-Projects/08-visual-parking.gif" alt="Supervised reversing and a BEV replay from a separate run" /> |
| [Código e exemplo de preensão](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main/projects/mobile_manipulation) | [Código e exemplo de estacionamento](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main/projects/visual_parking) |

## Como estudar este módulo

Escolha um dos projetos. Comece pelo 10.1 após [9.1 Pegar e posicionar](/jetson_mobile_robot_so101_pick_and_place), ou pelo 10.2 se você já tiver composto uma visão panorâmica com quatro câmeras. Ambos os exercícios offline podem ser executados em um computador com Python 3.10.

| Laboratório | No seu computador | No robô |
| --- | --- | --- |
| 10.1 | Altere uma posição de destino e veja quando um braço consegue alcançá-la | J501, tração diferencial, Gemini 2 e dois braços SO-101 |
| 10.2 | Visualize uma trajetória a partir dos cantos da vaga e investigue uma parada | J501, tração diferencial com realimentação das rodas e quatro câmeras olho de peixe calibradas |

Ambos os projetos usam o serviço de chassi existente. O estacionamento também exige um serviço de visão aérea (BEV). Conclua o exercício offline antes de conectar o hardware. Execute um projeto por vez, com um operador presente.

---

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a melhor possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
