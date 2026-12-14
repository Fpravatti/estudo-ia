---
titulo: Pré-treinamento, memória de GPU e leis de escala
resumo: Como o pré-treinamento funciona, quanto de memória um modelo exige, precisão numérica, leis de escala, Chinchilla e quando pré-treinar um modelo próprio.
---
Nesta aula, vamos entender o pré-treinamento do ponto de vista de quem precisa tomar decisões: quanto custa, quanta memória exige, por que modelos de tamanhos diferentes existem, e em que raríssimos casos faz sentido uma empresa pré-treinar o seu próprio modelo.

## O problema

Um modelo começa com bilhões de parâmetros com valores aleatórios. Para chegar a um modelo útil, ele precisa ver trilhões de tokens. Isso esbarra em três limites: dados, computação e memória. Entender esses limites explica muitas escolhas de arquitetura e de produto que caem em prova.

## A analogia: o aluno que respondeu que dois vezes dois é cinco

Imagine um aluno aprendendo multiplicação. Ele responde que dois vezes dois é cinco. O que acontece a partir daí é exatamente o treino de um modelo.

Primeiro, alguém mede o tamanho do erro. Essa é a **função de perda**. Num LLM, ela mede quanta probabilidade o modelo deu ao token certo: se deu pouca, a perda é alta.

Depois, descobrimos quais "hábitos" do aluno causaram o erro. Essa é a **retropropagação**. O resultado é o **gradiente**, que diz a direção e a intensidade da correção de cada hábito.

Por fim, o professor aplica a correção. Esse professor é o **otimizador**, e o mais usado se chama **Adam**. Um bom professor não corrige todo mundo no mesmo ritmo: onde o aluno erra sempre do mesmo jeito, corrige com firmeza; onde oscila, corrige com cuidado. É isso que o Adam faz com cada parâmetro, e é por isso que ele precisa de anotações extras sobre cada um.

O objetivo nunca é decorar que dois vezes dois é quatro. É aprender o padrão que resolve outras multiplicações.

E a **quantização** é como **reduzir a resolução de uma foto**. Ela ocupa bem menos espaço e continua reconhecível, mas perde um pouco de detalhe.

## Como funciona o pré-treinamento

O modelo recebe trechos de texto e faz a tarefa do seu objetivo de treino, que para os LLMs decoder-only é prever o próximo token. Cada passo do treino tem três peças, e vale conhecer o nome de cada uma.

A primeira é a **função de perda**, em inglês **loss**. Ela é um número que mede o tamanho do erro: quanto o modelo errou ao prever o token real. Treinar é fazer esse número cair.

A segunda é a **retropropagação**, em inglês **backpropagation**. É o cálculo que descobre, para cada um dos bilhões de parâmetros, se ele deve subir ou descer um pouquinho para que a perda diminua. Esse "para que lado ajustar" se chama **gradiente**.

A terceira é o **otimizador**, o algoritmo que de fato aplica os ajustes, decidindo o tamanho de cada passo. O otimizador mais usado em LLMs se chama **Adam**. Apesar de parecer nome de pessoa, é uma sigla em inglês para **estimativa adaptativa de momentos**. A ideia é simples: em vez de dar o mesmo tamanho de passo para todos os parâmetros, o Adam guarda um histórico dos gradientes recentes de cada parâmetro e adapta o passo de cada um. Parâmetros que recebem sinais consistentes andam com mais confiança; os que oscilam andam com mais cuidado. Isso deixa o treino mais rápido e estável. Existe uma variação muito usada chamada **AdamW**. Guarde um detalhe que vai importar daqui a pouco: para manter esse histórico, o Adam guarda **dois números extras para cada parâmetro**.

Perda, retropropagação e otimizador se repetem por bilhões de exemplos, e os parâmetros vão chegando a valores úteis.

Como o próprio texto fornece a resposta, não é preciso rotular nada à mão. Por isso o pré-treinamento é **autossupervisionado**, e pode usar a escala da internet.

