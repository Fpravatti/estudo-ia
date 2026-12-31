---
titulo: Feed-forward, Mixture of Experts e o tamanho real de um modelo
resumo: Um prédio com oito moradores que sabem fazer de tudo, e um porteiro que sabe quem chamar. É assim que funcionam muitos modelos gigantes.
---
Na festa das palavras, cada rodada tinha duas partes: conversar e pensar sozinho. Você já entendeu a conversa. Hoje é a vez do pensar sozinho, e de um truque que deixa modelos enormes rodarem depressa.

## Pensar sozinho: a feed-forward

{reuniao}Pense numa reunião de condomínio. Durante a reunião, todo mundo fala e escuta. {travesseiro}Mas é depois, em casa, com a cabeça no travesseiro, que você junta tudo o que ouviu com o que já sabia da vida, e chega a uma conclusão.

{ffn}No modelo, a atenção é a reunião, e a **feed-forward** é o travesseiro. Cada palavra processa sozinha o que ouviu, usando o que o modelo aprendeu no treino. Pesquisas indicam que boa parte do conhecimento do modelo, como "Paris é a capital da França", fica guardada aí.

{bancada}E como ela pensa? Imagine cozinhar. Primeiro, você espalha todos os ingredientes na bancada, para ter espaço. Depois prepara. E no fim guarda tudo numa marmita só. {expande}A feed-forward faz isso com os números: **expande**, geralmente para umas quatro vezes o tamanho, transforma, e **comprime** de volta. {maior}Por precisar dessa bancada enorme, ela ocupa a maior parte dos parâmetros de um modelo comum. Parâmetros, você lembra, são os números que o modelo aprendeu.

## O problema: chamar todo mundo para tudo

{vazou}Agora imagine que a pia da sua cozinha entupiu. E, no seu prédio, a regra é: para qualquer problema, vêm todos os moradores. {todos}O encanador, a enfermeira, o contador, a costureira, o professor. O problema se resolve, mas que desperdício.

{denso}Um modelo comum funciona assim. Para cada pedacinho de texto, ele usa todos os seus parâmetros. Esse tipo de modelo se chama **denso**. Quanto maior ele é, mais sabe, só que fica mais lento e mais caro a cada palavra.

## A história: o porteiro que sabe quem chamar

{ze}No prédio da Dona Cida é diferente. Lá moram oito pessoas, cada uma boa em alguma coisa. E na portaria fica o Seu Zé, que conhece todo mundo. {chama}Você chega com o problema, ele pensa um segundo e diz: "para isso, chame o encanador do 12 e a pedreira do 31". Só dois trabalham. Os outros seis continuam descansando.

{moe}Esse prédio é um modelo **Mixture of Experts**, ou **MoE**, que quer dizer mistura de especialistas. Os moradores são os **especialistas**. O Seu Zé é o **roteador**. Para cada token, o roteador escolhe poucos especialistas, muitas vezes dois, e junta as respostas deles.

{ressalva}Uma ressalva para você não levar a história ao pé da letra. No modelo, ninguém define que este especialista é de encanamento e aquele é de medicina. Eles se especializam sozinhos durante o treino, e às vezes em coisas estranhas, como pontuação.

## O detalhe que mais cai: trabalho não é aluguel

{aluguel}Preste atenção nesta parte. Só dois moradores trabalham em cada problema. Mas os oito precisam morar no prédio, porque o próximo problema pode ser de qualquer um. Então o prédio precisa ter oito apartamentos, e não dois.

{trabalho}Hora de trabalho: paga dois. Aluguel: paga oito.

{memoria}No modelo é igual. A hora de trabalho é a **computação**, e ela depende só dos **parâmetros ativos**, os que foram chamados. O aluguel é a **memória** da GPU, e ela depende dos **parâmetros totais**, porque todos os especialistas precisam estar carregados.

{mixtral}Um exemplo famoso é o **Mixtral 8x7B**. No total, são cerca de 47 bilhões de parâmetros. Mas cada token usa só uns 13 bilhões. Ele tem a velocidade de um modelo de 13, precisa da memória de um de 47, e costuma ter qualidade bem melhor que a de um modelo comum de 13.

{fila}E tem um risco. Se o Seu Zé mandar todo mundo para o encanador, forma fila na porta dele, e os outros ficam parados. Por isso, no treino, o modelo é incentivado a dividir bem as tarefas. É o **balanceamento de carga**.

## E no trabalho

{banco}O banco quer rodar um modelo nos próprios computadores. Está em dúvida entre um modelo denso de 13 bilhões e um MoE com 47 bilhões no total e 13 ativos. {banco2}Os dois respondem com velocidade parecida. O MoE tende a responder melhor. Mas só cabe se houver memória de sobra. Se a GPU é pequena, fica o denso.

{auto}

| Pergunta | Modelo denso | Modelo MoE |
|---|---|---|
| Quem trabalha em cada token? | Todo mundo | Só os escolhidos pelo roteador |
| O que define a velocidade? | O tamanho total | Os parâmetros ativos |
| O que define a memória? | O tamanho total | O tamanho total também |

## Como isso cai na prova

**Pegadinha um.** "Um MoE de 47 bilhões só precisa de memória para 13, porque só usa 13 por vez." Falso. O aluguel é de todos: 47.

**Pegadinha dois.** "Todos os especialistas processam todos os tokens." Falso. O roteador escolhe só alguns.

**Pegadinha três.** "A maior parte dos parâmetros está na atenção." Falso. Num modelo denso, está na feed-forward, a bancada da cozinha.

**Um cenário.** Uma equipe quer mais qualidade, sem deixar as respostas mais lentas, e tem bastante memória de GPU sobrando. O que escolher? Um MoE. Ele aumenta o número de moradores do prédio, mas continua chamando só dois por vez. Um modelo denso muito maior deixaria tudo mais lento.

## Para memorizar

- Atenção é a reunião. Feed-forward é pensar no travesseiro.
- MoE é o prédio com porteiro: oito moram, dois trabalham.
- MoE economiza trabalho, e não aluguel. Economiza computação, e não memória.

## Termos-chave desta aula

- **Feed-forward**: a parte em que cada token pensa sozinho; expande, transforma e comprime.
- **Função de ativação**: a transformação feita no meio, que permite aprender coisas mais complicadas que uma linha reta.
- **Modelo denso**: todos os parâmetros trabalham em todos os tokens.
- **Mixture of Experts**: vários especialistas, e só alguns trabalham em cada token.
- **Roteador**: o porteiro que escolhe os especialistas.
- **Parâmetros ativos**: os que realmente trabalham em cada token.
- **Balanceamento de carga**: não deixar todo o trabalho com os mesmos especialistas.
