---
titulo: O caminho de um token dentro do LLM
resumo: Uma festa em que os convidados são as palavras. Entenda o que acontece entre a sua pergunta e a próxima palavra que o ChatGPT escreve.
---
Bem-vindo ao módulo 2. Aqui a gente abre a caixa e olha dentro do modelo. Você não precisa saber nada de tecnologia: em cada aula, primeiro vem uma história do dia a dia, e só depois o nome técnico.

## Comece com uma brincadeira

{frase}Complete a frase: "no churrasco de domingo, o meu tio queimou a...". {carne}Você pensou em "carne", não foi? Talvez "linguiça". Talvez "mão". {nunca}Mas com certeza não pensou em "geladeira".

{cabeca}Repare no que a sua cabeça fez, em menos de um segundo. Entendeu cada palavra. Percebeu que "churrasco" e "queimou" eram as pistas importantes. E escolheu a continuação mais provável.

{teclado}O teclado do seu celular faz uma versão simples disso, quando sugere três palavras em cima das teclas. {llm}O ChatGPT faz a mesma coisa, só que muito melhor. Um LLM é um completador de frases gigante. Nesta aula, vamos ver o que acontece lá dentro, entre a sua pergunta e a próxima palavra.

## A história: a festa das palavras

{casa}Imagine que a Dona Cida vai dar uma festa, e os convidados são as palavras da frase. A festa tem cinco momentos.

{porta}**Momento um: a porta.** As palavras chegam em fila. As compridas são cortadas em pedaços, como uma pizza cortada em fatias. {corte}"Churrasqueira", por exemplo, pode virar "churras" e "queira". Cada pedaço é um **token**, a peça de Lego que você conheceu no módulo 1.

{carta}**Momento dois: a carta.** Na entrada, cada convidado ganha uma carta de Super Trunfo, aquele jogo em que cada carta tem várias notas. A carta de "churrasco" diria: comida, nota nove. Festa, nota oito. Tristeza, nota um. {carta2}A carta de "linguiça" teria notas parecidas. {carta3}A de "geladeira", notas bem diferentes.

{embedding}Essa carta cheia de números é o **embedding**. Numa carta de verdade, são centenas ou milhares de notas. E ninguém escreveu essas notas à mão: o modelo aprendeu sozinho, lendo muito texto. Os nomes "comida" e "festa" são só para a gente imaginar; na carta real, só existem os números.

{senha}**Momento três: a senha.** Cada convidado pega uma senha numerada, como na fila da padaria. Por quê? {ordem1}Porque "o cachorro mordeu o homem" {ordem2}e "o homem mordeu o cachorro" têm exatamente as mesmas palavras. Só a ordem muda, e muda tudo. {posicao}Essa senha é a **informação de posição**.

{salao}**Momento quatro: as rodadas de conversa.** Na sala, acontecem várias rodadas, e cada rodada tem duas partes. {conversa}Na primeira, os convidados conversam. "Queimou" descobre que está ao lado de "churrasco", e entende que o assunto é comida, e não um incêndio. Essa conversa é a **atenção**. {sozinho}Na segunda, cada um vai para um cantinho e pensa sozinho no que ouviu. Essa parte se chama **feed-forward**.

{bloco}Uma rodada completa, conversa mais reflexão, é um **bloco Transformer**. Um modelo grande repete isso dezenas de vezes. A cada rodada, todos entendem melhor a frase.

{palpite}**Momento cinco: o palpite.** No fim, o último convidado, que já ouviu todo mundo, anuncia as apostas para a próxima palavra. {apostas}"Carne", oitenta e dois por cento. "Linguiça", dez por cento. "Mão", sete por cento. "Geladeira", quase zero. Os números são inventados, mas a ideia é essa. Quem faz esse anúncio é a **cabeça de linguagem**.

{repete}A palavra escolhida entra na festa como nova convidada, e tudo recomeça para descobrir a palavra seguinte. É por isso que o ChatGPT vai escrevendo aos poucos na sua tela: um pedaço de cada vez.

## Por que texto comprido custa caro

