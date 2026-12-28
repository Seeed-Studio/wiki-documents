---
title: reBot-RS Pingue-pongue
sidebar_label: reBot-RS Pingue-pongue
description: Execute o equilíbrio, o quique e a devolução de bolas altas no reBot Arm B601-RS com simulação no MuJoCo, treinamento opcional no Isaac Lab e hardware real.
slug: /rebot_arm_b601_rs_ping_pong
image: https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/banner.png
keywords:
  - reBot Arm B601-RS
  - pingue-pongue
  - RealSense D435i
  - MuJoCo
  - Isaac Lab
  - PPO
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import '/src/css/rebot-wiki-style.css';

<div className="text--center">
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/banner.png" width={800} alt="reBot Arm B601-RS ping-pong project" />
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

Execute o equilíbrio, o quique e a devolução de bolas altas no MuJoCo e no reBot Arm B601-RS. O robô real usa uma raquete impressa em 3D e uma Intel RealSense D435i.

:::tip Guia para agentes de programação

Clone o projeto localmente, abra a pasta em um agente de programação como Codex, Claude Code ou Cursor e peça ajuda para reproduzir o projeto seguindo o [`AGENTS.md`](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/AGENTS.md).

```bash
git clone https://github.com/Yakamoz-27/rebot-b601-pingpong.git
```

:::

<GitHubStarButton owner="Yakamoz-27" repo="rebot-b601-pingpong" fallbackCount={14} />

## Demonstrações

### Simulação no navegador

Clique no círculo acima da raquete para soltar uma bola. Clique novamente para substituí-la ou arraste a cena para girar a visualização.

<div className="video-container" style={{height: 'clamp(380px, 64vh, 580px)', paddingBottom: 0}}>
  <iframe
    src="https://welt-liu.github.io/rebot-b601-pingpong/?lang=en"
    title="Interactive reBot-RS ball-bouncing simulation"
    loading="lazy"
    allowFullScreen
  />
</div>

<div className="text--center margin-bottom--md">
  <a className="rebot-simulation-launch" href="https://welt-liu.github.io/rebot-b601-pingpong/?lang=en" target="_blank" rel="noopener noreferrer">Abrir a simulação em uma nova aba <span aria-hidden="true">↗</span></a>
</div>

<Tabs defaultValue="balance">

<TabItem value="balance" label="Equilíbrio da bola">

<p className="text--center">
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/balance_real.png" width={760} loading="lazy" alt="Real-robot ball-balancing logs showing ball displacement and paddle tilt over time" />
</p>

Coloque a bola em qualquer ponto da raquete ou solte-a de 10 a 30 cm acima dela. O braço inclina a raquete para fazer a bola rolar de volta ao centro. [Guia de equilíbrio da bola](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/demo1_ball_balance.md)

</TabItem>

<TabItem value="bounce" label="Quique da bola">

<p className="text--center">
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/demo_bounce_mujoco.gif" width={760} loading="lazy" alt="The robot repeatedly bounces a ping-pong ball in MuJoCo" />
</p>

O braço faz a bola quicar até cerca de 20 cm acima da raquete. Comece com a bola sobre a raquete ou solte-a de 10 a 45 cm acima dela. [Guia de quique da bola e retreinamento](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/demo2_ball_bounce.md)

</TabItem>

<TabItem value="rally" label="Devolução de bolas altas (em desenvolvimento)">

<p className="text--center">
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/demo_return_mujoco.gif" width={760} loading="lazy" alt="The robot returns a lob in MuJoCo at half speed" />
</p>

Lance a bola em uma trajetória alta a uma distância de 1,0 a 1,4 m diretamente à frente do braço. O braço se move para cima para devolvê-la. Treine a política de devolução usando a calibração da câmera da sua configuração. [Guia de devolução de bolas altas](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/demo3_table_tennis.md)

</TabItem>

</Tabs>

## Pré-requisitos

| Uso | Requisitos |
| --- | --- |
| Simulação no MuJoCo | Linux e Python 3.10 ou 3.11. Uma GPU dedicada é opcional. |
| Treinamento no Isaac Lab | GPU NVIDIA RTX, Isaac Sim 6.2 e Isaac Lab 3.0 |
| Execução no robô real | O ambiente Python do MuJoCo, reBot Arm B601-RS, adaptador USB-CAN, raquete impressa e D435i |

