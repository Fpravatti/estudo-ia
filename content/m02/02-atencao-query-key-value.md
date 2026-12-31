---
titulo: Atenção por dentro: query, key e value
resumo: A Júlia procura uma receita no YouTube, e você descobre como o modelo decide em quais palavras prestar atenção.
---
Na aula passada, as palavras conversavam na festa. Hoje você vai entender essa conversa por dentro. Ela se chama **atenção**, e é a ideia mais importante de todo o módulo.

## Comece com uma pergunta

{frase}Escute esta frase: "a Júlia guardou a pizza na geladeira porque ela tinha sobrado". Quem tinha sobrado?

{opcoes}A pizza, claro. Mas repare que "ela" poderia ser a Júlia, a pizza ou a geladeira. As três são palavras femininas. {pizza}Você ligou "ela" a "pizza" sem nem perceber, porque é a pizza que costuma sobrar.

{desafio}O computador não tem essa intuição. Ele precisa de um jeito de calcular a quais palavras "ela" deve prestar atenção. Vamos ver que jeito é esse.

## A história: a Júlia e o bolo de cenoura

{julia}A Júlia, neta da Dona Cida, quer fazer um bolo de cenoura. Ela abre o YouTube, e aí acontecem três coisas.

{query}**Primeira.** Ela digita o que procura: "bolo de cenoura fofinho". Esse pedido é a **query**. Query quer dizer consulta, o que eu estou procurando.

{key}**Segunda.** O YouTube compara o pedido com os títulos dos vídeos. "Bolo de cenoura da vovó": combina muito. "Bolo de chocolate": combina um pouco. "Como trocar um pneu": não combina nada. O título é a **key**. Key quer dizer chave, a etiqueta que diz o que cada vídeo oferece.

{value}**Terceira.** Ela assiste ao conteúdo dos vídeos. O conteúdo é o **value**, o valor, aquilo que ela realmente leva embora.

{mistura}E a Júlia não assiste a um vídeo só. Ela pega quase tudo do vídeo da vovó, um truque do vídeo de chocolate, e ignora o do pneu. No fim, faz a receita dela: uma mistura, com mais peso para o que combinou mais.

{resumo}Guarde assim. Query é o que eu digito. Key é o título do vídeo. Value é o conteúdo do vídeo.

## Agora, a mesma coisa com as palavras

{ela}Volte para a pizza. Cada palavra da frase faz o papel da Júlia e também o papel dos vídeos. A palavra "ela" lança a sua query: "procuro algo feminino, que possa ter sobrado". {titulos}Cada palavra anterior mostra a sua key, o seu título. {pesos}"Pizza" combina muito, e leva oitenta por cento da atenção. "Geladeira" leva doze. "Júlia" leva oito. Os números são inventados, só para você enxergar.

{leva}Então "ela" leva para casa uma mistura dos values: muito de pizza, um pouquinho de geladeira e de Júlia. {pronto}A partir daí, dentro do modelo, "ela" passa a carregar o significado de pizza. Isso é a **autoatenção**: a frase prestando atenção nela mesma.

{treino}E quem ensina cada palavra a fazer boas perguntas e a mostrar bons títulos? O treino. O modelo aprende três tabelas de números, uma para criar as queries, uma para as keys e uma para os values.

## A conta, sem susto

{conta1}São quatro passos. **Um**: comparar a query com cada key, e dar uma nota para cada par. Essa comparação se chama **produto escalar**. Quanto mais combinam, maior a nota.

{conta2}**Dois**: baixar o volume das notas. Imagine uma sala em que uma pessoa grita e as outras falam baixo. Você só ouve quem grita. Baixando o volume de todos, você consegue ouvir também os outros. Na conta, isso é dividir pela **raiz quadrada da dimensão das keys**.

{conta3}**Três**: transformar as notas em porcentagens que somam cem. Quem faz isso é o **softmax**, que você viu no módulo 1.

{conta4}**Quatro**: misturar os values, usando essas porcentagens.

## Três variações que você precisa conhecer

{spoiler}**A máscara causal, ou a regra do sem spoiler.** Quem escreve não pode espiar a próxima palavra. É como ver uma novela: no capítulo dez, você só sabe o que aconteceu até o dez. {mascara}Nos modelos que geram texto, como o GPT, uma máscara esconde as palavras que vêm depois. Já o BERT, que só lê e não escreve, pode olhar a frase inteira, para os dois lados.

{jogo}**As múltiplas cabeças, ou a família vendo futebol.** Todos assistem ao mesmo jogo, mas cada um repara numa coisa. O avô olha o juiz. A mãe olha o goleiro. O tio só olha o placar. {cabecas}Juntando os relatos, você sabe tudo sobre o jogo. O modelo faz isso com várias atenções ao mesmo tempo, cada uma reparando num tipo de relação. É a **multi-head attention**.

{legenda}**A atenção cruzada, ou quem faz a legenda do filme.** Quem escreve a legenda em português fica olhando para outra coisa: o filme em inglês. {cruzada}As perguntas saem do texto que está sendo escrito, e as respostas vêm do original. Query de um lado, key e value do outro. É assim que funcionam os modelos tradutores, os encoder-decoder.

## E no trabalho

{banco}Um cliente escreve: "minha carta foi contemplada, mas o carro foi vendido. Ela ainda vale?". "Ela" é a carta de crédito, e não outra coisa da conversa. {banco2}É a atenção que permite ao assistente ligar "ela" à carta, sem o cliente ter que repetir tudo.

{auto}

## Como isso cai na prova

**Pegadinha um.** A prova troca os papéis. Pense no YouTube: a query é comparada com a key, o título. O que se entrega é o value, o conteúdo.

**Pegadinha dois.** "Dividir pela raiz da dimensão é opcional." Falso. É o que baixa o volume e deixa o treino estável.

**Pegadinha três.** Autoatenção ou cruzada? Se tudo vem da mesma frase, é autoatenção. Se as queries vêm de um texto e as keys e os values vêm de outro, é cruzada.

**Um cenário.** Num modelo que traduz, onde o decoder, que escreve a tradução, busca a informação da frase original? Na atenção cruzada. As queries vêm do decoder, que está escrevendo. As keys e os values vêm do encoder, que leu o original. É a pessoa da legenda olhando para o filme.

## Para memorizar

- YouTube: query é o que eu digito, key é o título, value é o conteúdo.
- Quatro passos: comparar, baixar o volume, virar porcentagem, misturar.
- Sem spoiler no decoder. Legenda de filme é atenção cruzada.

## Termos-chave desta aula

- **Query**: o que a palavra está procurando.
- **Key**: o título que cada palavra mostra para ser encontrada.
- **Value**: o conteúdo que a palavra entrega.
- **Produto escalar escalado**: a nota da comparação, já com o volume baixado pela raiz da dimensão.
- **Máscara causal**: a regra do sem spoiler; uma palavra não vê as seguintes.
- **Multi-head attention**: várias atenções ao mesmo tempo, cada uma reparando numa coisa.
- **Atenção cruzada**: perguntas de um texto, respostas de outro.
