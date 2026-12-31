---
titulo: Mexer em imagens: trocar só o sofá
resumo: Achar o sofá na foto, recortar com cuidado e trocar só ele. Três passos, três tipos de modelo, e um jeito de ensinar ao computador a cara do gato da casa.
---
Na aula passada, o modelo olhava a foto e respondia com texto. Hoje é diferente: a gente quer mexer na foto. E aí o prompt nem sempre é uma frase. Pode ser um toque com o dedo.

## A história: e se o sofá fosse azul?

{desejo}A Dona Cida quer ver a sala com um sofá azul, antes de gastar o dinheiro. A Júlia abre a foto no computador e avisa: "vó, são três passos. Achar o sofá, recortar o sofá e trocar o sofá".

{revista}É o que você faria com uma revista: olhar, passar a tesoura em volta e colar outra figura no buraco.

## Primeiro passo: achar

{achar}A Júlia digita: "sofá". O computador desenha um retângulo em volta dele. {deteccao}É a **detecção de objetos**: dizer onde está cada coisa. {caixa}Esse retângulo se chama **bounding box**, a caixa delimitadora.

{antigo}Antigamente, um modelo desses só achava o que tinha treinado para achar: carro, pessoa, cachorro. Para achar uma chaleira, tinha que treinar de novo. {owl}Hoje existem modelos que acham pelo nome, mesmo sem ter treinado aquele objeto. Um deles é o **OWL-ViT**. {zero}Isso é zero-shot, como na aula dois: zero exemplos, só o pedido.

## Segundo passo: recortar

{retangulo}Só que o retângulo pega um pedaço da parede e do tapete. A Júlia precisa do contorno certinho. {segmentacao}É a **segmentação**: dizer, pontinho por pontinho, o que é sofá e o que não é. O recorte se chama **máscara**.

{sam}Um modelo famoso para isso é o **SAM**, da Meta, que quer dizer "segmente qualquer coisa". {toque}E o pedido para ele não é uma frase. Você dá um toque no sofá: "é isto". {caixa2}Ou entrega um retângulo em volta. {negativo}E se ele recortou a almofada junto, você toca na almofada e diz: "isto não". É o **ponto negativo**.

{dupla}Agora veja a dupla: o primeiro modelo acha o sofá pelo nome e entrega o retângulo. O segundo recebe o retângulo e faz o recorte fino. A saída de um é a entrada do outro, como na cozinha das marmitas.

## Terceiro passo: trocar

{inpainting}Com o recorte pronto, entra o modelo de difusão, aquele da farinha. Só que ele joga farinha apenas dentro do recorte, e limpa pedindo "um sofá azul". O resto da sala fica igual. É o **inpainting**, pintar por dentro.

{botoes}E aqui voltam os botões do módulo 2: os passos, que são as passadas de pano, e a escala de guidance, que é o volume do pedido. {forca}E tem um botão novo, a **força**. Pouca força é jogar só um punhado de farinha: o sofá novo fica parecido com o antigo. Muita força é cobrir tudo: ele fica livre para inventar. {dosar}Para trocar só a cor, pouca. Para trocar o modelo do sofá, muita.

{prompt}E descreva o que você quer ver na imagem, em vez de dar uma ordem. "Sofá azul de tecido, luz do dia" funciona melhor que "troque o meu sofá, por favor".

## Ensinar a cara do gato

{gato}Por último, a Dona Cida quer o gato dela, o Pipoca, deitado no sofá novo. O modelo sabe desenhar gatos. Mas não conhece o Pipoca.

{poucas}A Júlia usa umas cinco fotos do Pipoca e dá a ele um nome bem estranho, que não existe em lugar nenhum. O modelo treina um pouco com essas fotos, e aprende: esse nome é este gato. {dreambooth}É o **DreamBooth**, um tipo de fine-tuning para ensinar uma pessoa, um bicho ou um objeto específico. {estranho}O nome precisa ser raro para não se misturar com o que ele já sabe. {esquecer}E durante o treino ele também vê gatos comuns, para não achar que todo gato do mundo é o Pipoca. É a **preservação do conhecimento anterior**.

{diferenca}Repare: aqui o modelo muda de verdade. Não é prompt, é treino. Só vale a pena quando descrever com palavras não resolve.

## E no trabalho

{banco}No banco, a equipe de campanha quer mostrar o mesmo carro em dez cenários. {banco2}Acha o carro, recorta, e troca só o fundo. O carro continua fiel ao real, que é o que importa para não enganar o cliente. {banco3}Eles anotam cada teste: o pedido, a força, os passos e o resultado. É o **registro de experimentos**. Sem isso, ninguém consegue repetir a imagem que ficou boa.

{auto}

| O que você quer | O que usar |
|---|---|
| Saber onde está o objeto, pelo nome | Detecção com OWL-ViT |
| O contorno exato do objeto | Segmentação com SAM |
| Trocar só uma parte da foto | Inpainting |
| Mudar pouco ou mudar muito | A força |
| Gerar sempre o mesmo gato, produto ou pessoa | DreamBooth |

## Como isso cai na prova

**Pegadinha um.** "Detecção e segmentação são a mesma coisa." Falso. Detecção dá um retângulo. Segmentação dá o contorno, pontinho por pontinho.

**Pegadinha dois.** "Todo prompt é um texto." Falso. No SAM, o prompt pode ser um ponto ou uma caixa.

**Pegadinha três.** "O DreamBooth é só um prompt com fotos de exemplo." Falso. Ele é fine-tuning, e muda o modelo.

**Um cenário.** Uma loja quer trocar o fundo de milhares de fotos de produtos, sem ninguém clicar em cada uma, e sem alterar o produto. Como montar? Detecção pelo nome, para achar o produto. Segmentação, para recortar. E inpainting só no fundo. Três modelos em fila.

## Para memorizar

- Achar, recortar e trocar: OWL-ViT, SAM e inpainting.
- Detecção é retângulo. Segmentação é tesoura.
- Força é a quantidade de farinha.
- DreamBooth é ensinar a cara do Pipoca.

## Termos-chave desta aula

- **Detecção de objetos**: achar onde está cada coisa.
- **Bounding box**: o retângulo em volta do objeto.
- **Segmentação**: separar o objeto pontinho por pontinho.
- **Máscara**: o recorte que resulta da segmentação.
- **Inpainting**: gerar imagem só dentro do recorte.
- **Força**: quanto da imagem original pode mudar.
- **DreamBooth**: fine-tuning com poucas fotos, para ensinar algo específico.
