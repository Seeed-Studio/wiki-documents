---
description: 'Comece a usar o sistema completo reComputer J601: configurações Jetson AGX Thor, visão geral do hardware e gravação do JetPack 7.2.'
title: Primeiros passos com o reComputer J601
keywords:
  - reComputer J601
  - AGX Thor
  - Jetson
  - Computador de IA de borda
  - Robótica
image: https://files.seeedstudio.com/wiki/other/recomputer-j6015-cover.png
slug: /jetson/recomputer_j601/getting_started
last_update:
  date: 12/03/2026
  author: Dayu
createdAt: '2026-12-02'
updatedAt: '2026-12-03'
url: https://wiki.seeedstudio.com/pt-br/jetson/recomputer_j601/getting_started/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import JetsonProductDocNav from '@site/src/components/jetson/JetsonProductDocNav';
import {recomputerJ601DocNav} from '@site/src/data/jetson/productDocNavigation';

# Primeiros passos com o reComputer J601

<JetsonProductDocNav {...recomputerJ601DocNav} />

<div className="jetson-product-page">

<section className="jetson-product-hero">
  <div>
    <span className="jetson-product-eyebrow">Robótica e IA física · NVIDIA Jetson AGX Thor</span>
    <h2>Leve o Jetson AGX Thor ao seu sistema de robótica</h2>
    <p>O reComputer J601 é um computador de IA de borda com gabinete, baseado na placa de suporte J601 e no NVIDIA Jetson AGX Thor. Suas configurações T5000 e T4000 combinam conectividade para várias câmeras, Ethernet de alta velocidade e E/S isolada para robótica, permitindo o desenvolvimento de percepção, fusão de sensores e IA incorporada.</p>
    <div className="jetson-product-actions">
      {/* TODO: Replace the store search with the complete-system product URL when available. */}
      <a className="jetson-product-button" href="https://www.seeedstudio.com/catalogsearch/result/?q=reComputer%20J6015" target="_blank" rel="noopener noreferrer">Compre agora · reComputer J6015 ↗</a>
      <a className="jetson-product-button jetson-product-button--secondary" href="#gravar-jetpack">Comece com o JetPack ↓</a>
    </div>
  </div>
  <div className="jetson-product-hero-media">
    <img src="https://files.seeedstudio.com/wiki/other/recomputer-j6015-cover.png" alt="reComputer J6015 complete system with NVIDIA Jetson AGX Thor" />
  </div>
</section>

<div className="jetson-product-fact-grid">
  <div className="jetson-product-fact"><strong>Até 2070 TFLOPS</strong><span>Desempenho de IA com um módulo Jetson AGX Thor T5000</span></div>
  <div className="jetson-product-fact"><strong>Até 4× 10GbE</strong><span>Quatro portas RJ45 com T5000; três com T4000</span></div>
  <div className="jetson-product-fact"><strong>Até 8× GMSL2</strong><span>Entrada para várias câmeras por meio de duas placas de expansão GMSL</span></div>
  <div className="jetson-product-fact"><strong>19–48 V CC</strong><span>Entrada de ampla faixa por meio de um conector de alimentação XT30</span></div>
</div>

## Escolha sua configuração Jetson

Escolha a configuração que atende aos seus requisitos de processamento e conectividade. **O J6015 usa o Jetson AGX Thor T5000**, enquanto **o J6014 usa o Jetson AGX Thor T4000**. Ao regravar, escolha o pacote BSP correspondente ao módulo instalado no sistema.

<div className="jetson-product-variant-grid">
  <article className="jetson-product-variant-card">
    <span className="jetson-product-variant-badge">Configuração T5000</span>
    <h3>reComputer J6015</h3>
    <p>Use o BSP T5000 para a configuração com quatro portas 10GbE ativas e quatro interfaces CAN isoladas.</p>
    <div className="jetson-product-variant-metrics"><span>AGX Thor T5000</span><span>4× 10GbE</span><span>4× CAN FD</span></div>
  </article>
  <article className="jetson-product-variant-card">
    <span className="jetson-product-variant-badge">Configuração T4000</span>
    <h3>reComputer J6014</h3>
    <p>Use o BSP T4000 para a configuração com três portas 10GbE ativas e duas interfaces CAN isoladas.</p>
    <div className="jetson-product-variant-metrics"><span>AGX Thor T4000</span><span>3× 10GbE</span><span>2× CAN FD</span></div>
  </article>
