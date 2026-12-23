---
description: Este tutorial apresenta como usar Pinocchio e MeshCat para análise cinemática e visualização do braço robótico reBot Arm B601-DM.
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png
title: B601-DM com Pinocchio
keywords:
  - Pinocchio
  - MeshCat
  - Braço robótico
  - Robô
  - LeRobot
  - Cinemática
slug: /rebot_arm_b601_dm_pinocchio_meshcat
sku: 100065783, 100095532, 100063143, 100045679, 100040187
last_update:
  date: 2026-06-30
  author: LiuJunjie
translation:
  skip: [zh-CN]
createdAt: '2026-03-24'
updatedAt: '2026-10-29'
url: https://wiki.seeedstudio.com/pt-br/rebot_arm_b601_dm_pinocchio_meshcat/
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';

# reBot Arm B601-DM com Pinocchio e MeshCat

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png" alt="reBot Arm B601-DM" />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-B601-DM-Bundle.html" target="_blank" rel="noopener noreferrer">
    <span>Adquira agora</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

<p align="center">
    <a href="./LICENSE">
        <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT" />
    </a>
    <img src="https://img.shields.io/badge/Python-3.10+-blue.svg" alt="Python Version" />
    <img src="https://img.shields.io/badge/Platform-Linux%20%7C%20Ubuntu-orange.svg" alt="Platform" />
    <img src="https://img.shields.io/badge/Framework-Pinocchio-yellow.svg" alt="Pinocchio" />
</p>

<p align="center">
  <strong>Braço robótico de 6 graus de liberdade · Suporte a múltiplos motores · Solução de cinemática · Planejamento de trajetória · Totalmente de código aberto</strong>
</p>

:::tip
Este código de exemplo pode ser usado para controlar os motores ou as poses do braço robótico, incluindo controle individual de motores, controle e testes de cinemática direta e inversa, definição da posição zero do braço e leitura dos ângulos dos motores, sistema de visualização MeshCat e muito mais.
:::

<div align="center">
  <a href="https://github.com/stack-of-tasks/pinocchio">Pinocchio</a> é uma biblioteca de código aberto para análise e otimização da dinâmica de robôs. Ela oferece recursos eficientes de cinemática direta e inversa, cálculos de dinâmica e planejamento de trajetória.
</div>

<div align="center">
  <a href="https://github.com/rdeits/meshcat">MeshCat</a> é uma ferramenta de visualização 3D baseada na web que pode exibir o estado do robô e suas trajetórias de movimento em tempo real.
</div>

Este projeto combina os poderosos recursos de cálculo do Pinocchio com a visualização intuitiva do MeshCat, fornecendo um conjunto completo de ferramentas de análise cinemática e depuração para o reBot Arm B601-DM.

<GitHubStarButton owner="Seeed-Projects" repo="reBotArm_control_py" />

---

## Recursos do projeto

1. **Análise cinemática completa**
   Oferece suporte a cálculos de cinemática direta (FK) e cinemática inversa (IK), permitindo determinar a pose do efetuador final do braço robótico em tempo real.

2. **Visualização 3D em tempo real**
   Exibe o estado do braço robótico e suas trajetórias de movimento em tempo real por meio do MeshCat no navegador, sem necessidade de software adicional.

3. **Planejamento e acompanhamento de trajetória**
   Implementa o planejamento de trajetória geodésica SE(3), com suporte ao controle de acompanhamento por cinemática inversa em malha fechada (CLIK).

4. **Controle de compensação da gravidade**
   Calcula o torque gravitacional das juntas com base no modelo dinâmico do Pinocchio, criando o efeito de "flutuação" do braço robótico.

5. **Código aberto e extensível**
   Todo o código é aberto, permitindo que os usuários personalizem algoritmos de controle e efeitos de visualização de acordo com suas necessidades.

## Especificações

