---
description: Problemas comuns e etapas de autoverificação para Reachy Mini Lite e Wireless, cobrindo câmera, microfone, servos, SSH, instalação do app e Wi‑Fi.
title: Guia de FAQ e Autoverificação do Reachy Mini
slug: /reachymini_self_check
image: https://files.seeedstudio.com/wiki/robotics/Reachymini/funny/Reachy-mini-wake-up-companion.webp
keywords:
  - reachy mini
  - faq
  - self-check
  - troubleshooting
sku: 100090917,100025004
last_update:
  date: 11/27/2026
  author: ZhuYuan
translation:
  skip: [zh-CN]
createdAt: '2026-11-23'
updatedAt: '2026-11-23'
url: https://wiki.seeedstudio.com/pt-br/reachymini_self_check/
---
import SelfCheckTabs from '@site/src/components/robotics/RebotGraspingTabs';
import TabItem from '@theme/TabItem';
import styles from '@site/src/components/robotics/rebot-grasping-demo.module.css';

# Guia de FAQ e Autoverificação do Reachy Mini

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/funny/Reachy-mini-wake-up-companion.webp"
alt="Reachy Mini desktop robot"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

Este guia aborda problemas comuns e etapas de solução de problemas para as versões com fio (Lite) e Wireless do Reachy Mini.

## Escolha uma categoria de solução de problemas

Clique em uma aba abaixo para ver as etapas de solução de problemas ou o guia de uso correspondente.

<div className={styles.page}>
<SelfCheckTabs defaultValue="camera" queryString="self-check">
<TabItem value="camera" label="1 · Camera">

## 1. Solução de problemas da câmera

### 1. Verifique a orientação do cabo

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini1.webp"
alt="Correct camera cable orientation"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 2. Se a fiação estiver correta, mas o problema continuar

Atualize o firmware do robô e o app para as versões mais recentes.

O app avisa quando há uma atualização disponível. Você pode atualizar o firmware do robô nas configurações do app.

### 3. Se o problema continuar após a atualização

**Versão Wireless:**

Feche o app para evitar que ele ocupe a câmera. Conecte-se ao Reachy Mini via SSH, depois execute `reachyminios_check` no terminal e verifique os logs da câmera em busca de erros.

**Versão com fio (Lite):**

Conecte o Reachy Mini ao seu computador com um cabo USB. Feche o app para liberar a câmera e, em seguida, abra o aplicativo Câmera do Windows e verifique se ele exibe o feed da câmera do Reachy Mini.

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini2.webp"
alt="Windows camera check"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini3.webp"
alt="Checking the camera feed"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 4. Se o problema continuar, entre em contato com o suporte técnico

**Forneça capturas de tela das etapas 1–3 e o número de série (SN) na parte inferior do robô para que a equipe de suporte possa ajudar com peças de reposição. SKUs relacionados:**

SKU da câmera: 114993030

SKU do cabo da câmera: 100093903

</TabItem>

<TabItem value="microphone" label="2 · Microphone">

## 2. Solução de problemas do microfone

### 1. Verifique a orientação do cabo: a conexão mostrada abaixo está incorreta; o lado marcado GND deve ficar voltado para baixo

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini4.webp"
alt="Incorrect microphone connection; the GND side should face down"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 2. Se a fiação estiver correta, mas o problema continuar

Atualize o firmware do robô e o app para as versões mais recentes.

O app avisa quando há uma atualização disponível. Você pode atualizar o firmware do robô nas configurações do app.

### 3. Se o problema continuar após a atualização

**Versão Wireless:**

Feche o app para liberar os dispositivos de câmera e áudio. Conecte-se ao Reachy Mini via SSH, depois execute `reachyminios_check` no terminal e verifique os logs do microfone em busca de erros.

**Versão com fio (Lite):**

Conecte o Reachy Mini ao seu computador com um cabo USB. Feche o app para liberar o microfone e, em seguida, procure pelas configurações de microfone no Windows e verifique se o microfone do Reachy Mini está disponível e recebendo entrada.

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini5.webp"
alt="Windows microphone settings"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini6.webp"
alt="Checking microphone input"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 4. Se o problema continuar, entre em contato com o suporte técnico

