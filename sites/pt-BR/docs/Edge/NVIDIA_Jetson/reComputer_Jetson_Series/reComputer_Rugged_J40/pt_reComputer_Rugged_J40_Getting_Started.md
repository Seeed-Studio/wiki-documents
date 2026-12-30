---
description: O reComputer Rugged J40 combina um gabinete industrial robusto com módulos NVIDIA Jetson selecionáveis para IA na borda, robótica, visão e implantações em ambientes adversos.
title: Introdução ao uso da linha reComputer Rugged 
keywords:
  - reComputer Rugged
  - IP66
  - Jetson
  - Introdução
image: https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/0/100046979-gallery_img_2.jpg
slug: /jetson/recomputer_rugged_j401/getting_started
aliases:
  - /ai_robotics_recomputer_rugged_j40_getting_started
sku: 100046979,100002634
last_update:
  date: 10/22/2026
  author: Dayu,Dongxu Jin
createdAt: '2026-03-04'
updatedAt: '2026-10-22'
url: https://wiki.seeedstudio.com/pt-br/jetson/recomputer_rugged_j401/getting_started/
---

import JetsonProductDocNav from '@site/src/components/jetson/JetsonProductDocNav';
import {ruggedJ401DocNav} from '@site/src/data/jetson/productDocNavigation';

# Introdução ao uso da linha reComputer Rugged

<JetsonProductDocNav {...ruggedJ401DocNav} />

<div className="jetson-product-page">

<section className="jetson-product-hero">
  <div>
    <span className="jetson-product-eyebrow">Rugged Edge AI · NVIDIA Jetson</span>
    <h2>Implemente IA onde poeira, água e vibração fazem parte do trabalho</h2>
    <p>O reComputer Rugged J40 combina o desempenho do NVIDIA Jetson Orin com um gabinete sem ventoinha com classificação IP66 e conectividade M12 com trava. Ele é projetado para implantação confiável de IA de borda em veículos, em portos, em fazendas, no mar e em ambientes industriais.</p>
    <div className="jetson-product-actions">
      <a className="jetson-product-button" href="https://www.seeedstudio.com/reComputer-Rugged-J4012-p-6920.html" target="_blank" rel="noopener noreferrer">Obtenha o reComputer Rugged J4012 ↗</a>
      <a className="jetson-product-button jetson-product-button--secondary" href="#flash-jetpack">Comece com o JetPack ↓</a>
    </div>
  </div>
  <div className="jetson-product-hero-media">
    <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/0/100046979-gallery_img_2.jpg" alt="reComputer Rugged J40 industrial edge AI computer" />
  </div>
</section>

<div className="jetson-product-fact-grid">
  <div className="jetson-product-fact"><strong>IP66</strong><span>Vedado contra poeira e jatos de água de alta pressão</span></div>
  <div className="jetson-product-fact"><strong>Até 100 TOPS</strong><span>Desempenho de IA de borda com Jetson Orin NX 16GB</span></div>
  <div className="jetson-product-fact"><strong>4× PoE GbE</strong><span>Alimente e conecte câmeras IP industriais</span></div>
  <div className="jetson-product-fact"><strong>−20°C a 60°C</strong><span>Operação sem ventoinha com fluxo de ar de 0,7 m/s</span></div>
</div>

## Escolha sua configuração Jetson

Ambas as configurações usam o mesmo gabinete robusto e o mesmo conjunto de interfaces industriais. Escolha o módulo Jetson de acordo com a carga de trabalho de IA, a necessidade de memória e o orçamento de energia da sua implantação.

