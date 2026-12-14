---
titulo: As três arquiteturas do Transformer
resumo: Encoder, decoder e encoder-decoder; objetivos de pré-treinamento; qual arquitetura serve para cada tarefa.
---
O Transformer, apresentado em 2017 no artigo "Attention is all you need", é a base de praticamente todos os LLMs. Mas existem três formas de montar um Transformer, e cada uma é boa em coisas diferentes. Escolher a arquitetura certa para a tarefa é uma questão clássica de prova, e é o assunto desta aula. O funcionamento interno da atenção fica para o módulo 2. Aqui, vamos ver a visão de arquitetura.

## O problema

Antes do Transformer, os modelos de linguagem usavam **redes recorrentes**, que processavam o texto palavra por palavra, em sequência. Isso tinha dois problemas. Era lento, porque não dava para paralelizar o processamento. E o modelo "esquecia" o começo de textos longos.

O Transformer resolveu os dois com o mecanismo de **autoatenção**, ou **self-attention**: cada token olha diretamente para todos os outros tokens da sequência e calcula o quanto cada um é relevante para entendê-lo. Isso permite processar a sequência inteira em paralelo nas GPUs, e captura relações entre palavras distantes.

## A analogia: os três profissionais

Guarde as três arquiteturas como três profissionais de um escritório.

| Arquitetura | Profissional | Exemplo | O que faz |
|---|---|---|---|
| Encoder-only | O analista | BERT | Lê o texto inteiro, nos dois sentidos, e entende ou classifica |
| Decoder-only | O redator | GPT, Llama | Escreve palavra por palavra, sem poder olhar o que ainda não escreveu |
| Encoder-decoder | O tradutor | T5, BART | Lê o original inteiro e reescreve em outra forma |

O analista não é bom em escrever cartas longas, mas é rápido e barato para triar milhões de documentos. O redator é o mais versátil, e por isso domina hoje. O tradutor brilha quando a tarefa é transformar uma sequência em outra: traduzir ou resumir.

E o **embedding** é como o **endereço de um texto num mapa de significados**. "Cancelar cartão" e "encerrar cartão" moram na mesma rua, mesmo usando palavras diferentes. "Cancelar cartão" e "receita de bolo" moram em bairros distantes.

## As duas metades do Transformer original

O Transformer original tinha duas partes, porque foi criado para tradução.

O **encoder**, ou codificador, lê a frase de entrada inteira e produz uma representação rica de cada token, levando em conta o contexto dos dois lados, antes e depois. Dizemos que a atenção dele é **bidirecional**.

O **decoder**, ou decodificador, gera a saída um token por vez. A atenção dele é **causal**, ou mascarada: cada token só pode olhar para os tokens anteriores, nunca para os futuros. Faz sentido: na hora de gerar, o futuro ainda não existe.

Desse desenho surgiram três famílias de modelos.

## Família 1: só encoder

Os modelos **encoder-only**, como o **BERT** e seus derivados, usam só a parte do codificador. Eles são pré-treinados com o objetivo de **modelagem de linguagem mascarada**, em inglês **masked language modeling**: alguns tokens da frase são escondidos, e o modelo aprende a adivinhá-los usando o contexto dos dois lados.

Como resultado, eles produzem ótimas representações do texto, mas **não são feitos para gerar texto longo**. São excelentes para tarefas de **entendimento**: classificação de sentimento, classificação de documentos, reconhecimento de entidades nomeadas, como nomes de pessoas, empresas e valores, e principalmente para gerar **embeddings**, os vetores numéricos que representam o significado de um texto e que são a base da busca semântica e do RAG.

São modelos relativamente pequenos e baratos de executar, o que os torna muito usados em produção para classificação em grande volume.

## Família 2: só decoder

Os modelos **decoder-only**, como as famílias **GPT**, **Llama**, **Claude** e a maioria dos LLMs atuais, usam só a parte do decodificador. São pré-treinados com **modelagem de linguagem causal**: prever o próximo token, olhando só para trás.

Eles são feitos para **geração**: conversar, escrever, resumir, responder perguntas, gerar código. E, com escala suficiente, mostraram que conseguem fazer também as tarefas de entendimento, só com instruções no prompt. É por isso que dominam hoje.

## Família 3: encoder-decoder

Os modelos **encoder-decoder**, também chamados de **sequence to sequence**, como o **T5** e o **BART**, mantêm as duas partes. O encoder lê a entrada inteira, e o decoder gera a saída consultando essa leitura.

O T5 foi pré-treinado com um objetivo chamado **corrupção de trechos**, em inglês **span corruption**: trechos inteiros do texto são substituídos por marcadores, e o modelo aprende a gerar os trechos que faltam.

Essa arquitetura é naturalmente boa para tarefas que **transformam uma sequência de entrada em outra sequência**: **tradução**, **sumarização** e reescrita. O FLAN-T5, uma versão do T5 ajustada com instruções, é muito usado em cursos e em aplicações menores.

## A tabela mental