</div>

Referências dos módulos: [NVIDIA Jetson AGX Thor T5000](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Thor-T5000-Module-p-6938.html) e [NVIDIA Jetson AGX Thor T4000](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Thor-T4000-Module-p-6939.html).

## Por que escolher o reComputer J601

<div className="jetson-product-feature-grid">
  <div className="jetson-product-feature"><strong>Percepção com várias câmeras</strong><span>As placas de expansão GMSL suportam até oito câmeras GMSL2 para percepção do entorno e fusão de sensores.</span></div>
  <div className="jetson-product-feature"><strong>Rede de alta velocidade</strong><span>Até quatro conexões RJ45 10GbE transportam dados entre sensores, nós de processamento e sistemas de desenvolvimento.</span></div>
  <div className="jetson-product-feature"><strong>E/S para robótica</strong><span>CAN FD isolado, RS-232/422/485, I2C, I2S e E/S digital conectam controladores, sensores e atuadores.</span></div>
  <div className="jetson-product-feature"><strong>Expansão modular</strong><span>M.2 Key M suporta um SSD NVMe 2280; Key E e Key B suportam módulos Wi-Fi/Bluetooth e 4G/5G compatíveis.</span></div>
  <div className="jetson-product-feature"><strong>Conectividade para desenvolvimento</strong><span>Quatro portas USB 3.2 tipo A e HDMI 2.1 conectam periféricos e uma tela, com portas USB-C separadas para depuração e recuperação.</span></div>
  <div className="jetson-product-feature"><strong>Fluxos de trabalho de IA física</strong><span>Desenvolva no Jetson com frameworks como NVIDIA Isaac, ROS, PyTorch e Hugging Face, seguindo os requisitos de plataforma de cada framework.</span></div>
</div>

## Especificações

As interfaces a seguir são fornecidas pela plataforma J601. A conectividade Wi-Fi/Bluetooth e celular exige módulos de expansão compatíveis; as câmeras GMSL e os cabos de derivação devem ser compatíveis com o hardware de expansão GMSL instalado.

<div className="jetson-product-table-wrap">
<table>
  <thead><tr><th scope="col">Interface / Propriedade</th><th scope="col">reComputer J601</th></tr></thead>
  <tbody>
    <tr>
      <td>Configuração Jetson</td>
      <td>J6015: NVIDIA Jetson AGX Thor T5000<br />J6014: NVIDIA Jetson AGX Thor T4000</td>
    </tr>
    <tr>
      <td>Tela</td>
      <td>1x HDMI 2.1</td>
    </tr>
    <tr>
      <td>USB</td>
      <td>4x USB 3.2 tipo A (10 Gbps, host), 1x USB 2.0 tipo C (depuração), 1x USB 3.0 tipo C (recuperação)</td>
    </tr>
    <tr>
      <td>Ethernet</td>
      <td>4x RJ45 10GbE com T5000; 3x RJ45 10GbE com T4000</td>
    </tr>
    <tr>
      <td>M.2 Key M</td>
      <td>1x M.2 Key M para SSD PCIe Gen 4 NVMe 2280</td>
    </tr>
    <tr>
      <td>M.2 Key E</td>
      <td>1x M.2 Key E para módulo Wi-Fi M.2 2230</td>
    </tr>
    <tr>
      <td>M.2 Key B</td>
      <td>1x M.2 Key B para módulo 4G/5G</td>
    </tr>
    <tr>
      <td>Serial</td>
      <td>1x RS-232/422/485 (conector DB9)</td>
    </tr>
    <tr>
      <td>Portas JST</td>
      <td>4x CAN com T5000 ou 2x CAN com T4000, 1x RS-485, 1x I2S, 1x I2C, 4x GPI e 4x GPO</td>
    </tr>
    <tr>
      <td>Áudio</td>
      <td>1x entrada de microfone e 1x saída de áudio</td>
    </tr>
    <tr>
      <td>Conexão interna do ventilador</td>
      <td>1x conector de ventilador de 4 pinos (12 V PWM)</td>
    </tr>
    <tr>
      <td>Conexão interna do RTC</td>
      <td>1x conector RTC de 2 pinos</td>
    </tr>
    <tr>
      <td>LEDs</td>
      <td>Indicadores de alimentação, atividade de armazenamento e RGB controlável pelo usuário</td>
    </tr>
    <tr>
      <td>Botões</td>
      <td>1x botão de recuperação e 1x botão de reinicialização</td>
    </tr>
    <tr>
      <td>GMSL</td>
      <td>2x conectores Mini-Fakra para até 8x câmeras GMSL2</td>
    </tr>
    <tr>
      <td>Fonte de alimentação</td>
      <td>XT30, 19 V a 48 V CC</td>
    </tr>
    <tr>
      <td>JetPack</td>
      <td>BSP JetPack 7.2 (L4T 39.2.0) disponível neste guia</td>
    </tr>
  </tbody>
