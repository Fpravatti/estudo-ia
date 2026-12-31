---
titulo: Mostrar em vez de explicar: exemplos, papéis e modelos prontos
resumo: As etiquetas das marmitas da Dona Cida mostram por que dois bons exemplos valem mais que uma página de explicação.
---
Na aula passada, você aprendeu a escrever um pedido claro. Só que tem coisa difícil de explicar e fácil de mostrar. Hoje a aula é sobre isso.

## A história: as etiquetas das marmitas

{marmitas}A Dona Cida começou a vender marmitas, e a neta Júlia vai escrever as etiquetas. A avó tenta explicar: "tem que ser curtinha, simpática, com o prato, sem exagero, mas com um charme".

{perdida}A Júlia fica perdida. Quanto é curtinho? O que é um charme?

{duas}Aí a avó pega duas etiquetas prontas e mostra. "Frango com quiabo, igual ao da roça". "Feijoada de sábado, para comer sem pressa". {entendeu}Na hora, a Júlia escreve a terceira: "Lasanha de domingo, com queijo até a borda". Perfeita.

{mostrar}Ninguém explicou a regra. Ela pegou o jeito pelos exemplos.

## O nome disso: few-shot

{zero}Com um modelo é igual. Se você só pede, sem mostrar nada, é **zero-shot**: zero exemplos. {um}Com um exemplo, é **one-shot**. {few}Com alguns, é **few-shot**.

{contexto}E lembre do módulo 1: o modelo não foi treinado de novo. Nenhum número dele mudou. Ele pegou o jeito só naquela conversa. É o **aprendizado em contexto**. Na próxima chamada, você precisa mostrar os exemplos outra vez.

{quando}Quando usar? Comece sempre sem exemplos, que é mais barato. Se o modelo erra o formato, o tom, ou a sua forma de classificar, mostre exemplos. {custo}Mas cada exemplo ocupa espaço e custa tokens em toda chamada. Por isso, costuma-se usar poucos, uns três a cinco, e bem escolhidos.

## Escolher bem os exemplos

{vicio}Agora imagine que a avó só tivesse mostrado etiquetas de frango. A Júlia ia achar que toda etiqueta tem frango. O modelo faz igual: ele copia até o que você não queria.

{regra1}Então, três cuidados. Primeiro: exemplos **variados**, incluindo os casos difíceis. {regra2}Segundo: **equilibrados**. Se quatro exemplos são reclamação e um é elogio, ele tende a ver reclamação em tudo. {regra3}Terceiro: todos no **mesmo formato**, exatamente o que você quer receber.

{ordem}E a ordem também pesa: o modelo costuma se influenciar mais pelo último exemplo. Vale embaralhar e testar.

## Dar um papel: persona

{medico}Pergunte sobre dor nas costas para um médico, para um personal trainer e para a sua tia. A pergunta é a mesma, mas vêm três respostas, cada uma com um olhar.

{persona}Com o modelo, você escolhe quem responde. "Aja como um professor de crianças." "Aja como um gerente de banco paciente." É a **persona**, ou papel. Ela muda o tom, o vocabulário e o que ele considera importante.

{limite}Só que dizer "você é médico" não dá diploma a ninguém. A persona muda o jeito de falar. Ela não acrescenta conhecimento, e não impede o modelo de errar.

{publico}E dá para fazer o contrário, e dizer para quem é: "explique para uma pessoa idosa que nunca usou aplicativo". Muitas vezes, dizer o público ajuda mais do que dizer o papel.

## O formulário em branco: template

{template}Na cozinha, a avó imprimiu um modelo de etiqueta com espaços: prato, preço e validade. Quem preenche não precisa inventar a estrutura. {template2}No prompt, é o **template**: você entrega o esqueleto da resposta, com os espaços, e o modelo só preenche. {variavel}E no aplicativo acontece o inverso também: o próprio prompt vira um molde, com um espaço onde entra a pergunta de cada cliente.

## E no trabalho

{banco}O banco quer separar mensagens em três filas: cobrança, cartão e consórcio. Só com o pedido, o modelo inventa filas novas, como "financeiro". {banco2}A equipe coloca cinco exemplos, com pelo menos um de cada fila e um caso confuso. E escreve: "responda só com uma destas três palavras". Os erros despencam, sem treinar nada.

{auto}

| Situação | O que fazer primeiro |
|---|---|
| Tarefa comum, como traduzir um recado | Zero-shot |
| Formato ou tom muito específico | Few-shot, com poucos exemplos bons |
| Precisa de outro jeito de falar | Persona e público |
| A resposta deve ter sempre a mesma estrutura | Template |
| Milhares de exemplos e o erro continua | Pensar em fine-tuning |

## Como isso cai na prova

**Pegadinha um.** "No few-shot, o modelo atualiza seus parâmetros com os exemplos." Falso. Nada muda dentro dele. Mudar parâmetros é fine-tuning.

**Pegadinha dois.** "Quanto mais exemplos no prompt, melhor." Falso. Mais exemplos custam mais em toda chamada, e exemplos repetidos ou desequilibrados até atrapalham.

**Pegadinha três.** "Uma persona de especialista garante respostas corretas." Falso. Ela muda o estilo e o foco. Para fatos, dê a fonte, como no RAG.

**Um cenário.** Um classificador feito com prompt acerta as reclamações, mas chama quase todo elogio de reclamação. No prompt há oito exemplos, e sete são reclamações. O que fazer? Equilibrar os exemplos e variar a ordem. O problema está na amostra, e não no modelo.

## Para memorizar

- Zero-shot é só pedir. Few-shot é mostrar etiquetas prontas.
- Exemplo bom é variado, equilibrado e no formato que você quer receber.
- Persona muda a voz, e não o diploma.

## Termos-chave desta aula

- **Zero-shot**: pedir sem dar exemplos.
- **Few-shot**: dar alguns exemplos no próprio prompt.
- **Aprendizado em contexto**: pegar o padrão naquela chamada, sem mudar parâmetros.
- **Persona**: o papel que o modelo assume ao responder.
- **Template**: o molde da resposta ou do prompt, com espaços para preencher.
