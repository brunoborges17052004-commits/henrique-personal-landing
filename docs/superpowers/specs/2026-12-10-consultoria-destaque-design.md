# Destaque da seção de consultoria (design curto)

Status: aprovado em 2026-12-10.

## Intenção e porquê
Os planos (consultoria online e acompanhamento presencial) são o que converte visitante em cliente, mas a seção hoje é um cinza claro que se confunde com o resto. Quero que seja o ponto mais forte da página. O "porquê" é uma aposta minha, não confirmada pelo cliente.

## Objetivos
- A seção "Escolha como quer treinar" (`id="consultoria"` em `app/page.tsx`) vira uma faixa escura (cor ferro).
- Continua legível e acessível (contraste) em celular, tablet e desktop.
- Os botões de WhatsApp continuam sendo a ação principal da seção.

## Fora do escopo / o que não pode acontecer
- Não mexer no conteúdo, nos textos nem na estrutura dos dois planos.
- Não deixar o letreiro e a seção virarem um bloco único.
- Não criar caixas ou cartões; o site é aberto e com linhas.

## Abordagens consideradas
- **A) Faixa de ferro inteira + linha dourada em cima (escolhida).** Simples, coerente com a faixa "Como começar".
- B) Faixa escura com cartões claros: mais peso, mas foge do visual aberto do site.
- C) Faixa dourada: compete com o banner final, que já é dourado.

## Design
- Fundo `bg-iron`, com `border-t-4 border-medal` separando do letreiro (também escuro).
- `SectionHeading` com `tone="light"` (já existe).
- Título dos planos em `text-chalk`, subtítulo em `text-chalk/70`.
- Local "Somente na Zona Norte" e ícones de check em `text-medal-light` (o `medal-deep` atual não tem contraste no escuro).
- Linhas divisórias entre os planos e nas bordas: `border-chalk/15`.
- Botões de WhatsApp com `variant="medal"` (já existe em `ButtonLink`).
- Lista de itens em `text-chalk`.
- Os reveals (entrada ao rolar) continuam como estão.

## Decisões do builder
- Valores exatos de opacidade das linhas e dos textos secundários.
- Conferir o contraste de cada texto novo (mínimo AA) e ajustar se precisar.
- Verificar em 390px, 768px e 1280px+, e com a régua de kg (1500px+).