**Forneça capturas de tela das etapas 1–3 e o número de série (SN) na parte inferior do robô para que a equipe de suporte possa ajudar com peças de reposição. SKUs relacionados:**

SKU do microfone: 100018615

</TabItem>

<TabItem value="servo" label="3 · Servos">

## 3. Solução de problemas dos servos

### 1. Verifique se os servos estão instalados corretamente

Consulte a imagem abaixo.

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini7.webp"
alt="Servo installation reference"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 2. Quando a instalação estiver correta, reatribua os IDs dos servos

#### Versão com fio (Lite)

Instale primeiro o Python 3.10 ou superior.

##### Windows PowerShell

```powershell
git clone https://github.com/xiehuangbao888/Reachymini_Servo_Assistant.git
cd Reachymini_Servo_Assistant
python -m pip install -r requirements.txt
python web_tool.py --port 8767
```

##### Terminal do macOS (recomenda-se um ambiente virtual para evitar restrições da instalação do Python do sistema)

```bash
git clone https://github.com/xiehuangbao888/Reachymini_Servo_Assistant.git
cd Reachymini_Servo_Assistant
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python web_tool.py --port 8767
```

O navegador é aberto automaticamente quando a ferramenta é iniciada. Você também pode acessar [http://127.0.0.1:8767](http://127.0.0.1:8767).

#### Versão Wireless

##### 1. Conecte o computador e o robô à mesma rede Wi‑Fi e, em seguida, execute isto no Windows PowerShell (substitua ROBOT_IP pelo endereço IP do robô)

```powershell
ssh pollen@ROBOT_IP
```

Digite a senha `root`.

##### 2. Após fazer login no Raspberry Pi do robô, instale o projeto pela primeira vez

```bash
git clone https://github.com/xiehuangbao888/Reachymini_Servo_Assistant.git
cd Reachymini_Servo_Assistant

python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
```

##### 3. Pare o serviço que usa a porta serial dos servos antes de iniciar a ferramenta; caso contrário, os servos não poderão ser escaneados

Segure a cabeça do robô e feche outros programas de depuração de servos e, em seguida, execute:

```bash
sudo systemctl stop reachy-mini-daemon.service

.venv/bin/python web_tool.py --no-browser --port 8767
```

##### 4. Abra outra janela do PowerShell no Windows e execute o seguinte comando (substitua ROBOT_IP pelo endereço IP do robô). Nenhuma saída após digitar a senha é normal

```powershell
ssh -N -o ExitOnForwardFailure=yes -L 127.0.0.1:8767:127.0.0.1:8767 pollen@ROBOT_IP
```

**Abra o seguinte endereço no navegador do Windows:**

http://localhost:8767

ou

http://127.0.0.1:8767

##### 5. Restaure o serviço quando terminar

No terminal do robô em que a ferramenta está em execução, pressione `Ctrl+C` para pará-la e, em seguida, execute:

```bash
sudo systemctl start reachy-mini-daemon.service
```

Selecione a porta serial `/dev/ttyAMA3`.

Defina a taxa de transmissão para `1000000`.

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini8.webp"
alt="Servo assistant interface"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

</TabItem>

<TabItem value="ssh" label="4 · SSH Connection">

## 4. Conectando ao robô via SSH

### 1. Nome de usuário: pollen

Senha: `root`

### 2. Encontre o endereço IP

Você pode encontrar o endereço IP do robô no app Reachy Mini (por exemplo, um endereço começando com `192.168`).

### 3. Conecte o Reachy Mini e o seu computador à mesma rede Wi‑Fi

Se você estiver familiarizado com SSH, execute `ssh pollen@ROBOT_IP` em um terminal, substituindo `ROBOT_IP` pelo endereço IP do robô. Caso contrário, você pode baixar o [XTerminal](https://www.xterminal.cn/).

Após a instalação, pule o registro e use o botão de conexão no canto superior direito.

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini9.webp"
alt="Creating an SSH connection in XTerminal"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

Insira os detalhes da conexão conforme mostrado abaixo, salve e clique em Connect para abrir um terminal no Reachy Mini.

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini10.webp"
alt="XTerminal SSH connection settings"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 4. Um adaptador de rede virtual ativado pode interferir na conexão SSH

</TabItem>

<TabItem value="download" label="5 · App Downloads">

## 5. Downloads do app Reachy Mini

### 1. App para desktop

Baixe o instalador mais recente para Windows, macOS ou Linux na [página oficial de download](https://pollen-robotics.com/reachy-mini/download/).

Versões anteriores estão disponíveis na [página de releases do GitHub](https://github.com/pollen-robotics/reachy-mini-desktop-app/releases).

### 2. App para dispositivos móveis

Apenas para a versão Wireless.

O app para dispositivos móveis é compatível com iOS e Android.

Use os links da App Store ou Google Play na [página oficial de download](https://pollen-robotics.com/reachy-mini/download/).

Consulte o [guia do app para dispositivos móveis](https://pollen-robotics.com/reachy-mini/blog/software-stack/).

</TabItem>

<TabItem value="assembly" label="6 · Assembly Guides">

## 6. Vídeos e guias de montagem

**Guia em vídeo**

https://pollen-robotics.com/reachy-mini/getting-started/

**Guia ilustrado**

https://huggingface.co/spaces/pollen-robotics/Reachy_Mini_BETA_Assembly_Guide

</TabItem>

<TabItem value="wifi" label="7 · Wi-Fi e hotspot">

## 7. A versão sem fio não consegue se conectar ao Wi-Fi ou ao próprio hotspot

### 1. Evite redes públicas que exijam autenticação, como redes de campus; tente usar o hotspot de um telefone pessoal se não houver uma rede Wi-Fi estável disponível

### 2. Conecte via Bluetooth e redefina as configurações de rede usando o botão mostrado abaixo

Quando for solicitado um PIN:

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini11.webp"
alt="Prompt de PIN do Bluetooth"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

Use esta opção para redefinir as configurações de rede:

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini12.webp"
alt="Redefinindo as configurações de rede do Reachy Mini"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

Em seguida, desligue e ligue o robô e reinicie o aplicativo.

### 3. Se o robô se conectar ao Wi-Fi, mas travar na etapa final, conecte via Bluetooth para obter o endereço IP

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini13.webp"
alt="Obtendo o endereço IP do robô via Bluetooth"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

Depois de obter o endereço IP, volte para a tela inicial e conecte usando esse endereço.

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini14.webp"
alt="Conectando pelo endereço IP a partir da tela inicial"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 4. Reinicie o robô e o aplicativo e tente a conexão novamente

</TabItem>

<TabItem value="usb" label="8 · Uso da USB">

## 8. Para que serve a porta USB

**Versão sem fio:** A porta USB oferece suporte a periféricos como alto-falantes USB. A versão sem fio não usa USB para se conectar ao computador.

**Versão com fio (Lite):** A porta USB conecta o Reachy Mini ao seu computador.

</TabItem>

<TabItem value="tutorials" label="9 · Tutoriais">

## 9. Tutoriais e exemplos

### 1. Consulte o [Seeed Wiki](https://wiki.seeedstudio.com/pt-br/reachymini_getting_started/) para tutoriais de desenvolvimento que abrangem Doubao e outros modelos de linguagem, integração com Home Assistant, controle de voz do braço robótico e controle de movimento Reachy Mini × XIAO com tela

### 2. Consulte a [documentação oficial do Hugging Face](https://huggingface.co/docs/reachy_mini/index)

</TabItem>

<TabItem value="huggingface" label="10 · Hugging Face e atualizações">

## 10. Login no Hugging Face, desconexões de expressões, downloads de aplicativos e falhas de atualização

Se a sua rede não conseguir acessar o Hugging Face, configure uma conexão de proxy ou VPN. Para a versão com fio (Lite), configure-a no seu computador. Para a versão sem fio, configure-a diretamente no robô.

Você pode pedir ajuda a um assistente de IA para configurar a conexão. Por exemplo, envie ao Codex a seguinte solicitação:

> Ajude-me a configurar um proxy ou VPN no meu Reachy Mini para que eu possa usar seus aplicativos. Conecte-se remotamente ao robô e ajude a configurá-lo. O nome de usuário é `pollen`, a senha é `root` e o endereço IP é ROBOT_IP (substitua isto pelo endereço que você obteve).

</TabItem>

</SelfCheckTabs>
</div>
