---
title: "Fusão de sensores EKF no Jetson para estimativa de estado de robôs móveis"
description: "Curso full-stack de robótica móvel: 3.4 Fusão de sensores: introdução ao EKF e à estimação de estado"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_ekf_state_estimation
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações do experimento: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 3.4 Fusão de sensores: introdução ao EKF e à estimação de estado

Um robô móvel precisa de mais do que um conjunto de leituras conflitantes de sensores. Ele precisa de uma trajetória de estado contínua, com incerteza quantificada, que os sistemas de controle e navegação possam usar. Esta lição apresenta o Filtro de Kalman Estendido (EKF), usa o `robot_localization` do ROS 2 para fundir dados de odometria das rodas e da IMU e apresenta a arquitetura padrão para localização global com GNSS.

## Objetivos de aprendizagem

- Entender estado, predição, observação, covariância e ganho de Kalman;
- Configurar um EKF para um robô móvel bidimensional;
- Selecionar os campos corretos das mensagens para fusão e evitar reutilizar informações da mesma fonte;
- Identificar problemas de fusão causados por covariâncias, marcas de tempo e referenciais de coordenadas;
- Projetar uma arquitetura de duas camadas com estimação local contínua e estimação global baseada em GNSS.

## 3.4.1 Que problema a estimação de estado resolve?

Para um robô bidimensional, um possível vetor de estado é:

$$
\mathbf{x}=[x,y,\psi,v_x,v_y,\dot{\psi},a_x,a_y]^T
$$

Aqui, $x,y$ representam a posição, $\psi$ é a guinada, $v$ é a velocidade, $\dot{\psi}$ é a taxa de guinada e $a$ é a aceleração.

Um ciclo do EKF contém duas etapas:

1. **Predição**: propagar o estado anterior pelo modelo de movimento e aumentar sua incerteza;
2. **Atualização**: comparar as observações dos sensores com a predição e corrigir o estado de acordo com suas covariâncias.

Uma formulação simplificada é:

$$
\hat{x}_{k|k-1}=f(\hat{x}_{k-1|k-1},u_k)
$$

$$
K_k=P_{k|k-1}H_k^T(H_kP_{k|k-1}H_k^T+R_k)^{-1}
$$

$$
\hat{x}_{k|k}=\hat{x}_{k|k-1}+K_k(z_k-h(\hat{x}_{k|k-1}))
$$

$P$ é a covariância da estimativa de estado, $R$ é a covariância da medição e $K$ é o ganho de Kalman. Uma covariância de medição menor faz com que o filtro confie mais nessa medição. Portanto, definir incorretamente uma covariância como zero ou como um valor irrealisticamente pequeno pode permitir que um sensor ruidoso domine toda a estimativa.

## 3.4.2 Arquitetura de fusão usada nesta lição

Primeiro, construa um fluxo de fusão local que não dependa de GNSS:

```text
/wheel/odometry ─┐
                  ├─ EKF local ─→ /odometry/filtered ─→ odom → base_link
/imu/data ────────┘
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.4_EKF_and_State_Estimation/images/ekf_sensor_fusion.png" alt="Wheel speed, IMU, and GNSS fused by an EKF into a continuous state trajectory" /></div>

> Figura 3.4: As medições de velocidade das rodas, IMU e GNSS têm diferentes características de precisão e deriva. O filtro combina predição e observação para produzir uma trajetória contínua com uma faixa de incerteza.

Princípios de seleção:

- A odometria das rodas fornece a velocidade de avanço do robô, `vx`;
- A IMU fornece a taxa de guinada, `vyaw`;
- Ative `two_d_mode` para um chassi com acionamento diferencial, a fim de restringir `z/roll/pitch`;
- Não inclua na fusão uma orientação absoluta baseada em magnetômetro que não tenha sido verificada na configuração inicial;
- Não trate posição, velocidade e orientação derivadas dos mesmos encoders das rodas como medições independentes.

## 3.4.3 Instalação e verificações das entradas

```bash
sudo apt update
sudo apt install -y ros-humble-robot-localization

