---
description: Exemplos de teste de portabilidade, enlace FLRC e uplink LoRaWAN para o rádio LR2021 do Wio-LR2021 Dev Kit, desenvolvidos com Zephyr.
title: Exemplos de rádio no Wio-LR2021 Dev Kit
keywords:
  - Wio-LR2021
  - Zephyr
  - LR2021
  - FLRC
  - LoRaWAN
  - LoRa Basics Modem
  - Semtech
  - RSSI
image: https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/1-100038329-Wio-LR2021-Dev-Kit.webp
slug: /wio_lr2021_dev_kit_zephyr_radio_samples
sku: 100038329
type: project
sidebar_position: 3
toc_max_heading_level: 4
last_update:
  date: 11/26/2026
  author: David Du
createdAt: '2026-11-26'
updatedAt: '2026-11-26'
url: https://wiki.seeedstudio.com/pt-br/wio_lr2021_dev_kit_zephyr_radio_samples/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Exemplos de rádio Zephyr no Wio-LR2021 Dev Kit

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/1-100038329-Wio-LR2021-Dev-Kit.webp" style={{width:600, height:'auto'}}/>
</div>

## Introdução

Os exemplos abrangem o rádio e percorrem a mesma pilha em ordem:

- **Autoteste de RF** comunica-se com o LR2021 por meio da camada de portabilidade da Semtech: SPI, linha de interrupção, temporizadores e caminhos de TX/RX.
- **Teste de enlace FLRC** mede um enlace real entre duas placas.
- **Uplink LoRaWAN** executa o LoRa Basics Modem sobre o mesmo driver e conecta-se a um servidor de rede.

:::caution
Rosqueie a antena sub-GHz no conector `SUB-1G` antes de executar os testes. Transmitir com uma porta aberta pode destruir o amplificador de potência do LR2021.
:::

## 1. Autoteste de RF do Wio-LR2021

Esta aplicação é o teste de portabilidade do módulo `usp_zephyr` da Semtech, adaptado para esta placa. Ela executa quatorze casos e imprime um resultado para cada um. A maioria verifica os componentes de integração necessários ao LoRa Basics Modem: a base de tempo da HAL, a interrupção do rádio, ambos os temporizadores, o gerador de números aleatórios e os tempos de configuração de RX e TX.

```bash
cd .../wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_RF_test
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_rf -- -DBOARD_ROOT=../
west flash -d build_rf
```

:::note
O teste de portabilidade do rádio imprime linhas sem prefixo por meio de suas próprias macros de relatório, portanto seu trecho não tem o prefixo do Zephyr. Os trechos de FLRC e LoRaWAN abaixo também omitem o prefixo para manter o texto das mensagens legível.
:::

```bash title="Serial Output"
[PASS] SPI / LR2021 version
[PASS] Radio IRQ (DIO8)
[PASS] RF TX
[PASS] RF RX noise floor
[SKIP] RF link
[PASS] HAL time base
...
================ TEST SUMMARY ================
  14 checks, 0 failed, 1 skipped
```

`RF link` é ignorado porque a configuração padrão usa uma única placa. Para medir um enlace, compile uma placa como transmissora e outra como receptora. Crie `rx.conf` ao lado de `prj.conf`, pois o exemplo não inclui esse arquivo:

```text
CONFIG_RF_TEST_LINK_ROLE_NONE=n
CONFIG_RF_TEST_LINK_ROLE_RX=y
```

```bash
cd .../wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_RF_test
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_rf_rx -- -DBOARD_ROOT=../ -DEXTRA_CONF_FILE=rx.conf
west flash -d build_rf_rx
```

Grave primeiro o firmware na placa receptora e deixe-a em execução; em seguida, grave o firmware na placa transmissora. Ambas as placas devem compartilhar os mesmos valores de `rf-test-freq-hz`, `rf-test-sync-word`, `rf-test-payload-len` e `rf-test-link-count` no mesmo arquivo de sobreposição.

Todos os casos começam com a mesma configuração de rádio, que vale a pena examinar, pois a ordem não é arbitrária:

