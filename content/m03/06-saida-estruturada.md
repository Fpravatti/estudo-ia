---
titulo: Saída estruturada: a ficha que o computador consegue ler
resumo: No posto de saúde, uma cartinha simpática não serve; tem que ser a ficha com os campos certos. É assim que um modelo conversa com outro sistema.
---
Até aqui, quem lia a resposta do modelo era gente. Mas, num aplicativo, muitas vezes quem lê é outro programa. E programa não entende cartinha. Programa quer ficha.

## A história: a ficha do posto

{posto}A Dona Cida vai se cadastrar no posto de saúde. Ela entrega uma carta: "oi, sou a Cida, moro aqui pertinho, nasci no ano da grande enchente".

{moca}A atendente sorri, mas não consegue usar. O sistema dela tem campos: nome completo, data de nascimento, telefone. {ficha}Então ela entrega uma ficha com quadradinhos. Agora sim, cada informação no seu lugar.

{programa}Com um modelo é igual. Se você pede os dados de um cliente, ele responde: "claro! O nome dele é Marcos, e ele tem quarenta e dois anos". Bonito para ler. Só que o programa que vem depois não sabe onde está a idade.

## A ficha dos computadores: JSON

{json}A ficha que os programas usam se chama **JSON**. É um texto com o nome do campo de um lado e o valor do outro. Nome: Marcos. Idade: 42. Cliente: sim.

{schema}E alguém precisa dizer quais campos existem e o que pode entrar em cada um. Nome é texto. Idade é número. Estado é um destes três: ativo, atrasado ou encerrado. Essa regra da ficha é o **esquema**, ou **JSON Schema**. {pydantic}Quem programa em Python costuma escrever essa regra com uma ferramenta chamada **Pydantic**, que também confere se a ficha foi bem preenchida.

{estruturada}Quando o modelo responde nesse formato combinado, é a **saída estruturada**.

## Três jeitos de conseguir a ficha certa

{jeito1}O primeiro jeito é só pedir. "Responda em JSON, com estes campos." É como dizer: "preencha a ficha, por favor". {falha1}Quase sempre funciona. Mas, de vez em quando, vem um "claro, aqui está!" antes da ficha, falta um campo, ou a idade vem escrita por extenso. E um erro em cada cem, num sistema com dez mil pedidos por dia, são cem problemas por dia.

{jeito2}O segundo jeito é conferir e devolver. A atendente olha a ficha e diz: "faltou a data de nascimento, por favor corrija". {retry}No sistema, um programa valida a resposta. Se estiver errada, manda de volta com a mensagem do erro, e o modelo tenta de novo. É a **validação com nova tentativa**. A ferramenta **Instructor** faz isso. {custo2}Funciona com qualquer modelo. O preço é esperar e pagar por cada nova tentativa.

{jeito3}O terceiro jeito é não deixar errar. Pense no formulário de um site: no campo idade, você aperta uma letra e nada acontece. Só entra número.

{restrita}No modelo, é a **geração restrita**. Lembre que ele escreve um token de cada vez, com uma nota para cada opção. {mascara}Antes de escolher, o sistema risca todas as opções que quebrariam a ficha. Se agora só cabe número, as letras ficam de fora. {garante}O formato sai certo de primeira, sem nova tentativa. A ferramenta **Outlines** faz isso, e vários fornecedores já oferecem pronto na API.

{regex}E serve para outras formas além de JSON. Uma placa de carro, um CEP, um telefone. Esses moldes se descrevem com uma **expressão regular**, uma espécie de máscara: cinco números, traço, três números.

## O detalhe que mais cai: ficha certa não é resposta certa

{engano}A Dona Cida preenche a ficha com capricho, sem errar um quadradinho. Só que escreve o ano de nascimento da irmã. {formato}A ficha está perfeita, e a informação está errada.

{conteudo}Com o modelo é igual. A saída estruturada garante o **formato**. Ela não garante a **verdade**. O conteúdo você continua conferindo, com regras e com a fonte.

{vazio}E um cuidado importante: deixe um lugar para dizer "não sei". Se o campo telefone é obrigatório e o texto não tem telefone, o modelo é obrigado a inventar um. Permita o campo vazio.

{ordem}Outro cuidado: a ordem dos campos. Se quer que ele pense, coloque o campo da explicação antes do campo da decisão. É a mesma regra da aula três: primeiro a conta, depois o resultado.

## E no trabalho

{banco}O banco recebe milhares de mensagens: "bati o carro, meu contrato é o 4521, foi ontem". {banco2}O modelo devolve a ficha: assunto, número do contrato, data, urgência. O sistema lê e manda para a fila certa, sem ninguém digitar. {banco3}Se o número do contrato não existe no cadastro, uma regra simples barra. Isso o esquema não teria como saber.

{auto}

| Jeito | Vantagem | Limite |
|---|---|---|
| Só pedir no prompt | Simples e rápido de fazer | Falha de vez em quando |
| Validar e tentar de novo | Funciona com qualquer modelo | Mais espera e mais custo |
| Geração restrita | O formato sai certo de primeira | Precisa de suporte no modelo ou na API |

## Como isso cai na prova

**Pegadinha um.** "Com saída estruturada, o modelo para de alucinar." Falso. O formato fica certo. O conteúdo ainda pode estar errado.

**Pegadinha dois.** "Temperatura zero garante JSON válido." Falso. Ela só diminui a variação. Quem garante é a geração restrita, e quem percebe o erro é a validação.

**Pegadinha três.** "Na geração restrita, o modelo gera a resposta e depois um programa conserta." Falso. O controle acontece durante a geração, antes de cada token.

**Um cenário.** Um sistema quebra algumas vezes por dia, porque o JSON vem com um campo faltando. A equipe controla o próprio modelo e não pode aumentar a espera. Qual é a melhor solução? Geração restrita por esquema. Tentar de novo também resolveria, mas gastaria mais tempo.

## Para memorizar

- Gente lê carta. Programa lê ficha.
- Três jeitos: pedir, conferir e devolver, ou não deixar errar.
- Ficha bem preenchida não é informação verdadeira.

## Termos-chave desta aula

- **JSON**: texto organizado em nome do campo e valor.
- **JSON Schema**: a regra que diz os campos e os tipos permitidos.
- **Pydantic**: ferramenta em Python para escrever e conferir essa regra.
- **Validação com nova tentativa**: conferir, devolver o erro e pedir outra vez.
- **Geração restrita**: bloquear, a cada token, o que quebraria o formato.
- **Expressão regular**: a máscara de um texto, como a de um CEP.
