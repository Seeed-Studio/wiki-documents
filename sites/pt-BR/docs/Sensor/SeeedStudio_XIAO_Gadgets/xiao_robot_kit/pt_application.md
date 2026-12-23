---
description: Exemplos de aplicação para o XIAO Robot Kit — grave o projeto de controle remoto via web e dirija o carrinho a partir de uma página do navegador, ou grave o firmware BLE e dirija-o a partir de qualquer ferramenta BLE.
title: Aplicação
keywords:
  - xiao robot kit
  - esp32s3
  - controle remoto wi-fi
  - controle remoto web
  - monitoramento de bateria
  - ble gatt
  - esp-idf
  - arduino sketch
  - aplicação de robô
image: https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/xiao_robot_kit.webp
slug: /xiao_robot_kit_application
sku: 100058302
sidebar_position: 3
last_update:
  date: 11/13/2026
  author: Atul
createdAt: '2026-11-13'
updatedAt: '2026-11-13'
url: https://wiki.seeedstudio.com/pt-br/xiao_robot_kit_application/
---

# Aplicação

<div class="table-center">
<table align="center">
  <tr>
    <th>XIAO Robot Kit</th>
    <th>XIAO Robot Board</th>
  </tr>
  <tr>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/xiao_robot_kit.jpg" style={{width:320, height:'auto'}}/></div></td>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/bazaar_xiao_robot_board1.jpg" style={{width:320, height:'auto'}}/></div></td>
  </tr>
  <tr>
    <td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/catalog/product/view/id/7054" target="_blank"><strong><span><font color={'FFFFFF'} size={'4'}> Adquira agora 🖱️</font></span></strong></a></div></td>
    <td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/catalog/product/view/id/7055" target="_blank"><strong><span><font color={'FFFFFF'} size={'4'}> Adquira agora 🖱️</font></span></strong></a></div></td>
  </tr>
</table>
</div>

## Visão geral

Dois exemplos, do mais fácil ao mais avançado — dirija o carrinho a partir de uma página do navegador e depois a partir de uma ferramenta BLE. Ambos seguem os mesmos três passos: gravar, conectar e dirigir.

