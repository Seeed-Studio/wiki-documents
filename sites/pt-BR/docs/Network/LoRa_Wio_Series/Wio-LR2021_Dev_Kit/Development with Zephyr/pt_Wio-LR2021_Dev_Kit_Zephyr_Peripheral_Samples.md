---
description: Autoteste da placa, OLED SH1106 com LVGL e exemplos de sensor Grove SHT40 e câmera GC2145 no Zephyr para o Wio-LR2021 Dev Kit.
title: Exemplos de periféricos no Wio-LR2021 Dev Kit
keywords:
  - Wio-LR2021
  - Zephyr
  - OLED
  - SH1106
  - LVGL
  - Grove
  - SHT40
  - GC2145
  - câmera
image: https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/1-100038329-Wio-LR2021-Dev-Kit.webp
slug: /wio_lr2021_dev_kit_zephyr_peripheral_samples
sku: 100038329
type: project
sidebar_position: 2
toc_max_heading_level: 4
last_update:
  date: 11/26/2026
  author: David Du
createdAt: '2026-11-26'
updatedAt: '2026-11-26'
url: https://wiki.seeedstudio.com/pt-br/wio_lr2021_dev_kit_zephyr_peripheral_samples/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Exemplos de periféricos Zephyr no Wio-LR2021 Dev Kit

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/1-100038329-Wio-LR2021-Dev-Kit.webp" style={{width:600, height:'auto'}}/>
</div>

## Introdução

O ambiente de trabalho inclui vários exemplos que exercitam o hardware do kit não relacionado ao rádio, incluindo: o **autoteste da placa**, o **teste do display OLED**, o **conector Grove** e o **teste da câmera**. Cada exemplo é uma aplicação Zephyr completa, portanto você pode lê-la, modificá-la e gravá-la independentemente.

Todos os exemplos seguem o mesmo ritmo: compilar, gravar e ler o console. Os comandos de compilação são apresentados uma vez por exemplo; as próprias opções são explicadas em [Desenvolvimento com Zephyr](/pt-br/wio_lr2021_dev_kit_zephyr_getting_started).

:::tip
Execute os exemplos na ordem abaixo. O autoteste verifica as conexões I2C e SPI das quais as outras três aplicações dependem.
:::

## 1. Autoteste da placa

Esta é a primeira aplicação a ser executada em uma placa nova. Ela verifica os `buses`, o `GPIO expander`, o `OLED`, o `LED`, ambos os `buttons` e o `LR2021 transceiver`, e então imprime um resultado para cada caso de teste.

```bash
cd .../wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_test
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_test -- -DBOARD_ROOT=../
west flash -d build_test
```

A execução é totalmente automática, exceto pelo teste dos botões, que solicita que você pressione **USER** e depois **BOOT**. Pressione o botão de reinicialização para executar todo o teste novamente.

:::note
Os trechos do console nesta página omitem o prefixo do Zephyr (`[00:00:00.320,000] <inf> board_test:`) e mantêm apenas o texto da mensagem, para que as linhas caibam na tela.
:::

Se todos os periféricos funcionarem normalmente, você deverá ver os seguintes registros no console:

```bash title="Serial Output"
--- I2C0 bus, PCA9535 expander and SH1106 OLED ---
[PASS] I2C0 controller is ready
I2C scan found 2 device(s)
  0x21
  0x3d
[PASS] PCA9535 registers can be written and read back
--- User LED (PCA9535 P06, active low) ---
[PASS] LED reads back as on
...
--- USER (GPIO46) and BOOT (GPIO0) buttons ---
Press and hold the USER button (waiting up to 5000 ms)...
USER button press detected, release it now
--- SPI2 bus and LR2021 transceiver ---
LR2021 firmware version: 1.24
[PASS] Two consecutive GetVersion reads return the same version
================ TEST SUMMARY ================
  25 checks, 0 failed
```

