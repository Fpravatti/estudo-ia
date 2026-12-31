---
titulo: Mostrar fotos e vídeos ao modelo
resumo: A Dona Cida quer reformar a sala e manda uma foto. Como pedir ajuda com imagem, nota fiscal e vídeo, sem o modelo olhar para o lugar errado.
---
Tem coisa que não dá para explicar por escrito. "O barulho do carro", "aquela mancha na parede", "a cor da minha sala". Você manda uma foto, ou um vídeo. Os modelos também aprenderam a receber isso.

## A história: a reforma da sala

{sala}A Dona Cida voltou da praia querendo mudar a sala. Ela manda uma foto para uma decoradora, e escreve só: "o que você acha?". {vaga}A decoradora responde: "bonita!". Não ajudou em nada.

{foto2}Aí ela manda de novo. "Esta é a minha sala. Olhe a parede do sofá. Quero gastar até quinhentos reais, e não posso furar a parede. Me dê três ideias." {tres}Agora vêm três ideias boas.

{igual}Foto não dispensa um bom pedido. O bilhete da geladeira continua valendo.

## Um modelo com vários sentidos

{multi}Um modelo que recebe texto, imagem, som e vídeo é um modelo **multimodal**. O **Gemini**, do Google, é um exemplo, e hoje muitos outros também são. {pedacos}Por dentro, a imagem é cortada em pedaços, e cada pedaço vira números, como as cartas da festa. Então a foto também gasta tokens. Foto maior costuma custar mais, e vídeo comprido custa muito mais.

{tamanhos}E os fornecedores vendem tamanhos diferentes: um pequeno, que roda até no celular, um rápido e barato, e um grande, para o que é difícil. É como carro: não se usa caminhão para buscar pão.

## Como pedir com imagem

{regra1}Primeiro: diga para onde olhar. "Olhe a parede do sofá", e não "olhe a foto". {regra2}Segundo: se for uma imagem só, costuma ajudar colocar a imagem antes, e a pergunta depois. {regra3}Terceiro: com várias, dê nome a elas. "Foto um: a sala hoje. Foto dois: a sala que eu quero. O que falta na um para ficar igual à dois?"

{regra4}Quarto: peça para descrever antes de concluir. "Primeiro, diga o que você vê. Depois, dê a sugestão." É a **chain of thought** com imagem. E ajuda a descobrir o erro: se ele descreveu uma janela que não existe, você já sabe por que a ideia saiu ruim. {regra5}Quinto: mostre exemplos, como nas etiquetas. Duas fotos com a resposta que você quer, e depois a sua.

## A nota fiscal e a conta

{nota}Depois da reforma, a Dona Cida fotografa a nota da loja e pergunta quanto gastou só com almofadas. {le}O modelo lê os itens e preenche uma ficha, como na aula seis: item, quantidade, preço. {soma}E a soma? Melhor deixar para a calculadora. {ruim}Se a foto está tremida ou a letra é miúda, ele pode ler errado com muita confiança. Uma foto nítida e próxima vale mais que um prompt bonito.

## Vídeo: achar a agulha no palheiro

{video}O Bruno filmou a viagem toda: três horas de vídeo. A avó quer rever só o momento em que uma onda derrubou o chapéu dela. {procura}Ele pergunta ao modelo: "em que minuto a onda derruba o chapéu?". Ele responde com a hora: uma hora, doze minutos e cinco segundos. {agulha}É o teste da **agulha no palheiro**: achar uma informação pequena num material enorme. {tempo}Por isso, em vídeo, sempre peça o **momento exato**. Assim você confere em segundos. {quadros}E lembre que muitos modelos não veem o vídeo inteiro, e sim algumas fotos por segundo. Uma coisa muito rápida pode passar sem ele ver.

## Quando ele precisa saber de agora

{dolar}A almofada custa vinte dólares num site. Quanto dá em reais, hoje? O modelo não sabe a cotação de hoje. {function}Ele pede a uma ferramenta que busca esse valor. É o **function calling**, o botão que você viu no módulo 1. E combina com imagem: ele olha a foto do produto, descobre qual é, e aperta o botão que consulta o preço.

## E no trabalho

{banco}No banco, o cliente manda a foto do carro batido e a foto do documento. {banco2}O modelo descreve o que vê, lê a placa e preenche a ficha do atendimento. {banco3}Mas a decisão final é de uma pessoa. E foto de documento é dado pessoal: precisa de cuidado para guardar e apagar.

{auto}

| Problema com imagem ou vídeo | O que fazer |
|---|---|
| Resposta genérica sobre a foto | Dizer para onde olhar e o que você quer |
| Ele confunde as fotos | Numerar e dar nome a cada uma |
| Conclusão estranha | Pedir para descrever antes |
| Lê números errados | Foto mais nítida, mais próxima ou recortada |
| Resposta sobre vídeo difícil de conferir | Pedir o momento exato |

## Como isso cai na prova

**Pegadinha um.** "Imagem não consome tokens." Falso. Ela também vira tokens, e entra na conta e na janela de contexto.

**Pegadinha dois.** "Com modelo multimodal, o texto do pedido perde a importância." Falso. Ele diz para onde olhar e o que responder.

**Pegadinha três.** "O modelo sempre analisa cada instante do vídeo." Falso. Em geral, ele recebe uma amostra de quadros.

**Um cenário.** Um aplicativo lê notas fiscais por foto. Os itens saem certos, mas o total vem errado de vez em quando. O que fazer? Deixar o modelo extrair os itens numa saída estruturada, e fazer a soma com um programa comum. O modelo é bom de ler, e a máquina é boa de somar.

## Para memorizar

- Foto não dispensa um bom bilhete: diga para onde olhar.
- Primeiro descrever, depois concluir.
- Em vídeo, peça o minuto.

## Termos-chave desta aula

- **Multimodal**: que recebe mais de um tipo de entrada, como texto, imagem, som e vídeo.
- **Agulha no palheiro**: achar um detalhe num material muito grande.
- **Momento exato**: a hora do vídeo em que algo acontece, em inglês, timestamp.
- **Function calling**: o modelo pede a um sistema um dado ou uma ação.
- **Quadros**: as fotos tiradas do vídeo que o modelo realmente analisa.