Os dados passam por uma **curadoria pesada**: remoção de duplicatas, filtros de qualidade, remoção de conteúdo tóxico e de dados pessoais, e balanceamento entre fontes como páginas web, livros, artigos científicos e código. Normalmente, só uma pequena fração do texto bruto coletado sobrevive aos filtros. A qualidade dos dados influencia o modelo tanto quanto o tamanho.

## Quanto de memória um modelo exige

Esta conta aparece em provas e no dia a dia. Cada parâmetro é um número guardado com uma certa **precisão**.

Em **ponto flutuante de 32 bits**, ou FP32, cada parâmetro ocupa **4 bytes**. Então um modelo de **1 bilhão de parâmetros** ocupa cerca de **4 gigabytes** só para guardar os pesos.

Mas **treinar** exige muito mais. Além dos pesos, é preciso guardar os **gradientes**, um por parâmetro, os **estados do otimizador**, que no Adam são aqueles dois valores extras por parâmetro, e as **ativações**, que são os resultados intermediários de cada camada, guardados para a retropropagação. Na prática, treinar em FP32 exige algo em torno de **seis vezes mais memória** que os pesos sozinhos. Aquele modelo de 1 bilhão de parâmetros precisaria de uns vinte e poucos gigabytes de GPU para treinar. Um modelo de 70 bilhões, centenas de gigabytes, distribuídos por várias GPUs.

## Precisão numérica e quantização

Uma forma de economizar memória é reduzir a precisão.

Em **FP16**, ponto flutuante de 16 bits, cada parâmetro ocupa **2 bytes**, metade do FP32. O problema é que o FP16 tem uma faixa de valores menor, o que pode causar instabilidade no treino.

O **BF16**, ou **bfloat16**, criado pelo Google, também usa 16 bits, mas mantém a **mesma faixa de valores do FP32**, sacrificando precisão nas casas decimais. Por isso se tornou o formato preferido para treinar LLMs.

Em **INT8**, inteiro de 8 bits, cada parâmetro ocupa **1 byte**, um quarto do FP32. E existem formatos de **4 bits**, que ocupam meio byte.

Converter um modelo para uma precisão menor se chama **quantização**. Ela reduz memória e acelera a inferência, com alguma perda de qualidade, geralmente pequena em 8 bits e maior em 4 bits. A quantização é usada principalmente para **executar** modelos de forma mais barata, e também em técnicas de fine-tuning como o QLoRA. Veremos em detalhe no módulo 9.

Conta rápida para memorizar: um modelo de 7 bilhões de parâmetros ocupa cerca de 28 gigabytes em FP32, 14 em BF16, 7 em INT8 e uns 3,5 em 4 bits. Por isso modelos quantizados de 7 bilhões rodam até em computadores pessoais.

## Leis de escala e o Chinchilla

Pesquisadores observaram que o desempenho de um LLM melhora de forma previsível quando se aumenta o **tamanho do modelo**, a **quantidade de dados** e a **computação**. Essas relações se chamam **leis de escala**.

A pergunta prática é: com um orçamento fixo de computação, é melhor um modelo maior com menos dados, ou um modelo menor com mais dados? Em 2022, um estudo da DeepMind, conhecido pelo nome do modelo que produziu, o **Chinchilla**, mostrou que muitos modelos da época eram **grandes demais e treinados com dados de menos**. A proporção ótima encontrada foi de aproximadamente **20 tokens de treino para cada parâmetro**. O Chinchilla, com 70 bilhões de parâmetros e cerca de 1,4 trilhão de tokens, superou modelos quatro vezes maiores.

A lição para a prova: **mais parâmetros não significa automaticamente um modelo melhor**. Dados suficientes e de qualidade importam tanto quanto o tamanho. E hoje muitos modelos são treinados com muito mais do que vinte tokens por parâmetro, porque um modelo menor e muito bem treinado é mais barato de executar em produção, e a inferência acaba custando mais do que o treino ao longo da vida do modelo.

## Quando pré-treinar um modelo próprio

Quase nunca. Pré-treinar do zero só se justifica quando o domínio tem uma **linguagem muito específica**, mal representada nos dados gerais, e a organização tem **muitos dados próprios** e **orçamento grande**. O exemplo clássico é o **BloombergGPT**, de 2023, treinado com uma mistura de dados financeiros proprietários e dados gerais.

