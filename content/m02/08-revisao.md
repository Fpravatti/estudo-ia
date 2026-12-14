---
tipo: revisao
titulo: O módulo 2 em três perguntas
resumo: Revisão do módulo por problema, tecnologia e aplicação no banco, com o que dominar, entender e só reconhecer.
---
Esta é a pílula de revisão do módulo 2. Mais uma vez, o objetivo é olhar para um problema e saber qual peça do modelo explica o comportamento, e qual decisão tomar. Vamos às três perguntas: qual o problema, qual tecnologia, e como aplicamos no banco.

## Um: o caminho de um token

Lembre da linha de montagem. O texto vira peças, os tokens. Cada peça ganha uma ficha, o embedding, com um carimbo de posição, hoje muitas vezes o RoPE. As fichas passam por estações iguais, os blocos Transformer, cada uma com uma reunião, a atenção, e o trabalho na mesa, a feed-forward, com conexões residuais e normalização. No fim, a cabeça de linguagem dá uma nota para cada token possível.

No banco: o assistente de consórcio demora a começar a responder quando o prompt é enorme, porque tudo precisa ser processado antes do primeiro token.

Para memorizar: contexto não é de graça. O custo da atenção cresce com o quadrado do tamanho.

## Dois: atenção

Lembre da biblioteca. A query é a pergunta que o token leva. A key é a etiqueta na lombada. O value é o conteúdo do livro. A pontuação é query com key, dividida pela raiz da dimensão, o softmax vira pesos, e o token sai com uma mistura dos values. No decoder, a máscara causal impede olhar o futuro. Várias cabeças aprendem relações diferentes. Na atenção cruzada, as queries vêm de uma sequência e as keys e values de outra.

Para memorizar: query pergunta, key é comparada, value é entregue.

## Três: feed-forward e mistura de especialistas

A feed-forward é o trabalho de cada token na sua mesa, e concentra a maior parte dos parâmetros. Lembre do hospital: no MoE, o roteador manda cada token só para alguns especialistas. Parâmetros totais definem memória e conhecimento; parâmetros ativos definem a computação por token.

No banco: um MoE pode dar mais qualidade com a mesma velocidade, se houver memória de GPU para carregar todos os especialistas.

Para memorizar: MoE economiza computação, não memória.

## Quatro: embeddings na prática

O mapa de bairros. Buscar é achar vizinhos, agrupar é desenhar bairros, classificar é ver em que bairro o texto caiu, e anomalia é a casa isolada. Cosseno é a medida mais comum. Só compare vetores do mesmo modelo.

| Problema | Solução |
|---|---|
| Sinônimos e paráfrases | Busca semântica |
| Códigos e termos exatos | Busca por palavra-chave, como BM25 |
| Os dois tipos de pergunta | Busca híbrida |
| Trocou o modelo de embeddings | Reindexar todos os documentos |

## Cinco: treinando embeddings

O treinador de pares aproxima o que combina e afasta o que não combina: aprendizado contrastivo. Word2vec tinha um vetor por palavra; o BERT trouxe vetores contextuais; o pooling gera um vetor por frase. O bi-encoder é rápido e busca entre milhões. O cross-encoder é preciso e reordena poucos.

No banco: o trecho certo do regulamento aparecia em sétimo lugar; com um reranker, sobe para o topo.

Para memorizar: recuperar com bi-encoder, reordenar com reranker.

## Seis: modelos de raciocínio

Modelo comum responde de cabeça; modelo de raciocínio pega papel e caneta, gastando computação na inferência. São construídos com reforço e recompensas verificáveis, como o GRPO do DeepSeek R1, e destilados em modelos menores. Prompts simples e diretos, sem pedir passo a passo. Os tokens de raciocínio custam como saída e ocupam contexto.

No banco: classificar mensagem, modelo comum. Simular o saldo de uma cota com várias regras, modelo de raciocínio, de preferência chamando uma ferramenta de cálculo.

## Sete: difusão

O restaurador remove a névoa aos poucos, guiado pelo pedido. A rede aprende a prever o ruído; o processo de adicionar ruído é fixo. Mais passos, mais qualidade e mais tempo. Guidance alto, mais fidelidade ao texto e menos variedade. A difusão latente trabalha comprimida pelo VAE. O texto entra por embeddings do CLIP, via atenção cruzada.

No banco: imagens de campanha com revisão humana, sem pessoas reais, e atenção a deepfakes em fraudes.

## Onde colocar sua energia

Sugestão de prioridade, e não uma informação sobre a prova.

**Dominar**: o caminho de um token; query, key e value; por que contexto longo custa caro; embeddings, similaridade e busca híbrida; bi-encoder versus reranker; quando usar modelo de raciocínio.

**Entender**: máscara causal e atenção cruzada; múltiplas cabeças; MoE com parâmetros totais e ativos; aprendizado contrastivo; prompts para modelos de raciocínio; passos e guidance na difusão.

**Reconhecer o nome**, em uma frase cada. RoPE é a forma moderna de codificar posição. FlashAttention acelera a atenção sem mudar o resultado. Grouped-query attention reduz o KV cache. Mixtral é o exemplo clássico de MoE. MTEB é o ranking de modelos de embeddings. Word2vec é o embedding de palavras sem contexto. CLIP aproxima imagens e textos. U-Net é a rede clássica da difusão. DDPM e DDIM são métodos de amostragem.

Agora, faça o quiz do módulo 2.