Cada verificação passa por uma função auxiliar, para que os contadores e o formato dos registros permaneçam consistentes:

```c title="src/main.c"
static bool check(bool condition, const char *description)
{
	checks_run++;

	if (condition) {
		LOG_INF("  [PASS] %s", description);
	} else {
		checks_failed++;
		LOG_ERR("  [FAIL] %s", description);
	}

	return condition;
}
```

A varredura I2C não precisa de suporte de driver: uma gravação de comprimento zero transfere apenas o byte de endereço e informa se o dispositivo confirmou o recebimento. Esse é o "comando rápido" do SMBus e ele não acessa nenhum registrador:

```c title="src/main.c"
static int i2c_probe_addr(uint16_t addr)
{
	return i2c_write(i2c0, NULL, 0, addr);
}
```

:::caution
Um LR2021 ausente ou um barramento SPI travado é informado como `FAIL` com a resposta bruta de `GetVersion`. O teste lê a versão duas vezes de propósito: um valor constante de `0x00` ou `0xFF` significa que o barramento está em curto ou flutuante, e não que o rádio está funcionando corretamente.
:::

## 2. OLED e LVGL

O OLED usado pelo Wio-LR2021 Dev Kit é um painel SH1106 de 128x64 no endereço `0x3d` do I2C0. Seu nó na árvore de dispositivos é chamado `ssd1306_128x64` porque usa o driver `ssd1306`, e ele é o dispositivo `zephyr,display` selecionado, portanto as aplicações de display o encontram sem precisar nomeá-lo.

```bash
cd .../wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_display_test
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_display -- -DBOARD_ROOT=../
west flash -d build_display
```

A aplicação executa cinco casos de teste: `device probe`, `blanking`, `six full-frame patterns`, `a LVGL screen` e uma `visual confirmation` que aguarda 15 s para você pressionar **USER**. Um tempo limite é um `SKIP`, não uma falha, portanto uma execução sem supervisão ainda é concluída.

<div class="table-center">
<iframe width="600" height="350" src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/video/zephyr_oled_test.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

<br />

```bash title="Serial Output"
--- framebuffer patterns ---
[PASS] pattern 3: checkerboard
[PASS] pattern 6: border and cross
--- LVGL ---
[PASS] LVGL width matches the panel
[PASS] label widget created
[PASS] line widget created
--- visual confirmation ---
press the USER button within 15 s to confirm
[PASS] operator confirmed the panel output
```

O caso LVGL é uma breve apresentação da API: obtenha a tela ativa, crie widgets e deixe o LVGL renderizar. Painéis monocromáticos não precisam de configuração de cores além de `CONFIG_LV_COLOR_DEPTH_1`:

```c title="src/main.c"
screen = lv_screen_active();

label = lv_label_create(screen);
lv_label_set_text(label, "LVGL OK");
lv_obj_set_style_text_color(label, lv_color_white(), 0);

line = lv_line_create(screen);
lv_line_set_points(line, line_points, ARRAY_SIZE(line_points));

/* Run a few refresh cycles so the widgets reach the panel. */
for (int i = 0; i < 5; i++) {
	lv_timer_handler();
	k_msleep(20);
}
```

:::tip
`lv_timer_handler()` apenas avança o estado interno do LVGL. Chame-a periodicamente, ou chame `lv_refr_now(NULL)` quando não puder esperar; caso contrário, o painel exibirá o quadro anterior.
:::

## 3. Sensor Grove

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/grove_sht40.jpg" style={{width:400, height:'auto'}}/>
</div>

<br />

Usamos o **sensor Grove SHT40** neste exemplo. O conector Grove é o **I2C1** em `GPIO43` e `GPIO44`. Esses pinos também são compartilhados com o **UART0**, por isso o I2C1 está desativado na árvore de dispositivos da placa (DTS) e o exemplo precisa ativá-lo com uma sobreposição. O console é o controlador USB-JTAG, portanto desativar o UART0 não causa nenhuma perda.