Vale guardar como uma tabela de três linhas.

- Encoder-only, como o BERT: objetivo de tokens mascarados, atenção bidirecional, bom para classificação, entidades e embeddings.
- Decoder-only, como GPT e Llama: objetivo de próximo token, atenção causal, bom para geração e uso geral.
- Encoder-decoder, como T5 e BART: objetivo de reconstruir trechos, bom para tradução e sumarização.

## Embeddings: a ponte para o resto do curso

Vale aprofundar um conceito que aparece em quase todos os módulos. Dentro do Transformer, cada token é representado por um **vetor**, uma lista de centenas ou milhares de números. Esse vetor se chama **embedding**.

A propriedade mágica dos embeddings é que **textos com significado parecido ficam próximos** nesse espaço de vetores, mesmo usando palavras diferentes. "Quero cancelar meu cartão" e "como encerro minha conta do cartão" geram vetores próximos. A proximidade é medida geralmente pela **similaridade de cosseno**.

Modelos de embedding especializados, geralmente da família encoder, transformam frases e documentos inteiros em um vetor. Esses vetores são guardados em **bancos de dados vetoriais** e permitem a **busca semântica**: buscar por significado, e não por palavras exatas. É a base do RAG, assunto do módulo 5.

## No banco: o caso do consórcio

O banco tem dez mil mensagens de clientes sobre consórcio. Quer classificar por assunto? O **analista**, um modelo encoder ajustado. Quer responder cada cliente de forma personalizada? O **redator**, um modelo decoder. Quer resumir os contratos? O **tradutor** é uma opção natural, embora o redator também faça.

E é aqui que os embeddings viram a base do **RAG**, que você vai aprofundar no módulo 5. Funciona em duas fases.

Primeiro, a **preparação dos documentos**, feita uma vez. Extraímos o texto dos regulamentos em PDF. Dividimos o conteúdo em pedaços menores, o que se chama **chunking**. Transformamos cada pedaço em um embedding. E guardamos tudo num **banco de dados vetorial**.

Depois, a **hora da pergunta**. O gerente pergunta como funciona o lance embutido. A pergunta vira um embedding. O banco vetorial encontra os pedaços com significado mais parecido. Esses trechos originais são enviados ao LLM, junto com a pergunta. E o LLM escreve a resposta com base neles.

## Pegadinhas de prova

Primeira: escolher um LLM gigante, decoder-only, para classificação de sentimento em altíssimo volume com orçamento apertado. Muitas vezes, um modelo encoder pequeno e ajustado é a resposta mais eficiente.

Segunda: dizer que o BERT é um bom modelo para gerar textos longos. Não é. Ele é bidirecional e foi feito para entendimento.

Terceira: confundir atenção bidirecional com causal. Bidirecional olha para os dois lados, e é do encoder. Causal olha só para trás, e é do decoder.

## Cenário resolvido

Uma equipe precisa de três componentes: um classificador que rotula milhões de mensagens por dia em dez categorias, com baixo custo; um gerador de vetores para indexar documentos e permitir busca semântica; e um assistente que redige respostas personalizadas aos clientes. Qual combinação de arquiteturas é a mais adequada?

Para classificar milhões de mensagens com baixo custo, um modelo encoder ajustado para classificação. Para gerar vetores de busca semântica, um modelo de embeddings, também tipicamente da família encoder. Para redigir respostas, um modelo decoder-only. A alternativa que propõe um único LLM gigante para tudo funciona tecnicamente, mas não é a mais eficiente em custo e latência, e numa prova profissional a palavra "melhor" quase sempre inclui custo.

## Resumo em um minuto

O Transformer substituiu as redes recorrentes com a autoatenção, que processa a sequência em paralelo e captura relações distantes. Encoder-only, como o BERT, usa atenção bidirecional e tokens mascarados, e é ótimo para classificação e embeddings. Decoder-only, como GPT e Llama, usa atenção causal e previsão do próximo token, e domina a geração. Encoder-decoder, como T5 e BART, é natural para tradução e sumarização. Embeddings representam significado como vetores, e textos parecidos ficam próximos, o que sustenta a busca semântica.

## Para memorizar

- BERT entende. GPT escreve. T5 lê e transforma.
- O embedding representa o significado. O banco vetorial busca os trechos mais parecidos. O LLM escreve a resposta com eles.
- Classificar em grande volume e barato: encoder. Gerar texto: decoder.

## Termos-chave desta aula

- **Self-attention**: cada token avalia a importância de todos os outros tokens.
- **Encoder-only**: como o BERT. Lê nos dois sentidos. Bom para classificar e gerar embeddings.
- **Decoder-only**: como GPT e Llama. Só olha para trás. Bom para gerar texto.
- **Encoder-decoder**: como T5 e BART. Transforma uma sequência em outra: tradução e resumo.
- **Embedding**: vetor de números que representa o significado de um texto.
- **Similaridade de cosseno**: a medida de quão próximos estão dois embeddings.