ros2 topic info /wheel/odometry --verbose
ros2 topic info /imu/data --verbose
ros2 topic hz /wheel/odometry
ros2 topic hz /imu/data
```

Antes de iniciar o EKF, verifique todos os itens a seguir:

- Ambas as mensagens têm marcas de tempo válidas no mesmo domínio de tempo;
- Existe uma transformação estática `base_link → imu_link`;
- Os dados de odometria das rodas e da IMU seguem a convenção `x` para a frente, `y` para a esquerda e `z` para cima;
- As unidades de velocidade linear e angular são `m/s` e `rad/s`, respectivamente;
- As covariâncias são diferentes de zero e correspondem aproximadamente à variância das medições estáticas;
- Nenhum outro nó está publicando `odom → base_link` simultaneamente.

## 3.4.4 Configuração mínima viável do EKF

Crie `config/ekf_local.yaml`:

```yaml
ekf_filter_node:
  ros__parameters:
    frequency: 30.0
    sensor_timeout: 0.2
    two_d_mode: true
    publish_tf: true
    print_diagnostics: true

    map_frame: map
    odom_frame: odom
    base_link_frame: base_link
    world_frame: odom

    odom0: /wheel/odometry
    odom0_config: [false, false, false,
                   false, false, false,
                   true,  false, false,
                   false, false, false,
                   false, false, false]
    odom0_queue_size: 10
    odom0_differential: false
    odom0_relative: false

    imu0: /imu/data
    imu0_config: [false, false, false,
                  false, false, false,
                  false, false, false,
                  false, false, true,
                  false, false, false]
    imu0_queue_size: 50
    imu0_differential: false
    imu0_relative: false
    imu0_remove_gravitational_acceleration: false

    process_noise_covariance: [
      0.05, 0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.05, 0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.06, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.03,0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.03,0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.06,0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.025,0.0,0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.025,0.0,0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.04,0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.01,0.0, 0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.01,0.0, 0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.02,0.0, 0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.01,0.0, 0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.01,0.0,
      0.0,  0.0,  0.0,  0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.015]
```

Os 15 valores booleanos correspondem, em ordem, a `x, y, z, roll, pitch, yaw, vx, vy, vz, vroll, vpitch, vyaw, ax, ay, az`. Este exemplo funde apenas `vx` derivado das rodas e `vyaw` da IMU, criando uma configuração de referência fácil de diagnosticar.

`process_noise_covariance` é apenas um exemplo inicial, não uma solução universal para todos os robôs. Os parâmetros de produção devem ser ajustados de acordo com o modelo de movimento, o ciclo de controle e os dados medidos.

Inicie o filtro:

```bash
ros2 run robot_localization ekf_node --ros-args \
  --params-file ~/robot_ws/src/<your_package>/config/ekf_local.yaml
```

## 3.4.5 Verificação da saída

```bash
ros2 topic hz /odometry/filtered
ros2 topic echo /odometry/filtered --once
ros2 run tf2_ros tf2_echo odom base_link
ros2 topic echo /diagnostics
```

Teste na seguinte ordem:

1. **Parado**: a posição não deve variar rapidamente, e a velocidade deve permanecer próxima de zero;
2. **Linha reta**: `x` deve aumentar na direção correta, com deriva lateral limitada;
3. **Rotação no lugar**: a posição deve mudar pouco, e a guinada deve permanecer contínua;
4. **Trajeto retangular**: o erro de posição final deve ser menor ou, pelo menos, não maior que o da integração bruta das rodas;
5. **Desconecte brevemente uma entrada**: o filtro deve fazer predições por um curto período e emitir um diagnóstico; a recuperação não deve causar um salto grande.

Exiba juntos no RViz2 o trajeto bruto da odometria das rodas e o trajeto resultante da fusão. Não avalie apenas se a trajetória parece mais suave; compare o erro no ponto final, o erro de orientação, a latência e se a covariância cresce de forma razoável.

## 3.4.6 Ajuste da covariância

Comece pelas medições:

1. Registre de 5 a 10 minutos de dados da IMU enquanto o robô estiver parado;
2. Calcule a média, a variância e a deriva ao longo do tempo para cada eixo;
3. Repita os testes em linha reta e de rotação no lugar para estimar o erro da odometria das rodas;
4. Insira as variâncias das medições nas covariâncias das mensagens, em vez de ajustar apenas por intuição dentro do EKF;
5. Verifique se as inovações permanecem enviesadas em uma direção. Nesse caso, investigue primeiro o erro sistemático.

Erros comuns:

- Definir a covariância como zero, o que atribui confiança praticamente ilimitada a uma medição incorreta;
- Tornar a covariância extremamente grande apenas para suprimir ruído, o que equivale a não incluir esses dados na fusão;
- Fundir pose, velocidade e orientação derivadas dos mesmos encoders, tratando-as como independentes;
- Tentar usar o EKF para corrigir unidades, eixos, marcas de tempo ou parâmetros extrínsecos incorretos.

## 3.4.7 Adição de GNSS à estimação global

A latitude e a longitude do GNSS não podem ser fornecidas diretamente a um EKF local como coordenadas cartesianas. O `navsat_transform_node` normalmente recebe:

- `/gps/fix`: `NavSatFix`;
- `/imu/data`: dados da IMU com orientação referenciada à Terra;
- `/odometry/filtered`: saída do EKF local.

Ele converte as medições GNSS em odometria segundo a convenção de coordenadas globais do robô e envia o resultado a um filtro global. Arquitetura recomendada:

```text
Wheel odometry + IMU ─→ EKF local (world=odom) ─→ odom → base_link
          │                         │
