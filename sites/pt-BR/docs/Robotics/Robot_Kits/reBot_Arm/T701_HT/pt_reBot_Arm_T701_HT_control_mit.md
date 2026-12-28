---
title: SDK de controle MIT do reBot Arm T701 HT
sidebar_label: SDK de controle MIT
description: Execute o controle MIT de cinco parâmetros para um único motor com o SDK T701-HT e entenda a seleção de CAN, as trajetórias de referência, o feedback e o desligamento com retorno a zero.
keywords:
  - reBot
  - T701 HT
  - SDK Python
  - Controle MIT
  - Controle de motor
slug: /rebot_t701_ht_control_mit
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp
translation:
  skip: [zh-CN]
last_update:
  date: 12/22/2026
  author: liujunjie
createdAt: '2026-11-18'
url: https://wiki.seeedstudio.com/pt-br/rebot_t701_ht_control_mit/
updatedAt: '2026-11-27'
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';

# SDK de controle MIT do reBot Arm T701 HT

<div className="rebot-page">

<div align="center">
  <img
    width={800}
    height={586}
    style={{ height: 'auto', aspectRatio: '800 / 586', objectFit: 'contain', backgroundColor: '#000' }}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp"
    alt="reBot Arm T701 HT bimanual robot"
  />
</div>

<GitHubStarButton
  owner="Seeed-Projects"
  repo="reBot-Arm-T701-SDK"
  fallbackCount={0}
  ariaLabel="Star T701-HT SDK on GitHub"
/>

