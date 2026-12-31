---
tipo: revisao
titulo: Um passeio pelo bairro da Dona Cida
resumo: O módulo 2 inteiro num passeio a pé por sete lugares. Cada lugar guarda uma ideia da prova.
---
Esta é a revisão do módulo 2. Vamos fazer um passeio a pé pelo bairro da Dona Cida. Cada parada guarda uma aula. Se na prova você esquecer um termo, volte ao lugar e lembre da cena.

## Parada um: a festa

{festa}Na casa da Dona Cida, as palavras chegam para a festa. Na porta, são cortadas em **tokens**. Ganham uma carta de números, o **embedding**. Pegam uma senha, a **posição**. Fazem várias rodadas, os **blocos Transformer**: primeiro conversam, a **atenção**, depois pensam sozinhas, a **feed-forward**. E no fim alguém anuncia as apostas para a próxima palavra: a **cabeça de linguagem**.

{festa2}A lição da prova: mais convidados, muito mais cumprimentos. Dobrou o texto, quadruplicou o trabalho da atenção. E o caderninho, o **KV cache**, ocupa mais memória. Por isso, mande só o trecho necessário.

## Parada dois: a cozinha da Júlia

{julia}A Júlia procura uma receita no YouTube. O que ela digita é a **query**. O título do vídeo é a **key**. O conteúdo é o **value**. Ela mistura os vídeos, com mais peso para os que combinam mais.

{julia2}Três lembretes. **Máscara causal** é a regra do sem spoiler. **Múltiplas cabeças** são a família vendo o mesmo jogo, cada um reparando numa coisa. **Atenção cruzada** é quem faz a legenda olhando para o filme.

## Parada três: a portaria do Seu Zé

{ze}Oito moram no prédio, e só dois são chamados para cada problema. É o **Mixture of Experts**, e o Seu Zé é o **roteador**. {ze2}A lição da prova: o trabalho é de dois, mas o aluguel é de oito. MoE economiza computação, e não memória.

## Parada quatro: o supermercado

{mercado}As frases parecidas ficam na mesma prateleira. O endereço é o **embedding**. A medida mais comum é o **cosseno**, que olha para que lado o braço aponta.

{mercado2}Nome ou código exato, busca por palavra-chave, como o **BM25**. Sinônimo, busca **semântica**. Os dois, busca **híbrida**. E mudou de loja, arrume tudo de novo: trocou o modelo, **reindexe**.

## Parada cinco: a loja de sapatos

{sapato}Primeiro o vendedor olha as etiquetas e traz cinquenta caixas: é o **bi-encoder**, rápido. Depois você calça: é o **cross-encoder**, ou **reranker**, preciso. {sapato2}E quem ensinou a arrumar tudo foi o jogo dos pares, o **aprendizado contrastivo**: juntar o que combina e afastar o que não combina.

## Parada seis: a mesa do churrasco

{churrasco}Dois mais dois, de cabeça: modelo comum. Dividir a conta quando a Ana não bebe, no papel: **modelo de raciocínio**. {churrasco2}A lição da prova: o taxímetro roda durante o rascunho. Os tokens de raciocínio custam como saída e ocupam contexto. E não diga "pense passo a passo" para quem já pensa.

## Parada sete: a bandeja de farinha

{farinha}A Dona Cida limpa a farinha aos poucos, até aparecer um cachorro que nunca existiu. É a **difusão**. O que ela aprendeu foi **prever o ruído**; sujar não ensina nada. {farinha2}Passos são as passadas de pano. **Guidance** é o volume do pedido. E a **difusão latente** é trabalhar na miniatura.

{auto}

## Problema e solução, em uma frase

| O que a prova descreve | O que responder |
|---|---|
| Contexto enorme, demora para começar e falta memória | Mandar só os trechos relevantes, com RAG |
| Mais qualidade sem perder velocidade, com memória sobrando | Mixture of Experts |
| A busca falha com códigos exatos | Busca híbrida |
| Trocou o modelo de embeddings e a busca piorou | Reindexar todos os documentos |
| O trecho certo aparece em sétimo lugar | Reranker |
| Tarefa simples ficou cara e lenta com modelo de raciocínio | Voltar ao modelo comum |
| A imagem ignora parte do pedido | Aumentar a escala de guidance |

## Onde colocar sua energia

É uma sugestão de prioridade. Ninguém conhece a prova ainda.

**Dominar**: o caminho do token, query, key e value, por que texto comprido custa caro, busca híbrida, bi-encoder e reranker, e quando usar um modelo de raciocínio.

**Entender**: máscara causal, atenção cruzada, múltiplas cabeças, parâmetros totais e ativos, aprendizado contrastivo, passos e guidance.

**Só reconhecer o nome**: RoPE, a senha moderna. FlashAttention, a mesma conta com menos desperdício. Grouped-query attention, o caderninho dividido. Mixtral, o MoE famoso. MTEB, o ranking de embeddings. Word2vec, um endereço por palavra. GRPO, a turma fazendo a mesma prova. CLIP, foto e legenda. U-Net, DDPM e DDIM, os nomes da limpeza da farinha.

Agora, faça o quiz do módulo 2. As perguntas são no estilo da prova. Em cada uma, pergunte: em que lugar do bairro eu estou?
