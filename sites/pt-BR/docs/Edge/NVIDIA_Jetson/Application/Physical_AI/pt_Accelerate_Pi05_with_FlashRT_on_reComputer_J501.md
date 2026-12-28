---
description: "Explore a inferência do pi0.5 no reComputer J501: cerca de 12 Hz com cache de quadros INT8 do FlashRT na referência original do Orin, além de 5,80 Hz em BF16 medidos localmente no JetPack 7.2 e comparações com pipelines otimizados da PKU."
title: Acelere o pi0.5 com FlashRT no reComputer J501
keywords:
  - reComputer J501
  - Jetson AGX Orin
  - JetPack 7.2
  - FlashRT
  - pi0.5
  - Jetson-Pi
  - IA física
image: https://files.seeedstudio.com/wiki/other/faster-pi-0.5-cover.png
slug: /accelerate_pi05_flashrt_recomputer_j501
last_update:
  date: 12/14/2026
  author: Dayu
createdAt: '2026-12-12'
updatedAt: '2026-12-12'
---

# Acelere o π0.5 com FlashRT no reComputer J501

![pi0.5 mais rápido no reComputer J501 com FlashRT](https://files.seeedstudio.com/wiki/other/faster-pi-0.5-cover.png)

Executar um modelo de visão-linguagem-ação no robô torna a latência de inferência uma limitação prática: cada novo bloco de ações precisa chegar enquanto a cena ainda é relevante. Este guia implementa o **π0.5 no reComputer J501 com JetPack 7.2**, com base no **projeto Jetson-Pi** da Universidade de Pequim e usando o **FlashRT** como mecanismo de inferência.

A configuração de maior taxa de processamento abordada aqui é o **FlashRT INT8 com cache de prefixo entre quadros, com aproximadamente 12 chamadas ao modelo por segundo** na referência original do AGX Orin. Em comparação com os resultados publicados pela PKU para o Orin, isso representa cerca de **4,49× a taxa de processamento do pipeline otimizado de 374,5 ms**, ou **3,25× o resultado mais recente de 271,1 ms, otimizado com cache temporal e GEMM**. Essas proporções comparam resultados relatados separadamente; a configuração com cache reutiliza informações visuais em chamadas alternadas.

O guia aborda duas abordagens complementares: **aproximadamente 12 Hz em INT8 com `cache_frames=2` da referência original** e **5,80 Hz em BF16 com `cache_frames=1` medidos localmente no AGX Orin 64GB / JetPack 7.2**. A segunda alcança **172,39 ms P50** com pesos da tarefa corrigidos e um prefixo visual atualizado a cada chamada. Uma execução local anterior em INT8 sem reutilização entre quadros alcançou **126,8 ms P50**, ou **7,89 Hz**. O modo de 12 Hz ainda não foi reproduzido nesta configuração com JetPack 7.2; 172,39 ms descreve o ponto de operação BF16 validado, e não a configuração mais rápida citada.

A implementação destina-se às **famílias reComputer J501 Classic, Robotics e Mini**, disponíveis com módulos **Jetson AGX Orin de 32GB ou 64GB**. Escolha o gabinete e as interfaces adequados ao seu robô; os resultados medidos abaixo referem-se ao dispositivo de 64GB e não comprovam o mesmo desempenho ou a mesma adequação de memória nos modelos de 32GB.

<div class="table-center">
  <table class="table-nobg">
    <thead>
      <tr class="table-trnobg">
        <th class="table-trnobg">reComputer Classic J501</th>
        <th class="table-trnobg">reComputer Robotics J501</th>
        <th class="table-trnobg">reComputer Mini J501</th>
      </tr>
    </thead>
    <tbody>
      <tr class="table-trnobg">
        <td class="table-trnobg"><img alt="reComputer Classic J501" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/100006184-gallery_img_1.jpg" style={{width:260, height:'auto'}} /></td>
        <td class="table-trnobg"><img alt="reComputer Robotics J501" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/hardware_overview.png.jpg" style={{width:260, height:'auto'}} /></td>
        <td class="table-trnobg"><img alt="reComputer Mini J501" src="https://files.seeedstudio.com/wiki/recomputer_mini_j501_wifi_module_installation/reComputer-Mini-J501_WiFi_installation_picture_08.png" style={{width:260, height:'auto'}} /></td>
      </tr>
      <tr class="table-trnobg">
        <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Classic-J5012-p-6881.html" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={'4'}>Compre agora 🖱️</font></span></strong></a></div></td>
        <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Robotics-J5012-with-GMSL-extension-board-p-6682.html" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={'4'}>Compre agora 🖱️</font></span></strong></a></div></td>
        <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Mini-J5012-with-GMSL-Extension-p-6878.html" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={'4'}>Compre agora 🖱️</font></span></strong></a></div></td>
      </tr>
    </tbody>
  </table>
</div>

O código-fonte, os scripts de implementação, as entradas de exemplo e os registros de benchmark estão disponíveis em [Jetson-pi0.5_faster](https://github.com/jjjadand/Jetson-pi0.5_faster). Você pode reproduzir a inferência apenas do modelo sem conectar um robô e, depois, usar o adaptador reBot opcional para uma implementação física.

## Do Jetson-Pi a um pipeline FlashRT

O [Jetson-Pi](https://github.com/PKU-SEC-Lab/Jetson-Pi), agora redirecionado para o **EagleVLA**, e seu [ambiente de execução EagleVLA-Edge](https://github.com/PKU-SEC-Lab/EagleVLA-Edge) demonstram a inferência VLA embarcada e o valor da reutilização de grafos, dos buffers intermediários residentes na GPU e da otimização do especialista em ações. Eles fornecem o projeto de referência e o contexto de desempenho publicado para este trabalho.

Nossa implementação medida usa a **interface nativa PyTorch/CUDA do FlashRT para SM87**, carregando diretamente um checkpoint safetensors convertido. O EagleVLA-Edge também oferece um provedor GGUF que pode ser chamado pelo FlashRT, mas o benchmark aqui usa a interface nativa. O algoritmo de controle assíncrono do EagleVLA não faz parte do ciclo síncrono de blocos de ações desta implementação.

**Abordagem BF16 — 5,80 Hz medidos localmente.** Cada chamada processa as imagens atuais e atualiza o prefixo visual.

![Abordagem técnica BF16 do FlashRT com codificação visual atualizada: 172,39 ms P50 e 5,80 Hz medidos localmente](https://files.seeedstudio.com/wiki/other/technical-route-5.8hz.png)

**Abordagem INT8 com cache de quadros — aproximadamente 12 Hz na referência original.** Chamadas completas alternam com chamadas que reutilizam o prefixo visual anterior; essa taxa de processamento não foi reproduzida localmente no JetPack 7.2.

![Abordagem técnica INT8 do FlashRT com reutilização de prefixo visual entre quadros: aproximadamente 12 Hz na referência original](https://files.seeedstudio.com/wiki/other/technical-route-12hz.png)

Duas imagens RGB e uma instrução em linguagem natural formam a entrada do modelo. O SigLIP codifica as imagens frontal e do pulso, o PaliGemma constrói o prefixo de visão e linguagem, e o especialista em ações executa dez etapas de correspondência de fluxo para prever um bloco de ações. Na tarefa Orange Rack demonstrada, cada bloco contém dez ações para seis articulações do braço e uma garra.

O FlashRT reduz a sobrecarga com kernels CUDA especializados, operações fundidas, buffers persistentes na GPU e **reexecução de CUDA Graph**. O prefixo de visão e linguagem é reutilizado durante as dez etapas de remoção de ruído. As duas abordagens diferem no que acontece entre as chamadas ao modelo: **BF16 com `cache_frames=1`** recalcula esse prefixo a partir das imagens atuais todas as vezes, enquanto **INT8 com `cache_frames=2`** alterna uma chamada de inferência completa com uma chamada ao decodificador usando o prefixo anterior. Ambas mantêm **27 camadas visuais**, **`vision_pool_factor=1`** e **10 etapas de remoção de ruído**; a abordagem com cache reduz a frequência de execução da codificação visual, em vez de reduzir sua profundidade.

O AGX Orin usa a arquitetura Ampere **SM87** e não possui Tensor Cores FP8 nativos. O FlashRT oferece abordagens **BF16 e INT8** nessa arquitetura. BF16 é o padrão para o adaptador de tarefa fornecido porque o checkpoint corrigido foi verificado em relação ao modelo original. INT8 fornece os pontos de operação com maior taxa de processamento neste guia, incluindo o modo com cache de aproximadamente 12 Hz. Testes anteriores em INT8 usaram os pesos da tarefa disponíveis na época e mostraram desvios substanciais nas ações; uma validação equivalente em INT8 com os pesos corrigidos ainda está pendente.

A conversão do checkpoint é igualmente importante. O conversor fornecido corrige a mesclagem LoRA da projeção de saída da atenção: a operação original em duas etapas soma os resultados entre as cabeças de atenção, exigindo `W[n] + A[n] @ sum_m(B[m])`. Uma mesclagem cabeça a cabeça `A[n] @ B[n]` descarta as contribuições entre cabeças. A correção das 36 projeções afetadas reduziu a diferença máxima de ação entre o HF FP32 convertido e o JAX FP32 original para **0,001602°** na entrada e na semente registradas. O FlashRT BF16 diferiu do JAX BF16 original em no máximo **0,299° / 0,406° / 0,615°** em três sementes de ruído registradas. Essas verificações demonstram a consistência da conversão nessas entradas, e não uma taxa de sucesso da tarefa.

## Prepare o J501 e execute a inferência

Comece com a [imagem JetPack correta para seu reComputer](/pt-br/flash/jetpack_to_selected_product/). O dispositivo testado tinha o seguinte ambiente:

| Componente | Configuração verificada |
| --- | --- |
| Módulo | Jetson AGX Orin 64GB, SM87 |
| JetPack / Jetson Linux | 7.2-b187 / L4T 39.2.0 |
| Sistema operacional / Python | Ubuntu 24.04.4 / Python 3.12.3 |
| Kit de ferramentas CUDA do sistema | 13.2.78 |
| PyTorch | 2.8.0, compilado com CUDA 12.9 |
| FlashRT | Revisão `66df522c`, mais o patch local publicado |
| CUTLASS | 4.4.2 |
| Modo de energia / regulador de CPU | MAXN / schedutil |

O kit de ferramentas CUDA do sistema e a versão CUDA do PyTorch são listados separadamente de forma intencional. O ambiente de trabalho fornece bibliotecas de execução CUDA 12 para o PyTorch junto com o kit de ferramentas CUDA 13 do sistema. O script de ambiente do repositório configura os caminhos dessas bibliotecas. Simplesmente chamar o binário Python sem esses caminhos pode gerar um erro de ausência de `libcudart.so.12`.

Clone os recursos e prepare a árvore de código-fonte na versão fixada:

```bash
git clone --recurse-submodules https://github.com/jjjadand/Jetson-pi0.5_faster.git
cd Jetson-pi0.5_faster
bash scripts/prepare_source.sh
```

Em um sistema aarch64 com Python 3.12 e o kit de ferramentas CUDA do JetPack instalado, prepare o ambiente:

```bash
sudo apt-get update
sudo apt-get install -y python3-venv python3-dev build-essential cmake git curl
python3 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip setuptools wheel
python -m pip install -r environment/torch-requirement.txt
python -m pip install -r environment/runtime-requirements.txt
source scripts/env.sh

python -c 'import torch; print(torch.__version__, torch.version.cuda); print(torch.cuda.get_device_properties(0))'
bash scripts/build_orin.sh
```

O requisito do PyTorch aponta para o wheel público aarch64 exato cujo SHA-256 corresponde ao da instalação testada. O script de compilação seleciona **`GPU_ARCH=87`**, usa CUTLASS 4.4.2 e compila os kernels de atenção BF16 com o interpretador Python ativo. Ele também baixa o tokenizador PaliGemma de seu servidor de origem. O dispositivo e o ambiente de execução existentes foram verificados; uma instalação limpa completa de todas as dependências não foi repetida para este artigo. Consulte as [notas sobre o ambiente](https://github.com/jjjadand/Jetson-pi0.5_faster/blob/main/docs/environment.md) do repositório para obter o inventário de pacotes e os detalhes da compilação.

Prepare um diretório de checkpoint π0.5 compatível com FlashRT contendo `model.safetensors`, `config.json` e o `norm_stats.json` correspondente. O repositório inclui os scripts corrigidos de conversão OpenPI LoRA e os metadados do Orange Rack. **O arquivo de pesos específico da tarefa, de aproximadamente 13 GB, e o conjunto de dados de treinamento original não estão incluídos no GitHub**, portanto, a reprodução exata do resultado desta tarefa exige esses pesos. O [guia de preparação do modelo](https://github.com/jjjadand/Jetson-pi0.5_faster/blob/main/docs/models.md) registra seus hashes e explica como converter seu próprio checkpoint compatível. Um arquivo EagleVLA GGUF não pode ser passado diretamente para esta interface nativa safetensors.

Quando o checkpoint estiver pronto, selecione a configuração de operação: o comando abaixo reproduz a **rota BF16 de 5,80 Hz** usando imagens salvas. A **rota INT8/cache de aproximadamente 12 Hz** usa o comando separado na seção de desempenho, com substituições explícitas de precisão e `--cache-frames 2`. Inicie o benchmark com imagens salvas usando:

```bash
source .venv/bin/activate
source scripts/env.sh
export CHECKPOINT=/absolute/path/to/your/pi05_checkpoint
bash scripts/run_benchmark.sh
```

Este comando usa as imagens frontal e do pulso incluídas, aquece o modelo oito vezes, mede quinze chamadas e salva as latências individuais em `results/local-benchmark.json`. Ele não se conecta a câmeras nem a dispositivos CAN. O benchmark define explicitamente **`chunk_size=10`**, **10 etapas de remoção de ruído**, **BF16**, **CUDA Graph** e **`cache_frames=1`**. Isso é importante porque os metadados de conversão preservados contêm valores padrão de 50 ações. Para outro modelo, ajuste também sua convenção de prompt/estado e seu horizonte de ações antes de comparar os resultados.

![Imagens reais salvas das câmeras frontal e do pulso para a tarefa Orange Rack](https://files.seeedstudio.com/wiki/other/camera-inputs.png)

## Desempenho e a configuração de maior taxa de processamento

As configurações de operação a seguir mantêm **duas visualizações de câmera, todas as 27 camadas visuais, fator de pooling 1 e 10 etapas de remoção de ruído**. Elas diferem na precisão numérica e na atualização ou não do prefixo visual a cada chamada.

| Configuração de operação | Latência | Taxa de chamadas ao modelo | Evidência |
| --- | --- | --- | --- |
| **INT8 + reutilização do prefixo entre quadros, `cache_frames=2`** | **Cerca de 127 ms completa / 39 ms em cache** | **Cerca de 12 Hz** | Maior taxa de processamento entre as configurações citadas; referência Orin do projeto FlashRT original, não uma repetição local no JetPack 7.2 |
| INT8, prefixo atualizado a cada chamada, `cache_frames=1` | 124 ms P50 | Cerca de 8 Hz | Referência Orin do projeto FlashRT original |
| INT8, prefixo atualizado a cada chamada, `cache_frames=1` | **126,8 ms P50 / 136,5 ms P95** | **7,89 Hz**, inverso do P50 | Registro histórico local, 9 de novembro de 2026; checkpoint vigente na época, imagens aleatórias, 8 aquecimentos / 15 chamadas cronometradas |
| BF16, prefixo atualizado a cada chamada, `cache_frames=1` | **172,39 ms P50 / 172,85 ms P95** | **5,80 Hz**, inverso do P50 | Repetição local com pesos corrigidos da tarefa, 14 de dezembro de 2026 |

**Como funciona o modo mais rápido.** INT8 W8A8 acelera operações matriciais compatíveis nos Tensor Cores SM87 do Orin. Com `cache_frames=2`, uma chamada calcula o prefixo visual-linguístico e a chamada seguinte reutiliza esse prefixo enquanto executa o decodificador de ações. Isso reduz o trabalho do codificador, mas a segunda previsão usa informações visuais da chamada completa anterior. Esse modo não fornece doze observações de câmera recém-codificadas por segundo.

O [guia de implantação do FlashRT no Orin](https://github.com/flashrt-project/FlashRT/blob/66df522cf0fb04a47972f4420e22651f592689c5/docs/deployment_orin.md) fixado informa **12,2 Hz**. Seus tempos arredondados para chamadas completas/em cache resultam em `2 × 1000 / (127 + 39) ≈ 12.05 Hz`, portanto este artigo usa **cerca de 12 Hz**. O valor de 39 ms descreve a chamada em cache, não uma inferência completa com imagem atualizada. Esse guia do projeto original lista JetPack 6.x / CUDA 12.6 como ambiente testado; o resultado em cache não foi reproduzido aqui na configuração local com JetPack 7.2.

**Avalie o modo de maior taxa de processamento.** Após compilar o repositório de recursos conforme descrito acima, execute o benchmark independente do projeto original sem conectar um robô. Defina `CHECKPOINT` como um modelo compatível e, em seguida, substitua explicitamente os valores padrão BF16 de `scripts/env.sh`:

```bash
source .venv/bin/activate
source scripts/env.sh
export CHECKPOINT=/absolute/path/to/your/pi05_checkpoint

export FVK_PI05_RTX_FORCE_BF16=0
export FVK_PI05_RTX_FORCE_INT8=1
export FVK_PI05_RTX_INT8_ENCODER_ONLY=0
export FVK_PI05_RTX_INT8_DECODER_ONLY=0

python work/FlashRT/examples/orin/bench_pi05.py \
  --checkpoint "$CHECKPOINT" \
  --num-views 2 --pool 1 --layers 27 --steps 10 \
  --cache-frames 2 --warmup 8 --reps 100
```

O CUDA Graph está ativado por padrão. Esse script do projeto original usa imagens sintéticas e o tamanho padrão de bloco de ações de sua interface; trata-se de um benchmark separado do programa com imagens salvas que define explicitamente `chunk_size=10`. Verifique o formato das ações exibido e ajuste-o ao horizonte pretendido do checkpoint antes de interpretar o resultado. Use `--cache-frames 1` para a execução INT8 correspondente com um prefixo atualizado a cada chamada. Execute `source scripts/env.sh` novamente para restaurar os valores padrão BF16 do repositório.

Para chamadas completas/em cache alternadas, meça a taxa de processamento agregada como **o número de chamadas cronometradas dividido pelo tempo total decorrido**. O script do projeto original exibe uma frequência calculada pelo inverso do P50, que não é uma medida confiável da taxa de processamento agregada para essa distribuição de latência com dois modos. Além disso, chamar `set_prompt()` antes de cada inferência redefine o contador do cache de prefixo no adaptador registrado, portanto, alterar apenas sua configuração `cache_frames` não reproduz automaticamente o benefício do cache independente no ciclo do robô.

**Precisão e validação da tarefa.** Testes históricos INT8 com os pesos do Orange Rack vigentes na época produziram diferenças máximas nas ações de aproximadamente **26,9°–39,6°** em relação ao modelo de referência. O checkpoint corrigido não passou por uma verificação equivalente de paridade INT8. A pontuação de cosseno de 0,991 do caminho em cache do projeto original aplica-se à sua própria sequência de teste e não comprova a correção para esta tarefa. BF16 continua sendo o caminho de implantação da tarefa verificado numericamente; INT8 e a reutilização entre quadros são configurações de desempenho a serem avaliadas em relação às ações de referência correspondentes e a cenas representativas antes da execução física.

**Taxa de processamento nas três configurações de operação do FlashRT.** A comparação abaixo inclui a referência INT8 em cache, o INT8 histórico sem cache e a repetição BF16 mais recente, juntamente com os pipelines ingênuo e otimizado da PKU. Para medições de modo único, Hz é o inverso da latência P50; para o modo alternado em cache, é a taxa agregada de chamadas ao modelo informada.

![Comparação da taxa de processamento da política no Orin, incluindo aproximadamente 12 Hz com INT8 em cache, 7,89 Hz com INT8 histórico, 5,80 Hz com BF16 medido e referências otimizadas da PKU](https://files.seeedstudio.com/wiki/other/latency-comparison.png)

| Implementação no Orin | Base de medição | Chamadas ao modelo/s | Fonte dos dados |
| --- | --- | ---: | --- |
| π0.5 ingênuo | 1420,8 ms P50 | 0,70 | Referência publicada do PKU EagleVLA-Edge |
| Reutilização de grafo, buffers/KV na GPU e desenrolamento | 374,5 ms P50 | 2,67 | Etapa otimizada anterior na tabela da PKU |
| Cache temporal adicional e ajuste de GEMM | 271,1 ms P50 | 3,69 | Resultado atualizado da PKU, verificado em 14 de dezembro de 2026 |
| FlashRT BF16, prefixo atualizado, pesos corrigidos da tarefa | 172,39 ms P50 | **5,80** | Repetição local, 14 de dezembro de 2026 |
| FlashRT INT8, prefixo atualizado, pesos vigentes na época | 126,8 ms P50 | **7,89** | Execução histórica local, 9 de novembro de 2026 |
| **FlashRT INT8, chamadas completas/em cache alternadas** | **Cerca de 127 / 39 ms; cerca de 83 ms amortizados por chamada** | **Cerca de 12** | **Referência Orin do projeto FlashRT original; não é uma repetição local no JetPack 7.2** |

**Comparação com o pipeline otimizado da PKU.** A aproximadamente 12 Hz, o INT8 em cache tem **4,49×** a taxa calculada pelo inverso do P50 da implementação de grafo/buffer/KV/desenrolamento de **374,5 ms** da PKU e **3,25×** a de sua implementação mais recente de **271,1 ms**, com cache temporal e ajuste de GEMM. A proporção de **17,05×** aplica-se apenas à **implementação ingênua de 1420,8 ms** da PKU. Ela não representa uma aceleração medida em relação a um benchmark oficial do Physical Intelligence OpenPI no Orin.

| Referência da PKU no Orin | Taxa de referência, inverso do P50 | BF16 local de 5,80 Hz / referência | INT8 em cache do projeto original de ~12 Hz / referência |
| --- | ---: | ---: | ---: |
| Ingênuo, 1420,8 ms | 0,70 Hz | 8,24× | **17,05×** |
| Pipeline otimizado, 374,5 ms | 2,67 Hz | 2,17× | **4,49×** |
| Ajuste adicional de cache temporal/GEMM, 271,1 ms | 3,69 Hz | 1,57× | **3,25×** |

As proporções usam as taxas de referência sem arredondamento e 12 Hz para o modo em cache. Checkpoints, horizontes de ações, versões do ambiente de execução, configuração do sistema e condições de alimentação não foram mantidos constantes entre as fontes. Em particular, **83 ms é um tempo amortizado entre dois tipos diferentes de chamada, não uma latência P50 com quadro atualizado**. Os valores de referência externos vêm da [tabela de desempenho do ambiente de execução da PKU](https://github.com/PKU-SEC-Lab/EagleVLA-Edge#performance-on-rtx-4090-jetson-orin-and-thor).

**Como interpretar os perfis de tempo.** O painel esquerdo abaixo contém as quinze amostras locais reais de BF16. O painel direito ilustra um ciclo completo/em cache usando os tempos arredondados publicados pelo FlashRT: **127 ms + 39 ms = 166 ms para duas previsões**, equivalente a **cerca de 12 Hz** em ciclos repetidos. É um esquema de tempos, não um registro INT8 medido localmente. Ainda não há uma série de amostras locais do modo em cache nem um P95 para apresentar no gráfico.

![Perfis de tempo: quinze amostras locais reais de BF16 a 5,80 Hz, ao lado do ciclo completo/em cache de INT8 do projeto original, ilustrando aproximadamente 12 Hz](https://files.seeedstudio.com/wiki/other/latency-samples.png)

O teste local de BF16 usou o checkpoint reparado do Orange Rack e o par de entradas salvo acima em **14 de dezembro de 2026**. Ele mediu o tempo decorrido da inferência do modelo, incluindo a materialização das ações retornadas, após a inicialização e o aquecimento.

| Detalhe da medição | BF16 local, prefixo novo | INT8 do projeto original, reutilização alternada do prefixo |
| --- | --- | --- |
| Latência por chamada | **172,39 ms P50 / 172,85 ms P95** | **Cerca de 127 ms completo / 39 ms em cache**; sem P50/P95 local |
| Taxa | **5,80 Hz**, inverso do P50 local | **Cerca de 12 Hz**, chamadas agregadas do modelo |
| Atualização do prefixo visual | A cada chamada | A cada duas chamadas; cerca de 6 atualizações/s a 12 chamadas/s |
| Registro de medição | 8 aquecimentos / 15 chamadas medidas; mínimo de 172,20 ms | Resumo do projeto original; sem série local de medições em cache |
| Horizonte de saída | **10 × 7 ações** explícitas | Padrão da interface do projeto original; verifique as dimensões antes de comparar |

As [amostras brutas de BF16](https://github.com/jjjadand/Jetson-pi0.5_faster/blob/main/results/bf16_20261214.json) e o [resultado anterior de BF16](https://github.com/jjjadand/Jetson-pi0.5_faster/blob/main/results/fixed_benchmark_20261114.json) estão preservados no repositório de recursos. A execução anterior com pesos reparados registrou 192,42 ms P50; a diferença em relação à execução mais recente de 172,39 ms não é atribuída a uma única otimização.

A captura da câmera, a comunicação CAN, a execução das ações e a inicialização do modelo não estão incluídas nessas medições de tempo do modelo. **Nem 5,80 Hz nem aproximadamente 12 Hz representam uma taxa de comandos dos motores ou o FPS da câmera.** Cada chamada do modelo produz um bloco de ações que o controlador executa ao longo do tempo; a rota com cache também reutiliza o prefixo visual anterior em chamadas alternadas. Uma execução anterior do robô enviou 292 ações em 20,04 segundos, aproximadamente 14,57 Hz, embora sua configuração de execução de blocos fosse de 20 Hz. Esses registros não medem a energia por ação nem o sucesso da tarefa, e quinze amostras locais não caracterizam latências extremas raras.

## Conecte a política a um robô

O adaptador Orange Rack incluído demonstra uma integração com o reBot B601-RS usando a **rota BF16 com prefixo novo**. O benchmark INT8 com cache de aproximadamente 12 Hz é um ponto de operação separado: o ciclo do robô registrado redefine o cache com `set_prompt()` a cada iteração, portanto essa taxa do benchmark não é um resultado comprovado do ciclo físico. Os quadros RGB ao vivo das câmeras frontal e de pulso são pré-processados para o tamanho de entrada do modelo; o controlador lê os ângulos físicos das articulações, prevê um bloco, decodifica-o usando as convenções do treinamento e envia posições-alvo pelo SDK de motores MIT via CAN.

Para este checkpoint, as primeiras seis saídas do modelo são deltas no espaço de comandos relativos à **pose física dos encoders capturada no momento da inferência**, enquanto a saída da garra é absoluta. Cada ação no bloco usa essa mesma pose fixa como origem. Somar cada delta à pose das articulações já atualizada acumularia um movimento indesejado. A política foi treinada com um prompt de texto contendo apenas a tarefa, portanto a implantação não insere tokens de estado que estavam ausentes durante o treinamento.

Após instalar as dependências opcionais do robô e verificar a configuração das câmeras e do CAN, use a verificação prévia somente leitura do repositório:

```bash
python -m pip install motorbridge==0.5.6 PyYAML
export CHECKPOINT=/path/to/hf_orange_rack_640_fresh_20261102_lora_headfix_20261114
export REBOT_CONFIG="$PWD/robot/rebot_control/config/rebotarm_rs.yaml"
export FRONT_DEVICE=/dev/video0
export WRIST_DEVICE=/dev/video2
bash scripts/run_preflight.sh
```

A verificação prévia lê as câmeras e os encoders, verifica o primeiro bloco previsto e salva sua saída de diagnóstico sem habilitar os motores ou enviar posições-alvo de movimento. O adaptador completo mantém as verificações de inicialização e a confirmação explícita de movimento. O envelope estatístico de ações registrado é específico da tarefa e não substitui a verificação de colisões da trajetória; a aprovação do primeiro bloco também não comprova o sucesso da tarefa. Siga as [notas de integração do robô](https://github.com/jjjadand/Jetson-pi0.5_faster/blob/main/docs/robot-integration.md) antes de passar da inferência para a execução física.

O projeto se baseia no [OpenPI da Physical Intelligence](https://github.com/Physical-Intelligence/openpi), [PKU Jetson-Pi / EagleVLA](https://github.com/PKU-SEC-Lab/EagleVLA), [EagleVLA-Edge](https://github.com/PKU-SEC-Lab/EagleVLA-Edge) e [FlashRT](https://github.com/flashrt-project/FlashRT). O [repositório de recursos](https://github.com/jjjadand/Jetson-pi0.5_faster) preserva a revisão do código-fonte implantada, as alterações locais, as verificações de conversão e os registros de tempo para que cada parte do resultado possa ser inspecionada independentemente.

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Oferecemos vários canais de suporte para dúvidas, discussões e relatos de problemas.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
