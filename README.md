# Semana 16 — Acessibilidade e Usabilidade

Site de apoio para a aula (HTML, CSS e JavaScript puro).

O site fica em `public/aula.html` e a home (`/`) redireciona automaticamente para ele.
Abra o site no navegador e vá mostrando as seções conforme o roteiro abaixo.

- **Aula 1** — Princípios de acessibilidade
- **Aula 2** — Testes de usabilidade
- **Aula 3** — Ferramentas de acessibilidade
- **Aula 4** — Interface adaptativa
- **Quiz** — 6 perguntas com correção na hora

---

# ROTEIRO DA AULA (o que você, professor, vai falar)

> Este roteiro é o seu "colinha". Ele traz **exatamente o que falar e o que perguntar**,
> em linguagem simples. Você não precisa saber a matéria de cor: é só ler, mostrar a tela
> e seguir a ordem. As falas estão em primeira pessoa, do jeitinho que você pode dizer em voz alta.
>
> **Tempo total: 150 minutos.** Sugestão de divisão logo abaixo de cada bloco.
> Onde estiver escrito **[PERGUNTE À TURMA]**, faça a pergunta e espere alguém responder
> antes de continuar. Onde estiver **[MOSTRE NA TELA]**, aponte para a parte do site.

---

## Abertura (5 minutos)

Fala:

> "Bom dia, pessoal! Tudo bem com vocês?
> Hoje a nossa aula é sobre dois assuntos que andam de mãos dadas: **acessibilidade** e **usabilidade**.
> De um jeito bem simples: a gente vai aprender a fazer aplicativos e sites que **qualquer pessoa consegue usar** —
> inclusive quem enxerga pouco, quem não usa o mouse, quem tem alguma dificuldade.
> E também que sejam **fáceis** de usar, sem confundir ninguém.
> Preparei um site pra gente ir vendo junto, com exemplos de código que rodam na hora e um quiz no final. Bora começar!"

**[MOSTRE NA TELA]** a página inicial (o título grande "Acessibilidade e Usabilidade na prática").

**[PERGUNTE À TURMA]**

> "Antes de começar: quem aqui já entrou num site ou app e ficou **perdido**, sem saber onde clicar?
> Isso é um problema de usabilidade. E hoje a gente vai entender por que isso acontece."

---

## Aula 1 — Princípios de acessibilidade (30 minutos)

**[MOSTRE NA TELA]** clique em **"Aula 1"** no menu.

Fala de introdução:

> "Acessibilidade é garantir que **todo mundo** consiga usar o que a gente cria.
> Pensem assim: mais de 1 bilhão de pessoas no mundo têm algum tipo de deficiência.
> Se o nosso site não funciona pra elas, a gente está deixando muita gente de fora."

> "Existe uma regra mundial que organiza isso, chamada **WCAG**.
> Ela se resume em 4 princípios, que formam a sigla **POUR**. Vamos ver um por um."

**[MOSTRE NA TELA]** os 4 cartões (P, O, U, R) e leia cada um com suas palavras:

- **P — Perceptível:** "A pessoa precisa **conseguir perceber** a informação. Por exemplo: uma imagem precisa de um texto que a descreva, pra quem não enxerga."
- **O — Operável:** "Precisa dar pra **usar tudo pelo teclado**, não só pelo mouse. Tem gente que não usa mouse."
- **U — Compreensível (Understandable):** "Os textos e botões têm que ser **claros**. Nada de deixar a pessoa adivinhando."
- **R — Robusto:** "Tem que **funcionar em vários navegadores** e com aparelhos que leem a tela em voz alta."

**[PERGUNTE À TURMA]**

> "Alguém sabe me dizer: como é que uma pessoa cega usa um site?"
> (Deixe responderem. A resposta que você quer chegar é: **usando um leitor de tela**, um programa que lê a tela em voz alta.)

### Exemplo de código ao vivo (Aula 1)

**[MOSTRE NA TELA]** o quadro "Exemplo: imagem sem e com texto alternativo".

Fala:

> "Olha só esse exemplo. Aqui do lado esquerdo a gente tem o código, e do lado direito o resultado.
> A primeira imagem **não tem descrição**. A segunda tem uma parte chamada `alt`, que descreve a imagem.
> Pra quem enxerga as duas parecem iguais. Mas pro leitor de tela, só a segunda faz sentido —
> ele vai ler em voz alta: 'Logotipo da escola'."

> "Deixa eu mudar aqui pra vocês verem..." (mude o texto do `alt` e clique em **Executar**).

**[PERGUNTE À TURMA]**

