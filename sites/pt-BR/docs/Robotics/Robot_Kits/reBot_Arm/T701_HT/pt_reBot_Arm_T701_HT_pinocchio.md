---
title: reBot Arm T701 HT com Pinocchio
sidebar_label: Pinocchio
description: Verifique a cinemática direta e inversa e execute exemplos de compensação da gravidade, trajetória cartesiana e controle por teclado no reBot Arm T701 HT.
keywords:
  - reBot
  - T701 HT
  - Pinocchio
  - Cinemática
  - Compensação da gravidade
slug: /rebot_t701_ht_pinocchio
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp
translation:
  skip: [zh-CN]
last_update:
  date: 12/22/2026
  author: liujunjie
createdAt: '2026-11-17'
url: https://wiki.seeedstudio.com/pt-br/rebot_t701_ht_pinocchio/
updatedAt: '2026-12-17'
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';

# reBot Arm T701 HT com Pinocchio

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

O SDK do T701-HT usa o Pinocchio para carregar o modelo URDF e calcular as poses do efetuador final e os torques das juntas devidos à gravidade. Use os exemplos de cinemática direta (FK) e cinemática inversa (IK) para verificar o retorno das juntas do robô antes de executar os exemplos de compensação da gravidade, trajetória cartesiana e controle por teclado.

<section className="section-card">

## Prepare o robô

