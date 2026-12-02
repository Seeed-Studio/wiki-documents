---
description: Configure o espaço de trabalho Zephyr para o Wio-LR2021 Dev Kit, instale o SDK e compile, grave e execute o primeiro exemplo.
title: Desenvolva com Zephyr no Wio-LR2021 Dev Kit
keywords:
  - Wio-LR2021
  - Zephyr
  - ESP32-S3
  - LR2021
  - west
  - cadeia de ferramentas
  - LoRaWAN
image: https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/1-100038329-Wio-LR2021-Dev-Kit.webp
slug: /wio_lr2021_dev_kit_zephyr_getting_started
sku: 100038329
type: project
sidebar_position: 1
toc_max_heading_level: 4
last_update:
  date: 11/26/2026
  author: David Du
createdAt: '2026-11-26'
updatedAt: '2026-11-26'
url: https://wiki.seeedstudio.com/pt-br/wio_lr2021_dev_kit_zephyr_getting_started
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Desenvolva com Zephyr no Wio-LR2021 Dev Kit

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/Zephyr_color-13.png" style={{width:400, height:'auto'}}/>
</div>

## Introdução

O Wio-LR2021 Dev Kit combina um **ESP32-S3** com um transceptor **Semtech LR2021** sub-GHz. O repositório Zephyr para esta placa integra esse hardware em um espaço de trabalho west convencional: uma definição de `BOARD` externa à árvore principal, um `SHIELD` para o hat de câmera e áudio e vários aplicativos de exemplo que você pode compilar, gravar e verificar.

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/DavidDu-Seeed/wio-lr2021-dev-kit-zephyr" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}>Baixar do GitHub</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

<br />

Você não precisa ter experiência prévia com Zephyr, mas deve estar familiarizado com C, linha de comando e um kit de desenvolvimento que dispensa soldagem. Esta página orienta você desde uma pasta vazia até a inicialização da placa. Os exemplos estão documentados nas duas páginas complementares:

- [Exemplos de periféricos Zephyr](/pt-br/wio_lr2021_dev_kit_zephyr_peripheral_samples): autoteste da placa, OLED e LVGL, sensor Grove, visualizador de câmera.
- [Exemplos de rádio Zephyr](/pt-br/wio_lr2021_dev_kit_zephyr_radio_samples): teste de portabilidade do LR2021, teste de enlace FLRC, uplink LoRaWAN.

:::note
Tudo aqui usa o Zephyr oficial: sem bifurcação do fornecedor, sem SDK oculto. O suporte à placa é uma definição convencional externa à árvore principal, e os exemplos são aplicativos Zephyr convencionais.
:::

## Preparação

| Item | Observações |
| --- | --- |
| Wio-LR2021 Dev Kit | A placa principal ESP32-S3 com o transceptor LR2021 |
| Cabo de dados USB-C | Deve transmitir dados, não apenas energia |
| Antena sub-GHz | É rosqueada no conector `SUB-1G`; instale-a antes de executar qualquer exemplo de rádio |
| Media Hat (opcional) | Necessário apenas para os exemplos de mídia |
| Grove SHT40 (opcional) | Necessário apenas para o exemplo Grove |
| Gateway LoRaWAN (opcional) | Necessário apenas para o exemplo de uplink |

Quanto ao software, você precisa de **Git**, **CMake**, **Ninja**, **dtc**, **Python 3.10 ou mais recente** e cerca de 5 GB de espaço em disco. macOS, Linux e WSL2 são compatíveis. O Windows nativo não é compatível, pois a compilação usa ferramentas do sistema anfitrião que exigem um shell POSIX.

:::caution
O LR2021 pode ser danificado se transmitir sem uma antena. Rosqueie a antena sub-GHz no conector `SUB-1G` antes de gravar ou executar qualquer exemplo de rádio e mantenha a placa afastada da antena de um gateway durante o primeiro teste. O conector `LR-2.4G` não é usado neste tutorial, mas você também deve conectá-lo à antena correspondente antes de executar qualquer aplicativo que use o canal de 2,4 GHz.
:::

