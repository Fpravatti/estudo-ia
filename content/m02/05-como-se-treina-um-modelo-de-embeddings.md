---
titulo: Como se treina um modelo de embeddings
resumo: Quem arrumou as prateleiras? O Bruno aprende juntando pares, e uma loja de sapatos explica o bi-encoder e o cross-encoder.
---
Na aula passada, o supermercado de frases já estava arrumado. Mas quem arrumou? Hoje você vai ver como um modelo aprende a colocar perto o que é parecido. E vai conhecer uma dupla que cai muito em prova, com a ajuda de uma loja de sapatos.

## A história: o primeiro dia do Bruno

{bruno}O Bruno, neto da Dona Cida, começou a trabalhar no supermercado. No primeiro dia, ele não sabe onde vai nada. E o gerente não dá nenhum manual. Só mostra pares.

{pares}"Pão e manteiga: juntos." "Café e filtro de café: juntos." "Sabonete e carne: longe, pelo amor de Deus." {depois}Depois de milhares de pares, o Bruno pega um produto que nunca viu, uma geleia, e já sabe: fica perto do pão.

{contrastivo}É assim que se treina um modelo de embeddings. Mostram pares de textos que combinam, e ele aproxima. Mostram textos que não combinam, e ele afasta. O nome disso é **aprendizado contrastivo**.

{pergunta}Um par que combina pode ser uma pergunta e a sua resposta. "Que horas abre a agência?" e "Atendemos a partir das dez". Quase nenhuma palavra em comum, mas moram juntas.

## O truque das meias

{meias}E de onde vêm os exemplos que não combinam? Pense numa pilha com cem pares de meias misturados. Quando você acha o par da meia azul, descobre de graça outra coisa: os outros noventa e nove pares não são dela.

{lote}O treino usa esse truque. Pega cem perguntas com as suas cem respostas. Para cada pergunta, uma resposta é a certa, e as outras noventa e nove servem de exemplo errado. São os **in-batch negatives**, os negativos do próprio lote.

## O problema da manga

{manga}Onde o Bruno guarda a "manga"? Se for a fruta, com as frutas. Se for a manga da camisa, com as roupas. Só dá para saber vendo a frase.

{word2vec}Os primeiros modelos, como o **word2vec**, de 2013, davam um endereço só para cada palavra. A manga ficava num lugar só, no meio do caminho entre as frutas e as camisas. {bert}Depois vieram modelos como o **BERT**, que leem a frase inteira. "Comi uma manga" ganha um endereço, e "rasguei a manga" ganha outro. São os **embeddings contextuais**.

{vitamina}Só falta um detalhe. O BERT dá um endereço para cada palavra, e a gente quer um só para a frase toda. A solução é bater tudo no liquidificador, como uma vitamina: tira-se a média dos endereços das palavras. Isso se chama **pooling**.

## A loja de sapatos: bi-encoder e cross-encoder

{loja}Agora, a parte que mais cai. Você entra numa loja com dez mil pares de sapato e diz: "quero um tênis confortável, número 40". Vai experimentar os dez mil? Claro que não.

{etapa1}**Primeira etapa.** O vendedor olha só as etiquetas das caixas. Em um minuto, traz cinquenta caixas que parecem servir. É rápido, porque as etiquetas já estavam prontas antes de você chegar. {bi}Esse é o **bi-encoder**. Ele cria o endereço de cada documento com antecedência, separado da pergunta. Na hora, só compara.

{etapa2}**Segunda etapa.** Você calça os sapatos. Pé e sapato, juntos. Agora sim descobre qual serve de verdade. É muito mais preciso, só que é lento, e não dá para fazer antes de você chegar. {cross}Esse é o **cross-encoder**, também chamado de **reranker**. Ele lê a pergunta e o documento juntos, e dá uma nota para cada par.

{dupla}Os dois trabalham em dupla. O bi-encoder escolhe cinquenta entre milhões. O cross-encoder relê esses cinquenta e põe os melhores no topo. Etiqueta primeiro, provador depois.

## E no trabalho

{banco}Um cliente pergunta: "atrasei uma parcela, perco o meu consórcio?". O sistema acha cinquenta trechos do regulamento sobre atraso e parcela. {banco2}O trecho que realmente responde está em sétimo lugar, e só os três primeiros são mostrados à IA. A resposta sai errada. {banco3}Entra o reranker, lê os cinquenta com calma, e coloca o trecho certo em primeiro.

{casa}E se a empresa usa palavras que só ela entende, como siglas e nomes de planos? Dá para continuar o treino do Bruno com pares da casa: perguntas reais de clientes e o trecho certo para cada uma. É o **fine-tuning do modelo de embeddings**.

{auto}

## Como isso cai na prova

**Pegadinha um.** Usar um cross-encoder para buscar entre milhões de documentos. É como experimentar os dez mil sapatos: preciso, mas impossível de lento.

**Pegadinha dois.** "O word2vec sabe a diferença entre a manga fruta e a manga da camisa." Falso. Ele dá um endereço só por palavra.

**Pegadinha três.** "Com um reranker, não preciso mais da busca." Falso. Ele só reordena o que a busca trouxe. Se o sapato certo não veio entre as cinquenta caixas, não adianta provar.

**Um cenário.** O sistema traz trechos do assunto certo, mas o melhor fica em sétimo lugar, e só três vão para o LLM. Qual é a melhoria mais direta? Colocar um reranker, um cross-encoder, para reordenar. Trocar o LLM não ajuda, porque o problema está na ordem do que ele recebe.

## Para memorizar

- Aprendizado contrastivo: junta o que combina, afasta o que não combina.
- Bi-encoder é olhar a etiqueta: rápido, entre milhões.
- Cross-encoder é calçar o sapato: preciso, só para poucos.

## Termos-chave desta aula

- **Word2vec**: um endereço fixo por palavra, sem olhar a frase.
- **Embedding contextual**: o endereço da palavra depende da frase.
- **Pooling**: a vitamina, que junta os endereços das palavras em um só para a frase.
- **Aprendizado contrastivo**: treinar com pares que combinam e que não combinam.
- **Perda contrastiva**: a nota do treino, que piora quando um par certo está longe ou um par errado está perto.
- **In-batch negatives**: o truque das meias; as respostas dos outros servem de exemplo errado.
- **Bi-encoder**: pergunta e documento separados; rápido. Também chamado de dual encoder.
- **Cross-encoder ou reranker**: pergunta e documento juntos; preciso e lento.