> "Então me digam: por que colocar o `alt` nas imagens é tão importante?"
> (Resposta esperada: porque é o que permite a pessoa cega saber o que a imagem mostra.)

---

## Aula 2 — Testes de usabilidade (30 minutos)

**[MOSTRE NA TELA]** clique em **"Aula 2"** no menu.

Fala de introdução:

> "Agora vamos falar de **usabilidade**. Usabilidade é o quanto uma coisa é **fácil de usar**.
> Um app pode ser lindo, mas se a pessoa não acha o botão de comprar, ele é ruim de usabilidade."

> "E como a gente descobre se está fácil ou difícil? Com um **teste de usabilidade**.
> É bem simples: a gente pega uma pessoa de verdade, pede pra ela fazer uma tarefa, e **fica só observando**.
> A regra de ouro é: **não pode ajudar**! Porque no dia a dia, quando a pessoa estiver sozinha em casa,
> não vai ter ninguém pra ajudar."

**[MOSTRE NA TELA]** a lista de passos (checklist) e leia cada item:

> "Primeiro a gente define uma tarefa clara. Depois pede pra pessoa **pensar em voz alta**,
> falando o que está tentando fazer. A gente observa e anota, sem interferir.
> No fim, medimos: ela conseguiu? Demorou? Onde ela travou?
> E olha que interessante: com só **5 pessoas** testando, você já descobre a maior parte dos problemas!"

### Exemplo de código ao vivo (Aula 2)

**[MOSTRE NA TELA]** o quadro do botão "OK" vs. botão "Salvar alterações do perfil".

Fala:

> "Esse exemplo mostra a diferença que um bom rótulo faz.
> Um botão escrito só 'OK' deixa a pessoa insegura — OK do quê?
> Já o botão que diz exatamente o que vai acontecer deixa tudo mais fácil."

**[PERGUNTE À TURMA]**

> "Imaginem um botão vermelho escrito só 'Enviar'. Vocês clicariam sem medo?
> O que esse botão poderia dizer pra ficar mais claro?"
> (Deixe a turma sugerir. Ex.: 'Enviar mensagem', 'Enviar pedido'.)

---

## Aula 3 — Ferramentas de acessibilidade (30 minutos)

**[MOSTRE NA TELA]** clique em **"Aula 3"** no menu.

Fala de introdução:

> "A boa notícia é que a gente não precisa testar tudo no olho.
> Existem **ferramentas** que apontam os problemas de acessibilidade automaticamente,
> e também as tecnologias que as próprias pessoas usam no dia a dia."

**[MOSTRE NA TELA]** os 4 cartões e comente:

- **Leitor de tela:** "É o programa que lê a tela em voz alta. Ex.: NVDA, VoiceOver (do iPhone), TalkBack (Android)."
- **Lighthouse / axe:** "São ferramentas que 'auditam' a página e dão uma **nota de acessibilidade**, com a lista de erros pra corrigir."
- **Verificador de contraste:** "Confere se a cor do texto se destaca bem do fundo. Texto cinza-claro no branco, por exemplo, é ruim."
- **Navegação por teclado:** "Um teste que você mesmo pode fazer agora: use só a tecla **Tab** e veja se consegue chegar em tudo."

Dica prática pra você mostrar ao vivo:

> "Olhem só, eu vou apertar a tecla **Tab** aqui no site..." (aperte Tab algumas vezes)
> "Percebem que aparece uma **bordinha azul** em volta dos links e botões? Isso se chama **foco visível**.
> É assim que quem navega só pelo teclado sabe onde está. Nunca tirem isso de um site!"

### Exemplo de código ao vivo (Aula 3)

**[MOSTRE NA TELA]** o quadro do formulário com `label` e `input`.

Fala:

> "Aqui está um formulário bem feito. Reparem que o rótulo 'Seu e-mail' está **ligado** ao campo de digitar.
> Isso é feito com o `for` do rótulo tendo o mesmo nome que o `id` do campo.
> Vou provar: se eu clicar no **texto** 'Seu e-mail', o cursor já pula pra dentro do campo." (clique no rótulo dentro do resultado)

**[PERGUNTE À TURMA]**

> "Por que vocês acham que isso ajuda uma pessoa com dificuldade motora,
> que tem dificuldade de acertar cliques pequenos?"
> (Resposta: porque a área clicável fica maior — dá pra clicar no texto, não só no quadradinho.)

---

## Aula 4 — Interface adaptativa (25 minutos)

**[MOSTRE NA TELA]** clique em **"Aula 4"** no menu.

Fala de introdução:

> "Pra fechar, vamos falar de **interface adaptativa**.
> É aquela interface que **se ajusta** a cada pessoa e a cada aparelho.
> O mesmo site tem que ficar bom no computador grandão e no celular pequenininho."