## Introdução ao espaço de trabalho Zephyr

A cópia obtida é um **espaço de trabalho west** com uma *topologia em estrela T2* do projeto Zephyr: o repositório de manifesto `wio-lr2021-dev-kit-zephyr/` contém a definição da placa, o shield e os exemplos, além de descrever a origem de cada outro repositório e a revisão a ser obtida.

```text
wio-lr2021-workspace/             west workspace root
├── wio-lr2021-dev-kit-zephyr/    ★ manifest repository, the one you clone and edit
│   └── west.yml                  pins zephyr v4.4.0, usp_zephyr v1.0.0, usp v1.0.0
├── zephyr/                       ┐
├── usp_zephyr/                   ├ cloned by `west update` from those pins
├── modules/lib/usp/              ┘
└── modules/...                   other imported modules
```

O comando `west init` lê esse manifesto e `west update` clona ou obtém cada projeto na versão fixada ao lado dele. Você nunca edita essas árvores dos projetos originais nem as copia para seu próprio repositório.

| Projeto | Caminho | Versão | Por que está aqui |
| --- | --- | --- | --- |
| `zephyr` | `zephyr/` | v4.4.0 | O RTOS, drivers, devicetree, LVGL e pilha de rede |
| `usp_zephyr` | `usp_zephyr/` | v1.0.0 | Semtech USP para Zephyr: driver LR2021, LoRa Basics Modem, API RAC, shields |
| `usp` | `modules/lib/usp/` | v1.0.0 | A biblioteca LoRa Basics Modem usada por meio de `usp_zephyr` |
| `mcuboot` | `bootloader/mcuboot/` | fixada pelo Zephyr | Código-fonte do bootloader, não usado por estes exemplos |
| HALs da Espressif | `modules/hal/` | fixada pelo Zephyr | Suporte ao SoC e binários de Wi-Fi e Bluetooth |

O manifesto importa apenas os módulos necessários para este espaço de trabalho (`hal_espressif`, `hal_xtensa`, `mcuboot`, `mbedtls`, `tf-psa-crypto`, `tinycrypt`, `lvgl`, `hostap`, `lora-basics-modem`), mantendo a árvore pequena. Se precisar de outros módulos, você pode adicioná-los ao `west.yml` com os metadados correspondentes do repositório:

```text
manifest:
  projects:
    - name: zephyr
      url: https://github.com/zephyrproject-rtos/zephyr
      revision: v4.4.0
      import:
        name-allowlist:
          - hal_espressif
          - hal_xtensa
          - mcuboot
          - mbedtls
          - tf-psa-crypto
          - tinycrypt
          - lvgl
          - hostap
          - lora-basics-modem
          ...     <--- Add the modules you need starting with '- '
```

Após `west update`, a pasta fica assim:

```text
wio-lr2021-workspace/                  # west workspace root
├── .west/config                       # manifest path, Zephyr base, build options
├── .venv/                             # Python virtual environment (not in git)
├── wio-lr2021-dev-kit-zephyr/         # ★ the manifest repository you edit
│   ├── west.yml                       # workspace manifest
│   ├── boards/
│   │   ├── seeed/wio_lr2021_dev_kit/  # out-of-tree board definition
│   │   │   ├── board.yml
│   │   │   ├── wio_lr2021_dev_kit_procpu.dts
│   │   │   ├── wio_lr2021_dev_kit-pinctrl.dtsi
│   │   │   ├── wio_lr2021_dev_kit_procpu_defconfig
│   │   │   ├── wio_lr2021_dev_kit_appcpu.dts      # second core, peripherals stripped
│   │   │   ├── board.cmake                        # west flash via OpenOCD
│   │   │   └── support/openocd.cfg
│   │   └── shields/seeed_wio_lr2021_dev_kit_media_hat/
│   │       ├── shield.yml
│   │       └── seeed_wio_lr2021_dev_kit_media_hat.overlay
│   ├── wio_lr2021_dev_kit_test/       # board self-test
│   ├── wio_lr2021_dev_kit_display_test/
│   ├── wio_lr2021_dev_kit_grove_test/
│   ├── wio_lr2021_dev_kit_camera_test/
│   ├── wio_lr2021_dev_kit_RF_test/
│   ├── wio_lr2021_dev_kit_flrc_test/
│   └── wio_lr2021_dev_kit_lorawan_uplink/
├── zephyr/                            # Zephyr v4.4.0
├── bootloader/mcuboot/
├── modules/
│   ├── hal/{espressif,xtensa}/
│   ├── crypto/{mbedtls,tf-psa-crypto}/
│   └── lib/{gui/lvgl,hostap,lora-basics-modem,usp}/
└── usp_zephyr/                        # Semtech USP for Zephyr
```

