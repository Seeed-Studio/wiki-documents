---
title: Cinemática inversa do reBot-RS com PolicyIK
description: Compare dois controladores de IK para o reBot Arm B601-RS no MuJoCo, calibre o braço, execute o controle de pose e trajetória com compensação de gravidade e treine e avalie políticas PPO.
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-policyik-cover.png
keywords:
  - reBot Arm
  - B601-RS
  - PolicyIK
  - MuJoCo
  - Cinemática inversa
slug: /rebot_arm_b601_rs_policyik
sku: 100019336
last_update:
  date: 2026-12-22
  author: LiJie
translation:
  skip: [zh-CN]
---

import '/src/css/rebot-wiki-style.css';
import PolicyIKTabs from '@site/src/components/robotics/RebotGraspingTabs';
import TabItem from '@theme/TabItem';
import tabStyles from '@site/src/components/robotics/rebot-grasping-demo.module.css';

<div>
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-policyik-cover.png" alt="The B601-RS reaches the target along the red path in MuJoCo. The left panel pairs the target coordinates with the six joint angles from PolicyIK." width={2400} height={1200} style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true" />
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-B601-RS-Disassembly-Kit-Version-with-Power-Supply-Bundle.html" target="_blank" rel="noopener noreferrer">
    <span>Adquira agora</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7" />
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4" />
    </svg>
  </a>
</div>

<p className="text--center">
  <img src="https://img.shields.io/badge/PolicyIK-v0.1.0-E43824.svg" alt="PolicyIK v0.1.0" title="PolicyIK simulation and training v0.1.0" />{' '}
  <img src="https://img.shields.io/badge/MuJoCo-3.8.1-teal.svg" alt="MuJoCo 3.8.1" />{' '}
  <img src="https://img.shields.io/badge/Python-3.12%20%2F%203.10-blue.svg" alt="Python 3.12 for simulation and training, Python 3.10 for the hardware SDK" title="Python 3.12 for simulation and training, Python 3.10 for the hardware SDK" />{' '}
  <img src="https://img.shields.io/badge/SDK-v0.6.0-brightgreen.svg" alt="Hardware SDK v0.6.0" />{' '}
  <img src="https://img.shields.io/badge/Platform-Linux%20x86--64-orange.svg" alt="Linux x86-64" />
</p>

<p className="text--center"><strong>Simulação no MuJoCo · RRT-Connect · PolicyIK 6D · Controle MIT · Calibração automática</strong></p>

