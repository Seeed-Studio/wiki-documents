---
description: "Terminal multimídia reTerminal D1001 equipado com ESP32-P4 (32 MB de PSRAM/Flash) + ESP32-C6 SDIO Wi-Fi 6/BLE, tela sensível ao toque MIPI-DSI de 8 polegadas e 800x1280, câmera SC2356 e áudio ES8311/ES7210."
title: Primeiros passos com o reTerminal D1001
image: https://files.seeedstudio.com/wiki/reTerminal_d10xx/1-reTeriminal-D1001.webp
slug: /getting_started_with_reterminal_d1001
sku: 100058144
sidebar_position: 2
last_update:
  date: 12/29/2026
  author: Nemo
createdAt: '2026-03-06'
updatedAt: '2026-12-29'
url: https://wiki.seeedstudio.com/pt-br/getting_started_with_reterminal_d1001/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Primeiros passos com o reTerminal D1001

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/1-reTeriminal-D1001.jpg" style={{width:800, height:'auto'}}/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/catalogsearch/result/?q=D1001" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Adquira agora 🖱️</font></span></strong>
    </a>
</div><br />

:::note Revisão de hardware V2.0
As novas remessas do reTerminal D1001 usam a revisão de hardware V2.0, que atualiza a implementação do ESP32-P4 para **ESP32-P4NRW32X (revisão de chip v3.2)** e adiciona um **medidor de carga da bateria BQ27220**. A plataforma sem fio ESP32-C6, a tela sensível ao toque de 8 polegadas, a câmera e a arquitetura de áudio permanecem inalteradas. Os firmwares V1.0 e V2.0 **não são intercambiáveis** — identifique a revisão do seu hardware antes de compilar ou gravar o firmware. Consulte [Identifique a revisão do seu hardware](#identifique-a-revisão-do-seu-hardware-v10-vs-v20), [Revisão de hardware V2.0](#revisão-de-hardware-v20) e [Medidor de carga da bateria (V2.0)](#medidor-de-carga-da-bateria-v20) para obter detalhes.
:::

## Apresentação do produto

### Visão geral
O reTerminal D1001 é um terminal inteligente de interação com tela grande, equipado com o mais recente chip de alto desempenho **ESP32-P4** da Espressif. Projetado para cenários de aplicação AIoT que exigem exibição gráfica de alto desempenho, processamento de vídeo e interação por voz, ele aproveita o poderoso processador RISC-V de dois núcleos de 400 MHz do ESP32-P4 e suas diversas interfaces periféricas multimídia para lidar facilmente com tarefas complexas de computação de borda e multimídia.

### Principais recursos
*   **Processamento poderoso para interfaces ricas**: Equipado com o ESP32-P4, um processador RISC-V de 32 bits e dois núcleos com 32 MB de PSRAM, este dispositivo oferece o desempenho necessário para interfaces com muitos elementos gráficos, interação fluida em tempo real e mais aplicações de borda.
*   **Conectividade sem fio integrada**: A comunicação sem fio é fornecida por um ESP32-C6 integrado, com suporte a Wi-Fi 6, Bluetooth 5 (LE) e 802.15.4 (Zigbee/Thread/Matter). O processador principal se comunica com o subsistema de conectividade por meio de uma interface SDIO, permitindo conexões sem fio confiáveis para dispositivos conectados e aplicações IoT.
*   **Expansão celular pronta para uso em campo**: Equipado com um slot mPCIe integrado que suporta sinais USB 2.0, o dispositivo permite conectividade 4G LTE integrada para conexões confiáveis em ambientes remotos. É ideal para implantações em campo, monitoramento remoto e aplicações de borda sempre conectadas, nas quais a comunicação sem fio estável é essencial.
*   **Tela sensível ao toque de 8 polegadas com amplo suporte a HMI**: A tela LCD capacitiva de 8 polegadas e 800 × 1280, controlada por MIPI-DSI e compatível com os modos retrato e paisagem, oferece espaço para criar painéis de dados bem elaborados, painéis de controle inteligentes e outros dispositivos embarcados com foco na interface do usuário.
*   **Interface de câmera para desenvolvimento de visão computacional**: Com uma câmera MIPI-CSI baseada no sensor SC2356 e suporte a até 1600 × 1200 a 30 fps, a plataforma está pronta para captura de imagens, visualização ao vivo e desenvolvimento de visão computacional embarcada assim que sai da caixa.
*   **Recursos de voz e áudio**: Dois microfones e um alto-falante integrado permitem entrada de voz, captura e reprodução de som. Com o cancelamento de eco suportado pelo ADC de áudio ES7210, o sistema ajuda a proporcionar uma captura de voz mais clara para assistentes de IA e aplicações com recursos de voz.

### Especificações de hardware

| Categoria | Parâmetro | Descrição |
| :--- | :--- | :--- |
| **Básico** | Processador | ESP32-P4NRW32X (V2.0, revisão de chip v3.2) / ESP32-P4NRW32 (V1.0), ambos com 32 MB de PSRAM |
| | SoC sem fio | ESP32-C6 |
| | Armazenamento | Flash QSPI de 32 MB, suporte a cartão Micro SD |
| **Tela** | Tamanho | 8” |
| | Resolução | 800×1280 |
| | Luminância (cd/㎡) | 250 |
| | Ângulo de visão ideal (posição do relógio) | TODOS |
| | Interface | MIPI-DSI |
| | CI controlador | 9365DA-H3 |
| | Tipo de toque | Toque capacitivo |
| | CI de toque | GSL3670 |
| | Orientação | Suporte à rotação entre retrato e paisagem |
| **Câmera** | Sensor | SC2356 |
| | Tamanho da matriz ativa | 1608×1208 |
| | Taxa máxima de quadros | (1600*1200) 30 fps 10 bits |
| | Interface | MIPI-CSI |
| **Áudio** | Microfone | Dois microfones |
| | Alto-falante | 2W@8Ω NS4150B |
| | CI de áudio | Codec: ES8311 <br /> ADC de áudio: ES7210 |
| **Comunicação sem fio** | Wi-Fi | Wi-Fi 6 (2,4 GHz) |
| | BLE | Bluetooth 5 (LE) |
| | Celular | Mini-PCIe para 4G (opcional) |
| | Antena | Antena integrada e antena externa |
| **Alimentação** | Bateria | 2500 mAh |
| | Monitoramento da bateria | Divisor VBAT com ADC comutado (V1.0) / medidor de carga BQ27220 com resistor shunt de 10 mΩ e NTC (V2.0) |
| | Entrada de alimentação | USB Type-C 5 V |
| **Outros** | RTC | PCF8563T (suporta ativação por interrupção temporizada) |
| | Sensor de movimento | LSM6DS3TR de seis eixos |

### Identifique a revisão do seu hardware (V1.0 vs V2.0)

As revisões de hardware V1.0 e V2.0 **não são compatíveis com o mesmo firmware**: tanto a revisão do chip ESP32-P4 (v3.2) quanto o hardware de monitoramento da bateria são diferentes, portanto cada revisão exige uma compilação e configuração de firmware separadas e uma versão correspondente do ESP-IDF/esptool.

**Método 1 — Etiqueta de número de série no dispositivo**

Verifique a etiqueta de número de série na parte traseira do dispositivo. O formato do número de série é `100058144YYWWxxxxx` (SKU `100058144` + ano com 2 dígitos + semana com 2 dígitos).

- Exemplo: `100058144264800003` → ano `26` (2026), semana `48`.
- **Semana 48 de 2026 ou posterior** (`YYWW >= 2648`, por exemplo, `2648`–`2653` ou qualquer `27xx` e posterior) = **V2.0**.
- **Anterior à semana 48 de 2026** (`YYWW < 2648`) = **V1.0**.

**Método 2 — Leia a revisão do chip ESP32-P4 com o esptool**

Execute `esptool chip_id` (ou `esptool.py --port <PORT> chip_id`) e verifique a revisão do chip ESP32-P4 informada:

- **revisão de chip v3.2** = **V2.0**.
- Revisão de chip anterior = **V1.0**.

### Revisão de hardware V2.0

A revisão de hardware V2.0 atualiza a implementação do ESP32-P4 para **ESP32-P4NRW32X (revisão de chip v3.2)** e adiciona suporte ao medidor de carga da bateria. A plataforma sem fio ESP32-C6FH4, a tela, a câmera e a arquitetura de áudio são mantidas.

| Área | Alteração na V2.0 |
| :--- | :--- |
| Processador principal | Atualizado para ESP32-P4NRW32X, revisão de chip v3.2. |
| Alimentação do processador | Adaptados os pinos 54 (VDD_HP_1) e 77 (VDD_DCDCC), incluindo o desacoplamento local. |
| Realimentação DC-DC | Componentes instalados na rede de realimentação: R11/R12 = 499 kΩ, 1%; C15 = 22 pF. |
| Monitoramento da bateria | Substituído o divisor VBAT com ADC comutado por um medidor de carga BQ27220. |
| Medição de corrente | Adicionado um resistor shunt de 10 mΩ (R142). |
| Temperatura da bateria | Adicionado um NTC NCP15XH103F03RC conectado à entrada BIN do medidor de carga. |
| Interface do medidor de carga | SDA/SCL do BQ27220 conectados a GPIO20/GPIO21 no barramento I²C compartilhado. |
| Clock da câmera | Atualizada a área de montagem de X5; sem alteração funcional. |
| Documentos de projeto | Atualizados o diagrama de blocos, a árvore I²C e a árvore de alimentação. |
| Compatibilidade de firmware | Os firmwares V1.0 e V2.0 não são intercambiáveis; use compilações separadas e versões correspondentes do ESP-IDF/esptool. |

**Nota de integração:** O medidor de carga compartilha o barramento I²C principal com os codecs de áudio, o RTC, a IMU e o expansor de E/S. Seu sinal GPOUT é encaminhado ao ponto de teste TP28 e não está conectado diretamente a um GPIO do ESP32-P4 na V2.0.

### Medidor de carga da bateria (V2.0)

- **Medidor de carga**: BQ27220 (U4, BQ27220YZFR).
- **Medição de corrente**: resistor shunt R142 de 10 mΩ.
- **Temperatura da bateria**: NTC NCP15XH103F03RC (R143), conectado à entrada BIN do medidor de carga.
- **Barramento e pinos**: O medidor de carga se conecta ao barramento I²C principal em **GPIO20 (SDA)** e **GPIO21 (SCL)**. O mesmo barramento também conecta ES8311, ES7210, PCF8563, LSM6DS3TR-C e o expansor de E/S, portanto não é um barramento dedicado ao medidor de carga.
- **Interrupção**: GPOUT é encaminhado apenas ao ponto de teste TP28 e não está conectado a um GPIO do ESP32-P4 na V2.0.

:::note
Detalhes do firmware, como a inicialização do driver do medidor de carga, a configuração dos parâmetros da bateria e o comportamento de aviso ou desligamento por bateria fraca, dependem da versão do software. Consulte o repositório de firmware para conhecer o comportamento suportado.
:::

### Visão geral do hardware
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/hardware.webp" style={{width:800, height:'auto'}}/></div>

### Aplicações
*   **Central de casa inteligente**: Um dispositivo HMI completo para gerenciar sistemas de iluminação, segurança e automação residencial.
*   **Sistemas de interfone com vídeo**: Comunicação visual em tempo real para entradas inteligentes, campainhas e controle de acesso.
*   **Assistentes de IA interativos**: Telas inteligentes com recursos de voz que oferecem retorno visual intuitivo e controle responsivo.
*   **Painéis de dados industriais**: Terminais profissionais de monitoramento para acompanhamento de equipamentos em tempo real e visualização de dados comerciais.
*   **Terminais de visão computacional de borda**: Soluções compactas para captura de imagens, digitalização e quiosques interativos de varejo.


## Primeiros passos com o ESP-IDF

Esta seção orienta você na configuração do ambiente de desenvolvimento e na execução do firmware de demonstração de fábrica. As revisões de hardware V1.0 e V2.0 **não são compatíveis com o mesmo firmware** — elas usam versões diferentes do ESP-IDF, ramificações diferentes de firmware e compilações separadas. Primeiro, identifique a revisão do seu hardware (consulte [Identifique a revisão do seu hardware](#identifique-a-revisão-do-seu-hardware-v10-vs-v20)) e siga a seção correspondente à sua revisão.

<div class="table-center">

| Revisão de hardware | Revisão do chip ESP32-P4 | Versão do ESP-IDF | Ramificação do firmware | Firmware ESP32-P4 pré-compilado |
| :--- | :--- | :--- | :--- | :--- |
| V1.0 | Anterior à v3.2 | v5.4.2+ | `main` | `firmware/reTerminal_D1001_esp32p4_factory_firmware_2025_12_17_01.bin` (imagem destinada às versões v0.1–v1.99) |
| V2.0 | v3.2 | v6.1 | `feat/idf-v6.1` | Não utilizável (imagem destinada apenas às versões v0.1–v1.99) — compile a partir do código-fonte |

</div>

### Instale o ESP-IDF Installation Manager e a extensão do VS Code

Esta etapa é igual para V1.0 e V2.0. Escolha a versão do ESP-IDF indicada para a revisão do seu hardware na tabela acima.

**Etapa 1. Instale o ESP-IDF**

Use a ferramenta de instalação multiplataforma mais recente da Espressif, o **ESP-IDF Installation Manager**.

1.  **Baixe o ESP-IDF**: Acesse a [página de download do gerenciador de instalação do ESP-IDF](https://dl.espressif.cn/dl/eim/), selecione a aba **Offline Installer**, escolha a versão **Windows** e clique em **Download** para obter os arquivos `.zst` e `.exe`.

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/1.png" alt="ESP-IDF Installation Manager download page" style={{width:600, height:'auto'}}/></div>
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/2.png" alt="ESP-IDF Installation Manager offline installer download" style={{width:600, height:'auto'}}/></div>

2.  **Instale a partir do arquivo**: Execute o instalador (`eim-gui-windows-x64.exe`), selecione **Install from Archive** (o pacote offline será detectado automaticamente), escolha um caminho de instalação (recomenda-se o padrão; evite caracteres chineses ou espaços) e clique em **Start Installation**.

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/3.png" alt="Select Install from Archive in the installer" style={{width:800, height:'auto'}}/></div>
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/4.png" alt="Choose the installation path and start installation" style={{width:800, height:'auto'}}/></div>
3.  **Conclua a instalação**: Ao terminar, clique em **Install Driver** para concluir a configuração.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/0_5.png" alt="Install the driver after ESP-IDF installation" style={{width:800, height:'auto'}}/></div>

**Etapa 2. Instale o Visual Studio Code e a extensão ESP-IDF**

1.  Baixe e instale o [Visual Studio Code](https://code.visualstudio.com/).
    *   Durante a instalação, recomenda-se marcar **"Add 'Open with Code' action to Windows Explorer file context menu"** para abrir rapidamente as pastas dos projetos.
2.  Abra o VS Code e clique no ícone **Extensions** na barra lateral (ou use `Ctrl + Shift + X`) para abrir a visualização de extensões.
3.  Digite `ESP-IDF` na caixa de pesquisa, encontre a extensão **ESP-IDF** e clique em **Install**.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/5.png" alt="Install the ESP-IDF extension in VS Code" style={{width:600, height:'auto'}}/></div>

### Hardware V1.0 (ESP-IDF v5.4.2)

#### V1.0: Obtenha o repositório do firmware

Baixe o repositório oficial do reTerminal D1001 no GitHub. O hardware V1.0 usa o ESP-IDF **v5.4.2+** e a ramificação **`main`**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/6.png" alt="Download the reTerminal-D1001 repository" style={{width:800, height:'auto'}}/></div>

<div align="center">
<a href="https://github.com/Seeed-Studio/reTerminal-D1001" target="_blank">
<p style={{textAlign: 'center'}}><button type="button" className="download" style={{backgroundColor: '#00A418', borderRadius: '8px', border: 'none', color: '#fff', padding: '12px 24px', textAlign: 'center', textDecoration: 'none', display: 'inline-block', fontSize: '16px', margin: '4px 2px', cursor: 'pointer'}}>Clique aqui para baixar</button></p>
</a>
</div>

:::note
A ramificação `main` também inclui um binário pré-compilado do firmware de fábrica do ESP32-P4, [firmware/reTerminal_D1001_esp32p4_factory_firmware_2025_12_17_01.bin](https://github.com/Seeed-Studio/reTerminal-D1001/blob/main/firmware/reTerminal_D1001_esp32p4_factory_firmware_2025_12_17_01.bin) (cabeçalho da imagem: revisões v0.1–v1.99 do chip ESP32-P4; tabela de partições em `0x8000`). As etapas abaixo compilam o firmware a partir do código-fonte.
:::

#### V1.0: Compile e grave o firmware de demonstração

1.  **Abra o projeto**: Use o VS Code para abrir a pasta clonada `reTerminal-D1001`.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/7.png" alt="Open the reTerminal-D1001 folder in VS Code" style={{width:600, height:'auto'}}/></div>

    :::tip
    Certifique-se de abrir o diretório `examples/factory_firmware` dentro do projeto. Abrir o diretório raiz pode causar falhas de compilação.
    :::

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/8.png" alt="Select the examples/factory_firmware folder" style={{width:800, height:'auto'}}/></div>
2.  **Defina o chip de destino**:
    *   Na barra de status na parte inferior do VS Code, selecione `esp32p4` como chip de destino.
    *   Ou execute no terminal: `idf.py set-target esp32p4`.
3.  **Selecione o modo de gravação**:
    *   Selecione o modo de gravação correto antes de gravar.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/uart.jpg" alt="ESP-IDF flashing mode selection in VS Code" style={{width:800, height:'auto'}}/></div>
4.  **Compile, grave e monitore**:
    *   Conecte o dispositivo ao computador via USB Type-C.
    *   Clique no botão **"Flash" (ícone de chama)** na barra de status do VS Code para compilar, gravar e iniciar o monitor em uma única etapa.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/9.jpg" alt="ESP-IDF Flash button in the VS Code status bar" style={{width:800, height:'auto'}}/></div>

### Hardware V2.0 (ESP-IDF v6.1)

:::warning
Use o ESP-IDF **v6.1** com a ramificação **`feat/idf-v6.1`** para o hardware V2.0 (revisão v3.2 do chip ESP32-P4). Não grave o firmware V1.0 no hardware V2.0.
:::

#### V2.0: Obtenha o repositório do firmware

A [ramificação principal](https://github.com/Seeed-Studio/reTerminal-D1001/tree/main) (README: ESP-IDF `v5.4.2`) não inclui suporte à revisão 3.x do ESP32-P4. Para o hardware V2.0, faça o checkout da **[ramificação feat/idf-v6.1](https://github.com/Seeed-Studio/reTerminal-D1001/tree/feat/idf-v6.1)** (38 commits à frente de `main`; inclui suporte à revisão 3.x do ESP32-P4 e move a tabela de partições para `0x9000` para acomodar o bootloader maior da revisão 3.x) e compile [examples/factory_firmware](https://github.com/Seeed-Studio/reTerminal-D1001/tree/feat/idf-v6.1/examples/factory_firmware) a partir do código-fonte.

:::note
O arquivo pré-compilado [firmware/reTerminal_D1001_esp32p4_factory_firmware_2025_12_17_01.bin](https://github.com/Seeed-Studio/reTerminal-D1001/blob/feat/idf-v6.1/firmware/reTerminal_D1001_esp32p4_factory_firmware_2025_12_17_01.bin) presente em ambas as ramificações é o mesmo, e o cabeçalho de sua imagem é destinado apenas às revisões **v0.1–v1.99** do chip ESP32-P4 (tabela de partições em `0x8000`). Ele **não pode ser usado no hardware V2.0 (revisão v3.2 do chip)**.
:::

<div align="center">
<a href="https://github.com/Seeed-Studio/reTerminal-D1001/tree/feat/idf-v6.1" target="_blank">
<p style={{textAlign: 'center'}}><button type="button" className="download" style={{backgroundColor: '#00A418', borderRadius: '8px', border: 'none', color: '#fff', padding: '12px 24px', textAlign: 'center', textDecoration: 'none', display: 'inline-block', fontSize: '16px', margin: '4px 2px', cursor: 'pointer'}}>Clique aqui para baixar</button></p>
</a>
</div>

#### V2.0: Compile e grave o firmware de demonstração

<Tabs>
<TabItem value="gui" label="VS Code / Extensão ESP-IDF" default>

1.  **Abra o projeto**: Use o VS Code para abrir a pasta clonada `reTerminal-D1001` (na ramificação `feat/idf-v6.1`).
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/7.png" alt="Open the reTerminal-D1001 folder in VS Code" style={{width:600, height:'auto'}}/></div>

    :::tip
    Certifique-se de abrir o diretório `examples/factory_firmware` dentro do projeto. Abrir o diretório raiz pode causar falhas de compilação.
    :::

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/8.png" alt="Select the examples/factory_firmware folder" style={{width:800, height:'auto'}}/></div>
2.  **Defina o chip de destino**:
    *   Na barra de status na parte inferior do VS Code, selecione `esp32p4` como chip de destino.
    *   Ou execute no terminal: `idf.py set-target esp32p4`.
3.  **Selecione o modo de gravação**:
    *   Selecione o modo de gravação correto antes de gravar.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/uart.jpg" alt="ESP-IDF flashing mode selection in VS Code" style={{width:800, height:'auto'}}/></div>
4.  **Compile, grave e monitore**:
    *   Conecte o dispositivo ao computador via USB Type-C.
    *   Clique no botão **"Flash" (ícone de chama)** na barra de status do VS Code para compilar, gravar e iniciar o monitor em uma única etapa.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/9.jpg" alt="ESP-IDF Flash button in the VS Code status bar" style={{width:800, height:'auto'}}/></div>

</TabItem>
<TabItem value="cli" label="CLI">

**Etapa 1.** Instale o conjunto de ferramentas ESP-IDF v6.1 para `esp32p4` e exporte o ambiente em cada novo terminal:

```powershell
<IDF_PATH>\install.ps1 esp32p4
<IDF_PATH>\export.ps1
```

:::tip
Se o download do conjunto de ferramentas pelo GitHub for interrompido, baixe o arquivo `riscv32-esp-elf` pelo espelho da Espressif (`https://dl.espressif.cn`).
:::

**Etapa 2.** Clone a ramificação `feat/idf-v6.1` e acesse o exemplo de firmware de fábrica:

```powershell
git clone -b feat/idf-v6.1 https://github.com/Seeed-Studio/reTerminal-D1001.git
cd reTerminal-D1001\examples\factory_firmware
```

**Etapa 3.** Defina o destino e compile:

```powershell
idf.py set-target esp32p4
idf.py build
```

Se a compilação falhar com `ninja: fatal: CreateProcess: The parameter is incorrect. (is the command line too long?)`, reconfigure usando arquivos de resposta e compile novamente:

```powershell
idf.py -DCMAKE_NINJA_FORCE_RESPONSE_FILE=ON reconfigure
idf.py build
```

Se a compilação falhar intermitentemente com `Unable to parse section info file` ou `Expected 'In archive'`, execute `idf.py build` novamente.

**Etapa 4.** Confirme se a placa conectada é detectada e informa a revisão esperada do chip:

```powershell
python -m esptool --port <PORT> flash-id
```

O hardware V2.0 informa `ESP32-P4 (revision v3.2)`.

**Passo 5.** Grave o resultado da compilação da pasta `build`:

```powershell
cd build
python -m esptool --chip esp32p4 --port <PORT> -b 460800 --before default_reset --after hard_reset write-flash --flash-mode dio --flash-size 16MB --flash-freq 80m "@flash_args"
```

:::note
No Windows PowerShell 5.1, mantenha as aspas em torno de `@flash_args`; sem elas, o PowerShell o interpreta como uma variável de splatting.
:::

O arquivo `flash_args` na pasta `build` lista as imagens e os deslocamentos:

<div class="table-center">

| Arquivo | Deslocamento na memória flash | Descrição |
| :--- | :--- | :--- |
| `bootloader/bootloader.bin` | `0x2000` | Carregador de inicialização de segundo estágio |
| `partition_table/partition-table.bin` | `0x9000` | Tabela de partições |
| `esp_brookesia_demo.bin` | `0x10000` | Aplicativo de demonstração de fábrica |
| `storage.bin` | `0x910000` | Partição de armazenamento SPIFFS de 4 MB |

</div>

- Pela conexão USB-Serial/JTAG, `--before default_reset` entra automaticamente no modo de download; não é necessário usar o botão BOOT nem seguir uma sequência de alimentação.
- O comando apaga e regrava apenas as quatro regiões listadas acima. Ele não apaga toda a memória flash (não usa `--erase-all`) e não atualiza o firmware do coprocessador ESP32-C6.
- A gravação a 460800 baud leva cerca de 1 a 2 minutos.

**Passo 6.** Após a reinicialização da placa, abra um terminal serial a 115200 baud para ver o registro de inicialização.

</TabItem>
</Tabs>

#### V2.0: Saída esperada

```text title="Expected serial output"
I (3703) ESP32_P4_EV: Install JD9365 LCD control panel
I (3725) ESP32_P4_EV: LCD panel hw reset
I (3860) jd9365_8: LCD ID: 93 65 04
I (4410) ESP32_P4_EV: Display initialized
I (5452) gsl3670: load fw success
I (5563) main: Touch input poll and display refresh set to 10 ms
I (5563) ESP32_P4_EV: Setting RGB led: r, 0%
```

Os seguintes avisos de inicialização foram observados no hardware V2.0 e não afetam a inicialização:

- `ledc: GPIO 14/22/36/23 is not usable, maybe conflict with others`
- `jd9365_8: swap_xy is not supported` / `jd9365_8: mirror is not supported`
- `gsl3670: startup_chip failed read 0xb0 = 5a,5a,5a,5a` (seguido de `gsl3670: load fw success`)

### Experimente os recursos da demonstração
Após a gravação bem-sucedida do firmware, o dispositivo será reiniciado automaticamente. Você pode interagir com o dispositivo da seguinte forma:

*   **Controle de alimentação e tela**: Mantenha o botão verde pressionado por mais de 3 segundos para ligar. Pressione o botão brevemente para desligar a tela e pressione-o novamente para ativá-la.
*   **Interação fluida com a interface**: Experimente transições de deslizamento e animações de abertura de aplicativos fluidas.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/UI.gif" style={{width:300, height:'auto'}}/></div>
*   **Visualização da câmera**: Abra o aplicativo de câmera para ver imagens em tempo real.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/10.jpg" style={{width:300, height:'auto'}}/></div>
*   **Demonstração dos sensores**: Gire o dispositivo para observar o efeito de rotação automática da tela ou verificar outros dados dos sensores.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/sensor.gif" style={{width:300, height:'auto'}}/></div>


## Recursos

*   **Documentos de hardware**:
    *   [Esquema e PCB da placa principal reTerminal D1001 V1.0 ](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/reTerminal_D1001_main_board_V1.0_SCH&PCB_260715.zip)
    *   [ Esquema do reTerminal D1001 (PDF) ](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/reTerminal_D1001_260715.pdf)
    *   [Arquivo STP do modelo 3D externo completo](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/D1001_asm.stp)
*   **Folhas de dados**:
    *   [Folha de dados do ESP32-P4NRW32](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/Espressif_ESP32-P4NRW32_Datasheet.pdf)
    *   [Folha de dados do ESP32-C6](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/esp32-c6_datasheet_en.pdf)
    *   [Folha de dados da tela (GJX080C13-31BY)](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/GangJingXin_GJX080C13-31BY_Datasheet.pdf.pdf)
    *   [Folha de dados do sensor IMU (LSM6DS3TR)](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/ST_LSM6DS3TR_Datasheet.pdf)
    *   [Folha de dados do módulo de câmera (SC2356)](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/ZD2481-D1001-V2.0_Datasheet.pdf)

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes formas de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
