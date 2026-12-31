---
title: "M09 Braços robóticos: curso full-stack de manipulação móvel no Jetson"
description: "O módulo de braço robótico Jetson fornece código e configurações do GitHub para preensão acionada por servo, coleta de bananas e tarefas de manipulação móvel no M09."
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_m_robot_arms_overview
last_update:
  date: 12/24/2026
  author: Youjiang
---

> Código e configurações do experimento: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# M9 Braços Robóticos

> Os dedos se fecham, mas a banana de brinquedo permanece sobre a palha.

## [9.1 Pegar e posicionar com o SO-101](/jetson_mobile_robot_so101_pick_and_place)

Os dedos se fecham, mas a banana de brinquedo permanece sobre a palha. A leitura de profundidade estava errada ou a garra parou alto demais? Compare as imagens colorida e de profundidade e, em seguida, verifique cada posição durante a tentativa de pegar a banana.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/07-so101-grasp.gif" alt="An SO-101 lifts a toy banana from the straw" /></div>

Experimente o [exercício offline](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/mobile_manipulation/scripts/arm_only.py) no seu computador. Altere a distância e a altura do alvo para encontrar a primeira pose que o braço não consegue alcançar.

Os tópicos planejados incluem calibração mão-olho, MoveIt 2, Pinocchio e GraspNet.

## Leitura complementar · Aprendendo a agarrar a partir de demonstrações

No exercício offline da seção 9.1, você afastou a banana para verificar se a garra ainda conseguia alcançá-la. Agora imagine um operador guiando o braço para pegar a banana em várias posições diferentes. Como o robô poderia aprender a agarrá-la a partir dessas demonstrações?

O [curso prático da Seeed Studio sobre reBot Arm e NVIDIA Isaac](https://www.seeedstudio.com/sim-to-real-with-seeed-rebot-and-nvidia-isaac) usa o reBot Arm B601 RS para mostrar como gravar demonstrações teleoperadas com o LeRobot, treinar um modelo de visão-linguagem-ação (VLA) e implantá-lo no Jetson.

| Pergunta | Por onde começar no curso |
| --- | --- |
| O que você deve registrar durante uma operação de pegar um objeto? | Comece pela seção 3.1 para ver como associar cada quadro da câmera aos estados das juntas e aos comandos do operador registrados no mesmo instante. |
| Como a simulação pode complementar os dados do mundo real? | Leia as seções 1.3 e 3.4–3.5 para explorar os desafios de transferir habilidades da simulação para um robô real. Aprenda a coletar demonstrações no Isaac Sim e a variar a aparência de uma cena com o Cosmos Transfer. |
| Como saber se o braço aprendeu a agarrar? | As seções 3.2–3.3 abordam o treinamento de uma política GR00T 1.7 e seu teste no braço real. O capítulo 4 mostra como executar o modelo no Jetson com o TensorRT. |

Depois de ler a seção 3.1, reproduza novamente a animação acima e encontre o quadro em que os dedos começam a se fechar. É possível determinar a que altura acima da palha a garra está apenas com essa imagem? Como você usaria a imagem de profundidade e os ângulos das juntas no mesmo instante para verificar se a garra havia descido o suficiente para agarrar a banana?

---

## Suporte técnico e discussão sobre produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diferentes formas de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