```c title="src/main.c"
/* reset_init_radio(), then ... (return checks elided) */
smtc_modem_hal_irq_config_radio_irq( callback, NULL );   /* DIO8 (GPIO45) -> GPIO interrupt */
smtc_modem_hal_start_radio_tcxo( );                      /* 32 MHz TCXO, tick based */
smtc_modem_hal_set_ant_switch( tx );                     /* TX or RX path */

ralf_setup_lora( &modem_radio, params );                 /* RAL front end */
ral_set_standby( &( modem_radio.ral ), RAL_STANDBY_CFG_RC );
ral_set_dio_irq_params( &( modem_radio.ral ), irq_mask );
ral_clear_irq_status( &( modem_radio.ral ), RAL_IRQ_ALL );
```

O caso de transmissão então entrega uma carga útil ao rádio e aguarda a interrupção, em vez de entrar em espera por um tempo estimado:

```c title="src/main.c"
if( rf_setup( &rf_link_param, RAL_IRQ_TX_DONE, true, radio_tx_irq_callback ) == false )
{
	return TEST_RESULT_FAIL;
}

ral_set_pkt_payload( &( modem_radio.ral ), payload, sizeof( payload ) );
ral_set_tx( &( modem_radio.ral ) );

bool irq_seen = wait_radio_irq( RF_TEST_TX_TIMEOUT_MS );

if( irq_seen == false )
{
	rf_test_tx_report_diag( "Timeout: TX_DONE irq not received", elapsed_ms );
	return TEST_RESULT_FAIL;
}
```

Os parâmetros de teste ficam no arquivo de sobreposição da aplicação, para que você possa alterá-los sem modificar o código C:

| Propriedade | Padrão | Significado |
| --- | --- | --- |
| `rf-test-freq-hz` | 868300000 | Portadora, 868,3 MHz |
| `rf-test-tx-power-dbm` | 14 | Potência de saída |
| `rf-test-payload-len` | 50 | Bytes por pacote |
| `rf-test-link-count` | 20 | Pacotes no caso de enlace |
| `rf-test-sync-word` | 0x12 | Palavra de sincronização LoRa, deve ser igual nas duas extremidades |

:::note
O teste de portabilidade espera o firmware `0x01`/`0x18` do LR2021. Uma versão diferente é relatada como falha do primeiro caso, não como defeito da placa: atualize o firmware do transceptor ou ajuste as constantes antes de investigar qualquer outro problema.
:::

## 2. Teste de enlace FLRC

FLRC é o modo de alta velocidade do Wio-LR2021, com CRC e comparação bit a bit da carga útil. Duas placas executam a mesma aplicação, uma como transmissora e outra como receptora, e a receptora informa a taxa de erro de pacotes, a taxa de erro de bits, o RSSI e a taxa de transferência.

Compile ambas as imagens a partir do mesmo código-fonte; a função é uma opção do Kconfig, não uma aplicação separada:

```bash
cd wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_flrc_test

# transmitter (default role)
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_flrc_tx -- -DBOARD_ROOT=../
west flash build_flrc_tx

# receiver, the role comes from the shipped rx.conf
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_flrc_rx -- -DBOARD_ROOT=../ -DEXTRA_CONF_FILE=rx.conf
west flash build_flrc_rx
```

Grave o firmware do transmissor em uma placa e o do receptor na outra. O transmissor envia uma série de 100 pacotes com intervalo de 200 ms e depois faz uma pausa de dois segundos antes da próxima série:

```bash title="Serial Output"
LR2021 firmware: major=0x01 minor=0x18
FLRC TX configuration:
  frequency : 866500000 Hz
  bitrate   : 2600000 bps, BW 2666000 Hz, CR 3/4, BT 0.5
TX seq=0/99 len=255 start=613 ms end=614 ms
TX series 1 done: sent=100, payload=255 B, span=20087 ms, payload rate=10155 bps
```

O receptor registra cada pacote, exibe os primeiros bytes da carga útil quando a verificação falha e imprime uma linha de resumo por série:

```bash title="Serial Output"
RX seq=0/99 len=255 rssi=-32 dBm
RX series 1 done: ok=100/100 lost=0 crc_err=0 PER=0.00% bit_err=0/204000 bits BER=0 ppm rssi_avg=-32.0 dBm payload_rate=10155 bps
```

<br />

| Propriedade | Padrão | Significado |
| --- | --- | --- |
| `flrc-test-freq-hz` | 866500000 | Portadora, 866,5 MHz |
| `flrc-test-tx-power-dbm` | 14 | Potência de saída |
| `flrc-test-payload-len` | 255 | Bytes por pacote |
| `flrc-test-packet-count` | 100 | Pacotes por série |
| `flrc-test-sync-word` | `0x90 0x56 0x34 0x12` | Palavra de sincronização de quatro bytes, deve ser igual nas duas extremidades |

