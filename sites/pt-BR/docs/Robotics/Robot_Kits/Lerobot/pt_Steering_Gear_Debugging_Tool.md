---
description: "Use a ferramenta de depuração de servos Seeed SO-101 para detectar servos, alterar seus IDs, definir posições neutras e ler o status."
title: "Ferramenta de depuração de servos Seeed SO-101"
keywords: ["Seeed SO-101","depuração de servos lerobot SO-101","Lerobot","SO-ARM","Robótica","Servo","Calibração"]
image: https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp
slug: /lerobot_steering_gear_debugging_tool
last_update:
  date: 6/29/2026
  author: ZhangJiaQuan
url: https://wiki.seeedstudio.com/pt-br/lerobot_steering_gear_debugging_tool/
createdAt: '2026-06-29'
updatedAt: '2026-11-24'
---

import '/src/css/rebot-wiki-style.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Ferramenta de depuração de servos Seeed SO-101

<div align="center">
  <img
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp"
    width={800}
    height={600}
    style={{height: 'auto'}}
    alt="SO-ARM100 and SO-ARM101 robotic arm kits"
  />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/SO-101-Assembled-Kit-Pro-p-6691.html" target="_blank" rel="noopener noreferrer">
    <span>Adquira o kit SO-ARM101</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

<p align="center"><strong>Plataformas compatíveis</strong> · Windows / Ubuntu / macOS</p>

## Introdução

A ferramenta de depuração de servos (Seeed_RoboController) é uma ferramenta gráfica de depuração para braços robóticos SO-ARM no LeRobot. Com ela, você pode detectar rapidamente o status dos servos, recalibrar seus IDs, gravar valores neutros, controlar servos individualmente e gerenciar arquivos de calibração dos braços robóticos, facilitando a montagem, a depuração e a manutenção dos braços líder e seguidor.

## 1. Instalação

<div className="rebot-step-flow">

<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">

<h4>Clone o repositório</h4>

<p className="rebot-step-label">Etapa 1</p>

```bash
git clone https://github.com/Seeed-Projects/Seeed_RoboController.git
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">

<h4>Instale as dependências</h4>

<p className="rebot-step-label">Etapa 2</p>

Instale as dependências no ambiente virtual LeRobot existente. Para uma instalação independente, crie um novo ambiente virtual para evitar afetar o Python do sistema.

```bash
pip install -r requirements.txt
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">

<h4>Verifique o ambiente</h4>

<p className="rebot-step-label">Etapa 3</p>

```bash
python setup.py
```

Se retornar [OK] Verificação do ambiente aprovada, o projeto estará pronto para execução.

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">

<h4>Inicie a ferramenta</h4>

<p className="rebot-step-label">Etapa 4</p>

<Tabs defaultValue="interactive">
<TabItem value="interactive" label="Seleção interativa de portas">

Selecione as portas seriais na interface após a inicialização.

```bash
python -m src.gui.factory_calibration_tool
```

</TabItem>
<TabItem value="manual" label="Especificar portas manualmente">

Se as portas estiverem ocupadas, você poderá especificá-las manualmente. O comando abaixo usa exemplos de caminhos de dispositivos Linux.

```bash
python -m src.gui.factory_calibration_tool --port1 /dev/ttyUSB0 --port2 /dev/ttyUSB1
```

</TabItem>
</Tabs>

</div>
</section>

</div>

## 2. Primeiros passos (aplicável aos braços líder e seguidor)

Comece verificando a detecção dos servos. Prossiga para as duas etapas seguintes somente se ainda suspeitar de IDs de servo duplicados após verificar a fiação e a porta serial.

<div className="rebot-step-flow">

<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">

### Verifique se os servos estão funcionando normalmente {#1-check-whether-the-servos-are-normal}

<p className="rebot-step-label">Etapa 1</p>

Selecione a porta no seletor de portas seriais. A verificação de detecção é aprovada se a ferramenta reconhecer os servos de 1 a 6.

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/debug_tool.webp" />
</div>

Se um servo não aparecer, verifique sua fiação e feche e reabra a ferramenta. Se ele ainda não aparecer, verifique se há IDs de servo duplicados. Por exemplo, executar o comando de calibração de servos por engano pode alterar os IDs dos servos.

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/02.png" />
</div>

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">

