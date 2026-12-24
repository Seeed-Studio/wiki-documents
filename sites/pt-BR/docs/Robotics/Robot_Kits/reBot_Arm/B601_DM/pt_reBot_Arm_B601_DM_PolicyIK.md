---
title: Cinemática inversa do reBot-DM com PolicyIK
description: Compare dois controladores de IK para o reBot Arm B601-DM no MuJoCo, calibre o braço, execute o controle de pose e trajetória com compensação de gravidade e treine e avalie políticas PPO.
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-policyik-cover.png
keywords:
  - reBot Arm
  - B601-DM
  - PolicyIK
  - MuJoCo
  - Cinemática inversa
slug: /rebot_arm_b601_dm_policyik
sku: 100065783, 100095532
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
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-policyik-cover.png" alt="The B601-DM reaches the target along the red path in MuJoCo. The left panel pairs the target coordinates with the six joint angles from PolicyIK." width={2400} height={1200} style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true" />
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-B601-DM-Bundle.html" target="_blank" rel="noopener noreferrer">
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

**[Rebot-PolicyIK](https://github.com/LAN-GER/Rebot-PolicyIK)** oferece cinemática inversa e controle MIT para os braços reBot B601-RS e B601-DM de seis eixos. Ele verifica colisões ao longo de todo o percurso durante o planejamento global com RRT-Connect, splines C2 ou movimento cartesiano em linha reta. À medida que a garra se aproxima do alvo, o controlador incorpora continuamente correções de uma política PPO PolicyIK 6D para ajustar a pose do efetuador final (erro medido `< 1 mm / 1°`). O sistema usa um único URDF para o modelo dinâmico identificado, compensa o torque de cogging e o atrito estático por meio de controle antecipativo e inclui ferramentas para calibração e ajuste automáticos em um único computador. Em conjunto, esses recursos permitem movimentos seguros, precisos e suaves no braço físico.

O repositório inclui pesos pré-treinados para o B601-DM. **Escolha qualquer um dos caminhos de forma independente.** Se você tiver um braço, selecione **Hardware** para começar sem executar uma simulação ou treinar uma política.

<div className={tabStyles.page}>
<PolicyIKTabs defaultValue="simulation" queryString="mode">
<TabItem value="simulation" label="Simulação e treinamento (opcional)">

**Tudo o que você precisa é de um computador.** Configure o Python 3.12 para executar a simulação XYZ, comparar controladores de IK ou ir diretamente para o [treinamento e a avaliação](#treinamento-dm). Somente a simulação de carga útil precisa do ambiente adicional do SDK com Python 3.10.

## Alcance três alvos no MuJoCo

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-xyz.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-xyz.gif" alt="B601-DM reaching three XYZ targets in MuJoCo and returning home, with the tool path in white" width={1000} height={560} style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

O círculo vermelho marca o alvo. A linha branca traça o ponto central da ferramenta (TCP). As coordenadas em tempo real à esquerda estão em **milímetros**. Insira os valores em **metros** no terminal, portanto 480 mm se torna `0.48`.

`sim_xyz` permite que a garra gire livremente. O exemplo 10 de hardware mantém sua orientação atual para a mesma entrada XYZ, o que pode alterar o espaço de trabalho alcançável.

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
<h4>Inicie o modelo DM</h4>
<p className="rebot-step-label">Etapa 2</p>

O repositório usa RS por padrão. Os comandos abaixo selecionam DM com `--config rebotarm_dm.yaml`. Para tornar DM o padrão, altere `hardware_yaml` em [config/rebotarm.yaml](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/config/rebotarm.yaml) conforme mostrado abaixo, salve o arquivo e reinicie o programa.

```yaml
hardware_yaml: rebotarm_dm.yaml
```

```bash
.venv/bin/python -m rebot_policyik.sim_xyz --config rebotarm_dm.yaml
```

Quando o braço DM aparecer no visualizador, o terminal exibirá `Simulation ready` e as coordenadas iniciais do TCP.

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

Envie os mesmos alvos para ambos os controladores. Compare os percursos das garras e verifique como os erros de posição mudam. O lado esquerdo executa IK apenas de posição com Pinocchio. O lado direito usa planejamento RRT-Connect e refinamento PolicyIK. Ambos usam o modelo DM.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-compare.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-compare.gif" alt="Two DM arms reaching identical targets, with TCP error in white for Pinocchio and red for PolicyIK" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

Execute o comando a seguir no diretório raiz do repositório.

```bash
./compare-ik.sh --interactive --config rebotarm_dm.yaml
```

Insira estes alvos um por vez. Aguarde os dois braços concluírem cada movimento e digite `q` para sair. O gráfico mostra o erro do TCP em escala logarítmica. Branco representa Pinocchio e vermelho representa PolicyIK. O erro é reiniciado em relação a cada novo alvo.

```text
0.32 0.30 0.56
0.38 -0.28 0.24
```

| Alvo no referencial da base (m) | Erro final do Pinocchio | Erro final do PolicyIK |
| --- | ---: | ---: |
| `0.32 0.30 0.56` | 0.057 mm | 0.017 mm |
| `0.38 -0.28 0.24` | 0.098 mm | 0.019 mm |

A tabela apresenta os dois movimentos simulados acima. Para reproduzi-los sem uma janela e salvar os resultados, forneça a mesma sequência no modo sem interface gráfica. Escolha um novo nome de arquivo para cada relatório.

```bash
mkdir -p runs
./compare-ik.sh --config rebotarm_dm.yaml --headless --controller hybrid \
  --goal 0.32 0.30 0.56 --goal 0.38 -0.28 0.24 \
  --output runs/dm-ik-comparison.json
```

:::tip Se o Python não conseguir importar o Pinocchio

A comparação é executada no Python 3.12. Se o Pinocchio estiver instalado em outro ambiente compatível com Python 3.12, ative-o e execute estas duas linhas antes de tentar a comparação novamente. Defina `PINOCCHIO_SITE` como o diretório que contém `pinocchio/`. Os binários Python 3.10 do SDK de hardware são incompatíveis.

```bash
export PINOCCHIO_SITE="$(python -c 'import pathlib, pinocchio; print(pathlib.Path(pinocchio.__file__).resolve().parent.parent)')"
test -d "$PINOCCHIO_SITE/pinocchio"
```

:::

## Simule o controle de pose com uma carga útil de 100 g no MuJoCo

Instale o SDK em um ambiente Python 3.10 separado, além do Python 3.12. Este experimento executa a lógica de controle do exemplo 10 no MuJoCo sem se conectar ao braço.

```bash
python3.10 -m venv .venv-hardware
.venv-hardware/bin/python -m pip install -e ./rebot_policyik_sdk
```

A simulação de carga útil usa o URDF identificado incluído no projeto. O SDK e a simulação no MuJoCo compartilham um [modelo dinâmico Pinocchio](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/rebot_policyik_sdk/dynamics.py). Você pode executar esta simulação sem instalar as ferramentas de identificação. Os comandos a seguir informam as versões sem se conectar aos motores.

```bash
.venv/bin/python -m rebot_policyik.train --version
.venv-hardware/bin/python examples/10_policyIK_pose.py --version
```

### Compare dois momentos de refinamento no MuJoCo

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-pose.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-pose.gif" alt="MuJoCo replay of example 10 with the B601-DM keeping the gripper orientation fixed under a simulated 100 g payload" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

Observe a garra durante todo o movimento. O TCP pode seguir uma trajetória curva mesmo quando a garra mantém sua orientação.

Use o modelo calibrado incluído para mover o braço da posição inicial até `0.30 0.30 0.30`, mantendo a orientação inicial. A carga útil de 100 g aplica-se apenas ao braço simulado.

```bash
.venv-hardware/bin/python -m rebot_policyik.sim_pose \
  --config rebotarm_dm.yaml --xyz 0.30 0.30 0.30 --payload-kg 0.1
```

O comando imprime dois registros JSON. A primeira execução adia qualquer refinamento até o fim da trajetória. A segunda permite o refinamento durante a desaceleração (`pose_blend=true`). O GIF mostra a segunda execução. Esses resultados são desta simulação. O desempenho do hardware varia conforme a calibração e a carga útil.

| Refinamento | Tempo de chegada | Erro de posição | Erro de orientação |
| --- | ---: | ---: | ---: |
| Após a trajetória | 3.350 s | 0.944 mm | 0.168° |
| Durante a desaceleração | 3.350 s | 0.944 mm | 0.168° |

Nesta execução DM, ambos os modos alcançaram o alvo diretamente. Tanto `policy_evaluations` quanto `blend_updates` foram `0`. Definir `pose_blend=true` permite correções durante a desaceleração. O controlador usa o erro de rastreamento para decidir se deve intervir.

O projeto também fornece [24 execuções de benchmark](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/pose-comparison.csv) em sua [comparação de controle de pose](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/development-notes.en.md#pose-control-comparison). Filtre por `arm=dm` para ver 12 execuções com 0, 50, 100 e 150 g usando o controlador anterior, PPO em estágios e PPO com mesclagem. Compare `staged_ppo` com `blended_ppo` na mesma carga para isolar o efeito da mesclagem. A tabela acima apresenta uma execução local separada.

## Treinar e avaliar políticas PPO {#dm-training}

Use o ambiente Python 3.12 para treinamento e avaliação locais. Esses comandos não se conectam aos motores. Escolha um novo diretório de saída para cada execução. Estabeleça uma referência com os pesos incluídos e teste a nova política nas mesmas tarefas e com as mesmas tolerâncias.

| Tarefa | Checkpoint para retomada | Pesos do controlador |
| --- | --- | --- |
| Pose 6D (exemplo 10) | `models/dm/b601_dm_pose_ppo.pth` | `models/dm/b601_dm_pose.pt` |
| Posição XYZ | `models/dm/b601_dm_ppo.zip` | `models/dm/b601_dm.pt` |

### Política de pose 6D

Retome o checkpoint DM por 20 atualizações. Compare o número de tarefas bem-sucedidas, o erro médio de posição e o erro médio de orientação em `Before PPO` e `After PPO`.

```bash
.venv/bin/python -m rebot_policyik.train_pose --arm dm \
  --resume models/dm/b601_dm_pose_ppo.pth --updates 20 --out runs/pose-dm-next
```

O diretório de saída contém `pose_ppo.pth` para treinamento adicional, o modelo TorchScript exportado `b601_dm_pose.pt` e as métricas de avaliação antes e depois em `metrics.json`.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-six.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-six.gif" alt="Local evaluation of 1,024 DM pose tasks with white dots meeting both the 1 mm and 1° tolerances" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

Cada ponto representa uma tarefa. O eixo horizontal mostra o erro de posição e o eixo vertical mostra o erro de orientação. Os pontos brancos atendem às tolerâncias de 1 mm e 1°. Com os pesos incluídos, **972 de 1.024** tarefas foram aprovadas na etapa 48. Esta [avaliação local 6D](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/development-notes.en.md#6d-pose-refinement) não inclui a dinâmica completa de contato e não pode prever a taxa de sucesso no hardware.

### Retomar a política XYZ com quatro ambientes paralelos

```bash
.venv/bin/python -m rebot_policyik.train --config rebotarm_dm.yaml \
  --resume models/dm/b601_dm_ppo.zip --parallel --envs 4 --render \
  --steps 16384 --out runs/dm-next
```

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-train.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-train.gif" alt="Four parallel DM simulations with independent targets and TCP position errors" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

Cada painel é um ambiente de amostragem com seu próprio alvo em vermelho. A opção `--render` exibe os quatro em uma única janela. Omita-a em uma máquina sem interface gráfica. Para treinar do zero, omita `--resume` e o caminho do checkpoint. Verifique se `runs/dm-next/policy.zip` existe quando o treinamento terminar.

### Avaliar a nova política e reproduzir um episódio

Primeiro, avalie o arquivo `policy.zip` recém-gerado. Uma tolerância de `0.001` m equivale a 1 mm. Adicione `--details` para obter os erros finais e as colisões por episódio.

```bash
.venv/bin/python -m rebot_policyik.evaluate runs/dm-next/policy.zip \
  --config rebotarm_dm.yaml --episodes 32 --tolerance 0.001
```

Nesta execução local após o treinamento, **32/32** episódios foram aprovados com **0** colisões. Na sua própria execução, verifique `Success`, `Collisions` e `Mean tail error` no terminal.

Volte ao checkpoint XYZ incluído e use a semente `10005` para reproduzir a simulação de quatro segundos do README.

```bash
.venv/bin/python -m rebot_policyik.evaluate models/dm/b601_dm_ppo.zip \
  --config rebotarm_dm.yaml --episodes 1 --seed 10005 --details --render
```

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-eval.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-eval.gif" alt="DM episode with seed 10005 and a logarithmic plot of TCP position error" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

O traçado branco mostra a trajetória do TCP. A curva vermelha representa o erro de posição em escala logarítmica. Valores abaixo de 0,001 mm aparecem na linha inferior, que é o limite mínimo do gráfico.

</TabItem>
<TabItem value="hardware" label="Hardware">

Após instalar o SDK de hardware e substituir o URDF pelo do seu braço, execute o [exemplo 13 para calibrar a ondulação de torque](#ondulação-DM) e, em seguida, o [exemplo 14 para ajustar os ganhos MIT](#ajuste-automático-DM). Após concluir a calibração e o ajuste, execute o [exemplo 9](#gravidade-DM), seguido dos exemplos 10–12.

:::danger Desobstrua a área de trabalho antes de ativar os motores

Siga o [Guia de início rápido do B601-DM](/pt-br/rebot_b601_dm_getting_started/) para montar e conectar o braço, gravar os parâmetros dos motores e definir os pontos zero. Fixe a base, desobstrua as trajetórias de movimento e retorno, mantenha o computador e os cabos fora da área de alcance do braço e mantenha o desligamento de emergência acessível. O modelo não consegue detectar pessoas ou obstáculos não modelados.

As animações simulam os movimentos. Os comandos de calibração e movimento acionam o braço físico. Encerre o programa atual e confirme que os motores estão desativados antes de trocar de exemplo.

:::

## Configurar os ambientes de hardware

Use um host Linux x86-64 com Git e Python 3.10 com `venv`. Conecte o braço pela ponte serial Damiao e feche todas as ferramentas que estiverem usando a porta. Se você já tiver o repositório, comece pelo comando do ambiente virtual. Execute os demais comandos na raiz do repositório.

```bash
git clone https://github.com/LAN-GER/Rebot-PolicyIK.git
cd Rebot-PolicyIK
python3.10 -m venv .venv-hardware
.venv-hardware/bin/python -m pip install -e ./rebot_policyik_sdk
```

A instalação do SDK com `pip` também instala o Pinocchio (o [pacote `pin`](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/rebot_policyik_sdk/pyproject.toml)). O SDK carrega o URDF identificado para o seu braço e usa o Pinocchio para calcular a compensação da gravidade e o controle antecipativo de dinâmica inversa (RNEA) durante o movimento. As ferramentas de identificação são necessárias apenas para gerar o URDF.

## Substituir o URDF para controle dinâmico

Exporte o URDF do seu braço usando [Identificação de parâmetros e controle dinâmico do reBot-DM](/pt-br/rebot_arm_b601_dm_parameter_identification/). Pare o controlador e use seu gerenciador de arquivos e editor de texto.

<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>Encontre o URDF exportado</h4>
<p className="rebot-step-label">Etapa 1</p>

Abra `Parameter-Identification` → `Dynamic-Parameter-Identification` → `reBot-B601_DM_fixend` → `urdf` e localize `reBot-DevArm_identified.urdf`.

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4>Substitua o arquivo antigo</h4>
<p className="rebot-step-label">Etapa 2</p>

Abra `Rebot-PolicyIK/config/dm_calibration/`. Mova o arquivo `.urdf` antigo para a área de trabalho como backup e copie o novo arquivo para a pasta. Mantenha **apenas um URDF** nessa pasta.

```text
config/
├── rebotarm.yaml
├── rebotarm_dm.yaml
└── dm_calibration/
    ├── README.md
    └── reBot-DevArm_identified.urdf
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4>Selecione o modelo DM</h4>
<p className="rebot-step-label">Etapa 3</p>

Abra `config/rebotarm.yaml`, defina `hardware_yaml: rebotarm_dm.yaml` e pressione **Ctrl + S**.

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">
<h4>Defina a pasta de calibração e a porta serial</h4>
<p className="rebot-step-label">Etapa 4</p>

Abra `config/rebotarm_dm.yaml`. Encontre estas duas configurações e deixe as demais entradas inalteradas.

- `calibration_dir: dm_calibration` — Use apenas o nome da pasta. Deixe a configuração `urdf` inalterada.
- `channel: /dev/ttyACM0` — Insira o caminho do dispositivo atribuído à sua ponte serial, como `/dev/ttyACM1`.

Verifique `arm_control_mode: mit` e `rate: 200` e pressione **Ctrl + S**. O SDK se conecta a 921600 baud. Confirme que você tem acesso de leitura e gravação à porta serial antes de iniciar o [exemplo 13](#dm-ripple).

</div>
</section>
</div>

## Exemplo 13 · Calibrar a ondulação de torque {#dm-ripple}

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-ripple.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-ripple.gif" alt="MuJoCo simulation of example 13 with J1 sweeping between −30° and +30°. White and red traces show torque residuals in each direction." width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

Esta simulação acelerada no MuJoCo mostra uma varredura de J1 em ambas as direções. O gráfico apresenta o torque após a subtração da gravidade em função do ângulo da junta. A linha branca mostra a varredura de ida e a vermelha, a de volta. A rotina de calibração ajusta a ondulação periódica usando ambas as passagens.

O exemplo 13 move o braço DM para `[0, -45, -60, 0, 0, 0]` em graus e, em seguida, percorre lentamente cada junta em ambas as direções. Desobstrua toda a amplitude de movimento antes de começar. O programa grava os coeficientes `<torque_ripple>` ajustados no URDF identificado para este braço.

```bash
.venv-hardware/bin/python examples/13_ripple_calibrate.py --config rebotarm_dm.yaml --joints 1 2 3 4 5 6
```

Durante a operação, `RipplePhaseGuard` monitora a fase da compensação. Recalibre ao trocar de braço.

## Exemplo 14 · Ajustar automaticamente os ganhos MIT {#dm-autotune}

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-autotune.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-autotune.gif" alt="MuJoCo simulation of example 14 with J2 repeating the same motion under two MIT gain settings. White and red traces compare joint tracking errors." width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

Esta simulação no MuJoCo ilustra uma comparação durante o ajuste. J2 repete uma varredura de ±12° centrada em −45°. As curvas branca e vermelha mostram o erro de rastreamento para os conjuntos de ganhos A e B, respectivamente. Os valores abaixo do gráfico mostram a raiz do erro quadrático médio (RMS) de cada execução. Os ganhos mostrados são apenas para simulação. O script de ajuste usa o feedback do seu próprio braço para selecionar os ganhos do hardware.

:::warning O ajuste automático move o braço e atualiza a configuração

Desobstrua a área de trabalho e mantenha o dispositivo de corte de energia ao alcance. O programa estima os ganhos iniciais a partir do URDF identificado e, em seguida, move o braço sob controle em malha fechada para ajustar `kp`, `kd` e `friction_scale` de cada junta.

:::

```bash
.venv-hardware/bin/python examples/14_mit_autotune.py --config rebotarm_dm.yaml
```

Após o ajuste, o programa faz uma cópia de segurança do YAML original e salva os resultados. O terminal mostra os caminhos da configuração e de sua cópia de segurança `.bak`. Reinicie o controlador para carregar os novos parâmetros.

## Exemplo 9 · Condução manual com compensação de gravidade {#dm-gravity}

O [exemplo 9](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/examples/9_gravity_compensation.py) inicia uma sessão MIT separada. Ele lê os ângulos `q` dos seis encoders e calcula o torque de antecipação da gravidade `g(q)` a partir do modelo identificado. As atualizações de feedback e gravidade são executadas a 100 Hz. Por padrão, o DM envia comandos MIT a 200 Hz.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-gravity.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-gravity.gif" alt="Six gravity feedforward torques from example 9 evaluated along a simulated joint sequence" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

A animação usa uma sequência simulada de juntas para ilustrar a condução. Cada barra vermelha mostra o sinal e a magnitude do torque de gravidade calculado pelo SDK para aquela pose. A animação não mede a força aplicada por um operador.

:::warning Apoie o braço sem carga antes de começar

A precisão da compensação depende do modelo e da carga útil real. Apoie o braço durante a inicialização e a condução e mantenha distância dos pontos de esmagamento. O exemplo 9 retorna diretamente da pose medida à posição inicial ao longo de uma curva quíntica, com limite de velocidade de 45°/s. Verifique todo o trajeto e supervisione o retorno.

:::

```bash
.venv-hardware/bin/python examples/9_gravity_compensation.py --config rebotarm_dm.yaml
```

Após assumir o controle na pose atual, o controlador faz a transição dos ganhos de manutenção para os ganhos de conformidade em `gravity_compensation` ao longo de 0,5 segundo por padrão. As referências das juntas passam então a acompanhar os ângulos medidos.

| Comando | Ação |
| --- | --- |
| `tau` | Exibe os torques de antecipação da gravidade para J1–J6 em N·m. |
| `hold` | Restaura os ganhos MIT de manutenção de cada junta e mantém a posição atual. |
| `guide` | Retoma a condução manual com conformidade. |
| `q` | Inicia o retorno à posição inicial após o braço parar e o caminho de retorno estar desobstruído. |

Se o feedback permanecer válido e for seguro manter a posição, o controlador mantém a pose atual e informa a falha. Após resolvê-la, use `guide` para retomar a condução ou `q` para tentar novamente o retorno à posição inicial. Feedback persistentemente desatualizado, uma falha no acionamento ou uma condição insegura de manutenção podem acionar uma solicitação de desativação. O braço pode cair.

## Exemplo 10 · Controle de pose e movimento linear {#dm-first-move}

O ponto central da ferramenta (TCP) usa o referencial `end_link`. Insira as coordenadas XYZ em **metros**. A animação mostra o deslocamento em **milímetros**.

:::tip Partindo de uma pose dobrada

Os exemplos 10 e 12 verificam automaticamente a pose de inicialização do DM. Os limites de feedback da posição zero são +2° para J2 e +3° para J3. Ambas as juntas têm um limite de comando de 0° na direção positiva. Quando a leitura de J3 está entre −3° e +3°, o controlador tenta manter J3 em −1° ou em uma posição mais aberta. Deixe espaço para a elevação inicial.

Se o controlador informar espaço livre insuficiente, `gap` é a distância modelada entre os elos e `margin` é o espaço livre necessário. Um `gap` positivo ainda pode ser menor que `margin`. [Inicialização do DM dobrado e diagnóstico de espaço livre](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/development-notes.en.md#dm-folded-startup-and-clearance-diagnostics)

:::

<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>Iniciar o controle de pose</h4>
<p className="rebot-step-label">Etapa 1</p>

Desobstrua a área de trabalho e o caminho de retorno à posição inicial antes de iniciar o exemplo 10. Este comando limita cada junta a 15°/s durante o movimento. O retorno à posição inicial usa um limite separado de 45°/s.

```bash
.venv-hardware/bin/python examples/10_policyIK_pose.py \
  --config rebotarm_dm.yaml --max-joint-speed-deg-s 15 --details
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4>Subir 5 mm ao longo de Z e retornar à posição inicial</h4>
<p className="rebot-step-label">Etapa 2</p>

Digite `end_state` para ler a pose atual. Depois de confirmar que há espaço livre acima e que o destino é alcançável, mantenha X e Y inalterados e adicione `0.005` ao Z medido. Por exemplo, se as três primeiras leituras forem `0.300 0.300 0.300`, digite `lin 0.300 0.300 0.305`. Calcule o destino a partir das suas próprias leituras.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-lin.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-lin.gif" alt="Slow-motion MuJoCo replay of a linear lift in hardware example 10, with a white trace of the simulated vertical TCP displacement" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

A animação no MuJoCo mostra o movimento `lin`. A linha vermelha marca a elevação solicitada de 5 mm e o traçado branco mostra o deslocamento vertical do TCP.

Depois que o controlador confirmar a chegada com `已到位，保持位置 / Holding`, digite `end_state` novamente para verificar a alteração em Z e a orientação da garra. Desobstrua o caminho de retorno, digite `q` e aguarde `Homed and disabled`.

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

Se o console exibir `Holding torque`, os motores ainda estarão aplicando torque. Mantenha as pessoas afastadas e tente novamente com `q` quando o caminho estiver desobstruído. Para evitar uma queda, use `disable` somente quando o braço estiver apoiado com segurança e a mensagem de recuperação oferecer explicitamente essa opção.

:::

O destino de estacionamento do DM é `home_deg: [0, -1, -1, 0, 0, 0]`, com tolerância de estabilização de ±5° por junta. Se um destino for rejeitado ou exceder o tempo limite, leia a mensagem do terminal e confirme que o braço está mantendo a posição antes de inserir um destino alcançável.

### Limites de velocidade, refinamento e diagnóstico

Por padrão, o exemplo 10 permite 60 segundos por destino. Os limites de velocidade por junta são 40°/s no trajeto, 5°/s durante o refinamento e 45°/s no retorno à posição inicial. A até 6 mm do destino, o controlador usa a velocidade e o erro de rastreamento persistente para decidir se incorpora correções PPO 6D à desaceleração. Ele ignora o refinamento se o braço alcançar o destino diretamente.

| Opção de inicialização | Efeito |
| --- | --- |
| Padrão | Informa que o braço está mantendo a posição. Digite `end_state` para obter a pose medida. |
| `--max-joint-speed-deg-s` | Define o limite de velocidade da trajetória em graus por segundo, com `0 < v ≤ 90`. O refinamento usa o menor valor entre esse limite e 5°/s. |
| `--timeout` | Define um tempo limite em segundos para cada alvo. |
| `--details` | Mostra o tempo decorrido, ambos os erros, as avaliações de PPO e as atualizações combinadas em uma linha. |
| `--verbose` | Inspeciona o perfil, o erro de rastreamento de cada junta e as alterações de velocidade e torque durante a transição. |
| `--no-pose-blend` | Adia o refinamento até o fim da trajetória, mantendo a política PPO 6D. |

O controlador usa leituras dos encoders e cinemática direta para estimar os erros mostrados por `--details`. Uma contagem de PPO igual a zero na chegada significa que o movimento atingiu a tolerância diretamente.

<details>
<summary>Movimento opcional com orientação livre da garra</summary>

Se a tarefa restringir apenas a posição do TCP, saia do exemplo 10 e aguarde o retorno à posição inicial e a desativação dos motores antes de iniciar o [exemplo apenas de posição](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/examples/policyik_xyz.py). Ele ativa o braço físico. Insira um alvo XYZ por vez no referencial da base e use `q` para retornar à posição inicial e sair.

```bash
.venv-hardware/bin/python examples/policyik_xyz.py --config rebotarm_dm.yaml --details
```

</details>

## Exemplo 11 · Varredura ao longo de X e Z {#dm-sweep}

O controlador primeiro move a garra até o centro e depois segue uma spline C2 com posição, velocidade e aceleração contínuas das juntas. A animação do MuJoCo mostra a trajetória de referência em velocidade aumentada.

:::warning A trajetória completa é executada automaticamente

Os exemplos 11 e 12 ativam os motores. Mantenha pessoas e obstáculos afastados de toda a trajetória de varredura e retorno. Reavalie o espaço livre sempre que alterar o centro, a amplitude, os eixos ou a velocidade.

:::

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-sweep.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-sweep.gif" alt="Example 11 reference path with one X sweep and one Z sweep around the DM center point" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

O anel vermelho marca o centro em `0.3 0 0.5` m. X percorre cerca de 100 mm para cada lado de 300 mm; em seguida, Z se move acima e abaixo de 500 mm.

Este comando executa uma varredura em cada um dos eixos X e Z. A opção `--log-csv` registra os dados de referência e medidos das juntas a 100 Hz. Outras opções de `--axes` incluem `y`, `roll`, `pitch` e `yaw`.

```bash
.venv-hardware/bin/python examples/11_tcp_6axis_sweep.py --config rebotarm_dm.yaml \
  --max-joint-speed-deg-s 15 --axes x z --repeats-per-axis 1 \
  --log-csv runs/dm-sweep.csv
```

O braço retorna automaticamente à posição inicial após a varredura. Aguarde o retorno terminar e confirme que os motores estão desativados antes de iniciar o próximo exemplo.

## Exemplo 12 · Alterar a orientação em torno de um TCP fixo {#dm-pivot}

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-pivot.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-pivot.gif" alt="Example 12 cone, pitch, yaw and roll splines rotating the gripper around a fixed TCP" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

O modo padrão `pivot` mantém o TCP em `0.3 0 0.3` m enquanto o punho segue trajetórias de cone, arfagem, guinada e rolagem. Observe o ponto branco dentro do anel vermelho e a leitura XYZ. O punho e o cotovelo ainda precisam de espaço livre, mesmo quando o ponto da ferramenta permanece fixo.

A trajetória completa é executada automaticamente. Desobstrua a área de varredura do punho e do cotovelo e a trajetória de retorno à posição inicial antes de começar. O limite padrão de velocidade da trajetória é 45°/s. Use `--max-joint-speed-deg-s` para alterá-lo.

```bash
.venv-hardware/bin/python examples/12_tcp_point_orbit.py --config rebotarm_dm.yaml
```

Com `--mode circle`, o TCP traça círculos nos planos YZ e XY. A opção `--mode both` executa as sequências de pivô e círculo nessa ordem. O braço retorna automaticamente à posição inicial ao terminar. Verifique o estado dos motores antes de sair da área de trabalho.

## Controle MIT do DM e movimento em baixa velocidade

A ponte serial DM envia comandos MIT a **200 Hz**, com uma atualização de feedback da trajetória a **100 Hz** para cada dois envios. O SDK calcula os torques de gravidade e de dinâmica inversa a partir do URDF identificado e aplica compensação antecipativa de atrito, ondulação de torque e velocidade conforme a fase do movimento. Se `kd` exceder o limite de 5,0 do protocolo Damiao, o host fornece o amortecimento adicional.

| Campo em `config/rebotarm_dm.yaml` | Finalidade |
| --- | --- |
| `joints[].kp`, `joints[].kd` | Ganhos de posição e amortecimento por junta para manutenção da posição e rastreamento. |
| `friction_scale` | Ajusta a escala da compensação antecipativa de atrito durante movimentos lentos e inversões. |
| `home_deg`, `home_tolerance_deg` | Define os ângulos de estacionamento e a tolerância de estabilização de cada junta em graus. |
| `ripple_scale` | Ajusta a escala da compensação calibrada de ondulação de torque. |
| `gravity_compensation` | Configura os ganhos de complacência, o tempo de transição e a escala de torque para o exemplo 9. |

Para as medições que fundamentam essas configurações, consulte as [notas de otimização de hardware](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/development-notes.en.md#technical-roadmap-and-hardware-optimization).

</TabItem>
</PolicyIKTabs>
</div>

<details>
<summary>Estrutura e recursos do projeto</summary>

Este guia segue as seções DM do [README do Rebot-PolicyIK](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/README.en.md) para treinamento e simulação **0.1.0** e SDK de hardware **0.6.0**. O referencial da ferramenta DM é `end_link`. A política 6D corrige tanto a posição quanto a orientação. A política XYZ rastreia apenas a posição. Cada uma tem seus próprios pesos.

| Caminho | Componentes DM |
| --- | --- |
| [config/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/config) | Seletor de modelo `rebotarm.yaml`, configurações DM em `rebotarm_dm.yaml` e o URDF identificado em `dm_calibration/`. |
| [examples/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/examples) | Exemplos 9–14 e controle XYZ com orientação livre em `policyik_xyz.py`. |
| [rebot_policyik_sdk/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/rebot_policyik_sdk) | Agendamento MIT em `controller.py`, planejamento em `motion.py` e `motion_planner.py`, inferência da política em `policy.py` e `pose_io.py`. [`dynamics.py`](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/rebot_policyik_sdk/dynamics.py) usa Pinocchio para compensação de gravidade e controle antecipativo RNEA. |
| [rs_bus.py](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/rebot_policyik_sdk/rs_bus.py) e [rs_tracking.py](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/rebot_policyik_sdk/rs_tracking.py) | Verificações de feedback serial DM, compensação de ondulação de torque e proteção de fase. `mit_autotune.py` implementa o ajuste em duas etapas. |
| [rebot_policyik/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/rebot_policyik) | `sim_xyz.py`, `sim_pose.py`, `compare.py`, `live_compare.py` e scripts de treinamento e avaliação. |
| [models/dm/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/models/dm) | URDF DM, malhas MuJoCo, geometria de colisão e pesos pré-treinados. |
| [docs/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/docs) | Notas de desenvolvimento, testes comparativos de pose em `pose-comparison.csv`, [resultados de simulação antes e depois da mudança para Pinocchio](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/pinocchio-comparison.csv) e animações do README. |
| [tests/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/tests) e [tools/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/tools) | Testes de regressão e o construtor de modelos de simulação e colisão DM `build_dm_model.py`. |

[Notas de desenvolvimento e resultados](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/development-notes.en.md) · [Fontes e licenciamento dos modelos](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/models/THIRD_PARTY_MODELS.md) · [Referência de compensação de gravidade da Seeed](https://github.com/Seeed-Projects/reBotArm_control_py/blob/131dcf2c252802be54903e3f14c3222e16ce4125/reBotArm_control_py/controllers/gravity_compensation.py)

</details>