<br />

:::caution
O arquivo de sobreposição da aplicação reduz o clock SPI do Wio-LR2021 para `8 MHz` (em vez de 16 MHz) para evitar a corrupção de dados durante as leituras longas da FIFO de RX.
:::

Para uma **medição da taxa de erro de bits**, compile ambas as extremidades usando os arquivos de configuração de BER. O **CRC** está DESATIVADO nessa configuração, portanto uma carga útil corrompida ainda é contabilizada como recebida e seus bits são comparados com o padrão esperado:

```bash
cd wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_flrc_test

# transmitter
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_flrc_tx_ber -- -DBOARD_ROOT=../ -DEXTRA_CONF_FILE=ber_tx.conf
west flash build_flrc_tx_ber

# receiver, stops after three series
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_flrc_rx_ber -- -DBOARD_ROOT=../ -DEXTRA_CONF_FILE=ber_rx.conf
west flash build_flrc_rx_ber
```

<br />

:::caution
Ambas as extremidades de um enlace devem usar o mesmo modo de CRC. Misturar `ber_*.conf` com a configuração normal produz um enlace que nunca informa um pacote válido.
:::

## 3. Uplink LoRaWAN

O exemplo de uplink LoRaWAN executa o LoRa Basics Modem sobre o mesmo driver. Ele se conecta a um servidor de rede via OTAA, envia **três uplinks** na `port 101` com intervalos de cinco segundos e depois mantém um uplink periódico na mesma porta por meio de um **alarme de 60 segundos**. Pressionar **USER** envia o contador de uplinks na `port 102`.

Insira suas credenciais em um arquivo de sobreposição local. O arquivo `boards/user_keys.overlay` incluído no repositório é apenas um modelo que contém somente zeros, e `CMakeLists.txt` dá preferência a `boards/user_keys.overlay.local` quando esse arquivo existe:

```c title="boards/user_keys.overlay.local"
/ {
	zephyr,user {
		user-lorawan-device-eui  = <0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00>;
		user-lorawan-join-eui    = <0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00>;
		user-lorawan-gen_app-key = <0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
					    0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00>;
		user-lorawan-app-key     = <0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00
					    0x00 0x00 0x00 0x00 0x00 0x00 0x00 0x00>;
		user-lorawan-region      = "US_915";
	};
};
```

Preencha os valores do dispositivo registrado no seu servidor de rede. Eles são matrizes de bytes na ordem em que o servidor os exibe. `user-lorawan-region` é o nome da região sem o prefixo `SMTC_MODEM_REGION_` e deve corresponder ao do servidor.

```bash
cd wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_lorawan_uplink
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_lorawan -- -DBOARD_ROOT=../
west flash -d build_lorawan
```

**Conecte-se ao LNS:**

<details>
<summary>Saída serial: OTAA do dispositivo</summary>

```bash
[00:00:46.472,000] <inf> lorawan: DevEUI
                                  70 b3 d5 7e d0 07 8a a7                          |p..~....         
[00:00:46.472,000] <inf> lorawan: JoinEUI
                                  00 00 00 00 00 00 00 00                          |........         
[00:00:46.472,000] <inf> lorawan: DevNonce 0x1b, stack_id 0
[00:00:46.473,000] <inf> lorawan: 

[00:00:46.473,000] <inf> lorawan:   *************************************
[00:00:46.473,000] <inf> lorawan:   * Send Payload  for stack_id = 0
[00:00:46.473,000] <inf> lorawan:   *************************************
[00:00:46.473,000] <inf> lorawan:   Tx  LoRa at 49468 ms: freq:904700000, SF10, BW125, len 23 bytes 22 dBm, fcnt_up 1, toa = 371
[00:00:49.847,000] <inf> lorawan: 

[00:00:49.848,000] <inf> lorawan:   *************************************
[00:00:49.848,000] <inf> lorawan:   *  TX DONE
[00:00:49.848,000] <inf> lorawan:   *************************************
[00:00:49.909,000] <inf> lorawan: 

[00:00:49.909,000] <inf> lorawan:   Open Rx1 for Hook Id = 4
[00:00:49.909,000] <inf> lorawan:   RX1 LoRa at 54842 ms: freq:925700000, SF10, BW500, sync word = 0x34
[00:00:49.909,000] <inf> lorawan:   Timer will expire in 4934 ms
[00:00:54.963,000] <inf> lorawan: 

[00:00:54.963,000] <inf> lorawan:   *************************************
[00:00:54.963,000] <inf> lorawan:   * Receive a Valid downlink Rx1 for stack_id = 0, rssi: -37 dBm, snr: 10 dB
[00:00:54.963,000] <inf> lorawan:   *************************************
[00:00:54.963,000] <inf> lorawan:  update join procedure
[00:00:54.963,000] <inf> lorawan:  DevAddr= 260c2416
[00:00:54.963,000] <inf> lorawan:  MacRx1DataRateOffset= 0
[00:00:54.963,000] <inf> lorawan:  MacRx2DataRate= 8
[00:00:54.963,000] <inf> lorawan:  MacRx1Delay= 5
[00:00:55.023,000] <inf> usp: Event received: JOINED
[00:00:55.023,000] <inf> usp: OTAA join completed in 54 s
[00:00:55.023,000] <inf> usp: [PASS] OTAA join
```