GNSS ─────┴─→ navsat_transform ─────→ /odometry/gps
                                         │
Wheel odometry + IMU + odometry/gps ─→ EKF global (world=map) ─→ map → odom
```

Isso mantém `odom → base_link` localmente contínuo, enquanto as correções do GNSS aparecem em `map → odom`, impedindo que as coordenadas locais do controlador mudem repentinamente quando o GPS apresentar saltos.

Antes de usar, verifique:

- Se a referência de orientação da IMU é ENU, norte magnético ou norte verdadeiro, e configure corretamente a declinação magnética e `yaw_offset`;
- A transformação extrínseca da antena GNSS `base_link → gps_link` está correta;
- `/odometry/gps` não está configurado como diferencial quando usado como medição absoluta;
- Em ambientes internos ou quando a posição é inválida, coordenadas zeradas ou dados desatualizados não são enviados continuamente ao filtro global;
- O primeiro teste é realizado lentamente em uma área aberta.

## Laboratório e critérios de aceitação

1. Comece apenas com a odometria das rodas e salve a trajetória de referência;
2. Adicione a velocidade angular da IMU e repita o mesmo percurso;
3. Compare a deriva em repouso, a resposta às curvas e o erro de fechamento do percurso retangular;
4. Interrompa intencionalmente os dados da IMU e observe os diagnósticos de tempo limite e o comportamento de recuperação;
5. Configure o EKF global somente quando houver GNSS confiável e uma orientação absoluta disponíveis;
6. Salve os parâmetros, o rosbag, a árvore TF e as capturas de tela dos resultados.

Critérios de aceitação: `/odometry/filtered` tem uma taxa estável; apenas um publicador fornece `odom → base_link`; as direções em linha reta e nas curvas estão corretas; a saída fusionada não apresenta oscilações persistentes nem saltos inexplicáveis; falhas nas entradas geram diagnósticos; e a origem e a justificativa de cada campo de configuração habilitado podem ser explicadas.

## Solução de problemas

| Sintoma | Possível causa | Ação corretiva |
| --- | --- | --- |
| A saída oscila violentamente | A covariância é muito pequena, os relógios não estão sincronizados ou as fontes estão em conflito | Verifique a temporização e os referenciais e, em seguida, estime novamente a covariância |
| A orientação apresenta deriva em repouso | Viés do giroscópio ou ausência de uma restrição de orientação absoluta | Calibre a IMU; adicione uma orientação absoluta verificada, se necessário |
| A posição descreve um círculo durante a rotação no próprio eixo | Transformação extrínseca de translação/rotação da IMU ou modelo das rodas incorreto | Verifique a TF, a largura da bitola e os sinais das rodas esquerda/direita |
| A TF está duplicada ou oscila | A odometria bruta e o EKF publicam a mesma transformação | Desative um dos publicadores de TF |
| A trajetória apresenta saltos após adicionar GPS | Multipercurso, desvio de orientação, transformação extrínseca da antena ou erro de covariância | Verifique primeiro o status do GNSS e depois os parâmetros de transformação |
| O registro informa problemas de fila/medição antiga | Os carimbos de data e hora retrocedem, a latência é excessiva ou a fila é muito pequena | Corrija a fonte de tempo e inspecione a latência da conexão |

## Resumo

Esta lição completa o ciclo mínimo de estimativa de estado para o M3: a velocidade das rodas descreve a translação do chassi, a IMU descreve a rotação rápida e o EKF usa a incerteza para gerar uma transformação contínua `odom → base_link`. A partir dessa base, `navsat_transform_node` e um EKF global podem incorporar GNSS para fornecer continuidade local e precisão global.

## Referências

- [Documentação do robot_localization](https://docs.ros.org/en/rolling/p/robot_localization/)
- [Parâmetros do navsat_transform_node](https://docs.ros.org/en/lunar/api/robot_localization/html/navsat_transform_node.html)
- [ROS REP-105: Referenciais de coordenadas para plataformas móveis](https://www.ros.org/reps/rep-0105.html)
- [ROS 2 Humble: Mensagem de odometria](https://docs.ros.org/en/humble/p/nav_msgs/msg/Odometry.html)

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
