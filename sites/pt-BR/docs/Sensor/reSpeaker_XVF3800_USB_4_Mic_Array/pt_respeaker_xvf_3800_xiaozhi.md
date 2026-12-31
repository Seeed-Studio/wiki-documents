---
description: Crie seu assistente de voz Xiaozhi com IA na nuvem usando ESP32S3 + reSpeaker
title: Implante seu assistente de voz Xiaozhi com IA na nuvem usando ESP32S3 + reSpeaker
keywords:
  - reSpeaker_XVF3800_USB_4_Mic_Array
  - reSpeaker
  - XIAO
  - ESP32S3
image: https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/front-xiao.webp
slug: /respeaker_xvf_3800_xiaozhi
sku: 114993702,114993700
last_update:
  date: 1/29/2026
  author: Mingxi
createdAt: '2026-01-28'
updatedAt: '2026-02-06'
url: https://wiki.seeedstudio.com/pt-br/respeaker_xvf_3800_xiaozhi/
---


> Objetivo: Fazer o ESP32S3 funcionar com o reSpeaker XVF3800 e executar o assistente Xiaozhi usando modelos de linguagem de grande porte na nuvem.
> - Código-fonte do exemplo do tutorial: [https://github.com/Seeed-Projects/Xiaozhi_Esp32S3_reSpeaker](https://github.com/Seeed-Projects/Xiaozhi_Esp32S3_reSpeaker)
> - Repositório oficial de origem do XiaoZhi AI: [https://github.com/78/xiaozhi-esp32](https://github.com/78/xiaozhi-esp32) (Documentação oficial: [https://docs.xiaozhi.me/en/](https://docs.xiaozhi.me/en/))
> - Seeed-Projects: [https://github.com/Seeed-Projects](https://github.com/Seeed-Projects)

O reSpeaker XVF3800 é um arranjo circular profissional de 4 microfones baseado no chip XMOS XVF3800. Ele oferece captação de voz confiável em ambientes ruidosos, com recursos que incluem dois modos, captação de campo distante em 360° (até 5 m), cancelamento de eco acústico (AEC), controle automático de ganho (AGC), direção de chegada (DoA), redução de reverberação, formação de feixe e supressão de ruído. Com seus recursos robustos de captação e redução de ruído, o Xiaozhi ganha uma "audição" muito melhor.

![Banner do reSpeaker](https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker-banner.jpg)

---

## Parte 1: Preparação do firmware do hardware reSpeaker

Esta seção trata do próprio hardware reSpeaker XVF3800. O firmware USB padrão não oferece suporte à saída I2S, portanto, é necessário gravar um firmware I2S dedicado para usá-lo com dispositivos host como o XIAO ESP32S3.

> Observação: O firmware I2S usa I2C DFU (não USB DFU). Se o dispositivo já tiver o firmware I2S, mas apresentar comportamento anormal, entre primeiro no "modo de segurança" e depois use USB DFU para recuperar ou trocar o firmware. O modo de segurança oferece suporte a USB DFU e I2C DFU.
> Consulte as referências oficiais:
> - [Introdução ao reSpeaker XVF3800](https://wiki.seeedstudio.com/pt-br/respeaker_xvf3800_xiao_getting_started/)
> - [Repositório de firmware do reSpeaker XVF3800](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/tree/master/xmos_firmwares)
> - [Repositório de código do reSpeaker](https://github.com/respeaker)

### 1.1 Preparação

#### Hardware

- reSpeaker XVF3800 USB 4-Mic Array
- Cabo de dados USB Type-C (alimentação + dados)
- Computador: Windows / macOS / Linux
- Se integrado ao XIAO ESP32S3, certifique-se de que as conexões I2S / I2C / alimentação estejam soldadas corretamente

#### Software (instalar dfu-util)

Windows:

1. Baixe e descompacte um binário do `dfu-util` (por exemplo, `D:\dfu-util-0.11-binaries\win64\`).
2. Adicione o diretório que contém `dfu-util.exe` ao PATH.
3. Verifique com `dfu-util -V`.
4. Se `dfu-util -l` retornar `LIBUSB_ERROR_NOT_SUPPORTED`, use o Zadig para substituir o driver do dispositivo pelo WinUSB.

macOS (Homebrew):

```bash
brew install dfu-util
dfu-util -l
```

Linux (Debian / Ubuntu / Raspberry Pi OS):

```bash
sudo apt update
sudo apt install dfu-util
sudo dfu-util -l
```

#### Baixar o firmware I2S

- Acesse o repositório de firmware: https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/tree/master/xmos_firmwares
- Baixe um arquivo `.bin` cujo nome comece com `i2s` (por exemplo, `respeaker_xvf3800_i2s_dfu_firmware_v1.0.x.bin`).

### 1.2 Conectar e entrar no modo DFU

#### Observação sobre a conexão

- Ao conectar ao computador, use a porta USB-C próxima à entrada de fone de ouvido de 3,5 mm (no lado XMOS); NÃO use a porta do lado XIAO.

#### Entrar no modo de segurança (recomendado)

Use este modo quando: o firmware atual for I2S, mas você quiser USB; o firmware estiver corrompido; ou o firmware errado tiver sido gravado.

1. Desconecte completamente a alimentação.
2. Mantenha pressionado o botão "Mute" na placa.
3. Enquanto o mantém pressionado, reconecte a alimentação.
4. Quando o LED vermelho começar a piscar, solte o botão — o dispositivo estará no modo de segurança.

### 1.3 Gravar o firmware I2S usando dfu-util

#### Confirmar que o dispositivo está visível

```bash
# Linux / Raspberry Pi OS
sudo dfu-util -l
# macOS / Windows
dfu-util -l
```

A saída esperada contém `Found DFU: [2886:001a] ... alt=1, name="reSpeaker DFU Upgrade"`.

#### Comando de gravação

```bash
# Linux / Raspberry Pi OS (replace path)
sudo dfu-util -R -e -a 1 -D /path/to/respeaker_xvf3800_i2s_dfu_firmware_v1.0.x.bin
# macOS / Windows (no sudo)
dfu-util -R -e -a 1 -D /path/to/respeaker_xvf3800_i2s_dfu_firmware_v1.0.x.bin
```

Parâmetros: `-R` (redefinir/reiniciar), `-e` (apagar), `-a 1` (gravar na configuração alternativa de atualização), `-D` (arquivo de firmware).

### 1.4 Verificação e solução de problemas

#### Verificar o firmware

Após a gravação, o dispositivo será reiniciado automaticamente e o firmware I2S deverá estar ativo. Você pode verificar isso lendo os dados de áudio do dispositivo com o ESP32S3 como host I2S.

#### Perguntas frequentes

- P: `dfu-util -l` não mostra o dispositivo?
  - Verifique o cabo e a porta USB (é necessário usar o conector do lado XMOS).
  - Se o dispositivo estiver executando o firmware I2S, entre no modo de segurança antes da gravação.
  - Usuários do Windows: instale o driver WinUSB usando o Zadig.
- P: Erro durante a gravação?
  - Experimente outro cabo USB ou outra porta do host e tente novamente no modo de segurança.
- P: Sem áudio após a gravação?
  - Verifique se a configuração do host I2S (taxa de amostragem, canais) corresponde às configurações do firmware.

---

## Parte 2: Alterações de adaptação do software Xiaozhi

Esta seção aborda as alterações de código necessárias para que o projeto Xiaozhi ofereça suporte ao reSpeaker XVF3800.

:::tip Escolha do repositório e do firmware
O XiaoZhi AI é um sistema de interação por voz e IA multimodal em tempo real para hardware inteligente. Selecione o repositório ou firmware correspondente à sua configuração de hardware, ao modo de firmware XMOS I2S e à versão do ESP-IDF:

- **Repositórios de exemplos da Seeed**:
  - Versão de referência do tutorial [`Seeed-Projects/Xiaozhi_Esp32S3_reSpeaker`](https://github.com/Seeed-Projects/Xiaozhi_Esp32S3_reSpeaker): Corresponde às etapas de adaptação manual do `XIAO ESP32S3 Sense` e às opções do `menuconfig` nas Partes 2 e 3 abaixo (`XIAO ESP32S3 + reSpeaker XVF3800`, modo I2S de 16 kHz, `partitions/v1/8m.csv`).
  - Fork de adaptação v2.4.x [`Seeed-Projects/reSpeaker_xiaozhi_2.4`](https://github.com/Seeed-Projects/reSpeaker_xiaozhi_2.4): Ramificação de adaptação do XiaoZhi `v2.4.2` da Seeed (`main/boards/respeaker-xvf3800`, `XIAO ESP32S3 + reSpeaker XVF3800` sem tela, I2S mestre de 16 kHz no `ESP-IDF v6.0.x`).
- **Repositório oficial de origem do XiaoZhi AI [`78/xiaozhi-esp32`](https://github.com/78/xiaozhi-esp32)** (implementação de referência oficial de código aberto para hardware ESP32 e [repositório do protocolo de comunicação](https://github.com/78/xiaozhi-esp32/tree/main/docs); diretório da placa: [`main/boards/seeed/xiao-esp32s3-respeaker-xvf3800`](https://github.com/78/xiaozhi-esp32/tree/main/main/boards/seeed/xiao-esp32s3-respeaker-xvf3800)): Inclui um alvo de placa sem tela (`v2.6.1+`, `ESP-IDF v6.0.1+`, compilação testada no `ESP-IDF 6.1`, `partitions/v2/8m.csv`) para `XIAO ESP32-S3` com `reSpeaker XVF3800 USB 4-Mic Array` ou `reSpeaker Flex Circular`, oferecendo perfis I2S mestre de `16 kHz` (para firmware XMOS escravo de 16 kHz) e I2S escravo de `48 kHz` com clock externo (para firmware XMOS mestre de 48 kHz). Pacotes de firmware pré-compilados são publicados no [GitHub Releases](https://github.com/78/xiaozhi-esp32/releases/latest), e guias de gravação, provisionamento e desenvolvimento estão disponíveis na [documentação oficial](https://docs.xiaozhi.me/en/). Consulte o `README` da placa para verificar a correspondência dos papéis de clock I2S do XMOS e o status atual de validação (captação, ativação e diálogo na nuvem do Flex Circular em 48 kHz verificados; o perfil de host mestre de 16 kHz, a reprodução em alto-falante físico e o AEC ainda não foram verificados em hardware no projeto de origem).

Se você usar `reSpeaker_xiaozhi_2.4` ou o projeto de origem `78/xiaozhi-esp32`, siga o `README` do diretório dessa placa para compilar ou gravar e pule as Partes 2 e 3 abaixo, indo diretamente para a **Parte 4: Configuração de rede e ativação**.
:::

### 2.1 Visão geral das alterações

Principais alterações:

1. Adicionado um wrapper de barramento I2C compartilhado para gerenciar o mestre I2C de forma centralizada e evitar conflitos.
2. Adicionada a detecção de hardware durante a inicialização: detectar o XVF3800 via I2C antes de iniciar o aplicativo.
3. Desacoplada a configuração da placa: usar macros de `config.h` para pinos e endereços, facilitando a portabilidade.
4. Atualizações de compilação: incluir os novos arquivos-fonte do BSP na compilação.

### 2.2 Principais locais de alteração do código

A. Novo: barramento I2C compartilhado

- Arquivos: `main/shared_i2c_bus.h` / `main/shared_i2c_bus.c`
- Objetivo: Disponibilizar `shared_i2c_master_bus_get()`, que usa a API de mestre I2C do ESP-IDF com resistores de pull-up internos habilitados por padrão.

B. Novo: inicialização do hardware de áudio reSpeaker

- Arquivo: `main/audio_bsp.c`
- Função: `audio_hardware_init()`
- Lógica: Obter o barramento I2C compartilhado, chamar `i2c_master_probe()` para detectar `XVF3800_I2C_ADDR` (0x2C) e imprimir os registros de detecção.

C. Alteração: ordem de inicialização

- Arquivo: `main/main.cc`
- Alteração: Chamar `audio_hardware_init()` antes de `Application::GetInstance().Start()`.

D. Alteração: configuração de compilação e da placa

- `CMakeLists.txt`: adicionar `audio_bsp.c` e `shared_i2c_bus.c` aos arquivos-fonte da compilação.
- `boards/xiao-esp32s3-sense/config.h`:
  - Adicionar `I2C_SDA_PIN` (5), `I2C_SCL_PIN` (6).
  - Adicionar `XVF3800_I2C_ADDR` (0x2C).
  - Completar as configurações de pinos e largura de bits do I2S.

---

## Parte 3: Compilar, gravar e implantar

Esta seção orienta a compilação do firmware adaptado e sua gravação no ESP32S3.

### 3.1 Confirmar as conexões de hardware

Verifique as conexões entre o ESP32S3 e o reSpeaker XVF3800:

- Linhas de áudio I2S conectadas corretamente.
- Linhas de controle I2C conectadas: GPIO5 (SDA) / GPIO6 (SCL) do ESP32S3 ao XVF3800.

### 3.2 Selecionar o alvo de compilação

```bash
idf.py set-target esp32s3
```

### 3.3 Menuconfig

```bash
idf.py menuconfig
```

Ajustes necessários:

1. Selecione a placa: `Xiaozhi Assistant -> Board Type -> Seeed Studio XIAO ESP32S3 Sense`.
2. Evite conflitos de pinos: se o I2S usar GPIO43/44, altere a saída do console para USB:
   `Component config -> ESP System Settings -> Channel for console output -> USB Serial/JTAG`.
3. Configurações da memória flash:
   `Serial flasher config -> Flash size -> 8 MB` e
   `Partition Table -> Custom partition CSV file -> partitions/v1/8m.csv`.

### 3.4 Compilar e gravar

```bash
idf.py build
idf.py flash
```

### 3.5 Monitorar registros e verificar

```bash
idf.py monitor
```

---

## Parte 4: Configuração de rede e ativação

Após a gravação, o dispositivo precisa de configuração de rede e vinculação à nuvem para usar os recursos de conversação com IA.

### 4.1 Conectar ao ponto de acesso do dispositivo

1. Use seu celular para encontrar o SSID Wi-Fi chamado `Xiaozhi-XXXXXX`.
2. Abra um navegador e acesse `http://192.168.4.1`.

### 4.2 Configurar o Wi-Fi

1. No portal cativo, aguarde cerca de 5 segundos pela busca de redes.
2. Escolha sua rede Wi-Fi de 2,4 GHz (ponto de acesso do iPhone: habilite "Max Compatibility").
3. Digite a senha e clique em "Connect".
4. Após "Login successful", o dispositivo será reiniciado em cerca de 3 segundos.
  ![configurar Wi-Fi](https://files.seeedstudio.com/wiki/ReSpeaker-Xiaozhi/wifilist.png)

### 4.3 Adicionar o dispositivo ao sistema de gerenciamento

1. Obtenha o ID do dispositivo: depois que o dispositivo estiver online, ative-o dizendo "Hello Xiaozhi" e ouça o código de verificação de 6 dígitos.
2. Acesse https://xiaozhi.me e cadastre-se ou entre na sua conta.
3. Na seção "Agents" ou de gerenciamento de dispositivos, selecione "Add device", insira o ID de 6 dígitos do dispositivo e envie.
  ![login-bem-sucedido-2](https://files.seeedstudio.com/wiki/ReSpeaker-Xiaozhi/workbench.png)
  ![histórico-de-diálogos](https://files.seeedstudio.com/wiki/ReSpeaker-Xiaozhi/history_talk.png)


Após a conclusão, seu dispositivo reSpeaker–Xiaozhi deverá estar pronto e funcionando.
E não se esqueça de alterar o idioma de saída para o de sua preferência nas configurações!
![idioma](https://files.seeedstudio.com/wiki/ReSpeaker-Xiaozhi/xiaozhi_language.png)


## Suporte técnico e discussão sobre produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diferentes formas de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>




