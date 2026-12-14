---
titulo: Modelos de raciocínio
resumo: O que muda nos modelos que pensam antes de responder, como são treinados, como escrever prompts para eles e quando valem o custo.
---
Nesta aula, sobre os temas dos cursos "Understanding Reasoning LLMs" e "Reasoning with o1", vamos entender os **modelos de raciocínio**: modelos que, antes de responder, geram uma longa cadeia de pensamento. Exemplos são a série o da OpenAI, como o o1, o DeepSeek R1 e os modos de pensamento estendido de outros fornecedores. Eles mudam a forma de escrever prompts e a conta de custo.

## O problema

Modelos comuns respondem "de bate-pronto". Em perguntas simples, ótimo. Mas em problemas com várias etapas, como cruzar regras, fazer contas encadeadas ou planejar, eles erram com frequência. A técnica de pedir "pense passo a passo", a cadeia de pensamento do módulo 3, ajuda, mas tem limite.

## A analogia: responder de cabeça ou pegar papel e caneta

Pense em duas formas de responder uma pergunta. Se alguém pergunta "quanto é dois mais dois", você responde **de cabeça**, na hora. Se pergunta "quanto rende este consórcio com estas três regras de reajuste", você **pega papel e caneta**, faz rascunho, confere, e só depois responde.

Um modelo comum responde sempre de cabeça. Um modelo de raciocínio **pega o papel**: gera um rascunho interno longo, testa caminhos, percebe erros, volta atrás, e só então dá a resposta final. Gastar mais tempo pensando na hora de responder tem um nome técnico: **computação no momento da inferência**, em inglês **test-time compute** ou **inference-time scaling**.

## Como esses modelos são construídos

Existem quatro caminhos principais, e eles se combinam.

**Um: escalar a inferência.** Fazer o modelo pensar mais na hora de responder, por exemplo gerando várias respostas e escolhendo a mais votada, ou deixando a cadeia de pensamento mais longa.

**Dois: aprendizado por reforço puro.** O caso famoso é o **DeepSeek R1 Zero**: treinado só com reforço, com **recompensas verificáveis**, como a resposta de matemática estar certa ou o código passar nos testes, e uma recompensa pelo formato do raciocínio. O comportamento de "pensar mais" emergiu sozinho. O algoritmo usado foi o **GRPO**, que compara um grupo de respostas para o mesmo problema entre si, sem precisar de um modelo crítico separado.

**Três: ajuste supervisionado mais reforço.** O **DeepSeek R1** final combinou exemplos de raciocínio de boa qualidade com aprendizado por reforço, o que deixou o raciocínio mais legível e estável.

**Quatro: destilação.** Um modelo grande de raciocínio gera muitos exemplos de raciocínio, e modelos menores são ajustados com eles. Assim surgem modelos de raciocínio pequenos e baratos.

## Como escrever prompts para modelos de raciocínio

As recomendações mudam em relação aos modelos comuns, e isso cai em prova.

- **Seja simples e direto.** Diga o objetivo, as restrições e o formato da resposta.
- **Não peça para pensar passo a passo.** Eles já fazem isso internamente; a instrução pode até atrapalhar.
- **Use delimitadores**, como marcações de seção, para separar instruções, dados e exemplos.
- **Dê o contexto essencial, sem exagero.** Em RAG, mande só os trechos mais relevantes; contexto demais pode confundir o raciocínio.
- **Diga como é uma boa resposta**: critérios de sucesso claros ajudam o modelo a verificar o próprio trabalho.

## Custos e quando usar

Os tokens de raciocínio **custam**. Eles normalmente são cobrados como **tokens de saída**, que são os mais caros, **ocupam espaço na janela de contexto**, e muitas vezes **nem aparecem** para o usuário. A latência também é bem maior: a resposta pode levar de segundos a minutos.

| Tarefa | Modelo indicado | Por quê |
|---|---|---|
| Classificar o assunto de uma mensagem | Modelo comum, pequeno | Tarefa simples; raciocínio só aumentaria custo e latência |
| Extrair campos de um contrato | Modelo comum com saída estruturada | Precisão de formato, não de raciocínio |
| Analisar a variação da PDD cruzando várias regras e premissas | Modelo de raciocínio | Várias etapas, contas e verificações |
| Planejar a sequência de ações de um agente | Modelo de raciocínio para planejar, modelos comuns para executar | Planejamento é difícil; execução é simples |
| Revisar um código complexo | Modelo de raciocínio | Exige testar hipóteses |

Um padrão de arquitetura comum é exatamente esse da quarta linha: **o modelo de raciocínio planeja, e modelos menores e mais rápidos executam**.

## No banco: o caso do consórcio

O assistente de consórcio responde dúvidas simples com um modelo comum, barato e rápido. Mas quando um gerente pede "simule o saldo devedor desta cota com o reajuste pelo índice, a taxa de administração e o lance embutido", o sistema encaminha para um modelo de raciocínio, que faz as etapas, ou melhor ainda, planeja as etapas e chama uma ferramenta de cálculo. É o **roteamento** do módulo 1 aplicado ao raciocínio.

## Pegadinhas de prova

Primeira: usar um modelo de raciocínio para tudo. Em tarefas simples, ele só aumenta custo e latência.

Segunda: incluir "pense passo a passo" no prompt de um modelo de raciocínio. Não ajuda e pode atrapalhar.

Terceira: esquecer que os tokens de raciocínio são cobrados e ocupam o contexto, mesmo quando não aparecem na resposta.

## Cenário resolvido

Uma equipe trocou o modelo de um classificador de mensagens por um modelo de raciocínio, e o custo mensal multiplicou, com a latência subindo para vários segundos, sem ganho de acurácia. O que aconteceu e o que fazer?

A tarefa é simples e não se beneficia de raciocínio, mas cada chamada passou a gerar muitos tokens de raciocínio, cobrados como saída. O certo é voltar a um modelo comum, ou pequeno, para a classificação, e reservar o modelo de raciocínio para as tarefas de várias etapas.

## Resumo em um minuto

Modelos de raciocínio geram uma cadeia de pensamento longa antes de responder, gastando computação na inferência. São construídos combinando escala na inferência, reforço com recompensas verificáveis, como no GRPO do DeepSeek R1, ajuste supervisionado e destilação para modelos menores. Para eles, prompts devem ser simples e diretos, sem pedir passo a passo, com delimitadores e contexto essencial. Os tokens de raciocínio custam como saída e ocupam o contexto. Use-os para problemas de várias etapas, e não para tarefas simples.

## Para memorizar

- Modelo comum responde de cabeça. Modelo de raciocínio pega papel e caneta.
- Não diga "pense passo a passo" a um modelo de raciocínio.
- Raciocínio custa: tokens de saída, contexto e latência. Use só onde há várias etapas.

## Termos-chave desta aula

- **Modelo de raciocínio**: gera uma cadeia de pensamento interna antes da resposta final.
- **Test-time compute**: gastar mais computação na hora de responder para melhorar a qualidade.
- **Recompensa verificável**: recompensa calculada por regra, como resposta certa ou teste passando.
- **GRPO**: reforço que compara um grupo de respostas entre si, sem modelo crítico.
- **Destilação de raciocínio**: ajustar modelos menores com raciocínios gerados por um maior.
- **Tokens de raciocínio**: tokens internos, cobrados como saída e que ocupam o contexto.
