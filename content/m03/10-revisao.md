---
tipo: revisao
titulo: Um dia com a Dona Cida
resumo: O módulo 3 inteiro em um dia, do bilhete na geladeira à foto do Pipoca no sofá azul. Cada cena guarda uma ideia da prova.
---
Esta é a revisão do módulo 3. Vamos passar um dia com a Dona Cida, do café da manhã até a noite. Cada hora do dia guarda uma aula. Se na prova você esquecer um termo, volte a essa hora.

## Sete da manhã: o bilhete

{bilhete}Na geladeira, o bilhete para o Bruno. Um bom pedido tem **tarefa**, **contexto**, **limites**, **formato**, e o que fazer se der errado. {bilhete2}O cartaz na parede é o **system prompt**. As marcas que separam a ordem do texto são os **delimitadores**. E ninguém acerta de primeira: escreve, testa e ajusta.

## Oito da manhã: as etiquetas

{etiquetas}A Júlia aprende a escrever etiquetas olhando duas prontas. Só pedir é **zero-shot**. Mostrar exemplos é **few-shot**. {etiquetas2}Os exemplos precisam ser variados, equilibrados e no mesmo formato. Dar um papel é **persona**, e muda a voz, não o diploma.

## Nove da manhã: a mudança

{mudanca}O tio Marcos chutou quatro viagens. Com a conta no papel, viu que eram cinco. É a **chain of thought**. {mudanca2}Perguntar para cinco e ficar com a maioria é **self-consistency**. Testar os caminhos do sofá, e voltar quando trava, é **tree of thoughts**.

## Dez da manhã: a cozinha

{cozinha}Na linha das marmitas, um pica, outro cozinha, outro monta, e alguém confere no meio. É o **prompt chaining**. {cozinha2}O encanador pensa, age e observa: é o **ReAct**. E o caderninho com o erro anotado é o **Reflexion**.

## Meio-dia: a agência de viagens

{agencia}A Renata pergunta antes de responder: **flipped interaction**. Melhora a pergunta: **question refinement**. Divide em partes: **cognitive verifier**. {agencia2}Compara os caminhos: **alternative approaches**. Lista o que conferir: **fact check list**. E relê o roteiro: **reflection**.

## Duas da tarde: o posto de saúde

{posto}Gente lê carta, e programa lê ficha. A ficha é o **JSON**, e a regra da ficha é o **esquema**. {posto2}São três jeitos: pedir, conferir e devolver, ou não deixar errar, que é a **geração restrita**. {posto3}E a lição da prova: ficha bem preenchida não quer dizer informação verdadeira.

## Quatro da tarde: a mala

{mala}Nem abrir a gaveta de inverno é o **pré-filtro**. Levar só a cartela é a **projeção**. O mais importante em cima é o **boosting**. {mala2}O saco a vácuo é a **compressão de prompt**. E a necessaire sempre pronta é o **cache de prompt**, com o que é fixo no começo.

## Oito da noite: a sala

{sala}Mandar a foto da sala exige um bom pedido: dizer para onde olhar, dar nome às fotos e descrever antes de concluir. Em vídeo, peça o minuto. {sala2}Para trocar o sofá: achar, com o **OWL-ViT**. Recortar, com o **SAM**. E pintar só ali dentro, com o **inpainting**. {sala3}E para o Pipoca aparecer no sofá, **DreamBooth**, que é treino de verdade.

{auto}

## Problema e solução, em uma frase

| O que a prova descreve | O que responder |
|---|---|
| Inventa quando a resposta não está no documento | Dizer no prompt o que fazer quando não encontrar |
| O formato ou a classificação saem errados | Few-shot com exemplos equilibrados |
| Um modelo comum erra contas de várias etapas | Chain of thought, ou PAL para o cálculo |
| Um prompt gigante falha e ninguém sabe onde | Prompt chaining |
| O usuário escreve pouco e a resposta sai genérica | Flipped interaction |
| O JSON às vezes vem quebrado | Geração restrita por esquema |
| O filtro depois da busca deixa quase nada | Pré-filtro com metadados |
| O começo do prompt é sempre igual e custa caro | Cache de prompt |
| Precisa mudar só uma parte da imagem | Segmentação e inpainting |

## Onde colocar sua energia

É uma sugestão de prioridade. Ninguém conhece a prova ainda.

**Dominar**: as partes de um bom pedido, few-shot, chain of thought, prompt chaining e ReAct, saída estruturada, pré-filtro e cache de prompt.

**Entender**: self-consistency, tree of thoughts, Reflexion, os seis padrões da Renata, compressão, boas práticas com imagem e vídeo, detecção e segmentação.

**Só reconhecer o nome**: APE, que testa prompts sozinho. ART, que escolhe passos e ferramentas de uma coleção. Active-prompt, que escolhe as perguntas difíceis como exemplo. Directional stimulus, a pista. Graph prompting, para dados em forma de rede. LLMLingua, o saco a vácuo. Instructor e Outlines, as ferramentas da ficha.

Agora, faça o quiz do módulo 3. As perguntas são no estilo da prova. Em cada uma, pergunte: que hora do dia é esta?