</table>
</div>

## Visão geral do hardware

<div className="jetson-product-hardware-gallery">
  <figure>
    {/* TODO: Add the J601 complete-system front-view image when uploaded. */}
    <div style={{aspectRatio: '16 / 9'}} aria-hidden="true" />
    <figcaption>Vista frontal</figcaption>
  </figure>
  <figure>
    {/* TODO: Add the J601 complete-system rear-view image when uploaded. */}
    <div style={{aspectRatio: '16 / 9'}} aria-hidden="true" />
    <figcaption>Vista traseira</figcaption>
  </figure>
  <figure>
    {/* TODO: Add the J601 complete-system side-view image when uploaded. */}
    <div style={{aspectRatio: '16 / 9'}} aria-hidden="true" />
    <figcaption>Vista lateral</figcaption>
  </figure>
</div>

| Indicador | Cor | Função |
| --- | --- | --- |
| PWR | Verde | Indicador de alimentação |
| ACT / SSD | Verde | Indicador de atividade de armazenamento |
| USR | RGB | LED de status controlável pelo usuário |

Para pinagens dos conectores, cabeamento, testes de interface e controle do LED RGB, acesse [Hardware e E/S](/pt-br/jetson/recomputer_j601/hardware_and_interface_usage/).

## Gravar o JetPack

Este procedimento instala o **JetPack 7.2 (L4T 39.2.0)** no SSD NVMe do sistema reComputer J601. O sistema usa o mesmo BSP específico do módulo que a placa de suporte J601. Escolha o BSP para o módulo instalado: **J6015 para T5000** ou **J6014 para T4000**. Ambas as configurações também estão disponíveis no [guia de gravação do JetPack](/pt-br/flash/jetpack_to_selected_product/).

:::caution
A gravação apaga os dados no SSD NVMe de destino. Faça backup dos dados importantes antes de começar e mantenha a alimentação e o USB conectados até a conclusão da gravação.
:::

<div className="jetson-product-step-flow">

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">1</span>
  <div className="jetson-product-step-content">
    <h3>Prepare os equipamentos</h3>
    <p className="jetson-product-step-label">Etapa 1 · Configure o host Ubuntu e o hardware de destino</p>

Prepare os seguintes equipamentos:

- Sistema reComputer J601 com o módulo Jetson AGX Thor T5000 ou T4000 instalado
- SSD NVMe M.2 2280 instalado no sistema
- Fonte de alimentação de 19–48 V CC conectada por XT30
- PC host físico com Ubuntu **22.04 ou 24.04** e **pelo menos 220 GB** de armazenamento livre
- Cabo USB tipo C para **dados**
- Tela HDMI, teclado e mouse para a primeira inicialização

:::tip
Um host Ubuntu nativo oferece a experiência de gravação mais confiável. O Seeed Jetson DevelopTool também oferece suporte ao Windows por meio do WSL2; siga o [guia de instalação](/pt-br/jetson_developtool_installation/) para configurar o host.
:::

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">2</span>
  <div className="jetson-product-step-content">
    <h3>Entre no modo de recuperação forçada</h3>
    <p className="jetson-product-step-label">Etapa 2 · Conecte a porta USB-C de recuperação e verifique o módulo</p>

1. Com o sistema desligado, conecte o PC host à **porta USB Type-C Device (recuperação/gravação)** no gabinete. A porta USB Type-C **Debug** é um conector separado. Elas correspondem, respectivamente, a J4 e J3 na placa de expansão interna.

   <img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/other/J601-flash-port.png" alt="reComputer J601 front panel with the Device USB-C port highlighted for flashing" loading="lazy" />

