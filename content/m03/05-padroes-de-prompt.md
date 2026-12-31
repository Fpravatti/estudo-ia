---
titulo: Padrões de prompt: a boa agente de viagens
resumo: A Dona Cida quer conhecer o mar. Uma boa agente pergunta, confere, compara e revisa. Cada atitude dela é um padrão de prompt que cai na prova.
---
Existem jeitos de pedir que funcionam tão bem que ganharam nome. São os **padrões de prompt**, receitas que você reaproveita. Uma lista famosa tem dezesseis. Mas você não vai decorar uma lista. Vai conhecer uma agente de viagens.

## A história: a Dona Cida quer ver o mar

{agencia}A Dona Cida entra numa agência e diz: "quero ir para a praia". {ruim}Um agente ruim responde na hora: "tenho um pacote para Fortaleza, sai amanhã".

{boa}A agente boa se chama Renata, e ela faz diferente.

{pergunta}Primeiro, ela pergunta: "quando a senhora quer ir? Quanto quer gastar? Vai sozinha? Tem medo de avião?". Só depois sugere. {flipped}É o padrão **flipped interaction**, a conversa invertida: em vez de você perguntar, o modelo pergunta a você, até ter o que precisa. No prompt: "antes de responder, me faça as perguntas necessárias, uma de cada vez".

{melhor}Segundo, ela melhora a pergunta. "O que a senhora quer é uma praia calma, com hotel perto do mar e sem muita escada. Certo?" {refine}É o **question refinement**, o refinamento da pergunta: o modelo sugere uma versão melhor do que você pediu.

{divide}Terceiro, ela divide. "Vamos por partes: transporte, hotel, passeios e remédios." Responde cada parte, e junta tudo. {verifier}É o **cognitive verifier**, o verificador cognitivo: quebrar a pergunta em perguntas menores e combinar as respostas.

{opcoes}Quarto, ela não traz uma opção só. "De ônibus é mais barato, só que cansa. De avião é rápido, só que custa mais." {alternativas}São as **alternative approaches**, as abordagens alternativas: pedir vários caminhos, com prós e contras.

{fatos}Quinto, ela entrega uma lista: "confirme na véspera o horário do voo, o preço da bagagem e o telefone do hotel". {factlist}É a **fact check list**, a lista de fatos a conferir. O modelo separa os fatos que, se estiverem errados, estragam a resposta. Repare: ele lista, mas quem confere é você.

{rele}E por último, antes de imprimir, ela relê o roteiro e acha um erro: marcou dois passeios na mesma hora. {reflection}É a **reflection**, a reflexão: pedir ao modelo que revise a própria resposta e aponte falhas. {parente}É parente do Reflexion da aula passada. A diferença é que aqui é uma releitura simples, sem teste e sem nova tentativa guardada na memória.

## Os outros padrões, bem rápido

{conhecidos}Dois você já conhece: a **persona**, que é o papel, e o **template**, que é o molde.

{receita}A **recipe**, receita: você dá alguns passos que conhece, e ele completa a sequência inteira. {escreve}O **output automater**: além de responder, ele escreve um programa que faz as etapas por você. {desenho}O **visualization generator**: ele escreve o texto que outra ferramenta transforma em desenho ou gráfico.

{contexto}O **context manager**: você diz o que ele deve considerar e o que deve ignorar. "Pense só no preço, esqueça a distância." {codigo}A **meta language creation**: vocês combinam um código. "Quando eu escrever A, seta, B, quer dizer viagem de A até B."

{jogo}O **game play**: vira um jogo de perguntas, ótimo para estudar. {infinita}A **infinite generation**: ele continua gerando itens, até você mandar parar. {recusa}E o **refusal breaker**: quando o modelo não pode responder, ele explica o motivo e sugere outra forma de perguntar. Cuidado com este: é para reformular um pedido legítimo, e não para furar uma regra de segurança.

## Pedir ajuda para pedir

{carta}A Dona Cida quer escrever para a filha, mas não sabe como. Então pede à Renata: "me ajuda a escrever o pedido?". {meta}Você pode fazer isso com um modelo: "escreva o melhor prompt para esta tarefa". É o **meta prompting**, na forma mais simples: usar um prompt para criar ou melhorar outro.

{ape}Quando um programa faz isso sozinho, criando dezenas de versões, testando todas e ficando com a que tira a melhor nota, o nome é **APE**, engenheiro automático de prompt. {medir}Para isso funcionar, é preciso ter exemplos com a resposta certa. Sem gabarito, não dá para saber qual prompt é melhor.

## E no trabalho

{banco}No banco, um assistente de empréstimo respondia rápido demais, com valores que não serviam. {banco2}A equipe usou três padrões. Ele pergunta renda e prazo antes. Mostra duas opções, com prós e contras. E termina com a lista do que o cliente deve conferir no contrato.

{auto}

| O que você quer | Padrão |
|---|---|
| Que ele pergunte antes de responder | Flipped interaction |
| Que ele melhore a sua pergunta | Question refinement |
| Que ele quebre a pergunta em partes | Cognitive verifier |
| Comparar caminhos | Alternative approaches |
| Saber o que conferir | Fact check list |
| Que ele revise o que escreveu | Reflection |

## Como isso cai na prova

**Pegadinha um.** "A fact check list garante que os fatos estão certos." Falso. Ela só mostra o que precisa ser conferido, por uma pessoa ou por uma fonte.

**Pegadinha dois.** "Flipped interaction é o modelo revisar a própria resposta." Falso. Isso é reflection. Na flipped interaction, ele faz perguntas a você.

**Pegadinha três.** "Meta prompting treina um novo modelo." Falso. Ele só escreve um prompt melhor.

**Um cenário.** Um assistente de suporte dá soluções genéricas, porque os usuários escrevem só "não funciona". Qual padrão ataca a causa? A flipped interaction. O modelo pergunta qual é o aparelho, a mensagem de erro e o que já foi tentado, e só depois responde.

## Para memorizar

- Pense na Renata: pergunta, melhora, divide, compara, lista e relê.
- Quem confere a lista de fatos é gente, ou uma fonte.
- Meta prompting é pedir ajuda para pedir.

## Termos-chave desta aula

- **Padrão de prompt**: um jeito de pedir que se reaproveita.
- **Flipped interaction**: o modelo faz as perguntas.
- **Cognitive verifier**: dividir em perguntas menores e juntar.
- **Reflection**: revisar a própria resposta.
- **Meta prompting**: usar um prompt para criar outro.
- **APE**: gerar, testar e escolher prompts automaticamente.
- **Directional stimulus**: dar uma pista, como palavras-chave, para guiar a resposta.
- **Active-prompt**: escolher para os exemplos justamente as perguntas em que o modelo mais hesita.
