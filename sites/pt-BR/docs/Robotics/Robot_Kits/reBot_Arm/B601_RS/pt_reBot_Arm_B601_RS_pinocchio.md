---
description: Este tutorial apresenta como usar o Pinocchio e o MeshCat para análise e visualização cinemática do braço robótico reBot Arm B601-RS.
title: B601-RS com Pinocchio
keywords:
  - Pinocchio
  - MeshCat
  - Braço robótico
  - Robô
  - LeRobot
  - Cinemática
  - Robostride
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp
slug: /rebot_arm_b601_rs_pinocchio_meshcat
sku: 100019336
last_update:
  date: 2026-07-22
  author: LiJie
translation:
  skip: [zh-CN]
createdAt: '2026-06-11'
updatedAt: '2026-12-14'
url: https://wiki.seeedstudio.com/pt-br/rebot_arm_b601_rs_pinocchio_meshcat/
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';

# reBot Arm B601-RS com Pinocchio e MeshCat

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp" alt="reBot Arm B601-RS" />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-B601-RS-Disassembly-Kit-Version-with-Power-Supply-Bundle.html" target="_blank" rel="noopener noreferrer">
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
  <strong>Braço robótico de 6 graus de liberdade · Suporte a vários motores · Solucionador de cinemática · Planejamento de trajetória · Totalmente de código aberto</strong>
</p>

<p align="center">
  <a href="https://github.com/stack-of-tasks/pinocchio">Pinocchio</a> é uma biblioteca de código aberto para análise e otimização da dinâmica de robôs. Ela oferece recursos eficientes de cinemática direta e inversa, cálculo de dinâmica e planejamento de trajetória.
</p>

<p align="center">
  <a href="https://github.com/rdeits/meshcat">MeshCat</a> é uma ferramenta de visualização 3D baseada na web que pode exibir estados e trajetórias de movimento de robôs em tempo real.
</p>

Este projeto combina os poderosos recursos de cálculo do Pinocchio com a visualização intuitiva do MeshCat, fornecendo um conjunto completo de ferramentas de análise cinemática e depuração para o reBot Arm B601-RS.

<GitHubStarButton owner="Seeed-Projects" repo="reBotArm_control_py" />

---

## Recursos do projeto

1. **Análise cinemática completa**
   Oferece suporte a cálculos de cinemática direta (FK) e cinemática inversa (IK), permitindo determinar em tempo real a pose do efetuador final do braço robótico.

2. **Visualização 3D em tempo real**
   Exibe o estado e as trajetórias de movimento do braço robótico no navegador por meio do MeshCat em tempo real, sem software adicional.

3. **Planejamento e acompanhamento de trajetória**
   Implementa o planejamento de trajetória geodésica SE(3), com suporte ao controle de acompanhamento CLIK (cinemática inversa em malha fechada).

4. **Controle de compensação da gravidade**
   Calcula os torques gravitacionais das juntas com base no modelo dinâmico do Pinocchio, criando um efeito de "flutuação" para o braço robótico. Oferece suporte às versões básica e com bloqueio de velocidade do efetuador final.

5. **Controle de motor multimodo**
   Oferece suporte aos modos de controle MIT, POS_VEL e VEL, sendo compatível com os protocolos de motor Damiao e Robostride.

6. **Código aberto e extensível**
   Todo o código é aberto, permitindo que os usuários personalizem algoritmos de controle e efeitos de visualização conforme suas necessidades.

## Especificações

