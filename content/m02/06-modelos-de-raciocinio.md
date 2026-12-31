---
titulo: Modelos de raciocínio
resumo: Dividir a conta do churrasco de cabeça ou no papel. Modelos que fazem rascunho antes de responder, e quando vale pagar por isso.
---
Você já deve ter visto o ChatGPT mostrar a palavra "pensando" por alguns segundos antes de responder. Hoje você vai entender o que ele faz nesse tempo, quando isso ajuda, e quando é só dinheiro jogado fora.

## A história: a conta do churrasco

{dois}Quanto é dois mais dois? Quatro. Você respondeu de cabeça, na hora.

{conta}Agora outra. Seis amigos fizeram um churrasco, e a conta deu trezentos reais. Duzentos e quarenta de comida e sessenta de cerveja. A Ana não bebe. Quanto cada um paga?

{papel}Você não responde de cabeça. Pega um papel. {passo1}Comida: duzentos e quarenta dividido por seis, dá quarenta para cada um. {passo2}Cerveja: sessenta dividido por cinco, porque a Ana não bebe, dá doze. {passo3}Então a Ana paga quarenta, e os outros pagam cinquenta e dois. {confere}E ainda confere: cinco vezes cinquenta e dois, mais quarenta, dá trezentos. Certo.

{comum}Um modelo comum responde tudo de cabeça, até a conta do churrasco. Por isso erra. {raciocinio}Um **modelo de raciocínio** pega o papel. Ele escreve um rascunho longo, testa caminhos, percebe erros, volta atrás, e só então responde.

{exemplos}Exemplos são a série o, da OpenAI, como o o1, e o **DeepSeek R1**. {compute}Gastar mais trabalho na hora de responder tem nome: **test-time compute**.

## Como um modelo aprende a raciocinar

São quatro caminhos, e dá para combinar.

{votacao}**Um: pensar mais na hora.** Faça a mesma pergunta para cinco pessoas e fique com a resposta que mais apareceu. O modelo pode fazer isso sozinho: gera várias respostas e escolhe a mais votada. Ou simplesmente escreve um rascunho mais longo.

{gabarito}**Dois: treinar com gabarito.** Lembra do livro de matemática com as respostas no final? O aluno tenta, confere, e tenta de novo, sem precisar de professor. O modelo treina assim, por **aprendizado por reforço**. Acertou a conta, ganha ponto. O código funcionou, ganha ponto. São as **recompensas verificáveis**.

{turma}Num método chamado **GRPO**, o modelo faz várias tentativas da mesma questão, como uma turma inteira fazendo a mesma prova. As que ficaram acima da média da turma são reforçadas. {r1zero}Foi assim que nasceu o DeepSeek R1 Zero. E ninguém mandou ele pensar mais: ele descobriu sozinho que rascunho comprido dá mais ponto.

{exemplo}**Três: gabarito mais bons exemplos.** Além de treinar sozinho, o aluno vê exercícios bem resolvidos. Foi a receita do DeepSeek R1 final, que explica melhor o que pensa.

{caderno}**Quatro: herdar o caderno do irmão mais velho.** O irmão mais velho, um modelo grande, resolve milhares de exercícios passo a passo. O mais novo, um modelo pequeno, estuda por esse caderno. É a **destilação**, e dela saem modelos pequenos, baratos e bons de raciocínio.

## Como falar com um modelo que já pensa

{chef}Imagine pedir um prato a uma cozinheira experiente. Você não diz "primeiro pegue a faca, depois segure a cebola". Isso só atrapalha. Você diz o que quer: "um almoço para seis, sem glúten, pronto ao meio-dia".

Com um modelo de raciocínio é igual.

{dica1}Primeiro: seja simples e direto. Diga o objetivo, os limites e o formato da resposta. {dica2}Segundo: não escreva "pense passo a passo". Ele já faz isso. {dica3}Terceiro: separe bem as partes do pedido, com títulos ou marcações. São os **delimitadores**. {dica4}E quarto: mande só o material necessário. Papel demais na mesa também confunde.

## O taxímetro

{taxi}Agora, o preço. Imagine um táxi em que o taxímetro roda enquanto o motorista pensa no caminho. Você paga por esse tempo, mesmo sem sair do lugar.

{tokens}No modelo de raciocínio, o rascunho também é cobrado. Esses **tokens de raciocínio** custam como **tokens de saída**, que são os mais caros. Eles ocupam espaço na janela de contexto, e muitas vezes você nem os vê. E a resposta demora mais: de segundos a minutos.

{quando}Então a regra é: só chame quem usa papel quando a conta precisa de papel.

{auto}

| Tarefa | Quem chamar |
|---|---|
| Dizer se uma mensagem é elogio ou reclamação | Modelo comum, pequeno |
| Copiar nome e data de um contrato | Modelo comum |
| Dividir uma conta com várias regras | Modelo de raciocínio |
| Planejar uma viagem com orçamento e datas apertadas | Modelo de raciocínio |

## E no trabalho

{banco}No banco, "qual é o horário da agência?" vai para o modelo comum, rápido e barato. {banco2}"Quanto fica o meu saldo, com o reajuste, a taxa e o lance que eu dei?" vai para o modelo de raciocínio. Melhor ainda se ele puder usar uma calculadora. {chefe}Muitas empresas fazem assim: o modelo de raciocínio é o mestre de obras, que planeja, e modelos menores são os ajudantes, que executam.

{auto2}

## Como isso cai na prova

**Pegadinha um.** Usar modelo de raciocínio para tudo. Em tarefa simples, só aumenta o custo e a demora.

**Pegadinha dois.** Escrever "pense passo a passo" para um modelo de raciocínio. Não ajuda, e pode atrapalhar.

**Pegadinha três.** Esquecer do rascunho. Ele é cobrado e ocupa a janela de contexto, mesmo sem aparecer.

**Um cenário.** Uma equipe trocou o modelo que separa mensagens por assunto por um modelo de raciocínio. O custo disparou, a resposta ficou lenta, e a qualidade não mudou. O que fazer? Voltar ao modelo comum. Separar mensagens é conta de cabeça. Deixe o raciocínio para tarefas com várias etapas.

## Para memorizar

- Modelo comum responde de cabeça. Modelo de raciocínio usa papel.
- Com quem já sabe pensar, diga o que quer, e não como fazer.
- O taxímetro roda no rascunho: custa como saída, ocupa contexto e demora.

## Termos-chave desta aula

- **Modelo de raciocínio**: faz um rascunho antes da resposta final.
- **Test-time compute**: gastar mais trabalho na hora de responder. Também aparece como inference-time scaling.
- **Recompensa verificável**: ponto dado por gabarito, sem precisar de uma pessoa avaliando.
- **GRPO**: compara várias tentativas da mesma questão e reforça as que ficam acima da média.
- **Destilação de raciocínio**: o modelo pequeno estuda pelo caderno do grande.
- **Tokens de raciocínio**: o rascunho, cobrado como saída, mesmo quando não aparece.