{abraco}Agora pense nos cumprimentos da festa. Se cada convidado cumprimenta todos os outros, com dez convidados são uns cem cumprimentos. {abraco2}Com cem convidados, são dez mil. A festa ficou dez vezes maior, e os cumprimentos, cem vezes.

{quadrado}Na atenção é igual, porque cada token se compara com os outros. Dobrou o texto, quadruplicou o trabalho. O nome técnico disso é **custo quadrático**.

{caderno}E tem um segundo custo, a memória. Para não perguntar tudo de novo a cada palavra nova, o modelo mantém um caderninho com o que cada convidado já disse. Esse caderninho é o **KV cache**. Quanto mais convidados, mais grosso o caderno, e mais memória da placa de vídeo, a GPU, ele ocupa.

{leitura}E uma última cena, que você conhece da escola. Se a questão da prova tem um texto de uma página, você começa a responder logo. Se o texto tem quarenta páginas, demora. Com o modelo é igual: ele lê tudo antes de escrever a primeira palavra. Essa espera é o **tempo até o primeiro token**.

## E no trabalho

{banco}Um cliente pergunta ao assistente do banco: "posso usar o meu consórcio para comprar um carro usado?". A resposta está em um parágrafo do regulamento. {errado}Se o sistema manda o regulamento inteiro junto com a pergunta, é como obrigar alguém a ler quarenta páginas para responder uma linha. Fica lento e caro. {certo}Se manda só o parágrafo certo, a resposta vem rápida e barata. Buscar e mandar só o trecho certo é o trabalho do **RAG**, que você conheceu no módulo 1.

{auto}

## Como isso cai na prova

A prova fala uma linguagem mais técnica. O truque é traduzir cada frase para a festa.

**Pegadinha um.** "A atenção, sozinha, entende a ordem das palavras." Falso. Quem dá a ordem é a senha da padaria. Na prova, ela se chama **encoding posicional**, e a versão moderna mais comum é o **RoPE**.

**Pegadinha dois.** "Se o contexto dobra, o custo da atenção dobra." Falso. Ele quadruplica. Lembre dos cumprimentos.

**Pegadinha três.** "A tabela de embeddings de dentro do LLM é igual a um modelo de embeddings para busca." Falso. A primeira é a mesa de cartas na entrada da festa, uma peça interna. O segundo é um modelo à parte, feito para comparar textos, e é o assunto da aula 4.

**Um cenário.** Uma equipe mandava cinco mil tokens por pergunta e passou a mandar quarenta mil. Agora a resposta demora a começar, e a GPU fica sem memória com poucos usuários. O que fazer? Mandar menos texto, só os trechos relevantes, com RAG. O texto ficou oito vezes maior, e o caderninho de cada usuário também. Comprar uma GPU maior trata o sintoma, e não a causa.

## Para memorizar

- Festa das palavras: porta, carta, senha, rodadas de conversa e palpite.
- Em cada rodada, primeiro conversa, depois pensa sozinho: atenção e feed-forward.
- Dobrou o texto, quadruplicou o trabalho da atenção.

## Termos-chave desta aula

- **Matriz de embeddings**: a mesa com uma carta de números para cada token que o modelo conhece.
- **Encoding posicional**: a senha da padaria, que diz a ordem. O Transformer original usava um padrão fixo de ondas, o **encoding senoidal**; o RoPE é a versão moderna mais comum.
- **Bloco Transformer**: uma rodada de atenção mais feed-forward, repetida dezenas de vezes.
- **Cabeça de linguagem**: quem dá uma nota, chamada logit, para cada próxima palavra possível.
- **KV cache**: o caderninho do que já foi dito, que evita refazer contas e ocupa memória.
- **Conexão residual**: cada convidado guarda a carta original e só acrescenta anotações, para não esquecer quem é.
- **Normalização de camada**: mantém os números numa faixa parecida, como quem ajusta todas as receitas para a mesma medida, para o treino ficar estável.
- **FlashAttention**: faz a mesma conta da atenção, com o mesmo resultado, usando melhor a memória da GPU.
- **Grouped-query attention**: grupos de conversa dividem o mesmo caderninho, para gastar menos memória.
