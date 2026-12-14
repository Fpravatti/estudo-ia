---
tipo: revisao
titulo: O módulo 1 em três perguntas
resumo: Revisão do módulo organizada por problema, tecnologia e aplicação no banco, com o que dominar, entender e só reconhecer.
---
Esta é a pílula de revisão do módulo 1. A ideia não é decorar quarenta siglas. É conseguir olhar para um problema e pensar: entendi o problema, sei qual tecnologia usar, por que ela é adequada, e quais são as limitações dela. Para isso, vamos passar pelo módulo sempre com as mesmas três perguntas: qual é o problema, qual tecnologia resolve, e como aplicamos no banco.

## Um: o que é um LLM

O problema: precisamos de um sistema que entenda e escreva linguagem. A tecnologia: o LLM, que é um previsor de próximos tokens extremamente sofisticado. Ele aprende padrões no treinamento e usa esse aprendizado para responder, escrever código e resumir documentos. No banco: o mesmo modelo resume um contrato de consórcio e escreve a resposta para um cliente.

Para memorizar: parâmetros são o conhecimento aprendido. Contexto é a memória temporária da conversa. Tokens são os pedaços de texto. Inferência é usar o modelo já treinado.

## Dois: tokens e geração

Os tokens são peças de Lego, e a janela de contexto é a mesa onde tudo precisa caber, inclusive a resposta. Para escolher a próxima peça, o modelo dá notas, os logits, que o softmax transforma em probabilidades. O modo guloso pega sempre a favorita. A temperatura espalha ou concentra as chances. O top-k fica com os k melhores. O top-p fica com os candidatos até somar p.

No banco: extrair dados de um contrato pede temperatura perto de zero. Resposta cortada no meio pede um limite maior de tokens de saída.

Para memorizar: esses parâmetros controlam a geração, e não o conhecimento do modelo.

## Três: as três arquiteturas

Lembre dos três profissionais. O analista, encoder-only, como o BERT, lê tudo e classifica. O redator, decoder-only, como GPT e Llama, escreve palavra por palavra. O tradutor, encoder-decoder, como o T5, lê e transforma. No banco: classificar dez mil mensagens sobre consórcio, o analista. Responder cada cliente, o redator.

Para memorizar: BERT entende, GPT escreve, T5 lê e transforma.

## Quatro: embeddings e RAG

O problema: o modelo não conhece os documentos internos do banco. A tecnologia: RAG, apoiado em embeddings. O embedding é o endereço do texto no mapa de significados. Preparamos os regulamentos de consórcio uma vez: extrair o texto, dividir em pedaços, transformar em embeddings e guardar no banco vetorial. Na pergunta: a pergunta vira embedding, o banco vetorial acha os trechos mais parecidos, e o LLM responde com eles.

Para memorizar: o embedding representa o significado, o banco vetorial busca os trechos, e o LLM escreve a resposta.

## Cinco: como o modelo aprende

Lembre do aluno que respondeu que dois vezes dois é cinco. A perda mede o erro. A retropropagação descobre o que causou o erro. O gradiente aponta a direção e a intensidade da correção. E o Adam aplica a correção, no ritmo certo para cada parâmetro. O objetivo não é decorar a resposta, é aprender o padrão.

## Seis: memória de GPU e quantização

Bytes por parâmetro: FP32, quatro. BF16 e FP16, dois. INT8, um. Quatro bits, meio. Um modelo de 70 bilhões ocupa cerca de 280, 140, 70 e 35 gigabytes, só nos pesos. A quantização é a foto com menos resolução: ocupa menos, mas pode perder qualidade.

## Sete: fine-tuning, LoRA e RAG

Lembre do carro. Fine-tuning é mexer no motor. LoRA é o kit de personalização, com o motor congelado. RAG é o GPS com mapas atualizados. No banco: regras de lance que mudam, RAG. Formato padronizado e tom da marca, primeiro o prompt, e se não bastar, fine-tuning com LoRA.