```c title="boards/wio_lr2021_dev_kit_esp32s3_procpu.overlay"
/ {
	aliases {
		grove-sensor = &grove_sht40;
	};
};

&i2c1 {
	status = "okay";
	clock-frequency = <I2C_BITRATE_STANDARD>;
	pinctrl-0 = <&i2c1_default>;
	pinctrl-names = "default";

	grove_sht40: sht40@44 {
		compatible = "sensirion,sht4x";
		reg = <0x44>;
		repeatability = <2>;
		power-domains = <&grove_power_enable>;
	};
};

&uart0 {
	status = "disabled";
};

&pinctrl {
	i2c1_default: i2c1_default {
		group1 {
			pinmux = <I2C1_SDA_GPIO43>, <I2C1_SCL_GPIO44>;
			bias-pull-up;
			drive-open-drain;
			output-high;
		};
	};
};
```

O alias `grove-sensor` fornece à aplicação um nome estável para consulta, e o conector é alimentado pela saída `P04` do **PCA9535**, modelada como o regulador `grove_power_enable` e vinculada ao sensor como um domínio de alimentação. O núcleo do regulador liga a linha de alimentação antes que o driver acesse o barramento, portanto a aplicação nunca aciona um GPIO manualmente.

```bash
cd .../wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_grove_test
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_grove -- -DBOARD_ROOT=../
west flash -d build_grove
```

Após a aprovação no autoteste, a aplicação coleta uma amostra a cada dois segundos, e pressionar **USER** coleta uma amostra extra imediatamente:

```bash title="Serial Output"
--- Grove power rail (PCA9535 P04) ---
[PASS] Grove power rail is enabled
I2C1 scan found 1 device(s)
  0x44
[PASS] CRC-checked sample fetch completed
Temperature: 24.531250 C
Humidity:    41.187500 %RH
Sampling every 2000 ms, press the USER button for an immediate sample
Periodic sample: temperature=24.531250 C, humidity=41.187500 %RH
```

<br />

:::caution
Nunca acesse o SHT40 a partir de um contexto de interrupção. O manipulador do botão no exemplo apenas agenda uma tarefa adiável, que também elimina os repiques do contato: um acionamento que já está pendente não é agendado duas vezes.
:::

## 4. Visualizador da câmera

O exemplo de teste da câmera precisa do **Media Hat**, do shield e dos blobs de Wi-Fi. Ele captura quadros QVGA RGB565 da `GC2145`, executa um pequeno servidor HTTP em um ponto de acesso Wi-Fi e permite que qualquer navegador na mesma rede assista à transmissão.

```c 
/* you will need the espressif hal blob for this sample */
west blobs fetch hal_espressif  
```

```bash
cd .../wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_camera_test
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_camera -- -DBOARD_ROOT=../ -DSHIELD=seeed_wio_lr2021_dev_kit_media_hat
west flash -d build_camera
```

A aplicação primeiro executa um autoteste com cinco casos e só inicia o visualizador quando ele é aprovado. Em seguida, o console imprime os detalhes do ponto de acesso:

1. Conecte seu computador à rede Wi-Fi **Wio-LR2021-CAM**, senha **12345678**.
2. Abra `http://192.168.4.1` em um navegador.
3. Mantenha a página aberta. Ela busca um novo quadro assim que o anterior é desenhado.

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/camera_test.png" style={{width:1000, height:'auto'}}/>
</div>

<br />

```console
Wio-LR2021 Dev Kit camera test
--- device ---
  [PASS] GC2145 camera device is ready
  sensor: gc2145@3c
  negotiated RGB565 320x240, pitch 640, size 153600
  3 frames in 250 ms (12 fps), 0 truncated frame(s), 0 byte(s) lost
  15 checks, 0 failed
AP enabled: SSID "Wio-LR2021-CAM", browse to http://192.168.4.1
```

