---
title: "Controle de motores do gimbal PTZ e rastreamento ativo de alvos no NVIDIA Jetson"
description: "Curso full-stack de robótica móvel: 8.1 Controle dos Motores do Gimbal e Rastreamento Ativo de Alvos"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_gimbal_motor_control_active_target
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações do experimento: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 8.1 Controle dos Motores do Gimbal e Rastreamento Ativo de Alvos

[Inglês](/pt-br/jetson_mobile_robot_gimbal_motor_control_active_target)

Em robôs móveis, as câmeras geralmente são usadas para percepção do ambiente, detecção de objetos e navegação autônoma. Uma câmera fixa, porém, só consegue observar o ambiente em uma direção específica. Quando o alvo sai do campo de visão da câmera, o robô pode perder a capacidade de percebê-lo.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/01-gimbal-hardware.png" alt="A dual-axis motorized gimbal carrying a camera" /></div>


Ao adicionar um gimbal motorizado, o robô pode ajustar ativamente a direção de visão da câmera com base no que percebe e, assim, rastrear um alvo em tempo real. Combinar percepção visual e controle de movimento dessa forma é uma das principais aplicações da visão ativa.

## Objetivos de Aprendizagem e Pré-requisitos

- Explicar a diferença entre visão passiva e ativa e o papel do gimbal em cada uma.
- Descrever os eixos de rotação horizontal e inclinação de um gimbal de dois eixos e explicar por que a realimentação de posição é importante.
- Expressar o erro de rastreamento usando o deslocamento entre o centro da caixa de detecção e o centro da imagem.
- Explicar a contribuição de cada termo P, I e D e por que é razoável começar apenas com P.
- Descrever como a zona morta, a filtragem, a latência do sistema e os limites de velocidade afetam o comportamento do rastreamento.

Este capítulo aborda conceitos e princípios de controle antes da prática e não exige o conteúdo de mapeamento e navegação do M6. A prática executa comandos de terminal e programas Python em um Jetson, portanto, espera-se experiência básica com a linha de comando do Linux.

## 8.1.1 Da Visão Passiva à Visão Ativa

**Visão passiva** significa que o robô obtém informações do ambiente por meio de uma câmera fixa. A **visão ativa** permite que o robô ajuste a posição, a orientação ou a direção de visão da câmera com base nos resultados da percepção, para obter informações mais úteis.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/02-passive-vs-active.png" alt="Field of view in passive and active vision" /></div>


A diferença não se resume à capacidade de a câmera girar. Na visão passiva, o campo de visão é um cone fixo, e um alvo fora desse cone simplesmente não é observado. A visão ativa torna esse cone móvel, acrescentando ao sistema um grau de liberdade controlável: para onde olhar.

## 8.1.2 Estrutura e Princípio de Funcionamento de um Gimbal

Um gimbal é um atuador mecânico que ajusta a orientação espacial de um dispositivo. Ele é amplamente usado em robôs, drones, câmeras de segurança e equipamentos fotográficos. Robôs móveis normalmente usam um **gimbal de rotação horizontal e inclinação**, que controla as direções de visão horizontal e vertical da câmera por meio de dois eixos de rotação independentes.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/03-dual-axis-gimbal.png" alt="Mechanical structure of a dual-axis gimbal" /></div>


- Rotação horizontal / guinada: rotação horizontal
- Inclinação / arfagem: rotação vertical
- Câmera: sensor visual
- Motor: atuador de acionamento
- Codificador: realimentação de posição

Use servomotores de barramento com realimentação de posição para construir o gimbal de dois eixos, mantendo simples o controle do hardware. O gimbal precisa saber para onde está apontando antes de executar o próximo movimento a partir desse ângulo. Sem realimentação de posição, o controlador só consegue estimar o ângulo pelo tempo de acionamento, e o erro acumulado aparece diretamente como um desvio de apontamento.

## 8.1.3 Localização do Alvo em Coordenadas da Imagem

Use o OpenCV ou um modelo de detecção de objetos para obter a caixa delimitadora do alvo e, em seguida, calcule o centro do alvo.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/04-yolo-detection.png" alt="Detection boxes and confidence scores" /></div>

