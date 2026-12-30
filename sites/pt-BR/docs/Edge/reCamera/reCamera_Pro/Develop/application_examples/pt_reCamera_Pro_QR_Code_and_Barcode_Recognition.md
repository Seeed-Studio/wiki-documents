---
description: Use a reCamera Pro para reconhecer códigos QR e códigos de barras e visualizar vídeo ao vivo diretamente ou por meio de um proxy Windows/Linux.
title: Reconhecimento de códigos QR e códigos de barras com a reCamera Pro
keywords:
  - IA na borda
  - reCamera Pro
  - Código QR
  - Reconhecimento de códigos de barras
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_qr_code_barcode
sku: 10003420
sidebar_position: 4
sidebar_label: 'Reconhecimento de códigos QR e códigos de barras'
last_update:
  date: 12/28/2026
  author: yylin
createdAt: 2026-10-16T00:00:00.000Z
updatedAt: '2026-10-16'
url: https://wiki.seeedstudio.com/pt-br/recamera_pro_qr_code_barcode/
---

# Reconhecimento de códigos QR e códigos de barras com a reCamera Pro

Este guia explica como obter o código-fonte, compilar e instalar o aplicativo de reconhecimento de códigos QR e códigos de barras na reCamera Pro e escolher como visualizar o vídeo ao vivo: diretamente do dispositivo ou por meio de um proxy Windows/Linux. Ele segue a estrutura orientada a tarefas usada na Wiki da Seeed reCamera Pro. Referências: [Guia de início rápido da reCamera Pro](https://wiki.seeedstudio.com/pt-br/recamera_pro_getting_started/) e [SDK e aplicativo mínimo](https://wiki.seeedstudio.com/pt-br/recamera_pro_sdk_setup/).

## Antes de começar

- Conecte a reCamera Pro a uma rede pela qual seu computador possa acessá-la. Se necessário, siga o [guia de acesso Wi-Fi](https://wiki.seeedstudio.com/pt-br/recamera_pro_wifi_access/) e anote o endereço IP do dispositivo.
- Use um computador Linux ou WSL em um host Linux de 64 bits para compilação cruzada. A configuração do SDK baixa vários gigabytes de arquivos de compilação para o dispositivo de destino, portanto, são necessários uma conexão com a Internet e espaço livre suficiente em disco.
- O acesso direto ao vídeo requer um navegador que possa se conectar ao dispositivo pela rede.
- Para usar um proxy Windows ou Linux, instale o Nginx e o FFmpeg no computador proxy. O proxy Linux também requer uma compilação do FFmpeg com o codificador `libx264`. O executável go2rtc para Windows está incluído neste repositório.
- Conclua a configuração inicial do dispositivo na interface Web. Ative o SSH em **Device Info → Connection Settings** antes de usar os comandos de implantação abaixo. O [Guia de início rápido](https://wiki.seeedstudio.com/pt-br/recamera_pro_getting_started/) da Seeed aborda o primeiro acesso e a configuração de rede.

## Implante o aplicativo na reCamera Pro

Instale e execute o aplicativo de reconhecimento na reCamera Pro antes de abrir sua página web. Este projeto é destinado à arquitetura RV1126B/aarch64; um programa x86 comum compilado para um computador Windows ou Linux não pode ser executado no dispositivo.

### 1. Obtenha o código-fonte e instale o SDK de compilação cruzada

O código-fonte do aplicativo está hospedado em [yyling0101-a11y/recamera_pro_qr_code](https://github.com/yyling0101-a11y/recamera_pro_qr_code). Instale as ferramentas do host e, em seguida, clone o código-fonte do aplicativo e o [SDK de compilação cruzada da reCamera Pro](https://github.com/Seeed-Projects/recamera_pro_toolchain) da Seeed, que é separado e fornece o compilador RV1126B e o sysroot de destino.

```bash
sudo apt update
sudo apt install -y git cmake ninja-build pkg-config
mkdir -p ~/recamera_pro_workspace
cd ~/recamera_pro_workspace
git clone https://github.com/yyling0101-a11y/recamera_pro_qr_code.git
git clone https://github.com/Seeed-Projects/recamera_pro_toolchain.git
cd recamera_pro_toolchain
./scripts/setup.sh
source scripts/env.sh
bash scripts/check-sdk.sh
```

O `setup.sh` baixa a cadeia de ferramentas e o sysroot do SDK a partir da versão disponibilizada pela Seeed. Ao usar o WSL, mantenha o SDK no sistema de arquivos Linux; não o extraia em `/mnt/c`.

### 2. Compile o aplicativo

O aplicativo é vinculado às bibliotecas GStreamer, OpenCV, ZBar e Mosquitto de destino. Use o sysroot do SDK; as bibliotecas x86 do host não podem ser usadas para o binário do dispositivo.

```bash
cd ~/recamera_pro_workspace/recamera_pro_qr_code
export RECAMERA_SDK_ROOT="$(cd ../recamera_pro_toolchain && pwd)"
source "$RECAMERA_SDK_ROOT/scripts/env.sh"
cmake -S cpp -B cpp/build -G Ninja \
  -DCMAKE_TOOLCHAIN_FILE="$RECAMERA_SDK_ROOT/cmake/recamera-pro-toolchain.cmake" \
  -DCMAKE_BUILD_TYPE=Release
cmake --build cpp/build -j4
file cpp/build/qr_pro
```

O último comando deve informar `ARM aarch64`. Se o CMake ou o vinculador informar que faltam cabeçalhos ou bibliotecas do GStreamer, OpenCV, ZBar ou Mosquitto, verifique se a configuração do SDK foi concluída e se essas bibliotecas de destino estão presentes no sysroot. Não instale versões x86 para o host para resolver um erro de compilação cruzada.

### 3. Prepare o dispositivo e copie o aplicativo

Conecte o dispositivo ao host com um cabo USB de dados e ligue-o, ou conecte-o à mesma LAN do host. O endereço USB padrão é `192.168.42.1`; use o endereço indicado pela sua rede se for diferente. Acesse via SSH como `root` usando a senha do dispositivo configurada durante a configuração inicial. Na primeira conexão SSH, verifique a impressão digital do host. Crie o diretório do aplicativo e copie o executável, a página web, a configuração do go2rtc para o dispositivo e os scripts de inicialização:

```bash
ssh root@192.168.42.1 'mkdir -p /userdata/qr_rec'
scp cpp/build/qr_pro web/index.html web/go2rtc-recamerapro.yaml \
  scripts/S97qr_go2rtc scripts/S98qr_pro root@192.168.42.1:/userdata/qr_rec/
```

### 4. Instale e inicie os serviços

Acesse o dispositivo e execute:

```bash
ssh root@192.168.42.1
cd /userdata/qr_rec
cp go2rtc-recamerapro.yaml go2rtc.yaml
mkdir -p www
mv index.html www/index.html
chmod 755 qr_pro S97qr_go2rtc S98qr_pro
cp S97qr_go2rtc S98qr_pro /etc/init.d/
/etc/init.d/S97qr_go2rtc start
/etc/init.d/S98qr_pro start
```

O `S97qr_go2rtc` usa o executável go2rtc já instalado no dispositivo para ler o fluxo principal H.264 produzido pelo `rkipc`. O `S98qr_pro` inicia o aplicativo de códigos QR. Os scripts de inicialização em `/etc/init.d/` são executados automaticamente quando o dispositivo é iniciado. Se as credenciais MQTT estiverem configuradas em `/userdata/qr_mqtt.env`, o script de inicialização do aplicativo as carregará. O vídeo e os resultados via WebSocket continuam disponíveis se o MQTT não tiver sido configurado.

### 5. Verifique os serviços do dispositivo

Abra `http://192.168.42.1:8766/` em um navegador. Confirme se a página carrega, se o status muda para “Results connected” e se o vídeo ao vivo aparece. Você também pode verificar os processos e registros no dispositivo:

```bash
ldd /userdata/qr_rec/qr_pro
ps | grep -E 'qr_pro|go2rtc'
tail -n 50 /userdata/qr_rec/qr_pro.log
tail -n 50 /userdata/qr_rec/qr_go2rtc.log
```

Verifique se o `ldd` não informa `not found`. A imagem do dispositivo deve fornecer as bibliotecas de execução GStreamer, OpenCV, ZBar e Mosquitto usadas pelo binário.

O acesso direto ao vídeo requer que a porta TCP 1986 e a porta TCP/UDP 8557 estejam acessíveis a partir da rede do navegador. Se a página não carregar, verifique primeiro `/userdata/qr_rec/qr_pro.log`. Se a página e os resultados da leitura funcionarem, mas o vídeo estiver preto, verifique o registro do go2rtc e essas portas.

### 6. Atualize uma instalação existente

Após recompilar, repita a etapa de cópia e reinicie os serviços no dispositivo:

```bash
/etc/init.d/S97qr_go2rtc restart
/etc/init.d/S98qr_pro restart
```

Após a implantação, o aplicativo está pronto para uso no modo direto. O proxy Nginx no Windows/Linux é uma forma opcional de encaminhar o vídeo; consulte as seções abaixo para obter instruções de configuração. Após concluir os comandos no dispositivo, digite `exit` para retornar ao host Linux/WSL. As instruções de proxy no host abaixo pressupõem que o diretório atual seja o repositório clonado do aplicativo.

> Os exemplos abaixo usam `192.168.42.1` para a reCamera Pro e `192.168.3.151` para o computador proxy. Substitua esses endereços pelos endereços da sua própria rede.

## Escolha um método de conexão de vídeo

| Método | URL | Use quando |
| --- | --- | --- |
| Direto do dispositivo (padrão) | `http://DEVICE_IP:8766/` | O computador puder acessar a porta TCP 1986 e a porta UDP 8557 na reCamera Pro |
| Proxy Windows | `http://WINDOWS_HOST_IP:18888/?video=proxy` | Você quiser que o Nginx e o go2rtc no Windows encaminhem o vídeo |
| Proxy Linux | `http://LINUX_HOST_IP:18888/?video=proxy` | Você quiser que o Nginx e o go2rtc no Linux encaminhem o vídeo |

Os resultados da leitura aparecem no lado direito da página. O Nginx encaminha os resultados via WebSocket para o dispositivo. No modo proxy, o FFmpeg no computador proxy lê o fluxo MJPEG do dispositivo e o converte em vídeo WebRTC para o navegador.

## Opção 1: Conecte-se diretamente ao dispositivo

1. Confirme se o aplicativo e o serviço go2rtc no dispositivo estão em execução.
2. Abra `http://DEVICE_IP:8766/` em um navegador.
3. Aguarde até que o status no canto superior direito mostre “Results connected” e confirme se o vídeo ao vivo aparece.

O acesso direto usa a porta TCP 8766 para a página web e o WebSocket de resultados de leitura, a porta TCP 1986 para a sinalização do go2rtc e a porta TCP/UDP 8557 para a mídia WebRTC. Se a página e os resultados funcionarem, mas o vídeo estiver preto, verifique a conectividade com as portas 1986 e 8557 entre o navegador e o dispositivo.

## Opção 2: Use um computador Windows como proxy

1. Instale o Nginx para Windows e o FFmpeg. Adicione o diretório `bin` do FFmpeg ao `PATH`. O executável go2rtc está incluído em `web/bin/windows/go2rtc.exe`.
2. Em `web/go2rtc-windows.yaml`, defina `webrtc.candidates` como o endereço IP da LAN do computador Windows e confirme se a URL do fluxo usa o IP do dispositivo.
3. Em `web/nginx.conf`, substitua `D:/path/to/recamera_pro_qr_code/web` pelo caminho absoluto para o diretório `web` deste repositório. Confirme se o destino do proxy `/ws` usa o IP do dispositivo.
4. Na raiz do repositório, inicie o go2rtc no PowerShell e mantenha o terminal aberto:

   ```powershell
   .\web\bin\windows\go2rtc.exe -config .\web\go2rtc-windows.yaml
   ```

5. Inicie o Nginx com o caminho para o diretório em que ele foi extraído e a configuração do repositório. Por exemplo, se o Nginx estiver instalado em `C:\nginx` e o repositório estiver em `D:\recamera_pro_qr_code`:

   ```powershell
   cd C:\nginx
   .\nginx.exe -p C:/nginx/ -c D:/recamera_pro_qr_code/web/nginx.conf
   ```

   O Firewall do Windows deve permitir conexões de entrada nas portas TCP 18888, TCP 8557 e UDP 8557. A configuração do Nginx usa seus diretórios `mime.types` e `logs` relativos ao prefixo `-p`.

6. Abra `http://WINDOWS_HOST_IP:18888/?video=proxy` em um navegador.

A API do go2rtc escuta apenas em `127.0.0.1:1986`; o Nginx encaminha as solicitações de sinalização para ela. Não exponha a porta da API diretamente à LAN.

## Opção 3: Use um computador Linux como proxy

As etapas a seguir usam Debian/Ubuntu como exemplo. Em outras distribuições, instale o Nginx e o FFmpeg com o gerenciador de pacotes apropriado.

1. Na raiz do projeto clonado, instale o Nginx e uma compilação do FFmpeg que inclua `libx264`:

   ```bash
   sudo apt update
   sudo apt install nginx ffmpeg
   ffmpeg -hide_banner -encoders | grep libx264
   ```

   O comando `grep` deve listar `libx264`. Caso contrário, instale um pacote completo do FFmpeg da sua distribuição ou compile o FFmpeg com o x264 ativado.

2. Baixe o executável do go2rtc para Linux e coloque-o no seu PATH, por exemplo, em `/usr/local/bin/go2rtc`. Escolha uma versão compatível com a arquitetura de CPU do computador Linux em [Versões do go2rtc](https://github.com/AlexxIT/go2rtc/releases).
3. Instale a página da web:

   ```bash
   sudo install -d /var/www/qr-pro
   sudo install -m 644 web/index.html /var/www/qr-pro/index.html
   ```

4. Edite `web/go2rtc-linux.yaml`: defina `webrtc.candidates` como o IP da rede local do computador Linux que atua como proxy e substitua o IP do dispositivo em `streams.qr` pelo endereço da reCamera Pro. Essa configuração lê o fluxo MJPEG do dispositivo e o codifica com `libx264` na CPU do computador proxy.
5. Inicie o go2rtc em um terminal:

   ```bash
   go2rtc -config web/go2rtc-linux.yaml
   ```

   Mantenha o terminal aberto e confirme que não há erros de configuração ou do FFmpeg. Para uso prolongado, configure o mesmo comando como um serviço systemd.

6. Instale `web/nginx-site.conf` como um site do Nginx. Confirme que `root` aponta para `/var/www/qr-pro` e que o destino do proxy `/ws` usa o IP do dispositivo; em seguida, habilite o site e recarregue o Nginx. Por exemplo:

   ```bash
   sudo cp web/nginx-site.conf /etc/nginx/sites-available/qr-pro
   sudo ln -s /etc/nginx/sites-available/qr-pro /etc/nginx/sites-enabled/qr-pro
   sudo nginx -t
   sudo systemctl reload nginx
   ```

   Se já existir um link de site com o mesmo nome, examine e reutilize a configuração existente.

7. Permita conexões de entrada nas portas TCP 18888, TCP 8557 e UDP 8557 no computador proxy. Abra `http://LINUX_HOST_IP:18888/?video=proxy` em um navegador.

Os modos de proxy para Windows e Linux usam a mesma página da web e o mesmo fluxo de proxy reverso do Nginx. Suas configurações do go2rtc diferem no caminho do executável do FFmpeg e no diretório raiz da web do Nginx. A codificação por proxy usa recursos de CPU do computador; use o modo direto se ele não tiver capacidade de CPU suficiente.

## Use os resultados da leitura

- Os resultados da leitura aparecem no lado direito da página. Quando o navegador se reconecta, ele pode receber resultados da janela de desduplicação atual.
- O dispositivo publica os resultados no tópico MQTT `recamera/qr/result` usando QoS 1. O MQTT exige credenciais no dispositivo e uma conexão com um broker MQTT.
- Um código de barras que permanece visível é informado uma vez. Ele pode ser informado novamente após ficar fora de vista por mais de 60 segundos.

## Solução de problemas

| Sintoma | O que verificar |
| --- | --- |
| A página não abre | Verifique o Nginx, a porta TCP 18888 para conexões de entrada e o endereço IP do computador proxy |
| A página abre, mas os resultados da leitura não se conectam | Verifique o IP do dispositivo no destino `/ws` do Nginx e confirme que o aplicativo está escutando na porta TCP 8766 |
| O vídeo fica preto no modo proxy | Confirme que o go2rtc está em execução, que o FFmpeg consegue ler `http://DEVICE_IP:8766/video.mjpg` e que o IP candidato é o endereço do computador proxy |
| O vídeo fica preto no modo direto | Verifique o serviço go2rtc no dispositivo e a conectividade com as portas TCP 1986 e TCP/UDP 8557 |
| `qr_pro` é encerrado imediatamente | Execute `ldd /userdata/qr_rec/qr_pro` e procure por `not found`; recompile usando o sysroot do SDK da reCamera Pro e verifique se as bibliotecas de tempo de execução correspondem ao firmware instalado |
| O Nginx não consegue encontrar a página | Verifique o caminho de `root` no Windows/Linux e confirme que `index.html` existe nesse local |
| O FFmpeg no Linux informa que o codificador não está disponível | Execute `ffmpeg -hide_banner -encoders` e verifique se `libx264` está listado |

## Saiba mais

- [Guia de início rápido da reCamera Pro](https://wiki.seeedstudio.com/pt-br/recamera_pro_getting_started/)
- [SDK e aplicativo mínimo da reCamera Pro](https://wiki.seeedstudio.com/pt-br/recamera_pro_sdk_setup/)
- [Documentação do WebRTC do go2rtc](https://github.com/AlexxIT/go2rtc/blob/master/internal/webrtc/README.md)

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