2. Insira um pino fino, como uma ferramenta de ejeção de SIM, no orifício identificado como **REC** e mantenha pressionado o botão embutido **RECOVERY** em seu interior.

   <img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/other/J601-recovery-button.png" alt="reComputer J601 rear panel with the REC pinhole highlighted; use a thin pin to press and hold the recovery button inside" loading="lazy" />

3. Enquanto mantém **RECOVERY** pressionado, conecte a fonte de alimentação de 19–48 V CC pelo conector XT30.
4. Aguarde dois segundos após conectar a alimentação, solte **RECOVERY** e remova o pino.
5. Execute o seguinte comando no host Ubuntu:

```bash
lsusb
```

| Configuração | Módulo | ID USB de recuperação esperado |
| --- | --- | --- |
| J6015 | AGX Thor T5000 | `0955:7026 NVIDIA Corp.` |
| J6014 | AGX Thor T4000 | `0955:7226 NVIDIA Corp.` |

<img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/Getting_Start/robotics_j601_carrier_board_getting_started_02.jpg" alt="Ubuntu host lsusb output while a J601 is in Force Recovery Mode" loading="lazy" />

Se o ID esperado não aparecer, verifique o cabo de dados e a porta de recuperação e repita a sequência de recuperação antes de continuar.

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">3</span>
  <div className="jetson-product-step-content">
    <h3>Prepare o BSP correspondente</h3>
    <p className="jetson-product-step-label">Etapa 3 · Escolha a gravação por software ou por linha de comando</p>

<Tabs groupId="j601-flashing-method">
<TabItem value="software" label="Gravação por software" default>

Instale e abra o [Seeed Jetson DevelopTool](/pt-br/jetson_developtool_installation/) e prepare o firmware:

1. Abra **Flash Center** e selecione **reComputer J601** e **JetPack 7.2 (L4T 39.2.0)**.

<img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/Getting_Start/robotics_j601_carrier_board_getting_started_07.jpg" alt="Jetson DevelopTool Flash Center with reComputer J601 selected" loading="lazy" />

2. Confirme as conexões de recuperação e alimentação do **sistema completo** da etapa 2. A ilustração de cabeamento da placa de expansão na ferramenta serve como referência para as conexões elétricas; use a porta Device e o botão RECOVERY no sistema.

3. Clique em **Detect Device**, confirme o módulo instalado e clique em **Next**.

<img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/Getting_Start/robotics_j601_carrier_board_getting_started_09.jpg" alt="Jetson DevelopTool detecting the AGX Thor module" loading="lazy" />

4. Clique em **Download / Prepare BSP**. A ferramenta baixa o firmware, verifica sua soma de verificação SHA-256 e extrai o pacote.

<img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/Getting_Start/robotics_j601_carrier_board_getting_started_10.jpg" alt="Jetson DevelopTool downloading and preparing the J601 BSP" loading="lazy" />

<details>
<summary>Assista ao tutorial de gravação com o Jetson DevelopTool</summary>

<div className="video-container" style={{paddingBottom: '56.25%'}}>
  <iframe src="https://www.youtube.com/embed/O2rlSOdYujE" title="Flash JetPack on reComputer J601 with Seeed Jetson DevelopTool" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
</div>

</details>

</TabItem>
<TabItem value="command-line" label="Gravação por linha de comando">

Baixe abaixo o pacote BSP **específico para o módulo**. O arquivo é grande; o download pode levar cerca de 60 minutos. Aguarde a conclusão do download antes de extraí-lo.

<Tabs groupId="j601-thor-module">
<TabItem value="t5000" label="AGX Thor T5000 (J6015)" default>

<div className="jetson-product-table-wrap">
<table style={{textAlign: 'center', tableLayout: 'fixed', width: '100%'}}>
  <colgroup>
    <col style={{width: '18%'}} />
    <col style={{width: '22%'}} />
    <col style={{width: '20%'}} />
    <col style={{width: '14%'}} />
    <col style={{width: '26%'}} />
  </colgroup>
  <thead>
    <tr>
      <th>Versão do JetPack</th>
      <th>Módulo Jetson</th>
      <th>Produto</th>
      <th>Link para download</th>
      <th>SHA256</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>7.2 (L4T 39.2.0)</td>
      <td>AGX Thor T5000</td>
      <td>reComputer J6015</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQDYMOUFinK_QZYbge1V0xF-AZG0-7Ny1mrfgxAEqBWVhsc?e=upvrXo" target="_blank" rel="noopener noreferrer">Baixar</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>4c8a5832dcaf9e12220c3ffd6767142f6240a6f5427f46b1157470cd4f5d0fc1</td>
    </tr>
  </tbody>