O hardware deste tutorial é fornecido pela [Seeed Studio](https://www.seeedstudio.com/)

<table>
  <thead>
    <tr>
      <th>Parâmetro</th>
      <th>Especificação</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Modelo do braço robótico</td>
      <td>reBot Arm B601-DM</td>
    </tr>
    <tr>
      <td>Graus de liberdade</td>
      <td>6 graus de liberdade + garra</td>
    </tr>
    <tr>
      <td>Modelo do motor</td>
      <td>Damiao DM4340 / DM4310</td>
    </tr>
    <tr>
      <td>Método de comunicação</td>
      <td>Barramento CAN por adaptador USB-CAN</td>
    </tr>
    <tr>
      <td>Tensão de operação</td>
      <td>24 V CC</td>
    </tr>
    <tr>
      <td>Método de controle</td>
      <td>PC</td>
    </tr>
    <tr>
      <td>Faixa de temperatura de operação recomendada</td>
      <td>0°C ~ 40°C</td>
    </tr>
  </tbody>
</table>

## Lista de materiais (BOM)

| Componente | Quantidade | Incluído |
| -- | -- | -- |
| Braço robótico reBot Arm B601-DM | 1 | ✅ |
| Ponte serial USB2CAN | 1 | ✅ |
| Adaptador de energia (24 V) | 1 | ✅ |
| Cabo USB-C | 1 | ✅ |
| Garra | 1 | ✅ |

## Requisitos do ambiente

:::caution Pré-requisito — Conclua primeiro o guia de início rápido do braço
Antes de prosseguir com este tutorial, você **deve** concluir integralmente o **[Guia de início rápido do reBot Arm B601-DM](/pt-br/rebot_b601_dm_getting_started)**, incluindo:

- Desembalagem do hardware, conexões e lista de verificação para ligar o equipamento
- Permissão de acesso ao dispositivo serial / CAN (`sudo chmod 666 /dev/ttyACM0` ou `/dev/can0`)
- Calibração do zero de todas as juntas (`2_zero_and_read.py`) e verificação de que o braço pode ser comandado no modo MIT / POS_VEL

Este tutorial pressupõe que o braço já responde no barramento, que as juntas estão zeradas e que o operador conhece os limites de segurança relevantes. Ignorar o guia de início rápido pode resultar em motores configurados incorretamente, juntas travadas ou quedas do braço.
:::

| Item | Requisito |
| ------ | ------------- |
| **Python** | 3.10+ |
| **Sistema operacional** | Ubuntu (Ubuntu 24.04 LTS recomendado) |
| **Interface de comunicação** | Ponte serial USB2CAN ou interface CAN |

---

## Etapas de instalação

<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>Instale o uv (se não estiver instalado)</h4>
<p className="rebot-step-label">Etapa 1</p>

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

Após a instalação, execute o seguinte comando para verificar se o `uv` está disponível:

```bash
uv --version
```

Se a instalação tiver sido bem-sucedida, você deverá ver uma saída semelhante à seguinte (a versão e a plataforma podem ser diferentes):

```text
uv 0.11.31 (x86_64-unknown-linux-gnu)
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4>Sincronize o ambiente (instale todas as dependências)</h4>
<p className="rebot-step-label">Etapa 2</p>

```bash
git clone https://github.com/Seeed-Projects/reBotArm_control_py.git
cd reBotArm_control_py
uv sync
```

:::tip
O comando `uv sync` criará automaticamente um ambiente virtual (caso não exista) e instalará todas as dependências de acordo com `pyproject.toml` e `uv.lock`.
:::

</div>
</section>
</div>

## Ajuste dos parâmetros do controlador MIT / POS_VEL {#tune-controller-params}

Esta seção explica **como modificar** os parâmetros do controlador de cada junta do braço nos **modos MIT** e **POS_VEL**, e como aplicar as alterações.

:::tip Esta seção aborda apenas "onde / como alterar", não "qual valor usar"
Parâmetros adequados só podem ser obtidos por meio de **ajustes no hardware**. Esta seção aborda apenas onde estão os parâmetros, o que cada campo controla e como aplicar e verificar as alterações. Para estratégias específicas de ajuste (por exemplo, tentativa e erro ou Ziegler‑Nichols), consulte referências gerais sobre controle de motores.
:::

### Localização do arquivo de configuração

| Versão do hardware | Arquivo de configuração dos motores | Entrada de seleção |
| --- | --- | --- |
| **reBot Arm B601-DM** (este documento) | `config/rebotarm_dm.yaml` | Defina `hardware_yaml: "rebotarm_dm.yaml"` em `config/rebotarm.yaml` |
| **reBot Arm B601-RS** | `config/rebotarm_rs.yaml` | Defina `hardware_yaml: "rebotarm_rs.yaml"` em `config/rebotarm.yaml` |

:::caution Não edite `rebotarm.yaml` diretamente
Esse arquivo contém apenas uma linha, `hardware_yaml: ...`; todos os parâmetros dos motores estão em `rebotarm_dm.yaml` / `rebotarm_rs.yaml`.
:::

### Estrutura do arquivo de configuração

Cada junta tem sua própria entrada, agrupada por **modo de controle**:

```yaml
joints:
  - name: joint1
    motor_id: 0x01
    feedback_id: 0x11
    model: "4340P"
    vendor: "damiao"
    MIT:
      kp: 120.0
      kd: 8.0
    POS_VEL:
      vel_kp: 0.0125
      vel_ki: 0.004
      pos_kp: 150.0
      pos_ki: 0.5
      vlim: 5.0
  # ... joint2 ~ joint6 follow the same structure ...
```

Como localizar:

- **Pelo nome da junta**: para modificar uma junta, encontre o bloco `- name: jointX`;
- **Pelo modo**: na entrada dessa junta, `MIT:` contém os parâmetros do modo MIT e `POS_VEL:` contém os parâmetros do modo POS_VEL;
- **O modo atual determina qual conjunto é enviado**: o script alterna os modos por meio de `mode mit` / `mode posvel`; o motor recebe os parâmetros do sub-bloco correspondente.

### Significado dos campos do modo MIT

| Campo | Função |
| --- | --- |
| `kp` | Ganho proporcional da malha de posição: a "rigidez" do acompanhamento da posição desejada. |
| `kd` | Ganho de amortecimento da malha de velocidade: suprime oscilações causadas pelo erro de posição. |

### Significado dos campos do modo POS_VEL

| Campo | Função |
| --- | --- |
| `vel_kp` | Ganho proporcional da malha de velocidade. |
| `vel_ki` | Ganho integral da malha de velocidade. |
| `pos_kp` | Ganho proporcional da malha de posição. |
| `pos_ki` | Ganho integral da malha de posição (presente apenas em algumas configurações de fabricantes). |
| `vlim` | Limite de velocidade, restringe a velocidade máxima de movimento. |

:::warning As definições dos campos variam entre fabricantes
Os motores Damiao (DM) e Robostride (RS) usam unidades diferentes na camada de protocolo, portanto **um mesmo nome de campo não permite comparação entre fabricantes**. Modificar `vel_kp` da RS e modificar `vel_kp` da DM são ações com significados diferentes. Interprete cada YAML de acordo com sua própria ordem de campos e não compare valores entre arquivos de configuração.
:::

:::caution Limite o escopo dos testes antes do ajuste
Grandes alterações em `kp` / `kd` em várias juntas podem causar oscilação imediata, sobrecorrente ou colisões com os batentes mecânicos se a direção ou o sinal de alguma junta estiver incorreto. Antes do ajuste, desobstrua a área de trabalho do braço e planeje testar **uma junta e um modo por vez, em pequenos incrementos**.
:::

### Procedimento de edição

1. **Interrompa qualquer script em execução**. Se o motor estiver habilitado durante a edição do YAML, as alterações não entrarão em vigor imediatamente e comportamentos inconsistentes poderão ocorrer facilmente.
2. **Edite o arquivo YAML correspondente**:

   ```bash
   # Example for DM
   vim config/rebotarm_dm.yaml
   ```

   - Altere apenas a articulação que precisa ajustar (por exemplo, `joint1`); não altere as demais;
   - Em cada articulação, altere apenas o modo que precisa ajustar (MIT ou POS_VEL); não modifique os campos do outro modo sem necessidade.
3. **Preserve a indentação do YAML**: 2 espaços por nível, com chaves separadas dos valores por `:`. Uma indentação incorreta causa falha na análise por `yaml.safe_load`, e todos os parâmetros retornam aos valores padrão.
4. **Reinicie o script após salvar**. O YAML é lido uma vez na inicialização do script; **edições durante a execução não entram em vigor imediatamente**.
5. **Verificação de uma única articulação**: use um script como `3_mit_control.py` (MIT) / `4_pos_vel_control.py` (POS_VEL) para verificar a alteração com um **pequeno movimento de uma única articulação** antes de testar o braço inteiro.

### Verificando se a alteração entrou em vigor

- **Observação durante a execução**: habilite o motor em `3_mit_control.py` / `4_pos_vel_control.py` e verifique `state`; se os parâmetros parecerem inalterados ou o motor se comportar exatamente como antes, o YAML foi editado incorretamente ou seus valores foram substituídos pelos padrões.
- **Autoverificação do YAML**: analise-o diretamente com Python e imprima os campos de uma articulação para confirmar que os valores correspondem aos que você acabou de escrever:

  ```bash
  uv run python -c "import yaml; print(yaml.safe_load(open('config/rebotarm_dm.yaml'))['joints'][0])"
  ```

- **Reversão rápida**: `git checkout config/rebotarm_dm.yaml` restaura os valores padrão do repositório.

---

## Introdução às ferramentas de depuração

:::tip Configurações de permissão
Antes de executar os exemplos de controle de hardware, é necessário definir as permissões do dispositivo:

```bash
# Set serial device permissions (Damiao USB2CAN)
sudo chmod 666 /dev/ttyACM0

# Or set CAN device permissions (e.g., can0)
sudo chmod 666 /dev/can0
```

:::
<details className="rebot-demo-details">
<summary>Ferramentas de depuração (use somente quando ocorrer uma exceção)</summary>

**Console de controle de um único motor (`0x01damiao_test.py`)**

Teste direto de um único motor usando o SDK motorbridge.

**Como executar**:

```bash
uv run python example/0x01damiao_test.py
```

**Comandos interativos**:

| Comando | Descrição |
| ------ | ------ |
| `enable` / `disable` | Habilitar/desabilitar o motor |
| `set_zero` | Definir a posição zero |
| `state` | Visualizar o estado |
| `ping` | Enviar um ping ao motor para obter uma resposta |
| `clear_error` | Limpar erros do motor |
| `mode <mit/posvel/vel>` | Alterar o modo de controle |
| `mit <pos> [vel] [kp] [kd]` | Comando do modo MIT |
| `posvel <pos> [vlim]` | Comando do modo POS_VEL |
| `vel <velocity>` | Comando do modo de velocidade pura |
| `read_param <id> [type]` | Ler parâmetros do motor |
| `write_param <id> <value> [type]` | Gravar parâmetros do motor |
| `loop` | Entrar no modo de controle em loop |
| `q` / `quit` | Sair |

---

**Calibração do zero e monitoramento de ângulos (`2_zero_and_read.py`)**

Define automaticamente o zero de todas as articulações e exibe seus ângulos em tempo real.

**Como executar**:

```bash
uv run python example/2_zero_and_read.py

# Example Output
-0.12  +0.23  -6.42  +41.74  -0.45  -0.01  -0.01
```

---
</details>

<div className="rebot-step-flow">
<section className="rebot-step-item rebot-step-item--optional">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4>Modo de controle MIT (alternativo no reBot DM, consulte quando necessário — POS_VEL é recomendado)</h4>
<p className="rebot-step-label">Demonstração 3 · 3_mit_control.py</p>

:::warning Opcional — MIT é o modo alternativo no DM
Para o **reBot Arm B601-DM**, POS_VEL (posição-velocidade) geralmente é o modo mais adequado para o controle das articulações; o protocolo do motor Damiao oferece suporte nativo ao controle híbrido de posição e velocidade com limitação de velocidade integrada. O modo MIT geralmente exige um ajuste mais cuidadoso de `kp` / `kd`.

Este exemplo não é necessário para concluir o tutorial. A menos que você precise especificamente depurar o modo MIT, **pule este exemplo** e use o exemplo POS_VEL abaixo. Se o objetivo for um movimento suave do efetuador final ao longo de um caminho planejado, vá diretamente para [Controle por cinemática inversa com trajetória suave (`8_arm_traj_control.py`)](#demonstração8-controle-de-trajetória).
:::

Insira os ângulos desejados para todas as articulações para controlar os motores no modo MIT, normalmente usado para controle de força, controle de impedância ou situações que exigem alta resposta dinâmica.

:::danger Antes de executar — Este exemplo não possui planejamento de trajetória suave
Este exemplo envia os ângulos desejados das articulações diretamente aos motores, **sem planejamento de caminho ou velocidade**. Uma grande alteração no valor desejado pode causar um movimento repentino em alta velocidade e acionar a proteção contra sobrecorrente.

- Execute-o somente quando precisar verificar o controle de baixo nível das articulações no modo MIT. Comece movendo uma articulação apenas 5–10 graus e, após confirmar a resposta e a direção, aumente a alteração gradualmente;
- Se precisar de uma trajetória suave completa, pule este exemplo e vá para [Controle por cinemática inversa com trajetória suave (`8_arm_traj_control.py`)](#demonstração8-controle-de-trajetória);
- Desobstrua o espaço de trabalho do braço antes da execução e certifique-se de que pode cortar a alimentação imediatamente.
:::

<details className="rebot-demo-details">
<summary>Expandir instruções de execução (opcional)</summary>

**Como executar**:

```bash
uv run python example/3_mit_control.py
> 30 0 0 0 0 0 0 # Control motor 1 to rotate 30 degrees
> state
  pos (deg): ['+29.99', '+0.00', '-45.00', '+0.00', '+0.00', '+0.00']
> q # Exit system
```

</details>

</div>
</section>

<section className="rebot-step-item rebot-step-item--optional">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">
<h4>Modo de controle de posição e velocidade</h4>
<p className="rebot-step-label">Demonstração 4 · 4_pos_vel_control.py</p>

Insira os ângulos desejados para todas as articulações para controlar os motores no modo híbrido POS_VEL (posição-velocidade). A limitação de velocidade integrada da Damiao pode reduzir o impacto das alterações nos valores desejados, mas este exemplo não oferece planejamento completo de trajetória suave.

:::danger Opcional — A limitação de velocidade não é um planejamento completo de trajetória
Embora POS_VEL seja o modo recomendado para o controle das articulações no DM, este exemplo ainda atualiza diretamente as posições desejadas das articulações e não planeja o caminho intermediário. Uma grande alteração no valor desejado ainda pode causar movimento repentino, colisão ou sobrecorrente.

- Este exemplo não é necessário para concluir o tutorial. Se você precisa apenas de um movimento suave do efetuador final, **pule este exemplo** e vá diretamente para [Controle por cinemática inversa com trajetória suave (`8_arm_traj_control.py`)](#demonstração8-controle-de-trajetória);
- Ao verificar o controle das articulações no modo POS_VEL, comece movendo uma articulação apenas 5–10 graus e aumente gradualmente a alteração no valor desejado;
- Desobstrua o espaço de trabalho do braço antes da execução e certifique-se de que pode cortar a alimentação imediatamente.
:::

<details className="rebot-demo-details">
<summary>Expandir instruções de execução (opcional)</summary>

**Como executar**:

```bash
uv run python example/4_pos_vel_control.py
> 30 0 0 0 0 0 0 # Control motor 1 to rotate 30 degrees
> state
  pos (deg): ['+29.99', '+0.00', '-45.00', '+0.00', '+0.00', '+0.00']
> q # Exit system
```

</details>

</div>
</section>
</div>

---

## Testes de cinemática

<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">5</span>
<div className="rebot-step-content">
<h4>Teste de cinemática direta</h4>
<p className="rebot-step-label">Demonstração 5 · 5_fk_test.py</p>

Calcula a pose do efetuador final com base nos ângulos das articulações.

**Entrada**: 6 ângulos das articulações (graus)

**Saída**:

- Posição do efetuador final (X, Y, Z) — Unidade: metros
- Matriz de rotação (3×3)
- Ângulos de Euler (rolagem/arfagem/guinada) — Unidade: graus

**Exemplo**:

```bash
uv run python example/5_fk_test.py
> 0 0 0 0 0 0
====================================================
  Result / Result
====================================================
  Joint angles (deg): [0. 0. 0. 0. 0. 0.]
  End-effector position (m):
    X = +0.260306
    Y = +0.000000
    Z = +0.191701
  Rotation matrix (R_world^end):
    [+1.000000  +0.000000  -0.000007]
    [+0.000000  +1.000000  +0.000100]
    [+0.000007  -0.000100  +1.000000]
  Euler XYZ (roll, pitch, yaw) [deg]:
    roll   = -0.0057
    pitch  = -0.0004
    yaw    = +0.0000
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">6</span>
<div className="rebot-step-content">
<h4>Teste de cinemática inversa</h4>
<p className="rebot-step-label">Demonstração 6 · 6_ik_test.py</p>

Calcula os ângulos das articulações com base na pose desejada do efetuador final.

**Formato de entrada**:

- Somente posição: `<x> <y> <z>` (metros)
- Posição + orientação: `<x> <y> <z> <roll> <pitch> <yaw>` (graus)

**Exemplo**:

```bash
uv run python example/6_ik_test.py

# Usage A
> 0.28 0 0.3  # Position only
====================================================
  Result / Result
====================================================
  Target position : [+0.2800, +0.0000, +0.3000] m
  Converged : Yes
  Iterations: 2000
  Position error: 5.62e-17 m
  Joint angles (deg) [first 6 control joints]:
    joint1     =  -0.0003 deg  (-0.0000 rad)
    joint2     = -22.9687 deg  (-0.4009 rad)
    joint3     = -24.2191 deg  (-0.4227 rad)
    joint4     =  +1.2508 deg  (+0.0218 rad)
    joint5     =  -0.0003 deg  (-0.0000 rad)
    joint6     =  +0.0057 deg  (+0.0001 rad)

# Usage B
> 0.28 0 0.3 0 1 0       # Position + Orientation
====================================================
  Result / Result
====================================================
  Target position   : [+0.2800, +0.0000, +0.3000] m
  Target orientation : [+0.00, +1.00, +0.00] deg
  Converged  : Yes
  Iterations: 2000
  Position error: 6.28e-17 m
  Joint angles (deg) [first 6 control joints]:
    joint1     =  -0.0003 deg  (-0.0000 rad)
    joint2     = -23.3968 deg  (-0.4084 rad)
    joint3     = -25.3018 deg  (-0.4416 rad)
    joint4     =  +2.9054 deg  (+0.0507 rad)
    joint5     =  -0.0003 deg  (-0.0000 rad)
    joint6     =  +0.0057 deg  (+0.0001 rad)
```

</div>
</section>

<section className="rebot-step-item rebot-step-item--optional">
<span className="rebot-step-number">7</span>
<div className="rebot-step-content">
<h4>Controle por cinemática inversa no modo MIT</h4>
<p className="rebot-step-label">Demonstração 7 · 7_arm_ik_control.py</p>

Use a cinemática inversa (IK) no modo MIT para especificar as coordenadas 3D (X, Y, Z) e a orientação (ângulos de Euler) para onde o efetuador final do braço robótico deve se mover.

**Formato de entrada**:

- Apenas posição: `<x> <y> <z>` (metros)
- Posição + orientação: `<x> <y> <z> <roll> <pitch> <yaw>` (graus)
- Digite `state`: exibe os valores reais atuais de cada junta em radianos.
- Digite `end_state`: exibe as coordenadas reais atuais do efetuador final (m) e os ângulos de Euler (rad) no espaço.

:::danger Opcional — Este exemplo não tem planejamento de trajetória suave
Este exemplo envia a solução de IK diretamente como alvo das juntas, **sem planejamento de trajetória ou velocidade**. Uma grande mudança na pose alvo pode causar movimento súbito em alta velocidade e acionar a proteção contra sobrecorrente.

- Este exemplo não é necessário para concluir o tutorial. Na maioria dos casos, **pule este exemplo** e use a próxima seção, [Controle de IK com trajetória suave (`8_arm_traj_control.py`)](#demo8-controle-de-trajetória), que inclui planejamento de aceleração/desaceleração com variação mínima de aceleração;
- Execute-o apenas quando precisar comparar ou depurar o controle de IK sem planejamento de trajetória. Mantenha o primeiro alvo a uma distância de 5 a 10 cm da posição atual do efetuador final;
- Antes de executar, confirme que a pose alvo é alcançável, mantenha pessoas e obstáculos fora do espaço de trabalho e certifique-se de que pode cortar a energia imediatamente.
:::

<details className="rebot-demo-details">
<summary>Expandir instruções de execução (opcional)</summary>

**Como executar**:

```bash
uv run python example/7_arm_ik_control.py

#Usage A
> 0.3 0.0 0.4 # Position only (orientation defaults to 0), move the arm end-effector to 0.3 meters forward and 0.4 meters above.

#Usage B
> 0.3 0.0 0.4 0.0 0.0 0.5 # Control both position and orientation: move to the specified position while rotating the wrist yaw angle by 0.5 radians.

> ctrl + c # Return to zero position and exit system
```

</details>

</div>
</section>

<section className="rebot-step-item rebot-step-item--recommended">
<span className="rebot-step-number">8</span>
<div className="rebot-step-content">
<h4 id="demo8-traj-control">Controle de cinemática inversa com trajetória suave</h4>
<p className="rebot-step-label">Demonstração 8 · 8_arm_traj_control.py</p>

Use a cinemática inversa (IK) no modo MIT para planejar automaticamente uma trajetória de movimento uniforme ou com aceleração/desaceleração suave dentro do tempo definido, evitando vibrações intensas nas juntas.

**Formato de entrada**:

- Apenas posição: `<x> <y> <z>` (metros)
- Posição + orientação: `<x> <y> <z> <roll> <pitch> <yaw>` (graus)
- Posição + orientação + tempo (padrão 2,0): `<x> <y> <z> <roll> <pitch> <yaw> <time>` (graus)
- Digite `state`: exibe os valores reais atuais de cada junta em radianos.
- Digite `end_state`: exibe as coordenadas reais atuais do efetuador final (m) e os ângulos de Euler (rad) no espaço.

**Como executar**:

```bash
uv run python example/8_arm_traj_control.py

#Usage A
> 0.3 0.0 0.4 # Position only, orientation defaults to 0, default movement time is 2.0 seconds

#Usage B
> 0.3 0.0 0.4 0.0 0.0 0.5 # Control both position and orientation: move to the specified position while rotating the wrist yaw angle by 0.5 radians, default movement time is 2.0 seconds

#Usage C
> 0.3 0.0 0.4 0.0 0.0 0.0 5.0 # Move the arm to the specific position and specify 5.0 seconds to slowly move there. (Note: If entering time, the preceding orientation parameters 0 0 0 cannot be omitted)

> ctrl + c # Return to zero position and exit system
```

:::tip E se eu observar um desvio de pose?
Se você perceber que a **pose lida do efetuador final** difere da **pose alvo comandada**, e que a **própria pose é alcançável** (não está fora do espaço de trabalho nem em uma singularidade), o problema provavelmente está nos parâmetros do controlador MIT / POS_VEL. Nesse caso, consulte a seção anterior [Ajuste dos parâmetros do controlador MIT / POS_VEL](#ajustar-parâmetros-do-controlador) e ajuste manualmente `kp` / `kd` etc. usando a abordagem "uma junta por vez, um modo por vez, em pequenos passos"; após o ajuste, volte a este exemplo para verificar.
:::

</div>
</section>
</div>

---

## Teste de compensação da gravidade

<div className="rebot-step-flow">
<section className="rebot-step-item rebot-step-item--caution">
<span className="rebot-step-number">9</span>
<div className="rebot-step-content">
<h4>Controle de compensação da gravidade — Versão básica</h4>
<p className="rebot-step-label">Demonstração 9 · 9_gravity_compensation.py</p>

Use o modelo dinâmico Pinocchio para compensar a gravidade nas juntas.

**Lei de controle**:

```
tau = g(q)          — Gravity feedforward
pos = current motor position   — Joint position follows current position
kp = 2,  kd = 1     — Unified stiffness/damping for all joints
```

**Comportamento esperado**:

- O braço pode "flutuar" em qualquer pose
- Não cai devido ao próprio peso quando solto
- Pode ser movido manualmente para qualquer posição

:::caution A saída normal realiza um retorno seguro à posição inicial
Quando você interrompe o script normalmente com `Ctrl+C`, ele primeiro interrompe o controle de compensação da gravidade e mantém a pose atual com ganhos rígidos e compensação antecipativa da gravidade. Em seguida, retorna o braço à posição zero por uma trajetória com variação mínima de aceleração; somente após a conclusão do retorno à posição inicial ele desconecta e desativa os motores.

O retorno automático à posição inicial depende da execução normal do programa, da comunicação e da alimentação elétrica. Mantenha pessoas e obstáculos fora do espaço de trabalho do braço e esteja preparado para sustentá-lo durante o retorno. Uma falha de comunicação, perda inesperada de energia ou encerramento forçado pode impedir a conclusão da sequência de proteção; corte a energia imediatamente se ocorrer movimento anormal.
:::

**Como executar**:

```bash
uv run python example/9_gravity_compensation.py
```

**Saída**:

- Exibição em tempo real do torque desejado para cada junta (N·m)
- Pressione `Ctrl+C` para parar e desconectar

:::tip Ajuste da compensação individual das juntas
Se algumas juntas estiverem com compensação insuficiente ou excessiva devido ao atrito estrutural ou a diferenças de montagem, você poderá aplicar um fator de escala adicional ao elemento correspondente do array `tau_g` no código:

```python
tau_g[x] *= y  # x is the joint motor id, y is the compensation factor, usually starting from 1
# This compensation is generally only used for joints 2 and 3
```

Por exemplo, `tau_g[2] *= 1.2` significa aumentar em 20% o torque de compensação da gravidade da junta 2. Recomenda-se ajustar um item por vez com base no efeito real de flutuação, para evitar alterações excessivamente grandes de uma só vez.
:::

</div>
</section>

<section className="rebot-step-item rebot-step-item--caution">
<span className="rebot-step-number">10</span>
<div className="rebot-step-content">
<h4>Controle de compensação da gravidade — Versão com bloqueio por velocidade do efetuador final</h4>
<p className="rebot-step-label">Demonstração 10 · 10_gravity_compensation_lock.py</p>

Com base na compensação básica da gravidade, adiciona a detecção de velocidade do efetuador final e um mecanismo de bloqueio do ângulo das juntas.

**Lei de controle**:

```
tau = g(q) + integral_term    — Gravity feedforward + integral term
pos = q_target                 — Target joint angle (locked or updated)
kp = 8.0,  kd = 1.0           — Enhanced stiffness/damping
```

**Lógica de bloqueio**:

- Quando a velocidade linear do efetuador final for `||v_ee|| < 0.04 m/s` e a velocidade angular for `||w_ee|| < 0.08 rad/s`:
  - O ângulo alvo da junta `q_target` permanece bloqueado
  - O braço robótico fica bloqueado na posição atual
- Quando a velocidade do efetuador final excede o limite:
  - `q_target` é atualizado para o ângulo atual da junta
  - Permite empurrar manualmente para mudar a posição

**Comportamento esperado**:

- O braço robótico fica bloqueado na posição atual, exigindo força para alterar o ângulo alvo
- Mais estável que a versão básica, adequado para cenários que exigem manutenção da pose

:::caution A saída normal realiza um retorno seguro à posição inicial
Quando você interrompe o script normalmente com `Ctrl+C`, ele primeiro interrompe o controle de compensação da gravidade e mantém a pose atual com ganhos rígidos e compensação antecipativa da gravidade. Em seguida, retorna o braço à posição zero por uma trajetória com variação mínima de aceleração; somente após a conclusão do retorno à posição inicial ele desconecta e desativa os motores.

O retorno automático à posição inicial depende da execução normal do programa, da comunicação e da alimentação elétrica. Mantenha pessoas e obstáculos fora do espaço de trabalho do braço e esteja preparado para sustentá-lo durante o retorno. Uma falha de comunicação, perda inesperada de energia ou encerramento forçado pode impedir a conclusão da sequência de proteção; corte a energia imediatamente se ocorrer movimento anormal.
:::

**Como executar**:

```bash
uv run python example/10_gravity_compensation_lock.py
```

**Saída**:

- Exibição em tempo real do estado de bloqueio (BLOQUEADO / ATUALIZAÇÃO)
- Velocidade linear e velocidade angular do efetuador final
- Torque de compensação da gravidade para cada junta (N·m)
- Pressione `Ctrl+C` para parar e desconectar

:::tip Ajuste da compensação individual das juntas
Se algumas juntas estiverem com compensação insuficiente ou excessiva devido ao atrito estrutural ou a diferenças de montagem, você poderá aplicar um fator de escala adicional ao elemento correspondente do array `tau_g` no código:

```python
tau_g[x] *= y  # x is the joint motor id, y is the compensation factor, usually starting from 1
# This compensation is generally only used for joints 2 and 3
```

Por exemplo, `tau_g[2] *= 1.2` significa aumentar em 20% o torque de compensação da gravidade da junta 2. Recomenda-se ajustar um item por vez com base no efeito real de flutuação, para evitar alterações excessivamente grandes de uma só vez.
:::

**Configuração do teste de segurança**:
Você pode modificar a lista `ENABLED_JOINTS` no início do script para habilitar apenas as juntas especificadas para o teste de segurança:

```python
ENABLED_JOINTS = ["joint1"]  # Enable only joint1
```

</div>
</section>
</div>

---

## Amortecimento guiado manualmente e retorno por mola

Execute uma demonstração por vez a partir da raiz do repositório `reBotArm_control_py`. A porta serial padrão é `/dev/ttyACM0`. Para `/dev/ttyACM1`, acrescente `--channel /dev/ttyACM1` ao comando.

As demonstrações 11 e 12 incluem um ajuste de referência para um B601-DM com sua garra original vazia em `urdf/DM/identified/`. Não é necessário fazer um download separado. Use `--dry-run` para verificar o modelo e as configurações selecionados offline e, em seguida, `--preflight` para uma verificação do hardware somente de leitura. O ajuste de referência foi obtido de um único braço. Verifique as posições zero, a garra e a carga do seu próprio braço antes de usá-lo.

Para usar um ajuste para o seu braço, coloque `dm_real_identified_params.npz` e o arquivo `ReBot_Arm_DM_fixed_gripper.urdf` correspondente em `calibration/dm/`. Ambas as demonstrações dão preferência a esse par em vez do ajuste incluído. Você também pode selecionar explicitamente um NPZ com `--params FILE`. Se o par local estiver incompleto ou a validação falhar, o programa será encerrado antes de se conectar aos motores.

:::caution Antes de começar
Calibre as posições zero, feche outros programas que estejam usando a porta serial e esvazie a garra. Desobstrua os trajetos para a condução manual e o retorno à posição zero. Mantenha um suporte independente para sustentar o peso do braço. **Todos os seis motores estão habilitados mesmo quando o painel mostra `OFF`. Dentro da faixa normal de movimento, apenas a compensação de gravidade permanece ativa em `OFF`.**
:::

As duas demonstrações abrem o painel de ajuste por padrão. Clique em **中文** no canto superior direito para mudar para chinês. Você também pode digitar comandos no terminal que executa o script e pressionar Enter. A demonstração 11 e o modo de condução manual da demonstração 12 aceitam `--no-ui`. A bancada isolada exige o painel.

<div className="rebot-step-flow">
<section className="rebot-step-item rebot-step-item--caution">
<span className="rebot-step-number">11</span>
<div className="rebot-step-content">
<h4>Compare a condução manual com o amortecimento desativado e ativado</h4>
<p className="rebot-step-label">Demonstração 11 · 11_dm_hand_guided_damping.py</p>

```bash
.venv/bin/python example/11_dm_hand_guided_damping.py
```

1. **O amortecimento começa desativado (`OFF`).** Apoie a alça e aguarde `手动拖动已就绪` (pronto para condução manual). Empurre lentamente por uma curta distância, depois retorne à posição inicial e mantenha a alça parada.
2. **Digite `on` ou clique em Enable damping.** Quando aparecer `ON`, repita o movimento na mesma velocidade e direção. Compare a resistência. Pare e repita um pouco mais rápido. Você deverá sentir mais resistência.
3. **Mantenha a alça parada e digite `off` ou clique em Disable damping.** Repita o movimento. Você pode alternar entre `on` e `off` sempre que parar para comparar a sensação na alça.
4. Siga as instruções em [Retornar à posição zero e sair](#retornar-à-posição-zero-e-sair). Confirme que todos os seis motores estão desabilitados antes de iniciar a demonstração 12.

Se o amortecimento estava em `ON` quando uma articulação ultrapassou um limite, ele será retomado automaticamente quando todas as articulações voltarem à faixa permitida. Digite `off` enquanto estiver fora dos limites para cancelar a recuperação automática.

</div>
</section>
<section className="rebot-step-item rebot-step-item--caution">
<span className="rebot-step-number">12</span>
<div className="rebot-step-content">
<h4>Selecione um modo de impedância e defina uma pose de referência</h4>
<p className="rebot-step-label">Demonstração 12 · 12_dm_cartesian_impedance.py</p>

**O modo padrão exige um dispositivo de teste isolado. Não mova o braço manualmente.** Cada articulação usa uma rigidez de 3,0 N·m/rad, amortecimento de 0,10 N·m·s/rad e limite de torque adicional de 5,0 N·m. A compensação de gravidade é aplicada separadamente. O efetuador final usa amortecimento baseado na massa com uma razão de 0,6. O Kd base é zero nas seis articulações.

Verifique as configurações da bancada offline. Sem um ajuste local, o terminal deverá mostrar `DM 内置参考辨识参数` (ajuste de referência DM incluído).

```bash
.venv/bin/python example/12_dm_cartesian_impedance.py --dry-run
```

**Iniciar a bancada isolada.** Verifique se a proteção independente contra quedas e a parada de emergência estão prontas. Desobstrua a área de trabalho e o trajeto de retorno. Execute o comando a seguir e digite `BENCH` quando solicitado. Qualquer outra entrada cancela a inicialização.

```bash
.venv/bin/python example/12_dm_cartesian_impedance.py
```

Aguarde `隔离台架已就绪` (bancada isolada pronta). A impedância começa em `OFF`. Quando o dispositivo estiver parado, digite `on` para capturar a pose de referência. Use apenas o dispositivo para deslocar o braço. Mantenha todas as pessoas fora da área de trabalho e digite `off` quando o braço estiver parado para desativar a impedância.

**Condução manual.** Execute o comando a seguir separadamente. Por padrão, esse modo usa rigidez de articulação de 2,5 N·m/rad e amortecimento de articulação de 0,08 N·m·s/rad. O limite de torque adicional começa em 0,80 N·m e não pode exceder 1,50 N·m. As etapas a seguir se aplicam apenas à condução manual.

```bash
.venv/bin/python example/12_dm_cartesian_impedance.py --hand-guided
```

1. **A impedância começa desativada (`OFF`).** Apoie a alça e aguarde `手动拖动已就绪` (pronto para condução manual). Escolha uma posição dentro dos limites das articulações, com espaço para se mover em todas as direções. Defina a orientação e mantenha a alça parada.
2. **Digite `on` ou clique em Enable impedance.** A posição e a orientação atuais da alça tornam-se a pose de referência. Empurre suavemente por uma curta distância e mantenha a alça parada para sentir a força de retorno. Solte-a gradualmente e observe-a se mover em direção à referência.
3. **Mantenha a alça parada e digite `off` ou clique em Disable impedance.** A força de retorno da mola cessa. Mova para uma nova pose, mantenha a alça parada e digite `on` novamente para redefinir a referência.

Por padrão, o braço usa impedância do efetuador final e molas nas seis articulações. Para testar apenas a impedância do efetuador final, acrescente `--no-joint-impedance` na inicialização. Depois que uma articulação ultrapassa um limite, as molas permanecem desativadas. Traga o braço de volta à faixa permitida e mantenha-o parado antes de digitar `on` novamente.

</div>
</section>
</div>

### Retornar à posição zero e sair

Aguarde o braço parar e desobstrua o trajeto de retorno. Digite `q` e pressione Enter ou clique em **Home and exit**. **Fechar o painel também solicita o retorno à posição zero.** Se aparecer `启动暂停` (inicialização pausada), apoie o braço sem movê-lo e saia conforme descrito acima.

:::warning Um tempo limite de retorno pode desabilitar os motores imediatamente
Uma falha de feedback ou um tempo limite de retorno pode desabilitar os motores imediatamente. Verifique separadamente se o braço chegou à posição zero e se o terminal mostra `已从新反馈确认六轴失能` (o feedback atualizado confirma que todos os seis motores estão desabilitados). Se algum dos resultados não estiver claro, mantenha o suporte no lugar e verifique o arquivo `logs/dm_cartesian_*.feedback.txt` da execução atual.
:::

---

## Ambiente de simulação

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/meshcat_DM.png" alt="MeshCat simulation of the reBot Arm B601-DM" />
</div>

:::tip Endereço do visualizador web MeshCat
Após iniciar uma simulação, o terminal exibe a URL de acesso efetiva. O padrão é `http://127.0.0.1:7000/static/`; se a porta estiver ocupada, o MeshCat tentará automaticamente a próxima porta. Portanto, use a URL exibida no terminal.
:::

<div className="rebot-step-flow">
<section className="rebot-step-item rebot-step-item--simulation">
<span className="rebot-step-number">S1</span>
<div className="rebot-step-content">
<h4>Simulação de cinemática direta</h4>
<p className="rebot-step-label">Demonstração de simulação 1 · sim/fk_sim.py</p>

Simulação interativa de cinemática direta: visualize a pose do braço robótico inserindo os ângulos das articulações no MeshCat.

**Como executar**:

```bash
uv run python example/sim/fk_sim.py
```

**Comandos interativos**:

- Insira 6 ângulos de articulação (graus), separados por espaços
- Exemplo: `0 0 0 0 0 0`
- Exemplo: `45 -30 15 -60 90 -180`
- `q`/`quit`/`exit`: Sair

**Recursos**:

- Exibição em tempo real da posição e orientação do efetuador final
- Permite entradas contínuas para testar diferentes poses
- Exibição formatada das informações de pose

</div>
</section>

<section className="rebot-step-item rebot-step-item--simulation">
<span className="rebot-step-number">S2</span>
<div className="rebot-step-content">
<h4>Simulação de cinemática inversa</h4>
<p className="rebot-step-label">Demonstração de simulação 2 · sim/ik_sim.py</p>

Simulação interativa de cinemática inversa: calcula automaticamente os ângulos das articulações a partir da pose desejada e os visualiza.

**Como executar**:

```bash
uv run python example/sim/ik_sim.py
```

**Formato de entrada**:

- Apenas posição: `x y z` (metros)
- Posição+orientação: `x y z roll pitch yaw` (radianos)

**Exemplo**:

```bash
> 0.25 0.0 0.25              # Position only
> 0.25 0.0 0.25 0 0 0        # Position+Orientation
```

**Recursos**:

- Verificação automática da convergência da cinemática inversa
- Exibição do número de iterações e do erro
- Atualizações da pose do robô em tempo real

</div>
</section>

<section className="rebot-step-item rebot-step-item--simulation">
<span className="rebot-step-number">S3</span>
<div className="rebot-step-content">
<h4>Simulação de planejamento de trajetória</h4>
<p className="rebot-step-label">Demonstração de simulação 3 · sim/traj_sim.py</p>

Simulação de planejamento de trajetória baseada em geodésicas SE(3), incluindo rastreamento CLIK e reprodução de animação no MeshCat.

**Como executar**:

```bash
uv run python example/sim/traj_sim.py
```

**Comandos interativos**:

- Entrada: `x y z [roll pitch yaw]` (metros/radianos)
- Pressione Enter para usar a configuração padrão
- `q`: Sair

**Recursos**:

- Planejamento da posição atual até a posição desejada
- Uso de perfil de trajetória com variação mínima de aceleração
- Exibição em tempo real das estatísticas da trajetória
- Reprodução completa da animação da trajetória no MeshCat
- Exibição do caminho de referência (cinza) e do caminho real (verde)

</div>
</section>

<section className="rebot-step-item rebot-step-item--simulation">
<span className="rebot-step-number">S4</span>
<div className="rebot-step-content">
<h4>Ferramenta de visualização</h4>
<p className="rebot-step-label">Demonstração de simulação 4 · viz_test.py</p>

Com base na visualização do MeshCat e na cinemática inversa, o braço robótico simulado desenha gradualmente um coração e escreve "LOVE" acima dele.

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/DM_MeshCat_LOVE.png" alt="Heart and LOVE drawing result of viz_test.py" />
</div>

**Funções principais**:

- Carregar o modelo URDF e exibir o movimento do braço robótico
- Calcular a cinemática inversa ponto a ponto, seguindo os contornos do coração e das letras
- A linha cinza mostra o caminho ideal, enquanto a linha vermelha mostra progressivamente a trajetória simulada do efetuador final
- A caneta é levantada entre os traços das letras, para que não sejam desenhadas linhas de conexão
- Exibir o erro máximo de posição após a conclusão do desenho

**Comando de execução**:

Execute a partir do diretório raiz do projeto:

```bash
uv run python viz_test.py
```

**Etapas**:

1. Abra em um navegador a URL do MeshCat exibida no terminal.
2. Volte ao terminal e pressione Enter para começar a desenhar o coração e LOVE.
3. Após a conclusão do desenho, arraste no navegador para visualizar o resultado de diferentes ângulos.
4. Pressione Enter novamente para sair do programa.

A trajetória vermelha é calculada pela cinemática direta do modelo de simulação e não representa medições da máquina real.

</div>
</section>
</div>

---

## Perguntas frequentes

- **Erro `Permission denied`**
  Certifique-se de ter executado `sudo chmod 666 /dev/ttyACM0` ou `sudo chmod 666 /dev/can0` para definir as permissões do dispositivo.

- **A resolução da cinemática inversa falha ou os resultados são anormais**
  Verifique se a pose desejada está dentro do espaço de trabalho do braço robótico e se a configuração dos limites das juntas está correta.

- **O efeito da compensação da gravidade não é satisfatório**
  Isso pode ser causado por erros estruturais e pela precisão de fabricação. A compensação da gravidade deste projeto depende do URDF e do Pinocchio. Você pode tentar corrigir o URDF de acordo com os parâmetros medidos no seu equipamento (você pode pedir ajuda a uma IA nesta etapa).

---

## Contato

- **Suporte técnico**: [Abrir uma issue](https://github.com/Seeed-Projects/reBotArm_control_py/issues)
- **Repositório do projeto**: [GitHub](https://github.com/Seeed-Projects/reBotArm_control_py)
- **Fórum**: [Fórum da Seeed Studio](https://forum.seeedstudio.com/)

---

## Documentos de referência

- [Documentação oficial do Pinocchio](https://stack-of-tasks.github.io/pinocchio/)
- [Documentação oficial do MeshCat](https://github.com/rdeits/meshcat)
- [SDK do motorbridge](https://github.com/motorbridge/motorbridge)

---

<div align="center">
  <strong>Se este projeto ajudar você, dê uma estrela para nós!</strong>
</div>