Para memorizar: RAG fornece conhecimento externo, fine-tuning adapta os parâmetros, e LoRA faz isso treinando poucos parâmetros.

## Oito: alinhamento

O pré-treinamento ensina a prever texto. O alinhamento ensina a responder bem às pessoas. RLHF e DPO usam o mesmo tipo de dado, pares de respostas comparadas por pessoas. O RLHF cria um modelo de recompensa e usa aprendizado por reforço, com o PPO. O DPO aprende direto dos pares. A IA constitucional usa princípios escritos. Reward hacking é enganar o avaliador, e a penalidade KL impede mudanças excessivas. No banco: você vai usar modelos já alinhados, mas nunca confiar só nisso para a segurança.

## Nove: avaliação

Duas respostas diferentes podem estar certas, e por isso avaliar é difícil. ROUGE avalia resumos, olhando revocação. BLEU avalia traduções, olhando precisão. MMLU compara conhecimento em várias matérias. HELM avalia várias dimensões. LLM como juiz usa outro modelo para avaliar. E o golden dataset é o conjunto de testes com respostas validadas. No banco: cem perguntas reais de consórcio, respostas validadas, três modelos testados, e a escolha por qualidade, custo e velocidade.

Para memorizar: o melhor modelo não é o líder dos benchmarks, é o que funciona melhor na sua aplicação.

## Dez: limitações e soluções

| Problema | Solução |
|---|---|
| Inventa informações | RAG, validação e revisão |
| Não conhece dados atuais | API, busca ou RAG atualizado |
| Erra cálculos | Calculadora ou execução de código |
| Precisa consultar sistemas | Function calling |
| Precisa de várias etapas, decidindo no caminho | Agentes com ReAct |
| Recebe instruções maliciosas | Guardrails e controle de permissões |
| Consome muita memória | Quantização |
| Precisa de um modelo menor | Destilação |

Para memorizar: o modelo solicita a ferramenta, e a aplicação executa.

## Onze: ciclo de vida

O chatbot de consórcio passa por quatro etapas. Entender o problema: quem usa, quais perguntas, qual precisão. Escolher a tecnologia: qual modelo, se precisa de RAG, se precisa de fine-tuning. Desenvolver e testar: prompts, documentos, testes e validação com especialistas. Colocar em produção: monitorar, controlar custos, garantir segurança e melhorar sempre.

Para memorizar: engenharia de IA é escolher e combinar tecnologias para resolver um problema real, e não usar o maior modelo disponível.

## Onde colocar sua energia

Esta é uma sugestão de prioridade, e não uma informação sobre a prova, que ninguém conhece em detalhe.

**Dominar**, conseguindo explicar com um exemplo: LLM, tokens e parâmetros; as três arquiteturas; embeddings e RAG; fine-tuning e LoRA; inferência e quantização; function calling e agentes; alucinação e segurança; escolha e avaliação de modelos; ciclo de vida.

**Entender**, sabendo para que serve: logits e softmax; temperatura, top-k e top-p; perda, gradiente e Adam; RLHF e DPO; golden dataset; LLM como juiz; roteamento de modelos; destilação. Inclua aqui também ROUGE e BLEU, porque a associação resumo e tradução é uma pegadinha clássica em provas de nuvem.

**Reconhecer o nome**, em uma frase cada. GLUE, SuperGLUE, MMLU e HELM são benchmarks para comparar modelos. PPO é o algoritmo de reforço do RLHF, e GRPO é o usado em modelos de raciocínio. Penalidade KL segura o modelo perto do original. Perplexidade mede a surpresa do modelo com um texto. Chinchilla diz que dados importam tanto quanto tamanho. Soft prompts são prompts aprendidos em forma de vetores. E poda é remover pesos pouco úteis.

Muito bem. Agora, refaça o quiz do módulo 1 e veja como você se sai pensando em problema, tecnologia e aplicação.
