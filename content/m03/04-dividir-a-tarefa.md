---
titulo: Dividir a tarefa: a cozinha em linha e o vazamento
resumo: Cada pessoa da cozinha faz uma etapa. E o encanador olha, mexe, olha de novo. Assim funcionam o prompt chaining, o ReAct e o Reflexion.
---
Pedir tudo de uma vez cansa qualquer pessoa. Cansa um modelo também. Hoje a ideia é dividir: em etapas fixas, ou em passos que se decidem no caminho.

## A história: a cozinha das marmitas

{sozinha}As marmitas da Dona Cida fizeram sucesso, e chegou um pedido de cinquenta. No começo, a Júlia faz tudo sozinha, uma por uma: pica, cozinha, monta e etiqueta. {erros}Na décima, esquece o sal. Na vigésima, troca a etiqueta.

{linha}A avó organiza uma linha. O Bruno pica. A Dona Cida cozinha. A Júlia monta. O Seu Zé etiqueta. {confere}E entre uma etapa e outra, alguém confere: "este arroz está bom? Então passa".

{descobre}Agora, quando sai alguma coisa errada, dá para saber em qual mesa foi.

## Etapas em fila: prompt chaining

{chaining}Com um modelo é igual. Em vez de um pedido gigante, você faz vários pequenos, e a resposta de um vira a entrada do próximo. É o **prompt chaining**, o encadeamento de prompts.

{exemplo}Por exemplo: primeiro, tire do documento as frases que falam de multa. {exemplo2}Depois, com essas frases, responda à pergunta do cliente. {exemplo3}Por último, deixe a resposta simples e educada. {portao}E entre as etapas entra a conferência, feita por um programa comum: se nenhuma frase foi encontrada, a fila para ali.

{vantagem}Fica mais fácil achar o erro, cada etapa pode usar um modelo diferente, e as mais simples podem usar um modelo barato. {desvantagem}O preço é a espera: são várias chamadas, uma depois da outra. {paralelo}Se duas etapas não dependem uma da outra, dá para fazer ao mesmo tempo, como cozinhar o arroz enquanto a carne assa.

## Lembrar antes de responder

{lembrar}Antes de a Júlia responder se uma marmita dura três dias na geladeira, a avó diz: "primeiro, me fala tudo o que você sabe sobre guardar comida". Ela lembra, e aí responde melhor. {conhecimento}No modelo, isso se chama **generate knowledge**: ele escreve primeiro os fatos que conhece, e depois usa esses fatos na resposta. Mas atenção: o que ele não sabe, ele não lembra. Para informação nova ou da empresa, use o **RAG**, que busca no documento.

## Quando não dá para planejar: o vazamento

{vazamento}Agora apareceu água no chão da cozinha. A Dona Cida chama o encanador. Ele não tem como trazer um plano pronto. {pensa}Ele pensa: "pode ser a pia". {age}Ele age: abre a torneira. {observa}Ele observa: está seco embaixo. {denovo}Então pensa de novo: "deve ser o cano da parede". E segue assim, até achar.

{react}É o **ReAct**, que você viu no módulo 1: pensamento, ação e observação, em círculo. A ação é usar uma ferramenta, como uma busca ou uma consulta no sistema. {diferenca}Guarde a diferença. Na cozinha em linha, as etapas foram decididas antes, por você. Com o encanador, quem decide o próximo passo é ele, olhando o resultado do anterior.

{parada}E todo encanador precisa de um limite: "se passar de duas horas, me avisa". Num sistema com ReAct, sempre defina um número máximo de voltas. Senão, ele pode ficar girando e gastando.

## Aprender com o próprio erro: Reflexion

{caderninho}O encanador errou o cano na primeira visita. Antes de voltar, anota no caderninho: "nesta casa, o registro fica atrás do armário". Na segunda visita, acerta. {reflexion}É o **Reflexion**: o modelo tenta, recebe uma avaliação, escreve o que deu errado, e tenta outra vez lendo a anotação. {semtreino}Repare que ninguém treinou nada. A lição fica escrita no contexto, e não dentro do modelo.

## E no trabalho

{banco}No banco, um único prompt lia o contrato, calculava, respondia e traduzia, e errava sem ninguém saber onde. {banco2}Dividiram em quatro etapas, com conferência entre elas. Descobriram que o erro era sempre na primeira, e corrigiram só aquela.

{auto}

| Situação | O que usar |
|---|---|
| As etapas são conhecidas e sempre iguais | Prompt chaining |
| O próximo passo depende do que for encontrado | ReAct |
| Dá para testar o resultado e tentar de novo | Reflexion |
| Pergunta de conhecimento geral, com resposta rasa | Generate knowledge |
| Informação da empresa ou que muda | RAG |

## Como isso cai na prova

**Pegadinha um.** "Prompt chaining sempre deixa a resposta mais rápida." Falso. Ele melhora o controle e a qualidade, mas soma o tempo das etapas.

**Pegadinha dois.** "No ReAct, o desenvolvedor define a sequência exata dos passos." Falso. Isso é a linha da cozinha. No ReAct, o modelo decide no caminho.

**Pegadinha três.** "O Reflexion ajusta os parâmetros do modelo a cada erro." Falso. Ele só escreve uma anotação e lê de novo.

**Um cenário.** Uma empresa processa notas fiscais, sempre nas mesmas quatro etapas, e precisa explicar qualquer erro a uma auditoria. Prompt chaining ou um agente com ReAct? Prompt chaining. As etapas são conhecidas, e a fila é mais previsível, mais barata e mais fácil de auditar.

## Para memorizar

- Prompt chaining é a cozinha em linha, com conferência entre as mesas.
- ReAct é o encanador: pensa, age, observa.
- Reflexion é o caderninho do erro.

## Termos-chave desta aula

- **Prompt chaining**: a resposta de um pedido vira a entrada do próximo.
- **Generate knowledge**: listar o que sabe antes de responder.
- **ReAct**: pensar, agir com uma ferramenta e observar, em círculo.
- **Reflexion**: anotar o erro em palavras e tentar de novo.
- **ART**: o modelo escolhe sozinho, de uma coleção de exemplos, quais passos e ferramentas usar.
