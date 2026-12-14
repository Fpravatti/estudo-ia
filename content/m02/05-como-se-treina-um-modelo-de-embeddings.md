---
titulo: Como se treina um modelo de embeddings
resumo: Do word2vec ao BERT, embeddings de frases, aprendizado contrastivo, bi-encoder versus cross-encoder e quando usar um reranker.
---
Nesta aula, sobre os temas do curso "Embedding Models: from Architecture to Implementation", vamos ver de onde vêm os embeddings: como um modelo aprende a colocar textos parecidos perto uns dos outros. E vamos conhecer uma distinção que aparece muito em arquiteturas de RAG: **bi-encoder** versus **cross-encoder**.

## O problema

Um LLM qualquer tem vetores internos, mas eles não foram treinados para que "como desisto da cota" fique perto de "quero sair do consórcio". Para busca semântica de qualidade, precisamos de modelos **treinados especificamente** para isso.

## A analogia: o treinador de pares

Imagine um **treinador** com um monte de cartões. Ele mostra pares de cartões e diz: "estes dois combinam, aproxime-os no mapa"; e "estes dois não combinam, afaste-os". Depois de milhões de pares, o mapa fica organizado: perguntas ficam perto das suas respostas, e assuntos diferentes ficam longe.

Esse é o **aprendizado contrastivo**. O modelo não aprende a gerar texto. Aprende a **comparar**.

## Uma história curta dos embeddings

**Word2vec**, de 2013, aprendia um vetor por **palavra**, olhando as palavras vizinhas. Foi uma revolução, mas cada palavra tinha um vetor só: "banco" de sentar e "banco" financeiro ficavam com o mesmo vetor.

Os **embeddings contextuais**, com modelos como o **BERT**, resolveram isso: o vetor de cada palavra depende da frase em que ela aparece. "Banco" ganha vetores diferentes em "sentei no banco" e "abri conta no banco".

Mas o BERT gera um vetor **por token**. Para buscar documentos, precisamos de **um vetor por frase ou parágrafo**. Aí entram os **embeddings de sentença**: pega-se a saída do encoder e faz-se um **pooling**, por exemplo a **média** dos vetores dos tokens, ou o vetor de um token especial de resumo. E o modelo é ajustado com aprendizado contrastivo para que esse vetor único represente bem o significado da frase inteira.

## Como funciona o aprendizado contrastivo

O treino usa **pares positivos**: uma pergunta e a sua resposta, ou duas paráfrases. E **negativos**: textos que não combinam. Uma técnica muito eficiente são os **negativos do próprio lote**, em inglês **in-batch negatives**: num lote com cem pares, a resposta certa de cada pergunta é o positivo, e as outras 99 respostas servem de negativos, de graça.

O objetivo, chamado de **perda contrastiva**, empurra os positivos para perto e os negativos para longe. Um mesmo princípio foi usado no **CLIP**, que aproxima imagens e suas legendas, e é peça-chave dos geradores de imagem da aula 7.

Você vai ouvir os nomes **dual encoder** e **bi-encoder**. Eles descrevem a mesma ideia: pergunta e documento são codificados separadamente, cada um no seu vetor. Às vezes os dois lados usam o mesmo encoder; às vezes usam dois encoders diferentes, um para perguntas, que são curtas, e outro para documentos, que são longos, e cada um se especializa no seu tipo de texto.

## Bi-encoder versus cross-encoder

Aqui está a distinção que mais cai.

O **bi-encoder** transforma a pergunta e cada documento em vetores **separadamente**. Os vetores dos documentos podem ser calculados **uma vez, antes**, e guardados no banco vetorial. Na hora da pergunta, só a pergunta é codificada, e a comparação é uma conta rápida. É **rápido e escalável** para milhões de documentos.

O **cross-encoder** lê a pergunta e o documento **juntos**, no mesmo encoder, e devolve uma nota de relevância. Como ele vê os dois textos lado a lado, com atenção entre eles, é **mais preciso**. Mas não dá para pré-calcular nada: cada par precisa passar pelo modelo. Para milhões de documentos, seria lento demais.

Por isso a arquitetura clássica tem **duas etapas**:

| Etapa | Ferramenta | Papel |
|---|---|---|
| Recuperação | Bi-encoder, mais palavra-chave na busca híbrida | Pegar rapidamente os cinquenta candidatos mais prováveis entre milhões |
| Reordenação | Cross-encoder, chamado de reranker | Ler cada candidato junto com a pergunta e escolher os cinco melhores |

## No banco: o caso do consórcio

O assistente de consórcio busca em milhares de trechos de regulamentos. O bi-encoder traz os cinquenta trechos mais parecidos com a pergunta em milissegundos. O **reranker** relê esses cinquenta com a pergunta e escolhe os cinco que vão para o LLM. O resultado: respostas mais precisas, com um custo extra pequeno, porque o reranker só olha cinquenta trechos, e não milhares.

E se o banco usa muitos termos próprios, como nomes de planos e siglas internas, pode valer **ajustar o modelo de embeddings** com pares de pergunta e trecho correto tirados do histórico de atendimento, usando aprendizado contrastivo.

## Pegadinhas de prova

Primeira: usar um cross-encoder para buscar em milhões de documentos. Ele é preciso, mas não escala para a primeira etapa.

Segunda: achar que word2vec diferencia os sentidos de "banco". Ele tem um vetor por palavra; quem diferencia são os embeddings contextuais.

Terceira: achar que o reranker substitui o banco vetorial. Ele complementa, reordenando poucos candidatos.

## Cenário resolvido

O RAG do assistente traz trechos relacionados ao assunto, mas o trecho que realmente responde aparece em sétimo ou oitavo lugar, e só os três primeiros vão para o LLM. Qual é a melhoria mais direta?

Adicionar um reranker, um cross-encoder, que reordena os candidatos recuperados lendo cada um junto com a pergunta, colocando o trecho certo no topo. Aumentar a temperatura não tem relação, e trocar o LLM não resolve a ordem da recuperação.

## Resumo em um minuto

Word2vec dava um vetor por palavra, sem contexto. O BERT trouxe embeddings contextuais, e os embeddings de sentença juntam os tokens num vetor único com pooling, ajustados por aprendizado contrastivo, que aproxima pares que combinam e afasta os que não combinam, muitas vezes com negativos do próprio lote. O bi-encoder codifica separado, é rápido e serve para a recuperação. O cross-encoder lê junto, é preciso e serve para reordenar. A arquitetura clássica é recuperar com bi-encoder e reordenar com reranker.

## Para memorizar

- Aprendizado contrastivo: aproximar o que combina e afastar o que não combina.
- Bi-encoder é rápido e busca entre milhões. Cross-encoder é preciso e reordena poucos.
- Recuperar com bi-encoder, reordenar com reranker.

## Termos-chave desta aula

- **Word2vec**: embeddings de palavras sem contexto, aprendidos pelas palavras vizinhas.
- **Embedding contextual**: o vetor da palavra depende da frase.
- **Pooling**: juntar os vetores dos tokens num vetor único da frase, por exemplo pela média.
- **Aprendizado contrastivo**: treino com pares positivos e negativos.
- **In-batch negatives**: usar as respostas dos outros pares do lote como negativos.
- **Bi-encoder**: codifica pergunta e documento separadamente; rápido.
- **Cross-encoder ou reranker**: lê pergunta e documento juntos; preciso e mais lento.