Para a imensa maioria dos casos, incluindo bancos, a sequência recomendada é: usar um modelo fundacional pronto com bons prompts, depois RAG para trazer conhecimento próprio, depois fine-tuning para ajustar comportamento. Existe ainda um meio-termo, o **pré-treinamento continuado**, em que se continua o pré-treino de um modelo existente com textos do domínio, mais barato que começar do zero.

## No banco: o caso do consórcio

O banco quer rodar um modelo aberto de 70 bilhões de parâmetros no próprio datacenter, para o assistente de consórcio, porque os dados dos cotistas não podem sair. Quanto de memória só para os pesos?

| Precisão | Bytes por parâmetro | Modelo de 70 bilhões |
|---|---|---|
| FP32 | 4 | cerca de 280 gigabytes |
| BF16 | 2 | cerca de 140 gigabytes |
| INT8 | 1 | cerca de 70 gigabytes |
| 4 bits | meio byte | cerca de 35 gigabytes |

Se a GPU disponível tem 80 gigabytes, a versão em BF16 não cabe. Em INT8, os pesos cabem, mas ficam apertados: sobram só uns 10 gigabytes para o KV cache e as ativações, o que limita o número de usuários simultâneos. Em 4 bits, sobra bastante espaço. A decisão é quantizar, e depois avaliar se a qualidade das respostas continua aceitável no conjunto de testes do consórcio. Lembre que esses valores são só os pesos; treinar exigiria muito mais.

## Pegadinhas de prova

Primeira: a alternativa que propõe pré-treinar um modelo do zero porque a empresa "tem documentos internos". Documentos internos são caso de RAG, não de pré-treinamento.

Segunda: achar que o modelo maior sempre vence. O Chinchilla mostrou o contrário com orçamento fixo.

Terceira: confundir BF16 com FP16. Ambos têm 16 bits, mas o BF16 mantém a faixa do FP32, e por isso é mais estável para treinar.

## Cenário resolvido

Uma empresa quer executar um modelo aberto de 13 bilhões de parâmetros numa GPU com 24 gigabytes de memória, apenas para inferência. Em BF16, os pesos ocupariam cerca de 26 gigabytes, e não cabem. O que fazer, mantendo o mesmo modelo?

A resposta é quantizar. Em INT8, os pesos caem para cerca de 13 gigabytes, e em 4 bits para cerca de 6,5, deixando espaço para o KV cache e as ativações. Treinar um modelo novo ou trocar para FP32 é exatamente o contrário do necessário, porque FP32 dobraria a memória.

## Resumo em um minuto

O pré-treinamento é autossupervisionado, depende de curadoria pesada de dados e usa retropropagação com otimizadores como o Adam. Em FP32, cada parâmetro ocupa 4 bytes, e treinar exige cerca de seis vezes a memória dos pesos. BF16 e FP16 usam 2 bytes, com o BF16 mais estável. INT8 usa 1 byte, e 4 bits, meio byte. Quantizar reduz memória e custo de inferência. As leis de escala mostram que desempenho depende de parâmetros, dados e computação, e o Chinchilla indicou cerca de 20 tokens por parâmetro. Pré-treinar do zero raramente se justifica.

## Para memorizar

- Perda mede o erro. Retropropagação descobre a causa. Gradiente aponta a correção. Adam aplica a correção no ritmo certo.
- Bytes por parâmetro: 4, 2, 1 e meio. Multiplique pelo número de parâmetros.
- Quantização reduz memória, mas pode reduzir a qualidade das respostas.

## Termos-chave desta aula

- **Função de perda**: número que mede o erro do modelo. Treinar é fazê-lo cair.
- **Retropropagação e gradiente**: o cálculo de para que lado ajustar cada parâmetro.
- **Adam**: o otimizador mais usado. Adapta o passo de cada parâmetro e guarda dois valores extras por parâmetro.
- **FP32, BF16 e INT8**: 4, 2 e 1 byte por parâmetro. O BF16 é o preferido para treinar.
- **Quantização**: reduzir a precisão dos pesos para caber em menos memória.
- **Chinchilla**: estudo que indicou cerca de 20 tokens de treino por parâmetro.