</details>

**Verificação de uplink:**

Depois que o dispositivo ingressar no LNS, ele enviará **três** uplinks consecutivos para verificar a conectividade de uplink:

<details>
<summary>Saída serial: verificação de uplink</summary>

```bash
[00:02:29.828,000] <inf> usp: Event received: TXDONE (SENT)
[00:02:29.829,000] <inf> usp: Uplink 3/3 sent
[00:02:29.829,000] <inf> usp: [PASS] Uplink
[00:02:29.829,000] <inf> usp: ================ TEST SUMMARY ================
[00:02:29.829,000] <inf> usp:   Modem initialization : PASS
[00:02:29.829,000] <inf> usp:   Credentials          : PASS
[00:02:29.829,000] <inf> usp:   OTAA join            : PASS
[00:02:29.829,000] <inf> usp:   Uplink               : PASS
[00:02:29.829,000] <inf> usp: ----------------------------------------------
[00:02:29.829,000] <inf> usp:   4 checks, 0 failed, 0 skipped
[00:02:29.829,000] <inf> usp: ==============================================
[00:02:29.829,000] <inf> usp: LoRaWAN join/uplink test PASSED
[00:03:29.829,000] <inf> usp: Event received: ALARM
[00:03:29.829,000] <inf> lorawan: add send task
[00:03:29.829,000] <inf> lorawan:  User LoRaWAN tx on FPort 101
```

</details>

**Uplink periódico:**

Em seguida, o dispositivo envia dados uma vez por minuto usando um contador que começa em `01` e é incrementado em `FPort 101`. Você pode monitorar os dados em tempo real no console, conforme mostrado abaixo:

<details>
<summary>Saída serial: uplink periódico</summary>

```bash
[00:03:29.829,000] <inf> lorawan: add send task
[00:03:29.829,000] <inf> lorawan:  User LoRaWAN tx on FPort 101
[00:03:29.829,000] <inf> lorawan: 

[00:03:29.829,000] <inf> lorawan:   *************************************
[00:03:29.829,000] <inf> lorawan:   * Send Payload  for stack_id = 0
[00:03:29.829,000] <inf> lorawan:   *************************************
[00:03:29.830,000] <inf> lorawan:   Tx  LoRa at 210646 ms: freq:904900000, SF7, BW125, len 17 bytes -6 dBm, fcnt_up 12, toa = 52
[00:03:30.706,000] <inf> lorawan: 

[00:03:30.706,000] <inf> lorawan:   *************************************
[00:03:30.706,000] <inf> lorawan:   *  TX DONE
[00:03:30.706,000] <inf> lorawan:   *************************************
[00:03:30.706,000] <inf> lorawan: 

[00:03:30.706,000] <inf> lorawan:   Open Rx1 for Hook Id = 4
[00:03:30.706,000] <inf> lorawan:   RX1 LoRa at 215692 ms: freq:926300000, SF7, BW500, sync word = 0x34
[00:03:30.706,000] <inf> lorawan:   Timer will expire in 4986 ms
[00:03:35.717,000] <inf> lorawan: 

[00:03:35.717,000] <inf> lorawan:   *************************************
[00:03:35.717,000] <inf> lorawan:   * RX1 Timeout for stack_id = 0
[00:03:35.717,000] <inf> lorawan:   *************************************
[00:03:35.717,000] <inf> lorawan: 

[00:03:35.718,000] <inf> lorawan:   Open Rx2 for Hook Id = 4
[00:03:35.718,000] <inf> lorawan:   RX2 LoRa at 216705 ms: freq:923300000, SF12, BW500, sync word = 0x34
[00:03:35.718,000] <inf> lorawan:   Timer will expire in 988 ms
[00:03:36.765,000] <inf> lorawan: 

[00:03:36.765,000] <inf> lorawan:   *************************************
[00:03:36.765,000] <inf> lorawan:   * RX2 Timeout for stack_id = 0
[00:03:36.765,000] <inf> lorawan:   *************************************
[00:03:36.766,000] <inf> usp: Event received: TXDONE (SENT)
```

