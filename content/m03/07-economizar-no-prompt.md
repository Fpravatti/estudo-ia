---
titulo: Economizar no prompt: a mala de dez quilos
resumo: A Dona Cida vai de avião, e a mala só pode ter dez quilos. Filtrar, levar só o necessário e apertar bem: é assim que se corta custo e espera.
---
A viagem da Dona Cida deu certo: ela vai ver o mar, e vai de avião. Só tem um problema. A mala só pode ter dez quilos. E isso tem tudo a ver com a conta que você paga por usar IA.

## A história: a mala da Dona Cida

{mala}Ela abre o armário e quer levar tudo. Casaco de inverno, seis sapatos, a panela de pressão. {peso}A balança marca vinte e oito quilos. Cada quilo a mais, paga.

{prompt}Num aplicativo de IA, a mala é o prompt. Cada token que vai dentro custa dinheiro, e quanto mais cheio, mais o modelo demora para começar a responder. {meio}E tem mais: numa mala lotada, ninguém acha nada. O modelo também se perde quando o que importa está no meio de muita coisa. É o **perdido no meio**, que você viu no módulo 1.

{quatro}A Júlia ajuda a avó com quatro truques.

## Primeiro truque: escolher a gaveta antes

{gaveta}"Vó, é praia. Nem abre a gaveta de inverno." {metadados}Num sistema que busca documentos, cada documento tem etiquetas: o ano, o assunto, o país. São os **metadados**. {pre}Filtrar antes de procurar é o **pré-filtro**: a busca só olha a gaveta certa. {pos}Também dá para filtrar depois: procura em tudo, e joga fora o que não serve. É o **pós-filtro**. {risco}O risco do pós-filtro é este: você pede dez resultados, nove eram de inverno, e sobra um só.

## Segundo truque: levar só o que precisa

{caixa}A avó quer levar a caixa inteira de remédios. A Júlia tira só a cartela da pressão. {projecao}No banco de dados, isso é a **projeção**: em vez de trazer a ficha completa, com cinquenta campos, traz só os três que a pergunta precisa. {seguro}Fica mais leve, e mais seguro também: o CPF que não vai no prompt não pode vazar.

## Terceiro truque: o mais importante em cima

{cima}Os documentos e o remédio vão por cima de tudo. {boosting}Na busca, dá para juntar outros critérios além da semelhança, como a nota dos clientes ou a data mais recente. O que é melhor sobe na lista. É o **boosting**, ou reforço. {lembra}É parente do **reranker** da loja de sapatos. O reranker lê a pergunta e o texto juntos. O boosting usa informações que já estavam na ficha.

## Quarto truque: apertar

{vacuo}Agora o que sobrou vai para aquele saco a vácuo. As roupas são as mesmas, mas ocupam a metade. {compressao}Com o texto, é a **compressão de prompt**. Um modelo pequeno e barato lê o texto e tira o que quase não faz falta: repetição, palavra de enfeite, frase óbvia. {exemplo}"Venho por meio desta, respeitosamente, solicitar o cancelamento do meu cartão" vira "solicito cancelamento cartão". {humano}Fica feio para gente ler, mas o modelo grande entende. {ferramenta}Uma ferramenta conhecida é o **LLMLingua**. {aperta}Só que tudo tem limite. Apertou demais, amassa: some um "não", some um valor, e a resposta muda. Por isso, sempre teste a qualidade depois de comprimir.

## Um truque a mais: o que se repete

{semana}A vizinha da Dona Cida viaja toda semana. Ela nem desfaz a mala: a necessaire fica sempre pronta. {cache}Muitos fornecedores fazem isso com o prompt. Se o começo é sempre igual, ele fica guardado, e nas próximas vezes custa bem menos e anda mais rápido. É o **cache de prompt**. {comeco}Para aproveitar, coloque o que é fixo no começo, como as regras e os exemplos. E deixe no final o que muda, como a pergunta do cliente. {virgula}Se mudar uma vírgula no começo, o que vem depois não aproveita mais.

## E no trabalho

{banco}No banco, cada pergunta levava vinte páginas de regulamento. {banco2}A equipe filtrou pelo tipo de consórcio, trouxe só o texto da cláusula, colocou a versão mais nova em cima e comprimiu o resto. {banco3}O prompt caiu de doze mil para dois mil tokens. A conta diminuiu, a resposta chegou antes, e o acerto até subiu.

{auto}

| Problema | Truque |
|---|---|
| A busca traz documentos de outro ano ou de outro produto | Pré-filtro com metadados |
| O registro traz campos que ninguém usa | Projeção |
| O melhor resultado aparece embaixo | Boosting ou reranker |
| O texto certo é comprido demais | Compressão de prompt |
| O começo do prompt é sempre o mesmo | Cache de prompt |

## Como isso cai na prova

**Pegadinha um.** "Como a janela de contexto é enorme, dá para mandar tudo." Falso. Caber não quer dizer que compensa: custa mais, demora mais, e o modelo se perde no meio.

**Pegadinha dois.** "Pós-filtro sempre devolve a quantidade pedida." Falso. Ele corta depois da busca, e pode sobrar pouco ou nada.

**Pegadinha três.** "Compressão de prompt não tem nenhum risco." Falso. Pode tirar justamente a palavra que mudava tudo.

**Um cenário.** Um assistente busca contratos de todos os anos, mas só os de 2026 valem. Muitas vezes, os dez resultados são antigos, e ele responde que não encontrou nada. O que fazer? Trocar o pós-filtro por pré-filtro, pelo ano. Assim, os dez resultados já saem da gaveta certa.

## Para memorizar

- Pré-filtro é nem abrir a gaveta de inverno.
- Projeção é levar a cartela, e não a caixa de remédios.
- Compressão é o saco a vácuo: aperta, mas não amassa.
- No cache, o que é fixo vai no começo.

## Termos-chave desta aula

- **Metadados**: as etiquetas de um documento, como data e assunto.
- **Pré-filtro** e **pós-filtro**: filtrar antes ou depois da busca.
- **Projeção**: trazer só os campos necessários.
- **Boosting**: subir na lista o que tem outros sinais bons, como nota ou data.
- **Compressão de prompt**: tirar do texto o que quase não faz falta.
- **Cache de prompt**: reaproveitar o começo que se repete.