</table>
</div>

</TabItem>
<TabItem value="t4000" label="AGX Thor T4000 (J6014)">

<div className="jetson-product-table-wrap">
<table style={{textAlign: 'center', tableLayout: 'fixed', width: '100%'}}>
  <colgroup>
    <col style={{width: '18%'}} />
    <col style={{width: '22%'}} />
    <col style={{width: '20%'}} />
    <col style={{width: '14%'}} />
    <col style={{width: '26%'}} />
  </colgroup>
  <thead>
    <tr>
      <th>Versão do JetPack</th>
      <th>Módulo Jetson</th>
      <th>Produto</th>
      <th>Link para download</th>
      <th>SHA256</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>7.2 (L4T 39.2.0)</td>
      <td>AGX Thor T4000</td>
      <td>reComputer J6014</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQBcPWA50D5YQIFRs0pqO3TfARqWLTP8vojwRHqRRQ3mRFM?e=6giDHc" target="_blank" rel="noopener noreferrer">Baixar</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>c26f82d07c5e21f9907c48aebdd217fbbcfdf45f0c9902f4b648721ec39d8c38</td>
    </tr>
  </tbody>
</table>
</div>

</TabItem>
</Tabs>

No host Ubuntu, verifique o arquivo baixado e compare o resultado completo com a soma de verificação do seu módulo:

```bash
sha256sum <downloaded-archive.tar.gz>
```

</TabItem>
</Tabs>

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">4</span>
  <div className="jetson-product-step-content">
    <h3>Grave o SSD NVMe</h3>
    <p className="jetson-product-step-label">Etapa 4 · Use o mesmo método de gravação e a mesma seleção de módulo</p>

<Tabs groupId="j601-flashing-method">
<TabItem value="software" label="Gravação por software" default>

Clique em **Start Flash** no Jetson DevelopTool e aguarde até que a interface informe que a gravação foi concluída com sucesso. Mantenha a fonte de alimentação e o cabo de dados USB conectados durante todo o processo.

</TabItem>
<TabItem value="command-line" label="Gravação por linha de comando">

Extraia o arquivo no host Ubuntu e execute o comando correspondente ao módulo instalado.

<Tabs groupId="j601-thor-module">
<TabItem value="t5000" label="AGX Thor T5000 (J6015)" default>

```bash
cd <path-to-image>
sudo tar xpf mfi_recomputer-thor-carrier-j6015-7.2.0-39.2.0-2026-11-20.tar.gz
cd mfi_recomputer-thor-carrier-j6015
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --network usb0 recomputer-thor-carrier-j6015 external
```

</TabItem>
<TabItem value="t4000" label="AGX Thor T4000 (J6014)">

```bash
cd <path-to-image>
sudo tar xpf mfi_recomputer-thor-carrier-j6014-7.2.0-39.2.0-2026-11-20.tar.gz
cd mfi_recomputer-thor-carrier-j6014
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --network usb0 recomputer-thor-carrier-j6014 external
```

</TabItem>
</Tabs>

O comando de gravação geralmente leva de 2 a 10 minutos. Aguarde até que o terminal informe que a gravação foi concluída com sucesso.

<img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/reComputer-J4012/4.png" alt="Example terminal output after successful Jetson flashing" loading="lazy" />

</TabItem>
</Tabs>

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">5</span>
  <div className="jetson-product-step-content">
    <h3>Conclua a primeira inicialização</h3>
    <p className="jetson-product-step-label">Etapa 5 · Configure o Ubuntu e verifique suas interfaces</p>

Conecte o monitor HDMI, o teclado e o mouse e conclua a configuração inicial do sistema Ubuntu. Se a tela de configuração não aparecer após a gravação, desligue e ligue o sistema depois que a ferramenta de gravação informar que o processo foi concluído com sucesso.