*Fonte da imagem: [demonstração ao vivo do YOLO](https://labs.itsyall.com/demos/yolo).*

Dada uma caixa de detecção $(x_1,y_1,x_2,y_2)$, o centro do alvo é:

$$
u=\frac{x_1+x_2}{2},\quad v=\frac{y_1+y_2}{2}.
$$

Com o centro da imagem em $(c_x,c_y)$, o erro de rastreamento é:

$$
e_x=u-c_x,\quad e_y=v-c_y.
$$

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/05-tracking-error.png" alt="Offset between the image center and the target center" /></div>


O cálculo do deslocamento entre o centro do alvo e o centro da imagem indica ao gimbal em que direção e quanto deve girar. O objetivo básico do rastreamento ativo de alvos é continuar ajustando a orientação do gimbal até que esse deslocamento se aproxime de zero.

**Pense a respeito:** O que o sinal do erro indica? Se $e_x>0$, de que lado do centro da imagem está o alvo e em que direção o eixo de rotação horizontal deve girar?

## 8.1.4 Rastreamento Ativo de Alvos Baseado em PID

Na prática, o alvo continua se movendo, portanto, o gimbal não pode fazer um único ajuste e parar. Ele precisa capturar imagens, calcular o erro e atualizar seu movimento repetidamente. Esse processo forma um **sistema de controle em malha fechada** típico.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/06-pid-loop.png" alt="PID-based active tracking loop" /></div>


### Fundamentos do Controle PID

PID (Proporcional-Integral-Derivativo) é um algoritmo clássico de controle por realimentação composto por três termos: proporcional, integral e derivativo. Sua forma básica é:

$$
U(t)=\underbrace{K_p e(t)}_{\text{Proporcional}}+\underbrace{K_i\int_0^t e(\tau)\,\mathrm{d}\tau}_{\text{Integral}}+\underbrace{K_d\frac{\mathrm{d}e(t)}{\mathrm{d}t}}_{\text{Derivativo}}.
$$

Em um sistema de rastreamento com gimbal, os eixos de guinada e arfagem podem ter, cada um, um controlador independente. Os três termos podem ser entendidos da seguinte forma:

| Termo | Função | Intuição |
| --- | --- | --- |
| P: proporcional | Produz uma saída de controle a partir do erro atual | Quanto mais distante do alvo, mais rápido o giro |
| I: integral | Acumula o erro passado para eliminar o desvio em regime permanente | Se continuar fora do alvo, continue corrigindo |
| D: derivativo | Ajusta a saída de acordo com a variação do erro | Reduza a velocidade ao se aproximar do alvo |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/07-pid-response.png" alt="System response under different damping" /></div>

*Fonte da imagem: [Explicação do controlador PID](https://electrical-world.com/posts/pid-controller-explained-loop-tunning-and-formulas).*

Se o ganho proporcional for muito pequeno, o gimbal responderá lentamente ao movimento do alvo. Se for muito grande, a latência do processamento visual e a do motor poderão causar ultrapassagem do alvo ou oscilação contínua. Parâmetros de controle adequados permitem que o gimbal alcance o alvo rapidamente, mantendo o movimento estável e suave.

Para uma tarefa simples de rastreamento, comece com o controle P e introduza I e D gradualmente, conforme o comportamento observado exigir. Um controlador PID completo não é necessário desde o início.

## 8.1.5 Questões de Engenharia na Visão Ativa

Em teoria, calcular continuamente o erro visual e acionar o motor é suficiente para rastrear um alvo. Aplicações reais em robôs também precisam lidar com ruído de detecção, latência do sistema, limites do motor e perda do alvo.

1. **Zona morta**

   Os resultados de detecção vêm de um modelo de estimativa, portanto, apresentam certa margem de erro. Mesmo quando o alvo está parado, o centro da caixa de detecção pode continuar se deslocando. Se o gimbal reagir a cada pixel de mudança, ele apresentará pequenas oscilações contínuas.

   Uma faixa de tolerância ao redor do centro da imagem, chamada zona morta, resolve esse problema. Quando o erro fica abaixo do limite, o gimbal para de fazer ajustes, eliminando movimentos desnecessários do motor.

2. **Filtragem do resultado da detecção**

   Para reduzir o efeito do ruído de detecção no controle do motor, suavize o centro do alvo com um filtro passa-baixa. Uma opção simples é uma média móvel exponencial:

   $$
   \hat e_t=\alpha e_t+(1-\alpha)\hat e_{t-1}.
   $$

   Aqui, $\alpha$ é o coeficiente do filtro, maior que 0 e menor ou igual a 1.

   <div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/08-filter-compare.png" alt="Visual error before and after filtering" /></div>


   A filtragem melhora a suavidade, mas uma filtragem mais intensa também aumenta a latência. É necessário equilibrar a velocidade de resposta e a estabilidade.

3. **Latência do sistema e frequência de controle**

   A velocidade de resposta de um sistema de visão ativa depende não apenas do motor, mas também da captura de imagens, da inferência de IA, da transferência de dados e do envio de comandos. Quando o processamento visual é lento, a posição do alvo que chega ao controlador pode já estar desatualizada, e o gimbal fica atrasado. Normalmente, a malha de controle visual e a malha de controle de baixo nível do motor operam em frequências diferentes.

## 8.1.6 Prática: Rastreamento Ativo de Alvos com um Gimbal de Dois Eixos no Jetson

Esta prática recebe imagens RGB como entrada, usa o YOLO26 para detectar uma banana e aciona um gimbal de dois eixos com base no deslocamento entre o centro da banana e o centro da imagem, para que a câmera rastreie ativamente o alvo.

### Objetivos do laboratório

1. Controlar os ângulos de rotação horizontal e inclinação do gimbal.
2. Detectar uma banana com o YOLO26 e exibir a caixa de detecção e a confiança na pré-visualização.
3. Ajustar a direção do gimbal com base no erro da imagem e observar o comportamento de rastreamento.
4. Entender como a zona morta, a filtragem e o controle proporcional não linear afetam a suavidade do movimento.

### Equipamentos

- reComputer Robotics J5012
- Câmera de profundidade USB Orbbec Gemini 335Lg
- Gimbal de dois eixos com servomotores WHEELTEC C06 e fonte de alimentação externa de 12 V
- Uma banana como alvo de rastreamento

Observação: esses dispositivos podem ser substituídos por outros modelos.

### Princípio de funcionamento

Após o YOLO26 detectar a banana, o centro do alvo e o centro da imagem são:

```text
target center: (u, v)
image center:  (cx, cy)
```

Os erros horizontal e vertical da imagem são:

```text
horizontal error: ex = u - cx
vertical error:   ey = v - cy
```

O programa aciona o eixo de rotação horizontal com base em `ex` e o eixo de inclinação com base em `ey`, para que a banana se mova em direção ao centro do quadro.

Para reduzir a oscilação, o programa de referência aplica as seguintes medidas:

1. **Filtragem da posição do alvo**: média móvel exponencial aplicada ao centro da detecção, reduzindo o efeito da instabilidade da caixa.
2. **Zona morta central**: interrompe o ajuste de um eixo quando seu erro é inferior a 30 pixels.
3. **Controle proporcional não linear**: move-se rapidamente para erros grandes e desacelera perto do alvo.
4. **Limite de velocidade**: a velocidade máxima de comando padrão é de 45°/s.
5. **Proteção contra perda do alvo**: quando a banana não é detectada, mantém a última posição conhecida do alvo.

O ganho integral `Ki` e o ganho derivativo `Kd` são ambos 0 por padrão, portanto, trata-se de um **controle P não linear**, e não de um controlador PID completo.

### Procedimento

**Etapa 1.** Conecte a câmera e a placa de controle do gimbal ao Jetson via USB e conecte a fonte de alimentação externa de 12 V à placa de controle.

**Etapa 2.** Pressione brevemente o botão **User** na placa de controle para alternar para o modo de controle serial.

Confirme os nós de dispositivo:

```bash
ls /dev/video*
ls /dev/ttyACM* /dev/ttyUSB* 2>/dev/null
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/09-device-nodes.png" alt="Confirming video and serial device nodes" /></div>


> Siga o manual do gimbal da câmera que você estiver usando para concluir essa configuração.

**Etapa 3.** Mova o gimbal para sua posição inicial.

Acesse o diretório do laboratório e defina a rotação horizontal como 40° e a inclinação como 120°:

```bash
cd ~/active-gimbal-lab
python3 gimbal_move.py 40 120
```

**Etapa 4.** Teste a detecção da banana.

Execute o comando a seguir na área de trabalho gráfica ou em um terminal que ofereça suporte ao encaminhamento X11:

```bash
python3 active_gimbal_tracking.py --confidence 0.25
```

Coloque a banana no campo de visão da câmera. Quando a detecção for bem-sucedida, o quadro exibirá uma caixa delimitadora, e o programa permanecerá no modo de pré-visualização sem controlar o gimbal. Pressione `q` ou `Esc` para sair.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/10-preview-detection.png" alt="Banana detection in preview mode" /></div>


**Etapa 5.** Inicie o rastreamento ativo.

Execute o comando a seguir em um terminal no Jetson:

```bash
python3 active_gimbal_tracking.py \
  --actuate \
  --port /dev/ttyACM0 \
  --confidence 0.25
```

Mova a banana lentamente e observe se o gimbal a mantém perto do centro do quadro. Pressione `q`, `Esc` ou `Ctrl+C` no terminal para interromper o programa.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/11-tracking-run.gif" alt="Active tracking in operation" /></div>


**Etapa 6.** Ajuste os parâmetros.

Se o gimbal oscilar, reduza o ganho e a velocidade máxima:

```bash
python3 active_gimbal_tracking.py \
  --actuate \
  --port /dev/ttyACM0 \
  --confidence 0.25 \
  --kp 0.18 \
  --max-speed 25
```

## 8.1.7 Resumo

Este capítulo apresentou os conceitos básicos de visão ativa, a estrutura mecânica de um gimbal de dois eixos, o método de controle dos motores e o rastreamento de alvos baseado em realimentação visual. Com essa malha fechada, o robô deixa de apenas receber informações visuais passivamente e passa a direcionar ativamente seu próprio campo de visão com base no que percebe.

Rastrear um alvo usando apenas um gimbal ainda apresenta limitações. Quando o alvo continua se movendo, o gimbal pode atingir seu limite mecânico de rotação; quando a distância do alvo muda, o gimbal não consegue ajustar a distância entre o robô e o alvo.

O próximo capítulo, 8.2 Coordenação entre gimbal e chassi e servocontrole visual, apresenta, portanto, um chassi móvel para que o robô possa não apenas olhar para o alvo, mas também se mover em direção a ele. Isso amplia a capacidade de rastreamento para acompanhamento do alvo.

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