`GET /` retorna uma página HTML incorporada, e `GET /frame` retorna um cabeçalho de 20 bytes seguido por um quadro RGB565 bruto diretamente do buffer da câmera:

| Campo | Tamanho | Significado |
| --- | --- | --- |
| `magic` | 4 bytes | Marcador de quadro, rejeita respostas desatualizadas |
| `width`, `height` | 2 bytes cada | 320 x 240 |
| `format` | 2 bytes | `CAMERA_FRAME_FMT_RGB565` |
| `flags` | 2 bytes | Reservado, zero |
| `seq` | 4 bytes | Contador de publicação; lacunas indicam quadros descartados |
| `len` | 4 bytes | Bytes da carga útil, `width * height * 2` |

O servidor atende a três navegadores simultaneamente (`CONFIG_APP_MAX_HTTP_CLIENTS`), portanto, feche uma aba antes de abrir a página em um quarto dispositivo.

:::caution
A câmera usa PSRAM, e o exemplo está configurado para PSRAM octal de 40 MHz. Não aumente a frequência da PSRAM: a temporização de 80 MHz não está implementada para o ESP32-S3 nesta árvore de código, e o pipeline de quadros começa a perder buffers. Mantenha `CONFIG_ESP_SPIRAM_HEAP_SIZE` e a quantidade de descritores DMA como estão, a menos que você também meça novamente a taxa de transferência.
:::

## Solução de problemas

**P1: O autoteste informa `FAIL` no barramento I2C0**

Tanto o expansor em `0x21` quanto o OLED em `0x3d` devem responder. Se a varredura não retornar resultados, verifique se a placa está sendo alimentada por USB-C e não pelo conector Grove. Em seguida, verifique se há uma placa de expansão que foi encaixada enquanto a placa estava ligada: primeiro desligue a alimentação, encaixe-a novamente e tente outra vez.

**P2: O sensor Grove não é detectado**

O **I2C1** está desativado por padrão, portanto, uma compilação sem a sobreposição resulta em uma varredura sem resultados. Confirme se a compilação usou `-DBOARD_ROOT=../` e se o módulo está conectado à porta Grove, e não a um conector de pinos. A varredura deve mostrar `0x44`.

**P3: "west build" falha com "SHIELD ... not found"**

A placa de expansão está em `wio-lr2021-dev-kit-zephyr/boards/shields/`, portanto, só fica visível quando `-DBOARD_ROOT=../` é passado junto com `-DSHIELD=`. Ambos os parâmetros devem vir depois de `--` na linha de comando `west build`.

**P4: A rede Wi-Fi não aparece**

O ponto de acesso só é iniciado depois que o autoteste é aprovado e os blobs estão presentes. Execute `west blobs fetch hal_espressif`, recompile com `-p always` e aguarde alguns segundos após a linha `AP enabled: SSID "Wio-LR2021-CAM"` para que o rádio seja inicializado antes de procurar a rede novamente.

## Recursos

- 🔗 [Espaço de trabalho Zephyr para o Wio-LR2021 Dev Kit](https://github.com/DavidDu-Seeed/wio-lr2021-dev-kit-zephyr)

- 🔗 [API de drivers de dispositivos Zephyr](https://docs.zephyrproject.org/latest/doxygen/html/group__io__interfaces.html)

- 📄 [Esquema da placa principal do Wio-LR2021 Dev Kit](https://files.seeedstudio.com/products/100038329/doc/Wio-LR2021_Dev_Kit_Schematic.pdf)

- 📄 [Esquema do Media HAT do Wio-LR2021 Dev Kit](https://files.seeedstudio.com/products/100038329/doc/Wio-LR2021_Dev_Kit_Media_HAT_Schematic.pdf)

- 🗃️ [Documentação dos componentes de hardware](https://files.seeedstudio.com/products/100038329/doc/Hardware_Component_Documentation.zip)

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