A interface MIT do SDK T701-HT define em conjunto a posição de referência, a velocidade de referência, o torque de alimentação antecipada, o ganho de posição `Kp` e o ganho de velocidade `Kd`. Esta página apresenta o exemplo de rastreamento senoidal para um único motor, seus parâmetros, feedback e sequência de desligamento. Para compensação de gravidade e controle cartesiano do braço inteiro, consulte [T701 HT com Pinocchio](https://wiki.seeedstudio.com/pt-br/rebot_t701_ht_pinocchio/).

<section className="section-card">

## Prepare o robô

Obtenha o SDK e instale suas dependências seguindo as [instruções de instalação do guia de início rápido do T701 HT](https://wiki.seeedstudio.com/pt-br/rebot_t701_ht_getting_started/#instalar-o-SDK). Conclua o mapeamento das portas seriais e as verificações de feedback das juntas e da garra e, em seguida, verifique a posição zero do motor selecionado.

- **Conexões.** Conecte o braço esquerdo à CAN1 e o braço direito à CAN2. O driver usa as portas seriais correspondentes na ordem de enumeração. Verifique o mapeamento no guia de início rápido antes de executar. O braço direito precisa da segunda porta correspondente mesmo quando testado sozinho.
- **IDs dos motores.** Em cada braço, ID1–ID7 são as sete juntas, e ID8 é a garra.
- **Diretório de trabalho.** Execute todos os comandos desta página a partir da raiz do SDK. Em cada novo terminal ou sessão SSH, retorne a esse diretório e ative o ambiente.

```bash
conda activate t701-ht
```

:::warning[Verifique a amplitude de movimento antes de executar]

O motor selecionado começa a se mover imediatamente quando você executa um comando de movimento, sem outra seleção de braço ou confirmação. Fixe o equipamento, remova as cargas e desobstrua a amplitude de movimento e o caminho de retorno. Permaneça junto ao equipamento e mantenha distância dos pontos de esmagamento das juntas e da garra.

A referência original é **±π rad (±180°)**. O laço de movimento chama diretamente a interface de baixo nível do motor, sem aplicar os limites de junta de alto nível nem a compensação de gravidade. **Não execute a trajetória original em um braço montado.** Em particular, a faixa de alto nível da garra ID8 é de **−0,2 a 2,2 rad**, portanto ela não pode executar a trajetória original. Antes de executar, ajuste a posição de referência e a velocidade correspondente ao mecanismo selecionado e verifique toda a trajetória e o caminho de retorno.

:::

</section>

<section className="section-card">

## Selecione e acione um motor

O exemplo é `scripts/motor_example/t701_ht_pos_vel_torque_kp_kd_control.py`. Após verificar e ajustar a trajetória acima, escolha um comando correspondente às suas conexões.

**Braço esquerdo CAN1, motor ID8:**

```bash
python scripts/motor_example/t701_ht_pos_vel_torque_kp_kd_control.py --can-port 1 --motor-id 8 --arm left
```

**Braço direito CAN2, motor ID8:**

```bash
python scripts/motor_example/t701_ht_pos_vel_torque_kp_kd_control.py --can-port 2 --motor-id 8 --arm right
```

| Argumento | Valores | Finalidade |
| --- | --- | --- |
| `--can-port` | 1–7 | O `canport_id` do driver, com numeração iniciada em 1. Com as conexões padrão e o mapeamento de portas verificado, use 1 para o braço esquerdo e 2 para o direito. |
| `--motor-id` | 1–8 | Seleciona apenas um motor com esse ID no canal especificado. |
| `--arm` | `left` / `right` | Seleciona os tipos de motor e a configuração de retorno à origem desse lado. |

Os três argumentos são obrigatórios; não há seleção padrão de braço ou motor. `--arm` não seleciona o canal CAN nem espelha a trajetória do braço direito. O exemplo gera uma configuração temporária para um único motor a partir do YAML correspondente, portanto não é necessário editar a lista de motores do braço inteiro.

</section>

<section className="section-card">

## Parâmetros MIT e trajetória de referência

Este trecho vem do laço de movimento; o exemplo cria `motor` e `robot`. Defina o comando do motor selecionado e envie-o.

```python
motor.pos_vel_tqe_kp_kd(pos, vel, 0.0, 2, 0.5)
robot.send()
```

| Parâmetro (na ordem da chamada) | Significado | Configuração original |
| --- | --- | --- |
| `pos` | Posição de referência, rad | `π × sin(2π × 0.1 × t)`, com amplitude de π rad. |
| `vel` | Velocidade de referência, rad/s | `0.2 × π² × cos(2π × 0.1 × t)`, a derivada temporal da posição de referência. |
| `tqe` | Torque de alimentação antecipada, Nm | `0.0`. Alimentação antecipada zero não significa torque de saída do motor igual a zero. |
| `kp` | Ganho de posição | `2`. |
| `kd` | Ganho de velocidade | `0.5`. |

A frequência original é **0,1 Hz**, o período é de **10 segundos** e a velocidade de referência máxima é de aproximadamente **1,974 rad/s**. Se você alterar a posição para `offset + A × sin(2π × f × t)`, use a velocidade correspondente `A × 2π × f × cos(2π × f × t)` e verifique se toda a faixa de `offset − A` a `offset + A` é permitida.

O exemplo usa `time.time()` para `t`. A fase inicial depende do horário de execução, portanto a referência pode começar em um valor diferente de zero.

O laço aguarda `0.001` segundos após cada envio. A comunicação, o processamento e a impressão aumentam o tempo de ciclo, portanto este não é um laço de tempo real fixo de 1 kHz.

</section>

<section className="section-card">

## Leia o feedback de estado

Na inicialização, o terminal exibe o número de motores controlados. Em seguida, imprime o estado do motor selecionado a cada 100 iterações do laço.

| Campo | Significado |
| --- | --- |
| `position` | Posição atual do motor, impressa em rad e convertida para graus. |
| `velocity` | Velocidade atual do motor, rad/s. |
| `torque` | Torque informado pelo motor, Nm. |
| `mode` | Valor de modo retornado pelo SDK de baixo nível. |
| `fault` | Código de falha retornado pelo SDK de baixo nível, impresso em hexadecimal. |

O exemplo lê esses campos por meio de `motor.get_motor_state()`. O intervalo de impressão depende do tempo real de execução do laço. O exemplo exibe os valores de modo e falha sem decodificar os códigos de falha.

</section>

<section className="section-card">

## Retorne a zero e encerre

1. O primeiro `Ctrl+C` encerra o rastreamento senoidal. O script verifica o feedback e tenta retornar suavemente a zero.
2. O retorno à origem usa a interface de posição, velocidade e torque máximo `pos_vel_MAXtqe()`, com a configuração de retorno à origem do lado selecionado por `--arm`.
3. Após o retorno à origem, a lógica de desligamento envia comandos de frenagem por amortecimento. Pressione `Ctrl+C` novamente durante o retorno à origem para interrompê-lo e tentar frear. Um feedback inválido ou uma falha no retorno à origem também faz com que a lógica de desligamento tente frear.

O primeiro `Ctrl+C` pode provocar movimento. A frenagem por amortecimento não garante a manutenção da posição. Apoie o mecanismo durante a inicialização e o desligamento.

</section>

<section className="section-card">

## Use o controle MIT para o braço inteiro

O exemplo de um único motor usa um objeto `motor` de baixo nível. O controle do braço inteiro usa `Lib.t701_ht.T701HT`, com interfaces separadas para as juntas e a garra.

| Interface | Parâmetros e comportamento de envio |
| --- | --- |
| `motor.pos_vel_tqe_kp_kd(pos, vel, tqe, kp, kd)` | Cinco parâmetros escalares para um motor. Chame `robot.send()` em seguida para enviar. |
| `arm.pos_vel_tqe_kp_kd(pos, vel, tqe, kp, kd)` | Cinco vetores de juntas de comprimento 7, excluindo a garra. Verifica a faixa configurada de posições de referência das juntas antes de enviar; retorna `False` para uma referência fora da faixa. |
| `arm.gripper_control_MIT(pos, vel, tqe, kp, kd, send=True)` | Cinco parâmetros escalares da garra. Verifica a faixa de posições de referência da garra e envia por padrão. Com `send=False`, apenas coloca o comando na fila para envio com o comando das juntas no mesmo ciclo. Retorna `False` para uma referência fora da faixa. |

As verificações de posição de referência da interface MIT para o braço inteiro não substituem o planejamento da trajetória nem a limitação de torque. Para alimentação antecipada de gravidade ou tratamento automático do desligamento, use os exemplos completos vinculados na [página do Pinocchio](https://wiki.seeedstudio.com/pt-br/rebot_t701_ht_pinocchio/).

</section>

</div>