Cada pasta de aplicativo tem a mesma estrutura: `CMakeLists.txt`, `prj.conf`, `README.md`, `src/` e, quando é necessário adicionar nós à devicetree, um arquivo opcional `boards/wio_lr2021_dev_kit_esp32s3_procpu.overlay`.

### Como uma compilação é montada

Uma compilação Zephyr é a combinação de quatro camadas independentes. Saber o que pertence a cada camada economiza tempo mais tarde.

| Camada | Onde fica | O que fornece |
| --- | --- | --- |
| Placa | `wio-lr2021-dev-kit-zephyr/boards/seeed/wio_lr2021_dev_kit/` | Pinos, barramentos, reguladores, aliases, console e layout da memória flash |
| Shield | `wio-lr2021-dev-kit-zephyr/boards/shields/seeed_wio_lr2021_dev_kit_media_hat/` | Câmera, áudio e linhas de alimentação do shield |
| Devicetree do aplicativo | `<app>/boards/*.overlay` | Nós necessários apenas para este exemplo, como `i2c1` |
| Configuração do aplicativo | `<app>/prj.conf` e `<app>/Kconfig` | Quais drivers e bibliotecas são incluídos na compilação |

Dois detalhes podem passar despercebidos:

- A placa é **externa à árvore principal** (a devicetree ainda não foi incorporada à versão principal do Zephyr), portanto toda compilação precisa de `-DBOARD_ROOT=../` (relativo à pasta do aplicativo, apontando para `wio-lr2021-dev-kit-zephyr/`). Sem isso, o CMake informa que a placa não existe.
- O alvo da placa tem dois qualificadores. Use `wio_lr2021_dev_kit/esp32s3/procpu` para qualquer operação que acesse o hardware; `appcpu` não tem periféricos e existe apenas para o segundo núcleo.

## Configure o ambiente

### Instale os pré-requisitos de compilação

<Tabs>
<TabItem value="macos" label="macOS" default>

```bash
brew install cmake ninja dtc gperf python3 git
```

</TabItem>
<TabItem value="ubuntu" label="Ubuntu 22.04 e versões mais recentes">

```bash
sudo apt update
sudo apt install --no-install-recommends git cmake ninja-build gperf \
  device-tree-compiler python3-dev python3-venv python3-pip wget xz-utils
```

</TabItem>
<TabItem value="windows" label="Windows">

Instale o WSL2 com Ubuntu 24.04 e siga as etapas para Ubuntu no shell do WSL. O Zephyr não oferece suporte à compilação nativa no Windows.

</TabItem>
</Tabs>

### Clone e inicialize o espaço de trabalho

```bash
mkdir wio-lr2021-workspace
cd wio-lr2021-workspace
git clone github.com/DavidDu-Seeed/wio-lr2021-dev-kit-zephyr
```

