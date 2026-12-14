---
titulo: O caminho de um token dentro do LLM
resumo: Do texto à próxima palavra: tokenizador, embeddings, posição, blocos Transformer, cabeça de linguagem e por que contexto longo custa caro.
---
Bem-vindo ao módulo 2. No módulo 1, você viu o LLM de fora: o que ele faz, como é treinado e como escolher um. Agora vamos abrir a caixa e seguir uma frase desde o momento em que entra no modelo até a escolha da próxima palavra. Esse conhecimento é o que diferencia quem só usa uma API de quem consegue explicar por que uma aplicação está lenta, cara ou errando.

## O problema

Quando o assistente de consórcio demora para responder uma pergunta com um regulamento inteiro no prompt, ou quando a conta da GPU dispara com contextos longos, a causa está dentro do modelo. Para tomar boas decisões de arquitetura, você precisa saber o que acontece com cada token lá dentro.

## A analogia: a linha de montagem

Pense no LLM como uma **linha de montagem** numa fábrica.

Na entrada, o texto é cortado em peças de Lego, os **tokens**. Cada peça recebe uma **ficha** com centenas ou milhares de números que descrevem o que ela significa: é o **embedding**. Na ficha também é carimbada a **posição** da peça na fila, porque "o cliente pagou o banco" e "o banco pagou o cliente" têm as mesmas peças em ordem diferente.

Depois, as fichas passam por uma sequência de **estações de trabalho** iguais, uma depois da outra, que são os **blocos Transformer**. Em cada estação acontecem duas coisas: primeiro uma **reunião**, em que cada ficha conversa com as outras para entender o contexto, que é a **atenção**; depois cada ficha volta para a **sua mesa** e é processada sozinha, que é a **rede feed-forward**. A cada estação, a ficha sai um pouco mais rica em significado.

No fim da linha, a última ficha vai para o **balcão de saída**, a **cabeça de linguagem**, que transforma a ficha em uma nota para cada token possível do vocabulário. Dali sai a próxima peça.

## Como funciona, etapa por etapa

**Etapa um: tokenização.** O texto vira uma lista de identificadores de tokens, como você viu no módulo 1.

**Etapa dois: embeddings de token.** O modelo tem uma grande tabela, a **matriz de embeddings**, com uma linha para cada token do vocabulário. Cada token é trocado pelo seu vetor. Esses vetores são aprendidos no treino.

**Etapa três: informação de posição.** A atenção, sozinha, não sabe a ordem das palavras. Então o modelo adiciona a posição. O Transformer original somava um padrão fixo de ondas, o **encoding posicional senoidal**. Os modelos atuais usam com frequência uma técnica chamada **RoPE**, embeddings de posição rotativos, que codificam a distância relativa entre tokens e funcionam melhor em contextos longos.

**Etapa quatro: a pilha de blocos.** O mesmo tipo de bloco se repete dezenas de vezes. Cada bloco tem duas subcamadas. A **atenção**, que mistura informação entre os tokens. E a **feed-forward**, uma rede neural pequena aplicada a cada token separadamente. Em volta de cada subcamada há duas peças de engenharia que deixam o treino estável: a **conexão residual**, que soma a entrada à saída para a informação original não se perder, e a **normalização de camada**, que mantém os números numa escala saudável.

**Etapa cinco: a cabeça de linguagem.** O vetor final do último token é multiplicado por uma matriz que produz um **logit para cada token do vocabulário**. O softmax transforma em probabilidades, e os parâmetros de inferência que você já conhece, temperatura, top-k e top-p, escolhem o próximo token.

**Etapa seis: repetir.** O token escolhido entra no fim da sequência e tudo se repete. Para não recalcular o que já foi feito, o servidor guarda as chaves e os valores da atenção dos tokens anteriores, o **KV cache**.

## Por que contexto longo custa caro

Aqui está um ponto que cai em prova de arquitetura. Na atenção, **cada token olha para todos os outros**. Com mil tokens, são um milhão de comparações. Com dez mil tokens, cem milhões. O custo da atenção cresce com o **quadrado** do tamanho da sequência. Além disso, o KV cache cresce na mesma proporção do contexto e ocupa memória da GPU.

