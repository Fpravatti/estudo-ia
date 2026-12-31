---
titulo: Como os modelos de difusão geram imagens
resumo: Fotos cobertas de farinha e uma pegadinha na Dona Cida explicam como a IA cria uma imagem do nada.
---
Até aqui, o módulo falou de texto. Hoje é a vez das imagens. Você já deve ter visto fotos que parecem de verdade, mas foram criadas por IA, a partir de uma frase. Quem faz isso, na maioria das vezes, são os **modelos de difusão**. E a melhor forma de entender é com farinha.

## A história: a Dona Cida e a farinha

{fotos}A Dona Cida tem um álbum de fotos. O neto Bruno inventa um jogo. {farinha1}Ele joga um punhado de farinha em cima de uma foto e pergunta: "vó, onde tem farinha aqui?". Ela aponta, porque ainda dá para ver quase tudo. {farinha2}Ele joga mais um punhado. Depois outro. {farinha3}Até que a foto some, e só se vê farinha.

{treinou}Os dois jogam isso com milhares de fotos: cachorros, praias, bolos de aniversário. A Dona Cida fica craque numa coisa só: olhar uma foto suja e dizer o que é farinha e o que é foto.

{pegadinha}Aí o Bruno apronta uma. Entrega uma bandeja com farinha pura, sem foto nenhuma embaixo, e diz: "vó, aqui tem a foto de um cachorro. Limpa para mim?".

{limpa1}Ela acredita. Tira a farinha que acha que está sobrando. {limpa2}Tira mais um pouco, procurando o cachorro. {limpa3}Mais um pouco. {surge}E de tanto tirar só o que não parece cachorro, aparece um cachorro. Um que nunca existiu.

{ideia}É isso que um modelo de difusão faz. Ele não desenha a imagem de uma vez. Ele começa com pura sujeira e **limpa aos poucos**, até surgir uma imagem.

## Agora com os nomes certos

{ruido}A farinha é o **ruído**: pontinhos aleatórios, como o chuvisco da TV antiga fora do ar. Na prova, ele aparece como **ruído gaussiano**.

{ida}Jogar farinha é o **processo de difusão**. Repare: jogar farinha não exige talento nenhum. É um processo fixo, ninguém aprende nada ali.

{prever}O que a Dona Cida aprendeu foi **prever o ruído**: apontar o que é farinha. É exatamente isso que a rede neural aprende no treino. A arquitetura clássica dessa rede se chama **U-Net**. Modelos mais novos também usam Transformers.

{passos}Cada passada de pano é um **passo de amostragem**. Com mais passadas, a imagem costuma ficar melhor, mas demora mais. O método original, o **DDPM**, precisava de centenas de passos. O **DDIM** consegue bons resultados com bem menos.

## Como ela obedece ao seu pedido

{pedido}O Bruno disse "cachorro", e saiu um cachorro. E se ele dissesse "gato de chapéu"? O pedido em palavras guia a limpeza. Mas, para isso, alguém precisa saber ligar palavras a imagens.

{clip}Imagine uma pessoa que passou a vida vendo fotos com legenda, milhões delas. Você diz "praia", e ela sabe que cara tem uma praia. Esse é o papel do **CLIP**, um modelo treinado para aproximar cada imagem da sua legenda. É o mesmo jogo de juntar pares que o Bruno aprendeu no supermercado. {cruzada}E a cada passada, a rede consulta o pedido usando a **atenção cruzada**, aquela de quem faz a legenda do filme.

{volume}E quanto ela obedece? Pense no Bruno falando ao lado dela. Se ele cochicha, ela limpa do jeito que quiser, e pode sair outra coisa. {grita}Se ele grita "cachorro, cachorro!", ela obedece à risca, mas sai sempre parecido, e às vezes exagerado. Esse volume é a **escala de guidance**.

## O truque da miniatura

{miniatura}Limpar um painel do tamanho de uma parede, pontinho por pontinho, levaria o dia todo. Mais esperto é fazer tudo numa miniatura, uma foto três por quatro, e só no fim ampliar. {latente}É a **difusão latente**, usada no Stable Diffusion. Quem encolhe a imagem e depois amplia é o **VAE**, que você viu no módulo 1. Fica muito mais rápido e barato.

{auto}

| Botão do gerador de imagens | O que é na história |
|---|---|
| Prompt | O pedido do Bruno: "um cachorro na praia" |
| Prompt negativo | O que ele não quer: "sem pessoas, sem texto" |
| Passos | Quantas passadas de pano |
| Escala de guidance | O volume da voz dele |
| Semente | A bandeja de farinha; com a mesma bandeja e o mesmo pedido, sai a mesma imagem |

## E na vida real

{zap}Você já recebeu no grupo da família uma foto "inacreditável" que era falsa? Imagens falsas muito realistas são chamadas de **deepfakes**, e golpistas as usam até para criar documentos. {banco}No trabalho, o lado bom é criar ilustrações para uma campanha em segundos. O cuidado é não usar o rosto de pessoas reais nem marcas dos outros, avisar que a imagem é de IA quando for o caso, e ter sempre uma pessoa revisando antes de publicar.

{auto2}

## Como isso cai na prova

**Pegadinha um.** "A rede aprende a colocar ruído." Falso. Jogar farinha é fixo. Ela aprende a **prever** o ruído, para poder tirar.

**Pegadinha dois.** "Quanto maior a escala de guidance, melhor." Falso. Obedece mais, mas perde variedade e pode exagerar.

**Pegadinha três.** "A difusão latente trabalha direto nos pixels." Falso. Ela trabalha na miniatura, e por isso é mais barata.

**Um cenário.** As imagens da campanha estão bonitas, mas ignoram o "fundo azul" que foi pedido. O que ajustar? Aumentar a escala de guidance, ou seja, falar mais alto, e deixar o pedido mais claro. Só aumentar os passos melhora o acabamento, mas não garante a obediência.

## Para memorizar

- Difusão: começar com farinha pura e limpar aos poucos.
- Passos são as passadas de pano. Guidance é o volume da voz.
- Difusão latente é trabalhar na miniatura e ampliar no fim.

## Termos-chave desta aula

- **Processo de difusão**: jogar ruído aos poucos no treino; é fixo, ninguém aprende.
- **Previsão de ruído**: o que a rede aprende, dizer o que é sujeira na imagem.
- **U-Net**: a rede clássica que faz essa previsão.
- **DDPM e DDIM**: formas de limpar; o DDIM precisa de menos passos.
- **CLIP**: liga textos e imagens.
- **Classifier-free guidance**: o volume do pedido; compara o resultado com e sem o texto, e reforça a diferença.
- **Difusão latente**: fazer tudo na miniatura criada pelo VAE.
