---
title: "9.1 Coleta e posicionamento com SO-101"
description: "Curso completo de robótica móvel: 9.1 Coleta e posicionamento com SO-101"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_so101_pick_and_place
last_update:
  date: 12/24/2026
  author: Youjiang
---

> Código e configurações do experimento: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 9.1 Coleta e posicionamento com SO-101

[M9 Braços robóticos](M09-Robot-Arms_index.md) · [10.1 Manipulação móvel](../M10-Integrated-Projects/10.1_Mobile_Manipulation.md)

Observe os dedos enquanto a garra desce. Eles precisam chegar aos dois lados da banana de brinquedo. Depois que se fecham, o braço precisa levantar a banana o suficiente para passar por cima da cerca.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/07-so101-grasp.gif" alt="An SO-101 lifts the banana over the fence and places it in the tray" /></div>

*Figura 9.1-1. A câmera fica entre dois braços SO-101. Um dos braços realiza a coleta a partir de uma posição fixa de montagem.*

## Objetivos de aprendizagem e pré-requisitos

- Localizar um objeto usando imagens coloridas e de profundidade.
- Verificar se a garra consegue pairar, descer e levantar.
- Usar a gravação para identificar onde uma coleta pode falhar.

[Calibração de câmera](../M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration.md) e [detecção de objetos do M4](../M04-AI-Vision-And-Edge-Acceleration/M04-AI-Vision-And-Edge-Acceleration_index.md) fornecem conhecimentos úteis. A seção 3 pode ser executada sem um robô.

## 1. Localizar um ponto de preensão

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/9.1_SO101_Pick_and_Place/rgbd.jpg" alt="A Gemini 2 color image and its aligned depth view" /></div>

*Figura 9.1-2. A Gemini 2 captura a imagem colorida à esquerda e a profundidade à direita. Alguns pixels não têm dados de profundidade utilizáveis.*

Uma caixa delimitadora pode incluir palha, postes da cerca e espaços vazios. Usamos o YOLO para segmentar a banana e procurar leituras de profundidade dentro de seu contorno.

| Quadro da câmera | Segmentação YOLO |
| :---: | :---: |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/9.1_SO101_Pick_and_Place/banana.png" alt="RGB crop from the camera recording" /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/9.1_SO101_Pick_and_Place/annotated.png" alt="The segmented banana above the fence" /> |

*Figura 9.1-3. Executamos offline os pesos YOLO26n-seg do robô na imagem à esquerda. A pontuação de 0,93 mede a confiança da detecção neste quadro. Ela não informa nada sobre a estabilidade da preensão.*

O [código de visão](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/mobile_manipulation/src/yolo_grasp.py) começa com uma janela de 5 × 5 ao redor do centro do alvo. Ele dá preferência à mediana das leituras de profundidade válidas dentro da máscara. Quando há poucas leituras, ele verifica os pixels próximos, expande a janela para 9 × 9 e depois para 15 × 15 e, por fim, recorre à mediana de todo o alvo.

Para uma imagem retificada, seja `(u, v)` o pixel do alvo e `fx, fy, cx, cy` os parâmetros intrínsecos da câmera. O ponto nas coordenadas da câmera é

```text
X = (u - cx) × Z / fx
Y = (v - cy) × Z / fy
Z = depth in metres
```

A câmera fica entre os braços. O [URDF](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/mobile_manipulation/models/dual_so101_gemini2_20mm.urdf) descreve sua posição em relação ao plano de montagem, `mount_plane`. Verifique essa transformação se mover o suporte da câmera. Mesmo uma máscara precisa pode resultar em erros sistemáticos se o suporte tiver se deslocado.

## 2. Quais posições a garra precisa alcançar?

No referencial de montagem, `x` aponta para a frente, `y` para a esquerda e `z` para cima. A câmera mede um ponto na superfície do objeto. Para posicionar os dedos nos dois lados, o [controlador](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/mobile_manipulation/src/robot_controller.py) ajusta esse ponto usando deslocamentos para o braço selecionado.

Suponha que o ponto de preensão corrigido esteja 5 cm acima do plano de montagem. A garra aberta paira 6 cm acima desse ponto, desce para se fechar ao redor do objeto e depois o levanta 8 cm. As três alturas são **11, 5 e 13 cm**.

O [solucionador de cinemática inversa](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/mobile_manipulation/src/kinematics.py) encontra os ângulos das articulações para cada posição e os usa como ponto de partida para a próxima. Verificar as três posições antes de mover o braço permite identificar casos em que ele consegue alcançar o objeto, mas não consegue levantá-lo.

## 3. Exercício offline: afastar a banana

Comece na raiz do [repositório do curso](https://github.com/Seeed-Projects/mobile-robot-full-stack-course). Este exercício usa o modelo do braço esquerdo e não precisa de câmera, dispositivo serial ou serviço em execução.

```bash
cd projects/mobile_manipulation
python3.10 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python scripts/arm_only.py
```

O alvo padrão `(0.18, 0.14, 0.05)` é um exemplo didático em metros, com os deslocamentos já aplicados. As coordenadas são independentes da gravação.

| Saída | Altura | Movimento a verificar |
| --- | ---: | --- |
| `hover` | 11 cm | Manter a garra aberta acima do objeto |
| `grasp` | 5 cm | Descer e fechar os dedos |
| `lift` | 13 cm | Levantar o objeto |

As três verificações devem retornar `OK`. Mova o alvo para 90 cm à frente, mantendo sua posição lateral e altura inalteradas.

```bash
python scripts/arm_only.py --xyz 0.90 0.14 0.05
```

A primeira linha agora mostra `hover` e `UNREACHABLE`. O braço não consegue alcançar a posição inicial acima da banana, então o exercício é interrompido. Experimente algumas distâncias intermediárias. Até que distância o braço ainda consegue alcançar as três posições nessas alturas?

O script completo do exercício está disponível no GitHub: [arm_only.py](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/mobile_manipulation/scripts/arm_only.py).

## 4. Verificar a coleta e o posicionamento no vídeo

| Aproximação | Posicionamento |
| :---: | :---: |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/9.1_SO101_Pick_and_Place/grip.jpg" alt="Gripper descending toward the banana" /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/9.1_SO101_Pick_and_Place/place.jpg" alt="Arm carrying the banana back over the tray" /> |

Depois de levantar o objeto, o braço se move para uma posição predefinida acima da bandeja, abre a garra e se recolhe. O exercício verifica os ângulos das articulações em três posições. Assista ao vídeo para verificar se a banana permanece entre os dedos, passa por cima da cerca e chega à bandeja.

| Sintoma | Primeira verificação |
| --- | --- |
| Detecção sem ponto de preensão | Inspecione a cobertura de profundidade e o alinhamento entre RGB e profundidade. |
| Erros repetidos em uma direção | Verifique a transformação da câmera, os pontos zero das articulações e os deslocamentos de cada braço. |
| A garra se fecha no ar | Verifique a altura de descida pela lateral, a orientação do punho e o espaçamento entre os dedos. |

[Próximo · 10.1 Manipulação móvel](../M10-Integrated-Projects/10.1_Mobile_Manipulation.md)

---

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