**[MOSTRE NA TELA]** a lista e comente cada item:

- **Responsivo:** "O layout muda conforme o tamanho da tela."
- **Tema claro/escuro:** "O site pode respeitar se a pessoa prefere modo escuro." (aqui você pode clicar no botão **'Modo escuro'** no topo do site pra mostrar ao vivo!)
- **Texto flexível:** "A pessoa pode aumentar a fonte se enxerga pouco, sem quebrar o layout."
- **Menos movimento:** "Tem gente que passa mal com animação. A gente pode respeitar isso."

Demonstração ao vivo (bem legal de mostrar):

> "Vou clicar no botão **'Modo escuro'** aqui em cima..." (clique)
> "Viram? O site inteiro mudou de cor. Isso é a interface se adaptando à preferência da pessoa."

### Exemplo de código ao vivo (Aula 4)

**[MOSTRE NA TELA]** o quadro com os 3 quadradinhos (o grid).

Fala:

> "Esse exemplo mostra um layout responsivo. Se a tela for larga, os quadrados ficam lado a lado.
> Se for estreita, eles se reorganizam sozinhos, um embaixo do outro."

**[PERGUNTE À TURMA]**

> "Alguém aqui já viu um site que no celular fica todo bagunçado, com as letras enormes
> e precisando arrastar pro lado? Isso é falta de layout responsivo. Como vocês se sentiram usando?"

---

## Quiz — Fixação (20 minutos)

**[MOSTRE NA TELA]** clique em **"Quiz"** no menu.

Fala:

> "Agora vamos ver o que ficou! Preparei um quiz com 6 perguntas.
> Algumas têm até trechos de código pra vocês analisarem.
> Vou ler cada pergunta em voz alta e a gente responde junto."

Como conduzir (sugestão):

1. Leia a pergunta em voz alta.
2. **[PERGUNTE À TURMA]** "E aí, qual vocês acham que é a resposta certa?"
3. Deixe a turma votar (pode ser levantando a mão).
4. Selecione no site a opção mais votada.
5. Ao final, clique em **"Ver meu resultado"** — o site mostra as respostas certas em **verde**, explica cada uma e dá a pontuação.

Fala de encerramento:

> "Olha o resultado! O site já mostra a resposta certa de cada pergunta e explica o porquê.
> Se erramos alguma, sem problema — o importante é ter entendido o conceito."

Gabarito rápido (só pra você, professor, ter em mãos):

1. POUR = **Perceptível, Operável, Compreensível e Robusto**.
2. A imagem acessível é a que **tem o atributo `alt`**.
3. O `for` do label deve ser **igual ao `id` do input**.
4. No teste de usabilidade, o certo é **observar sem interferir**.
5. A media query é **`prefers-reduced-motion: reduce`**.
6. Na navegação por teclado, é essencial o **foco visível e acesso via Tab**.

---

## Fechamento (5 minutos)

Fala:

> "Pra fechar, o recado principal de hoje é: quando a gente cria alguma coisa pra internet,
> a gente precisa pensar em **todas as pessoas** que vão usar — não só em quem enxerga bem,
> usa mouse e tem o celular mais novo.
> Acessibilidade e usabilidade não são 'enfeite': são o que fazem o nosso trabalho servir pra todo mundo.
> Muito obrigado pela participação de vocês, até a próxima aula!"

**[PERGUNTE À TURMA]** (pergunta final, pra levar pra casa)

> "Tarefa pra pensar: escolham um app que vocês usam todo dia e me tragam na próxima aula
> **uma coisa que poderia ser mais acessível ou mais fácil de usar** nele. Combinado?"

---

## Resumo do tempo (150 min)

| Bloco | Tempo |
|---|---|
| Abertura | 5 min |
| Aula 1 — Princípios de acessibilidade | 30 min |
| Aula 2 — Testes de usabilidade | 30 min |
| Aula 3 — Ferramentas de acessibilidade | 30 min |
| Aula 4 — Interface adaptativa | 25 min |
| Quiz | 20 min |
| Fechamento | 5 min |
| **Total** | **145 min** (+5 min de folga para dúvidas) |

---

## Como rodar o site

O projeto já está pronto para rodar. A página inicial redireciona direto para o site da aula.
Você só precisa abrir o preview e ir navegando pelo menu (Aula 1, Aula 2, Aula 3, Aula 4 e Quiz).

Arquivos principais:

- `public/aula.html` — a página do site
- `public/styles.css` — o visual (cores, layout, modo escuro)
- `public/script.js` — o menu, os consoles de código ao vivo e o quiz
