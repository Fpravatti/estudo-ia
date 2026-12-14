---
titulo: Feed-forward, Mixture of Experts e o tamanho real de um modelo
resumo: Onde o modelo guarda conhecimento, como funciona a mistura de especialistas, parâmetros totais versus ativos e o que isso muda em custo e memória.
---
Na aula passada, você viu a reunião entre os tokens, a atenção. Agora vamos olhar para a outra metade de cada bloco, a **rede feed-forward**, e para uma arquitetura que ficou muito popular nos modelos grandes: a **mistura de especialistas**, em inglês **Mixture of Experts**, ou **MoE**. Ela muda a forma de pensar em tamanho, custo e memória, e é assunto do curso "How Transformer LLMs Work".

## O problema

Modelos maiores sabem mais, mas cada token processado passa por todos os parâmetros, o que deixa a inferência cara e lenta. A pergunta é: dá para ter um modelo com muito conhecimento, mas que gaste menos computação por token?

## A analogia: a reunião, a mesa e o hospital

Lembre da linha de montagem. A atenção é a **reunião**, em que os tokens trocam informação. A feed-forward é quando cada token **volta para a sua mesa** e processa sozinho o que aprendeu na reunião. Pesquisas indicam que boa parte do **conhecimento factual** do modelo fica guardada nessas camadas, como numa grande memória associativa.

Agora imagine um **hospital**. Num modelo comum, chamado **denso**, todo paciente passa por **todos os médicos**, do cardiologista ao dermatologista, mesmo com uma simples dor de cabeça. Funciona, mas é caro.

Num modelo **MoE**, existe uma **recepcionista**, o **roteador**, que olha cada paciente e o encaminha para só **dois especialistas**, os mais adequados. O hospital tem muitos especialistas, e por isso sabe muito, mas cada paciente só gasta o tempo de dois.

## Como funciona a feed-forward

Em cada bloco, depois da atenção, o vetor de cada token passa por uma pequena rede de duas camadas. A primeira **expande** a dimensão, tipicamente para umas quatro vezes o tamanho original, aplica uma **função de ativação** não linear, e a segunda camada **comprime** de volta. Como essa rede é grande e se repete em todos os blocos, ela concentra **a maior parte dos parâmetros** de um modelo denso.

## Como funciona a mistura de especialistas

Num modelo MoE, a feed-forward de cada bloco é substituída por **vários especialistas**, cada um sendo uma feed-forward própria, mais um **roteador**. Para cada token, o roteador calcula uma pontuação para cada especialista e escolhe os **k melhores**, frequentemente dois. O token passa só por eles, e as saídas são combinadas com os pesos do roteador.

O exemplo mais citado é o **Mixtral 8x7B**, da Mistral: oito especialistas por bloco, dois escolhidos por token. Ele tem cerca de **47 bilhões de parâmetros no total**, mas usa só cerca de **13 bilhões por token**.

Daí vem a distinção que cai em prova: **parâmetros totais** versus **parâmetros ativos**.

| Aspecto | Modelo denso | Modelo MoE |
|---|---|---|
| Parâmetros usados por token | Todos | Só os dos especialistas escolhidos |
| Computação por token | Proporcional ao total | Proporcional aos parâmetros ativos |
| Memória para carregar o modelo | Proporcional ao total | Também proporcional ao total: todos os especialistas ficam na memória |
| Conhecimento | Limitado pelo tamanho | Grande, com custo de inferência menor |

Repare na terceira linha: **MoE economiza computação, mas não memória**. Todos os especialistas precisam estar carregados, porque qualquer token pode precisar de qualquer um.

Há também desafios. O roteador precisa **distribuir bem a carga**, senão alguns especialistas ficam sobrecarregados e outros ociosos; por isso o treino usa uma penalidade de balanceamento. E o fine-tuning de MoE é mais delicado que o de um modelo denso.

## No banco: o caso do consórcio

O banco avalia dois modelos abertos para rodar no próprio datacenter.

| Pergunta | Modelo denso de 13 bilhões | Modelo MoE com 47 bilhões totais e 13 ativos |
|---|---|---|
| Velocidade por token | Parecida | Parecida, porque os ativos são parecidos |
| Qualidade esperada | Menor | Geralmente maior, porque o total é maior |
| Memória de GPU necessária | Para 13 bilhões | Para 47 bilhões |
| Decisão | Se a GPU é pequena | Se há memória sobrando e se busca qualidade com latência baixa |

## Pegadinhas de prova

Primeira: achar que um MoE de 47 bilhões precisa de pouca memória porque só usa 13 bilhões por token. Precisa de memória para os 47.

Segunda: dizer que todos os especialistas processam todos os tokens. O roteador escolhe só alguns.

Terceira: achar que a atenção guarda a maior parte dos parâmetros. Num modelo denso, a maior parte está nas camadas feed-forward.

## Cenário resolvido

Uma equipe precisa de mais qualidade sem aumentar a latência por token, e o servidor tem bastante memória de GPU sobrando. Qual opção atende melhor?

Um modelo MoE: ele aumenta a capacidade total, e portanto a qualidade, mantendo a computação por token parecida com a de um modelo denso menor. A memória sobrando resolve a necessidade de carregar todos os especialistas. Trocar por um modelo denso muito maior aumentaria a latência.

## Resumo em um minuto

Cada bloco tem atenção e feed-forward. A feed-forward expande e comprime o vetor de cada token, concentra a maior parte dos parâmetros de um modelo denso e guarda muito do conhecimento. No MoE, a feed-forward vira vários especialistas, e um roteador escolhe poucos por token. Isso separa parâmetros totais, que definem memória e conhecimento, de parâmetros ativos, que definem a computação por token. MoE economiza computação, não memória.

## Para memorizar

- Hospital: o roteador manda cada paciente só para dois especialistas.
- Parâmetros totais definem a memória. Parâmetros ativos definem a computação por token.
- MoE economiza computação, não memória.

## Termos-chave desta aula

- **Feed-forward**: rede de duas camadas aplicada a cada token, que expande e comprime o vetor.
- **Função de ativação**: operação não linear que permite à rede aprender padrões complexos.
- **Modelo denso**: todos os parâmetros participam de cada token.
- **Mixture of Experts**: vários especialistas por bloco e um roteador que escolhe alguns por token.
- **Roteador**: componente que decide para quais especialistas cada token vai.
- **Parâmetros ativos**: os parâmetros realmente usados por token num MoE.
- **Balanceamento de carga**: técnica de treino para o roteador não sobrecarregar poucos especialistas.