<img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J401/jetpack6_configuration.png" alt="Example Jetson Ubuntu first-boot configuration screen" loading="lazy" />

Continue em [Hardware e E/S](/pt-br/jetson/recomputer_j601/hardware_and_interface_usage/) para verificar seus periféricos ou abra a [prévia da aplicação](#aplicações). As fontes da árvore de dispositivos e do BSP da placa de expansão da Seeed estão disponíveis em [Linux_for_Tegra](https://github.com/Seeed-Studio/Linux_for_Tegra).

  </div>
</section>

</div>

## Aplicações

<div className="jetson-product-application-grid">
  <article className="jetson-product-application-card">
    <a className="jetson-product-application-cover" href="/pt-br/jetson/recomputer_j601/application/" aria-label="Open the reComputer J601 application preview">
      <img src="https://files.seeedstudio.com/wiki/other/J601-demo-cover.png" alt="reComputer J601 robotics application preview" loading="lazy" />
    </a>
    <div className="jetson-product-application-body">
      <div className="jetson-product-application-labels" aria-label="Application capabilities"><span>Robótica</span><span>IA física</span></div>
      <h3><a href="/pt-br/jetson/recomputer_j601/application/">Aplicação do reComputer J601</a></h3>
      <p>Confira a prévia da página de aplicação do J601. O guia de implantação estará disponível em breve.</p>
    </div>
  </article>
</div>

## Recursos

Use estes recursos para o desenvolvimento da placa portadora interna J601 e do BSP. Os arquivos mecânicos da placa portadora descrevem a placa, e não o gabinete do sistema completo.

<div className="jetson-product-resource-grid">
  <a className="jetson-product-resource-card" href="https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_J601_datasheet.pdf" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">PDF</span>
    <span className="jetson-product-resource-copy"><strong>Ficha técnica da placa portadora</strong><small>Pinagem dos conectores, limites elétricos e especificações da placa</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
  <a className="jetson-product-resource-card" href="https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20J601%20Carrier%20Board_V1.0_SCH_260612.pdf" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">SCH</span>
    <span className="jetson-product-resource-copy"><strong>Esquema da placa portadora</strong><small>Circuitos e roteamento de sinais da J601 V1.0</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
  <a className="jetson-product-resource-card" href="https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_J601.stp" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">3D</span>
    <span className="jetson-product-resource-copy"><strong>Modelo 3D da placa portadora</strong><small>Modelo STEP da placa interna para referência de integração</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
  <a className="jetson-product-resource-card" href="https://github.com/Seeed-Studio/Linux_for_Tegra" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">GIT</span>
    <span className="jetson-product-resource-copy"><strong>Código-fonte do Linux_for_Tegra</strong><small>Fontes do BSP e da árvore de dispositivos Seeed Jetson</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
  <a className="jetson-product-resource-card" href="https://files.seeedstudio.com/wiki/Seeed_Jetson/Seeed-NVIDIA_Jetson_Catalog_V1.4.pdf" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">PDF</span>
    <span className="jetson-product-resource-copy"><strong>Catálogo de produtos Jetson</strong><small>Explore os produtos Seeed NVIDIA Jetson</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
  <a className="jetson-product-resource-card" href="https://www.seeedstudio.com/blog/wp-content/uploads/2023/07/Seeed_NVIDIA_Jetson_Success_Cases_and_Examples.pdf" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">CASO</span>
    <span className="jetson-product-resource-copy"><strong>Casos de sucesso Jetson</strong><small>Exemplos de implantação em aplicações de IA na borda</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
  <a className="jetson-product-resource-card" href="https://files.seeedstudio.com/wiki/reComputer-Jetson/seeed_jetson_agx_new_series.pdf" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">PDF</span>
    <span className="jetson-product-resource-copy"><strong>Resumo do Jetson AGX</strong><small>Visão geral da plataforma Seeed Jetson AGX</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
</div>

## Suporte técnico e discussão sobre produtos


Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes formas de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível.

<div className="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" className="button_forum" aria-label="Seeed community forum"></a>
<a href="https://www.seeedstudio.com/contacts" className="button_email" aria-label="Contact Seeed support"></a>
</div>

<div className="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" className="button_discord" aria-label="Seeed Discord community"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion" aria-label="Wiki product discussion"></a>
</div>

</div>