</details>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/lorawan_periodical_uplink.png" style={{width:1000, height:'auto'}}/></div>

<br />

**Uplink acionado por botão:**

<details>
<summary>Saída serial: uplink acionado por botão</summary>

```bash
[00:34:53.643,000] <inf> usp: Button pushed
[00:34:57.973,000] <inf> lorawan: 

[00:34:57.973,000] <inf> lorawan:   *************************************
[00:34:57.973,000] <inf> lorawan:   *  TX DONE
[00:34:57.973,000] <inf> lorawan:   *************************************
[00:34:57.973,000] <inf> lorawan: 

[00:34:57.973,000] <inf> lorawan:   Open Rx1 for Hook Id = 4
[00:34:57.973,000] <inf> lorawan:   RX1 LoRa at 2102958 ms: freq:923300000, SF7, BW500, sync word = 0x34
[00:34:57.973,000] <inf> lorawan:   Timer will expire in 4985 ms
[00:35:02.983,000] <inf> lorawan: 

[00:35:02.983,000] <inf> lorawan:   *************************************
[00:35:02.983,000] <inf> lorawan:   * RX1 Timeout for stack_id = 0
[00:35:02.983,000] <inf> lorawan:   *************************************
[00:35:02.983,000] <inf> lorawan: 

[00:35:02.983,000] <inf> lorawan:   Open Rx2 for Hook Id = 4
[00:35:02.983,000] <inf> lorawan:   RX2 LoRa at 2103970 ms: freq:923300000, SF12, BW500, sync word = 0x34
[00:35:02.983,000] <inf> lorawan:   Timer will expire in 987 ms
[00:35:04.030,000] <inf> lorawan: 

[00:35:04.030,000] <inf> lorawan:   *************************************
[00:35:04.030,000] <inf> lorawan:   * RX2 Timeout for stack_id = 0
[00:35:04.030,000] <inf> lorawan:   *************************************
[00:35:04.030,000] <inf> usp: Event received: TXDONE (SENT)
```

</details>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/lorawan_button_trigger_uplink.png" style={{width:1000, height:'auto'}}/></div>

<br />

**Downlink agendado:** 

Agende um pacote de downlink no TTN usando a opção `Messaging`. Especifique a porta do quadro (`FPort 1`) e o conteúdo dos dados (`AA BB CC DD`) e clique em **Schedule downlink**. Você verá que a carga útil está aguardando na fila; quando o próximo uplink chegar, o pacote de downlink será enviado pelo servidor de rede e recebido pelo dispositivo.

<details>
<summary>Saída: downlink agendado</summary>

```bash
[00:45:29.842,000] <inf> lorawan: add send task
[00:45:29.843,000] <inf> lorawan:  User LoRaWAN tx on FPort 101
[00:45:29.843,000] <inf> lorawan: 

[00:45:29.843,000] <inf> lorawan:   *************************************
[00:45:29.843,000] <inf> lorawan:   * Send Payload  for stack_id = 0
[00:45:29.843,000] <inf> lorawan:   *************************************
[00:45:29.843,000] <inf> lorawan:   Tx  LoRa at 2734120 ms: freq:904300000, SF7, BW125, len 17 bytes -6 dBm, fcnt_up 55, toa = 52
[00:45:34.180,000] <inf> lorawan: 

[00:45:34.180,000] <inf> lorawan:   *************************************
[00:45:34.180,000] <inf> lorawan:   *  TX DONE
[00:45:34.180,000] <inf> lorawan:   *************************************
[00:45:34.181,000] <inf> lorawan: 

[00:45:34.181,000] <inf> lorawan:   Open Rx1 for Hook Id = 4
[00:45:34.181,000] <inf> lorawan:   RX1 LoRa at 2739166 ms: freq:924500000, SF7, BW500, sync word = 0x34
[00:45:34.181,000] <inf> lorawan:   Timer will expire in 4986 ms
[00:45:39.193,000] <inf> lorawan: 

[00:45:39.193,000] <inf> lorawan:   *************************************
[00:45:39.193,000] <inf> lorawan:   * Receive a Valid downlink Rx1 for stack_id = 0, rssi: -31 dBm, snr: 11 dB
[00:45:39.193,000] <inf> lorawan:   *************************************
[00:45:39.193,000] <inf> usp: Event received: DOWNDATA
[00:45:39.193,000] <inf> usp: Data received on port 1
[00:45:39.193,000] <inf> usp: Event received: TXDONE (SENT)
```