O **[Rebot-PolicyIK](https://github.com/LAN-GER/Rebot-PolicyIK)** oferece cinemática inversa e controle MIT para os braços reBot B601-RS e B601-DM de seis eixos. Ele verifica colisões ao longo de todo o percurso durante o planejamento global com RRT-Connect, splines C2 ou movimento cartesiano em linha reta. À medida que a garra se aproxima do alvo, o controlador incorpora continuamente correções de uma política PPO PolicyIK 6D para ajustar a pose do efetuador final (erro medido `< 1 mm / 1°`). O sistema usa um único URDF para o modelo dinâmico identificado, compensa o torque de cogging e o atrito estático por meio de controle antecipativo e inclui ferramentas para calibração e ajuste automáticos em um único computador. Em conjunto, esses recursos permitem movimentos seguros, precisos e suaves no braço físico.

O repositório inclui pesos pré-treinados para o B601-RS. **Escolha qualquer um dos caminhos de forma independente.** Se você tiver um braço, selecione **Hardware** para começar sem executar uma simulação ou treinar uma política.

<div className={tabStyles.page}>
<PolicyIKTabs defaultValue="simulation" queryString="mode">
<TabItem value="simulation" label="Simulação e treinamento (opcional)">

**Você só precisa de um computador.** Configure o Python 3.12 para executar a simulação XYZ, comparar controladores de IK ou ir diretamente para [treinamento e avaliação](#treinamento-RS). Somente a simulação de carga útil precisa do ambiente adicional do SDK com Python 3.10.

## Alcance três alvos no MuJoCo

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-xyz.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-xyz.gif" alt="B601-RS reaching three XYZ targets in MuJoCo and returning home, with the tool path in white" width={1000} height={560} style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

O círculo vermelho marca o alvo. A linha branca traça o percurso do ponto central da ferramenta (TCP). As coordenadas em tempo real à esquerda estão em **milímetros**. Insira os valores em **metros** no terminal, portanto 480 mm se torna `0.48`.

O `sim_xyz` permite que a garra gire livremente. O exemplo de hardware 10 mantém sua orientação atual para a mesma entrada XYZ, o que pode alterar o espaço de trabalho alcançável.

<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>Configure o ambiente de simulação</h4>
<p className="rebot-step-label">Etapa 1</p>

Use um computador Linux x86-64 com Git e [uv](https://docs.astral.sh/uv/getting-started/installation/). Se você já tiver o projeto, abra seu diretório raiz e comece em `uv sync`. Execute todos os comandos seguintes nesse diretório.

```bash
git clone https://github.com/LAN-GER/Rebot-PolicyIK.git
cd Rebot-PolicyIK
uv sync --frozen --python 3.12
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4>Inicie o modelo RS</h4>
<p className="rebot-step-label">Etapa 2</p>

Verifique o seletor de modelo em [config/rebotarm.yaml](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/config/rebotarm.yaml). Os exemplos de simulação, treinamento e hardware compartilham essa configuração. Reinicie o programa após alterá-la. Os comandos abaixo especificam RS explicitamente onde houver suporte.

```yaml
hardware_yaml: rebotarm_rs.yaml
```

```bash
.venv/bin/python -m rebot_policyik.sim_xyz --config rebotarm_rs.yaml
```

Verifique se o braço aparece no visualizador e se o terminal exibe `Simulation ready` com as coordenadas iniciais do TCP. Selecionar explicitamente o perfil RS mantém inalterada a seleção de modelo de todo o projeto.

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4>Insira um alvo por vez e retorne à posição inicial</h4>
<p className="rebot-step-label">Etapa 3</p>

Volte ao terminal que iniciou o visualizador. Cada linha fornece valores absolutos de X, Y e Z no referencial da base. Pressione Enter e aguarde `Reached, holding` antes de enviar a próxima linha. Digite `q` ao final e verifique se `Homed` aparece antes de o programa encerrar.

```text
0.48 -0.04 0.38
0.32 0.30 0.56
0.38 -0.28 0.24
q
```

</div>
</section>
</div>

## Compare Pinocchio e PolicyIK em tempo real

Envie os mesmos alvos para ambos os controladores. Compare os percursos das garras e verifique como os erros de posição mudam. O lado esquerdo executa IK apenas de posição com Pinocchio. O lado direito usa planejamento RRT-Connect e refinamento PolicyIK. Ambos usam o modelo RS.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-compare.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-compare.gif" alt="Two RS arms reaching identical targets, with TCP error in white for Pinocchio and red for PolicyIK" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

Execute o comando a partir da raiz do repositório. Com RS selecionado por padrão, você também pode executar `./compare-ik.sh --interactive`.

```bash
./compare-ik.sh --interactive --config rebotarm_rs.yaml
```

Insira estes alvos um por vez. Aguarde os dois braços concluírem cada movimento e digite `q` para sair. O gráfico mostra o erro do TCP em escala logarítmica. O branco representa Pinocchio e o vermelho representa PolicyIK. O erro é reiniciado em relação a cada novo alvo.

```text
0.32 0.30 0.56
0.38 -0.28 0.24
```

| Alvo no referencial da base (m) | Erro final do Pinocchio | Erro final do PolicyIK |
| --- | ---: | ---: |
| `0.32 0.30 0.56` | 0.053 mm | 0.013 mm |
| `0.38 -0.28 0.24` | 0.050 mm | 0.014 mm |

A tabela apresenta os dois movimentos simulados acima. Para reproduzi-los sem uma janela e salvar os resultados, forneça a mesma sequência no modo sem interface gráfica. Escolha um novo nome de arquivo para cada relatório.

```bash
mkdir -p runs
./compare-ik.sh --config rebotarm_rs.yaml --headless --controller hybrid \
  --goal 0.32 0.30 0.56 --goal 0.38 -0.28 0.24 \
  --output runs/rs-ik-comparison.json
```

:::tip Se o Python não conseguir importar o Pinocchio

A comparação é executada no Python 3.12. Se o Pinocchio estiver instalado em outro ambiente compatível com Python 3.12, ative-o e execute estas duas linhas antes de tentar a comparação novamente. Defina `PINOCCHIO_SITE` como o diretório que contém `pinocchio/`. Os binários Python 3.10 do SDK de hardware são incompatíveis.

```bash
export PINOCCHIO_SITE="$(python -c 'import pathlib, pinocchio; print(pathlib.Path(pinocchio.__file__).resolve().parent.parent)')"
test -d "$PINOCCHIO_SITE/pinocchio"
```

:::

## Simule o controle de pose com uma carga útil de 100 g no MuJoCo

Este experimento executa a lógica de controle do exemplo 10 localmente, sem conexão CAN ou motores. Instale o SDK separadamente com Python 3.10 e mantenha o ambiente original do Python 3.12.

```bash
python3.10 -m venv .venv-hardware
.venv-hardware/bin/python -m pip install -e ./rebot_policyik_sdk
```

A simulação de carga útil usa o URDF identificado incluído no projeto. O SDK e a simulação no MuJoCo compartilham um [modelo dinâmico Pinocchio](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/rebot_policyik_sdk/dynamics.py). Você pode executar essa simulação sem instalar as ferramentas de identificação. Os comandos a seguir informam as versões sem se conectar aos motores.

```bash
.venv/bin/python -m rebot_policyik.train --version
.venv-hardware/bin/python examples/10_policyIK_pose.py --version
```

### Compare dois momentos de refinamento no MuJoCo

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-pose.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-pose.gif" alt="MuJoCo replay of example 10 with the B601-RS keeping the gripper orientation fixed under a simulated 100 g payload" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

Observe a garra durante todo o movimento. O TCP pode seguir uma trajetória curva mesmo quando a garra mantém sua orientação.

Use o modelo calibrado incluído para mover o braço da posição inicial até `0.30 0.30 0.30`, mantendo a orientação inicial. A carga útil de 100 g aplica-se apenas ao braço simulado.

```bash
.venv-hardware/bin/python -m rebot_policyik.sim_pose \
  --config rebotarm_rs.yaml --xyz 0.30 0.30 0.30 --payload-kg 0.1
```

O comando imprime dois registros JSON. A primeira execução adia qualquer refinamento até o fim da trajetória. A segunda permite o refinamento durante a desaceleração (`pose_blend=true`). O GIF mostra a segunda execução. Esses resultados são desta simulação. O desempenho do hardware varia conforme a calibração e a carga útil.

| Refinamento | Tempo de chegada | Erro de posição | Erro de orientação |
| --- | ---: | ---: | ---: |
| Após a trajetória | 3.920 s | 0.217 mm | 0.042° |
| Durante a desaceleração | 3.772 s | 0.215 mm | 0.041° |

O modo em etapas espera o fim da trajetória antes de aplicar qualquer correção. O modo combinado pode começar a corrigir durante a desaceleração para reduzir as reinicializações. Compare `arrival_s`, `position_mm`, `rotation_deg`, `blend_updates` e `reference_restarts` nos registros JSON para ver como o momento da correção afeta a precisão e a continuidade dos comandos.

O projeto também fornece [24 execuções de benchmark](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/pose-comparison.csv) em sua [comparação de controle de pose](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/development-notes.en.md#pose-control-comparison). Filtre por `arm=rs` para ver 12 execuções com 0, 50, 100 e 150 g usando o controlador anterior, PPO em etapas e PPO combinado. Compare `staged_ppo` com `blended_ppo` sob a mesma carga para isolar o efeito da combinação. A tabela acima apresenta uma execução local separada.

## Treinar e avaliar políticas PPO {#rs-training}

Use o ambiente Python 3.12 para treinamento e avaliação locais. Esses comandos não se conectam aos motores. Escolha um novo diretório de saída para cada execução. Estabeleça uma referência com os pesos incluídos e, em seguida, teste a nova política nas mesmas tarefas e com as mesmas tolerâncias.

| Tarefa | Ponto de verificação para retomada | Pesos do controlador |
| --- | --- | --- |
| Pose 6D (exemplo 10) | `models/rs/b601_rs_pose_ppo.pth` | `models/rs/b601_rs_pose.pt` |
| Posição XYZ | `models/rs/b601_rs_ppo.zip` | `models/rs/b601_rs.pt` |

### Política de pose 6D

Retome o ponto de verificação RS por 20 atualizações. Compare o número de tarefas bem-sucedidas, o erro médio de posição e o erro médio de orientação em `Before PPO` e `After PPO`.

```bash
.venv/bin/python -m rebot_policyik.train_pose --arm rs \
  --resume models/rs/b601_rs_pose_ppo.pth --updates 20 --out runs/pose-rs-next
```

O diretório de saída contém `pose_ppo.pth` para treinamento adicional, o modelo TorchScript exportado `b601_rs_pose.pt` e as métricas de avaliação de antes e depois em `metrics.json`.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-six.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-six.gif" alt="Local evaluation of 1,024 RS pose tasks with white dots meeting both the 1 mm and 1° tolerances" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

Cada ponto representa uma tarefa. O eixo horizontal mostra o erro de posição e o eixo vertical mostra o erro de orientação. Os pontos brancos atendem às tolerâncias de 1 mm e 1°. Com os pesos incluídos, **977 de 1.024** tarefas foram aprovadas na etapa 48. Esta [avaliação local 6D](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/development-notes.en.md#6d-pose-refinement) não inclui a dinâmica completa de contato e não pode prever a taxa de sucesso no hardware.

### Retomar a política XYZ com quatro ambientes paralelos

```bash
.venv/bin/python -m rebot_policyik.train --config rebotarm_rs.yaml \
  --resume models/rs/b601_rs_ppo.zip --parallel --envs 4 --render \
  --steps 16384 --out runs/rs-next
```

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-train.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-train.gif" alt="Four parallel RS simulations with independent targets and TCP position errors" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

Cada painel é um ambiente de amostragem com seu próprio alvo em vermelho. A opção `--render` exibe os quatro em uma única janela. Omita-a em uma máquina sem interface gráfica. Para treinar do zero, omita `--resume` e o caminho do ponto de verificação. Verifique se `runs/rs-next/policy.zip` existe quando o treinamento terminar.

### Avaliar a nova política e reproduzir um episódio

Primeiro, avalie o `policy.zip` recém-gerado. Uma tolerância de `0.001` m equivale a 1 mm. Adicione `--details` para obter os erros finais e as colisões por episódio.

```bash
.venv/bin/python -m rebot_policyik.evaluate runs/rs-next/policy.zip \
  --config rebotarm_rs.yaml --episodes 32 --tolerance 0.001
```

Nesta execução local após o treinamento, **32/32** episódios foram aprovados com **0** colisões. Na sua própria execução, verifique `Success`, `Collisions` e `Mean tail error` no terminal.

Volte ao ponto de verificação XYZ incluído e use a semente `10005` para reproduzir a simulação de quatro segundos do README.

```bash
.venv/bin/python -m rebot_policyik.evaluate models/rs/b601_rs_ppo.zip \
  --config rebotarm_rs.yaml --episodes 1 --seed 10005 --details --render
```

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-eval.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-eval.gif" alt="RS episode with seed 10005 and a logarithmic plot of TCP position error" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

O traçado branco mostra a trajetória do TCP. A curva vermelha representa o erro de posição em escala logarítmica. Valores abaixo de 0,001 mm aparecem na linha inferior, que é o limite mínimo do gráfico.

</TabItem>
<TabItem value="hardware" label="Hardware">

Após instalar o SDK de hardware e substituir o URDF do seu braço, execute o [exemplo 13 para calibrar a ondulação de torque](#rs-ondulação) e, em seguida, o [exemplo 14 para ajustar os ganhos MIT](#rs-ajuste-automático). Após concluir a calibração e o ajuste, execute o [exemplo 9](#rs-gravidade), seguido dos exemplos 10–12.

:::danger Desobstrua a área de trabalho antes de habilitar os motores

Siga o [Guia de início rápido do B601-RS](/pt-br/rebot_b601_rs_getting_started/) para montar e conectar o braço, gravar os parâmetros dos motores e definir os pontos zero. Fixe a base, desobstrua as trajetórias de movimento e retorno, mantenha o computador e os cabos fora da área de alcance do braço e deixe o desligamento de emergência acessível. O modelo não consegue detectar pessoas ou obstáculos não modelados.

As animações simulam os movimentos. Os comandos de calibração e movimento acionam o braço físico. Encerre o programa atual e confirme que os motores estão desabilitados antes de trocar de exemplo.

:::

## Configurar os ambientes de hardware

Use um computador Linux x86-64 com SocketCAN, Git e Python 3.10 com `venv`. Se você já tiver o repositório, abra seu diretório raiz e comece com o comando do ambiente virtual. Execute todos os comandos seguintes nesse diretório.

```bash
git clone https://github.com/LAN-GER/Rebot-PolicyIK.git
cd Rebot-PolicyIK
python3.10 -m venv .venv-hardware
.venv-hardware/bin/python -m pip install -e ./rebot_policyik_sdk
```

A instalação do SDK com `pip` também instala o Pinocchio (o [pacote `pin`](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/rebot_policyik_sdk/pyproject.toml)). O SDK carrega o URDF identificado para o seu braço e usa o Pinocchio para calcular a compensação da gravidade e a antecipação por dinâmica inversa (RNEA) durante o movimento. Você só precisa das ferramentas de identificação para gerar o URDF.

## Substituir o URDF para controle dinâmico

Exporte o URDF do seu braço usando [Identificação de parâmetros e controle dinâmico do reBot-RS](/pt-br/rebot_arm_b601_rs_parameter_identification/). Pare o controlador e use seu gerenciador de arquivos e editor de texto.

<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>Encontre o URDF exportado</h4>
<p className="rebot-step-label">Etapa 1</p>

Abra `Parameter-Identification` → `Dynamic-Parameter-Identification` → `reBot-B601-RS_fixend` → `urdf` e localize `ReBot_Arm_RS_identified.urdf`.

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4>Substitua o arquivo antigo</h4>
<p className="rebot-step-label">Etapa 2</p>

Abra `Rebot-PolicyIK/config/rs_calibration/`. Mova o `.urdf` antigo para a área de trabalho como backup e copie o novo arquivo para a pasta. Mantenha **apenas um URDF** nessa pasta.

```text
config/
├── rebotarm.yaml
├── rebotarm_rs.yaml
└── rs_calibration/
    ├── README.md
    └── ReBot_Arm_RS_identified.urdf
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4>Selecione o modelo RS</h4>
<p className="rebot-step-label">Etapa 3</p>

Abra `config/rebotarm.yaml` e verifique se a linha contém `hardware_yaml: rebotarm_rs.yaml`. Pressione **Ctrl + S** se tiver feito alterações.

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">
<h4>Defina a pasta de calibração e a interface CAN</h4>
<p className="rebot-step-label">Etapa 4</p>

Abra `config/rebotarm_rs.yaml`. Encontre estas duas configurações e deixe as demais entradas inalteradas.

- `calibration_dir: rs_calibration` — Use apenas o nome da pasta. Deixe a configuração `urdf` inalterada.
- `channel: can0` — Use o valor correspondente à sua interface CAN. Por exemplo, use `channel: can1` para `can1`.

Pressione **Ctrl + S** para salvar as alterações. Confirme que a taxa de bits CAN é de 1 Mbit/s antes de continuar para o [exemplo 13](#rs-ripple).

</div>
</section>
</div>

## Exemplo 13 · Calibrar a ondulação de torque {#rs-ripple}

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-ripple.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-ripple.gif" alt="MuJoCo simulation of example 13 with J1 sweeping between −30° and +30°. White and red traces show torque residuals in each direction." width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

Esta simulação acelerada no MuJoCo mostra uma varredura de J1 nos dois sentidos. O gráfico apresenta o torque após a subtração da gravidade em função do ângulo da junta. A linha branca mostra a varredura de ida e a vermelha, a de volta. A rotina de calibração ajusta a ondulação periódica usando as duas passagens.

O exemplo 13 move cada junta lentamente nos dois sentidos, ajusta múltiplas harmônicas e grava os coeficientes `<torque_ripple>` no URDF identificado atual. Antes de começar, desobstrua a pose de referência e toda a trajetória de varredura de cada junta.

```bash
.venv-hardware/bin/python examples/13_ripple_calibrate.py --config rebotarm_rs.yaml --joints 1 2 3 4 5 6
```

Durante a operação, `RipplePhaseGuard` monitora a fase da compensação. Recalibre ao trocar de braço.

## Exemplo 14 · Ajustar automaticamente os ganhos MIT {#rs-autotune}

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-autotune.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-autotune.gif" alt="MuJoCo simulation of example 14 with J2 repeating the same motion under two MIT gain settings. White and red traces compare joint tracking errors." width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

Esta simulação no MuJoCo ilustra uma comparação durante o ajuste. J2 repete uma varredura de ±12° centrada em 45°. As curvas branca e vermelha mostram o erro de rastreamento para os conjuntos de ganhos A e B, respectivamente. Os valores abaixo do gráfico mostram o erro quadrático médio (RMS) de cada execução. Os ganhos mostrados são apenas para simulação. O script de ajuste usa o feedback do seu próprio braço para selecionar os ganhos do hardware.

:::warning O ajuste automático move o braço e atualiza a configuração

Desobstrua a área de trabalho e mantenha o dispositivo de corte de energia ao alcance. O programa estima os ganhos iniciais a partir do URDF identificado e, em seguida, move o braço sob controle em malha fechada para ajustar `kp`, `kd` e `friction_scale` de cada junta.

:::

```bash
.venv-hardware/bin/python examples/14_mit_autotune.py --config rebotarm_rs.yaml
```

Após o ajuste, o programa faz uma cópia de segurança do YAML original e salva os resultados. O terminal mostra os caminhos da configuração e de sua cópia `.bak`. Reinicie o controlador para carregar os novos parâmetros.

## Exemplo 9 · Guiamento manual com compensação de gravidade {#rs-gravity}

O [exemplo 9](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/examples/9_gravity_compensation.py) inicia uma sessão MIT separada. Ele lê os ângulos `q` dos seis encoders e calcula o torque de compensação antecipada da gravidade `g(q)` a partir do modelo identificado. As atualizações de feedback e gravidade são executadas a 100 Hz. Por padrão, o RS envia comandos MIT a 250 Hz.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-gravity.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-gravity.gif" alt="Six gravity feedforward torques from example 9 evaluated along a simulated joint sequence" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

A animação usa uma sequência simulada de juntas para ilustrar o guiamento. Cada barra vermelha mostra o sinal e a magnitude do torque gravitacional calculado pelo SDK para aquela pose. A animação não mede a força aplicada por um operador.

:::warning Apoie o braço sem carga antes de começar

A precisão da compensação depende do modelo e da carga útil real. Apoie o braço durante a inicialização e o guiamento e mantenha distância dos pontos de esmagamento. O exemplo 9 retorna diretamente da pose medida à posição inicial ao longo de uma curva quíntica, com limite de velocidade de 45°/s. Verifique todo o trajeto e supervisione o retorno.

:::

```bash
.venv-hardware/bin/python examples/9_gravity_compensation.py --config rebotarm_rs.yaml
```

Após assumir o controle na pose atual, o controlador faz a transição dos ganhos de manutenção para os ganhos de complacência em `gravity_compensation` ao longo de 0,5 segundo, por padrão. As referências das juntas passam então a acompanhar os ângulos medidos.

| Comando | Ação |
| --- | --- |
| `tau` | Exibe os torques de compensação antecipada da gravidade para J1–J6 em N·m. |
| `hold` | Restaura os ganhos MIT de manutenção de cada junta e mantém a posição atual. |
| `guide` | Retoma o guiamento manual complacente. |
| `q` | Inicia o retorno à posição inicial após o braço parar e o trajeto de retorno estar desobstruído. |

Se o feedback permanecer válido e for seguro manter a posição, o controlador mantém a pose atual e informa a falha. Após resolvê-la, use `guide` para retomar o guiamento ou `q` para tentar novamente o retorno à posição inicial. Feedback persistentemente desatualizado, uma falha no acionamento ou uma condição insegura de manutenção podem acionar uma solicitação de desativação. O braço pode cair.

## Exemplo 10 · Controle de pose e movimento linear {#rs-first-move}

O ponto central da ferramenta (TCP) usa o referencial `gripper_end`. Insira as coordenadas XYZ em **metros**. As animações mostram o deslocamento em **milímetros**.

<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>Iniciar o controle de pose</h4>
<p className="rebot-step-label">Etapa 1</p>

Desobstrua a área de trabalho e o trajeto de retorno à posição inicial antes de iniciar o exemplo 10. Este comando limita cada junta a 15°/s durante o movimento. O retorno à posição inicial usa um limite separado de 45°/s.

```bash
.venv-hardware/bin/python examples/10_policyIK_pose.py \
  --config rebotarm_rs.yaml --max-joint-speed-deg-s 15 --details
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4>Subir 5 mm ao longo de Z e retornar à posição inicial</h4>
<p className="rebot-step-label">Etapa 2</p>

Digite `end_state` para ler a pose atual. Depois de confirmar que há espaço livre acima e que o alvo é alcançável, mantenha X e Y inalterados e adicione `0.005` ao Z medido. Por exemplo, se as três primeiras leituras forem `0.300 0.300 0.300`, digite `lin 0.300 0.300 0.305`. Calcule o alvo a partir das suas próprias leituras.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-lin.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-lin.gif" alt="Slow-motion MuJoCo replay of a linear lift in hardware example 10, with a white trace of the simulated vertical TCP displacement" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

A animação no MuJoCo mostra o movimento `lin`. A linha vermelha marca a elevação solicitada de 5 mm e o traçado branco mostra o deslocamento vertical do TCP.

Depois que o controlador confirmar a chegada com `已到位，保持位置 / Holding`, digite `end_state` novamente para verificar a alteração em Z e a orientação da garra. Desobstrua o trajeto de retorno, digite `q` e aguarde `Homed and disabled`.

</div>
</section>
</div>

### Comandos de pose, movimento linear e saída

| Entrada no console | Ação ou resultado |
| --- | --- |
| `state` | Lê os ângulos das juntas J1–J6 em radianos. |
| `end_state` | Lê XYZ em metros e rolagem, arfagem e guinada em radianos. |
| `x y z` | Move para coordenadas absolutas no referencial da base, mantendo a orientação atual. |
| `x y z roll pitch yaw` | Especifica a posição e a orientação. |
| `lin x y z` | Segue uma linha cartesiana com verificação de colisão. Você pode acrescentar os três ângulos de orientação. |
| `q` | Planeja o retorno à posição inicial e desativa os motores após a estabilização. Este comando inicia o movimento. |

:::warning Se o retorno à posição inicial estiver bloqueado

Se o console exibir `Holding torque`, os motores ainda estarão aplicando torque. Mantenha as pessoas afastadas e tente novamente com `q` quando o trajeto estiver desobstruído. Para evitar uma queda, use `disable` somente quando o braço estiver apoiado com segurança e a mensagem de recuperação oferecer explicitamente essa opção.

:::

O alvo da posição inicial do RS é 0° nos seis eixos, com tolerância de estabilização de ±2° por junta. Se um alvo for rejeitado ou exceder o tempo limite, leia o motivo e confirme que o controlador está mantendo a posição antes de inserir um alvo alcançável.

### Limites de velocidade, refinamento e diagnóstico

O exemplo 10 permite 60 segundos por alvo, por padrão. Os limites de velocidade por junta são 40°/s no trajeto, 5°/s durante o refinamento e 45°/s no retorno à posição inicial. A até 6 mm do alvo, o controlador usa a velocidade e o erro de rastreamento persistente para decidir se incorpora correções PPO 6D à desaceleração. Ele ignora o refinamento se o braço alcançar o alvo diretamente.

| Opção de inicialização | Efeito |
| --- | --- |
| Padrão | Informa que o braço está mantendo a posição. Digite `end_state` para obter a pose medida. |
| `--max-joint-speed-deg-s` | Define o limite do trajeto em graus por segundo, com `0 < v ≤ 90`. O refinamento usa o menor valor entre esse limite e 5°/s. |
| `--timeout` | Define um tempo limite por alvo em segundos. |
| `--details` | Mostra o tempo decorrido, ambos os erros, as avaliações PPO e as atualizações combinadas em uma linha. |
| `--verbose` | Inspeciona o perfil, o erro de rastreamento por junta e as alterações de velocidade e torque durante a transição de controle. |
| `--no-pose-blend` | Adia o refinamento até o fim do trajeto, mantendo a política PPO 6D. |

No [registro de hardware do projeto](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/development-notes.en.md), o exemplo 10 moveu o braço para `0.3 0.4 0.4` m, mantendo a orientação inicial. A saída de `--details` a seguir mostra que 11 das 48 avaliações da política contribuíram com correções durante a desaceleração. O erro de posição é obtido por cinemática direta com leituras dos encoders.

```text
已到位，保持位置 / Holding · 6.81 s · 误差 0.30 mm / 0.02° · PPO 48（融合 11）
```

<details>
<summary>Movimento opcional com orientação livre da garra</summary>

Se a tarefa restringir apenas a posição do TCP, saia do exemplo 10 e aguarde o retorno à posição inicial e a desativação dos motores antes de iniciar o [exemplo apenas de posição](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/examples/policyik_xyz.py). Ele ativa o braço físico. Insira um alvo XYZ por vez no referencial da base e use `q` para retornar à posição inicial e sair.

```bash
.venv-hardware/bin/python examples/policyik_xyz.py --config rebotarm_rs.yaml --details
```

</details>

## Exemplo 11 · Varredura ao longo de X e Z {#rs-sweep}

O controlador primeiro move a garra para o centro e depois segue uma spline C2 com posição, velocidade e aceleração contínuas das juntas. A animação do MuJoCo mostra a trajetória de referência em velocidade aumentada.

:::warning A trajetória completa é executada automaticamente

Os exemplos 11 e 12 ativam os motores. Mantenha pessoas e obstáculos afastados de toda a trajetória de varredura e retorno. Reavalie o espaço livre sempre que alterar o centro, a amplitude, os eixos ou a velocidade.

:::

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-sweep.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-sweep.gif" alt="Example 11 reference path with one X sweep and one Z sweep around the RS center point" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

O anel vermelho marca o centro em `0.3 0 0.5` m. X percorre cerca de 100 mm para cada lado de 300 mm; em seguida, Z se move acima e abaixo de 500 mm.

Este comando executa uma varredura em cada um dos eixos X e Z. A opção `--log-csv` registra os dados de referência e medidos das juntas a 100 Hz. Outras opções de `--axes` incluem `y`, `roll`, `pitch` e `yaw`.

```bash
.venv-hardware/bin/python examples/11_tcp_6axis_sweep.py --config rebotarm_rs.yaml \
  --max-joint-speed-deg-s 15 --axes x z --repeats-per-axis 1 \
  --log-csv runs/rs-sweep.csv
```

O braço retorna automaticamente à posição inicial após a varredura. Aguarde a conclusão do retorno e confirme que os motores estão desativados antes de iniciar o próximo exemplo.

## Exemplo 12 · Alterar a orientação em torno de um TCP fixo {#rs-pivot}

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-pivot.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik/b601-rs-pivot.gif" alt="Example 12 cone, pitch, yaw and roll splines rotating the gripper around a fixed TCP" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

O modo padrão `pivot` mantém o TCP em `0.3 0 0.3` m enquanto o punho segue trajetórias de cone, arfagem, guinada e rolagem. Observe o ponto branco dentro do anel vermelho e a leitura XYZ. O punho e o cotovelo ainda precisam de espaço livre, mesmo quando o ponto da ferramenta permanece fixo.

Toda a trajetória é executada automaticamente. Desobstrua a área de varredura do punho e do cotovelo e a trajetória de retorno à posição inicial antes de começar. O limite padrão de velocidade da trajetória é de 45°/s. Use `--max-joint-speed-deg-s` para alterá-lo.

```bash
.venv-hardware/bin/python examples/12_tcp_point_orbit.py --config rebotarm_rs.yaml
```

Com `--mode circle`, o TCP traça círculos nos planos YZ e XY. A opção `--mode both` executa as sequências de pivô e círculo nessa ordem. O braço retorna automaticamente à posição inicial ao terminar. Verifique o estado dos motores antes de sair da área de trabalho.

## Controle MIT do RS e movimento em baixa velocidade

O RS envia comandos MIT em uma cadência fixa de **250 Hz** no barramento CAN de 1 Mbit/s e processa o retorno da trajetória a **100 Hz**. Quando o retorno está atualizado, o controlador envia comandos antes de processar a próxima atualização. No modo `full_dynamic_ripple`, o controlador adiciona compensação de atrito aos torques de corpo rígido calculados pelo Pinocchio e sincroniza a compensação de ondulação de torque com o ângulo medido do rotor.

| Campo em `config/rebotarm_rs.yaml` | Finalidade |
| --- | --- |
| `joints[].kp`, `joints[].kd` | Ganhos de posição e amortecimento por junta para manutenção e acompanhamento. |
| `friction_scale` | Ajustar a escala da compensação antecipativa de atrito durante movimentos lentos e inversões. |
| `ki_scale` | Ajustar a escala da correção integral da malha externa. |
| `ripple_scale` | Ajustar a escala da compensação calibrada de ondulação de torque. |
| `gravity_compensation` | Configurar ganhos de complacência, tempo de transição e escala de torque para o exemplo 9. |

Para as medições que fundamentam essas configurações, consulte as [notas de otimização de hardware](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/development-notes.en.md#technical-roadmap-and-hardware-optimization).

</TabItem>
</PolicyIKTabs>
</div>

<details>
<summary>Estrutura e recursos do projeto</summary>

Este guia segue as seções do RS no [README do Rebot-PolicyIK](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/README.en.md) para treinamento e simulação **0.1.0** e SDK de hardware **0.6.0**. O referencial da ferramenta do RS é `gripper_end`. A política 6D corrige tanto a posição quanto a orientação. A política XYZ acompanha apenas a posição. Cada uma tem seus próprios pesos.

| Caminho | Componentes do RS |
| --- | --- |
| [config/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/config) | Seletor de modelo `rebotarm.yaml`, configurações do RS em `rebotarm_rs.yaml` e o URDF identificado em `rs_calibration/`. |
| [examples/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/examples) | Exemplos 9–14 e controle XYZ com orientação livre em `policyik_xyz.py`. |
| [rebot_policyik_sdk/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/rebot_policyik_sdk) | Agendamento MIT em `controller.py`, planejamento em `motion.py` e `motion_planner.py`, inferência da política em `policy.py` e `pose_io.py`. [`dynamics.py`](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/rebot_policyik_sdk/dynamics.py) usa Pinocchio para compensação de gravidade e controle antecipativo RNEA. |
| [rs_bus.py](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/rebot_policyik_sdk/rs_bus.py) e [rs_tracking.py](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/rebot_policyik_sdk/rs_tracking.py) | Verificações de retorno do SocketCAN, compensação de atrito e ondulação e proteção de fase. `mit_autotune.py` implementa o ajuste em duas etapas. |
| [rebot_policyik/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/rebot_policyik) | `sim_xyz.py`, `sim_pose.py`, `compare.py`, `live_compare.py` e scripts de treinamento e avaliação. |
| [models/rs/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/models/rs) | URDF do RS, malhas do MuJoCo, geometria de colisão e pesos pré-treinados. |
| [docs/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/docs) | Notas de desenvolvimento, avaliações comparativas de pose em `pose-comparison.csv`, [resultados de simulação antes e depois da mudança para Pinocchio](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/pinocchio-comparison.csv) e animações do README. |
| [tests/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/tests) e [tools/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/tools) | Testes de regressão e o gerador de modelos de colisão do RS `build_sdk_collision.py`. |

[Notas de desenvolvimento e resultados](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/development-notes.en.md) · [Fontes e licenciamento dos modelos](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/models/THIRD_PARTY_MODELS.md) · [Referência de compensação de gravidade da Seeed](https://github.com/Seeed-Projects/reBotArm_control_py/blob/131dcf2c252802be54903e3f14c3222e16ce4125/reBotArm_control_py/controllers/gravity_compensation.py)

</details>