<div className="jetson-product-variant-grid">
  <article className="jetson-product-variant-card">
    <span className="jetson-product-variant-badge">Configuração de desempenho</span>
    <h3>reComputer Rugged J4012</h3>
    <p>Para visão com múltiplas câmeras, modelos de IA maiores e cargas de trabalho que se beneficiam de maior largura de banda de GPU e memória.</p>
    <div className="jetson-product-variant-metrics">
      <span>Jetson Orin NX</span>
      <span>16GB LPDDR5</span>
      <span>100 TOPS</span>
    </div>
  </article>
  <article className="jetson-product-variant-card">
    <span className="jetson-product-variant-badge">Configuração de eficiência</span>
    <h3>reComputer Rugged J3011</h3>
    <p>Para cargas de trabalho eficientes de percepção, monitoramento, telemetria e controle industrial com perfil de energia reduzido.</p>
    <div className="jetson-product-variant-metrics">
      <span>Jetson Orin Nano</span>
      <span>8GB LPDDR5</span>
      <span>40 TOPS</span>
    </div>
  </article>
</div>

## Por que o reComputer Rugged J40

<div className="jetson-product-feature-grid">
  <div className="jetson-product-feature"><strong>Conectividade M12 vedada</strong><span>Conectores com trava ajudam a manter energia, rede e E/S estáveis em instalações móveis e externas.</span></div>
  <div className="jetson-product-feature"><strong>Resfriamento passivo sem ventoinha</strong><span>Sem partes móveis de ventilador, reduzindo a necessidade de manutenção em ambientes empoeirados e permitindo operação silenciosa.</span></div>
  <div className="jetson-product-feature"><strong>E/S industrial</strong><span>CAN-FD isolado, RS-232/422/485 e E/S digitais conectam-se diretamente a sensores, atuadores e controladores.</span></div>
  <div className="jetson-product-feature"><strong>Rede pronta para câmeras</strong><span>Quatro portas PoE GbE simplificam sistemas com múltiplas câmeras ao transportar dados e energia pelo mesmo cabo.</span></div>
  <div className="jetson-product-feature"><strong>Expansão sem fio</strong><span>Slots M.2 Key E e Key B suportam expansão com Wi-Fi, Bluetooth, 5G e GPS.</span></div>
  <div className="jetson-product-feature"><strong>Implantação em veículos e ambientes externos</strong><span>Entrada de ampla faixa de tensão, resistência à vibração e gabinete IP66 adequam-se a AMRs, veículos, embarcações e equipamentos de campo.</span></div>
</div>