- **[Aplicação 1: Dirigir a partir de um navegador](#app-1-browser)** — a placa serve sua própria página via Wi-Fi. Nada para instalar.
- **[Aplicação 2: Enviar comandos BLE](#app-2-ble)** — a placa se torna um periférico BLE, e qualquer cliente BLE pode escrever comandos para ela.

Ambos os projetos estão no [repositório de exemplos](https://github.com/Seeed-Projects/XIAO-Robot-Kit), um diretório para cada. Abra-o quando quiser mudar como o carrinho se move. Pinos, fiação e alimentação são abordados em [Primeiros Passos](https://wiki.seeedstudio.com/pt-br/xiao_robot_kit_getting_started/) e em [Experimentos de Hardware](https://wiki.seeedstudio.com/pt-br/xiao_robot_kit_hardware_experiments/).

## Aplicação 1: Dirigir a partir de um navegador via Wi-Fi {#app-1-browser}

Envie um projeto e o kit se torna um servidor web: a página que ele serve é todo o controle remoto, então não há app para instalar nem biblioteca para adicionar.

### Peças necessárias

- Um **XIAO Robot Kit** com uma bateria carregada no **conector de bateria** — os motores puxam mais do que uma porta USB consegue fornecer
- Um celular ou notebook na mesma rede Wi-Fi que a placa
- Arduino IDE com o **esp32 core 3.x** instalado, conforme descrito em [Primeiros Passos](https://wiki.seeedstudio.com/pt-br/xiao_robot_kit_getting_started/)
- O chassi do carrinho em que isso roda — se quiser imprimi-lo, os arquivos 3D estão na seção **Resources** de [Primeiros Passos](https://wiki.seeedstudio.com/pt-br/xiao_robot_kit_getting_started/#resources), em **Mechanical Design**

### Configure seu Wi-Fi

O Wi-Fi fica em um único lugar: `WIFI_SSID` e `WIFI_PASS`, as duas linhas no topo de `examples/xiao_robot_kit_web_remote/src/app/car_config.h`, ambas definidas como `HelloWorld`. Substitua-as pelo nome e senha da sua própria rede — a placa só entra depois que ambos coincidirem com o seu roteador, e uma nova gravação em outra rede também muda o endereço que a placa imprime na inicialização.

:::tip
A placa se conecta apenas a redes de **2,4 GHz**. Se o seu roteador publicar um único nome para ambas as bandas, dê um SSID próprio para a banda de 2,4 GHz e use esse.
:::

### Envie o projeto

- Abra `examples/xiao_robot_kit_web_remote/xiao_robot_kit_web_remote.ino` na Arduino IDE.
- Em **Tools > Board**, selecione `XIAO_ESP32S3_PLUS`.
- Em **Tools > Port**, selecione a porta que apareceu quando você conectou a placa.
- Clique em **Upload** (→).

### Abra a página

Abra o monitor serial a 115200 baud. Assim que a placa entrar na sua rede, ela imprime duas linhas: o IP que recebeu e o endereço da página. O seu roteador distribui os endereços, então o endereço na captura de tela abaixo não será o mesmo que você verá.

Copie o endereço do seu próprio log e cole no navegador. Esse sempre funciona.

Tente `http://xiaorobot.local` primeiro: é mais curto para digitar e sobrevive a um novo IP porque o firmware anuncia o próprio nome via mDNS. Algumas redes bloqueiam mDNS e o nome não será resolvido nelas — o IP do seu log é então a forma de acesso.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app1_serial_log.jpg" style={{width:700, height:'auto'}}/></div>

### Dirija

1. Ligue o carrinho e deixe-o parado por 3–5 s: o giroscópio faz uma leitura de taxa zero sem interrupções, e uma tentativa perturbada é repetida uma vez.
2. Segure uma tecla de direção para dirigir e solte para parar.
3. Pressione **CALIBRATE** na página sempre que o carrinho tiver sido levantado ou levado um tranco, e mantenha-o parado até o aviso *Calibrating* sumir — é isso que zera novamente o giroscópio.
4. Pressione a tecla central para parar imediatamente — a barra de espaço e Esc fazem o mesmo.
5. **SET FORWARD** torna o rumo atual o novo “frente”; **HOLD** repete a última direção enquanto nenhuma tecla estiver pressionada.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app1_phone_driving.gif" style={{width:320, height:'auto'}}/></div>

### O que você deve ver

- A telemetria chega cinco vezes por segundo, e uma janela de log espelha tudo o que o firmware imprime, para que o carrinho possa ser monitorado sem cabo USB conectado.
- A linha da bateria mostra a contagem ADC bruta ao lado da tensão, por exemplo `ADC 2312 · 8.47 V`.
- Se o link Wi-Fi cair, o carrinho para sozinho em até 1,5 s.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app1_page_on_phone.jpg" style={{width:320, height:'auto'}}/></div>

:::tip
A medição da bateria fica no **conector de bateria**, não na entrada de 5 V. O PMIC BQ25886 carrega e eleva a tensão do pack, então apenas com USB-C esse conector já lê 8,3–8,4 V — 8,5 V é normal, não um erro de calibração. O firmware considera 8,40 V como cheio e 6,00 V como vazio.
:::

## Aplicação 2: Enviar comandos BLE a partir de uma ferramenta {#app-2-ble}

Este é um projeto ESP-IDF em vez de um Arduino sketch. Ele transforma o kit em um periférico BLE com uma única característica gravável, e tudo o que você escrever ali roda como o mesmo comando aceito pelo shell `robot>` — o celular é um controle remoto para o firmware que você já tem.

### Peças necessárias

- Um **XIAO Robot Kit** e um cabo USB-C
- **VS Code** com a **extensão ESP-IDF** e ESP-IDF **v6.1**
- Um app de scanner BLE no seu celular, como o nRF Connect
- O chassi do carrinho em que isso roda — se quiser imprimi-lo, os arquivos 3D estão na seção **Resources** de [Primeiros Passos](https://wiki.seeedstudio.com/pt-br/xiao_robot_kit_getting_started/#resources), em **Mechanical Design**

### Grave o firmware

- Clique com o botão direito na pasta `examples/xiao_robot_kit_ble_control` e escolha **Open with Code** — a extensão assume o projeto a partir daí.
- Se ela pedir um alvo, escolha `esp32s3`; se pedir uma porta, selecione a que apareceu quando você conectou a placa.
- Pressione **Build** na barra de status do ESP-IDF e depois **Flash**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app2_idf_build_bar.jpg" style={{width:700, height:'auto'}}/></div>

Nada mais precisa ser configurado: a flash de 16 MB, a PSRAM de 8 MB e o console USB Serial/JTAG já estão definidos em `sdkconfig.defaults`.

Abra o monitor quando a gravação terminar — ele cai em um prompt `robot>`. Digite `drive 20 20` e depois `stop`. Se o carrinho andar por cima do cabo, o firmware está ok e o que restar para corrigir está no rádio.

### Conecte e escreva

1. Procure por **XIAO Robot Kit** e conecte — as capturas abaixo usam o **nRF Connect**, e o [Experimento 2 em Experimentos de Hardware](https://wiki.seeedstudio.com/pt-br/xiao_robot_kit_hardware_experiments/#exp-2-ble) aborda esse app em mais detalhes.
2. Abra o serviço `a2f39c10-7e4b-4d21-8a61-0f3bc9d15001`, escolha a única característica `a2f39c11-7e4b-4d21-8a61-0f3bc9d15001` abaixo dele e assine as notificações.
3. Mantenha o formato de escrita em **UTF-8** e escreva `drive 20 20`.

<table align="center" style={{display:'table', tableLayout:'fixed', width:'100%'}}>
<tr>
  <td style={{padding:'4px'}}><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app2_ble_scan.jpg" style={{width:'100%', height:'auto'}}/></div></td>
  <td style={{padding:'4px'}}><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app2_ble_write_format.jpg" style={{width:'100%', height:'auto'}}/></div></td>
</tr>
</table>

Ambas as rodas giram e a característica notifica de volta `OK|drive 20 20|$`. Escreva `stop` para encerrar a movimentação.

<table align="center" style={{display:'table', tableLayout:'fixed', width:'100%'}}>
<tr>
  <td style={{padding:'4px'}}><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app2_ble_write.jpg" style={{width:'100%', height:'auto'}}/></div></td>
  <td style={{padding:'4px'}}><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app2_ble_reply.jpg" style={{width:'100%', height:'auto'}}/></div></td>
</tr>
</table>

Um comando que o shell não conhece responde `ERR|UNKNOWN|$`, um que falhou durante a execução responde `ERR|EXEC|$`, e uma escrita acima de 63 bytes responde `ERR|LENGTH|$` — 63 bytes é tudo o que uma única escrita carrega, então um comando no comprimento máximo precisa de um ATT MTU de 66.

A placa sai de fábrica chamada **XIAO Robot Kit**. Renomeie-a escrevendo `btname set XIAO-Robot-Kit-01`: de 1 a 26 caracteres dentre `A-Z`, `a-z`, `0-9`, `.`, `_` e `-`, guardados em NVS, de modo que sobrevivem a ciclos de energia e novas gravações.

### Comandos que valem a pena testar

<table align="center" style={{display:'table', width:'100%'}}>
  <thead>
    <tr><th>Command</th><th>O que faz</th></tr>
  </thead>
  <tbody>
    <tr><td>`drive <left> <right>`</td><td>PWM em malha aberta, de `-100` a `100`, rodando até `stop`</td></tr>
    <tr><td>`speed <left> <right>`</td><td>A mesma faixa no PID do encoder: `100` pede 5766 contagens/s</td></tr>
    <tr><td>`stop`</td><td>Cancela o que estiver rodando e desliga ambas as rodas</td></tr>
    <tr><td>`move_forward`, `spin_clockwise`</td><td>Medição por IMU: um segundo em linha reta ou uma volta completa de 360°</td></tr>
    <tr><td>`rgb <r> <g> <b>`</td><td>A faixa de luz de 10 pixels</td></tr>
  </tbody>
</table>

O firmware aceita 45 comandos no total, e `examples/xiao_robot_kit_ble_control/README.md` no repositório documenta cada um deles. Cada um também funciona no shell `robot>`, que é o lugar mais rápido para depurar.

### Segurança

- Levante as rodas da mesa para o primeiro teste e mantenha o interruptor de energia ao alcance.
- Não há tempo limite de inatividade: `drive`, `speed` e os presets continuam em execução até que `stop` ou outro comando de direção chegue.
- Uma desconexão BLE ou um reset do NimBLE interrompe todos os motores e cancela qualquer preset em execução.

## FAQs

### P1: A página não abre no navegador

R: Leia primeiro o log serial. Sem uma linha de IP, a placa nunca entrou na rede — verifique o SSID, a senha e a banda de 2,4 GHz. Se o log realmente mostrar um IP e a página ainda não carregar, a solicitação não está chegando à placa: um endereço errado, um telefone em uma rede diferente ou um roteador com isolamento de AP ativado.

## Suporte Técnico e Discussão de Produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte para garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>