---
titulo: Atenção por dentro: query, key e value
resumo: Como a autoatenção calcula relevância, por que divide pela raiz da dimensão, máscara causal, múltiplas cabeças e atenção cruzada.
---
A atenção é o coração do Transformer, e o curso "Attention in Transformers" da sua trilha é dedicado só a ela. Nesta aula, você vai entender o mecanismo com três palavras: **query**, **key** e **value**. Não precisa saber fazer as contas à mão, mas precisa saber o papel de cada peça, porque elas aparecem em questões sobre desempenho, contexto e arquitetura.

## O problema

Na frase "o cliente pediu o cancelamento da cota porque **ela** estava atrasada", a quem se refere a palavra "ela"? À cota, e não ao cliente. Para representar bem a palavra "ela", o modelo precisa descobrir **quais outras palavras são relevantes** para ela e puxar informação delas. A atenção é o mecanismo que faz isso para todos os tokens ao mesmo tempo.

## A analogia: a biblioteca

Imagine que cada token entra numa **biblioteca** com três coisas.

A **query**, ou consulta, é a **pergunta que ele leva**: "eu sou um pronome feminino, procuro o substantivo a que me refiro".

A **key**, ou chave, é a **etiqueta na lombada de cada livro**: cada token também exibe uma etiqueta dizendo o que ele oferece, como "sou um substantivo feminino, sou o objeto da frase".

O **value**, ou valor, é o **conteúdo do livro**: a informação que o token entrega quando é escolhido.

O token compara a sua pergunta com todas as etiquetas. As etiquetas que combinam melhor recebem mais **atenção**. E ele sai da biblioteca levando uma **mistura dos conteúdos**, com mais peso para os livros mais relevantes. No exemplo, "ela" leva bastante conteúdo de "cota" e pouco de "cliente".

## Como funciona, passo a passo

Cada token tem um vetor. A partir dele, o modelo calcula três vetores novos, multiplicando por três matrizes aprendidas no treino: a query, a key e o value.

**Passo um: pontuar.** Para cada par de tokens, calcula-se o **produto escalar** entre a query de um e a key do outro. Quanto mais parecidos, maior a pontuação.

**Passo dois: escalar.** As pontuações são divididas pela **raiz quadrada da dimensão das keys**. Sem isso, com vetores grandes, as pontuações ficariam enormes, o softmax ficaria extremo, quase tudo zero e um valor um, e o treino ficaria instável. Por isso o nome completo é **atenção por produto escalar escalado**.

**Passo três: softmax.** As pontuações de cada token viram **pesos** que somam cem por cento.

**Passo quatro: misturar.** O novo vetor do token é a **soma ponderada dos values**, usando esses pesos.

Em uma frase: a atenção é o softmax de query vezes key, dividido pela raiz da dimensão, multiplicado pelos values.

## Máscara causal

Num modelo decoder, como o GPT, um token **não pode olhar para o futuro**, senão no treino ele "colaria" a resposta. Então aplica-se uma **máscara**: as pontuações dos tokens posteriores são anuladas antes do softmax. É isso que torna a atenção **causal**. No encoder, como o BERT, não há máscara, e a atenção é **bidirecional**.

## Múltiplas cabeças

Uma única biblioteca com uma única pergunta é pouco. O Transformer usa **atenção com múltiplas cabeças**, em inglês **multi-head attention**: várias atenções em paralelo, cada uma com as suas próprias matrizes de query, key e value. Na analogia, são **vários leitores especializados**: um presta atenção à gramática, outro a qual pronome se refere a qual nome, outro a relações de causa. No fim, os resultados das cabeças são juntados e combinados.

## Autoatenção e atenção cruzada

Na **autoatenção**, query, key e value vêm da **mesma sequência**: o texto olhando para si mesmo. Na **atenção cruzada**, usada nos modelos encoder-decoder, como o T5, as **queries vêm do decoder** e as **keys e values vêm do encoder**. Na analogia do tradutor: enquanto escreve a tradução, ele consulta o texto original. A atenção cruzada também é como os modelos de difusão de imagem consultam o texto do pedido, como você vai ver na aula 7.

## No banco: o caso do consórcio

| Situação no assistente de consórcio | Onde a atenção entra |
|---|---|
| "Ela" na pergunta se refere à cota, e não ao cliente | A query do pronome casa com a key de "cota" |
| Pergunta longa com várias condições | Cabeças diferentes acompanham relações diferentes |
| O modelo não "vê" a resposta enquanto aprende | Máscara causal no decoder |
| Contexto gigante deixa tudo lento | Cada token compara com todos: custo cresce com o quadrado |

## Pegadinhas de prova

Primeira: trocar os papéis. A **query** é quem pergunta, a **key** é com o que se compara, e o **value** é o que se entrega. Pontuação é query com key; o resultado é a mistura dos values.

Segunda: achar que a divisão pela raiz da dimensão é um detalhe opcional. Ela existe para estabilizar o softmax e o treino.

Terceira: confundir autoatenção com atenção cruzada. Na cruzada, as queries vêm de uma sequência e as keys e values de outra.

## Cenário resolvido

Num modelo encoder-decoder de tradução, onde o decoder busca a informação da frase original enquanto gera a tradução?

Na atenção cruzada: as queries vêm do decoder, que está escrevendo, e as keys e values vêm das saídas do encoder, que leu a frase original. A alternativa que diz que tudo vem do decoder descreve a autoatenção causal, que existe também, mas não é ela que consulta o original.

## Resumo em um minuto

Cada token gera uma query, uma key e um value a partir de matrizes aprendidas. A pontuação é o produto escalar de query com key, dividida pela raiz da dimensão, passada pelo softmax para virar pesos, e o resultado é a soma ponderada dos values. No decoder, a máscara causal impede olhar o futuro. Múltiplas cabeças aprendem relações diferentes em paralelo. Na atenção cruzada, as queries vêm de uma sequência e as keys e values de outra.

## Para memorizar

- Query é a pergunta, key é a etiqueta, value é o conteúdo.
- Atenção: softmax de query vezes key sobre a raiz da dimensão, vezes value.
- Máscara causal no decoder. Atenção cruzada no encoder-decoder.

## Termos-chave desta aula

- **Query**: o que o token procura.
- **Key**: o que cada token oferece para ser encontrado.
- **Value**: a informação que o token entrega quando recebe atenção.
- **Produto escalar escalado**: pontuação dividida pela raiz da dimensão das keys, para estabilizar o softmax.
- **Máscara causal**: impede um token de olhar para os posteriores.
- **Multi-head attention**: várias atenções em paralelo, cada uma aprendendo relações diferentes.
- **Atenção cruzada**: queries de uma sequência, keys e values de outra.