## Especificações

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr>
      <th colSpan={2}>Nome do produto</th>
      <th>reComputer Rugged J4012</th>
      <th>reComputer Rugged J3011</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td colSpan={2}>SKU</td>
      <td>100046979</td>
      <td>100002634</td>
    </tr>
    <tr>
      <td colSpan={2}>Módulo NVIDIA Jetson</td>
      <td>Orin NX 16GB</td>
      <td>Orin Nano 8GB</td>
    </tr>
    <tr>
      <td rowSpan={4}>Sistema de processamento</td>
      <td>Desempenho de IA</td>
      <td>100 TOPS</td>
      <td>40 TOPS</td>
    </tr>
    <tr>
      <td>GPU</td>
      <td>1024-core NVIDIA Ampere, 32 Tensor Cores</td>
      <td>1024-core NVIDIA Ampere, 32 Tensor Cores</td>
    </tr>
    <tr>
      <td>CPU</td>
      <td>8-core Arm Cortex-A78AE v8.2 64-bit, 2MB L2 + 4MB L3</td>
      <td>6-core Arm Cortex-A78AE v8.2 64-bit, 1.5MB L2 + 4MB L3</td>
    </tr>
    <tr>
      <td>Memória</td>
      <td>16GB 128-bit LPDDR5 @ 102.4 GB/s</td>
      <td>8GB 128-bit LPDDR5 @ 68 GB/s</td>
    </tr>
    <tr>
      <td rowSpan={2}>Armazenamento</td>
      <td>eMMC</td>
      <td colSpan={2}>—</td>
    </tr>
    <tr>
      <td>Expansão</td>
      <td colSpan={2}>M.2 Key M (2280) NVMe SSD — 128 GB incluído</td>
    </tr>
    <tr>
      <td rowSpan={8}>E/S</td>
      <td>Ethernet</td>
      <td colSpan={2}>4× GbE PoE PSE (802.3af, M12 à prova d'água) + 1× GbE (M12 à prova d'água)</td>
    </tr>
    <tr>
      <td>USB</td>
      <td colSpan={2}>4× USB 3.2 Type-A (M12 à prova d'água) + 1× USB 2.0/3.0 Type-C (gravação, tampa à prova d'água) + 1× USB Type-C (debug)</td>
    </tr>
    <tr>
      <td>Display</td>
      <td colSpan={2}>1× HDMI (tampa à prova d'água)</td>
    </tr>
    <tr>
      <td>CAN</td>
      <td colSpan={2}>2× CAN-FD (isolado, 120 Ω) via M12 A-code 8 pinos</td>
    </tr>
    <tr>
      <td>Serial</td>
      <td colSpan={2}>1× RS-232/422/485 via M12 A-code 8 pinos</td>
    </tr>
    <tr>
      <td>DI/DO</td>
      <td colSpan={2}>2× DI + 2× DO via M12 12 pinos / 8 pinos</td>
    </tr>
    <tr>
      <td>SIM</td>
      <td colSpan={2}>1× slot para cartão Nano SIM</td>
    </tr>
    <tr>
      <td>Antena</td>
      <td colSpan={2}>4× conectores de antena SMA à prova d'água</td>
    </tr>
    <tr>
      <td rowSpan={2}>Expansão</td>
      <td>M.2 Key E</td>
      <td colSpan={2}>Módulo Wi-Fi / Bluetooth (opcional)</td>
    </tr>
    <tr>
      <td>M.2 Key B</td>
      <td colSpan={2}>Módulo 5G / GPS (opcional)</td>
    </tr>
    <tr>
      <td rowSpan={2}>Energia</td>
      <td>Entrada</td>
      <td colSpan={2}>19–48 V DC via conector M12 B/A-code</td>
    </tr>
    <tr>
      <td>Consumo</td>
      <td colSpan={2}>Típico 25 W, fusível 10 A</td>
    </tr>
    <tr>
      <td rowSpan={6}>Ambiente</td>
      <td>Grau de proteção</td>
      <td colSpan={2}>IP66</td>
    </tr>
    <tr>
      <td>Temperatura de operação</td>
      <td colSpan={2}>−20°C a +60°C (com fluxo de ar de 0,7 m/s)</td>
    </tr>
    <tr>
      <td>Umidade</td>
      <td colSpan={2}>10–95% UR (sem condensação)</td>
    </tr>
    <tr>
      <td>Vibração</td>
      <td colSpan={2}>3 Grms @ 5–500 Hz, aleatório, 1 h/eixo</td>
    </tr>
    <tr>
      <td>Dimensões</td>
      <td colSpan={2}>210 mm × 190 mm × 95 mm</td>
    </tr>
    <tr>
      <td>Cor</td>
      <td colSpan={2}>Cinza-prata (estrutura intermediária prata, dissipador preto)</td>
    </tr>
    <tr>
      <td colSpan={2}>Certificação</td>
      <td colSpan={2}>CE, FCC, RoHS, REACH</td>
    </tr>
    <tr>
      <td colSpan={2}>Garantia</td>
      <td colSpan={2}>2 anos</td>
    </tr>
  </tbody>
</table>
</div>

## Visão geral de hardware

<div className="jetson-product-hardware-gallery">
  <figure>
    <img src="https://files.seeedstudio.com/wiki/rugged_J401/hardware_veiw1.png" alt="Side view of reComputer Rugged J40 showing its industrial connectors" />
    <figcaption>Vista lateral · Conexões de rede, USB, vídeo e antena</figcaption>
  </figure>
  <figure>
    <img src="https://files.seeedstudio.com/wiki/rugged_J401/hardware_veiw2.png" alt="Opposite side view of reComputer Rugged J40" />
    <figcaption>Vista lateral · Conexões de energia, serial, CAN e E/S digitais</figcaption>
  </figure>
  <figure>
    <img src="https://files.seeedstudio.com/wiki/rugged_J401/hardware_veiw3.png" alt="Bottom view of reComputer Rugged J40" />
    <figcaption>Vista inferior · Layout de montagem e do gabinete</figcaption>
  </figure>
</div>

### Indicadores LED

| LED | Cor | Status | Descrição |
| --- | --- | --- | --- |
| PWR | Verde | On | Dispositivo está ligado |
| PWR | Verde | Off | Dispositivo está desligado |
| ACT | Verde | Flashing | Atividade de acesso ao SSD |

Para pinagens de conectores, configuração de interfaces e instruções de expansão, continue para o [guia de hardware e E/S](/pt-br/jetson/recomputer_rugged_j401/hardware_and_interface_usage/).

## Gravar o JetPack {#flash-jetpack}

Siga o fluxo de trabalho na ordem. A estrutura numerada mantém a preparação do host, a operação em modo de recuperação e os comandos de terminal juntos em um só lugar.

<div className="jetson-product-step-flow">
<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">1</span>
  <div className="jetson-product-step-content">
    <h3>Escolha e baixe o BSP</h3>
    <p className="jetson-product-step-label">Etapa 1 · Faça corresponder a imagem exatamente à configuração do Jetson</p>

Baixe o BSP **JetPack 5.1.3 (L4T 35.5.0)** para o módulo Jetson instalado. Os nomes dos arquivos compactados mantêm o rótulo de versão `5.1`.

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr>
      <th>Produto / Módulo Jetson</th>
      <th>JetPack / L4T</th>
      <th>Download / Arquivo</th>
      <th>SHA-256</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>reComputer Rugged J4012<br />Orin NX 16GB</td>
      <td>5.1.3 / 35.5.0</td>
      <td style={{overflowWrap: 'anywhere'}}><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQCTCt8CNcDhSYb9sVlDWdTLAQWV47b54hu7OGhE-iy0J70?e=ujtu74" target="_blank" rel="noopener noreferrer">Download NX 16GB BSP ↗</a><br />mfi_recomputer-rugged-orin-nx-16g-j401-5.1-35.5.0-2026-04-01.tar.gz</td>
      <td style={{overflowWrap: 'anywhere'}}>78c6ad751ce9bd838fbb69d06e46f3c06f27c5d7ccde0530e0a186291880150a</td>
    </tr>
    <tr>
      <td>reComputer Rugged J3011<br />Orin Nano 8GB</td>
      <td>5.1.3 / 35.5.0</td>
      <td style={{overflowWrap: 'anywhere'}}><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQA4j5l0BMl2RbhGbHYtgPQIAc0Pm3deaM3xaxi8eIRE8mw?e=d29vR4" target="_blank" rel="noopener noreferrer">Download Nano 8GB BSP ↗</a><br />mfi_recomputer-rugged-orin-nano-8g-j401-5.1-35.5.0-2026-04-01.tar.gz</td>
      <td style={{overflowWrap: 'anywhere'}}>ca65466ccaf38e205fdf931a98ce7bb97b1b65a91f38cc69b284beafce099f33</td>
    </tr>
  </tbody>
</table>
</div>

No host Ubuntu, verifique o arquivo baixado com `sha256sum` e compare a saída completa com o valor correspondente acima:

```bash
# Orin NX 16GB (J4012)
sha256sum mfi_recomputer-rugged-orin-nx-16g-j401-5.1-35.5.0-2026-04-01.tar.gz

# Orin Nano 8GB (J3011)
sha256sum mfi_recomputer-rugged-orin-nano-8g-j401-5.1-35.5.0-2026-04-01.tar.gz
```

:::warning
Use a imagem que corresponda tanto à placa-carregadora Rugged quanto ao módulo Jetson instalado. Aguarde o término do download e confirme o SHA-256 antes de extrair o arquivo compactado.
:::

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">2</span>
  <div className="jetson-product-step-content">
    <h3>Prepare o Equipamento</h3>
    <p className="jetson-product-step-label">Etapa 2 · Configure o host Ubuntu e os cabos</p>

Prepare os seguintes itens antes de desconectar ou energizar o dispositivo:

- reComputer Rugged J4012 ou J3011
- Fonte de alimentação CC de 19–48 V
- PC host físico com Ubuntu 20.04 para estes pacotes JetPack 5.1.3
- Cabo de dados USB Type-C para gravação
- Monitor externo e cabo HDMI
- Teclado e mouse

:::tip
Use um host Ubuntu físico sempre que possível. O passthrough USB em uma máquina virtual pode interromper o processo de gravação.
:::

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">3</span>
  <div className="jetson-product-step-content">
    <h3>Entrar no Modo Force Recovery</h3>
    <p className="jetson-product-step-label">Etapa 3 · Conecte a porta DEVICE e verifique o ID USB</p>

<img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/rugged_J401/1.jpg" alt="Botão de recuperação e porta DEVICE usados para gravar o reComputer Rugged J40" />

1. Conecte um cabo de dados USB Type-C entre a porta **DEVICE** e o host Ubuntu.
2. Pressione e segure o botão **REC**.
3. Mantendo o **REC** pressionado, conecte a fonte de alimentação para ligar o dispositivo.
4. Solte o botão **REC**.
5. No host Ubuntu, verifique se o Jetson foi detectado:

```bash
lsusb
```

Saída esperada por configuração:

| Produto | Módulo Jetson | ID USB esperado |
| --- | --- | --- |
| reComputer Rugged J4012 | Orin NX 16GB | `0955:7323 NVidia Corp` |
| reComputer Rugged J3011 | Orin Nano 8GB | `0955:7523 NVidia Corp` |

Se o ID esperado não aparecer, reconecte o cabo USB, tente outra porta USB do host e repita a sequência de recuperação antes de continuar.

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">4</span>
  <div className="jetson-product-step-content">
    <h3>Extrair e Gravar a Imagem</h3>
    <p className="jetson-product-step-label">Etapa 4 · Execute o pacote de gravação em massa a partir do host Ubuntu</p>

Altere para o diretório que contém a imagem baixada e extraia o arquivo compactado para o seu módulo:

```bash
cd <path-to-image>
# Orin NX 16GB (J4012)
sudo tar xpf mfi_recomputer-rugged-orin-nx-16g-j401-5.1-35.5.0-2026-04-01.tar.gz

# Orin Nano 8GB (J3011): use this archive instead
# sudo tar xpf mfi_recomputer-rugged-orin-nano-8g-j401-5.1-35.5.0-2026-04-01.tar.gz
```

Entre no diretório BSP extraído que contém `tools/kernel_flash/l4t_initrd_flash.sh` e inicie a gravação. Substitua `<extracted-bsp-directory>` pelo nome real desse diretório:

```bash
cd <extracted-bsp-directory>
sudo ./tools/kernel_flash/l4t_initrd_flash.sh \
  --flash-only --massflash 1 --network usb0 --showlogs
```

Aguarde até que o terminal informe que a gravação foi concluída com sucesso. Em seguida, desconecte o cabo USB, desligue e ligue novamente o reComputer, conecte o monitor e os dispositivos de entrada e conclua a configuração inicial do Ubuntu.

  </div>
</section>
</div>

:::tip Opcional: Explore Outras Placas-carregadoras Jetson
Após concluir a configuração, você pode explorar downloads de firmware e instruções de gravação para outras placas-carregadoras Jetson da Seeed.

<div className="jetson-product-actions">
  <a className="jetson-product-button jetson-product-button--secondary" href="/pt-br/flash/jetpack_to_selected_product/" target="_blank" rel="noopener noreferrer">Navegar por Outros Guias de Gravação Jetson ↗</a>
</div>

:::

## Aplicações {#applications}

Explore exemplos de aplicação que combinam o hardware reComputer Rugged J40 com fluxos de trabalho de IA de borda implantáveis. Novos exemplos podem ser adicionados a esta coleção à medida que se tornarem disponíveis.

<div className="jetson-product-application-grid">
  <article className="jetson-product-application-card">
    <a className="jetson-product-application-cover" href="/pt-br/jetson/recomputer_rugged_j401/industrial_vision/" aria-label="Abrir a aplicação Industrial Forklift Vision">
      <img src="https://files.seeedstudio.com/wiki/rugged/rugged_banner.png" alt="Aplicações de visão para empilhadeiras industriais com tecnologia reComputer Rugged J401" />
    </a>
    <div className="jetson-product-application-body">
      <div className="jetson-product-application-labels" aria-label="Recursos da aplicação">
        <span>Detecção</span>
        <span>Benchmark de Inferência</span>
      </div>
      <h3><a href="/pt-br/jetson/recomputer_rugged_j401/industrial_vision/">Industrial Forklift Vision</a></h3>
      <p>Implemente detecção com múltiplas câmeras, alerta de profundidade, monitoramento do motorista, rastreamento de alvos e cargas de trabalho de inferência Jetson medidas no reComputer Rugged J401.</p>
    </div>
  </article>
</div>

## Recursos

Use estes arquivos para integração mecânica, revisão de projeto da placa-carregadora, desenvolvimento de BSP e seleção da plataforma Jetson.

<div className="jetson-product-resource-grid">
  <a className="jetson-product-resource-card" href="https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_rugged_J401_datasheet.pdf" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">PDF</span>
    <span className="jetson-product-resource-copy"><strong>Ficha Técnica do Produto</strong><small>Especificações elétricas, mecânicas e ambientais</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
  <a className="jetson-product-resource-card" href="https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20Rugged%20J401%20Carrier%20Board%20V1.1_SCH.pdf" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">SCH</span>
    <span className="jetson-product-resource-copy"><strong>Esquemático da Placa-carregadora</strong><small>Revise os circuitos e o roteamento de sinais da placa-carregadora</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
  <a className="jetson-product-resource-card" href="https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20Rugged%20J401%20PSE%20Board%20V1.1_SCH.pdf" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">PSE</span>
    <span className="jetson-product-resource-copy"><strong>Esquemático da Placa PSE</strong><small>Referência de projeto de circuito de alimentação PoE</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
  <a className="jetson-product-resource-card" href="https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_Rugged_asm.stp" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">3D</span>
    <span className="jetson-product-resource-copy"><strong>Modelo Mecânico 3D</strong><small>Montagem STEP para planejamento de instalação e gabinete</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
  <a className="jetson-product-resource-card" href="https://github.com/Seeed-Studio/Linux_for_Tegra" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">GIT</span>
    <span className="jetson-product-resource-copy"><strong>Código-fonte do Linux_for_Tegra</strong><small>Códigos-fonte do BSP Jetson da Seeed e recursos de personalização</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
  <a className="jetson-product-resource-card" href="https://files.seeedstudio.com/products/NVIDIA/NVIDIA-Jetson-Devices-and-carrier-boards-comparision.pdf" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">CMP</span>
    <span className="jetson-product-resource-copy"><strong>Comparação de Dispositivos Jetson</strong><small>Compare módulos Jetson e plataformas de placa-carregadora da Seeed</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
</div>

## Suporte Técnico e Discussão de Produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte para garantir que sua experiência com nossos produtos seja a mais tranquila possível.

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion"></a>
</div>

</div>
