---
title: "2.1 GMSL2: Integração de múltiplas câmeras de padrão automotivo"
description: "Curso completo de robótica móvel: 2.1 GMSL2: Integração de múltiplas câmeras de padrão automotivo"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_gmsl_automotive_grade_multi_camera
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações do experimento: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 2.1 GMSL2: Integração de múltiplas câmeras de padrão automotivo

## O que é GMSL2?

GMSL2 (Gigabit Multimedia Serial Link 2) é uma tecnologia de serializador/desserializador (SerDes) de alta velocidade da Analog Devices (anteriormente Maxim Integrated), projetada para transportar dados de vídeo, áudio e controle em aplicações automotivas e outros cenários que exigem alta confiabilidade. Por meio de um único cabo coaxial ou par trançado blindado (STP), ela oferece até 6 Gbps de dados no sentido direto e, simultaneamente, transporta um canal de controle reverso, combinando fluxos de vídeo HD, configuração I²C, sinalização GPIO e até alimentação elétrica (PoC) em um único cabo. Em comparação com a primeira geração do GMSL, o GMSL2 oferece melhorias significativas em largura de banda, distância de transmissão, imunidade a interferências eletromagnéticas e segurança funcional, além de oferecer suporte à proteção de conteúdo HDCP. É amplamente utilizado em câmeras automotivas de visão panorâmica, sensores ADAS, telas de controladores de domínio e visão de robôs industriais — aplicações com requisitos rigorosos de tempo real e confiabilidade.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/DEq5bdwPZoVFk9x68Bpc55Hknlf.png" alt="Mini-Fakra 4-in-1 cable" /></div>

## GMSL vs. CSI

GMSL e CSI (MIPI CSI-2) não são tecnologias concorrentes e mutuamente exclusivas; são duas tecnologias de interface em camadas diferentes que frequentemente funcionam em conjunto. CSI-2 é um protocolo de interface serial para câmeras definido pela MIPI Alliance. Ele especifica o formato de transferência de dados de imagem de um sensor para um processador e é amplamente utilizado em conexões curtas na placa em celulares, sistemas embarcados e SoCs automotivos. Sua camada física utiliza D-PHY ou C-PHY, e sua distância típica de transmissão é da ordem de centímetros. Em contrapartida, GMSL é uma solução SerDes (serializador/desserializador) completa da Analog Devices, projetada para ambientes com longas distâncias e alta interferência, como o automotivo, e pode transportar vídeo, sinais de controle e até alimentação elétrica por 15 metros em um único cabo coaxial ou STP. Em uma conexão típica de câmera automotiva, as duas tecnologias são usadas em conjunto: o sensor de imagem envia um sinal CSI-2 para um serializador GMSL, que o transmite pelo cabo longo; em seguida, um desserializador GMSL o reconverte para CSI-2 e o envia ao SoC do controlador de domínio. O CSI-2 resolve o problema de protocolo de "como transferir dados de imagem entre chips", enquanto o GMSL resolve o problema de conexão física de "como transmitir com confiabilidade por longas distâncias".

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/DDeLbmDJqoh3IpxrMptcQEo4nNh.png" alt="CSI vs GMSL" /></div>

## Lista de hardware