### Remova os chicotes de fios dos servos {#2-remove-the-servo-wire-harnesses}

<p className="rebot-step-label">Etapa 2</p>

Primeiro, remova o chicote de fios que conecta o servo 6 ao servo 5.

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/03.webp" />
</div>

Em seguida, remova o chicote de fios que conecta o servo 5 ao servo 4.

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/04.webp" />
</div>

Remova o chicote de fios que conecta o servo 4 ao servo 3.

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/05.webp" />
</div>

Remova o chicote de fios que conecta o servo 3 ao servo 2.

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/06.webp" />
</div>

Remova o chicote de fios que conecta o servo 2 ao servo 1.

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/07.webp" />
</div>

Remova o chicote de fios que conecta o servo 1 à placa de controle.

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/08.webp" />
</div>

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">

### Recalibre os IDs dos servos {#3-recalibrate-servo-ids}

<p className="rebot-step-label">Etapa 3</p>

:::caution Grave os IDs dos servos um de cada vez
Conecte apenas um servo ao barramento serial ao gravar seu ID. Por exemplo, alterar o ID 4 para 6 altera todos os servos com ID 4 nesse barramento.
:::

Conecte o servo 6 diretamente à placa de acionamento, conforme mostrado. Use o mesmo método para os outros servos sem desmontar o braço.

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/09.webp" />
</div>

Se o servo conectado for o servo 6, mas a ferramenta mostrar apenas o ID 4, altere o ID desse servo de volta para 6.

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/10.png" />
</div>

Selecione o ID 4 na interface e altere-o para 6. Verifique e corrija os demais servos um de cada vez.

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/11.png" />
</div>

Reconecte os chicotes dos servos um de cada vez após corrigir os IDs.

</div>
</section>

</div>

### Grave o valor neutro no servo {#4-write-the-neutral-value-to-the-servo}

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/12.jpg" />
</div>

1. Clique em **Serial Port Neutral Test** e compare a posição do braço com a imagem acima. Se forem aproximadamente iguais, o valor neutro está correto.
2. Se não forem iguais, mova o braço para a posição neutra e clique em **Serial Port Neutral Calibration** para salvar a posição atual como o valor neutro do servo.
3. Apoie o braço antes de clicar em **Serial Port Disable Motors**. Os servos perderão o torque de retenção.

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/13.png" />
</div>

### Controle individual de servo {#5-single-servo-control}

Por padrão, a interface mostra cada servo em sua posição neutra.

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/14.png" />
</div>

#### Ajuste a posição de um servo

1. Ative o torque do servo selecionado ou use o controle que ativa o torque de todos os servos.
2. Mova lentamente o controle deslizante do servo selecionado e observe o movimento da articulação correspondente.

:::caution Observe os limites mecânicos
A estrutura do braço limita o movimento das articulações. Mova o controle deslizante lentamente e evite defini-lo como 0 ou como seu valor máximo. Apoie o braço antes de desativar o torque.
:::

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/21.png" />
</div>

Você também pode calibrar a posição neutra de um servo individual ou apagar suas posições neutra, mínima e máxima armazenadas.

#### Campos de status do servo

<div className="wiki-responsive-table" role="group" aria-label="Field, Meaning" tabIndex={0}>

| Campo | Significado |
| --- | --- |
| `Pos` | Posição |
| `V` | Tensão |
| `T` | Temperatura |
| `Spd` | Velocidade |
| `Load` | Torque |
| `Cur` | Corrente |
| `Mov` | Status de movimento |
| `Model` | Modelo e permissões |
| `Status` | Normal, sobrecorrente ou sobrecarga |

</div>

### Ferramentas avançadas {#6-advanced-tools}

<div className="wiki-responsive-table" role="group" aria-label="Tool, Purpose" tabIndex={0}>

| Ferramenta | Finalidade |
| --- | --- |
| Leitura/gravação de registrador | Ler ou gravar dados em um endereço de registrador especificado. |
| Alterar taxa de transmissão | Ajustar a taxa de comunicação serial do servo. |
| Restaurar configurações de fábrica | Redefinir o servo para as configurações de fábrica. |

</div>

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/debug_tool/16.png" />
</div>