| Equipamento | Especificação | Uso | Observações |
| --- | --- | --- | --- |
| Braço robótico | reBot Arm B601-RS | Remova as pontas originais da garra e instale a raquete de pingue-pongue. | |
| Câmera principal | Intel RealSense D435i, infravermelho estéreo com obturador global a 90 fps | Rastreia a bola. A calibração usa sua imagem colorida. | |
| Câmera superior | Câmera USB. A configuração de referência usa uma câmera de 5 MP e 30 fps. | Registra a raquete durante a calibração e a configuração do rastreamento da bola. | Configuração alternativa<br />[Câmera USB 720p](https://www.seeedstudio.com/Camera-Module-OV9732-1MP-100-USB2-0-USB2-0-L38-W38-H16-05mm-p-6982.html) + [Suporte de câmera em terceira pessoa](https://www.seeedstudio.com/Robot-Arm-Camera-Mount-for-LeRobot-SO-10-reBot-B601-p-7003.html)<span style={{display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem'}}><img src="https://media-cdn.seeedstudio.com/cdn-cgi/image/format%3Dauto%2Cwidth%3D828%2Cquality%3D75/media/catalog/product/1/0/100079619-gallery_img_1_1.png" width={96} height={72} loading="lazy" alt="Seeed Studio 720p USB camera" /><img src="https://media-cdn.seeedstudio.com/cdn-cgi/image/format%3Dauto%2Cwidth%3D828%2Cquality%3D75/media/catalog/product/t/h/third_person_camera_mount.png" width={96} height={72} loading="lazy" alt="Seeed Studio third-person camera mount" /></span> |
| Câmera no punho (opcional) | Câmera USB de 720p e 30 fps | Instale ao lado da raquete para equilibrar a bola. | |
| Bola de pingue-pongue | Laranja | Demonstrações e calibração extrínseca da câmera. | |
| Iluminação | Iluminação LED branca, com lâmpada halógena ou luz do dia para iluminação infravermelha | Mantenha as lâmpadas fora do campo de visão da câmera. | |
| Tabuleiro de calibração (conforme necessário) | [Tabuleiro ChArUco A4](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/calibration/charuco_A4.pdf) | Imprima em papel na escala de 100% para calibrar os parâmetros intrínsecos da câmera superior. | |

### Arquivos de impressão

Imprima a raquete inteiriça de Ø150 mm com a face voltada para baixo em PLA branco. Instale-a entre as duas bases TCP da garra. [Configurações de impressão e instruções de montagem](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/README.md)

<figure className="text--center">
  <a href="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/hardware/out/paddle_preview.png">
    <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/hardware/out/paddle_preview.png" width={800} loading="lazy" alt="Paddle assembly and cross-sections showing the two stock TCP bases and four sets of fasteners" />
  </a>
  <figcaption>O cinza indica as bases TCP originais. O vermelho indica os elementos de fixação.</figcaption>
</figure>

<Tabs defaultValue="balance">

<TabItem value="balance" label="Equilíbrio da bola">

| Prévia | Arquivo de impressão | Uso |
| --- | --- | --- |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/paddle_tcp.png" width={168} loading="lazy" alt="One-piece paddle with ribs and mounting block" /> | [STL da raquete](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_tcp.stl) · [3MF para Bambu Lab A1](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_tcp_A1_PLA.3mf) | **Obrigatório.** Mantenha a face da raquete branca.<br /><mark><strong>A montagem padrão usa quatro parafusos M2.5 × 12 de cabeça cilíndrica com sextavado interno, com porcas e arruelas lisas correspondentes.</strong></mark><br />Se usar parafusos autorroscantes, ajuste os furos-guia aos parafusos e verifique a resistência da união em uma impressão de teste. |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/soft_gripper_base_DM.png" width={168} loading="lazy" alt="TCP base with triangular reinforcement" /> | [STL da base TCP](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/soft_gripper_base_DM.stl) | **Obrigatório.** Imprima duas por braço. Recomenda-se PETG. |

</TabItem>

<TabItem value="bounce" label="Quique da bola">

| Prévia | Arquivo de impressão | Uso |
| --- | --- | --- |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/paddle_tcp.png" width={168} loading="lazy" alt="One-piece paddle with ribs and mounting block" /> | [STL da raquete](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_tcp.stl) · [3MF para Bambu Lab A1](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_tcp_A1_PLA.3mf) | **Obrigatório.**<br /><mark><strong>A montagem padrão usa quatro parafusos M2.5 × 12 de cabeça cilíndrica com sextavado interno, com porcas e arruelas lisas correspondentes.</strong></mark><br />Se usar parafusos autorroscantes, ajuste os furos-guia aos parafusos e verifique a resistência da união em uma impressão de teste. |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/soft_gripper_base_DM.png" width={168} loading="lazy" alt="TCP base with triangular reinforcement" /> | [STL da base TCP](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/soft_gripper_base_DM.stl) | **Obrigatório.** Imprima duas por braço. Recomenda-se PETG. |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/face_sheet_D149_T0.8.png" width={168} loading="lazy" alt="Black circular paddle face sheet, 149 mm in diameter" /> | [STL da cobertura da raquete](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/face_sheet_D149_T0.8.stl) | **Recomendado.** Imprima em PLA preto fosco com 0,8 mm de espessura para melhorar o contraste com a bola. |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/ball_probe_tcp.png" width={168} loading="lazy" alt="Calibration probe with a ball cup" /> | [STL da sonda de calibração](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/ball_probe_tcp.stl) | **Opcional.** Sustenta a bola de calibração. Você também pode prender a bola ao centro da raquete com fita adesiva. |

</TabItem>

<TabItem value="rally" label="Devolução de bola alta (em desenvolvimento)">

| Prévia | Arquivo de impressão | Uso |
| --- | --- | --- |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/paddle_tcp.png" width={168} loading="lazy" alt="One-piece paddle with ribs and mounting block" /> | [STL da raquete](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_tcp.stl) · [3MF para Bambu Lab A1](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_tcp_A1_PLA.3mf) | **Obrigatório.**<br /><mark><strong>A montagem padrão usa quatro parafusos M2.5 × 12 de cabeça cilíndrica com sextavado interno, com porcas e arruelas lisas correspondentes.</strong></mark><br />Se usar parafusos autorroscantes, ajuste os furos-guia aos parafusos e verifique a resistência da união em uma impressão de teste. |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/soft_gripper_base_DM.png" width={168} loading="lazy" alt="TCP base with triangular reinforcement" /> | [STL da base TCP](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/soft_gripper_base_DM.stl) | **Obrigatório.** Imprima duas por braço. Recomenda-se PETG. |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/face_sheet_D149_T0.8.png" width={168} loading="lazy" alt="Black circular paddle face sheet, 149 mm in diameter" /> | [STL da lâmina da face](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/face_sheet_D149_T0.8.stl) | **Recomendado.** Imprima em PLA preto fosco com 0,8 mm de espessura para melhorar o contraste com a bola. |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/ball_probe_tcp.png" width={168} loading="lazy" alt="Calibration probe with a ball cup" /> | [STL da sonda de calibração](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/ball_probe_tcp.stl) | **Opcional.** Sustenta a bola de calibração. Você também pode prender a bola ao centro da raquete com fita adesiva. |

</TabItem>

</Tabs>

<details className="rebot-demo-details">
<summary>Impressão de teste e modelo alternativo</summary>

| Prévia | Arquivo de impressão | Uso |
| --- | --- | --- |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/fit_sample.png" width={168} loading="lazy" alt="Sample of the paddle mounting block" /> | [STL da amostra para teste de encaixe](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/fit_sample.stl) | Verifique o encaixe entre a raquete e as duas bases TCP antes de imprimir a raquete inteira. |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/paddle_fwd.png" width={168} loading="lazy" alt="Alternative paddle with a forward-facing playing surface" /> | [STL da raquete com face voltada para a frente](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_fwd.stl) | Modelo alternativo para golpes retos. |

</details>

## 1. Teste as demonstrações no MuJoCo

:::tip Versões testadas das dependências
Se as dependências mais recentes falharem, clone seus históricos completos e faça checkout dos commits testados. Use `131dcf2` para `reBotArm_control_py` e `f1b95a6` para `ReBot_Arm_DigitalTwin_RS`.
:::

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h3>Configure o ambiente Python</h3>

Use Python 3.10 ou 3.11 para o ambiente virtual.

```bash
git clone https://github.com/Yakamoz-27/rebot-b601-pingpong.git
cd rebot-b601-pingpong
mkdir -p external
git clone --depth 1 https://github.com/Seeed-Projects/reBotArm_control_py.git external/reBotArm_control_py
git clone --depth 1 https://github.com/Yang-Ci/ReBot_Arm_DigitalTwin_RS.git external/ReBot_Arm_DigitalTwin_RS
python3 -m venv .venv
source .venv/bin/activate
pip install numpy pyyaml mujoco opencv-python
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h3>Execute uma demonstração</h3>

<Tabs defaultValue="balance">

<TabItem value="balance" label="Equilíbrio da bola">

O primeiro comando posiciona a bola aleatoriamente. O segundo a solta de uma altura de 20 cm. O terminal informa se a bola se estabilizou em cada episódio.

```bash
python real/balance_ball.py --backend mujoco --yes --episodes 3
python real/balance_ball.py --backend mujoco --yes --episodes 3 --sim-drop-height 0.2
```

</TabItem>

<TabItem value="bounce" label="Quique da bola">

Por padrão, a simulação executa cinco bolas por até 30 s cada. O terminal informa a duração, o número de rebatidas e a altura máxima de cada bola.

```bash
python real/deploy_bounce.py --backend mujoco --policy deploy/policies/bounce_v10_it7996.npz --yes
```

</TabItem>

<TabItem value="rally" label="Devolução de bola alta (em desenvolvimento)">

Os parâmetros extrínsecos de exemplo simulam o campo de visão da D435i. O comando de cópia preserva um arquivo de calibração existente. `skipped (path outside the hit zone)` significa que a trajetória projetada não passa pela zona de rebatida.

```bash
mkdir -p logs/calib
cp -n config/calib_example/cams_to_base.json logs/calib/
python real/deploy_return.py --backend mujoco --policy deploy/policies/return_lob_v4_explore_it4500.npz --yes
```

:::caution Exemplo de calibração de câmera
Se você copiou o exemplo, exclua essa cópia de `logs/calib/cams_to_base.json` antes de calibrar as câmeras reais. Use parâmetros extrínsecos medidos para a configuração real.
:::

Para gravar a simulação, instale `imageio` e `imageio-ffmpeg` e adicione `--video logs/return.mp4`.

</TabItem>

</Tabs>

Adicione `--viewer` a qualquer comando de simulação para abrir o MuJoCo. Os registros de execução são salvos em `logs/`.

  </div>
</section>

</div>

## 2. Configure o robô e as câmeras

:::warning Segurança do robô real
As velocidades das juntas podem chegar a 6 rad/s durante o quique e a devolução de bola alta. Antes de cada movimento, desobstrua toda a área de movimento do braço, fixe o braço, trave a garra e confirme que a parada de emergência física está ao alcance. Comece com todas as juntas a no máximo 0,15 rad da posição zero dobrada. Mantenha J7 travada com a raquete instalada. Execute o braço em um terminal em primeiro plano, onde você possa pressionar **Ctrl+C** e confirmar cada movimento quando solicitado. Mantenha os limites das juntas, as zonas de movimento e o watchdog ativados. Mantenha as sessões de quique curtas e monitore a temperatura de J3.
:::

### Organize a cena

Use o centro da base do braço como origem. A direção frontal aponta para o jogador. Meça as alturas a partir do tampo da mesa.

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/scene-layout-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/scene-layout-en.png" width="100%" loading="lazy" alt="3D, top and right-side views. The D435i left infrared lens sits 530 mm forward, 770 mm right and 510 mm high. The reference overhead lens sits 540 mm forward, 40 mm right and 1280 mm high." />
</a>

**Câmera superior alternativa.** A configuração de referência posiciona a lente de 5 MP a **1280 mm** acima da mesa. Para a câmera USB de 720p, use a [placa de montagem superior a **592 mm**](https://files.seeedstudio.com/Bazaar/product_pdf/100006505.pdf#page=3). A altura da lente depende de como você fixa a câmera.

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/top-camera-height-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/top-camera-height-en.png" width="100%" loading="lazy" alt="Both setups share the same tabletop. The upper plate of the third-person camera mount is 688 mm below the reference lens." />
</a>

**A placa de 592 mm fica dentro da faixa de altura do quique.** Mantenha a câmera e o suporte fora do caminho do braço, da raquete e da bola. Incline a câmera para baixo a partir da lateral para visualizar a raquete e todos os pontos de calibração. Recalibre os parâmetros intrínsecos e extrínsecos após trocar de câmera.

<details>
<summary>Coordenadas de referência, trajetória da bola alta e profundidade estéreo</summary>

<p className="text--center">
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/scene_layout.png" width={800} loading="lazy" alt="Positions of the robot arm, D435i, overhead camera, and operator" />
</p>

| Objeto | Posição no referencial da base do robô (m) | Orientação |
| --- | --- | --- |
| Centro da raquete (equilíbrio e quique) | (0.44, 0.00, 0.36) | Horizontal, face para cima |
| Centro da raquete (posição de prontidão para devolução de bola alta) | (0.45, 0.10, 0.35) | Inclinada cerca de 30° em direção ao operador |
| Câmera infravermelha esquerda da D435i | (0.53, −0.77, 0.51) | À frente e à direita do braço, em orientação paisagem, quase nivelada ao longo de +y, a cerca de 0,79 m da raquete |
| Lente superior de referência | (0.54, −0.04, 1.28) | Apontada para baixo, em direção à raquete |
| Placa superior alternativa | z = 0.592 | Ajuste a posição horizontal para cobertura completa |
| Operador (devolução de bola alta) | x 1.0–1.4, y −0.3–0.4 | Em frente ao robô |

<p className="text--center">
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/stereo_principle.png" width={800} loading="lazy" alt="Stereo depth measurements have greater error along the viewing axis than in the image plane" />
</p>

</details>

Para o quique, posicione a D435i a cerca de 0,6–1,0 m da raquete, com uma visão quase nivelada. Mantenha visível e desobstruído o espaço de 5 cm abaixo a 70 cm acima da raquete, execute o fluxo infravermelho a 90 fps e verifique a calibração. A política de devolução de bola alta é mais sensível ao posicionamento da câmera. [Configuração das câmeras, iluminação e fundos](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/02_scene_and_cameras.md)

### Instale as dependências do robô real e ative a CAN

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>Instale os pacotes</h4>

```bash
source .venv/bin/activate
pip install matplotlib pillow imageio imageio-ffmpeg pyrealsense2 "motorbridge>=0.4.9"
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>Ative e verifique a CAN</h4>

Ative `can0` após cada inicialização ou reconexão do USB-CAN. Encerre qualquer outro processo que esteja usando a interface antes de executar uma demonstração.

```bash
sudo ip link set can0 up type can bitrate 1000000 restart-ms 100
```

Confirme que a interface está ativa e que a taxa de bits é de 1.000.000 bit/s.

```bash
ip -details link show can0
```

  </div>
</section>

</div>

### Verifique a visão da câmera, calibre e nivele a raquete

Para equilibrar a bola, conclua apenas a etapa 1 após [preparar o cenário](#organize-o-cenário). Para quicar a bola e devolver lançamentos altos, são necessárias uma câmera superior e as quatro etapas.

**Antes de confirmar qualquer movimento**, desobstrua a área de trabalho e mantenha uma mão na parada de emergência. Quando aparecer `[type yes]`, digite `yes` você mesmo e pressione **Enter**.

As etapas 2 e 3 procuram por `5MP USB Camera`. Para outro modelo, encontre o número do dispositivo em `/sys/class/video4linux/*/name` e substitua `N` abaixo pelo número de `/dev/videoN`.

```bash
export REBOT_TOP_CAMERA=N
```

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>Verifique a visão da câmera</h4>

Comece com o braço recolhido na posição zero e a raquete vazia. Execute este comando no terminal do braço.

```bash
python real/goto_pose.py --backend real
```

Digite `yes` para mover lentamente o braço até a posição de quique. **Ainda não pressione Enter novamente.** Enquanto o braço permanece imóvel, execute este comando em um segundo terminal.

```bash
python tools/view_check.py
```

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/check-view-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/check-view-en.png" width="100%" loading="lazy" alt="The arm unfolds from zero and holds the empty paddle still. The D435i should see the full 50 cm column above the paddle." />
</a>

Abra `logs/camera/view_check.png`. Verifique se toda a coluna de 0 a 50 cm está visível, sem pontos brilhantes atrás dela. Desobstrua a área e pressione **Enter no terminal do braço** para recolhê-lo até a posição zero.

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>Calibre os parâmetros extrínsecos das câmeras</h4>

Com o braço recolhido e os motores desligados, prenda a bola laranja ao centro da raquete com fita adesiva. Desligue a lâmpada halógena e use iluminação branca no ambiente. Escolha o comando para sua raquete.

<Tabs defaultValue="no-face-sheet">

<TabItem value="no-face-sheet" label="Sem revestimento">

```bash
python real/calibrate_cams.py
```

</TabItem>

<TabItem value="black-face-sheet" label="Revestimento preto de 0,8 mm">

```bash
python real/calibrate_cams.py --face-layer-mm 0.8
```

</TabItem>

</Tabs>

1. Verifique se a bola está bem presa. Digite `yes` para mover o braço até a posição de quique.
2. Clique uma vez na bola em cada imagem da **linha superior**. Quando ambas exibirem `ONE ball - ok`, pressione **Enter na janela de imagem**. O braço começa imediatamente a se mover por cerca de 20 pontos de calibração. Pressione `q` para sair antes de confirmar.

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/calibrate-ball-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/calibrate-ball-en.png" width="100%" loading="lazy" alt="Tape the ball in place before startup. Once the arm is in position, click the ball in the upper left D435i image and the upper right overhead image." />
</a>

Continue somente se a mediana do erro de localização das duas câmeras for inferior a 5 mm e o máximo for inferior a 10 mm. [Guia de calibração das câmeras](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/03_calibration.md)

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h4>Registre amostras de rastreamento da bola</h4>

Após a calibração, aguarde o braço se recolher e os motores desligarem. Remova a bola e a fita adesiva. Registre novamente se a iluminação ou a posição das câmeras mudar.

```bash
python real/goto_pose.py --backend real --record 25
```

Digite `yes` e aguarde o braço nivelar a raquete. Siga as três instruções no terminal do braço.

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/record-ball-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/record-ball-en.png" width="100%" loading="lazy" alt="Leave the paddle empty for the first Enter press. Keep the ball still at the center for the next two presses. Wait two seconds after recording starts before lifting the ball." />
</a>

1. **Primeira instrução.** Deixe a raquete vazia, saia do campo de visão das duas câmeras e pressione **Enter**.
2. **Segunda e terceira instruções.** Coloque a bola no centro e afaste a mão. Quando a bola estiver imóvel, pressione **Enter**. Deixe-a no lugar e pressione **Enter** novamente na próxima instrução.
3. Quando `【开始】` (início) aparecer, **aguarde 2 segundos** antes de pegar a bola. Solte-a a cerca de 30 cm acima do centro e pegue-a após alguns quiques. Procure soltá-la pelo menos cinco vezes em 25 segundos.

Na solicitação para tentar novamente, digite `y` e pressione **Enter** para registrar outra vez. Para terminar, remova a bola, desobstrua a área e pressione **Enter** sem digitar nada. O braço retorna à posição zero.

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">

<h4>Faça o ajuste fino do nivelamento da raquete</h4>

Fique atrás da base, de frente para a raquete. A direção para a frente aponta para longe da base.

```bash
python real/goto_pose.py --backend real --target bounce --level-check
```

1. Digite `yes` e aguarde o nivelamento automático. Clique no **terminal do braço** e coloque a bola delicadamente no centro.
2. Pressione a tecla de seta correspondente à direção em que a bola rola (1° por pressionamento). Para ajustes de 0,2°, use as letras minúsculas `w` (frente), `s` (trás), `a` (esquerda) ou `d` (direita). **Não pressione Enter durante o ajuste.**

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/level-paddle-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/level-paddle-en.png" width="100%" loading="lazy" alt="Looking down from behind the base, press w for forward, s for back, a for left or d for right. Each key raises the edge the ball rolls toward." />
</a>

Quando a bola permanecer imóvel, remova-a e desobstrua a área. Pressione **q** ou **Enter** para salvar o resultado. O braço se recolhe imediatamente. Aguarde até que ele pare antes de executar o próximo comando.

```bash
python tools/apply_level_check.py
```

Revise os deslocamentos antigos e novos de J4 e J6. Se estiverem corretos, digite `yes` quando aparecer `write it?` para salvá-los.

  </div>
</section>

</div>

## 3. Execute as demonstrações no robô real

Use dois terminais. Inicie a câmera antes do controlador do braço. Durante os primeiros três segundos da inicialização da câmera, mantenha a raquete vazia e as mãos fora do campo de visão. No modo de sombra, o braço se move lentamente até a posição de prontidão e permanece nela.

<Tabs defaultValue="balance">

<TabItem value="balance" label="Equilíbrio da bola">

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h3>Inicie a câmera</h3>

```bash
python tools/d435_ball_tracker.py --udp 127.0.0.1:9870
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h3>Inicie o equilíbrio da bola</h3>

```bash
python real/balance_ball.py --backend real
```

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/balance-start-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/balance-start-en.png" width="100%" loading="lazy" alt="Keep the white paddle empty until you confirm start balancing. Then place the ball on it or drop it from 10–30 cm above the center." />
</a>

1. Mantenha a raquete branca vazia e digite `yes` quando solicitado para mover o braço até a posição de recepção. Aguarde a D435i detectar a raquete, mesmo com `--ball-source wrist`.
2. Em `calibration`, mantenha a raquete vazia e digite `yes`. J4 e J6 giram 3° cada e retornam; em seguida, o braço nivela a raquete.
3. Em `start balancing?`, digite `yes` antes de colocar a bola na raquete ou soltá-la de 10 a 30 cm acima do centro.

[Procedimento de equilíbrio no robô real](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/demo1_ball_balance.md)

  </div>
</section>

</div>

</TabItem>

<TabItem value="bounce" label="Quique da bola">

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h3>Inicie a câmera</h3>

```bash
python tools/ball_stream.py --show
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h3>Execute o modo de sombra</h3>

```bash
python real/deploy_bounce.py --backend real --policy deploy/policies/bounce_v10_it7996.npz --no-wrist --mode shadow
```

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/bounce-start-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/bounce-start-en.png" width="100%" loading="lazy" alt="Bounce shadow mode. Keep the paddle empty for 3 seconds. At ball 1, release the ball 15–30 cm above the center." />
</a>

1. Quando for seguro, digite `yes` para mover o braço para a posição de quique. Em `EMPTY`, mantenha a raquete vazia e as mãos fora do campo de visão por 3 segundos.
2. Em `SHADOW mode`, confirme que o braço permanecerá imóvel e digite `yes`. Aguarde `ball 1` e solte a bola de 15 a 30 cm acima do centro da raquete. Compare os acertos e as alturas máximas registrados com o que você observa.

Após a verificação ser aprovada, remova `--mode shadow`. Para uma primeira execução real, use `--max-s 60 --episodes 3`. [Quiques com o robô real e registros](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/demo2_ball_bounce.md)

  </div>
</section>

</div>

</TabItem>

<TabItem value="rally" label="Devolução de bola alta (em desenvolvimento)">

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h3>Valide a simulação e a execução fantasma</h3>

Execute novamente o MuJoCo com os parâmetros extrínsecos medidos da câmera e siga o guia do projeto para testar bolas fantasma. O braço se movimenta durante uma execução com `--phantom`. Verifique o registro após cada etapa. Se ele apresentar `WARNING`, interrompa os testes e examine os registros das articulações. [Etapas de validação da devolução de bola alta](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/demo3_table_tennis.md)

```bash
python tools/check_return_log.py
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h3>Inicie a câmera</h3>

```bash
python tools/ball_stream.py --show --volume return
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h3>Execute o modo sombra</h3>

```bash
python real/deploy_return.py --backend real --policy deploy/policies/return_lob_v4_explore_it4500.npz --mode shadow
```

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/rally-shadow-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/rally-shadow-en.png" width="100%" loading="lazy" alt="Lob return shadow mode. The empty paddle tilts 30 degrees toward the player. At ball 1, lob the ball from 1.0–1.4 m in front of the base." />
</a>

1. Quando for seguro, digite `yes` para mover o braço para a posição de prontidão. Em `EMPTY`, mantenha a raquete vazia e as mãos fora do campo de visão por 3 segundos.
2. Em `SHADOW`, digite `yes`. Aguarde `ball 1` e lance suavemente a bola em arco em direção à raquete, a uma distância de 1,0 a 1,4 m à frente do braço. O braço permanece imóvel.

Verifique o registro novamente após a execução no modo sombra.

  </div>
</section>

</div>

</TabItem>

</Tabs>

Para os quiques e a devolução de bola alta, verifique o status em `ball_stream.py`. Com uma bola no campo de visão, a maioria dos quadros deve detectar exatamente uma bola. O processamento deve levar menos de 11 ms, com cerca de 10 a 20 ms entre a exposição e o envio. Se o rastreamento perder a bola com frequência, verifique a iluminação, a gravação da bola e a calibração. Após uma queda de energia, uma mudança de posição da câmera ou uma troca de raquete, verifique os deslocamentos de zero relevantes, os parâmetros extrínsecos da câmera e o nivelamento. [Solução de problemas](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/troubleshooting.md)

## Recursos

| Recurso | Conteúdo |
| --- | --- |
| [README do projeto](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/README.md) | Visão geral do projeto, estrutura do repositório e implantação |
| [Hardware e montagem](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/01_hardware.md) | Braço, câmeras, CAN, montagem da raquete, trava da garra e propriedades de massa |
| [Visão e filtragem](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/04_vision_and_ekf.md) | Rastreamento estéreo por infravermelho, triangulação, latência e filtragem |
| [Políticas treinadas](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/deploy/policies/README.md) | Modelos de quique e devolução e formatos de arquivo |
| [Notas sobre PPO](https://github.com/Yakamoz-27/rebot-b601-pingpong/tree/main/docs/ppo_notes) | Gradientes de política, estimativa de vantagem e derivações de PPO (em chinês) |
| [Notas de implantação no robô real para agentes de programação](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/AGENTS.md) | Etapas de implantação e regras para operar o braço real |

### Estrutura do repositório

| Caminho | Conteúdo |
| --- | --- |
| `source/rebot_lab/` | Parâmetros em `spec.py`, tarefas de treinamento, recompensas e visão |
| `scripts/` | Ponto de entrada de treinamento do Isaac Lab `train.py` |
| `real/` | Drivers, scripts de implantação e calibração da câmera |
| `tools/`, `tools_docs/` | Ferramentas de transmissão da câmera, calibração, exportação de políticas e mídia para documentação |
| `assets/b601_rs/` | URDFs e malhas de treinamento |
| `deploy/policies/` | Políticas treinadas e pontos de verificação |
| `hardware/` | Scripts CAD, modelos e arquivos de impressão |
| `config/calib_example/` | Exemplos de parâmetros extrínsecos da câmera para simulação de devolução de bola alta |
| `docs/` | Documentação do projeto, imagens e notas sobre PPO |
| `external/` | Dependências externas clonadas na etapa 1 |

Após alterar a geometria do robô ou da raquete em `spec.py`, use `python3 tools/make_urdf.py --task bounce` para gerar novamente o URDF de quique. Para a devolução de bola alta, execute o mesmo script com `--task return` e, em seguida, com `--task return_v4`. Treine novamente a política afetada após reconstruir seu URDF.

Este é um projeto comunitário de Yakamoz-27. O código usa a licença [Apache-2.0](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/LICENSE). Os arquivos de impressão usam a licença [CERN-OHL-W-2.0](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/LICENSE). As malhas do braço e os modelos da base da garra são do [reBot-DevArm](https://github.com/Seeed-Projects/reBot-DevArm). [Atribuição e licenças](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/NOTICE)

## Apêndice: Treine uma política no Isaac Lab (opcional)

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h3>Configure o Isaac Lab</h3>

Use um ambiente Python 3.12 separado para alterar a altura do quique ou treinar uma política de devolução de bola alta.

```bash
conda create -n env_isaaclab3 python=3.12 -y
conda activate env_isaaclab3
pip install --upgrade pip
pip install "isaacsim[all,extscache]==6.2.0.0" --extra-index-url https://pypi.nvidia.com
pip install -U torch==2.11.0 torchvision==0.26.0 --index-url https://download.pytorch.org/whl/cu130
git clone --branch v3.0.0 --depth 1 https://github.com/isaac-sim/IsaacLab.git ~/IsaacLab3
cd ~/IsaacLab3 && ./isaaclab.sh -i 'rl[rsl-rl],visualizer[kit]' && cd -
```

Por padrão, `il.sh` usa `~/miniforge3/envs/env_isaaclab3` e `~/IsaacLab3`. Substitua-os por meio de `ISAACLAB_ENV` e `ISAACLAB_DIR`, conforme necessário. A primeira inicialização compila os shaders.

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h3>Treine uma política</h3>

```bash
OMNI_KIT_ACCEPT_EULA=YES bash il.sh scripts/train.py --task Rebot-B601-Bounce-v10 --max_iterations 2000
```

Acrescente substituições do Hydra, como `env.rewards.apex_event.params.target=0.30`, ao comando de treinamento. A tarefa `Rebot-B601-Return-v4` lê `logs/calib/cams_to_base.json`, portanto [calibre as câmeras](#verifique-a-visão-da-câmera-calibre-e-nivele-a-raquete) antes do treinamento. Inclua `v4` no nome do arquivo da política de devolução exportada para que o script de implantação selecione as zonas de segurança corretas. [Ambiente de treinamento, recompensas e configurações de PPO](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/05_training.md)

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h3>Exporte a política</h3>

Substitua `RUN_DIR` pelo diretório da sua execução de treinamento para exportar arquivos ONNX e NPZ.

```bash
python tools/export_actor.py logs/rsl_rl/rebot_b601_bounce/RUN_DIR/model_1999.pt deploy/policies/my_bounce_v10
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">

<h3>Teste no MuJoCo</h3>

Volte ao ambiente Python da etapa 1 do tutorial.

```bash
python real/deploy_bounce.py --backend mujoco --policy deploy/policies/my_bounce_v10.npz --yes
```

  </div>
</section>

</div>
