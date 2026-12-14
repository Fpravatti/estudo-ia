---
titulo: Como os modelos de difusão geram imagens
resumo: Ruído adicionado e removido, a rede que prevê o ruído, passos de amostragem, condicionamento por texto, guidance e difusão latente.
---
Até aqui, o módulo falou de texto. Nesta aula, sobre os temas do curso "How Diffusion Models Work", vamos ver a família de modelos que gera imagens a partir de um pedido em texto, como Stable Diffusion, DALL-E e Imagen. São os **modelos de difusão**. Você não vai treinar um, mas precisa saber como funcionam, quais parâmetros controlam o resultado, e os riscos de usá-los numa empresa.

## O problema

Gerar uma imagem do zero, pixel por pixel, com coerência, é muito difícil. As GANs, do módulo 1, tentaram fazer isso de uma vez só e eram instáveis de treinar. A difusão tem uma ideia mais simples: **não gerar de uma vez, mas limpar aos poucos**.

## A analogia: o restaurador de fotos no nevoeiro

Imagine um **restaurador de fotos** que treinou de um jeito curioso. Pegaram milhões de fotos nítidas e, aos poucos, foram cobrindo cada uma com **névoa**, um pouco de cada vez, até virar só chuvisco, como uma TV fora do ar. Em cada etapa, o restaurador praticou **adivinhar quanta névoa foi colocada**.

Depois de muito treino, ele consegue fazer o caminho inverso: recebe uma imagem que é **puro chuvisco** e, passo a passo, **remove um pouco de névoa** de cada vez, até surgir uma foto nítida. E se alguém sussurra "um carro vermelho na praia" enquanto ele trabalha, ele vai removendo a névoa **na direção** dessa descrição.

## Como funciona

**Processo de ida, ou de difusão.** No treino, a imagem recebe **ruído gaussiano** em muitos passos pequenos, centenas ou mil, até virar ruído puro. Esse processo é fixo, não é aprendido.

**A rede que prevê o ruído.** Treina-se uma rede neural para, dada uma imagem com ruído e o número do passo, **prever o ruído** que foi adicionado. Por muito tempo, a arquitetura padrão foi a **U-Net**, uma rede que comprime e depois expande a imagem; modelos mais recentes também usam Transformers no lugar dela.

**Processo de volta, ou amostragem.** Para gerar, começa-se de ruído puro e, a cada passo, a rede prevê o ruído e uma parte dele é subtraída. O método original, o **DDPM**, usava centenas de passos. Métodos posteriores, como o **DDIM**, geram boas imagens com bem menos passos. **Mais passos tendem a dar mais qualidade, mas levam mais tempo**.

**Condicionamento por texto.** Para obedecer ao pedido, o texto é transformado em embeddings, por exemplo pelo encoder de texto do **CLIP**, aquele treinado com aprendizado contrastivo entre imagens e legendas, que você viu na aula 5. A rede que remove o ruído consulta esses embeddings por **atenção cruzada**, como o tradutor consultando o texto original.

**Guidance.** A técnica de **orientação sem classificador**, em inglês **classifier-free guidance**, compara a previsão com o texto e sem o texto, e empurra o resultado na direção do texto. A **escala de guidance** controla essa força: **alta** segue o pedido mais à risca, com menos variedade e às vezes cores exageradas; **baixa** dá mais liberdade e variedade, mas pode fugir do pedido.

**Difusão latente.** Trabalhar com imagens grandes, pixel por pixel, é caro. A **difusão latente**, base do Stable Diffusion, primeiro comprime a imagem num **espaço latente** menor com um **VAE**, aquele autoencoder do módulo 1, faz toda a difusão nesse espaço compacto, e no fim descomprime para a imagem final. É bem mais rápido e barato.

## Os controles que você vai ver numa API de imagem

| Parâmetro | O que faz | Analogia |
|---|---|---|
| Prompt | Descreve a imagem desejada | O sussurro ao restaurador |
| Prompt negativo | Diz o que evitar | "Sem texto, sem pessoas" |
| Passos de amostragem | Quantas vezes remover ruído | Mais passadas de limpeza, mais tempo |
| Escala de guidance | Quanto seguir o texto | Quão alto é o sussurro |
| Semente | Fixa o ruído inicial | Começar do mesmo chuvisco gera a mesma imagem |

## No banco: o caso do consórcio

O marketing quer gerar ilustrações para uma campanha de consórcio de imóveis. Um modelo de difusão gera as opções em segundos. Mas entram os cuidados de IA responsável: **direitos autorais** sobre o estilo e os dados de treino; **nada de rostos de pessoas reais** ou de marcas de terceiros; **marcação de conteúdo gerado por IA**, quando aplicável; e **revisão humana** antes de publicar. E o banco precisa estar atento ao outro lado da moeda: golpistas usam essas mesmas técnicas para criar **deepfakes**, como documentos e fotos falsas em fraudes.

## Pegadinhas de prova

Primeira: dizer que a rede aprende o processo de adicionar ruído. Esse processo é fixo; a rede aprende a **prever e remover** o ruído.

Segunda: achar que escala de guidance alta é sempre melhor. Ela aumenta a fidelidade ao texto, mas reduz a variedade e pode distorcer a imagem.

Terceira: confundir difusão latente com difusão em pixels. A latente trabalha no espaço comprimido do VAE, e por isso é mais eficiente.

## Cenário resolvido

As imagens geradas para a campanha estão bonitas, mas frequentemente ignoram partes do pedido, como "fundo azul". Qual ajuste ataca diretamente o problema?

Aumentar a escala de guidance, para que a geração siga o texto com mais força, e deixar o pedido mais claro, inclusive com um prompt negativo para o que não se quer. Aumentar a temperatura não se aplica, e apenas aumentar os passos melhora a nitidez, mas não necessariamente a obediência ao texto.

## Resumo em um minuto

Modelos de difusão aprendem a remover ruído. No treino, o ruído é adicionado aos poucos por um processo fixo, e uma rede, tradicionalmente uma U-Net, aprende a prever esse ruído. Na geração, parte-se do ruído puro e remove-se um pouco por passo, com amostradores como DDPM e DDIM. O texto entra por embeddings, como os do CLIP, via atenção cruzada, e o classifier-free guidance controla o quanto seguir o pedido. A difusão latente faz tudo num espaço comprimido pelo VAE, mais barato. Numa empresa, o uso exige cuidados com direitos, pessoas reais e deepfakes.

## Para memorizar

- Difusão é o restaurador que remove a névoa aos poucos, guiado pelo pedido.
- Mais passos: mais qualidade e mais tempo. Guidance alto: mais fiel ao texto, menos variedade.
- Difusão latente trabalha na imagem comprimida pelo VAE: mais rápida e barata.

## Termos-chave desta aula

- **Processo de difusão**: adicionar ruído aos poucos, de forma fixa, no treino.
- **Previsão de ruído**: a tarefa que a rede aprende, para depois remover o ruído.
- **U-Net**: arquitetura clássica da rede que remove o ruído.
- **DDPM e DDIM**: métodos de amostragem; o DDIM gera com menos passos.
- **CLIP**: modelo que aproxima imagens e textos; fornece os embeddings do pedido.
- **Classifier-free guidance**: técnica que controla quanto a imagem segue o texto.
- **Difusão latente**: difusão feita no espaço comprimido por um VAE, como no Stable Diffusion.
