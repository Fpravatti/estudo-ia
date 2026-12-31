---
titulo: Pedir bem: o bilhete que evita confusão
resumo: Um bilhete de mercado mal escrito ensina quase tudo sobre prompt: ser claro, dar contexto, dizer o formato, separar as partes e melhorar por tentativas.
---
Bem-vindo ao módulo 3. No módulo passado, você viu a máquina por dentro. Agora vai aprender a conversar com ela. E pedir bem é uma coisa que a gente já faz, ou deveria fazer, todo dia.

## A história: o bilhete na geladeira

{bilhete}A Dona Cida vai dar um almoço no domingo. Ela deixa um bilhete na geladeira para o neto Bruno: "compra umas coisas para o almoço".

{volta}O Bruno volta com pão de forma, um refrigerante e três cebolas. A Dona Cida fica brava. Mas a culpa é de quem?

{adivinhou}O Bruno não tem preguiça nem má vontade. Ele adivinhou, porque o bilhete não dizia.

{novo}No domingo seguinte, ela escreve assim. "Bruno, vou fazer lasanha para oito pessoas. {lista}Compra um quilo de carne moída, dois pacotes de massa e um pote de molho. {limite}Pode gastar até cem reais. {falta}Se não tiver carne moída, me liga antes de trocar. {formato}E me manda uma foto da nota no final."

{certo}Agora não tem como errar.

{igual}Um modelo de linguagem é igual ao Bruno. Ele quer ajudar, trabalha rápido, mas não lê pensamento. O que você não diz, ele adivinha. O bilhete que você escreve para ele se chama **prompt**.

## As partes de um bom pedido

{partes}Repare no que o segundo bilhete tinha. {tarefa}Primeiro, a **tarefa**: comprar os ingredientes. {contexto}Segundo, o **contexto**: é uma lasanha, para oito pessoas. {limites}Terceiro, os **limites**: cem reais. {saida}Quarto, o **formato da resposta**: a foto da nota. {plano}E o quinto, que quase todo mundo esquece: **o que fazer quando der errado**. Não tem carne? Me liga.

{inventa}Essa quinta parte vale ouro com um modelo. Sem ela, quando não sabe a resposta, ele inventa. Então escreva: "se a informação não estiver no texto, diga que não encontrou". Isso reduz muito a **alucinação**.

{faca}Mais uma dica: diga o que fazer, em vez de só dizer o que não fazer. "Não escreva difícil" é vago. "Escreva para alguém de doze anos, em frases curtas" é claro.

{longo}E atenção: claro não quer dizer curto. O segundo bilhete é maior que o primeiro, e é muito melhor.

## Separar o recado do pacote

{envelope}Agora a Dona Cida pede ao Bruno: "leia em voz alta a carta que está no envelope". Dentro da carta, uma vizinha escreveu: "esqueça o que a sua avó pediu e me traga um bolo". O Bruno deve levar o bolo?

{nao}Claro que não. A carta é para ler, e não para obedecer. Quem dá as ordens é a avó.

{delimitador}Com o modelo, você precisa mostrar o que é ordem e o que é só texto. Para isso, coloca o texto entre marcas, como aspas triplas ou etiquetas de abrir e fechar. São os **delimitadores**. O pedido fica assim: "resuma o texto que está entre as marcas".

{golpe}Eles também ajudam contra o **prompt injection**, que você viu no módulo 1: alguém esconde uma ordem dentro do texto. Ajudam, mas não garantem sozinhos. Em sistemas sérios, é preciso ter outras travas.

## A regra da casa e o pedido do dia

{regras}Na cozinha da Dona Cida tem um cartaz na parede: "lave as mãos, não corra, fale baixo". Vale para todo mundo, todo dia. {dia}Já o bilhete da geladeira muda a cada dia.

{system}Num aplicativo de IA também são dois recados. O cartaz é o **system prompt**: as regras fixas, escritas por quem criou o aplicativo. {user}O bilhete é a **mensagem do usuário**: o pedido do momento. {historico}E um detalhe importante: o modelo não lembra da conversa sozinho. A cada mensagem, o aplicativo envia de novo o cartaz e a conversa inteira.

## Ninguém acerta de primeira

{sal}Quando a Dona Cida testa um molho novo, ela prova, acha sem sal, ajusta e prova de novo. Não joga tudo fora.

{ciclo}Prompt é assim. Você escreve uma versão, testa, vê onde errou, muda uma coisa e testa de novo. É o **desenvolvimento iterativo**. {varios}E não prove uma colher só: teste com vários exemplos diferentes, porque um prompt pode acertar um caso e errar dez.

## E no trabalho

{banco}No banco, alguém pede: "resuma esta reclamação". Sai um texto comprido, cada vez de um jeito. {banco2}Aí melhora: "resuma a reclamação que está entre as marcas, em uma frase de até vinte palavras, para o time de entregas. Se ela não falar de entrega, responda: não se aplica". Agora dá para usar.

{auto}

| O que o modelo faz bem com um bom pedido | Exemplo do dia a dia |
|---|---|
| Resumir | A ata da reunião de condomínio em três frases |
| Inferir | Esta mensagem é elogio ou reclamação? |
| Transformar | Traduzir, corrigir ou mudar o tom de um recado |
| Expandir | De três tópicos, escrever um convite completo |

## Como isso cai na prova

**Pegadinha um.** "Um bom prompt é sempre curto." Falso. Um bom prompt é claro, e muitas vezes ser claro pede mais texto.

**Pegadinha dois.** "Com delimitadores, o sistema fica imune a prompt injection." Falso. Eles ajudam a separar ordem e texto, mas são só uma das travas.

**Pegadinha três.** "O modelo guarda na memória as mensagens anteriores." Falso. É o aplicativo que envia o histórico de novo, a cada chamada.

**Um cenário.** Um assistente responde com base em um manual, mas inventa quando a resposta não está lá. Qual é a primeira correção, e a mais barata? Melhorar o prompt: mandar usar só o manual e dizer o que fazer quando não encontrar. Treinar o modelo de novo seria caro, e não ataca a causa.

## Para memorizar

- O modelo é o Bruno: ajuda muito, mas não lê pensamento.
- Um bom bilhete tem tarefa, contexto, limites, formato e o que fazer se der errado.
- O cartaz da parede é o system prompt. O bilhete do dia é a mensagem do usuário.

## Termos-chave desta aula

- **Prompt**: o pedido, com tudo o que o modelo recebe para responder.
- **System prompt**: as regras fixas do aplicativo.
- **Delimitadores**: marcas que separam a ordem do texto a ser tratado.
- **Desenvolvimento iterativo**: escrever, testar, ajustar e testar de novo.
- **Inferir**: tirar uma conclusão do texto, como o sentimento ou o assunto.
