---
titulo: Fazer o modelo pensar: passo a passo, votação e tentativas
resumo: A mudança da Júlia mostra três jeitos de melhorar o raciocínio: mostrar as contas, pedir várias opiniões e testar caminhos antes de carregar o sofá.
---
Você já viu que modelos de raciocínio usam papel. Mas a maioria dos aplicativos usa modelos comuns, mais rápidos e baratos. Hoje você vai aprender a colocar um papel na mão deles, só com o jeito de pedir.

## A história: a mudança da Júlia

{mudanca}A Júlia vai se mudar. Ela pergunta ao tio Marcos: "quantas viagens de carro eu preciso para levar trinta caixas?". {chute}Ele responde na hora: "umas quatro". Chutou.

{papel}Aí ela pede: "tio, me explica a conta". Ele pega um papel. {passo1}No porta-malas cabem quatro caixas. {passo2}No banco de trás, mais duas. São seis por viagem. {passo3}Trinta dividido por seis, dá cinco. "Opa, são cinco viagens."

{mesmo}O tio é o mesmo, com o mesmo carro. Ele só acertou porque foi obrigado a mostrar a conta.

## Mostrar a conta: chain of thought

{cot}Com um modelo comum é igual. Se ele precisa dar a resposta de uma vez, chuta. Se escreve os passos antes, acerta mais. É a **chain of thought**, a cadeia de pensamento.

{porque}E por que funciona? Lembre da festa das palavras: o modelo escreve uma palavra de cada vez, olhando tudo o que já foi escrito. Quando os passos estão no papel, a resposta final pode se apoiar neles.

{jeito1}Existem dois jeitos de pedir. O simples é escrever "pense passo a passo antes de responder". É o **zero-shot chain of thought**. {jeito2}O outro é mostrar um exemplo com a conta feita, e depois a sua pergunta. É a versão few-shot, e costuma ser mais firme.

{ordem}Cuidado com a ordem. Peça primeiro os passos, e só depois a resposta. Se ele responde antes e explica depois, a explicação só enfeita o chute.

{ressalva}E dois avisos. Um: num modelo de raciocínio, não peça isso, porque ele já pensa sozinho. Dois: o passo a passo que ele mostra nem sempre é o motivo real da resposta. Use como apoio, e não como prova.

## Perguntar para várias pessoas: self-consistency

{caminhao}A Júlia agora quer saber se o caminhão pequeno dá conta de tudo. Se perguntar para uma pessoa só, pode dar azar. {cinco}Então pergunta para cinco, cada uma faz a sua conta, sem ver a dos outros. {votos}Três dizem que cabe, uma diz que não, e uma fica em dúvida. Ela vai com a maioria.

{self}Com o modelo, você faz a mesma pergunta várias vezes, com um pouco de **temperatura** para os caminhos saírem diferentes, e fica com a resposta mais votada. É a **self-consistency**, ou autoconsistência. {preco}O preço é óbvio: cinco perguntas custam cinco vezes mais.

## Testar antes de carregar: tree of thoughts

{sofa}Agora o sofá. Ele passa pela porta da sala, pela janela ou pela varanda? {galhos}A Júlia pensa em cada caminho até onde dá. Pela porta: passa no batente, mas trava no corredor. Volta. Pela janela: não tem como descer. Volta. {achou}Pela varanda: passa, vira, desce pela escada larga. Achou.

{tot}Isso é a **tree of thoughts**, a árvore de pensamentos. O modelo propõe vários próximos passos, dá uma nota para cada um, segue os melhores e volta quando dá errado. {totuso}Serve para problemas de planejamento, em que o primeiro caminho pode ser um beco sem saída. É o jeito mais caro dos três, porque exige muitas chamadas.

## Conta é com a calculadora: PAL

{pal}E se a conta for grande, com juros e centavos? Nem o tio com papel é confiável. Você quer uma calculadora. Lembre do **PAL**, do módulo 1: o modelo escreve um pequeno programa, e o computador faz a conta. O raciocínio é do modelo, e o cálculo é da máquina.

## E no trabalho

{banco}No banco, o assistente precisa dizer se um cliente pode dar um lance. Respondendo de uma vez, ele erra. {banco2}A equipe pede: primeiro liste as regras que se aplicam, depois confira cada uma, e só no fim diga sim ou não. E mostra ao cliente só a parte final. Os passos ficam guardados, para a equipe revisar.

{auto}

| Problema | Técnica |
|---|---|
| Erra tarefas com duas ou três etapas | Chain of thought |
| Cada vez dá uma resposta diferente, e o erro custa caro | Self-consistency |
| Planejamento com muitos caminhos possíveis | Tree of thoughts |
| Conta exata | PAL, ou uma ferramenta de cálculo |
| Tarefa simples, como dizer se é elogio | Nenhuma: responder direto |

## Como isso cai na prova

**Pegadinha um.** "Sempre peça para pensar passo a passo." Falso. Em tarefa simples, só gasta tokens. Em modelo de raciocínio, é repetir o que ele já faz.

**Pegadinha dois.** "Na self-consistency, vários modelos diferentes conversam entre si." Falso. É a mesma pergunta, várias vezes, e uma votação no final.

**Pegadinha três.** "Self-consistency funciona melhor com temperatura zero." Falso. Com zero, as respostas saem quase iguais, e não há o que votar.

**Um cenário.** Um modelo comum erra problemas de matemática de várias etapas, e a equipe não quer trocar de modelo nem treinar. Qual é o primeiro passo, e o mais barato? Chain of thought. Se ainda variar muito, somar self-consistency. E se o erro for na conta em si, usar uma calculadora.

## Para memorizar

- Chain of thought é mostrar a conta no papel.
- Self-consistency é perguntar para cinco e ficar com a maioria.
- Tree of thoughts é testar os caminhos do sofá, e voltar quando trava.

## Termos-chave desta aula

- **Chain of thought**: escrever os passos antes da resposta.
- **Self-consistency**: gerar várias respostas e escolher a mais votada.
- **Tree of thoughts**: explorar vários caminhos, avaliar e voltar atrás.
- **PAL**: o modelo escreve o programa, e o computador calcula.
