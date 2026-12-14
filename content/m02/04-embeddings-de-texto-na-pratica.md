---
titulo: Embeddings de texto na prática
resumo: Para que servem os embeddings além do RAG, medidas de similaridade, busca por palavra-chave versus semântica, busca híbrida e como escolher um modelo de embeddings.
---
Você já sabe que um embedding é o endereço de um texto no mapa de significados. Nesta aula, sobre os temas do curso "Understanding and Applying Text Embeddings", vamos ver como usar embeddings no dia a dia de um engenheiro de IA: buscar, agrupar, classificar, detectar o que foge do padrão, e como escolher o modelo certo de embeddings.

## O problema

O banco recebe milhares de mensagens sobre consórcio por semana. Ninguém escreve igual: "quero sair do consórcio", "como desisto da minha cota", "cancelamento do grupo". Uma busca por palavra-chave não percebe que essas três frases querem a mesma coisa. Precisamos comparar textos **pelo significado**.

## A analogia: o mapa de bairros

Imagine uma cidade onde cada texto tem um endereço. Textos com significado parecido moram **no mesmo bairro**. As três mensagens sobre desistência moram na mesma rua. "Como dou um lance" mora num bairro vizinho, porque também é sobre consórcio. "Receita de bolo" mora do outro lado da cidade.

Com esse mapa, várias tarefas ficam fáceis. **Buscar** é achar os vizinhos mais próximos de um endereço. **Agrupar** é desenhar os bairros. **Classificar** é ver em qual bairro rotulado o texto caiu. E **detectar anomalias** é achar a casa isolada, longe de todos os bairros.

## Como funciona a similaridade

Cada embedding é um vetor com centenas ou milhares de números. Modelos comuns usam dimensões como 384, 768, 1024 ou mais de 3 mil. Para medir a proximidade entre dois vetores, há três medidas.

A **similaridade de cosseno** mede o **ângulo** entre os vetores, ignorando o tamanho deles. É a mais usada para texto.

O **produto escalar** combina ângulo e tamanho. Quando os vetores são **normalizados**, com tamanho um, o produto escalar dá o mesmo resultado que o cosseno, e é mais rápido de calcular.

A **distância euclidiana** é a distância em linha reta entre os pontos. Quanto menor, mais parecidos.

Regra importante: **compare sempre embeddings gerados pelo mesmo modelo**. Vetores de modelos diferentes vivem em mapas diferentes, e compará-los não faz sentido.

## Para que servem os embeddings

| Tarefa | Como o embedding ajuda | No banco |
|---|---|---|
| Busca semântica | Acha os textos mais próximos da pergunta | Encontrar o trecho do regulamento que responde à dúvida |
| Agrupamento | Textos próximos formam grupos | Descobrir os principais temas das reclamações de consórcio |
| Classificação | Um classificador simples treinado sobre os vetores | Rotular mensagens por assunto, sem LLM em cada uma |
| Detecção de anomalias | O que fica longe de todos os grupos é suspeito | Achar uma mensagem com padrão de golpe |
| Recomendação | Itens próximos do que a pessoa já viu | Sugerir o artigo de ajuda certo |
| Deduplicação | Textos quase idênticos ficam colados | Unir chamados duplicados |

## Busca por palavra-chave, semântica e híbrida

A busca **por palavra-chave**, com algoritmos clássicos como o **BM25**, é ótima para termos exatos: números de contrato, siglas, nomes de produtos, códigos de erro. Mas falha com sinônimos.

A busca **semântica**, com embeddings, entende sinônimos e paráfrases. Mas pode falhar em termos exatos e raros, como um código de produto que o modelo de embeddings nunca viu.

Por isso, em produção, é muito comum a **busca híbrida**: roda as duas e combina os resultados. E depois um **reranker**, que você vai conhecer na próxima aula, reordena os melhores candidatos com mais precisão.

## Como escolher um modelo de embeddings

Os critérios são parecidos com os de escolher um LLM. **Qualidade no seu tipo de texto**, de preferência testada com os seus dados; um ranking público muito usado para começar é o **MTEB**, o Massive Text Embedding Benchmark. **Suporte ao idioma**, porque um modelo só em inglês vai mal em português. **Dimensão do vetor**, porque vetores maiores costumam representar melhor, mas ocupam mais espaço e deixam a busca mais lenta. **Tamanho máximo de entrada**, que limita o tamanho de cada pedaço de texto. E **custo e hospedagem**: API ou modelo aberto rodando no banco.

E uma regra operacional que cai em prova: **se você trocar o modelo de embeddings, precisa gerar de novo os embeddings de todos os documentos**. Os vetores antigos não são compatíveis com o novo modelo.

## Pegadinhas de prova

Primeira: comparar embeddings de dois modelos diferentes. Não faz sentido.

Segunda: achar que a busca semântica sempre vence a por palavra-chave. Para códigos e termos exatos, a palavra-chave é melhor, e por isso existe a busca híbrida.

Terceira: usar um LLM gerativo para classificar milhões de mensagens quando um classificador simples sobre embeddings resolveria, mais barato e mais rápido.

## Cenário resolvido

A busca do assistente de consórcio acerta bem perguntas em linguagem natural, mas falha quando o gerente digita o código exato de um plano, como "PLN-4521". O que fazer?

O código é um termo exato e raro, que o modelo de embeddings não representa bem. A solução é a busca híbrida: combinar a busca semântica com uma busca por palavra-chave, como BM25, que acerta o código exato. Trocar por um modelo de embeddings maior não garante resolver termos raros.

## Resumo em um minuto

Embeddings colocam textos parecidos perto uns dos outros, e servem para busca, agrupamento, classificação, detecção de anomalias, recomendação e deduplicação. A similaridade de cosseno é a medida mais comum; com vetores normalizados, o produto escalar dá o mesmo resultado. Só compare vetores do mesmo modelo. Palavra-chave acerta termos exatos, semântica acerta sinônimos, e a busca híbrida junta as duas. Escolha o modelo de embeddings pela qualidade nos seus dados, idioma, dimensão e custo, e lembre que trocar o modelo exige reindexar tudo.

## Para memorizar

- Embedding é o endereço no mapa de bairros. Buscar é achar vizinhos. Agrupar é desenhar bairros.
- Termo exato: palavra-chave. Sinônimo: semântica. Os dois: busca híbrida.
- Trocou o modelo de embeddings, reindexe todos os documentos.

## Termos-chave desta aula

- **Similaridade de cosseno**: mede o ângulo entre vetores; a mais usada para texto.
- **Vetor normalizado**: vetor com tamanho um; com ele, produto escalar e cosseno coincidem.
- **Distância euclidiana**: distância em linha reta entre dois pontos.
- **BM25**: algoritmo clássico de busca por palavra-chave.
- **Busca híbrida**: combina busca por palavra-chave com busca semântica.
- **MTEB**: ranking público de modelos de embeddings.
- **Reindexar**: gerar de novo os embeddings de todos os documentos após trocar o modelo.
