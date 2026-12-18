---
title: reBot Arm T701 HT com Pinocchio
sidebar_label: Pinocchio
description: Verifique a cinemática direta e inversa e execute exemplos de compensação de gravidade, trajetória cartesiana e controle por teclado no reBot Arm T701 HT.
keywords:
  - reBot
  - T701 HT
  - Pinocchio
  - Cinemática
  - Compensação de gravidade
slug: /rebot_t701_ht_pinocchio
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp
translation:
  skip: [zh-CN]
last_update:
  date: 12/17/2026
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

O SDK do T701-HT usa o Pinocchio para carregar o modelo URDF e calcular as poses do efetuador final e os torques das juntas devidos à gravidade. Use os exemplos de cinemática direta (FK) e cinemática inversa (IK) para verificar o retorno das juntas do robô antes de executar os exemplos de compensação de gravidade, trajetória cartesiana e controle por teclado.

<section className="section-card">

## Prepare o robô

Siga o [Guia de início rápido](https://wiki.seeedstudio.com/pt-br/rebot_t701_ht_getting_started/#instalar-o-SDK) para instalar o SDK, conferir o retorno das juntas e das garras e verificar as posições zero.

:::warning[Antes de executar os exemplos no robô]

- Certifique-se de que os braços estejam firmemente montados e remova qualquer carga. Use um braço na primeira execução.
- Os braços podem começar a se mover assim que forem selecionados em um exemplo de movimento. Desobstrua toda a área de movimento, incluindo o espaço acima e o trajeto de retorno à posição zero. Permaneça junto ao robô durante toda a execução e mantenha distância dos pontos de esmagamento nas juntas e garras.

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

A cinemática direta calcula a pose do efetuador final a partir dos ângulos atuais das juntas. A verificação da cinemática inversa calcula os ângulos das juntas que produzem essa pose e os compara com as leituras atuais. Ambos os exemplos usam o retorno das juntas apenas para seus cálculos e enviam um comando de parada aos motores quando você sai com `Ctrl+C`.

| Exemplo | Comando | Saída esperada |
| --- | --- | --- |
| Cinemática direta (FK) em tempo real | `python t701_ht_forward_kinematics_test.py` | Exibe a posição do efetuador final em metros e os ângulos de rolagem, arfagem e guinada (RPY) em graus aproximadamente uma vez por segundo. |
| Verificação de FK para IK na pose atual | `python t701_ht_inverse_kinematics_test.py` | Exibe os erros absolutos máximo e médio entre os ângulos calculados e medidos das juntas, em radianos. |

</section>

<section className="section-card">

## Compensação de gravidade

`G(q)` é o torque gravitacional que o modelo calcula a partir dos ângulos `q` das juntas. A compensação de gravidade facilita a movimentação manual dos braços.

| Exemplo | Comando | Comportamento esperado |
| --- | --- | --- |
| Compensação de gravidade | `python t701_ht_gravity_compensation.py` | Aplica `G(q)` dentro dos limites de torque e exibe o torque de compensação. |
| Compensação de gravidade com saída de FK | `python t701_ht_gravity_compensation_with_fk.py` | Aplica `G(q)` respeitando os limites de torque e exibe os ângulos das juntas, o torque de compensação e a pose do efetuador final. |

Sustente o braço ao iniciar e encerrar qualquer uma das demonstrações. Pressionar `Ctrl+C` para os motores imediatamente.

</section>

<section className="section-card">

## Controle cartesiano

Esses exemplos retornam à posição zero e param ao serem concluídos normalmente. Se interrompido, o programa solicita a frenagem e o braço pode parar no meio do movimento.

### Cinemática inversa por programação quadrática (QP)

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

Ambos os exemplos MoveL retornam à posição zero antes de se moverem para a pose inicial. O exemplo de translação segue trajetórias retas, diagonais e quadradas, mantendo fixa a orientação do efetuador final.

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

Mantém a posição desejada do efetuador final enquanto gira em torno dos eixos locais do efetuador final e executa um movimento cônico.

```bash
python t701_ht_moveL_rotate_control.py
```

</section>

<section className="section-card">

## Controle por teclado

- **Translação.** Use `W` / `S`, `A` / `D` e `Q` / `E` para mover ao longo dos eixos X, Y e Z, respectivamente.
- **Rotação.** Use `1` / `2`, `3` / `4` e `5` / `6` para girar em torno dos eixos X, Y e Z, respectivamente.
- **Redefinir a postura de referência.** No exemplo de bloqueio de postura no espaço nulo, pressione `R` para definir a postura atual das juntas como referência.
- **Sair.** Pressione `Esc` ou `Ctrl+C` para retornar à posição zero e parar.

<div className="row row--align-top">
<div className="col col--8" style={{minWidth: 0}}>

Execute esses exemplos em um terminal local da área de trabalho para que `pynput` possa ler as teclas pressionadas. Após a seleção, os braços retornam à posição zero e se movem para a pose inicial antes de aceitar comandos do teclado.

**Pose do efetuador final**

Cada pressionamento de tecla altera a pose desejada do efetuador final em um passo. Se a IK falhar, o exemplo mantém o alvo anterior das juntas.

```bash
python t701_ht_keyboard_cartesian_pos_control.py
```

**Velocidade do efetuador final**

Mantenha uma tecla pressionada para transladar ou girar o efetuador final continuamente. Solte-a para reduzir gradualmente a velocidade comandada até zero.

```bash
python t701_ht_keyboard_cartesian_vel_control.py
```

**Velocidade do efetuador final com previsão de colisão**

Use as teclas para controlar a velocidade do efetuador final. Se o exemplo prever uma colisão ou violação dos limites das juntas, ele comanda velocidade zero e exibe uma mensagem.

```bash
python t701_ht_keyboard_cartesian_vel_collision_control.py
```

**Bloqueio de postura no espaço nulo**

Acompanha a pose desejada do efetuador final enquanto mantém a postura das juntas o mais próxima possível da postura de referência.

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

Quando os braços atingem a pose inicial, o programa verifica os limites das juntas e usa caixas delimitadoras para prever colisões nos próximos 0,20 segundos. O modo de dois braços também verifica colisões entre eles. O modelo pressupõe que os dedos estejam na posição zero e não considera obstáculos externos. Deixe espaço para movimento e frenagem durante a inicialização e o retorno à posição zero.

:::

</section>

</div>
