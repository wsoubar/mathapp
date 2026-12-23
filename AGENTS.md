# MathApp — instruções para agentes (Codex CLI)

## Missão

Desenvolver um portal brasileiro de calculadoras, em pt-BR, responsivo, acessível e com resultados auditáveis. Seguir `docs/ARCHITECTURE.md`, `docs/ROADMAP.md`, `docs/BUSINESS_RULES.md` e **`docs/VISUAL_DESIGN.md`** antes de alterar arquitetura, lógica ou interface.

## Escalonamento de modelos (temporário)

Antes de executar, delegar ou recomendar um modelo, consulte o [documento de escalonamento](escalonamento-de-modelos.md). Aplique os critérios de seleção, delegação e validação ao Sunset, preservando as regras deste projeto.

## Stack e limites

- Next.js (App Router), React, TypeScript strict, Tailwind CSS e shadcn/ui.
- React Hook Form + Zod; decimal.js para cálculos financeiros; date-fns para datas civis; Recharts para gráficos.
- Vitest para testes unitários e Playwright para E2E.
- Sem banco de dados, login ou backend separado no MVP, salvo decisão explícita.
- Motor de cálculo independente de React, Next.js e apresentação.

## Regras inegociáveis

1. Antes de programar, inspecionar o repositório e ler os quatro documentos em `docs/`.
2. Implementar somente o escopo da fase solicitada; não antecipar calculadoras.
3. Não inventar regras jurídicas, tabelas, alíquotas ou fontes. Quando faltarem dados oficiais, sinalizar bloqueio e pedir confirmação.
4. Versionar regras legais por vigência e documentar fonte, data de consulta e limitações.
5. Não usar `number` de ponto flutuante diretamente para dinheiro; definir arredondamento por rubrica.
6. Toda calculadora deve ter schema Zod, tipos de entrada/saída, função pura, memória de cálculo, testes e estados de erro.
7. Preservar identidade visual definida em `docs/VISUAL_DESIGN.md`. Não redesenhar por conta própria.
8. Garantir pt-BR, acessibilidade, responsividade, SEO e privacidade por padrão.
9. Executar lint, typecheck, testes e build quando aplicável; reportar comandos e resultados reais, sem afirmar execução não realizada.
10. Antes de mudanças destrutivas ou de grande escopo, explicar plano e obter aprovação.

## Fluxo por tarefa

- Identificar fase, critérios de aceite e arquivos afetados.
- Implementar em passos pequenos; adicionar testes de casos normais e limites.
- Apresentar resumo, decisões, testes executados, pendências e próximos passos.
- Manter documentação sincronizada com mudanças aprovadas.

## Critério de pronto

Interface responsiva e acessível; entradas validadas; cálculos reproduzíveis; testes passando; memória de cálculo; premissas explícitas; documentação atualizada. Em cálculos legais, revisão especializada antes de publicar.