O hardware para este tutorial é fornecido pela [Seeed Studio](https://www.seeedstudio.com/)

| Parâmetro | Especificação |
| ----------- | -------------- |
| Modelo do braço robótico | Kit montado reBot Arm B601-RS com garra |
| Graus de liberdade | 6+1 (com garra) |
| Alcance | 754,7 mm (com garra) / 587,5 mm (sem garra) |
| Capacidade de carga | Carga nominal de 2,5 kg / Carga máxima de 5 kg |
| Amplitude de movimento das juntas | J1: ±150° / J2: 220° ~ 0° / J3: 220° ~ 0° / J4: ±90° / J5: ±90° / J6: ±180° / Garra: 345° ~ 0° |
| Repetibilidade | 0,1 mm |
| Peso próprio | 6,7 kg |
| Servomotores | RobStride 06 × 3 / RobStride 00 × 4 |
| Comunicação | Barramento CAN a 1 Mbps |
| Tensão de operação | 48 V CC |
| Fonte de alimentação | 48 V CC 15 A |
| Temperatura de operação | -20°C ~ 50°C |
| Método de controle | PC |

### Plataformas de software compatíveis

| Plataforma | Status de suporte |
| ---------- | --------------- |
| ROS1 | ✅ |
| MoveIt1 | ✅ |
| ROS2 | ✅ |
| MoveIt2 | ✅ |
| Python | ✅ |
| LeRobot | ✅ |
| Isaac Sim | ✅ |
| Pinocchio | ✅ |

### Parâmetros dos motores das juntas

| Parâmetro | RobStride 00 | RobStride 06 |
| ----------- | -------------- | -------------- |
| Tensão nominal | 48 V | 48 V |
| Corrente nominal | 4,7 Apk ± 10% | 14,3 Apk ± 10% |
| Corrente de pico | 15,5 Apk ± 10% | 57 Apk ± 10% |
| Torque nominal | 5 N.m | 11 N.m |
| Torque de pico | 14 N.m | 36 N.m |
| Velocidade nominal | 100 rpm ± 10% | 100 rpm ± 10% |
| Velocidade máxima sem carga | 315 rpm ± 10% | 480 rpm ± 10% |
| Relação de redução | 10 : 1 | 9 : 1 |
| Pares de polos | 28 | — |
| Indutância do motor | 750 ± 20 μH | 0,165 mH ± 10% |
| Resistência de linha | 1,5 ± 10% Ω | 0,23 ± 10% Ω |
| Diâmetro externo | 57 mm | 82 mm |
| Altura | 51 ± 1 mm | 49 ± 0,5 mm |
| Peso do motor | 310 g ± 3 g | 621 g |
| Resolução do encoder | 14 bits (absoluto de uma volta) | |
| Quantidade de encoders | 2 | |
| Tipo de encoder | Encoder magnético (uma volta) | |
| Interface de controle | CAN a 1 Mbps | |
| Interface de depuração | UART a 921600 bps | |
| Modos de controle | Modo MIT / Modo de velocidade / Modo de posição / Modo de torque | |
| Proteção | Proteção contra sobretemperatura: a temperatura do termistor do motor excede 145°C<br />Proteção contra subtensão: a tensão do motor fica abaixo da tensão de proteção de 12 V | |

## Lista de materiais (BOM)

| Componente | Quantidade | Incluído |
| ----------- | ---------- | ---------- |
| Braço robótico reBot Arm B601-RS | 1 | ✅ |
| CANABLE | 1 | ✅ |
| Adaptador de alimentação (48 V CC 15 A) | 1 | ✅ |
| Cabo USB-C | 1 | ✅ |
| Garra | 1 | ✅ |

## Requisitos do ambiente

:::caution Pré-requisito — Conclua primeiro o guia de início rápido do braço
Antes de prosseguir com este tutorial, você **deve** concluir integralmente o documento **[Guia de início rápido do reBot Arm B601-RS](/pt-br/rebot_b601_rs_getting_started)**, incluindo:

- Desembalagem do hardware, cabeamento e lista de verificação para ligar o equipamento
- Ativação do canal CAN (`can0` a 1 Mbps) e permissão do dispositivo (`sudo chmod 666 /dev/can0`)
- Calibração do ponto zero de todas as juntas (`2_zero_and_read.py`) e verificação de que o braço pode ser comandado no modo MIT / POS_VEL

Este tutorial pressupõe que o braço já responde no barramento CAN, que as juntas estão zeradas e que o operador conhece os limites de segurança (permaneça dentro de **70% do espaço de trabalho alcançável pelo braço**). Ignorar o guia de início rápido pode resultar em motores configurados incorretamente, juntas travadas ou queda do braço.
:::

| Item | Requisito |
| ------ | ------------- |
| **Python** | 3.10+ |
| **Sistema operacional** | Ubuntu (Ubuntu 24.04 LTS recomendado) |
| **Interface de comunicação** | Interface CAN (can0) |
| **Fonte de alimentação** | 48 V CC 15 A |

:::caution
Ao executar os exemplos, o braço robótico deve operar dentro de 70% do seu espaço de trabalho alcançável. Permanecer fora desse espaço por um período prolongado fará com que o motor da segunda junta entre em proteção contra travamento, resultando na queda do braço.
:::

---

## Etapas de instalação

<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>Instale o uv (se ainda não estiver instalado)</h4>
<p className="rebot-step-label">Etapa 1</p>

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

Após a instalação, execute o seguinte comando para verificar se o `uv` está disponível:

```bash
uv --version
```

Se a instalação tiver sido bem-sucedida, você verá uma saída semelhante à seguinte (a versão e a plataforma podem ser diferentes):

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
O comando `uv sync` criará automaticamente um ambiente virtual (caso não exista) e instalará todas as dependências com base em `pyproject.toml` e `uv.lock`.
:::

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4>Altere para a configuração de hardware RS</h4>
<p className="rebot-step-label">Etapa 3</p>

Este Wiki é destinado ao **reBot Arm B601-RS**. Antes de executar qualquer exemplo, altere a configuração de hardware em `config/rebotarm.yaml` da versão DM para a versão RS:

```yaml
# Before modification
hardware_yaml: "rebotarm_dm.yaml"

# After modification
hardware_yaml: "rebotarm_rs.yaml"
```

:::caution
Se essa configuração não for alterada, o programa se comunicará usando o protocolo de motor Damiao, impedindo que os motores RS sejam reconhecidos ou funcionem corretamente.
:::

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">
<h4>Configure o canal CAN</h4>
<p className="rebot-step-label">Etapa 4</p>

:::tip Configuração do canal CAN
Antes de executar exemplos de controle no equipamento real e depurar os motores, é necessário configurar o canal CAN (para PCAN-USB, é necessário configurá-lo novamente após reconectá-lo):

```bash
# PCAN-USB should usually appear directly as can0 or can1
sudo modprobe peak_usb
ip -br link

# If can0 appears, set the bitrate
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000 
sudo ip link set can0 up    # Bring up can0
```

:::

<details className="rebot-demo-details">
<summary>Ferramentas de depuração (use somente quando ocorrer uma exceção)</summary>

**Console de motor individual — Robostride RS06 (`0x01rs06_test.py`)**

Use diretamente o SDK motorbridge para testar um único motor Robostride RS06. Os motores RS06 se comunicam pelo **barramento CAN**.

**Comando de execução**:

```bash
uv run python example/0x01rs06_test.py
```

**Comandos interativos**:

| Comando | Descrição |
| --------- | ------------- |
| `enable` / `disable` | Habilitar/desabilitar |
| `set_zero` | Definir a posição zero por software |
| `state` | Visualizar o estado atual |
| `ping` | Enviar ping ao motor para obter uma resposta |
| `clear_error` | Limpar erros do motor |
| `mode <mit/posvel/vel>` | Alternar o modo de controle |
| `mit <pos> [vel] [kp] [kd]` | Comando do modo MIT |
| `posvel <pos> [vlim]` | Comando do modo POS_VEL |
| `vel <velocity>` | Comando do modo de velocidade pura |
| `read_param <id> [type]` | Ler parâmetros do motor |
| `write_param <id> <value> [type]` | Gravar parâmetros do motor |
| `loop` | Entrar no modo de controle em loop |
| `q` / `quit` | Sair |

**Observação**: Os motores Robostride usam a interface CAN (`can0` por padrão), com o ID de host/feedback definido como `0xFD` por padrão. Durante os testes, o motor precisa ser desabilitado e depois habilitado novamente para permitir a leitura e o controle normais.

---

**Calibração do zero e monitoramento de ângulos (`2_zero_and_read.py`)**

Define automaticamente as posições zero de todas as juntas e exibe seus ângulos em tempo real.

**Comando de execução**:

```bash
uv run python example/2_zero_and_read.py

# Example output
-0.12  +0.23  -6.42  +41.74  -0.45  -0.01  -0.01
```

---
</details>

</div>
</section>
</div>

---

## Ajuste dos parâmetros do controlador MIT / POS_VEL {#tune-controller-params}

Esta seção explica **como modificar** os parâmetros do controlador de cada junta do braço nos **modos MIT** e **POS_VEL**, e como aplicar as alterações.

:::tip Esta seção aborda apenas "onde / como alterar", não "qual valor usar"
Os parâmetros adequados só podem ser obtidos por meio de **ajustes no hardware**. Esta seção aborda apenas onde ficam os parâmetros, o que cada campo controla e como aplicar e verificar as alterações. Para estratégias específicas de ajuste (por exemplo, tentativa e erro ou Ziegler‑Nichols), consulte referências gerais sobre controle de motores.
:::

### Localização do arquivo de configuração

| Versão do hardware | Arquivo de configuração do motor | Entrada de seleção |
| --- | --- | --- |
| **reBot Arm B601-RS** (este documento) | `config/rebotarm_rs.yaml` | Defina `hardware_yaml: "rebotarm_rs.yaml"` em `config/rebotarm.yaml` |
| **reBot Arm B601-DM** | `config/rebotarm_dm.yaml` | Defina `hardware_yaml: "rebotarm_dm.yaml"` em `config/rebotarm.yaml` |

:::caution Não edite `rebotarm.yaml` diretamente
Esse arquivo contém apenas uma linha, `hardware_yaml: ...`; todos os parâmetros dos motores estão em `rebotarm_rs.yaml` / `rebotarm_dm.yaml`.
:::

### Estrutura do arquivo de configuração

Cada junta tem sua própria entrada, agrupada por **modo de controle**:

```yaml
joints:
  - name: joint1
    motor_id: 0x01
    feedback_id: 0xFD
    model: "rs-06"
    vendor: "robstride"
    MIT:
      kp: 50.0
      kd: 3.0
    POS_VEL:
      vel_kp: 12.0
      vel_ki: 0.1
      pos_kp: 13.0
      vlim: 10.0
  # ... joint2 ~ joint6 follow the same structure ...
```

Como localizar:

- **Pelo nome da junta**: para modificar uma junta, encontre o bloco `- name: jointX`;
- **Pelo modo**: na entrada dessa junta, `MIT:` contém os parâmetros do modo MIT e `POS_VEL:` contém os parâmetros do modo POS_VEL;
- **O modo atual determina qual conjunto é enviado**: o script alterna os modos por meio de `mode mit` / `mode posvel`; o motor recebe os parâmetros do sub-bloco correspondente.

### Significado dos campos do modo MIT

| Campo | Função |
| --- | --- |
| `kp` | Ganho proporcional da malha de posição: a "rigidez" no acompanhamento da posição desejada. |
| `kd` | Ganho de amortecimento da malha de velocidade: suprime oscilações causadas pelo erro de posição. |

### Significado dos campos do modo POS_VEL

| Campo | Função |
| --- | --- |
| `vel_kp` | Ganho proporcional da malha de velocidade. |
| `vel_ki` | Ganho integral da malha de velocidade. |
| `pos_kp` | Ganho proporcional da malha de posição (funciona com `vlim` para controle híbrido de posição e velocidade). |
| `vlim` | Limite de velocidade, restringe a velocidade máxima de movimento. |

:::warning As definições dos campos variam entre fabricantes
Os motores Damiao (DM) e Robostride (RS) usam unidades diferentes na camada de protocolo, portanto **um mesmo nome de campo não permite comparação entre fabricantes**. Modificar `vel_kp` da RS e modificar `vel_kp` da DM são ações com significados diferentes. Interprete cada YAML de acordo com sua própria ordem de campos e não compare valores entre arquivos de configuração.
:::

:::caution Limite o escopo dos testes antes do ajuste
Grandes alterações em `kp` / `kd` em várias juntas podem causar oscilações imediatas, sobrecorrente ou colisões com os batentes mecânicos se a direção ou o sinal de alguma junta estiver incorreto. Antes do ajuste, desobstrua a área de trabalho do braço e planeje testar **uma junta e um modo por vez, em pequenos incrementos**.
:::

### Procedimento de edição

1. **Interrompa qualquer script em execução**. Se o motor estiver habilitado durante a edição do YAML, as alterações não entrarão em vigor imediatamente e poderão ocorrer comportamentos inconsistentes.
2. **Edite o arquivo YAML correspondente**:

   ```bash
   # Example for RS
   vim config/rebotarm_rs.yaml
   ```

   - Altere apenas a junta que precisa ajustar (por exemplo, `joint1`); não altere as demais juntas;
   - Em uma junta, altere apenas o modo que precisa ajustar (MIT ou POS_VEL); não modifique os campos do outro modo sem necessidade.
3. **Preserve a indentação do YAML**: 2 espaços por nível, com chaves separadas dos valores por `:`. Uma indentação incorreta causa falha na análise por `yaml.safe_load`, e todos os parâmetros retornam aos valores padrão.
4. **Reinicie o script após salvar**. O YAML é lido uma vez na inicialização do script; **edições durante a execução não entram em vigor imediatamente**.
5. **Verificação de uma única junta**: use um script como demo3 (MIT) / demo4 (POS_VEL) para verificar a alteração com um **pequeno movimento de uma única junta** antes de testar o braço inteiro.

### Verificação da aplicação da alteração

- **Observação durante a execução**: habilite o motor em demo3 / demo4 e verifique `state`; se os parâmetros parecerem inalterados ou o motor se comportar exatamente como antes, o YAML foi editado incorretamente ou seus valores foram substituídos pelos padrões.
- **Autoverificação do YAML**: analise-o diretamente com Python e imprima os campos de uma junta para confirmar que os valores correspondem aos que você acabou de gravar:

  ```bash
  uv run python -c "import yaml; print(yaml.safe_load(open('config/rebotarm_rs.yaml'))['joints'][0])"
  ```

- **Reversão rápida**: `git checkout config/rebotarm_rs.yaml` restaura os valores padrão do repositório.

---

## Testes básicos de controle

<div className="rebot-step-flow">
<section className="rebot-step-item rebot-step-item--optional">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4>Controle de todas as juntas no modo MIT</h4>
<p className="rebot-step-label">Demonstração 3 · 3_mit_control.py</p>

Todas as juntas usam o modo MIT de maneira uniforme, enviando comandos de controle de forma síncrona a cada ciclo.

**Entrada**: Ângulos de todas as juntas (em graus), separados por espaços. Se uma garra estiver configurada, será necessário informar também o ângulo da garra.

:::danger Opcional — Este exemplo não possui planejamento de trajetória suave
Este exemplo envia os ângulos desejados das juntas diretamente aos motores, **sem planejamento de percurso ou velocidade**. Uma grande alteração no alvo pode causar movimento repentino em alta velocidade e acionar a proteção contra sobrecorrente.

- Este exemplo não é necessário para concluir o tutorial. Se seu objetivo for um movimento seguro e suave do braço, **pule este exemplo** e vá diretamente para [Controle por cinemática inversa com trajetória suave (`8_arm_traj_control.py`)](#demo8-controle-de-trajetória);
- Execute-o apenas quando precisar verificar o controle de baixo nível das juntas no modo MIT. Comece movendo uma junta em apenas 5–10 graus e aumente a alteração gradualmente após confirmar a resposta e a direção;
- Desobstrua a área de trabalho do braço antes da execução e certifique-se de que pode cortar a energia imediatamente.
:::

<details className="rebot-demo-details">
<summary>Mostrar instruções de execução (opcional)</summary>

**Comando de execução**:

```bash
uv run python example/3_mit_control.py
> 30 0 0 0 0 0 # Control motor 1 to rotate 30 degrees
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
<h4>Controle de todas as juntas no modo POS_VEL (opcional)</h4>
<p className="rebot-step-label">Demonstração 4 · 4_pos_vel_control.py</p>

:::warning Opcional — O movimento suave não é garantido com os parâmetros padrão
Este exemplo atualiza diretamente a posição desejada de cada junta e não inclui planejamento completo de trajetória. No **reBot Arm B601-RS**, o modo POS_VEL (posição-velocidade) também exige **ajuste separado dos parâmetros** para obter bons resultados; seus parâmetros padrão geralmente produzem movimentos menos suaves do que um modo MIT ajustado corretamente.

Este exemplo não é necessário para concluir o tutorial. A menos que você precise especificamente depurar o modo POS_VEL, **pule este exemplo** e vá diretamente para [Controle por cinemática inversa com trajetória suave (`8_arm_traj_control.py`)](#demo8-controle-de-trajetória). Se executá-lo, use apenas pequenas alterações nos alvos e mantenha pessoas e equipamentos fora da área de trabalho do braço.
:::

Insira os ângulos desejados para todas as juntas para controlar os motores no modo híbrido POS_VEL (posição-velocidade). Quando ajustado corretamente, esse modo pode limitar a velocidade usada para atingir um ângulo desejado; o exemplo em si não oferece planejamento completo de trajetória suave.

<details className="rebot-demo-details">
<summary>Mostrar instruções de execução (opcional)</summary>

**Comando de execução**:

```bash
uv run python example/4_pos_vel_control.py
> 30 0 0 0 0 0 # Control motor 1 to rotate 30 degrees
> state
  pos (deg): ['+29.99', '+0.00', '-45.00', '+0.00', '+0.00', '+0.00']
> q # Exit system
```

</details>

</div>
</section>
</div>

## Testes de cinemática

<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">5</span>
<div className="rebot-step-content">
<h4>Teste de cinemática direta</h4>
<p className="rebot-step-label">Demonstração 5 · 5_fk_test.py</p>

Calcula a pose do efetuador final com base nos ângulos das juntas.

**Entrada**: 6 ângulos de juntas (em graus)

**Saída**:

- Posição do efetuador final (X, Y, Z) — unidade: metros
- Matriz de rotação (3×3)
- Ângulos de Euler (rolagem/arfagem/guinada) — unidade: graus

**Exemplo**:

```bash
uv run python example/5_fk_test.py
> 0 0 0 0 0 0
> 45 -30 15 -60 90 180
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">6</span>
<div className="rebot-step-content">
<h4>Teste de cinemática inversa</h4>
<p className="rebot-step-label">Demonstração 6 · 6_ik_test.py</p>

Calcule os ângulos das juntas com base na pose desejada do efetuador final.

**Formato de entrada**:

- Apenas posição: `<x> <y> <z>` (metros)
- Posição + orientação: `<x> <y> <z> <roll> <pitch> <yaw>` (graus)

**Exemplo**:

```bash
uv run python example/6_ik_test.py
> 0.25 0.0 0.15              # Position only
> 0.25 0.0 0.15 0 0 0        # Position + orientation
```

</div>
</section>

<section className="rebot-step-item rebot-step-item--optional">
<span className="rebot-step-number">7</span>
<div className="rebot-step-content">
<h4>Controle por cinemática inversa no modo MIT (opcional)</h4>
<p className="rebot-step-label">Demonstração 7 · 7_arm_ik_control.py</p>

Use a cinemática inversa (IK) no modo MIT para especificar as coordenadas 3D (X, Y, Z) e a orientação (ângulos de Euler) para as quais o efetuador final do braço robótico deve se mover.

**Formato de entrada**:

- Apenas posição: `<x> <y> <z>` (metros)
- Posição + orientação: `<x> <y> <z> <roll> <pitch> <yaw>` (graus)
- Digite `state`: visualize os valores atuais reais de cada junta em radianos.
- Digite `end_state`: visualize as coordenadas atuais reais (m) e os ângulos de Euler (rad) do efetuador final no espaço.

:::danger Opcional — Este exemplo não possui planejamento de trajetória suave
Este exemplo envia a solução de IK diretamente como alvo das juntas, **sem planejamento de trajetória ou velocidade**. Uma grande mudança na pose alvo pode causar movimento repentino em alta velocidade e acionar a proteção contra sobrecorrente.

- Este exemplo não é necessário para concluir o tutorial. Na maioria dos casos, **pule este exemplo** e use a próxima seção, [Controle por IK com trajetória suave (`8_arm_traj_control.py`)](#demonstração8-controle-trajetória), que inclui planejamento de aceleração/desaceleração com variação mínima de aceleração;
- Execute-o apenas quando precisar comparar ou depurar o controle por IK sem planejamento de trajetória. Mantenha o primeiro alvo a uma distância de 5 a 10 cm da posição atual do efetuador final;
- Antes de executar, confirme que a pose alvo é alcançável, mantenha pessoas e obstáculos fora do espaço de trabalho e certifique-se de que pode cortar a energia imediatamente.
:::

<details className="rebot-demo-details">
<summary>Mostrar instruções de execução (opcional)</summary>

**Comando de execução**:

```bash
uv run python example/7_arm_ik_control.py

#Usage A
> 0.3 0.0 0.4 # Position only (orientation defaults to 0), move the arm end-effector to 0.3 meters forward and 0.4 meters above.

#Usage B
> 0.3 0.0 0.4 0.0 0.0 0.5 # Control both position and orientation: move to the specified position while rotating the wrist yaw angle by 0.5 radians.

> ctrl + c # Exit system
```

</details>

</div>
</section>

<section className="rebot-step-item rebot-step-item--recommended">
<span className="rebot-step-number">8</span>
<div className="rebot-step-content">
<h4 id="demo8-traj-control">Controle por cinemática inversa com trajetória suave (recomendado)</h4>
<p className="rebot-step-label">Demonstração 8 · 8_arm_traj_control.py</p>

Use a cinemática inversa (IK) no modo MIT para planejar automaticamente uma trajetória de movimento uniforme ou com aceleração/desaceleração suave dentro do tempo definido, evitando vibrações intensas nas juntas.

**Formato de entrada**:

- Apenas posição: `<x> <y> <z>` (metros)
- Posição + orientação: `<x> <y> <z> <roll> <pitch> <yaw>` (graus)
- Posição + orientação + tempo (padrão 2.0): `<x> <y> <z> <roll> <pitch> <yaw> <time>` (graus)
- Digite `state`: visualize os valores atuais reais de cada junta em radianos.
- Digite `end_state`: visualize as coordenadas atuais reais (m) e os ângulos de Euler (rad) do efetuador final no espaço.

**Comando de execução**:

```bash
uv run python example/8_arm_traj_control.py

#Usage A
> 0.3 0.0 0.4 # Position only, orientation defaults to 0, default movement time is 2.0 seconds

#Usage B
> 0.3 0.0 0.4 0.0 0.0 0.5 # Control both position and orientation: move to the specified position while rotating the wrist yaw angle by 0.5 radians, default movement time is 2.0 seconds

#Usage C
> 0.3 0.0 0.4 0.0 0.0 0.0 5.0 # Move the arm to the specific position and specify 5.0 seconds to slowly move there. (Note: If entering time, the preceding orientation parameters 0 0 0 cannot be omitted)

> ctrl + c # Exit system
```

:::tip E se eu observar um desvio de pose?
Se você perceber que a **pose lida do efetuador final** difere da **pose alvo comandada**, e que a **própria pose é alcançável** (não está fora do espaço de trabalho nem em uma singularidade), o problema provavelmente está nos parâmetros do controlador MIT / POS_VEL. Nesse caso, consulte a seção anterior [Ajuste dos parâmetros do controlador MIT / POS_VEL](#ajustar-parâmetros-do-controlador) e ajuste manualmente `kp` / `kd` etc. usando a abordagem "uma junta por vez, modo por modo, em pequenos passos"; após o ajuste, retorne a este exemplo para verificar.
:::

</div>
</section>
</div>

## Testes de compensação da gravidade

<div className="rebot-step-flow">
<section className="rebot-step-item rebot-step-item--caution">
<span className="rebot-step-number">9</span>
<div className="rebot-step-content">
<h4>Controle de compensação da gravidade — versão básica</h4>
<p className="rebot-step-label">Demonstração 9 · 9_gravity_compensation.py</p>

Use o modelo dinâmico Pinocchio para compensar a gravidade nas juntas.

**Lei de controle**:

```
tau = g(q)          — Gravity feedforward
pos = current motor position   — Joint position follows current position
kp = 2,  kd = 1     — Unified stiffness/damping for all joints
```

**Comportamento esperado**:

- O braço robótico pode "flutuar" em qualquer pose
- Não cairá devido ao próprio peso após ser solto
- Pode ser movido manualmente para qualquer posição

:::caution A saída normal realiza um retorno seguro à posição inicial
Quando você interrompe o script normalmente com `Ctrl+C`, ele primeiro interrompe o controle de compensação da gravidade e mantém a pose atual com ganhos de rigidez e compensação antecipativa da gravidade. Em seguida, retorna o braço à posição zero por uma trajetória com variação mínima de aceleração; somente após a conclusão do retorno à posição inicial ele desconecta e desativa os motores.

O retorno automático à posição inicial depende da execução normal do programa, da comunicação e da alimentação elétrica. Mantenha pessoas e obstáculos fora do espaço de trabalho do braço e esteja pronto para sustentá-lo durante o retorno. Uma falha de comunicação, perda inesperada de energia ou encerramento forçado pode impedir a conclusão da sequência de proteção; corte a energia imediatamente se ocorrer movimento anormal.
:::

**Comando de execução**:

```bash
uv run python example/9_gravity_compensation.py
```

**Saída**:

- Exibe o torque desejado para cada junta em tempo real (N·m)
- Pressione `Ctrl+C` para parar e desconectar

:::tip Ajuste da compensação individual das juntas
Se algumas juntas estiverem com compensação insuficiente ou excessiva devido ao atrito estrutural ou a diferenças de montagem, você poderá aplicar um fator de escala adicional ao elemento correspondente do array `tau_g` no código:

```python
tau_g[x] *= y  # x is the joint motor id, y is the compensation factor, usually starting from 1
# This compensation is generally only used for joints 2 and 3
```

Por exemplo, `tau_g[2] *= 1.2` significa aumentar em 20% o torque de compensação da gravidade da junta 2. Recomenda-se ajustar item por item com base no efeito real de flutuação para evitar alterações excessivamente grandes de uma só vez.
:::

</div>
</section>

<section className="rebot-step-item rebot-step-item--caution">
<span className="rebot-step-number">10</span>
<div className="rebot-step-content">
<h4>Controle de compensação da gravidade — versão com bloqueio por velocidade do efetuador final</h4>
<p className="rebot-step-label">Demonstração 10 · 10_gravity_compensation_lock.py</p>

Com base na compensação básica da gravidade, adiciona a detecção da velocidade do efetuador final e um mecanismo de bloqueio dos ângulos das juntas.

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
- Quando a velocidade do efetuador final ultrapassa o limite:
  - `q_target` é atualizado para o ângulo atual da junta
  - Permite empurrar manualmente para mudar de posição

**Comportamento esperado**:

- O braço robótico fica bloqueado na posição atual, exigindo força para alterar o ângulo alvo
- Mais estável que a versão básica, adequado para cenários que exigem a manutenção da pose

:::caution A saída normal realiza um retorno seguro à posição inicial
Quando você interrompe o script normalmente com `Ctrl+C`, ele primeiro interrompe o controle de compensação da gravidade e mantém a pose atual com ganhos de rigidez e compensação antecipativa da gravidade. Em seguida, retorna o braço à posição zero por uma trajetória com variação mínima de aceleração; somente após a conclusão do retorno à posição inicial ele desconecta e desativa os motores.

O retorno automático à posição inicial depende da execução normal do programa, da comunicação e da alimentação elétrica. Mantenha pessoas e obstáculos fora do espaço de trabalho do braço e esteja pronto para sustentá-lo durante o retorno. Uma falha de comunicação, perda inesperada de energia ou encerramento forçado pode impedir a conclusão da sequência de proteção; corte a energia imediatamente se ocorrer movimento anormal.
:::

**Comando de execução**:

```bash
uv run python example/10_gravity_compensation_lock.py
```

**Saída**:

- Exibe o estado de bloqueio em tempo real (BLOQUEADO / ATUALIZAÇÃO)
- Velocidade linear e velocidade angular do efetuador final
- Torque de compensação da gravidade para cada junta (N·m)
- Pressione `Ctrl+C` para parar e desconectar

:::tip Ajuste da compensação individual das juntas
Se algumas juntas estiverem com compensação insuficiente ou excessiva devido ao atrito estrutural ou a diferenças de montagem, você poderá aplicar um fator de escala adicional ao elemento correspondente do array `tau_g` no código:

```python
tau_g[x] *= y  # x is the joint motor id, y is the compensation factor, usually starting from 1
# This compensation is generally only used for joints 2 and 3
```

Por exemplo, `tau_g[2] *= 1.2` significa aumentar em 20% o torque de compensação da gravidade da junta 2. Recomenda-se ajustar item por item com base no efeito real de flutuação para evitar alterações excessivamente grandes de uma só vez.
:::

**Configuração do teste de segurança**:
Você pode modificar a lista `ENABLED_JOINTS` no início do script para habilitar apenas as juntas especificadas para testes de segurança:

```python
ENABLED_JOINTS = ["joint1"]  # Enable only joint1
```

</div>
</section>
</div>

---

## Amortecimento com condução manual e retorno por mola

Na Demonstração 11, você pode sentir o amortecimento resistir ao movimento à medida que empurra a alça mais rapidamente. Na Demonstração 12, a alça é puxada em direção a uma pose de referência mesmo quando você a mantém parada longe dessa pose. **Você define a pose de referência ao habilitar a impedância.**

:::caution Antes de habilitar o braço
Conclua a configuração CAN e a calibração do zero descritas anteriormente. Feche todos os outros programas de controle dos motores e use a garra original sem carga. Libere espaço tanto para o movimento conduzido manualmente quanto para o retorno ao zero. Deixe um suporte pronto na posição zero. Apoie o braço antes de iniciar qualquer uma das demonstrações e esteja pronto para sustentar seu peso durante todo o exercício.

**Ambas as demonstrações começam em `OFF` com os motores habilitados. A compensação da gravidade e o amortecimento básico em J3 e J4 permanecem ativos.** Se o terminal mostrar `启动暂停` (inicialização pausada), apoie o braço e mantenha-o parado. Libere o caminho de retorno, digite `q` e pressione Enter.
:::

Execute uma demonstração por vez em um terminal Linux interativo na raiz do repositório. Ambas as demonstrações usam `can0` por padrão. Para usar `can1`, acrescente `--channel can1` ao comando de inicialização.

O painel de ajuste abre em inglês por padrão. Clique em **中文** no canto superior direito para mudar para chinês. Você também pode digitar `on`, `off` ou `q` **no terminal que executa o script** e pressionar Enter. Para operar apenas pelo terminal, acrescente `--no-ui` ao comando de inicialização.

Para verificar primeiro a configuração offline, acrescente `--dry-run` ao comando de inicialização. O programa exibe o caminho do modelo, o torque gravitacional estimado na posição zero e as configurações de controle e, em seguida, encerra sem se conectar ao CAN. Ambas as demonstrações carregam `calibration/rs/default.urdf`, se estiver presente. Caso contrário, usam o modelo incluído `ReBot_Arm_RS_121.urdf`, ajustado a partir de 121 poses.

<div className="rebot-step-flow">
<section className="rebot-step-item rebot-step-item--caution">
<span className="rebot-step-number">11</span>
<div className="rebot-step-content">
<h4>Compare a condução manual com o amortecimento ativado e desativado</h4>
<p className="rebot-step-label">Demonstração 11 · 11_rs_hand_guided_damping.py</p>

**A Demonstração 11 começa com o amortecimento cartesiano desativado (`OFF`).** Mantenha a alça firme e execute este comando.

```bash
.venv/bin/python example/11_rs_hand_guided_damping.py
```

1. **Experimente primeiro com `OFF`.** Aguarde `手动拖动已就绪` (pronto para condução manual) e `阻尼 OFF` (amortecimento desativado). Empurre lentamente a alça por uma curta distância e observe a resistência. Mova-a de volta e mantenha-a parada.
2. **Digite `on` e pressione Enter para habilitar o amortecimento.** Você também pode clicar em **Enable damping**. Quando vir `ON`, repita o movimento na mesma direção, aproximadamente na mesma velocidade e pela mesma distância. Você deverá sentir mais resistência.
3. **Compare duas velocidades com o amortecimento em `ON`.** Pare e repita o movimento um pouco mais rápido. Observe a velocidade do efetuador final (m/s) e o torque máximo de amortecimento adicional (N·m) no terminal. A resistência geralmente aumenta com a velocidade. Quando você parar, o torque de amortecimento adicional deverá cair para perto de zero.
4. **Com o braço parado, digite `off` e pressione Enter para desabilitar o amortecimento.** Você também pode clicar em **Disable damping**. Repita o movimento para sentir a diferença. A compensação da gravidade e o amortecimento básico em J3 e J4 permanecem ativos. Você pode alternar entre `on` e `off` quantas vezes quiser enquanto o braço estiver parado.
5. Siga as instruções em [Retorno ao zero e saída](#retorno-ao-zero-e-saída). Aguarde o programa encerrar antes de iniciar a Demonstração 12.

</div>
</section>
<section className="rebot-step-item rebot-step-item--caution">
<span className="rebot-step-number">12</span>
<div className="rebot-step-content">
<h4>Sinta a alça ser puxada de volta em direção a uma pose de referência</h4>
<p className="rebot-step-label">Demonstração 12 · 12_rs_cartesian_impedance.py</p>

**A Demonstração 12 começa com a impedância desativada (`OFF`).** Quando habilitada, ela usa, por padrão, amortecimento por massa efetiva no efetuador final (`mass`, razão de amortecimento de 0,8) e molas nas seis juntas. Mantenha a alça firme e execute este comando. Para experimentar apenas a impedância do efetuador final, acrescente `--no-joint-impedance`.

```bash
.venv/bin/python example/12_rs_cartesian_impedance.py
```

1. **Escolha uma pose de referência enquanto a impedância estiver em `OFF`.** Aguarde `手动拖动已就绪` (pronto para condução manual) e `OFF`. Mova a alça para uma posição dentro dos limites das juntas, com espaço para se mover em todas as direções. Defina a orientação e mantenha a alça parada.
2. **Digite `on` e pressione Enter para habilitar a impedância.** Você também pode clicar em **Enable impedance**. Quando o estado mudar para `ON`, o programa registrará a posição e a orientação atuais como a pose de referência. Por padrão, ele também registra os ângulos das seis juntas como referências.
3. Mova lentamente a alça por uma curta distância sem girá-la e mantenha-a parada. Você ainda deverá sentir uma força puxando-a em direção à referência. No terminal, `参考偏差` mostra a distância em relação à referência em milímetros e o erro de orientação em graus.
4. Reduza gradualmente a força com que empurra, mantendo-se pronto para apoiar o braço. Observe se a alça se move em direção à referência e se a distância exibida diminui. Se `已达力矩限幅` (limite de torque atingido) permanecer ativo, tente um movimento mais curto na próxima vez.
5. **Com o braço parado, digite `off` e pressione Enter para desabilitar a impedância.** A força da mola deverá desaparecer. Apoie a alça enquanto a move para uma nova pose. Mantenha-a parada, digite `on` e pressione Enter. Empurre suavemente novamente para sentir a força em direção à nova referência.

Para comparar os retornos à mesma pose de referência, clique em **Disable joint springs** ou **Enable joint springs** enquanto a impedância estiver em `ON` e o braço estiver parado. Ao reduzir a força, um ajudante pode clicar em **Mark release** ou digitar `release`. Isso apenas marca o momento no registro. Após sair, abra `logs/rs_cartesian_impedance_*.csv` e compare `position_error_mm` e `orientation_error_deg` após cada linha com `release_mark=1`.

</div>
</section>
</div>

### Retorno ao zero e saída

Ambas as demonstrações movem as seis juntas de volta às suas posições zero calibradas ao encerrar normalmente. Pare a alça e verifique se o caminho de retorno está livre. Clique em **Home and exit** ou digite `q` e pressione Enter. **Fechar o painel de ajuste também solicita um retorno ao zero.** Quando solicitado, sustente o peso do braço ou apoie-o no suporte. Aguarde enquanto o programa reduz gradualmente o torque, desabilita os motores e encerra. Pressionar `Ctrl+C` uma vez durante a condução manual também solicita um retorno ao zero. Pressioná-lo novamente durante o retorno ou a redução gradual do torque interrompe a sequência e tenta desabilitar os motores.

---

## Ambiente de simulação

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/meshcat_RS.png" alt="MeshCat simulation of the reBot Arm B601-RS" />
</div>

:::tip Endereço do visualizador web MeshCat
Após iniciar uma simulação, o terminal exibe a URL de acesso efetiva. O padrão é `http://127.0.0.1:7000/static/`; se a porta estiver ocupada, o MeshCat tentará automaticamente a próxima porta, portanto use a URL exibida no terminal.
:::

<div className="rebot-step-flow">
<section className="rebot-step-item rebot-step-item--simulation">
<span className="rebot-step-number">S1</span>
<div className="rebot-step-content">
<h4>Simulação de cinemática direta</h4>
<p className="rebot-step-label">Demonstração de simulação 1 · sim/fk_sim.py</p>

Simulação interativa de cinemática direta que visualiza a pose do braço robótico no MeshCat a partir dos ângulos das juntas informados.

**Comando de execução**:

```bash
uv run python example/sim/fk_sim.py
```

**Comandos interativos**:

- Insira 6 ângulos de juntas (graus), separados por espaços
- Exemplo: `0 0 0 0 0 0`
- Exemplo: `45 -30 15 -60 90 -180`
- `q`/`quit`/`exit`: Sair

**Recursos**:

- Exibe a posição e a orientação do efetuador final em tempo real
- Permite a entrada contínua para testar diferentes poses
- Exibe informações formatadas da pose

</div>
</section>

<section className="rebot-step-item rebot-step-item--simulation">
<span className="rebot-step-number">S2</span>
<div className="rebot-step-content">
<h4>Simulação de cinemática inversa</h4>
<p className="rebot-step-label">Demonstração de simulação 2 · sim/ik_sim.py</p>

Simulação interativa de cinemática inversa que calcula automaticamente os ângulos das juntas e os visualiza para uma pose alvo.

**Comando de execução**:

```bash
uv run python example/sim/ik_sim.py
```

**Formato de entrada**:

- Apenas posição: `x y z` (metros)
- Posição + orientação: `x y z roll pitch yaw` (radianos)

**Exemplo**:

```bash
> 0.25 0.0 0.25              # Position only
> 0.29545 0.0 0.28664 0 0.17453 0  # Position + orientation
```

**Recursos**:

- Determina automaticamente se a cinemática inversa converge
- Exibe o número de iterações e o erro
- Atualiza a pose do robô em tempo real

</div>
</section>

<section className="rebot-step-item rebot-step-item--simulation">
<span className="rebot-step-number">S3</span>
<div className="rebot-step-content">
<h4>Simulação de planejamento de trajetória</h4>
<p className="rebot-step-label">Demonstração de simulação 3 · sim/traj_sim.py</p>

Simulação de planejamento de trajetória geodésica SE(3), incluindo rastreamento CLIK e reprodução de animação no MeshCat.

**Comando de execução**:

```bash
uv run python example/sim/traj_sim.py
```

**Comandos interativos**:

- Entrada: `x y z [roll pitch yaw]` (metros/radianos)
- Pressione Enter diretamente para usar a configuração padrão
- `q`: Sair

**Recursos**:

- Planeja da posição atual até a pose alvo
- Usa um perfil de trajetória de variação mínima de aceleração
- Exibe estatísticas da trajetória em tempo real
- Reproduz a animação completa da trajetória no MeshCat
- Exibe o caminho de referência (cinza) e o caminho real (verde)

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
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS_MeshCat_LOVE.png" alt="Heart and LOVE drawing result of viz_test.py" />
</div>

**Funções principais**:

- Carregar o modelo URDF e exibir o movimento do braço robótico
- Resolver a cinemática inversa ponto a ponto, seguindo os trajetos do coração e das letras
- A linha cinza mostra o trajeto ideal, enquanto a linha vermelha mostra progressivamente a trajetória simulada do efetuador final
- A caneta é levantada entre os traços das letras, para que não sejam desenhadas linhas de conexão
- Exibir o erro máximo de posição após a conclusão do desenho

**Comando de execução**:

Execute a partir do diretório raiz do projeto:

```bash
uv run python viz_test.py
```

**Etapas**:

1. Abra em um navegador a URL do MeshCat exibida no terminal.
2. Volte ao terminal e pressione Enter para começar a desenhar o coração e a palavra LOVE.
3. Após a conclusão do desenho, arraste no navegador para visualizar o resultado de diferentes ângulos.
4. Pressione Enter novamente para sair do programa.

A trajetória vermelha é calculada pela cinemática direta do modelo de simulação e não representa medições da máquina real.

</div>
</section>
</div>

---

## Perguntas frequentes

- **Ocorre o erro `Permission denied`**
  Execute `sudo chmod 666 /dev/ttyACM0` (Damiao) ou `sudo chmod 666 /dev/can0` (Robostride) para definir as permissões do dispositivo.

- **A resolução da cinemática inversa falha ou apresenta resultados anormais**
  Verifique se a pose desejada está dentro do espaço de trabalho do braço robótico e se os limites das juntas estão configurados corretamente.

- **A compensação da gravidade é pouco eficaz**
  Isso pode ser causado por erros estruturais e pela precisão da usinagem. A compensação da gravidade neste projeto depende do URDF e do Pinocchio. Você pode tentar corrigir o URDF com os parâmetros que mediu (pode pedir ajuda a uma IA para esta etapa).

- **Não é possível ler o status dos motores Robostride**
  Problemas internos de configuração do protocolo no motorbridge podem impedir que os motores RS consultem o status como os motores DM. Avalie com base nos movimentos reais ou tente usar o comando `ping` para confirmar que a comunicação com os motores está normal.

- **Como alternar entre as configurações dos motores Damiao e Robostride**
  Modifique o arquivo de configuração `config/rebotarm_dm.yaml` (Damiao) ou `config/rebotarm_rs.yaml` (Robostride) e carregue a configuração correspondente no código.

- **Se o braço robótico permanecer parado por um período prolongado além de 70% do alcance do seu espaço de trabalho, o motor da segunda junta entrará em proteção contra travamento**  
  Desligue e ligue novamente o braço robótico; o erro de proteção contra travamento do motor da segunda junta será eliminado automaticamente.

---

## Contato

- **Suporte técnico**: [Abrir uma ocorrência](https://github.com/Seeed-Projects/reBotArm_control_py/issues)
- **Repositório do projeto**: [GitHub](https://github.com/Seeed-Projects/reBotArm_control_py)
- **Fórum**: [Fórum da Seeed Studio](https://forum.seeedstudio.com/)

---

## Documentos de referência

- [Documentação oficial do Pinocchio](https://stack-of-tasks.github.io/pinocchio/)
- [Documentação oficial do MeshCat](https://github.com/rdeits/meshcat)
- [SDK do motorbridge](https://github.com/motorbridge/motorbridge)

---