</details>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/lorawan_schedule_downlink.png" style={{width:1000, height:'auto'}}/></div>

<br />

A verificação de credenciais é intencional. No overlay de modelo, todos os bytes são zero; portanto, uma compilação que não incluiu o arquivo local registra `Placeholder credentials, the OTAA join is skipped` em vez de desperdiçar tentativas de ingresso no servidor.

:::caution
Mantenha as chaves reais fora do repositório. `boards/user_keys.overlay.local` é ignorado pelo Git intencionalmente: se você copiar o exemplo para seu próprio projeto, copie também a regra de exclusão.
:::

## Solução de problemas

**P1: O autoteste de RF falha em "SPI / LR2021 version"**

O primeiro teste lê a versão do chip via SPI e a compara com `0x01`/`0x18`. Uma divergência geralmente indica um firmware mais antigo do transceptor, não uma falha de conexão. Um barramento que retorna apenas `0x00` ou `0xFF` indica uma falha de conexão: verifique se a antena não está causando um curto na placa e, em seguida, reconecte o módulo.

**P2: "RF TX" atinge o tempo limite sem uma interrupção "TX_DONE"**

O rádio concluiu a transação SPI, mas nunca ativou DIO8. Verifique se a linha de interrupção não está sendo mantida em nível baixo por um shield e se o TCXO iniciou: sem uma referência estável, o rádio nunca entra em TX. A ausência de uma antena também pode acionar o circuito de proteção em alguns módulos.

**P3: O nível de ruído de fundo do RSSI está alto demais**

Um valor próximo de `-30 dBm` em vez de `-110 dBm` significa que o receptor está captando um transmissor próximo, geralmente a segunda placa do teste de enlace. Desligue a outra placa ou afaste-a alguns metros antes de avaliar o nível de ruído de fundo.

**P4: O receptor FLRC nunca informa o recebimento de um pacote**

Três causas explicam quase todos os casos: as funções estão trocadas (dois transmissores), as duas placas têm configurações diferentes de `flrc-test-sync-word` ou do modo CRC, ou as imagens BER e normal estão misturadas no mesmo enlace. Recompile ambas as extremidades com a mesma configuração e grave primeiro o receptor.

**P5: O ingresso no LoRaWAN falha com `JOINFAIL` repetidos**

Verifique se a região corresponde à do servidor, se `DevEUI`, `JoinEUI` e `Appkey` foram copiados sem alterar a ordem dos bytes e se o gateway está realmente encaminhando os dados. Um dispositivo fora de alcance apresenta a mesma falha, portanto, verifique o registro do gateway antes de alterar o firmware. O ingresso pode exigir algumas tentativas, e o exemplo aguarda até `CONFIG_LORAWAN_TEST_JOIN_TIMEOUT_S` (180 s por padrão) antes de informar uma falha.

## Recursos

- 🔗 [Espaço de trabalho Zephyr para o Wio-LR2021 Dev Kit](https://github.com/DavidDu-Seeed/wio-lr2021-dev-kit-zephyr)

- 📄 [Esquema da placa principal do Wio-LR2021 Dev Kit](https://files.seeedstudio.com/products/100038329/doc/Wio-LR2021_Dev_Kit_Schematic.pdf)

- 📄 [Esquema do Media HAT do Wio-LR2021 Dev Kit](https://files.seeedstudio.com/products/100038329/doc/Wio-LR2021_Dev_Kit_Media_HAT_Schematic.pdf)

- 🗃️ [Documentação dos componentes de hardware](https://files.seeedstudio.com/products/100038329/doc/Hardware_Component_Documentation.zip)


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