- reComputer Robotics J501 / reComputer mini J501 + placa de expansão GMSL
- Câmera GMSL2 [SG3S-ISX031C-GMSL2F](https://www.seeedstudio.com/SG3S-ISX031C-GMSL2F-p-6245.html) / SG8S-AR0820
- [Cabo Fakra 4 em 1](https://www.seeedstudio.com/Mini-fakra-Coaxial-Cable-4-in-1-0-5m-Female-to-Female-p-6484.html)

| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/T5LFbUbVqoARCHxZR37cPey6nOe.png" alt="J501 expansion board" /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/XZtGbkTWqorbaNxgzfucztxlnWc.png" alt="Sensing 3G camera" /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/Hi4Pb2fbFo3SHWxPypecQuNonse.png" alt="Fakra 4-in-1 cable" /> |
|---|---|---|
| reComputer mini J501 + placa de expansão GMSL | Câmera GMSL Sensing 3G | Cabo Fakra 4 em 1 |

## Guia de uso

### Conexão do hardware

Siga o método de conexão mostrado no diagrama abaixo para conectar sua câmera GMSL à placa portadora J501.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/KvirbW6J4okHZixybbgcW0Z5nnh.png" alt="Hardware connection" /></div>

### Seleção da árvore de dispositivos

Siga as etapas abaixo para selecionar a árvore de dispositivos.

> Observação: O hardware de referência usado neste capítulo é o Seeed reComputer J501 mini com uma câmera Sensing [SG3S-ISX031C-GMSL2F](https://www.seeedstudio.com/SG3S-ISX031C-GMSL2F-p-6245.html). Na prática, escolha a árvore de dispositivos correspondente à sua combinação de hardware; para obter detalhes de configuração, consulte [seleção da configuração GMSL](https://wiki.seeedstudio.com/cn/recomputer_j501_mini_getting_started/#%E6%89%A9%E5%B1%95%E7%AB%AF%E5%8F%A3---gmsl).

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/NK0DbLglwo77zjxFjCbcyr3vn3b.png" alt="Device tree configuration" /></div>

Após a reinicialização do dispositivo, as câmeras conectadas deverão estar visíveis se o arquivo correto da árvore de dispositivos tiver sido selecionado:

```bash
ls /dev/video*
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/Sw07bMFXOoGLkBx5qmZc6aBYnBg.png" alt="Video device list" /></div>

### Sincronização de múltiplas câmeras

Esta é a configuração da árvore de dispositivos na placa portadora J501 usada para habilitar quatro câmeras GMSL. Na inicialização, ela cria as conexões CSI/V4L2 para as quatro câmeras e configura a entrada FSYNC do desserializador MAX96712 juntamente com as saídas FSYNC MFP7 dos quatro serializadores MAX96717, de modo que o mesmo sinal de sincronização seja transmitido pela conexão GMSL aos pinos FSIN/disparo das quatro câmeras, permitindo que os quatro sensores realizem a exposição em um ritmo comum no nível de hardware.

#### Inspeção da topologia do controlador de mídia

```bash
media-ctl -d /dev/media0 -p
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/P7A5bCip2ogMpjxrVWNcmw3onub.png" alt="media-ctl topology" /></div>

Esta etapa verifica se os nós do sensor, serializador, desserializador, CSI e V4L2 estão conectados.

#### Verificação do uso das câmeras

```bash
fuser /dev/video0 /dev/video1 /dev/video2 /dev/video3
```

A ausência de saída significa que as câmeras não estão em uso no momento.

#### Configuração dos formatos do serializador/desserializador

```bash
sudo media-ctl -d /dev/media0 --set-v4l2 '"ser_0_ch_0":1[fmt:YUYV8_1X16/1920x1536]'
sudo media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_0":0[fmt:YUYV8_1X16/1920x1536]'

sudo media-ctl -d /dev/media0 --set-v4l2 '"ser_1_ch_1":1[fmt:YUYV8_1X16/1920x1536]'
sudo media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_1":0[fmt:YUYV8_1X16/1920x1536]'

sudo media-ctl -d /dev/media0 --set-v4l2 '"ser_2_ch_2":1[fmt:YUYV8_1X16/1920x1536]'
sudo media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_2":0[fmt:YUYV8_1X16/1920x1536]'

sudo media-ctl -d /dev/media0 --set-v4l2 '"ser_3_ch_3":1[fmt:YUYV8_1X16/1920x1536]'
sudo media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_3":0[fmt:YUYV8_1X16/1920x1536]'
```

> Observação: Defina a resolução de acordo com as câmeras que estão realmente conectadas. A tabela abaixo lista os modelos de câmera GMSL compatíveis com a placa portadora J501 e suas respectivas resoluções.

| Modelo de câmera GMSL | Resolução (YUYV8_1X16) | sensor_mode |
|---|---|---|
| SG3S-ISX031C-GMSL2F (Sensing 3G) | 1920×1536 | 0 |
| Modelo GMSL de 2 MP compatível com a placa portadora J501 | 1920×1080 | 1 |
| SG8S-AR0820-GMSL2F | 3840×2160 | 2 |

#### Configuração do formato do nó V4L2 e do modo do sensor

```bash
for i in 0 1 2 3; do
  sudo v4l2-ctl -d /dev/video${i} \
    --set-fmt-video=width=1920,height=1536,pixelformat=YUYV \
    -c sensor_mode=0
done
```

> O parâmetro `sensor_mode` representa diferentes modelos e resoluções de câmeras GMSL:
>
> - sensor_mode=0 -------> YUYV8_1X16/1920x1536
> - sensor_mode=1 -------> YUYV8_1X16/1920x1080
> - sensor_mode=2 -------> YUYV8_1X16/3840x2160

Verifique se as configurações foram aplicadas:

```bash
for i in 0 1 2 3; do
  echo "===== /dev/video${i} ====="
  v4l2-ctl -d /dev/video${i} --get-fmt-video --get-parm
done
```

Saída esperada:

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/YB3vbry1joFt6Ix1VfmchRzenzc.png" alt="Format parameter output" /></div>

#### Inicialização sincronizada de todas as câmeras

Copie o script a seguir para o J501 e execute-o:

```bash
#同时启动多个相机
bash gmsl4_start.sh preview
```

> Observação: Se o modelo da sua câmera GMSL não for o Sensing [SG3S-ISX031C-GMSL2F](https://www.seeedstudio.com/SG3S-ISX031C-GMSL2F-p-6245.html), altere os parâmetros de resolução do script `WIDTH, HEIGHT, FPS = 1920, 1536, 30` para a resolução real.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/BeIUbjExDoZ6VkxZLxxc933un9o.gif" alt="Four-channel synchronized preview" /></div>

##### Execute o código

> **Observação**: substitua `<Jetson IP>` pelo endereço IP real do seu Jetson. Para encontrá-lo, execute `hostname -I` no Jetson; não reutilize um endereço fixo.

O script está incluído neste repositório em `code/2.1_gmsl2/gmsl4_start.sh` (do anexo 2.1 do Feishu, com cerca de 16 KB). Ele oferece suporte a cinco modos: `preview / stream / verify / stop / status`.

1. Copie o script deste repositório para o Jetson (endereço remoto `<Jetson IP>`, usuário `seeed`):

   ```bash
   scp docs/M02-Fundamentals-of-Vision-Systems/code/2.1_gmsl2/gmsl4_start.sh seeed@<Jetson IP>:~/
   ```

2. Torne-o executável:

   ```bash
   ssh seeed@<Jetson IP> 'chmod +x ~/gmsl4_start.sh'
   ```

3. Inicie a visualização das quatro câmeras:

   ```bash
   ssh seeed@<Jetson IP> 'bash ~/gmsl4_start.sh preview'
   ```

O script é configurado por padrão para a SG3S-ISX031C-GMSL2F em 1920×1536@30 (o script define `WIDTH, HEIGHT, FPS = 1920, 1536, 30`) e predefine `sensor_mode=0`. Ao usar outro modelo, primeiro altere `WIDTH, HEIGHT, FPS` no script para a resolução real desse modelo (consulte a tabela de modelos acima) e, em seguida, execute-o.

O modo `preview` requer uma tela conectada ao Jetson (X11 local). Sem uma tela, execute `bash gmsl4_start.sh verify` para uma autoverificação sem interface gráfica.

---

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