Por isso existem várias otimizações, que você vai ouvir citadas. A **FlashAttention** reorganiza o cálculo para usar melhor a memória da GPU, sem mudar o resultado. A **atenção com consultas agrupadas**, em inglês **grouped-query attention**, faz várias cabeças de atenção compartilharem as mesmas chaves e valores, o que reduz o KV cache. E a própria quantização do cache economiza memória.

Na prática, para o engenheiro de IA, a lição é: **contexto não é de graça**. Mandar o regulamento inteiro em toda pergunta deixa a resposta mais lenta e mais cara, mesmo que caiba na janela.

## No banco: o caso do consórcio

| Sintoma no assistente de consórcio | O que está acontecendo por dentro | O que fazer |
|---|---|---|
| Demora para começar a responder | O modelo precisa processar todo o prompt antes do primeiro token | Enviar só os trechos relevantes, com RAG |
| Custo de GPU alto com conversas longas | Atenção cresce com o quadrado do contexto e o KV cache cresce junto | Resumir o histórico e limitar o contexto |
| Confunde "o cliente pagou o banco" com o contrário | A posição dos tokens é o que diferencia | É papel do encoding posicional; o modelo já trata isso |
| Resposta gerada devagar, token a token | Geração autorregressiva, um token por vez | Streaming para a experiência, respostas mais curtas |

## Pegadinhas de prova

Primeira: achar que a atenção, sozinha, entende a ordem das palavras. Sem a informação de posição, a frase vira um saco de palavras.

Segunda: achar que o custo do contexto cresce em linha reta. Na atenção padrão, ele cresce com o quadrado do comprimento.

Terceira: confundir a matriz de embeddings da entrada com um modelo de embeddings para busca semântica. A primeira é uma peça interna do LLM; o segundo é um modelo especializado, assunto da aula 4.

## Cenário resolvido

Uma equipe aumentou o contexto enviado ao assistente de cinco mil para quarenta mil tokens, colocando regulamentos inteiros no prompt. A qualidade não melhorou, o tempo até o primeiro token piorou muito, e a GPU começou a ficar sem memória com poucos usuários simultâneos. Qual é a explicação e a melhor correção?

O tempo até o primeiro token cresce com o tamanho da entrada, a atenção cresce com o quadrado do contexto, e o KV cache de cada usuário ficou oito vezes maior. A correção é voltar a enviar só os trechos relevantes, com RAG, em vez de documentos inteiros. Trocar por uma GPU maior trata o sintoma, e não a causa.

## Resumo em um minuto

O texto vira tokens, cada token vira um vetor pela matriz de embeddings, e a posição é adicionada, hoje muitas vezes com RoPE. Os vetores passam por uma pilha de blocos, cada um com atenção, que mistura informação entre tokens, e feed-forward, que processa cada token, com conexões residuais e normalização. A cabeça de linguagem gera um logit por token do vocabulário, e a geração se repete token a token, com o KV cache evitando retrabalho. A atenção custa o quadrado do contexto, e por isso contexto longo é caro.

## Para memorizar

- Linha de montagem: peça, ficha, carimbo de posição, estações com reunião e mesa, balcão de saída.
- Atenção é a reunião entre tokens. Feed-forward é o trabalho de cada um na sua mesa.
- Contexto não é de graça: o custo da atenção cresce com o quadrado do tamanho.

## Termos-chave desta aula

- **Matriz de embeddings**: tabela com um vetor aprendido para cada token do vocabulário.
- **Encoding posicional**: informação de posição adicionada aos vetores; o RoPE é a forma moderna mais comum.
- **Bloco Transformer**: atenção mais feed-forward, repetido dezenas de vezes.
- **Conexão residual**: soma a entrada à saída de cada subcamada, para não perder informação.
- **Normalização de camada**: mantém os valores numa escala estável.
- **Cabeça de linguagem**: transforma o vetor final em um logit por token do vocabulário.
- **Grouped-query attention**: cabeças de atenção compartilham chaves e valores para reduzir o KV cache.