A raiz do espaço de trabalho contém apenas o clone, os módulos e o ambiente virtual. Em seguida, crie o ambiente Python, pois o próprio `west` fica dentro dele:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install --upgrade pip west
```

Em seguida, deixe o manifesto preencher o restante do espaço de trabalho:

```bash
west init -l wio-lr2021-dev-kit-zephyr
west update
pip install -r zephyr/scripts/requirements.txt
```

`west init -l wio-lr2021-dev-kit-zephyr` registra o clone como o repositório de manifesto do espaço de trabalho que já existe ao seu redor, por isso não é necessária uma URL nesta etapa. Em seguida, `west update` clona o Zephyr v4.4.0, os módulos da Semtech e todos os módulos importados, podendo levar de cinco a dez minutos na primeira execução.

:::tip
Continue usando `.venv/bin/west` ou reative `.venv` em cada novo shell. O sistema de compilação da Espressif procura `esptool` em `PATH` e para com `esptool>=5.0.2 not found in PATH` quando o ambiente está inativo.
:::

### Instale o SDK do Zephyr

O SDK fornece o compilador cruzado Xtensa e as ferramentas do host. Instale apenas a cadeia de ferramentas do ESP32-S3, o que mantém o download em algumas centenas de megabytes em vez de vários gigabytes:

```bash
west sdk install -t xtensa-espressif_esp32s3_zephyr-elf
```

O SDK é instalado em `~/zephyr-sdk-<version>`, onde o Zephyr o procura por padrão. Se instalá-lo em outro lugar, exporte o caminho ou informe-o em cada compilação:

```bash
export ZEPHYR_SDK_INSTALL_DIR=/opt/zephyr-sdk-1.0.1
```

### Baixe os blobs de Wi-Fi da Espressif

O exemplo da câmera executa um ponto de acesso Wi-Fi, e a Espressif fornece o firmware Wi-Fi como bibliotecas pré-compiladas:

```bash
west blobs fetch hal_espressif
```

:::note
Os outros exemplos não precisam dos blobs. Baixá-los uma vez é suficiente para todo o espaço de trabalho.
:::

### Verifique o espaço de trabalho

```bash
west topdir
west list
```

`west topdir` exibe a raiz do espaço de trabalho, e `west list` exibe cada projeto e sua revisão.

## Compile, grave e observe a saída

Todos os exemplos são compilados e gravados da mesma maneira. Este exemplo compila o autoteste da placa a partir do diretório da aplicação `wio_lr2021_dev_kit_test`:

```bash
cd wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_test
west build -p always -d build_test -b wio_lr2021_dev_kit/esp32s3/procpu -- -DBOARD_ROOT=../
west flash
```

| Opção | Finalidade |
| --- | --- |
| `-p always` | Limpa primeiro a pasta de compilação, para que uma devicetree desatualizada não permaneça após uma alteração de configuração |
| `-d build_test` | Mantém uma pasta de compilação por exemplo; sem ela, tudo vai para `./build` |
| `-DBOARD_ROOT=../` | Informa ao CMake onde está a placa externa à árvore, em relação à pasta da aplicação |
| `-b wio_lr2021_dev_kit/esp32s3/procpu` | Seleciona a placa e o núcleo principal |

:::note
O módulo `usp_zephyr` da Semtech fornece sua própria devicetree para o LR2021, e este espaço de trabalho desativa essa camada intencionalmente. A próxima subseção explica o motivo.
:::

`west flash` usa o OpenOCD da Espressif pela interface USB-JTAG do ESP32-S3, portanto não é necessária nenhuma sequência de botões. O console usa o mesmo cabo USB: abra a porta com **115200 baud, 8 bits de dados, sem paridade e 1 bit de parada**.

```bash
# macOS
screen /dev/tty.usbmodem* 115200
# Linux
picocom -b 115200 /dev/ttyACM0
```

O autoteste exibe uma linha para cada verificação e termina com um resumo. Uma placa em bom estado apresenta o seguinte:

```console
*** Booting Zephyr OS build v4.4.0 ***
[00:00:00.320,000] <inf> board_test: Wio-LR2021 Dev Kit board test
[00:00:00.321,000] <inf> board_test: --- I2C0 bus, PCA9535 expander and SH1106 OLED ---
[00:00:00.322,000] <inf> board_test:   [PASS] I2C0 controller is ready
[00:00:00.331,000] <inf> board_test:   I2C scan found 2 device(s)
[00:00:00.332,000] <inf> board_test:     0x3d
[00:00:00.332,000] <inf> board_test:   [PASS] SH1106 OLED answers
...
[00:00:05.481,000] <inf> board_test: --- SPI2 bus and LR2021 transceiver ---
[00:00:05.492,000] <inf> board_test:   [PASS] GetVersion command completed
[00:00:05.492,000] <inf> board_test:   LR2021 firmware version: 1.24
[00:00:05.495,000] <inf> board_test: ================ TEST SUMMARY ================
[00:00:05.496,000] <inf> board_test:   I2C0 bus     : PASS
[00:00:05.496,000] <inf> board_test:   User LED     : PASS
[00:00:05.497,000] <inf> board_test:   Buttons      : PASS
[00:00:05.497,000] <inf> board_test:   SPI2 bus     : PASS
[00:00:05.498,000] <inf> board_test:   25 checks, 0 failed
```

:::caution
Se o log parar após `Booting Zephyr`, o firmware está em execução, mas a porta do console está incorreta. Feche primeiro os outros terminais seriais: apenas um programa pode usar a porta.
:::

### Por que o shield da Semtech está desativado

O módulo `usp_zephyr` é a integração oficial da Semtech e fornece sua própria devicetree para o LR2021: um shield `semtech_wio_lr2021` que coloca um nó `lora@0` no conector SPI do XIAO e define o nó escolhido `zephyr,lorawan-transceiver`. Essa descrição não corresponde a esta placa, na qual o transceptor está em `spi2` com seus próprios pinos de reinicialização, ocupado e interrupção, e a devicetree da placa define o próprio nó.

Por isso, o espaço de trabalho desativa a camada de placas e shields do módulo com duas alterações locais que não estão na versão oficial:

| Alteração | Arquivo | Efeito |
| --- | --- | --- |
| `board_root` comentado | `usp_zephyr/zephyr/module.yml` | O Zephyr não procura placas ou shields no módulo |
| `boards/` renomeado para `boards.bak/` | `usp_zephyr/` | Os shields e a placa XIAO nRF54L15 ficam fora da compilação, mas continuam acessíveis para leitura |

`dts_root: .` permanece ativado intencionalmente: o módulo ainda fornece as definições de associação (`semtech,lr2021`, `semtech,lr20xx-dios`) necessárias à devicetree da placa; apenas os arquivos DTS dos shields são removidos.

Vale lembrar duas consequências:

- Informe apenas o alvo da placa. Adicionar `-DSHIELD=semtech_wio_lr2021` interrompe a etapa de configuração com `Invalid SHIELD; see above.`, pois o shield não está mais registrado.
- Os exemplos em `usp_zephyr/samples/usp/` foram escritos para `xiao_nrf54l15` com esse shield, portanto os comandos de seus arquivos README não se aplicam aqui. As aplicações em `wio-lr2021-dev-kit-zephyr/` os substituem e incluem suas próprias sobreposições de devicetree.

:::caution
Baixar novamente ou redefinir o módulo (`west update` ou um novo `git checkout` dentro de `usp_zephyr`) restaura ambos os arquivos, portanto reaplique as duas alterações se redefini-lo.
:::

## Visão geral das aplicações

| Aplicação | O que valida | Argumentos adicionais de compilação |
| --- | --- | --- |
| `wio_lr2021_dev_kit_test` | Inicialização da placa: I2C, expansor, OLED, LED, botões, versão do LR2021 | Nenhum |
| `wio_lr2021_dev_kit_display_test` | Buffer de quadros SH1106, seis padrões de teste, widgets LVGL | Nenhum |
| `wio_lr2021_dev_kit_grove_test` | Linha de alimentação Grove, varredura I2C1, amostragem do SHT40 | Nenhum |
| `wio_lr2021_dev_kit_camera_test` | Captura GC2145, ponto de acesso Wi-Fi, visualizador no navegador | `-DSHIELD=seeed_wio_lr2021_dev_kit_media_hat` |
| `wio_lr2021_dev_kit_RF_test` | SPI, IRQ, temporizadores e caminhos de TX e RX do LR2021 | Nenhum |
| `wio_lr2021_dev_kit_flrc_test` | Conexão FLRC entre duas placas, modos PER e BER | `-DEXTRA_CONF_FILE=rx.conf` para o receptor |
| `wio_lr2021_dev_kit_lorawan_uplink` | Associação OTAA e envios periódicos pelo LoRa Basics Modem | Credenciais em `boards/user_keys.overlay.local` |

Execute-os nessa ordem. Cada exemplo deixa a placa em um estado conhecido, e os exemplos de rádio pressupõem que os caminhos do barramento e de IRQ já foram verificados pelo autoteste.

## Solução de problemas

**P1: O CMake não encontra a placa**

A causa mais comum é a ausência ou o posicionamento incorreto de `-DBOARD_ROOT`. Ele deve ser relativo à **pasta da aplicação**, portanto `../` a partir de `wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_test` aponta para `wio-lr2021-dev-kit-zephyr/`, que contém `boards/`. Executar a compilação em outro diretório ou omitir o argumento produz `Board "wio_lr2021_dev_kit" not found`.

**P2: A compilação para com "esptool>=5.0.2 não encontrado em PATH"**

Ative o ambiente virtual antes de compilar:

```bash
source .venv/bin/activate
```

A verificação é executada no código CMake do SoC da Espressif, portanto chamar `.venv/bin/west` diretamente não é suficiente quando `esptool` não está em `PATH`.

**P3: "west update" para com um erro do git**

Os projetos da Semtech usam submódulos Git. Remova o projeto parcialmente baixado e tente novamente:

```bash
rm -rf usp_zephyr modules/lib/usp
west update
```

Se a falha for um tempo limite de rede, tente novamente com `west update --narrow -o=--depth=1` para obter clones rasos.

**P4: "west flash" não consegue abrir o depurador**

Verifique se o cabo USB transmite dados e coloque a placa no modo de download manualmente: mantenha **BOOT** pressionado, pressione e solte **RESET**, solte **BOOT** e execute `west flash` novamente. No Linux, adicione uma regra udev para o dispositivo USB-JTAG do ESP32-S3 se apenas o usuário root puder gravar na porta.

**P5: O console permanece silencioso ou exibe caracteres ilegíveis**

Confirme três coisas: a porta corresponde a `/dev/tty.usbmodem*` no macOS ou `/dev/ttyACM*` no Linux, o terminal está configurado para 115200 baud e 8N1, e nenhum outro programa está usando a porta. Uma placa recém-gravada reinicia automaticamente, portanto abra o terminal novamente após `west flash`.

**P6: O Zephyr informa que nenhuma cadeia de ferramentas foi encontrada**

O SDK não está onde o Zephyr espera encontrá-lo. Execute `west sdk list` para ver o que está instalado e informe o local explicitamente:

```bash
west build ... -- -DBOARD_ROOT=../ -DZEPHYR_SDK_INSTALL_DIR=/path/to/zephyr-sdk-1.0.1
```

## Recursos

- 🔗 [Espaço de trabalho Zephyr para o Wio-LR2021 Dev Kit](https://github.com/DavidDu-Seeed/wio-lr2021-dev-kit-zephyr)
- 🔗 [Documentação do projeto Zephyr](https://docs.zephyrproject.org/latest/)
- 🔗 [Versões do SDK do Zephyr](https://github.com/zephyrproject-rtos/sdk-ng/releases)
- 🔗 [USP da Semtech para Zephyr](https://github.com/Lora-net/usp_zephyr) 



## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
