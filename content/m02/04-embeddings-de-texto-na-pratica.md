---
titulo: Embeddings de texto na prática
resumo: O supermercado que organiza as frases por assunto. Busca por significado, por palavra exata, e quando usar cada uma.
---
No módulo 1 e na festa das palavras, você conheceu o embedding: a carta de números que representa um significado. Hoje você vai ver o que dá para fazer com ela. E vamos fazer isso dentro de um supermercado.

## A história: o supermercado do bairro

{mercado}Você entra num supermercado onde nunca esteve e procura leite de coco. Você não sabe o corredor. Mas, se vê o leite condensado e o creme de leite, já sabe que está perto. {perto}Se vê detergente, sabe que está longe. {por}Por quê? Porque o mercado coloca perto o que é parecido.

{frases}Agora imagine um supermercado de frases. "Quero cancelar meu cartão" está na mesma prateleira que "não quero mais este cartão". {frases2}As palavras são diferentes, mas o significado é o mesmo. E "receita de bolo" está lá do outro lado da loja.

{endereco}O **embedding** é o endereço da frase nesse mercado: corredor, prateleira, posição. A diferença é que o mercado tem três medidas de endereço, e o embedding tem centenas ou milhares de números.

## O que dá para fazer com esse mercado

{buscar}**Buscar.** Você entrega uma frase e pede as vizinhas mais próximas. É a **busca semântica**, a busca por significado. Você já usou: quando digita "praia" no Google Fotos, ele acha fotos de praia, sem ninguém ter escrito "praia" nelas.

{agrupar}**Agrupar.** Você olha a loja de cima e vê onde as frases se amontoam. Assim descobre os assuntos mais comuns entre milhares de reclamações, sem ler uma por uma.

{classificar}**Classificar.** Chegou uma frase nova. Em qual corredor ela caiu? Se foi no corredor "cancelamento", o assunto é cancelamento.

{estranho}**Achar o que é estranho.** Um pneu no meio das frutas chama a atenção. Uma mensagem longe de todas as outras também, e pode ser um golpe. É a **detecção de anomalias**.

{recomendar}**Recomendar.** Você gostou desta música? Então tome as vizinhas de prateleira. O Spotify e a Netflix usam essa ideia.

## Como medir se duas frases são parecidas

{braco}Imagine duas pessoas apontando para um lugar. Uma tem o braço comprido, a outra tem o braço curto. O que importa não é o tamanho do braço, é se apontam para o mesmo lado. {cosseno}A medida mais usada para texto faz isso: olha só a direção. Chama-se **similaridade de cosseno**. Mesma direção, significado parecido.

{outras}Existem outras duas. O **produto escalar** olha a direção e também o tamanho do braço. E a **distância euclidiana** é a régua, a distância em linha reta entre dois pontos. {normal}Se todos tiverem braços do mesmo tamanho, o que se chama de vetores **normalizados**, cosseno e produto escalar dão a mesma resposta.

## Buscar pela palavra ou pelo significado?

{contato}Abra a agenda do celular e digite "João". Ela acha o João na hora, porque procura as letras exatas. Agora digite "aquele rapaz que consertou o chuveiro". Nada. {bm25}Essa é a busca **por palavra-chave**. O método mais famoso se chama **BM25**. É ótima para nomes, códigos e números, e péssima para sinônimos.

{semantica}A busca semântica é o contrário. Ela entende "o rapaz do chuveiro". Mas se atrapalha com um código como "PLN-4521", porque um código não tem significado, só tem letras e números.

{hibrida}O que fazer? Usar as duas e juntar os resultados. É a **busca híbrida**, muito comum em empresas.

## A regra que não pode esquecer

{dois}Pense em dois supermercados de redes diferentes. "Corredor 5, prateleira 2" é leite em um e ração de cachorro no outro. O endereço só faz sentido dentro da mesma loja. {mesmo}Por isso, só compare embeddings criados pelo **mesmo modelo**.

{troca}E se você trocar de modelo? É como mudar de loja: precisa guardar todos os produtos de novo, nos endereços novos. Isso se chama **reindexar** todos os documentos.

## Como escolher um modelo de embeddings

{escolha}São cinco perguntas simples. Ele entende bem **português**? Vai bem com os **seus textos**, e não só com os dos outros? Quantos **números por endereço** ele usa, já que mais números costumam ser mais precisos, mas ocupam mais espaço e deixam a busca mais lenta? Qual é o **tamanho máximo de texto** que ele lê de uma vez? E quanto **custa**? Para começar a comparar, existe um ranking público chamado **MTEB**.

## E no trabalho

{banco}Cliente nenhum escreve "solicito rescisão contratual". Ele escreve "quero sair desse negócio". {banco2}Com embeddings, as duas frases caem no corredor do cancelamento, e a mensagem vai para a equipe certa. Sem usar um LLM, que seria mais caro, para cada mensagem.

{auto}

## Como isso cai na prova

**Pegadinha um.** Comparar embeddings de modelos diferentes. Não funciona: são duas lojas diferentes.

**Pegadinha dois.** "A busca semântica é sempre melhor." Falso. Para códigos e nomes exatos, a palavra-chave ganha.

**Pegadinha três.** Usar um LLM para classificar milhões de mensagens simples. Embeddings com um classificador simples fazem isso mais rápido e mais barato.

**Um cenário.** A busca do assistente entende perguntas normais, mas falha quando o gerente digita o código "PLN-4521". O que fazer? Busca híbrida: somar à busca semântica uma busca por palavra-chave, como o BM25. Um modelo de embeddings maior não resolve, porque o código continua sem significado.

## Para memorizar

- Embedding é o endereço da frase no supermercado. Parecidas ficam perto.
- Código ou nome exato: palavra-chave. Sinônimo: semântica. Os dois: híbrida.
- Mudou de loja, arrume tudo de novo: trocou o modelo, reindexe.

## Termos-chave desta aula

- **Similaridade de cosseno**: mede se dois embeddings apontam para o mesmo lado.
- **Vetor normalizado**: todos os braços do mesmo tamanho; aí cosseno e produto escalar dão igual.
- **Distância euclidiana**: a régua, distância em linha reta.
- **BM25**: o método clássico de busca por palavra-chave.
- **Busca híbrida**: palavra-chave e significado juntos.
- **MTEB**: ranking público de modelos de embeddings.
- **Reindexar**: criar de novo os embeddings de todos os documentos depois de trocar o modelo.