Siga o [Guia de início rápido](https://wiki.seeedstudio.com/pt-br/rebot_t701_ht_getting_started/#instalar-o-SDK) para instalar o SDK, verificar o retorno das juntas e das garras e conferir as posições zero.

:::warning[Antes de executar os exemplos no robô]

- Certifique-se de que os braços estejam firmemente fixados e remova qualquer carga. Use um braço na primeira execução.
- Os braços podem começar a se mover assim que você os selecionar em um exemplo de movimento. Desobstrua toda a área de movimento, incluindo o espaço acima e o trajeto de retorno à posição zero. Permaneça junto ao robô durante toda a execução e mantenha distância dos pontos de esmagamento nas juntas e garras.

:::

Em um novo terminal, execute estes comandos a partir da raiz do SDK.

```bash
conda activate t701-ht
cd scripts
```

Quando solicitado após iniciar um exemplo, digite `1` para o braço esquerdo, `2` para o braço direito ou `3` para ambos os braços.

</section>

<section className="section-card">

## Verifique a cinemática direta e inversa

A FK calcula a pose do efetuador final a partir dos ângulos atuais das juntas. A verificação de IK usa os ângulos medidos como estimativa inicial, calcula a solução para a mesma pose e compara o resultado com as medições. Nenhum dos exemplos envia alvos de movimento. Ambos solicitam a frenagem ao pressionar `Ctrl+C`.

O retorno e os comandos dos motores usam coordenadas dos motores. Os ângulos explícitos das juntas para FK, IK e dinâmica usam coordenadas URDF. Converta-os com `q_urdf = arm.joint_signs * q_motor`. Multiplique as soluções de IK e os torques gravitacionais do modelo por `arm.joint_signs` para retornar às coordenadas dos motores. Os exemplos já fazem isso.

| Exemplo | Comando | Saída esperada |
| --- | --- | --- |
| Cinemática direta (FK) em tempo real | `python t701_ht_forward_kinematics_test.py` | Exibe a posição do efetuador final em metros e os ângulos de rolagem, arfagem e guinada (RPY) em graus aproximadamente uma vez por segundo. |
| Verificação de FK para IK na pose atual | `python t701_ht_inverse_kinematics_test.py` | Exibe os erros absolutos máximo e médio entre os ângulos calculados e medidos das juntas, em radianos. |

</section>

<section className="section-card">

## Compensação da gravidade

`G(q)` é o torque gravitacional que o modelo calcula a partir dos ângulos `q` das juntas. A compensação da gravidade facilita a movimentação manual dos braços.

| Exemplo | Comando | Comportamento esperado |
| --- | --- | --- |
| Compensação da gravidade | `python t701_ht_gravity_compensation.py` | Aplica `G(q)` dentro dos limites de torque e exibe o torque de compensação. |
| Compensação da gravidade com saída de FK | `python t701_ht_gravity_compensation_with_fk.py` | Aplica `G(q)` respeitando os limites de torque e exibe os ângulos das juntas, o torque de compensação e a pose do efetuador final. |

Sustente os braços na inicialização e no encerramento. Os comandos de torque começam assim que os braços selecionados passam pelas verificações de retorno. Pressionar `Ctrl+C` solicita a frenagem. O driver não confirma que os braços pararam.

</section>

<section className="section-card">

## Controle cartesiano

Ao terminar normalmente, os exemplos abaixo retornam à posição zero e solicitam a frenagem. **Durante o movimento, o primeiro `Ctrl+C` solicita a frenagem na demonstração de círculo com QP, mas inicia o retorno à posição zero nas demonstrações de IK ponto a ponto e MoveL.** Pressione `Ctrl+C` novamente durante o retorno para interrompê-lo e solicitar a frenagem.

### Movimento ponto a ponto com IK e controle da garra

Após a seleção do braço, as juntas primeiro retornam à posição zero. A demonstração verifica cada solução de IK e usa `moveJ` para alcançar a pose inicial, elevar o punho e estender o braço. Ela abre e fecha a garra nas três poses antes de recolher o braço e retornar à posição zero. Deixe espaço para a garra abrir e fechar.

```bash
python t701_ht_inv_posvel_control.py
```

### Cinemática inversa com programação quadrática (QP)

<div className="row row--align-top">
<div className="col col--8" style={{minWidth: 0}}>

O braço se move para perto da posição zero com o cotovelo ligeiramente dobrado, depois se eleva e traça um círculo acima.

```bash
python t701_ht_qp_ik.py
```

</div>
<div className="col col--4">
<div className="image-frame" style={{marginTop: 0}}>

![Demonstração de círculo acima com cinemática inversa por QP](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/T701_HT/pinocchio/rebot-t701-ht-qp-ik-circle.gif)

</div>
</div>
</div>

### Translação MoveL

<div className="row row--align-top">
<div className="col col--8" style={{minWidth: 0}}>

Ambas as demonstrações MoveL se movem diretamente da pose medida para a pose inicial de VR, sem retornar primeiro à posição zero. A demonstração de translação mantém fixa a orientação do efetuador final e percorre trajetórias retas, diagonais e quadradas em 5 segundos, excluindo o posicionamento inicial e o retorno à posição zero.

Ao encerrar, as juntas e as garras conectadas retornam à posição zero. Para cada braço, o programa permite até 5 segundos adicionais para alcançar a posição zero após o término das duas trajetórias planejadas. Se o tempo se esgotar, ele informa quais juntas ou qual garra não atingiram o alvo e tenta frear esse braço. O outro braço conclui suas próprias verificações.

```bash
python t701_ht_moveL_pos_control.py
```

</div>
<div className="col col--4">
<div className="image-frame" style={{marginTop: 0}}>

![Demonstração de translação MoveL](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/T701_HT/pinocchio/rebot-t701-ht-movel-translation.gif)

</div>
</div>
</div>

### Rotação MoveL

A demonstração mantém fixo o ponto médio alvo entre as pontas dos dedos. Ela gira em torno dos eixos locais por 5 segundos e depois executa um movimento cônico por mais 5 segundos.

```bash
python t701_ht_moveL_rotate_control.py
```

</section>

<section className="section-card">

## Controle por teclado

- **Transladar.** Use `W` / `S`, `A` / `D` e `Q` / `E` para mover ao longo dos eixos X, Y e Z, respectivamente.
- **Girar.** Use `1` / `2`, `3` / `4` e `5` / `6` para girar em torno dos eixos X, Y e Z, respectivamente.
- **Redefinir a postura de referência.** No exemplo de bloqueio de postura no espaço nulo, pressione `R` para definir a postura atual das juntas como referência.
- **Sair.** Durante o controle por teclado, pressione `Esc` ou `Ctrl+C` para tentar retornar à posição zero e, em seguida, frear.

<div className="row row--align-top">
<div className="col col--8" style={{minWidth: 0}}>

Execute estes exemplos em um terminal local da área de trabalho para que `pynput` possa ler as teclas pressionadas. Após a seleção, os braços retornam à posição zero e se movem para a pose inicial antes de aceitar comandos do teclado.

**Pose do efetuador final**

Cada pressionamento de tecla altera a pose alvo do efetuador final em um passo. Se a IK falhar, o exemplo mantém o alvo anterior das juntas.

```bash
python t701_ht_keyboard_cartesian_pos_control.py
```

**Velocidade do efetuador final**

Mantenha uma tecla pressionada para transladar ou girar o efetuador final continuamente. Solte-a para reduzir gradualmente a velocidade comandada até zero.

```bash
python t701_ht_keyboard_cartesian_vel_control.py
```

**Velocidade do efetuador final com previsão de colisão**

Use as teclas para controlar a velocidade do efetuador final. Se o exemplo prever uma colisão ou violação do limite de uma junta, ele comanda velocidade zero e exibe uma mensagem.

```bash
python t701_ht_keyboard_cartesian_vel_collision_control.py
```

**Bloqueio de postura no espaço nulo**

Acompanha a pose alvo do efetuador final enquanto mantém a postura das juntas o mais próxima possível da postura de referência.

```bash
python t701_ht_keyboard_cartesian_pd_nullspace_lock_control.py
```

</div>
<div className="col col--4">
<div className="image-frame" style={{marginTop: 0}}>

![Demonstrações de controle por teclado](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/T701_HT/pinocchio/rebot-t701-ht-keyboard-control.gif)

</div>
</div>
</div>

:::warning[Escopo da previsão de colisão]

Após o posicionamento inicial, a demonstração de colisão amostra os próximos 0,20 segundos para verificar os limites das juntas e colisões entre malhas URDF não adjacentes. O modo de dois braços verifica colisões entre os braços. O modo de um braço exclui o outro braço. O modelo usa dedos fixos e exclui obstáculos externos. Deixe espaço para movimento e frenagem durante a inicialização e o retorno à posição zero.

:::

</section>

</div>
